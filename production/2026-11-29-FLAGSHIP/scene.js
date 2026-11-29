/* 2026-11-29 FLAGSHIP: "What's Left of Calgary's 1988 Winter Olympics" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: night map of today's Calgary (north up, thin gold city limit), venue pins light one by one and STAY lit
 * (cumulative reveal, playbook 0b.2b), each in its status colour; 3D downtown (real OSM buildings) orbits for the Saddledome and Olympic Plaza; snow.
 * Borrowed: Data Explainer counters (L2 10/7, L6 300+) and the funding bar (L8); Civic Analyst cutaways (Oval track, the COP hillside with
 * slope / sliding track / jumps) and attributed evidence chips ("IOC, 2022", "WINSPORT:").
 * One file, three cuts (+ thumbnails with --param thumb=1): --param cut=short|wide|teaser
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-11-29-FLAGSHIP.md).
 * Pins for the Oval, Canada Olympic Park and Nakiska are approximate and labelled; the Oval, hillside and plaza drawings are illustrations. */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 170, chip: 44, src: [48, H - 40], fov: 46 }
               : { hookY: 330, hook: 132, stampY: 380, chip: 50, src: [60, 1462], fov: 62 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-12 = L0-L12, 13 = Q, 14 = C, 15 = T1, 16 = T2
const VD = PR.vd ? PR.vd.split(',').map(Number) : [3.4, 5.6, 7.0, 7.4, 6.2, 6.0, 7.2, 4.8, 10.6, 7.8, 8.4, 6.2, 6.8, 2.4, 3.6, 10.0, 5.6];
const LINES = {
 L0: 'Calgary built a Winter Olympics. Not all of it made it.',
 L1: 'From February thirteenth to twenty-eighth, nineteen eighty-eight, the world came to Calgary.',
 L2: 'In twenty twenty-two, the International Olympic Committee counted ten competition venues. It said seven were still in use.',
 L3: 'McMahon Stadium, built in nineteen sixty, hosted the opening and closing ceremonies. The Stampeders still play there.',
 L4: 'The Saddledome was the first Olympic venue finished, in nineteen eighty-three. It hosted figure skating.',
 L5: "At the University of Calgary, the Olympic Oval was the Winter Games' first indoor speed skating venue.",
 L6: "The Oval says skaters have set more than three hundred world records on its ice, and it's still a speed skating centre today.",
 L7: 'In west Calgary, Canada Olympic Park hosted ski jumping, bobsleigh and luge.',
 L8: 'Its slopes still have skiers and snowboarders. But in twenty nineteen, the sliding track closed. It needed a twenty-five million dollar renovation, and was about eight million dollars short.',
 L9: 'Around the same time, three of its ski jumps closed. WinSport has since decided to decommission the jumps and the sliding track.',
 L10: 'Downtown, Olympic Plaza hosted the medal ceremonies. It was taken down, and a new plaza is being built, expected in twenty twenty-eight.',
 L11: "West in the mountains, Nakiska was built for the alpine ski races. It's now a busy mountain resort.",
 L12: "Thirty-eight years later, most of Calgary's Olympics is still part of everyday life. A few pieces are gone.",
 Q: 'Which Olympic venue have you been to?',
 C: 'Oval, Olympic Park, or Olympic Plaza? Drop your thoughts below.',
 T1: 'In nineteen eighty-eight, Calgary hosted the Winter Olympics. The Olympic Oval is still a speed skating centre. But at Canada Olympic Park, the sliding track closed in twenty nineteen.',
 T2: 'Full video on our page. Which Olympic venue have you been to? Drop your thoughts below.',
};
const IDX = { T0: 0, Q: 13, C: 14, T1: 15, T2: 16 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'],
                short: (PR.short || 'L0,L1,L2,L5,L6,L7,L8,L9,L10,Q,C').split(','),
                teaser: ['T0','T1','T2'] }[CUT];
const TXT = id => LINES[id === 'T0' ? 'L0' : id];
// a 0.8 s breath before the turn (L8 "But ...") is inside the line; extra breath before L7 (Canada Olympic Park) and L12 (the meaning)
const S = M.script(ORDER.map((id, i) => ({ text: TXT(id), dur: DUR(id), gapAfter: id === 'Q' ? .25 : (CUT === 'teaser' ? ({ T0: .8, T1: .7 })[id] : (['L7', 'L12'].includes(ORDER[i + 1]) ? .8 : undefined)) })),
                   { lead: .3, gap: CUT === 'teaser' ? .35 : .4, tail: CUT === 'teaser' ? 1.4 : 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', ICE = '#bfe6ff', LIVE = '#7fe0a8', DEAD = '#7d8694', RIVER = '#5fb3ff';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#3a4a60', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const lm = (n, f) => M.geo.lm(n) || f;
const P = {
  mcm: () => lm('McMahon Stadium', M.geo.xy(51.0703, -114.1215)),
  sad: () => lm('Scotiabank Saddledome', M.geo.xy(51.0374, -114.0519)),
  plz: () => lm('Olympic Plaza', M.geo.xy(51.0459, -114.0591)),
  ovl: () => M.geo.xy(51.0762, -114.1347),         // Olympic Oval, University of Calgary campus (approximate)
  cop: () => M.geo.xy(51.0835, -114.2160),         // Canada Olympic Park (approximate)
  nak: () => M.geo.xy(50.9420, -115.1500),         // Nakiska at Mount Allan, Kananaskis (approximate)
};
// venue list: key, label, status colour, which scene reveals it
const VEN = [
  ['mcm', 'McMAHON STADIUM', LIVE, 'L3'], ['sad', 'SADDLEDOME', GOLD, 'L4'], ['ovl', 'OLYMPIC OVAL', LIVE, 'L5'],
  ['cop', 'CANADA OLYMPIC PARK', GOLD, 'L7'], ['plz', 'OLYMPIC PLAZA', ORANGE, 'L10'] ];
const BND = () => { const b = window.GEO.boundary[0]; let best = b[0]; (Array.isArray(b[0][0]) ? b : [b]).forEach(r => { if (r.length > best.length) best = r; }); return Array.isArray(best[0]) ? best : b; };
const RV = name => (M.geo.river(name) || { lines: [] }).lines;

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const above = (p, h, back = .35, o = {}) => cam({ pos: [p[0] + (o.dx || 0), p[1] - h * back, h], look: [p[0], p[1] + (o.ahead || 0), 0] });
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, dy = 0) => M.source(c, s, L.src[0], L.src[1] - dy, { size: 20, maxW: WIDE ? 1500 : 860 });
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const gridBg = (c, t) => { navyBg(c); c.save(); c.globalAlpha = .07; c.strokeStyle = '#9fb7d6'; c.lineWidth = 1; const g = 60, off = (t * 8) % g; for (let x = -g + off; x < W; x += g) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = -g + off; y < H; y += g) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); };
const north = c => { const nx = WIDE ? W - 90 : W - 190, ny = WIDE ? 170 : 1190; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o)); };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 96 : 110);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.86)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 110 : 1380, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 760, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1600 : 860, t0: -0.12, every: .09, highlight: hl }); }
const pin = (w, p, k, label, sub, col = ORANGE, o = {}) => { if (k <= 0) return; w.at(p, (ctx, sp) => { const kk = M.ease.outBack(Math.min(1, k)), r = (o.r || (WIDE ? 22 : 28)) * kk; ctx.save();
    const rgb = col === LIVE ? '127,224,168' : col === DEAD ? '125,134,148' : col === GOLD ? '242,193,78' : '247,147,30';
    if (col !== DEAD) { const gl = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, r * 4); gl.addColorStop(0, `rgba(${rgb},.55)`); gl.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(sp.x, sp.y, r * 4, 0, 7); ctx.fill(); }
    ctx.fillStyle = col === DEAD ? '#4a5260' : '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, r, 0, 7); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
    if (col === DEAD) { ctx.strokeStyle = '#dfe3ea'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sp.x - r * .5, sp.y - r * .5); ctx.lineTo(sp.x + r * .5, sp.y + r * .5); ctx.moveTo(sp.x + r * .5, sp.y - r * .5); ctx.lineTo(sp.x - r * .5, sp.y + r * .5); ctx.stroke(); }
    ctx.restore();
    const dy = o.above ? -(WIDE ? 50 : 58) : (WIDE ? 40 : 46), ls = o.ls || (WIDE ? 40 : 44);
    if (label) label.split('\n').forEach((ln, i) => M.text(ctx, ln, sp.x + (o.lx || 0), sp.y + dy + (o.above ? -(label.split('\n').length - 1 - i) * ls * 1.1 - ls : i * ls * 1.1), { size: ls, weight: 800, align: o.align || 'center', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, k * 2), shadow: false, color: col === DEAD ? '#c9ced6' : '#fff' }));
    if (sub) M.text(ctx, sub, sp.x + (o.lx || 0), sp.y + dy + (o.above ? 8 : (label ? label.split('\n').length : 0) * ls * 1.1 + 4), { size: WIDE ? 24 : 26, weight: 600, align: o.align || 'center', color: '#c9d3e0', alpha: Math.min(1, k * 2), shadow: false }); }); };

