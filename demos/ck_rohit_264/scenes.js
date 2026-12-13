/* CRICKET KAHANI — Record Book: Rohit Sharma's 264 (India v Sri Lanka, 4th ODI, Eden Gardens, Kolkata, 13 November 2014). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; PF(i, k) = where the k-th long pause of line i ends (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const PF = (i, k, def) => (typeof PZ !== 'undefined' && PZ[i] && PZ[i][k] != null) ? PZ[i][k] : def;
const INB = '#1f6fc4', SLB = '#182f7c', SLY = '#f0c02e', DARK = '#0a1512', LINE = '#2b3d36', WB = '#f4f1e8', WS = '#9aa3a8';
/* stylised figure in a plain blue kit (a drawing choice): no badges, no logos */
const ROH = kitOf(INB, null, { name: 'Rohit', height: 436, skin: '#b98660', hair: { style: 'short', color: '#15100b' } });

/* ---------- this episode's own drawing ---------- */
function blob(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function wball(x, y, r, rot = 0, a = 1) { ball(x, y, r, { rot, a, col: WB, seam: WS }); }
/* batting helmet in one plain colour: dir 1 / -1 = side on, 0 = front on */
function lid(hx, hy, r, dir = 0, col = INB) { const dk = shade(col, -0.42); C.save(); C.translate(hx, hy); C.lineCap = 'round';
  if (dir) { C.scale(dir, 1); C.beginPath(); C.arc(-r * 0.05, -r * 0.14, r * 1.13, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
    rr(-r * 1.18, -r * 0.24, r * 0.56, r * 0.62, r * 0.2); fillPath(col, dk, 4);
    C.beginPath(); C.moveTo(r * 0.34, -r * 0.28); C.lineTo(r * 1.52, -r * 0.2); C.lineTo(r * 1.48, -r * 0.06); C.lineTo(r * 0.34, -r * 0.12); C.closePath(); fillPath(dk);
    C.strokeStyle = '#e4e8ec'; C.lineWidth = Math.max(3, r * 0.07); for (const k of [0.14, 0.43, 0.72]) { C.beginPath(); C.moveTo(r * 0.34, r * k); C.lineTo(r * 1.26, r * (k + 0.03)); C.stroke(); }
    C.beginPath(); C.moveTo(r * 1.26, -r * 0.06); C.lineTo(r * 1.26, r * 0.78); C.stroke(); }
  else { C.beginPath(); C.arc(0, -r * 0.2, r * 1.17, Math.PI, TAU); C.closePath(); fillPath(col, dk, 5);
    for (const s of [-1, 1]) { rr(s > 0 ? r * 0.88 : -r * 1.22, -r * 0.3, r * 0.34, r * 0.84, r * 0.14); fillPath(col, dk, 4); }
    C.beginPath(); C.moveTo(-r * 1.2, -r * 0.3); C.quadraticCurveTo(0, -r * 0.62, r * 1.2, -r * 0.3); C.lineTo(r * 1.12, -r * 0.15); C.quadraticCurveTo(0, -r * 0.46, -r * 1.12, -r * 0.15); C.closePath(); fillPath(dk);
    C.strokeStyle = '#e4e8ec'; C.lineWidth = Math.max(3, r * 0.055); for (const k of [0.36, 0.62, 0.88]) { C.beginPath(); C.moveTo(-r * 0.92, r * (k - 0.08)); C.quadraticCurveTo(0, r * (k + 0.1), r * 0.92, r * (k - 0.08)); C.stroke(); } }
  C.fillStyle = 'rgba(255,255,255,0.26)'; C.beginPath(); C.ellipse(-r * 0.36, -r * 0.78, r * 0.34, r * 0.11, -0.32, 0, TAU); C.fill(); C.restore(); }
function lidOn(p, x, gy, sc, dir) { const [hx, hy] = jointPos(ROH, p, x, gy, sc, 'head'); lid(hx, hy, solve(ROH, p).hr * sc, dir); }
/* side-on batter: sw = swing through, lift = backlift, raise = bat lifted to the crowd */
function batter(t, x, gy, sc, { sw = 0, lift = 0.3, yaw = -1.25, raise = 0, expr = null } = {}) { const p = battingPose(t, sw, 0, yaw), dir = yaw > 0 ? 1 : -1; if (expr) p.face.expr = expr;
  if (raise) { p.armR.sw = lerp(p.armR.sw, 2.75, raise); p.armR.el = lerp(p.armR.el, 0.15, raise); p.lean = lerp(p.lean, 0, raise); p.legL.kn = p.legR.kn = lerp(0.35, 0.06, raise); p.armL.sw = lerp(p.armL.sw, 0.1, raise); p.armL.el = lerp(p.armL.el, 0.2, raise); }
  drawChar(ROH, p, x, gy, sc, { t }); const [bx, by] = jointPos(ROH, p, x, gy, sc, 'wriR'); bat(bx, by, lerp(dir * (-0.35 + 1.35 * lift - 2.3 * sw), dir * 2.75, raise), sc * 1.05); lidOn(p, x, gy, sc, dir); }
/* front-on figure with the bat grounded (close-ups and the cover) */
function hero(t, x, headY, sc, { expr = 'determined', yaw = 0.16 } = {}) { const gy = groundForHead(ROH, headY, sc), p = MOVES.idle(t, { seed: 6 }); p.yaw = yaw; p.face.expr = expr; p.armR.sw = 0.3; p.armR.el = 0.55; p.handR = 'fist'; p.armL.ab = 0.2;
  drawChar(ROH, p, x, gy, sc, { t }); const [wx, wy] = jointPos(ROH, p, x, gy, sc, 'wriR'); bat(wx, wy, -0.26, sc); lidOn(p, x, gy, sc, 0); }
function jolt(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 91 | 0) - 0.5) * amt * k, 960 + (hash(t * 73 | 0) - 0.5) * amt * k); C.scale(1 + 0.03 * k, 1 + 0.03 * k); C.translate(-540, -960); fn(); C.restore(); }
function slam(str, x, y, t, t0, size, col, d = 0.35) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.5 * (1 - ease('expoOut', k / d)); withT(() => text(str, 0, 0, { font: AF(size), fill: col, shadow: 'rgba(0,0,0,0.5)' }), { x, y, s, a: clamp(k / 0.12) }); }
function ring(x, y, t, t0, col = '255,220,150', sz = 120) { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; circle(x, y, 18 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); }
function nameTag(name, role, x, y, k, col) { if (k <= 0) return; withT(() => { chip(name, 0, -30, { bg: col, font: AF(42), h: 66, padX: 24 }); chip(role, 0, 32, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 44, padX: 16 }); }, { x, y, s: k }); }
function tile(x, y, big, lab, k, { w = 440, h = 230, col = AMB, stroke = LINE } = {}) { card(k, x, y, w, h, () => { text(big, 0, -h * 0.11, { font: AF(h * 0.62), fill: col }); text(lab, 0, h * 0.33, { font: IF(900, 31), fill: CR, ls: 1 }); }, { bg: DARK, stroke, lw: 6 }); }
function arrowR(x, y, w, col = AMB) { C.save(); C.translate(x, y); C.strokeStyle = col; C.lineWidth = 9; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-w / 2, 0); C.lineTo(w / 2, 0); C.moveTo(w / 2 - 16, -15); C.lineTo(w / 2, 0); C.lineTo(w / 2 - 16, 15); C.stroke(); C.restore(); }
/* Eden Gardens from high behind the bowler's arm: afternoon (dusk 0) or under lights (dusk 1) */
function edenWide(t, { y0 = 800, rows = 5, seed = 4, dusk = 0, towers = true } = {}) { C.fillStyle = grad(0, 0, 0, 1000, dusk ? [[0, '#141c40'], [0.62, '#5d4468'], [1, '#d98f58']] : [[0, '#7dbfe6'], [1, '#f3e3bd']]); C.fillRect(0, 0, 1080, 1920);
  if (towers) { floodlight(104, y0 - 540, 0.9, t, dusk); floodlight(976, y0 - 540, 0.9, t, dusk); } else { FX.glow(60, y0 - 330, 420, '255,240,200', 0.3); FX.glow(1020, y0 - 330, 420, '255,240,200', 0.3); }
  C.fillStyle = dusk ? '#20284a' : '#7f8c94'; C.beginPath(); C.moveTo(0, y0 - 72); C.quadraticCurveTo(540, y0 - 150, 1080, y0 - 72); C.lineTo(1080, y0 - 30); C.lineTo(0, y0 - 30); C.closePath(); C.fill();
  dayCrowd(y0, rows, t, seed, 0.97); if (dusk) { C.fillStyle = 'rgba(10,14,44,0.5)'; C.fillRect(0, y0 - 30, 1080, rows * 40 + 40); }
  const gy = y0 + rows * 40 + 10; [INB, '#e9e3cf', '#c98a2e', '#e9e3cf', SLB, '#e9e3cf'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, gy, 180, 26); }); C.fillStyle = 'rgba(0,0,0,0.22)'; C.fillRect(0, gy, 1080, 26);
  C.fillStyle = dusk ? '#1f6a3c' : GRASS; C.fillRect(0, gy + 26, 1080, 1920 - gy - 26); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = dusk ? '#1b5f36' : GRASS2; C.fillRect(0, gy + 26 + i * 64, 1080, 64); }
  C.beginPath(); C.moveTo(490, gy + 74); C.lineTo(590, gy + 74); C.lineTo(690, gy + 560); C.lineTo(390, gy + 560); C.closePath(); fillPath(dusk ? '#cdb27c' : PITCH); stumps(t, 1e9, 528, gy + 82, 0.2); return gy; }
