/* 2026-12-07 CIVIC · "The last Teddy Bear Toss at the Saddledome" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real-map pins, date/evidence chips, record board, flow to agencies, site move map); borrows a
 * Data Explainer counter slam and bar timeline (S2, S3) and a Storyteller frame-0 "rain" shot over the rink (S0).
 * Facts: claims 1-8 of packages/2026-12-07-CIVIC-last-saddledome-teddy-bear-toss.md (fact audit APPROVED before narration).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [5.245,4.629,6.039,8.172,7.339,4.331,4.725];
const TEXT = [
  'More than twenty-five thousand stuffed toys rained onto the Saddledome ice. For the last time.',
  'On Sunday, the Calgary Hitmen held their final Teddy Bear Toss in the Saddledome.',
  'A first-period goal set it off. Fans threw twenty-five thousand, one hundred and eighty-nine toys.',
  "The Hitmen's first toss, in nineteen ninety-five, brought about thirteen hundred bears. The record, in twenty eighteen, is almost thirty thousand.",
  "The toys are donated to more than fifty-five local agencies, including the Alberta Children's Hospital, starting Monday.",
  'Next season, the toss moves a block north, to the new Scotia Place arena.',
  'Have you ever thrown a bear? Yes or no? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.7;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', ICE = '#eef6fb', RED = '#d6333a', BLUE = '#2f6fd6';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: Calgary Hitmen (chl.ca); CTV News; Culture Alberta (Dec 2026)';
const DOME = M.geo.lm('Scotiabank Saddledome') || [1391.6, -807.2, 0];
const SP = M.geo.lm('Scotia Place') || [1402.3, -504.9, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };

// ---- teddy bear glyph (top-down, simple, warm brown) ----
const bear = (c, x, y, s, rot, tone) => {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const body = tone ? '#8a5a35' : '#b07a4a', light = tone ? '#c79a6b' : '#e0b88a';
  c.fillStyle = body; c.beginPath(); c.arc(-15, -17, 8, 0, 7); c.arc(15, -17, 8, 0, 7); c.fill();           // ears
  c.beginPath(); c.ellipse(0, 18, 17, 20, 0, 0, 7); c.fill();                                                     // body
  c.beginPath(); c.arc(0, -6, 17, 0, 7); c.fill();                                                                 // head
  c.fillStyle = light; c.beginPath(); c.ellipse(0, 0, 8, 6, 0, 0, 7); c.fill();                                    // muzzle
  c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(-6, -10, 2.4, 0, 7); c.arc(6, -10, 2.4, 0, 7); c.arc(0, -2, 2.6, 0, 7); c.fill();
  c.restore();
};
// deterministic bear field: each bear has a landing spot and a drop time
const R = M.rng(1206);
const BEARS = Array.from({ length: 420 }, () => ({ x: R() , y: R(), t: R(), r: (R() - .5) * 2.4, s: .8 + R() * .7, tone: R() > .5 }));

// stylised rink, top-down, fitted into a box
const rink = (c, x, y, w, h) => {
  c.save(); M.rr(c, x, y, w, h, w * .18); c.fillStyle = ICE; c.fill(); c.lineWidth = 12; c.strokeStyle = '#ffffff'; c.stroke();
  c.clip();
  c.fillStyle = RED; c.fillRect(x, y + h / 2 - 5, w, 10);
  c.fillStyle = BLUE; c.fillRect(x, y + h * .33 - 7, w, 14); c.fillRect(x, y + h * .67 - 7, w, 14);
  c.strokeStyle = BLUE; c.lineWidth = 5; c.beginPath(); c.arc(x + w / 2, y + h / 2, w * .14, 0, 7); c.stroke();
  [[.3, .2], [.7, .2], [.3, .8], [.7, .8]].forEach(([fx, fy]) => { c.strokeStyle = RED; c.lineWidth = 4; c.beginPath(); c.arc(x + w * fx, y + h * fy, w * .1, 0, 7); c.stroke(); });
  c.fillStyle = RED; c.fillRect(x, y + h * .07, w, 4); c.fillRect(x, y + h * .93 - 4, w, 4);
  c.restore();
};
// bears falling into the rink; k = 0..1 progress of the "storm"; already raining at frame 0
const rain = (c, x, y, w, h, tt, n, scale) => {
  c.save(); M.rr(c, x, y, w, h, w * .18); c.clip();
  for (let i = 0; i < n; i++) { const b = BEARS[i], land = b.t * 2.2 - .5, ft = tt - land;
    if (ft < -.45) continue; const bx = x + 30 + b.x * (w - 60), by = y + 30 + b.y * (h - 60);
    const fall = Math.max(0, -ft) / .45, yy = by - fall * 700, sc2 = scale * b.s * (1 + fall * .9);
    c.globalAlpha = 1 - fall * .2; bear(c, bx, yy, sc2, b.r + fall * 2, b.tone); }
  c.restore();
};

// S1/S5 real map with pins
const mapScene = (c, t, u, look, dist, pins) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  pins.forEach(p => { const ph = (t * 1.3 + (p.ph || 0)) % 1, a = p.alpha == null ? 1 : p.alpha;
    w.at(p.at, (ctx, sp) => { ctx.save(); ctx.globalAlpha = a * (1 - ph); ctx.strokeStyle = p.col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sp.x, sp.y, 20 + 70 * ph, 0, 7); ctx.stroke();
      ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 22, 0, 7); ctx.fill(); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(sp.x, sp.y, 12, 0, 7); ctx.fill(); ctx.restore(); }); });
  const cam = M.camera({ pos: [look[0], look[1] - dist * .35, dist], look, fov: 50 }, W, H); w.render(c, cam);
  return { w, cam };
};
const project = (cam, p) => cam.project ? cam.project(p) : null;

const counter = (c, t, val, fmt, x, y, size, col, t0 = .2, t1 = 1.4) => { const v = Math.round(val * M.seg(t, t0, t1, 'outCubic')); M.text(c, fmt(v), x, y, { size, weight: 900, align: 'center', color: col }); };
const fmtN = v => v.toLocaleString('en-CA');

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 bears are already falling onto the rink; counter climbing; hook words at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      navyCard(c);
      const z = M.lerp(1.18, 1, M.seg(t, 0, 2.2, 'outCubic'));
      const rw = 860 * z, rh = 1120 * z, rx = W / 2 - rw / 2, ry = 700 - (rh - 1120) / 2;
      rink(c, rx, ry, rw, rh);
      rain(c, rx, ry, rw, rh, t + .55, Math.round(M.lerp(60, 420, M.seg(t, 0, sc[0].sceneDur - .6, 'inOutCubic'))), 1.15 * z);
      band(c, 170, 720, .84);
      M.kinetic(c, '25,000+ BEARS ON THE ICE', t, CX, 220, { t0: -.12, size: 132, every: .08, maxW: 900, highlight: ['25,000+', 'bears'] });
      const k = pop(t, .8); if (k > 0) M.chip(c, 'Last one at the Saddledome', CX, 1420, { align: 'center', size: 52, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
  } },
  // S1 WHERE / WHEN: real map push-in to the Saddledome; date + VERIFIED chips
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[1].sceneDur, 'outCubic');
      const { cam } = mapScene(c, t, u, DOME, M.lerp(22000, 3800, u), [{ at: DOME, col: GOLD }]);
      const sp = cam.project ? cam.project([DOME[0], DOME[1], 0]) : { x: CX, y: H * .55 };
      if (sp) M.text(c, 'SADDLEDOME', sp.x, sp.y + 50, { size: 64, weight: 900, align: 'center', color: '#ffffff', alpha: M.seg(t, .6, 1) });
      band(c, 220, 560, .7);
      M.kinetic(c, 'THE LAST ONE HERE', t, CX, 270, { size: 110, every: .07, maxW: 900 });
      const k = pop(t, .9); if (k > 0) M.chip(c, 'Sun Dec 6', 280, 1180, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.evidence(c, 'verified', 680, 1184, { align: 'center', size: 48, alpha: M.seg(t, 1.2, 1.5) });
      const k2 = pop(t, 1.6); if (k2 > 0) M.chip(c, 'Hitmen · final Teddy Bear Toss', CX, 1300, { align: 'center', size: 50, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k2) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S2 THE COUNT: counter slam to exactly 25,189 with bears piling behind
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      c.save(); c.globalAlpha = .35; rain(c, 40, 700, 920, 720, t + 1.2, Math.round(M.lerp(80, 420, M.seg(t, 0, 3, 'outCubic'))), .95); c.restore();
      M.kinetic(c, 'THE COUNT', t, CX, 280, { size: 120, every: .07, maxW: 900 });
      const k = pop(t, .2); if (k > 0) M.chip(c, '1st-period goal', CX, 500, { align: 'center', size: 56, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      const t0 = Math.min(2.0, sc[2].sceneDur * .35);
      if (t > t0 - .1) counter(c, t, 25189, fmtN, CX, 700, 210, GOLD, t0, t0 + 1.6);
      M.text(c, 'stuffed toys', CX, 950, { size: 84, weight: 800, align: 'center', color: '#ffffff', alpha: M.seg(t, t0 + 1.4, t0 + 1.8) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 THE RECORD BOOK: bars to scale
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'THE RECORD BOOK', t, CX, 290, { size: 96, every: .06, maxW: 960 });
      const rows = [[1995, 1323, 'first toss', '#cfd8e3'], [2018, 29635, 'RECORD', GOLD], [2026, 25189, 'last at the Dome', '#ffffff']];
      const max = 29635, x0 = 90, wMax = 860, y0 = 450, step = 220;
      rows.forEach(([yr, v, note, col], i) => { const a0 = .3 + i * (i === 2 ? 1.6 : 1.2) + (i === 2 ? .6 : 0), g = M.seg(t, a0, a0 + 1.0, 'outCubic'), y = y0 + step * i;
        if (g <= 0) return;
        M.text(c, String(yr), x0, y, { size: 64, weight: 900, color: col, alpha: Math.min(1, g * 2) });
        M.rr(c, x0, y + 84, Math.max(16, wMax * v / max * g), 70, 14); c.fillStyle = col; c.fill();
        M.text(c, fmtN(Math.round(v * g)), x0 + 230, y, { size: 64, weight: 900, color: '#ffffff', alpha: Math.min(1, g * 2) });
        if (i === 1) M.chip(c, 'RECORD', 820, y + 20, { align: 'center', size: 48, bg: GOLD, color: '#0b1f3a', alpha: M.seg(t, a0 + .9, a0 + 1.2) });
        else M.text(c, note, x0 + (i === 0 ? 70 : 0), y + 160, { size: 44, weight: 700, color: '#9fb0c8', alpha: M.seg(t, a0 + .6, a0 + 1) }); });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 WHERE THEY GO: flow fan-out to 55+ agencies; one opens to the hospital card
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'WHERE THEY GO', t, CX, 270, { size: 120, every: .07, maxW: 900 });
      const src = [CX, 480]; for (let i = 0; i < 9; i++) bear(c, src[0] - 80 + (i % 3) * 80, src[1] - 40 + Math.floor(i / 3) * 40, 1.4, (i - 4) * .3, i % 2);
      const cols = 8, rws = 7, gx = 150, gy = 590, dx = 100, dy = 56;
      for (let i = 0; i < 56; i++) { const cx = gx + (i % cols) * dx, cy = gy + Math.floor(i / cols) * dy, a = M.seg(t, .4 + i * .02, .7 + i * .02);
        if (a <= 0) continue; const hl = i === 27 && t > 2.2;
        c.save(); c.globalAlpha = a * .5; c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath(); c.moveTo(src[0], src[1] + 70); c.lineTo(M.lerp(src[0], cx, a), M.lerp(src[1] + 70, cy, a)); c.stroke(); c.restore();
        c.save(); c.globalAlpha = a; c.fillStyle = hl ? GOLD : '#7cc4ff'; c.beginPath(); c.arc(cx, cy, hl ? 22 : 16, 0, 7); c.fill(); c.restore(); }
      M.text(c, '55+ local agencies', CX, 958, { size: 68, weight: 900, align: 'center', color: '#ffffff', alpha: M.seg(t, 1.4, 1.8) });
      const p = M.seg(t, 2.4, 2.9, 'outCubic'); if (p > 0) { c.save(); c.globalAlpha = p; c.translate((1 - p) * 300, 0); M.rr(c, 90, 690, 840, 150, 20); c.fillStyle = '#f7f4ec'; c.fill();
        M.text(c, "Alberta Children's Hospital", CX, 728, { size: 60, weight: 900, align: 'center', color: '#0b1f3a', shadow: false, maxW: 800 }); c.restore(); }
      const k = pop(t, 3.4); if (k > 0) M.chip(c, 'From Mon Dec 7', CX, 1068, { align: 'center', size: 52, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 WHAT'S NEXT: map close-up, arrow a block north from the Saddledome to Scotia Place
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[5].sceneDur, 'outCubic'), mid = [(DOME[0] + SP[0]) / 2, (DOME[1] + SP[1]) / 2, 0];
      const k = M.seg(t, .5, 1.8, 'inOutCubic');
      const { cam } = mapScene(c, t, u, mid, M.lerp(2600, 1900, u), [{ at: DOME, col: '#9fb0c8', alpha: M.lerp(1, .55, k) }, { at: SP, col: GOLD, alpha: M.seg(t, 1.6, 2) }]);
      const a = cam.project([DOME[0], DOME[1], 0]), b = cam.project([SP[0], SP[1], 0]);
      if (a && b && k > 0) { const ex = M.lerp(a.x, b.x, k), ey = M.lerp(a.y, b.y, k); c.save(); c.strokeStyle = GOLD; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(a.x, a.y - 30); c.lineTo(ex, ey + 30); c.stroke();
        if (k > .95) { c.fillStyle = GOLD; c.beginPath(); c.moveTo(ex, ey + 6); c.lineTo(ex - 26, ey + 46); c.lineTo(ex + 26, ey + 46); c.fill(); } c.restore();
        M.text(c, 'a block north', Math.max(a.x, b.x) + 60, (a.y + b.y) / 2 - 30, { size: 52, weight: 800, color: '#ffffff', alpha: M.seg(t, 1.2, 1.6) }); }
      if (a) M.text(c, 'SADDLEDOME', a.x, a.y + 44, { size: 56, weight: 900, align: 'center', color: '#cfd8e3' });
      if (b) M.text(c, 'SCOTIA PLACE', b.x, b.y - 130, { size: 72, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, 1.6, 2) });
      band(c, 220, 520, .7);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 270, { size: 120, every: .07, maxW: 900 });
      const k2 = pop(t, 2.0); if (k2 > 0) M.chip(c, 'Next season', CX, 540, { align: 'center', size: 56, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k2) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S6 CLOSER
  { dur: sc[6].sceneDur, draw: (c, t) => { navyCard(c); M.closer(c, 'Have you ever thrown a bear? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .3; c.save(); c.translate(0, 810); M.followPill(c, (t - mid) / 2, W, H); c.restore(); // pill sits above the captions in S3, before the 2026 row appears (S3 +4.1 s)
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.2, sfx: 'pop', gain: -15 }, { t: 0.5, sfx: 'pop', gain: -15 }, { t: 0.8, sfx: 'click', gain: -14 }, { t: 1.1, sfx: 'pop', gain: -16 }, { t: 1.5, sfx: 'pop', gain: -16 }, { t: 0.3, sfx: 'ticks', dur: 2.0, gain: -20 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .6, sfx: 'ping', gain: -13 }, { t: sc[1].sceneStart + .9, sfx: 'click', gain: -13 }, { t: sc[1].sceneStart + 1.2, sfx: 'stamp', gain: -14 }, { t: sc[1].sceneStart + 1.6, sfx: 'pop', gain: -13 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .2, sfx: 'pop', gain: -12 }, { t: sc[2].sceneStart + Math.min(2.0, sc[2].sceneDur * .35), sfx: 'ticks', dur: 1.6, gain: -17 }, { t: sc[2].sceneStart + Math.min(2.0, sc[2].sceneDur * .35) + 1.6, sfx: 'stamp', gain: -12 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .3, sfx: 'pop', gain: -13 }, { t: sc[3].sceneStart + 1.5, sfx: 'pop', gain: -13 }, { t: sc[3].sceneStart + 2.4, sfx: 'stamp', gain: -13 }, { t: sc[3].sceneStart + 3.5, sfx: 'pop', gain: -13 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[4].sceneStart + .5, sfx: 'ticks', dur: 1.1, gain: -19 }, { t: sc[4].sceneStart + 2.4, sfx: 'shutter', gain: -14 }, { t: sc[4].sceneStart + 3.4, sfx: 'pop', gain: -13 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart + .5, sfx: 'whoosh', gain: -18 }, { t: sc[5].sceneStart + 1.7, sfx: 'ping', gain: -12 }, { t: sc[5].sceneStart + 2.0, sfx: 'pop', gain: -13 },
  { t: sc[6].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
