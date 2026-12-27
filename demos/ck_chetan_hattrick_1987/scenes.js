/* CRICKET KAHANI — Record Book: World Cup ki pehli hat-trick (Chetan Sharma, India v New Zealand, Vidarbha C.A. Ground, Nagpur, 31 October 1987). Vertical 1080x1920.
   The thread through the scenes is the 42nd over as six slots: three dots, then W, W, W. A second strip, the overs meter with a red line at 42.2, carries the chase.
   Only what the sources give is shown (claims.md). The 1987 World Cup was played in whites with a red ball, so everyone is in plain whites; caps are plain colours.
   No badges, no logos, no likenesses. Which stump Rutherford lost is not in the sources, so his wicket is drawn side-on; Smith's off stump and Chatfield's leg stump are labelled.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const INB = '#1f5fb0', INB2 = '#123c78', NZK = '#1c1f24', MAR = '#5a1620', MAR2 = '#15060a', PANEL = 'rgba(24,10,10,0.94)', LINE = '#6b3a34', SLOT = '#2c1614', AFT = ['#4f9fd6', '#f6e3b4'], GOLD = ['#e8a45c', '#fde6b3'];
/* stylised figures in plain whites */
const CHET = kitOf(WHITE, INB, { name: 'Bowler', height: 402, skin: '#c08a62', hair: { style: 'short', color: '#17100b' }, pants: WHITE });
const KAPIL = kitOf(WHITE, INB, { name: 'Captain', height: 446, skin: '#b9825c', hair: { style: 'short', color: '#1a120c' }, pants: WHITE, beard: 'mustache' });
const NZ1 = kitOf(WHITE, NZK, { name: 'Batter', height: 430, skin: '#e2b79a', hair: { style: 'short', color: '#5a4026' }, pants: WHITE });
const NZ2 = kitOf(WHITE, NZK, { name: 'Batter', height: 416, skin: '#dcae90', hair: { style: 'short', color: '#2e2118' }, pants: WHITE });
const OPEN = kitOf(WHITE, null, { name: 'Opener', height: 396, skin: '#c18d66', hair: { style: 'curly', color: '#17100b' }, pants: WHITE });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.55)', 20, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
function maroon(t, { lines = 0.05, cy = 620 } = {}) { C.fillStyle = rgrad(540, cy, 60, 1250, [[0, MAR], [1, MAR2]]); C.fillRect(0, 0, 1080, 1920); if (lines) FX.speedLines(t, { cx: 540, cy, n: 40, a: lines, inner: 460 }); }
/* a wicket seen front-on: three stumps and two bails. u = seconds since it was hit (< 0: intact); hit = index of the stump knocked back (0 left, 2 right), or -1 = rattled, no stump singled out */
function wicket(x, gy, s, u = -1, hit = -1, a = 1) { const on = u > 0; C.save(); C.globalAlpha *= a;
  for (let k = 0; k < 3; k++) { const mine = on && (hit === k || hit < 0), dir = k === 0 ? -1 : k === 2 ? 1 : (hit < 0 ? 0 : 0.6);
    const tilt = mine ? dir * Math.min(hit < 0 ? 0.13 : 0.46, u * 3.2) : 0, sx = mine && hit >= 0 ? dir * Math.min(46, u * 190) * s : 0, lift = mine && hit >= 0 ? Math.min(34, u * 150) * s : 0;
    withT(() => { rr(-9 * s, -300 * s, 18 * s, 300 * s, 6 * s); fillPath(CR, '#8a6a3a', 3 * s); }, { x: x + (k - 1) * 40 * s + sx, y: gy - lift, r: tilt }); }
  if (!on) for (const j of [-1, 1]) { rr(x + j * 20 * s - 24 * s, gy - 311 * s, 48 * s, 11 * s, 5 * s); fillPath(RED); }
  else for (const j of [-1, 1]) { const bx = x + j * 20 * s + j * 300 * u * s, by = gy - 306 * s - 760 * u * s + 1500 * u * u * s; if (by < gy + 60 * s) withT(() => { rr(-24 * s, -5.5 * s, 48 * s, 11 * s, 5 * s); fillPath(RED); }, { x: bx, y: by, r: u * 15 * j }); }
  C.restore(); }
