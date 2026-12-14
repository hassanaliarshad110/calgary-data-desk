/* CRICKET KAHANI — Underdog: 1996, how Sri Lanka changed the way an ODI innings begins (Wills World Cup 1996). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; PF(i, k) = where the k-th long pause of line i ends (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const PF = (i, k, def) => (typeof PZ !== 'undefined' && PZ[i] && PZ[i][k] != null) ? PZ[i][k] : def;
/* plain colours for the sides (a drawing choice): no badges, no logos */
const SLB = '#1c3f9e', SLY = '#f2c230', INB = '#3f95d8', AUY = '#f0c419', AUG = '#0b5d3b', ENB = '#7fb6e6', NAVY = '#0a1433', DARK = '#0a1512', LINE = '#2b3d36', WB = '#f4f1e8', WS = '#9aa3a8', NEU = '#cfd6d2';
const JAY = kitOf(SLB, null, { name: 'Jayasuriya', height: 428, build: 'muscular', skin: '#a8744c', hair: { style: 'short', color: '#120d09' }, bottom: { type: 'pants', color: SLB } });
const KAL = kitOf(SLB, null, { name: 'Kaluwitharana', height: 392, build: 'average', skin: '#9c6a44', hair: { style: 'short', color: '#120d09' }, bottom: { type: 'pants', color: SLB } });
const ARA = kitOf(SLB, null, { name: 'de Silva', height: 402, build: 'average', skin: '#a26f48', hair: { style: 'short', color: '#120d09' }, bottom: { type: 'pants', color: SLB } });

/* ---------- this episode's own drawing ---------- */
function shadowOn(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, y, w, w * 0.11, 0, 0, TAU); C.fill(); }
function wball(x, y, r, rot = 0, a = 1) { ball(x, y, r, { rot, a, col: WB, seam: WS }); }
/* 1990s helmet with a yellow band: dir 1 / -1 = side on, 0 = front on */
function helm(hx, hy, r, dir = 0, col = SLB, band = SLY) { const dk = shade(col, -0.45); C.save(); C.translate(hx, hy); C.lineCap = 'round';
  if (dir) { C.scale(dir, 1); C.beginPath(); C.arc(0, -r * 0.12, r * 1.12, Math.PI * 0.98, TAU * 1.01); C.closePath(); fillPath(col, dk, 4);
    rr(-r * 1.16, -r * 0.2, r * 0.5, r * 0.66, r * 0.18); fillPath(col, dk, 4); C.fillStyle = band; C.fillRect(-r * 1.1, -r * 0.34, r * 2.2, r * 0.15);
    C.beginPath(); C.moveTo(r * 0.5, -r * 0.2); C.lineTo(r * 1.5, -r * 0.12); C.lineTo(r * 1.46, 0); C.lineTo(r * 0.5, -r * 0.06); C.closePath(); fillPath(dk);
    C.strokeStyle = '#dfe4e8'; C.lineWidth = Math.max(3, r * 0.065); for (const k of [0.2, 0.52]) { C.beginPath(); C.moveTo(r * 0.4, r * k); C.lineTo(r * 1.24, r * (k + 0.02)); C.stroke(); } C.beginPath(); C.moveTo(r * 1.24, 0); C.lineTo(r * 1.24, r * 0.7); C.stroke(); }
  else { C.beginPath(); C.arc(0, -r * 0.18, r * 1.16, Math.PI, TAU); C.closePath(); fillPath(col, dk, 5); C.fillStyle = band; C.fillRect(-r * 1.14, -r * 0.36, r * 2.28, r * 0.15);
    for (const s of [-1, 1]) { rr(s > 0 ? r * 0.9 : -r * 1.22, -r * 0.24, r * 0.32, r * 0.8, r * 0.14); fillPath(col, dk, 4); }
    C.beginPath(); C.moveTo(-r * 1.18, -r * 0.22); C.quadraticCurveTo(0, -r * 0.5, r * 1.18, -r * 0.22); C.lineTo(r * 1.1, -r * 0.08); C.quadraticCurveTo(0, -r * 0.36, -r * 1.1, -r * 0.08); C.closePath(); fillPath(dk);
    C.strokeStyle = '#dfe4e8'; C.lineWidth = Math.max(3, r * 0.055); for (const k of [0.42, 0.74]) { C.beginPath(); C.moveTo(-r * 0.9, r * (k - 0.06)); C.quadraticCurveTo(0, r * (k + 0.1), r * 0.9, r * (k - 0.06)); C.stroke(); } }
  C.fillStyle = 'rgba(255,255,255,0.24)'; C.beginPath(); C.ellipse(-r * 0.4, -r * 0.82, r * 0.3, r * 0.1, -0.3, 0, TAU); C.fill(); C.restore(); }
