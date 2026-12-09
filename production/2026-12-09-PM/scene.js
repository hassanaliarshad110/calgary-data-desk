/* 2026-12-09 PM fun fact: "Your tap water starts in the Rocky Mountains." (which river is in your tap)
 * Lead identity Data Explainer (kinetic hook, stamps, chips, fast camera) + Storyteller drawn plates (S0: tap, mountains)
 * + Civic-style evidence map on real City of Calgary geography with a cumulative reveal (S1-S3).
 * Continuity anchor: one glowing water drop; north always up.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-09-PM-tap-water-starts-in-the-rockies.md, C1-C6, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 3.9, 4.3, 4.3, 4.6];
const S = M.script([
  { text: 'Your tap water starts in the Rocky Mountains.', dur: DURS[0] },
  { text: 'Rain and melting snow run down creeks into the Bow and Elbow rivers.', dur: DURS[1] },
  { text: 'The Bow feeds the Bearspaw plant, which mostly serves the north of the city.', dur: DURS[2] },
  { text: 'The Elbow fills the Glenmore Reservoir, and the Glenmore plant serves the south.', dur: DURS[3] },
  { text: 'Which river is in your tap, Bow or Elbow? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: City of Calgary · Calgary\'s water supply';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, BOWC = '#4fc3f7', ELBC = '#3cc6c0', GLOW = '#9be7ff';
const HOOK = 'Your tap water starts in the Rockies';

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
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); }
function drop(c, x, y, a = 1, s = 1) { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, 0, 2, 0, 0, 46); g.addColorStop(0, 'rgba(155,231,255,.9)'); g.addColorStop(1, 'rgba(155,231,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill();
  c.fillStyle = '#e9fbff'; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(14, -12, 20, 0, 18, 9); c.arc(0, 9, 18, 0, Math.PI); c.bezierCurveTo(-20, 0, -14, -12, 0, -30); c.fill();
  c.strokeStyle = '#1b6fa8'; c.lineWidth = 4; c.stroke(); c.restore(); }

// ---------- drawn plates: mountains + tap (illustration) ----------
function peaks(c, t, k, o = {}) { // snowy Rockies plate, k = push-in 0..1
  const s = M.lerp(1, o.zoom || 1.15, k); c.save(); c.translate(W / 2, 1000); c.scale(s, s); c.translate(-W / 2, -1000);
  const sky = c.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#24497a'); sky.addColorStop(1, '#a9c8e6'); c.fillStyle = sky; c.fillRect(-200, -200, W + 400, 1400);
  const ridge = (pts, col, snow) => { c.fillStyle = col; c.beginPath(); c.moveTo(-200, 1300); pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W + 200, 1300); c.closePath(); c.fill();
    if (snow) { c.fillStyle = 'rgba(255,255,255,.95)'; for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i], [px, py] = pts[i - 1], [nx, ny] = pts[i + 1]; if (y < py && y < ny) { const d = 90; c.beginPath(); c.moveTo(x, y); c.lineTo(M.lerp(x, px, d / Math.hypot(x - px, y - py)), M.lerp(y, py, d / Math.hypot(x - px, y - py))); c.lineTo(x + 6, y + 70); c.lineTo(M.lerp(x, nx, d / Math.hypot(x - nx, y - ny)), M.lerp(y, ny, d / Math.hypot(x - nx, y - ny))); c.closePath(); c.fill(); } } } };
  ridge([[-200, 760], [-40, 520], [120, 640], [300, 380], [470, 600], [620, 330], [800, 560], [960, 420], [1140, 640], [1280, 560]], '#6f84a3', true);
  ridge([[-200, 900], [60, 720], [240, 840], [420, 690], [600, 860], [760, 720], [940, 880], [1280, 760]], '#4d6282', true);
  ridge([[-200, 1080], [200, 960], [520, 1050], [820, 950], [1280, 1060]], '#2f4a3c', false);
  // falling snow
  const r = M.rng(7); c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 90; i++) { const x = r() * W, sp = 60 + r() * 80, y = ((r() * 1100 + t * sp) % 1100) - 50; c.beginPath(); c.arc(x + Math.sin(t * 2 + i) * 8, y, 2 + r() * 3, 0, 7); c.fill(); }
  // meltwater creek coming down
  const cr = [[620, 560], [600, 700], [650, 820], [600, 960], [660, 1100], [620, 1300]]; c.strokeStyle = 'rgba(155,231,255,.35)'; c.lineWidth = 34; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); cr.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = BOWC; c.lineWidth = 14; c.stroke();
  c.strokeStyle = '#fff'; c.lineWidth = 5; c.setLineDash([18, 36]); c.lineDashOffset = t * 90; c.stroke(); c.setLineDash([]);
  c.restore();
}
function tapScene(c, t, k) {
  const s = M.lerp(1, 1.12, k); c.save(); c.translate(W / 2, 1000); c.scale(s, s); c.translate(-W / 2, -1000);
  // kitchen wall with a window onto the mountains
  c.fillStyle = '#0e2b52'; c.fillRect(-100, -100, W + 200, H + 200);
  c.save(); M.rr(c, 90, 640, 900, 560, 26); c.clip(); c.translate(90, 640); c.scale(900 / W, 560 / 1100); peaks(c, t, 0); c.restore();
  c.lineWidth = 16; c.strokeStyle = '#d9e2ee'; M.rr(c, 90, 640, 900, 560, 26); c.stroke(); c.beginPath(); c.moveTo(540, 640); c.lineTo(540, 1200); c.stroke();
  // counter
  const cg = c.createLinearGradient(0, 1240, 0, H); cg.addColorStop(0, '#6c7a8c'); cg.addColorStop(1, '#2b3646'); c.fillStyle = cg; c.fillRect(-100, 1240, W + 200, H);
  // tap (chrome)
  const ch = c.createLinearGradient(0, 0, 160, 0); ch.addColorStop(0, '#8d9aab'); ch.addColorStop(.5, '#f4f7fb'); ch.addColorStop(1, '#7b8798'); c.fillStyle = ch;
  M.rr(c, 760, 1050, 70, 200, 18); c.fill(); M.rr(c, 560, 1010, 270, 58, 29); c.fill(); M.rr(c, 548, 1010, 62, 110, 22); c.fill();
  c.fillStyle = '#c8d1dd'; M.rr(c, 800, 975, 90, 34, 14); c.fill();
  // water stream into a glass
  const sx = 579, sy = 1118; c.fillStyle = 'rgba(155,231,255,.35)'; c.fillRect(sx - 15, sy, 30, 210); c.fillStyle = 'rgba(200,245,255,.9)'; c.fillRect(sx - 7, sy, 14, 210);
  c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([16, 28]); c.lineDashOffset = -t * 160; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx, sy + 210); c.stroke(); c.setLineDash([]);
  c.fillStyle = 'rgba(200,235,255,.25)'; c.strokeStyle = 'rgba(230,245,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(500, 1260); c.lineTo(520, 1460); c.lineTo(640, 1460); c.lineTo(660, 1260); c.closePath(); c.fill(); c.stroke();
  const lvl = 1440 - 90 * Math.min(1, .4 + t * .3); c.fillStyle = 'rgba(79,195,247,.6)'; c.beginPath(); c.moveTo(520 - (lvl - 1460) * .1, lvl); c.lineTo(640 + (lvl - 1460) * .1, lvl); c.lineTo(640, 1460); c.lineTo(520, 1460); c.closePath(); c.fill();
  c.restore();
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [] };
const riv = n => (G.rivers || []).find(r => r.name === n) || { lines: [] };
const BOW = riv('Bow River').lines, ELB = riv('Elbow River').lines;
const BOW_MAIN = BOW[0] || [], ELB_UP = ELB[0] || [], ELB_DN = ELB[2] || [];
const GLEN = ((G.water || []).find(w => w.name === 'Glenmore Reservoir') || { polys: [] }).polys;
const OUTER = (G.boundary || []).map(p => p[0]);
const nearest = (line, q) => line.reduce((b, p) => Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.hypot(b[0] - q[0], b[1] - q[1]) ? p : b, line[0] || q);
const BEARSPAW = nearest(BOW_MAIN, [-13900, 6300]); // approximate position, labelled "(APPROX.)" on screen
const GLENC = [-3300, -6300];
let CAM = { x: -3000, y: -2000, z: .019 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { wide: { x: -29000, y: -1500, z: .0105 }, city: { x: -4000, y: -4500, z: .0165 } };
function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function partial(p, u) { if (u <= 0 || p.length < 2) return []; const out = [p[0]], L = polyLen(p) * Math.min(1, u); let d = 0;
  for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]); return out; } out.push(p[i]); d += s; } return out; }
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
function lit(c, p, u, t, col, w) { const q = partial(p, u); if (q.length < 2) return null; line(c, q, { color: M.css(col, .3), w: w * 3.2 }); line(c, q, { color: col, w }); line(c, q, { color: 'rgba(255,255,255,.85)', w: w * .45, dash: [w * 1.4, w * 3.5], off: -t * 70 }); return q[q.length - 1]; }
// Mountain band: illustration west of the city data (not to scale)
const MT_X = -46000;
function mountains(c, t) { const r = M.rng(5); const [x0] = P([MT_X, 0]); if (x0 < -60) return;
  c.fillStyle = '#33465f'; c.fillRect(0, 0, x0, H);
  for (let i = 0; i < 70; i++) { const y = r() * H, x = r() * (x0 - 10), s = 26 + r() * 34; c.fillStyle = M.css(M.blend('#5a6f8c', '#8a9cb4', r()), 1); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.moveTo(x - s * .35, y - s * .4); c.lineTo(x, y - s * .9); c.lineTo(x + s * .35, y - s * .4); c.closePath(); c.fill(); }
}
// creeks: drawn from the mountain band to each river's start (illustration)
const CREEKS = (() => { const r = M.rng(9), out = []; const starts = [[BOW_MAIN[0] || [-38000, 18000], 5], [ELB_UP[0] || [-37000, -12800], 5]];
  starts.forEach(([s, n]) => { for (let i = 0; i < n; i++) { const a = [MT_X - 3000 - r() * 9000, s[1] + (r() - .5) * 26000]; const m = [M.lerp(a[0], s[0], .5) + (r() - .5) * 3000, M.lerp(a[1], s[1], .5) + (r() - .5) * 5000]; out.push([a, m, s]); } }); return out; })();
function baseMap(c, t, st = {}) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(36,70,58,.7)'); g.addColorStop(1, 'rgba(36,70,58,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  mountains(c, t);
  // city
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = 'rgba(207,213,204,.92)'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  // service-area tints (simplified), clipped to the city
  if ((st.north || 0) > 0 || (st.south || 0) > 0) { c.save(); c.beginPath(); OUTER.forEach(r => path(c, r, true)); c.clip();
    if (st.north > 0) { const [, y0] = P([0, 22000]), [, y1] = P([0, -2500]); const gn = c.createLinearGradient(0, y0, 0, y1); gn.addColorStop(0, M.css(BOWC, .62 * st.north)); gn.addColorStop(.75, M.css(BOWC, .45 * st.north)); gn.addColorStop(1, M.css(BOWC, 0)); c.fillStyle = gn; c.fillRect(0, y0, W, y1 - y0); }
    if (st.south > 0) { const [, y0] = P([0, 1000]), [, y1] = P([0, -26000]); const gs = c.createLinearGradient(0, y0, 0, y1); gs.addColorStop(0, M.css(ELBC, 0)); gs.addColorStop(.25, M.css(ELBC, .45 * st.south)); gs.addColorStop(1, M.css(ELBC, .62 * st.south)); c.fillStyle = gs; c.fillRect(0, y0, W, y1 - y0); }
    c.restore(); }
  // dim river courses
  const rw = Math.max(6, CAM.z * 330);
  [...BOW, ...ELB].forEach(l => line(c, l, { color: 'rgba(61,120,173,.85)', w: rw }));
  // Glenmore Reservoir
  GLEN.forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); });
  if ((st.glen || 0) > 0) GLEN.forEach(poly => { c.save(); c.globalAlpha = st.glen; c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = ELBC; c.shadowColor = ELBC; c.shadowBlur = 30; c.fill('evenodd'); c.restore(); });
  // creeks (illustration)
  const cu = st.creeks || 0; if (cu > 0) CREEKS.forEach(([a, m, s], i) => { const p = [a, m, s]; lit(c, p, M.clamp ? M.clamp(cu * 1.2 - i * .03) : Math.max(0, Math.min(1, cu * 1.2 - i * .03)), t, GLOW, Math.max(5, rw * .7)); });
  let head = null;
  if (st.bow > 0) head = lit(c, BOW_MAIN, st.bow, t, BOWC, rw * 1.1) || head;
  if (st.elb > 0) { const h1 = lit(c, ELB_UP, Math.min(1, st.elb * 1.25), t, ELBC, rw * 1.1); if (st.elb > .8) lit(c, ELB_DN, (st.elb - .8) / .2, t, ELBC, rw * 1.1); head = st.elbHead ? h1 : head; }
  return head;
}
function pinAt(c, p, label, k, o = {}) { if (k <= 0) return; const [x, y] = P(p); c.save(); c.globalAlpha = Math.min(1, k * 2); const s = M.lerp(.4, 1, Math.min(1, k));
  c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 18 * s, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = '#081428'; c.stroke();
  if (label) M.text(c, label, x + (o.dx ?? 0), y + (o.dy ?? -80), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.tc || '#fff', stroke: 6, strokeColor: '#06101f' }); c.restore(); }
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 46, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 6, strokeColor: '#06101f' }); }
function frameText(c, notes) { M.text(c, 'N ↑', 990, 660, { size: 40, weight: 800, color: '#fff' }); let y = 1452; (notes || []).forEach(n => { M.source(c, n, 60, y, { size: 21 }); y += 28; }); M.source(c, MAPC, 60, y, { size: 19 }); M.source(c, SRC, 60, y + 26, { size: 19 }); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, tap pouring with the mountains in the window; hook words from frame 0 (C1)
  { dur: SPLIT, draw: (c, t) => {
      tapScene(c, t, THUMB ? 0 : M.seg(t, 0, SPLIT, 'outCubic'));
      if (THUMB) return;
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 124, maxW: 920, highlight: ['rockies'], every: .08 });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S0b TWIST: whip up the water into the snowy Rockies (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      peaks(c, t, M.seg(t, 0, sc[0].sceneDur - SPLIT, 'outCubic'), { zoom: 1.2 });
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 124, maxW: 920, highlight: ['rockies'] });
      chipIn(c, 'ROCKY MOUNTAINS', t, .15, CX, 760, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S1 HOW IT GETS HERE: wide map, rain and snow on the mountain band, creeks light and run into the Bow and Elbow (C2, M1)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, cu = M.seg(t, .1, sp * .5, 'inOutSine'), ru = M.seg(t, sp * .4, sp + .3, 'inOutSine');
      CAM = camLerp({ ...CAMS.wide, z: .0125 }, CAMS.wide, M.seg(t, 0, 1, 'outCubic'));
      baseMap(c, t, { creeks: cu, bow: ru * .62, elb: ru * .75 });
      // precipitation over the mountains
      const [mx] = P([MT_X, 0]); const r = M.rng(3); for (let i = 0; i < 110; i++) { const x = r() * Math.max(10, mx), sp2 = 120 + r() * 160, y = ((r() * H + t * sp2) % H); if (i % 2) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y, 3 + r() * 2, 0, 7); c.fill(); } else { c.strokeStyle = 'rgba(190,230,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6, y + 22); c.stroke(); } }
      lbl(c, [MT_X - 7000, 23000], 'ROCKY', { size: 50, color: '#fff' }); lbl(c, [MT_X - 7000, 23000], 'MOUNTAINS', { size: 50, color: '#fff', dy: 56 });
      lbl(c, [-27000, 21500], 'BOW RIVER', { size: 50, color: GLOW, alpha: M.seg(t, sp * .3, sp * .45) });
      lbl(c, [-24000, -16500], 'ELBOW RIVER', { size: 50, color: '#8ff0ea', alpha: M.seg(t, sp * .4, sp * .55) });
      lbl(c, [-3500, -1500], 'CALGARY', { size: 54, color: '#0b1f3a', alpha: .95 });
      dark(c, 150, 640, .55);
      chipIn(c, 'RAIN', t, .1, 330, 330, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'SNOWMELT', t, .45, 700, 330, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['TWO RIVERS', 92, GOLD]], CX, 590, M.seg(t, sp * .6, sp * .6 + .3, 'outBack'));
      frameText(c, ['Mountains west of the city · illustration, not to scale']);
  } },
  // S2 BOW -> BEARSPAW -> mostly the north (C3, C4, M1)
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech, k = M.seg(t, 0, .9, 'inOutCubic');
      CAM = camLerp(CAMS.wide, CAMS.city, k);
      const head = baseMap(c, t, { bow: M.lerp(.62, 1, M.seg(t, .1, sp * .5)), elb: .75, north: M.seg(t, sp * .5, sp * .8) });
      pinAt(c, BEARSPAW, 'BEARSPAW', M.seg(t, sp * .2, sp * .2 + .3, 'outBack'), { dy: -128, size: 50 });
      pinAt(c, BEARSPAW, '(APPROX.)', M.seg(t, sp * .2, sp * .2 + .3), { dy: -78, size: 30, color: GOLD });
      lbl(c, [4000, 2500], 'MOSTLY', { size: 62, color: '#06244a', alpha: M.seg(t, sp * .55, sp * .75) }); lbl(c, [4000, 2500], 'THE NORTH', { size: 72, color: '#06244a', dy: 70, alpha: M.seg(t, sp * .55, sp * .75) });
      if (head) { const [x, y] = P(head); drop(c, x, y, .9, .8); }
      dark(c, 150, 600, .55);
      stamp(c, [['BOW ➜ BEARSPAW', 74, BOWC], ['PLANT', 74, BOWC]], CX, 400, M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { color: BOWC });
      frameText(c, ['Approximate locations · simplified service areas · City of Calgary']);
  } },
  // S3 ELBOW -> GLENMORE -> the south (C5, C6, M1)
  { dur: sc[3].sceneDur, draw: (c, t) => {
      const sp = sc[3].speech;
      CAM = camLerp(CAMS.city, { x: -4000, y: -5000, z: .0165 }, M.seg(t, 0, 1.2, 'inOutCubic'));
      baseMap(c, t, { bow: 1, elb: M.lerp(.75, 1, M.seg(t, .1, sp * .5)), glen: M.seg(t, sp * .3, sp * .5), north: 1, south: M.seg(t, sp * .55, sp * .85) });
      pinAt(c, GLENC, 'GLENMORE', M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { dx: -40, dy: -62, size: 46, align: 'right' });
      lbl(c, [4000, 6000], 'MOSTLY', { size: 62, color: '#06244a' }); lbl(c, [4000, 6000], 'THE NORTH', { size: 72, color: '#06244a', dy: 70 });
      lbl(c, [-1000, -14000], 'THE SOUTH', { size: 72, color: '#053a38', alpha: M.seg(t, sp * .6, sp * .8) });
      dark(c, 150, 600, .55);
      stamp(c, [['ELBOW ➜ GLENMORE', 70, ELBC], ['PLANT', 70, ELBC]], CX, 400, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'), { color: ELBC });
      frameText(c, ['Approximate locations · simplified service areas · City of Calgary']);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      CAM = { x: -4000, y: -5000, z: .0165 }; baseMap(c, t, { bow: 1, elb: 1, glen: 1, north: 1, south: 1 });
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Which river is in your tap? Bow or Elbow?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['bow', 'elbow?'] });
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
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -11 }, { t: S1 + .45, sfx: 'pop', gain: -11 }, { t: S1 + .4, sfx: 'ticks', dur: 1.6, gain: -15 }, { t: S1 + sc[1].speech * .6, sfx: 'stamp', gain: -8 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + sc[2].speech * .2, sfx: 'pop', gain: -10 }, { t: S2 + sc[2].speech * .3, sfx: 'stamp', gain: -7 },
  { t: S3 + sc[3].speech * .3, sfx: 'pop', gain: -10 }, { t: S3 + sc[3].speech * .45, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
