/* scenes_4.js — chapter 7 "Bharat ki cap" (s31–s35), chapter 8 "Pehla shatak" (s36–s41), the end card (s42) and the thumbnail.
   Franchise and national sides are shown by plain colours and names only: no logos, crests or sponsor marks. */
function outCard(k, x, y, name, sub, col = BAD, w = 620) { card(k, x, y, w, 150, () => { text(name, -w / 2 + 40, -16, { font: AF(56), fill: CR, align: 'left' }); text(sub, -w / 2 + 40, 40, { font: IF(800, 26), fill: col, align: 'left', ls: 3 }); if (col === BAD) cross(w / 2 - 70, 0, 26); else tick(w / 2 - 70, 2, 26); }, { stroke: col === BAD ? '#7a2a30' : col }); }
function pickCard(k, x, y, n, team, col, who, sub, spec, t, filled) { card(k, x, y, 780, 300, () => { rr(-374, -134, 748, 64, 14); fillPath(col); text('PICK ' + n + ' · ' + team, 0, -100, { font: IF(800, 30), fill: '#fff', ls: 5 });
    if (filled > 0) { C.save(); C.globalAlpha *= filled; portrait(spec, -250, 40, 92, t, { expr: 'happy', yaw: 0.25, ring: col, bg: G3 }); text(who, -130, 14, { font: AF(62), fill: CR, align: 'left' }); text(sub, -130, 76, { font: IF(800, 26), fill: TAN, align: 'left', ls: 3 }); C.restore(); } else text('?', 0, 40, { font: AF(150), fill: 'rgba(244,236,216,0.25)' }); }, { stroke: col }); }

/* s31 the Under-19 draft: Delhi pick first, Bangalore second */
DRAW_FN.s31 = shot(31, t => { const [k, u, d] = SEGI(31, t); bgDark(t, { speed: 0.05 }); heading('IPL 2008 · UNDER-19 DRAFT', 130, fade(t, 0.05), { size: 84 });
  pickCard(pop(t, 0.3, 0.45), 520, 385, 1, 'DILLI', '#27408b', 'PRADEEP SANGWAN', 'TEZ GENDBAAZ', nocap(U19P(3)), t, k >= 1 ? fade(k === 1 ? u : 9, 0.5, 0.3) : 0);
  pickCard(pop(t, 0.6, 0.45), 1400, 385, 2, 'BANGALORE', '#a02330', 'VIRAT KOHLI', 'BALLEBAAZ', nocap(VKU), t, k >= 2 ? fade(u, 0.3, 0.3) : 0);
  if (k === 2) quoteCard('Humne chauthai ke chauthai ke chauthai second mein keh diya: Virat Kohli, thank you', 'CHARU SHARMA · BANGALORE KE CEO', CX, 652, 1700, pop(u, d * 0.35, 0.45), { size: 34 }); });
