/* 2026-12-27 FLAGSHIP: "This Calgary hotel was taken apart, brick by brick" (the King Eddy) · Calgary Insight ORIGINS.
 * Lead identity Storyteller: night drone over the real East Village 3D (OSM footprints + heights, motion/geo/calgary_base.json):
 * the "King Edward Hotel" footprint (13 x 39 m) built from brick blocks that explode, stack on pallets and return (illustration),
 * Studio Bell's real footprint ghosted beside it. Borrowed: Data Explainer (kinetic hook, year stamps, timeline),
 * Civic Analyst (name cards, museum label card, source lines).
 * --param cut=short|wide · --param thumb=1 · --param vd=<17 measured line lengths> */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 100, hook: 136, stampY: 150, chip: 46, pin: 42 } : { hookY: 300, hook: 140, stampY: 330, chip: 52, pin: 48 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [4.0, 5.0, 5.6, 4.4, 4.6, 2.4, 3.4, 6.0, 4.0, 4.0, 4.6, 6.4, 4.2, 4.6, 3.6, 3.4, 2.6];
const LINES = {
 L0: 'This Calgary hotel was taken apart, brick by brick, and put back together.',
 L1: "It's the King Eddy, at Ninth Avenue and Fourth Street Southeast, in the East Village.",
 L2: 'The King Edward Hotel was established in nineteen oh five. It began as a railway hotel.',
 L3: 'Later, it became a legendary blues bar, known as the Home of the Blues.',
 L4: 'Blues greats like Buddy Guy, John Hammond and Pinetop Perkins played here.',
 L5: 'Then, in two thousand four, it closed.',
 L6: 'In two thousand eight, the National Music Centre acquired it.',
 L7: 'But the old building was not safe. So in twenty thirteen, crews took it down, brick by brick.',
 L8: 'Each brick was cleaned, stored and placed on numbered pallets.',
 L9: 'Then the hotel was rebuilt, and its original bricks went back on.',
 L10: 'Its sandstone windowsills, its cornices and its neon sign came back too.',
 L11: "Today it's part of Studio Bell, the National Music Centre, which opened on Canada Day, twenty sixteen.",
 L12: "The old hotel is now the largest artifact in Studio Bell's collection.",
 L13: 'And in July twenty eighteen, the King Eddy reopened as a live music venue.',
 L14: 'Taken apart, brick by brick, so the music could come back.',
 Q: 'Did you know the King Eddy was rebuilt brick by brick?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 15, C: 16 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = WIDE ? ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','L13','L14','Q','C'] : ['L0','L1','L2','L3','L5','L7','L8','L9','L12','L13','Q','C'];
const GAPS = { L6: .9 }; // silence before the reveal (L7)
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (WIDE && GAPS[id]) || (!WIDE && id === 'L5' ? .8 : undefined) })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 }), sc = S.scenes;
const GOLD = '#f2b632', ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', SEP = '#d9b36c', BRICK = '#b5523b', NEON = '#ff4f6d', AMBER = '#ffcf6b';
const lp = (a, b, t) => a + (b - a) * t, ease = (t, a, b, e) => M.seg(t, a, b, e), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix3 = (a, b, p) => [lp(a[0], b[0], p), lp(a[1], b[1], p), lp(a[2], b[2], p)];

// ---------- real geography ----------
const G = window.GEO, BI = G.buildings_downtown.items, find = n => BI.find(b => b.name === n);
const EDDY = find('King Edward Hotel'), BELL = find('Studio Bell');
const EFP = EDDY.fp.slice(0, -1), C0 = EFP.reduce((m, p) => [m[0] + p[0] / EFP.length, m[1] + p[1] / EFP.length], [0, 0]);
const C = [C0[0], C0[1], 0], EH = 9; // OSM has no height for the hotel; 9 m modelling default (not shown or spoken)
const BELLC = [1338, -12, 0], NEAR = b => b !== EDDY && b !== BELL && Math.hypot(b.fp[0][0] - C[0], b.fp[0][1] - C[1]) < 900;
const NEARB = BI.filter(NEAR);