function helmOn(spec, p, x, gy, sc, dir) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'); helm(hx, hy, solve(spec, p).hr * sc, dir); }
/* side-on batter; yaw > 0 faces right (the left-hander), sw = swing through */
function striker(spec, t, x, gy, sc, { sw = 0, lift = 0.3, yaw = 1.25, raise = 0, expr = 'determined' } = {}) { const p = battingPose(t, sw, 0, yaw), dir = yaw > 0 ? 1 : -1; p.face.expr = expr;
  if (raise) { p.armR.sw = lerp(p.armR.sw, 2.75, raise); p.armR.el = lerp(p.armR.el, 0.15, raise); p.lean = lerp(p.lean, 0, raise); p.legL.kn = p.legR.kn = lerp(0.35, 0.06, raise); p.armL.sw = lerp(p.armL.sw, 0.1, raise); p.armL.el = lerp(p.armL.el, 0.2, raise); }
  drawChar(spec, p, x, gy, sc, { t }); const [bx, by] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(bx, by, lerp(dir * (-0.35 + 1.35 * lift - 2.3 * sw), dir * 2.75, raise), sc * 1.05); helmOn(spec, p, x, gy, sc, dir); }
/* front-on figure with the bat grounded (close-ups and the cover); up = bat lifted over the head */
function standing(spec, t, x, gy, sc, { expr = 'determined', yaw = 0.14, up = 0, seed = 4, lid = true } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; p.armR.sw = lerp(0.3, 0.2, up); p.armR.el = lerp(0.55, 0.2, up); p.armR.ab = lerp(0.1, 2.6, up); p.handR = 'fist'; p.armL.ab = 0.2;
  drawChar(spec, p, x, gy, sc, { t }); const [wx, wy] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(wx, wy, lerp(-0.26, 2.9, up), sc); if (lid) helmOn(spec, p, x, gy, sc, 0); }
function thump(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 83 | 0) - 0.5) * amt * k, 900 + (hash(t * 61 | 0) - 0.5) * amt * k); C.scale(1 + 0.028 * k, 1 + 0.028 * k); C.translate(-540, -900); fn(); C.restore(); }
function drop(str, x, y, t, t0, size, col, d = 0.32) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.4 * (1 - ease('expoOut', k / d)); withT(() => text(str, 0, 0, { font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.5)' }), { x, y, s, a: clamp(k / 0.12) }); }
function pulse(x, y, t, t0, col = '255,220,150', sz = 110, n = 1) { for (let i = 0; i < n; i++) { const u = (t - t0 - i * 0.55) / 0.7; if (u <= 0 || u >= 1) continue; circle(x, y, 20 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); } }
function tag(name, role, x, y, k, col, { fn = AF(40), fr = IF(800, 22) } = {}) { if (k <= 0) return; withT(() => { chip(name, 0, -28, { bg: col, font: fn, h: 62, padX: 22 }); chip(role, 0, 30, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: fr, h: 42, padX: 16 }); }, { x, y, s: k }); }
function slab(x, y, big, lab, k, { w = 440, h = 220, col = AMB, stroke = LINE, lcol = CR, ls = 30 } = {}) { card(k, x, y, w, h, () => { text(big, 0, -h * 0.04, { font: AF(h * 0.6), fill: col }); text(lab, 0, h * 0.33, { font: IF(900, ls), fill: lcol, ls: 1 }); }, { bg: DARK, stroke, lw: 6 }); }
function strike(x0, y0, x1, y1, k, col = RED, lw = 12) { if (k <= 0) return; C.save(); C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0, y0); C.lineTo(lerp(x0, x1, clamp(k)), lerp(y0, y1, clamp(k))); C.stroke(); C.restore(); }
/* three "over" tiles that fill one after another, with the running total */
function overTiles(y, t, t0, step, { x = 540, w = 250, gap = 36 } = {}) { for (let i = 0; i < 3; i++) { const k = pop(t, t0 + i * step, 0.35); if (k <= 0) continue; const xx = x + (i - 1) * (w + gap);
  card(k, xx, y, w, 150, () => { text('OVER', 0, -40, { font: IF(900, 26), fill: TAN, ls: 4 }); text(String(i + 1), 0, 22, { font: AF(92), fill: CR });
    for (let b = 0; b < 6; b++) { const kb = clamp((t - t0 - i * step - 0.08 - b * step / 8) / 0.08); if (kb > 0) { circle(-75 + b * 30, 92, 9 * kb); fillPath(WB, WS, 2); } } }, { bg: 'rgba(8,18,14,0.95)', stroke: AMB, lw: 5 }); } }