/* the 42nd over: six slots. st[i]: 0 not bowled yet, 1 dot ball, 2 wicket; at[i] = when slot i fills */
function overRow(st, at, y, t, { x = 540, r = 38, gap = 112, a = 1, label = '42nd OVER · CHETAN SHARMA' } = {}) { if (a <= 0) return; C.save(); C.globalAlpha *= a; const w = gap * 5 + r * 2 + 64;
  rr(x - w / 2, y - r - 58, w, r * 2 + 86, 26); fillPath(PANEL, LINE, 5); text(label, x, y - r - 27, { font: IF(900, 24), fill: TAN, ls: 4 });
  for (let i = 0; i < 6; i++) { const cx = x + (i - 2.5) * gap, k = st[i] ? pop(t, at[i] ?? -9, 0.3) : 0; circle(cx, y + 8, r); fillPath(SLOT, LINE, 4);
    if (k > 0) { circle(cx, y + 8, r * Math.min(k, 1.14)); fillPath(st[i] === 2 ? RED : '#4d3a33', st[i] === 2 ? '#fff' : '#9a8274', 4); if (st[i] === 2) text('W', cx, y + 12, { font: AF(52), fill: '#fff' }); else { circle(cx, y + 8, 9); fillPath(TAN); } }
    else text(String(i + 1), cx, y + 11, { font: IF(800, 28), fill: '#8a6c60' }); } C.restore(); }
/* the overs meter: 0..50 overs, filled to val, with a red line at the limit (42.2 overs = 42 + 2/6) */
const OV = (o, b) => o + b / 6;
function overMeter(val, y, { x0 = 110, w = 860, h = 46, lim = OV(42, 2), a = 1, limLab = 'LIMIT 42.2', col = [INB, '#39a0ff'] } = {}) { if (a <= 0) return; const X = v => x0 + w * clamp(v / 50); C.save(); C.globalAlpha *= a;
  rr(x0 - 8, y - h / 2 - 8, w + 16, h + 16, (h + 16) / 2); fillPath('rgba(16,6,6,0.94)', LINE, 4);
  if (val > 0) { const bw = Math.max(h, X(val) - x0); rr(x0, y - h / 2, bw, h, h / 2); fillPath(grad(x0, 0, x0 + w, 0, [[0, col[0]], [1, col[1]]])); ball(x0 + bw - h * 0.1, y, h * 0.72, { rot: val * 0.5 }); }
  rr(x0 - 22, y + h / 2 + 24, w + 56, 44, 14); fillPath('rgba(16,6,6,0.82)');
  for (const v of [10, 20, 30, 40, 50]) { C.fillStyle = 'rgba(244,236,216,0.6)'; C.fillRect(X(v) - 2, y + h / 2 + 12, 4, 12); text(String(v), X(v), y + h / 2 + 46, { font: IF(800, 26), fill: val >= v ? AMB : TAN }); }
  text('OVER', x0 - 2, y + h / 2 + 46, { font: IF(900, 22), fill: TAN, align: 'left', ls: 3 });
  C.fillStyle = RED; C.fillRect(X(lim) - 3, y - h / 2 - 46, 6, h + 54); chip(limLab, X(lim) - 6, y - h / 2 - 68, { bg: RED, font: IF(900, 24), h: 42, padX: 14 }); C.restore(); }
function statCard(k, x, y, w, name, big, sub, { hot = false, h = 176 } = {}) { card(k, x, y, w, h, () => { text(name, -w / 2 + 28, -h / 2 + 34, { font: IF(900, 27), fill: hot ? '#fff' : TAN, align: 'left', ls: 3 }); text(big, -w / 2 + 26, 30, { font: AF(86), fill: hot ? '#fff' : AMB, align: 'left' }); text(sub, w / 2 - 26, h / 2 - 36, { font: IF(900, 26), fill: CR, align: 'right', ls: 1 }); }, { bg: hot ? INB2 : PANEL, stroke: hot ? AMB : LINE, lw: 6 }); }
/* bowler after the wicket: both arms up */
function roar(t) { const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.2; p.armR.ab = 2.6; p.armL.ab = 2.45; p.armR.el = p.armL.el = 0.18; p.armR.sw = p.armL.sw = 0.12; p.handR = p.handL = 'fist'; p.lean = -0.07; p.face.expr = 'laugh'; p.dy = -Math.abs(Math.sin(t * 7)) * 10; return p; }
/* side-on delivery to the batting end: bowler from the left, wicket on the right; returns nothing, draws bowler, ball, batter and the wicket */
function delivery(t, hitT, bat, gy, { first = true } = {}) { const bx = 770, u = t - hitT;
  stumps(t, hitT, bx + 96, gy, 0.74);
  const kb = clamp((t - (hitT - 1.0)) / 0.62), gone = t > hitT - 0.36, bp = gone ? MOVES.idle(t, { seed: 3 }) : bowlPose(t, kb, 1.25); if (gone) { bp.yaw = 0.9; if (u > 0.1) { bp.armR.ab = 2.5; bp.armR.el = 0.2; bp.handR = 'fist'; bp.face.expr = 'shout'; } }
  const kx = lerp(first ? 60 : 110, 236, ease('out', kb)); shadowAt(kx, gy, 66); drawChar(CHET, bp, kx, gy, 0.78, { t });
  const sw = clamp((t - (hitT - 0.16)) / 0.22), p = battingPose(t, ease('out', sw) * 0.5, clamp(u / 0.2), -1.25); if (u > 0.15) p.face.expr = 'surprised';
  shadowAt(bx, gy); drawChar(bat, p, bx, gy, 0.9, { t }); { const [wx, wy] = jointPos(bat, p, bx, gy, 0.9, 'wriR'); bat_(wx, wy, lerp(2.5, 1.25, ease('out', sw))); }
  if (u < 0) ballFly(t, hitT - 0.4, 0.4, [300, gy - 330], [bx + 100, gy - 170], { arc: -46, r: 14, e: 'linear' });
  FX.sparks(t, { x: bx + 110, y: gy - 200, t0: hitT, n: 26 }); FX.dust(t, { x: bx + 110, y: gy - 6, t0: hitT, n: 10, size: 0.5 }); }
