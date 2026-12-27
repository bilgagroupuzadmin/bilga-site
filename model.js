// 3D: детали набора, сборка по шагам и движение готового механизма.
{
const T = THREE, PI = Math.PI;
// цвета брендбука BILGA; раскладка как на коробке: стойки лазурные, балки и колёса тёмные
const COL = { base: '#ffffff', post: '#51D9FC', beam_long: '#205765', beam_short: '#318297', axle: '#41AECA', pin: '#0A0A29', cap: '#318297',
  gear_big: '#205765', gear_small: '#51D9FC', wheel: '#205765', rack: '#205765', cam: '#205765', crank: '#0A0A29', spool: '#205765',
  bucket: '#318297', hook: '#0A0A29', hero: '#ffffff', cord: '#000000', belt: '#000000' };

// ---- контуры
const poly = (pts) => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath(); return s; };
const rrect = (w, h, r, cx = 0, cy = 0, C = T.Shape) => { const s = new C(), x = cx - w / 2, y = cy - h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5); return s; };
const circ = (x, y, r, C = T.Path) => { const s = new C(); s.absarc(x, y, r, 0, PI * 2); return s; };
const hexPts = (af, cx = 0) => [0, 1, 2, 3, 4, 5].map(i => [cx + af / 2 / Math.cos(PI / 6) * Math.cos(i * PI / 3), af / 2 / Math.cos(PI / 6) * Math.sin(i * PI / 3)]);
const hexHole = (cx = 0) => { const p = new T.Path(), h = hexPts(14.2, cx); h.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
const slot = (x0, x1, r0, r1 = r0) => { const s = new T.Shape(), a = Math.asin((r0 - r1) / (x1 - x0)) ; // касательные к двум кругам
  s.absarc(x1, 0, r1, -PI / 2 + a, PI / 2 - a); s.absarc(x0, 0, r0, PI / 2 - a, PI * 1.5 + a); s.closePath(); return s; };
const ext = (shape, h, b = 1) => { const g = new T.ExtrudeGeometry(shape, { depth: h - 2 * b, bevelEnabled: b > 0, bevelSize: b, bevelOffset: -b, bevelThickness: b, bevelSegments: 1, curveSegments: 14 }); g.translate(0, 0, b); return g; };
// контур в плоскости xz, толщина вдоль y в обе стороны
const upr = (shape, h, b = 1) => { const g = ext(shape, h, b); g.translate(0, 0, -h / 2); g.rotateX(PI / 2); return g; };
// срез плоскостью: остаётся всё, где nx·x + nz·z >= d; место среза закрывается гранью (сечение должно быть выпуклым)
const cut = (g, nx, nz, d) => { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position, N = g.attributes.normal, pos = [], idx = [], seen = new Map(), rim = [];
  const add = (v) => { const k = v.map(q => Math.round(q * 1e3)).join(); if (!seen.has(k)) { seen.set(k, pos.length / 3); pos.push(v[0], v[1], v[2]); } return seen.get(k); }, far = (v) => v[0] * nx + v[2] * nz - d;
  for (let i = 0; i < P.count; i += 3) { const t = [0, 1, 2].map(j => [P.getX(i + j), P.getY(i + j), P.getZ(i + j), N.getX(i + j), N.getY(i + j), N.getZ(i + j)]), o = [];
    t.forEach((a, j) => { const b = t[(j + 1) % 3], u = far(a), w = far(b); if (u >= 0) o.push(a); if (u * w < 0) { const c = a.map((q, k) => q + (b[k] - q) * u / (u - w)); o.push(c); rim.push(c); } });
    for (let j = 2; j < o.length; j++) idx.push(add(o[0]), add(o[j - 1]), add(o[j])); }
  if (rim.length) { const m = [0, 1, 2].map(k => rim.reduce((q, v) => q + v[k], 0) / rim.length), turn = (v) => Math.atan2(v[1] - m[1], (v[0] - m[0]) * nz - (v[2] - m[2]) * nx), n = [-nx, 0, -nz];
    rim.sort((a, b) => turn(a) - turn(b)); rim.forEach((v, i) => { const q = rim[(i + 1) % rim.length]; idx.push(add([...m, ...n]), add([...q.slice(0, 3), ...n]), add([...v.slice(0, 3), ...n])); }); }
  const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); r.setIndex(idx); r.computeVertexNormals(); return r; };
