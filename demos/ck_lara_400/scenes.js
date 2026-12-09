/* CRICKET KAHANI — Record Book: Brian Lara's 400 not out (West Indies v England, Antigua, April 2004). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const MAR = '#7b1e2b', MAR2 = '#5a1420', NAVY = '#1d3266', BGREEN = '#1f5a3a', SAND = '#e9d9ae', SEA = '#58b7c9';
/* stylised figures in whites: West Indies with a maroon cap, Australia a green cap, England a dark blue cap (a drawing choice) */
const LARA = kitOf(WHITE, MAR, { name: 'Lara', height: 432, skin: '#7a4a2c', hair: { style: 'short', color: '#120c08' } });
const HAY = kitOf(WHITE, BGREEN, { name: 'Hayden', height: 474, skin: '#e2b48e', hair: { style: 'short', color: '#3a2a1a' } });
const BATTY = kitOf(WHITE, NAVY, { name: 'Batty', height: 446, skin: '#ecc3a2', hair: { style: 'short', color: '#6b4a2a' } });

/* ---------- this episode's own drawing ---------- */
function shadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function tag(str, x, y, a = 1, bg = 'rgba(5,24,17,0.9)', fg = CR) { chip(str, x, y, { bg, fg, font: IF(900, 23), h: 42, padX: 18, a }); }
function topShade(h = 520, a = 0.5) { C.fillStyle = grad(0, 0, 0, h, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, h); }
/* bat raised to the crowd */
function salute(spec, t, x, gy, sc, { yaw = 0, hop = 0 } = {}) { const p = MOVES.idle(t, { seed: 4 }); p.yaw = yaw; p.armR.ab = 2.7; p.armR.el = 0.14; p.armR.sw = 0.1; p.armL.ab = 2.2; p.armL.el = 0.5; p.handR = p.handL = 'fist'; p.face.expr = 'happy';
  const y = gy - Math.abs(Math.sin(t * 5)) * hop; drawChar(spec, p, x, y, sc, { t }); const [hx, hy] = jointPos(spec, p, x, y, sc, 'wriR'); bat(hx, hy, Math.PI - 0.12 + Math.sin(t * 5) * 0.06, sc * 1.05); }
/* batting stance with the bat in the hands; sw 0..1 = the swing, lift 0..1 = backlift */
function striker(spec, t, x, gy, sc, sw, yaw, lift = 0) { const p = battingPose(t, sw, 0, yaw), dir = yaw > 0 ? 1 : -1; drawChar(spec, p, x, gy, sc, { t }); const [hx, hy] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(hx, hy, dir * (-0.35 + 1.35 * lift - 2.3 * sw), sc * 1.05); return [hx, hy]; }
/* Caribbean afternoon: bright sky, a strip of sea, palms behind the stand */
function palm(x, y, s, t, seed = 1) { withT(() => { C.strokeStyle = '#6b4a2a'; C.lineWidth = 14; C.lineCap = 'round'; C.beginPath(); C.moveTo(0, 0); C.quadraticCurveTo(18, -120, 6, -230); C.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.5 + Math.sin(t * 1.4 + i + seed) * 0.04; C.strokeStyle = i % 2 ? '#2e7d4a' : '#256b3e'; C.lineWidth = 16; C.beginPath(); C.moveTo(6, -230); C.quadraticCurveTo(6 + Math.cos(a) * 80, -230 + Math.sin(a) * 80 - 30, 6 + Math.cos(a) * 150, -230 + Math.sin(a) * 110 + 30); C.stroke(); } }, { x, y, s }); }
function islandSky(t, y0) { daySky('#6fc0ea', '#f7e9b9'); FX.glow(860, 300, 300, '255,244,200', 0.5); C.fillStyle = SEA; C.fillRect(0, y0 - 96, 1080, 70); C.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 9; i++) C.fillRect(((i * 137 + t * 20) % 1200) - 60, y0 - 84 + (i % 3) * 18, 70, 4);
  [[70, 1], [250, 0.8], [820, 0.85], [1010, 1.05]].forEach(([x, s], i) => palm(x, y0 - 24, s, t, i)); }
