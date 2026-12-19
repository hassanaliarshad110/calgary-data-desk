/* CRICKET KAHANI — Rivalry Files: Ahmedabad 2023 (India v Australia, World Cup final, Narendra Modi Stadium, 19 November 2023). Vertical 1080x1920.
   The thread through every scene is a drawn "stadium ka shor" meter (an illustration, not a measurement) that rises and falls with the story.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const AY = '#f2c230', AGR = '#0d5a3a', INB = '#2f6fd6', INBD = '#1d4fa6', DARK = '#0a1512', LINE = '#2b3d36', WB = '#f4f1e8', WS = '#9aa3a8', HUSH = '#ff9d9d';
/* stylised figures in plain one-colour kits (a drawing choice): no badges, no logos, no likenesses */
const AUSC = kitOf(AY, AGR, { name: 'AusCaptain', height: 442, skin: '#e2b28e', hair: { style: 'short', color: '#5a4630' }, pants: AY });
const AUSH = kitOf(AY, AGR, { name: 'AusOpener', height: 432, skin: '#dba785', hair: { style: 'short', color: '#6b4a2a' }, pants: AY });

/* ---------- this episode's own drawing ---------- */
const lv = (t, pts) => { if (t <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (t - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; };
function wball(x, y, r, rot = 0) { ball(x, y, r, { rot, col: WB, seam: WS }); }
function bigWord(str, x, y, t, t0, size, col) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.4 * (1 - ease('expoOut', k / 0.3)); withT(() => text(str, 0, 0, { font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.4)' }), { x, y, s, a: clamp(k / 0.1) }); }
/* the crowd-noise meter: bars that dance at level 0..1 and fall to a flat line when the ground goes quiet */
function shor(t, lvl, { x = 540, y = 1000, w = 860, h = 150, a = 1, label = 'STADIUM KA SHOR', right = '', n = 30 } = {}) { if (a <= 0) return; C.save(); C.globalAlpha = a;
  rr(x - w / 2, y - h / 2, w, h, 20); fillPath('rgba(5,24,17,0.93)', LINE, 4); const quiet = lvl < 0.1, col = quiet ? '#6f8a80' : lvl > 0.6 ? AMB : '#e3d58c';
  text(label, x - w / 2 + 26, y - h / 2 + 30, { font: IF(900, 22), fill: TAN, align: 'left', ls: 2 });
  const rl = right || (quiet ? 'KHAMOSH' : ''); if (rl) text(rl, x + w / 2 - 26, y - h / 2 + 30, { font: IF(900, 22), fill: quiet ? HUSH : AMB, align: 'right', ls: 2 });
  const bx0 = x - w / 2 + 28, bw = (w - 56) / n, by = y + h / 2 - 20, bh = h - 76;
  for (let i = 0; i < n; i++) { const v = lvl * (0.3 + 0.7 * Math.abs(Math.sin(t * (5 + hash(i * 7 + 1) * 6) + i * 1.3))), hh = Math.max(5, bh * v); rr(bx0 + i * bw + 3, by - hh, bw - 6, hh, 3); fillPath(col); }
  C.restore(); }
function tick(x, y, s, col = '#fff') { C.save(); C.strokeStyle = col; C.lineWidth = 6 * s; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x - 12 * s, y + 1 * s); C.lineTo(x - 3 * s, y + 10 * s); C.lineTo(x + 13 * s, y - 9 * s); C.stroke(); C.restore(); }
function nightBowl(t, tc, { rows = 9, y0 = 1560, lights = true } = {}) { nightSky('#061a14'); if (lights) { FX.glow(110, 70, 420, '255,240,200', 0.3); FX.glow(970, 70, 420, '255,240,200', 0.3); } crowd(y0, rows, tc, 5); }
function pressRoom() { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#14394a'], [1, '#08171f']]); C.fillRect(0, 0, 1080, 1920);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { rr(30 + c * 262, 236 + r * 236, 236, 210, 14); fillPath((r + c) % 2 ? '#1a4658' : '#174052'); }
 }
function desk() { C.fillStyle = '#0b1d26'; C.fillRect(0, 1046, 1080, 874); rr(-10, 1026, 1100, 36, 8); fillPath('#2a5668'); }
function mic(x, y) { C.save(); C.strokeStyle = '#1c2a30'; C.lineWidth = 12; C.lineCap = 'round'; C.beginPath(); C.moveTo(x + 40, y + 210); C.lineTo(x, y + 20); C.stroke(); withT(() => { rr(-22, -64, 44, 88, 22); fillPath('#3c4a50', '#11191c', 4); C.strokeStyle = '#6f8087'; C.lineWidth = 3; for (let i = 0; i < 4; i++) { C.beginPath(); C.moveTo(-18, -46 + i * 16); C.lineTo(18, -46 + i * 16); C.stroke(); } }, { x, y, r: -0.2 }); C.restore(); }
/* one stat line in a column: big number + small label */
function statRow(x, y, num, lab, col, a = 1) { if (a <= 0) return; text(String(num), x, y, { font: AF(64), fill: col, align: 'right', a }); text(lab, x + 16, y + 3, { font: IF(900, 26), fill: TAN, align: 'left', ls: 2, a }); }

const DRAW_FN = {
  /* hook: 92,000+ people, the meter roaring… then flat. How? */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, NP(0, 0.42)), tK = VR(0, 0.66), tQ = VR(0, NP(0, 0.82)) + 0.05; const q = fade(t, tK - 0.05, 0.25);
    nightBowl(t, Math.min(t, tK)); tint(`rgba(3,8,22,${0.5 * q})`); FX.glow(540, 560, 760, '255,183,3', 0.26 * (1 - q)); if (q < 1) FX.speedLines(t, { cx: 540, cy: 560, n: 36, a: 0.05 * (1 - q), inner: 520 });
    chip('WORLD CUP FINAL · AHMEDABAD', 540, 292, { bg: CR, fg: G, font: AF(52), h: 88, padX: 34, a: fade(t, 0.04, 0.15) });
    shake(t, 0.12, 0.35, 22, () => bigWord('92,000+', 540, 560, t, 0.12, 310, q > 0.5 ? '#c9d3cf' : AMB));
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('YE HUA KAISE?', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 96, padX: 36 }), { x: 540, y: 772, s: kq, r: -0.02 });
    else { const kl = pop(t, 0.5, 0.4); if (kl > 0) withT(() => chip('LOG STADIUM MEIN', 0, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(52), h: 84, padX: 32 }), { x: 540, y: 772, s: kl }); }
    shor(t, lv(t, [[0, 1], [tK - 0.12, 1], [tK + 0.12, 0.02]]), { y: 925, h: 190, w: 900 });
    shake(t, tK, 0.3, 14, () => stamp('KHAMOSH!', 540, 1132, t, tK, { col: '#fff', size: 124, r: -0.04, bg: RED }));
    flash(t, 0.12, 0.2); flash(t, tK, 0.16, '220,230,255', 0.45); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: the date, the ground, the two sides; India's ten wins light up one by one */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, 0.24), tF = VR(1, NP(1, 0.36)) + 0.05, tV = VR(1, 0.52), tW = VR(1, NP(1, 0.68)) + 0.05, tE = VR(1, 0.97);
    wideGround(t, { night: false, rows: 5, y0: 880, seed: 11, sky: ['#86c8ee', '#f4e7c2'] });
    dateCard('19 NOV 2023', 'NARENDRA MODI STADIUM · AHMEDABAD', '', t, { y: 345, t0: 0.12, t1: tG, size: 122 });
    const kf = pop(t, tF, 0.4); if (kf > 0) withT(() => chip('WORLD CUP FINAL', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 92, padX: 36 }), { x: 540, y: 640, s: kf });
    vsChips('INDIA', INB, 'AUSTRALIA', AY, 756, pop(t, tV, 0.45), { fb: G, mid: G });
    const step = (tE - tW - 0.25) / 10; let won = 0;
    card(pop(t, tW, 0.4), 540, 1010, 940, 176, () => { text('INDIA · FINAL TAK KA SAFAR', 0, -56, { font: IF(900, 26), fill: TAN, ls: 3 });
      for (let i = 0; i < 10; i++) { const cx = -396 + i * 88, k = pop(t, tW + 0.25 + i * step, 0.3); circle(cx, 18, 32); fillPath('rgba(244,236,216,0.08)', 'rgba(244,236,216,0.4)', 3); if (k > 0) { withT(() => { circle(0, 0, 32); fillPath(INB, '#fff', 4); tick(0, 0, 1.15); }, { x: cx, y: 18, s: k }); if (k >= 0.5) won++; } else text(String(i + 1), cx, 20, { font: IF(800, 24), fill: 'rgba(244,236,216,0.45)' }); } },
      { bg: 'rgba(8,18,14,0.95)', stroke: won >= 10 ? AMB : LINE, lw: 6 });
    const kt = pop(t, tE - 0.1, 0.4); if (kt > 0) withT(() => chip('10 MATCH · 10 JEET', 0, 0, { bg: INB, fg: '#fff', font: AF(48), h: 78, padX: 30 }), { x: 540, y: 1150, s: kt, r: -0.02 });
    flash(t, 0.12, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* close-up: the day before, the Australian captain faces the microphones */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tN = VR(2, 0.16), tQ = VR(2, NP(2, 0.4)) + 0.05, tQ2 = VR(2, NP(2, 0.74)) + 0.05; pressRoom(); FX.glow(330, 640, 620, '255,230,180', 0.16);
    const talking = t >= tQ; const p = talking ? MOVES.talk(t, { yaw: 0.32, seed: 3 }) : MOVES.idle(t, { seed: 3 }); if (!talking) p.yaw = 0.2; p.face.expr = talking ? 'determined' : 'neutral'; if (talking) p.face.mouth = ['a', 'o', 'e', 'm'][(t * 9 | 0) % 4];
    drawChar(AUSC, p, 326, groundForHead(AUSC, 700, 1.9), 1.9, { t }); desk(); mic(520, 880);
    chip('18 NOV 2023 · FINAL SE EK DIN PEHLE', 540, 288, { bg: CR, fg: G, font: IF(900, 30), h: 60, a: fade(t, 0.06, 0.2) });
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => chip('AUSTRALIA KE KAPTAAN PAT CUMMINS', 0, 0, { bg: AY, fg: G, font: AF(34), h: 60, padX: 22 }), { x: 540, y: 366, s: kn });
    const k1 = pop(t, tQ, 0.4), k2 = pop(t, tQ2, 0.4);
    if (k2 > 0) shake(t, tQ2, 0.3, 10, () => bubble('', 742, 610, k2, { size: 68, tailX: -260, tailY: 170, lines: ['…KI BADI BHEED', 'KO KHAMOSH', 'HOTE SUNA JAAYE.'] }));
    else if (k1 > 0) bubble('', 742, 610, k1, { size: 62, tailX: -260, tailY: 170, fg: G, lines: ['KHEL MEIN ISSE', 'ZYADA TASALLI', 'KISI BAAT MEIN', 'NAHIN…'] });
    flash(t, tQ2, 0.14, '255,230,180', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* pitch map: the opener's blitz, the catch taken running back, then the stumps hit later in the innings */
  s3: t => { const S = TL.shot('s3'), d = S.dur, t47 = VR(3, 0.19), tH = VR(3, NP(3, 0.27)) + 0.05, tC = VR(3, 0.57), tV = VR(3, NP(3, 0.63)) + 0.05, t54 = VR(3, 0.78), tB = VR(3, 0.96);
    const cx = 540, cy = 690, rx = 452, ry = 248, b0 = [cx, cy + 46], bw0 = [cx, cy - 46], f0 = [cx - 118, cy - 34], pc = [cx - 236, cy - 120], second = t >= tV;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 700, 720, '90,170,120', 0.16); groundTop(cx, cy, rx, ry, { pl: 150, pw: 44 });
    [[0.62, -0.5], [0.3, 0.72], [-0.7, 0.42], [0.82, 0.2], [-0.18, -0.78], [-0.86, -0.1], [0.4, -0.3], [-0.36, 0.5]].forEach(([u, v]) => dot(cx + u * rx * 0.82, cy + v * ry * 0.82, AY, { r: 11, ring: 'rgba(255,255,255,0.7)' }));
    dot(bw0[0], bw0[1], AY, { r: 13, ring: '#fff' }); dot(b0[0], b0[1], INB, { r: 17, ring: AMB });
    if (!second) { for (let i = 0; i < 5; i++) { const t0 = 0.2 + i * 0.27, an = -Math.PI * (0.12 + 0.76 * hash(i * 9 + 5)) * (i % 2 ? 1 : -1); if (t0 < tH - 0.35) ballFly(t, t0, 0.6, b0, [cx + Math.cos(an) * rx * 1.05, cy + Math.sin(an) * ry * 1.05], { arc: 30, r: 11, col: WB, e: 'out' }); }
      const kr = ease('inOut', clamp((t - tH) / (tC - tH))), fx = lerp(f0[0], pc[0], kr), fy = lerp(f0[1], pc[1], kr);
      if (t >= tH) { C.save(); C.setLineDash([10, 10]); C.strokeStyle = 'rgba(242,194,48,0.8)'; C.lineWidth = 5; C.beginPath(); C.moveTo(f0[0], f0[1]); C.lineTo(fx, fy); C.stroke(); C.restore(); }
      if (t >= tC) { const u = t - tC; C.save(); C.globalAlpha = clamp(1 - u / 0.7); circle(pc[0], pc[1], 24 + u * 150); C.strokeStyle = AMB; C.lineWidth = 7; C.stroke(); C.restore(); }
      dot(fx, fy, AY, { r: 19, ring: '#fff' }); chip('HEAD', fx, fy - 50, { bg: AY, fg: G, font: IF(900, 24), h: 40, padX: 14, a: fade(t, tH, 0.15) }); if (t < tC) ballFly(t, tH, tC - tH, b0, pc, { arc: 150, r: 13, col: WB }); else wball(pc[0], pc[1] - 4, 9);
      const kc = pop(t, tC + 0.25, 0.4); if (kc > 0) withT(() => chip('CATCH: TRAVIS HEAD · GENDBAAZ: MAXWELL', 0, 0, { bg: AY, fg: G, font: IF(900, 28), h: 58, padX: 22 }), { x: 540, y: 880, s: kc });
      if (t < tV - 0.05) shake(t, tC, 0.3, 14, () => stamp('CATCH!', 790, 548, t, tC, { col: G, size: 110, r: -0.05, bg: AMB })); }
    else { if (t < tB) ballFly(t, tB - 0.4, 0.4, bw0, [cx, cy + 62], { r: 11, col: WB, n: 4 }); else { const u = t - tB; for (const dr of [-1, 1]) withT(() => { rr(-13, -3, 26, 6, 3); fillPath(RED); }, { x: cx + dr * (8 + u * 120), y: cy + 62 - u * 90 + u * u * 260, r: u * 12 * dr, a: clamp(1 - u / 0.8) });
        C.save(); C.globalAlpha = clamp(1 - u / 0.7); circle(cx, cy + 62, 20 + u * 150); C.strokeStyle = HUSH; C.lineWidth = 7; C.stroke(); C.restore(); }
      shake(t, tB, 0.3, 14, () => stamp('BOWLED!', 776, 548, t, tB, { col: '#fff', size: 110, r: -0.05, bg: RED }));
      const kb = pop(t, tB + 0.2, 0.4); if (kb > 0) withT(() => chip('BOWLED: PAT CUMMINS', 0, 0, { bg: AY, fg: G, font: IF(900, 30), h: 58, padX: 24 }), { x: 540, y: 880, s: kb }); }
    shake(t, second ? t54 : t47, 0.25, 8, () => card(pop(t, second ? tV : 0.06, 0.4), 540, 350, 920, 116, () => { text(second ? 'VIRAT KOHLI' : 'ROHIT SHARMA', -424, 4, { font: AF(54), fill: CR, align: 'left' });
      const kn = pop(t, second ? t54 : t47, 0.35); if (kn > 0) withT(() => text(second ? '54' : '47', 0, 0, { font: AF(92), fill: AMB, align: 'right' }), { x: 236, y: 6, s: kn }); text(second ? '63 GEND' : '31 GEND', 424, 6, { font: IF(900, 30), fill: TAN, align: 'right', ls: 2, a: fade(t, (second ? t54 : t47) - 0.2, 0.2) }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: INB, lw: 6 }));
    shor(t, lv(t, [[0, 0.9], [tC - 0.05, 1], [tC + 0.2, 0.05], [tV - 0.15, 0.05], [tV + 0.35, 0.8], [tB - 0.05, 0.85], [tB + 0.2, 0.03]]), { y: 1040, h: 150, w: 900 });
    flash(t, tC, 0.16, '255,225,170', 0.4); flash(t, tB, 0.18, '255,225,225', 0.45); header(); caption(3, t - 0.1, d - 0.1); },
  /* scoreboard: 240 all out; in reply 47 for 3, and the meter climbs again */
  s4: t => { const S = TL.shot('s4'), d = S.dur, t2 = VR(4, 0.14), tA = VR(4, NP(4, 0.34)) + 0.05, t47 = VR(4, 0.56), tG = VR(4, NP(4, 0.74)) + 0.05; const up = fade(t, tG, 0.4);
    nightBowl(t, t * (0.25 + 0.75 * up)); tint('rgba(4,14,26,0.45)'); FX.glow(540, 1100, 700, '255,183,3', 0.2 * up);
    shake(t, t2, 0.3, 12, () => board('INDIA · 50 OVER', [['K.L. RAHUL', '66', { t0: 0.1, col: CR }], ['V. KOHLI', '54', { t0: 0.18, col: CR }], ['ROHIT SHARMA', '47', { t0: 0.26, col: CR }], ['TOTAL', '240 ALL OUT', { t0: t2, col: AMB, vsize: 76, lsize: 42 }]], t, 0.02, { y: 252, w: 900, rowH: 96, vsize: 60 }));
    chip('TOSS: AUSTRALIA · PEHLE GENDBAAZI', 540, 800, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 26), h: 50, a: fade(t, t2 + 0.4, 0.25) });
    shake(t, t47, 0.3, 12, () => card(pop(t, tA, 0.4), 540, 934, 900, 168, () => { rr(-436, -70, 300, 60, 12); fillPath(AY); text('AUSTRALIA', -286, -38, { font: AF(38), fill: G, ls: 2 });
      for (let i = 0; i < 3; i++) { const k = pop(t, t47 - 0.5 + i * 0.22, 0.3); circle(-386 + i * 100, 38, 34); fillPath('rgba(244,236,216,0.08)', 'rgba(244,236,216,0.4)', 3); if (k > 0) withT(() => { circle(0, 0, 34); fillPath(RED); text('W', 0, 3, { font: AF(42), fill: '#fff' }); }, { x: -386 + i * 100, y: 38, s: k }); }
      const kn = pop(t, t47, 0.35); if (kn > 0) withT(() => text('47/3', 0, 0, { font: AF(132), fill: AMB, align: 'right' }), { x: 420, y: 8, s: kn }); else text('JAWAB MEIN…', 420, 8, { font: IF(900, 30), fill: TAN, align: 'right', ls: 2 }); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= t47 ? AMB : LINE, lw: 6 }));
    shor(t, lv(t, [[0, 0.12], [tA, 0.16], [t47, 0.45], [tG + 0.35, 1]]), { y: 1112, h: 116, w: 900, right: up > 0.5 ? 'PHIR GOONJ UTHA!' : '' });
    flash(t, t2, 0.16, '255,220,150', 0.35); flash(t, t47, 0.16, '255,225,225', 0.35); header(); caption(4, t - 0.1, d - 0.1); },
  /* side-on under lights: the opener keeps hitting; 137 off 120; the stand of 192; the meter sinks */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tC = VR(5, NP(5, 0.2)) + 0.05, tN = VR(5, 0.5), tP = VR(5, NP(5, 0.54)) + 0.08, t9 = VR(5, 0.84), gy = 1090;
    nightSky('#071d16'); FX.glow(120, 520, 380, '255,240,200', 0.28); FX.glow(960, 520, 380, '255,240,200', 0.28); crowd(700, 4, t * 0.35, 9); C.fillStyle = G; C.fillRect(0, 872, 1080, 1048); C.fillStyle = G2; C.fillRect(0, 960, 1080, 70); C.fillStyle = TAN; C.fillRect(0, gy, 1080, 120);
    const ph = (t % 0.95) / 0.95, sw = ph < 0.22 ? ease('out', ph / 0.22) : Math.max(0, 1 - (ph - 0.22) / 0.3);
    stumps(t, 1e9, 890, gy, 0.8); const bp = battingPose(t, sw, 0, -1.25); C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(770, gy + 6, 92, 11, 0, 0, TAU); C.fill(); drawChar(AUSH, bp, 770, gy, 0.95, { t }); const [wx, wy] = jointPos(AUSH, bp, 770, gy, 0.95, 'wriR'); bat(wx, wy, lerp(2.5, 0.7, sw), 0.9);
    for (let i = 0; i < 9; i++) { const t0 = i * 0.95 + 0.2, six = i % 3 === 2; ballFly(t, t0, 0.75, [700, 930], [six ? -60 : -80, six ? 600 + 40 * (i % 2) : 990 - 30 * (i % 2)], { arc: six ? 150 : 20, r: 15, col: WB, e: 'out' }); }
    const run = t >= tN ? 137 : Math.round(137 * 0.97 * clamp((t - tC) / (tN - tC)));
    shake(t, tN, 0.3, 14, () => card(pop(t, 0.06, 0.4), 540, 404, 940, 260, () => { rr(-446, -110, 420, 54, 12); fillPath(AY); text('TRAVIS HEAD', -236, -81, { font: AF(36), fill: G, ls: 2 });
      text(String(run), -236, 40, { font: AF(150), fill: t >= tN ? AMB : CR }); C.fillStyle = LINE; C.fillRect(4, -100, 3, 200);
      statRow(196, -64, 120, 'GEND', CR, fade(t, tC, 0.2)); statRow(196, 8, 15, 'CHAUKE', AMB, fade(t, tN, 0.2)); statRow(196, 80, 4, 'CHHAKKE', HUSH, fade(t, tN + 0.2, 0.2)); },
      { bg: 'rgba(8,18,14,0.96)', stroke: t >= tN ? AMB : LINE, lw: 6 }));
    hbar('HEAD + LABUSCHAGNE', 192, 240, 566, clamp((t - tP) / Math.max(0.4, t9 - tP)) * (t >= tP ? 1 : 0), { x: 90, w: 900, h: 78, col: AY, fg: G, lab2: '' });
    chip('CHAUTHA WICKET · LABUSCHAGNE 58*', 336, 688, { bg: 'rgba(5,24,17,0.94)', fg: CR, font: IF(900, 25), h: 48, padX: 20, a: fade(t, tP + 0.3, 0.25) });
    shor(t, lv(t, [[0, 0.85], [tN, 0.4], [t9, 0.12], [d, 0.04]]), { x: 270, y: 830, w: 420, h: 116, n: 16, label: 'SHOR' });
    flash(t, tN, 0.18, '255,220,150', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* the front page; India's first defeat; and the flat line */
  s6: t => { const S = TL.shot('s6'), d = S.dur, t6 = VR(6, 0.1), tC = VR(6, 0.27), tH = VR(6, NP(6, 0.38)) + 0.05, tS = VR(6, NP(6, 0.8)) + 0.02, tS2 = VR(6, 0.9); const hush = fade(t, tS, 0.3);
    nightBowl(t, 0.4); tint('rgba(4,12,10,0.55)'); FX.glow(540, 560, 760, '242,194,48', 0.16 * (1 - hush));
    if (hush < 1) { C.save(); C.globalAlpha = 1 - 0.94 * hush;
      paper(t, 0.06, { y: 556, mast: 'KAHANI TIMES', date: '20 NOVEMBER 2023 · AHMEDABAD', head: ['AUSTRALIA CHHATHI', 'BAAR CHAMPION'], sub: 'INDIA 240  ·  AUSTRALIA 241/4 (43 OVER)', hsize: 92, rot: -0.025, w: 920 });
      const k6 = pop(t, t6 + 0.3, 0.4); if (k6 > 0) withT(() => chip('6 WICKET SE JEET · 42 GEND BAAQI', 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 82, padX: 28 }), { x: 540, y: 896, s: k6, r: -0.02 });
      chip('PLAYER OF THE MATCH: TRAVIS HEAD', 540, 982, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, tC, 0.2) });
      const kh = pop(t, tH, 0.4); if (kh > 0) withT(() => chip('INDIA: 10 JEET KE BAAD PEHLI HAAR', 0, 0, { bg: INB, fg: '#fff', font: AF(42), h: 76, padX: 26 }), { x: 540, y: 1068, s: kh });
      C.restore(); if (t >= tC && t < tS) FX.confetti(t, { t0: tC, n: 40 }); }
    if (hush > 0) { tint(`rgba(3,8,14,${0.5 * hush})`); shor(t, 0.02, { y: 560, h: 250, w: 940, a: hush, n: 36 });
      text('SANNATA', 540, 842, { font: AF(190), fill: CR, a: fade(t, tS2, 0.5), shadow: 'rgba(0,0,0,0.4)' }); chip('AHMEDABAD · 19 NOV 2023', 540, 990, { bg: 'rgba(5,24,17,0.94)', fg: TAN, font: IF(900, 28), h: 56, a: fade(t, tS2 + 0.3, 0.3) }); }
    flash(t, 0.06, 0.14); header(); caption(6, t - 0.1, d - 0.1); },
  /* the question: which moment stays with you? then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = Math.min(VR(7, 0.2), tEnd - 0.9); stripes(t * 26, true); tint('rgba(3,14,30,0.68)'); FX.glow(540, 520, 620, '255,183,3', 0.24);
    chip('WORLD CUP FINAL · 19 NOV 2023', 540, 288, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    const kt = pop(t, 0.1, 0.5); if (kt > 0) withT(() => trophy(0, 0, 1.55), { x: 540, y: 560, s: kt });
    [['HEAD KA CATCH?', AY, G, 300, 760, -0.03], ['KOHLI KA WICKET?', INB, '#fff', 770, 820, 0.03], ['HEAD KE 137?', AY, G, 330, 900, 0.02], ['47/3 KA SHOR?', INB, '#fff', 760, 960, -0.02]].forEach(([s, bg, fg, x, y, r], i) => { const k = pop(t, 0.35 + i * 0.22, 0.35); if (k > 0) withT(() => chip(s, 0, 0, { bg, fg, font: AF(42), h: 72, padX: 24 }), { x, y, s: k, r }); });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('AAPKO KAUN SA PAL YAAD HAI?', 0, 0, { bg: RED, fg: '#fff', font: AF(58), h: 96, padX: 30 }), { x: 540, y: 1090, s: kq, r: -0.02 }); },
    { q: 'KAUN SA PAL YAAD HAI?', next: 'DE VILLIERS: 31 GEND MEIN 100' }),
};
window.drawCover = () => { coverBase('92,000 LOG CHUP!', 'AHMEDABAD · 19 NOV 2023', 'WORLD CUP FINAL · INDIA vs AUSTRALIA', { s1: 118, s2: 88, band: RED, c1: '#fff', c2: AMB });
  FX.glow(540, 1180, 780, '47,111,214', 0.4);
  shor(0.4, 0.02, { y: 800, h: 250, w: 940, n: 36 }); C.save(); C.beginPath(); C.rect(70, 675, 470, 250); C.clip(); shor(0.4, 1, { y: 800, h: 250, w: 940, n: 36, right: ' ' }); C.restore();
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1556); C.clip(); const p = MOVES.celebrate(0.4, { yaw: 0.2 }); p.face.expr = 'happy'; drawChar(AUSH, p, 770, groundForHead(AUSH, 1200, 1.6), 1.6, { t: 0.4 }); C.restore();
  withT(() => chip('TRAVIS HEAD: 137', 0, 0, { bg: AY, fg: G, font: AF(54), h: 88, padX: 26 }), { x: 262, y: 1110, r: -0.04 });
  withT(() => chip('INDIA 240', 0, 0, { bg: INB, fg: '#fff', font: AF(46), h: 78, padX: 24 }), { x: 212, y: 1240, r: 0.03 });
  withT(() => chip('AUSTRALIA 241/4', 0, 0, { bg: CR, fg: G, font: AF(46), h: 78, padX: 24 }), { x: 270, y: 1350, r: -0.02 });
  withT(() => chip('STADIUM KAISE CHUP HUA?', 0, 0, { bg: RED, font: AF(64), h: 108, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