const DRAW_FN = {
  /* hook: 42 off the first three overs; in 1996 an ODI did not start like this */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, PF(0, 0, 0.36)); stripes(t * 34); tint('rgba(4,10,40,0.7)'); FX.glow(540, 720, 800, '28,63,158', 0.75); FX.speedLines(t, { cx: 540, cy: 720, n: 46, a: 0.07, inner: 430 });
    const a0 = 1 - fade(t, tB - 0.1, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0;
      for (let i = 0; i < 6; i++) { const an = -Math.PI * (0.1 + 0.8 * hash(i * 9 + 4)), t0 = 0.45 + i * 0.3; ballFly(t, t0, 0.75, [540, 1040], [540 + Math.cos(an) * 780, 1040 + Math.sin(an) * 920], { arc: 50, r: 20, col: WB, e: 'out' }); }
      chip('PEHLE SIRF 3 OVER MEIN', 540, 312, { bg: CR, fg: G, font: AF(60), h: 96, padX: 36, a: fade(t, 0.04, 0.15) });
      thump(t, 0.12, 0.35, 22, () => drop('42', 540, 720, t, 0.12, 460, AMB));
      const kr = pop(t, 0.5, 0.4); if (kr > 0) withT(() => chip('RUN!', 0, 0, { bg: RED, fg: '#fff', font: AF(96), h: 132, padX: 44 }), { x: 540, y: 960, s: kr, r: -0.04 });
      overTiles(1140, t, 0.7, 0.3, { w: 200, gap: 26 }); C.restore(); }
    const kb = fade(t, tB - 0.1, 0.22); if (kb > 0) { tint(`rgba(6,10,26,${0.62 * kb})`);
      const kc = pop(t, tB, 0.45); if (kc > 0) withT(() => { rr(-330, -200, 660, 400, 30); fillPath(CR, G, 8); rr(-330, -200, 660, 110, 30); fillPath(RED); C.fillStyle = RED; C.fillRect(-330, -140, 660, 50); text('WORLD CUP', 0, -142, { font: AF(64), fill: '#fff', ls: 4 }); text('1996', 0, 62, { font: AF(250), fill: G }); }, { x: 540, y: 560, s: kc, r: -0.02 });
      chip('TAB ODI AISE SHURU', 540, 860, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(60), h: 96, padX: 34, a: fade(t, tB + 0.5, 0.2) });
      thump(t, tB + 1.0, 0.3, 14, () => stamp('NAHIN HOTE THE!', 540, 1010, t, tB + 1.0, { col: '#fff', size: 100, r: -0.03, bg: RED })); }
    flash(t, 0.12, 0.2); flash(t, tB, 0.16, '255,240,220', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* pitch map: the fielding circle in the first 15 overs; only two men allowed outside it */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, PF(1, 0, 0.5)); const cx = 540, cy = 735, rx = 450, ry = 360;
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 735, 760, '90,170,120', 0.16);
    groundTop(cx, cy, rx, ry, { pl: 200, pw: 56 });
    /* the 30-yard circle, drawn stronger once the rule is spoken */
    const kR = fade(t, tA - 0.1, 0.3); C.save(); C.beginPath(); C.ellipse(cx, cy, rx * 0.5, ry * 0.5, 0, 0, TAU); C.strokeStyle = `rgba(255,183,3,${0.25 + 0.75 * kR})`; C.lineWidth = 4 + 4 * kR; C.stroke(); C.restore();
    if (kR > 0) { C.save(); C.globalAlpha = 0.22 * kR; C.beginPath(); C.ellipse(cx, cy, rx - 6, ry - 6, 0, 0, TAU); C.moveTo(cx + rx * 0.5, cy); C.ellipse(cx, cy, rx * 0.5, ry * 0.5, 0, 0, TAU); C.fillStyle = AMB; C.fill('evenodd'); C.restore(); }
    /* batters, bowler, keeper and seven fielders inside the ring */
    dot(cx, cy + 74, SLB, { r: 17, ring: SLY }); dot(cx + 26, cy - 70, SLB, { r: 15, ring: SLY });
    const IN = [[0, 142], [-22, -150], [-150, -70], [165, -60], [-175, 90], [150, 118], [-64, 146], [70, -150], [52, 150]];
    IN.forEach(([fx, fy], i) => { const k = pop(t, 0.15 + i * 0.06, 0.3); if (k > 0) withT(() => dot(0, 0, NEU, { r: 14, ring: '#5d6b63' }), { x: cx + fx, y: cy + fy, s: k }); });
    const OUT = [[-330, -180], [318, 214]];
    OUT.forEach(([fx, fy], i) => { const k = pop(t, 0.7 + i * 0.1, 0.3), x = cx + fx, y = cy + fy; if (k <= 0) return; pulse(x, y, t, tA + 0.5 + i * 0.3, '255,183,3', 100, 3); withT(() => dot(0, 0, t >= tA ? AMB : NEU, { r: 20, ring: t >= tA ? '#fff' : '#5d6b63' }), { x, y, s: k });
      const kn = pop(t, tA + 0.5 + i * 0.3, 0.3); if (kn > 0) withT(() => { circle(0, 0, 30); fillPath(RED, '#fff', 4); text(String(i + 1), 0, 3, { font: AF(40), fill: '#fff' }); }, { x: x + (i ? 52 : -52), y: y - 40, s: kn }); });
    /* top card: the phase of the game */
    card(pop(t, 0.08, 0.4), 540, 292, 900, 116, () => { text('PEHLE 15 OVER', -410, 4, { font: AF(70), fill: CR, align: 'left' }); text('1996', 410, 4, { font: AF(70), fill: AMB, align: 'right' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
    const a1 = fade(t, 0.5, 0.25) * (1 - fade(t, tA - 0.2, 0.2)); chip('AKSAR: SAMBHALKAR SHURUAAT', 540, 1150, { bg: CR, fg: G, font: AF(50), h: 84, padX: 30, a: a1 });
    thump(t, tA + 0.35, 0.25, 10, () => { const k = pop(t, tA + 0.35, 0.4); if (k > 0) withT(() => chip('GHERE KE BAHAR SIRF 2 FIELDER', 0, 0, { bg: RED, fg: '#fff', font: AF(54), h: 92, padX: 30 }), { x: 540, y: 1150, s: k, r: -0.015 }); });
    chip('FIELDING KA GHERA', cx, cy - ry * 0.5 - 34, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 22), h: 40, padX: 14, a: kR });
    flash(t, tA + 0.35, 0.16, '255,225,200', 0.4); header(); caption(1, t - 0.1, d - 0.1); },
  /* close-up: the captain's side turns the plan upside down; the two openers */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, PF(2, 0, 0.5)); stripes(t * 24); tint('rgba(5,12,44,0.66)'); FX.glow(540, 820, 780, '28,63,158', 0.7);
    card(pop(t, 0.08, 0.4), 540, 310, 940, 132, () => { text('KAPTAAN', -430, -30, { font: IF(900, 25), fill: TAN, align: 'left', ls: 4 }); text('ARJUNA RANATUNGA', -430, 24, { font: AF(60), fill: CR, align: 'left' }); chip('SRI LANKA', 318, 2, { bg: SLB, fg: SLY, font: AF(40), h: 66, padX: 22 }); }, { bg: 'rgba(8,18,14,0.95)', stroke: SLY, lw: 6 });
    /* the old plan crossed out, the new plan stamped (before the names) */
    const a0 = 1 - fade(t, tA - 0.12, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      const k1 = pop(t, 0.45, 0.4); card(k1, 540, 560, 820, 150, () => { text('PURANA TAREEKA', 0, -40, { font: IF(900, 24), fill: TAN, ls: 4 }); text('PEHLE SAMBHALKAR', 0, 22, { font: AF(70), fill: CR }); }, { bg: DARK, stroke: LINE, lw: 6 });
      const tX = VR(2, 0.3); strike(170, 600, 910, 530, (t - tX) / 0.25);
      thump(t, tX + 0.2, 0.3, 14, () => stamp('ULTA!', 540, 820, t, tX + 0.2, { col: '#fff', size: 190, r: -0.06, bg: RED }));
      const k2 = pop(t, tX + 0.55, 0.4); card(k2, 540, 1060, 820, 150, () => { text('NAYA TAREEKA', 0, -40, { font: IF(900, 24), fill: AMB, ls: 4 }); text('SHURU SE HAMLA', 0, 22, { font: AF(70), fill: AMB }); }, { bg: DARK, stroke: AMB, lw: 6 }); C.restore(); }
    /* the opening pair */
    const kb = fade(t, tA - 0.12, 0.2); if (kb > 0) { const gy = 1130; C.save(); C.globalAlpha = kb; C.fillStyle = 'rgba(0,0,0,0.3)'; C.fillRect(0, gy - 4, 1080, 10);
      const kj = ease('out', clamp((t - tA) / 0.4)), kk = ease('out', clamp((t - tA - 0.45) / 0.4));
      shadowOn(300 - 400 * (1 - kj), gy + 4, 120); standing(JAY, t, 300 - 400 * (1 - kj), gy, 1.3, { seed: 3, yaw: 0.18 });
      shadowOn(790 + 400 * (1 - kk), gy + 4, 110); standing(KAL, t, 790 + 400 * (1 - kk), gy, 1.3, { seed: 8, yaw: -0.18 }); C.restore();
      tag('SANATH JAYASURIYA', 'OPENER', 300, 458, pop(t, tA + 0.3, 0.35), SLB, { fn: AF(36) });
      tag('ROMESH KALUWITHARANA', 'OPENER · WICKETKEEPER', 772, 510, pop(t, tA + 0.75, 0.35), SLB, { fn: AF(34) });
      const tH = VR(2, 0.8); thump(t, tH, 0.3, 14, () => stamp('PEHLI GEND SE HAMLA!', 540, 1128, t, tH, { col: '#fff', size: 84, r: -0.03, bg: RED })); if (t > tH) FX.sparks(t, { x: 540, y: 1120, t0: tH, n: 24 }); }
    flash(t, tA, 0.16); header(); caption(2, t - 0.1, d - 0.1); },
  /* stadium wide and scoreboard: Delhi, India 271; then 42 off three overs; Sri Lanka win by 6 wickets */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, PF(3, 0, 0.34)), tB = VR(3, PF(3, 1, 0.74)); const gy = wideGround(t, { rows: 5, y0: 760, seed: 11, sky: ['#86c2e8', '#f4e2b8'] }); stumps(t, 1e9, 520, gy + 60, 0.22);
    const a0 = 1 - fade(t, tA - 0.12, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      dateCard('2 MARCH 1996', 'FEROZ SHAH KOTLA, DILLI', 'WORLD CUP · GROUP MATCH', t, { y: 330, t0: 0.08, t1: 0.4, size: 112 });
      board('BHARAT KI PARI', [['BHARAT · 50 OVER', '271/3', { t0: VR(3, 0.12), col: AMB, vsize: 88, lsize: 34 }], ['SACHIN TENDULKAR', '137', { t0: VR(3, 0.2), col: CR, vsize: 76, lsize: 34 }]], t, VR(3, 0.08), { y: 610, w: 900, rowH: 118 });
      chip('137 GENDON MEIN 137', 540, 1034, { bg: INB, fg: '#fff', font: AF(42), h: 70, padX: 28, a: fade(t, VR(3, 0.24)) }); C.restore(); }
    const kb = fade(t, tA - 0.12, 0.22); if (kb > 0) { tint(`rgba(4,10,36,${0.8 * kb})`); FX.glow(540, 640, 700, '28,63,158', 0.5 * kb);
      card(pop(t, tA, 0.4), 540, 300, 920, 116, () => { text('JAWAB MEIN SRI LANKA', -420, 4, { font: AF(58), fill: CR, align: 'left' }); text('LAKSHYA 272', 420, 4, { font: AF(48), fill: AMB, align: 'right' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: SLY, lw: 6 });
      overTiles(455, t, tA + 0.25, 0.42);
      const tN = tA + 0.25, kc = clamp((t - tN) / 1.3); if (t > tN) { const v = Math.round(42 * ease('out', kc)); thump(t, tN + 1.3, 0.3, 16, () => { text(String(v), 430, 800, { font: AF(280), fill: AMB, shadow: 'rgba(0,0,0,0.5)' }); text('RUN', 700, 822, { font: AF(110), fill: CR }); }); }
      chip('JAYASURIYA 79 (76)', 300, 968, { bg: SLB, fg: '#fff', font: AF(40), h: 68, padX: 22, a: fade(t, tA + 1.5) * (1 - fade(t, tB + 0.1, 0.2)) }); chip('KALUWITHARANA 26 (16)', 762, 968, { bg: SLB, fg: '#fff', font: AF(40), h: 68, padX: 22, a: fade(t, tA + 1.75) * (1 - fade(t, tB + 0.1, 0.2)) });
      thump(t, tB + 0.3, 0.3, 14, () => stamp('6 WICKET SE JEET', 540, 990, t, tB + 0.3, { col: '#fff', size: 100, r: -0.03, bg: SLB }));
      chip('SRI LANKA 272/4 · 48.4 OVER', 540, 1120, { bg: CR, fg: G, font: IF(900, 30), h: 58, a: fade(t, tB + 0.7) }); }
    flash(t, tA, 0.16); flash(t, tB + 0.3, 0.18, '255,235,200', 0.45); header(); caption(3, t - 0.1, d - 0.1); },
  /* side on: Jayasuriya in the quarter-final, 82 off 44; 113 on the board in the 13th over */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = VR(4, PF(4, 0, 0.64)), gy = 1150, tC = VR(4, 0.3); const kc = clamp((t - tC) / (tA - tC - 0.2));
    const ph = (t * 1.9) % 1, sw = ph < 0.3 ? ease('out', ph / 0.3) : Math.max(0, 1 - (ph - 0.3) / 0.25);
    sideGround(t, { gy, y0: 640, seed: 21, sky: ['#9ccbe6', '#f1dcae'] }); stumps(t, 1e9, 196, gy + 6, 0.62); shadowOn(390, gy + 6, 108);
    striker(JAY, t, 390, gy, 1.0, { sw, lift: 0.3 + 0.5 * (1 - sw) * (ph > 0.6 ? (ph - 0.6) / 0.4 : 0), yaw: 1.25 });
    for (let i = 0; i < 12; i++) { const t0 = (i + 0.2) / 1.9; const an = -(0.22 + 0.5 * hash(i * 3 + 1)); ballFly(t, t0, 0.7, [520, gy - 250], [520 + Math.cos(an) * 800, gy - 250 + Math.sin(an) * 800], { arc: 30, r: 15, col: WB, e: 'out' }); if (t >= t0 && t < t0 + 0.2) FX.impactStar(t, { x: 520, y: gy - 250, t0, size: 0.28, word: '' }); }
    card(pop(t, 0.08, 0.4), 540, 300, 940, 124, () => { text('QUARTER-FINAL · 9 MARCH 1996 · FAISALABAD', 0, -30, { font: IF(900, 25), fill: TAN, ls: 2 }); text('ENGLAND 235/8', -430, 26, { font: AF(46), fill: CR, align: 'left' }); text('LAKSHYA 236', 430, 26, { font: AF(46), fill: AMB, align: 'right' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
    const a0 = 1 - fade(t, tA - 0.1, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0; card(pop(t, VR(4, 0.2), 0.4), 720, 520, 600, 250, () => { text('SANATH JAYASURIYA', 0, -92, { font: IF(900, 26), fill: TAN, ls: 3 });
      text(String(Math.round(82 * ease('out', kc))), -40, 44, { font: AF(130), fill: AMB, align: 'right' }); text('RUN', -20, -4, { font: AF(50), fill: CR, align: 'left' });
      text(String(Math.round(44 * ease('out', kc))) + ' GEND', -20, 62, { font: AF(56), fill: CR, align: 'left' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: AMB, lw: 6 });
      chip('13 CHAUKE · 3 CHHAKKE', 720, 702, { bg: CR, fg: G, font: AF(40), h: 66, padX: 24, a: fade(t, VR(4, 0.42)) }); chip('50 SIRF 30 GENDON MEIN', 720, 784, { bg: RED, fg: '#fff', font: AF(40), h: 66, padX: 24, a: fade(t, VR(4, 0.52)) }); C.restore(); }
    const kb = pop(t, tA, 0.4); if (kb > 0) thump(t, tA, 0.3, 14, () => card(kb, 720, 560, 600, 330, () => { text('13VE OVER MEIN HI', 0, -108, { font: AF(48), fill: CR }); text('113/2', 0, 44, { font: AF(170), fill: AMB }); text('SRI LANKA KA SCORE', 0, 130, { font: IF(900, 27), fill: TAN, ls: 3 }); }, { bg: 'rgba(8,18,14,0.96)', stroke: AMB, lw: 7 }));
    chip('SRI LANKA 5 WICKET SE JEETA', 720, 792, { bg: SLB, fg: '#fff', font: AF(40), h: 66, padX: 24, a: fade(t, tA + 0.9) });
    flash(t, tA, 0.18, '255,225,170', 0.45); header(); caption(4, t - 0.1, d - 0.1); },
  /* the final under lights: Australia 241; both openers gone at 23; Aravinda de Silva 107 not out */
  s5: t => { const S = TL.shot('s5'), d = S.dur, t1 = VR(5, PF(5, 0, 0.15)), t2 = VR(5, PF(5, 1, 0.4)), t3 = VR(5, PF(5, 2, 0.66)); const gy = wideGround(t, { night: true, rows: 5, y0: 800, seed: 6 }); tint('rgba(3,8,30,0.35)');
    const aA = 1 - fade(t, t2 - 0.12, 0.2); if (aA > 0) { C.save(); C.globalAlpha = aA;
      dateCard('17 MARCH 1996', 'GADDAFI STADIUM, LAHORE', 'WORLD CUP FINAL · DAY-NIGHT', t, { y: 330, t0: 0.08, t1: 0.35, size: 108 });
      board('PEHLI PARI', [['AUSTRALIA · 50 OVER', '241/7', { t0: t1 + 0.1, col: AUY, vsize: 92, lsize: 34 }]], t, t1 - 0.05, { y: 640, w: 900, rowH: 130 });
      chip('SRI LANKA KA LAKSHYA: 242', 540, 958, { bg: SLB, fg: SLY, font: AF(44), h: 72, padX: 28, a: fade(t, t1 + 0.7) }); C.restore(); }
    const aB = fade(t, t2 - 0.12, 0.2) * (1 - fade(t, t3 - 0.12, 0.2)); if (aB > 0) { C.save(); C.globalAlpha = aB; tint('rgba(30,4,10,0.5)');
      card(pop(t, t2, 0.35), 540, 300, 900, 110, () => text('SRI LANKA KA JAWAB', 0, 4, { font: AF(60), fill: CR }), { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
      slab(290, 540, '9', 'JAYASURIYA · RUN OUT', pop(t, t2 + 0.1, 0.35), { col: CR, stroke: RED, ls: 27 }); slab(790, 540, '6', 'KALUWITHARANA', pop(t, t2 + 0.3, 0.35), { col: CR, stroke: RED, ls: 27 });
      strike(160, 570, 420, 458, (t - t2 - 0.35) / 0.2); strike(660, 570, 920, 458, (t - t2 - 0.55) / 0.2);
      thump(t, t2 + 0.75, 0.3, 14, () => stamp('23 PAR 2 OUT', 540, 820, t, t2 + 0.75, { col: '#fff', size: 120, r: -0.04, bg: RED })); C.restore(); }
    const aC = fade(t, t3 - 0.12, 0.2); if (aC > 0) { tint(`rgba(3,8,34,${0.55 * aC})`); FX.glow(330, 760, 620, '255,200,120', 0.3 * aC);
      const up = ease('back', clamp((t - VR(5, 0.86)) / 0.4)), k = ease('out', clamp((t - t3) / 0.4)); C.save(); C.globalAlpha = aC; shadowOn(300, 1180, 118); standing(ARA, t, 300 - 300 * (1 - k), 1176, 1.5, { seed: 5, yaw: 0.2, up, expr: up > 0.5 ? 'happy' : 'determined' }); C.restore();
      card(pop(t, t3 + 0.1, 0.4), 650, 300, 740, 110, () => text('ARAVINDA DE SILVA', 0, 4, { font: AF(66), fill: CR }), { bg: 'rgba(8,18,14,0.95)', stroke: SLY, lw: 6 });
      const tN = VR(5, 0.84); thump(t, tN, 0.3, 16, () => { drop('107*', 760, 560, t, tN, 230, AMB); }); chip('NAABAAD · 124 GEND', 760, 700, { bg: CR, fg: G, font: AF(42), h: 70, padX: 24, a: fade(t, tN + 0.3) });
      chip('+ 3 WICKET · 2 CATCH', 760, 790, { bg: SLB, fg: '#fff', font: AF(42), h: 70, padX: 24, a: fade(t, tN + 0.6) }); chip('PLAYER OF THE MATCH', 760, 876, { bg: RED, fg: '#fff', font: AF(38), h: 64, padX: 22, a: fade(t, tN + 0.9) });
      if (t > tN) FX.sparks(t, { x: 760, y: 540, t0: tN, n: 26 }); flash(t, tN, 0.18, '255,225,170', 0.45); }
    flash(t, t2, 0.16, '255,225,225', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* headline montage: champions, by seven wickets; a side that had never been in a World Cup semi-final */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tA = VR(6, PF(6, 0, 0.3)), tW = VR(6, 0.86); stripes(t * 26); tint('rgba(4,10,40,0.62)'); FX.glow(540, 700, 760, '255,183,3', 0.2);
    paper(t, 0.05, { y: 520, mast: 'KAHANI TIMES', date: '17 MARCH 1996 · LAHORE', head: ['SRI LANKA', '7 WICKET SE JEETA'], sub: 'AUSTRALIA 241/7  ·  SRI LANKA 245/3 (46.2 OVER)', hsize: 92, rot: -0.02, w: 920 });
    const k1 = pop(t, tA, 0.4); card(k1, 300, 930, 500, 200, () => { text('1996 SE PEHLE', 0, -62, { font: IF(900, 25), fill: TAN, ls: 3 }); text('WORLD CUP', 0, -8, { font: AF(52), fill: CR }); text('SEMI-FINAL: KABHI NAHIN', 0, 52, { font: AF(40), fill: CR }); }, { bg: DARK, stroke: LINE, lw: 6 });
    const kA = pop(t, tA + 0.5, 0.35); if (kA > 0) withT(() => { C.strokeStyle = AMB; C.lineWidth = 10; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-26, 0); C.lineTo(26, 0); C.moveTo(10, -16); C.lineTo(26, 0); C.lineTo(10, 16); C.stroke(); }, { x: 582, y: 930, s: kA });
    thump(t, tW, 0.3, 14, () => { const k2 = pop(t, tW, 0.4); card(k2, 810, 930, 400, 200, () => { text('1996', 0, -58, { font: IF(900, 27), fill: AMB, ls: 4 }); text('CHAMPION', 0, 18, { font: AF(84), fill: AMB }); }, { bg: DARK, stroke: AMB, lw: 7 }); });
    if (t > tW) { trophy(936, 1132, 0.6 * pop(t, tW + 0.15, 0.4)); FX.confetti(t, { t0: tW, n: 80 }); }
    chip('FINAL MEIN CHASE KARKE JEETNE WALI PEHLI TEAM', 440, 1120, { bg: CR, fg: G, font: IF(900, 25), h: 52, padX: 18, a: fade(t, tA + 0.9) });
    flash(t, 0.05, 0.16); flash(t, tW, 0.2, '255,225,170', 0.5); header(); caption(6, t - 0.1, d - 0.1); },
  /* the start of an ODI innings, before and after; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, tQ = VR(7, PF(7, 0, 0.24)); stripes(t * 26); tint('rgba(4,10,40,0.62)'); FX.glow(540, 620, 700, '28,63,158', 0.6);
    for (let i = 0; i < 9; i++) { const t0 = 0.2 + i * 0.3, an = -Math.PI * (0.12 + 0.76 * hash(i * 5 + 7)); ballFly(t, t0, 0.8, [540, 1180], [540 + Math.cos(an) * 860, 1180 + Math.sin(an) * 1050], { arc: 40, r: 17, col: WB, e: 'out' }); }
    chip('ODI KI SHURUAAT', 540, 318, { bg: CR, fg: G, font: AF(64), h: 100, padX: 36, a: fade(t, 0.05, 0.2) });
    thump(t, 0.3, 0.3, 14, () => stamp('HAMESHA KE LIYE BADLI', 540, 480, t, 0.3, { col: '#fff', size: 84, r: -0.03, bg: RED }));
    card(pop(t, 0.7, 0.4), 540, 690, 900, 150, () => { text('PLAYER OF THE TOURNAMENT', 0, -42, { font: IF(900, 25), fill: TAN, ls: 3 }); text('SANATH JAYASURIYA', 0, 22, { font: AF(70), fill: AMB }); }, { bg: DARK, stroke: AMB, lw: 6 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { chip('SABSE KHATARNAK', 0, -52, { bg: RED, fg: '#fff', font: AF(64), h: 98, padX: 34 }); chip('OPENING JODI KAUN SI?', 0, 54, { bg: RED, fg: '#fff', font: AF(64), h: 98, padX: 34 }); }, { x: 540, y: 960, s: kq, r: -0.02 }); },
    { q: 'SABSE KHATARNAK OPENING JODI?', next: 'GEND SWING KYUN HOTI HAI?' }),
};
window.drawCover = () => { coverBase('1996 WORLD CUP', 'SRI LANKA NE KHEL BADAL DIYA', 'PEHLE 15 OVER KA NAYA TAREEKA', { s1: 122, s2: 80, band: RED, c1: '#fff', c2: AMB });
  FX.glow(540, 1200, 820, '28,63,158', 0.85); FX.speedLines(0, { cx: 540, cy: 1150, n: 42, a: 0.09, inner: 480 });
  text('42', 540, 830, { font: AF(330), fill: 'rgba(255,183,3,0.97)', shadow: 'rgba(0,0,0,0.45)' }); withT(() => chip('RUN · PEHLE 3 OVER MEIN', 0, 0, { bg: CR, fg: G, font: AF(54), h: 88, padX: 28 }), { x: 540, y: 1012, r: -0.02 });
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); standing(JAY, 0.4, 262, 1880, 1.72, { seed: 3, yaw: 0.2 }); standing(KAL, 0.9, 826, 1880, 1.72, { seed: 8, yaw: -0.2 }); C.restore();
  withT(() => chip('PEHLI GEND SE HAMLA!', 0, 0, { bg: RED, font: AF(76), h: 124, padX: 36 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
