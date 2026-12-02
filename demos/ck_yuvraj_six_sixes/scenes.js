/* CRICKET KAHANI — Yuvraj Singh's six sixes in an over (India v England, ICC World Twenty20, Kingsmead, Durban, 19 September 2007). Vertical 1080x1920.
   The argument with Flintoff is told only as Yuvraj's own account (label "YUVRAJ KE MUTABIQ"); no words of it are quoted or shown. */
const IND = '#2F8FE0', INDD = '#17569c', ENGN = '#1c2c5c', ENGR = '#c8202f', WB = '#f2f2ee', SEAM = '#8a8a80';
const YUVI = kitOf(IND, INDD, { name: 'Yuvraj', height: 455, skin: '#c98f62', hair: { style: 'short', color: '#17100b' } });
const FLINT = kitOf(ENGN, null, { name: 'Flintoff', height: 472, build: 'muscular', skin: '#efc9ab', hair: { style: 'short', color: '#cfa652' } });
const BROAD = kitOf(ENGN, null, { name: 'Broad', height: 478, build: 'slim', skin: '#f2d2b7', hair: { style: 'side', color: '#e0c06a' } });
const MASC = kitOf(ENGN, ENGN, { name: 'Mascarenhas', height: 440, skin: '#d9ad85', hair: { style: 'short', color: '#2a1c12' } });
const UMP = person({ name: 'Umpire', height: 440, skin: '#e3b68f', hair: { style: 'balding', color: '#8c8c8c' }, top: { type: 'shirt', color: '#f1efe6', sleeve: 'short' }, bottom: { type: 'pants', color: '#23272c' }, shoes: '#f2f2f2', hat: { type: 'cap', color: '#f1efe6' } });
/* seconds into a shot's voice line */
const VT = (i, sec) => TL.shot('s' + i).vo_at + sec;

/* ---------- this episode's own drawing ---------- */
function band(str, y, k, { bg = RED, fg = '#fff', size = 84, x = 540, r = 0 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 96; rr(-w / 2, -size * 0.7, w, size * 1.4, 20); fillPath(bg); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k, r }); }
/* a six: amber disc with a 6 (num = small ball number above it) */
function six(x, y, r, k, { num = 0, col = AMB, fg = G } = {}) { if (k <= 0) return; withT(() => { circle(0, 0, r); fillPath(col, CR, Math.max(3, r * 0.09)); text('6', 0, r * 0.08, { font: AF(r * 1.3), fill: fg });
    if (num) { circle(r * 0.78, -r * 0.78, r * 0.42); fillPath(G, CR, 3); text(String(num), r * 0.78, -r * 0.76, { font: IF(900, r * 0.5), fill: CR }); } }, { x, y, s: k }); }
/* an over as six tiles: v = '6', '4', '.' or '' (not bowled yet) */
function overTile(x, y, sz, v, k) { rr(x - sz / 2, y - sz / 2, sz, sz, sz * 0.18); fillPath('rgba(5,24,17,0.6)', 'rgba(216,188,133,0.3)', 3); if (k <= 0 || !v) return;
  withT(() => { rr(-sz / 2, -sz / 2, sz, sz, sz * 0.18); if (v === '6') { fillPath(AMB, CR, 4); text('6', 0, sz * 0.05, { font: AF(sz * 0.74), fill: G }); } else if (v === '4') { fillPath(CR, AMB, 4); text('4', 0, sz * 0.05, { font: AF(sz * 0.74), fill: G }); } else { fillPath('#13221b', '#3b5a4e', 3); circle(0, 0, sz * 0.09); fillPath('#7f9a8d'); } }, { x, y, s: k }); }
/* a wordless argument bubble: only punctuation, no words */
function spat(str, x, y, k, t, { col = CR, fg = RED, dir = 1, size = 92 } = {}) { if (k <= 0) return; const j = Math.sin(t * 38 + dir) * 5;
  withT(() => { C.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rad = i % 2 ? 96 : 128; C.lineTo(Math.cos(a) * rad * 1.25, Math.sin(a) * rad * 0.8); } C.closePath(); fillPath(col, G, 8);
    C.beginPath(); C.moveTo(dir * -30, 66); C.lineTo(dir * -96, 150); C.lineTo(dir * 26, 74); C.closePath(); fillPath(col, G, 8); C.beginPath(); C.moveTo(dir * -26, 66); C.lineTo(dir * 20, 72); C.strokeStyle = col; C.lineWidth = 12; C.stroke();
    text(str, 0, 6, { font: AF(size), fill: fg }); }, { x: x + j, y, s: k, r: dir * 0.05 }); }
