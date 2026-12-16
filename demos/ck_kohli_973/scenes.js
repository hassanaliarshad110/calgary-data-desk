/* CRICKET KAHANI — Kohli: Last Dance: 973 runs and four hundreds in one IPL season (Virat Kohli, IPL 2016). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const KR = '#c4161c', BLK = '#17171c', DARK = '#0a1512', LINE = '#2b3d36', WB = '#f4f1e8', WS = '#9aa3a8', OKC = '#49c47a', SK = '#c18d66', SD = '#8a5e40';
/* stylised figure in a plain red-and-black kit (a drawing choice): no badges, no logos */
const KOH = kitOf(KR, null, { name: 'Kohli', height: 440, skin: SK, hair: { style: 'short', color: '#120d09' }, pants: BLK });

/* ---------- this episode's own drawing ---------- */
function ground(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function wball(x, y, r, rot = 0) { ball(x, y, r, { rot, col: WB, seam: WS }); }
function thump(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 83 | 0) - 0.5) * amt * k, 960 + (hash(t * 61 | 0) - 0.5) * amt * k); C.scale(1 + 0.025 * k, 1 + 0.025 * k); C.translate(-540, -960); fn(); C.restore(); }
function land(str, x, y, t, t0, size, col, s2 = 1) { const k = t - t0; if (k <= 0) return; const s = (1 + 1.5 * (1 - ease('expoOut', k / 0.35))) * s2; withT(() => text(str, 0, 0, { font: AF(size), fill: col }), { x, y, s, a: clamp(k / 0.12) }); }
/* front-on batting helmet in one plain colour with a gold band */
function helm(hx, hy, r, col = BLK) { const dk = shade(col, -0.45); C.save(); C.translate(hx, hy); C.lineCap = 'round';
  C.beginPath(); C.arc(0, -r * 0.18, r * 1.16, Math.PI, TAU); C.closePath(); fillPath(col, dk, 5);
  for (const s of [-1, 1]) { rr(s > 0 ? r * 0.86 : -r * 1.2, -r * 0.28, r * 0.34, r * 0.8, r * 0.14); fillPath(col, dk, 4); }
  C.beginPath(); C.moveTo(-r * 1.18, -r * 0.28); C.quadraticCurveTo(0, -r * 0.6, r * 1.18, -r * 0.28); C.lineTo(r * 1.1, -r * 0.14); C.quadraticCurveTo(0, -r * 0.44, -r * 1.1, -r * 0.14); C.closePath(); fillPath(AMB);
  C.strokeStyle = '#dfe3e6'; C.lineWidth = Math.max(3, r * 0.055); for (const k of [0.34, 0.6, 0.86]) { C.beginPath(); C.moveTo(-r * 0.9, r * (k - 0.08)); C.quadraticCurveTo(0, r * (k + 0.1), r * 0.9, r * (k - 0.08)); C.stroke(); }
  C.restore(); }
