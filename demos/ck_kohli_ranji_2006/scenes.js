/* CRICKET KAHANI — Kohli: Last Dance: the night of 18 December 2006 (Delhi v Karnataka, Ranji Trophy, Feroz Shah Kotla, Delhi, 17-20 December 2006). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline).
   A quiet episode: no confetti, no stamps on the night scene; the pictures stay still where the story is heavy. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const NAVY = '#1a2a52', LINE = '#2b3d36', PANEL = 'rgba(8,18,14,0.95)', SOFT = '#ffd9a0', WOOD = '#5b4737', WOOD2 = '#2a1f17';
/* stylised figures in plain whites (first-class cricket) or plain clothes: no badges, no logos, no likenesses */
const VK = person({ name: 'Young batter', height: 425, skin: '#c08a5e', hair: { style: 'spiky', color: '#120d09' } });
const VKH = person({ name: 'Young batter at home', height: 425, skin: '#c08a5e', hair: { style: 'spiky', color: '#120d09' }, top: { type: 'shirt', color: '#40577f', sleeve: 'short' }, bottom: { type: 'pants', color: '#262a3d' } });
const CAPT = person({ name: 'Captain', height: 442, skin: '#c99468', hair: { style: 'short', color: '#1b120c' }, hat: { type: 'cap', color: NAVY } });

/* ---------- this episode's own drawing ---------- */
function shadowAt(x, y, w, a = 0.3) { C.fillStyle = `rgba(0,0,0,${a})`; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function nudge(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate((hash(t * 83 | 0) - 0.5) * amt * k, (hash(t * 61 | 0) - 0.5) * amt * k); fn(); C.restore(); }
function settle(str, x, y, t, t0, size, col, a = 1) { const k = t - t0; if (k <= 0) return; const s = 1 + 0.5 * (1 - ease('expoOut', k / 0.45)); withT(() => text(str, 0, 0, { font: AF(size), fill: col }), { x, y, s, a: clamp(k / 0.18) * a }); }
function fadeOut(t, t0, d = 0.25) { return 1 - clamp((t - t0) / d); }
/* night sky with stars; k = 0 night .. 1 dawn */
function sky(t, k) { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#050a1a'], [0.55, '#111b3c'], [1, '#090f22']]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 70; i++) { const x = hash(i * 3 + 1) * 1080, y = hash(i * 7 + 2) * 1100, tw = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 1.9); C.fillStyle = `rgba(255,255,255,${(0.2 + 0.5 * tw) * (1 - k)})`; C.fillRect(x, y, 3, 3); }
  if (k > 0) { C.save(); C.globalAlpha = k; C.fillStyle = grad(0, 0, 0, 1260, [[0, '#2a3a66'], [0.6, '#e88d50'], [1, '#f9deab']]); C.fillRect(0, 0, 1080, 1920); C.restore(); } }
function moon(x, y, r, a) { if (a <= 0) return; C.save(); C.globalAlpha = a; FX.glow(x, y, r * 3.2, '200,215,255', 0.25); circle(x, y, r); fillPath('#e9edf7'); circle(x + r * 0.42, y - r * 0.16, r * 0.92); fillPath('#0b1330'); C.restore(); }
/* wall clock showing three o'clock; the second hand ticks */
function clock3(x, y, r, t) { circle(x, y, r + 14); fillPath(WOOD, WOOD2, 6); circle(x, y, r); fillPath('#e9e4d2');
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; C.strokeStyle = '#2a241a'; C.lineWidth = i % 3 ? 4 : 8; C.beginPath(); C.moveTo(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8); C.lineTo(x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92); C.stroke(); }
  C.lineCap = 'round'; C.strokeStyle = '#1c1710'; C.lineWidth = 12; C.beginPath(); C.moveTo(x, y); C.lineTo(x + r * 0.5, y); C.stroke(); C.lineWidth = 8; C.beginPath(); C.moveTo(x, y); C.lineTo(x, y - r * 0.76); C.stroke();
  const sa = Math.floor(t * 1) * TAU / 60 + 0.6; C.strokeStyle = RED; C.lineWidth = 4; C.beginPath(); C.moveTo(x, y); C.lineTo(x + Math.sin(sa) * r * 0.82, y - Math.cos(sa) * r * 0.82); C.stroke(); circle(x, y, 9); fillPath('#1c1710'); C.lineCap = 'butt'; }