/* dark foot of a close-up, so the caption sits on a calm area */
function foot(col) { C.fillStyle = '#0a2a20'; C.fillRect(0, 1470, 1080, 450); C.fillStyle = col; C.fillRect(0, 1466, 1080, 6); }
/* the six sixes on a top-down ground, drawn for a left-hander (leg side = screen right). a = degrees clockwise from straight down the ground */
const HITS = [[46, 'MIDWICKET KE UPAR'], [108, 'BACKWARD SQUARE LEG KE PAAR'], [-40, 'EXTRA COVER KE UPAR'], [-107, 'FULL TOSS · BACKWARD POINT KE UPAR'], [66, 'GHUTNE PAR · MIDWICKET KE UPAR'], [22, 'WIDE MID-ON KE UPAR']];
function mapGeo(cx, cy, rx, ry, pl) { const bt = [cx - 4, cy + pl / 2 - 46], bw = [cx + 10, cy - pl / 2 + 40];
  const land = (deg, f = 1.07) => { const a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), px = (bt[0] - cx) / rx, py = (bt[1] - cy) / ry, qx = dx / rx, qy = dy / ry;
    const A = qx * qx + qy * qy, B = 2 * (px * qx + py * qy), Cc = px * px + py * py - 1, s = (-B + Math.sqrt(B * B - 4 * A * Cc)) / (2 * A); return [bt[0] + dx * s * f, bt[1] + dy * s * f]; };
  return { bt, bw, land }; }
function sixMap(t, { cx = 540, cy = 866, rx = 468, ry = 310, pl = 226, times = null, sc = 1, labels = true, pulse = -1 } = {}) { const M = mapGeo(cx, cy, rx, ry, pl);
  groundTop(cx, cy, rx, ry, { pl, pw: 64 * sc });
  [[-0.62, -0.5], [0.6, -0.55], [-0.86, 0.1], [0.84, 0.05], [-0.5, 0.62], [0.52, 0.66], [-0.2, -0.86], [0.24, -0.84]].forEach(([u, v]) => dot(cx + u * rx * 0.86, cy + v * ry * 0.86, ENGN, { r: 11 * sc, ring: '#dfe6f5' }));
  dot(cx - 2, M.bt[1] + 44 * sc, ENGN, { r: 11 * sc, ring: '#dfe6f5' });
  HITS.forEach(([deg], i) => { const tl = times ? times[i] : -1e9; if (t < tl - 0.5) return; const p1 = M.land(deg), u = clamp((t - (tl - 0.5)) / 0.5);
    C.save(); C.setLineDash([10, 12]); C.lineWidth = 5 * sc; C.strokeStyle = 'rgba(255,183,3,0.75)'; C.beginPath(); C.moveTo(M.bt[0], M.bt[1]); C.lineTo(lerp(M.bt[0], p1[0], u), lerp(M.bt[1], p1[1], u)); C.stroke(); C.restore(); });
  dot(M.bw[0], M.bw[1], ENGN, { r: 16 * sc, ring: ENGR, label: labels ? 'BROAD' : '' }); dot(M.bt[0], M.bt[1], IND, { r: 18 * sc, ring: AMB });
  if (labels) text('YUVRAJ', M.bt[0] - 34, M.bt[1] + 2, { font: IF(800, 24), fill: CR, align: 'right', shadow: 'rgba(0,0,0,0.6)' });
  HITS.forEach(([deg], i) => { const tl = times ? times[i] : -1e9; const p1 = M.land(deg);
    if (times && t >= tl - 0.66 && t < tl - 0.5) ballFly(t, tl - 0.66, 0.16, M.bw, M.bt, { r: 9 * sc, n: 3, col: WB });
    if (times && t >= tl - 0.5 && t < tl) ballFly(t, tl - 0.5, 0.5, M.bt, p1, { r: 12 * sc, n: 5, col: WB, arc: 26, e: 'out' });
    if (t >= tl) { const u = t - tl; if (u < 0.5) { FX.glow(p1[0], p1[1], 90 + u * 120, '255,214,120', 0.7 * (1 - u / 0.5)); circle(p1[0], p1[1], 30 + u * 130); fillPath(null, `rgba(255,183,3,${1 - u / 0.5})`, 6); }
      const pu = pulse === i ? 0.16 * Math.max(0, Math.sin(t * 9)) : 0; six(clamp(p1[0], 44 * sc, 1080 - 44 * sc), p1[1], 32 * sc, (times ? 1 + 0.5 * clamp(1 - u / 0.25) : 1) + pu, { num: i + 1 }); } });
  return M; }

