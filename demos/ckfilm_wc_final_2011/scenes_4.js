/* scenes_4.js — chapter 6 "Aakhri chhakka" (s32–s38), chapter 7 "Sachin ke liye" (s39–s45), the end card (s46) and the thumbnail. */
const AFRIDI = kitOf('#1f7a4d', null, { name: 'Afridi', height: 450, skin: '#d2a47c', hair: { style: 'long', color: '#2b1a10' }, beard: 'stubble', collar: '#f4f1e8', buttons: false });
/* s32 Yuvraj joins his captain; the score keeps moving */
DRAW_FN.s32 = shot(32, (t) => { const t1 = SG(32, 1), gy = sideArena(t, { ph: 1, cheer: 1 }), bump = 0.5 + 0.5 * Math.sin(Math.min(t, 1.6) * 4);
  { const p = MOVES.idle(t, { seed: 1 }); p.yaw = 1.0; p.armR.sw = 0.9 + 0.3 * bump; p.armR.el = 0.5; p.handR = 'fist'; p.face.expr = 'determined'; drawChar(DHONI, p, 840, gy + 66, 1.0, { t }); }
  { const p = MOVES.idle(t + 1, { seed: 3 }); p.yaw = -1.0; p.armL.sw = 0.9 + 0.3 * bump; p.armL.el = 0.5; p.handL = 'fist'; p.face.expr = 'happy'; drawChar(YUVRAJ, p, 1080, gy + 66, 1.0, { t }); }
  tag('M.S. DHONI', 800, 330, fade(t, 0.15), { size: 32 }); tag('YUVRAJ SINGH', 1120, 330, fade(t, 0.5), { size: 32, bg: AMB, fg: NAVY });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, d = SE(32, 1) - t1; miniScore('BHARAT', (223 + count(47, u / (d * 0.9))) + '/4', 'KOI WICKET NAHI GIRA', pop(u, 0, 0.35), { x: CX, y: 190 }); }
});
/* s33 the equation after 48 overs */
DRAW_FN.s33 = shot(33, (t) => { const t1 = SG(33, 1); bgDark(t, { speed: 0.12 });
  if (t < t1 - 0.05) need(5, 12, CX, 440, pop(t, 0.08, 0.4), { title: '48 OVER KE BAAD', s: 1.25 }); else { const u = t - t1; shake(t, t1 + 0.05, 0.4, 16, () => need(4, 11, CX, 470, pop(u, 0, 0.35), { title: 'AB CHAHIYE', s: 1.25 })); chip('YUVRAJ KA 1 RUN', CX, 160, { bg: AMB, fg: NAVY, font: AF(56), h: 90, padX: 36, a: fade(u, 0.1) }); }
});
/* s34 character close-ups: the bowler and the man on strike */
DRAW_FN.s34 = shot(34, (t) => { const t1 = SG(34, 1); bgNight(t, { glow: 0.25 }); portrait(KULA, 420, 420, 240, t, { expr: 'determined', yaw: 0.35, ring: SY, bg: '#1a2a66' }); tag('NUWAN KULASEKARA · GENDBAAZ', 420, 720, fade(t, 0.15), { size: 30 });
  const k = fade(t, SF(34, 0, 0.5), 0.3); C.save(); C.globalAlpha = k; portrait(DHONI, 1500, 420, 240, t, { expr: 'determined', yaw: -0.35, ring: IB, bg: '#17356b' }); C.restore(); tag('M.S. DHONI · STRIKE PAR', 1500, 720, k, { size: 30 });
  if (t < t1 - 0.1) ball(CX, 420, 60 + 6 * Math.sin(t * 5), { col: WB, rot: t * 3 }); else { const u = t - t1 + 0.1, pu = (u * 1.25) % 1; C.strokeStyle = `rgba(255,183,3,${0.7 * (1 - pu)})`; C.lineWidth = 10; circle(CX, 400, 150 + pu * 120); C.stroke(); bigNum('48.2', CX, 380, pop(u, 0, 0.4), { size: 210, label: 'OVER', lsize: 40 }); chip('4 RUN CHAHIYE', CX, 640, { bg: RED, font: AF(56), h: 90, padX: 36, a: fade(u, 0.4) }); }
});
/* s35 the six over long-on, the result, the trophy */
DRAW_FN.s35 = shot(35, (t, S) => { const t1 = SG(35, 1), t2 = SG(35, 2), d0 = SE(35, 0), r0 = 0.05, hit = r0 + 0.75 + 0.45, six = Math.max(hit + 0.9, SF(35, 0, 0.8));
  if (t < t1 - 0.05) { const gy = sideArena(t, { ph: 1, cheer: t > hit + 0.5 ? 1 : 0 }); stumpSet(1480, gy + 62, 1.05); batter(DHONI, t, 1350, gy + 62, 1.0, ease('out', clamp((t - hit + 0.22) / 0.24)), { dir: -1, expr: t > hit + 0.4 ? 'happy' : 'determined' });
    bowlSide(KULA, t, r0, { x0: 300, x1: 700, gy: gy + 66, run: 0.75, fl: 0.45, to: [1280, gy - 30] }); if (t > hit) ballFly(t, hit, six - hit + 0.5, [1280, gy - 30], [120, -140], { arc: 300, r: 15, col: WB, e: 'out', n: 8 }); flash(t, hit, 0.2);
    chip('LONG-ON KE UPAR SE', 1000, 250, { bg: INK, fg: CR, font: AF(56), h: 90, padX: 36, a: fade(t, d0 * 0.45) * (1 - fade(t, six - 0.1, 0.15)) }); stamp('CHHAKKA!', 1000, 290, t, six, { size: 170 }); flash(t, six, 0.25); }
  else if (t < t2 - 0.05) { const u = t - t1; arena(t, { gy: 580, ph: 1, cheer: 1 }); dim(0.5); FX.confetti(t, { t0: t1, n: 140 }); scoreBig('BHARAT', 277, 4, CX, 350, pop(u, 0.05, 0.4), { size: 230, w: 880, sub: '48.2 OVER', wcol: CR }); banner('6 WICKET SE JEET', CX, 690, pop(u, 0.4, 0.4), { size: 76 }); chip('10 GEND BAAQI', CX, 800, { bg: AMB, fg: NAVY, font: AF(50), h: 80, padX: 32, a: fade(u, (SE(35, 1) - t1) * 0.55) }); }
  else { const u = t - t2; arena(t, { gy: 600, ph: 1, cheer: 1 }); dim(0.45); FX.glow(CX, 500, 520, '255,183,3', 0.45); FX.confetti(t, { t0: t1, n: 180 }); text('28 SAAL BAAD', CX, 170, { font: AF(110), fill: CR, shadow: SH, a: fade(u, 0.05) }); withT(() => trophy(0, 0, 2.0), { x: CX, y: 560, s: pop(u, 0.15, 0.5), r: Math.sin(t * 4) * 0.04 }); banner('BHARAT · WORLD CHAMPION', CX, 800, pop(u, (SE(35, 2) - t2) * 0.45, 0.4), { size: 84 }); }
});
/* s36 Dhoni's innings in numbers */
DRAW_FN.s36 = shot(36, (t) => { const t1 = SG(36, 1), t2 = SG(36, 2), D = nocap(DHONI); bgNight(t, { glow: 0.3 }); FX.glow(430, 500, 460, '255,183,3', 0.28);
  { const p = MOVES.powerPose(t, { yaw: 0.2 }); p.face.expr = 'happy'; drawChar(D, p, 430, 900, 1.25, { t }); const [bx, by] = jointPos(D, p, 430, 900, 1.25, 'wriR'); bat(bx, by - 8, Math.PI + 0.22, 1.1); }
  bigNum(count(91, (t - 0.1) / 0.8) + '*', 1260, 290, pop(t, 0.1, 0.4), { size: 300, label: 'NAABAAD · 79 GEND', lsize: 42 });
  const o = 1 - fade(t, t2 - 0.25, 0.2); chip('8 CHAUKE', 1090, 590, { bg: INK, fg: CR, font: AF(58), h: 92, padX: 38, a: fade(t, t1) * o }); chip('2 CHHAKKE', 1430, 590, { bg: INK, fg: CR, font: AF(58), h: 92, padX: 38, a: fade(t, SF(36, 1, 0.3)) * o }); banner('PLAYER OF THE MATCH', 1260, 730, pop(t, SF(36, 1, 0.6), 0.4) * o, { size: 64, bg: AMB, fg: NAVY });
  pship('DHONI', 'YUVRAJ', 54, 42, 1260, 680, 860, pop(t, t2, 0.4), (t - t2 - 0.1) / 1.0, { title: 'NAABAAD SAAJHEDARI' });
});
/* s37 newspaper-headline montage (our own mastheads) */
DRAW_FN.s37 = shot(37, (t) => { const t1 = SG(37, 1); bgDark(t, { speed: 0.06 });
  paper(t, 0.1, { x: 510, y: 450, rot: -0.04, w: 830, mast: 'KAHANI TIMES', date: 'WORLD CUP FINAL · MUMBAI', head: ['FINAL KA SABSE', 'BADA RUN CHASE'], sub: '275 KA LAKSHYA HAASIL', hsize: 80, from: -1 });
  paper(t, t1, { x: 1400, y: 470, rot: 0.04, w: 830, mast: 'CRICKET KHABAR', date: 'WORLD CUP FINAL · MUMBAI', head: ['APNE HI DESH MEIN', 'FINAL KI PEHLI JEET'], sub: 'KISI BHI TEAM KE LIYE PEHLI BAAR', hsize: 80, from: 1 });
});
/* s38 the tournament's honours */
DRAW_FN.s38 = shot(38, (t) => { const t1 = SG(38, 1), t2 = SG(38, 2); bgStripes(t * 20); dim(0.4); text('WORLD CUP 2011 · SAMMAAN', CX, 150, { font: IF(800, 36), fill: TAN, ls: 8, a: fade(t, 0.1) });
  const col = (k, x, fn, tt, big, sub, c) => { if (k <= 0) return; C.save(); C.globalAlpha = clamp(k); fn(); C.restore(); chip(tt, x, 560, { bg: c, fg: NAVY, font: IF(800, 26), h: 52, padX: 22, a: clamp(k) }); text(big, x, 668, { font: AF(110), fill: AMB, a: clamp(k), shadow: SH }); text(sub, x, 770, { font: IF(800, 26), fill: CR, a: clamp(k), ls: 2 }); };
  col(fade(t, 0.15, 0.3), 340, () => portrait(nocap(YUVRAJ), 340, 350, 160, t, { expr: 'happy', yaw: 0.2, ring: AMB, bg: '#17356b' }), 'PLAYER OF THE TOURNAMENT', '362 RUN', '15 WICKET · 4 BAAR MAN OF THE MATCH', AMB);
  col(fade(t, t1, 0.3), 960, () => portrait(DILSHAN, 960, 350, 160, t, { expr: 'happy', yaw: 0, ring: SY, bg: '#1a2a66' }), 'SABSE ZYADA RUN', '500', 'TILLAKARATNE DILSHAN · SRI LANKA', SY);
  col(fade(t, t2, 0.3), 1580, () => { portrait(nocap(ZAHEER), 1460, 350, 118, t, { expr: 'happy', yaw: 0.2, ring: IB, bg: '#17356b' }); portrait(AFRIDI, 1700, 350, 118, t, { expr: 'happy', yaw: -0.2, ring: OKG, bg: '#134a30' }); }, 'SABSE ZYADA WICKET', '21 · 21', 'ZAHEER KHAN · SHAHID AFRIDI', OKG);
});

