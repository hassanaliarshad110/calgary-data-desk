/* CRICKET KAHANI — Jonty Rhodes's run-out of Inzamam-ul-Haq, South Africa v Pakistan, World Cup, Brisbane, 8 March 1992. Vertical 1080x1920.
   Players are stylised figures in plain kits; the two greens only tell the sides apart (they are not the teams' real shirts). No footage, photos, crests or logos. */
const SAG = '#1d7a55', SAD = '#0f4a33', SAY = '#F2C230', PAKL = '#86c95a', PAKD = '#0f5a34', STEEL = '#27506b', NAVY = '#0b1410';
const RHODES = kitOf(SAG, null, { name: 'Rhodes', height: 430, build: 'slim', skin: '#efc9a6', hair: { style: 'short', color: '#b98a4a' } });
const INZI = kitOf(PAKL, PAKD, { name: 'Inzamam', height: 455, build: 'average', skin: '#c08a5e', hair: { style: 'short', color: '#17100b' }, brows: 1.15 });
const IMRAN = kitOf(PAKL, PAKD, { name: 'Imran', height: 455, skin: '#c89468', hair: { style: 'side', color: '#2a1c14' } });
const SAF = kitOf(SAG, SAD, { name: 'Fielder', height: 430, skin: '#e3b68f', hair: { style: 'short', color: '#2a1c12' } });
/* a moment inside a shot: fraction f of its voice line (0 = first word, 1 = last word) */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };

/* ---------- this episode's own drawing ---------- */
/* a slanted title strip */
function ribbon(str, y, k, { bg = RED, fg = '#fff', size = 72, x = 540, sk = 26 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 110, h = size * 1.36;
    poly([[-w / 2 + sk, -h / 2], [w / 2 + sk, -h / 2], [w / 2 - sk, h / 2], [-w / 2 - sk, h / 2]]); fillPath(bg); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k }); }
function topShade(a = 0.72) { C.fillStyle = grad(0, 0, 0, 330, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 330); }
function cloud(x, y, s, col = '#c9d1d6') { C.fillStyle = col; for (const [dx, dy, r] of [[0, 0, 60], [-70, 14, 44], [66, 16, 48], [-24, -28, 46], [34, -24, 40]]) { circle(x + dx * s, y + dy * s, r * s); C.fill(); } rr(x - 110 * s, y + 10 * s, 220 * s, 44 * s, 22 * s); C.fill(); }
function clouds(t, a = 1, col = '#b9c3ca') { if (a <= 0) return; C.save(); C.globalAlpha = a; [[120, 150, 1.5, 9], [560, 90, 1.9, 6], [930, 190, 1.4, 11], [340, 300, 1.1, 14]].forEach(([x, y, s, v]) => cloud(((x + t * v + 300) % 1500) - 200, y, s, col)); C.restore(); }
const SKY = ['#8ea6b4', '#d8d5c2'];
/* dive pose: drawn upright with both arms above the head, then the whole figure is turned (diver) */
function divePose(t, k = 1) { const p = MOVES.idle(t, { seed: 4 }); p.yaw = 1.25; p.dy = 0; p.dx = 0; p.lean = 0.05; p.armR.sw = 3.05 * k; p.armR.ab = 0.08; p.armR.el = 0.05; p.armL.sw = 2.8 * k; p.armL.ab = 0.08; p.armL.el = 0.12; p.handR = 'fist'; p.handL = 'open';
  p.legL.sw = -0.12; p.legR.sw = 0.1; p.legL.kn = 0.1; p.legR.kn = 0.45 * k; p.head.pitch = -0.45 * k; p.face.expr = 'determined'; return p; }
/* a figure in the air: (x, y) = middle of the body, ang = body angle (PI/2 = flat, head first to the right). Returns where the right hand is. */
function diver(x, y, s, t, ang = Math.PI / 2, k = 1, spec = RHODES) { const p = divePose(t, k), h = spec.height * s; C.save(); C.translate(x, y); C.rotate(ang); drawChar(spec, p, 0, h * 0.5, s, { t, shadow: false }); C.restore();
  const hd = jointPos(spec, p, 0, h * 0.5, s, 'wriR'), c = Math.cos(ang), sn = Math.sin(ang); return [x + hd[0] * c - hd[1] * sn, y + hd[0] * sn + hd[1] * c]; }
