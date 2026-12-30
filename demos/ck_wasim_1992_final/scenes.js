/* CRICKET KAHANI — Legends: Do gend, do jaadu (Wasim Akram, World Cup final, Pakistan v England, Melbourne, 25 March 1992, day/night). Vertical 1080x1920.
   The two balls are told twice over in different pictures: the Lamb ball from above (a pitch map seen from behind the bowler, off stump on the left for a
   right-hander; its path is drawn as Wasim himself describes it, since the accounts differ) and the Lewis ball from side-on at the stumps. Around them: the ground at night, the Pakistan board, the chase strip, a front page.
   Only what the sources give is shown (claims.md): no ball count for Wasim's 33, no hat-trick ball, no verdict on any decision, no flags, no badges, no logos.
   Plain coloured kits, a white ball, no likenesses.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const PKG = '#58b947', PKD = '#0f5c2e', ENB = '#9fcdee', ENN = '#1b3566', NIGHT = '#071127', NIGHT2 = '#1d2a52', PANEL = 'rgba(6,11,28,0.94)', LINE = '#3b518a', TURF = '#1f6a44', TURF2 = '#1b5f3d', OUTF = '#17513a';
const WAS = kitOf(PKG, null, { name: 'Bowler', height: 446, skin: '#b98258', hair: { style: 'short', color: '#15100c' }, pants: PKG });
const BATR = kitOf(ENB, null, { name: 'Batter', height: 420, skin: '#e3b99c', hair: { style: 'short', color: '#7a5a34' }, pants: ENB });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.6)', 22, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) * (o.a ?? 1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
function wball(x, y, r, rot = 0, a = 1) { ball(x, y, r, { rot, a, col: '#f4f1e8', seam: '#7c8a99' }); }
/* batting helmet over the figure's head; dir = which way the peak points */
function lid(spec, p, x, gy, sc, dir = 1, col = ENN) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'), r = solve(spec, p).hr * sc, dk = shade(col, -0.4);
  C.save(); C.translate(hx, hy); C.scale(dir, 1); C.lineCap = 'round'; C.beginPath(); C.arc(0, -r * 0.14, r * 1.13, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  rr(-r * 1.15, -r * 0.22, r * 0.5, r * 0.62, r * 0.18); fillPath(col, dk, 4); poly([[r * 0.32, -r * 0.3], [r * 1.5, -r * 0.18], [r * 1.45, -r * 0.03], [r * 0.32, -r * 0.1]]); fillPath(dk);
  C.strokeStyle = '#e3e8ec'; C.lineWidth = Math.max(3, r * 0.07); for (const k of [0.18, 0.47, 0.76]) { C.beginPath(); C.moveTo(r * 0.38, r * k); C.lineTo(r * 1.22, r * k); C.stroke(); }
  C.beginPath(); C.moveTo(r * 1.22, -r * 0.03); C.lineTo(r * 1.22, r * 0.8); C.stroke(); C.restore(); }
/* the ground at night: sky, the line of a stand roof, two light towers, a dark crowd, the outfield. Returns the y of the boundary edge */
function mcgNight(t, { y0 = 720, rows = 5, seed = 5 } = {}) { C.fillStyle = grad(0, 0, 0, y0, [[0, NIGHT], [1, NIGHT2]]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 30; i++) { C.fillStyle = `rgba(255,246,220,${(0.2 + 0.4 * hash(i * 3.7)) * (0.6 + 0.4 * Math.sin(t * 2 + i))})`; C.fillRect(hash(i + 0.5) * 1080, hash(i * 7.3) * (y0 - 340), 3, 3); }
  C.fillStyle = '#0c1a3a'; C.beginPath(); C.moveTo(0, y0 - 60); C.quadraticCurveTo(540, y0 - 150, 1080, y0 - 60); C.lineTo(1080, y0 + 10); C.lineTo(0, y0 + 10); C.closePath(); C.fill();
  floodlight(130, y0 - 480, 1.0, t, 1); floodlight(950, y0 - 480, 1.0, t, 1); crowd(y0, rows, t, seed);
  const gy = y0 + rows * 40 + 20; for (let i = 0; i < 12; i++) { C.fillStyle = i % 2 ? TURF : TURF2; C.fillRect(0, gy + i * 90, 1080, 90); }
  C.fillStyle = 'rgba(244,236,216,0.8)'; C.fillRect(0, gy - 3, 1080, 6); return gy; }
