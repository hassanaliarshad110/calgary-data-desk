/* CRICKET KAHANI — Legends: Anil Kumble bowls with a broken jaw (West Indies v India, 4th Test, Antigua, May 2002). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const MAR = '#7b1e2b', BLUE = '#1f4fa3', NAVY = '#0a1a2a', XR = '#7fd4ee', BAND = '#f7f4ea', BANDL = '#b9b29c';
/* stylised figures in whites: India with a blue helmet, West Indies with a maroon cap (a drawing choice) */
const KUM = person({ name: 'Kumble', height: 452, skin: '#a8714c', hair: { style: 'short', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b' });
const DIL = kitOf(WHITE, MAR, { name: 'Dillon', height: 470, skin: '#5a3824', hair: { style: 'short', color: '#0e0906' } });
const LARA = person({ name: 'Lara', height: 424, skin: '#7a4a2c', hair: { style: 'short', color: '#120c08' } });
const UMP = person({ name: 'Umpire', height: 440, build: 'chubby', skin: '#e6b999', hair: { style: 'short', color: '#5f5f5f' }, top: { type: 'shirt', color: '#fbfaf5', sleeve: 'long' }, bottom: { type: 'pants', color: '#20242a' }, shoes: '#f2f2f2', hat: { type: 'cap', color: '#d9c9a0' } });

/* ---------- this episode's own drawing ---------- */
function shadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function tag(str, x, y, a = 1, bg = 'rgba(5,24,17,0.9)', fg = CR, size = 23) { chip(str, x, y, { bg, fg, font: IF(900, size), h: size + 20, padX: 18, a }); }
function topShade(h = 520, a = 0.5) { C.fillStyle = grad(0, 0, 0, h, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, h); }
function headOf(spec, p, x, gy, sc) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'); return [hx, hy, solve(spec, p).hr * sc]; }
/* the strapping: one band round the forehead and the back of the head, one over the crown and under the jaw */
function bandage(hx, hy, r, yaw = 0, a = 1) { if (a <= 0) return; C.save(); C.globalAlpha *= a; C.translate(hx, hy); const cy = Math.abs(Math.cos(yaw)), lw = r * 0.19, ol = Math.max(2, r * 0.045);
  if (cy > 0.5) { const ex = -Math.sin(yaw) * r * 0.3, rx = r * (0.16 + 0.74 * cy), ry = r * 1.06; C.beginPath(); C.ellipse(ex, r * 0.04, rx, ry, 0, 0, TAU); C.strokeStyle = BANDL; C.lineWidth = lw + ol * 2; C.stroke(); C.beginPath(); C.ellipse(ex, r * 0.04, rx, ry, 0, 0, TAU); C.strokeStyle = BAND; C.lineWidth = lw; C.stroke(); }
  else { const ex = -Math.sign(Math.sin(yaw)) * r * 0.3; rr(ex - lw * 0.6, -r * 1.08, lw * 1.2, r * 2.16, lw * 0.5); fillPath(BAND, BANDL, ol); }
  rr(-r * 1.0, -r * 0.62, r * 2.0, r * 0.27, r * 0.1); fillPath(BAND, BANDL, ol); C.strokeStyle = 'rgba(185,178,156,0.8)'; C.lineWidth = Math.max(1, ol * 0.6); C.beginPath(); C.moveTo(-r * 0.92, -r * 0.485); C.lineTo(r * 0.92, -r * 0.485); C.stroke(); C.restore(); }
/* batting helmet with a grille, facing dir (1 = right, -1 = left, 0 = towards us) */
function helmet(hx, hy, r, dir, col = BLUE) { C.save(); C.translate(hx, hy); const dk = shade(col, -0.35);
  if (dir) { rr(dir > 0 ? -r * 1.12 : r * 0.5, -r * 0.3, r * 0.62, r * 0.62, r * 0.22); fillPath(col, dk, 4); }
  C.beginPath(); C.arc(0, -r * 0.16, r * 1.12, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  if (dir) { rr(dir > 0 ? r * 0.5 : -r * 1.5, -r * 0.3, r * 1.0, r * 0.17, r * 0.08); fillPath(dk, null); C.strokeStyle = '#d7dde2'; C.lineWidth = Math.max(3, r * 0.07); C.lineCap = 'round';
    for (const k of [0.12, 0.42, 0.72]) { C.beginPath(); C.moveTo(dir * r * 0.3, r * k); C.lineTo(dir * r * 1.2, r * k); C.stroke(); } C.beginPath(); C.moveTo(dir * r * 1.2, -r * 0.1); C.lineTo(dir * r * 1.2, r * 0.76); C.stroke(); }
  else { rr(-r * 0.95, -r * 0.3, r * 1.9, r * 0.17, r * 0.08); fillPath(dk, null); C.strokeStyle = '#d7dde2'; C.lineWidth = Math.max(3, r * 0.07); for (const k of [0.5, 0.72, 0.94]) { C.beginPath(); C.moveTo(-r * 0.78, r * k); C.lineTo(r * 0.78, r * k); C.stroke(); } for (const sx of [-0.78, 0.78]) { C.beginPath(); C.moveTo(r * sx, -r * 0.1); C.lineTo(r * sx, r * 0.94); C.stroke(); } }
  C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-r * 0.35, -r * 0.82, r * 0.3, r * 0.12, -0.4, 0, TAU); C.fill(); C.restore(); }
/* batter in the stance with a bat; sw = swing, lift = backlift, rec = knocked back by the blow */
function batter(spec, t, x, gy, sc, { sw = 0, lift = 0.2, yaw = -1.25, helm = BLUE, rec = 0, expr = null } = {}) { const p = battingPose(t, sw, 0, yaw), dir = yaw > 0 ? 1 : -1; if (rec) { p.lean -= 0.34 * rec; p.head.pitch = -0.4 * rec; p.face.expr = 'scared'; } if (expr) p.face.expr = expr;
  drawChar(spec, p, x, gy, sc, { t }); const [bx, by] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(bx, by, dir * (-0.35 + 1.35 * lift - 2.3 * sw + 0.5 * rec), sc * 1.05); const H = headOf(spec, p, x, gy, sc); if (helm) helmet(H[0], H[1], H[2], dir, helm); return H; }
/* a Test ground from the side: roofed stand, crowd, plain boards, grass, the pitch strip. dusk = the evening session */
function sideField(t, { y0 = 560, rows = 5, gy = 1090, seed = 5, dusk = false } = {}) { daySky(...(dusk ? ['#5f79b8', '#f6b574'] : ['#7ec8ee', '#fbeecb'])); if (dusk) FX.glow(170, y0 - 150, 380, '255,190,110', 0.7); else FX.glow(880, 310, 300, '255,244,200', 0.45);
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180; C.fillStyle = '#8d8674'; C.fillRect(x, y0 - 190, 6, 100); C.beginPath(); C.moveTo(x + 6, y0 - 188); C.lineTo(x + 66 + Math.sin(t * 3 + i) * 5, y0 - 172); C.lineTo(x + 6, y0 - 154); C.closePath(); fillPath([AMB, MAR, CR, '#2e6b3f', BLUE, AMB][i]); }
  rr(-20, y0 - 104, 1120, 38, 8); fillPath('#d9d2c0', '#8d8674', 4); for (let x = 50; x < 1080; x += 245) { C.fillStyle = '#8d8674'; C.fillRect(x, y0 - 68, 12, 44); }
  dayCrowd(y0, rows, t, seed, 1, ['#c9a27a', '#e8e1d0', '#7b1e2b', '#d9c27a', '#3b6b8a', '#2e6b3f', '#f0b23c']); const by = y0 + rows * 40 + 10;
  ['#e9d9ae', '#7b1e2b', '#e9d9ae', '#2e6b3f', '#e9d9ae', '#1f4fa3'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, by, 180, 30); });
  C.fillStyle = GRASS; C.fillRect(0, by + 30, 1080, 1920 - by - 30); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, by + 30 + i * 56, 1080, 56); }
  C.fillStyle = PITCH; C.fillRect(0, gy, 1080, 116); C.fillStyle = 'rgba(255,255,255,0.85)'; C.fillRect(0, gy + 2, 1080, 3);
  if (dusk) tint('rgba(240,120,50,0.13)'); }