const lathe = (pts) => { const g = new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 40); g.rotateX(PI / 2); return g; };
const gear = (z, ro, rr) => { const p = []; for (let i = 0; i < z; i++) { const c = i / z * 2 * PI, w = 2 * PI / z;
  for (const [r, k] of [[rr, -.34], [ro, -.13], [ro, .13], [rr, .34]]) p.push([r * Math.cos(c + k * w), r * Math.sin(c + k * w)]); } return poly(p); };

// ---- детали: список [геометрия, цвет]
const BUILD = {
  base() { const s = rrect(240, 160, 24);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) s.holes.push(rrect(16, 16, 1.5, -100 + 40 * i, -60 + 40 * j, T.Path));
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s.holes.push(circ(-80 + 40 * i, -40 + 40 * j, 9));
    const g = ext(s, 24, 1.5); g.translate(0, 0, -24); return [[g]]; },
  post() { const s = new T.Shape(); // панель с двумя ножками
    s.moveTo(-31, 0); s.lineTo(-27.7, 0); s.lineTo(-27.7, -22); s.lineTo(-12.3, -22); s.lineTo(-12.3, 0); s.lineTo(12.3, 0); s.lineTo(12.3, -22); s.lineTo(27.7, -22); s.lineTo(27.7, 0); s.lineTo(35, 0);
    s.lineTo(35, 165); s.absarc(20, 165, 15, 0, PI / 2); s.lineTo(-20, 180); s.absarc(-20, 165, 15, PI / 2, PI); s.lineTo(-35, 0); s.closePath();
    for (const x of [-20, 20]) for (let j = 0; j < 4; j++) s.holes.push(circ(x, 45 + 40 * j, 8));
    return [[upr(s, 15.4, 1.2)]]; },
  beam_long() { const s = slot(-80, 80, 15); for (const x of [-80, -40, 40, 80]) s.holes.push(circ(x, 0, 8)); s.holes.push(hexHole()); return [[ext(s, 12)]]; },
  beam_short() { const s = slot(-40, 40, 15); s.holes.push(circ(40, 0, 8), hexHole(-40), hexHole()); return [[ext(s, 12)]]; },
  axle(L) { const h = upr(rrect(38, 11, 5, 0, -5.5), 13.6); return [[ext(poly(hexPts(13.6)), L, .8)], [h]]; },
  pin() { return [[ext(poly(hexPts(13.6)), 56, .8)], [upr(rrect(38, 11, 5, 0, -5.5), 13.6)]]; },
  cap() { const p = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI, r = 17.4 + 1.9 * Math.cos(6 * a); p.push([r * Math.cos(a), r * Math.sin(a)]); }
    const s = poly(p); s.holes.push(hexHole()); return [[ext(s, 12)]]; },
  gear_big() { const s = gear(16, 41.2, 31); s.holes.push(hexHole(), circ(20, 0, 8)); return [[ext(s, 12, .8)]]; },
  gear_small() { const s = gear(8, 24.6, 14.6); s.holes.push(hexHole()); return [[ext(s, 12, .8)]]; },
  wheel() { const s = circ(0, 0, 24, T.Shape); s.holes.push(circ(0, 0, 17)); const d = new T.ShapeGeometry(s, 30); d.translate(0, 0, 16.2);
    return [[lathe([[8, 0], [30, 0], [32, 2], [32, 4], [28, 7], [28, 9], [32, 12], [32, 14], [30, 16], [8, 16]])], [d, '#51D9FC']]; },
  spool() { return [[lathe([[8, 0], [25, 0], [25, 3], [16, 9], [16, 12], [25, 21], [25, 24], [8, 24]])]]; },
  cam() { const s = slot(0, 17, 18, 13); s.holes.push(hexHole()); return [[ext(s, 12)]]; },
  crank() { const s = slot(0, 30, 20, 14); s.holes.push(hexHole()); const h = new T.CylinderGeometry(10, 11, 33, 24); h.rotateX(PI / 2); h.translate(30, 0, 30);
    const k = new T.SphereGeometry(10, 20, 10, 0, 2 * PI, 0, PI / 2); k.rotateX(PI / 2); k.scale(1, 1, .6); k.translate(30, 0, 46.5);
    // низ плеча под рукояткой срезан под 45°, чтобы не задевать соседние детали
    const relief = (g) => cut(cut(g, -1, 1, -20.5), -9, 3.3, -287.1); return [[relief(ext(s, 14))], [relief(h)], [k]]; },
  bucket() { const s = rrect(50, 50, 12); s.holes.push(rrect(45, 45, 10, 0, 0, T.Path)); const f = rrect(47, 47, 11); f.holes.push(circ(0, 0, 8.2));
    const a = poly([[-25, 28], [-25, 46], [-6, 72], [6, 72], [25, 46], [25, 28], [15, 28], [15, 45], [2, 60], [-2, 60], [-15, 45], [-15, 28]]);
    return [[ext(s, 30, .8)], [ext(f, 2.6, 0)], [upr(a, 13)]]; },
  hook() { const s = new T.Shape(); s.absarc(0, 0, 22.5, PI / 2, -PI, true); s.lineTo(-11.5, 0); s.absarc(0, 0, 11.5, PI, PI / 2 , false); s.closePath();
    const h = new T.Shape(); h.absarc(0, 0, 22.5, PI * .5, -PI, true); h.absarc(0, 0, 11.5, -PI, PI * .5, false); h.closePath();
    const e = circ(0, 22, 9, T.Shape); e.holes.push(circ(0, 23, 2.6)); return [[upr(h, 12)], [upr(e, 11.6)]]; },
  hero() { const R = (w, h, r, x, y) => upr(rrect(w, h, r, x, y), 20, 1.5), o = [R(17, 22, 3, -10.5, 11), R(17, 22, 3, 10.5, 11), R(38, 34, 9, 0, 29), R(42, 30, 12, 0, 58)].map(g => [g]);
    const ring = circ(0, 90, 17, T.Shape); ring.holes.push(circ(0, 90, 8.3)); o.push([upr(ring, 19.6, 1.5)]);
    for (const k of [-1, 1]) { const q = [[16, 38], [25, 52], [23, 74], [10, 84]].map(p => [p[0] * k, p[1]]);
      for (let i = 0; i < 3; i++) { const [a, b] = [q[i], q[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = ext(slot(0, L, 4.6), 16); g.translate(0, 0, -8); g.rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0])); g.rotateX(PI / 2); o.push([g]); } }
    const face = (s, d, c) => { const g = new T.ShapeGeometry(s, 20); g.rotateX(PI / 2); g.translate(0, -d, 0); o.push([g, c]); };
    face(rrect(32, 17, 7, 0, 59), 10.3, '#102B32'); face(circ(-7, 60, 3.4, T.Shape), 10.7, '#51D9FC'); face(circ(7, 60, 3.4, T.Shape), 10.7, '#51D9FC'); face(circ(0, 32, 5.5, T.Shape), 10.3, '#51D9FC');
    return o; },
  rack() { const m = 40 * Math.SQRT2 / 12, p = [[-11.9, 0], [-5.9, 0]];
    for (let k = 0; k < 11; k++) for (const [x, y] of [[-m * 1.25, 3.2], [m * .55, 6.2], [m * .85, 7.6], [m * .85, 8.9], [m * .55, 10.3], [-m * 1.25, 13.3]]) p.push([x, y + k * PI * m]);
    p.push([-5.9, 180], [-11.9, 180]); const e = circ(-3, 190, 16, T.Shape); e.holes.push(circ(-3, 190, 8)); return [[upr(poly(p), 18, .6)], [upr(e, 18)]]; }
};
// рёбра для контура «как в инструкции»: только там, где две грани сходятся под углом
function outline(g) {
  const p = (g.index ? g.toNonIndexed() : g).attributes.position, key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 50)).join(), E = new Map(), out = [];
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const n = b.clone().sub(a).cross(c.clone().sub(a)); if (n.length() < 1e-3) continue; n.normalize(); const k = [key(i), key(i + 1), key(i + 2)];
    for (let j = 0; j < 3; j++) { const q = (j + 1) % 3, id = k[j] < k[q] ? k[j] + '|' + k[q] : k[q] + '|' + k[j], o = E.get(id); if (!o) E.set(id, { n, i: i + j, j: i + q }); else if (Math.abs(o.n.dot(n)) < .86) out.push(p.getX(o.i), p.getY(o.i), p.getZ(o.i), p.getX(o.j), p.getY(o.j), p.getZ(o.j)); } }
  const r = new T.BufferGeometry(); r.setAttribute('position', new T.Float32BufferAttribute(out, 3)); return r;
}
const cache = {};
function partMesh(kind, len) {
  const key = kind + len; if (!cache[key]) cache[key] = BUILD[kind](len).map(([g, c]) => { g.computeVertexNormals(); return { g, c: c || COL[kind], e: outline(g) }; });
  const o = new T.Group();
  for (const { g, c, e } of cache[key]) { const m = new T.Mesh(g, new T.MeshLambertMaterial({ color: c, side: T.DoubleSide })); m.castShadow = m.receiveShadow = true;
    const l = new T.LineSegments(e, new T.LineBasicMaterial({ color: ['#0A0A29', '#102B32', '#205765'].includes(c) ? '#41AECA' : '#205765' })); for (const q of [m, l]) q.userData.c = q.material.color.clone(); o.add(m, l); }
  return o;
}
const V = (a) => new T.Vector3(a[0], a[1], a[2]);
const frame = (o, z, x) => { const Z = V(z).normalize(), X = V(x).normalize(), Y = new T.Vector3().crossVectors(Z, X).normalize(); X.crossVectors(Y, Z); return new T.Matrix4().makeBasis(X, Y, Z).setPosition(V(o)); };