/* ---------- chapter 7: for Sachin ---------- */
/* s39 stadium wide: the lap of honour */
DRAW_FN.s39 = shot(39, (t, S) => { const t1 = SG(39, 1), x = lerp(480, 1420, t / S.dur); arena(t, { gy: 500, ph: 1, cheer: 1, pitch: false }); dim(0.2); FX.confetti(t, { t0: -2, n: 160 }); FX.glow(x, 560, 380, '255,246,200', 0.16);
  [[-120, nocap(KOHLI)], [0, INDF(1)], [120, nocap(YUVRAJ)]].forEach(([dx, sp], i) => { const p = MOVES.walk(t + i * 0.2, { speed: 0.9, yaw: Math.PI / 2 }); if (i === 1) { p.armL.ab = p.armR.ab = 2.3; p.armL.sw = p.armR.sw = 0.2; p.armL.el = p.armR.el = 0.4; } p.face.expr = 'happy'; drawChar(sp, p, x + dx, 870, 0.9, { t }); });
  { const p = sitPose(t, 0.5, 2); p.armR.ab = 2.5; p.armR.sw = 0.2 + 0.25 * Math.sin(t * 6); p.armR.el = 0.25; p.armL.ab = 0.6; p.face.expr = 'happy'; drawChar(nocap(SACHIN), p, x, 640 + Math.sin(t * 5.6) * 5, 0.9, { t }); }
  banner('SAATHIYON KE KANDHON PAR', CX, 190, pop(t, SF(39, 0, 0.45), 0.4), { size: 70 }); chip('WANKHEDE KA POORA CHAKKAR', CX, 310, { bg: AMB, fg: NAVY, font: AF(52), h: 84, padX: 34, a: fade(t, t1) });
});
/* s40 Kohli's line */
DRAW_FN.s40 = shot(40, (t) => { const t1 = SG(40, 1); bgStripes(t * 20); dim(0.35); portrait(nocap(KOHLI), 1500, 430, 250, t, { talk: true, expr: 'happy', yaw: -0.3, ring: AMB, bg: '#17356b' }); tag('VIRAT KOHLI', 1500, 740, fade(t, 0.2), { size: 34 });
  quoteCard('Inhone 21 saal tak desh ka bojh uthaya hai.', 'VIRAT KOHLI', 660, 300, 1040, pop(t, SF(40, 0, 0.3), 0.4), { size: 50 }); quoteCard('Ab waqt hai ki hum inhein apne kandhon par uthayein.', 'VIRAT KOHLI', 660, 610, 1040, pop(t, t1, 0.4), { size: 50 });
});
/* s41 Tendulkar and the trophy */
DRAW_FN.s41 = shot(41, (t) => { const T = k => SG(41, k), SN = nocap(SACHIN); bgNight(t, { glow: 0.3 }); FX.glow(400, 480, 460, '255,183,3', 0.3);
  { const p = MOVES.powerPose(t, { yaw: 0.15 }); p.face.expr = 'happy'; drawChar(SN, p, 400, 900, 1.35, { t }); const [bx, by] = jointPos(SN, p, 400, 900, 1.35, 'wriR'); withT(() => trophy(0, 0, 0.85), { x: bx, y: by - 80, r: Math.sin(t * 3) * 0.05 }); if (t > T(1) - 0.2) { const [nx, ny] = jointPos(SN, p, 400, 900, 1.35, 'head'); tear(nx - 26, ny + 8, t, 0); tear(nx + 30, ny + 8, t, 0.5); } }
  quoteCard('World Cup jeetna meri zindagi ka sabse garv bhara pal hai.', 'SACHIN TENDULKAR', 1250, 270, 900, pop(t, SF(41, 0, 0.2), 0.4), { size: 44 }); quoteCard('Main khushi ke aansoo rok nahi paaya.', 'SACHIN TENDULKAR', 1250, 540, 900, pop(t, T(1), 0.4), { size: 44 });
  ['CHHATHI KOSHISH', 'APNA SHEHAR', 'TROPHY HAATH MEIN'].forEach((s, i) => chip('✓ ' + s, 900 + i * 350, 760, { bg: OKG, fg: NAVY, font: AF(38), h: 68, padX: 22, a: fade(t, lerp(T(2), SE(41, 2), i * 0.3)) }));
});
/* s42 Gambhir's and Yuvraj's words */
DRAW_FN.s42 = shot(42, (t) => { const t1 = SG(42, 1); bgStripes(t * 20); dim(0.35); portrait(nocap(GAMBHIR), 270, 300, 160, t, { talk: t < t1, expr: 'happy', yaw: 0.3, ring: IB, bg: '#17356b' }); tag('GAUTAM GAMBHIR', 270, 496, fade(t, 0.2), { size: 28 });
  quoteCard('Saara shrey Sachin Tendulkar ko. Hum unhi ke liye khele.', 'GAUTAM GAMBHIR', 1090, 300, 1180, pop(t, SF(42, 0, 0.25), 0.4), { size: 46 });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1; C.save(); C.globalAlpha = fade(u, 0, 0.3); portrait(nocap(YUVRAJ), 1650, 640, 160, t, { talk: true, expr: 'happy', yaw: -0.3, ring: AMB, bg: '#17356b' }); C.restore(); tag('YUVRAJ SINGH', 1650, 836, fade(u, 0.2), { size: 28 });
    quoteCard('Baad mein ballebaazi karne ka dabaav bahut hota hai, lekin Gauti aur MS ne kamaal khela.', 'YUVRAJ SINGH', 830, 650, 1180, pop(u, 0.3, 0.4), { size: 42 }); }
});
/* s43 Sri Lanka, gracious in defeat */
DRAW_FN.s43 = shot(43, (t) => { const t1 = SG(43, 1); arena(t, { gy: 520, ph: 1, hush: 0.6, pitch: false }); dim(0.3); FX.glow(CX, 640, 420, '242,194,48', 0.14);
  stand(nocap(SANGA), t, 800, 815, 0.8, { yaw: 0.2, expr: 'neutral', seed: 2 }); stand(nocap(MAHELA), t + 1, 1120, 815, 0.8, { yaw: -0.2, expr: 'neutral', seed: 4 });
  banner('HAAR MEIN BHI SHAAN', CX, 300, pop(t, SF(43, 0, 0.4), 0.4) * (1 - fade(t, t1 - 0.2, 0.2)), { size: 90, bg: SB, fg: SY });
  quoteCard('Mujhe sab par garv hai, khaaskar Mahela par, jinhone itne bade mauqe par shaandaar shatak banaya.', 'KUMAR SANGAKKARA', CX, 262, 1300, pop(t, t1 + 0.2, 0.4), { size: 42, col: SY });
});
/* s44 Mahela's hundred in defeat; Muralitharan's goodbye */
DRAW_FN.s44 = shot(44, (t) => { const T = k => SG(44, k); bgNight(t, { glow: 0.14 }); portrait(nocap(MAHELA), 470, 300, 170, t, { expr: 'neutral', yaw: 0.25, ring: SY, bg: '#1a2a66' });
  card(pop(t, 0.2, 0.4), 470, 610, 760, 220, () => { text('103*', -340, 4, { font: AF(140), fill: AMB, align: 'left' }); text('FINAL MEIN SHATAK,', 350, -40, { font: AF(46), fill: CR, align: 'right' }); text('PHIR BHI HAAR', 350, 22, { font: AF(46), fill: CR, align: 'right' }); text('PEHLI BAAR', 350, 76, { font: IF(800, 26), fill: BAD, align: 'right', ls: 4 }); }, { stroke: SY });
  if (t > T(1) - 0.1) { const u = t - T(1) + 0.1; C.save(); C.globalAlpha = fade(u, 0, 0.3); portrait(MURALI, 1440, 250, 140, t, { expr: 'happy', yaw: -0.25, ring: AMB, bg: '#1a2a66' }); C.restore(); card(pop(u, 0.3, 0.4), 1440, 480, 820, 130, () => { text('8 OVER · 39 RUN · 0 WICKET', 0, -18, { font: AF(52), fill: CR }); text('ALVIDA, INTERNATIONAL CRICKET', 0, 38, { font: IF(800, 25), fill: AMB, ls: 4 }); }, { stroke: AMB });
    quoteCard('Thodi mayoosi hai, kyunki mera maqsad World Cup jeetna tha.', 'MURALITHARAN', 1440, 710, 820, pop(t, T(2), 0.4), { size: 38 }); }
});
/* s45 the night in four pictures, then the stadium once more */
DRAW_FN.s45 = shot(45, (t) => { const t1 = SG(45, 1), d0 = SE(45, 0);
  if (t < t1 - 0.05) { bgDark(t, { speed: 0.08 }); [['103*', 'MAHELA KA SHATAK', SY], ['97', 'GAMBHIR', IB], ['NO. 5', 'DHONI KA FAISLA', AMB], ['6', 'AAKHRI CHHAKKA', RED]].forEach(([v, l, c], i) => card(pop(t, SF(45, 0, [0.05, 0.27, 0.5, 0.74][i]), 0.4), 270 + i * 460, 470, 410, 440, () => { text(v, 0, -40, { font: AF(v.length > 3 ? 130 : 190), fill: c === RED ? '#ff6b6b' : c === IB ? '#7fb6f5' : c }); text(l, 0, 140, { font: IF(800, 30), fill: CR, ls: 3 }); }, { stroke: c, lw: 8 })); }
  else { const u = t - t1; arena(t, { gy: 600, ph: 1, cheer: 1 }); dim(0.55); FX.confetti(t, { t0: t1 - 1, n: 120 }); text('28 SAAL KA INTEZAAR', CX, 280, { font: AF(140), fill: CR, shadow: SH, a: fade(u, 0.1) }); text('EK CHHAKKE PAR KHATM', CX, 450, { font: AF(140), fill: AMB, shadow: SH, a: fade(u, (SE(45, 1) - t1) * 0.5) }); withT(() => trophy(0, 0, 1.0), { x: CX, y: 720, s: pop(u, 0.4, 0.5) }); }
});
/* s46 end card */
DRAW_FN.s46 = shot(46, (t) => { endCard2(t, 46, { q: 'FINAL KA SABSE BADA PAL?', next: ['KOHLI: LAST DANCE', 'WOH RAAT JAB 18 SAAL KA LADKA BADA HO GAYA'] }); }, { tag: false, logoA: 0, vig: 0.25 });

