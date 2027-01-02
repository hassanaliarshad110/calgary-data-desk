/* scenes_1.js — cold open (s00–s02), chapter 1 "Garam series" (s03–s04), chapter 2 "Peeli cheez" (s05–s08) and chapter 3 "Qaboolnama" (s09–s12).
   Scores, dates, names and quotations on screen come from the fact-checked claims table (claims.md). */
function grassBg(t) { C.fillStyle = grad(0, 0, 0, H, [[0, '#2f7d46'], [1, '#245f38']]); C.fillRect(0, 0, W, H); C.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < 9; i++) C.fillRect(0, i * 130 + 40, W, 56); }

/* s00 cold open: Sydney airport; captain a week before, still number one; the father behind him */
DRAW_FN.s00 = shot(0, t => segs(0, t, [
  (u, d) => { airportHall(t); dim(0.28); standing(SMITH_S, t, 960, 960, 1.28, { expr: 'sad', head: 0.12 }); mics(960, 800, 7, 1.15); reporters(t, 3); flashes(t, 1, 4);
    plate('SYDNEY AIRPORT', '29 MARCH 2018', AMB, 430, 260, pop(u, 0.15, 0.45), { size: 92, w0: 600 }); bigNum('28', 1520, 230, pop(u, d * 0.62, 0.45), { size: 200, label: 'SAAL KA KHILADI', lsize: 32 }); },
  (u, d) => { bgDark(t, { speed: 0.06 }); card(pop(u, 0.15, 0.45), 520, 400, 780, 440, () => { text('EK HAFTA PEHLE', 0, -160, { font: IF(800, 30), fill: TAN, ls: 6 }); armband(0, -30, 1.3); text('AUSTRALIA KE KAPTAAN', 0, 130, { font: AF(66), fill: CR }); }, { stroke: AMB });
    card(pop(u, d * 0.5, 0.45), 1400, 400, 780, 440, () => { text('TEST BALLEBAAZ RANKING', 0, -160, { font: IF(800, 30), fill: TAN, ls: 4 }); text('#1', 0, -10, { font: AF(230), fill: AMB }); text('AB BHI NUMBER 1', 0, 150, { font: AF(58), fill: CR }); }, { stroke: AMB }); },
  (u, d) => { airportHall(t); dim(0.5); portrait(PETER, 1290, 330, 170, t, { expr: 'sad', ring: '#9fb0c2', bg: '#5a6570', yaw: -0.2 }); nameTag('PITA · PETER SMITH', 1290, 545, fade(u, 0.5)); portrait(SMITH_S, 800, 440, 300, t, { expr: 'sad', ring: AMB, bg: '#4a5560', yaw: 0.12 }); mics(800, 830, 7, 1.2); flashes(t, 5, 3); }
]), { tag: false, logoA: 0 });

