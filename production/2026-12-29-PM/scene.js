/* 2026-12-29 PM fun fact: "This Calgary neighbourhood is named after a British military leader." (Montgomery, once Shouldice)
 * Lead identity Data Explainer (kinetic hook, name-plate slam and flips, stamps, chips) + Civic real-geography map (today's city
 *   limit, community outlines, Bow River, major roads from the geo pack, north up) + Storyteller drawn plate (envelope between two
 *   "SHOULDICE" signposts: labelled illustration). No portrait or likeness of any real person.
 * Continuity anchor: the gold Montgomery outline (City of Calgary Community District Boundaries) lit in every map scene.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-29-PM-montgomery-name.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.547, 5.143, 5.013, 7.04, 2.469];
const S = M.script([
  { text: 'This Calgary neighbourhood is named after a British military leader.', dur: DURS[0] },
  { text: "It's Montgomery. It started out as Shouldice, named for the family who bought the land.", dur: DURS[1] },
  { text: 'But the name caused problems at the post office, because there was also a town called Shouldice.', dur: DURS[2] },
  { text: 'So in nineteen forty-three, the family chose a new name: Montgomery, after the British commander Bernard Montgomery.', dur: DURS[3] },
  { text: 'Did you know this? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Federation of Calgary Communities · CREB · Calgary Public Library · Wikipedia · mycalgary.com';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad', NAVY = '#0b1f3a', RED = '#d23b32';
const HOOK = 'Named after a British military leader', HL = ['british', 'leader'];

const G = window.GEO || { boundary: [], rivers: [], water: [], roads: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = (G.communities && G.communities.items) || [];
const MONT = (COMMS.find(c => c.name === 'MONTGOMERY') || { polys: [] }).polys;
const rivers = (G.rivers || []).filter(r => /Bow River|Elbow River|Nose Creek/.test(r.name));
let CAM = { x: 0, y: 0, z: .03 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -1000, y: 2000, z: .024 }, city2: { x: -2500, y: 2600, z: .028 }, nw: { x: -6200, y: 3600, z: .1 }, mont: { x: -6350, y: 2900, z: .19 }, close: { x: -6350, y: 2950, z: .24 } };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }

function baseMap(c, t, st = {}) {
  c.fillStyle = '#5f6247'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2;
  for (let i = -40; i < 40; i++) { const [x0, y0] = P([i * 1609, 40000]), [x1, y1] = P([i * 1609, -60000]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const [a0, b0] = P([-60000, i * 1609]), [a1, b1] = P([60000, i * 1609]); c.beginPath(); c.moveTo(a0, b0); c.lineTo(a1, b1); c.stroke(); }
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.fillStyle = 'rgba(206,212,206,.93)'; c.fill('evenodd');
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(80,96,116,.35)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  (G.roads || []).forEach(rd => (rd.lines || []).forEach(l => line(c, l, { color: 'rgba(255,255,255,.85)', w: Math.max(2, CAM.z * 90) })));
  const rw = Math.max(5, CAM.z * 200);
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: WATER, w: rv.name === 'Nose Creek' ? rw * .5 : rw })));
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.lineWidth = Math.max(3, CAM.z * 70); c.strokeStyle = NAVY; c.stroke();
  const ga = st.gold ?? 1;
  if (ga > 0) { c.save(); polysPath(c, MONT); c.globalAlpha = ga * (st.goldA ?? .85); c.fillStyle = GOLD; c.shadowColor = GOLD; c.shadowBlur = 40 + 18 * Math.sin(t * 5); c.fill('evenodd'); c.restore();
    c.save(); c.globalAlpha = ga; polysPath(c, MONT); c.lineWidth = Math.max(4, CAM.z * 40); c.strokeStyle = '#fff3c4'; c.stroke(); c.restore(); }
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
  const n = (notes || []).length + (map ? 1 : 0); c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1464 - n * 28, W, 44 + n * 28); let y = 1474 - n * 28; (notes || []).forEach(s => { M.source(c, s, 60, y, { size: 21 }); y += 28; }); M.source(c, SRC, 60, y, { size: 21 }); if (map) M.source(c, MAPC, 60, y + 28, { size: 21 }); }

// street-name plate: slams in (kIn), flips (scaleY through 0) from text a to text b at kFlip
function plate(c, a, b, x, y, kIn, kFlip, o = {}) {
  if (kIn <= 0) return; const s = M.lerp(1.6, 1, Math.min(1, kIn)); const f = Math.min(1, Math.max(0, kFlip || 0));
  const txt = f < .5 ? a : b; const sy = Math.abs(Math.cos(f * Math.PI)) * s;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -.02); c.scale(s, Math.max(.02, sy)); c.globalAlpha = Math.min(1, kIn * 1.6);
  const size = o.size || 118; c.font = M.font(size, 900); const ww = Math.max(c.measureText(txt).width + 110, 560), hh = size * 1.45;
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 26); c.fillStyle = o.bg || '#1d6b46'; c.fill(); c.shadowColor = 'transparent';
  M.rr(c, -ww / 2 + 12, -hh / 2 + 12, ww - 24, hh - 24, 18); c.lineWidth = 7; c.strokeStyle = '#ffffff'; c.stroke();
  M.text(c, txt, 0, -size * .52, { size, weight: 900, align: 'center', color: '#ffffff', shadow: false });
  c.restore();
}
// drawn plate (illustration): prairie, two SHOULDICE signposts, an envelope swinging between them
function postPlate(c, t, k, dur) {
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#e9d7ad'); sky.addColorStop(.55, '#d9b979'); sky.addColorStop(.56, '#9d8a4f'); sky.addColorStop(1, '#6f6236'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.globalAlpha = .18; c.fillStyle = '#5a4a28'; for (let i = 0; i < 26; i++) { const y = 1080 + i * 34; c.fillRect(0, y, W, 3); } c.globalAlpha = 1;
  const drift = M.lerp(-20, 20, M.seg(t, 0, dur, 'inOutSine'));
  [[230, 'SHOULDICE', .1], [790, 'SHOULDICE', .25]].forEach(([x, s, d], i) => { const kk = M.seg(t, d, d + .4, 'outBack'); if (kk <= 0) return; const yb = 1250;
    c.save(); c.translate(x + drift * (i ? 1 : -1), yb + (1 - kk) * 300); c.fillStyle = '#6b4a2b'; c.fillRect(-14, -560, 28, 600);
    c.rotate(i ? .05 : -.05); M.rr(c, -205, -620, 410, 130, 14); c.fillStyle = '#f4ead2'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#6b4a2b'; c.stroke();
    M.text(c, s, 0, -592, { size: 64, weight: 900, align: 'center', color: '#3b2a16', shadow: false }); c.restore(); });
  // envelope: arcs back and forth between the posts
  const ph = (t * 1.25) % 2, dir = ph < 1 ? ph : 2 - ph, e = M.ease.inOutSine ? M.ease.inOutSine(dir) : dir;
  const ex = M.lerp(300, 740, e), ey = 1000 - Math.sin(e * Math.PI) * 130, rot = (dir - .5) * .5;
  c.save(); c.translate(ex, ey); c.rotate(rot); const ew = 220, eh = 140; c.globalAlpha = Math.min(1, k * 2);
  c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 10; c.fillStyle = '#fffaf0'; c.fillRect(-ew / 2, -eh / 2, ew, eh); c.shadowColor = 'transparent';
  c.strokeStyle = '#8a7a5a'; c.lineWidth = 4; c.strokeRect(-ew / 2, -eh / 2, ew, eh); c.beginPath(); c.moveTo(-ew / 2, -eh / 2); c.lineTo(0, 10); c.lineTo(ew / 2, -eh / 2); c.stroke();
  c.fillStyle = RED; c.fillRect(ew / 2 - 52, -eh / 2 + 12, 38, 44);
  M.text(c, 'SHOULDICE', -ew / 2 + 16, 24, { size: 27, weight: 800, color: '#3b2a16', shadow: false }); c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, today's city with Montgomery already glowing; push-in; hook words from frame 0 (C1, C2)
  { dur: SPLIT, draw: (c, t) => {
      CAM = THUMB ? { x: -4000, y: 10300, z: .034 } : camLerp(CAMS.city, CAMS.city2, M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { gold: 1, goldA: .95 });
      { const [rx, ry] = P([-6350, 2950]); const pr = 64 + 18 * Math.sin(t * 7); c.save(); c.strokeStyle = '#fff3c4'; c.lineWidth = 8; c.globalAlpha = .95; c.beginPath(); c.arc(rx, ry, pr + M.seg(t, 0, .5) * 10, 0, 7); c.stroke(); c.restore(); }
      if (THUMB) return;
      lbl(c, [-16500, -9000], 'CALGARY TODAY', { size: 50, color: '#ffffff', align: 'left', alpha: M.seg(t, .3, .6) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      frameText(c, []);
  } },
  // S0b WHERE: whip-zoom onto northwest Calgary and the Bow (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp({ ...CAMS.nw, z: .07 }, CAMS.nw, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { gold: 1 });
      lbl(c, [-6350, 1350], 'THIS NEIGHBOURHOOD', { size: 54, color: '#fff3c4', alpha: M.seg(t, .15, .45) });
      lbl(c, [-2600, 150], 'BOW RIVER', { size: 46, color: '#d7ecff', alpha: M.seg(t, .3, .6) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: HL });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S1 NAME NOW, NAME THEN: plate MONTGOMERY slams, flips to SHOULDICE; 1906 chip (C1, C3, C4)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.nw, CAMS.mont, M.seg(t, 0, sc[1].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .7 });
      dark(c, 120, 760, .6);
      plate(c, 'MONTGOMERY', 'SHOULDICE', CX, 330, M.seg(t, .05, .4, 'outBack'), M.seg(t, sp * .38, sp * .38 + .45, 'inOutCubic'));
      chipIn(c, '1906 · LAND BOUGHT BY JAMES SHOULDICE', t, sp * .62, CX, 560, { bg: '#ffffff', color: NAVY, size: 46 });
      frameText(c, []);
  } },
  // S2 WHY: the post office and two places called Shouldice (illustration) (C5)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      postPlate(c, t, M.seg(t, 0, .3), sc[2].sceneDur);
      dark(c, 120, 620, .5);
      stamp(c, [['THE POST OFFICE', 92, '#ffffff']], CX, 300, M.seg(t, .1, .4, 'outBack'), { rot: -.03 });
      { const kq = M.seg(t, sp * .55, sp * .55 + .3, 'outBack'); if (kq > 0) { c.save(); c.translate(CX, 1120); c.scale(M.lerp(2, 1, Math.min(1, kq)), M.lerp(2, 1, Math.min(1, kq))); c.globalAlpha = Math.min(1, kq * 1.5);
        c.beginPath(); c.arc(0, 0, 110, 0, 7); c.lineWidth = 14; c.strokeStyle = RED; c.stroke(); M.text(c, '?', 0, -88, { size: 170, weight: 900, align: 'center', color: RED, shadow: false }); c.restore(); } }
      chipIn(c, 'TWO PLACES CALLED SHOULDICE', t, sp * .45, CX, 500, { bg: GOLD, color: NAVY, size: 48 });
      frameText(c, ['Envelope and signposts: illustration'], false);
  } },
  // S3 WHEN, AFTER WHOM: back on the map; 1943 stamp; plate flips SHOULDICE -> MONTGOMERY; chip (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      CAM = camLerp(CAMS.mont, CAMS.close, M.seg(t, 0, sc[3].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .75 });
      dark(c, 120, 900, .62);
      stamp(c, [['1943', 140, '#ffffff']], CX, 345, M.seg(t, sp * .12, sp * .12 + .3, 'outBack'), { rot: .04 });
      plate(c, 'SHOULDICE', 'MONTGOMERY', CX, 585, M.seg(t, .05, .35, 'outBack'), M.seg(t, sp * .4, sp * .4 + .45, 'inOutCubic'), { size: 108 });
      chipIn(c, 'AFTER BERNARD LAW MONTGOMERY', t, sp * .66, CX, 790, { bg: GOLD, color: NAVY, size: 50 });
      frameText(c, []);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      CAM = CAMS.close; baseMap(c, t, { gold: 1, goldA: .6 });
      c.fillStyle = 'rgba(8,20,40,.84)'; c.fillRect(0, 0, W, H);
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
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -12 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'stamp', gain: -7 }, { t: S1 + sc[1].speech * .38, sfx: 'ticks', dur: .5, gain: -12 }, { t: S1 + sc[1].speech * .62, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .12, sfx: 'stamp', gain: -8 }, { t: S2 + .6, sfx: 'whoosh', gain: -16 }, { t: S2 + sc[2].speech * .45, sfx: 'pop', gain: -11 }, { t: S2 + sc[2].speech * .55, sfx: 'stamp', gain: -8 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + sc[3].speech * .12, sfx: 'stamp', gain: -7 }, { t: S3 + sc[3].speech * .4, sfx: 'ticks', dur: .5, gain: -12 }, { t: S3 + sc[3].speech * .66, sfx: 'impact', gain: -9 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
