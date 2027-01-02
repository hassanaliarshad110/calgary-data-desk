/* CRICKET KAHANI — Kaala Sach: Newlands 2018, woh peela kaagaz (South Africa v Australia, 3rd Test, Cape Town, 24 March 2018). Vertical 1080x1920.
   Pictures: a camera viewfinder on a fielder's hands (hook), the ground under a flat-topped mountain, the fielder in close-up, the umpires and the black pouch,
   a press-conference table, the tape that turns out to be sandpaper, a front page with the bans, and the comeback hundreds.
   Only what the sources give is shown (claims.md): the yellow thing stays a plain yellow square until Cricket Australia's finding (s5); no age for the fielder,
   no over number, no verdict on the punishment. Plain whites, plain caps, no badges, no logos, no likenesses; the broadcaster is not named.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const YEL = '#f7d31e', YELD = '#b8960a', CAPG = '#17452f', SAG = '#0b6b3a', GOLD = '#f2c230', PANEL = 'rgba(6,18,13,0.94)', LINE = '#3f6a57', SKIN = '#e3b99c', DARK = '#06140f';
const FLD = kitOf(WHITE, CAPG, { name: 'Fielder', height: 430, skin: SKIN, hair: { style: 'short', color: '#5b3d22' }, pants: WHITE });
const CPT = kitOf(WHITE, CAPG, { name: 'Captain', height: 420, skin: '#ecc4a6', hair: { style: 'short', color: '#c7a25a' }, pants: WHITE });
const VCP = kitOf(WHITE, CAPG, { name: 'Vice', height: 405, skin: '#e0b090', hair: { style: 'short', color: '#8a6a3a' }, pants: WHITE });
const UMP = (hair, skin) => person({ name: 'Umpire', height: 440, skin, hair: { style: 'short', color: hair }, top: { type: 'shirt', color: '#cfe0ee', sleeve: 'short' }, bottom: { type: 'pants', color: '#1c1c22' }, shoes: '#111', hat: { type: 'cap', color: '#f4f1e8' } });
const UMP1 = UMP('#8d8d8d', '#eac5a8'), UMP2 = UMP('#4a3a2a', '#e2b596');

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.6)', 22, 0, 10], maxW: 1000 }, o)), { x, y, s, a: clamp(k / 0.1) * (o.a ?? 1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
function tile(k, x, y, w, h, top, big, sub, { bg = PANEL, stroke = LINE, cb = AMB, ct = TAN, cs = CR, size = 112, tsize = 27, ssize = 24 } = {}) { card(k, x, y, w, h, () => { if (top) text(top, 0, -h / 2 + 38, { font: IF(900, tsize), fill: ct, ls: 3, maxW: w - 40 }); text(big, 0, top ? 12 : -6, { font: AF(size), fill: cb, maxW: w - 40 }); if (sub) text(sub, 0, h / 2 - 34, { font: IF(900, ssize), fill: cs, ls: 2, maxW: w - 40 }); }, { bg, stroke, lw: 6 }); }
/* the camera's frame: corner brackets, a blinking dot, a label */
function viewfinder(t, a = 1, label = 'TV CAMERA', y0 = 250, y1 = 1130) { if (a <= 0) return; C.save(); C.globalAlpha *= a; C.strokeStyle = 'rgba(255,255,255,0.92)'; C.lineWidth = 8; C.lineCap = 'square'; const x0 = 66, x1 = 1014, L = 86;
  for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { C.beginPath(); C.moveTo(x + dx * L, y); C.lineTo(x, y); C.lineTo(x, y + dy * L); C.stroke(); }
  rr(x0 + 18, y0 + 18, 150, 56, 12); fillPath('rgba(0,0,0,0.55)'); if (Math.floor(t * 2.4) % 2 === 0) { circle(x0 + 48, y0 + 46, 13); fillPath(RED); } text('REC', x0 + 72, y0 + 48, { font: IF(900, 28), fill: '#fff', align: 'left', ls: 3 });
  C.font = IF(900, 26); const w = C.measureText(label).width + 56; rr(x1 - 18 - w, y0 + 18, w, 56, 12); fillPath('rgba(0,0,0,0.55)'); text(label, x1 - 18 - w / 2, y0 + 48, { font: IF(900, 26), fill: '#fff', ls: 3 }); C.restore(); }
