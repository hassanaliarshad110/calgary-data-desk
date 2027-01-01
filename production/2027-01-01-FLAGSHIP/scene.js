/* 2027-01-01 FLAGSHIP: "Watch the Beltline rise: from houses and warehouses to towers" · Calgary Insight ORIGINS.
 * Lead identity Storyteller: every building standing in the Beltline today (City of Calgary 3D Buildings, cchr-krqg: real
 * outline + HEIGHT_MAX; year = MIN_SPACE_AYOC, else the lot's year in the 2026 assessment, 4bsw-nn7w; 1900 = not recorded),
 * shown (a) as a low 3D drone view rising year by year and (b) on a north-up night map with the real streets, today's CPR
 * tracks (b7du-6647) and the community boundary. Borrowed: Data Explainer (kinetic hook, year counter, 1-in-5 slam, bars),
 * Civic Analyst (source lines, attributed City wording, schematic spurs/route).
 * --param cut=short|wide · --param thumb=1 · --param vd=<14 measured line lengths>. --assets assets/ (beltline.js) */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 90, hook: 124, stampY: 140, chip: 46, name: 104 } : { hookY: 300, hook: 128, stampY: 330, chip: 54, name: 110 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [3.6, 3.6, 7.0, 4.6, 4.4, 4.8, 5.6, 5.4, 5.6, 6.4, 9.6, 4.6, 4.2, 2.6];
const LINES = {
 L0: 'Watch this part of Calgary go from houses and warehouses to towers.',
 L1: 'This is the Beltline, just south of downtown, across the railway tracks.',
 L2: "Its name comes from a streetcar line. In nineteen oh nine, Calgary's new streetcar system opened the belt line, a loop around part of the neighbourhood.",
 L3: 'Before the First World War, a building boom filled its streets with homes and small apartment buildings.',
 L4: 'Along the tracks, a warehouse district grew, with rail spurs running to the loading docks.',
 L5: 'After the Second World War, trucks took over from rail freight, and the warehouses lost their purpose.',
 L6: 'Then, from the nineteen sixties, family homes in the western part, called Connaught, were replaced by large apartment buildings.',
 L7: "Condo towers followed in the seventies, and the City says Connaught became Calgary's first high-rise neighbourhood.",
 L8: 'Yet the Beltline only became one community in two thousand and three, when Connaught and Victoria Park, the eastern part, were merged.',
 L9: 'And the towers kept coming. In the twenty twenty-one census, one in five homes here had been built since twenty sixteen.',
 L10: 'In that census, about twenty-six thousand people lived here, and more than eight in ten homes were in apartment buildings of five or more storeys. Across Calgary, it was fewer than one in ten.',
 L11: 'Yet between the towers, some of the old apartment blocks and warehouses are still standing.',
 Q: 'So which Beltline do you like better: the old buildings, or the new towers?',
 C: 'Old or new? Drop your thoughts below.',
};
const IDX = { Q: 12, C: 13 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = WIDE ? ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','Q','C'] : ['L0','L1','L2','L4','L6','L7','L8','L9','L11','Q','C'];
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 }), sc = S.scenes;
const GOLD = '#ffc24a', WARM = '#f0a850', SAND = '#d9c59c', BLUE = '#4f9cff', TEAL = '#8ff0e2', ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#060c18', GREY = '#56627a';
const lp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (t, a, b, e) => M.seg(t, a, b, e);
const ERA = y => !y ? GREY : y <= 1914 ? WARM : y < 1960 ? SAND : y < 1990 ? BLUE : TEAL;
// grid references (metres from the pack origin), measured from City Street Centreline
const X14 = -1597, X1 = 419, X4 = 26, Y12 = -306, Y17 = -760, Y10 = -95, Y11 = -200;

