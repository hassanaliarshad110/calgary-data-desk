/* CRICKET KAHANI — Origin Story: Paani ki tanki, golf ball aur stump (young Don Bradman, Bowral, New South Wales). Vertical 1080x1920.
   The thread through the scenes is a back yard: a corrugated-iron water tank on a round brick stand, a boy, a stump and a golf ball.
   The yard is seen close up, wide, side-on, from above and at dusk; then a school scoreboard, a front page and a strip of old film.
   Only what the sources give is shown (claims.md). Nothing says the game caused the 99.94: the yard comes first, the record after,
   and the only link drawn is Bradman's own "probably". Figures are stylised: no likenesses, no badges, no logos.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const BRICK = '#a8563c', BRICK2 = '#7f3d2b', BRICK3 = '#c06a4c', IRON = '#b9c3c8', IRON2 = '#8b979d', IRON3 = '#5f6b72', BOARD = '#efe6cf', BOARD2 = '#d8ccae', ROOF = '#8a3f35', ROOF2 = '#6d2f28', PAVE = '#bfa98b', PAVE2 = '#a8927a', DOORC = '#4f7461', PALE = '#9a7a55', PALE2 = '#7d6042', STUMPC = '#ead9ae', STUMPE = '#8a6a3a', PANEL = 'rgba(12,20,16,0.94)', LINE = '#3d5247';
/* stylised figures: a boy in a plain shirt and shorts; for the film, a batter in plain whites and a dark green cap */
const BOY = person({ name: 'Boy', height: 300, age: 'kid', build: 'slim', skin: '#e6bd9c', hair: { style: 'short', color: '#3a2a1c' }, top: { type: 'shirt', color: '#f1e9d6', sleeve: 'short' }, bottom: { type: 'shorts', color: '#5b5147' }, shoes: '#4a3524', blush: 0.1 });
const MAN = kitOf(WHITE, '#1d4a36', { name: 'Batter', height: 410, build: 'slim', skin: '#e6bd9c', hair: { style: 'short', color: '#3a2a1c' }, pants: WHITE });

/* ---------- this episode's own drawing ---------- */
/* the stump he used as a bat: held like the kit's bat (grip at the hand, the rest hanging at angle ang) */
function stumpP(x, y, ang, s = 1, up = false) { withT(() => { const y0 = up ? -150 : -30, y1 = up ? 30 : 150, tip = up ? 48 : 168;   /* up: gripped near the foot, the top (with its bail groove) above the hand */
  C.beginPath(); C.moveTo(-8, y1 - 2); C.lineTo(0, tip); C.lineTo(8, y1 - 2); C.closePath(); fillPath('#8b7a5a', '#5c4a2e', 3);
  rr(-8, y0, 16, y1 - y0, 4); fillPath(grad(-8, 0, 8, 0, [[0, '#d9c493'], [0.45, '#f3e6c0'], [1, '#cdb682']]), STUMPE, 3);
  C.fillStyle = STUMPE; const g = up ? y0 : y1 - 6; C.fillRect(-8, up ? y0 + 12 : y0 + 10, 16, 3); C.fillRect(-8, up ? y0 + 20 : y0 + 18, 16, 3); if (up) { C.fillStyle = '#5c4a2e'; C.beginPath(); C.arc(0, y0, 4.5, 0, Math.PI); C.fill(); } }, { x, y, r: ang, s }); }
function gball(x, y, r, a = 1) { if (a <= 0) return; C.save(); C.globalAlpha = a; circle(x, y, r); fillPath(grad(x - r, y - r, x + r, y + r, [[0, '#ffffff'], [1, '#d5dadd']]), '#7d878d', Math.max(1.5, r * 0.07));
  C.fillStyle = 'rgba(110,124,132,0.45)'; for (let i = 0; i < 9; i++) { const an = i * 2.4 + 0.5, d = r * (0.2 + 0.5 * hash(i * 3.1 + 1)); circle(x + Math.cos(an) * d, y + Math.sin(an) * d, Math.max(0.8, r * 0.085)); C.fill(); } C.restore(); }
/* corrugated-iron tank on a round brick stand, side view; (x, gy) = middle of the stand's foot. At s = 1 the stand is 280 wide and 190 high */
function tank(x, gy, s = 1) { withT(() => { const sw = 280, sh = 190, tw = 250, th = 330, ty = -sh - 14 - th;
  C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(0, 4, sw * 0.62, 16, 0, 0, TAU); C.fill();
  rr(-sw / 2, -sh, sw, sh, 6); fillPath(grad(-sw / 2, 0, sw / 2, 0, [[0, BRICK2], [0.3, BRICK], [0.58, BRICK3], [1, BRICK2]]));
  C.save(); rr(-sw / 2, -sh, sw, sh, 6); C.clip(); C.strokeStyle = 'rgba(236,220,196,0.5)'; C.lineWidth = 3;
  for (let r = 0; r <= 7; r++) { const y = -sh + r * 27; C.beginPath(); C.moveTo(-sw / 2, y); C.lineTo(sw / 2, y); C.stroke();
    for (let c = -5; c <= 5; c++) { const u = (c + (r % 2) * 0.5) / 5.2; if (Math.abs(u) >= 1) continue; const xx = Math.sin(u * Math.PI / 2) * sw / 2; C.beginPath(); C.moveTo(xx, y); C.lineTo(xx, y + 27); C.stroke(); } }
  C.restore(); rr(-sw / 2 - 8, -sh - 14, sw + 16, 16, 5); fillPath('#8d887d');
  rr(-tw / 2, ty, tw, th, 10); fillPath(grad(-tw / 2, 0, tw / 2, 0, [[0, IRON3], [0.28, IRON], [0.52, '#e3eaed'], [1, IRON2]]), '#515c63', 3);
  C.save(); rr(-tw / 2, ty, tw, th, 10); C.clip(); C.strokeStyle = 'rgba(50,62,70,0.32)'; C.lineWidth = 4; for (let y = ty + 14; y < -sh - 14; y += 20) { C.beginPath(); C.moveTo(-tw / 2, y); C.lineTo(tw / 2, y); C.stroke(); } C.restore();
  poly([[-tw / 2 - 6, ty], [0, ty - 44], [tw / 2 + 6, ty]]); fillPath(IRON2, '#515c63', 3);
  rr(tw / 2 - 4, -sh - 62, 32, 12, 4); fillPath('#7b6a3a'); rr(tw / 2 + 20, -sh - 62, 10, 26, 3); fillPath('#7b6a3a'); }, { x, y: gy, s }); }