function cele(t, seed = 5) { const p = MOVES.idle(t, { seed }); p.yaw = 0; p.armL.ab = 2.55 + 0.08 * Math.sin(t * 9); p.armR.ab = 2.55 + 0.08 * Math.sin(t * 9 + 1); p.armL.el = p.armR.el = 0.15; p.handL = p.handR = 'fist'; p.face.expr = 'happy'; return p; }
/* a panel with a small label, a big line and a sub line */
function tile(k, x, y, w, h, top, big, sub, { bg = PANEL, stroke = LINE, cb = AMB, ct = TAN, cs = CR, size = 112 } = {}) { card(k, x, y, w, h, () => { if (top) text(top, 0, -h / 2 + 38, { font: IF(900, 27), fill: ct, ls: 4 }); text(big, 0, top ? 12 : -6, { font: AF(size), fill: cb }); if (sub) text(sub, 0, h / 2 - 34, { font: IF(900, 24), fill: cs, ls: 2 }); }, { bg, stroke, lw: 6 }); }
/* the chase strip: 0..250 runs, filled to val, with the target line at 250 */
const CX = v => 110 + 860 * clamp(v / 250);
function chaseStrip(val, y, { a = 1, h = 46 } = {}) { if (a <= 0) return; C.save(); C.globalAlpha *= a;
  rr(102, y - h / 2 - 8, 876, h + 16, (h + 16) / 2); fillPath('rgba(4,8,22,0.94)', LINE, 4);
  if (val > 0) { const bw = Math.max(h, CX(val) - 110); rr(110, y - h / 2, bw, h, h / 2); fillPath(grad(110, 0, 970, 0, [[0, ENN], [0.7, ENB], [1, '#d6ecfb']])); wball(110 + bw - h * 0.1, y, h * 0.72, val * 0.3); }
  rr(88, y + h / 2 + 22, 904, 44, 14); fillPath('rgba(4,8,22,0.82)');
  for (const v of [50, 100, 150, 200, 250]) { C.fillStyle = 'rgba(244,236,216,0.6)'; C.fillRect(CX(v) - 2, y + h / 2 + 10, 4, 12); text(String(v), Math.min(CX(v), 950), y + h / 2 + 44, { font: IF(800, 26), fill: val >= v ? AMB : TAN }); }
  text('RUN', 100, y + h / 2 + 44, { font: IF(900, 22), fill: TAN, align: 'left', ls: 3 });
  C.fillStyle = RED; C.fillRect(CX(250) - 3, y - h / 2 - 50, 6, h + 58); chip('LAKSHYA 250', 880, y - h / 2 - 72, { bg: RED, fg: '#fff', font: IF(900, 28), h: 48, padX: 16 }); C.restore(); }
/* the pitch from above, seen from behind the bowler: batting end at the top, off stump on the left for a right-hander */
const PM = { x0: 400, x1: 680, yb: 540, yw: 1040 };
function pitchMap(t, { hitOff = 1e9 } = {}) { C.fillStyle = OUTF; C.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 11; i++) if (i % 2) { C.fillStyle = '#15493a'; C.fillRect(0, i * 180, 1080, 180); }
  rr(PM.x0, 450, PM.x1 - PM.x0, 680, 10); fillPath('#cdb47c', '#a89260', 4); C.fillStyle = 'rgba(244,236,216,0.95)';
  for (const y of [PM.yb + 72, PM.yw - 72]) C.fillRect(PM.x0 - 14, y - 3, PM.x1 - PM.x0 + 28, 6);
  for (const y of [PM.yb, PM.yw]) C.fillRect(PM.x0 + 44, y - 2, PM.x1 - PM.x0 - 88, 4);
  for (let k = -1; k <= 1; k++) { circle(540 + k * 24, PM.yw, 9); fillPath(CR, '#6b5a36', 3); }
  for (let k = -1; k <= 1; k++) { const u = k === -1 ? t - hitOff : -1; let x = 540 + k * 24, y = PM.yb; if (u > 0) { const e = ease('out', clamp(u / 0.5)); x -= 96 * e; y -= 70 * e; } circle(x, y, 10); fillPath(u > 0 ? AMB : CR, '#6b5a36', 3); } }
function topFig(x, y, col, cap, rot = 0, withBat = false) { C.save(); C.translate(x, y); C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(6, 8, 46, 26, rot, 0, TAU); C.fill();
  if (withBat) { C.save(); C.rotate(0.5); rr(-66, 8, 16, 76, 6); fillPath('#e8d2a0', '#8a6a3a', 3); C.restore(); }
  C.beginPath(); C.ellipse(0, 0, 44, 24, rot, 0, TAU); fillPath(col, shade(col, -0.4), 4); circle(0, -2, 17); fillPath(cap, shade(cap, -0.4), 3); C.restore(); }
