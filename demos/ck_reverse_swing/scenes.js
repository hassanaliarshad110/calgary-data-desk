/* CRICKET KAHANI — Cricket Science: reverse swing (why an old ball swings against the seam, and the Pakistani fast bowlers who mastered it). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const OLD = '#7c1d22', AIR = '#bfe6ff', AIR2 = '#58b7e8', DEEP = '#07202a', PKG = '#0f5a3a';
const SEAM_A = 1.134;                                   // seam direction in the top-down pictures: 25 degrees to the right of the line of flight (flight = down the screen)
const SARF = kitOf(WHITE, null, { name: 'Sarfraz', height: 455, skin: '#c28d62', hair: { style: 'short', color: '#17100b' }, beard: 'mustache' });
const IMRAN = kitOf(WHITE, null, { name: 'Imran', height: 445, build: 'muscular', skin: '#c9966c', hair: { style: 'short', color: '#2a1a10' } });
const WASIM = kitOf(WHITE, PKG, { name: 'Wasim', height: 445, skin: '#b9825a', hair: { style: 'short', color: '#17100b' } });
const WAQAR = kitOf(WHITE, PKG, { name: 'Waqar', height: 435, build: 'muscular', skin: '#c08a60', hair: { style: 'short', color: '#17100b' } });
const STRIKER = kitOf(WHITE, '#1f3a6b', { name: 'Batter', height: 430, skin: '#e2b08a', hair: { style: 'short', color: '#5a3b22' } });

/* ---------- this episode's own drawing ---------- */
function scuffs(r, seed, n = 18) { for (let i = 0; i < n; i++) { const a = hash(i * 3 + seed) * TAU, q = Math.sqrt(hash(i * 7 + seed)) * r * 0.86, x = Math.cos(a) * q, y = Math.sin(a) * q, l = r * (0.07 + 0.15 * hash(i * 11 + seed)), an = hash(i * 13 + seed) * Math.PI;
  C.beginPath(); C.moveTo(x - Math.cos(an) * l, y - Math.sin(an) * l); C.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); C.strokeStyle = i % 3 ? 'rgba(236,204,176,0.6)' : 'rgba(38,8,8,0.55)'; C.lineWidth = Math.max(1.5, r * 0.032); C.lineCap = 'round'; C.stroke(); } }
/* a worn ball seen from the side (scuffed all over; the pictures make no claim about which half is rougher) */
function oldBall(x, y, r, { rot = 0, a = 1, seed = 5 } = {}) { if (r <= 0) return; ball(x, y, r, { rot, a, col: OLD, seam: '#d6c6a4' }); withT(() => { C.save(); circle(0, 0, r); C.clip(); C.fillStyle = 'rgba(70,30,18,0.22)'; for (let i = 0; i < 5; i++) { circle((hash(i + seed) - 0.5) * r * 1.4, (hash(i * 5 + seed) - 0.5) * r * 1.4, r * (0.2 + 0.2 * hash(i * 9 + seed))); C.fill(); } scuffs(r, seed, 24); C.restore(); }, { x, y, r: rot, a }); }
/* a ball seen from above: the seam is a band through the middle, pointing along `ang` */
function topBall(x, y, r, ang, { old = false, a = 1 } = {}) { if (r <= 0) return; const col = old ? OLD : RED; withT(() => { circle(0, 0, r); fillPath(col, shade(col, -0.4), Math.max(2, r * 0.05)); C.save(); circle(0, 0, r); C.clip();
  if (old) scuffs(r, 4, 26); else { C.beginPath(); C.arc(0, 0, r * 0.74, -2.6, -1.7); C.strokeStyle = 'rgba(255,255,255,0.6)'; C.lineWidth = r * 0.09; C.lineCap = 'round'; C.stroke(); }
  C.rotate(ang); C.fillStyle = shade(col, -0.32); C.fillRect(-r, -r * 0.06, 2 * r, r * 0.12);
  for (const s of [-1, 1]) { C.beginPath(); C.moveTo(-r, s * r * 0.12); C.lineTo(r, s * r * 0.12); C.setLineDash([r * 0.05, r * 0.08]); C.strokeStyle = old ? '#d6c6a4' : CR; C.lineWidth = Math.max(1.5, r * 0.04); C.lineCap = 'butt'; C.stroke(); } C.setLineDash([]); C.restore(); }, { x, y, a }); }
function arrow(x0, y0, x1, y1, col, lw = 10, a = 1) { if (a <= 0) return; const an = Math.atan2(y1 - y0, x1 - x0); C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0, y0); C.lineTo(x1 - Math.cos(an) * lw * 1.6, y1 - Math.sin(an) * lw * 1.6); C.stroke();
  withT(() => { poly([[0, 0], [-lw * 2.8, -lw * 1.6], [-lw * 2.8, lw * 1.6]]); fillPath(col); }, { x: x1, y: y1, r: an }); C.restore(); }