function hills(y, t, a = 1) { C.save(); C.globalAlpha = a; C.beginPath(); C.moveTo(0, y); for (let x = 0; x <= 1080; x += 60) C.lineTo(x, y - 70 - 46 * Math.sin(x * 0.006 + 1) - 26 * Math.sin(x * 0.017)); C.lineTo(1080, y + 200); C.lineTo(0, y + 200); C.closePath(); fillPath('#6f9a86');
  C.beginPath(); C.moveTo(0, y + 40); for (let x = 0; x <= 1080; x += 60) C.lineTo(x, y - 6 - 34 * Math.sin(x * 0.008 + 3) - 14 * Math.sin(x * 0.021)); C.lineTo(1080, y + 200); C.lineTo(0, y + 200); C.closePath(); fillPath('#55806a'); C.restore(); }
function fence(y0, y1, x0 = 0, x1 = 1080) { for (let x = x0; x < x1; x += 46) { rr(x + 3, y0 + (hash(x * 0.37) * 10 | 0), 40, y1 - y0, 4); fillPath(hash(x * 0.11) > 0.5 ? PALE : PALE2); } C.fillStyle = '#5e4630'; C.fillRect(x0, y0 + 46, x1 - x0, 12); C.fillRect(x0, y1 - 60, x1 - x0, 12); }
function paving(gy, bot = 1920) { C.fillStyle = PAVE; C.fillRect(0, gy, 1080, bot - gy); C.strokeStyle = PAVE2; C.lineWidth = 3; C.beginPath(); for (let r = 0; r < 12; r++) { const y = gy + 8 + r * r * 3.2 + r * 30; if (y > bot) break; C.moveTo(0, y); C.lineTo(1080, y); } C.stroke(); }
function weatherboard(x, y, w, h) { C.fillStyle = BOARD; C.fillRect(x, y, w, h); C.strokeStyle = BOARD2; C.lineWidth = 4; C.beginPath(); for (let yy = y + 26; yy < y + h; yy += 30) { C.moveTo(x, yy); C.lineTo(x + w, yy); } C.stroke(); }
function door(x, gy, w = 170, h = 390, glow = 0) { rr(x - 12, gy - h - 12, w + 24, h + 12, 4); fillPath('#d9cfb6'); rr(x, gy - h, w, h, 3); fillPath(DOORC, '#35503f', 4);
  for (const [px, py, pw, ph] of [[0.12, 0.06, 0.76, 0.36], [0.12, 0.5, 0.76, 0.42]]) { rr(x + w * px, gy - h + h * py, w * pw, h * ph, 4); fillPath(null, '#35503f', 4); } circle(x + w * 0.14, gy - h * 0.47, 9); fillPath('#d7b46a');
  if (glow > 0) { C.save(); C.globalAlpha = glow; C.setLineDash([18, 12]); C.lineDashOffset = -glow * 40; rr(x - 22, gy - h - 22, w + 44, h + 26, 10); fillPath(null, AMB, 8); C.restore(); C.setLineDash([]); } }
/* side-on back yard: sky, hills, paling fence, the wall of the house with its back door on the right, paving in front. k 0..1 = afternoon to dusk */
function yard(t, { gy = 1060, k = 0, hx = 800, doorGlow = 0 } = {}) { const mix = (a, b) => { const A = hexToRgb(a), B = hexToRgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
  C.fillStyle = grad(0, 0, 0, gy, [[0, mix('#8fcdee', '#3b3f72')], [1, mix('#f8e9bf', '#f2a35e')]]); C.fillRect(0, 0, 1080, gy);
  hills(gy - 300, t); fence(gy - 250, gy, 0, hx); paving(gy);
  weatherboard(hx, gy - 560, 1080 - hx, 560); C.fillStyle = ROOF; C.fillRect(hx - 26, gy - 606, 1080 - hx + 26, 50); C.fillStyle = ROOF2; for (let x = hx - 26; x < 1080; x += 24) C.fillRect(x, gy - 606, 6, 50);
  door(hx + 70, gy, 170, 390, doorGlow); if (k > 0) tint(`rgba(60,30,70,${0.22 * k})`); }
function rgbArr(h) { return hexToRgb(h); }
function slamIn(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.3 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.55)' }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function shadowAt(x, gy, w = 70) { C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.13, 0, 0, TAU); C.fill(); }
function clockAt(x, y, r, t, sp = 2.2) { circle(x, y, r); fillPath(CR, G, 5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; C.beginPath(); C.moveTo(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8)); C.lineTo(x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3)); C.strokeStyle = G; C.lineWidth = 3; C.stroke(); }
  const h = t * sp, m = t * sp * 12; C.lineCap = 'round'; C.strokeStyle = G; C.lineWidth = 6; C.beginPath(); C.moveTo(x, y); C.lineTo(x + Math.sin(h) * r * 0.48, y - Math.cos(h) * r * 0.48); C.stroke(); C.strokeStyle = RED; C.lineWidth = 4; C.beginPath(); C.moveTo(x, y); C.lineTo(x + Math.sin(m) * r * 0.74, y - Math.cos(m) * r * 0.74); C.stroke(); circle(x, y, 5); fillPath(G); }
