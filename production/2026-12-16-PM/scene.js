/* 2026-12-16 PM fun fact: "Long before the ski jumps, these slopes were a bison trap." (Paskapoo Slopes / Canada Olympic Park)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, counter) + Civic-style evidence map on real geography
 * (Canada Olympic Park polygon lit, Bow River, slopes east = Paskapoo, west = Valley Ridge) + Storyteller drawn plates
 * (dusk hillside with ski-jump towers in the background and a bison herd on the slope beside them; top-down winter corral).
 * Continuity anchor: the gold slope line / gold wood. North always up on maps.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-16-PM-paskapoo-bison-trap.md, C1-C7, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 4.8, 3.6, 3.3, 4.6];
const S = M.script([
  { text: 'Long before the ski jumps, these slopes were a bison trap.', dur: DURS[0] },
  { text: 'The hillsides beside Canada Olympic Park hide a cluster of ancient bison kill sites.', dur: DURS[1] },
  { text: 'Hunters built corrals here to trap bison in winter and spring.', dur: DURS[2] },
  { text: 'Some of these sites are more than seven thousand years old.', dur: DURS[3] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: City of Calgary · Archaeology and Calgary Parks';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, SNOW = '#eef3f8';
const HOOK = 'Before the ski jumps…';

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
const clamp = v => Math.max(0, Math.min(1, v));

// ---------- drawn plate 1: dusk hillside, ski-jump towers in the background, bison herd on the slope beside them ----------
const HR = M.rng(16);
const HERD = Array.from({ length: 20 }, (_, i) => ({ x0: -200 - HR() * 700, y: 1080 + HR() * 200, s: .6 + HR() * .35, ph: HR() * 6 }));
function ridgeY(x) { return 980 - x * .12 + Math.sin(x / 140) * 22; } // slope rising to the right
function bison(c, x, y, s, t, ph) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a1a10';
  const sw = Math.sin(t * 9 + ph) * 16;
  [[-55, sw], [-30, -sw], [40, -sw], [62, sw]].forEach(([lx, d]) => { c.save(); c.translate(lx, 22); c.rotate(d / 90); c.fillRect(-9, 0, 18, 58); c.restore(); });
  c.beginPath(); c.ellipse(0, 0, 90, 46, 0, 0, 7); c.fill();
  c.fillStyle = '#3b2616'; c.beginPath(); c.ellipse(52, -22, 54, 50, -.2, 0, 7); c.fill(); // hump
  c.fillStyle = '#1d120a'; c.beginPath(); c.ellipse(108, 8, 34, 30, .3, 0, 7); c.fill(); // head
  c.strokeStyle = '#e8dcc8'; c.lineWidth = 5; c.beginPath(); c.arc(112, -16, 12, Math.PI, Math.PI * 1.8); c.stroke(); // horn
  c.restore(); }
function tower(c, x, base, h, a) { c.save(); c.globalAlpha = a; c.fillStyle = '#1b2a44';
  c.beginPath(); c.moveTo(x - 22, base); c.lineTo(x - 12, base - h); c.lineTo(x + 12, base - h); c.lineTo(x + 22, base); c.closePath(); c.fill(); // tower
  c.fillRect(x - 34, base - h - 26, 68, 30); // start cabin
  // in-run: a thick ramp from the top down the hill, curving out to a take-off lip
  c.beginPath(); c.moveTo(x - 20, base - h); c.quadraticCurveTo(x - 150, base - h * .35, x - 300, base - 40); c.lineTo(x - 330, base - 52); c.lineTo(x - 330, base - 20); c.quadraticCurveTo(x - 140, base - h * .2, x - 2, base - h + 34); c.closePath(); c.fill();
  c.fillStyle = 'rgba(238,243,248,.8)'; c.beginPath(); c.moveTo(x - 18, base - h + 4); c.quadraticCurveTo(x - 150, base - h * .33, x - 300, base - 38); c.lineTo(x - 300, base - 30); c.quadraticCurveTo(x - 150, base - h * .28, x - 14, base - h + 14); c.closePath(); c.fill(); // snow track
  c.restore(); }
function hillPlate(c, t, k, herdK, towerA) {
  const s = M.lerp(1.4, 1, k); c.save(); c.translate(W / 2, 1100); c.scale(s, s); c.translate(-W / 2, -1100);
  const sky = c.createLinearGradient(0, -200, 0, 1100); sky.addColorStop(0, '#13284a'); sky.addColorStop(.62, '#7a5d7e'); sky.addColorStop(1, '#f0a868'); c.fillStyle = sky; c.fillRect(-300, -300, W + 600, 1500);
  // far mountains
  c.fillStyle = '#5c6d86'; c.beginPath(); c.moveTo(-300, 900); [[-100, 760], [80, 840], [260, 720], [430, 820], [600, 700], [780, 800], [960, 690], [1180, 790], [1380, 760]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(1380, 1100); c.lineTo(-300, 1100); c.closePath(); c.fill();
  // the slope (gold rim line = continuity anchor)
  c.fillStyle = '#8a8a5a'; c.beginPath(); c.moveTo(-300, ridgeY(-300)); for (let x = -300; x <= 1380; x += 30) c.lineTo(x, ridgeY(x)); c.lineTo(1380, 2200); c.lineTo(-300, 2200); c.closePath(); c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 7; c.beginPath(); c.moveTo(-300, ridgeY(-300)); for (let x = -300; x <= 1380; x += 30) c.lineTo(x, ridgeY(x)); c.stroke();
  // snow patches and grass texture
  const r = M.rng(5); for (let i = 0; i < 60; i++) { const x = -250 + r() * 1600, y = ridgeY(x) + 60 + r() * 900; c.fillStyle = r() < .5 ? 'rgba(238,243,248,.55)' : 'rgba(110,105,60,.6)'; c.beginPath(); c.ellipse(x, y, 40 + r() * 90, 8 + r() * 14, -.12, 0, 7); c.fill(); }
  // ski-jump towers in the background (right, up the hill)
  tower(c, 880, ridgeY(880) + 10, 300, towerA); tower(c, 1010, ridgeY(1010) + 10, 380, towerA);
  // bison herd on the slope below/beside the towers
  if (herdK > 0) HERD.forEach((b, i) => { const x = b.x0 + herdK * 1250 + i * 6; bison(c, x, b.y - x * .08, b.s, t, b.ph); });
  c.restore();
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], parks: [], communities: { items: [] } };
const BOW = ((G.rivers || []).find(r => r.name === 'Bow River') || { lines: [] }).lines;
const COP = ((G.parks || []).find(p => p.name === 'Canada Olympic Park') || { polys: [] }).polys;
const COMM = ((G.communities || {}).items || []);
const OUTER = (G.boundary || []).map(p => p[0]);
let CAM = { x: -4000, y: -2000, z: .0165 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -3000, y: 500, z: .02 }, cop: { x: -10900, y: 4300, z: .15 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
function slopeGlow(c, cx, cy, rx, ry, a, t, ph) { if (a <= 0) return; const [x, y] = P([cx, cy]); const k = CAM.z; c.save(); c.globalAlpha = a * (.55 + .2 * Math.sin(t * 5 + ph));
  const g = c.createRadialGradient(x, y, 0, x, y, rx * k); g.addColorStop(0, 'rgba(242,182,50,.85)'); g.addColorStop(1, 'rgba(242,182,50,0)'); c.fillStyle = g;
  c.beginPath(); c.ellipse(x, y, rx * k, ry * k, -.2, 0, 7); c.fill(); c.restore(); }
function baseMap(c, t, st = {}) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = 'rgba(207,213,204,.92)'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  if (CAM.z > .05) COMM.forEach(cm => (cm.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => path(c, r, true)); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.25)'; c.stroke(); }));
  const rw = Math.max(6, Math.min(40, CAM.z * 260));
  BOW.forEach(l => line(c, l, { color: 'rgba(61,120,173,.9)', w: rw }));
  slopeGlow(c, -8950, 3850, 900, 520, st.east || 0, t, 0);
  slopeGlow(c, -12100, 4900, 1000, 520, st.west || 0, t, 1.7);
  const ck = st.cop || 0;
  COP.forEach(poly => { c.save(); c.beginPath(); poly.forEach(r => path(c, r, true)); c.fillStyle = 'rgba(70,120,70,.8)'; c.fill('evenodd');
    if (ck > 0) { c.globalAlpha = Math.min(1, ck); c.lineWidth = 8; c.strokeStyle = '#ffffff'; c.shadowColor = '#fff'; c.shadowBlur = 18; c.stroke(); } c.restore(); });
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 7, strokeColor: '#06101f' }); }
function frameText(c) { M.text(c, 'N ↑', 990, 660, { size: 40, weight: 800, color: '#fff' }); M.source(c, MAPC, 60, 1452, { size: 19 }); M.source(c, SRC, 60, 1478, { size: 19 }); }
function plateText(c) { M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 }); }

// ---------- drawn plate 2: top-down winter corral, bison funnel in along drive lines ----------
const CR = M.rng(33), CORRAL = [560, 1080], CRAD = 230;
const FUNNEL = [[[120, 160], [470, 900]], [[980, 200], [660, 900]]];
const DRIVE = Array.from({ length: 10 }, (_, i) => ({ u0: .25 - .13 * i - CR() * .08, lane: .15 + CR() * .7, s: .5 + CR() * .15 }));
function topBison(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = 'rgba(60,70,85,.25)'; c.beginPath(); c.ellipse(8, 8, 34, 62, 0, 0, 7); c.fill(); // shadow
  c.fillStyle = '#5a3a20'; c.beginPath(); c.ellipse(0, -10, 26, 44, 0, 0, 7); c.fill(); // hindquarters
  c.fillStyle = '#3b2414'; c.beginPath(); c.ellipse(0, 22, 34, 34, 0, 0, 7); c.fill(); // shaggy hump
  c.fillStyle = '#1e120a'; c.beginPath(); c.ellipse(0, 58, 17, 18, 0, 0, 7); c.fill(); // head
  c.strokeStyle = '#efe4c8'; c.lineWidth = 5; c.beginPath(); c.moveTo(-22, 50); c.quadraticCurveTo(-16, 62, -8, 60); c.moveTo(22, 50); c.quadraticCurveTo(16, 62, 8, 60); c.stroke(); // horns
  c.strokeStyle = '#2a1a10'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -54); c.lineTo(0, -72); c.stroke(); // tail
  c.restore(); }
function corralPlate(c, t, k) {
  c.fillStyle = SNOW; c.fillRect(0, 0, W, H);
  const r = M.rng(9); for (let i = 0; i < 120; i++) { c.fillStyle = 'rgba(150,165,180,.35)'; c.beginPath(); c.arc(r() * W, r() * H, 4 + r() * 18, 0, 7); c.fill(); }
  // ravine shadow
  c.fillStyle = 'rgba(120,140,165,.35)'; c.beginPath(); c.moveTo(0, 1300); c.quadraticCurveTo(540, 1180, W, 1320); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  // drive lines (brush piles) converging on the corral
  FUNNEL.forEach(([a, b]) => { const n = 12; for (let i = 0; i <= n; i++) { const u = i / n; if (u > k * 1.6) break; const x = M.lerp(a[0], b[0], u), y = M.lerp(a[1], b[1], u); c.strokeStyle = '#6b5434'; c.lineWidth = 6; c.beginPath(); for (let j = 0; j < 5; j++) { const a = j * 1.3 + i; c.moveTo(x - Math.cos(a) * 24, y - Math.sin(a) * 14); c.lineTo(x + Math.cos(a) * 24, y + Math.sin(a) * 14); } c.stroke(); } });
  // corral: gold wood ring, posts
  const ck = clamp(k * 1.4);
  c.lineWidth = 22; c.strokeStyle = GOLD; c.beginPath(); c.arc(CORRAL[0], CORRAL[1], CRAD, -Math.PI / 2 + .45, -Math.PI / 2 + .45 + (Math.PI * 2 - .9) * ck); c.stroke();
  for (let i = 0; i < 24 * ck; i++) { const a = -Math.PI / 2 + .45 + i / 24 * (Math.PI * 2 - .9); c.fillStyle = '#7a5a20'; c.beginPath(); c.arc(CORRAL[0] + Math.cos(a) * CRAD, CORRAL[1] + Math.sin(a) * CRAD, 13, 0, 7); c.fill(); }
  // bison moving down the funnel into the corral
  DRIVE.forEach(d => { const u = clamp(d.u0 + t * .32); if (u <= 0) return;
    const top = [M.lerp(FUNNEL[0][0][0], FUNNEL[1][0][0], d.lane), 200], gate = [CORRAL[0], CORRAL[1] - CRAD + 10], inside = [CORRAL[0] + (d.lane - .5) * 260, CORRAL[1] + (d.s - .57) * 900];
    let x, y; if (u < .7) { const v = u / .7; x = M.lerp(top[0], gate[0], v); y = M.lerp(top[1], gate[1], v); } else { const v = (u - .7) / .3; x = M.lerp(gate[0], inside[0], v); y = M.lerp(gate[1], inside[1], v); }
    topBison(c, x, y, 1.25, Math.atan2(gate[0] - top[0], -(gate[1] - top[1])) * -1 * (u < .7 ? 1 : .3)); });
  // falling snow
  for (let i = 0; i < 70; i++) { const x = (i * 157) % W, y = ((i * 263) + t * 120) % H; c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(x, y, 3 + (i % 3), 0, 7); c.fill(); }
}

// ---------- plate 3: years-ago timeline + counter ----------
function agePlate(c, t, p) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#12305a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // strata bands (the ground), with a bone bed glowing at depth
  const bands = ['#3c3a2e', '#4a4636', '#5a523c', '#463f30', '#3a3328'];
  bands.forEach((col, i) => { c.fillStyle = col; c.fillRect(0, 1000 + i * 90, W, 92); });
  const dep = M.lerp(1000, 1420, p); c.fillStyle = 'rgba(242,182,50,.35)'; c.fillRect(0, dep - 6, W, 12);
  const r = M.rng(2); for (let i = 0; i < 18; i++) { const x = 80 + r() * 920, y = dep - 20 + r() * 40; c.save(); c.translate(x, y); c.rotate(r() * 3); c.fillStyle = '#efe4c8'; M.rr(c, -26, -6, 52, 12, 6); c.fill(); c.restore(); }
  // timeline bar: today -> 7,000+ years ago
  const x0 = 120, x1 = 920, y = 900; c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = GOLD; c.beginPath(); c.moveTo(x0, y); c.lineTo(M.lerp(x0, x1, p), y); c.stroke();
  M.text(c, 'TODAY', x0, y + 28, { size: 40, weight: 800, align: 'center', color: '#fff' });
  M.text(c, 'YEARS AGO →', x1 - 20, y + 28, { size: 40, weight: 800, align: 'right', color: '#9fb0c8' });
  c.fillStyle = GOLD; c.beginPath(); c.arc(M.lerp(x0, x1, p), y, 20, 0, 7); c.fill();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, fast push-in on the slope with ski-jump towers (C1, C5); hook words on screen from frame 0
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? 1 : M.seg(t, 0, SPLIT, 'outCubic');
      hillPlate(c, t, k, THUMB ? .62 : .12 + .2 * M.seg(t, 0, SPLIT, 'linear'), 1);
      if (THUMB) return;
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: ['ski', 'jumps…'] });
      plateText(c);
  } },
  // S0b TWIST: towers fade back, herd sweeps across the slope beside them; stamp A BISON TRAP (C1, C4)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      hillPlate(c, t + SPLIT, 1, .32 + M.seg(t, 0, d + .6, 'linear') * .6, M.lerp(1, .45, M.seg(t, 0, .6)));
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: ['ski', 'jumps…'] });
      stamp(c, [['A BISON TRAP', 104, GOLD]], CX, 620, M.seg(t, .1, .4, 'outBack'));
      plateText(c);
  } },
  // S1 WHERE: real map dive onto Canada Olympic Park; slopes east (Paskapoo) and west (Valley Ridge) pulse (C2, C3, M1)
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.city, CAMS.cop, M.seg(t, 0, 1.3, 'inOutCubic'));
      baseMap(c, t, { cop: M.seg(t, .9, 1.3), east: M.seg(t, sp * .45, sp * .6), west: M.seg(t, sp * .45, sp * .6) });
      lbl(c, [-10170, 5150], 'CANADA', { size: 44, alpha: M.seg(t, 1, 1.3) });
      lbl(c, [-10170, 5150], 'OLYMPIC PARK', { size: 44, dy: 48, alpha: M.seg(t, 1, 1.3) });
      lbl(c, [-8950, 3500], 'PASKAPOO', { size: 46, color: GOLD, alpha: M.seg(t, sp * .5, sp * .65) });
      lbl(c, [-8950, 3500], 'SLOPES', { size: 46, color: GOLD, dy: 50, alpha: M.seg(t, sp * .5, sp * .65) });
      lbl(c, [-12500, 5500], 'VALLEY RIDGE', { size: 46, color: GOLD, alpha: M.seg(t, sp * .5, sp * .65) });
      lbl(c, [-7400, 6000], 'BOW RIVER', { size: 40, color: '#cfe6ff', dy: 40, alpha: M.seg(t, 1.1, 1.4) });
      dark(c, 150, 640, .55);
      stamp(c, [['ANCIENT BISON', 84, GOLD], ['KILL SITES', 84, '#fff']], CX, 380, M.seg(t, sp * .55, sp * .55 + .3, 'outBack'));
      chipIn(c, 'EAST + WEST OF THE PARK', t, 1.2, CX, 590, { size: 50, bg: '#ffffff', color: '#0b1f3a' });
      frameText(c);
  } },
  // S2 HOW: drawn top-down winter corral; bison funnel in (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      corralPlate(c, t, M.seg(t, 0, sp * .8, 'inOutSine'));
      dark(c, 150, 640, .62);
      chipIn(c, 'CORRALS + TRAPS', t, .1, CX, 250, { size: 60, bg: GOLD, color: '#06101f' });
      stamp(c, [['WINTER · SPRING', 92, '#fff']], CX, 470, M.seg(t, sp * .6, sp * .6 + .3, 'outBack'), { color: '#9fd3ff' });
      plateText(c);
  } },
  // S3 HOW OLD: timeline sweeps back, counter rolls to 7,000+ (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[3].speech, pc = M.seg(t, .1, sp * .8, 'linear'), p = M.seg(t, .1, sp * .8, 'outCubic');
      agePlate(c, t, p);
      chipIn(c, 'SOME SITES', t, .05, CX, 250, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.counter(c, 7000, pc, CX, 410, { size: 210, suffix: pc >= 1 ? '+' : '', slam: true, color: GOLD });
      M.text(c, 'YEARS OLD', CX, 660, { size: 96, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, sp * .5, sp * .7) });
      plateText(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      hillPlate(c, t, 1, .62, .45);
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .15, sfx: 'stamp', gain: -7 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .2, sfx: 'ticks', dur: 1.2, gain: -15 }, { t: S1 + 1.1, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .55, sfx: 'stamp', gain: -8 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .15, sfx: 'pop', gain: -10 }, { t: S2 + sc[2].speech * .6, sfx: 'stamp', gain: -8 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .15, sfx: 'ticks', dur: 1.4, gain: -15 }, { t: S3 + sc[3].speech * .8, sfx: 'impact', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
