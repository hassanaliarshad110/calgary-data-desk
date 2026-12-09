/* 2026-12-09 CIVIC · "Calgary's budget has a Thursday-night deadline" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real-map dive and pin on City Hall, date/evidence chips, amendment board, fork + quote card);
 * borrows a Storyteller drone dive at frame 0 and Data Explainer counter slams (S2, S4). One gold clock motif = the deadline.
 * Facts: claims C1-C7 of packages/2026-12-09-CIVIC-calgary-budget-deadline-thursday.md (fact audit APPROVED, round 3).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [4.6, 6.2, 7.4, 5.4, 6.4, 5.0, 4.4];
const TEXT = [
  "Calgary's budget, and your property tax, now has a deadline: Thursday night.",
  "The City's finance chief told council the four-year budget must be approved by one minute to midnight on Thursday.",
  'That keeps new transit and recreation rates on track for January. Miss it, and more than two million dollars in revenue is at risk.',
  'By Monday night, council had voted on more than thirty amendments, with dozens still to go.',
  'The proposed tax increase for next year had been trimmed from fifteen per cent to fourteen point nine three per cent.',
  'If time runs out, the mayor says council may have to vote on the budget as it stands.',
  'This tax increase: fair, or too much? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.7;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', TEAL = '#2bb3a3', PAPER = '#f7f4ec';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: CBC News; Calgary Herald; Global News (Dec 7-8, 2026)';
const CH = M.geo.lm('Calgary Municipal Building') || [1100, -1000, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };

// gold deadline clock: minute hand sweeps toward :59, hour hand just short of 12
const clock = (c, x, y, r, mins, alpha = 1) => {
  c.save(); c.globalAlpha *= alpha; c.translate(x, y);
  c.fillStyle = 'rgba(6,16,31,.88)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.lineWidth = r * .09; c.strokeStyle = GOLD; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = i % 3 ? r * .03 : r * .06; c.strokeStyle = '#ffffff';
    c.beginPath(); c.moveTo(Math.sin(a) * r * .78, -Math.cos(a) * r * .78); c.lineTo(Math.sin(a) * r * .9, -Math.cos(a) * r * .9); c.stroke(); }
  const ha = (11 + mins / 60) / 12 * Math.PI * 2, ma = mins / 60 * Math.PI * 2;
  c.lineCap = 'round'; c.strokeStyle = '#ffffff'; c.lineWidth = r * .08; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * r * .74, -Math.cos(ma) * r * .74); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, r * .07, 0, 7); c.fill();
  c.restore();
};

const mapScene = (c, t, look, dist, pins) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  pins.forEach(p => { const ph = (t * 1.3) % 1;
    w.at(p.at, (ctx, sp) => { ctx.save(); ctx.globalAlpha = 1 - ph; ctx.strokeStyle = p.col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sp.x, sp.y, 20 + 70 * ph, 0, 7); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 22, 0, 7); ctx.fill(); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(sp.x, sp.y, 12, 0, 7); ctx.fill(); ctx.restore(); }); });
  const cam = M.camera({ pos: [look[0], look[1] - dist * .35, dist], look, fov: 50 }, W, H); w.render(c, cam);
  return { w, cam };
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: real-map dive onto City Hall already moving at frame 0; clock sweeping toward 11:59; hook words at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      mapScene(c, t, CH, M.lerp(26000, 2600, u), [{ at: CH, col: GOLD }]);
      band(c, 150, 760, .84);
      M.kinetic(c, 'DEADLINE: THURSDAY NIGHT', t, CX, 200, { t0: -.12, size: 132, every: .08, maxW: 900, highlight: ['thursday', 'night'] });
      clock(c, CX, 910, 150 * M.lerp(1.25, 1, M.seg(t, 0, .6, 'outBack')), M.lerp(40, 59, M.seg(t, 0, sc[0].sceneDur, 'inOutCubic')));
      const k = pop(t, .9); if (k > 0) M.chip(c, '2027–2030 City budget', CX, 1095, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 WHO / WHEN: pin on City Hall; date + VERIFIED + attribution
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[1].sceneDur, 'outCubic');
      const { cam } = mapScene(c, t, CH, M.lerp(3000, 1700, u), [{ at: CH, col: GOLD }]);
      const sp = cam.project([CH[0], CH[1], 0]);
      if (sp) M.text(c, 'CITY HALL', sp.x, sp.y + 46, { size: 64, weight: 900, align: 'center', color: '#ffffff', alpha: M.seg(t, .5, .9) });
      band(c, 200, 840, .78);
      M.kinetic(c, 'THE DEADLINE', t, CX, 250, { size: 120, every: .07, maxW: 900 });
      const k = pop(t, .9); if (k > 0) M.chip(c, 'Thu Dec 10 · 11:59 p.m.', CX, 440, { align: 'center', size: 64, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      M.evidence(c, 'fact', CX, 590, { align: 'center', size: 48, alpha: M.seg(t, 1.4, 1.7) });
      const k2 = pop(t, 2.0); if (k2 > 0) M.chip(c, 'CFO Les Tochor to council, Mon Dec 7', CX, 700, { align: 'center', size: 48, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k2) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S2 WHY IT MATTERS: January calendar card + counter slam to $2M+
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'WHY IT MATTERS', t, CX, 260, { size: 104, every: .07, maxW: 1000 });
      const p = M.seg(t, .3, .9, 'outCubic'); if (p > 0) { c.save(); c.globalAlpha = p; c.translate((1 - p) * -300, 0);
        M.rr(c, 120, 420, 780, 340, 28); c.fillStyle = PAPER; c.fill(); M.rr(c, 120, 420, 780, 110, 28); c.fillStyle = '#c8363d'; c.fill(); c.fillRect(120, 490, 780, 40);
        M.text(c, 'JANUARY', CX - 30, 438, { size: 72, weight: 900, align: 'center', color: '#ffffff', shadow: false });
        M.text(c, 'New transit +', CX - 30, 565, { size: 72, weight: 800, align: 'center', color: '#0b1f3a', shadow: false });
        M.text(c, 'recreation rates', CX - 30, 650, { size: 72, weight: 800, align: 'center', color: '#0b1f3a', shadow: false }); c.restore(); }
      const t0 = Math.max(2.6, sc[2].sceneDur * .45);
      const ks = M.seg(t, t0, t0 + .45, 'outBack'); if (ks > 0) { c.save(); c.translate(CX, 890); const s2 = M.lerp(1.7, 1, Math.min(1, ks)); c.scale(s2, s2);
        M.text(c, '$2M+', 0, -100, { size: 200, weight: 900, align: 'center', color: GOLD, alpha: Math.min(1, ks * 2) }); c.restore(); }
      M.text(c, '2027 revenue at risk if missed', CX, 1020, { size: 60, weight: 800, align: 'center', color: '#ffffff', maxW: 860, alpha: M.seg(t, t0 + .7, t0 + 1.1) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 WHERE COUNCIL IS: amendment board, 30+ ticked, many still open (fades off the edge = "dozens to go", not a total)
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE AMENDMENTS', t, CX, 230, { size: 110, every: .07, maxW: 940 });
      const cols = 9, dx = 96, dy = 84, x0 = CX - (cols - 1) * dx / 2, y0 = 520;
      for (let i = 0; i < 63; i++) { const r = Math.floor(i / cols), x = x0 + (i % cols) * dx, y = y0 + r * dy, done = i < 31;
        const a = done ? M.seg(t, .3 + i * .05, .45 + i * .05) : M.seg(t, 2.0 + (i - 31) * .012, 2.3 + (i - 31) * .012);
        if (a <= 0) continue; const fade = r >= 6 ? .3 : r >= 5 ? .6 : 1;
        c.save(); c.globalAlpha = a * fade; M.rr(c, x - 36, y - 36, 72, 72, 12);
        if (done) { c.fillStyle = TEAL; c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 16, y + 2); c.lineTo(x - 4, y + 14); c.lineTo(x + 18, y - 14); c.stroke(); }
        else { c.lineWidth = 4; c.strokeStyle = '#9fb0c8'; c.stroke(); }
        c.restore(); }
            M.text(c, '30+ decided', 110, 1075, { size: 72, weight: 900, color: TEAL, alpha: M.seg(t, 1.6, 2.0) });
      M.text(c, 'dozens to go', 970, 1075, { size: 72, weight: 900, color: '#cfd8e3', align: 'right', alpha: M.seg(t, 2.6, 3.0) });
      const k = pop(t, 3.0); if (k > 0) M.chip(c, 'As of Mon Dec 7', CX, 370, { align: 'center', size: 48, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 THE TAX NUMBER: 15% lands, is struck, 14.93% slams in
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE TAX NUMBER', t, CX, 250, { size: 110, every: .07, maxW: 940 });
      const a1 = M.seg(t, .3, .7, 'outBack');
      if (a1 > 0) { M.text(c, '15%', CX, 420, { size: 190, weight: 900, align: 'center', color: '#cfd8e3', alpha: Math.min(1, a1) });
        const s = M.seg(t, 2.4, 2.8, 'outCubic'); if (s > 0) { c.save(); c.strokeStyle = '#e0545b'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX - 200, 520); c.lineTo(CX - 200 + 400 * s, 510); c.stroke(); c.restore(); } }
      M.text(c, 'first proposed', CX, 640, { size: 52, weight: 700, align: 'center', color: '#9fb0c8', alpha: M.seg(t, .8, 1.1) });
      const a2 = M.seg(t, 3.0, 3.4, 'outBack');
      if (a2 > 0) { c.save(); c.translate(CX, 840); const s2 = M.lerp(1.5, 1, Math.min(1, a2)); c.scale(s2, s2); M.text(c, '14.93%', 0, -100, { size: 210, weight: 900, align: 'center', color: GOLD, alpha: Math.min(1, a2 * 2) }); c.restore(); }
      M.text(c, 'Proposed 2027 property tax increase', CX, 985, { size: 54, weight: 800, align: 'center', color: '#ffffff', maxW: 880, alpha: M.seg(t, 3.4, 3.8) });
      const k = pop(t, 3.8); if (k > 0) M.chip(c, 'As of Mon Dec 7', CX, 1122, { align: 'center', size: 48, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 WHAT HAPPENS NEXT: fork from the clock + mayor's quote card
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 230, { size: 120, every: .07, maxW: 960 });
      clock(c, CX, 420, 56, M.lerp(55, 59, M.seg(t, 0, sc[5].sceneDur, 'linear')));
      const f = M.seg(t, .3, 1.0, 'outCubic');
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 10; c.lineCap = 'round';
      [[-1, 270], [1, 770]].forEach(([s, ex]) => { c.beginPath(); c.moveTo(CX, 480); c.lineTo(M.lerp(CX, ex, f), M.lerp(480, 530, f)); c.stroke(); }); c.restore();
      M.text(c, 'Finish the amendments', 270, 540, { size: 48, weight: 800, align: 'center', color: '#cfd8e3', maxW: 400, alpha: M.seg(t, .8, 1.1) });
      M.text(c, 'Vote on the budget as it stands', 790, 540, { size: 48, weight: 800, align: 'center', color: GOLD, maxW: 430, alpha: M.seg(t, 1.0, 1.3) });
      const p = M.seg(t, 1.3, 1.9, 'outCubic'); if (p > 0) { c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * 80);
        M.rr(c, 50, 680, 920, 520, 22); c.fillStyle = PAPER; c.fill();
        M.text(c, '“…it’s quite possible that we have to go with what we have at that point in time.”', 80, 705, { size: 72, weight: 800, color: '#0b1f3a', shadow: false, maxW: 870, lh: 1.06 });
        M.text(c, '— Mayor Jeromy Farkas, Mon Dec 7', 80, 1140, { size: 40, weight: 700, color: '#5b6573', shadow: false }); c.restore(); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S6 CLOSER
  { dur: sc[6].sceneDur, draw: (c, t) => { navyCard(c); M.closer(c, 'This tax increase: fair, or too much?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['fair,', 'fair', 'much?', 'much'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .3; c.save(); c.translate(0, 125); M.followPill(c, (t - mid) / 2, W, H); c.restore(); // pill sits under the S3 title, gone before the 'As of' chip pops (S3 +3.0 s)
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.2, sfx: 'pop', gain: -15 }, { t: 0.5, sfx: 'pop', gain: -15 }, { t: 0.0, sfx: 'ticks', dur: sc[0].sceneDur, gain: -19 }, { t: 0.9, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .5, sfx: 'ping', gain: -13 }, { t: sc[1].sceneStart + .9, sfx: 'pop', gain: -13 }, { t: sc[1].sceneStart + 1.4, sfx: 'stamp', gain: -14 }, { t: sc[1].sceneStart + 2.0, sfx: 'pop', gain: -13 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .3, sfx: 'shutter', gain: -14 }, { t: sc[2].sceneStart + Math.max(2.6, sc[2].sceneDur * .45), sfx: 'stamp', gain: -12 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .3, sfx: 'ticks', dur: 1.6, gain: -18 }, { t: sc[3].sceneStart + 1.6, sfx: 'pop', gain: -13 }, { t: sc[3].sceneStart + 3.0, sfx: 'pop', gain: -13 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + .3, sfx: 'pop', gain: -12 }, { t: sc[4].sceneStart + 2.4, sfx: 'click', gain: -13 }, { t: sc[4].sceneStart + 3.0, sfx: 'stamp', gain: -12 }, { t: sc[4].sceneStart + 3.8, sfx: 'pop', gain: -13 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart, sfx: 'ticks', dur: 1.2, gain: -18 }, { t: sc[5].sceneStart + 1.3, sfx: 'shutter', gain: -14 },
  { t: sc[6].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
