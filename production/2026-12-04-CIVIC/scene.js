/* 2026-12-04 CIVIC · "Alberta asks companies to pitch a Calgary-Edmonton high-speed train" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (document cards, evidence chip, stage row); borrows a Storyteller real-map push-in with a route
 * line leaving downtown (S0), a schematic corridor with a moving train marker (S2) and Data Explainer counters (S3).
 * Facts: claims 1-8 of packages/2026-12-04-CIVIC-high-speed-rail-proposals.md (fact audit APPROVED, round 3, before narration).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [4.509, 3.819, 4.565, 7.381, 4.908, 5.845, 4.347];
const TEXT = [
  'Alberta just asked companies to pitch a high-speed train between Calgary and Edmonton.',
  'On Wednesday, the province opened a formal request for proposals.',
  'The line would run from downtown Calgary to downtown Edmonton, through Red Deer.',
  'The target is three hundred kilometres an hour or faster, and about an hour and forty-five minutes, downtown to downtown.',
  'The province wants companies to bring plans that use as little provincial money as possible.',
  'It expects to pick a preferred partner by April, with government decisions on next steps next summer.',
  'Calgary to Edmonton: train, or car? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.7;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#7cc4ff', PURPLE = '#b58cff';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: Government of Alberta; Red Deer Advocate; ReNew Canada (Dec 2026)';
const TOWER = M.geo.lm('Calgary Tower') || [0, 0, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };

// S0: real Calgary map, push-in toward downtown; a gold rail line shoots from downtown north off the frame
const hookMap = (c, t, u) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: MAPC, lineAlpha: .5 });
  const k = M.seg(t, .15, 1.6, 'inOutCubic'), L = 90000 * k;
  if (k > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const d = L * i / 30; pts.push([TOWER[0] + Math.sin(d / 9000) * 600, TOWER[1] + d]); }
    w.line(pts, { wm: 420, color: GOLD, order: 8, minPx: 6 }); }
  const ph = (t * 1.4) % 1;
  w.at(TOWER, (ctx, sp) => { ctx.globalAlpha = 1 - ph; ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sp.x, sp.y, 18 + 60 * ph, 0, 7); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 18, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, 10, 0, 7); ctx.fill(); });
  const cam = M.camera({ pos: [TOWER[0], TOWER[1] - M.lerp(9000, 4200, u), M.lerp(60000, 26000, u)], look: TOWER, fov: 50 }, W, H); w.render(c, cam);
};

const docCard = (c, x, y, w, h, who, role, quote, p, size, bg = '#f7f4ec') => {
  const a = M.seg(p, 0, .2, 'outCubic'); if (a <= 0) return;
  c.save(); c.globalAlpha = a; M.rr(c, x, y, w, h, 18); c.fillStyle = bg; c.fill();
  M.text(c, who, x + 40, y + 34, { size: 48, weight: 800, color: '#1b2533', shadow: false, maxW: w - 80 });
  if (role) M.text(c, role, x + 40, y + 98, { size: 34, weight: 600, color: '#5b6573', shadow: false, maxW: w - 80 });
  c.font = M.font(size, 800); const words = quote.split(/\s+/); let cx = x + 40, cy = y + (role ? 170 : 130); const lh = size * 1.25;
  words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (cx + ww > x + w - 40) { cx = x + 40; cy += lh; }
    const on = M.seg(p, .25 + i / words.length * .5, .25 + (i + 1) / words.length * .5, 'linear');
    c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(cx - 4, cy - 4, (ww - 8) * on + (on > 0 ? 8 : 0), size * 1.15);
    c.fillStyle = '#111a26'; c.textBaseline = 'top'; c.fillText(wd, cx, cy); cx += ww; });
  c.restore();
};

// S2: schematic corridor, north up: Calgary (bottom), Red Deer, Edmonton (top)
const corridor = (c, t, D) => {
  const P = [[CX - 40, 1080], [CX + 30, 800], [CX - 10, 530]], names = ['CALGARY', 'RED DEER', 'EDMONTON'], sub = ['downtown', null, 'downtown'];
  const segL = [Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1])], tot = segL[0] + segL[1];
  const along = d => { if (d <= segL[0]) { const f = d / segL[0]; return [M.lerp(P[0][0], P[1][0], f), M.lerp(P[0][1], P[1][1], f)]; } const f = Math.min(1, (d - segL[0]) / segL[1]); return [M.lerp(P[1][0], P[2][0], f), M.lerp(P[1][1], P[2][1], f)]; };
  const k = M.seg(t, .4, Math.min(2.6, D - .8), 'inOutCubic');
  c.save(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(...P[0]); c.lineTo(...P[1]); c.lineTo(...P[2]); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 16; c.beginPath(); c.moveTo(...P[0]); const n = 40; for (let i = 1; i <= n; i++) c.lineTo(...along(tot * k * i / n)); c.stroke(); c.restore();
  P.forEach((p, i) => { const a = pop(t, .2 + i * .7); if (a <= 0) return; c.save(); c.globalAlpha = Math.min(1, a); c.fillStyle = i === 1 ? '#ffffff' : GOLD; c.strokeStyle = '#06101f'; c.lineWidth = 6;
    c.beginPath(); c.arc(p[0], p[1], 30 * Math.min(1.2, a), 0, 7); c.fill(); c.stroke(); c.restore();
    M.text(c, names[i], p[0] + 70, p[1] - 44, { size: 72, weight: 900, color: '#ffffff', alpha: Math.min(1, a), maxW: 640 });
    if (sub[i]) M.text(c, sub[i], p[0] + 72, p[1] + 34, { size: 44, weight: 700, color: '#9fb0c8', alpha: Math.min(1, a) }); });
  if (k > 0 && k < 1) { const q = along(tot * k); c.save(); c.translate(q[0], q[1]); M.rr(c, -26, -46, 52, 92, 22); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = BLUE; c.fillRect(-16, -32, 32, 22); c.restore(); }
  M.text(c, 'N ↑', 900, 420, { size: 44, weight: 800, color: '#cfe8ff', align: 'center' });
};

// counter that lands exactly on its value
const counter = (c, t, val, fmt, x, y, size, col, t0 = .2, t1 = 1.4) => { const v = Math.round(val * M.seg(t, t0, t1, 'outCubic')); M.text(c, fmt(v), x, y, { size, weight: 900, align: 'center', color: col }); };

// stopwatch ring filling to 1h 45m
const stopwatch = (c, t, x, y, r, t0) => {
  const a = M.seg(t, t0, t0 + .3); if (a <= 0) return; const f = M.seg(t, t0 + .1, t0 + 1.6, 'outCubic');
  c.save(); c.globalAlpha = a; c.lineWidth = 26; c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.strokeStyle = GOLD; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2 * (105 / 120)); c.stroke();
  c.restore();
  const v = Math.round(105 * f); M.text(c, `${Math.floor(v / 60)}h ${String(v % 60).padStart(2, '0')}m`, x, y - 42, { size: 74, weight: 900, align: 'center', color: '#ffffff', alpha: a });
};

// vertical stage list: first stage is the current one (lit, marker pulsing); others not yet
const stages = (c, t, names, notes, y0) => {
  const x = 170, step = 200;
  c.save(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + step * (names.length - 1)); c.stroke(); c.restore();
  names.forEach((n, i) => { const cy = y0 + step * i, a = M.seg(t, .2 + i * .3, .5 + i * .3), cur = i === 0;
    c.save(); c.globalAlpha = a; c.fillStyle = cur ? GOLD : '#0e1726'; c.strokeStyle = cur ? GOLD : 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.beginPath(); c.arc(x, cy, 30, 0, 7); c.fill(); c.stroke();
    if (cur) { const q = (t * 1.2) % 1; c.globalAlpha = a * (1 - q); c.beginPath(); c.arc(x, cy, 30 + 40 * q, 0, 7); c.stroke(); } c.restore();
    M.text(c, n, x + 70, cy - 36, { size: 66, weight: 800, color: cur ? GOLD : '#ffffff', maxW: 720, alpha: a });
    if (notes[i]) M.text(c, notes[i], x + 70, cy + 38, { size: 48, weight: 700, color: '#9fb0c8', alpha: M.seg(t, .6 + i * .3, 1 + i * .3) }); });
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 the real map is already pushing in; hook words on screen at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      hookMap(c, t, M.seg(t, 0, sc[0].sceneDur, 'outCubic'));
      band(c, 230, 860, .66);
      M.kinetic(c, 'HIGH-SPEED TRAIN TO EDMONTON?', t, CX, 270, { t0: -.12, size: 126, every: .08, maxW: 820, highlight: ['edmonton'] });
      const k = pop(t, .7); if (k > 0) M.chip(c, 'Province asks for proposals', CX, 690, { align: 'center', size: 52, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 THE CALL: RFP document card + date chip + ANNOUNCED
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE CALL', t, CX, 300, { size: 120, every: .07, maxW: 900 });
      const p = M.seg(t, .3, sc[1].sceneDur - .3, 'linear');
      c.save(); c.translate((1 - M.ease.outCubic(M.seg(t, .3, .8))) * 500, 0); docCard(c, 60, 520, 840, 430, 'Request for Proposals', 'Government of Alberta · Posting AB-2026-07886', 'High-speed passenger rail', p, 78); c.restore();
      const k = pop(t, 1.0); if (k > 0) M.chip(c, 'Wed Dec 2', 260, 1010, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.evidence(c, 'announced', 640, 1014, { align: 'center', size: 48, alpha: M.seg(t, 1.3, 1.6) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 THE ROUTE: schematic corridor with moving train marker
  { dur: sc[2].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE ROUTE', t, CX, 280, { size: 120, every: .07, maxW: 900 });
      corridor(c, t, sc[2].sceneDur);
      M.text(c, 'schematic, not to scale', CX, 1165, { size: 30, align: 'center', weight: 600, color: '#cfd8e3', alpha: .85 });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 THE TARGET: 300+ km/h counter, stopwatch to 1h 45m
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE TARGET', t, CX, 280, { size: 120, every: .07, maxW: 900 });
      counter(c, t, 300, v => v + (v >= 300 ? '+' : ''), CX - 90, 420, 220, '#ffffff', .2, 1.3);
      M.text(c, 'km/h', CX + 250, 530, { size: 80, weight: 800, color: GOLD, alpha: M.seg(t, .6, 1) });
      M.chip(c, 'TARGET', CX, 660, { align: 'center', size: 48, bg: PURPLE, color: '#06101f', alpha: M.seg(t, 1.3, 1.6) });
      const t2 = sc[3].sceneDur * .5; stopwatch(c, t, CX, 905, 140, t2);
      M.text(c, 'downtown to downtown', CX, 1068, { size: 48, weight: 800, align: 'center', color: '#ffffff', alpha: M.seg(t, t2 + 1.2, t2 + 1.6) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 WHAT IT'S ASKING FOR: role blocks + RFP wording card
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT IT'S ASKING FOR", t, CX, 250, { size: 100, every: .06, maxW: 900 });
      const b1 = M.seg(t, .3, 1.0, 'outCubic'); if (b1 > 0) { M.rr(c, 60, 480, 840 * b1, 140, 20); c.fillStyle = GOLD; c.fill();
        M.text(c, 'PRIVATE COMPANIES', 100, 492, { size: 60, weight: 900, color: '#0b1f3a', shadow: false, alpha: M.seg(t, .7, 1) });
        M.text(c, 'submit plans', 100, 562, { size: 44, weight: 700, color: '#0b1f3a', shadow: false, alpha: M.seg(t, .8, 1.1) }); }
      const b2 = M.seg(t, .9, 1.3, 'outCubic'); if (b2 > 0) { c.save(); c.globalAlpha = b2; M.rr(c, 60, 640, 160, 130, 20); c.fillStyle = '#5b6573'; c.fill(); c.restore();
        M.text(c, 'PROVINCE', 250, 642, { size: 56, weight: 900, color: '#ffffff', alpha: b2 });
        M.text(c, 'as little provincial money as possible', 250, 708, { size: 40, weight: 700, color: '#cfd8e3', maxW: 650, alpha: b2 }); }
      const p = M.seg(t, 1.6, sc[4].sceneDur - .1, 'linear');
      c.save(); c.translate((1 - M.ease.outCubic(M.seg(t, 1.6, 2.1))) * -500, 0); docCard(c, 60, 800, 840, 390, 'Government of Alberta', 'Passenger rail: RFP', 'minimal financial investment from the provincial government', p, 56); c.restore();
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 NEXT: stage list, PROPOSALS is the current stage
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 300, { size: 120, every: .07, maxW: 900 });
      stages(c, t, ['PROPOSALS', 'PICK A PARTNER', 'NEXT STEPS'], ['opened Dec 2', 'by April 2027', 'summer 2027'], 540);
      const k = pop(t, 2.4); if (k > 0) M.chip(c, 'Next steps: government decision', CX, 1070, { align: 'center', size: 50, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S6 CLOSER
  { dur: sc[6].sceneDur, draw: (c, t) => { navyCard(c); M.closer(c, 'Calgary to Edmonton: train, or car?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['train', 'car'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .3; c.save(); c.translate(0, 620); M.followPill(c, (t - mid) / 2, W, H); c.restore(); // pill sits where the stopwatch appears later (y 880), clear of the header
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.4, sfx: 'ping', gain: -12 }, { t: 0.5, sfx: 'whoosh', gain: -14 }, { t: 0.7, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .3, sfx: 'shutter', gain: -14 }, { t: sc[1].sceneStart + 1.0, sfx: 'click', gain: -13 }, { t: sc[1].sceneStart + 1.3, sfx: 'pop', gain: -13 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .2, sfx: 'pop', gain: -12 }, { t: sc[2].sceneStart + .9, sfx: 'pop', gain: -12 }, { t: sc[2].sceneStart + 1.6, sfx: 'pop', gain: -12 }, { t: sc[2].sceneStart + .5, sfx: 'whoosh', gain: -18 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .2, sfx: 'ticks', dur: 1.1, gain: -17 }, { t: sc[3].sceneStart + 1.3, sfx: 'stamp', gain: -12 }, { t: sc[3].sceneStart + sc[3].sceneDur * .5 + .1, sfx: 'ticks', dur: 1.5, gain: -18 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[4].sceneStart + .3, sfx: 'pop', gain: -12 }, { t: sc[4].sceneStart + .9, sfx: 'pop', gain: -13 }, { t: sc[4].sceneStart + 1.6, sfx: 'shutter', gain: -14 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart + .2, sfx: 'click', gain: -13 }, { t: sc[5].sceneStart + .5, sfx: 'click', gain: -14 }, { t: sc[5].sceneStart + .8, sfx: 'click', gain: -14 }, { t: sc[5].sceneStart + 2.4, sfx: 'pop', gain: -12 },
  { t: sc[6].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
