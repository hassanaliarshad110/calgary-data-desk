/* 2026-12-26 PM fun fact: "Everything lit up here wasn't part of Calgary until this century." (Walden / the 2005 south annexation)
 * Lead identity Data Explainer (kinetic hook, stamps, chips, counter) + Civic real-geography map (today's city limit, communities,
 *   rivers and roads from the geo pack; the City's Historic City Annexation polygons, north up) + Storyteller drawn plate (farm fields).
 * Continuity anchor: one gold area (Order In Council 52/2005 polygon) that stays lit in every map scene.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-26-PM-walden-not-calgary.md, C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.3, 4.8, 3.0, 6.6, 2.9];
const S = M.script([
  { text: "Everything lit up here wasn't part of Calgary until this century.", dur: DURS[0] },
  { text: "It joined the city on New Year's Day, two thousand five, from the Municipal District of Foothills.", dur: DURS[1] },
  { text: 'Back then, it was rural land, with farms and pasture.', dur: DURS[2] },
  { text: 'Today, part of it is Walden. In two thousand nine, nobody lived there. Five years later, more than two thousand people did.', dur: DURS[3] },
  { text: 'Did you know it was this new? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Alberta Municipal Government Board Order MGB 115/04 · City of Calgary';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad';
const HOOK = "This wasn't Calgary until this century", HL = ['this', 'century'];

// ---------- data: City of Calgary Open Data, Historic City Annexation (g9nd-fuwf), local metres (x east, y north) ----------
window.PRELOAD = async () => {
  const r = await fetch('annex.json'); window.ANNEX = await r.json();
};
const G = window.GEO || { boundary: [], rivers: [], water: [], roads: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = (G.communities && G.communities.items) || [];
const WALDEN = (COMMS.find(c => c.name === 'WALDEN') || { polys: [] }).polys;
const rivers = (G.rivers || []).filter(r => /Bow River|Elbow River|Fish Creek/.test(r.name));
let CAM = { x: 0, y: 0, z: .03 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: 600, y: -11500, z: .0255 }, south: { x: 2400, y: -15500, z: .042 }, near: { x: 2300, y: -18300, z: .068 }, area: { x: 2700, y: -19700, z: .112 }, walden: { x: 3250, y: -19200, z: .2 } };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
const A05 = () => ((window.ANNEX || {}).annex2005 || [{ polys: [] }])[0].polys;
const PRE = () => (window.ANNEX || {}).pre2005 || [];

function baseMap(c, t, st = {}) {
  // outside the city: rural tan, edge to edge
  c.fillStyle = '#5f6247'; c.fillRect(0, 0, W, H);
  const r = M.rng(11); c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2;
  for (let i = -40; i < 40; i++) { const [x0, y0] = P([i * 1609, 40000]), [x1, y1] = P([i * 1609, -60000]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const [a0, b0] = P([-60000, i * 1609]), [a1, b1] = P([60000, i * 1609]); c.beginPath(); c.moveTo(a0, b0); c.lineTo(a1, b1); c.stroke(); }
  // today's city
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.fillStyle = 'rgba(206,212,206,.93)'; c.fill('evenodd');
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(80,96,116,.35)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  (G.roads || []).forEach(rd => (rd.lines || []).forEach(l => line(c, l, { color: 'rgba(255,255,255,.85)', w: Math.max(2, CAM.z * 90) })));
  const rw = Math.max(5, CAM.z * 200);
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: WATER, w: rv.name === 'Fish Creek' ? rw * .55 : rw })));
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.lineWidth = Math.max(3, CAM.z * 70); c.strokeStyle = '#0b1f3a'; c.stroke();
  // the 2005 area: gold, pulsing glow (continuity anchor)
  const ga = st.gold ?? 1;
  if (ga > 0) { c.save(); if (st.wipe != null) { const [, yTop] = P([0, -18300]), [, yBot] = P([0, -21800]); c.beginPath(); c.rect(0, 0, W, M.lerp(yTop, yBot, st.wipe)); c.clip(); }
    polysPath(c, A05()); c.globalAlpha = ga * (st.goldA ?? .82); c.fillStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 40 + 18 * Math.sin(t * 5); c.fill('evenodd'); c.restore();
    c.save(); c.globalAlpha = ga; polysPath(c, A05()); c.lineWidth = Math.max(4, CAM.z * 90); c.strokeStyle = '#fff3c4'; c.stroke(); c.restore(); }
}
function pre2004(c, t, k) { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5);
  PRE().forEach(pl => { c.beginPath(); pl.forEach(r => ring(c, r)); c.lineWidth = 8; c.strokeStyle = '#0b1f3a'; c.setLineDash([26, 18]); c.lineDashOffset = -t * 40; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ffffff'; c.stroke(); });
  c.restore(); }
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
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 52, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: '#06101f' }); }
function frameText(c, notes) { M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' });
  const n = (notes || []).length; c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436 - n * 28, W, 72 + n * 28); let y = 1446 - n * 28; (notes || []).forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); M.source(c, SRC, 60, y, { size: 21 }); M.source(c, MAPC, 60, y + 28, { size: 21 }); }

// drawn plate inside the gold area: field strips, a pasture, farm buildings (illustration)
function farms(c, t, k) { if (k <= 0) return; c.save(); polysPath(c, A05()); c.clip('evenodd');
  const r = M.rng(7), cols = ['#c9a94a', '#a8b55a', '#d8c27a', '#7f9a4c', '#b99a3e'];
  const [x0, y0] = P([-1700, -18300]), [x1, y1] = P([7100, -21800]); const step = Math.max(10, 420 * CAM.z);
  for (let y = y0, i = 0; y < y1; y += step, i++) { const vis = M.seg(k, i * .02, i * .02 + .25); if (vis <= 0) continue; c.globalAlpha = vis; c.fillStyle = cols[i % cols.length]; c.fillRect(x0 - 40, y, (x1 - x0 + 80) * vis, step - 2); c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = x0; x < x1; x += 14) c.fillRect(x, y, 2, step - 2); }
  c.globalAlpha = M.seg(k, .4, .8); c.fillStyle = '#6f9a46'; const [px, py] = P([600, -19100]); c.beginPath(); c.ellipse(px, py, 1900 * CAM.z, 1100 * CAM.z, .2, 0, 7); c.fill(); // pasture
  c.strokeStyle = '#efe3c0'; c.lineWidth = 3; c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
  [[600, -19100], [4300, -20300], [-500, -20900], [2600, -18700], [5600, -21200]].forEach(([fx, fy], j) => { const kk = M.seg(k, .45 + j * .08, .65 + j * .08, 'outBack'); if (kk <= 0) return; const [x, y] = P([fx, fy]); const s = 3200 * CAM.z * kk / 10; c.globalAlpha = 1;
    c.fillStyle = '#a8322d'; c.fillRect(x - s * 1.3, y - s * .5, s * 2.6, s * 1.6); c.beginPath(); c.moveTo(x - s * 1.5, y - s * .5); c.lineTo(x, y - s * 1.6); c.lineTo(x + s * 1.5, y - s * .5); c.closePath(); c.fillStyle = '#5b1f1c'; c.fill();
    c.fillStyle = '#d9d2c3'; c.fillRect(x + s * 1.6, y - s * 1.4, s * .7, s * 2.5); });
  c.restore(); }
// Walden: outline, then rows of drawn houses popping in (illustration of homes, not a count)
function walden(c, t, kOut, kHouses) { if (kOut <= 0) return; c.save();
  polysPath(c, WALDEN); c.globalAlpha = Math.min(1, kOut * 1.4); c.fillStyle = 'rgba(11,31,58,.55)'; c.fill('evenodd');
  if (kHouses > 0) { c.save(); polysPath(c, WALDEN); c.clip('evenodd'); const r = M.rng(3); const g = 230 * CAM.z, bb = [800, -18200, 5200, -20600];
    const [ax, ay] = P([bb[0], bb[1]]), [bx, by] = P([bb[2], bb[3]]); let i = 0;
    for (let y = ay; y < by; y += g) for (let x = ax; x < bx; x += g) { const d = r(); const kk = M.seg(kHouses, d * .8, d * .8 + .2, 'outBack'); i++; if (kk <= 0) continue; const s = g * .32 * kk;
      c.fillStyle = d > .5 ? '#f4efe4' : '#e2d6bd'; c.fillRect(x - s, y - s * .6, s * 2, s * 1.4); c.beginPath(); c.moveTo(x - s * 1.15, y - s * .6); c.lineTo(x, y - s * 1.4); c.lineTo(x + s * 1.15, y - s * .6); c.closePath(); c.fillStyle = d > .5 ? '#55657d' : '#7a5643'; c.fill(); }
    c.restore(); }
  polysPath(c, WALDEN); c.globalAlpha = Math.min(1, kOut * 1.4); c.lineWidth = 10; c.strokeStyle = '#ffffff'; c.setLineDash([]); c.stroke();
  c.restore(); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, today's whole city with the 2005 area already glowing; slow push; hook words from frame 0 (C1, C3)
  { dur: SPLIT, draw: (c, t) => {
      CAM = camLerp(CAMS.city, { ...CAMS.city, z: .028, y: -12500 }, THUMB ? .2 : M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { gold: 1, goldA: .92 });
      if (THUMB) return;
      { const [rx, ry] = P([2700, -20000]); const pr = 70 + 18 * Math.sin(t * 7); c.save(); c.strokeStyle = '#fff3c4'; c.lineWidth = 7; c.globalAlpha = .9; c.beginPath(); c.arc(rx, ry, pr + M.seg(t, 0, .5) * 10, 0, 7); c.stroke(); c.restore(); }
      lbl(c, [-14500, -9000], 'CALGARY TODAY', { size: 50, color: '#ffffff', align: 'left', alpha: M.seg(t, .3, .6) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      frameText(c, []);
  } },
  // S0b TWIST: whip-zoom south onto the lit area (C1, C3)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp({ ...CAMS.south, z: .05 }, CAMS.south, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { gold: 1 });
      lbl(c, [2600, -17600], 'LIT: OUTSIDE THE CITY', { size: 50, color: '#fff3c4', alpha: M.seg(t, .2, .5) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: HL });
      frameText(c, []);
  } },
  // S1 WHEN / FROM WHERE: dashed 2004 city limit; the gold area wipes in as the limit grows; date stamp; chips (C1, C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.south, CAMS.near, M.seg(t, 0, sp * .6, 'inOutCubic'));
      const w = M.seg(t, sp * .25, sp * .55, 'inOutCubic');
      baseMap(c, t, { gold: 1, wipe: w });
      pre2004(c, t, M.seg(t, .1, .5));
      { const [, ly] = P([0, -16700]); M.text(c, 'CITY LIMIT, 2004', 60, ly, { size: 50, weight: 800, color: '#ffffff', alpha: M.seg(t, .3, .6), stroke: 8, strokeColor: '#06101f' }); }
      lbl(c, [2700, -22600], 'SOUTH OF THE CITY · WEST OF THE BOW', { size: 40, color: '#fff3c4', alpha: M.seg(t, sp * .55, sp * .7) });
      dark(c, 150, 760, .58);
      stamp(c, [['JAN 1, 2005', 120, '#ffffff']], CX, 330, M.seg(t, sp * .25, sp * .25 + .3, 'outBack'));
      chipIn(c, 'FROM THE MD OF FOOTHILLS', t, sp * .62, CX, 560, { bg: '#ffffff', color: '#0b1f3a' });
      frameText(c, ['Limits: City of Calgary Historic City Annexation (OIC 52/2005)']);
  } },
  // S2 WHAT IT WAS: zoom in; drawn field strips, pasture and farm buildings fill the gold area (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      CAM = camLerp(CAMS.near, CAMS.area, M.seg(t, 0, sc[2].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .55 });
      farms(c, t, M.seg(t, .05, sp * .9, 'linear'));
      dark(c, 150, 600, .55);
      stamp(c, [['FARMS & PASTURE', 104, GOLD]], CX, 360, M.seg(t, sp * .3, sp * .3 + .3, 'outBack'), { rot: .03 });
      frameText(c, ['Fields and buildings: illustration']);
  } },
  // S3 TODAY: zoom to Walden; outline; homes pop in; counter 2009: 0 -> 2014: 2,181 (C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      CAM = camLerp(CAMS.area, CAMS.walden, M.seg(t, 0, 1.0, 'inOutCubic'));
      baseMap(c, t, { gold: 1, goldA: .5 });
      farms(c, t, 1 - M.seg(t, sp * .45, sp * .75));
      const kc = M.seg(t, sp * .55, sp * .9, 'linear');
      walden(c, t, M.seg(t, .3, .7), kc);
      lbl(c, [3000, -19500], 'WALDEN', { size: 110, color: '#ffffff', alpha: M.seg(t, .4, .8) });
      dark(c, 150, 720, .62);
      const yr = kc >= 1 ? '2014' : '2009';
      chipIn(c, yr, t, sp * .3, CX, 250, { bg: kc >= 1 ? GOLD : '#ffffff', color: '#0b1f3a', size: 64 });
      if (t > sp * .3) { M.counter(c, 2181, kc, CX, 380, { size: 170, slam: true }); M.text(c, 'RESIDENTS', CX, 575, { size: 56, weight: 800, align: 'center', color: GOLD }); }
      frameText(c, ['Population: City of Calgary civic census · homes: illustration']);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      CAM = CAMS.walden; baseMap(c, t, { gold: 1, goldA: .5 }); walden(c, t, 1, 1);
      c.fillStyle = 'rgba(8,20,40,.84)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know it was this new? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + sc[1].speech * .25, sfx: 'stamp', gain: -7 }, { t: S1 + sc[1].speech * .62, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .1, sfx: 'ticks', dur: 1.8, gain: -16 }, { t: S2 + sc[2].speech * .3, sfx: 'stamp', gain: -8 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + sc[3].speech * .3, sfx: 'pop', gain: -10 }, { t: S3 + sc[3].speech * .55, sfx: 'ticks', dur: sc[3].speech * .35, gain: -14 }, { t: S3 + sc[3].speech * .9, sfx: 'impact', gain: -9 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