function leader(x0, y0, x1, y1, a = 1, col = AMB) { if (a <= 0) return; C.save(); C.globalAlpha = a; C.strokeStyle = col; C.lineWidth = 5; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0, y0); C.lineTo(x1, y1); C.stroke(); circle(x1, y1, 9); fillPath(col); C.restore(); }
/* the one-man game as a loop: the ball goes hand -> stand -> stump -> stand -> ..., leaving the stand at a different height each time.
   Returns { p: ball position or null, sw: swing 0..1, hit: seconds since the last hit off the stump, bounce: seconds since the last touch on the stand } */
const SH = [-118, -58, -150, -92, -134, -70], BH = [-150, -214, -96, -182, -128, -200];
function rally(t, t1, { hand, sx, bx, gy, n = 30 }) { if (t < t1) return { p: null, sw: 0, hit: -1, bounce: -1, thrown: false };
  const OUT = 0.3, BACK = 0.42, CYC = OUT + BACK; let u = t - t1, p, hit = -1, bounce = -1, sw = 0;
  const first = 0.36; if (u < first) { const k = u / first, S = [sx, gy + SH[0]]; p = [lerp(hand[0], S[0], k), lerp(hand[1], S[1], k) - Math.sin(k * Math.PI) * 40]; return { p, sw: 0, hit, bounce, thrown: true }; }
  u -= first; const c = Math.min(n, Math.floor(u / CYC)), v = u - c * CYC, S0 = [sx, gy + SH[c % 6]], B = [bx, gy + BH[c % 6]], S1 = [sx, gy + SH[(c + 1) % 6]];
  if (v < BACK) { const k = v / BACK; p = [lerp(S0[0], B[0], k), lerp(S0[1], B[1], k) - Math.sin(k * Math.PI) * 22]; bounce = v; sw = clamp((v - (BACK - 0.16)) / 0.16); if (c > 0) hit = v + OUT; }
  else { const k = (v - BACK) / OUT; p = [lerp(B[0], S1[0], k), lerp(B[1], S1[1], k) - Math.sin(k * Math.PI) * 14]; hit = v - BACK; sw = 1 - clamp((v - BACK - 0.1) / 0.2); }
  return { p, sw, hit, bounce, thrown: true, c, S0, B }; }
function trailBall(p, r, t) { if (!p) return; gball(p[0], p[1], r); }
/* the boy (or the man in the film) at the crease of his own game: facing left towards the stand, stump in hand */
function player(spec, t, x, gy, sc, sw, { throwK = -1, expr = 'determined' } = {}) { const p = battingPose(t, ease('out', sw) * 0.55, 0, -1.25); p.face.expr = expr;
  if (throwK >= 0 && throwK < 1) { p.armL.sw = lerp(0.2, 1.25, ease('out', throwK)); p.armL.el = 0.15; p.armL.ab = 0.3; p.handL = 'open'; }
  shadowAt(x, gy, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); const [wx, wy] = jointPos(spec, p, x, gy, sc, 'wriR'); stumpP(wx, wy, lerp(2.55, 1.2, ease('out', sw)), sc * 0.9); return [wx, wy]; }
function brickRing(x, y, r) { circle(x, y, r); fillPath(BRICK, BRICK2, 5); C.strokeStyle = 'rgba(236,220,196,0.55)'; C.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = i * TAU / 18; C.beginPath(); C.moveTo(x + Math.cos(a) * (r - 30), y + Math.sin(a) * (r - 30)); C.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); C.stroke(); }
  circle(x, y, r - 30); fillPath(grad(x - r, y - r, x + r, y + r, [[0, '#e3eaed'], [1, IRON2]]), '#515c63', 4); C.strokeStyle = 'rgba(50,62,70,0.3)'; C.lineWidth = 3; for (const q of [0.35, 0.6, 0.82]) { circle(x, y, (r - 30) * q); C.stroke(); } }

/* the kit's lastShot, with the end card lifted 48 px so FOLLOW / SUBSCRIBE sit clear of this episode's three-line closing caption */
function lastShotUp(t, draw, card) { const S = TL.shot('s7'), cutK = S.cut ?? 0.66, tEnd = S.vo_at + S.vo * cutK; const [ra, rb] = splitAt(CAP_R[7], 'Agli kahani'), [ea, eb] = splitAt(CAP_E[7], 'Next:');
  if (t < tEnd) { draw(t, S, tEnd); header(); captionText(ra, ea, t - 0.1, tEnd - 0.1); } else { stripes(t * 20 - 48); C.save(); C.translate(0, -48); endCard(t, t - tEnd, card); C.restore(); captionText(rb, eb, t - tEnd, S.vo_at + S.vo + 0.6 - tEnd); } }

