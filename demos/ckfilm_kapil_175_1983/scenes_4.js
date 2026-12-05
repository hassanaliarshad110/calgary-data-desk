/* scenes_4.js — chapter 4 "Match abhi baaqi tha" (s33–s36) and chapter 5 "Camera kahan tha?" (s37–s41). */
/* s33 the chase: 267 to win, 44 for the first wicket, then 113 for 6 */
DRAW_FN.s33 = shot(33, (t) => { const t1 = SG(33, 1), t2 = SG(33, 2); bgDark(t, { speed: 0.05 });
  card(pop(t, 0.1, 0.45), CX, 190, 1180, 190, () => { text('ZIMBABWE KO CHAHIYE THE', 0, -52, { font: IF(800, 32), fill: TAN, ls: 6 }); text('267 RUN · 60 OVER', 0, 30, { font: AF(96), fill: CR }); }, { stroke: ZIM, bg: NAVY });
  const runs = t < t1 ? 0 : t < t2 ? lerp(0, 44, ease('out', (t - t1) / 0.9)) : lerp(44, 113, ease('out', (t - t2) / 1.2));
  inningsBar(180, 400, 1560, 267, runs, [[44, '44/1', t1 + 0.9], [113, '113/6', t2 + 1.2, BAD]], t, { col: '#e07a5f', h: 44, label: 'ZIMBABWE KA CHASE' }); text('267', 1740, 372, { font: IF(800, 26), fill: 'rgba(244,236,216,0.5)', align: 'right' });
  [0, 1].forEach(i => { const k = pop(t, SF(33, 2, 0.12) + i * 0.3, 0.4); card(k, 560 + i * 420, 690, 380, 200, () => { text('RUN OUT', 0, -34, { font: AF(70), fill: BAD }); text(['HERON', 'BROWN'][i], 0, 46, { font: IF(800, 34), fill: CR, ls: 4 }); }, { bg: NAVY, stroke: '#7a2a30', lw: 7 }); });
  scoreBig('ZIMBABWE', 113, 6, 1500, 690, pop(t, SF(33, 2, 0.6), 0.4), { size: 110, w: 460 });
});
/* s34 Kevin Curran's 73 */
DRAW_FN.s34 = shot(34, (t) => { const t1 = SG(34, 1), gy = sideOn(t, { cheer: 0 }); stumpSet(1680, gy + 30, 1.25); const ph = (t * 0.8) % 1; batter(ZBAT, t, 1500, gy + 46, 1.0, ph < 0.4 ? 0 : clamp((ph - 0.4) * 5), { dir: -1 });
  if (ph < 0.42) ball(lerp(300, 1400, ph / 0.42), gy - 60 + Math.abs(Math.sin(ph * 7)) * -20, 16, { rot: t * 20 }); else ballFly(ph, 0.42, 0.5, [1400, gy - 80], [200, 300], { arc: 160, r: 16 });
  plate('KEVIN CURRAN', 'ZIMBABWE · No. 7', ZIM, 620, 250, pop(t, 0.2, 0.45), { size: 76 }); bigNum(String(count(73, (t - 0.4) / 1.8)), 620, 520, pop(t, 0.4, 0.4), { size: 260, label: 'RUN · 93 GEND' });
  if (t > t1) { dim(0.5 * fade(t, t1, 0.2)); const u = t - t1; inningsBar(180, 380, 1560, 267, lerp(113, 230, ease('out', u / 1.1)), [[230, '230', 1e9]], t, { col: '#e07a5f', h: 54, label: 'ZIMBABWE · TARGET 267' }); scoreBig('ZIMBABWE', 230, 8, 620, 660, pop(u, 0.7, 0.4), { size: 120, w: 520 }); chip('SIRF 37 RUN BAAQI', 1320, 660, { bg: RED, font: AF(64), h: 104, padX: 46, a: fade(u, 1.1) }); }
});
/* s35 Madan Lal removes Curran; Kapil takes the last wicket off his own bowling */
DRAW_FN.s35 = shot(35, (t) => { const t1 = SG(35, 1), gy = sideOn(t, { cheer: t > t1 + 1.6 ? 1 : 0 }); stumpSet(1680, gy + 30, 1.25); const sec = t < t1 ? 0 : 1, u = t - (sec ? t1 : 0), bw = sec ? KAPIL : MADAN, k = clamp(u / 0.9);
  const hitT = sec ? 1.25 : 0.85; batter(ZBAT, t, 1500, gy + 46, 1.0, u > hitT ? clamp((u - hitT) * 6) : 0, { dir: -1 });
  if (!sec) { const kb = clamp(u / 0.6), x = lerp(-60, 520, ease('out', kb)); drawChar(bw, u < 0.7 ? bowlPose(t, kb) : MOVES.idle(t, {}), x, gy + 46, 0.98, { t }); if (u > 0.6 && u < 0.9) ball(lerp(600, 1410, (u - 0.6) / 0.3), gy - 120, 16, { rot: t * 20 }); ballFly(u, 0.9, 0.6, [1410, gy - 100], [1040, 330], { arc: 200, r: 16, keep: true });
    const f = MOVES.jump(Math.max(0, u - 1.0), { dur: 1.0, height: 90 }); f.armL.ab = f.armR.ab = 2.6; drawChar(SRIK, f, 1040, gy - 60, 0.8, { t }); stamp('CURRAN OUT · 73', 640, 300, t, 1.55, { size: 96 }); chip('c SHASTRI b MADAN LAL', 640, 440, { bg: INK, fg: CR, font: IF(900, 32), h: 62, a: fade(t, 1.8) }); }
  else { const x = lerp(-60, 620, ease('out', k)); const cp = u < 1.0 ? bowlPose(t, k) : MOVES.idle(t, {}); if (u > 1.5) { cp.armL.ab = cp.armR.ab = 2.5; cp.armL.el = cp.armR.el = 0.4; cp.face.expr = u > 2.0 ? 'laugh' : 'determined'; } drawChar(bw, cp, x, gy + 46, 1.02, { t });
    if (u > 0.9 && u < 1.3) ball(lerp(700, 1410, (u - 0.9) / 0.4), gy - 120, 16, { rot: t * 20 }); ballFly(u, 1.3, 0.7, [1410, gy - 100], [640, gy - 400], { arc: 150, r: 16, keep: true }); flash(t, t1 + 2.0, 0.2);
    stamp('CAUGHT & BOWLED', 1180, 280, t, t1 + 2.05, { size: 96 }); chip('AAKHRI WICKET: KAPIL DEV', 1180, 420, { bg: AMB, fg: NAVY, font: IF(900, 34), h: 64, a: fade(t, t1 + 2.4) }); }
});
/* s36 the result, and the captain kisses the turf */
DRAW_FN.s36 = shot(36, (t) => { const t1 = SG(36, 1); const gy = countyWide(t, { cheer: 1 }); dim(0.4 * (1 - 0.6 * fade(t, t1, 0.3)));
  if (t < t1 + 0.2) { C.save(); C.globalAlpha = 1 - fade(t, t1 - 0.1, 0.3); board('BHARAT v ZIMBABWE · TUNBRIDGE WELLS', [['BHARAT', '266/8', { t0: 0.2 }], ['ZIMBABWE', '235 ALL OUT', { t0: SF(36, 0, 0.2), col: CR }]], t, 0.05, { y: 130, w: 1080, rowH: 110, vsize: 78, lsize: 40 }); if (t < t1 - 0.1) stamp('31 RUN SE JEET!', CX, 590, t, SF(36, 0, 0.55), { size: 120, col: G }); chip('MAN OF THE MATCH: KAPIL DEV', CX, 760, { bg: AMB, fg: NAVY, font: IF(900, 36), h: 70, a: fade(t, SF(36, 0, 0.8)) }); C.restore(); }
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, k = ease('inOut', u / 1.0); const p = MOVES.idle(t, {}); p.yaw = 1.25; p.legL.kn = p.legR.kn = 0.3 * k; p.legL.sw = p.legR.sw = -0.2 * k; p.lean = 1.45 * k; p.armL.sw = p.armR.sw = -1.4 * k; p.armL.el = p.armR.el = 0.15; p.head.pitch = 0.5 * k; p.face.expr = 'happy'; drawChar(KAPIL_NC, p, 900, gy + 330, 1.25, { t });
    if (k > 0.95) { FX.heartsFloat(t, { x: 700, y: gy + 250, n: 5 }); FX.stars(t, { x: 700, y: gy + 300, rad: 70, n: 4 }); } chip('MAIDAN KO CHOOM LIYA', CX, 200, { bg: INK, fg: CR, font: AF(64), h: 104, padX: 46, a: fade(u, 1.1) }); }
});

