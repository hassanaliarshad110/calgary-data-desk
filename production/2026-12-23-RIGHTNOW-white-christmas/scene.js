/* 2026-12-23 Calgary Right Now (kind 1, weather people feel): "Christmas needs two centimetres. Calgary has eighteen."
 * ECCC: a white Christmas = 2 cm or more of snow on the ground on Christmas morning (7 a.m. EST = 6 AM ABT); Calgary 61% white 1955-2024.
 * ECCC/NAV CANADA SWOB, Calgary International, 2026-12-23 12:00Z (6 AM ABT): snow depth 18 cm.
 * ECCC Calgary forecast issued 4:00 PM ABT Dec 23: Thursday high plus 2 (sunny/clearing); Friday Dec 25 sunny, high minus 1.
 * Lead identity Data Explainer (counter slams, kinetic hook, icon array, day cards) + Civic map (real city limits, airport pin).
 * Continuity: snow and 18 cm white/ice blue; the 2 cm white-Christmas rule always gold. Full frame edge to edge, nothing boxed (0d rule 7).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-23-RIGHTNOW-white-christmas.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=$(cat durs_param.txt) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.2, 6.1, 2.7, 3.0, 4.4, 3.3, 4.3];
const S = M.script([
  { text: 'Christmas needs two centimetres. Calgary has eighteen.', dur: DURS[0] },
  { text: 'Environment Canada counts a white Christmas when at least two centimetres of snow is on the ground on Christmas morning.', dur: DURS[1] },
  { text: 'At the airport early this morning, there were eighteen.', dur: DURS[2] },
  { text: 'About six in ten Calgary Christmases have been white.', dur: DURS[3] },
  { text: 'The forecast: plus two on Thursday, then a sunny Christmas Day at minus one.', dur: DURS[4] },
  { text: 'It only counts if the snow is still there on Christmas morning.', dur: DURS[5] },
  { text: 'Snow for Christmas: love it or hate it? Drop your thoughts below.', dur: DURS[6] },
], { lead: .25, gap: .12, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, ICE = '#9fdcff', NAVY = '#0a1628', STEEL = '#2b3a4f', PURP = '#b58cff';
const OBS = 'Environment Canada / NAV CANADA observation, Calgary International, Dec 23, 2026, 6 AM Alberta time';
const HIST = 'Environment Canada, Historical Christmas snowfall data';
const HIST61 = 'Environment Canada, Historical Christmas snowfall data (1955-2024)';
const FC = 'Environment Canada forecast for Calgary · issued Dec 23, 2026, 4 PM Alberta time';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
const src = (c, s) => M.source(c, s, 40, 1500, { size: 20, maxW: 1000 });

// ---------- night snow world (full frame) ----------
function nightSky(c, t, dawn = 0) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgb(' + M.blend('#07111f', '#2a3f66', dawn) + ')'); g.addColorStop(.6, 'rgb(' + M.blend('#13284a', '#c98a6b', dawn) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#2b3a4f', '#f2c79a', dawn) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (dawn <= 0) { c.save(); for (let i = 0; i < 70; i++) { const x = (i * 397) % W, y = (i * 211) % 900, a = .25 + .5 * Math.abs(Math.sin(t * 1.3 + i)); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, 3, 3); } c.restore(); }
}
function skyline(c, a, y0 = 0) {
  c.fillStyle = `rgba(10,16,28,${a})`; c.beginPath(); c.moveTo(0, H);
  const sk = [[0, 1300], [120, 1280], [180, 1200], [230, 1200], [240, 1140], [300, 1140], [310, 1240], [380, 1230], [400, 1070], [430, 1040], [460, 1070], [470, 1220], [560, 1210], [575, 1110], [640, 1110], [650, 1200], [720, 1190], [740, 990], [760, 990], [770, 1190], [860, 1200], [880, 1140], [960, 1140], [980, 1260], [W, 1280]];
  sk.forEach(([x, y]) => c.lineTo(x, y + y0)); c.lineTo(W, H); c.closePath(); c.fill();
}
// snow surface at height y (top of the drift), gentle waves
function drift(c, y, a = 1) {
  c.save(); const g = c.createLinearGradient(0, y - 40, 0, H); g.addColorStop(0, `rgba(240,248,255,${a})`); g.addColorStop(1, `rgba(170,200,230,${a})`);
  c.fillStyle = g; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + Math.sin(x * .011) * 22 + Math.sin(x * .027) * 9); c.lineTo(W, H); c.closePath(); c.fill(); c.restore();
}
// measuring stick: zero at groundY, pxPerCm scale, x centre; marks every cm, labels every 2
function stick(c, x, groundY, ppc, o = {}) {
  const top = groundY - 24 * ppc, w = 92; c.save();
  c.fillStyle = '#d9a35b'; c.fillRect(x - w / 2, top, w, groundY - top + 400); c.strokeStyle = '#7a4a14'; c.lineWidth = 4; c.strokeRect(x - w / 2, top, w, groundY - top + 400);
  for (let cm = 0; cm <= 24; cm++) { const y = groundY - cm * ppc, L = cm % 2 === 0 ? 40 : 22; c.fillStyle = '#3a2208'; c.fillRect(x - w / 2, y - 2, L, 4);
    if (cm % 4 === 0 && cm > 0 && (o.labels !== false)) M.text(c, String(cm), x + 6, y, { size: 30, weight: 800, color: '#3a2208', base: 'middle', shadow: false }); }
  c.restore();
}
function goldLine(c, y, p, label, o = {}) {
  if (p <= 0) return; c.save(); c.strokeStyle = GOLD; c.lineWidth = 10; c.setLineDash([26, 14]); c.beginPath(); c.moveTo(0, y); c.lineTo(W * p, y); c.stroke(); c.restore();
  if (label && p > .6) M.chip(c, label, o.x ?? CX, y + (o.dy ?? 70), { align: 'center', size: o.size || 50, bg: GOLD, color: '#0b1f3a', alpha: M.seg(p, .6, 1) });
}

// ---------- map: real city limits, rivers, roads; airport pin; north up; full bleed ----------
const G = window.GEO, YYC = [4119, 8672]; // Calgary International (51.1226, -114.013) in metres from the geo origin
let CAM = { x: 0, y: 0, z: .03 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
function baseMap(c, t) {
  c.fillStyle = '#0d1a2c'; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); (G.boundary[0] || []).forEach(r => ringPath(c, r)); c.fillStyle = '#e6eef7'; c.globalAlpha = .16; c.fill('evenodd'); c.globalAlpha = 1;
  c.lineWidth = 5; c.strokeStyle = 'rgba(159,220,255,.75)'; c.stroke(); c.restore();
  c.fillStyle = '#2a5a86'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => ringPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#4fc3f7'; c.globalAlpha = .75; c.lineWidth = Math.max(3, 60 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = 'rgba(220,235,250,.45)'; c.lineWidth = Math.max(2.5, 40 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || []));
  M.text(c, 'N ↑', 960, 480, { size: 40, weight: 800, color: '#fff' });
}
function pin(c, x, y, p) {
  if (p <= 0) return; const r = 26 + 10 * Math.sin(p * 9); c.save();
  c.strokeStyle = `rgba(242,182,50,${.8 * (1 - (p % .5) * 2)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 30 + (p % .5) * 160, 0, 7); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, r * .7, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(); c.restore();
}

// ---------- S3: ten houses, six snowy roofs (about 6 in 10) ----------
function houses(c, t, d) {
  const cols = 5, xs = i => 150 + (i % cols) * 190, ys = i => (i < cols ? 620 : 900);
  for (let i = 0; i < 10; i++) {
    const x = xs(i), y = ys(i), snowy = i < 6, p = THUMB ? 1 : M.seg(t, .15 + i * .1, .45 + i * .1, 'outBack'); if (p <= 0) continue;
    c.save(); c.globalAlpha = Math.min(1, p); c.translate(x, y); c.scale(p, p);
    c.fillStyle = snowy ? '#26466e' : '#3a4a5c'; c.fillRect(-60, -10, 120, 100); c.fillStyle = '#f2b632'; c.fillRect(-18, 30, 36, 60);
    c.fillStyle = '#5b3a2a'; c.beginPath(); c.moveTo(-80, -6); c.lineTo(0, -80); c.lineTo(80, -6); c.closePath(); c.fill();
    const sp = snowy ? (THUMB ? 1 : M.seg(t, d * .35 + i * .12, d * .35 + i * .12 + .3)) : 0;
    if (sp > 0) { c.save(); c.globalAlpha *= sp; c.fillStyle = '#f4f9ff'; c.strokeStyle = '#f4f9ff'; c.lineWidth = 26; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-84, -10); c.lineTo(0, -84); c.lineTo(84, -10); c.stroke(); c.beginPath(); c.moveTo(-50, -36); c.lineTo(0, -84); c.lineTo(50, -36); c.closePath(); c.fill(); c.restore(); }
    c.restore();
  }
}
// ---------- S4: day cards (full frame split, not boxed) ----------
function sun(c, x, y, r, t) { c.save(); c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#ffd36b'; c.lineWidth = 8;
  for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 + t * .4; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); c.lineTo(x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7); c.stroke(); } c.restore(); }
function dayHalf(c, x0, w, top, label, temp, sub, t, on, col) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, on ? '#2f6db5' : '#1b2b42'); g.addColorStop(1, on ? '#9cc8ef' : '#2b3a4f'); c.fillStyle = g; c.fillRect(x0, 0, w, H);
  drift(c, 1250, on ? 1 : .6); const cx = x0 + w / 2; sun(c, cx, top + 120, on ? 70 : 54, t);
  M.text(c, label, cx, top + 300, { size: on ? 66 : 50, weight: 900, align: 'center', color: '#fff' });
  if (sub) M.text(c, sub, cx, top + 390, { size: on ? 56 : 42, weight: 800, align: 'center', color: '#fff' });
  M.text(c, 'HIGH', cx, top + 500, { size: on ? 48 : 36, weight: 800, align: 'center', color: '#fff', alpha: .9 });
  M.text(c, temp, cx, top + 640, { size: on ? 190 : 130, weight: 900, align: 'center', base: 'middle', color: col, stroke: 8, strokeColor: '#06101f' });
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): drift + stick, "18 CM" slamming, hook words punching (C1, C2)
  { dur: THUMB ? sc[0].sceneDur : 1.6, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      nightSky(c, t); skyline(c, .7); M.weather(c, 'snow', t, W, H, { count: 160, speed: .6, wind: 30, seed: 4 }); drift(c, 1320); stick(c, 860, 1500, 13, { labels: false });
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.14, 1, k);
      c.save(); c.translate(CX, 830); c.scale(s, s); M.text(c, '18 CM', 0, 0, { size: THUMB ? 290 : 270, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 12, strokeColor: '#06243f' }); c.restore();
      M.kinetic(c, 'Christmas needs 2. Calgary has 18.', THUMB ? 9 : t, CX, 300, { t0: -.12, size: 118, maxW: 940, every: .08, highlight: ['2.', '18.'], accent: GOLD });
      if (THUMB) chipIn(c, 'CALGARY AIRPORT · TODAY, DEC 23', t, 0, 1030, { size: 50, bg: GOLD, color: '#0b1f3a' });
      else { chipIn(c, 'SNOW ON THE GROUND · CALGARY AIRPORT · THIS MORNING', t, .35, 1030, { size: 38, bg: NAVY, color: '#fff' }); if (t > .6) src(c, OBS); }
  } },
  // S0b SCALE: stick close-up, gold line at 2 cm (needed on Christmas morning) vs snow top at 18 cm today (C1, C2)
  { dur: Math.max(.6, sc[0].sceneDur - 1.6), trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = Math.max(.6, sc[0].sceneDur - 1.6), ppc = 24, g0 = 1240, snowTop = g0 - 18 * ppc * M.seg(t, 0, d * .6, 'outCubic');
      nightSky(c, t); M.weather(c, 'snow', t, W, H, { count: 120, speed: .6, wind: 30, seed: 8 });
      drift(c, snowTop); stick(c, 220, g0, ppc);
      goldLine(c, g0 - 2 * ppc, M.seg(t, .1, .5), null);
      M.chip(c, '2 CM · NEEDED ON CHRISTMAS MORNING', 640, g0 - 2 * ppc - 60, { align: 'center', size: 40, bg: GOLD, color: '#0b1f3a', alpha: M.seg(t, .3, .55) });
      M.chip(c, '18 CM · TODAY, DEC 23', 640, snowTop - 60, { align: 'center', size: 54, bg: '#fff', color: '#06243f', alpha: M.seg(t, d * .5, d * .5 + .25) });
      M.kinetic(c, 'Christmas needs 2. Calgary has 18.', 9, CX, 300, { t0: -.12, size: 118, maxW: 940, every: .08, highlight: ['2.', '18.'], accent: GOLD });
      src(c, OBS);
  } },
  // S1a RULE: Environment Canada + WHITE CHRISTMAS over a fresh snowfield (C1)
  { dur: sc[1].sceneDur * .34, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      nightSky(c, t, .15); skyline(c, .5); M.weather(c, 'snow', t, W, H, { count: 200, speed: .8, wind: 40, seed: 11 }); drift(c, 1250);
      chipIn(c, 'ENVIRONMENT CANADA', t, .05, 360, { size: 60, bg: '#fff', color: '#0b1f3a' });
      const k = M.seg(t, .1, .45, 'outBack'); c.save(); c.translate(CX, 690); c.scale(M.lerp(1.2, 1, k), M.lerp(1.2, 1, k));
      M.text(c, 'WHITE', 0, -80, { size: 190, weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' });
      M.text(c, 'CHRISTMAS', 0, 100, { size: 150, weight: 900, align: 'center', base: 'middle', color: ICE, alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' }); c.restore();
      src(c, HIST);
  } },
  // S1b THE LINE: gold line drawn at 2 cm above the ground, counter 2 CM (C1)
  { dur: sc[1].sceneDur * .33, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .33, ppc = 60, g0 = 1200; nightSky(c, t, .15); stick(c, 200, g0, ppc); drift(c, g0 - 2 * ppc * M.seg(t, .2, d * .7, 'outCubic'));
      goldLine(c, g0 - 2 * ppc, M.seg(t, .05, .6), null);
      M.counter(c, 2, M.seg(t, .1, d * .5), CX + 60, 640, { size: 280, weight: 900, color: GOLD, decimals: 0, suffix: ' CM', slam: true, accent: GOLD, stroke: 10, strokeColor: '#3a2208' });
      chipIn(c, 'OR MORE ON THE GROUND', t, .4, 880, { size: 58, bg: '#fff', color: '#0b1f3a', x: CX + 60 });
      src(c, HIST);
  } },
  // S1c WHEN: Christmas morning, dawn over the snow; the rule in one chip (C1)
  { dur: sc[1].sceneDur * .33, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .33; nightSky(c, t, M.lerp(.3, .8, M.seg(t, 0, d))); skyline(c, .55); drift(c, 1260);
      M.text(c, 'CHRISTMAS', CX, 560, { size: 150, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, 0, .25) });
      M.text(c, 'MORNING', CX, 720, { size: 150, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 8, strokeColor: '#3a2208', alpha: M.seg(t, .1, .35) });
      chipIn(c, 'WHITE CHRISTMAS = 2 CM OR MORE ON THE GROUND', t, .3, 900, { size: 42, bg: NAVY, color: '#fff' });
      chipIn(c, 'CHRISTMAS MORNING', t, .45, 990, { size: 42, bg: GOLD, color: '#0b1f3a' });
      src(c, HIST);
  } },
  // S2a WHERE: map push-in onto the airport pin (C3)
  { dur: sc[2].sceneDur * .5, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[2].sceneDur * .5, p = M.seg(t, 0, d, 'outCubic'); CAM = { x: M.lerp(0, YYC[0], p), y: M.lerp(0, YYC[1], p), z: Math.exp(M.lerp(Math.log(.022), Math.log(.06), p)) };
      baseMap(c, t); M.weather(c, 'snow', t, W, H, { count: 120, wind: 40, seed: 5 }); const [px, py] = Sx(YYC[0], YYC[1]); pin(c, px, py, M.seg(t, .15, d));
      chipIn(c, 'CALGARY AIRPORT', t, .25, py + 120, { size: 60, bg: GOLD, color: '#0b1f3a', x: px });
      src(c, MAPSRC);
  } },
  // S2b READING: counter rolls to 18 CM over deep snow (C2)
  { dur: sc[2].sceneDur * .5, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[2].sceneDur * .5; nightSky(c, t); M.weather(c, 'snow', t, W, H, { count: 140, speed: .6, wind: 30, seed: 6 }); drift(c, M.lerp(1500, 1180, M.seg(t, 0, d, 'outCubic')));
      M.counter(c, 18, M.seg(t, .05, d * .7), CX, 680, { size: 300, weight: 900, color: '#fff', decimals: 0, suffix: ' CM', slam: true, accent: ICE, stroke: 10, strokeColor: '#06243f' });
      chipIn(c, 'WED DEC 23 · MORNING OBSERVATION', t, .25, 930, { size: 46, bg: '#fff', color: '#06243f' });
      src(c, OBS);
  } },
  // S3 HISTORY: ten houses, six snowy roofs; ABOUT 6 IN 10, 61% 1955-2024 (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[3].sceneDur; nightSky(c, t); drift(c, 1150, .9);
      houses(c, t, d);
      M.text(c, 'ABOUT 6 IN 10', CX, 430, { size: 130, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, .05, .3) });
      chipIn(c, 'WHITE CHRISTMASES · 1955-2024 · 61%', t, d * .5, 1110, { size: 50, bg: ICE, color: '#06101f' });
      src(c, HIST61);
  } },
  // S4a THURSDAY: two day halves, Thursday highlighted: +2, sunny (C6)
  { dur: sc[4].sceneDur * .5, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const k = M.seg(t, 0, .4, 'outCubic');
      dayHalf(c, 0, W * .58, M.lerp(400, 320, k), 'THU DEC 24', '+2°', null, t, true, GOLD); dayHalf(c, W * .58, W * .42, 380, 'FRI DEC 25', '−1°', 'SUNNY', t, false, ICE);
      chipIn(c, 'FORECAST', t, .1, 260, { size: 44, bg: PURP, color: '#06101f' });
      src(c, FC);
  } },
  // S4b CHRISTMAS DAY: Friday highlighted: sunny, high −1 (C7)
  { dur: sc[4].sceneDur * .5, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      dayHalf(c, 0, W * .42, 380, 'THU DEC 24', '+2°', null, t, false, GOLD); dayHalf(c, W * .42, W * .58, 320, 'FRI DEC 25', '−1°', 'SUNNY', t, true, ICE);
      chipIn(c, 'FORECAST', t, 0, 260, { size: 44, bg: PURP, color: '#06101f' });
      src(c, FC);
  } },
  // S5 THE CATCH: the stick at dawn on Christmas morning, gold 2 cm line pulses; it only counts then (C10)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[5].sceneDur, ppc = 26, g0 = 1250; nightSky(c, t, M.lerp(.4, .9, M.seg(t, 0, d))); skyline(c, .45, 120); drift(c, g0 - 18 * ppc); stick(c, 900, g0, ppc, { labels: false });
      goldLine(c, g0 - 2 * ppc, 1, null); c.save(); c.globalAlpha = .4 + .4 * Math.sin(t * 6); c.fillStyle = GOLD; c.fillRect(0, g0 - 2 * ppc - 8, W, 16); c.restore();
      M.kinetic(c, 'Still there on Christmas morning?', t, CX, 380, { t0: -.05, size: 110, maxW: 920, every: .08, highlight: ['christmas', 'morning?'], accent: GOLD });
      chipIn(c, 'OFFICIAL CHECK: CHRISTMAS MORNING', t, .5, 960, { size: 50, bg: GOLD, color: '#0b1f3a' });
      src(c, HIST);
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = { x: 0, y: 0, z: .03 }; baseMap(c, t); M.weather(c, 'snow', t, W, H, { count: 220, wind: 60, seed: 3 });
      c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Snow for Christmas: love it or hate it?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['love', 'hate'], accent: GOLD });
      src(c, MAPSRC);
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  const last = info.index === 11;
  if (t > 3 && !last) M.header(c, window.LOGO, W, H);
  const half = info.total / 2; M.followPill(c, (t - (half - 1)) / 2, W, H);
  M.caption(c, S.captionAt(t), W, H, last ? { bottom: 1700 } : {}); // closer: caption below the question, clear of the calgaryinsight.ca line
} });

window.CUES = (() => { const st = window.FILM.starts, T = window.FILM.total;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .3, sfx: 'stamp', gain: -10 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .2, sfx: 'impact', gain: -9 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .1, sfx: 'ticks', dur: .6, gain: -15 }, { t: st[3] + .8, sfx: 'pop', gain: -9 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .4, sfx: 'pop', gain: -11 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .4, sfx: 'ping', gain: -8 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .1, sfx: 'ticks', dur: .8, gain: -15 }, { t: st[6] + 1.0, sfx: 'impact', gain: -8 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .5, sfx: 'pop', gain: -12 }, { t: st[7] + .9, sfx: 'pop', gain: -12 }, { t: st[7] + 1.3, sfx: 'pop', gain: -12 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -10 }, { t: st[8] + .2, sfx: 'pop', gain: -10 },
  { t: st[9] - .1, sfx: 'whoosh', gain: -10 }, { t: st[9] + .2, sfx: 'swell', gain: -14 },
  { t: st[10] - .1, sfx: 'whoosh', gain: -10 }, { t: st[10] + .5, sfx: 'thud', gain: -8 },
  { t: st[11] - .1, sfx: 'whoosh', gain: -12 }, { t: st[0], sfx: 'wind', dur: T, gain: -24 },
 ]; })();