/* s01 five days earlier in Cape Town; what it cost; the title */
DRAW_FN.s01 = shot(1, t => segs(1, t, [
  (u, d) => { bgDark(t, { speed: 0.08 }); plate('STEVE SMITH', 'AUSTRALIA', AMB, CX, 150, pop(u, 0.1, 0.45), { size: 92, w0: 560 }); dateCard(29, 'MARCH', 1560, 500, pop(u, d * 0.24, 0.4), { sub: 'SYDNEY' }); dateCard(24, 'MARCH', 360, 500, pop(u, d * 0.38, 0.4), { sub: 'CAPE TOWN' });
    arrowTo(1390, 420, 540, 420, AMB, fade(u, d * 0.38), 14); text('5 DIN PEHLE', CX, 350, { font: AF(84), fill: CR, a: fade(u, d * 0.38), shadow: SH }); const k = pop(u, d * 0.7, 0.45); if (k > 0) withT(() => { FX.glow(0, 0, 240, '255,210,31', 0.5); yellowBit(0, 0, 2.2, 0.15 + Math.sin(t * 2) * 0.05); }, { x: CX, y: 590, s: k });
    text('EK CHHOTI SI PEELI CHEEZ', CX, 730, { font: IF(800, 34), fill: AMB, ls: 5, a: fade(u, d * 0.78) }); },
  (u, d) => { bgDark(t, { speed: 0.06 }); const X = [300, 740, 1180, 1620], T0 = [0.15, d * 0.22, d * 0.45, d * 0.72];
    card(pop(u, T0[0], 0.4), X[0], 420, 390, 430, () => { ball(0, -40, 100, { rot: t }); text('EK GEND', 0, 140, { font: AF(64), fill: CR }); }, { stroke: '#2a3a33' });
    card(pop(u, T0[1], 0.4), X[1], 420, 390, 430, () => { sandSheet(0, -40, 0.72, -0.06); text('REGMAAL', 0, 140, { font: AF(64), fill: AMB }); }, { stroke: AMB });
    card(pop(u, T0[2], 0.4), X[2], 420, 390, 430, () => { text('3', 0, -30, { font: AF(240), fill: BAD }); text('KHILADI · BAN', 0, 140, { font: AF(58), fill: CR }); }, { stroke: '#7a2a30' });
    card(pop(u, T0[3], 0.4), X[3], 420, 390, 430, () => { portrait(LEH_S, 0, -50, 112, t, { expr: 'sad', ring: TAN, bg: G3 }); text('COACH KA ISTEEFA', 0, 140, { font: AF(50), fill: CR }); }, { stroke: '#2a3a33' }); },
  (u, d) => { bgStripes(t * 40); FX.glow(CX, 440, 700, '255,210,140', 0.18); chip('KAALA SACH · EPISODE 1', CX, 190, { bg: RED, font: AF(60), h: 100, padX: 44, a: fade(u, 0.05) }); text('SANDPAPER-GATE', CX, 410, { font: AF(210), fill: CR, shadow: SH, a: fade(u, 0.15) }); text('CAPE TOWN 2018', CX, 610, { font: AF(130), fill: AMB, shadow: SH, a: fade(u, 0.35) }); text('SOUTH AFRICA v AUSTRALIA', CX, 735, { font: IF(800, 36), fill: TAN, ls: 10, a: fade(u, 0.55) }); }
]), { tag: false });

/* s02 the rule, drawn: polishing is allowed; changing the ball is not; why a rough side matters */
function halfBall(x, y, r, t) { C.save(); circle(x, y, r); C.clip(); C.fillStyle = '#c62430'; C.fillRect(x, y - r, r, 2 * r); C.fillStyle = '#7e1a20'; C.fillRect(x - r, y - r, r, 2 * r); C.fillStyle = 'rgba(30,8,8,0.55)'; for (let i = 0; i < 150; i++) { const a = hash(i * 3.3) * TAU, rr_ = hash(i * 7.7) * r; const px = x - Math.abs(Math.cos(a) * rr_), py = y + Math.sin(a) * rr_; C.fillRect(px, py, 5, 5); }
  C.fillStyle = 'rgba(255,255,255,0.5)'; C.beginPath(); C.ellipse(x + r * 0.45, y - r * 0.4, r * 0.16, r * 0.34, 0.5, 0, TAU); C.fill(); C.restore(); circle(x, y, r); C.lineWidth = 8; C.strokeStyle = '#4a0f14'; C.stroke(); C.strokeStyle = CR; C.lineWidth = 6; C.setLineDash([10, 12]); for (const dx of [-8, 8]) { C.beginPath(); C.moveTo(x + dx, y - r + 6); C.lineTo(x + dx, y + r - 6); C.stroke(); } C.setLineDash([]); }