/* ---------- chapter 5: where were the cameras? ---------- */
/* s37 the question */
DRAW_FN.s37 = shot(37, (t) => { const t1 = SG(37, 1); bgDark(t, { speed: 0.05, cx: 520 }); FX.glow(520, 450, 420, '255,183,3', 0.16);
  camIcon(500, 440, 2.2, 0); withT(() => text('?', 0, 0, { font: AF(330), fill: AMB, shadow: SH }), { x: 820, y: 330, s: pop(t, 0.35, 0.5), r: Math.sin(t * 3) * 0.08 });
  card(pop(t, SF(37, 0, 0.35), 0.45), 1360, 300, 860, 240, () => { text('IS PARI KA VIDEO', 0, -48, { font: AF(84), fill: CR }); text('KYON NAHI HAI?', 0, 52, { font: AF(84), fill: AMB }); }, { stroke: AMB });
  if (t > t1) { card(pop(t, t1 + 0.1, 0.45), 1360, 620, 860, 260, () => { text('18 JUNE 1983', 0, -70, { font: IF(800, 34), fill: TAN, ls: 6 }); text('4 MATCH', -130, 36, { font: AF(130), fill: CR }); text('EK HI DIN', 250, 44, { font: AF(60), fill: AMB }); }, { stroke: G3, bg: NAVY }); }
});
/* four grounds, one day (s38), and which two were on television (s39) */
const GR4 = [["LORD'S", 'WEST INDIES v AUSTRALIA', WIM], ['OLD TRAFFORD', 'ENGLAND v PAKISTAN', ENG], ['DERBY', 'NEW ZEALAND v SRI LANKA', '#3a3f4a'], ['TUNBRIDGE WELLS', 'BHARAT v ZIMBABWE', INB]];
function groundPanel(i, k, t, { tv = 0, no = 0, dimK = 0 } = {}) { if (k <= 0) return; const x = 500 + (i % 2) * 920, y = 300 + ((i / 2) | 0) * 380, [nm, tm, col] = GR4[i];
  withT(() => { rr(-430, -165, 860, 330, 24); fillPath(NAVY, no ? RED : tv ? AMB : '#2a3a33', 7); rr(-430, -165, 22, 330, 8); fillPath(col); C.beginPath(); C.ellipse(-270, 6, 118, 96, 0, 0, TAU); fillPath(GRASS, CR, 5); rr(-282, -40, 24, 92, 3); fillPath(PITCH); for (let j = 0; j < 5; j++) { const a = j * 1.3 + t * 0.4 + i; circle(-270 + Math.cos(a) * 78, 6 + Math.sin(a) * 60, 6); fillPath(CR); }
    text(nm, -120, -62, { font: AF(nm.length > 12 ? 60 : 72), fill: CR, align: 'left' }); text(tm, -118, 16, { font: IF(800, 25), fill: TAN, align: 'left' }); text('18 JUNE 1983', -118, 64, { font: IF(700, 22), fill: 'rgba(244,236,216,0.5)', align: 'left', ls: 3 });
    if (dimK) { rr(-430, -165, 860, 330, 24); fillPath(`rgba(4,14,10,${0.55 * dimK})`); }
    if (tv > 0) withT(() => { tvSet(0, 0, 0.3, t, 'air'); chip('TV PAR', 0, 100, { bg: AMB, fg: NAVY, font: IF(900, 26), h: 46 }); }, { x: 340, y: 6, s: tv });
    if (no > 0) withT(() => { camIcon(0, -22, 0.5, 1); chip('TV PAR NAHI', 0, 100, { bg: RED, font: IF(900, 24), h: 44 }); }, { x: 334, y: 6, s: no }); }, { x, y, s: k }); }
