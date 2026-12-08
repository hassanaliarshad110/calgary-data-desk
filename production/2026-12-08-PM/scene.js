/* 2026-12-08 PM fun fact: "This Calgary museum will be free. Forever." (Glenbow: closed since 2021, reopens fall 2027,
 * free general admission forever; floors that were storage open to the public for the first time).
 * Lead identity Data Explainer (kinetic hook, timeline bar, stamp), with a Civic-style building cutaway and Storyteller warmth
 * (floors lighting one by one). Continuity anchor: gold = open / free (the Glenbow footprint -> the reopening end of the timeline
 * -> the FREE stamp -> the opened floors); grey = closed / storage. Real geography from motion/geo/calgary_base.json; north up.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-08-PM-glenbow-free-forever.md, C1-C6, M1, M2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.4, 3.8, 5.8, 4.2, 3.6];
const S = M.script([
  { text: 'This Calgary museum will be free. Forever.', dur: DURS[0] },
  { text: 'Glenbow has been closed for its renovation since twenty twenty-one.', dur: DURS[1] },
  { text: 'When it reopens in fall twenty twenty-seven, general admission will be free for everyone, forever.', dur: DURS[2] },
  { text: 'And floors that were once storage will open to the public for the first time.', dur: DURS[3] },
  { text: 'Will you go? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes;
const MAPSRC = 'Present-day map · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: Glenbow · CBC News · Daily Hive';
const GOLD = M.house.gold, WATER = '#4fc3f7', NAVY = '#0a1628', GREY = '#5b6b82';
const HOOK = 'This Calgary museum will be free. Forever.';

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.94)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- map: geo metres (x east, y north) -> screen ----------
const G = window.GEO;
const BLD = G.buildings_downtown.items.filter(b => b.fp && b.fp.length > 2).map(b => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; b.fp.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { name: b.name, fp: b.fp, h: b.h || 10, x0, x1, y0, y1 }; });
const GB = BLD.find(b => b.name === 'Glenbow Museum'), TW = BLD.find(b => b.name === 'Calgary Tower');
const CAMS = { wide: { x: 560, y: 180, z: .45 }, close: { x: 705, y: 20, z: 2.8 }, mid: { x: 690, y: 60, z: 1.5 } };
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
let CAM = CAMS.close; const Sx = (x, y) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1000];
function polyPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
function baseMap(c, t) {
  c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
  const vx0 = CAM.x - 600 / CAM.z, vx1 = CAM.x + 600 / CAM.z, vy0 = CAM.y - 1050 / CAM.z, vy1 = CAM.y + 1050 / CAM.z;
  c.fillStyle = '#123a63'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  c.fillStyle = 'rgba(60,110,70,.35)'; (G.parks || []).forEach(p => (p.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = WATER; c.globalAlpha = .75; c.lineWidth = Math.max(3, 40 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = 'rgba(200,210,230,.33)'; c.lineWidth = Math.max(2, 14 * CAM.z); c.lineCap = 'round';
  (G.roads || []).forEach(r => lines(c, r.lines || []));
  (G.lrt || []).forEach && (G.lrt || []).forEach(r => { c.strokeStyle = 'rgba(230,80,80,.5)'; c.lineWidth = Math.max(2, 8 * CAM.z); lines(c, r.lines || []); });
  BLD.forEach(b => { if (b.x1 < vx0 || b.x0 > vx1 || b.y1 < vy0 || b.y0 > vy1) return; c.beginPath(); polyPath(c, b.fp); c.fillStyle = M.blend('#25446e', '#5d82b4', Math.min(1, b.h / 120)); c.fill(); });
}
function glow(c, b, t, o = {}) {
  c.save(); c.beginPath(); polyPath(c, b.fp); c.fillStyle = o.color || GOLD; c.globalAlpha = (o.a ?? .9) * (.85 + .15 * Math.sin(t * 6)); c.fill(); c.restore();
  c.save(); c.beginPath(); polyPath(c, b.fp); c.lineWidth = o.lw || 6; c.strokeStyle = '#fff6dc'; c.stroke(); c.restore();
  // pulse ring
  const [x, y] = Sx((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2), r = ((t * .9) % 1); c.save(); c.globalAlpha = (1 - r) * .7; c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 60 + r * 220, 0, 7); c.stroke(); c.restore();
}
function label(c, s, b, k, dy = 30, o = {}) { if (k <= 0) return; const [x] = Sx((b.x0 + b.x1) / 2, 0), [, y] = Sx(0, b.y0); c.save(); c.globalAlpha = Math.min(1, k); M.chip(c, s, Math.max(230, Math.min(W - 230, x + (o.dx || 0))), y + dy, { align: 'center', size: o.size || 48, bg: '#081428', bgAlpha: .9, color: o.color || '#fff' }); c.restore(); }
function mapText(c) { M.text(c, 'N ↑', 960, 760, { size: 40, weight: 800, color: '#fff' }); M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 }); }

// ---------- timeline (S1-S2): 2021 -> fall 2027, a grey CLOSED span grows; its end turns gold ----------
const TX0 = 140, TX1 = 900, TY = 930;
function timeline(c, t, grow, reopen) {
  CAM = CAMS.mid; baseMap(c, t); c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
  // track + year ticks (2021 ... 2027, 7 ticks, evenly spaced)
  c.fillStyle = 'rgba(255,255,255,.18)'; M.rr(c, TX0, TY - 22, TX1 - TX0, 44, 22); c.fill();
  for (let i = 0; i <= 6; i++) { const x = M.lerp(TX0 + 22, TX1 - 22, i / 6); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x - 2, TY + 34, 4, 26); }
  // closed span
  const xe = M.lerp(TX0 + 22, TX1 - 22, grow);
  if (grow > 0) { c.fillStyle = GREY; M.rr(c, TX0, TY - 22, xe - TX0 + 22, 44, 22); c.fill();
    c.save(); c.beginPath(); M.rr(c, TX0, TY - 22, xe - TX0 + 22, 44, 22); c.clip(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 10;
    for (let x = TX0 - 60 - (t * 60) % 40; x < xe + 40; x += 40) { c.beginPath(); c.moveTo(x, TY + 30); c.lineTo(x + 40, TY - 30); c.stroke(); } c.restore();
    M.text(c, 'CLOSED', (TX0 + xe) / 2 + 11, TY - 95, { size: 54, weight: 800, align: 'center', color: '#c8d3e4', alpha: Math.min(1, grow * 4) }); }
  // start node + label
  c.fillStyle = '#fff'; c.beginPath(); c.arc(TX0 + 22, TY, 30, 0, 7); c.fill();
  M.text(c, '2021', TX0 + 4, TY + 80, { size: 64, weight: 800, color: '#fff' });
  // end node: grey until reopen, then gold with a pop
  const ek = M.seg(reopen, 0, .35, 'outBack');
  c.fillStyle = reopen > 0 ? GOLD : 'rgba(255,255,255,.4)'; c.beginPath(); c.arc(TX1 - 22, TY, 30 + 16 * Math.sin(Math.PI * Math.min(1, reopen * 2)), 0, 7); c.fill();
  M.text(c, '2027', TX1 + 20, TY + 80, { size: 64, weight: 800, align: 'right', color: reopen > 0 ? GOLD : '#8a97ab' });
  if (reopen > 0) M.chip(c, 'FALL 2027 · REOPENS', TX1 - 10, TY + 190, { align: 'right', size: 52, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, ek) });
  M.text(c, 'GLENBOW', TX0, TY - 260, { size: 110, weight: 900, color: '#fff' });
}

// ---------- cutaway (S3): schematic 8-floor building; floors 5-7 go from STORAGE (grey shelves) to OPEN (gold) ----------
const BX = 150, BW = 780, FH = 96, NF = 8, BASEY = 1210;
function cutaway(c, t, k, open) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2b52'); g.addColorStop(1, '#081428'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, BASEY, W, 8);
  for (let i = 0; i < NF; i++) {
    const kk = M.seg(k, i * .07, i * .07 + .35, 'outBack'); if (kk <= 0) continue;
    const y = BASEY - (i + 1) * FH, stor = i >= 4 && i <= 6, fo = stor ? M.seg(open, (i - 4) * .3, (i - 4) * .3 + .3, 'inOutSine') : 0;
    c.save(); c.globalAlpha = Math.min(1, kk); c.translate(0, (1 - Math.min(1, kk)) * 60);
    c.fillStyle = stor ? '#1a2333' : '#22406a'; c.fillRect(BX, y, BW, FH - 8);
    if (stor) { c.fillStyle = 'rgba(140,150,165,.55)'; for (let s = 0; s < 13; s++) c.fillRect(BX + 24 + s * 58, y + 14, 34, FH - 36); }   // storage racks
    else { c.fillStyle = 'rgba(160,190,230,.25)'; for (let w = 0; w < 7; w++) c.fillRect(BX + 40 + w * 106, y + 22, 60, FH - 52); }
    if (fo > 0) { c.fillStyle = GOLD; c.globalAlpha = Math.min(1, kk) * .95; c.fillRect(BX + 3, y + 3, (BW - 6) * fo, FH - 14); c.globalAlpha = Math.min(1, kk); }
    c.strokeStyle = stor ? (fo >= 1 ? '#fff6dc' : 'rgba(255,255,255,.5)') : 'rgba(255,255,255,.35)'; c.lineWidth = stor ? 5 : 3; c.strokeRect(BX, y, BW, FH - 8);
    M.text(c, String(i + 1), BX - 22, y + (FH - 8) / 2, { size: 40, weight: 800, align: 'right', base: 'middle', color: stor ? '#fff' : '#9fb0c8', shadow: false });
    c.restore();
  }
  if (k > .6) {
    const yTop = BASEY - 8 * FH, yMid = BASEY - 6 * FH + (FH - 8) / 2;
    const tagOpen = open >= .95, a = M.seg(k, .6, .8);
    M.chip(c, tagOpen ? 'OPEN TO THE PUBLIC' : 'STORAGE', CX, yMid - 40, { align: 'center', size: tagOpen ? 58 : 56, bg: tagOpen ? '#081428' : '#d8dee8', color: tagOpen ? GOLD : '#0b1f3a', alpha: a });
    M.text(c, 'SCHEMATIC · NOT TO SCALE', BX, yTop - 52, { size: 26, weight: 600, color: '#9fb0c8', alpha: .9 * a, shadow: false });
  }
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 already moving: fast push-in on downtown Calgary onto the Glenbow, glowing gold; hook words on screen from frame 0 (C1, C4, M1)
  { dur: sc[0].sceneDur, draw: (c, t) => {
      const k = THUMB ? .92 : M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      CAM = camLerp(CAMS.wide, CAMS.close, k); baseMap(c, t);
      glow(c, GB, t, { lw: 6 });
      label(c, 'GLENBOW', GB, THUMB ? 1 : M.seg(t, .3, .6), 40, { size: 52, color: GOLD });
      label(c, 'CALGARY TOWER', TW, THUMB ? 1 : M.seg(t, .6, .9), 30, { size: 40 });
      if (THUMB) return;
      dark(c, 130, 720, .76);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 128, maxW: 900, highlight: ['free.', 'forever.'], every: .08 });
      mapText(c);
  } },
  // S1 HOW LONG: timeline 2021 -> 2027; grey CLOSED span grows from 2021 (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      timeline(c, t, M.seg(t, .2, sc[1].sceneDur, 'inOutSine') * .82, 0);
      chipIn(c, 'CLOSED FOR RENOVATION', t, .1, 300, { size: 54, bg: '#d8dee8', color: '#0b1f3a' });
      M.source(c, SRC, 40, 1500, { size: 22 });
  } },
  // S2 WHAT CHANGES: span reaches fall 2027, end node turns gold; then the FREE stamp slams (C3, C4)
  { dur: sc[2].sceneDur, draw: (c, t) => {
      const sp = sc[2].speech, rk = sp * .28, sk = sp * .48;
      timeline(c, t, .82 + .18 * M.seg(t, 0, rk, 'inOutSine'), M.seg(t, rk, rk + .5));
      chipIn(c, 'CLOSED FOR RENOVATION', t, -1, 300, { size: 54, bg: '#d8dee8', color: '#0b1f3a' });
      if (t > sk) { c.fillStyle = `rgba(8,20,40,${.55 * M.seg(t, sk, sk + .2)})`; c.fillRect(0, 0, W, H); }
      stamp(c, [['FREE', 170, GOLD], ['GENERAL ADMISSION', 60, '#fff'], ['FOR EVERYONE, FOREVER', 60, GOLD]], CX, 760, M.seg(t, sk, sk + .3, 'outBack'), { rot: -.05 });
      M.source(c, SRC, 40, 1500, { size: 22 });
  } },
  // S3 HOW IT WORKS INSIDE: 8-floor cutaway; floors 5-7 change from storage racks to gold, one by one (C5, C6, M2)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech;
      cutaway(c, t, M.seg(t, 0, sp * .35), M.seg(t, sp * .35, sp * .85));
      chipIn(c, 'FIRST TIME EVER', t, sp * .8, 262, { size: 60, bg: GOLD, color: '#0b1f3a' });
      M.source(c, SRC, 40, 1500, { size: 22 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = CAMS.mid; baseMap(c, t); glow(c, GB, t, {});
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Will you go? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 4) M.header(c, window.LOGO, W, H);
  if (info.index < 4) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart; const p2 = sc[2].speech, p3 = sc[3].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .4, sfx: 'pop', gain: -11 }, { t: .7, sfx: 'pop', gain: -13 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -10 }, { t: S1 + .3, sfx: 'ticks', dur: sc[1].sceneDur - .3, gain: -15 },
  { t: S2 + p2 * .28, sfx: 'pop', gain: -9 }, { t: S2 + p2 * .48, sfx: 'stamp', gain: -6 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, ...[0, 1, 2].map(i => ({ t: S3 + p3 * (.35 + i * .15 + .1), sfx: 'pop', gain: -11 })), { t: S3 + p3 * .8, sfx: 'impact', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