// ---------- the night map (MAP-A: north up, gold city limit, Bow + Elbow, venue pins) ----------
// shown: which venues are lit; {key: {k, label, sub, col}} overrides
function map(c, cm, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 20000, far: 240000, max: .45, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: !!o.buildings, colors: COLS, windows: '#ffd27a', windowAlpha: .55, riverW: 120, lrt: false, communities: false });
  w.line(BND(), { wm: o.bndW || 200, color: GOLD, order: 6, alpha: o.bndA ?? .8, minPx: 2 });
  ['Bow River', 'Elbow River'].forEach(n => RV(n).forEach(l => w.line(l, { wm: 160, color: RIVER, order: 4, alpha: .55, minPx: 1.6 })));
  (o.pins || []).forEach(q => { const p = typeof q.p === 'function' ? q.p() : q.p; pin(w, p, q.k ?? 1, q.label, q.sub, q.col, q.o || {}); });
  if (o.route) { const a = o.route[0], b = o.route[1], n = 40, pts = []; for (let i = 0; i <= n * o.route[2]; i++) pts.push([M.lerp(a[0], b[0], i / n), M.lerp(a[1], b[1], i / n)]); if (pts.length > 1) w.line(pts, { wm: o.routeW || 500, color: '#ffffff', order: 8, alpha: .8, minPx: 2.5, dash: [18, 14] }); }
  if (o.cityLabel) w.at(o.cityAt || [1500, 7000, 0], (ctx, sp) => M.text(ctx, 'CALGARY', sp.x, sp.y - 20, { size: WIDE ? 54 : 62, weight: 800, align: 'center', color: GOLD, stroke: 7, strokeColor: '#06101f', alpha: o.cityLabel, shadow: false }));
  w.render(c, cm);
  if (o.snow) M.weather(c, 'snow', o.t || 0, W, H, { count: Math.round(160 * o.snow), seed: 4 });
}
// venue pins revealed before scene `id` (cumulative), plus any extra overrides
function pinsUpTo(id, over = {}) { const order = ['L3', 'L4', 'L5', 'L7', 'L10']; const n = { L0: 5, L1: 5, L2: 5, L11: 5, L12: 5, Q: 5, T0: 5, T1: 5 }[id];
  const upto = n ?? order.filter(x => ORDER.indexOf(x) >= 0 && ORDER.indexOf(x) < ORDER.indexOf(id)).length;
  const shownKeys = n != null ? VEN.map(v => v[0]) : VEN.filter(v => ORDER.indexOf(v[3]) >= 0 && ORDER.indexOf(v[3]) < ORDER.indexOf(id)).map(v => v[0]);
  return VEN.filter(v => shownKeys.includes(v[0]) || over[v[0]]).map(v => Object.assign({ p: P[v[0]], k: 1, label: null, col: v[2], o: { r: WIDE ? 16 : 20 } }, over[v[0]] || {})); }
