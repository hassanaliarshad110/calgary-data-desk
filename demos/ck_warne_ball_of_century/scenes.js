/* CRICKET KAHANI — Shane Warne's "Ball of the Century" to Mike Gatting, England v Australia, 1st Ashes Test, Old Trafford, 4 June 1993. Vertical 1080x1920.
   Players are stylised figures in plain whites; cap and chip colours only tell the sides apart. No footage, photos, crests or logos.
   The delivery is drawn as a diagram seen from the bowler's end (off stump on the left for a right-hander); sideways distances are exaggerated so the path can be read. */
const ENG = '#1c2f5e', AUS = '#1f6b45', AUSD = '#154a30', GOLD = '#f2c230', NAVY = '#0b1410', BRICK = '#a5503c', BRICK2 = '#7c3a2b', SOFT = '#ff8f8f';
const WARNE = kitOf(WHITE, null, { name: 'Warne', height: 450, build: 'average', skin: '#ecc19c', hair: { style: 'spiky', color: '#e8cf6a' }, browColor: '#b0913f', eyes: '#3d5a80' });
const GATT = kitOf(WHITE, ENG, { name: 'Gatting', height: 420, build: 'chubby', skin: '#e2b08c', hair: { style: 'short', color: '#3d2c1e' }, beard: 'full', beardColor: '#3d2c1e' });
const BORDER = kitOf(WHITE, AUS, { name: 'Border', height: 425, skin: '#d9a57e', hair: { style: 'short', color: '#4a3524' } });
const AFLD = kitOf(WHITE, AUS, { name: 'Fielder', height: 430, skin: '#d8a680', hair: { style: 'short', color: '#3a2a1c' } });
const EBAT = kitOf(WHITE, ENG, { name: 'Batter', height: 440, skin: '#dcae88', hair: { style: 'short', color: '#2e2118' } });
/* a moment inside a shot: fraction f of its voice line (0 = first word, 1 = last word) */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };

/* ---------- this episode's own drawing ---------- */
function ribbon(str, y, k, { bg = RED, fg = '#fff', size = 64, x = 540, edge = CR } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 100, h = size * 1.38;
    rr(-w / 2, -h / 2, w, h, 16); fillPath(bg, edge, 5); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k }); }
function skyShade(a = 0.7, h = 340) { C.fillStyle = grad(0, 0, 0, h, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, h); }
function bail(x, y, s, r = 0) { withT(() => { rr(-19 * s, -4.5 * s, 38 * s, 9 * s, 4 * s); fillPath(RED, DRED, 1.5); }, { x, y, r }); }
/* a wicket seen from the bowler's end; u = seconds since the ball hit the off stump (u < 0: intact) */
function wkt(cx, gy, s, u = -1) { const hit = u > 0, tilt = hit ? -Math.min(0.07, u * 1.2) : 0, by = gy - 296 * s;
  for (let k = -1; k <= 1; k++) withT(() => { rr(-8 * s, -290 * s, 16 * s, 290 * s, 5 * s); fillPath(CR, '#a8966a', 2); }, { x: cx + k * 34 * s, y: gy, r: k === -1 ? tilt : 0 });
  bail(cx + 17 * s, by + (hit ? Math.min(5 * s, u * 30) : 0), s, hit ? Math.min(0.1, u) : 0);
  if (!hit) bail(cx - 17 * s, by, s);
  else { const x = cx - 17 * s - 120 * s * Math.min(u, 1.02), yy = by - 620 * s * u + 900 * s * u * u, gl = gy + 8 * s; bail(x, Math.min(yy, gl), s, yy < gl ? -u * 13 : 0.25); } }
