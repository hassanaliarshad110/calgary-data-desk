/* scenes_1.js — cold open (s00–s02), chapter 1 "Nau saal ka ladka" (s03–s08) and chapter 2 "Kotla, December 2006" (s09–s10). */
/* which caption segment is on screen: returns [k, seconds into it, its length] */
function SEGI(i, t, lead = 0.12) { const S = SHOT(i); let k = 0; for (let j = 1; j < S.seg.length; j++) if (t >= S.seg[j][0] - lead) k = j; const a = k ? S.seg[k][0] - lead : 0, b = k + 1 < S.seg.length ? S.seg[k + 1][0] - lead : S.dur; return [k, t - a, b - a]; }
/* draw the picture of the current segment; a short dip softens each change of picture */
function segs(i, t, fns) { const [k, u, d] = SEGI(i, t); const f = fns[Math.min(k, fns.length - 1)]; f(u, d, k); if (k > 0 && k < fns.length) dim((1 - fade(u, 0, 0.2)) * 0.9, '4,10,8'); }

/* s00 hook: the date and the hour, one lit window, then dawn and a boy on his way to the ground. No stamps, no flashes. */
DRAW_FN.s00 = shot(0, t => segs(0, t, [
  (u, d) => { lane(t, { ph: 0, lit: 1 }); dim(0.3); bigNum('19 DECEMBER 2006', CX, 290, fade(u, 0.1, 0.6), { size: 170, col: CR }); card(pop(u, d * 0.5, 0.45), CX, 560, 520, 190, () => text('03:00', 0, 8, { font: AF(150), fill: AMB }), { stroke: G3 }); tag('RAAT KE QAREEB 3 BAJE', CX, 706, fade(u, d * 0.5 + 0.3), { size: 32 }); },
  (u, d) => { const z = 1.5 + 0.35 * ease('inOut', clamp(u / d)); withT(() => lane(t, { ph: 0, lit: 1 - 0.7 * fade(u, d * 0.5, 1.4), moonA: 0 }), { x: 960 - 965 * z, y: 480 - 512 * z, s: z }); dim(0.18); tag('DILLI', 180, 120, fade(u, 0.2), { size: 34 }); tag('UMR 18 SAAL', 1500, 760, fade(u, d * 0.3), { size: 34, bg: 'rgba(5,24,17,0.8)' }); },
  (u, d) => { const ph = 0.12 + 0.36 * ease('inOut', clamp(u / d)); lane(t, { ph, lit: 0.3 }); const x = 380 + u * 105; silhouette(() => { walker(VK, t, x, 850, 1.0, { dir: 1, speed: 0.85 }); kitbag(x - 46, 680, 0.62, "#000"); bat(x + 36, 590, 0.35, 0.8); }, '#070b14', 0.95); tag('KUCHH GHANTE BAAD', CX, 150, fade(u, 0.3), { size: 34 }); }
]), { tag: false, logoA: 0, vig: 0.4 });