function wideField(t, { y0 = 700, rows = 5, seed = 12 } = {}) { daySky('#7ec8ee', '#fbeecb'); FX.glow(880, 300, 300, '255,244,200', 0.45);
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180; C.fillStyle = '#8d8674'; C.fillRect(x, y0 - 190, 6, 100); C.beginPath(); C.moveTo(x + 6, y0 - 188); C.lineTo(x + 66 + Math.sin(t * 3 + i) * 5, y0 - 172); C.lineTo(x + 6, y0 - 154); C.closePath(); fillPath([AMB, MAR, CR, '#2e6b3f', BLUE, AMB][i]); }
  rr(-20, y0 - 104, 1120, 38, 8); fillPath('#d9d2c0', '#8d8674', 4); for (let x = 50; x < 1080; x += 245) { C.fillStyle = '#8d8674'; C.fillRect(x, y0 - 68, 12, 44); }
  dayCrowd(y0, rows, t, seed, 1, ['#c9a27a', '#e8e1d0', '#7b1e2b', '#d9c27a', '#3b6b8a', '#2e6b3f', '#f0b23c']); const gy = y0 + rows * 40 + 10;
  ['#e9d9ae', '#7b1e2b', '#e9d9ae', '#2e6b3f', '#e9d9ae', '#1f4fa3'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, gy, 180, 26); });
  C.fillStyle = GRASS; C.fillRect(0, gy + 26, 1080, 1920 - gy - 26); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, gy + 26 + i * 60, 1080, 60); }
  C.beginPath(); C.moveTo(490, gy + 60); C.lineTo(590, gy + 60); C.lineTo(680, gy + 520); C.lineTo(400, gy + 520); C.closePath(); fillPath(PITCH); stumps(t, 1e9, 529, gy + 66, 0.22); return gy; }
function ring(x, y, t, t0, col = '255,220,150', sz = 110) { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; circle(x, y, 20 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); }
function statCell(x, y, big, lab, k, { w = 200, hi = false } = {}) { card(k, x, y, w, 150, () => { text(lab, 0, -46, { font: IF(800, 22), fill: TAN, ls: 3 }); text(big, 0, 22, { font: AF(84), fill: hi ? AMB : CR }); }, { bg: '#0b1410', stroke: hi ? AMB : '#2a3a33', lw: hi ? 7 : 5 }); }
/* a jaw on an X-ray plate, with the break flashing */
function xray(x, y, k, t, t0) { if (k <= 0) return; withT(() => { rr(-270, -250, 540, 500, 26); fillPath(NAVY, XR, 6); text('X-RAY', -236, -210, { font: IF(900, 26), fill: XR, align: 'left', ls: 6 }); text('JABDA', 236, -210, { font: IF(900, 26), fill: 'rgba(127,212,238,0.6)', align: 'right', ls: 6 });
  C.strokeStyle = XR; C.lineWidth = 9; C.lineCap = 'round'; C.lineJoin = 'round'; C.globalAlpha = 0.9;
  C.beginPath(); C.arc(-10, -50, 138, Math.PI * 0.82, Math.PI * 2.18); C.stroke();                                       /* skull */
  C.beginPath(); C.moveTo(114, 30); C.quadraticCurveTo(150, 60, 132, 96); C.lineTo(96, 104); C.stroke();                 /* nose and upper jaw */
  circle(52, -30, 30); C.stroke();
  C.beginPath(); C.moveTo(-104, 44); C.lineTo(-92, 150); C.quadraticCurveTo(-60, 196, 20, 198); C.quadraticCurveTo(96, 198, 118, 150); C.lineTo(100, 122); C.lineTo(-30, 128); C.lineTo(-52, 56); C.stroke(); /* lower jaw */
  C.lineWidth = 5; for (let i = 0; i < 6; i++) { C.beginPath(); C.moveTo(-14 + i * 20, 104); C.lineTo(-14 + i * 20, 126); C.stroke(); } C.globalAlpha = 1;
  const u = t - t0; if (u > 0) { const pulse = 0.65 + 0.35 * Math.sin(u * 12); C.strokeStyle = `rgba(255,70,70,${pulse})`; C.lineWidth = 10; C.beginPath(); C.moveTo(-34, 122); C.lineTo(-48, 146); C.lineTo(-26, 160); C.lineTo(-44, 198); C.stroke(); circle(-38, 158, 58 + 8 * Math.sin(u * 12)); C.strokeStyle = `rgba(255,70,70,${0.8 * pulse})`; C.lineWidth = 6; C.stroke(); } }, { x, y, s: k }); }