// ---------- data (built once) ----------
let BLD, STP, STMAJ, STLANE, RAILP, RAILS, BND, BNDPTS, WAT, RIV, ST3, MAJL, SPURS;
function build() {
  const G = window.GEO;
  BLD = window.BLD.map(b => { const y = b[0] === 1900 ? 0 : b[0], fp = []; for (let i = 2; i < b.length; i += 2) fp.push([b[i], b[i + 1]]);
    const cx = fp.reduce((a, p) => a + p[0], 0) / fp.length, cy = fp.reduce((a, p) => a + p[1], 0) / fp.length; const p = new Path2D(); fp.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath();
    return { y, h: Math.max(3, b[1]), fp, cx, cy, p, ware: cy < -85 && cy > -215 && cx > X4 && cx < 950 }; });
  STP = new Path2D(); STMAJ = new Path2D(); STLANE = new Path2D(); ST3 = []; MAJL = [];
  for (const s of window.ST) { const code = s[0], pts = []; for (let i = 1; i < s.length; i += 2) pts.push([s[i], s[i + 1]]);
    const path = code & 1 ? STLANE : code & 2 ? STMAJ : STP; pts.forEach((q, i) => i ? path.lineTo(q[0], q[1]) : path.moveTo(q[0], q[1]));
    if (!(code & 1)) ST3.push({ pts, maj: !!(code & 2) });
    if (code & 2) { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); MAJL.push({ pts, c, len: c[c.length - 1] }); } }
  MAJL = MAJL.filter(r => r.len > 60);
  RAILP = new Path2D(); RAILS = [];
  for (const r of window.RAIL) { const pts = []; for (let i = 0; i < r.length; i += 2) pts.push([r[i], r[i + 1]]); RAILS.push(pts); pts.forEach((q, i) => i ? RAILP.lineTo(q[0], q[1]) : RAILP.moveTo(q[0], q[1])); }
  const bl = G.communities.items.find(i => i.name === 'BELTLINE').polys; BNDPTS = bl[0][0]; BND = new Path2D(); BNDPTS.forEach((q, i) => i ? BND.lineTo(q[0], q[1]) : BND.moveTo(q[0], q[1])); BND.closePath();
  const P = rs => { const p = new Path2D(); rs.forEach(r => r.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); return p; };
  WAT = new Path2D(); G.water.forEach(w => w.polys.forEach(poly => WAT.addPath(P(poly))));
  RIV = new Path2D(); G.rivers.forEach(r => r.lines.forEach(l => l.forEach((q, i) => i ? RIV.lineTo(q[0], q[1]) : RIV.moveTo(q[0], q[1]))));
  // schematic rail spurs: from the nearest track point north of the lane, curving into the lane between 10 and 11 Ave
  const near = x => { let best = null, bd = 1e9; RAILS.forEach(l => l.forEach(p => { const d = Math.abs(p[0] - x) + Math.abs(p[1] + 20) * 2; if (p[1] > -80 && p[1] < 80 && d < bd) { bd = d; best = p; } })); return best || [x, -20]; };
  SPURS = [120, 300, 480, 660, 820].map(x => { const a = near(x); return [a, [a[0] + 40, a[1] - 60], [x + 120, (Y10 + Y11) / 2 + 10], [x + 230, (Y10 + Y11) / 2]]; });
}
window.PRELOAD = async () => {
  await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©')));
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'beltline.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  build();
};

// ---------- 2D map: centre (m east, m north), metres per pixel ----------
const V = (x, y, m) => ({ x, y, m });
const mv = (a, b, p) => ({ x: lp(a.x, b.x, p), y: lp(a.y, b.y, p), m: Math.exp(lp(Math.log(a.m), Math.log(b.m), p)) });
const ALL = WIDE ? V(150, -640, 2.25) : V(120, -560, 3.75), ALL2 = WIDE ? V(150, -600, 2.0) : V(120, -560, 3.35);
const EAST = WIDE ? V(470, -170, .85) : V(470, -170, 1.25), EAST2 = WIDE ? V(520, -160, .7) : V(500, -160, 1.05);
let VW = ALL;
const PX = (x, y) => ({ x: W / 2 + (x - VW.x) / VW.m, y: H / 2 - (y - VW.y) / VW.m });
function world(c, v) { VW = v; c.setTransform(1 / v.m, 0, 0, -1 / v.m, W / 2 - v.x / v.m, H / 2 + v.y / v.m); }
function screen(c) { c.setTransform(1, 0, 0, 1, 0, 0); }
/** o: Y (year cutoff; buildings built after are hidden), bA (building alpha), bnd (0..1 boundary draw), rail (glow), hi (fn b -> highlight), dimOthers */
function map(c, v, o = {}) {
  VW = v; screen(c); const g0 = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75); g0.addColorStop(0, '#0f1c33'); g0.addColorStop(1, INK); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  world(c, v); const m = v.m, lw = px => px * m; c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(40,100,170,.6)'; c.fill(WAT, 'evenodd'); c.strokeStyle = 'rgba(90,160,230,.8)'; c.lineWidth = Math.max(lw(3), 22); c.stroke(RIV);
  c.globalAlpha = .22; c.strokeStyle = '#8fa3c4'; c.lineWidth = lw(.8); c.stroke(STLANE);
  c.globalAlpha = .5; c.strokeStyle = '#7f93b8'; c.lineWidth = lw(1.4); c.stroke(STP);
  c.globalAlpha = .75; c.strokeStyle = '#a9b9d6'; c.lineWidth = lw(2.4); c.stroke(STMAJ); c.globalAlpha = 1;
  // buildings
  const Y = o.Y ?? 3000, bA = o.bA ?? .92;
  for (const b of BLD) { if (b.y && b.y > Y) continue; if (!b.y && Y < 2025) continue; let a = bA; const hi = o.hi ? o.hi(b) : 0;
    if (o.hi && o.dimOthers && !hi) a *= o.dimOthers; if (b.y && Y < 3000) a *= cl((Y - b.y + 1) / 2.5);
    if (a <= .01) continue; c.globalAlpha = a; c.fillStyle = hi ? (o.hiColor || GOLD) : ERA(b.y); c.fill(b.p);
    if (hi) { c.strokeStyle = '#fff'; c.lineWidth = lw(1.6); c.stroke(b.p); } }
  c.globalAlpha = 1;
  // tracks
  c.save(); if (o.rail > 0) { c.shadowColor = GOLD; c.shadowBlur = 16 * o.rail; } c.strokeStyle = o.rail > 0 ? '#ffe3a3' : '#cdb98e'; c.lineWidth = Math.max(lw(2.6), 5 * m); c.stroke(RAILP); c.restore();
  // boundary (dashed), drawn on with o.bnd
  if ((o.bnd ?? 1) > 0) { c.save(); c.globalAlpha = .85; c.strokeStyle = '#ffffff'; c.lineWidth = lw(3.2); c.setLineDash([lw(16), lw(10)]);
    if ((o.bnd ?? 1) >= 1) c.stroke(BND); else { const n = BNDPTS.length, k = (o.bnd) * (n - 1); c.beginPath(); for (let i = 0; i <= Math.floor(k); i++) i ? c.lineTo(BNDPTS[i][0], BNDPTS[i][1]) : c.moveTo(BNDPTS[i][0], BNDPTS[i][1]); const i0 = Math.floor(k), f = k - i0; if (i0 < n - 1) c.lineTo(lp(BNDPTS[i0][0], BNDPTS[i0 + 1][0], f), lp(BNDPTS[i0][1], BNDPTS[i0 + 1][1], f)); c.stroke(); }
    c.restore(); }
  screen(c);
}

