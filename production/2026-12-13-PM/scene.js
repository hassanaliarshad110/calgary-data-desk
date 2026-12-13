/* 2026-12-13 PM fun fact: "This Calgary neighbourhood was once called American Hill." (Mount Royal)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, fast camera, map dive) + Storyteller drawn hillside plate
 * (golden hour, stylised houses, no people) + Civic-style evidence map on real City of Calgary geography.
 * Continuity anchor: the green enamel street sign (AMERICAN HILL -> flips to MOUNT ROYAL); north up on the map.
 * Full frame on every scene (PLAYBOOK 0d rule 7): nothing boxed or framed.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-13-PM-mount-royal-american-hill.md, C1-C8, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.3, 2.6, 2.0, 6.0, 3.4, 4.0];
const S = M.script([
  { text: 'This Calgary neighbourhood was once called American Hill.', dur: DURS[0] },
  { text: 'Most of its first settlers were Americans.', dur: DURS[1] },
  { text: 'Canadian residents pushed back.', dur: DURS[2] },
  { text: 'So the railway renamed it Mount Royal, after the Montreal community of its former president, William Van Horne.', dur: DURS[3] },
  { text: 'The twist? Van Horne was born in the United States.', dur: DURS[4] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: Mount Royal Community Association · City of Calgary';
const SRC2 = 'Source: The Canadian Encyclopedia · Dictionary of Canadian Biography';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, RED = '#d32f2f', SIGNG = '#1f6b3a';
const HOOK = 'This was American Hill';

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

// street sign on a post: flip 0..1 (0 = AMERICAN HILL, 1 = MOUNT ROYAL), shake, strike 0..1
function sign(c, t, x, y, sc_, o = {}) {
  const flip = o.flip || 0, shake = o.shake || 0, strike = o.strike || 0;
  c.save(); c.translate(x, y); c.scale(sc_, sc_); c.rotate(Math.sin(t * 22) * .05 * shake);
  c.fillStyle = '#5b4636'; c.fillRect(-14, -20, 28, 620);                                       // post
  const cos = Math.cos(flip * Math.PI), sx = Math.max(.02, Math.abs(cos)); const label = flip < .5 ? 'AMERICAN HILL' : 'MOUNT ROYAL';
  c.save(); c.translate(0, -90); c.scale(sx, 1);
  M.rr(c, -330, -80, 660, 160, 18); c.fillStyle = SIGNG; c.fill(); c.lineWidth = 10; c.strokeStyle = '#f4f1e6'; c.stroke();
  c.font = M.font(82, 800); const tw = c.measureText(label).width, fs = tw > 600 ? 82 * 600 / tw : 82;
  M.text(c, label, 0, -fs * .6, { size: fs, weight: 800, align: 'center', color: '#f4f1e6', shadow: false });
  if (strike > 0 && flip < .5) { c.strokeStyle = RED; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(-300, 40); c.lineTo(-300 + 600 * Math.min(1, strike), 40 - 80 * Math.min(1, strike)); c.stroke(); }
  c.restore(); c.restore();
}

// ---------- drawn hillside plate (illustration) ----------
const PLATE_W = 2400;
function slopeY(x) { return 1250 - x * .12; }
function hill(c, t, cam, o = {}) {      // cam = {x, s}; o.houses 0..1, o.dim, o.sign {..}
  c.save();
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#20365e'); sky.addColorStop(.4, '#c9805a'); sky.addColorStop(.62, '#f2c27a'); sky.addColorStop(1, '#f2c27a'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.translate(W / 2, H / 2); c.scale(cam.s, cam.s); c.translate(-cam.x, -H / 2);
  c.fillStyle = '#7a6a7e'; c.beginPath(); c.moveTo(-900, 900); for (let x = -900; x <= PLATE_W + 900; x += 120) c.lineTo(x, 700 + Math.sin(x * .004) * 60 + Math.sin(x * .011) * 25); c.lineTo(PLATE_W + 900, 1400); c.lineTo(-900, 1400); c.fill();   // mountains far west
  const gg = c.createLinearGradient(0, 700, 0, 2200); gg.addColorStop(0, '#9aa95a'); gg.addColorStop(.5, '#7d8c43'); gg.addColorStop(1, '#4f5c2a'); c.fillStyle = gg;
  c.beginPath(); c.moveTo(-900, slopeY(-900) - 150); for (let x = -900; x <= PLATE_W + 900; x += 60) c.lineTo(x, slopeY(x) - 150 + Math.sin(x * .006) * 16); c.lineTo(PLATE_W + 900, 6000); c.lineTo(-900, 6000); c.closePath(); c.fill();
  const r = M.rng(3); c.strokeStyle = 'rgba(60,72,28,.5)'; c.lineWidth = 3;
  for (let i = 0; i < 480; i++) { const x = r() * (PLATE_W + 1400) - 700, y = slopeY(x) - 120 + r() * 1300, l = 10 + r() * 18, sw = Math.sin(t * 2 + i) * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + sw, y - l); c.stroke(); }
  // houses on the first rise of the hill (stylised early-1900s, no people)
  const hk = o.houses ?? 1; if (hk > 0) { const rr = M.rng(21); for (let i = 0; i < 9; i++) {
      const x = 200 + i * 230 + rr() * 40, base = slopeY(x) - 40 + rr() * 30, grow = Math.min(1, Math.max(0, hk * 2.2 - i * .13)); if (grow <= 0) continue;
      const hw = 170 + rr() * 30, hgt = (170 + rr() * 50) * M.ease.outBack(grow);
      c.fillStyle = ['#e8dcc8', '#c9b9a0', '#d7c7b0', '#b98f6a'][i % 4]; c.fillRect(x, base - hgt, hw, hgt);
      c.fillStyle = '#5b4636'; c.beginPath(); c.moveTo(x - 14, base - hgt); c.lineTo(x + hw / 2, base - hgt - 80 * grow); c.lineTo(x + hw + 14, base - hgt); c.fill();
      c.fillStyle = 'rgba(255,214,120,.9)'; if (hgt > 90) { c.fillRect(x + 26, base - hgt + 34, 30, 34); c.fillRect(x + hw - 56, base - hgt + 34, 30, 34); c.fillRect(x + hw / 2 - 18, base - 70, 36, 70); }
  } }
  if (o.sign) sign(c, t, o.sign.x, o.sign.y, o.sign.s, o.sign);
  c.restore();
  if (o.dim) { c.fillStyle = `rgba(8,20,40,${o.dim})`; c.fillRect(0, 0, W, H); }
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], communities: { items: [] }, rivers: [] };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = ((G.communities || {}).items || []);
const UMR = (COMMS.find(x => x.name === 'UPPER MOUNT ROYAL') || { polys: [] }).polys.map(p => p[0]);
const RIV = (G.rivers || []).filter(r => /Bow|Elbow/.test(r.name));
const UC = [-845, -1637];
let CAM = { x: 0, y: 0, z: .02 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
function path(c, p) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function line(c, p) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); }
function mapScene(c, t, litK) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.fillStyle = 'rgba(207,213,204,.95)'; c.fill(); });
  c.strokeStyle = 'rgba(11,31,58,.25)'; c.lineWidth = 2; COMMS.forEach(cm => cm.polys.forEach(p => { c.beginPath(); path(c, p[0]); c.stroke(); }));
  c.strokeStyle = '#4a90c2'; c.lineWidth = Math.max(4, 90 * CAM.z); c.lineCap = 'round'; c.lineJoin = 'round'; RIV.forEach(rv => rv.lines.forEach(l => { c.beginPath(); line(c, l); c.stroke(); }));
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.lineWidth = 5; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  if (litK > 0) UMR.forEach(r => { c.save(); c.beginPath(); path(c, r); c.fillStyle = M.css(GOLD, .8 * litK); c.shadowColor = GOLD; c.shadowBlur = 40 * litK; c.fill(); c.lineWidth = 7; c.strokeStyle = M.css('#ffffff', litK); c.stroke(); c.restore(); });
  M.text(c, 'N ↑', 880, 1300, { size: 40, weight: 800, color: '#fff', stroke: 6, strokeColor: '#06101f' });
}
const CITY = { x: -700, y: -1637 + 140 / .07, z: .07 }, NEAR = { x: -845, y: -1637 + 140 / .36, z: .36 };

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0 = real map with Upper Mount Royal already lit; fast dive onto it; hook words on screen from frame 0 (C1, M1)
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? 1 : M.seg(t, 0, SPLIT, 'outCubic');
      CAM = camLerp(CITY, NEAR, k); mapScene(c, t, 1);
      if (THUMB) return;
      dark(c, 130, 700, .62);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 128, maxW: 900, highlight: ['american', 'hill'], every: .08 });
      M.source(c, MAPC, 60, 1480, { size: 20 });
  } },
  // S0b WHERE: map settles; label; the AMERICAN HILL street sign pops up on the lit community (C1, M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT; CAM = camLerp(NEAR, { x: NEAR.x, y: NEAR.y, z: .42 }, M.seg(t, 0, d, 'inOutSine'));
      mapScene(c, t, 1);
      dark(c, 130, 700, .62);
      M.kinetic(c, HOOK, t + 5, CX, 230, { size: 128, maxW: 900, highlight: ['american', 'hill'] });
      chipIn(c, 'UPPER MOUNT ROYAL TODAY', t, .1, CX, 790, { size: 52, bg: '#ffffff', color: '#0b1f3a' });
      const sk = M.seg(t, .25, .65, 'outBack'); if (sk > 0) sign(c, t, CX, 1130, .62 * sk, {});
      M.source(c, MAPC, 60, 1480, { size: 20 });
  } },
  // S1 WHO: drawn hillside, houses rise on the first rise of the hill; chip + stamp (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, k = M.seg(t, 0, sp + .4, 'inOutSine');
      hill(c, t, { x: M.lerp(900, 1150, k), s: M.lerp(.62, .66, k) }, { houses: M.seg(t, .05, sp * .8, 'linear'), sign: { x: 520, y: 1260, s: .9 } });
      dark(c, 130, 640, .6);
      chipIn(c, 'FIRST SETTLERS', t, .1, CX, 300, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['MOSTLY AMERICANS', 92, GOLD]], CX, 470, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'));
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S2 PUSHBACK: close on the sign; it shakes and is struck through (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech;
      hill(c, t, { x: M.lerp(560, 600, M.seg(t, 0, sp + .3)), s: M.lerp(1.3, 1.4, M.seg(t, 0, sp + .3)) }, { houses: 1, sign: { x: 600, y: 1180, s: 1, shake: M.seg(t, .1, .4) * (1 - M.seg(t, sp * .8, sp)), strike: M.seg(t, sp * .45, sp * .75, 'outCubic') } });
      dark(c, 130, 620, .62);
      chipIn(c, 'CANADIAN RESIDENTS', t, .05, CX, 300, { size: 64, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'PUSHED BACK', t, .35, CX, 420, { size: 64, bg: RED, color: '#ffffff' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S3 WHAT CHANGED: the sign flips to MOUNT ROYAL; CPR 1910 chip; schematic arrow east to Montreal (C4, C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, fl = M.seg(t, .15, .75, 'inOutCubic');
      hill(c, t, { x: M.lerp(600, 800, M.seg(t, sp * .45, sp * .75, 'inOutCubic')), s: M.lerp(1.35, .86, M.seg(t, sp * .45, sp * .75, 'inOutCubic')) }, { houses: 1, sign: { x: 600, y: 1180, s: 1, flip: fl } });
      dark(c, 130, 760, .62);
      chipIn(c, 'RENAMED BY THE CPR · 1910', t, .3, CX, 300, { size: 58, bg: GOLD, color: '#0b1f3a' });
      // schematic arrow east to Montreal
      const ak = M.seg(t, sp * .5, sp * .8, 'outCubic'); if (ak > 0) {
        const x0 = 140, x1 = M.lerp(140, 900, ak), y = 500; c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 14; c.setLineDash([34, 20]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.setLineDash([]);
        c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x1 + 40, y); c.lineTo(x1 - 10, y - 32); c.lineTo(x1 - 10, y + 32); c.fill(); c.restore();
        M.text(c, 'MONTREAL', Math.min(820, x1 - 40), y + 50, { size: 72, weight: 800, align: 'center', color: GOLD, stroke: 8, strokeColor: '#06101f', alpha: Math.min(1, ak * 2) });
        M.text(c, 'schematic', 140, y - 60, { size: 22, weight: 700, color: '#fff', alpha: .8 });
      }
      chipIn(c, "AFTER VAN HORNE'S MONTREAL COMMUNITY", t, sp * .72, CX, 680, { size: 44, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S4 TWIST: name, presidency years, BORN IN ILLINOIS stamp slam (C7, C8)
  { dur: sc[4].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[4].speech;
      hill(c, t, { x: 800, s: M.lerp(.86, .9, M.seg(t, 0, sp + .4)) }, { houses: 1, sign: { x: 600, y: 1180, s: 1, flip: 1 }, dim: .55 });
      dark(c, 130, 900, .55);
      M.text(c, 'WILLIAM', CX, 280, { size: 110, weight: 800, align: 'center', color: '#ffffff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, 0, .25) });
      M.text(c, 'VAN HORNE', CX, 400, { size: 120, weight: 800, align: 'center', color: GOLD, stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, .05, .3) });
      chipIn(c, 'CPR PRESIDENT 1888–1899', t, .25, CX, 580, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['BORN IN', 80, '#ffffff'], ['ILLINOIS, U.S.', 104, GOLD]], CX, 830, M.seg(t, sp * .4, sp * .4 + .3, 'outBack'), { rot: -.06 });
      M.source(c, 'illustration · ' + SRC2, 60, 1480, { size: 20 });
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      hill(c, t, { x: 800, s: .9 }, { houses: 1, sign: { x: 600, y: 1180, s: 1, flip: 1 }, dim: .8 });
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > sc[1].sceneStart && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, S5 = sc[5].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .35, sfx: 'pop', gain: -10 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .45, sfx: 'stamp', gain: -7 },
  { t: S2 - .1, sfx: 'whoosh', gain: -12 }, { t: S2 + .1, sfx: 'ticks', dur: .8, gain: -15 }, { t: S2 + sc[2].speech * .5, sfx: 'impact', gain: -8 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .45, sfx: 'pop', gain: -9 }, { t: S3 + sc[3].speech * .5, sfx: 'whoosh', gain: -11 }, { t: S3 + sc[3].speech * .72, sfx: 'pop', gain: -11 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + .25, sfx: 'pop', gain: -11 }, { t: S4 + sc[4].speech * .4, sfx: 'stamp', gain: -6 },
  { t: S5 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
