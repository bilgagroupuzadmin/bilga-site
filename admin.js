const $ = (id) => document.getElementById(id);
async function api(path, body) {
  const r = await fetch('/api/admin/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' });
  const d = await r.json(); if (!r.ok) throw Object.assign(new Error(d.error), { code: d.error }); return d; }
const MSG = { slow: 'Слишком много попыток. Подождите 15 минут.', password: 'Пароль слишком короткий, нужно не меньше 12 знаков.' };
let setup = false, timer = 0, list = [], search = 0;
function gate() { clearInterval(timer); $('panel').hidden = $('out').hidden = true; $('enter').hidden = false; }
const lost = (e) => { if (e.code === 'login') { gate(); return; } $('state').textContent = 'Нет связи с сервером. Цифры могут быть старыми.'; };
$('swap').onclick = () => { setup = !setup; $('codebox').hidden = !setup; $('enter').code.required = setup; $('enter').password.minLength = setup ? 12 : 0; $('enter').password.autocomplete = setup ? 'new-password' : 'current-password';
  $('passname').textContent = setup ? 'Придумайте пароль, не меньше 12 знаков' : 'Пароль'; $('swap').textContent = setup ? 'У меня уже есть пароль' : 'Первый вход, у меня есть код'; };
$('enter').onsubmit = async (e) => { e.preventDefault(); const f = e.target, b = f.querySelector('.go'), err = f.querySelector('.err'); b.disabled = true; err.textContent = '';
  try { await api(setup ? 'setup' : 'login', { code: f.code.value, password: f.password.value }); f.reset(); if (setup) $('swap').click(); open(); }
  catch (x) { err.textContent = x.code === 'wrong' ? setup ? 'Код неверный или уже использован.' : 'Неверный пароль.' : MSG[x.code] || 'Сервер не отвечает.'; }
  b.disabled = false; };
$('out').onclick = async () => { try { await api('logout', {}); gate(); } catch (e) { lost(e); } };
async function stats() { if (document.hidden) return; try { const d = await api('stats'); document.querySelectorAll('[data-n]').forEach(e => e.textContent = d[e.dataset.n].toLocaleString('ru'));
  $('state').textContent = 'Обновлено в ' + new Date().toLocaleTimeString('ru') + ', дальше каждые 10 секунд.'; return true; } catch (e) { lost(e); } }
const date = (s) => new Date(s * 1000).toLocaleString('ru', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
function row(u) { const tr = document.createElement('tr'), td = (s, c) => { const e = document.createElement('td'); e.textContent = s; if (c) e.className = c; tr.append(e); return e; };
  td(u.name); td('+' + u.phone); td(date(u.created)); td(u.online ? 'сейчас' : date(u.seen), u.online ? 'now' : ''); td(u.built + ' из 15'); const c = td('');
  const b = (s, f) => { const e = document.createElement('button'); e.textContent = s; e.onclick = f; c.append(e); };
  b('Новый пароль', () => ask(`Дать новый пароль для «${u.name}»? Старый перестанет работать.`, 'Дать', async () => (await api('reset', { id: u.id })).password));
  b('Удалить', () => ask(`Удалить «${u.name}», +${u.phone}? Вернуть нельзя.`, 'Удалить', async () => { await api('delete', { id: u.id }); })); return tr; }
async function users(add) { const n = ++search, from = add ? list.length : 0; try { const d = await api('users?from=' + from + '&q=' + encodeURIComponent($('find').value)); if (n !== search) return;
  list = add ? list.concat(d.users) : d.users; $('rows').replaceChildren(...list.map(row)); $('more').hidden = !d.more; $('none').hidden = list.length > 0; } catch (e) { lost(e); } }
function ask(text, yes, f) { $('asktext').textContent = text; $('askpass').hidden = true; $('yes').hidden = $('yes').disabled = false; $('yes').textContent = yes; $('ask').showModal();
  $('yes').onclick = async () => { $('yes').disabled = true; try { const p = await f(); if (p) { $('asktext').textContent = 'Новый пароль. Он показан один раз, продиктуйте его родителю:'; $('askpass').textContent = p; $('askpass').hidden = false; $('yes').hidden = true; } else $('ask').close(); stats(); users(); }
    catch (e) { $('ask').close(); lost(e); } }; }
$('no').onclick = () => $('ask').close(); $('more').onclick = () => users(true); let wait; $('find').oninput = () => { clearTimeout(wait); wait = setTimeout(users, 300); };
async function open() { clearInterval(timer); if (!await stats()) { if ($('enter').hidden) gate(); return; } $('enter').hidden = true; $('panel').hidden = $('out').hidden = false; users(); timer = setInterval(stats, 10000); }
document.addEventListener('visibilitychange', () => { if (!$('panel').hidden) stats(); });
api('stats').then(open, gate);
