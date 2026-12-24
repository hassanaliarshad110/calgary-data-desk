/* CRICKET KAHANI — Aakhri Gend: Ek taang par 201, Maxwell vs Afghanistan (World Cup, Wankhede Stadium, Mumbai, 7 November 2023). Vertical 1080x1920.
   The thread through the scenes is the number of runs still needed: 201 at 91 for 7, then 21 before the 47th over, where the win and the double hundred
   needed the same 21, counted down ball by ball (dot, 6, 6, 4, 6).
   Only what the sources give is shown (claims.md). The shot directions on the pitch map are a drawing, not a wagon wheel; "first" is said only of the
   double hundred in a chase (Shubman Gill's 223* in 2026 is now the highest score in a chase), with "men's ODI" on screen.
   Plain kits, no badges, no logos, no likenesses. Afghanistan's innings and Zadran's hundred get their own scene; the dropped catch is shown without a name.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const GOLD = '#F4C430', GOLD2 = '#c9971a', AGR = '#0d5c36', AGR2 = '#083d24', AFB = '#1d63d8', AFB2 = '#123f8f', NIGHT = '#06101f', SLATE = 'rgba(6,14,28,0.94)', EDGE = '#2b4366', DIM = '#33486a';
/* stylised figures in plain kits */
const MAXW = kitOf(GOLD, null, { name: 'Batter', height: 430, skin: '#e2b592', hair: { style: 'short', color: '#6b4a2a' }, pants: GOLD });
const CUMM = kitOf(GOLD, null, { name: 'Partner', height: 450, skin: '#e6bd9c', hair: { style: 'short', color: '#a8813f' }, pants: GOLD });
const ZAMP = kitOf(GOLD, null, { name: 'Next man', height: 410, skin: '#e2b592', hair: { style: 'short', color: '#c9a24f' }, pants: GOLD });
const ZADR = kitOf(AFB, null, { name: 'Opener', height: 425, skin: '#d2a078', hair: { style: 'short', color: '#17100b' }, pants: AFB });
const FLDR = kitOf(AFB, null, { name: 'Fielder', height: 420, skin: '#d2a078', hair: { style: 'short', color: '#17100b' }, pants: AFB });

/* ---------- this episode's own drawing ---------- */
function thump(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.1 * (1 - ease('expoOut', k / 0.26)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.6)', 22, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function shade2(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
/* a batting lid: dome, peak and grille; dir = which way the peak points */
function lid(spec, p, x, gy, sc, dir = 1, col = AGR) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'), r = solve(spec, p).hr * sc, dk = shade(col, -0.4);
  C.save(); C.translate(hx, hy); C.scale(dir, 1); C.lineCap = 'round'; C.beginPath(); C.arc(0, -r * 0.12, r * 1.16, Math.PI * 0.98, TAU * 1.01); C.closePath(); fillPath(col, dk, 4);
  rr(-r * 1.2, -r * 0.2, r * 0.5, r * 0.7, r * 0.2); fillPath(col, dk, 4); rr(r * 0.2, -r * 0.3, r * 1.3, r * 0.2, r * 0.08); fillPath(dk);
  C.strokeStyle = '#d9dee4'; C.lineWidth = Math.max(3, r * 0.075); for (const k of [0.12, 0.42, 0.72]) { C.beginPath(); C.moveTo(r * 0.3, r * k); C.quadraticCurveTo(r * 0.9, r * (k + 0.08), r * 1.22, r * k); C.stroke(); }
  C.beginPath(); C.moveTo(r * 1.22, -r * 0.1); C.lineTo(r * 1.22, r * 0.76); C.stroke(); C.fillStyle = 'rgba(255,255,255,0.25)'; C.beginPath(); C.ellipse(-r * 0.32, -r * 0.8, r * 0.36, r * 0.13, -0.35, 0, TAU); C.fill(); C.restore(); }
/* white pads over both shins */
function pads(spec, p, x, gy, sc) { C.lineCap = 'round'; for (const s of ['L', 'R']) { const [kx, ky] = jointPos(spec, p, x, gy, sc, 'kne' + s), [ax, ay] = jointPos(spec, p, x, gy, sc, 'ank' + s);
  C.strokeStyle = '#cfd4cf'; C.lineWidth = 42 * sc; C.beginPath(); C.moveTo(kx, ky - 26 * sc); C.lineTo(ax, ay - 4 * sc); C.stroke(); C.strokeStyle = '#f6f4ec'; C.lineWidth = 34 * sc; C.beginPath(); C.moveTo(kx, ky - 26 * sc); C.lineTo(ax, ay - 4 * sc); C.stroke(); } }
