/* scenes_2.js — chapter 3 "Raat ke teen baje" (s11–s13), chapter 4 "Main khelna chahta hoon" (s14–s15),
   chapter 5 "Lamba khelna hai" (s16–s22). The night scenes are kept still: one lit window, no effects. */
const GYC = 840;
function crouchL(spec, t, x, gy, sc, caught) { const p = MOVES.idle(t, { seed: 6 }); p.yaw = -1.0; p.legL.kn = p.legR.kn = 0.8; p.legL.sw = p.legR.sw = 0.55; p.lean = 0.28; p.armL.sw = p.armR.sw = caught ? 1.3 : 0.75; p.armL.el = p.armR.el = caught ? 0.3 : 0.9; shadowAt(x, gy + 4, 60 * sc); drawChar(spec, p, x, gy, sc, { t }); }
/* two people on the phone, a split screen: left = Virat, right = his coach in Sydney */
function phoneSplit(t, { vk = VKH, night = true, cry = true } = {}) {
  C.save(); C.beginPath(); C.rect(0, 0, 956, H); C.clip(); if (night) { C.fillStyle = grad(0, 0, 0, H, [[0, '#0a1020'], [1, '#141c30']]); C.fillRect(0, 0, 960, H); rr(120, 170, 250, 300, 6); fillPath('#0c1428', '#232c44', 8); for (let i = 0; i < 12; i++) { C.fillStyle = 'rgba(255,255,255,0.5)'; C.fillRect(140 + hash(i * 3) * 210, 190 + hash(i * 5) * 250, 3, 3); } FX.glow(700, 560, 420, '255,200,130', 0.12); }
  else { C.fillStyle = '#c9c4b4'; C.fillRect(0, 0, 960, H); for (let i = 0; i < 3; i++) { rr(60 + i * 190, 190, 160, 420, 6); fillPath('#8a8f86', '#5c6058', 5); } }
  C.fillStyle = night ? '#0c111d' : '#6f5a44'; C.fillRect(0, GYC - 10, 960, H); onPhone(vk, t, 560, GYC, 1.12, { yaw: 0.5, expr: cry ? 'cry' : 'sad' }); if (cry) { tear(586, 420, t, 0); tear(614, 424, t, 0.5); } C.restore();
  C.save(); C.beginPath(); C.rect(964, 0, 956, H); C.clip(); C.fillStyle = '#e6d9bd'; C.fillRect(960, 0, 960, H); rr(1500, 170, 300, 300, 6); fillPath('#f4ecd8', '#8a7a55', 8); C.fillStyle = grad(0, 180, 0, 460, [[0, '#8fc4e2'], [1, '#f6e3b8']]); C.fillRect(1512, 182, 276, 276); C.fillStyle = '#8a7a55'; C.fillRect(1646, 182, 8, 276); FX.glow(1650, 320, 400, '255,240,200', 0.25);
  C.fillStyle = '#8a6a48'; C.fillRect(960, GYC - 10, 960, H); onPhone(nocap(COACH), t + 2, 1330, GYC, 1.12, { yaw: -0.5, expr: 'sad' }); C.restore(); C.fillStyle = CR; C.fillRect(956, 0, 8, H); }