const DRAW_FN = {
  /* hook: one over, six balls, six sixes; then the argument that started it */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tG = VT(0, 0.69), tC = VT(0, 1.3), tB = VT(0, 2.89), tE = VT(0, 4.35), cx = 540, cy = 596, R = 210; stripes(t * 120); tint('rgba(4,20,14,0.56)'); FX.speedLines(t, { cx, cy, n: 46, a: 0.12, inner: 470 });
    band('EK OVER', 258, pop(t, 0.03, 0.4), { bg: IND, size: 92 });
    FX.glow(cx, cy, 330, '255,210,140', 0.16 + (t > tC ? 0.14 : 0));
    shake(t, tC, 0.35, 14, () => { const kn = pop(t, tG, 0.4); if (kn > 0) withT(() => { text('6', 0, 6, { font: AF(250), fill: t >= tC ? AMB : CR, shadow: 'rgba(0,0,0,0.4)' }); }, { x: cx, y: cy - 14, s: kn });
      text(t >= tC ? 'CHHAKKE' : 'GEND', cx, cy + 118, { font: IF(900, 34), fill: t >= tC ? AMB : TAN, ls: 5, a: fade(t, tG + 0.1, 0.2) });
      for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * TAU / 6 + 0.12 * Math.sin(t * 0.8), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, kb = pop(t, tG + i * 0.06, 0.3), ts = tC + i * 0.09;
        if (kb <= 0) continue; if (t < ts) ball(x, y, 56 * kb, { rot: t * 3 + i, col: WB, seam: SEAM }); else six(x, y, 62, 1 + 0.45 * clamp(1 - (t - ts) / 0.25)); } });
    flash(t, tC, 0.2); stamp('6 GEND · 6 CHHAKKE!', 540, 952, t, tC + 0.55, { col: AMB, size: 72, r: -0.03, bg: 'rgba(5,24,17,0.95)' });
    spat('?!', 372, 1096, pop(t, tB, 0.35), t, { col: IND, fg: '#fff', dir: 1 }); spat('!!', 708, 1096, pop(t, tB + 0.18, 0.35), t, { col: CR, fg: ENGR, dir: -1 });
    const ke = pop(t, tE, 0.4); if (ke > 0) withT(() => chip('SHURUAAT: EK BAHAS SE', 0, 0, { bg: RED, font: AF(46), h: 76, padX: 34 }), { x: 540, y: 1228, s: ke }); flash(t, tE, 0.16);
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, under lights: the date, the ground, the tournament, the two teams */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tD = VT(1, 1.55), tW = VT(1, 3.14), tV = VT(1, 4.66); const gy = wideGround(t, { night: true, rows: 5, y0: 740, seed: 31, lights: false });
    floodlight(110, 330, 0.62, t, 1); floodlight(970, 330, 0.62, t, 1);
    for (let i = 0; i < 14; i++) { const ph = (t * 1.7 + hash(i * 5.3)) % 1; if (ph < 0.12) { const x = 40 + hash(i * 3.1 + Math.floor(t * 1.7 + hash(i * 5.3))) * 1000, y = 748 + hash(i * 7.7) * 170; FX.glow(x, y, 26, '255,255,255', 0.9 * (1 - ph / 0.12)); } }
    dateCard('19 SEPTEMBER 2007', 'KINGSMEAD · DURBAN', 'ICC WORLD TWENTY20 · RAAT KA MATCH', t, { y: 330, t0: 0.15, t1: tD, size: 104 });
    const kf = pop(t, tW, 0.45); if (kf > 0) withT(() => chip('PEHLA T20 WORLD CUP', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 90, padX: 38 }), { x: 540, y: 648, s: kf }); flash(t, tW, 0.18);
    vsChips('BHARAT', IND, 'ENGLAND', ENGN, 1030, pop(t, tV, 0.45), { mid: CR });
    chip('BHARAT NE TOSS JEETA · PEHLE BATTING', 540, 1126, { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(800, 26), h: 50, a: fade(t, tV + 0.45) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* flashback, by day: two weeks earlier it was Yuvraj's own over that went for five sixes */
  s2: t => { const S = TL.shot('s2'), d = S.dur, t1 = VT(2, 1.16), tO = VT(2, 2.2), gy = 1180, hit = i => VT(2, 2.55 + i * 0.3); sideGround(t, { night: false, seed: 9, gy, sky: ['#d9c9a1', '#f3e6c4'] }); tint('rgba(112,78,30,0.2)');
    C.fillStyle = grad(0, 0, 0, 330, [[0, 'rgba(5,24,17,0.74)'], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 330);
    const nb = [0, 1, 2, 3, 4].filter(i => t >= hit(i)).length, sad = t >= hit(1);
    const py = sad ? MOVES.holdHead(t, { yaw: 0.5, expr: 'sad' }) : MOVES.idle(t, { seed: 4 }); if (!sad) { py.yaw = 0.9; py.face.expr = nb ? 'surprised' : 'neutral'; } drawChar(YUVI, py, 270, gy, 0.9, { t });
    const sw = [0, 1, 2, 3, 4].reduce((m, i) => Math.max(m, clamp(1 - Math.abs(t - hit(i)) / 0.16)), 0), pm = battingPose(t, sw, 0, -1.2); drawChar(MASC, pm, 800, gy, 0.9, { t });
    const [hx, hy] = jointPos(MASC, pm, 800, gy, 0.9, 'wriR'); bat(hx - 6, hy, 2.5 - sw * 2.2, 0.76);
    for (let i = 0; i < 5; i++) ballFly(t, hit(i), 0.55, [735, 1000], [-60 + i * 70, 590 - i * 16], { arc: 130, r: 17, col: WB, e: 'out' });
    band('2 HAFTE PEHLE', 268, pop(t, 0.08, 0.4), { bg: '#5b4628', fg: CR, size: 70 });
    chip('5 SEPTEMBER 2007 · THE OVAL, LONDON · 6th ODI', 540, 362, { bg: CR, fg: G, font: IF(800, 27), h: 52, a: fade(t, 0.5) });
    card(pop(t, t1 + 0.5, 0.45), 540, 490, 960, 172, () => { text('YUVRAJ KI GENDBAAZI · AAKHRI OVER', 0, -52, { font: IF(800, 26), fill: TAN, ls: 2 });
      for (let i = 0; i < 6; i++) { const tt = i === 0 ? tO : hit(i - 1) + 0.2; overTile(-325 + i * 130, 24, 96, i === 0 ? '.' : '6', pop(t, tt, 0.25)); } }, { bg: '#0b1410', stroke: nb >= 5 ? AMB : '#2a3a33', lw: 6 });
    const t5 = VT(2, 4.05), k5 = pop(t, t5, 0.4); if (k5 > 0) withT(() => chip('1 OVER MEIN 5 CHHAKKE', 0, 0, { bg: RED, font: AF(46), h: 74, padX: 32 }), { x: 540, y: 620, s: k5 }); flash(t, t5, 0.18);
    chip('YUVRAJ SINGH', 270, 706, { bg: IND, fg: '#fff', font: AF(30), h: 46, padX: 20, a: fade(t, 0.3) }); chip('DIMITRI MASCARENHAS · 36* (15)', 790, 706, { bg: ENGN, fg: '#fff', font: AF(28), h: 46, padX: 18, a: fade(t, 0.3) });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* three characters under lights: two fours, the argument, the umpire in between (Yuvraj's account) */
  s3: t => { const S = TL.shot('s3'), d = S.dur, t4a = VT(3, 2.25), t4b = VT(3, 2.75), tA = VT(3, 3.43), tU = VT(3, 4.6), gy = 1112, cs = 0.9; sideGround(t, { night: true, seed: 12, gy });
    C.fillStyle = grad(0, 0, 0, 330, [[0, 'rgba(5,24,17,0.7)'], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 330);
    const arg = clamp((t - tA) / 0.3), sep = ease('inOut', (t - tU) / 0.5);
    const py = MOVES.talk(t, { yaw: 1.05, seed: 4, intensity: 0.25 + 0.7 * arg * (1 - 0.6 * sep) }); py.face.expr = arg > 0.3 ? (sep > 0.6 ? 'determined' : 'angry') : 'neutral'; py.lean = 0.14 * arg * (1 - sep); py.armR.sw = 0.15; py.armR.ab = 0.1; py.armR.el = 0.2; py.handR = 'fist';
    const pf = MOVES.talk(t + 0.4, { yaw: -1.05, seed: 8, intensity: 0.25 + 0.7 * arg * (1 - 0.6 * sep) }); pf.face.expr = arg > 0.3 ? (sep > 0.6 ? 'neutral' : 'angry') : 'neutral'; pf.lean = 0.14 * arg * (1 - sep);
    const xy = 285 + 58 * arg - 70 * sep, xf = 800 - 58 * arg + 70 * sep; drawChar(YUVI, py, xy, gy, cs, { t }); const [bx, by] = jointPos(YUVI, py, xy, gy, cs, 'wriR'); bat(bx, by, 0.12, 0.72); drawChar(FLINT, pf, xf, gy, cs, { t });
    if (sep > 0) { const pu = MOVES.idle(t, { seed: 2 }); pu.yaw = 0; pu.armL.ab = pu.armR.ab = 0.2 + 1.15 * sep; pu.armL.el = pu.armR.el = 0.1; pu.face.expr = 'determined'; C.save(); C.globalAlpha = clamp(sep * 2.5); drawChar(UMP, pu, 542, gy + 6 + (1 - sep) * 60, 0.88, { t }); C.restore(); }
    chip('YUVRAJ KE MUTABIQ', 540, 286, { bg: AMB, fg: G, font: IF(900, 34), h: 62, a: fade(t, 0.12) });
    card(pop(t, VT(3, 1.29), 0.45), 540, 410, 900, 150, () => { text('FLINTOFF KE OVER MEIN', -410, -34, { font: IF(800, 26), fill: TAN, align: 'left', ls: 2 }); text('2 CHAUKE', -410, 24, { font: AF(62), fill: CR, align: 'left' });
      overTile(230, 0, 104, '4', pop(t, t4a, 0.25)); overTile(350, 0, 104, '4', pop(t, t4b, 0.25)); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 });
    const ka = pop(t, tA, 0.35) * (1 - sep); spat('?!', xy + 50, 606, 0.7 * ka, t, { col: IND, fg: '#fff', dir: 1, size: 96 }); spat('!!', xf - 50, 606, 0.7 * pop(t, tA + 0.15, 0.35) * (1 - sep), t, { col: CR, fg: ENGR, dir: -1, size: 96 });
    chip('OVER KE BAAD · TEEKHI BAHAS', 540, 518, { bg: RED, fg: '#fff', font: IF(800, 28), h: 54, a: fade(t, tA + 0.1) * (1 - clamp((t - tU) / 0.3)) });
    const ku = pop(t, tU + 0.15, 0.4); if (ku > 0) withT(() => chip('UMPIRE BEECH MEIN AAYE', 0, 0, { bg: CR, fg: G, font: AF(46), h: 76, padX: 32 }), { x: 540, y: 548, s: ku }); flash(t, tU + 0.15, 0.16);
    chip('YUVRAJ SINGH', 215, 1152, { bg: IND, fg: '#fff', font: AF(30), h: 46, padX: 20, a: fade(t, 0.3) }); chip('ANDREW FLINTOFF', 852, 1152, { bg: ENGN, fg: '#fff', font: AF(30), h: 46, padX: 20, a: fade(t, 0.3) }); chip('UMPIRE', 542, 1152, { bg: CR, fg: G, font: AF(30), h: 46, padX: 20, a: clamp(sep * 2) });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map from above: the over, ball by ball */
  s4: t => { const S = TL.shot('s4'), d = S.dur, T6 = [3.62, 4.2, 5.0, 5.95, 6.32, 7.0].map(x => VT(4, x)), n = T6.filter(x => t >= x).length, last = n ? T6[n - 1] : -9; stripes(t * 24); tint('rgba(4,20,14,0.5)');
    band('OVER 19 · STUART BROAD · 21 SAAL', 268, pop(t, VT(4, 0.0), 0.4), { bg: ENGN, fg: '#fff', size: 50 });
    shake(t, last, 0.22, 9, () => sixMap(t, { times: T6 }));
    box(540, 384, 960, 110, { bg: '#0b1410', stroke: n >= 6 ? AMB : '#2a3a33', lw: 6 });
    text('YUVRAJ', 96, 358, { font: IF(800, 22), fill: TAN, align: 'left', ls: 2 }); text(`${14 + 6 * n} (${6 + n})`, 96, 402, { font: AF(52), fill: n >= 6 ? AMB : CR, align: 'left' });
    for (let i = 0; i < 6; i++) overTile(352 + i * 84, 384, 70, i < n ? '6' : '', i < n ? 1 + 0.4 * clamp(1 - (t - T6[i]) / 0.25) : 0);
    text('IS OVER MEIN', 984, 358, { font: IF(800, 22), fill: TAN, align: 'right', ls: 2 }); text(`${6 * n} RUN`, 984, 402, { font: AF(52), fill: n ? AMB : CR, align: 'right' });
    if (n) chip(`GEND ${n} · ${HITS[n - 1][1]}`, 540, 480, { bg: AMB, fg: G, font: IF(900, 27), h: 50, a: fade(t, last, 0.12) }); else chip('GENDBAAZ: BROAD · BALLEBAAZ: YUVRAJ (LEFT-HANDER)', 540, 480, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 24), h: 46, a: fade(t, VT(4, 0.84)) });
    T6.forEach(x => flash(t, x, 0.14, '255,214,120', 0.32));
    header(); caption(4, t - 0.1, d - 0.1); },
  /* scoreboard: what the over added up to, and how long the record lasted */
  s5: t => { const S = TL.shot('s5'), d = S.dur, t36 = VT(5, 0.62), t50 = VT(5, 2.21), tF = VT(5, 3.77), tP = VT(5, 5.3), tR = VT(5, 7.32); stripes(t * 30); tint('rgba(4,20,14,0.52)');
    for (let i = 0; i < 6; i++) overTile(165 + i * 150, 316, 124, '6', pop(t, 0.08 + i * 0.07, 0.25));
    shake(t, t36, 0.3, 12, () => { const k = pop(t, t36, 0.4); if (k > 0) withT(() => { text('= 36 RUN', 0, 0, { font: AF(104), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 462, s: k }); }); flash(t, t36, 0.18);
    card(pop(t, t50, 0.45), 540, 648, 960, 216, () => { text('50', -300, 10, { font: AF(190), fill: AMB }); text('SIRF 12 GENDON MEIN', 110, -52, { font: AF(56), fill: CR });
      text('YUVRAJ SINGH · KUL 58 RUN, 16 GEND', 110, 12, { font: IF(800, 26), fill: TAN }); text('3 CHAUKE · 7 CHHAKKE', 110, 58, { font: IF(800, 26), fill: TAN }); }, { bg: '#0b1410', stroke: AMB, lw: 6 }); flash(t, t50, 0.16);
    const kf = pop(t, tF, 0.4); if (kf > 0) withT(() => chip('2007: T20 INTERNATIONAL KA SABSE TEZ 50', 0, 0, { bg: RED, font: AF(42), h: 72, padX: 28 }), { x: 540, y: 806, s: kf });
    text('PICHHLA RECORD: MOHAMMAD ASHRAFUL · 20 GEND', 540, 866, { font: IF(800, 24), fill: TAN, a: fade(t, tF + 0.5) });
    chip('T20 INTERNATIONAL MEIN PEHLI BAAR · EK OVER, 6 CHHAKKE', 540, 926, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 25), h: 50, a: fade(t, tP) });
    const kr = clamp((t - tR) / 0.9); if (kr > 0) { const x0 = 150, x1 = 930, y = 1046, e = ease('out', kr); rr(x0, y - 7, x1 - x0, 14, 7); fillPath('rgba(5,24,17,0.85)'); rr(x0, y - 7, (x1 - x0) * e, 14, 7); fillPath(AMB);
      dot(x0, y, IND, { r: 17, ring: AMB }); text('2007', x0, y - 44, { font: AF(40), fill: CR }); text('YUVRAJ · 12 GEND', x0 - 60, y + 46, { font: IF(800, 22), fill: TAN, align: 'left' });
      if (kr >= 1) { dot(x1, y, '#b3202a', { r: 17, ring: AMB }); text('2023', x1, y - 44, { font: AF(40), fill: CR }); text('DIPENDRA SINGH AIREE (NEPAL) · 9 GEND', x1 + 60, y + 46, { font: IF(800, 22), fill: TAN, align: 'right' }); }
      const km = pop(t, tR + 0.35, 0.4); if (km > 0) withT(() => chip('16 SAAL', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 74, padX: 30 }), { x: 540, y, s: km }); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper montage: the result, then what became of the bowler */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tQ = VT(6, 2.57), tH = VT(6, 3.91), tN = VT(6, 4.95), gy = 1176; stripes(t * 20); tint('rgba(4,20,14,0.3)');
    paper(t, 0.1, { y: 438, mast: 'KAHANI TIMES', date: 'DURBAN · 19 SEP 2007 · BHARAT 218/4 · ENGLAND 200/6', head: ['BHARAT 18 RUN SE JEETA'], sub: 'PLAYER OF THE MATCH: YUVRAJ SINGH', hsize: 62, rot: -0.025 });
    const kb = clamp((t - tQ + 0.15) / 0.3); if (kb > 0) { C.save(); C.globalAlpha = kb; FX.glow(250, 980, 300, '255,210,140', 0.18);
      const p = t >= tN ? MOVES.thumbsUp(t - tN, { seed: 3 }) : MOVES.idle(t, { seed: 3 }); p.yaw = 0.25; p.face.expr = t >= tN ? 'happy' : t >= tH ? 'determined' : 'sad'; if (t < tH) p.head.pitch = 0.22; drawChar(BROAD, p, 250, gy, 0.9, { t }); C.restore();
      chip('STUART BROAD', 250, 700, { bg: ENGN, fg: '#fff', font: AF(30), h: 46, padX: 20, a: kb }); }
    const kq = pop(t, tQ, 0.4) * (1 - clamp((t - tN) / 0.25)); if (kq > 0) withT(() => { chip('US RAAT: 4 OVER · 60 RUN', 0, -40, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 28), h: 54 }); chip('AUR BROAD?', 0, 44, { bg: RED, font: AF(56), h: 86, padX: 34 }); }, { x: 730, y: 800, s: kq });
    const kh = pop(t, tH, 0.4) * (1 - clamp((t - tN) / 0.25)); if (kh > 0) withT(() => chip('HAAR NAHI MAANI', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 88, padX: 34 }), { x: 730, y: 960, s: kh });
    paper(t, tN, { x: 742, y: 906, w: 590, mast: 'KAHANI TIMES', date: 'LONDON · 2023', head: ['BROAD RETIRE:', '604 TEST WICKET'], sub: '167 TEST MATCH · 2023', hsize: 62, rot: 0.03, from: 1 }); flash(t, tN + 0.3, 0.16);
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the question over a recap map, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at; stripes(t * 20, true); tint('rgba(23,86,156,0.3)');
    text('AAPKA PASANDIDA', 540, 296, { font: AF(80), fill: CR, a: fade(t, va + 0.05), shadow: 'rgba(0,0,0,0.4)' });
    const kq = pop(t, va + 0.75, 0.4); if (kq > 0) withT(() => text('CHHAKKA KAUN SA?', 0, 0, { font: AF(112), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }), { x: 540, y: 408, s: kq * (1 + 0.03 * Math.sin(t * 9)) });
    sixMap(t, { cy: 846, ry: 296, labels: false, pulse: Math.floor((t - va) / 0.42) % 6 });
    chip('1 SE 6 · COMMENT MEIN NUMBER LIKHIYE', 540, 1206, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 28), h: 54, a: fade(t, va + 1.6) }); },
    { q: 'PASANDIDA CHHAKKA: 1 SE 6?', next: '100 SAAL, WAHI 45 RUN' }),
};
window.drawCover = () => { coverBase('6 GEND, 6 CHHAKKE', 'DURBAN KI WOH RAAT', 'YUVRAJ SINGH · 19 SEPTEMBER 2007', { s1: 108, s2: 112, band: IND, c1: '#fff', c2: AMB });
  text('36', 540, 1130, { font: AF(640), fill: 'rgba(255,183,3,0.1)' }); FX.glow(540, 1120, 560, '255,210,140', 0.2);
  const p = MOVES.powerPose(0.5, { yaw: 0.15, expr: 'happy' }); drawChar(YUVI, p, 540, 1590, 1.34, { t: 0 }); const [hx, hy] = jointPos(YUVI, p, 540, 1590, 1.34, 'wriR'); bat(hx, hy + 6, Math.PI - 0.1, 1.45);
  [[118, 1040], [150, 800], [480, 690], [700, 690], [905, 800], [958, 1040]].forEach(([x, y], i) => six(x, y, 58, 1, { num: i + 1 }));
  chip('EK OVER · 36 RUN · 12 GEND MEIN 50', 540, 1640, { bg: RED, font: AF(42), h: 74 }); coverFoot(); };
ckBoot();