function redZig(x, y, t, n = 3, r = 60) { C.strokeStyle = RED; C.lineWidth = 7; C.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = -0.6 + i * 0.6, r0 = r + 12 * Math.sin(t * 14 + i), r1 = r0 + 44; C.beginPath(); C.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); C.lineTo(x + Math.cos(a + 0.14) * (r0 + 20), y + Math.sin(a + 0.14) * (r0 + 20)); C.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); C.stroke(); } }
/* standing on one leg, the bat as a prop under the right hand */
function oneLeg(t, yaw = 0.3) { const p = MOVES.idle(t, { seed: 9 }); p.yaw = yaw; p.legL.sw = 0.85; p.legL.kn = 1.75; p.lean = 0.05; p.armR.ab = 0.32; p.armR.sw = 0.1; p.armR.el = 0.1; p.armL.ab = 0.5; p.armL.sw = -0.1; p.handR = 'fist'; p.face.expr = 'determined'; return p; }
function drawOneLeg(t, x, gy, sc, yaw = 0.3) { const p = oneLeg(t, yaw); shade2(x, gy, 80 * sc); const [wx, wy] = jointPos(MAXW, p, x, gy, sc, 'wriR'); bat(wx, wy + 8 * sc, 0.04, Math.max(0.6, (gy - wy - 8 * sc) / 150)); drawChar(MAXW, p, x, gy, sc, { t }); lid(MAXW, p, x, gy, sc, 1); }
/* feet planted; k = 0..1 through one swing of the bat */
function planted(t, k) { const p = MOVES.idle(t, { seed: 5 }); p.yaw = -1.2; p.legL.kn = p.legR.kn = 0.3; p.legL.ab = 0.16; p.legR.ab = 0.16; p.handL = p.handR = 'fist'; p.lean = 0.1 - 0.16 * k; p.armL.sw = p.armR.sw = 0.5 + 0.7 * k; p.armL.el = p.armR.el = 0.9 - 0.5 * k; p.armR.ab = 0.2 + 1.2 * k; p.armL.ab = 0.2 + 1.0 * k; p.face.expr = 'determined'; return p; }
function nightGround(t, gy, { y0 = 600, rows = 5, seed = 4, glow = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 900, [[0, '#050b18'], [1, '#12284a']]); C.fillRect(0, 0, 1080, 1920); floodlight(130, 330, 0.85, t, 1); floodlight(950, 330, 0.85, t, 1); crowd(y0, rows, t, seed);
  const top = y0 + rows * 40 + 10; C.fillStyle = '#155c38'; C.fillRect(0, top, 1080, 1920 - top); for (let i = 0; i < 6; i++) { C.fillStyle = i % 2 ? '#155c38' : '#12522f'; C.fillRect(0, top + i * 60, 1080, 60); } C.fillStyle = '#c9b07a'; C.fillRect(0, gy, 1080, 120); if (glow > 0) FX.glow(540, 640, 780, '255,205,110', 0.3 * glow); }
function portrait(spec, x, y, r, t, k, { expr = 'determined', ring = GOLD, bg = AGR2, helm = true } = {}) { if (k <= 0) return; const rr2 = r * Math.min(k, 1.08); C.save(); circle(x, y, rr2); C.clip(); C.fillStyle = bg; C.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4);
  const p = MOVES.idle(t, { seed: 6 }); p.yaw = 0.3; p.face.expr = expr; const sc = r / 62, gy = groundForHead(spec, y - r * 0.02, sc); drawChar(spec, p, x, gy, sc, { t }); if (helm) lid(spec, p, x, gy, sc, 1); C.restore(); circle(x, y, rr2); fillPath(null, ring, 7); }
function numCard(k, x, y, w, h, lab, val, { hot = false, vcol = GOLD, vsize = 120 } = {}) { card(k, x, y, w, h, () => { text(lab, 0, -h / 2 + 40, { font: IF(900, 26), fill: hot ? G : TAN, ls: 3 }); text(val, 0, 26, { font: AF(vsize), fill: hot ? G : vcol }); }, { bg: hot ? GOLD : SLATE, stroke: hot ? '#fff' : EDGE, lw: 6 }); }
function badge(x, y, k, str, col = GOLD) { if (k <= 0) return; withT(() => { circle(0, 0, 38); fillPath(col, '#fff', 5); text(str, 0, 4, { font: AF(52), fill: G }); }, { x, y, s: k }); }

/* last shot, as the kit's lastShot, with the end card 70 px higher: this episode's "Agli kahani" caption runs to three lines */
function finale(t, draw, cardO) { const S = TL.shot('s7'), cutK = S.cut ?? 0.66, tEnd = S.vo_at + S.vo * cutK; const [ra, rb] = splitAt(CAP_R[7], 'Agli kahani'), [ea, eb] = splitAt(CAP_E[7], 'Next:');
  if (t < tEnd) { draw(t, S, tEnd); header(); captionText(ra, ea, t - 0.1, tEnd - 0.1); } else { stripes(t * 20 - 70); C.save(); C.translate(0, -70); endCard(t, t - tEnd, cardO); C.restore(); captionText(rb, eb, t - tEnd, S.vo_at + S.vo + 0.6 - tEnd); } }

