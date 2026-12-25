/* 2026-12-25 PM fun fact: "The river beside the Stampede grounds starts at this lake in the mountains." (where the Elbow River starts)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, fast camera) + Civic real-geography map with a cumulative river trace
 *   (Elbow, Bow, Glenmore Reservoir, city limits from the geo pack, north up) + Storyteller drawn plate (the mountain lake).
 * Continuity anchor: one glowing teal river head that travels from Elbow Lake to the Bow.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-25-PM-elbow-river-starts.md, C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.6, 2.6, 3.8, 4.6, 4.0];
const S = M.script([
  { text: 'The river beside the Stampede grounds starts at this lake in the mountains.', dur: DURS[0] },
  { text: "It's Elbow Lake, high up in Kananaskis Country.", dur: DURS[1] },
  { text: 'From there, it flows past Bragg Creek and into the Glenmore Reservoir.', dur: DURS[2] },
  { text: 'Then it meets the Bow in the centre of Calgary: a hundred and twenty kilometres in all.', dur: DURS[3] },
  { text: 'Did you know where it starts? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Sources: City of Calgary · Calgary Stampede · Wikipedia (Elbow Lake)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, BOWC = '#4fc3f7', ELBC = '#3cc6c0', GLOW = '#9be7ff';
const HOOK = 'The Elbow River starts here', HL = ['here'];
const clamp = v => Math.max(0, Math.min(1, v));

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- drawn plate: the mountain lake (illustration) ----------
function lakePlate(c, t, k) {
  const s = M.lerp(1, 1.16, k); c.save(); c.translate(W / 2, 1150); c.scale(s, s); c.translate(-W / 2, -1150);
  const sky = c.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#1d3f6e'); sky.addColorStop(1, '#9fc1e2'); c.fillStyle = sky; c.fillRect(-300, -300, W + 600, H + 600);
  const ridge = (pts, col, snow) => { c.fillStyle = col; c.beginPath(); c.moveTo(-300, 1500); pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W + 300, 1500); c.closePath(); c.fill();
    if (snow) { c.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i], [px, py] = pts[i - 1], [nx, ny] = pts[i + 1]; if (y < py && y < ny) { const d = 95; const a = d / Math.hypot(x - px, y - py), b = d / Math.hypot(x - nx, y - ny); c.beginPath(); c.moveTo(x, y); c.lineTo(M.lerp(x, px, a), M.lerp(y, py, a)); c.lineTo(x + 8, y + 70); c.lineTo(M.lerp(x, nx, b), M.lerp(y, ny, b)); c.closePath(); c.fill(); } } } };
  // two flanks of a pass, lake in the saddle
  ridge([[-300, 700], [-120, 430], [90, 560], [250, 330], [400, 620], [520, 900], [640, 640], [780, 360], [930, 520], [1100, 300], [1380, 600]], '#6c819f', true);
  ridge([[-300, 980], [100, 820], [330, 940], [540, 1010], [760, 930], [980, 820], [1380, 960]], '#4a5f7f', false);
  c.fillStyle = '#2f4a3c'; c.fillRect(-300, 1280, W + 600, 1200);
  // talus slopes
  c.fillStyle = '#7b7f86'; c.beginPath(); c.moveTo(-300, 1500); c.lineTo(-300, 1060); c.lineTo(260, 1120); c.lineTo(420, 1500); c.fill();
  c.beginPath(); c.moveTo(W + 300, 1500); c.lineTo(W + 300, 1040); c.lineTo(800, 1110); c.lineTo(660, 1500); c.fill();
  // the lake
  const lg = c.createLinearGradient(0, 1080, 0, 1330); lg.addColorStop(0, '#2fb8c4'); lg.addColorStop(1, '#127c8f');
  c.fillStyle = lg; c.beginPath(); c.ellipse(540, 1200, 360, 120, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const y = 1140 + i * 22, w = 200 - Math.abs(i - 2.5) * 30, x = 540 + Math.sin(t * 1.5 + i) * 40; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.stroke(); }
  // the river leaving the lake (outflow toward the viewer), glowing teal
  const cr = [[560, 1310], [600, 1420], [520, 1560], [600, 1720], [540, 1900], [580, 2100]];
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = M.css(ELBC, .35); c.lineWidth = 46; c.beginPath(); cr.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  c.strokeStyle = ELBC; c.lineWidth = 18; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.setLineDash([18, 36]); c.lineDashOffset = -t * 100; c.stroke(); c.setLineDash([]);
  c.restore();
}

// ---------- real-geography map (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], landmarks: {} };
const riv = n => (G.rivers || []).find(r => r.name === n) || { lines: [] };
const BOW = riv('Bow River').lines, ELB = riv('Elbow River').lines;
const ELB_UP = ELB[0] || [], ELB_DN = ELB[2] || [];
const GLEN = ((G.water || []).find(w => w.name === 'Glenmore Reservoir') || { polys: [] }).polys;
const OUTER = (G.boundary || []).map(p => p[0]);
const LM = n => ((G.landmarks || {})[n] || { xy: [0, 0] }).xy;
const STAMPEDE = LM('BMO Centre');                       // BMO Centre point on Stampede Park (C9)
// Elbow Lake 50.63972N 115.00722W -> metres from the pack origin (51.0447, -114.0719) (C8)
const LAKE = [(-115.00722 + 114.0719) * 111320 * Math.cos(51.0447 * Math.PI / 180), (50.63972 - 51.0447) * 111195];
const MOUTH = ELB_DN.length ? ELB_DN[ELB_DN.length - 1] : [2364, 56];
const nearest = (line, q) => line.reduce((b, p) => Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(b[0] - q[0], b[1] - q[1]) ? p : b, line[0] || q);
const BRAGG = nearest(ELB_UP, [-35350, -10840]);         // approximate, labelled "(APPROX.)"
const GLENC = [-3300, -6300];
// upper river from the lake to where the pack's river line starts: schematic (labelled on screen)
const UP0 = ELB_UP[0] || [-37044, -12823];
const UPPER = (() => { const ctrl = [LAKE, [LAKE[0] + 1500, LAKE[1] + 9000], [-56000, -27500], [-47000, -18500], UP0]; const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) { const a = ctrl[i], b = ctrl[i + 1]; for (let k = 0; k < 12; k++) { const u = k / 12; out.push([M.lerp(a[0], b[0], u) + Math.sin(u * Math.PI) * 900 * (i % 2 ? 1 : -1), M.lerp(a[1], b[1], u)]); } } out.push(UP0); return out; })();
const FULL_UP = UPPER.concat(ELB_UP.slice(1));
let CAM = { x: 0, y: 0, z: .05 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: 0, y: -500, z: .085 }, wide: { x: -33000, y: -22300, z: .011 }, mid: { x: -21000, y: -15500, z: .0145 }, down: { x: -1436, y: 1056, z: .05 } };
function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function partial(p, u) { if (u <= 0 || p.length < 2) return []; const out = [p[0]], L = polyLen(p) * Math.min(1, u); let d = 0;
  for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]); return out; } out.push(p[i]); d += s; } return out; }
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
function lit(c, p, u, t, col, w) { const q = partial(p, u); if (q.length < 2) return null; line(c, q, { color: M.css(col, .3), w: w * 3.2 }); line(c, q, { color: col, w }); line(c, q, { color: 'rgba(255,255,255,.85)', w: w * .45, dash: [w * 1.4, w * 3.5], off: -t * 70 }); return q[q.length - 1]; }
const MT_X = -45000; // mountain band west of here: illustration, not to scale
function mountains(c) { const r = M.rng(5); const [x0] = P([MT_X, 0]); if (x0 < -60) return;
  const g = c.createLinearGradient(Math.max(0, x0 - 260), 0, x0, 0); g.addColorStop(0, '#33465f'); g.addColorStop(1, 'rgba(51,70,95,0)'); c.fillStyle = '#33465f'; c.fillRect(0, 0, Math.max(0, x0 - 260), H); c.fillStyle = g; c.fillRect(Math.max(0, x0 - 260), 0, 260, H);
  for (let i = 0; i < 110; i++) { const y = r() * H, x = r() * (x0 - 40), s = 24 + r() * 32; if (x > x0 - 60) continue; c.fillStyle = M.css(M.blend('#5a6f8c', '#8a9cb4', r()), 1); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.moveTo(x - s * .35, y - s * .4); c.lineTo(x, y - s * .9); c.lineTo(x + s * .35, y - s * .4); c.closePath(); c.fill(); }
}
function baseMap(c, t, st = {}) {
  c.fillStyle = '#56664f'; c.fillRect(0, 0, W, H);
  mountains(c);
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = 'rgba(207,213,204,.92)'; c.fill(); c.lineWidth = Math.max(3, CAM.z * 60); c.strokeStyle = '#0b1f3a'; c.stroke(); });
  const rw = Math.max(6, CAM.z * 330);
  BOW.forEach(l => line(c, l, { color: st.bowLit ? BOWC : 'rgba(61,120,173,.9)', w: rw * (st.bowLit ? 1.05 : 1) }));
  [ELB_UP, ELB_DN].forEach(l => line(c, l, { color: 'rgba(61,120,173,.75)', w: rw * .9 }));
  line(c, UPPER, { color: 'rgba(61,120,173,.6)', w: rw * .8, dash: [rw * 1.6, rw * 1.6] });
  GLEN.forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); });
  if ((st.glen || 0) > 0) GLEN.forEach(poly => { c.save(); c.globalAlpha = st.glen; c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = ELBC; c.shadowColor = ELBC; c.shadowBlur = 30; c.fill('evenodd'); c.restore(); });
  let head = null;
  if ((st.up || 0) > 0) head = lit(c, FULL_UP, st.up, t, ELBC, rw * 1.1);
  if ((st.dn || 0) > 0) head = lit(c, ELB_DN, st.dn, t, ELBC, rw * 1.1) || head;
  return head;
}
function glowHead(c, p, a = 1) { if (!p) return; const [x, y] = P(p); c.save(); c.globalAlpha = a; const g = c.createRadialGradient(x, y, 2, x, y, 46); g.addColorStop(0, 'rgba(155,231,255,.95)'); g.addColorStop(1, 'rgba(155,231,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); c.restore(); }
function pinAt(c, p, label, k, o = {}) { if (k <= 0) return; const [x, y] = P(p); c.save(); c.globalAlpha = Math.min(1, k * 2); const s = M.lerp(.4, 1, Math.min(1, k));
  c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 20 * s, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = '#081428'; c.stroke();
  if (label) M.text(c, label, x + (o.dx ?? 0), y + (o.dy ?? -84), { size: o.size || 50, weight: 800, align: o.align || 'center', color: o.tc || '#fff', stroke: 7, strokeColor: '#06101f' }); c.restore(); }
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 7, strokeColor: '#06101f' }); }
function frameText(c, notes) { M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' });
  const n = (notes || []).length; c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436 - n * 28, W, 72 + n * 28); let y = 1446 - n * 28; (notes || []).forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); M.source(c, SRC, 60, y, { size: 21 }); M.source(c, MAPC, 60, y + 28, { size: 21 }); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, push-in on the drawn mountain lake, hook words on screen from frame 0 (C2)
  { dur: SPLIT, draw: (c, t) => {
      lakePlate(c, t, THUMB ? .25 : M.seg(t, 0, SPLIT, 'outCubic'));
      if (THUMB) return;
      dark(c, 150, 700, .55);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      M.source(c, 'illustration', 60, 1480, { size: 22 });
  } },
  // S0b TWIST: whip to the real map: the Elbow they know, beside the Stampede grounds (C1, C9)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp({ ...CAMS.city, z: .1 }, CAMS.city, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { dn: 1 });
      pinAt(c, STAMPEDE, 'STAMPEDE', M.seg(t, .15, .45, 'outBack'), { dx: 40, dy: 70, align: 'left', size: 56 });
      pinAt(c, STAMPEDE, 'GROUNDS', M.seg(t, .15, .45), { dx: 40, dy: 132, align: 'left', size: 56, color: 'rgba(0,0,0,0)' });
      lbl(c, [-2600, -3600], 'ELBOW RIVER', { size: 54, color: '#8ff0ea', alpha: M.seg(t, .3, .6) });
      dark(c, 150, 700, .55);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: HL });
      frameText(c, []);
  } },
  // S1 WHERE: fly far southwest into the mountains; pin drops on Elbow Lake (C2, C3, C8)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.city, CAMS.wide, M.seg(t, 0, 1.1, 'inOutCubic'));
      baseMap(c, t, { dn: 1 });
      lbl(c, [-2000, 3000], 'CALGARY', { size: 50, color: '#0b1f3a', alpha: M.seg(t, .6, .9) });
      pinAt(c, LAKE, 'ELBOW LAKE', M.seg(t, .9, 1.2, 'outBack'), { color: ELBC, dx: 40, dy: -60, align: 'left', size: 50 });
      if (t > 1.1) glowHead(c, LAKE, M.seg(t, 1.1, 1.4));
      dark(c, 150, 760, .55);
      stamp(c, [['ELBOW LAKE', 112, '#ffffff']], CX, 330, M.seg(t, .95, 1.25, 'outBack'), { color: ELBC });
      chipIn(c, 'KANANASKIS COUNTRY', t, sp * .45, CX, 520, { bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'OVER 2,000 M UP', t, sp * .65, CX, 630, { bg: GOLD, color: '#0b1f3a' });
      frameText(c, ['Mountains: illustration, not to scale']);
  } },
  // S2 HOW: trace the river from the lake past Bragg Creek into the Glenmore Reservoir (C5, C6)
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech, u = M.seg(t, .1, sp * .95, 'inOutSine');
      CAM = camLerp(CAMS.wide, CAMS.mid, M.seg(t, 0, sc[2].sceneDur, 'inOutSine'));
      const head = baseMap(c, t, { up: u, glen: M.seg(t, sp * .8, sp * 1.0) });
      pinAt(c, LAKE, 'ELBOW LAKE', 1, { color: ELBC, dy: 70, size: 46 });
      pinAt(c, BRAGG, 'BRAGG CREEK', M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { dy: -128, size: 52 });
      pinAt(c, BRAGG, '(APPROX.)', M.seg(t, sp * .3, sp * .3 + .3), { dy: -78, size: 32, color: 'rgba(0,0,0,0)', tc: GOLD });
      pinAt(c, GLENC, 'GLENMORE', M.seg(t, sp * .7, sp * .7 + .3, 'outBack'), { dy: 66, size: 50 });
      pinAt(c, GLENC, 'RESERVOIR', M.seg(t, sp * .7, sp * .7 + .3), { dy: 122, size: 50, color: 'rgba(0,0,0,0)' });
      glowHead(c, head);
      dark(c, 150, 560, .5);
      stamp(c, [['ELBOW RIVER', 96, ELBC]], CX, 360, M.seg(t, .05, .35, 'outBack'), { color: ELBC });
      frameText(c, ['Upper river simplified (schematic) · approximate locations']);
  } },
  // S3 WHERE IT ENDS: zoom to the city; trace past the dam to the Bow; 120 km in all lands only here (C4, C7)
  { dur: sc[3].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, u = M.seg(t, .2, sp * .55, 'inOutSine');
      CAM = camLerp(CAMS.mid, CAMS.down, M.seg(t, 0, 1.0, 'inOutCubic'));
      const head = baseMap(c, t, { up: 1, glen: 1, dn: u, bowLit: u >= 1 });
      lbl(c, [-9000, 3200], 'BOW RIVER', { size: 50, color: GLOW, alpha: M.seg(t, sp * .3, sp * .5) });
      if (u >= 1) { const [x, y] = P(MOUTH); c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.globalAlpha = .9; c.beginPath(); c.arc(x, y, 40 + 10 * Math.sin(t * 6), 0, 7); c.stroke(); c.restore(); }
      glowHead(c, head);
      lbl(c, MOUTH, 'CENTRE OF CALGARY', { size: 52, color: '#ffffff', dy: 110, alpha: M.seg(t, sp * .5, sp * .65) });
      dark(c, 150, 760, .55);
      stamp(c, [['MEETS THE BOW', 96, BOWC]], CX, 330, M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { color: BOWC });
      stamp(c, [['120 KM IN ALL', 104, GOLD]], CX, 570, M.seg(t, sp * .62, sp * .62 + .3, 'outBack'), { rot: .03 });
      frameText(c, ['Approximate locations']);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      CAM = CAMS.down; baseMap(c, t, { up: 1, dn: 1, glen: 1, bowLit: true });
      c.fillStyle = 'rgba(8,20,40,.82)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know where it starts? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .95, sfx: 'stamp', gain: -8 }, { t: S1 + sc[1].speech * .45, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .65, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .05, sfx: 'stamp', gain: -9 }, { t: S2 + .2, sfx: 'ticks', dur: 2.4, gain: -15 }, { t: S2 + sc[2].speech * .3, sfx: 'pop', gain: -10 }, { t: S2 + sc[2].speech * .7, sfx: 'pop', gain: -10 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + sc[3].speech * .3, sfx: 'stamp', gain: -7 }, { t: S3 + sc[3].speech * .62, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
