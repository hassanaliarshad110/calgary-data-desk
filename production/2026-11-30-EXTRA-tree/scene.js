/* 2026-11-30 EXTRA (Hassan's request, Nov 30 evening): "Your Christmas tree can be free this year."
 * Hook (Hassan, Nov 30: "best possible hook"): 0b.2b style, the sentence points at the picture: "This Christmas tree lot near Calgary charges nothing." over the forest, then "It's the forest."
 * Alberta's free Personal Use Forest Products Permit (Christmas trees on Crown land, Calgary-area maps).
 * Lead identity Data Explainer (kinetic hook, price-tag slam, document card + stamp, counters, measured diagrams,
 * checklist chips, strike-through no-go chips) with a Storyteller opener (parallax foothills forest push-in, snowfall).
 * Every on-screen fact maps to the claims table in packages/2026-11-30-EXTRA-free-christmas-tree.md (C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.4, 4.6, 6.4, 7.6, 5.4, 4.4];
const S = M.script([
  { text: 'This Christmas tree lot near Calgary charges nothing.', dur: DURS[0] },
  { text: "It's the forest. Alberta gives a free permit to cut your own tree on Crown land near Calgary.", dur: DURS[1] },
  { text: 'Up to three trees, each under two and a half metres tall, with a stump no wider than fifteen centimetres.', dur: DURS[2] },
  { text: 'You must be eighteen or older and live in Alberta. The permit lasts thirty days, so keep it with you while you cut and bring the trees home.', dur: DURS[3] },
  { text: 'Stay out of parks, campgrounds and private land, and check the cutting maps on alberta dot c a.', dur: DURS[4], caption: 'Stay out of parks, campgrounds and private land, and check the cutting maps on alberta.ca.' },
  { text: 'Real tree or fake tree: which one is in your home this year? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .3 });
const sc = S.scenes;
const SRC = 'Source: Government of Alberta, Personal Use Forest Products Permit (alberta.ca) and its terms, 2026';
const GOLD = M.house.gold, RED = '#ff6b5e', GREEN = '#2f8f5b', DGREEN = '#1d5a3c', SNOW = '#eef4fb';

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
// one conifer: base at (x,y), height h
function tree(c, x, y, h, col = GREEN, snow = true) {
  const w = h * .42; c.save();
  c.fillStyle = '#4a3423'; c.fillRect(x - h * .035, y - h * .08, h * .07, h * .1);
  for (let k = 0; k < 4; k++) { const ty = y - h * .08 - k * h * .21, tw = w * (1 - k * .2);
    c.fillStyle = col; c.beginPath(); c.moveTo(x - tw / 2, ty); c.lineTo(x + tw / 2, ty); c.lineTo(x, ty - h * .36); c.closePath(); c.fill();
    if (snow) { c.fillStyle = 'rgba(238,244,251,.85)'; c.beginPath(); c.moveTo(x - tw * .32, ty - h * .1); c.lineTo(x + tw * .32, ty - h * .1); c.lineTo(x, ty - h * .3); c.closePath(); c.globalAlpha = .55; c.fill(); c.globalAlpha = 1; } }
  c.restore();
}
// foothills scene with parallax; z = zoom 1..1.6
function foothills(c, t, z) {
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#13355f'); sky.addColorStop(.55, '#5b7ea6'); sky.addColorStop(1, '#c9d8e8'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  const layer = (depth, fn) => { c.save(); const k = 1 + (z - 1) / depth; c.translate(W / 2, H * .62); c.scale(k, k); c.translate(-W / 2, -H * .62); fn(); c.restore(); };
  layer(4, () => { // Rockies
    c.fillStyle = '#8ea6c2'; c.beginPath(); c.moveTo(-200, 1050);
    [[0, 760], [140, 880], [260, 640], [400, 820], [520, 600], [660, 800], [800, 680], [930, 830], [1080, 700], [1280, 900], [1280, 1050]].forEach(([a, b]) => c.lineTo(a, b)); c.closePath(); c.fill();
    c.fillStyle = SNOW; [[260, 640], [520, 600], [800, 680]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(a - 60, b + 80); c.lineTo(a + 60, b + 80); c.closePath(); c.fill(); });
  });
  layer(2.2, () => { // far foothill with small trees
    c.fillStyle = '#d9e4ef'; c.beginPath(); c.moveTo(-200, 1200); c.quadraticCurveTo(300, 930, 700, 1010); c.quadraticCurveTo(1000, 1060, 1300, 980); c.lineTo(1300, 1300); c.lineTo(-200, 1300); c.fill();
    const r = M.rng(7); for (let i = 0; i < 46; i++) { const x = -150 + r() * 1400, y = 1040 + r() * 140; tree(c, x, y, 70 + r() * 50, DGREEN, false); }
  });
  layer(1.2, () => { // near snowy slope with big trees
    c.fillStyle = SNOW; c.beginPath(); c.moveTo(-200, 1500); c.quadraticCurveTo(400, 1250, 1300, 1380); c.lineTo(1300, 2100); c.lineTo(-200, 2100); c.fill();
    const r = M.rng(11); for (let i = 0; i < 14; i++) { const x = -120 + i * 95 + r() * 40, y = 1420 + r() * 220; tree(c, x, y, 240 + r() * 170, GREEN); }
  });
  M.weather(c, 'snow', t, W, H, { count: 260, speed: .6 });
}
// swinging price tag
function tag(c, x, y, txt, k, t) {
  if (k <= 0) return; const s = M.lerp(1.9, 1, Math.min(1, k)), ang = Math.sin(t * 2.4) * .08 * Math.max(0, 1.5 - t * .2) - .08;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.6);
  c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -120); c.lineTo(0, -40); c.stroke();
  c.fillStyle = RED; c.beginPath(); c.moveTo(-150, 0); c.lineTo(-90, -60); c.lineTo(150, -60); c.lineTo(150, 230); c.lineTo(-150, 230); c.closePath(); c.fill();
  c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(-80, -10, 16, 0, 7); c.fill();
  M.text(c, txt, 0, 30, { size: 180, weight: 800, align: 'center', color: '#fff' });
  c.restore();
}
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.08); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(255,255,255,.0)'; c.fill(); c.lineWidth = 10; c.strokeStyle = o.color || RED; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || RED, shadow: false });
  c.restore();
}
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x || CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
// permit card (paper) sliding up
function permit(c, x, y, w, h, k) {
  if (k <= 0) return; const yy = y + (1 - M.ease.outCubic(Math.min(1, k))) * 120; c.save(); c.globalAlpha = Math.min(1, k * 2);
  M.rr(c, x, yy, w, h, 18); c.fillStyle = '#f7f4ec'; c.fill();
  c.fillStyle = DGREEN; M.rr(c, x, yy, w, 120, 18); c.fill(); c.fillRect(x, yy + 60, w, 60);
  M.text(c, 'ALBERTA', x + 40, yy + 30, { size: 34, weight: 800, color: '#fff', shadow: false, tracking: .12 });
  M.text(c, 'Personal Use Forest Products Permit', x + 40, yy + 150, { size: 44, weight: 800, color: '#14202e', shadow: false, maxW: w - 80 });
  c.fillStyle = '#c9c2b2'; for (let i = 0; i < 5; i++) c.fillRect(x + 40, yy + 290 + i * 40, (w - 80) * (i % 2 ? .62 : .9), 12);
  tree(c, x + w - 110, yy + h - 40, 150, GREEN, false);
  c.restore();
}
// height ruler: 0..2.5 m bar beside a growing tree
function ruler(c, x, yb, hpx, k) {
  c.save(); c.strokeStyle = '#fff'; c.lineWidth = 6; const top = yb - hpx * Math.min(1, k);
  c.beginPath(); c.moveTo(x, yb); c.lineTo(x, top); c.stroke();
  for (let i = 0; i <= 5; i++) { const yy = yb - hpx * i / 5; if (yy < top - 1) break; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + (i % 2 ? 22 : 38), yy); c.stroke(); }
  c.restore();
}
// stump cross-section with a diameter line
function stump(c, x, y, r, k) {
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 2); const rr = r * M.ease.outBack(Math.min(1, k));
  c.fillStyle = '#8a5a35'; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); c.fillStyle = '#d9b27c'; c.beginPath(); c.arc(x, y, rr * .84, 0, 7); c.fill();
  c.strokeStyle = 'rgba(138,90,53,.6)'; c.lineWidth = 4; for (let i = 1; i < 5; i++) { c.beginPath(); c.arc(x, y, rr * .84 * i / 5, 0, 7); c.stroke(); }
  const d = M.seg(k, .5, 1); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(x - rr * d, y); c.lineTo(x + rr * d, y); c.stroke();
  c.restore();
}
function noGo(c, txt, y, k, strike) {
  if (k <= 0) return; const r = M.chip(c, txt, CX, y, { align: 'center', size: 62, alpha: Math.min(1, k), bg: '#ffffff' });
  if (strike > 0) { c.save(); c.strokeStyle = RED; c.lineWidth = 8; c.lineCap = 'round'; const x0 = CX - r.w / 2 - 10, yy = y + r.h / 2; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + (r.w + 20) * strike, yy); c.stroke(); c.restore(); }
}
const HOOK = 'This tree lot charges $0';

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: foothills forest already pushing in at frame 0, hook words from frame 0, $0 tag slams (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      foothills(c, t, THUMB ? 1.15 : M.lerp(1.0, 1.35, M.seg(t, 0, sc[0].sceneDur + .6, 'outCubic')));
      if (THUMB) return;
      dark(c, 120, 720, .62);
      M.kinetic(c, HOOK, t, CX, 210, { t0: -.45, size: 124, maxW: 900, highlight: ['$0'], every: .07 });
      tag(c, CX + 220, 800, '$0', M.seg(t, .25, .6, 'outBack'), t);
  } },
  // S1 the permit: card slides up, FREE stamp, Crown land near Calgary chip (C1, C2, C7)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      c.save(); foothills(c, t + 3, 1.35); c.restore(); c.fillStyle = 'rgba(8,20,40,.62)'; c.fillRect(0, 0, W, H);
      const fz = 1 - M.seg(t, .9, 1.2); if (fz > 0) M.kinetic(c, "It's the forest.", t, CX, 560, { size: 130, maxW: 900, highlight: ['forest.'], every: .08 });
      permit(c, 110, 330, 860, 600, M.seg(t, 1.0, 1.5));
      stamp(c, 'FREE', CX + 230, 760, M.seg(t, sc[1].speech * .45, sc[1].speech * .45 + .3, 'outBack'), { size: 120, color: RED, bg: 'rgba(247,244,236,.9)' });
      chipIn(c, 'CROWN LAND · NEAR CALGARY', t, sc[1].speech * .7, 1040, { size: 54 });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S2 the limits: 3 trees pop (counter), ruler grows to 2.5 m, stump with 15 cm line (C3, C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0f3050', '#081428');
      const sp = sc[2].speech;
      M.text(c, 'UP TO', 130, 300, { size: 60, weight: 800, color: '#c9d4e4' });
      M.counter(c, 3, M.seg(t, .1, .7, 'linear'), 330, 250, { size: 170, align: 'left', slam: true });
      M.text(c, 'TREES', 470, 300, { size: 90, weight: 800, color: GOLD });
      for (let i = 0; i < 3; i++) { const k = M.seg(t, .3 + i * .18, .6 + i * .18, 'outBack'); if (k > 0) { c.save(); c.translate(690 + i * 105, 540); c.scale(k, k); tree(c, 0, 0, 170, GREEN, false); c.restore(); } }
      // height
      const hk = M.seg(t, sp * .25, sp * .5, 'outCubic');
      if (hk > 0) { c.save(); c.translate(260, 1180); const s = Math.max(.05, hk); c.scale(1, s); tree(c, 0, 0, 460, GREEN, false); c.restore();
        ruler(c, 120, 1180, 460, hk);
        M.text(c, 'UNDER 2.5 m', 130, 650, { size: 64, weight: 800, color: '#fff', alpha: M.seg(t, sp * .4, sp * .5) });
        M.text(c, 'TALL', 130, 724, { size: 44, weight: 700, color: '#c9d4e4', alpha: M.seg(t, sp * .4, sp * .5) }); }
      // stump
      const sk = M.seg(t, sp * .6, sp * .85, 'linear');
      stump(c, 760, 900, 140, sk);
      if (sk > .6) { M.text(c, '15 cm', 760, 900 - 78, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(sk, .6, 1) });
        M.text(c, 'STUMP: 15 cm OR LESS', 760, 1065, { size: 42, weight: 800, align: 'center', color: '#fff', alpha: M.seg(sk, .6, 1) }); }
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S3 who and how long: 18+ and ALBERTA RESIDENT chips, 30-day calendar counts, CARRY YOUR PERMIT (C6, C8, C9)
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428'); const sp = sc[3].speech;
      chipIn(c, '18 OR OLDER', t, .15, 300, { size: 64 });
      chipIn(c, 'ALBERTA RESIDENT', t, sp * .2, 420, { size: 64, bg: '#ffffff' });
      const ck = M.seg(t, sp * .42, sp * .48, 'outBack');
      if (ck > 0) { c.save(); c.globalAlpha = Math.min(1, ck); const x = 170, y = 590, w = 740, h = 400; M.rr(c, x, y, w, h, 24); c.fillStyle = '#f7f4ec'; c.fill(); c.fillStyle = RED; M.rr(c, x, y, w, 90, 24); c.fill(); c.fillRect(x, y + 50, w, 40);
        M.text(c, 'VALID FOR', x + w / 2, y + 18, { size: 50, weight: 800, align: 'center', color: '#fff', shadow: false });
        M.counter(c, 30, M.seg(t, sp * .45, sp * .62, 'linear'), x + w / 2 - 110, y + 120, { size: 210, color: '#14202e', shadow: false });
        M.text(c, 'DAYS', x + w / 2 + 150, y + 210, { size: 80, weight: 800, align: 'center', color: '#14202e', shadow: false });
        c.restore(); }
      chipIn(c, '📄 CARRY IT WHILE YOU CUT AND HAUL', t, sp * .72, 1080, { size: 46 });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S4 where not: parks / campgrounds / private land struck out, then CHECK THE MAPS · alberta.ca (C7, C10)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      c.save(); foothills(c, t + 6, 1.1); c.restore(); c.fillStyle = 'rgba(8,20,40,.72)'; c.fillRect(0, 0, W, H); const sp = sc[4].speech;
      ['PARKS', 'CAMPGROUNDS', 'PRIVATE LAND'].forEach((s, i) => { const t0 = .1 + i * sp * .12; noGo(c, s, 300 + i * 150, M.seg(t, t0, t0 + .3, 'outBack'), M.seg(t, t0 + .35, t0 + .6, 'outCubic')); });
      const mk = M.seg(t, sp * .55, sp * .55 + .35, 'outBack');
      if (mk > 0) { M.text(c, 'CHECK THE CUTTING MAPS', CX, 820, { size: 70, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, mk) });
        M.chip(c, 'alberta.ca', CX, 930, { align: 'center', size: 80, alpha: Math.min(1, mk) }); }
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .3; tree(c, 200, 1700, 330, GREEN, false); tree(c, 880, 1700, 260, GREEN, false); c.restore();
      M.closer(c, 'Real tree or fake tree?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['real', 'fake'] });
      M.text(c, 'Which one is in your home this year?', CX, 900, { size: 52, weight: 700, align: 'center', color: '#fff', alpha: M.seg(t, .6, 1.0), maxW: 860 });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  const half = S.total / 2; if (info.index < 5) M.followPill(c, M.seg(t, half - 1, half + 1, 'linear'), W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, S5 = sc[5].sceneStart;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -6 }, { t: .55, sfx: 'stamp', gain: -7 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .2, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .45, sfx: 'stamp', gain: -7 }, { t: S1 + sc[1].speech * .6, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .1, sfx: 'ticks', dur: .6, gain: -14 }, { t: S2 + .7, sfx: 'impact', gain: -9 },
  { t: S2 + .3, sfx: 'pop', gain: -12 }, { t: S2 + .48, sfx: 'pop', gain: -12 }, { t: S2 + .66, sfx: 'pop', gain: -12 },
  { t: S2 + sc[2].speech * .25, sfx: 'whoosh', gain: -13 }, { t: S2 + sc[2].speech * .6, sfx: 'pop', gain: -11 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .15, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .2, sfx: 'pop', gain: -11 },
  { t: S3 + sc[3].speech * .45, sfx: 'ticks', dur: .9, gain: -14 }, { t: S3 + sc[3].speech * .62, sfx: 'impact', gain: -9 }, { t: S3 + sc[3].speech * .72, sfx: 'pop', gain: -11 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + .45, sfx: 'stamp', gain: -9 }, { t: S4 + .45 + sc[4].speech * .12, sfx: 'stamp', gain: -9 }, { t: S4 + .45 + sc[4].speech * .24, sfx: 'stamp', gain: -9 },
  { t: S4 + sc[4].speech * .55, sfx: 'impact', gain: -9 },
  { t: S5 - .15, sfx: 'whoosh', gain: -12 },
];
