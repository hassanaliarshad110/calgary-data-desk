/* scenes_2.js — chapter 2 "17 par 5" (s10–s17): Tunbridge Wells, the collapse, the shower, the silent dressing room. */
/* s10 stadium wide: the Nevill Ground */
DRAW_FN.s10 = shot(10, (t) => { const t1 = SG(10, 1); const z = 1 + 0.05 * ease('inOut', t / 8); C.save(); C.translate(CX, 540); C.scale(z, z); C.translate(-CX, -540); countyWide(t, { clubhouse: true }); C.restore();
  const k1 = pop(t, 0.2, 0.5), o0 = 1 - fade(t, t1 - 0.2, 0.2); withT(() => { rr(-360, -92, 720, 184, 24); fillPath(CR, G, 6); text('18 JUNE 1983', 0, 8, { font: AF(128), fill: G }); }, { x: CX, y: 210, s: k1 * o0 });
  plate('NEVILL GROUND', 'TUNBRIDGE WELLS · ENGLAND', RED, CX, 400, pop(t, SF(10, 0, 0.5), 0.45) * o0, { size: 70 });
  if (t > t1) { const u = t - t1; chip('CHHOTA SA MAIDAN', CX, 250, { bg: INK, fg: CR, font: AF(60), h: 96, padX: 44, a: fade(u, 0.05) });
    [[230, 330], [520, 330], [1400, 330], [1690, 330]].forEach(([x, y], i) => { const k = pop(u, 0.6 + i * 0.12, 0.4); withT(() => { poly([[-22, -34], [22, -34], [0, 6]]); fillPath(AMB, NAVY, 4); }, { x, y: y - 20 + Math.sin(t * 5 + i) * 6, s: k }); });
    chip('MEHMAANON KE TAMBU', CX, 380, { bg: AMB, fg: NAVY, font: IF(900, 34), h: 64, a: fade(u, 0.9) }); }
});
/* s11 the opponents: Zimbabwe, who had already beaten Australia */
DRAW_FN.s11 = shot(11, (t) => { const t1 = SG(11, 1); bgDark(t, { speed: 0.05 });
  const k = pop(t, 0.1, 0.45), up = ease('inOut', (t - t1 + 0.3) / 0.5); withT(() => { chip('BHARAT', -250, 0, { bg: INB, font: AF(84), h: 130, padX: 50 }); text('vs', 0, 4, { font: AF(70), fill: CR }); chip('ZIMBABWE', 290, 0, { bg: ZIM, font: AF(84), h: 130, padX: 50 }); }, { x: CX, y: lerp(430, 150, up), s: k * lerp(1, 0.7, up) });
  if (t < t1 - 0.2) { C.save(); C.globalAlpha = 1 - fade(t, t1 - 0.5, 0.25); stand(GAVASKAR, t, 520, 880, 0.9, { yaw: 0.5, expr: 'determined' }); stand(ZBOWL, t, 1400, 880, 0.9, { yaw: -0.5, expr: 'determined', seed: 4 }); C.restore(); }
  board('9 JUNE 1983 · TRENT BRIDGE · ISI WORLD CUP MEIN', [['ZIMBABWE', '239/6', {}], ['AUSTRALIA', '226/7', { col: CR }]], t, t1 - 0.1, { y: 240, w: 1040, rowH: 110, vsize: 76, lsize: 40 });
  stamp('13 RUN SE JEET', 700, 690, t, SF(11, 1, 0.55), { size: 92, col: ZIM, r: -0.05 }); chip('DUNCAN FLETCHER: 69* AUR 4 WICKET', 1330, 700, { bg: CR, fg: G, font: IF(900, 32), h: 66, a: fade(t, SF(11, 1, 0.8)) });
});
/* s12 the toss, a seaming pitch, and the two bowlers */
DRAW_FN.s12 = shot(12, (t) => { const t1 = SG(12, 1), t2 = SG(12, 2), gy = sideOn(t);
  if (t < t1) { const u = t - 0.15, fl = clamp(u / 1.3); coin(CX, 560 - Math.sin(fl * Math.PI) * 330, 84, fl < 1 ? u * 16 : 0); plate('TOSS: BHARAT', 'PEHLE BALLEBAAZI', INB, CX, 260, pop(t, SF(12, 0, 0.45), 0.45), { size: 84 }); }
  else { stumpSet(1640, gy + 30, 1.25); batter(GAVASKAR, t, 1540, gy + 40, 0.82, 0.15, { dir: -1 });
    if (t < t2) { const u = (t - t1 - 0.25) % 1.9, k = clamp(u / 0.75); C.setLineDash([16, 14]); C.strokeStyle = 'rgba(255,255,255,0.75)'; C.lineWidth = 5; C.beginPath(); C.moveTo(250, 520); C.lineTo(1010, gy + 10); C.lineTo(1500, 590); C.stroke(); C.setLineDash([]);
      const p = k < 0.6 ? [lerp(250, 1010, k / 0.6), lerp(520, gy + 10, k / 0.6)] : [lerp(1010, 1660, (k - 0.6) / 0.4), lerp(gy + 10, 660, (k - 0.6) / 0.4) + 0]; if (u > 0) ball(p[0], p[1], 20, { rot: t * 20 });
      C.strokeStyle = AMB; C.lineWidth = 9; C.lineCap = 'round'; C.beginPath(); C.moveTo(1040, gy - 6); C.quadraticCurveTo(1300, 760, 1630, 668); C.stroke(); poly([[1630, 668], [1596, 664], [1612, 694]]); fillPath(AMB);
      chip('GEND KI HARKAT', 1160, 600, { bg: AMB, fg: NAVY, font: AF(52), h: 84, a: fade(t, t1 + 0.4) }); }
    else { const u = t - t2; [[340, ZBOWL, 'PETER RAWSON'], [930, ZBOWL2, 'KEVIN CURRAN']].forEach(([x, sp, nm], i) => { const k = fade(u, i * 0.35, 0.3); C.save(); C.globalAlpha = k; stand(sp, t + i, x, gy + 50, 0.95, { yaw: 0.6, expr: 'determined', seed: i + 6 }); ball(x + 62, gy - 150, 15); C.restore(); plate(nm, 'ZIMBABWE · TEZ GENDBAAZ', ZIM, x + 20, 300, pop(u, 0.2 + i * 0.35, 0.4), { size: 50, w0: 380 }); }); } }
});
/* s13 the collapse: four wickets for nine runs */
DRAW_FN.s13 = shot(13, (t) => { bgDark(t, { speed: 0.07 }); const T4 = SG(13, 4);
  const B = [['GAVASKAR', '0', 0], ['SRIKKANTH', '0', 6], ['AMARNATH', '5', 6], ['PATIL', '1', 9]]; let sc = [0, 0];
  B.forEach(([nm, r, fow], i) => { const t0 = SG(13, i); if (t >= t0) sc = [fow, i + 1]; shake(t, t0 + 0.1, 0.35, 14, () => card(pop(t, t0, 0.4), 330 + i * 420, 330, 380, 330, () => { text(nm, 0, -108, { font: AF(52), fill: CR }); text(r, 0, 16, { font: AF(170), fill: AMB }); chip('OUT', 0, 122, { bg: RED, font: AF(40), h: 58 }); withT(() => wicketIcon(0, 0, 1, 0, 0.62), { x: 138, y: -86 }); }, { bg: NAVY, stroke: '#7a2a30', lw: 7, r: 26 })); flash(t, t0 + 0.05, 0.16, '255,80,80', 0.22); });
  shake(t, T4, 0.45, 20, () => scoreBig('BHARAT', sc[0], sc[1], CX, 690, pop(t, 0.2, 0.4) * (t > T4 ? 1 + 0.1 * (1 - ease('expoOut', (t - T4) / 0.5)) : 0.86), { size: 150, w: 600 }));
});
/* s14 the shower: where the captain was when the fourth wicket fell */
DRAW_FN.s14 = shot(14, (t) => { const t1 = SG(14, 1); C.fillStyle = '#cfe3e6'; C.fillRect(0, 0, W, H); C.strokeStyle = 'rgba(255,255,255,0.75)'; C.lineWidth = 4; for (let x = 0; x <= W; x += 96) { C.beginPath(); C.moveTo(x, 0); C.lineTo(x, 860); C.stroke(); } for (let y = 0; y <= 860; y += 96) { C.beginPath(); C.moveTo(0, y); C.lineTo(W, y); C.stroke(); } C.fillStyle = '#8fa6aa'; C.fillRect(0, 860, W, 220);
  const x0 = 470; C.strokeStyle = '#9aa3a0'; C.lineWidth = 16; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0 - 230, 0); C.lineTo(x0 - 230, 120); C.quadraticCurveTo(x0 - 230, 170, x0 - 150, 170); C.stroke(); withT(() => { poly([[-60, 0], [60, 0], [84, 46], [-84, 46]]); fillPath('#b9c2bf', '#6f7a77', 5); }, { x: x0 - 110, y: 160, r: 0.2 });
  const run = t > t1 - 0.3; if (!run) { C.strokeStyle = 'rgba(120,190,230,0.75)'; C.lineWidth = 4; for (let i = 0; i < 26; i++) { const xx = x0 - 190 + i * 13, ph = (t * 2.2 + hash(i) * 1) % 1; C.beginPath(); C.moveTo(xx + ph * 30, 215 + ph * 560); C.lineTo(xx + ph * 30 + 4, 215 + ph * 560 + 60); C.stroke(); } }
  if (!run) silhouette(() => { const p = MOVES.idle(t, { seed: 2 }); p.armL.ab = 2.5; p.armL.el = 2.2; p.armR.ab = 2.5; p.armR.el = 2.2 + Math.sin(t * 6) * 0.15; drawChar(KAPIL_NC, p, x0, 850, 1.25, { t }); }, '#7fa0a6', 0.9);
  C.fillStyle = 'rgba(240,250,252,0.55)'; C.fillRect(x0 - 250, 240, 500, 620); C.strokeStyle = '#8a9a9e'; C.lineWidth = 10; C.strokeRect(x0 - 250, 240, 500, 620); for (let i = 0; i < 9; i++) { const ph = (t * 0.35 + i / 9) % 1; C.fillStyle = `rgba(255,255,255,${0.5 * (1 - ph)})`; circle(x0 - 200 + hash(i * 3) * 400 + Math.sin(t + i) * 20, 800 - ph * 620, 50 + ph * 70); C.fill(); }
  card(pop(t, 0.5, 0.45), 1340, 250, 760, 300, () => { text('SCORE', 0, -100, { font: IF(800, 30), fill: TAN, ls: 8 }); text('9', -80, 30, { font: AF(190), fill: AMB, align: 'right' }); text('/', -30, 26, { font: AF(150), fill: 'rgba(244,236,216,0.5)' }); text('4', 20, 30, { font: AF(190), fill: BAD, align: 'left' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 8 });
  chip('KAPIL DEV: SHOWER MEIN', 1340, 470, { bg: RED, font: AF(46), h: 78, a: fade(t, SF(14, 0, 0.45)) * (1 - fade(t, t1 - 0.2, 0.2)) });
  if (run) { const u = t - t1 + 0.3, x = lerp(x0, 800, ease('out', u / 1.2)); const p = MOVES.run(t, { speed: 1.5, yaw: 1.3 }); p.face.expr = 'surprised'; drawChar(KAPIL_NC, p, x, 900, 1.05, { t }); FX.motionStreaks(x - 120, 640, -1, 200, 5, 0.6 * (1 - fade(u, 1.0, 0.3)));
    quoteCard('Mujhe shower se jaldi-jaldi nikalna pada, sochne ka waqt bahut kam mila.', 'KAPIL DEV', 1420, 620, 860, pop(u, 0.5, 0.45), { size: 42 }); }
}, { vig: 0.18 });
/* s15 the walk to the middle, and 17 for 5 */
DRAW_FN.s15 = shot(15, (t) => { const t1 = SG(15, 1), gy = sideOn(t); stumpSet(1640, gy + 30, 1.25, { t, hitT: t1 }); stumpSet(300, gy + 30, 1.25);
  const kx = lerp(-80, 1200, ease('out', t / (t1 - 0.2))); if (t < t1 - 0.2) { const p = MOVES.walk(t, { speed: 1.25, yaw: Math.PI / 2 }); p.face.expr = 'determined'; p.handR = 'fist'; drawChar(KAPIL, p, kx, gy + 46, 0.95, { t }); const [hx, hy] = jointPos(KAPIL, p, kx, gy + 46, 0.95, 'wriR'); bat(hx, hy, 0.25, 0.8); } else batter(KAPIL, t, 1200, gy + 46, 0.95, 0);
  plate('KAPIL DEV', 'CAPTAIN · No. 6 · SCORE 9/4', INB, 520, 260, pop(t, 0.5, 0.45) * (1 - fade(t, t1 - 0.2, 0.2)), { size: 64 });
  if (t > t1) { flash(t, t1, 0.25, '255,80,80', 0.5); dim(0.45 * fade(t, t1, 0.2)); shake(t, t1, 0.5, 26, () => scoreBig('BHARAT', 17, 5, 640, 360, pop(t, t1, 0.35), { size: 280, w: 860, sub: 'YASHPAL SHARMA 9 · OUT' })); }
});
/* s16 the dressing room: pin-drop silence */
DRAW_FN.s16 = shot(16, (t) => { const t1 = SG(16, 1); room(t, { wall: '#bfb294', fy: 820, win: [1330, 150, 420, 300] }); withT(() => { circle(0, 0, 58); fillPath('#f4ecd8', '#5c4129', 8); C.strokeStyle = NAVY; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(0, 0); C.lineTo(0, -36); C.moveTo(0, 0); C.lineTo(24, 12); C.stroke(); }, { x: 300, y: 190 });
  for (let i = 0; i < 4; i++) { rr(480 + i * 150, 210, 110, 150, 6); fillPath('#8a6a48', '#5c4129', 4); rr(520 + i * 150, 250, 30, 80, 4); fillPath('#f4ecd8'); }
  bench(360, 640, 1100); [SRIK, GAVASKAR, AMARNATH, YASHPAL].forEach((sp, i) => { const p = sitPose(t, (i - 1.5) * 0.2, i + 1, true); p.head.pitch = 0.3; p.lean = 0.2; p.face.expr = 'sad'; drawChar(Object.assign({}, sp, { hat: undefined }), p, 520 + i * 250, 800, 0.82, { t: 0 }); });
  text('SANNATA…', 520, 440, { font: AF(110), fill: 'rgba(11,20,16,0.5)', a: fio(t, 0.3, t1 + 0.2, 0.5), ls: 14 });
  if (t > t1) { const u = t - t1, py = Math.min(1, u / 0.7); withT(() => { C.strokeStyle = '#9aa3a0'; C.lineWidth = 5; C.lineCap = 'round'; C.beginPath(); C.moveTo(0, -46); C.lineTo(0, 0); C.stroke(); circle(0, -52, 10); fillPath(RED); }, { x: 1560, y: lerp(480, 842, py * py), r: 0.5 });
    if (u > 0.7) for (let i = 0; i < 3; i++) { const k = ((u - 0.7) * 1.2 - i * 0.25); if (k > 0 && k < 1) { C.strokeStyle = `rgba(255,183,3,${1 - k})`; C.lineWidth = 6; C.beginPath(); C.ellipse(1560, 846, 40 + k * 130, 10 + k * 26, 0, 0, TAU); C.stroke(); } }
    quoteCard('Sui girti to awaaz sunai deti.', 'MADAN LAL', 1180, 330, 860, pop(u, 0.9, 0.45), { size: 52 }); }
});
/* s17 fans turning back, and the BBC's phone call */
DRAW_FN.s17 = shot(17, (t) => { const t1 = SG(17, 1), t2 = SG(17, 2);
  if (t < t1) { daySky('#a7d4e6', '#eef0d2', 600); cloud(500, 130, 1.1); treeLine(560, 5); C.fillStyle = '#b9ad92'; C.fillRect(0, 560, W, 60); C.fillStyle = '#8c7b62'; for (let x = 0; x < W; x += 70) C.fillRect(x, 560, 6, 60); C.fillStyle = '#4a4f55'; C.fillRect(0, 620, W, 300); C.fillStyle = '#7b7f85'; C.fillRect(0, 900, W, 180); C.setLineDash([60, 50]); C.strokeStyle = 'rgba(244,236,216,0.6)'; C.lineWidth = 8; C.beginPath(); C.moveTo(0, 770); C.lineTo(W, 770); C.stroke(); C.setLineDash([]);
    withT(() => { C.fillStyle = '#5c4129'; C.fillRect(-8, 0, 16, 240); rr(-210, -70, 420, 120, 14); fillPath(G3, CR, 6); text('NEVILL GROUND', 0, -22, { font: AF(50), fill: CR }); text('→', 150, 22, { font: AF(40), fill: AMB }); text('CRICKET', -40, 24, { font: IF(800, 24), fill: TAN, ls: 5 }); }, { x: 1560, y: 420 });
    const tt = SF(17, 0, 0.55), back = t > tt; for (let i = 0; i < 3; i++) { const xa = lerp(120 + i * 150, 760 + i * 150, clamp(t / tt)), x = back ? xa - (t - tt) * 190 : xa; const p = MOVES.walk(t + i * 0.3, { speed: 1.1, yaw: back ? -Math.PI / 2 : Math.PI / 2 }); p.face.expr = back ? 'sad' : 'happy'; drawChar(FAN(i), p, x, 880, 0.92, { t }); }
    const kr = pop(t, tt - 0.5, 0.4); card(kr, 760, 300, 560, 230, () => { text('SCORE SUNA…', 0, -62, { font: IF(800, 32), fill: TAN, ls: 5 }); text('17/5', 0, 36, { font: AF(140), fill: BAD }); }, { stroke: RED }); }
  else { bgDark(t, { speed: 0.04 }); const ring = t < t2 - 0.2 ? 1 : 0; phone(560, 520, 1.5, ring, t); chip('BBC KA PHONE', 560, 190, { bg: CR, fg: G, font: AF(62), h: 100, padX: 46, a: fade(t, t1 + 0.2) }); chip('ZIMBABWE KE EK ADHIKARI KO · INTERVIEW KE LIYE', 560, 800, { bg: INK, fg: TAN, font: IF(800, 28), h: 58, a: fade(t, t1 + 0.9) });
    C.save(); C.globalAlpha = fade(t, t1 + 0.5, 0.3); stand(ZOFF, t, 1380, 900, 1.15, { yaw: -0.35, expr: t > t2 ? 'smug' : 'neutral', move: t > t2 ? 'talk' : 'idle' }); C.restore();
    bubble(['MATCH ABHI KHATM', 'NAHI HUA HAI!'], 1330, 250, pop(t, t2 + 0.25, 0.4), { size: 66, tailX: 40, tailY: 190 }); }
});
