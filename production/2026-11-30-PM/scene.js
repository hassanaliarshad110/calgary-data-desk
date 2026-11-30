/* 2026-11-30 PM fun fact: "Before it was Little Italy, this was Germantown." (Bridgeland-Riverside)
 * Lead identity Data Explainer (kinetic hook, sign flip, counter, cumulative timeline, chips, stamp, split title), borrowing a
 * Storyteller map dive over real Calgary geography onto the City of Calgary community boundary BRIDGELAND/RIVERSIDE (S0).
 * Continuity anchor: the green street sign. Every on-screen fact maps to the audited claims table
 * (packages/2026-11-30-PM-bridgeland-germantown.md, C1-C6; audits/2026-11-30-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 5.4, 5.4, 6.2, 3.4];
const S = M.script([
  { text: 'Before it was Little Italy, this was Germantown.', dur: DURS[0] },
  { text: 'Bridgeland began as Riverside, founded by Russian-German immigrants in the eighteen eighties.', dur: DURS[1] },
  { text: 'From nineteen ten, Italian immigrants arrived, and the lower area became known as Little Italy.', dur: DURS[2] },
  { text: 'And the name Bridgeland? It came from a company, the Dominion Bridge Company, which operated in the village.', dur: DURS[3] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .22 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Heritage Calgary, Bridgeland/Riverside Walking Tour · Wikipedia (Bridgeland/Riverside)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, GREEN = '#1f6b4a', RED = '#ff6b5e', STEEL = '#9fb0c4';
// C6: centre of the City of Calgary community polygon BRIDGELAND/RIVERSIDE (geo pack metres; lower area by the Bow)
const BP = [3450, 250, 0];

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false });
  c.restore();
}
// green street sign on a post; flip 0..1 rotates it about the vertical axis from `a` to `b`
function sign(c, x, y, a, b, flip, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#5d6b7a'; c.fillRect(-14, 0, 28, 700);
  const ang = Math.PI * Math.min(1, Math.max(0, flip)), sx = Math.cos(ang), txt = ang < Math.PI / 2 ? a : b;
  c.save(); c.scale(Math.max(.04, Math.abs(sx)), 1);
  M.rr(c, -440, -150, 880, 190, 22); c.fillStyle = GREEN; c.fill(); c.lineWidth = 10; c.strokeStyle = '#fff'; c.stroke();
  M.text(c, txt, 0, -128, { size: 104, weight: 800, align: 'center', color: '#fff', shadow: false });
  c.restore(); c.restore();
}
// timeline bar with dots that stay lit (cumulative); dots: [[label, year, k]]
function timeline(c, y, draw, dots) {
  const x0 = 110, x1 = 930, X = yr => M.lerp(x0, x1, (yr - 1870) / 60);
  c.save(); c.lineWidth = 10; c.lineCap = 'round'; c.strokeStyle = 'rgba(223,231,242,.55)'; c.beginPath(); c.moveTo(x0, y); c.lineTo(M.lerp(x0, x1, draw), y); c.stroke(); c.restore();
  dots.forEach(([lab, yr, k, col]) => { if (k <= 0) return; const x = X(yr), kk = Math.min(1, k);
    c.save(); c.fillStyle = col || GOLD; c.beginPath(); c.arc(x, y, 26 * kk, 0, 7); c.fill(); c.restore();
    M.text(c, lab, x, y + 50, { size: 50, weight: 800, align: 'center', color: col || GOLD, alpha: kk }); });
}
// steel truss girder, line-drawn (k 0..1)
function truss(c, x, y, w, h, k) {
  if (k <= 0) return; const n = 8, segs = []; const dx = w / n;
  segs.push([x, y, x + w, y]); segs.push([x, y - h, x + w, y - h]);
  for (let i = 0; i <= n; i++) segs.push([x + i * dx, y, x + i * dx, y - h]);
  for (let i = 0; i < n; i++) segs.push(i % 2 ? [x + i * dx, y, x + (i + 1) * dx, y - h] : [x + i * dx, y - h, x + (i + 1) * dx, y]);
  c.save(); c.strokeStyle = STEEL; c.lineWidth = 12; c.lineCap = 'round';
  const m = segs.length * k; segs.forEach(([a, b, d, e], i) => { const p = Math.min(1, Math.max(0, m - i)); if (p <= 0) return; c.beginPath(); c.moveTo(a, b); c.lineTo(M.lerp(a, d, p), M.lerp(b, e, p)); c.stroke(); });
  c.restore();
}
function yearSlam(c, y0, y1, k, x, y, size = 170, suffix = '') { if (k <= 0) return; const v = k >= 1 ? y1 : Math.round(M.lerp(y0, y1, 1 - Math.pow(1 - k, 3)));
  M.text(c, String(v) + (k >= 1 ? suffix : ''), x, y, { size, weight: 800, align: 'center', color: '#fff' }); }
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
const HOOK = 'Before Little Italy, this was Germantown';
function mapWorld(t, p) {
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } });
  M.geo.addBase(w, { buildings: true, roads: true, communities: true, highlightCommunity: 'BRIDGELAND/RIVERSIDE', hiAlpha: .5 });
  M.pin(w, BP, 'BRIDGELAND-RIVERSIDE', { p: THUMB ? 1 : M.seg(t, .2, .7, 'linear'), size: 50, scale: 1.3 }); M.ping(w, BP, t, { r: 120 });
  return [w, M.camera(M.moves.dive(BP, p, { h0: 9000, h1: 1700, back0: 1, back1: 2300, ahead: 150 }), W, H)];
}

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.6 s): frame 0 already diving onto the lit Bridgeland/Riverside boundary; hook from frame 0 (C1, C6)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const [w, cam] = mapWorld(t, THUMB ? .8 : M.seg(t, 0, SPLIT + .9, 'outCubic')); w.render(c, cam);
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 120, 820, .7);
      M.kinetic(c, HOOK, t, CX, 210, { t0: -.45, size: 120, maxW: 900, highlight: ['germantown'], every: .07 });
  } },
  // S0b the twist: the street sign flips LITTLE ITALY -> GERMANTOWN; hook text stays (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      navyBg(c, '#16345e', '#081428');
      c.save(); c.globalAlpha = .35; const [w, cam] = mapWorld(t + 2, 1); w.render(c, cam); c.restore();
      dark(c, 120, 820, .6);
      M.kinetic(c, HOOK, t + 5, CX, 210, { size: 120, maxW: 900, highlight: ['germantown'] });
      sign(c, CX, 1120, 'LITTLE ITALY', 'GERMANTOWN', M.seg(t, .15, .65, 'inOutCubic'), .95);
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S1 1880s: timeline draws, counter lands on 1880s, GERMANTOWN dot lights, chips (C1, C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0e2b52', '#081428');
      yearSlam(c, 1860, 1880, M.seg(t, .05, .8, 'linear'), CX, 300, 170, 's');
      timeline(c, 640, M.seg(t, 0, .7, 'outCubic'), [['GERMANTOWN', 1880, M.seg(t, .7, 1.0, 'outBack')]]);
      chipIn(c, 'RIVERSIDE', t, sc[1].speech * .15, 860, { size: 64 });
      chipIn(c, 'RUSSIAN-GERMAN IMMIGRANTS', t, sc[1].speech * .5, 1000, { size: 52, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S2 1910: 1880s dot stays lit, 1910 dot lights, chip, LITTLE ITALY stamp (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428');
      yearSlam(c, 1880, 1910, M.seg(t, .05, .8, 'linear'), CX, 300, 170);
      timeline(c, 640, 1, [['1880s', 1880, 1, '#c9d4e4'], ['1910', 1910, M.seg(t, .7, 1.0, 'outBack')]]);
      chipIn(c, 'FIRST WAVE OF ITALIAN IMMIGRANTS · 1910–14', t, .9, 840, { size: 44, bg: '#ffffff' });
      const st = sc[2].speech * .62;
      stamp(c, 'LITTLE ITALY', CX, 1010, M.seg(t, st, st + .3, 'outBack'), { size: 88, rot: -.06, color: RED });
      if (t > st + .2) M.text(c, 'THE LOWER AREA', CX, 1100, { size: 48, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, st + .2, st + .5) });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S3 the name: BRIDGE + LAND split title, truss line-draws, company chip (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      const sp = M.seg(t, .1, .6, 'outBack'), gapX = M.lerp(0, 60, M.seg(t, sc[3].speech * .35, sc[3].speech * .35 + .4, 'outCubic'));
      if (sp > 0) { c.save(); c.translate(CX, 300); const z = .8 * M.lerp(1.4, 1, Math.min(1, sp)); c.scale(z, z);
        M.text(c, 'BRIDGE', -gapX - 10, 0, { size: 140, weight: 800, align: 'right', color: GOLD, alpha: Math.min(1, sp) });
        M.text(c, 'LAND', gapX + 10, 0, { size: 140, weight: 800, align: 'left', color: '#fff', alpha: Math.min(1, sp) });
        if (gapX > 20) M.text(c, '+', 0, 0, { size: 120, weight: 800, align: 'center', color: '#c9d4e4', alpha: gapX / 60 }); c.restore(); }
      truss(c, 150, 1180, 780, 210, M.seg(t, .4, sc[3].speech * .8, 'linear'));
      chipIn(c, 'DOMINION BRIDGE COMPANY', t, sc[3].speech * .45, 560, { size: 60 });
      chipIn(c, 'OPERATED IN THE VILLAGE', t, sc[3].speech * .75, 690, { size: 48, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .25; sign(c, CX, 1500, 'GERMANTOWN', 'LITTLE ITALY', 1, .5); c.restore();
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
const SST = S2 + sc[2].speech * .62;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .2, sfx: 'whoosh', gain: -13 }, { t: SPLIT + .65, sfx: 'pop', gain: -9 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .05, sfx: 'ticks', dur: .75, gain: -14 }, { t: S1 + .8, sfx: 'impact', gain: -8 },
  { t: S1 + sc[1].speech * .15, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .5, sfx: 'pop', gain: -12 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .05, sfx: 'ticks', dur: .75, gain: -14 }, { t: S2 + .8, sfx: 'impact', gain: -9 }, { t: S2 + .9, sfx: 'pop', gain: -12 },
  { t: SST - .5, sfx: 'whoosh', gain: -13 }, { t: SST, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .2, sfx: 'impact', gain: -10 }, { t: S3 + sc[3].speech * .45, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .75, sfx: 'pop', gain: -12 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
];
