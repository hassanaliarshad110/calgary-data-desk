/* CRICKET KAHANI — Bradman's last Test innings (The Oval, London, 14 August 1948): 4 runs short of a 100 average. Vertical 1080x1920. */
const WH = '#f3efe2', AUSC = '#1f5d3a', ENGC = '#1c2c5b', ENGL = '#5b7bd6', GOLD = '#F2C230', WOOD = '#c98b3c', DARK = 'rgba(5,24,17,0.9)';
const BRAD = kitOf(WH, AUSC, { name: 'Bradman', height: 400, build: 'slim', skin: '#e6bd9c', hair: { style: 'short', color: '#3a2a1c' } });
const YARD = kitOf(WH, ENGC, { name: 'Yardley', height: 450, skin: '#edc8aa', hair: { style: 'short', color: '#6a4a2c' } });
const HOLL = kitOf(WH, null, { name: 'Hollies', height: 430, skin: '#ecc5a6', hair: { style: 'short', color: '#4a3a28' } });
const ENGF = kitOf(WH, ENGC, { name: 'Fielder', height: 430, skin: '#e9c2a2', hair: { style: 'short', color: '#2a2018' } });

/* ---------- this episode's own drawing ---------- */
/* a line of display type on a coloured band */
function band(str, y, k, { bg = RED, fg = '#fff', size = 100, r = 0, x = 540, stroke = null } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 100; rr(-w / 2, -size * 0.7, w, size * 1.4, 20); fillPath(bg, stroke, 6); text(str, 0, 6, { font: AF(size), fill: fg }); }, { x, y, s: k, r }); }
/* three stumps; when hit, the off stump leans back and its bail flies (as Bradman described it: the off bail) */
function wicket(t, hitT, x0, gy, s = 1) { const u = t - hitT;
  for (let k = 0; k < 3; k++) { const tilt = u > 0 && k === 0 ? Math.min(0.14, u * 1.1) : 0; withT(() => { rr(-8 * s, -300 * s, 16 * s, 300 * s, 5); fillPath(CR, '#b9ad92', 2); }, { x: x0 + k * 34 * s, y: gy, r: tilt }); }
  rr(x0 + 26 * s, gy - 308 * s, 50 * s, 9 * s, 4); fillPath(WOOD);
  if (u < 0) { rr(x0 - 8 * s, gy - 308 * s, 50 * s, 9 * s, 4); fillPath(WOOD); }
  else { const x = x0 + 15 * s + 230 * u * s, y = gy - 304 * s - 640 * u * s + 1500 * u * u * s; if (y < gy + 40) withT(() => { rr(-25 * s, -4.5 * s, 50 * s, 9 * s, 4); fillPath(WOOD); }, { x, y, r: u * 15 }); } }
/* the Oval's gasholder, behind the stands (our own drawing) */
function gasholder(x, y, w, h) { C.save(); C.strokeStyle = 'rgba(70,84,92,0.75)'; C.lineWidth = 5; for (let i = 0; i <= 5; i++) { const xx = x + i * w / 5; C.beginPath(); C.moveTo(xx, y); C.lineTo(xx, y - h); C.stroke(); }
  C.lineWidth = 4; for (let j = 0; j <= 3; j++) { C.beginPath(); C.moveTo(x, y - j * h / 3); C.lineTo(x + w, y - j * h / 3); C.stroke(); }
  C.lineWidth = 2; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const xa = x + i * w / 5, xb = xa + w / 5, ya = y - j * h / 3, yb = ya - h / 3; C.beginPath(); C.moveTo(xa, ya); C.lineTo(xb, yb); C.moveTo(xb, ya); C.lineTo(xa, yb); C.stroke(); } C.restore(); }