// ---------- 3D drone view ----------
const T3 = WIDE ? [150, -620, 0] : [-150, -560, 0];
const CAMS = {
  a: p => M.moves.orbit(T3, WIDE ? 3300 : 3350, WIDE ? 1250 : 1500, WIDE ? 236 : 197, WIDE ? 12 : 10, p),
  west: p => M.moves.orbit(WIDE ? [-500, -480, 0] : [-650, -470, 0], WIDE ? 2300 : 2500, WIDE ? 900 : 1150, WIDE ? 222 : 200, WIDE ? 10 : 8, p),
  high: p => M.moves.orbit(T3, WIDE ? 3000 : 3100, WIDE ? 1500 : 1700, WIDE ? 250 : 210, WIDE ? -10 : -8, p),
};
/** o: Y (year; buildings rise as Y passes their year), glowOld (0..1: towers to glass, 1914-and-earlier glow), dark */
function city(c, camo, o = {}) {
  const w = M.world({ sky: 'night', ambient: .55, fog: { near: 2600, far: 9000, max: .7 }, ground: '#0c1628', groundFar: '#16233a' });
  ST3.forEach(s => w.line(s.pts, { wm: s.maj ? 9 : 5, color: s.maj ? '#8ea3c8' : '#50628a', alpha: s.maj ? .8 : .55, order: 0, minPx: .5 }));
  RAILS.forEach(l => w.line(l, { wm: 7, color: '#e6cf98', alpha: .95, order: 1, minPx: 1, glow: o.railGlow ? 2 : 0 }));
  w.line(BNDPTS.concat([BNDPTS[0]]), { wm: 7, color: '#ffffff', alpha: .5, order: 2, minPx: 1 });
  M.geo.riverPath('Elbow River', [1500, -1200], 2600).length && w.line(M.geo.riverPath('Elbow River', [1500, -1200], 2600), { wm: 40, color: '#3d78ad', order: -3, minPx: 2 });
  M.geo.riverPath('Bow River', [0, 600], 4000).length && w.line(M.geo.riverPath('Bow River', [0, 600], 4000), { wm: 90, color: '#3d78ad', order: -3, minPx: 2 });
  const Y = o.Y ?? 3000, g = o.glowOld || 0;
  for (const b of BLD) {
    if (!b.y) { if (Y >= 2025) w.area(b.fp, { fill: GREY, alpha: .35, order: 3 }); continue; }
    const grow = Y >= 3000 ? 1 : cl((Y - b.y + .5) / 2.5); if (grow <= 0) continue;
    const old = b.y <= 1914; let col = ERA(b.y), alpha = 1;
    if (g > 0) { if (old) col = M.blend(col, '#ffd27a', g * .6); else { col = M.blend(col, '#1d2c46', g * .75); alpha = 1 - g * .55; } }
    w.box(b.fp, b.h, { color: col, grow, alpha, windows: b.h > 14 ? (g > 0 && !old ? '#9fb7e0' : '#ffe2a0') : null, windowAlpha: .45 });
  }
  const cam = M.camera(Object.assign({ fov: WIDE ? 36 : 54 }, camo), W, H); w.render(c, cam);
  if (g > 0) { screen(c); }
  return cam;
}