/* ---------- chapter 3: three in the morning ---------- */
/* s11 home for the night; about 3 am; his own words */
DRAW_FN.s11 = shot(11, t => segs(11, t, [
  (u, d) => { lane(t, { ph: 0.1, lit: 1 }); const x = 1500 - u * 95; silhouette(() => { walker(VK, t, x, 850, 1.0, { dir: -1, speed: 0.8 }); kitbag(x + 46, 680, 0.62, '#000'); }, '#070b14', 0.95); card(pop(u, 0.2, 0.45), 520, 230, 640, 200, () => { text('VIRAT KOHLI', 0, -46, { font: IF(800, 34), fill: TAN, ls: 6 }); text('40 NOT OUT', 0, 34, { font: AF(96), fill: AMB }); }, { stroke: G3 }); tag('KAL SUBAH PHIR BALLEBAAZI', 520, 380, fade(u, d * 0.5), { size: 30 }); },
  (u, d) => { lane(t, { ph: 0, lit: 1 }); dim(0.3); tag('19 DECEMBER 2006', CX, 170, fade(u, 0.3, 0.6), { size: 40 }); text('RAAT · QAREEB 3 BAJE', CX, 290, { font: AF(110), fill: CR, shadow: SH, a: fade(u, 0.6, 0.8) }); },
  (u, d) => { lane(t, { ph: 0, lit: 1 }); dim(0.45); const g = fade(u, d * 0.55, 1.2); if (g > 0) { const pu = 0.5 + 0.5 * Math.sin(t * 5); FX.glow(1930, 720, 520, '255,70,70', 0.16 * g * pu); FX.glow(1930, 720, 520, '90,130,255', 0.16 * g * (1 - pu)); } quoteCard('Humein madad nahi mil paayi. Jab tak ambulance aayi, sab khatm ho chuka tha.', 'VIRAT KOHLI · BAAD MEIN', CX, 330, 1300, fade(u, 0.2, 0.5), { size: 52 }); }
]), { vig: 0.42 });
/* s12 the light goes out; a memory of 1998 */
DRAW_FN.s12 = shot(12, t => segs(12, t, [
  (u, d) => { lane(t, { ph: 0, lit: 1 - fade(u, 0.3, d * 0.7) }); dim(0.42); text('PREM KOHLI', CX, 280, { font: AF(150), fill: CR, shadow: SH, a: fade(u, 0.4, 0.9) }); text('19 DECEMBER 2006', CX, 410, { font: IF(700, 44), fill: TAN, ls: 6, a: fade(u, 0.9, 0.9) }); },
  (u, d) => { C.fillStyle = '#0a0f1c'; C.fillRect(0, 0, W, H); fatherWalk(t, fade(u, 0.1, 0.8)); vignette(0.5); tag('1998 · ACADEMY KA PEHLA DIN', CX, 150, fade(u, 0.8), { size: 32 }); }
]), { vig: 0.42 });
/* s13 the call to Sydney */
DRAW_FN.s13 = shot(13, t => segs(13, t, [
  (u, d) => { phoneSplit(t); tag('DILLI · RAAT', 480, 120, fade(u, 0.15), { size: 32 }); tag('SYDNEY · AUSTRALIA', 1440, 120, fade(u, d * 0.5), { size: 32 }); plate('COACH RAJKUMAR SHARMA', '', AMB, 1440, 250, pop(u, d * 0.5 + 0.2, 0.4), { size: 46, w0: 300 }); },
  (u, d) => { phoneSplit(t); tag('DILLI · RAAT', 480, 120, 1, { size: 32 }); quoteCard('Woh ro raha tha, bas ro raha tha', 'COACH RAJKUMAR', 1380, 215, 800, pop(u, 0.15, 0.45), { size: 44 }); },
  (u, d) => { phoneSplit(t, { cry: false }); tag('DILLI · RAAT', 480, 120, 1, { size: 32 }); tag('SYDNEY · AUSTRALIA', 1440, 120, 1, { size: 32 }); bubbleAt('Tum kya karna chahte ho?', 1420, 300, pop(u, 0.15, 0.4), { tailX: -60, tailY: 110, maxW: 600 }); bubbleAt('Main ballebaazi karna chahta hoon', 420, 290, pop(u, d * 0.5, 0.4), { tailX: 110, tailY: 120, maxW: 620 }); },
  (u, d) => { phoneSplit(t, { cry: false }); dim(0.3); quoteCard('Yahi waqt hai apna kirdaar dikhane ka', 'COACH RAJKUMAR SHARMA', CX, 205, 1340, pop(u, d * 0.3, 0.45), { size: 56 }); }
]));