function islandWide(t, { rows = 5, y0 = 700, seed = 9 } = {}) { islandSky(t, y0); dayCrowd(y0, rows, t, seed, 1, ['#c9a27a', '#e8e1d0', '#7b1e2b', '#d9c27a', '#3b6b8a', '#2e6b3f', '#f0b23c']);
  const gy = y0 + rows * 40 + 20; C.fillStyle = GRASS; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 10; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, gy + i * 62, 1080, 62); }
  C.beginPath(); C.moveTo(486, gy); C.lineTo(594, gy); C.lineTo(690, gy + 480); C.lineTo(390, gy + 480); C.closePath(); fillPath(PITCH); return gy; }
function islandSide(t, { rows = 5, y0 = 590, seed = 7, gy = 1100 } = {}) { islandSky(t, y0); dayCrowd(y0, rows, t, seed, 1, ['#c9a27a', '#e8e1d0', '#7b1e2b', '#d9c27a', '#3b6b8a', '#2e6b3f', '#f0b23c']); field(gy, y0 + rows * 40 + 10); }
/* one line of the record board: rank, name, year, score */
function recRow(y, rank, name, sub, score, { col = AMB, a = 1, hi = false, w = 900, s = 1 } = {}) { if (a <= 0) return; withT(() => { rr(-w / 2, -70, w, 140, 20); fillPath('#0b1410', hi ? AMB : '#2a3a33', hi ? 7 : 5);
  circle(-w / 2 + 74, 0, 40); fillPath(hi ? AMB : '#16241d', hi ? null : '#2a3a33', 4); text(String(rank), -w / 2 + 74, 3, { font: AF(50), fill: hi ? G : 'rgba(244,236,216,0.6)' });
  text(name, -w / 2 + 140, -22, { font: AF(52), fill: CR, align: 'left' }); text(sub, -w / 2 + 142, 32, { font: IF(800, 24), fill: TAN, align: 'left', ls: 2 }); text(score, w / 2 - 36, 6, { font: AF(96), fill: col, align: 'right' }); }, { x: 540, y, s, a }); }
/* the number line from 370 to 390: Hayden's 380 marked, Lara's score moving along it */
function chase(y, v, t, { k = 1, passed = false } = {}) { if (k <= 0) return; const X = n => -380 + (n - 370) * 38; withT(() => { rr(-470, -118, 940, 236, 24); fillPath('#0b1410', passed ? AMB : '#2a3a33', 7);
  text('LARA KA SCORE', -436, -84, { font: IF(800, 24), fill: TAN, align: 'left', ls: 3 }); text(String(Math.round(v)), 436, -52, { font: AF(96), fill: AMB, align: 'right' });
  C.fillStyle = '#22322b'; C.fillRect(X(370), 46, X(390) - X(370), 10); C.fillStyle = MAR; C.fillRect(X(370), 46, X(v) - X(370), 10);
  for (let n = 370; n <= 390; n += 5) { C.fillStyle = 'rgba(244,236,216,0.45)'; C.fillRect(X(n) - 1.5, 36, 3, 30); text(String(n), X(n), 88, { font: IF(700, 20), fill: 'rgba(244,236,216,0.6)' }); }
  C.fillStyle = '#fff'; C.fillRect(X(380) - 3, 4, 6, 66); chip('HAYDEN 380', X(380), -22, { bg: BGREEN, font: IF(900, 22), h: 40, padX: 16 });
  circle(X(v), 51, 19); fillPath(MAR, '#fff', 5); }, { x: 540, y, s: k }); }