DRAW_FN.s38 = shot(38, (t) => { bgDark(t, { speed: 0.03 }); text('18 JUNE 1983 · EK DIN, CHAAR MATCH', CX, 78, { font: IF(800, 30), fill: TAN, ls: 6, a: fade(t, 0.1) }); for (let i = 0; i < 4; i++) groundPanel(i, pop(t, SG(38, i) - 0.05, 0.45), t); });
DRAW_FN.s39 = shot(39, (t) => { const t1 = SG(39, 1); bgDark(t, { speed: 0.03 }); text('18 JUNE 1983 · EK DIN, CHAAR MATCH', CX, 78, { font: IF(800, 30), fill: TAN, ls: 6 });
  groundPanel(0, 1, t, { tv: pop(t, SF(39, 0, 0.35), 0.4) }); groundPanel(1, 1, t, { tv: pop(t, SF(39, 0, 0.6), 0.4) }); groundPanel(2, 1, t, { dimK: fade(t, t1, 0.3) }); shake(t, t1 + 0.5, 0.4, 16, () => groundPanel(3, 1, t, { no: pop(t, t1 + 0.45, 0.4) }));
});
/* s40 newspaper-headline montage: the strike story, and the lack of proof */
DRAW_FN.s40 = shot(40, (t) => { const t1 = SG(40, 1); C.fillStyle = '#2b2520'; C.fillRect(0, 0, W, H); C.fillStyle = 'rgba(255,255,255,0.03)'; for (let i = 0; i < 30; i++) C.fillRect(0, i * 40, W, 2);
  paper(t, 0.1, { x: 620, y: 420, rot: -0.07, w: 860, head: ['BBC MEIN', 'HADTAAL?'], sub: 'ISLIYE MATCH NAHI DIKHA?', date: 'BARSON TAK YAHI KAHA GAYA', hsize: 110, from: -1 });
  paper(t, SF(40, 0, 0.45), { x: 1330, y: 500, rot: 0.06, w: 760, mast: 'KHEL SAMACHAR', head: ['18 JUNE 1983:', 'CAMERA KAHAN THE?'], sub: 'KAPIL KI PARI TV PAR NAHI AAYI', hsize: 66, from: 1 });
  if (t > t1) { dim(0.35 * fade(t, t1, 0.2)); stamp('PAKKA SABOOT NAHI', CX, 470, t, t1 + 0.35, { size: 150, r: -0.08 }); }
}, { vig: 0.4 });
/* s41 Kapil's own line, and what is left of the innings */
DRAW_FN.s41 = shot(41, (t) => { const t1 = SG(41, 1); bgStripes(t * 20); FX.glow(CX, 450, 700, '255,210,140', 0.14);
  if (t < t1 + 0.1) { C.save(); C.globalAlpha = 1 - fade(t, t1 - 0.2, 0.25); portrait(KAPIL_NC, 400, 440, 270, t, { expr: 'smug', yaw: 0.35, talk: true }); quoteCard('Shayad BBC ko Bharat aur Zimbabwe ka match itna aham nahi laga.', 'KAPIL DEV', 1230, 430, 1040, pop(t, SF(41, 0, 0.25), 0.45), { size: 54 }); C.restore(); }
  else { const u = t - t1; const d = SE(41, 1) - t1; const T0 = [0.1, d * 0.42, d * 0.62];
    withT(() => { for (const [dx, r] of [[-70, -0.12], [60, 0.09]]) withT(() => { rr(-150, -180, 300, 360, 8); fillPath('#f7f3e8', '#b9ad92', 4); rr(-126, -156, 252, 240, 4); fillPath('#9fb8a6'); C.fillStyle = '#7fa08a'; C.fillRect(-126, 20, 252, 64); }, { x: dx, y: 0, r }); withT(() => { rr(-150, -180, 300, 360, 8); fillPath('#f7f3e8', '#b9ad92', 4); rr(-126, -156, 252, 240, 4); fillPath('#a9c4b0'); C.fillStyle = '#86a890'; C.fillRect(-126, 24, 252, 60); C.save(); C.beginPath(); C.rect(-126, -156, 252, 240); C.clip(); const p = battingPose(0, 0.9, 1.25); drawChar(KAPIL, p, -10, 96, 0.52, { t: 0 }); C.restore(); }, { x: 0, y: 10, r: -0.02 }); text('TASVEEREIN', 0, 250, { font: AF(56), fill: CR }); }, { x: 420, y: 400, s: pop(u, T0[0], 0.45) });
    withT(() => { rr(-170, -220, 340, 440, 8); fillPath('#efe6cf', '#b9ad92', 4); text('SCORECARD', 0, -176, { font: AF(40), fill: '#2a241a', ls: 4 }); C.fillStyle = '#2a241a'; C.fillRect(-140, -146, 280, 4); for (let i = 0; i < 9; i++) { C.fillStyle = i === 5 ? RED : '#b9ad92'; C.fillRect(-140, -116 + i * 34, i === 5 ? 190 : 150 + hash(i) * 50, 10); C.fillRect(96, -116 + i * 34, 44, 10); } text('175*', 60, 190, { font: AF(50), fill: RED }); text('SCORECARD', 0, 290, { font: AF(56), fill: CR }); }, { x: 960, y: 360, s: pop(u, T0[1], 0.45) });
    withT(() => { C.beginPath(); C.ellipse(0, -20, 220, 170, 0, 0, TAU); fillPath('#f4ecd8', NAVY, 6); circle(-150, 170, 34); fillPath('#f4ecd8', NAVY, 6); circle(-200, 226, 18); fillPath('#f4ecd8', NAVY, 6); C.save(); C.beginPath(); C.ellipse(0, -20, 200, 150, 0, 0, TAU); C.clip(); C.fillStyle = '#9fd3ea'; C.fillRect(-220, -190, 440, 170); C.fillStyle = GRASS; C.fillRect(-220, -20, 440, 170); for (let i = 0; i < 9; i++) { circle(-180 + i * 45, -30 + Math.sin(t * 6 + i) * 4, 14); fillPath(['#c9a27a', '#7a5a3a', '#e8e1d0'][i % 3]); } ball(Math.sin(t * 2) * 120, -110 + Math.cos(t * 2) * 20, 14); C.restore(); text('YAADEIN', 0, 290, { font: AF(56), fill: CR }); }, { x: 1500, y: 360, s: pop(u, T0[2], 0.45) }); }
});
