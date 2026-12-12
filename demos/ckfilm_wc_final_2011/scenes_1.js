/* scenes_1.js — cold open (s00–s01), chapter 1 "28 saal ka intezaar" (s02–s07) and chapter 2 "Toss, do baar" (s08–s09). */
/* s00 hook: the date, then 31 for 2 and a silent ground, then the target nobody had chased */
DRAW_FN.s00 = shot(0, (t) => { const t1 = SG(0, 1), t2 = SG(0, 2);
  if (t < t1 - 0.05) { arena(t, { gy: 580, ph: 1, cheer: 1 }); dim(0.4); bigNum('2 APRIL 2011', CX, 300, pop(t, 0.06, 0.4), { size: 200, col: CR }); banner('WORLD CUP FINAL', CX, 500, pop(t, SF(0, 0, 0.5), 0.4), { size: 96 }); plate('WANKHEDE STADIUM', 'MUMBAI', AMB, CX, 690, pop(t, SF(0, 0, 0.5) + 0.3, 0.4), { size: 56 }); }
  else if (t < t2 - 0.05) { const u = t - t1, ts = SF(0, 1, 0.3) - t1, hs = SF(0, 1, 0.62) - t1; arena(t, { gy: 580, ph: 1, cheer: u < hs ? 1 : 0, hush: fade(u, hs, 0.5) }); dim(0.3 + 0.25 * fade(u, hs, 0.5));
    stamp('SACHIN OUT', CX, 220, t, t1 + 0.05, { size: 140 }); shake(t, t1 + ts, 0.45, 22, () => scoreBig('BHARAT', 31, 2, CX, 590, pop(u, ts, 0.35), { size: 230, w: 800 })); flash(t, t1 + ts, 0.22); }
  else { const u = t - t2; bgNight(t); bigNum('275', CX, 360, pop(u, 0.05, 0.4), { size: 430, label: 'LAKSHYA', lsize: 50 }); stamp('FINAL MEIN PEHLE KABHI NAHI', CX, 770, t, t2 + (SE(0, 2) - t2) * 0.45, { size: 80, r: -0.03 }); flash(t, t2, 0.25); }
}, { tag: false, logoA: 0 });
/* s01 title: a 28-year wait, the film's name, the channel */
DRAW_FN.s01 = shot(1, (t) => { const t1 = SG(1, 1), t2 = SG(1, 2);
  if (t < t1 - 0.1) { bgStripes(t * 30); FX.glow(CX, 360, 620, '255,210,140', 0.2); const d = SE(1, 0), k = clamp((t - 0.3) / (d * 0.72)), e = ease('inOut', k);
    bigNum(String(count(28, t / (d * 0.7))), CX, 330, pop(t, 0.05, 0.4), { size: 400, label: 'SAAL KA INTEZAAR', lsize: 50 });
    rr(360, 720, 1200, 22, 11); fillPath('rgba(244,236,216,0.15)'); rr(360, 720, Math.max(22, 1200 * e), 22, 11); fillPath(AMB); text('1983', 360, 790, { font: AF(64), fill: CR }); text('2011', 1560, 790, { font: AF(64), fill: k >= 1 ? AMB : 'rgba(244,236,216,0.4)' }); withT(() => trophy(0, 0, 0.42), { x: 360 + 1200 * e, y: 690 }); }
  else if (t < t2 - 0.15) { const u = t - t1 + 0.1; arena(t, { gy: 620, ph: 1, cheer: 1 }); dim(0.6); text('2011 WORLD CUP FINAL', CX, 320, { font: AF(160), fill: CR, shadow: SH, a: fade(u, 0.05) }); const w = fade(u, 0.25, 0.4); C.fillStyle = RED; C.fillRect(CX - 320 * w, 420, 640 * w, 12);
    text('WANKHEDE KI WOH RAAT', CX, 540, { font: AF(120), fill: AMB, shadow: SH, a: fade(u, (SE(1, 1) - t1) * 0.5) }); }
  else { const u = t - t2 + 0.15; bgStripes(t * 30); dim(0.5); FX.glow(CX, 400, 520, '255,210,140', 0.22 * fade(u, 0, 0.4)); const k = ease('back', u / 0.6); withT(() => logo(0, 0, 210), { x: CX, y: 380, s: k, r: (1 - k) * 0.5 });
    text('CRICKET KAHANI', CX, 680, { font: AF(120), fill: CR, a: fade(u, 0.3), shadow: SH }); text('Har gend ke peeche ek kahani', CX, 772, { font: IF(700, 40), fill: TAN, a: fade(u, 0.55) }); }
}, { tag: false, logoA: 0 });