/* the yellow thing: a plain square until the finding; with grit once it is named as sandpaper */
function sheet(x, y, w, h, rot = 0, a = 1, grit = false) { withT(() => { C.shadowColor = 'rgba(0,0,0,0.35)'; C.shadowBlur = w * 0.12; C.shadowOffsetY = w * 0.04; rr(-w / 2, -h / 2, w, h, w * 0.07); fillPath(YEL); C.shadowColor = 'transparent'; rr(-w / 2, -h / 2, w, h, w * 0.07); fillPath(null, YELD, Math.max(3, w * 0.03));
  if (grit) { for (let i = 0; i < 150; i++) { C.fillStyle = i % 3 ? 'rgba(122,92,0,0.6)' : 'rgba(255,246,190,0.75)'; const q = Math.max(2, w * (0.012 + 0.014 * hash(i * 1.9))); C.fillRect((hash(i * 3.1) - 0.5) * w * 0.9, (hash(i * 7.7) - 0.5) * h * 0.9, q, q); }
    C.beginPath(); C.moveTo(w / 2 - w * 0.24, h / 2); C.lineTo(w / 2, h / 2 - w * 0.24); C.lineTo(w / 2, h / 2); C.closePath(); fillPath('#d9cfae', YELD, 3); } }, { x, y, r: rot, a }); }
function finger(x, y, w, h, rot, col = SKIN) { withT(() => { rr(-w / 2, -h / 2, w, h, w / 2); fillPath(col, shade(col, -0.32), 5); }, { x, y, r: rot }); }
/* close-up: a ball held in one hand, the yellow square worked across it by the other. rub = phase of the rubbing */
function closeUp(cx, cy, s, t, { rub = 0, showSheet = 1, grit = false } = {}) { withT(() => {
  withT(() => { rr(-150, -70, 300, 250, 90); fillPath(SKIN, shade(SKIN, -0.32), 6); }, { x: -10, y: 150, r: 0.08 });
  for (let k = 0; k < 4; k++) finger(-150 + k * 14, 40 + k * 52 - 60, 64, 150, 1.25 - k * 0.05);
  ball(0, 0, 150, { rot: 0.5 });
  finger(-120, 120, 66, 150, 0.9);
  const dx = Math.sin(rub) * 46, dy = Math.cos(rub * 1.0) * 10;
  if (showSheet > 0) { sheet(70 + dx, -40 + dy, 150, 150, -0.25 + dx * 0.002, showSheet, grit);
    finger(150 + dx, -120 + dy, 62, 170, -0.75); finger(196 + dx, -64 + dy, 62, 170, -0.95); finger(120 + dx, 44 + dy, 62, 150, -2.1); } }, { x: cx, y: cy, s }); }
function lens(cx, cy, r, fn, { ring = '#fff', lw = 10, bg = '#2f7d46' } = {}) { C.save(); circle(cx, cy, r); C.clip(); C.fillStyle = bg; C.fillRect(cx - r, cy - r, 2 * r, 2 * r); fn(); C.restore(); circle(cx, cy, r); fillPath(null, ring, lw); }
/* a flat-topped mountain behind the stands */
function mountain(yb, col = '#6a8a90') { poly([[0, yb], [0, yb - 110], [110, yb - 170], [220, yb - 300], [320, yb - 338], [760, yb - 344], [850, yb - 300], [950, yb - 190], [1080, yb - 150], [1080, yb]]); fillPath(col);
  poly([[220, yb - 300], [320, yb - 338], [760, yb - 344], [850, yb - 300], [790, yb - 250], [640, yb - 280], [480, yb - 240], [330, yb - 270]]); fillPath(shade(col, 0.12)); }
function ground(t, { y0 = 800, rows = 5, seed = 3, sky = ['#8fc7e8', '#f3e3bd'], mt = true, fill = 1 } = {}) { daySky(...sky); if (mt) mountain(y0 - 28); dayCrowd(y0, rows, t, seed, fill); const gy = y0 + rows * 40 + 10;
  for (let i = 0; i < 14; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, gy + i * 70, 1080, 70); } C.fillStyle = 'rgba(244,236,216,0.85)'; C.fillRect(0, gy - 3, 1080, 6); return gy; }
