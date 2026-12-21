/* 2026-12-21 CIVIC · "The water pipe that broke twice has been replaced" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (underground cutaways, City quote card, real map); borrows a Storyteller fly-through and an Explainer counter.
 * Motif: two pipes. Old = grey-brown concrete with joints. New = bright steel with blue water. All drawings are illustrations (labelled).
 * Facts: claims C1-C10 of packages/2026-12-21-CIVIC-feeder-main-replaced.md.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DUR = (P.dur ? String(P.dur).split(',').map(Number) : null) || [3.4, 3.9, 6.2, 5.2, 5, 4.6, 4.2, 4.8, 4.6];
const TEXT = [
  'Calgary, the water pipe that broke twice has been replaced.',
  'The City says the new Bearspaw South feeder main is now in service.',
  'The old concrete pipe had critical breaks in June twenty twenty-four and December twenty twenty-five.',
  'The new one is steel, six and a half kilometres long, and took about eleven months.',
  'Nearly four kilometres was tunnelled, under roads, a rail line and the Bow River.',
  'The City says it reduces the risk of failures that lead to water restrictions.',
  "What's next? Restoration work continues in the affected communities.",
  'And the old pipe? Last month, the City said it would look at what to do with it.',
  'Did water restrictions change your habits? Yes or no? Drop your thoughts below.',
];
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: P.gap ? Number(P.gap) : .22, tail: P.tail ? Number(P.tail) : 1.1 });
const sc = S.scenes, D = i => sc[i].sceneDur;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', NAVY = '#0b1f3a';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data', SRC = 'Source: City of Calgary newsroom, Dec 21, 2026';
const L = (a, b, t) => M.seg(t, a, b, 'linear'), pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const band = (c, y0, y1, a = .66) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const illus = (c, s = 'illustration') => M.source(c, s, 60, 1500, { size: 24 });
const src = (c, s = SRC) => M.source(c, s, 60, 1455, { size: 24 });

// ---- soil cross-section, full bleed. ox = world offset (px)
const soil = (c, ox = 0, dim = 0) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2119'); g.addColorStop(.3, '#4a3828'); g.addColorStop(.65, '#5d4732'); g.addColorStop(1, '#2c2118'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); [[250, '#6a5239', .35], [640, '#7a6044', .28], [1330, '#46341f', .5], [1650, '#2e2214', .5]].forEach(([y, col, a], k) => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.moveTo(-10, H); for (let x = -10; x <= W + 10; x += 30) c.lineTo(x, y + 22 * Math.sin((x + ox) / 190 + k * 2) + 9 * Math.sin((x + ox) / 61 + k)); c.lineTo(W + 10, H); c.closePath(); c.fill(); });
  const r = M.rng(41); for (let i = 0; i < 90; i++) { const bx = r() * 1400, y = r() * H, s = 5 + 20 * r(), x = ((bx - ox) % 1400 + 1400) % 1400 - 150; c.globalAlpha = .35 + .3 * r(); c.fillStyle = r() > .5 ? '#8d7559' : '#2b2015'; c.beginPath(); c.ellipse(x, y, s, s * .68, r() * 3, 0, 7); c.fill(); }
  c.restore(); if (dim) { c.fillStyle = `rgba(5,10,20,${dim})`; c.fillRect(0, 0, W, H); }
};
// ---- one long horizontal pipe. mat: concrete | steel
const pipe = (c, cy, r, x0, x1, mat, ox = 0) => {
  if (x1 <= x0) return; const st = mat === 'steel', g = c.createLinearGradient(0, cy - r, 0, cy + r);
  (st ? [[0, '#5f7489'], [.16, '#e9f2fa'], [.3, '#ffffff'], [.5, '#a9bccd'], [.8, '#5d7389'], [1, '#33475b']] : [[0, '#4d4840'], [.22, '#a39a8a'], [.45, '#8a8173'], [.8, '#544d43'], [1, '#2f2a24']]).forEach(([k, v]) => g.addColorStop(k, v));
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = g; c.fillRect(x0, cy - r, x1 - x0, 2 * r); c.restore();
  c.save(); c.beginPath(); c.rect(x0, cy - r, x1 - x0, 2 * r); c.clip();
  const step = st ? 520 : 400; for (let k = Math.floor((ox - 600) / step); k * step - ox < W + 600; k++) { const x = k * step - ox;
    if (st) { c.fillStyle = 'rgba(40,58,76,.5)'; c.fillRect(x, cy - r, 6, 2 * r); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x + 7, cy - r, 4, 2 * r); }
    else { c.fillStyle = 'rgba(30,26,20,.7)'; c.fillRect(x, cy - r, 12, 2 * r); c.fillStyle = 'rgba(220,210,190,.18)'; c.fillRect(x + 12, cy - r, 26, 2 * r); } }
  if (!st) { const q = M.rng(7); for (let i = 0; i < 130; i++) { const bx = q() * 1500, y = cy - r + q() * 2 * r, x = ((bx - ox) % 1500 + 1500) % 1500 - 200, s = 3 + 9 * q(); c.globalAlpha = .28; c.fillStyle = q() > .6 ? '#d2c8b5' : '#2e2922'; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); } }
  c.restore();
};
// ---- slot cut in the steel pipe showing moving water
const slot = (c, cy, r, x0, x1, t) => { if (x1 - x0 < 60) return; c.save(); M.rr(c, x0, cy - r * .5, x1 - x0, r, r * .5); c.clip(); const g = c.createLinearGradient(0, cy - r * .5, 0, cy + r * .5); g.addColorStop(0, '#0d3f73'); g.addColorStop(.4, '#2f8fe0'); g.addColorStop(1, '#1561a8'); c.fillStyle = g; c.fillRect(x0, cy - r, x1 - x0, 2 * r);
  const q = M.rng(5); c.lineCap = 'round'; for (let i = 0; i < 46; i++) { const y = cy - r * .45 + q() * r * .9, sp = 500 + 600 * q(), len = 60 + 170 * q(), x = (q() * 1500 + t * sp) % 1500 - 220; c.globalAlpha = .25 + .45 * q(); c.strokeStyle = '#d6efff'; c.lineWidth = 3 + 5 * q(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y + 6 * Math.sin(x / 80)); c.stroke(); } c.restore();
  c.save(); M.rr(c, x0, cy - r * .5, x1 - x0, r, r * .5); c.lineWidth = 9; c.strokeStyle = '#3f566c'; c.stroke(); c.restore(); };
// ---- a break: jagged crack plus water bursting upward. p 0..1 how far open, t = running time
const burst = (c, x, cy, r, p, t, seed) => {
  if (p <= 0) return; const q = M.rng(seed), top = cy - r;
  c.save(); c.lineJoin = 'round';
  for (let b = 0; b < 5; b++) { const dir = (b - 2) * .42; let px = x, py = top; const pts = [[px, py]]; for (let k = 0; k < 7; k++) { px += dir * 46 + (q() - .5) * 62; py += r * .2 + q() * r * .09; pts.push([px, py]); }
    const n = 1 + Math.floor(6 * p); c.strokeStyle = '#0f0b07'; c.lineWidth = b === 2 ? 26 : 13; c.beginPath(); pts.slice(0, n + 1).forEach(([a, d], k) => k ? c.lineTo(a, d) : c.moveTo(a, d)); c.stroke(); c.strokeStyle = 'rgba(110,195,255,.95)'; c.lineWidth = b === 2 ? 11 : 4; c.stroke(); }
  // spray column and drops
  c.globalAlpha = .9 * p; for (let j = 0; j < 9; j++) { const a = (j - 4) * .13 + .03 * Math.sin(t * 13 + j), len = (430 - Math.abs(j - 4) * 55) * p * (1 + .06 * Math.sin(t * 19 + j * 2)); const g = c.createLinearGradient(x, top, x + Math.sin(a) * len, top - len); g.addColorStop(0, 'rgba(225,244,255,.95)'); g.addColorStop(.6, 'rgba(90,180,250,.65)'); g.addColorStop(1, 'rgba(90,180,250,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 16 + j * 4, top + 14); c.quadraticCurveTo(x + Math.sin(a) * len * .5 - 20, top - len * .6, x + Math.sin(a) * len, top - len); c.quadraticCurveTo(x + Math.sin(a) * len * .5 + 26, top - len * .5, x + 16 + j * 4 - 16, top + 14); c.fill(); }
  for (let i = 0; i < 70; i++) { const ph = q(), vx = (q() - .5) * 620, vy = 620 + 520 * q(), s = 4 + 11 * q(), u = (t * 1.15 + ph) % 1, X = x + vx * u, Y = top - vy * u + 900 * u * u; c.globalAlpha = p * (1 - u) * .95; c.fillStyle = i % 3 ? '#bfe3ff' : '#ffffff'; c.beginPath(); c.arc(X, Y, s, 0, 7); c.fill(); }
  c.restore();
};
// ---- fly-through inside the steel pipe, water in the lower half
const inside = (c, t, sp = 1) => {
  c.fillStyle = '#071425'; c.fillRect(0, 0, W, H); const vx = 540 + 26 * Math.sin(t * .8), vy = 900 + 18 * Math.cos(t * .7), N = 26, f = (t * 3.2 * sp) % 1;
  for (let i = 0; i <= N; i++) { const z = Math.max(.15, i - f + .4), R = 1650 / z; if (R > 5200) continue; const k = Math.min(1, z / N), g = M.blend('#c9d8e6', '#17324e', Math.pow(k, .55)); c.fillStyle = `rgb(${g.map(Math.round).join(',')})`; c.beginPath(); c.arc(vx, vy, R, 0, 7); c.fill();
    c.fillStyle = `rgba(14,32,52,${.55 * (1 - k * .5)})`; c.beginPath(); c.arc(vx, vy, R, 0, 7); c.arc(vx, vy, R * .955, 0, 7, true); c.fill(); c.strokeStyle = `rgba(255,255,255,${.5 * (1 - k)})`; c.lineWidth = Math.max(1, 14 / z); c.beginPath(); c.arc(vx, vy, R * .95, Math.PI * 1.15, Math.PI * 1.55); c.stroke(); }
  const gl = c.createRadialGradient(vx, vy, 0, vx, vy, 330); gl.addColorStop(0, 'rgba(235,248,255,.98)'); gl.addColorStop(.25, 'rgba(150,212,255,.6)'); gl.addColorStop(1, 'rgba(90,170,240,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  // water surface: a plane below the axis
  c.save(); c.beginPath(); const y0 = vy + 24; c.moveTo(vx - 60, y0); c.lineTo(vx + 60, y0); c.lineTo(W + 900, H + 40); c.lineTo(-900, H + 40); c.closePath(); c.clip(); const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#bfe6ff'); g.addColorStop(.12, '#4aa8ff'); g.addColorStop(.6, '#1a6cb8'); g.addColorStop(1, '#0c3e74'); c.fillStyle = g; c.fillRect(0, y0, W, H);
  const q = M.rng(23); c.lineCap = 'round'; for (let i = 0; i < 120; i++) { const lane = (q() - .5) * 5.2, z0 = q() * 12, z = 12 - ((z0 + t * 7 * sp) % 12) + .35, z2 = z + .5 + .5 * q(), sx = u => vx + lane * 430 / u, sy = u => vy + 440 / u; c.globalAlpha = Math.min(.85, 1.6 / z); c.strokeStyle = i % 4 ? '#8fd0ff' : '#ffffff'; c.lineWidth = Math.min(20, 9 / z); c.beginPath(); c.moveTo(sx(z), sy(z)); c.lineTo(sx(z2), sy(z2)); c.stroke(); }
  c.restore();
};
// ---- real map of the northwest (north up)
const NW = [-7300, 3200, 0], COMM = [['BOWNESS', 'Bowness', [-9000, 4350, 0]], ['MONTGOMERY', 'Montgomery', [-6500, 2950, 0]], ['PARKDALE', 'Parkdale', [-4650, 1650, 0]]];
const mapScene = (c, t, len) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' }, lineAlpha: .5 });
  const G = window.GEO; COMM.forEach(([n], i) => { const a = M.seg(t, .9 + i * .3, 1.2 + i * .3), it = G && G.communities.items.find(x => x.name === n); if (it && a > 0) it.polys.forEach(poly => w.area(poly, { fill: GOLD, alpha: .5 * a, stroke: GOLD, strokeAlpha: a, sw: 6, order: 3 })); });
  COMM.forEach(([n, lab, p], i) => { const a = M.seg(t, 1 + i * .3, 1.3 + i * .3); M.label(w, p, lab, { size: 60, weight: 800, alpha: a, dy: i === 1 ? 10 : -60, stroke: 9 }); });
  const h = M.lerp(24000, 14800, M.seg(t, 0, len, 'outCubic')), cam = M.camera({ pos: [NW[0] + 500, NW[1] - 150 - h * .2, h], look: [NW[0] + 500, NW[1] - 150, 0], fov: 50 }, W, H); w.render(c, cam);
};
const north = c => { c.save(); c.translate(900, 640); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -46); c.lineTo(20, 14); c.lineTo(0, 2); c.lineTo(-20, 14); c.closePath(); c.fill(); c.restore(); M.text(c, 'N', 900, 660, { size: 40, weight: 800, align: 'center' }); };

// ---- S4: tunnelling machine passing under four crossings (schematic). wx = machine position in world px
const FEAT = [['Sarcee Trail', 'road', 900], ['Bow River', 'river', 1680], ['16 Avenue', 'road', 2460], ['Rail line', 'rail', 3240]], G0 = 690;
const tunnel = (c, t, len) => {
  const wx = M.lerp(420, 3420, M.seg(t, 0, len, 'linear')), sx = 660, X = v => v - wx + sx, ox = wx, cy = 1050, r = 110;
  soil(c, ox); // sky and surface
  const sky = c.createLinearGradient(0, 0, 0, G0); sky.addColorStop(0, '#0b1f3a'); sky.addColorStop(1, '#3d6a96'); c.fillStyle = sky; c.fillRect(0, 0, W, G0); c.fillStyle = '#d9e4ea'; c.fillRect(0, G0 - 12, W, 26);
  FEAT.forEach(([lab, kind, fx]) => { const x = X(fx); if (x < -700 || x > W + 700) return;
    if (kind === 'river') { c.fillStyle = '#3b2d1e'; c.beginPath(); c.moveTo(x - 330, G0 - 14); c.bezierCurveTo(x - 220, G0 + 190, x + 220, G0 + 190, x + 330, G0 - 14); c.fill(); const g = c.createLinearGradient(0, G0, 0, G0 + 130); g.addColorStop(0, '#7cd0ff'); g.addColorStop(1, '#1e6fb5'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 300, G0 + 6); for (let k = -300; k <= 300; k += 20) c.lineTo(x + k, G0 + 8 + 6 * Math.sin(k / 34 + t * 6)); c.bezierCurveTo(x + 200, G0 + 165, x - 200, G0 + 165, x - 300, G0 + 6); c.fill(); }
    else if (kind === 'road') { c.fillStyle = '#2b323b'; c.fillRect(x - 230, G0 - 26, 460, 48); c.fillStyle = '#f5d76a'; for (let k = 0; k < 6; k++) c.fillRect(x - 215 + k * 78, G0 - 6, 42, 6);
      [[-1, '#e05a47'], [1, '#e9eef4']].forEach(([d, col], k) => { const u = ((t * .55 + k * .45) % 1), cxr = x + d * (-190 + 380 * u); c.fillStyle = col; M.rr(c, cxr - 52, G0 - 78, 104, 38, 12); c.fill(); M.rr(c, cxr - 28, G0 - 104, 58, 34, 12); c.fill(); c.fillStyle = '#10151c'; [-28, 28].forEach(o => { c.beginPath(); c.arc(cxr + o, G0 - 36, 13, 0, 7); c.fill(); }); }); }
    else { c.fillStyle = '#5a4a3a'; for (let k = -5; k <= 5; k++) c.fillRect(x + k * 46 - 12, G0 - 22, 24, 16); c.fillStyle = '#c9d3dc'; c.fillRect(x - 260, G0 - 32, 520, 9); const tx = x - 120 + 60 * Math.sin(t * .9); ['#8a3b32', '#41617f', '#6d7480'].forEach((col, k) => { c.fillStyle = col; c.fillRect(tx - 190 + k * 150, G0 - 132, 138, 88); c.fillStyle = '#10151c'; [22, 112].forEach(o => { c.beginPath(); c.arc(tx - 190 + k * 150 + o, G0 - 42, 13, 0, 7); c.fill(); }); }); }
    M.text(c, lab, x, G0 - 212, { size: 74, weight: 800, align: 'center', color: '#ffffff', stroke: 8, strokeColor: '#06101f' });
    c.save(); c.strokeStyle = GOLD; c.lineWidth = 5; c.setLineDash([14, 12]); c.beginPath(); c.moveTo(x, G0 + (kind === 'river' ? 135 : 30)); c.lineTo(x, cy - r - 12); c.stroke(); c.restore(); });
  // bored tunnel, steel pipe behind, machine at the face
  c.fillStyle = '#17110b'; c.fillRect(-20, cy - r - 14, sx + 40, 2 * r + 28); pipe(c, cy, r, -20, sx - 150, 'steel', ox);
  const m = c.createLinearGradient(0, cy - r, 0, cy + r); m.addColorStop(0, '#ffd569'); m.addColorStop(.5, '#e0a021'); m.addColorStop(1, '#8a5d0b'); c.fillStyle = m; M.rr(c, sx - 170, cy - r - 6, 190, 2 * r + 12, 14); c.fill(); c.fillStyle = '#26303b'; c.fillRect(sx - 60, cy - r - 6, 14, 2 * r + 12);
  c.save(); c.translate(sx + 34, cy); c.fillStyle = '#aebccb'; c.beginPath(); c.ellipse(0, 0, 32, r + 12, 0, 0, 7); c.fill(); c.strokeStyle = '#2d3844'; c.lineWidth = 9; for (let k = 0; k < 6; k++) { const a = t * 9 + k * Math.PI / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(28 * Math.cos(a), (r + 6) * Math.sin(a)); c.stroke(); } c.restore();
  const q = M.rng(9); for (let i = 0; i < 26; i++) { const u = (t * 1.6 + q()) % 1; c.globalAlpha = (1 - u) * .9; c.fillStyle = '#a58a67'; c.beginPath(); c.arc(sx + 62 + 80 * u * q(), cy + (q() - .5) * 2 * r + 40 * u, 5 + 9 * q(), 0, 7); c.fill(); } c.globalAlpha = 1;
};

const SWAP = P.swap ? Number(P.swap) : 1.85;
const hook = (c, t) => {
  const z = 1.02 + .10 * L(0, 3.6, t), sh = 7 * (1 - L(0, .5, t)) + 8 * (t > .45 ? 1 - L(.45, .95, t) : 0);
  c.save(); c.translate(540 + sh * Math.sin(t * 90), 1000 + sh * Math.cos(t * 77)); c.scale(z, z); c.translate(-540, -1000);
  soil(c, 40 * t); pipe(c, 1080, 215, -80, W + 80, 'concrete', 40 * t); const s = M.seg(t, SWAP, SWAP + .5, 'outCubic'), off = 1 - M.seg(t, SWAP + .1, SWAP + .4); burst(c, 290, 1080, 215, (.85 + .15 * L(0, .3, t)) * off, t + .6, 3); burst(c, 780, 1080, 215, M.seg(t, .4, .62, 'outBack') * off, t + .2, 12);
  if (s > 0) { const x0 = M.lerp(W + 140, -120, s); c.fillStyle = 'rgba(8,14,24,.45)'; c.fillRect(x0 - 40, 850, W * 1.4, 470); pipe(c, 1080, 235, x0, W + 140, 'steel', -x0); slot(c, 1080, 235, x0 + 210, W - 40, t); c.fillStyle = '#dfeaf4'; c.fillRect(x0 - 16, 1080 - 252, 46, 504); }
  c.restore();
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  { dur: D(0), trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      hook(c, t); band(c, 215, 745, .62); const u = M.seg(t, SWAP, SWAP + .2);
      if (u < 1) { c.save(); c.globalAlpha = 1 - u; M.kinetic(c, 'BROKE', t, CX, 270, { t0: -.3, size: 235, maxW: 960 }); M.kinetic(c, 'TWICE', t, CX, 490, { t0: .1, size: 235, maxW: 960, color: BLUE }); c.restore(); }
      if (u > 0) { M.kinetic(c, 'NOW', t, CX, 270, { t0: SWAP + .1, size: 180, maxW: 960 }); M.kinetic(c, 'REPLACED', t, CX, 460, { t0: SWAP + .25, size: 196, maxW: 960, color: GOLD }); }
      illus(c); } },
  { dur: D(1), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      inside(c, t); band(c, 215, 800, .68);
      M.kinetic(c, 'NOW IN SERVICE', t, CX, 270, { size: 158, every: .1, maxW: 860, highlight: ['service'] });
      M.text(c, 'Bearspaw South feeder main', CX, 625, { size: 66, weight: 800, align: 'center', alpha: M.seg(t, .7, 1) });
      const k = pop(t, 1.3); if (k > 0) M.chip(c, 'City of Calgary · Mon Dec 21', CX, 760, { align: 'center', size: 54, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); src(c); } },
  { dur: D(2), trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const d = D(2), u = M.seg(t, d * .55, d * .73), ox = 1080 * u + 26 * t, cy = 1080, x1 = 480 - ox, x2 = 480 + 1080 + 26 * d * .8 - ox, b1 = M.seg(t, d * .28, d * .33, 'outBack'), b2 = M.seg(t, d * .73, d * .78, 'outBack');
      const sh = 9 * (b1 > 0 ? 1 - L(d * .28, d * .38, t) : 0) + 9 * (b2 > 0 ? 1 - L(d * .73, d * .83, t) : 0); c.save(); c.translate(540 + sh * Math.sin(t * 90), 960 + sh * Math.cos(t * 71)); c.scale(1.03, 1.03); c.translate(-540, -960);
      soil(c, ox); pipe(c, cy, 205, -80, W + 80, 'concrete', ox); burst(c, x1, cy, 205, b1, t, 3); burst(c, x2, cy, 205, b2, t, 12); c.restore(); band(c, 215, 760, .66);
      M.chip(c, 'OLD PIPE: CONCRETE', CX, 262, { align: 'center', size: 52, bg: '#cfc5b3', color: '#2a241c' });
      [[b1, x1, 'JUNE', '2024'], [b2, x2, 'DECEMBER', '2025']].forEach(([b, x, m, y]) => { if (b <= 0) return; const X = CX + (x - 480) * (Math.abs(x - 480) > 200 ? 1 : .2); c.save(); c.globalAlpha = Math.min(1, b); M.text(c, m, X, 385, { size: 140, weight: 900, align: 'center' }); M.text(c, y, X, 520, { size: 170, weight: 900, align: 'center', color: GOLD }); c.restore(); });
      const k = Math.max(Math.min(1, b1) * (1 - M.seg(t, d * .53, d * .57)), Math.min(1, b2)); if (k > 0) M.chip(c, 'critical break', CX, 1300 - 640 + 60, { align: 'center', size: 50, bg: '#ffffff', color: NAVY, alpha: k });
      illus(c); src(c); } },
  { dur: D(3), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(3), p = M.seg(t, .15, d * .62, 'inOutCubic'), x1 = M.lerp(120, W + 90, p), cy = 940;
      soil(c, 30 * t, .3); pipe(c, cy, 165, -80, x1, 'steel', 30 * t); slot(c, cy, 165, 70, x1 - 90, t); if (x1 < W + 60) { c.fillStyle = '#eef5fb'; c.fillRect(x1 - 24, cy - 184, 36, 368); }
      band(c, 215, 770, .66); M.kinetic(c, 'NEW PIPE: STEEL', t, CX, 265, { size: 112, every: .07, maxW: 960, highlight: ['steel'] });
      M.text(c, (6.5 * p).toFixed(1) + ' km', CX, 420, { size: 250, weight: 900, align: 'center', color: '#ffffff' });
      const q = M.seg(t, d * .66, d * .92, 'linear'); c.save(); c.globalAlpha = M.seg(t, d * .6, d * .68); const bw = 74, x0 = CX - (11 * bw + 10 * 8) / 2; for (let i = 0; i < 11; i++) { M.rr(c, x0 + i * (bw + 8), 1130, bw, 44, 10); c.fillStyle = i < Math.round(11 * q) ? GOLD : 'rgba(255,255,255,.25)'; c.fill(); } c.restore();
      M.text(c, 'built in about 11 months', CX, 700, { size: 68, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, d * .62, d * .7) });
      illus(c); src(c); } },
  { dur: D(4), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      tunnel(c, t, D(4) + .2); M.kinetic(c, 'ABOUT 3.9 KM TUNNELLED', t, CX, 238, { size: 110, every: .07, maxW: 900, highlight: ['3.9', 'km'] });
      illus(c, 'schematic, not to scale'); src(c); } },
  { dur: D(5), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(5), g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbf8f0'); g.addColorStop(1, '#e9e2d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); const z = 1 + .04 * M.seg(t, 0, d, 'linear'); c.translate(CX, 800); c.scale(z, z); c.translate(-CX, -800);
      c.fillStyle = 'rgba(90,80,60,.10)'; for (let i = 0; i < 24; i++) if (i < 3 || i > 16) c.fillRect(70, 60 + i * 78, i % 4 === 3 ? 560 : 900, 14);
      c.fillStyle = NAVY; c.fillRect(-40, 250, W + 80, 110); M.text(c, 'CITY OF CALGARY · Dec 21, 2026', 70, 276, { size: 54, weight: 800, color: '#fff', shadow: false });
      M.text(c, 'The City says the new pipe', 70, 430, { size: 62, weight: 800, color: '#5b6573', shadow: false });
      c.font = M.font(104, 800); const words = '“…reduces the risk of failures that lead to water restrictions…”'.split(' '); let x = 70, y = 545; const p = L(.35, d * .9, t);
      words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (x + ww > 990) { x = 70; y += 128; } const on = M.seg(p, i / words.length, (i + 1) / words.length, 'linear'); c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(x - 4, y - 4, (ww - 14) * on, 116); c.fillStyle = '#111a26'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(wd, x, y); x += ww; });
      c.restore(); src(c); } },
  { dur: D(6), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      mapScene(c, t, D(6)); band(c, 215, 640, .7);
      M.kinetic(c, "WHAT'S NEXT?", t, CX, 262, { size: 122, every: .08, maxW: 960 });
      M.text(c, 'Restoration work continues', CX, 410, { size: 72, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, .7, 1) });
      const k = pop(t, 1.1); if (k > 0) M.chip(c, 'Communities affected by construction', CX, 515, { align: 'center', size: 48, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      north(c); M.source(c, MAPSRC, 60, 1500, { size: 22 }); src(c); } },
  { dur: D(7), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(7), z = 1.02 + .08 * L(0, d, t); c.save(); c.translate(540, 1080); c.scale(z, z); c.translate(-540, -1080); soil(c, 24 * t, .2); pipe(c, 1080, 215, -80, W + 80, 'concrete', 24 * t); const lx = M.lerp(-100, 1180, L(0, d, t)); c.fillStyle = 'rgba(4,9,18,.5)'; c.fillRect(-80, 0, W + 160, H); c.globalCompositeOperation = 'lighter'; const lg = c.createRadialGradient(lx, 1080, 0, lx, 1080, 420); lg.addColorStop(0, 'rgba(255,214,140,.42)'); lg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = lg; c.fillRect(-80, 600, W + 160, 900); c.restore();
      band(c, 215, 860, .62); M.kinetic(c, 'THE OLD PIPE?', t, CX, 270, { size: 132, every: .08, maxW: 960 });
      M.text(c, 'City to look at what to do with it', CX, 445, { size: 92, weight: 800, align: 'center', color: GOLD, maxW: 800, alpha: M.seg(t, d * .4, d * .5) });
      const k = pop(t, d * .55); if (k > 0) M.chip(c, 'as of Nov 26, 2026', CX, 690, { align: 'center', size: 54, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); src(c, 'Source: LiveWire Calgary, Nov 26, 2026'); } },
  { dur: D(8), draw: (c, t) => { inside(c, t + 20, .55); c.fillStyle = 'rgba(6,14,28,.66)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did water restrictions change your habits? Yes or no?', L(0, D(8), t), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t) => {
  const pill = (t - sc[4].sceneStart + 1.9) / 2; // Follow pill ends as S4 begins
  if (t > sc[1].sceneStart + .4 && !(pill > 0 && pill < 1) && t < sc[8].sceneStart && !(t > sc[5].sceneStart - .2 && t < sc[6].sceneStart)) M.header(c, window.LOGO, W, H);
  if (t < sc[8].sceneStart) M.caption(c, S.captionAt(t), W, H);
  c.save(); c.translate(0, -100); M.followPill(c, pill, W, H); c.restore();
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening, key text inside the centre 1080x1350)
if (P.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: c => {
  soil(c, 40); pipe(c, 960, 165, -80, W + 80, 'concrete', 40); burst(c, 290, 960, 165, 1, .9, 3); burst(c, 790, 960, 165, 1, .5, 12);
  pipe(c, 1590, 190, -80, W + 80, 'steel', 40); slot(c, 1590, 190, 90, W - 90, 1); band(c, 230, 790, .62); band(c, 1130, 1400, .62);
  M.text(c, 'BROKE', 540, 300, { size: 235, weight: 900, align: 'center' }); M.text(c, 'TWICE', 540, 520, { size: 235, weight: 900, align: 'center', color: BLUE });
  M.text(c, 'NOW REPLACED', 540, 1185, { size: 136, weight: 900, align: 'center', color: GOLD });
  M.rr(c, 300, 1535, 480, 110, 55); c.fillStyle = 'rgba(11,31,58,.94)'; c.fill(); if (window.LOGO) c.drawImage(window.LOGO, 335, 1553, 74, 74); M.text(c, 'Calgary Insight', 428, 1590, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart;
window.CUES = [
  { t: 0, sfx: 'thud', gain: -9 }, { t: 0, sfx: 'rain', dur: 2.2, gain: -20 }, { t: .45, sfx: 'thud', gain: -9 }, { t: SWAP - .1, sfx: 'whoosh', gain: -9 }, { t: SWAP + .4, sfx: 'stamp', gain: -10 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, { t: s(1) + 1.3, sfx: 'pop', gain: -13 },
  { t: s(2) - .2, sfx: 'whoosh', gain: -13 }, { t: s(2) + D(2) * .28, sfx: 'thud', gain: -10 }, { t: s(2) + D(2) * .73, sfx: 'thud', gain: -10 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -13 }, { t: s(3) + .2, sfx: 'ticks', dur: D(3) * .55, gain: -20 }, { t: s(3) + D(3) * .64, sfx: 'pop', gain: -13 },
  { t: s(4), sfx: 'boom', gain: -17 }, ...FEAT.map(f => ({ t: s(4) + (f[2] - 420) / 3000 * (D(4) + .2), sfx: 'ping', gain: -15 })),
  { t: s(5) - .1, sfx: 'shutter', gain: -14 },
  { t: s(6) - .2, sfx: 'whoosh', gain: -13 }, { t: s(6) + .9, sfx: 'ping', gain: -15 }, { t: s(6) + 1.2, sfx: 'ping', gain: -15 }, { t: s(6) + 1.5, sfx: 'ping', gain: -15 },
  { t: s(7) - .2, sfx: 'whoosh', gain: -16 }, { t: s(7) + D(7) * .55, sfx: 'stamp', gain: -15 }, { t: s(8) - .1, sfx: 'whoosh', gain: -14 },
];