function bat_(x, y, ang) { bat(x, y, ang, 0.9); }

const DRAW_FN = {
  /* hook: three balls, three wickets, all bowled; the first in a World Cup; who */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tW = VR(0, NP(0, 0.19)) + 0.02, tB = VR(0, NP(0, 0.33)) + 0.04, tH = VR(0, 0.47), tN = VR(0, NP(0, 0.86)) + 0.03, X = [220, 540, 860];
    maroon(t); FX.glow(540, 760, 620, '255,183,3', 0.14);
    slam('3 GEND', 258, 292, t, 0.06, 132, '#fff'); slam('3 WICKET', 752, 292, t, tW, 132, AMB);
    X.forEach((x, i) => { const k = pop(t, 0.1 + i * 0.12, 0.3), th = tW + 0.06 + i * 0.17; if (k > 0 && t < th) ball(x, 470, 46 * Math.min(k, 1.1), { rot: t * 3 + i });
      if (t >= th - 0.16 && t < th) ballFly(t, th - 0.16, 0.16, [x, 470], [x, 700], { r: 30, n: 4 });
      wicket(x, 900, 0.86, t - th, [-1, 0, 2][i]); FX.sparks(t, { x, y: 700, t0: th, n: 18, seed: 20 + i }); flash(t, th, 0.1, '255,240,210', 0.28);
      const kw = pop(t, th + 0.05, 0.3); if (kw > 0) withT(() => { circle(0, 0, 44); fillPath(RED, '#fff', 5); text('W', 0, 4, { font: AF(58), fill: '#fff' }); }, { x, y: 470, s: kw }); });
    if (t >= tB) shake(t, tB, 0.3, 14, () => stamp('TEENO BOWLED!', 540, 1004, t, tB, { col: RED, size: 104, r: -0.03, bg: CR }));
    const kh = pop(t, tH, 0.4); if (kh > 0) withT(() => chip('WORLD CUP KI PEHLI HAT-TRICK', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 92, padX: 30 }), { x: 540, y: 1128, s: kh });
    const kn = pop(t, tN, 0.45); if (kn > 0) { tint(`rgba(12,4,4,${0.5 * Math.min(kn, 1)})`); shake(t, tN, 0.3, 10, () => withT(() => { rr(-400, -120, 800, 240, 28); fillPath(PANEL, AMB, 7); text('CHETAN SHARMA', 0, -34, { font: AF(104), fill: '#fff' }); text('UMAR 21 · BHARAT', 0, 60, { font: IF(900, 36), fill: AMB, ls: 5 }); }, { x: 540, y: 700, s: kn, r: -0.012 })); }
    flash(t, 0.06, 0.18); flash(t, tB, 0.14, '255,220,150', 0.35); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, a bright day: the date, the ground, the two sides; New Zealand's openers walk out */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tN = VR(1, NP(1, 0.3)) + 0.03, tV = VR(1, 0.55), tB = VR(1, NP(1, 0.74)) + 0.05;
    const gy = wideGround(t, { rows: 5, y0: 800, seed: 11, sky: AFT });
    wicket(540, gy + 26, 0.16);
    dateCard('31 OCTOBER 1987', 'VIDARBHA C.A. GROUND', 'NAGPUR', t, { y: 340, t0: 0.1, t1: tN, size: 112 });
    chip('WORLD CUP 1987 · GROUP A', 540, 612, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 27), h: 50, a: fade(t, tN + 0.5, 0.25) });
    const kv = pop(t, tV, 0.45); if (kv > 0) { withT(() => { rr(-470, -60, 940, 120, 26); fillPath('rgba(244,236,216,0.94)'); }, { x: 540, y: 706, s: kv }); vsChips('BHARAT', INB, 'NEW ZEALAND', NZK, 706, kv, { mid: G }); }
    if (t >= tB - 0.2) { const u = clamp((t - tB + 0.2) / 1.5); [[NZ1, 0, 0.66], [NZ2, 150, 0.64]].forEach(([sp, off, sc], i) => { const x = lerp(1180 + off, 520 + off * 0.9, ease('out', u)), walking = u < 1, p = walking ? MOVES.walk(t + i * 0.3, { yaw: -Math.PI / 2, speed: 1.1 }) : MOVES.idle(t, { seed: 3 + i }); if (!walking) p.yaw = -0.7; p.handR = 'fist';
        shadowAt(x, gy + 190, 60); drawChar(sp, p, x, gy + 190, sc, { t }); const [wx, wy] = jointPos(sp, p, x, gy + 190, sc, 'wriR'); bat(wx, wy, walking ? 0.22 : 0.12, sc * 0.92); });
      const kb = pop(t, tB + 0.1, 0.4); if (kb > 0) withT(() => chip('NEW ZEALAND KI PEHLE BATTING', 0, 0, { bg: NZK, fg: '#fff', font: AF(46), h: 78, padX: 30 }), { x: 540, y: 880, s: kb }); }
    flash(t, 0.1, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* the scoreboard after 41 overs; the captain tosses the ball to his bowler; three dots go up in the over row */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tS = VR(2, 0.2), tK = VR(2, NP(2, 0.42)) + 0.05, tD = VR(2, NP(2, 0.74)) + 0.02, gy = 1150;
    stripes(t * 14); tint('rgba(30,8,10,0.84)'); FX.glow(540, 380, 520, '255,183,3', 0.1);
    board('NEW ZEALAND · PEHLI PAARI', [['OVER', '41', { t0: 0.25 }], ['SCORE', '182/5', { t0: tS, vsize: 76 }]], t, 0.06, { y: 232, w: 780, rowH: 92 });
    overRow([1, 1, 1, 0, 0, 0], [tD + 0.2, tD + 0.45, tD + 0.7], 644, t, { a: fade(t, tK + 0.9, 0.3) });
    if (t >= tK - 0.1) { const a = fade(t, tK - 0.1, 0.25), toss = tK + 0.55, caught = t > toss + 0.5; C.save(); C.globalAlpha = a;
      const pk = MOVES.idle(t, { seed: 2 }); pk.yaw = 0.75; const thr = clamp((t - (toss - 0.25)) / 0.3); pk.armR.sw = lerp(0.3, 1.15, ease('out', thr)) - 0.5 * clamp((t - toss - 0.1) / 0.4); pk.armR.el = 0.5; pk.face.expr = 'determined';
      const pc = MOVES.idle(t, { seed: 6 }); pc.yaw = -0.75; pc.armL.sw = caught ? 0.5 : lerp(0.2, 1.0, clamp((t - toss) / 0.4)); pc.armL.el = 0.7; pc.face.expr = caught ? 'determined' : 'neutral';
      shadowAt(330, gy, 80); drawChar(KAPIL, pk, 330, gy, 0.84, { t }); shadowAt(750, gy, 76); drawChar(CHET, pc, 750, gy, 0.84, { t });
      const h0 = jointPos(KAPIL, pk, 330, gy, 0.84, 'wriR'), h1 = jointPos(CHET, pc, 750, gy, 0.84, 'wriL');
      if (t < toss) ball(h0[0] + 6, h0[1] - 6, 15, { rot: t }); else if (!caught) ballFly(t, toss, 0.5, h0, h1, { arc: 130, r: 15, e: 'linear' }); else ball(h1[0] - 4, h1[1] - 8, 15, { rot: 1 });
      chip('KAPIL DEV · KAPTAAN', 330, 742, { bg: 'rgba(16,6,6,0.94)', fg: CR, font: IF(900, 25), h: 44, padX: 16 }); chip('CHETAN SHARMA', 750, 742, { bg: INB, fg: '#fff', font: IF(900, 25), h: 44, padX: 16 }); C.restore(); }
    const kd = pop(t, VR(2, NP(2, 0.94)) + 0.02, 0.35); if (kd > 0) withT(() => chip('3 GEND · 0 RUN', 0, 0, { bg: CR, fg: G, font: AF(42), h: 66, padX: 24 }), { x: 540, y: 850, s: kd, r: -0.015 });
    flash(t, 0.06, 0.14); header(); caption(2, t - 0.1, d - 0.1); },
  /* side-on, two balls: Rutherford bowled, Smith bowled; then the two-shot before the hat-trick ball, in the bowler's own telling */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tH1 = VR(3, NP(3, 0.2)) - 0.34, tH2 = VR(3, NP(3, 0.44)) - 0.34, tC = VR(3, NP(3, 0.44)) + 0.12, tQ = VR(3, NP(3, 0.76)) + 0.04, gy = 1100;
    if (t < tC) { const second = t > tH2 - 0.78, hitT = second ? tH2 : tH1;
      daySky(...AFT); dayCrowd(650, 5, t, 14); field(gy, 850);
      shake(t, hitT, 0.3, 14, () => delivery(t, hitT, second ? NZ2 : NZ1, gy, { first: !second }));
      const k1 = pop(t, tH1 + 0.08, 0.35) * (second ? 0 : 1); plate('KEN RUTHERFORD', 'BOWLED · 26 RUN', RED, 520, k1);
      const k2 = pop(t, tH2 + 0.08, 0.35); plate('IAN SMITH', 'BOWLED · PEHLI GEND · OFF STUMP', RED, 520, k2);
      flash(t, tH1, 0.16, '255,245,220', 0.6); flash(t, tH2, 0.16, '255,245,220', 0.6); }
    else { const u = t - tC; daySky(...GOLD); dayCrowd(470, 7, t * 0.6, 23); C.fillStyle = GRASS; C.fillRect(0, 760, 1080, 1160); C.fillStyle = GRASS2; C.fillRect(0, 880, 1080, 140); tint('rgba(40,12,8,0.18)');
      const sk = 1.42, gk = groundForHead(KAPIL, 850, sk), pk = MOVES.talk(t, { yaw: 0.7, seed: 4, intensity: 0.7 }); pk.face.expr = 'determined'; if (t > tQ) pk.face.mouth = ['AI', 'E', 'O', 'etc', 'rest'][(t * 9 | 0) % 5]; drawChar(KAPIL, pk, 270, gk, sk, { t });
      const sc = 1.36, gc = groundForHead(CHET, 880, sc), pc = MOVES.listen(t, { yaw: -0.7 }); pc.face.expr = 'determined'; pc.armR.sw = 0.5; pc.armR.el = 1.1; pc.handR = 'fist'; drawChar(CHET, pc, 810, gc, sc, { t }); { const [wx, wy] = jointPos(CHET, pc, 810, gc, sc, 'wriR'); ball(wx - 6, wy - 16, 24, { rot: t * 2 }); }
      chip('CHETAN KE MUTABIQ, KAPIL NE KAHA…', 540, 432, { bg: 'rgba(16,6,6,0.94)', fg: TAN, font: IF(900, 27), h: 50, padX: 22, a: fade(u, 0.1, 0.25) });
      bubble('', 590, 590, pop(t, tQ, 0.4), { size: 82, tailX: -250, tailY: 205, fg: INB2, lines: ['“BAS SEEDHI', 'GEND DAALO”'] });
      const kh = pop(t, tC + 0.5, 0.4); if (kh > 0) withT(() => chip('AB HAT-TRICK BALL', 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 74, padX: 26 }), { x: 790, y: 1050 + 4 * Math.sin(t * 8), s: kh, r: -0.02 });
      flash(t, tC, 0.14); }
    overRow([1, 1, 1, 2, 2, 0], [-9, -9, -9, tH1 + 0.05, tH2 + 0.05], 318, t);
    header(); caption(3, t - 0.1, d - 0.1); },
  /* from behind the bowler's arm: the last ball of the over, the leg stump; the over row fills; the score before and after; a first for India too */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tH = VR(4, NP(4, 0.22)) + 0.1, tS = VR(4, NP(4, 0.3)) + 0.06, t8 = VR(4, 0.52), tI = VR(4, NP(4, 0.72)) + 0.05, u = t - tH, gy = 1092;
    maroon(t, { lines: u > 0 ? 0.05 : 0, cy: 800 }); C.fillStyle = grad(0, 700, 0, 1920, [[0, 'rgba(47,125,70,0)'], [0.3, 'rgba(47,125,70,0.55)'], [1, 'rgba(47,125,70,0.75)']]); C.fillRect(0, 700, 1080, 1220);
    poly([[470, 760], [610, 760], [760, 1920], [320, 1920]]); fillPath('rgba(217,192,138,0.85)'); FX.glow(540, 900, 520, '255,220,150', 0.16 + 0.18 * clamp(u * 4));
    shake(t, tH, 0.4, 20, () => wicket(540, gy, 1.2, u, 2));
    if (u < 0) { const k = clamp((t - (tH - 0.7)) / 0.7); if (k > 0) { const e = ease('in', k), bx = lerp(470, 580, e), by = lerp(1760, 1010, e) - Math.sin(k * Math.PI) * 70, r = lerp(120, 22, e); for (let j = 3; j >= 1; j--) { const kk = Math.max(0, k - j * 0.05), ee = ease('in', kk); C.globalAlpha = 0.12; ball(lerp(470, 580, ee), lerp(1760, 1010, ee) - Math.sin(kk * Math.PI) * 70, lerp(120, 22, ee)); } C.globalAlpha = 1; ball(bx, by, r, { rot: t * 16 }); }
      chip('AAKHRI GEND · HAT-TRICK BALL', 540, 452, { bg: CR, fg: G, font: AF(50), h: 80, padX: 30, a: fade(t, 0.06, 0.15) }); }
    else { FX.sparks(t, { x: 588, y: 900, t0: tH, n: 44 }); FX.shockwave(t, { x: 588, y: 900, t0: tH, col: '255,220,150' });
      shake(t, tH, 0.4, 18, () => slam('HAT-TRICK!', 540, 506, t, tH, 164, AMB));
      plate('EWEN CHATFIELD', 'BOWLED · PEHLI GEND', RED, 668, pop(t, tH + 0.3, 0.35) * (1 - fade(t, tI - 0.2, 0.2)));
      const kl = pop(t, tH + 0.4, 0.3); if (kl > 0) withT(() => chip('LEG STUMP', 0, 0, { bg: RED, fg: '#fff', font: IF(900, 28), h: 50, padX: 18 }), { x: 800, y: 800, s: kl, r: 0.05 }); }
    const tile = (k, x, str, hot) => card(k, x, 985, 320, 170, () => { text('NEW ZEALAND', 0, -52, { font: IF(900, 22), fill: hot ? G : TAN, ls: 4 }); text(str, 0, 22, { font: AF(96), fill: hot ? G : CR }); }, { bg: hot ? AMB : PANEL, stroke: hot ? '#fff' : LINE, lw: 6 });
    tile(pop(t, tS, 0.4), 236, '182/5', false); if (t >= t8) shake(t, t8, 0.3, 10, () => tile(pop(t, t8, 0.4), 844, '182/8', true));
    const ki = pop(t, tI, 0.4); if (ki > 0) shake(t, tI, 0.3, 10, () => withT(() => chip('ODI MEIN KISI BHARATIYA KI PEHLI HAT-TRICK', 0, 0, { bg: INB, fg: '#fff', font: AF(44), h: 80, padX: 26 }), { x: 540, y: 668, s: ki, r: -0.01 }));
    chip('ODI ITIHAAS KI TEESRI HAT-TRICK', 540, 1142, { bg: 'rgba(16,6,6,0.94)', fg: TAN, font: IF(900, 25), h: 46, padX: 18, a: fade(t, tI + 0.6, 0.3) });
    overRow([1, 1, 1, 2, 2, 2], [-9, -9, -9, -9, -9, tH + 0.05], 318, t);
    flash(t, tH, 0.3, '255,245,220', 0.85); flash(t, tI, 0.14, '190,220,255', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* the other half of the day: the group, the target, the overs limit */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tG = VR(5, NP(5, 0.17)) + 0.05, tT = VR(5, 0.56), tO = VR(5, NP(5, 0.72)) + 0.05;
    stripes(t * 16, true); tint('rgba(26,8,10,0.86)'); FX.glow(540, 520, 560, '57,160,255', 0.1);
    const k0 = pop(t, 0.06, 0.4) * (1 - fade(t, tG - 0.15, 0.15)); if (k0 > 0) withT(() => text('KAHANI BAAQI THI…', 0, 0, { font: AF(96), fill: CR, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }), { x: 540, y: 520, s: k0 });
    const kg = pop(t, tG, 0.45); card(kg, 540, 468, 900, 380, () => { rr(-436, -176, 872, 66, 14); fillPath('#3a1418'); text('GROUP A · TOP PAR KAUN?', 0, -142, { font: IF(900, 30), fill: AMB, ls: 4 });
      const up = ease('inOut', clamp((t - tG - 0.5) / 0.9)), bob = 6 * Math.sin(t * 6);
      rr(-390, -70, 360, 96, 20); fillPath('#c9a227', '#fff', 5); text('AUSTRALIA', -210, -20, { font: AF(56), fill: G });
      const by = lerp(76, 20, up); rr(30, by, 360, 96, 20); fillPath(INB, '#fff', 5); text('BHARAT', 210, by + 50, { font: AF(56), fill: '#fff' });
      poly([[210, -96 + bob], [164, -50 + bob], [192, -50 + bob], [192, -12 + bob], [228, -12 + bob], [228, -50 + bob], [256, -50 + bob]]); fillPath(AMB);
      text('AUSTRALIA SE UPAR AANA THA', -210, 120, { font: IF(900, 24), fill: TAN, ls: 1 }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    const kt = pop(t, tT, 0.4); card(kt, 300, 778, 420, 200, () => { text('TARGET', 0, -66, { font: IF(900, 28), fill: TAN, ls: 6 }); text(count(222, (t - tT) / 0.5), 0, 30, { font: AF(108), fill: AMB }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    const ko = pop(t, tO, 0.4); if (ko > 0) shake(t, tO, 0.3, 12, () => card(ko, 770, 778, 440, 200, () => { text('ITNE OVER MEIN', 0, -66, { font: IF(900, 28), fill: '#fff', ls: 4 }); text('42.2', 0, 30, { font: AF(108), fill: '#fff' }); }, { bg: RED, stroke: CR, lw: 6 }));
    overMeter(0, 1004, { a: fade(t, tO + 0.25, 0.3) });
    flash(t, tG, 0.14); flash(t, tO, 0.14, '255,220,150', 0.3); header(); caption(5, t - 0.1, d - 0.1); },
  /* the chase: the meter stops ten overs short of the red line; the two innings; the only hundred */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tE = VR(6, 0.24), tK = VR(6, NP(6, 0.36)) + 0.05, tGv = VR(6, NP(6, 0.56)) + 0.05, tI = VR(6, 0.76), gy = 1090, done = OV(32, 1);
    daySky(...GOLD); dayCrowd(690, 4, t, 31); field(gy, 850); tint('rgba(60,20,10,0.16)');
    const val = lerp(0, done, ease('out', clamp((t - 0.15) / Math.max(0.5, tE - 0.15)))); overMeter(val, 372, { limLab: 'LIMIT 42.2' });
    const ke = pop(t, tE, 0.4); if (ke > 0) shake(t, tE, 0.3, 12, () => withT(() => chip('32.1 OVER MEIN JEET!', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 96, padX: 32 }), { x: 430, y: 276, s: ke, r: -0.012 }));
    { const x = 250, sc = 0.9, cyc = ((t - 0.3) % 1.5 + 1.5) % 1.5, sw = clamp((cyc - 0.5) / 0.22), p = battingPose(t, ease('out', sw), 0, 1.25); p.face.expr = 'determined';
      shadowAt(x, gy); drawChar(OPEN, p, x, gy, sc, { t }); const [wx, wy] = jointPos(OPEN, p, x, gy, sc, 'wriL'); withT(() => bat(0, 0, 0, sc), { x: wx, y: wy, r: lerp(-2.5, -0.9, ease('out', sw)) });
      if (cyc > 0.62) { const k = (cyc - 0.62) / 0.88; ball(lerp(x + 90, 1130, k), lerp(gy - 250, 760, k) - Math.sin(k * Math.PI) * 120, lerp(16, 9, k), { rot: t * 14 }); } }
    statCard(pop(t, tK, 0.4), 290, 578, 480, 'K. SRIKKANTH', '75', '58 GEND');
    statCard(pop(t, tGv, 0.4), 790, 578, 480, 'SUNIL GAVASKAR', '103*', '88 GEND', { hot: true });
    chip('10 CHAUKE · 3 CHHAKKE', 790, 700, { bg: CR, fg: G, font: IF(900, 26), h: 46, padX: 18, a: fade(t, tGv + 0.5, 0.25) });
    const ki = pop(t, tI, 0.4); if (ki > 0) shake(t, tI, 0.3, 10, () => withT(() => { rr(-290, -92, 580, 184, 24); fillPath(CR, INB2, 7); text('ODI CAREER KA', 0, -36, { font: AF(56), fill: G }); text('IKLAUTA SHATAK', 0, 36, { font: AF(70), fill: INB2 }); }, { x: 730, y: 868, s: ki, r: -0.012 }));
    chip('BHARAT 9 WICKET SE JEETA · 224/1', 730, 1014, { bg: 'rgba(16,6,6,0.94)', fg: AMB, font: IF(900, 27), h: 52, padX: 20, a: fade(t, tI + 0.7, 0.3) });
    flash(t, tE, 0.16, '255,220,150', 0.35); flash(t, tI, 0.14, '190,220,255', 0.3); header(); caption(6, t - 0.1, d - 0.1); },
  /* two front pages, one award between them; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tM = VR(7, NP(7, 0.05)) + 0.03, tQ = Math.min(VR(7, NP(7, 0.2)) + 0.05, tEnd - 1.3);
    stripes(t * 18); tint('rgba(26,8,10,0.84)'); FX.glow(540, 760, 620, '255,183,3', 0.14 * fade(t, tM, 0.3));
    C.save(); C.translate(292, 470); C.scale(0.6, 0.6); C.translate(-292, -470); paper(t, 0.06, { x: 292, y: 470, mast: 'KAHANI TIMES', date: 'NAGPUR · 31 OCTOBER 1987', head: ['WORLD CUP KI', 'PEHLI', 'HAT-TRICK'], sub: 'CHETAN SHARMA 10-2-51-3', hsize: 116, rot: -0.04, w: 800, from: -1 }); C.restore();
    C.save(); C.translate(790, 470); C.scale(0.6, 0.6); C.translate(-790, -470); paper(t, 0.34, { x: 790, y: 470, mast: 'KAHANI TIMES', date: 'NAGPUR · 31 OCTOBER 1987', head: ['GAVASKAR', '103*', '88 GEND MEIN'], sub: 'ODI KA IKLAUTA SHATAK', hsize: 116, rot: 0.04, w: 800, from: 1 }); C.restore();
    const km = pop(t, tM, 0.45); if (km > 0) shake(t, tM, 0.3, 10, () => withT(() => { rr(-330, -88, 660, 176, 26); fillPath(PANEL, AMB, 7); trophy(-244, 28, 0.56); text('MAN OF THE MATCH', 50, -34, { font: AF(60), fill: AMB }); text('DONO · GAVASKAR + CHETAN', 50, 38, { font: IF(900, 29), fill: CR, ls: 2 }); }, { x: 540, y: 838, s: km }));
    const kk = pop(t, tQ, 0.4); if (kk > 0) shake(t, tQ, 0.3, 12, () => withT(() => chip('SABSE YAADGAAR HAT-TRICK?', 0, 0, { bg: AMB, fg: G, font: AF(64), h: 104, padX: 32 }), { x: 540, y: 1014, s: kk, r: -0.015 })); flash(t, tM, 0.16, '255,220,150', 0.35); },
    { q: 'SABSE YAADGAAR HAT-TRICK?', next: 'DESERT STORM' }),
};
window.drawCover = () => { C.fillStyle = rgrad(540, 1150, 80, 1500, [[0, '#7a1c28'], [0.55, MAR], [1, MAR2]]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(0.4, { cx: 540, cy: 1250, n: 46, a: 0.06, inner: 480 }); FX.glow(540, 1260, 760, '255,183,3', 0.26);
  text('3 GEND', 540, 318, { font: AF(260), fill: '#fff', shadow: ['rgba(0,0,0,0.55)', 26, 0, 12] }); text('3 WICKET', 540, 556, { font: AF(232), fill: AMB, shadow: ['rgba(0,0,0,0.55)', 26, 0, 12] });
  rr(60, 706, 960, 150, 26); fillPath(RED); text('TEENO BOWLED!', 540, 786, { font: AF(116), fill: '#fff' });
  chip('WORLD CUP KI PEHLI HAT-TRICK', 540, 928, { bg: CR, fg: G, font: IF(900, 44), h: 84 });
  [[290, -1, 0.14], [540, 0, 0.1], [790, 2, 0.12]].forEach(([x, h, u]) => wicket(x, 1200, 0.5, u, h));
  { const p = roar(0.42), sc = 1.0; shadowAt(540, 1650, 100); drawChar(CHET, p, 540, 1650, sc, { t: 0.42 }); }
  withT(() => { rr(-165, -84, 330, 168, 22); fillPath('rgba(16,6,6,0.94)', AMB, 6); text('NAGPUR', 0, -30, { font: AF(64), fill: '#fff' }); text('31 OCT 1987', 0, 40, { font: IF(900, 32), fill: AMB, ls: 2 }); }, { x: 208, y: 1470, r: -0.03 });
  withT(() => { rr(-165, -84, 330, 168, 22); fillPath(AMB, '#fff', 6); text('CHETAN', 0, -34, { font: AF(64), fill: G }); text('SHARMA · 21', 0, 38, { font: IF(900, 32), fill: G, ls: 2 }); }, { x: 872, y: 1470, r: 0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