DRAW_FN.s02 = shot(2, t => segs(2, t, [
  (u, d) => { bgDark(t, { speed: 0.05 }); const x = 520, gy = 900, sc = 1.55; const p = MOVES.idle(t, { seed: 4 }); p.yaw = 0.45; p.face.expr = 'neutral'; p.armR.sw = 0.22 + Math.sin(t * 9) * 0.14; p.armR.el = 0.35; p.handR = 'fist'; p.head.pitch = 0.2; shadowAt(x, gy + 4, 110); drawChar(FIELDER, p, x, gy, sc, { t }); const [bx, by] = jointPos(FIELDER, p, x, gy, sc, 'wriR'); ball(bx + 6, by + 18, 30, { rot: t * 6 });
    card(pop(u, 0.2, 0.45), 1290, 330, 980, 250, () => { tick(-400, 0, 44); text('KAPDON PAR CHAMKANA', -320, -26, { font: AF(70), fill: CR, align: 'left' }); text('NIYAM KE ANDAR', -320, 52, { font: IF(800, 32), fill: OKG, align: 'left', ls: 4 }); }, { stroke: OKG }); chip('SHART: KOI BANAAVATI CHEEZ NAHI', 1290, 560, { bg: INK, fg: AMB, font: AF(50), h: 90, padX: 36, a: fade(u, d * 0.55) }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); ball(470, 400, 170, { rot: 0.4 }); if (u > 0.5) cross(470, 400, 130 * clamp((u - 0.5) * 4), BAD); text('GEND KI HAALAT BADALNA', 470, 660, { font: AF(56), fill: CR, a: fade(u, 0.3) }); text('NIYAM KE KHILAAF', 470, 730, { font: IF(800, 32), fill: BAD, ls: 5, a: fade(u, 0.6) });
    board('MAIDAAN PAR SAZA', [['GEND', 'BADLI JAATI HAI', { col: CR, vsize: 50 }], ['SAAMNE WALI TEAM KO', '+5 RUN', { vsize: 84 }]], u, d * 0.42, { x: 1330, y: 230, w: 940, rowH: 140, lsize: 34 }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); halfBall(430, 400, 180, t); nameTag('KHURDARI', 300, 640, fade(u, 0.4), { bg: '#5a1a1e', size: 34 }); nameTag('CHAMAKDAAR', 580, 640, fade(u, 0.9), { bg: RED, size: 34 });
    const [X, Y, pl] = topGround(1360, 420, 400, 330); const k = clamp(((u - d * 0.45) % 2.6) / 1.5), P = q => [X + 10 + Math.max(0, q - 0.5) ** 2 * 330, lerp(Y - pl / 2 + 20, Y + pl / 2 - 24, q)];
    if (u > d * 0.45) { C.strokeStyle = 'rgba(255,183,3,0.9)'; C.lineWidth = 6; C.setLineDash([12, 10]); C.beginPath(); for (let q = 0; q <= k; q += 0.02) { const [px, py] = P(q); q ? C.lineTo(px, py) : C.moveTo(px, py); } C.stroke(); C.setLineDash([]); const [bx, by] = P(k); ball(bx, by, 13, { rot: t * 14 }); }
    chip('REVERSE SWING', 1360, 110, { bg: RED, font: AF(54), h: 88, padX: 36, a: fade(u, d * 0.45) }); }
]), { tag: false });

