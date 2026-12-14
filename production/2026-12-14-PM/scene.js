/* 2026-12-14 PM fun fact: "Calgary's only river delta started with a dam." (Weaselhead Flats)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, fast camera) + Civic-style evidence map on real geography
 * (Weaselhead Flats outline lit, Elbow River flowing into Glenmore Reservoir) + Storyteller drawn plates (delta forming, spruce forest + black bear).
 * Continuity anchor: the flowing teal river (map, delta plate, forest plate). North always up on maps.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-14-PM-weaselhead-river-delta.md, C1-C7, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 4.4, 6.6, 3.9, 4.6];
const S = M.script([
  { text: "Calgary's only river delta started with a dam.", dur: DURS[0] },
  { text: 'This is the Weaselhead, where the Elbow River runs into the Glenmore Reservoir.', dur: DURS[1] },
  { text: 'Since the dam went in, the river slows there and drops sand and gravel, building channels, sandbars and marsh.', dur: DURS[2] },
  { text: "It's also your best chance in the City's parks to see a black bear.", dur: DURS[3] },
  { text: 'Have you walked the Weaselhead? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3, S2CUT = .42;
const SRC = 'Source: City of Calgary · Weaselhead Flats';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, ELBC = '#3cc6c0', RES = '#3d78ad', GLOW = '#9be7ff';
const HOOK = "Calgary's only river delta";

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

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], parks: [] };
const riv = n => (G.rivers || []).find(r => r.name === n) || { lines: [] };
const ELB = riv('Elbow River').lines, BOW = riv('Bow River').lines;
const ELB_UP = ELB[0] || [];
const ELB_NEAR = ELB_UP.filter(p => p[0] > -17000);
const GLEN = ((G.water || []).find(w => w.name === 'Glenmore Reservoir') || { polys: [] }).polys;
const WEASEL = ((G.parks || []).find(p => p.name === 'Weaselhead Flats') || { polys: [] }).polys;
const OUTER = (G.boundary || []).map(p => p[0]);
let CAM = { x: -4000, y: -2000, z: .0165 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -4000, y: -2500, z: .0165 }, weasel: { x: -4600, y: -6300, z: .118 }, river: { x: -8200, y: -6600, z: .066 }, mouth: { x: -5200, y: -6250, z: .2 } };
function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function partial(p, u) { if (u <= 0 || p.length < 2) return []; const out = [p[0]], L = polyLen(p) * Math.min(1, u); let d = 0;
  for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]); return out; } out.push(p[i]); d += s; } return out; }
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
function lit(c, p, u, flowOff, col, w) { const q = partial(p, u); if (q.length < 2) return; line(c, q, { color: M.css(col, .3), w: w * 3 }); line(c, q, { color: col, w }); line(c, q, { color: 'rgba(255,255,255,.85)', w: w * .45, dash: [w * 1.4, w * 3.5], off: -flowOff }); }
function baseMap(c, t, st = {}) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = 'rgba(207,213,204,.92)'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  // parks green (context) under the Weaselhead
  WEASEL.forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = 'rgba(70,120,70,.75)'; c.fill('evenodd'); });
  const rw = Math.max(6, Math.min(40, CAM.z * 260));
  [...BOW, ...ELB].forEach(l => line(c, l, { color: 'rgba(61,120,173,.85)', w: rw }));
  GLEN.forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = RES; c.fill('evenodd'); });
  if ((st.glen || 0) > 0) GLEN.forEach(poly => { c.save(); c.globalAlpha = st.glen * .8; c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = '#5fa8e6'; c.shadowColor = GLOW; c.shadowBlur = 30; c.fill('evenodd'); c.restore(); });
  if ((st.elb || 0) > 0) lit(c, ELB_NEAR, st.elb, st.flow ?? t * 70, ELBC, rw * 1.1);
  const wk = st.weasel || 0;
  if (wk > 0) WEASEL.forEach(poly => { c.save(); c.beginPath(); poly.forEach(r => path(c, r, true)); c.globalAlpha = Math.min(1, wk) * (.45 + .2 * Math.sin(t * 6)); c.fillStyle = GOLD; c.fill('evenodd'); c.globalAlpha = Math.min(1, wk); c.lineWidth = 9; c.strokeStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 24; c.stroke(); c.restore(); });
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 7, strokeColor: '#06101f' }); }
function frameText(c, notes) { M.text(c, 'N ↑', 990, 660, { size: 40, weight: 800, color: '#fff' }); let y = 1452; (notes || []).forEach(n => { M.source(c, n, 60, y, { size: 21 }); y += 28; }); M.source(c, MAPC, 60, y, { size: 19 }); M.source(c, SRC, 60, y + 26, { size: 19 }); }

// ---------- drawn plate 1: top-down delta forming (illustration) ----------
const clamp = v => Math.max(0, Math.min(1, v));
const DR = M.rng(21);
const APEX = [540, 760], FANY = 1330;
const CHANNELS = Array.from({ length: 7 }, (_, i) => { const ex = 120 + i * 140 + (DR() - .5) * 60; const pts = [APEX]; for (let j = 1; j <= 6; j++) { const u = j / 6; pts.push([M.lerp(APEX[0], ex, u) + Math.sin(u * 9 + i * 2) * 34 * u, M.lerp(APEX[1], FANY + 40, u)]); } return pts; });
const BARS = Array.from({ length: 16 }, () => { const u = .2 + DR() * .8; return { x: M.lerp(APEX[0], 80 + DR() * 920, u), y: M.lerp(APEX[1], FANY, u) + (DR() - .5) * 40, rx: 34 + DR() * 60, ry: 14 + DR() * 22, rot: (DR() - .5) * 1.2, d: DR() * .5 }; });
const MARSH = Array.from({ length: 160 }, () => { const u = .25 + DR() * .75; return { x: M.lerp(APEX[0], 60 + DR() * 960, u), y: M.lerp(APEX[1], FANY, u) + (DR() - .5) * 60, r: 3 + DR() * 5, d: DR() }; });
const GRAINS = Array.from({ length: 140 }, () => ({ x0: 470 + DR() * 140, ph: DR(), lane: DR() }));
const SPRUCE = Array.from({ length: 70 }, () => ({ x: DR() < .5 ? DR() * 330 : 750 + DR() * 330, y: 80 + DR() * 1150, s: 26 + DR() * 26 }));
function spruceTop(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * .55, y + s * .5); c.lineTo(x - s * .55, y + s * .5); c.closePath(); c.fill(); }
function deltaPlate(c, t, k, slow) {
  // land + valley forest
  c.fillStyle = '#3f5a3a'; c.fillRect(0, 0, W, H);
  SPRUCE.forEach(s => spruceTop(c, s.x, s.y, s.s, '#22402b'));
  // reservoir (bottom)
  const rg = c.createLinearGradient(0, FANY - 60, 0, H); rg.addColorStop(0, '#4f8fc4'); rg.addColorStop(1, '#2a5c8c'); c.fillStyle = rg;
  c.beginPath(); c.moveTo(0, FANY + 10); for (let x = 0; x <= W; x += 40) c.lineTo(x, FANY + 10 + Math.sin(x / 90 + t) * 8); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  // river from the top down to the apex
  c.strokeStyle = ELBC; c.lineCap = 'round'; c.lineWidth = 90; c.beginPath(); c.moveTo(560, -40); c.bezierCurveTo(470, 260, 640, 520, APEX[0], APEX[1]); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 8; c.setLineDash([30, 60]); c.lineDashOffset = -t * 260; c.stroke(); c.setLineDash([]);
  // fan of shallow water
  c.fillStyle = 'rgba(80,170,190,.55)'; c.beginPath(); c.moveTo(APEX[0] - 50, APEX[1]); c.lineTo(20, FANY + 20); c.lineTo(W - 20, FANY + 20); c.lineTo(APEX[0] + 50, APEX[1]); c.closePath(); c.fill();
  // sandbars grow
  BARS.forEach(b => { const kk = clamp((k - b.d) / .45); if (kk <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(kk, kk); c.fillStyle = '#d9c38c'; c.beginPath(); c.ellipse(0, 0, b.rx, b.ry, 0, 0, 7); c.fill(); c.strokeStyle = '#b89c5e'; c.lineWidth = 3; c.stroke(); c.restore(); });
  // channels braid
  CHANNELS.forEach((ch, i) => { const u = clamp(k * 1.4 - i * .05); if (u <= 0) return; const n = Math.max(2, Math.ceil(ch.length * u)); c.strokeStyle = ELBC; c.lineWidth = 16; c.lineJoin = 'round'; c.beginPath(); ch.slice(0, n).forEach(([x, y], j) => j ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); });
  // marsh greens in
  MARSH.forEach(m => { const a = clamp((k - .45 - m.d * .3) * 3); if (a <= 0) return; c.globalAlpha = a; c.fillStyle = m.d > .5 ? '#7fae5a' : '#5d8f45'; c.beginPath(); c.arc(m.x, m.y, m.r, 0, 7); c.fill(); }); c.globalAlpha = 1;
  // sand and gravel: fast in the river, slowing near the reservoir, settling
  GRAINS.forEach(g => { const cyc = 1.6, p = ((t / cyc + g.ph) % 1); const y = M.lerp(150, FANY - 40, Math.pow(p, slow ? .55 : 1)); const x = g.x0 + (y > APEX[1] ? (g.lane - .5) * (y - APEX[1]) * 1.3 : Math.sin(y / 80) * 20); c.fillStyle = g.lane > .5 ? '#f1dfae' : '#c9b37f'; c.globalAlpha = .9; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }); c.globalAlpha = 1;
}

// ---------- drawn plate 2: spruce forest by the river, black bear (illustration) ----------
function bear(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#0d0d10';
  const sw = Math.sin(t * 7) * 14;
  [[-70, sw], [-40, -sw], [45, -sw], [75, sw]].forEach(([lx, d]) => { c.save(); c.translate(lx, 30); c.rotate(d / 100); M.rr(c, -14, 0, 28, 70, 10); c.fill(); c.restore(); });
  c.beginPath(); c.ellipse(0, 0, 110, 58, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(-20, -30, 60, 40, 0, 0, 7); c.fill(); // shoulder hump
  c.beginPath(); c.ellipse(118, -22, 44, 34, .2, 0, 7); c.fill(); // head
  c.beginPath(); c.ellipse(158, -10, 22, 14, .2, 0, 7); c.fill(); // snout
  c.beginPath(); c.arc(102, -52, 13, 0, 7); c.arc(128, -54, 13, 0, 7); c.fill(); // ears
  c.restore(); }
function forestPlate(c, t, k) {
  const s = M.lerp(1, 1.1, k); c.save(); c.translate(W / 2, 1100); c.scale(s, s); c.translate(-W / 2, -1100);
  const sky = c.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#1c3a63'); sky.addColorStop(.7, '#c98a5e'); sky.addColorStop(1, '#e9b27a'); c.fillStyle = sky; c.fillRect(-200, -200, W + 400, 1400);
  c.fillStyle = '#5a6b7e'; c.beginPath(); c.moveTo(-200, 1000); [[0, 900], [200, 820], [420, 900], [640, 800], [860, 890], [1080, 830], [1280, 920]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1280, 1200); c.lineTo(-200, 1200); c.closePath(); c.fill();
  c.fillStyle = '#2d4a33'; c.fillRect(-200, 1040, W + 400, 700);
  const r = M.rng(4); for (let i = 0; i < 26; i++) { const x = -120 + r() * (W + 240), h = 360 + r() * 420, yb = 1060 + r() * 60; if (x > 300 && x < 780 && r() < .7) continue; c.fillStyle = M.css(M.blend('#163222', '#24452e', r()), 1); for (let j = 0; j < 7; j++) { const yy = yb - h + j * h / 7, ww = 30 + j * (h / 22); c.beginPath(); c.moveTo(x, yy - 20); c.lineTo(x + ww, yy + h / 6); c.lineTo(x - ww, yy + h / 6); c.closePath(); c.fill(); } }
  // river (continuity: teal)
  c.fillStyle = ELBC; c.fillRect(-200, 1330, W + 400, 160); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 6; c.setLineDash([40, 70]); c.lineDashOffset = -t * 120; c.beginPath(); c.moveTo(-200, 1400); c.lineTo(W + 200, 1400); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#1f3a28'; c.fillRect(-200, 1490, W + 400, 600);
  bear(c, M.lerp(-160, 520, Math.min(1, t / 3.2)), 1215, 1.15, t);
  c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, fast dive from the whole city onto the Weaselhead (C1, M1); hook words on screen from frame 0
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? 1 : M.seg(t, 0, SPLIT, 'inOutCubic');
      CAM = camLerp({ x: -5000, y: -4200, z: .03 }, CAMS.weasel, k);
      baseMap(c, t, { elb: 1, weasel: THUMB ? 1 : .4 + .6 * k, glen: .3 });
      if (THUMB) return;
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 124, maxW: 920, highlight: ['river', 'delta'], every: .08 });
      frameText(c, []);
  } },
  // S0b WHAT: label + chip (C1, C2)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = camLerp(CAMS.weasel, { ...CAMS.weasel, z: .125 }, M.seg(t, 0, 1.5, 'outCubic'));
      baseMap(c, t, { elb: 1, weasel: 1, glen: .3 });
      lbl(c, [-5650, -7350], 'WEASELHEAD FLATS', { size: 56, color: GOLD });
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 124, maxW: 920, highlight: ['river', 'delta'] });
      chipIn(c, 'STARTED WITH A DAM', t, .15, CX, 700, { size: 58, bg: '#ffffff', color: '#0b1f3a' });
      frameText(c, []);
  } },
  // S1 WHERE: the Elbow lights and flows east into the reservoir (C3, M1)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp({ ...CAMS.weasel, z: .09 }, CAMS.river, M.seg(t, 0, 1, 'outCubic'));
      baseMap(c, t, { elb: M.seg(t, .1, sp * .6, 'inOutSine'), weasel: M.seg(t, sp * .1, sp * .3), glen: M.seg(t, sp * .55, sp * .8) });
      lbl(c, [-12500, -4700], 'ELBOW RIVER', { size: 52, color: '#8ff0ea', alpha: M.seg(t, sp * .3, sp * .45) });
      lbl(c, [-3300, -8600], 'GLENMORE', { size: 50, color: '#cfe6ff', alpha: M.seg(t, sp * .6, sp * .75) });
      lbl(c, [-3300, -8600], 'RESERVOIR', { size: 50, color: '#cfe6ff', dy: 56, alpha: M.seg(t, sp * .6, sp * .75) });
      lbl(c, [-5700, -4300], 'WEASELHEAD', { size: 52, color: GOLD, alpha: M.seg(t, sp * .1, sp * .25) });
      dark(c, 150, 600, .55);
      stamp(c, [['ELBOW ➜ RESERVOIR', 76, ELBC]], CX, 380, M.seg(t, sp * .5, sp * .5 + .3, 'outBack'), { color: ELBC });
      chipIn(c, 'SW CALGARY', t, .2, CX, 560, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      frameText(c, []);
  } },
  // S2a WHY: since the dam (1933) the current slows where it meets the reservoir (C2, C4)
  { dur: sc[2].sceneDur * S2CUT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      CAM = camLerp(CAMS.river, CAMS.mouth, M.seg(t, 0, 1.1, 'inOutCubic'));
      const flow = 70 * t - 30 * t * t / 2.6; // dashes decelerate
      baseMap(c, t, { elb: 1, weasel: .8, glen: .5, flow: Math.max(0, flow) * 1.4 });
      dark(c, 150, 640, .55);
      stamp(c, [['GLENMORE DAM', 76, GOLD], ['1933', 76, '#fff']], CX, 400, M.seg(t, .05, .35, 'outBack'));
      chipIn(c, 'THE RIVER SLOWS', t, .9, CX, 620, { size: 58, bg: ELBC, color: '#06101f' });
      frameText(c, []);
  } },
  // S2b RESULT: drawn delta: sand + gravel settle, sandbars, channels, marsh (C4, C5)
  { dur: sc[2].sceneDur * (1 - S2CUT), trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const d = sc[2].sceneDur * (1 - S2CUT);
      deltaPlate(c, t, M.seg(t, .1, d - .4, 'inOutSine'), true);
      dark(c, 150, 640, .6);
      chipIn(c, 'SAND + GRAVEL', t, .05, CX, 260, { size: 56, bg: '#f1dfae', color: '#06101f' });
      stamp(c, [['CHANNELS · SANDBARS', 70, GOLD], ['· MARSH ·', 70, '#9fe08a']], CX, 470, M.seg(t, d * .45, d * .45 + .3, 'outBack'));
      M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 });
  } },
  // S3 PAYOFF: spruce forest by the river, a black bear walks across (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      forestPlate(c, t, M.seg(t, 0, sc[3].sceneDur, 'outCubic'));
      dark(c, 150, 640, .55);
      chipIn(c, 'BLACK BEARS', t, .1, CX, 260, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['BEST CHANCE', 84, GOLD], ['IN A CITY PARK', 70, '#fff']], CX, 470, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'));
      M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      CAM = CAMS.weasel; baseMap(c, t, { elb: 1, weasel: 1, glen: .3 });
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you walked the Weaselhead? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['weaselhead?', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S2b = S2 + sc[2].sceneDur * S2CUT, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .3, sfx: 'ticks', dur: 1.6, gain: -15 }, { t: S1 + sc[1].speech * .3, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .5, sfx: 'stamp', gain: -8 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .1, sfx: 'stamp', gain: -7 }, { t: S2 + .95, sfx: 'pop', gain: -10 },
  { t: S2b - .1, sfx: 'whoosh', gain: -10 }, { t: S2b + .2, sfx: 'ticks', dur: 1.6, gain: -15 }, { t: S2b + sc[2].sceneDur * (1 - S2CUT) * .45, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .15, sfx: 'pop', gain: -10 }, { t: S3 + sc[3].speech * .45, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