/* front-on figure with the bat: raise 0..1 lifts the bat to the crowd; lid = helmet on */
function kohli(t, x, gy, sc, { raise = 0, expr = 'determined', yaw = 0.16, lid = false, seed = 4 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; p.handR = 'fist'; p.armL.ab = 0.2;
  p.armR.sw = lerp(0.3, 0.1, raise); p.armR.el = lerp(0.55, 0.1, raise); p.armR.ab = lerp(p.armR.ab || 0, 2.55, raise);
  drawChar(KOH, p, x, gy, sc, { t }); const [wx, wy] = jointPos(KOH, p, x, gy, sc, 'wriR'); bat(wx, wy, lerp(-0.26, Math.PI + 0.3, raise), sc);
  const [hx, hy] = jointPos(KOH, p, x, gy, sc, 'head'), r = solve(KOH, p).hr * sc; beard(hx, hy, r, Math.sin(yaw) * r * 0.3); if (lid) helm(hx, hy, r); }
/* short trimmed beard along the jaw and a thin moustache, drawn over the head */
function beard(hx, hy, r, dx = 0, col = '#1a120c') { C.save(); C.translate(hx, hy); C.beginPath(); C.arc(0, 0, r * 0.985, 0.06 * Math.PI, 0.94 * Math.PI); C.quadraticCurveTo(dx, r * 1.12, r * 0.985 * Math.cos(0.06 * Math.PI), r * 0.985 * Math.sin(0.06 * Math.PI)); C.closePath(); C.fillStyle = col; C.fill();
  C.strokeStyle = col; C.lineWidth = r * 0.1; C.lineCap = 'round'; C.beginPath(); C.moveTo(dx - r * 0.3, r * 0.34); C.quadraticCurveTo(dx, r * 0.2, dx + r * 0.3, r * 0.34); C.stroke(); C.restore(); }
/* inset: the left hand, palm out, taped and stitched between thumb and first finger */
function handInset(x, y, k, tapeK, hot) { if (k <= 0) return; withT(() => { circle(0, 0, 172); fillPath('#10202c', hot ? AMB : CR, 9); C.save(); circle(0, 0, 165); C.clip();
  rr(-50, 70, 100, 160, 30); fillPath(SK, SD, 5); rr(-84, -36, 152, 150, 46); fillPath(SK, SD, 5);
  for (let f = 0; f < 4; f++) withT(() => { rr(-16, -100, 32, 104, 15); fillPath(SK, SD, 4); }, { x: -62 + f * 37, y: -28, r: (f - 1.5) * 0.07 });
  withT(() => { rr(-17, -84, 34, 96, 16); fillPath(SK, SD, 4); }, { x: 74, y: 50, r: 0.95 }); rr(-76, -30, 136, 70, 28); fillPath(SK);
  if (tapeK > 0) withT(() => { rr(-50, -27, 100, 54, 10); fillPath('#f4f1e8', '#b9b3a2', 4); C.strokeStyle = RED; C.lineWidth = 4; C.lineCap = 'round'; C.beginPath(); C.moveTo(-40, 0); C.lineTo(40, 0); C.stroke();
    for (let s = -3; s <= 3; s++) { C.beginPath(); C.moveTo(s * 12 - 4, -9); C.lineTo(s * 12 + 4, 9); C.stroke(); } }, { x: 46, y: 6, r: 0.55, s: 0.6 + 0.4 * tapeK, a: tapeK });
  C.restore(); }, { x, y, s: k }); }
function medal(x, y, k, big, lab, { r = 96, col = AMB } = {}) { if (k <= 0) return; withT(() => { circle(0, 0, r); fillPath(col, shade(col, -0.35), 8); circle(0, 0, r * 0.8); C.strokeStyle = 'rgba(14,59,44,0.4)'; C.lineWidth = 4; C.stroke();
  text(big, 0, 5, { font: AF(r * 0.72), fill: G }); if (lab) chip(lab, 0, r + 34, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 22), h: 40, padX: 14 }); }, { x, y, s: k }); }
/* one hundred of the season: date, score, opponent, balls */
function tonCard(x, y, k, date, score, opp, balls, hot) { card(k, x, y, 470, 200, () => { text(date, -205, -64, { font: IF(900, 26), fill: TAN, align: 'left', ls: 3 }); text(score, -205, 24, { font: AF(108), fill: hot ? AMB : CR, align: 'left' });
  text(opp, 205, -2, { font: AF(34), fill: CR, align: 'right' }); text(balls, 205, 46, { font: IF(900, 25), fill: TAN, align: 'right', ls: 2 }); }, { bg: 'rgba(8,18,14,0.95)', stroke: hot ? AMB : LINE, lw: 6 }); }
/* upright bar: grows from the base line to its value */
function vbar(x, base, w, val, sc, k, col, name, year, vcol) { if (k <= 0) return; const e = ease('out', clamp(k)), h = val * sc * e; C.save(); C.beginPath(); C.rect(0, 0, 1080, base); C.clip(); rr(x - w / 2, base - h, w, h + 30, 16); fillPath(col); C.restore();
  text(String(val), x, base - h - 46, { font: AF(84), fill: vcol || col, a: clamp((k - 0.75) * 5) }); text(name, x, base + 42, { font: AF(38), fill: CR, a: clamp(k * 3) }); text(year, x, base + 84, { font: IF(800, 24), fill: TAN, ls: 2, a: clamp(k * 3) }); }