/* the delivery: k 0..1 = flight (swerving towards leg), 1..2 = after pitching (turning back to the top of off stump). Returns [x, y, radius]. */
function bPos(k, cx, gy, s) { const P0 = [cx - 150 * s, gy + 330 * s], PB = [cx + 150 * s, gy + 95 * s], PH = [cx - 30 * s, gy - 262 * s];
  if (k <= 1) { const u = clamp(k); return [lerp(P0[0], cx + 40 * s, u) + 110 * s * u * u * u, lerp(P0[1], PB[1], u) - Math.sin(Math.PI * u) * 250 * s, lerp(42, 24, u) * s]; }
  const v = clamp(k - 1); return [lerp(PB[0], PH[0], v), lerp(PB[1], PH[1], v) - Math.sin(Math.PI * v) * 14 * s, lerp(24, 21, v) * s]; }
function trail(k, cx, gy, s) { const seg = (a, b, col) => { if (b <= a) return; C.save(); C.setLineDash([1, 20 * s + 4]); C.lineCap = 'round'; C.lineWidth = 10 * s; C.strokeStyle = col; C.beginPath();
    for (let q = a; q < b; q += 0.01) { const p = bPos(q, cx, gy, s); q === a ? C.moveTo(p[0], p[1]) : C.lineTo(p[0], p[1]); } const p = bPos(b, cx, gy, s); C.lineTo(p[0], p[1]); C.stroke(); C.restore(); };
  seg(0, Math.min(k, 1), AMB); seg(1, k, '#ffffff'); }
/* the ball in flight, the puff where it pitches and the star where it hits; tR release, tB bounce, tH hit */
function delivery(t, cx, gy, s, tR, tB, tH, { rev = 26, star = 0.4 } = {}) { if (t < tR) return; const k = t < tB ? (t - tR) / (tB - tR) : 1 + clamp((t - tB) / (tH - tB)); trail(k, cx, gy, s);
  const PB = bPos(1, cx, gy, s), PH = bPos(2, cx, gy, s); FX.dust(t, { x: PB[0], y: PB[1] + 14 * s, t0: tB, n: 12, size: 0.45 * s, col: '236,220,180' });
  if (t >= tB) { C.save(); C.globalAlpha = 0.35; C.beginPath(); C.ellipse(PB[0], PB[1] + 20 * s, 26 * s, 8 * s, 0, 0, TAU); C.fillStyle = '#5a4a2a'; C.fill(); C.restore(); }
  if (t < tH) { const p = bPos(k, cx, gy, s); ball(p[0], p[1], p[2], { rot: -t * rev }); }
  else { const u = t - tH; if (u < 0.5) ball(PH[0] - 260 * s * u, PH[1] - 150 * s * u + 500 * s * u * u, 21 * s, { rot: -t * rev, a: 1 - u / 0.5 }); FX.impactStar(t, { x: PH[0], y: PH[1], t0: tH, size: star * s, word: '' }); } }
/* a numbered step card with a pointer to a place on the picture */
function step(n, l1, l2, x, y, k, px, py, { w = 300, col = AMB } = {}) { if (k <= 0) return; C.save(); C.globalAlpha = clamp(k); C.strokeStyle = col; C.lineWidth = 4; C.setLineDash([8, 8]); C.beginPath(); C.moveTo(x, y); C.lineTo(px, py); C.stroke(); C.restore();
  withT(() => { rr(-w / 2, -52, w, 104, 18); fillPath('rgba(5,24,17,0.94)', col, 5); circle(-w / 2 + 46, 0, 28); fillPath(col); text(String(n), -w / 2 + 46, 2, { font: AF(40), fill: G });
    text(l1, -w / 2 + 88, -20, { font: IF(800, 24), fill: CR, align: 'left' }); text(l2, -w / 2 + 88, 20, { font: AF(34), fill: col, align: 'left' }); }, { x, y, s: k }); }
