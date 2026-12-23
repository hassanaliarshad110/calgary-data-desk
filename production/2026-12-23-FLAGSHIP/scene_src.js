/* 2026-12-23 FLAGSHIP: "Half of this Calgary village was built somewhere else" (Heritage Park) · Calgary Insight ORIGINS.
 * Lead identity Storyteller (dusk drone over the real Glenmore Reservoir, OpenStreetMap / City of Calgary geometry).
 * Borrowed: Data Explainer (waffle of the park's 50/25/25 figure, stamps); Civic Analyst (attributed source lines, route maps).
 * Alberta maps: Natural Earth outlines (public domain). Village buildings, the three hero buildings, routes and the flatbed are drawings, labelled "schematic".
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide (or format=wide).
 * Built from scene_src.js by build_scene.py (embeds ab_naturalearth.json). Every figure maps to the audited claims table
 * in packages/2026-12-23-FLAGSHIP-heritage-park-moved.md. */
const AB = __AB__;
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 108, stampY: 175, chip: 44, src: [48, H - 40], fov: 46, mapY: 600 }
               : { hookY: 320, hook: 124, stampY: 390, chip: 50, src: [60, 1484], fov: 60, mapY: 960 };
// measured Kokoro line durations, index = line number in probe/tts_lines.json
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.795, 4.459, 5.525, 6.144, 4.887, 5.227, 7.66, 2.411, 7.019, 4.8, 7.233, 2.773, 2.475, 2.875];
const LINES = {
 L0: 'About half of this Calgary village was built somewhere else.',
 L1: 'Heritage Park, on the Glenmore Reservoir, opened in nineteen sixty-four.',
 L3: 'Today, the park says half of its exhibits and structures are originals, moved here and restored.',
 L4: "This log hall was built in Canmore in eighteen ninety-eight, by members of the coal company's brass band.",
 L5: 'It became the Canmore Opera House. After its last show, it was set to be torn down.',
 L5b: 'Instead, its owner, Canmore Mines, gave it to Heritage Park in nineteen sixty-four.',
 L6: "This house stood in Calgary's west end. Peter Prince, the lumberman Prince's Island is named after, built it in eighteen ninety-four.",
 L6b: 'It was moved here in nineteen sixty-seven.',
 L7: 'And this little building was a synagogue, school and meeting hall for Jewish families near Sibbald, by the Saskatchewan border.',
 L8: 'Later it stored grain, then became a family home in Hanna for almost seventy years.',
 L9: 'In two thousand eight, building movers lifted it off its foundation. Months later, it reached Heritage Park at four in the morning.',
 L10: 'Today, all three stand in one Calgary village.',
 Q: 'Is moving an old building the best way to save it?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { L0: 0, L1: 1, L3: 2, L4: 3, L5: 4, L5b: 5, L6: 6, L6b: 7, L7: 8, L8: 9, L9: 10, L10: 11, Q: 12, C: 13 };
const DUR = id => VD[IDX[id]];
const ORDER = { wide: ['L0','L1','L3','L4','L5','L5b','L6','L6b','L7','L8','L9','L10','Q','C'], short: ['L0','L1','L3','L4','L5','L5b','L6','L7','L8','L9','Q','C'] }[CUT];
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', PALE = '#f6dfa0', RED = '#e0342b', CREAM = '#f1e6c8', LOG = '#8a5a33';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const NEC = 'Map: Natural Earth (public domain) · routes schematic';
const COLS = { land: '#1c2c40', park: '#1d3a34', water: '#2a5c8c', building: '#43556f', road: '#2b3b52', motorway: '#3a4a62' };
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const lp = M.lerp, l3 = (a, b, k) => a.map((v, i) => lp(v, b[i], k));
let _hp = null; const HP = () => _hp || (_hp = M.geo.xy(50.98404, -114.10554));
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, up = 0) => M.source(c, s, L.src[0], L.src[1] - up, { size: 20, maxW: WIDE ? 1300 : 860 });
const credit = (c, base, extra) => { M.source(c, base, L.src[0], L.src[1] - (extra ? (WIDE ? 34 : 42) : 0), { size: 19, maxW: WIDE ? 1300 : 860 }); if (extra) src(c, extra); };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 92 : 112);
  c.save(); c.translate(x, y); c.rotate(-.03); const s2 = lp(1.8, 1, k); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.88)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip + 2, alpha: Math.min(1, k) }, o)); };
const SCHEM = (c, k, s = 'schematic') => M.text(c, s, WIDE ? W - 48 : CX, WIDE ? H - 46 : 1530, { size: WIDE ? 24 : 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: k });
function headline(c, t, txt, hl, y = L.hookY, size = L.hook) { band(c, WIDE ? 10 : 190, WIDE ? 380 : 860, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, y, { size, maxW: WIDE ? 1600 : 860, t0: -0.12, every: .1, highlight: hl }); }

