#!/usr/bin/env python3
"""Регистрация, вход и подсчёт посетителей для play.bilga.uz.

Нужен только Python 3.9+, без дополнительных пакетов. Данные лежат в одном файле SQLite.
  server.py            запустить (слушает только 127.0.0.1, наружу выпускает nginx)
  server.py code       выдать новый одноразовый код для входа в админку (старый пароль админа перестаёт работать)
Настройки через окружение: BILGA_PORT (8787), BILGA_DATA (папка с базой).
"""
import glob, hashlib, hmac, json, os, re, secrets, sqlite3, sys, threading, time
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

PORT = int(os.environ.get('BILGA_PORT', 8787))
DATA = os.environ.get('BILGA_DATA') or os.environ.get('STATE_DIRECTORY') or '.'
DAY = 86400
USER_TTL, ADMIN_TTL = 180 * DAY, 7 * DAY
ONLINE = 60        # секунд без сигнала, после которых посетитель считается ушедшим
TZ = 5 * 3600      # Ташкент
MAX_BODY = 4096

os.umask(0o077)
db = sqlite3.connect(os.path.join(DATA, 'bilga.db'), check_same_thread=False, isolation_level=None, timeout=10)
db.row_factory = sqlite3.Row
db.executescript('''
PRAGMA journal_mode=WAL;
PRAGMA secure_delete=ON;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT, phone TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
  pass TEXT NOT NULL, lang TEXT NOT NULL, built TEXT NOT NULL DEFAULT '[]', agreed INTEGER NOT NULL, created INTEGER NOT NULL, seen INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid INTEGER NOT NULL, expires INTEGER NOT NULL); -- uid 0: админ
CREATE INDEX IF NOT EXISTS s_uid ON sessions(uid);
CREATE TABLE IF NOT EXISTS conf(k TEXT PRIMARY KEY, v TEXT NOT NULL);
''')
lock = threading.RLock()


def q(sql, *a):
    with lock:
        return db.execute(sql, a).fetchall()


def conf(k):
    r = q('SELECT v FROM conf WHERE k=?', k)
    return r[0]['v'] if r else None


def sha(s):
    return hashlib.sha256(s.encode()).hexdigest()


# ---- пароли: scrypt со своей солью, одновременно считаем не больше четырёх (каждый берёт 16 МБ)
slots = threading.BoundedSemaphore(4)


def scrypt(p, salt):
    if not slots.acquire(timeout=5):
        raise Err(503, 'busy')
    try:
        return hashlib.scrypt(p.encode(), salt=salt, n=2 ** 14, r=8, p=1).hex()
    finally:
        slots.release()


def make_pass(p):
    salt = secrets.token_bytes(16)
    return salt.hex() + ':' + scrypt(p, salt)


DUMMY = '00' * 16 + ':' + '0' * 128


def check_pass(p, stored):
    salt, h = (stored or DUMMY).split(':')
    return hmac.compare_digest(scrypt(p, bytes.fromhex(salt)), h) and bool(stored)


def new_code():
    c = ''.join(secrets.choice('ABCDEFGHJKMNPQRSTUVWXYZ23456789') for _ in range(12))
    with lock:
        q("DELETE FROM conf WHERE k='admin'")
        q('DELETE FROM sessions WHERE uid=0')
        q("INSERT OR REPLACE INTO conf VALUES('code',?)", sha(c))
    return '-'.join((c[:4], c[4:8], c[8:]))


class Err(Exception):
    def __init__(self, status, code):
        self.status, self.code = status, code


# ---- ограничение частоты: не больше n раз за окно. Держим в памяти
hits = {}


def limit(key, n, window):
    now = time.time()
    with lock:
        h = [t for t in hits.get(key, (0, []))[1] if t > now - window]
        if len(h) >= n:
            raise Err(429, 'slow')
        h.append(now)
        hits[key] = (now + window, h)


# ---- кто на сайте: номер браузера -> (время сигнала, id пользователя, адрес). Только в памяти, в базу не пишется
here = {}


def online():
    now = time.time()
    with lock:
        live = [x for x in here.values() if x[0] > now - ONLINE]
    users = {x[1] for x in live if x[1]}
    return len(users) + sum(1 for x in live if not x[1]), users