// ---- движение. a — время в секундах. rot: по часовой, если смотреть спереди
const osc = (t, w = 1) => (1 - Math.cos(t * w)) / 2;
const MOVE = {
  1: (A, t) => rock(A, Math.sin(t * 1.6) * .139 + .139, 'axle_short_1 beam_long_1 cap_1 pin_1 cap_2 pin_2 cap_3', [['hero_1', -99.221, 113.866], ['bucket_1', 59.221, 136.134]]),
  2: (A, t) => rock(A, Math.sin(t * 1.5) * .16, 'axle_short_1 beam_long_1 cap_1 pin_1 cap_2 pin_2 cap_3', [['bucket_1', -100, 125], ['bucket_2', 60, 125]]),
  3: (A, t) => rock(A, -osc(t, 1.2) * 1.4, 'axle_mid_1 beam_long_1 cap_1 cap_2 cap_3 pin_1 cap_4', [['bucket_1', -60, 125]]),
  4: (A, t) => drive(A, Math.sin(t * .9) * 45),
  5: (A, t) => { const u = osc(t, .8) * 48; A.rot('axle_mid_1 spool_1 crank_1 cap_1 cap_2', -20, 165, u / 16); A.move('bucket_1 hook_1', 0, u); A.lift = u; },
  6: (A, t) => { A.spin('axle_mid_1 gear_small_1 crank_1', -20, -20, -t * 1.6); A.spin('axle_1 gear_big_1 cap_1 beam_long_1 bucket_1 pin_1 cap_2 bucket_2 pin_2 cap_3', 20, 20, t * .8); },
  7: (A, t) => { A.spin('axle_mid_1 gear_big_1 crank_1', -20, -20, -t * 1.3); A.spin('axle_1 gear_small_1 cap_1 beam_short_1 beam_short_2', 20, 20, t * 2.6); },
  8: (A, t) => { A.rot('axle_short_1 wheel_1 cap_1 crank_1', 20, 45, t * 1.6); A.rot('axle_mid_1 wheel_2 cap_2 cap_3 beam_long_1 beam_long_2', 20, 125, t * 1.6); },
  9: (A, t) => crane(A, osc(t, .8) * 55),
  10: (A, t) => { const a = t * 2; A.rot('axle_short_1 cam_1 cap_1 crank_1', 20, 85, a);
    let f = .13; for (let i = 0; i < 6; i++) { const h = Math.max(18, 17 * Math.cos(a + f) + 13); f = Math.asin((15 + h) / 40 / Math.SQRT2) - PI / 4; } // балка лежит на кулачке
    const f0 = Math.asin(45 / 40 / Math.SQRT2) - PI / 4; A.rot('beam_long_1 pin_2 cap_2', -20, 125, -(f - f0)); A.hang('hero_1', 138.594, 146.161, -20, 125, -(f - f0)); },
  11: (A, t) => { const u = osc(t, .9) * 36; A.rot('axle_short_1 gear_small_1 cap_1 crank_1', 20, 85, u / 18.86); A.move('rack_1 pin_3 hero_1', 0, u); },
  12: (A, t) => { const a = Math.sin(t * 1.8) * .45 + .26; A.rot('axle_mid_1 cap_1 beam_short_1 cap_2 crank_1 pin_1 cap_3', -60, 85, a); A.rot('axle_mid_2 cap_4 beam_short_2 cap_5 cap_6 pin_2 cap_7', 20, 85, a); A.hang('beam_long_1', -70.353, 123.637, -60, 85, a); },
  13: (A, t) => { const a = t * 1.6, r = (x, z, px, pz, q) => { const c = Math.cos(q), s = Math.sin(q), dx = x - px, dz = z - pz; return [px + dx * c + dz * s, pz - dx * s + dz * c]; };
    A.rot('axle_mid_1 gear_big_1 cap_1 crank_1 pin_1 cap_5', -20, 45, a); const p = r(-10, 62.321, -20, 45, a);
    let lo = -.6, hi = .6; const err = (q) => { const e = r(-18.195, 141.9, 60, 125, q); return Math.hypot(e[0] - p[0], e[1] - p[1]) - 80; }; // шатун всегда 80 мм
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; err(m) > 0 ? hi = m : lo = m; }
    A.rot('axle_mid_2 cap_2 beam_long_1 cap_3 cap_4 pin_2 cap_6', 60, 125, lo); const e = r(-18.195, 141.9, 60, 125, lo);
    const q0 = Math.atan2(141.9 - 62.321, -18.195 + 10), q = Math.atan2(e[1] - p[1], e[0] - p[0]); A.rot('beam_short_1', -10, 62.321, q0 - q, p[0] + 10, p[1] - 62.321); },
  14: (A, t) => { const a = t * .7; A.rot('axle_mid_1 gear_big_1 cap_1 crank_1', 20, 45, a); A.rot('axle_short_1 gear_small_1 gear_big_2', -20, 85, -2 * a); A.rot('axle_mid_2 gear_small_2 cap_2 beam_short_1', 20, 125, 4 * a); },
  15: (A, t) => { const k = t % 12, u = k < 3 ? k / 3 : k < 9 ? 1 : (12 - k) / 3; crane(A, u * 55); const d = k < 3 || k > 9 ? 0 : Math.sin((k - 3) / 6 * 2 * PI) * 40; drive(A, d); }
};
function rock(A, a, ids, hang) { A.rot(ids, -20, 125, a); for (const [i, x, z] of hang) A.hang(i, x, z, -20, 125, a); }
function drive(A, d) { A.rot('axle_1 wheel_1 wheel_2', -80, -12, d / 32); A.rot('axle_2 wheel_3 wheel_4', 80, -12, d / 32); A.shift = d; }
function crane(A, u) { A.rot('axle_short_1 spool_1 cap_1 crank_1', 20, 125, -u / 16); A.move('bucket_1 hook_1', 0, u); A.lift = u; }