/* s01 the name, his own words, the title, the channel */
DRAW_FN.s01 = shot(1, t => segs(1, t, [
  (u) => { bgNightSoft(t); portrait(VK, 520, 450, 280, t, { expr: 'determined', yaw: 0.3, ring: AMB, bg: '#1b2a4a' }); text('VIRAT', 1260, 360, { font: AF(250), fill: CR, shadow: SH, a: fade(u, 0.15) }); text('KOHLI', 1260, 600, { font: AF(250), fill: AMB, shadow: SH, a: fade(u, 0.45) }); },
  (u) => { bgNightSoft(t); portrait(VK, 400, 430, 230, t, { expr: 'neutral', yaw: 0.3, ring: AMB, bg: '#1b2a4a' }); tag('VIRAT KOHLI · BAAD MEIN', 400, 720, fade(u, 0.2), { size: 30 }); quoteCard('Us din, khel ko lekar mera nazariya badal gaya', 'VIRAT KOHLI', 1250, 430, 960, pop(u, 0.15, 0.45), { size: 54 }); },
  (u, d) => { bgStripes(t * 30); FX.glow(CX, 400, 700, '255,210,140', 0.18); text('KOHLI', CX, 260, { font: AF(230), fill: CR, shadow: SH, a: fade(u, 0.05) }); text('LAST DANCE', CX, 470, { font: AF(190), fill: AMB, shadow: SH, a: fade(u, 0.3) }); chip('EPISODE 1', CX, 620, { bg: RED, font: AF(56), h: 90, padX: 44, a: fade(u, 0.55) }); text('WOH RAAT JAB 18 SAAL KA LADKA BADA HO GAYA', CX, 740, { font: IF(800, 46), fill: CR, ls: 2, a: fade(u, d * 0.45) }); },
  (u) => { bgStripes(t * 30); dim(0.5); FX.glow(CX, 400, 520, '255,210,140', 0.22 * fade(u, 0, 0.4)); const k = ease('back', u / 0.6); withT(() => logo(0, 0, 210), { x: CX, y: 380, s: k, r: (1 - k) * 0.5 }); text('CRICKET KAHANI', CX, 680, { font: AF(120), fill: CR, a: fade(u, 0.3), shadow: SH }); text('Har gend ke peeche ek kahani', CX, 772, { font: IF(700, 40), fill: TAN, a: fade(u, 0.55) }); }
]), { tag: false, logoA: 0 });

/* s02 why the series: his own statement, one chapter a month, and where it starts */
DRAW_FN.s02 = shot(2, t => segs(2, t, [
  (u, d) => { bgNightSoft(t); portrait(VK27, 400, 420, 240, t, { expr: 'neutral', yaw: 0.3, ring: INDK, bg: '#17356b' }); tag('VIRAT KOHLI · SEPTEMBER 2026', 400, 716, fade(u, 0.2), { size: 30 }); withT(() => trophy(0, 0, 0.6), { x: 1700, y: 250, s: pop(u, 0.4, 0.4) }); text('WORLD CUP 2027', 1180, 190, { font: AF(84), fill: AMB, shadow: SH, a: fade(u, 0.3) }); quoteCard('Mere liye, yeh Bharat ki taraf se aakhri World Cup hoga', 'VIRAT KOHLI', 1250, 500, 960, pop(u, d * 0.4, 0.45), { size: 52 }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); heading('HAR MAHINE, SAFAR KA EK PADAAV', 210, fade(u, 0.05), { size: 92 }); const M = ['DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'], x0 = 200, dx = 142; C.strokeStyle = 'rgba(244,236,216,0.3)'; C.lineWidth = 8; C.setLineDash([22, 16]); C.beginPath(); C.moveTo(x0, 560); C.lineTo(x0 + dx * 10, 560); C.stroke(); C.setLineDash([]);
    M.forEach((m, j) => { const k = pop(u, 0.4 + j * (d - 1.4) / 11, 0.3); if (k <= 0) return; withT(() => { circle(0, 0, j ? 26 : 40); fillPath(j ? G3 : AMB, CR, 5); if (!j) text('1', 0, 3, { font: AF(44), fill: NAVY }); }, { x: x0 + j * dx, y: 560, s: k }); text(m, x0 + j * dx, 640, { font: IF(800, 26), fill: j ? TAN : AMB, ls: 2, a: k }); });
    text('2026', x0, 690, { font: IF(800, 24), fill: TAN, a: fade(u, 0.5) }); text('2027', x0 + dx, 690, { font: IF(800, 24), fill: TAN, a: fade(u, 0.9) }); withT(() => trophy(0, 0, 0.5), { x: x0 + dx * 10 + 130, y: 540, s: pop(u, d - 0.9, 0.4) }); chip('EPISODE 1 · AAJ', x0 + 40, 450, { bg: RED, font: IF(800, 28), h: 54, a: fade(u, 0.6) }); },
  (u) => { lane(t, { ph: 1, lit: 0 }); dim(0.22); plate('PASHCHIMI DILLI', 'SAFAR YAHIN SE SHURU HOTA HAI', AMB, CX, 300, pop(u, 0.15, 0.45), { size: 110 }); }
]), { tag: false });