const DRAW_FN = {
  /* hook, character close-up: a boy, and in his hand not a bat but a stump; the ball is a golf ball; the boy has a name */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = 0.28, tS = VR(0, NP(0, 0.286)) + 0.02, tG = VR(0, NP(0, 0.513)) + 0.04, tK = VR(0, 0.56), tD = VR(0, NP(0, 0.865)) + 0.03;
    C.fillStyle = rgrad(540, 760, 80, 1200, [[0, '#3f5a3c'], [0.5, '#173727'], [1, '#07160f']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 760, n: 40, a: 0.05, inner: 520 }); FX.glow(520, 760, 620, '255,220,150', 0.2);
    chip('IS BACHCHE KE HAATH MEIN…', 540, 268, { bg: CR, fg: G, font: AF(54), h: 92, padX: 36, a: fade(t, 0.03, 0.12) });
    const sc = 2.5, bx = 360, gy = groundForHead(BOY, 800, sc), p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.35; p.face.expr = t > tS ? 'happy' : 'determined'; p.armR.sw = 1.0; p.armR.ab = 0.75; p.armR.el = 0.55; p.handR = 'fist';
    const kb = pop(t, 0.06, 0.4); if (kb > 0) { C.save(); C.globalAlpha = clamp(kb); drawChar(BOY, p, bx, gy, sc, { t }); const [wx, wy] = jointPos(BOY, p, bx, gy, sc, 'wriR'); stumpP(wx, wy, 0.2 + 0.03 * Math.sin(t * 2), 2.5, true);
      if (t >= tS) { FX.glow(wx + 40, wy - 190, 210, '255,183,3', 0.35 + 0.1 * Math.sin(t * 7)); } C.restore(); }
    if (t < tS + 0.1) shake(t, tB, 0.28, 14, () => slamIn('BALLA NAHIN…', 540, 400, t, tB, 124, '#fff'));
    else { text('BALLA NAHIN…', 540, 370, { font: AF(74), fill: '#fff', a: 0.9, shadow: 'rgba(0,0,0,0.5)' }); shake(t, tS, 0.3, 16, () => slamIn('STUMP!', 540, 520, t, tS, 180, AMB)); }
    const kg = pop(t, tG, 0.4); if (kg > 0) { withT(() => gball(0, 0, 92), { x: 858, y: 838, s: kg, r: t * 0.6 }); chip('AUR GEND?', 858, 706, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 30), h: 54, a: fade(t, tG, 0.15) }); }
    const kk = pop(t, tK, 0.4); if (kk > 0) withT(() => chip('GOLF KI!', 0, 0, { bg: RED, fg: '#fff', font: AF(64), h: 100, padX: 34 }), { x: 858, y: 980, s: kk, r: -0.03 });
    if (t >= tD) shake(t, tD, 0.3, 14, () => stamp('DON BRADMAN', 540, 1120, t, tD, { col: G, size: 104, r: -0.03, bg: CR }));
    flash(t, tB, 0.16); flash(t, tS, 0.18, '255,220,150', 0.4); flash(t, tD, 0.18, '255,255,240', 0.45); caption(0, t - 0.5, d - 0.5); },
  /* wide: the back of a weatherboard house in a country town, 1911; behind it, a water tank on a round brick stand */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tP = VR(1, NP(1, 0.149)) + 0.05, tT = VR(1, NP(1, 0.504)) + 0.05, tE = VR(1, 0.66), tK = VR(1, 0.86), gy = 1120;
    C.fillStyle = grad(0, 0, 0, gy, [[0, '#8fcdee'], [1, '#f8e9bf']]); C.fillRect(0, 0, 1080, gy); FX.glow(960, 470, 240, '255,236,170', 0.5); circle(960, 470, 46); fillPath('#fff4c8');
    hills(gy - 330, t); fence(gy - 210, gy, 0, 1080);
    /* the house, seen from the yard */
    poly([[400, 800], [720, 640], [1040, 800]]); fillPath(ROOF, ROOF2, 5); C.strokeStyle = ROOF2; C.lineWidth = 4; for (let i = 1; i < 12; i++) { const u = i / 12; C.beginPath(); C.moveTo(lerp(400, 1040, u), 800); C.lineTo(720, 640); C.stroke(); }
    rr(880, 640, 56, 110, 4); fillPath(BRICK, BRICK2, 4); weatherboard(430, 800, 580, gy - 800); door(670, gy, 120, 260); rr(480, 880, 130, 120, 4); fillPath('#9fc4d6', '#d9cfb6', 10); C.fillStyle = '#d9cfb6'; C.fillRect(541, 880, 8, 120); rr(850, 880, 130, 120, 4); fillPath('#9fc4d6', '#d9cfb6', 10); C.fillStyle = '#d9cfb6'; C.fillRect(911, 880, 8, 120);
    paving(gy);
    /* gutter and downpipe to the tank */
    C.strokeStyle = IRON3; C.lineWidth = 9; C.lineCap = 'round'; C.beginPath(); C.moveTo(410, 806); C.lineTo(300, 806); C.lineTo(262, 760); C.stroke();
    const kt = fade(t, tT - 0.15, 0.3); if (kt > 0) FX.glow(232, 950, 300, '255,183,3', 0.28 * kt * (0.8 + 0.2 * Math.sin(t * 6))); tank(232, gy, 0.66);
    dateCard('1911', 'BOWRAL, NEW SOUTH WALES', 'SHEPHERD STREET · AUSTRALIA', t, { y: 345, t0: 0.1, t1: tP, size: 150, w: 420 });
    const k1 = pop(t, tT + 0.25, 0.4); if (k1 > 0) { leader(250, 690, 240, 760, clamp(k1)); withT(() => chip('PAANI KI TANKI', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 26 }), { x: 250, y: 660, s: k1 }); }
    const k2 = pop(t, tE, 0.4); if (k2 > 0) { leader(470, 1060, 330, 1060, clamp(k2), CR); withT(() => chip('EENTON KA GOL STAND', 0, 0, { bg: 'rgba(5,24,17,0.94)', fg: CR, font: AF(40), h: 70, padX: 24 }), { x: 660, y: 1060, s: k2 }); }
    chip('GHAR KE PEECHHE', 800, 720, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(900, 26), h: 48, a: fade(t, tP + 0.9, 0.25) * (1 - fade(t, tE - 0.1, 0.2)) });
    flash(t, 0.1, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* side-on: the one-man game. He throws the golf ball at the stand, plays what comes back with the stump; the door behind him is the wicket */
  s2: t => { const S = TL.shot('s2'), d = S.dur, t1 = VR(2, 0.37), tL = VR(2, 0.62), tW = VR(2, NP(2, 0.772)) + 0.05, gy = 1060, tx = 210, bx = 640, sc = 1.12;
    yard(t, { gy, doorGlow: fade(t, tW, 0.25) * (0.75 + 0.25 * Math.sin(t * 8)) }); tank(tx, gy, 1);
    const sx = tx + 150, hand = [bx - 84, gy - 196], R = rally(t, t1, { hand, sx, bx: bx - 118, gy });
    player(BOY, t, bx, gy, sc, R.sw, { throwK: (t - (t1 - 0.22)) / 0.3 });
    if (!R.thrown) gball(hand[0] + 8, hand[1] + 30, 13); else trailBall(R.p, 13, t);
    if (R.bounce >= 0 && R.bounce < 0.22 && R.S0) { C.save(); C.globalAlpha = 1 - R.bounce / 0.22; C.strokeStyle = '#fff'; C.lineWidth = 5; for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45, r0 = 14 + R.bounce * 90; C.beginPath(); C.moveTo(R.S0[0] + Math.cos(a) * r0, R.S0[1] + Math.sin(a) * r0); C.lineTo(R.S0[0] + Math.cos(a) * (r0 + 16), R.S0[1] + Math.sin(a) * (r0 + 16)); C.stroke(); } C.restore(); }
    if (R.hit >= 0 && R.hit < 0.18 && R.B) FX.glow(R.B[0], R.B[1], 70, '255,240,200', 0.6 * (1 - R.hit / 0.18));
    chip('AKSAR AKELE · EK KHILADI KA CRICKET', 540, 288, { bg: CR, fg: G, font: AF(42), h: 74, padX: 26, a: fade(t, 0.06, 0.2) });
    const kg = pop(t, t1 - 0.25, 0.4); if (kg > 0) withT(() => chip('GOLF BALL', 0, 0, { bg: '#fff', fg: G, font: AF(44), h: 72, padX: 24 }), { x: 520, y: 470, s: kg });
    const ks = pop(t, tL, 0.4); if (ks > 0) withT(() => chip('BALLE KI JAGAH: STUMP', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 72, padX: 24 }), { x: 540, y: 570, s: ks, r: -0.012 });
    const kw = pop(t, tW, 0.4); if (kw > 0) shake(t, tW, 0.25, 10, () => withT(() => chip('DARWAZA = WICKET', 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 78, padX: 26 }), { x: 850, y: 404, s: kw, r: 0.015 }));
    flash(t, 0.08, 0.14); header(); caption(2, t - 0.1, d - 0.1); },
  /* from above, as a diagram: three balls off the round stand, three different ways back; then bat against stump, to today's Laws */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tC = VR(3, NP(3, 0.355)) + 0.04, tS = VR(3, NP(3, 0.75)) + 0.04, tN = VR(3, NP(3, 0.861)) + 0.02, cx = 540, cy = 452, rr0 = 118, D = [540, 676];
    stripes(t * 14); tint('rgba(4,18,13,0.62)'); FX.glow(540, 520, 520, '255,210,140', 0.1);
    chip('OOPAR SE DEKHIYE', 540, 288, { bg: CR, fg: G, font: AF(44), h: 74, padX: 28, a: fade(t, 0.05, 0.2) });
    const RAY = [[-0.62, [170, 640], AMB, 0.18], [0.1, [770, 728], '#7fd3ff', 0.82], [0.72, [930, 520], '#ff9d8a', 1.46]];
    for (const [an, end, col, t0] of RAY) { const hitP = [cx + Math.sin(an) * rr0, cy + Math.cos(an) * rr0], u = (t - t0) / 0.62; if (u <= 0) continue; const k = clamp(u), k1 = clamp(k / 0.42), k2 = clamp((k - 0.42) / 0.58);
      C.save(); C.strokeStyle = col; C.lineWidth = 6; C.lineCap = 'round'; C.setLineDash([4, 14]); C.globalAlpha = 0.9; C.beginPath(); C.moveTo(D[0], D[1]); C.lineTo(lerp(D[0], hitP[0], k1), lerp(D[1], hitP[1], k1)); C.stroke(); C.setLineDash([]);
      if (k2 > 0) { const ex = lerp(hitP[0], end[0], ease('out', k2)), ey = lerp(hitP[1], end[1], ease('out', k2)); C.beginPath(); C.moveTo(hitP[0], hitP[1]); C.lineTo(ex, ey); C.stroke(); if (k2 >= 1) { const a = Math.atan2(end[1] - hitP[1], end[0] - hitP[0]); C.beginPath(); C.moveTo(end[0], end[1]); C.lineTo(end[0] - Math.cos(a - 0.4) * 26, end[1] - Math.sin(a - 0.4) * 26); C.moveTo(end[0], end[1]); C.lineTo(end[0] - Math.cos(a + 0.4) * 26, end[1] - Math.sin(a + 0.4) * 26); C.stroke(); } }
      C.restore(); if (u < 1) { const bp = k2 > 0 ? [lerp(hitP[0], end[0], ease('out', k2)), lerp(hitP[1], end[1], ease('out', k2))] : [lerp(D[0], hitP[0], k1), lerp(D[1], hitP[1], k1)]; gball(bp[0], bp[1], 15); } if (u > 0.42 && u < 0.62) FX.glow(hitP[0], hitP[1], 60, '255,255,255', 0.7 * (1 - (u - 0.42) / 0.2)); }
    brickRing(cx, cy, rr0); text('TANKI', cx, cy - 6, { font: IF(900, 24), fill: G, ls: 3 }); text('GOL STAND', cx, cy + rr0 + 26, { font: IF(900, 22), fill: TAN, ls: 3, a: fade(t, 0.2, 0.2) * (t < 1.5 ? 1 : 0.0) });
    dot(D[0], D[1], '#f1e9d6', { r: 20, ring: G }); chip('DON', D[0] - 78, D[1] + 4, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 22), h: 36, padX: 12 });
    const kf = pop(t, 0.55, 0.4); if (kf > 0) withT(() => chip('TEZ!', 0, 0, { bg: RED, fg: '#fff', font: AF(60), h: 92, padX: 30 }), { x: 200, y: 430, s: kf, r: -0.05 });
    const ka = pop(t, VR(3, 0.16), 0.4); if (ka > 0) withT(() => chip('HAR BAAR ALAG TARAF', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 26 }), { x: 540, y: 760, s: ka });
    /* bat against stump: front views drawn to one scale (20 px per cm) */
    shake(t, tN, 0.3, 10, () => card(pop(t, tC, 0.45), 540, 1002, 960, 384, () => { chip('AAJ KE NIYAM', 0, -146, { bg: AMB, fg: G, font: IF(900, 26), h: 46, padX: 20 });
      text('BALLA', -262, -94, { font: IF(900, 28), fill: CR, ls: 4 }); C.save(); C.beginPath(); C.rect(-480, -192, 960, 381); C.clip(); rr(-370, -66, 216, 300, 26); fillPath(grad(-370, 0, -154, 0, [[0, '#d9bf86'], [0.5, '#f0dcae'], [1, '#cfb277']]), '#8a6a3a', 4); C.fillStyle = 'rgba(138,106,58,0.35)'; C.fillRect(-264, -60, 3, 240); C.restore();
      text('10.8 cm', -262, 30, { font: AF(62), fill: G }); text('TAK CHAUDA', -262, 82, { font: IF(900, 22), fill: '#3b2f1a', ls: 2 });
      C.strokeStyle = G; C.lineWidth = 4; C.beginPath(); C.moveTo(-366, 122); C.lineTo(-158, 122); C.moveTo(-366, 108); C.lineTo(-366, 136); C.moveTo(-158, 108); C.lineTo(-158, 136); C.stroke();
      const kv = fade(t, tS - 0.1, 0.2); text('vs', -70, 30, { font: AF(50), fill: TAN, a: kv });
      const kst = pop(t, tS, 0.4); if (kst > 0) { text('STUMP', 68, -94, { font: IF(900, 28), fill: CR, ls: 4, a: clamp(kst) }); C.save(); C.beginPath(); C.rect(-480, -192, 960, 381); C.clip(); C.globalAlpha = clamp(kst); rr(30, -66, 76, 300, 30); fillPath(grad(30, 0, 106, 0, [[0, '#cdb682'], [0.5, STUMPC], [1, '#c4ab74']]), STUMPE, 4); C.restore(); }
      if (t >= tS && t < tN) text('?', 290, 34, { font: AF(150), fill: AMB, a: fade(t, tS, 0.15) });
      if (t >= tN) { slamIn('3.81 cm', 296, 14, t, tN, 92, AMB); text('TAK MOTA · 4 SE BHI KAM', 296, 84, { font: IF(900, 22), fill: CR, ls: 1, a: fade(t, tN + 0.1, 0.2) }); C.strokeStyle = AMB; C.lineWidth = 4; C.beginPath(); C.moveTo(30, 122 + 22); C.lineTo(106, 122 + 22); C.moveTo(30, 130); C.lineTo(30, 158); C.moveTo(106, 130); C.lineTo(106, 158); C.stroke(); }
    }, { bg: PANEL, stroke: t >= tN ? AMB : LINE, lw: 6 }));
    flash(t, tN, 0.16, '255,220,150', 0.3); header(); caption(3, t - 0.1, d - 0.1); },
  /* close-up at dusk: hours of it; and what he said about it afterwards */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tQ = VR(4, NP(4, 0.187)) + 0.05, tM = VR(4, 0.42), tZ = VR(4, NP(4, 0.679)) + 0.05, k = ease('inOut', clamp(t / (d * 0.8)));
    const mixc = (a, b) => { const A = hexToRgb(a), B = hexToRgb(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };
    C.fillStyle = grad(0, 0, 0, 1300, [[0, mixc('#8fcdee', '#2c2f63')], [0.75, mixc('#f8e9bf', '#f08f4f')], [1, mixc('#f8e9bf', '#b9553e')]]); C.fillRect(0, 0, 1080, 1920);
    const sy = lerp(360, 820, k); FX.glow(860, sy, 330, '255,214,140', 0.55); circle(860, sy, 62); fillPath(mixc('#fff4c8', '#ffcf7a'));
    hills(900, t); fence(830, 1300, 0, 1080); paving(1300); tint(`rgba(40,22,60,${0.30 * k})`);
    C.save(); C.translate(-120, 250); tank(210, 1060, 1.0); C.restore(); tint(`rgba(40,22,60,${0.12 * k})`);
    const sc = 2.0, bx = 520, gy = groundForHead(BOY, 590, sc), cyc = (t % 0.9) / 0.9, sw = cyc > 0.55 ? clamp((cyc - 0.55) / 0.2) * (1 - clamp((cyc - 0.85) / 0.15)) : 0;
    const bp = cyc < 0.62 ? [lerp(-40, bx - 190, cyc / 0.62), lerp(700 + 120 * Math.sin(Math.floor(t / 0.9) * 2.1), 760, cyc / 0.62)] : [lerp(bx - 190, -60, (cyc - 0.62) / 0.38), lerp(760, 600 + 160 * hash(Math.floor(t / 0.9) + 2), (cyc - 0.62) / 0.38)];
    player(BOY, t, bx, gy, sc, sw); gball(bp[0], bp[1], 22);
    withT(() => { chip('GHANTON TAK', 44, 0, { bg: CR, fg: G, font: AF(52), h: 88, padX: 34 }); clockAt(-150, 0, 40, t); }, { x: 540, y: 288, s: pop(t, 0.05, 0.4) });
    card(pop(t, tQ, 0.45), 540, 984, 960, 312, () => { text('BRADMAN, BAAD MEIN:', 0, -112, { font: IF(900, 26), fill: TAN, ls: 4 }); text('MERE LIYE YEH BAS MAZA THA…', 0, -46, { font: AF(64), fill: CR, a: fade(t, tM - 0.15, 0.25) });
      text('…PAR SHAYAD NAZAR KI', 0, 36, { font: AF(56), fill: AMB, a: fade(t, tZ, 0.25) }); text('BEHTAREEN TRAINING BHI', 0, 102, { font: AF(56), fill: AMB, a: fade(t, tZ + 0.3, 0.25) }); }, { bg: '#0c1410', stroke: t >= tZ ? AMB : LINE, lw: 6 });
    flash(t, 0.06, 0.14); header(); caption(4, t - 0.1, d - 0.1); },
  /* a school ground and its painted scoreboard: twelve years old, 115 not out of 156 */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tP = VR(5, 0.36), tN = VR(5, 0.47), tT = VR(5, NP(5, 0.798)) + 0.03, gy = 1090;
    C.fillStyle = grad(0, 0, 0, 900, [[0, '#86c8ea'], [1, '#f4ecc8']]); C.fillRect(0, 0, 1080, 900); hills(760, t); C.fillStyle = GRASS; C.fillRect(0, 800, 1080, 1120); for (let i = 0; i < 6; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, 800 + i * 90, 1080, 90); }
    for (const px of [220, 860]) { rr(px - 14, 960, 28, 150, 3); fillPath('#5b4027'); }
    poly([[70, 410], [540, 344], [1010, 410]]); fillPath('#6b4a2c', '#4a321c', 5); rr(84, 404, 912, 600, 10); fillPath('#7a5633', '#4a321c', 6); rr(108, 428, 864, 552, 6); fillPath('#14110e');
    text('BOWRAL SCHOOL v MITTAGONG', 540, 480, { font: AF(52), fill: BOARD, ls: 2, a: fade(t, 0.15, 0.25) }); C.fillStyle = '#3a3128'; C.fillRect(140, 520, 800, 4);
    text('D. BRADMAN', 150, 610, { font: IF(900, 44), fill: BOARD, align: 'left', a: fade(t, 0.5, 0.25) });
    if (t < tN + 0.1) { C.save(); C.globalAlpha = fade(t, 0.6, 0.25) * 0.5; rr(590, 532, 340, 156, 10); fillPath('#2a251f', '#4a4136', 5); text('?', 760, 618, { font: AF(110), fill: '#6b6052' }); C.restore(); }
    if (t < tT + 0.1) { C.save(); C.globalAlpha = fade(t, 0.8, 0.25) * 0.5; rr(650, 722, 280, 136, 10); fillPath('#2a251f', '#4a4136', 5); text('?', 790, 798, { font: AF(96), fill: '#6b6052' }); C.restore(); }
    const kn = pop(t, tN, 0.4); if (kn > 0) shake(t, tN, 0.3, 12, () => withT(() => { rr(-170, -78, 340, 156, 10); fillPath(BOARD, '#b8ab8c', 5); text(count(115, (t - tN) / 0.6) + '*', 0, 8, { font: AF(128), fill: '#14110e' }); }, { x: 760, y: 610, s: kn }));
    text('NOT OUT', 150, 664, { font: IF(900, 24), fill: AMB, align: 'left', ls: 4, a: fade(t, tN + 0.5, 0.25) });
    C.fillStyle = '#3a3128'; C.fillRect(140, 712, 800, 4); text('TEAM TOTAL', 150, 790, { font: IF(900, 44), fill: BOARD, align: 'left', a: fade(t, 0.8, 0.25) });
    const kt = pop(t, tT, 0.4); if (kt > 0) withT(() => { rr(-140, -68, 280, 136, 10); fillPath(BOARD, '#b8ab8c', 5); text(count(156, (t - tT) / 0.4), 0, 8, { font: AF(110), fill: '#14110e' }); }, { x: 790, y: 790, s: kt });
    const kb = fade(t, tT + 0.25, 0.3); if (kb > 0) { C.save(); C.globalAlpha = kb; rr(150, 880, 780, 62, 10); fillPath('#3a3128'); const e = ease('out', clamp((t - tT - 0.25) / 0.6)); rr(150, 880, 780 * (115 / 156) * e, 62, 10); fillPath(AMB); text('BRADMAN 115', 172, 913, { font: IF(900, 28), fill: G, align: 'left' }); text('BAAKI 41', 908, 913, { font: IF(900, 26), fill: BOARD, align: 'right' }); C.restore(); }
    withT(() => chip('UMR: 12 SAAL', 0, 0, { bg: CR, fg: G, font: AF(56), h: 90, padX: 36 }), { x: 540, y: 282, s: pop(t, 0.08, 0.4) });
    if (t >= tP) shake(t, tP, 0.3, 12, () => stamp('PEHLA SHATAK!', 330, 1094, t, tP, { col: '#fff', size: 78, r: -0.04, bg: RED }));
    if (t >= tN) FX.confetti(t, { t0: tN, n: 70, seed: 5 });
    flash(t, tN, 0.16, '255,240,200', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* three numbers, then the front page: the average, and the rule that makes "record" true */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tA = VR(6, NP(6, 0.258)) + 0.03, tB = VR(6, 0.4), tP = VR(6, NP(6, 0.543)) + 0.02, tR = VR(6, NP(6, 0.855)) + 0.03;
    stripes(t * 20); tint('rgba(6,20,14,0.7)'); FX.glow(540, 820, 640, '255,183,3', 0.12 * fade(t, tP, 0.3));
    chip('TEST CRICKET · 1928–1948', 540, 288, { bg: CR, fg: G, font: AF(46), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    const TILE = [['52', 'TEST', 200, tA], ['6,996', 'RUN', 540, tB], ['29', 'SHATAK', 880, tP + 0.35]];
    for (const [n, lab, x, t0] of TILE) card(pop(t, t0, 0.4), x, 440, 310, 176, () => { text(n, 0, -20, { font: AF(96), fill: AMB }); text(lab, 0, 52, { font: IF(900, 26), fill: CR, ls: 4 }); }, { bg: PANEL, stroke: LINE, lw: 5 });
    paper(t, tP, { y: 836, mast: 'KAHANI TIMES', date: 'TEST BATTING AVERAGE', head: ['99.94'], sub: 'KAM SE KAM 20 PARIYAN KHELNE WALON MEIN', hsize: 210, rot: -0.02, w: 880 });
    if (t >= tR) shake(t, tR, 0.3, 14, () => stamp('AAJ BHI RECORD', 690, 1168, t, tR, { col: '#fff', size: 84, r: -0.04, bg: RED }));
    flash(t, tP, 0.16); flash(t, tR, 0.18, '255,220,150', 0.35); header(); caption(6, t - 0.1, d - 0.1); },
  /* a strip of old film: a grown batter at a tank stand with a stump; the question; then the end card */
  s7: t => lastShotUp(t, (t, S, tEnd) => { const tK = VR(7, 0.2), tQ = Math.min(VR(7, NP(7, 0.32)) + 0.05, tEnd - 1.3), fx0 = 110, fy0 = 350, fw = 860, fh = 640, gy = fy0 + 560;
    C.fillStyle = '#0b0a09'; C.fillRect(0, 0, 1080, 1920); C.fillStyle = '#191715'; C.fillRect(28, 230, 1024, 900);
    for (const xx of [50, 1002]) for (let y = 230 - 60 + ((t * 150) % 60); y < 1130; y += 60) { if (y < 232 || y > 1100) continue; rr(xx, y, 28, 34, 6); fillPath('#0b0a09'); }
    C.save(); rr(fx0, fy0, fw, fh, 8); C.clip(); const jx = (hash(Math.floor(t * 12)) - 0.5) * 5, jy = (hash(Math.floor(t * 12) + 9) - 0.5) * 5; C.translate(jx, jy);
    C.fillStyle = grad(0, fy0, 0, gy, [[0, '#cdbb97'], [1, '#e6d8b6']]); C.fillRect(fx0 - 10, fy0 - 10, fw + 20, fh + 20); fence(gy - 250, gy, fx0 - 10, fx0 + fw + 10); C.fillStyle = '#b3a283'; C.fillRect(fx0 - 10, gy, fw + 20, 200);
    const tx = fx0 + 200, bx = fx0 + 600, R = rally(t, 0.5, { hand: [bx - 80, gy - 200], sx: tx + 108, bx: bx - 112, gy });
    tank(tx, gy, 0.72); player(MAN, t, bx, gy, 0.86, R.sw, { throwK: (t - 0.28) / 0.3, expr: 'happy' }); if (!R.thrown) gball(bx - 84, gy - 200, 12); else trailBall(R.p, 12, t);
    C.globalCompositeOperation = 'color'; C.fillStyle = '#8a6a44'; C.fillRect(fx0 - 10, fy0 - 10, fw + 20, fh + 20); C.globalCompositeOperation = 'source-over'; C.fillStyle = `rgba(60,40,20,${0.16 + 0.07 * hash(Math.floor(t * 14) + 3)})`; C.fillRect(fx0 - 10, fy0 - 10, fw + 20, fh + 20);
    C.strokeStyle = 'rgba(255,250,235,0.35)'; C.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = fx0 + hash(Math.floor(t * 9) * 3 + i) * fw; C.beginPath(); C.moveTo(x, fy0); C.lineTo(x + 6, fy0 + fh); C.stroke(); }
    C.fillStyle = rgrad(540, fy0 + fh / 2, fh * 0.45, fh * 0.95, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.55)']]); C.fillRect(fx0 - 10, fy0 - 10, fw + 20, fh + 20); C.restore();
    withT(() => chip('1932 KI FILM', 0, 0, { bg: CR, fg: G, font: AF(54), h: 88, padX: 34 }), { x: 540, y: 288, s: pop(t, 0.05, 0.4) });
    text('“HOW I PLAY CRICKET”', 540, 1052, { font: IF(900, 36), fill: '#e9dcc0', ls: 5, a: fade(t, 0.5, 0.3) });
    const kk = pop(t, tK, 0.4); if (kk > 0) withT(() => chip('BRADMAN NE KHUD DIKHAYA', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 28 }), { x: 540, y: 1150, s: kk, r: -0.012 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) shake(t, tQ, 0.3, 12, () => withT(() => { rr(-380, -78, 760, 156, 28); fillPath(RED, CR, 8); text('AAP KAR PAENGE?', 0, 8, { font: AF(98), fill: '#fff' }); }, { x: 540, y: 452, s: kq, r: -0.02 }));
    flash(t, tQ, 0.16, '255,240,220', 0.3); },
    { q: 'STUMP SE GOLF BALL: KAR PAENGE?', next: 'MURALI KO NO-BALL KYUN?' }),
};
window.drawCover = () => { coverBase('STUMP + GOLF BALL', 'BRADMAN KI TRAINING', 'BOWRAL · PAANI KI TANKI', { s1: 112, s2: 100, band: RED, c1: '#fff', c2: AMB });
  FX.glow(560, 1150, 760, '255,220,150', 0.26); FX.speedLines(0.4, { cx: 600, cy: 1120, n: 40, a: 0.05, inner: 460 });
  C.fillStyle = PAVE; C.fillRect(0, 1560, 1080, 360); C.fillStyle = 'rgba(5,24,17,0.35)'; C.fillRect(0, 1560, 1080, 360); tank(232, 1570, 1.32);
  const sc = 2.25, bx = 720, gy = 1575, p = battingPose(0.4, 0.2, 0, -1.25); p.face.expr = 'determined'; shadowAt(bx, gy, 150); drawChar(BOY, p, bx, gy, sc, { t: 0.4 }); const [wx, wy] = jointPos(BOY, p, bx, gy, sc, 'wriR'); stumpP(wx, wy, 2.35, 2.2);
  for (let j = 5; j >= 1; j--) gball(430 + j * 13, 1262 + j * 9, 34, 0.1); gball(430, 1262, 36);
  withT(() => chip('BALLA NAHIN, STUMP!', 0, 0, { bg: AMB, fg: G, font: AF(66), h: 104, padX: 30 }), { x: 690, y: 700, r: -0.03 });
  rr(0, 1560, 1080, 360, 0); fillPath('rgba(5,24,17,0.0)'); withT(() => chip('AAP KAR PAENGE?', 0, 0, { bg: RED, font: AF(80), h: 122, padX: 34 }), { x: 540, y: 1610, r: -0.025 });
  rr(180, 1688, 720, 140, 24); fillPath('rgba(5,24,17,0.92)'); coverFoot(); };
ckBoot();
