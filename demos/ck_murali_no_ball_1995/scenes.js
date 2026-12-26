/* CRICKET KAHANI — Kaala Sach: Boxing Day 1995, Muralitharan ko no-ball kyun diya gaya? (Australia v Sri Lanka, 2nd Test, Melbourne Cricket Ground, 26 December 1995). Vertical 1080x1920.
   The thread through the scenes is the elbow: seven red marks on an over map, an umpire's outstretched arm, a change of ends, then the arm itself
   as a diagram — bent from birth, measured in a lab, and finally a 15-degree wedge that became the rule for every bowler.
   Only what the sources give is shown (claims.md). The umpire's call is told as his view; nothing says he was wrong or that the bowler threw.
   Both sides wear plain whites (it is a Test): no badges, no logos, no likenesses.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const AUSG = '#1d5a3c', SLB = '#17376f', OKG = '#1f8a55', LAB = '#0b2733', LAB2 = '#061820', LABL = 'rgba(150,225,235,0.10)', CYAN = '#8fe3ee', PANEL = 'rgba(6,18,24,0.95)', LINE = '#2c4a55', SKIN = '#9a6a48', SKY = ['#8ecbea', '#f6e7bd'];
const CALLS = [[4, 6], [2, 4, 6], [2, 6]];          // the balls called in his 4th, 5th and 6th overs (Electronic Telegraph report): 2 + 3 + 2 = 7
/* stylised figures in plain whites */
const MUR = person({ name: 'Bowler', height: 428, skin: SKIN, hair: { style: 'short', color: '#130d09' } });
const UMP = person({ name: 'Umpire', height: 440, skin: '#dcae8a', hair: { style: 'short', color: '#8a8580' }, top: { type: 'coat', color: '#f3f0e6' }, bottom: { type: 'pants', color: '#1b1b1d' }, shoes: '#1d1d1d', hat: { type: 'cap', color: '#f3f0e6' } });

/* ---------- this episode's own drawing ---------- */
function slamIn(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.3 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.55)', 18, 0, 8] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
function sunny(x = 900, y = 262) { FX.glow(x, y, 300, '255,236,170', 0.5); circle(x, y, 54); fillPath('#fff4c8'); }
function labBg() { C.fillStyle = grad(0, 0, 0, 1920, [[0, LAB], [1, LAB2]]); C.fillRect(0, 0, 1080, 1920); C.strokeStyle = LABL; C.lineWidth = 2; C.beginPath();
  for (let x = 30; x < 1080; x += 60) { C.moveTo(x, 0); C.lineTo(x, 1920); } for (let y = 30; y < 1920; y += 60) { C.moveTo(0, y); C.lineTo(1080, y); } C.stroke(); }
/* the over map: three overs of six balls; a called ball turns into a red NB mark. Returns how many marks are showing. */
function overMap(t, t0, { y0 = 540, dy = 96, x0 = 392, dx = 104, r = 34, step = 0.16, a = 1 } = {}) { let n = 0, shown = 0;
  CALLS.forEach((cs, o) => { const y = y0 + o * dy, ka = a * fade(t, 0.03 + o * 0.04, 0.12); if (ka <= 0) return; C.save(); C.globalAlpha = ka;
    chip((o + 4) + 'th OVER', 200, y, { bg: 'rgba(5,14,12,0.9)', fg: TAN, font: IF(900, 28), h: 54, padX: 20 });
    for (let b = 1; b <= 6; b++) { const x = x0 + (b - 1) * dx, tt = cs.includes(b) ? t0 + (n++) * step : 1e9;
      if (t >= tt) { shown++; const k = pop(t, tt, 0.3); withT(() => { circle(0, 0, r + 6); fillPath(RED, '#fff', 5); text('NB', 0, 3, { font: AF(34), fill: '#fff' }); }, { x, y, s: 0.55 + 0.45 * k }); }
      else { circle(x, y, r); fillPath('rgba(244,236,216,0.13)', 'rgba(244,236,216,0.75)', 4); text(String(b), x, y + 2, { font: IF(800, 26), fill: 'rgba(244,236,216,0.8)' }); } }
    C.restore(); }); return shown; }
/* a bowling arm as a diagram. Shoulder at (x, y); a = the upper arm's angle from straight up (clockwise +); bend = how far the forearm sits off the upper arm's line.
   ref 0..1 draws the dashed "straight" line, arc 0..1 the wedge between that line and the forearm. Returns the hand position. */