function verdict(x, y, k, lab, ok, sub) { card(k, x, y, 440, 240, () => { text(lab, 0, -72, { font: AF(52), fill: CR }); C.lineCap = 'round'; C.lineJoin = 'round'; C.lineWidth = 18; C.strokeStyle = ok ? OKC : RED; C.beginPath();
  if (ok) { C.moveTo(-46, 6); C.lineTo(-12, 40); C.lineTo(50, -30); } else { C.moveTo(-34, -30); C.lineTo(34, 38); C.moveTo(34, -30); C.lineTo(-34, 38); } C.stroke(); text(sub, 0, 88, { font: IF(900, 27), fill: ok ? OKC : '#ff9a9a', ls: 3 }); }, { bg: DARK, stroke: ok ? OKC : RED, lw: 6 }); }
/* the run line from 700 to 1,000: where the best seasons since then stand against 973 */
function runLine(t, t0, y = 900) { const x0 = 90, w = 900, X = v => x0 + (v - 700) / 300 * w, k = fade(t, t0, 0.3); if (k <= 0) return; C.save(); C.globalAlpha = k; rr(x0, y - 10, w, 20, 10); fillPath('rgba(5,24,17,0.92)', LINE, 3);
  rr(x0, y - 10, Math.max(20, (X(973) - x0) * ease('out', clamp((t - t0 - 0.1) / 0.9))), 20, 10); fillPath(AMB); C.restore();
  const mark = (v, name, year, col, tt, big) => { const a = fade(t, tt, 0.2); if (a <= 0) return; C.save(); C.globalAlpha = a; circle(X(v), y, big ? 22 : 16); fillPath(col, G, 5); text(name, X(v), y - 56, { font: AF(big ? 46 : 38), fill: col }); if (year) text(year, X(v), y + 50, { font: IF(900, 24), fill: TAN, ls: 2 }); C.restore(); };
  mark(776, 'SOORYAVANSHI 776', '2026', CR, t0 + 0.45); mark(890, 'GILL 890', '2023', CR, t0 + 0.7); mark(973, 'KOHLI 973', '', AMB, t0 + 0.95, true);
  const a = fade(t, t0 + 1.2, 0.2); if (a > 0) { C.save(); C.globalAlpha = a; C.setLineDash([8, 8]); C.strokeStyle = '#ff8a8a'; C.lineWidth = 5; C.beginPath(); C.moveTo(X(1000), y - 34); C.lineTo(X(1000), y + 34); C.stroke(); C.setLineDash([]); chip('1000?', 940, y + 62, { bg: RED, fg: '#fff', font: AF(34), h: 52, padX: 18 }); C.restore(); } }

