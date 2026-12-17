/* CRICKET KAHANI — Aakhri Gend: the 438 game (South Africa v Australia, 5th ODI, the Wanderers, Johannesburg, 12 March 2006). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const AY = '#f2c230', AGR = '#0d5a3a', SG = '#147a4d', SGD = '#0c5a38', SIX = '#ff6b6b', DARK = '#0a1512', LINE = '#2b3d36', WB = '#f4f1e8', WS = '#9aa3a8';
/* stylised figures in plain one-colour kits (a drawing choice): no badges, no logos, no likenesses */
const AUSB = kitOf(AY, null, { name: 'AusBatter', height: 430, skin: '#d6a27a', hair: { style: 'short', color: '#2a1c12' }, pants: AY });
const AUSF = kitOf(AY, AGR, { name: 'AusFielder', height: 430, skin: '#d9a884', hair: { style: 'short', color: '#3a2a1a' }, pants: AY });
const SAB = kitOf(SG, null, { name: 'SABatter', height: 432, skin: '#b98a60', hair: { style: 'short', color: '#15100b' }, pants: SG });
const SAK = kitOf(SG, null, { name: 'SASenior', height: 445, skin: '#d8a680', hair: { style: 'short', color: '#4a3622' }, pants: SG });
const SAM1 = kitOf(SG, null, { name: 'SAMate1', height: 425, skin: '#8a5a3a', hair: { style: 'short', color: '#0f0b08' }, pants: SG });
const SAM2 = kitOf(SG, null, { name: 'SAMate2', height: 435, skin: '#d2a078', hair: { style: 'short', color: '#2a1c12' }, pants: SG });