function stand(cx, cy, rx, ry, a0, a1, col = '#8a3b2e') { C.save(); C.strokeStyle = col; C.lineWidth = 56; C.beginPath(); C.ellipse(cx, cy, rx + 40, ry + 40, 0, a0, a1); C.stroke(); C.strokeStyle = 'rgba(255,255,255,0.18)'; C.lineWidth = 3; for (const d of [22, 40, 58]) { C.beginPath(); C.ellipse(cx, cy, rx + d, ry + d, 0, a0, a1); C.stroke(); } C.restore(); }
function ring(x, y, t, t0, col = '255,220,150') { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; circle(x, y, 20 + 110 * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); }
function statCard(x, y, big, lab, k, { w = 400, col = AMB } = {}) { card(k, x, y, w, 170, () => { text(big, 0, -18, { font: AF(92), fill: col }); text(lab, 0, 52, { font: IF(800, 26), fill: CR, ls: 3 }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 }); }

const DRAW_FN = {
  /* hook: the number first */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, 0.17), tS = VR(0, 0.72); stripes(t * 30); tint('rgba(4,20,14,0.5)'); FX.speedLines(t, { cx: 540, cy: 560, n: 46, a: 0.1, inner: 420 }); FX.glow(540, 560, 560, '255,183,3', 0.16);
    const k0 = pop(t, 0.03, 0.4); shake(t, 0.03, 0.35, 14, () => { if (k0 > 0) withT(() => { text('400', -40, 0, { font: AF(430), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); text('*', 322, -110, { font: AF(220), fill: CR }); }, { x: 540, y: 548, s: k0 }); });
    chip('EK BALLEBAAZ · EK PAARI', 540, 238, { bg: CR, fg: G, font: AF(50), h: 86, padX: 34, a: fade(t, 0.2) });
    const ka = pop(t, tA, 0.4); if (ka > 0) withT(() => text('EK HI PAARI MEIN!', 0, 0, { font: AF(96), fill: '#fff', shadow: 'rgba(0,0,0,0.4)' }), { x: 540, y: 818, s: ka });
    const kl = fade(t, 0.45, 0.3); if (kl > 0) { C.save(); C.globalAlpha = kl; shadow(170, 1200, 90); salute(LARA, t, 170, 1196, 0.66, { yaw: 0.25, hop: 10 }); C.restore(); }
    shake(t, tS, 0.3, 12, () => stamp('TEST MEIN SIRF EK BAAR!', 620, 968, t, tS, { col: '#fff', size: 72, r: -0.04, bg: RED }));
    chip('TEST CRICKET · 1877 SE AAJ TAK', 640, 1100, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 26), h: 50, a: fade(t, tS + 0.4) });
    flash(t, 0.03, 0.2); flash(t, tS, 0.2); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: Antigua, April 1994 */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tC = VR(1, 0.5), tE = VR(1, 0.74), tN = VR(1, 0.84); const gy = islandWide(t, { rows: 5, y0: 700, seed: 9 }); topShade(560, 0.45);
    dateCard('APRIL 1994', 'ANTIGUA RECREATION GROUND', "ST JOHN'S · ANTIGUA", t, { y: 350, t0: 0.1, t1: 0.55, size: 120 });
    const kk = clamp((t - tC) / (tE - tC)), kc = pop(t, tC - 0.25, 0.4), done = kk >= 1;
    card(kc, 690, 800, 560, 250, () => { text('BRIAN LARA vs ENGLAND', 0, -86, { font: IF(800, 28), fill: TAN, ls: 2 }); text(count(375, kk), -40, 26, { font: AF(170), fill: AMB }); text('RUN', 190, 52, { font: AF(54), fill: CR }); }, { bg: '#0b1410', stroke: done ? AMB : '#2a3a33', lw: 7 });
    shadow(190, gy + 262, 110); if (done) salute(LARA, t, 190, gy + 258, 0.74, { yaw: 0.3, hop: 8 }); else striker(LARA, t, 190, gy + 258, 0.74, 0, 1.25, 0.2 + 0.1 * Math.sin(t * 3));
    shake(t, tN, 0.3, 10, () => stamp('TEST KA NAYA RECORD!', 690, 1010, t, tN, { col: G, size: 62, r: -0.03, bg: AMB }));
    chip('SOBERS KA 365* (1958) · 36 SAAL BAAD TOOTA', 650, 1128, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 25), h: 50, a: fade(t, tN + 0.45) });
    if (done) flash(t, tE, 0.16, '255,220,150', 0.3); flash(t, tN, 0.18); header(); caption(1, t - 0.1, d - 0.1); },
  /* record board: Hayden goes to the top */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tH = VR(2, 0.5), tX = VR(2, 0.77); stripes(t * 24, true); tint('rgba(4,20,14,0.5)'); FX.glow(540, 640, 560, '31,90,58', 0.35);
    const kd = pop(t, 0.1, 0.4); if (kd > 0) withT(() => chip('OCTOBER 2003 · WACA, PERTH', 0, 0, { bg: CR, fg: G, font: AF(52), h: 88, padX: 34 }), { x: 540, y: 262, s: kd });
    text('TEST KA SABSE BADA SCORE', 540, 368, { font: IF(800, 30), fill: AMB, ls: 5, a: fade(t, 0.3) });
    const u = ease('inOut', clamp((t - tH) / 0.5)), kh = pop(t, tH, 0.45);
    shake(t, tH, 0.3, 12, () => { recRow(lerp(478, 640, u), u > 0.5 ? 2 : 1, 'BRIAN LARA', 'vs ENGLAND · 1994', '375', { hi: u < 0.5, col: u > 0.5 ? 'rgba(244,236,216,0.7)' : AMB, a: fade(t, 0.35), s: lerp(1, 0.94, u) });
      if (kh > 0) recRow(478, 1, 'MATTHEW HAYDEN', 'vs ZIMBABWE · 10 OCT 2003', '380', { hi: true, s: kh }); });
    shadow(210, 1186, 120); if (t > tH) salute(HAY, t, 210, 1182, 0.78, { yaw: 0.3, hop: 6 }); else striker(HAY, t, 210, 1182, 0.78, 0, 1.25, 0.25);
    tag('MATTHEW HAYDEN · AUSTRALIA', 330, 764, fade(t, 0.5), BGREEN, '#fff');
    statCard(548, 900, '437', 'GEND', pop(t, tH + 0.35, 0.4), { w: 212 }); statCard(754, 900, '38', 'CHAUKE', pop(t, tH + 0.55, 0.4), { w: 180 }); statCard(950, 900, '11', 'CHHAKKE', pop(t, tH + 0.75, 0.4), { w: 192 });
    shake(t, tX, 0.25, 8, () => stamp('RECORD AB HAYDEN KE NAAM', 740, 1090, t, tX, { col: '#fff', size: 48, r: -0.03, bg: BGREEN }));
    flash(t, tH, 0.2); header(); caption(2, t - 0.1, d - 0.1); },
  /* six months on: the same ground, the same opponent */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, 0.14), tB = VR(3, 0.17), tC = VR(3, 0.47), tL = VR(3, 0.8); const gy = islandWide(t, { rows: 4, y0: 660, seed: 21 }); topShade(640, 0.55);
    /* two calendar leaves and the count of days between them */
    const kk = clamp((t - 0.2) / (tA - 0.2)), k1 = pop(t, 0.08, 0.35), k2 = pop(t, tA - 0.15, 0.4);
    const leaf = (x, top, big, k, on) => { if (k <= 0) return; withT(() => { rr(-160, -84, 320, 168, 16); fillPath(CR, G, 6); rr(-160, -84, 320, 54, 16); fillPath(on ? RED : '#7a8a83'); text(top, 0, -56, { font: IF(900, 25), fill: '#fff', ls: 2 }); text(big, 0, 30, { font: AF(64), fill: G }); }, { x, y: 318, s: k }); };
    leaf(196, 'HAYDEN 380', 'OCT 2003', k1, false); leaf(884, 'LARA KI BAARI', 'APRIL 2004', k2, true);
    if (k1 > 0) { C.save(); C.setLineDash([12, 12]); C.strokeStyle = 'rgba(244,236,216,0.8)'; C.lineWidth = 5; C.beginPath(); C.moveTo(372, 318); C.lineTo(372 + 336 * kk, 318); C.stroke(); C.restore(); text(count(185, kk), 540, 286, { font: AF(84), fill: AMB, shadow: 'rgba(0,0,0,0.5)' }); text('DIN BAAD', 540, 356, { font: IF(900, 26), fill: CR, ls: 3, shadow: 'rgba(0,0,0,0.5)' }); }
    const kb = pop(t, tB, 0.4); if (kb > 0) withT(() => chip('PHIR WAHI ANTIGUA · PHIR WAHI ENGLAND', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 78, padX: 30 }), { x: 540, y: 476, s: kb });
    card(pop(t, tC, 0.45), 540, 628, 900, 170, () => { text('SERIES · 4 TEST', 0, -52, { font: IF(800, 24), fill: TAN, ls: 4 }); text('ENGLAND', -250, 22, { font: AF(60), fill: CR }); text('3 – 0', 0, 22, { font: AF(84), fill: AMB }); text('WEST INDIES', 262, 22, { font: AF(60), fill: CR }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 });
    chip('CHAUTHA TEST · TOSS: WEST INDIES · PEHLE BATTING', 540, 760, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 25), h: 50, a: fade(t, tC + 0.5) });
    /* the captain walks out to the middle */
    const kw = clamp((t - (tL - 2.4)) / 2.4), lx = lerp(1180, 600, ease('out', kw)), ly = gy + 250; shadow(lx, ly + 4, 90);
    if (kw < 1) { const p = MOVES.walk(t, { yaw: -Math.PI / 2, speed: 1.1 }); drawChar(LARA, p, lx, ly, 0.68, { t }); const [hx, hy] = jointPos(LARA, p, lx, ly, 0.68, 'wriR'); bat(hx, hy, 0.35, 0.7); } else striker(LARA, t, lx, ly, 0.68, 0, -1.25, 0.15);
    const kt = pop(t, tL, 0.35); if (kt > 0) withT(() => chip('KAPTAAN BRIAN LARA', 0, 0, { bg: MAR, font: AF(40), h: 68, padX: 26 }), { x: 300, y: gy + 96, s: kt });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* character close-up: three days at the crease */
  s4: t => { const S = TL.shot('s4'), d = S.dur, D = [VR(4, 0.02), VR(4, 0.205), VR(4, 0.49)], tB = VR(4, 0.78), gy = 1104; islandSide(t, { gy, y0: 600, seed: 15 }); topShade(520, 0.5);
    const cur = D.filter(x => t >= x).length - 1, V = ['86*', '313*', '374'], L = ['PEHLA DIN', 'DOOSRA DIN', 'TEESRA DIN'];
    D.forEach((t0, i) => card(pop(t, t0, 0.4), 200 + i * 340, 356, 310, 216, () => { rr(-155, -108, 310, 58, 22); fillPath(i === cur ? RED : '#16241d'); text(L[i], 0, -78, { font: IF(900, 26), fill: '#fff', ls: 3 }); text(V[i], 0, 22, { font: AF(i === 2 ? 112 : 104), fill: i === cur ? AMB : 'rgba(244,236,216,0.75)' }); text(i < 2 ? 'NAABAAD' : 'RUN PAR', 0, 86, { font: IF(800, 20), fill: TAN, ls: 3 }); }, { bg: '#0b1410', stroke: i === cur ? AMB : '#2a3a33', lw: i === cur ? 7 : 5 }));
    /* Lara keeps hitting until the off-spinner comes on */
    const per = 1.15, hit = 0.5, live = t > 0.2 && t < tB - 0.1, ph = live ? ((t - 0.2) % per) / per : 0, lift = live ? clamp((ph - 0.1) / 0.2) * (1 - clamp((ph - hit + 0.08) / 0.08)) : 0.25, sw = live ? clamp((ph - hit + 0.08) / 0.14) * (1 - clamp((ph - 0.86) / 0.14)) : 0;
    shadow(300, gy + 4, 150); striker(LARA, t, 300, gy, 1.02, sw, 1.25, lift); tag('BRIAN LARA', 300, gy - 520, fade(t, 0.3), MAR, '#fff');
    if (live) { const cx = 430, cy = gy - 230, n = Math.floor((t - 0.2) / per), up = n % 2; if (ph < hit) { const u = ph / hit; ball(lerp(1160, cx, u), lerp(gy - 380, cy, u) + Math.sin(u * Math.PI) * 50, 20, { rot: t * 20 }); }
      else { const u = (ph - hit) / (1 - hit), e = ease('out', u), x = lerp(cx, 1190, e), y = up ? cy - 560 * e + 120 * u * u : lerp(cy, gy - 20, clamp(u * 3)); for (let j = 3; j >= 1; j--) { const q = Math.max(0, u - j * 0.03), eq = ease('out', q); C.globalAlpha = 0.12; ball(lerp(cx, 1190, eq), up ? cy - 560 * eq + 120 * q * q : lerp(cy, gy - 20, clamp(q * 3)), 20); } C.globalAlpha = 1; ball(x, y, 20, { rot: t * 20 }); if (u < 0.12) FX.glow(cx, cy, 110, '255,230,160', 0.6 * (1 - u / 0.12)); } }
    const kb = clamp((t - (tB - 0.5)) / 0.6); if (kb > 0) { const bx = lerp(1180, 880, ease('out', kb)); shadow(bx, gy + 4, 100); const p = kb < 1 ? MOVES.walk(t, { yaw: -Math.PI / 2 }) : (() => { const q = MOVES.idle(t, { seed: 6 }); q.yaw = -1.0; q.armR.sw = 0.5; q.armR.el = 1.2; q.handR = 'fist'; return q; })(); drawChar(BATTY, p, bx, gy, 0.86, { t }); const [hx, hy] = jointPos(BATTY, p, bx, gy, 0.86, 'wriR'); ball(hx, hy - 10, 15, { rot: t * 3 });
      const kn = pop(t, tB, 0.35); if (kn > 0) withT(() => { chip('GARETH BATTY', 0, -28, { bg: NAVY, font: AF(38), h: 62, padX: 24 }); chip('OFF-SPINNER · ENGLAND', 0, 30, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 22), h: 40, padX: 16 }); }, { x: 840, y: gy - 500, s: kn }); }
    header(); caption(4, t - 0.1, d - 0.1); },
  /* pitch map: the six to draw level, the four to go past */
  s5: t => { const S = TL.shot('s5'), d = S.dur, six = VR(5, 0.17), tS = six - 0.75, tE = VR(5, 0.25), four = VR(5, 0.69), tF = four - 0.6, tR = VR(5, 0.78), cx = 540, cy = 846, rx = 440, ry = 304, pl = 220; stripes(t * 22); tint('rgba(4,20,14,0.55)');
    const v = t < six ? 374 : t < four ? 380 : 384;
    shake(t, six, 0.3, 14, () => { stand(cx, cy, rx, ry, -1.25, -0.2); groundTop(cx, cy, rx, ry, { pl, pw: 58 });
      tag('STAND', cx + 404, cy - 150, 1, '#8a3b2e', '#fff');
      [[230, 760], [850, 770], [300, 980], [800, 1000], [400, 650], [690, 640], [170, 880], [910, 900], [560, 1092]].forEach(([x, y]) => dot(x, y, NAVY, { r: 12, ring: 'rgba(255,255,255,0.8)' }));
      const yTop = cy - pl / 2 + 36, yBot = cy + pl / 2 - 40; dot(cx + 4, yTop - 6, NAVY, { r: 17, ring: AMB }); tag('BATTY', cx - 86, yTop - 8, 1, NAVY, '#fff');
      /* Lara comes down the pitch for the six, back in the crease for the sweep */
      const out = clamp((t - (tS - 0.45)) / 0.4) * (1 - clamp((t - six) / 0.5)), ly = yBot - 62 * ease('out', out); dot(cx - 2, ly, MAR, { r: 19, ring: AMB }); tag('LARA', cx - 84, ly + 4, 1, MAR, '#fff'); dot(cx, yBot + 54, NAVY, { r: 12, ring: 'rgba(255,255,255,0.8)' });
      const P6 = [cx + 286, cy - 272], P4 = [cx + 372, cy + 176], hit = [cx, ly - 20];
      if (t < tS) ballFly(t, tS - 0.5, 0.5, [cx + 4, yTop], [cx, yBot - 82], { r: 13, n: 3 }); else if (t < six + 0.5) { ballFly(t, tS, 0.75, [cx, yBot - 82], P6, { arc: 90, r: 15, n: 6, e: 'out', keep: true }); }
      if (t > tS) { C.save(); C.setLineDash([10, 12]); C.strokeStyle = 'rgba(255,255,255,0.7)'; C.lineWidth = 4; C.beginPath(); C.moveTo(cx, yBot - 82); const k = clamp((t - tS) / 0.75); C.quadraticCurveTo(lerp(cx, cx + 150, k), lerp(yBot - 82, cy - 260, k), lerp(cx, P6[0], k), lerp(yBot - 82, P6[1], k)); C.stroke(); C.restore(); }
      ring(P6[0], P6[1], t, six); const k6 = pop(t, six, 0.35); if (k6 > 0) withT(() => { circle(0, 0, 54); fillPath(AMB, '#fff', 6); text('6', 0, 5, { font: AF(76), fill: G }); }, { x: P6[0] - 4, y: P6[1] + 4, s: k6, a: 1 - fade(t, tR - 0.1, 0.2) });
      if (t >= tF - 0.5 && t < tF) ballFly(t, tF - 0.5, 0.5, [cx + 4, yTop], [cx + 8, yBot - 14], { r: 13, n: 3 });
      if (t >= tF) { ballFly(t, tF, 0.6, [cx + 8, yBot - 14], P4, { r: 14, n: 6, e: 'out', keep: t < four + 0.4 }); C.save(); C.setLineDash([10, 12]); C.strokeStyle = 'rgba(255,255,255,0.7)'; C.lineWidth = 4; C.beginPath(); C.moveTo(cx + 8, yBot - 14); const k = ease('out', clamp((t - tF) / 0.6)); C.lineTo(lerp(cx + 8, P4[0], k), lerp(yBot - 14, P4[1], k)); C.stroke(); C.restore(); }
      ring(P4[0], P4[1], t, four, '255,255,255'); const k4 = pop(t, four, 0.35); if (k4 > 0) withT(() => { circle(0, 0, 50); fillPath(CR, MAR, 6); text('4', 0, 5, { font: AF(70), fill: MAR }); }, { x: P4[0] - 26, y: P4[1] - 10, s: k4 }); });
    chase(322, v, t, { k: pop(t, 0.08, 0.4), passed: t >= four });
    const ke = pop(t, Math.max(tE, six + 0.1), 0.35) * (1 - fade(t, tF - 0.2, 0.25)); if (ke > 0) withT(() => chip('380 · HAYDEN KE BARABAR!', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 78, padX: 28 }), { x: 470, y: 496, s: ke });
    const kf = pop(t, tF - 0.35, 0.3) * (1 - fade(t, four, 0.2)); if (kf > 0) withT(() => chip('AGLI HI GEND · SWEEP', 0, 0, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28 }), { x: 470, y: 496, s: kf });
    if (t > tR) FX.confetti(t, { t0: tR, n: 90, seed: 5 }); shake(t, tR, 0.3, 12, () => stamp('RECORD PHIR LARA KE NAAM!', 540, 502, t, tR, { col: '#fff', size: 64, r: -0.03, bg: MAR }));
    flash(t, six, 0.2); flash(t, four, 0.16, '255,220,150', 0.4); flash(t, tR, 0.2); header(); caption(5, t - 0.1, d - 0.1); },
  /* 400: the numbers, then the front page */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tS = VR(6, 0.14), tG = VR(6, 0.27), tM = VR(6, 0.47), tP = VR(6, 0.645);
    if (t < tP) { stripes(t * 28); tint('rgba(4,20,14,0.5)'); FX.glow(540, 520, 600, '255,183,3', 0.18 + 0.1 * fade(t, tS)); const kk = clamp((t - 0.1) / (tS - 0.1)), val = t < tS ? Math.min(399, 384 + Math.floor(15 * ease('out', kk) + 0.001)) : 400, kz = t < tS ? 1 : 1 + 0.35 * (1 - ease('expoOut', (t - tS) / 0.4));
      chip(t < tS ? 'EK AUR RUN…' : 'TEST CRICKET KA PEHLA 400', 540, 256, { bg: t < tS ? CR : RED, fg: t < tS ? G : '#fff', font: AF(48), h: 84, padX: 32, a: fade(t, 0.1) });
      shake(t, tS, 0.35, 16, () => withT(() => { text(String(val), t < tS ? 0 : -36, 0, { font: AF(330), fill: t < tS ? CR : AMB, shadow: 'rgba(0,0,0,0.4)' }); if (t >= tS) text('*', 272, -84, { font: AF(176), fill: CR }); }, { x: 650, y: 556, s: kz }));
      shadow(170, 1198, 100); if (t < tS) striker(LARA, t, 170, 1194, 0.74, clamp((t - tS + 0.3) / 0.2), 1.25, 0.3); else salute(LARA, t, 170, 1194, 0.74, { yaw: 0.25, hop: 12 });
      statCard(520, 850, '582', 'GENDEIN', pop(t, tG, 0.4), { w: 330 }); statCard(860, 850, '43', 'CHAUKE', pop(t, tG + 0.3, 0.4), { w: 290 });
      statCard(860, 1044, '4', 'CHHAKKE', pop(t, tG + 0.6, 0.4), { w: 290 }); card(pop(t, tM, 0.4), 520, 1044, 330, 170, () => { text('778', 0, -26, { font: AF(84), fill: AMB }); text('MINUTE', 0, 30, { font: IF(800, 24), fill: CR, ls: 3 }); text('QAREEB 13 GHANTE', 0, 62, { font: IF(800, 19), fill: TAN, ls: 1 }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 });
      if (t > tS) FX.confetti(t, { t0: tS, n: 80, seed: 11 }); flash(t, tS, 0.25); }
    else { stripes(t * 22); tint('rgba(4,20,14,0.5)'); FX.glow(540, 620, 620, '123,30,43', 0.3); FX.confetti(t, { t0: tP, n: 100, seed: 8 });
      paper(t, tP, { y: 560, mast: 'KAHANI TIMES', date: "ST JOHN'S · 12 APRIL 2004", head: ['LARA 400*', 'RECORD WAPAS!'], sub: 'KHOYA RECORD WAPAS PAANE WALE PEHLE BALLEBAAZ', hsize: 104, rot: -0.03, w: 900 });
      card(pop(t, tP + 0.5), 540, 972, 940, 200, () => { text('WEST INDIES 751/5 DECLARED', 0, -48, { font: AF(56), fill: CR }); C.fillStyle = '#22322b'; C.fillRect(-430, -2, 860, 3); text('RIDLEY JACOBS 107* · SAJHEDARI 282', 0, 34, { font: IF(800, 28), fill: AMB, ls: 1 }); text('MATCH DRAW · SERIES ENGLAND 3–0', 0, 74, { font: IF(800, 22), fill: TAN, ls: 2 }); }, { bg: '#0b1410', stroke: MAR, lw: 6 }); flash(t, tP, 0.22); }
    header(); caption(6, t - 0.1, d - 0.1); },
  /* 22 years on: the three highest scores, and the empty place above them */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, tQ = va + (tEnd - va) * 0.456; stripes(t * 30); tint('rgba(4,20,14,0.45)'); FX.glow(540, 760, 520, '255,183,3', 0.14);
    title2('22 SAAL BAAD BHI', 'RECORD QAYAM!', 300, t, 0.05, { sa: 84, sb: 112, gap: 104 });
    const bar = (y, v, name, k, col, fg) => { if (k <= 0) return; const e = ease('out', clamp(k)), w = (150 + (v - 370) * 23.6) * e + 60; rr(90, y, 900, 96, 16); fillPath('rgba(5,24,17,0.8)'); rr(90, y, Math.min(900, w), 96, 16); fillPath(col); text(name, 116, y + 50, { font: IF(900, 30), fill: fg, align: 'left' }); text(v === 400 ? '400*' : String(v), 968, y + 52, { font: AF(64), fill: v === 400 ? G : CR, align: 'right' }); };
    const kq = fade(t, tQ, 0.3); if (kq > 0) { C.save(); C.globalAlpha = kq * (0.7 + 0.3 * Math.sin(t * 7)); C.setLineDash([16, 12]); rr(90, 520, 900, 96, 16); C.strokeStyle = AMB; C.lineWidth = 5; C.stroke(); C.restore(); text('401 ?', 540, 571, { font: AF(64), fill: AMB, a: kq }); }
    bar(640, 400, 'BRIAN LARA · 2004', (t - 0.3) / 0.6, AMB, G); bar(760, 380, 'MATTHEW HAYDEN · 2003', (t - 0.55) / 0.6, BGREEN, '#fff'); bar(880, 375, 'BRIAN LARA · 1994', (t - 0.8) / 0.6, MAR, '#fff');
    chip('TEST CRICKET KE 3 SABSE BADE SCORE', 540, 1016, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 25), h: 48, a: fade(t, 1.2) });
    const kc = pop(t, tQ + 0.15, 0.4); if (kc > 0) withT(() => chip('KYA KOI TOD PAAYEGA?', 0, 0, { bg: CR, fg: G, font: AF(50), h: 86, padX: 32 }), { x: 540, y: 1112, s: kc }); },
    { q: 'KYA YEH RECORD TOOTEGA?', next: 'KUMBLE · TOOTA JABDA' }),
};
window.drawCover = () => { coverBase('400 NOT OUT', 'LARA KA RECORD', 'ANTIGUA 2004 · AAJ TAK NAHI TOOTA', { s1: 124, s2: 112, band: MAR, c1: '#fff', c2: AMB });
  FX.glow(560, 1120, 760, '255,183,3', 0.24); FX.speedLines(0, { cx: 560, cy: 1120, n: 40, a: 0.1, inner: 400 });
  const gy = 1610; shadow(300, gy + 6, 230); salute(LARA, 0.3, 300, gy, 1.62, { yaw: 0.22 });
  withT(() => { text('400', -30, 0, { font: AF(300), fill: AMB, shadow: 'rgba(0,0,0,0.45)' }); text('*', 226, -78, { font: AF(156), fill: CR }); }, { x: 752, y: 800, r: -0.03 });
  withT(() => chip('375 → 380 → 400*', 0, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(54), h: 90, padX: 32 }), { x: 780, y: 1110 });
  withT(() => chip('22 SAAL SE NO. 1', 0, 0, { bg: RED, font: AF(50), h: 86, padX: 30 }), { x: 800, y: 1232, r: -0.04 });
  rr(280, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.86)'); coverFoot(); };
ckBoot();
