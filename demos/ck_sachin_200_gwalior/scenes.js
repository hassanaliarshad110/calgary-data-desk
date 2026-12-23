/* CRICKET KAHANI — Record Book: 200*, Sachin ka pehla double (India v South Africa, 2nd ODI, Captain Roop Singh Stadium, Gwalior, 24 February 2010). Vertical 1080x1920.
   The thread through the scenes is a run meter from 0 to 200 with a red line at 194, the record of the day: it is set up, climbed, crossed, held one short at 199, and filled.
   Only what the sources give is shown (claims.md). The qualifier "men's ODI" stays on screen wherever "first" or "0 double" is claimed (Belinda Clark, 229*, 1997).
   Plain kits, no badges, no logos, no likenesses. Dhoni's hitting is shown as fast scoring, nothing more.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const INB = '#1f6fc4', INB2 = '#123f7a', SKYB = '#39a0ff', SAG = '#0d7a55', NAVY = '#060d1c', PANEL = 'rgba(6,14,30,0.94)', LINE = '#2c4468', PIP = '#34496b', AFT = ['#6fb7e6', '#fbe3b0'], GOLD = ['#e59a55', '#fde3aa'];
/* stylised figures in plain kits */
const SACH = kitOf(INB, null, { name: 'Batter', height: 408, skin: '#c18d66', hair: { style: 'curly', color: '#17100b' }, pants: INB });
const BOWL = kitOf(SAG, null, { name: 'Bowler', height: 440, skin: '#d9a57c', hair: { style: 'short', color: '#3a2a1c' }, pants: SAG });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.55)', 20, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
/* batting helmet over the figure's head; dir = which way the peak points */
function helm(spec, p, x, gy, sc, dir = -1, col = INB2) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'), r = solve(spec, p).hr * sc, dk = shade(col, -0.45);
  C.save(); C.translate(hx, hy); C.scale(dir, 1); C.lineCap = 'round'; C.beginPath(); C.arc(-r * 0.04, -r * 0.16, r * 1.14, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  rr(-r * 1.18, -r * 0.24, r * 0.54, r * 0.66, r * 0.2); fillPath(col, dk, 4); poly([[r * 0.3, -r * 0.3], [r * 1.5, -r * 0.2], [r * 1.46, -r * 0.05], [r * 0.3, -r * 0.12]]); fillPath(dk);
  C.strokeStyle = '#dfe5ea'; C.lineWidth = Math.max(3, r * 0.07); for (const k of [0.16, 0.45, 0.74]) { C.beginPath(); C.moveTo(r * 0.36, r * k); C.lineTo(r * 1.24, r * (k + 0.03)); C.stroke(); }
  C.beginPath(); C.moveTo(r * 1.24, -r * 0.05); C.lineTo(r * 1.24, r * 0.8); C.stroke(); C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-r * 0.3, -r * 0.78, r * 0.34, r * 0.13, -0.35, 0, TAU); C.fill(); C.restore(); }
/* the run meter: lo..hi, filled to val; a red line marks the record (194) */
function meter(val, y, { x0 = 110, w = 860, h = 46, lo = 0, hi = 200, ticks = [50, 100, 150, 200], rec = 194, a = 1, recLab = 'RECORD 194' } = {}) { if (a <= 0) return; const X = v => x0 + w * clamp((v - lo) / (hi - lo)); C.save(); C.globalAlpha *= a;
  rr(x0 - 8, y - h / 2 - 8, w + 16, h + 16, (h + 16) / 2); fillPath('rgba(4,10,22,0.92)', LINE, 4);
  const bw = Math.max(h, X(val) - x0); rr(x0, y - h / 2, bw, h, h / 2); fillPath(grad(x0, 0, x0 + w, 0, [[0, INB], [0.7, SKYB], [1, AMB]]));
  for (const v of ticks) { C.fillStyle = 'rgba(244,236,216,0.6)'; C.fillRect(X(v) - 2, y + h / 2 + 12, 4, 12); text(String(v), X(v), y + h / 2 + 46, { font: IF(800, 26), fill: val >= v ? AMB : TAN }); }
  if (rec) { C.fillStyle = RED; C.fillRect(X(rec) - 3, y - h / 2 - 46, 6, h + 54); C.font = IF(900, 24); const cw = C.measureText(recLab).width + 28; chip(recLab, Math.min(X(rec), x0 + w + 8 - cw / 2), y - h / 2 - 66, { bg: RED, font: IF(900, 24), h: 42, padX: 14 }); }
  ball(x0 + bw - h * 0.1, y, h * 0.72, { rot: val * 0.3 }); C.restore(); }
