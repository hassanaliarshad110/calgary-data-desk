/* 2026-12-19 Calgary Right Now (kind 4, map reveal): "Is your street on the plow map?"
 * City of Calgary open data drawn as published: Snow and Ice Clearing Priority Routes (4v8s-3kss) over Street Centreline (4dx8-rtm5); snowmap.js made by build_data.py.
 * gold = Priority 1 (first), ice blue = Priority 2 (second), dark = other City streets, muted purple = provincial freeways (Deerfoot, ring road).
 * Lead identity Data Explainer + Civic real map. Full frame edge to edge, north up. The running light pulses are decorative, not plow tracking.
 * Every on-screen word and figure: packages/2026-12-19-RIGHTNOW-plow-map.md (audited).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const S = M.script([
  { text: "Is your street on Calgary's plow map? Snow is forecast Sunday night.", dur: 3.877 },
  { text: "In the City's plan, gold goes first: the busiest roads, within eighteen hours after the snow stops.", dur: 5.931 },
  { text: 'Blue is next, by thirty-six hours: bus routes and major community roads.', dur: 4.693 },
  { text: "Dark residential street? The City doesn't typically clear it.", dur: 3.664 },
  { text: 'And the sidewalk beside your property? Usually yours, within twenty-four hours after the snow stops.', dur: 6.011 },
  { text: 'Your street: gold, blue or dark?', dur: 2.176 },
], { lead: .2, gap: .15, tail: 1.4 });
const sc = S.scenes, G = window.GEO;
const GOLD = '#ffc233', BLUE = '#45d3ff', PURP = '#8f7fc4', DARK = '#48638a', INK = '#06101f', NAVY = '#081528';
const MAPSRC = 'Routes and streets: City of Calgary Open Data · Map data © OpenStreetMap contributors', PLAN = 'Source: City of Calgary · Priority Snow Plan';
const FC = 'Environment Canada forecast for Calgary · issued Sat Dec 19, 2026';
let P = null;
window.PRELOAD = () => new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'snowmap.js'; s.onload = async () => { build(); for (const w of [400, 500, 600, 700, 800, 900]) await document.fonts.load(w + ' 40px "Fira Sans"'); res(); }; s.onerror = rej; document.head.appendChild(s); });
const CELL = 2500;
function build() { // tile the lines so close-ups only draw what is in view
  P = {}; for (const k of ['st', 'prov', 'p1', 'p2']) { const tiles = {}; for (const l of window.SNOW[k]) {
    const key = Math.floor(l[0] / CELL) + ',' + Math.floor(l[1] / CELL); const T = tiles[key] || (tiles[key] = { path: new Path2D(), b: [1e9, 1e9, -1e9, -1e9] });
    for (let i = 0; i < l.length; i += 2) { const x = l[i], y = -l[i + 1]; i ? T.path.lineTo(x, y) : T.path.moveTo(x, y); T.b[0] = Math.min(T.b[0], x); T.b[1] = Math.min(T.b[1], y); T.b[2] = Math.max(T.b[2], x); T.b[3] = Math.max(T.b[3], y); } }
    P[k] = Object.values(tiles); }
  const bd = new Path2D(); (G.boundary[0] || []).forEach(r => { r.forEach(([x, y], i) => i ? bd.lineTo(x, -y) : bd.moveTo(x, -y)); bd.closePath(); }); P.bd = bd;
  const rv = new Path2D(); G.rivers.filter(r => /Bow|Elbow/.test(r.name)).forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rv.lineTo(x, -y) : rv.moveTo(x, -y)))); P.rv = rv;
  const wt = new Path2D(); G.water.forEach(w => w.polys.forEach(p => p.forEach(r => { r.forEach(([x, y], i) => i ? wt.lineTo(x, -y) : wt.moveTo(x, -y)); wt.closePath(); }))); P.wt = wt;
  const rd = new Path2D(); G.roads.forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rd.lineTo(x, -y) : rd.moveTo(x, -y)))); P.rd = rd;
}
let CAM = { x: -900, y: -2600, z: .038, sy: 930 };
const sp = (x, y) => [(x - CAM.x) * CAM.z + CX + 20, (CAM.y - y) * CAM.z + CAM.sy];
/** o: st, p1, p2, prov = alphas; r1, r2 = reveal radius in metres from downtown; flow = light pulses; hot = glow on the dark streets */
function map(c, t, o = {}) {
  const z = CAM.z, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1a31'); g.addColorStop(1, '#0c203c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + 20, CAM.sy); c.scale(z, z); c.translate(-CAM.x, CAM.y); c.lineCap = 'round'; c.lineJoin = 'round';
  const v = [CAM.x - (CX + 20) / z, -CAM.y - CAM.sy / z, CAM.x + (W - CX - 20) / z, -CAM.y + (H - CAM.sy) / z];
  const px = n => n / z, draw = (k, col, w, a, rad) => { if (a <= 0 || rad === 0) return; c.save(); if (rad && rad < 40000) { c.beginPath(); c.arc(0, 0, rad, 0, 7); c.clip(); }
    c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = w; for (const T of P[k]) if (T.b[2] > v[0] && T.b[0] < v[2] && T.b[3] > v[1] && T.b[1] < v[3]) c.stroke(T.path); c.restore(); };
  c.fillStyle = '#10294b'; c.fill(P.bd, 'evenodd'); c.strokeStyle = 'rgba(150,185,230,.45)'; c.lineWidth = px(2.5); c.stroke(P.bd);
  c.fillStyle = '#0a3350'; c.fill(P.wt, 'evenodd'); c.strokeStyle = '#0d4062'; c.lineWidth = Math.max(px(5), 90); c.stroke(P.rv);
  const big = Math.min(1, Math.max(0, (z - .05) / .12)), wS = M.lerp(px(1.35), px(6), big), w1 = M.lerp(px(4.2), px(13), big), w2 = M.lerp(px(3.2), px(11), big);
  draw('st', DARK, wS, (o.st ?? 1)); if (o.hot) draw('st', '#ffffff', wS * 1.25, o.hot);
  draw('prov', PURP, w1 * .85, o.prov ?? .85);
  const a1 = o.p1 ?? 1, a2 = o.p2 ?? 1, r1 = o.r1 ?? 1e6, r2 = o.r2 ?? 1e6;
  draw('p2', BLUE, w2 * 2.6, a2 * .16, r2); draw('p2', BLUE, w2, a2, r2); draw('p1', GOLD, w1 * 2.6, a1 * .2, r1); draw('p1', GOLD, w1, a1, r1);
  if (o.flow && z > .06) { // only in close-ups: at city scale it would wash out the gold
    c.setLineDash([px(26), px(230)]); c.lineDashOffset = -px(t * 260); draw(o.flow, '#ffffff', (o.flow === 'p1' ? w1 : w2) * .8, .95); c.setLineDash([]); }
  for (const [r, col] of [[r1, GOLD], [r2, BLUE]]) if (r > 0 && r < 32000) { c.globalAlpha = .5; c.strokeStyle = col; c.lineWidth = px(5); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.globalAlpha = 1; }
  c.restore();
}
const shadeTop = (c, a = .85, h = 760) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(6,14,28,${a})`); g.addColorStop(.6, `rgba(6,14,28,${a * .72})`); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
const north = (c, y = 1120) => M.text(c, 'N ↑', 900, y, { size: 44, weight: 800, color: '#fff' });
const src = (c, a, b) => { M.source(c, a, 40, 1500, { size: 22, maxW: 900 }); if (b) M.source(c, b, 40, 1536, { size: 22, maxW: 900 }); };
const chip = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .25, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y + (1 - k) * 24, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
const big = (c, s, t, t0, y, size, col) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; const q = M.lerp(1.5, 1, k); c.save(); c.translate(CX, y); c.scale(q, q); M.text(c, s, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col || '#fff', alpha: Math.min(1, k * 2), stroke: 10, strokeColor: INK }); c.restore(); };
const road = (c, s, x, y, t, t0, bg) => { const [a, b] = sp(x, y); chip(c, s, t, t0, b - 40, { x: a, size: 48, bg, color: INK }); };
const zoomTo = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)), sy: M.lerp(a.sy, b.sy, p) });
const CITY = { x: -1100, y: -3000, z: .042, sy: 930 }, CITY2 = { x: -900, y: -2700, z: .0475, sy: 940 };
const CORE = { x: 150, y: 250, z: .15, sy: 800 }, ACAD = { x: 1500, y: -9700, z: .13, sy: 800 }, TUSC = { x: -11750, y: 8900, z: .24, sy: 800 };

// ---------- drawn winter sidewalk (full bleed), shovel clears a strip ----------
function yard(c, t, p, cam) {
  c.save(); c.translate(W / 2, H / 2); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y);
  const g = c.createLinearGradient(0, -200, 0, 1000); g.addColorStop(0, '#0d2140'); g.addColorStop(1, '#3a5f93'); c.fillStyle = g; c.fillRect(-600, -400, 2300, 1500);
  // row of houses with snowy roofs
  [[-420, '#23395c'], [110, '#2b4670'], [700, '#233b60'], [1240, '#2b4670']].forEach(([x, col], i) => { c.fillStyle = col; c.fillRect(x, 560, 430, 420); c.beginPath(); c.moveTo(x - 40, 575); c.lineTo(x + 215, 370); c.lineTo(x + 470, 575); c.closePath(); c.fillStyle = '#e9f4ff'; c.fill(); c.beginPath(); c.moveTo(x - 10, 585); c.lineTo(x + 215, 412); c.lineTo(x + 440, 585); c.closePath(); c.fillStyle = col; c.fill();
    c.fillStyle = '#ffd27a'; c.fillRect(x + 60, 660, 110, 110); c.fillRect(x + 270, 660, 100, 110); c.fillStyle = col; c.fillRect(x + 111, 660, 8, 110); c.fillRect(x + 60, 711, 110, 8); c.fillStyle = '#14263f'; c.fillRect(x + 185, 800, 80, 180); });
  c.fillStyle = '#cfe2f5'; c.fillRect(-600, 960, 2300, 260); c.fillStyle = '#e9f4ff'; c.beginPath(); c.moveTo(-600, 990); for (let x = -600; x <= 1700; x += 50) c.lineTo(x, 975 + Math.sin(x * .011) * 14); c.lineTo(1700, 1100); c.lineTo(-600, 1100); c.fill();
  // sidewalk: snow covered, then clear slabs behind the shovel
  const y0 = 1100, y1 = 1330, sx = M.lerp(-250, 1500, p); c.fillStyle = '#f7fbff'; c.fillRect(-600, y0, 2300, y1 - y0);
  c.save(); c.beginPath(); c.rect(-600, y0 + 14, sx + 600, y1 - y0 - 28); c.clip(); c.fillStyle = '#8f9dae'; c.fillRect(-600, y0, 2300, 300); c.strokeStyle = '#6d7b8d'; c.lineWidth = 7; for (let x = -600; x < 1700; x += 190) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x - 26, y1); c.stroke(); } c.restore();
  c.fillStyle = '#dcebfa'; c.fillRect(-600, y1 - 14, 2300, 110); c.fillStyle = '#50627b'; c.fillRect(-600, y1 + 90, 2300, 40); c.fillStyle = '#33445c'; c.fillRect(-600, y1 + 130, 2300, 900); c.fillStyle = 'rgba(233,244,255,.75)'; c.fillRect(-600, y1 + 130, 2300, 70);
  // snow pile + shovel
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(sx + 60, y1 - 60, 120, 85, 0, Math.PI, 0); c.fill(); c.beginPath(); c.ellipse(sx + 85, y1 - 62, 95, 60, 0, 0, 7); c.fill();
  c.save(); c.translate(sx, y1 - 70); c.rotate(-.62); c.fillStyle = '#b5803f'; c.fillRect(-13, -520, 26, 440); c.fillStyle = '#2a3648'; c.fillRect(-62, -550, 124, 34); c.restore();
  c.save(); c.translate(sx, y1 - 70); c.rotate(-.18); c.fillStyle = '#e5484d'; M.rr(c, -30, -130, 62, 200, 20); c.fill(); c.fillStyle = '#b8353a'; c.fillRect(22, -120, 12, 184); c.restore();
  c.restore(); M.weather(c, 'snow', t, W, H, { count: 60, speed: .5, wind: 20, seed: 5 });
}
const d0a = 2.3, d1a = 2.3, d1b = 1.55, d2a = 2.35, d3a = 1.85, d4a = 2.15, d4b = 1.35;
const shots = [
  // S0a HOOK: the whole lit map at frame 0, pushing in
  { dur: THUMB ? 5 : d0a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, THUMB ? 0 : M.seg(t, 0, d0a, 'outCubic')); CAM.sy += 90; map(c, t, {}); M.weather(c, 'snow', t, W, H, { count: 170, speed: 1.6, wind: 120, seed: 4 }); shadeTop(c, .92, 900);
      M.kinetic(c, 'Is your street on the plow map?', THUMB ? 9 : t, CX, 260, { t0: -.5, size: 142, maxW: 900, every: .05, highlight: ['plow', 'map'], accent: GOLD });
      if (THUMB) { chip(c, 'SNOW SUN NIGHT · FORECAST', 9, 0, 1300, { size: 58, bg: '#fff', color: INK }); } else { north(c); src(c, MAPSRC); } } },
  // S0b SNOW: forecast (C1)
  { dur: sc[0].sceneEnd - d0a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { CAM = zoomTo({ x: 0, y: 0, z: .07, sy: 900 }, { x: 0, y: 0, z: .085, sy: 900 }, M.seg(t, 0, 2.2)); map(c, t, {}); c.fillStyle = 'rgba(8,20,40,.62)'; c.fillRect(0, 0, W, H);
      M.weather(c, 'snow', t, W, H, { count: 620, speed: 2.2, wind: 190, seed: 11 }); big(c, 'SNOW', t, .02, 640, 300); chip(c, 'FORECAST', t, .25, 400, { size: 52, bg: '#b58cff', color: INK }); chip(c, 'SUN NIGHT, DEC 20', t, .35, 850, { size: 66, bg: '#fff', color: INK }); src(c, FC, MAPSRC); } },
  // S1a GOLD spreads from downtown (C2)
  { dur: d1a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, M.seg(t, 0, d1a)); CAM.sy += 60; map(c, t, { p2: 0, r1: 800 + 30000 * M.seg(t, .25, 2.1, 'inOutCubic'), prov: .55 }); shadeTop(c, .8, 560);
      chip(c, "CITY'S PLAN", t, .05, 270, { size: 58, bg: '#fff', color: INK }); chip(c, '1ST: GOLD', t, .9, 385, { size: 76, bg: GOLD, color: INK }); north(c); src(c, MAPSRC, PLAN); } },
  // S1b the core (C2, C8)
  { dur: d1b, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { CAM = zoomTo({ ...CORE, z: .11 }, CORE, M.seg(t, 0, d1b, 'outCubic')); map(c, t, { p2: 0, flow: 'p1' }); shadeTop(c, .8, 520);
      chip(c, 'BUSIEST ROADS', t, .05, 290, { size: 70, bg: GOLD, color: INK }); road(c, 'MEMORIAL DR', -1150, 1150, t, .15, '#fff'); road(c, 'DOWNTOWN', -100, 150, t, .3, '#fff'); road(c, 'MACLEOD TR', 1050, -1250, t, .45, '#fff'); north(c); src(c, MAPSRC, PLAN); } },
  // S1c 18 HOURS over the gold network + purple key (C2, C7)
  { dur: sc[1].sceneDur - d1a - d1b, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY2, CITY, M.seg(t, 0, 2.4)); CAM.sy += 70; map(c, t, { p2: 0, flow: 'p1' }); shadeTop(c, .9, 820);
      big(c, '18 HOURS', t, .0, 430, 200, GOLD); chip(c, 'AFTER THE SNOW STOPS', t, .5, 560, { size: 60, bg: '#fff', color: INK }); chip(c, "CITY'S PLAN", t, 0, 225, { size: 50, bg: '#fff', color: INK });
      chip(c, "PURPLE = THE PROVINCE'S", t, .3, 1010, { size: 50, bg: '#b3a4e6', color: INK }); chip(c, '(DEERFOOT, STONEY)', t, .4, 1100, { size: 50, bg: '#b3a4e6', color: INK }); src(c, MAPSRC, PLAN); } },
  // S2a BLUE joins, 36 HOURS (C3)
  { dur: d2a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, M.seg(t, 0, d2a)); CAM.sy += 70; map(c, t, { p1: .55, r2: 800 + 30000 * M.seg(t, .1, 1.7, 'inOutCubic') }); shadeTop(c, .9, 820);
      chip(c, "CITY'S PLAN", t, 0, 225, { size: 50, x: 300, bg: '#fff', color: INK }); chip(c, '2ND: BLUE', t, .1, 218, { size: 58, x: 720, bg: BLUE, color: INK }); big(c, '36 HOURS', t, .95, 445, 200, BLUE); chip(c, 'AFTER THE SNOW STOPS', t, 1.2, 575, { size: 60, bg: '#fff', color: INK }); north(c); src(c, MAPSRC, PLAN); } },
  // S2b Acadia Drive close-up (C3, C8); follow pill sits above
  { dur: sc[2].sceneDur - d2a, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { CAM = zoomTo({ ...ACAD, z: .09 }, ACAD, M.seg(t, 0, 2.4, 'outCubic')); map(c, t, { p1: .6, flow: 'p2' }); shadeTop(c, .8, 620);
      chip(c, 'BUS + COMMUNITY ROUTES', t, .1, 370, { size: 62, bg: BLUE, color: INK }); road(c, 'ACADIA DR', 2114, -9621, t, .3, '#fff'); north(c); src(c, MAPSRC, PLAN); } },
  // S3a dive to dark residential streets (C4, C8)
  { dur: d3a, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { CAM = zoomTo({ ...TUSC, z: .1 }, TUSC, M.seg(t, 0, d3a, 'outCubic')); map(c, t, { p1: .5, p2: .5, hot: .25 + .6 * M.seg(t, .3, .8) * (1 - .5 * M.seg(t, 1.2, 1.8)) }); shadeTop(c, .8, 640); big(c, 'DARK?', t, .05, 400, 220); road(c, 'TUSCANY', -11750, 9000, t, .4, '#fff'); north(c); src(c, MAPSRC, PLAN); } },
  // S3b stamp (C4)
  { dur: sc[3].sceneDur - d3a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { CAM = zoomTo(TUSC, { ...TUSC, z: .3 }, M.seg(t, 0, 2)); map(c, t, { p1: .35, p2: .35, hot: .35 }); M.weather(c, 'snow', t, W, H, { count: 240, speed: 1, wind: 40, seed: 6 }); c.fillStyle = 'rgba(6,14,28,.45)'; c.fillRect(0, 0, W, H);
      c.save(); c.translate(CX, 700); c.rotate(-.06 * M.seg(t, .1, .4, 'outBack')); c.translate(-CX, 0); big(c, 'NOT TYPICALLY', t, .1, -75, 126); big(c, 'CLEARED', t, .25, 75, 190, GOLD); c.restore();
      chip(c, 'RUTS LEVELLED AS NEEDED', t, .7, 960, { size: 58, bg: '#fff', color: INK }); src(c, MAPSRC, PLAN); } },
  // S4a-c the sidewalk (C5)
  { dur: d4a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { yard(c, t, .2 + .12 * M.seg(t, .3, d4a), { x: 540, y: M.lerp(900, 960, M.seg(t, 0, d4a)), z: 1.02 }); shadeTop(c, .8, 620); chip(c, 'YOUR SIDEWALK, USUALLY', t, .3, 300, { size: 62, bg: '#fff', color: INK }); src(c, PLAN); } },
  { dur: d4b, trans: { kind: 'cut' }, draw: (c, t) => { yard(c, t + 2, M.lerp(.32, .62, M.seg(t, 0, d4b)), { x: M.lerp(360, 640, M.seg(t, 0, d4b)), y: 1100, z: 1.5 }); shadeTop(c, .85, 620); chip(c, 'YOUR SIDEWALK, USUALLY', t, -1, 300, { size: 62, bg: '#fff', color: INK }); src(c, PLAN); } },
  { dur: sc[4].sceneDur - d4a - d4b, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => { yard(c, t + 4, M.lerp(.62, 1.08, M.seg(t, 0, 2.2)), { x: 540, y: 960, z: 1.06 }); shadeTop(c, .75, 900);
      big(c, '24 HOURS', t, .0, 445, 200, GOLD); chip(c, 'AFTER THE SNOW STOPS', t, .5, 575, { size: 60, bg: '#fff', color: INK }); chip(c, 'YOUR SIDEWALK, USUALLY', t, -1, 240, { size: 50, bg: '#fff', color: INK }); src(c, PLAN); } },
  // S5 closer over the whole map; held 1.4 s after the voice, no end card
  { dur: sc[5].sceneDur, draw: (c, t) => { CAM = zoomTo(CITY2, CITY, M.seg(t, 0, 3.5)); map(c, t, { flow: 'p1' }); c.fillStyle = 'rgba(6,14,28,.5)'; c.fillRect(0, 0, W, H);
      const word = (s, x, y, col, t0, size = 150) => { const k = M.seg(t, t0, t0 + .28, 'outBack'); if (k > 0) { c.save(); c.translate(x, y); c.scale(M.lerp(1.5, 1, k), M.lerp(1.5, 1, k)); M.text(c, s, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col, alpha: Math.min(1, k * 2), stroke: 8, strokeColor: INK }); c.restore(); } };
      word('YOUR STREET:', CX, 500, '#fff', 0, 124);
      word('GOLD,', CX - 225, 690, GOLD, .7, 160); word('BLUE', CX + 235, 690, BLUE, 1.15, 160); word('OR DARK?', CX, 870, '#c3d4ee', 1.5, 160);
      M.text(c, 'Drop your thoughts below 👇', CX, 1060, { size: 58, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, 1.7, 2.1) }); M.text(c, 'calgaryinsight.ca', CX, 1160, { size: 44, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, 1.8, 2.2) }); src(c, MAPSRC); } },
];
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .12, grain: 0 }, scenes: shots, overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < shots.length - 1) M.header(c, window.LOGO, W, H);
  const st = window.FILM.starts[6]; M.followPill(c, (t - st - .25) / 2, W, H);
  if (info.index < shots.length - 1) M.caption(c, S.captionAt(t), W, H);
} });
window.CUES = (() => { const s = window.FILM.starts, q = [{ t: 0, sfx: 'impact', gain: -4 }, { t: .3, sfx: 'ticks', dur: .6, gain: -16 }];
  s.slice(1).forEach((x, i) => q.push({ t: x - .12, sfx: 'whoosh', gain: -11 }));
  q.push({ t: s[1], sfx: 'wind', dur: 2.2, gain: -14 }, { t: s[1] + .05, sfx: 'thud', gain: -6 }, { t: s[2] + .25, sfx: 'riser', dur: 1.7, gain: -15 }, { t: s[2] + .95, sfx: 'pop', gain: -8 }, { t: s[3] + .2, sfx: 'pop', gain: -11 }, { t: s[4] + .05, sfx: 'impact', gain: -7 }, { t: s[5] + .1, sfx: 'riser', dur: 1.4, gain: -16 }, { t: s[5] + 1, sfx: 'impact', gain: -8 }, { t: s[6] + .35, sfx: 'ping', gain: -10 }, { t: s[7] + .1, sfx: 'thud', gain: -8 }, { t: s[8] + .2, sfx: 'stamp', gain: -6 }, { t: s[10] + .1, sfx: 'whoosh', gain: -12 }, { t: s[11] + .05, sfx: 'impact', gain: -8 }, { t: s[12] + .7, sfx: 'pop', gain: -9 }, { t: s[12] + 1.15, sfx: 'pop', gain: -9 }, { t: s[12] + 1.5, sfx: 'thud', gain: -8 });
  return q.filter(x => x.t >= 0).sort((a, b) => a.t - b.t); })();