/* a slow, flighted ball: from the hand up and down to the pitch, then on to where it ends */
function flight(t, t0, rel, pit, end, { d1 = 0.6, d2 = 0.3, arc = 170, r = 15 } = {}) { const u = t - t0; if (u < 0 || u > d1 + d2) return null; let p;
  if (u < d1) { const k = u / d1; p = [lerp(rel[0], pit[0], k), lerp(rel[1], pit[1], k * k) - Math.sin(k * Math.PI) * arc * (1 - k * 0.45)]; }
  else { const k = (u - d1) / d2; p = [lerp(pit[0], end[0], k), lerp(pit[1], end[1], k) - Math.sin(k * Math.PI) * 14]; }
  C.globalAlpha = 0.25; C.beginPath(); C.ellipse(p[0], 1186, 14, 6, 0, 0, TAU); C.fillStyle = '#20301f'; C.fill(); C.globalAlpha = 1; ball(p[0], p[1], r, { rot: t * 16 }); return p; }
/* leg-spinner's short approach and high arm: k 0..1 */
function spinPose(t, k) { const p = k > 0 && k < 1 ? MOVES.walk(t, { speed: 1.5, yaw: 1.25 }) : MOVES.idle(t, { seed: 4 }); p.yaw = 1.25; const e = ease('inOut', clamp((k - 0.45) / 0.5)), back = 1 - ease('out', clamp((k - 1) / 0.5));
  const a = k >= 1 ? back : e; p.armR.ab = lerp(p.armR.ab, 2.85, a); p.armR.sw = lerp(p.armR.sw, 0.25, a); p.armR.el = lerp(p.armR.el, 0.05, a); p.lean = lerp(p.lean, 0.2, a); p.handR = 'fist'; return p; }
