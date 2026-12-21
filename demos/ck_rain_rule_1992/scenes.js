/* CRICKET KAHANI — Kaala Sach: 22 run, 1 gend (England v South Africa, World Cup semi-final, Sydney Cricket Ground, 22 March 1992). Vertical 1080x1920.
   The thread through the scenes is the equation itself, "GEND / RUN": 13 and 22 when the rain comes, then what the rule did to each number.
   Only figures the sources give are shown (252/6 in 45, 231/6 after 42.5, 22 off 13, 22 off 7, 22 off 1, the true 21, 232/6, 19 runs).
   England's 45 overs are drawn as plain equal blocks: nothing about any single over is invented.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const NAVY = '#081226', NAVY2 = '#0e1d3a', ENG = '#6fb1e4', ENGD = '#234f8a', SAG = '#1f8a55', SAD = '#0f5a36', LED = '#ffb21a', LEDR = '#ff5a4a', LINE = '#2c3b55', WB = '#f4f1e8', WS = '#9aa3a8', PANEL = 'rgba(6,12,24,0.96)', MIST = '#9db4d6';
/* stylised figures in plain kits (light blue and green, as the two sides wore): no badges, no logos, no likeness */
const SAB = kitOf(SAG, SAD, { name: 'Batter', height: 440, skin: '#e2b490', hair: { style: 'short', color: '#6b5230' }, pants: SAG });
const ENB = kitOf(ENG, ENGD, { name: 'Bowler', height: 436, skin: '#9a6a48', hair: { style: 'short', color: '#17100b' }, pants: ENG });

/* ---------- this episode's own drawing ---------- */
function wball(x, y, r, rot = 0) { ball(x, y, r, { rot, col: WB, seam: WS }); }
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.5 * (1 - ease('expoOut', k / 0.3)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function night(top = '#040916') { C.fillStyle = grad(0, 0, 0, 1920, [[0, top], [0.55, NAVY2], [1, '#0a1a14']]); C.fillRect(0, 0, 1080, 1920); }
function storm(t, k, y = 240, n = 7) { if (k <= 0) return; C.save(); C.globalAlpha = clamp(k); clouds(t, n, y, 5, 16, '#2a3653'); clouds(t + 40, n - 2, y + 70, 9, 24, '#1c2640'); C.restore(); }
function rainFx(t, a, n = 260) { if (a > 0) FX.rain(t, { n, a: 0.5 * clamp(a), wind: -0.22, speed: 1700, len: 40 }); }
/* an electronic scoreboard: dark panel, lamp-coloured figures, a fine grid over them */
function ledPanel(x, y, w, h, k, fn, { hot = false } = {}) { if (k <= 0) return; withT(() => { rr(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36, 26); fillPath('#1a2232', hot ? LED : '#3a475e', 6); rr(-w / 2, -h / 2, w, h, 14); fillPath('#04060a');
  C.save(); rr(-w / 2, -h / 2, w, h, 14); C.clip(); fn(); C.fillStyle = 'rgba(0,0,0,0.26)'; for (let yy = -h / 2; yy < h / 2; yy += 7) C.fillRect(-w / 2, yy, w, 2); for (let xx = -w / 2; xx < w / 2; xx += 7) C.fillRect(xx, -h / 2, 2, h); C.restore(); }, { x, y, s: k }); }
function led(str, x, y, size, col = LED, o = {}) { text(str, x, y, Object.assign({ font: AF(size), fill: col, shadow: [col, 22] }, o)); }
/* a figure that flips to a new value at t0 */
function flip(a, b, x, y, size, t, t0, col = LED, col2 = col) { const u = (t - t0) / 0.28; if (u <= 0) return led(a, x, y, size, col); const k = clamp(u); withT(() => led(k < 0.5 ? a : b, 0, 0, size, k < 0.5 ? col : col2), { x, y, sy: Math.max(0.04, Math.abs(1 - 2 * k)), sx: 1 }); }
function clock12(x, y, r, k) { withT(() => { circle(0, 0, r); fillPath(CR, NAVY, 5); C.beginPath(); C.moveTo(0, 0); C.arc(0, 0, r - 7, -Math.PI / 2, -Math.PI / 2 + TAU * (12 / 60) * clamp(k)); C.closePath(); fillPath(RED); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; C.beginPath(); C.moveTo(Math.cos(a) * (r - 6), Math.sin(a) * (r - 6)); C.lineTo(Math.cos(a) * (r - 1), Math.sin(a) * (r - 1)); C.strokeStyle = NAVY; C.lineWidth = 3; C.stroke(); } circle(0, 0, 4); fillPath(NAVY); }, { x, y }); }
/* the equation tile: a label over a figure, with an optional struck-out old figure */
function eqTile(x, y, w, h, lab, val, { col = CR, old = '', stroke = LINE, vsize = 120 } = {}) { box(x, y, w, h, { bg: PANEL, stroke, lw: 6 }); text(lab, x, y - h / 2 + 32, { font: IF(900, 26), fill: TAN, ls: 4 });
  if (old) { C.font = AF(vsize * 0.52); const ow = C.measureText(old).width; text(old, x - w / 2 + 34, y + 30, { font: AF(vsize * 0.52), fill: '#7f8da6', align: 'left' }); C.fillStyle = RED; C.fillRect(x - w / 2 + 28, y + 28, ow + 12, 7); text(val, x + w / 2 - 34, y + 30, { font: AF(vsize), fill: col, align: 'right' }); }
  else text(val, x, y + 30, { font: AF(vsize), fill: col }); }
