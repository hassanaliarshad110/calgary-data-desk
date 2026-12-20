/* 2026-12-20 PM fun fact: "A brick factory once stood in this Calgary park." (Brickburn, Edworthy Park)
 * Lead identity Data Explainer (kinetic hook, counter slam, stamps, fast cuts) + Civic real map (Edworthy Park from the geo pack,
 *   Brickburn pin at the park's west end, position approximate) + Storyteller drawn plates: ONE fixed camera across the river flat
 *   (kilns, chimneys, rail line, the village on the bench), the same camera later showing today's park (before/after wipe).
 * Every on-screen fact maps to the audited claims table (packages/2026-12-20-PM-brickburn.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 5.6, 3.4, 4.6, 2.6];
const S = M.script([
  { text: 'A brick factory once stood in this Calgary park.', dur: DURS[0] },
  { text: 'The factory was part of Brickburn: a village with a post office, a church and its own rail stop.', dur: DURS[1] },
  { text: 'At its peak, it made about eighty thousand bricks a day.', dur: DURS[2] },
  { text: 'It closed in the Great Depression, but old brick piles are still in the park.', dur: DURS[3] },
  { text: 'Did you know this? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Alberta Historic Resources (RETRO) · City of Calgary plaque';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, BRICK = '#b5462e', BRICK2 = '#8f3522';
const HOOK = 'A brick factory stood in this park', HL = ['brick', 'factory'];
const clamp = v => Math.max(0, Math.min(1, v));

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.035); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function plateCred(c) { c.fillStyle = 'rgba(7,13,24,.55)'; c.fillRect(0, 1440, W, 70); M.source(c, 'illustration', 60, 1448, { size: 24 }); M.source(c, SRC, 60, 1478, { size: 21 }); }

// ---------- real map (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const COMM = (G.communities || {}).items || [];
const EDP = (G.parks || []).find(p => p.name === 'Edworthy Park');
let CAM = { x: -4500, y: 900, z: .12 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1060];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { start: { x: -4300, y: 1300, z: .1 }, site: { x: -6080, y: 1560, z: .43 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
// Brickburn: the west end of Edworthy Park by the tracks (C4; position approximate) = the park's westernmost vertex
const BB = (() => { let b = [-6500, 2300]; if (EDP) EDP.polys.forEach(pl => ringsOf(pl).forEach(r => r.forEach(q => { if (q[0] < b[0]) b = q; }))); return b; })();
function baseMap(c, t, glow) {
  c.fillStyle = '#b9c3b4'; c.fillRect(0, 0, W, H);
  COMM.forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.2)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = pk === EDP ? '#f3d27a' : '#9dbb93'; c.fill('evenodd'); }));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: '#3d78ad', w: Math.max(6, 70 * CAM.z) })));
  (G.roads || []).forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(255,255,255,.8)', w: Math.max(3, 20 * CAM.z) })));
  if (EDP) EDP.polys.forEach(pl => { c.save(); c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 30 * glow; c.lineWidth = 9; c.strokeStyle = GOLD; c.stroke(); c.restore(); });
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); }
function mapCred(c) { M.text(c, 'N ↑', 985, 790, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 96); M.source(c, 'Brickburn position approximate', 60, 1446, { size: 24 }); M.source(c, SRC, 60, 1474, { size: 21 }); M.source(c, MAPC, 60, 1500, { size: 21 }); }
function brickPin(c, t, k) { if (k <= 0) return; const [x, y] = P(BB); const yy = y - 120 * (1 - M.ease.outBack(clamp(k)));
  c.save(); c.globalAlpha = clamp(k * 2); const r = 40 + 30 * ((t * 1.3) % 1); c.strokeStyle = `rgba(242,182,50,${.8 * (1 - (t * 1.3) % 1)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.fillStyle = BRICK; c.strokeStyle = '#06101f'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - 26, yy - 44); c.arc(x, yy - 58, 30, Math.PI * .8, Math.PI * .2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = GOLD; c.fillRect(x - 14, yy - 66, 28, 15); c.restore();
  M.chip(c, 'BRICKBURN · approx.', Math.max(250, x), y + 70, { align: 'center', size: 50, bg: BRICK, color: '#fff', alpha: clamp(k * 2) }); }

// ---------- drawn plates: ONE camera across the river flat ----------
const HZ = 1000; // horizon
const SKY = { old: ['#3a2c4a', '#d9895a', '#f6cf8e'], now: ['#4f6f98', '#9db9d4', '#e4edf3'] };
function smoke(c, x, top, t, seed) { const q = M.rng(seed); for (let i = 0; i < 11; i++) { const ph = (t * .32 + i / 11 + q() * .05) % 1, yy = top - ph * 430, xx = x + ph * 190 + Math.sin(ph * 6 + i) * 18, r = 26 + ph * 82; c.fillStyle = `rgba(${90 + ph * 120},${85 + ph * 110},${90 + ph * 105},${(1 - ph) * .42})`; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill(); } }
function brickWall(c, x, y, w, h, col = BRICK) { c.fillStyle = col; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(40,14,8,.45)'; c.lineWidth = 2; for (let r = 0, yy = y; yy < y + h; r++, yy += 14) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); for (let xx = x + (r % 2 ? 0 : 15); xx < x + w; xx += 30) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, Math.min(y + h, yy + 14)); c.stroke(); } } }
function kiln(c, x, base, r) { c.save(); c.beginPath(); c.moveTo(x - r, base); c.lineTo(x - r, base - r * .45); c.quadraticCurveTo(x - r, base - r * 1.45, x, base - r * 1.45); c.quadraticCurveTo(x + r, base - r * 1.45, x + r, base - r * .45); c.lineTo(x + r, base); c.closePath(); c.clip(); brickWall(c, x - r, base - r * 1.5, r * 2, r * 1.5, '#a4432c'); c.restore();
  c.fillStyle = '#1b0f0b'; c.beginPath(); c.moveTo(x - 20, base); c.lineTo(x - 20, base - 40); c.arc(x, base - 40, 20, Math.PI, 0); c.lineTo(x + 20, base); c.fill(); c.fillStyle = 'rgba(255,140,40,.55)'; c.beginPath(); c.arc(x, base - 22, 12, 0, 7); c.fill(); }
function chimney(c, x, base, top, w) { brickWall(c, x - w / 2, top, w, base - top, '#9c3d27'); c.fillStyle = '#5a2216'; c.fillRect(x - w / 2 - 6, top - 6, w + 12, 16); }
function house(c, x, base, w, h, col, roof) { c.fillStyle = col; c.fillRect(x, base - h, w, h); c.fillStyle = roof; c.beginPath(); c.moveTo(x - 8, base - h); c.lineTo(x + w / 2, base - h - w * .42); c.lineTo(x + w + 8, base - h); c.fill(); c.fillStyle = '#ffe2a0'; c.fillRect(x + w * .2, base - h * .7, w * .2, h * .3); c.fillStyle = '#3a2a22'; c.fillRect(x + w * .58, base - h * .55, w * .2, h * .55); }
function church(c, x, base) { house(c, x, base, 70, 56, '#f2ede2', '#6b4d3a'); c.fillStyle = '#f2ede2'; c.fillRect(x + 22, base - 120, 26, 70); c.fillStyle = '#6b4d3a'; c.beginPath(); c.moveTo(x + 18, base - 120); c.lineTo(x + 35, base - 160); c.lineTo(x + 52, base - 120); c.fill(); c.strokeStyle = '#3a2a22'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 35, base - 160); c.lineTo(x + 35, base - 182); c.moveTo(x + 27, base - 173); c.lineTo(x + 43, base - 173); c.stroke(); }
function rails(c, era) { c.fillStyle = era === 'old' ? '#5b4630' : '#6d6258'; c.fillRect(-20, 1318, W + 40, 34); for (let x = -20; x < W + 20; x += 46) { c.fillStyle = era === 'old' ? '#3d2c1c' : '#4b4038'; c.fillRect(x, 1312, 22, 44); } c.fillStyle = '#c9c2b6'; c.fillRect(-20, 1316, W + 40, 6); c.fillRect(-20, 1342, W + 40, 6); }
function train(c, x, t) { // generic steam locomotive + flatcars of bricks, side view (no real railway livery)
  c.save(); c.translate(x, 1316);
  [[300, 0], [520, 0]].forEach(([dx]) => { c.fillStyle = '#2b2b2b'; c.fillRect(dx, -46, 200, 22); brickWall(c, dx + 12, -100, 176, 54, BRICK); [dx + 40, dx + 160].forEach(wx => { c.fillStyle = '#111'; c.beginPath(); c.arc(wx, -14, 16, 0, 7); c.fill(); }); });
  c.fillStyle = '#1c1f26'; M.rr(c, 0, -120, 200, 78, 30); c.fill(); c.fillRect(170, -170, 110, 128); c.fillStyle = '#ffd27a'; c.fillRect(196, -152, 40, 34); c.fillStyle = '#1c1f26'; c.fillRect(30, -176, 34, 58); c.fillRect(24, -184, 46, 14);
  c.fillStyle = GOLD; c.fillRect(0, -86, 200, 6); [44, 104, 164, 228].forEach((wx, i) => { c.fillStyle = '#111'; c.beginPath(); c.arc(wx, -20, i === 3 ? 20 : 26, 0, 7); c.fill(); c.strokeStyle = '#8a8a8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(wx, -20); c.lineTo(wx + 20 * Math.cos(-x / 26 + i), -20 + 20 * Math.sin(-x / 26 + i)); c.stroke(); });
  c.restore(); smoke(c, x + 47, 1316 - 190, t * 1.4, 77); }
function stacks(c, k) { // pallets of bricks building up in the yard (S2)
  const P0 = [[150, 1290], [330, 1290], [510, 1290], [690, 1290], [870, 1290]]; P0.forEach(([x, b], i) => { const kk = clamp(k * 1.6 - i * .14); const rows = Math.floor(kk * 7); for (let r = 0; r < rows; r++) brickWall(c, x - 70, b - (r + 1) * 22, 140, 22, r % 2 ? BRICK : BRICK2); if (rows) { c.strokeStyle = 'rgba(242,182,50,.0)'; } }); }
function plate(c, t, era, o = {}) {
  const z = o.zoom || 1; c.save(); c.translate(540, 1150); c.scale(z, z); c.translate(-540, -1150);
  const s = c.createLinearGradient(0, 0, 0, HZ); SKY[era].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-300, -300, W + 600, HZ + 310);
  // far mountains (west) + clouds
  const q = M.rng(3); c.fillStyle = era === 'old' ? '#8a7aa0' : '#8ea2bd'; c.beginPath(); c.moveTo(-300, HZ); for (let x = -300; x <= W + 300; x += 50) c.lineTo(x, HZ - 70 - q() * 90 - (x < 300 ? 60 : 0)); c.lineTo(W + 300, HZ); c.fill();
  if (era === 'now') { c.fillStyle = '#f4f7fa'; const q2 = M.rng(3); c.beginPath(); for (let x = -300; x <= W + 300; x += 50) { const y = HZ - 70 - q2() * 90 - (x < 300 ? 60 : 0); c.moveTo(x - 14, y + 18); c.lineTo(x, y); c.lineTo(x + 14, y + 18); } c.fill(); }
  // bench / hill behind (the village sits on it)
  c.fillStyle = era === 'old' ? '#8f7444' : '#dfe6ea'; c.beginPath(); c.moveTo(380, HZ + 10); c.quadraticCurveTo(520, HZ - 150, 640, HZ - 140); c.lineTo(W + 300, HZ - 150); c.lineTo(W + 300, HZ + 10); c.fill();
  // Bow River on the left
  c.fillStyle = era === 'old' ? '#6f97b6' : '#9fc0d6'; c.beginPath(); c.moveTo(-300, HZ + 8); c.lineTo(520, HZ + 14); c.quadraticCurveTo(380, HZ + 60, -300, HZ + 150); c.fill();
  // ground
  const g = c.createLinearGradient(0, HZ, 0, H); (era === 'old' ? ['#a88a52', '#6e5733'] : ['#eef3f6', '#c9d5dc']).forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.beginPath(); c.moveTo(-300, HZ + 150); c.quadraticCurveTo(380, HZ + 60, 520, HZ + 14); c.lineTo(W + 300, HZ + 10); c.lineTo(W + 300, H); c.lineTo(-300, H); c.fill();
  if (era === 'old') {
    if (o.village) village(c, o.village, t);
    chimney(c, 170, 1215, 760, 50); chimney(c, 300, 1215, 805, 42); smoke(c, 170, 760, t, 1); smoke(c, 300, 805, t + .5, 2);
    c.fillStyle = '#5d4630'; c.fillRect(90, 1120, 400, 95); c.fillStyle = '#3e2d1f'; c.beginPath(); c.moveTo(80, 1120); c.lineTo(290, 1078); c.lineTo(500, 1120); c.fill(); for (let x = 110; x < 480; x += 56) { c.fillStyle = 'rgba(255,170,80,.55)'; c.fillRect(x, 1150, 30, 26); }
    kiln(c, 590, 1215, 74); kiln(c, 760, 1215, 74); kiln(c, 925, 1215, 70);
    if (o.stacks) stacks(c, o.stacks);
  } else today(c, t, o);
  rails(c, era);
  if (o.train != null) train(c, o.train, t);
  if (o.draw) o.draw();
  c.restore();
}
function village(c, k, t) { // houses, post office, church on the bench (C2, C3); cumulative pop-in
  const B = [[560, 'h', '#d9c7a4', '#5a3d2c'], [660, 'po', '#c8b38a', '#3e4f6b'], [770, 'h', '#e2d2b0', '#6b4d3a'], [860, 'ch'], [960, 'h', '#cdb994', '#5a3d2c']];
  B.forEach(([x, kind, col, roof], i) => { const kk = M.ease.outBack(clamp(k * 1.6 - i * .16)); if (kk <= .02) return; const base = HZ - 138; c.save(); c.translate(x, base); c.scale(kk, kk); c.translate(-x, -base);
    if (kind === 'ch') church(c, x - 35, base); else if (kind === 'po') { house(c, x - 45, base, 90, 60, col, roof); c.fillStyle = '#fff'; c.fillRect(x - 32, base - 58, 64, 14); c.fillStyle = '#3e4f6b'; c.font = M.font(11, 800); c.textAlign = 'center'; c.fillText('POST', x, base - 47); } else house(c, x - 32, base, 64, 46, col, roof); c.restore(); });
}
function tree(c, x, y, s, kind) { if (kind) { c.fillStyle = '#2f4a3a'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - (46 - i * 9) * s, y - i * 34 * s); c.lineTo(x, y - (i * 34 + 62) * s); c.lineTo(x + (46 - i * 9) * s, y - i * 34 * s); c.fill(); } c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x - (26 - i * 6) * s, y - (i * 34 + 22) * s); c.lineTo(x, y - (i * 34 + 62) * s); c.lineTo(x + (12 - i * 3) * s, y - (i * 34 + 30) * s); c.fill(); } }
  else { c.strokeStyle = '#6a5a4c'; c.lineWidth = 9 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 150 * s); c.stroke(); c.lineWidth = 4 * s; for (let i = 0; i < 5; i++) { const yy = y - (60 + i * 20) * s, d = (i % 2 ? 1 : -1) * (40 + i * 6) * s; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + d, yy - 40 * s); c.stroke(); } } }
function today(c, t, o) { // same camera, today's winter park: trees, path, the rail line, a small pile of old bricks (C7)
  const q = M.rng(11); for (let i = 0; i < 9; i++) tree(c, 600 + i * 55, HZ - 138, .55 + q() * .2, i % 3 === 0);
  c.strokeStyle = '#b8c4cc'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 1290); c.bezierCurveTo(260, 1180, 520, 1150, 980, 1080); c.stroke(); c.strokeStyle = '#d8e0e6'; c.lineWidth = 24; c.stroke();
  [[120, 1235, 1.05, 0], [330, 1150, .9, 1], [880, 1210, 1.1, 1], [990, 1150, .8, 0], [470, 1060, .7, 0]].forEach(([x, y, s, k]) => tree(c, x, y, s, k));
  // the brick pile
  const bx = 700, by = 1228; c.fillStyle = 'rgba(60,70,80,.25)'; c.beginPath(); c.ellipse(bx, by + 6, 170, 24, 0, 0, 7); c.fill();
  const r = M.rng(21); for (let i = 0; i < 26; i++) { const row = Math.floor(i / 7), x = bx - 140 + (i % 7) * 42 + row * 20 + r() * 10, y = by - row * 22 - r() * 5; c.save(); c.translate(x, y); c.rotate((r() - .5) * .5); c.fillStyle = i % 3 ? '#9b4a36' : '#7f3a29'; c.fillRect(-21, -11, 42, 21); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(bx - 40, by - 70, 84, 13, 0, 0, 7); c.fill();
  if (o.ring) { const k = o.ring; c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.shadowColor = 'rgba(242,182,50,.9)'; c.shadowBlur = 20; c.globalAlpha = clamp(k * 2); c.beginPath(); c.ellipse(bx, by - 34, 200 + 10 * Math.sin(t * 5), 92 + 6 * Math.sin(t * 5), 0, 0, 7 * clamp(k * 1.4)); c.stroke(); c.restore(); }
}
const trainX = (t, t0, t1) => M.lerp(1250, 560, M.ease.outCubic(clamp((t - t0) / (t1 - t0))));

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1, C4): frame 0, the map already diving onto Edworthy Park; park outline glows; Brickburn pin drops; hook on screen from frame 0
  { dur: SPLIT, draw: (c, t) => {
      if (THUMB) { plate(c, 2, 'old', { village: 1, zoom: 1.04 }); return; }
      CAM = camLerp(CAMS.start, CAMS.site, M.seg(t, -.25, SPLIT, 'outCubic'));
      baseMap(c, t, M.seg(t, 0, .6));
      brickPin(c, t, M.seg(t, .35, .85));
      dark(c, 130, 700, .74);
      M.kinetic(c, HOOK, t, CX, 220, { t0: -2, size: 124, maxW: 920, highlight: HL });
      M.chip(c, 'EDWORTHY PARK', CX, 700, { align: 'center', size: 60, bg: '#ffffff', color: '#0b1f3a' });
      mapCred(c);
  } },
  // S0b (C1): whip to the drawn brickworks: kilns, chimneys smoking, the rail line
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      plate(c, t, 'old', { zoom: M.lerp(1.0, 1.05, M.seg(t, 0, 2, 'linear')) });
      dark(c, 130, 700, .6);
      M.kinetic(c, HOOK, t + 5, CX, 220, { size: 124, maxW: 920, highlight: HL });
      plateCred(c);
  } },
  // S1 A VILLAGE (C2, C3): same plate; houses, post office, church pop in on the bench; a train stops at the siding
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      plate(c, t, 'old', { village: M.seg(t, sp * .3, sp * .75, 'linear'), train: trainX(t, sp * .55, sp * .95), zoom: 1.05 });
      dark(c, 130, 560, .7);
      stamp(c, [['BRICKBURN', 130, GOLD]], CX, 330, M.seg(t, sp * .18, sp * .18 + .3, 'outBack'));
      chipIn(c, 'POST OFFICE', t, sp * .45, 640, 742, { size: 50, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'CHURCH', t, sp * .6, 830, 650, { size: 50, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'RAIL STOP', t, sp * .82, 330, 1120, { size: 54, bg: GOLD, color: '#06101f' });
      plateCred(c);
  } },
  // S2 HOW MUCH (C5): yard close-up, pallets of bricks stack up, counter slams to the audited value
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech, e = sc[2].sceneDur;
      plate(c, t, 'old', { village: 1, stacks: M.seg(t, .1, sp * .95, 'linear'), zoom: M.lerp(1.12, 1.18, M.seg(t, 0, e, 'linear')) });
      dark(c, 130, 720, .78);
      chipIn(c, 'AT ITS PEAK · ABOUT', t, .05, CX, 220, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.counter(c, 80000, M.seg(t, .2, sp * .8), CX, 330, { size: 200, slam: true, color: '#fff', accent: GOLD });
      M.text(c, 'BRICKS A DAY', CX, 565, { size: 96, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, .3, .6) });
      plateCred(c);
  } },
  // S3 WHAT CHANGED + WHAT REMAINS (C6, C7, C8): wipe from the brickworks to today's park on the same camera; brick pile circled
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech, e = sc[3].sceneDur, wx = M.lerp(-40, W + 60, M.seg(t, .15, .95, 'inOutCubic'));
      plate(c, t, 'now', { ring: M.seg(t, sp * .55, sp * .85), zoom: M.lerp(1.0, 1.05, M.seg(t, 0, e, 'linear')) });
      if (wx < W) { c.save(); c.beginPath(); c.rect(wx, 0, W - wx, H); c.clip(); plate(c, t, 'old', { village: 1 }); c.restore(); c.fillStyle = GOLD; c.fillRect(wx - 5, 0, 10, H); }
      dark(c, 130, 720, .66);
      chipIn(c, 'CLOSED IN THE GREAT DEPRESSION', t, .1, CX, 225, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['BRICK PILES', 104, '#fff'], ['STILL HERE', 120, GOLD]], CX, 470, M.seg(t, sp * .55, sp * .55 + .3, 'outBack'));
      chipIn(c, 'CITY BOUGHT IT IN 1962', t, sp * .82, CX, 700, { size: 50, bg: '#0b1f3a', color: '#fff' });
      plateCred(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, 'now', { ring: 1, zoom: 1.05 });
      c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['know', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .5, sfx: 'pop', gain: -11 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + p(1) * .18, sfx: 'stamp', gain: -8 }, { t: s(1) + p(1) * .35, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .48, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .62, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .58, sfx: 'whoosh', gain: -14 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .2, sfx: 'ticks', dur: p(2) * .6, gain: -15 }, { t: s(2) + p(2) * .8, sfx: 'impact', gain: -6 },
  { t: s(3) + .1, sfx: 'whoosh', gain: -11 }, { t: s(3) + .1, sfx: 'pop', gain: -10 }, { t: s(3) + p(3) * .55, sfx: 'stamp', gain: -8 }, { t: s(3) + p(3) * .82, sfx: 'pop', gain: -11 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
