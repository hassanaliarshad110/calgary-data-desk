/* CRICKET KAHANI — 1877 and 1977: the first Test and the Centenary Test (both Australia v England at the Melbourne Cricket Ground), both won by Australia by 45 runs. Vertical 1080x1920.
   Players are stylised figures in plain cream whites; cap colours only tell the two sides apart (they are not the teams' real caps). No footage, photos, crests or logos. */
const AUSG = '#E3B23C', AUSD = '#0F4D2E', ENGN = '#1c2c5c', ENGL = '#b9c6f2', CREAM = '#efe6cf', SEP = '#5b4628', SEPD = '#3a2a16', PINK = '#ff5fa2', KIT = '#f3eedf';
const whites = (cap, o = {}) => person(Object.assign({ top: { type: 'shirt', color: KIT, sleeve: 'long' }, bottom: { type: 'pants', color: KIT }, shoes: '#efe9d8', hat: cap ? { type: 'cap', color: cap } : undefined }, o));
const BANN = whites('#27406b', { name: 'Bannerman', height: 440, skin: '#e2b48f', hair: { style: 'short', color: '#3a2616' }, beard: 'full', beardColor: '#3a2616' });
const OLD1 = whites('#27406b', { name: 'Fielder', height: 430, skin: '#e6bd9a', hair: { style: 'short', color: '#2a1c12' }, beard: 'mustache', beardColor: '#2a1c12' });
const OLD2 = whites('#7a1f1f', { name: 'Bowler', height: 440, skin: '#edc7a6', hair: { style: 'short', color: '#4a321c' }, beard: 'mustache', beardColor: '#4a321c' });
const LILL = whites(null, { name: 'Lillee', height: 470, build: 'muscular', skin: '#e3b68f', hair: { style: 'side', color: '#1c1410' }, beard: 'mustache', beardColor: '#1c1410' });
const RAND = whites(ENGN, { name: 'Randall', height: 440, build: 'slim', skin: '#efc9ab', hair: { style: 'short', color: '#4a321c' } });
/* a moment inside a shot: fraction f of its voice line (0 = first word, 1 = last word) */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };

/* ---------- this episode's own drawing ---------- */
function band(str, y, k, { bg = RED, fg = '#fff', size = 84, x = 540, r = 0 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 96; rr(-w / 2, -size * 0.7, w, size * 1.4, 20); fillPath(bg); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k, r }); }
function sepia(a = 0.22) { tint(`rgba(112,78,30,${a})`); }
function topShade(a = 0.72) { C.fillStyle = grad(0, 0, 0, 330, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 330); }
/* a year on a plate: old = aged paper (1877), otherwise a lit board (1977) */
function yearPlate(str, x, y, k, { old = false, size = 150, w = 420, h = 210 } = {}) { if (k <= 0) return; withT(() => { rr(-w / 2, -h / 2, w, h, 26); fillPath(old ? CREAM : '#0b1410', old ? SEP : AMB, 8);
    if (old) { C.fillStyle = 'rgba(91,70,40,0.25)'; C.fillRect(-w / 2 + 24, -h / 2 + 22, w - 48, 4); C.fillRect(-w / 2 + 24, h / 2 - 26, w - 48, 4); }
    text(str, 0, 8, { font: AF(size), fill: old ? SEPD : AMB }); }, { x, y, s: k, r: old ? -0.03 : 0.03 }); }