def housekeeping():
    while True:
        try:
            now = time.time()
            with lock:
                for k in [k for k, v in here.items() if v[0] <= now - ONLINE]:
                    del here[k]
                for k in [k for k, v in hits.items() if v[0] <= now]:
                    del hits[k]
                q('DELETE FROM sessions WHERE expires<?', int(now))
                f = os.path.join(DATA, 'kopiya-%s.db' % time.strftime('%Y-%m-%d', time.gmtime(now + TZ)))
                if not os.path.exists(f):
                    q('VACUUM INTO ?', f)
                    for old in sorted(glob.glob(os.path.join(DATA, 'kopiya-*.db')))[:-7]:
                        os.remove(old)
        except Exception as e:
            print('housekeeping:', e, file=sys.stderr, flush=True)
        time.sleep(60)


# ---- проверка полей
def phone_of(s):
    d = re.sub(r'\D', '', str(s or '')[:40])
    if len(d) == 9:
        d = '998' + d
    if not 10 <= len(d) <= 15 or d.startswith('998') and len(d) != 12:
        raise Err(400, 'phone')
    return d


def pass_of(s, low=8):
    if not isinstance(s, str) or not low <= len(s) <= 128:
        raise Err(400, 'password')
    return s


def name_of(s):
    s = ' '.join(re.sub(r'[\x00-\x1f\x7f<>]', ' ', str(s or '')).split())
    if not 1 <= len(s) <= 60:
        raise Err(400, 'name')
    return s


def built_of(x):
    return {s for s in x if isinstance(s, str) and re.fullmatch(r'[a-z0-9-]{1,40}', s)} if isinstance(x, list) else set()


def public(u):
    return {'name': u['name'], 'phone': u['phone'], 'built': json.loads(u['built'])}


class H(BaseHTTPRequestHandler):
    server_version, sys_version, timeout = 'bilga', '', 15

    def log_message(self, *a):  # адреса и номера посетителей в журнал не пишем
        pass

    def ip(self):
        return self.headers.get('X-Real-IP') or self.client_address[0]

    def cookie(self, k):
        try:
            c = SimpleCookie(self.headers.get('Cookie', ''))
        except CookieError:
            return ''
        return c[k].value if k in c else ''

    def set_cookie(self, k, v, ttl):
        self.out.append(('Set-Cookie', f'{k}={v}; Path=/api; Max-Age={ttl}; HttpOnly; Secure; SameSite=Strict'))

    def open_session(self, uid):
        tok, ttl = secrets.token_urlsafe(32), USER_TTL if uid else ADMIN_TTL
        q('INSERT INTO sessions VALUES(?,?,?)', sha(tok), uid, int(time.time()) + ttl)
        self.set_cookie('u' if uid else 'a', tok, ttl)

    def close_session(self, k):
        q('DELETE FROM sessions WHERE token=?', sha(self.cookie(k)))
        self.set_cookie(k, '', 0)

    def user(self, need=True):
        tok = self.cookie('u')
        r = tok and q('SELECT u.* FROM sessions s JOIN users u ON u.id=s.uid WHERE s.token=? AND s.expires>?', sha(tok), int(time.time()))
        if r:
            return r[0]
        if need:
            raise Err(401, 'login')

    def admin(self):
        tok = self.cookie('a')
        if not tok or not q('SELECT 1 FROM sessions WHERE token=? AND uid=0 AND expires>?', sha(tok), int(time.time())):
            raise Err(401, 'login')

    def handle_any(self, method):
        self.out, status = [], 200
        try:
            u = urlsplit(self.path)
            f = ROUTES.get((method, u.path))
            if not f:
                raise Err(404, 'none')
            body = {k: v[0] for k, v in parse_qs(u.query).items()}
            if method == 'POST':
                # JSON нельзя отправить с чужого сайта обычной формой: вместе с SameSite это защита от поддельных запросов
                if self.headers.get('Content-Type', '').split(';')[0] != 'application/json':
                    raise Err(415, 'json')
                n = self.headers.get('Content-Length', '')
                if not n.isdigit() or int(n) > MAX_BODY:
                    raise Err(413, 'big')
                try:
                    body = json.loads(self.rfile.read(int(n)))
                except (ValueError, RecursionError):
                    raise Err(400, 'json')
                if not isinstance(body, dict):
                    raise Err(400, 'json')
            res = f(self, body) or {}
        except Err as e:
            status, res = e.status, {'error': e.code}
        except (TimeoutError, ConnectionError):
            return
        except Exception as e:
            print('error:', self.command, type(e).__name__, e, file=sys.stderr, flush=True)
            status, res = 500, {'error': 'server'}
        data = json.dumps(res, ensure_ascii=False).encode('utf-8', 'replace')
        try:
            self.send_response(status)
            for k, v in [('Content-Type', 'application/json; charset=utf-8'), ('Content-Length', str(len(data))),
                         ('Cache-Control', 'no-store'), ('X-Content-Type-Options', 'nosniff'), *self.out]:
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(data)
        except (TimeoutError, ConnectionError):
            pass

    def do_GET(self):
        self.handle_any('GET')

    def do_POST(self):
        self.handle_any('POST')