/* the Lamb ball on the pitch map, as Wasim describes it: from wide of the stumps towards the middle-stump line, then away to the off stump. One smooth curve, k 0..1 */
const L0 = [436, 990], LC = [590, 720], LE = [516, 548];
function lambAt(k) { const u = clamp(k), a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; return [a * L0[0] + b * LC[0] + c * LE[0], a * L0[1] + b * LC[1] + c * LE[1]]; }
function trail(fn, k, col = 'rgba(255,255,255,0.9)', n = 44) { if (k <= 0) return; C.save(); C.strokeStyle = col; C.lineWidth = 7; C.lineCap = 'round'; C.setLineDash([3, 15]); C.beginPath(); for (let i = 0; i <= n; i++) { const p = fn(k * i / n); if (i) C.lineTo(p[0], p[1]); else C.moveTo(p[0], p[1]); } C.stroke(); C.restore(); }
function quote(k, y, q, by, col = AMB) { if (k <= 0) return; withT(() => { rr(-455, -66, 910, 132, 22); fillPath(PANEL, col, 6); text('“' + q + '”', 0, -18, { font: AF(54), fill: '#fff' }); text(by, 0, 36, { font: IF(900, 24), fill: col, ls: 2 }); }, { x: 540, y, s: k }); }

const DRAW_FN = {
  /* hook: two balls, two sets of stumps broken, one after the other; then the name */
  s0: t => { const S = TL.shot('s0'), d = S.dur, h1 = 0.42, h2 = 0.98, tA = VR(0, NP(0, 0.24)) + 0.03, tN = VR(0, NP(0, 0.7)) + 0.03;
    const gy = mcgNight(t, { y0: 700, rows: 5, seed: 3 }), by = gy + 300;
    C.fillStyle = 'rgba(216,188,133,0.9)'; C.fillRect(0, by - 14, 1080, 120);
    stumps(t, h1, 150, by, 1); stumps(t, h2, 862, by, 1);
    { const p = t < h2 ? Object.assign(MOVES.idle(t, { seed: 5 }), { yaw: 0 }) : cele(t); shadowAt(540, by, 80); drawChar(WAS, p, 540, by, 0.8, { t }); }
    ballFly(t, h1 - 0.3, 0.3, [-40, by - 110], [184, by - 170], { r: 20, col: '#f4f1e8' }); ballFly(t, h2 - 0.3, 0.3, [1120, by - 110], [896, by - 170], { r: 20, col: '#f4f1e8' });
    FX.sparks(t, { x: 184, y: by - 180, t0: h1, n: 18, seed: 4 }); FX.sparks(t, { x: 896, y: by - 180, t0: h2, n: 18, seed: 9 });
    if (t < tA) { slam('SIRF', 540, 296, t, 0.06, 104, CR); slam('2 GEND', 540, 446, t, 0.14, 190, AMB); }
    else { slam('WORLD CUP FINAL KA', 540, 300, t, tA, 88, CR); shake(t, tA + 0.18, 0.3, 12, () => slam('RUKH BADLA!', 540, 440, t, tA + 0.18, 160, AMB)); }
    const kn = pop(t, tN, 0.4); if (kn > 0) { tint(`rgba(6,10,26,${0.45 * Math.min(kn, 1)})`); shake(t, tN + 0.25, 0.3, 12, () => withT(() => { rr(-430, -128, 860, 256, 28); fillPath(PANEL, AMB, 7); text('GENDBAAZ', 0, -84, { font: IF(900, 32), fill: TAN, ls: 8 });
        text('WASIM AKRAM', 0, 4, { font: AF(120), fill: '#fff', a: fade(t, tN + 0.25, 0.12) }); text('WORLD CUP FINAL · 1992', 0, 88, { font: IF(900, 34), fill: AMB, ls: 5, a: fade(t, tN + 0.4, 0.15) }); }, { x: 540, y: 664, s: kn, r: -0.012 })); }
    flash(t, h1, 0.16, '255,240,210', 0.55); flash(t, h2, 0.16, '255,240,210', 0.55); flash(t, tA + 0.18, 0.14, '255,220,150', 0.3); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide at night: the date, the match, the crowd figure counting up */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tP = VR(1, 0.24), tV = VR(1, NP(1, 0.33)) + 0.05, tC = VR(1, NP(1, 0.66)) + 0.05;
    mcgNight(t, { y0: 860, rows: 5, seed: 17 }); tint('rgba(6,10,28,0.25)'); FX.glow(540, 900, 620, '255,220,150', 0.12);
    dateCard('25 MARCH 1992', 'MELBOURNE · DAY/NIGHT', 'MELBOURNE CRICKET GROUND', t, { y: 336, t0: 0.08, t1: tP, size: 124 });
    const kf = pop(t, tV, 0.4); if (kf > 0) withT(() => chip('WORLD CUP FINAL', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 78, padX: 30 }), { x: 540, y: 650, s: kf });
    vsChips('PAKISTAN', PKD, 'ENGLAND', ENN, 756, pop(t, tV + 0.35, 0.4), { mid: CR });
    const kc = pop(t, tC, 0.4); card(kc, 540, 990, 760, 250, () => { text('MAIDAN MEIN', 0, -92, { font: IF(900, 27), fill: TAN, ls: 6 }); text(count(87182, (t - tC) / 1.2), 0, 6, { font: AF(116), fill: AMB }); text('DARSHAK', 0, 94, { font: IF(900, 28), fill: CR, ls: 6 }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    flash(t, 0.08, 0.16); flash(t, tV, 0.12, '255,220,150', 0.25); header(); caption(1, t - 0.1, d - 0.1); },
  /* the board: Pakistan's innings, the captain's 72 and Wasim's 33 at the end */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tSc = VR(2, 0.15), tI = VR(2, 0.5), tW = VR(2, NP(2, 0.72)) + 0.05, t33 = VR(2, 0.92);
    stripes(t * 14); tint('rgba(6,12,30,0.86)'); FX.glow(540, 520, 640, '88,185,71', 0.12);
    const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => chip('TOSS JEETA · PEHLE BATTING', 0, 0, { bg: PKG, fg: G, font: IF(900, 32), h: 60, padX: 24 }), { x: 540, y: 262, s: k0 });
    board('PAKISTAN · 50 OVER', [['SCORE', '249/6', { t0: tSc, vsize: 84 }], ['IMRAN KHAN (KAPTAAN)', '72', { t0: tI, lsize: 32 }], ['JAVED MIANDAD', '58', { t0: tI + 0.3, lsize: 32, col: CR }], ['INZAMAM-UL-HAQ', '42', { t0: tI + 0.6, lsize: 32, col: CR }], ['WASIM AKRAM', '33', { t0: t33 - 0.1, lsize: 32, lcol: AMB }]], t, 0.2, { y: 318, w: 900, rowH: 96, tcol: PKG });
    const kw = pop(t, tW, 0.4); if (kw > 0) shake(t, t33, 0.3, 10, () => withT(() => { rr(-450, -90, 900, 180, 26); fillPath(PKD, AMB, 6); bat(-350, -52, 0.5, 0.66); wball(-262, 44, 22, t * 6);
        text('AAKHIR MEIN WASIM KE TEZ', 60, -54, { font: IF(900, 30), fill: CR, ls: 2 }); text(t >= t33 - 0.1 ? '33 RUN' : '…', 60, 26, { font: AF(88), fill: AMB }); }, { x: 540, y: 1056, s: kw }));
    flash(t, 0.08, 0.16); flash(t, tSc, 0.12, '255,220,150', 0.25); flash(t, t33 - 0.1, 0.14, '255,220,150', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* the chase from above, dimmed: 69 for 4, the two who steadied it, and what is left after 34 overs */
  s3: t => { const S = TL.shot('s3'), d = S.dur, t69 = VR(3, 0.07), tP = VR(3, NP(3, 0.21)) + 0.05, t138 = VR(3, NP(3, 0.54)) + 0.05, tA = VR(3, NP(3, 0.71)) + 0.05, t112 = VR(3, 0.88);
    C.fillStyle = NIGHT; C.fillRect(0, 0, 1080, 1920); groundTop(540, 800, 500, 620); tint('rgba(6,10,28,0.8)'); FX.glow(540, 520, 620, '159,205,238', 0.1);
    const k0 = pop(t, 0.06, 0.4); if (k0 > 0) withT(() => chip('ENGLAND KA JAWAB · LAKSHYA 250', 0, 0, { bg: ENB, fg: ENN, font: IF(900, 32), h: 60, padX: 24 }), { x: 540, y: 262, s: k0 });
    if (t >= t69) shake(t, t69, 0.3, 10, () => tile(pop(t, t69, 0.4), 292, 446, 440, 240, 'ENGLAND', '69/4', '4 WICKET GIRE', { bg: RED, stroke: CR, cb: '#fff', ct: '#fff' }));
    card(pop(t, tP, 0.4), 788, 446, 440, 240, () => { text('ALLAN LAMB', 0, -66, { font: AF(56), fill: '#fff' }); text('+', 0, -22, { font: AF(46), fill: ENB }); text('NEIL FAIRBROTHER', 0, 20, { font: AF(50), fill: '#fff' }); text('PAARI SAMBHALI', 0, 84, { font: IF(900, 26), fill: AMB, ls: 3 }); }, { bg: PANEL, stroke: ENB, lw: 6 });
    const val = t < tP ? 69 * ease('out', clamp((t - t69) / 0.5)) : lerp(69, 138, ease('inOut', clamp((t - tP) / Math.max(0.6, t138 - tP + 0.2))));
    chaseStrip(t < t69 ? 0 : val, 730, { a: fade(t, t69 - 0.1, 0.3) });
    const ka = pop(t, t138, 0.4); if (ka > 0) withT(() => chip('34 OVER KE BAAD · 138/4', 0, 0, { bg: CR, fg: G, font: AF(52), h: 82, padX: 30 }), { x: 540, y: 884, s: ka });
    tile(pop(t, tA, 0.4), 292, 1050, 440, 210, '', '96', 'GEND BAAKI', { bg: PANEL, stroke: LINE, cb: '#fff', size: 120 });
    if (t >= t112) shake(t, t112, 0.3, 10, () => tile(pop(t, t112, 0.4), 788, 1050, 440, 210, '', '112', 'RUN CHAHIYE', { bg: AMB, stroke: '#fff', cb: G, cs: G, size: 120 }));
    flash(t, 0.06, 0.14); flash(t, t69, 0.12, '255,200,200', 0.25); flash(t, t112, 0.12, '255,220,150', 0.25); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map from behind the bowler: round the wicket; then, as Wasim tells it, the ball starts on middle stump and goes away against the angle. One smooth late curve */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tW = VR(4, 0.12), t5 = VR(4, NP(4, 0.28)) + 0.04, tR = VR(4, 0.37), tM = VR(4, NP(4, 0.47)) + 0.04, tB = VR(4, 0.6), tO = VR(4, 0.75), tH = VR(4, NP(4, 0.9)) + 0.12;
    pitchMap(t, { hitOff: tH }); tint('rgba(4,10,24,0.3)'); FX.glow(540, 560, 320, '255,230,170', 0.12);
    text('OFF', 462, 500, { font: IF(900, 24), fill: CR, ls: 3 }); text('LEG', 620, 500, { font: IF(900, 24), fill: CR, ls: 3 });
    topFig(586, 606, ENB, ENN, -0.3, true);
    { const kr = clamp((t - t5) / Math.max(0.3, tB - t5)); if (t >= t5 - 0.3) topFig(lerp(404, 428, kr), lerp(1180, 1020, ease('out', kr)), PKG, '#15100c', 0.2); }
    const k = clamp((t - tB) / (tH - tB));
    if (t > tB) { trail(lambAt, k); const p = lambAt(k); if (t < tH + 0.04) wball(p[0], p[1], 17, t * 16); }
    FX.sparks(t, { x: LE[0], y: LE[1], t0: tH, n: 20, seed: 6 });
    const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => chip('35vaan OVER', 0, 0, { bg: CR, fg: G, font: AF(60), h: 88, padX: 32 }), { x: 290, y: 290, s: k0, r: -0.015 });
    const kw = pop(t, tW, 0.4); if (kw > 0) withT(() => { rr(-250, -62, 500, 124, 22); fillPath(PKD, AMB, 6); text('WASIM AKRAM', 0, -16, { font: AF(62), fill: '#fff' }); text('UMAR 25 · WAPAS ATTACK PAR', 0, 34, { font: IF(900, 24), fill: AMB, ls: 1 }); }, { x: 770, y: 290, s: kw });
    card(pop(t, t5, 0.4), 205, 620, 330, 200, () => { text('5vi GEND', 0, -34, { font: AF(84), fill: AMB }); text(t >= tR ? 'ROUND THE WICKET' : '', 0, 50, { font: IF(900, 26), fill: CR, ls: 1 }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    chip('WASIM KE MUTABIQ', 205, 776, { bg: PKD, fg: AMB, font: IF(900, 25), h: 48, padX: 16, a: fade(t, tM, 0.2) });
    chip('MIDDLE STUMP SE SHURU', 205, 840, { bg: CR, fg: G, font: IF(900, 23), h: 48, padX: 14, a: fade(t, tB + 0.1, 0.2) });
    chip('PHIR BAAHAR NIKLI', 205, 904, { bg: AMB, fg: G, font: IF(900, 25), h: 48, padX: 16, a: fade(t, tO, 0.2) });
    if (t >= tH) { shake(t, tH, 0.35, 14, () => card(pop(t, tH, 0.4), 872, 640, 336, 250, () => { text('BOWLED!', 0, -78, { font: AF(64), fill: AMB }); text('ALLAN LAMB', 0, -12, { font: AF(60), fill: '#fff' }); text('b WASIM AKRAM', 0, 40, { font: IF(900, 26), fill: CR, ls: 1 }); text('31 RUN', 0, 88, { font: IF(900, 28), fill: AMB, ls: 3 }); }, { bg: RED, stroke: CR, lw: 6 }));
      const ko = pop(t, tH + 0.15, 0.35); if (ko > 0) withT(() => chip('OFF STUMP', 0, 0, { bg: AMB, fg: G, font: AF(40), h: 62, padX: 20 }), { x: 264, y: 452, s: ko });
      const ks = pop(t, tH + 0.4, 0.35); if (ks > 0) withT(() => chip('ENGLAND 141/5', 0, 0, { bg: CR, fg: G, font: AF(46), h: 72, padX: 22 }), { x: 872, y: 836, s: ks });
      chip('72 KI SAAJHEDARI TOOTI', 872, 912, { bg: PANEL, fg: CR, font: IF(900, 23), h: 48, padX: 14, a: fade(t, tH + 0.7, 0.2) }); }
    flash(t, 0.08, 0.14); flash(t, tH, 0.18, '255,240,210', 0.6); header();
    { const [ra, rb] = splitAt(CAP_R[4], 'Wasim ke mutabiq'), [ea, eb] = splitAt(CAP_E[4], "By Wasim's account"); if (t < tM - 0.05) captionText(ra, ea, t - 0.1, tM - 0.15); else captionText(rb, eb, t - tM + 0.05, d - tM - 0.05); } },
  /* side-on at the stumps under the lights: the next ball cuts in, takes the inside edge, and the bails go; then the score */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tL = VR(5, NP(5, 0.12)) + 0.04, tR = VR(5, NP(5, 0.27)) + 0.02, tE = VR(5, 0.52), tH = VR(5, 0.635), tSc = VR(5, NP(5, 0.71)) + 0.05, t6 = VR(5, 0.94), gy = 1150;
    C.fillStyle = grad(0, 0, 0, 900, [[0, NIGHT], [1, NIGHT2]]); C.fillRect(0, 0, 1080, 1920); floodlight(150, 250, 1.0, t, 1); floodlight(930, 250, 1.0, t, 1); crowd(700, 6, t, 23);
    C.fillStyle = TURF; C.fillRect(0, 940, 1080, 980); C.fillStyle = TURF2; C.fillRect(0, 1030, 1080, 90); C.fillStyle = TAN; C.fillRect(0, gy - 16, 1080, 150); C.fillStyle = 'rgba(244,236,216,0.9)'; C.fillRect(626, gy - 16, 6, 150);
    FX.glow(700, 820, 520, '255,220,150', 0.14);
    stumps(t, tH, 830, gy, 1);
    { const sw = ease('out', clamp((t - tE + 0.28) / 0.28)), bt = clamp((t - tH) / 0.3), p = battingPose(t, sw, bt); p.face.expr = t > tH ? 'shocked' : 'determined'; shadowAt(690, gy, 96); drawChar(BATR, p, 690, gy, 1.1, { t }); lid(BATR, p, 690, gy, 1.1, -1);
      const [wx, wy] = jointPos(BATR, p, 690, gy, 1.1, 'wriR'); withT(() => bat(0, 0, 0, 1.1), { x: wx, y: wy, r: lerp(2.5, 0.38, sw) }); }
    { const P0 = [-30, 830], P1 = [330, gy - 26], P2 = [528, gy - 262], P3 = [866, gy - 206], t1 = tR + (tE - tR) * 0.6;
      const at = tt => tt < t1 ? [lerp(P0[0], P1[0], (tt - tR) / (t1 - tR)), lerp(P0[1], P1[1], Math.pow((tt - tR) / (t1 - tR), 1.5))] : tt < tE ? [lerp(P1[0], P2[0], (tt - t1) / (tE - t1)), lerp(P1[1], P2[1], (tt - t1) / (tE - t1))] : [lerp(P2[0], P3[0], (tt - tE) / (tH - tE)), lerp(P2[1], P3[1], (tt - tE) / (tH - tE))];
      if (t >= tR && t < tH + 0.5) { const te = Math.min(t, tH), a = 1 - clamp((t - tH) / 0.5); C.save(); C.globalAlpha = a; trail(k => at(tR + (te - tR) * k), 1, 'rgba(255,255,255,0.85)', 60); C.restore(); if (t <= tH) { const p = at(t); wball(p[0], p[1], 20, t * 16); } }
      if (t >= tE && t < tE + 0.3) FX.sparks(t, { x: P2[0], y: P2[1], t0: tE, n: 8, seed: 12 }); }
    FX.sparks(t, { x: 866, y: gy - 220, t0: tH, n: 22, seed: 15 });
    slam('AGLI HI GEND', 540, 296, t, 0.06, 112, '#fff');
    const kl = pop(t, tL, 0.4); if (kl > 0) withT(() => chip('SAAMNE · CHRIS LEWIS', 0, 0, { bg: ENB, fg: ENN, font: AF(46), h: 74, padX: 26 }), { x: 540, y: 410, s: kl });
    chip('TEZI SE ANDAR AAYI', 250, 742, { bg: CR, fg: G, font: IF(900, 27), h: 50, padX: 18, a: fade(t, tR + 0.15, 0.2) * (1 - fade(t, tH, 0.2)) });
    chip('INSIDE EDGE', 318, 936, { bg: AMB, fg: G, font: IF(900, 27), h: 50, padX: 18, a: fade(t, tE, 0.15) * (1 - fade(t, tH + 0.3, 0.2)) });
    if (t >= tH) shake(t, tH, 0.35, 14, () => card(pop(t, tH, 0.4), 280, 590, 450, 190, () => { text('BOWLED!', 0, -52, { font: AF(60), fill: AMB }); text('CHRIS LEWIS · 0', 0, 6, { font: AF(56), fill: '#fff' }); text('b WASIM AKRAM · PEHLI HI GEND', 0, 58, { font: IF(900, 23), fill: CR, ls: 1 }); }, { bg: RED, stroke: CR, lw: 6 }));
    const ks = pop(t, tSc, 0.4); card(ks, 262, 846, 420, 250, () => { text('ENGLAND', 0, -88, { font: IF(900, 27), fill: TAN, ls: 6 }); const six = t >= t6 - 0.1;
      text('141/4', six ? -110 : 0, six ? -22 : 10, { font: AF(six ? 64 : 120), fill: six ? '#8f9bb8' : '#fff' }); if (six) { C.fillStyle = RED; C.fillRect(-186, -24, 152, 7); text('141/6', 60, 34, { font: AF(128), fill: AMB }); text('2 GEND · 2 WICKET', 0, 100, { font: IF(900, 24), fill: CR, ls: 3 }); } }, { bg: PANEL, stroke: LINE, lw: 6 });
    flash(t, 0.06, 0.16); flash(t, tH, 0.18, '255,240,210', 0.6); flash(t, t6 - 0.1, 0.14, '255,220,150', 0.3); header(); caption(5, t - 0.1, d - 0.1); },
  /* two quotes, then the front page */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tQ = VR(6, NP(6, 0.25)) + 0.05, tP = VR(6, NP(6, 0.53)) + 0.05, tW = VR(6, NP(6, 0.74)) + 0.05, tF = VR(6, NP(6, 0.91)) + 0.05;
    stripes(t * 16, true); tint('rgba(8,12,34,0.86)'); FX.glow(540, 760, 640, '255,183,3', 0.12 * fade(t, tP, 0.3));
    quote(pop(t, 0.08, 0.4), 284, 'DONO GENDEN PLAN THEEN', '— WASIM AKRAM, 2016 KE INTERVIEW MEIN', AMB);
    quote(pop(t, tQ, 0.4), 428, 'PERFECT REVERSE SWING', '— AAQIB JAVED, SAATHI GENDBAAZ', ENB);
    if (t >= tP) { C.save(); C.translate(540, 722); C.scale(0.7, 0.7); C.translate(-540, -722); paper(t, tP, { x: 540, y: 722, mast: 'KAHANI TIMES', date: 'MELBOURNE · 25 MARCH 1992 · WORLD CUP FINAL', head: ['PAKISTAN', t >= tW ? 'CHAMPION!' : ''], sub: 'ENGLAND 227 ALL OUT · 49.2 OVER', hsize: 118, rot: -0.025, w: 860, from: -1 }); C.restore(); }
    const kw = pop(t, tW + 0.2, 0.4); if (kw > 0) withT(() => chip('22 RUN SE JEET', 0, 0, { bg: PKG, fg: G, font: AF(48), h: 76, padX: 24 }), { x: 800, y: 876, s: kw, r: -0.05 });
    const kf = pop(t, tF, 0.45); if (kf > 0) { shake(t, tF, 0.35, 12, () => withT(() => { rr(-430, -60, 860, 120, 24); fillPath(PKD, AMB, 7); trophy(-340, 18, 0.4); text('PEHLA WORLD CUP!', 50, 4, { font: AF(80), fill: AMB }); }, { x: 540, y: 990, s: kf })); FX.confetti(t, { t0: tF, n: 110, seed: 4 }); }
    flash(t, 0.08, 0.14); flash(t, tP, 0.14, '255,240,210', 0.35); flash(t, tF, 0.18, '255,220,150', 0.4); header(); caption(6, t - 0.1, d - 0.1); },
  /* his night in three numbers, the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const t33 = 0.12, t3 = Math.min(VR(7, 0.08), tEnd - 3.2), tM = Math.min(VR(7, 0.16), tEnd - 2.6), tQ = Math.min(VR(7, NP(7, 0.28)) + 0.04, tEnd - 1.8);
    stripes(t * 18); tint('rgba(8,12,34,0.84)'); FX.glow(540, 620, 620, '88,185,71', 0.14);
    tile(pop(t, t33, 0.4), 292, 372, 440, 220, 'BALLE SE', '33', 'RUN', { bg: PKD, stroke: AMB });
    tile(pop(t, t3, 0.4), 788, 372, 440, 220, 'GEND SE · 3 WICKET', '3/49', 'BOTHAM · LAMB · LEWIS', { bg: PKD, stroke: AMB });
    const km = pop(t, tM, 0.4); if (km > 0) withT(() => { rr(-450, -60, 900, 120, 24); fillPath(AMB, '#fff', 6); trophy(-360, 18, 0.4, G); text('MAN OF THE MATCH', 40, 4, { font: AF(76), fill: G }); }, { x: 540, y: 572, s: km });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('WASIM KI SABSE', 0, -70, { font: AF(96), fill: CR }); text('JAADUI GEND?', 0, 54, { font: AF(140), fill: AMB, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }); }, { x: 540, y: 840, s: kq });
    chip('COMMENT MEIN BATAIYE', 540, 1030, { bg: CR, fg: G, font: IF(900, 32), h: 60, padX: 24, a: fade(t, tQ + 0.6, 0.25) }); flash(t, t33, 0.16, '255,220,150', 0.35); },
    { q: 'WASIM KI SABSE JAADUI GEND?', next: 'ASHES KYA HAI?' }),
};
window.drawCover = () => { C.fillStyle = grad(0, 0, 0, 1920, [[0, NIGHT], [0.55, NIGHT2], [1, '#134a34']]); C.fillRect(0, 0, 1080, 1920); floodlight(130, 800, 1.2, 0, 1); floodlight(950, 800, 1.2, 0, 1); FX.glow(540, 1300, 760, '255,220,150', 0.26);
  crowd(1160, 6, 0, 31); for (let i = 0; i < 6; i++) { C.fillStyle = i % 2 ? TURF : TURF2; C.fillRect(0, 1420 + i * 90, 1080, 90); } C.fillStyle = 'rgba(216,188,133,0.92)'; C.fillRect(0, 1626, 1080, 300);
  C.fillStyle = grad(0, 0, 0, 760, [[0, 'rgba(6,11,28,0.75)'], [1, 'rgba(6,11,28,0)']]); C.fillRect(0, 0, 1080, 760);
  text('DO GEND', 540, 300, { font: AF(262), fill: '#fff', shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] }); text('DO JAADU', 540, 556, { font: AF(262), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] });
  rr(60, 706, 960, 150, 26); fillPath(RED); text('WASIM AKRAM · 1992 FINAL', 540, 786, { font: AF(92), fill: '#fff' });
  chip('MELBOURNE · 25 MARCH 1992', 540, 926, { bg: CR, fg: G, font: IF(900, 44), h: 84 });
  stumps(0.22, 0, 96, 1640, 1.1); stumps(0.3, 0, 884, 1640, 1.1); wball(250, 1420, 30, 0.6); wball(836, 1400, 30, 1.4);
  { const p = cele(0.4); shadowAt(540, 1640, 110); drawChar(WAS, p, 540, 1640, 1.2, { t: 0.4 }); }
  withT(() => { rr(-150, -96, 300, 192, 24); fillPath(AMB, '#fff', 7); text('2 GEND', 0, -34, { font: AF(84), fill: G }); text('2 WICKET', 0, 48, { font: AF(70), fill: RED }); }, { x: 222, y: 1130, r: -0.04 });
  withT(() => { rr(-150, -70, 300, 140, 22); fillPath('rgba(6,11,28,0.94)', AMB, 6); text('PAKISTAN v', 0, -24, { font: AF(46), fill: '#fff' }); text('ENGLAND', 0, 30, { font: AF(46), fill: AMB }); }, { x: 866, y: 1140, r: 0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
