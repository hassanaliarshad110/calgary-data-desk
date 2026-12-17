/* 2026-12-17 PM fun fact: "Marda Loop's name hides two people and a streetcar."
 * Lead identity Data Explainer (kinetic hook, letter-merge type animation, chips, stamps)
 * + Civic real map (South Calgary / Altadore community outlines from City of Calgary Open Data, schematic No. 7 streetcar loop
 *   and trolley bus turnaround) + Storyteller drawn plate (1950s neighbourhood theatre marquee at dusk).
 * Continuity anchor: the gold pin and gold letters MAR + DA. North always up on maps.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-17-PM-marda-loop-name.md, C1-C6, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 3.4, 3.0, 6.2, 3.8, 4.3];
const S = M.script([
  { text: "Marda Loop's name hides two people and a streetcar.", dur: DURS[0] },
  { text: 'In the nineteen fifties, a movie theatre opened right here.', dur: DURS[1] },
  { text: 'Its owners blended their first names: Marda.', dur: DURS[2] },
  { text: 'The loop? Streetcars once circled South Calgary, and trolley buses later turned around just past the theatre.', dur: DURS[3] },
  { text: 'In nineteen eighty-five, a naming contest put the two together.', dur: DURS[4] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Marda Loop BIA · Heritage Inspires YYC';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, BLUE = '#5fb4ff';
const HOOK = 'Marda Loop = two people + a streetcar';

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

// ---------- real-geography map (metres, x east, y north; origin downtown) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const COMM = ((G.communities || {}).items || []);
const BOW = ((G.rivers || []).find(r => r.name === 'Bow River') || { lines: [] }).lines;
const ELBOW = ((G.rivers || []).find(r => r.name === 'Elbow River') || { lines: [] }).lines;
const ROADS = (G.roads || []).filter(r => /Crowchild|Glenmore|Deerfoot|Macleod|14 Street|17 Avenue|Bow Trail/.test(r.name));
const SOC = COMM.find(c => c.name === 'SOUTH CALGARY'), ALT = COMM.find(c => c.name === 'ALTADORE');
// street lines estimated from the South Calgary community outline (14 St east edge, 26 Ave north edge, 33 Ave south edge)
const X14 = -1596, X20 = -2630, Y26 = -1577, Y33 = -2380, Y34 = -2485;
const PIN = [X20, Y33]; // Marda Theatre corner, 33 Ave + 20 St SW (approximate)
const LOOP = [[X14, -400], [X14, Y26], [X20, Y26], [X20, Y34], [X14, Y34], [X14, -400]]; // No. 7: up 14 St, west 26 Ave, south 20 St, east 34 Ave, back down 14 St
const BUS = [[X14, Y33], [X20 - 200, Y33]];
let CAM = { x: -1500, y: -900, z: .03 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { inner: { x: -1900, y: -1500, z: .13 }, pin: { x: -2300, y: -2050, z: .36 }, loop: { x: -2050, y: -1850, z: .5 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; if (o.dash) c.setLineDash(o.dash); c.stroke(); c.setLineDash([]); }
function partial(p, k) { // polyline cut at fraction k of its length
  const seg = []; let L = 0; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); seg.push(d); L += d; }
  let want = L * clamp(k); const out = [p[0]]; for (let i = 1; i < p.length; i++) { if (want >= seg[i - 1]) { out.push(p[i]); want -= seg[i - 1]; } else { const u = want / seg[i - 1]; out.push([M.lerp(p[i - 1][0], p[i][0], u), M.lerp(p[i - 1][1], p[i][1], u)]); break; } }
  return out; }
function poly(c, cm, fill, stroke, w) { if (!cm) return; (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); if (fill) { c.fillStyle = fill; c.fill('evenodd'); } if (stroke) { c.lineWidth = w; c.strokeStyle = stroke; c.stroke(); } }); }
function baseMap(c, t, st = {}) {
  c.fillStyle = '#d4d9cf'; c.fillRect(0, 0, W, H);
  COMM.forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = 'rgba(225,229,220,1)'; c.fill('evenodd'); c.lineWidth = 2.5; c.strokeStyle = 'rgba(11,31,58,.28)'; c.stroke(); }));
  // street grid hint (schematic) inside the loop area
  if (CAM.z > .2) { c.save(); c.globalAlpha = .35; for (let y = Y26; y >= Y34; y -= 100) line(c, [[X14 - 1700, y], [X14 + 200, y]], { color: '#ffffff', w: 6 }); for (let x = X14; x >= X14 - 1700; x -= 163) line(c, [[x, Y26 + 100], [x, Y34 - 300]], { color: '#ffffff', w: 6 }); c.restore(); }
  const rw = Math.max(6, Math.min(40, CAM.z * 200));
  BOW.forEach(l => line(c, l, { color: 'rgba(61,120,173,.9)', w: rw })); ELBOW.forEach(l => line(c, l, { color: 'rgba(61,120,173,.9)', w: rw * .7 }));
  ROADS.forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(240,200,120,.9)', w: Math.max(4, Math.min(16, CAM.z * 60)) })));
  if (st.soc) poly(c, SOC, `rgba(242,182,50,${.28 * st.soc})`, `rgba(11,31,58,${.8 * st.soc})`, 6);
  if (st.loop) { const pl = partial(LOOP, st.loop); line(c, pl, { color: 'rgba(7,13,24,.5)', w: 26 }); line(c, pl, { color: GOLD, w: 16, dash: [34, 18] });
    if (st.loop > .02 && st.loop < 1) { const [x, y] = P(pl[pl.length - 1]); tram(c, x, y); } }
  if (st.bus) { const k = st.bus, a = P(BUS[0]), b = P(BUS[1]); const end = [M.lerp(a[0], b[0], Math.min(1, k * 1.3)), a[1]];
    c.lineCap = 'round'; c.strokeStyle = 'rgba(7,13,24,.5)'; c.lineWidth = 24; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(end[0], end[1]); c.stroke();
    c.strokeStyle = BLUE; c.lineWidth = 14; c.stroke();
    if (k > .75) { const r = 46, kk = M.seg(k, .75, 1); c.beginPath(); c.arc(b[0] - r * .2, b[1] - r, r, Math.PI / 2, Math.PI / 2 + Math.PI * 2 * kk); c.strokeStyle = BLUE; c.lineWidth = 14; c.stroke(); } }
  if (st.pin) pin(c, P(PIN), st.pin, t);
}
function tram(c, x, y) { c.save(); c.translate(x, y); M.rr(c, -34, -22, 68, 44, 10); c.fillStyle = '#b8352f'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#ffe9a8'; c.fillRect(-24, -12, 18, 12); c.fillRect(6, -12, 18, 12); c.restore(); }
function pin(c, [x, y], k, t) { const drop = M.lerp(-260, 0, M.ease ? clamp(k) : clamp(k)); const yy = y + drop * (1 - clamp(k)); c.save();
  c.globalAlpha = clamp(k * 2); c.fillStyle = 'rgba(242,182,50,.35)'; c.beginPath(); c.arc(x, y, 30 + 14 * Math.sin(t * 6), 0, 7); c.fill();
  c.translate(x, yy - (1 - clamp(k)) * 200); c.fillStyle = GOLD; c.strokeStyle = '#0b1f3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-46, -60, -46, -120, 0, -120); c.bezierCurveTo(46, -120, 46, -60, 0, 0); c.fill(); c.stroke();
  c.fillStyle = '#0b1f3a'; c.beginPath(); c.arc(0, -82, 16, 0, 7); c.fill(); c.restore(); }
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: '#06101f' }); }
function frameText(c, extra) { M.text(c, 'N ↑', 990, 660, { size: 40, weight: 800, color: '#0b1f3a' }); M.source(c, MAPC, 60, 1452, { size: 19 }); M.source(c, SRC + (extra ? ' · ' + extra : ''), 60, 1478, { size: 19 }); }
function plateText(c) { M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 }); }

// ---------- drawn plate: 1950s neighbourhood theatre at dusk, marquee lights up ----------
function marquee(c, t, lit, o = {}) {
  const s = o.zoom ?? 1; c.save(); c.translate(W / 2, 1000); c.scale(s, s); c.translate(-W / 2, -1000);
  const sky = c.createLinearGradient(0, -300, 0, 1300); sky.addColorStop(0, '#0d1d3a'); sky.addColorStop(.6, '#4a3a6a'); sky.addColorStop(1, '#e08a5a'); c.fillStyle = sky; c.fillRect(-400, -400, W + 800, 1800);
  // neighbouring low storefronts and houses (silhouettes) to the edges
  c.fillStyle = '#1a1830'; [[-400, 1080, 380], [-40, 1180, 170], [880, 1120, 260], [1120, 1040, 400]].forEach(([x, y, w]) => c.fillRect(x, y, w, 1400));
  c.fillStyle = 'rgba(255,214,140,.5)'; [[-300, 1200], [-180, 1200], [-300, 1330], [950, 1220], [1040, 1220], [1180, 1160]].forEach(([x, y]) => c.fillRect(x, y, 60, 70));
  // theatre facade
  c.fillStyle = '#2c2546'; c.fillRect(130, 640, 820, 1500); c.fillStyle = '#3a3158'; c.fillRect(130, 640, 820, 24);
  // vertical blade sign
  c.fillStyle = '#1b1530'; M.rr(c, 470, 300, 140, 520, 18); c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke();
  'MARDA'.split('').forEach((ch, i) => { const on = lit > (i + 1) / 6; M.text(c, ch, 540, 330 + i * 96, { size: 92, weight: 800, align: 'center', color: on ? '#ffe7a3' : '#4a3f63', shadow: on }); });
  // marquee board
  c.fillStyle = '#f4ead2'; c.fillRect(100, 860, 880, 230); c.fillStyle = '#7a1f2a'; c.fillRect(100, 1090, 880, 40);
  for (let i = 0; i < 30; i++) { const x = 110 + i * 29.6; const on = (Math.floor(t * 8) + i) % 3 !== 0 && lit > .15; c.fillStyle = on ? '#ffd56a' : '#6b5a3a'; c.beginPath(); c.arc(x, 850, 8, 0, 7); c.arc(x, 1100, 8, 0, 7); c.fill(); }
  const word = lit > .95 ? 'MARDA THEATRE' : '? ? ? ? ?';
  M.text(c, word, 540, 920, { size: 104, weight: 800, align: 'center', color: lit > .95 ? '#1b1530' : '#9a8f78', shadow: false });
  // doors and glow
  const gl = c.createRadialGradient(540, 1500, 40, 540, 1500, 520); gl.addColorStop(0, `rgba(255,200,110,${.35 + .3 * lit})`); gl.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = gl; c.fillRect(0, 1100, W, 900);
  c.fillStyle = '#ffcf7a'; [[300, 1300], [470, 1300], [640, 1300]].forEach(([x, y]) => c.fillRect(x, y, 140, 400));
  // sidewalk + street to the bottom edge
  c.fillStyle = '#4a4458'; c.fillRect(-400, 1700, W + 800, 120); c.fillStyle = '#26232f'; c.fillRect(-400, 1820, W + 800, 600);
  c.restore();
}

// ---------- letter merge: MARC + MADA -> MARDA ----------
function merge(c, t, k) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#14335f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const SZ = 172; c.font = M.font(SZ, 800);
  const wMAR = c.measureText('MAR').width, wC = c.measureText('C').width, wMA = c.measureText('MA').width, wDA = c.measureText('DA').width;
  const fin = CX - (wMAR + wDA) / 2;
  const inA = M.seg(t, 0, .3, 'outBack'), inB = M.seg(t, .25, .55, 'outBack');
  const m = M.seg(k, 0, 1, 'inOutCubic');
  // row 1: MARC (left-ish), row 2: MADA
  const r1x = CX - (wMAR + wC) / 2 - 120, r1y = 430, r2x = CX - (wMA + wDA) / 2 + 120, r2y = 650, fy = 760;
  const marX = M.lerp(r1x, fin, m), marY = M.lerp(r1y, fy, m), daX = M.lerp(r2x + wMA, fin + wMAR, m), daY = M.lerp(r2y, fy, m);
  const fadeOut = 1 - M.seg(k, 0, .45);
  const T = (s, x, y, col, a) => M.text(c, s, x, y, { size: SZ, weight: 800, align: 'left', color: col, alpha: a });
  if (inA > 0) { c.save(); c.globalAlpha = clamp(inA); T('MAR', marX, marY, m > .05 ? GOLD : '#fff', 1); T('C', r1x + wMAR, r1y, '#fff', fadeOut); c.restore(); }
  if (inB > 0) { c.save(); c.globalAlpha = clamp(inB); T('MA', r2x, r2y, '#fff', fadeOut); T('DA', daX, daY, m > .05 ? GOLD : '#fff', 1); c.restore(); }
  M.text(c, '+', CX, 565, { size: 110, weight: 800, align: 'center', color: '#9fb0c8', alpha: inB * fadeOut });
  if (k >= 1) { const fl = 1 - M.seg(t, 0, .4); }
  return { fy, SZ };
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, map already moving, diving onto 33 Ave + 20 St SW; pin drops; hook on screen from frame 0 (C1, M1)
  { dur: SPLIT, draw: (c, t) => {
      CAM = camLerp(CAMS.inner, CAMS.pin, THUMB ? 1 : M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { soc: THUMB ? 1 : .55 + .45 * M.seg(t, 0, .8), pin: THUMB ? 1 : M.seg(t, .15, .6, 'outBack') });
      lbl(c, PIN, 'MARDA LOOP', { size: 92, dy: 90, color: GOLD, alpha: THUMB ? 1 : M.seg(t, .45, .8) });
      if (THUMB) return;
      dark(c, 150, 700, .66);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 122, maxW: 900, highlight: ['two', 'people', 'streetcar'] });
      frameText(c, 'location approximate');
  } },
  // S0b TWIST: whip to the drawn 1950s marquee, name not lit yet (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      marquee(c, t, .1 + .2 * M.seg(t, 0, 1.4), { zoom: M.lerp(1.18, 1.06, M.seg(t, 0, 1.6, 'outCubic')) });
      dark(c, 150, 700, .66);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 122, maxW: 900, highlight: ['two', 'people', 'streetcar'] });
      plateText(c);
  } },
  // S1 WHERE + WHEN: map hold on the corner, pin pulses; chip 33 AVE + 20 ST SW; stamp 1950s MOVIE THEATRE (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.pin, { x: PIN[0] + 150, y: PIN[1] + 150, z: .6 }, M.seg(t, 0, sp, 'inOutCubic'));
      baseMap(c, t, { soc: 1, pin: 1 });
      lbl(c, [X20 - 380, Y33 + 70], "33 AVE SW", { size: 44, color: '#ffffff', dy: -40 });
      dark(c, 150, 700, .62);
      chipIn(c, '33 AVE + 20 ST SW', t, .1, CX, 250, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['1950s', 120, GOLD], ['MOVIE THEATRE', 84, '#fff']], CX, 500, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'));
      frameText(c, 'location approximate');
  } },
  // S2 HOW: MARC + MADA -> MARDA, then the marquee strip lights (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech, k = M.seg(t, sp * .3, sp * .75);
      const { fy } = merge(c, t, k);
      chipIn(c, "THE OWNERS' FIRST NAMES", t, .05, CX, 300, { size: 52, bg: GOLD, color: '#06101f' });
      const mk = M.seg(t, sp * .8, sp * .8 + .3, 'outBack');
      if (mk > 0) { c.save(); c.globalAlpha = clamp(mk); M.rr(c, 120, 1010, 840, 150, 20); c.fillStyle = '#f4ead2'; c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke();
        for (let i = 0; i < 26; i++) { c.fillStyle = (Math.floor(t * 8) + i) % 3 ? '#ffd56a' : '#8a6a3a'; c.beginPath(); c.arc(140 + i * 31.5, 1000, 8, 0, 7); c.arc(140 + i * 31.5, 1170, 8, 0, 7); c.fill(); }
        M.text(c, 'MARDA THEATRE', CX, 1038, { size: 92, weight: 800, align: 'center', color: '#1b1530', shadow: false }); c.restore(); }
      M.source(c, SRC, 60, 1478, { size: 19 });
  } },
  // S3 WHAT "LOOP" MEANS: schematic No. 7 streetcar loop draws around South Calgary, then the trolley bus turnaround on 33 Ave (C4, C5, M1)
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, l1 = M.seg(t, .3, sp * .5, 'inOutSine'), l2 = M.seg(t, sp * .58, sp * .9, 'outCubic');
      CAM = camLerp({ x: -2050, y: -1900, z: .42 }, CAMS.loop, M.seg(t, 0, sp, 'inOutSine'));
      CAM = camLerp(CAM, { x: -2200, y: -2150, z: .55 }, M.seg(t, sp * .55, sp * .8, 'inOutCubic'));
      baseMap(c, t, { soc: 1, loop: l1, bus: l2, pin: 1 });
      lbl(c, [(X14 + X20) / 2, (Y26 + Y33) / 2], 'SOUTH CALGARY', { size: 58, color: '#0b1f3a', alpha: M.seg(t, .2, .5) * (1 - .6 * l2) });
      dark(c, 150, 640, .62);
      chipIn(c, 'STREETCAR LOOP', t, .4, CX, 270, { size: 58, bg: GOLD, color: '#06101f' });
      chipIn(c, 'LATER: TROLLEY BUS LOOP', t, sp * .58, CX, 400, { size: 54, bg: BLUE, color: '#06101f' });
      chipIn(c, 'route schematic', t, .4, 900, 1400, { size: 34, bg: 'rgba(7,13,24,.8)', color: '#fff' });
      frameText(c);
  } },
  // S4 WHEN: THE THEATRE + THE LOOP slam into MARDA LOOP; 1985 naming contest (C6)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[4].speech;
      CAM = { x: PIN[0] + 150, y: PIN[1] + 300, z: .5 }; baseMap(c, t, { soc: 1, loop: 1, bus: 1, pin: 1 });
      c.fillStyle = 'rgba(8,20,40,.72)'; c.fillRect(0, 0, W, H);
      const a = M.seg(t, .05, sp * .55, 'inCubic');
      if (a < 1) { M.chip(c, 'MARDA THEATRE', M.lerp(-200, CX - 230, a), 620, { align: 'center', size: 62, bg: GOLD, color: '#06101f' }); M.chip(c, 'THE LOOP', M.lerp(W + 200, CX + 280, a), 620, { align: 'center', size: 62, bg: BLUE, color: '#06101f' }); }
      const sk = M.seg(t, sp * .55, sp * .55 + .3, 'outBack');
      if (sk > 0) { const sh = (1 - clamp(sk)) * 14; c.save(); c.translate(Math.sin(t * 90) * sh, 0); stamp(c, [['MARDA LOOP', 150, GOLD]], CX, 640, sk); c.restore(); }
      chipIn(c, '1985 NAMING CONTEST', t, .1, CX, 300, { size: 58, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, SRC, 60, 1478, { size: 19 });
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      marquee(c, t, 1, { zoom: 1.04 });
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .6, sfx: 'pop', gain: -9 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .15, sfx: 'ticks', dur: .8, gain: -15 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .15, sfx: 'pop', gain: -10 }, { t: s(1) + sc[1].speech * .45, sfx: 'stamp', gain: -8 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .05, sfx: 'impact', gain: -9 }, { t: s(2) + sc[2].speech * .3, sfx: 'ticks', dur: 1.0, gain: -15 }, { t: s(2) + sc[2].speech * .8, sfx: 'pop', gain: -9 },
  { t: s(3) - .1, sfx: 'whoosh', gain: -10 }, { t: s(3) + .4, sfx: 'ticks', dur: 2.0, gain: -16 }, { t: s(3) + sc[3].speech * .58, sfx: 'pop', gain: -10 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -10 }, { t: s(4) + sc[4].speech * .55, sfx: 'impact', gain: -6 }, { t: s(4) + sc[4].speech * .55 + .05, sfx: 'stamp', gain: -9 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