function wetGround(gy) { C.fillStyle = grad(0, gy, 0, gy + 400, [[0, 'rgba(160,190,235,0.16)'], [1, 'rgba(160,190,235,0)']]); C.fillRect(0, gy, 1080, 400); }

const DRAW_FN = {
  /* hook: the scoreboard nobody could believe; then the rain that caused it */
  s0: t => { const S = TL.shot('s0'), d = S.dur, t22 = VR(0, 0.18), tA = VR(0, NP(0, 0.3)) + 0.05, tB = VR(0, NP(0, 0.7)) + 0.05, tR = VR(0, 0.8);
    night(); FX.glow(540, 660, 760, '255,178,26', 0.14); storm(t, fade(t, tB - 0.2, 0.6), 250); FX.speedLines(t, { cx: 540, cy: 660, n: 36, a: 0.05, inner: 520 });
    chip('WORLD CUP SEMI-FINAL · 1992', 540, 276, { bg: CR, fg: G, font: AF(48), h: 82, padX: 32, a: fade(t, 0.04, 0.15) });
    shake(t, t22, 0.35, 20, () => shake(t, 0.12, 0.3, 16, () => ledPanel(540, 640, 900, 520, pop(t, 0.06, 0.3), () => {
      led('SOUTH AFRICA KO CHAHIYE', 0, -206, 40, CR, { ls: 3 }); C.fillStyle = '#1d2636'; C.fillRect(-2, -166, 4, 400);
      led('GEND', -225, -138, 44, MIST, { ls: 6 }); led('RUN', 225, -138, 44, MIST, { ls: 6 });
      slam('1', -225, 78, t, 0.12, 290, LEDR, { shadow: [LEDR, 26] }); slam('22', 225, 78, t, t22, 290, LED, { shadow: [LED, 26] }); }, { hot: t >= t22 })));
    const ka = pop(t, tA, 0.4); if (ka > 0) withT(() => chip('SABSE AJEEB SCOREBOARD', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 94, padX: 34 }), { x: 540, y: 976, s: ka, r: -0.02 });
    const kr = pop(t, tR, 0.4); if (kr > 0) withT(() => { chip('12 MINUTE KI BARISH', 46, 0, { bg: RED, fg: '#fff', font: AF(58), h: 96, padX: 34 }); clock12(-238, 0, 40, (t - tR) / 0.8); }, { x: 540, y: 1100, s: kr, r: 0.015 });
    rainFx(t, fade(t, tB, 0.5)); flash(t, 0.12, 0.2); flash(t, t22, 0.2, '255,220,150', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide under lights: the date, the ground, the two sides, and whose first World Cup it was */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, 0.3), tV = VR(1, NP(1, 0.42)) + 0.05, tF = VR(1, NP(1, 0.72)) + 0.05;
    night('#071026'); floodlight(96, 598, 0.62, t, 1); floodlight(984, 598, 0.62, t, 1); crowd(820, 6, t, 5); const gy = 1080; C.fillStyle = G; C.fillRect(0, gy, 1080, 840); C.beginPath(); C.moveTo(480, gy); C.lineTo(600, gy); C.lineTo(700, gy + 480); C.lineTo(380, gy + 480); C.closePath(); fillPath(TAN);
    dateCard('22 MARCH 1992', 'SYDNEY CRICKET GROUND', 'WORLD CUP · SEMI-FINAL · DAY/NIGHT', t, { y: 345, t0: 0.12, t1: tG, size: 118 });
    vsChips('ENGLAND', ENGD, 'SOUTH AFRICA', SAG, 690, pop(t, tV, 0.45), { mid: CR });
    chip('TOSS: SOUTH AFRICA · PEHLE GENDBAAZI', 540, 772, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 25), h: 48, a: fade(t, tV + 0.45, 0.25) });
    const pe = MOVES.idle(t, { seed: 2 }); pe.yaw = 0.5; drawChar(ENB, pe, 250, 1204, 0.56, { t }); const ps = MOVES.idle(t, { seed: 6 }); ps.yaw = -0.5; ps.handR = 'fist'; drawChar(SAB, ps, 830, 1204, 0.56, { t }); { const [wx, wy] = jointPos(SAB, ps, 830, 1204, 0.56, 'wriR'); bat(wx, wy + 2, 0.08, 0.5); }
    if (t >= tF) FX.glow(830, 1080, 240, '242,194,48', 0.3 * fade(t, tF, 0.3));
    const kf = pop(t, tF, 0.4); if (kf > 0) withT(() => chip('SOUTH AFRICA: PEHLA WORLD CUP', 0, 0, { bg: AMB, fg: G, font: AF(52), h: 88, padX: 30 }), { x: 540, y: 878, s: kf, r: -0.015 });
    flash(t, 0.12, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard and stats: England's innings, and the five overs that were never bowled */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tS = VR(2, 0.24), tH = VR(2, NP(2, 0.36)) + 0.05, tO = VR(2, NP(2, 0.52)) + 0.05, tX = VR(2, 0.93);
    stripes(t * 22); tint('rgba(6,14,38,0.72)'); FX.glow(540, 480, 640, '111,177,228', 0.16);
    board('ENGLAND · PEHLI PARI', [['SCORE', '252/6', { t0: tS, col: AMB, vsize: 76 }], ['OVER', '45', { t0: tS - 0.5, col: CR }], ['GRAEME HICK', '83 (90 GEND)', { t0: tH, col: ENG, vsize: 54 }]], t, 0.06, { y: 250, rowH: 100 });
    const n = Math.round(45 * clamp((t - tO - 0.1) / Math.max(0.4, tX - tO - 0.3))), done = t >= tX;
    shake(t, tX, 0.3, 12, () => card(pop(t, tO, 0.4), 540, 838, 960, 250, () => { text('TAY WAQT MEIN 50 OVER?', -446, -88, { font: IF(900, 26), fill: TAN, align: 'left', ls: 2 });
      for (let i = 0; i < 50; i++) { const x = -446 + i * 17.9, miss = i >= 45; rr(x, -52, 13.6, 56, 3); fillPath(miss ? (done ? 'rgba(179,32,42,0.9)' : 'rgba(244,236,216,0.12)') : i < n ? ENG : 'rgba(244,236,216,0.12)'); }
      text('1', -446, 30, { font: IF(900, 20), fill: TAN, align: 'left' }); text('50', 446, 30, { font: IF(900, 20), fill: TAN, align: 'right' });
      const k = pop(t, tX, 0.35); if (k > 0) withT(() => text('6:10 PM TAK SIRF 45 OVER', 0, 0, { font: AF(66), fill: AMB }), { x: 0, y: 78, s: k }); }, { bg: PANEL, stroke: done ? AMB : LINE, lw: 6 }));
    chip('SOUTH AFRICA KA TARGET: 45 OVER MEIN 253', 540, 1036, { bg: SAG, fg: '#fff', font: IF(900, 30), h: 60, padX: 26, a: fade(t, tX + 0.3, 0.25) });
    flash(t, tS, 0.16, '255,220,150', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up: the batter under the lights, the equation beside him, and the first drops */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tN = VR(3, NP(3, 0.42)) + 0.05, t22 = VR(3, 0.64), tRn = VR(3, NP(3, 0.8)) + 0.05, wet = fade(t, tRn - 0.5, 0.9);
    night('#060d20'); FX.glow(140, 360, 520, '255,240,200', 0.22); crowd(560, 7, t, 11); C.fillStyle = '#0a2a20'; C.fillRect(0, 840, 1080, 1080); storm(t, fade(t, tN, 1.2), 330, 6);
    const sc = 1.72, x = 300, gy = groundForHead(SAB, 700, sc), p = MOVES.idle(t, { seed: 4 }); p.yaw = 0.35; p.handL = 'fist'; p.face.expr = t >= tRn ? 'sad' : 'determined'; if (t >= tRn) { p.face.gazeY = -0.6; p.lean = -0.06; }
    C.fillStyle = 'rgba(0,0,0,0.35)'; C.beginPath(); C.ellipse(x, gy + 8, 150, 16, 0, 0, TAU); C.fill(); { const [wx, wy] = jointPos(SAB, p, x, gy, sc, 'wriL'); bat(wx, wy + 4, 0.06, 1.5); } drawChar(SAB, p, x, gy, sc, { t });
    C.fillStyle = grad(0, 1100, 0, 1500, [[0, 'rgba(8,18,38,0)'], [1, 'rgba(8,18,38,0.94)']]); C.fillRect(0, 1100, 1080, 420);
    chip('SOUTH AFRICA 231/6 · 42.5 OVER', 540, 288, { bg: CR, fg: G, font: AF(46), h: 78, padX: 30, a: fade(t, 0.3, 0.2) });
    const kc = pop(t, tN, 0.4); if (kc > 0) shake(t, t22, 0.3, 10, () => withT(() => { text('JEET KE LIYE', 0, -196, { font: IF(900, 26), fill: TAN, ls: 4 }); eqTile(0, -80, 440, 190, 'GEND', '13', { vsize: 108 }); if (t >= t22 - 0.15) eqTile(0, 134, 440, 190, 'RUN', '22', { col: AMB, stroke: AMB, vsize: 108 }); }, { x: 792, y: 640, s: kc }));
    text('CREASE PAR', 792, 904, { font: IF(900, 24), fill: TAN, ls: 4, a: fade(t, t22 + 0.3, 0.25) }); chip('BRIAN McMILLAN', 792, 960, { bg: SAG, fg: '#fff', font: AF(40), h: 66, padX: 24, a: fade(t, t22 + 0.3, 0.25) }); chip('DAVE RICHARDSON', 792, 1038, { bg: SAD, fg: '#fff', font: AF(40), h: 66, padX: 24, a: fade(t, t22 + 0.5, 0.25) });
    tint(`rgba(6,10,24,${0.3 * wet})`); rainFx(t, wet, 320); if (t >= tRn) shake(t, tRn, 0.3, 14, () => stamp('BARISH!', 310, 470, t, tRn, { col: '#fff', size: 104, r: -0.05, bg: ENGD }));
    flash(t, tRn, 0.18, '200,220,255', 0.4); header(); caption(3, t - 0.1, d - 0.1); },
  /* the rule as a diagram: 45 equal blocks, the two cheapest taken out, and what that does to each side of the equation */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tO = VR(4, 0.1), tR = VR(4, NP(4, 0.19)) + 0.05, tT = VR(4, 0.3), tE = VR(4, 0.62), t1 = VR(4, NP(4, 0.88)) + 0.15, tG = tO + 0.9, hit = t >= t1;
    stripes(t * 18); tint('rgba(5,12,34,0.8)'); storm(t, 0.5, 150, 5); rainFx(t, 0.45 * (1 - fade(t, tR, 1.5)), 200);
    chip('1992 KA BARISH RULE', 540, 288, { bg: CR, fg: G, font: AF(50), h: 82, padX: 32, a: fade(t, 0.05, 0.2) });
    const km = pop(t, 0.12, 0.4); if (km > 0) withT(() => { chip('12 MINUTE', 30, 0, { bg: ENGD, fg: '#fff', font: AF(46), h: 76, padX: 28 }); clock12(-132, 0, 32, (t - 0.15) / 0.7); }, { x: 286, y: 398, s: km });
    const ko = pop(t, tO, 0.4); if (ko > 0) withT(() => chip('2 OVER KATE', 0, 0, { bg: RED, fg: '#fff', font: AF(46), h: 76, padX: 28 }), { x: 790, y: 398, s: ko, r: 0.02 });
    card(pop(t, tR, 0.4), 540, 646, 960, 320, () => { text('ENGLAND KE 45 OVER', -446, -122, { font: IF(900, 25), fill: TAN, align: 'left', ls: 2 });
      text('ZYADA RUN', -446, 128, { font: IF(900, 20), fill: MIST, align: 'left', ls: 2 }); text('SABSE KAM RUN', 446, 128, { font: IF(900, 20), fill: t >= tE ? AMB : MIST, align: 'right', ls: 2 });
      const e = ease('out', clamp((t - tE) / 0.5)); for (let i = 0; i < 45; i++) { const last = i >= 43, col = last && t >= tE ? AMB : ENG, bx = -446 + i * 19.9, lift = last ? -34 * e : 0; C.globalAlpha = fade(t, tR + 0.25 + i * 0.012, 0.15) * (last || t < tE ? 1 : 0.55); rr(bx, -74 + lift, 15, 150, 4); fillPath(col); C.globalAlpha = 1; }
      if (t >= tE) { C.strokeStyle = AMB; C.lineWidth = 5; rr(-446 + 43 * 19.9 - 8, -74 - 34 * e - 8, 51, 166, 8); C.stroke(); }
      const k2 = pop(t, tE + 0.3, 0.35); if (k2 > 0) withT(() => chip('YEH 2 OVER HATE', 0, 0, { bg: AMB, fg: G, font: AF(38), h: 60, padX: 22 }), { x: 240, y: -122, s: k2 });
      const k1 = pop(t, t1, 0.35); if (k1 > 0) withT(() => { rr(-200, -70, 400, 140, 18); fillPath(RED); text('= SIRF 1 RUN', 0, 6, { font: AF(76), fill: '#fff' }); }, { x: -60, y: 4, s: k1, r: -0.03 }); }, { bg: PANEL, stroke: hit ? AMB : LINE, lw: 6 });
    const kt = pop(t, tO + 0.25, 0.4); if (kt > 0) shake(t, t1, 0.3, 12, () => shake(t, tG, 0.25, 8, () => withT(() => { eqTile(-245, 0, 460, 190, 'TARGET', hit ? '252' : '253', { col: hit ? AMB : CR, old: hit ? '253' : '', stroke: hit ? AMB : LINE, vsize: 104 });
      const g = t >= tG; eqTile(245, 0, 460, 190, 'GEND', g ? '1' : '13', { col: g ? LEDR : CR, old: g ? '13' : '', stroke: g ? LEDR : LINE, vsize: 104 }); }, { x: 540, y: 936, s: kt })));
    flash(t, tG, 0.14, '255,120,100', 0.3); flash(t, t1, 0.18, '255,220,150', 0.4); header(); caption(4, t - 0.1, d - 0.1); },
  /* the ground's scoreboard over the crowd: the balls flip from 13 to 7 to 1, and the figure it got wrong */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tA = VR(5, 0.2), tB = VR(5, NP(5, 0.42)) + 0.12, tC = VR(5, NP(5, 0.6)) + 0.05, tD = VR(5, 0.9);
    night('#050a1a'); floodlight(84, 1010, 0.5, t, 1); floodlight(996, 1010, 0.5, t, 1); C.fillStyle = '#131c2c'; C.fillRect(250, 880, 36, 240); C.fillRect(794, 880, 36, 240); crowd(1010, 6, t * (t >= tB ? 0.3 : 1), 21); wetGround(1240); storm(t, 0.7, 130, 5); rainFx(t, 0.35, 160);
    const balls = t >= tB ? '1' : t >= tA ? '7' : '13';
    shake(t, tB, 0.4, 22, () => shake(t, tA, 0.25, 10, () => ledPanel(540, 600, 920, 600, pop(t, 0.05, 0.3), () => {
      led('SOUTH AFRICA NEED', 0, -238, 46, CR, { ls: 4 }); led('22', -196, -60, 280, LED); led('RUNS', 210, -40, 150, LED);
      C.fillStyle = '#1d2636'; C.fillRect(-400, 84, 800, 4); led('OFF', -300, 190, 92, MIST);
      if (t < tA) led('13', -70, 186, 190, CR); else if (t < tB) flip('13', '7', -70, 186, 190, t, tA, CR, LED); else flip('7', '1', -70, 186, 190, t, tB, LED, LEDR);
      led(balls === '1' && t >= tB + 0.14 ? 'BALL' : 'BALLS', 220, 190, 120, t >= tB + 0.14 ? LEDR : MIST); }, { hot: t >= tB })));
    if (t >= tC) { const k = pop(t, tC, 0.4); withT(() => { rr(-250, -74, 500, 148, 18); fillPath(CR, RED, 8); text('ASAL MEIN', -120, -22, { font: IF(900, 30), fill: G, ls: 2 }); text('CHAHIYE THE', -120, 24, { font: IF(900, 30), fill: G, ls: 2 }); text('21', 140, 6, { font: AF(128), fill: RED }); }, { x: 770, y: 964, s: k, r: 0.04 }); }
    if (t >= tD) shake(t, tD, 0.3, 12, () => stamp('NAMUMKIN!', 300, 1122, t, tD, { col: '#fff', size: 92, r: -0.05, bg: RED }));
    flash(t, tA, 0.14, '255,220,150', 0.3); flash(t, tB, 0.22, '255,120,100', 0.5); header(); caption(5, t - 0.1, d - 0.1); },
  /* side-on: the last ball is pushed for one; the result; then the front page and the method that came out of it */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tL = VR(6, 0.2), tW = VR(6, NP(6, 0.3)) + 0.05, tM = VR(6, NP(6, 0.5)) + 0.05, tDL = VR(6, 0.84);
    if (t < tM) { const gy = 1096, bx = 836; night('#060d20'); floodlight(150, 120, 0.9, t, 1); floodlight(930, 120, 0.9, t, 1); crowd(620, 6, t, 7); C.fillStyle = G; C.fillRect(0, 850, 1080, 1070); C.fillStyle = TAN; C.fillRect(0, gy, 1080, 120); wetGround(gy + 120);
      const sw = t < tL - 0.12 ? 0 : t < tL ? ease('out', (t - (tL - 0.12)) / 0.12) * 0.45 : Math.max(0.15, 0.45 - (t - tL) / 2), hitB = t >= tL;
      stumps(t, 1e9, bx + 118, gy, 0.8); const bp = battingPose(t, sw, 0, -1.25); C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(bx, gy + 6, 92, 11, 0, 0, TAU); C.fill(); drawChar(SAB, bp, bx, gy, 0.95, { t }); { const [wx, wy] = jointPos(SAB, bp, bx, gy, 0.95, 'wriR'); bat(wx, wy, lerp(2.5, 1.5, sw / 0.45), 0.9); }
      const kb = clamp((t - (tL - 0.75)) / 0.5), bpz = bowlPose(t, kb, 1.25); drawChar(ENB, t > tL - 0.25 ? MOVES.idle(t, { seed: 3 }) : bpz, 150 + 60 * kb, gy, 0.8, { t });
      if (!hitB) ballFly(t, tL - 0.42, 0.42, [230, 800], [bx - 70, 1010], { arc: -40, r: 15, col: WB }); else ballFly(t, tL, 1.4, [bx - 70, 1010], [430, gy - 6], { arc: 12, r: 15, col: WB, e: 'out', keep: true });
      chip('AAKHRI GEND · CHRIS LEWIS → BRIAN McMILLAN', 540, 288, { bg: CR, fg: G, font: IF(900, 32), h: 64, padX: 26, a: fade(t, 0.06, 0.2) });
      if (t < tW) stamp('1 RUN', 290, 490, t, tL + 0.15, { col: G, size: 120, r: -0.05, bg: AMB });
      card(pop(t, tL + 0.5, 0.4), 790, 490, 440, 180, () => { text('SOUTH AFRICA', 0, -52, { font: IF(900, 26), fill: TAN, ls: 3 }); text('232/6', 0, 24, { font: AF(96), fill: CR }); }, { bg: PANEL, stroke: LINE, lw: 6 });
      if (t >= tW) shake(t, tW, 0.3, 12, () => { const k = pop(t, tW, 0.4); withT(() => { rr(-250, -100, 500, 200, 22); fillPath(ENGD, CR, 6); text('ENGLAND', 0, -56, { font: IF(900, 30), fill: CR, ls: 5 }); text('19 RUN SE JEETA', 0, 8, { font: AF(66), fill: '#fff' }); text('FINAL MEIN', 0, 66, { font: IF(900, 26), fill: AMB, ls: 4 }); }, { x: 290, y: 490, s: k, r: -0.02 }); });
      flash(t, tL, 0.14, '255,240,220', 0.3); }
    else { stripes(t * 20); tint('rgba(5,12,34,0.72)'); FX.glow(540, 880, 620, '255,183,3', 0.16 * fade(t, tDL, 0.3));
      C.save(); C.translate(540, 462); C.scale(0.68, 0.68); C.translate(-540, -462); paper(t, tM, { y: 462, mast: 'KAHANI TIMES', date: 'SYDNEY · 22 MARCH 1992', head: ['1 GEND MEIN', '22 RUN?'], sub: 'ENGLAND FINAL MEIN · SOUTH AFRICA BAHAR', hsize: 96, rot: -0.025, w: 900 }); C.restore();
      shake(t, tDL, 0.3, 12, () => card(pop(t, tM + 0.5, 0.4), 540, 900, 960, 400, () => { text('NAYA HISAAB', 0, -164, { font: IF(900, 28), fill: TAN, ls: 6 });
        const k = pop(t, tDL, 0.35); if (k > 0) withT(() => text('DUCKWORTH-LEWIS', 0, 0, { font: AF(104), fill: AMB }), { x: 0, y: -80, s: k });
        text('FRANK DUCKWORTH · TONY LEWIS', 0, 2, { font: IF(900, 28), fill: CR, ls: 2, a: fade(t, tDL + 0.25, 0.25) });
        chip('PEHLI BAAR: 1 JAN 1997 · ZIMBABWE v ENGLAND, HARARE', 0, 70, { bg: ENGD, fg: '#fff', font: IF(900, 27), h: 54, padX: 20, a: fade(t, tDL + 0.45, 0.25) });
        chip('1999 WORLD CUP KA RAIN RULE', 0, 140, { bg: 'rgba(244,236,216,0.12)', fg: TAN, font: IF(900, 27), h: 54, padX: 20, a: fade(t, tDL + 0.65, 0.25) }); }, { bg: PANEL, stroke: t >= tDL ? AMB : LINE, lw: 6 }));
      flash(t, tM, 0.14); flash(t, tDL, 0.18, '255,220,150', 0.35); }
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, with the two equations side by side; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = Math.min(VR(7, 0.14), tEnd - 0.9); stripes(t * 26, true); tint('rgba(5,12,34,0.78)'); FX.glow(540, 620, 640, '111,177,228', 0.16); rainFx(t, 0.18, 120);
    chip('SEMI-FINAL 1992 · SYDNEY', 540, 288, { bg: CR, fg: G, font: AF(46), h: 78, padX: 30, a: fade(t, 0.05, 0.2) });
    const ka = pop(t, 0.1, 0.4), kb = pop(t, 0.4, 0.4);
    if (ka > 0) withT(() => { box(0, 0, 430, 330, { bg: PANEL, stroke: LINE, lw: 6 }); text('BARISH SE PEHLE', 0, -122, { font: IF(900, 24), fill: TAN, ls: 3 }); text('13 GEND', 0, -40, { font: AF(96), fill: CR }); text('22 RUN', 0, 72, { font: AF(96), fill: AMB }); }, { x: 262, y: 600, s: ka, r: -0.02 });
    if (kb > 0) withT(() => { box(0, 0, 430, 330, { bg: PANEL, stroke: LEDR, lw: 6 }); text('12 MINUTE BAAD', 0, -122, { font: IF(900, 24), fill: TAN, ls: 3 }); text('1 GEND', 0, -40, { font: AF(96), fill: LEDR }); text('21 RUN', 0, 72, { font: AF(96), fill: AMB }); }, { x: 818, y: 600, s: kb, r: 0.02 });
    if (kb > 0) withT(() => { poly([[-34, -26], [10, -26], [10, -52], [48, 0], [10, 52], [10, 26], [-34, 26]]); fillPath(CR, G, 5); }, { x: 540, y: 600, s: kb });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('NAINSAAFI?', 0, 0, { bg: RED, fg: '#fff', font: AF(120), h: 170, padX: 50 }), { x: 540, y: 940, s: kq, r: -0.02 }); },
    { q: 'NAINSAAFI HUI THI?', next: '2007: MISBAH KA SCOOP' }),
};
window.drawCover = () => { coverBase('1 GEND, 22 RUN!', '1992 WORLD CUP SEMI-FINAL', 'BARISH KA WOH RULE', { s1: 118, s2: 80, band: RED, c1: '#fff', c2: AMB }); tint('rgba(5,12,34,0.45)');
  rr(60, 210, 960, 160, 26); fillPath(RED); text('1 GEND, 22 RUN!', 540, 296, { font: AF(118), fill: '#fff' }); text('1992 WORLD CUP SEMI-FINAL', 540, 460, { font: AF(80), fill: AMB }); chip('BARISH KA WOH RULE', 540, 570, { bg: CR, fg: G, font: IF(900, 36), h: 74 });
  storm(3, 0.8, 640, 6); FX.glow(700, 1150, 700, '111,177,228', 0.3);
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1500); C.clip(); const p = MOVES.idle(0.4, { seed: 4 }); p.yaw = -0.3; p.handR = 'fist'; p.face.expr = 'sad'; p.face.gazeY = -0.6; const gy = groundForHead(SAB, 930, 1.7); drawChar(SAB, p, 800, gy, 1.7, { t: 0.4 }); { const [wx, wy] = jointPos(SAB, p, 800, gy, 1.7, 'wriR'); bat(wx, wy + 4, -0.06, 1.5); } C.restore();
  ledPanel(300, 960, 430, 470, 1, () => { led('SOUTH AFRICA NEED', 0, -180, 34, CR, { ls: 2 }); led('22', 0, -60, 190, LED); led('RUNS OFF', 0, 62, 54, MIST, { ls: 3 }); led('1 BALL', 0, 150, 96, LEDR); }, { hot: true });
  FX.rain(2.2, { n: 300, a: 0.4, wind: -0.22, len: 44 });
  withT(() => chip('12 MINUTE KI BARISH', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 88, padX: 26 }), { x: 320, y: 1300, r: -0.03 });
  withT(() => chip('NAINSAAFI YA NIYAM?', 0, 0, { bg: RED, font: AF(70), h: 112, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