function armDiag(x, y, a, bend, { L = 190, w = 50, skin = SKIN, ref = 0, arc = 0, marks = 1, ballR = 26, alpha = 1, wedge = AMB, spin = 0 } = {}) {
  const ex = Math.sin(a) * L, ey = -Math.cos(a) * L, fa = a + bend, fl = L * 0.92, hx = ex + Math.sin(fa) * fl, hy = ey - Math.cos(fa) * fl;
  withT(() => { C.lineCap = 'round'; C.lineJoin = 'round';
    if (ref > 0) { C.save(); C.globalAlpha *= ref; C.setLineDash([14, 14]); C.strokeStyle = 'rgba(244,236,216,0.9)'; C.lineWidth = 5; C.beginPath(); C.moveTo(ex, ey); C.lineTo(ex + Math.sin(a) * fl * 1.12, ey - Math.cos(a) * fl * 1.12); C.stroke(); C.restore(); }
    if (arc > 0) { C.save(); C.globalAlpha *= arc; C.beginPath(); C.moveTo(ex, ey); C.arc(ex, ey, fl * 0.62, a - Math.PI / 2, fa - Math.PI / 2, bend < 0); C.closePath(); fillPath(wedge); C.restore(); }
    const seg = (col, lw, pts) => { C.strokeStyle = col; C.lineWidth = lw; C.beginPath(); pts.forEach(([px, py], i) => i ? C.lineTo(px, py) : C.moveTo(px, py)); C.stroke(); };
    seg(shade(skin, -0.32), w + 8, [[0, 0], [ex, ey], [hx, hy]]); seg(skin, w, [[0, 0], [ex, ey], [hx, hy]]);
    seg('#bdb7a6', w + 20, [[0, 0], [ex * 0.4, ey * 0.4]]); seg(WHITE, w + 12, [[0, 0], [ex * 0.4, ey * 0.4]]);       // short sleeve of a plain white shirt
    ball(hx + Math.sin(fa) * ballR * 0.85, hy - Math.cos(fa) * ballR * 0.85, ballR, { rot: spin });
    circle(hx, hy, w * 0.44); fillPath(skin, shade(skin, -0.32), 4);
    if (marks > 0) for (const [mx, my] of [[0, 0], [ex, ey], [hx, hy]]) { C.save(); C.globalAlpha *= marks; circle(mx, my, 12); fillPath(CYAN, '#fff', 4); C.restore(); }
  }, { x, y, a: alpha }); return [x + hx, y + hy, x + ex, y + ey]; }
function mannequin(x, y, skin = SKIN) { rr(x - 216, y - 16, 246, 520, 60); fillPath(WHITE, '#bdb7a6', 6); circle(x - 116, y - 98, 64); fillPath(skin, shade(skin, -0.32), 6); }
function camIcon(x, y, flip = 1, a = 1) { withT(() => { rr(-44, -28, 76, 56, 10); fillPath('#1a3540', CYAN, 4); poly([[32, -12], [58, -26], [58, 26], [32, 12]]); fillPath('#1a3540', CYAN, 4); circle(-8, 0, 15); fillPath(LAB2, CYAN, 4); circle(-30, -40, 6); fillPath(RED); }, { x, y, sx: flip, sy: 1, a }); }
function eyeIcon(x, y, s = 1, col = CR) { withT(() => { C.beginPath(); C.moveTo(-52, 0); C.quadraticCurveTo(0, -46, 52, 0); C.quadraticCurveTo(0, 46, -52, 0); C.closePath(); fillPath(null, col, 7); circle(0, 0, 17); fillPath(col); }, { x, y, s }); }
function boot(x, y, s = 1) { withT(() => { rr(-70, -30, 150, 60, 22); fillPath(WHITE, '#9a9484', 5); rr(-70, -66, 66, 70, 14); fillPath(WHITE, '#9a9484', 5); C.fillStyle = '#9a9484'; C.fillRect(-70, 24, 150, 9); }, { x, y, s }); }
function tick(x, y, s, col = OKG) { withT(() => { circle(0, 0, 34); fillPath(col, '#fff', 5); C.strokeStyle = '#fff'; C.lineWidth = 9; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-15, 2); C.lineTo(-4, 14); C.lineTo(16, -12); C.stroke(); }, { x, y, s }); }
function cross(x, y, s, col = RED) { withT(() => { circle(0, 0, 34); fillPath(col, '#fff', 5); C.strokeStyle = '#fff'; C.lineWidth = 9; C.lineCap = 'round'; C.beginPath(); C.moveTo(-13, -13); C.lineTo(13, 13); C.moveTo(13, -13); C.lineTo(-13, 13); C.stroke(); }, { x, y, s }); }
/* the umpire's no-ball signal: one arm straight out to the side; e 0..1 raises it */
function signalPose(t, e, yaw = -0.3) { const p = MOVES.idle(t, { seed: 2 }); p.yaw = yaw; p.armR.ab = lerp(0.12, 1.52, e); p.armR.el = lerp(0.15, 0.02, e); p.armR.sw = 0; p.face.expr = 'determined'; return p; }