/* s32 Dambulla: two seniors missing, the cap, opening with Gambhir */
DRAW_FN.s32 = shot(32, t => segs(32, t, [
  (u, d) => { tropic(t, { ph: 0.3 }); dim(0.35); plate('DAMBULLA · SRI LANKA', '18 AUGUST 2008 · PEHLA ODI', AMB, CX, 240, pop(u, 0.15, 0.45), { size: 90 }); outCard(pop(u, d * 0.45, 0.4), 560, 560, 'SACHIN TENDULKAR', 'TEAM MEIN NAHI'); outCard(pop(u, d * 0.45 + 0.4, 0.4), 1360, 560, 'VIRENDER SEHWAG', 'TEAM MEIN NAHI'); },
  (u, d) => { tropic(t, { ph: 0.3 }); dim(0.22); const e = ease('inOut', clamp((u - 0.8) / 1.1)); standing(nocap(VKI), t, 700, GYC, 1.12, { yaw: 0.7, expr: 'happy', seed: 2 }); { const p = MOVES.idle(t, { seed: 4 }); p.yaw = -0.7; p.armR.sw = 0.9 * (1 - e * 0.6); p.armR.el = 0.5; shadowAt(1240, GYC + 4, 78); drawChar(nocap(DHONI), p, 1240, GYC, 1.12, { t }); } capIcon(lerp(1090, 706, e), lerp(560, 318, e) - Math.sin(e * Math.PI) * 60, 0.62);
    plate('BHARAT KI CAP', 'VIRAT KOHLI · UMR 19 SAAL', INDK, CX, 180, pop(u, 0.2, 0.45), { size: 80 }); tag('KAPTAAN M S DHONI', 1520, 420, fade(u, d * 0.5), { size: 28 }); },
  (u, d) => { const gy = tropicSide(t, { ph: 0.35, cheer: 1 }); const x = 420 + u * 110; walker(VKI, t, x, gy + 30, 1.02, { dir: 1, speed: 0.85, expr: 'determined' }); bat(x + 40, gy - 150, 0.3, 0.8); walker(GAMBHIR, t + 0.4, x + 300, gy + 30, 1.02, { dir: 1, speed: 0.85 }); bat(x + 340, gy - 145, 0.3, 0.8); plate('SALAAMI JODI', 'VIRAT KOHLI · GAUTAM GAMBHIR', INDK, CX, 220, pop(u, 0.2, 0.4), { size: 80 }); }
]));
/* s33 twelve, lbw; India 146; Sri Lanka win by eight wickets */
DRAW_FN.s33 = shot(33, t => segs(33, t, [
  (u, d) => { const gy = tropicSide(t, { ph: 0.4 }), t0 = 0.3, run = 1.1, fl = 0.5, rel = t0 + run, hit = rel + fl, kk = clamp((u - t0) / run), bx = lerp(140, 520, ease('out', kk));
    { const p = MOVES.idle(t, { seed: 9 }); p.yaw = 0.2; if (u > hit + 0.8) { const e = ease('out', clamp((u - hit - 0.8) / 0.3)); p.armR.ab = 2.75 * e; p.armR.el = 0.1; } shadowAt(840, gy + 24, 60); drawChar(UMP, p, 840, gy + 20, 0.95, { t }); stumpSet(700, gy + 30, 0.9, { t }); }
    { const p = u < t0 ? MOVES.idle(t, { seed: 2 }) : bowlPose(t, kk, 1.25); p.yaw = 1.25; drawChar(SLP(0), p, bx, gy + 30, 0.95, { t }); } stumpSet(1460, gy + 30, 0.9, { t }); batter(VKI, t, 1340, gy + 30, 1.0, u > hit - 0.1 ? clamp((u - hit + 0.1) / 0.3) * 0.5 : 0, { dir: -1, expr: u > hit ? 'sad' : 'determined' });
    if (u >= rel && u < hit) ballFly(u, rel, fl, [bx + 44, gy - 350], [1310, gy - 60], { arc: -40, r: 12, col: '#f1efe6' }); else if (u >= hit && u < hit + 0.5) ballFly(u, hit, 0.5, [1310, gy - 60], [1180, gy + 10], { arc: 40, r: 12, col: '#f1efe6' });
    card(pop(u, hit + 1.0, 0.4), CX, 210, 1240, 130, () => text('V KOHLI   lbw  b KULASEKARA   12 (22)', 0, 6, { font: AF(64), fill: CR }), { stroke: RED }); },
  (u, d) => { tropic(t, { ph: 0.8 }); dim(0.45); board('PEHLA ODI · DAMBULLA · 18 AUG 2008', [['BHARAT · ALL OUT', '146'], ['SRI LANKA', '147/2', { hl: true }]], u, 0.1, { y: 190, w: 1040, rowH: 116, vsize: 80, lsize: 38, step: 0.6 }); plate('SRI LANKA 8 WICKET SE JEETA', '', SLY, CX, 650, pop(u, d * 0.5, 0.45), { size: 70 }); }
]));
/* s34 the first fifty, and a newspaper-style card for the series win */
DRAW_FN.s34 = shot(34, t => segs(34, t, [
  (u, d) => { const gy = tropicSide(t, { ph: 0.85, cheer: 1 }); batUp(VKI, t, 520, gy + 30, 1.05); bigNum(String(count(54, u / 0.9)), 1300, 300, pop(u, 0.15, 0.45), { size: 330, label: '66 GEND · PEHLA INTERNATIONAL ARDHSHATAK', lsize: 34 }); chip('CHAUTHA ODI · COLOMBO · 27 AUG 2008', 1300, 600, { bg: INK, font: IF(800, 30), h: 60, a: fade(u, d * 0.4) }); },
  (u, d) => { bgWarm(t); paper(u, 0.1, { x: CX, y: 410, w: 1240, mast: 'KAHANI TIMES', date: 'AUGUST 2008 · COLOMBO', head: ['SRI LANKA MEIN', 'PEHLI ODI SERIES JEET'], sub: 'BHARAT 46 RUN SE JEETA · KOHLI 54', hsize: 104 }); }
]));
/* s35 top scorer at the 2009 Emerging Players Tournament */
DRAW_FN.s35 = shot(35, t => { bgDark(t, { speed: 0.05 }); heading('EMERGING PLAYERS TOURNAMENT', 150, fade(t, 0.05), { size: 84 }); tag('AUSTRALIA · 2009 · SABSE ZYADA RUN', CX, 262, fade(t, 0.3), { size: 30 });
  hbar('VIRAT KOHLI', 405, 430, 260, 340, 1400, (t - 0.6) / 1.0, { h: 100, col: AMB, vsize: 72 }); hbar('AJINKYA RAHANE', 367, 430, 260, 470, 1400, (t - 1.0) / 1.0, { h: 100, col: TAN, vsize: 72 });
  const S = SHOT(35), t1 = SF(35, 0, 0.72); card(pop(t, t1, 0.45), CX, 700, 1300, 150, () => { text('FINAL v SOUTH AFRICA', -610, -22, { font: IF(800, 30), fill: TAN, align: 'left', ls: 4 }); text('KOHLI 104', -610, 34, { font: AF(60), fill: AMB, align: 'left' }); text('BHARAT 17 RUN SE JEETA', 610, 8, { font: AF(58), fill: OKG, align: 'right' }); }, { stroke: G3 }); });

