/* 2026-12-11 CIVIC · "Calgary's budget passed by a single vote" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real-map dive and pin on City Hall, date/evidence chips, split quote cards);
 * borrows a Storyteller drone dive at frame 0 and Data Explainer counter slams and bars (S2-S4).
 * One motif: the 15-seat vote board (8 gold FOR, 7 grey AGAINST) at frame 0, as a badge in S1, and as the FOR/AGAINST split in S5.
 * Facts: claims C1-C10 of packages/2026-12-11-CIVIC-calgary-budget-passes-one-vote.md (fact audit APPROVED, round 1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [2.9, 4.4, 7.6, 5.0, 3.9, 8.4, 4.2];
const TEXT = [
  "Calgary's new budget passed by a single vote.",
  'Late Thursday night, council voted eight to seven for the four-year plan.',
  "The city's share of property tax rises twelve point eight six per cent next year, down from the fifteen per cent first proposed.",
  'With the provincial portion, the overall bill is set to rise five point five per cent.',
  'Smaller city increases follow in each of the next three years.',
  "The mayor called it the most scrutinized budget in council's history. Councillor Mike Jamieson said Calgarians can't afford this kind of increase.",
  'This tax increase: fair, or too much? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.7;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', TEAL = '#2bb3a3', GREY = '#8a99ad', PAPER = '#f7f4ec';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: CBC News; Calgary Herald (Dec 11, 2026)';
const CH = M.geo.lm('Calgary Municipal Building') || [1100, -1000, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .06; c.strokeStyle = '#9cc3ea'; c.lineWidth = 2; for (let x = 0; x <= W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };

// the 15-seat vote board: 8 gold FOR, 7 grey AGAINST, in a 5x3 grid; seats pop in from t0
const seats = (c, t, x, y, r, t0 = 0, scale = 1) => {
  const gap = r * 2.7;
  for (let i = 0; i < 15; i++) { const col = i % 5, row = Math.floor(i / 5), forV = i < 8;
    const k = M.seg(t, t0 + i * .05, t0 + i * .05 + .3, 'outBack'); if (k <= 0) continue;
    const px = x + (col - 2) * gap * scale, py = y + (row - 1) * gap * scale;
    c.save(); c.globalAlpha = Math.min(1, k); c.translate(px, py); c.scale(k * scale, k * scale);
    c.fillStyle = forV ? GOLD : '#3a4a60'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.lineWidth = r * .14; c.strokeStyle = forV ? '#ffffff' : GREY; c.stroke(); c.restore(); }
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

// vertical bars from a zero baseline; values land exactly on the audited figure
const bars = (c, t, items, x0, base, maxH, bw, gap, t0, maxV) => {
  c.save(); c.strokeStyle = '#cfd8e3'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 30, base); c.lineTo(x0 + items.length * (bw + gap) - gap + 30, base); c.stroke(); c.restore();
  items.forEach((it, i) => { const g = M.seg(t, t0 + i * .35, t0 + i * .35 + .8, 'outCubic'); if (g <= 0) return;
    const x = x0 + i * (bw + gap), h = maxH * it.v / maxV * g;
    c.fillStyle = it.col; M.rr(c, x, base - h, bw, h, 14); c.fill();
    M.text(c, it.lab, x + bw / 2, base - h - 92, { size: it.big || 64, weight: 900, align: 'center', color: '#ffffff', alpha: M.seg(t, t0 + i * .35 + .6, t0 + i * .35 + .9) });
    M.text(c, it.name, x + bw / 2, base + 22, { size: it.ns || 48, weight: 800, align: 'center', color: '#cfd8e3', maxW: bw + gap - 10, lh: 1.05 }); });
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: real-map dive onto City Hall already moving at frame 0; vote board fills; hook word at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      mapScene(c, t, CH, M.lerp(26000, 3200, u), [{ at: CH, col: GOLD }]);
      band(c, 150, 1200, .82);
      M.kinetic(c, 'PASSED BY ONE VOTE', t, CX, 210, { t0: -.12, size: 140, every: .09, maxW: 900, highlight: ['one', 'vote'] });
      seats(c, t, CX, 790, 46, .25, 1);
      M.text(c, '8 FOR', CX - 200, 980, { size: 56, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .8, 1.1) });
      M.text(c, '7 AGAINST', CX + 170, 980, { size: 56, weight: 900, align: 'center', color: '#cfd8e3', alpha: M.seg(t, 1.0, 1.3) });
      const k = pop(t, 1.2); if (k > 0) M.chip(c, '2027–2030 City budget', CX, 1090, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 WHEN / HOW CLOSE: pin on City Hall, date chip, 8-7 slam, VERIFIED
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[1].sceneDur, 'outCubic');
      mapScene(c, t, CH, M.lerp(3000, 1600, u), [{ at: CH, col: GOLD }]);
      band(c, 170, 1180, .8);
      M.kinetic(c, 'THE VOTE', t, CX, 230, { size: 130, every: .07, maxW: 900 });
      const k = pop(t, .7); if (k > 0) M.chip(c, 'Thu Dec 10 · late night', CX, 420, { align: 'center', size: 60, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      const s = M.seg(t, 1.1, 1.5, 'outBack'); if (s > 0) { c.save(); c.translate(CX, 700); const z = M.lerp(1.6, 1, Math.min(1, s)); c.scale(z, z);
        M.text(c, '8', -150, -130, { size: 260, weight: 900, align: 'center', color: GOLD, alpha: Math.min(1, s * 2) });
        M.text(c, '–', 0, -130, { size: 220, weight: 900, align: 'center', color: '#ffffff', alpha: Math.min(1, s * 2) });
        M.text(c, '7', 150, -130, { size: 260, weight: 900, align: 'center', color: '#cfd8e3', alpha: Math.min(1, s * 2) }); c.restore(); }
      M.text(c, 'for · against', CX, 870, { size: 56, weight: 800, align: 'center', color: '#cfd8e3', alpha: M.seg(t, 1.5, 1.8) });
      M.evidence(c, 'fact', CX, 990, { align: 'center', size: 48, alpha: M.seg(t, 1.9, 2.2) });
      seats(c, t, 880, 1120, 13, .2, 1);
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S2 THE TAX NUMBER: 15% (first proposed) struck; 12.86% slams in
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'CITY SHARE, 2027', t, CX, 240, { size: 112, every: .07, maxW: 940 });
      const a2 = M.seg(t, .5, .9, 'outBack');
      if (a2 > 0) { c.save(); c.translate(CX, 560); const s2 = M.lerp(1.6, 1, Math.min(1, a2)); c.scale(s2, s2); M.text(c, '12.86%', 0, -120, { size: 230, weight: 900, align: 'center', color: GOLD, alpha: Math.min(1, a2 * 2) }); c.restore(); }
      M.text(c, 'City property tax increase, 2027', CX, 700, { size: 56, weight: 800, align: 'center', color: '#ffffff', maxW: 900, alpha: M.seg(t, 1.0, 1.4) });
      const k = pop(t, 1.5); if (k > 0) M.chip(c, 'Approved Dec 10', CX, 810, { align: 'center', size: 52, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      const tp = Math.max(2.6, sc[2].sceneDur * .55);
      const a1 = M.seg(t, tp, tp + .4, 'outBack');
      if (a1 > 0) { M.text(c, '15%', CX, 930, { size: 150, weight: 900, align: 'center', color: '#cfd8e3', alpha: Math.min(1, a1) });
        M.text(c, 'first proposed', CX, 1105, { size: 54, weight: 700, align: 'center', color: '#9fb0c8', alpha: Math.min(1, a1) });
        const s = M.seg(t, tp + .9, tp + 1.3, 'outCubic'); if (s > 0) { c.save(); c.strokeStyle = '#e0545b'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX - 170, 1015); c.lineTo(CX - 170 + 340 * s, 1005); c.stroke(); c.restore(); } }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 YOUR OVERALL BILL: two bars from zero
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'YOUR OVERALL BILL', t, CX, 215, { size: 96, every: .07, maxW: 1000 });
      bars(c, t, [
        { v: 12.86, lab: '+12.86%', name: 'City share', col: GOLD, big: 72 },
        { v: 5.5, lab: '+5.5%', name: 'Overall bill', col: TEAL, big: 72 },
      ], CX - 310, 1030, 520, 260, 100, .4, 12.86);
      M.text(c, '(with provincial portion)', CX + 180, 1100, { size: 40, weight: 700, align: 'center', color: '#cfd8e3', alpha: M.seg(t, 1.2, 1.5) });
      const k = pop(t, 1.8); if (k > 0) M.chip(c, 'Set to rise, 2027', CX, 1165, { align: 'center', size: 50, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 WHAT'S NEXT: four descending year bars from zero
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 230, { size: 124, every: .07, maxW: 940 });
      bars(c, t, [
        { v: 12.86, lab: '12.86%', name: '2027', col: GOLD, big: 50 },
        { v: 10.4, lab: '10.4%', name: '2028', col: '#5d86b3', big: 50 },
        { v: 8.2, lab: '8.2%', name: '2029', col: '#5d86b3', big: 50 },
        { v: 6.1, lab: '6.1%', name: '2030', col: '#5d86b3', big: 50 },
      ], 125, 1070, 500, 170, 50, .2, 12.86);
      M.text(c, 'City property tax increase by year', CX, 1150, { size: 50, weight: 800, align: 'center', color: '#ffffff', maxW: 900, alpha: M.seg(t, 1.6, 2.0) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 BOTH SIDES: split quote cards, FOR (gold) / AGAINST (grey)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      const card = (y, p, from, label, lcol, q, who) => { if (p <= 0) return; c.save(); c.globalAlpha = Math.min(1, p * 1.5); c.translate(from * (1 - p) * 700, 0);
        M.rr(c, 50, y, 920, 440, 22); c.fillStyle = PAPER; c.fill();
        M.chip(c, label, 80, y + 26, { size: 48, bg: lcol, color: '#0b1f3a' });
        M.text(c, q, 80, y + 112, { size: 72, weight: 800, color: '#0b1f3a', shadow: false, maxW: 870, lh: 1.04 });
        M.text(c, who, 80, y + 378, { size: 42, weight: 700, color: '#5b6573', shadow: false }); c.restore(); };
      card(250, M.seg(t, .2, .8, 'outCubic'), -1, 'VOTED FOR', GOLD, '“This is definitely the most scrutinized budget in city council’s history.”', '— Mayor Jeromy Farkas');
      const t2 = Math.max(2.6, sc[5].sceneDur * .42);
      card(725, M.seg(t, t2, t2 + .6, 'outCubic'), 1, 'VOTED AGAINST', '#cfd8e3', '“Calgarians cannot afford this kind of a tax increase.”', '— Coun. Mike Jamieson');
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S6 CLOSER
  { dur: sc[6].sceneDur, draw: (c, t) => { navyCard(c); seats(c, 99, CX, 330, 30, 0, 1); M.closer(c, 'This tax increase: fair, or too much?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['fair,', 'fair', 'much?', 'much'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[4].sceneStart + .3; c.save(); c.translate(0, 125); M.followPill(c, (t - mid) / 2, W, H); c.restore();
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.3, sfx: 'pop', gain: -16 }, { t: 0.55, sfx: 'pop', gain: -16 }, { t: 0.8, sfx: 'pop', gain: -16 }, { t: 1.2, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .7, sfx: 'pop', gain: -13 }, { t: sc[1].sceneStart + 1.1, sfx: 'stamp', gain: -12 }, { t: sc[1].sceneStart + 1.9, sfx: 'click', gain: -14 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .5, sfx: 'stamp', gain: -12 }, { t: sc[2].sceneStart + 1.5, sfx: 'pop', gain: -13 }, { t: sc[2].sceneStart + Math.max(2.6, sc[2].sceneDur * .55) + .9, sfx: 'click', gain: -13 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .4, sfx: 'ticks', dur: 1.2, gain: -18 }, { t: sc[3].sceneStart + 1.8, sfx: 'pop', gain: -13 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + .2, sfx: 'ticks', dur: 1.6, gain: -18 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart + .2, sfx: 'shutter', gain: -14 }, { t: sc[5].sceneStart + Math.max(2.6, sc[5].sceneDur * .42), sfx: 'shutter', gain: -14 },
  { t: sc[6].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
