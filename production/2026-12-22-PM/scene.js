/* 2026-12-22 PM fun fact: "This Calgary tower is curved on purpose." (The Bow)
 * Lead identity Data Explainer (kinetic hook, stamps, plan-view diagrams with moving sun/wind) + Civic real map (The Bow's real
 *   OpenStreetMap footprint downtown, the Bow River) + Storyteller drawn plate (the tower at dusk).
 * Continuity anchor: ONE crescent footprint (the real OSM outline), north up, in the map, the sun diagram, the wind diagram and the bow.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-22-PM-the-bow-curved-on-purpose.md, C1-C5).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.4, 5.6, 5.0, 4.8, 2.6];
const S = M.script([
  { text: 'This Calgary tower is curved on purpose.', dur: DURS[0] },
  { text: "The Bow's inner curve faces south, toward the sun, to take in daylight and heat.", dur: DURS[1] },
  { text: 'Its rounded back turns into the prevailing wind, so the tower needed less steel.', dur: DURS[2] },
  { text: 'Even its name comes from that crescent shape, and the view of the Bow River.', dur: DURS[3] },
  { text: 'Did you know why it bends? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Foster + Partners via Dezeen · Zeidler Architecture · Wikipedia';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, GLASS = '#6fa8dc', WIND = '#bfe8ff';
const HOOK = 'Curved on purpose', HL = ['purpose'];
const clamp = v => Math.max(0, Math.min(1, v));

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.035); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function cred(c, first) { c.fillStyle = 'rgba(7,13,24,.62)'; c.fillRect(0, 1440, W, 70); M.source(c, first, 60, 1448, { size: 23 }); M.source(c, SRC, 60, 1478, { size: 21 }); }

// ---------- drawn plate: the tower at dusk (stylised; labelled illustration) ----------
const GY = 1380;
function sky(c) { const s = c.createLinearGradient(0, 0, 0, GY); ['#141d42', '#6b4a7c', '#f0a35e'].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-300, -300, W + 600, GY + 320); }
function towers(c) { const q = M.rng(7); for (let i = 0; i < 12; i++) { const x = -40 + i * 98 + q() * 30, w = 70 + q() * 50, h = 220 + q() * 380; if (x > 250 && x < 760) continue; c.fillStyle = i % 2 ? '#2a2f52' : '#33395f'; c.fillRect(x, GY - h, w, h);
  const r = M.rng(40 + i); for (let yy = GY - h + 20; yy < GY - 20; yy += 34) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (r() > .45) { c.fillStyle = `rgba(255,214,140,${.35 + .4 * r()})`; c.fillRect(xx, yy, 9, 14); } } }
function bowTower(c, t) { // a tall glass tower whose face curves inward (concave), with a triangle grid; generic, not to scale
  const L = 300, R = 780, TOP = 150, mid = (L + R) / 2;
  c.save(); c.beginPath(); c.moveTo(L, GY); c.lineTo(L, TOP); c.quadraticCurveTo(mid, TOP + 70, R, TOP - 10); c.lineTo(R, GY); c.closePath();
  const g = c.createLinearGradient(L, 0, R, 0); g.addColorStop(0, '#1d3a63'); g.addColorStop(.35, '#4f86bf'); g.addColorStop(.55, '#9cc6ea'); g.addColorStop(.75, '#4f86bf'); g.addColorStop(1, '#173257'); c.fillStyle = g; c.fill(); c.clip();
  // warm sunset reflection sweeping across the glass
  const sx = M.lerp(L - 200, R + 200, (t * .25) % 1); const rg = c.createLinearGradient(sx - 160, 0, sx + 160, 0); rg.addColorStop(0, 'rgba(255,190,120,0)'); rg.addColorStop(.5, 'rgba(255,190,120,.35)'); rg.addColorStop(1, 'rgba(255,190,120,0)'); c.fillStyle = rg; c.fillRect(L, TOP - 100, R - L, GY);
  // floors (curved, following the concave face) and the diagrid
  c.strokeStyle = 'rgba(10,25,50,.25)'; c.lineWidth = 2; for (let y = TOP + 30; y < GY; y += 20) { c.beginPath(); c.moveTo(L, y); c.quadraticCurveTo(mid, y + 26, R, y - 4); c.stroke(); }
  c.strokeStyle = 'rgba(235,245,255,.75)'; c.lineWidth = 7; const cols = 4, seg = 150;
  for (let y = TOP - 20; y < GY; y += seg) for (let i = 0; i < cols; i++) { const x0 = L + i * (R - L) / cols, x1 = L + (i + 1) * (R - L) / cols, xm = (x0 + x1) / 2;
    c.beginPath(); c.moveTo(x0, y + seg); c.lineTo(xm, y); c.lineTo(x1, y + seg); c.stroke(); }
  c.restore();
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(R - 18, TOP, 18, GY - TOP);
}
function plate(c, t, o = {}) {
  const z = o.zoom || 1, zy = o.zy || 900; c.save(); c.translate(540, zy); c.scale(z, z); c.translate(-540, -zy);
  sky(c); towers(c); bowTower(c, t);
  const g = c.createLinearGradient(0, GY, 0, H); ['#4a4860', '#24232f'].forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.fillRect(-300, GY, W + 600, H - GY + 300);
  c.restore();
}

// ---------- real geography (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const BLD = ((G.buildings_downtown || {}).items || []);
const BOW = (BLD.find(b => b.name === 'The Bow') || { fp: [[652, 349], [663, 375], [706, 387], [736, 358], [737, 317], [712, 326], [688, 346], [652, 349]] }).fp;
const OUTER = BOW.slice(0, 15), INNER = BOW.slice(14); // rounded back (north) / inner curve (south)
const TIPW = BOW[0], TIPE = BOW[14];
let CAM = { x: 0, y: 400, z: .1 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1060];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { start: { x: 200, y: 600, z: .16 }, site: { x: 660, y: 480, z: 1.0 }, plan: { x: 694, y: 311, z: 6.0 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
function baseMap(c, t, glow, riverK = 0) {
  c.fillStyle = '#b9c3b4'; c.fillRect(0, 0, W, H);
  ((G.communities || {}).items || []).forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.2)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  const rc = riverK > 0 ? `rgb(${Math.round(M.lerp(61, 80, riverK))},${Math.round(M.lerp(120, 170, riverK))},${Math.round(M.lerp(173, 255, riverK))})` : '#3d78ad';
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = rc; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: rc, w: Math.max(6, 70 * CAM.z) })));
  (G.roads || []).forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(255,255,255,.8)', w: Math.max(3, 18 * CAM.z) })));
  BLD.forEach(b => { if (!b.fp || b.name === 'The Bow') return; c.beginPath(); path(c, b.fp, true); c.fillStyle = 'rgba(70,80,100,.5)'; c.fill(); });
  c.save(); c.beginPath(); path(c, BOW, true); c.fillStyle = GOLD; c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 30 * glow; c.fill(); c.lineWidth = 5; c.strokeStyle = '#06101f'; c.stroke(); c.restore();
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); }
function north(c, y = 790) { M.text(c, 'N ↑', 985, y, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); }
function mapCred(c) { c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 70); M.source(c, SRC, 60, 1446, { size: 21 }); M.source(c, MAPC, 60, 1474, { size: 21 }); }

// plan-view diagram background: navy with a faint grid (same camera as the map, zoomed onto the footprint)
function planBg(c) { c.fillStyle = '#0b1f3a'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
function footprint(c, o = {}) {
  c.save(); c.beginPath(); path(c, BOW, true); const g = c.createLinearGradient(0, P([0, 390])[1], 0, P([0, 310])[1]); g.addColorStop(0, '#2c5b8f'); g.addColorStop(1, GLASS); c.fillStyle = g; c.fill();
  c.lineWidth = 6; c.strokeStyle = '#e9f2ff'; c.stroke(); c.restore();
  if (o.inner > 0) { c.save(); c.globalAlpha = clamp(o.inner); c.beginPath(); path(c, INNER); c.lineWidth = 22; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = GOLD; c.shadowColor = 'rgba(242,182,50,1)'; c.shadowBlur = 40; c.stroke(); c.restore(); }
  if (o.outer > 0) { c.save(); c.globalAlpha = clamp(o.outer); c.beginPath(); path(c, OUTER); c.lineWidth = 22; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = WIND; c.shadowColor = 'rgba(191,232,255,1)'; c.shadowBlur = 36; c.stroke(); c.restore(); }
}
function compass(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 2); M.text(c, 'N ↑', 985, 560, { size: 48, weight: 800, color: '#fff' }); M.text(c, 'S ↓', 985, 1180, { size: 48, weight: 800, color: GOLD }); c.restore(); }

// S1: the sun travels along an arc across the south (bottom); rays fill the inner curve
function sunDiagram(c, t, k, rays) {
  const ang = M.lerp(.15, Math.PI - .15, k); const sx = 540 + Math.cos(ang) * 420, sy = 1120 + Math.sin(ang) * 90;
  c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 4; c.setLineDash([14, 14]); c.beginPath(); c.ellipse(540, 1120, 420, 90, 0, .15, Math.PI - .15); c.stroke(); c.setLineDash([]);
  if (rays > 0) { const tg = INNER.map(P); c.save(); c.globalAlpha = clamp(rays) * .8; for (let i = 0; i < tg.length; i += 1) { const [x, y] = tg[i]; const gr = c.createLinearGradient(sx, sy, x, y); gr.addColorStop(0, 'rgba(255,214,100,.9)'); gr.addColorStop(1, 'rgba(255,214,100,.15)'); c.strokeStyle = gr; c.lineWidth = 8; c.beginPath(); c.moveTo(sx, sy); c.lineTo(x, y); c.stroke(); } c.restore(); }
  const r = 54 + 6 * Math.sin(t * 6); c.save(); c.shadowColor = 'rgba(255,200,80,1)'; c.shadowBlur = 50; c.fillStyle = GOLD; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); c.restore();
  c.strokeStyle = GOLD; c.lineWidth = 6; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t; c.beginPath(); c.moveTo(sx + Math.cos(a) * (r + 12), sy + Math.sin(a) * (r + 12)); c.lineTo(sx + Math.cos(a) * (r + 32), sy + Math.sin(a) * (r + 32)); c.stroke(); }
}
// S2: wind streamlines coming onto the rounded back (from the top of the frame) and parting around it
function windLines(c, t, k) {
  if (k <= 0) return; const [cx] = P([694, 350]); const top = P([694, 387])[1], bot = P([694, 312])[1];
  c.save(); c.globalAlpha = clamp(k * 1.5); c.lineCap = 'round';
  for (let i = -6; i <= 6; i++) { if (i === 0) continue; const x0 = cx + i * 70; c.beginPath();
    for (let y = 520; y <= 1280; y += 12) { const d = (y - (top + bot) / 2) / 260, push = Math.exp(-d * d) * Math.max(0, 420 - Math.abs(i) * 52) * Math.sign(i); const x = x0 + push; y === 520 ? c.moveTo(x, y) : c.lineTo(x, y); }
    c.strokeStyle = 'rgba(191,232,255,.55)'; c.lineWidth = 5; c.setLineDash([60, 40]); c.lineDashOffset = -t * 320 - i * 17; c.stroke(); }
  c.setLineDash([]);
  for (let i = -2; i <= 2; i++) { const x = cx + i * 110, y = 560 + ((t * 260 + i * 70) % 120); c.fillStyle = WIND; c.beginPath(); c.moveTo(x, y + 46); c.lineTo(x - 24, y); c.lineTo(x + 24, y); c.closePath(); c.fill(); }
  c.restore();
}
function steelBeams(c, t, k) { // illustrative beams that drop away ("less steel"); not a quantity
  const x = 150, y0 = 1180; for (let i = 0; i < 6; i++) { const gone = i >= 3 ? M.seg(k, (i - 3) * .2, (i - 3) * .2 + .3) : 0; if (gone >= 1) continue;
    c.save(); c.globalAlpha = 1 - gone; c.translate(0, gone * 120); c.fillStyle = '#9aa4b2'; M.rr(c, x - 90, y0 - i * 40, 180, 30, 6); c.fill(); c.fillStyle = '#6c7684'; c.fillRect(x - 90, y0 - i * 40 + 12, 180, 6); c.restore(); }
}
// S3: the crescent gets a string and an arrow (illustration of "crescent shape")
function bowString(c, k, ak) {
  if (k <= 0) return; const a = P(TIPW), b = P(TIPE), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const pull = 70 * clamp(ak); const mm = [m[0], m[1] + pull];
  c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.beginPath(); c.moveTo(a[0], a[1]); const kk = clamp(k); c.lineTo(M.lerp(a[0], mm[0], Math.min(1, kk * 2)), M.lerp(a[1], mm[1], Math.min(1, kk * 2))); if (kk > .5) c.lineTo(M.lerp(mm[0], b[0], (kk - .5) * 2), M.lerp(mm[1], b[1], (kk - .5) * 2)); c.stroke();
  if (ak > 0) { // arrow from the string, through the bow, pointing north (up)
    c.globalAlpha = clamp(ak * 2); const tipY = mm[1] - 620; c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); c.moveTo(mm[0], mm[1]); c.lineTo(mm[0], tipY); c.stroke();
    c.fillStyle = GOLD; c.beginPath(); c.moveTo(mm[0], tipY - 50); c.lineTo(mm[0] - 30, tipY + 10); c.lineTo(mm[0] + 30, tipY + 10); c.closePath(); c.fill();
    c.fillStyle = '#e9f2ff'; c.beginPath(); c.moveTo(mm[0], mm[1]); c.lineTo(mm[0] - 26, mm[1] + 40); c.lineTo(mm[0], mm[1] + 20); c.lineTo(mm[0] + 26, mm[1] + 40); c.closePath(); c.fill(); }
  c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1, C2): frame 0, the drawn tower already on screen and pushing in fast; hook + chip from frame 0
  { dur: SPLIT, draw: (c, t) => {
      plate(c, t, { zoom: THUMB ? 1.0 : M.lerp(1.28, 1.0, M.seg(t, -.15, SPLIT + .1, 'inOutSine')), zy: THUMB ? 900 : M.lerp(700, 900, M.seg(t, 0, SPLIT, 'linear')) });
      if (THUMB) return;
      dark(c, 130, 700, .72);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 132, maxW: 920, highlight: HL });
      M.chip(c, 'THE BOW · DOWNTOWN CALGARY', CX, 600, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a' });
      cred(c, 'illustration');
  } },
  // S0b WHERE (C2): whip to the real map diving onto The Bow's real footprint; Bow River to the north
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = camLerp(CAMS.start, CAMS.site, M.seg(t, -.2, 1.0, 'outCubic'));
      baseMap(c, t, M.seg(t, .2, .7));
      lbl(c, [694, 390], 'THE BOW', { size: 64, color: GOLD, dy: -60, alpha: M.seg(t, .3, .6) });
      lbl(c, [560, 880], 'BOW RIVER', { size: 46, alpha: M.seg(t, .4, .7) });
      dark(c, 130, 620, .74);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 132, maxW: 920, highlight: HL });
      north(c, 1380); mapCred(c);
  } },
  // S1 THE SUN SIDE (C3): plan view, north up; the sun crosses the south; rays fill the inner curve
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech; CAM = camLerp(CAMS.site, CAMS.plan, M.seg(t, -.3, .6, 'inOutCubic'));
      if (t < .45) baseMap(c, t, 1); else planBg(c);
      if (t >= .45) { sunDiagram(c, t, M.seg(t, .5, sp, 'inOutSine'), M.seg(t, sp * .45, sp * .75)); footprint(c, { inner: M.seg(t, sp * .5, sp * .8) }); compass(c, M.seg(t, .5, .9)); }
      dark(c, 130, 600, .7);
      chipIn(c, 'INNER CURVE FACES SOUTH', t, sp * .25, CX, 230, { size: 58, bg: GOLD, color: '#06101f' });
      stamp(c, [['DAYLIGHT + HEAT', 104, GOLD]], CX, 430, M.seg(t, sp * .78, sp * .78 + .3, 'outBack'));
      cred(c, 'diagram, not to scale · footprint: OpenStreetMap contributors');
  } },
  // S2 THE WIND SIDE (C4): same footprint; wind streamlines meet the rounded back and slide around it; beams drop away
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech; CAM = CAMS.plan; planBg(c);
      windLines(c, t, M.seg(t, .05, .5));
      footprint(c, { outer: M.seg(t, sp * .15, sp * .45) });
      M.text(c, 'PREVAILING WIND', 820, 690, { size: 48, weight: 800, align: 'center', color: WIND, alpha: M.seg(t, .2, .5), stroke: 8, strokeColor: '#06101f' });
      steelBeams(c, t, M.seg(t, sp * .6, sp * .95));
      dark(c, 130, 600, .7);
      chipIn(c, 'ROUNDED BACK INTO THE WIND', t, .1, CX, 230, { size: 56, bg: WIND, color: '#06101f' });
      stamp(c, [['LESS STEEL', 108, GOLD], ['NEEDED', 88, '#fff']], CX, 450, M.seg(t, sp * .72, sp * .72 + .3, 'outBack'));
      cred(c, 'diagram, not to scale · footprint: OpenStreetMap contributors');
  } },
  // S3 THE NAME (C5): the crescent gets a string and an arrow, then the camera pulls back to the real map and the Bow River lights up
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech, pb = M.seg(t, sp * .5, sp * .8, 'inOutCubic');
      CAM = camLerp(CAMS.plan, CAMS.site, pb);
      if (pb < .02) { planBg(c); footprint(c, {}); bowString(c, M.seg(t, .1, sp * .3), M.seg(t, sp * .25, sp * .42)); }
      else { baseMap(c, t, 1, M.seg(t, sp * .7, sp * .9)); lbl(c, [694, 390], 'THE BOW', { size: 58, color: GOLD, dy: -60 }); lbl(c, [560, 880], 'BOW RIVER', { size: 60, color: '#ffffff', alpha: M.seg(t, sp * .72, sp * .9) }); north(c, 1380); }
      dark(c, 130, 620, .72);
      chipIn(c, "WHY IT'S CALLED THE BOW", t, .05, CX, 230, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['CRESCENT SHAPE', 100, GOLD]], CX, 420, M.seg(t, sp * .2, sp * .2 + .3, 'outBack') * (1 - M.seg(t, sp * .62, sp * .7)));
      stamp(c, [['+ VIEW OF THE', 80, '#fff'], ['BOW RIVER', 104, GOLD]], CX, 440, M.seg(t, sp * .68, sp * .68 + .3, 'outBack'));
      if (pb < .02) cred(c, 'illustration of the crescent shape · footprint: OpenStreetMap contributors'); else mapCred(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, { zoom: 1.04, zy: 900 });
      c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know why it bends? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['bends?', 'Yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .4, sfx: 'pop', gain: -11 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + p(1) * .25, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .45, sfx: 'riser', dur: p(1) * .3, gain: -16 }, { t: s(1) + p(1) * .78, sfx: 'stamp', gain: -8 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .3, sfx: 'whoosh', dur: .8, gain: -14 }, { t: s(2) + p(2) * .72, sfx: 'stamp', gain: -8 },
  { t: s(3) + .05, sfx: 'whoosh', gain: -11 }, { t: s(3) + p(3) * .2, sfx: 'stamp', gain: -9 }, { t: s(3) + p(3) * .3, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .5, sfx: 'whoosh', gain: -11 }, { t: s(3) + p(3) * .68, sfx: 'stamp', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