const CITYCAM = (h, p = [-4500, 2500, 0]) => WIDE ? above(p, h * .62, .14) : above(p, h, .12);
const focus = (p, h, back = .2) => WIDE ? above(p, h * .62, back) : above(p, h, back);
const downtown = (c, t, d, o = {}) => { const p = ease(t, 0, d, 'linear'), w = M.world({ sky: o.sky || 'night', fog: { near: 2500, far: 16000, max: .6 } });
  M.geo.addBase(w, { buildings: true, colors: { land: '#232633', park: '#263a33', water: '#2f557a', building: '#5a5f73', road: '#4a4655', motorway: '#6a5f66' }, windows: '#ffd27a', windowAlpha: .75, lrt: false, riverW: 60 });
  if (o.plaza) { const s = P.plz(), r = 70; w.area([[s[0] - r, s[1] - r], [s[0] + r, s[1] - r], [s[0] + r, s[1] + r], [s[0] - r, s[1] + r]], { fill: o.plazaCol || ORANGE, alpha: .7 * o.plaza, order: 9, z: 1 }); }
  if (o.label) w.at([o.target[0], o.target[1], 40], (ctx, sp) => M.text(ctx, o.label, sp.x, sp.y - (WIDE ? 90 : 110), { size: WIDE ? 50 : 58, weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', alpha: o.labelA ?? 1, shadow: false }));
  w.render(c, cam(M.moves.orbit(o.target || [0, 0, 0], o.r || 2600, o.h || 900, o.a0 ?? 200, o.turn ?? 40, p)));
  if (o.snow) M.weather(c, 'snow', t, W, H, { count: 120, seed: 9 }); };

// ---------- illustrations ----------
function oval(c, t, d) { gridBg(c, t); const ox = WIDE ? 1280 : CX, oy = WIDE ? 600 : 1020, rx = WIDE ? 470 : 400, ry = WIDE ? 250 : 210;
  // the 400 m track (top-down, illustration), one skater lapping
  c.save(); c.lineWidth = WIDE ? 70 : 64; c.strokeStyle = '#dbeefc'; c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 7); c.stroke();
  c.lineWidth = 3; c.strokeStyle = '#5a7fa3'; c.setLineDash([22, 18]); c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, 0, 7); c.stroke(); c.restore();
  c.save(); c.fillStyle = '#16304f'; c.beginPath(); c.ellipse(ox, oy, rx - 60, ry - 55, 0, 0, 7); c.fill(); c.restore();
  for (let k = 0; k < 2; k++) { const a = t * 1.25 + k * 3.1, x = ox + Math.cos(a) * rx, y = oy + Math.sin(a) * ry; c.fillStyle = k ? GOLD : ORANGE; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.beginPath(); c.ellipse(ox, oy, rx, ry, 0, a - .5, a); c.stroke(); }
  const p = ease(t, .2, d * .45, 'outCubic'), cy = WIDE ? 200 : 330;
  if (p > 0) M.counter(c, 300, p, WIDE ? 400 : CX, cy, { size: WIDE ? 200 : 190, color: ICE, suffix: '+', slam: true, decimals: 0 });
  M.text(c, 'WORLD RECORDS', WIDE ? 400 : CX, cy + (WIDE ? 230 : 215), { size: WIDE ? 70 : 76, weight: 800, align: 'center', alpha: ease(t, .4, .8) });
  M.text(c, 'ON ITS ICE', WIDE ? 400 : CX, cy + (WIDE ? 310 : 300), { size: WIDE ? 56 : 60, weight: 700, align: 'center', color: GOLD, alpha: ease(t, .5, .9) });
  chip(c, 'STILL IN USE: SPEED SKATING', WIDE ? 760 : 1330, ease(t, d * .62, d * .62 + .35, 'outBack'), Object.assign({ bg: LIVE, color: NAVY }, WIDE ? { x: 400, size: 44 } : { size: 46 }));
  note(c, 'illustration'); src(c, 'Source: Olympic Oval, University of Calgary · International Olympic Committee'); }
// the Canada Olympic Park hillside (illustration): ski slope, sliding track, three jumps + the big tower
function hill(c, t, d, o = {}) { gridBg(c, t); M.weather(c, 'snow', t, W, H, { count: 90, seed: 12 });
  const gy = WIDE ? 900 : 1300, x0 = WIDE ? 160 : 40, x1 = WIDE ? 1760 : 1000, top = WIDE ? 420 : 760;
  c.fillStyle = '#e9f1f8'; c.beginPath(); c.moveTo(x0, gy); c.bezierCurveTo(x0 + (x1 - x0) * .3, gy - 40, x0 + (x1 - x0) * .45, top, x0 + (x1 - x0) * .62, top - 10); c.lineTo(x1, top + 30); c.lineTo(x1, gy); c.closePath(); c.fill();
  c.fillStyle = '#c9d8e6'; c.fillRect(0, gy, W, H - gy);
  const sx = (f) => x0 + (x1 - x0) * f, sy = (f) => { const tt = f; return gy - (gy - top) * Math.min(1, Math.max(0, (tt - .05) / .57)) ** 1.4; };
  // ski slope (still in use): skier dots coming down
  if (o.slope) { c.save(); c.globalAlpha = o.slope; c.strokeStyle = LIVE; c.lineWidth = 8; c.setLineDash([24, 14]); c.beginPath(); for (let f = .62; f >= .12; f -= .02) c.lineTo(sx(f) + Math.sin(f * 30) * 18, sy(f) + 6); c.stroke(); c.restore();
    for (let k = 0; k < 3; k++) { const f = .62 - ((t * .08 + k * .17) % .5); c.fillStyle = NAVY; c.beginPath(); c.arc(sx(f) + Math.sin(f * 30) * 18, sy(f) - 6, 9, 0, 7); c.fill(); } }
  // sliding track (snake), greys out when closed
  if (o.track != null) { const g = o.track; c.save(); c.lineCap = 'round'; c.lineWidth = 16; c.strokeStyle = `rgb(${Math.round(M.lerp(95, 125, g))},${Math.round(M.lerp(179, 134, g))},${Math.round(M.lerp(255, 148, g))})`; c.beginPath();
    for (let f = .58; f >= .2; f -= .01) c.lineTo(sx(f) + Math.sin(f * 44) * 40 + 60, sy(f) + 30); c.stroke();
    if (g > .5) { c.setLineDash([10, 12]); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.stroke(); } c.restore(); }
  // ski jumps: three small + the big tower
  if (o.jumps != null) { const g = o.jumps; [[.40, .6], [.47, .75], [.54, .9], [.66, 1.35]].forEach(([f, s], i) => { const bx = sx(f) - 40, by = sy(f) - 4, hgt = 120 * s * (WIDE ? 1 : 1.05);
      const closed = i < 3 ? g : 0, col = closed > .5 ? DEAD : '#ffffff';
      c.save(); c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(bx, by - hgt); c.quadraticCurveTo(bx + hgt * .2, by - hgt * .25, bx + hgt * .8, by - hgt * .05); c.stroke();
      c.lineWidth = 5; c.beginPath(); c.moveTo(bx, by - hgt); c.lineTo(bx, by); c.stroke(); c.restore();
      if (i < 3 && closed > .5) { c.save(); c.strokeStyle = '#ff6b6b'; c.lineWidth = 6; c.globalAlpha = Math.min(1, (closed - .5) * 3); c.beginPath(); c.moveTo(bx - 18, by - hgt - 18); c.lineTo(bx + 18, by - hgt + 18); c.moveTo(bx + 18, by - hgt - 18); c.lineTo(bx - 18, by - hgt + 18); c.stroke(); c.restore(); } }); }
  ['CANADA', 'OLYMPIC PARK'].forEach((s2, i) => M.text(c, s2, WIDE ? 120 : 60, (WIDE ? gy - 330 : gy - 400) + i * (WIDE ? 56 : 54), { size: WIDE ? 46 : 44, weight: 800, align: 'left', color: '#ffffff' }));
  note(c, 'illustration, not to scale'); }

// ---------- scenes ----------
const ALLPINS = (over) => pinsUpTo('L12', over);
const D = {
  L0: (c, t, d) => { const p = THUMB ? .8 : ease(t, 0, Math.min(d, 3.2), 'outCubic'), fl = THUMB ? 1 : ease(t, .9, 1.4);
    // frame 0: every 1988 venue already glowing; the camera dives in; the Canada Olympic Park track pin flickers out to grey
    const flick = fl > 0 && fl < 1 ? (Math.sin(t * 60) > 0 ? 1 : 0) : fl;
    map(c, CITYCAM(M.lerp(WIDE ? 62000 : 56000, WIDE ? 36000 : 33000, p), [-5200, 2300, 0]), { pins: ALLPINS({ cop: { col: flick >= 1 ? DEAD : GOLD } }), cityLabel: THUMB ? 0 : 1, snow: .6, t });
    if (THUMB) return;
    headline(c, t, 'Not all of it made it', ['made']);
    north(c); src(c, MAPC); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    map(c, CITYCAM(M.lerp(40000, 34000, p), [-5200, 2300, 0]), { pins: ALLPINS({}), cityLabel: 1, snow: 1, t });
    stamp(c, 'FEB. 13–28, 1988', t, .3, CX, L.stampY, WIDE ? 96 : 92); chip(c, 'CALGARY WINTER OLYMPICS', L.stampY + (WIDE ? 110 : 125), ease(t, .9, 1.3, 'outBack'), { bg: ICE, color: NAVY });
    north(c); src(c, MAPC + ' · Sources: Olympic Oval (University of Calgary)'); },
  L2: (c, t, d) => { map(c, CITYCAM(M.lerp(34000, 31000, ease(t, 0, d)), [-5200, 2300, 0]), { pins: ALLPINS({}), snow: .5, t }); c.fillStyle = 'rgba(7,13,24,.6)'; c.fillRect(0, 0, W, H);
    const p1 = ease(t, .2, d * .3, 'outCubic'), p2 = ease(t, d * .52, d * .8, 'outCubic'), x1 = WIDE ? 620 : CX, x2 = WIDE ? 1300 : CX;
    M.counter(c, 10, p1, x1, WIDE ? 230 : 360, { size: WIDE ? 230 : 210, color: GOLD, slam: true, decimals: 0 });
    chip(c, 'COMPETITION VENUES', WIDE ? 520 : 630, ease(t, .5, .9), { x: x1, size: WIDE ? 44 : 50 });
    if (p2 > 0) M.counter(c, 7, p2, x2, WIDE ? 230 : 800, { size: WIDE ? 230 : 210, color: LIVE, slam: true, decimals: 0 });
    chip(c, 'STILL IN USE (IOC, 2022)', WIDE ? 520 : 1070, ease(t, d * .6, d * .6 + .35, 'outBack'), { x: x2, bg: LIVE, color: NAVY, size: WIDE ? 44 : 50 });
    src(c, 'Source: International Olympic Committee (2022)'); },
  L3: (c, t, d) => { const p = ease(t, 0, d * .7, 'inOutCubic'), m = P.mcm();
    map(c, focus(m, M.lerp(30000, 9000, p)), { pins: pinsUpTo('L3', { mcm: { k: ease(t, .4, .9), label: 'McMAHON STADIUM', col: LIVE, o: { ls: WIDE ? 44 : 50 } } }), snow: .5, t });
    band(c, WIDE ? 20 : 220, WIDE ? 360 : 720, .6);
    chip(c, 'BUILT 1960', WIDE ? 110 : 330, ease(t, .6, 1.0, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'OPENING + CLOSING CEREMONIES', WIDE ? 200 : 430, ease(t, 1.1, 1.5, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 48 : 44 });
    chip(c, 'STILL IN USE: STAMPEDERS', WIDE ? 290 : 530, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: LIVE, color: NAVY, size: WIDE ? 48 : 46 });
    north(c); src(c, MAPC + ' · Sources: IOC (2022) · Calgary Stampeders'); },
  L4: (c, t, d) => { downtown(c, t, d, { target: P.sad(), a0: 220, turn: 34, r: 2300, h: 850, label: 'SADDLEDOME', snow: 1 }); band(c, WIDE ? 20 : 220, WIDE ? 330 : 640, .6);
    chip(c, 'FIRST VENUE FINISHED · 1983', WIDE ? 120 : 340, ease(t, .4, .8, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 50 : 46 });
    chip(c, 'FIGURE SKATING', WIDE ? 220 : 450, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: ICE, color: NAVY });
    src(c, 'Map data © OpenStreetMap contributors · Source: Global News (2013)'); },
  L5: (c, t, d) => { const p = ease(t, 0, d * .7, 'inOutCubic'), o = P.ovl();
    map(c, focus(o, M.lerp(26000, 8000, p)), { pins: pinsUpTo('L5', { ovl: { k: ease(t, .4, .9), label: 'OLYMPIC OVAL', sub: 'University of Calgary · approximate location', col: LIVE, o: { ls: WIDE ? 44 : 50 } } }), snow: .5, t });
    band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .6);
    chip(c, 'FIRST INDOOR', WIDE ? 120 : 340, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: ICE, color: NAVY });
    chip(c, 'OLYMPIC SPEED SKATING VENUE', WIDE ? 210 : 440, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ICE, color: NAVY, size: WIDE ? 48 : 44 });
    north(c); src(c, MAPC + ' · Source: International Olympic Committee'); },
  L6: (c, t, d) => oval(c, t, d),
  L7: (c, t, d) => { const p = ease(t, 0, d * .75, 'inOutCubic'), o = P.cop();
    map(c, focus([M.lerp(-4000, o[0], p), M.lerp(2500, o[1], p), 0], M.lerp(34000, 11000, p)), { pins: pinsUpTo('L7', { cop: { k: ease(t, d * .3, d * .3 + .5), label: 'CANADA OLYMPIC PARK', sub: 'approximate location', col: GOLD, o: { ls: WIDE ? 44 : 48 } } }), snow: .6, t });
    band(c, WIDE ? 20 : 220, WIDE ? 230 : 560, .6);
    ['SKI JUMPING', 'BOBSLEIGH', 'LUGE'].forEach((s, i) => chip(c, s, WIDE ? 120 : 330 + i * 92, ease(t, d * .45 + i * .3, d * .45 + i * .3 + .35, 'outBack'), Object.assign({ bg: '#ffffff', color: NAVY }, WIDE ? { x: 560 + i * 400, size: 46 } : {})));
    north(c); src(c, MAPC + ' · Source: International Olympic Committee'); },
  L8: (c, t, d) => { const cut = d * .55;
    if (t < cut) { hill(c, t, cut, { slope: ease(t, .2, .7), track: ease(t, cut * .45, cut * .8), jumps: 0 });
      chip(c, 'SKI HILL: STILL IN USE', WIDE ? 120 : 340, ease(t, .2, .6, 'outBack'), { bg: LIVE, color: NAVY });
      chip(c, 'SLIDING TRACK: CLOSED 2019', WIDE ? 220 : 450, ease(t, cut * .45, cut * .45 + .35, 'outBack'), { bg: DEAD, color: '#ffffff' });
      src(c, 'Sources: IOC (2022) · CTV News (Mar. 4, 2019)'); return; }
    const tt = t - cut, dd = d - cut; gridBg(c, t);
    M.text(c, 'SLIDING TRACK RENOVATION', CX, WIDE ? 150 : 340, { size: WIDE ? 70 : 58, weight: 800, align: 'center', maxW: WIDE ? 1600 : 880 });
    M.text(c, '2019', CX, WIDE ? 240 : 500, { size: WIDE ? 48 : 50, weight: 700, align: 'center', color: GOLD });
    const bx = WIDE ? 260 : 90, bw = WIDE ? 1400 : 820, by = WIDE ? 440 : 700, bh = WIDE ? 150 : 160, pf = ease(tt, .2, dd * .4, 'outCubic'), have = 17 / 25;
    M.rr(c, bx, by, bw, bh, 18); c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.6)'; c.stroke();
    if (pf > 0) { M.rr(c, bx, by, Math.max(8, bw * have * pf), bh, 18); c.fillStyle = RIVER; c.fill(); }
    M.text(c, '$25M NEEDED', bx + bw, by - (WIDE ? 70 : 76), { size: WIDE ? 56 : 58, weight: 800, align: 'right' });
    const k = ease(tt, dd * .45, dd * .45 + .4, 'outBack');
    if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); c.setLineDash([16, 12]); c.lineWidth = 6; c.strokeStyle = '#ff6b6b'; M.rr(c, bx + bw * have, by, bw * (1 - have), bh, 18); c.stroke(); c.restore();
      M.text(c, '~$8M SHORT', bx + bw * (have + (1 - have) / 2), by + bh + (WIDE ? 30 : 36), { size: WIDE ? 64 : 64, weight: 800, align: 'center', color: '#ff8a8a', alpha: Math.min(1, k) }); }
    M.text(c, 'committed', bx + 20, by + bh / 2 - (WIDE ? 22 : 24), { size: WIDE ? 44 : 46, weight: 700, color: NAVY, shadow: false, alpha: pf });
    src(c, 'Sources: CTV News (Mar. 4, 2019) · Global News (Feb. 5, 2019)'); },
  L9: (c, t, d) => { hill(c, t, d, { slope: 1, track: 1, jumps: ease(t, .3, d * .35) });
    chip(c, '3 SKI JUMPS: CLOSED', WIDE ? 120 : 340, ease(t, .4, .8, 'outBack'), { bg: DEAD, color: '#ffffff' });
    chip(c, 'WINSPORT:', WIDE ? 220 : 450, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 46 });
    chip(c, 'JUMPS + TRACK TO BE DECOMMISSIONED', WIDE ? 310 : 545, ease(t, d * .56, d * .56 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 36 });
    src(c, 'Sources: IOC (2022) · Global News (Dec. 31, 2018) · WinSport'); },
  L10: (c, t, d) => { downtown(c, t, d, { target: P.plz(), a0: 160, turn: 36, r: 2000, h: 900, label: 'OLYMPIC PLAZA', plaza: 1, plazaCol: t < d * .45 ? GOLD : ORANGE, snow: 1 }); band(c, WIDE ? 20 : 220, WIDE ? 330 : 660, .6);
    chip(c, 'MEDAL CEREMONIES', WIDE ? 120 : 340, ease(t, .4, .8, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'TAKEN DOWN', WIDE ? 215 : 445, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: DEAD, color: '#ffffff' });
    chip(c, 'NEW PLAZA EXPECTED 2028', WIDE ? 305 : 545, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    src(c, 'Map data © OpenStreetMap contributors · Sources: Global News (May 28, 2026) · City of Calgary'); },
  L11: (c, t, d) => { const p = ease(t, 0, d * .8, 'inOutCubic'), n = P.nak(), mid = [M.lerp(-4500, n[0] * .55, p), M.lerp(2500, n[1] * .55 + 4000, p), 0];
    map(c, focus(mid, M.lerp(40000, 105000, p), .1), { pins: ALLPINS({}).concat([{ p: n, k: ease(t, d * .4, d * .4 + .5), label: 'NAKISKA', sub: 'Kananaskis · approximate location', col: LIVE, o: { ls: WIDE ? 46 : 52, r: WIDE ? 22 : 28 } }]), route: [[-12000, 2000], [n[0] + 2500, n[1] + 1200], ease(t, d * .1, d * .5)], routeW: 900, cityLabel: 1, snow: .6, t });
    band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .6);
    chip(c, 'BUILT FOR THE ALPINE RACES', WIDE ? 120 : 340, ease(t, d * .42, d * .42 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 48 : 44 });
    chip(c, 'NOW A MOUNTAIN RESORT', WIDE ? 215 : 445, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: LIVE, color: NAVY });
    north(c); src(c, MAPC + ' · Sources: IOC (2022) · Global News (2013)'); },
  L12: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    map(c, CITYCAM(M.lerp(36000, 42000, p), [-5200, 2300, 0]), { pins: ALLPINS({ cop: { col: DEAD, label: 'TRACK + JUMPS', o: { r: WIDE ? 16 : 20, ls: WIDE ? 32 : 36 } }, plz: { col: ORANGE } }), cityLabel: 0, snow: .7, t });
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 760, .6);
    M.kinetic(c, '38 years later', t, CX, WIDE ? 110 : 300, { size: WIDE ? 120 : 124, maxW: WIDE ? 1600 : 860, highlight: ['38'] });
    chip(c, 'MOST STILL IN USE', WIDE ? 280 : 520, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: LIVE, color: NAVY });
    chip(c, 'A FEW PIECES GONE', WIDE ? 370 : 620, ease(t, d * .65, d * .65 + .35, 'outBack'), { bg: DEAD, color: '#ffffff' });
    north(c); src(c, MAPC + ' · Source: IOC (2022)'); },
  Q: (c, t, d) => { downtown(c, t + 6, d, { target: P.sad(), sky: 'night', a0: 290, turn: 10, r: 2400, h: 750, snow: 1 }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .66);
    M.kinetic(c, 'Which Olympic venue have you been to?', t, CX, WIDE ? 150 : 320, { size: WIDE ? 104 : 110, maxW: WIDE ? 1500 : 860, highlight: ['venue'], every: .08 }); },
  C: (c, t, d) => { downtown(c, t + 9, d, { target: P.sad(), sky: 'night', a0: 300, turn: 6, r: 2400, h: 750 }); c.fillStyle = 'rgba(7,13,24,.9)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Which Olympic venue have you been to? Oval, Olympic Park, or Olympic Plaza?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Oval,', 'Park,', 'Plaza?'] }); },
  T0: (c, t, d) => D.L0(c, t, d),
  T1: (c, t, d) => { const cut = d * .5;
    if (t < cut) { map(c, CITYCAM(M.lerp(40000, 30000, ease(t, 0, cut)), [-5200, 2300, 0]), { pins: ALLPINS({ ovl: { label: 'OLYMPIC OVAL', col: LIVE, o: { ls: 50 } } }), snow: 1, t });
      stamp(c, '1988', t, .2); chip(c, 'OLYMPIC OVAL: STILL IN USE', 520, ease(t, cut * .45, cut * .45 + .35, 'outBack'), { bg: LIVE, color: NAVY, size: 46 }); north(c); src(c, MAPC + ' · Source: IOC'); }
    else { const tt = t - cut, dd = d - cut; hill(c, t, d, { slope: 1, track: ease(tt, dd * .3, dd * .7), jumps: 0 });
      chip(c, 'SLIDING TRACK: CLOSED 2019', 340, ease(tt, dd * .3, dd * .3 + .35, 'outBack'), { bg: DEAD, color: '#ffffff' }); src(c, 'Sources: IOC · CTV News (Mar. 4, 2019)'); } },
  T2: (c, t, d) => { if (t >= 2.2) { D.C(c, t - 2.2, d - 2.2); return; } navyBg(c); const a = 1 - M.seg(t, 1.6, 2.0);
    M.text(c, '▶ FULL VIDEO', CX, 600, { size: 112, weight: 800, align: 'center', alpha: a * M.seg(t, 0, .25) });
    M.text(c, 'on our page', CX, 760, { size: 64, weight: 700, align: 'center', color: GOLD, maxW: 860, alpha: a * M.seg(t, .2, .45) });
    M.text(c, 'calgaryinsight.ca', CX, 1000, { size: 44, weight: 600, align: 'center', alpha: a * M.seg(t, .3, .55) }); },
};
const TRANS = { L0: { kind: 'dissolve', dur: .45 }, L1: { kind: 'zoom', dur: .4 }, L2: { kind: 'match', dur: .45 }, L3: { kind: 'push', dur: .4 }, L4: { kind: 'whip', dur: .35 },
  L5: { kind: 'zoom', dur: .4 }, L6: { kind: 'push', dur: .4 }, L7: { kind: 'wipe', dur: .45 }, L8: { kind: 'dissolve', dur: .5 }, L9: { kind: 'whip', dur: .35 },
  L10: { kind: 'zoom', dur: .4 }, L11: { kind: 'dissolve', dur: .5 }, L12: { kind: 'dissolve', dur: .45 }, Q: { kind: 'dissolve', dur: .35 },
  T0: { kind: 'dissolve', dur: .4 }, T1: { kind: 'dissolve', dur: .45 } };
