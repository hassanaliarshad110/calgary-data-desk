/* 2026-12-23 CIVIC · "A scam call that sounds like Calgary's police chief" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (evidence chips, police-warning card, checklist); Data Explainer counter + unit grid; Storyteller full-frame call screen.
 * Motif: the ringing phone. Every scene is the phone's own screen, full bleed (no drawn phone outline). Fake call = red; safe call back = blue/green.
 * The waveform and call screens are illustrations (labelled). No real voice, likeness, logo or badge.
 * Facts: claims C1-C7 of packages/2026-12-23-CIVIC-police-chief-ai-voice-scam.md (audit APPROVED, round 3).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --param dur=a,b,... --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DUR = (P.dur ? String(P.dur).split(',').map(Number) : null) || [3.649, 4.664, 3.357, 4.757, 8.043, 3.654, 5.797, 3.477, 4.768];
const TEXT = [
  "Calgary, this call sounds like the police chief. It isn't her.",
  'Police say scammers are using an AI voice that imitates Chief Katie McLellan.',
  'The calls appeared to come from the police non-emergency number.',
  'One person was persuaded to move money into a cryptocurrency account, police say.',
  'So far this year, police have had sixty-one reports of police impersonation scams, with about one point one million dollars lost.',
  'Police say officers will never ask for money or cryptocurrency.',
  "Got a call like this? Ask for the officer's full name, regimental number and case file number.",
  'Then hang up, and call the non-emergency line yourself to check.',
  'Have you had a call like this? Yes or no? Drop your thoughts below.',
];
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: P.gap ? Number(P.gap) : .15, tail: P.tail ? Number(P.tail) : 1.3 });
const sc = S.scenes, D = i => sc[i].sceneDur;
window.TOTAL = S.total;
const GOLD = '#f2b632', RED = '#ff5a4e', BLUE = '#4aa8ff', GREEN = '#3ccf7a', NAVY = '#0b1f3a';
const SRC = 'Sources: Calgary police via LiveWire Calgary, Calgary Herald, The Canadian Press · Dec 22-23, 2026';
const L = (a, b, t) => M.seg(t, a, b, 'linear'), pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const band = (c, y0, y1, a = .62) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const illus = (c, s = 'illustration') => M.source(c, s, 60, 1500, { size: 24 });
const src = c => M.source(c, SRC, 60, 1455, { size: 22, maxW: 900 });

// ---- phone handset glyph
const handset = (c, x, y, s, col, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col;
  c.beginPath(); c.moveTo(-34, -30); c.quadraticCurveTo(-46, 0, -34, 30); c.lineTo(-22, 40); c.quadraticCurveTo(-12, 44, -8, 34); c.lineTo(-4, 18); c.quadraticCurveTo(-2, 10, -10, 6); c.lineTo(-16, 2);
  c.quadraticCurveTo(-18, 0, -16, -2); c.lineTo(-10, -6); c.quadraticCurveTo(-2, -10, -4, -18); c.lineTo(-8, -34); c.quadraticCurveTo(-12, -44, -22, -40); c.closePath(); c.fill(); c.restore(); };
// ---- full-bleed call screen. mode: fake | safe | calm ; ring 0..1 ; cy = caller circle centre
const callScreen = (c, t, o = {}) => {
  const mode = o.mode || 'fake', cy = o.cy || 1000, ring = o.ring == null ? 1 : o.ring;
  const top = mode === 'fake' ? '#3a0d12' : mode === 'safe' ? '#06283a' : '#0a1426', mid = mode === 'fake' ? '#1a0a14' : mode === 'safe' ? '#0a1c2e' : '#081020';
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(.55, mid); g.addColorStop(1, '#05070d'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const glow = c.createRadialGradient(CX, cy, 0, CX, cy, 900); glow.addColorStop(0, mode === 'fake' ? 'rgba(255,90,78,.38)' : mode === 'safe' ? 'rgba(60,207,122,.30)' : 'rgba(74,168,255,.18)'); glow.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = glow; c.fillRect(0, 0, W, H);
  const col = mode === 'fake' ? RED : mode === 'safe' ? GREEN : BLUE;
  for (let k = 0; k < 5; k++) { const u = ((t * .9 + k / 5) % 1); c.save(); c.globalAlpha = ring * (1 - u) * .55; c.strokeStyle = col; c.lineWidth = 10 * (1 - u) + 2; c.beginPath(); c.arc(CX, cy, 200 + u * 620, 0, 7); c.stroke(); c.restore(); }
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 50; c.fillStyle = mode === 'fake' ? '#5b1b22' : mode === 'safe' ? '#14513a' : '#1c2f4c'; c.beginPath(); c.arc(CX, cy, 190, 0, 7); c.fill(); c.restore();
  c.save(); c.lineWidth = 10; c.strokeStyle = col; c.beginPath(); c.arc(CX, cy, 190, 0, 7); c.stroke(); c.restore();
  const wob = ring * .22 * Math.sin(t * 38) * (Math.sin(t * 5) > 0 ? 1 : .2); handset(c, CX, cy, 3.1, '#ffffff', -.6 + wob);
  // answer / decline buttons near the bottom edge, as on a real phone (decoration below the caption area)
  if (o.buttons !== false) { [[CX - 250, RED, 2.3], [CX + 250, GREEN, -.6]].forEach(([x, bc, rot]) => { c.save(); c.globalAlpha = o.btnAlpha == null ? 1 : o.btnAlpha; c.fillStyle = bc; c.beginPath(); c.arc(x, 1700, 105, 0, 7); c.fill(); handset(c, x, 1700, 1.5, '#fff', rot); c.restore(); }); }
};
const callerName = (c, t, y, a = 1, glitch = 0) => {
  const j = glitch * (Math.sin(t * 61) > .3 ? 1 : 0); c.save(); c.globalAlpha = a;
  if (j) { M.text(c, 'Calgary Police', CX + 10, y, { size: 110, weight: 800, align: 'center', color: 'rgba(74,168,255,.7)', shadow: false }); M.text(c, 'Calgary Police', CX - 10, y, { size: 110, weight: 800, align: 'center', color: 'rgba(255,90,78,.7)', shadow: false }); }
  M.text(c, 'Calgary Police', CX, y, { size: 110, weight: 800, align: 'center' }); M.text(c, 'non-emergency', CX, y + 130, { size: 70, weight: 600, align: 'center', color: '#d9e2ee' }); c.restore(); };
// ---- stamp slam
const stamp = (c, s, t, t0, y, col = RED, size = 132) => { const p = M.seg(t, t0, t0 + .22, 'outCubic'); if (p <= 0) return; c.save(); c.translate(CX, y); c.rotate(-.12); const z = M.lerp(2.2, 1, p); c.scale(z, z); c.globalAlpha = Math.min(1, p * 1.6);
  c.font = M.font(size, 900); const w = c.measureText(s).width + 80; c.lineWidth = 14; c.strokeStyle = col; M.rr(c, -w / 2, -size * .75, w, size * 1.5, 18); c.fillStyle = 'rgba(20,4,8,.55)'; c.fill(); c.stroke();
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 6); c.restore(); };
// ---- waveform (illustration of a synthetic voice)
const wave = (c, t, glitch) => {
  c.fillStyle = '#05080f'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(CX, 1000, 0, CX, 1000, 900); g.addColorStop(0, 'rgba(255,90,78,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2; for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
  const N = 72, bw = W / N; for (let i = 0; i < N; i++) { const x = i * bw, env = Math.sin(Math.PI * i / N), base = env * (180 + 140 * Math.sin(i * .5 + t * 7) * Math.sin(i * .13 + t * 3));
    const gj = glitch * (Math.sin(i * 12.9 + Math.floor(t * 14) * 3.1) > .55 ? 1 : 0), h = Math.abs(base) + 20 + gj * 260 * env, col = gj ? RED : M.blend('#4aa8ff', '#ff5a4e', glitch * env).map(Math.round);
    c.fillStyle = typeof col === 'string' ? col : `rgb(${col.join(',')})`; M.rr(c, x + 2, 1000 - h / 2 + (gj ? 30 * Math.sin(t * 50 + i) : 0), bw - 5, h, 6); c.fill(); }
  const sx = (t * 420) % (W + 200) - 100; const sg = c.createLinearGradient(sx - 80, 0, sx + 80, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.35)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sg; c.fillRect(sx - 80, 640, 160, 720);
};
// ---- coins into a generic crypto wallet (no brand symbol)
const coinsScene = (c, t, d) => {
  c.fillStyle = '#060a14'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(CX, 1000, 0, CX, 1000, 1000); g.addColorStop(0, 'rgba(242,182,50,.20)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const wx = CX, wy = 900, z = 1 + .05 * L(0, d, t);
  c.save(); c.translate(wx, wy); c.scale(z, z); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#1d2a44'; M.rr(c, -230, -170, 460, 340, 40); c.fill(); c.shadowBlur = 0;
  c.lineWidth = 8; c.strokeStyle = GOLD; M.rr(c, -230, -170, 460, 340, 40); c.stroke(); c.fillStyle = '#2b3c5e'; M.rr(c, 90, -60, 170, 120, 30); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(150, 0, 22, 0, 7); c.fill();
  // chain-link motif = "digital"
  c.strokeStyle = BLUE; c.lineWidth = 12; [-120, -20].forEach(x => { M.rr(c, x - 60, -38, 110, 76, 38); c.stroke(); }); c.restore();
  const q = M.rng(17); for (let i = 0; i < 26; i++) { const ph = q(), u = ((t * .7 + ph) % 1), sx = 80 + q() * 860, sy = 1650 + q() * 200, X = M.lerp(sx, wx, M.ease.inOutCubic(u)), Y = M.lerp(sy, wy, M.ease.inOutCubic(u)) - 220 * Math.sin(Math.PI * u), r = 46 * (1 - .6 * u);
    if (t < .25 && u > .6) continue; c.save(); c.globalAlpha = Math.min(1, (1 - u) * 3); c.fillStyle = GOLD; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.strokeStyle = '#9a6d0a'; c.lineWidth = 5; c.stroke(); c.fillStyle = '#7a5306'; c.font = M.font(r * 1.2, 900); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', X, Y + 2); c.restore(); }
};
// ---- grid of 61 phone icons lighting up
const grid = (c, t, p) => { const cols = 11, rows = 6, s = 78, gx = CX - (cols * s) / 2, gy = 575; for (let i = 0; i < cols * rows; i++) { if (i >= 61) continue; const x = gx + (i % cols) * s + s / 2, y = gy + Math.floor(i / cols) * s + s / 2, on = i < Math.round(61 * p);
    c.save(); c.globalAlpha = on ? 1 : .22; c.fillStyle = on ? RED : '#8fa0b8'; c.beginPath(); c.arc(x, y, 31, 0, 7); c.fill(); handset(c, x, y, .52, on ? '#fff' : '#1a2233', -.6); c.restore(); } };
// ---- checklist
const ITEMS = ['Full name', 'Regimental number', 'Case file number'];
const check = (c, t, d) => { ITEMS.forEach((s, i) => { const t0 = .6 + i * d * .2, a = M.seg(t, t0 - .2, t0), k = pop(t, t0, t0 + .3), y = 560 + i * 230;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,.08)'; M.rr(c, 70, y - 20, 880, 190, 30); c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; M.rr(c, 110, y + 25, 100, 100, 20); c.stroke();
  if (k > 0) { c.save(); c.translate(160, y + 75); c.scale(Math.min(1.2, k), Math.min(1.2, k)); c.strokeStyle = GREEN; c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-32, 0); c.lineTo(-8, 26); c.lineTo(38, -30); c.stroke(); c.restore(); }
  M.text(c, s, 250, y + 75, { size: 84, weight: 800, base: 'middle', maxW: 680 }); c.restore(); }); };

const STAMP_T = P.stamp ? Number(P.stamp) : 1.55;
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  { dur: D(0), trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const z = 1.0 + .08 * L(0, D(0), t), sh = 6 * (Math.sin(t * 5) > 0 ? 1 : .3) * (1 - M.seg(t, STAMP_T, STAMP_T + .4));
      c.save(); c.translate(540 + sh * Math.sin(t * 90), 960 + sh * Math.cos(t * 77)); c.scale(z, z); c.translate(-540, -960);
      callScreen(c, t, { mode: 'fake', cy: 850 }); callerName(c, t, 1050, 1); c.restore();
      band(c, 200, 700, .55);
      M.kinetic(c, 'NOT THE', t, CX, 250, { t0: -.3, size: 205, maxW: 960 }); M.kinetic(c, 'CHIEF', t, CX, 460, { t0: .05, size: 215, maxW: 960, color: RED });
      const sh2 = M.seg(t, STAMP_T, STAMP_T + .1) * (1 - M.seg(t, STAMP_T + .1, STAMP_T + .4)) * 14; c.save(); c.translate(sh2 * Math.sin(t * 99), 0); stamp(c, 'SPOOFED CALL', t, STAMP_T, 850); c.restore();
      illus(c); } },
  { dur: D(1), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      wave(c, t, M.seg(t, .5, 1.6)); band(c, 200, 760, .6);
      M.kinetic(c, 'AI VOICE', t, CX, 250, { size: 200, every: .12, maxW: 960, highlight: ['ai'], accent: RED });
      M.text(c, 'imitating Chief Katie McLellan', CX, 480, { size: 70, weight: 800, align: 'center', color: GOLD, maxW: 900, alpha: M.seg(t, .6, .9) });
      const k = pop(t, 1.2); if (k > 0) M.chip(c, 'Calgary Police Service · Dec 22', CX, 640, { align: 'center', size: 50, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); src(c); } },
  { dur: D(2), trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const d = D(2), z = 1.12 + .14 * M.seg(t, 0, d, 'outCubic'); c.save(); c.translate(CX, 1000); c.scale(z, z); c.translate(-CX, -1000);
      callScreen(c, t + 3, { mode: 'fake', cy: 1450, ring: .6, buttons: false }); callerName(c, t, 860, 1, M.seg(t, d * .5, d * .6)); c.restore();
      band(c, 200, 700, .6); M.kinetic(c, 'LOOKS LIKE', t, CX, 250, { size: 170, every: .1, maxW: 960 });
      M.text(c, 'the police non-emergency number', CX, 450, { size: 70, weight: 800, align: 'center', color: GOLD, maxW: 880, alpha: M.seg(t, .5, .8) });
      const k = pop(t, d * .55); if (k > 0) M.chip(c, 'caller ID spoofed', CX, 1170, { align: 'center', size: 62, bg: RED, color: '#ffffff', alpha: Math.min(1, k) });
      illus(c); src(c); } },
  { dur: D(3), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      coinsScene(c, t, D(3)); band(c, 200, 700, .6);
      M.kinetic(c, 'SENT TO A', t, CX, 240, { size: 150, every: .1, maxW: 960 }); M.kinetic(c, 'CRYPTO ACCOUNT', t, CX, 400, { t0: .3, size: 130, every: .1, maxW: 960, color: GOLD });
      const k = pop(t, 1.3); if (k > 0) M.chip(c, 'one person, police say', CX, 1150, { align: 'center', size: 54, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); src(c); } },
  { dur: D(4), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(4); c.fillStyle = '#070b16'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(CX, 900, 0, CX, 900, 1000); g.addColorStop(0, 'rgba(255,90,78,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const p = M.seg(t, .3, d * .5, 'linear'); grid(c, t, p);
      M.counter(c, 61, M.seg(t, .3, d * .5), CX - 200, 200, { size: 230, weight: 900, color: '#ffffff', decimals: 0 });
      M.text(c, 'REPORTS', CX - 50, 278, { size: 104, weight: 900, color: RED, alpha: M.seg(t, .3, .6) });
      const k = pop(t, d * .55, d * .55 + .3); if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k); band(c, 1020, 1200, .85); M.text(c, '$1.1 MILLION LOST', CX, 1055, { size: 104, weight: 900, align: 'center', color: GOLD }); c.restore(); }
      M.chip(c, 'police impersonation scams · 2026 so far', CX, 455, { align: 'center', size: 46, bg: '#ffffff', color: NAVY, alpha: M.seg(t, .8, 1.1) });
      src(c); } },
  { dur: D(5), trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const d = D(5), g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbf8f0'); g.addColorStop(1, '#e9e2d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); const z = 1 + .04 * L(0, d, t); c.translate(CX, 800); c.scale(z, z); c.translate(-CX, -800);
      c.fillStyle = 'rgba(90,80,60,.10)'; for (let i = 0; i < 24; i++) if (i < 3 || i > 16) c.fillRect(70, 60 + i * 78, i % 4 === 3 ? 560 : 900, 14);
      c.fillStyle = NAVY; c.fillRect(-40, 250, W + 80, 110); M.text(c, 'CALGARY POLICE WARNING · Dec 22, 2026', 70, 278, { size: 46, weight: 800, color: '#fff', shadow: false, maxW: 900 });
      M.text(c, 'POLICE SAY:', 70, 430, { size: 72, weight: 900, color: '#5b6573', shadow: false });
      c.font = M.font(100, 800); const words = 'officers will never ask for money or cryptocurrency transfers'.split(' '); let x = 70, y = 560; const p = L(.3, d * .85, t);
      words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (x + ww > 1000) { x = 70; y += 126; } const on = M.seg(p, i / words.length, (i + 1) / words.length, 'linear'); c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(x - 4, y - 4, (ww - 14) * on, 114); c.fillStyle = '#111a26'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(wd, x, y); x += ww; });
      c.restore(); src(c); } },
  { dur: D(6), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      callScreen(c, t, { mode: 'calm', cy: 1250, ring: .35, buttons: false }); c.fillStyle = 'rgba(5,9,18,.55)'; c.fillRect(0, 0, W, H); band(c, 200, 460, .6);
      M.kinetic(c, 'ASK FOR:', t, CX, 250, { size: 170, every: .1, maxW: 960, color: GOLD }); check(c, t, D(6));
      src(c); } },
  { dur: D(7), trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const d = D(7), sw = d * .38, u = M.seg(t, sw, sw + .35, 'inOutCubic');
      if (u < 1) { c.save(); c.globalAlpha = 1 - u; callScreen(c, t, { mode: 'fake', cy: 1000, ring: 1 - M.seg(t, .2, sw) }); if (t > .25) { const k = pop(t, .25); c.save(); c.globalAlpha *= Math.min(1, k); c.fillStyle = RED; c.beginPath(); c.arc(CX - 250, 1700, 105 + 25 * Math.sin(Math.min(1, k) * Math.PI), 0, 7); c.fill(); c.restore(); } c.restore(); }
      if (u > 0) { c.save(); c.globalAlpha = u; callScreen(c, t, { mode: 'safe', cy: 1000, ring: .8, buttons: false }); M.text(c, 'Calling…', CX, 1240, { size: 70, weight: 600, align: 'center', color: '#d9e2ee' }); c.restore(); }
      band(c, 200, 700, .6); M.kinetic(c, 'HANG UP.', t, CX, 240, { size: 170, every: .1, maxW: 960, color: RED });
      M.kinetic(c, 'CALL BACK.', t, CX, 430, { t0: sw, size: 170, every: .1, maxW: 960, color: GREEN });
      const k = pop(t, sw + .3); if (k > 0) M.chip(c, 'Non-emergency: 403-266-1234', CX, 640, { align: 'center', size: 58, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c); src(c); } },
  { dur: D(8), draw: (c, t) => { callScreen(c, t + 10, { mode: 'calm', cy: 1000, ring: .4, buttons: false }); c.fillStyle = 'rgba(6,14,28,.66)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you had a call like this? Yes or no?', L(0, D(8), t), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t) => {
  const pill = (t - sc[4].sceneStart + 1.9) / 2; // Follow pill ends as S4 begins
  if (t > sc[1].sceneStart + .4 && !(pill > 0 && pill < 1) && t < sc[8].sceneStart && !(t > sc[5].sceneStart - .2 && t < sc[6].sceneStart)) M.header(c, window.LOGO, W, H);
  if (t < sc[8].sceneStart) M.caption(c, S.captionAt(t), W, H);
  c.save(); c.translate(0, -100); M.followPill(c, pill, W, H); c.restore();
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening, key text inside the centre 1080x1350)
if (P.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: c => {
  callScreen(c, .3, { mode: 'fake', cy: 1020, buttons: false }); callerName(c, .3, 1235, 1); band(c, 280, 800, .6);
  M.text(c, 'NOT THE', 540, 330, { size: 210, weight: 900, align: 'center' }); M.text(c, 'CHIEF', 540, 545, { size: 230, weight: 900, align: 'center', color: RED });
  stamp(c, 'SPOOFED CALL', 1, 0, 1020, RED, 128);
  M.rr(c, 300, 1500 + 20, 480, 100, 50); c.fillStyle = 'rgba(11,31,58,.94)'; c.fill(); if (window.LOGO) c.drawImage(window.LOGO, 335, 1533, 74, 74); M.text(c, 'Calgary Insight', 428, 1570, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart;
window.CUES = [
  { t: 0, sfx: 'thud', gain: -9 }, { t: 0, sfx: 'ticks', dur: 1.5, gain: -18 }, { t: STAMP_T, sfx: 'stamp', gain: -9 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, { t: s(1) + .5, sfx: 'ticks', dur: 1.1, gain: -20 }, { t: s(1) + 1.2, sfx: 'pop', gain: -13 },
  { t: s(2) - .2, sfx: 'whoosh', gain: -13 }, { t: s(2) + D(2) * .55, sfx: 'pop', gain: -12 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -13 }, { t: s(3) + .2, sfx: 'ticks', dur: 1.4, gain: -21 }, { t: s(3) + 1.3, sfx: 'pop', gain: -13 },
  { t: s(4) + .3, sfx: 'ticks', dur: D(4) * .45, gain: -20 }, { t: s(4) + D(4) * .55, sfx: 'thud', gain: -10 },
  { t: s(5) - .1, sfx: 'shutter', gain: -14 },
  { t: s(6) - .2, sfx: 'whoosh', gain: -13 }, ...ITEMS.map((_, i) => ({ t: s(6) + .6 + i * D(6) * .2, sfx: 'pop', gain: -13 })),
  { t: s(7) - .2, sfx: 'whoosh', gain: -13 }, { t: s(7) + .25, sfx: 'thud', gain: -11 }, { t: s(7) + D(7) * .38 + .3, sfx: 'ping', gain: -14 },
  { t: s(8) - .1, sfx: 'whoosh', gain: -14 },
];