function plane(x, y, r, s = 1) { withT(() => { C.beginPath(); C.moveTo(34, 0); C.lineTo(-22, -9); C.lineTo(-30, -24); C.lineTo(-38, -24); C.lineTo(-34, -7); C.lineTo(-34, 7); C.lineTo(-38, 24); C.lineTo(-30, 24); C.lineTo(-22, 9); C.closePath(); fillPath(CR, G, 3); C.beginPath(); C.moveTo(4, -4); C.lineTo(-10, -34); C.lineTo(-18, -34); C.lineTo(-10, -4); C.closePath(); fillPath(CR, G, 3); C.beginPath(); C.moveTo(4, 4); C.lineTo(-10, 34); C.lineTo(-18, 34); C.lineTo(-10, 4); C.closePath(); fillPath(CR, G, 3); }, { x, y, r, s }); }

const DRAW_FN = {
  /* hook: the broken jaw, the strapping, 14 overs */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, 0.225), tC = VR(0, 0.47), tN = VR(0, 0.66); stripes(t * 30); tint('rgba(4,20,14,0.55)'); FX.glow(310, 800, 600, '179,32,42', 0.28); FX.speedLines(t, { cx: 310, cy: 760, n: 40, a: 0.08, inner: 430 });
    const sc = 3.0, gy = groundForHead(KUM, 760, sc), p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.28; p.face.expr = 'determined'; C.save(); C.beginPath(); C.rect(0, 0, 1080, 1318); C.clip(); drawChar(KUM, p, 300, gy, sc, { t }); C.restore(); const [hx, hy, r] = headOf(KUM, p, 300, gy, sc);
    if (t < tB + 0.2) { const pu = 0.6 + 0.4 * Math.sin(t * 11), a = 1 - fade(t, tB - 0.1, 0.3); circle(hx + r * 0.38, hy + r * 0.72, r * 0.36 + 6 * pu); C.strokeStyle = `rgba(255,60,60,${0.9 * a * pu})`; C.lineWidth = 9; C.stroke(); C.strokeStyle = `rgba(255,60,60,${a})`; C.lineWidth = 7; C.beginPath(); C.moveTo(hx + r * 0.2, hy + r * 0.52); C.lineTo(hx + r * 0.46, hy + r * 0.7); C.lineTo(hx + r * 0.28, hy + r * 0.82); C.lineTo(hx + r * 0.5, hy + r * 0.98); C.stroke(); }
    bandage(hx, hy, r, p.yaw, fade(t, tB - 0.1, 0.3));
    shake(t, 0.05, 0.35, 14, () => stamp('TOOTA JABDA', 690, 300, t, 0.05, { col: '#fff', size: 112, r: -0.05, bg: RED }));
    const kb = pop(t, tB, 0.4); if (kb > 0) withT(() => chip('CHEHRE PAR PATTIYAN', 0, 0, { bg: CR, fg: G, font: AF(48), h: 82, padX: 30 }), { x: 770, y: 458, s: kb });
    const kc = pop(t, tC, 0.4); if (kc > 0) withT(() => text('PHIR BHI', 0, 0, { font: AF(92), fill: '#fff', shadow: 'rgba(0,0,0,0.45)' }), { x: 810, y: 600, s: kc });
    const kn = pop(t, tN, 0.4); shake(t, tN, 0.35, 16, () => { if (kn > 0) withT(() => { text('14', 0, 0, { font: AF(330), fill: AMB, shadow: 'rgba(0,0,0,0.45)' }); }, { x: 810, y: 846, s: kn }); });
    chip('OVER · LAGATAAR', 810, 1076, { bg: RED, fg: '#fff', font: AF(52), h: 86, padX: 30, a: fade(t, tN + 0.25) });
    tag('ANIL KUMBLE · ANTIGUA 2002', 300, 1216, fade(t, 0.3), 'rgba(5,24,17,0.92)', CR, 25);
    flash(t, 0.05, 0.2); flash(t, tN, 0.2); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: Antigua, May 2002 */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, 0.32), tB = VR(1, 0.74); wideField(t, { y0: 700, rows: 5, seed: 12 }); topShade(640, 0.5);
    dateCard('MAY 2002', 'ANTIGUA RECREATION GROUND', "ST JOHN'S · ANTIGUA", t, { y: 350, t0: 0.1, t1: 0.5, size: 124 });
    vsChips('WEST INDIES', MAR, 'BHARAT', BLUE, 678, pop(t, tA, 0.4), { mid: CR });
    chip('CHAUTHA TEST · 10–14 MAY 2002', 540, 768, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 27), h: 52, a: fade(t, tA + 0.4) });
    shake(t, tB, 0.25, 8, () => card(pop(t, tB, 0.45), 540, 950, 860, 200, () => { text('5 TEST KI SERIES', 0, -62, { font: IF(800, 26), fill: TAN, ls: 4 }); text('WEST INDIES', -232, 20, { font: AF(56), fill: CR }); text('1 – 1', 0, 18, { font: AF(96), fill: AMB }); text('BHARAT', 218, 20, { font: AF(56), fill: CR }); text('BARABAR', 0, 76, { font: IF(900, 22), fill: AMB, ls: 6 }); }, { bg: '#0b1410', stroke: AMB, lw: 6 }));
    header(); caption(1, t - 0.1, d - 0.1); },
  /* side-on: Kumble at No. 7, Dillon's rising ball */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tP = VR(2, 0.49), tH = VR(2, 0.9), tR = tH - 0.5, gy = 1086, kx = 800, sc = 0.9; shake(t, tH, 0.4, 18, () => { sideField(t, { gy, y0: 566, seed: 5 }); topShade(520, 0.45);
    stumps(t, 1e9, 936, gy + 6, 0.62);
    /* Kumble walks out, then takes guard */
    const kw = clamp((t - 0.1) / (tP - 0.5)), x = lerp(1190, kx, ease('out', kw)), rec = clamp((t - tH) / 0.14); shadow(x, gy + 6, 100); let H;
    if (kw < 1) { const p = MOVES.walk(t, { yaw: -Math.PI / 2, speed: 1.15 }); drawChar(KUM, p, x, gy, sc, { t }); const [bx, by] = jointPos(KUM, p, x, gy, sc, 'wriR'); bat(bx, by, 0.3, sc); H = headOf(KUM, p, x, gy, sc); helmet(H[0], H[1], H[2], -1); }
    else H = batter(KUM, t, x, gy, sc, { lift: 0.25 + 0.1 * Math.sin(t * 3), rec });
    /* Dillon runs in from the left */
    const kr = clamp((t - (tP + 0.1)) / (tR - tP - 0.1)), dx = lerp(-120, 250, kr); if (t > tP) { shadow(dx, gy + 6, 100); const p = t < tR + 0.5 ? bowlPose(t, kr, 1.25) : MOVES.idle(t, { seed: 4 }); if (t >= tR + 0.5) p.yaw = 1.2; drawChar(DIL, p, dx, gy, 0.94, { t }); }
    /* the ball: short, then climbing at the jaw */
    const jaw = [H[0] - H[2] * 0.55, H[1] + H[2] * 0.6], rel = [300, gy - 470], bnc = [545, gy - 4];
    if (t >= tR && t < tH) { const u = (t - tR) / (tH - tR), kb = 0.52, pos = q => q < kb ? [lerp(rel[0], bnc[0], q / kb), lerp(rel[1], bnc[1], (q / kb) ** 1.4)] : [lerp(bnc[0], jaw[0], (q - kb) / (1 - kb)), lerp(bnc[1], jaw[1], (q - kb) / (1 - kb))];
      for (let j = 5; j >= 1; j--) { const q = pos(Math.max(0, u - j * 0.04)); C.globalAlpha = 0.12; ball(q[0], q[1], 17); } C.globalAlpha = 1; const q = pos(u); ball(q[0], q[1], 17, { rot: t * 24 }); if (u > kb && u < kb + 0.12) FX.dust(t, { x: bnc[0], y: gy + 4, t0: tR + kb * (tH - tR), n: 10, size: 0.4 }); }
    if (t >= tH) { const u = t - tH; ball(jaw[0] - 240 * u, jaw[1] - 520 * u + 900 * u * u, 17, { rot: t * 20 }); FX.impactStar(t, { x: jaw[0] - 30, y: jaw[1] + 6, t0: tH, size: 0.42, word: '' }); ring(jaw[0], jaw[1], t, tH, '255,90,90', 150); } });
    const kn = pop(t, Math.max(0.5, tP - 0.9), 0.35); if (kn > 0) withT(() => { chip('ANIL KUMBLE', 0, -30, { bg: BLUE, font: AF(40), h: 64, padX: 24 }); chip('NUMBER 7 · BHARAT', 0, 30, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 42, padX: 16 }); }, { x: 800, y: 500, s: kn });
    const kd = pop(t, tP + 0.25, 0.35); if (kd > 0) withT(() => { chip('MERVYN DILLON', 0, -30, { bg: MAR, font: AF(40), h: 64, padX: 24 }); chip('TEZ GENDBAAZ · WEST INDIES', 0, 30, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 42, padX: 16 }); }, { x: 280, y: 500, s: kd });
    chip('BHARAT KI PEHLI PAARI', 540, 276, { bg: CR, fg: G, font: AF(46), h: 78, padX: 30, a: fade(t, 0.1) * (1 - fade(t, tH - 0.1, 0.15)) });
    shake(t, tH, 0.3, 12, () => stamp('SEEDHE JABDE PAR!', 540, 290, t, tH, { col: '#fff', size: 86, r: -0.03, bg: RED }));
    flash(t, tH, 0.22, '255,230,230', 0.75); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up: blood, he bats on; then the X-ray and the flight home */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tB = VR(3, 0.21), tC = VR(3, 0.38), tX = VR(3, 0.55), tD = VR(3, 0.69); stripes(t * 22, true); tint('rgba(4,20,14,0.55)'); FX.glow(250, 640, 480, t < tC ? '179,32,42' : '63,182,217', 0.22);
    const sc = 2.5, gy = groundForHead(KUM, 620, sc), p = MOVES.idle(t, { seed: 7 }); p.yaw = 0.4; p.face.expr = 'determined'; p.head.pitch = t < tB ? 0.16 : 0; C.save(); C.beginPath(); C.rect(0, 0, 1080, 1140); C.clip(); drawChar(KUM, p, 236, gy, sc, { t }); C.restore(); const [hx, hy, r] = headOf(KUM, p, 236, gy, sc); helmet(hx, hy, r, 0);
    if (t < tB + 0.4) for (let i = 0; i < 6; i++) { const u = (t - 0.12 - i * 0.07) / 0.7; if (u > 0 && u < 1) { circle(hx + r * 0.5 + (90 + i * 26) * u, hy + r * 0.8 + (40 + i * 12) * u + 300 * u * u, 9 - i * 0.7); fillPath(`rgba(200,30,40,${1 - u})`); } }
    const a1 = 1 - fade(t, tC - 0.02, 0.22);
    if (a1 > 0) { C.save(); C.globalAlpha = a1; stamp('KHOON THOOKA…', 720, 330, t, 0.12, { col: '#fff', size: 84, r: -0.04, bg: DRED });
      const kb = pop(t, tB, 0.4); if (kb > 0) withT(() => chip('…PHIR BHI KHELTE RAHE', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 80, padX: 28 }), { x: 730, y: 496, s: kb });
      card(pop(t, tB + 0.12, 0.4), 730, 690, 500, 230, () => { text('4', -130, 8, { font: AF(190), fill: AMB }); text('OVER AUR', 70, -34, { font: AF(62), fill: CR }); text('BATTING', 70, 38, { font: AF(62), fill: CR }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 });
      chip('A KUMBLE  c CHANDERPAUL  b DILLON  6 (17)', 730, 862, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 22), h: 46, padX: 18, a: fade(t, tB + 0.4) }); C.restore(); }
    xray(750, 640, pop(t, tC + 0.15, 0.45), t, tX - 0.1);
    shake(t, tX, 0.3, 12, () => stamp('JABDE MEIN FRACTURE', 640, 300, t, tX, { col: '#fff', size: 72, r: -0.03, bg: RED }));
    const kd = pop(t, tD, 0.45); card(kd, 540, 1016, 960, 150, () => { text('SURGERY KE LIYE BHARAT WAPSI TAY', 0, -34, { font: AF(44), fill: CR }); const kk = clamp((t - tD - 0.3) / 1.4), x0 = -330, x1 = 330;
      C.setLineDash([12, 12]); C.strokeStyle = 'rgba(244,236,216,0.6)'; C.lineWidth = 4; C.beginPath(); C.moveTo(x0, 36); C.lineTo(x1, 36); C.stroke(); C.setLineDash([]); circle(x0, 36, 10); fillPath(MAR, '#fff', 3); circle(x1, 36, 10); fillPath(BLUE, '#fff', 3);
      text('ANTIGUA', x0 - 22, 38, { font: IF(900, 22), fill: TAN, align: 'right', ls: 2 }); text('BHARAT', x1 + 22, 38, { font: IF(900, 22), fill: TAN, align: 'left', ls: 2 }); plane(lerp(x0 + 30, x1 - 30, ease('inOut', kk)), 36, 0, 0.8); }, { bg: '#0b1410', stroke: AMB, lw: 6 });
    flash(t, tX, 0.2); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map: Tendulkar turning it; and in the dressing room, Kumble has seen enough */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tB = VR(4, 0.17), tC = VR(4, 0.5), tQ = VR(4, 0.8), cx = 540, cy = 606, rx = 410, ry = 262, pl = 220; stripes(t * 22); tint('rgba(40,18,6,0.5)'); FX.glow(150, 330, 460, '255,170,90', 0.3);
    const kd = pop(t, 0.1, 0.4); if (kd > 0) withT(() => chip('TEESRA DIN · 12 MAY 2002 · SHAAM', 0, 0, { bg: CR, fg: G, font: AF(46), h: 80, padX: 30 }), { x: 540, y: 268, s: kd });
    groundTop(cx, cy, rx, ry, { pl, pw: 58 }); tint('rgba(240,120,50,0.10)');
    [[250, 560], [830, 570], [320, 730], [790, 740], [420, 440], [680, 430], [190, 660], [890, 650]].forEach(([x, y]) => dot(x, y, BLUE, { r: 12, ring: 'rgba(255,255,255,0.8)' }));
    const yTop = cy - pl / 2 + 36, yBot = cy + pl / 2 - 40; dot(cx - 6, yTop - 10, BLUE, { r: 17, ring: AMB }); dot(cx + 2, yBot + 6, MAR, { r: 17, ring: '#fff' }); dot(cx - 4, yBot + 62, BLUE, { r: 12, ring: 'rgba(255,255,255,0.8)' }); dot(cx + 44, yBot + 54, BLUE, { r: 12, ring: 'rgba(255,255,255,0.8)' });
    tag('SACHIN TENDULKAR', cx - 150, yTop - 12, fade(t, tB - 0.1), BLUE, '#fff'); tag('BALLEBAAZ', cx + 108, yBot + 4, fade(t, tB), MAR, '#fff', 20);
    /* each ball pitches and turns away past the bat */
    if (t > tB) { const per = 1.5, ph = ((t - tB) % per) / per, pit = [cx + 6, yBot - 62], end = [cx + 62, yBot + 40], a = [cx - 4, yTop + 4];
      const u1 = clamp(ph / 0.42), u2 = clamp((ph - 0.42) / 0.3); C.save(); C.setLineDash([8, 10]); C.strokeStyle = 'rgba(255,255,255,0.85)'; C.lineWidth = 4; C.beginPath(); C.moveTo(a[0], a[1]); C.lineTo(lerp(a[0], pit[0], u1), lerp(a[1], pit[1], u1)); if (u2 > 0) C.lineTo(lerp(pit[0], end[0], u2), lerp(pit[1], end[1], u2)); C.stroke(); C.restore();
      const bp = u2 > 0 ? [lerp(pit[0], end[0], u2), lerp(pit[1], end[1], u2)] : [lerp(a[0], pit[0], u1), lerp(a[1], pit[1], u1)]; if (ph < 0.78) ball(bp[0], bp[1], 11, { rot: t * 30 }); if (u1 >= 1 && ph < 0.6) { circle(pit[0], pit[1], 8 + 40 * (ph - 0.42) / 0.18); C.strokeStyle = `rgba(255,183,3,${1 - (ph - 0.42) / 0.18})`; C.lineWidth = 5; C.stroke(); } }
    const kt = pop(t, tB + 0.75, 0.35); if (kt > 0) withT(() => { chip('GEND GHOOM RAHI HAI!', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 76, padX: 28 }); }, { x: 760, y: 420, s: kt, r: -0.04 });
    /* the dressing room */
    const kc = pop(t, tC, 0.45); if (kc > 0) withT(() => { rr(-480, -106, 960, 212, 24); fillPath('#0b1410', AMB, 6); C.save(); rr(-470, -96, 300, 192, 18); C.clip(); C.fillStyle = '#23342c'; C.fillRect(-470, -96, 300, 192); C.fillStyle = '#31463c'; for (let i = 0; i < 4; i++) C.fillRect(-470 + i * 80, -96, 6, 192);
      const sc = 0.78, gy2 = groundForHead(KUM, -22, sc), p = MOVES.talk(t, { seed: 5, yaw: 0.45, intensity: t > tQ - 0.3 ? 1 : 0.2 }); p.face.expr = 'determined'; drawChar(KUM, p, -320, gy2, sc, { t }); const [hx, hy, r] = headOf(KUM, p, -320, gy2, sc); bandage(hx, hy, r, 0.45); C.restore();
      text('DRESSING ROOM', -150, -72, { font: IF(900, 20), fill: TAN, align: 'left', ls: 4 }); text('KUMBLE NE PHYSIO ANDREW LEIPUS SE KAHA:', -150, -38, { font: IF(800, 23), fill: CR, align: 'left' });
      const kq = pop(t, tQ, 0.35); if (kq > 0) withT(() => { rr(-306, -52, 612, 104, 30); fillPath(CR, RED, 6); text('“MUJHE MAIDAAN PAR', 0, -20, { font: AF(40), fill: RED }); text('LE CHALO!”', 0, 26, { font: AF(44), fill: RED }); }, { x: 158, y: 36, s: kq }); }, { x: 540, y: 986, s: kc });
    flash(t, tQ, 0.16, '255,220,150', 0.35); header(); caption(4, t - 0.1, d - 0.1); },
  /* the evening session: strapped up, 14 overs on the trot */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tO = VR(5, 0.5), tE = VR(5, 0.78), tF = VR(5, 0.82), gy = 1096, sc = 0.9; sideField(t, { gy, y0: 600, rows: 4, seed: 23, dusk: true }); topShade(600, 0.55);
    stumps(t, 1e9, 150, gy + 6, 0.62);
    const kw = clamp((t - 0.1) / (tO - 0.45)), x = lerp(1190, 400, ease('out', kw)); shadow(x, gy + 6, 100); let H, p;
    if (kw < 1) { p = MOVES.walk(t, { yaw: -Math.PI / 2, speed: 1.1 }); p.face.expr = 'determined'; drawChar(KUM, p, x, gy, sc, { t }); const [bx, by] = jointPos(KUM, p, x, gy, sc, 'wriR'); ball(bx, by + 8, 13); H = headOf(KUM, p, x, gy, sc); bandage(H[0], H[1], H[2], -1.3); }
    else { const per = 0.62, n = Math.floor((t - tO) / per), ph = t < tO ? 0 : ((t - tO) % per) / per, live = t >= tO && t < tE + 0.3; p = live ? bowlPose(t, 0.5 + 0.5 * clamp(ph / 0.55), 1.25) : MOVES.idle(t, { seed: 3 }); if (!live) p.yaw = 1.1; p.face.expr = 'determined'; drawChar(KUM, p, x, gy, sc, { t }); H = headOf(KUM, p, x, gy, sc); bandage(H[0], H[1], H[2], 1.3);
      if (live && ph > 0.55) { const u = (ph - 0.55) / 0.45; for (let j = 3; j >= 1; j--) { const q = Math.max(0, u - j * 0.05); C.globalAlpha = 0.14; ball(x + 60 + 660 * q, gy - 420 + 330 * q - 70 * Math.sin(q * Math.PI), 14); } C.globalAlpha = 1; ball(x + 60 + 660 * u, gy - 420 + 330 * u - 70 * Math.sin(u * Math.PI), 14, { rot: t * 30 }); } }
    const a0 = fade(t, 0.15) * (1 - fade(t, tO - 0.3, 0.25)); if (a0 > 0) { const k0 = pop(t, 0.15, 0.4); withT(() => { chip('SAR AUR JABDE PAR PATTIYAN', 0, -40, { bg: CR, fg: G, font: AF(48), h: 82, padX: 30 }); chip('MAIDAAN PAR WAPSI', 0, 44, { bg: RED, fg: '#fff', font: AF(44), h: 72, padX: 28 }); }, { x: 540, y: 330, s: k0, a: a0 }); }
    if (kw < 1) tag('ANIL KUMBLE', x, H[1] - H[2] - 46, fade(t, 0.4), BLUE, '#fff', 24);
    /* the over counter */
    const ko = pop(t, tO, 0.4), nOv = t < tO ? 0 : Math.min(14, 1 + Math.floor(13.999 * clamp((t - tO - 0.15) / (tE - tO - 0.15))));
    card(ko, 540, 368, 940, 216, () => { text('LAGATAAR', -436, -78, { font: IF(900, 24), fill: TAN, align: 'left', ls: 4 }); text(String(nOv), -330, 34, { font: AF(128), fill: AMB }); text('OVER', -196, 46, { font: AF(58), fill: CR, align: 'left' });
      for (let i = 0; i < 14; i++) { const cxx = -10 + (i % 7) * 66, cyy = -34 + Math.floor(i / 7) * 70, on = i < nOv; circle(cxx, cyy, 25); fillPath(on ? RED : '#16241d', on ? '#fff' : '#2a3a33', 4); if (on) { C.strokeStyle = 'rgba(244,236,216,0.85)'; C.lineWidth = 3; C.beginPath(); C.arc(cxx - 16, cyy, 26, -0.6, 0.6); C.stroke(); } } }, { bg: '#0b1410', stroke: nOv >= 14 ? AMB : '#2a3a33', lw: 7 });
    [['OVER', '14'], ['MAIDEN', '5'], ['RUN', '29'], ['WICKET', '1']].forEach(([l, v], i) => statCell(204 + i * 224, 572, v, l, pop(t, tF + i * 0.12, 0.35), { w: 208, hi: i === 2 }));
    if (nOv >= 14) flash(t, tE, 0.16, '255,220,150', 0.3); header(); caption(5, t - 0.1, d - 0.1); },
  /* from behind the bowler: Lara, the pad, the finger */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tB = VR(6, 0.25), tH = VR(6, 0.5), tL = VR(6, 0.56), tO = VR(6, 0.72), fy = 884, ny = 1216, tRel = tH - 0.55;
    shake(t, tH, 0.3, 12, () => { daySky('#5f79b8', '#f6b574'); FX.glow(900, 380, 360, '255,190,110', 0.6);
      rr(-20, 330, 1120, 36, 8); fillPath('#d9d2c0', '#8d8674', 4); dayCrowd(430, 5, t, 31, 1, ['#c9a27a', '#e8e1d0', '#7b1e2b', '#d9c27a', '#3b6b8a', '#2e6b3f', '#f0b23c']); rr(380, 420, 320, 250, 6); fillPath('#f3efe2', '#b9b29c', 4);
      ['#e9d9ae', '#7b1e2b', '#e9d9ae', '#2e6b3f', '#e9d9ae', '#1f4fa3'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, 640, 180, 28); });
      C.fillStyle = GRASS; C.fillRect(0, 668, 1080, 1260); for (let i = 0; i < 10; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 668 + i * 70, 1080, 70); }
      C.beginPath(); C.moveTo(462, fy - 26); C.lineTo(618, fy - 26); C.lineTo(830, ny + 40); C.lineTo(250, ny + 40); C.closePath(); fillPath(PITCH); C.fillStyle = 'rgba(255,255,255,0.9)'; C.fillRect(440, fy + 18, 200, 4); C.fillRect(300, ny - 60, 480, 6); tint('rgba(240,120,50,0.12)');
      stumps(t, 1e9, 514, fy, 0.5);
      /* Lara, left-hander, at the far end */
      const out = t > tO, lp = battingPose(t, 0, 0, 0.75); if (t > tL) lp.face.expr = 'sad'; if (out) lp.head.pitch = 0.25; shadow(520, fy + 4, 60); drawChar(LARA, lp, 520, fy + 2, 0.58, { t }); const [bx, by] = jointPos(LARA, lp, 520, fy + 2, 0.58, 'wriR'); bat(bx, by, 0.25, 0.62); const LH = headOf(LARA, lp, 520, fy + 2, 0.58); helmet(LH[0], LH[1], LH[2], 0, MAR);
      const pad = [528, fy - 52];
      if (t >= tRel && t < tH) { const u = (t - tRel) / 0.55, kb = 0.6, P0 = [372, 822], PB = [506, fy - 2], pos = q => q < kb ? [lerp(P0[0], PB[0], q / kb), lerp(P0[1], PB[1], q / kb) - Math.sin(q / kb * Math.PI) * 120, lerp(20, 10, q / kb)] : [lerp(PB[0], pad[0], (q - kb) / (1 - kb)), lerp(PB[1], pad[1], (q - kb) / (1 - kb)), lerp(10, 8, (q - kb) / (1 - kb))];
        for (let j = 4; j >= 1; j--) { const q = pos(Math.max(0, u - j * 0.04)); C.globalAlpha = 0.14; ball(q[0], q[1], q[2]); } C.globalAlpha = 1; const q = pos(u); ball(q[0], q[1], q[2], { rot: t * 26 }); }
      if (t >= tH) { ball(pad[0] + 26 * clamp((t - tH) / 0.5), pad[1] + 50 * clamp((t - tH) / 0.5), 8); ring(pad[0], pad[1], t, tH, '255,90,90', 90); if (t < tH + 0.5) FX.impactStar(t, { x: pad[0], y: pad[1], t0: tH, size: 0.3, word: '' }); }
      /* Kumble, back to us, strapped up */
      const kr = clamp((t - (tRel - 0.7)) / 0.7), ap = clamp((t - tL + 0.05) / 0.2); let p;
      if (t < tRel - 0.7) { p = MOVES.idle(t, { seed: 2 }); p.yaw = Math.PI - 0.25; } else if (t < tRel + 0.25) p = bowlPose(t, kr, Math.PI - 0.3); else { p = MOVES.idle(t, { seed: 2 }); p.yaw = Math.PI - 0.2; p.armL.ab = p.armR.ab = 0.3 + 2.3 * ap; p.armL.el = p.armR.el = 0.25; p.dy = -Math.abs(Math.sin(t * 9)) * 10 * ap; }
      shadow(290, ny + 6, 110); drawChar(KUM, p, 290, ny, 0.98, { t }); const KH = headOf(KUM, p, 290, ny, 0.98); bandage(KH[0], KH[1], KH[2], 0);
      /* the umpire's finger */
      const uf = ease('back', clamp((t - tL - 0.2) / 0.35)), up = MOVES.idle(t, { seed: 9 }); up.yaw = Math.PI + 0.2; up.armR.ab = 2.75 * uf; up.armR.el = 0.1; up.handR = 'point'; shadow(836, ny + 6, 110); drawChar(UMP, up, 836, ny, 0.94, { t }); });
    chip('SAAMNE: BRIAN LARA', 540, 276, { bg: CR, fg: G, font: AF(50), h: 84, padX: 32, a: fade(t, 0.1) * (1 - fade(t, tL - 0.25, 0.2)) }); tag('BRIAN LARA · WEST INDIES', 540, 600, fade(t, 0.35) * (1 - fade(t, tO - 0.2, 0.2)), MAR, '#fff', 22);
    tag('ANIL KUMBLE', 290, 1040 - 262, fade(t, tB) * (1 - fade(t, tRel - 0.7, 0.2)), BLUE, '#fff', 22);
    shake(t, tL, 0.35, 16, () => stamp('LBW!', 540, 346, t, tL, { col: '#fff', size: 150, r: -0.05, bg: RED }));
    const kout = pop(t, tL + 0.45, 0.3); if (kout > 0) withT(() => chip('OUT!', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 74, padX: 26 }), { x: 930, y: 740, s: kout });
    card(pop(t, tO, 0.45), 540, 548, 940, 150, () => { text('BC LARA', -436, -14, { font: AF(54), fill: CR, align: 'left' }); text('lbw b KUMBLE', -40, -12, { font: IF(800, 34), fill: TAN }); text('4', 430, -8, { font: AF(96), fill: AMB, align: 'right' }); C.fillStyle = '#22322b'; C.fillRect(-436, 26, 660, 3); text('25 GEND · WEST INDIES 135/3', -436, 50, { font: IF(800, 23), fill: AMB, align: 'left', ls: 2 }); }, { bg: '#0b1410', stroke: AMB, lw: 6 });
    flash(t, tH, 0.18, '255,230,230', 0.6); flash(t, tL, 0.2); header(); caption(6, t - 0.1, d - 0.1); },
  /* the front page and Viv Richards' verdict; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, cutK = S.cut ?? 0.66, tQ = va + (tEnd - va) * (0.346 / cutK); stripes(t * 26); tint('rgba(4,20,14,0.5)'); FX.glow(540, 520, 620, '31,79,163', 0.22);
    paper(t, 0.05, { y: 482, mast: 'KAHANI TIMES', date: "ST JOHN'S, ANTIGUA · MAY 2002", head: ['TOOTA JABDA,', 'PHIR BHI 14 OVER!'], sub: 'LARA LBW b KUMBLE · 14-5-29-1 · MATCH DRAW', hsize: 76, rot: -0.025, w: 860 });
    chip('AGLE DIN KUMBLE SURGERY KE LIYE GHAR RAWANA', 540, 776, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(800, 24), h: 46, a: fade(t, 1.5) });
    card(pop(t, 0.55, 0.45), 540, 902, 960, 176, () => { text('“MAIDAAN PAR MERI DEKHI SABSE', 0, -46, { font: AF(46), fill: CR }); text('BAHADUR CHEEZON MEIN SE EK.”', 0, 8, { font: AF(46), fill: AMB }); text('— VIV RICHARDS · WEST INDIES LEGEND', 0, 58, { font: IF(800, 22), fill: TAN, ls: 3 }); }, { bg: '#0b1410', stroke: MAR, lw: 7 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('AAPKE LIYE SABSE BAHADUR PAL?', 0, 0, { bg: CR, fg: G, font: AF(44), h: 70, padX: 28 }), { x: 540, y: 1034, s: kq }); },
    { q: 'SABSE BAHADUR PAL?', next: 'MALINGA · 4 GEND, 4 WICKET' }),
};
window.drawCover = () => { coverBase('TOOTA JABDA', 'PHIR BHI 14 OVER', 'KUMBLE · ANTIGUA 2002 · BHARAT vs WEST INDIES', { s1: 124, s2: 112, band: RED, c1: '#fff', c2: AMB });
  FX.glow(430, 1150, 760, '31,79,163', 0.3); FX.speedLines(0, { cx: 430, cy: 1120, n: 40, a: 0.1, inner: 440 });
  const sc = 3.5, gy = groundForHead(KUM, 960, sc), p = MOVES.idle(0.4, { seed: 2 }); p.yaw = 0.25; p.face.expr = 'determined'; p.armL.ab = 2.45; p.armL.el = 0.35; p.armL.sw = 0.1; p.handL = 'fist';
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); drawChar(KUM, p, 380, gy, sc, { t: 0.4 }); C.restore(); const [hx, hy, r] = headOf(KUM, p, 380, gy, sc); bandage(hx, hy, r, p.yaw); const [wx, wy] = jointPos(KUM, p, 380, gy, sc, 'wriL'); ball(wx + 6, wy - 60, 70, { rot: 0.5 });
  withT(() => chip('LARA LBW!', 0, 0, { bg: RED, font: AF(70), h: 112, padX: 34 }), { x: 810, y: 1330, r: 0.05 });
  withT(() => chip('14-5-29-1', 0, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(58), h: 94, padX: 30 }), { x: 826, y: 1470, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
