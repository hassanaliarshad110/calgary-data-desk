/* 2026-12-27 PM fun fact: "This Calgary park was a family's homestead." (Riley Park, Hillhurst; Burns rock garden flagstone)
 * Lead identity Data Explainer (kinetic hook, stamps, chips, counter) + Civic real-geography street map (City of Calgary Open Data:
 *   Parks Sites polygons RILEY PARK and BURNS ROCK GARDEN, Street Centreline, community boundaries; Bow River from the geo pack; north up)
 *   + Storyteller drawn plates (ranch grass and cattle, homestead, mansion breaking into flagstones: labelled illustration).
 * Continuity anchor: the gold Riley Park outline, lit in every map scene.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-27-PM-riley-park-homestead.md, C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.9, 3.2, 4.2, 3.0, 5.2, 2.4];
const S = M.script([
  { text: "This Calgary park was a family's homestead.", dur: DURS[0] },
  { text: 'Riley Park was once part of the giant Cochrane Ranch.', dur: DURS[1] },
  { text: 'Then Thomas and Georgina Riley homesteaded it with their ten children.', dur: DURS[2] },
  { text: 'After Thomas died, their land was left to the City.', dur: DURS[3] },
  { text: "And its rock garden was built with flagstone from Senator Patrick Burns's demolished mansion.", dur: DURS[4] },
  { text: 'Did you know this? Yes or no?', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Source: City of Calgary, Riley Park (calgary.ca)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad';
const HOOK = "This park was a family's homestead", HL = ["family's", 'homestead'];

window.PRELOAD = async () => { const r = await fetch('riley.json'); window.RD = await r.json(); };
const G = window.GEO || { rivers: [], water: [], communities: { items: [] } };
const COMMS = (G.communities && G.communities.items) || [];
const rivers = (G.rivers || []).filter(r => /Bow River/.test(r.name));
const RD = () => window.RD || { riley: [], burns: [], streets: [] };
let CAM = { x: -1190, y: 1900, z: .55 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
function camAt(x, y, z, sy = 1060) { return { x, y: y + (sy - 860) / z, z }; }
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { hood: camAt(-1190, 1540, .72), hood2: camAt(-1190, 1540, .88), park: camAt(-1190, 1540, 1.55), park2: camAt(-1190, 1560, 1.8),
  garden: camAt(-1110, 1740, 2.0, 980) };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }

function baseMap(c, t, st = {}) {
  c.fillStyle = '#c9cfc9'; c.fillRect(0, 0, W, H);
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: WATER, w: Math.max(6, CAM.z * 90) })));
  c.lineWidth = 2; c.strokeStyle = 'rgba(80,96,116,.35)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  const sw = Math.max(1.5, CAM.z * 9);
  RD().streets.forEach(s => line(c, s.l, { color: s.w > 1.5 ? '#ffffff' : 'rgba(255,255,255,.82)', w: sw * s.w }));
  // Riley Park: gold, pulsing glow (continuity anchor)
  const ga = st.gold ?? 1;
  if (ga > 0) { c.save(); polysPath(c, RD().riley); c.globalAlpha = ga * (st.goldA ?? .85); c.fillStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 36 + 16 * Math.sin(t * 5); c.fill('evenodd'); c.restore(); }
  if (st.burns) { c.save(); polysPath(c, RD().burns); c.globalAlpha = st.burns; c.fillStyle = 'rgba(11,31,58,.35)'; c.fill('evenodd'); c.lineWidth = Math.max(4, CAM.z * 4); c.strokeStyle = '#ffffff'; c.setLineDash([18, 10]); c.lineDashOffset = -t * 30; c.stroke(); c.restore(); }
}
function outline(c, a = 1) { c.save(); c.globalAlpha = a; polysPath(c, RD().riley); c.lineWidth = Math.max(5, CAM.z * 5); c.strokeStyle = '#fff3c4'; c.stroke(); c.restore(); }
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
function frameText(c, notes) { M.text(c, 'N ↑', 975, 1330, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' });
  const n = (notes || []).length; c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436 - n * 28, W, 72 + n * 28); let y = 1446 - n * 28; (notes || []).forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); M.source(c, SRC, 60, y, { size: 21 }); M.source(c, MAPC, 60, y + 28, { size: 21 }); }

// ---------- drawn plates inside the park outline (illustration) ----------
const BB = [-1388, 1420, -990, 1657]; // park bbox, local metres
function clipPark(c) { polysPath(c, RD().riley); c.clip('evenodd'); }
function ranch(c, t, k) { if (k <= 0) return; c.save(); clipPark(c);
  c.globalAlpha = Math.min(1, k * 1.6); c.fillStyle = '#b7a457'; c.fillRect(0, 0, W, H);
  const r = M.rng(5); c.strokeStyle = 'rgba(90,80,30,.35)'; c.lineWidth = 2;
  for (let i = 0; i < 260; i++) { const [x, y] = P([M.lerp(BB[0], BB[2], r()), M.lerp(BB[1], BB[3], r())]); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y - 10); c.stroke(); }
  // fence lines drawing on
  c.strokeStyle = '#6b4b2a'; c.lineWidth = Math.max(3, CAM.z * 2.2); c.setLineDash([CAM.z * 14, CAM.z * 7]);
  [[[-1380, 1460], [-995, 1460]], [[-1380, 1600], [-995, 1600]], [[-1200, 1425], [-1200, 1650]]].forEach((s, i) => { const kk = M.seg(k, .1 + i * .12, .5 + i * .12); if (kk <= 0) return; const a = s[0], b = [M.lerp(s[0][0], s[1][0], kk), M.lerp(s[0][1], s[1][1], kk)]; line(c, [a, b], { color: '#6b4b2a', w: Math.max(3, CAM.z * 2.2) }); });
  c.setLineDash([]);
  [[-1320, 1520], [-1260, 1560], [-1120, 1500], [-1060, 1620], [-1150, 1440], [-1300, 1630]].forEach(([cx, cy], j) => { const kk = M.seg(k, .35 + j * .07, .55 + j * .07, 'outBack'); if (kk <= 0) return;
    const [x, y] = P([cx + 6 * Math.sin(t * .8 + j), cy]); const s = CAM.z * 9 * kk; c.globalAlpha = 1; c.fillStyle = j % 2 ? '#3b2416' : '#5a3a22';
    c.beginPath(); c.ellipse(x, y, s * 1.6, s * .8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + s * 1.7, y - s * .4, s * .55, s * .45, 0, 0, 7); c.fill();
    c.fillRect(x - s * 1.1, y + s * .5, s * .3, s * .9); c.fillRect(x + s * .8, y + s * .5, s * .3, s * .9); });
  c.restore(); }
function house(c, x, y, s, wall, roof) { c.fillStyle = wall; c.fillRect(x - s, y - s * .6, s * 2, s * 1.3); c.beginPath(); c.moveTo(x - s * 1.2, y - s * .6); c.lineTo(x, y - s * 1.5); c.lineTo(x + s * 1.2, y - s * .6); c.closePath(); c.fillStyle = roof; c.fill();
  c.fillStyle = '#3a2a1c'; c.fillRect(x - s * .2, y + s * .15, s * .4, s * .55); c.fillStyle = '#f6e7a8'; c.fillRect(x - s * .75, y - s * .3, s * .35, s * .3); c.fillRect(x + s * .4, y - s * .3, s * .35, s * .3); }
function homestead(c, t, k, fade = 1) { if (k <= 0 || fade <= 0) return; c.save(); c.globalAlpha = fade;
  [[-1265, 1540, 26, '#efe4cc', '#5b3a2a'], [-1120, 1575, 30, '#a8322d', '#5b1f1c'], [-1060, 1500, 14, '#d9d2c3', '#6b6b6b']].forEach(([hx, hy, hs, w, r], j) => {
    const kk = M.seg(k, j * .18, j * .18 + .35, 'outBack'); if (kk <= 0) return; const [x, y] = P([hx, hy]); house(c, x, y, hs * CAM.z * kk, w, r); });
  c.restore(); }
function parkify(c, t, k) { if (k <= 0) return; c.save(); clipPark(c);
  c.globalAlpha = Math.min(1, k * 1.5); c.fillStyle = '#6fa65a'; c.fillRect(0, 0, W, H);
  const r = M.rng(21); for (let i = 0; i < 70; i++) { const px = M.lerp(BB[0], BB[2], r()), py = M.lerp(BB[1], BB[3], r()), d = r(); const kk = M.seg(k, d * .6, d * .6 + .3, 'outBack'); if (kk <= 0) continue;
    const [x, y] = P([px, py]); const s = CAM.z * (8 + 6 * d) * kk; c.globalAlpha = 1; c.fillStyle = d > .5 ? '#2f6b3a' : '#3f7f45'; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(x - s * .3, y - s * .3, s * .45, 0, 7); c.fill(); }
  c.restore(); }
// mansion silhouette (screen space) that breaks into flagstones flying into the Burns Rock Garden outline (illustration)
const STONES = (() => { const r = M.rng(9), a = []; for (let i = 0; i < 90; i++) a.push({ u: r(), v: r(), tx: M.lerp(-1068, -995, r()), ty: M.lerp(1665, 1855, r()), d: r(), rot: r() * 3, s: .7 + r() * .6 }); return a; })();
function mansion(c, t, kBreak, mx, my) {
  const w = 360, h = 230; c.save();
  if (kBreak < .05) { c.fillStyle = '#d8c7a4'; c.fillRect(mx - w / 2, my - h, w, h); c.beginPath(); c.moveTo(mx - w / 2 - 20, my - h); c.lineTo(mx, my - h - 110); c.lineTo(mx + w / 2 + 20, my - h); c.closePath(); c.fillStyle = '#7a5a43'; c.fill();
    c.fillStyle = '#8a7652'; c.fillRect(mx - w / 2 + 40, my - h - 150, 40, 90); for (let i = 0; i < 4; i++) { c.fillStyle = '#5c4a35'; c.fillRect(mx - w / 2 + 30 + i * 85, my - h + 40, 50, 60); c.fillRect(mx - w / 2 + 30 + i * 85, my - h + 130, 50, 70); } }
  STONES.forEach(st => { const k = M.seg(kBreak, st.d * .45, st.d * .45 + .5, 'inOutCubic'); const sx = mx - w / 2 + st.u * w, sy = my - h * st.v;
    const [tx, ty] = P([st.tx, st.ty]); const x = M.lerp(sx, tx, k), y = M.lerp(sy, ty, k) - Math.sin(k * Math.PI) * 120; if (kBreak < .05) return;
    const s = (22 * (1 - k) + Math.max(6, CAM.z * 4) * k) * st.s; c.save(); c.translate(x, y); c.rotate(st.rot + k * 2); c.fillStyle = k > .98 ? '#c9b48a' : '#d8c7a4'; c.strokeStyle = '#6b5a40'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-s, -s * .6); c.lineTo(s * .8, -s * .8); c.lineTo(s, s * .5); c.lineTo(-s * .7, s * .7); c.closePath(); c.fill(); c.stroke(); c.restore(); });
  c.restore(); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, Hillhurst street map, Riley Park already glowing gold, slow push; hook words from frame 0 (C1, C6)
  { dur: SPLIT, draw: (c, t) => {
      CAM = camLerp(CAMS.hood, CAMS.hood2, THUMB ? .4 : M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { gold: 1, goldA: .92 }); outline(c);
      if (THUMB) return;
      { const [rx, ry] = P([-1190, 1540]); const pr = 210 + 20 * Math.sin(t * 7); c.save(); c.strokeStyle = '#fff3c4'; c.lineWidth = 7; c.globalAlpha = .9; c.beginPath(); c.arc(rx, ry, pr + M.seg(t, 0, .5) * 12, 0, 7); c.stroke(); c.restore(); }
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      frameText(c, []);
  } },
  // S0b which park: whip-zoom onto it, labels (C6, C7)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp({ ...CAMS.park, z: 1.1 }, CAMS.park, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { gold: 1 }); outline(c);
      lbl(c, [-1190, 1540], 'RILEY PARK', { size: 92, color: '#ffffff', alpha: M.seg(t, .1, .4) });
      lbl(c, [-1190, 1540], 'HILLHURST', { size: 52, color: '#fff3c4', dy: 110, alpha: M.seg(t, .3, .6) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: HL });
      frameText(c, []);
  } },
  // S1 before the family: ranch land (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.park, CAMS.park2, M.seg(t, 0, sc[1].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .5 }); ranch(c, t, M.seg(t, .05, sp * .8, 'linear')); outline(c);
      dark(c, 150, 700, .58);
      stamp(c, [['PART OF THE', 84, '#ffffff'], ['COCHRANE RANCH', 104, GOLD]], CX, 400, M.seg(t, sp * .3, sp * .3 + .3, 'outBack'));
      frameText(c, ['Grass, fences and cattle: illustration']);
  } },
  // S2 who lived here, when: 1888, names, ten children, homestead pops up (C1, C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      CAM = camLerp(CAMS.park2, CAMS.park, M.seg(t, 0, sc[2].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .5 }); ranch(c, t, 1); homestead(c, t, M.seg(t, sp * .3, sp * .75)); outline(c);
      dark(c, 150, 720, .6);
      stamp(c, [['1888', 130, '#ffffff']], CX, 300, M.seg(t, .05, .35, 'outBack'));
      chipIn(c, 'THOMAS & GEORGINA RILEY', t, sp * .2, CX, 480, { bg: '#ffffff', color: '#0b1f3a', size: 54 });
      chipIn(c, '10 CHILDREN', t, sp * .7, CX, 590, { bg: GOLD, color: '#0b1f3a', size: 60 });
      frameText(c, ['Farmhouse and barn: illustration']);
  } },
  // S3 how it became a park: 1909, left to the City; homestead dissolves into park green (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech; const kp = M.seg(t, sp * .45, sp * .95, 'inOutCubic');
      CAM = camLerp(CAMS.park, { ...CAMS.park, z: 1.35 }, M.seg(t, 0, sc[3].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .5 }); ranch(c, t, 1 - kp); parkify(c, t, kp); homestead(c, t, 1, 1 - kp); outline(c);
      lbl(c, [-1190, 1540], 'RILEY PARK', { size: 110, color: '#ffffff', alpha: M.seg(t, sp * .7, sp * .95) });
      dark(c, 150, 640, .6);
      stamp(c, [['1909', 130, '#ffffff']], CX, 300, M.seg(t, .05, .35, 'outBack'));
      chipIn(c, 'LEFT TO THE CITY', t, sp * .45, CX, 500, { bg: GOLD, color: '#0b1f3a', size: 64 });
      frameText(c, ['Trees: illustration']);
  } },
  // S4 the rock garden: slide north to the Burns Rock Garden; mansion breaks into flagstones; counter (C5, C6)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech;
      CAM = camLerp({ ...CAMS.park, z: 1.35 }, CAMS.garden, M.seg(t, 0, .9, 'inOutCubic'));
      baseMap(c, t, { gold: 1, goldA: .45, burns: M.seg(t, .4, .8) }); parkify(c, t, 1); outline(c);
      lbl(c, [-1075, 1800], 'ROCK GARDEN', { size: 56, color: '#ffffff', align: 'right', dx: -10, alpha: M.seg(t, .6, 1) });
      const kb = M.seg(t, sp * .45, sp * .9, 'linear');
      mansion(c, t, kb, 330, 1020);
      dark(c, 150, 680, .62);
      chipIn(c, 'SENATOR PATRICK BURNS', t, sp * .25, CX, 260, { bg: '#ffffff', color: '#0b1f3a', size: 54 });
      if (t > sp * .45) { M.counter(c, 20000, kb, CX, 360, { size: 150, slam: true, suffix: '+' }); M.text(c, 'FLAGSTONES', CX, 535, { size: 60, weight: 800, align: 'center', color: GOLD }); M.text(c, 'built in the 1950s', CX, 610, { size: 48, weight: 700, align: 'center', color: '#dfe7f2' }); }
      frameText(c, ['Mansion and stones: illustration']);
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      CAM = CAMS.hood2; baseMap(c, t, { gold: 0 });
      c.fillStyle = 'rgba(8,20,40,.84)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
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
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + sc[1].speech * .3, sfx: 'stamp', gain: -7 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .05, sfx: 'stamp', gain: -7 }, { t: S2 + sc[2].speech * .2, sfx: 'pop', gain: -11 }, { t: S2 + sc[2].speech * .7, sfx: 'pop', gain: -11 },
  { t: S3 - .1, sfx: 'whoosh', gain: -12 }, { t: S3 + .05, sfx: 'stamp', gain: -7 }, { t: S3 + sc[3].speech * .45, sfx: 'pop', gain: -11 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + sc[4].speech * .25, sfx: 'pop', gain: -11 }, { t: S4 + sc[4].speech * .45, sfx: 'ticks', dur: sc[4].speech * .45, gain: -14 }, { t: S4 + sc[4].speech * .9, sfx: 'impact', gain: -9 },
  { t: S5 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