/* ---------- chapter 8: the first hundred ---------- */
/* s36 Eden Gardens; in for Yuvraj; Sri Lanka's 315 */
DRAW_FN.s36 = shot(36, t => segs(36, t, [
  (u, d) => { arenaN(t, { cheer: 1 }); dim(0.25); plate('EDEN GARDENS · KOLKATA', '24 DECEMBER 2009', AMB, CX, 290, pop(u, 0.15, 0.45), { size: 100 }); chip('BHARAT v SRI LANKA · CHAUTHA ODI', CX, 480, { bg: INK, font: AF(54), h: 90, padX: 40, a: fade(u, d * 0.6) }); },
  (u, d) => { arenaN(t); dim(0.5); outCard(pop(u, 0.15, 0.4), 520, 440, 'YUVRAJ SINGH', 'CHOTIL · BAHAR', BAD, 660); C.save(); C.globalAlpha = fade(u, d * 0.35); C.strokeStyle = AMB; C.lineWidth = 14; C.lineCap = 'round'; C.beginPath(); C.moveTo(900, 440); C.lineTo(1020, 440); C.moveTo(984, 404); C.lineTo(1020, 440); C.lineTo(984, 476); C.stroke(); C.restore(); outCard(pop(u, d * 0.45, 0.4), 1400, 440, 'VIRAT KOHLI', 'TEAM MEIN WAPSI', OKG, 660); },
  (u, d) => { arenaN(t); dim(0.5); scoreBig('SRI LANKA', 315, 6, 600, 430, pop(u, 0.15, 0.45), { size: 230, w: 800, sub: '50 OVER' }); board('BALLEBAAZ', [['UPUL THARANGA', '118']], u, d * 0.45, { x: 1420, y: 330, w: 800, rowH: 120, vsize: 84, lsize: 38 }); }
]));
/* s37 316 to win; 23 for 2; Kohli joins Gambhir */
DRAW_FN.s37 = shot(37, t => segs(37, t, [
  (u, d) => { arenaN(t); dim(0.52); bigNum('316', 480, 330, pop(u, 0.1, 0.45), { size: 320, label: 'LAKSHYA', lsize: 50 }); outCard(pop(u, d * 0.32, 0.4), 1380, 210, 'SEHWAG', 'OUT · 10 RUN', BAD, 700); outCard(pop(u, d * 0.5, 0.4), 1380, 380, 'TENDULKAR', 'OUT · 8 RUN', BAD, 700); scoreBig('BHARAT', 23, 2, 1380, 640, pop(u, d * 0.7, 0.4), { size: 130, w: 700, sub: '3.4 OVER' }); },
  (u, d) => { const gy = arenaSide(t); standing(VKI, t, 760, gy + 30, 1.05, { yaw: 0.6, expr: 'determined', seed: 2 }); bat(825, gy - 175, 0.2, 0.85); standing(GAMBHIR, t + 1, 1180, gy + 30, 1.05, { yaw: -0.6, expr: 'determined', seed: 5 }); bat(1115, gy - 170, -0.2, 0.85); plate('VIRAT KOHLI', '', INDK, 620, 250, pop(u, 0.15, 0.4), { size: 60, w0: 420 }); plate('GAUTAM GAMBHIR', '', INDK, 1320, 250, pop(u, d * 0.5, 0.4), { size: 60, w0: 420 }); }
]));
/* s38 224 together; 107; the first international hundred; the result */
DRAW_FN.s38 = shot(38, t => segs(38, t, [
  (u, d) => { const gy = arenaSide(t, { cheer: 1 }); batter(GAMBHIR, t, 620, gy + 30, 1.0, 0.5 + 0.5 * Math.sin(t * 2.4)); standing(VKI, t, 1300, gy + 30, 1.0, { yaw: -0.6, seed: 2 }); bat(1240, gy - 165, -0.2, 0.8); card(pop(u, 0.15, 0.45), CX, 240, 1100, 260, () => { text('TEESRA WICKET · SAAJHEDARI', 0, -84, { font: IF(800, 30), fill: TAN, ls: 5 }); text(count(224, u / 1.2) + ' RUN', 0, 30, { font: AF(150), fill: AMB }); }, { stroke: AMB }); },
  (u, d) => { const gy = arenaSide(t, { cheer: 1 }), cyc = 1.7, v = u % cyc, sw = v < 0.3 ? v / 0.3 : v < 0.9 ? 1 : Math.max(0, 1 - (v - 0.9) / 0.4); stumpSet(420, gy + 30, 0.9, { t }); batter(VKI, t, 540, gy + 30, 1.05, sw, { expr: 'determined' }); if (v > 0.2 && v < 1.2) ballFly(v, 0.2, 1.0, [640, gy - 190], [1750, 140], { arc: 120, r: 13, col: '#f1efe6' });
    bigNum(String(count(107, u / 1.2)), 1330, 290, pop(u, 0.15, 0.45), { size: 320, label: '114 GEND MEIN', lsize: 46 }); chip('11 CHAUKE', 1150, 590, { bg: AMB, fg: NAVY, font: AF(50), h: 82, padX: 32, a: fade(u, d * 0.55) }); chip('1 CHHAKKA', 1510, 590, { bg: AMB, fg: NAVY, font: AF(50), h: 82, padX: 32, a: fade(u, d * 0.75) }); },
  (u, d) => { arenaN(t, { cheer: 1, pitch: false }); dim(0.22); FX.confetti(u, { t0: 0.1, n: 150 }); FX.glow(960, 560, 520, '255,183,3', 0.25); batUp(VKI, t, 960, GYC, 1.08); text('PEHLA INTERNATIONAL SHATAK', CX, 140, { font: AF(110), fill: AMB, shadow: SH, a: fade(u, 0.15) }); bigNum('107', 420, 470, pop(u, 0.3, 0.4), { size: 260, col: CR }); chip('24 DEC 2009', 1500, 470, { bg: INK, font: AF(56), h: 90, padX: 36, a: fade(u, 0.6) }); },
  (u, d) => { arenaN(t, { cheer: 1 }); dim(0.52); board('24 DEC 2009 · EDEN GARDENS', [['GAUTAM GAMBHIR · 137 GEND', '150*'], ['VIRAT KOHLI · 114 GEND', '107'], ['BHARAT · 48.1 OVER', '317/3', { hl: true }], ['SERIES', '3-1', { col: OKG }]], u, 0.1, { y: 130, w: 1100, rowH: 96, vsize: 66, lsize: 34, step: 0.45 }); plate('7 WICKET SE JEET', '11 GEND BAAQI', OKG, CX, 720, pop(u, d * 0.55, 0.45), { size: 64 }); }
]));
/* s39 Gambhir hands over his award */
DRAW_FN.s39 = shot(39, t => segs(39, t, [
  (u, d) => { const gy = arenaSide(t, { cheer: 1 }); dim(0.15); const e = ease('inOut', clamp((u - d * 0.45) / 1.2)); standing(nocap(VKI), t, 720, gy + 30, 1.0, { yaw: 0.7, expr: 'happy', seed: 2 }); standing(nocap(GAMBHIR), t + 1, 1200, gy + 30, 1.0, { yaw: -0.7, expr: 'happy', seed: 5 }); plaque(lerp(1090, 830, e), gy - 220 - Math.sin(e * Math.PI) * 40, 0.8);
    plate('PLAYER OF THE MATCH', 'GAUTAM GAMBHIR · 150*', AMB, CX, 170, pop(u, 0.15, 0.45), { size: 64 }); chip('AWARD VIRAT KE NAAM', CX, 300, { bg: OKG, fg: NAVY, font: AF(50), h: 82, padX: 34, a: fade(u, d * 0.45 + 1.0) }); },
  (u, d) => { bgNightSoft(t); portrait(nocap(GAMBHIR), 400, 430, 240, t, { talk: true, expr: 'happy', yaw: 0.3, ring: INDK, bg: '#17356b' }); tag('GAUTAM GAMBHIR · BAAD MEIN', 400, 720, 1, { size: 28 }); quoteCard('Apna pehla international shatak aap hamesha yaad rakhte hain. Main use uske liye khaas banana chahta tha.', 'GAUTAM GAMBHIR', 1260, 430, 960, pop(u, 0.2, 0.45), { size: 46 }); }
]));
/* s40 three years and five days; the father; Virat's words */
DRAW_FN.s40 = shot(40, t => segs(40, t, [
  (u, d) => { C.save(); C.beginPath(); C.rect(0, 0, 956, H); C.clip(); kotla(t, { ph: 0.1, fill: 0.02 }); C.restore(); C.save(); C.beginPath(); C.rect(964, 0, 956, H); C.clip(); arenaN(t, { cheer: 1 }); C.restore(); C.fillStyle = CR; C.fillRect(956, 0, 8, H); dim(0.3);
    plate('KOTLA KI SUBAH', '19 DECEMBER 2006', AMB, 480, 250, pop(u, 0.15, 0.4), { size: 70, w0: 560 }); plate('EDEN KI RAAT', '24 DECEMBER 2009', AMB, 1440, 250, pop(u, d * 0.3, 0.4), { size: 70, w0: 560 }); card(pop(u, d * 0.55, 0.45), CX, 560, 820, 220, () => { text('3 SAAL · 5 DIN', 0, 6, { font: AF(140), fill: AMB }); }, { stroke: AMB }); },
  (u, d) => { C.fillStyle = '#0a0f1c'; C.fillRect(0, 0, W, H); fatherWalk(t, 1); vignette(0.5); tag('1998 · PITA KE SAATH ACADEMY', CX, 150, fade(u, 0.3), { size: 32 }); },
  (u, d) => { bgNightSoft(t); portrait(nocap(VKI), 400, 430, 240, t, { expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#17356b' }); tag('VIRAT KOHLI · BAAD MEIN', 400, 720, 1, { size: 28 }); quoteCard('Unke jaane se mujhe ehsaas hua ki mujhe apni zindagi mein kuchh bankar dikhana hai', 'VIRAT KOHLI', 1260, 430, 960, pop(u, 0.2, 0.45), { size: 50 }); }
]));
/* s41 where the story starts, where he stands now, and 2027 */
DRAW_FN.s41 = shot(41, t => segs(41, t, [
  (u, d) => { kotla(t, { ph: 0.5 }); dim(0.55); text('90', CX, 330, { font: AF(420), fill: CR, shadow: SH, a: fade(u, 0.15, 0.6) }); tag('KOTLA · 19 DECEMBER 2006', CX, 580, fade(u, 0.5), { size: 34 }); text('KAHANI WAHIN SE SHURU HOTI HAI', CX, 700, { font: AF(84), fill: AMB, shadow: SH, a: fade(u, d * 0.5, 0.5) }); },
  (u, d) => { bgNightSoft(t); FX.glow(430, 430, 460, '255,183,3', 0.25); portrait(VK27, 430, 430, 260, t, { expr: 'happy', yaw: 0.3, ring: AMB, bg: '#17356b' }); tag('VIRAT KOHLI · AAJ', 430, 740, 1, { size: 30 }); text('ODI CRICKET MEIN', 1270, 290, { font: AF(100), fill: CR, shadow: SH, a: fade(u, 0.15) }); text('SABSE ZYADA SHATAK', 1270, 450, { font: AF(128), fill: AMB, shadow: SH, a: fade(u, 0.45) }); FX.stars(t, { x: 1270, y: 620, rad: 220, n: 5 }); },
  (u, d) => { bgStripes(t * 25); dim(0.3); FX.glow(480, 460, 520, '255,210,140', 0.22); withT(() => trophy(0, 0, 2.3), { x: 480, y: 560, s: pop(u, 0.1, 0.5) }); text('WORLD CUP 2027', 1260, 230, { font: AF(140), fill: CR, shadow: SH, a: fade(u, 0.2) }); ['SOUTH AFRICA', 'ZIMBABWE', 'NAMIBIA'].forEach((n, j) => chip(n, 1260, 380 + j * 96, { bg: INK, font: AF(50), h: 80, padX: 40, a: fade(u, d * 0.3 + j * 0.35) })); text('KOHLI: LAST DANCE', 1260, 720, { font: AF(96), fill: AMB, shadow: SH, a: fade(u, d * 0.7) }); }
]));
/* s42 end card */
DRAW_FN.s42 = shot(42, t => endCardK(t, 42, { q: 'Virat ke career ka sabse bada mod kaun sa tha?', next: ['RIVALRY FILES · EP 1', 'SHARJAH 1986: AAKHRI GEND, 4 RUN CHAHIYE…', '…AUR JAVED MIANDAD KA CHHAKKA'] }), { tag: false, logoA: 0, vig: 0.3 });

/* thumbnail (drawn at 1920x1080, saved at 1280x720): the lit window, the boy with his bat, the hook */
function drawThumb() { const t = 1.3; lane(t, { ph: 0, lit: 1 }); dim(0.35); FX.glow(1420, 560, 760, '255,190,110', 0.28); C.fillStyle = grad(0, 0, 1100, 0, [[0, 'rgba(4,10,24,0.92)'], [1, 'rgba(4,10,24,0)']]); C.fillRect(0, 0, 1200, H);
  bat(1730, 820, Math.PI - 0.3, 2.3); { const p = MOVES.idle(t, { seed: 3 }); p.yaw = -0.3; p.face.expr = 'determined'; drawChar(VK, p, 1500, 1560, 2.9, { t }); }
  chip('KOHLI: LAST DANCE · EP 1', 70, 110, { bg: RED, font: AF(64), h: 104, padX: 40, align: 'left' });
  text('WOH RAAT', 70, 330, { font: AF(290), fill: CR, align: 'left', shadow: ['rgba(0,0,0,0.7)', 18, 0, 8] }); text('19 DEC 2006', 70, 590, { font: AF(210), fill: AMB, align: 'left', shadow: ['rgba(0,0,0,0.7)', 18, 0, 8] });
  withT(() => { rr(0, -70, 1060, 140, 16); fillPath(CR, NAVY, 8); text('18 SAAL KA LADKA BADA HO GAYA', 530, 6, { font: AF(82), fill: G }); }, { x: 70, y: 800, r: -0.015 });
  circle(190, 960, 96); fillPath('rgba(5,24,17,0.7)'); logo(190, 960, 88); text('CRICKET KAHANI', 310, 962, { font: AF(64), fill: CR, align: 'left', shadow: SH }); vignette(0.35); }