class Anim { // собирает добавочные матрицы для деталей
  constructor() { this.m = {}; this.lift = 0; this.shift = 0; }
  set(ids, m) { for (const i of ids.split(' ')) this.m[i] = m; }
  about(ids, x, y, z, ax, a, dx = 0, dz = 0) { this.set(ids, new T.Matrix4().makeTranslation(x + dx, y, z + dz).multiply(new T.Matrix4().makeRotationAxis(ax, a)).multiply(new T.Matrix4().makeTranslation(-x, -y, -z))); }
  rot(ids, x, z, a, dx, dz) { this.about(ids, x, 0, z, new T.Vector3(0, 1, 0), a, dx, dz); }
  spin(ids, x, y, a) { this.about(ids, x, y, 0, new T.Vector3(0, 0, 1), a); }
  move(ids, dx, dz) { this.set(ids, new T.Matrix4().makeTranslation(dx, 0, dz)); }
  hang(ids, x, z, px, pz, a) { const c = Math.cos(a), s = Math.sin(a), u = x - px, w = z - pz; this.move(ids, u * c + w * s - u, -u * s + w * c - w); }
}

function rope(n) { const g = new T.Group(), mat = new T.MeshLambertMaterial({ color: COL.cord }); for (let i = 0; i < n; i++) { const c = new T.Mesh(new T.CylinderGeometry(1.7, 1.7, 1, 8), mat); c.castShadow = true; g.add(c); }
  g.userData.set = (pts) => g.children.forEach((c, i) => { const a = V(pts[i]), b = V(pts[i + 1]), d = b.clone().sub(a); c.position.copy(a).addScaledVector(d, .5); c.scale.y = d.length(); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); }); return g; }