/* three stumps and two bails; from hitT all three go down away from the dive (to the right) */
function stumps3(t, hitT, x0, gy, s = 1) { const u = t - hitT;
  for (let k = 0; k < 3; k++) { const a = u > 0 ? Math.min(1.5, (4.2 + k * 1.3) * u) : 0, sl = u > 0 ? (70 + k * 46) * s * ease('out', u / 0.5) : 0, lift = u > 0 ? Math.sin(Math.min(1, u / 0.45) * Math.PI) * 36 * s : 0;
    withT(() => { rr(-8 * s, -300 * s, 16 * s, 300 * s, 5); fillPath(CR, '#8a7a55', 2); }, { x: x0 + k * 34 * s + sl, y: gy - lift, r: a }); }
  if (u < 0) { rr(x0 - 12 * s, gy - 308 * s, 54 * s, 9 * s, 4); fillPath(RED); rr(x0 + 26 * s, gy - 308 * s, 54 * s, 9 * s, 4); fillPath(RED); }
  else for (const j of [0, 1]) { const x = x0 + 30 * s + j * 40 * s + (300 + j * 170) * u, y = gy - 304 * s - (760 + j * 120) * u + 1500 * u * u; if (y < gy + 60) withT(() => { rr(-27 * s, -4.5 * s, 54 * s, 9 * s, 4); fillPath(RED); }, { x, y, r: u * (13 + j * 5) }); } }
function crossMark(x, y, r, k, col = RED) { if (k <= 0) return; C.save(); C.strokeStyle = col; C.lineWidth = r * 0.34; C.lineCap = 'round'; C.beginPath(); C.moveTo(x - r, y - r); C.lineTo(x - r + 2 * r * clamp(k * 2), y - r + 2 * r * clamp(k * 2)); C.stroke();
  if (k > 0.5) { C.beginPath(); C.moveTo(x + r, y - r); C.lineTo(x + r - 2 * r * clamp(k * 2 - 1), y - r + 2 * r * clamp(k * 2 - 1)); C.stroke(); } C.restore(); }
function tickMark(x, y, r, k, col = '#3ddc84') { if (k <= 0) return; const e = clamp(k); C.save(); C.strokeStyle = col; C.lineWidth = r * 0.34; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x - r, y);
  C.lineTo(x - r + r * 0.7 * clamp(e * 2.5), y + r * 0.7 * clamp(e * 2.5)); if (e > 0.4) C.lineTo(x - r * 0.3 + r * 1.4 * clamp((e - 0.4) / 0.6), y + r * 0.7 - r * 1.7 * clamp((e - 0.4) / 0.6)); C.stroke(); C.restore(); }
/* a labelled bar that fills to pct */
function pctBar(lab, pct, y, k, col, { x = -430, w = 860, h = 62 } = {}) { rr(x, y, w, h, 14); fillPath('rgba(244,236,216,0.12)'); const e = ease('out', clamp(k)); if (e > 0) { rr(x, y, Math.max(h, w * pct / 100 * e), h, 14); fillPath(col); }
  text(lab, x + 22, y + h / 2 + 2, { font: IF(800, 30), fill: e > 0.15 ? G : CR, align: 'left' }); if (e > 0) text(Math.round(pct * e) + '%', x + w - 18, y + h / 2 + 3, { font: AF(50), fill: pct >= 100 ? G : CR, align: 'right' }); }
function dashTo(p0, p1, k, col = 'rgba(255,183,3,0.85)', lw = 6) { if (k <= 0) return; C.save(); C.setLineDash([14, 12]); C.lineWidth = lw; C.strokeStyle = col; C.lineCap = 'round'; C.beginPath(); C.moveTo(p0[0], p0[1]); C.lineTo(lerp(p0[0], p1[0], clamp(k)), lerp(p0[1], p1[1], clamp(k))); C.stroke(); C.restore(); }
const along = (p0, p1, k) => [lerp(p0[0], p1[0], clamp(k)), lerp(p0[1], p1[1], clamp(k))];
/* the overcast ground seen side-on, shared by the sprint and the dive so the two shots join */
function gabbaSide(t, gy) { sideGround(t, { night: false, seed: 23, gy, rows: 5, y0: 650, sky: SKY, fill: 0.9 }); clouds(t, 0.9); C.fillStyle = CR; C.fillRect(884, gy, 7, 120); }