# ---- посетители
def me(h, b):
    u = h.user(False)
    return {'user': public(u) if u else None}


def ping(h, b):
    v, ip, now = b.get('v'), h.ip(), time.time()
    if not isinstance(v, str) or not re.fullmatch(r'[a-z0-9]{8,32}', v):
        raise Err(400, 'v')
    u = h.user(False)
    with lock:
        if v not in here and (len(here) >= 50000 or sum(1 for x in here.values() if x[2] == ip) >= 300):
            raise Err(429, 'slow')
        here[v] = (now, u['id'] if u else 0, ip)
    if u and now - u['seen'] > 300:
        q('UPDATE users SET seen=? WHERE id=?', int(now), u['id'])


def register(h, b):
    limit(('reg', h.ip()), 20, 3600)  # у мобильных операторов много людей выходит с одного адреса
    name, phone, pw = name_of(b.get('name')), phone_of(b.get('phone')), pass_of(b.get('password'))
    if b.get('agree') is not True:
        raise Err(400, 'agree')
    if q('SELECT 1 FROM users WHERE phone=?', phone):
        raise Err(409, 'taken')
    now, lang = int(time.time()), b.get('lang') if b.get('lang') in ('ru', 'en', 'uz') else 'ru'
    try:
        hashed = make_pass(pw)
        with lock:
            uid = db.execute('INSERT INTO users(phone,name,pass,lang,built,agreed,created,seen) VALUES(?,?,?,?,?,?,?,?)',
                             (phone, name, hashed, lang, json.dumps(sorted(built_of(b.get('built')))[:50]), now, now, now)).lastrowid
    except sqlite3.IntegrityError:
        raise Err(409, 'taken')
    h.open_session(uid)
    return {'user': public(q('SELECT * FROM users WHERE id=?', uid)[0])}


def login(h, b):
    phone, pw = phone_of(b.get('phone')), pass_of(b.get('password'), 1)
    limit(('login', h.ip()), 60, 900)
    limit(('login', phone), 10, 900)
    r = q('SELECT * FROM users WHERE phone=?', phone)
    if not check_pass(pw, r[0]['pass'] if r else None):
        raise Err(403, 'wrong')
    h.open_session(r[0]['id'])
    return {'user': public(r[0])}


def logout(h, b):
    h.close_session('u')


def built(h, b):
    u = h.user()
    with lock:
        r = q('SELECT built FROM users WHERE id=?', u['id'])
        if not r:
            raise Err(401, 'login')
        x = sorted(set(json.loads(r[0]['built'])) | built_of(b.get('add')))[:50]
        q('UPDATE users SET built=? WHERE id=?', json.dumps(x), u['id'])
    return {'built': x}


def drop_user(uid):
    with lock:
        q('DELETE FROM sessions WHERE uid=?', uid)
        q('DELETE FROM users WHERE id=?', uid)
        for k in [k for k, v in here.items() if v[1] == uid]:
            del here[k]


def delete(h, b):
    u = h.user()
    limit(('login', u['phone']), 10, 900)
    if not check_pass(pass_of(b.get('password'), 1), u['pass']):
        raise Err(403, 'wrong')
    drop_user(u['id'])
    h.close_session('u')