/* small oil lamp: lit 1 .. 0 out (a thin line of smoke once it is out) */
function lamp(x, y, t, lit) { if (lit > 0.02) { FX.glow(x, y - 70, 420, '255,190,110', 0.42 * lit); FX.glow(x, y - 70, 150, '255,225,160', 0.5 * lit); }
  C.beginPath(); C.moveTo(x - 74, y - 16); C.quadraticCurveTo(x, y + 52, x + 74, y - 16); C.closePath(); fillPath('#a8612f', '#5e3317', 5); C.beginPath(); C.ellipse(x, y - 16, 74, 15, 0, 0, TAU); fillPath('#c57a3c', '#5e3317', 4);
  if (lit > 0.02) { const fl = 1 + 0.08 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29), h = 92 * lit * fl; C.beginPath(); C.moveTo(x, y - 22 - h); C.quadraticCurveTo(x + 30 * lit, y - 46, x, y - 18); C.quadraticCurveTo(x - 30 * lit, y - 46, x, y - 22 - h); fillPath('#ffb347');
    C.beginPath(); C.moveTo(x, y - 24 - h * 0.6); C.quadraticCurveTo(x + 14 * lit, y - 42, x, y - 22); C.quadraticCurveTo(x - 14 * lit, y - 42, x, y - 24 - h * 0.6); fillPath('#fff2c2'); }
  else { C.save(); C.strokeStyle = 'rgba(220,220,230,0.35)'; C.lineWidth = 5; C.lineCap = 'round'; C.beginPath(); C.moveTo(x, y - 24); for (let i = 1; i <= 8; i++) C.lineTo(x + Math.sin(t * 2 + i * 0.8) * 9 * i / 4, y - 24 - i * 26); C.stroke(); C.restore(); } }
