/* 2026-11-28 PM fun fact: "This Calgary mall was once a drive-in movie theatre." (Chinook Centre / Chinook Drive-In)
 * Lead identity Data Explainer (kinetic hook, year slams, chips, stamp), borrowing a Storyteller map dive over real
 * south-Calgary geography onto the Chinook Centre pin on Macleod Trail (S0), a Civic before/after wipe (S3) and a
 * cumulative timeline that stays lit (S1-S3). One stylised drive-in drawing is the continuity anchor; the mall rises on
 * the same ground line. Every on-screen fact maps to the audited claims table
 * (packages/2026-11-28-PM-chinook-drive-in.md, C1-C7; audits/2026-11-28-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.944, 5.845, 4.865, 3.2, 3.672];
const S = M.script([
  { text: 'This Calgary mall was once a drive-in movie theatre.', dur: DURS[0] },
  { text: 'In nineteen forty-nine, the Chinook Drive-In opened on Macleod Trail, with room for hundreds of cars.', dur: DURS[1] },
  { text: 'Its last movie played in nineteen fifty-eight. Six days later, it was torn down.', dur: DURS[2] },
  { text: 'In nineteen sixty, Chinook Centre opened on that spot.', dur: DURS[3] },
  { text: 'Drive-in or mall: which would you pick? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .3 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Source: Daily Hive (Sep 2025) · Cinema Treasures · Wikipedia (Chinook Centre)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, GLOW = '#dff4ff', RED = '#d8433b', TEAL = '#3fb5a3';
// C7: Wikipedia coordinates 50.99833 N, 114.07389 W -> metres from the geo pack origin (51.0447, -114.0719)
const CC = [(-114.07389 + 114.0719) * Math.cos(51.0447 * Math.PI / 180) * 111320, (50.99833 - 51.0447) * 110574, 0];
const MT = [CC[0] + 60, CC[1] - 1300, 0];   // a point down Macleod Trail S for its label

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function stars(c, a = .7) { const r = M.rng(7); c.save(); c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { c.globalAlpha = a * (.3 + .7 * r()); const x = r() * W, y = 120 + r() * 700; c.fillRect(x, y, 3, 3); } c.restore(); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false });
  c.restore();
}
// one car silhouette seen from behind (facing the screen), tail lights red. (x, y) = ground centre
function car(c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 4, 62, 9, 0, 0, 7); c.fill();
  c.fillStyle = col; M.rr(c, -58, -52, 116, 46, 14); c.fill();                 // body
  c.beginPath(); c.moveTo(-40, -50); c.quadraticCurveTo(-30, -86, 0, -86); c.quadraticCurveTo(30, -86, 40, -50); c.closePath(); c.fill(); // roof
  c.fillStyle = 'rgba(223,244,255,.35)'; c.beginPath(); c.moveTo(-30, -52); c.quadraticCurveTo(-24, -78, 0, -78); c.quadraticCurveTo(24, -78, 30, -52); c.closePath(); c.fill(); // rear window lit by the screen
  c.fillStyle = RED; c.fillRect(-54, -40, 16, 10); c.fillRect(38, -40, 16, 10);
  c.fillStyle = '#0a0f18'; c.fillRect(-50, -8, 18, 10); c.fillRect(32, -8, 18, 10);
  c.restore();
}
// the drive-in: (x, y) = ground line centre, s = scale. o.on 0..1 screen glow, o.cars 0..1 rows filled, o.leave 0..1 cars driving off,
// o.text screen text, o.beam 0..1, o.tilt 0..1 screen toppling, o.k rise
const CAR_COLS = ['#5c7fae', '#9b5b4a', '#d6c28a', '#6a8f6a', '#b9b9c4', '#7a5a8f'];
function driveIn(c, x, y, s, o = {}) {
  const k = o.k == null ? 1 : o.k; if (k <= 0) return; c.save(); c.translate(x, y + (1 - Math.min(1, k)) * 400); c.scale(s, s);
  const on = o.on == null ? 1 : o.on, tilt = M.ease.inCubic(Math.min(1, o.tilt || 0));
  c.fillStyle = '#0d1a2c'; c.fillRect(-560, -300, 1120, 300);                                   // the lot
  c.fillStyle = 'rgba(255,255,255,.06)'; for (let r = 0; r < 3; r++) c.fillRect(-560, -230 + r * 80, 1120, 4);
  // screen on two legs, can tip backwards around its base
  c.save(); c.translate(250, -310); c.rotate(tilt * 1.35); c.translate(-250, 310 + tilt * 120); c.globalAlpha *= 1 - tilt * .85;
  c.fillStyle = '#2b3446'; c.fillRect(-250, -380, 22, 70); c.fillRect(228, -380, 22, 70);
  c.fillStyle = '#1c2433'; c.fillRect(-300, -690, 600, 330);
  const g = c.createLinearGradient(0, -680, 0, -370); g.addColorStop(0, `rgba(223,244,255,${.25 + .75 * on})`); g.addColorStop(1, `rgba(170,205,235,${.2 + .7 * on})`);
  c.fillStyle = on > .02 ? g : '#151c28'; c.fillRect(-285, -675, 570, 300);
  if (o.text && on > .3) M.text(c, o.text, 0, -585, { size: 96, weight: 800, align: 'center', color: '#0b1f3a', shadow: false, alpha: Math.min(1, (on - .3) * 2) });
  c.restore();
  // projector booth + beam
  const b = (o.beam == null ? on : o.beam) * (1 - tilt);
  if (b > 0) { c.save(); c.globalAlpha = .22 * b; const bg = c.createLinearGradient(0, -150, 0, -680); bg.addColorStop(0, '#fff'); bg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = bg;
    c.beginPath(); c.moveTo(-14, -150); c.lineTo(-285, -675); c.lineTo(285, -675); c.lineTo(14, -150); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle = '#3a455c'; c.fillRect(-40, -175, 80, 50); c.fillStyle = '#ffd88a'; c.fillRect(-12, -165, 24, 14);
  // three rows of cars; front row biggest
  const rows = [[-240, .62, 7], [-150, .8, 6], [-40, 1.0, 5]], total = 18; let n = 0;
  const fill = Math.min(1, o.cars == null ? 1 : o.cars), leave = Math.min(1, o.leave || 0);
  rows.forEach(([ry, rs, cnt], ri) => { const span = 1000 * rs;
    for (let i = 0; i < cnt; i++, n++) { const appear = M.seg(fill * total, n, n + 1, 'outCubic'); if (appear <= 0) continue;
      const cx = -span / 2 + span * (i + .5) / cnt; if (ri === 2 && Math.abs(cx) < 60) continue;
      const lv = M.seg(leave * total, total - n - 1, total - n, 'inCubic');
      car(c, cx + (1 - appear) * (i % 2 ? 300 : -300) + lv * (cx > 0 ? 900 : -900), ry, rs * .95, CAR_COLS[(n * 5) % CAR_COLS.length]); } });
  c.restore();
}
// stylised 1960 shopping centre on the same ground line
function mall(c, x, y, s, k = 1) {
  if (k <= 0) return; c.save(); c.translate(x, y + (1 - Math.min(1, k)) * 300); c.scale(s, s);
  c.fillStyle = '#0d1a2c'; c.fillRect(-560, -300, 1120, 300);
  c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 14; i++) c.fillRect(-520 + i * 76, -120, 4, 90); // parking lines
  c.fillStyle = '#d9d2c2'; c.fillRect(-470, -560, 940, 260); c.fillStyle = '#b8ae99'; c.fillRect(-490, -575, 980, 24);
  c.fillStyle = '#2a5e7a'; c.fillRect(-440, -470, 880, 140); c.fillStyle = 'rgba(223,244,255,.5)'; for (let i = 0; i < 11; i++) c.fillRect(-430 + i * 80, -462, 60, 124);
  c.fillStyle = '#0b1f3a'; M.rr(c, -300, -680, 600, 92, 12); c.fill(); c.lineWidth = 6; c.strokeStyle = TEAL; c.stroke();
  M.text(c, 'CHINOOK CENTRE', 0, -668, { size: 58, weight: 800, align: 'center', color: '#fff', shadow: false });
  c.restore();
}
// cumulative timeline, stays lit
const STOPS = [['1949', 150], ['1958', 760], ['1960', 920]];
function timeline(c, n, k = 1, y = 1110) {
  c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 10; c.beginPath(); c.moveTo(90, y); c.lineTo(990, y); c.stroke();
  const xEnd = M.lerp(n > 0 ? STOPS[n - 1][1] : 90, STOPS[n][1], Math.min(1, k * 1.4));
  c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); c.moveTo(90, y); c.lineTo(xEnd, y); c.stroke();
  STOPS.forEach(([lab, x], i) => { const on = i < n || (i === n && k > .5); const pop = i === n ? M.seg(k, .5, 1, 'outBack') : 1;
    c.fillStyle = on ? GOLD : '#5f7fa8'; c.beginPath(); c.arc(x, y, on ? 16 * (i === n ? Math.max(.4, pop) : 1) : 9, 0, 7); c.fill();
    M.text(c, lab, x, y + 26, { size: 40, weight: 800, align: 'center', color: on ? '#fff' : '#7f93b0' }); });
  c.restore();
}
function yearSlam(c, y0, y1, k, x, y, size = 150) { if (k <= 0) return; const v = k >= 1 ? y1 : Math.round(M.lerp(y0, y1, 1 - Math.pow(1 - k, 3)));
  M.text(c, String(v), x, y, { size, weight: 800, align: 'center', color: '#fff' });
  const s = M.seg(k, .85, 1, 'outBack'); if (s > 0 && s < 1) { c.save(); c.globalAlpha = (1 - s) * .5; M.text(c, String(y1), x, y, { size: size * (1 + .25 * (1 - s)), weight: 800, align: 'center', color: GOLD }); c.restore(); } }
function chipIn(c, s, t, t0, y = 300) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, CX, y, { align: 'center', size: 56, alpha: Math.min(1, k) }); }

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.6 s): frame 0 already diving over real south Calgary onto the Chinook Centre pin on Macleod Trail; hook from frame 0 (C1, C7)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } }); M.geo.addBase(w, { buildings: true, roads: true });
      M.pin(w, CC, 'CHINOOK CENTRE', { p: THUMB ? 1 : M.seg(t, .2, .7, 'linear'), size: 50, scale: 1.3 }); M.ping(w, CC, t, { r: 120 });
      M.label(w, CC, 'MACLEOD TRAIL', { size: 34, dy: 70, alpha: THUMB ? 1 : M.seg(t, .5, .9) });
      const cam = M.camera(M.moves.dive(CC, THUMB ? .78 : M.seg(t, 0, SPLIT + .9, 'outCubic'), { h0: 12000, h1: 1500, back0: 1, back1: 2400, ahead: 150 }), W, H); w.render(c, cam);
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 150, 760, .66);
      M.kinetic(c, 'This mall was a drive-in', t, CX, 270, { t0: -.45, size: 128, maxW: 900, highlight: ['drive-in'], every: .09 });
  } },
  // S0b the twist picture: night drive-in, screen flickers on, beam, cars roll into rows (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      navyBg(c, '#13244a', '#060d1c'); stars(c);
      const on = t < .25 ? 0 : t < .35 ? 1 : t < .42 ? .2 : M.seg(t, .42, .6);
      driveIn(c, CX, 1330, .92, { on, cars: M.seg(t, .1, 1.1, 'linear'), k: M.seg(t, 0, .3, 'outCubic') });
      dark(c, 150, 760, .5);
      M.kinetic(c, 'This mall was a drive-in', t + 5, CX, 270, { size: 128, maxW: 900, highlight: ['drive-in'] });
      M.source(c, SRC, 60, 1440, { size: 20 });
  } },
  // S1 1949: timeline starts; year slams; name; cars fill; "HUNDREDS OF CARS" (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0e2b52', '#081428'); stars(c, .4);
      chipIn(c, 'OPENED', t, .05);
      yearSlam(c, 1900, 1949, M.seg(t, .1, 1.0, 'linear'), CX, 380);
      const hk = sc[1].speech * .62, nOut = 1 - M.seg(t, hk - .25, hk);
      const nk = M.seg(t, 1.1, 1.45, 'outBack'); if (nk > 0 && nOut > 0) { c.save(); c.translate(CX, 610); const z = M.lerp(1.4, 1, Math.min(1, nk)); c.scale(z, z);
        M.text(c, 'CHINOOK', 0, -80, { size: 110, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, nk) * nOut }); M.text(c, 'DRIVE-IN', 0, 35, { size: 110, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, nk) * nOut }); c.restore(); }
      driveIn(c, CX, 1080, .4, { on: 1, cars: M.seg(t, .3, hk + .4, 'linear') * .55 + M.seg(t, hk, hk + 1.2, 'linear') * .45 });
      if (t > hk) { const ck = M.seg(t, hk, hk + .35, 'outBack'); c.save(); c.translate(CX, 640); const z = M.lerp(1.5, 1, Math.min(1, ck)); c.scale(z, z);
        M.text(c, 'HUNDREDS', 0, -80, { size: 110, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, ck) }); M.text(c, 'OF CARS', 0, 35, { size: 110, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, ck) }); c.restore(); }
      timeline(c, 0, M.seg(t, .2, 1.0, 'inOutCubic'));
      M.source(c, SRC, 60, 1440, { size: 20 });
  } },
  // S2 1958: last show, THE END, cars leave; "Six days later" stamp, screen topples (C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428'); stars(c, .4);
      chipIn(c, 'LAST SHOW', t, .05);
      yearSlam(c, 1949, 1958, M.seg(t, .05, .9, 'linear'), CX, 380);
      const six = sc[2].speech * .52;
      const on = t < six - .5 ? 1 : 1 - M.seg(t, six - .5, six - .1);
      driveIn(c, CX, 1065, .62, { on, text: 'THE END', cars: 1, leave: M.seg(t, 1.2, six, 'linear'), tilt: M.seg(t, six + .45, six + 1.1) });
      stamp(c, '6 DAYS LATER: TORN DOWN', CX, 610, M.seg(t, six, six + .3, 'outBack'), { size: 68, rot: -.07, color: '#ff6b5e' });
      timeline(c, 1, M.seg(t, .1, .9, 'inOutCubic'));
      M.source(c, SRC, 60, 1440, { size: 20 });
  } },
  // S3 1960: before/after wipe, the mall rises on the same ground line (C6, C1)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const p = M.seg(t, .35, 1.3, 'inOutCubic');
      M.beforeAfter(c, 1 - p, cc => { navyBg(cc, '#13284a', '#0a1428'); driveIn(cc, CX, 1065, .62, { on: 0, cars: 0, tilt: 1 }); },
        cc => { navyBg(cc, '#123a5a', '#0a1a30'); mall(cc, CX, 1065, .62, M.seg(t, .5, 1.2, 'outCubic')); }, W, H, { accent: TEAL });
      chipIn(c, 'CHINOOK CENTRE OPENS', t, .05);
      yearSlam(c, 1958, 1960, M.seg(t, .05, .7, 'linear'), CX, 380);
      M.text(c, 'same spot', CX, 560, { size: 56, weight: 700, align: 'center', color: '#dfe7f2', alpha: M.seg(t, 1.2, 1.5) });
      timeline(c, 2, M.seg(t, .1, .7, 'inOutCubic'));
      M.source(c, SRC, 60, 1440, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .3; driveIn(c, 300, 1720, .34, { on: 1, cars: 1 }); mall(c, 780, 1720, .34); c.restore();
      M.closer(c, 'Drive-in or mall? Which would you pick?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['drive-in', 'mall?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, SIX = S2 + sc[2].speech * .52, HK = S1 + sc[1].speech * .62;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .3, sfx: 'pop', gain: -9 }, { t: SPLIT + .7, sfx: 'pop', gain: -13 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'ticks', dur: .9, gain: -14 }, { t: S1 + 1.0, sfx: 'impact', gain: -8 }, { t: S1 + 1.2, sfx: 'pop', gain: -11 }, { t: HK, sfx: 'pop', gain: -9 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .05, sfx: 'ticks', dur: .8, gain: -14 }, { t: SIX, sfx: 'stamp', gain: -7 }, { t: SIX + .9, sfx: 'impact', gain: -9 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .4, sfx: 'whoosh', gain: -12 }, { t: S3 + 1.1, sfx: 'pop', gain: -9 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
];