// ---------- furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(6,12,24,0)'); g.addColorStop(.25, `rgba(6,12,24,${a})`); g.addColorStop(.75, `rgba(6,12,24,${a})`); g.addColorStop(1, 'rgba(6,12,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || L.name, y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1452 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const MAPC = c => note(c, WIDE ? 'Buildings: City of Calgary 3D Buildings + 2026 assessment · Streets, tracks: City of Calgary Open Data · Map © OpenStreetMap contributors' : 'City of Calgary Open Data · Map © OpenStreetMap', 0);
const TODAY = c => note(c, WIDE ? 'Buildings standing today, by year built · only buildings standing today are shown' : 'Only buildings standing today are shown', 1);
const yearC = (c, Y, a = 1) => { if (a <= 0) return; const x = WIDE ? W - 70 : CX, y = WIDE ? 70 : 590, size = WIDE ? 120 : 150; c.save(); c.globalAlpha = a; M.text(c, String(Math.floor(Y)), x, y, { size, weight: 900, align: WIDE ? 'right' : 'center', color: GOLD, stroke: 8, strokeColor: '#06101f' }); c.restore(); };
const pinS = (c, x, y, s, k, o = {}) => { if (k <= 0) return; const p = PX(x, y), dy = o.dy ?? (WIDE ? -90 : -110), size = o.size || (WIDE ? 46 : 52), r = Math.min(1, k), col = o.color || '#ffffff'; c.save(); c.globalAlpha = r; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; const X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w), Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.88)'; c.fill(); c.strokeStyle = col; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 230 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };
const legend = (c, a = 1) => { if (a <= 0) return; const items = [['1914 and earlier', WARM, NAVY], ['1915–1959', SAND, NAVY], ['1960–1989', BLUE, '#fff'], ['1990 on', TEAL, NAVY]], size = WIDE ? 30 : 32;
  c.save(); c.globalAlpha = a; c.font = M.font(size, 700); const ws = items.map(i => c.measureText(i[0]).width + size * 1.1), gap = 12, tot = ws.reduce((x, y) => x + y, 0) + gap * 3;
  if (WIDE) { let x = W / 2 - tot / 2; items.forEach((it, i) => { M.chip(c, it[0], x, H - 160, { size, bg: it[1], color: it[2] }); x += ws[i] + gap; }); }
  else { const rows = [[0, 1], [2, 3]]; rows.forEach((r, ri) => { const tw = ws[r[0]] + ws[r[1]] + gap; let x = CX - tw / 2; r.forEach(i => { M.chip(c, items[i][0], x, 1170 + ri * 62, { size: 30, bg: items[i][1], color: items[i][2] }); x += ws[i] + gap; }); }); }
  c.restore(); };