const TR = (id, i) => { if (!ORDER[i + 1]) return undefined; return TRANS[id]; };

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.9)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, "WHAT'S LEFT", 70, 120, { size: 150, weight: 900, color: '#fff' }); M.text(c, 'OF 1988?', 70, 290, { size: 150, weight: 900, color: GOLD }); }
  else { band(c, 300, 960, .72); M.text(c, "WHAT'S LEFT", CX, 380, { size: 140, weight: 900, align: 'center', color: '#fff', maxW: 900 }); M.text(c, 'OF 1988?', CX, 560, { size: 150, weight: 900, align: 'center', color: GOLD, maxW: 900 }); } }

function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 9 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));

window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: TR(id, i), draw: (c, t) => D[id](c, t, sc[i].sceneDur) })),
  letterbox: () => 0,
  overlay: (c, t, info) => {
    const last = info.index === ORDER.length - 1 || (CUT === 'teaser' && ORDER[info.index] === 'T2' && t - sc[info.index].sceneStart >= 2.2);
    if (THUMB) { thumbText(c); thumbBrand(c); return; }
    if (t > 3 && !last && !(CUT === 'teaser' && ORDER[info.index] === 'T2')) originsHeader(c);
    if (!last) M.caption(c, capAt(t), W, H, WIDE ? {} : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -18, dur: Math.min(3, sc[0].sceneDur) }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'flash' ? 'impact' : (k === 'dissolve' || k === 'match' ? 'whoosh_rev' : 'whoosh'), gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0' || id === 'T0') { at(.95, 'thud', -12); at(.4, 'ping', -14); }
    if (id === 'L1') { at(.3, 'stamp', -8); at(.9, 'pop', -12); at(0, 'wind', -20, { dur: d }); }
    if (id === 'L2') { at(.2, 'ticks', -15, { dur: d * .25 }); at(d * .3, 'thud', -10); at(d * .52, 'ticks', -15, { dur: d * .25 }); at(d * .8, 'impact', -10); }
    if (id === 'L3' || id === 'L5') { at(.4, 'ping', -12); at(.6, 'pop', -12); at(1.1, 'pop', -12); at(d * .6, 'pop', -11); }
    if (id === 'L4' || id === 'L10') { at(.4, 'pop', -12); at(d * .45, 'pop', -12); at(d * .62, 'pop', -11); }
    if (id === 'L6') { at(.2, 'ticks', -15, { dur: d * .25 }); at(d * .45, 'impact', -9); at(d * .62, 'pop', -12); }
    if (id === 'L7') { at(d * .3, 'ping', -11); [0, 1, 2].forEach(j => at(d * .45 + j * .3, 'pop', -12)); }
    if (id === 'L8') { at(.2, 'pop', -12); at(d * .25, 'riser', -20, { dur: d * .2 }); at(d * .55 * .45, 'thud', -10); at(d * .55 + .2, 'ticks', -15, { dur: 1.4 }); at(d * .55 + (d * .45) * .45, 'impact', -10); }
    if (id === 'L9') { [0, 1, 2].forEach(j => at(.3 + j * .25, 'thud', -12)); at(d * .5, 'stamp', -9); }
    if (id === 'L11') { at(d * .1, 'riser', -20, { dur: d * .35 }); at(d * .4, 'ping', -11); at(d * .62, 'pop', -12); }
    if (id === 'L12') { at(0, 'swell', -18, { dur: d }); }
    if (id === 'T1') { at(.2, 'stamp', -7); at(d * .22, 'pop', -12); at(d * .5, 'whoosh_rev', -15); at(d * .5 + d * .15, 'thud', -10); }
    if (id === 'T2') { at(.1, 'ping', -12); }
  });
  return cues; };
window.TOTAL = () => S.total;