/* ---------- chapter 1: a 28-year wait ---------- */
/* s02 the 1983 trophy, then a calendar flipping 28 years */
DRAW_FN.s02 = shot(2, (t) => { const t1 = SG(2, 1); bgDark(t, { speed: 0.06 }); const o = 1 - fade(t, t1 - 0.25, 0.2);
  if (o > 0) { C.save(); C.globalAlpha = o; FX.glow(600, 450, 420, '255,183,3', 0.35); withT(() => trophy(0, 0, 2.3), { x: 600, y: 540, s: pop(t, 0.1, 0.45) }); bigNum('1983', 1260, 350, pop(t, 0.25, 0.4), { size: 300, col: CR }); plate('PEHLI BAAR', 'WORLD CHAMPION', AMB, 1260, 620, pop(t, SF(2, 0, 0.5), 0.4), { size: 72 }); C.restore(); }
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, d = SE(2, 1) - t1, yr = 1983 + count(28, u / (d * 0.6));
    card(pop(u, 0, 0.4), CX, 390, 620, 430, () => { rr(-290, -200, 580, 96, 16); fillPath(RED); text('SAAL', 0, -150, { font: IF(800, 44), fill: '#fff', ls: 10 }); text(String(yr), 0, 50, { font: AF(250), fill: G }); }, { bg: CR, stroke: NAVY, lw: 8 });
    chip('+' + (yr - 1983) + ' SAAL', CX, 690, { bg: AMB, fg: NAVY, font: AF(60), h: 96, padX: 40, a: fade(u, 0.3) }); stamp('WORLD CUP NAHI AAYA', CX, 810, t, t1 + d * 0.62, { size: 60, r: -0.02 }); }
});
/* s03 three hosts, and nobody had yet won a final at home */
DRAW_FN.s03 = shot(3, (t) => { const t1 = SG(3, 1); bgStripes(t * 20); dim(0.3); const o = 1 - fade(t, t1 - 0.25, 0.2);
  if (o > 0) { C.save(); C.globalAlpha = o; text('WORLD CUP 2011 · MEZBAAN', CX, 210, { font: IF(800, 42), fill: TAN, ls: 8, a: fade(t, 0.1) });
    ['BHARAT', 'SRI LANKA', 'BANGLADESH'].forEach((n, i) => { const k = pop(t, SF(3, 0, 0.42) + i * 0.32, 0.4); card(k, 420 + i * 540, 520, 460, 400, () => { withT(() => { C.beginPath(); C.moveTo(0, 80); C.bezierCurveTo(-100, -20, -78, -120, 0, -120); C.bezierCurveTo(78, -120, 100, -20, 0, 80); fillPath([IB, SB, '#1f7a4d'][i], CR, 6); circle(0, -46, 28); fillPath(CR); }, { y: -50 }); text(n, 0, 124, { font: AF(64), fill: CR }); }, { stroke: [IB, SY, OKG][i] }); }); C.restore(); }
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, d = SE(3, 1) - t1; card(pop(u, 0, 0.45), CX, 290, 1300, 240, () => { text('APNE HI DESH MEIN', 0, -52, { font: IF(800, 40), fill: AMB, ls: 6 }); text('WORLD CUP FINAL KI JEET?', 0, 36, { font: AF(100), fill: CR }); }, { stroke: G3 });
    bigNum('0', 640, 620, pop(u, d * 0.5, 0.4), { size: 320, col: BAD }); text('TAB TAK', 1180, 560, { font: IF(800, 40), fill: TAN, ls: 8, a: fade(u, d * 0.5 + 0.2) }); text('KOI TEAM NAHI', 1180, 660, { font: AF(110), fill: CR, a: fade(u, d * 0.5 + 0.2) }); }
});
/* s04 character close-up: Tendulkar's sixth World Cup */
DRAW_FN.s04 = shot(4, (t) => { const T = k => SG(4, k); bgNight(t); portrait(nocap(SACHIN), 450, 450, 270, t, { expr: 'determined', yaw: 0.3, ring: AMB, bg: '#17356b' }); tag('SACHIN TENDULKAR', 450, 780, fade(t, 0.2), { size: 34 });
  card(pop(t, 0.15, 0.4), 1250, 185, 820, 150, () => { text('6', -310, 6, { font: AF(130), fill: AMB }); text('CHHATHA WORLD CUP', 70, 6, { font: AF(70), fill: CR }); }, { stroke: AMB });
  card(pop(t, T(1), 0.4), 1250, 348, 820, 140, () => { text('UMR 37', -220, 4, { font: AF(76), fill: CR }); C.fillStyle = G3; C.fillRect(-30, -46, 5, 92); text('FINAL: MUMBAI', 190, -18, { font: AF(52), fill: AMB }); text('APNA SHEHAR', 190, 34, { font: IF(800, 26), fill: TAN, ls: 4 }); }, { stroke: G3 });
  card(pop(t, T(2), 0.4), 1250, 508, 820, 150, () => { for (let i = 0; i < 5; i++) { withT(() => trophy(0, 0, 0.4, '#6f7a76'), { x: -330 + i * 92, y: 26 }); if (t > T(2) + 0.35 + i * 0.13) cross(-330 + i * 92, -6, 22); } text('5 KOSHISH', 250, -22, { font: AF(58), fill: CR }); text('TROPHY NAHI', 250, 36, { font: IF(800, 28), fill: BAD, ls: 4 }); }, { stroke: '#7a2a30' });
  quoteCard('Yeh mera aakhri World Cup hoga', 'SACHIN · BAAD MEIN BATAYA', 1250, 706, 820, pop(t, T(3) + 0.3, 0.4), { size: 40 });
});
/* s05 / s06 the two roads to the final */
function roadScene(t, i, title, col, nodes, flip) { if (flip) bgNight(t, { glow: 0.12 }); else bgDark(t, { speed: 0.05 }); text(title, CX, 200, { font: AF(100), fill: CR, shadow: SH, a: fade(t, 0.05) }); C.fillStyle = col; C.fillRect(CX - 280, 262, 560, 10);
  C.setLineDash([26, 18]); C.strokeStyle = 'rgba(244,236,216,0.35)'; C.lineWidth = 8; C.beginPath(); C.moveTo(170, 560); C.lineTo(1750, 560); C.stroke(); C.setLineDash([]);
  nodes.forEach(([h, s, r, c], j) => { const k = pop(t, j ? SG(i, j) : 0.25, 0.4); if (k <= 0) return; const x = flip ? 1480 - j * 520 : 440 + j * 520;
    withT(() => { circle(0, 0, 44); fillPath(c === OKG ? '#14532d' : c === AMB ? '#4a3a08' : '#3a1216', c, 8); if (c === OKG) tick(0, 2, 20); else if (c === AMB) trophy(0, 26, 0.26); else cross(0, 0, 16); }, { x, y: 560, s: k });
    card(k, x, 410, 480, 170, () => { text(h, 0, -34, { font: AF(56), fill: CR }); text(s, 0, 32, { font: IF(800, 25), fill: TAN, ls: 2 }); }, { stroke: G3 }); card(k, x, 710, 480, 130, () => text(r, 0, 4, { font: AF(58), fill: c }), { stroke: c }); }); }
