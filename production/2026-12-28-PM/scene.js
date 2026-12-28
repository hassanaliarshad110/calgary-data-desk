/* 2026-12-28 PM fun fact: "Pelicans have been seen fishing right here in Calgary." (American white pelicans on the Bow River)
 * Lead identity Data Explainer (kinetic hook, span bar, stamp, chips) + Civic real-geography map (Bow River from the geo pack,
 *   City community lines, north up, pins for Calgary Zoo, Inglewood Bird Sanctuary, Fish Creek) + Storyteller drawn plates
 *   (pelicans, river island, migration sweep: labelled illustration).
 * Continuity anchor: the glowing blue-white Bow River line [BOW-GLOW]; pelicans white with black wing tips and orange bill [PELICAN].
 * Every on-screen fact maps to the audited claims table (packages/2026-12-28-PM-bow-river-pelicans.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 3.4, 3.8, 4.6, 2.6, 2.3];
const S = M.script([
  { text: 'Pelicans have been seen fishing right here in Calgary.', dur: DURS[0] },
  { text: 'American white pelicans, with wings up to nearly three metres across.', dur: DURS[1] },
  { text: "They've been spotted on the Bow River from the zoo down to Fish Creek.", dur: DURS[2] },
  { text: 'The twist? A biologist said the ones on the Bow were teenagers, too young to breed.', dur: DURS[3] },
  { text: 'In the fall, they fly south to the United States.', dur: DURS[4] },
  { text: 'Have you seen them? Yes or no?', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Source: CBC News, Jul 15, 2019 (biologist Chris Fisher)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad', NAVY = '#0b1f3a', ORANGE = '#f2913a';
const HOOK = 'Pelicans? In Calgary?', HL = ['pelicans', 'calgary'];

window.PRELOAD = async () => { const r = await fetch('route.json'); window.RT = await r.json(); };
const G = window.GEO || { rivers: [], water: [], communities: { items: [] } };
const COMMS = (G.communities && G.communities.items) || [];
const rivers = (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name));
const ROUTE = () => (window.RT && window.RT.route) || [];
const ZOO = [3216, -229], IBS = [4506, -1692], FISH = [4321, -15516];
let CAM = { x: 2500, y: -6000, z: .09 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
function camAt(x, y, z, sy = 860) { return { x, y: y + (sy - 860) / z, z }; }
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { hook: camAt(2600, -3200, .17, 900), hook2: camAt(2900, -2400, .21, 900), bow: camAt(2000, 300, .26, 950), bow2: camAt(2100, 250, .31, 950),
  route: camAt(3300, -7870, .045, 900), city: camAt(2500, -6500, .05, 800) };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }

function baseMap(c, t, st = {}) {
  c.fillStyle = '#c9cfc9'; c.fillRect(0, 0, W, H);
  c.lineWidth = 2; c.strokeStyle = 'rgba(80,96,116,.28)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: WATER, w: Math.max(6, CAM.z * 90) })));
  // [BOW-GLOW]: the Bow lit blue-white, part of the route from the zoo south (k = how far)
  const k = st.glow ?? 1, rt = ROUTE();
  if (k > 0 && rt.length) { const n = Math.max(2, Math.round(rt.length * Math.min(1, k)));
    c.save(); c.shadowColor = '#bfe6ff'; c.shadowBlur = 30 + 12 * Math.sin(t * 5); line(c, rt.slice(0, n), { color: '#e8f6ff', w: Math.max(10, CAM.z * 60) }); c.restore();
    line(c, rt.slice(0, n), { color: '#7cc4f2', w: Math.max(4, CAM.z * 26) }); }
}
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
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 52, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); }
function pin(c, p, k, col = GOLD) { if (k <= 0) return; const [x, y] = P(p); const s = M.lerp(0, 1, k); c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.arc(0, -46, 26, Math.PI * .85, Math.PI * .15); c.lineTo(0, 0); c.closePath(); c.fillStyle = col; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 12; c.fill();
  c.shadowBlur = 0; c.fillStyle = NAVY; c.beginPath(); c.arc(0, -46, 10, 0, 7); c.fill(); c.restore(); }
function frameText(c, notes, map = true) { if (map) M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' });
  const all = (notes || []).concat([SRC]).concat(map ? [MAPC] : []); const n = all.length; c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1500 - 10, W, n * 28 + 24);
  let y = 1500; all.forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); }

// ---------- [PELICAN] drawings (illustration) ----------
// side view, facing right; o.wing 0..1 (folded), o.bob
function pelicanSide(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); if (o.flip) c.scale(-1, 1);
  if (o.water !== false) { c.fillStyle = 'rgba(20,50,80,.35)'; c.beginPath(); c.ellipse(0, s * .42, s * 1.25, s * .16, 0, 0, 7); c.fill(); }
  c.fillStyle = '#fbfbf7'; c.strokeStyle = 'rgba(40,50,60,.55)'; c.lineWidth = Math.max(1.5, s * .03);
  c.beginPath(); c.ellipse(0, 0, s, s * .46, -.05, 0, 7); c.fill(); c.stroke();
  // folded wing with black tip at the rear
  c.fillStyle = '#e9ebe6'; c.beginPath(); c.ellipse(-s * .15, -s * .05, s * .72, s * .28, -.12, 0, 7); c.fill();
  c.fillStyle = '#16181c'; c.beginPath(); c.moveTo(-s * .55, -s * .18); c.quadraticCurveTo(-s * 1.15, -s * .12, -s * 1.25, s * .05); c.quadraticCurveTo(-s * .9, s * .1, -s * .5, s * .05); c.closePath(); c.fill();
  // neck and head
  c.strokeStyle = '#fbfbf7'; c.lineWidth = s * .3; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * .6, -s * .12); c.quadraticCurveTo(s * .95, -s * .55, s * .78, -s * .9); c.stroke();
  c.fillStyle = '#fbfbf7'; c.beginPath(); c.arc(s * .82, -s * .95, s * .22, 0, 7); c.fill();
  // bill and pouch
  c.fillStyle = ORANGE; c.beginPath(); c.moveTo(s * .95, -s * 1.02); c.lineTo(s * 2.0, -s * .82); c.lineTo(s * 1.95, -s * .74); c.lineTo(s * .98, -s * .86); c.closePath(); c.fill();
  c.fillStyle = '#f6b26b'; c.beginPath(); c.moveTo(s * 1.0, -s * .86); c.quadraticCurveTo(s * 1.35, -s * .5, s * 1.9, -s * .76); c.closePath(); c.fill();
  c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(s * .88, -s * 1.0, s * .045, 0, 7); c.fill();
  c.restore();
}
// front view with wings spread (S1); k = spread 0..1
function pelicanSpread(c, x, y, s, k, t) {
  c.save(); c.translate(x, y);
  const span = M.lerp(.9, 4.2, k), lift = Math.sin(t * 2) * .03;
  [-1, 1].forEach(d => { c.save(); c.scale(d, 1);
    c.fillStyle = '#fbfbf7'; c.strokeStyle = 'rgba(40,50,60,.5)'; c.lineWidth = s * .025;
    c.beginPath(); c.moveTo(s * .2, -s * .25); c.quadraticCurveTo(s * span * .5, -s * (.75 + lift), s * span, -s * (.35 + lift)); c.lineTo(s * span * .98, -s * .18); c.quadraticCurveTo(s * span * .5, -s * .05, s * .2, s * .2); c.closePath(); c.fill(); c.stroke();
    // black primaries (outer third)
    c.fillStyle = '#16181c'; c.beginPath(); c.moveTo(s * span * .64, -s * (.52 + lift)); c.quadraticCurveTo(s * span * .85, -s * (.55 + lift), s * span, -s * (.35 + lift)); c.lineTo(s * span * .98, -s * .18); c.quadraticCurveTo(s * span * .82, -s * .12, s * span * .64, -s * .1); c.closePath(); c.fill();
    c.restore(); });
  c.fillStyle = '#fbfbf7'; c.beginPath(); c.ellipse(0, 0, s * .42, s * .62, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(0, -s * .78, s * .2, 0, 7); c.fill();
  c.fillStyle = ORANGE; c.beginPath(); c.moveTo(-s * .07, -s * .72); c.lineTo(s * .07, -s * .72); c.lineTo(s * .03, -s * .05); c.lineTo(-s * .03, -s * .05); c.closePath(); c.fill();
  c.fillStyle = '#f6b26b'; c.beginPath(); c.ellipse(0, -s * .38, s * .09, s * .26, 0, 0, 7); c.fill();
  c.fillStyle = '#1a1a1a'; [-1, 1].forEach(d => { c.beginPath(); c.arc(d * s * .1, -s * .84, s * .03, 0, 7); c.fill(); });
  c.restore();
  return s * span; // half-span in px
}
// flying, seen from above (map scenes and migration); ph = flap phase
function pelicanFly(c, x, y, s, ang, ph) {
  c.save(); c.translate(x, y); c.rotate(ang); const f = .55 + .45 * Math.cos(ph);
  [-1, 1].forEach(d => { c.save(); c.scale(1, d * f);
    c.fillStyle = '#fbfbf7'; c.beginPath(); c.moveTo(-s * .1, 0); c.quadraticCurveTo(-s * .2, s * 1.1, -s * .45, s * 1.8); c.lineTo(-s * .05, s * 1.75); c.quadraticCurveTo(s * .25, s * .9, s * .25, 0); c.closePath(); c.fill();
    c.fillStyle = '#16181c'; c.beginPath(); c.moveTo(-s * .3, s * 1.2); c.lineTo(-s * .45, s * 1.8); c.lineTo(-s * .05, s * 1.75); c.lineTo(s * .02, s * 1.2); c.closePath(); c.fill(); c.restore(); });
  c.fillStyle = '#fbfbf7'; c.beginPath(); c.ellipse(0, 0, s * .75, s * .24, 0, 0, 7); c.fill();
  c.fillStyle = ORANGE; c.fillRect(s * .7, -s * .06, s * .75, s * .12);
  c.restore();
}
function sky(c, t) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f7c98b'); g.addColorStop(.45, '#9cc6e4'); g.addColorStop(.6, '#5d93bd'); g.addColorStop(1, '#2d5f88'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.16)'; const r = M.rng(3); for (let i = 0; i < 40; i++) { const yy = 1160 + r() * 760, xx = ((r() * W + t * 40 * (1 + r())) % (W + 200)) - 100; c.fillRect(xx, yy, 60 + r() * 140, 4); } }
function island(c, t) { c.fillStyle = '#356f9a'; c.fillRect(0, 0, W, H); const r = M.rng(8); c.fillStyle = 'rgba(255,255,255,.12)';
  for (let i = 0; i < 70; i++) { const yy = r() * H, xx = ((r() * W + t * 30) % (W + 200)) - 100; c.fillRect(xx, yy, 50 + r() * 160, 4); }
  c.fillStyle = '#c8b68a'; c.beginPath(); c.ellipse(CX, 1010, 520, 170, 0, 0, 7); c.fill(); c.fillStyle = '#9fae6a'; c.beginPath(); c.ellipse(CX - 60, 960, 360, 95, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(CX - 450 + i * 52, 1080 + 30 * Math.sin(i), 6, 0, 7); c.fill(); } }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, real map, the Bow glowing through Calgary, pelicans gliding along it, push-in; hook words from frame 0 (C1)
  { dur: SPLIT, draw: (c, t) => {
      CAM = camLerp(CAMS.hook, CAMS.hook2, THUMB ? .3 : M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { glow: 1 });
      const rt = ROUTE(); if (!THUMB) [0, 1].forEach(j => { let u = rt.findIndex(q => P(q)[1] > (j ? 1020 : 800)); if (u < 1) return; u = Math.min(rt.length - 2, u + Math.floor(t * 3)); const a = P(rt[u]), b = P(rt[u + 1]);
        pelicanFly(c, a[0] + (j ? -90 : 90), a[1] - 20, j ? 78 : 92, Math.atan2(b[1] - a[1], b[0] - a[0]), t * 7 + j * 2); });
      if (THUMB) { pelicanFly(c, CX - 60, 1060, 150, -.55, 0); return; }
      lbl(c, [4300, -2600], 'BOW RIVER', { size: 64, color: '#ffffff', align: 'right', dx: -70, dy: 110 });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t, CX, 260, { t0: -2, size: 140, maxW: 900, highlight: HL, every: .08 });
      frameText(c, ['Pelicans: illustration']);
  } },
  // S0b where: whip onto the Bow beside downtown and the zoo (C1, C8)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp(CAMS.bow, CAMS.bow2, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { glow: 1 });
      lbl(c, [1400, 1000], 'BOW RIVER', { size: 92, color: '#ffffff', alpha: M.seg(t, .05, .35) });
      lbl(c, [900, -200], 'DOWNTOWN', { size: 52, color: '#fff3c4', alpha: M.seg(t, .2, .5) }); pin(c, ZOO, M.seg(t, .2, .5, 'outBack')); lbl(c, ZOO, 'ZOO', { size: 52, align: 'left', dx: 36, dy: -70, alpha: M.seg(t, .3, .6) });
      pelicanFly(c, 560 + t * 120, 960 - t * 40, 84, -.4, t * 7);
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t + 5, CX, 260, { size: 140, maxW: 900, highlight: HL });
      frameText(c, ['Pelican: illustration']);
  } },
  // S1 how big: a pelican spreads its wings; span bar edge to edge; wingspan chip (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, k = M.seg(t, .1, .9, 'outCubic');
      sky(c, t); const half = pelicanSpread(c, CX, 1000 + 8 * Math.sin(t * 2), 108, k, t);
      const kb = M.seg(t, .9, 1.6, 'outCubic');
      if (kb > 0) { const y = 1190, x0 = CX - half * kb, x1 = CX + half * kb; c.save(); c.strokeStyle = GOLD; c.lineWidth = 10; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); [x0, x1].forEach(x => { c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x, y + 30); c.stroke(); }); c.restore(); }
      dark(c, 160, 700, .55);
      chipIn(c, 'AMERICAN WHITE PELICAN', t, .15, CX, 260, { bg: '#ffffff', color: NAVY, size: 56 });
      if (kb > 0) { M.text(c, '2.4–2.9 m', CX, 400, { size: 150, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, kb * 2) }); M.text(c, 'WINGSPAN', CX, 570, { size: 72, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, kb * 2) }); }
      frameText(c, ['Pelican: illustration', 'Wingspan: The Canadian Encyclopedia'], false);
  } },
  // S2 where in Calgary: the Bow lights from the zoo south to Fish Creek; pins pop (C4, C5, C8)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech, kr = M.seg(t, .2, sp * .9, 'inOutSine');
      CAM = camLerp({ ...CAMS.route, z: .056 }, CAMS.route, M.seg(t, 0, sc[2].sceneDur, 'outCubic'));
      baseMap(c, t, { glow: kr });
      pin(c, ZOO, M.seg(t, .15, .45, 'outBack')); pin(c, IBS, M.seg(t, sp * .35, sp * .35 + .3, 'outBack'), '#ffffff'); pin(c, FISH, M.seg(t, sp * .85, sp * .85 + .3, 'outBack'));
      lbl(c, ZOO, 'CALGARY ZOO', { size: 54, align: 'right', dx: -40, dy: -80, alpha: M.seg(t, .3, .6) });
      lbl(c, IBS, 'INGLEWOOD', { size: 48, align: 'left', dx: 40, dy: -70, alpha: M.seg(t, sp * .4, sp * .4 + .3) });
      lbl(c, IBS, 'BIRD SANCTUARY', { size: 48, align: 'left', dx: 40, dy: -18, alpha: M.seg(t, sp * .4, sp * .4 + .3) });
      lbl(c, FISH, 'FISH CREEK', { size: 58, align: 'right', dx: -40, dy: -100, alpha: M.seg(t, sp * .9, sp * .9 + .3) });
      const rt = ROUTE(); if (rt.length) { const u = Math.min(rt.length - 2, Math.floor(kr * (rt.length - 2))); const a = P(rt[u]), b = P(rt[u + 1]); pelicanFly(c, a[0] + 50, a[1], 46, Math.atan2(b[1] - a[1], b[0] - a[0]), t * 7); }
      dark(c, 150, 440, .55);
      chipIn(c, 'FROM THE ZOO TO FISH CREEK', t, .1, CX, 250, { bg: GOLD, color: NAVY, size: 56 });
      frameText(c, ['Pelican: illustration']);
  } },
  // S3 twist: young pelicans resting on a river island; quoted stamp; chips (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      island(c, t);
      [[CX - 300, 985, 62, false], [CX - 90, 950, 70, false], [CX + 140, 990, 66, true], [CX + 330, 960, 58, true]].forEach(([x, y, s, f], j) => {
        const kk = M.seg(t, .1 + j * .12, .4 + j * .12, 'outBack'); if (kk > 0) pelicanSide(c, x, y + 4 * Math.sin(t * 2 + j), s * kk, { flip: f }); });
      dark(c, 150, 900, .62);
      chipIn(c, 'THE TWIST', t, .05, CX, 250, { bg: '#ffffff', color: NAVY, size: 54 });
      stamp(c, [['“TEENAGERS”', 120, '#ffffff']], CX, 470, M.seg(t, sp * .5, sp * .5 + .3, 'outBack'));
      chipIn(c, 'TOO YOUNG TO BREED', t, sp * .78, CX, 630, { bg: GOLD, color: NAVY, size: 60 });
      chipIn(c, 'Biologist Chris Fisher · CBC News, 2019', t, sp * .35, CX, 770, { bg: '#0b1f3a', color: '#ffffff', outline: '#ffffff', size: 48 });
      frameText(c, ['River island and pelicans: illustration'], false);
  } },
  // S4 what next: map pulls out; a flock sweeps south off the frame (C7)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech;
      CAM = camLerp(CAMS.route, CAMS.city, M.seg(t, 0, sc[4].sceneDur, 'inOutSine'));
      baseMap(c, t, { glow: 1 });
      const kf = M.seg(t, .1, sc[4].sceneDur, 'inSine');
      for (let j = 0; j < 7; j++) { const row = Math.abs(j - 3); const x = CX + (j - 3) * 70, y = M.lerp(650, 2150, kf) - row * 75; pelicanFly(c, x, y, 36, Math.PI / 2, t * 7 + j); }
      c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 12; c.setLineDash([30, 22]); c.lineDashOffset = -t * 80; c.beginPath(); c.moveTo(CX, 600); c.lineTo(CX, 600 + 760 * M.seg(t, 0, .8, 'outCubic')); c.stroke(); c.restore();
      dark(c, 150, 560, .6);
      chipIn(c, 'IN THE FALL: SOUTH TO THE U.S.', t, .15, CX, 300, { bg: GOLD, color: NAVY, size: 56 });
      frameText(c, ['Flock: illustration']);
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      CAM = CAMS.hook2; baseMap(c, t, { glow: 1 });
      c.fillStyle = 'rgba(8,20,40,.84)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you seen them? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, S5 = sc[5].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'whoosh', dur: .8, gain: -13 }, { t: S1 + .9, sfx: 'ticks', dur: .7, gain: -14 }, { t: S1 + 1.6, sfx: 'impact', gain: -9 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .15, sfx: 'pop', gain: -11 }, { t: S2 + sc[2].speech * .35, sfx: 'pop', gain: -11 }, { t: S2 + sc[2].speech * .85, sfx: 'pop', gain: -11 },
  { t: S3 - .1, sfx: 'whoosh', gain: -12 }, { t: S3 + sc[3].speech * .5, sfx: 'stamp', gain: -7 }, { t: S3 + sc[3].speech * .78, sfx: 'pop', gain: -11 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + .4, sfx: 'whoosh', dur: 1.2, gain: -13 },
  { t: S5 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
