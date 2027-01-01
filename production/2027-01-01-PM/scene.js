/* 2027-01-01 PM fun fact: "This Calgary theatre used to pump the city's water." (Pumphouse Theatre, Sunalta)
 * Lead identity Data Explainer (kinetic hook, name-plate slam, stamps, chips) + Civic real-geography map (today's city limit,
 *   community outlines, Bow and Elbow, main roads, Glenmore Reservoir, north up) + Storyteller drawn plate (a brick pumphouse
 *   on the riverbank with an animated cutaway: river water in, pumps, pipe out; then the pump room becomes a stage).
 * Continuity anchor: the gold pumphouse pin with a water-blue ripple in every map scene; the same drawn building in every plate scene.
 * Every on-screen fact maps to the audited claims table (packages/2027-01-01-PM-pumphouse-theatre-water.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.2, 3.6, 3.9, 3.2, 4.4, 4.2, 2.4];
const S = M.script([
  { text: "This Calgary theatre used to pump the city's water.", dur: DURS[0] },
  { text: 'This is the Pumphouse Theatre, beside the Bow River in Sunalta.', dur: DURS[1] },
  { text: 'It was built in nineteen thirteen as a City water pumping station.', dur: DURS[2] },
  { text: "It pumped water from the river into the city's pipes.", dur: DURS[3] },
  { text: "Until the Glenmore water plant opened, it was Calgary's main pumping station.", dur: DURS[4] },
  { text: 'Today, its old pump room is a stage, the Joyce Doolittle Theatre.', dur: DURS[5] },
  { text: 'Did you know this? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Canadian Register of Historic Places · City of Calgary Archives';
const SRC2 = 'CBC · Pumphouse Theatres (history)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad', NAVY = '#0b1f3a', BRICK = '#b5523b';
const HOOK = "This theatre pumped Calgary's water", HL = ['pumped', 'water'];
const PIN = [-1960, 300];

const G = window.GEO || { boundary: [], rivers: [], water: [], roads: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = (G.communities && G.communities.items) || [];
const poly = n => (COMMS.find(c => c.name === n) || { polys: [] }).polys;
const SUN = poly('SUNALTA');
const GLEN = ((G.water || []).find(w => w.name === 'Glenmore Reservoir') || { polys: [] }).polys;
const rivers = (G.rivers || []).filter(r => /Bow River|Elbow River|Nose Creek/.test(r.name));
let CAM = { x: 0, y: 0, z: .03 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -1500, y: 800, z: .03 }, bow: { x: -1900, y: 0, z: .16 }, sun: { x: -2000, y: -100, z: .3 }, pipe: { x: -1100, y: 100, z: .2 }, glen: { x: -2600, y: -3000, z: .095 } };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
function glow(c, t, polys, a, fillA, col) {
  if (a <= 0) return; c.save(); polysPath(c, polys); c.globalAlpha = a * fillA; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 40 + 18 * Math.sin(t * 5); c.fill('evenodd'); c.restore();
  c.save(); c.globalAlpha = a; polysPath(c, polys); c.lineWidth = Math.max(4, CAM.z * 30); c.strokeStyle = '#fff3c4'; c.stroke(); c.restore();
}
function pin(c, t, a = 1) {
  if (a <= 0) return; const [x, y] = P(PIN); c.save(); c.globalAlpha = a;
  for (let i = 0; i < 2; i++) { const ph = ((t * .9 + i * .5) % 1); c.beginPath(); c.arc(x, y, 30 + ph * 90, 0, 7); c.strokeStyle = `rgba(140,200,255,${(1 - ph) * .9})`; c.lineWidth = 8; c.stroke(); }
  c.beginPath(); c.arc(x, y, 30, 0, 7); c.fillStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0;
  c.lineWidth = 7; c.strokeStyle = '#fff3c4'; c.stroke(); c.restore();
}
function baseMap(c, t, st = {}) {
  c.fillStyle = '#5f6247'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2;
  for (let i = -40; i < 40; i++) { const [x0, y0] = P([i * 1000, 40000]), [x1, y1] = P([i * 1000, -60000]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const [a0, b0] = P([-60000, i * 1000]), [a1, b1] = P([60000, i * 1000]); c.beginPath(); c.moveTo(a0, b0); c.lineTo(a1, b1); c.stroke(); }
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.fillStyle = 'rgba(206,212,206,.93)'; c.fill('evenodd');
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(80,96,116,.35)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  (G.roads || []).forEach(rd => (rd.lines || []).forEach(l => line(c, l, { color: 'rgba(255,255,255,.85)', w: Math.max(2, CAM.z * 60) })));
  const rw = Math.max(5, CAM.z * 160);
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: st.bowGlow && rv.name === 'Bow River' ? '#6fb3ff' : WATER, w: rv.name === 'Nose Creek' ? rw * .5 : rw })));
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.lineWidth = Math.max(3, CAM.z * 60); c.strokeStyle = NAVY; c.stroke();
  glow(c, t, SUN, st.sun || 0, .4, '#f6dc96');
  glow(c, t, GLEN, st.glen || 0, .55, '#7fd0ff');
  if (st.pipe > 0) { // pipe line from the pumphouse toward the city (C5): drawn progressively, water dashes moving
    const path = [PIN, [-1960, -260], [-1200, -300], [0, -300], [1200, -300]]; const L = [];
    let tot = 0; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); L.push(d); tot += d; }
    let rem = tot * st.pipe; const pts = [path[0]];
    for (let i = 1; i < path.length && rem > 0; i++) { const k = Math.min(1, rem / L[i - 1]); pts.push([M.lerp(path[i - 1][0], path[i][0], k), M.lerp(path[i - 1][1], path[i][1], k)]); rem -= L[i - 1]; }
    line(c, pts, { color: '#0c3c73', w: Math.max(10, CAM.z * 110) });
    c.save(); c.setLineDash([30, 26]); c.lineDashOffset = -t * 160; line(c, pts, { color: '#9fe0ff', w: Math.max(5, CAM.z * 50) }); c.restore();
  }
  pin(c, t, st.pin ?? 1);
}
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = o.bg || 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); }
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 52, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: '#06101f' }); }
function frameText(c, notes, map = true) { if (map) M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' });
  const all = (notes || []).concat([SRC, SRC2]).concat(map ? [MAPC] : []); const n = all.length;
  c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1556 - n * 28, W, 16 + n * 28); let y = 1566 - n * 28; all.forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); }
function plate(c, lines, x, y, kIn, o = {}) {
  if (kIn <= 0) return; const s = M.lerp(1.6, 1, Math.min(1, kIn));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -.02); c.scale(s, s); c.globalAlpha = Math.min(1, kIn * 1.6);
  const size = o.size || 112; c.font = M.font(size, 900); const ww = Math.max(...lines.map(l => c.measureText(l).width)) + 110, hh = size * (1.1 * lines.length + .35);
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 26); c.fillStyle = o.bg || '#7a2e22'; c.fill(); c.shadowColor = 'transparent';
  M.rr(c, -ww / 2 + 12, -hh / 2 + 12, ww - 24, hh - 24, 18); c.lineWidth = 7; c.strokeStyle = GOLD; c.stroke();
  let yy = -hh / 2 + size * .22; lines.forEach(l => { M.text(c, l, 0, yy, { size, weight: 900, align: 'center', color: '#ffffff', shadow: false }); yy += size * 1.1; });
  c.restore();
}
// ---- drawn plate (illustration): brick pumphouse on the riverbank. o: zoom, ox, sign (theatre marquee), flow (intake/pipe water),
//      cut (cutaway showing pumps), stage (pump room becomes a stage), era (sepia 1913 tint)
function mix(a, b, k) { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; }
function pumphouse(c, t, o = {}) {
  const z = o.zoom || 1, ox = o.ox || 0;
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1b2f52'); sky.addColorStop(.42, '#d58f5c'); sky.addColorStop(.6, '#e9c38b'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + ox, 1120); c.scale(z, z); c.translate(-CX, -1120);
  c.fillStyle = '#4d5a3c'; c.fillRect(-400, 880, W + 800, 100);
  for (let i = -3; i < 16; i++) { c.beginPath(); c.arc(i * 90 + 20, 900 + 20 * Math.sin(i * 1.7), 60, 0, 7); c.fillStyle = i % 2 ? '#3c4a30' : '#46553a'; c.fill(); }
  c.fillStyle = '#7b6a47'; c.fillRect(-400, 1220, W + 800, 90);
  c.fillStyle = WATER; c.fillRect(-400, 1300, W + 800, H);
  c.strokeStyle = 'rgba(210,235,255,.55)'; c.lineWidth = 6; c.lineCap = 'round';
  for (let r = 0; r < 9; r++) for (let i = -2; i < 9; i++) { const x = ((i * 190 + t * (110 + r * 12) + r * 70) % (W + 400)) - 200, y = 1350 + r * 70; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 80, y); c.stroke(); }
  const bx = CX - 380, by = 1230, bw = 760, bh = 250;
  if ((o.flow || 0) > 0) { // intake from the river (C5)
    c.fillStyle = '#8c8f94'; c.fillRect(bx + 60, by - 10, 70, 230 * o.flow + 20);
    c.save(); c.setLineDash([26, 22]); c.lineDashOffset = t * 140; c.strokeStyle = '#bfe9ff'; c.lineWidth = 20; c.beginPath(); c.moveTo(bx + 95, by + 240 * o.flow); c.lineTo(bx + 95, by - 40); c.stroke(); c.restore();
  }
  const wall = o.era ? mix(BRICK, '#a0704a', o.era) : BRICK;
  c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 30; c.fillStyle = wall; c.fillRect(bx, by - bh, bw, bh); c.shadowColor = 'transparent';
  c.strokeStyle = 'rgba(60,20,10,.28)'; c.lineWidth = 2;
  for (let yy = by - bh + 14; yy < by; yy += 14) { c.beginPath(); c.moveTo(bx, yy); c.lineTo(bx + bw, yy); c.stroke(); }
  c.beginPath(); c.moveTo(bx - 40, by - bh); c.lineTo(bx + 150, by - bh - 170); c.lineTo(bx + bw - 150, by - bh - 170); c.lineTo(bx + bw + 40, by - bh); c.closePath(); c.fillStyle = '#4a3b35'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,.08)'; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(bx - 40 + i * 30, by - bh - i * 28); c.lineTo(bx + bw + 40 - i * 30, by - bh - i * 28); c.stroke(); }
  const ix = bx + 40, iy = by - bh + 40, iw = bw - 80, ih = bh - 80;
  const cut = Math.max(o.cut || 0, o.stage || 0);
  const lit = Math.max(o.sign || 0, o.stage || 0);
  for (let i = 0; i < 6; i++) { const wx = bx + 70 + i * 112, wy = by - bh + 60; c.beginPath(); c.moveTo(wx, wy + 120); c.lineTo(wx, wy + 30); c.arc(wx + 30, wy + 30, 30, Math.PI, 0); c.lineTo(wx + 60, wy + 120); c.closePath(); c.fillStyle = mix('#1d2c44', '#ffd27a', Math.min(1, lit)); c.fill(); c.lineWidth = 5; c.strokeStyle = '#e8d9c0'; c.stroke(); }
  if (cut > 0) {
    c.save(); c.globalAlpha = Math.min(1, cut); c.fillStyle = mix('#c9ccd1', '#2a1020', o.stage || 0); c.fillRect(ix, iy, iw, ih); c.lineWidth = 6; c.strokeStyle = '#f3e6cf'; c.strokeRect(ix, iy, iw, ih);
    const pumpsA = (1 - (o.stage || 0));
    if (pumpsA > 0) { c.globalAlpha = Math.min(1, cut) * pumpsA;
      c.strokeStyle = '#6f8fb0'; c.lineWidth = 22; c.beginPath(); c.moveTo(ix + 20, iy + ih * .55); c.lineTo(ix + iw - 10, iy + ih * .55); c.stroke();
      c.save(); c.setLineDash([20, 16]); c.lineDashOffset = -t * 140; c.strokeStyle = '#bfe9ff'; c.lineWidth = 9; c.beginPath(); c.moveTo(ix + 20, iy + ih * .55); c.lineTo(ix + iw - 10, iy + ih * .55); c.stroke(); c.restore();
      [ix + iw * .32, ix + iw * .68].forEach((px, k) => { const py = iy + ih * .55, r = 48; c.fillStyle = '#3f5874'; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill();
        c.strokeStyle = '#dfe8f2'; c.lineWidth = 7; for (let j = 0; j < 4; j++) { const a = t * 6 * (k ? -1 : 1) + j * Math.PI / 2; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * r * .85, py + Math.sin(a) * r * .85); c.stroke(); } });
      M.text(c, 'PUMPS', ix + iw / 2, iy + 6, { size: 38, weight: 800, align: 'center', color: '#0b1f3a', shadow: false });
    }
    const st = o.stage || 0;
    if (st > 0) { c.globalAlpha = Math.min(1, cut) * st;
      const cone = c.createRadialGradient(ix + iw / 2, iy, 10, ix + iw / 2, iy + ih, iw * .5); cone.addColorStop(0, 'rgba(255,230,160,.95)'); cone.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = cone; c.fillRect(ix, iy, iw, ih);
      c.fillStyle = '#5a1b16'; c.fillRect(ix, iy + ih - 40, iw, 40);
      const cw = iw * .24; c.fillStyle = '#b3201f';
      c.fillRect(ix, iy, cw, ih - 40); c.fillRect(ix + iw - cw, iy, cw, ih - 40);
      c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let j = 1; j < 5; j++) { c.beginPath(); c.moveTo(ix + j * cw / 5, iy); c.lineTo(ix + j * cw / 5, iy + ih - 40); c.stroke(); c.beginPath(); c.moveTo(ix + iw - j * cw / 5, iy); c.lineTo(ix + iw - j * cw / 5, iy + ih - 40); c.stroke(); }
      c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(ix + iw / 2, iy + ih - 70, 22, 0, 7); c.fill(); c.fillRect(ix + iw / 2 - 18, iy + ih - 52, 36, 20);
    }
    c.restore();
  }
  if ((o.flow || 0) > 0) { const k = o.flow; c.fillStyle = '#8c8f94'; c.fillRect(bx + bw - 10, by - 90, (W - bx - bw + 420) * k, 56);
    c.save(); c.setLineDash([26, 22]); c.lineDashOffset = -t * 160; c.strokeStyle = '#bfe9ff'; c.lineWidth = 18; c.beginPath(); c.moveTo(bx + bw, by - 62); c.lineTo(bx + bw + (W - bx - bw + 420) * k, by - 62); c.stroke(); c.restore(); }
  c.fillStyle = '#3a2a1c'; c.fillRect(CX - 45, by - 120, 90, 120);
  if ((o.sign || 0) > 0) { c.save(); c.globalAlpha = Math.min(1, o.sign); const mw = 330, mh = 74, mx = CX - mw / 2, my = by - 205; M.rr(c, mx, my, mw, mh, 12); c.fillStyle = '#12233f'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#ffd27a'; c.stroke();
    for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(mx + 14 + i * (mw - 28) / 13, my - 10, 6, 0, 7); c.fillStyle = (Math.floor(t * 8) + i) % 3 ? '#ffe9a8' : '#fff'; c.fill(); }
    M.text(c, 'THEATRE', CX, my + 12, { size: 48, weight: 900, align: 'center', color: '#ffd27a', shadow: false }); c.restore(); }
  c.restore();
  if (o.era) { c.save(); c.globalAlpha = .22 * o.era; c.fillStyle = '#8a6a3a'; c.fillRect(0, 0, W, H); c.restore(); }
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, the subject: drawn pumphouse with its theatre sign, river flowing, fast push-in; hook words from frame 0 (C8)
  { dur: SPLIT, draw: (c, t) => {
      pumphouse(c, t, { zoom: THUMB ? 1.12 : M.lerp(1.0, 1.22, M.seg(t, 0, SPLIT, 'outCubic')), sign: 1, ox: THUMB ? 0 : M.lerp(0, -20, M.seg(t, 0, SPLIT)) });
      if (THUMB) return;
      dark(c, 130, 700, .6);
      M.kinetic(c, HOOK, t, CX, 240, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      frameText(c, ['Building: illustration'], false);
  } },
  // S0b WHERE: whip to today's map, onto the Bow west of downtown; pulsing pin (C2)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp(CAMS.city, CAMS.bow, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { sun: M.seg(t, d * .4, d * .8) * .8 });
      lbl(c, [PIN[0], PIN[1] - 700], 'THIS BUILDING', { size: 54, color: '#fff3c4', alpha: M.seg(t, .15, .45) });
      lbl(c, [300, 150], 'DOWNTOWN', { size: 42, color: '#ffffff', alpha: M.seg(t, .3, .6) });
      dark(c, 130, 700, .58);
      M.kinetic(c, HOOK, t + 5, CX, 240, { size: 128, maxW: 900, highlight: HL });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S1 NAME + WHERE: plate PUMPHOUSE / THEATRE; Bow River and Sunalta labelled (C1, C2)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.bow, CAMS.sun, M.seg(t, 0, sc[1].sceneDur, 'inOutSine'));
      baseMap(c, t, { sun: .9, bowGlow: M.seg(t, sp * .5, sp * .6) > 0 });
      lbl(c, [-2900, 150], 'BOW RIVER', { size: 50, color: '#cfe9ff', alpha: M.seg(t, sp * .5, sp * .5 + .3) });
      lbl(c, [-2250, -450], 'SUNALTA', { size: 54, color: '#fff3c4', alpha: M.seg(t, sp * .75, sp * .75 + .3) });
      dark(c, 110, 760, .6);
      plate(c, ['PUMPHOUSE', 'THEATRE'], CX, 390, M.seg(t, .05, .4, 'outBack'), { size: 112 });
      chipIn(c, 'BESIDE THE BOW RIVER', t, sp * .45, CX, 690, { bg: '#ffffff', color: NAVY, size: 50 });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S2 BUILT: drawn pumphouse in 1913 tint, no theatre sign; stamp 1913; chips (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      pumphouse(c, t, { zoom: M.lerp(1.05, 1.15, M.seg(t, 0, sc[2].sceneDur)), era: 1 });
      dark(c, 110, 820, .55);
      stamp(c, [['1913', 150, '#ffffff']], CX, 320, M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { rot: .04 });
      chipIn(c, 'BOW RIVER PUMPHOUSE NO. 2', t, sp * .55, CX, 560, { bg: GOLD, color: NAVY, size: 50 });
      chipIn(c, 'A CITY WATER PUMPING STATION', t, sp * .7, CX, 670, { bg: '#ffffff', color: NAVY, size: 48 });
      frameText(c, ['Building: illustration'], false);
  } },
  // S3 HOW IT WORKED: cutaway: river water in, pumps spin, pipe out to the city (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      pumphouse(c, t, { zoom: M.lerp(1.0, .94, M.seg(t, 0, sc[3].sceneDur)), era: .6, cut: M.seg(t, .05, .4), flow: M.seg(t, sp * .2, sp * .9, 'inOutSine') });
      dark(c, 110, 700, .55);
      stamp(c, [['RIVER → CITY PIPES', 92, '#ffffff']], CX, 360, M.seg(t, sp * .35, sp * .35 + .3, 'outBack'), { rot: -.03, color: '#9fe0ff' });
      frameText(c, ['Building and pumps: illustration'], false);
  } },
  // S4 MAIN STATION, THEN GLENMORE: map: pipe line draws toward downtown; camera pulls out; Glenmore lights (C6)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech;
      const kOut = M.seg(t, sp * .45, sp * .75, 'inOutSine');
      CAM = camLerp(camLerp(CAMS.bow, CAMS.pipe, M.seg(t, 0, sp * .4, 'inOutSine')), CAMS.glen, kOut);
      const kg = M.seg(t, sp * .7, sp * .7 + .35);
      baseMap(c, t, { sun: .5 * (1 - kOut), pipe: M.seg(t, .05, sp * .45, 'inOutSine'), glen: kg });
      lbl(c, [300, 150], 'DOWNTOWN', { size: 42, color: '#ffffff', alpha: 1 - kOut });
      lbl(c, [-3300, -4300], 'GLENMORE', { size: 52, color: '#cfe9ff', alpha: kg });
      lbl(c, [-3300, -4300], 'WATER PLANT', { size: 52, color: '#cfe9ff', alpha: kg, dy: 60 });
      dark(c, 110, 800, .6);
      stamp(c, [["CITY'S MAIN", 90, '#ffffff'], ['PUMPING STATION', 90, '#ffffff']], CX, 380, M.seg(t, .1, .4, 'outBack'), { rot: -.03 });
      chipIn(c, 'GLENMORE TOOK OVER IN 1933', t, sp * .75, CX, 660, { bg: '#9fe0ff', color: NAVY, size: 48 });
      frameText(c, ['Pipe line: illustration of the route toward the city']);
  } },
  // S5 TODAY: the drawing transforms: pumps fade, stage light and curtains; theatre sign relights (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[5].speech;
      const ks = M.seg(t, sp * .25, sp * .65, 'inOutSine');
      pumphouse(c, t, { zoom: M.lerp(1.0, 1.1, M.seg(t, 0, sc[5].sceneDur)), cut: 1, stage: ks, sign: M.seg(t, sp * .5, sp * .7) });
      dark(c, 110, 760, .55);
      stamp(c, [['OLD PUMP ROOM', 96, '#ffffff']], CX, 330, M.seg(t, .05, .35, 'outBack'), { rot: -.03 });
      chipIn(c, 'NOW: JOYCE DOOLITTLE THEATRE', t, sp * .6, CX, 580, { bg: GOLD, color: NAVY, size: 48 });
      frameText(c, ['Building: illustration'], false);
  } },
  // S6 QUESTION: no end card (under 2:00)
  { dur: sc[6].sceneDur, draw: (c, t) => {
      pumphouse(c, t, { zoom: 1.05, sign: 1 });
      c.fillStyle = 'rgba(8,20,40,.84)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, sp = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .25, sfx: 'pop', gain: -13 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -12 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .1, sfx: 'stamp', gain: -7 }, { t: s(1) + sp(1) * .45, sfx: 'pop', gain: -11 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + sp(2) * .3, sfx: 'stamp', gain: -7 }, { t: s(2) + sp(2) * .55, sfx: 'pop', gain: -12 }, { t: s(2) + sp(2) * .7, sfx: 'pop', gain: -12 },
  { t: s(3) - .1, sfx: 'whoosh', gain: -10 }, { t: s(3) + sp(3) * .2, sfx: 'ticks', dur: 1.2, gain: -13 }, { t: s(3) + sp(3) * .35, sfx: 'stamp', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -10 }, { t: s(4) + .12, sfx: 'stamp', gain: -8 }, { t: s(4) + sp(4) * .45, sfx: 'whoosh', gain: -14 }, { t: s(4) + sp(4) * .7, sfx: 'pop', gain: -11 }, { t: s(4) + sp(4) * .75, sfx: 'pop', gain: -12 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -12 }, { t: s(5) + .08, sfx: 'stamp', gain: -8 }, { t: s(5) + sp(5) * .3, sfx: 'impact', gain: -10 }, { t: s(5) + sp(5) * .6, sfx: 'pop', gain: -11 },
  { t: s(6) - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