const tt = (t, d) => cl(t / d, -0.2, 1.2);
const yLin = (t, d, a, b, t0 = 0, t1 = 1) => lp(a, b, ease(t, d * t0, d * t1, 'inOutSine'));

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const Y = yLin(t, d + .4, 1912, 2025, 0, .92); city(c, CAMS.a(tt(t, d) * .6), { Y }); band(c, WIDE ? 0 : 200, WIDE ? 330 : 760, .5);
    M.kinetic(c, 'Watch the Beltline rise', t, WIDE ? W / 2 - 160 : CX, L.hookY, { size: WIDE ? 132 : L.hook, maxW: WIDE ? 1300 : 860, t0: -.12, every: .11, weight: 900, highlight: ['rise'], accent: GOLD });
    yearC(c, Y, 1); TODAY(c); MAPC(c); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(ALL2, ALL, p), { bnd: ease(t, .1, d * .7, 'inOutSine'), rail: .4 + .6 * Math.sin(Math.PI * cl(t / d)) });
    pinS(c, 60, 420, 'DOWNTOWN', ease(t, d * .25, d * .25 + .35, 'outBack'), { dy: WIDE ? -70 : -90 });
    pinS(c, -1100, -20, 'RAILWAY TRACKS', ease(t, d * .5, d * .5 + .35, 'outBack'), { dy: WIDE ? -80 : -100, color: '#ffe3a3' });
    big(c, 'BELTLINE', t, d * .05, { y: WIDE ? L.stampY : 1040, size: WIDE ? 120 : 130, color: '#fff' }); north(c); MAPC(c); },
  L2: (c, t, d) => { map(c, mv(ALL, ALL2, tt(t, d) * .5), { bA: .35, rail: 0 }); loop(c, t, d);
    big(c, '1909', t, d * .28, { size: WIDE ? 160 : 180, color: GOLD, y: WIDE ? L.stampY : 360 }); chip(c, 'THE BELT LINE STREETCAR', WIDE ? L.stampY + 180 : 580, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    north(c); MAPC(c); note(c, WIDE ? 'Route roads per City of Calgary: 12 Ave, 17 Ave, 1 St and 14 St SW (schematic)' : 'Route roads: 12 Ave, 17 Ave, 1 St, 14 St SW (schematic)', 1); },
  L3: (c, t, d) => { const Y = yLin(t, d, 1890, 1914, .05, .85); map(c, mv(ALL, ALL2, tt(t, d)), { Y, bnd: 1 }); yearC(c, Y);
    chip(c, 'PRE-WAR BOOM', WIDE ? L.stampY + 60 : 780, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: WARM, color: NAVY, size: L.chip * 1.1 }); big(c, '1905–1914', t, d * .45, { y: WIDE ? L.stampY + 150 : 880, size: WIDE ? 96 : 104, color: '#ffe0b0' });
    legend(c, ease(t, d * .6, d * .8)); north(c); TODAY(c); MAPC(c); },
  L4: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(EAST, EAST2, p), { Y: 1930, hi: b => b.ware && b.y <= 1930, dimOthers: .45, rail: .8 }); spurs(c, ease(t, d * .2, d * .85, 'inOutSine'), 1); lane(c, ease(t, 0, d * .3));
    chip(c, 'WAREHOUSE DISTRICT', L.stampY, ease(t, d * .1, d * .1 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: L.chip * 1.1 }); chip(c, 'RAIL SPURS TO THE DOCKS', L.stampY + (WIDE ? 92 : 112), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffe3a3', color: NAVY });
    north(c); MAPC(c); note(c, WIDE ? 'Lane between 10 and 11 Ave highlighted · spurs: schematic · buildings standing today' : 'Spurs: schematic · buildings standing today', 1); },
  L5: (c, t, d) => { map(c, mv(EAST2, EAST, tt(t, d)), { Y: yLin(t, d, 1945, 1959, .1, .9), hi: b => b.ware && b.y <= 1930, dimOthers: .5 }); spurs(c, 1, 1 - ease(t, d * .2, d * .6)); trucks(c, t);
    chip(c, 'AFTER THE SECOND WORLD WAR', L.stampY, ease(t, .1, .45, 'outBack'), { bg: '#ffffff', color: NAVY }); chip(c, 'TRUCKS TAKE OVER', L.stampY + (WIDE ? 92 : 112), ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: '#ff5a4f', color: '#fff', size: L.chip * 1.1 });
    north(c); MAPC(c); note(c, 'Moving trucks: illustrative', 1); },
  L6: (c, t, d) => { const Y = yLin(t, d, 1959, 1969, .1, .9); city(c, CAMS.west(tt(t, d)), { Y }); connaught3d(c, t, d);
    big(c, '1960s', t, d * .1, { y: WIDE ? L.stampY : 360, size: WIDE ? 130 : 150, color: BLUE }); chip(c, 'APARTMENTS REPLACE HOUSES', WIDE ? L.stampY + 160 : 560, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: BLUE, color: '#fff' });
    TODAY(c); MAPC(c); },
  L7: (c, t, d) => { const Y = yLin(t, d, 1970, 1979, .05, .8); city(c, CAMS.west(1 + tt(t, d) * .8), { Y });
    big(c, '1970s', t, .05, { y: WIDE ? L.stampY : 360, size: WIDE ? 130 : 150, color: BLUE }); chip(c, 'CONDO TOWERS', WIDE ? L.stampY + 160 : 560, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: BLUE, color: '#fff' });
    const k = ease(t, d * .5, d * .5 + .35, 'outBack'); if (k > 0) { chip(c, "CALGARY'S FIRST", WIDE ? L.stampY + 250 : 680, k, { bg: GOLD, color: NAVY, size: L.chip * 1.05 }); chip(c, 'HIGH-RISE NEIGHBOURHOOD', WIDE ? L.stampY + 340 : 780, k, { bg: GOLD, color: NAVY, size: L.chip * 1.05 }); }
    TODAY(c); note(c, WIDE ? 'City of Calgary, Beltline ARP Part 1 (draft, 2023) · buildings: City of Calgary 3D Buildings + 2026 assessment' : 'City of Calgary, Beltline ARP Part 1 (draft, 2023)', 0); },
  L8: (c, t, d) => merge(c, t, d),
  L9: (c, t, d) => { const Y = yLin(t, d, 1980, 2025, 0, .62); city(c, CAMS.high(tt(t, d)), { Y }); yearC(c, Y, 1 - ease(t, d * .62, d * .72));
    const k = ease(t, d * .62, d * .62 + .4, 'outBack'); if (k > 0) { band(c, WIDE ? 120 : 380, WIDE ? 560 : 900, .55 * Math.min(1, k)); big(c, '1 IN 5', t, d * .62, { y: WIDE ? 170 : 470, size: WIDE ? 190 : 210, color: TEAL }); chip(c, 'HOMES BUILT 2016–2021', WIDE ? 390 : 720, k, { bg: TEAL, color: NAVY, size: L.chip * 1.05 }); }
    note(c, WIDE ? '2021 Census of Canada, City of Calgary Community Profile: Beltline · buildings: City of Calgary 3D Buildings + 2026 assessment' : '2021 Census · City of Calgary Community Profile', 0); TODAY(c); },
  L10: (c, t, d) => stats(c, t, d),
  L11: (c, t, d) => { city(c, CAMS.a(.6 - tt(t, d) * .5), { glowOld: ease(t, d * .1, d * .5) });
    chip(c, 'STILL STANDING', WIDE ? L.stampY : 360, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: WARM, color: NAVY, size: L.chip * 1.2 });
    note(c, WIDE ? 'Glow: built 1914 or earlier · only buildings standing today are shown' : 'Glow: built 1914 or earlier', 1); MAPC(c); },
  Q: (c, t, d) => { city(c, CAMS.a(.2 + tt(t, d) * .25), {}); band(c, WIDE ? 0 : 180, WIDE ? 420 : 900, .6);
    M.kinetic(c, 'Old buildings or new towers?', t, CX, L.hookY + (WIDE ? 10 : 40), { size: WIDE ? 120 : 116, maxW: WIDE ? 1500 : 860, weight: 900, every: .08, highlight: ['old', 'new'], accent: GOLD }); MAPC(c); },
  C: (c, t, d) => { city(c, CAMS.a(.45 + tt(t, d) * .1), {}); c.fillStyle = 'rgba(6,12,24,.58)'; c.fillRect(0, 0, W, H); M.closer(c, 'Old or new?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['old', 'new?'] }); },
};
// L2: the belt line loop (schematic rectangle on the four route roads) with a streetcar dot
function loop(c, t, d) { const pts = [[X1, Y12], [X14, Y12], [X14, Y17], [X1, Y17], [X1, Y12]]; const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
  const at = s => { s = ((s % tot) + tot) % tot; let i = 0; while (s > seg[i]) { s -= seg[i]; i++; } const f = s / seg[i]; return [lp(pts[i][0], pts[i + 1][0], f), lp(pts[i][1], pts[i + 1][1], f)]; };
  const draw = ease(t, d * .05, d * .55, 'inOutSine'); world(c, VW); c.save(); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 20; c.lineWidth = 9 * VW.m;
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); const n = 40; for (let i = 1; i <= n; i++) { const q = at(tot * draw * i / n); c.lineTo(q[0], q[1]); } c.stroke(); c.restore();
  if (t > d * .1) { const q = at(tot * (draw + Math.max(0, t - d * .55) * .09)), p = PX(q[0], q[1]); screen(c); c.save(); const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, 60); g.addColorStop(0, 'rgba(255,240,200,.95)'); g.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = g; c.fillRect(p.x - 60, p.y - 60, 120, 120); c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 14, 0, 7); c.fill(); c.restore(); }
  screen(c);
  const lab = (s, x, y, k) => { if (k <= 0) return; const p = PX(x, y); M.text(c, s, p.x, p.y, { size: WIDE ? 34 : 30, weight: 800, align: 'center', base: 'middle', color: '#ffe9b8', stroke: 6, strokeColor: '#06101f', alpha: Math.min(1, k) }); };
  const k = ease(t, d * .5, d * .7); lab('12 AVE', (X1 + X14) / 2, Y12 + (WIDE ? 70 : 110), k); lab('17 AVE', (X1 + X14) / 2, Y17 - (WIDE ? 70 : 110), k);
  if (WIDE) { lab('14 ST', X14 - 130, (Y12 + Y17) / 2, k); lab('1 ST SW', X1 + 170, (Y12 + Y17) / 2, k); } }