DRAW_FN.s05 = shot(5, (t) => roadScene(t, 5, 'BHARAT KA SAFAR', IB, [['GROUP', 'v SOUTH AFRICA · NAGPUR', 'SIRF 1 HAAR', BAD], ['QUARTER-FINAL', 'v AUSTRALIA · AHMEDABAD', '5 WICKET SE JEET', OKG], ['SEMI-FINAL', 'v PAKISTAN · MOHALI', '29 RUN SE JEET', OKG]], false));
DRAW_FN.s06 = shot(6, (t) => roadScene(t, 6, 'SRI LANKA KA SAFAR', SY, [['1996', 'WORLD CUP', 'CHAMPION', AMB], ['QUARTER-FINAL', 'v ENGLAND · COLOMBO', '10 WICKET SE JEET', OKG], ['SEMI-FINAL', 'v NEW ZEALAND · COLOMBO', '5 WICKET SE JEET', OKG]], true));
/* s07 stadium wide: the Sri Lankan greats, and Muralitharan's last match */
DRAW_FN.s07 = shot(7, (t) => { const t1 = SG(7, 1), d = SE(7, 0); arena(t, { gy: 470, ph: 0.12, pitch: false }); dim(0.32);
  [[SANGA, 'KUMAR SANGAKKARA (C)'], [MAHELA, 'MAHELA JAYAWARDENE'], [MALINGA, 'LASITH MALINGA']].forEach(([p, n], i) => { const k = fade(t, 0.1 + i * d / 3.1, 0.3); if (k <= 0) return; const x = 270 + i * 420; C.save(); C.globalAlpha = k; stand(nocap(p), t + i, x, 800 + (1 - k) * 30, 0.9, { yaw: 0.15 - i * 0.1, expr: 'determined', seed: i + 1 }); C.restore(); tag(n, x, 848, k, { size: 28 }); });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, k = fade(u, 0, 0.3); FX.glow(1560, 560, 330, '255,183,3', 0.25 * k); C.save(); C.globalAlpha = k; stand(MURALI, t, 1560, 800, 0.9, { move: 'wave', yaw: -0.15, expr: 'happy' }); C.restore(); tag('MUTTIAH MURALITHARAN', 1560, 848, k, { size: 28, bg: AMB, fg: NAVY });
    plate('AAKHRI INTERNATIONAL MATCH', '', AMB, 1420, 270, pop(u, (SE(7, 1) - t1) * 0.4, 0.4), { size: 54 }); }
});