const DRAW_FN = {
  /* hook: 973 in one season… and before it, not one T20 hundred */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, NP(0, 0.38)), tZ = VR(0, 0.76), tS = VR(0, 0.86); stripes(t * 30); tint('rgba(34,4,8,0.74)'); FX.glow(540, 620, 800, '196,22,28', 0.5); FX.speedLines(t, { cx: 540, cy: 620, n: 42, a: 0.07, inner: 470 });
    const k2 = ease('inOut', clamp((t - tB + 0.15) / 0.4)), a1 = 1 - k2;
    if (a1 > 0) { C.save(); C.globalAlpha = a1; for (let i = 0; i < 6; i++) { const an = -Math.PI * (0.1 + 0.8 * hash(i * 7 + 5)), t0 = 0.45 + i * 0.3; ballFly(t, t0, 0.8, [540, 1080], [540 + Math.cos(an) * 800, 1080 + Math.sin(an) * 950], { arc: 50, r: 20, col: WB, e: 'out' }); }
      chip('EK IPL SEASON MEIN', 540, 276, { bg: CR, fg: G, font: AF(60), h: 96, padX: 36, a: fade(t, 0.04, 0.15) });
      const kr = pop(t, 0.5, 0.4); if (kr > 0) withT(() => chip('RUN · AKELE VIRAT KOHLI KE', 0, 0, { bg: RED, fg: '#fff', font: AF(60), h: 100, padX: 34 }), { x: 540, y: 1030, s: kr, r: -0.03 }); C.restore(); }
    thump(t, 0.12, 0.35, 22, () => land('973', 540, lerp(672, 372, k2), t, 0.12, 500, AMB, lerp(1, 0.4, k2)));
    if (k2 > 0) { chip('RUN · EK IPL SEASON MEIN', 540, 508, { bg: CR, fg: G, font: AF(40), h: 66, padX: 26, a: k2 });
      const kc = pop(t, tB + 0.05, 0.4); card(kc, 300, 812, 440, 430, () => { text('ISSE PEHLE', 0, -160, { font: IF(900, 28), fill: TAN, ls: 4 }); text('T20 SHATAK', 0, -108, { font: AF(56), fill: CR });
        const kz = pop(t, tZ, 0.35); if (kz > 0) withT(() => text('0', 0, 0, { font: AF(230), fill: '#ff6b6b' }), { x: 0, y: 78, s: kz }); else text('?', 0, 78, { font: AF(200), fill: TAN, a: 0.35 + 0.3 * Math.sin(t * 9) }); }, { bg: 'rgba(8,18,14,0.95)', stroke: t > tZ ? RED : LINE, lw: 6 });
      const kf = clamp((t - tB) / 0.5); if (kf > 0) { C.save(); C.globalAlpha = kf; ground(800, 1186, 120); kohli(t, 800 + 60 * (1 - ease('out', kf)), 1180, 1.3, { expr: 'determined', yaw: -0.2 }); C.restore(); }
      thump(t, tS, 0.3, 14, () => stamp('EK BHI NAHIN!', 372, 1120, t, tS, { col: '#fff', size: 84, r: -0.05, bg: RED })); }
    flash(t, 0.12, 0.2); flash(t, tS, 0.18, '255,225,225', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: 24 April 2016, Rajkot; the first hundred, 100 not out */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tY = VR(1, NP(1, 0.19)), tH = VR(1, 0.72), tN = VR(1, 0.92); wideGround(t, { night: false, rows: 5, y0: 690, seed: 11, sky: ['#f0b46a', '#f6e2b8'] });
    dateCard('24 APR 2016', 'RAJKOT · v GUJARAT LIONS', 'KAPTAAN: VIRAT KOHLI', t, { y: 340, t0: tY - 0.1, t1: VR(1, 0.3), size: 122 });
    const raise = ease('out', clamp((t - tN) / 0.4)); ground(330, 1176, 110); kohli(t, 330, 1170, 1.0, { lid: true, raise, expr: raise > 0.4 ? 'happy' : 'determined', yaw: 0.2 });
    thump(t, tN, 0.3, 12, () => { const km = pop(t, tN, 0.45); if (km > 0) withT(() => { circle(0, 0, 158); fillPath(AMB, shade(AMB, -0.35), 10); circle(0, 0, 130); C.strokeStyle = 'rgba(14,59,44,0.4)'; C.lineWidth = 5; C.stroke(); text('100*', 0, -4, { font: AF(124), fill: G }); text('63 GEND', 0, 76, { font: IF(900, 27), fill: G, ls: 2 }); }, { x: 760, y: 850, s: km, r: (1 - km) * 0.5 }); });
    const kp = pop(t, tH, 0.4); if (kp > 0) withT(() => chip('PEHLA T20 SHATAK', 0, 0, { bg: RED, fg: '#fff', font: AF(52), h: 86, padX: 30 }), { x: 760, y: 1074, s: kp, r: -0.03 });
    if (t >= tN) FX.confetti(t, { t0: tN, n: 60 });
    flash(t, tY - 0.1, 0.16); flash(t, tN, 0.18, '255,220,150', 0.4); header(); caption(1, t - 0.1, d - 0.1); },
  /* pitch map: the hundreds keep coming, 7 May and 14 May; then the stand of 229 */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, NP(2, 0.18)), tB = VR(2, NP(2, 0.43)), tC2 = VR(2, 0.8), tC = Math.max(VR(2, 0.6), tC2 - 0.8); const cx = 540, cy = 836, bat0 = [cx, cy + 62], non = [cx, cy - 62];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 830, 700, '90,170,120', 0.16);
    groundTop(cx, cy, 400, 296, { pl: 190, pw: 54 });
    for (let i = 0; i < 16; i++) { const t0 = 0.3 + i * 0.42, an = TAU * hash(i * 11 + 3), R = 0.86 + 0.5 * hash(i * 5 + 1); ballFly(t, t0, 0.7, bat0, [cx + Math.cos(an) * 400 * R, cy + Math.sin(an) * 296 * R], { arc: 22, r: 11, col: WB, e: 'out', n: 4 }); }
    dot(non[0], non[1], KR, { r: 15, ring: '#fff' }); dot(bat0[0], bat0[1], KR, { r: 18, ring: AMB });
    const kt = pop(t, 0.1, 0.4); if (kt > 0) withT(() => chip('SHATAKON KI JHADI', 0, 0, { bg: RED, fg: '#fff', font: AF(52), h: 82, padX: 32 }), { x: 540, y: 288, s: kt, r: -0.02 });
    thump(t, tA, 0.2, 8, () => tonCard(285, 450, pop(t, tA, 0.4), '7 MAY 2016', '108*', 'v PUNE', '58 GEND', false)); thump(t, tB, 0.2, 8, () => tonCard(795, 450, pop(t, tB, 0.4), '14 MAY 2016', '109', 'v GUJARAT LIONS', '55 GEND', false));
    const kc = pop(t, tC, 0.45); if (kc > 0) { C.save(); C.globalAlpha = clamp(kc); C.strokeStyle = AMB; C.lineWidth = 8; C.setLineDash([12, 10]); C.beginPath(); C.moveTo(bat0[0], bat0[1]); C.lineTo(non[0], non[1]); C.stroke(); C.restore(); }
    thump(t, tC2, 0.3, 14, () => card(kc, 540, 846, 780, 316, () => { text('KOHLI 109  +  DE VILLIERS 129*', 0, -116, { font: IF(900, 30), fill: TAN, ls: 2 }); const kn = pop(t, tC2, 0.35); if (kn > 0) withT(() => text('229', 0, 0, { font: AF(150), fill: AMB }), { x: 0, y: 4, s: kn }); text('RUN KI SAAJHEDAARI', 0, 116, { font: AF(44), fill: CR, a: fade(t, tC2 + 0.15, 0.2) }); }, { bg: 'rgba(8,18,14,0.96)', stroke: t >= tC2 ? AMB : LINE, lw: 6 }));
    chip('US WAQT T20 CRICKET KI SABSE BADI SAAJHEDAARI', 540, 1058, { bg: CR, fg: G, font: IF(900, 27), h: 56, a: fade(t, tC2 + 0.5) });
    flash(t, tC2, 0.18, '255,220,150', 0.4); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up: stitches in the left hand, and still 113 off 50; four hundreds in a season */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, NP(3, 0.12)), tB = VR(3, NP(3, 0.36)), tN = VR(3, 0.62), tC = VR(3, NP(3, 0.77)) + 0.05; nightSky('#081a2a'); floodlight(150, 250, 1.0, t, 1); floodlight(930, 250, 1.0, t, 1); crowd(690, 6, t, 5); C.fillStyle = G; C.fillRect(0, 930, 1080, 990); tint('rgba(4,10,24,0.45)');
    C.save(); C.strokeStyle = 'rgba(200,220,255,0.22)'; C.lineWidth = 3; for (let i = 0; i < 46; i++) { const x = hash(i * 3 + 1) * 1200 - 60, y = ((hash(i * 7 + 2) * 1700 + t * 1500) % 1700) - 100; C.beginPath(); C.moveTo(x, y); C.lineTo(x - 14, y + 54); C.stroke(); } C.restore();
    chip('18 MAY 2016 · v KINGS XI PUNJAB · BENGALURU', 540, 286, { bg: CR, fg: G, font: IF(900, 30), h: 60, a: fade(t, 0.08, 0.2) }); chip('BARISH: SIRF 15-15 OVER KA MATCH', 540, 354, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 25), h: 48, a: fade(t, 0.4, 0.2) });
    kohli(t, 330, groundForHead(KOH, 640, 2.0), 2.0, { expr: t >= tC ? 'happy' : 'determined', yaw: 0.22 });
    const a1 = 1 - fade(t, tC - 0.12, 0.2); if (a1 > 0) { C.save(); C.globalAlpha = a1; handInset(806, 600, pop(t, tA, 0.4), clamp((t - tA - 0.3) / 0.3), t >= tB);
      chip('BAAYEIN HAATH MEIN TAANKE', 806, 806, { bg: RED, fg: '#fff', font: IF(900, 26), h: 50, padX: 16, a: fade(t, tA + 0.35, 0.2) });
      thump(t, tN, 0.3, 14, () => card(pop(t, tB + 0.05, 0.4), 806, 972, 470, 230, () => { text('PHIR BHI', -205, -78, { font: IF(900, 26), fill: TAN, align: 'left', ls: 3 }); const kn = pop(t, tN, 0.35); if (kn > 0) withT(() => text('113', 0, 0, { font: AF(150), fill: AMB, align: 'left' }), { x: -205, y: 26, s: kn });
        text('50', 205, -8, { font: AF(84), fill: CR, align: 'right', a: fade(t, tN - 0.5, 0.2) }); text('GEND', 205, 58, { font: IF(900, 26), fill: TAN, align: 'right', ls: 2, a: fade(t, tN - 0.5, 0.2) }); }, { bg: 'rgba(8,18,14,0.96)', stroke: t >= tN ? AMB : LINE, lw: 6 }));
      chip('12 CHAUKE · 8 CHHAKKE', 806, 1128, { bg: CR, fg: G, font: IF(900, 26), h: 50, padX: 16, a: fade(t, tN + 0.35, 0.2) }); C.restore(); }
    if (t >= tC - 0.1) { const M = [['100*', '24 APR'], ['108*', '7 MAY'], ['109', '14 MAY'], ['113', '18 MAY']]; M.forEach(([b, l], i) => medal(690 + (i % 2) * 222, 560 + (i >> 1) * 262, pop(t, tC + i * 0.16, 0.35), b, l, { col: i === 3 ? AMB : CR }));
      const k4 = pop(t, tC + 0.7, 0.4); if (k4 > 0) withT(() => chip('EK SEASON · 4 SHATAK', 0, 0, { bg: RED, fg: '#fff', font: AF(48), h: 80, padX: 24 }), { x: 800, y: 1090, s: k4, r: -0.03 }); }
    flash(t, tN, 0.18, '255,220,150', 0.4); flash(t, tC, 0.14); header(); caption(3, t - 0.1, d - 0.1); },
  /* scoreboard: the season in five numbers */
  s4: t => { const S = TL.shot('s4'), d = S.dur, t2 = VR(4, NP(4, 0.14)), t3 = VR(4, NP(4, 0.4)), t4 = VR(4, 0.56), t5 = VR(4, NP(4, 0.72)); nightSky('#06141f'); floodlight(130, 330, 1.0, t, 1); floodlight(950, 330, 1.0, t, 1); crowd(1010, 5, t, 21); C.fillStyle = G; C.fillRect(0, 1210, 1080, 710); tint('rgba(3,8,22,0.5)'); FX.glow(540, 620, 760, '255,183,3', 0.1);
    thump(t, t2 + 0.12, 0.3, 12, () => board('VIRAT KOHLI · IPL 2016', [['MATCH', '16', { t0: 0.12, col: CR }], ['RUN', '973', { t0: t2, col: AMB, vsize: 110, lsize: 44 }], ['SHATAK', '4', { t0: t3, col: CR }], ['ARDHSHATAK', '7', { t0: t4, col: CR }], ['AUSAT', '81.08', { t0: t5, col: AMB }]], t, 0.02, { y: 262, w: 900, rowH: 132, vsize: 80 }));
    chip('STRIKE RATE 152.03', 540, 1100, { bg: CR, fg: G, font: AF(44), h: 74, padX: 30, a: fade(t, t5 + 0.6) });
    flash(t, t2, 0.16, '255,220,150', 0.35); header(); caption(4, t - 0.1, d - 0.1); },
  /* stats: the old record of 733, twice; then 973, which is 240 more */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tG = VR(5, 0.34), tH = VR(5, 0.47), tK = VR(5, NP(5, 0.64)), tD = VR(5, 0.76), base = 1040, sc = 0.58; stripes(t * 40, true); tint('rgba(4,8,28,0.74)'); FX.glow(840, 620, 620, '255,183,3', 0.18 * fade(t, tK));
    chip('EK IPL SEASON MEIN SABSE ZYADA RUN', 540, 290, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    C.fillStyle = 'rgba(244,236,216,0.5)'; C.fillRect(90, base, 900, 4);
    vbar(240, base, 210, 733, sc, (t - tG) / 0.6, CR, 'CHRIS GAYLE', '2012'); vbar(540, base, 210, 733, sc, (t - tH) / 0.6, CR, 'MICHAEL HUSSEY', '2013'); thump(t, tK + 0.75, 0.3, 14, () => vbar(840, base, 210, 973, sc, (t - tK) / 0.8, AMB, 'VIRAT KOHLI', '2016'));
    const kl = fade(t, VR(5, 0.17), 0.25); if (kl > 0) { C.save(); C.globalAlpha = kl; C.setLineDash([14, 12]); C.strokeStyle = '#ff8a8a'; C.lineWidth = 5; C.beginPath(); C.moveTo(90, base - 733 * sc); C.lineTo(990, base - 733 * sc); C.stroke(); C.setLineDash([]); C.restore(); chip('PURANA RECORD: 733', 262, 404, { bg: RED, fg: '#fff', font: AF(38), h: 64, padX: 22, a: kl }); }
    thump(t, tD, 0.3, 12, () => stamp('+240 RUN', 440, 820, t, tD, { col: G, size: 110, r: -0.05, bg: AMB }));
    flash(t, tK + 0.75, 0.16, '255,220,150', 0.35); flash(t, tD, 0.18); header(); caption(5, t - 0.1, d - 0.1); },
  /* headline montage: the final lost by 8 runs; the record but not the trophy; the trophy nine years on */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tB = VR(6, NP(6, 0.4)), tT = VR(6, 0.52), tC = VR(6, NP(6, 0.62)), tD = VR(6, 0.82); stripes(t * 26); tint('rgba(30,6,10,0.7)'); FX.glow(540, 560, 700, '196,22,28', 0.3);
    const a0 = 1 - fade(t, tC - 0.12, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      paper(t, 0.05, { y: 510, mast: 'KAHANI TIMES', date: '29 MAY 2016 · BENGALURU · IPL FINAL', head: ['FINAL MEIN', '8 RUN SE HAAR'], sub: 'HYDERABAD 208/7  ·  BANGALORE 200/7', hsize: 88, rot: -0.025, w: 900 });
      chip('FINAL MEIN KOHLI: 54 RUN, 35 GEND', 540, 832, { bg: CR, fg: G, font: IF(900, 28), h: 58, a: fade(t, VR(6, 0.2)) });
      thump(t, tB, 0.2, 8, () => verdict(290, 1006, pop(t, tB, 0.4), 'RECORD', true, 'MILA')); thump(t, tT, 0.25, 12, () => verdict(790, 1006, pop(t, tT, 0.4), 'TROPHY', false, 'NAHIN')); C.restore(); }
    const kb = fade(t, tC - 0.12, 0.22); if (kb > 0) { tint(`rgba(6,14,10,${0.72 * kb})`); FX.glow(540, 940, 520, '255,183,3', 0.3 * fade(t, tD));
      paper(t, tC, { y: 480, mast: 'KAHANI TIMES', date: '3 JUNE 2025 · AHMEDABAD · IPL FINAL', head: ['9 SAAL BAAD', 'TROPHY AAYI'], sub: 'BENGALURU PEHLI BAAR IPL CHAMPION', hsize: 88, rot: 0.02, w: 900, from: -1 });
      const kd = fade(t, tC + 0.35, 0.3) * (1 - fade(t, tD - 0.05, 0.1)); if (kd > 0) { C.save(); C.globalAlpha = 0.5 * kd; trophy(540, 950, 1.5, '#4a4a44'); C.restore(); text('?', 540, 872, { font: AF(120), fill: TAN, a: kd * (0.6 + 0.3 * Math.sin(t * 9)) }); }
      const kt = pop(t, tD, 0.5); if (kt > 0) { withT(() => trophy(0, 0, 1.5), { x: 540, y: 950, s: kt, r: (1 - kt) * 0.4 }); FX.sparks(t, { x: 540, y: 900, t0: tD, n: 30 }); }
      chip('2016 SE 2025: 9 SAAL KA INTEZAAR', 540, 1118, { bg: AMB, fg: G, font: IF(900, 28), h: 56, a: fade(t, tD + 0.4) }); }
    flash(t, tT, 0.16, '255,225,225', 0.45); flash(t, tC, 0.16); flash(t, tD, 0.18, '255,220,150', 0.4); header(); caption(6, t - 0.1, d - 0.1); },
  /* still No. 1 ten years on; how close anyone has come; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = VR(7, NP(7, 0.2)); stripes(t * 26); tint('rgba(3,10,30,0.62)'); FX.glow(540, 520, 660, '255,183,3', 0.22);
    chip('EK IPL SEASON MEIN SABSE ZYADA RUN', 540, 284, { bg: CR, fg: G, font: AF(44), h: 76, padX: 28, a: fade(t, 0.05, 0.2) });
    thump(t, 0.2, 0.3, 14, () => land('973', 540, 500, t, 0.2, 264, AMB)); if (t > 0.2) FX.sparks(t, { x: 540, y: 500, t0: 0.2, n: 24 });
    chip('VIRAT KOHLI · 2016 SE AAJ TAK No. 1', 540, 706, { bg: KR, fg: '#fff', font: AF(42), h: 74, padX: 28, a: fade(t, 0.55) });
    runLine(t, 0.9, 900);
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('KOI 1000 RUN BANA PAAYEGA?', 0, 0, { bg: RED, fg: '#fff', font: AF(58), h: 94, padX: 32 }), { x: 540, y: 1096, s: kq, r: -0.02 }); },
    { q: 'KOI 1000 RUN BANA PAAYEGA?', next: '438: WANDERERS KA PAGAL MATCH' }),
};
window.drawCover = () => { coverBase('VIRAT KOHLI', 'EK SEASON · 973 RUN', 'IPL 2016 · 4 SHATAK', { s1: 124, s2: 100, band: RED, c1: '#fff', c2: AMB });
  FX.glow(740, 1180, 780, '196,22,28', 0.5); FX.speedLines(0, { cx: 740, cy: 1150, n: 40, a: 0.09, inner: 470 });
  text('973', 290, 860, { font: AF(300), fill: 'rgba(255,183,3,0.97)' }); withT(() => chip('RUN · EK HI SEASON MEIN', 0, 0, { bg: CR, fg: G, font: AF(46), h: 78, padX: 24 }), { x: 292, y: 1064, r: -0.03 });
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); kohli(0.4, 790, groundForHead(KOH, 930, 2.3), 2.3, { yaw: -0.16 }); C.restore();
  withT(() => chip('TAANKON KE SAATH 113!', 0, 0, { bg: KR, fg: '#fff', font: AF(46), h: 80, padX: 24 }), { x: 292, y: 1180, r: 0.03 });
  withT(() => chip('10 SAAL SE YE RECORD NAHIN TOOTA!', 0, 0, { bg: RED, font: AF(58), h: 104, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
