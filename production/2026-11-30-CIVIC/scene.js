/* 2026-11-30 CIVIC · "Calgary's water restrictions are expected to stay a few days longer" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (underground cutaway, quote card, project stage row, evidence chips);
 * borrows a Storyteller map push-in over the real city boundary (S0) and Data Explainer week strip + countdown (S1, S5).
 * Facts: claims 1-8 of packages/2026-11-30-CIVIC-water-restrictions-delay.md (fact audit APPROVED, round 3, before narration).
 * Pipes and soil layers are illustrations (labelled); no pipe route is drawn on the map.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [3.2, 3.6, 5.0, 4.6, 5.6, 4.2, 4.0];
const TEXT = [
  "Calgary's water restrictions are expected to stay a few days longer.",
  'On Monday, the City said it now expects to lift them next week.',
  'Crews refilled part of the old feeder main on the weekend, then paused after a safety check.',
  'The City says welding near a valve has to be finished first, to keep workers safe.',
  'The plan: bring the old pipe back for now. The new one is still on track for December.',
  'Meanwhile, the City asks for three-minute showers and full loads only.',
  'Still saving water at home? Yes or no? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.9;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', GREY = '#8a96a6', AMBER = '#ff9f1c';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Source: City of Calgary newsroom, Nov 30, 2026 · The Canadian Press';
const TOWER = M.geo.lm('Calgary Tower') || [0, 0, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };

// the real Calgary map, rivers glowing (no coverage wash: no area claim is made)
const cityMap = (c, t, h, back) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' }, lineAlpha: .5 });
  const cam = M.camera({ pos: [TOWER[0], TOWER[1] - back, h], look: TOWER, fov: 50 }, W, H); w.render(c, cam);
};

// underground cutaway: the old (grey) pipe fills with water to `fill`
const pipeScene = (c, t, fill) => {
  const w = M.world({ sky: 'night', fog: false, ground: '#33413a' }); const p = M.seg(t, .1, 1.2);
  M.cutaway(w, [-30, 0, 30, 25], p, { labels: false, layers: [{ d: 1, c: '#4a3b2b' }, { d: 2.5, c: '#6b553c' }, { d: 3.5, c: '#83704f' }] });
  w.tube([[-30, -.8, -3.6], [30, -.8, -3.6]], .75, { color: GREY });
  if (fill > 0) w.tube([[-30, -1.0, -3.6], [M.lerp(-30, 30, fill), -1.0, -3.6]], .62, { color: BLUE });
  const cam = M.camera({ pos: [-12, M.lerp(-46, -30, p), M.lerp(12, 3, p)], look: [0, 0, -3.2], fov: 50 }, W, H); w.render(c, cam);
  band(c, 230, 860, .78);
};

const quoteCard = (c, x, y, w, h, who, role, quote, p, size) => {
  const a = M.seg(p, 0, .2, 'outCubic'); if (a <= 0) return;
  c.save(); c.globalAlpha = a; M.rr(c, x, y, w, h, 18); c.fillStyle = '#f7f4ec'; c.fill();
  M.text(c, who, x + 40, y + 34, { size: 48, weight: 800, color: '#1b2533', shadow: false, maxW: w - 80 });
  M.text(c, role, x + 40, y + 98, { size: 32, weight: 600, color: '#5b6573', shadow: false, maxW: w - 80 });
  c.font = M.font(size, 800); const words = quote.split(/\s+/); let cx = x + 40, cy = y + 170; const lh = size * 1.25;
  words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (cx + ww > x + w - 40) { cx = x + 40; cy += lh; }
    const on = M.seg(p, .25 + i / words.length * .5, .25 + (i + 1) / words.length * .5, 'linear');
    c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(cx - 4, cy - 4, (ww - 8) * on + (on > 0 ? 8 : 0), size * 1.15);
    c.fillStyle = '#111a26'; c.textBaseline = 'top'; c.fillText(wd, cx, cy); cx += ww; });
  c.restore();
};

// valve wheel with weld sparks (illustration)
const valve = (c, t, x, y) => {
  c.save(); c.globalAlpha = .9; c.strokeStyle = GREY; c.lineWidth = 80; c.lineCap = 'butt'; c.beginPath(); c.moveTo(-40, y); c.lineTo(W + 40, y); c.stroke();
  c.fillStyle = '#5d6878'; c.fillRect(x - 50, y - 60, 100, 120);
  c.strokeStyle = '#c9d2de'; c.lineWidth = 10; c.beginPath(); c.arc(x, y - 105, 40, 0, 7); c.stroke();
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + t * .4; c.beginPath(); c.moveTo(x, y - 105); c.lineTo(x + 40 * Math.cos(a), y - 105 + 40 * Math.sin(a)); c.stroke(); }
  c.beginPath(); c.moveTo(x, y - 65); c.lineTo(x, y - 60); c.stroke();
  const r = M.rng(7); for (let i = 0; i < 26; i++) { const ph = (t * 1.6 + r()) % 1, ang = -Math.PI * (.15 + .7 * r()), d = 20 + 150 * ph;
    c.globalAlpha = (1 - ph) * .95; c.fillStyle = i % 3 ? '#ffd27a' : '#ff8a3d'; c.beginPath(); c.arc(x + 70 + d * Math.cos(ang), y - 20 + d * Math.sin(ang) * .6 + 60 * ph * ph, 5, 0, 7); c.fill(); }
  c.restore();
};

// 3-stage process list (vertical); none lit (nothing reached yet), gold line creeping down from the first stage
const row = (c, t, names, y0) => {
  const x = 170, step = 190, p = M.seg(t, .2, 1.6);
  c.save(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + step * (names.length - 1)); c.stroke();
  c.strokeStyle = GOLD; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + step * .4 * p); c.stroke(); c.restore();
  names.forEach((n, i) => { const cy = y0 + step * i, a = M.seg(t, .2 + i * .3, .5 + i * .3);
    c.save(); c.globalAlpha = a; c.fillStyle = '#0e1726'; c.strokeStyle = i === 0 ? GOLD : 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.beginPath(); c.arc(x, cy, 30, 0, 7); c.fill(); c.stroke(); c.restore();
    M.text(c, n, x + 70, cy - 34, { size: 64, weight: 800, color: '#ffffff', maxW: 700, alpha: a }); });
  M.text(c, 'for now', x + 70, y0 + step + 40, { size: 48, weight: 700, color: GOLD, alpha: M.seg(t, .9, 1.2) });
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 the real map is already pushing in; hook words on screen at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      cityMap(c, t, M.lerp(60000, 26000, u), M.lerp(10, 9000, u));
      band(c, 250, 1120, .66);
      M.kinetic(c, 'WATER RULES', t, CX, 300, { t0: -.12, size: 130, every: .08, maxW: 880 });
      M.kinetic(c, 'A FEW MORE DAYS', t, CX, 520, { t0: .15, size: 112, every: .08, maxW: 900, color: GOLD });
      const k = pop(t, .6); if (k > 0) M.chip(c, 'EXPECTED · City update, Mon Nov 30', CX, 1000, { align: 'center', size: 50, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 NEXT WEEK: week strip; THIS WEEK dims and slides aside, NEXT WEEK slams in gold
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE CITY NOW EXPECTS', t, CX, 330, { size: 100, every: .06, maxW: 900 });
      const a1 = M.seg(t, .2, .6, 'outCubic'), dim = M.seg(t, 1.0, 1.5), a2 = M.seg(t, 1.1, 1.5, 'outBack');
      c.save(); c.globalAlpha = a1 * (1 - .45 * dim); c.translate(-30 * dim, 0); M.rr(c, 90, 680, 390, 340, 24); c.fillStyle = '#13294a'; c.fill(); c.restore();
      M.text(c, 'THIS WEEK', 285 - 30 * dim, 730, { size: 56, weight: 800, align: 'center', color: '#ffffff', alpha: a1 * (1 - .45 * dim) });
      M.text(c, 'earlier hope: by Friday', 285 - 30 * dim, 840, { size: 48, weight: 600, align: 'center', color: '#9fb0c8', maxW: 340, alpha: a1 * (1 - .45 * dim) });
      if (a2 > 0) { c.save(); c.globalAlpha = Math.min(1, a2); c.translate(715, 850); c.scale(.8 + .2 * a2, .8 + .2 * a2); c.translate(-715, -850); M.rr(c, 520, 680, 390, 340, 24); c.fillStyle = GOLD; c.fill();
        M.text(c, 'NEXT WEEK', 715, 730, { size: 58, weight: 800, align: 'center', color: '#0b1f3a', shadow: false });
        M.text(c, 'restrictions lift', 715, 840, { size: 50, weight: 800, align: 'center', color: '#0b1f3a', shadow: false, maxW: 340 }); c.restore(); }
      M.evidence(c, 'projection', CX, 1090, { align: 'center', size: 34, alpha: M.seg(t, 1.8, 2.2) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 REFILL PAUSED: cutaway, grey pipe fills part-way then stops; pause symbol
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const f = .45 * M.seg(t, .8, 2.6, 'inOutCubic');
      pipeScene(c, t, f);
      M.kinetic(c, 'THE OLD FEEDER MAIN', t, CX, 280, { size: 96, every: .06, maxW: 900, highlight: ['old'] });
      const k1 = pop(t, 1.0); if (k1 > 0) M.chip(c, 'Part refilled · weekend', CX, 520, { align: 'center', size: 54, bg: BLUE, color: '#06101f', alpha: Math.min(1, k1) });
      const k2 = pop(t, 2.8);
      if (k2 > 0) { const a = Math.min(1, k2); c.save(); c.globalAlpha = a; c.fillStyle = AMBER; c.fillRect(CX - 250, 640, 34, 100); c.fillRect(CX - 196, 640, 34, 100); c.restore();
        M.chip(c, 'REFILL PAUSED', CX + 60, 645, { align: 'center', size: 62, bg: AMBER, color: '#0b1f3a', alpha: a });
        M.text(c, 'after a safety check', CX, 775, { size: 54, weight: 700, align: 'center', color: '#ffffff', alpha: M.seg(t, 3.1, 3.5) }); }
      M.text(c, 'illustration', 60, 1400, { size: 26, weight: 600, color: '#cfd8e3', alpha: .8 });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 WELDING FIRST: quote card over a valve with weld sparks
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c); valve(c, t, 540, 1185);
      M.kinetic(c, 'FIRST: WELDING', t, CX, 315, { size: 110, every: .07, maxW: 900, highlight: ['welding'] });
      const p1 = M.seg(t, .4, 3.8, 'linear');
      c.save(); c.translate((1 - M.ease.outCubic(M.seg(t, .4, .9))) * -500, 0); quoteCard(c, 50, 450, 860, 560, 'Michael Thompson', 'COO, Water Utility, City of Calgary', 'There is still a bit of welding work to complete near a valve …', p1, 74); c.restore();
      M.text(c, 'illustration', 60, 1400, { size: 26, weight: 600, color: '#cfd8e3', alpha: .8 });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 THE PLAN: process row, nothing lit yet; new pipe chip
  { dur: sc[4].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE PLAN', t, CX, 300, { size: 120, every: .07, maxW: 900 });
      row(c, t, ['WELDING', 'OLD PIPE BACK', 'RESTRICTIONS LIFT'], 560);
      const k = pop(t, 2.6); if (k > 0) M.chip(c, 'New pipe: on track for December', CX, 1060, { align: 'center', size: 54, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.evidence(c, 'projection', CX, 1160, { align: 'center', size: 32, alpha: M.seg(t, 3.0, 3.4) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 MEANWHILE: shower timer counts down from 3:00; full-load tile
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.text(c, 'MEANWHILE', CX, 280, { size: 110, weight: 800, align: 'center', color: GOLD });
      const k1 = pop(t, .3), k2 = pop(t, 1.6);
      if (k1 > 0) { const a = Math.min(1, k1); c.save(); c.globalAlpha = a; M.rr(c, 90, 500, 820, 340, 26); c.fillStyle = '#13294a'; c.fill(); c.restore();
        const secs = Math.max(0, Math.round(180 * (1 - M.seg(t, .6, sc[5].sceneDur, 'linear')))); const lab = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
        M.text(c, lab, 290, 570, { size: 150, weight: 800, align: 'center', color: BLUE, alpha: a });
        M.text(c, 'City asks:', 650, 560, { size: 50, weight: 700, align: 'center', color: '#9fb0c8', maxW: 460, alpha: a });
        M.text(c, 'three-minute showers', 650, 630, { size: 58, weight: 800, align: 'center', color: '#ffffff', maxW: 460, alpha: a }); }
      if (k2 > 0) { const a = Math.min(1, k2); c.save(); c.globalAlpha = a; M.rr(c, 90, 890, 820, 340, 26); c.fillStyle = '#13294a'; c.fill();
        c.strokeStyle = '#dfe7f2'; c.lineWidth = 8; M.rr(c, 150, 940, 200, 240, 18); c.stroke(); c.beginPath(); c.arc(250, 1075, 70, 0, 7); c.stroke();
        const fl = M.seg(t, 1.8, 3.0, 'inOutCubic'); c.save(); c.beginPath(); c.arc(250, 1075, 62, 0, 7); c.clip(); c.fillStyle = BLUE; c.fillRect(180, 1137 - 124 * fl, 140, 124 * fl); c.restore(); c.restore();
        M.text(c, 'Full loads only', 640, 960, { size: 62, weight: 800, align: 'center', color: '#ffffff', maxW: 480, alpha: a });
        M.text(c, 'dishwasher & washer', 640, 1050, { size: 48, weight: 700, align: 'center', color: '#9fb0c8', maxW: 480, alpha: a }); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S6 CLOSER: one-word question, no end card
  { dur: sc[6].sceneDur, draw: (c, t) => { navyCard(c); M.closer(c, 'Still saving water at home? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['saving'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .3; M.followPill(c, (t - mid) / 2, W, H);
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.4, sfx: 'ping', gain: -12 }, { t: 0.6, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .2, sfx: 'click', gain: -13 }, { t: sc[1].sceneStart + 1.1, sfx: 'pop', gain: -11 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .8, sfx: 'whoosh', dur: 1.6, gain: -16 }, { t: sc[2].sceneStart + 1.0, sfx: 'pop', gain: -12 }, { t: sc[2].sceneStart + 2.7, sfx: 'click', gain: -12 }, { t: sc[2].sceneStart + 2.8, sfx: 'stamp', gain: -13 },
  { t: sc[3].sceneStart + .4, sfx: 'shutter', gain: -14 }, { t: sc[3].sceneStart + .6, sfx: 'ticks', dur: 2.4, gain: -20 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + .2, sfx: 'click', gain: -13 }, { t: sc[4].sceneStart + .5, sfx: 'click', gain: -14 }, { t: sc[4].sceneStart + .8, sfx: 'click', gain: -14 }, { t: sc[4].sceneStart + 2.6, sfx: 'pop', gain: -12 },
  { t: sc[5].sceneStart + .3, sfx: 'pop', gain: -12 }, { t: sc[5].sceneStart + .6, sfx: 'ticks', dur: 1.8, gain: -17 }, { t: sc[5].sceneStart + 1.6, sfx: 'pop', gain: -12 },
  { t: sc[6].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
