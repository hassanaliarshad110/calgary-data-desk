/* 2026-12-01 PM fun fact: "This Calgary neighbourhood was once a French village." (Mission / Rouleauville)
 * Lead identity Data Explainer (kinetic hook, sign flips, counters, cumulative timeline, chips, stamps, name cards), borrowing a
 * Storyteller map dive over real Calgary geography onto the City of Calgary community boundary MISSION (S0) and a line-drawn chapel.
 * Continuity anchor: the blue street sign. Every on-screen fact maps to the audited claims table
 * (packages/2026-12-01-PM-mission-french-village.md, C1-C7; audits/2026-12-01-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.8, 4.6, 7.0, 5.6, 3.6];
const S = M.script([
  { text: 'This Calgary neighbourhood was once a French village.', dur: DURS[0] },
  { text: 'Mission began in eighteen seventy-five, founded by French-Catholic missionaries.', dur: DURS[1] },
  { text: 'By eighteen ninety-nine, it was the Village of Rouleauville, named after two Rouleau brothers, a judge and a doctor.', dur: DURS[2] },
  { text: 'In nineteen oh seven, Calgary annexed it, and the French street names were replaced by numbers.', dur: DURS[3] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .5 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Heritage Calgary (Heritage Inspires) · CBC News · Wikipedia (Mission, Calgary) · Dictionary of Canadian Biography';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, BLUE = '#2a5db0', RED = '#ff6b5e', LINE = '#dfe7f2';
// C7: centre of the City of Calgary community polygon MISSION (geo pack metres)
const MP = [400, -1300, 0];

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false });
  c.restore();
}
// blue street sign on a post; flip 0..1 rotates it about the vertical axis from `a` to `b`
function sign(c, x, y, a, b, flip, s = 1, size = 104) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#5d6b7a'; c.fillRect(-14, 0, 28, 700);
  const ang = Math.PI * Math.min(1, Math.max(0, flip)), sx = Math.cos(ang), txt = ang < Math.PI / 2 ? a : b;
  c.save(); c.scale(Math.max(.04, Math.abs(sx)), 1);
  M.rr(c, -450, -150, 900, 190, 22); c.fillStyle = BLUE; c.fill(); c.lineWidth = 10; c.strokeStyle = '#fff'; c.stroke();
  M.text(c, txt, 0, -150 + 95 - size * .58, { size, weight: 800, align: 'center', color: '#fff', shadow: false, maxW: 840 });
  c.restore(); c.restore();
}
// timeline bar with dots that stay lit (cumulative); dots: [[label, year, k, col]]
function timeline(c, y, draw, dots) {
  const x0 = 110, x1 = 930, X = yr => M.lerp(x0, x1, (yr - 1865) / 50);
  c.save(); c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = 'rgba(223,231,242,.55)'; c.beginPath(); c.moveTo(x0, y); c.lineTo(M.lerp(x0, x1, draw), y); c.stroke(); c.restore();
  dots.forEach(([lab, yr, k, col]) => { if (k <= 0) return; const x = X(yr), kk = Math.min(1, k);
    c.save(); c.fillStyle = col || GOLD; c.beginPath(); c.arc(x, y, 26 * kk, 0, 7); c.fill(); c.restore();
    M.text(c, lab, x, y + 50, { size: 50, weight: 800, align: 'center', color: col || GOLD, alpha: kk }); });
}
// generic prairie chapel with a cross, line-drawn (k 0..1)
function chapel(c, x, y, s, k) {
  if (k <= 0) return; const P = (a, b) => [x + a * s, y + b * s];
  const segs = [
    [P(-1, 0), P(1, 0)], [P(-1, 0), P(-1, -1.1)], [P(1, 0), P(1, -1.1)], [P(-1.15, -1.05), P(0, -1.9)], [P(0, -1.9), P(1.15, -1.05)],
    [P(-.25, 0), P(-.25, -.6)], [P(.25, 0), P(.25, -.6)], [P(-.25, -.6), P(.25, -.6)],
    [P(0, -1.9), P(0, -2.6)], [P(-.25, -2.35), P(.25, -2.35)],
    [P(-.7, -.55), P(-.45, -.55)], [P(.45, -.55), P(.7, -.55)],
  ];
  c.save(); c.strokeStyle = LINE; c.lineWidth = 11; c.lineCap = 'round';
  const m = segs.length * k; segs.forEach(([[a, b], [d, e]], i) => { const p = Math.min(1, Math.max(0, m - i)); if (p <= 0) return; c.strokeStyle = i >= 8 && i <= 9 ? GOLD : LINE; c.beginPath(); c.moveTo(a, b); c.lineTo(M.lerp(a, d, p), M.lerp(b, e, p)); c.stroke(); });
  c.restore();
}
// name card sliding in from the side (k 0..1)
function nameCard(c, name, role, y, k, fromLeft) {
  if (k <= 0) return; const kk = Math.min(1, k), x = M.lerp(fromLeft ? -900 : W + 900, 90, kk);
  c.save(); c.globalAlpha = Math.min(1, k * 1.4); M.rr(c, x, y, 900, 150, 22); c.fillStyle = 'rgba(255,255,255,.96)'; c.fill();
  c.fillStyle = GOLD; c.fillRect(x, y, 16, 150);
  M.text(c, name, x + 48, y + 18, { size: 52, weight: 800, color: '#0b1f3a', shadow: false, maxW: 820 });
  M.text(c, role, x + 48, y + 84, { size: 48, weight: 700, color: BLUE, shadow: false });
  c.restore();
}
function yearSlam(c, y0, y1, k, x, y, size = 170) { if (k <= 0) return; const v = k >= 1 ? y1 : Math.round(M.lerp(y0, y1, 1 - Math.pow(1 - k, 3)));
  M.text(c, String(v), x, y, { size, weight: 800, align: 'center', color: '#fff' }); }
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
const HOOK = 'This was once a French village';
function mapWorld(t, p) {
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } });
  M.geo.addBase(w, { buildings: true, roads: true, communities: true, highlightCommunity: 'MISSION', hiAlpha: .5 });
  M.pin(w, MP, 'MISSION', { p: THUMB ? 1 : M.seg(t, .2, .7, 'linear'), size: 50, scale: 1.3 }); M.ping(w, MP, t, { r: 120 });
  return [w, M.camera(M.moves.dive(MP, p, { h0: 9000, h1: 1700, back0: 1, back1: 2300, ahead: 150 }), W, H)];
}

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.6 s): frame 0 already diving onto the lit Mission boundary; hook from frame 0 (C1, C7)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const [w, cam] = mapWorld(t, THUMB ? .8 : M.seg(t, 0, SPLIT + .9, 'outCubic')); w.render(c, cam);
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 120, 820, .7);
      M.kinetic(c, HOOK, t, CX, 210, { t0: -.45, size: 120, maxW: 900, highlight: ['french'], every: .07 });
  } },
  // S0b the twist: the street sign flips MISSION -> ROULEAUVILLE; hook text stays (C1, C3)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      navyBg(c, '#16345e', '#081428');
      c.save(); c.globalAlpha = .35; const [w, cam] = mapWorld(t + 2, 1); w.render(c, cam); c.restore();
      dark(c, 120, 820, .6);
      M.kinetic(c, HOOK, t + 5, CX, 210, { size: 120, maxW: 900, highlight: ['french'] });
      sign(c, CX, 1120, 'MISSION', 'ROULEAUVILLE', M.seg(t, .15, .65, 'inOutCubic'), 1, 112);
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S1 1875: counter lands on 1875, chapel line-draws, chips (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0e2b52', '#081428');
      yearSlam(c, 1850, 1875, M.seg(t, .05, .8, 'linear'), CX, 290, 170);
      chapel(c, CX, 1180, 120, M.seg(t, .3, sc[1].speech * .85, 'linear'));
      chipIn(c, 'MISSION NOTRE DAME DE LA PAIX', t, sc[1].speech * .2, 520, { size: 52 });
      chipIn(c, 'FRENCH-CATHOLIC OBLATE MISSIONARIES', t, sc[1].speech * .55, 640, { size: 48, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S2 1899: timeline (1875 stays lit, 1899 lights), village stamp, ~500 chip, two name cards (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428');
      timeline(c, 300, 1, [['1875', 1875, 1, '#c9d4e4'], ['1899', 1899, M.seg(t, .1, .45, 'outBack')]]);
      stamp(c, 'VILLAGE OF ROULEAUVILLE', CX, 520, M.seg(t, .35, .65, 'outBack'), { size: 64, rot: -.04, color: GOLD });
      chipIn(c, '≈ 500 RESIDENTS', t, .9, 650, { size: 50, bg: '#ffffff' });
      const n0 = sc[2].speech * .5, n1 = sc[2].speech * .72;
      if (t > n0 - .3) M.text(c, 'NAMED AFTER TWO BROTHERS', CX, 770, { size: 48, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, n0 - .3, n0) });
      nameCard(c, 'CHARLES-BORROMÉE ROULEAU', 'JUDGE', 860, M.seg(t, n0, n0 + .4, 'outCubic'), true);
      nameCard(c, 'DR. ÉDOUARD-HECTOR ROULEAU', 'DOCTOR', 1040, M.seg(t, n1, n1 + .4, 'outCubic'), false);
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S3 1907: counter, ANNEXED stamp, the sign flips FRENCH STREET NAMES -> NUMBERED STREETS, chip (C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      yearSlam(c, 1899, 1907, M.seg(t, .05, .6, 'linear'), CX, 250, 170);
      stamp(c, 'ANNEXED BY CALGARY', CX, 540, M.seg(t, .6, .9, 'outBack'), { size: 72, rot: -.05, color: RED });
      const f = sc[3].speech * .55;
      sign(c, CX, 990, 'FRENCH STREET NAMES', 'NUMBERED STREETS', M.seg(t, f, f + .5, 'inOutCubic'), .95, 76);
      chipIn(c, 'ROULEAUVILLE → MISSION', t, 1.3, 680, { size: 50, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .25; sign(c, CX, 1500, 'ROULEAUVILLE', 'MISSION', 1, .5); c.restore();
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
const N0 = S2 + sc[2].speech * .5, N1 = S2 + sc[2].speech * .72, FL = S3 + sc[3].speech * .55;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .2, sfx: 'whoosh', gain: -13 }, { t: SPLIT + .65, sfx: 'pop', gain: -9 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .05, sfx: 'ticks', dur: .75, gain: -14 }, { t: S1 + .8, sfx: 'impact', gain: -8 },
  { t: S1 + sc[1].speech * .2, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .55, sfx: 'pop', gain: -12 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .15, sfx: 'pop', gain: -11 }, { t: S2 + .4, sfx: 'stamp', gain: -8 }, { t: S2 + .9, sfx: 'pop', gain: -12 },
  { t: N0, sfx: 'whoosh', gain: -13 }, { t: N1, sfx: 'whoosh', gain: -13 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .05, sfx: 'ticks', dur: .55, gain: -14 }, { t: S3 + .65, sfx: 'stamp', gain: -7 }, { t: S3 + 1.3, sfx: 'pop', gain: -12 },
  { t: FL - .05, sfx: 'whoosh', gain: -12 }, { t: FL + .45, sfx: 'pop', gain: -10 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
];
