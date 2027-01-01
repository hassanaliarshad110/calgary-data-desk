/* 2027-01-01 CIVIC · "Your water bill goes up today" (City of Calgary 2027 water, wastewater and stormwater rates) · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real map of Calgary, dated evidence chips, stacked bar from zero, pipe cutaway);
 * borrows a Data Explainer counter slam (+$14.50) and a Storyteller drawn kitchen-tap plate (the motif, full bleed).
 * Facts: claims C1-C10 of packages/2027-01-01-CIVIC-calgary-water-rates-2027.md (fact audit APPROVED before render).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DUR = (P.dur ? String(P.dur).split(',').map(Number) : null) || [3.0, 4.4, 4.6, 4.8, 4.6, 5.6, 4.0, 4.6];
const TEXT = [
  "Your water bill goes up today. Here's why.",
  "From January first, Calgary's water, wastewater and stormwater rates are higher.",
  "In the City's example, a metered home pays fourteen dollars and fifty cents more a month.",
  'That brings its monthly bill to one hundred and thirty-three dollars and seventy-one cents.',
  'The City points to aging infrastructure, population growth and higher costs.',
  'It says the rates help fund two new feeder mains, big drinking water pipes, and treatment plant upgrades.',
  'The City says saving water lowers the usage part of your bill.',
  'Is the increase fair, or too much? Drop your thoughts below.',
];
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: P.gap ? Number(P.gap) : .22, tail: P.tail ? Number(P.tail) : 1.1 });
const sc = S.scenes, D = i => sc[i].sceneDur;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', NAVY = '#0b1f3a', RED = '#e5484d';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const CITY = 'Source: City of Calgary, 2027 water rates and billing';
const L = (a, b, t) => M.seg(t, a, b, 'linear'), clamp = v => Math.max(0, Math.min(1, v));
const band = (c, y0, y1, a = .66) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s) => M.source(c, s, 60, 1478, { size: 22 });
const illus = (c, s = 'illustration') => M.source(c, s, 60, 1452, { size: 22 });
const chipIn = (c, s, t, t0, x, y, o = {}) => { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); };

// ---------- the kitchen tap plate (full bleed). o.flow 0..1 = stream width; o.zoom; o.dim ----------
function tapPlate(c, t, o = {}) {
  const z = o.zoom || 1, fx = o.fx || 560, fy = o.fy || 1050, flow = o.flow ?? 1;
  c.save(); c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
  // wall: cool tiles
  const wall = c.createLinearGradient(0, -200, 0, 1250); wall.addColorStop(0, '#1d3b5e'); wall.addColorStop(1, '#3a6a93'); c.fillStyle = wall; c.fillRect(-300, -300, W + 600, 1560);
  c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 4; for (let y = -300; y < 1250; y += 120) { c.beginPath(); c.moveTo(-300, y); c.lineTo(W + 300, y); c.stroke(); }
  for (let y = -300, r = 0; y < 1250; y += 120, r++) for (let x = -300 + (r % 2) * 90; x < W + 300; x += 180) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 120); c.stroke(); }
  // window light
  const lg = c.createRadialGradient(880, 200, 0, 880, 200, 700); lg.addColorStop(0, 'rgba(255,240,210,.35)'); lg.addColorStop(1, 'rgba(255,240,210,0)'); c.fillStyle = lg; c.fillRect(-300, -300, W + 600, 1500);
  // counter
  const ct = c.createLinearGradient(0, 1250, 0, 2300); ct.addColorStop(0, '#d9dee4'); ct.addColorStop(.05, '#aeb7c1'); ct.addColorStop(1, '#5d6874'); c.fillStyle = ct; c.fillRect(-300, 1250, W + 600, 1100);
  // sink basin
  c.fillStyle = '#7d8893'; c.beginPath(); c.ellipse(560, 1420, 430, 150, 0, 0, 7); c.fill();
  const bs = c.createLinearGradient(0, 1290, 0, 1560); bs.addColorStop(0, '#2b3540'); bs.addColorStop(1, '#8e9aa6'); c.fillStyle = bs; c.beginPath(); c.ellipse(560, 1425, 390, 122, 0, 0, 7); c.fill();
  // water pool in the basin
  c.fillStyle = `rgba(74,168,255,${.35 + .25 * flow})`; c.beginPath(); c.ellipse(560, 1460, 260 * (.6 + .4 * flow), 60 * (.6 + .4 * flow), 0, 0, 7); c.fill();
  // tap: base, column, spout reaching right; handle
  const chrome = (x0, y0, x1, y1) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#5f6b77'); g.addColorStop(.35, '#f4f7fa'); g.addColorStop(.6, '#9aa6b2'); g.addColorStop(1, '#4b5561'); return g; };
  c.fillStyle = chrome(200, 0, 360, 0); M.rr(c, 190, 1200, 180, 70, 18); c.fill();
  M.rr(c, 235, 700, 90, 520, 40); c.fill();
  c.strokeStyle = chrome(0, 600, 0, 760); c.lineWidth = 86; c.lineCap = 'round'; c.beginPath(); c.moveTo(280, 760); c.quadraticCurveTo(300, 560, 560, 600); c.lineTo(600, 620); c.stroke();
  c.fillStyle = chrome(560, 0, 660, 0); M.rr(c, 555, 590, 90, 110, 20); c.fill();
  // handle (rotates: on = angled, off = flat)
  const ha = o.handle ?? -.5; c.save(); c.translate(280, 860); c.rotate(ha); c.fillStyle = chrome(0, -30, 0, 30); M.rr(c, -20, -30, 210, 60, 30); c.fill(); c.restore();
  // stream
  if (flow > 0.01) { const w = 12 + 46 * flow; for (let y = 700; y < 1450; y += 10) { const k = (y - 700) / 750, x = 600 + Math.sin(y / 38 - t * 14) * 3 * flow; c.fillStyle = `rgba(120,195,255,${.55 + .3 * Math.sin(y / 17 + t * 20) * .5})`; c.fillRect(x - w / 2 * (1 - .25 * k), y, w * (1 - .25 * k), 11); }
    c.fillStyle = 'rgba(230,245,255,.75)'; for (let y = 710; y < 1440; y += 60) { const yy = y + (t * 700) % 60; c.fillRect(592 + 4 * Math.sin(yy), yy, 5, 24); }
    const q = M.rng(7); for (let i = 0; i < 26 * flow; i++) { const u = (q() + t * 1.6) % 1, ang = Math.PI + q() * Math.PI, r = u * 140; c.globalAlpha = (1 - u) * .8; c.fillStyle = '#d8ecff'; c.beginPath(); c.arc(600 + Math.cos(ang) * r, 1440 + Math.sin(ang) * r * .45, 4 + 4 * q(), 0, 7); c.fill(); } c.globalAlpha = 1; }
  c.restore();
  if (o.dim) { c.fillStyle = `rgba(6,14,28,${o.dim})`; c.fillRect(0, 0, W, H); }
}
// a falling drop that turns into a gold $ coin (S0). p 0..1
function dropToDollar(c, p, x, y0, y1) { if (p <= 0) return; const y = M.lerp(y0, y1, M.E ? p : p), m = clamp((p - .55) / .3);
  c.save(); c.translate(x, M.lerp(y0, y1, Math.min(1, p / .55)));
  if (m < 1) { c.globalAlpha = 1 - m; c.fillStyle = '#7cc4ff'; c.beginPath(); c.moveTo(0, -70); c.quadraticCurveTo(52, 10, 0, 40); c.quadraticCurveTo(-52, 10, 0, -70); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-14, 0, 9, 16, .3, 0, 7); c.fill(); }
  if (m > 0) { const s = .6 + .4 * M.seg(m, 0, 1, 'outBack'); c.globalAlpha = m; c.scale(s, s); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#b07c10'; c.stroke(); M.text(c, '$', 0, 4, { size: 130, weight: 900, align: 'center', base: 'middle', color: '#5a3d00', shadow: false }); }
  c.restore(); }

// ---------- real map (metres east/north from downtown), north up ----------
const G = window.GEO || { boundary: [], rivers: [], water: [] };
const BOW = ((G.rivers || []).find(r => r.name === 'Bow River') || { lines: [] }).lines;
const ELB = ((G.rivers || []).find(r => r.name === 'Elbow River') || { lines: [] }).lines;
const GLEN = ((G.water || []).find(p => p.name === 'Glenmore Reservoir') || { polys: [] }).polys;
const OUTER = (G.boundary || []).map(p => p[0]);
let CAM = { x: -2500, y: 1500, z: .021 };
const PJ = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1000];
const camLerp = (a, b, k) => ({ x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) });
const CAMS = { city: { x: -2500, y: 1000, z: .0215 }, city2: { x: -2500, y: 1000, z: .0235 }, glen: { x: -3400, y: -6400, z: .11 } };
const path = (c, p, close) => { p.forEach((q, i) => { const [x, y] = PJ(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); };
const line = (c, p, col, w) => { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
function baseMap(c, t, lit, glenK = 0) {
  c.fillStyle = '#0f2340'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.save(); c.beginPath(); path(c, r, true); c.fillStyle = `rgba(74,168,255,${.18 + .22 * lit})`; c.fill(); c.lineWidth = 5 + 3 * lit; c.strokeStyle = lit > 0 ? '#9fd3ff' : '#6c8fb3'; c.shadowColor = BLUE; c.shadowBlur = 30 * lit; c.stroke(); c.restore(); });
  const rw = Math.max(6, Math.min(40, CAM.z * 260)), pulse = .75 + .25 * Math.sin(t * 4);
  BOW.forEach(l => { line(c, l, `rgba(74,168,255,${.35 * pulse})`, rw * 2.4); line(c, l, '#7cc4ff', rw); });
  ELB.forEach(l => { line(c, l, `rgba(74,168,255,${.35 * pulse})`, rw * 2); line(c, l, '#7cc4ff', rw * .8); });
  GLEN.forEach(poly => { c.save(); c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = '#5fb2ff'; c.fill('evenodd'); if (glenK > 0) { c.lineWidth = 8; c.strokeStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 30 * glenK; c.globalAlpha = glenK; c.stroke(); } c.restore(); });
}
const lbl = (c, p, s, o = {}) => { const [x, y] = PJ(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: '#06101f' }); };
const north = c => { c.save(); c.translate(985, 1320); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -40); c.lineTo(18, 12); c.lineTo(0, 2); c.lineTo(-18, 12); c.closePath(); c.fill(); c.restore(); M.text(c, 'N', 985, 1338, { size: 36, weight: 800, align: 'center' }); };

// ---------- pipe cutaway (continuity with the Dec 18/21 feeder-main videos) ----------
const soil = (c, ox = 0) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2119'); g.addColorStop(.35, '#4a3828'); g.addColorStop(1, '#2c2118'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(41); for (let i = 0; i < 90; i++) { const bx = r() * 1400, y = r() * H, s = 5 + 20 * r(), x = ((bx - ox) % 1400 + 1400) % 1400 - 150; c.globalAlpha = .35 + .3 * r(); c.fillStyle = r() > .5 ? '#8d7559' : '#2b2015'; c.beginPath(); c.ellipse(x, y, s, s * .68, r() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; };
const pipe = (c, cy, r, ox = 0) => { const g = c.createLinearGradient(0, cy - r, 0, cy + r); [[0, '#4d4840'], [.22, '#a39a8a'], [.45, '#8a8173'], [.8, '#544d43'], [1, '#2f2a24']].forEach(([k, v]) => g.addColorStop(k, v));
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = g; c.fillRect(-80, cy - r, W + 160, 2 * r); c.restore();
  for (let k = Math.floor((ox - 600) / 400); k * 400 - ox < W + 600; k++) { const x = k * 400 - ox; c.fillStyle = 'rgba(30,26,20,.7)'; c.fillRect(x, cy - r, 12, 2 * r); c.fillStyle = 'rgba(220,210,190,.18)'; c.fillRect(x + 12, cy - r, 26, 2 * r); } };
const crack = (c, x, cy, k) => { if (k <= 0) return; c.save(); c.strokeStyle = '#1a140e'; c.lineWidth = 7; c.lineCap = 'round'; const pts = [[0, -200], [18, -140], [-10, -80], [22, -20], [-6, 40], [16, 110], [-4, 190]]; const n = Math.max(2, Math.ceil(pts.length * clamp(k)));
  c.beginPath(); pts.slice(0, n).forEach(([dx, dy], i) => i ? c.lineTo(x + dx, cy + dy) : c.moveTo(x + dx, cy + dy)); c.stroke(); c.restore(); };
// caustic water texture (S3 backing)
function caustics(c, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#10345c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(124,196,255,.10)'; c.lineWidth = 3; for (let k = 0; k < 16; k++) { c.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const y = 120 * k + 40 * Math.sin(x / 120 + t * 1.3 + k) + 20 * Math.sin(x / 47 - t * 2 + k * 2); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } }

// stacked bar (S3): total 133.71, top segment 14.50; both exact; bar starts at the zero line
function billBar(c, t, p, p2) { const x = CX - 150, w = 300, y0 = 1100, pxPer = 3.0, tot = 133.71, add = 14.50, base = tot - add;
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.beginPath(); c.moveTo(120, y0); c.lineTo(W - 180, y0); c.stroke(); M.text(c, '$0', 150, y0 - 50, { size: 36, weight: 700, color: '#cfd8e3', align: 'center' });
  const hb = base * pxPer * clamp(p), ha = add * pxPer * clamp(p2);
  c.fillStyle = '#2f6fd6'; c.fillRect(x, y0 - hb, w, hb);
  c.fillStyle = GOLD; c.fillRect(x, y0 - hb - ha, w, ha);
  if (p2 > .6) { M.text(c, '+$14.50', x + w + 30, y0 - hb - ha / 2, { size: 56, weight: 900, color: GOLD, base: 'middle', alpha: M.seg(p2, .6, 1) }); }
  return y0 - hb - ha; }
// split bar (S6): FIXED CHARGES | USAGE, usage part shrinks with the tap (illustrative, no numbers)
function splitBar(c, k, y) { const x0 = 110, w = 860, fixedW = 300, useW = (w - fixedW) * (1 - .45 * clamp(k));
  c.fillStyle = 'rgba(6,14,28,.78)'; M.rr(c, x0 - 20, y - 110, w + 40, 250, 26); c.fill();
  c.fillStyle = '#8a97a6'; M.rr(c, x0, y, fixedW, 90, 14); c.fill(); c.fillStyle = BLUE; M.rr(c, x0 + fixedW + 8, y, useW, 90, 14); c.fill();
  M.text(c, 'FIXED CHARGES', x0 + fixedW / 2, y - 50, { size: 44, weight: 800, align: 'center', color: '#cfd8e3' });
  M.text(c, 'USAGE', x0 + fixedW + 8 + useW / 2, y - 50, { size: 44, weight: 800, align: 'center', color: BLUE });
  c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([10, 10]); c.lineWidth = 3; c.strokeRect(x0 + fixedW + 8, y, w - fixedW - 8, 90); c.restore(); }

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 = tap pouring, fast push-in + shake; a drop falls and becomes a gold $ (C1)
  { dur: D(0), trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const sh = 8 * (1 - L(0, .45, t)); c.save(); c.translate(sh * Math.sin(t * 90), sh * Math.cos(t * 77));
      tapPlate(c, t, { zoom: 1.02 + .13 * M.seg(t, 0, D(0), 'outCubic'), fx: 600, fy: 1000 }); c.restore();
      dropToDollar(c, M.seg(t, .15, 1.6, 'linear'), 860, 760, 1120);
      band(c, 130, 780, .64);
      M.kinetic(c, 'YOUR WATER', t, CX, 230, { t0: -.3, size: 150, maxW: 960 });
      M.kinetic(c, 'BILL', t, CX, 400, { t0: -.2, size: 150, maxW: 960 });
      M.kinetic(c, 'GOES UP TODAY', t, CX, 580, { t0: .05, size: 124, maxW: 960, color: GOLD });
      illus(c); } },
  // S1 WHAT + WHERE + WHEN: real map, whole city lit, rivers glow; date chip, three services (C1)
  { dur: D(1), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(1); CAM = camLerp(CAMS.city, CAMS.city2, L(0, d, t)); baseMap(c, t, M.seg(t, .2, 1));
      band(c, 150, 780, .72);
      chipIn(c, 'JAN 1, 2027', t, .1, CX, 220, { size: 60, bg: GOLD, color: '#06101f' });
      M.kinetic(c, 'NEW RATES', t, CX, 320, { size: 140, t0: .15, maxW: 960 });
      chipIn(c, 'WATER', t, d * .35, CX, 500, { size: 56, bg: '#ffffff', color: NAVY });
      chipIn(c, 'WASTEWATER', t, d * .45, CX, 590, { size: 56, bg: '#ffffff', color: NAVY });
      chipIn(c, 'STORMWATER', t, d * .55, CX, 680, { size: 56, bg: '#ffffff', color: NAVY });
      north(c); M.source(c, MAPC, 60, 1400, { size: 20 }); M.source(c, CITY, 60, 1430, { size: 20 }); } },
  // S2 HOW MUCH: counter slam to +$14.50 a month (C2)
  { dur: D(2), trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const d = D(2); tapPlate(c, t + 3, { zoom: 1.2 + .05 * L(0, d, t), fx: 600, fy: 1100, dim: .35 });
      band(c, 150, 900, .72);
      chipIn(c, 'THE CITY SAYS', t, .1, CX, 220, { size: 52, bg: '#ffffff', color: NAVY });
      M.counter(c, 14.50, M.seg(t, .3, d * .5, 'linear'), CX, 320, { size: 220, slam: true, prefix: '+$', decimals: 2, color: GOLD });
      M.text(c, 'A MONTH', CX, 560, { size: 110, weight: 900, align: 'center', alpha: M.seg(t, d * .4, d * .5) });
      chipIn(c, 'CITY EXAMPLE · METERED HOME', t, d * .45, CX, 720, { size: 50, bg: GOLD, color: '#06101f' });
      chipIn(c, '19 m³ OF WATER A MONTH', t, d * .55, CX, 805, { size: 50, bg: GOLD, color: '#06101f' });
      illus(c); src(c, CITY); } },
  // S3 THE NEW BILL: stacked bar from zero to $133.71, +$14.50 segment, +12.2% (C3, C4)
  { dur: D(3), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(3); caustics(c, t);
      const top = billBar(c, t, M.seg(t, .2, d * .45, 'outCubic'), M.seg(t, d * .45, d * .65, 'outCubic'));
      M.counter(c, 133.71, M.seg(t, .2, d * .65, 'linear'), CX, 290, { size: 170, prefix: '$', decimals: 2, color: '#ffffff', slam: true });
      M.text(c, 'A MONTH', CX, 465, { size: 80, weight: 900, align: 'center', alpha: M.seg(t, .3, .6) });
      chipIn(c, '2027 EXAMPLE BILL', t, .1, CX, 565, { size: 50, bg: '#ffffff', color: NAVY });
      chipIn(c, '+12.2%', t, d * .68, CX + 290, top + 110, { size: 64, bg: GOLD, color: '#06101f' });
      src(c, CITY); } },
  // S4 WHY (attributed): pipe cutaway with a crack, three stamped reasons (C5)
  { dur: D(4), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(4), z = 1.02 + .06 * L(0, d, t); c.save(); c.translate(540, 1150); c.scale(z, z); c.translate(-540, -1150);
      soil(c, 30 * t); pipe(c, 1180, 200, 30 * t); crack(c, 560, 1180, M.seg(t, .2, 1.2));
      const lx = M.lerp(150, 930, L(0, d, t)); c.globalCompositeOperation = 'lighter'; const lg = c.createRadialGradient(lx, 1140, 0, lx, 1140, 380); lg.addColorStop(0, 'rgba(255,214,140,.45)'); lg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = lg; c.fillRect(0, 700, W, 900); c.globalCompositeOperation = 'source-over';
      c.restore(); band(c, 150, 960, .72);
      chipIn(c, 'THE CITY POINTS TO', t, .05, CX, 220, { size: 54, bg: '#ffffff', color: NAVY });
      const R = [['AGING INFRASTRUCTURE', '#ffffff'], ['RAPID POPULATION GROWTH', GOLD], ['HIGHER COSTS', BLUE]];
      const RY = [380, 545, 790]; R.forEach(([s, col], i) => { const t0 = .35 + i * d * .2, k = M.seg(t, t0, t0 + .25, 'outBack'); if (k > 0) { c.save(); c.translate(CX, RY[i]); c.scale(1.3 - .3 * Math.min(1, k), 1.3 - .3 * Math.min(1, k)); M.text(c, s, 0, 0, { size: 84, weight: 900, align: 'center', color: col, alpha: Math.min(1, k), maxW: 940 }); c.restore(); } });
      illus(c); src(c, CITY); } },
  // S5 WHAT IT FUNDS (attributed): map zoom to Glenmore Reservoir, chips (C6, C9)
  { dur: D(5), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(5); CAM = camLerp(CAMS.city2, CAMS.glen, M.seg(t, 0, 1.8, 'inOutCubic')); baseMap(c, t, .4, M.seg(t, 1.4, 1.9));
      lbl(c, [-3300, -6300], 'GLENMORE RESERVOIR', { size: 50, alpha: M.seg(t, 1.6, 2.0), dy: 0 });
      band(c, 150, 940, .74);
      M.kinetic(c, 'THE CITY SAYS', t, CX, 220, { size: 96, every: .08, maxW: 960 });
      M.kinetic(c, 'RATES HELP FUND', t, CX, 330, { size: 110, every: .08, t0: .25, maxW: 960, color: GOLD });
      chipIn(c, '2 NEW FEEDER MAINS', t, d * .3, CX, 530, { size: 60, bg: '#ffffff', color: NAVY });
      M.text(c, '(BIG DRINKING WATER PIPES)', CX, 625, { size: 54, weight: 900, align: 'center', color: '#bfe3ff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, d * .35, d * .45) });
      chipIn(c, 'BEARSPAW + GLENMORE', t, d * .58, CX, 760, { size: 56, bg: GOLD, color: '#06101f' });
      chipIn(c, 'TREATMENT PLANT UPGRADES', t, d * .64, CX, 845, { size: 56, bg: GOLD, color: '#06101f' });
      north(c); M.source(c, MAPC, 60, 1400, { size: 20 }); M.source(c, CITY, 60, 1430, { size: 20 }); } },
  // S6 WHAT YOU CAN DO: tap turns down, usage part of the bill shrinks (C7, C8; illustrative)
  { dur: D(6), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(6), k = M.seg(t, .6, d * .8, 'inOutCubic'); tapPlate(c, t + 6, { zoom: 1.08, fx: 600, fy: 1000, flow: 1 - .8 * k, handle: M.lerp(-.5, -.1, k), dim: .2 });
      band(c, 150, 700, .72);
      M.kinetic(c, 'WANT TO PAY LESS?', t, CX, 220, { size: 96, every: .08, maxW: 960 });
      M.text(c, 'SAVE WATER, LOWER', CX, 380, { size: 80, weight: 900, align: 'center', color: BLUE, alpha: M.seg(t, .5, .8) });
      M.text(c, 'THE USAGE PART', CX, 470, { size: 80, weight: 900, align: 'center', color: BLUE, alpha: M.seg(t, .6, .9) });
      splitBar(c, k, 860);
      illus(c, 'illustration · no figures'); src(c, CITY); } },
  // S7 CLOSER
  { dur: D(7), draw: (c, t) => { tapPlate(c, t + 10, { zoom: 1.1, fx: 600, fy: 1000, flow: .35, handle: -.2 }); c.fillStyle = 'rgba(6,14,28,.66)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Is the increase fair, or too much?', L(0, D(7), t), W, H, { highlight: ['fair', 'too', 'much'] }); } },
], overlay: (c, t) => {
  const pill = (t - sc[4].sceneStart + 1.9) / 2;
  if (t > 3 && !(pill > 0 && pill < 1) && t < sc[7].sceneStart) M.header(c, window.LOGO, W, H);
  if (t < sc[7].sceneStart) M.caption(c, S.captionAt(t), W, H);
  c.save(); c.translate(0, -100); M.followPill(c, pill, W, H); c.restore();
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening; key text inside the centre 1080x1350)
if (P.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  tapPlate(c, 1.2, { zoom: 1.12, fx: 600, fy: 1000 }); dropToDollar(c, 1, 860, 760, 1130); band(c, 330, 1000, .68);
  M.text(c, 'YOUR WATER', 540, 420, { size: 160, weight: 900, align: 'center' }); M.text(c, 'BILL', 540, 590, { size: 160, weight: 900, align: 'center' });
  M.text(c, 'GOES UP TODAY', 540, 790, { size: 124, weight: 900, align: 'center', color: GOLD });
  M.rr(c, 300, 1450, 480, 110, 55); c.fillStyle = 'rgba(11,31,58,.94)'; c.fill(); if (window.LOGO) c.drawImage(window.LOGO, 335, 1468, 74, 74); M.text(c, 'Calgary Insight', 428, 1505, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart;
window.CUES = [
  { t: 0, sfx: 'thud', gain: -9 }, { t: .35, sfx: 'whoosh', gain: -11 }, { t: 1.0, sfx: 'pop', gain: -11 }, { t: 1.15, sfx: 'ping', gain: -13 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, { t: s(1) + .1, sfx: 'stamp', gain: -12 }, { t: s(1) + D(1) * .35, sfx: 'pop', gain: -14 }, { t: s(1) + D(1) * .45, sfx: 'pop', gain: -14 }, { t: s(1) + D(1) * .55, sfx: 'pop', gain: -14 },
  { t: s(2) - .2, sfx: 'whoosh', gain: -13 }, { t: s(2) + .3, sfx: 'ticks', dur: D(2) * .45, gain: -20 }, { t: s(2) + D(2) * .5, sfx: 'stamp', gain: -11 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -13 }, { t: s(3) + .2, sfx: 'ticks', dur: D(3) * .45, gain: -20 }, { t: s(3) + D(3) * .65, sfx: 'stamp', gain: -12 },
  { t: s(4) - .2, sfx: 'whoosh', gain: -13 }, { t: s(4) + .2, sfx: 'thud', gain: -12 }, { t: s(4) + .35, sfx: 'stamp', gain: -13 }, { t: s(4) + .35 + D(4) * .2, sfx: 'stamp', gain: -13 }, { t: s(4) + .35 + D(4) * .4, sfx: 'stamp', gain: -13 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -14 }, { t: s(5) + D(5) * .3, sfx: 'pop', gain: -13 }, { t: s(5) + D(5) * .6, sfx: 'pop', gain: -13 },
  { t: s(6) - .1, sfx: 'whoosh', gain: -15 },
  { t: s(7) - .1, sfx: 'whoosh', gain: -14 },
];