/* ---------- this episode's own drawing ---------- */
function shadowAt(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function wball(x, y, r, rot = 0) { ball(x, y, r, { rot, col: WB, seam: WS }); }
function jolt(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 89 | 0) - 0.5) * amt * k, 960 + (hash(t * 67 | 0) - 0.5) * amt * k); C.scale(1 + 0.03 * k, 1 + 0.03 * k); C.translate(-540, -960); fn(); C.restore(); }
function slam(str, x, y, t, t0, size, col, s2 = 1) { const k = t - t0; if (k <= 0) return; const s = (1 + 1.6 * (1 - ease('expoOut', k / 0.35))) * s2; withT(() => text(str, 0, 0, { font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.35)' }), { x, y, s, a: clamp(k / 0.12) }); }
/* front-on batting helmet: one plain colour, a peak and a grille */
function lid(hx, hy, r, col, peak) { const dk = shade(col, -0.4); C.save(); C.translate(hx, hy); C.lineCap = 'round';
  C.beginPath(); C.arc(0, -r * 0.16, r * 1.14, Math.PI, TAU); C.closePath(); fillPath(col, dk, 5);
  for (const s of [-1, 1]) { rr(s > 0 ? r * 0.84 : -r * 1.18, -r * 0.26, r * 0.34, r * 0.78, r * 0.14); fillPath(col, dk, 4); }
  rr(-r * 1.22, -r * 0.34, r * 2.44, r * 0.2, r * 0.1); fillPath(peak || dk);
  C.strokeStyle = '#dfe3e6'; C.lineWidth = Math.max(3, r * 0.055); for (const k of [0.36, 0.62, 0.88]) { C.beginPath(); C.moveTo(-r * 0.88, r * (k - 0.06)); C.quadraticCurveTo(0, r * (k + 0.1), r * 0.88, r * (k - 0.06)); C.stroke(); }
  C.restore(); }
/* front-on batter holding a bat: raise 0..1 lifts it to the crowd */
function batter(CH, t, x, gy, sc, { raise = 0, expr = 'determined', yaw = 0.16, helm = null, peak = null, seed = 4 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; p.handR = 'fist'; p.armL.ab = 0.2;
  p.armR.sw = lerp(0.3, 0.1, raise); p.armR.el = lerp(0.55, 0.1, raise); p.armR.ab = lerp(p.armR.ab || 0, 2.55, raise);
  drawChar(CH, p, x, gy, sc, { t }); const [wx, wy] = jointPos(CH, p, x, gy, sc, 'wriR'); bat(wx, wy, lerp(-0.26, Math.PI + 0.3, raise), sc);
  if (helm) { const [hx, hy] = jointPos(CH, p, x, gy, sc, 'head'); lid(hx, hy, solve(CH, p).hr * sc, helm, peak); } }
/* the last over, ball by ball: six discs; v[i] = [label, colour, time it lands] */
function overRow(t, y, v, { x = 540, gap = 104, r = 38, a = 1 } = {}) { if (a <= 0) return; C.save(); C.globalAlpha = a; rr(x - gap * 3 - 14, y - r - 16, gap * 6 + 28, r * 2 + 32, r + 16); fillPath('rgba(5,24,17,0.9)');
  for (let i = 0; i < 6; i++) { const cx = x + (i - 2.5) * gap, e = v[i]; const k = e ? pop(t, e[2], 0.35) : 0; circle(cx, y, r); fillPath('rgba(244,236,216,0.08)', 'rgba(244,236,216,0.45)', 3);
    if (k > 0) withT(() => { circle(0, 0, r); fillPath(e[1]); text(e[0], 0, 3, { font: AF(46), fill: e[1] === RED ? '#fff' : G }); }, { x: cx, y, s: k }); else text(String(i + 1), cx, y + 2, { font: IF(800, 24), fill: 'rgba(244,236,216,0.45)' }); }
  C.restore(); }
/* one cell of the equation: label over a number that changes at the given times; steps = [[time, value], …] */
function eqCell(t, x, y, label, steps, col = CR) { let v = steps[0][1], tc = -9; for (const [tt, vv] of steps) if (t >= tt) { v = vv; tc = tt; } const k = 1 + 0.35 * (1 - ease('expoOut', clamp((t - tc) / 0.3)));
  text(label, x, y - 50, { font: IF(900, 24), fill: TAN, ls: 3 }); withT(() => text(String(v), 0, 0, { font: AF(96), fill: t - tc < 0.5 && tc > steps[0][0] ? AMB : col }), { x, y: y + 22, s: k }); }
/* big score tile: team name over a number */
function tile(x, y, w, h, name, val, col, hot, sub) { box(x, y, w, h, { bg: 'rgba(8,18,14,0.95)', stroke: hot ? AMB : LINE, lw: 7 }); rr(x - w / 2 + 14, y - h / 2 + 14, w - 28, 62, 12); fillPath(col); text(name, x, y - h / 2 + 46, { font: AF(36), fill: col === AY ? G : '#fff', ls: 2 });
  text(String(val), x, y + 34, { font: AF(150), fill: hot ? AMB : CR }); if (sub) text(sub, x, y + h / 2 - 34, { font: IF(900, 24), fill: TAN, ls: 2 }); }
/* dressing room: wall, lockers, bench */
function room(t) { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#3b2d23'], [1, '#17110d']]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 5; i++) { const x = 34 + i * 206; rr(x, 420, 186, 600, 10); fillPath('#5b4737', '#2a1f17', 5); for (let v = 0; v < 3; v++) { rr(x + 26, 452 + v * 20, 134, 9, 4); fillPath('#2a1f17'); } circle(x + 152, 740, 8); fillPath(TAN); }
  C.fillStyle = '#231913'; C.fillRect(0, 1066, 1080, 854); rr(-10, 1030, 1100, 42, 8); fillPath('#8a6642', '#3a2a1a', 4); }

/* the kit's lastShot, with the end card lifted 70 px: this episode's closing caption runs to three lines */
function lastShotUp(t, draw, cardO) { const S = TL.shot('s7'), cutK = S.cut ?? 0.66, tEnd = S.vo_at + S.vo * cutK; const [ra, rb] = splitAt(CAP_R[7], 'Agli kahani'), [ea, eb] = splitAt(CAP_E[7], 'Next:');
  if (t < tEnd) { draw(t, S, tEnd); header(); captionText(ra, ea, t - 0.1, tEnd - 0.1); } else { stripes(t * 20); withT(() => endCard(t, t - tEnd, cardO), { y: -70 }); captionText(rb, eb, t - tEnd, S.vo_at + S.vo + 0.6 - tEnd); } }

const DRAW_FN = {
  /* hook: 434 in 50 overs, a new ODI record… and that team still lost */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tR = VR(0, NP(0, 0.4)), tH = VR(0, NP(0, 0.68)), tS = VR(0, 0.82); stripes(t * 30); tint('rgba(4,16,34,0.78)'); FX.glow(540, 640, 820, '255,183,3', 0.3); FX.speedLines(t, { cx: 540, cy: 640, n: 40, a: 0.06, inner: 500 });
    const kh = fade(t, tH, 0.3); if (kh > 0) tint(`rgba(74,6,12,${0.5 * kh})`);
    if (kh < 1) { C.save(); C.globalAlpha = 1 - kh; for (let i = 0; i < 7; i++) { const an = -Math.PI * (0.08 + 0.84 * hash(i * 5 + 3)), t0 = 0.4 + i * 0.27; ballFly(t, t0, 0.8, [540, 1090], [540 + Math.cos(an) * 820, 1090 + Math.sin(an) * 980], { arc: 50, r: 18, col: WB, e: 'out' }); } C.restore(); }
    chip('50 OVER MEIN', 540, 290, { bg: CR, fg: G, font: AF(64), h: 100, padX: 40, a: fade(t, 0.04, 0.15) });
    jolt(t, 0.12, 0.35, 22, () => slam('434', 540, 620, t, 0.12, 470, kh > 0.5 ? '#ffd9a0' : AMB));
    const kr = pop(t, 0.5, 0.4); if (kr > 0) withT(() => chip('RUN · AUSTRALIA', 0, 0, { bg: AY, fg: G, font: AF(52), h: 84, padX: 32 }), { x: 540, y: 874, s: kr });
    const kn = pop(t, tR, 0.4); if (kn > 0) jolt(t, tR, 0.25, 10, () => withT(() => chip("MEN'S ODI KA NAYA RECORD", 0, 0, { bg: RED, fg: '#fff', font: AF(58), h: 98, padX: 32 }), { x: 540, y: 990, s: kn, r: -0.03 }));
    if (t >= tS) { C.save(); C.globalAlpha = clamp((t - tS) / 0.12); C.strokeStyle = RED; C.lineWidth = 22; C.lineCap = 'round'; C.beginPath(); C.moveTo(150, 760); C.lineTo(150 + 780 * ease('expoOut', (t - tS) / 0.25), 480); C.stroke(); C.restore(); }
    jolt(t, tS, 0.3, 16, () => stamp('PHIR BHI HAAR!', 540, 1136, t, tS, { col: '#fff', size: 96, r: -0.05, bg: RED }));
    flash(t, 0.12, 0.2); flash(t, tS, 0.18, '255,225,225', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: 12 March 2006, the Wanderers; the Australian captain's 164 off 105 */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tV = VR(1, 0.2), tP = VR(1, NP(1, 0.45)), tG = VR(1, 0.68), tN = VR(1, 0.9); wideGround(t, { night: false, rows: 5, y0: 700, seed: 17, sky: ['#7fc4ee', '#eaf2dc'] });
    dateCard('12 MAR 2006', 'WANDERERS · JOHANNESBURG', 'SERIES 2-2 · AAKHRI ODI', t, { y: 340, t0: 0.12, t1: tV, size: 122 });
    const kp = clamp((t - tP + 0.2) / 0.45), raise = ease('out', clamp((t - tN) / 0.4));
    if (kp > 0) { C.save(); C.globalAlpha = kp; shadowAt(290, 1186, 110); batter(AUSB, t, 290 - 70 * (1 - ease('out', kp)), 1180, 1.0, { helm: AGR, peak: AY, raise, expr: raise > 0.4 ? 'happy' : 'determined', yaw: 0.2 }); C.restore();
      for (let i = 0; i < 5; i++) { const t0 = tP + 0.25 + i * 0.36, an = -Math.PI * (0.2 + 0.6 * hash(i * 9 + 4)); if (t0 < tN - 0.2) ballFly(t, t0, 0.75, [330, 930], [330 + Math.cos(an) * 900, 930 + Math.sin(an) * 760], { arc: 60, r: 15, col: WB, e: 'out' }); } }
    jolt(t, tN, 0.3, 12, () => card(pop(t, tP, 0.45), 770, 852, 480, 340, () => { text('KAPTAAN RICKY PONTING', 0, -132, { font: IF(900, 28), fill: TAN, ls: 2 }); const kn = pop(t, tN, 0.35);
      if (kn > 0) withT(() => text('164', 0, 0, { font: AF(156), fill: AMB }), { x: 0, y: 4, s: kn }); else text('?', 0, 4, { font: AF(150), fill: TAN, a: 0.3 + 0.25 * Math.sin(t * 9) });
      text('105 GEND', 0, 122, { font: AF(48), fill: CR, a: fade(t, tG, 0.2) }); }, { bg: 'rgba(8,18,14,0.95)', stroke: t >= tN ? AMB : LINE, lw: 6 }));
    chip('13 CHAUKE · 9 CHHAKKE', 770, 1072, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, tN + 0.3, 0.2) });
    if (t >= tN) FX.confetti(t, { t0: tN, n: 50 });
    flash(t, 0.12, 0.16); flash(t, tN, 0.18, '255,220,150', 0.4); header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard: 434 for 4; the first 400 in ODIs; the old record of 398 */
  s2: t => { const S = TL.shot('s2'), d = S.dur, t4 = VR(2, 0.12), tP = VR(2, NP(2, 0.3)), tO = VR(2, NP(2, 0.66)), t9 = VR(2, 0.84); daySky('#86c5ec', '#eef2dc'); dayCrowd(1010, 6, t, 23); C.fillStyle = GRASS; C.fillRect(0, 1260, 1080, 660); tint('rgba(6,20,34,0.42)');
    C.fillStyle = '#16221c'; C.fillRect(170, 860, 28, 420); C.fillRect(882, 860, 28, 420);
    jolt(t, t4, 0.3, 12, () => board('AUSTRALIA · 50 OVER', [['R. PONTING (KAPTAAN)', '164', { t0: 0.1, col: CR }], ['M. HUSSEY', '81', { t0: 0.2, col: CR }], ['S. KATICH', '79', { t0: 0.3, col: CR }], ['A. GILCHRIST', '55', { t0: 0.4, col: CR }], ['TOTAL', '434/4', { t0: t4, col: AMB, vsize: 86, lsize: 42 }]], t, 0.02, { y: 256, w: 900, rowH: 104, vsize: 64 }));
    const kp = pop(t, tP, 0.4); if (kp > 0) jolt(t, tP, 0.25, 10, () => withT(() => chip("MEN'S ODI MEIN PEHLI BAAR 400 KE PAAR", 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 84, padX: 26 }), { x: 540, y: 968, s: kp, r: -0.02 }));
    /* the meter: 350 to 450, the fill runs through 398 and 400 to 434 */
    const x0 = 110, w = 860, X = v => x0 + (v - 350) / 100 * w, ym = 1112, km = fade(t, tP + 0.1, 0.25); if (km > 0) { C.save(); C.globalAlpha = km; rr(x0, ym - 16, w, 32, 16); fillPath('rgba(5,24,17,0.92)', LINE, 3);
      const run = 350 + 84 * ease('out', clamp((t - tP - 0.2) / 1.0)); rr(x0, ym - 16, Math.max(32, X(run) - x0), 32, 16); fillPath(AMB);
      C.setLineDash([8, 8]); C.strokeStyle = '#fff'; C.lineWidth = 5; C.beginPath(); C.moveTo(X(400), ym - 40); C.lineTo(X(400), ym + 40); C.stroke(); C.setLineDash([]); text('400', X(400), ym - 62, { font: AF(40), fill: '#fff' });
      if (run > 430) { circle(X(434), ym, 22); fillPath(AMB, G, 5); text('434', X(434), ym - 62, { font: AF(48), fill: AMB }); } C.restore(); }
    const ko = fade(t, tO, 0.25); if (ko > 0) { C.save(); C.globalAlpha = ko; C.strokeStyle = SIX; C.lineWidth = 6; C.beginPath(); C.moveTo(X(398), ym - 30); C.lineTo(X(398), ym + 46); C.stroke(); C.restore();
      const k9 = pop(t, tO, 0.4); withT(() => chip("PURANA MEN'S RECORD: SRI LANKA 398/5 · 1996", 0, 0, { bg: CR, fg: G, font: IF(900, 27), h: 56, padX: 22 }), { x: 540, y: 1192, s: k9 }); }
    flash(t, t4, 0.16, '255,220,150', 0.35); flash(t, tP, 0.14); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up in the dressing room: sombre, until the senior all-rounder speaks */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tK = VR(3, NP(3, 0.36)), tQ = VR(3, 0.56), tQ2 = VR(3, NP(3, 0.8)), lift = fade(t, tQ2 + 0.2, 0.5); room(t);
    const mate = (CH, x, seed, yaw) => { const p = MOVES.sit(t, { k: 1, yaw, seed }); p.head.pitch = lerp(0.42, -0.05, lift); p.face.expr = lift > 0.5 ? 'happy' : 'sad'; drawChar(CH, p, x, 1150, 0.86, { t }); };
    mate(SAM1, 716, 5, -0.5); mate(SAM2, 936, 8, -0.75);
    tint(`rgba(6,10,22,${0.5 * (1 - lift)})`); FX.glow(360, 620, 620, '255,214,150', 0.1 + 0.16 * lift);
    const talking = t >= tK; const p = talking ? MOVES.talk(t, { yaw: 0.34, seed: 2 }) : MOVES.idle(t, { seed: 2 }); if (!talking) { p.yaw = 0.1; p.head.pitch = 0.2; } p.face.expr = t >= tQ2 ? 'happy' : talking ? 'determined' : 'sad';
    if (t >= tQ && t < tQ2 + 1.2) p.face.mouth = ['a', 'o', 'e', 'm'][(t * 9 | 0) % 4];
    drawChar(SAK, p, 318, groundForHead(SAK, 690, 1.9), 1.9, { t });
    chip('INNINGS BREAK · SOUTH AFRICA KA DRESSING ROOM', 540, 286, { bg: CR, fg: G, font: IF(900, 28), h: 58, a: fade(t, 0.08, 0.2) }); chip('JEET KE LIYE CHAHIYE: 435', 540, 354, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: AF(34), h: 56, a: fade(t, 0.4, 0.2) });
    chip('JACQUES KALLIS', 300, 1104, { bg: SG, fg: '#fff', font: AF(36), h: 60, padX: 22, a: fade(t, tK, 0.2) });
    const k1 = pop(t, tQ, 0.4), k2 = pop(t, tQ2, 0.4);
    if (k2 > 0) jolt(t, tQ2, 0.3, 12, () => bubble('', 716, 520, k2, { size: 92, tailX: -250, tailY: 200, lines: ['WO 15 RUN', 'KAM REH GAYE!'] })); else if (k1 > 0) bubble('', 716, 520, k1, { size: 84, tailX: -250, tailY: 200, fg: G, lines: ['YE 450 KI', 'PITCH HAI.'] });
    chip('WISDEN ALMANACK KE MUTABIQ', 800, 700, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(800, 22), h: 42, padX: 16, a: fade(t, tQ + 0.2, 0.2) });
    flash(t, tQ2, 0.16, '255,230,180', 0.35); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map as a wagon wheel: 21 fours and 7 sixes for 175; then the captain's 90 */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tC = VR(4, 0.24), tN = VR(4, 0.64), tS = VR(4, NP(4, 0.68)) + 0.05, t9 = VR(4, 0.93); const cx = 540, cy = 820, rx = 430, ry = 232, b0 = [cx, cy + 50];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 850, 720, '90,170,120', 0.16); groundTop(cx, cy, rx, ry, { pl: 160, pw: 48 });
    let n4 = 0, n6 = 0; for (let i = 0; i < 28; i++) { const six = i % 4 === 3, t0 = 0.3 + (tN - 0.75) * i / 27, k = clamp((t - t0) / 0.35); if (k <= 0) continue; if (k >= 1) six ? n6++ : n4++;
      const an = TAU * hash(i * 13 + 2), f = (six ? 1.14 : 0.975) * ease('out', k), ex = cx + Math.cos(an) * rx * f, ey = cy + Math.sin(an) * ry * f + (1 - f) * 50; C.save(); C.globalAlpha = 0.9; C.strokeStyle = six ? SIX : AMB; C.lineWidth = six ? 7 : 5; C.lineCap = 'round'; C.beginPath(); C.moveTo(b0[0], b0[1]); C.lineTo(ex, ey); C.stroke(); C.restore();
      circle(ex, ey, six ? 13 : 9); fillPath(six ? SIX : AMB, '#fff', 3); }
    dot(cx, cy - 50, SG, { r: 14, ring: '#fff' }); dot(b0[0], b0[1], SG, { r: 18, ring: AMB });
    const run = t >= tN ? 175 : Math.round(175 * clamp((t - tC) / (tN - tC)) * 0.97);
    jolt(t, tN, 0.3, 14, () => card(pop(t, 0.06, 0.4), 540, 410, 940, 250, () => { text('HERSCHELLE GIBBS', -430, -84, { font: IF(900, 30), fill: TAN, align: 'left', ls: 3 }); text(String(run), -430, 28, { font: AF(160), fill: t >= tN ? AMB : CR, align: 'left' });
      text('111', -96, 2, { font: AF(70), fill: CR, align: 'left', a: fade(t, tC, 0.2) }); text('GEND', -96, 62, { font: IF(900, 26), fill: TAN, align: 'left', ls: 3, a: fade(t, tC, 0.2) });
      text(String(t >= tN ? 21 : n4), 190, 2, { font: AF(96), fill: AMB }); text('CHAUKE', 190, 76, { font: IF(900, 24), fill: TAN, ls: 2 }); text(String(t >= tN ? 7 : n6), 362, 2, { font: AF(96), fill: SIX }); text('CHHAKKE', 362, 76, { font: IF(900, 24), fill: TAN, ls: 2 }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= tN ? AMB : LINE, lw: 6 }));
    jolt(t, t9, 0.25, 10, () => card(pop(t, tS, 0.4), 540, 1160, 900, 92, () => { text('KAPTAAN GRAEME SMITH', -420, 2, { font: AF(40), fill: CR, align: 'left' }); const k9 = pop(t, t9, 0.35); if (k9 > 0) withT(() => text('90', 0, 0, { font: AF(78), fill: AMB, align: 'right' }), { x: 250, y: 4, s: k9 }); text('55 GEND', 420, 4, { font: IF(900, 28), fill: TAN, align: 'right', ls: 2 }); }, { bg: 'rgba(8,18,14,0.96)', stroke: t >= t9 ? AMB : LINE, lw: 6 }));
    chip('GIBBS + SMITH: 187 RUN KI SAAJHEDAARI', 540, 1082, { bg: CR, fg: G, font: IF(900, 26), h: 48, a: fade(t, tS + 0.5, 0.2) });
    flash(t, tN, 0.18, '255,220,150', 0.4); header(); caption(4, t - 0.1, d - 0.1); },
  /* side-on: the last over. 7 to win, 2 wickets; a four, then a catch; 2 to win, the last pair */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tE = VR(5, NP(5, 0.19)), t1 = VR(5, 0.47), tF = VR(5, 0.58), tO = VR(5, 0.77), tA = VR(5, NP(5, 0.82)) + 0.1, gy = 1090; sideGround(t, { night: false, rows: 5, y0: 650, seed: 9, gy, sky: ['#f2b56b', '#f7e3b9'] });
    const sw = clamp((t - tF + 0.12) / 0.2) * (1 - clamp((t - tF - 0.5) / 0.3)) + clamp((t - tO + 0.72) / 0.2) * (1 - clamp((t - tO + 0.2) / 0.3));
    stumps(t, 1e9, 880, gy, 0.8); const bp = battingPose(t, sw, 0, -1.25); if (t < tO + 0.15) { shadowAt(770, gy + 6, 90); drawChar(SAB, bp, 770, gy, 0.95, { t }); const [wx, wy] = jointPos(SAB, bp, 770, gy, 0.95, 'wriR'); bat(wx, wy, lerp(2.5, 0.7, sw), 0.9); }
    const caught = t >= tO; const fp = caught ? MOVES.celebrate(t, { yaw: 0.5 }) : MOVES.idle(t, { seed: 6 }); if (!caught) { fp.yaw = 0.9; const up = clamp((t - tO + 0.5) / 0.4); fp.armL.ab = fp.armR.ab = 2.4 * up; } shadowAt(210, gy + 6, 90); drawChar(AUSF, fp, 210, gy, 0.95, { t });
    ballFly(t, tF, 0.7, [700, 930], [1160, 640], { arc: 90, r: 16, col: WB, e: 'out' }); const bc = ballFly(t, tO - 0.62, 0.62, [700, 930], [226, 700], { arc: 330, r: 16, col: WB });
    chip('AAKHRI OVER · GENDBAAZ: BRETT LEE', 540, 286, { bg: CR, fg: G, font: IF(900, 30), h: 60, a: fade(t, 0.06, 0.2) });
    card(pop(t, tE, 0.4), 540, 430, 900, 190, () => { eqCell(t, -290, 0, 'RUN CHAHIYE', [[0, 7], [t1, 6], [tF + 0.35, 2]], AMB); eqCell(t, 0, 0, 'GEND BAAQI', [[0, 6], [t1, 5], [tF + 0.35, 4], [tO, 3]]); eqCell(t, 290, 0, 'WICKET BAAQI', [[0, 2], [tO, 1]], t >= tO ? SIX : CR);
      C.fillStyle = LINE; C.fillRect(-146, -70, 3, 140); C.fillRect(144, -70, 3, 140); }, { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
    overRow(t, 592, [['1', CR, t1], ['4', AMB, tF + 0.35], ['W', RED, tO]], { a: fade(t, tE + 0.2, 0.2) });
    if (t < tO - 0.3) jolt(t, tF + 0.35, 0.25, 10, () => stamp('HALL: CHAUKA!', 500, 726, t, tF + 0.35, { col: G, size: 84, r: -0.04, bg: AMB }));
    if (t >= tO && t < tA) jolt(t, tO, 0.3, 16, () => stamp('OUT!', 610, 800, t, tO, { col: '#fff', size: 150, r: -0.06, bg: RED }));
    chip('CATCH: CLARKE', 250, 660, { bg: AY, fg: G, font: IF(900, 24), h: 44, padX: 14, a: fade(t, tO + 0.1, 0.15) });
    const ka = pop(t, tA, 0.4); if (ka > 0) { withT(() => chip('2 RUN · 3 GEND · AAKHRI WICKET', 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 84, padX: 26 }), { x: 630, y: 790, s: ka, r: -0.02 }); chip('SOUTH AFRICA 433/9', 630, 884, { bg: CR, fg: G, font: AF(40), h: 66, padX: 24, a: fade(t, tA + 0.25, 0.2) }); }
    flash(t, tF + 0.35, 0.14, '255,220,150', 0.35); flash(t, tO, 0.18, '255,225,225', 0.5); header(); caption(5, t - 0.1, d - 0.1); },
  /* the finish: a single to level the scores, then the four; then the front page */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tN = VR(6, 0.1), tL = VR(6, 0.24), tB = VR(6, 0.46), t8 = VR(6, NP(6, 0.56)) + 0.08, tJ = VR(6, NP(6, 0.72)) + 0.05, t1 = VR(6, 0.9); wideGround(t, { night: false, rows: 6, y0: 1000, seed: 31, sky: ['#f2b56b', '#f7e3b9'] }); tint('rgba(5,14,30,0.6)'); FX.glow(790, 640, 560, '255,183,3', 0.3 * fade(t, t8));
    const a0 = 1 - fade(t, tJ - 0.1, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      overRow(t, 330, [['1', CR, -1], ['4', AMB, -1], ['W', RED, -1], ['1', CR, tN], ['4', AMB, t8]]);
      tile(274, 600, 436, 380, 'AUSTRALIA', 434, AY, false, '50 OVER'); const sv = t >= t8 ? 438 : t >= tN ? 434 : 433; jolt(t, t8, 0.35, 20, () => jolt(t, tN, 0.2, 8, () => tile(806, 600, 436, 380, 'SOUTH AFRICA', sv, SG, t >= t8, t >= t8 ? '49.5 OVER' : '9 WICKET GIR CHUKE')));
      text('vs', 540, 640, { font: AF(44), fill: TAN });
      if (t < tB - 0.1) { chip('NTINI: THIRD MAN KI TARAF 1 RUN', 540, 860, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, tN, 0.15) }); jolt(t, tL, 0.25, 10, () => stamp('SCORE BARABAR!', 540, 990, t, tL, { col: G, size: 92, r: -0.03, bg: AMB })); }
      else { const kb = pop(t, tB, 0.35); withT(() => chip('MARK BOUCHER: CHAUKA!', 0, 0, { bg: RED, fg: '#fff', font: AF(58), h: 96, padX: 32 }), { x: 540, y: 880, s: kb, r: -0.02 }); chip('BOUCHER 50* · 43 GEND', 540, 986, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, t8 + 0.2, 0.2) });
        ballFly(t, tB, t8 - tB, [200, 1180], [1000, 420], { arc: 160, r: 18, col: WB, e: 'out' }); }
      C.restore(); }
    if (t >= t8) FX.confetti(t, { t0: t8, n: 110 });
    const kb = fade(t, tJ - 0.1, 0.22); if (kb > 0) { tint(`rgba(6,14,10,${0.66 * kb})`);
      paper(t, tJ, { y: 640, mast: 'KAHANI TIMES', date: '13 MARCH 2006 · JOHANNESBURG', head: ['438/9!', '1 WICKET SE JEET'], sub: 'AUSTRALIA 434/4  ·  SOUTH AFRICA 438/9 (49.5 OVER)', hsize: 96, rot: -0.025, w: 920 });
      const k1 = pop(t, t1, 0.4); if (k1 > 0) withT(() => chip('SIRF 1 GEND BAAQI', 0, 0, { bg: RED, fg: '#fff', font: AF(54), h: 90, padX: 30 }), { x: 540, y: 1010, s: k1, r: -0.02 }); chip('SERIES: SOUTH AFRICA 3-2', 540, 1110, { bg: AMB, fg: G, font: IF(900, 28), h: 56, a: fade(t, t1 + 0.35, 0.2) }); }
    flash(t, tL, 0.14); flash(t, t8, 0.2, '255,220,150', 0.5); flash(t, tJ, 0.14); header(); caption(6, t - 0.1, d - 0.1); },
  /* twenty years on it is still the biggest chase; the question; then the end card */
  s7: t => lastShotUp(t, (t, S, tEnd) => { const tQ = VR(7, NP(7, 0.27)); stripes(t * 26, true); tint('rgba(3,14,30,0.68)'); FX.glow(540, 520, 680, '255,183,3', 0.22);
    chip('ODI KA SABSE BADA SAFAL RUN-CHASE', 540, 286, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    jolt(t, 0.2, 0.3, 14, () => slam('438/9', 540, 490, t, 0.2, 236, AMB)); if (t > 0.2) FX.sparks(t, { x: 540, y: 490, t0: 0.2, n: 24 });
    chip('SOUTH AFRICA v AUSTRALIA · WANDERERS', 540, 676, { bg: SG, fg: '#fff', font: AF(40), h: 70, padX: 26, a: fade(t, 0.55) });
    const x0 = 150, x1 = 930, y = 900, ky = ease('inOut', clamp((t - 0.9) / 1.4)), kl = fade(t, 0.8, 0.25); if (kl > 0) { C.save(); C.globalAlpha = kl; rr(x0, y - 9, x1 - x0, 18, 9); fillPath('rgba(5,24,17,0.92)', LINE, 3); rr(x0, y - 9, Math.max(18, (x1 - x0) * ky), 18, 9); fillPath(AMB);
      circle(x0, y, 18); fillPath(CR, G, 5); circle(x1, y, 18); fillPath(ky >= 1 ? AMB : '#3b5a4e', G, 5); text('2006', x0, y + 54, { font: AF(40), fill: CR }); text('2026', x1, y + 54, { font: AF(40), fill: ky >= 1 ? AMB : TAN });
      const mx = lerp(x0, x1, ky); withT(() => { rr(-74, -34, 148, 68, 14); fillPath(CR, G, 5); text(String(Math.round(2006 + 20 * ky)), 0, 3, { font: AF(44), fill: G }); }, { x: mx, y: y - 66 }); C.restore(); }
    const k20 = pop(t, 2.35, 0.4); if (k20 > 0) withT(() => chip('20 SAAL SE No. 1', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 28 }), { x: 540, y: 1000, s: k20 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('KYA YE RECORD TOOTEGA?', 0, 0, { bg: RED, fg: '#fff', font: AF(60), h: 96, padX: 32 }), { x: 540, y: 1112, s: kq, r: -0.02 }); },
    { q: 'KYA YE RECORD TOOTEGA?', next: '18 SAAL KA VIRAT' }),
};
window.drawCover = () => { coverBase('438: PAGAL MATCH', 'WANDERERS · 12 MARCH 2006', '434 BANAKAR BHI HAAR!', { s1: 112, s2: 84, band: RED, c1: '#fff', c2: AMB });
  FX.glow(540, 1180, 780, '20,122,77', 0.5); FX.speedLines(0, { cx: 540, cy: 1150, n: 40, a: 0.08, inner: 480 });
  tile(256, 800, 410, 330, 'AUSTRALIA', '434/4', AY, false, '50 OVER'); tile(824, 800, 410, 330, 'SOUTH AFRICA', '438/9', SG, true, '49.5 OVER');
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); batter(SAB, 0.4, 800, groundForHead(SAB, 1150, 2.0), 2.0, { yaw: -0.1, helm: SGD, peak: AY, raise: 1, expr: 'happy' }); C.restore();
  withT(() => chip('1 WICKET SE JEET', 0, 0, { bg: CR, fg: G, font: AF(46), h: 78, padX: 24 }), { x: 236, y: 1250, r: -0.04 }); withT(() => chip('1 GEND BAAQI!', 0, 0, { bg: SG, fg: '#fff', font: AF(46), h: 78, padX: 24 }), { x: 300, y: 1372, r: 0.04 });
  withT(() => chip('ODI KA SABSE BADA RUN-CHASE!', 0, 0, { bg: RED, font: AF(62), h: 106, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