// ---------- the village on the real peninsula (drawn buildings, schematic) ----------
let _vil = null;
function village() { if (_vil) return _vil; const g = window.GEO, hp = HP();
  const res = (g.water || []).find(w => w.name === 'Glenmore Reservoir'), ring = res ? res.polys[0][0] : [];
  const inside = (x, y) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const nearW = (x, y) => { for (let a = 0; a < 8; a++) if (inside(x + Math.cos(a * .785) * 40, y + Math.sin(a * .785) * 40)) return true; return inside(x, y); };
  const rnd = M.rng(23), out = [];
  for (let n = 0; n < 900 && out.length < 46; n++) { const x = hp[0] + (rnd() - .45) * 640, y = hp[1] + (rnd() - .4) * 480;
    if (nearW(x, y) || Math.hypot(x - hp[0], y - hp[1]) > 330) continue; if (out.some(b => Math.hypot(b.x - x, b.y - y) < 58)) continue;
    const i = out.length; out.push({ x, y, a: rnd() * Math.PI, w: 22 + rnd() * 10, d: 15 + rnd() * 7, h: 9 + rnd() * 5, gold: i % 2 === 0, td: -1.4 + rnd() * 3.6 }); }
  return (_vil = out); }
let _her = null; function heroes() { if (_her) return _her; const V = village(); let best = [0, 1, 2], bs = -1; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) for (let k = j + 1; k < V.length; k++) { if (!V[i].gold || !V[j].gold || !V[k].gold) continue; const P = [V[i], V[j], V[k]], m = Math.min(...[[0, 1], [0, 2], [1, 2]].map(([u, w]) => Math.hypot(P[u].x - P[w].x, P[u].y - P[w].y))); if (m > bs && m < 260) { bs = m; best = [i, j, k]; } } return (_her = best); }
const fp = (b, s = 1) => { const ca = Math.cos(b.a), sa = Math.sin(b.a), hw = b.w / 2 * s, hd = b.d / 2 * s; return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => [b.x + u * ca - v * sa, b.y + u * sa + v * ca]); };
function world(c, cm, o = {}) {
  const w = M.world({ sky: o.sky || 'dusk', fog: { near: 1800, far: 14000, max: .5, color: o.sky === 'night' ? '#16233a' : '#5a4660' } });
  M.geo.addBase(w, { buildings: false, colors: COLS, roads: true, lrt: false });
  const V = village(), t = o.t ?? 9;
  V.forEach((b, i) => { const k = o.drop ? M.ease.outCubic(M.clamp((t - b.td) / .9)) : 1; if (k <= 0) return; const z0 = (1 - k) * 160;
    const col = b.gold ? '#d9a441' : '#b9c3cf', hero = o.hero && o.hero.includes(i);
    w.box(fp(b), b.h, { color: hero ? '#ffd27a' : col, roof: M.shade(b.gold ? '#7a4e2a' : '#5b6675', 1), z0 });
    w.box(fp(b, .74), 3.4, { color: b.gold ? '#6d4325' : '#4d5866', z0: z0 + b.h });
    w.at([b.x, b.y, z0 + b.h * .5], (c2, sp) => { const r = Math.max(2, sp.k * 2.6); c2.save(); c2.globalCompositeOperation = 'lighter'; c2.fillStyle = b.gold ? 'rgba(255,196,90,.55)' : 'rgba(255,230,180,.35)'; c2.beginPath(); c2.arc(sp.x, sp.y, r * (b.gold ? 2.2 : 1.4), 0, 7); c2.fill(); c2.restore(); });
    if (k < 1 && k > 0) w.at([b.x, b.y, 0], (c2, sp) => { c2.fillStyle = `rgba(0,0,0,${.35 * k})`; c2.beginPath(); c2.ellipse(sp.x, sp.y, sp.k * 12, sp.k * 6, 0, 0, 7); c2.fill(); }); });
  if (o.extra) o.extra(w);
  w.render(c, cm); return w; }
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const off = (dx, dy, z) => { const h = HP(); return [h[0] + dx, h[1] + dy, z || 0]; };
const camL0 = k => cam(WIDE ? { pos: l3(off(430, -760, 300), off(220, -400, 150), k), look: off(0, 90, 0) } : { pos: l3(off(560, -980, 430), off(280, -500, 200), k), look: off(0, 60, 0) });
const camTop = () => cam({ pos: off(-500, -1, WIDE ? 4300 : 5600), look: off(-500, 0, 0), fov: 50 });