# ---- админка
def a_setup(h, b):
    limit(('admin', h.ip()), 10, 900)
    code, pw = re.sub(r'[^A-Z0-9]', '', str(b.get('code') or '').upper()), pass_of(b.get('password'), 12)
    hashed = make_pass(pw)
    with lock:
        if not hmac.compare_digest(sha(code), conf('code') or ''):
            raise Err(403, 'wrong')
        q("DELETE FROM conf WHERE k='code'")
        q("INSERT OR REPLACE INTO conf VALUES('admin',?)", hashed)
    h.open_session(0)


def a_login(h, b):
    limit(('admin', h.ip()), 10, 900)
    limit('admin', 100, 900)
    if not check_pass(pass_of(b.get('password'), 1), conf('admin')):
        raise Err(403, 'wrong')
    h.open_session(0)


def a_logout(h, b):
    h.close_session('a')


def a_stats(h, b):
    h.admin()
    now = int(time.time())
    today = (now + TZ) // DAY * DAY - TZ
    n, users = online()
    c = q('SELECT count(*) n, coalesce(sum(created>=?),0) d, coalesce(sum(created>=?),0) w FROM users', today, today - 6 * DAY)[0]
    return {'total': c['n'], 'today': c['d'], 'week': c['w'], 'online': n, 'online_users': len(users)}


def a_users(h, b):
    h.admin()
    s, off = str(b.get('q', ''))[:60].strip(), int(b['from']) if re.fullmatch(r'\d{1,9}', b.get('from', '')) else 0
    digits = re.sub(r'\D', '', s)
    rows = q('SELECT * FROM users ORDER BY id DESC') if s else q('SELECT * FROM users ORDER BY id DESC LIMIT 51 OFFSET ?', off)
    if s:  # поиск здесь, а не в SQL: SQLite не умеет сравнивать русские буквы без учёта регистра
        rows = [u for u in rows if s.casefold() in u['name'].casefold() or len(digits) > 2 and digits in u['phone']][off:off + 51]
    live = online()[1]
    return {'more': len(rows) > 50, 'users': [{'id': u['id'], 'name': u['name'], 'phone': u['phone'], 'lang': u['lang'], 'created': u['created'],
            'seen': u['seen'], 'built': len(json.loads(u['built'])), 'online': u['id'] in live} for u in rows[:50]]}


def uid_of(b):
    if type(b.get('id')) is not int or not q('SELECT 1 FROM users WHERE id=?', b['id']):
        raise Err(404, 'none')
    return b['id']


def a_reset(h, b):
    h.admin()
    uid, pw = uid_of(b), ''.join(secrets.choice('abcdefghjkmnpqrstuvwxyz23456789') for _ in range(10))
    hashed = make_pass(pw)
    with lock:
        q('UPDATE users SET pass=? WHERE id=?', hashed, uid)
        q('DELETE FROM sessions WHERE uid=?', uid)
    return {'password': pw}


def a_delete(h, b):
    h.admin()
    drop_user(uid_of(b))


ROUTES = {('GET', '/api/me'): me, ('POST', '/api/ping'): ping, ('POST', '/api/register'): register, ('POST', '/api/login'): login,
          ('POST', '/api/logout'): logout, ('POST', '/api/built'): built, ('POST', '/api/delete'): delete,
          ('POST', '/api/admin/setup'): a_setup, ('POST', '/api/admin/login'): a_login, ('POST', '/api/admin/logout'): a_logout,
          ('GET', '/api/admin/stats'): a_stats, ('GET', '/api/admin/users'): a_users,
          ('POST', '/api/admin/reset'): a_reset, ('POST', '/api/admin/delete'): a_delete}


class Server(ThreadingHTTPServer):
    daemon_threads, request_queue_size = True, 256


if __name__ == '__main__':
    if sys.argv[1:] == ['code']:
        print(new_code())
    elif sys.argv[1:]:
        sys.exit(__doc__)
    else:
        threading.Thread(target=housekeeping, daemon=True).start()
        print(f'bilga: 127.0.0.1:{PORT}', flush=True)
        Server(('127.0.0.1', PORT), H).serve_forever()
