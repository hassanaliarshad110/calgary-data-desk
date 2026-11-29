/* CRICKET KAHANI — Brathwaite's four sixes (World T20 final, Eden Gardens, Kolkata, 3 April 2016). Vertical 1080x1920. */
const ENG = '#3b9ad9', ENGD = '#1d3f7a', MAR = '#7A1F3D', MARD = '#4f1126', WIG = '#F2C230', WB = '#f2f2ee', SEAM = '#8a8a80';
const BRATH = kitOf(MAR, MARD, { name: 'Brathwaite', height: 470, build: 'muscular', skin: '#6b4226', hair: { style: 'short', color: '#120c08' }, beard: 'stubble' });
const SAM = kitOf(MAR, MARD, { name: 'Samuels', height: 435, skin: '#5d3a22', hair: { style: 'short', color: '#120c08' } });
const STOKES = kitOf(ENG, null, { name: 'Stokes', height: 440, build: 'muscular', skin: '#ecc5a6', hair: { style: 'short', color: '#b5551f' }, beard: 'stubble' });

/* ---------- this episode's own drawing ---------- */
/* a line of display type on a coloured ribbon */
function ribbon(str, y, k, { bg = RED, fg = '#fff', size = 100, r = 0, x = 540 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 110; rr(-w / 2, -size * 0.72, w, size * 1.44, 22); fillPath(bg); text(str, 0, 6, { font: AF(size), fill: fg }); }, { x, y, s: k, r }); }
/* a six: red disc with a 6 */
function sixBadge(x, y, r, k) { if (k <= 0) return; withT(() => { circle(0, 0, r); fillPath(RED, CR, Math.max(3, r * 0.09)); text('6', 0, r * 0.08, { font: AF(r * 1.3), fill: '#fff' }); }, { x, y, s: k }); }
/* dark foot of a close-up, so the caption sits on a calm area */
function footPanel(col) { C.fillStyle = '#0a2a20'; C.fillRect(0, 1470, 1080, 450); C.fillStyle = col; C.fillRect(0, 1466, 1080, 6); }
/* the commentary call: line one, then the famous second line */
function callBox(t, t1, t2, y = 730) { const k = pop(t, t1, 0.4); if (k <= 0) return; withT(() => {
    C.beginPath(); C.moveTo(-310, -146); C.lineTo(-262, -200); C.lineTo(-200, -146); C.closePath(); fillPath(CR, G, 8);
    rr(-450, -150, 900, 300, 60); fillPath(CR, G, 8); C.fillStyle = CR; C.fillRect(-301, -156, 96, 14);
    text('"CARLOS BRATHWAITE!', 0, -66, { font: AF(70), fill: RED });
    const k2 = pop(t, t2, 0.35); if (k2 > 0) withT(() => text('REMEMBER THE NAME!"', 0, 0, { font: AF(88), fill: G }), { x: 0, y: 54, s: k2 }); }, { x: 540, y, s: k * 0.92 }); }