/* ---------- chapter 1: a nine-year-old boy ---------- */
/* s03 the lane where he grew up, and his parents */
DRAW_FN.s03 = shot(3, t => segs(3, t, [
  (u, d) => { lane(t, { ph: 1, lit: 0 }); dim(0.12); standing(VK9, t, 520, 840, 1.15, { yaw: 0.25, expr: 'happy', seed: 3 }); bat(610, 670, 0.25, 0.7); card(pop(u, 0.15, 0.45), 1280, 300, 860, 300, () => { text('JANM', 0, -92, { font: IF(800, 34), fill: TAN, ls: 10 }); text('5 NOVEMBER 1988', 0, 20, { font: AF(120), fill: CR }); }, { stroke: AMB }); plate('UTTAM NAGAR', 'DILLI · BACHPAN', AMB, 1280, 600, pop(u, d * 0.5, 0.4), { size: 84 }); },
  (u, d) => { lane(t, { ph: 1, lit: 0 }); dim(0.3); const k1 = fade(u, 0.1, 0.4), k2 = fade(u, d * 0.5, 0.4); C.save(); C.globalAlpha = k1; standing(PREM, t, 560, 840, 1.08, { yaw: 0.25, seed: 2 }); C.restore(); standing(VK9, t + 1, 960, 840, 1.08, { yaw: 0, expr: 'happy', seed: 3 }); C.save(); C.globalAlpha = k2; standing(SAROJ, t + 2, 1360, 840, 1.08, { yaw: -0.25, expr: 'happy', seed: 5 }); C.restore();
    plate('PREM KOHLI', 'PITA · VAKEEL', AMB, 560, 250, pop(u, 0.2, 0.4), { size: 60, w0: 440 }); plate('SAROJ KOHLI', 'MAA', AMB, 1360, 250, pop(u, d * 0.5 + 0.1, 0.4), { size: 60, w0: 440 }); tag('VIRAT', 960, 490, 1, { size: 28 }); }
]));
/* s04 30 May 1998: the academy opens; the nine-year-old arrives with father and brother; the cycle ride */
DRAW_FN.s04 = shot(4, t => segs(4, t, [
  (u, d) => { nets(t); standing(COACH, t, 1560, 840, 1.05, { yaw: -0.3, expr: 'happy', seed: 4 }); tag('COACH RAJKUMAR SHARMA', 1560, 340, fade(u, d * 0.45), { size: 28 }); card(pop(u, 0.1, 0.45), 760, 230, 900, 250, () => { text('30 MAY 1998', 0, -36, { font: AF(130), fill: CR }); text('PEHLA DIN', 0, 74, { font: IF(800, 34), fill: AMB, ls: 8 }); }, { stroke: AMB }); plate('WEST DELHI CRICKET ACADEMY', '', G3, 760, 440, pop(u, d * 0.45, 0.4), { size: 58 }); },
  (u, d) => { nets(t); standing(COACH, t, 1560, 840, 1.05, { yaw: -0.5, expr: 'happy', seed: 4 }); const x = Math.min(900, -160 + u * 240), mv = x < 900; const W_ = (sp, xx, sc, o) => mv ? walker(sp, t, xx, 840, sc, Object.assign({ dir: 1 }, o)) : standing(sp, t, xx, 840, sc, Object.assign({ yaw: 0.5 }, o)); W_(PREM, x - 190, 1.05, {}); W_(BRO, x + 20, 1.05, {}); W_(VK9, x + 220, 1.05, { expr: 'happy' }); kitbag(x + 300, 812, 0.6); tag('9 SAAL KA VIRAT', clamp(x + 220, 260, 1300), 490, fade(u, 0.8), { size: 30, bg: RED, fg: '#fff' }); tag('PITA AUR BHAI KE SAATH', 560, 160, fade(u, d * 0.5), { size: 32 }); },
  (u, d) => { lane(t, { ph: 1, lit: 0 }); const k = clamp(u / d), x = lerp(260, 1660, k), gy = 850; PROPS.bicycle(x, gy, 1.15, t * 1.6, '#c0392b'); const p = sitPose(t, 1.3, 2, false); p.face.expr = 'happy'; p.armL.sw = p.armR.sw = 0.95; p.armL.el = p.armR.el = 0.25; drawChar(VK9, p, x - 40, gy - 96, 1.0, { t }); kitbag(x + 62, gy - 196, 0.5);
    card(pop(u, 0.1, 0.4), CX, 180, 1300, 190, () => { C.strokeStyle = 'rgba(244,236,216,0.4)'; C.lineWidth = 8; C.setLineDash([18, 14]); C.beginPath(); C.moveTo(-460, 26); C.lineTo(460, 26); C.stroke(); C.setLineDash([]); circle(-460, 26, 18); fillPath(TAN); circle(460, 26, 18); fillPath(AMB); circle(lerp(-460, 460, k), 26, 13); fillPath(RED, '#fff', 4); text('GHAR', -460, -34, { font: IF(800, 28), fill: TAN, ls: 3 }); text('ACADEMY', 460, -34, { font: IF(800, 28), fill: AMB, ls: 3 }); text('QAREEB 3 MEEL', 0, -36, { font: AF(56), fill: CR }); }, { stroke: G3 }); }
]));
/* s05 the coach remembers: the throw from the deep; wanting to play with the bigger boys */
DRAW_FN.s05 = shot(5, t => segs(5, t, [
  (u, d) => { nets(t); const cyc = 2.4, v = u % cyc; const p = MOVES.idle(t, { seed: 2 }); p.yaw = -1.2; const e = clamp(v / 0.35); p.armR.ab = lerp(2.6, 0.6, e); p.armR.sw = lerp(-0.4, 0.9, e); p.handR = 'fist'; shadowAt(1640, 844, 60); drawChar(VK9W, p, 1640, 840, 1.0, { t }); crouch_(DEL(0), t, 250, 840, 0.95, v > 1.3 && v < 2.2); if (v > 0.3) ballFly(u, Math.floor(u / cyc) * cyc + 0.3, 1.05, [1590, 610], [300, 700], { arc: 380, r: 14, col: '#b3202a' });
    portrait(nocap(COACH), 210, 250, 120, t, { talk: true, expr: 'happy', yaw: 0.3, ring: AMB }); tag('COACH RAJKUMAR YAAD KARTE HAIN', 560, 180, fade(u, 0.2), { size: 28 }); plate('BOUNDARY SE WICKETKEEPER TAK', 'US UMR MEIN AAM BAAT NAHI THI', AMB, 1130, 330, pop(u, d * 0.3, 0.4), { size: 54 }); },
  (u, d) => { nets(t); [[520, 2], [1180, 1], [1460, 0]].forEach(([x, j]) => standing(DEL(j * 2), t + j, x, 840, 1.02, { yaw: x < 900 ? 0.5 : -0.5, seed: j + 2 })); batter(VK9W, t, 880, 840, 1.05, 0.5 + 0.5 * Math.sin(t * 2.2), { expr: 'determined', batO: {} }); tag('VIRAT', 880, 490, 1, { size: 28, bg: RED, fg: '#fff' }); quoteCard('Uski chaahat thi: bade ladkon ke saath khele', 'COACH RAJKUMAR SHARMA', CX, 230, 1160, pop(u, 0.2, 0.45), { size: 50 }); }
]));
function crouch_(spec, t, x, gy, sc, caught) { const p = MOVES.idle(t, { seed: 6 }); p.yaw = 1.0; p.legL.kn = p.legR.kn = 0.8; p.legL.sw = p.legR.sw = 0.55; p.lean = 0.28; p.armL.sw = p.armR.sw = caught ? 1.3 : 0.75; p.armL.el = p.armR.el = caught ? 0.3 : 0.9; shadowAt(x, gy + 4, 60 * sc); drawChar(spec, p, x, gy, sc, { t }); }
/* s06 selection, "a little extra", and the father's answer (told as Virat told it; the other person is never shown) */
DRAW_FN.s06 = shot(6, t => segs(6, t, [
  (u, d) => { bgDark(t, { speed: 0.05 }); card(pop(u, 0.1, 0.45), CX, 470, 900, 620, () => { rr(-420, -280, 840, 90, 14); fillPath(G3); text('DILLI JUNIOR TEAM · CHAYAN', 0, -234, { font: IF(800, 36), fill: CR, ls: 4 }); for (let j = 0; j < 6; j++) { const a = fade(u, 0.5 + j * 0.22, 0.2); C.save(); C.globalAlpha *= a; text(String(j + 1), -370, -130 + j * 68, { font: AF(44), fill: TAN }); rr(-320, -146 + j * 68, j === 5 ? 420 : 520 - (j % 3) * 70, 30, 8); fillPath(j === 5 ? 'rgba(255,183,3,0.25)' : 'rgba(244,236,216,0.22)'); if (j === 5) text('?', 320, -128 + j * 68, { font: AF(64), fill: AMB }); C.restore(); } }, { stroke: AMB }); },
  (u, d) => { bgNightSoft(t, 0.08); dim(0.25); silhouette(() => standing(SHADOW, t, 520, 840, 1.12, { yaw: 0.6, seed: 7 }), '#1b2438', 0.98); standing(PREM, t, 1380, 840, 1.1, { yaw: -0.5, seed: 2, expr: 'neutral' }); tag('VIRAT KE MUTABIQ', CX, 130, fade(u, 0.15), { size: 30 }); bubbleAt('Qabiliyat hai… par chayan pakka karne ke liye KUCHH AUR dena hoga', 800, 330, pop(u, 0.35, 0.4), { tailX: -190, tailY: 190, maxW: 700 }); tag('PREM KOHLI', 1380, 300, 1, { size: 28 }); },
  (u, d) => { bgNightSoft(t); portrait(PREM, 420, 430, 250, t, { talk: u < d - 0.6, expr: 'determined', yaw: 0.3, ring: AMB, bg: '#2a3a4a' }); tag('PREM KOHLI · PITA', 420, 730, fade(u, 0.15), { size: 30 }); quoteCard('Virat ko chunna hai, to sirf MERIT par chuniye. Main upar se kuchh nahi doonga.', 'VIRAT KE MUTABIQ', 1260, 440, 960, pop(u, 0.2, 0.45), { size: 52 }); }
]));
/* s07 the boy's tears, and what he took from it */
DRAW_FN.s07 = shot(7, t => segs(7, t, [
  (u, d) => { room(t, { wall: '#b9ad94', floor: '#6f5a44', fy: 830, win: [1420, 170, 300, 240] }); dim(0.22); bench(960, 700, 520); const p = seated(VK14, t, 1220, 800, 1.1, { yaw: -0.4, expr: 'sad', head: 0.4 }); tear(1178, 500, t, 0); tear(1210, 504, t, 0.5); quoteCard('Main bahut roya. Main toot gaya tha.', 'VIRAT KOHLI', 540, 330, 860, pop(u, 0.2, 0.45), { size: 56 }); },
  (u, d) => { nets(t, { warm: 1 }); const x = 560 + u * 30; walker(PREM, t * 0.8, x, 840, 1.05, { dir: 1, speed: 0.7 }); walker(VK14, t * 0.8 + 0.4, x + 210, 840, 1.05, { dir: 1, speed: 0.75 }); tint('rgba(120,70,20,0.14)'); quoteCard('Pita ne sahi raasta baaton se nahi, apne kaam se dikhaya', 'VIRAT KOHLI', CX, 250, 1240, pop(u, 0.2, 0.45), { size: 50 }); }
]));
/* s08 the years of work, and the Delhi side at 18 */
DRAW_FN.s08 = shot(8, t => segs(8, t, [
  (u, d) => { bgStripes(t * 20); dim(0.3); C.fillStyle = 'rgba(244,236,216,0.25)'; C.fillRect(200, 780, 1000, 6); [[VK9W, 330, '1998'], [VK14, 700, ''], [VK, 1070, '2006']].forEach(([sp, x, y], j) => { const k = fade(u, 0.1 + j * d * 0.22, 0.35); if (k <= 0) return; C.save(); C.globalAlpha = k; standing(sp, t + j, x, 780, 1.0, { yaw: 0.3, expr: 'determined', seed: j + 2 }); C.restore(); if (y) text(y, x, 838, { font: AF(60), fill: j ? AMB : CR, a: k }); });
    text('MEHNAT JAARI RAHI', 700, 180, { font: AF(90), fill: CR, shadow: SH, a: fade(u, 0.1) }); plate('2006', 'DILLI KI RANJI TEAM', AMB, 1540, 470, pop(u, d * 0.5, 0.45), { size: 150, w0: 460 }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); bigNum('18', 560, 380, pop(u, 0.1, 0.45), { size: 420, label: 'SAAL', lsize: 56 }); card(pop(u, d * 0.45, 0.45), 1320, 440, 660, 480, () => { rr(-310, -220, 620, 110, 16); fillPath(RED); text('2006', 0, -164, { font: IF(800, 50), fill: '#fff', ls: 10 }); text('DECEMBER', 0, 40, { font: AF(150), fill: G }); }, { bg: CR, stroke: NAVY, lw: 8 }); }
]));