const DRAW_FN = {
  /* hook: the over map fills with seven red marks; not the foot — the elbow; then the name */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tF = VR(0, NP(0, 0.33)) + 0.05, tK = VR(0, NP(0, 0.56)) + 0.05, tN = VR(0, NP(0, 0.84)) + 0.03;
    C.fillStyle = rgrad(540, 620, 80, 1150, [[0, '#4a1319'], [1, '#0b0405']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 640, n: 40, a: 0.05, inner: 480 });
    chip('BOXING DAY 1995', 540, 262, { bg: CR, fg: G, font: AF(56), h: 90, padX: 36, a: fade(t, 0.03, 0.1) });
    shake(t, 0.08, 0.3, 16, () => slamIn('NO-BALL!', 420, 412, t, 0.08, 140, '#fff'));
    const n = overMap(t, 0.2, { y0: 546, dy: 92 });
    if (n > 0) { const kc = pop(t, 0.2 + (n - 1) * 0.16, 0.25); withT(() => { circle(0, 0, 84); fillPath(AMB, '#fff', 7); text('×' + n, 0, 8, { font: AF(96), fill: G }); }, { x: 890, y: 408, s: 0.8 + 0.2 * kc, r: 0.06 }); }
    const kf = pop(t, tF, 0.4); if (kf > 0) withT(() => { box(0, 0, 450, 226, { bg: 'rgba(8,10,10,0.92)', stroke: t >= tK ? '#5a5a5a' : CR, lw: 6 }); text('WAJAH: PAIR?', 0, -74, { font: AF(44), fill: CR }); C.fillStyle = PITCH; C.fillRect(-190, 62, 380, 24); C.fillStyle = '#fff'; C.fillRect(60, 36, 8, 60); boot(-50, 34, 0.9);
      const kx = pop(t, tF + 0.45, 0.3); if (kx > 0) cross(160, 0, kx); }, { x: 285, y: 1084, s: kf, r: -0.012, a: t >= tK ? 0.6 : 1 });
    const kk = pop(t, tK, 0.4); if (kk > 0) shake(t, tK, 0.3, 14, () => withT(() => { box(0, 0, 450, 226, { bg: 'rgba(8,10,10,0.95)', stroke: AMB, lw: 7 }); text('WAJAH: KOHNI!', 0, -74, { font: AF(44), fill: AMB });
      C.save(); C.beginPath(); C.rect(-215, -46, 430, 152); C.clip(); armDiag(-196, 84, 1.36, -0.72 + 0.1 * Math.sin(t * 5), { L: 124, w: 36, marks: 0, ballR: 18, arc: 0.85 }); C.restore();
      FX.glow(-75, 58, 76, '255,183,3', 0.35 + 0.2 * Math.sin(t * 7)); circle(-75, 58, 40); fillPath(null, AMB, 6); text('YAHAN', 112, 50, { font: IF(900, 26), fill: TAN, ls: 4 }); }, { x: 795, y: 1084, s: kk, r: 0.012 }));
    plate('MUTTIAH MURALITHARAN', 'SRI LANKA · SPINNER', AMB, 870, pop(t, tN, 0.45));
    flash(t, 0.08, 0.2, '255,220,220', 0.6); flash(t, tK, 0.18, '255,220,150', 0.4); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: the date, the ground, the two sides; the young bowler at the top of his mark */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, NP(1, 0.3)) + 0.03, tV = VR(1, 0.53), tA = VR(1, NP(1, 0.76)) + 0.03, gy = 1196;
    wideGround(t, { night: false, rows: 5, y0: 800, seed: 12, sky: SKY }); sunny(140, 250);
    dateCard('26 DECEMBER 1995', 'MELBOURNE CRICKET GROUND', 'BOXING DAY TEST', t, { y: 345, t0: 0.1, t1: tG, size: 112 });
    vsChips('AUSTRALIA', AUSG, 'SRI LANKA', SLB, 672, pop(t, tV, 0.45), { mid: G });
    chip('DOOSRA TEST', 540, 752, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 27), h: 50, a: fade(t, tV + 0.35, 0.25) });
    const p = MOVES.idle(t, { seed: 6 }); p.yaw = 0.25; p.armR.sw = 0.5; p.armR.el = 1.1; p.handR = 'open'; shadowAt(430, gy, 74); drawChar(MUR, p, 430, gy, 0.82, { t });
    { const [wx, wy] = jointPos(MUR, p, 430, gy, 0.82, 'wriR'), u = (t * 1.25) % 1; ball(wx + 4, wy - 22 - 150 * 4 * u * (1 - u), 17, { rot: t * 14 }); }
    const ka = pop(t, tA, 0.42); if (ka > 0) withT(() => { box(0, 0, 400, 170, { bg: 'rgba(5,24,17,0.94)', stroke: AMB, lw: 6 }); text('MURALITHARAN', 0, -38, { font: AF(52), fill: CR }); text('23', -92, 34, { font: AF(76), fill: AMB }); text('SAAL KE', 46, 38, { font: IF(900, 32), fill: TAN, ls: 2 }); }, { x: 790, y: 1060, s: ka, r: 0.015 });
    flash(t, 0.1, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* close-up: the delivery; the umpire's arm goes out; his view, and what a throw means in the Law */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tR = VR(2, 0.2), tB = VR(2, 0.31), tV = VR(2, NP(2, 0.47)) + 0.05, tT = VR(2, NP(2, 0.84)) + 0.03, gy = 972;
    daySky(...SKY); dayCrowd(470, 6, t * 0.6, 21); C.fillStyle = GRASS; C.fillRect(0, 700, 1080, 1220); C.fillStyle = GRASS2; C.fillRect(0, 800, 1080, 110); C.fillStyle = PITCH; C.fillRect(0, gy - 8, 1080, 220);
    const k = clamp((t - (tR - 1.0)) / 1.0), rel = t > tR, bx = lerp(-70, 250, ease('out', k)), bp = rel ? MOVES.idle(t, { seed: 5 }) : bowlPose(t, k, 1.25); if (rel) { bp.yaw = 0.95; bp.face.expr = t > tB + 0.2 ? 'surprised' : 'neutral'; }
    shadowAt(bx, gy, 70); drawChar(MUR, bp, bx, gy, 0.8, { t }); if (rel) ballFly(t, tR, 0.55, [bx + 50, gy - 350], [1160, gy - 60], { arc: 40, r: 14 });
    const sc = 1.4, ux = 810, ugy = groundForHead(UMP, 560, sc), e = ease('back', clamp((t - tB) / 0.32)); drawChar(UMP, signalPose(t, e), ux, ugy, sc, { t });
    chip('UMPIRE DARRELL HAIR', 540, 280, { bg: CR, fg: G, font: AF(46), h: 76, padX: 30, a: fade(t, 0.05, 0.2) });
    chip("BOWLER'S END SE", 846, 362, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 27), h: 50, padX: 20, a: fade(t, tB - 0.5, 0.25) });
    shake(t, tB, 0.3, 14, () => bubble('NO BALL!', 356, 452, pop(t, tB, 0.38), { size: 104, tailX: 318, tailY: 150 }));
    if (t >= tT) stamp('THROW?', 505, 846, t, tT, { col: '#fff', size: 80, r: -0.06, bg: RED });
    const kv = pop(t, tV, 0.42); if (kv > 0) withT(() => { box(0, 0, 960, 150, { bg: PANEL, stroke: AMB, lw: 6 }); text('UNKI NAZAR MEIN: GEND DAALI NAHIN, PHENKI', 0, -32, { font: AF(44), fill: CR });
      text('THROW = GEND CHHODTE WAQT KOHNI KA SEEDHA HONA', 0, 30, { font: IF(900, 27), fill: AMB, ls: 1 }); }, { x: 540, y: 1066, s: kv });
    flash(t, tB, 0.16, '255,230,230', 0.4); header(); caption(2, t - 0.1, d - 0.1); },
  /* pitch map from above: the bowler walks round to the other end; one end has seven marks, the other none */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tM = VR(3, 0.04), tD = VR(3, NP(3, 0.4)) + 0.03, tZ = VR(3, 0.82), cy = 742, T = [540, 568], B = [540, 916];
    stripes(t * 16); tint('rgba(4,20,14,0.55)'); groundTop(540, cy, 450, 400, { pl: 276, pw: 70 });
    const u = ease('inOut', clamp((t - tM) / 1.5)), ang = lerp(-Math.PI / 2, Math.PI / 2, u), mx = 612 + Math.cos(ang) * 150 * Math.sin(u * Math.PI) + 0, my = lerp(T[1] + 14, B[1] - 14, u);
    C.setLineDash([10, 12]); C.strokeStyle = 'rgba(244,236,216,0.6)'; C.lineWidth = 4; C.beginPath(); for (let i = 0; i <= 30; i++) { const uu = u * i / 30, a2 = lerp(-Math.PI / 2, Math.PI / 2, uu), px = 612 + Math.cos(a2) * 150 * Math.sin(uu * Math.PI), py = lerp(T[1] + 14, B[1] - 14, uu); i ? C.lineTo(px, py) : C.moveTo(px, py); } C.stroke(); C.setLineDash([]);
    dot(T[0], T[1], '#f3f0e6', { r: 21, ring: RED }); dot(B[0], B[1], '#f3f0e6', { r: 21, ring: t >= tD ? OKG : '#fff' });
    const kh = pop(t, 0.12, 0.4); if (kh > 0) withT(() => { box(0, 0, 330, 128, { bg: 'rgba(40,8,10,0.95)', stroke: RED, lw: 5 }); text('HAIR KA CHHOR', 0, -32, { font: IF(900, 27), fill: CR, ls: 2 }); text('7 NO-BALL', 0, 22, { font: AF(56), fill: '#ff6b6b' }); }, { x: 292, y: 520, s: kh });
    const kd = pop(t, tD, 0.4); if (kd > 0) withT(() => { box(0, 0, 392, 158, { bg: 'rgba(5,30,20,0.95)', stroke: OKG, lw: 5 }); text('DUNNE KA CHHOR', 0, -48, { font: IF(900, 27), fill: CR, ls: 2 }); text('STEVE DUNNE · NEW ZEALAND', 0, -12, { font: IF(800, 21), fill: TAN, ls: 1 });
      text(t >= tZ ? '0 NO-BALL' : '? NO-BALL', 0, 40, { font: AF(56), fill: t >= tZ ? '#5fe39b' : CR }); }, { x: 276, y: 972, s: kd });
    if (u >= 1 && t < d) { const bt = (t - tM - 1.5) % 1.1; if (bt > 0.25) ballFly(bt, 0.25, 0.5, [B[0] - 8, B[1] - 60], [T[0] - 8, T[1] + 70], { r: 9, n: 3 }); }
    dot(mx, my, WHITE, { r: 23, ring: SLB }); chip('MURALI', mx + 104, my, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 25), h: 42, padX: 14 });
    chip('CHHOR BADLA · DOOSRA UMPIRE', 540, 280, { bg: CR, fg: G, font: AF(44), h: 74, padX: 28, a: fade(t, 0.06, 0.2) });
    if (t >= tZ) shake(t, tZ, 0.3, 12, () => { const kz = pop(t, tZ, 0.35); tick(770, 760, kz * 1.5); });
    flash(t, tZ, 0.16, '220,255,235', 0.3); header(); caption(3, t - 0.1, d - 0.1); },
  /* the lab: cameras on the arm through the whole swing; cleared then; the arm at full stretch still sits off the straight line */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tJ = VR(4, 0.12), tP = VR(4, 0.49), tF = VR(4, NP(4, 0.6)) + 0.05, tE = VR(4, NP(4, 0.84)) + 0.03, sx = 440, sy = 900, BEND = 0.6;
    labBg(); FX.glow(520, 700, 520, '120,220,235', 0.14);
    chip('1996 · PERTH AUR HONG KONG MEIN JAANCH', 540, 280, { bg: CR, fg: G, font: AF(42), h: 74, padX: 26, a: fade(t, tJ, 0.2) });
    const ac = fade(t, 0.25, 0.3); camIcon(120, 420, 1, ac); camIcon(960, 420, -1, ac); if (ac > 0) { C.save(); C.globalAlpha = 0.3 * ac; C.setLineDash([6, 12]); C.strokeStyle = CYAN; C.lineWidth = 3; C.beginPath(); C.moveTo(170, 440); C.lineTo(sx, sy - 190); C.moveTo(910, 440); C.lineTo(sx + 110, sy - 330); C.stroke(); C.restore(); }
    mannequin(sx, sy);
    const frozen = t >= tF, cyc = ((t - 0.2) % 1.5) / 1.5, a = frozen ? lerp(lastA(tF), 0, ease('out', clamp((t - tF) / 0.4))) : swingA(cyc);
    if (!frozen) for (let j = 3; j >= 1; j--) armDiag(sx, sy, swingA(Math.max(0, cyc - j * 0.05)), BEND, { alpha: 0.1, marks: 0 });
    const kr = frozen ? fade(t, tF + 0.35, 0.3) : 0; armDiag(sx, sy, a, BEND, { ref: kr, arc: kr * 0.85, spin: t * 3 });
    if (kr > 0) { text('SEEDHI LINE', sx, sy - 190 - 245, { font: IF(900, 24), fill: CR, ls: 3, a: kr }); }
    function swingA(c) { return lerp(1.45, 0, ease('inOut', clamp(c / 0.75))); } function lastA(tt) { return swingA((((tt - 0.2) % 1.5) / 1.5)); }
    if (t >= tP) stamp('TAB ACTION PAAS', 206, 610, t, tP, { col: '#fff', size: 50, r: -0.05, bg: OKG });
    const kb = pop(t, tF + 0.3, 0.42); if (kb > 0) withT(() => { box(0, 0, 420, 150, { bg: PANEL, stroke: AMB, lw: 6 }); text('JANM SE', 0, -34, { font: IF(900, 30), fill: TAN, ls: 4 }); text('MUDI HUI BAANH', 0, 22, { font: AF(60), fill: AMB }); }, { x: 808, y: 690, s: kb });
    const ke = pop(t, tE, 0.42); if (ke > 0) shake(t, tE, 0.3, 10, () => withT(() => chip('POORI SEEDHI HOTI HI NAHIN', 0, 0, { bg: RED, fg: '#fff', font: AF(42), h: 78, padX: 24 }), { x: 800, y: 842, s: ke, r: -0.015 }));
    flash(t, tP, 0.16, '220,255,235', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* the 2004 research as a wall of arms: one after another lights up — nearly every bowler straightens a little */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tG = VR(5, NP(5, 0.36)) + 0.05, tH = VR(5, 0.56), tL = VR(5, 0.86);
    stripes(t * 18); tint('rgba(6,16,22,0.78)');
    card(pop(t, 0.08, 0.45), 540, 300, 720, 120, () => { text('2004', -210, 4, { font: AF(84), fill: AMB }); text('ICC KI RESEARCH', 90, 4, { font: AF(60), fill: CR }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const i = r * 6 + c, x = 165 + c * 150, y = 506 + r * 146, on = t >= tG + i * 0.07, ka = fade(t, 0.3 + i * 0.03, 0.15); if (ka <= 0) continue;
      C.save(); C.globalAlpha = ka; rr(x - 64, y - 64, 128, 128, 18); fillPath(on ? 'rgba(255,183,3,0.16)' : 'rgba(244,236,216,0.06)', on ? AMB : 'rgba(244,236,216,0.3)', 4);
      const ph = (t * 2.2 + hash(i * 7) * 6) % 2, b = on ? -0.34 * (ph < 1 ? 1 - ease('inOut', ph) : ease('inOut', ph - 1)) - 0.06 : -0.2;
      C.save(); C.beginPath(); C.rect(x - 60, y - 60, 120, 120); C.clip(); armDiag(x - 34, y + 46, 0.5, b, { L: 56, w: 17, marks: 0, ballR: 9, arc: on ? 0.9 : 0, skin: ['#d9a57c', '#9a6a48', '#c58a5f', '#7b5236', '#e6bd9a'][i % 5] }); C.restore(); C.restore(); }
    const kh = pop(t, tH, 0.42); if (kh > 0) shake(t, tH, 0.3, 12, () => withT(() => { chip('LAGBHAG HAR GENDBAAZ', 0, 0, { bg: AMB, fg: G, font: AF(66), h: 104, padX: 34 }); }, { x: 540, y: 942, s: kh, r: -0.01 }));
    chip('GEND DAALTE WAQT KOHNI THODI-BAHUT SEEDHI HOTI HAI', 540, 1030, { bg: 'rgba(5,16,22,0.94)', fg: CR, font: IF(900, 27), h: 52, padX: 20, a: fade(t, tH + 0.35, 0.25) });
    chip('TAB KI CHHOOT:  SPIN 5°  ·  MEDIUM 7.5°  ·  FAST 10°', 540, 1102, { bg: 'rgba(244,236,216,0.14)', fg: TAN, font: IF(900, 27), h: 52, padX: 20, a: fade(t, tL, 0.25) });
    flash(t, tH, 0.16, '255,220,150', 0.3); header(); caption(5, t - 0.1, d - 0.1); },
  /* the rule as a picture: the forearm opens to 15 degrees and stops; the same line for every bowler; what the eye can see */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tW = VR(6, NP(6, 0.4)) + 0.03, tH = VR(6, 0.37), tE = VR(6, NP(6, 0.62)) + 0.05, tX = VR(6, NP(6, 0.78)) + 0.25, tY = Math.max(tE + 1.0, d - 1.25), ex = 390, ey = 902, R = 300;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#123a2c'], [1, '#07180f']]); C.fillRect(0, 0, 1080, 1920); FX.glow(560, 780, 560, '255,183,3', 0.12);
    dateCard('1 MARCH 2005', 'NAYA NIYAM', '', t, { y: 345, t0: 0.1, t1: 0.75, size: 120 });
    const kw = clamp((t - tW) / 0.9), th = (15 * Math.PI / 180) * ease('out', kw), ka = fade(t, 0.5, 0.3);
    if (ka > 0) { C.save(); C.globalAlpha = ka; C.lineCap = 'round';
      C.setLineDash([14, 14]); C.strokeStyle = 'rgba(244,236,216,0.85)'; C.lineWidth = 5; C.beginPath(); C.moveTo(ex, ey); C.lineTo(ex + R + 40, ey); C.stroke(); C.setLineDash([]);
      if (th > 0) { C.beginPath(); C.moveTo(ex, ey); C.arc(ex, ey, R, -th, 0); C.closePath(); fillPath('rgba(255,183,3,0.85)'); }
      const seg = (col, lw, p0, p1) => { C.strokeStyle = col; C.lineWidth = lw; C.beginPath(); C.moveTo(...p0); C.lineTo(...p1); C.stroke(); }, hx = ex + Math.cos(th) * 262, hy = ey - Math.sin(th) * 262;
      seg(shade(SKIN, -0.32), 62, [96, ey], [ex, ey]); seg(shade(SKIN, -0.32), 62, [ex, ey], [hx, hy]); seg(SKIN, 54, [96, ey], [ex, ey]); seg(SKIN, 54, [ex, ey], [hx, hy]); seg('#bdb7a6', 76, [96, ey], [200, ey]); seg(WHITE, 68, [96, ey], [200, ey]);
      ball(hx + Math.cos(th) * 26, hy - Math.sin(th) * 26, 26, { rot: 0.5 }); circle(ex, ey, 13); fillPath(CYAN, '#fff', 4); text('KOHNI', ex, ey + 60, { font: IF(900, 24), fill: CR, ls: 3 }); C.restore(); }
    if (t >= tW) bigNum(Math.round(15 * ease('out', kw)) + '°', 866, 708, pop(t, tW, 0.4), { size: 220, label: '' });
    const kh = pop(t, tH, 0.42); if (kh > 0) withT(() => chip('HAR GENDBAAZ KE LIYE', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 88, padX: 30 }), { x: 790, y: 974, s: kh, r: -0.012 });
    const ke = pop(t, tE, 0.42); if (ke > 0) withT(() => { box(0, 0, 960, 112, { bg: PANEL, stroke: LINE, lw: 6 }); eyeIcon(-400, 0, 0.85, t >= tX ? '#6f7f78' : CR); C.strokeStyle = RED; C.lineWidth = 8; C.lineCap = 'round'; if (t >= tX) { C.beginPath(); C.moveTo(-440, 34); C.lineTo(-360, -34); C.stroke(); }
      text('ISSE KAM: NANGI AANKH KO DIKHTA HI NAHIN', 50, -12, { font: AF(40), fill: CR }); text('ICC KI WAJAH', 50, 32, { font: IF(900, 22), fill: TAN, ls: 4 }); }, { x: 540, y: 1084, s: ke });
    chip('AAJ BHI YAHI NIYAM', 540, 1172, { bg: OKG, fg: '#fff', font: AF(38), h: 58, padX: 24, a: fade(t, tY, 0.25) });
    flash(t, 0.1, 0.16); flash(t, tW + 0.9, 0.16, '255,220,150', 0.3); header(); caption(6, t - 0.1, d - 0.1); },
  /* two front pages: the day he was called, and where he finished; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tW = VR(7, NP(7, 0.05)) + 0.03, tQ = Math.min(VR(7, NP(7, 0.3)) + 0.05, tEnd - 1.3);
    stripes(t * 20); tint('rgba(8,16,26,0.74)'); FX.glow(540, 620, 620, '255,183,3', 0.12);
    C.save(); C.translate(430, 440); C.scale(0.6, 0.6); C.translate(-430, -440); paper(t, 0.04, { x: 430, y: 440, mast: 'KAHANI TIMES', date: 'MELBOURNE · 26 DECEMBER 1995', head: ['3 OVER MEIN', '7 NO-BALL'], hsize: 96, rot: -0.07, w: 860, from: -1 }); C.restore();
    C.save(); C.translate(600, 660); C.scale(0.74, 0.74); C.translate(-600, -660); paper(t, tW, { x: 600, y: 660, mast: 'KAHANI TIMES', date: 'TEST CRICKET', head: ['MURALITHARAN', '800 TEST WICKET'], sub: 'AAJ TAK KOI AUR WAHAN NAHIN PAHUNCHA', hsize: 96, rot: 0.03, w: 900 }); C.restore();
    const kk = pop(t, tQ, 0.4); if (kk > 0) shake(t, tQ, 0.3, 12, () => withT(() => { text('15° KA NIYAM', 0, -112, { font: AF(64), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 14, 0, 6] }); chip('SAHI', -222, 0, { bg: OKG, fg: '#fff', font: AF(88), h: 132, padX: 46 }); text('YA', 0, 4, { font: AF(58), fill: CR }); chip('GALAT?', 250, 0, { bg: RED, fg: '#fff', font: AF(88), h: 132, padX: 46 }); }, { x: 520, y: 1034, s: kk, r: -0.015 })); },
    { q: '15° KA NIYAM: SAHI YA GALAT?', next: 'WORLD CUP KI PEHLI HAT-TRICK' }),
};
window.drawCover = () => { coverBase('BOXING DAY 1995', 'MURALI KO NO-BALL KYUN?', 'MCG · AUSTRALIA v SRI LANKA', { s1: 112, s2: 88, band: RED, c1: '#fff', c2: AMB }); tint('rgba(20,6,8,0.42)');
  rr(60, 210, 960, 160, 26); fillPath(RED); text('BOXING DAY 1995', 540, 296, { font: AF(112), fill: '#fff' }); text('MURALI KO NO-BALL KYUN?', 540, 460, { font: AF(88), fill: AMB }); chip('MCG · AUSTRALIA v SRI LANKA', 540, 570, { bg: CR, fg: G, font: IF(900, 36), h: 74 });
  FX.glow(700, 1050, 720, '255,210,140', 0.28); FX.speedLines(0.4, { cx: 700, cy: 1000, n: 40, a: 0.06, inner: 430 });
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1470); C.clip(); const gy = groundForHead(UMP, 860, 1.75); drawChar(UMP, signalPose(0.4, 1, -0.25), 760, gy, 1.75, { t: 0.4 }); C.restore();
  bubble('NO BALL!', 330, 760, 1, { size: 118, tailX: 300, tailY: 170 });
  withT(() => { box(0, 0, 440, 330, { bg: 'rgba(8,10,10,0.94)', stroke: AMB, lw: 8 }); C.save(); C.beginPath(); C.rect(-212, -150, 424, 300); C.clip(); armDiag(-150, 140, 0.95, -0.6, { L: 170, w: 46, marks: 1, ballR: 24, arc: 0.9 }); C.restore(); text('KOHNI?', 96, 108, { font: AF(64), fill: AMB }); }, { x: 280, y: 1216, r: -0.03 });
  withT(() => chip('3 OVER · 7 NO-BALL', 0, 0, { bg: AMB, fg: G, font: AF(70), h: 110, padX: 32 }), { x: 600, y: 1452, r: -0.03 });
  withT(() => chip('ASLI WAJAH KYA THI?', 0, 0, { bg: RED, font: AF(74), h: 116, padX: 34 }), { x: 540, y: 1580, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
