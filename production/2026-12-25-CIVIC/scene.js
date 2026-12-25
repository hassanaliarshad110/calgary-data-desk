/* 2026-12-25 CIVIC · "Alberta government data breach: what to know" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (evidence chips, attributed document card, site map of City Hall from the City boundaries);
 * Data Explainer counter + person-icon field; Storyteller full-bleed push through a wall of record cards.
 * Motif: the personal record card. Cards are blank illustrations (grey bars, no real data). Breach = red; safe/official = teal.
 * Facts: claims C1-C12 of packages/2026-12-25-CIVIC-alberta-data-breach.md (audit APPROVED, round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DUR = (P.dur ? String(P.dur).split(',').map(Number) : null) || [3.2, 5.0, 4.0, 5.4, 5.6, 6.0, 6.4, 4.6];
const TEXT = [
  "Was your information in Alberta's government data breach?",
  'The province says someone broke into its systems, stole information and posted some online.',
  'Up to about three hundred and fifty thousand people could be affected.',
  'It may include names, birth dates, addresses, health care numbers and social insurance numbers.',
  "If it confirms you're affected, the province says it will contact you directly and offer credit monitoring.",
  "It says it won't call, text or email about the breach for your social insurance number or banking information.",
  "In Calgary, a councillor says city officials were asked to report on the City's own cybersecurity on January twelfth.",
  'Have you checked your accounts? Yes or no? Drop your thoughts below.',
];
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: P.gap ? Number(P.gap) : .12, tail: P.tail ? Number(P.tail) : 1.3 });
const sc = S.scenes, D = i => sc[i].sceneDur;
window.TOTAL = S.total;
const GOLD = '#f2b632', RED = '#ff5a4e', TEAL = '#2bd4b8', BLUE = '#4aa8ff', NAVY = '#0b1f3a', INK = '#05080f';
const SRC = 'Source: Government of Alberta, alberta.ca/cybersecurity-incident (updated Dec. 22, 2026)';
const SRC6 = 'Source: LiveWire Calgary, Dec. 23, 2026 · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const L = (a, b, t) => M.seg(t, a, b, 'linear'), pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const band = (c, y0, y1, a = .62) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(5,8,15,0)'); g.addColorStop(.15, `rgba(5,8,15,${a})`); g.addColorStop(.85, `rgba(5,8,15,${a})`); g.addColorStop(1, 'rgba(5,8,15,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s = SRC) => M.source(c, s, 60, 1455, { size: 22, maxW: 900 });
const illus = c => M.source(c, 'illustration', 60, 1500, { size: 24 });
const bg = (c, col = 'rgba(255,90,78,.22)', cy = 1000) => { c.fillStyle = INK; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(CX, cy, 0, CX, cy, 1100); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2; for (let y = 0; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } for (let x = 0; x < W; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } c.restore(); };

// ---- a blank record card (illustration: label stubs + grey value bars, never real data)
const card = (c, x, y, w, h, o = {}) => { c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.globalAlpha = o.a == null ? 1 : o.a;
  c.fillStyle = o.red ? '#ffe9e6' : '#eef3fa'; M.rr(c, -w / 2, -h / 2, w, h, w * .06); c.fill();
  c.fillStyle = o.red ? RED : NAVY; M.rr(c, -w / 2, -h / 2, w, h * .2, w * .06); c.fill(); c.fillRect(-w / 2, -h / 2 + h * .12, w, h * .08);
  c.fillStyle = '#b9c6d8'; c.beginPath(); c.arc(-w * .3, h * .08, w * .12, 0, 7); c.fill();
  c.fillStyle = '#c9d3e1'; for (let i = 0; i < 3; i++) M.rr(c, -w * .1, -h * .08 + i * h * .17, w * (.5 - i * .08), h * .08, h * .03), c.fill();
  c.restore(); };
// ---- wall of cards rushing toward the camera; some fly up and away (stolen)
const wall = (c, t, o = {}) => { const q = M.rng(7), N = 70, speed = o.speed == null ? 1 : o.speed;
  const items = []; for (let i = 0; i < N; i++) items.push({ x: q() * 2 - 1, y: q() * 2 - 1, z0: q(), red: q() < .22, rot: (q() - .5) * .5, fly: q() });
  items.forEach(it => { it.z = ((it.z0 + t * .16 * speed) % 1); }); items.sort((a, b) => a.z - b.z);
  items.forEach(it => { const s = .25 + it.z * it.z * 2.6, X = CX + it.x * 620 * s, Y = 960 + it.y * 900 * s - (it.red && o.steal ? o.steal * (300 + it.fly * 900) : 0);
    card(c, X, Y, 230 * s, 150 * s, { rot: it.rot, red: it.red && o.redOn, a: Math.min(1, it.z * 3) * (1 - Math.max(0, it.z - .85) / .15) * (o.dim || 1) }); }); };
// ---- padlock (closed -> open)
const lock = (c, x, y, s, open, col = RED) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 26; c.strokeStyle = col; c.lineCap = 'round';
  c.save(); c.translate(-55, -40); c.rotate(-open * .7); c.translate(55, 40 - open * 40); c.beginPath(); c.arc(0, -60, 70, Math.PI, 0); c.lineTo(70, -40); c.moveTo(-70, -60); c.lineTo(-70, -40); c.stroke(); c.restore();
  c.fillStyle = col; M.rr(c, -110, -50, 220, 170, 26); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(0, 15, 22, 0, 7); c.fill(); c.fillRect(-8, 15, 16, 50); c.restore(); };
// ---- stamp slam
const stamp = (c, s, t, t0, y, col = RED, size = 120) => { const p = M.seg(t, t0, t0 + .22, 'outCubic'); if (p <= 0) return; c.save(); c.translate(CX, y); c.rotate(-.1); const z = M.lerp(2.2, 1, p); c.scale(z, z); c.globalAlpha = Math.min(1, p * 1.6);
  c.font = M.font(size, 900); const w = c.measureText(s).width + 80; c.lineWidth = 14; c.strokeStyle = col; M.rr(c, -w / 2, -size * .75, w, size * 1.5, 18); c.fillStyle = 'rgba(20,4,8,.6)'; c.fill(); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 6); c.restore(); };
// ---- icons for the chain
const server = (c, x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 3; i++) { c.fillStyle = col; M.rr(c, -80, -95 + i * 65, 160, 55, 10); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(50, -68 + i * 65, 9, 0, 7); c.fill(); c.fillRect(-60, -73 + i * 65, 60, 10); } c.restore(); };
const cloudUp = (c, x, y, s, col) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.arc(-40, 10, 45, 0, 7); c.arc(15, -20, 60, 0, 7); c.arc(65, 15, 40, 0, 7); c.fill(); c.fillRect(-40, 10, 105, 45);
  c.strokeStyle = INK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 40); c.lineTo(12, -25); c.moveTo(-15, 0); c.lineTo(12, -28); c.lineTo(39, 0); c.stroke(); c.restore(); };
// ---- person icon
const person = (c, x, y, s, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y - 11 * s, 8 * s, 0, 7); c.fill(); c.beginPath(); c.arc(x, y + 12 * s, 13 * s, Math.PI, 0); c.fill(); };
// ---- envelope
const envelope = (c, x, y, s, open) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#eef3fa'; M.rr(c, -230, -150, 460, 300, 24); c.fill();
  c.strokeStyle = '#9fb0c8'; c.lineWidth = 8; c.beginPath(); c.moveTo(-230, 150); c.lineTo(0, -10); c.lineTo(230, 150); c.stroke();
  c.save(); c.translate(0, -150); c.scale(1, 1 - 2 * open); c.fillStyle = '#d6dfeb'; c.beginPath(); c.moveTo(-230, 0); c.lineTo(0, 170); c.lineTo(230, 0); c.closePath(); c.fill(); c.restore();
  c.fillStyle = TEAL; c.beginPath(); c.arc(170, -95, 38, 0, 7); c.fill(); c.restore(); };
// ---- crossed-out channel tile
const channel = (c, x, y, label, t0, t) => { const a = M.seg(t, t0 - .2, t0), k = M.seg(t, t0 + .25, t0 + .5, 'outCubic'); c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(255,255,255,.09)'; M.rr(c, x - 135, y - 120, 270, 240, 36); c.fill(); M.text(c, label, x, y + 75, { size: 52, weight: 800, align: 'center', color: '#fff' });
  c.strokeStyle = '#cfd9e6'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round';
  if (label === 'CALL') { c.beginPath(); c.arc(x, y - 25, 45, Math.PI * .75, Math.PI * 2.25); c.stroke(); }
  else if (label === 'TEXT') { M.rr(c, x - 55, y - 70, 110, 80, 18); c.stroke(); c.beginPath(); c.moveTo(x - 30, y + 10); c.lineTo(x - 40, y + 30); c.lineTo(x - 5, y + 10); c.stroke(); }
  else { c.strokeRect(x - 60, y - 65, 120, 80); c.beginPath(); c.moveTo(x - 60, y - 65); c.lineTo(x, y - 20); c.lineTo(x + 60, y - 65); c.stroke(); }
  if (k > 0) { c.strokeStyle = RED; c.lineWidth = 20; c.beginPath(); c.moveTo(x - 95 , y - 95); c.lineTo(x - 95 + 190 * k, y - 95 + 190 * k); c.moveTo(x + 95, y - 95); c.lineTo(x + 95 - 190 * k, y - 95 + 190 * k); c.stroke(); }
  c.restore(); };

const SITE = M.geo.lm('Calgary Municipal Building') || [600, 150, 0];
const STAMP_T = 1.5;
const FIELDS = ['NAME', 'DATE OF BIRTH', 'ADDRESS', 'ALBERTA HEALTH CARE NO.', 'SOCIAL INSURANCE NO.'];
const ASKS = ['SIN', 'Banking info', 'Passwords'];

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: push through the wall of record cards; padlock snaps open; stamp
  { dur: D(0), trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      bg(c, 'rgba(255,90,78,.26)', 1050); wall(c, t + 2, { speed: 1.6, redOn: true });
      const op = M.seg(t, .9, 1.3, 'outBack'); c.save(); c.globalAlpha = .95; lock(c, CX, 1080, 1.0 + .05 * Math.sin(t * 6), op); c.restore();
      band(c, 150, 820, .66);
      M.kinetic(c, 'WAS YOUR', t, CX, 230, { t0: -.3, size: 150, maxW: 960 }); M.kinetic(c, 'DATA', t, CX, 395, { t0: -.15, size: 150, maxW: 960 }); M.kinetic(c, 'TAKEN?', t, CX, 570, { t0: .02, size: 200, maxW: 960, color: RED });
      stamp(c, 'DATA BREACH', t, STAMP_T, 1060, RED, 110);
      const k = pop(t, 2.0); if (k > 0) M.chip(c, 'Government of Alberta systems', CX, 790, { align: 'center', size: 50, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); } },
  // S1 WHAT HAPPENED: got in -> stole -> posted online
  { dur: D(1), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(1); bg(c, 'rgba(74,168,255,.18)', 1000); wall(c, t + 5, { speed: .4, dim: .25 });
      band(c, 200, 560, .7); M.kinetic(c, 'WHAT HAPPENED', t, CX, 260, { size: 120, every: .08, maxW: 960, color: GOLD });
      const steps = [['GOT IN', 0], ['STOLE DATA', 1], ['POSTED ONLINE', 2]];
      steps.forEach(([s, i]) => { const t0 = .5 + i * d * .26, a = M.seg(t, t0 - .25, t0), k = pop(t, t0), y = 620 + i * 180, on = t > t0;
        c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,.08)'; M.rr(c, 70, y - 78, 880, 156, 34); c.fill();
        if (i < 2) { c.strokeStyle = on ? RED : '#46536a'; c.lineWidth = 10; c.setLineDash([18, 14]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(180, y + 78); c.lineTo(180, y + 102); c.stroke(); c.setLineDash([]); }
        const sz = Math.min(1, Math.max(.01, k));
        if (i === 0) server(c, 180, y + 5, .75 * sz, on ? RED : '#8fa0b8'); else if (i === 1) lock(c, 180, y + 10, .5 * sz, 1, on ? RED : '#8fa0b8'); else cloudUp(c, 175, y + 10, .95 * sz, on ? RED : '#8fa0b8');
        M.text(c, s, 290, y, { size: 84, weight: 900, base: 'middle', maxW: 650, color: on ? '#fff' : '#9fb0c8' }); c.restore(); });
      const k = pop(t, d * .82); if (k > 0) M.chip(c, 'Reported to the province Dec. 12, 2026', CX, 1150, { align: 'center', size: 48, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      src(c); } },
  // S2 HOW MANY: counter + field of people
  { dur: D(2), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(2); bg(c, 'rgba(242,182,50,.14)', 900);
      const p = M.seg(t, .2, d * .62, 'outCubic'), cols = 14, rows = 8, s = 2.2, gx = CX - (cols - 1) * 33, gy = 620;
      for (let i = 0; i < cols * rows; i++) { const x = gx + (i % cols) * 66, y = gy + Math.floor(i / cols) * 62, on = i < Math.round(cols * rows * p); person(c, x, y, s, on ? GOLD : 'rgba(143,160,184,.25)'); }
      band(c, 170, 560, .8);
      M.text(c, 'UP TO ABOUT', CX, 230, { size: 64, weight: 800, align: 'center', color: '#d9e2ee', alpha: M.seg(t, 0, .3) });
      M.counter(c, 350000, p, CX, 300, { size: 190, weight: 900, color: '#ffffff', decimals: 0 });
      M.text(c, 'PEOPLE COULD BE AFFECTED', CX, 515, { size: 64, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .4, .7), maxW: 940 });
      const k = pop(t, d * .65); if (k > 0) { band(c, 1090, 1200, .85); M.evidence(c, 'estimate', CX - 380, 1145, { size: 48, alpha: Math.min(1, k) }); M.text(c, 'could go up or down', CX - 70, 1147, { size: 50, weight: 700, base: 'middle', color: '#fff', alpha: Math.min(1, k) }); }
      M.source(c, 'icons: illustration, not to scale', 60, 1500, { size: 24 }); src(c); } },
  // S3 WHAT WAS TAKEN: the record card, fields light up
  { dur: D(3), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(3); bg(c, 'rgba(255,90,78,.16)', 900); wall(c, t + 9, { speed: .3, dim: .18 });
      band(c, 190, 470, .7); M.kinetic(c, 'MAY INCLUDE', t, CX, 250, { size: 130, every: .08, maxW: 960, color: '#fff' });
      const z = 1 + .03 * L(0, d, t); c.save(); c.translate(CX, 815); c.scale(z, z); c.translate(-CX, -815);
      c.fillStyle = '#eef3fa'; M.rr(c, 60, 470, 900, 640, 40); c.fill(); c.fillStyle = NAVY; M.rr(c, 60, 470, 900, 100, 40); c.fill(); c.fillRect(60, 530, 900, 40);
      M.text(c, 'PERSONAL RECORD (illustration)', 100, 520, { size: 36, weight: 800, base: 'middle', color: '#fff', shadow: false });
      FIELDS.forEach((f, i) => { const t0 = .45 + i * d * .14, on = M.seg(t, t0, t0 + .25), y = 592 + i * 100;
        c.fillStyle = `rgba(255,90,78,${.9 * on})`; M.rr(c, 85, y, 850, 88, 18); c.fill();
        M.text(c, f, 110, y + 10, { size: 48, weight: 900, color: on > .5 ? '#fff' : '#33435c', shadow: false, maxW: 800 });
        c.fillStyle = on > .5 ? 'rgba(255,255,255,.55)' : '#c9d3e1'; M.rr(c, 110, y + 66, 500 - i * 40, 12, 6); c.fill(); });
      c.restore();
      const k = pop(t, d * .82); if (k > 0) M.chip(c, 'What was taken is different for each person', CX, 1150, { align: 'center', size: 46, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      src(c); } },
  // S4 WHAT HAPPENS NEXT: the province contacts you; credit monitoring
  { dur: D(4), trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const d = D(4); bg(c, 'rgba(43,212,184,.18)', 800);
      const yIn = M.lerp(-500, 650, M.seg(t, .1, .9, 'outCubic')); envelope(c, CX, yIn, .7, M.seg(t, 1.1, 1.6));
      band(c, 200, 470, .7); M.kinetic(c, 'IF CONFIRMED AFFECTED:', t, CX, 260, { size: 92, every: .07, maxW: 960, color: TEAL });
      [['The province contacts you directly', .35], ['Credit monitoring + identity protection (through Equifax)', .6]].forEach(([s, f], i) => { const t0 = d * f, k = pop(t, t0), y = 900 + i * 170;
        if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = 'rgba(255,255,255,.1)'; M.rr(c, 70, y - 72, 880, 150, 30); c.fill();
        c.strokeStyle = TEAL; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(110, y + 8); c.lineTo(135, y + 33); c.lineTo(180, y - 20); c.stroke();
        M.text(c, s, 215, y + 10, { size: 54, weight: 800, base: 'middle', maxW: 700, color: '#fff' }); c.restore(); });
      illus(c); src(c); } },
  // S5 SCAM WARNING: it won't call, text or email about the breach for these
  { dur: D(5), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(5); bg(c, 'rgba(255,90,78,.14)', 1000);
      band(c, 180, 560, .7); M.kinetic(c, 'ABOUT THIS BREACH,', t, CX, 240, { size: 96, every: .07, maxW: 960, color: GOLD }); M.kinetic(c, "IT WON'T ASK FOR:", t, CX, 380, { t0: .25, size: 110, every: .07, maxW: 960 });
      ['CALL', 'TEXT', 'EMAIL'].forEach((s, i) => channel(c, CX - 300 + i * 300, 680, s, .6 + i * .35, t));
      ASKS.forEach((s, i) => { const t0 = d * .42 + i * .3, k = pop(t, t0); if (k <= 0) return; M.chip(c, s, [160, 440, 790][i], 905, { align: 'center', size: 50, bg: RED, color: '#fff', alpha: Math.min(1, k) }); });
      const k = pop(t, d * .72); if (k > 0) { band(c, 990, 1190, .8); M.text(c, "Unexpected message? Don't share", CX, 1045, { size: 58, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, k), maxW: 940 }); M.text(c, 'your information', CX, 1115, { size: 58, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, k) }); }
      src(c); } },
  // S6 CALGARY: real map dive to City Hall, report Jan. 12
  { dur: D(6), trans: { kind: 'zoom', dur: .4 }, draw: (c, t) => {
      const d = D(6), w = M.world({ sky: 'blueprint', fog: false });
      M.geo.addBase(w, { buildings: true, wards: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#2a6aa8', road: '#5d86b3', motorway: '#9cc3ea' }, lineAlpha: .5 });
      M.pin(w, SITE, 'Calgary City Hall', { p: M.seg(t, d * .45, d * .6, 'linear'), color: GOLD });
      const cam = M.camera(M.moves.dive(SITE, M.seg(t, 0, d * .85, 'inOutCubic'), { h0: 16000, h1: 900, back0: 1, back1: 1300, ahead: 0 }), W, H); w.render(c, cam);
      band(c, 180, 560, .72); M.kinetic(c, 'CALGARY:', t, CX, 240, { size: 110, every: .08, maxW: 960, color: GOLD }); M.kinetic(c, 'CITY CYBER REPORT', t, CX, 380, { t0: .3, size: 110, every: .07, maxW: 960 });
      const k1 = pop(t, d * .5), k2 = pop(t, d * .68);
      if (k1 > 0) M.chip(c, 'Executive Committee · Jan. 12', CX, 640, { align: 'center', size: 58, bg: GOLD, color: NAVY, alpha: Math.min(1, k1) });
      if (k2 > 0) M.chip(c, "Per Ward 1 Coun. Kim Tyers's media release", CX, 745, { align: 'center', size: 44, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k2) });
      src(c, SRC6); } },
  // S7 CLOSER: one-word question over dimmed cards, no end card
  { dur: D(7), draw: (c, t) => { bg(c, 'rgba(43,212,184,.12)', 1000); wall(c, t + 14, { speed: .25, dim: .35 }); c.fillStyle = 'rgba(6,14,28,.6)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you checked your accounts? Yes or no?', L(0, D(7), t), W, H, { highlight: ['yes', 'no'], accent: TEAL }); } },
], overlay: (c, t) => {
  const pill = (t - sc[4].sceneStart + 1.9) / 2; // Follow pill ends as S4 begins
  if (t > sc[1].sceneStart + .4 && !(pill > 0 && pill < 1) && t < sc[7].sceneStart) M.header(c, window.LOGO, W, H);
  if (t < sc[7].sceneStart) M.caption(c, S.captionAt(t), W, H);
  c.save(); c.translate(0, -100); M.followPill(c, pill, W, H); c.restore();
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening, key text inside the centre 1080x1350)
if (P.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: c => {
  bg(c, 'rgba(255,90,78,.3)', 1050); wall(c, 2.6, { speed: 1.6, redOn: true }); lock(c, 540, 1100, 1.2, 1); band(c, 300, 900, .7);
  M.text(c, 'WAS YOUR', 540, 350, { size: 170, weight: 900, align: 'center' }); M.text(c, 'DATA', 540, 520, { size: 170, weight: 900, align: 'center' }); M.text(c, 'TAKEN?', 540, 700, { size: 200, weight: 900, align: 'center', color: RED });
  stamp(c, 'ALBERTA DATA BREACH', 1, 0, 1390, RED, 70);
  M.rr(c, 300, 1500 + 20, 480, 100, 50); c.fillStyle = 'rgba(11,31,58,.94)'; c.fill(); if (window.LOGO) c.drawImage(window.LOGO, 335, 1533, 74, 74); M.text(c, 'Calgary Insight', 428, 1570, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart;
window.CUES = [
  { t: 0, sfx: 'thud', gain: -9 }, { t: 0, sfx: 'ticks', dur: 1.4, gain: -18 }, { t: .95, sfx: 'pop', gain: -12 }, { t: STAMP_T, sfx: 'stamp', gain: -9 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, ...[0, 1, 2].map(i => ({ t: s(1) + .5 + i * D(1) * .26, sfx: 'pop', gain: -13 })), { t: s(1) + D(1) * .82, sfx: 'pop', gain: -14 },
  { t: s(2) + .2, sfx: 'ticks', dur: D(2) * .55, gain: -20 }, { t: s(2) + D(2) * .62, sfx: 'thud', gain: -11 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -13 }, ...FIELDS.map((_, i) => ({ t: s(3) + .45 + i * D(3) * .14, sfx: 'pop', gain: -15 })),
  { t: s(4) - .2, sfx: 'whoosh', gain: -13 }, { t: s(4) + D(4) * .35, sfx: 'ping', gain: -15 }, { t: s(4) + D(4) * .6, sfx: 'ping', gain: -15 },
  { t: s(5) - .2, sfx: 'whoosh', gain: -13 }, ...[0, 1, 2].map(i => ({ t: s(5) + .85 + i * .35, sfx: 'stamp', gain: -16 })),
  { t: s(6) - .2, sfx: 'whoosh', gain: -12 }, { t: s(6) + D(6) * .5, sfx: 'pop', gain: -13 },
  { t: s(7) - .1, sfx: 'whoosh', gain: -14 },
];