/* a plain red-brick pavilion with a clock: no crest, no lettering */
function pavilion(x, y, s) { withT(() => { rr(-170, -150, 340, 150, 4); fillPath(BRICK, BRICK2, 4); poly([[-190, -150], [0, -226], [190, -150]]); fillPath('#4a4f55', '#33373c', 4);
    C.fillStyle = '#f0e6cf'; for (let i = -3; i <= 3; i++) { C.fillRect(i * 44 - 12, -122, 24, 40); C.fillRect(i * 44 - 12, -62, 24, 40); } rr(-150, -18, 300, 18, 3); fillPath('#e9dfc8');
    circle(0, -176, 20); fillPath('#f4ecd8', '#33373c', 3); C.strokeStyle = '#33373c'; C.lineWidth = 3; C.beginPath(); C.moveTo(0, -176); C.lineTo(0, -189); C.moveTo(0, -176); C.lineTo(9, -172); C.stroke();
    C.fillStyle = '#33373c'; C.fillRect(-2, -268, 4, 44); poly([[2, -268], [44, -257], [2, -246]]); fillPath(CR); }, { x, y, s }); }
function qMark(x, y, k, t, col = AMB) { if (k <= 0) return; withT(() => text('?', 0, 0, { font: AF(150), fill: col, stroke: G, lw: 10 }), { x, y: y + Math.sin(t * 4) * 7, s: k, r: 0.12 }); withT(() => text('?', 0, 0, { font: AF(150), fill: col }), { x, y: y + Math.sin(t * 4) * 7, s: k, r: 0.12 }); }
function groundShadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
/* the strip of pitch seen from the bowler's end, narrowing towards the far wicket */
function farPitch(cx, gy, s, { bottom = 1920, col = PITCH } = {}) { poly([[cx - 190 * s, gy - 16 * s], [cx + 190 * s, gy - 16 * s], [cx + 190 * s + (bottom - gy) * 0.42, bottom], [cx - 190 * s - (bottom - gy) * 0.42, bottom]]); fillPath(col);
  C.fillStyle = 'rgba(244,236,216,0.9)'; C.fillRect(cx - 215 * s, gy + 44 * s, 430 * s, 5); C.fillRect(cx - 150 * s, gy - 4 * s, 300 * s, 4); }
/* Gatting at the far end, seen from the bowler's end: sw 0 = guard, 1 = pushing forward; beaten 1 = left stranded */
function gattFar(t, x, gy, sc, sw, beaten) { const p = battingPose(t, sw * 0.45, beaten, -1.2); p.face.expr = beaten > 0.5 ? 'surprised' : 'determined'; drawChar(GATT, p, x, gy, sc, { t }); const [hx, hy] = jointPos(GATT, p, x, gy, sc, 'wriR'); bat(hx - 4, hy, -(2.6 - sw * 2.2), sc * 0.86); }
function warneStand(t, x, gy, sc, { yaw = -0.6, expr = 'happy', arm = 0 } = {}) { const p = MOVES.idle(t, { seed: 4 }); p.yaw = yaw; p.face.expr = expr; p.armR.sw = 0.15 + 0.85 * arm; p.armR.el = 0.2 + 1.0 * arm; p.handR = arm > 0.3 ? 'open' : p.handR; drawChar(WARNE, p, x, gy, sc, { t }); return jointPos(WARNE, p, x, gy, sc, 'wriR'); }