// brick blocks (illustration): courses around the real footprint
const BL = 2.6, BD = .7, BH = 1.0, NC = Math.round(EH / BH);
const ccw = (() => { let a = 0; EFP.forEach((p, i) => { const q = EFP[(i + 1) % EFP.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a > 0 ? EFP : EFP.slice().reverse(); })();
const BR = [];
for (let j = 0; j < NC; j++) ccw.forEach((a, e) => { const b = ccw[(e + 1) % ccw.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [u[1], -u[0]];
  const k = Math.max(1, Math.round(len / BL)), bl = len / k, off = (j % 2) * .5;
  for (let i = 0; i < k; i++) { const f = (i + .5 + off) / k; if (f > 1) continue; const cx = a[0] + u[0] * len * f - n[0] * BD / 2, cy = a[1] + u[1] * len * f - n[1] * BD / 2;
    const win = (j % 3 === 1) && (i % 2 === 1) && j < NC - 1; BR.push({ x: cx, y: cy, z: j * BH, u, n, l: bl * .96, j, e, win, cornice: j === NC - 1, sill: j % 3 === 0 && j > 0 }); } });
BR.forEach((b, i) => { b.i = i; b.r = M.rng(i * 13 + 7)(); });
// pallets south of the hotel (illustration)
const PC = [C[0] + 4, C[1] - 44], NPX = 4, NPY = 3, PS = 3.6, NP = NPX * NPY;
const PAL = []; for (let a = 0; a < NPY; a++) for (let b = 0; b < NPX; b++) PAL.push([PC[0] + (b - (NPX - 1) / 2) * PS, PC[1] + (a - (NPY - 1) / 2) * PS]);
const slot = i => { const p = i % NP, k = Math.floor(i / NP), lay = Math.floor(k / 4), s = k % 4; return [PAL[p][0] + (s % 2 - .5) * 1.25, PAL[p][1] + (Math.floor(s / 2) - .5) * 1.25, .25 + lay * .38]; };

function brickFP(x, y, u, n, l, d) { const hu = l / 2, hd = d / 2; return [[x - u[0] * hu - n[0] * hd, y - u[1] * hu - n[1] * hd], [x + u[0] * hu - n[0] * hd, y + u[1] * hu - n[1] * hd], [x + u[0] * hu + n[0] * hd, y + u[1] * hu + n[1] * hd], [x - u[0] * hu + n[0] * hd, y - u[1] * hu + n[1] * hd]]; }
/* state(b) -> {k: 0 in wall .. 1 at target, mode} ; o.burst: outward float amount ; o.stack: 0..1 per-brick progress to pallet */
function eddy(w, o = {}) {
  const lit = o.lit ?? 0, sep = o.sepia || 0, glowC = o.glow || 0;
  BR.forEach(b => { let x = b.x, y = b.y, z = b.z, u = b.u, n = b.n, l = b.l, d = BD, h = BH * .94, show = true;
    if (o.burst) { const k = cl(o.burst * 1.25 - b.r * .25); const out = M.ease.outCubic(k) * (3 + b.r * 5); x += b.n[0] * out; y += b.n[1] * out; z += M.ease.outCubic(k) * (b.j * .55 + b.r * 2); }
    if (o.stackP != null) { const k = o.stackP(b); if (k > 0) { const T = slot(b.i), e = M.ease.inOutCubic(k), arc = Math.sin(Math.PI * e) * (8 + b.r * 6);
      x = lp(x, T[0], e); y = lp(y, T[1], e); z = lp(z, T[2], e) + arc; const s = lp(1, .45, e); l = lp(l, 1.15, e); d = lp(BD, .55, e); h = lp(h, .34, e); if (e > .5) { u = [1, 0]; n = [0, 1]; } } }
    let col = BRICK; if (b.win) col = lit > 0 ? M.blend('#3a2622', AMBER, lit) : '#3a2622'; if (b.cornice && o.cornice) col = M.blend(BRICK, GOLD, o.cornice); if (b.sill && o.sill && !b.win) col = M.blend(BRICK, '#e7d3a8', o.sill * .8);
    if (sep) col = M.blend(col, SEP, sep * .55); if (o.grey) col = M.blend(col, '#5a5f68', o.grey);
    w.box(brickFP(x, y, u, n, l, d), h, { z0: z, color: col, edge: '#2a1612', edgeW: 1, noFog: true }); });
}
function ghost(w, o = {}) { // neighbours (real footprints) + Studio Bell ghosted
  const dim = o.dim ?? 1, col = o.sepia ? M.blend('#2a3348', '#6e5a44', o.sepia) : '#232c40';
  NEARB.forEach(b => w.box(b.fp, b.h, { color: M.blend(col, '#0a0f18', 1 - dim), windows: o.sepia ? null : AMBER, windowAlpha: .22 * dim }));
  const g = o.bell ?? 1; if (g > 0) w.box(BELL.fp, BELL.h, { color: o.bellSolid ? '#b9784e' : '#7d6a5c', alpha: o.bellSolid ? 1 : .34 * g, edge: '#e0b58a', edgeW: 1.2, grow: o.bellGrow ?? 1 });
}
function base(sky = 'night', o = {}) { const w = M.world({ sky, fog: { near: 300, far: 2200, max: .7 } });
  M.geo.addBase(w, { buildings: false, roads: true, parks: true, colors: { land: o.sepia ? '#4a3d2c' : '#121821', park: '#16221a', water: '#14304f', road: o.sepia ? '#8a7350' : '#4a505c', motorway: '#6f6044' } });
  w.area(EFP, { fill: '#0d1320', order: 1, stroke: GOLD, strokeAlpha: o.outline ?? .9, sw: 3 }); return w; }
const ZW = WIDE ? .72 : 1, cam = (pos, look, fov) => M.camera({ pos: [C[0] + look[0] + (pos[0] - look[0]) * ZW, C[1] + look[1] + (pos[1] - look[1]) * ZW, look[2] + (pos[2] - look[2]) * ZW], look: [C[0] + look[0], C[1] + look[1], look[2]], fov: fov || (WIDE ? 42 : 58) }, W, H);
const at = (p, q) => M.ease.inOutCubic(cl(q)) ;
// views [pos, look]
const V = {
  hookA: [[52, -80, 30], [0, -8, 4]], hookB: [[34, -55, 19], [0, -8, 4]],
  mapA: [[0, -150, 140], [0, 10, 0]], mapB: [[0, -300, 470], [0, 25, 0]],
  sepA: [[-48, -78, 30], [0, 0, 4]], sepB: [[-30, -90, 26], [0, 0, 4]],
  lowA: [[22, -62, 9], [0, -8, 5.5]], lowB: [[14, -56, 8], [0, -6, 5.5]],
  expA: [[44, -104, 46], [2, -24, 4]], expB: [[64, -88, 42], [2, -26, 4]],
  palA: [[34, -84, 24], [4, -44, 1]], palB: [[26, -76, 20], [4, -44, 1]],
  detA: [[20, -64, 10], [0, -14, 5]], detB: [[10, -60, 11], [0, -14, 5]],
};
const vmix = (A, B, p) => [mix3(A[0], B[0], p), mix3(A[1], B[1], p)];
const render = (c, w, v, fov) => { const k = cam(v[0], v[1], fov); w.render(c, k); return k; };

// ---------- 2D furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.25, `rgba(7,13,24,${a})`); g.addColorStop(.75, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || (WIDE ? 120 : 130), y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1452 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const MAPC = c => note(c, WIDE ? 'Map: © OpenStreetMap contributors (ODbL) · City of Calgary Open Data · bricks and pallets: illustration' : 'Map: © OpenStreetMap contributors · City of Calgary Open Data', 0);
const SRC = (c, s) => note(c, s, 1);
const pin = (c, k3, p3, s, k, o = {}) => { if (k <= 0) return; const p = k3.project(p3); if (!p) return; const dy = o.dy ?? (WIDE ? -90 : -120), size = o.size || L.pin, r = Math.min(1, k); c.save(); c.globalAlpha = r; c.strokeStyle = o.color || GOLD; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; const X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w); const Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.86)'; c.fill(); c.strokeStyle = o.color || GOLD; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 150 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };
function notes(c, k3, t, k) { if (k <= 0) return; const q = M.rng(5); c.save(); for (let i = 0; i < 14; i++) { const a = q(), b = q(), ph = ((t * (.25 + a * .2) + b) % 1); const p = k3.project([C[0] + (a - .5) * 14, C[1] - 6 + (b - .5) * 30, 7 + ph * 16]); if (!p) continue;
  c.globalAlpha = k * Math.min(1, ph * 4, (1 - ph) * 3); M.text(c, i % 2 ? '♪' : '♫', p.x, p.y, { size: (WIDE ? 54 : 64) * (.8 + a * .5), weight: 700, align: 'center', color: i % 3 ? AMBER : '#fff', shadow: 14 }); } c.restore(); }
function glow(c, k3, k, col = AMBER) { if (k <= 0) return; const p = k3.project([C[0], C[1] - 8, 4]); if (!p) return; const r = Math.min(900, p.k * 40); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(255,190,110,${.32 * k})`); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.fillRect(p.x - r, p.y - r, r * 2, r * 2); c.restore(); }
function neonText(c, s, y, t, k) { if (k <= 0) return; const fl = (Math.sin(t * 23) > .82 && t < 1.2) ? .35 : 1, size = WIDE ? 124 : 128; c.save(); c.globalAlpha = Math.min(1, k) * fl; c.font = M.font(size, 900); c.textAlign = 'center'; c.textBaseline = 'top'; c.shadowColor = NEON; c.shadowBlur = 40; c.lineWidth = 6; c.strokeStyle = NEON; const lines = WIDE ? [s] : s.split('|'); lines.forEach((l, i) => { c.strokeText(l.replace('|', ' '), CX, y + i * size * 1.05); }); c.shadowBlur = 12; c.fillStyle = '#ffe3ea'; lines.forEach((l, i) => c.fillText(l.replace('|', ' '), CX, y + i * size * 1.05)); c.restore(); }
function neonSign(w, k) { if (k <= 0) return; const a = ccw[0], b = ccw[1]; // corner nearest the camera (south-east) gets a stylised sign (illustration)
  const sx = C[0] + 6.9, sy = C[1] - 20, z0 = 3; w.cube([sx, sy, z0], [.5, 1.6, 4 * k], { color: '#5a1020', noFog: true });
  w.at([sx + .3, sy, z0 + 2 * k], (ctx, sp) => { const r = Math.max(20, sp.k * 3.4); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, r * 2.4); g.addColorStop(0, `rgba(255,80,110,${.75 * k})`); g.addColorStop(1, 'rgba(255,80,110,0)'); ctx.fillStyle = g; ctx.fillRect(sp.x - r * 2.4, sp.y - r * 2.4, r * 4.8, r * 4.8); ctx.restore(); }); }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const w = base('night'); ghost(w); const burst = Math.sin(Math.PI * cl((t + .9) / 3.6)); eddy(w, { burst: burst, lit: .5 });
    const k3 = render(c, w, vmix(V.hookA, V.hookB, ease(t, 0, d, 'inOutSine'))); glow(c, k3, .6);
    band(c, WIDE ? 30 : 200, WIDE ? 420 : 820, .55); M.kinetic(c, 'This hotel was taken apart', t, CX, L.hookY, { size: L.hook, maxW: WIDE ? 1600 : 880, t0: -.12, every: .12, weight: 900, highlight: ['apart'], accent: ORANGE });
    pin(c, k3, [C[0], C[1] - 10, EH + 1], 'KING EDDY', ease(t, 2.4, 2.8, 'outBack'), { dy: WIDE ? -70 : -90 }); MAPC(c); },
  L1: (c, t, d) => { const w = base('night'); ghost(w); eddy(w, { lit: .5 }); const k3 = render(c, w, vmix(V.mapA, V.mapB, ease(t, 0, d, 'inOutCubic')), WIDE ? 40 : 54);
    pin(c, k3, [C[0], C[1], EH], 'KING EDDY', ease(t, .3, .7, 'outBack'), { dx: WIDE ? -160 : -120, dy: WIDE ? -100 : -150 });
    pin(c, k3, [BELLC[0], BELLC[1], 15], 'STUDIO BELL', ease(t, d * .45, d * .45 + .4, 'outBack'), { color: '#fff', dx: WIDE ? 170 : 120, dy: WIDE ? -100 : -150 });
    chip(c, '9 AVENUE & 4 STREET SE · EAST VILLAGE', WIDE ? 140 : 1160, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? L.chip : 40 }); north(c, ease(t, 0, .6)); MAPC(c); },
  L2: (c, t, d) => { const s = ease(t, .1, d * .5, 'inOutCubic'), w = base('night', { sepia: s }); ghost(w, { dim: 1 - s * .75, sepia: s, bell: 1 - s }); eddy(w, { sepia: s, lit: .3 });
    render(c, w, vmix(V.sepA, V.sepB, ease(t, 0, d, 'linear'))); if (s > 0) { c.fillStyle = `rgba(110,85,50,${.25 * s})`; c.fillRect(0, 0, W, H); }
    band(c, WIDE ? 70 : 230, WIDE ? 500 : 820, .5); big(c, 'EST. 1905', t, d * .2, { size: WIDE ? 150 : 160, color: SEP });
    chip(c, 'RAILWAY HOTEL', L.stampY + (WIDE ? 190 : 210), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#fff2d2', color: NAVY }); SRC(c, 'Sources: Studio Bell; CBC News, 2013'); MAPC(c); },
  L3: (c, t, d) => { const w = base('night'); ghost(w, { dim: .7 }); eddy(w, { lit: ease(t, 0, .8) }); const k3 = render(c, w, vmix(V.lowA, V.lowB, t / d)); glow(c, k3, 1); notes(c, k3, t, ease(t, .3, 1));
    band(c, WIDE ? 70 : 230, WIDE ? 420 : 720, .45); neonText(c, WIDE ? 'HOME OF THE BLUES' : 'HOME OF|THE BLUES', L.stampY, t, ease(t, d * .3, d * .3 + .2));
    SRC(c, 'Notes: illustration · Sources: CBC News, 2013; Canada\'s History'); MAPC(c); },
  L4: (c, t, d) => { c.fillStyle = INK; c.fillRect(0, 0, W, H); [[.2, '#ff4f6d'], [.5, '#f2b632'], [.8, '#6fb8ff']].forEach(([fx, col], i) => { const x = W * fx + Math.sin(t * .8 + i) * 40, g = c.createRadialGradient(x, H * .05, 0, x, H * .5, H * .7); g.addColorStop(0, col + '55'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
    M.text(c, 'ON THE KING EDDY STAGE', CX, WIDE ? 150 : 330, { size: WIDE ? 50 : 52, weight: 800, align: 'center', color: GOLD });
    const names = [['BUDDY', 'GUY'], ['JOHN', 'HAMMOND'], ['PINETOP', 'PERKINS']];
    names.forEach(([a, b], i) => { const t0 = d * (.15 + i * .2), k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const x = WIDE ? W * (.2 + i * .3) : CX, y = WIDE ? 420 : 470 + i * 280, sc2 = lp(1.4, 1, k);
      c.save(); c.translate(x, y); c.scale(sc2, sc2); c.globalAlpha = Math.min(1, k * 1.5); M.text(c, a, 0, 0, { size: WIDE ? 80 : 84, weight: 700, align: 'center', color: '#dfe7f2' }); M.text(c, b, 0, WIDE ? 88 : 90, { size: 110, weight: 900, align: 'center', color: '#fff' }); c.restore(); });
    SRC(c, 'Sources: Canada\'s History; National Music Centre, 2015'); },
  L5: (c, t, d) => { const off = ease(t, .1, d * .6, 'linear'), w = base('night'); ghost(w, { dim: .6 }); eddy(w, { lit: 1 - off, grey: off * .7 }); const k3 = render(c, w, vmix(V.lowB, V.lowA, t / d * .3)); glow(c, k3, 1 - off);
    c.fillStyle = `rgba(7,13,24,${.35 * off})`; c.fillRect(0, 0, W, H); band(c, WIDE ? 70 : 230, WIDE ? 420 : 700, .45); big(c, 'CLOSED · 2004', t, d * .45, { size: WIDE ? 140 : 130, color: '#fff' }); SRC(c, 'Sources: Studio Bell; Canada\'s History'); MAPC(c); },
  L6: (c, t, d) => { const w = base('night'); ghost(w, { dim: .5 }); eddy(w, { grey: .7 }); render(c, w, vmix(V.sepB, V.sepA, t / d)); c.fillStyle = 'rgba(7,13,24,.55)'; c.fillRect(0, 0, W, H);
    M.timeline(c, { x: WIDE ? 300 : 120, y: WIDE ? 700 : 1100, w: WIDE ? 1320 : 720, from: 1905, to: 2008, p: ease(t, .1, d * .7, 'inOutCubic'), events: [{ year: 1905, label: 'Established' }, { year: 2004, label: 'Closed' }, { year: 2008, label: 'Acquired' }], size: WIDE ? 44 : 46, labelW: WIDE ? 300 : 240, headSize: 10, headOffset: -6000 });
    chip(c, 'ACQUIRED BY THE NATIONAL MUSIC CENTRE · 2008', WIDE ? 200 : 380, ease(t, d * .65, d * .65 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? L.chip : 34 }); SRC(c, 'Source: Studio Bell'); },
  L7: (c, t, d) => { const t0 = d * .3, span = d * .62; const sp = b => cl((t - t0 - (NC - 1 - b.j) / NC * span * .75 - b.r * span * .12) / (span * .3));
    const w = base('night'); ghost(w, { dim: .8 }); eddy(w, { stackP: sp, grey: .15 }); PAL.forEach(p => w.box([[p[0] - 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] + 1.5], [p[0] - 1.5, p[1] + 1.5]], .22, { color: '#8a6a44', noFog: true }));
    render(c, w, vmix(V.expA, V.expB, ease(t, 0, d, 'inOutSine'))); band(c, WIDE ? 50 : 210, WIDE ? 480 : 820, .5);
    chip(c, 'NOT SAFE', L.stampY - (WIDE ? 20 : 0), ease(t, .1, .45, 'outBack') * (1 - ease(t, t0 - .2, t0)), { bg: NEON, color: '#fff', size: WIDE ? 60 : 64 });
    big(c, '2013', t, t0, { size: WIDE ? 150 : 170, color: GOLD, y: L.stampY - 20 }); chip(c, 'BRICK BY BRICK', L.stampY + (WIDE ? 170 : 200), ease(t, t0 + .5, t0 + .85, 'outBack'), { bg: '#fff', color: NAVY });
    SRC(c, 'Bricks: illustration · Sources: Global News; CBC News'); MAPC(c); },
  L8: (c, t, d) => { const w = base('night'); ghost(w, { dim: .5, bell: .5 }); eddy(w, { stackP: () => 1 });
    PAL.forEach((p, i) => { w.box([[p[0] - 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] + 1.5], [p[0] - 1.5, p[1] + 1.5]], .22, { color: '#8a6a44', noFog: true });
      const k = [0, 3, 8, 11].includes(i) ? ease(t, d * (.1 + i * .04), d * (.1 + i * .04) + .25, 'outBack') : 0; if (k > 0) w.at([p[0], p[1], 2.2], (ctx, sp) => { M.chip(ctx, 'No. ' + String(i + 1).padStart(3, '0'), sp.x, sp.y, { align: 'center', size: Math.max(22, Math.min(40, sp.k * 1.1)), bg: '#f3ecd9', color: '#3a2f1c', alpha: Math.min(1, k) }); }); });
    render(c, w, vmix(V.palA, V.palB, ease(t, 0, d, 'linear'))); band(c, WIDE ? 70 : 230, WIDE ? 420 : 740, .5);
    const y0 = L.stampY; chip(c, 'CLEANED', y0, ease(t, d * .15, d * .15 + .3, 'outBack'), { bg: '#9fd0f0', color: NAVY }); chip(c, 'STORED', y0 + (WIDE ? 80 : 96), ease(t, d * .35, d * .35 + .3, 'outBack'), { bg: '#fff2d2', color: NAVY }); chip(c, 'NUMBERED PALLETS', y0 + (WIDE ? 160 : 192), ease(t, d * .55, d * .55 + .3, 'outBack'), { bg: GOLD, color: NAVY });
    SRC(c, 'Pallets and numbers: illustration · Source: Canada\'s History'); MAPC(c); },
  L9: (c, t, d) => { const span = d * .8; const sp = b => 1 - cl((t - .2 - b.j / NC * span * .7 - b.r * span * .1) / (span * .3));
    const w = base('night'); ghost(w, { dim: .8 }); eddy(w, { stackP: sp }); PAL.forEach(p => w.box([[p[0] - 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] - 1.5], [p[0] + 1.5, p[1] + 1.5], [p[0] - 1.5, p[1] + 1.5]], .22, { color: '#8a6a44', noFog: true }));
    render(c, w, vmix(V.expB, V.expA, ease(t, 0, d, 'inOutSine'))); band(c, WIDE ? 50 : 210, WIDE ? 420 : 720, .5);
    big(c, 'REBUILT', t, d * .55, { size: WIDE ? 140 : 150, color: GOLD, y: L.stampY - 20 }); chip(c, 'ORIGINAL BRICKS', L.stampY + (WIDE ? 150 : 170), ease(t, d * .7, d * .7 + .3, 'outBack'), { bg: BRICK, color: '#fff' });
    SRC(c, 'Bricks: illustration · Sources: Canada\'s History; NMC'); MAPC(c); },
  L10: (c, t, d) => { const w = base('night'); ghost(w, { dim: .7 }); eddy(w, { lit: .6, sill: ease(t, d * .15, d * .35), cornice: ease(t, d * .4, d * .6) }); neonSign(w, ease(t, d * .65, d * .85));
    const k3 = render(c, w, vmix(V.detA, V.detB, t / d)); band(c, WIDE ? 70 : 230, WIDE ? 460 : 800, .5);
    const y0 = L.stampY; chip(c, 'SANDSTONE WINDOWSILLS', y0, ease(t, d * .15, d * .15 + .3, 'outBack'), { bg: '#e7d3a8', color: NAVY }); chip(c, 'CORNICES', y0 + (WIDE ? 80 : 96), ease(t, d * .4, d * .4 + .3, 'outBack'), { bg: GOLD, color: NAVY }); chip(c, 'NEON SIGN', y0 + (WIDE ? 160 : 192), ease(t, d * .65, d * .65 + .3, 'outBack'), { bg: NEON, color: '#fff' });
    SRC(c, 'Details and sign: illustration · Source: Canada\'s History'); MAPC(c); },
  L11: (c, t, d) => { const g = ease(t, .1, d * .55, 'inOutCubic'), w = base('night'); ghost(w, { bell: 1, bellSolid: true, bellGrow: g }); eddy(w, { lit: .6 });
    const k3 = render(c, w, [[ -60 + 160 * Math.cos(-1.9 + .5 * t / d), -12 + 160 * Math.sin(-1.9 + .5 * t / d), 70], [30, -5, WIDE ? 22 : 6]]);
    pin(c, k3, [BELLC[0], BELLC[1], 15.2 * g], 'STUDIO BELL', ease(t, d * .35, d * .35 + .4, 'outBack'), { color: '#fff', dy: WIDE ? -70 : -160, dx: WIDE ? 120 : 0 });
    pin(c, k3, [C[0], C[1], EH], 'KING EDDY', ease(t, d * .15, d * .15 + .4, 'outBack'), { dx: WIDE ? -140 : -60, dy: WIDE ? -70 : -100 });
    band(c, WIDE ? 50 : 210, WIDE ? 420 : 720, .5); chip(c, 'STUDIO BELL · NATIONAL MUSIC CENTRE', L.stampY, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: '#fff', color: NAVY, size: WIDE ? L.chip : 38 });
    big(c, 'OPENED CANADA DAY 2016', t, d * .62, { size: WIDE ? 104 : 108, color: GOLD, y: L.stampY + (WIDE ? 100 : 110), maxW: WIDE ? 1700 : 880 }); SRC(c, 'Sources: Canada\'s History; CBC News, 2015'); MAPC(c); },
  L12: (c, t, d) => { const w = base('night'); ghost(w, { bell: 1 }); eddy(w, { lit: .6 }); const k3 = render(c, w, vmix(V.sepB, V.sepA, t / d)); glow(c, k3, .6);
    c.fillStyle = 'rgba(7,13,24,.35)'; c.fillRect(0, 0, W, H); band(c, WIDE ? 50 : 210, WIDE ? 520 : 860, .5);
    big(c, 'THE LARGEST ARTIFACT', t, .15, { size: WIDE ? 112 : 110, color: '#fff', y: L.stampY - 20, maxW: WIDE ? 1700 : 900 }); big(c, 'IN THE COLLECTION', t, .45, { size: WIDE ? 92 : 92, color: GOLD, y: L.stampY + (WIDE ? 110 : 230), maxW: WIDE ? 1700 : 900 });
    const k = ease(t, d * .35, d * .35 + .4, 'outCubic'); if (k > 0) { const cw = WIDE ? 560 : 640, ch = WIDE ? 220 : 250, x = WIDE ? W - cw - 90 : CX - cw / 2, y = (WIDE ? 640 : 1020) + (1 - k) * 60; c.save(); c.globalAlpha = k; c.fillStyle = '#f3ecd9'; M.rr(c, x, y, cw, ch, 10); c.fill(); c.fillStyle = BRICK; c.fillRect(x, y, 14, ch);
      M.text(c, 'ARTIFACT', x + 44, y + 28, { size: 30, weight: 800, color: '#7a5a3a', shadow: false, tracking: .12 }); M.text(c, 'King Edward Hotel', x + 44, y + 78, { size: WIDE ? 52 : 56, weight: 800, color: '#1b2533', shadow: false }); M.text(c, 'Established 1905 · Studio Bell, Calgary', x + 44, y + (WIDE ? 152 : 160), { size: 30, weight: 500, color: '#4a5565', shadow: false }); c.restore(); }
    SRC(c, 'Source: Canada\'s History'); MAPC(c); },
  L13: (c, t, d) => { const w = base('night'); ghost(w, { dim: .7 }); eddy(w, { lit: ease(t, .2, d * .5) }); neonSign(w, ease(t, .2, d * .4)); const k3 = render(c, w, vmix(V.lowA, V.detA, t / d)); glow(c, k3, ease(t, .2, d * .5)); notes(c, k3, t, ease(t, d * .3, d * .6));
    band(c, WIDE ? 50 : 210, WIDE ? 420 : 720, .5); big(c, 'REOPENED · JULY 2018', t, d * .3, { size: WIDE ? 120 : 112, color: GOLD, y: L.stampY - 20, maxW: WIDE ? 1700 : 900 }); chip(c, 'LIVE MUSIC', L.stampY + (WIDE ? 150 : 270), ease(t, d * .55, d * .55 + .3, 'outBack'), { bg: NEON, color: '#fff' });
    SRC(c, 'Sources: Studio Bell; National Music Centre'); MAPC(c); },
  L14: (c, t, d) => { const w = base('night'); ghost(w); const burst = .25 * Math.sin(Math.PI * cl(t / d)); eddy(w, { lit: 1, burst }); neonSign(w, 1);
    const k3 = render(c, w, [[90 * Math.cos(-1.75 + .45 * t / d), -12 + 90 * Math.sin(-1.75 + .45 * t / d), 36], [0, -6, 5]]); glow(c, k3, 1); notes(c, k3, t, .7);
    band(c, WIDE ? 50 : 210, WIDE ? 460 : 800, .5); big(c, 'TAKEN APART', t, d * .1, { size: WIDE ? 120 : 130, color: SEP, y: L.stampY - 20 }); big(c, 'BROUGHT BACK', t, d * .4, { size: WIDE ? 120 : 130, color: '#fff', y: L.stampY + (WIDE ? 120 : 140) }); MAPC(c); },
  Q: (c, t, d) => { const w = base('night'); ghost(w); eddy(w, { lit: .6 }); const k3 = render(c, w, vmix(V.hookA, V.hookB, .7 + .2 * t / d)); glow(c, k3, .6);
    band(c, WIDE ? 30 : 200, WIDE ? 560 : 900, .55); M.kinetic(c, 'Did you know it was rebuilt brick by brick?', t, CX, L.hookY, { size: WIDE ? 120 : 120, maxW: WIDE ? 1600 : 860, weight: 900, every: .07, highlight: ['rebuilt', 'brick?'], accent: ORANGE }); MAPC(c); },
  C: (c, t, d) => { const w = base('night'); ghost(w); eddy(w, { lit: .6 }); render(c, w, vmix(V.hookA, V.hookB, .9 + .1 * t / d)); c.fillStyle = 'rgba(7,13,24,.55)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Rebuilt brick by brick? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'dissolve', dur: .5 }, L1: { kind: 'dissolve', dur: .6 }, L2: { kind: 'dissolve', dur: .5 }, L3: { kind: 'push', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'cut' }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'push', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'dissolve', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'dissolve', dur: .5 }, L12: { kind: 'dissolve', dur: .4 }, L13: { kind: 'dissolve', dur: .5 }, L14: { kind: 'dissolve', dur: .4 }, Q: { kind: 'cut' } };
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { const w = base('night'); ghost(w); eddy(w, { burst: .85, lit: .6 }); const k3 = render(c, w, WIDE ? vmix(V.hookA, V.hookB, .45) : [[36, -58, 18], [0, -8, 16]]); glow(c, k3, .7); band(c, WIDE ? -160 : 180, WIDE ? 700 : 1000, .6);
  if (!WIDE) { M.text(c, 'THIS HOTEL WAS', CX, 330, { size: 128, weight: 900, align: 'center' }); M.text(c, 'TAKEN', CX, 480, { size: 230, weight: 900, align: 'center', color: ORANGE }); M.text(c, 'APART', CX, 700, { size: 230, weight: 900, align: 'center', color: ORANGE }); }
  else { M.text(c, 'THIS HOTEL WAS', 80, 60, { size: 140, weight: 900 }); M.text(c, 'TAKEN APART', 80, 220, { size: 200, weight: 900, color: ORANGE }); }
  pin(c, k3, [C[0], C[1] - 10, EH + 1], 'KING EDDY', 1, { dy: WIDE ? 90 : 120, size: WIDE ? 56 : 62, dx: WIDE ? 380 : 0 });
  const s = WIDE ? 64 : 84, x = WIDE ? 80 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));
window.PRELOAD = async () => { await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©♪♫'))); };
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { vignette: THUMB ? 0 : .14, grain: THUMB ? 0 : .03 }, scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: ORDER[i + 1] ? TRANS[id] : undefined, draw: (c, t) => THUMB ? thumbArt(c) : D[id](c, t, sc[i].sceneDur) })), letterbox: () => 0,
  overlay: (c, t, info) => { if (THUMB) return; const last = info.index === ORDER.length - 1; if (t > 3 && !last) originsHeader(c);
    if (info.index > 0 && !last && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 130 } : { bottom: 1420 });
    const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); } }); };
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'city', gain: -26, dur: 4 }];
  for (let k = 0; k < 8; k++) cues.push({ t: .2 + k * .12, sfx: 'pop', gain: -20 }); for (let k = 0; k < 8; k++) cues.push({ t: 2.0 + k * .12, sfx: 'pop', gain: -20 });
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -17 : -12 }); }
    if (id === 'L1') { a(.3, 'ping', -14); a(d * .45, 'ping', -15); a(d * .25, 'pop', -13); }
    if (id === 'L2') { a(0, 'swell', -18, { dur: d * .6 }); a(d * .2, 'stamp', -9); a(d * .6, 'pop', -12); }
    if (id === 'L3') { a(d * .3, 'riser', -20, { dur: .5 }); a(d * .5, 'ping', -15); }
    if (id === 'L4') { a(d * .15, 'thud', -11); a(d * .35, 'thud', -11); a(d * .55, 'thud', -11); }
    if (id === 'L5') { a(d * .45, 'thud', -8); }
    if (id === 'L6') { a(d * .1, 'riser', -20, { dur: d * .6 }); a(d * .65, 'pop', -12); }
    if (id === 'L7') { a(.1, 'stamp', -10); a(d * .3, 'impact', -8); for (let k = 0; k < 14; k++) a(d * .35 + k * d * .045, 'pop', -19); }
    if (id === 'L8') { a(d * .15, 'pop', -12); a(d * .35, 'pop', -12); a(d * .55, 'pop', -12); }
    if (id === 'L9') { for (let k = 0; k < 12; k++) a(.3 + k * d * .05, 'pop', -19); a(d * .55, 'stamp', -9); a(d * .4, 'swell', -17, { dur: d * .5 }); }
    if (id === 'L10') { a(d * .15, 'pop', -12); a(d * .4, 'pop', -12); a(d * .65, 'ping', -12); }
    if (id === 'L11') { a(.1, 'riser', -20, { dur: d * .45 }); a(d * .62, 'stamp', -9); }
    if (id === 'L12') { a(.15, 'stamp', -10); a(.45, 'stamp', -11); a(d * .35, 'whoosh', -15); }
    if (id === 'L13') { a(d * .3, 'impact', -9); a(0, 'swell', -17, { dur: d * .6 }); a(d * .55, 'pop', -12); }
    if (id === 'L14') { a(d * .1, 'stamp', -11); a(d * .4, 'stamp', -10); }
    if (id === 'Q') a(0, 'impact', -10); });
  return cues; };
window.TOTAL = () => S.total;
