/* CRICKET KAHANI — Shahid Afridi's 37-ball hundred (Pakistan v Sri Lanka, Gymkhana Club Ground, Nairobi, 4 October 1996). Vertical 1080x1920.
   The bat story is told only as Afridi's own account: every card that mentions it carries the label "AFRIDI KE MUTABIQ". */
const PAK = '#1E7A46', PAKD = '#0f4a2a', GOLD = '#F2C230', SL = '#1F4FA3', SLD = '#12306b', WB = '#f2f2ee', SEAM = '#8a8a80', WOOD = '#e9d3a2';
const AFRIDI = kitOf(PAK, null, { name: 'Afridi', height: 455, skin: '#d6a37a', hair: { style: 'side', color: '#17100b' } });
const WAQAR = kitOf(PAK, PAKD, { name: 'Waqar', height: 448, build: 'muscular', skin: '#c9946a', hair: { style: 'short', color: '#17100b' } });
/* the innings ball by ball, as printed in the Wisden match report: 40 balls, 102 runs, 11 sixes, 6 fours */
const SEQ = '0610400600661166264400661411041606024100'.split('').map(Number);
/* time of a point inside a shot's voice line: f = 0 first word .. 1 last word */
const W = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };

/* ---------- this episode's own drawing ---------- */
/* the bat of the story: plain willow, no stickers */
function heroBat(x, y, ang, s = 1, glow = 0) { if (glow > 0) FX.glow(x, y, 430 * s, '255,214,120', 0.34 * glow);
  withT(() => { rr(-15, -330, 30, 160, 10); fillPath('#1b1d21');
    for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? '#3d434c' : '#1b1d21'; C.fillRect(-15, -324 + i * 16, 30, 8); } circle(0, -332, 18); fillPath('#111316');
    C.beginPath(); C.moveTo(-17, -184); C.quadraticCurveTo(-58, -172, -62, -118); C.lineTo(-67, 250); C.quadraticCurveTo(-64, 302, 0, 306); C.quadraticCurveTo(64, 302, 67, 250); C.lineTo(62, -118); C.quadraticCurveTo(58, -172, 17, -184); C.closePath();
    C.fillStyle = grad(-67, 0, 67, 0, [[0, '#c8a468'], [0.42, '#f3e0b4'], [1, '#d2b077']]); C.fill(); C.lineWidth = 6; C.strokeStyle = '#7a5a2e'; C.stroke();
    C.strokeStyle = 'rgba(122,90,46,0.3)'; C.lineWidth = 3; for (const gx of [-38, -14, 12, 37]) { C.beginPath(); C.moveTo(gx, -100); C.lineTo(gx + 3, 268); C.stroke(); }
    C.beginPath(); C.moveTo(-17, -184); C.lineTo(0, -108); C.lineTo(17, -184); C.strokeStyle = '#7a5a2e'; C.lineWidth = 5; C.stroke();
    C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-34, 60, 9, 150, 0.02, 0, TAU); C.fill(); }, { x, y, r: ang, s }); }