function topShade(a = 0.6) { C.fillStyle = grad(0, 0, 0, 320, [[0, `rgba(4,14,10,${a})`], [1, 'rgba(4,14,10,0)']]); C.fillRect(0, 0, 1080, 320); }
function cross(x, y, s, k, col = RED, lw = 22) { if (k <= 0) return; C.save(); C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; const a = clamp(k * 2), b = clamp(k * 2 - 1); C.beginPath(); C.moveTo(x - s, y - s); C.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); C.stroke(); if (b > 0) { C.beginPath(); C.moveTo(x + s, y - s); C.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); C.stroke(); } C.restore(); }
function mic(x, y) { C.strokeStyle = '#222'; C.lineWidth = 8; C.beginPath(); C.moveTo(x, y); C.lineTo(x, y - 70); C.stroke(); rr(x - 17, y - 122, 34, 60, 16); fillPath('#2b2b2b', '#555', 4); rr(x - 34, y - 6, 68, 14, 6); fillPath('#222'); }
function tapeRoll(x, y, r, a = 1) { withT(() => { circle(0, 0, r); fillPath(YEL, YELD, 8); circle(0, 0, r * 0.52); fillPath('#d9cfae', YELD, 6); circle(0, 0, r * 0.4); fillPath(DARK); rr(r * 0.55, r * 0.55, r * 1.1, r * 0.42, 6); fillPath(YEL, YELD, 6); }, { x, y, a }); }
function pouch(x, y, s, rot = 0) { withT(() => { rr(-46, -70, 92, 140, 22); fillPath('#15161a', '#3a3c44', 5); C.strokeStyle = '#3a3c44'; C.lineWidth = 5; C.beginPath(); C.moveTo(-34, -48); C.lineTo(34, -48); C.stroke(); C.beginPath(); C.moveTo(30, -52); C.quadraticCurveTo(70, -70, 58, -26); C.stroke(); }, { x, y, s, r: rot }); }
function raiseBat(t) { const p = MOVES.idle(t, { seed: 4 }); p.yaw = 0; p.armR.ab = 2.5 + 0.06 * Math.sin(t * 7); p.armR.el = 0.1; p.armL.ab = 1.9; p.armL.el = 0.3; p.handL = p.handR = 'fist'; p.face.expr = 'happy'; return p; }

