/* 2026-12-02 PM fun fact: "The lions on Centre Street Bridge aren't the originals."
 * Lead identity Data Explainer (kinetic hook, stamps, chips, timeline fill, process build), borrowing a Storyteller 3D map dive
 * over real Calgary geography onto the Bow River at Centre Street (S0) and a Civic-style comparison panel (S1).
 * Continuity anchor: the drawn reclining lion on its plinth (bronze in London, concrete grey on the bridge, gold for the
 * best-preserved original). Every on-screen fact maps to the audited claims table
 * (packages/2026-12-02-PM-centre-street-lions.md, C1-C9; audits/2026-12-02-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.825, 4.628, 3.563, 4.629, 2.475, 4.149];
const S = M.script([
  { text: "The lions on Centre Street Bridge aren't the originals.", dur: DURS[0] },
  { text: "A stonemason working for the City modelled them on London's Trafalgar Square lions.", dur: DURS[1] },
  { text: 'They stood guard until nineteen ninety-nine, too cracked to go back.', dur: DURS[2] },
  { text: "Today's lions are copies of the best-preserved one, which now sits at City Hall.", dur: DURS[3] },
  { text: 'Another original watches from Rotary Park.', dur: DURS[4] },
  { text: 'Did you know? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .5 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: City of Calgary (Centre Street Lions; Rotary Park lion; heritage brochure; news release Sept 19, 2018) · CBC News';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, RED = '#ff6b5e', CONC = '#c9ccd1', BRONZE = '#9a6a35';
// C9: geo pack metres. Bridge: where Centre Street crosses the Bow; City Hall: 'Calgary Municipal Building' landmark;
// Rotary Park: approximate, on the bluff north of the bridge (labelled by name only)
const BR = [655, 930, 0], RP = [790, 1370, 0];
const CH = () => M.geo.lm('Calgary Municipal Building') || [1062, 95, 0];

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false });
  c.restore();
}
// reclining (Landseer-style) lion facing left on a plinth; (x, y) = plinth top centre; s = px per unit (lion ~5 units wide)
function lion(c, x, y, s, o = {}) {
  const col = o.col || CONC, edge = o.edge || 'rgba(30,36,48,.75)';
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round'; c.globalAlpha *= (o.alpha ?? 1);
  if (o.plinth !== false) { c.fillStyle = o.plinthCol || '#7d8694'; c.fillRect(-2.45, .1, 4.9, .85); c.fillStyle = o.capCol || '#a3abb8'; c.fillRect(-2.65, -.04, 5.3, .2); }
  if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = 40; }
  c.fillStyle = col; c.strokeStyle = edge; c.lineWidth = .05;
  // tail along the plinth
  c.save(); c.strokeStyle = col; c.lineWidth = .16; c.beginPath(); c.moveTo(1.9, -.14); c.quadraticCurveTo(2.5, -.08, 2.42, -.4); c.stroke(); c.restore();
  // body and haunch
  c.beginPath(); c.moveTo(-.95, -.04); c.bezierCurveTo(-.95, -.85, -.45, -1.02, .25, -.98); c.bezierCurveTo(.85, -.96, 1.15, -1.25, 1.6, -1.2);
  c.bezierCurveTo(2.15, -1.12, 2.25, -.45, 2.1, -.04); c.closePath(); c.fill(); c.stroke();
  // hind paw
  M.rr(c, 1.0, -.3, 1.0, .28, .14); c.fill(); c.stroke();
  // front legs stretched forward
  M.rr(c, -2.4, -.38, 1.75, .36, .18); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-2.2, -.38); c.lineTo(-2.2, -.05); c.moveTo(-2.0, -.38); c.lineTo(-2.0, -.05); c.stroke();
  // mane
  c.beginPath(); c.ellipse(-1.02, -1.3, .74, .9, -.15, 0, 7); c.fillStyle = o.mane || col; c.fill(); c.stroke();
  c.save(); c.strokeStyle = edge; c.lineWidth = .04; for (let i = 0; i < 5; i++) { const a = -2.4 + i * .5; c.beginPath(); c.arc(-1.02, -1.3, .55, a, a + .35); c.stroke(); } c.restore();
  // face and muzzle
  c.fillStyle = col; c.beginPath(); c.moveTo(-1.3, -1.98); c.bezierCurveTo(-1.72, -1.98, -1.95, -1.65, -1.97, -1.36);
  c.bezierCurveTo(-1.98, -1.08, -1.72, -.96, -1.42, -.98); c.bezierCurveTo(-1.12, -1.0, -1.0, -1.32, -1.05, -1.62); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = edge; c.beginPath(); c.arc(-1.56, -1.58, .06, 0, 7); c.fill(); c.beginPath(); c.arc(-1.93, -1.36, .07, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-1.93, -1.25); c.quadraticCurveTo(-1.75, -1.12, -1.6, -1.2); c.lineWidth = .04; c.strokeStyle = edge; c.stroke();
  c.restore();
}
// cracks drawn progressively over a lion at (x, y, s); k 0..1
function cracks(c, x, y, s, k) {
  if (k <= 0) return; const L = [
    [[-1.2, -1.9], [-1.0, -1.6], [-1.15, -1.35], [-.9, -1.05]], [[.3, -.98], [.45, -.6], [.3, -.35], [.5, -.05]], [[1.5, -1.18], [1.3, -.85], [1.55, -.6]],
    [[-2.1, -.38], [-1.9, -.2], [-2.0, -.05]], [[-.6, -1.8], [-.5, -1.5]], [[1.9, -.7], [1.7, -.5], [1.85, -.25]], [[-1.0, .15], [-.8, .5], [-1.0, .9]], [[1.2, .1], [1.35, .45], [1.2, .9]]];
  c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#1b1f27'; c.lineWidth = .05; c.lineCap = 'round';
  const m = L.length * k; L.forEach((pts, i) => { const p = Math.min(1, Math.max(0, m - i)); if (p <= 0) return; const n = (pts.length - 1) * p;
    c.beginPath(); c.moveTo(...pts[0]); for (let j = 1; j <= Math.ceil(n); j++) { const f = Math.min(1, n - (j - 1)); c.lineTo(M.lerp(pts[j - 1][0], pts[j][0], f), M.lerp(pts[j - 1][1], pts[j][1], f)); } c.stroke(); });
  c.restore();
}
function arrow(c, x0, y0, x1, y1, k, col = GOLD) {
  if (k <= 0) return; const x = M.lerp(x0, x1, k), y = M.lerp(y0, y1, k), a = Math.atan2(y1 - y0, x1 - x0);
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke();
  c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(16, 0); c.lineTo(-22, -22); c.lineTo(-22, 22); c.closePath(); c.fill(); c.restore();
}
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 50, alpha: Math.min(1, k) }, o)); }
const HOOK = "These lions aren't the originals";
function mapWorld(t, p, o = {}) {
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } });
  M.geo.addBase(w, { buildings: true, roads: true });
  return w;
}

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.6 s): frame 0 already diving onto the Bow at Centre Street; the lion rises; hook text from frame 0 (C1, C9)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const w = mapWorld(t); M.pin(w, BR, 'CENTRE STREET BRIDGE', { p: THUMB ? 1 : M.seg(t, .15, .6, 'linear'), size: 46, scale: 1.25 }); M.ping(w, BR, t, { r: 110 });
      w.render(c, M.camera(M.moves.dive(BR, THUMB ? .85 : M.seg(t, 0, SPLIT + .9, 'outCubic'), { h0: 8000, h1: 1500, back0: 1, back1: 2100, ahead: 120 }), W, H));
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 160, 640, .72);
      lion(c, CX, M.lerp(1500, 1230, M.seg(t, 0, .9, 'outCubic')), 100);
      M.kinetic(c, HOOK, t, CX, 200, { t0: -.45, size: 120, maxW: 900, highlight: ['originals'], every: .07 });
  } },
  // S0b the twist: the lion pushes in; red COPY stamp; hook text stays (C1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      navyBg(c, '#16345e', '#081428');
      c.save(); c.globalAlpha = .3; const w = mapWorld(t); w.render(c, M.camera(M.moves.dive(BR, 1, { h0: 8000, h1: 1500, back0: 1, back1: 2100, ahead: 120 }), W, H)); c.restore();
      dark(c, 160, 640, .6);
      M.kinetic(c, HOOK, t + 5, CX, 200, { size: 120, maxW: 900, highlight: ['originals'] });
      const z = M.lerp(1, 1.06, M.seg(t, 0, 1.4, 'linear')); lion(c, CX + 20, 1190, 165 * z);
      stamp(c, 'COPY', CX + 200, 860, M.seg(t, .15, .45, 'outBack'), { size: 120, rot: -.12, color: RED });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S1 London -> Calgary: two panels, arrow, name chips (C2, C3, C9)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0e2b52', '#081428');
      const kL = M.seg(t, 0, .45, 'outCubic'), kC = M.seg(t, sc[1].speech * .45, sc[1].speech * .45 + .45, 'outCubic');
      chipIn(c, 'LONDON · TRAFALGAR SQUARE', t, .05, 250, { size: 50, bg: '#ffffff' });
      c.save(); c.globalAlpha = Math.min(1, kL * 1.4); lion(c, M.lerp(-500, CX, kL), 530, 66, { col: BRONZE, plinthCol: '#5c636e', capCol: '#7d8694', edge: 'rgba(20,12,4,.8)' }); c.restore();
      arrow(c, CX, 610, CX, 690, M.seg(t, sc[1].speech * .35, sc[1].speech * .45, 'outCubic'));
      chipIn(c, 'CALGARY · CENTRE STREET BRIDGE', t, sc[1].speech * .45, 705, { size: 50 });
      c.save(); c.globalAlpha = Math.min(1, kC * 1.4); lion(c, M.lerp(W + 500, CX, kC), 965, 66); c.restore();
      chipIn(c, 'JAMES L. THOMSON · 1916–17', t, sc[1].speech * .1, 1040, { size: 48, bg: '#ffffff' });
      chipIn(c, 'STONEMASON FOR THE CITY', t, sc[1].speech * .2, 1120, { size: 48, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S2 1917 -> 1999: timeline fill, cracks, stamp (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428');
      const x0 = 150, x1 = 870, f = M.seg(t, .1, sc[2].speech * .5, 'inOutCubic');
      c.save(); c.lineCap = 'round'; c.lineWidth = 14; c.strokeStyle = 'rgba(223,231,242,.3)'; c.beginPath(); c.moveTo(x0, 300); c.lineTo(x1, 300); c.stroke();
      c.strokeStyle = GOLD; c.beginPath(); c.moveTo(x0, 300); c.lineTo(M.lerp(x0, x1, f), 300); c.stroke(); c.restore();
      [[x0, '1917', 1], [x1, '1999', M.seg(t, sc[2].speech * .45, sc[2].speech * .55, 'outBack')]].forEach(([x, lab, k]) => { if (k <= 0) return;
        c.save(); c.fillStyle = GOLD; c.beginPath(); c.arc(x, 300, 28 * Math.min(1, k), 0, 7); c.fill(); c.restore();
        M.text(c, lab, x, 340, { size: 64, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, k) }); });
      chipIn(c, 'BRIDGE CLOSED FOR RENOVATIONS', t, sc[2].speech * .5, 450, { size: 48, bg: '#ffffff' });
      lion(c, CX + 20, 1120, 150); cracks(c, CX + 20, 1120, 150, M.seg(t, sc[2].speech * .35, sc[2].speech * .9, 'linear'));
      stamp(c, 'TOO CRACKED TO GO BACK', CX, 640, M.seg(t, sc[2].speech * .62, sc[2].speech * .62 + .3, 'outBack'), { size: 64, rot: -.04, color: RED });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S3 process build: best-preserved original -> mould -> four copies; original -> City Hall (C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      chipIn(c, 'BEST-PRESERVED ORIGINAL', t, .05, 250, { size: 50 });
      lion(c, 270, 560, 62, { col: '#e9dcb8', glow: 'rgba(242,182,50,.9)' });
      arrow(c, 440, 500, 600, 500, M.seg(t, .45, .75, 'outCubic'));
      const km = M.seg(t, .7, 1.0, 'outBack'); if (km > 0) { c.save(); c.globalAlpha = Math.min(1, km); M.rr(c, 630, 400, 300, 190, 18); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); c.lineWidth = 8; c.strokeStyle = '#dfe7f2'; c.setLineDash([22, 14]); c.stroke(); c.restore();
        M.text(c, 'MOULD', 780, 465, { size: 56, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, km) }); }
      arrow(c, 780, 610, 780, 700, M.seg(t, 1.0, 1.25, 'outCubic'));
      [150, 375, 600, 825].forEach((x, i) => { const k = M.seg(t, 1.2 + i * .22, 1.5 + i * .22, 'outBack'); if (k <= 0) return;
        c.save(); c.translate(x, 900); c.scale(Math.min(1.1, k), Math.min(1.1, k)); lion(c, 0, 0, 42); c.restore(); });
      chipIn(c, '4 NEW LIONS · 2000', t, 2.1, 980, { size: 50, bg: '#ffffff' });
      chipIn(c, 'ORIGINAL → CITY HALL · 2003', t, sc[3].speech * .7, 1090, { size: 50 });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S4 where the originals are now: top-down map, cumulative pins, storage chip (C6, C7, C8, C9)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const w = mapWorld(t), tgt = [860, 640, 0];
      M.pin(w, BR, 'BRIDGE · COPIES', { p: 1, size: 40, scale: 1.0, color: '#c9ccd1' });
      M.pin(w, CH(), 'CITY HALL · ORIGINAL', { p: 1, size: 40, scale: 1.1 });
      M.pin(w, RP, 'ROTARY PARK · ORIGINAL', { p: M.seg(t, .25, .7, 'linear'), size: 40, scale: 1.25 }); M.ping(w, RP, t, { r: 110 });
      w.render(c, M.camera(M.moves.dive(tgt, M.seg(t, 0, sc[4].sceneDur, 'linear'), { h0: 5600, h1: 5000, back0: 250, back1: 400, ahead: 0 }), W, H));
      M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      chipIn(c, 'TWO MORE ORIGINALS IN STORAGE', t, sc[4].speech * .55, 300, { size: 48, bg: '#ffffff' });
      M.source(c, MAPC, 60, 1460, { size: 20 });
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .22; lion(c, CX, 1560, 90); c.restore();
      M.closer(c, 'Did you know? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, S5 = sc[5].sceneStart;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .4, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .2, sfx: 'stamp', gain: -6 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .05, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .1, sfx: 'pop', gain: -12 }, { t: S1 + sc[1].speech * .2, sfx: 'pop', gain: -12 },
  { t: S1 + sc[1].speech * .4, sfx: 'whoosh', gain: -13 }, { t: S1 + sc[1].speech * .45, sfx: 'pop', gain: -10 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .1, sfx: 'ticks', dur: sc[2].speech * .4, gain: -14 }, { t: S2 + sc[2].speech * .5, sfx: 'impact', gain: -8 },
  { t: S2 + sc[2].speech * .5, sfx: 'pop', gain: -12 }, { t: S2 + sc[2].speech * .62, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .05, sfx: 'pop', gain: -11 }, { t: S3 + .45, sfx: 'whoosh', gain: -13 }, { t: S3 + .7, sfx: 'pop', gain: -11 },
  { t: S3 + 1.2, sfx: 'pop', gain: -12 }, { t: S3 + 1.42, sfx: 'pop', gain: -12 }, { t: S3 + 1.64, sfx: 'pop', gain: -12 }, { t: S3 + 1.86, sfx: 'pop', gain: -12 },
  { t: S3 + 2.1, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .7, sfx: 'pop', gain: -10 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + .3, sfx: 'pop', gain: -9 }, { t: S4 + sc[4].speech * .55, sfx: 'pop', gain: -12 },
  { t: S5 - .15, sfx: 'whoosh', gain: -12 },
];

// Designed thumbnail (PARAMS.card): same look as the opening frame; all text inside the centre 1080x1350 (y 285-1635)
if (window.PARAMS && window.PARAMS.card) window.BUILD = () => M.film({ W, H, identity: 'explainer', finish: true, scenes: [
  { dur: 1, draw: (c) => {
      const w = mapWorld(0); M.pin(w, BR, '', { p: 1, scale: 1.3 });
      w.render(c, M.camera(M.moves.dive(BR, .8, { h0: 8000, h1: 1500, back0: 1, back1: 2100, ahead: 120 }), W, H));
      c.fillStyle = 'rgba(7,13,24,.45)'; c.fillRect(0, 0, W, H); dark(c, 280, 820, .85);
      M.text(c, 'THESE LIONS', W / 2, 340, { size: 150, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'ARE COPIES', W / 2, 510, { size: 150, weight: 800, align: 'center', color: GOLD });
      lion(c, W / 2 + 10, 1300, 175);
      stamp(c, 'COPY', W / 2 + 230, 960, 1, { size: 120, rot: -.12, color: RED });
      M.chip(c, 'CENTRE STREET BRIDGE', W / 2, 1440, { align: 'center', size: 60 });
      if (window.LOGO) c.drawImage(window.LOGO, 950, 1530, 90, 90);
  } }] });
