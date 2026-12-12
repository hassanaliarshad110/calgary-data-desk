/* scenes_3.js — chapter 4 "31 par 2" (s19–s24) and chapter 5 "Kaptaan ka faisla" (s25–s31). Night, under lights. */
const swingAt = (t, hits) => { let sw = 0; for (const h of hits) { const u = t - h; if (u > -0.25 && u < 0.9) sw = u < 0 ? ease('out', (u + 0.25) / 0.25) : 1 - ease('inOut', clamp((u - 0.35) / 0.5)); } return sw; };
/* s19 Malinga, second ball: Sehwag lbw, review, 0 for 1 */
DRAW_FN.s19 = shot(19, (t) => { const t1 = SG(19, 1), t2 = SG(19, 2), d0 = SE(19, 0), d1 = t2 - t1, r0 = Math.max(0.2, t1 - 1.5), hit = r0 + 0.9 + 0.45, gy = sideArena(t, { ph: 1, cheer: t < hit ? 1 : 0, hush: fade(t, hit, 0.4) });
  stumpSet(1480, gy + 62, 1.05); batter(SEHWAG, t, 1350, gy + 62, 0.95, t > hit - 0.15 ? 0.3 : 0, { dir: -1, expr: t > hit ? 'surprised' : 'determined' }); bowlSide(MALINGA, t, r0, { x0: 300, x1: 700, gy: gy + 66, run: 0.9, fl: 0.45, to: [1326, gy + 20], sling: true });
  if (t > hit) { const u = Math.min(t - hit, 0.8); ball(1326 - u * 70, gy + 20 + u * 44, 13, { col: WB, rot: u * 5 }); FX.impactStar(t, { x: 1316, y: gy - 6, t0: hit, size: 0.8, word: 'PAD!' }); }
  plate('LASITH MALINGA', 'PARI KI DOOSRI GEND', SY, 980, 270, pop(t, 0.1, 0.4) * (1 - fade(t, t1 - 0.2, 0.2)), { size: 60 });
  if (t > t1 - 0.05 && t < t2 - 0.05) { const u = t - t1; stamp('LBW!', 360, 250, t, t1, { size: 140 }); { const rv = SF(19, 1, 0.28) - t1; review(1000, 360, pop(u, rv, 0.4), u - rv, { reds: true, verdict: 'OUT' }); } }
  if (t >= t2 - 0.05) { const u = t - t2, d2 = SE(19, 2) - t2; dim(0.55 * fade(u, 0, 0.3)); card(pop(u, 0.05, 0.4), 1340, 400, 760, 330, () => { text('WORLD CUP 2003 · FINAL', 0, -104, { font: IF(800, 32), fill: TAN, ls: 5 }); text('BHARAT KE TOP SCORER', 0, -20, { font: AF(70), fill: CR }); text('VIRENDER SEHWAG', 0, 80, { font: AF(84), fill: AMB }); }, { stroke: IB });
    scoreBig('BHARAT', 0, 1, 520, 400, pop(u, d2 * 0.68, 0.35), { size: 210, w: 620 }); scoreLine('SEHWAG lbw MALINGA 0 (2)', 520, 730, pop(u, d2 * 0.68 + 0.3, 0.35), { size: 44 }); }
});
/* s20 Tendulkar's two fours, then Malinga at the top of his mark */
DRAW_FN.s20 = shot(20, (t, S) => { const t1 = SG(20, 1), d0 = SE(20, 0), gy = sideArena(t, { ph: 1, cheer: t < t1 ? 1 : 0 }), hits = [0.55, SF(20, 0, 0.4)]; stumpSet(1480, gy + 62, 1.05);
  batter(SACHIN, t, 1350, gy + 62, 0.95, swingAt(t, hits), { dir: -1 }); hits.forEach((h, j) => { ballFly(t, h, 0.8, [1280, gy - 20], [-80, gy - 100 - j * 120], { r: 13, col: WB, arc: 20 }); fourPop(330 + j * 170, 650, t, h + 0.55); });
  card(pop(t, d0 * 0.6, 0.4) * (1 - fade(t, t1 - 0.2, 0.2)), 640, 290, 800, 200, () => { text('SACHIN TENDULKAR', -360, -52, { font: IF(800, 34), fill: TAN, align: 'left', ls: 4 }); text('18', -360, 36, { font: AF(110), fill: AMB, align: 'left' }); text('14 GEND · 2 CHAUKE', 360, 40, { font: AF(56), fill: CR, align: 'right' }); }, { stroke: IB });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, tr = SF(20, 1, 0.5); dim(0.22 * fade(u, 0, 0.4)); bowlSide(MALINGA, t, tr, { x0: 180, x1: 660, gy: gy + 66, run: S.dur - tr + 0.4, sling: true }); chip('6.1 OVER', 620, 250, { bg: RED, font: AF(60), h: 96, padX: 40, a: fade(u, 0.1) }); plate('MALINGA', 'OFF STUMP KE BAAHAR', SY, 620, 400, pop(t, tr, 0.4), { size: 60 }); }
});
/* s21 the edge and Sangakkara's catch (closer view), then 31 for 2 */
DRAW_FN.s21 = shot(21, (t) => { const t1 = SG(21, 1), te = 1.3, fl = 0.9, tc = te + fl, gy0 = 800; C.save(); C.translate(-300, -140); C.scale(1.2, 1.2); const gy = sideArena(t, { ph: 1, hush: fade(t, tc, 0.5) }); stumpSet(1480, gy + 62, 1.05);
  { const dv = ease('out', clamp((t - te) / fl)); C.save(); C.translate(1826 - dv * 46, gy + 44 - Math.sin(dv * Math.PI * 0.6) * 46); C.rotate(-0.4 * dv); crouch(SANGA, t, 0, 0, 0.92, t > tc - 0.05); C.restore(); }
  batter(SACHIN, t, 1350, gy + 62, 0.95, ease('out', clamp((t - te + 0.14) / 0.2)) * 0.45, { dir: -1, expr: t > tc ? 'sad' : 'determined' });
  if (t < te) ballFly(t, te - 0.5, 0.5, [300, gy - 330], [1306, gy - 40], { arc: -40, r: 13, col: WB }); else ballFly(t, te, fl, [1306, gy - 40], [1556, gy - 236], { r: 13, col: WB, keep: true, e: 'out', n: 8 }); if (t > te && t < te + 0.5) FX.sparks(t, { x: 1306, y: gy - 40, t0: te, n: 14 });
  C.restore(); flash(t, tc, 0.25); chip('KINARA!', 620, 250, { bg: AMB, fg: NAVY, font: AF(70), h: 110, padX: 44, a: fade(t, te, 0.15) * (1 - fade(t, t1 - 0.2, 0.2)) }); chip('SANGAKKARA KA CATCH', 620, 390, { bg: SB, fg: SY, font: AF(56), h: 92, padX: 36, a: fade(t, SF(21, 0, 0.5), 0.2) * (1 - fade(t, t1 - 0.2, 0.2)) });
  if (t > t1 - 0.05) { const u = t - t1; dim(0.5 * fade(u, 0, 0.3)); stamp('SACHIN OUT', 520, 200, t, t1, { size: 110 }); shake(t, t1 + 0.6, 0.4, 18, () => scoreBig('BHARAT', 31, 2, 520, 520, pop(u, 0.6, 0.35), { size: 200, w: 640 })); scoreLine('TENDULKAR c SANGAKKARA b MALINGA 18 (14)', CX, 800, pop(u, 1.0, 0.35), { size: 44 }); }
});
/* s22 stadium wide: the hush, and Tendulkar's walk back */
DRAW_FN.s22 = shot(22, (t, S) => { const t1 = SG(22, 1), t2 = SG(22, 2); arena(t, { gy: 500, ph: 1, hush: 1 }); dim(0.35); FX.glow(lerp(1050, 1500, t / S.dur), 620, 300, '255,246,200', 0.14);
  { const x = lerp(1050, 1500, t / S.dur), p = MOVES.walk(t * 0.7, { speed: 0.8, yaw: Math.PI / 2 }); p.face.expr = 'sad'; p.head.pitch = 0.25; drawChar(SACHIN, p, x, 850, 0.9, { t }); const [bx, by] = jointPos(SACHIN, p, x, 850, 0.9, 'wriR'); bat(bx, by, 0.25, 0.8); }
  text('S A N N A T A', 560, 250, { font: AF(110), fill: 'rgba(244,236,216,0.85)', a: fade(t, 0.3, 0.8) * (1 - fade(t, t1 - 0.3, 0.3)) });
  plate('AAKHRI WORLD CUP', 'AAKHRI PARI', AMB, 560, 300, pop(t, t1 + 0.2, 0.4), { size: 72 }); card(pop(t, t2, 0.4), 560, 560, 700, 210, () => { text('482', -300, 4, { font: AF(150), fill: AMB, align: 'left' }); text('RUN', 40, -30, { font: AF(64), fill: CR, align: 'left' }); text('WORLD CUP 2011', 40, 40, { font: IF(800, 28), fill: TAN, align: 'left', ls: 3 }); }, { stroke: IB });
});
/* s23 pitch map: Gambhir and Kohli run their 83 */
DRAW_FN.s23 = shot(23, (t) => { const t1 = SG(23, 1), t2 = SG(23, 2); bgNight(t, { glow: 0.1 }); const [X, Y, pl] = topGround(540, 500, 470, 380, { pl: 300, pw: 70 });
  [[-0.7, -0.5], [0.75, -0.35], [-0.5, 0.62], [0.6, 0.7], [0.05, -0.86], [-0.9, 0.1], [0.9, 0.2], [0.3, -0.5]].forEach(([a, b]) => dot(540 + a * 420, 500 + b * 330, SB, { r: 12, ring: SY }));
  const n = Math.floor(t * 0.6), cyc = (t * 0.6) % 1, e = ease('inOut', clamp((cyc - 0.22) / 0.6)), ya = Y - pl / 2 + 34, yb = Y + pl / 2 - 34, g = n % 2 ? lerp(yb, ya, e) : lerp(ya, yb, e), k = n % 2 ? lerp(ya, yb, e) : lerp(yb, ya, e);
  { const ang = [0.5, 2.5, -0.8, 3.7][n % 4], sy = n % 2 ? yb : ya, bk = ease('out', clamp(cyc / 0.75)); ball(X + Math.cos(ang) * 280 * bk, sy + Math.sin(ang) * 200 * bk, 10, { col: WB }); }
  dot(X - 24, g, IB, { r: 17 }); text('GAMBHIR', X - 56, g, { font: IF(800, 24), fill: CR, align: 'right', shadow: ['rgba(0,0,0,0.7)', 6, 0, 2] }); dot(X + 24, k, IB, { r: 17, ring: IOR }); text('KOHLI', X + 56, k, { font: IF(800, 24), fill: CR, align: 'left', shadow: ['rgba(0,0,0,0.7)', 6, 0, 2] });
  plate('GAMBHIR + KOHLI', 'TEESRA WICKET', IB, 1420, 220, pop(t, 0.2, 0.4), { size: 68 }); chip('CHAUKE KAM', 1420, 390, { bg: INK, fg: CR, font: AF(56), h: 90, padX: 36, a: fade(t, t1) }); chip('DAUDKAR RUN ZYADA', 1420, 500, { bg: AMB, fg: NAVY, font: AF(56), h: 90, padX: 36, a: fade(t, SF(23, 1, 0.5)) });
  pship('GAMBHIR', 'KOHLI', 83, 93, 1440, 710, 780, pop(t, t2, 0.4), (t - t2 - 0.1) / 1.2);
});
/* s24 Dilshan's one-handed return catch; 114 for 3; 161 to get */
DRAW_FN.s24 = shot(24, (t) => { const t1 = SG(24, 1), t2 = SG(24, 2), d0 = SE(24, 0), r0 = SF(24, 0, 0.3), hit = r0 + 0.7 + 0.5, tc = hit + 0.42;
  if (t < t2 - 0.05) { const gy = sideArena(t, { ph: 1 }); stumpSet(1480, gy + 62, 1.05); batter(KOHLI, t, 1350, gy + 62, 0.95, ease('out', clamp((t - hit + 0.2) / 0.22)), { dir: -1, expr: t > tc ? 'sad' : 'determined' });
    bowlSide(DILSHAN, t, r0, { x0: 480, x1: 700, gy: gy + 66, run: 0.7, to: [1290, gy - 30] }); if (t > hit) ballFly(t, hit, 0.42, [1290, gy - 30], [744, gy + 66 - 380], { arc: 40, r: 13, col: WB, keep: true }); flash(t, tc, 0.2);
    stamp('CAUGHT & BOWLED!', 1180, 250, t, tc + 0.1, { size: 100 }); chip('EK HAATH SE', 1180, 400, { bg: SB, fg: SY, font: AF(56), h: 90, padX: 36, a: fade(t, tc + 0.5) * (1 - fade(t, t1 - 0.2, 0.2)) });
    if (t > t1 - 0.05) { scoreLine('KOHLI c & b DILSHAN 35 (49)', 1180, 420, pop(t, t1, 0.35)); miniScore('BHARAT', '114/3', '21.4 OVER', pop(t, SF(24, 1, 0.5), 0.35), { x: 400, y: 300 }); } }
  else { const u = t - t2; bgNight(t); bigNum(String(count(161, u / 0.8)), CX, 340, pop(u, 0.05, 0.4), { size: 380, label: 'RUN AUR CHAHIYE', lsize: 46 }); inningsBar(360, 700, 1200, 275, 114, [[114, '114/3', t2 + 0.5, BAD], [275, 'LAKSHYA 275', t2 + 0.8]], t, { label: 'BHARAT KI PARI' }); }
});

