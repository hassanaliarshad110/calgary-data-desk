/* 2026-12-31 PM fun fact: "Some homes in this Calgary neighbourhood used to be military housing." (Garrison Woods)
 * Lead identity Data Explainer (kinetic hook, name-plate slam, stamps, counter) + Civic real-geography map (today's city limit,
 *   community outlines, rivers, main roads from the geo pack, north up) + Storyteller drawn plate (a street of bungalows: labelled illustration).
 * Continuity anchor: the gold Garrison Woods outline (City of Calgary Community District Boundaries) lit in every map scene.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-31-PM-garrison-woods-military-homes.md, C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.6, 2.8, 4.0, 2.7, 4.8, 3.6, 2.4];
const S = M.script([
  { text: 'Some homes in this Calgary neighbourhood used to be military housing.', dur: DURS[0] },
  { text: 'This is Garrison Woods, beside Crowchild Trail.', dur: DURS[1] },
  { text: 'It was part of Canadian Forces Base Calgary, where military families lived.', dur: DURS[2] },
  { text: 'The military moved out in nineteen ninety-eight.', dur: DURS[3] },
  { text: 'Instead of tearing them down, most of the old houses were fixed up right where they stood.', dur: DURS[4] },
  { text: 'The neighbourhood is also home to fourteen battle honour monuments.', dur: DURS[5] },
  { text: 'Did you know this? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.0 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Veterans Affairs Canada · CREB · Congress for the New Urbanism (2002)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WATER = '#3d78ad', NAVY = '#0b1f3a', RED = '#d23b32';
const HOOK = 'Some homes here were military housing', HL = ['military', 'housing'];

const G = window.GEO || { boundary: [], rivers: [], water: [], roads: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = (G.communities && G.communities.items) || [];
const poly = n => (COMMS.find(c => c.name === n) || { polys: [] }).polys;
const GW = poly('GARRISON WOODS'), GG = poly('GARRISON GREEN'), CU = poly('CURRIE BARRACKS');
const rivers = (G.rivers || []).filter(r => /Bow River|Elbow River|Nose Creek/.test(r.name));
const CROW = (G.roads || []).filter(r => /Crowchild Trail SW/.test(r.name || ''));
let CAM = { x: 0, y: 0, z: .03 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { city: { x: -1000, y: 1500, z: .022 }, city2: { x: -2600, y: -1800, z: .045 }, sw: { x: -3000, y: -3000, z: .1 }, gw: { x: -3200, y: -3300, z: .2 }, base: { x: -3300, y: -2483, z: .12 }, close: { x: -2850, y: -3000, z: .28 } };
function ring(c, r) { r.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function polysPath(c, polys) { c.beginPath(); polys.forEach(pl => pl.forEach(r => ring(c, r))); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
function glow(c, t, polys, a, fillA, col) {
  if (a <= 0) return; c.save(); polysPath(c, polys); c.globalAlpha = a * fillA; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 40 + 18 * Math.sin(t * 5); c.fill('evenodd'); c.restore();
  c.save(); c.globalAlpha = a; polysPath(c, polys); c.lineWidth = Math.max(4, CAM.z * 40); c.strokeStyle = '#fff3c4'; c.stroke(); c.restore();
}
function baseMap(c, t, st = {}) {
  c.fillStyle = '#5f6247'; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2;
  for (let i = -40; i < 40; i++) { const [x0, y0] = P([i * 1609, 40000]), [x1, y1] = P([i * 1609, -60000]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); const [a0, b0] = P([-60000, i * 1609]), [a1, b1] = P([60000, i * 1609]); c.beginPath(); c.moveTo(a0, b0); c.lineTo(a1, b1); c.stroke(); }
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.fillStyle = 'rgba(206,212,206,.93)'; c.fill('evenodd');
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(80,96,116,.35)'; COMMS.forEach(cm => { polysPath(c, cm.polys); c.stroke(); });
  (G.roads || []).forEach(rd => (rd.lines || []).forEach(l => line(c, l, { color: (st.crow && /Crowchild Trail SW/.test(rd.name || '')) ? '#ffe08a' : 'rgba(255,255,255,.85)', w: Math.max(2, CAM.z * 90) * ((st.crow && /Crowchild Trail SW/.test(rd.name || '')) ? 1.6 : 1) })));
  const rw = Math.max(5, CAM.z * 200);
  rivers.forEach(rv => (rv.lines || []).forEach(l => line(c, l, { color: WATER, w: rv.name === 'Nose Creek' ? rw * .5 : rw })));
  (G.water || []).forEach(wt => { if (!wt.polys) return; c.beginPath(); wt.polys.forEach(pl => pl.forEach(rr => ring(c, rr))); c.fillStyle = WATER; c.fill('evenodd'); });
  c.beginPath(); OUTER.forEach(o => ring(c, o)); c.lineWidth = Math.max(3, CAM.z * 70); c.strokeStyle = NAVY; c.stroke();
  glow(c, t, GG, st.gg || 0, .45, '#f6dc96'); glow(c, t, CU, st.cu || 0, .45, '#f6dc96');
  glow(c, t, GW, st.gold ?? 1, st.goldA ?? .85, GOLD);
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
function plate(c, txt, x, y, kIn, o = {}) {
  if (kIn <= 0) return; const s = M.lerp(1.6, 1, Math.min(1, kIn));
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -.02); c.scale(s, s); c.globalAlpha = Math.min(1, kIn * 1.6);
  const size = o.size || 118; c.font = M.font(size, 900); const ww = Math.max(c.measureText(txt).width + 110, 560), hh = size * 1.45;
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 26); c.fillStyle = o.bg || '#1d6b46'; c.fill(); c.shadowColor = 'transparent';
  M.rr(c, -ww / 2 + 12, -hh / 2 + 12, ww - 24, hh - 24, 18); c.lineWidth = 7; c.strokeStyle = '#ffffff'; c.stroke();
  M.text(c, txt, 0, -size * .52, { size, weight: 900, align: 'center', color: '#ffffff', shadow: false });
  c.restore();
}
// drawn plate (illustration): a street of small post-war bungalows. colourK: 0 grey -> 1 renovated colours; lightsOff 0..1
const HC = ['#c96f4a', '#5d8fb8', '#e3b44c', '#7aa36b', '#b45c74', '#6c7fc4', '#d98f3e', '#4f9e9a'];
function street(c, t, dur, o = {}) {
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#2b4466'); sky.addColorStop(.5, '#d7a76a'); sky.addColorStop(.62, '#a89257'); sky.addColorStop(1, '#5d5531'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.fillStyle = '#6d6a63'; c.fillRect(0, 1340, W, 120); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) c.fillRect(i * 140 - ((t * 60) % 140), 1395, 70, 8);
  const drift = M.lerp(30, -30, M.seg(t, 0, dur, 'inOutSine'));
  const rows = [{ y: 1000, s: .78, n: 6, off: 60 }, { y: 1300, s: 1, n: 4, off: 0 }];
  rows.forEach((r, ri) => { for (let i = 0; i < r.n; i++) {
    const idx = ri * 6 + i, kIn = M.seg(t, .05 * idx, .05 * idx + .35, 'outBack'); if (kIn <= 0) continue;
    const bw = 230 * r.s, x = r.off + i * (W + 200) / r.n - 60 + drift * (ri ? 1 : .6), yb = r.y + (1 - Math.min(1, kIn)) * 220;
    const ck = Math.min(1, Math.max(0, ((o.colourK || 0) * (rows[0].n + rows[1].n) - idx) )), base = '#8d8f93';
    const col = ck > 0 ? M.lerpColor ? M.lerpColor(base, HC[idx % HC.length], ck) : (ck > .5 ? HC[idx % HC.length] : base) : base;
    c.save(); c.translate(x, yb); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 8;
    c.fillStyle = col; c.fillRect(0, -150 * r.s, bw, 150 * r.s); c.shadowColor = 'transparent';
    c.beginPath(); c.moveTo(-18 * r.s, -150 * r.s); c.lineTo(bw / 2, -245 * r.s); c.lineTo(bw + 18 * r.s, -150 * r.s); c.closePath(); c.fillStyle = ck > .5 ? '#3b2f2a' : '#55575c'; c.fill();
    const lit = (o.lightsOff || 0) < (idx + 1) / 10; c.fillStyle = lit ? '#ffe29a' : '#2a3040';
    c.fillRect(22 * r.s, -115 * r.s, 52 * r.s, 46 * r.s); c.fillRect(bw - 74 * r.s, -115 * r.s, 52 * r.s, 46 * r.s);
    c.fillStyle = '#3a2a1c'; c.fillRect(bw / 2 - 24 * r.s, -82 * r.s, 48 * r.s, 82 * r.s);
    c.restore(); } });
}
function counter(c, t, t0, n, x, y) { const k = M.seg(t, t0, t0 + .9, 'outCubic'); if (k <= 0) return; const v = Math.round(k * n);
  const pop = k >= 1 ? 1 + .12 * Math.max(0, 1 - (t - t0 - .9) * 4) : 1; c.save(); c.translate(x, y); c.scale(pop, pop);
  M.text(c, String(v), 0, -150, { size: 300, weight: 900, align: 'center', color: GOLD, stroke: 14, strokeColor: '#06101f' }); c.restore(); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, today's city with Garrison Woods glowing; push-in; hook words from frame 0 (C4)
  { dur: SPLIT, draw: (c, t) => {
      CAM = THUMB ? { x: -2900, y: -1300, z: .085 } : camLerp(CAMS.city, CAMS.city2, M.seg(t, 0, SPLIT, 'outCubic'));
      baseMap(c, t, { gold: 1, goldA: .95 });
      { const [rx, ry] = P([-2850, -3000]); const pr = 60 + 18 * Math.sin(t * 7); c.save(); c.strokeStyle = '#fff3c4'; c.lineWidth = 8; c.globalAlpha = .95; c.beginPath(); c.arc(rx, ry, pr + M.seg(t, 0, .5) * 10, 0, 7); c.stroke(); c.restore(); }
      if (THUMB) return;
      M.text(c, 'CALGARY TODAY', 60, 1150, { size: 50, weight: 800, color: '#ffffff', alpha: M.seg(t, .3, .6), stroke: 8, strokeColor: '#06101f' });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: HL, every: .08 });
      frameText(c, []);
  } },
  // S0b WHERE: whip-zoom onto southwest Calgary (C1, C4)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp({ ...CAMS.sw, z: .06 }, CAMS.sw, M.seg(t, 0, d, 'outCubic'));
      baseMap(c, t, { gold: 1 });
      lbl(c, [-2850, -4300], 'THIS NEIGHBOURHOOD', { size: 54, color: '#fff3c4', alpha: M.seg(t, .15, .45) });
      dark(c, 150, 720, .58);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: HL });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S1 NAME + WHERE: plate GARRISON WOODS; Crowchild Trail highlighted (C1)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CAMS.sw, CAMS.gw, M.seg(t, 0, sc[1].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .75, crow: M.seg(t, sp * .45, sp * .6) > 0 });
      lbl(c, [-3500, -4400], 'CROWCHILD TRAIL', { size: 50, color: '#ffe08a', alpha: M.seg(t, sp * .5, sp * .5 + .3), dx: -10 });
      dark(c, 120, 700, .6);
      plate(c, 'GARRISON WOODS', CX, 330, M.seg(t, .05, .4, 'outBack'), { size: 112 });
      chipIn(c, 'SOUTHWEST CALGARY', t, sp * .3, CX, 545, { bg: '#ffffff', color: NAVY, size: 50 });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S2 THE BASE: stamp; Garrison Green and Currie light up (cumulative) (C2, C3, C8)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      CAM = camLerp(CAMS.gw, CAMS.base, M.seg(t, 0, sc[2].sceneDur, 'inOutSine'));
      const kg = M.seg(t, sp * .45, sp * .45 + .3), kc = M.seg(t, sp * .6, sp * .6 + .3);
      baseMap(c, t, { gold: 1, goldA: .85, gg: kg, cu: kc });
      lbl(c, [-3700, -4200], 'GARRISON GREEN', { size: 44, color: '#fff3c4', alpha: kg });
      lbl(c, [-4700, -3000], 'CURRIE', { size: 44, color: '#fff3c4', alpha: kc });
      M.text(c, 'ALSO ON THE OLD BASE', CX, 1170, { size: 44, weight: 800, align: 'center', color: '#ffffff', alpha: Math.min(kg, kc), stroke: 8, strokeColor: '#06101f' });
      dark(c, 120, 820, .62);
      stamp(c, [['CANADIAN FORCES', 84, '#ffffff'], ['BASE CALGARY', 84, '#ffffff']], CX, 380, M.seg(t, .1, .4, 'outBack'), { rot: -.03 });
      chipIn(c, 'MILITARY FAMILIES LIVED HERE', t, sp * .72, CX, 640, { bg: GOLD, color: NAVY, size: 50 });
      frameText(c, ['Outlines: City of Calgary Community District Boundaries']);
  } },
  // S3 1998: drawn street, lights go out (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      street(c, t, sc[3].sceneDur, { colourK: 0, lightsOff: M.seg(t, sp * .4, sp * .9) });
      dark(c, 120, 720, .5);
      stamp(c, [['1998', 150, '#ffffff']], CX, 330, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'), { rot: .04 });
      chipIn(c, 'THE MILITARY MOVES OUT', t, sp * .2, CX, 590, { bg: GOLD, color: NAVY, size: 50 });
      frameText(c, ['Houses: illustration'], false);
  } },
  // S4 KEPT: "TEAR DOWN" crossed out; houses repaint grey -> colour; stamp; chip (C6, C9)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech;
      street(c, t, sc[4].sceneDur, { colourK: M.seg(t, sp * .45, sp * .95), lightsOff: 0 });
      dark(c, 120, 820, .55);
      const kt = M.seg(t, .05, .35, 'outBack');
      if (kt > 0) { stamp(c, [['TEAR DOWN?', 96, '#ffffff']], CX, 340, kt, { rot: -.03, color: '#ffffff' });
        const kx = M.seg(t, sp * .25, sp * .25 + .25, 'outCubic'); if (kx > 0) { c.save(); c.strokeStyle = RED; c.lineWidth = 22; c.lineCap = 'round'; c.globalAlpha = .95;
          c.beginPath(); c.moveTo(CX - 330, 280); c.lineTo(CX - 330 + 660 * kx, 280 + 150 * kx); c.stroke(); c.beginPath(); c.moveTo(CX + 330, 280); c.lineTo(CX + 330 - 660 * kx, 280 + 150 * kx); c.stroke(); c.restore(); } }
      stamp(c, [['RENOVATED WHERE', 80, GOLD], ['THEY STOOD', 80, GOLD]], CX, 590, M.seg(t, sp * .5, sp * .5 + .3, 'outBack'), { rot: .03 });
      chipIn(c, 'PLUS NEW HOMES BUILT AROUND THEM', t, sp * .82, CX, 790, { bg: '#ffffff', color: NAVY, size: 46 });
      frameText(c, ['Houses: illustration'], false);
  } },
  // S5 MONUMENTS: counter 0 -> 14 over the map close-up (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[5].speech;
      CAM = camLerp(CAMS.gw, CAMS.close, M.seg(t, 0, sc[5].sceneDur, 'inOutSine'));
      baseMap(c, t, { gold: 1, goldA: .7 });
      dark(c, 120, 820, .62);
      counter(c, t, sp * .35, 14, CX, 420);
      chipIn(c, 'BATTLE HONOUR MONUMENTS', t, sp * .6, CX, 640, { bg: GOLD, color: NAVY, size: 52 });
      lbl(c, [-2850, -3900], 'GARRISON WOODS', { size: 48, color: '#fff3c4', alpha: M.seg(t, .2, .5) });
      frameText(c, ['Outline: City of Calgary Community District Boundaries']);
  } },
  // S6 QUESTION: no end card (under 2:00)
  { dur: sc[6].sceneDur, draw: (c, t) => {
      CAM = CAMS.close; baseMap(c, t, { gold: 1, goldA: .6 });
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
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .2, sfx: 'pop', gain: -12 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + .1, sfx: 'stamp', gain: -7 }, { t: s(1) + sp(1) * .3, sfx: 'pop', gain: -11 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .12, sfx: 'stamp', gain: -8 }, { t: s(2) + sp(2) * .45, sfx: 'pop', gain: -12 }, { t: s(2) + sp(2) * .6, sfx: 'pop', gain: -12 }, { t: s(2) + sp(2) * .72, sfx: 'pop', gain: -11 },
  { t: s(3) - .1, sfx: 'whoosh', gain: -10 }, { t: s(3) + sp(3) * .45, sfx: 'stamp', gain: -7 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -10 }, { t: s(4) + sp(4) * .25, sfx: 'impact', gain: -9 }, { t: s(4) + sp(4) * .45, sfx: 'ticks', dur: .6, gain: -13 }, { t: s(4) + sp(4) * .5, sfx: 'stamp', gain: -8 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -12 }, { t: s(5) + sp(5) * .35, sfx: 'ticks', dur: .8, gain: -12 }, { t: s(5) + sp(5) * .35 + .9, sfx: 'impact', gain: -9 },
  { t: s(6) - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