/* one row of the "before and after the hundred" board: runs made, and a bar as long as the balls it took */
function paceRow(y, k, lab, runs, balls, kc, hot) { card(k, 540, y, 960, 160, () => { text(lab, -448, -46, { font: IF(900, 25), fill: hot ? AMB : TAN, align: 'left', ls: 3 });
  text(count(runs, kc), -448, 24, { font: AF(96), fill: hot ? AMB : CR, align: 'left' }); text('RUN', -448 + (runs > 99 ? 176 : 130), 30, { font: AF(40), fill: CR, align: 'left' });
  const bw = 400 * (balls / 100) * ease('out', clamp(kc)); rr(-130, -6, 400, 50, 12); fillPath('#16241d', LINE, 4); rr(-126, -2, Math.max(10, bw - 8), 42, 9); fillPath(hot ? AMB : CR);
  text(String(Math.round(balls * ease('out', clamp(kc)))), 448, -4, { font: AF(84), fill: hot ? AMB : CR, align: 'right' }); text('GEND', 448, 52, { font: IF(900, 24), fill: TAN, align: 'right', ls: 2 }); }, { bg: 'rgba(8,18,14,0.95)', stroke: hot ? AMB : LINE, lw: 6 }); }
/* record card: label, score, name, where */
function recCard(x, y, k, lab, score, name, where, { hot = false, cut = 0 } = {}) { card(k, x, y, 458, 250, () => { text(lab, 0, -94, { font: IF(900, 24), fill: hot ? AMB : TAN, ls: 3 }); text(score, 0, -4, { font: AF(108), fill: hot ? AMB : CR }); text(name, 0, 66, { font: AF(38), fill: CR }); text(where, 0, 102, { font: IF(800, 19), fill: TAN, ls: 1 });
  if (cut > 0) { C.strokeStyle = RED; C.lineWidth = 12; C.lineCap = 'round'; C.beginPath(); C.moveTo(-190, 36); C.lineTo(-190 + 380 * cut, -44); C.stroke(); } }, { bg: DARK, stroke: hot ? AMB : LINE, lw: 6 }); }

