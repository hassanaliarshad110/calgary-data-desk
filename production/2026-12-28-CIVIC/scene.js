/* 2026-12-28 CIVIC · "Why did Calgary's ski hill open so late?" (WinSport, Canada Olympic Park) · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real map dive, dated evidence chips, underground pipe cutaway, gauge);
 * borrows a Storyteller drawn hill plate (day / night continuity) and a Data Explainer counter slam.
 * Motif: the hill. Day = open now; night + snow gun = how the snow was made; the old concrete pipe = why.
 * Facts: claims C1-C14 of packages/2026-12-28-CIVIC-winsport-late-opening.md (audit round 2 APPROVED).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DUR = (P.dur ? String(P.dur).split(',').map(Number) : null) || [3.2, 4.2, 4.3, 4.9, 4.6, 4.6, 6.4, 4.8];
const TEXT = [
  "Calgary's ski hill is finally open. Why did it take so long?",
  'On Boxing Day, WinSport opened its main hill to all skiers and snowboarders.',
  'The delay came from outdoor water restrictions, and mild fall temperatures.',
  'While the City repaired the Bearspaw South feeder main, no outdoor water use was allowed.',
  'So the City let WinSport use up to three million litres a night to make snow.',
  'WinSport said it would be held to about forty per cent of its full snowmaking capacity.',
  'Next, snowmaking shifts to the full terrain park and the tube park. WinSport says their opening dates are still uncertain.',
  'Will you hit the hill this season? Yes or no? Drop your thoughts below.',
];
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: P.gap ? Number(P.gap) : .22, tail: P.tail ? Number(P.tail) : 1.1 });
const sc = S.scenes, D = i => sc[i].sceneDur;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', NAVY = '#0b1f3a', RED = '#e5484d';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const HER = 'Source: Calgary Herald, Dec 27, 2026', TWN = 'Source: The Weather Network, Nov 25, 2026', WSR = 'Source: WinSport hill report, Dec 26, 2026';
const L = (a, b, t) => M.seg(t, a, b, 'linear'), clamp = v => Math.max(0, Math.min(1, v));
const band = (c, y0, y1, a = .66) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s) => M.source(c, s, 60, 1478, { size: 22 });
const illus = (c, s = 'illustration') => M.source(c, s, 60, 1452, { size: 22 });
const chipIn = (c, s, t, t0, x, y, o = {}) => { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); };

// ---------- the hill plate (day or night), full bleed ----------
const ridge = x => 760 + x * .34 + 26 * Math.sin(x / 170);           // hill top line, rising to the LEFT is lower... slope down to the right
const slopeY = (x, d) => ridge(x) + d;                                // d = depth below the ridge
const HR = M.rng(12), TREES = Array.from({ length: 34 }, () => ({ x: HR() * 1300 - 110, d: 120 + HR() * 900, s: .6 + HR() * .7 }));
const SKIERS = Array.from({ length: 7 }, (_, i) => ({ ph: i / 7, lane: 140 + i * 115, col: ['#e5484d', '#2f6fd6', '#f2b632', '#1d9e75', '#ffffff', '#9b5de5', '#ff7f50'][i] }));
function tower(c, x, base, h) { c.fillStyle = '#1b2a44'; c.beginPath(); c.moveTo(x - 20, base); c.lineTo(x - 10, base - h); c.lineTo(x + 10, base - h); c.lineTo(x + 20, base); c.closePath(); c.fill(); c.fillRect(x - 30, base - h - 24, 60, 28);
  c.beginPath(); c.moveTo(x - 16, base - h); c.quadraticCurveTo(x + 140, base - h * .35, x + 280, base - 30); c.lineTo(x + 300, base - 16); c.quadraticCurveTo(x + 130, base - h * .2, x + 2, base - h + 30); c.closePath(); c.fill(); }
function hill(c, t, o = {}) {
  const night = !!o.night, bare = o.bare || 0, z = o.zoom || 1, fx = o.fx || 540, fy = o.fy || 1000;
  c.save(); c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
  const sky = c.createLinearGradient(0, -300, 0, 1100);
  if (night) { sky.addColorStop(0, '#040a18'); sky.addColorStop(1, '#16294a'); } else if (o.warm) { sky.addColorStop(0, '#3d6aa8'); sky.addColorStop(1, '#f3c48a'); } else { sky.addColorStop(0, '#2f6fb8'); sky.addColorStop(1, '#bfe0f7'); }
  c.fillStyle = sky; c.fillRect(-300, -400, W + 600, 1700);
  if (night) { const q = M.rng(3); for (let i = 0; i < 80; i++) { c.globalAlpha = .4 + .5 * q(); c.fillStyle = '#fff'; c.beginPath(); c.arc(q() * W, q() * 700 - 200, 1.5 + 2 * q(), 0, 7); c.fill(); } c.globalAlpha = 1; }
  // far mountains (west of the city)
  c.fillStyle = night ? '#24375a' : '#8fa6c4'; c.beginPath(); c.moveTo(-300, 760); [[-120, 600], [60, 680], [230, 560], [410, 660], [600, 540], [800, 640], [980, 560], [1200, 660], [1380, 620]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1380, 1100); c.lineTo(-300, 1100); c.closePath(); c.fill();
  c.fillStyle = night ? '#3a4f73' : '#eef3f8'; [[230, 560], [600, 540], [980, 560]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 50, y + 46); c.lineTo(x + 50, y + 46); c.closePath(); c.fill(); });
  // the hill: snow, or brown bare slope blended in
  const snowC = night ? [ '#9fb2cc', '#6f86a8' ] : [ '#ffffff', '#dfe9f3' ], bareC = ['#a08a5e', '#6e5a3a'];
  const g = c.createLinearGradient(0, 700, 0, H + 200); g.addColorStop(0, M.blendCss ? snowC[0] : snowC[0]); g.addColorStop(1, snowC[1]);
  c.fillStyle = g; c.beginPath(); c.moveTo(-300, slopeY(-300, 0)); for (let x = -300; x <= 1400; x += 25) c.lineTo(x, slopeY(x, 0)); c.lineTo(1400, H + 300); c.lineTo(-300, H + 300); c.closePath(); c.fill();
  if (bare > 0) { c.save(); c.globalAlpha = bare; const b = c.createLinearGradient(0, 700, 0, H); b.addColorStop(0, bareC[0]); b.addColorStop(1, bareC[1]); c.fillStyle = b; c.fill(); const q = M.rng(8); for (let i = 0; i < 90; i++) { const x = q() * 1300 - 100, y = slopeY(x, 40 + q() * 1100); c.fillStyle = q() > .5 ? 'rgba(80,64,40,.6)' : 'rgba(190,170,120,.5)'; c.beginPath(); c.ellipse(x, y, 30 + 60 * q(), 6 + 8 * q(), .33, 0, 7); c.fill(); } c.restore(); }
  // ski-jump towers at the top (Canada Olympic Park landmark), drawn
  tower(c, 90, slopeY(90, 10), 300); tower(c, 230, slopeY(230, 10), 230);
  // groomed runs (only with snow)
  if (bare < .5) { c.strokeStyle = night ? 'rgba(200,215,235,.35)' : 'rgba(170,195,220,.55)'; c.lineWidth = 3; for (let k = 0; k < 9; k++) { c.beginPath(); for (let x = 300; x <= 1300; x += 40) { const y = slopeY(x, 90 + k * 95); x === 300 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); } }
  // trees
  TREES.forEach(tr => { const y = slopeY(tr.x, tr.d), s = tr.s * 58; c.fillStyle = night ? '#0f2a24' : '#1f4d3a'; c.beginPath(); c.moveTo(tr.x, y - s * 2.2); c.lineTo(tr.x - s * .7, y); c.lineTo(tr.x + s * .7, y); c.closePath(); c.fill(); if (bare < .5) { c.fillStyle = night ? 'rgba(190,205,225,.6)' : 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(tr.x, y - s * 2.2); c.lineTo(tr.x - s * .3, y - s * 1.3); c.lineTo(tr.x + s * .3, y - s * 1.3); c.closePath(); c.fill(); } });
  // chairlift: cable from bottom right to top left with moving chairs
  if (o.lift !== false) { const a = [1180, slopeY(1180, 520)], b = [380, slopeY(380, 60) - 30]; c.strokeStyle = '#1b2a44'; c.lineWidth = 4; c.beginPath(); c.moveTo(a[0], a[1] - 90); c.lineTo(b[0], b[1] - 90); c.stroke();
    [0.15, .5, .85].forEach(u => { const x = M.lerp(a[0], b[0], u), y = M.lerp(a[1], b[1], u); c.fillStyle = '#1b2a44'; c.fillRect(x - 7, y - 90, 14, 160); });
    for (let i = 0; i < 9; i++) { const u = ((i / 9) + t * .05 * (o.liftSpeed ?? 1)) % 1, x = M.lerp(a[0], b[0], u), y = M.lerp(a[1], b[1], u) - 90; c.strokeStyle = '#1b2a44'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 44); c.stroke(); c.fillStyle = '#e5484d'; M.rr(c, x - 22, y + 40, 44, 22, 6); c.fill(); } }
  // skiers carving down (only when open)
  if (o.skiers) SKIERS.forEach((s, i) => { const u = (s.ph + t * .16) % 1, x = 330 + u * 900 + 70 * Math.sin(u * 18 + i), y = slopeY(x, s.lane + u * 260); c.save(); c.translate(x, y); c.rotate(.33);
    c.fillStyle = '#1b2a44'; c.fillRect(-34, 2, 68, 6); c.fillStyle = s.col; M.rr(c, -12, -46, 24, 40, 8); c.fill(); c.fillStyle = '#f2d3b5'; c.beginPath(); c.arc(0, -58, 11, 0, 7); c.fill(); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); for (let k = 1; k < 8; k++) { const uu = Math.max(0, u - k * .012), xx = 330 + uu * 900 + 70 * Math.sin(uu * 18 + i), yy = slopeY(xx, s.lane + uu * 260); k === 1 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); });
  c.restore();
  // falling snow (screen space)
  if (o.snow) { for (let i = 0; i < 90; i++) { const x = (i * 157 + 30 * Math.sin(t + i)) % W, y = ((i * 263) + t * (120 + (i % 5) * 40)) % H; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x, y, 2 + (i % 4), 0, 7); c.fill(); } }
}
// snow gun on a tripod with a plume of snow. on 0..1
function snowGun(c, x, y, s, t, on, aim = -.5) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#2a3646'; c.lineWidth = 10; [[-60, 120], [60, 120], [0, 130]].forEach(([dx, dy]) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(dx, dy); c.stroke(); });
  c.rotate(aim); c.fillStyle = '#d8dde4'; M.rr(c, -50, -46, 150, 92, 40); c.fill(); c.fillStyle = '#e5a21f'; M.rr(c, -50, -46, 34, 92, 14); c.fill(); c.fillStyle = '#3b4656'; c.beginPath(); c.arc(100, 0, 30, 0, 7); c.fill();
  if (on > 0) { const q = M.rng(19); for (let i = 0; i < 140; i++) { const u = (q() + t * (.7 + .5 * q())) % 1, d = 120 + u * 900 * on, spread = (q() - .5) * (60 + u * 420); c.globalAlpha = (1 - u) * .9 * on; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(d, spread + u * u * 260, 3 + 7 * q() * u, 0, 7); c.fill(); }
    const gl = c.createRadialGradient(400, 60, 0, 400, 60, 520); gl.addColorStop(0, `rgba(220,235,255,${.35 * on})`); gl.addColorStop(1, 'rgba(220,235,255,0)'); c.globalAlpha = 1; c.fillStyle = gl; c.fillRect(100, -500, 900, 1000); }
  c.restore();
}

// ---------- real map (metres east/north from downtown), north up ----------
const G = window.GEO || { boundary: [], rivers: [], parks: [], communities: { items: [] } };
const BOW = ((G.rivers || []).find(r => r.name === 'Bow River') || { lines: [] }).lines;
const ELB = ((G.rivers || []).find(r => r.name === 'Elbow River') || { lines: [] }).lines;
const COP = ((G.parks || []).find(p => p.name === 'Canada Olympic Park') || { polys: [] }).polys;
const COMM = ((G.communities || {}).items || []), OUTER = (G.boundary || []).map(p => p[0]);
let CAM = { x: -3000, y: 500, z: .02 };
const PJ = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 980];
const camLerp = (a, b, k) => ({ x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) });
const CAMS = { city: { x: -3000, y: 1500, z: .02 }, cop: { x: -10500, y: 4300, z: .13 } };
const path = (c, p, close) => { p.forEach((q, i) => { const [x, y] = PJ(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); };
const line = (c, p, col, w) => { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
function baseMap(c, t, ck) {
  c.fillStyle = '#1a2f4d'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = '#e8edf2'; c.fill(); c.lineWidth = 5; c.strokeStyle = NAVY; c.stroke(); });
  COMM.forEach(cm => (cm.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.lineWidth = 1.5; c.strokeStyle = 'rgba(11,31,58,.22)'; c.stroke(); }));
  const rw = Math.max(6, Math.min(36, CAM.z * 240)); BOW.forEach(l => line(c, l, 'rgba(61,120,173,.95)', rw)); ELB.forEach(l => line(c, l, 'rgba(61,120,173,.95)', rw * .8));
  COP.forEach(poly => { c.save(); c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = `rgba(255,255,255,${.6 + .4 * ck})`; c.fill('evenodd'); c.lineWidth = 6 + 4 * ck; c.strokeStyle = ck > 0 ? GOLD : '#6c8fb3'; c.shadowColor = GOLD; c.shadowBlur = 24 * ck; c.stroke(); c.restore(); });
}
const lbl = (c, p, s, o = {}) => { const [x, y] = PJ(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: '#06101f' }); };
const north = c => { c.save(); c.translate(985, 900); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -40); c.lineTo(18, 12); c.lineTo(0, 2); c.lineTo(-18, 12); c.closePath(); c.fill(); c.restore(); M.text(c, 'N', 985, 918, { size: 36, weight: 800, align: 'center' }); };

// ---------- pipe cutaway (continuity with the Dec 18/21 feeder-main videos) ----------
const soil = (c, ox = 0) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2119'); g.addColorStop(.35, '#4a3828'); g.addColorStop(1, '#2c2118'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(41); for (let i = 0; i < 90; i++) { const bx = r() * 1400, y = r() * H, s = 5 + 20 * r(), x = ((bx - ox) % 1400 + 1400) % 1400 - 150; c.globalAlpha = .35 + .3 * r(); c.fillStyle = r() > .5 ? '#8d7559' : '#2b2015'; c.beginPath(); c.ellipse(x, y, s, s * .68, r() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; };
const pipe = (c, cy, r, ox = 0) => { const g = c.createLinearGradient(0, cy - r, 0, cy + r); [[0, '#4d4840'], [.22, '#a39a8a'], [.45, '#8a8173'], [.8, '#544d43'], [1, '#2f2a24']].forEach(([k, v]) => g.addColorStop(k, v));
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = g; c.fillRect(-80, cy - r, W + 160, 2 * r); c.restore();
  for (let k = Math.floor((ox - 600) / 400); k * 400 - ox < W + 600; k++) { const x = k * 400 - ox; c.fillStyle = 'rgba(30,26,20,.7)'; c.fillRect(x, cy - r, 12, 2 * r); c.fillStyle = 'rgba(220,210,190,.18)'; c.fillRect(x + 12, cy - r, 26, 2 * r); } };
// a tap with a red "no" sign
function noTap(c, x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(1, k), s * Math.min(1, k)); c.globalAlpha = Math.min(1, k * 1.5);
  c.fillStyle = 'rgba(7,13,24,.85)'; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill();
  c.fillStyle = '#c9d3dc'; M.rr(c, -90, -40, 120, 46, 14); c.fill(); M.rr(c, 10, -40, 46, 110, 14); c.fill(); M.rr(c, -50, -78, 46, 44, 10); c.fill(); c.fillRect(-78, -92, 100, 18);
  c.fillStyle = BLUE; c.beginPath(); c.moveTo(33, 86); c.quadraticCurveTo(52, 118, 33, 128); c.quadraticCurveTo(14, 118, 33, 86); c.fill();
  c.strokeStyle = RED; c.lineWidth = 22; c.beginPath(); c.arc(0, 0, 140, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-99, -99); c.lineTo(99, 99); c.stroke(); c.restore(); }
function thermo(c, x, y, s, k, t) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * Math.min(1, k), s * Math.min(1, k)); c.globalAlpha = Math.min(1, k * 1.5);
  c.fillStyle = 'rgba(7,13,24,.85)'; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill();
  c.fillStyle = '#eef3f8'; M.rr(c, -22, -110, 44, 170, 22); c.fill(); c.beginPath(); c.arc(0, 80, 40, 0, 7); c.fill();
  const lev = M.lerp(40, -60, clamp(k)); c.fillStyle = '#ff8a3d'; c.fillRect(-12, lev, 24, 80 - lev); c.beginPath(); c.arc(0, 80, 30, 0, 7); c.fill();
  c.strokeStyle = BLUE; c.lineWidth = 6; c.beginPath(); c.moveTo(28, 10); c.lineTo(62, 10); c.stroke(); M.text(c, '0°', 70, -8, { size: 36, weight: 800, color: BLUE, shadow: false });
  c.restore(); }
// gauge 0..100 with a needle to v (exact audited value: 40)
function gauge(c, x, y, r, v, p) { const a0 = Math.PI, a1 = 2 * Math.PI, av = a0 + (a1 - a0) * (v / 100) * clamp(p);
  c.save(); c.lineCap = 'round'; c.lineWidth = 58; c.strokeStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); c.strokeStyle = GOLD; c.beginPath(); c.arc(x, y, r, a0, Math.max(a0 + .001, av)); c.stroke();
  c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10; c.beginPath(); c.moveTo(x + Math.cos(a) * (r + 40), y + Math.sin(a) * (r + 40)); c.lineTo(x + Math.cos(a) * (r + 56), y + Math.sin(a) * (r + 56)); c.stroke(); }
  c.strokeStyle = '#fff'; c.lineWidth = 12; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(av) * (r - 40), y + Math.sin(av) * (r - 40)); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill();
  M.text(c, '0', x - r, y + 50, { size: 40, weight: 800, align: 'center', color: '#cfd8e3' }); M.text(c, 'FULL', x + r, y + 50, { size: 40, weight: 800, align: 'center', color: '#cfd8e3' }); c.restore(); }
// terrain park features + tube lanes drawn on the day hill (planned, shown faded)
function parkFeatures(c, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = .9 * k;
  [[420, 300], [620, 380], [820, 470]].forEach(([x, d], i) => { const y = slopeY(x, d); c.fillStyle = i % 2 ? '#e5484d' : '#2f6fd6'; c.save(); c.translate(x, y); c.rotate(.33); M.rr(c, -90, -16, 180, 22, 6); c.fill(); c.fillStyle = '#1b2a44'; c.fillRect(-70, 6, 8, 24); c.fillRect(62, 6, 8, 24); c.restore(); });
  [[540, 560], [760, 680]].forEach(([x, d]) => { const y = slopeY(x, d); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 90, y + 30); c.quadraticCurveTo(x, y - 70, x + 70, y - 10); c.lineTo(x + 70, y + 30); c.closePath(); c.fill(); c.strokeStyle = '#9fb4cc'; c.lineWidth = 4; c.stroke(); });
  for (let i = 0; i < 4; i++) { const x0 = 980 + i * 55; c.strokeStyle = 'rgba(47,111,214,.75)'; c.lineWidth = 34; c.beginPath(); c.moveTo(x0 - 420, slopeY(x0 - 420, 300 + i * 40)); c.lineTo(x0, slopeY(x0, 300 + i * 40 + 520)); c.stroke(); }
  c.restore(); }

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 = the open hill with skiers, fast push-in; FINALLY OPEN / WHY SO LATE? (C1, C2)
  { dur: D(0), trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const sh = 8 * (1 - L(0, .45, t)); c.save(); c.translate(sh * Math.sin(t * 90), sh * Math.cos(t * 77));
      hill(c, t, { zoom: 1.02 + .14 * M.seg(t, 0, D(0), 'outCubic'), fx: 620, fy: 1150, skiers: true, snow: true }); c.restore();
      band(c, 160, 800, .62);
      M.kinetic(c, 'FINALLY', t, CX, 220, { t0: -.3, size: 172, maxW: 960 });
      M.kinetic(c, 'OPEN', t, CX, 400, { t0: -.2, size: 172, maxW: 960 });
      M.kinetic(c, 'WHY SO LATE?', t, CX, 600, { t0: .35, size: 124, maxW: 960, color: GOLD });
      illus(c); } },
  // S1 WHERE + WHEN: real map dive onto Canada Olympic Park (C1, C10)
  { dur: D(1), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      CAM = camLerp(CAMS.city, CAMS.cop, M.seg(t, 0, 1.6, 'inOutCubic')); baseMap(c, t, M.seg(t, 1.2, 1.6));
      lbl(c, [-10400, 3550], 'CANADA OLYMPIC PARK', { size: 50, alpha: M.seg(t, 1.3, 1.6) });
      lbl(c, [-10400, 3550], 'WinSport', { size: 50, dy: 60, color: GOLD, alpha: M.seg(t, 1.3, 1.6) });
      band(c, 150, 820, .7);
      M.kinetic(c, 'MAIN HILL', t, CX, 220, { size: 140, every: .09, maxW: 960 });
      M.kinetic(c, 'OPEN', t, CX, 380, { size: 140, t0: .25, maxW: 960, color: GOLD });
      chipIn(c, 'SAT DEC 26 · BOXING DAY', t, .9, CX, 575, { size: 56, bg: GOLD, color: '#06101f' });
      M.text(c, 'to all skiers and snowboarders', CX, 680, { size: 62, weight: 800, align: 'center', alpha: M.seg(t, 1.5, 1.9) });
      north(c); M.source(c, MAPC, 60, 1452, { size: 20 }); src(c, HER); } },
  // S2 WHY: the bare hill, a dry snow gun; two reasons stamp in (C3)
  { dur: D(2), trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const d = D(2); hill(c, t, { warm: true, bare: 1, lift: true, liftSpeed: 0, zoom: 1.04 + .04 * L(0, d, t) });
      snowGun(c, 210, 1250, 1, t, 0, -.45);
      band(c, 150, 1330, .55);
      M.kinetic(c, 'WHY THE DELAY?', t, CX, 240, { size: 128, every: .08, maxW: 960 });
      noTap(c, 240, 690, 1, M.seg(t, .5, .9, 'outBack')); M.text(c, 'OUTDOOR WATER', 690, 630, { size: 70, weight: 900, align: 'center', alpha: M.seg(t, .6, .9) }); M.text(c, 'RESTRICTIONS', 690, 710, { size: 70, weight: 900, align: 'center', color: BLUE, alpha: M.seg(t, .6, .9) });
      thermo(c, 240, 1060, 1, M.seg(t, d * .48, d * .48 + .4, 'outBack'), t); M.text(c, 'MILD FALL', 690, 1000, { size: 70, weight: 900, align: 'center', alpha: M.seg(t, d * .5, d * .5 + .3) }); M.text(c, 'TEMPERATURES', 690, 1080, { size: 70, weight: 900, align: 'center', color: '#ff8a3d', alpha: M.seg(t, d * .5, d * .5 + .3) });
      illus(c); src(c, HER); } },
  // S3 THE PIPE: underground cutaway of the old concrete feeder main, repair lamp; NO OUTDOOR WATER USE, dated (C4, C5)
  { dur: D(3), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(3), z = 1.02 + .07 * L(0, d, t); c.save(); c.translate(540, 1080); c.scale(z, z); c.translate(-540, -1080);
      soil(c, 30 * t); pipe(c, 1080, 210, 30 * t);
      const lx = M.lerp(150, 930, L(0, d, t)); c.globalCompositeOperation = 'lighter'; const lg = c.createRadialGradient(lx, 1040, 0, lx, 1040, 380); lg.addColorStop(0, 'rgba(255,214,140,.5)'); lg.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = lg; c.fillRect(0, 600, W, 900); c.globalCompositeOperation = 'source-over';
      c.restore(); band(c, 150, 820, .66);
      chipIn(c, 'NOV 2026', t, .1, CX, 230, { size: 54, bg: '#ffffff', color: NAVY });
      M.kinetic(c, 'NO OUTDOOR WATER USE', t, CX, 330, { size: 128, every: .08, maxW: 940, t0: .2, highlight: ['WATER'] });
      chipIn(c, 'BEARSPAW SOUTH FEEDER MAIN', t, d * .4, CX, 640, { size: 50, bg: GOLD, color: '#06101f' });
      chipIn(c, 'REPAIRS (NOV 2026)', t, d * .48, CX, 725, { size: 50, bg: GOLD, color: '#06101f' });
      illus(c); src(c, TWN); } },
  // S4 THE EXEMPTION: night hill, snow gun firing; counter to 3,000,000 L a night (C6)
  { dur: D(4), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(4); hill(c, t, { night: true, bare: .6 * (1 - L(0, d, t)), lift: false, zoom: 1.03 + .05 * L(0, d, t) });
      snowGun(c, 180, 1230, 1.15, t, M.seg(t, .3, 1.2), -.55);
      band(c, 150, 760, .7);
      chipIn(c, 'CITY EXEMPTION · NOV 2026', t, .1, CX, 230, { size: 52, bg: '#ffffff', color: NAVY });
      M.text(c, 'UP TO', CX, 330, { size: 70, weight: 800, align: 'center', alpha: M.seg(t, .4, .7) });
      M.counter(c, 3000000, M.seg(t, .5, d * .6, 'linear'), CX, 405, { size: 176, slam: true, color: '#ffffff' });
      M.text(c, 'LITRES A NIGHT', CX, 600, { size: 84, weight: 900, align: 'center', color: BLUE, alpha: M.seg(t, d * .55, d * .65) });
      illus(c); src(c, TWN); } },
  // S5 THE CAP: gauge lands on 40 (C7)
  { dur: D(5), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(5); hill(c, t + 4, { night: true, lift: false, zoom: 1.08 }); c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H);
      snowGun(c, 170, 1300, .8, t, .6, -.5);
      chipIn(c, 'WINSPORT SAID', t, .1, CX, 230, { size: 54, bg: '#ffffff', color: NAVY });
      M.text(c, 'ABOUT', CX, 330, { size: 70, weight: 800, align: 'center', alpha: M.seg(t, .3, .6) });
      M.counter(c, 40, M.seg(t, .4, d * .55, 'linear'), CX, 400, { size: 230, slam: true, suffix: '%', color: GOLD });
      M.text(c, 'OF FULL SNOWMAKING', CX, 650, { size: 74, weight: 900, align: 'center', alpha: M.seg(t, d * .4, d * .5) }); M.text(c, 'CAPACITY', CX, 735, { size: 74, weight: 900, align: 'center', alpha: M.seg(t, d * .4, d * .5) });
      gauge(c, CX, 1200, 260, 40, M.seg(t, .4, d * .55, 'outCubic'));
      illus(c); src(c, TWN); } },
  // S6 WHAT'S NEXT: day hill again, park features + tube lanes sketched in; dates uncertain (C8, C9)
  { dur: D(6), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(6); hill(c, t + 8, { skiers: true, zoom: 1.04 + .06 * L(0, d, t), fx: 700, fy: 1150 }); parkFeatures(c, t, M.seg(t, .6, 1.4));
      band(c, 150, 820, .66);
      M.kinetic(c, 'NEXT', t, CX, 240, { size: 140, maxW: 960 });
      M.text(c, 'FULL TERRAIN PARK', CX, 420, { size: 96, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .5, .8) });
      M.text(c, '+ TUBE PARK', CX, 525, { size: 96, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .8, 1.1) });
      chipIn(c, 'OPENING DATES: UNCERTAIN', t, d * .5, CX, 680, { size: 56, bg: '#ffffff', color: NAVY });
      illus(c); src(c, WSR); } },
  // S7 CLOSER
  { dur: D(7), draw: (c, t) => { hill(c, t + 12, { skiers: true, snow: true, zoom: 1.1 }); c.fillStyle = 'rgba(6,14,28,.66)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Will you hit the hill this season? Yes or no?', L(0, D(7), t), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t) => {
  const pill = (t - sc[4].sceneStart + 1.9) / 2;
  if (t > 3 && !(pill > 0 && pill < 1) && t < sc[7].sceneStart) M.header(c, window.LOGO, W, H);
  if (t < sc[7].sceneStart) M.caption(c, S.captionAt(t), W, H);
  c.save(); c.translate(0, -100); M.followPill(c, pill, W, H); c.restore();
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening; key text inside the centre 1080x1350)
if (P.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  hill(c, 1.5, { zoom: 1.14, fx: 620, fy: 1150, skiers: true, snow: true }); band(c, 330, 1000, .66);
  M.text(c, 'FINALLY', 540, 400, { size: 200, weight: 900, align: 'center' }); M.text(c, 'OPEN', 540, 600, { size: 200, weight: 900, align: 'center' });
  M.text(c, 'WHY SO LATE?', 540, 815, { size: 130, weight: 900, align: 'center', color: GOLD });
  M.rr(c, 300, 1450, 480, 110, 55); c.fillStyle = 'rgba(11,31,58,.94)'; c.fill(); if (window.LOGO) c.drawImage(window.LOGO, 335, 1468, 74, 74); M.text(c, 'Calgary Insight', 428, 1505, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart;
window.CUES = [
  { t: 0, sfx: 'thud', gain: -9 }, { t: 0, sfx: 'wind', dur: 2.4, gain: -22 }, { t: .35, sfx: 'whoosh', gain: -11 }, { t: .55, sfx: 'stamp', gain: -11 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, { t: s(1) + 1.2, sfx: 'ping', gain: -14 }, { t: s(1) + .9, sfx: 'pop', gain: -13 },
  { t: s(2) - .2, sfx: 'whoosh', gain: -13 }, { t: s(2) + .5, sfx: 'stamp', gain: -12 }, { t: s(2) + D(2) * .48, sfx: 'stamp', gain: -12 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -13 }, { t: s(3) + .1, sfx: 'thud', gain: -11 }, { t: s(3) + D(3) * .45, sfx: 'pop', gain: -13 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -14 }, { t: s(4) + .3, sfx: 'wind', dur: D(4) - .4, gain: -20 }, { t: s(4) + .5, sfx: 'ticks', dur: D(4) * .55, gain: -20 }, { t: s(4) + D(4) * .6, sfx: 'stamp', gain: -12 },
  { t: s(5) - .2, sfx: 'whoosh', gain: -13 }, { t: s(5) + .4, sfx: 'ticks', dur: D(5) * .5, gain: -20 }, { t: s(5) + D(5) * .55, sfx: 'stamp', gain: -12 },
  { t: s(6) - .1, sfx: 'whoosh', gain: -14 }, { t: s(6) + D(6) * .5, sfx: 'pop', gain: -13 },
  { t: s(7) - .1, sfx: 'whoosh', gain: -14 },
];