/* ---------- chapter 1: a heated series ---------- */
DRAW_FN.s03 = shot(3, t => segs(3, t, [
  (u, d) => { bgStripes(t * 30); FX.glow(CX, 420, 700, '255,210,140', 0.14); heading('SOUTH AFRICA v AUSTRALIA', 250, fade(u, 0.1), { size: 118 }); chip('MARCH 2018', CX, 420, { bg: INK, fg: AMB, font: AF(56), h: 92, padX: 40, a: fade(u, 0.35) });
    for (let i = 0; i < 4; i++) { const k = pop(u, d * 0.4 + i * 0.28, 0.35); if (k > 0) withT(() => { circle(0, 0, 80); fillPath(NAVY, AMB, 8); text(String(i + 1), 0, 6, { font: AF(96), fill: CR }); text('TEST', 0, 118, { font: IF(800, 26), fill: TAN, ls: 5 }); }, { x: 570 + i * 260, y: 590, s: k }); } },
  (u, d) => { bgDark(t, { speed: 0.05 }); seriesBoard('SERIES · 4 TEST', [[1, 'DURBAN', 'AUSTRALIA JEETA', '118 RUN', '#9fd8b8'], [2, 'PORT ELIZABETH', 'SOUTH AFRICA JEETA', '6 WICKET', '#ffd98a']], u, 0.15, { y: 130, w: 1460, rowH: 110 });
    bigNum('1–1', CX, 600, pop(u, d * 0.68, 0.45), { size: 190, label: 'SERIES BARABAR', lsize: 36 }); }
]));
DRAW_FN.s04 = shot(4, t => segs(4, t, [
  (u, d) => { newlands(t); dim(0.42); plate('NEWLANDS · CAPE TOWN', '22 MARCH 2018 · TEESRA TEST', AMB, CX, 210, pop(u, 0.15, 0.45), { size: 92, w0: 760 }); scoreBig('SOUTH AFRICA', 311, null, 560, 540, pop(u, d * 0.5, 0.45), { size: 150, w: 560, sub: 'PEHLI PAARI' }); scoreBig('AUSTRALIA', 255, null, 1360, 540, pop(u, d * 0.72, 0.45), { size: 150, w: 560, sub: 'PEHLI PAARI' }); },
  (u, d) => { newlandsSide(t); dim(0.45); scoreBig('SOUTH AFRICA KI BADHAT', count(207, (u - 0.2) / 1.2), null, CX, 410, pop(u, 0.15, 0.45), { size: 240, w: 940, sub: 'TEESRA DIN · CHAI TAK' }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); sayCard(SMITH, 'Is series mein gend kaafi reverse ho rahi thi, par hamari gend se aisa hota nahi dikh raha tha.', 'STEVE SMITH · BAAD MEIN', t, u, 0.2, { size: 46 }); }
]));