const DRAW_FN = {
  /* hook: the dive itself, in slow motion */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tH = VR(0, 0.62), gy = 990, x0 = 840, sc = 1.36, v = 100 / Math.max(0.6, tH - 0.45);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0a2f24'], [0.55, '#134a37'], [1, '#071d16']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 1180, cy: 800, n: 44, a: 0.13, inner: 460 });
    C.fillStyle = GRASS; C.fillRect(0, gy - 26, 1080, 930); C.fillStyle = PITCH; C.fillRect(0, gy, 1080, 96); tint('rgba(4,20,14,0.28)');
    shake(t, tH, 0.35, 16, () => { stumps3(t, tH, x0, gy, 1.1);
      const x = t < 0.45 ? lerp(-380, 318, ease('out', t / 0.45)) : 318 + (t - 0.45) * v, y = 800 - 20 * Math.sin(clamp(t / 0.45) * Math.PI / 2) + Math.max(0, t - tH) * 60;
      for (let j = 3; j >= 1; j--) { C.save(); C.globalAlpha = 0.1; diver(x - j * 46, y + j * 3, sc, t); C.restore(); }
      FX.motionStreaks(x - 300, y, -1, 260, 5, 0.45); const hd = diver(x, y, sc, t); ball(hd[0] + 8, hd[1], 24, { rot: 0.4 }); });
    FX.impactStar(t, { x: x0 + 20, y: gy - 170, t0: tH, size: 0.85, word: '' }); flash(t, tH, 0.22);
    ribbon('EK FIELDER HAWA MEIN UDA…', 268, pop(t, 0.03, 0.35), { bg: RED, size: 68 });
    text('1992', 540, 560, { font: AF(300), fill: 'rgba(244,236,216,0.07)' }); chip('WORLD CUP 1992', 540, 372, { bg: 'rgba(5,24,17,0.9)', fg: AMB, font: IF(800, 30), h: 56, a: fade(t, 0.35) });
    stamp('FIELDING KI SOCH BADAL GAYI!', 540, 1148, t, tH + 0.2, { col: AMB, size: 62, r: -0.03, bg: 'rgba(5,24,17,0.95)' });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: an overcast afternoon in Brisbane */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tV = VR(1, 0.58), tF = VR(1, 0.94); const gy = wideGround(t, { night: false, rows: 6, y0: 700, seed: 31, sky: SKY }); clouds(t);
    [[200, gy + 96, 0.34, 3, 0.5], [880, gy + 104, 0.34, 5, -0.5], [96, gy + 196, 0.4, 7, 0.6], [985, gy + 200, 0.4, 9, -0.6], [330, gy + 40, 0.28, 11, 0.4], [760, gy + 44, 0.28, 13, -0.4]].forEach(([x, y, s, sd, yw]) => { const p = MOVES.idle(t, { seed: sd }); p.yaw = yw; drawChar(SAF, p, x, y, s, { t }); });
    for (let k = -1; k <= 1; k++) { C.fillStyle = CR; C.fillRect(538 + k * 9, gy + 6, 4, 26); C.fillRect(538 + k * 11, gy + 150, 5, 30); }
    const pb = battingPose(t, 0, 0, 0.5); drawChar(INZI, pb, 512, gy + 86, 0.32, { t }); const [hx, hy] = jointPos(INZI, pb, 512, gy + 86, 0.32, 'wriR'); bat(hx + 2, hy, -2.4, 0.26);
    const pn = MOVES.idle(t, { seed: 2 }); pn.yaw = -0.4; drawChar(IMRAN, pn, 590, gy + 168, 0.36, { t }); tint('rgba(4,20,14,0.2)'); topShade();
    dateCard('8 MARCH 1992', 'BRISBANE CRICKET GROUND · GABBA', 'WORLD CUP · MATCH No. 22', t, { y: 340, t0: 0.15, t1: VR(1, 0.42), size: 118 });
    vsChips('SOUTH AFRICA', SAG, 'PAKISTAN', PAKL, 644, pop(t, tV, 0.45), { fb: PAKD, mid: CR });
    chip('PEHLE BATTING: SOUTH AFRICA 211/7 (50 OVER)', 540, 1186, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 27), h: 50, a: fade(t, tV + 0.5) });
    chip('ANDREW HUDSON 54 · MAN OF THE MATCH', 540, 1244, { bg: SAY, fg: SAD, font: IF(800, 26), h: 48, a: fade(t, Math.min(tF, tV + 1.0)) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard: the rain, the new target and where the chase stood */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tT = VR(2, 0.2), tO = VR(2, 0.36), tS = VR(2, 0.6), tI = VR(2, 0.82); stripes(t * 22); tint('rgba(7,22,34,0.66)'); clouds(t, 0.5 * clamp(1 - (t - tT) / 1.5), '#5d7482');
    FX.rain(t, { a: 0.5 * clamp(1 - (t - tT - 0.2) / 1.2), n: 300 });
    ribbon('BARISH NE KHEL ROKA', 268, pop(t, 0.05, 0.4), { bg: STEEL, size: 70 });
    board('PAKISTAN KI PARI · TARGET BADLA', [['BARISH KE WAQT (22vaan OVER)', '74/2', { t0: 0.35, lsize: 30 }], ['NAYA TARGET', '194', { t0: tT, col: '#ff8f8f' }], ['OVER', '36', { t0: tO }]], t, 0.12, { y: 336, rowH: 92, tcol: TAN });
    const kc = pop(t, tS - 0.15, 0.45), kb = clamp((t - tS) / 0.9); card(kc, 540, 902, 960, 268, () => { text('PAKISTAN', -436, -104, { font: IF(800, 26), fill: PAKL, align: 'left', ls: 2 }); text('135/2', -440, -10, { font: AF(116), fill: CR, align: 'left' });
      text('JEET KE LIYE BAAKI', 436, -82, { font: IF(800, 24), fill: TAN, align: 'right', ls: 1 }); text('59 RUN', 436, -18, { font: AF(84), fill: AMB, align: 'right' });
      rr(-436, 68, 872, 34, 12); fillPath('#22322b'); rr(-436, 68, Math.max(34, 872 * 135 / 194 * ease('out', kb)), 34, 12); fillPath(PAKL); text('135', -436 + 872 * 135 / 194 - 14, 86, { font: IF(900, 24), fill: PAKD, align: 'right', a: clamp(kb * 2 - 1) }); text('194', 424, 86, { font: IF(900, 24), fill: CR, align: 'right' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    const ki = pop(t, tI, 0.4); if (ki > 0) withT(() => chip('INZAMAM-UL-HAQ: 48 RUN (44 GEND)', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 76, padX: 30 }), { x: 540, y: 1092, s: ki });
    chip('IMRAN KHAN KE SAATH 85 RUN KI PARTNERSHIP', 540, 1166, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 26), h: 48, a: fade(t, tI + 0.45) });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* pitch map from above: off the pad towards point, a run that was called off */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tB = VR(3, 0.06), tP = VR(3, 0.34), tR = VR(3, 0.46), tN = VR(3, 0.8); stripes(t * 20); tint('rgba(4,20,14,0.5)');
    ribbon('31vaan OVER · GENDBAAZ: BRIAN McMILLAN', 268, pop(t, 0.05, 0.4), { bg: SAG, size: 46 });
    const X0 = 60, Y0 = 336, MW = 960, MH = 850, px = 520, pw = 150, pT = 470, pB = 1010;
    C.save(); rr(X0, Y0, MW, MH, 30); C.clip(); C.fillStyle = GRASS; C.fillRect(X0, Y0, MW, MH); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(X0, Y0 + i * 142, MW, 142); }
    C.beginPath(); C.ellipse(px, 740, 560, 600, 0, 0, TAU); C.setLineDash([16, 16]); C.strokeStyle = 'rgba(244,236,216,0.35)'; C.lineWidth = 4; C.stroke(); C.setLineDash([]);
    rr(px - pw / 2, pT - 40, pw, pB - pT + 80, 8); fillPath(PITCH); C.fillStyle = CR; for (const yy of [pT + 56, pB - 60]) C.fillRect(px - pw / 2 - 26, yy, pw + 52, 5); for (const yy of [pT, pB]) for (let k = -1; k <= 1; k++) { circle(px + k * 13, yy, 6); fillPath('#fff', '#8a7a55', 2); }
    const BAT = [px - 16, pB - 66], NS = [px + 44, pT + 62], P1 = [px + 205, pB - 30], RH = [px + 372, pB + 46];
    const kb = ease('out', clamp((t - tB) / (tP - tB + 0.25))), bp = along([BAT[0] + 14, BAT[1]], P1, kb); if (t > tB) dashTo([BAT[0] + 14, BAT[1]], P1, kb, 'rgba(179,32,42,0.75)', 5);
    const kr = ease('inOut', clamp((t - (tP - 0.15)) / (tN + 0.25 - tP + 0.15))), rp = along(RH, P1, kr); dashTo(RH, P1, kr, 'rgba(242,194,48,0.8)');
    const ko = ease('out', clamp((t - tR) / (tN - tR))), kbk = ease('inOut', clamp((t - tN - 0.15) / 0.9)), UP = [px - 18, pB - 250], ip = t < tN + 0.15 ? along(BAT, UP, ko) : along(UP, [px - 18, pB - 150], kbk);
    const im = along(NS, [px + 44, pT + 120], ease('out', clamp((t - tR) / 0.4)));
    dashTo(BAT, ip, t > tR ? 1 : 0, 'rgba(134,201,90,0.7)', 5);
    [[px - 300, pT + 40], [px + 330, pT + 190], [px - 380, pB - 120], [px + 60, pT - 96], [px - 260, pB + 60], [px + 400, 720]].forEach(([x, y]) => dot(x, y, SAG, { r: 13, ring: SAY }));
    dot(px + 4, pB + 92, SAG, { r: 15, ring: SAY }); text('KEEPER', px + 74, pB + 94, { font: IF(800, 20), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
    dot(px - 40, pT + 196, SAG, { r: 17, ring: SAY }); text('McMILLAN', px - 138, pT + 198, { font: IF(800, 22), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
    dot(im[0], im[1], PAKL, { r: 19, ring: PAKD }); text('IMRAN KHAN', px - 172, im[1] + 24, { font: IF(800, 24), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
    dot(ip[0], ip[1], PAKL, { r: 21, ring: PAKD }); text('INZAMAM', ip[0] - 104, ip[1] + 2, { font: IF(800, 24), fill: CR, shadow: 'rgba(0,0,0,0.6)' });
    if (kr < 1) ball(bp[0], bp[1], 12, { rot: t * 9 }); FX.glow(rp[0], rp[1], 70, '242,194,48', 0.35 + 0.2 * Math.sin(t * 8)); dot(rp[0], rp[1], SAG, { r: 22, ring: SAY }); if (kr >= 1) ball(rp[0] + 20, rp[1] - 16, 12, { rot: t * 6 });
    text('JONTY RHODES', Math.min(rp[0] + 128, 890), rp[1] - 36, { font: IF(900, 24), fill: SAY, shadow: 'rgba(0,0,0,0.7)' });
    chip('BACKWARD POINT', RH[0] - 46, RH[1] + 104, { bg: 'rgba(5,24,17,0.85)', fg: CR, font: IF(800, 21), h: 38, padX: 16, a: fade(t, 0.5) * (1 - fade(t, tN, 0.4)) });
    C.restore(); rr(X0, Y0, MW, MH, 30); C.strokeStyle = CR; C.lineWidth = 6; C.stroke();
    const k1 = pop(t, tB, 0.35) * (1 - fade(t, tR, 0.3)); if (k1 > 0) withT(() => chip('PAD SE LAGI', 0, 0, { bg: RED, font: AF(34), h: 54, padX: 20 }), { x: px - 150, y: pB - 4, s: k1 });
    const k2 = pop(t, tR, 0.35) * (1 - fade(t, tN, 0.25)); if (k2 > 0) withT(() => chip('RUN?', 0, 0, { bg: CR, fg: G, font: AF(40), h: 60, padX: 22 }), { x: ip[0] + 96, y: ip[1] - 44, s: k2 });
    bubble('NAHI!', im[0] + 240, im[1] - 6, pop(t, tN, 0.35), { size: 74, tailX: -200, tailY: 10, fg: RED });
    chip('LEG-BYE KI KOSHISH · IMRAN NE RUN SE MANA KIYA', 540, 1154, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 24), h: 46, a: fade(t, tN + 0.4) });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* character close-up, side-on: the sprint, no throw, and the take-off */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tT = VR(4, 0.55), tG = VR(4, 0.68), tJ = Math.min(VR(4, 0.9), d - 0.5), gy = 1120, sc = 0.9; gabbaSide(t, gy);
    stumps3(t, 1e9, 790, gy, 0.8);
    const ix = lerp(1290, 1030, ease('inOut', clamp((t - tT) / (d - tT)))), pi = MOVES.run(t, { yaw: -1.3, speed: 1.0 }); pi.face.expr = 'determined'; drawChar(INZI, pi, ix, gy, sc, { t }); const [bx, by] = jointPos(INZI, pi, ix, gy, sc, 'wriL'); bat(bx - 4, by, 1.9, 0.62);
    if (t < tJ) { const x = lerp(30, 330, clamp(t / tJ)), p = MOVES.run(t, { yaw: 1.3, speed: 1.3 }); FX.motionStreaks(x - 70, gy - 200, -1, 190, 5, 0.4); drawChar(RHODES, p, x, gy, sc, { t }); const [wx, wy] = jointPos(RHODES, p, x, gy, sc, 'wriR'); ball(wx + 4, wy + 2, 15, { rot: 0.5 }); }
    else { const u = clamp((t - tJ) / 0.5), e = ease('out', u), x = lerp(350, 440, u), y = lerp(gy - 190, gy - 250, e), ang = lerp(0.45, 1.42, e); FX.dust(t, { x: 330, y: gy, t0: tJ, n: 12, size: 0.5 });
      for (let j = 2; j >= 1; j--) { C.save(); C.globalAlpha = 0.12; diver(x - j * 40, y + j * 14, sc, t, ang - j * 0.1, clamp(u * 2 + 0.4)); C.restore(); }
      const hd = diver(x, y, sc, t, ang, clamp(u * 2 + 0.4)); ball(hd[0] + 6, hd[1], 15, { rot: 0.5 }); }
    topShade();
    ribbon('JONTY RHODES · 22 SAAL', 268, pop(t, 0.05, 0.4), { bg: SAG, size: 70 });
    chip('BACKWARD POINT SE DAUD', 540, 364, { bg: 'rgba(5,24,17,0.9)', fg: SAY, font: IF(800, 30), h: 56, a: fade(t, 0.4) });
    card(pop(t, tT, 0.4), 290, 520, 440, 150, () => { text('THROW', -190, 4, { font: AF(68), fill: CR, align: 'left' }); crossMark(140, 0, 36, clamp((t - tT - 0.15) / 0.3)); }, { bg: NAVY, stroke: RED, lw: 6 });
    card(pop(t, tG, 0.4), 790, 520, 440, 150, () => { text('GEND', -190, -26, { font: AF(50), fill: CR, align: 'left' }); text('HAATH MEIN', -190, 30, { font: AF(50), fill: AMB, align: 'left' }); tickMark(150, -4, 36, clamp((t - tG - 0.15) / 0.3)); }, { bg: NAVY, stroke: '#3ddc84', lw: 6 });
    stamp('SEEDHE STUMP PAR!', 540, 694, t, tJ, { col: AMB, size: 76, r: -0.04, bg: 'rgba(5,24,17,0.95)' });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* the same view: all three stumps down, then why he did not throw */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tH = 0.4, tQ = VR(5, 0.4), t50 = VR(5, 0.56), t100 = VR(5, 0.8), tUp = tH + 1.0, gy = 1120, sc = 0.9, hh = RHODES.height * sc;
    shake(t, tH, 0.4, 18, () => { gabbaSide(t, gy); stumps3(t, tH, 790, gy, 0.8);
      const ki = clamp(t / 0.7), ix = t < 2.4 ? lerp(1030, 985, ease('out', ki)) : 985 + (t - 2.4) * 30; let pi; if (t < 0.7) { pi = MOVES.run(t + 3, { yaw: -1.3, speed: 1.0 * (1 - ki * 0.6) }); } else if (t < 2.4) { pi = MOVES.idle(t, { seed: 6 }); pi.yaw = -0.9; pi.head.pitch = 0.12; pi.face.expr = t < 1.8 ? 'surprised' : 'neutral'; } else { pi = MOVES.walk(t, { yaw: 1.3, speed: 0.55 }); pi.face.expr = 'neutral'; }
      drawChar(INZI, pi, ix, gy, sc, { t }); const [bx, by] = jointPos(INZI, pi, ix, gy, sc, 'wriL'); bat(bx - 4, by, t < 0.7 ? 1.9 : 2.9, 0.62);
      const u = clamp(t / tH), v = clamp((t - tH) / 0.45), g = ease('inOut', clamp((t - tUp) / 0.6));
      if (g < 1) { const x = t < tH ? lerp(440, 522, u) : lerp(522, 640, ease('out', v)), y0 = t < tH ? lerp(gy - 250, gy - 160, u) : lerp(gy - 160, gy - 50, ease('in', v)), y = lerp(y0, gy - hh * 0.5, g), ang = (t < tH ? lerp(1.42, 1.57, u) : 1.57 + 0.06 * Math.sin(v * Math.PI)) * (1 - g);
        if (t < tH) for (let j = 2; j >= 1; j--) { C.save(); C.globalAlpha = 0.12; diver(x - j * 36, y - j * 8, sc, t, ang); C.restore(); }
        const hd = diver(x, y, sc, t, ang, 1 - g * 0.8); ball(hd[0] + 6, hd[1], 15, { rot: 0.5 }); }
      else { const pr = MOVES.powerPose(t - tUp - 0.6, { yaw: 0.35 }); pr.face.expr = 'happy'; pr.dy = -Math.abs(Math.sin((t - tUp) * 5)) * 10 * clamp(1 - (t - tUp - 0.6) / 2.5); drawChar(RHODES, pr, 640, gy, sc, { t }); const [wx, wy] = jointPos(RHODES, pr, 640, gy, sc, 'wriR'); ball(wx, wy - 12, 15, { rot: 0.5 }); }
      FX.dust(t, { x: 700, y: gy, t0: tH + 0.4, n: 16, size: 0.7 }); });
    FX.impactStar(t, { x: 812, y: gy - 150, t0: tH, size: 0.8, word: '' }); flash(t, tH, 0.24); FX.shockwave(t, { x: 812, y: gy - 150, t0: tH });
    topShade();
    ribbon('TEENO STUMP ZAMEEN PAR', 268, pop(t, tH + 0.05, 0.35), { bg: RED, size: 70 });
    const kq = pop(t, tQ, 0.45); card(kq, 540, 492, 960, 276, () => { text('JONTY RHODES NE KAHA', -430, -98, { font: IF(800, 26), fill: TAN, align: 'left', ls: 2 }); text('STUMP LAGNE KA CHANCE', 430, -98, { font: IF(700, 22), fill: CR, align: 'right' });
      pctBar('THROW KARTA TO', 50, -66, (t - t50) / 0.6, '#c9b08a'); pctBar('GEND HAATH MEIN HO TO', 100, 26, (t - t100) / 0.6, AMB); }, { bg: NAVY, stroke: t >= t100 ? AMB : '#2a3a33', lw: 6 });
    if (t < tQ - 0.05) stamp('RUN OUT!', 400, 560, t, tH + 0.2, { col: RED, size: 132, r: -0.07, bg: CR }); else stamp('RUN OUT!', 262, 728, t, tQ - 0.05, { col: RED, size: 84, r: -0.06, bg: CR });
    chip('INZAMAM-UL-HAQ · RUN OUT (RHODES) · 48', 752, 662, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 22), h: 44, a: fade(t, tQ + 0.5) });
    flash(t, t100, 0.16);
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper montage: the result that day, and the ending 17 days later */
  s6: t => { const S = TL.shot('s6'), d = S.dur, t17 = VR(6, 0.4), tP = VR(6, 0.62), tW = VR(6, 0.82); stripes(t * 26, true); tint('rgba(4,20,14,0.5)');
    paper(t, 0.15, { y: 524, w: 800, mast: 'KAHANI TIMES', date: 'BRISBANE · 8 MARCH 1992', head: ['SOUTH AFRICA', '20 RUN SE JEETA'], sub: 'PAKISTAN 135/2 SE 173/8 · TARGET 194', hsize: 74, rot: -0.03 });
    paper(t, tP, { x: 548, y: 972, w: 780, mast: 'KAHANI TIMES', date: 'MELBOURNE · 25 MARCH 1992', head: ['WORLD CUP', 'PAKISTAN KA!'], sub: 'FINAL: ENGLAND KO 22 RUN SE HARAYA', hsize: 74, rot: 0.03, from: -1 }); flash(t, tP + 0.3, 0.16);
    stamp('17 DIN BAAD', 540, 750, t, t17, { col: AMB, size: 84, r: -0.05, bg: 'rgba(5,24,17,0.96)' });
    const kw = pop(t, tW, 0.5); if (kw > 0) { FX.glow(930, 1150, 130, '255,210,120', 0.5 * kw); trophy(930, 1172, 0.62 * kw); } FX.confetti(t, { t0: tW, n: 90 });
    chip('INZAMAM: FINAL MEIN 42 RUN (35 GEND)', 420, 1172, { bg: PAKD, fg: '#fff', font: IF(800, 23), h: 44, a: fade(t, tP + 0.55) });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the 2023 fan vote, the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, L = tEnd - va, tV = va + L * 0.34, tQ = va + L * 0.6, ROWS = [32, 16, 8, 4, 2, 1];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#141f3d'], [0.5, '#17324a'], [0.85, '#0e3b2c'], [1, '#0a2a20']]); C.fillRect(0, 0, 1080, 1920); floodlight(56, 500, 0.5, t, 1); floodlight(1024, 500, 0.5, t, 1); topShade(0.5);
    ribbon('ICC FAN POLL · 2023', 268, pop(t, va + 0.02, 0.4), { bg: AMB, fg: G, size: 74 });
    chip('WORLD CUP KE 32 YAADGAAR LAMHE · DUNIYA BHAR KE FANS KE VOTE', 540, 356, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 22), h: 44, a: fade(t, va + 0.5) });
    ROWS.forEach((n, r) => { const y = 414 + r * 42, tr = va + 0.5 + r * (tV - va - 0.5) / 5.4; for (let i = 0; i < n; i++) { const a = fade(t, tr + i * 0.012, 0.15); if (a <= 0) continue; const x = 540 + (i - (n - 1) / 2) * Math.min(64, 900 / n), win = n === 1; C.save(); C.globalAlpha = a;
        if (win) { FX.glow(x, y + 8, 100 + 10 * Math.sin(t * 6), '255,183,3', 0.6); circle(x, y + 8, 34); fillPath(AMB, CR, 5); text('1', x, y + 10, { font: AF(44), fill: G }); } else { circle(x, y, 9 + r * 2); fillPath(r === 4 && i === 1 ? '#7fa6d9' : 'rgba(244,236,216,0.35)', 'rgba(244,236,216,0.7)', 2); } C.restore(); } });
    const kc = pop(t, tV, 0.45); card(kc, 540, 796, 960, 212, () => { text('No. 1', -430, -2, { font: AF(140), fill: AMB, align: 'left' }); text('WORLD CUP KA', 430, -58, { font: AF(50), fill: CR, align: 'right' }); text('SABSE BADA LAMHA', 430, 2, { font: AF(60), fill: AMB, align: 'right' });
      text('JONTY RHODES KA RUN OUT · 1992', 430, 62, { font: IF(800, 25), fill: TAN, align: 'right', ls: 1 }); }, { bg: NAVY, stroke: AMB, lw: 6 }); flash(t, tV, 0.18);
    chip('AAKHRI ROUND MEIN SAAMNE: DHONI KA 2011 FINAL WALA CHHAKKA', 540, 938, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 22), h: 44, a: fade(t, tV + 0.6) });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('ISSE BEHTAR FIELDING', 0, -40, { font: AF(76), fill: CR, shadow: 'rgba(0,0,0,0.45)' }); text('DEKHI HAI?', 0, 42, { font: AF(88), fill: AMB, shadow: 'rgba(0,0,0,0.45)' }); }, { x: 540, y: 1046, s: kq * (1 + 0.02 * Math.sin(t * 9)) });
    chip('COMMENT MEIN BATAIYE', 540, 1168, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 28), h: 50, a: fade(t, va + L * 0.84) }); },
    { q: 'ISSE BEHTAR FIELDING?', next: '17/5… AUR KAPIL DEV' }),
};
window.drawCover = () => { coverBase('JONTY KI UDAAN', '1992 KA WOH RUN OUT', 'WORLD CUP · BRISBANE · 8 MARCH 1992', { s1: 118, s2: 100, band: RED, c1: '#fff', c2: AMB });
  C.fillStyle = GRASS; C.fillRect(0, 1400, 1080, 240); C.fillStyle = PITCH; C.fillRect(0, 1424, 1080, 90); C.fillStyle = grad(0, 1514, 0, 1640, [[0, 'rgba(14,59,44,0)'], [1, G]]); C.fillRect(0, 1514, 1080, 130);
  FX.glow(560, 1050, 520, '255,210,140', 0.25); FX.speedLines(0.3, { cx: 1250, cy: 1050, n: 40, a: 0.12, inner: 520 });
  stumps3(0.1, 0, 790, 1424, 1.15); FX.motionStreaks(110, 1080, -1, 200, 5, 0.5);
  const hd = diver(400, 1085, 1.42, 0.3, 1.5); ball(hd[0] + 10, hd[1], 26, { rot: 0.4 });
  withT(() => { C.font = AF(96); const w = C.measureText('RUN OUT!').width + 70; rr(-w / 2, -72, w, 144, 18); fillPath(CR, RED, 10); text('RUN OUT!', 0, 6, { font: AF(96), fill: RED }); }, { x: 300, y: 790, r: -0.07 });
  chip('JAB FIELDER SUPERMAN BAN GAYA', 640, 690, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 34), h: 66 }); coverFoot(); };
ckBoot();