/* thumbnail (1920x1080, scaled to 1280x720) */
window.drawThumb = () => { arena(0.4, { gy: 600, ph: 1, cheer: 1 }); dim(0.5); FX.glow(430, 620, 620, '255,183,3', 0.4); circle(430, 650, 390); fillPath('rgba(255,183,3,0.95)');
  batter(DHONI, 0.4, 400, 1075, 1.7, 1, { dir: 1, expr: 'happy' }); ball(700, 120, 40, { col: WB, rot: 0.6 }); for (let j = 1; j <= 5; j++) ball(700 - j * 34, 120 + j * 46, 40 - j * 5, { col: WB, a: 0.18 });
  text('2011 FINAL', 1215, 240, { font: AF(232), fill: AMB, stroke: NAVY, lw: 26 }); text('2011 FINAL', 1215, 240, { font: AF(232), fill: AMB });
  withT(() => { rr(-470, -100, 940, 200, 22); fillPath(RED, '#fff', 8); text('WOH AAKHRI CHHAKKA!', 0, 10, { font: AF(112), fill: '#fff' }); }, { x: 1390, y: 560, r: -0.04 });
  chip('WANKHEDE KI POORI KAHANI', 1390, 830, { bg: CR, fg: G, font: AF(70), h: 112, padX: 40 }); circle(1795, 120, 106); fillPath('rgba(5,24,17,0.75)'); logo(1795, 120, 98); vignette(0.25); };