const DRAW_FN = {
  /* hook: the camera's frame on two hands, a ball and a yellow square; then the ban */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, NP(0, 0.48)) + 0.03, tB = VR(0, 0.78);
    C.fillStyle = DARK; C.fillRect(0, 0, 1080, 1920); const z = 1 + 0.1 * ease('out', clamp(t / 1.2));
    lens(540, 800, 310, () => { for (let i = 0; i < 8; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, 460 + i * 90, 1080, 90); } closeUp(520, 810, 0.92 * z, t, { rub: t * 7 }); }, { ring: t < tA ? '#fff' : AMB, lw: 12 });
    FX.glow(540, 800, 520, '247,211,30', 0.1); viewfinder(t, fade(t, 0.05, 0.2), 'TV CAMERA', 468, 1140);
    if (t < tA) { slam('TV CAMERE NE PAKDI', 540, 262, t, 0.05, 92, CR); shake(t, 0.2, 0.3, 12, () => slam('PEELI CHEEZ!', 540, 384, t, 0.2, 132, YEL)); }
    else { tint(`rgba(6,20,15,${0.5 * fade(t, tB, 0.2)})`); slam('AUSTRALIA KE', 540, 262, t, tA, 92, CR); slam('KAPTAAN PAR…', 540, 384, t, tA + 0.12, 132, AMB); if (t >= tB) shake(t, tB, 0.35, 14, () => stamp('1 SAAL KA BAN', 540, 800, t, tB, { col: RED, size: 132, r: -0.08, bg: CR })); }
    flash(t, 0.05, 0.16); flash(t, 0.2, 0.14, '255,230,120', 0.35); flash(t, tB, 0.18, '255,220,200', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: the date, the ground, the two sides */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tP = VR(1, 0.3), tV = VR(1, NP(1, 0.42)) + 0.04, tD = VR(1, NP(1, 0.72)) + 0.03;
    const gy = ground(t, { y0: 860, rows: 5, seed: 11 }); C.beginPath(); C.moveTo(486, gy); C.lineTo(594, gy); C.lineTo(660, gy + 330); C.lineTo(420, gy + 330); C.closePath(); fillPath(PITCH);
    FX.glow(880, 330, 300, '255,240,190', 0.25); topShade();
    dateCard('24 MARCH 2018', 'NEWLANDS · CAPE TOWN', '', t, { y: 340, t0: 0.08, t1: tP, size: 124 });
    vsChips('SOUTH AFRICA', SAG, 'AUSTRALIA', GOLD, 640, pop(t, tV, 0.4), { fb: CAPG, mid: G });
    const kd = pop(t, tD, 0.4); if (kd > 0) withT(() => chip('TEESRA TEST · TEESRA DIN', 0, 0, { bg: CR, fg: G, font: AF(52), h: 82, padX: 32 }), { x: 540, y: 752, s: kd });
    flash(t, 0.08, 0.16); flash(t, tV, 0.12, '255,220,150', 0.25); header(); caption(1, t - 0.1, d - 0.1); },
  /* character close-up in the camera's frame: the rubbing, then the hand goes to the trousers */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tN = VR(2, NP(2, 0.14)) + 0.03, tR = VR(2, 0.42), tH = VR(2, NP(2, 0.68)) + 0.05, tE = VR(2, 0.9), gy = 1130, sc = 1.42;
    ground(t, { y0: 560, rows: 6, seed: 19, mt: false, fill: 0.92 });
    const k = ease('inOut', clamp((t - tH) / Math.max(0.5, tE - tH))), p = MOVES.idle(t, { seed: 6 }); p.yaw = 0.12;
    p.armL.sw = 0.55; p.armL.ab = 0.05; p.armL.el = 1.45; p.armL.elAb = -0.75; p.armR.sw = lerp(0.55, 0.08, k); p.armR.ab = lerp(0.05, 0.1, k); p.armR.el = lerp(1.45, 1.0, k); p.armR.elAb = lerp(-0.75, -0.9, k);
    p.head.pitch = lerp(0.22, 0.02, k); p.head.yaw = k > 0.6 ? 0.35 * Math.sin((t - tH) * 5) : 0; p.face.expr = k > 0.5 ? 'scared' : 'determined';
    shadowAt(540, gy, 130); drawChar(FLD, p, 540, gy, sc, { t });
    const wl = jointPos(FLD, p, 540, gy, sc, 'wriL'), wr = jointPos(FLD, p, 540, gy, sc, 'wriR'), hp = jointPos(FLD, p, 540, gy, sc, 'hip');
    ball(wl[0] + 4, wl[1] - 14, 30, { rot: 0.4 });
    { const rubbing = t >= tR - 0.5 && k <= 0, dx = rubbing ? Math.sin(t * 16) * 13 : 0, a = 1 - clamp((k - 0.8) / 0.2); sheet(lerp(wr[0] + 8 + dx, hp[0] + 18, k), lerp(wr[1] - 16, hp[1] - 6, k), 40, 40, -0.2, a); }
    tint('rgba(4,14,10,0.12)'); topShade(); viewfinder(t, 1, 'TV CAMERA', 236, 1140);
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => { rr(-330, -62, 660, 124, 22); fillPath(PANEL, AMB, 6); text('CAMERON BANCROFT', 0, -16, { font: AF(64), fill: '#fff' }); text('AUSTRALIA KE FIELDER', 0, 36, { font: IF(900, 25), fill: AMB, ls: 3 }); }, { x: 540, y: 398, s: kn });
    const kr = pop(t, tR - 0.25, 0.4) * (1 - fade(t, tH + 0.1, 0.25)); if (kr > 0.01) { lens(842, 700, 150 * Math.min(kr, 1.05), () => closeUp(836, 706, 0.44, t, { rub: t * 14 }), { ring: AMB, lw: 9 }); chip('GEND PAR RAGAD', 842, 886, { bg: AMB, fg: G, font: IF(900, 27), h: 52, padX: 18, a: fade(t, tR, 0.2) * (1 - fade(t, tH + 0.1, 0.25)) }); }
    if (t >= tH + 0.2) { const ka = fade(t, tH + 0.2, 0.25); C.save(); C.globalAlpha = ka; C.strokeStyle = AMB; C.lineWidth = 9; C.lineCap = 'round'; C.beginPath(); C.moveTo(770, 800); C.quadraticCurveTo(700, 850, hp[0] + 70, hp[1] - 10); C.stroke(); poly([[hp[0] + 58, hp[1] - 34], [hp[0] + 48, hp[1] - 2], [hp[0] + 82, hp[1] - 2]]); fillPath(AMB); C.restore();
      const kh = pop(t, tH + 0.2, 0.4); if (kh > 0) withT(() => chip('PATLOON MEIN CHHIPAYI', 0, 0, { bg: RED, fg: '#fff', font: IF(900, 28), h: 56, padX: 20 }), { x: 836, y: 770, s: kh, r: -0.02 }); }
    chip('BADI SCREEN PAR BHI DIKHA', 262, 900, { bg: CR, fg: G, font: IF(900, 25), h: 50, padX: 16, a: fade(t, tE, 0.25) });
    flash(t, 0.04, 0.14); flash(t, tH, 0.12, '255,220,150', 0.25); header(); caption(2, t - 0.1, d - 0.1); },
  /* the umpires and the black pouch; then the two things that did not happen */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tP = VR(3, 0.3), tB = VR(3, NP(3, 0.55)) + 0.04, tF = VR(3, NP(3, 0.72)) + 0.04, gy = 1120, sc = 1.12;
    ground(t, { y0: 640, rows: 5, seed: 27, mt: false }); C.fillStyle = PITCH; C.fillRect(0, gy - 16, 1080, 140); topShade();
    for (const [U, x, sd] of [[UMP1, 170, 2], [UMP2, 372, 5]]) { const p = MOVES.talk(t, { seed: sd, yaw: 0.95, intensity: 0.5 }); shadowAt(x, gy, 96); drawChar(U, p, x, gy, sc, { t }); }
    { const k = ease('back', clamp((t - tP + 0.35) / 0.4)), p = MOVES.idle(t, { seed: 8 }); p.yaw = -0.85; p.armR.sw = 1.25 * k; p.armR.ab = 0.25 * k; p.armR.el = 0.55 * k; p.face.expr = 'scared'; shadowAt(800, gy, 96); drawChar(FLD, p, 800, gy, sc, { t });
      const w = jointPos(FLD, p, 800, gy, sc, 'wriR'); if (k > 0.3) pouch(w[0] - 4, w[1] - 20, 0.42, -0.2); }
    chip('UMPIRE', 270, 560, { bg: PANEL, fg: CR, font: IF(900, 26), h: 50, padX: 18, a: fade(t, 0.15, 0.25) });
    const kp = pop(t, tP, 0.4) * (1 - fade(t, tB - 0.2, 0.2)); if (kp > 0.01) { lens(600, 470, 116 * Math.min(kp, 1.05), () => pouch(600, 470, 1.15, -0.15), { ring: CR, lw: 9, bg: '#2b6f41' }); withT(() => chip('CHASHME KI KAALI THAILI', 0, 0, { bg: CR, fg: G, font: IF(900, 27), h: 54, padX: 18 }), { x: 600, y: 306, s: Math.min(kp, 1) }); }
    if (t >= tB) { tint(`rgba(4,14,10,${0.45 * fade(t, tB, 0.25)})`);
      tile(pop(t, tB, 0.4), 292, 400, 440, 236, 'GEND', 'NAHIN BADLI', 'KHEL JAARI RAHA', { cb: '#fff', size: 84 }); cross(466, 326, 18, (t - tB - 0.2) / 0.3, RED, 11);
      if (t >= tF) shake(t, tF, 0.3, 10, () => tile(pop(t, tF, 0.4), 788, 400, 440, 236, '5 RUN KI PENALTY', 'NAHIN LAGI', 'MAIDAAN PAR KOI SAZA NAHIN', { cb: AMB, size: 84, ssize: 21, tsize: 24 })); if (t >= tF) cross(966, 326, 18, (t - tF - 0.2) / 0.3, RED, 11); }
    flash(t, 0.04, 0.14); flash(t, tB, 0.12, '255,220,150', 0.25); header(); caption(3, t - 0.1, d - 0.1); },
  /* the press-conference table that evening; then the next day's board */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tS = VR(4, NP(4, 0.26)) + 0.03, tK = VR(4, NP(4, 0.42)) + 0.04, tT = VR(4, 0.55), tN = VR(4, NP(4, 0.68)) + 0.03, t3 = VR(4, 0.86);
    C.fillStyle = '#0a1f18'; C.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? '#0d2a20' : '#0b241b'; C.fillRect(i * 120, 220, 120, 720); } FX.glow(540, 520, 620, '255,240,200', 0.1);
    { const p1 = MOVES.talk(t, { seed: 3, yaw: 0.1, intensity: t < tK ? 0.8 : 0.2 }); p1.face.expr = 'sad'; drawChar(CPT, p1, 320, 1230, 1.25, { t });
      const p2 = MOVES.talk(t, { seed: 7, yaw: -0.1, intensity: t >= tK && t < tN ? 0.8 : 0.2 }); p2.face.expr = 'sad'; drawChar(FLD, p2, 770, 1240, 1.25, { t }); }
    rr(40, 930, 1000, 150, 18); fillPath('#1d3a2e', '#2c5a47', 6); C.fillStyle = '#0a1f18'; C.fillRect(0, 1074, 1080, 846); mic(250, 934); mic(700, 934);
    rr(356, 960, 250, 70, 10); fillPath(CR); text('STEVE SMITH', 481, 984, { font: AF(34), fill: G }); text('KAPTAAN', 481, 1014, { font: IF(900, 18), fill: RED, ls: 3 });
    rr(776, 960, 250, 70, 10); fillPath(CR); text('C. BANCROFT', 901, 996, { font: AF(34), fill: G });
    const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => chip('USI SHAAM · PRESS CONFERENCE', 0, 0, { bg: AMB, fg: G, font: IF(900, 32), h: 60, padX: 24 }), { x: 540, y: 262, s: k0 });
    if (t < tN) { bubble('', 300, 430, pop(t, tS, 0.4), { size: 58, tailX: 0, tailY: 150, fg: G, lines: ['YOJANA LUNCH', 'MEIN BANI THI'] }); bubble('', 790, 452, pop(t, tT, 0.4), { size: 58, tailX: 0, tailY: 150, fg: G, lines: ['WOH PEELA', 'TAPE THA'] });
      if (t >= tT + 0.15) tapeRoll(936, 322, 34, fade(t, tT + 0.15, 0.2)); }
    else { tint(`rgba(4,14,10,${0.82 * fade(t, tN, 0.25)})`);
      board('AGLE DIN · 25 MARCH 2018', [['LAKSHYA', '430', { t0: tN + 0.25, col: CR }], ['AUSTRALIA', '107 ALL OUT', { t0: tN + 0.55, col: CR }], ['SOUTH AFRICA JEETA', '322 RUN SE', { t0: t3 - 0.05, lcol: AMB, lsize: 32 }]], t, tN, { y: 318, w: 900, rowH: 104 });
      chip('SMITH, WARNER: US MATCH KE LIYE PAD SE HATE', 540, 822, { bg: CR, fg: G, font: IF(900, 27), h: 56, padX: 18, a: fade(t, t3 + 0.35, 0.25) }); chip('KAARYAVAHAK KAPTAAN: TIM PAINE', 540, 892, { bg: PANEL, fg: AMB, font: IF(900, 25), h: 50, padX: 16, a: fade(t, t3 + 0.6, 0.25) }); }
    flash(t, 0.08, 0.14); flash(t, tN, 0.14, '255,240,210', 0.35); flash(t, t3 - 0.05, 0.12, '255,220,150', 0.25); header();
    { const [ra, rb] = splitAt(CAP_R[4], 'Agle din'), [ea, eb] = splitAt(CAP_E[4], 'Next day'); if (t < tN - 0.05) captionText(ra, ea, t - 0.1, tN - 0.15); else captionText(rb, eb, t - tN + 0.05, d - tN - 0.05); } },
  /* four days later: not tape. Sandpaper */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tJ = VR(5, 0.16), tX = VR(5, 0.56), tP = VR(5, 0.745), tR = VR(5, NP(5, 0.86)) + 0.04;
    stripes(t * 14); tint('rgba(5,16,12,0.86)'); FX.glow(540, 700, 640, '247,211,30', 0.1 + 0.1 * fade(t, tP, 0.3));
    const k0 = pop(t, 0.06, 0.4); if (k0 > 0) withT(() => chip('4 DIN BAAD · 28 MARCH 2018', 0, 0, { bg: CR, fg: G, font: AF(50), h: 80, padX: 30 }), { x: 540, y: 278, s: k0 });
    const kj = pop(t, tJ, 0.4); if (kj > 0) withT(() => { rr(-400, -46, 800, 92, 20); fillPath(PANEL, AMB, 6); text('CRICKET AUSTRALIA KI JAANCH', 0, 3, { font: AF(54), fill: '#fff' }); }, { x: 540, y: 392, s: kj });
    const out = ease('inOut', clamp((t - tP + 0.25) / 0.35));
    if (out < 1) { const a = fade(t, tJ + 0.3, 0.3) * (1 - out); tapeRoll(540 - 300 * out, 690, 150 * (1 - 0.4 * out), a); chip('PEELA TAPE?', 540 - 300 * out, 912, { bg: PANEL, fg: CR, font: IF(900, 30), h: 56, padX: 20, a }); if (t >= tX) { C.save(); C.globalAlpha = 1 - out; cross(540 - 300 * out, 690, 130, (t - tX) / 0.3, RED, 30); C.restore(); } }
    if (t >= tP) { shake(t, tP, 0.4, 16, () => { const s = 1 + 1.1 * (1 - ease('expoOut', (t - tP) / 0.32)); withT(() => sheet(0, 0, 330, 390, -0.1, clamp((t - tP) / 0.1), true), { x: 540, y: 690, s }); }); slam('SANDPAPER', 540, 984, t, tP + 0.12, 150, YEL); FX.sparks(t, { x: 540, y: 690, t0: tP, n: 26, seed: 7 }); }
    const kr = pop(t, tR, 0.4); if (kr > 0) withT(() => chip('YAANI REGMAAL', 0, 0, { bg: CR, fg: G, font: AF(54), h: 84, padX: 32 }), { x: 540, y: 1112, s: kr, r: -0.02 });
    flash(t, 0.06, 0.14); flash(t, tX, 0.12, '255,200,200', 0.25); flash(t, tP, 0.2, '255,240,170', 0.6); header(); caption(5, t - 0.1, d - 0.1); },
  /* the findings (two figures, two cards), then the front page and the three bans */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tW = VR(6, 0.12), tS = VR(6, NP(6, 0.31)) + 0.05, tZ = VR(6, NP(6, 0.52)) + 0.03, t12 = VR(6, 0.74), t9 = VR(6, NP(6, 0.86)) + 0.05;
    stripes(t * 16, true); tint('rgba(5,16,12,0.86)');
    if (t < tZ) { FX.glow(540, 700, 600, '255,183,3', 0.08);
      const k0 = pop(t, 0.06, 0.4); if (k0 > 0) withT(() => chip('JAANCH KE MUTABIQ', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 80, padX: 30 }), { x: 540, y: 278, s: k0 });
      { const p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.25; p.face.expr = 'sad'; p.head.pitch = 0.18; shadowAt(292, 1220, 110); drawChar(VCP, p, 292, 1220, 1.3, { t }); const q = MOVES.idle(t, { seed: 9 }); q.yaw = -0.25; q.face.expr = 'sad'; q.head.pitch = 0.18; C.save(); C.globalAlpha = fade(t, tS - 0.3, 0.3); shadowAt(788, 1220, 110); drawChar(CPT, q, 788, 1220, 1.3, { t }); C.restore(); }
      tile(pop(t, tW, 0.4), 292, 470, 460, 230, 'DAVID WARNER · UP-KAPTAAN', 'YOJANA UNKI', 'GEND KI HAALAT BADALNE KI', { cb: AMB, size: 78, tsize: 23, ssize: 21 });
      if (t >= tS) shake(t, tS, 0.3, 8, () => tile(pop(t, tS, 0.4), 788, 470, 460, 230, 'STEVE SMITH · KAPTAAN', 'ROKA NAHIN', 'YOJANA KI JAANKARI THI', { cb: '#fff', size: 78, tsize: 23, ssize: 21 })); }
    else { FX.glow(540, 560, 640, '255,240,200', 0.1);
      C.save(); C.translate(540, 470); C.scale(0.74, 0.74); C.translate(-540, -470); paper(t, tZ, { x: 540, y: 470, mast: 'KAHANI TIMES', date: '28 MARCH 2018 · CRICKET AUSTRALIA KI SAZA', head: ['KAPTAAN PAR', '12 MAHINE KA BAN'], sub: 'ANTARRASHTRIYA AUR GHARELU CRICKET SE', hsize: 104, rot: -0.02, w: 900, from: -1 }); C.restore();
      board('SAZA', [['STEVE SMITH', '12 MAHINE', { t0: t12 - 0.25, lsize: 34 }], ['DAVID WARNER', '12 MAHINE', { t0: t12, lsize: 34 }], ['CAMERON BANCROFT', '9 MAHINE', { t0: t9, lsize: 34, col: CR }]], t, tZ + 0.3, { y: 700, w: 900, rowH: 92, vsize: 60 });
      chip('ICC: SMITH 1 TEST BAHAR + 100% MATCH FEE', 540, 1120, { bg: PANEL, fg: CR, font: IF(900, 23), h: 46, padX: 16, a: fade(t, t9 + 0.3, 0.25) }); chip('ICC: BANCROFT 75% MATCH FEE + 3 DEMERIT POINT', 540, 1176, { bg: PANEL, fg: CR, font: IF(900, 23), h: 46, padX: 16, a: fade(t, t9 + 0.5, 0.25) }); }
    flash(t, 0.06, 0.14); flash(t, tZ, 0.16, '255,240,210', 0.4); flash(t, t9, 0.12, '255,220,150', 0.25); header();
    { const [ra, rb] = splitAt(CAP_R[6], 'Saza:'), [ea, eb] = splitAt(CAP_E[6], 'The punishment:'); if (t < tZ - 0.05) captionText(ra, ea, t - 0.1, tZ - 0.15); else captionText(rb, eb, t - tZ + 0.05, d - tZ - 0.05); } },
  /* the comeback: two hundreds; the question; then the end card */
  s7: t => { const S = TL.shot('s7'), cutK = S.cut ?? 0.66, tEnd = S.vo_at + S.vo * cutK, tT = Math.min(VR(7, 0.1), tEnd - 5), t144 = VR(7, 0.355), t142 = VR(7, 0.425), tQ = VR(7, NP(7, 0.47, 0.05)) + 0.03, tY = VR(7, NP(7, 0.56, 0.04)) + 0.03;
    const [ra, rb] = splitAt(CAP_R[7], 'Agli kahani'), [ea, eb] = splitAt(CAP_E[7], 'Next:');
    if (t >= tEnd) { endCard(t, t - tEnd, { q: 'SAZA SAHI… YA ZYADA?', next: 'ZIMBABWE NE AUSTRALIA KO HARAYA' }); captionText(rb, eb, t - tEnd, S.vo_at + S.vo + 0.6 - tEnd); return; }
    const [r1, r2] = splitAt(ra, 'Aapki raay'), [e1, e2] = splitAt(ea, 'Your view');
    if (t < tQ) { const gy = ground(t, { y0: 660, rows: 5, seed: 41, sky: ['#b9d6e6', '#efe6cc'], mt: false }); C.fillStyle = PITCH; C.fillRect(0, 1096, 1080, 130);
      { const p = raiseBat(t); shadowAt(540, 1110, 110); drawChar(CPT, p, 540, 1110, 1.12, { t }); const w = jointPos(CPT, p, 540, 1110, 1.12, 'wriR'); withT(() => bat(0, 0, 0, 1.0), { x: w[0], y: w[1], r: Math.PI + 0.25 }); }
      topShade(); const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => chip('AUGUST 2019 · EDGBASTON', 0, 0, { bg: CR, fg: G, font: AF(52), h: 82, padX: 30 }), { x: 540, y: 280, s: k0 });
      chip('QAREEB 16 MAHINE BAAD · BAN KE BAAD PEHLA TEST', 540, 366, { bg: PANEL, fg: AMB, font: IF(900, 25), h: 52, padX: 18, a: fade(t, tT, 0.25) });
      if (t >= t144) shake(t, t144, 0.3, 10, () => tile(pop(t, t144, 0.4), 192, 540, 300, 230, 'PEHLI PAARI', '144', 'SHATAK', { cb: AMB, size: 120 }));
      if (t >= t142) shake(t, t142, 0.3, 10, () => tile(pop(t, t142, 0.4), 888, 540, 300, 230, 'DOOSRI PAARI', '142', 'SHATAK', { cb: AMB, size: 120 }));
      FX.confetti(t, { t0: t142, n: 90, seed: 6 }); flash(t, 0.08, 0.14); flash(t, t144, 0.12, '255,220,150', 0.3); flash(t, t142, 0.12, '255,220,150', 0.3); header(); captionText(r1, e1, t - 0.1, tQ - 0.15); }
    else { stripes(t * 18); tint('rgba(5,16,12,0.84)'); FX.glow(540, 640, 620, '255,183,3', 0.12);
      const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('AAPKI RAAY', 0, -230, { font: IF(900, 36), fill: TAN, ls: 8 }); text('SAZA SAHI THI…', 0, -110, { font: AF(118), fill: CR }); }, { x: 540, y: 560, s: kq });
      if (t >= tY) shake(t, tY, 0.3, 10, () => slam('YA ZYADA?', 540, 600, t, tY, 176, AMB));
      const kb = pop(t, tY + 0.3, 0.4); if (kb > 0) withT(() => { chip('SAHI', -170, 0, { bg: CR, fg: G, font: AF(56), h: 96, padX: 56 }); chip('ZYADA', 170, 0, { bg: RED, fg: '#fff', font: AF(56), h: 96, padX: 50 }); }, { x: 540, y: 790, s: kb });
      chip('COMMENT MEIN BATAIYE', 540, 920, { bg: PANEL, fg: AMB, font: IF(900, 32), h: 60, padX: 24, a: fade(t, tY + 0.6, 0.25) }); flash(t, tQ, 0.14, '255,240,210', 0.35); header(); captionText(r2, e2, t - tQ + 0.05, tEnd - tQ - 0.05); } },
};
window.drawCover = () => { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#04100c'], [0.55, '#0c2b20'], [1, '#14452f']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 1200, 760, '247,211,30', 0.2);
  text('NEWLANDS 2018', 540, 300, { font: AF(190), fill: '#fff', shadow: ['rgba(0,0,0,0.6)', 28, 0, 12], maxW: 980 }); text('WOH PEELA KAAGAZ', 540, 500, { font: AF(150), fill: YEL, shadow: ['rgba(0,0,0,0.6)', 28, 0, 12], maxW: 980 });
  rr(60, 620, 960, 140, 26); fillPath(RED); text('KAPTAAN PAR 1 SAAL KA BAN', 540, 694, { font: AF(92), fill: '#fff', maxW: 900 });
  chip('CAPE TOWN · 24 MARCH 2018', 540, 838, { bg: CR, fg: G, font: IF(900, 42), h: 82 });
  lens(540, 1250, 330, () => { for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, 900 + i * 90, 1080, 90); } closeUp(520, 1262, 1.0, 0.3, { rub: 0.9 }); }, { ring: AMB, lw: 14 });
  viewfinder(0, 1, 'TV CAMERA', 892, 1620);
  withT(() => { rr(-170, -62, 340, 124, 22); fillPath(CR, RED, 8); text('CAMERE NE', 0, -24, { font: AF(50), fill: G }); text('PAKDA!', 0, 30, { font: AF(56), fill: RED }); }, { x: 236, y: 1520, r: -0.06 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
