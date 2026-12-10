/* 2026-12-10 PM fun fact: "Those giant white numbers on this Calgary hill were made by soldiers." (Battalion Park, Signal Hill)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, fast camera, map dive) + Storyteller drawn plates
 * (golden-hour hillside, stylised carriers, no faces) + Civic-style evidence map on real City of Calgary geography.
 * Continuity anchor: the same four white stone numerals 137 · 113 · 151 · 51 in the same order wherever the hill appears; north up on the map.
 * Full frame on every scene (PLAYBOOK 0d rule 7): nothing boxed or framed.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-10-PM-signal-hill-soldiers-numbers.md, C1-C9, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.6, 3.7, 5.2, 4.9, 4.2];
const S = M.script([
  { text: 'Those giant white numbers on this Calgary hill were made by soldiers.', dur: DURS[0] },
  { text: 'During the First World War, they trained nearby, at Sarcee Camp.', dur: DURS[1] },
  { text: 'They hauled thousands of stones up the hill in sacks, and spelled out their battalion numbers.', dur: DURS[2] },
  { text: 'Today, one original number and several recreated ones mark the hill, in Battalion Park.', dur: DURS[3] },
  { text: 'Did you know what they were? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: City of Calgary · Veterans Affairs Canada · Parks Canada';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold;
const HOOK = 'Soldiers made these numbers';
const NUMS = ['137', '113', '151', '51'];                                   // C3, in this order everywhere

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

// ---------- stone numerals: glyphs sampled once into stone positions ----------
const STONES = (() => {
  const out = {}; const cv = document.createElement('canvas'); cv.width = 520; cv.height = 300; const g = cv.getContext('2d');
  NUMS.forEach((n, ni) => {
    g.clearRect(0, 0, 520, 300); g.fillStyle = '#000'; g.font = '800 250px "Fira Sans", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 260, 160);
    const d = g.getImageData(0, 0, 520, 300).data, pts = [], r = M.rng(11 + ni), step = 11;
    for (let y = 0; y < 300; y += step) for (let x = 0; x < 520; x += step) { const jx = x + (r() - .5) * 5, jy = y + (r() - .5) * 5; const i = (Math.round(Math.min(299, Math.max(0, jy))) * 520 + Math.round(Math.min(519, Math.max(0, jx)))) * 4; if (d[i + 3] > 128) pts.push([jx - 260, jy - 160, 3.6 + r() * 2.4, r()]); }
    out[n] = pts;
  }); return out;
})();
// hill plate coordinates: width 2600 (camera pans across), slope rises left->right
const PLATE_W = 2600;
const SLOT = { '137': [520, 980], '113': [1120, 900], '151': [1700, 820], '51': [2200, 760] };
function slopeY(x) { return 1180 - x * .17; }
function hill(c, t, cam, o = {}) {  // cam = {x: plate x at screen centre, s: scale}; o.build 0..1 (stones placed), o.houses 0..1, o.carriers 0..1, o.dim
  c.save();
  // golden-hour sky (full bleed)
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#20365e'); sky.addColorStop(.38, '#c9805a'); sky.addColorStop(.6, '#f2c27a'); sky.addColorStop(1, '#f2c27a'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.translate(W / 2, H / 2); c.scale(cam.s, cam.s); c.translate(-cam.x, -H / 2);
  // distant foothills
  c.fillStyle = '#7a6a7e'; c.beginPath(); c.moveTo(-800, 900); for (let x = -800; x <= PLATE_W + 800; x += 120) c.lineTo(x, 640 + Math.sin(x * .004) * 60 + Math.sin(x * .011) * 25); c.lineTo(PLATE_W + 800, 1300); c.lineTo(-800, 1300); c.fill();
  // main hillside
  const gg = c.createLinearGradient(0, 500, 0, 2100); gg.addColorStop(0, '#9aa95a'); gg.addColorStop(.5, '#7d8c43'); gg.addColorStop(1, '#4f5c2a'); c.fillStyle = gg;
  c.beginPath(); c.moveTo(-800, slopeY(-800) - 200); for (let x = -800; x <= PLATE_W + 800; x += 60) c.lineTo(x, slopeY(x) - 200 + Math.sin(x * .006) * 18); c.lineTo(PLATE_W + 800, 6000); c.lineTo(-800, 6000); c.closePath(); c.fill();
  // grass strokes (deterministic, swaying)
  const r = M.rng(3); c.strokeStyle = 'rgba(60,72,28,.55)'; c.lineWidth = 3;
  for (let i = 0; i < 520; i++) { const x = r() * (PLATE_W + 1200) - 600, y = slopeY(x) - 160 + r() * 1300, l = 10 + r() * 18, sw = Math.sin(t * 2 + i) * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + sw, y - l); c.stroke(); }
  // houses at the foot of the hill (today)
  const hk = o.houses || 0; if (hk > 0) { const rr = M.rng(21); for (let i = 0; i < 26; i++) { const x = -300 + i * 120 + rr() * 30, base = 1440 + (rr() - .5) * 20, hgt = (120 + rr() * 60) * Math.min(1, Math.max(0, hk * 1.6 - i * .02)); if (hgt <= 2) continue;
      c.fillStyle = ['#e8dcc8', '#c9b9a0', '#d7c7b0', '#b7a58a'][i % 4]; c.fillRect(x, base - hgt, 100, hgt); c.fillStyle = '#5b4636'; c.beginPath(); c.moveTo(x - 10, base - hgt); c.lineTo(x + 50, base - hgt - 45 * Math.min(1, hk * 2)); c.lineTo(x + 110, base - hgt); c.fill();
      c.fillStyle = 'rgba(255,214,120,.9)'; if (hgt > 60) { c.fillRect(x + 18, base - hgt + 22, 22, 22); c.fillRect(x + 60, base - hgt + 22, 22, 22); } }
    c.fillStyle = '#3d4a22'; c.fillRect(-800, 1450, PLATE_W + 1600, 4600); }
  // stone numerals laid on the slope (perspective squash + shear)
  const bk = o.build ?? 1;
  NUMS.forEach((n, ni) => { const [sx, sy] = SLOT[n]; const pts = STONES[n]; c.save(); c.translate(sx, sy); c.transform(1, -.17, 0, .62, 0, 0);
    pts.forEach(([x, y, rad, ord]) => { const local = Math.min(1, Math.max(0, (bk * 4 - ni) * 1.0 - ord * .6)); if (local <= 0) return; const fall = (1 - Math.min(1, local * 1.6)) * -60;
      c.fillStyle = 'rgba(40,40,20,.35)'; c.beginPath(); c.ellipse(x + 2, y + 3, rad * 1.15, rad * .9, 0, 0, 7); c.fill();
      c.globalAlpha = Math.min(1, local * 2); c.fillStyle = '#fbfaf3'; c.beginPath(); c.ellipse(x, y + fall, rad, rad * .82, ord * 3, 0, 7); c.fill(); c.globalAlpha = 1; });
    c.restore(); });
  // carriers: stylised silhouettes with sacks climbing the slope (no faces)
  const ck = o.carriers || 0; if (ck > 0) { for (let i = 0; i < 6; i++) { const u = ((t * .09 + i * .17) % 1), x = 300 + u * 1700, y = slopeY(x) + 300 - 40, bob = Math.abs(Math.sin(t * 7 + i)) * 6;
      c.save(); c.globalAlpha = Math.min(1, ck * 2); c.translate(x, y - bob); c.scale(1.7, 1.7); c.fillStyle = '#2a2418';
      c.beginPath(); c.arc(0, -150, 18, 0, 7); c.fill(); c.fillRect(-15, -130, 30, 80);                                 // head, body
      c.beginPath(); c.ellipse(-26, -112, 26, 32, -.3, 0, 7); c.fillStyle = '#8a7350'; c.fill();                         // sack on the back
      c.strokeStyle = '#2a2418'; c.lineWidth = 11; c.lineCap = 'round'; const sw = Math.sin(t * 7 + i) * 14;
      c.beginPath(); c.moveTo(-6, -52); c.lineTo(-6 + sw, 0); c.moveTo(6, -52); c.lineTo(6 - sw, 0); c.stroke();          // legs
      c.fillStyle = '#2a2418'; c.beginPath(); c.ellipse(0, -170, 26, 6, 0, 0, 7); c.fill(); c.restore(); } }
  c.restore();
  if (o.dim) { c.fillStyle = `rgba(8,20,40,${o.dim})`; c.fillRect(0, 0, W, H); }
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = ((G.communities || {}).items || []);
const SIG = (COMMS.find(x => x.name === 'SIGNAL HILL') || { polys: [] }).polys.map(p => p[0]);
const BP = [-7083, -2641];                                                  // Battalion Park, VAC coordinates 51.02097, -114.17311 (M1)
let CAM = { x: 0, y: 0, z: .02 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
function path(c, p) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function mapScene(c, t, sigK, pinK) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.fillStyle = 'rgba(207,213,204,.95)'; c.fill(); });
  c.strokeStyle = 'rgba(11,31,58,.22)'; c.lineWidth = 1.5; COMMS.forEach(cm => cm.polys.forEach(p => { c.beginPath(); path(c, p[0]); c.stroke(); }));
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.lineWidth = 5; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  if (sigK > 0) SIG.forEach(r => { c.save(); c.beginPath(); path(c, r); c.fillStyle = M.css(GOLD, .75 * sigK); c.shadowColor = GOLD; c.shadowBlur = 30 * sigK; c.fill(); c.lineWidth = 6; c.strokeStyle = M.css('#ffffff', sigK); c.stroke(); c.restore(); });
  if (pinK > 0) { const [x, y] = P(BP); const s = M.lerp(.3, 1, Math.min(1, pinK)); c.save(); c.globalAlpha = Math.min(1, pinK * 2);
    c.fillStyle = '#c62828'; c.beginPath(); c.arc(x, y - 40 * s, 26 * s, Math.PI * .85, Math.PI * .15); c.lineTo(x, y); c.closePath(); c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 42 * s, 9 * s, 0, 7); c.fill(); c.restore(); }
  M.text(c, 'N ↑', 880, 640, { size: 40, weight: 800, color: '#fff', stroke: 6, strokeColor: '#06101f' });
}

const CITY = { x: 0, y: 1500, z: .0175 }, SW = { x: -6500, y: -2300, z: .075 };

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, push-in on the 137 numeral; hook words on screen from frame 0 (C1, C2)
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? .35 : M.seg(t, 0, SPLIT, 'outCubic');
      hill(c, t, { x: 700, s: M.lerp(1.15, 1.35, k) }, { build: 1 });
      if (THUMB) return;
      dark(c, 130, 680, .6);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 128, maxW: 900, highlight: ['soldiers'], every: .08 });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S0b WHERE: pan across all four numerals, place chip (C3, C4)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT, k = M.seg(t, 0, d, 'inOutSine');
      hill(c, t, { x: M.lerp(900, 1500, k), s: M.lerp(.62, .58, k) }, { build: 1 });
      dark(c, 130, 680, .6);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 128, maxW: 900, highlight: ['soldiers'] });
      chipIn(c, 'SIGNAL HILL · SW CALGARY', t, .15, CX, 760, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S1 WHERE + WHEN: real map, dive to the southwest, Signal Hill lights, pin Battalion Park; chips (C4, C5, C6, M1)
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      CAM = camLerp(CITY, SW, M.seg(t, .1, sp * .55, 'inOutCubic'));
      mapScene(c, t, M.seg(t, sp * .35, sp * .6), M.seg(t, sp * .5, sp * .5 + .35, 'outBack'));
      const [px, py] = P(BP); if (M.seg(t, sp * .55, sp * .7) > 0) M.text(c, 'BATTALION PARK', Math.min(W - 160, Math.max(220, px)), py - 150, { size: 62, weight: 800, align: 'center', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, sp * .55, sp * .7) });
      if (M.seg(t, sp * .4, sp * .6) > 0) M.text(c, 'SIGNAL HILL', Math.min(W - 160, Math.max(220, px)), py + 150, { size: 54, weight: 800, align: 'center', color: '#0b1f3a', stroke: 6, strokeColor: '#ffffff', alpha: M.seg(t, sp * .4, sp * .6) });
      dark(c, 130, 640, .6);
      chipIn(c, 'FIRST WORLD WAR', t, .1, CX, 300, { size: 64, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, 'NUMBERS LAID 1915–1916', t, sp * .3, CX, 440, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.source(c, SRC, 60, 1486, { size: 20 });
  } },
  // S2 HOW: carriers climb with sacks; stones drop into place and build the numerals (C7, C3, C8)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech, k = M.seg(t, 0, sp + .3, 'linear');
      hill(c, t, { x: M.lerp(800, 1400, k), s: .6 }, { build: M.seg(t, .2, sp * .85, 'inOutSine'), carriers: 1 });
      dark(c, 130, 700, .6);
      chipIn(c, 'THOUSANDS OF STONES', t, .1, CX, 300, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'CARRIED IN SACKS', t, .55, CX, 410, { size: 60, bg: GOLD, color: '#0b1f3a' });
      stamp(c, [['BATTALION NUMBERS', 78, GOLD]], CX, 560, M.seg(t, sp * .65, sp * .65 + .3, 'outBack'));
      if (M.seg(t, sp * .7, sp * .85) > 0) M.text(c, 'Calgary · Lethbridge · Central Alberta · Edmonton battalions', CX, 660, { size: 30, weight: 700, align: 'center', color: '#fff', alpha: M.seg(t, sp * .7, sp * .85), stroke: 5, strokeColor: '#06101f' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S3 NOW: same hill, houses rise at the foot, then→now chip, stamp (C6, C9)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const sp = sc[3].speech, k = M.seg(t, 0, sp + .5, 'inOutSine');
      hill(c, t, { x: M.lerp(1300, 1250, k), s: M.lerp(.5, .54, k) }, { build: 1, houses: M.seg(t, .2, sp * .5, 'outCubic') });
      dark(c, 130, 720, .6);
      chipIn(c, '1915–16  →  TODAY', t, .1, CX, 300, { size: 62, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['ONE ORIGINAL', 80, GOLD], ['OTHERS RECREATED', 64, '#ffffff']], CX, 500, M.seg(t, sp * .35, sp * .35 + .3, 'outBack'));
      chipIn(c, 'BATTALION PARK', t, sp * .7, CX, 690, { size: 54, bg: GOLD, color: '#0b1f3a' });
      M.source(c, 'illustration · Source: Parks Canada · City of Calgary', 60, 1480, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      hill(c, t, { x: 1250, s: .54 }, { build: 1, houses: 1, dim: .8 });
      M.closer(c, 'Did you know what they were? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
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
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -11 }, { t: S1 + .2, sfx: 'ticks', dur: 1.4, gain: -15 }, { t: S1 + sc[1].speech * .5, sfx: 'pop', gain: -9 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .15, sfx: 'pop', gain: -12 }, { t: S2 + .6, sfx: 'pop', gain: -12 }, { t: S2 + 1.2, sfx: 'ticks', dur: 2.0, gain: -16 }, { t: S2 + sc[2].speech * .65, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -12 }, { t: S3 + .15, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .35, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