/* ---------- chapter 2: the toss, twice ---------- */
/* s08 the coin goes up twice */
DRAW_FN.s08 = shot(8, (t) => { const t1 = SG(8, 1), t2 = SG(8, 2), d1 = SE(8, 1) - t1, tn = t1 + d1 * 0.52; arena(t, { gy: 500, ph: 0.08, cheer: 1 }); dim(0.15);
  const conf = t > tn && t < t2; stand(REFEREE, t, CX, 800, 0.82, { yaw: 0, expr: conf ? 'thinking' : 'neutral', seed: 4 }); stand(nocap(DHONI), t, 620, 836, 0.95, { yaw: 0.8, expr: conf ? 'surprised' : 'neutral', seed: 1 }); stand(nocap(SANGA), t + 1, 1300, 836, 0.95, { yaw: -0.8, expr: 'neutral', seed: 2 });
  { const ta = 1 - fade(t, t2 - 0.1, 0.2); tag('DHONI', 620, 366, fade(t, 0.2) * ta); tag('SANGAKKARA', 1300, 366, fade(t, 0.3) * ta); }
  for (const [t0, x1] of [[t1 + 0.15, 900], [t2 + 0.9, 1010]]) { const u = (t - t0) / 1.5; if (u > 0 && u < 1) coin(lerp(700, x1, u), 600 - Math.sin(u * Math.PI) * 420, 44, u * 26); else if (u >= 1 && (t0 < t2 ? t < t2 : true)) coin(x1, 868, 30, 0); }
  bubble('…?', 1170, 470, pop(t, t1 + d1 * 0.3, 0.3) * (1 - fade(t, tn + 0.9, 0.2)), { size: 60, tailX: 90, tailY: 110 });
  if (conf) { const u = t - tn; for (const [x, s] of [[250, 1], [1670, -1]]) for (let j = 0; j < 3; j++) { C.strokeStyle = `rgba(255,183,3,${(0.9 - j * 0.25) * fade(u, 0, 0.3)})`; C.lineWidth = 9; C.lineCap = 'round'; C.beginPath(); C.arc(x, 300, 50 + j * 36 + (t * 70 % 14), s > 0 ? -0.9 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 0.9); C.stroke(); } chip('SHOR!', 250, 190, { bg: AMB, fg: NAVY, font: AF(50), h: 78, a: fade(u, 0, 0.3) }); chip('SHOR!', 1670, 250, { bg: AMB, fg: NAVY, font: AF(50), h: 78, a: fade(u, 0.15, 0.3) });
    FX.question(t, { x: CX, y: 400, t0: tn + 0.5 }); tag('MATCH REFEREE: CALL SUNAI NAHI DI', CX, 250, fade(u, 0.7), { bg: RED, fg: '#fff', size: 30 }); }
  if (t > t2) { stamp('TOSS DOBARA', CX, 170, t, t2 + 0.1, { size: 100 }); plate('SRI LANKA: PEHLE BALLEBAAZI', '', SY, CX, 318, pop(t, SF(8, 2, 0.6), 0.4), { size: 60 }); }
});
/* s09 day turns to night; the two umpires */
DRAW_FN.s09 = shot(9, (t) => { const t1 = SG(9, 1); arena(t, { gy: 520, ph: 0 }); const w = ease('inOut', clamp((t - 0.7) / 1.5)); if (w > 0) { C.save(); C.beginPath(); C.rect(W - 960 * w, 0, 960 * w, H); C.clip(); arena(t, { gy: 520, ph: 1 }); C.restore(); C.fillStyle = CR; C.fillRect(W - 960 * w - 3, 0, 6, H); } dim(0.22);
  const o = 1 - fade(t, t1 - 0.25, 0.2); if (o > 0) { C.save(); C.globalAlpha = o; withT(() => { circle(0, 0, 176); fillPath(CR, NAVY, 12); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circle(Math.sin(a) * 146, -Math.cos(a) * 146, i % 3 ? 5 : 9); fillPath(NAVY); }
      const hr = 2.5 / 12 * TAU, mn = 0.5 * TAU; C.strokeStyle = NAVY; C.lineCap = 'round'; C.lineWidth = 16; C.beginPath(); C.moveTo(0, 0); C.lineTo(Math.sin(hr) * 86, -Math.cos(hr) * 86); C.stroke(); C.lineWidth = 10; C.beginPath(); C.moveTo(0, 0); C.lineTo(Math.sin(mn) * 128, -Math.cos(mn) * 128); C.stroke(); circle(0, 0, 13); fillPath(RED); }, { x: CX, y: 370, s: pop(t, 0.1, 0.4) });
    chip('DOPAHAR 2:30', CX, 620, { bg: INK, fg: AMB, font: AF(64), h: 100, padX: 40, a: fade(t, 0.4) }); text('DIN', 420, 700, { font: AF(120), fill: CR, shadow: SH, a: fade(t, 0.8) }); text('RAAT', 1500, 700, { font: AF(120), fill: CR, shadow: SH, a: w }); C.restore(); }
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, k = fade(u, 0, 0.3), d = SE(9, 1) - t1; dim(0.25 * k); C.save(); C.globalAlpha = k; stand(UMP_A, t, 660, 850, 1.0, { yaw: 0.2, seed: 3 }); stand(UMP_B, t + 2, 1260, 850, 1.0, { yaw: -0.2, seed: 5 }); C.restore(); chip('UMPIRE', CX, 150, { bg: RED, font: AF(48), h: 76, a: k });
    plate('ALEEM DAR', 'PAKISTAN', AMB, 660, 300, pop(u, d * 0.3, 0.4), { size: 60, w0: 420 }); plate('SIMON TAUFEL', 'AUSTRALIA', AMB, 1260, 300, pop(u, d * 0.62, 0.4), { size: 60, w0: 420 }); }
});
