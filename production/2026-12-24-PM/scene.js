/* 2026-12-24 PM fun fact: "This Calgary neighbourhood's name came from Wisconsin." (Eau Claire)
 * Lead identity Data Explainer (kinetic hook, map dive, route arc, stamps, kinetic translation) + Civic real map
 *   (Eau Claire community boundary and the Bow from the geo pack, north up) + Storyteller drawn plate (the 1886 sawmill on the river).
 * Continuity anchor: the Eau Claire polygon always gold; the Bow always the same river blue.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-24-PM-eau-claire-wisconsin.md, C1-C5).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.7, 5.6, 3.6, 2.6, 2.2];
const S = M.script([
  { text: "This Calgary neighbourhood's name came from Wisconsin.", dur: DURS[0] },
  { text: 'In eighteen eighty-six, lumber businessmen from Eau Claire, Wisconsin, built a sawmill on the Bow.', dur: DURS[1] },
  { text: 'Their company gave this part of town its name: Eau Claire.', dur: DURS[2] },
  { text: 'In French, Eau Claire means clear water.', dur: DURS[3] },
  { text: 'Did you know that? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: City of Calgary · Heritage Inspires YYC · Volume One (Eau Claire, Wisconsin)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, RIVER = '#3d78ad';
const HOOK = "This place's name came from Wisconsin", HL = ['wisconsin'];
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
function mapCred(c) { c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 70); M.source(c, SRC, 60, 1446, { size: 21 }); M.source(c, MAPC, 60, 1474, { size: 21 }); }
function north(c, y = 1330) { M.text(c, 'N ↑', 975, y, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); }

// ---------- real geography (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], parks: [], roads: [], communities: { items: [] }, landmarks: {} };
let CAM = { x: -250, y: 620, z: .6 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const COMMS = (G.communities || {}).items || [];
const EC = COMMS.find(cm => cm.name === 'EAU CLAIRE');
const EC_C = (() => { if (!EC) return [-250, 980]; let sx = 0, sy = 0, n = 0; EC.polys.forEach(pl => ringsOf(pl).forEach(r => r.forEach(([x, y]) => { sx += x; sy += y; n++; }))); return [sx / n, sy / n]; })();
const BLD = (((G.buildings_downtown || {}).items) || []).map(b => ({ h: b.h, fp: typeof b.fp === 'string' ? JSON.parse(b.fp) : b.fp })).filter(b => b.fp && b.fp.length > 2 && b.fp.every(([x, y]) => Math.abs(x - EC_C[0]) < 2600 && Math.abs(y - EC_C[1]) < 3200));
function downtownMap(c, t, o = {}) {
  c.fillStyle = '#c9d0c2'; c.fillRect(0, 0, W, H);
  COMMS.forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#d6dccf'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.30)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  BLD.forEach(b => { c.beginPath(); path(c, b.fp, true); const h = +b.h || 10; c.fillStyle = h > 80 ? '#7d8796' : h > 30 ? '#9aa3ae' : '#b3b9b0'; c.fill(); });
  (G.roads || []).forEach(rd => rd.lines.forEach(l => line(c, l, { color: 'rgba(255,255,255,.85)', w: Math.max(3, 16 * CAM.z) })));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = RIVER; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: RIVER, w: Math.max(6, 70 * CAM.z) })));
  // Eau Claire: pulsing boundary (o.edge) and gold fill (o.fill)
  if (EC) {
    const f = o.fill || 0, pu = 1 + .35 * Math.sin(t * 6);
    if (f > 0) { c.save(); c.globalAlpha = clamp(f) * .62; c.beginPath(); EC.polys.forEach(pl => ringsOf(pl).forEach(r => path(c, r, true))); c.fillStyle = GOLD; c.fill('evenodd'); c.restore(); }
    const e = o.edge ?? 1; if (e > 0) EC.polys.forEach(pl => ringsOf(pl).forEach(r => { const n = Math.max(2, Math.round(r.length * clamp(e))); c.save(); c.beginPath(); path(c, r.slice(0, n)); c.lineWidth = 10; c.lineJoin = 'round'; c.strokeStyle = GOLD; c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 22 * pu; c.stroke(); c.restore(); }));
  }
}
function lbl(c, xy, s, o = {}) { const [x0, y] = P(xy); const x = Math.max(200, Math.min(790, x0)); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 52, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 12, strokeColor: '#06101f' }); }

// ---------- schematic arc: Eau Claire, Wisconsin (south-east) to Calgary (north-west); not to scale ----------
function gridBg(c) { c.fillStyle = '#0b1f3a'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
function arcScene(c, t, k) {
  gridBg(c);
  const A = [790, 1010], B = [270, 760], C = [600, 700]; // from Wisconsin (A) to Calgary (B), control C
  const q = s => [(1 - s) * (1 - s) * A[0] + 2 * (1 - s) * s * C[0] + s * s * B[0], (1 - s) * (1 - s) * A[1] + 2 * (1 - s) * s * C[1] + s * s * B[1]];
  c.save(); c.setLineDash([22, 18]); c.lineDashOffset = -t * 60; c.strokeStyle = GOLD; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
  const n = 60, m = Math.round(n * clamp(k)); for (let i = 0; i <= m; i++) { const [x, y] = q(i / n); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
  const dot = (p, col, r) => { c.fillStyle = '#fff'; c.beginPath(); c.arc(p[0], p[1], r + 7, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); };
  dot(A, GOLD, 22); M.text(c, 'EAU CLAIRE,', A[0] - 20, A[1] + 50, { size: 58, weight: 800, align: 'center', color: GOLD });
  M.text(c, 'WISCONSIN', A[0] - 20, A[1] + 112, { size: 58, weight: 800, align: 'center', color: GOLD });
  if (k > .05) { const [x, y] = q(clamp(k)); c.save(); c.shadowColor = 'rgba(242,182,50,1)'; c.shadowBlur = 30; dot([x, y], GOLD, 14); c.restore(); }
  const kb = M.seg(k, .85, 1, 'outBack'); if (kb > 0) { c.save(); c.translate(B[0], B[1]); c.scale(kb, kb); dot([0, 0], '#ffffff', 22); c.restore(); M.text(c, 'CALGARY', B[0] + 10, B[1] + 50, { size: 70, weight: 800, align: 'center', color: '#fff', alpha: clamp(kb) }); }
  M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff' });
}

// ---------- drawn plate: an 1880s sawmill on the riverbank at dusk (stylised; labelled illustration) ----------
function sawmill(c, t, o = {}) {
  const z = o.zoom || 1; c.save(); c.translate(540, 1000); c.scale(z, z); c.translate(-540, -1000);
  const s = c.createLinearGradient(0, -300, 0, 1150); ['#13204a', '#5a4a7a', '#e8a066'].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-300, -300, W + 600, 1500);
  // far hills
  c.fillStyle = '#3e3a5e'; c.beginPath(); c.moveTo(-300, 1000); for (let x = -300; x <= W + 300; x += 60) c.lineTo(x, 930 - 40 * Math.sin(x * .006) - 25 * Math.sin(x * .017)); c.lineTo(W + 300, 1100); c.lineTo(-300, 1100); c.closePath(); c.fill();
  // ground (bank)
  c.fillStyle = '#6f7d5a'; c.fillRect(-300, 1060, W + 600, 220);
  // smoke from the stack
  for (let i = 0; i < 6; i++) { const ph = ((t * .45 + i / 6) % 1); c.fillStyle = `rgba(230,230,240,${.45 * (1 - ph)})`; c.beginPath(); c.arc(760 + ph * 90 + Math.sin(ph * 6 + i) * 14, 560 - ph * 360, 26 + ph * 60, 0, 7); c.fill(); }
  // stack
  c.fillStyle = '#3a2a22'; c.fillRect(740, 560, 44, 260);
  // mill building
  c.fillStyle = '#7a5236'; c.fillRect(300, 780, 520, 300);
  c.strokeStyle = 'rgba(40,25,15,.45)'; c.lineWidth = 4; for (let x = 300; x <= 820; x += 30) { c.beginPath(); c.moveTo(x, 780); c.lineTo(x, 1080); c.stroke(); }
  c.fillStyle = '#4b3324'; c.beginPath(); c.moveTo(270, 790); c.lineTo(560, 640); c.lineTo(850, 790); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,205,120,.9)'; c.fillRect(360, 850, 70, 60); c.fillRect(690, 850, 70, 60);
  // open bay with the turning circular saw
  c.fillStyle = '#2a1c14'; c.fillRect(480, 900, 160, 180);
  c.save(); c.translate(560, 975); c.rotate(t * 9); c.fillStyle = '#c8ced6'; c.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r = i % 2 ? 58 : 70; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); c.fillStyle = '#7d858f'; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill(); c.restore();
  // log piles left and right
  const logs = (x0, y0, rows) => { for (let r = 0; r < rows; r++) for (let i = 0; i < rows - r; i++) { const x = x0 + i * 62 + r * 31, y = y0 - r * 54; c.fillStyle = '#8a5a34'; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.strokeStyle = '#d9b27c'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 18, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, 7, 0, 7); c.stroke(); } };
  logs(40, 1100, 4); logs(860, 1100, 3);
  // river in the foreground with drifting logs
  const rg = c.createLinearGradient(0, 1240, 0, H + 300); rg.addColorStop(0, '#4f8fbf'); rg.addColorStop(1, '#1f4f7a'); c.fillStyle = rg; c.fillRect(-300, 1240, W + 600, H);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = 1290 + i * 60, off = (t * 80 + i * 130) % 400; c.beginPath(); for (let x = -300 - off; x < W + 300; x += 400) { c.moveTo(x, y); c.quadraticCurveTo(x + 60, y - 12, x + 120, y); } c.stroke(); }
  for (let i = 0; i < 3; i++) { const x = ((t * 70 + i * 420) % 1500) - 250, y = 1330 + i * 120; c.save(); c.translate(x, y); c.rotate(-.08); c.fillStyle = '#7a4e2c'; M.rr(c, -110, -16, 220, 32, 16); c.fill(); c.fillStyle = '#d9b27c'; c.beginPath(); c.ellipse(110, 0, 10, 16, 0, 0, 7); c.fill(); c.restore(); }
  c.restore();
}

// ---------- clear river (full-bleed) for the French meaning ----------
function clearWater(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5fb3c9'); g.addColorStop(1, '#2a7d9a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(21); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H, rr = 14 + r() * 34; c.fillStyle = `rgba(${200 + r() * 40},${190 + r() * 40},${160 + r() * 40},.38)`; c.beginPath(); c.ellipse(x + Math.sin(t * 1.5 + i) * 3, y, rr, rr * .7, r() * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 14; i++) { const y = ((i * 150 + t * 120) % (H + 200)) - 100; c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 5; c.beginPath(); for (let x = -100; x < W + 100; x += 30) c.lineTo(x, y + Math.sin(x * .012 + t * 2 + i) * 16); c.stroke(); }
  const sh = c.createRadialGradient(540, 900, 50, 540, 900, 1100); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(0, 0, W, H);
}
function flipWord(c, a, b, x, y, k, size) {
  if (k <= 0) { M.text(c, a, x, y, { size, weight: 800, align: 'center', color: '#fff', stroke: 14, strokeColor: '#06101f' }); return; }
  const sy = Math.abs(Math.cos(Math.min(1, k) * Math.PI)); const w = k < .5 ? a : b;
  c.save(); c.translate(x, y + size / 2); c.scale(1, Math.max(.02, sy)); M.text(c, w, 0, -size / 2, { size, weight: 800, align: 'center', color: k < .5 ? '#fff' : GOLD, stroke: 14, strokeColor: '#06101f' }); c.restore();
}

const BOWLBL = (() => { let best = null, bd = 1e9; (G.rivers || []).filter(r => r.name === 'Bow River').forEach(r => r.lines.forEach(l => l.forEach(([x, y]) => { const d = Math.abs(x - (EC_C[0] + 1100)) + (y < EC_C[1] ? 5000 : 0); if (d < bd) { bd = d; best = [x, y]; } }))); return best || [EC_C[0] + 900, EC_C[1] + 300]; })();
const camAt = z => ({ x: EC_C[0] + 60 / z, y: EC_C[1] + 200 / z, z });
window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1, C5): frame 0, real downtown map already pushing in on Eau Claire; boundary pulsing; hook + chip from frame 0
  { dur: SPLIT, draw: (c, t) => {
      CAM = camAt(THUMB ? .6 : M.lerp(.42, .62, M.seg(t, -.2, SPLIT + .1, 'outCubic')));
      downtownMap(c, t, { edge: 1, fill: THUMB ? .9 : .35 + .2 * Math.sin(t * 6) });
      if (THUMB) return;
      lbl(c, BOWLBL, 'BOW RIVER', { size: 46, dy: -50, alpha: .95 });
      dark(c, 130, 830, .74);
      M.kinetic(c, HOOK, t, CX, 200, { t0: -2, size: 124, maxW: 900, highlight: HL });
      M.chip(c, 'DOWNTOWN CALGARY, ON THE BOW', CX, 735, { align: 'center', size: 52, bg: '#ffffff', color: '#0b1f3a' });
      north(c); mapCred(c);
  } },
  // S0b WHERE IT CAME FROM (C1, C2): whip to a schematic arc, Eau Claire, Wisconsin -> Calgary
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      arcScene(c, t, M.seg(t, .05, sc[0].sceneDur - SPLIT - .1, 'inOutSine'));
      dark(c, 130, 760, .55);
      M.kinetic(c, HOOK, t + 5, CX, 200, { size: 124, maxW: 900, highlight: HL });
      cred(c, 'schematic, not to scale');
  } },
  // S1 WHO AND WHEN (C2, C3): the riverside sawmill, stamp 1886, who built it
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech; sawmill(c, t, { zoom: M.lerp(1.12, 1.0, M.seg(t, 0, sc[1].sceneDur, 'outSine')) });
      dark(c, 130, 700, .66);
      stamp(c, [['1886', 150, GOLD]], CX, 330, M.seg(t, .05, .4, 'outBack'));
      chipIn(c, 'LUMBER BUSINESSMEN', t, sp * .3, CX, 520, { size: 54, bg: GOLD, color: '#06101f' });
      chipIn(c, 'FROM EAU CLAIRE, WISCONSIN', t, sp * .38, CX, 610, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      const kl = M.seg(t, sp * .75, sp * .9); if (kl > 0) M.text(c, 'SAWMILL ON THE BOW', CX, 1108, { size: 62, weight: 800, align: 'center', color: '#fff', alpha: kl, stroke: 12, strokeColor: '#06101f' });
      cred(c, 'illustration');
  } },
  // S2 THE NAME (C1, C5): real map; Eau Claire fills gold, label lands; stamp
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech; CAM = camAt(M.lerp(.6, .66, M.seg(t, 0, sc[2].sceneDur, 'linear')));
      const kf = M.seg(t, .1, sp * .6, 'outCubic');
      downtownMap(c, t, { edge: 1, fill: kf });
      lbl(c, BOWLBL, 'BOW RIVER', { size: 46, dy: -50, alpha: .95 });
      const kl = M.seg(t, sp * .55, sp * .75, 'outBack'); if (kl > 0) { c.save(); const [x, y] = P(EC_C); c.translate(x, y + 60); c.scale(kl, kl); M.text(c, 'EAU CLAIRE', 0, -55, { size: 110, weight: 800, align: 'center', color: '#fff', stroke: 16, strokeColor: '#06101f' }); c.restore(); }
      dark(c, 130, 640, .72);
      stamp(c, [['NAMED BY THE', 84, '#fff'], ['LUMBER COMPANY', 96, GOLD]], CX, 380, M.seg(t, sp * .2, sp * .2 + .3, 'outBack'));
      north(c); mapCred(c);
  } },
  // S3 THE MEANING (C4): clear river; EAU -> WATER, CLAIRE -> CLEAR
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech; clearWater(c, t);
      dark(c, 130, 420, .55);
      chipIn(c, 'IN FRENCH', t, .05, CX, 250, { size: 58, bg: GOLD, color: '#06101f' });
      flipWord(c, 'EAU', 'WATER', CX, 640, M.seg(t, sp * .55, sp * .72), 150);
      flipWord(c, 'CLAIRE', 'CLEAR', CX, 860, M.seg(t, sp * .4, sp * .57), 150);
      cred(c, 'illustration');
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      CAM = camAt(.62); downtownMap(c, t, { edge: 1, fill: .6 });
      c.fillStyle = 'rgba(8,20,40,.76)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know that? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['know', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: sc[0].sceneDur - .25, sfx: 'pop', gain: -11 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .08, sfx: 'stamp', gain: -8 }, { t: s(1) + p(1) * .3, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .38, sfx: 'pop', gain: -11 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + p(2) * .2, sfx: 'stamp', gain: -8 }, { t: s(2) + p(2) * .55, sfx: 'pop', gain: -10 },
  { t: s(3) + p(3) * .45, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .6, sfx: 'pop', gain: -11 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