const DRAW_FN = {
  /* hook: the ball itself, at full speed, and the name it was given */
  s0: t => { const S = TL.shot('s0'), d = S.dur, cx = 540, gy = 1090, s = 1.45, tR = 0.12, tB = 0.84, tH = 1.14, tN = VR(0, 0.6);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#06120e'], [0.55, '#0f3a2c'], [1, '#051510']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 860, 640, '255,210,140', 0.16); FX.speedLines(t, { cx: 540, cy: 860, n: 36, a: 0.07, inner: 540 });
    farPitch(cx, gy, s, { col: 'rgba(217,192,138,0.92)' });
    ribbon('ASHES MEIN PEHLI HI GEND', 300, pop(t, 0.03, 0.35), { bg: RED, size: 78 });
    shake(t, tH, 0.45, 22, () => { wkt(cx, gy, s, t - tH); delivery(t, cx, gy, s, tR, tB, tH, { rev: 34 }); });
    flash(t, tH, 0.22);
    stamp('BALL OF THE CENTURY', 540, 470, t, tN, { col: AMB, size: 92, r: -0.04, bg: 'rgba(5,24,17,0.95)' });
    chip('YEH NAAM DIYA: ROBIN MARLAR · SUNDAY TIMES', 540, 592, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 26), h: 48, a: fade(t, tN + 0.55) });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: Old Trafford on the second day */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tO = VR(1, 0.34), tV = VR(1, 0.6), tD = VR(1, 0.84);
    const gy = wideGround(t, { rows: 5, y0: 720, seed: 23, sky: ['#9fb7c8', '#e3e6d6'], fill: 0.92 }); pavilion(132, 712, 0.62);
    for (let k = -1; k <= 1; k++) { C.fillStyle = CR; C.fillRect(538 + k * 9, gy + 6, 4, 24); C.fillRect(537 + k * 13, gy + 404, 6, 34); }
    [[170, gy + 120, 0.3, 3, 0.5], [915, gy + 130, 0.3, 5, -0.5], [100, gy + 330, 0.38, 7, 0.6], [990, gy + 340, 0.38, 9, -0.6], [330, gy + 58, 0.26, 11, 0.4], [760, gy + 62, 0.26, 13, -0.4]].forEach(([x, y, sc, sd, yw]) => { const p = MOVES.idle(t, { seed: sd }); p.yaw = yw; drawChar(AFLD, p, x, y, sc, { t }); });
    const pb = battingPose(t, 0, 0, 0.5); drawChar(EBAT, pb, 522, gy + 84, 0.28, { t }); const pn = MOVES.idle(t, { seed: 2 }); pn.yaw = -0.4; drawChar(EBAT, pn, 590, gy + 226, 0.34, { t });
    tint('rgba(4,20,14,0.14)'); skyShade();
    dateCard('4 JUNE 1993', 'OLD TRAFFORD · MANCHESTER', 'ASHES 1993 · PEHLA TEST', t, { y: 336, t0: 0.12, t1: tO, size: 124 });
    if (t > tV + 0.12) { circle(540, 634, 36); fillPath(INK); } vsChips('ENGLAND', ENG, 'AUSTRALIA', AUS, 634, pop(t, tV, 0.45), { mid: CR, fb: GOLD, font: AF(46) });
    const kd = pop(t, tD, 0.4); if (kd > 0) withT(() => chip('DOOSRA DIN', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 90, padX: 40 }), { x: 540, y: 1196, s: kd, r: -0.03 });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard + the handover: the captain gives the ball to a 23-year-old leg-spinner */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tC = VR(2, 0.3), tT = VR(2, 0.46), tW = VR(2, 0.62), tE = VR(2, 0.86), gy = 1166; stripes(t * 22); tint('rgba(4,20,14,0.52)'); FX.glow(760, 900, 420, '255,210,140', 0.13);
    board('OLD TRAFFORD · DOOSRA DIN', [['AUSTRALIA · PEHLI PARI', '289', { col: CR, t0: 0.25 }], ['ENGLAND', '80/1', { col: AMB, t0: 0.5 }]], t, 0.08, { y: 250, rowH: 82, w: 900, vsize: 62 });
    groundShadow(215, gy + 4, 120); groundShadow(770, gy + 4, 150);
    /* Border, on the left, lobs the ball across */
    const kb = clamp((t - tT) / 0.3), pbd = MOVES.idle(t, { seed: 6 }); pbd.yaw = 0.8; pbd.face.expr = 'neutral'; pbd.armR.sw = 0.3 + 0.9 * Math.sin(Math.PI * clamp((t - tT + 0.25) / 0.6)); pbd.armR.el = 0.5; drawChar(BORDER, pbd, 215, gy, 0.9, { t }); const hb = jointPos(BORDER, pbd, 215, gy, 0.9, 'wriR');
    const tCatch = tT + 0.75, arm = clamp((t - tT) / 0.5), hw = warneStand(t, 770, gy, 0.98, { yaw: -0.55, expr: t > tCatch ? 'happy' : 'determined', arm: t > tCatch ? 0.75 + 0.1 * Math.sin((t - tCatch) * 7) : arm * 0.8 });
    if (t < tT) ball(hb[0] + 6, hb[1] + 8, 20, { rot: 0 }); else if (t < tCatch) ballFly(t, tT, 0.75, [hb[0] + 6, hb[1] - 10], [hw[0] - 8, hw[1] - 16], { arc: 190, r: 20, n: 4 });
    else { const up = Math.abs(Math.sin((t - tCatch) * 4.2)); ball(hw[0] - 6, hw[1] - 22 - up * 60, 20, { rot: -t * 22 }); }
    chip('CAPTAIN: ALLAN BORDER', 222, 750, { bg: AUSD, fg: GOLD, font: IF(800, 24), h: 46, padX: 18, a: fade(t, tC) });
    const kw = pop(t, tW, 0.45); if (kw > 0) withT(() => { C.font = AF(58); const w = Math.max(C.measureText('SHANE WARNE').width + 80, 420); rr(-w / 2, -58, w, 132, 18); fillPath(INK, GOLD, 6); text('SHANE WARNE', 0, -14, { font: AF(58), fill: CR }); text('23 SAAL · LEG-SPINNER', 0, 42, { font: IF(800, 27), fill: GOLD, ls: 2 }); }, { x: 742, y: 632, s: kw });
    card(pop(t, tE, 0.4), 478, 968, 250, 150, () => { text('ISSE PEHLE', 0, -42, { font: IF(800, 24), fill: TAN, ls: 3 }); text('11 TEST', 0, 20, { font: AF(70), fill: CR }); }, { bg: 'rgba(5,24,17,0.94)', stroke: '#2a3a33', lw: 5 });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* character close-up: Gatting takes guard */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tM = VR(3, 0.3), tR = VR(3, 0.8), gy = 1166, sc = 1.3; sideGround(t, { gy, seed: 17, y0: 640, sky: ['#a3bccb', '#e6e3cf'], fill: 0.9 });
    stumps(t, 1e9, 44, gy, 0.9);
    const tap = Math.max(0, Math.sin(t * 5.2)) * 0.12, p = battingPose(t, tap, 0, 1.25); p.face.expr = 'determined'; drawChar(GATT, p, 330, gy, sc, { t }); const [hx, hy] = jointPos(GATT, p, 330, gy, sc, 'wriR'); bat(hx + 6, hy, 0.34 - tap * 1.6, sc * 0.86);
    tint('rgba(4,20,14,0.2)'); skyShade();
    plate('MIKE GATTING', 'ENGLAND · BALLEBAAZ', CR, 350, pop(t, 0.08, 0.45));
    card(pop(t, tM, 0.45), 778, 590, 500, 190, () => { text('SPIN KHELNE KE', 0, -44, { font: IF(800, 30), fill: CR, ls: 2 }); text('MAHIR', 0, 30, { font: AF(96), fill: AMB }); }, { bg: 'rgba(5,24,17,0.95)', stroke: AMB, lw: 6 });
    chip('…AISA MAANA JAATA THA', 778, 716, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 24), h: 44, a: fade(t, tM + 0.5) });
    card(pop(t, tR, 0.4), 778, 890, 500, 210, () => { text('GATTING', -212, -62, { font: IF(800, 28), fill: TAN, align: 'left', ls: 4 }); text('4', 60, 26, { font: AF(170), fill: CR, align: 'right' }); text('RUN', 84, 52, { font: AF(60), fill: AMB, align: 'left' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map from the bowler's end, in slow motion: swerve, pitch, turn */
  s4: t => { const S = TL.shot('s4'), d = S.dur, cx = 540, gy = 800, s = 0.8, tR = VR(4, 0.0) - 0.05, tB = VR(4, 0.47), tH = VR(4, 0.84), t1 = VR(4, 0.1), t3 = VR(4, 0.66);
    daySky('#a3bccb', '#e6e3cf'); dayCrowd(420, 5, t, 31, 0.9); rr(330, 352, 420, 218, 6); fillPath('#f4f1e8', '#9aa3a0', 4);
    C.fillStyle = GRASS; C.fillRect(0, 610, 1080, 1310); for (let i = 0; i < 8; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 610 + i * 90, 1080, 90); }
    farPitch(cx, gy, s); tint('rgba(4,20,14,0.2)'); skyShade(0.8, 380);
    ribbon('SLOW MOTION', 268, pop(t, 0.04, 0.35), { bg: ENG, size: 60, edge: AMB });
    const PB = bPos(1, cx, gy, s), PH = bPos(2, cx, gy, s), fwd = ease('inOut', clamp((t - tB + 0.5) / 0.6)), beat = clamp((t - tH) / 0.25);
    shake(t, tH, 0.4, 16, () => { wkt(cx, gy, s, t - tH); gattFar(t, 772, gy + 26, 0.84, fwd, beat); delivery(t, cx, gy, s, tR, tB, tH, { rev: 9 }); });
    flash(t, tH, 0.2);
    step(1, 'HAWA MEIN', 'LEG KI TARAF', 190, 906, pop(t, t1, 0.4), 420, 930);
    step(2, 'LEG STUMP KE', 'BAHAR TAPPA', 872, 968, pop(t, tB + 0.05, 0.4), PB[0] + 24, PB[1] + 12);
    chip('WISDEN: LEG STUMP SE 6 INCH BAHAR', 800, 1062, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 22), h: 42, padX: 18, a: fade(t, tB + 0.5) });
    step(3, 'OFF STUMP KA', 'OOPARI HISSA', 214, 600, pop(t, t3, 0.4), PH[0] - 24, PH[1], { col: '#ffffff' });
    stamp('GATTING b WARNE 4', 292, 424, t, tH + 0.3, { col: RED, size: 54, r: -0.04, bg: CR });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* character close-up, then later that evening: "Warnie, what happened?" */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tL = VR(5, 0.3), tQ = VR(5, 0.76), gy = 1166, late = fade(t, tL, 0.4); sideGround(t, { gy, seed: 29, y0: 640, sky: ['#a3bccb', '#e6e3cf'], fill: 0.9 });
    wkt(118, gy, 0.86, 9);
    const pg = MOVES.idle(t, { seed: 8 }); pg.yaw = lerp(-0.3, 0.42, late); pg.face.expr = late > 0.5 ? 'thinking' : 'surprised'; pg.head.yaw = lerp(-0.2, 0, late); if (late > 0.5) { const g = (Math.sin(t * 5) + 1) / 2; pg.armR.sw = 0.5 + g * 0.3; pg.armR.el = 1.1; pg.handR = 'open'; }
    drawChar(GATT, pg, 330, gy, 1.28, { t }); if (late < 0.5) { const [hx, hy] = jointPos(GATT, pg, 330, gy, 1.28, 'wriL'); bat(hx, hy, 0.18, 1.1); }
    const kx = ease('out', clamp((t - tL) / 0.6)); if (t > tL) { const pw = MOVES.shrug(Math.max(0, t - tQ - 0.3), {}); pw.yaw = -0.6; pw.face.expr = 'happy'; drawChar(WARNE, pw, lerp(1240, 812, kx), gy, 1.12, { t }); }
    tint(`rgba(4,20,14,${0.2 + 0.1 * late})`); if (late > 0) { tint(`rgba(38,18,58,${0.34 * late})`); FX.glow(900, 420, 420, '255,170,90', 0.3 * late); } skyShade();
    if (late < 1) { C.save(); C.globalAlpha = 1 - late; ribbon('GATTING HAKKE-BAKKE!', 268, pop(t, 0.05, 0.4), { bg: RED, size: 66 }); qMark(330, 500, pop(t, 0.25, 0.35), t); qMark(452, 560, pop(t, 0.5, 0.35) * 0.6, t + 1, CR);
      card(pop(t, 0.35, 0.4), 770, 520, 500, 216, () => { text('ENGLAND', -212, -40, { font: IF(800, 30), fill: TAN, align: 'left', ls: 4 }); text('80/2', 212, -26, { font: AF(104), fill: SOFT, align: 'right' }); C.fillStyle = '#22322b'; C.fillRect(-212, 34, 424, 3); text('GATTING b WARNE 4', 0, 70, { font: IF(800, 28), fill: CR, ls: 2 }); }, { bg: NAVY, stroke: RED, lw: 6 }); C.restore(); }
    if (late > 0) { C.save(); C.globalAlpha = late; ribbon('BAAD MEIN · WARNE KE MUTABIQ', 268, 1, { bg: ENG, size: 50, edge: AMB }); C.restore(); }
    bubble('', 470, 478, pop(t, tQ, 0.4), { size: 84, tailX: -110, tailY: 178, lines: ['WARNIE,', 'YEH HUA KYA?'] });
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper montage + series table */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tA = VR(6, 0.3), tS = VR(6, 0.47), t34 = VR(6, 0.56), tF = VR(6, 0.78); stripes(t * 26, true); tint('rgba(4,20,14,0.5)');
    paper(t, 0.1, { y: 548, w: 840, mast: 'KAHANI TIMES', date: 'OLD TRAFFORD · 3–7 JUNE 1993', head: ['WARNE: MATCH', 'MEIN 8 WICKET'], sub: '4/51 + 4/86 · MAN OF THE MATCH', hsize: 72, rot: -0.022 });
    stamp('AUSTRALIA 179 RUN SE JEETA', 592, 792, t, tA, { col: RED, size: 50, r: -0.05, bg: CR });
    const ks = pop(t, tS, 0.45); card(ks, 540, 1004, 960, 268, () => { text('ASHES 1993 · 6 TEST KI SERIES', -440, -92, { font: IF(800, 26), fill: TAN, align: 'left', ls: 3 });
      C.save(); C.globalAlpha *= fade(t, tF, 0.25); text('AUSTRALIA', -440, -14, { font: AF(56), fill: GOLD, align: 'left' }); text('4', 10, -12, { font: AF(88), fill: CR, align: 'right' }); C.fillStyle = '#22322b'; C.fillRect(-440, 32, 450, 3); text('ENGLAND', -440, 80, { font: AF(56), fill: '#9db4e8', align: 'left' }); text('1', 10, 82, { font: AF(88), fill: CR, align: 'right' }); C.restore();
      rr(60, -62, 390, 172, 18); fillPath(AUSD, GOLD, 5); text(count(34, (t - t34) / 0.7), 150, 28, { font: AF(140), fill: CR }); text('WARNE KE', 328, -8, { font: IF(800, 26), fill: GOLD, ls: 2 }); text('WICKET', 328, 48, { font: AF(56), fill: GOLD }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    if (t > tF) FX.confetti(t, { t0: tF, n: 60 });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* stats, the bowler's own verdict, the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, L = tEnd - va, tK = va + L * 0.31, tQ = va + L * 0.6, tC = va + L * 0.9, aN = 1 - fade(t, tQ - 0.3, 0.3);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0b1410'], [0.5, '#0e3b2c'], [1, '#0b1410']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 500, 520, '255,183,3', 0.15 + 0.05 * Math.sin(t * 3)); skyShade(0.4);
    ribbon('SHANE WARNE · TEST CAREER', 268, pop(t, 0.05, 0.4), { bg: AUS, size: 56, edge: GOLD });
    if (aN > 0) { C.save(); C.globalAlpha = aN; const kn = pop(t, 0.12, 0.45); if (kn > 0) withT(() => text(count(708, (t - 0.2) / 1.3), 0, 0, { font: AF(270), fill: AMB }), { x: 540, y: 520, s: kn });
      chip('TEST WICKET · 145 TEST', 540, 684, { bg: CR, fg: G, font: IF(900, 34), h: 66, a: fade(t, va + L * 0.14) }); C.restore(); }
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('AAPKI NAZAR MEIN', 0, -128, { font: IF(800, 36), fill: CR, ls: 4 }); text('SABSE BEHTAREEN', 0, -40, { font: AF(96), fill: CR }); text('GEND KAUN SI?', 0, 70, { font: AF(112), fill: AMB }); }, { x: 540, y: 520, s: kq * (1 + 0.02 * Math.sin(t * 9)) });
    chip('COMMENT MEIN BATAIYE', 540, 690, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 30), h: 56, a: fade(t, tC) });
    const kk = pop(t, tK, 0.45); card(kk, 540, 880, 940, 220, () => { text('“', -420, -30, { font: AF(150), fill: GOLD, align: 'left' }); text('WOH GEND EK TUKKA THI', 30, -34, { font: AF(70), fill: CR }); text('— SHANE WARNE, APNI HI GEND PAR', 30, 50, { font: IF(800, 26), fill: GOLD, ls: 2 }); }, { bg: 'rgba(5,24,17,0.96)', stroke: GOLD, lw: 6 }); },
    { q: 'SABSE BEHTAREEN GEND?', next: 'REVERSE SWING KA RAAZ' }),
};
window.drawCover = () => { coverBase('PEHLI HI GEND!', 'BALL OF THE CENTURY', 'WARNE v GATTING · OLD TRAFFORD · 4 JUNE 1993', { s1: 118, s2: 100, band: RED, c1: '#fff', c2: AMB });
  const cx = 660, gy = 1570, s = 2.0, PH = [cx - 34 * s + 6, gy - 262 * s], PB = [960, 1606]; FX.glow(620, 1180, 600, '255,210,140', 0.26);
  farPitch(cx, gy, s, { bottom: 1660, col: 'rgba(217,192,138,0.96)' }); C.fillStyle = grad(0, 1580, 0, 1668, [[0, 'rgba(14,59,44,0)'], [1, G]]); C.fillRect(0, 1580, 1080, 90);
  withT(() => chip('LEG STUMP KE BAHAR TAPPA…', 0, 0, { bg: 'rgba(5,24,17,0.95)', fg: CR, font: IF(900, 34), h: 66 }), { x: 540, y: 690, r: -0.02 });
  withT(() => chip('…PHIR SEEDHI OFF STUMP PAR!', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 96, padX: 36 }), { x: 540, y: 800, r: -0.02 });
  warneStand(0.3, 196, 1646, 1.42, { yaw: 0.45, expr: 'happy', arm: 0 });
  C.save(); C.setLineDash([1, 34]); C.lineCap = 'round'; C.lineWidth = 18; C.strokeStyle = AMB; C.beginPath(); C.moveTo(410, 1650); C.bezierCurveTo(520, 1150, 900, 1090, PB[0], PB[1]); C.stroke();
  C.strokeStyle = '#fff'; C.beginPath(); C.moveTo(PB[0], PB[1]); C.lineTo(PH[0] + 70, PH[1] + 60); C.stroke(); C.restore();
  C.fillStyle = 'rgba(90,74,42,0.55)'; C.beginPath(); C.ellipse(PB[0], PB[1] + 14, 46, 13, 0, 0, TAU); C.fill();
  wkt(cx, gy, s, 0.08); FX.impactStar(0.3, { x: PH[0] + 14, y: PH[1] + 10, t0: 0, size: 0.95, word: '' }); ball(PH[0] + 58, PH[1] + 48, 76, { rot: -0.6 });
  coverFoot(); };
ckBoot();
