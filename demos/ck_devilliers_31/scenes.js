/* CRICKET KAHANI — Record Book: 31 gend mein 100 (AB de Villiers, South Africa v West Indies, 2nd ODI, Wanderers, Johannesburg, 18 January 2015). Vertical 1080x1920.
   The thread through the scenes is a "44 gend ki pari" counter: one pip per ball he faced, with the milestones (16, 31, 44) lit as the story reaches them.
   Runs are shown only at the points the sources give (50 off 16, 98 after 30, 104 after 31, 149 off 44): nothing in between is invented.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const PINK = '#e8559a', PINKD = '#b62f72', PINKL = '#f7b6d2', WIM = '#7a1f3d', WB = '#f4f1e8', WS = '#9aa3a8', DARK = '#0a1512', LINE = '#2b3d36', PLUM = '#1d0f1c';
const PCROWD = [PINK, PINKL, '#f3d9e6', '#e8e1d0', PINKD, '#d97aa8', '#ffffff'];
/* stylised figure in a plain pink kit (South Africa played in pink that day): no badges, no logos, no likeness */
const ABD = kitOf(PINK, PINKD, { name: 'Batter', height: 436, skin: '#e0b08c', hair: { style: 'short', color: '#5a4630' }, pants: PINK });

/* ---------- this episode's own drawing ---------- */
function wball(x, y, r, rot = 0) { ball(x, y, r, { rot, col: WB, seam: WS }); }
function bigWord(str, x, y, t, t0, size, col) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.4 * (1 - ease('expoOut', k / 0.3)); withT(() => text(str, 0, 0, { font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.4)' }), { x, y, s, a: clamp(k / 0.1) }); }
/* the innings counter: 44 pips (one per ball faced), balls on the left, runs on the right (a string, so it can stay blank between known scores) */
function tally(balls, runs, y, k, { hot = false, lit = [] } = {}) { if (k <= 0) return; withT(() => {
  box(0, 0, 940, 168, { bg: 'rgba(8,18,14,0.96)', stroke: hot ? AMB : LINE, lw: 6 });
  text('GEND', -380, -50, { font: IF(900, 24), fill: TAN, ls: 3 }); text(String(balls), -380, 20, { font: AF(96), fill: CR });
  text('RUN', 380, -50, { font: IF(900, 24), fill: TAN, ls: 3 }); text(runs, 380, 20, { font: AF(96), fill: hot ? AMB : CR });
  text('44 GEND KI PARI', 0, -54, { font: IF(900, 22), fill: TAN, ls: 3 });
  for (let i = 0; i < 44; i++) { const x = -258 + (i % 22) * 24.6, yy = -8 + ((i / 22) | 0) * 36, on = i < balls; circle(x, yy, on && lit.includes(i + 1) ? 11 : 9); fillPath(on ? (lit.includes(i + 1) ? AMB : PINK) : 'rgba(244,236,216,0.13)'); } }, { x: 540, y, s: k }); }
/* an old record on a card: struck through when it falls */
function oldRecord(x, y, w, k, name, balls, sub, t, tX) { card(k, x, y, w, 250, () => { text('PURANA RECORD', 0, -92, { font: IF(900, 24), fill: TAN, ls: 3 }); text(name, 0, -44, { font: AF(46), fill: CR });
  text(balls, 0, 30, { font: AF(84), fill: t >= tX ? '#8d9a94' : AMB }); text(sub, 0, 94, { font: IF(800, 22), fill: TAN, ls: 1 });
  if (t >= tX) { const e = ease('out', (t - tX) / 0.25); C.beginPath(); C.moveTo(-150, 34); C.lineTo(-150 + 300 * e, 26); C.strokeStyle = RED; C.lineWidth = 12; C.lineCap = 'round'; C.stroke(); } }, { bg: 'rgba(8,18,14,0.96)', stroke: t >= tX ? RED : LINE, lw: 6 }); }
function clock(x, y, r, k) { withT(() => { circle(0, 0, r); fillPath(CR, G, 5); C.beginPath(); C.moveTo(0, 0); C.arc(0, 0, r - 7, -Math.PI / 2, -Math.PI / 2 + TAU * (40 / 60) * clamp(k)); C.closePath(); fillPath(RED); circle(0, 0, 4); fillPath(G); }, { x, y }); }
/* strike-rate dial: half circle 0..max, needle at val */
function gauge(x, y, R, val, max, k) { if (k <= 0) return; withT(() => { C.lineCap = 'butt'; C.beginPath(); C.arc(0, 0, R, Math.PI, TAU); C.strokeStyle = 'rgba(244,236,216,0.14)'; C.lineWidth = 46; C.stroke();
  const a1 = Math.PI + Math.PI * clamp(val / max); if (val > 0) { C.beginPath(); C.arc(0, 0, R, Math.PI, a1); C.strokeStyle = grad(-R, 0, R, 0, [[0, CR], [0.5, AMB], [1, PINK]]); C.lineWidth = 46; C.stroke(); }
  for (let v = 0; v <= max; v += 100) { const a = Math.PI + Math.PI * v / max, cx = Math.cos(a), sy = Math.sin(a); C.beginPath(); C.moveTo(cx * (R - 23), sy * (R - 23)); C.lineTo(cx * (R + 23), sy * (R + 23)); C.strokeStyle = DARK; C.lineWidth = 5; C.stroke(); text(String(v), cx * (R + 56), sy * (R + 56) - (v === 0 || v === max ? 14 : 0), { font: IF(900, 26), fill: TAN }); }
  withT(() => { poly([[-11, 0], [0, -(R - 38)], [11, 0]]); fillPath(CR, DARK, 3); }, { r: a1 - Math.PI * 1.5 }); circle(0, 0, 26); fillPath(CR, DARK, 6); }, { x, y, s: k }); }
/* the pavilion: a dim room and a bright doorway to the ground */
function pavilion(t) { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#33203a'], [1, '#150b18']]); C.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.10)'; C.fillRect(i * 120, 0, 120, 1920); }
  C.save(); rr(640, 500, 400, 760, 20); C.clip(); C.fillStyle = grad(0, 500, 0, 1260, [[0, '#8fcdf0'], [0.5, '#f6e3d0'], [0.5, GRASS], [1, GRASS2]]); C.fillRect(640, 500, 400, 760);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { circle(650 + i * 44 + (r % 2) * 22, 800 + r * 30 + Math.sin(t * 5 + i + r) * 2, 12); fillPath(PCROWD[(i * 3 + r) % PCROWD.length]); }
  C.fillStyle = PITCH; C.beginPath(); C.moveTo(820, 960); C.lineTo(880, 960); C.lineTo(960, 1260); C.lineTo(760, 1260); C.closePath(); C.fill(); C.restore();
  rr(640, 500, 400, 760, 20); fillPath(null, '#4a3352', 16); FX.glow(840, 880, 560, '255,236,214', 0.2); C.fillStyle = '#1f1323'; C.fillRect(0, 1260, 1080, 660); C.fillStyle = 'rgba(255,236,214,0.07)'; C.beginPath(); C.moveTo(640, 1260); C.lineTo(1040, 1260); C.lineTo(1080, 1500); C.lineTo(420, 1500); C.closePath(); C.fill(); }
function pinkDay(t, y0, rows, seed, gy) { daySky('#8fcdf0', '#f6e3d0'); dayCrowd(y0, rows, t, seed, 1, PCROWD); field(gy, y0 + rows * 40 + 10); }

const DRAW_FN = {
  /* hook: the number, the record, and how late he came in */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, NP(0, 0.23)) + 0.05, tB = VR(0, NP(0, 0.53)) + 0.05, t39 = VR(0, 0.76);
    stripes(t * 40); tint('rgba(44,8,28,0.6)'); FX.glow(540, 520, 780, '232,85,154', 0.3); FX.speedLines(t, { cx: 540, cy: 520, n: 40, a: 0.06, inner: 480 });
    chip('AB DE VILLIERS · 18 JAN 2015', 540, 276, { bg: CR, fg: G, font: AF(48), h: 82, padX: 32, a: fade(t, 0.04, 0.15) });
    shake(t, 0.12, 0.35, 22, () => bigWord('31', 540, 584, t, 0.12, 390, AMB));
    const b = ballFly(t, 0.05, 0.5, [-60, 900], [1140, 300], { arc: 120, r: 26, col: WB, e: 'out' });
    const kg = pop(t, 0.34, 0.4); if (kg > 0) withT(() => chip('GEND MEIN 100!', 0, 0, { bg: RED, fg: '#fff', font: AF(78), h: 122, padX: 40 }), { x: 540, y: 792, s: kg, r: -0.02 });
    const ka = pop(t, tA, 0.4); if (ka > 0) withT(() => chip('ODI KA SABSE TEZ SHATAK', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 88, padX: 32 }), { x: 540, y: 926, s: ka, r: 0.015 });
    shake(t, t39, 0.3, 12, () => card(pop(t, tB, 0.4), 540, 1088, 940, 184, () => { text('BALLEBAAZ KAB UTRA?', -436, -56, { font: IF(900, 26), fill: TAN, align: 'left', ls: 2 });
      const n = Math.round(38 * clamp((t - tB - 0.15) / Math.max(0.3, t39 - tB - 0.25)));
      for (let i = 0; i < 50; i++) { const x = -436 + i * 17.44; rr(x, 2, 13.4, 44, 3); fillPath(i === 38 && t >= t39 ? AMB : i < n ? '#6f8078' : 'rgba(244,236,216,0.12)'); }
      text('50 OVER', 436, 70, { font: IF(900, 20), fill: TAN, align: 'right', ls: 2 }); text('1', -436, 70, { font: IF(900, 20), fill: TAN, align: 'left' });
      const k = pop(t, t39, 0.35); if (k > 0) withT(() => text('39th OVER', 0, 0, { font: AF(70), fill: AMB, align: 'right' }), { x: 436, y: -44, s: k }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= t39 ? AMB : LINE, lw: 6 }));
    flash(t, 0.12, 0.2); flash(t, t39, 0.16, '255,220,150', 0.35); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide on a pink day: the date, the ground, the two sides, and the opening stand that came first */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, 0.2), tV = VR(1, NP(1, 0.33)) + 0.05, tP = VR(1, 0.52), tE = VR(1, 0.96);
    pinkDay(t, 860, 6, 17, 1140);
    dateCard('18 JAN 2015', 'WANDERERS · JOHANNESBURG', '2nd ODI · PINK DAY', t, { y: 345, t0: 0.12, t1: tG, size: 122 });
    vsChips('SOUTH AFRICA', PINK, 'WEST INDIES', WIM, 654, pop(t, tV, 0.45), { mid: G });
    chip('TOSS: WEST INDIES · PEHLE GENDBAAZI', 540, 740, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(900, 25), h: 48, a: fade(t, tV + 0.45, 0.25) });
    const kk = clamp((t - tP) / Math.max(0.5, tE - tP - 0.15)), done = t >= tE - 0.15;
    shake(t, tE - 0.15, 0.3, 10, () => card(pop(t, tP - 0.35, 0.4), 540, 930, 940, 232, () => { text('PEHLA WICKET · OPENING SAAJHEDARI', -436, -80, { font: IF(900, 24), fill: TAN, align: 'left', ls: 2 });
      chip('HASHIM AMLA', -306, -14, { bg: PINK, fg: '#fff', font: AF(40), h: 64, padX: 24 }); chip('RILEE ROSSOUW', -292, 62, { bg: PINKD, fg: '#fff', font: AF(40), h: 64, padX: 24 });
      text(count(247, kk), 420, 4, { font: AF(170), fill: done ? AMB : CR, align: 'right' }); text('RUN · 38.3 OVER', 420, 90, { font: IF(900, 24), fill: TAN, align: 'right', ls: 2, a: fade(t, tE - 0.4, 0.25) }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: done ? AMB : LINE, lw: 6 }));
    flash(t, 0.12, 0.16); flash(t, tE - 0.15, 0.16, '255,220,150', 0.3); header(); caption(1, t - 0.1, d - 0.1); },
  /* close-up in the pavilion: 11.3 overs left; send Miller? he goes himself */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tN = VR(2, NP(2, 0.288)) + 0.05, tQ = VR(2, NP(2, 0.585)) + 0.05, tK = VR(2, NP(2, 0.878)) + 0.05; pavilion(t);
    const go = t >= tK, u = Math.max(0, t - tK), sc = 1.72, x = 330 + (go ? ease('inOut', u / 1.6) * 150 : 0), gy = groundForHead(ABD, 668, sc);
    const p = go ? MOVES.walk(t, { yaw: 1.05, speed: 0.9 }) : t >= tQ - 0.3 ? MOVES.think(t, { seed: 4 }) : MOVES.idle(t, { seed: 4 }); if (!go) p.yaw = 0.3; p.face.expr = go ? 'determined' : t >= tQ - 0.3 ? 'thinking' : 'neutral'; if (!go) p.handL = 'fist';
    C.fillStyle = 'rgba(0,0,0,0.35)'; C.beginPath(); C.ellipse(x, gy + 8, 150, 16, 0, 0, TAU); C.fill();
    const hand = go ? 'wriR' : 'wriL'; if (!go) { const [wx, wy] = jointPos(ABD, p, x, gy, sc, hand); bat(wx, wy + 4, 0.06, 1.5); }
    drawChar(ABD, p, x, gy, sc, { t }); if (go) { const [wx, wy] = jointPos(ABD, p, x, gy, sc, hand); bat(wx, wy + 4, -0.25, 1.5); }
    C.fillStyle = grad(0, 1130, 0, 1500, [[0, 'rgba(21,11,24,0)'], [1, 'rgba(21,11,24,0.92)']]); C.fillRect(0, 1130, 1080, 400);
    chip('38.3 OVER · SOUTH AFRICA 247/1', 540, 288, { bg: CR, fg: G, font: IF(900, 32), h: 62, a: fade(t, 0.06, 0.2) });
    const k1 = pop(t, 0.15, 0.4); if (k1 > 0) withT(() => chip('11.3 OVER BAAQI = 69 GEND', 0, 0, { bg: AMB, fg: G, font: AF(48), h: 80, padX: 30 }), { x: 540, y: 376, s: k1 });
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => chip('KAPTAAN AB DE VILLIERS · No. 3', 0, 0, { bg: PINK, fg: '#fff', font: AF(40), h: 70, padX: 26 }), { x: 540, y: 1096, s: kn });
    const kq = pop(t, tQ, 0.4); if (!go && kq > 0) bubble('', 760, 610, kq, { size: 66, tailX: -250, tailY: 120, fg: G, lines: ['DAVID MILLER', 'KO BHEJEIN?'] });
    if (go) shake(t, tK, 0.3, 12, () => stamp('KHUD UTRE!', 770, 600, t, tK, { col: '#fff', size: 100, r: -0.05, bg: RED }));
    flash(t, tK, 0.16, '255,236,214', 0.35); header(); caption(2, t - 0.1, d - 0.1); },
  /* pitch map: sixteen balls, the ball flying over the rope again and again, and the fifty */
  s3: t => { const S = TL.shot('s3'), d = S.dur, t50 = VR(3, 0.24), tC = VR(3, 0.4), tJ = VR(3, NP(3, 0.564)) + 0.05, tX = VR(3, 0.94), cx = 540, cy = 760, rx = 440, ry = 214, b0 = [cx, cy + 44];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#2a1230'], [1, '#110714']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 760, 720, '232,85,154', 0.16);
    const nb = clamp(Math.floor((t - 0.1) / Math.max(0.3, t50 - 0.1) * 16), 0, 16), fifty = t >= t50;
    shake(t, t50, 0.3, 12, () => tally(fifty ? 16 : nb, fifty ? '50' : '–', 336, pop(t, 0.04, 0.35), { hot: fifty, lit: fifty ? [16] : [] }));
    groundTop(cx, cy, rx, ry, { pl: 140, pw: 42 });
    [[0.66, -0.46], [0.34, 0.74], [-0.72, 0.4], [0.84, 0.22], [-0.22, -0.8], [-0.86, -0.14], [0.44, -0.72], [-0.4, 0.66], [0.02, 0.9]].forEach(([u, v]) => dot(cx + u * rx * 0.86, cy + v * ry * 0.86, WIM, { r: 11, ring: 'rgba(255,255,255,0.7)' }));
    dot(cx, cy - 44, WIM, { r: 13, ring: '#fff' }); dot(b0[0], b0[1], PINK, { r: 18, ring: AMB });
    for (let i = 0; i < 6; i++) { const t0 = 0.16 + i * (t50 - 0.2) / 6, an = -Math.PI * (0.1 + 0.8 * hash(i * 13 + 3)) * (i % 2 ? 1 : -1) + (i > 3 ? Math.PI : 0), ex = cx + Math.cos(an) * rx * 1.12, ey = cy + Math.sin(an) * ry * 1.2;
      ballFly(t, t0, 0.55, b0, [ex, ey], { arc: 46, r: 11, col: WB, e: 'out' }); const u = t - t0 - 0.55; if (u > 0 && u < 0.5) { C.save(); C.globalAlpha = 1 - u / 0.5; circle(ex, ey, 14 + u * 90); C.strokeStyle = AMB; C.lineWidth = 6; C.stroke(); C.restore(); } }
    if (t < tJ + 0.25) shake(t, t50, 0.3, 14, () => stamp('16 GEND · 50!', 540, 600, t, t50, { col: G, size: 96, r: -0.04, bg: AMB }));
    const kc = pop(t, tC, 0.4); if (kc > 0) withT(() => chip('TAB TAK ODI KA SABSE TEZ 50 · 19 MINUTE', 0, 0, { bg: PINK, fg: '#fff', font: IF(900, 29), h: 58, padX: 24 }), { x: 540, y: 466, s: kc });
    card(pop(t, tJ, 0.4), 540, 1092, 940, 150, () => { text('PURANA RECORD', -436, -42, { font: IF(900, 24), fill: TAN, align: 'left', ls: 3 }); text('SANATH JAYASURIYA', -436, 6, { font: AF(50), fill: CR, align: 'left' }); text('v PAKISTAN · SINGAPORE · 1996', -436, 50, { font: IF(800, 22), fill: TAN, align: 'left', ls: 1 });
      text('17 GEND', 430, 4, { font: AF(84), fill: t >= tX ? '#8d9a94' : AMB, align: 'right' }); if (t >= tX) { const e = ease('out', (t - tX) / 0.25); C.beginPath(); C.moveTo(170, 10); C.lineTo(170 + 268 * e, 0); C.strokeStyle = RED; C.lineWidth = 12; C.lineCap = 'round'; C.stroke(); } },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= tX ? RED : LINE, lw: 6 });
    chip('AAJ SAANJHA RECORD: 2025 MEIN MATTHEW FORDE BHI 16 GEND', 540, 984, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 23), h: 44, padX: 18, a: fade(t, tJ + 0.5, 0.3) });
    flash(t, t50, 0.18, '255,220,150', 0.4); header(); caption(3, t - 0.1, d - 0.1); },
  /* side-on: the 31st ball goes for six; 98 becomes 104; the old record falls */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tS = VR(4, 0.36), tH = VR(4, 0.5), tA = VR(4, NP(4, 0.549)) + 0.05, tX = VR(4, 0.95), gy = 1096, bx = 836;
    daySky('#8fcdf0', '#f6e3d0'); dayCrowd(620, 6, t * (t >= tS ? 1.6 : 0.5), 9, 1, PCROWD); field(gy, 866);
    const nb = t >= tS ? 31 : 16 + clamp(Math.floor((t - 0.1) / Math.max(0.3, tS - 0.35) * 14), 0, 14), six = t >= tS;
    const sw = t < tS - 0.14 ? 0 : t < tS ? ease('out', (t - (tS - 0.14)) / 0.14) : Math.max(0.25, 1 - (t - tS) / 0.9);
    stumps(t, 1e9, bx + 118, gy, 0.8); const bp = battingPose(t, sw, 0, -1.25); if (six) bp.face.expr = 'determined'; C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(bx, gy + 6, 92, 11, 0, 0, TAU); C.fill();
    drawChar(ABD, bp, bx, gy, 0.95, { t }); const [wx, wy] = jointPos(ABD, bp, bx, gy, 0.95, 'wriR'); bat(wx, wy, lerp(2.5, 0.7, sw), 0.9);
    if (!six) ballFly(t, tS - 0.5, 0.5, [-40, 900], [bx - 74, 940], { arc: -30, r: 16, col: WB }); else { ballFly(t, tS, 1.0, [bx - 74, 940], [-80, 380], { arc: 260, r: 16, col: WB, e: 'out' }); FX.sparks(t, { x: bx - 74, y: 940, t0: tS, n: 26 }); }
    shake(t, tS, 0.35, 16, () => tally(nb, six ? '104' : nb >= 30 ? '98' : '–', 336, 1, { hot: six, lit: six ? [16, 31] : [16] }));
    const km = pop(t, 0.12, 0.4); if (km > 0) withT(() => { chip('40 MINUTE', 26, 0, { bg: CR, fg: G, font: AF(44), h: 72, padX: 30 }); clock(-118, 0, 30, (t - 0.15) / Math.max(0.4, tS - 0.3)); }, { x: 250, y: 474, s: km });
    if (t < tA + 0.2) { shake(t, tS, 0.3, 14, () => stamp('SIX!', 270, 640, t, tS, { col: G, size: 130, r: -0.06, bg: AMB })); stamp('31 GEND · 100', 300, 800, t, tH, { col: '#fff', size: 76, r: 0.03, bg: RED }); }
    else oldRecord(274, 770, 468, pop(t, tA + 0.2, 0.4), 'COREY ANDERSON', '36 GEND', '1 JAN 2014 · v WEST INDIES', t, tX);
    chip('100 MEIN SE 92 RUN BOUNDARY SE: 8 CHAUKE, 10 CHHAKKE', 540, 1160, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 23), h: 44, padX: 18, a: fade(t, tH + 0.3, 0.3) });
    flash(t, tS, 0.2, '255,220,150', 0.5); header(); caption(4, t - 0.1, d - 0.1); },
  /* the strike-rate dial, then the two totals and the margin */
  s5: t => { const S = TL.shot('s5'), d = S.dur, t149 = VR(5, 0.2), t9 = VR(5, 0.32), t16 = VR(5, 0.41), tT = VR(5, NP(5, 0.462)) + 0.05, t439 = VR(5, 0.62), tR = VR(5, 0.9);
    stripes(t * 24); tint('rgba(34,8,26,0.72)'); FX.glow(540, 740, 700, '232,85,154', 0.22);
    const k = clamp((t - 0.15) / Math.max(0.4, t149 - 0.15)), nb = 31 + Math.round(13 * k), full = t >= t149;
    shake(t, t149, 0.3, 12, () => tally(full ? 44 : nb, full ? '149' : '–', 336, 1, { hot: full, lit: full ? [16, 31, 44] : [16, 31] }));
    const sr = 338.6 * ease('out', clamp((t - t149) / 0.9)); gauge(540, 742, 232, sr, 400, pop(t, 0.1, 0.4));
    text(sr.toFixed(1), 540, 822, { font: AF(92), fill: AMB, a: fade(t, t149, 0.2), shadow: 'rgba(0,0,0,0.4)' }); text('STRIKE RATE', 540, 892, { font: IF(900, 28), fill: TAN, ls: 4, a: fade(t, t149, 0.2) });
    const k9 = pop(t, t9, 0.35), k16 = pop(t, t16, 0.35); if (k9 > 0) withT(() => chip('9 CHAUKE', 0, 0, { bg: CR, fg: G, font: AF(46), h: 76, padX: 28 }), { x: 186, y: 880, s: k9, r: -0.03 });
    if (k16 > 0) withT(() => chip('16 CHHAKKE', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 28 }), { x: 880, y: 880, s: k16, r: 0.03 });
    text('16 CHHAKKE = US WAQT EK ODI PARI KE RECORD KI BARABARI', 540, 956, { font: IF(800, 23), fill: TAN, a: fade(t, t16 + 0.35, 0.3) });
    shake(t, tR, 0.3, 12, () => card(pop(t, tT, 0.4), 540, 1076, 960, 164, () => { text('SOUTH AFRICA', -452, -44, { font: IF(900, 24), fill: PINKL, align: 'left', ls: 2 }); const ks = pop(t, t439, 0.35); if (ks > 0) withT(() => text('439/2', 0, 0, { font: AF(96), fill: CR, align: 'left' }), { x: -452, y: 26, s: ks });
      C.fillStyle = LINE; C.fillRect(-150, -62, 3, 124); text('WEST INDIES', -122, -44, { font: IF(900, 24), fill: TAN, align: 'left', ls: 2, a: fade(t, t439 + 0.3, 0.25) }); text('291/7', -122, 26, { font: AF(76), fill: '#c9d3cf', align: 'left', a: fade(t, t439 + 0.3, 0.25) });
      const kr = pop(t, tR, 0.35); if (kr > 0) withT(() => { rr(-170, -62, 340, 124, 16); fillPath(RED); text('148 RUN', 0, -20, { font: AF(60), fill: '#fff' }); text('SE JEET', 0, 34, { font: AF(40), fill: AMB }); }, { x: 296, y: 0, s: kr }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= tR ? AMB : LINE, lw: 6 }));
    flash(t, t149, 0.18, '255,220,150', 0.4); flash(t, tR, 0.16, '255,225,225', 0.3); header(); caption(5, t - 0.1, d - 0.1); },
  /* the front page, and how long each record lasted, drawn to scale on one time line */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tR = 0.5, t17 = VR(6, 0.3), tAn = VR(6, NP(6, 0.407)) + 0.05, tAd = VR(6, 0.6), tAB = VR(6, NP(6, 0.685)) + 0.05, tQ = VR(6, NP(6, 0.788)) + 0.05, tE = VR(6, 0.97);
    stripes(t * 20); tint('rgba(30,8,24,0.55)');
    C.save(); C.translate(540, 446); C.scale(0.7, 0.7); C.translate(-540, -446); paper(t, 0.06, { y: 446, mast: 'KAHANI TIMES', date: '19 JANUARY 2015 · JOHANNESBURG', head: ['31 GEND MEIN', 'SHATAK!'], sub: 'DE VILLIERS 149 (44)  ·  SOUTH AFRICA 439/2', hsize: 92, rot: -0.02, w: 900 }); C.restore();
    const X = y => -400 + (y - 1996) * 25.8, row = (yy, name, sub, y0, y1, col, t0, t1, lab, tl, grow) => { const a = fade(t, t0, 0.25); if (a <= 0) return; C.save(); C.globalAlpha *= a;
      text(name, -436, yy - 36, { font: AF(38), fill: CR, align: 'left' }); text(sub, 436, yy - 34, { font: IF(900, 24), fill: TAN, align: 'right', ls: 1 });
      rr(X(1996.76), yy - 8, X(2027) - X(1996.76), 34, 8); fillPath('rgba(244,236,216,0.08)'); const e = ease('out', clamp((t - t0 - 0.1) / Math.max(0.3, t1 - t0 - 0.1))), w = Math.max(10, (X(y1) - X(y0)) * e); rr(X(y0), yy - 8, w, 34, 8); fillPath(col);
      if (grow && e >= 1) { const px = X(y1) + 6 + 5 * Math.sin(t * 7); poly([[px, yy - 8], [px + 20, yy + 9], [px, yy + 26]]); fillPath(col); }
      const kl = pop(t, tl, 0.35); if (kl > 0) withT(() => chip(lab, 0, 0, { bg: col === PINK ? AMB : CR, fg: G, font: AF(34), h: 52, padX: 18 }), { x: grow ? -150 : Math.min(300, Math.max(-250, (X(y0) + X(y1)) / 2 + (y1 - y0 < 3 ? 150 : 0))), y: yy + 9, s: kl }); C.restore(); };
    shake(t, tE, 0.3, 10, () => card(pop(t, tR, 0.4), 540, 866, 960, 440, () => { text('SABSE TEZ ODI SHATAK: RECORD KITNA CHALA?', 0, -186, { font: IF(900, 25), fill: TAN, ls: 2 });
      row(-104, 'SHAHID AFRIDI', '37 GEND · 1996', 1996.76, 2014.0, '#3f8f63', tR + 0.3, t17, '17 SAAL', t17, false);
      row(14, 'COREY ANDERSON', '36 GEND · 2014', 2014.0, 2015.05, '#9aa3a8', tAn, tAd, '1 SAAL 17 DIN', tAd, false);
      row(132, 'AB DE VILLIERS', '31 GEND · 2015', 2015.05, 2026.97, PINK, tAB, tE, 'QAREEB 12 SAAL · JAARI', tE, true);
      [[1996, '1996'], [2014, '2014'], [2026.97, 'AAJ']].forEach(([y, s]) => { C.fillStyle = 'rgba(244,236,216,0.35)'; C.fillRect(X(y) - 1, -150, 2, 330); text(s, X(y), 196, { font: IF(900, 20), fill: TAN }); }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= tE ? AMB : LINE, lw: 6 }));
    flash(t, 0.06, 0.14); flash(t, tE, 0.18, '255,220,150', 0.35); header(); caption(6, t - 0.1, d - 0.1); },
  /* the question: who goes under 31? then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = Math.min(VR(7, 0.2), tEnd - 0.9); stripes(t * 26, true); tint('rgba(40,8,30,0.7)'); FX.glow(540, 560, 640, '255,183,3', 0.22);
    chip('SABSE TEZ ODI SHATAK · 31 GEND', 540, 288, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    const kt = pop(t, 0.1, 0.5); if (kt > 0) withT(() => { wball(-250, 0, 92, t * 2); text('< 31', 96, 6, { font: AF(280), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 560, s: kt });
    [['30', 250, -0.04], ['29', 540, 0.02], ['28', 830, -0.02]].forEach(([n, x, r], i) => { const k = pop(t, 0.4 + i * 0.22, 0.35); if (k > 0) withT(() => { box(0, 0, 230, 190, { bg: 'rgba(8,18,14,0.96)', stroke: PINK, lw: 6 }); text(n, -34, -8, { font: AF(110), fill: CR }); text('?', 62, -8, { font: AF(110), fill: PINK }); text('GEND', 0, 66, { font: IF(900, 24), fill: TAN, ls: 3 }); }, { x, y: 870, s: k, r }); });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('KAUN BANAYEGA?', 0, 0, { bg: RED, fg: '#fff', font: AF(70), h: 108, padX: 36 }), { x: 540, y: 1090, s: kq, r: -0.02 }); },
    { q: '31 SE KAM… KAUN?', next: '1992: BARISH KA WOH RULE' }),
};
window.drawCover = () => { coverBase('31 GEND MEIN 100!', 'AB DE VILLIERS · 18 JAN 2015', 'ODI KA SABSE TEZ SHATAK', { s1: 112, s2: 84, band: RED, c1: '#fff', c2: AMB });
  FX.glow(700, 1150, 780, '232,85,154', 0.45);
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1500); C.clip(); const p = battingPose(0.4, 1, 0, -1.25); p.face.expr = 'determined'; const gy = groundForHead(ABD, 900, 1.7); drawChar(ABD, p, 806, gy, 1.7, { t: 0.4 }); const [wx, wy] = jointPos(ABD, p, 806, gy, 1.7, 'wriR'); bat(wx, wy, 0.7, 1.6); C.restore();
  wball(250, 760, 70, 0.6); for (let i = 1; i <= 4; i++) { C.globalAlpha = 0.12; wball(250 + i * 56, 760 + i * 34, 70 - i * 6, 0.6); } C.globalAlpha = 1;
  withT(() => chip('149 RUN · 44 GEND', 0, 0, { bg: PINK, fg: '#fff', font: AF(54), h: 88, padX: 26 }), { x: 280, y: 1010, r: -0.04 });
  withT(() => chip('16 CHHAKKE', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 82, padX: 24 }), { x: 214, y: 1130, r: 0.03 });
  withT(() => chip('39th OVER MEIN UTRE', 0, 0, { bg: CR, fg: G, font: AF(44), h: 76, padX: 24 }), { x: 270, y: 1244, r: -0.02 });
  withT(() => chip('RECORD AAJ BHI QAAYAM!', 0, 0, { bg: RED, font: AF(66), h: 110, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
