/* 2026-12-15 PM fun fact: "This part of Calgary was once its own town." (Forest Lawn)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, fast camera) + Civic real map (today's Forest Lawn community lit in east Calgary,
 * Calgary's colour sweeping over it for the annexation) + Storyteller drawn plates (prairie town sign with a cumulative timeline; palms + lawn).
 * Continuity anchor: the gold of Forest Lawn (map fill, town sign, timeline chips). North always up on maps.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-15-PM-forest-lawn-own-town.md, C1-C6, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 6.4, 2.9, 4.0, 4.6];
const S = M.script([
  { text: 'This part of Calgary was once its own town.', dur: DURS[0] },
  { text: 'Forest Lawn became a village in the nineteen thirties, elected its own council, and became a town in nineteen fifty-two.', dur: DURS[1] },
  { text: 'Then, in nineteen sixty-one, Calgary annexed it.', dur: DURS[2] },
  { text: 'And its name was reportedly borrowed from a cemetery in Los Angeles.', dur: DURS[3] },
  { text: 'Did you know Forest Lawn was a town? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: City of Calgary · International Avenue ARP (history)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const NOTE = "Shown: today's Forest Lawn community boundary";
const GOLD = M.house.gold, NAVY = '#0b1f3a', CITYC = '#2f6db5';
const HOOK = 'This was its own town';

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

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], communities: { items: [] }, roads: [] };
const riv = n => (G.rivers || []).find(r => r.name === n) || { lines: [] };
const BOW = riv('Bow River').lines, ELB = riv('Elbow River').lines;
const COMMS = ((G.communities || {}).items || []);
const FL = (COMMS.find(x => x.name === 'FOREST LAWN') || { polys: [] }).polys;
const OUTER = (G.boundary || []).map(p => p[0]);
const ROADS = (G.roads || []).filter(r => /Deerfoot|Memorial|Trans-Canada|Stoney Trail|Barlow|Peigan|Glenmore Trail SE|16 Avenue/.test(r.name || ''));
let fx0 = 1e9, fx1 = -1e9, fy0 = 1e9, fy1 = -1e9;
FL.forEach(poly => poly.forEach(r => r.forEach(([x, y]) => { fx0 = Math.min(fx0, x); fx1 = Math.max(fx1, x); fy0 = Math.min(fy0, y); fy1 = Math.max(fy1, y); })));
if (fx0 > fx1) { fx0 = 6300; fx1 = 7950; fy0 = -1600; fy1 = 60; }
const FC = [(fx0 + fx1) / 2, (fy0 + fy1) / 2];
const FZ = 560 / Math.max(fx1 - fx0, 1);
let CAM = { x: -2000, y: -1500, z: .0165 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -2500, y: -1500, z: .0165 }, fl: { x: FC[0], y: FC[1] - 250, z: FZ }, flWide: { x: FC[0] - 2500, y: FC[1] - 300, z: FZ * .42 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (!p || p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
function flPath(c) { c.beginPath(); FL.forEach(poly => poly.forEach(r => path(c, r, true))); }
function baseMap(c, t, st = {}) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r, true); c.fillStyle = 'rgba(207,213,204,.92)'; c.fill(); c.lineWidth = 4; c.strokeStyle = NAVY; c.stroke(); });
  // other communities: faint outlines for context (today's City community districts)
  c.save(); c.globalAlpha = .35; c.lineWidth = 1.5; c.strokeStyle = '#6d7a70';
  COMMS.forEach(cm => { if (cm.name === 'FOREST LAWN') return; c.beginPath(); (cm.polys || []).forEach(poly => poly.forEach(r => path(c, r, true))); c.stroke(); });
  c.restore();
  ROADS.forEach(r => (r.lines || []).forEach(l => line(c, l, { color: 'rgba(255,255,255,.85)', w: Math.max(3, Math.min(14, CAM.z * 70)) })));
  const rw = Math.max(6, Math.min(40, CAM.z * 200));
  [...BOW, ...ELB].forEach(l => line(c, l, { color: 'rgba(61,120,173,.9)', w: rw }));
  const fk = st.fl ?? 1;
  if (fk > 0) { c.save(); flPath(c); c.globalAlpha = Math.min(1, fk) * (.5 + .18 * Math.sin(t * 6)); c.fillStyle = GOLD; c.fill('evenodd'); c.globalAlpha = Math.min(1, fk); c.lineWidth = 9; c.strokeStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 26; c.stroke(); c.restore(); }
  // annexation sweep: Calgary's colour washes east across the gold area (screen-space wipe)
  const sk = st.sweep || 0;
  if (sk > 0) { const xw = M.lerp(-80, W + 80, sk); c.save(); c.beginPath(); c.rect(0, 0, xw, H); c.clip(); flPath(c); c.fillStyle = M.css(CITYC, .78); c.fill('evenodd'); c.lineWidth = 9; c.strokeStyle = '#ffffff'; c.stroke(); c.restore();
    c.save(); c.globalAlpha = .9 * (1 - Math.abs(sk - .5) * 2) + .1; c.fillStyle = 'rgba(155,215,255,.6)'; c.fillRect(xw - 10, 0, 20, H); c.restore(); }
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 7, strokeColor: '#06101f' }); }
function frameText(c, notes) { M.text(c, 'N ↑', 990, 660, { size: 40, weight: 800, color: '#fff' }); let y = 1452; (notes || []).forEach(n => { M.source(c, n, 60, y, { size: 21 }); y += 28; }); M.source(c, MAPC, 60, y, { size: 19 }); M.source(c, SRC, 60, y + 26, { size: 19 }); }

// ---------- drawn plate 1: prairie road + town sign (illustration) ----------
const R1 = M.rng(7);
const HOUSES = Array.from({ length: 11 }, (_, i) => ({ x: 40 + i * 95 + R1() * 30, w: 70 + R1() * 40, h: 50 + R1() * 45, roof: R1() < .6 }));
const GRASS = Array.from({ length: 120 }, () => ({ x: R1() * W, y: 1120 + R1() * 700, h: 10 + R1() * 18 }));
function townPlate(c, t, k) {
  const s = M.lerp(1.06, 1, M.seg(t, 0, 1.2, 'outCubic')); c.save(); c.translate(W / 2, 1000); c.scale(s, s); c.translate(-W / 2, -1000);
  const sky = c.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#24426e'); sky.addColorStop(.65, '#d69a62'); sky.addColorStop(1, '#f0c27f'); c.fillStyle = sky; c.fillRect(-100, -100, W + 200, 1250);
  c.fillStyle = 'rgba(255,226,160,.9)'; c.beginPath(); c.arc(820, 900, 70, 0, 7); c.fill();
  // little town on the horizon
  HOUSES.forEach(hh => { const y = 1060; c.fillStyle = '#3a2f3f'; c.fillRect(hh.x, y - hh.h, hh.w, hh.h); if (hh.roof) { c.beginPath(); c.moveTo(hh.x - 8, y - hh.h); c.lineTo(hh.x + hh.w / 2, y - hh.h - 34); c.lineTo(hh.x + hh.w + 8, y - hh.h); c.closePath(); c.fill(); } c.fillStyle = 'rgba(255,214,130,.85)'; c.fillRect(hh.x + hh.w * .3, y - hh.h * .6, 14, 16); });
  c.fillStyle = '#6f7d3e'; c.fillRect(-100, 1060, W + 200, 900);
  GRASS.forEach(g => { c.strokeStyle = '#8a9a4c'; c.lineWidth = 3; c.beginPath(); c.moveTo(g.x, g.y); c.lineTo(g.x + Math.sin(t * 2 + g.x) * 4, g.y - g.h); c.stroke(); });
  // road in perspective
  c.fillStyle = '#4a4744'; c.beginPath(); c.moveTo(500, 1060); c.lineTo(580, 1060); c.lineTo(980, 1950); c.lineTo(100, 1950); c.closePath(); c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 8; c.setLineDash([60, 70]); c.lineDashOffset = t * 220; c.beginPath(); c.moveTo(540, 1062); c.lineTo(540, 1950); c.stroke(); c.setLineDash([]);
  // the sign swings up (gold = continuity)
  const sk = M.seg(t, .1, .7, 'outBack'); const ang = M.lerp(-1.3, 0, sk) + Math.sin(t * 3) * .012;
  c.save(); c.translate(270, 1420); c.rotate(ang);
  c.fillStyle = '#5b3a22'; c.fillRect(-14, -330, 28, 330); c.fillRect(296, -330, 28, 330);
  M.rr(c, -60, -560, 440, 260, 18); c.fillStyle = GOLD; c.fill(); c.lineWidth = 10; c.strokeStyle = NAVY; c.stroke();
  M.text(c, 'TOWN OF', 160, -535, { size: 56, weight: 800, align: 'center', color: NAVY, shadow: false });
  M.text(c, 'FOREST', 160, -470, { size: 84, weight: 900, align: 'center', color: NAVY, shadow: false });
  M.text(c, 'LAWN', 160, -390, { size: 84, weight: 900, align: 'center', color: NAVY, shadow: false });
  c.restore();
  c.restore();
}

// ---------- drawn plate 2: palms over a rolling lawn (illustration) ----------
function palm(c, x, y, h, t, ph) {
  const sway = Math.sin(t * 1.6 + ph) * 18; c.strokeStyle = '#4a3423'; c.lineWidth = 22; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - h * .5, x + sway, y - h); c.stroke();
  const tx = x + sway, ty = y - h; c.strokeStyle = '#1f5a34'; c.lineWidth = 16;
  for (let i = 0; i < 8; i++) { const a = -Math.PI + i * Math.PI / 7 + Math.sin(t * 2 + i + ph) * .05; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * 110, ty + Math.sin(a) * 90 - 40, tx + Math.cos(a) * 190, ty + Math.sin(a) * 80 + 60); c.stroke(); }
}
function palmPlate(c, t, k) {
  const s = M.lerp(1, 1.08, k); c.save(); c.translate(W / 2, 1100); c.scale(s, s); c.translate(-W / 2, -1100);
  const sky = c.createLinearGradient(0, 0, 0, 1200); sky.addColorStop(0, '#3d6fb0'); sky.addColorStop(.6, '#f2a868'); sky.addColorStop(1, '#ffd79a'); c.fillStyle = sky; c.fillRect(-100, -100, W + 200, 1400);
  c.fillStyle = 'rgba(255,240,190,.95)'; c.beginPath(); c.arc(300, 860, 110, 0, 7); c.fill();
  c.fillStyle = '#6e8c74'; c.beginPath(); c.moveTo(-100, 1080); c.quadraticCurveTo(300, 960, 620, 1060); c.quadraticCurveTo(900, 990, 1180, 1050); c.lineTo(1180, 1300); c.lineTo(-100, 1300); c.closePath(); c.fill();
  c.fillStyle = '#4f9a4a'; c.beginPath(); c.moveTo(-100, 1180); c.quadraticCurveTo(400, 1080, 760, 1170); c.quadraticCurveTo(980, 1220, 1180, 1150); c.lineTo(1180, 2000); c.lineTo(-100, 2000); c.closePath(); c.fill();
  c.fillStyle = '#5fb257'; c.beginPath(); c.moveTo(-100, 1420); c.quadraticCurveTo(500, 1330, 1180, 1440); c.lineTo(1180, 2000); c.lineTo(-100, 2000); c.closePath(); c.fill();
  palm(c, 150, 1250, 620, t, 0); palm(c, 880, 1220, 700, t, 1.4); palm(c, 640, 1180, 430, t, 2.6);
  c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, fast dive from the whole city onto east Calgary, Forest Lawn lit (C1, M1); hook words on screen from frame 0
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? 1 : M.seg(t, 0, SPLIT, 'inOutCubic');
      CAM = camLerp({ x: FC[0] - 3500, y: FC[1] - 600, z: FZ * .2 }, CAMS.fl, k);
      baseMap(c, t, { fl: THUMB ? 1 : .5 + .5 * k });
      if (THUMB) return;
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 124, maxW: 920, highlight: ['own', 'town'], every: .08 });
      frameText(c, [NOTE]);
  } },
  // S0b WHAT: label + chip (M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = camLerp(CAMS.fl, { ...CAMS.fl, z: FZ * 1.05 }, M.seg(t, 0, 1.5, 'outCubic'));
      baseMap(c, t, { fl: 1 });
      lbl(c, [FC[0], FC[1] - 250], 'FOREST LAWN', { size: 76, color: '#fff' });
      dark(c, 150, 640, .55);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 124, maxW: 920, highlight: ['own', 'town'] });
      chipIn(c, 'EAST CALGARY', t, .15, CX, 700, { size: 58, bg: '#ffffff', color: NAVY });
      frameText(c, [NOTE]);
  } },
  // S1 WHEN: drawn town sign + cumulative timeline (C2, C4, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      townPlate(c, t, 1);
      dark(c, 150, 700, .6);
      chipIn(c, '1930s · VILLAGE', t, sp * .12, CX, 260, { size: 60, bg: '#ffffff', color: NAVY });
      chipIn(c, '1946 · ELECTED COUNCIL', t, sp * .45, CX, 390, { size: 60, bg: '#ffffff', color: NAVY });
      stamp(c, [['1952 · TOWN', 96, GOLD]], CX, 560, M.seg(t, sp * .72, sp * .72 + .3, 'outBack'));
      M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 });
  } },
  // S2 WHAT CHANGED: back to the map, Calgary's colour sweeps east over Forest Lawn (C5, M1)
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      CAM = camLerp(CAMS.flWide, { ...CAMS.flWide, z: CAMS.flWide.z * 1.12 }, M.seg(t, 0, sc[2].sceneDur, 'outCubic'));
      const sw = M.seg(t, sp * .35, sp * .9, 'inOutCubic');
      baseMap(c, t, { fl: 1, sweep: sw });
      lbl(c, [0, 300], 'DOWNTOWN', { size: 44, color: '#fff', alpha: 1 - sw * .3 });
      lbl(c, [FC[0], FC[1] - 1500], 'FOREST LAWN', { size: 54, color: GOLD });
      dark(c, 150, 640, .55);
      chipIn(c, 'CALGARY ➜', t, .1, CX, 260, { size: 60, bg: CITYC, color: '#ffffff' });
      stamp(c, [['1961', 110, GOLD], ['ANNEXED BY CALGARY', 66, '#fff']], CX, 470, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'));
      frameText(c, [NOTE]);
  } },
  // S3 TWIST: the name (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[3].speech;
      palmPlate(c, t, M.seg(t, 0, sc[3].sceneDur, 'outCubic'));
      dark(c, 150, 700, .6);
      chipIn(c, 'THE NAME?', t, .05, CX, 260, { size: 60, bg: '#ffffff', color: NAVY });
      stamp(c, [['A LOS ANGELES', 84, GOLD], ['CEMETERY', 84, '#fff']], CX, 470, M.seg(t, sp * .4, sp * .4 + .3, 'outBack'));
      chipIn(c, 'REPORTEDLY', t, sp * .4, CX, 660, { size: 54, bg: GOLD, color: NAVY });
      M.source(c, 'illustration', 60, 1452, { size: 21 }); M.source(c, SRC, 60, 1480, { size: 19 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      CAM = CAMS.fl; baseMap(c, t, { fl: 1 });
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you know Forest Lawn was a town? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['town?', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .3, sfx: 'pop', gain: -10 }, { t: S1 + sc[1].speech * .12, sfx: 'stamp', gain: -9 }, { t: S1 + sc[1].speech * .45, sfx: 'stamp', gain: -9 }, { t: S1 + sc[1].speech * .72, sfx: 'stamp', gain: -7 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + sc[2].speech * .35, sfx: 'ticks', dur: 1.2, gain: -15 }, { t: S2 + sc[2].speech * .45, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .1, sfx: 'pop', gain: -10 }, { t: S3 + sc[3].speech * .4, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