const DRAW_FN = {
  /* hook: 264 in one innings… and he could have gone for 4 */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, PF(0, 0, 0.5)); stripes(t * 30); tint('rgba(3,10,32,0.66)'); FX.glow(540, 700, 780, '31,111,196', 0.55); FX.speedLines(t, { cx: 540, cy: 700, n: 44, a: 0.07, inner: 440 });
    const a0 = 1 - fade(t, tB - 0.12, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0;
      for (let i = 0; i < 7; i++) { const an = -Math.PI * (0.08 + 0.84 * hash(i * 5 + 2)), t0 = 0.5 + i * 0.36; ballFly(t, t0, 0.8, [540, 1010], [540 + Math.cos(an) * 760, 1010 + Math.sin(an) * 900], { arc: 60, r: 20, col: WB, e: 'out' }); }
      chip('ODI · EK HI PARI MEIN', 540, 318, { bg: CR, fg: G, font: AF(58), h: 94, padX: 36, a: fade(t, 0.04, 0.15) });
      jolt(t, 0.12, 0.35, 22, () => slam('264', 540, 700, t, 0.12, 540, AMB));
      const kr = pop(t, 0.55, 0.4); if (kr > 0) withT(() => chip('RUN · AKELE EK BALLEBAAZ KE', 0, 0, { bg: RED, fg: '#fff', font: AF(62), h: 104, padX: 36 }), { x: 540, y: 1060, s: kr, r: -0.03 }); C.restore(); }
    const kb = fade(t, tB - 0.12, 0.22); if (kb > 0) { tint(`rgba(30,4,10,${0.5 * kb})`); FX.glow(540, 720, 560, '179,32,42', 0.45 * kb);
      chip('AUR YE BALLEBAAZ…', 540, 318, { bg: CR, fg: G, font: AF(58), h: 94, padX: 36, a: fade(t, tB - 0.05, 0.2) });
      const k4 = pop(t, tB + 0.35, 0.4); if (k4 > 0) withT(() => { circle(0, 0, 250); fillPath('rgba(8,18,14,0.92)', CR, 10); text('4', 0, 14, { font: AF(400), fill: CR }); }, { x: 400, y: 720, s: k4 });
      const k5 = pop(t, tB + 0.6, 0.35); if (k5 > 0) withT(() => chip('RUN PAR', 0, 0, { bg: AMB, fg: G, font: AF(64), h: 100, padX: 32 }), { x: 800, y: 620, s: k5, r: 0.04 });
      jolt(t, tB + 0.9, 0.3, 16, () => stamp('OUT?', 800, 800, t, tB + 0.9, { col: '#fff', size: 130, r: -0.08, bg: RED }));
      chip('…OUT HO SAKTA THA', 540, 1070, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: AF(54), h: 88, padX: 34, a: fade(t, tB + 1.2, 0.25) }); }
    flash(t, 0.12, 0.2); flash(t, tB + 0.9, 0.18, '255,225,225', 0.6); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: the date, the ground, the two sides; Rohit walks out after his injury */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, PF(1, 0, 0.45)), tB = VR(1, PF(1, 1, 0.62)); edenWide(t, { y0: 800, seed: 4 });
    dateCard('13 NOV 2014', 'EDEN GARDENS, KOLKATA', '4TH ODI · DAY-NIGHT', t, { y: 340, t0: 0.1, t1: VR(1, 0.23), size: 124 });
    const kv = pop(t, tA, 0.45); if (kv > 0) { withT(() => box(0, 0, 820, 124, { bg: 'rgba(5,24,17,0.88)', r: 30 }), { x: 540, y: 648, s: kv }); vsChips('BHARAT', INB, 'SRI LANKA', SLB, 648, kv, { mid: CR }); }
    chip('BHARAT NE TOSS JEETA · PEHLE BATTING', 540, 738, { bg: CR, fg: G, font: IF(900, 26), h: 52, a: fade(t, tA + 0.45) });
    /* Rohit walks out to open */
    const t0 = tB - 0.35; if (t > t0) { const k = clamp((t - t0) / 1.5), x = lerp(1190, 400, ease('out', k)), gy = 1190, sc = 0.86; let p;
      if (k < 1) p = MOVES.walk(t, { yaw: -1.25, speed: 1.15 }); else { p = MOVES.idle(t, { seed: 6 }); p.yaw = -0.45; p.face.expr = 'determined'; }
      p.armR.sw = k < 1 ? p.armR.sw : 0.28; p.armR.el = 0.5; p.handR = 'fist'; blob(x, gy + 6, 104); drawChar(ROH, p, x, gy, sc, { t }); const [wx, wy] = jointPos(ROH, p, x, gy, sc, 'wriR'); bat(wx, wy, k < 1 ? 0.5 : 0.3, sc * 1.02); lidOn(p, x, gy, sc, k < 1 ? -1 : 0); }
    nameTag('ROHIT SHARMA', 'UNGLI KI CHOT KE BAAD WAPSI', 760, 1010, pop(t, tB + 0.55, 0.4), INB);
    flash(t, 0.08, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* pitch map: the thick edge to third man, into the hands… and out */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, PF(2, 0, 0.2)), tC = VR(2, PF(2, 1, 0.74)); const cx = 540, cy = 806, rx = 455, ry = 365;
    const tRel = tA + 0.1, tHit = tRel + 0.34, tLand = tC - 0.42, tDrop = tC + 0.12, bat0 = [cx, cy + 78], P3 = [cx + 318, cy + 226];
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0d2b22'], [1, '#061812']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 800, 760, '90,170,120', 0.16);
    jolt(t, tDrop, 0.35, 14, () => { groundTop(cx, cy, rx, ry, { pl: 220, pw: 60 });
      for (const [fx, fy] of [[-250, -140], [150, -262], [-345, 36], [340, -24], [-196, 214], [-60, -300], [-78, 240]]) dot(cx + fx, cy + fy, SLB, { r: 13, ring: SLY });
      dot(cx, cy + 150, SLB, { r: 13, ring: SLY }); dot(cx + 56, cy + 168, SLB, { r: 13, ring: SLY });
      const kr = clamp((t - 0.3) / (tRel - 0.3)), byy = lerp(cy - 268, cy - 124, ease('inOut', kr)); dot(cx - 26, byy, SLB, { r: 15, ring: SLY });
      dot(cx + 28, cy - 84, INB, { r: 16, ring: '#fff' }); dot(bat0[0], bat0[1], INB, { r: 19, ring: AMB });
      /* third man */
      ring(P3[0], P3[1], t, tLand, '255,220,150', 110); ring(P3[0], P3[1], t, tDrop, '255,90,90', 150); dot(P3[0], P3[1], SLB, { r: 21, ring: SLY });
      /* the ball: bowled, edged high, down to third man, then spilled */
      if (t >= tRel && t < tHit) ballFly(t, tRel, tHit - tRel, [cx - 26, cy - 124], bat0, { r: 11, col: WB });
      if (t >= tHit) { const u = clamp((t - tHit) / (tLand - tHit)); C.save(); C.setLineDash([10, 11]); C.strokeStyle = 'rgba(255,255,255,0.8)'; C.lineWidth = 4; C.beginPath(); for (let i = 0; i <= 20; i++) { const q = u * i / 20, x = lerp(bat0[0], P3[0], q), y = lerp(bat0[1], P3[1], q) - Math.sin(q * Math.PI) * 70; i ? C.lineTo(x, y) : C.moveTo(x, y); } C.stroke(); C.restore();
        if (u < 1) { const x = lerp(bat0[0], P3[0], u), y = lerp(bat0[1], P3[1], u) - Math.sin(u * Math.PI) * 70; FX.glow(x, y, 60, '255,240,200', 0.4); wball(x, y, 11 + 12 * Math.sin(u * Math.PI), t * 20); }
        else if (t < tDrop) wball(P3[0], P3[1] - 2, 12, t * 6);
        else { const v = clamp((t - tDrop) / 0.5); wball(P3[0] + 40 * v, P3[1] + 46 * ease('out', v) - Math.sin(v * Math.PI) * 14, 11, t * 14); } }
      if (t >= tHit && t < tHit + 0.35) FX.impactStar(t, { x: bat0[0] + 14, y: bat0[1], t0: tHit, size: 0.3, word: '' }); });
    /* score strip */
    card(pop(t, 0.1, 0.4), 540, 318, 960, 136, () => { text('ROHIT SHARMA', -448, -26, { font: AF(50), fill: CR, align: 'left' }); text('GENDBAAZ: SHAMINDA ERANGA', -448, 30, { font: IF(900, 23), fill: TAN, align: 'left', ls: 2 }); text('4', 300, 4, { font: AF(110), fill: AMB, align: 'right' }); text('RUN', 318, 8, { font: AF(46), fill: CR, align: 'left' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: t >= tDrop ? AMB : LINE, lw: 6 });
    chip('THIRD MAN', P3[0] - 4, P3[1] + 54, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 22), h: 40, padX: 14, a: fade(t, tHit + 0.1, 0.2) });
    nameTag('THISARA PERERA', 'SRI LANKA · THIRD MAN PAR', 800, 560, pop(t, tHit + 0.35, 0.35) * (1 - fade(t, tDrop + 1.2, 0.2)), SLB);
    /* close-up of the hands */
    const ki = pop(t, tLand - 0.35, 0.35); if (ki > 0) withT(() => { circle(0, 0, 150); fillPath('#0d1f3f', t >= tDrop ? RED : CR, 9); C.save(); circle(0, 0, 144); C.clip();
      const sp = t >= tDrop ? clamp((t - tDrop) / 0.3) : 0; for (const s of [-1, 1]) withT(() => { rr(-46, -58, 92, 112, 30); fillPath('#b98660', '#7a5236', 5); for (let f = 0; f < 4; f++) { rr(-44 + f * 23, -92, 20, 46, 10); fillPath('#b98660', '#7a5236', 4); } }, { x: s * (54 + 22 * sp), y: 34, r: s * (0.22 + 0.3 * sp) });
      const u = clamp((t - (tLand - 0.3)) / 0.3), by = t < tDrop ? lerp(-190, -6, ease('in', u)) : -6 + 260 * ((t - tDrop) / 0.45) ** 1.6; wball(t < tDrop ? 0 : 18 * (t - tDrop) / 0.45, by, 40, t * 9); C.restore(); }, { x: 236, y: 610, s: ki });
    chip(t >= tDrop ? 'HAATH SE NIKAL GAYI!' : 'HAATHON MEIN…', 236, 792, { bg: t >= tDrop ? RED : CR, fg: t >= tDrop ? '#fff' : G, font: IF(900, 25), h: 46, padX: 16, a: fade(t, tLand - 0.2, 0.2) });
    jolt(t, tDrop + 0.1, 0.35, 16, () => stamp('CATCH CHHOOTA!', 452, 1000, t, tDrop + 0.1, { col: '#fff', size: 100, r: -0.04, bg: RED }));
    flash(t, tHit, 0.14, '255,255,255', 0.35); flash(t, tDrop + 0.1, 0.2, '255,230,230', 0.6); header(); caption(2, t - 0.1, d - 0.1); },
  /* side on: he settles in; the hundred off exactly 100 balls */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, PF(3, 0, 0.45)), tH = tA + 0.5, gy = 1150; const kc = clamp((t - 0.25) / (tH - 0.25)), runs = Math.round(lerp(4, 100, ease('inOut', kc))), raise = ease('out', clamp((t - tH) / 0.4));
    jolt(t, tH, 0.3, 10, () => { sideGround(t, { gy, y0: 640, seed: 9, sky: ['#8cc4e4', '#f2dfb4'] }); stumps(t, 1e9, 866, gy + 6, 0.62); blob(676, gy + 6, 104);
      const push = raise > 0 ? 0 : 0.3 * Math.max(0, Math.sin(t * 4.4)) ** 3; batter(t, 676, gy, 0.98, { lift: 0.28 + 0.05 * Math.sin(t * 3), sw: push, raise, expr: raise > 0.4 ? 'happy' : 'determined' }); });
    card(pop(t, 0.1, 0.4), 540, 352, 960, 236, () => { text('ROHIT SHARMA', -448, -76, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text(runs >= 100 ? 'SHATAK' : 'NAABAAD', 448, -76, { font: IF(900, 25), fill: AMB, align: 'right', ls: 3 });
      text(String(runs), -448, 14, { font: AF(128), fill: runs >= 100 ? AMB : CR, align: 'left' });
      const x0 = -150, w = 596, h = 44; rr(x0, -22, w, h, 12); fillPath('#16241d', LINE, 4); rr(x0 + 4, -18, Math.max(8, (w - 8) * runs / 100), h - 8, 9); fillPath(AMB);
      for (const m of [50, 100]) { const mx = x0 + 4 + (w - 8) * m / 100 - (m === 100 ? 2 : 0); C.fillStyle = CR; C.fillRect(mx - 2, -32, 3, h + 20); text(String(m), mx - (m === 100 ? 16 : 0), 52, { font: IF(900, 22), fill: TAN }); } }, { bg: 'rgba(8,18,14,0.95)', stroke: runs >= 100 ? AMB : LINE, lw: 6 });
    const k50 = pop(t, 0.25 + (tH - 0.25) * 0.5, 0.35); if (k50 > 0) withT(() => { chip('50 RUN', -100, 0, { bg: CR, fg: G, font: AF(44), h: 72, padX: 24 }); chip('72 GEND', 92, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(40), h: 72, padX: 22 }); }, { x: 280, y: 560, s: k50 });
    const k100 = pop(t, tH, 0.4); if (k100 > 0) withT(() => { chip('100 RUN', -112, 0, { bg: AMB, fg: G, font: AF(48), h: 80, padX: 26 }); chip('100 GEND', 118, 0, { bg: RED, fg: '#fff', font: AF(44), h: 80, padX: 24, a: fade(t, tH + 0.45, 0.15) }); }, { x: 300, y: 664, s: k100, r: -0.02 });
    if (t >= tH) FX.confetti(t, { t0: tH, n: 70 });
    flash(t, tH, 0.18, '255,220,150', 0.4); header(); caption(3, t - 0.1, d - 0.1); },
  /* the storm: 164 off the next 73 balls; 33 fours and 9 sixes */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = VR(4, PF(4, 0, 0.17)), tB = VR(4, PF(4, 1, 0.62)); stripes(t * 60, true); tint('rgba(6,8,30,0.72)'); FX.glow(540, 560, 800, '255,140,40', 0.22); FX.speedLines(t, { cx: 540, cy: 640, n: 54, a: 0.09, inner: 320 });
    for (let i = 0; i < 12; i++) { const t0 = tA - 0.2 + i * 0.42, an = -Math.PI * (0.1 + 0.8 * hash(i * 7 + 3)); ballFly(t, t0, 0.75, [540, 1200], [540 + Math.cos(an) * 900, 1200 + Math.sin(an) * 1150], { arc: 40, r: 19, col: WB, e: 'out' }); }
    jolt(t, 0.1, 0.3, 14, () => stamp('TOOFAN!', 540, 330, t, 0.1, { col: '#fff', size: 128, r: -0.03, bg: RED }));
    paceRow(520, pop(t, 0.45, 0.4), 'PEHLE 100 RUN', 100, 100, (t - 0.55) / 0.6, false);
    jolt(t, tA + 0.15, 0.25, 10, () => paceRow(700, pop(t, tA + 0.15, 0.4), 'AGLE 164 RUN', 164, 73, (t - tA - 0.3) / 1.2, true));
    jolt(t, tB + 0.25, 0.2, 8, () => tile(290, 940, '33', 'CHAUKE', pop(t, tB + 0.25, 0.4), { stroke: AMB })); jolt(t, tB + 1.15, 0.2, 8, () => tile(790, 940, '9', 'CHHAKKE', pop(t, tB + 1.15, 0.4), { col: CR }));
    chip('33 CHAUKE: ODI KI EK PARI MEIN SABSE ZYADA', 540, 1102, { bg: CR, fg: G, font: IF(900, 27), h: 56, a: fade(t, tB + 1.6) });
    flash(t, 0.1, 0.18); flash(t, tA + 0.15, 0.16, '255,220,150', 0.35); header(); caption(4, t - 0.1, d - 0.1); },
  /* headline montage: Sehwag's 219 goes; out off the last ball; 264 off 173 */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tA = VR(5, PF(5, 0, 0.38)), tB = VR(5, 0.7), tB2 = VR(5, 0.857), tX = VR(5, 0.2); stripes(t * 26); tint('rgba(3,10,30,0.6)'); FX.glow(540, 620, 700, '31,111,196', 0.32);
    const a0 = 1 - fade(t, tA - 0.1, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      paper(t, 0.05, { y: 486, mast: 'KAHANI TIMES', date: '13 NOVEMBER 2014 · KOLKATA', head: ['SEHWAG KA 219', 'RECORD TOOTA'], sub: 'ODI KA NAYA WORLD RECORD: ROHIT SHARMA', hsize: 80, rot: -0.025, w: 900 });
      recCard(290, 900, pop(t, 0.5, 0.4), 'PURANA RECORD', '219', 'VIRENDER SEHWAG', 'v WEST INDIES · INDORE · 8 DEC 2011', { cut: clamp((t - tX) / 0.25) });
      const kn = pop(t, tX + 0.1, 0.4); jolt(t, tX + 0.1, 0.25, 10, () => recCard(790, 900, kn, 'NAYA RECORD', count(264, 0.83 + 0.17 * clamp((t - tX - 0.2) / 0.9)), 'ROHIT SHARMA', 'v SRI LANKA · KOLKATA · 13 NOV 2014', { hot: true }));
      if (kn > 0) arrowR(540, 900, 50); C.restore(); }
    const kb = fade(t, tA - 0.1, 0.22); if (kb > 0) { tint(`rgba(3,10,26,${0.78 * kb})`);
      paper(t, tA, { y: 470, mast: 'KAHANI TIMES', date: '50 OVER POORE · BHARAT KI PARI KHATM', head: ['PARI KI AAKHRI', 'GEND PAR OUT'], sub: 'RG SHARMA  c JAYAWARDENE  b KULASEKARA', hsize: 80, rot: 0.02, w: 900, from: -1 });
      jolt(t, tB, 0.25, 12, () => tile(290, 910, '264', 'RUN', pop(t, tB, 0.4), { stroke: AMB })); jolt(t, tB2, 0.25, 12, () => tile(790, 910, '173', 'GEND', pop(t, tB2, 0.4), { col: CR })); }
    flash(t, tX, 0.16, '255,225,225', 0.45); flash(t, tA, 0.16); flash(t, tB, 0.16, '255,220,150', 0.35); header(); caption(5, t - 0.1, d - 0.1); },
  /* scoreboard under lights: 404 v 251; one man made 13 more than the other side */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tA = VR(6, PF(6, 0, 0.22)), tB = VR(6, PF(6, 1, 0.58)), tK = tB + 1.3; edenWide(t, { y0: 800, seed: 17, dusk: 1, towers: false }); tint('rgba(3,8,26,0.5)');
    board('EDEN GARDENS · 4TH ODI', [['BHARAT · 50 OVER', '404/5', { t0: 0.3, col: AMB, vsize: 84, lsize: 34 }], ['SRI LANKA · 43.1 OVER', '251', { t0: VR(6, 0.38), col: CR, vsize: 84, lsize: 34 }]], t, 0.08, { y: 246, w: 940, rowH: 122 });
    chip('BHARAT 153 RUN SE JEETA', 540, 656, { bg: INB, fg: '#fff', font: AF(44), h: 72, padX: 30, a: fade(t, VR(6, 0.52)) });
    const kh = (t - tB) / 0.9; hbar('ROHIT SHARMA · AKELE', 264, 264, 736, kh, { col: AMB, fg: G }); hbar('SRI LANKA · POORI TEAM', 251, 264, 852, (t - tB - 0.35) / 0.9, { col: CR, fg: SLB });
    jolt(t, tK, 0.3, 16, () => stamp('13 RUN KAM!', 560, 1046, t, tK, { col: '#fff', size: 116, r: -0.04, bg: RED }));
    flash(t, tK, 0.2, '255,230,230', 0.55); header(); caption(6, t - 0.1, d - 0.1); },
  /* still No. 1; the nearest anyone has come lately; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, tQ = VR(7, PF(7, 0, 0.26)), tG = va + (tQ - va) * 0.55; stripes(t * 26); tint('rgba(3,10,30,0.6)'); FX.glow(540, 560, 660, '255,183,3', 0.22);
    chip('ODI KA SABSE BADA SCORE', 540, 310, { bg: CR, fg: G, font: AF(54), h: 88, padX: 34, a: fade(t, 0.05, 0.2) });
    jolt(t, 0.2, 0.3, 14, () => slam('264', 540, 548, t, 0.2, 300, AMB)); if (t > 0.2) FX.sparks(t, { x: 540, y: 530, t0: 0.2, n: 26 });
    chip('ROHIT SHARMA · 2014 SE AAJ TAK No. 1', 540, 752, { bg: INB, fg: '#fff', font: AF(42), h: 74, padX: 28, a: fade(t, 0.6) });
    jolt(t, tG, 0.2, 8, () => card(pop(t, tG, 0.45), 540, 912, 940, 170, () => { text('2026 · SHUBMAN GILL', -436, -40, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text('223*', -436, 26, { font: AF(96), fill: CR, align: 'left' }); text('PHIR BHI', 436, -30, { font: IF(900, 25), fill: TAN, align: 'right', ls: 3 }); text('41 RUN PEECHHE', 436, 30, { font: AF(64), fill: AMB, align: 'right' }); }, { bg: DARK, stroke: LINE, lw: 6 }));
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('KYA YE RECORD TOOTEGA?', 0, 0, { bg: RED, fg: '#fff', font: AF(60), h: 96, padX: 34 }), { x: 540, y: 1092, s: kq, r: -0.02 }); },
    { q: 'KYA YE RECORD TOOTEGA?', next: '1996: SRI LANKA NE KHEL BADLA' }),
};
window.drawCover = () => { coverBase('ROHIT SHARMA', 'ODI KA SABSE BADA SCORE', 'EDEN GARDENS · 13 NOV 2014', { s1: 124, s2: 92, band: RED, c1: '#fff', c2: AMB });
  FX.glow(720, 1180, 780, '31,111,196', 0.55); FX.speedLines(0, { cx: 720, cy: 1150, n: 40, a: 0.09, inner: 470 });
  text('264', 286, 870, { font: AF(310), fill: 'rgba(255,183,3,0.96)', shadow: 'rgba(0,0,0,0.45)' }); withT(() => chip('RUN · EK HI PARI MEIN', 0, 0, { bg: CR, fg: G, font: AF(48), h: 80, padX: 26 }), { x: 290, y: 1078, r: -0.03 });
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); hero(0.4, 770, 940, 2.3); C.restore();
  withT(() => chip('173 GEND', 0, 0, { bg: INB, fg: '#fff', font: AF(56), h: 90, padX: 30 }), { x: 290, y: 1196, r: 0.03 });
  withT(() => chip('4 PAR CATCH CHHOOTA… PHIR ITIHAAS!', 0, 0, { bg: RED, font: AF(56), h: 104, padX: 30 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
