/* 2026-12-12 PM fun fact: "Calgary's CTrain runs on the wind." (Ride the Wind, 2001)
 * Lead identity Data Explainer (kinetic hook, counter, stamps, chips) + Civic-style real map (CTrain lines from motion/geo, north up)
 * + Storyteller drawn plate (side-on dusk prairie: red-and-white CTrain, white three-blade turbines, faint Rockies).
 * Continuity: the same CTrain silhouette moving left to right; turbines always clockwise. Full frame on every scene (0d rule 7).
 * Every on-screen fact maps to the audited claims table (packages/2026-12-12-PM-ctrain-runs-on-wind.md, C1-C5, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.2, 3.6, 3.0, 5.6, 4.4, 4.2];
const S = M.script([
  { text: 'Calgary\'s CTrain runs on the wind.', dur: DURS[0] },
  { text: 'It started in two thousand one, with a project called Ride the Wind.', dur: DURS[1] },
  { text: 'Twelve new wind turbines went up in southern Alberta.', dur: DURS[2] },
  { text: 'The trains don\'t plug straight into the turbines. Instead, enough wind power is bought to match what they use.', dur: DURS[3] },
  { text: 'Calgary Transit says it\'s the only light rail system in North America powered by wind.', dur: DURS[4] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .1, tail: .6 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: Calgary Transit · Metro Magazine (2001) · The Canadian Encyclopedia';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, RED = '#c62828';
const HOOK = 'The CTrain runs on wind';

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

// ---------- the prairie plate (side-on; camera zoom s about (540, 1100)) ----------
let PC = { s: 1, x: 0, y: 0 };
const X = x => (x - 540 - PC.x) * PC.s + 540, Y = y => (y - 1100 - PC.y) * PC.s + 1100, L = v => v * PC.s;
const HORIZON = 1120, TRACK = 1330;
// 12 turbines (x, base y, height); the first three are the hero turbines of the hook
const TURB = [[250, 1150, 420], [620, 1135, 360], [900, 1160, 440], [80, 1128, 250], [420, 1124, 230], [760, 1126, 250], [1010, 1122, 220],
  [170, 1121, 170], [340, 1120, 160], [540, 1121, 170], [690, 1119, 150], [860, 1120, 160]];
function turbine(c, x, yb, h, ang, k = 1) {
  if (k <= 0) return; const hh = h * M.ease.outBack(Math.min(1, k)); const hx = X(x), hy = Y(yb - hh);
  c.save(); c.globalAlpha = Math.min(1, k * 2);
  c.strokeStyle = '#eef2f6'; c.lineCap = 'round'; c.lineWidth = L(Math.max(5, h * .035)); c.beginPath(); c.moveTo(X(x), Y(yb)); c.lineTo(hx, hy); c.stroke();
  const bl = L(h * .46); c.fillStyle = '#f7f9fb';
  for (let i = 0; i < 3; i++) { const a = ang + i * 2.0944; c.save(); c.translate(hx, hy); c.rotate(a);
    c.beginPath(); c.moveTo(0, -L(h * .02)); c.quadraticCurveTo(bl * .5, -L(h * .045), bl, 0); c.quadraticCurveTo(bl * .5, L(h * .012), 0, L(h * .02)); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle = '#d9dee5'; c.beginPath(); c.arc(hx, hy, L(h * .03), 0, 7); c.fill(); c.restore();
}
function ctrain(c, x0, t) {
  // two-car red-and-white light rail vehicle pair, side view, nose to the right; x0 = rear
  const y = TRACK, car = 420, gap = 14, ht = 118;
  // overhead wire + pantograph
  c.strokeStyle = '#2b2f36'; c.lineWidth = L(3); c.beginPath(); c.moveTo(0, Y(y - ht - 60)); c.lineTo(W, Y(y - ht - 60)); c.stroke();
  for (let j = 0; j < 2; j++) { const bx = x0 + j * (car + gap) + car * .5;
    c.strokeStyle = '#3a3f47'; c.lineWidth = L(4); c.beginPath(); c.moveTo(X(bx - 30), Y(y - ht)); c.lineTo(X(bx), Y(y - ht - 58)); c.lineTo(X(bx + 30), Y(y - ht)); c.stroke(); }
  for (let j = 0; j < 2; j++) { const x = x0 + j * (car + gap);
    M.rr(c, X(x), Y(y - ht), L(car), L(ht), L(j ? 30 : 14)); c.fillStyle = '#f3f4f6'; c.fill();
    c.fillStyle = RED; c.fillRect(X(x), Y(y - ht * .42), L(car), L(ht * .3));
    c.fillStyle = '#1b2533'; for (let w = 0; w < 5; w++) { M.rr(c, X(x + 26 + w * 78), Y(y - ht * .9), L(60), L(ht * .38), L(8)); c.fill(); }
    c.fillStyle = '#2a2e35'; [70, car - 70].forEach(wx => { c.beginPath(); c.arc(X(x + wx), Y(y + 4), L(20), 0, 7); c.fill(); }); }
  // nose window + headlight
  const nx = x0 + 2 * car + gap; c.fillStyle = '#1b2533'; c.beginPath(); c.moveTo(X(nx - 40), Y(y - ht * .9)); c.lineTo(X(nx - 4), Y(y - ht * .78)); c.lineTo(X(nx - 4), Y(y - ht * .52)); c.lineTo(X(nx - 40), Y(y - ht * .52)); c.closePath(); c.fill();
  c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(X(nx - 12), Y(y - ht * .2), L(8), 0, 7); c.fill();
  M.text(c, 'CTRAIN', X(x0 + car * .5), Y(y - ht * .4) - L(4), { size: L(34), weight: 800, align: 'center', color: '#fff', shadow: false });
}
function plate(c, t, o = {}) {
  // sky to every edge
  const g = c.createLinearGradient(0, 0, 0, HORIZON); g.addColorStop(0, '#0d2244'); g.addColorStop(.55, '#2d5a8a'); g.addColorStop(1, '#f0b37a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // Rockies, faint, on the western horizon
  c.fillStyle = 'rgba(70,90,130,.55)'; c.beginPath(); c.moveTo(0, Y(HORIZON));
  [[0, 1040], [90, 990], [170, 1050], [260, 975], [360, 1045], [450, 1000], [560, 1060], [650, 1010], [760, 1070], [880, 1030], [1080, 1080]].forEach(([x, y]) => c.lineTo(X(x), Y(y)));
  c.lineTo(W, Y(HORIZON)); c.closePath(); c.fill();
  // prairie
  const pg = c.createLinearGradient(0, Y(HORIZON), 0, H); pg.addColorStop(0, '#8b8a4e'); pg.addColorStop(1, '#4e5a2e'); c.fillStyle = pg; c.fillRect(0, Y(HORIZON), W, H - Y(HORIZON));
  const r = M.rng(9); c.fillStyle = 'rgba(60,66,30,.35)'; for (let i = 0; i < 160; i++) { const x = r() * W, y = HORIZON + 20 + r() * 700; c.fillRect(X(x), Y(y), L(30), L(4)); }
  // turbines (o.n visible, o.pop = progress 0..12 for pop-in)
  const n = o.n ?? 3, sp = o.spin ?? 2.2;
  TURB.slice(0, n).map((tb, i) => [tb, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([[x, yb, h], i]) => {
    const k = o.pop == null ? 1 : Math.min(1, Math.max(0, o.pop - i)); turbine(c, x, yb, h, t * sp + i * 1.3, k); });
  // power line from the turbines to a grid of pylons (o.grid 0..1)
  if (o.grid > 0) { const pts = [[120, 1250], [380, 1240], [640, 1250], [900, 1240]]; c.strokeStyle = '#e8e3d2'; c.lineWidth = L(5);
    pts.forEach(([x, y], i) => { const k = M.seg(o.grid, i * .2, i * .2 + .3); if (k <= 0) return; c.save(); c.globalAlpha = k;
      c.beginPath(); c.moveTo(X(x - 26), Y(y)); c.lineTo(X(x), Y(y - 120)); c.lineTo(X(x + 26), Y(y)); c.moveTo(X(x - 36), Y(y - 100)); c.lineTo(X(x + 36), Y(y - 100)); c.stroke(); c.restore();
      if (i) { const [px, py] = pts[i - 1]; c.save(); c.globalAlpha = k; c.strokeStyle = GOLD; c.lineWidth = L(4); c.beginPath(); c.moveTo(X(px), Y(py - 100)); c.quadraticCurveTo(X((px + x) / 2), Y(py - 70), X(x), Y(y - 100)); c.stroke(); c.restore(); } }); }
  // track
  c.fillStyle = '#5c5f63'; c.fillRect(0, Y(TRACK + 22), W, L(14)); c.fillStyle = '#3d4044'; for (let x = 0; x < W / PC.s + 80; x += 40) c.fillRect(X(x), Y(TRACK + 30), L(20), L(10));
  if (o.train != null) ctrain(c, o.train, t);
  if (o.dim) { c.fillStyle = `rgba(8,20,40,${o.dim})`; c.fillRect(0, 0, W, H); }
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], lrt: [] };
const OUTER = (G.boundary || []).map(p => p[0]);
const LRT = G.lrt || [];
let CAM = { x: 0, y: 0, z: .02 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
function mapScene(c, t, draw, pulse = 0) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = 'rgba(207,213,204,.95)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  (G.rivers || []).forEach(rv => (rv.lines || []).forEach(l => { c.beginPath(); l.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.strokeStyle = 'rgba(70,130,190,.7)'; c.lineWidth = 4; c.stroke(); }));
  [[18, 'rgba(242,182,50,.28)'], [8, RED]].forEach(([lw, col]) => { c.strokeStyle = col; c.lineWidth = lw + (lw > 10 ? 10 * pulse : 0); c.lineCap = 'round'; c.lineJoin = 'round';
    LRT.forEach(l => { const n = Math.max(2, Math.ceil(l.length * Math.min(1, draw))); c.beginPath(); l.slice(0, n).forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }); });
  M.text(c, 'N ↑', 900, 1240, { size: 40, weight: 800, color: '#fff', stroke: 6, strokeColor: '#06101f' });
}
const CITY0 = { x: 0, y: 6000, z: .0205 }, CITY1 = { x: 0, y: 7000, z: .0165 };

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, the CTrain already moving past spinning turbines; hook on screen from frame 0 (C1)
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? .55 : M.seg(t, 0, SPLIT, 'outCubic');
      PC = { s: M.lerp(1.0, 1.12, k), x: 0, y: 60 }; plate(c, t, { n: 3, train: M.lerp(-420, 60, THUMB ? .7 : M.seg(t, 0, SPLIT, 'outSine')) });
      if (!THUMB) for (let i = 0; i < 6; i++) { const y = Y(TRACK - 20 - i * 18), x = X(M.lerp(-420, 60, M.seg(t, 0, SPLIT, 'outSine'))) - 30 - i * 40; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 160, y); c.lineTo(x, y); c.stroke(); }
      if (THUMB) return;
      dark(c, 130, 640, .6);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 150, maxW: 900, highlight: ['wind'], every: .08 });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S0b WHERE: real map, CTrain lines draw outward across Calgary (C1, M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp(CITY0, CITY1, M.seg(t, 0, d, 'inOutCubic'));
      mapScene(c, t, M.seg(t, 0, d * .9, 'outCubic'));
      dark(c, 130, 640, .6);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 150, maxW: 900, highlight: ['wind'] });
      chipIn(c, 'CTRAIN LINES', t, d * .4, CX, 650, { size: 56, bg: RED, color: '#ffffff' });
      M.source(c, MAPC, 60, 1480, { size: 20 });
  } },
  // S1 WHEN: map holds, lines pulse; RIDE THE WIND stamp, 2001, Calgary Transit (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech; CAM = camLerp(CITY1, { x: 0, y: 7400, z: .0158 }, M.seg(t, 0, sc[1].sceneDur, 'inOutSine'));
      mapScene(c, t, 1, .5 + .5 * Math.sin(t * 5));
      dark(c, 150, 860, .66);
      chipIn(c, '2001', t, .1, CX, 225, { size: 72, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['RIDE THE', 104, '#fff'], ['WIND', 130, GOLD]], CX, 530, M.seg(t, sp * .5, sp * .5 + .3, 'outBack'));
      chipIn(c, 'CALGARY TRANSIT', t, sp * .7, CX, 715, { size: 56, bg: GOLD, color: '#0b1f3a' });
      M.source(c, MAPC + ' · ' + SRC, 60, 1480, { size: 20, maxW: 900 });
  } },
  // S2 HOW MUCH: twelve turbines pop up on the prairie, counter lands on exactly 12 (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[2].sceneDur, pop = M.seg(t, .15, d - .4, 'linear') * 12;
      PC = { s: M.lerp(1.05, .98, M.seg(t, 0, d)), x: 0, y: 40 }; plate(c, t, { n: 12, pop, spin: 1.6 });
      dark(c, 130, 720, .66);
      M.counter(c, 12, M.seg(t, .15, d - .4, 'linear'), CX, 210, { size: 200, ease: 'linear', decimals: 0 });
      M.text(c, 'NEW TURBINES', CX, 440, { size: 84, weight: 800, align: 'center', color: GOLD });
      chipIn(c, 'SOUTHERN ALBERTA', t, sc[2].speech * .55, CX, 590, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S3 HOW IT WORKS: turbines -> grid; a break before the train (not wired directly); then two equal bars (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const sp = sc[3].speech, half = sp * .45, d = sc[3].sceneDur;
      PC = { s: .98, x: 0, y: 40 }; plate(c, t, { n: 12, spin: 1.6, grid: M.seg(t, 0, half * .8), train: M.lerp(300, 330, M.seg(t, 0, d)) });
      // the gap between the grid and the train's wire
      const gk = M.seg(t, half * .55, half * .55 + .3, 'outBack');
      if (gk > 0 && t < half + .6) { const gx = X(940), gy = Y(1140); c.save(); c.globalAlpha = Math.min(1, gk) * (1 - M.seg(t, half + .2, half + .6)); c.strokeStyle = '#ff5252'; c.lineWidth = 12; c.lineCap = 'round';
        c.beginPath(); c.moveTo(gx - 34, gy - 34); c.lineTo(gx + 34, gy + 34); c.moveTo(gx + 34, gy - 34); c.lineTo(gx - 34, gy + 34); c.stroke(); c.restore(); }
      dark(c, 130, 880, .7);
      const a1 = 1 - M.seg(t, half + .1, half + .4);
      if (a1 > 0) { c.save(); c.globalAlpha = a1; chipIn(c, 'NOT WIRED DIRECTLY', t, .15, CX, 300, { size: 64, bg: '#ffffff', color: '#0b1f3a' }); c.restore(); }
      const bk = M.seg(t, half + .3, sp - 1.0, 'inOutCubic');
      if (bk > 0) { const base = 800, hh = 380 * bk;
        [[CX - 170, 'TRAINS USE', RED], [CX + 170, 'WIND BOUGHT', GOLD]].forEach(([x, lab, col]) => {
          c.fillStyle = col; M.rr(c, x - 110, base - hh, 220, hh, 14); c.fill();
          M.text(c, lab, x, base + 14, { size: 50, weight: 800, align: 'center', color: '#fff' }); });
        chipIn(c, 'SAME AMOUNT', t, sp - 1.0, CX, 250, { size: 66, bg: GOLD, color: '#0b1f3a' });
        if (bk >= 1) { c.strokeStyle = '#fff'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(CX - 300, 420); c.lineTo(CX + 300, 420); c.stroke(); c.setLineDash([]); } }
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S4 WHY IT'S SPECIAL: the train passes; attributed stamp (C5)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech, d = sc[4].sceneDur;
      PC = { s: M.lerp(1.0, 1.1, M.seg(t, 0, d)), x: 0, y: 60 }; plate(c, t, { n: 12, spin: 1.6, train: M.lerp(-200, 260, M.seg(t, 0, d, 'outSine')) });
      dark(c, 130, 820, .66);
      stamp(c, [['THE ONLY ONE IN', 84, '#fff'], ['NORTH AMERICA', 104, GOLD]], CX, 420, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'));
      chipIn(c, 'SAYS CALGARY TRANSIT', t, .15, CX, 660, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration · Source: Calgary Transit', 60, 1480, { size: 20 });
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      PC = { s: 1.1, x: 0, y: 60 }; plate(c, t, { n: 12, spin: 1.6, train: 260, dim: .8 });
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, sp = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .15, sfx: 'pop', gain: -11 }, { t: s(1) + sp(1) * .5, sfx: 'stamp', gain: -6 }, { t: s(1) + sp(1) * .7, sfx: 'pop', gain: -11 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .2, sfx: 'ticks', dur: sc[2].sceneDur - .7, gain: -16 }, { t: s(2) + sc[2].sceneDur - .4, sfx: 'impact', gain: -7 }, { t: s(2) + sp(2) * .55, sfx: 'pop', gain: -11 },
  { t: s(3) - .1, sfx: 'whoosh', gain: -12 }, { t: s(3) + .15, sfx: 'pop', gain: -11 }, { t: s(3) + sp(3) * .25, sfx: 'pop', gain: -9 }, { t: s(3) + sp(3) - 1.0, sfx: 'impact', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -10 }, { t: s(4) + .15, sfx: 'pop', gain: -11 }, { t: s(4) + sp(4) * .45, sfx: 'stamp', gain: -6 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