function beltMesh() { const c = new T.CurvePath(), p = []; for (let i = 0; i <= 20; i++) p.push([20 + 29.5 * Math.cos(i / 20 * PI), 0, 125 + 29.5 * Math.sin(i / 20 * PI)]); for (let i = 0; i <= 20; i++) p.push([20 - 29.5 * Math.cos(i / 20 * PI), 0, 45 - 29.5 * Math.sin(i / 20 * PI)]);
  const q = p.map(V); q.push(q[0].clone()); for (let i = 0; i < q.length - 1; i++) c.add(new T.LineCurve3(q[i], q[i + 1])); const m = new T.Mesh(new T.TubeGeometry(c, 160, 2.4, 8, false), new T.MeshLambertMaterial({ color: COL.belt })); m.castShadow = true; const g = new T.Group(); g.add(m); return g; }

const OFF = { '^': [0, 0, 130], 'v': [0, 0, -70], '<': [0, -120, 0], '>': [0, 90, 0] };
const WHITE = new T.Color('#ffffff'), ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);

class Viewer {
  constructor(canvas) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!window.SHOT }); this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFSoftShadowMap; this.canvas = canvas;
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(26, 1, 50, 5000);
    this.scene.add(new T.HemisphereLight('#ffffff', '#d8d8d8', .78)); const s = new T.DirectionalLight('#ffffff', .62); this.sun = s; s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -.0012; s.shadow.normalBias = 1.2; s.shadow.radius = 3;
    Object.assign(s.shadow.camera, { left: -330, right: 330, top: 330, bottom: -330, near: 100, far: 1200 }); this.scene.add(s);
    this.floor = new T.Mesh(new T.CircleGeometry(900, 48), new T.ShadowMaterial({ opacity: .2 })); this.floor.rotation.x = -PI / 2; this.floor.receiveShadow = true; this.scene.add(this.floor);
    this.root = new T.Group(); this.root.rotation.x = -PI / 2; this.scene.add(this.root); this.az = this.taz = -.6; this.el = this.tel = .36; this.zoom = 1; this.still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let d = null; const pts = new Map(); let pinch = 0;
    canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); d = [e.clientX, e.clientY]; pinch = 0; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if (pts.size > 1) { const [a, b] = [...pts.values()], L = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) this.zoom = Math.max(.6, Math.min(2.2, this.zoom * L / pinch)); pinch = L; d = null; return; }
      if (!d) { d = [e.clientX, e.clientY]; return; } this.taz -= (e.clientX - d[0]) * .009; this.tel = Math.max(-.15, Math.min(1.35, this.tel + (e.clientY - d[1]) * .006)); this.az = this.taz; this.el = this.tel; d = [e.clientX, e.clientY]; });
    const up = e => { pts.delete(e.pointerId); d = null; pinch = 0; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  }
  load(kit) {
    this.root.clear(); this.kit = kit; this.src = kit.src || kit.n; this.items = {}; const order = {}, sfx = {};
    kit.steps.forEach((s, i) => s[1].split(' ').forEach((w, j) => { const k = w.replace(/[\^v<>]$/, m => (sfx[w.slice(0, -1)] = m, '')); order[k] = [i, j]; }));
    const add = (id, o, M, dir) => { o.matrixAutoUpdate = false; this.items[id] = { o, M, dir, step: order[id] ? order[id][0] : 0, ord: order[id] ? order[id][1] : 0 }; this.root.add(o); };
    for (const [id, kind, len, o, z, x] of POSE[kit.n]) {
      const M = frame(o, z, x); let dir = OFF[sfx[id]];
      if (!dir) dir = kind === 'axle' || kind === 'pin' ? z.map(v => -v * 130) : kind === 'post' || kind === 'base' ? OFF['^'] : o[1] < 0 ? OFF['<'] : OFF['>'];
      add(id, partMesh(kind, len), M, dir); if (!order[id]) console.error('нет шага', kit.n, id);
    }
    if (order.cord) { this.cord = rope(this.src === 5 ? 1 : 2); add('cord', this.cord, new T.Matrix4(), [0, 0, 0]); } else this.cord = null;
    if (order.belt) add('belt', beltMesh(), new T.Matrix4(), [0, 0, 130]);
    const wheels = this.src === 4 || this.src === 15; this.floor.position.y = wheels ? -44 : -24;
    // границы готовой сборки, чтобы камера не прыгала между шагами
    this.pose(0, false); this.root.updateMatrixWorld(true); const b = new T.Box3(); for (const k in this.items) { const it = this.items[k]; it.o.matrix.copy(it.M); it.o.updateMatrixWorld(true); it.o.children.forEach(m => { if (m.isMesh && k !== 'cord') b.expandByObject(m); }); }
    this.c = b.getCenter(new T.Vector3()); this.rad = b.getSize(new T.Vector3()).length() / 2; this.zoom = 1; this.go(0);
  }
  back(i) { const s = Object.values(this.items).filter(q => q.step === i), y = s.reduce((n, q) => n + q.dir[1], 0); return y > 60 && !s.some(q => q.dir[1] < 0); }
  go(step) { this.step = step; this.t0 = null; const n = this.kit.steps.length; this.isBack = step < n && this.back(step); this.taz = this.isBack ? PI + .6 : -.6; this.tel = this.kit.el || .36; }
  pose(t, play) {
    const A = new Anim(); if (play) (this.kit.move || MOVE[this.src])(A, t); this.A = A; const sh = new T.Matrix4().makeTranslation(A.shift, 0, 0);
    for (const k in this.items) { const it = this.items[k]; it.o.matrix.copy(it.M); if (A.m[k]) it.o.matrix.premultiply(A.m[k]); if (A.shift) it.o.matrix.premultiply(sh); }
    if (this.cord) { const u = A.lift; this.cord.userData.set(this.src === 5 ? [[-36, -20, 165], [-36, -20, 116 + u]] : [[14, -8, 140], [141, -11.2, 174], [150, -11.2, 87 + u]]); }
  }
  tick(now) {
    if (!this.kit) return; const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (!w || !h) return;
    if (w !== this.w || h !== this.h) { this.r.setSize(w, h, false); this.w = w; this.h = h; }
    if (this.t0 === null) this.t0 = now; const t = (now - this.t0) / 1000, n = this.kit.steps.length, fin = this.step >= n;
    const glass = this.step > 0 && (this.xray ?? !!this.kit.see);
    this.pose(t, fin && !(this.still && !this.force));
    for (const k in this.items) { const it = this.items[k]; it.o.visible = it.step <= this.step;
      const pale = !fin && it.step < this.step; if (it.pale !== pale) { it.pale = pale; it.o.children.forEach(m => m.userData.c && m.material.color.copy(m.userData.c).lerp(WHITE, pale ? .5 : 0)); }
      if (k.startsWith('post') && it.glass !== glass) { it.glass = glass; it.o.children.forEach(m => { m.material.transparent = glass; m.material.opacity = glass ? (m.isMesh ? .22 : .5) : 1; m.material.depthWrite = !glass; m.material.needsUpdate = true; m.renderOrder = glass ? 2 : 0; }); }
      if (it.step === this.step && !fin) {
      const p = this.still ? 1 : ease((t - .25 - it.ord * .55) / .8), q = 1 - p; it.o.visible = p > 0; it.o.matrix.premultiply(new T.Matrix4().makeTranslation(it.dir[0] * q, it.dir[1] * q, it.dir[2] * q));
      const g = this.still ? 0 : Math.max(0, .28 * Math.sin(Math.min(1, Math.max(0, (t - .9 - it.ord * .55) / 1.1)) * PI)); it.o.children.forEach(m => m.material.emissive && m.material.emissive.setScalar(g)); }
      else it.o.children.forEach(m => m.material && m.material.emissive && m.material.emissive.setScalar(0)); it.o.matrixWorldNeedsUpdate = true; }
    this.az += (this.taz - this.az) * .12; this.el += (this.tel - this.el) * .12; this.draw();
  }
  draw() { const asp = this.w / this.h, f = 13 * PI / 180, half = asp < 1 ? Math.atan(Math.tan(f) * asp) : f, D = this.rad * .93 / Math.sin(half) / this.zoom;
    this.cam.aspect = asp; this.cam.updateProjectionMatrix(); this.cam.position.set(this.c.x + D * Math.sin(this.az) * Math.cos(this.el), this.c.y + D * Math.sin(this.el), this.c.z + D * Math.cos(this.az) * Math.cos(this.el)); this.cam.lookAt(this.c); const q = this.az - .25; this.sun.position.set(Math.sin(q) * 420, 520, Math.cos(q) * 420); this.r.render(this.scene, this.cam); }
  // одна деталь крупно: для значков
  single(kind, len) { this.kit = null; this.root.clear(); this.floor.visible = false; const o = kind === 'cord' ? null : kind === 'belt' ? beltMesh() : partMesh(kind, len);
    if (['beam_long', 'beam_short', 'cam', 'gear_big', 'gear_small', 'cap', 'wheel'].includes(kind)) o.rotation.x = .9; if (kind === 'spool') o.rotation.x = .5; if (kind === 'crank') o.rotation.x = .6; if (kind === 'axle' || kind === 'pin') o.rotation.y = 1.1;
    this.root.add(o); this.root.updateMatrixWorld(true); const b = new T.Box3().setFromObject(o); this.c = b.getCenter(new T.Vector3()); this.rad = b.getSize(new T.Vector3()).length() / 2; this.az = -.5; this.el = .4; }
}
window.Viewer = Viewer;
}