/* both innings of each side added up, and the gap between the two totals */
function sumCard(k, x, y, title, a, b, k45, { stroke = AMB, tcol = TAN } = {}) { card(k, x, y, 960, 250, () => {
    text(title, -440, -88, { font: IF(800, 26), fill: tcol, align: 'left', ls: 2 });
    [['AUSTRALIA', AUSG, a, -22], ['ENGLAND', ENGL, b, 52]].forEach(([lab, col, [sum, tot], yy]) => { text(lab, -440, yy, { font: IF(800, 28), fill: col, align: 'left' });
      text(sum, -252, yy + 2, { font: AF(48), fill: CR, align: 'left' }); text('= ' + tot, 44, yy + 2, { font: AF(52), fill: AMB, align: 'left' }); });
    C.fillStyle = '#22322b'; C.fillRect(226, -100, 3, 200);
    if (k45 > 0) withT(() => { text('45', 0, -10, { font: AF(128), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); text('RUN KA FARQ', 0, 76, { font: IF(800, 22), fill: CR, ls: 2 }); }, { x: 352, y: 0, s: k45 }); }, { bg: '#0b1410', stroke, lw: 6 }); }
/* a plain old pavilion: timber stand, pitched roof, flagpole */
function pavilion(x, y, w, t) { C.fillStyle = '#6b5234'; C.fillRect(x - w / 2, y - 70, w, 70); C.beginPath(); C.moveTo(x - w / 2 - 22, y - 70); C.lineTo(x, y - 136); C.lineTo(x + w / 2 + 22, y - 70); C.closePath(); fillPath('#4a3822');
  C.fillStyle = '#d9c9a1'; for (let i = 0; i < 6; i++) C.fillRect(x - w / 2 + 16 + i * (w - 32) / 6, y - 56, (w - 32) / 6 - 10, 34);
  C.fillStyle = '#3a2a16'; C.fillRect(x - 3, y - 216, 6, 82); C.beginPath(); C.moveTo(x + 3, y - 214); C.lineTo(x + 62 + Math.sin(t * 5) * 6, y - 200); C.lineTo(x + 3, y - 184); C.closePath(); fillPath('#b3202a'); }
function tree(x, y, s) { C.fillStyle = '#4b3a22'; C.fillRect(x - 5 * s, y - 40 * s, 10 * s, 40 * s); circle(x, y - 66 * s, 36 * s); fillPath('#5f6b3a'); circle(x - 22 * s, y - 48 * s, 24 * s); fillPath('#66733f'); circle(x + 22 * s, y - 50 * s, 26 * s); fillPath('#566336'); }
/* where a line from p0 at `deg` (clockwise from straight up) meets an ellipse */
function onRope(p0, deg, cx, cy, rx, ry, f = 1) { const a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), px = (p0[0] - cx) / rx, py = (p0[1] - cy) / ry, qx = dx / rx, qy = dy / ry;
  const A = qx * qx + qy * qy, B = 2 * (px * qx + py * qy), K = px * px + py * py - 1, s = (-B + Math.sqrt(B * B - 4 * A * K)) / (2 * A); return [p0[0] + dx * s * f, p0[1] + dy * s * f]; }