/* a curve f(u) -> [x, y] drawn up to u = k, with an arrow head */
function pathArrow(f, k, col, { lw = 12, dash = null, a = 1, head = true, n = 40 } = {}) { if (k <= 0.01 || a <= 0) return; C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.lineJoin = 'round'; if (dash) C.setLineDash(dash);
  C.beginPath(); let p, q; for (let j = 0; j <= n; j++) { q = p; p = f(k * j / n); j ? C.lineTo(p[0], p[1]) : C.moveTo(p[0], p[1]); } C.stroke(); C.setLineDash([]);
  if (head && q) { const an = Math.atan2(p[1] - q[1], p[0] - q[0]); withT(() => { poly([[lw * 1.4, 0], [-lw * 2.2, -lw * 1.7], [-lw * 2.2, lw * 1.7]]); fillPath(col); }, { x: p[0], y: p[1], r: an }); } C.restore(); }
function cross(x, y, s, k, col = RED) { if (k <= 0) return; withT(() => { C.strokeStyle = col; C.lineWidth = s * 0.26; C.lineCap = 'round'; C.beginPath(); C.moveTo(-s, -s); C.lineTo(s, s); C.moveTo(s, -s); C.lineTo(-s, s); C.stroke(); }, { x, y, s: k }); }
function skyShade() { C.fillStyle = grad(0, 0, 0, 520, [[0, 'rgba(5,24,17,0.5)'], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 520); }
/* pitch seen from above, bowler's end at the top */
function pitchTop(y0, h, w = 250) { rr(60, y0 - 26, 960, h + 52, 34); fillPath(GRASS, 'rgba(244,236,216,0.25)', 5); C.save(); rr(60, y0 - 26, 960, h + 52, 34); C.clip(); C.fillStyle = GRASS2; for (let i = 0; i < 6; i++) if (i % 2) C.fillRect(60, y0 - 26 + i * (h + 52) / 6, 960, (h + 52) / 6); C.restore();
  rr(540 - w / 2, y0, w, h, 8); fillPath(PITCH); C.fillStyle = CR; C.fillRect(540 - w / 2 - 18, y0 + 84, w + 36, 5); C.fillRect(540 - w / 2 - 18, y0 + h - 90, w + 36, 5);
  for (const yy of [y0 + 42, y0 + h - 46]) for (let k = -1; k <= 1; k++) { circle(540 + k * 16, yy, 7); fillPath('#fff', '#8a6a3a', 2); } }
/* air streaming past the ball (flow down the screen). side +1 = the seam side, where the layer lets go early; -1 = the other side, where it clings on */
function streamline(cx, cy, r, side, i, t, a = 1) { const Ri = r + 18 + i * 27, sep = (side > 0 ? 98 : 146) * Math.PI / 180, pts = [[cx + side * (30 + i * 44), cy - 296], [cx + side * (40 + i * 46), cy - 236]];
  for (let th = 38 * Math.PI / 180; th < sep; th += 0.2) pts.push([cx + side * Ri * Math.sin(th), cy - Ri * Math.cos(th)]); pts.push([cx + side * Ri * Math.sin(sep), cy - Ri * Math.cos(sep)]);
  const [lx, ly] = pts[pts.length - 1], ex = side > 0 ? cx + 190 + i * 40 : cx - 6 - i * 48;
  pts.push([lerp(lx, ex, 0.45) + (side > 0 ? 6 : 26), ly + 110], [ex, ly + 230], [ex + 8, cy + 395]);
  C.save(); C.globalAlpha *= a; smoothPoly(pts, false); C.strokeStyle = 'rgba(191,230,255,0.22)'; C.lineWidth = 6; C.lineCap = 'round'; C.stroke(); smoothPoly(pts, false); C.setLineDash([26, 30]); C.lineDashOffset = -t * 260 - i * 17; C.strokeStyle = AIR; C.lineWidth = 6; C.stroke(); C.setLineDash([]); C.restore(); }
function eddy(x, y, r, ph, a) { if (a <= 0) return; C.save(); C.globalAlpha *= a; C.beginPath(); for (let j = 0; j <= 30; j++) { const th = ph + j * 0.3, q = r * j / 30; j ? C.lineTo(x + Math.cos(th) * q, y + Math.sin(th) * q) : C.moveTo(x, y); } C.strokeStyle = 'rgba(255,183,3,0.75)'; C.lineWidth = 4; C.lineCap = 'round'; C.stroke(); C.restore(); }
function standBowler(spec, t, x, gy, sc, { yaw = 0.3, expr = 'happy', seed = 4 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.armL.ab = 0.4; p.armL.sw = 1.05; p.armL.el = 1.45; p.face = Object.assign(p.face || {}, { expr }); drawChar(spec, p, x, gy, sc, { t }); return jointPos(spec, p, x, gy, sc, 'wriL'); }
function groundShadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }

const DRAW_FN = {
  /* hook: the worn ball; everyone expects it to go one way, it goes the other */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tE = VR(0, 0.12), tU = VR(0, 0.42), tN = VR(0, 0.76), bx = 540, by = 836; stripes(t * 30); tint('rgba(4,20,14,0.5)'); FX.speedLines(t, { cx: bx, cy: by, n: 44, a: 0.1, inner: 400 });
    const kb = pop(t, 0.03, 0.35); if (kb > 0) withT(() => { rr(-330, -70, 660, 140, 22); fillPath(RED); text('PURANI GEND…', 0, 6, { font: AF(92), fill: '#fff' }); }, { x: 540, y: 272, s: kb });
    const k2 = pop(t, 0.4, 0.4); if (k2 > 0) withT(() => text('ULTI SWING?!', 0, 0, { font: AF(132), fill: AMB }), { x: 540, y: 446, s: k2 * (1 + 0.02 * Math.sin(t * 9)) });
    const exp = u => [bx + 46 + 250 * u * u, by + 166 + 250 * u], real = u => [bx - 46 - 250 * u * u, by + 166 + 250 * u];
    pathArrow(exp, ease('out', clamp((t - tE) / 0.7)), TAN, { lw: 10, dash: [4, 22], a: t > tU + 0.2 ? 0.4 : 0.95 });
    chip('SOCHA: IDHAR…', 884, 1096, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(900, 28), h: 54, a: fade(t, tE + 0.35) * (t > tU + 0.2 ? 0.6 : 1) }); cross(838, by + 404, 30, pop(t, tU, 0.3));
    pathArrow(real, ease('out', clamp((t - tU) / 0.6)), AMB, { lw: 16 }); const kg = pop(t, tU + 0.35, 0.4); if (kg > 0) withT(() => chip('…GAYI UDHAR!', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 72 }), { x: 204, y: 1096, s: kg });
    shake(t, tN, 0.3, 12, () => { FX.glow(bx, by, 380, '255,190,120', 0.2); oldBall(bx + (t > tU ? -14 * Math.sin(clamp((t - tU) / 0.5) * Math.PI) : 0), by, 142 * pop(t, 0.1, 0.5), { rot: t * 1.3 }); });
    stamp('REVERSE SWING', 540, 606, t, tN, { col: '#fff', size: 84, r: -0.04, bg: RED }); flash(t, tN, 0.22); caption(0, t - 0.5, d - 0.5); },
  /* pitch map: a new ball goes the way the seam points */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tB = VR(1, 0.06), tS = VR(1, 0.6), P = 1.35, y0 = 350, h = 880; stripes(t * 30); tint('rgba(4,20,14,0.4)'); pitchTop(y0, h);
    chip('NAYI GEND · CONVENTIONAL SWING', 540, 252, { bg: RED, font: AF(46), h: 80, a: fade(t, 0.1) });
    const path = u => [556 + 150 * Math.pow(u, 2.2), 446 + 690 * u], k = clamp((t - tB) / P);
    dot(540, y0 + 44, '#8a5a3a', { r: 18 }); text('BOWLER', 392, y0 + 44, { font: IF(800, 24), fill: CR, align: 'right' });
    withT(() => bat(0, 0, 0, 0.62), { x: 548, y: 1118, r: Math.PI / 2 + (k > 0.9 ? -0.5 * clamp((k - 0.9) / 0.1) : 0) }); text('BALLEBAAZ', 392, 1184, { font: IF(800, 24), fill: CR, align: 'right' });
    pathArrow(path, k, AMB, { lw: 9, dash: [16, 14], head: k >= 1 }); if (k < 1) { const [x, y] = path(k); topBall(x, y, 24, SEAM_A); }
    card(pop(t, 0.2), 232, 640, 320, 340, () => { text('NAYI GEND', 0, -128, { font: AF(46), fill: CR }); topBall(0, -16, 84, SEAM_A); arrow(Math.cos(SEAM_A) * 60, -16 + Math.sin(SEAM_A) * 60, Math.cos(SEAM_A) * 150, -16 + Math.sin(SEAM_A) * 150, AMB, 9, fade(t, 0.5));
      text('SEAM KA RUKH', 0, 136, { font: IF(900, 27), fill: t > tS ? AMB : CR, ls: 1 }); }, { stroke: t > tS ? AMB : '#2a3a33' });
    card(pop(t, tB + P * 0.5), 850, 880, 300, 230, () => { text('SWING BHI', 0, -62, { font: IF(800, 34), fill: CR }); text('USI TARAF', 0, 0, { font: AF(64), fill: AMB }); arrow(-70, 70, 80, 70, AMB, 10); }, { stroke: AMB });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* from behind the bowler: old, rough, fast... and the same seam sends the ball the other way, into the stumps */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, 0.1), tK = VR(2, 0.24), tZ = VR(2, 0.4), tF = VR(2, 0.57), tH = VR(2, 0.86), far = 1.5;
    shake(t, tH, 0.35, 16, () => { const gy = wideGround(t, { rows: 4, y0: 540, seed: 9, sky: ['#a8cfe2', '#f0e3c2'] }); skyShade();
      const tap = Math.max(0, Math.sin(t * 5)) * 0.1, p = battingPose(t, tap, t > tH ? 1 : 0, 0.5); drawChar(STRIKER, p, 566, gy + 20, 0.3, { t }); stumps(t, tH, 525, gy + 18, 0.26);
      const pers = u => 1 / (1 + far * u), yy = u => gy - 16 + 448 * (pers(u) - 0.4) / 0.6, w = u => 30 + 330 * u - 360 * u * u * u, we = u => 30 + 330 * u + 60 * u * u * u;
      const real = u => [540 + w(u) * pers(u), yy(u)], ghost = u => [540 + we(u) * pers(u), yy(u)], k = clamp((t - tF) / (tH - tF));
      if (t > tF) { pathArrow(ghost, clamp((t - tF) / 0.5), 'rgba(244,236,216,0.75)', { lw: 6, dash: [10, 12], head: true }); chip('SEAM IDHAR…', 836, gy + 96, { bg: 'rgba(5,24,17,0.88)', fg: CR, font: IF(900, 26), h: 48, a: fade(t, tF + 0.2) }); }
      if (t > tF) { C.save(); C.strokeStyle = AMB; C.lineWidth = 8; C.lineCap = 'round'; C.beginPath(); for (let j = 0; j <= 30; j++) { const [x, y] = real(k * j / 30); j ? C.lineTo(x, y) : C.moveTo(x, y); } C.stroke(); C.restore(); }
      const [bx, by] = real(k), br = 52 * pers(k); if (t < tH) topBall(bx, by - (t < tF ? 4 * Math.sin(t * 5) : 0), br, -Math.PI / 2 + 0.44, { old: true });
      if (t < tF) { arrow(bx + 26, by - 52, bx + 86, by - 176, AMB, 9, fade(t, 0.3)); chip('SEAM KA RUKH WAHI', bx + 176, by - 206, { bg: 'rgba(5,24,17,0.9)', fg: AMB, font: IF(900, 27), h: 50, a: fade(t, 0.3) }); }
      const ks = pop(t, tF + (tH - tF) * 0.45, 0.35); if (ks > 0) withT(() => chip('SWING ULTI TARAF', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 74 }), { x: 250, y: gy + 250, s: ks }); });
    const cw = [[196, 'PURANI', tA], [540, 'KHURDARI', tK], [884, 'TEZ RAFTAAR', tZ]]; cw.forEach(([x, s, t0], i) => { const kk = pop(t, t0, 0.35); if (kk > 0) withT(() => chip(s, 0, 0, { bg: i === 2 ? RED : CR, fg: i === 2 ? '#fff' : G, font: AF(46), h: 80, padX: 30 }), { x, y: 262, s: kk }); });
    text('+', 368, 262, { font: AF(56), fill: AMB, a: fade(t, tK) }); text('+', 712, 262, { font: AF(56), fill: AMB, a: fade(t, tZ) });
    if (t > tZ && t < tF + 0.3) FX.speedLines(t, { cx: 570, cy: 1150, n: 18, a: 0.1, inner: 150 });
    flash(t, tH, 0.22); stamp('ULTA!', 540, 480, t, tH + 0.05, { col: '#fff', size: 150, r: -0.07, bg: RED }); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up of the air: the seam weakens the layer on its side, it lets go first, the ball is pushed the other way */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tS = VR(3, 0.2), tK = VR(3, 0.4), tC = VR(3, 0.6), tP = VR(3, 0.8), cy = 650, r = 150; C.fillStyle = DEEP; C.fillRect(0, 0, 1080, 1920); FX.glow(540, cy, 560, '88,183,232', 0.12);
    chip('KYUN? HAWA KI PARAT DEKHIYE', 540, 252, { bg: RED, font: AF(46), h: 80, a: fade(t, 0.08) });
    const push = ease('out', clamp((t - tP) / 0.6)), cx = 540 - 30 * push, sd = [Math.sin(0.44), -Math.cos(0.44)];
    for (let i = 0; i < 3; i++) { streamline(cx, cy, r, 1, i, t, fade(t, 0.1 + i * 0.08)); streamline(cx, cy, r, -1, i, t, fade(t, 0.1 + i * 0.08)); }
    for (let i = 0; i < 5; i++) eddy(cx + 86 + hash(i) * 70, cy + 150 + i * 46 + ((t * 60) % 46), 26 + 10 * hash(i * 3), t * 5 + i, fade(t, tC) * (0.5 + 0.5 * Math.sin(t * 3 + i)));
    /* the layer hugging the ball: thin and long on the far side, thick and weak on the seam side */
    C.lineCap = 'round'; C.beginPath(); C.arc(cx, cy, r + 9, -Math.PI / 2 - 146 * Math.PI / 180, -Math.PI / 2 - 0.3); C.strokeStyle = AIR2; C.lineWidth = 10; C.stroke();
    const wk = ease('inOut', clamp((t - tK) / 0.8)); for (let j = 0; j < 14; j++) { const a0 = -Math.PI / 2 + 0.3 + j * (98 * Math.PI / 180 - 0.3) / 14, a1 = a0 + (98 * Math.PI / 180 - 0.3) / 14 + 0.02; C.beginPath(); C.arc(cx, cy, r + 9 + wk * j * 0.9, a0, a1); C.strokeStyle = mix(AIR2, AMB, wk * j / 13); C.lineWidth = 10 + wk * j * 1.5; C.globalAlpha = 1 - 0.45 * wk * j / 13; C.stroke(); } C.globalAlpha = 1;
    topBall(cx, cy, r, -Math.PI / 2 + 0.44, { old: true });
    const ksm = fade(t, tS, 0.3); if (ksm > 0) { const pl = 1 + 0.06 * Math.sin(t * 8); arrow(cx + sd[0] * (r + 22), cy + sd[1] * (r + 22), cx + sd[0] * (r + 118) * pl, cy + sd[1] * (r + 118) * pl, AMB, 10, ksm); text('SEAM KA RUKH', cx + 196, cy - 296, { font: IF(900, 26), fill: AMB, a: ksm, align: 'left' }); }
    text('HAWA', 150, 372, { font: IF(800, 26), fill: AIR, ls: 4, a: fade(t, 0.3) }); arrow(150, 396, 150, 470, AIR, 7, fade(t, 0.3));
    card(pop(t, tK), 926, 560, 268, 150, () => { text('SEAM KI TARAF', 0, -38, { font: IF(800, 25), fill: CR }); text('PARAT KAMZOR', 0, 22, { font: AF(42), fill: AMB }); }, { stroke: AMB, lw: 5 });
    const sx = cx + (r + 22) * Math.sin(98 * Math.PI / 180), sy = cy - (r + 22) * Math.cos(98 * Math.PI / 180), kc = pop(t, tC, 0.35); if (kc > 0) { circle(sx, sy, 13 + 4 * Math.sin(t * 9)); fillPath(RED, '#fff', 4); C.beginPath(); C.moveTo(sx + 14, sy + 6); C.lineTo(820, 742); C.strokeStyle = 'rgba(255,255,255,0.7)'; C.lineWidth = 3; C.stroke(); withT(() => chip('PEHLE CHHOOTI', 0, 0, { bg: RED, font: AF(38), h: 64, padX: 22 }), { x: 926, y: 760, s: kc }); }
    const lx = cx - (r + 12) * Math.sin(146 * Math.PI / 180), ly = cy - (r + 12) * Math.cos(146 * Math.PI / 180), kl = pop(t, tC + 0.45, 0.35); if (kl > 0) { circle(lx, ly, 12); fillPath(AIR2, '#fff', 4); C.beginPath(); C.moveTo(lx - 12, ly + 8); C.lineTo(262, 900); C.strokeStyle = 'rgba(255,255,255,0.7)'; C.lineWidth = 3; C.stroke(); card(kl, 156, 940, 268, 150, () => { text('DOOSRI TARAF', 0, -38, { font: IF(800, 25), fill: CR }); text('DER TAK CHIPKI', 0, 22, { font: AF(40), fill: AIR }); }, { stroke: AIR2, lw: 5 }); }
    const kp = pop(t, tP, 0.4); if (kp > 0) { arrow(cx - r - 26, cy - 10, cx - r - 26 - 200 * clamp(kp), cy - 10, AMB, 22); withT(() => text('DHAKKA!', 0, 0, { font: AF(64), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 10] }), { x: 196, y: cy - 86, s: kp }); flash(t, tP, 0.18, '255,220,150', 0.4); }
    header(); caption(3, t - 0.1, d - 0.1); },
  /* the dial: how fast for a new ball; a rough ball needs less */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = VR(4, 0.28), tB = VR(4, 0.5), tR = VR(4, 0.82), cx = 540, cy = 800, R = 262; stripes(t * 30); tint('rgba(4,20,14,0.45)');
    plate('RABINDRA MEHTA', 'NASA SCIENTIST · ESPNcricinfo, 2018', CR, 326, pop(t, 0.1, 0.45));
    const ang = v => Math.PI + (v - 100) / 60 * Math.PI, kd = fade(t, 0.3, 0.3); C.save(); C.globalAlpha = kd; C.lineCap = 'butt';
    C.beginPath(); C.arc(cx, cy, R, Math.PI, TAU); C.strokeStyle = '#0b1410'; C.lineWidth = 56; C.stroke(); C.beginPath(); C.arc(cx, cy, R, Math.PI, TAU); C.strokeStyle = '#2a3a33'; C.lineWidth = 46; C.stroke();
    const zr = ease('out', clamp((t - tR) / 0.7)); if (zr > 0) for (let j = 0; j < 12; j++) { const v1 = 137 - j * 1.6 * zr, v0 = v1 - 1.7 * zr; C.beginPath(); C.arc(cx, cy, R, ang(v0), ang(v1)); C.strokeStyle = TAN; C.globalAlpha = kd * 0.9 * (1 - j / 12); C.lineWidth = 46; C.stroke(); } C.globalAlpha = kd;
    const zk = clamp((t - tB) / 0.4); if (zk > 0) { C.beginPath(); C.arc(cx, cy, R, ang(137), ang(137 + 23 * zk)); C.strokeStyle = AMB; C.lineWidth = 46; C.stroke(); }
    for (let v = 100; v <= 160; v += 10) { const a = ang(v); C.beginPath(); C.moveTo(cx + Math.cos(a) * (R - 23), cy + Math.sin(a) * (R - 23)); C.lineTo(cx + Math.cos(a) * (R + 23), cy + Math.sin(a) * (R + 23)); C.strokeStyle = CR; C.lineWidth = 4; C.stroke(); text(String(v), cx + Math.cos(a) * (R + 56), cy + Math.sin(a) * (R + 56) + 2, { font: IF(700, 26), fill: CR }); }
    const nv = t < tA ? 100 : 100 + 37 * ease('back', (t - tA) / (tB - tA)), na = ang(nv) + (t > tB ? Math.sin(t * 22) * 0.006 : 0); C.beginPath(); C.moveTo(cx, cy); C.lineTo(cx + Math.cos(na) * (R - 44), cy + Math.sin(na) * (R - 44)); C.strokeStyle = RED; C.lineWidth = 12; C.lineCap = 'round'; C.stroke(); circle(cx, cy, 22); fillPath(CR, RED, 6);
    text('km/h', cx - 128, cy - 44, { font: IF(800, 26), fill: TAN, ls: 2 }); C.restore();
    withT(() => { ball(-74, 0, 30, { rot: 0.4 }); text('NAYI GEND', -30, 2, { font: AF(40), fill: CR, align: 'left' }); }, { x: 150, y: 500, a: fade(t, VR(4, 0.24)) });
    const kz = pop(t, tB + 0.1, 0.35); if (kz > 0) withT(() => chip('REVERSE SWING', 0, 0, { bg: AMB, fg: G, font: AF(40), h: 66, padX: 24 }), { x: 880, y: 470, s: kz });
    const kn = pop(t, tB, 0.45); if (kn > 0) withT(() => { text('137+', 0, 0, { font: AF(150), fill: AMB, shadow: ['rgba(0,0,0,0.4)', 12] }); }, { x: 540, y: 934, s: kn });
    text('km/h · QAREEB · (85 mph)', 540, 1020, { font: IF(800, 30), fill: CR, ls: 2, a: fade(t, tB + 0.2) });
    const kr = pop(t, tR, 0.4); if (kr > 0) withT(() => { rr(-400, -34, 800, 68, 34); fillPath(CR); oldBall(-356, 0, 26, { rot: 0.5 }); text('KHURDARI GEND: KAM RAFTAAR PAR BHI', 24, 2, { font: IF(900, 29), fill: G }); }, { x: 540, y: 1078, s: kr });
    if (t > tR) { const a0 = ang(134), a1 = ang(134 - 14 * zr); arrow(cx + Math.cos(a0) * (R - 62), cy + Math.sin(a0) * (R - 62), cx + Math.cos(a1) * (R - 62), cy + Math.sin(a1) * (R - 62), TAN, 8, zr); }
    flash(t, tB, 0.2); header(); caption(4, t - 0.1, d - 0.1); },
  /* Sarfraz Nawaz, then the Melbourne front page */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tP = VR(5, 0.06), tM = VR(5, 0.45), tW = VR(5, 0.68), tE = VR(5, 0.93);
    if (t < tM) { const gy = 1120; sideGround(t, { gy, seed: 21, y0: 600, sky: ['#9ec9de', '#efe1bd'], fill: 0.95 }); skyShade(); groundShadow(540, gy + 4, 170);
      const [hx, hy] = standBowler(SARF, t, 540, gy, 1.2, { yaw: 0.25, expr: 'happy', seed: 6 }); oldBall(hx - 4, hy - 34, 30, { rot: t * 2 });
      plate('SARFRAZ NAWAZ', 'PAKISTAN · FAST BOWLER', CR, 330, pop(t, 0.08, 0.45));
      const kp = pop(t, tP, 0.4); if (kp > 0) withT(() => chip('REVERSE SWING KE PIONEER', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 72, padX: 26 }), { x: 540, y: 466, s: kp }); chip('…MAANE JAATE HAIN', 540, 538, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 24), h: 44, a: fade(t, tP + 0.4) }); }
    else { stripes(t * 22); tint('rgba(4,20,14,0.5)'); paper(t, tM, { y: 556, mast: 'KAHANI TIMES', date: 'MELBOURNE · MARCH 1979', head: ['7 WICKET,', '1 RUN!'], sub: '33 GEND · SARFRAZ NAWAZ 9/86', hsize: 100, rot: -0.03 });
      for (let i = 0; i < 7; i++) { const kk = pop(t, tW + i * 0.13, 0.3); if (kk > 0) withT(() => { circle(0, 0, 34); fillPath(RED, CR, 4); text('W', 0, 3, { font: AF(40), fill: '#fff' }); }, { x: 112 + i * 84, y: 902, s: kk }); }
      const k1 = pop(t, tW + 1.0, 0.35); if (k1 > 0) withT(() => chip('SIRF 1 RUN', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 70, padX: 26 }), { x: 866, y: 902, s: k1 });
      card(pop(t, tE - 0.5), 540, 1040, 940, 150, () => { text('AUSTRALIA 305/3  →  310 ALL OUT', 0, -26, { font: AF(50), fill: CR }); text('TARGET 382 · PAKISTAN 71 RUN SE JEETA', 0, 36, { font: IF(800, 28), fill: AMB, ls: 1 }); }, { bg: '#0b1410', stroke: '#2a3a33', lw: 6 }); flash(t, tM, 0.2); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* the art is handed on; England, 1992 */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tI = VR(6, 0.06), tW = VR(6, 0.28), tY = VR(6, 0.53), tN = VR(6, 0.8), gy = 1110; stripes(t * 22, true); tint('rgba(4,20,14,0.5)'); FX.glow(540, 900, 520, '255,210,140', 0.12);
    if (t < tY) { chip('HUNAR KA SAFAR', 540, 252, { bg: RED, font: AF(48), h: 82, a: fade(t, 0.08) }); text('(Sarfraz ke mutabiq)', 540, 318, { font: IF(700, 24), fill: TAN, a: fade(t, 0.3) });
      const N = [[290, 410, 'SARFRAZ NAWAZ', 0.12], [650, 520, 'IMRAN KHAN', tI + 0.45], [300, 640, 'WASIM AKRAM', tW + 0.5], [770, 640, 'WAQAR YOUNIS', tW + 0.75]];
      arrow(430, 448, 560, 492, TAN, 7, fade(t, tI)); arrow(600, 566, 420, 612, TAN, 7, fade(t, tW)); arrow(700, 566, 760, 596, TAN, 7, fade(t, tW + 0.25));
      N.forEach(([x, y, s, t0], i) => { const kk = pop(t, t0, 0.35), on = i === 0 ? t < tI + 0.45 : i === 1 ? t >= tI + 0.45 && t < tW + 0.5 : t >= tW + 0.5; if (kk > 0) withT(() => chip(s, 0, 0, { bg: on ? AMB : CR, fg: G, font: AF(44), h: 78, padX: 28 }), { x, y, s: kk }); });
      const xa = fade(t, 0.1) * (1 - fade(t, tW + 0.1, 0.3)), xb = fade(t, tW + 0.2, 0.3);
      if (xa > 0) { C.save(); C.globalAlpha = xa; groundShadow(250, gy + 4, 110); groundShadow(830, gy + 4, 110); const u = clamp((t - tI) / 0.55), ps = MOVES.idle(t, { seed: 6 }); ps.yaw = 0.7; ps.armR.sw = 0.3 + 1.0 * Math.sin(Math.PI * clamp((t - tI + 0.2) / 0.55)); ps.armR.el = 0.4; ps.face = Object.assign(ps.face || {}, { expr: 'happy' }); drawChar(SARF, ps, 250, gy, 0.86, { t }); const hs = jointPos(SARF, ps, 250, gy, 0.86, 'wriR');
        const pi = MOVES.idle(t, { seed: 9 }); pi.yaw = -0.7; pi.armL.sw = 0.9 * clamp((t - tI) / 0.4); pi.armL.el = 0.6; pi.face = Object.assign(pi.face || {}, { expr: 'happy' }); drawChar(IMRAN, pi, 830, gy, 0.86, { t }); const hi = jointPos(IMRAN, pi, 830, gy, 0.86, 'wriL');
        if (t < tI) oldBall(hs[0] + 4, hs[1] + 6, 22, { rot: 0 }); else if (u < 1) ballFly(t, tI, 0.55, [hs[0] + 4, hs[1] - 8], [hi[0] - 4, hi[1] - 12], { arc: 170, r: 22, n: 4, col: OLD }); else oldBall(hi[0] - 4, hi[1] - 12, 22, { rot: t }); C.restore(); }
      if (xb > 0) { C.save(); C.globalAlpha = xb; groundShadow(300, gy + 4, 110); groundShadow(770, gy + 4, 110); const h1 = standBowler(WASIM, t, 300, gy, 0.86, { yaw: 0.35, seed: 3 }), h2 = standBowler(WAQAR, t, 770, gy, 0.86, { yaw: -0.35, seed: 8 }); oldBall(h1[0] - 2, h1[1] - 26, 22, { rot: t * 2 }); oldBall(h2[0] - 2, h2[1] - 26, 22, { rot: -t * 2, seed: 9 }); C.restore(); } }
    else { board('ENGLAND 1992 · 5 TEST SERIES', [['WASIM AKRAM', '21', { col: CR, t0: tY + 0.3 }], ['WAQAR YOUNIS', '22', { col: CR, t0: tY + 0.55 }], ['DONO MILKAR', '43 WICKET', { col: AMB, t0: tN, lcol: AMB }]], t, tY, { y: 248, rowH: 88, w: 900, vsize: 62 });
      chip('PAKISTAN NE SERIES 2–1 SE JEETI', 540, 672, { bg: AMB, fg: G, font: IF(900, 28), h: 50, a: fade(t, tN + 0.5) });
      groundShadow(300, gy + 4, 110); groundShadow(770, gy + 4, 110); const cel = t > tN; const p1 = cel ? MOVES.thumbsUp(t - tN, { yaw: 0.3 }) : MOVES.idle(t, { seed: 3 }), p2 = cel ? MOVES.clap(t - tN, { yaw: -0.3 }) : MOVES.idle(t, { seed: 8 }); p1.yaw = 0.35; p2.yaw = -0.35;
      p1.face = Object.assign(p1.face || {}, { expr: 'happy' }); p2.face = Object.assign(p2.face || {}, { expr: 'happy' }); drawChar(WASIM, p1, 300, gy, 0.82, { t }); drawChar(WAQAR, p2, 770, gy, 0.82, { t });
      chip('WASIM AKRAM', 300, 724, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 22), h: 40 }); chip('WAQAR YOUNIS', 770, 724, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 22), h: 40 }); flash(t, tY, 0.2); flash(t, tN, 0.15, '255,220,150', 0.35); }
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, then the end card */
  s7: t => lastShot(t, (t, S) => { const va = S.vo_at; stripes(t * 30); tint('rgba(4,20,14,0.45)'); FX.glow(540, 760, 460, '255,210,140', 0.16);
    title2('REVERSE SWING KA', 'SABSE BADA USTAAD?', 316, t, 0.05, { sa: 80, sb: 106, gap: 104 });
    oldBall(540, 760, 124, { rot: t * 1.6 }); for (let i = 0; i < 3; i++) { const a = t * 1.4 + i * TAU / 3; text('?', 540 + Math.cos(a) * 196, 760 + Math.sin(a) * 150, { font: AF(84), fill: AMB, a: 0.9 }); }
    [[236, 1000, 'SARFRAZ?'], [540, 1000, 'IMRAN?'], [844, 1000, 'WASIM?'], [372, 1094, 'WAQAR?'], [716, 1094, 'YA KOI AUR?']].forEach(([x, y, s], i) => { const kk = pop(t, va + 0.25 + i * 0.25, 0.35); if (kk > 0) withT(() => chip(s, 0, 0, { bg: i === 4 ? AMB : CR, fg: G, font: AF(44), h: 76, padX: 28 }), { x, y, s: kk }); }); },
    { q: 'SABSE BADA USTAAD KAUN?', next: "LORD'S MEIN NETHERLANDS" }),
};
window.drawCover = () => { coverBase('REVERSE SWING', 'PURANI GEND, ULTI SWING!', 'CRICKET SCIENCE', { s1: 124, s2: 84, band: RED, c1: '#fff', c2: AMB });
  const bx = 540, by = 980; FX.glow(bx, by, 620, '255,190,120', 0.26); FX.speedLines(0, { cx: bx, cy: by, n: 40, a: 0.1, inner: 330 });
  const exp = u => [bx + 80 + 300 * u * u, by + 290 + 300 * u], real = u => [bx - 80 - 300 * u * u, by + 290 + 300 * u];
  pathArrow(exp, 1, TAN, { lw: 12, dash: [4, 26], a: 0.9 }); pathArrow(real, 1, AMB, { lw: 22 });
  oldBall(bx, by, 250, { rot: 0.35 });
  withT(() => chip('SOCHA: IDHAR…', 0, 0, { bg: 'rgba(5,24,17,0.95)', fg: TAN, font: IF(900, 34), h: 66 }), { x: 850, y: 1372, r: -0.03 }); cross(912, 1574, 40, 1);
  withT(() => chip('…GAYI UDHAR!', 0, 0, { bg: AMB, fg: G, font: AF(52), h: 88, padX: 30 }), { x: 212, y: 1372, r: -0.03 });
  chip('SEAM KI ULTI TARAF SWING · KYUN?', 540, 664, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 32), h: 62 });
  rr(280, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.86)'); coverFoot(); };
ckBoot();