// ---------- Alberta map (Natural Earth, north up) ----------
const COS = Math.cos(51 * Math.PI / 180);
const PL = { calgary: [-114.0719, 51.0447], canmore: [-115.348, 51.089], sibbald: [-110.15028, 51.38833], hanna: [-111.94194, 51.63833], strath: [-113.40, 51.04] };
const VIEWS = WIDE ? { canmore: [-114.72, 51.0, 900], east: [-112.65, 51.25, 520] } : { canmore: [-114.72, 51.0, 780], east: [-112.7, 51.3, 262] };
const proj = (v, lon, lat) => [CX + (lon - v[0]) * v[2] * COS, L.mapY - (lat - v[1]) * v[2]];
function amap(c, v, o = {}) {
  c.fillStyle = '#101b2c'; c.fillRect(0, 0, W, H);
  const poly = (rings, fill, stroke, sw) => rings.forEach(r => { c.beginPath(); r.forEach(([lo, la], i) => { const p = proj(v, lo, la); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); } });
  poly(AB['British Columbia'], '#17263a'); poly(AB['Montana'], '#141f30'); poly(AB['Saskatchewan'], '#1b2a3e'); poly(AB['Alberta'], '#233a55');
  // Rockies west of Calgary (schematic peaks)
  const rr = M.rng(5); c.save(); for (let i = 0; i < 70; i++) { const lo = -116.4 + rr() * 1.45, la = 50.2 + rr() * 1.9; if (lo + (la - 49) * .55 > -114.55 + (la - 50.8) * -.2) continue; const p = proj(v, lo, la), s = (8 + rr() * 10) * v[2] / 300; c.fillStyle = '#3a5470'; c.beginPath(); c.moveTo(p[0] - s, p[1] + s * .7); c.lineTo(p[0], p[1] - s * .9); c.lineTo(p[0] + s, p[1] + s * .7); c.closePath(); c.fill(); c.fillStyle = '#c9d6e6'; c.beginPath(); c.moveTo(p[0] - s * .3, p[1] - s * .35); c.lineTo(p[0], p[1] - s * .9); c.lineTo(p[0] + s * .3, p[1] - s * .35); c.closePath(); c.fill(); } c.restore();
  AB.rivers.forEach(l => { c.beginPath(); l.forEach(([lo, la], i) => { const p = proj(v, lo, la); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.strokeStyle = '#3d78ad'; c.lineWidth = Math.max(2, v[2] / 160); c.stroke(); });
  poly(AB['Alberta'], null, 'rgba(255,255,255,.55)', 3);
  if (o.sask) { const p = proj(v, -110.08, 52.05); M.text(c, 'SASKATCHEWAN ▸', p[0], p[1], { size: WIDE ? 34 : 34, weight: 800, align: 'right', color: '#9fb4cc', alpha: o.sask }); }
  if (o.night) { c.fillStyle = `rgba(3,6,15,${.55 * o.night})`; c.fillRect(0, 0, W, H); }
  const routes = o.routes || [];
  routes.forEach(r => { const pts = r.pts.map(q => proj(v, q[0], q[1])); if (r.p <= 0) return; const n = pts.length - 1, up = r.p * n; c.save(); c.lineCap = c.lineJoin = 'round'; if (r.dash) c.setLineDash([22, 16]);
    for (const [wd, al] of [[20, .18], [10, 1]]) { c.strokeStyle = r.color || GOLD; c.globalAlpha = al; c.lineWidth = wd; c.beginPath(); c.moveTo(...pts[0]); for (let i = 1; i <= Math.ceil(up); i++) { const f = Math.min(1, up - (i - 1)); const a = pts[i - 1], b = pts[i]; c.lineTo(lp(a[0], b[0], f), lp(a[1], b[1], f)); } c.stroke(); } c.restore(); });
  (o.towns || []).forEach(([key, name, k, side]) => { if (k <= 0) return; const p = proj(v, ...PL[key]); c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = key === 'calgary' ? GOLD : '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(p[0], p[1], key === 'calgary' ? 15 : 12, 0, 7); c.fill(); c.stroke();
    M.text(c, name, p[0] + (side === 'l' ? -24 : side === 'c' ? 0 : 24), p[1] + (side === 'c' ? 34 : 0), { size: WIDE ? 36 : 40, weight: 800, align: side === 'l' ? 'right' : side === 'c' ? 'center' : 'left', base: side === 'c' ? 'top' : 'middle', color: '#fff', stroke: 7, strokeColor: INK }); c.restore(); });
  return p => proj(v, p[0], p[1]); }
const routePos = (pts, k) => { const n = pts.length - 1, u = M.clamp(k) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i; return [lp(pts[i][0], pts[i + 1][0], f), lp(pts[i][1], pts[i + 1][1], f)]; };
const vmix = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), Math.exp(lp(Math.log(a[2]), Math.log(b[2]), k))];
const R_CAN = [PL.canmore, PL.calgary], R_SH = [PL.sibbald, PL.hanna], R_HS = [PL.hanna, PL.strath], R_SC = [PL.strath, PL.calgary];

// ---------- the three hero buildings (drawings, schematic) ----------
const ICON = WIDE ? 130 : 150;
function shadowed(c, x, y, s, f) { c.save(); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x, y + 4, s * .62, s * .1, 0, 0, 7); c.fill(); f(); c.restore(); }
function logHall(c, x, y, s, o = {}) { shadowed(c, x, y, s, () => { const w = s * 1.15, h = s * .58, top = y - h;
  c.fillStyle = LOG; c.fillRect(x - w / 2, top, w, h); c.strokeStyle = '#5c3a1f'; c.lineWidth = Math.max(2, s / 50); for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(x - w / 2, top + h * i / 7); c.lineTo(x + w / 2, top + h * i / 7); c.stroke(); }
  c.fillStyle = '#4a2d17'; c.beginPath(); c.moveTo(x - w / 2 - s * .08, top + 2); c.lineTo(x, top - s * .42); c.lineTo(x + w / 2 + s * .08, top + 2); c.closePath(); c.fill();
  c.fillStyle = '#2b1a0d'; c.fillRect(x - s * .09, y - s * .3, s * .18, s * .3); c.fillStyle = o.lit ? '#ffd27a' : '#c99a5a'; [-.36, .36].forEach(d => c.fillRect(x + d * w - s * .07, top + h * .25, s * .14, s * .14));
  if (o.sign) { c.fillStyle = CREAM; c.fillRect(x - w * .42, top - s * .02, w * .84, s * .1); } }); }