/* top-down strip of the pitch: bowler's end on the left, batter's end on the right; off side at the top */
function pitchMap(t, k, tR1, tR2, tPit, tHit) { card(k, 540, 400, 960, 280, () => {
    text('PITCH · UPAR SE', -444, -106, { font: IF(800, 24), fill: TAN, align: 'left', ls: 3 }); text('OFF SIDE ↑', 444, -106, { font: IF(700, 22), fill: '#8fa89b', align: 'right', ls: 2 });
    rr(-420, -66, 840, 112, 8); fillPath(PITCH); C.fillStyle = CR; C.fillRect(-352, -72, 5, 124); C.fillRect(347, -72, 5, 124);
    for (const sx of [-388, 388]) for (let j = -1; j <= 1; j++) { circle(sx, -10 + j * 13, 6); fillPath('#fff', '#6b5a36', 2); }
    dot(-352, -36, ENGL, { r: 13 }); dot(318, 22, AUSC, { r: 14, ring: GOLD });
    const A = [-340, -30], B1 = [300, -6], P2 = [170, -44], E2 = [384, -22];
    const k1 = clamp((t - tR1) / 0.8); if (k1 > 0) { C.beginPath(); C.moveTo(A[0], A[1]); C.lineTo(lerp(A[0], B1[0], k1), lerp(A[1], B1[1], k1)); C.setLineDash([14, 10]); C.strokeStyle = '#fff'; C.lineWidth = 5; C.stroke(); C.setLineDash([]);
      if (k1 >= 1) { C.fillStyle = '#fff'; C.fillRect(B1[0] - 3, B1[1] - 16, 6, 32); } }
    const ka = clamp((t - tR2) / (tPit - tR2)), kb = clamp((t - tPit) / (tHit - tPit)); if (ka > 0) { C.beginPath(); C.moveTo(A[0], A[1]); C.lineTo(lerp(A[0], P2[0], ka), lerp(A[1], P2[1], ka)); if (kb > 0) C.lineTo(lerp(P2[0], E2[0], kb), lerp(P2[1], E2[1], kb)); C.strokeStyle = RED; C.lineWidth = 7; C.lineJoin = 'round'; C.stroke();
      if (ka >= 1) { circle(P2[0], P2[1], 9); fillPath(RED, '#fff', 3); } }
    chip('1 · PEHLI GEND: ROK LI', -236, 98, { bg: '#16241d', fg: '#fff', font: IF(800, 24), h: 44, padX: 18, a: fade(t, tR1 + 0.7, 0.2) });
    chip('2 · GOOGLY: ANDAR MUDI, BOWLED', 196, 98, { bg: RED, fg: '#fff', font: IF(800, 24), h: 44, padX: 18, a: fade(t, tPit, 0.2) }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 }); }

const DRAW_FN = {
  /* hook: the average that was 4 runs away, and the ball that ended it */
  s0: t => { const S = TL.shot('s0'), d = S.dur, va = S.vo_at, t100 = va + 0.93, tL = va + 3.46, tB = va + 4.8; stripes(t * 120); tint('rgba(4,20,14,0.55)'); FX.speedLines(t, { cx: 540, cy: 600, n: 44, a: 0.12, inner: 460 });
    band('BAS 4 RUN', 300, pop(t, 0.03, 0.4), { size: 118 });
    shake(t, tB, 0.4, 16, () => { bigNum('100.00', 540, 582, pop(t, t100, 0.45), { size: 250, col: t >= tB ? '#8d8a7c' : AMB, label: 'TEST AVERAGE HOTA', lsize: 34 });
      const ks = clamp((t - tB) / 0.18); if (ks > 0) { C.beginPath(); C.moveTo(170, 628); C.lineTo(170 + 740 * ks, 628 - 96 * ks); C.strokeStyle = RED; C.lineWidth = 20; C.lineCap = 'round'; C.stroke(); } });
    flash(t, t100, 0.2);
    chip('DON BRADMAN · AAKHRI TEST PARI · 1948', 540, 812, { bg: DARK, fg: TAN, font: IF(800, 30), h: 56, a: fade(t, va + 1.7) });
    const kw = fade(t, tL, 0.25); if (kw > 0) { C.globalAlpha = kw; wicket(t, tB, 506, 1236, 0.6); C.globalAlpha = 1; }
    if (t < tB) chip('LEKIN DOOSRI HI GEND PAR…', 540, 925, { bg: CR, fg: G, font: AF(46), h: 76, a: fade(t, tL) });
    ballFly(t, tB - 0.42, 0.42, [-40, 930], [520, 1150], { arc: 60, r: 20, n: 5 }); if (t >= tB && t < tB + 0.5) { const u = t - tB; ball(520 + 180 * u, 1150 + 260 * u * u - 60 * u, 20, { rot: t * 12, a: 1 - u / 0.5 }); }
    flash(t, tB, 0.22); stamp('BOWLED!', 540, 954, t, tB + 0.05, { col: '#ff5a5f', size: 128, r: -0.05, bg: 'rgba(5,24,17,0.95)' });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, by day: the date, the ground, and Bradman walking out */
  s1: t => { const S = TL.shot('s1'), d = S.dur, va = S.vo_at, tO = va + 1.95, tD = va + 3.95; const gy = wideGround(t, { rows: 5, y0: 720, seed: 21, sky: ['#b7d3de', '#efe3c4'] }); gasholder(44, 690, 190, 150);
    for (let k = 0; k < 3; k++) { rr(526 + k * 12, gy - 6, 5, 34, 2); fillPath(CR); }
    dateCard('14 AUGUST 1948', 'THE OVAL · LONDON', '5VAAN TEST · ENG vs AUS', t, { y: 322, t0: 0.15, t1: tO });
    const x = lerp(150, 430, clamp(t / d)), p = MOVES.walk(t, { speed: 0.85 }); drawChar(BRAD, p, x, gy + 262, 0.82, { t }); const [hx, hy] = jointPos(BRAD, p, x, gy + 262, 0.82, 'wriR'); bat(hx, hy, 0.12, 0.72);
    plate('DON BRADMAN', 'AAKHRI TEST · UMAR 39 SAAL', GOLD, 672, pop(t, tD, 0.45)); flash(t, tD, 0.18);
    header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard: England's collapse, then Australia's reply up to the moment he comes in */
  s2: t => { const S = TL.shot('s2'), d = S.dur, va = S.vo_at, tA = va + 2.79, t117 = va + 3.62, tB = va + 5.16; stripes(t * 40); tint(t < tA ? 'rgba(28,44,91,0.34)' : 'rgba(31,93,58,0.34)');
    board('ENGLAND · PEHLI PARI', [['LEN HUTTON', '30', { col: CR, t0: 0.3 }], ['RAY LINDWALL (AUS)', '6 WKT · 20 RUN', { col: CR, t0: 0.5, vsize: 50 }], ['ENGLAND · ALL OUT', '52', { t0: va + 0.75, lcol: AMB, col: '#ff6b6b', vsize: 84 }]], t, 0.1, { y: 236, rowH: 90, tcol: ENGL, vsize: 60 });
    flash(t, va + 0.75, 0.2, '179,32,42', 0.45);
    chip('HUTTON KE ALAWA KOI 10 TAK NAHI PAHUNCHA', 540, 668, { bg: DARK, fg: CR, font: IF(800, 26), h: 50, a: fade(t, va + 1.5) });
    band('AUSTRALIA KI BATTING', 772, pop(t, tA, 0.4), { bg: AUSC, fg: GOLD, size: 62 });
    shake(t, t117, 0.3, 10, () => bigNum('117/1', 540, 948, pop(t, t117, 0.45), { size: 190, label: 'BARNES 61 · HOLLIES KI GEND PAR OUT', lsize: 28 })); flash(t, t117, 0.2);
    card(pop(t, tB, 0.45), 540, 1168, 880, 130, () => { text('AB BRADMAN KI BAARI', 0, -20, { font: AF(60), fill: AMB }); text('SHAAM KE QAREEB 6 BAJE', 0, 36, { font: IF(800, 26), fill: TAN, ls: 3 }); }, { stroke: GOLD });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* side view, close: the walk to the middle, the handshake, the three cheers */
  s3: t => { const S = TL.shot('s3'), d = S.dur, va = S.vo_at, tY = va + 3.15, tH = va + 4.7, tC = va + 5.86, GY = 1190, SC = 1.12; sideGround(t, { rows: 5, y0: 660, seed: 9, gy: GY });
    for (let i = 0; i < 14; i++) { const ph = (t * 3.2 + hash(i * 7.3)) % 1; if (ph < 0.35) { const x = 40 + hash(i * 3.1) * 1000, y = 650 + hash(i * 5.7) * 170; C.globalAlpha = 0.8 * (1 - ph / 0.35); text('✦', x, y, { font: IF(800, 26 + ph * 30), fill: '#fff' }); C.globalAlpha = 1; } }
    for (const [fx, fs, sd] of [[850, 0.8, 1], [975, 0.86, 2.3]]) { const pc = MOVES.clap(t + sd, {}); pc.yaw = -0.7; drawChar(ENGF, pc, fx, GY - 46 + fs * 30, fs, { t: t + sd }); }
    const kin = ease('out', clamp(t / (tY + 0.3))), xb = lerp(70, 410, kin), wob = t > tH ? Math.sin((t - tH) * 13) * 0.07 * clamp(1 - (t - tH - 1.2) / 0.4) : 0, reach = ease('inOut', clamp((t - (tH - 0.5)) / 0.5));
    const mk = (r, w) => { const pb = kin < 1 ? MOVES.walk(t, { speed: 0.9 }) : MOVES.idle(t, { seed: 6 }); pb.yaw = 1.2; pb.face.expr = 'happy'; pb.armR.sw = lerp(pb.armR.sw, 1.0 + w, r); pb.armR.el = lerp(pb.armR.el, 0.2, r); pb.armR.ab = lerp(pb.armR.ab, 0.1, r);
      const py = MOVES.idle(t, { seed: 8 }); py.yaw = -1.2; py.face.expr = 'happy'; py.armL.sw = lerp(py.armL.sw, 1.0 + w, r); py.armL.el = lerp(py.armL.el, 0.2, r); py.armL.ab = lerp(py.armL.ab, 0.1, r); return [pb, py]; };
    const [qb, qy] = mk(1, 0), [bx] = jointPos(BRAD, qb, 410, GY, SC, 'wriR'), [yx] = jointPos(YARD, qy, 0, GY, SC, 'wriL'); const xy = lerp(790, bx - yx + 4, ease('inOut', clamp((t - tY) / 1.2)));
    const [pb, py] = mk(reach, wob); if (t > tY && t < tY + 1.2) { const w = MOVES.walk(t, { speed: 0.9 }); py.legL = w.legL; py.legR = w.legR; }
    const [lx, ly] = jointPos(BRAD, pb, xb, GY, SC, 'wriL'); bat(lx, ly, 0.08, 0.95); drawChar(BRAD, pb, xb, GY, SC, { t }); drawChar(YARD, py, xy, GY, SC, { t });
    band('POORA OVAL KHADA HO GAYA', 292, pop(t, 0.15, 0.4), { bg: DARK, fg: CR, size: 66, stroke: TAN });
    plate('NORMAN YARDLEY', 'ENGLAND KE CAPTAIN', ENGL, 432, pop(t, tY, 0.45)); flash(t, tH, 0.15);
    shake(t, tC, 0.3, 10, () => band('THREE CHEERS!', 570, pop(t, tC, 0.4), { size: 74, r: -0.02 })); if (t > tC) FX.confetti(t, { t0: tC, n: 70 });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* stats: the career total and the sum that needed 4 more */
  s4: t => { const S = TL.shot('s4'), d = S.dur, va = S.vo_at, tN = va + 0.2, tM = va + 3.2, t4 = va + 4.35; stripes(t * 40, true); tint('rgba(4,20,14,0.5)'); FX.glow(540, 470, 520, '255,210,140', 0.16);
    chip('DON BRADMAN · TEST CAREER 1928–1948', 540, 270, { bg: CR, fg: G, font: IF(900, 30), h: 60, a: fade(t, 0.1) });
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => { text(count(6996, (t - tN) / 1.1), 0, 0, { font: AF(216), fill: AMB }); text('TEST RUN', 0, 124, { font: IF(800, 36), fill: CR, ls: 5 }); }, { x: 540, y: 470, s: kn });
    chip('52 TEST', 300, 672, { bg: DARK, fg: CR, font: AF(40), h: 64, a: fade(t, va + 1.4) }); chip('80 PARI · 10 BAAR NAABAAD', 690, 672, { bg: DARK, fg: CR, font: AF(40), h: 64, a: fade(t, va + 1.6) });
    card(pop(t, tM, 0.45), 540, 876, 960, 290, () => { text('IS PARI MEIN 4 RUN BANAKAR OUT HOTE, TO', 0, -102, { font: IF(800, 28), fill: TAN, ls: 2 }); text('7,000 RUN ÷ 70 BAAR OUT', 0, -34, { font: AF(64), fill: CR }); text('= AVERAGE 100.00', 0, 70, { font: AF(104), fill: AMB }); }, { stroke: GOLD });
    shake(t, t4, 0.3, 12, () => band('BAS 4 RUN AUR', 1092, pop(t, t4, 0.4), { size: 84 })); flash(t, t4, 0.2, '179,32,42', 0.45);
    chip('SAATHI NEIL HARVEY: TAB YEH HISAAB KISI KO PATA NAHI THA', 540, 1204, { bg: DARK, fg: CR, font: IF(800, 25), h: 46, a: fade(t, t4 + 0.45) });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* side view + pitch map: two balls from Hollies */
  s5: t => { const S = TL.shot('s5'), d = S.dur, va = S.vo_at, tR1 = va + 3.0, tR2 = va + 5.6, tP = tR2 + 0.6, tH = tR2 + 0.9, tZ = va + 7.87, GY = 1180, REL = [318, 742], PIT = [560, 1172];
    shake(t, tH, 0.4, 14, () => { sideGround(t, { rows: 5, y0: 640, seed: 14, gy: GY }); wicket(t, tH, 800, GY);
      const kb = t < tR1 + 1.6 ? (t - (tR1 - 0.9)) / 0.9 : (t - (tR2 - 0.9)) / 0.9, xh = 150 + 90 * ease('inOut', clamp(kb)) * (kb < 2.2 ? 1 : 0); const ph = spinPose(t, kb > 2.2 ? 0 : kb); if (t > tH) ph.face.expr = 'happy'; drawChar(HOLL, ph, xh, GY, 1.1, { t });
      if (kb < 1 && (t < tR1 || (t > tR1 + 1.6 && t < tR2))) { const [wx, wy] = jointPos(HOLL, ph, xh, GY, 1.1, 'wriR'); ball(wx + 4, wy - 6, 15, { rot: t * 5 }); }
      const def = ease('inOut', clamp((t - (tR1 + 0.4)) / 0.4)) * (1 - ease('inOut', clamp((t - (tR1 + 1.7)) / 0.4))), fwd = ease('inOut', clamp((t - (tR2 + 0.5)) / 0.35)), beaten = clamp((t - tH) / 0.25);
      const bp = battingPose(t, 0.45 * def + 0.6 * fwd, beaten); if (t > tH) { bp.face.expr = t > tH + 0.9 ? 'sad' : 'surprised'; bp.head.yaw = -0.5 * clamp((t - tH - 0.15) / 0.3); } drawChar(BRAD, bp, 690, GY, 1.2, { t });
      const [hx, hy] = jointPos(BRAD, bp, 690, GY, 1.2, 'wriR'); bat(hx, hy, 0.35 - 0.5 * def - 0.42 * fwd + 0.05 * Math.sin(t * 5) * (1 - def) * (1 - fwd), 1.05);
      flight(t, tR1, REL, PIT, [640, 1108], { d1: 0.55, d2: 0.25 }); if (t > tR1 + 0.8 && t < tR1 + 1.9) { const u = t - tR1 - 0.8; ball(640 - 46 * ease('out', u / 0.6), Math.min(1172, 1108 + 420 * u * u), 15, { rot: 4 - u * 2, a: clamp((1.1 - u) / 0.3) }); }
      const p2 = flight(t, tR2, REL, [574, 1172], [806, 1010], { d1: 0.6, d2: 0.3 }); if (p2 && t > tR2 + 0.25 && t < tP) chip('GOOGLY', p2[0], p2[1] - 54, { bg: RED, font: AF(34), h: 48, padX: 18 });
      if (t > tH && t < tH + 0.6) { const u = t - tH; ball(806 + 150 * u, 1010 + 500 * u * u - 80 * u, 15, { rot: t * 10, a: 1 - u / 0.6 }); } });
    const kc = 1 - fade(t, tH, 0.2); withT(() => { chip('ERIC HOLLIES', 0, 0, { bg: ENGL, font: AF(40), h: 62, a: kc }); chip('LEG-SPINNER · WARWICKSHIRE', 0, 54, { bg: DARK, fg: CR, font: IF(800, 21), h: 38, padX: 16, a: kc }); }, { x: 232, y: 596, s: pop(t, 0.1, 0.4) });
    withT(() => chip('DON BRADMAN', 0, 0, { bg: AUSC, fg: GOLD, font: AF(40), h: 62, a: kc }), { x: 800, y: 622, s: pop(t, 0.5, 0.4) });
    if (t < tZ) pitchMap(t, pop(t, va + 2.2, 0.45), tR1, tR2, tP, tH);
    else card(pop(t, tZ, 0.4), 540, 400, 960, 280, () => { text('0', -310, 10, { font: AF(250), fill: '#ff5a5f' }); text('ZERO PAR OUT', 110, -40, { font: AF(96), fill: CR }); text('SIRF 2 GEND · AAKHRI TEST PARI', 110, 54, { font: IF(800, 30), fill: AMB, ls: 2 }); }, { bg: '#0b1410', stroke: RED, lw: 8 });
    flash(t, tH, 0.25); stamp('BOWLED!', 482, 636, t, tH + 0.05, { col: '#ff5a5f', size: 98, r: -0.06, bg: 'rgba(5,24,17,0.95)' }); flash(t, tZ, 0.15, '179,32,42', 0.4);
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper, then the number that stayed */
  s6: t => { const S = TL.shot('s6'), d = S.dur, va = S.vo_at, tN = va + 1.65, tA = va + 4.2, t99 = va + 5.75; stripes(t * 20); tint('rgba(4,20,14,0.25)');
    const kd = fade(t, tA - 0.15, 0.3); if (kd < 1) {
    paper(t, 0.1, { y: 482, mast: 'KAHANI TIMES', date: 'LONDON · 18 AUGUST 1948', head: ['AUSTRALIA', 'PARI SE JEETA'], sub: 'PARI AUR 149 RUN SE · SERIES 4-0', hsize: 88, rot: -0.03 });
      chip('ENGLAND 52 & 188 · AUSTRALIA 389', 540, 806, { bg: DARK, fg: CR, font: AF(40), h: 64, a: fade(t, 0.9) });
      const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => chip('BRADMAN KI DOOSRI PARI AAYI HI NAHI', 0, 0, { bg: RED, font: AF(44), h: 74 }), { x: 540, y: 896, s: kn });
      chip('RADIO PAR JOHN ARLOTT: "BRADMAN BOWLED HOLLIES, NOUGHT"', 540, 986, { bg: CR, fg: G, font: IF(800, 25), h: 48, a: fade(t, tN + 0.8) }); }
    if (kd > 0) { tint(`rgba(4,20,14,${0.93 * kd})`); FX.glow(540, 640, 620, '255,210,140', 0.2 * kd); }
    text('TEST AVERAGE · HAMESHA KE LIYE', 540, 400, { font: IF(800, 38), fill: TAN, ls: 4, a: fade(t, tA) });
    shake(t, t99, 0.4, 16, () => bigNum('99.94', 540, 620, pop(t, t99, 0.45), { size: 300 })); flash(t, t99, 0.25);
    const ks = fade(t, t99 + 0.35, 0.25); chip('52 TEST', 218, 850, { bg: DARK, fg: CR, font: AF(42), h: 68, a: ks }); chip('6,996 RUN', 540, 850, { bg: DARK, fg: CR, font: AF(42), h: 68, a: ks }); chip('29 SHATAK', 870, 850, { bg: DARK, fg: CR, font: AF(42), h: 68, a: ks });
    chip('100 SE BAS 4 RUN DOOR', 540, 950, { bg: RED, font: AF(46), h: 76, a: fade(t, t99 + 0.6, 0.25) });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* farewell wave + the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at; stripes(t * 20); tint('rgba(31,93,58,0.3)'); FX.glow(540, 1000, 700, '255,210,140', 0.2);
    text('99.94', 540, 900, { font: AF(400), fill: 'rgba(255,183,3,0.13)' });
    drawChar(BRAD, MOVES.wave(t, { yaw: 0.15 }), 540, 1252, 1.5, { t });
    text('KYA KOI ISKE KAREEB', 540, 300, { font: AF(80), fill: CR, a: fade(t, va + 0.1) });
    const kq = pop(t, va + 0.8, 0.4); if (kq > 0) withT(() => text('BHI PAHUNCHEGA?', 0, 0, { font: AF(116), fill: AMB }), { x: 540, y: 420, s: kq * (1 + 0.03 * Math.sin(t * 9)) });
    chip('COMMENT MEIN BATAIYE', 540, 540, { bg: CR, fg: G, font: AF(44), h: 72, a: fade(t, va + 2.81) }); },
    { q: 'KOI 99.94 KE KAREEB PAHUNCHEGA?', next: 'YUVRAJ KE 6 CHHAKKE' }),
};
window.drawCover = () => { coverBase('BAS 4 RUN CHAHIYE THE', 'AVERAGE 100 KE LIYE', 'DON BRADMAN · AAKHRI TEST PARI · 1948', { s1: 96, s2: 104, band: RED });
  text('99.94', 540, 1130, { font: AF(430), fill: 'rgba(255,183,3,0.15)' });
  chip('PHIR DOOSRI HI GEND PAR…', 540, 668, { bg: DARK, fg: AMB, font: AF(46), h: 78 });
  withT(() => { C.font = AF(150); const w = C.measureText('BOWLED!').width + 70; rr(-w / 2, -108, w, 210, 20); fillPath('rgba(5,24,17,0.95)', '#ff5a5f', 12); text('BOWLED!', 0, 8, { font: AF(150), fill: '#ff5a5f' }); }, { x: 540, y: 850, r: -0.05 });
  wicket(1.2, 1, 690, 1592, 1.25); ball(640, 1330, 30, { rot: 0.6 });
  const bp = battingPose(0.3, 0.6, 1); bp.face.expr = 'surprised'; bp.head.yaw = -0.4; drawChar(BRAD, bp, 400, 1592, 1.4, { t: 0 }); const [hx, hy] = jointPos(BRAD, bp, 400, 1592, 1.4, 'wriR'); bat(hx, hy, -0.07, 1.25);
  chip('ZERO PAR OUT · AVERAGE 99.94', 540, 1648, { bg: RED, font: AF(46), h: 76 }); coverFoot(); };
ckBoot();