// L4/L5: the warehouse lane and schematic spurs
function lane(c, k) { if (k <= 0) return; world(c, VW); c.save(); c.globalAlpha = .28 * k; c.fillStyle = GOLD; c.fillRect(X4, Y11 + 15, 950 - X4, Y10 - Y11 - 30); c.restore(); screen(c); }
function spurs(c, draw, a) { if (a <= 0 || draw <= 0) return; world(c, VW); c.save(); c.globalAlpha = a; c.strokeStyle = '#ffe3a3'; c.lineCap = 'round'; c.lineWidth = 5 * VW.m; c.setLineDash([12 * VW.m, 8 * VW.m]);
  SPURS.forEach((s, i) => { const k = cl(draw * 1.5 - i * .12); if (k <= 0) return; c.beginPath(); c.moveTo(s[0][0], s[0][1]); const n = 24; for (let j = 1; j <= n * k; j++) { const u = j / n, v = 1 - u; const x = v * v * v * s[0][0] + 3 * v * v * u * s[1][0] + 3 * v * u * u * s[2][0] + u * u * u * s[3][0], y = v * v * v * s[0][1] + 3 * v * v * u * s[1][1] + 3 * v * u * u * s[2][1] + u * u * u * s[3][1]; c.lineTo(x, y); } c.stroke(); });
  c.restore(); screen(c); }