function princeHouse(c, x, y, s) { shadowed(c, x, y, s, () => { const w = s * .95, h = s * .72, top = y - h;
  c.fillStyle = CREAM; c.fillRect(x - w / 2, top, w, h); c.fillStyle = '#a8332a'; c.beginPath(); c.moveTo(x - w / 2 - s * .06, top + 2); c.lineTo(x - s * .05, top - s * .36); c.lineTo(x + w / 2 + s * .06, top + 2); c.closePath(); c.fill();
  const tx = x + w * .36; c.fillStyle = '#e9dbb6'; c.fillRect(tx - s * .14, top - s * .2, s * .28, h + s * .2); c.fillStyle = '#a8332a'; c.beginPath(); c.moveTo(tx - s * .18, top - s * .18); c.lineTo(tx, top - s * .58); c.lineTo(tx + s * .18, top - s * .18); c.closePath(); c.fill();
  c.fillStyle = '#ffd27a'; [[-.3, .2], [-.05, .2], [-.3, .55], [-.05, .55], [.36, .05], [.36, .4]].forEach(([a, b]) => c.fillRect(x + a * w - s * .05, top + b * h, s * .1, s * .14));
  c.fillStyle = '#6b4a2b'; c.fillRect(x + w * .1, y - s * .22, s * .12, s * .22); }); }
function synagogue(c, x, y, s, o = {}) { shadowed(c, x, y, s, () => { const w = s * .9, h = s * .66, top = y - h;
  c.fillStyle = '#eef0f2'; c.fillRect(x - w / 2, top, w, h); c.strokeStyle = '#c9ced6'; c.lineWidth = Math.max(1.5, s / 70); for (let i = 1; i < 9; i++) { c.beginPath(); c.moveTo(x - w / 2, top + h * i / 9); c.lineTo(x + w / 2, top + h * i / 9); c.stroke(); }
  if (o.grain > 0) { const gh = h * .8 * o.grain; c.fillStyle = 'rgba(226,182,84,.9)'; c.fillRect(x - w / 2 + 3, y - gh, w - 6, gh); }
  c.fillStyle = '#5b6675'; c.beginPath(); c.moveTo(x - w / 2 - s * .07, top + 2); c.lineTo(x, top - s * .4); c.lineTo(x + w / 2 + s * .07, top + 2); c.closePath(); c.fill();
  const win = o.home ? `rgba(255,210,122,${.5 + .5 * o.home})` : '#7fa6cf'; [-.24, .24].forEach(d => { const wx = x + d * w; c.fillStyle = win; c.beginPath(); c.moveTo(wx - s * .07, top + h * .62); c.lineTo(wx - s * .07, top + h * .28); c.arc(wx, top + h * .28, s * .07, Math.PI, 0); c.lineTo(wx + s * .07, top + h * .62); c.closePath(); c.fill(); });
  c.fillStyle = '#3f4b5a'; c.fillRect(x - s * .07, y - s * .24, s * .14, s * .24);
  if (o.home > 0) { c.fillStyle = '#5b6675'; c.fillRect(x + w * .25, top - s * .32, s * .09, s * .22); const tt = o.t || 0; for (let i = 0; i < 4; i++) { const ph = ((tt * .5 + i / 4) % 1); c.fillStyle = `rgba(220,225,235,${(1 - ph) * .5 * o.home})`; c.beginPath(); c.arc(x + w * .29 + ph * s * .25, top - s * .36 - ph * s * .5, s * (.04 + ph * .07), 0, 7); c.fill(); } } }); }
function flatbed(c, x, y, s, lights) { c.save(); c.fillStyle = '#2b3440'; c.fillRect(x - s * .75, y, s * 1.5, s * .1); c.fillStyle = '#0d1218'; [-.5, -.2, .45].forEach(d => { c.beginPath(); c.arc(x + d * s, y + s * .13, s * .07, 0, 7); c.fill(); });
  c.fillStyle = '#c9a23a'; c.fillRect(x - s * 1.08, y - s * .22, s * .3, s * .32); if (lights > 0) { c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x - s * 1.1, y - s * .02, 2, x - s * 1.1, y - s * .02, s * .9); g.addColorStop(0, `rgba(255,236,170,${.7 * lights})`); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - s * 1.1, y - s * .05); c.lineTo(x - s * 2, y - s * .45); c.lineTo(x - s * 2, y + s * .35); c.closePath(); c.fill(); } c.restore(); }

