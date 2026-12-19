/* 2026-12-19 PM fun fact: "Planes used to land where this Calgary campus stands."
 * Lead identity Data Explainer (kinetic hook, stamps, fast cuts) + Civic real map (runway layout traced from the RCAF aerodrome page /
 *   DND site plan on rcaf.info, laid over today's Lincoln Park; position approximate) + Storyteller drawn plates: ONE fixed camera on ONE
 *   runway through three eras (plane landing -> racing -> campus beside the racing). North always up on maps.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-19-PM-campus-was-an-airfield.md, C1-C6, M1, T1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.9, 5.0, 4.4, 3.9, 5.0];
const S = M.script([
  { text: 'Planes used to land where this Calgary campus stands.', dur: DURS[0] },
  { text: "Mount Royal University's campus was a wartime airfield, where the air force trained pilots.", dur: DURS[1] },
  { text: 'The airfield closed, and sports cars and motorcycles took over an old runway.', dur: DURS[2] },
  { text: 'Then the college moved in, and the racing carried on for years.', dur: DURS[3] },
  { text: 'Did you ever see the races there? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Mount Royal University · RCAF plans via rcaf.info';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, INK = '#07101e';
const HOOK = 'Planes landed where this campus stands', HL = ['planes', 'landed', 'campus'];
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

// ---------- real map (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const COMM = (G.communities || {}).items || [], LP = COMM.find(x => x.name === 'LINCOLN PARK');
let CAM = { x: -3900, y: -3800, z: .2 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1045];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -2600, y: -2600, z: .085 }, site: { x: -3880, y: -3800, z: .47 }, close: { x: -3840, y: -3800, z: .5 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = o.cap || 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; if (o.dash) c.setLineDash(o.dash); c.stroke(); c.setLineDash([]); }
// runway centre lines traced from the RCAF aerodrome manual page (px), scaled with the published runway lengths (about 3.02 m per px);
// the plan's east road = today's Crowchild Trail, its east-west road = today's 50 Avenue line. Position approximate.
const R = (px, py) => [-3215 + (px - 481) * 3.02, -3990 - (py - 1080) * 3.02];
const RWY = [ [R(138, 1178), R(138, 866)], [R(176, 1178), R(176, 858)], [R(172, 860), R(428, 990)], [R(138, 890), R(424, 1050)], [R(138, 1092), R(402, 940)], [R(138, 1138), R(432, 975)] ];
function runways(c, k, glow, only) {
  RWY.forEach((r, i) => { const kk = k === true ? 1 : clamp(k * 3 - Math.floor(i / 2)); if (kk <= 0) return; const b = [M.lerp(r[0][0], r[1][0], kk), M.lerp(r[0][1], r[1][1], kk)], w = Math.max(7, 34 * CAM.z);
    c.save(); if (glow) { c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 26; } line(c, [r[0], b], { color: '#5a3c00', w: w + 8, cap: 'butt' }); line(c, [r[0], b], { color: GOLD, w, cap: 'butt' }); c.restore();
    if (w > 14) line(c, [r[0], b], { color: 'rgba(7,16,30,.75)', w: 2.5, dash: [14, 12], cap: 'butt' }); });
}
function baseMap(c, t, o = {}) {
  c.fillStyle = '#b9c3b4'; c.fillRect(0, 0, W, H);
  COMM.forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = cm === LP ? '#f0e6c4' : '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.22)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); (Array.isArray(pl[0][0]) ? pl : [pl]).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); (Array.isArray(pl[0][0]) ? pl : [pl]).forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: '#3d78ad', w: Math.max(5, 45 * CAM.z) })));
  (G.roads || []).forEach(r => r.lines.forEach(l => { const big = /Crowchild|Glenmore/.test(r.name); line(c, l, { color: big ? '#ffffff' : 'rgba(255,255,255,.75)', w: Math.max(big ? 5 : 3, (big ? 34 : 18) * CAM.z) }); }));
  if (LP) LP.polys.forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.lineWidth = 7; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  if (o.rwy) runways(c, o.rwy, true);
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); c.save(); c.translate(x + (o.dx || 0), y + (o.dy || 0)); if (o.rot) c.rotate(o.rot); M.text(c, s, 0, 0, { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); c.restore(); }
function mapCred(c) { M.text(c, 'N ↑', 985, 830, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 96); M.source(c, 'Runway layout from RCAF plans · position approximate', 60, 1446, { size: 24 }); M.source(c, SRC, 60, 1474, { size: 21 }); M.source(c, MAPC, 60, 1500, { size: 21 }); }
function plateCred(c) { M.source(c, 'illustration', 60, 1448, { size: 24 }); M.source(c, SRC, 60, 1478, { size: 21 }); }
// top-down twin-engine trainer (generic drawn shape) for the map
function planeTop(c, x, y, s, rot, a = 1) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha = a;
  const body = (col, dx, dy) => { c.save(); c.translate(dx, dy); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 13, 92, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-140, 4); c.lineTo(-140, -14); c.lineTo(-12, -40); c.lineTo(12, -40); c.lineTo(140, -14); c.lineTo(140, 4); c.lineTo(12, 8); c.lineTo(-12, 8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-48, 88); c.lineTo(-48, 76); c.lineTo(0, 62); c.lineTo(48, 76); c.lineTo(48, 88); c.closePath(); c.fill(); [-52, 52].forEach(ex => { c.beginPath(); c.ellipse(ex, -28, 11, 34, 0, 0, 7); c.fill(); }); c.restore(); };
  body('rgba(7,16,30,.35)', 34, 46); body('#ffd23c', 0, 0); c.fillStyle = '#16365f'; c.beginPath(); c.ellipse(0, -52, 8, 20, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(7,16,30,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-12, -40); c.lineTo(-12, 8); c.moveTo(12, -40); c.lineTo(12, 8); c.stroke();
  [-52, 52].forEach(ex => { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(ex - 30, -62); c.lineTo(ex + 30, -62); c.stroke(); }); c.restore(); }

// ---------- drawn plates: ONE camera at the runway end, three eras ----------
const HZ = 880, VX = 560; // horizon and vanishing point
const onR = (u, d) => { const k = 1 / d; return [VX + u * 560 * k, HZ + 760 * k, k]; }; // u: -1..1 across the runway, d: distance (1 = near edge)
const SKIES = { dawn: ['#1c3a6b', '#e9a46a', '#ffdf9e'], noon: ['#2d77b8', '#8fc4e4', '#dcefF5'], eve: ['#1b2250', '#8a4f7d', '#f3a05c'] };
const GRASS = { dawn: ['#b89a55', '#6f6a35'], noon: ['#c9b463', '#8c8a3e'], eve: ['#8a6f45', '#453f2a'] };
function plate(c, t, era, o = {}) {
  const z = o.zoom || 1; c.save(); c.translate(VX, HZ); c.scale(z, z); c.translate(-VX, -HZ);
  const s = c.createLinearGradient(0, 0, 0, HZ); SKIES[era].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-300, -300, W + 600, HZ + 310);
  if (era !== 'noon') { const gl = c.createRadialGradient(VX + 170, HZ - 40, 10, VX + 170, HZ - 40, 620); gl.addColorStop(0, 'rgba(255,240,190,.85)'); gl.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = gl; c.fillRect(-300, 200, W + 600, HZ); }
  // clouds drift
  const r = M.rng(5); for (let i = 0; i < 7; i++) { const x = ((r() * 1500 + t * 14) % 1500) - 200, y = 380 + r() * 430, w = 130 + r() * 170; c.fillStyle = era === 'noon' ? 'rgba(255,255,255,.55)' : 'rgba(255,225,200,.28)'; c.beginPath(); c.ellipse(x, y, w, 17 + r() * 12, 0, 0, 7); c.fill(); }
  // mountains + foothills on the horizon
  const ridge = (seed, amp, base, col) => { const q = M.rng(seed); c.fillStyle = col; c.beginPath(); c.moveTo(-300, HZ + 5); for (let x = -300; x <= W + 300; x += 46) c.lineTo(x, HZ - base - q() * amp); c.lineTo(W + 300, HZ + 5); c.closePath(); c.fill(); };
  ridge(12, 88, 34, era === 'noon' ? '#8fa9c4' : era === 'dawn' ? '#7b7fa3' : '#4d3f6b'); ridge(23, 26, 14, era === 'noon' ? '#7d9a77' : era === 'dawn' ? '#6d6a5a' : '#3b3148');
  // prairie
  const g = c.createLinearGradient(0, HZ, 0, H); GRASS[era].forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.fillRect(-300, HZ, W + 600, H);
  if (o.campus) campus(c, o.campus, t);
  if (o.hangars) { c.fillStyle = '#4a4a44'; [[760, 70], [860, 84], [980, 100]].forEach(([x, w]) => { c.beginPath(); c.moveTo(x, HZ + 12); c.lineTo(x, HZ - w * .3); c.quadraticCurveTo(x + w / 2, HZ - w * .72, x + w, HZ - w * .3); c.lineTo(x + w, HZ + 12); c.fill(); c.fillStyle = '#2f302d'; c.fillRect(x + w * .2, HZ - w * .22, w * .6, w * .22 + 12); c.fillStyle = '#4a4a44'; }); }
  // runway
  const a = onR(-1, .62), b = onR(1, .62); c.fillStyle = era === 'noon' ? '#8b8d8e' : era === 'dawn' ? '#6f6a6a' : '#4d4752'; c.beginPath(); c.moveTo(VX - 5, HZ); c.lineTo(VX + 5, HZ); c.lineTo(b[0], b[1]); c.lineTo(a[0], a[1]); c.closePath(); c.fill();
  for (let i = 0; i < 16; i++) { const d0 = .7 + i * 1.1, d1 = d0 + .5, [x0, y0, k0] = onR(0, d0), [x1, y1, k1] = onR(0, d1); c.fillStyle = `rgba(255,255,255,${era === 'dawn' ? .85 : .38})`; c.beginPath(); c.moveTo(x0 - 13 * k0, y0); c.lineTo(x0 + 13 * k0, y0); c.lineTo(x1 + 13 * k1, y1); c.lineTo(x1 - 13 * k1, y1); c.fill(); }
  if (era !== 'dawn') { const q = M.rng(9); for (let i = 0; i < 46; i++) { const d = .75 + q() * 5, u = (q() - .5) * 2.1, [x, y, k] = onR(u, d); c.strokeStyle = 'rgba(40,44,30,.5)'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (q() - .5) * 80 * k, y + 14 * k); c.stroke(); if (i % 3 === 0) { c.strokeStyle = '#7f8f3c'; for (let j = -2; j < 3; j++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + j * 7 * k, y - 26 * k); c.stroke(); } } } }
  if (o.draw) o.draw();
  c.restore();
}
// twin-engine trainer from the front, landing toward the viewer
function planeFront(c, x, y, s, t, roll = 0) { c.save(); c.translate(x, y); c.rotate(roll); c.scale(s, s);
  const Y = '#ffcf33', D = '#c48f12', N = '#16243c';
  c.strokeStyle = N; c.lineWidth = 12; c.beginPath(); c.moveTo(-95, 20); c.lineTo(-95, 84); c.moveTo(95, 20); c.lineTo(95, 84); c.stroke(); c.fillStyle = '#10151f'; [-95, 95].forEach(g => { M.rr(c, g - 13, 66, 26, 50, 12); c.fill(); });
  c.fillStyle = D; c.beginPath(); c.moveTo(-44, 10); c.lineTo(-345, -26); c.lineTo(-350, -14); c.lineTo(-44, 42); c.lineTo(44, 42); c.lineTo(350, -14); c.lineTo(345, -26); c.lineTo(44, 10); c.closePath(); c.fill();
  c.fillStyle = Y; c.beginPath(); c.moveTo(-44, 4); c.lineTo(-345, -28); c.lineTo(-346, -19); c.lineTo(-44, 26); c.lineTo(44, 26); c.lineTo(346, -19); c.lineTo(345, -28); c.lineTo(44, 4); c.closePath(); c.fill();
  c.fillStyle = D; c.fillRect(-120, -92, 240, 12); c.beginPath(); c.moveTo(-9, -60); c.lineTo(-5, -150); c.lineTo(5, -150); c.lineTo(9, -60); c.fill();
  c.fillStyle = Y; c.beginPath(); c.ellipse(0, -4, 56, 72, 0, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(22,36,60,.5)'; c.stroke();
  c.fillStyle = N; c.beginPath(); c.moveTo(-42, -32); c.lineTo(-28, -62); c.lineTo(28, -62); c.lineTo(42, -32); c.closePath(); c.fill(); c.fillStyle = 'rgba(190,225,255,.6)'; c.beginPath(); c.moveTo(-34, -35); c.lineTo(-24, -56); c.lineTo(-3, -56); c.lineTo(-3, -35); c.fill();
  [-95, 95].forEach((e, i) => { c.fillStyle = N; c.beginPath(); c.arc(e, 4, 37, 0, 7); c.fill(); c.fillStyle = Y; c.beginPath(); c.arc(e, 4, 27, 0, 7); c.fill(); c.fillStyle = N; c.beginPath(); c.arc(e, 4, 10, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(e, 4, 84, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,28,42,.6)'; c.lineWidth = 8; const an = t * 47 + i; c.beginPath(); c.moveTo(e - 82 * Math.cos(an), 4 - 82 * Math.sin(an)); c.lineTo(e + 82 * Math.cos(an), 4 + 82 * Math.sin(an)); c.stroke(); });
  c.restore(); }
function dust(c, x, y, k, seed, col) { const q = M.rng(seed); for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(${col},${.26 - i * .022})`; c.beginPath(); c.arc(x + (q() - .5) * 260 * k, y - q() * 70 * k, (28 + q() * 46) * k, 0, 7); c.fill(); } }
// generic small open sports car and motorcycle, front view (no real make, no logos)
function carFront(c, u, d, col, num, t) { const [x, y, k] = onR(u, d); if (k < .05) return; c.save(); dust(c, x, y - 10 * k, k, Math.round(u * 50) + 70, '225,205,160'); c.translate(x + Math.sin(t * 31 + u * 9) * 2.4 * k, y + Math.sin(t * 43) * 2 * k); c.scale(k * 1.75, k * 1.75);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 0, 165, 17, 0, 0, 7); c.fill(); c.fillStyle = '#10151f'; [-122, 78].forEach(a => { M.rr(c, a, -62, 44, 64, 12); c.fill(); });
  c.fillStyle = '#23324a'; c.beginPath(); c.moveTo(-74, -104); c.lineTo(-58, -146); c.lineTo(58, -146); c.lineTo(74, -104); c.fill(); c.fillStyle = 'rgba(200,230,255,.45)'; c.beginPath(); c.moveTo(-64, -106); c.lineTo(-52, -140); c.lineTo(52, -140); c.lineTo(64, -106); c.fill(); c.fillStyle = '#f4f4f4'; c.beginPath(); c.arc(26, -140, 22, Math.PI, 0); c.lineTo(48, -122); c.lineTo(4, -122); c.fill(); c.fillStyle = '#16243c'; c.fillRect(8, -138, 36, 11);
  c.fillStyle = col; c.beginPath(); c.moveTo(-142, -26); c.quadraticCurveTo(-146, -86, -96, -96); c.quadraticCurveTo(0, -120, 96, -96); c.quadraticCurveTo(146, -86, 142, -26); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(-20, -90, 70, 9, -.04, 0, 7); c.fill();
  c.fillStyle = '#1a2230'; M.rr(c, -62, -56, 124, 30, 14); c.fill(); c.fillStyle = '#fff6d2'; [-100, 100].forEach(h => { c.beginPath(); c.arc(h, -66, 19, 0, 7); c.fill(); }); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -82, 22, 0, 7); c.fill(); M.text(c, num, 0, -99, { size: 33, weight: 800, align: 'center', color: '#10151f', shadow: false }); c.restore(); }
function bikeFront(c, u, d, col, t) { const [x, y, k] = onR(u, d); if (k < .05) return; c.save(); dust(c, x, y - 6 * k, k * .7, 33, '225,205,160'); c.translate(x, y); c.rotate(Math.sin(t * 3 + u * 5) * .1); c.scale(k * 1.75, k * 1.75);
  c.fillStyle = '#10151f'; M.rr(c, -14, -84, 28, 86, 13); c.fill(); c.strokeStyle = '#aab4c2'; c.lineWidth = 8; c.beginPath(); c.moveTo(-18, -36); c.lineTo(-18, -128); c.moveTo(18, -36); c.lineTo(18, -128); c.stroke(); c.fillStyle = col; M.rr(c, -34, -150, 68, 62, 20); c.fill(); c.fillStyle = '#fff6d2'; c.beginPath(); c.arc(0, -120, 18, 0, 7); c.fill();
  c.fillStyle = '#2a3346'; M.rr(c, -44, -222, 88, 84, 26); c.fill(); c.lineWidth = 17; c.strokeStyle = '#2a3346'; c.beginPath(); c.moveTo(-40, -200); c.lineTo(-66, -154); c.moveTo(40, -200); c.lineTo(66, -154); c.stroke(); c.fillStyle = '#f4f4f4'; c.beginPath(); c.arc(0, -244, 32, 0, 7); c.fill(); c.fillStyle = '#10151f'; M.rr(c, -24, -254, 48, 19, 8); c.fill(); c.restore(); }
// generic low campus buildings rising beside the runway (not a real building)
function campus(c, k, t) { const B = [[-60, 300, 250, '#a8664a'], [225, 190, 160, '#8e523c'], [770, 190, 165, '#9a5b42'], [930, 260, 270, '#b0704f']];
  B.forEach(([x, w, h, col], i) => { const kk = M.ease.outBack ? M.ease.outBack(clamp(k * 1.5 - i * .14)) : clamp(k * 1.5 - i * .14); if (h * kk < 30) return; const hh = h * kk, y0 = HZ + 26; c.fillStyle = col; c.fillRect(x, y0 - hh, w, hh); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x + w * .86, y0 - hh, w * .14, hh); c.fillStyle = '#e9ddcb'; c.fillRect(x - 6, y0 - hh, w + 12, 13);
    for (let r = 0; r < Math.floor(h / 52); r++) for (let q = 0; q < Math.floor(w / 40); q++) { const yy = y0 - hh + 32 + r * 50; if (yy > y0 - 22) continue; c.fillStyle = (r * 3 + q * 5 + i) % 4 ? '#ffe2a0' : '#5d4a52'; c.fillRect(x + 14 + q * 40, yy, 26, 26); } });
  const q = M.rng(4); for (let i = 0; i < 12; i++) { const x = i < 6 ? -20 + i * 80 : 720 + (i - 6) * 72, s = (16 + q() * 14) * clamp(k * 2 - .6); c.fillStyle = '#3e5232'; c.beginPath(); c.arc(x, HZ + 18 - s, s, 0, 7); c.fill(); } }
const approach = (t, t0, t1, d0, d1) => 1 / M.lerp(1 / d0, 1 / d1, Math.pow(clamp((t - t0) / (t1 - t0)), 1.15)); // distance along the runway, speeding up near the viewer

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1, M1): frame 0, map already diving onto Lincoln Park, runways lit, plane crossing; hook on screen from frame 0
  { dur: SPLIT, draw: (c, t) => {
      if (THUMB) { plate(c, 1, 'dawn', { hangars: true, draw: () => planeFront(c, 540, 1130, 1.36, .4, -.05) }); return; }
      CAM = camLerp({ x: -3500, y: -3600, z: .22 }, CAMS.site, M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { rwy: true });
      const a = P(R(176, 1230)), b = P(R(176, 780)), k = M.seg(t, -.35, SPLIT + .1, 'linear'); planeTop(c, M.lerp(a[0], b[0], k) + 100 - k * 60, M.lerp(a[1] + 60, b[1] - 160, k), M.lerp(1.15, 1.45, k), .05);
      dark(c, 130, 730, .74);
      M.kinetic(c, HOOK, t, CX, 220, { t0: -2, size: 124, maxW: 920, highlight: HL });
      M.chip(c, 'MOUNT ROYAL UNIVERSITY', CX, 728, { align: 'center', size: 60, bg: '#ffffff', color: '#0b1f3a' });
      mapCred(c);
  } },
  // S0b (C1): whip to the runway, twin-engine trainer lands toward the viewer
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT, k = M.seg(t, -.2, d + .3, 'inQuad');
      plate(c, t, 'dawn', { hangars: true, zoom: M.lerp(1, 1.07, k), draw: () => { const y = M.lerp(800, 1120, k), s = M.lerp(.62, 1.45, k); c.fillStyle = `rgba(0,0,0,${.12 + .25 * k})`; c.beginPath(); c.ellipse(VX, M.lerp(985, 1400, k), 260 * s, 22 * s, 0, 0, 7); c.fill(); planeFront(c, VX + Math.sin(t * 3) * 12, y, s, t, Math.sin(t * 2.6 + 1) * .05); } });
      dark(c, 130, 730, .6);
      M.kinetic(c, HOOK, t + 5, CX, 220, { size: 124, maxW: 920, highlight: HL });
      plateCred(c);
  } },
  // S1 WHERE + WHEN (C2, M1): the runway triangle draws itself over today's campus; 1940 stamp
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech; CAM = camLerp(CAMS.site, CAMS.close, M.seg(t, 0, sp, 'inOutSine'));
      const k = M.seg(t, .25, sp * .5, 'inOutSine'); baseMap(c, t, { rwy: k });
      const pk = M.seg(t, sp * .5, sp * .98, 'inOutSine'); if (pk > 0 && pk < 1) { const a = P(R(110, 1152)), b = P(R(500, 934)); planeTop(c, M.lerp(a[0], b[0], pk), M.lerp(a[1], b[1], pk), .95, 1.06, Math.min(1, pk * 6, (1 - pk) * 6)); }
      const cr = P([-3215, -3800]); c.save(); c.globalAlpha = M.seg(t, .1, .4); c.translate(Math.min(1000, cr[0] + 4), 1010); c.rotate(-Math.PI / 2); M.text(c, 'CROWCHILD TRAIL', 0, -18, { size: 34, weight: 800, align: 'center', color: '#fff', stroke: 8, strokeColor: '#06101f' }); c.restore();
      dark(c, 130, 750, .74);
      chipIn(c, 'MOUNT ROYAL UNIVERSITY', t, .05, CX, 225, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'WARTIME AIRFIELD', t, sp * .32, CX, 335, { size: 60, bg: GOLD, color: '#06101f' });
      stamp(c, [['1940', 124, GOLD], ['PILOT TRAINING OPENS', 66, '#fff']], CX, 585, M.seg(t, sp * .62, sp * .62 + .3, 'outBack'));
      mapCred(c);
  } },
  // S2 WHAT NEXT (C3, C4): same runway, racing
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech, e = sc[2].sceneDur;
      plate(c, t, 'noon', { zoom: M.lerp(1.02, 1.08, M.seg(t, 0, e, 'linear')), draw: () => {
        carFront(c, .5, approach(t, -.6, sp * .95, 4.6, .6), '#1f5fb8', '7', t);
        carFront(c, -.5, approach(t, -1.0, sp * .7, 4.2, .6), '#d23a2e', '3', t);
        bikeFront(c, .1, approach(t, sp * .25, e + .3, 5, .62), '#e8b21d', t + 1); bikeFront(c, .68, approach(t, sp * .5, e + .5, 5, .9), '#2a7de1', t);
        carFront(c, -.58, approach(t, sp * .45, e + .4, 5, .8), '#2f8a57', '5', t); } });
      dark(c, 130, 730, .62);
      chipIn(c, '1964 · AIRFIELD CLOSED', t, .08, CX, 235, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['SPORTS CARS', 108, GOLD], ['+ MOTORCYCLES', 92, '#fff']], CX, 505, M.seg(t, sp * .36, sp * .36 + .3, 'outBack'));
      plateCred(c);
  } },
  // S3 BOTH AT ONCE (C5, C6): same camera, campus rises beside the runway, racing goes on
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, e = sc[3].sceneDur;
      plate(c, t, 'eve', { campus: M.seg(t, .05, sp * .45, 'linear'), zoom: M.lerp(1.0, 1.06, M.seg(t, 0, e, 'linear')), draw: () => { bikeFront(c, .55, approach(t, sp * .4, e + .6, 5, .9), '#2a7de1', t); carFront(c, -.42, approach(t, -.2, e + .25, 5, .7), '#d23a2e', '3', t); } });
      dark(c, 130, 730, .62);
      chipIn(c, '1972 · COLLEGE MOVES IN', t, .08, CX, 235, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['RACING', 108, '#fff'], ['UNTIL 1983', 124, GOLD]], CX, 515, M.seg(t, sp * .52, sp * .52 + .3, 'outBack'));
      plateCred(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, 'eve', { campus: 1, zoom: 1.06, draw: () => carFront(c, -.38, approach(t, -1, sc[4].sceneDur + 1, 5, 1.3), '#d23a2e', '3', t) });
      c.fillStyle = 'rgba(8,20,40,.76)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you ever see the races there? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['races', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .25, sfx: 'ticks', dur: p(1) * .45, gain: -15 }, { t: s(1) + p(1) * .32, sfx: 'pop', gain: -10 }, { t: s(1) + p(1) * .62, sfx: 'stamp', gain: -8 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .1, sfx: 'pop', gain: -10 }, { t: s(2) + p(2) * .36, sfx: 'stamp', gain: -8 }, { t: s(2) + p(2) * .5, sfx: 'whoosh', gain: -13 },
  { t: s(3) - .05, sfx: 'whoosh', gain: -12 }, { t: s(3) + .1, sfx: 'pop', gain: -10 }, { t: s(3) + p(3) * .52, sfx: 'impact', gain: -8 }, { t: s(3) + p(3) * .52 + .04, sfx: 'stamp', gain: -9 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
