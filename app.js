{
const $ = (id) => document.getElementById(id), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const IC = { play: '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>', on: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9a4.5 4.5 0 010 6M18.8 6a8.5 8.5 0 010 12"/></svg>',
  off: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>', down: '<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg>', again: '<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 11-2.2-5.1M19 3.5v4h-4"/></svg>' };

// ---- озвучка: готовая запись golos/язык/номер.mp3, а если её нет, голос телефона.
// Номер считается из русского текста: изменили текст, старая запись сама перестаёт играть.
let sound = false;
const synth = window.speechSynthesis;
const VOICE = { ru: 'ru-RU', en: 'en-US' };
const spoken = () => LANG === 'uz' ? 'ru' : LANG; // узбекской озвучки пока нет, шаги звучат по-русски
const voice = () => { const l = synth ? synth.getVoices().filter(v => v.lang.slice(0, 2).toLowerCase() === spoken()) : []; return l.find(v => v.lang.replace('_', '-') === VOICE[spoken()]) || l[0]; };
const mute = () => !synth || synth.getVoices().length > 0 && !voice(); // нет голоса для этого языка
if (synth) try { synth.getVoices(); } catch (e) {}
const rec = (s) => { const id = phraseId(s), l = [LANG, spoken()].find(l => ((window.GOLOS || {})[l] || []).includes(id)); return l ? `golos/${l}/${id}.mp3` : ''; };
const player = new Audio(); let phrase = '';
function hush() { player.pause(); if (synth) synth.cancel(); }
function say(s) { hush(); phrase = s; if (!sound) return; const f = rec(s); if (!f) { phone(s); return; }
  player.onerror = () => { if (phrase === s && sound) phone(s); }; player.src = f; const p = player.play(); if (p) p.catch(() => {}); }
function phone(s) { if (mute()) return; const txt = spoken() === 'ru' ? s : t(s), u = new SpeechSynthesisUtterance(txt); const v = voice(); u.lang = v ? v.lang : VOICE[spoken()]; if (v) u.voice = v; u.rate = .95; u.pitch = 1.15; phone.u = u; synth.speak(u); }
function setSound(v) { if (v && !rec(phrase) && mute()) { toast(t('На этом устройстве нет русского голоса. Читайте вслух сами.')); v = false; }
  sound = v; $('voice2').innerHTML = v ? IC.on : IC.off; $('voice2').setAttribute('aria-pressed', v); if (!v) hush(); else speakNow(); }
let tt; window.toast = toast; function toast(s) { $('toast').textContent = s; $('toast').className = 'on'; clearTimeout(tt); tt = setTimeout(() => $('toast').className = '', 3500); }

// ---- видео
const feed = $('feed');
const clip = (q, f) => (q.langs || []).includes(LANG) ? f.replace(/(\.\w+)$/, `-${LANG}$1`) : f; // файл ролика на выбранном языке
feed.innerHTML = '<div id="track">' + SHORTS.map((q, i) => `<section class="short" id="s-${q.slug}" data-label="${q.name}"><video src="${clip(q, q.src)}" poster="${clip(q, q.poster)}" preload="metadata" playsinline></video><div class="prog"><i><b></b></i></div>
 <button class="play" data-label="Смотреть">${IC.play}</button>
 <div class="end" hidden><a class="btn go" href="#kit-${KIT[q.kit - 1].slug}" data-t>${q.go}</a><button class="again">${IC.again}<span data-t>Ещё раз</span></button>${i < SHORTS.length - 1 ? `<button class="down">${IC.down}<span data-t>Дальше</span></button>` : ''}</div></section>`).join('') + '</div>';
const track = $('track');
for (const el of [document.querySelector('#shorts aside'), $('mech'), $('kits'), document.querySelector('.scroller')]) el.append($('foot').content.cloneNode(true));
$('topics').innerHTML = SHORTS.map(q => `<li><a href="#short-${q.slug}" data-t>${q.name}</a></li>`).join('');
const S = SHORTS.map((q, i) => { const el = track.children[i]; return { q, el, v: el.querySelector('video'), bar: el.querySelector('.prog b'), play: el.querySelector('.play'), end: el.querySelector('.end') }; });
let act = -1;
function start(o) { const p = o.v.play(); if (p) p.catch(() => { o.play.hidden = !o.v.paused; }); } // со звуком браузер пускает только после касания: тогда остаётся большая кнопка
function restart(o) { o.v.currentTime = 0; o.end.hidden = true; start(o); }
function toggle(o) { if (o.v.ended) restart(o); else if (o.v.paused) start(o); else o.v.pause(); }
function place(dy, slow) { track.style.transition = slow && !still ? 'transform .32s cubic-bezier(.2,.8,.3,1)' : 'none'; track.style.transform = `translateY(calc(${-100 * act}% + ${dy}px))`; }
function activate(i, slow) { const same = i === act; if (!same && S[act]) S[act].v.pause(); act = i; place(0, slow); if (same) return;
  S.forEach((o, k) => { o.el.inert = k !== i; if (k === i + 1) o.v.preload = 'auto'; });
  document.querySelectorAll('#topics a').forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  if (S[i].v.ended) S[i].v.currentTime = 0; if (!still) start(S[i]); history.replaceState(null, '', '#short-' + S[i].q.slug); }
function step(d) { activate(Math.max(0, Math.min(S.length - 1, act + d)), true); }
S.forEach(o => { const v = o.v; let retry = false;
  o.lang = () => { const s = clip(o.q, o.q.src); if (s === o.src) return; const on = !v.paused; o.src = s; retry = false; v.poster = clip(o.q, o.q.poster); v.src = s; o.end.hidden = true; o.bar.style.width = 0; o.play.hidden = false; if (on) start(o); }; o.src = clip(o.q, o.q.src);
  v.onclick = o.play.onclick = () => toggle(o); o.el.querySelector('.again').onclick = () => restart(o); const dn = o.el.querySelector('.down'); if (dn) dn.onclick = () => step(1);
  v.onplay = () => { o.play.hidden = true; }; v.onpause = () => { o.play.hidden = v.ended || !o.end.hidden; };
  v.onended = () => { o.play.hidden = true; o.end.hidden = false; };
  v.ontimeupdate = v.onseeked = () => { const d = v.duration; if (!d) return; o.bar.style.width = v.currentTime / d * 100 + '%'; o.end.hidden = v.currentTime < d - o.q.goAt; o.play.hidden = !v.paused || !o.end.hidden; };
  v.onerror = async () => { if (retry) { toast(t('Видео не загрузилось. Проверьте интернет и обновите страницу.')); return; } retry = true; // если сервер не отдаёт видео частями (нужно iPhone), скачать целиком
    try { const r = await fetch(o.src); if (!r.ok) throw 0; v.src = URL.createObjectURL(new Blob([await r.blob()], { type: 'video/mp4' })); } catch (e) { toast(t('Видео не загрузилось. Проверьте интернет и обновите страницу.')); } }; });
// листание своё, а не прокруткой браузера: одно движение всегда даёт ровно один ролик
let drag = null, moved = false;
feed.addEventListener('pointerdown', e => { if (!e.isPrimary || e.button) return; drag = { y: e.clientY, x: e.clientX, t: e.timeStamp, on: false }; moved = false; });
feed.addEventListener('pointermove', e => { if (!drag || !e.isPrimary) return; const dy = e.clientY - drag.y;
  if (!drag.on) { if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(e.clientX - drag.x)) return; drag.on = moved = true; feed.setPointerCapture(e.pointerId); }
  const edge = dy > 0 && act === 0 || dy < 0 && act === S.length - 1; place(edge ? dy * .25 : dy, false); });
const drop = (e, ok) => { if (!drag || !e.isPrimary) return; const q = drag, dy = e.clientY - q.y; drag = null; if (!q.on) return;
  const fast = Math.abs(dy) / Math.max(1, e.timeStamp - q.t) > .3; if (ok && (Math.abs(dy) > feed.clientHeight * .18 || fast && Math.abs(dy) > 24)) step(dy < 0 ? 1 : -1); else place(0, true); };
feed.addEventListener('pointerup', e => drop(e, true)); feed.addEventListener('pointercancel', e => drop(e, false));
feed.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true); // после свайпа не ставить видео на паузу
feed.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
feed.addEventListener('scroll', () => { feed.scrollTop = 0; });
let sum = 0, last = 0, lastD = 0, stepped = 0;
$('shorts').addEventListener('wheel', e => { if (e.ctrlKey || !e.deltaY) return; const side = e.target.closest('aside'); if (side && side.scrollHeight > side.clientHeight + 1) return; e.preventDefault();
  const d = e.deltaY * (e.deltaMode ? 32 : 1), t = e.timeStamp, a = Math.abs(d), pause = t - last > 140; last = t;
  const again = pause || a > lastD * 1.6 + 6; lastD = a; if (pause || Math.sign(d) !== Math.sign(sum)) sum = 0;
  if (t - stepped < 450 || stepped && !again && sum === 0 && t - stepped < 2500) return; // хвост инерции тачпада
  sum += d; if (Math.abs(sum) >= 30) { stepped = t; sum = 0; step(d > 0 ? 1 : -1); } }, { passive: false });