// ---------- scenes ----------
const vPrev = id => ({ L4: vmix(VIEWS.canmore, VIEWS.east, 0), L7: VIEWS.canmore }[id]);
const D = {
  L0: (c, t, d) => { const k = THUMB ? .75 : ease(t, -.5, d + .7, 'outCubic'); world(c, camL0(k), { t: THUMB ? 9 : t, drop: !THUMB });
    if (THUMB) return; headline(c, t, 'Half of this village was built somewhere else.', ['half', 'somewhere', 'else.']);
    credit(c, MAPC); SCHEM(c, ease(t, 1, 1.4), 'buildings schematic'); },
  L1: (c, t, d) => { const k = ease(t, 0, d * .8), a = camL0(1), b = camTop(); const cm = cam({ pos: l3(a.pos, b.pos, k), look: l3(a.look, b.look, k), fov: lp(L.fov, 50, k) });
    world(c, cm, { extra: w => { const hp = HP(); M.pin(w, [hp[0], hp[1], 0], 'HERITAGE PARK', { p: ease(t, d * .35, d * .55, 'linear'), size: WIDE ? 40 : 46, scale: WIDE ? 1.1 : 1.3 }); const gl = M.geo.lm('Glenmore Reservoir'); if (gl) M.label(w, gl, 'GLENMORE RESERVOIR', { size: WIDE ? 34 : 38, color: '#bfe0ff', alpha: ease(t, d * .45, d * .65) }); } });
    band(c, WIDE ? 20 : 260, WIDE ? 300 : 560, .5 * ease(t, d * .5, d * .7)); stamp(c, 'JULY 1, 1964', t, d * .62);
    credit(c, MAPC, 'Source: Heritage Park'); },
  L3: (c, t, d) => { world(c, camTop(), {}); c.fillStyle = 'rgba(7,13,24,.84)'; c.fillRect(0, 0, W, H);
    const cell = WIDE ? 56 : 70, gap = WIDE ? 7 : 8, step = cell + gap, gw = step * 10 - gap, x0 = WIDE ? 1110 : CX - gw / 2, y0 = WIDE ? 190 : 560;
    const hy = WIDE ? 300 : 370; M.text(c, '180+ EXHIBITS AND', WIDE ? 120 : CX, hy, { size: WIDE ? 64 : 60, weight: 800, align: WIDE ? 'left' : 'center', alpha: ease(t, .1, .4) }); M.text(c, 'SERVICE STRUCTURES', WIDE ? 120 : CX, hy + (WIDE ? 76 : 70), { size: WIDE ? 64 : 60, weight: 800, align: WIDE ? 'left' : 'center', alpha: ease(t, .2, .5) });
    const fill = ease(t, .4, d * .7, 'linear') * 100;
    for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), q = i % 10, x = x0 + q * step, y = y0 + r * step, on = M.clamp(fill - i); const col = i < 50 ? GOLD : i < 75 ? '#ffffff' : '#7b8796';
      c.fillStyle = 'rgba(255,255,255,.08)'; M.rr(c, x, y, cell, cell, 8); c.fill(); if (on > 0) { const s = lp(.3, 1, M.ease.outBack(on)); c.save(); c.globalAlpha = on; c.fillStyle = col; M.rr(c, x + cell * (1 - s) / 2, y + cell * (1 - s) / 2, cell * s, cell * s, 8); c.fill(); c.restore(); } }
    const lab = (s, r0, r1, k, col) => M.text(c, s, x0 + gw / 2, y0 + (r0 + r1) / 2 * step - gap / 2, { size: WIDE ? 44 : 54, weight: 900, align: 'center', base: 'middle', color: col, stroke: 9, strokeColor: INK, alpha: k, maxW: gw - 20 });
    lab('50% ORIGINALS', 0, 3.2, ease(t, d * .45, d * .55), '#fff'); lab('MOVED + RESTORED', 1.9, 5, ease(t, d * .5, d * .6), PALE);
    lab('25% REPLICAS', 5, 7.5, ease(t, d * .62, d * .7), NAVY === NAVY ? '#ffffff' : '#fff'); lab('25% ANALOGUES', 7.5, 10, ease(t, d * .7, d * .78), '#ffffff');
    src(c, "Source: Heritage Park, What We're All About"); },
  L4: (c, t, d) => { const v = vmix([-114.4, 51.05, WIDE ? 700 : 560], VIEWS.canmore, ease(t, 0, d * .5)); const pr = amap(c, v, { towns: [['calgary', 'CALGARY', 1, 'r'], ['canmore', 'CANMORE', ease(t, .3, .7), 'c']] });
    const p = pr(PL.canmore), kk = ease(t, d * .3, d * .55, 'outBack'); if (kk > 0) { c.save(); c.globalAlpha = Math.min(1, kk); logHall(c, p[0], p[1] - 46, ICON * lp(.6, 1, kk)); c.restore(); }
    band(c, WIDE ? 20 : 260, WIDE ? 300 : 560, .55); stamp(c, '1898', t, d * .35); chip(c, 'CANMORE · BRASS BAND HALL', L.stampY + (WIDE ? 110 : 140), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    credit(c, NEC, 'Sources: Heritage Park · Canmore Museum'); SCHEM(c, 1, 'building drawn, schematic'); },
  L5: (c, t, d) => { const pr = amap(c, VIEWS.canmore, { towns: [['calgary', 'CALGARY', 1, 'r'], ['canmore', 'CANMORE', 1, 'c']] }); const p = pr(PL.canmore);
    logHall(c, p[0], p[1] - 46, ICON, { sign: true, lit: true });
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55);
    chip(c, 'CANMORE OPERA HOUSE', WIDE ? 130 : 330, ease(t, .2, .55, 'outBack'), { bg: CREAM, color: NAVY });
    if (t > d * .38) stamp(c, 'LAST SHOW: 1960', t, d * .38, CX, WIDE ? 250 : 470, WIDE ? 70 : 84);
    chip(c, 'SET TO BE TORN DOWN', WIDE ? 335 : 580, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: RED, color: '#fff' });
    credit(c, NEC, 'Source: Canmore Museum'); SCHEM(c, 1, 'building drawn, schematic'); },
  L5b: (c, t, d) => { const kr = ease(t, d * .2, d * .85, 'inOutSine'); const pr = amap(c, VIEWS.canmore, { routes: [{ pts: R_CAN, p: kr }], towns: [['calgary', 'CALGARY', 1, 'r'], ['canmore', 'CANMORE', 1, 'c']] });
    const pos = pr(routePos(R_CAN, kr)); logHall(c, pos[0], pos[1] - 46, ICON * lp(1, .8, kr), { sign: true, lit: true });
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55);
    const kx = ease(t, 0, .5); if (kx > 0 && t < d * .4) { chip(c, 'SET TO BE TORN DOWN', WIDE ? 130 : 330, 1 - ease(t, d * .3, d * .4), { bg: RED, color: '#fff' }); const w = WIDE ? 560 : 600; c.save(); c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.moveTo(CX - w / 2, (WIDE ? 130 : 330) + 40); c.lineTo(CX - w / 2 + w * kx, (WIDE ? 130 : 330) + 40); c.stroke(); c.restore(); }
    chip(c, 'DONATED BY CANMORE MINES · 1964', WIDE ? 130 : 330, ease(t, d * .4, d * .4 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'ABOUT 100 KM WEST OF CALGARY', WIDE ? 230 : 450, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 46 });
    credit(c, NEC, 'Sources: Canmore Museum · Heritage Park'); SCHEM(c, 1, 'route and building schematic'); },
  L6: (c, t, d) => { const hp = HP(), WE = [-800, 230], ctr = [(WE[0] + hp[0]) / 2, WIDE ? -502 : -2234];
    const p0 = ease(t, 0, d * .5), hh = WIDE ? 21200 : 31700, cm = cam({ pos: [ctr[0], ctr[1] - 1, lp(hh * 1.1, hh, p0)], look: [ctr[0], ctr[1], 0], fov: 50 });
    const mv = WIDE ? 0 : ease(t, d * .72, d * .98, 'inOutSine');
    world(c, cm, { sky: 'night', extra: w => { M.geo.addBase(w, { boundary: false, parks: false, water: false, rivers: true, riverW: 260, roads: false, lrt: false, buildings: true, colors: Object.assign({}, COLS, { water: '#3f7fbf' }), windows: '#ffd58a', windowAlpha: .6 }); M.label(w, [2100, -1000, 0], 'DOWNTOWN', { size: WIDE ? 32 : 36, color: '#ffffff', alpha: .9, stroke: 6 });
      const ring = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI; ring.push([WE[0] + Math.cos(a) * 650, WE[1] + Math.sin(a) * 420, 0]); }
      w.line(ring, { wpx: 6, color: GOLD, p: ease(t, .3, 1.3), order: 8, alpha: .95 });
      M.label(w, [WE[0] - 2700, WE[1] - 250, 0], 'WEST END', { size: WIDE ? 40 : 46, color: GOLD, alpha: ease(t, .6, 1), stroke: 7 });
      const pi = M.geo.lm("Prince's Island Park"); if (pi) M.label(w, [pi[0] + 3300, pi[1] + 1500, 0], "PRINCE'S ISLAND", { size: WIDE ? 34 : 40, color: '#bfe0ff', alpha: ease(t, d * .45, d * .6), stroke: 7 });
      M.pin(w, [hp[0], hp[1], 0], 'HERITAGE PARK', { p: 1, size: WIDE ? 36 : 44, scale: WIDE ? 1 : 1.2 });
      if (mv > 0) w.line([[WE[0], WE[1]], [hp[0], hp[1]]], { wpx: 8, color: GOLD, p: mv, order: 9, glow: 6 }); } });
    const a = cm.project([WE[0], WE[1], 0]), b = cm.project([hp[0], hp[1], 0]); const q = [lp(a.x, b.x, mv), lp(a.y, b.y, mv)];
    princeHouse(c, q[0], q[1] - 10, ICON * ease(t, .5, 1.1, 'outBack') * lp(1, .8, mv));
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55); stamp(c, '1894', t, d * .66);
    chip(c, 'PETER PRINCE · LUMBERMAN', L.stampY + (WIDE ? 110 : 140), ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: CREAM, color: NAVY });
    if (!WIDE) chip(c, 'MOVED IN 1967', L.stampY + 245, ease(t, d * .8, d * .8 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    credit(c, MAPC, 'Sources: Heritage Park · City of Calgary'); SCHEM(c, 1, 'house drawn; west end area schematic'); },
  L6b: (c, t, d) => { const hp = HP(), WE = [-800, 230], ctr = [(WE[0] + hp[0]) / 2, -502];
    const cm = cam({ pos: [ctr[0], ctr[1] - 1, 21200], look: [ctr[0], ctr[1], 0], fov: 50 }), mv = ease(t, .1, d * .9, 'inOutSine');
    world(c, cm, { sky: 'night', extra: w => { M.geo.addBase(w, { boundary: false, parks: false, water: false, rivers: true, riverW: 260, roads: false, lrt: false, buildings: true, colors: Object.assign({}, COLS, { water: '#3f7fbf' }), windows: '#ffd58a', windowAlpha: .6 }); M.label(w, [2100, -1000, 0], 'DOWNTOWN', { size: WIDE ? 32 : 36, color: '#ffffff', alpha: .9, stroke: 6 });
      M.pin(w, [hp[0], hp[1], 0], 'HERITAGE PARK', { p: 1, size: 36, scale: 1 }); w.line([[WE[0], WE[1]], [hp[0], hp[1]]], { wpx: 8, color: GOLD, p: mv, order: 9, glow: 6 }); } });
    const a = cm.project([WE[0], WE[1], 0]), b = cm.project([hp[0], hp[1], 0]); princeHouse(c, lp(a.x, b.x, mv), lp(a.y, b.y, mv) - 10, ICON * lp(1, .8, mv));
    band(c, 20, 330, .55); chip(c, 'MOVED IN 1967', L.stampY, ease(t, .2, .55, 'outBack'), { bg: GOLD, color: NAVY, size: 54 });
    credit(c, MAPC, 'Source: Heritage Park'); SCHEM(c, 1, 'route schematic'); },
  L7: (c, t, d) => { const v = vmix(VIEWS.canmore, VIEWS.east, ease(t, 0, d * .45)); const pr = amap(c, v, { sask: ease(t, d * .4, d * .6), routes: [{ pts: R_CAN, p: 1 }], towns: [['calgary', 'CALGARY', 1, 'l'], ['canmore', 'CANMORE', 1 - ease(t, 0, d * .3), 'c'], ['sibbald', 'SIBBALD', ease(t, d * .45, d * .6), 'c']] });
    const p = pr(PL.sibbald), kk = ease(t, d * .5, d * .7, 'outBack'); if (kk > 0) synagogue(c, p[0], p[1] - 40, ICON * kk);
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55);
    chip(c, 'SYNAGOGUE · SCHOOL · MEETING HALL', WIDE ? 130 : 330, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 44 });
    chip(c, 'OPENED 1916', WIDE ? 230 : 450, ease(t, d * .72, d * .72 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    credit(c, NEC, 'Sources: Heritage Park · Baron Hirsch Community · Wikipedia'); SCHEM(c, 1, 'building drawn, schematic'); },
  L8: (c, t, d) => { const kr = ease(t, d * .36, d * .66, 'inOutSine'); const pr = amap(c, VIEWS.east, { sask: 1, routes: [{ pts: R_CAN, p: 1 }, { pts: R_SH, p: kr }], towns: [['calgary', 'CALGARY', 1, 'l'], ['sibbald', 'SIBBALD', 1, 'c'], ['hanna', 'HANNA', ease(t, d * .3, d * .45), 'c']] });
    const pos = pr(routePos(R_SH, kr)); synagogue(c, pos[0], pos[1] - 40, ICON, { grain: ease(t, .1, d * .3) * (1 - ease(t, d * .62, d * .7)), home: ease(t, d * .7, d * .82), t });
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55);
    chip(c, 'GRAIN STORAGE', WIDE ? 130 : 330, ease(t, .2, .55, 'outBack') * (1 - ease(t, d * .34, d * .4)), { bg: '#e2b654', color: NAVY });
    if (t > d * .34) chip(c, 'MOVED TO HANNA · 1940', WIDE ? 130 : 330, ease(t, d * .36, d * .36 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'FAMILY HOME · ALMOST 70 YEARS', WIDE ? 230 : 450, ease(t, d * .72, d * .72 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 44 : 46 });
    credit(c, NEC, 'Sources: Heritage Park · Baron Hirsch Community · Wikipedia'); SCHEM(c, 1, 'route and building schematic'); },
  L9: (c, t, d) => { const k1 = ease(t, d * .2, d * .42, 'inOutSine'), k2 = ease(t, d * .55, d * .93, 'inOutSine'), night = ease(t, d * .5, d * .95, 'linear');
    const pr = amap(c, VIEWS.east, { sask: 1, night, routes: [{ pts: R_CAN, p: 1 }, { pts: R_SH, p: 1 }, { pts: R_HS, p: k1, dash: true }, { pts: R_SC, p: k2, dash: true }], towns: [['calgary', 'CALGARY', 1, 'l'], ['sibbald', 'SIBBALD', 1, 'c'], ['hanna', 'HANNA', 1, 'c'], ['strath', 'NEAR STRATHMORE', ease(t, d * .3, d * .42), 'c']] });
    const lift = ease(t, .1, d * .18, 'outBack'), pos = k2 > 0 ? pr(routePos(R_SC, k2)) : pr(routePos(R_HS, k1)), s = ICON * .82;
    if (k2 > 0) flatbed(c, pos[0], pos[1] - 30, s, night);
    synagogue(c, pos[0], pos[1] - 34 - lift * 26 - (k2 > 0 ? 6 : 0), s, { home: 0 });
    if (lift > 0 && k1 <= 0) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 5; [-.3, 0, .3].forEach(dx => { c.beginPath(); c.moveTo(pos[0] + dx * s, pos[1] - 30); c.lineTo(pos[0] + dx * s, pos[1] - 34 - lift * 26); c.stroke(); }); c.restore(); }
    band(c, WIDE ? 20 : 260, WIDE ? 330 : 600, .55);
    chip(c, 'BUILDING MOVERS · JUNE 2008', WIDE ? 130 : 330, ease(t, .2, .55, 'outBack') * (1 - ease(t, d * .36, d * .42)), { bg: '#ffffff', color: NAVY });
    if (t > d * .36) chip(c, 'RESTORED THERE · ABOUT 5 MONTHS', WIDE ? 130 : 330, ease(t, d * .38, d * .38 + .35, 'outBack') * (1 - ease(t, d * .58, d * .63)), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 44 });
    if (t > d * .6) { stamp(c, '4:00 A.M.', t, d * .82, CX, WIDE ? 150 : 380); chip(c, 'NOV 26, 2008', WIDE ? 250 : 500, ease(t, d * .86, d * .86 + .3, 'outBack'), { bg: GOLD, color: NAVY }); }
    credit(c, NEC, 'Sources: Baron Hirsch Community · Heritage Park'); SCHEM(c, 1, 'routes schematic, not road routes'); },
  L10: (c, t, d) => { const V = village(), hero = heroes(); world(c, cam(M.moves.orbit(off(0, 40, 0), 520, 300, 250, 22, t / d)), { hero, extra: w => { const names = ['CANMORE OPERA HOUSE', 'PRINCE HOUSE', 'LITTLE SYNAGOGUE ON THE PRAIRIE']; hero.forEach((i, j) => { const b = V[i]; M.pin(w, [b.x, b.y, b.h], names[j], { p: ease(t, .2 + j * .35, .6 + j * .35, 'linear'), size: 34, scale: .8, color: GOLD }); }); } });
    SCHEM(c, 1, 'buildings schematic'); credit(c, MAPC); },
  Q: (c, t, d) => { world(c, cam(M.moves.orbit(off(0, 40, 0), 620, 330, 270, 14, t / d)), {}); headline(c, t, 'Is moving an old building the best way to save it?', ['moving', 'save'], L.hookY, WIDE ? 100 : 104); },
  C: (c, t, d) => { world(c, cam(M.moves.orbit(off(0, 40, 0), 620, 330, 284, 10, t / d)), {}); c.fillStyle = 'rgba(7,13,24,.78)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Moving it: the best way to save an old building? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no'] }); },
};
const TRANS = { L0: { kind: 'dissolve', dur: .35 }, L1: { kind: 'wipe', dur: .45 }, L3: { kind: 'push', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'dissolve', dur: .3 }, L5b: { kind: 'zoom', dur: .4 }, L6: { kind: WIDE ? 'dissolve' : 'zoom', dur: .4 }, L6b: { kind: 'zoom', dur: .4 }, L7: { kind: 'dissolve', dur: .3 }, L8: { kind: 'dissolve', dur: .3 }, L9: { kind: 'dissolve', dur: .45 }, L10: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) {
  if (!WIDE) { band(c, 180, 980, .7); M.text(c, 'BUILT', CX, 300, { size: 170, weight: 900, align: 'center', color: GOLD }); M.text(c, 'SOMEWHERE', CX, 480, { size: 150, weight: 900, align: 'center' }); M.text(c, 'ELSE', CX, 650, { size: 170, weight: 900, align: 'center', color: GOLD });
    M.chip(c, 'HERITAGE PARK · CALGARY', CX, 850, { align: 'center', size: 56, bg: '#ffffff', color: NAVY }); }
  else { const g = c.createLinearGradient(0, 0, W * .7, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(.75, 'rgba(7,13,24,.55)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'BUILT', 90, 110, { size: 200, weight: 900, color: GOLD }); M.text(c, 'SOMEWHERE ELSE', 90, 320, { size: 150, weight: 900 }); M.chip(c, 'HERITAGE PARK · CALGARY', 90, 520, { size: 60, bg: '#ffffff', color: NAVY }); }
  if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 34 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }

function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));

const BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: TR(id, i), draw: (c, t) => D[id](c, t, sc[i].sceneDur) })),
  letterbox: () => 0,
  overlay: (c, t, info) => {
    const last = info.index === ORDER.length - 1;
    if (THUMB) { thumbArt(c); return; }
    if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0 && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 104 } : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };
window.BUILD = BUILD;

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -24, dur: 4 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') { [.4, 1.1, 1.9, 2.6].forEach(x => a(x, 'thud', -16)); }
    if (id === 'L1') { a(d * .35, 'pop', -12); a(d * .62, 'stamp', -8); }
    if (id === 'L3') { a(.4, 'ticks', -17, { dur: d * .65 }); a(d * .45, 'pop', -12); a(d * .62, 'pop', -13); a(d * .7, 'pop', -13); }
    if (id === 'L4') { a(d * .3, 'thud', -10); a(d * .35, 'stamp', -8); a(d * .6, 'pop', -12); }
    if (id === 'L5') { a(.2, 'pop', -12); a(d * .38, 'stamp', -8); a(d * .62, 'impact', -9); }
    if (id === 'L5b') { a(d * .2, 'riser', -18, { dur: d * .6 }); a(d * .4, 'pop', -12); a(d * .62, 'pop', -13); a(d * .85, 'ping', -13); }
    if (id === 'L6') { a(.3, 'whoosh', -14); a(d * .3, 'pop', -12); a(d * .66, 'stamp', -8); if (!WIDE) { a(d * .72, 'riser', -19, { dur: d * .25 }); a(d * .8, 'pop', -12); } }
    if (id === 'L6b') { a(.2, 'pop', -12); a(.3, 'riser', -19, { dur: d * .6 }); a(d * .9, 'ping', -13); }
    if (id === 'L7') { a(d * .5, 'thud', -11); a(d * .55, 'pop', -12); a(d * .72, 'pop', -12); }
    if (id === 'L8') { a(.2, 'pop', -12); a(d * .36, 'whoosh', -13); a(d * .36, 'pop', -13); a(d * .72, 'pop', -12); }
    if (id === 'L9') { a(.1, 'thud', -10); a(.2, 'pop', -12); a(d * .2, 'whoosh', -14); a(d * .38, 'pop', -13); a(d * .5, 'wind', -20, { dur: d * .5 }); a(d * .82, 'stamp', -8); a(d * .86, 'pop', -12); }
    if (id === 'L10') { [.2, .55, .9].forEach(x => a(x, 'pop', -12)); }
  });
  return cues; };
window.TOTAL = () => S.total;
