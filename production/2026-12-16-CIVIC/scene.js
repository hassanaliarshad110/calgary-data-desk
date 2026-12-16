/* 2026-12-16 CIVIC · "Calgary Transit fares change January 1" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real-map dive over the CTrain network, VERIFIED chip, document card with the City's words, timeline);
 * borrows Data Explainer counter slam (S1), bars (S2) and a timer-dial cutaway (S3), and a Storyteller-style dive at frame 0.
 * One motif: the ticket. Slams in on the hook (S0), carries the fare (S1), returns in the dial (S3), on the closer (S7).
 * Facts: claims C1-C10 of packages/2026-12-16-CIVIC-calgary-transit-fares-2027.md (fact audit APPROVED, round 3).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [2.6, 4.4, 4.8, 4.2, 2.3, 4.6, 7.4, 5.2];
const TEXT = [
  'Most bus and CTrain fares go up January first.',
  'A single adult fare rises from four dollars to four dollars and fifteen cents.',
  'The adult monthly pass goes from one hundred twenty-six dollars to one hundred thirty-one.',
  'One fare will also give you two hours to transfer, up from ninety minutes.',
  'Kids twelve and under still ride free.',
  'The City says fare increases help keep pace with the rising cost of running transit.',
  'Next, on March first, reserved park and ride parking goes from ninety-five dollars a month to one hundred thirty-nine, plus GST.',
  'Will two-hour transfers change how you ride? Yes or no? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 1.5;
const GAP = (window.PARAMS && window.PARAMS.gap) ? Number(window.PARAMS.gap) : 0.4;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: GAP, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', GREEN = '#3fbf7f', RED = '#e0545b', GREY = '#8a99ad', PAPER = '#f7f4ec', NAVY = '#0b1f3a', LRT = '#ff5a5f';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Source: City of Calgary · Dec 14, 2026';
const DT = [0, 300, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .06; c.strokeStyle = '#9cc3ea'; c.lineWidth = 2; for (let x = 0; x <= W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff', lrt: LRT };

// the ticket motif: gold transit ticket centred at (x,y), width w, rotation r; body(c, w, h) draws inside in local coords (origin top-left)
const ticket = (c, x, y, w, r, k, body) => { if (k <= 0) return; const h = w * .5; c.save(); c.translate(x, y); c.rotate(r); const z = M.lerp(1.7, 1, Math.min(1, k)); c.scale(z, z); c.globalAlpha = Math.min(1, k * 2);
  c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 40; c.shadowOffsetY = 14; M.rr(c, -w / 2, -h / 2, w, h, 26); c.fillStyle = GOLD; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = NAVY; c.beginPath(); c.arc(-w / 2, 0, h * .12, 0, 7); c.fill(); c.beginPath(); c.arc(w / 2, 0, h * .12, 0, 7); c.fill();
  c.setLineDash([12, 10]); c.strokeStyle = 'rgba(11,31,58,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2 - w * .26, -h / 2 + 18); c.lineTo(w / 2 - w * .26, h / 2 - 18); c.stroke(); c.setLineDash([]);
  c.translate(-w / 2, -h / 2); if (body) body(c, w, h); c.restore(); };
// simple bus and CTrain glyphs (side views)
const bus = (c, x, y, s, col = '#ffffff') => { c.save(); c.translate(x, y); c.fillStyle = col; M.rr(c, -s, -s * .55, s * 2, s * 1.0, s * .18); c.fill(); c.fillStyle = NAVY;
  for (let i = 0; i < 4; i++) c.fillRect(-s * .85 + i * s * .45, -s * .42, s * .34, s * .3); c.beginPath(); c.arc(-s * .55, s * .48, s * .2, 0, 7); c.arc(s * .55, s * .48, s * .2, 0, 7); c.fill(); c.restore(); };
const train = (c, x, y, s, col = LRT) => { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); c.moveTo(-s * 1.1, s * .4); c.lineTo(-s * 1.1, -s * .45); c.quadraticCurveTo(-s * 1.1, -s * .6, -s * .9, -s * .6); c.lineTo(s * .8, -s * .6); c.quadraticCurveTo(s * 1.15, -s * .5, s * 1.15, s * .4); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) c.fillRect(-s * .95 + i * s * .48, -s * .45, s * .34, s * .3); c.strokeStyle = '#e8edf3'; c.lineWidth = s * .08; c.beginPath(); c.moveTo(0, -s * .6); c.lineTo(-s * .25, -s * .95); c.lineTo(s * .25, -s * .95); c.stroke();
  c.fillStyle = '#cfd8e3'; c.fillRect(-s * 1.2, s * .48, s * 2.4, s * .1); c.restore(); };

const mapScene = (c, t, look, dist, lrtA = 1) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55, lrt: true, stations: dist < 9000 });
  const G = window.GEO; if (G && G.lrt) { const pulse = .5 + .5 * Math.sin(t * 6); G.lrt.forEach(l => { w.line(l, { wm: 260, color: LRT, order: 2, minPx: 10, alpha: .22 + .1 * pulse }); w.line(l, { wm: 90, color: '#ffb3b5', order: 3, minPx: 4, alpha: .95 * lrtA }); }); }
  const cam = M.camera({ pos: [look[0], look[1] - dist * .35, dist], look, fov: 50 }, W, H); w.render(c, cam);
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: map dive over the red CTrain network already moving at frame 0; hook punches in; the ticket slams in; date chip
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur + .4, 'outCubic');
      mapScene(c, t, DT, M.lerp(30000, 11000, u), 1);
      band(c, 110, 420, .7); band(c, 1020, 1240, .6);
      M.kinetic(c, 'MOST FARES UP JAN 1', t, CX, 200, { t0: -.12, size: 135, every: .08, maxW: 900, highlight: ['jan', '1'] });
      ticket(c, CX, 760, 560, -.08, pop(t, .55, .9), (c2, w, h) => {
        M.text(c2, 'CALGARY TRANSIT', 40, 44, { size: 44, weight: 900, color: NAVY, shadow: false });
        bus(c2, 120, 175, 52, NAVY); train(c2, 290, 180, 52, NAVY);
        M.text(c2, '2027', w - 92, h / 2 - 26, { size: 44, weight: 900, color: NAVY, shadow: false, align: 'center' }); });
      const k = pop(t, 1.0); if (k > 0) M.chip(c, 'Calgary Transit · Jan 1, 2027', CX, 1090, { align: 'center', size: 52, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 ADULT FARE: ticket with $4.00 struck, counter rolls to $4.15, +15¢, VERIFIED
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.chip(c, 'SINGLE ADULT FARE', CX, 300, { align: 'center', size: 56, bg: '#ffffff', color: NAVY, alpha: M.seg(t, 0, .3) });
      ticket(c, CX, 640, 860, -.03, M.seg(t, .05, .45, 'outCubic') + .001, (c2, w, h) => {
        const old = M.seg(t, .3, .6); M.text(c2, '$4.00', 300, 60, { size: 120, weight: 900, color: NAVY, shadow: false, align: 'center', alpha: old });
        const st = M.seg(t, .9, 1.2, 'outCubic'); if (st > 0) { c2.save(); c2.strokeStyle = RED; c2.lineWidth = 14; c2.lineCap = 'round'; c2.beginPath(); c2.moveTo(130, 135); c2.lineTo(130 + 340 * st, 125); c2.stroke(); c2.restore(); }
        M.text(c2, '2026', 300, 210, { size: 48, weight: 800, color: NAVY, shadow: false, align: 'center', alpha: old });
        M.text(c2, 'JAN 1', 715, 210, { size: 48, weight: 800, color: NAVY, shadow: false, align: 'center', alpha: M.seg(t, 1.3, 1.6) }); });
      const p = M.seg(t, 1.3, 2.3, 'linear'); if (p > 0) M.counter(c, 4.15, p, CX, 890, { from: 4.00, decimals: 2, prefix: '$', size: 190, weight: 900, color: GOLD, slam: true });
      const k = pop(t, 2.4); if (k > 0) M.chip(c, '+15¢', CX - 200, 1120, { align: 'center', size: 56, bg: GOLD, color: NAVY, alpha: Math.min(1, k) });
      M.evidence(c, 'fact', CX + 130, 1125, { align: 'center', size: 48, alpha: M.seg(t, 2.7, 3.0) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 MONTHLY PASS: bars from zero, $126 vs $131
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'ADULT MONTHLY PASS', t, CX, 250, { size: 110, every: .07, maxW: 940 });
      M.bars(c, { x: 170, y: 620, w: 720, h: 460, labels: ['2026', 'From Jan 1, 2027'], values: [126, 131], max: 140, p: M.seg(t, .5, 2.4, 'linear'), highlight: 1, colors: ['#5f7fa8', GOLD],
        fmt: { prefix: '$', decimals: 0 }, valueSize: 96, labelSize: 48, gap: .3 });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 TRANSFER: a two-hour dial; white sweep to 90 min, gold extension to 120; bus and CTrain joined by one fare
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'ONE FARE, MORE TIME', t, CX, 250, { size: 110, every: .07, maxW: 940 });
      const ox = CX + 40, oy = 790, R = 220, a0 = -Math.PI / 2;
      c.save(); c.lineCap = 'round'; c.lineWidth = 46; c.strokeStyle = 'rgba(156,195,234,.18)'; c.beginPath(); c.arc(ox, oy, R, 0, 7); c.stroke();
      for (let i = 0; i < 12; i++) { const a = a0 + i * Math.PI / 6; c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 5; c.beginPath(); c.moveTo(ox + Math.cos(a) * (R - 48), oy + Math.sin(a) * (R - 48)); c.lineTo(ox + Math.cos(a) * (R - 30), oy + Math.sin(a) * (R - 30)); c.stroke(); }
      const p1 = M.seg(t, .3, 1.4, 'inOutCubic'), p2 = M.seg(t, 1.7, 2.5, 'outCubic');
      c.lineWidth = 46; c.strokeStyle = '#ffffff'; if (p1 > 0) { c.beginPath(); c.arc(ox, oy, R, a0, a0 + p1 * 1.5 * Math.PI); c.stroke(); }
      if (p2 > 0) { c.strokeStyle = GOLD; c.beginPath(); c.arc(ox, oy, R, a0 + 1.5 * Math.PI, a0 + (1.5 + .5 * p2) * Math.PI); c.stroke(); }
      c.restore();
      if (p1 > .95) M.chip(c, '90 MIN', ox - R - 38, oy - 40, { align: 'right', size: 50, bg: '#ffffff', color: NAVY, alpha: p2 > .5 ? .55 : 1 });
      M.text(c, p2 > .9 ? '2 HOURS' : (p1 > 0 ? Math.round(90 * p1) + ' MIN' : ''), ox, oy - 62, { size: 92, weight: 900, align: 'center', color: p2 > .9 ? GOLD : '#ffffff' });
      M.text(c, '120 MIN', ox, oy + 45, { size: 56, weight: 800, align: 'center', color: '#ffffff', alpha: M.seg(t, 2.3, 2.6) });
      const ic = M.seg(t, .6, 1.0, 'outBack'); if (ic > 0) { c.save(); c.globalAlpha = Math.min(1, ic); bus(c, 230, 1110, 70); train(c, 800, 1115, 70);
        c.setLineDash([16, 14]); c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.moveTo(330, 1110); c.lineTo(700, 1110); c.stroke(); c.setLineDash([]); c.restore();
        ticket(c, CX - 15, 1110, 150, 0, Math.min(1, ic), null); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 KIDS RIDE FREE: stamp
  { dur: sc[4].sceneDur, trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.text(c, 'KIDS 12', CX, 380, { size: 150, weight: 900, align: 'center', alpha: M.seg(t, 0, .25) });
      M.text(c, '& UNDER', CX, 545, { size: 150, weight: 900, align: 'center', alpha: M.seg(t, .1, .35) });
      const st = M.seg(t, .45, .75, 'outBack'); if (st > 0) { c.save(); c.translate(CX, 900); c.rotate(-.1); const z = M.lerp(1.9, 1, Math.min(1, st)); c.scale(z, z); c.globalAlpha = Math.min(1, st * 2);
        c.strokeStyle = GREEN; c.lineWidth = 14; M.rr(c, -360, -95, 720, 190, 22); c.stroke(); M.text(c, 'RIDE FREE', 0, -72, { size: 130, weight: 900, align: 'center', color: GREEN, shadow: false }); c.restore(); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 THE CITY'S WORDS: document card + who pays for transit
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      const p = M.seg(t, .05, .6, 'outCubic'); c.save(); c.globalAlpha = Math.min(1, p * 1.4); c.translate(0, (1 - p) * 400);
      M.rr(c, 50, 270, 920, 570, 22); c.fillStyle = PAPER; c.fill();
      M.chip(c, 'CITY OF CALGARY', 90, 305, { size: 48, bg: NAVY, color: '#ffffff' });
      M.text(c, '“Fare increases help Calgary Transit keep pace with the rising costs of delivering transit service.”', 90, 420, { size: 72, weight: 800, color: NAVY, shadow: false, maxW: 840, lh: 1.04 });
      c.restore();
      M.text(c, 'Transit is paid for by:', 70, 870, { size: 52, weight: 800, color: '#cfd8e3', alpha: M.seg(t, 1.6, 1.9) });
      const rows = ['Fares', 'Other revenue, e.g. advertising & parking', 'Property taxes'];
      rows.forEach((r, i) => { const a = M.seg(t, 2.0 + i * .35, 2.35 + i * .35); if (a <= 0) return; c.save(); c.globalAlpha = a; c.beginPath(); const ry = [945, 1012, 1124][i]; c.arc(95, ry + 26, 14, 0, 7); c.fillStyle = GOLD; c.fill(); c.restore();
        M.text(c, r, 130, ry, { size: 48, weight: 700, color: '#ffffff', alpha: a, maxW: 820, lh: 1.05 }); });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S6 WHAT'S NEXT: vertical timeline Jan 1 / Mar 1, parking change, free spots
  { dur: sc[6].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 220, { size: 124, every: .07, maxW: 940 });
      const ln = M.seg(t, .1, 1.6, 'outCubic'); c.save(); c.strokeStyle = '#cfd8e3'; c.lineWidth = 6; c.beginPath(); c.moveTo(100, 440); c.lineTo(100, 440 + 200 * ln); c.stroke(); c.restore();
      const d1 = pop(t, .3); if (d1 > 0) { c.save(); c.globalAlpha = Math.min(1, d1); c.beginPath(); c.arc(100, 440, 22, 0, 7); c.fillStyle = '#ffffff'; c.fill(); c.restore();
        M.chip(c, 'JAN 1', 150, 400, { size: 52, bg: '#ffffff', color: NAVY, alpha: Math.min(1, d1) });
        M.text(c, 'Most new fares + 2-hour transfers', 150, 490, { size: 50, weight: 800, color: '#ffffff', maxW: 820, alpha: Math.min(1, d1) }); }
      const d2 = pop(t, 1.4); if (d2 > 0) { c.save(); c.globalAlpha = Math.min(1, d2); c.beginPath(); c.arc(100, 640, 28, 0, 7); c.fillStyle = GOLD; c.fill(); c.restore();
        M.chip(c, 'MAR 1, 2027', 150, 600, { size: 52, bg: GOLD, color: NAVY, alpha: Math.min(1, d2) });
        M.text(c, 'Reserved park and ride', 150, 690, { size: 56, weight: 800, color: '#ffffff', alpha: Math.min(1, d2) }); }
      const pr = M.seg(t, 2.2, 3.2, 'linear'); if (pr > 0) { M.text(c, '$95 →', 150, 765, { size: 96, weight: 900, color: '#cfd8e3', alpha: Math.min(1, pr * 3) });
        M.counter(c, 139, pr, 590, 755, { from: 95, prefix: '$', decimals: 0, size: 120, weight: 900, color: GOLD, slam: true });
        M.text(c, '/ month + GST', 150, 885, { size: 48, weight: 800, color: '#ffffff', alpha: M.seg(t, 3.1, 3.4) }); }
      const k3 = M.seg(t, 3.6, 3.95); if (k3 > 0) M.chip(c, '$95 stays for Jan and Feb', 150, 950, { size: 48, bg: '#ffffff', color: NAVY, alpha: k3 });
      const k4 = M.seg(t, 4.6, 4.95); if (k4 > 0) { c.save(); c.globalAlpha = k4; M.rr(c, 60, 1050, 72, 72, 14); c.fillStyle = GREEN; c.fill(); c.restore();
        M.text(c, 'P', 96, 1055, { size: 60, weight: 900, align: 'center', color: '#ffffff', shadow: false, alpha: k4 });
        M.text(c, 'Free spots: still free, subject to availability', 150, 1053, { size: 48, weight: 800, color: '#bfe8cf', maxW: 820, lh: 1.02, alpha: k4 }); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S7 CLOSER
  { dur: sc[7].sceneDur, draw: (c, t) => { navyCard(c); ticket(c, CX, 360, 360, -.06, 1, (c2, w, h) => { bus(c2, 90, 95, 36, NAVY); train(c2, 205, 97, 36, NAVY); });
      M.closer(c, 'Will two-hour transfers change how you ride? Yes or no?', M.seg(t, 0, sc[7].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[4].sceneStart + .2; c.save(); c.translate(0, 0); M.followPill(c, (t - mid) / 2, W, H); c.restore();
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.2, sfx: 'riser', dur: .5, gain: -18 }, { t: 0.62, sfx: 'stamp', gain: -12 }, { t: 1.0, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .9, sfx: 'stamp', gain: -13 }, { t: sc[1].sceneStart + 1.3, sfx: 'ticks', dur: 1.0, gain: -18 }, { t: sc[1].sceneStart + 2.4, sfx: 'pop', gain: -13 }, { t: sc[1].sceneStart + 2.7, sfx: 'click', gain: -14 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .9, sfx: 'pop', gain: -14 }, { t: sc[2].sceneStart + 1.3, sfx: 'pop', gain: -13 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .3, sfx: 'ticks', dur: 1.1, gain: -18 }, { t: sc[3].sceneStart + 1.7, sfx: 'riser', dur: .8, gain: -18 }, { t: sc[3].sceneStart + 2.5, sfx: 'pop', gain: -12 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + .45, sfx: 'stamp', gain: -11 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart + .1, sfx: 'shutter', gain: -14 }, { t: sc[5].sceneStart + 2.0, sfx: 'click', gain: -15 }, { t: sc[5].sceneStart + 2.35, sfx: 'click', gain: -15 }, { t: sc[5].sceneStart + 2.7, sfx: 'click', gain: -15 },
  { t: sc[6].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[6].sceneStart + .3, sfx: 'pop', gain: -14 }, { t: sc[6].sceneStart + 1.4, sfx: 'pop', gain: -13 }, { t: sc[6].sceneStart + 2.2, sfx: 'ticks', dur: 1.0, gain: -18 }, { t: sc[6].sceneStart + 3.6, sfx: 'click', gain: -14 }, { t: sc[6].sceneStart + 4.6, sfx: 'click', gain: -14 },
  { t: sc[7].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