addEventListener('keydown', e => { if ($('account').open) return; if (view === 'kit') { if (e.key === 'ArrowRight') $('next').click(); if (e.key === 'ArrowLeft') $('prev').click(); }
  if (view === 'shorts' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); step(e.key === 'ArrowDown' ? 1 : -1); }
  if (view === 'shorts' && e.key === ' ' && !/BUTTON|A/.test(e.target.tagName)) { e.preventDefault(); if (S[act]) toggle(S[act]); } });

// ---- инструкции
const pic = (k) => k === 'cord' ? '<svg viewBox="0 0 46 46" style="stroke:#0A0A29"><path d="M8 32c6-22 12 12 18-6s8-10 12-14"/></svg>' : `<img src="img/${k}.webp" alt="" width="46" height="46">`;
const href = (k) => k.mech ? '#' + k.n : '#kit-' + k.slug, img = (k) => `img/${k.mech ? k.n : 'm' + k.n}.webp`;
const cards = (box, levels, list) => $(box).innerHTML = levels.map((l, i) => `<h2 data-t>${l}</h2><div class="grid">${list.filter(k => k.lvl === i).map(k => `<a href="${href(k)}"><img src="${img(k)}" alt="" width="300" height="300" loading="lazy"><b data-t>${k.name}</b><span data-t>${k.learn}</span></a>`).join('')}</div>`).join('');
cards('levels', LEVELS, KIT); cards('mlevels', MECH_LEVELS, MECH);
let viewer = null, kit = null, st = -1;
const kindOf = {}; for (const n in POSE) for (const [id, kind, len] of POSE[n]) kindOf[n + id] = kind === 'axle' ? 'axle' + len : kind;
const count = (words) => { const m = new Map(); for (const w of words) { const id = w.replace(/[\^v<>]$/, ''), k = id === 'cord' || id === 'belt' ? id : kindOf[kit.n + id]; m.set(k, (m.get(k) || 0) + 1); } return [...m].map(([k, n]) => `<li>${pic(k)}<span>${t(PART[k][0])}</span>${n > 1 ? `<b>× ${n}</b>` : ''}</li>`).join(''); };
function kitLabels(k) { $('back').lastElementChild.textContent = t(k.mech ? 'Все механизмы' : 'Все модели'); [...$('bar').children].forEach((b, i) => b.setAttribute('aria-label', i ? i > k.steps.length ? t('Готово') : t('Шаг {a}', { a: i }) : t('Детали'))); }
function openKit(k) { kit = k; if (!viewer && viewer !== false) try { viewer = new Viewer($('view')); } catch (e) { viewer = false; $('nogl').hidden = false; $('view').style.cssText = 'object-fit:contain'; }
  if (viewer) { viewer.xray = undefined; viewer.load(k); } else $('view').style.background = `url(${img(k)}) center/contain no-repeat`; $('xray').setAttribute('aria-pressed', !!k.see); $('back').href = k.mech ? '#mech' : '#kits'; $('xray').hidden = ![...k.steps].some(s => s[1].includes('post'));
  $('bar').innerHTML = Array.from({ length: k.steps.length + 2 }, () => '<button></button>').join(''); kitLabels(k); [...$('bar').children].forEach((b, i) => b.onclick = () => goStep(i - 1)); goStep(-1); }
