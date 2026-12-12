/* scenes_2.js — chapter 3 "Mahela ka shatak": Sri Lanka's innings (s10–s18). Afternoon turning to dusk. */
/* s10 side-on: Zaheer's three maidens and the first wicket */
DRAW_FN.s10 = shot(10, (t) => { const t1 = SG(10, 1), t2 = SG(10, 2), hit = t2 + 1.6, gy = sideArena(t, { ph: 0.05, cheer: t > hit + 0.4 ? 1 : 0 }); stumpSet(1480, gy + 62, 1.05); crouch(SEHWAG, t, 1760, gy + 34, 0.9, t > hit + 0.3);
  batter(SLF(0), t, 1360, gy + 62, 0.95, t > t2 ? ease('out', clamp((t - hit + 0.12) / 0.2)) * 0.5 : 0, { dir: -1, expr: t > hit + 0.3 ? 'sad' : 'determined' });
  if (t < t1) { const r = bowlSide(ZAHEER, t, 0.15, { gy: gy + 66, to: [1330, gy + 6] }); if (t > r.hit) ballFly(t, r.hit, 0.3, [1330, gy + 6], [1980, gy - 70], { r: 13, col: WB }); plate('ZAHEER KHAN', 'PEHLA SPELL', IB, 1000, 280, pop(t, 0.3, 0.4), { size: 64 }); }
  else if (t < t2) { idleAt(ZAHEER, t, 330, gy + 66, 0.95); const u = t - t1, d = t2 - t1, st = d * 0.5 / 18;
    card(pop(u, 0, 0.4), CX, 340, 1000, 370, () => { text('ZAHEER KHAN · PEHLE 3 OVER', 0, -138, { font: IF(800, 30), fill: TAN, ls: 5 });
      for (let o = 0; o < 3; o++) { const yy = -56 + o * 84; text('OVER ' + (o + 1), -450, yy + 2, { font: AF(48), fill: CR, align: 'left' }); for (let b = 0; b < 6; b++) { const on = u > 0.3 + (o * 6 + b) * st; circle(-200 + b * 70, yy, 24); fillPath(on ? '#16241d' : 'rgba(244,236,216,0.08)', on ? OKG : '#2a3a33', 4); if (on) text('0', -200 + b * 70, yy + 3, { font: AF(34), fill: OKG }); }
        const km = pop(u, 0.3 + (o * 6 + 6) * st, 0.3); if (km > 0) withT(() => { rr(-92, -30, 184, 60, 12); fillPath(OKG); text('MAIDEN', 0, 3, { font: AF(38), fill: NAVY }); }, { x: 356, y: yy, s: km }); } }, { stroke: G3 }); }
  else { bowlSide(ZAHEER, t, t2 + 0.1, { gy: gy + 66, run: 1.0, to: [1318, gy - 30] }); if (t > hit) ballFly(t, hit, 0.3, [1318, gy - 30], [1716, gy - 140], { r: 13, col: WB, keep: true }); flash(t, hit + 0.3, 0.2);
    stamp('OUT!', 400, 260, t, hit + 0.4, { size: 130 }); scoreLine('THARANGA c SEHWAG b ZAHEER 2 (20)', 1130, 230, pop(t, hit + 0.8, 0.35)); miniScore('SRI LANKA', '17/1', '6.1 OVER', pop(t, hit + 1.2, 0.35), { x: 1130, y: 356 }); }
});
/* s11 scoreboard after ten overs, then Harbhajan bowls Dilshan */
DRAW_FN.s11 = shot(11, (t) => { const t1 = SG(11, 1);
  if (t < t1 - 0.05) { arena(t, { gy: 560, ph: 0.1 }); dim(0.45); scoreBig('SRI LANKA', 31, 1, CX, 420, pop(t, 0.1, 0.4), { size: 250, w: 860, sub: '10 OVER KE BAAD' }); }
  else { const gy = sideArena(t, { ph: 0.12 }), hitT = t1 + 0.8 + 0.9 + 0.55; stumpSet(1480, gy + 62, 1.05, { t, hitT });
    batter(Object.assign({}, DILSHAN, { hat: { type: 'cap', color: SB2 } }), t, 1350, gy + 62, 0.95, ease('out', clamp((t - hitT + 0.2) / 0.2)) * 0.5, { dir: -1, expr: t > hitT ? 'surprised' : 'determined' });
    bowlSide(BHAJJI, t, t1 + 0.8, { x0: 420, x1: 700, gy: gy + 66, run: 0.9, fl: 0.55, to: [1474, gy - 30] }); flash(t, hitT, 0.2);
    stamp('BOWLED!', 420, 260, t, hitT + 0.1, { size: 120 }); scoreLine('DILSHAN b HARBHAJAN 33 (49)', 1130, 230, pop(t, hitT + 0.5, 0.35)); miniScore('SRI LANKA', '60/2', '16.3 OVER', pop(t, SF(11, 1, 0.72), 0.35), { x: 1130, y: 356 }); }
});
/* s12 Mahela walks in; 62 with his captain; then Sangakkara edges Yuvraj to Dhoni */
DRAW_FN.s12 = shot(12, (t) => { const t1 = SG(12, 1), t2 = SG(12, 2);
  if (t < t2 - 0.05) { bgStripes(t * 20); dim(0.3); portrait(nocap(MAHELA), 420, 380, 210, t, { expr: 'determined', yaw: 0.3, ring: SY, bg: '#1a2a66' }); tag('MAHELA JAYAWARDENE', 420, 636, fade(t, 0.15), { size: 30 });
    { const o = 1 - fade(t, t1 - 0.3, 0.2); miniScore('SRI LANKA', '60/2', '16.3 OVER', pop(t, 0.35, 0.35) * o, { x: 1240, y: 330 }); chip('NUMBER 4 PAR MAHELA', 1240, 480, { bg: SY, fg: NAVY, font: AF(52), h: 84, padX: 34, a: fade(t, 0.7) * o }); }
    if (t > t1 - 0.1) { const u = t - t1 + 0.1; C.save(); C.globalAlpha = fade(u, 0, 0.3); portrait(nocap(SANGA), 1500, 380, 210, t, { expr: 'neutral', yaw: -0.3, ring: SY, bg: '#1a2a66' }); C.restore(); tag('KUMAR SANGAKKARA', 1500, 636, fade(u, 0.1), { size: 30 }); pship('MAHELA', 'SANGAKKARA', 62, 0, CX, 780, 900, pop(u, 0.25, 0.4), (u - 0.4) / 1.0, { col: SY, title: 'TEESRA WICKET' }); } }
  else { const gy = sideArena(t, { ph: 0.2 }), hit = SF(12, 2, 0.5), r0 = hit - 1.4; stumpSet(1480, gy + 62, 1.05); crouch(DHONI, t, 1650, gy + 44, 0.92, t > hit + 0.28);
    batter(SANGA, t, 1350, gy + 62, 0.95, ease('out', clamp((t - hit + 0.12) / 0.2)) * 0.5, { dir: -1, expr: t > hit + 0.3 ? 'sad' : 'determined' }); bowlSide(YUVRAJ, t, r0, { x0: 420, x1: 700, gy: gy + 66, run: 0.9, to: [1308, gy - 40] });
    if (t > hit) ballFly(t, hit, 0.28, [1308, gy - 40], [1602, gy - 150], { r: 13, col: WB, keep: true }); flash(t, hit + 0.28, 0.2);
    stamp('OUT!', 400, 260, t, hit + 0.4, { size: 130 }); scoreLine('SANGAKKARA c DHONI b YUVRAJ 48 (67)', 1130, 230, pop(t, hit + 0.7, 0.35)); miniScore('SRI LANKA', '122/3', '27.5 OVER', pop(t, SF(12, 2, 0.8), 0.35), { x: 1130, y: 356 }); }
});
/* s13 struck on the pad, not out, the review, and 182 for 5 */
DRAW_FN.s13 = shot(13, (t) => { const t1 = SG(13, 1), t2 = SG(13, 2), d0 = SE(13, 0), hit = SF(13, 0, 0.3);
  if (t < t2 - 0.05) { arena(t, { gy: 430, ph: 0.25, pitch: false }); dim(0.22); batter(SLF(1), t, 520, 860, 1.15, 0.12, { dir: 1, expr: t > hit ? 'surprised' : 'determined' });
    if (t < hit) ballFly(t, hit - 0.45, 0.45, [1150, 990], [580, 800], { r: 18, col: WB }); else { const u = t - hit; ball(580 + Math.min(u, 1) * 90, 800 + Math.min(u, 1) * 46, 18, { col: WB, rot: u * 4 }); FX.impactStar(t, { x: 600, y: 760, t0: hit, size: 0.9, word: 'PAD!' }); }
    if (t < t1 - 0.05) { stand(UMP_B, t, 1400, 860, 1.05, { yaw: -0.25, seed: 5 }); const k = pop(t, SF(13, 0, 0.62), 0.35); if (k > 0) withT(() => { rr(-190, -52, 380, 104, 16); fillPath(NAVY, CR, 6); text('NOT OUT', 0, 5, { font: AF(76), fill: CR }); }, { x: 1400, y: 300, s: k }); }
    else { const u = t - t1; dim(0.3 * fade(u, 0, 0.3)); review(1380, 430, pop(u, 0, 0.4), u, { reds: false, verdict: 'OUT · LBW', title: 'BHARAT KA REVIEW' }); stamp('FAISLA PALTA', 520, 250, t, t1 + 1.7, { size: 100 }); } }
  else { const u = t - t2; arena(t, { gy: 560, ph: 0.3 }); dim(0.6); scoreBig('SRI LANKA', 182, 5, CX, 390, pop(u, (SE(13, 2) - t2) * 0.5, 0.4), { size: 220, w: 860, sub: '39.5 OVER' });
    scoreLine('SAMARAWEERA lbw YUVRAJ 21', 540, 730, pop(u, 0.05, 0.35), { size: 42 }); scoreLine('KAPUGEDERA c RAINA b ZAHEER 1', 1380, 730, pop(u, 0.5, 0.35), { size: 42 }); }
});
/* s14 side-on at dusk: Mahela's strokes, fifty in 49, the next fifty in 35, the hundred off 84 */
DRAW_FN.s14 = shot(14, (t) => { const T = k => SG(14, k), gy = sideArena(t, { ph: 0.35, cheer: t > T(3) + 1 ? 1 : 0 }); stumpSet(420, gy + 62, 1.05);
  const hits = [T(0) + 1.0, T(1) + 0.5, T(2) + 0.5, T(3) + 0.9, T(3) + 2.1]; let sw = 0; for (const h of hits) { const u = t - h; if (u > -0.25 && u < 0.9) sw = u < 0 ? ease('out', (u + 0.25) / 0.25) : 1 - ease('inOut', clamp((u - 0.35) / 0.5)); }
  batter(MAHELA, t, 560, gy + 62, 1.0, sw, { dir: 1 }); hits.forEach((h, j) => { ballFly(t, h, 0.75, [640, gy - 20], [2000, gy - 110 - (j % 2) * 110], { r: 13, col: WB, arc: 20 }); if (j >= 3) fourPop(1500 + (j - 3) * 160, 650, t, h + 0.5); });
  const o0 = 1 - fade(t, T(1) - 0.25, 0.2); chip('JOKHIM KAM', 1120, 250, { bg: INK, fg: CR, font: AF(56), h: 90, padX: 36, a: fade(t, SF(14, 0, 0.45)) * o0 }); chip('TIMING LAAJAWAAB', 1120, 360, { bg: AMB, fg: NAVY, font: AF(56), h: 90, padX: 36, a: fade(t, SF(14, 0, 0.7)) * o0 });
  [['PEHLE 50', '49 GEND', CR], ['AGLE 50', '35 GEND', CR], ['SHATAK', '84 GEND', AMB]].forEach(([a, b, c], j) => card(pop(t, T(j + 1), 0.4), 1230, 215 + j * 120, 780, 104, () => { text(a, -350, 4, { font: AF(60), fill: c, align: 'left' }); text(b, 350, 4, { font: AF(60), fill: c === AMB ? AMB : TAN, align: 'right' }); }, { stroke: c === AMB ? AMB : G3 }));
});
/* s15 character close-up: 103 not out */
DRAW_FN.s15 = shot(15, (t) => { const t1 = SG(15, 1), M = nocap(MAHELA); bgNight(t, { glow: 0.3 }); FX.glow(520, 500, 480, '242,194,48', 0.3);
  { const p = MOVES.powerPose(t, { yaw: 0.2 }); p.face.expr = 'happy'; drawChar(M, p, 520, 900, 1.3, { t }); const [bx, by] = jointPos(M, p, 520, 900, 1.3, 'wriR'); bat(bx, by - 8, Math.PI + 0.22, 1.1); }
  banner('WORLD CUP FINAL MEIN SHATAK', 1260, 170, pop(t, 0.1, 0.4), { size: 60 }); bigNum(t < t1 - 0.1 ? '100' : (100 + count(3, (t - t1 + 0.1) / 0.5)) + '*', 1260, 420, pop(t, 0.4, 0.4), { size: 340, label: t < t1 - 0.1 ? 'SHATAK' : 'NAABAAD', lsize: 44 });
  chip('88 GEND', 1080, 740, { bg: INK, fg: CR, font: AF(60), h: 96, padX: 40, a: fade(t, SF(15, 1, 0.42)) }); chip('13 CHAUKE', 1440, 740, { bg: AMB, fg: NAVY, font: AF(60), h: 96, padX: 40, a: fade(t, SF(15, 1, 0.72)) });
});
/* s16 scoreboard: 91 in the last ten, 63 in the powerplay, then Perera's last-ball six */
DRAW_FN.s16 = shot(16, (t) => { const T = k => SG(16, k);
  if (t < T(3) - 0.05) { bgDark(t, { speed: 0.08 }); bigNum(String(count(91, (t - 0.1) / 1.0)), 500, 300, pop(t, 0.1, 0.4), { size: 290, label: 'RUN · AAKHRI 10 OVER', lsize: 34 }); bigNum(String(count(63, (t - T(1)) / 1.0)), 1400, 300, pop(t, T(1), 0.4), { size: 290, col: CR, label: 'RUN · AAKHRI 5 OVER (POWERPLAY)', lsize: 34 });
    const row = (k, x, n, v, s) => card(k, x, 700, 760, 180, () => { text(n, -340, -30, { font: AF(60), fill: CR, align: 'left' }); text(s, -340, 40, { font: IF(800, 28), fill: TAN, align: 'left', ls: 3 }); text(v, 340, 6, { font: AF(130), fill: AMB, align: 'right' }); }, { stroke: SY });
    row(pop(t, T(2), 0.4), 510, 'KULASEKARA', '32', '30 GEND'); row(pop(t, SF(16, 2, 0.45), 0.4), 1400, 'THISARA PERERA', '22*', 'SIRF 9 GEND'); }
  else { const u = t - T(3), gy = sideArena(t, { ph: 0.5, cheer: u > 0.9 ? 1 : 0 }), h = T(3) + 0.55; stumpSet(420, gy + 62, 1.05); batter(PERERA, t, 560, gy + 62, 1.0, ease('out', clamp((t - h + 0.2) / 0.22)), { dir: 1 }); ballFly(t, h, 1.4, [640, gy - 60], [1850, 20], { r: 15, col: WB, arc: 240, e: 'out' });
    chip('PARI KI AAKHRI GEND', 1150, 250, { bg: INK, fg: CR, font: AF(56), h: 90, padX: 36, a: fade(u, 0.1) }); stamp('CHHAKKA!', 1150, 420, t, h + 0.7, { size: 150 }); }
});
/* s17 Zaheer's two ends of the innings, then the total */
DRAW_FN.s17 = shot(17, (t) => { const t1 = SG(17, 1), d0 = SE(17, 0), tb = SF(17, 0, 0.55);
  if (t < t1 - 0.05) { bgStripes(t * 20); dim(0.35); portrait(nocap(ZAHEER), CX, 340, 190, t, { expr: t > tb ? 'sad' : 'determined', yaw: 0.1, ring: IB, bg: '#17356b' }); tag('ZAHEER KHAN', CX, 574, 1, { size: 30 });
    card(pop(t, 0.15, 0.4), 390, 440, 560, 420, () => { text('PEHLE 3 OVER', 0, -150, { font: IF(800, 34), fill: TAN, ls: 6 }); text('0', 0, 10, { font: AF(250), fill: OKG }); text('RUN', 0, 156, { font: IF(800, 36), fill: CR, ls: 8 }); }, { stroke: OKG });
    card(pop(t, tb, 0.4), 1530, 440, 560, 420, () => { text('AAKHRI 2 OVER', 0, -150, { font: IF(800, 34), fill: TAN, ls: 6 }); text(String(count(35, (t - tb) / 0.8)), 0, 10, { font: AF(250), fill: BAD }); text('RUN', 0, 156, { font: IF(800, 36), fill: CR, ls: 8 }); }, { stroke: BAD }); }
  else { const u = t - t1; arena(t, { gy: 580, ph: 0.6 }); dim(0.5); scoreBig('SRI LANKA', 274, 6, CX, 390, pop(u, 0.05, 0.4), { size: 250, w: 900, sub: '50 OVER' });
    chip('MAHELA 103*', 690, 740, { bg: SB, fg: SY, font: AF(54), h: 88, padX: 36, a: fade(u, 0.6) }); chip('ZAHEER 10-3-60-2', 1230, 740, { bg: INK, fg: CR, font: AF(54), h: 88, padX: 36, a: fade(u, 0.9) }); }
});
/* s18 stats: the target and what history said */
DRAW_FN.s18 = shot(18, (t) => { const T = k => SG(18, k); bgNight(t); const m = ease('inOut', clamp((t - T(1) + 0.3) / 0.5));
  bigNum('275', lerp(CX, 390, m), lerp(380, 400, m), pop(t, 0.1, 0.4) * lerp(1, 0.7, m), { size: 400, label: 'BHARAT KA LAKSHYA', lsize: 44 });
  if (t > T(1) - 0.2) board('WORLD CUP FINAL KA ITIHAAS', [['ITNA BADA SAFAL CHASE', 'KABHI NAHI', { t0: T(1), col: BAD }], ['BAAD MEIN BATTING KARKE JEET (9 FINAL)', 'SIRF 2', { t0: T(2) }], ['SHATAK BANAKAR HAAR', 'KABHI NAHI', { t0: T(3), col: BAD }]], t, T(1) - 0.2, { x: 1240, y: 220, w: 1040, rowH: 120, vsize: 62, lsize: 34 });
});