const DRAW_FN = {
  /* hook: the picture of the title in the first second, then the number, then whose it was */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tN = VR(0, NP(0, 0.143)) + 0.02, tW = VR(0, NP(0, 0.339)) + 0.05, tL = VR(0, 0.78);
    C.fillStyle = rgrad(540, 620, 60, 1250, [[0, '#14522f'], [1, '#03100a']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 620, n: 40, a: 0.045, inner: 460 }); FX.glow(540, 560, 600, '244,196,48', 0.16);
    shake(t, 0.08, 0.3, 14, () => { const k = pop(t, 0.08, 0.35); if (k > 0) withT(() => chip('EK TAANG PAR…', 0, 0, { bg: CR, fg: G, font: AF(84), h: 124, padX: 44 }), { x: 540, y: 310, s: k, r: -0.02 }); });
    drawOneLeg(t, 540, 1200, 0.96); { const [kx, ky] = jointPos(MAXW, oneLeg(t), 540, 1200, 0.96, 'kneL'); redZig(kx + 6, ky, t, 3, 58); }
    shake(t, tN, 0.3, 16, () => thump('201?', 540, 590, t, tN, 270, GOLD)); FX.sparks(t, { x: 540, y: 560, t0: tN, n: 36 });
    const kw = pop(t, tW, 0.4); if (kw > 0) withT(() => chip('WORLD CUP 2023', 0, 0, { bg: SLATE, fg: CR, font: AF(46), h: 76, padX: 26 }), { x: 214, y: 900, s: kw, r: -0.02 });
    const kg = pop(t, tW + 0.45, 0.4); if (kg > 0) withT(() => chip('GLENN MAXWELL', 0, 0, { bg: GOLD, fg: G, font: AF(46), h: 76, padX: 26 }), { x: 866, y: 900, s: kg, r: 0.02 });
    const ks = pop(t, tL, 0.4); if (ks > 0) withT(() => chip('LAGBHAG YAHI KIYA!', 0, 0, { bg: RED, fg: '#fff', font: AF(50), h: 80, padX: 28 }), { x: 872, y: 1130, s: ks, r: -0.03 });
    flash(t, 0.08, 0.18); flash(t, tN, 0.18, '255,235,170', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide in the afternoon: the date, the ground, Afghanistan's total, and the opener's hundred */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, NP(1, 0.192)) + 0.05, tZ = VR(1, NP(1, 0.49)) + 0.05, tF = VR(1, NP(1, 0.711)) + 0.05, gy = 1050;
    daySky('#8fc7e8', '#f6e6b8'); FX.glow(880, 520, 320, '255,236,170', 0.4); circle(880, 520, 44); fillPath('#fff4c8'); dayCrowd(600, 5, t, 12); field(gy, 800);
    dateCard('7 NOVEMBER 2023', 'WANKHEDE STADIUM, MUMBAI', 'WORLD CUP · MATCH 39', t, { y: 340, t0: 0.1, t1: 0.55, size: 110 });
    const ka = pop(t, tA, 0.45); card(ka, 410, 668, 700, 124, () => { rr(-332, -40, 18, 80, 7); fillPath(AFB); text('AFGHANISTAN', -298, 4, { font: AF(56), fill: CR, align: 'left' }); text('50 OVER', 20, 8, { font: IF(800, 23), fill: TAN, align: 'left', ls: 1 }); text('291/5', 332, 6, { font: AF(88), fill: AMB, align: 'right' }); }, { bg: SLATE, stroke: EDGE, lw: 6 });
    if (t >= tZ - 0.1) { const u = clamp((t - tZ + 0.1) / 0.5), x = 905, sc = 0.78, p = MOVES.idle(t, { seed: 2 }); p.yaw = -0.3; p.armR.ab = 2.6 * ease('out', u); p.armR.el = 0.1; p.handR = 'fist'; p.armL.ab = 0.3 + 1.9 * ease('out', clamp((t - tZ - 0.2) / 0.5)); p.face.expr = 'happy';
      shade2(x, gy, 70); { const [wx, wy] = jointPos(ZADR, p, x, gy, sc, 'wriR'); bat(wx, wy, Math.PI + 0.1, sc); } drawChar(ZADR, p, x, gy, sc, { t }); lid(ZADR, p, x, gy, sc, -1, AFB2);
      const kl = pop(t, tZ + 0.2, 0.4); if (kl > 0) withT(() => { box(0, 0, 540, 170, { bg: SLATE, stroke: AFB, lw: 6 }); text('IBRAHIM ZADRAN', 0, -36, { font: AF(58), fill: CR }); text('129*', -116, 38, { font: AF(62), fill: AMB }); text('143 GEND', 86, 42, { font: IF(900, 28), fill: TAN, ls: 3 }); }, { x: 400, y: 900, s: kl }); }
    const kf = pop(t, tF, 0.4); if (kf > 0) shake(t, tF, 0.3, 8, () => withT(() => { rr(-470, -48, 940, 96, 20); fillPath(AMB, '#fff', 5); text('WORLD CUP MEIN AFGHANISTAN KA PEHLA SHATAK', 0, 3, { font: AF(46), fill: G }); }, { x: 540, y: 1108, s: kf, r: -0.008 }));
    flash(t, 0.1, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* the scoreboard: seven down for 91, and how far away the target still is; then the two men left */
  s2: t => { const S = TL.shot('s2'), d = S.dur, t91 = VR(2, 0.2), tJ = VR(2, NP(2, 0.37)) + 0.05, tM = VR(2, NP(2, 0.638)) + 0.05, tC = VR(2, NP(2, 0.802)) + 0.05;
    stripes(t * 14); tint('rgba(4,10,22,0.84)'); FX.glow(540, 560, 560, '179,32,42', 0.14 * fade(t, t91, 0.3));
    chip('AUSTRALIA · TARGET 292', 540, 290, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.05, 0.15) });
    for (let i = 0; i < 7; i++) { const tt = 0.2 + i * (Math.max(0.5, t91 - 0.25) / 7), k = pop(t, tt, 0.3); if (k <= 0) continue; const x = 540 + (i - 3) * 122; withT(() => { rr(-46, -46, 92, 92, 18); fillPath(DRED, RED, 5); for (const dx of [-18, 0, 18]) { rr(dx - 5, -26, 10, 46, 3); fillPath(CR); } rr(-26, -34, 52, 7, 3); fillPath(AMB); C.strokeStyle = '#fff'; C.lineWidth = 7; C.lineCap = 'round'; C.beginPath(); C.moveTo(-30, 30); C.lineTo(30, -30); C.stroke(); }, { x, y: 386, s: k, r: (hash(i * 5) - 0.5) * 0.12 }); }
    shake(t, t91, 0.35, 18, () => thump('91/7', 540, 622, t, t91, 250, '#fff')); FX.shockwave(t, { x: 540, y: 590, t0: t91, col: '255,120,120' });
    chip('19th OVER', 540, 752, { bg: RED, fg: '#fff', font: AF(42), h: 66, padX: 24, a: fade(t, t91 + 0.3, 0.2) });
    const kb = fade(t, tJ - 0.15, 0.25); if (kb > 0) { C.save(); C.globalAlpha = kb; const x0 = 110, w = 860, y = 836, h = 44, e = ease('out', clamp((t - tJ + 0.15) / 0.6)); rr(x0 - 8, y - h / 2 - 8, w + 16, h + 16, 30); fillPath('rgba(4,10,22,0.92)', EDGE, 4); rr(x0, y - h / 2, Math.max(h, w * 91 / 292 * e), h, h / 2); fillPath(GOLD);
      text('91', x0 + w * 91 / 292 * e - 30, y + 2, { font: AF(30), fill: G, align: 'right' }); text('292', x0 + w - 16, y + 1, { font: AF(30), fill: TAN, align: 'right' }); C.restore(); }
    const kj = pop(t, tJ, 0.4); if (kj > 0) shake(t, tJ, 0.3, 10, () => withT(() => { rr(-390, -54, 780, 108, 22); fillPath(AMB, '#fff', 6); text('JEET ABHI 201 RUN DOOR', 0, 4, { font: AF(66), fill: G }); }, { x: 540, y: 938, s: kj, r: -0.01 }));
    portrait(MAXW, 150, 1076, 68, t, pop(t, tM, 0.4)); const k1 = pop(t, tM + 0.12, 0.35); if (k1 > 0) withT(() => chip('MAXWELL', 0, 0, { bg: SLATE, fg: GOLD, font: AF(46), h: 74, padX: 24 }), { x: 340, y: 1076, s: k1 });
    portrait(CUMM, 580, 1076, 68, t, pop(t, tC, 0.4), { expr: 'neutral' }); const k2 = pop(t, tC + 0.12, 0.35); if (k2 > 0) withT(() => { rr(-170, -52, 340, 104, 18); fillPath(SLATE, EDGE, 4); text('PAT CUMMINS', 0, -16, { font: AF(44), fill: CR }); text('KAPTAAN', 0, 28, { font: IF(900, 24), fill: AMB, ls: 4 }); }, { x: 838, y: 1076, s: k2 });
    flash(t, t91, 0.2, '255,200,200', 0.5); header(); caption(2, t - 0.1, d - 0.1); },
  /* under the lights, close: the chance that went down; the hundred; the cramp; the next man padded up at the rope */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tD = VR(3, 0.25), tH = VR(3, NP(3, 0.341)) + 0.05, tC = VR(3, 0.47), tG = VR(3, NP(3, 0.543)) + 0.08, tZ = VR(3, NP(3, 0.74)) + 0.05, gy = 1090;
    nightGround(t, gy, { y0: 560, rows: 5, seed: 9 });
    if (t < tH) { /* the catch: ball up, into the hands, and out */
      const fx = 540, sc = 0.86, u = clamp((t - (tD - 0.75)) / 0.75), p = MOVES.idle(t, { seed: 3 }); p.yaw = 0.2; const up = t < tD + 0.25 ? 1 : 1 - clamp((t - tD - 0.25) / 0.4); p.armL.ab = p.armR.ab = 2.5 * up + 0.2; p.armL.el = p.armR.el = 0.25; p.face.expr = t > tD + 0.1 ? 'sad' : 'neutral'; p.head.pitch = t > tD + 0.2 ? 0.25 : -0.3;
      shade2(fx, gy, 70); drawChar(FLDR, p, fx, gy, sc, { t }); const hy = gy - 470;
      if (t < tD) ballFly(t, tD - 0.75, 0.75, [860, 240], [fx, hy], { arc: -60, r: 16, e: 'in' }); else { const v = t - tD, by = Math.min(gy - 14, hy + 60 * v + 1500 * v * v), bx = fx + 120 * v; ball(bx, by, 16, { rot: t * 9 }); }
      chip('MAXWELL 33*', 540, 290, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.05, 0.15) });
      if (t >= tD + 0.12) shake(t, tD + 0.12, 0.3, 12, () => stamp('33 PAR CATCH CHHOOTA', 540, 476, t, tD + 0.12, { col: '#fff', size: 76, r: -0.03, bg: RED })); flash(t, tD, 0.12, '255,255,255', 0.3); }
    else { /* a hundred, then the legs go */
      const fall = ease('inOut', clamp((t - tG) / 0.4)), x = 560, sc = 0.92, p = MOVES.idle(t, { seed: 4 }); p.yaw = 0.35; p.lean = 0.1 * (1 - fall); p.legL.kn = 0.5 * (1 - fall) + 0.15; p.legR.kn = 0.2; p.armL.sw = 0.5; p.armL.el = 0.6; p.armR.ab = 0.3 + 1.0 * fall; p.face.expr = t >= tC ? 'shout' : 'determined';
      shade2(x - 200 * fall, gy, 90 + 110 * fall); C.save(); C.translate(x, gy - 34 * fall); C.rotate(-Math.PI / 2 * fall); drawChar(MAXW, p, 0, 0, sc, { t }); lid(MAXW, p, 0, 0, sc, 1); C.restore();
      if (fall < 1) { const [kx, ky] = jointPos(MAXW, p, x, gy, sc, 'kneL'); if (t >= tC) redZig(kx + 10, ky, t); } else redZig(x - 150, gy - 120, t, 3, 50);
      if (fall > 0.2) bat(x + 150, gy + 30, 1.45, 0.8);
      const kh = pop(t, tH, 0.4); if (kh > 0) withT(() => chip('100: 76 GEND', 0, 0, { bg: GOLD, fg: G, font: AF(56), h: 90, padX: 30 }), { x: 300, y: 300, s: kh, r: -0.015 });
      const kc = pop(t, tC, 0.35); if (kc > 0) withT(() => chip('CRAMP!', 0, 0, { bg: RED, fg: '#fff', font: AF(64), h: 96, padX: 30 }), { x: 800, y: 300, s: kc, r: 0.03 });
      const kg = pop(t, tG + 0.3, 0.4); if (kg > 0) shake(t, tG + 0.3, 0.3, 10, () => withT(() => chip('ZAMEEN PAR GIR PADE', 0, 0, { bg: SLATE, fg: CR, font: AF(50), h: 82, padX: 28 }), { x: 330, y: 830, s: kg, r: -0.02 }));
      if (t >= tZ - 0.1) { const kz = pop(t, tZ, 0.45), zx = 900, zs = 0.66, zp = MOVES.idle(t, { seed: 8 }); zp.yaw = -0.5; zp.handR = 'fist'; zp.armR.ab = 0.25; C.save(); C.globalAlpha = clamp(kz); C.strokeStyle = CR; C.lineWidth = 9; C.beginPath(); C.moveTo(700, 835); C.quadraticCurveTo(900, 800, 1090, 860); C.stroke();
        shade2(zx, 850, 50); drawChar(ZAMP, zp, zx, 850, zs, { t }); pads(ZAMP, zp, zx, 850, zs); lid(ZAMP, zp, zx, 850, zs, -1); { const [wx, wy] = jointPos(ZAMP, zp, zx, 850, zs, 'wriR'); bat(wx, wy, 0.08, zs); } C.restore();
        if (kz > 0) withT(() => { rr(-215, -58, 430, 116, 20); fillPath(CR, G, 6); text('ADAM ZAMPA', 0, -18, { font: AF(48), fill: G }); text('PAD PEHENKAR TAIYAAR', 0, 30, { font: IF(900, 25), fill: AGR, ls: 2 }); }, { x: 800, y: 492, s: kz }); } }
    header(); caption(3, t - 0.1, d - 0.1); },
  /* the ground from above: one dot that does not move, the ball going everywhere; then who made the 202 */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tP = VR(4, NP(4, 0.161)) + 0.05, tB = VR(4, NP(4, 0.357)) + 0.05, tC = VR(4, NP(4, 0.583)) + 0.05, cy = 660, ST = [540, cy + 74], NS = [540, cy - 74];
    stripes(t * 16, true); tint('rgba(4,10,24,0.76)');
    const k0 = pop(t, 0.06, 0.4) * (1 - fade(t, tP - 0.15, 0.15)), kp = pop(t, tP, 0.4);
    if (k0 > 0) withT(() => chip('PAR MAXWELL UTHE', 0, 0, { bg: GOLD, fg: G, font: AF(56), h: 88, padX: 32 }), { x: 540, y: 292, s: k0 });
    if (kp > 0) withT(() => chip('PAIR NAHIN HILE · KHADE-KHADE SHOT', 0, 0, { bg: CR, fg: G, font: AF(50), h: 84, padX: 28 }), { x: 540, y: 292, s: kp });
    groundTop(540, cy, 440, 286, { pl: 204, pw: 60 });
    const SH = [[-1, [150, 560], '4'], [1, [962, 610], '6'], [-1, [240, 880], '6'], [1, [900, 850], '4'], [-1, [330, 420], '6'], [1, [770, 410], '6']], gap = Math.min(0.42, Math.max(0.25, (tC - tB) / 4.2));
    SH.forEach(([s, to, v], j) => { const t0 = tB + j * gap; ballFly(t, t0, 0.42, ST, to, { arc: v === '6' ? 70 : 10, r: 12, e: 'out' }); badge(to[0], to[1], pop(t, t0 + 0.4, 0.3), v, v === '6' ? AMB : CR); });
    const pulse = 0.5 + 0.5 * Math.sin(t * 6); circle(ST[0], ST[1], 34 + 14 * pulse); fillPath(null, `rgba(244,196,48,${0.85 - 0.55 * pulse})`, 6);
    dot(ST[0], ST[1], GOLD, { r: 20, ring: '#fff' }); dot(NS[0], NS[1], GOLD, { r: 17, ring: AGR });
    chip('MAXWELL', ST[0] + 112, ST[1] + 4, { bg: 'rgba(5,24,17,0.92)', fg: GOLD, font: IF(900, 24), h: 40, padX: 14 }); chip('CUMMINS', NS[0] - 112, NS[1] - 4, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 24), h: 40, padX: 14 });
    const kc = pop(t, tC, 0.45); card(kc, 540, 1062, 960, 176, () => { text('8th WICKET · 202* RUN KI SAAJHEDAARI', 0, -56, { font: IF(900, 27), fill: TAN, ls: 3 }); const x0 = -440, w = 880, e = ease('out', clamp((t - tC - 0.15) / 0.7)), wm = w * 179 / 202 * e, wc = w * 12 / 202 * e, we = w * 11 / 202 * e;
      rr(x0, -26, w, 62, 14); fillPath('#101c30'); rr(x0, -26, Math.max(20, wm), 62, 14); fillPath(GOLD); C.fillStyle = AGR; C.fillRect(x0 + wm, -26, wc, 62); C.fillStyle = '#8894a8'; C.fillRect(x0 + wm + wc, -26, we, 62);
      text('MAXWELL ' + Math.round(179 * e), x0 + 22, 7, { font: AF(44), fill: G, align: 'left' });
      C.globalAlpha = fade(t, tC + 0.6, 0.25); rr(-150, 50, 26, 26, 6); fillPath(AGR, CR, 2); text('CUMMINS 12* (68 GEND)', -112, 65, { font: IF(900, 25), fill: CR, align: 'left' });
      C.globalAlpha = fade(t, tC + 0.85, 0.25); rr(262, 50, 26, 26, 6); fillPath('#8894a8', CR, 2); text('EXTRA 11', 300, 65, { font: IF(900, 25), fill: TAN, align: 'left' }); C.globalAlpha = 1; }, { bg: SLATE, stroke: EDGE, lw: 6 });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* side-on under the lights: one over, two counters with the same number, five balls */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tW = VR(5, NP(5, 0.155)) + 0.05, tD = VR(5, NP(5, 0.37)) + 0.05, tDot = VR(5, 0.6), HIT = [VR(5, 0.70), VR(5, 0.772), VR(5, 0.848), VR(5, 0.945)], RUNS = [6, 6, 4, 6], gy = 1090, bx = 720;
    const done = t >= HIT[3]; nightGround(t, gy, { y0: 690, rows: 4, seed: 15, glow: fade(t, HIT[3], 0.3) });
    let need = 21; RUNS.forEach((r, i) => { if (t >= HIT[i]) need -= r; }); const last = HIT.filter(h => t >= h).pop() ?? -9;
    chip('47th OVER · BOWLER: MUJEEB UR RAHMAN', 540, 290, { bg: CR, fg: G, font: AF(46), h: 78, padX: 28, a: fade(t, 0.05, 0.15) });
    const b1 = (t - last) < 0.25 ? 1 + 0.12 * (1 - (t - last) / 0.25) : 1;
    numCard(pop(t, tW, 0.4) * b1, 285, 462, 440, 216, 'JEET KE LIYE', done ? 'JEET!' : String(need), { hot: done, vsize: done ? 104 : 128 });
    numCard(pop(t, tD, 0.4) * b1, 795, 462, 440, 216, 'DOHRE SHATAK KE LIYE', done ? '201*' : String(need), { hot: done, vsize: done ? 104 : 128 });
    if (t >= tD + 0.25 && !done && need === 21) text('=', 540, 470, { font: AF(90), fill: AMB, a: fade(t, tD + 0.25, 0.2) });
    [['•', tDot], ['6', HIT[0]], ['6', HIT[1]], ['4', HIT[2]], ['6', HIT[3]]].forEach(([v, tt], i) => { const x = 540 + (i - 2) * 124, k = pop(t, tt + (i ? 0.12 : 0), 0.3); circle(x, 652, 44); fillPath('rgba(4,10,22,0.85)', EDGE, 4); if (k > 0) withT(() => { circle(0, 0, 44); fillPath(v === '6' ? AMB : v === '4' ? CR : DIM, '#fff', 5); text(v, 0, v === '•' ? -2 : 4, { font: AF(60), fill: v === '•' ? CR : G }); }, { x, y: 652, s: k }); });
    stumps(t, 1e9, bx + 96, gy, 0.7);
    let sw = 0; HIT.forEach(h => { const u = (t - (h - 0.14)) / 0.34; if (u > 0 && u < 1.6) sw = Math.max(sw, u < 1 ? ease('out', u) : Math.max(0, 1 - (u - 1) / 0.6)); });
    const doneP = t >= HIT[3] + 0.45; const p = doneP ? MOVES.idle(t, { seed: 5 }) : planted(t, sw); if (doneP) { p.yaw = -0.3; p.armL.ab = p.armR.ab = 1.5; p.armL.el = p.armR.el = 0.05; p.face.expr = 'happy'; p.handR = 'fist'; }
    shade2(bx, gy, 80); drawChar(MAXW, p, bx, gy, 0.9, { t }); lid(MAXW, p, bx, gy, 0.9, doneP ? 1 : -1); { const [wx, wy] = jointPos(MAXW, p, bx, gy, 0.9, 'wriR'); bat(wx, wy, doneP ? Math.PI * 0.5 : lerp(2.5, 0.6, sw), 0.9); }
    { const cp = MOVES.idle(t, { seed: 11 }); cp.yaw = 0.9; shade2(150, gy, 60); drawChar(CUMM, cp, 150, gy, 0.74, { t }); lid(CUMM, cp, 150, gy, 0.74, 1); }
    HIT.forEach((h, i) => { ballFly(t, h - 0.3, 0.3, [250, 860], [bx - 80, 1000], { arc: -20, r: 13 }); ballFly(t, h, 0.75, [bx - 80, 1000], RUNS[i] === 6 ? [i % 2 ? 60 : 180, 520 - i * 20] : [-40, 1010], { arc: RUNS[i] === 6 ? 210 : 20, r: 13, e: 'out' }); if (t >= h && t < h + 0.2) FX.glow(bx - 80, 1000, 150, '255,240,200', 0.6 * (1 - (t - h) / 0.2)); });
    if (done) { FX.confetti(t, { t0: HIT[3], n: 130 }); FX.shockwave(t, { x: 540, y: 462, t0: HIT[3], col: '255,220,150' }); }
    HIT.forEach((h, i) => flash(t, h, 0.12, '255,245,220', i === 3 ? 0.75 : 0.28)); header(); caption(5, t - 0.1, d - 0.1); },
  /* the numbers of the innings, what was first about it, and the result */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tb = VR(6, 0.19), t4 = VR(6, 0.36), t6 = VR(6, 0.47), tF = VR(6, NP(6, 0.558)) + 0.05, tR = VR(6, NP(6, 0.809)) + 0.05;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0f3d26'], [1, '#04110b']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 400, 560, '244,196,48', 0.16);
    shake(t, 0.08, 0.35, 14, () => thump('201*', 540, 392, t, 0.08, 250, GOLD)); text('GLENN MAXWELL · NOT OUT', 540, 536, { font: IF(900, 28), fill: CR, ls: 5, a: fade(t, 0.3, 0.25) });
    [['128', 'GEND', tb], ['21', 'CHAUKE', t4], ['10', 'CHHAKKE', t6]].forEach(([n, l, tt], i) => { const k = pop(t, tt, 0.4); if (k <= 0) return; card(k, 200 + i * 340, 668, 312, 178, () => { text(count(+n, (t - tt) / 0.4), 0, -18, { font: AF(104), fill: AMB }); text(l, 0, 56, { font: IF(900, 27), fill: CR, ls: 4 }); }, { bg: SLATE, stroke: EDGE, lw: 6 }); });
    const kf = pop(t, tF, 0.4); if (kf > 0) shake(t, tF, 0.3, 10, () => withT(() => { rr(-460, -72, 920, 144, 24); fillPath(GOLD, '#fff', 6); text("MEN'S ODI · RUN-CHASE KA", 0, -30, { font: IF(900, 30), fill: AGR2, ls: 3 }); text('PEHLA DOHRA SHATAK', 0, 26, { font: AF(68), fill: G }); }, { x: 540, y: 852, s: kf, r: -0.01 }));
    const kr = pop(t, tR, 0.45); card(kr, 540, 1040, 960, 196, () => { [['AFGHANISTAN', '50 OVER', '291/5', AFB], ['AUSTRALIA', '46.5 OVER', '293/7', GOLD]].forEach(([n, o, v, col], i) => { const yy = -46 + i * 92; if (i) { C.fillStyle = EDGE; C.fillRect(-440, yy - 46, 610, 3); } rr(-448, yy - 28, 16, 56, 6); fillPath(col); text(n, -416, yy + 2, { font: AF(46), fill: CR, align: 'left' }); C.font = AF(46); const nw = C.measureText(n).width; text(o, -416 + nw + 18, yy + 5, { font: IF(800, 22), fill: TAN, align: 'left' }); text(v, 176, yy + 4, { font: AF(64), fill: AMB, align: 'right' }); });
      withT(() => { rr(-130, -74, 260, 148, 18); fillPath(RED, '#fff', 5); text('3 WICKET SE JEET', 0, -34, { font: IF(900, 23), fill: '#fff', ls: 1 }); text('SEMI-FINAL', 0, 10, { font: AF(46), fill: '#fff' }); text('MEIN', 0, 50, { font: IF(900, 24), fill: AMB, ls: 5 }); }, { x: 326, y: 0, r: 0.03 }); }, { bg: SLATE, stroke: EDGE, lw: 6 });
    flash(t, 0.08, 0.2, '255,235,170', 0.5); flash(t, tF, 0.14, '255,235,170', 0.3); header(); caption(6, t - 0.1, d - 0.1); },
  /* the morning-after front page with the captain's words; the question; then the end card */
  s7: t => finale(t, (t, S, tEnd) => { const tQ = Math.min(VR(7, NP(7, 0.243)) + 0.05, tEnd - 1.3);
    stripes(t * 18); tint('rgba(4,12,10,0.8)'); FX.glow(540, 640, 640, '244,196,48', 0.14);
    C.save(); C.translate(540, 640); C.scale(0.86, 0.86); C.translate(-540, -640); paper(t, 0.08, { y: 640, mast: 'KAHANI TIMES', date: 'MUMBAI · 7 NOVEMBER 2023', head: ['“THE GREATEST', 'ODI INNINGS', 'THAT’S EVER', 'HAPPENED”'], sub: '— PAT CUMMINS, AUSTRALIA KE KAPTAAN', hsize: 92, rot: -0.03, w: 880, from: 1 }); C.restore();
    const km = pop(t, 0.7, 0.4); if (km > 0) withT(() => chip('MAXWELL 201*', 0, 0, { bg: GOLD, fg: G, font: AF(46), h: 74, padX: 24 }), { x: 800, y: 306, s: km, r: 0.06 });
    const kk = pop(t, tQ, 0.4); if (kk > 0) shake(t, tQ, 0.3, 12, () => withT(() => chip('AUR AAP KYA KEHTE HAIN?', 0, 0, { bg: AMB, fg: G, font: AF(64), h: 106, padX: 34 }), { x: 540, y: 1080, s: kk, r: -0.015 })); flash(t, 0.08, 0.16, '255,235,170', 0.35); },
    { q: 'SABSE MAHAAN ODI PAARI?', next: 'BRADMAN KI TRAINING' }),
};
window.drawCover = () => { C.fillStyle = rgrad(540, 1150, 80, 1500, [[0, '#17603a'], [1, '#03100a']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(0.4, { cx: 540, cy: 1200, n: 44, a: 0.05, inner: 500 }); FX.glow(540, 1250, 760, '244,196,48', 0.28);
  rr(60, 190, 960, 150, 26); fillPath(RED); text('EK TAANG PAR', 540, 270, { font: AF(116), fill: '#fff' });
  text('201*', 540, 610, { font: AF(390), fill: GOLD, shadow: ['rgba(0,0,0,0.55)', 26, 0, 12] });
  chip('MAXWELL vs AFGHANISTAN · WORLD CUP 2023', 540, 846, { bg: CR, fg: G, font: IF(900, 36), h: 76 });
  drawOneLeg(0.4, 540, 1640, 1.32); { const [kx, ky] = jointPos(MAXW, oneLeg(0.4), 540, 1640, 1.32, 'kneL'); redZig(kx - 14, ky, 0.3, 3, 74); }
  withT(() => { rr(-160, -88, 320, 176, 22); fillPath('rgba(4,10,22,0.92)', GOLD, 6); text('91/7', 0, -24, { font: AF(96), fill: '#fff' }); text('SE JEET TAK', 0, 52, { font: IF(900, 30), fill: GOLD, ls: 3 }); }, { x: 214, y: 1180, r: -0.03 });
  withT(() => { rr(-160, -88, 320, 176, 22); fillPath(GOLD, '#fff', 6); text('128', 0, -24, { font: AF(100), fill: G }); text('GEND', 0, 52, { font: IF(900, 32), fill: G, ls: 6 }); }, { x: 866, y: 1180, r: 0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