const DRAW_FN = {
  /* hook: two years, one result */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, 0.355), tE = VR(0, 0.55), tN = VR(0, 0.62); stripes(t * 110); tint('rgba(4,20,14,0.58)'); FX.speedLines(t, { cx: 540, cy: 640, n: 40, a: 0.1, inner: 520 });
    band('100 SAAL KA FAASLA', 262, pop(t, 0.03, 0.4), { bg: RED, size: 76 });
    yearPlate('1877', 285, 520, pop(t, 0.12, 0.4), { old: true }); yearPlate('1977', 795, 520, pop(t, tB, 0.4));
    const ke = pop(t, tE, 0.4); if (ke > 0) withT(() => { circle(0, 0, 60); fillPath(AMB, CR, 6); text('=', 0, 0, { font: AF(96), fill: G }); }, { x: 540, y: 520, s: ke });
    [[285, tN, TAN], [795, tN + 0.16, AMB]].forEach(([x, tt, st]) => card(pop(t, tt, 0.4), x, 800, 440, 250, () => { text('AUSTRALIA JEETA', 0, -80, { font: IF(800, 30), fill: TAN, ls: 2 });
      text('45', -70, 26, { font: AF(150), fill: AMB }); text('RUN', 100, 4, { font: AF(64), fill: CR }); text('SE', 100, 62, { font: IF(800, 30), fill: TAN }); }, { bg: '#0b1410', stroke: st, lw: 6 }));
    flash(t, tN, 0.2); stamp('NATEEJA: BILKUL EK JAISA!', 540, 1050, t, tN + 0.45, { col: AMB, size: 68, r: -0.03, bg: 'rgba(5,24,17,0.95)' });
    chip('MELBOURNE CRICKET GROUND · AUSTRALIA vs ENGLAND', 540, 1190, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 26), h: 50, a: fade(t, tN + 0.8) });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, 1877: a small ground, a thin crowd, the match now counted as Test no. 1 */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tV = VR(1, 0.42), tF = VR(1, 0.75); const gy = wideGround(t, { night: false, rows: 3, y0: 880, seed: 21, fill: 0.5, sky: ['#d8c79c', '#f1e3bd'] });
    pavilion(150, 850, 200, t); tree(400, 850, 0.9); tree(1000, 850, 1.5); tree(840, 850, 1.05); tree(690, 850, 0.8);
    [[215, gy + 110, 0.36, 3], [870, gy + 120, 0.36, 5], [105, gy + 200, 0.42, 7], [975, gy + 200, 0.42, 9]].forEach(([x, y, s, sd]) => { const p = MOVES.idle(t, { seed: sd }); p.yaw = x < 540 ? 0.5 : -0.5; drawChar(OLD1, p, x, y, s, { t }); });
    for (let k = -1; k <= 1; k++) { C.fillStyle = CREAM; C.fillRect(538 + k * 9, gy + 6, 4, 26); }
    const pb = battingPose(t, 0, 0, 0.5); drawChar(BANN, pb, 506, gy + 84, 0.34, { t }); const [hx, hy] = jointPos(BANN, pb, 506, gy + 84, 0.34, 'wriR'); bat(hx + 2, hy, -2.4, 0.28);
    sepia(0.26); topShade();
    dateCard('15 MARCH 1877', 'MELBOURNE CRICKET GROUND', '', t, { y: 340, t0: 0.15, t1: VR(1, 0.25), size: 112 });
    vsChips('AUSTRALIA', AUSG, 'ENGLAND', ENGN, 612, pop(t, tV, 0.45), { fa: AUSD, mid: SEPD });
    const kf = pop(t, tF, 0.45); if (kf > 0) withT(() => { chip('AAJ KI GINTI MEIN', 0, -66, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 26), h: 48 }); chip('TEST MATCH No. 1', 0, 8, { bg: AMB, fg: G, font: AF(64), h: 94, padX: 40 }); }, { x: 540, y: 760, s: kf }); flash(t, tF, 0.18);
    chip('CAPTAIN: DAVE GREGORY · JAMES LILLYWHITE', 540, 1122, { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(800, 25), h: 48, a: fade(t, tF + 0.5) });
    chip('US MATCH MEIN 1 OVER = 4 GEND', 540, 1178, { bg: CREAM, fg: SEPD, font: IF(800, 25), h: 48, a: fade(t, tF + 0.8) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* character close-up: Bannerman's 165, then the ball on the finger */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tC0 = VR(2, 0.1), tC1 = VR(2, 0.37), tH = VR(2, 0.42), tI = VR(2, 0.76), tR = VR(2, 0.88), gy = 1120, cs = 0.98, bx = 250;
    sideGround(t, { night: false, seed: 14, gy, rows: 4, y0: 690, sky: ['#d8c79c', '#f1e3bd'], fill: 0.5 });
    const hurt = t >= tI, kc = clamp((t - tC0) / (tC1 - tC0)), runs = Math.round(165 * ease('out', kc)), HIT = [0, 1, 2, 3, 4].map(j => tC0 + 0.15 + j * (tC1 - tC0 - 0.15) / 5);
    const sw = HIT.reduce((m, h) => Math.max(m, clamp(1 - Math.abs(t - h) / 0.16)), 0);
    let p; if (hurt) { p = MOVES.idle(t, { seed: 3 }); p.yaw = 0.8; p.lean = 0.14; p.face.expr = 'sad'; p.armR.sw = 0.95; p.armR.el = 1.7; p.armL.sw = 0.8; p.armL.el = 1.5; p.head.pitch = 0.2; bat(bx + 190, gy - 6, 1.42, 0.8); }
    else { p = battingPose(t, sw, 0, 1.2); p.face.expr = sw > 0.3 ? 'determined' : 'neutral'; }
    drawChar(BANN, p, bx, gy, cs, { t }); if (!hurt) { const [hx, hy] = jointPos(BANN, p, bx, gy, cs, 'wriR'); bat(hx + 6, hy, -(2.5 - sw * 2.2), 0.8); }
    HIT.forEach((h, j) => { ballFly(t, h - 0.26, 0.26, [1140, 930], [bx + 130, 965], { r: 15 }); ballFly(t, h, 0.6, [bx + 130, 965], [1130, 600 - j * 22], { arc: 110, r: 15, e: 'out' }); });
    ballFly(t, tI - 0.28, 0.28, [1140, 900], [bx + 96, 905], { r: 15 }); FX.impactStar(t, { x: bx + 104, y: 900, t0: tI, size: 0.8, word: '' }); flash(t, tI, 0.22, '200,40,40', 0.3);
    sepia(0.2); topShade();
    band('CHARLES BANNERMAN', 268, pop(t, 0.05, 0.4), { bg: AUSG, fg: AUSD, size: 70 });
    card(pop(t, 0.2, 0.45), 540, 428, 960, 190, () => { text(String(runs), -330, 8, { font: AF(170), fill: kc >= 1 ? AMB : CR }); text('RUN', -196, -30, { font: AF(46), fill: TAN, align: 'left' });
      text('AUSTRALIA KI PEHLI PARI: 245', 440, -58, { font: IF(800, 26), fill: TAN, align: 'right', ls: 1 });
      text('TEST KA PEHLA SHATAK', 440, 4, { font: AF(56), fill: AMB, align: 'right', a: fade(t, tH, 0.2) });
      text('TEST KI PEHLI GEND BHI INHONE KHELI · 18 CHAUKE', 440, 62, { font: IF(700, 21), fill: CR, align: 'right', a: fade(t, tH + 0.4) }); }, { bg: '#0b1410', stroke: kc >= 1 ? AMB : '#2a3a33', lw: 6 });
    flash(t, tH, 0.18);
    const ks = pop(t, tH + 0.55, 0.45); if (ks > 0) withT(() => { box(0, 0, 560, 150, { bg: 'rgba(5,24,17,0.9)' }); text('TEAM KE 245 MEIN SE 165', 0, -42, { font: IF(800, 26), fill: CR });
      rr(-250, -12, 500, 34, 12); fillPath('#22322b'); rr(-250, -12, 500 * 0.673 * ease('out', clamp((t - tH - 0.7) / 0.6)), 34, 12); fillPath(AMB); text('67.3% · WISDEN: AAJ BHI RECORD', 0, 50, { font: IF(900, 26), fill: AMB }); }, { x: 740, y: 640, s: ks });
    const ki = pop(t, tI, 0.35); if (ki > 0) withT(() => { chip('UNGLI PAR GEND LAGI', 0, 0, { bg: RED, font: AF(48), h: 78, padX: 30 }); chip('GENDBAAZ: GEORGE ULYETT', 0, 66, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 24), h: 44 }); }, { x: 740, y: 800, s: ki });
    stamp('RETIRED HURT', 740, 1000, t, tR, { col: RED, size: 80, r: -0.05, bg: CREAM });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* scoreboard, 1877: the chase that fell short, then the two sides added up */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tT = VR(3, 0.2), tO = VR(3, 0.46), tS = VR(3, 0.62), tW = VR(3, 0.8); stripes(t * 26); tint('rgba(58,40,14,0.5)');
    band('CHAUTHI PARI · ENGLAND', 268, pop(t, 0.05, 0.4), { bg: SEP, fg: CR, size: 60 });
    shake(t, tO, 0.3, 12, () => board('MELBOURNE · MARCH 1877', [['JEET KE LIYE CHAHIYE', '154', { t0: tT, lsize: 32 }], ['ENGLAND', '108 ALL OUT', { t0: tO, col: '#ff7b7b', vsize: 58 }], ['TOM KENDALL (AUS)', '7/55', { t0: tO + 0.45, lsize: 32 }]], t, 0.15, { y: 336, rowH: 96 }));
    flash(t, tO, 0.16, '200,40,40', 0.3);
    sumCard(pop(t, tS, 0.45), 540, 896, '1877 · DONO PARIYAN JOD KAR', ['245 + 104', 349], ['196 + 108', 304], pop(t, tW, 0.4), { stroke: TAN });
    flash(t, tW, 0.2); stamp('AUSTRALIA 45 RUN SE JEETA', 540, 1128, t, tW + 0.3, { col: AMB, size: 62, r: -0.025, bg: 'rgba(5,24,17,0.95)' });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* newspaper montage over a full, colourful ground: a hundred years on */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tM = VR(4, 0.56), tC = VR(4, 0.8); wideGround(t, { night: false, rows: 7, y0: 600, seed: 41, fill: 1 }); tint('rgba(4,20,14,0.38)'); topShade();
    band('100 SAAL BAAD', 268, pop(t, 0.05, 0.4), { bg: RED, size: 84 });
    paper(t, 0.25, { y: 572, mast: 'KAHANI TIMES', date: 'MELBOURNE · 12–17 MARCH 1977', head: ['MARCH 1977'], sub: 'PEHLE TEST KE 100 SAAL POORE', hsize: 100, rot: -0.03 });
    paper(t, tM, { x: 560, y: 938, w: 760, mast: 'KAHANI TIMES', date: 'MELBOURNE CRICKET GROUND', head: ['WAHI MAIDAN,', 'WAHI TEAMEIN'], sub: 'AUSTRALIA vs ENGLAND', hsize: 64, rot: 0.03, from: -1 }); flash(t, tM + 0.3, 0.16);
    flash(t, tC, 0.18); stamp('CENTENARY TEST', 540, 742, t, tC, { col: AMB, size: 104, r: -0.05, bg: 'rgba(5,24,17,0.96)' });
    chip('CAPTAIN: GREG CHAPPELL (AUS) · TONY GREIG (ENG)', 540, 1236, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 25), h: 48, a: fade(t, tC + 0.35) });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* pitch map from above: the chase of 463 — Randall's runs, Lillee's wickets */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tR0 = VR(5, 0.27), tR1 = VR(5, 0.61), tL0 = VR(5, 0.67), tL1 = VR(5, 0.96), cx = 540, cy = 772, rx = 440, ry = 268, pl = 210; stripes(t * 24); tint('rgba(4,20,14,0.5)');
    band('TARGET: 463', 268, pop(t, 0.04, 0.4), { bg: RED, size: 84 });
    groundTop(cx, cy, rx, ry, { pl, pw: 60 }); const bt = [cx, cy + pl / 2 - 42], bw = [cx, cy - pl / 2 + 38];
    [[-0.62, -0.5], [0.6, -0.55], [-0.86, 0.1], [0.84, 0.05], [-0.5, 0.62], [0.52, 0.66], [-0.2, -0.86], [0.24, -0.84]].forEach(([u, v]) => dot(cx + u * rx * 0.86, cy + v * ry * 0.86, AUSG, { r: 11, ring: AUSD }));
    const kr = clamp((t - tR0) / (tR1 - tR0)), runs = Math.round(174 * ease('out', kr)), ANG = [40, -65, 112, -122, 14, 152, -30, 82, -150, 60, -96, 130];
    ANG.forEach((deg, i) => { const ts = tR0 + (tR1 - tR0) * i / ANG.length; if (t < ts) return; const u = ease('out', (t - ts) / 0.35), p1 = onRope(bt, deg, cx, cy, rx, ry, 0.97);
      C.save(); C.setLineDash([10, 12]); C.lineWidth = 5; C.strokeStyle = 'rgba(255,183,3,0.7)'; C.beginPath(); C.moveTo(bt[0], bt[1]); C.lineTo(lerp(bt[0], p1[0], u), lerp(bt[1], p1[1], u)); C.stroke(); C.restore(); if (u >= 1) { circle(p1[0], p1[1], 9); fillPath(AMB, CR, 3); } });
    const kl = clamp((t - tL0) / (tL1 - tL0)), nW = t < tL0 ? 0 : Math.min(11, 1 + Math.floor(kl * 10.999)), tw = tL0 + (nW - 1) * (tL1 - tL0) / 11;
    if (t >= tL0 - 0.3) { const ph = ((t - tL0 + 0.3) % ((tL1 - tL0) / 11 || 1)) / ((tL1 - tL0) / 11 || 1); if (t < tL1 + 0.1) ball(lerp(bw[0], bt[0], ph), lerp(bw[1], bt[1], ph), 9); }
    dot(bw[0], bw[1], AUSG, { r: 16, ring: AUSD, label: 'LILLEE' }); dot(bt[0], bt[1], KIT, { r: 18, ring: ENGN }); text('RANDALL', bt[0], bt[1] + 44, { font: IF(800, 24), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
    if (nW > 0 && t - tw < 0.25) { FX.glow(bt[0], bt[1], 90, '255,90,90', 0.6 * (1 - (t - tw) / 0.25)); }
    card(pop(t, tR0 - 0.35, 0.45), 540, 410, 960, 150, () => { text('DEREK RANDALL (ENGLAND)', -440, -38, { font: IF(800, 26), fill: TAN, align: 'left', ls: 2 }); text(`${runs} RUN`, -440, 26, { font: AF(72), fill: kr >= 1 ? AMB : CR, align: 'left' });
      chip('MAN OF THE MATCH', 268, 4, { bg: AMB, fg: G, font: IF(900, 26), h: 54, a: fade(t, tR1 + 0.1) }); }, { bg: '#0b1410', stroke: kr >= 1 ? AMB : '#2a3a33', lw: 6 });
    card(pop(t, tL0 - 0.35, 0.45), 540, 1124, 960, 132, () => { text('DENNIS LILLEE (AUSTRALIA) · 6/26 + 5/139', -440, -38, { font: IF(800, 24), fill: TAN, align: 'left', ls: 1 });
      for (let i = 0; i < 11; i++) { const x = -416 + i * 52 + (i >= 6 ? 18 : 0), on = i < nW; if (on) ball(x, 22, 21 * (1 + 0.35 * clamp(1 - (t - (tL0 + i * (tL1 - tL0) / 11)) / 0.2))); else { circle(x, 22, 20); fillPath('rgba(5,24,17,0.6)', 'rgba(216,188,133,0.35)', 3); } }
      text(`${nW} WICKET`, 440, 20, { font: AF(56), fill: nW >= 11 ? AMB : CR, align: 'right' }); }, { bg: '#0b1410', stroke: nW >= 11 ? AMB : '#2a3a33', lw: 6 });
    if (nW >= 11) flash(t, tL0 + 10 * (tL1 - tL0) / 11, 0.16);
    header(); caption(5, t - 0.1, d - 0.1); },
  /* scoreboard reveal: 1977 added up, then 1877 beside it — the same gap */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tB = VR(6, 0.44), tC = VR(6, 0.58), t45 = VR(6, 0.72); stripes(t * 30); tint('rgba(4,20,14,0.52)');
    band('ENGLAND 417 PAR OUT', 268, pop(t, 0.05, 0.4), { bg: ENGN, size: 72 });
    chip('AAKHRI WICKET: ALAN KNOTT · LBW B LILLEE', 540, 356, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 26), h: 50, a: fade(t, 0.5) });
    shake(t, t45, 0.3, 12, () => { sumCard(pop(t, tB, 0.45), 540, 548, '1977 · CENTENARY TEST', ['138 + 419/9d', 557], ['95 + 417', 512], pop(t, t45, 0.4), { stroke: AMB });
      sumCard(pop(t, tC, 0.45), 540, 832, '1877 · PEHLA TEST', ['245 + 104', 349], ['196 + 108', 304], pop(t, t45 + 0.12, 0.4), { stroke: TAN }); });
    flash(t, t45, 0.2); stamp('PHIR WAHI 45 RUN!', 540, 1070, t, t45 + 0.3, { col: AMB, size: 100, r: -0.04, bg: 'rgba(5,24,17,0.95)' });
    chip('WAHI TEAM JEETI · WAHI MAIDAN · WAHI FARQ', 540, 1206, { bg: RED, font: AF(38), h: 64, a: fade(t, t45 + 0.55) }); FX.confetti(t, { t0: t45 + 0.3, n: 90 });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* three dates on one line, the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, L = tEnd - va, tQ = va + L * 0.6, y = 720, X = [170, 540, 910];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#14213f'], [0.45, '#3a2a57'], [0.8, '#0e3b2c'], [1, '#0a2a20']]); C.fillRect(0, 0, 1080, 1920); floodlight(56, 470, 0.5, t, 1); floodlight(1024, 470, 0.5, t, 1); topShade(0.5);
    const k2 = pop(t, va + 0.05, 0.4); if (k2 > 0) withT(() => text('2027', 0, 0, { font: AF(150), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }), { x: 540, y: 318, s: k2 });
    chip('150 SAAL KA TEST · 11–15 MARCH 2027', 540, 438, { bg: AMB, fg: G, font: AF(40), h: 68, a: fade(t, va + L * 0.3) });
    chip('MELBOURNE CRICKET GROUND · DIN-RAAT KA TEST', 540, 508, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 25), h: 48, a: fade(t, va + L * 0.17) });
    const kt = ease('out', (t - va - 0.3) / 0.8); rr(X[0], y - 6, X[2] - X[0], 12, 6); fillPath('rgba(5,24,17,0.7)'); rr(X[0], y - 6, (X[2] - X[0]) * kt, 12, 6); fillPath(AMB);
    [['1877', '45 RUN'], ['1977', '45 RUN'], ['2027', '?']].forEach(([yr, res], i) => { const a = clamp((kt - i * 0.4) * 6); if (a <= 0) return; C.save(); C.globalAlpha = a;
      if (i < 2) dot(X[i], y, i ? AMB : CREAM, { r: 22, ring: i ? CR : SEP }); else { FX.glow(X[i], y, 90 + 12 * Math.sin(t * 6), '255,95,162', 0.55); ball(X[i], y, 30, { rot: t * 2, col: PINK, seam: '#2a1c14' }); }
      text(yr, X[i], y - 74, { font: AF(60), fill: CR, shadow: 'rgba(0,0,0,0.5)' });
      if (i < 2) chip(res, X[i], y + 78, { bg: '#0b1410', fg: AMB, font: AF(40), h: 62, padX: 22 }); else withT(() => chip(res, 0, 0, { bg: PINK, fg: '#fff', font: AF(64), h: 84, padX: 34 }), { x: X[i], y: y + 84, s: 1 + 0.1 * Math.sin(t * 7) }); C.restore(); });
    text('100 SAAL', (X[0] + X[1]) / 2, y - 30, { font: IF(800, 22), fill: TAN, a: fade(t, va + 0.9) }); text('50 SAAL', (X[1] + X[2]) / 2, y - 30, { font: IF(800, 22), fill: TAN, a: fade(t, va + 1.2) });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => text('IS BAAR FARQ KITNA?', 0, 0, { font: AF(98), fill: CR, shadow: 'rgba(0,0,0,0.45)' }), { x: 540, y: 950, s: kq * (1 + 0.025 * Math.sin(t * 9)) });
    [['45 SE KAM', 215], ['PHIR 45!', 540], ['45 SE ZYADA', 865]].forEach(([s, x], i) => { const k = pop(t, tQ + 0.35 + i * 0.12, 0.35); if (k > 0) withT(() => chip(s, 0, 0, { bg: i === 1 ? AMB : CR, fg: G, font: AF(40), h: 70, padX: 24 }), { x, y: 1064, s: k }); });
    chip('COMMENT MEIN BATAIYE', 540, 1156, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 28), h: 54, a: fade(t, va + L * 0.82) }); },
    { q: '2027: FARQ KITNA?', next: 'JONTY RHODES KI UDAAN' }),
};
window.drawCover = () => { coverBase('1877 = 1977', '100 SAAL, WAHI NATEEJA', 'PEHLA TEST · CENTENARY TEST · MELBOURNE', { s1: 124, s2: 96, band: RED, c1: '#fff', c2: AMB });
  FX.glow(540, 860, 560, '255,210,140', 0.22); text('45', 540, 856, { font: AF(350), fill: AMB, shadow: 'rgba(0,0,0,0.45)' }); text('RUN SE JEET · DONO BAAR', 540, 1088, { font: AF(64), fill: CR });
  const pb = battingPose(0.4, 0.2, 0, 0.9); drawChar(BANN, pb, 250, 1660, 0.98, { t: 0 }); const [hx, hy] = jointPos(BANN, pb, 250, 1660, 0.98, 'wriR'); bat(hx + 6, hy, -2.1, 0.86);
  const pl = MOVES.thumbsUp(0.6, { seed: 3 }); pl.yaw = -0.25; pl.face.expr = 'happy'; drawChar(LILL, pl, 830, 1660, 0.95, { t: 0 });
  chip('1877', 250, 1166, { bg: CREAM, fg: SEPD, font: AF(46), h: 66, padX: 28 }); chip('1977', 830, 1166, { bg: '#0b1410', fg: AMB, font: AF(46), h: 66, padX: 28 });
  withT(() => { circle(0, 0, 54); fillPath(AMB, CR, 6); text('=', 0, 0, { font: AF(88), fill: G }); }, { x: 540, y: 1440 }); coverFoot(); };
ckBoot();