/* ---------- chapter 4: "I want to play" ---------- */
/* s14 the morning; the silent room (as Punit Bisht remembers it) */
DRAW_FN.s14 = shot(14, t => segs(14, t, [
  (u, d) => { kotla(t, { ph: 0.1, fill: 0.02 }); const x = 420 + u * 100; walker(VK, t, x, GYC, 1.0, { dir: 1, speed: 0.8, expr: 'sad' }); kitbag(x - 50, GYC - 170, 0.6); card(pop(u, 0.15, 0.45), CX, 240, 900, 220, () => { text('19 DECEMBER', 0, -34, { font: AF(110), fill: CR }); text('SUBAH · FEROZ SHAH KOTLA', 0, 62, { font: IF(800, 32), fill: AMB, ls: 6 }); }, { stroke: G3 }); },
  (u, d) => { dressing(t, { dimA: 0.18 }); [[300, 0], [480, 1], [660, 2]].forEach(([x, j]) => standing(DEL(j), t + j, x, GYC, 1.0, { yaw: 0.7, expr: 'sad', seed: j + 2, head: 0.1 })); seated(VK, t, 1600, 804, 1.05, { yaw: -0.5, expr: 'sad', head: 0.42 }); tag('PUNIT BISHT KI YAAD: KAMRE MEIN SANNATA', CX, 110, fade(u, 0.25), { size: 32 }); }
]));
/* s15 the captain (on the corridor bench, as the book has it) and the team coach */
DRAW_FN.s15 = shot(15, t => segs(15, t, [
  (u, d) => { corridor(t); standing(MANHAS, t, 620, GYC, 1.05, { yaw: 0.7, expr: 'sad', seed: 3 }); seated(VK, t, 1180, 804, 1.05, { yaw: -0.6, expr: 'sad', head: 0.3 }); tag('KAPTAAN MITHUN MANHAS', 300, 520, 1, { size: 28 }); bubbleAt('Kya hua, beta?', 560, 200, pop(u, 0.2, 0.4), { tailX: 40, tailY: 110, maxW: 500 }); bubbleAt('Mere pita nahi rahe.', 1350, 330, pop(u, d * 0.55, 0.4), { tailX: -110, tailY: 110, maxW: 560 }); },
  (u, d) => { corridor(t); standing(MANHAS, t, 620, GYC, 1.05, { yaw: 0.7, expr: 'sad', seed: 3 }); seated(VK, t, 1180, 804, 1.05, { yaw: -0.6, expr: 'determined', head: 0.05 }); tag('KAPTAAN MITHUN MANHAS', 300, 520, 1, { size: 28 }); bubbleAt('Ghar jao.', 600, 210, pop(u, 0.15, 0.4), { tailX: 20, tailY: 100, maxW: 400 }); bubble(['MAIN KHELNA', 'CHAHTA HOON'], 1360, 290, pop(u, d * 0.45, 0.4), { size: 76, tailX: -150, tailY: 150, bg: AMB, fg: NAVY }); },
  (u, d) => { bgNightSoft(t); portrait(CHAUHAN, 400, 430, 240, t, { expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#2a3a4a' }); tag('CHETAN CHAUHAN · DILLI KE COACH', 400, 720, fade(u, 0.15), { size: 28 }); quoteCard('Maine ghar lautne ka vikalp diya, par woh ada raha', 'CHETAN CHAUHAN', 1260, 430, 960, pop(u, 0.2, 0.45), { size: 54 }); }
]));

/* ---------- chapter 5: "we have to bat long" ---------- */
/* s16 back to the middle; what Bisht remembers */
DRAW_FN.s16 = shot(16, t => segs(16, t, [
  (u, d) => { const gy = kotlaSide(t, { ph: 0.5 }); const x = 300 + u * 120; walker(VKC, t, x, gy + 30, 1.0, { dir: 1, speed: 0.85, expr: 'determined' }); bat(x + 40, gy - 150, 0.3, 0.8); walker(BISHTC, t + 0.4, x + 260, gy + 30, 1.0, { dir: 1, speed: 0.85 }); bat(x + 300, gy - 140, 0.3, 0.8); plate('TEESRA DIN', 'DILLI 103/5 SE AAGE', AMB, CX, 240, pop(u, 0.2, 0.4), { size: 80 }); },
  (u, d) => { kotlaSide(t, { ph: 0.6 }); dim(0.5); portrait(BISHT, 400, 420, 230, t, { talk: true, expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#2a3a4a' }); tag('PUNIT BISHT · 2022 MEIN', 400, 700, fade(u, 0.15), { size: 28 }); quoteCard('Hamari baat bahut kam hoti thi', 'PUNIT BISHT', 1250, 400, 900, pop(u, 0.2, 0.45), { size: 58 }); },
  (u, d) => { const gy = kotlaSide(t, { ph: 0.7 }); standing(VKC, t, 820, gy + 30, 1.02, { yaw: 0.9, expr: 'determined', seed: 2 }); bat(880, gy - 170, 0.2, 0.8); standing(BISHTC, t + 1, 1110, gy + 30, 1.02, { yaw: -0.9, seed: 4 }); bat(1050, gy - 160, -0.2, 0.8); bubble(['LAMBA KHELNA HAI,', 'OUT NAHI HONA HAI'], 700, 220, pop(u, 0.2, 0.4), { size: 70, tailX: 90, tailY: 160, bg: CR, fg: G }); }
]));
/* s17 pitch map: sixteen fours, the long hours, the stand */
DRAW_FN.s17 = shot(17, t => { const S = SHOT(17), [k, u, d] = SEGI(17, t); bgDark(t, { speed: 0.04 }); const [X, Y] = topGround(560, 470, 480, 370, { pl: 250, pw: 60 });
  for (let i = 0; i < 16; i++) { const t0 = 0.5 + i * (S.dur - 3.2) / 16, a = hash(i * 5.3 + 1) * TAU, p1 = [560 + Math.cos(a) * 472, 470 + Math.sin(a) * 362]; if (t > t0 + 0.5) dot(p1[0], p1[1], AMB, { r: 13 }); else ballFly(t, t0, 0.5, [X, Y + 80], p1, { r: 11, e: 'out' }); }
  dot(X, Y + 96, WHT, { r: 13, label: 'VIRAT', below: true }); dot(X, Y - 96, WHT, { r: 13, label: 'BISHT' });
  if (k === 0) { text('GEND DAR GEND', 1440, 330, { font: AF(110), fill: CR, shadow: SH, a: fade(u, 0.2) }); text('OVER DAR OVER', 1440, 480, { font: AF(110), fill: AMB, shadow: SH, a: fade(u, d * 0.5) }); }
  if (k >= 1) { const uu = k === 1 ? u : 99, st = k === 1 ? d / 3.3 : 0; [['MINUTE', 281], ['GEND', 238], ['CHAUKE', 16]].forEach(([l, v], j) => card(pop(uu, 0.1 + j * st, 0.4), 1440, 200 + j * 170, 760, 150, () => { text(String(count(v, (uu - 0.1 - j * st) / 0.7)), -330, 6, { font: AF(110), fill: AMB, align: 'left' }); text(l, 330, 6, { font: AF(64), fill: CR, align: 'right' }); }, { stroke: G3 })); }
  if (k === 2) card(pop(u, 0.15, 0.45), 1440, 720, 760, 170, () => { text('CHHATHA WICKET · SAAJHEDARI', 0, -44, { font: IF(800, 28), fill: TAN, ls: 3 }); text(count(152, u / 0.9) + ' RUN', 0, 30, { font: AF(96), fill: OKG }); }, { stroke: OKG }); });
/* s18 ninety; the appeal; Bisht's view of it */
DRAW_FN.s18 = shot(18, t => segs(18, t, [
  (u, d) => { kotla(t); dim(0.5); bigNum(String(count(90, u / 0.8)), 520, 360, pop(u, 0.1, 0.4), { size: 360, label: 'VIRAT KOHLI', lsize: 44 }); rr(900, 330, 800, 54, 27); fillPath('rgba(5,24,17,0.85)', '#2a3a33', 4); rr(900, 330, Math.max(54, 800 * 0.9 * ease('out', clamp(u / 0.9))), 54, 27); fillPath(AMB); text('100', 1700, 280, { font: AF(64), fill: 'rgba(244,236,216,0.6)', align: 'right' }); text('SHATAK SE 10 RUN DOOR', 1300, 450, { font: IF(800, 36), fill: CR, ls: 3, a: fade(u, d * 0.6) }); chip('DILLI 211/5', 1300, 560, { bg: INK, font: AF(56), h: 90, padX: 40, a: fade(u, 0.15) }); },
  (u, d) => { const gy = kotlaSide(t), t0 = 0.3, run = 1.1, fl = 0.5, rel = t0 + run, hit = rel + fl; const kk = clamp((u - t0) / run), bx = lerp(140, 520, ease('out', kk));
    { const p = MOVES.idle(t, { seed: 9 }); p.yaw = 0.2; if (u > hit + 0.9) { const e = ease('out', clamp((u - hit - 0.9) / 0.3)); p.armR.ab = 2.75 * e; p.armR.el = 0.1; } shadowAt(840, gy + 24, 60); drawChar(UMP, p, 840, gy + 20, 0.95, { t }); stumpSet(700, gy + 30, 0.9, { t }); }
    { const p = u < t0 ? MOVES.idle(t, { seed: 2 }) : bowlPose(t, kk, 1.25); p.yaw = 1.25; drawChar(KAR(0), p, bx, gy + 30, 0.95, { t }); }
    stumpSet(1440, gy + 30, 0.9, { t }); batter(VKC, t, 1340, gy + 30, 1.0, u > hit - 0.12 ? clamp((u - hit + 0.12) / 0.25) : 0, { dir: -1, expr: 'determined' }); crouchL(KAR(1), t, 1640, gy + 30, 0.95, u > hit + 0.25);
    if (u >= rel && u < hit) ballFly(u, rel, fl, [bx + 44, gy - 350], [1300, gy - 150], { arc: -40, r: 12 }); else if (u >= hit && u < hit + 0.25) ballFly(u, hit, 0.25, [1300, gy - 150], [1600, gy - 170], { r: 12 });
    card(pop(u, hit + 1.1, 0.4), CX, 220, 1100, 130, () => text('V KOHLI   c NAIDU  b AKHIL   90', 0, 6, { font: AF(70), fill: CR }), { stroke: RED }); },
  (u, d) => { kotlaSide(t); dim(0.55); portrait(BISHT, 400, 420, 230, t, { talk: true, expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#2a3a4a' }); tag('PUNIT BISHT · BARSON BAAD', 400, 700, fade(u, 0.15), { size: 28 }); quoteCard('Mere khayal se faisla vivaadit tha, aur uska shatak reh gaya', 'PUNIT BISHT', 1250, 410, 960, pop(u, 0.2, 0.45), { size: 52 }); }
]));
/* s19 the second call: tears for a hundred that got away (the coach's account) */
DRAW_FN.s19 = shot(19, t => segs(19, t, [
  (u, d) => { phoneSplit(t, { vk: VK, night: false }); tag('KOTLA · LUNCH', 480, 120, fade(u, 0.15), { size: 32 }); tag('SYDNEY', 1440, 120, fade(u, 0.15), { size: 32 }); },
  (u, d) => { phoneSplit(t, { vk: VK, night: false }); tag('SYDNEY', 1440, 120, 1, { size: 32 }); bubble(['Mujhe GALAT OUT diya gaya hai,', 'mera sau reh gaya'], 470, 240, pop(u, d * 0.35, 0.4), { size: 46, font: IF(800, 46), tailX: 100, tailY: 120 }); },
  (u, d) => { bgDark(t, { speed: 0.03 }); tag('COACH KE MUTABIQ', CX, 150, fade(u, 0.2), { size: 32 }); text('90', 700, 440, { font: AF(420), fill: CR, shadow: SH, a: fade(u, 0.2, 0.6) }); C.save(); C.globalAlpha = 0.9 * fade(u, d * 0.4, 0.6); C.setLineDash([18, 14]); C.strokeStyle = 'rgba(244,236,216,0.45)'; C.lineWidth = 6; C.font = AF(420); C.textAlign = 'center'; C.textBaseline = 'middle'; C.strokeText('100', 1320, 440); C.setLineDash([]); C.restore(); text('EK ADHOORA SHATAK', CX, 740, { font: IF(800, 46), fill: TAN, ls: 8, a: fade(u, d * 0.55, 0.5) }); }
]));
/* s20 he leaves for the last rites; the visitors come to the room at tea */
DRAW_FN.s20 = shot(20, t => segs(20, t, [
  (u, d) => { kotla(t, { ph: 0.85 }); dim(0.12); const x = 1300 - u * 85; walker(VK, t, x, GYC, 1.0, { dir: -1, speed: 0.75, expr: 'sad' }); kitbag(x + 50, GYC - 170, 0.6); card(fade(u, 0.3, 0.5), 1500, 200, 640, 150, () => { text('DILLI 211/6', 0, -18, { font: AF(70), fill: AMB }); text('KHEL JAARI HAI', 0, 44, { font: IF(800, 26), fill: TAN, ls: 5 }); }, { stroke: G3 }); },
  (u, d) => { dressing(t, { dimA: 0.15 }); [[260, 0], [430, 1], [600, 2], [770, 3]].forEach(([x, j]) => standing(KAR(j), t + j, x, GYC, 0.98, { yaw: 0.7, expr: 'sad', seed: j + 2, head: 0.18 })); standing(MANHAS, t, 1240, GYC, 1.0, { yaw: -0.7, expr: 'sad', seed: 3, head: 0.12 }); standing(DEL(0), t + 2, 1420, GYC, 0.98, { yaw: -0.7, expr: 'sad', seed: 6, head: 0.12 }); standing(CHAUHAN, t + 3, 1600, GYC, 1.0, { yaw: -0.7, expr: 'sad', seed: 8, head: 0.12 });
    tag('CHAI KE WAQT', CX, 100, fade(u, 0.2), { size: 34, bg: RED, fg: '#fff' }); tag('KARNATAKA KE KHILADI · SAMVEDNA', 520, 180, fade(u, 0.5), { size: 28 }); tag('DILLI KA DRESSING ROOM', 1420, 180, fade(u, 0.5), { size: 28 }); }
]));
/* s21 Bisht's hundred; the follow-on saved; a draw */
DRAW_FN.s21 = shot(21, t => segs(21, t, [
  (u, d) => { kotla(t); dim(0.5); board('DILLI KI PEHLI PARI', [['PUNIT BISHT · 283 GEND', '156', { hl: true }], ['VIRAT KOHLI · 238 GEND', '90'], ['DILLI', '308'], ['KARNATAKA KI BADHAT', '138', { col: CR }]], u, 0.1, { y: 170, w: 1100, rowH: 104, vsize: 70, lsize: 36, step: 0.5 }); chip('PEHLA SHATAK', 1640, 315, { bg: OKG, fg: NAVY, font: IF(800, 28), h: 54, a: fade(u, 1.0) }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); heading('FOLLOW-ON TAL GAYA', 210, fade(u, 0.5), { size: 110, line: OKG }); inningsBar(260, 470, 1400, 446, lerp(103, 308, ease('inOut', clamp(u / 1.4))), [[297, 'FOLLOW-ON KI HAD: 297', 0.2, BAD], [446, '446', 0.2]], u, { label: 'DILLI KI PEHLI PARI', h: 50, col: OKG }); plate('DILLI 308', '', OKG, 620, 730, pop(u, 1.3, 0.4), { size: 80, w0: 420 }); plate('MATCH DRAW', '', AMB, 1300, 730, pop(u, d * 0.6, 0.4), { size: 80, w0: 420 }); }
]));
/* s22 what changed, in his words and his coach's */
DRAW_FN.s22 = shot(22, t => segs(22, t, [
  (u, d) => { bgNightSoft(t); portrait(VK, 400, 430, 240, t, { expr: 'determined', yaw: 0.3, ring: AMB, bg: '#1b2a4a' }); tag('VIRAT KOHLI · BAAD MEIN', 400, 720, 1, { size: 28 }); quoteCard('Uske baad mera dhyaan aur bhi ek jagah tik gaya', 'VIRAT KOHLI', 1260, 430, 960, pop(u, 0.2, 0.45), { size: 54 }); },
  (u, d) => { bgNightSoft(t); portrait(VK, 400, 430, 240, t, { expr: 'determined', yaw: 0.3, ring: AMB, bg: '#1b2a4a' }); tag('VIRAT KOHLI · BAAD MEIN', 400, 720, 1, { size: 28 }); quoteCard('Saari taaqat ek hi kaam mein laga di: apna sapna poora karna, aur apne pita ka sapna bhi', 'VIRAT KOHLI', 1260, 430, 960, pop(u, 0.15, 0.45), { size: 48 }); },
  (u, d) => { bgNightSoft(t); portrait(nocap(COACH), 400, 430, 240, t, { talk: true, expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#2a3a4a' }); tag('COACH RAJKUMAR SHARMA', 400, 720, 1, { size: 28 }); quoteCard('Pita ke jaane ki wajah se Virat bahut jaldi bada ho gaya', 'COACH RAJKUMAR SHARMA', 1260, 430, 960, pop(u, 0.2, 0.45), { size: 52 }); }
]));
