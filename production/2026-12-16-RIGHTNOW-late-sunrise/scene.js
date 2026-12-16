/* 2026-12-16 Calgary Right Now (kind 5, "the catch" fact about daylight): "The sun didn't rise in Calgary until nine thirty-four this morning."
 * Sunrise Wed Dec 16, 2026: 09:34 local (UTC-6) per ECCC citypage riseSet, USNO and timeanddate (C1).
 * Sunrise keeps getting later to about 9:40 around New Year's (USNO 09:40 Dec 28-Jan 1; timeanddate 9:39 Dec 26-Jan 4) (C2).
 * Earliest sunsets 5:29 PM already passed (USNO Dec 10-14; timeanddate Dec 8-16) (C3). Solstice Mon Dec 21 (USNO seasons; timeanddate) (C4), shortest day (timeanddate day length) (C5).
 * Charts plot USNO daily rise/set, Dec 1, 2026 - Jan 15, 2027, local time UTC-6 (C6).
 * Lead identity Data Explainer (counter slam, kinetic hook, line charts, stamp) + Storyteller skies/skyline. Full frame edge to edge, no boxed pictures (0d rule 7).
 * On-screen text limited to the round-2 APPROVED list in the package (round 3 trims: no tick labels, no clock readout, calendar shows only MON 21 DEC).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.3, 3.4, 1.4, 3.4, 2.9, 4.2];
const S = M.script([
  { text: "The sun didn't rise in Calgary until nine thirty-four this morning.", dur: DURS[0] },
  { text: "And sunrise keeps getting later, to about nine forty around New Year's.", dur: DURS[1] },
  { text: "But here's the catch.", dur: DURS[2] },
  { text: 'Our earliest sunsets, at five twenty-nine, have already come and gone.', dur: DURS[3] },
  { text: 'Monday is the solstice, the shortest day of the year.', dur: DURS[4] },
  { text: 'Dark mornings or dark evenings: which bothers you more? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes;
const GOLD = M.house.gold, NAVY = '#0a1628', ROSE = '#ffb36b', DUSK = '#ff8a4c', VIOLET = '#b58cff', ICE = '#9fdcff';
const SUNSRC = 'Sunrise/sunset: Environment Canada · U.S. Naval Observatory · timeanddate.com';
const USNO = 'Daily sunrise/sunset, Calgary: U.S. Naval Observatory (local time, UTC−6)';
const SOLSRC = 'Solstice: U.S. Naval Observatory · day length: timeanddate.com';
// USNO daily values in minutes after midnight, Dec 1, 2026 (index 0) to Jan 15, 2027 (index 45); index 15 = Dec 16, 31 = Jan 1 (C6)
const RISE = [558, 559, 560, 562, 563, 564, 565, 567, 568, 569, 570, 571, 572, 572, 573, 574, 575, 576, 576, 577, 577, 578, 578, 579, 579, 579, 579, 580, 580, 580, 580, 580, 579, 579, 579, 579, 578, 578, 578, 577, 577, 576, 575, 575, 574, 573];
const SET = [1053, 1052, 1052, 1051, 1051, 1050, 1050, 1050, 1050, 1049, 1049, 1049, 1049, 1049, 1050, 1050, 1050, 1050, 1051, 1051, 1052, 1052, 1053, 1053, 1054, 1055, 1056, 1056, 1057, 1058, 1059, 1060, 1061, 1062, 1064, 1065, 1066, 1067, 1069, 1070, 1071, 1073, 1074, 1076, 1077, 1079];
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };

// ---------- full-frame sky + skyline silhouette ----------
const SKY = { dawn: ['#0b1a33', '#46427a', '#f29a6c'], day: ['#2c5f9e', '#7fa6d6', '#ffd9a0'], dusk: ['#1a1240', '#5b3a7a', '#ff8a4c'], night: ['#050b18', '#0f1d38', '#26385a'] };
function sky(c, t, a, b = a, k = 0, sun = null) {
  const A = SKY[a], B = SKY[b], g = c.createLinearGradient(0, 0, 0, H);
  [0, .55, 1].forEach((s, i) => g.addColorStop(s, 'rgb(' + M.blend(A[i], B[i], k) + ')')); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // stars fade where the sky is dark
  const rnd = M.rng(11), sa = (a === 'dawn' || a === 'night' || a === 'dusk') ? (1 - k * (b === 'day' ? 1 : 0)) : 0;
  if (sa > 0) { c.save(); for (let i = 0; i < 90; i++) { const x = rnd() * W, y = rnd() * 900, r = 1 + rnd() * 2.2; c.globalAlpha = sa * (.25 + .5 * rnd()) * (.7 + .3 * Math.sin(t * 3 + i)); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore(); }
  if (sun) { // sun disc + glow, partly below the skyline horizon (y 1480)
    const { x, y, r = 95, col = '#ffe2a8', glow = 1 } = sun, rg = c.createRadialGradient(x, y, r * .6, x, y, r * 7.5);
    rg.addColorStop(0, `rgba(255,214,140,${.85 * glow})`); rg.addColorStop(.35, `rgba(255,160,90,${.35 * glow})`); rg.addColorStop(1, 'rgba(255,140,80,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, 1490); c.clip(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
  }
  skyline(c, .92);
}
function skyline(c, a = .9) {
  c.fillStyle = `rgba(8,12,24,${a})`; c.beginPath(); c.moveTo(0, H);
  const sk = [[0, 1560], [90, 1540], [150, 1470], [210, 1470], [222, 1420], [280, 1420], [292, 1500], [360, 1495], [380, 1330], [410, 1300], [440, 1330], [452, 1480], [520, 1470], [536, 1380], [600, 1380], [612, 1460], [690, 1450], [700, 1160], [712, 1150], [724, 1160], [732, 1450], [800, 1455], [816, 1350], [880, 1350], [894, 1470], [960, 1470], [980, 1520], [W, 1540]];
  sk.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, H); c.closePath(); c.fill();
  // tower pod (stylised, not a landmark claim)
  c.beginPath(); c.ellipse(712, 1175, 26, 14, 0, 0, 7); c.fill();
  // lit windows
  const rnd = M.rng(4); c.fillStyle = 'rgba(255,214,140,.55)'; for (let i = 0; i < 70; i++) { const x = 160 + rnd() * 760, y = 1500 + rnd() * 330; c.fillRect(x, y, 8, 12); }
}
const fmt = (m, pm) => { let h = Math.floor(m / 60), mm = m % 60; if (pm) h -= 12; return h + ':' + String(mm).padStart(2, '0'); };

// ---------- line chart of daily times (USNO), drawn left to right over the sky ----------
function chart(c, t, p, o) {
  const { data, lo, hi, ticks, col, pm } = o, x0 = 120, x1 = 930, y0 = 560, y1 = 1180, N = data.length - 1;
  const X = i => x0 + i / N * (x1 - x0), Y = v => y1 - (v - lo) / (hi - lo) * (y1 - y0);
  c.save();
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 2; ticks.forEach(v => { c.beginPath(); c.moveTo(x0, Y(v)); c.lineTo(x1, Y(v)); c.stroke(); });
  [[0, 'DEC 1'], [31, 'JAN 1'], [N, 'JAN 15']].forEach(([i, l]) => { M.text(c, l, X(i), y1 + 40, { size: 36, weight: 800, align: i === N ? 'right' : i ? 'center' : 'left', color: '#dfe7f3' }); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(X(i) - 1.5, y1, 3, 18); });
  const f = Math.max(0, Math.min(1, p)) * N; c.lineWidth = 11; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = col; c.beginPath();
  for (let i = 0; i <= Math.ceil(f) && i <= N; i++) { const u = i <= f ? 1 : f - (i - 1), xx = i ? M.lerp(X(i - 1), X(i), u) : X(0), yy = i ? M.lerp(Y(data[i - 1]), Y(data[i]), u) : Y(data[0]); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
  c.stroke(); c.restore();
  return { X, Y, f };
}
function dot(c, x, y, col, r = 20) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r + 6, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

// ---------- clock face ----------
function clock(c, t, min) {
  const cx = CX, cy = 860, R = 330; c.save();
  c.fillStyle = 'rgba(255,248,236,.96)'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  c.lineWidth = 16; c.strokeStyle = '#0b1f3a'; c.stroke();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, l = i % 5 ? 18 : 44; c.strokeStyle = i % 5 ? '#55657a' : '#0b1f3a'; c.lineWidth = i % 5 ? 4 : 10;
    c.beginPath(); c.moveTo(cx + Math.sin(a) * (R - 30), cy - Math.cos(a) * (R - 30)); c.lineTo(cx + Math.sin(a) * (R - 30 - l), cy - Math.cos(a) * (R - 30 - l)); c.stroke(); }
  // the arc swept from :34 to now
  c.fillStyle = 'rgba(247,147,30,.32)'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R - 60, (34 / 60) * Math.PI * 2 - Math.PI / 2, (min / 60) * Math.PI * 2 - Math.PI / 2); c.closePath(); c.fill();
  const ha = ((9 + min / 60) / 12) * Math.PI * 2, ma = (min / 60) * Math.PI * 2; c.lineCap = 'round';
  c.strokeStyle = '#0b1f3a'; c.lineWidth = 22; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ha) * 170, cy - Math.cos(ha) * 170); c.stroke();
  c.strokeStyle = '#e8590c'; c.lineWidth = 14; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(ma) * 255, cy - Math.cos(ma) * 255); c.stroke();
  c.fillStyle = '#0b1f3a'; c.beginPath(); c.arc(cx, cy, 22, 0, 7); c.fill(); c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): pre-dawn sky, sun rim breaking the skyline, 9:34 AM slams, hook words punch (C1, C7)
  { dur: sc[0].sceneDur * .55, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur * .55, rise = THUMB ? .55 : M.seg(t, 0, d, 'outSine');
      sky(c, t, 'dawn', 'dawn', 0, { x: 120, y: M.lerp(1560, 1370, rise), r: 115, glow: 1.25 });
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.15, 1, k);
      c.save(); c.translate(CX, 900); c.scale(s, s); M.text(c, '9:34', 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 12, strokeColor: '#7a3b00' }); c.restore();
      M.text(c, 'AM', CX + 330, 830, { size: 80, weight: 900, align: 'left', color: GOLD, alpha: THUMB ? 1 : M.seg(t, .1, .3), stroke: 6, strokeColor: '#06101f' });
      M.kinetic(c, 'Your sunrise today', THUMB ? 9 : t, CX, 330, { t0: -.12, size: 128, maxW: 900, every: .09, highlight: ['sunrise'], accent: GOLD });
      chipIn(c, 'WED DEC 16 · CALGARY', t, .45, 1110, { size: 54, bg: NAVY, color: '#fff' });
      if (!THUMB && t > .6) M.source(c, SUNSRC, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S1 the sun clears the skyline; sunrise chip (C1)
  { dur: sc[0].sceneDur * .45, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur * .45, p = M.seg(t, 0, d, 'outCubic');
      sky(c, t, 'dawn', 'day', .25 + .35 * p, { x: M.lerp(330, 380, p), y: M.lerp(1400, 1250, p), r: 105 });
      M.text(c, '9:34 AM', CX, 560, { size: 190, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: '#7a3b00' });
      chipIn(c, 'WED DEC 16 · CALGARY', t, .05, 720, { size: 52, bg: NAVY, color: '#fff' });
      M.source(c, SUNSRC, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S2 the clock: minute hand sweeps 9:34 -> 9:40 (C2)
  { dur: sc[1].sceneDur * .42, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .42, p = M.seg(t, .1, d * .85, 'inOutCubic'), min = 34 + 6 * p;
      sky(c, t, 'dawn', 'dawn', 0); c.fillStyle = 'rgba(8,14,28,.35)'; c.fillRect(0, 0, W, H);
      clock(c, t, min);
      chipIn(c, 'SUNRISE KEEPS GETTING LATER', t, .05, 360, { size: 56, bg: ROSE, color: '#0b1f3a' });
      M.source(c, USNO, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S3 sunrise chart Dec 1 -> Jan 15, today dot, peak "about 9:40 around New Year's" (C2, C6)
  { dur: sc[1].sceneDur * .58, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .58; sky(c, t, 'dawn', 'dawn', 0); c.fillStyle = 'rgba(6,12,26,.55)'; c.fillRect(0, 0, W, H);
      const p = M.seg(t, .05, d * .7, 'inOutSine'), g = chart(c, t, p, { data: RISE, lo: 555, hi: 583, ticks: [560, 570, 580], col: ROSE });
      if (g.f >= 15) dot(c, g.X(15), g.Y(RISE[15]), GOLD, 16), M.text(c, 'TODAY 9:34', g.X(15), g.Y(RISE[15]) + 40, { size: 40, weight: 900, align: 'center', color: '#fff', stroke: 5, strokeColor: '#06101f' });
      const k = M.seg(t, d * .62, d * .62 + .3, 'outBack');
      if (k > 0) { dot(c, g.X(29), g.Y(580), DUSK, 18); M.chip(c, "ABOUT 9:40 AM · AROUND NEW YEAR'S", CX, 470, { align: 'center', size: 50, bg: '#fff', color: '#0b1f3a', alpha: Math.min(1, k) }); }
      chipIn(c, 'SUNRISE IN CALGARY', t, .02, 340, { size: 60, bg: ROSE, color: '#0b1f3a' });
      M.source(c, USNO, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S4 THE CATCH: dawn flips to dusk, kinetic line (no figure)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[2].sceneDur, k = M.seg(t, 0, d * .8, 'inOutCubic'); sky(c, t, 'dawn', 'dusk', k, { x: M.lerp(300, 800, k), y: 1420, r: 95, glow: .8 });
      M.kinetic(c, "But here's the catch", t, CX, 760, { t0: -.05, size: 140, maxW: 920, every: .08, highlight: ['catch'], accent: DUSK });
  } },
  // S5 sunset chart: floor at 5:29, stamp ALREADY PASSED (C3, C6)
  { dur: sc[3].sceneDur * .6, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[3].sceneDur * .6; sky(c, t, 'dusk', 'dusk', 0); c.fillStyle = 'rgba(10,6,28,.55)'; c.fillRect(0, 0, W, H);
      const p = M.seg(t, .05, d * .6, 'inOutSine'), g = chart(c, t, p, { data: SET, lo: 1045, hi: 1082, ticks: [1050, 1065, 1080], col: DUSK, pm: true });
      if (g.f >= 13) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(g.X(9) - 30, g.Y(1049) + 30); c.lineTo(g.X(13) + 30, g.Y(1049) + 30); c.stroke(); c.restore();
        M.text(c, 'EARLIEST 5:29 PM', g.X(11), g.Y(1049) + 50, { size: 44, weight: 900, align: 'center', color: GOLD, stroke: 5, strokeColor: '#06101f' }); }
      const k = M.seg(t, d * .66, d * .66 + .25, 'outBack');
      if (k > 0) { c.save(); c.translate(CX, 470); c.rotate(-.06); c.scale(M.lerp(1.6, 1, Math.min(1, k)), M.lerp(1.6, 1, Math.min(1, k))); c.globalAlpha = Math.min(1, k * 2);
        M.chip(c, 'ALREADY PASSED ✓', 0, 0, { align: 'center', size: 64, bg: '#2fbf71', color: '#04140b' }); c.restore(); }
      chipIn(c, 'SUNSET IN CALGARY', t, .02, 340, { size: 60, bg: DUSK, color: '#120a24' });
      M.source(c, USNO, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S6 dusk skyline, sun low, arrow up: sunsets now getting later (C3)
  { dur: sc[3].sceneDur * .4, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[3].sceneDur * .4, p = M.seg(t, 0, d, 'outCubic'); sky(c, t, 'dusk', 'dusk', 0, { x: 780, y: M.lerp(1400, 1360, p), r: 100 });
      const a = M.seg(t, .1, .4, 'outBack'); M.text(c, '↑', CX, M.lerp(980, 900, p), { size: 300, weight: 900, align: 'center', color: '#fff', alpha: Math.min(1, a), stroke: 8, strokeColor: '#120a24' });
      M.text(c, 'SUNSETS NOW', CX, 470, { size: 120, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, 0, .25), stroke: 8, strokeColor: '#120a24' });
      M.text(c, 'GETTING LATER', CX, 600, { size: 120, weight: 900, align: 'center', color: DUSK, alpha: M.seg(t, .1, .35), stroke: 8, strokeColor: '#120a24' });
      M.source(c, SUNSRC, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S7 calendar page flips to MON DEC 21 / WINTER SOLSTICE (C4)
  { dur: sc[4].sceneDur * .5, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[4].sceneDur * .5; sky(c, t, 'day', 'day', 0, { x: 860, y: 1380, r: 90, glow: .7 });
      const f = THUMB ? 1 : M.seg(t, .05, .5, 'outCubic'), cy = 860, cw = 640, ch = 620; // calendar page, full colour, sits on the sky
      c.save(); c.translate(CX, cy); c.scale(1, Math.max(.02, Math.abs(Math.cos((1 - f) * Math.PI / 2 * 2) )));
      c.fillStyle = '#fff'; c.fillRect(-cw / 2, -ch / 2, cw, ch); c.fillStyle = '#d9480f'; c.fillRect(-cw / 2, -ch / 2, cw, 150);
      if (f > .5) M.text(c, 'MON', 0, -ch / 2 + 32, { size: 70, weight: 900, align: 'center', color: '#fff' });
      if (f > .5) M.text(c, '21', 0, -40, { size: 300, weight: 900, align: 'center', base: 'middle', color: '#0b1f3a' });
      if (f > .5) M.text(c, 'DEC', 0, 170, { size: 64, weight: 900, align: 'center', color: '#0b1f3a' }); c.restore();
      chipIn(c, 'WINTER SOLSTICE', t, .45, 400, { size: 72, bg: NAVY, color: '#fff' });
      M.source(c, SOLSRC, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S8 low winter sun arc: SHORTEST DAY OF THE YEAR (C5)
  { dur: sc[4].sceneDur * .5, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[4].sceneDur * .5, p = M.seg(t, 0, d, 'inOutSine'), ax = u => M.lerp(130, 930, u), ay = u => 1420 - Math.sin(u * Math.PI) * 420;
      sky(c, t, 'day', 'dusk', p * .5); c.save(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 6; c.setLineDash([14, 12]); c.beginPath();
      for (let i = 0; i <= 40; i++) { const u = i / 40; i ? c.lineTo(ax(u), ay(u)) : c.moveTo(ax(u), ay(u)); } c.stroke(); c.restore();
      const u = M.lerp(.12, .88, p), sx = ax(u), sy = ay(u), rg = c.createRadialGradient(sx, sy, 30, sx, sy, 260); rg.addColorStop(0, 'rgba(255,220,150,.9)'); rg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H);
      c.fillStyle = '#ffe2a8'; c.beginPath(); c.arc(sx, sy, 60, 0, 7); c.fill(); skyline(c, .92);
      M.text(c, 'SHORTEST DAY', CX, 420, { size: 124, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, 0, .25), stroke: 8, strokeColor: '#0b1f3a' });
      M.text(c, 'OF THE YEAR', CX, 560, { size: 110, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .1, .35), stroke: 8, strokeColor: '#0b1f3a' });
      chipIn(c, 'MON DEC 21', t, .2, 720, { size: 56, bg: '#fff', color: '#0b1f3a' });
      M.source(c, SOLSRC, 40, 1600, { size: 20, maxW: 1000 });
  } },
  // S9 QUESTION: split sky, dark morning left / dark evening right; no end card, hold ~1.5 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      c.save(); c.beginPath(); c.rect(0, 0, W / 2, H); c.clip(); sky(c, t, 'night', 'dawn', .35); c.restore();
      c.save(); c.beginPath(); c.rect(W / 2, 0, W / 2, H); c.clip(); sky(c, t, 'dusk', 'night', .45); c.restore();
      c.fillStyle = 'rgba(8,12,26,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Dark mornings or dark evenings: which bothers you more?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['mornings', 'evenings'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 9) M.header(c, window.LOGO, W, H);
  if (info.index < 9) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts, tot = window.FILM.total;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .1, sfx: 'ping', gain: -10 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .1, sfx: 'ticks', dur: 1.2, gain: -14 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .1, sfx: 'ticks', dur: 1.3, gain: -16 }, { t: st[3] + (st[4] - st[3]) * .62, sfx: 'ping', gain: -9 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -9 }, { t: st[4] + .25, sfx: 'thud', gain: -7 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .1, sfx: 'ticks', dur: 1.1, gain: -16 }, { t: st[5] + (st[6] - st[5]) * .66, sfx: 'impact', gain: -7 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .15, sfx: 'pop', gain: -10 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .3, sfx: 'thud', gain: -8 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -10 }, { t: st[8] + .2, sfx: 'pop', gain: -10 },
  { t: st[9] - .1, sfx: 'whoosh', gain: -12 },
 ].filter(q => q.t < tot); })();