/* window frame with the night outside */
function nightWindow(x, y, w, h, t) { rr(x - 16, y - 16, w + 32, h + 32, 10); fillPath(WOOD, WOOD2, 6); C.save(); rr(x, y, w, h, 4); C.clip(); C.fillStyle = grad(0, y, 0, y + h, [[0, '#0c1634'], [1, '#182550']]); C.fillRect(x, y, w, h);
  for (let i = 0; i < 12; i++) { C.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * Math.sin(t * 2 + i) ** 2})`; C.fillRect(x + hash(i * 5 + 3) * w, y + hash(i * 9 + 4) * h * 0.7, 3, 3); } moon(x + w * 0.66, y + h * 0.3, 34, 1); C.restore();
  C.fillStyle = WOOD; C.fillRect(x + w / 2 - 7, y, 14, h); C.fillRect(x, y + h / 2 - 7, w, 14); }
/* a batter seen front-on with the bat resting down */
function standBat(CH, t, x, gy, sc, { expr = 'determined', yaw = 0.14, seed = 4, pitch = 0 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; p.head.pitch = pitch; p.handR = 'fist'; p.armL.ab = 0.2; p.armR.sw = 0.3; p.armR.el = 0.5;
  drawChar(CH, p, x, gy, sc, { t }); const [wx, wy] = jointPos(CH, p, x, gy, sc, 'wriR'); bat(wx, wy, -0.24, sc); }
/* walking side-on, bat carried low */
function walkBat(CH, t, x, gy, sc, { expr = 'determined', pitch = 0.1, speed = 0.9, dir = 1 } = {}) { const p = MOVES.walk(t, { yaw: dir * Math.PI / 2, speed }); p.face.expr = expr; p.head.pitch = pitch; p.handR = 'fist'; p.armR.sw = 0.12; p.armR.el = 0.25;
  const [wx, wy] = jointPos(CH, p, x, gy, sc, 'wriR'); bat(wx, wy, dir * 0.5, sc * 0.95); drawChar(CH, p, x, gy, sc, { t }); }
/* stat cell: number over a label */
function stat(x, y, num, lab, col = CR, a = 1, size = 66) { if (a <= 0) return; text(num, x, y, { font: AF(size), fill: col, a }); text(lab, x, y + size * 0.78, { font: IF(900, 23), fill: TAN, ls: 2, a }); }

const DRAW_FN = {
  /* hook: night turns to dawn. His father died in the night… in the morning the 18-year-old went out to bat */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tH = VR(0, NP(0, 0.3)), t18 = VR(0, 0.43), tB = VR(0, 0.68); const kd = ease('inOut', clamp((t - tH + 0.1) / 1.0)); sky(t, kd); moon(850, 600, 62, 1 - kd);
    const sy = lerp(1330, 1085, kd); if (kd > 0) { FX.glow(540, sy, 620, '255,200,120', 0.55 * kd); C.save(); C.globalAlpha = kd; circle(540, sy, 128); fillPath('#ffd88a'); C.restore(); }
    C.fillStyle = kd > 0.5 ? '#16261d' : '#04070f'; for (const [hx, hw, hh] of [[60, 190, 150], [250, 150, 230], [400, 210, 120], [700, 170, 190], [870, 210, 130]]) C.fillRect(hx, 1190 - hh, hw, hh); if (kd < 1) { C.save(); C.globalAlpha = 1 - kd; rr(292, 1010, 62, 76, 4); fillPath('#ffcf7a'); FX.glow(323, 1048, 150, '255,200,120', 0.5); C.restore(); }
    C.fillStyle = '#04070f'; C.fillRect(0, 1190, 1080, 730); if (kd > 0) { C.save(); C.globalAlpha = kd; C.fillStyle = '#1f4a33'; C.fillRect(0, 1190, 1080, 730); C.restore(); }
    const dim = 1 - 0.55 * kd; chip('RAAT KO', 540, 296, { bg: 'rgba(244,236,216,0.16)', fg: CR, font: AF(54), h: 86, padX: 36, a: fade(t, 0.03, 0.15) * dim }); settle('PAPA NAHIN RAHE…', 540, 446, t, 0.14, 128, CR, dim);
    const km = pop(t, tH, 0.4); if (km > 0) withT(() => chip('AUR SUBAH', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 86, padX: 36 }), { x: 540, y: 626, s: km });
    settle('18 SAAL KA LADKA', 540, 752, t, t18, 112, '#fff'); nudge(t, tB, 0.25, 10, () => stamp('BALLEBAAZI KARNE UTRA!', 540, 884, t, tB, { col: '#fff', size: 72, r: -0.025, bg: RED }));
    if (kd > 0.02) { C.save(); C.globalAlpha = clamp(kd * 1.6); const x = lerp(300, 610, clamp((t - tH) / (d - tH))); shadowAt(x, 1196, 70, 0.35); walkBat(VK, t, x, 1190, 0.62, { pitch: 0.12 }); C.restore(); }
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, late light: the date, the ground, then the scoreboard at stumps on day two */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tK = VR(1, 0.16), tR = VR(1, NP(1, 0.33)), t4 = VR(1, 0.5), tD = VR(1, 0.7), tN = VR(1, 0.9); wideGround(t, { night: false, rows: 5, y0: 700, seed: 41, sky: ['#e3975a', '#f6dfb4'], fill: 0.34 }); tint('rgba(10,16,40,0.4)');
    dateCard('18 DEC 2006', 'FEROZ SHAH KOTLA · DILLI', 'RANJI TROPHY · DIN 2', t, { y: 336, t0: 0.1, t1: tK, size: 120 });
    nudge(t, tN, 0.25, 8, () => board('DILLI v KARNATAKA · STUMPS', [['KARNATAKA', '446', { t0: t4, col: CR }], ['DILLI', '103/5', { t0: tD, col: AMB }], ['V. KOHLI', '40*', { t0: tN, col: AMB }], ['P. BISHT', '28*', { t0: tN + 0.3, col: CR }]], t, tR, { y: 606, w: 880, rowH: 96, vsize: 62 }));
    flash(t, 0.1, 0.14, '255,235,200', 0.3); header(); caption(1, t - 0.1, d - 0.1); },
  /* the night: a room, a clock at three, a small lamp that goes out. Nothing moves fast here */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tP = VR(2, 0.55), tE = VR(2, 0.84); C.fillStyle = grad(0, 0, 0, 1920, [[0, '#070c1c'], [1, '#0c1326']]); C.fillRect(0, 0, 1080, 1920);
    const lit = 1 - ease('inOut', clamp((t - tE) / 0.7)); nightWindow(130, 400, 300, 400, t); clock3(790, 600, 128, t); C.fillStyle = '#1a130f'; C.fillRect(0, 1040, 1080, 880); rr(250, 1010, 580, 34, 8); fillPath(WOOD, WOOD2, 5); lamp(540, 990, t, lit);
    tint(`rgba(3,5,14,${0.25 + 0.3 * (1 - lit)})`);
    chip('19 DEC 2006 · RAAT QAREEB 3 BAJE', 540, 290, { bg: 'rgba(244,236,216,0.14)', fg: CR, font: AF(40), h: 70, padX: 30, a: fade(t, 0.1, 0.3) });
    text('PREM KOHLI', 540, 1140, { font: AF(96), fill: CR, a: fade(t, tP - 0.15, 0.5) }); text('VIRAT KE PAPA', 540, 1222, { font: IF(800, 32), fill: TAN, ls: 4, a: fade(t, tP + 0.1, 0.5) });
    header(0.75); caption(2, t - 0.1, d - 0.1); },
  /* close-up at first light: the phone call to his coach; then the captain says go home, and he will not */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tQ = VR(3, 0.37), tM = VR(3, NP(3, 0.62, 0.05)), tG = VR(3, 0.8), tX = VR(3, NP(3, 0.89, 0.05)) + 0.06; C.fillStyle = grad(0, 0, 0, 1920, [[0, '#2a3152'], [0.5, '#6a5562'], [1, '#221a28']]); C.fillRect(0, 0, 1080, 1920);
    FX.glow(1000, 560, 760, '255,190,120', 0.34); C.save(); C.globalAlpha = 0.1; C.fillStyle = '#ffd9a0'; C.beginPath(); C.moveTo(1080, 300); C.lineTo(1080, 760); C.lineTo(360, 1500); C.lineTo(120, 1500); C.closePath(); C.fill(); C.restore();
    const call = t < tM, said = t >= tQ; const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.3; p.head.pitch = said ? 0.02 : 0.2; p.face.expr = t >= tX ? 'determined' : said && call ? 'determined' : 'sad';
    if (call) { p.armR.sw = 1.4; p.armR.el = 2.6; p.armR.ab = 0.1; p.handR = 'fist'; } if (said && t < tM - 0.15) p.face.mouth = ['a', 'o', 'e', 'm'][(t * 9 | 0) % 4];
    const gy = groundForHead(VKH, 690, 1.85); drawChar(VKH, p, 300, gy, 1.85, { t }); if (call) { const [wx, wy] = jointPos(VKH, p, 300, gy, 1.85, 'wriR'); withT(() => { rr(-22, -92, 44, 112, 10); fillPath('#15161c', '#000', 3); }, { x: wx - 4, y: wy + 22, r: 0.12 }); }
    chip('19 DEC · SUBAH', 540, 282, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, 0.06, 0.2) });
    if (call) { chip('PHONE: VIRAT KE COACH RAJKUMAR SHARMA', 540, 350, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 26), h: 54, a: fade(t, 0.5, 0.2) }); const kb = pop(t, tQ, 0.4) * fadeOut(t, tM - 0.2, 0.2); if (kb > 0) bubble('', 690, 590, kb, { size: 66, tailX: -250, tailY: 150, fg: G, lines: ['MUJHE LAGTA HAI,', 'MUJHE KHELNA', 'CHAHIYE.'] }); }
    else { const kc = clamp((t - tM) / 0.35); C.save(); C.globalAlpha = kc; const cp = MOVES.talk(t, { yaw: -0.45, seed: 7 }); cp.face.expr = 'sad'; if (t >= tG - 0.3 && t < tX - 0.1) cp.face.mouth = ['a', 'o', 'm'][(t * 8 | 0) % 3]; drawChar(CAPT, cp, 850 + 60 * (1 - ease('out', kc)), 1068, 0.84, { t }); C.restore();
      chip('KAPTAAN MITHUN MANHAS', 800, 350, { bg: NAVY, fg: '#fff', font: IF(900, 26), h: 54, a: fade(t, tM + 0.1, 0.2) }); const kg = pop(t, tG - 0.3, 0.4) * fadeOut(t, tX - 0.1, 0.2); if (kg > 0) bubble('GHAR JAO.', 720, 520, kg, { size: 88, tailX: 110, tailY: 190, fg: G });
      nudge(t, tX, 0.25, 10, () => stamp('PAR WO NAHIN MAANE', 650, 478, t, tX, { col: '#fff', size: 78, r: -0.03, bg: RED })); }
    header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map from above: the sixth-wicket stand grows from 59/5 to 211/6; his innings counts on from 40 to 90 */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tB = VR(4, NP(4, 0.3)), t15 = VR(4, 0.52), tN = VR(4, NP(4, 0.7)) + 0.05, t90 = VR(4, 0.9); const cx = 540, cy = 742, rx = 410, ry = 168;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 760, 700, '90,170,120', 0.15); groundTop(cx, cy, rx, ry, { pl: 150, pw: 44 });
    const ph = (t * 0.85) % 2, u = ph < 1 ? ease('inOut', ph) : 1 - ease('inOut', ph - 1); dot(cx - 34, lerp(cy - 52, cy + 52, u), '#f4f1e8', { r: 13, ring: AMB }); dot(cx + 34, lerp(cy + 52, cy - 52, u), '#f4f1e8', { r: 13, ring: '#fff' });
    for (let i = 0; i < 7; i++) { const t0 = 0.5 + i * 0.85, an = TAU * hash(i * 11 + 5); if (t0 < t90 - 0.3) ballFly(t, t0, 0.7, [cx, cy + 40], [cx + Math.cos(an) * rx * 0.97, cy + Math.sin(an) * ry * 0.97], { r: 10, e: 'out' }); }
    chip('KUCHH GHANTE BAAD · 19 DEC · DIN 3', 540, 284, { bg: CR, fg: G, font: IF(900, 28), h: 56, a: fade(t, 0.05, 0.2) });
    card(pop(t, tB - 0.2, 0.4), 540, 440, 940, 196, () => { const k = ease('out', clamp((t - tB) / Math.max(0.6, t15 - tB + 0.4))), w = 860; text('6TH WICKET KI SAAJHEDAARI · KOHLI + BISHT', 0, -64, { font: IF(900, 25), fill: TAN, ls: 2 });
      rr(-w / 2, -30, w, 34, 17); fillPath('rgba(244,236,216,0.12)'); rr(-w / 2, -30, Math.max(34, w * k), 34, 17); fillPath(AMB);
      text('59/5', -w / 2, 46, { font: AF(44), fill: CR, align: 'left' }); text('211/6', w / 2, 46, { font: AF(44), fill: k >= 1 ? AMB : TAN, align: 'right' }); text(Math.round(152 * k) + ' RUN', 0, 46, { font: AF(60), fill: AMB }); }, { bg: PANEL, stroke: t >= t15 ? AMB : LINE, lw: 6 });
    const run = t >= t90 ? 90 : Math.round(lerp(40, 88, clamp((t - 0.4) / (t90 - 0.4))));
    nudge(t, t90, 0.25, 10, () => card(pop(t, 0.12, 0.4), 540, 1036, 940, 196, () => { text('V. KOHLI', -430, -58, { font: IF(900, 30), fill: TAN, align: 'left', ls: 3 }); text(String(run), -430, 28, { font: AF(128), fill: t >= t90 ? AMB : CR, align: 'left' }); text('RUN', -262, 54, { font: IF(900, 26), fill: TAN, align: 'left', ls: 2 });
      const a = fade(t, tN, 0.2); stat(-40, -4, '238', 'GEND', CR, a); stat(160, -4, '281', 'MINUTE', CR, a); stat(350, -4, '16', 'CHAUKE', AMB, a); }, { bg: PANEL, stroke: t >= t90 ? AMB : LINE, lw: 6 }));
    const ks = pop(t, t90 + 0.35, 0.4); if (ks > 0) withT(() => chip('SHATAK SE SIRF 10 RUN DOOR', 0, 0, { bg: CR, fg: G, font: AF(40), h: 66, padX: 26 }), { x: 540, y: 886, s: ks });
    flash(t, t90, 0.16, '255,220,150', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* side-on: he walks off, bat down, and leaves the ground; then the scoreboard: Delhi 308, follow-on avoided */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tW = VR(5, 0.22), tF = VR(5, NP(5, 0.72)) + 0.05, tS = VR(5, 0.88); const gy = 1090; sideGround(t, { night: false, rows: 5, y0: 650, seed: 13, gy, sky: ['#9fc6dd', '#efe3c4'], fill: 0.3 }); tint('rgba(12,18,36,0.3)');
    stumps(t, 1e9, 150, gy, 0.8); const a1 = fadeOut(t, tF - 0.15, 0.25);
    const kx = clamp((t - 0.15) / (tF + 0.5)); const x = lerp(330, 1210, ease('in', kx) * 0.5 + kx * 0.5); if (x < 1180) { shadowAt(x, gy + 6, 88); walkBat(VK, t, x, gy, 0.95, { expr: 'sad', pitch: 0.3, speed: 0.8 }); }
    if (a1 > 0) { C.save(); C.globalAlpha = a1; const ko = pop(t, 0.06, 0.35); if (ko > 0) withT(() => chip('OUT · V. KOHLI 90', 0, 0, { bg: RED, fg: '#fff', font: AF(52), h: 88, padX: 32 }), { x: 540, y: 300, s: ko });
      card(pop(t, tW, 0.4), 540, 470, 900, 190, () => { text('OUT HONE KE BAAD · KOTLA SE', 0, -40, { font: IF(900, 30), fill: TAN, ls: 3 }); text('PAPA KE ANTIM SANSKAR KE LIYE', 0, 26, { font: AF(56), fill: CR }); }, { bg: PANEL, stroke: LINE, lw: 6 }); C.restore(); }
    if (t >= tF - 0.1) { tint(`rgba(6,12,24,${0.35 * fade(t, tF - 0.1, 0.3)})`); nudge(t, tS, 0.25, 8, () => board('DILLI · PEHLI PARI', [['DILLI', '308', { t0: tF + 0.15, col: AMB, vsize: 76 }], ['P. BISHT', '156', { t0: tF + 0.4, col: CR }], ['V. KOHLI', '90', { t0: tF + 0.55, col: CR }]], t, tF, { y: 262, w: 860, rowH: 96, vsize: 62 }));
      nudge(t, tS, 0.25, 10, () => stamp('FOLLOW-ON SE BACH GAYE', 540, 780, t, tS, { col: G, size: 76, r: -0.025, bg: AMB })); chip('KARNATAKA 446 · BADHAT 138 · MATCH DRAW', 540, 900, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 27), h: 56, a: fade(t, tF + 0.6, 0.2) }); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* front page under our own masthead, then his words, later */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tQ = VR(6, 0.24), tD = VR(6, NP(6, 0.44)), tP = VR(6, NP(6, 0.69)); stripes(t * 14, true); tint('rgba(8,10,26,0.74)'); FX.glow(540, 560, 720, '255,200,140', 0.15);
    paper(t, 0.06, { y: 520, mast: 'KAHANI TIMES', date: 'DILLI · DECEMBER 2006', head: ['PITA KO KHOYA,', 'PHIR BHI 90'], sub: 'V. KOHLI 90 (238 GEND) · DILLI v KARNATAKA', hsize: 88, rot: -0.03, w: 900 });
    card(pop(t, tQ - 0.15, 0.45), 540, 968, 960, 290, () => { text('“', -440, -52, { font: AF(170), fill: AMB, align: 'left' }); text('MANN MEIN BAS EK BAAT THI…', 20, -92, { font: IF(900, 30), fill: TAN, ls: 2, a: fade(t, tQ, 0.3) });
      text('DESH KE LIYE KHELNA HAI,', 20, -26, { font: AF(60), fill: CR, a: fade(t, tD - 0.1, 0.3) }); text('WO SAPNA PAPA KE LIYE JEENA HAI.', 0, 48, { font: AF(56), fill: AMB, a: fade(t, tP - 0.1, 0.3) });
      text('— VIRAT KOHLI, BAAD MEIN', 0, 112, { font: IF(800, 24), fill: TAN, ls: 3, a: fade(t, tP + 0.2, 0.3) }); }, { bg: 'rgba(8,18,14,0.97)', stroke: AMB, lw: 6 });
    flash(t, 0.06, 0.12, '255,240,220', 0.25); header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { stripes(t * 22); tint('rgba(6,12,30,0.62)'); FX.glow(540, 600, 720, '255,183,3', 0.2);
    chip('AB AAPKI BAARI', 540, 290, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    settle('VIRAT KI', 540, 450, t, 0.12, 110, CR); settle('KAUN SI PARI', 540, 600, t, 0.35, 150, AMB); settle('SABSE YAAD HAI?', 540, 750, t, 0.6, 110, CR);
    const kb = pop(t, 0.9, 0.45); if (kb > 0) { withT(() => bat(0, 0, 0.9, 1.15), { x: 470, y: 930, s: kb }); ball(668, 960 + Math.sin(t * 3) * 8, 40 * kb, { rot: t * 2 }); }
    const kq = pop(t, VR(7, NP(7, 0.28)), 0.4); if (kq > 0) withT(() => chip('COMMENT MEIN BATAIYE', 0, 0, { bg: RED, fg: '#fff', font: AF(54), h: 90, padX: 32 }), { x: 540, y: 1160, s: kq, r: -0.02 }); },
    { q: 'KAUN SI PARI SABSE YAAD?', next: 'AHMEDABAD 2023 FINAL' }),
};
window.drawCover = () => { coverBase('18 DEC 2006 KI RAAT', 'PAPA NAHIN RAHE…', 'AUR VIRAT BATTING KARNE GAYA', { s1: 104, s2: 110, band: RED, c1: '#fff', c2: AMB });
  C.fillStyle = grad(0, 640, 0, 1640, [[0, 'rgba(6,10,30,0)'], [0.25, 'rgba(6,10,30,0.6)'], [1, 'rgba(6,10,30,0.35)']]); C.fillRect(0, 640, 1080, 1280); FX.glow(540, 1280, 760, '255,190,110', 0.42); FX.glow(880, 770, 220, '200,215,255', 0.3); circle(880, 770, 58); fillPath('#e9edf7');
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); standBat(VK, 0.4, 560, groundForHead(VK, 900, 2.25), 2.25, { yaw: -0.08, expr: 'determined' }); C.restore();
  withT(() => chip('18 SAAL', 0, 0, { bg: CR, fg: G, font: AF(60), h: 96, padX: 30 }), { x: 190, y: 1010, r: -0.05 }); withT(() => chip('90 RUN', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 96, padX: 30 }), { x: 900, y: 1120, r: 0.05 });
  withT(() => chip('RANJI TROPHY · DILLI v KARNATAKA', 0, 0, { bg: RED, font: AF(52), h: 96, padX: 30 }), { x: 540, y: 1560, r: -0.02 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