function goStep(i, same) { const n = kit.steps.length; st = Math.max(-1, Math.min(n, i)); const fin = st === n;
  $('ktitle').textContent = st < 0 ? t(kit.name) : fin ? t('Готово!') : t('Шаг {a} из {b}', { a: st + 1, b: n });
  const line = st < 0 ? kit.what || 'Сначала найди все детали. Вот что получится.' : fin ? kit.play : kit.steps[st][0]; $('ktext').textContent = t(line);
  $('kwarn').textContent = (st < 0 || fin) && kit.warn ? t(kit.warn) : ''; $('kparts').innerHTML = st < 0 ? count(kit.steps.flatMap(s => s[1].split(' '))) : fin ? '' : count(kit.steps[st][1].split(' '));
  const sh = SHORTS.find(q => q.kit === kit.n); const rel = kit.mech ? KIT.filter(q => kit.kits.includes(q.n)) : MECH.filter(q => q.kits.includes(kit.n));
  const links = rel.length ? `<div><h3>${t(kit.mech ? 'Где пригодится' : 'Как это работает')}</h3><p class="links">${rel.map(q => `<a class="btn" href="${href(q)}">${t(q.name)}</a>`).join('')}</p></div>` : '';
  $('kidea').innerHTML = kit.mech ? (kit.rule && (st < 0 || fin) ? ruleHtml(kit.rule) : '') + (fin ? links : '') : fin ? `<div><h3>${t('Придумай своё')}</h3>${t(kit.idea)}</div>${sh ? `<a class="btn" href="#short-${sh.slug}">${t('Мультик')}: ${t(sh.name).toLowerCase()}</a>` : ''}${links}` : '';
  [...$('bar').children].forEach((b, j) => { b.classList.toggle('on', j <= st + 1); j === st + 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  document.querySelector('.scroller footer').hidden = !fin; if (fin && !kit.mech && window.markBuilt) markBuilt(kit.slug);
  $('prev').disabled = st < 0; $('next').textContent = t(st < 0 ? 'Начать' : fin ? kit.mech ? 'К механизмам' : 'К моделям' : 'Дальше');
  if (same) { say(line); return; } // сменился только язык
  if (viewer) { viewer.go(st < 0 ? n : st); viewer.force = fin; $('side').className = viewer.isBack ? 'on' : ''; } document.querySelector('.scroller').scrollTop = 0; say(line); }
$('prev').onclick = () => goStep(st - 1); $('next').onclick = () => st === kit.steps.length ? location.hash = kit.mech ? '#mech' : '#kits' : goStep(st + 1);
$('xray').onclick = () => { if (!viewer) return; const v = !(viewer.xray ?? !!kit.see); viewer.xray = v; $('xray').setAttribute('aria-pressed', v); };
$('voice2').innerHTML = IC.off; $('voice2').onclick = () => setSound(!sound);
function speakNow() { if (view === 'kit') say(phrase); }

// ---- язык. data-t: переводится содержимое, data-label: подпись для чтения вслух. Русский текст в разметке служит ключом
function draw() { document.documentElement.lang = LANG; $('lang').value = LANG; $('langcode').textContent = LANG.toUpperCase(); document.title = t('Мастерская Бобо');
  document.querySelectorAll('[data-t]').forEach(e => { e.ru ??= e.innerHTML.trim().replace(/\u00a0/g, '&nbsp;'); e.innerHTML = t(e.ru); });
  document.querySelectorAll('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
  if (kit) { kitLabels(kit); if (view === 'kit') goStep(st, true); } }
$('lang').onchange = e => { setLang(e.target.value); if (sound && !rec(phrase) && mute()) setSound(true); draw(); S.forEach(o => o.lang()); };

// ---- вкладки по адресу
let view = '';
function route() { const h = location.hash.slice(1), k = [...KIT, ...MECH].find(q => '#' + h === href(q)), i = SHORTS.findIndex(q => h === 'short-' + q.slug); hush();
  view = k ? 'kit' : h === 'kits' || h === 'mech' ? h : 'shorts'; const tab = k ? k.mech ? 'mech' : 'kits' : view; for (const v of ['shorts', 'mech', 'kits', 'kit']) $(v).hidden = v !== view;
  for (const [t, on] of ['shorts', 'mech', 'kits'].map(v => ['tab-' + v, v === tab])) on ? $(t).setAttribute('aria-current', 'page') : $(t).removeAttribute('aria-current');
  if (k) openKit(k); if (view === 'shorts') { const j = i >= 0 ? i : Math.max(0, act); if (S[act]) S[act].v.pause(); act = -1; activate(j); } else if (S[act]) S[act].v.pause(); }
addEventListener('hashchange', route);
// GitHub разрешает телефону 10 минут держать старую страницу. Сверяем номер версии и, если вышла новая, открываем её.
const VER = new URL(document.querySelector('script[src*="app.js"]').src).searchParams.get('v');
const url = new URL(location.href); if (url.searchParams.has('r')) { sessionStorage.setItem('r', url.searchParams.get('r')); url.searchParams.delete('r'); history.replaceState(null, '', url); }
async function fresh() { try { const r = await fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }), v = (await r.text()).trim(); if (!r.ok || !/^\d+$/.test(v) || +v <= +VER || sessionStorage.getItem('r') === v) return;
  const u = new URL(location.href); u.searchParams.set('r', v); location.replace(u); } catch (e) {} }
fresh(); addEventListener('pageshow', e => { if (e.persisted && view !== 'kit') fresh(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && view !== 'kit') fresh(); if (document.hidden) { hush(); if (S[act]) S[act].v.pause(); } });
function loop(now) { if (view === 'kit' && viewer) viewer.tick(now); requestAnimationFrame(loop); }
draw(); route(); requestAnimationFrame(loop);
}