function tile(k, x, y, w, h, num, lab, hot = false) { card(k, x, y, w, h, () => { text(num, 0, -22, { font: AF(num.length > 3 ? 92 : 112), fill: hot ? '#fff' : AMB }); text(lab, 0, h / 2 - 36, { font: IF(900, 28), fill: hot ? '#fff' : CR, ls: 4 }); }, { bg: hot ? RED : PANEL, stroke: hot ? CR : LINE, lw: 6 }); }
function face(spec, x, y, r, t, { expr = 'neutral', yaw = 0.3, ring = CR, bg = INB2, sc = 1.2, seed = 5 } = {}) { C.save(); circle(x, y, r); C.clip(); C.fillStyle = bg; C.fillRect(x - r, y - r, 2 * r, 2 * r);
  const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; drawChar(spec, p, x, groundForHead(spec, y - r * 0.05, sc), sc, { t }); C.restore(); circle(x, y, r); fillPath(null, ring, 7); }
function duskGround(t, gy, { glow = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 900, [[0, '#161a4a'], [0.55, '#6c4479'], [1, '#f0a060']]); C.fillRect(0, 0, 1080, 1920);
  floodlight(120, 400, 0.8, t, 1); floodlight(960, 400, 0.8, t, 1); crowd(610, 5, t, 8); C.fillStyle = '#1d6a3e'; C.fillRect(0, 810, 1080, 1110); for (let i = 0; i < 6; i++) { C.fillStyle = i % 2 ? '#1d6a3e' : '#1a6038'; C.fillRect(0, 810 + i * 60, 1080, 60); }
  C.fillStyle = '#cdb47e'; C.fillRect(0, gy, 1080, 120); if (glow > 0) FX.glow(540, 620, 760, '255,200,110', 0.3 * glow); }
/* arms up, bat in the right hand, looking up */
function heroPose(t) { const p = MOVES.idle(t, { seed: 7 }); p.yaw = 0.25; p.armR.ab = 2.55; p.armR.sw = 0.15; p.armR.el = 0.12; p.armL.ab = 2.35; p.armL.sw = 0.1; p.armL.el = 0.2; p.handR = 'fist'; p.handL = 'open'; p.lean = -0.06; p.face.expr = 'happy'; return p; }
function drawHero(t, x, gy, sc) { const p = heroPose(t); shadowAt(x, gy, 90 * sc); const [wx, wy] = jointPos(SACH, p, x, gy, sc, 'wriR'); bat(wx, wy, Math.PI + 0.12 + 0.03 * Math.sin(t * 5), sc); drawChar(SACH, p, x, gy, sc, { t }); }

