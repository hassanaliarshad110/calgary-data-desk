/* scenes_3.js — chapter 3 "Kaptaan ki pari" (s18–s32): the rebuild, the partnerships, the storm, the record. */
/* s18 character close-up: no hurry */
DRAW_FN.s18 = shot(18, (t) => { const t1 = SG(18, 1), gy = sideOn(t, { gy: 830 }); stumpSet(250, gy + 30, 1.6); const ph = (t * 0.55) % 1, sw = ph < 0.5 ? 0 : 0.22 * Math.sin((ph - 0.5) * 2 * Math.PI);
  batter(KAPIL, t, 520, gy + 60, 1.5, sw); if (ph > 0.5 && ph < 0.95) ball(lerp(1500, 690, ease('out', (ph - 0.5) / 0.22)) + (ph > 0.72 ? (ph - 0.72) * 500 : 0), gy - 40 + (ph > 0.72 ? (ph - 0.72) * 300 : 0), 20, { rot: t * 20 });
  chip('JALDBAAZI NAHI', 1300, 250, { bg: INB, font: AF(72), h: 112, padX: 50, a: fade(t, 0.3) * (1 - fade(t, t1 - 0.1, 0.2)) });
  quoteCard('Meri pehli koshish yahi thi ki zyada se zyada over khele jaayein.', 'KAPIL DEV', 1320, 380, 960, pop(t, t1 + 0.3, 0.45), { size: 48 });
});
/* s19 pitch map: sixty with Binny, in ones and twos */
DRAW_FN.s19 = shot(19, (t) => { const t1 = SG(19, 1); bgDark(t, { speed: 0.04 }); const [X, Y, pl] = topGround(600, 470, 500, 390);
  const c = Math.floor(t / 1.5), u = (t % 1.5) / 1.5, ang = hash(c * 7 + 1) * TAU, R = 190 + hash(c * 3) * 120, bx = X + Math.cos(ang) * R * 1.2 * ease('out', u * 1.6), by = Y + pl / 2 - 30 + Math.sin(ang) * R * ease('out', u * 1.6);
  ball(clamp(bx, 150, 1050), clamp(by, 130, 810), 11); const run = ease('inOut', clamp((u - 0.1) / 0.6)), fl = c % 2; dot(X - 22, lerp(Y + pl / 2 - 30, Y - pl / 2 + 30, fl ? 1 - run : run), INB, { r: 15, label: 'KAPIL' }); dot(X + 22, lerp(Y - pl / 2 + 30, Y + pl / 2 - 30, fl ? 1 - run : run), '#5b8fd9', { r: 15, label: 'BINNY', below: true });
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.4; dot(600 + Math.cos(a) * 360, 470 + Math.sin(a) * 280, ZIM, { r: 11, ring: CR }); }
  board('KAPIL DEV + ROGER BINNY', [['SAAJHEDARI', count(60, (t - 0.4) / (t1 - 0.2)) + ' RUN', { t0: 0.4 }], ['IS MEIN KAPIL KE CHAUKE', '0', { t0: t1 + 0.4, col: BAD }]], t, 0.2, { x: 1440, y: 190, w: 780, rowH: 120, vsize: 80, lsize: 34 });
  chip('BAS EK-EK, DO-DO RUN', 1440, 640, { bg: AMB, fg: NAVY, font: AF(54), h: 92, padX: 40, a: fade(t, SF(19, 1, 0.72)) }); chip('17/5 → 77/6', 1440, 760, { bg: INK, fg: CR, font: AF(44), h: 72, a: fade(t, SF(19, 0, 0.6)) });
});
/* s20 scoreboard: 77 for 6, 78 for 7 */
DRAW_FN.s20 = shot(20, (t) => { const t1 = SG(20, 1), t2 = SG(20, 2); bgDark(t, { speed: 0.06 }); const runs = t < 0.3 ? 17 : t < t1 ? lerp(17, 77, ease('out', (t - 0.3) / 0.8)) : 78;
  inningsBar(180, 230, 1560, 266, runs, [[17, '17/5', 0], [77, '77/6', 0.6, BAD], [78, '78/7', t1 + 0.1, BAD]], t, { label: 'BHARAT KI PARI · 60 OVER' }); text('266', 1740, 200, { font: IF(800, 24), fill: 'rgba(244,236,216,0.4)', align: 'right' });
  [['ROGER BINNY', '22', 0.5, 560], ['RAVI SHASTRI', '1', t1 + 0.1, 1360]].forEach(([nm, r, t0, x]) => { shake(t, t0 + 0.1, 0.35, 14, () => card(pop(t, t0, 0.4), x, 560, 520, 280, () => { text(nm, -230, -84, { font: AF(52), fill: CR, align: 'left' }); text(r, -230, 40, { font: AF(150), fill: AMB, align: 'left' }); chip('OUT', 150, 60, { bg: RED, font: AF(48), h: 70 }); withT(() => wicketIcon(0, 0, 1, 0, 0.7), { x: 170, y: -40 }); }, { bg: NAVY, stroke: '#7a2a30', lw: 7, r: 26 })); flash(t, t0 + 0.05, 0.16, '255,80,80', 0.22); });
  if (t > t2) { dim(0.6 * fade(t, t2, 0.2)); shake(t, t2, 0.5, 22, () => scoreBig('BHARAT', 78, 7, CX, 480, pop(t, t2, 0.35), { size: 300, w: 900 })); }
});
/* s21 partnership with Madan Lal, and the break at 106 for 7 */
DRAW_FN.s21 = shot(21, (t) => { const t1 = SG(21, 1), gy = sideOn(t); stumpSet(1700, gy + 30, 1.25); stumpSet(240, gy + 30, 1.25);
  batter(KAPIL, t, 800, gy + 46, 1.0, 0.1 + 0.1 * Math.sin(t * 2)); stand(MADAN, t, 1130, gy + 46, 0.95, { yaw: -0.9, expr: 'determined', seed: 3 }); bat(1090, gy - 150, -0.35, 0.8);
  plate('KAPIL DEV + MADAN LAL', '78/7 SE 140/8', INB, 640, 230, pop(t, 0.2, 0.45), { size: 60 }); bigNum(count(62, (t - 0.5) / 1.6) + ' RUN', 1400, 250, pop(t, 0.5, 0.4), { size: 150, label: 'SAAJHEDARI' });
  if (t > t1) { dim(0.5 * fade(t, t1, 0.25)); const u = t - t1; withT(() => { circle(0, 0, 60); fillPath(AMB, NAVY, 6); C.fillStyle = NAVY; C.fillRect(-6, -90, 12, 34); circle(0, 62 + 0, 12); fillPath(NAVY); }, { x: 520, y: 430, s: pop(u, 0.1, 0.4), r: Math.sin(t * 22) * 0.18 * (1 - fade(u, 1.2, 0.5)) });
    text('BREAK', 520, 560, { font: AF(70), fill: CR, a: fade(u, 0.2), ls: 8 }); scoreBig('BHARAT', 106, 7, 1140, 470, pop(u, 0.3, 0.4), { size: 240, w: 820 }); }
});
/* s22 the superstition: nobody moves */
DRAW_FN.s22 = shot(22, (t) => { const t1 = SG(22, 1); room(t, { wall: '#d8cdb0', fy: 840, floor: '#8a7a62' }); C.fillStyle = '#f4ecd8'; C.fillRect(0, 700, W, 18); for (let x = 30; x < W; x += 90) C.fillRect(x, 718, 12, 122); C.fillStyle = GRASS; C.fillRect(0, 0, 0, 0);
  bench(560, 660, 1240); [SRIK, GAVASKAR, AMARNATH, YASHPAL, BINNY].forEach((sp, i) => { const p = sitPose(0, 0, i + 1, true); p.face.expr = 'surprised'; p.armL.sw = p.armR.sw = 0.9; p.armL.el = p.armR.el = 0.2; drawChar(sp, p, 660 + i * 240, 820, 0.8, { t: 0 }); });
  const mp = MOVES.point(t, { yaw: 0.9 }); mp.face.expr = 'angry'; drawChar(MANAGER, mp, 300, 880, 1.05, { t }); bubble(['KOI APNI JAGAH SE', 'NAHI HILEGA!'], 620, 210, pop(t, SF(22, 0, 0.45), 0.4) * (1 - fade(t, t1 - 0.1, 0.2)), { size: 62, tailX: -260, tailY: 200 });
  chip('TEAM MANAGER KA HUKM', 620, 380, { bg: RED, font: IF(900, 30), h: 60, a: fade(t, SF(22, 0, 0.6)) * (1 - fade(t, t1 - 0.1, 0.2)) });
  if (t > t1) quoteCard('Hum itne andhvishwasi ho gaye the ki hil bhi nahi sakte the.', 'K. SRIKKANTH', 1180, 300, 1020, pop(t, t1 + 0.3, 0.45), { size: 46 });
});
/* s23 140 for 8, and Kirmani walks in */
DRAW_FN.s23 = shot(23, (t) => { const t1 = SG(23, 1), gy = sideOn(t); stumpSet(1700, gy + 30, 1.25); batter(KAPIL, t, 1500, gy + 46, 0.95, 0.05, { dir: -1 });
  shake(t, 0.2, 0.45, 18, () => scoreBig('BHARAT', 140, 8, 560, 330, pop(t, 0.12, 0.4) * (1 - 0.25 * fade(t, t1 - 0.2, 0.3)), { size: 230, w: 800, sub: 'MADAN LAL 17 · OUT' }));
  if (t > t1 - 0.2) { const u = t - t1 + 0.2, x = lerp(-80, 760, ease('out', u / 1.6)); const p = u < 1.6 ? MOVES.walk(t, { speed: 1.2, yaw: Math.PI / 2 }) : MOVES.idle(t, {}); if (u >= 1.6) p.yaw = 0.9; p.face.expr = 'determined'; p.handR = 'fist'; drawChar(KIRMANI, p, x, gy + 46, 0.95, { t }); const [hx, hy] = jointPos(KIRMANI, p, x, gy + 46, 0.95, 'wriR'); bat(hx, hy, 0.25, 0.8);
    plate('SYED KIRMANI', 'WICKETKEEPER · No. 10', INB, 1240, 300, pop(u, 0.7, 0.45), { size: 72 }); }
});
/* s24 two-shot: the conversation in the middle */
DRAW_FN.s24 = shot(24, (t) => { const t1 = SG(24, 1), gy = sideOn(t, { gy: 840 }); const pk = MOVES.talk(t, { yaw: 0.95, intensity: t < t1 ? 1 : 0.2 }); drawChar(KIRMANI, pk, 660, gy + 60, 1.25, { t }); const pp = MOVES.talk(t, { yaw: -0.95, intensity: t > t1 ? 1 : 0.2, seed: 6, expr: 'determined' }); drawChar(KAPIL, pp, 1270, gy + 60, 1.3, { t });
  const k0 = pop(t, SF(24, 0, 0.35), 0.4) * (t > t1 ? 0.0 + (1 - fade(t, t1 - 0.05, 0.2)) : 1); bubble(['MAIN AAPKO ZYADA SE', 'ZYADA STRIKE DOONGA.'], 560, 210, k0, { size: 58, tailX: 60, tailY: 190 });
  bubble(['KIRI BHAI, HUMEIN POORE', '60 OVER KHELNE HAIN.'], 1340, 200, pop(t, t1 + 0.15, 0.4), { size: 58, tailX: -40, tailY: 190, bg: AMB, fg: NAVY });
  chip('KIRMANI', 660, 950 - 480 + 440, { bg: INK, fg: CR, font: IF(900, 26), h: 48, a: 0 });
});
/* s25 pitch map: a pitch at the edge of the square, one short boundary */
DRAW_FN.s25 = shot(25, (t) => { const t1 = SG(25, 1), t2 = SG(25, 2); bgDark(t, { speed: t > t2 ? 0.14 : 0.04 }); const [X, Y, pl] = topGround(900, 450, 640, 390, { px: 400 });
  text('TOOFAN!', 320, 330, { font: AF(190), fill: AMB, a: fio(t, 0.1, t1 - 0.05, 0.25), shadow: SH });
  if (t > t1) { const a = fade(t, t1 + 0.3); C.save(); C.globalAlpha = a; C.strokeStyle = AMB; C.lineWidth = 7; C.setLineDash([14, 10]); C.beginPath(); C.moveTo(X + 40, Y); C.lineTo(1532, Y); C.stroke(); C.beginPath(); C.moveTo(X - 40, Y); C.lineTo(268, Y); C.strokeStyle = 'rgba(244,236,216,0.6)'; C.stroke(); C.setLineDash([]); C.restore();
    chip('CHHOTI BOUNDARY', 1650, 250, { bg: AMB, fg: NAVY, font: AF(46), h: 76, a }); chip('LAMBI BOUNDARY', 640, Y - 54, { bg: INK, fg: CR, font: IF(800, 28), h: 54, a }); chip('PITCH: SQUARE KE KINARE', X - 30, 130, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, t1 + 0.1) }); }
  dot(X, Y + pl / 2 - 30, INB, { r: 15 });
  if (t > t2) { const u = t - t2; for (let i = 0; i < 9; i++) { const t0 = 0.1 + i * 0.42, six = i % 3 !== 0, ang = -0.75 + hash(i * 5 + 2) * 1.5, d = six ? 300 + hash(i) * 70 : 232, p1 = [X + Math.cos(ang) * d, Y + pl / 2 - 30 + Math.sin(ang) * d * 0.85];
      ballFly(u, t0, 0.5, [X, Y + pl / 2 - 30], p1, { arc: six ? 70 : 0, r: 12, e: 'out' }); const k = pop(u, t0 + 0.5, 0.3); if (k > 0 && u < t0 + 1.5) withT(() => { circle(0, 0, 40); fillPath(six ? RED : CR, NAVY, 5); text(six ? '6' : '4', 0, 4, { font: AF(56), fill: six ? '#fff' : G }); }, { x: p1[0], y: p1[1], s: k * (1 - fade(u, t0 + 1.2, 0.3)) }); } }
});
/* s26 stadium wide: sixes onto the marquees, and one into a garden */
DRAW_FN.s26 = shot(26, (t) => { const t1 = SG(26, 1);
  if (t < t1) { const c = Math.floor((t - 0.2) / 0.95), u = ((t - 0.2) % 0.95) / 0.95, tx = [230, 1690, 520, 1400][((c % 4) + 4) % 4], ti = [0, 3, 1, 2][((c % 4) + 4) % 4]; const gy = countyWide(t, { cheer: 1, shakeTent: u > 0.62 ? ti : -1, shakeK: Math.sin(u * 60) * 0.05 * (1 - u), clubhouse: true }); batter(KAPIL, t, 930, gy + 300, 0.62, clamp(u * 3));
    if (t > 0.2 && u < 0.64) ballFly(u, 0.02, 0.6, [960, gy + 180], [tx, gy - 190], { arc: 300, r: 15, e: 'out' }); const k = t > 0.2 ? pop(u, 0.62, 0.25) : 0; if (k > 0) { FX.impactStar(u, { x: tx, y: gy - 230, t0: 0.62, size: 0.9, word: '6!' }); } chip('CHHAKKE TAMBUON PAR', CX, 200, { bg: RED, font: AF(64), h: 104, padX: 46, a: fade(t, 0.5) }); }
  else { const u = t - t1; daySky('#9fd3ea', '#eef0d2', 600); C.save(); C.translate(0, -120); cloud(400, 130, 1.1); cloud(1300, 100, 0.9); treeLine(640, 11); C.fillStyle = GRASS; C.fillRect(0, 700, 800, 520); C.fillStyle = '#6fae5a'; C.fillRect(1010, 700, 910, 520); C.fillStyle = '#9a8f78'; C.fillRect(800, 700, 210, 520);
    withT(() => { rr(-230, -260, 460, 260, 4); fillPath('#f1ead6', '#b9ad92', 5); poly([[-260, -260], [0, -380], [260, -260]]); fillPath('#8c3b30', '#5e241c', 5); for (let i = -2; i <= 2; i++) { rr(i * 84 - 26, -200, 52, 80, 3); fillPath('#33443c'); } rr(-230, -90, 460, 14, 2); fillPath('#b9ad92'); }, { x: 620, y: 720 }); chip('CLUB HOUSE', 620, 760, { bg: INK, fg: CR, font: IF(900, 26), h: 48 });
    C.fillStyle = '#7a5a3a'; for (let x = 880; x < 1010; x += 26) { C.fillRect(x, 610, 16, 110); } C.fillRect(870, 640, 150, 12); house(1500, 720, 1.25); for (let i = 0; i < 12; i++) { const fx = 1060 + i * 70 + hash(i) * 20, fy = 800 + hash(i * 3) * 90; C.fillStyle = '#3d8250'; C.fillRect(fx - 2, fy, 4, 26); circle(fx, fy, 11); fillPath(['#e63946', '#ffd166', '#f4a8c0'][i % 3]); }
    const p = ballFly(u, 0.25, 1.5, [-40, 620], [1200, 838], { arc: 560, r: 17, keep: true }); if (u > 1.75) { FX.dust(u, { x: 1200, y: 850, t0: 1.75, col: '120,170,90' }); const b = Math.abs(Math.sin((u - 1.75) * 7)) * 50 * Math.max(0, 1 - (u - 1.75) / 1.2); }
    C.restore(); chip('GEND PADOS KE BAGHEECHE MEIN!', 1300, 150, { bg: AMB, fg: NAVY, font: AF(58), h: 96, padX: 44, a: fade(u, 1.9) }); chip('DARSHAKON KI YAAD', 1300, 246, { bg: INK, fg: TAN, font: IF(800, 26), h: 50, a: fade(u, 2.2) }); }
});
/* s27 the hundred: the first by an Indian in one-day internationals */
DRAW_FN.s27 = shot(27, (t) => { const t1 = SG(27, 1); const gy = countyWide(t, { cheer: 1 }); dim(0.35); FX.glow(1240, 380, 520, '255,183,3', 0.3);
  bigNum('100', 1240, 330, pop(t, 0.1, 0.5), { size: 420, col: AMB }); FX.confetti(t, { t0: 0.2, n: 120 });
  const p = MOVES.powerPose(t, { yaw: 0.15 }); p.face.expr = 'happy'; drawChar(KAPIL, p, 470, 900, 1.3, { t }); const [hx, hy] = jointPos(KAPIL, p, 470, 900, 1.3, 'wriR'); bat(hx, hy - 6, Math.PI + 0.25, 1.0);
  plate('ODI MEIN KISI BHARATIYA KA PEHLA SHATAK', 'KAPIL DEV · 18 JUNE 1983', INB, 1240, 660, pop(t, t1 + 0.2, 0.45), { size: 54 });
});
/* s28 a new bat, and seventy-five more */
DRAW_FN.s28 = shot(28, (t) => { const t1 = SG(28, 1); bgStripes(t * (t > t1 ? 160 : 30)); FX.glow(CX, 480, 640, '255,210,140', 0.16);
  if (t < t1) { const sw = ease('inOut', (t - SF(28, 0, 0.45)) / 0.6); withT(() => bat(0, -150, 0, 3.0, { blade: '#d9c08a' }), { x: lerp(960, 420, sw), y: 470, r: lerp(0, -0.25, sw), a: lerp(1, 0.45, sw) }); text('PURANA BALLA', lerp(960, 420, sw), 820, { font: IF(800, 30), fill: TAN, ls: 5, a: fade(t, 0.2) });
    const k = pop(t, SF(28, 0, 0.5), 0.5); withT(() => bat(0, -150, 0, 3.2, { blade: '#f0deb0', wide: 3 }), { x: 1180, y: 470, s: k, r: 0.12 }); if (k > 0) { FX.glow(1180, 470, 300, '255,183,3', 0.3 * clamp(k)); chip('NAYA BALLA', 1180, 820, { bg: AMB, fg: NAVY, font: AF(52), h: 84, a: clamp(k) }); FX.stars(t, { x: 1180, y: 300, rad: 190, n: 6 }); } }
  else { const u = t - t1, v = Math.round(lerp(100, 175, ease('inOut', u / 2.2))); FX.speedLines(t, { cx: CX, cy: 420, n: 70, a: 0.35, inner: 420 }); bigNum(String(v) + (v >= 175 ? '*' : ''), CX, 400, 1 + 0.03 * Math.sin(t * 30) * (v < 175 ? 1 : 0), { size: 420, col: AMB }); chip('SHATAK KE BAAD: +75 RUN', CX, 730, { bg: RED, font: AF(64), h: 104, padX: 48, a: fade(u, 0.3) }); }
});
/* s29 the umpire's news at 171, and the old record */
DRAW_FN.s29 = shot(29, (t) => { const t1 = SG(29, 1), gy = sideOn(t, { cheer: 1 }); stumpSet(1500, gy + 30, 1.25); const up = MOVES.talk(t, { yaw: 0.8, intensity: 1 }); drawChar(UMPIRE, up, 760, gy + 50, 1.05, { t }); batter(KAPIL, t, 1240, gy + 50, 1.05, 0.02, { dir: -1, expr: 'happy' });
  chip('171 PAAR!', 1500, 200, { bg: AMB, fg: NAVY, font: AF(72), h: 110, padX: 44, a: fade(t, 0.25) * (1 - fade(t, t1 - 0.1, 0.2)) });
  bubble(['YEH ODI CRICKET KA', 'SABSE BADA SCORE HAI!'], 640, 230, pop(t, SF(29, 0, 0.5), 0.4) * (1 - fade(t, t1 - 0.1, 0.2)), { size: 60, tailX: 90, tailY: 200 }); chip('UMPIRE BARRIE MEYER', 640, 420, { bg: INK, fg: CR, font: IF(900, 28), h: 54, a: fade(t, SF(29, 0, 0.6)) * (1 - fade(t, t1 - 0.1, 0.2)) });
  if (t > t1 - 0.1) { dim(0.72 * fade(t, t1 - 0.1, 0.25)); text('ODI MEIN SABSE BADA SCORE (US WAQT)', CX, 190, { font: AF(66), fill: CR, a: fade(t, t1), ls: 2 });
    hbar('GLENN TURNER · NEW ZEALAND · 1975', 171, 180, 240, 300, 1440, (t - t1 - 0.2) / 0.9, { col: TAN, star: true, h: 120, vsize: 90 }); hbar('KAPIL DEV · BHARAT · 1983', 175, 180, 240, 480, 1440, (t - t1 - 0.9) / 1.0, { col: AMB, star: true, h: 150, vsize: 116 }); stamp('NAYA RECORD', 1380, 730, t, t1 + 2.0, { size: 84, col: RED }); }
});
/* s30 the numbers: 175 not out, 138 balls, 16 fours, 6 sixes */
DRAW_FN.s30 = shot(30, (t) => { const t1 = SG(30, 1), t2 = SG(30, 2); bgDark(t, { speed: 0.1, cx: 560 }); FX.glow(560, 450, 520, '255,183,3', 0.22);
  chip('60 OVER POORE', 560, 150, { bg: CR, fg: G, font: AF(52), h: 84, a: fade(t, 0.15) }); if (t < t1) bigNum('60', 560, 440, pop(t, 0.1, 0.4) * (1 - fade(t, t1 - 0.2, 0.2)), { size: 400, col: CR, label: 'OVER', lsize: 44 }); for (let i = 0; i < 60; i++) { const on = t * 60 / Math.max(0.4, t1 - 0.1) > i; rr(180 + (i % 30) * 26, 760 + ((i / 30) | 0) * 30, 20, 20, 5); fillPath(on ? AMB : 'rgba(244,236,216,0.15)'); } bigNum('175*', 560, 440, pop(t, t1, 0.5), { size: 400, col: AMB, label: 'KAPIL DEV · NAABAAD', lsize: 40 });
  [['138', 'GEND', SF(30, 1, 0.3), CR], ['16', 'CHAUKE', t2 + 0.05, OKG], ['6', 'CHHAKKE', SF(30, 2, 0.55), BAD]].forEach(([n, l, t0, c], i) => card(pop(t, t0, 0.4), 1400, 250 + i * 230, 640, 200, () => { text(n, -280, 6, { font: AF(150), fill: c, align: 'left' }); text(l, 280, 8, { font: AF(70), fill: CR, align: 'right' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 7 }));
});
/* s31 the scorecard: 266 for 8, and nobody else past 24 */
DRAW_FN.s31 = shot(31, (t) => { const t1 = SG(31, 1), t2 = SG(31, 2); bgDark(t, { speed: 0.03 }); const hl = t > t2;
  const R = [['GAVASKAR', '0'], ['SRIKKANTH', '0'], ['AMARNATH', '5'], ['PATIL', '1'], ['YASHPAL SHARMA', '9'], ['KAPIL DEV', '175*'], ['BINNY', '22'], ['SHASTRI', '1'], ['MADAN LAL', '17'], ['KIRMANI', '24*']];
  board('BHARAT · TUNBRIDGE WELLS · 18 JUNE 1983', R.map(([n, v], i) => [n, v, { t0: 0.15 + i * 0.05, hl: i === 5 || (i === 9 && t < t1), col: i === 5 ? AMB : hl ? 'rgba(244,236,216,0.45)' : CR, lcol: i === 5 || !hl ? CR : 'rgba(244,236,216,0.55)' }]), t, 0.05, { x: 540, y: 120, w: 860, rowH: 62, vsize: 46, lsize: 28, step: 0 });
  card(pop(t, SF(31, 0, 0.3), 0.45), 1420, 240, 800, 250, () => { text('9vaan WICKET · KAPIL + KIRMANI', 0, -78, { font: IF(800, 28), fill: TAN, ls: 3 }); text('126*', -40, 30, { font: AF(150), fill: AMB }); text('NAABAAD', 250, 44, { font: IF(800, 28), fill: CR, ls: 3 }); }, { bg: NAVY, stroke: AMB, lw: 6 });
  card(pop(t, t1 + 0.05, 0.45), 1420, 510, 800, 230, () => { text('BHARAT', -350, -64, { font: IF(800, 30), fill: TAN, ls: 6, align: 'left' }); text('266/8', -350, 34, { font: AF(150), fill: AMB, align: 'left' }); text('60 OVER', 350, 44, { font: IF(800, 30), fill: CR, ls: 3, align: 'right' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 7 });
  card(pop(t, t2 + 0.2, 0.45), 1420, 750, 800, 170, () => { text('KAPIL KE ALAWA KOI', -350, -30, { font: IF(800, 30), fill: CR, ls: 2, align: 'left' }); text('25 TAK NAHI PAHUNCHA', -350, 32, { font: AF(60), fill: BAD, align: 'left' }); }, { bg: NAVY, stroke: RED, lw: 6 });
});
/* s32 a cup of water, Gavaskar's verdict, and Kirmani's "Diwali" */
DRAW_FN.s32 = shot(32, (t) => { const t1 = SG(32, 1), t2 = SG(32, 2);
  if (t < t2) { const gy = sideOn(t, { cheer: 1 }); const x = lerp(260, 940, ease('out', t / (t1 - 0.3))); const wk = t < t1 - 0.3; const p = wk ? MOVES.walk(t, { speed: 1.1, yaw: Math.PI / 2 }) : MOVES.idle(t, {}); if (!wk) p.yaw = 0.9; p.face.expr = 'happy'; p.handR = 'fist'; drawChar(KAPIL, p, x, gy + 50, 1.05, { t }); const [hx, hy] = jointPos(KAPIL, p, x, gy + 50, 1.05, 'wriR'); bat(hx, hy, 0.25, 0.9);
    const g = MOVES.idle(t, { seed: 4 }); g.yaw = -0.9; g.armL.sw = 1.1; g.armL.el = 0.5; g.face.expr = 'happy'; drawChar(GAVASKAR, g, 1240, gy + 50, 1.0, { t }); const [cx, cy] = jointPos(GAVASKAR, g, 1240, gy + 50, 1.0, 'wriL'); withT(() => { poly([[-16, -22], [16, -22], [12, 20], [-12, 20]]); fillPath('#e8f3f8', '#7aa0b0', 3); C.fillStyle = 'rgba(120,190,230,0.8)'; C.fillRect(-11, -8, 22, 26); }, { x: cx - 8, y: cy - 10 });
    plate('SUNIL GAVASKAR', 'PAANI KE SAATH INTEZAAR', INB, 1420, 250, pop(t, SF(32, 0, 0.5), 0.45) * (1 - fade(t, t1 - 0.1, 0.2)), { size: 58 });
    if (t > t1) quoteCard('ODI mein isse behtar pari maine nahi dekhi.', 'SUNIL GAVASKAR (BAAD MEIN)', 1000, 240, 1100, pop(t, t1 + 0.25, 0.45), { size: 52 }); }
  else { const u = t - t2; const gy = countyWide(t, { cheer: 1 }); dim(0.62, '10,8,30'); for (let i = 0; i < 7; i++) { const t0 = 0.2 + i * 0.5, x = 260 + hash(i * 3 + 1) * 1400, y = 150 + hash(i * 5) * 260; if (u > t0 && u < t0 + 1.6) { FX.sparks(u, { x, y, t0, n: 46, seed: i + 3 }); FX.glow(x, y, 160 * (1 - (u - t0) / 1.6), ['255,183,3', '255,120,120', '140,220,255'][i % 3], 0.5 * (1 - (u - t0) / 1.6)); } }
    quoteCard('Us din Tunbridge Wells mein Diwali thi.', 'SYED KIRMANI', CX, 560, 1100, pop(u, 0.35, 0.45), { size: 58 }); }
});