const DRAW_FN = {
  /* hook: the equation, then four balls that turn into four sixes */
  s0: t => { const S = TL.shot('s0'), d = S.dur, va = S.vo_at, tG = va + 3.4, tC = va + 3.95; stripes(t * 120); tint('rgba(4,20,14,0.55)'); FX.speedLines(t, { cx: 540, cy: 600, n: 46, a: 0.13, inner: 440 });
    ribbon('AAKHRI OVER', 300, pop(t, 0.03, 0.4), { size: 104 });
    shake(t, 0.34, 0.3, 12, () => bigNum('19', 540, 560, pop(t, 0.3, 0.45), { size: 300, label: 'RUN CHAHIYE · SIRF 6 GEND', lsize: 34 })); flash(t, 0.34, 0.2);
    chip('WORLD T20 FINAL · KOLKATA 2016', 540, 812, { bg: 'rgba(5,24,17,0.88)', fg: TAN, font: IF(800, 30), h: 56, a: fade(t, 0.9) });
    for (let i = 0; i < 4; i++) { const x = 210 + i * 220, kb = pop(t, tG + i * 0.09, 0.35), ts = tC + i * 0.13, kg = fade(t, 1.2 + i * 0.12, 0.25);
      if (kb <= 0) { if (kg > 0) { C.globalAlpha = kg; circle(x, 985, 66); fillPath('rgba(5,24,17,0.55)', 'rgba(216,188,133,0.55)', 5); text(String(i + 1), x, 990, { font: AF(64), fill: 'rgba(216,188,133,0.7)' }); C.globalAlpha = 1; } continue; }
      if (t < ts) ball(x, 985, 68 * kb, { rot: t * 3 + i, col: WB, seam: SEAM }); else sixBadge(x, 985, 76, 1 + 0.45 * clamp(1 - (t - ts) / 0.25)); }
    flash(t, tC, 0.2); stamp('4 GEND · 4 CHHAKKE!', 540, 1170, t, tC + 0.3, { col: AMB, size: 80, r: -0.04, bg: 'rgba(5,24,17,0.94)' });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, at night: the day, the ground, the two teams */
  s1: t => { const S = TL.shot('s1'), d = S.dur, va = S.vo_at, tF = va + 3.3, tV = va + 4.83; const gy = wideGround(t, { night: true, rows: 5, y0: 720, seed: 16, lights: false });
    floodlight(92, 300, 0.6, t, 1); floodlight(988, 300, 0.6, t, 1);
    dateCard('3 APRIL 2016', 'EDEN GARDENS · KOLKATA', 'RAAT KA MATCH · FLOODLIGHTS MEIN', t, { y: 330, t0: 0.15, t1: va + 1.79 });
    const kf = pop(t, tF, 0.45); if (kf > 0) withT(() => chip('WORLD T20 FINAL', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 92, padX: 40 }), { x: 540, y: 648, s: kf }); flash(t, tF, 0.18);
    vsChips('ENGLAND', ENG, 'WEST INDIES', MAR, 1012, pop(t, tV, 0.45), { fb: WIG, mid: CR });
    const kt = pop(t, tF + 0.3, 0.5); if (kt > 0) { FX.glow(540, 1160, 170, '255,210,140', 0.3 * kt); trophy(540, 1176, 0.72 * kt); }
    header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard: England's innings, then the West Indies collapse */
  s2: t => { const S = TL.shot('s2'), d = S.dur, va = S.vo_at, tW = va + 2.39, t11 = va + 3.75, tGy = va + 5.77; stripes(t * 40); tint(t < tW ? 'rgba(59,154,217,0.14)' : 'rgba(122,31,61,0.3)');
    board('ENGLAND · PEHLE BATTING', [['JOE ROOT', '54 (36)', { col: CR, t0: 0.3 }], ['JOS BUTTLER', '36 (22)', { col: CR, t0: 0.5 }], ['TOTAL · 20 OVER', '155/9', { t0: 0.7, lcol: AMB, vsize: 76 }]], t, 0.1, { y: 236, rowH: 84, tcol: ENG, vsize: 56 });
    chip('BRATHWAITE KI GENDBAAZI: 23 RUN, 3 WICKET', 540, 652, { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(800, 28), h: 52, a: fade(t, va + 1.2) });
    ribbon('WEST INDIES KA JAWAB', 770, pop(t, tW, 0.4), { bg: MAR, fg: WIG, size: 62 });
    shake(t, t11, 0.35, 14, () => bigNum('11/3', 540, 938, pop(t, t11, 0.45), { size: 190, col: '#ff6b6b', label: 'TEESRE OVER MEIN HI', lsize: 30 })); flash(t, t11, 0.2, '179,32,42', 0.5);
    const kc = fade(t, t11 + 0.35, 0.25); chip('CHARLES 1', 215, 1122, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: AF(40), h: 64, a: kc }); chip('SIMMONS 0', 865, 1122, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: AF(40), h: 64, a: kc });
    const kg = pop(t, tGy, 0.4); if (kg > 0) withT(() => chip('GAYLE 4 · OUT', 0, 0, { bg: RED, font: AF(44), h: 72 }), { x: 540, y: 1122, s: kg }); flash(t, tGy, 0.2);
    chip('JOE ROOT: DOOSRE OVER MEIN 2 WICKET', 540, 1204, { bg: ENG, fg: '#fff', font: IF(800, 24), h: 44, a: fade(t, tGy + 0.3) });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* character close-up: Samuels holds one end; then what is still left */
  s3: t => { const S = TL.shot('s3'), d = S.dur, va = S.vo_at, tN = va + 1.76, tP = va + 3.73, t19 = va + 4.9; stripes(t * 40, true); tint('rgba(122,31,61,0.42)'); FX.glow(540, 1150, 700, '255,210,140', 0.2);
    const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.3; p.face.expr = 'determined'; p.armL.ab = 0.16; p.armR.ab = 0.16; drawChar(SAM, p, 540, 1745, 1.75, { t }); footPanel(WIG);
    plate('MARLON SAMUELS', 'EK CHHOR PAR DATE RAHE', WIG, 310, pop(t, 0.12, 0.45));
    bigNum('85*', 540, 540, pop(t, tN, 0.45), { size: 200, label: 'NAABAAD · 66 GEND', lsize: 30 }); flash(t, tN, 0.2);
    chip('PHIR BHI · AAKHRI OVER MEIN', 540, 716, { bg: 'rgba(5,24,17,0.88)', fg: TAN, font: IF(800, 28), h: 50, a: fade(t, tP) });
    shake(t, t19, 0.3, 12, () => ribbon('19 RUN · 6 GEND', 818, pop(t, t19, 0.4), { size: 92 })); flash(t, t19, 0.2, '179,32,42', 0.45);
    chip('WEST INDIES 137/6 · TARGET 156', 540, 926, { bg: CR, fg: G, font: IF(800, 26), h: 48, a: fade(t, t19 + 0.4) });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* side view under lights: bowler and batter, and how new the batter was */
  s4: t => { const S = TL.shot('s4'), d = S.dur, va = S.vo_at, tS = va + 0.55, tB = va + 2.35, t8 = va + 4.11; sideGround(t, { night: true, seed: 12 }); stumps(t);
    const ps = MOVES.idle(t, { seed: 2 }); ps.yaw = 1.1; ps.face.expr = 'determined'; ps.armR.sw = 0.5; ps.armR.el = 1.15; ps.handR = 'fist'; drawChar(STOKES, ps, 225, 1180, 1.1, { t });
    const [bx, by] = jointPos(STOKES, ps, 225, 1180, 1.1, 'wriR'); ball(bx + 8, by - 4 - Math.abs(Math.sin(t * 3.2)) * 70, 15, { rot: t * 7, col: WB, seam: SEAM });
    const bp = battingPose(t, 0, 0); drawChar(BRATH, bp, 700, 1180, 1.2, { t }); const [hx, hy] = jointPos(BRATH, bp, 700, 1180, 1.2, 'wriR'); bat(hx, hy, 0.35 + 0.05 * Math.sin(t * 5), 1.05);
    const k0 = pop(t, 0.1, 0.4); if (k0 > 0) withT(() => chip('AAKHRI OVER · 19 RUN CHAHIYE', 0, 0, { bg: RED, font: AF(46), h: 76, padX: 34 }), { x: 540, y: 274, s: k0 });
    const k1 = pop(t, tS, 0.4); if (k1 > 0) withT(() => { chip('BEN STOKES', 0, 0, { bg: ENG, font: AF(42), h: 64 }); chip('GENDBAAZ', 0, 56, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 22), h: 38, padX: 16 }); }, { x: 225, y: 596, s: k1 });
    const k2 = pop(t, tB, 0.4); if (k2 > 0) withT(() => { chip('CARLOS BRATHWAITE', 0, 0, { bg: MAR, fg: WIG, font: AF(42), h: 64 }); }, { x: 760, y: 566, s: k2 }); flash(t, tB, 0.18);
    card(pop(t, t8, 0.45), 540, 418, 880, 170, () => { text('27 SAAL · STRIKE PAR', 0, -46, { font: IF(800, 28), fill: TAN, ls: 3 }); text('SIRF 8VAAN T20 INTERNATIONAL', 0, 24, { font: AF(58), fill: AMB }); }, { stroke: WIG }); flash(t, t8, 0.18);
    header(); caption(4, t - 0.1, d - 0.1); },
  /* pitch map: four balls, four sixes, each to its own part of the ground */
  s5: t => { const S = TL.shot('s5'), d = S.dur, va = S.vo_at, L = [0.75, 2.6, 4.45, 6.25].map(x => va + x), tW = va + 7.53, cx = 540, cy = 815, FL = 0.75;
    const LAND = [[128, 1085], [395, 398], [690, 398], [76, 690]], LAB = [['BACKWARD SQUARE LEG', 262, 1152], ['LONG-ON', 262, 398], ['LONG-OFF', 828, 398], ['MIDWICKET', 118, 754]], NEED = ['19 RUN CHAHIYE', '13 RUN CHAHIYE', '7 RUN CHAHIYE', 'SCORE BARABAR!', 'WEST INDIES 161/6'];
    const n = L.filter(l => t >= l).length, won = t >= tW; stripes(t * 30); tint('rgba(4,20,14,0.4)');
    shake(t, n ? L[n - 1] : -9, 0.35, 13, () => { groundTop(cx, cy, 420, 365, { pl: 250, pw: 70 }); const b0 = [cx + 12, cy - 112], bt = [cx - 4, cy + 86];
      [[-200, 120], [-280, -60], [-150, -230], [170, -240], [290, -40], [230, 190], [40, 290], [-60, -20], [110, 40]].forEach(([dx, dy]) => dot(cx + dx, cy + dy, ENG, { r: 11, ring: '#dfe9f2' }));
      dot(cx - 2, cy + 152, ENG, { r: 12, ring: '#dfe9f2' }); dot(b0[0], b0[1] - 18, ENG, { r: 15, label: n === 0 ? 'STOKES' : '' }); dot(cx - 44, cy - 104, MAR, { r: 13, ring: WIG }); dot(bt[0], bt[1], MAR, { r: 18, ring: WIG, label: n === 0 ? 'BRATHWAITE' : '' });
      for (let i = 0; i < 4; i++) { const h = L[i] - FL, [lx, ly] = LAND[i];
        if (t >= L[i]) { C.beginPath(); C.moveTo(bt[0], bt[1]); C.lineTo(lx, ly); C.setLineDash([12, 10]); C.strokeStyle = 'rgba(255,183,3,0.85)'; C.lineWidth = 5; C.stroke(); C.setLineDash([]); }
        if (t >= h - 0.35 && t < h) ballFly(t, h - 0.35, 0.35, b0, [bt[0] + 8, bt[1] - 12], { r: 10, n: 4, col: WB });
        else if (t >= h && t < L[i]) { const u = (t - h) / FL, gx = lerp(bt[0], lx, u), gy2 = lerp(bt[1], ly, u), r = 10 + Math.sin(u * Math.PI) * 17; if (u < 0.2) FX.glow(bt[0], bt[1], 90, '255,255,220', 0.8 * (1 - u / 0.2));
          C.globalAlpha = 0.25; C.beginPath(); C.ellipse(gx, gy2, 12, 7, 0, 0, TAU); C.fillStyle = '#04140e'; C.fill(); C.globalAlpha = 1; ball(gx, gy2 - Math.sin(u * Math.PI) * 70, r, { rot: t * 14, col: WB, seam: SEAM }); } }
      for (let i = 0; i < 4; i++) if (t >= L[i]) { const u = t - L[i], [lx, ly] = LAND[i]; if (u < 0.5) { circle(lx, ly, 30 + u * 220); fillPath(null, `rgba(255,183,3,${1 - u / 0.5})`, 9); } FX.sparks(t, { x: lx, y: ly, t0: L[i], n: 22 });
        sixBadge(lx, ly, 38, pop(t, L[i], 0.35)); chip(LAB[i][0], LAB[i][1], LAB[i][2], { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(800, 22), h: 40, padX: 16, a: fade(t, L[i] + 0.1, 0.2) }); } });
    for (let i = 0; i < 4; i++) flash(t, L[i], 0.2);
    card(1, 540, 290, 980, 118, () => { text(NEED[won ? 4 : n], -456, 5, { font: AF(n === 3 && !won ? 62 : 58), fill: n >= 3 ? AMB : CR, align: 'left' });
      for (let i = 0; i < 4; i++) { const x = 196 + i * 78; if (i < n) sixBadge(x, 0, 32, 1 + 0.4 * clamp(1 - (t - L[i]) / 0.25)); else { circle(x, 0, 30); fillPath('#16241d', '#3b5a4e', 4); text(String(i + 1), x, 3, { font: AF(34), fill: '#6f8a7e' }); } } }, { bg: '#0b1410', stroke: won ? WIG : '#2a3a33', lw: 6 });
    if (n === 3 && !won) chip('ENGLAND 155 · WEST INDIES 155', 540, 596, { bg: AMB, fg: G, font: AF(42), h: 68, a: fade(t, L[2] + 0.2, 0.2) });
    if (won) { shake(t, tW, 0.45, 16, () => ribbon('WEST INDIES CHAMPION!', 592, ease('elastic', (t - tW) / 0.8), { bg: MAR, fg: WIG, size: 84 })); flash(t, tW, 0.25, '242,194,48', 0.6); FX.confetti(t, { t0: tW, n: 130 });
      chip('4 WICKET SE JEET · 2 GEND BAAKI', 540, 706, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 28), h: 52, a: fade(t, tW + 0.3) }); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* character close-up: Brathwaite celebrates; the commentary call */
  s6: t => { const S = TL.shot('s6'), d = S.dur, va = S.vo_at, tC = va + 3.46, tQ1 = va + 4.94, tQ2 = va + 6.86; stripes(t * 40, true); tint('rgba(122,31,61,0.46)'); FX.glow(540, 1200, 720, '242,194,48', 0.24);
    drawChar(BRATH, MOVES.celebrate(t, { yaw: 0.1 }), 540, 1680, 1.6, { t }); footPanel(WIG);
    plate('CARLOS BRATHWAITE', 'NAABAAD 34 · SIRF 10 GEND', WIG, 310, pop(t, 0.12, 0.45));
    chip('1 CHAUKA · 4 CHHAKKE', 540, 420, { bg: CR, fg: G, font: AF(38), h: 60, a: fade(t, va + 1.3) });
    chip('COMMENTARY · IAN BISHOP', 300, 486, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 28), h: 54, a: fade(t, tC) });
    shake(t, tQ2, 0.35, 12, () => callBox(t, tQ1, tQ2, 715)); flash(t, tQ2, 0.22); if (t > tQ2) FX.confetti(t, { t0: tQ2, n: 90 });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* newspaper + the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at; stripes(t * 20);
    paper(t, 0.1, { y: 500, mast: 'KAHANI TIMES', date: 'KOLKATA · 3 APRIL 2016', head: ['WEST INDIES', 'CHAMPION!'], sub: 'WORLD T20 DO BAAR JEETNE WALI PEHLI TEAM', hsize: 96, rot: -0.03 });
    chip('BRATHWAITE: "BEN STOKES IS AN ABSOLUTE LEGEND"', 540, 852, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 27), h: 56, a: fade(t, 0.9) });
    text('AAPKA SABSE YAADGAAR', 540, 990, { font: AF(70), fill: CR, a: fade(t, va + 0.2), shadow: 'rgba(0,0,0,0.4)' });
    const kq = pop(t, va + 1.3, 0.4); if (kq > 0) withT(() => text('AAKHRI OVER?', 0, 0, { font: AF(112), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }), { x: 540, y: 1104, s: kq * (1 + 0.03 * Math.sin(t * 9)) }); },
    { q: 'SABSE YAADGAAR AAKHRI OVER?', next: 'BRADMAN KI AAKHRI TEST PARI' }),
};
window.drawCover = () => { coverBase('REMEMBER THE NAME!', '4 GEND · 4 CHHAKKE', 'WORLD T20 FINAL 2016 · KOLKATA', { s1: 100, s2: 112, band: MAR, c1: WIG, c2: '#fff' });
  text('19', 540, 1180, { font: AF(620), fill: 'rgba(242,194,48,0.15)' }); FX.glow(540, 1180, 540, '255,210,140', 0.18);
  chip('AAKHRI OVER · 19 RUN CHAHIYE THE', 540, 668, { bg: 'rgba(5,24,17,0.9)', fg: AMB, font: AF(46), h: 78 });
  for (let i = 0; i < 4; i++) sixBadge(210 + i * 220, 820, 70, 1);
  drawChar(BRATH, MOVES.celebrate(0.35, { yaw: 0.1 }), 540, 1592, 1.34, { t: 0 });
  chip('CARLOS BRATHWAITE · 10 GEND MEIN 34*', 540, 1648, { bg: RED, font: AF(42), h: 74 }); coverFoot(); };
ckBoot();