/* ---------- chapter 2: the yellow object ---------- */
DRAW_FN.s05 = shot(5, t => segs(5, t, [
  (u, d) => { newlands(t); dim(0.36); dateCard(24, 'MARCH', 540, 400, pop(u, 0.15, 0.45), { sub: 'SHANIVAAR · 2018', w: 320 }); chip('TEESRA DIN', 1240, 330, { bg: INK, font: AF(70), h: 112, padX: 44, a: fade(u, d * 0.45) }); chip('DOOSRA SESSION', 1240, 480, { bg: RED, font: AF(70), h: 112, padX: 44, a: fade(u, d * 0.7) }); },
  (u, d) => { newlandsSide(t); const x = 620, gy = 1010, sc = 1.7; const p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.5; p.head.pitch = 0.3; for (const a of [p.armL, p.armR]) { a.sw = 0.75; a.el = 1.15; a.ab = -0.12; } p.armR.el = 1.15 + Math.sin(t * 7) * 0.12; shadowAt(x, gy + 4, 120); drawChar(BANC, p, x, gy, sc, { t }); const [bx, by] = jointPos(BANC, p, x, gy, sc, 'wriL'); ball(bx + 18, by - 4, 34, { rot: t * 2 });
    plate('CAMERON BANCROFT', '8VAAN TEST', AMB, 1330, 330, pop(u, 0.2, 0.45), { size: 88, w0: 640 }); nameTag('GEND PAR KAAM', 1330, 520, fade(u, d * 0.5), { size: 34 }); },
  (u, d) => { grassBg(t); const z = 1 + 0.12 * ease('out', clamp(u / d)); withT(() => handBall(0, 0, 1.25, t, { bit: fade(u, 0.5, 0.7) }), { x: 820, y: 470, s: z }); viewfinder(t); const a = fade(u, d * 0.45); chip('EK CHHOTI, PEELI CHEEZ', 1430, 300, { bg: INK, fg: AMB, font: AF(56), h: 96, padX: 36, a }); arrowTo(1300, 350, 1010, 400, AMB, a, 12); }
]), { vig: 0.45 });
DRAW_FN.s06 = shot(6, t => segs(6, t, [
  (u, d) => { newlands(t); dim(0.4); const k = pop(u, 0.15, 0.5); withT(() => { C.fillStyle = '#3a3d46'; C.fillRect(-380, 280, 30, 300); C.fillRect(350, 280, 30, 300); rr(-520, -300, 1040, 600, 16); fillPath('#0c0d12', '#3a3d46', 12); C.save(); rr(-490, -270, 980, 540, 6); C.clip(); C.fillStyle = '#2f7d46'; C.fillRect(-490, -270, 980, 540); handBall(-40, 40, 0.86, t, { bit: 1 }); C.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = -270; y < 270; y += 8) C.fillRect(-490, y, 980, 3); C.restore(); }, { x: CX, y: 410, s: k });
    chip('MAIDAAN KI BADI SCREEN PAR', CX, 770, { bg: RED, font: AF(50), h: 84, padX: 36, a: fade(u, 0.6) }); },
  (u, d) => { newlandsSide(t); C.fillStyle = '#143a2c'; C.fillRect(0, 0, 900, H); C.fillStyle = '#0e2a20'; for (let i = 0; i < 5; i++) C.fillRect(i * 200 - 20, 0, 90, H); C.fillStyle = '#5a4026'; C.fillRect(0, 690, 900, 26); C.fillStyle = AMB; C.fillRect(896, 0, 8, H);
    portrait(LEH_T, 360, 400, 220, t, { expr: 'surprised', ring: TAN, bg: '#1b4638', yaw: 0.3, talk: true }); walkie(600, 470, 1.4, 0.25); radioArcs(680, 370, t, 1); nameTag('COACH DARREN LEHMANN', 400, 130, fade(u, 0.3)); nameTag('WALKIE-TALKIE', 640, 690, fade(u, 0.6), { bg: RED });
    const k = ease('inOut', clamp((u - d * 0.45) / (d * 0.4))); if (k < 1) walker(HANDS, t, lerp(1010, 1420, k), 812, 1.05, { dir: 1, speed: 1.1 }); else standing(HANDS, t, 1420, 812, 1.05, { yaw: 0.9 }); standing(BANC, t, 1640, 812, 1.05, { yaw: -0.8 }); nameTag('SUBSTITUTE · HANDSCOMB', 1250, 250, fade(u, d * 0.45)); nameTag('BANCROFT', 1700, 330, fade(u, d * 0.45)); },
  (u, d) => { newlandsSide(t); dim(0.25); const x = 820, gy = 1090, sc = 2.05; const k1 = ease('inOut', clamp((u - 1.0) / 1.3)); const p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.12; p.head.pitch = 0.25; p.armR.sw = lerp(0.15, 0.55, k1); p.armR.el = lerp(0.5, 1.5, k1); p.armR.ab = lerp(0.12, -0.2, k1); p.handR = 'fist'; drawChar(BANC, p, x, gy, sc, { t });
    const [hxp, hyp] = jointPos(BANC, p, x, gy, sc, 'wriR'); const a = clamp(u * 3) * (1 - clamp((u - 2.5) / 0.5)); if (a > 0) { FX.glow(hxp, hyp + 10, 120, '255,210,31', 0.45 * a); yellowBit(hxp, hyp + 12, 0.8, 0.3, a); }
    viewfinder(t); chip('JEB SE NIKAALI…', 1420, 300, { bg: INK, fg: AMB, font: AF(56), h: 96, padX: 36, a: fade(u, 0.3) * (1 - fade(u, 2.3)) }); chip('…AUR PATLOON KE ANDAR', 1420, 300, { bg: RED, font: AF(56), h: 96, padX: 36, a: fade(u, 2.5) }); arrowTo(1240, 350, 960, 600, AMB, fade(u, 2.5), 12); }
]), { vig: 0.4 });
function pouch(x, y, s, r = 0) { withT(() => { rr(-170, -110, 340, 230, 46); fillPath('#15171c', '#3a3d46', 7); C.strokeStyle = '#3a3d46'; C.lineWidth = 6; C.beginPath(); C.moveTo(-150, -76); C.lineTo(150, -76); C.stroke(); C.strokeStyle = '#8a8f9a'; C.lineWidth = 5; C.beginPath(); C.moveTo(120, -76); C.quadraticCurveTo(210, -40, 180, 40); C.stroke(); C.fillStyle = 'rgba(255,255,255,0.06)'; C.beginPath(); C.ellipse(-60, 10, 70, 40, -0.3, 0, TAU); C.fill(); }, { x, y, s, r }); }
DRAW_FN.s07 = shot(7, t => segs(7, t, [
  (u, d) => { const gy = newlandsSide(t); standing(UMP(0), t, 560, gy + 4, 1.15, { yaw: 0.75, seed: 3 }); standing(UMP(1), t, 800, gy + 4, 1.15, { yaw: 0.55, seed: 5 }); standing(BANC, t, 1180, gy + 4, 1.15, { yaw: -0.7 }); nameTag('NIGEL LLONG', 500, 240, fade(u, 0.3)); nameTag('RICHARD ILLINGWORTH', 900, 170, fade(u, 0.7)); nameTag('BANCROFT', 1260, 220, fade(u, 1.1)); chip('UMPIRE', 700, 110, { bg: RED, font: IF(800, 26), h: 50, padX: 22, a: fade(u, 0.3) }); },
  (u, d) => { grassBg(t); const k = pop(u, 0.15, 0.5); withT(() => { const skin = '#e3b68f', o = shade(skin, -0.35); withT(() => { rr(-90, 150, 180, 360, 30); fillPath(WHT, '#b9b3a2', 6); }, { r: 0.1 }); rr(-118, -40, 236, 240, 70); fillPath(skin, o, 7); pouch(20, -90, 1.0, -0.12); for (let i = 0; i < 4; i++) withT(() => { rr(-24, -58, 48, 116, 24); fillPath(skin, o, 7); }, { x: -96 + i * 64, y: 40 + Math.abs(i - 1.5) * 8, r: (i - 1.5) * 0.1 }); }, { x: 620, y: 470, s: k * 1.15 });
    plate('KAALA KAPDA', 'DHOOP KE CHASHME KI THAILI', AMB, 1370, 380, pop(u, d * 0.35, 0.45), { size: 110, w0: 700 }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); board('MAIDAAN PAR KYA HUA', [['GEND BADLI GAYI?', 'NAHI', { col: BAD }], ['5 RUN KI PENALTY?', 'NAHI', { col: BAD }], ['GEND PAR NISHAAN? (ICC)', 'NAHI DIKHA', { col: AMB }]], u, 0.15, { x: CX, y: 170, w: 1300, rowH: 130, vsize: 76, lsize: 42, step: 0.9 }); }
]));
DRAW_FN.s08 = shot(8, t => segs(8, t, [
  (u, d) => { bgNight(t); portrait(PYC, 390, 390, 210, t, { talk: true, ring: TAN, bg: '#2a3a52', yaw: 0.25 }); nameTag('ANDY PYCROFT · MATCH REFEREE', 390, 640, fade(u, 0.4)); doc(pop(u, 0.3, 0.45), 1250, 370, 980, 'CHARGE', ['Gend ki haalat badalne ki koshish'], u, 0.3, { sub: '24 MARCH · RAAT', size: 46 });
    chip('STUMPS: SOUTH AFRICA 238/5 · BADHAT 294', 1250, 690, { bg: INK, fg: AMB, font: AF(44), h: 80, padX: 32, a: fade(u, d * 0.55) }); },
  (u, d) => { pressRoom(t); const gy = 1080, sc = 1.5; const kb = ease('out', clamp(u / 1.6)), ks = ease('out', clamp((u - 0.35) / 1.6)); const xb = lerp(2100, 700, kb), xs = lerp(2400, 1220, ks);
    if (kb < 1) walker(BANC_T, t, xb, gy, sc, { dir: -1 }); else talking(BANC_T, t, xb, gy, sc, { yaw: 0.15, k: 0.2, expr: 'sad' }); if (ks < 1) walker(SMITH_T, t, xs, gy, sc, { dir: -1 }); else talking(SMITH_T, t, xs, gy, sc, { yaw: -0.15, k: 0.2 });
    pressTable(CX, 740, 1400); for (const x of [700, 1220]) { mic(x - 150, 740, 0.85, '#2b2d42', 0.25); mic(x + 150, 740, 0.85, '#7a2a30', -0.25); } reporters(t, 7); flashes(t, 3, 4); nameTag('CAMERON BANCROFT', 700, 300, fade(u, 2.0)); nameTag('KAPTAAN STEVE SMITH', 1220, 300, fade(u, 2.3)); }
]));