const DRAW_FN = {
  /* hook: the number nobody had reached, and the size of the wait */
  s0: t => { const S = TL.shot('s0'), d = S.dur, t39 = VR(0, NP(0, 0.25)) + 0.05, tS = VR(0, NP(0, 0.8)) + 0.03;
    C.fillStyle = rgrad(540, 560, 60, 1200, [[0, '#18407c'], [1, '#040914']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 560, n: 44, a: 0.05, inner: 440 }); FX.glow(540, 540, 620, '255,183,3', 0.16);
    chip('ODI MEIN', 540, 296, { bg: CR, fg: G, font: AF(64), h: 100, padX: 40, a: fade(t, 0.03, 0.1) });
    shake(t, 0.1, 0.3, 16, () => slam('200?', 540, 556, t, 0.1, 380, AMB)); FX.sparks(t, { x: 540, y: 560, t0: 0.12, n: 40 });
    [['39', 'SAAL'], ['2,961', 'ODI'], ['0', 'DOUBLE']].forEach(([n, l], i) => tile(pop(t, t39 + i * 0.34, 0.4), 200 + i * 340, 878, 312, 196, n, l, i === 2));
    chip("MEN'S ODI · PEHLA ODI: 5 JAN 1971", 540, 1014, { bg: 'rgba(4,10,22,0.92)', fg: TAN, font: IF(900, 27), h: 52, padX: 22, a: fade(t, t39 + 0.6, 0.2) });
    if (t >= tS) shake(t, tS, 0.3, 12, () => stamp('PHIR AAYE SACHIN', 540, 1116, t, tS, { col: '#fff', size: 80, r: -0.025, bg: INB }));
    flash(t, 0.1, 0.2); flash(t, tS, 0.16, '190,220,255', 0.4); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, a bright afternoon: the date, the ground, the two sides; the opener walks out */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, 0.3), tV = VR(1, NP(1, 0.4)) + 0.05, tL = VR(1, NP(1, 0.64)) + 0.05, gy = 1120;
    daySky(...AFT); FX.glow(200, 560, 340, '255,236,170', 0.45); circle(200, 560, 46); fillPath('#fff4c8'); dayCrowd(610, 5, t, 6); field(gy, 810);
    dateCard('24 FEBRUARY 2010', 'CAPTAIN ROOP SINGH STADIUM', 'GWALIOR', t, { y: 340, t0: 0.1, t1: tG, size: 112 });
    vsChips('BHARAT', INB, 'SOUTH AFRICA', SAG, 666, pop(t, tV, 0.45), { mid: G });
    chip('DOOSRA ODI · BHARAT KI PEHLE BATTING', 540, 746, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 27), h: 50, a: fade(t, tV + 0.4, 0.25) });
    if (t >= tL - 0.1) { const u = clamp((t - tL + 0.1) / 1.4), x = lerp(1190, 690, ease('out', u)), sc = 0.84, walking = u < 1, p = walking ? MOVES.walk(t, { yaw: -Math.PI / 2, speed: 1.1 }) : MOVES.idle(t, { seed: 3 }); if (!walking) p.yaw = -0.75; p.handR = 'fist';
      shadowAt(x, gy, 78); drawChar(SACH, p, x, gy, sc, { t }); helm(SACH, p, x, gy, sc, -1); const [wx, wy] = jointPos(SACH, p, x, gy, sc, 'wriR'); bat(wx, wy, walking ? 0.22 : 0.12, 0.8);
      const kl = pop(t, tL + 0.45, 0.4); if (kl > 0) withT(() => { box(0, 0, 470, 156, { bg: PANEL, stroke: AMB, lw: 6 }); text('SACHIN TENDULKAR', 0, -32, { font: AF(52), fill: CR }); text('UMAR 36 · OPENER', 0, 36, { font: IF(900, 28), fill: AMB, ls: 3 }); }, { x: 300, y: 1010, s: kl }); }
    flash(t, 0.1, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* the record book: the two 194s; then the meter starts to climb */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, 0.2), tC = VR(2, 0.46), tS = VR(2, NP(2, 0.7)) + 0.05, t100 = VR(2, 0.9);
    stripes(t * 14); tint('rgba(5,10,24,0.82)'); FX.glow(540, 470, 560, '57,160,255', 0.12);
    card(pop(t, 0.06, 0.45), 540, 470, 940, 420, () => { rr(-456, -196, 912, 72, 14); fillPath('#14233f'); text("SABSE BADA ODI SCORE (MEN'S)", 0, -159, { font: IF(900, 30), fill: AMB, ls: 3 });
      [['SAEED ANWAR', 'PAKISTAN · 1997', '194', tA], ['CHARLES COVENTRY', 'ZIMBABWE · 2009', '194*', tC]].forEach(([n, s, v, tt], i) => { const a = fade(t, tt, 0.25); if (a <= 0) return; const yy = -38 + i * 150; C.save(); C.globalAlpha *= a;
        if (i) { C.fillStyle = LINE; C.fillRect(-430, yy - 76, 860, 3); } text(n, -430, yy - 20, { font: AF(54), fill: CR, align: 'left' }); text(s, -430, yy + 34, { font: IF(800, 27), fill: TAN, align: 'left', ls: 2 }); text(v, 430, yy + 6, { font: AF(108), fill: AMB, align: 'right' }); C.restore(); }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    const ks = fade(t, tS, 0.25), val = t < tS ? 0 : lerp(0, 100, ease('out', clamp((t - tS) / Math.max(0.6, t100 - tS))));
    chip('SACHIN', 200, 770, { bg: INB, fg: '#fff', font: AF(44), h: 70, padX: 28, a: ks }); meter(val, 860, { a: fade(t, 0.5, 0.3) });
    const k50 = pop(t, tS + 0.35, 0.35); if (k50 > 0) withT(() => chip('50: 37 GEND', 0, 0, { bg: 'rgba(4,10,22,0.92)', fg: CR, font: AF(44), h: 72, padX: 26 }), { x: 290, y: 1004, s: k50 });
    const k100 = pop(t, t100, 0.4); if (k100 > 0) shake(t, t100, 0.3, 10, () => withT(() => chip('100: 90 GEND', 0, 0, { bg: AMB, fg: G, font: AF(56), h: 90, padX: 30 }), { x: 720, y: 1004, s: k100, r: -0.015 }));
    flash(t, 0.06, 0.14); flash(t, t100, 0.14, '255,220,150', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up in the late-afternoon heat: cramp, no runner; then the record line is crossed, and the bat stays down */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tR = VR(3, NP(3, 0.25)) + 0.05, t46 = VR(3, NP(3, 0.46)) + 0.05, tX = VR(3, 0.62), tB = VR(3, NP(3, 0.74)) + 0.05;
    daySky(...GOLD); dayCrowd(500, 6, t * 0.6, 21); C.fillStyle = GRASS; C.fillRect(0, 740, 1080, 1180); C.fillStyle = GRASS2; C.fillRect(0, 860, 1080, 130); tint('rgba(255,170,80,0.10)');
    const sc = 1.45, x = 270, gy = groundForHead(SACH, 610, sc), p = MOVES.idle(t, { seed: 4 }); p.yaw = 0.55; p.lean = 0.2; p.armR.sw = 0.25; p.armR.el = 0.35; p.armL.sw = -0.1; p.armL.el = 0.15; p.handL = 'fist'; p.face.expr = t < t46 ? 'determined' : 'neutral';
    { const [bxw, byw] = jointPos(SACH, p, x, gy, sc, 'wriL'); bat(bxw, byw, 0.1, sc); } drawChar(SACH, p, x, gy, sc, { t }); helm(SACH, p, x, gy, sc, 1); FX.sweatDrops(t, { x: x + 20, y: 520 });
    const [kx, ky] = jointPos(SACH, p, x, gy, sc, 'kneR'); if (t < t46) { C.strokeStyle = RED; C.lineWidth = 7; C.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5, r0 = 70 + 14 * Math.sin(t * 14 + i), r1 = r0 + 46; C.beginPath(); C.moveTo(kx + Math.cos(a) * r0, ky - 60 + Math.sin(a) * r0); C.lineTo(kx + Math.cos(a + 0.12) * (r0 + 20), ky - 60 + Math.sin(a + 0.12) * (r0 + 20)); C.lineTo(kx + Math.cos(a) * r1, ky - 60 + Math.sin(a) * r1); C.stroke(); }
      const kc = pop(t, 0.5, 0.35) * (1 - fade(t, t46 - 0.2, 0.2)); if (kc > 0) withT(() => chip('CRAMP!', 0, 0, { bg: RED, fg: '#fff', font: AF(60), h: 92, padX: 30 }), { x: 390, y: ky + 40, s: kc, r: -0.05 }); }
    chip('150: 118 GEND', 540, 290, { bg: CR, fg: G, font: AF(48), h: 78, padX: 30, a: fade(t, 0.06, 0.2) });
    const kr = pop(t, tR, 0.4); if (kr > 0) withT(() => { rr(-250, -58, 500, 116, 22); fillPath(PANEL, AMB, 6); text('RUNNER NAHIN LIYA', 0, 4, { font: AF(56), fill: AMB }); }, { x: 780, y: 452, s: kr, r: 0.015 });
    const k46 = pop(t, t46, 0.4); if (k46 > 0) { const v = lerp(193, 195, ease('out', clamp((t - tX) / 0.35))); shake(t, tX, 0.35, 12, () => card(k46, 780, 700, 520, 330, () => { text('46th OVER', -230, -122, { font: IF(900, 28), fill: TAN, align: 'left', ls: 4 }); text(String(Math.round(v)), 226, -112, { font: AF(64), fill: t >= tX ? AMB : CR, align: 'right' });
        meter(v, 10, { x0: -210, w: 420, h: 40, lo: 186, hi: 200, ticks: [190, 200], recLab: 'RECORD 194' }); const k2 = pop(t, tX + 0.05, 0.35); if (k2 > 0) withT(() => chip('2 RUN · 194 PAAR', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 68, padX: 22 }), { x: 0, y: 122, s: k2 }); }, { bg: PANEL, stroke: t >= tX ? AMB : LINE, lw: 6 })); }
    const kb = pop(t, tB, 0.4); if (kb > 0) withT(() => chip('BALLA NAHIN UTHAYA', 0, 0, { bg: CR, fg: G, font: AF(50), h: 84, padX: 28 }), { x: 780, y: 950, s: kb, r: -0.015 });
    flash(t, tX, 0.16, '255,220,150', 0.35); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map from above: thirty balls, nine of them his; sixes from the other end; the score stuck one short */
  s4: t => { const S = TL.shot('s4'), d = S.dur, t9 = VR(4, 0.3), tD = VR(4, NP(4, 0.46)) + 0.05, t199 = VR(4, NP(4, 0.72)) + 0.05, cy = 820, ST = [540, cy + 72], NS = [540, cy - 72];
    stripes(t * 16, true); tint('rgba(4,10,24,0.74)');
    chip('AAKHRI 30 GEND', 540, 290, { bg: CR, fg: G, font: AF(52), h: 82, padX: 32, a: fade(t, 0.05, 0.15) });
    for (let i = 0; i < 30; i++) { const k = pop(t, 0.12 + i * 0.03, 0.25); if (k <= 0) continue; const px = 148 + (i % 15) * 56, py = 388 + ((i / 15) | 0) * 58, lit = i < 9 && t >= t9 + i * 0.05; circle(px, py, 19 * Math.min(k, 1.15)); fillPath(lit ? AMB : PIP, lit ? '#fff' : '#51688c', 3); }
    const k9 = pop(t, t9, 0.4); if (k9 > 0) withT(() => chip('SACHIN KO SIRF 9', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 80, padX: 28 }), { x: 540, y: 528, s: k9, r: -0.012 });
    groundTop(540, cy, 430, 245, { pl: 200, pw: 60 });
    for (const [j, to, a] of [[0, [905, 664], 90], [1, [196, 690], 80]]) { const t0 = tD + 0.1 + j * 0.55; ballFly(t, t0, 0.5, ST, to, { arc: a, r: 13, e: 'out' }); const k6 = pop(t, t0 + 0.5, 0.3); if (k6 > 0 && j < 2) withT(() => { circle(0, 0, 40); fillPath(AMB, '#fff', 5); text('6', 0, 4, { font: AF(56), fill: G }); }, { x: to[0], y: to[1], s: k6 }); }
    const pulse = t >= t199 ? 0.5 + 0.5 * Math.sin((t - t199) * 7) : 0; if (t >= t199) { circle(NS[0], NS[1], 34 + 16 * pulse); fillPath(null, `rgba(255,183,3,${0.9 - 0.6 * pulse})`, 6); }
    dot(ST[0], ST[1], INB, { r: 20 }); dot(NS[0], NS[1], INB, { r: 20, ring: AMB });
    chip('DHONI', ST[0] + 96, ST[1], { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 24), h: 40, padX: 14 }); chip('SACHIN', NS[0] - 104, NS[1], { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 24), h: 40, padX: 14 });
    const kd = pop(t, tD + 0.3, 0.4); if (kd > 0) withT(() => { rr(-190, -50, 380, 100, 18); fillPath(PANEL, LINE, 5); text('DHONI 68*', -166, 2, { font: AF(50), fill: CR, align: 'left' }); text('35 GEND', 168, 4, { font: IF(900, 26), fill: TAN, align: 'right', ls: 1 }); }, { x: 300, y: 1004, s: kd });
    const k1 = pop(t, t199, 0.4); if (k1 > 0) shake(t, t199, 0.35, 12, () => withT(() => { rr(-170, -112, 340, 224, 24); fillPath(PANEL, AMB, 7); text('SACHIN', 0, -74, { font: IF(900, 30), fill: CR, ls: 5 }); text('199', 0, 26, { font: AF(124), fill: AMB }); }, { x: 860, y: 1046, s: k1 * (1 + 0.03 * pulse) }));
    flash(t, t199, 0.16, '255,220,150', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* side-on at dusk under the lights: the third ball of the 50th over, a push, a single; then the number */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tH = VR(5, NP(5, 0.27)) + 0.25, t200 = VR(5, NP(5, 0.5)) + 0.02, tF = VR(5, NP(5, 0.66)) + 0.05, gy = 1090, bx = 800, done = t >= t200;
    duskGround(t, gy, { glow: fade(t, t200, 0.3) });
    if (!done) { stumps(t, 1e9, bx + 104, gy, 0.74);
      const kb = clamp((t - (tH - 1.1)) / 0.7), bowled = t > tH - 0.3, bp = bowled ? MOVES.idle(t, { seed: 3 }) : bowlPose(t, kb, 1.25); if (bowled) bp.yaw = 0.9; shadowAt(140 + 70 * kb, gy, 70); drawChar(BOWL, bp, 140 + 70 * kb, gy, 0.8, { t });
      const run = clamp((t - tH - 0.15) / Math.max(0.3, t200 - tH - 0.15)), x = lerp(bx, 610, ease('in', run)), sw = clamp((t - (tH - 0.12)) / 0.26), p = run > 0 ? MOVES.run(t, { speed: 1.3, yaw: -Math.PI / 2 }) : battingPose(t, ease('out', sw) * 0.32, 0, -1.25); p.handR = 'fist';
      shadowAt(x, gy); drawChar(SACH, p, x, gy, 0.92, { t }); helm(SACH, p, x, gy, 0.92, -1); { const [wx, wy] = jointPos(SACH, p, x, gy, 0.92, 'wriR'); bat(wx, wy, run > 0 ? 0.5 : lerp(2.55, 1.5, ease('out', sw)), 0.92); }
      if (t < tH) ballFly(t, tH - 0.42, 0.42, [226, 790], [bx - 74, 1006], { arc: -34, r: 14 }); else ballFly(t, tH, 1.2, [bx - 74, 1006], [330, gy + 70], { arc: 16, r: 14, e: 'out' });
      FX.impactStar(t, { x: bx - 250, y: 1000, t0: tH, size: 0.5, word: 'TUK!', col: CR, ink: INB2 });
      chip('50th OVER · TEESRI GEND', 540, 290, { bg: CR, fg: G, font: AF(50), h: 80, padX: 30, a: fade(t, 0.05, 0.15) }); chip('BOWLER: CHARL LANGEVELDT', 540, 368, { bg: 'rgba(4,10,22,0.92)', fg: TAN, font: IF(900, 27), h: 50, padX: 22, a: fade(t, 0.3, 0.2) });
      withT(() => { rr(-150, -44, 300, 88, 16); fillPath(PANEL, AMB, 5); text('SACHIN', -128, 2, { font: IF(900, 26), fill: CR, align: 'left', ls: 2 }); text('199', 130, 4, { font: AF(60), fill: AMB, align: 'right' }); }, { x: Math.min(x, 880), y: 640, s: pop(t, 0.2, 0.35) });
      const k1 = pop(t, tH + 0.12, 0.35); if (k1 > 0) withT(() => chip('1 RUN · POINT KI TARAF', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 26 }), { x: 530, y: 738, s: k1, r: -0.015 }); }
    else { const u = t - t200; FX.confetti(t, { t0: t200, n: 150 }); drawHero(t, 260, 1150, 1.18);
      shake(t, t200, 0.4, 18, () => slam('200*', 660, 560, t, t200, 300, AMB)); FX.shockwave(t, { x: 660, y: 560, t0: t200, col: '255,220,150' });
      const kq = pop(t, t200 + 0.45, 0.4); if (kq > 0) withT(() => { rr(-400, -66, 800, 132, 26); fillPath(CR, G, 6); text('“TAKE A BOW, MASTER!”', 0, -16, { font: AF(60), fill: INB2 }); text('COMMENTARY: RAVI SHASTRI', 0, 38, { font: IF(900, 24), fill: G, ls: 3 }); }, { x: 540, y: 310, s: kq });
      const kf = pop(t, tF, 0.4); if (kf > 0) shake(t, tF, 0.3, 10, () => withT(() => { rr(-250, -92, 500, 184, 24); fillPath(INB, '#fff', 6); text("MEN'S ODI KA", 0, -38, { font: AF(60), fill: '#fff' }); text('PEHLA DOUBLE', 0, 36, { font: AF(72), fill: AMB }); }, { x: 760, y: 860, s: kf, r: -0.012 })); }
    flash(t, tH, 0.12, '235,245,255', 0.3); flash(t, t200, 0.3, '255,245,220', 0.85); header(); caption(5, t - 0.1, d - 0.1); },
  /* the scoreboard of the day: three counters, the two totals, the margin; then whom it was for */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tb = VR(6, 0.0), t25 = VR(6, NP(6, 0.14)) + 0.03, t3 = VR(6, NP(6, 0.27)) + 0.03, tW = VR(6, NP(6, 0.4)) + 0.05, tM = VR(6, 0.5), tD = VR(6, NP(6, 0.62)) + 0.05;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0b1d3c'], [1, '#050b16']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 330, 520, '57,160,255', 0.14);
    [['147', 'GEND', tb], ['25', 'CHAUKE', t25], ['3', 'CHHAKKE', t3]].forEach(([n, l, tt], i) => { const k = pop(t, tt, 0.4); if (k <= 0) return; card(k, 200 + i * 340, 338, 312, 190, () => { text(count(+n, (t - tt) / 0.45), 0, -20, { font: AF(112), fill: AMB }); text(l, 0, 60, { font: IF(900, 28), fill: CR, ls: 4 }); }, { bg: PANEL, stroke: LINE, lw: 6 }); });
    const kw = pop(t, tW, 0.45); card(kw, 540, 610, 940, 300, () => { rr(-456, -136, 912, 62, 14); fillPath('#14233f'); text('DOOSRA ODI · GWALIOR · 24 FEB 2010', 0, -104, { font: IF(900, 27), fill: TAN, ls: 3 });
      [['BHARAT', '50 OVER', '401/3', INB], ['SOUTH AFRICA', '42.5 OVER', '248', SAG]].forEach(([n, o, v, col], i) => { const yy = -22 + i * 100; if (i) { C.fillStyle = LINE; C.fillRect(-430, yy - 50, 860, 3); } rr(-430, yy - 30, 16, 60, 6); fillPath(col); text(n, -396, yy + 2, { font: AF(52), fill: CR, align: 'left' }); C.font = AF(52); const nw = C.measureText(n).width; text(o, -396 + nw + 22, yy + 6, { font: IF(800, 25), fill: TAN, align: 'left', ls: 1 }); text(v, 430, yy + 4, { font: AF(76), fill: AMB, align: 'right' }); }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    const km = pop(t, tM, 0.4); if (km > 0) shake(t, tM, 0.3, 10, () => withT(() => chip('BHARAT 153 RUN SE JEETA', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 94, padX: 32 }), { x: 540, y: 828, s: km, r: -0.012 }));
    const kq = pop(t, tD, 0.45); if (kq > 0) { withT(() => { rr(-470, -84, 940, 168, 26); fillPath(CR, INB, 7); text('“YEH PAARI BHARAT KE', 76, -34, { font: AF(52), fill: G }); text('LOGON KE NAAM”', 76, 24, { font: AF(52), fill: INB2 }); text('— SACHIN', 440, 60, { font: IF(900, 24), fill: '#5b5140', align: 'right', ls: 2 }); }, { x: 540, y: 990, s: kq }); face(SACH, 168, 990, 74 * Math.min(kq, 1), t, { expr: 'happy', yaw: 0.35, bg: INB2, ring: AMB }); }
    chip("WOMEN'S ODI KA PEHLA DOUBLE: BELINDA CLARK 229* (1997)", 540, 1124, { bg: 'rgba(244,236,216,0.14)', fg: TAN, font: IF(900, 25), h: 50, padX: 20, a: fade(t, tD + 0.9, 0.3) });
    flash(t, tb, 0.14); header(); caption(6, t - 0.1, d - 0.1); },
  /* the doubles that followed; the front page that stays; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tP = VR(7, NP(7, 0.17)) + 0.05, tQ = Math.min(VR(7, NP(7, 0.33)) + 0.05, tEnd - 1.2);
    stripes(t * 18); tint('rgba(5,10,24,0.8)'); FX.glow(540, 690, 620, '255,183,3', 0.16 * fade(t, tP, 0.3));
    text("MEN'S ODI · BAAD KE DOUBLE", 540, 268, { font: IF(900, 26), fill: TAN, ls: 5, a: fade(t, 0.05, 0.2) });
    [['219', 'SEHWAG', '2011'], ['264', 'ROHIT', '2014'], ['201*', 'MAXWELL', '2023']].forEach(([v, n, y], i) => { const k = pop(t, 0.12 + i * 0.28, 0.4); card(k, 200 + i * 340, 392, 312, 176, () => { text(v, 0, -22, { font: AF(92), fill: CR }); text(n + ' · ' + y, 0, 52, { font: IF(900, 25), fill: AMB, ls: 2 }); }, { bg: PANEL, stroke: LINE, lw: 5 }); });
    C.save(); C.translate(540, 690); C.scale(0.74, 0.74); C.translate(-540, -690); paper(t, tP, { y: 690, mast: 'KAHANI TIMES', date: 'GWALIOR · 24 FEBRUARY 2010', head: ['SACHIN 200*'], sub: "MEN'S ODI KA PEHLA DOUBLE", hsize: 150, rot: -0.025, w: 900, from: -1 }); C.restore();
    if (t >= tP + 0.4) { const kt = pop(t, tP + 0.4, 0.4); withT(() => chip('PEHLA · 2010', 0, 0, { bg: RED, fg: '#fff', font: AF(40), h: 64, padX: 22 }), { x: 850, y: 530, s: kt, r: 0.08 }); }
    const kk = pop(t, tQ, 0.4); if (kk > 0) shake(t, tQ, 0.3, 12, () => withT(() => chip('SABSE MAHAAN ODI PAARI?', 0, 0, { bg: AMB, fg: G, font: AF(66), h: 108, padX: 34 }), { x: 540, y: 960, s: kk, r: -0.015 })); flash(t, tP, 0.16, '255,220,150', 0.35); },
    { q: 'SABSE MAHAAN ODI PAARI?', next: 'MAXWELL KE 201' }),
};
window.drawCover = () => { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#14356b'], [0.6, '#0a1c3c'], [1, '#050b16']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(0.4, { cx: 540, cy: 1260, n: 46, a: 0.06, inner: 470 }); FX.glow(540, 1280, 760, '255,183,3', 0.3);
  text('200*', 540, 410, { font: AF(420), fill: AMB, shadow: ['rgba(0,0,0,0.55)', 26, 0, 12] });
  rr(60, 640, 960, 140, 26); fillPath(RED); text('SACHIN KA PEHLA DOUBLE', 540, 714, { font: AF(96), fill: '#fff' });
  chip('GWALIOR · 24 FEBRUARY 2010', 540, 836, { bg: CR, fg: G, font: IF(900, 36), h: 74 });
  FX.confetti(1.1, { t0: 0, n: 90 }); drawHero(0.4, 540, 1640, 1.28);
  withT(() => { rr(-165, -84, 330, 168, 22); fillPath('rgba(4,10,22,0.92)', AMB, 6); text('39 SAAL KA', 0, -34, { font: AF(60), fill: AMB }); text('INTEZAAR', 0, 36, { font: AF(64), fill: '#fff' }); }, { x: 856, y: 1320, r: 0.03 });
  withT(() => { rr(-150, -84, 300, 168, 22); fillPath(AMB, '#fff', 6); text('147', 0, -26, { font: AF(96), fill: G }); text('GEND', 0, 50, { font: IF(900, 30), fill: G, ls: 5 }); }, { x: 214, y: 1320, r: -0.03 });
  withT(() => chip("MEN'S ODI KA PEHLA DOUBLE", 0, 0, { bg: INB, fg: '#fff', font: AF(64), h: 104, padX: 30 }), { x: 540, y: 1570, r: -0.02 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