/* ---------- chapter 5: the captain's call ---------- */
/* s25 the dressing room: Yuvraj padded up, Dhoni walks out */
DRAW_FN.s25 = shot(25, (t, S) => { const t1 = SG(25, 1), d0 = SE(25, 0); room(t, { wall: '#3b4a6b', floor: '#5a4632', fy: 800 }); rr(1490, 240, 300, 560, 6); fillPath('#0b1838', TAN, 10); C.fillStyle = 'rgba(255,246,200,0.22)'; C.fillRect(1500, 250, 280, 550); FX.glow(1640, 520, 320, '255,246,200', 0.45);
  bench(220, 650, 640); { const Y = nocap(YUVRAJ), p = sitPose(t, 0.5, 3); p.face.expr = t > t1 ? 'surprised' : 'determined'; p.head.yaw = t > t1 ? 0.5 : 0; drawChar(Y, p, 520, 810, 0.92, { t }); bat(700, 560, 0.12, 0.9); }
  tag('YUVRAJ SINGH', 520, 330, fade(t, 0.2), { size: 32 }); chip('ZABARDAST FORM', 520, 250, { bg: OKG, fg: NAVY, font: AF(50), h: 80, padX: 32, a: fade(t, d0 * 0.55) }); chip('AGLA NUMBER?', 980, 330, { bg: INK, fg: AMB, font: AF(50), h: 80, padX: 32, a: fade(t, d0 * 0.25) * (1 - fade(t, t1 - 0.2, 0.2)) });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, x = lerp(900, 1560, clamp(u / (S.dur - t1 - 0.3))), p = MOVES.walk(t, { speed: 1.1, yaw: Math.PI / 2 }); p.face.expr = 'determined'; drawChar(DHONI, p, x, 850, 1.0, { t }); const [bx, by] = jointPos(DHONI, p, x, 850, 1.0, 'wriR'); bat(bx, by, 0.3, 0.9); plate('NO. 5: M.S. DHONI', 'KAPTAAN KHUD', AMB, 1040, 240, pop(u, 0.5, 0.4), { size: 68 }); }
  dim(0.08);
});
/* s26 the gamble: 34 was his best of the tournament */
DRAW_FN.s26 = shot(26, (t) => { const t1 = SG(26, 1); bgDark(t, { speed: 0.1 }); const o = 1 - fade(t, t1 - 0.2, 0.2); banner('DAANV BADA THA', CX, 430, pop(t, 0.05, 0.4) * o, { size: 150 });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, d = SE(26, 1) - t1; C.save(); C.globalAlpha = fade(u, 0, 0.3); portrait(nocap(DHONI), 460, 440, 250, t, { expr: 'thinking', yaw: 0.3, ring: IB, bg: '#17356b' }); C.restore(); tag('M.S. DHONI · WORLD CUP 2011', 460, 750, fade(u, 0.2), { size: 30 });
    bigNum('34', 1260, 380, pop(u, d * 0.6, 0.4), { size: 400, label: 'FINAL SE PEHLE SABSE BADA SCORE', lsize: 36 }); }
});
/* s27 why: Muralitharan was on, and Dhoni knew him from the nets */
DRAW_FN.s27 = shot(27, (t) => { const t1 = SG(27, 1), t2 = SG(27, 2); bgNight(t); portrait(nocap(DHONI), 370, 420, 230, t, { talk: t < t2, expr: 'neutral', yaw: 0.3, ring: IB, bg: '#17356b' }); tag('DHONI NE BAAD MEIN BATAYA', 370, 710, fade(t, 0.2), { size: 30 }); text('WAJAH?', 1180, 420, { font: AF(230), fill: AMB, shadow: SH, a: fade(t, 0.3) * (1 - fade(t, t1 - 0.3, 0.2)) });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1; C.save(); C.globalAlpha = fade(u, 0, 0.3); portrait(MURALI, 1550, 420, 230, t, { expr: 'determined', yaw: -0.3, ring: SY, bg: '#1a2a66' }); C.restore(); tag('MURALITHARAN · GENDBAAZI PAR', 1550, 710, fade(u, 0.2), { size: 30 });
    const o = 1 - fade(t, t2 - 0.2, 0.2); if (o > 0) { C.save(); C.globalAlpha = o * fade(u, 0.2, 0.3); for (let j = 0; j < 3; j++) { C.strokeStyle = `rgba(255,183,3,${0.7 - j * 0.2})`; C.lineWidth = 8; C.lineCap = 'round'; C.beginPath(); C.arc(CX, 420, 100 + j * 30, t * 5 + j * 2, t * 5 + j * 2 + 2.2); C.stroke(); } ball(CX, 420, 70, { col: WB, rot: t * 9 }); C.restore(); } }
  if (t > t2 - 0.1) { const u = t - t2 + 0.1; card(pop(u, 0, 0.4), CX, 420, 600, 430, () => { C.save(); rr(-280, -195, 560, 390, 14); C.clip(); C.strokeStyle = 'rgba(244,236,216,0.22)'; C.lineWidth = 3; for (let i = -9; i <= 9; i++) { C.beginPath(); C.moveTo(i * 40 - 200, -200); C.lineTo(i * 40 + 200, 200); C.stroke(); C.beginPath(); C.moveTo(i * 40 + 200, -200); C.lineTo(i * 40 - 200, 200); C.stroke(); } C.restore();
      text('NETS MEIN', 0, -90, { font: AF(90), fill: CR, shadow: SH }); text('BAHUT KHELA', 0, 10, { font: AF(90), fill: AMB, shadow: SH }); chip('CHENNAI SUPER KINGS', 0, 130, { bg: '#f2c230', fg: NAVY, font: AF(44), h: 72, padX: 28 }); }, { stroke: AMB }); }
});
/* s28 Dhoni's own words after the match */
DRAW_FN.s28 = shot(28, (t) => { const t1 = SG(28, 1); bgStripes(t * 20); dim(0.35); portrait(nocap(DHONI), 390, 430, 250, t, { talk: true, expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#17356b' }); tag('M.S. DHONI · MATCH KE BAAD', 390, 740, fade(t, 0.2), { size: 30 });
  quoteCard('Yeh ek bada faisla tha…', 'M.S. DHONI', 1240, 290, 920, pop(t, SF(28, 0, 0.45), 0.4), { size: 50 }); quoteCard('…agar main khud upar aata aur run nahi banata, to mujhse poochha jaata ki main peechhe kyun nahi ruka.', 'M.S. DHONI', 1240, 610, 920, pop(t, t1, 0.4), { size: 38 });
});
/* s29 dew on the ball; Dhoni's fifty; 109 with Gambhir */
DRAW_FN.s29 = shot(29, (t) => { const t1 = SG(29, 1), t2 = SG(29, 2); arena(t, { gy: 380, ph: 1, pitch: false }); dim(0.45); for (let i = 0; i < 70; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); C.fillStyle = `rgba(190,230,255,${0.25 + 0.5 * tw})`; circle(hash(i * 5.3) * W, 420 + hash(i * 9.1) * 620, 3 + hash(i) * 3); C.fill(); }
  FX.glow(440, 480, 330, '150,200,255', 0.25); ball(440, 480, 170, { col: WB, rot: t * 0.4 }); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.4, r = 60 + hash(i * 3.3) * 90; C.fillStyle = 'rgba(150,210,255,0.85)'; C.beginPath(); C.ellipse(440 + Math.cos(a) * r, 480 + Math.sin(a) * r + ((t * 20 + i * 13) % 26), 9, 13, 0, 0, TAU); C.fill(); }
  chip('OS', 440, 220, { bg: '#9fd8ff', fg: NAVY, font: AF(70), h: 104, padX: 44, a: fade(t, 0.2) }); chip('GEELI GEND', 440, 730, { bg: INK, fg: CR, font: AF(60), h: 96, padX: 40, a: fade(t, SF(29, 0, 0.55)) });
  card(pop(t, t1, 0.4), 1290, 330, 860, 220, () => { text('M.S. DHONI', -380, -56, { font: IF(800, 32), fill: TAN, align: 'left', ls: 4 }); text('50', -380, 36, { font: AF(130), fill: AMB, align: 'left' }); text('52 GEND', 380, 40, { font: AF(80), fill: CR, align: 'right' }); }, { stroke: IB });
  pship('GAMBHIR', 'DHONI', 109, 118, 1290, 630, 860, pop(t, t2, 0.4), (t - t2 - 0.1) / 1.2, { title: 'CHAUTHA WICKET' });
});
/* s30 97, three short; down the pitch to Perera; bowled */
DRAW_FN.s30 = shot(30, (t) => { const t1 = SG(30, 1), t2 = SG(30, 2), d1 = t2 - t1, hitT = SF(30, 1, 0.74), rel = hitT - 0.5, r0 = rel - 0.9;
  if (t < t1 - 0.05) { bgNight(t); portrait(nocap(GAMBHIR), 400, 430, 240, t, { expr: 'determined', yaw: 0.3, ring: IB, bg: '#17356b' }); tag('GAUTAM GAMBHIR', 400, 730, fade(t, 0.2), { size: 32 });
    bigNum('97', 1080, 380, pop(t, 0.15, 0.4), { size: 360 }); text('100', 1540, 380, { font: AF(230), fill: 'rgba(244,236,216,0.22)', a: fade(t, 0.5) }); chip('SIRF 3 RUN DOOR', 1300, 660, { bg: RED, font: AF(60), h: 96, padX: 40, a: fade(t, SF(30, 0, 0.6)) }); }
  else { const gy = sideArena(t, { ph: 1, hush: fade(t, hitT, 0.4) }), out = ease('inOut', clamp((t - t1 - d1 * 0.22) / (d1 * 0.3))); stumpSet(1480, gy + 62, 1.05, { t, hitT });
    batter(GAMBHIR, t, 1350 - out * 150, gy + 62, 0.95, ease('out', clamp((t - hitT + 0.3) / 0.22)), { dir: -1, expr: t > hitT ? 'sad' : 'determined' }); bowlSide(PERERA, t, r0, { x0: 320, x1: 700, gy: gy + 66, run: 0.9, to: [1474, gy - 30] }); flash(t, hitT, 0.22);
    if (t < t2 - 0.05) { chip('CREASE SE BAAHAR', 1000, 250, { bg: AMB, fg: NAVY, font: AF(56), h: 90, padX: 36, a: fade(t, t1 + d1 * 0.25) * (1 - fade(t, hitT - 0.1, 0.2)) }); stamp('BOWLED!', 1000, 280, t, hitT + 0.1, { size: 130 }); }
    else { const u = t - t2; dim(0.45 * fade(u, 0, 0.3)); scoreLine('GAMBHIR b PERERA 97 (122) · 9 CHAUKE', CX, 300, pop(u, 0.05, 0.35), { size: 54 }); miniScore('BHARAT', '223/4', '41.2 OVER', pop(u, (SE(30, 2) - t2) * 0.55, 0.35), { x: CX, y: 500 }); } }
});
/* s31 Dhoni on Gambhir's hundred; 52 from 52 */
DRAW_FN.s31 = shot(31, (t) => { const t1 = SG(31, 1);
  if (t < t1 - 0.05) { bgStripes(t * 20); dim(0.35); portrait(nocap(DHONI), 340, 420, 210, t, { talk: true, yaw: 0.3, ring: AMB, bg: '#17356b' }); quoteCard('Kaash Gautam woh bada shatak poora kar paate.', 'M.S. DHONI · MATCH KE BAAD', 1160, 420, 1000, pop(t, SF(31, 0, 0.3), 0.4), { size: 50 }); }
  else { const u = t - t1; bgNight(t); shake(t, t1 + 0.1, 0.4, 16, () => need(52, 52, CX, 440, pop(u, 0.05, 0.4), { s: 1.25 })); }
});