/* ---------- chapter 3: the admission ---------- */
DRAW_FN.s09 = shot(9, t => segs(9, t, [
  (u, d) => { pressRoom(t); reporters(t, 7, 1090, 0.8); flashes(t, 9, 3); sayCard(BANC_T, 'Mujhe mauqa dikha ki thoda tape istemaal karoon, pitch ke khurdare hisson se kuchh daane uthaoon, aur gend ki haalat badloon.', 'CAMERON BANCROFT · 24 MARCH', t, u, 0.2, { size: 42, expr: 'sad' }); },
  (u, d) => { bgDark(t, { speed: 0.06 }); const k = pop(u, 0.15, 0.5); withT(() => tapeRoll(0, 0, 1.15, Math.sin(t * 1.2) * 0.05), { x: 520, y: 410, s: k }); text('TAPE', 1320, 380, { font: AF(300), fill: AMB, shadow: SH, a: fade(u, 0.35) }); chip('BANCROFT KE MUTABIQ: KIT KA PEELA TAPE', CX, 720, { bg: INK, font: AF(46), h: 84, padX: 34, a: fade(u, 0.7) }); chip('YEH SHABD YAAD RAKHIYE', 1320, 580, { bg: RED, font: AF(50), h: 84, padX: 34, a: fade(u, d * 0.5) }); }
]));
DRAW_FN.s10 = shot(10, t => segs(10, t, [
  (u, d) => { pressRoom(t); reporters(t, 7, 1090, 0.8); flashes(t, 11, 3); sayCard(SMITH_T, 'Leadership ko iska pata tha. Humne lunch mein is baare mein baat ki thi.', 'STEVE SMITH · KAPTAAN', t, u, 0.2, { size: 50 }); },
  (u, d) => { pressRoom(t); reporters(t, 7, 1090, 0.8); flashes(t, 13, 2); sayCard(SMITH_T, 'Mujhe is par garv nahi hai. Yeh khel ki bhaavna ke mutabiq nahi hai.', 'STEVE SMITH · KAPTAAN', t, u, 0.2, { size: 50, y: 360, expr: 'sad' }); chip('SMITH: COACH ISMEIN SHAAMIL NAHI THE', 1180, 690, { bg: INK, fg: AMB, font: AF(44), h: 80, padX: 32, a: fade(u, d * 0.6) }); },
  (u, d) => { pressRoom(t, { wall: '#10261f', panel: '#163a2e' }); heading('KAPTAANI CHHODENGE?', 170, fade(u, 0.1), { size: 110, x: 1050 }); portrait(SMITH_T, 400, 520, 210, t, { talk: true, ring: AMB, yaw: 0.25 }); bubble(['NAHI, MAIN PAD CHHODNE', 'KE BAARE MEIN', 'NAHI SOCH RAHA.'], 1200, 520, pop(u, d * 0.4, 0.45), { size: 70, tailX: -520, tailY: 30 }); }
]));
DRAW_FN.s11 = shot(11, t => segs(11, t, [
  (u, d) => { bgWarm(t); paper(u, 0.1, { x: 680, y: 430, w: 1040, mast: 'KAHANI TIMES', date: '25 MARCH 2018 · CAPE TOWN', head: ['SMITH AUR WARNER', 'PADON SE HATE'], sub: 'BAAQI MATCH KE LIYE', hsize: 96 }); portrait(PAINE, 1560, 380, 190, t, { ring: AMB, bg: G3, yaw: -0.15 }); nameTag('KAPTAAN: TIM PAINE', 1560, 610, fade(u, d * 0.6), { bg: RED, size: 30 }); nameTag('WICKETKEEPER', 1560, 676, fade(u, d * 0.7)); },
  (u, d) => { bgDark(t, { speed: 0.05 }); board('ICC KI SAZA · 25 MARCH 2018', [['SMITH', '1 TEST KA NILAMBAN', { vsize: 60 }], ['SMITH', '100% MATCH FEES', { vsize: 60 }], ['BANCROFT', '75% MATCH FEES', { vsize: 60, col: CR }], ['BANCROFT', '3 DEMERIT POINT', { vsize: 60, col: CR }]], u, 0.15, { x: CX, y: 150, w: 1260, rowH: 116, lsize: 42, step: 0.7 }); }
]));
DRAW_FN.s12 = shot(12, t => segs(12, t, [
  (u, d) => { const gy = newlandsSide(t); const k = clamp(u / d); for (const [sp, x0, ph] of [[WARNER, 120, 0.4], [BANC, 330, 0]]) { const x = x0 + k * 420; const p = walker(sp, t + ph, x, gy + 4, 1.08, { dir: 1, speed: 0.9 }); const [hxp, hyp] = jointPos(sp, p, x, gy + 4, 1.08, 'wriR'); bat(hxp, hyp, 0.25, 0.92); }
    scoreBig('LAKSHYA', 430, null, 1380, 340, pop(u, 0.2, 0.45), { size: 210, w: 680, sub: 'AUSTRALIA KO JEET KE LIYE' }); for (let i = 0; i < 5; i++) { const a = fio((u + i * 0.7) % 3.2, 0.2, 1.5, 0.3) * fade(u, d * 0.45); chip('BOOO', 180 + i * 330 + (i % 2) * 60, 250 + (i % 3) * 56, { bg: INK, font: IF(800, 28), h: 50, padX: 18, a }); } },
  (u, d) => { bgDark(t, { speed: 0.05 }); const runs = Math.round(lerp(0, 107, ease('out', clamp((u - 0.3) / 2.4)))); inningsBar(240, 250, 1440, 120, runs, [[57, '57/1', 1.3], [107, '107 ALL OUT', 2.7, BAD]], u, { label: 'AUSTRALIA · DOOSRI PAARI · LAKSHYA 430', h: 40 });
    scoreBig('AUSTRALIA', 107, null, 520, 580, pop(u, 2.8, 0.45), { size: 150, w: 560, sub: 'ALL OUT · SMITH 7' }); card(pop(u, d * 0.58, 0.45), 1360, 580, 760, 350, () => { text('SOUTH AFRICA', 0, -120, { font: IF(800, 30), fill: TAN, ls: 6 }); text('322 RUN SE JEETA', 0, -40, { font: AF(84), fill: AMB }); text('SERIES 2–1', 0, 56, { font: AF(70), fill: CR }); text('MORKEL 5/23', 0, 128, { font: IF(800, 28), fill: TAN, ls: 4 }); }, { stroke: AMB }); }
]));
