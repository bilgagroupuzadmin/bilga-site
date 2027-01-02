// Регистрация по желанию, сохранение собранных моделей, сигнал «я на сайте» для счётчика в admin.html.
// Сервер лежит в server/. Если он не отвечает, кнопки входа просто нет, остальной сайт работает как раньше.
{
const $ = (id) => document.getElementById(id), box = $('account'), btn = $('acc');
const KEY = 'built', read = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(x) ? x : []; } catch (e) { return []; } };
const write = (x) => { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (e) {} };
let user = null, mode = 'register', built = new Set(read());
const MSG = { taken: 'Этот номер уже зарегистрирован. Войдите.', wrong: 'Неверный номер или пароль.', phone: 'Проверьте номер телефона.', password: 'Пароль: не меньше 8 знаков.', name: 'Напишите имя.', agree: 'Поставьте галочку согласия.', slow: 'Слишком много попыток. Подождите 15 минут.' };
async function api(path, body) {
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' });
  const d = await r.json(); if (!r.ok) throw Object.assign(new Error(d.error), { code: d.error }); return d; }

// ---- собранные модели: галочка на карточке. Гость хранит их в браузере, с регистрацией они живут на сервере
function marks() { for (const k of KIT) { const a = document.querySelector(`#levels a[href="#kit-${k.slug}"]`); a.classList.toggle('built', built.has(k.slug)); let s = a.querySelector('.ok');
  if (!built.has(k.slug)) { if (s) s.remove(); continue; } if (!s) { s = document.createElement('i'); s.className = 'ok'; a.append(s); } s.textContent = t('Собрано'); } }
function keep(x) { built = new Set(x); write(x); marks(); }
async function sync() { const d = await api('built', { add: [...built] }); keep(d.built); }
window.markBuilt = (slug) => { if (built.has(slug)) return; keep([...built, slug]); if (user) sync().catch(() => {}); };

// ---- окно
const field = (l, a) => `<label><span>${t(l)}</span><input ${a}></label>`;
const tel = (v = '') => field('Телефон', `name="phone" type="tel" autocomplete="username" inputmode="tel" required maxlength="25" placeholder="+998 90 123 45 67" value="${v}"`);
const pass = (l, a) => field(l, `name="password" type="password" required maxlength="128" ${a}`);
function show() {
  const esc = (s) => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), old = box.querySelector('[name=phone]'), ph = old ? esc(old.value) : '';
  const X = `<button type="button" class="round x" aria-label="${t('Закрыть')}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  const body = {
    register: () => `<h2>${t('Регистрация')}</h2><p>${t('Для родителей. Собранные модели сохранятся и откроются на другом телефоне. Смотреть и собирать можно и без регистрации.')}</p>
      ${field('Имя родителя', 'name="name" autocomplete="given-name" required maxlength="60"')}${tel(ph)}${pass('Пароль, не меньше 8 знаков', 'minlength="8" autocomplete="new-password"')}
      <label class="agree"><input type="checkbox" name="agree" required><span>${t('Мне есть 18 лет, я согласен на обработку имени и телефона.')} <a href="privacy.html" target="_blank">${t('Что мы храним')}</a></span></label>
      <p class="err" role="alert"></p><button class="go">${t('Зарегистрироваться')}</button><button type="button" data-go="login">${t('У меня уже есть вход')}</button>`,
    login: () => `<h2>${t('Вход')}</h2>${tel(ph)}${pass('Пароль', 'autocomplete="current-password"')}<p class="err" role="alert"></p><button class="go">${t('Войти')}</button>
      <button type="button" data-go="register">${t('Регистрация')}</button><p>${t('Забыли пароль? Позвоните нам, мы дадим новый:')} <a href="tel:+998772825225">+998&nbsp;77&nbsp;282&nbsp;52&nbsp;25</a></p>`,
    me: () => `<h2>${esc(user.name)}</h2><p>+${user.phone}</p><p class="big">${t('Собрано {a} из {b}', { a: KIT.filter(k => built.has(k.slug)).length, b: KIT.length })}</p>
      <button type="button" class="go" data-do="logout">${t('Выйти')}</button><button type="button" data-go="remove">${t('Удалить аккаунт')}</button>`,
    remove: () => `<h2>${t('Удалить аккаунт')}</h2><p>${t('Имя, телефон и собранные модели сотрутся. Вернуть их нельзя.')}</p>${pass('Пароль', 'autocomplete="current-password"')}<p class="err" role="alert"></p>
      <button class="go">${t('Удалить')}</button><button type="button" data-go="me">${t('Отмена')}</button>` }[mode]();
  box.innerHTML = `<form>${X}${body}</form>`; }
const go = (m) => { mode = m; show(); };
function signed(u) { user = u; btn.classList.toggle('in', !!u); }
btn.onclick = () => { go(user ? 'me' : 'register'); box.showModal(); };
box.onclick = async (e) => { if (e.target === box || e.target.closest('.x')) return box.close(); const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) go(b.dataset.go);
  if (b.dataset.do) { b.disabled = true; try { await api('logout', {}); signed(null); keep([]); box.close(); } catch (x) { b.disabled = false; toast(t('Нет связи. Попробуйте ещё раз.')); } } };
box.onsubmit = async (e) => { e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)), b = f.querySelector('.go'), err = f.querySelector('.err'); b.disabled = true; err.textContent = '';
  try {
    if (mode === 'remove') { await api('delete', d); signed(null); keep([]); box.close(); toast(t('Аккаунт удалён.')); return; }
    const r = await api(mode, mode === 'register' ? { ...d, agree: !!d.agree, lang: LANG, built: [...built] } : d); signed(r.user);
    if (mode === 'login') await sync().catch(() => {}); else keep(r.user.built); go('me'); beat();
  } catch (x) { err.textContent = t(mode === 'remove' && x.code === 'wrong' ? 'Неверный пароль.' : MSG[x.code] || 'Нет связи. Попробуйте ещё раз.'); b.disabled = false; } };
$('lang').addEventListener('change', () => { marks(); if (box.open) show(); });

// ---- счётчик онлайн: раз в 25 секунд, пока вкладка открыта на экране
let vid = ''; try { vid = localStorage.getItem('vid') || ''; } catch (e) {}
if (!/^[a-z0-9]{8,32}$/.test(vid)) { vid = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('vid', vid); } catch (e) {} }
let up = false; const beat = () => { if (up && !document.hidden) api('ping', { v: vid }).catch(() => {}); };
marks();
api('me').then(d => { up = true; btn.hidden = false; signed(d.user); if (d.user) sync().catch(() => {}); beat(); setInterval(beat, 25000); document.addEventListener('visibilitychange', beat); }).catch(() => {});
}