/* ---------- chapter 2: the Kotla, December 2006 ---------- */
/* s09 the ground and Karnataka's total */
DRAW_FN.s09 = shot(9, t => segs(9, t, [
  (u, d) => { kotla(t); dim(0.2); banner('RANJI TROPHY', CX, 200, pop(u, d * 0.55, 0.4), { size: 84 }); plate('FEROZ SHAH KOTLA', 'DILLI · 17–20 DECEMBER 2006', AMB, CX, 390, pop(u, 0.2, 0.45), { size: 100 }); chip('DILLI  v  KARNATAKA', CX, 560, { bg: INK, font: AF(60), h: 96, padX: 44, a: fade(u, d * 0.72) }); },
  (u, d) => { kotla(t); dim(0.45); scoreBig('KARNATAKA', 446, null, CX, 470, pop(u, 0.2, 0.45), { size: 260, sub: 'PEHLI PARI · ALL OUT' }); }
]));
/* s10 Delhi in trouble; the two young men at the crease; stumps; the follow-on mark */
DRAW_FN.s10 = shot(10, t => segs(10, t, [
  (u, d) => { kotla(t); dim(0.45); scoreBig('DILLI', 59, 5, CX, 470, pop(u, 0.15, 0.45), { size: 250, sub: 'KARNATAKA 446 KE JAWAB MEIN' }); },
  (u, d) => { const gy = kotlaSide(t); batter(VKC, t, 560, gy + 40, 1.0, 0, { expr: 'determined' }); stumpSet(440, gy + 40, 0.9, { t }); standing(BISHTC, t, 1380, gy + 40, 1.0, { yaw: -0.6, expr: 'determined', seed: 4 }); bat(1440, gy - 190, 0.15, 0.8); stumpSet(1500, gy + 40, 0.9, { t }); plate('VIRAT KOHLI', 'UMR 18 SAAL', AMB, 560, 250, pop(u, 0.2, 0.4), { size: 60, w0: 440 }); plate('PUNIT BISHT', 'WICKETKEEPER · DOOSRA RANJI MATCH', AMB, 1330, 250, pop(u, d * 0.45, 0.4), { size: 60, w0: 440 }); },
  (u, d) => { kotla(t, { ph: 0.2 }); dim(0.5); board('STUMPS · DOOSRA DIN · 18 DEC', [['DILLI', '103/5', { hl: true }], ['VIRAT KOHLI', '40*'], ['PUNIT BISHT', '28*']], u, 0.1, { y: 230, w: 980, rowH: 110, vsize: 76, lsize: 40 }); },
  (u, d) => { bgDark(t, { speed: 0.05 }); heading('FOLLOW-ON KA KHATRA', 220, fade(u, 0.05), { size: 110 }); inningsBar(260, 440, 1400, 446, 103 * ease('out', clamp(u / 0.8)), [[103, 'DILLI 103/5', 0.5], [297, 'FOLLOW-ON KI HAD', 0.9, BAD], [446, '446', 0.3]], u, { label: 'DILLI KI PEHLI PARI', h: 50 }); plate('297', 'FOLLOW-ON SE BACHNE KE LIYE CHAHIYE', BAD, CX, 760, pop(u, 1.1, 0.4), { size: 110, w0: 520 }); }
]));