function trucks(c, t) { const r = M.rng(5); world(c, VW); c.save(); c.fillStyle = '#ffd9a0'; c.shadowColor = '#ffb24a'; c.shadowBlur = 10;
  MAJL.forEach(rd => { if (r() > .55) return; const off = r() * rd.len, sp = 60 + r() * 40, dir = r() < .5 ? 1 : -1; let s = ((off + dir * t * sp) % rd.len + rd.len) % rd.len; let i = 1; while (i < rd.c.length - 1 && rd.c[i] < s) i++; const f = (s - rd.c[i - 1]) / Math.max(1, rd.c[i] - rd.c[i - 1]); const x = lp(rd.pts[i - 1][0], rd.pts[i][0], f), y = lp(rd.pts[i - 1][1], rd.pts[i][1], f); c.fillRect(x - 7 * VW.m, y - 4 * VW.m, 14 * VW.m, 8 * VW.m); });
  c.restore(); screen(c); }
// L6: Connaught (west of 4 St SW) labelled in the 3D view
function connaught3d(c, t, d) { const k = ease(t, d * .3, d * .3 + .35, 'outBack'); if (k <= 0) return; chip(c, 'CONNAUGHT', WIDE ? L.stampY + 250 : 660, k, { bg: '#ffffff', color: NAVY, size: WIDE ? 56 : 64 }); }
// L8: the two halves merge (2003)
function merge(c, t, d) { map(c, mv(ALL, ALL2, tt(t, d) * .6), { Y: 2003, bA: .6, bnd: 1 }); const k1 = ease(t, .05, d * .25), k2 = ease(t, d * .45, d * .7);
  world(c, VW); c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 6 * VW.m; c.setLineDash([18 * VW.m, 12 * VW.m]); c.globalAlpha = k1 * (1 - k2); c.beginPath(); c.moveTo(X4, 40); c.lineTo(X4, -800); c.stroke();
  c.globalAlpha = .22 * k1 * (1 - k2); c.fillStyle = '#9ac4ff'; c.fillRect(X14, Y17, X4 - X14, 760); c.fillStyle = '#ffcf8a'; c.fillRect(X4, -1620, 2036 - X4, 1640); c.restore(); screen(c);
  const sh = (1 - k2) * (WIDE ? 120 : 60); const a = k1 * (1 - k2);
  if (a > 0) { const p1 = PX(-800, -420), p2 = PX(1000, -650); M.text(c, 'CONNAUGHT', p1.x - sh, p1.y, { size: WIDE ? 62 : 50, weight: 900, align: 'center', base: 'middle', color: '#cfe2ff', stroke: 8, strokeColor: '#06101f', alpha: a });
    M.text(c, 'VICTORIA PARK', p2.x + sh, p2.y, { size: WIDE ? 62 : 50, weight: 900, align: 'center', base: 'middle', color: '#ffe0b0', stroke: 8, strokeColor: '#06101f', alpha: a }); }
  big(c, '2003', t, d * .45, { y: WIDE ? L.stampY : 360, size: WIDE ? 150 : 170, color: GOLD }); big(c, 'BELTLINE', t, d * .62, { y: WIDE ? L.stampY + 170 : 560, size: WIDE ? 130 : 130, color: '#fff' });
  chip(c, 'ONE COMMUNITY', WIDE ? L.stampY + 320 : 720, ease(t, d * .78, d * .78 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
  north(c); MAPC(c); }
// L10 (wide): population and the storeys comparison over the dimmed map
function stats(c, t, d) { map(c, mv(ALL2, ALL, tt(t, d) * .5), { bA: .5 }); c.fillStyle = 'rgba(6,12,24,.62)'; c.fillRect(0, 0, W, H);
  const p1 = ease(t, d * .02, d * .3, 'outCubic'); M.text(c, 'ABOUT', W / 2 - 520, 150, { size: 60, weight: 800, color: '#dfe7f2', alpha: Math.min(1, p1 * 3) }); M.counter(c, 26000, p1, W / 2 - 520 + 480, 120, { size: 150, align: 'left', color: GOLD, decimals: 0 });
  M.text(c, 'PEOPLE (2021)', W / 2 - 520 + 940, 168, { size: 60, weight: 800, color: '#dfe7f2', alpha: Math.min(1, p1 * 3) });
  const p2 = ease(t, d * .38, d * .8); M.text(c, 'Homes in apartment buildings of 5 or more storeys', W / 2, 390, { size: 44, weight: 700, align: 'center', color: '#fff', alpha: Math.min(1, p2 * 4) });
  M.bars(c, { x: 460, y: 500, w: 1000, h: 300, horizontal: true, labels: ['BELTLINE', 'CALGARY'], values: [86, 8], max: 100, p: p2, colors: [TEAL, '#8fa3c4'], labelSize: 40, valueSize: 64, fmt: { suffix: '%' } });
  note(c, '2021 Census of Canada, City of Calgary Community Profile: Beltline · population in private households', 0); }

const TRANS = { L0: { kind: 'dissolve', dur: .5 }, L1: { kind: 'dissolve', dur: .4 }, L2: { kind: 'dissolve', dur: .4 }, L3: { kind: 'zoom', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'push', dur: .4 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'zoom', dur: .4 }, L8: { kind: 'whip', dur: .4 }, L9: { kind: 'dissolve', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'dissolve', dur: .4 }, Q: { kind: 'cut' } };
if (!WIDE) { TRANS.L2 = { kind: 'zoom', dur: .4 }; TRANS.L4 = { kind: 'push', dur: .4 }; TRANS.L9 = { kind: 'dissolve', dur: .4 }; }
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { city(c, CAMS.a(.25), { railGlow: 1 }); band(c, WIDE ? -160 : 140, WIDE ? 640 : 1000, .62);
  if (!WIDE) { M.text(c, 'THE BELTLINE', CX, 300, { size: 96, weight: 900, align: 'center', color: GOLD }); M.text(c, 'HOUSES', CX, 420, { size: 190, weight: 900, align: 'center' }); M.text(c, 'TO', CX, 610, { size: 130, weight: 900, align: 'center' }); M.text(c, 'TOWERS', CX, 750, { size: 190, weight: 900, align: 'center', color: TEAL }); }
  else { M.text(c, 'THE BELTLINE', 70, 50, { size: 88, weight: 900, color: GOLD }); M.text(c, 'HOUSES TO', 70, 150, { size: 170, weight: 900 }); M.text(c, 'TOWERS', 70, 320, { size: 190, weight: 900, color: TEAL }); }
  const s = WIDE ? 64 : 84, x = WIDE ? 70 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { vignette: THUMB ? 0 : .14, grain: THUMB ? 0 : .03 }, scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: ORDER[i + 1] ? TRANS[id] : undefined, draw: (c, t) => THUMB ? thumbArt(c) : D[id](c, t, sc[i].sceneDur) })), letterbox: () => 0,
  overlay: (c, t, info) => { if (THUMB) return; const last = info.index === ORDER.length - 1; if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0 && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 130 } : { bottom: 1420 });
    const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); } }); };
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: .2, sfx: 'riser', gain: -20, dur: 3.2 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -17 : -12 }); }
    if (id === 'L1') { a(d * .05, 'stamp', -10); a(d * .25, 'pop', -12); a(d * .5, 'pop', -12); }
    if (id === 'L2') { a(d * .1, 'ping', -12); a(d * .28, 'stamp', -8); a(d * .45, 'pop', -12); }
    if (id === 'L3') { a(0, 'riser', -21, { dur: d * .8 }); a(d * .2, 'pop', -12); a(d * .45, 'stamp', -9); }
    if (id === 'L4') { a(d * .1, 'pop', -12); a(d * .3, 'pop', -14); a(d * .45, 'pop', -14); a(d * .55, 'pop', -12); }
    if (id === 'L5') { a(0, 'wind', -26, { dur: d }); a(.1, 'pop', -12); a(d * .45, 'stamp', -9); }
    if (id === 'L6') { a(d * .1, 'stamp', -8); a(0, 'riser', -20, { dur: d * .9 }); a(d * .3, 'pop', -12); a(d * .55, 'pop', -12); }
    if (id === 'L7') { a(.05, 'stamp', -8); a(0, 'riser', -20, { dur: d * .8 }); a(d * .2, 'pop', -12); a(d * .5, 'impact', -11); }
    if (id === 'L8') { a(.05, 'pop', -12); a(d * .45, 'stamp', -8); a(d * .62, 'impact', -10); a(d * .78, 'pop', -12); }
    if (id === 'L9') { a(0, 'riser', -19, { dur: d * .6 }); a(d * .62, 'impact', -8); a(d * .66, 'pop', -12); }
    if (id === 'L10') { a(d * .02, 'pop', -12); a(d * .38, 'riser', -21, { dur: d * .4 }); a(d * .8, 'pop', -12); }
    if (id === 'L11') { a(0, 'swell', -18, { dur: d * .6 }); a(d * .35, 'stamp', -10); }
    if (id === 'Q') a(0, 'impact', -10); });
  return cues; };
window.TOTAL = () => S.total;