/* a line of display type on a coloured band */
function band(str, y, k, { bg = RED, fg = '#fff', size = 84, x = 540, r = 0 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 96; rr(-w / 2, -size * 0.7, w, size * 1.4, 20); fillPath(bg); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k, r }); }
/* dark foot of a close-up, so the caption sits on a calm area */
function foot(col) { C.fillStyle = '#0a2a20'; C.fillRect(0, 1470, 1080, 450); C.fillStyle = col; C.fillRect(0, 1466, 1080, 6); }
/* a soft dark fade at the top, so the header reads on a bright sky */
function topShade() { C.fillStyle = grad(0, 0, 0, 300, [[0, 'rgba(5,24,17,0.72)'], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 300); }
/* an umbrella thorn tree, for the Nairobi skyline */
function thornTree(x, y, s = 1, col = '#3f6b3a') { withT(() => { C.strokeStyle = '#5a4630'; C.lineCap = 'round'; C.lineWidth = 14; C.beginPath(); C.moveTo(0, 0); C.lineTo(6, -120); C.stroke(); C.lineWidth = 8; for (const [dx, dy] of [[-90, -190], [-30, -205], [50, -200], [110, -185]]) { C.beginPath(); C.moveTo(6, -118); C.lineTo(dx, dy); C.stroke(); }
    C.beginPath(); C.ellipse(10, -205, 190, 44, 0, 0, TAU); fillPath(col); C.beginPath(); C.ellipse(-40, -228, 110, 30, 0, 0, TAU); fillPath(shade(col, 0.12)); }, { x, y, s }); }
/* one ball of the innings as a tile */
function tile(x, y, sz, v, k, { idx = 0, pulse = 0 } = {}) { if (k <= 0) { rr(x, y, sz, sz, 16); fillPath('rgba(5,24,17,0.55)', 'rgba(216,188,133,0.28)', 3); text(String(idx), x + sz / 2, y + sz / 2 + 2, { font: IF(700, 26), fill: 'rgba(216,188,133,0.4)' }); return; }
  withT(() => { const h = sz / 2; rr(-h, -h, sz, sz, 16);
    if (v === 6) { fillPath(RED, CR, 4); text('6', 0, 5, { font: AF(sz * 0.72), fill: '#fff' }); }
    else if (v === 4) { fillPath(AMB, CR, 4); text('4', 0, 5, { font: AF(sz * 0.72), fill: G }); }
    else if (v === 0) { fillPath('#13221b', '#2e4238', 3); circle(0, 0, 7); fillPath('#5f786c'); }
    else { fillPath('#16241d', '#3b5a4e', 3); text(String(v), 0, 5, { font: AF(sz * 0.6), fill: CR }); } }, { x: x + sz / 2, y: y + sz / 2, s: k * (1 + pulse) }); }

const DRAW_FN = {
  /* hook: the number, then the bat and whose it was said to be */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = W(0, 0.36), tA = W(0, 0.59), tS = W(0, 0.82); stripes(t * 120); tint('rgba(4,20,14,0.56)'); FX.speedLines(t, { cx: 540, cy: 520, n: 46, a: 0.12, inner: 460 });
    band('ODI MEIN SHATAK', 254, pop(t, 0.03, 0.4), { bg: PAK, size: 80 });
    shake(t, 0.3, 0.3, 12, () => bigNum('37', 540, 548, pop(t, 0.26, 0.45), { size: 300, label: 'GEND MEIN 100 RUN', lsize: 38 })); flash(t, 0.3, 0.2);
    if (t > tB) { const kb = ease('expoOut', (t - tB) / 0.55); heroBat(540 + (1 - kb) * 950, 912, -1.13 - (1 - kb) * 1.6 + 0.02 * Math.sin(t * 3), 0.7, kb);
      const kq = pop(t, tB + 0.25, 0.4); if (kq > 0 && t < tS) withT(() => text('?', 0, 0, { font: AF(150), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }), { x: 925, y: 812, s: kq, r: 0.15 }); }
    chip('AFRIDI KEHTE HAIN:', 540, 1058, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(800, 30), h: 56, a: fade(t, tA, 0.2) });
    stamp('SACHIN TENDULKAR KA!', 540, 1150, t, tS, { col: AMB, size: 70, r: -0.03, bg: 'rgba(5,24,17,0.95)' }); flash(t, tS, 0.2);
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, by day: the date, the ground, the two teams */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tN = W(1, 0.38), tV = W(1, 0.7); daySky('#8cc4e4', '#f6e2b4'); FX.glow(860, 300, 330, '255,236,170', 0.5);
    C.fillStyle = '#9db58c'; C.beginPath(); C.moveTo(0, 700); C.quadraticCurveTo(250, 600, 520, 680); C.quadraticCurveTo(800, 610, 1080, 690); C.lineTo(1080, 760); C.lineTo(0, 760); C.fill();
    thornTree(130, 712, 0.95); thornTree(930, 708, 1.1, '#46733f'); thornTree(560, 700, 0.6, '#5a8450');
    dayCrowd(720, 5, t, 23, 0.9); const gy = 940; C.fillStyle = GRASS; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, gy + i * 110, 1080, 110); }
    C.beginPath(); C.moveTo(482, gy); C.lineTo(598, gy); C.lineTo(690, gy + 480); C.lineTo(390, gy + 480); C.closePath(); fillPath(PITCH);
    topShade(); dateCard('4 OCTOBER 1996', 'GYMKHANA CLUB GROUND · NAIROBI', 'KCA CENTENARY TOURNAMENT', t, { y: 330, t0: 0.15, t1: tN });
    vsChips('PAKISTAN', PAK, 'SRI LANKA', SL, 1012, pop(t, tV, 0.45), { mid: CR }); flash(t, tV, 0.18);
    chip('SRI LANKA NE TOSS JEETA · PEHLE FIELDING', 540, 1108, { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(800, 26), h: 50, a: fade(t, tV + 0.5) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* character close-up: how he got into the squad, and the first match */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tM = W(2, 0.17), tJ = W(2, 0.36), tP = W(2, 0.67), tX = W(2, 0.86); stripes(t * 40, true); tint('rgba(30,122,70,0.36)'); FX.glow(540, 1150, 700, '255,210,140', 0.2);
    const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.3; p.face.expr = t > tX ? 'sad' : 'neutral'; p.armL.ab = p.armR.ab = 0.16; drawChar(AFRIDI, p, 540, 1745, 1.75, { t }); foot(GOLD);
    plate('SHAHID AFRIDI', 'PAKISTAN · TEAM MEIN NAYA NAAM', GOLD, 310, pop(t, 0.12, 0.45));
    const k1 = pop(t, tM, 0.4); if (k1 > 0) withT(() => { chip('MUSHTAQ AHMED', -120, 0, { bg: '#39424a', fg: CR, font: AF(44), h: 72, padX: 30 }); chip('UNFIT', 190, 0, { bg: RED, font: AF(40), h: 64, padX: 24 }); }, { x: 540, y: 476, s: k1 });
    const k2 = pop(t, tJ, 0.4); if (k2 > 0) withT(() => { chip('UNKI JAGAH', -150, 0, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 28), h: 56 }); chip('AFRIDI', 140, 0, { bg: PAK, fg: GOLD, font: AF(48), h: 76, padX: 34 }); }, { x: 540, y: 574, s: k2 }); flash(t, tJ, 0.18);
    card(pop(t, tP, 0.45), 540, 770, 900, 190, () => { text('PEHLA MATCH · v KENYA · 2 OCT 1996', 0, -52, { font: IF(800, 30), fill: TAN, ls: 2 }); text('BATTING: MILI HI NAHI', 0, 26, { font: AF(70), fill: tX <= t ? '#ff7b7b' : CR }); }, { stroke: GOLD });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* two characters: the bat changes hands (Afridi's account) */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tQ = W(3, 0.66), tH = W(3, 0.24), gy = 1150; daySky('#f0b25f', '#f9e7c0'); FX.glow(880, 520, 300, '255,226,150', 0.22);
    C.fillStyle = '#b08a5a'; C.fillRect(0, 760, 1080, 400); C.fillStyle = '#9a774b'; for (let i = 0; i < 9; i++) C.fillRect(i * 135 + 20, 760, 8, 400); C.fillStyle = '#7d5f3a'; C.fillRect(0, 760, 1080, 16);
    C.fillStyle = GRASS; C.fillRect(0, gy - 60, 1080, 1920); for (let i = 0; i < 8; i++) { C.fillStyle = i % 2 ? GRASS : GRASS2; C.fillRect(0, gy - 60 + i * 110, 1080, 110); }
    const kh = ease('inOut', (t - tH) / 0.8), kg = ease('inOut', (t - tQ - 0.5) / 0.7);
    const pw = MOVES.talk(t, { yaw: 1.05, seed: 4, intensity: 0.4 }); pw.armR.sw = 0.5 + 0.75 * kh; pw.armR.el = 0.9 - 0.6 * kh; pw.armR.ab = 0.1; pw.handR = 'fist'; pw.face.expr = 'happy';
    const pa = MOVES.idle(t, { seed: 9 }); pa.yaw = -1.05; pa.face.expr = kg > 0.5 ? 'surprised' : 'neutral'; pa.armL.sw = pa.armR.sw = 0.2 + 0.9 * kg; pa.armL.el = pa.armR.el = 0.5 * kg; pa.handL = pa.handR = kg > 0.6 ? 'fist' : 'open';
    drawChar(WAQAR, pw, 300, gy, 1.02, { t }); drawChar(AFRIDI, pa, 790, gy, 1.02, { t });
    const [wx, wy] = jointPos(WAQAR, pw, 300, gy, 1.02, 'wriR'), [ax, ay] = jointPos(AFRIDI, pa, 790, gy, 1.02, 'wriR');
    const bx = lerp(wx, ax, kg), by = lerp(wy, ay, kg) - Math.sin(kg * Math.PI) * 40; heroBat(bx, by - 78, Math.PI + lerp(0.14, -0.1, kg), 0.33, 0.55 + 0.45 * Math.sin(t * 4) ** 2);
    topShade(); chip('AFRIDI KE MUTABIQ', 540, 292, { bg: AMB, fg: G, font: IF(900, 34), h: 62, a: fade(t, 0.15) });
    const kb = pop(t, tQ, 0.4); bubble('', 560, 560, kb, { size: 54, tailX: -250, tailY: 140, lines: ['"ISSE KHEL KAR DEKHO.', 'YEH SACHIN KA BALLA HAI."'] }); flash(t, tQ, 0.15);
    card(pop(t, tH + 0.5, 0.45), 540, 398, 960, 112, () => { text('SACHIN NE YEH BALLA WAQAR KO DIYA THA,', 0, -22, { font: IF(800, 27), fill: CR }); text('SIALKOT MEIN WAISA HI EK BANWANE KE LIYE', 0, 22, { font: IF(800, 27), fill: AMB }); }, { stroke: AMB, lw: 4 });
    chip('WAQAR YOUNIS', 300, 1186, { bg: PAK, fg: '#fff', font: AF(30), h: 46, padX: 20, a: fade(t, 0.3) }); chip('SHAHID AFRIDI', 790, 1186, { bg: PAK, fg: GOLD, font: AF(30), h: 46, padX: 20, a: fade(t, 0.3) });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* scoreboard: the innings ball by ball */
  s4: t => { const S = TL.shot('s4'), d = S.dur, f0 = W(4, 0.3), f50 = W(4, 0.56), f100 = W(4, 0.68), t6 = W(4, 0.82), t4 = W(4, 0.93);
    const rt = i => i < 18 ? lerp(f0, f50, i / 17) : i < 37 ? lerp(f50 + 0.1, f100, (i - 18) / 18) : f100 + 0.12 + (i - 37) * 0.1;
    let n = 0, runs = 0; SEQ.forEach((v, i) => { if (t >= rt(i)) { n++; runs += v; } }); stripes(t * 30); tint('rgba(4,20,14,0.5)');
    band('PEHLI ODI PARI · NUMBER 3 PAR', 286, pop(t, 0.1, 0.4), { bg: PAK, fg: GOLD, size: 54 });
    shake(t, f100, 0.4, 14, () => { box(540, 440, 960, 176, { bg: '#0b1410', stroke: runs >= 100 ? AMB : '#2a3a33', lw: 6 });
      text('RUN', 160, 380, { font: IF(800, 24), fill: TAN, ls: 3 }); text(String(runs), 160, 466, { font: AF(96), fill: runs >= 100 ? AMB : CR });
      text('GEND', 920, 380, { font: IF(800, 24), fill: TAN, ls: 3 }); text(String(n), 920, 466, { font: AF(96), fill: CR });
      const k5 = pop(t, f50, 0.35), k1 = pop(t, f100, 0.4); if (k5 > 0) withT(() => chip('50 · 18 GEND', 0, 0, { bg: '#22322b', fg: CR, font: AF(40), h: 62, padX: 26 }), { x: 540, y: 402, s: k5 });
      if (k1 > 0) withT(() => chip('100 · 37 GEND!', 0, 0, { bg: RED, font: AF(46), h: 70, padX: 28 }), { x: 540, y: 480, s: k1 }); });
    flash(t, f50, 0.18); flash(t, f100, 0.25, '255,183,3', 0.55);
    for (let i = 0; i < 40; i++) { const x = 84 + (i % 8) * 116, y = 552 + ((i / 8) | 0) * 106, v = SEQ[i], k = pop(t, rt(i), 0.22);
      const pu = v === 6 && t > t6 ? 0.1 * Math.max(0, Math.sin((t - t6) * 9)) * clamp(1.3 - (t - t6)) : v === 4 && t > t4 ? 0.1 * Math.max(0, Math.sin((t - t4) * 9)) * clamp(1.3 - (t - t4)) : 0; tile(x, y, 96, v, k, { idx: i + 1, pulse: pu }); }
    const k6 = pop(t, t6, 0.4), k4 = pop(t, t4, 0.4); if (k6 > 0) withT(() => chip('11 CHHAKKE', 0, 0, { bg: RED, font: AF(46), h: 70, padX: 30 }), { x: 330, y: 1118, s: k6 }); if (k4 > 0) withT(() => chip('6 CHAUKE', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 70, padX: 30 }), { x: 770, y: 1118, s: k4 });
    text('11 CHHAKKE = US WAQT EK ODI PARI KA RECORD BARABAR', 540, 1180, { font: IF(800, 23), fill: TAN, a: fade(t, t6 + 0.4) });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* stat bars over a top-down pitch: the old record, and the 11 balls from its holder */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tJ = W(5, 0.1), tA = W(5, 0.3), tB = W(5, 0.49), tE = W(5, 0.84), tR = W(5, 0.9), cx = 540, cy = 826; stripes(t * 30); tint('rgba(18,48,107,0.4)');
    band('SABSE TEZ ODI SHATAK: KITNI GEND?', 284, pop(t, 0.1, 0.4), { bg: 'rgba(5,24,17,0.92)', fg: CR, size: 46 });
    hbar('JAYASURIYA', 48, 48, 340, (t - tJ) / 0.7, { col: SL, fg: '#fff', lab2: 'v PAKISTAN · SINGAPORE · 2 APRIL 1996' });
    hbar('AFRIDI', 37, 48, 476, (t - tA) / 0.7, { col: AMB, fg: G, lab2: 'v SRI LANKA · NAIROBI · 4 OCTOBER 1996 · NAYA RECORD' });
    const slot = (tE - tB) / 11, nb = clamp(Math.floor((t - tB) / slot) + 1, 0, 11), last = tB + (nb - 1) * slot + slot * 0.55;
    shake(t, nb ? last : -9, 0.25, 9, () => { groundTop(cx, cy, 410, 200, { pl: 204, pw: 64 }); const b0 = [cx + 10, cy - 88], bt = [cx - 3, cy + 70];
      [[-230, 50], [-300, -40], [-140, -135], [180, -135], [310, -20], [240, 95], [70, 150], [-120, 135]].forEach(([dx, dy]) => dot(cx + dx, cy + dy, SL, { r: 11, ring: '#dfe6f5' })); dot(cx - 2, cy + 118, SL, { r: 12, ring: '#dfe6f5' });
      dot(b0[0], b0[1] - 16, SL, { r: 15, ring: GOLD, label: 'JAYASURIYA' }); dot(cx - 40, cy - 84, PAK, { r: 12, ring: GOLD }); dot(bt[0], bt[1], PAK, { r: 17, ring: GOLD }); text('AFRIDI', bt[0] + 86, bt[1] + 4, { font: IF(800, 24), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
      if (nb > 0 && t < tE + 0.2) { const u = (t - (tB + (nb - 1) * slot)) / (slot * 0.55); if (u < 1) ballFly(t, tB + (nb - 1) * slot, slot * 0.55, b0, [bt[0] + 6, bt[1] - 10], { r: 10, n: 4, col: WB }); else { const v = clamp((u - 1) / 0.8); FX.glow(bt[0], bt[1], 80 + v * 60, '255,255,220', 0.8 * (1 - v)); circle(bt[0], bt[1], 24 + v * 70); fillPath(null, `rgba(255,183,3,${1 - v})`, 7); } } });
    card(pop(t, tB - 0.2, 0.45), 540, 1136, 980, 104, () => { text('JAYASURIYA KI', -468, -20, { font: IF(800, 24), fill: TAN, align: 'left', ls: 2 }); text('11 GEND', -468, 20, { font: AF(44), fill: CR, align: 'left' });
      for (let i = 0; i < 11; i++) { const x = -212 + i * 41; if (i < nb && t >= tB + i * slot + slot * 0.55) ball(x, 2, 17, { col: WB, seam: SEAM }); else { circle(x, 2, 15); fillPath('#16241d', '#3b5a4e', 3); } }
      const kr = pop(t, tR, 0.4); if (kr > 0) withT(() => text('41 RUN!', 0, 0, { font: AF(70), fill: AMB }), { x: 362, y: 6, s: kr }); }, { bg: '#0b1410', stroke: t >= tR ? AMB : '#2a3a33', lw: 6 }); flash(t, tR, 0.22);
    chip('JAYASURIYA: 10 OVER · 94 RUN · 3 WICKET', 540, 1056, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 24), h: 44, a: fade(t, tR + 0.3) });
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper + the record's journey */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tR = W(6, 0.3), t17 = W(6, 0.44), tC = W(6, 0.7), tD = W(6, 0.97); stripes(t * 20); tint('rgba(4,20,14,0.3)');
    paper(t, 0.1, { y: 436, mast: 'KAHANI TIMES', date: 'NAIROBI · 4 OCT 1996 · PAK 371/9 · SL 289', head: ['PAKISTAN 82 RUN SE JEETA'], sub: 'MAN OF THE MATCH: SHAHID AFRIDI', hsize: 62, rot: -0.025 });
    board('SABSE TEZ ODI SHATAK', [['1996 · SHAHID AFRIDI', '37 GEND', { t0: tR + 0.3 }], ['RECORD KAYAM RAHA', '17 SAAL +', { t0: t17, lcol: TAN, col: CR, lsize: 30, vsize: 50 }], ['2014 · COREY ANDERSON', '36 GEND', { t0: tC, col: CR }], ['2015 · AB DE VILLIERS', '31 GEND', { t0: tD, col: CR, lcol: TAN }]], t, tR, { y: 668, rowH: 80, vsize: 56 });
    flash(t, t17, 0.18); flash(t, tC, 0.18);
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at; stripes(t * 20, true); tint('rgba(30,122,70,0.3)'); FX.glow(540, 1050, 640, '255,210,140', 0.22);
    const p = MOVES.powerPose(t, { yaw: 0.15, expr: 'happy' }); drawChar(AFRIDI, p, 470, 1700, 1.5, { t }); const [hx, hy] = jointPos(AFRIDI, p, 470, 1700, 1.5, 'wriR'); heroBat(hx - 12, hy - 120, Math.PI - 0.12, 0.5, 0.8); foot(GOLD);
    text('AAPNE SABSE TEZ PARI', 540, 320, { font: AF(76), fill: CR, a: fade(t, va + 0.1), shadow: 'rgba(0,0,0,0.4)' });
    const kq = pop(t, va + 1.1, 0.4); if (kq > 0) withT(() => text('KAUN SI DEKHI?', 0, 0, { font: AF(116), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }), { x: 540, y: 440, s: kq * (1 + 0.03 * Math.sin(t * 9)) });
    chip('37 GEND · 102 RUN · 11 CHHAKKE', 540, 560, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 28), h: 54, a: fade(t, va + 1.6) }); },
    { q: 'SABSE TEZ PARI KAUN SI?', next: 'YUVRAJ KE 6 CHHAKKE' }),
};
window.drawCover = () => { coverBase('37 GEND MEIN SHATAK', 'BALLA KISKA THA?', 'SHAHID AFRIDI · NAIROBI 1996', { s1: 100, s2: 116, band: PAK, c1: '#fff', c2: AMB });
  text('37', 540, 1150, { font: AF(640), fill: 'rgba(242,194,48,0.1)' }); FX.glow(540, 1100, 560, '255,210,140', 0.2);
  const p = MOVES.powerPose(0.5, { yaw: 0.15, expr: 'happy' }); drawChar(AFRIDI, p, 450, 1600, 1.35, { t: 0 }); const [hx, hy] = jointPos(AFRIDI, p, 450, 1600, 1.35, 'wriR'); heroBat(hx - 14, hy - 132, Math.PI - 0.12, 0.55, 0.9);
  text('?', 820, 1020, { font: AF(400), fill: AMB, shadow: 'rgba(0,0,0,0.45)' });
  chip('17 SAAL TAK SABSE TEZ ODI SHATAK', 540, 1648, { bg: RED, font: AF(40), h: 72 }); coverFoot(); };
ckBoot();
