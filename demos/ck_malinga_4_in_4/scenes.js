/* CRICKET KAHANI — Record Book: Lasith Malinga, four wickets in four balls (Sri Lanka v South Africa, World Cup Super Eights, Providence, Guyana, 28 March 2007). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const SLB = '#1c3f9c', SLY = '#f2c230', SAG = '#0a6a45', SAY = '#f4c430', DARK = '#0b1410', LINE = '#2a3a33';
/* stylised figures in plain team colours (a drawing choice): Sri Lanka in blue, South Africa in green; no badges or logos */
const MAL = kitOf(SLB, null, { name: 'Malinga', height: 440, skin: '#8a5a3c', hair: { style: 'bigcurls', color: '#2b1b10', color2: '#d9a93e' } });
const saBat = (name, skin, height) => kitOf(SAG, null, { name, height, skin, hair: { style: 'short', color: '#1a120c' } });
const POL = saBat('Pollock', '#e8b998', 462), HAL = saBat('Hall', '#e3b08c', 440), KAL = saBat('Kallis', '#e0ad88', 452), NTI = saBat('Ntini', '#5a3824', 448);
const KEEP = kitOf(SLB, SLB, { name: 'Keeper', height: 424, skin: '#8a5a3c', hair: { style: 'short', color: '#17100b' } });

/* ---------- this episode's own drawing ---------- */
function shadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function tag(str, x, y, a = 1, bg = 'rgba(5,24,17,0.9)', fg = CR, size = 23) { chip(str, x, y, { bg, fg, font: IF(900, size), h: size + 20, padX: 18, a }); }
function topShade(h = 520, a = 0.5) { C.fillStyle = grad(0, 0, 0, h, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, h); }
function headOf(spec, p, x, gy, sc) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'); return [hx, hy, solve(spec, p).hr * sc]; }
function plate2(name, role, x, y, k, col) { if (k <= 0) return; withT(() => { chip(name, 0, -30, { bg: col, font: AF(40), h: 64, padX: 24 }); chip(role, 0, 30, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 42, padX: 16 }); }, { x, y, s: k }); }
/* batting helmet with a peak and a grille; dir 1 = facing right, -1 = facing left */
function lid(hx, hy, r, dir, col = SAG) { C.save(); C.translate(hx, hy); const dk = shade(col, -0.4);
  C.beginPath(); C.arc(0, -r * 0.14, r * 1.13, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  rr(dir > 0 ? r * 0.35 : -r * 1.45, -r * 0.3, r * 1.1, r * 0.18, r * 0.08); fillPath(dk, null);
  rr(dir > 0 ? -r * 1.14 : r * 0.56, -r * 0.3, r * 0.58, r * 0.6, r * 0.2); fillPath(col, dk, 4);
  C.strokeStyle = '#dfe4e8'; C.lineWidth = Math.max(3, r * 0.07); C.lineCap = 'round'; for (const k of [0.1, 0.4, 0.7]) { C.beginPath(); C.moveTo(dir * r * 0.28, r * k); C.lineTo(dir * r * 1.22, r * k); C.stroke(); }
  C.beginPath(); C.moveTo(dir * r * 1.22, -r * 0.12); C.lineTo(dir * r * 1.22, r * 0.74); C.stroke();
  C.fillStyle = SAY; C.fillRect(-r * 0.5, -r * 1.22, r, r * 0.09); C.restore(); }
/* a batter in the stance with a bat; sw = swing through, lift = backlift */
function batsman(spec, t, x, gy, sc, { sw = 0, lift = 0.2, yaw = -1.25, col = SAG, expr = null, beaten = 0 } = {}) { const p = battingPose(t, sw, beaten, yaw), dir = yaw > 0 ? 1 : -1; if (expr) p.face.expr = expr;
  drawChar(spec, p, x, gy, sc, { t }); const [bx, by] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(bx, by, dir * (-0.35 + 1.35 * lift - 2.3 * sw), sc * 1.05); const H = headOf(spec, p, x, gy, sc); lid(H[0], H[1], H[2], dir, col); return H; }
/* the slinging action: the arm comes round low, almost level with the shoulder. k 0..1 = run-up into release */
function sling(t, k, yaw = 1.25) { const p = MOVES.run(t, { speed: 1.45, yaw }); const e = ease('inOut', clamp((k - 0.5) / 0.5)); p.face.expr = 'determined';
  if (e > 0) { p.armR.ab = lerp(p.armR.ab, 2.05, e); p.armR.sw = lerp(p.armR.sw, 0.55, e); p.armR.el = lerp(p.armR.el, 0.04, e); p.armL.sw = lerp(p.armL.sw, -0.7, e); p.lean = lerp(p.lean, 0.36, e); p.handR = 'fist'; p.legL.sw = lerp(p.legL.sw, 0.75, e); p.legR.sw = lerp(p.legR.sw, -0.55, e); p.legL.kn = lerp(p.legL.kn, 0.08, e); } return p; }
function palm(x, y, s, t, seed = 0) { C.save(); C.translate(x, y); C.scale(s, s); C.lineCap = 'round'; C.strokeStyle = '#6d4b2c'; C.lineWidth = 16; C.beginPath(); C.moveTo(0, 0); C.quadraticCurveTo(18, -150, -6, -300); C.stroke();
  const sway = Math.sin(t * 1.3 + seed) * 8; C.strokeStyle = '#2c7a47'; C.lineWidth = 15; for (const [dx, dy] of [[-150, 30], [-120, -70], [-30, -120], [80, -100], [150, -10], [110, 70], [-90, 90]]) { C.beginPath(); C.moveTo(-6, -300); C.quadraticCurveTo(-6 + dx * 0.55, -300 + dy * 0.6 - 50, -6 + dx + sway, -300 + dy + 40); C.stroke(); }
  circle(-6, -300, 16); fillPath('#5b3d22'); C.restore(); }
const CROWD = ['#c9a27a', '#e8e1d0', '#1c3f9c', '#f2c230', '#0a6a45', '#d9c27a', '#e36d4f', '#3b6b8a'];
/* Providence from the side: tropical sky, palms, a low stand, plain boards, grass and the pitch strip. flip mirrors the furniture */
function sideVenue(t, { y0 = 566, rows = 5, gy = 1086, seed = 5, flip = false } = {}) { daySky('#59b9ea', '#fdf1cf'); FX.glow(flip ? 180 : 900, 300, 320, '255,246,205', 0.5);
  [[70, 1.0, 1], [330, 0.82, 2], [640, 0.95, 3], [900, 0.86, 4], [1040, 1.05, 5]].forEach(([x, s, sd]) => palm(flip ? 1080 - x : x, y0 - 60, s, t, sd + seed));
  rr(-20, y0 - 96, 1120, 34, 8); fillPath('#e7e2d2', '#8f8a78', 4); for (let x = 30; x < 1080; x += 210) { C.fillStyle = '#8f8a78'; C.fillRect(x, y0 - 64, 12, 40); }
  dayCrowd(y0, rows, t, seed, 1, CROWD); const by = y0 + rows * 40 + 10;
  ['#f2ead2', SLB, '#f2ead2', SAG, '#f2ead2', '#c95f3f'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, by, 180, 30); });
  C.fillStyle = GRASS; C.fillRect(0, by + 30, 1080, 1920 - by - 30); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, by + 30 + i * 56, 1080, 56); }
  C.fillStyle = PITCH; C.fillRect(0, gy, 1080, 116); C.fillStyle = 'rgba(255,255,255,0.85)'; C.fillRect(0, gy + 2, 1080, 3); }
/* the ground from high behind one end */
function wideVenue(t, { y0 = 700, rows = 5, seed = 14 } = {}) { daySky('#59b9ea', '#fdf1cf'); FX.glow(880, 300, 320, '255,246,205', 0.5);
  [[60, 1.1, 1], [250, 0.85, 2], [470, 0.95, 3], [700, 0.9, 4], [880, 1.0, 5], [1050, 0.9, 6]].forEach(([x, s, sd]) => palm(x, y0 - 60, s, t, sd));
  rr(-20, y0 - 96, 1120, 34, 8); fillPath('#e7e2d2', '#8f8a78', 4); dayCrowd(y0, rows, t, seed, 1, CROWD); const gy = y0 + rows * 40 + 10;
  ['#f2ead2', SLB, '#f2ead2', SAG, '#f2ead2', '#c95f3f'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, gy, 180, 26); });
  C.fillStyle = GRASS; C.fillRect(0, gy + 26, 1080, 1920 - gy - 26); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, gy + 26 + i * 60, 1080, 60); }
  C.beginPath(); C.moveTo(490, gy + 60); C.lineTo(590, gy + 60); C.lineTo(680, gy + 520); C.lineTo(400, gy + 520); C.closePath(); fillPath(PITCH); stumps(t, 1e9, 529, gy + 66, 0.22); return gy; }
function quake(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 99 | 0) - 0.5) * amt * k, 960 + (hash(t * 77 | 0) - 0.5) * amt * k); C.scale(1 + 0.035 * k, 1 + 0.035 * k); C.translate(-540, -960); fn(); C.restore(); }
function ring(x, y, t, t0, col = '255,220,150', sz = 110) { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; circle(x, y, 20 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); }
/* one slot of the four-ball count: a ball that turns into a W */
function slot(x, y, r, t, t0, lab = '') { const done = t >= t0, k = done ? pop(t, t0, 0.4) : 1; withT(() => { if (done) { circle(0, 0, r); fillPath(RED, '#fff', Math.max(4, r * 0.09)); text('W', 0, r * 0.07, { font: AF(r * 1.3), fill: '#fff' }); } else { circle(0, 0, r); fillPath('#16241d', LINE, 4); C.globalAlpha *= 0.55; ball(0, 0, r * 0.62); } }, { x, y, s: 0.55 + 0.45 * k });
  if (done) ring(x, y, t, t0, '255,255,255', r * 1.6); if (lab) text(lab, x, y + r + 22, { font: IF(800, 21), fill: done ? AMB : TAN, ls: 1 }); }
/* the running count that stays on screen through the four balls; T = the time each wicket falls (-1 = already down), lines = the scorecard line for each */
const BALLS = ['44.5', '44.6', '46.1', '46.2'];
const CARD = ['SM POLLOCK  b MALINGA  13', 'AJ HALL  c THARANGA  b MALINGA  0', 'JH KALLIS  c SANGAKKARA  b MALINGA  86', 'M NTINI  b MALINGA  0'];
function tracker(t, T, { y = 344, t0 = 0.1 } = {}) { const k = pop(t, t0, 0.45); if (k <= 0) return; let last = -1; T.forEach((tt, i) => { if (t >= tt) last = i; });
  withT(() => { rr(-470, -108, 940, 216, 24); fillPath('rgba(8,18,14,0.94)', last === 3 ? AMB : LINE, 6); text('MALINGA', -440, -52, { font: AF(50), fill: CR, align: 'left' }); text('LAGATAAR 4 GEND', -440, -6, { font: IF(900, 20), fill: TAN, align: 'left', ls: 2 });
    BALLS.forEach((b, i) => slot(-62 + i * 152, -40, 43, t, T[i], b)); C.fillStyle = LINE; C.fillRect(-440, 46, 880, 3);
    if (last >= 0) text(CARD[last], 0, 78, { font: IF(800, 27), fill: CR, a: fade(t, T[last] + 0.1, 0.25) }); else text('WORLD CUP 2007 · SOUTH AFRICA KO CHAHIYE 4 RUN', 0, 78, { font: IF(800, 23), fill: TAN, ls: 1 }); }, { x: 540, y, s: k }); }
/* stumps that really go: the hit stump cartwheels out, the bails spin away. which = 0 leg, 1 middle, 2 off (left to right) */
function wicket(t, tH, x0, gy, s, which = 1) { const u = t - tH, gap = 34 * s;
  for (let k = 0; k < 3; k++) { const hit = u > 0 && k === which; withT(() => { rr(-8 * s, -300 * s, 16 * s, 300 * s, 5); fillPath(CR, '#b9ad92', 2); }, hit ? { x: x0 + k * gap + 330 * u * s, y: gy - 520 * u * s + 900 * u * u * s, r: u * 7 } : { x: x0 + k * gap, y: gy, r: u > 0 ? (k - which) * Math.min(0.12, u * 0.6) : 0 }); }
  if (u < 0) { rr(x0 - 12 * s, gy - 308 * s, 54 * s, 9 * s, 4); fillPath(RED); rr(x0 + 26 * s, gy - 308 * s, 54 * s, 9 * s, 4); fillPath(RED); }
  else for (const j of [0, 1]) { const dir = j ? 1 : -0.6; const x = x0 + 15 * s + j * 40 * s + dir * 300 * u * s, y = gy - 304 * s - 760 * u * s + 1500 * u * u * s; if (y < gy + 60) withT(() => { rr(-27 * s, -4.5 * s, 54 * s, 9 * s, 4); fillPath(RED); }, { x, y, r: u * 15 * dir }); } }
function ballTrail(pos, u, r, t, n = 5) { for (let j = n; j >= 1; j--) { const q = pos(Math.max(0, u - j * 0.04)); C.globalAlpha = 0.12; ball(q[0], q[1], q[2] || r); } C.globalAlpha = 1; const q = pos(u); ball(q[0], q[1], q[2] || r, { rot: t * 26 }); return q; }
function tile(x, y, big, lab, k, { w = 440, h = 230, col = AMB, stroke = LINE } = {}) { card(k, x, y, w, h, () => { text(big, 0, -h * 0.11, { font: AF(h * 0.65), fill: col }); text(lab, 0, h * 0.33, { font: IF(900, 33), fill: CR, ls: 1 }); }, { bg: DARK, stroke, lw: 6 }); }

const DRAW_FN = {
  /* hook: 4 to win, 5 wickets in hand… then four balls, four wickets */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, 0.389), tC = VR(0, 0.66); stripes(t * 30); tint('rgba(4,14,34,0.62)'); FX.glow(540, 930, 640, '28,63,156', 0.5); FX.speedLines(t, { cx: 540, cy: 900, n: 40, a: 0.07, inner: 470 });
    /* Malinga, front on: the bowling arm out low to the side, ball in hand */
    const sc = 2.25, gy = groundForHead(MAL, 842, sc), p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.16; p.face.expr = 'determined'; p.armR.ab = 1.42 + 0.05 * Math.sin(t * 3); p.armR.el = 0.06; p.armR.sw = 0.12; p.handR = 'fist'; p.armL.ab = 0.35;
    C.save(); C.beginPath(); C.rect(0, 0, 1080, 1330); C.clip(); drawChar(MAL, p, 600, gy, sc, { t }); C.restore(); const [wx, wy] = jointPos(MAL, p, 600, gy, sc, 'wriR'); FX.glow(wx - 8, wy, 120, '255,120,90', 0.35); ball(wx - 10, wy + 4, 46, { rot: t * 2.5 });
    shake(t, 0.05, 0.3, 12, () => tile(290, 372, '4', 'RUN CHAHIYE', pop(t, 0.05, 0.4), { stroke: AMB }));
    tile(790, 372, '5', 'WICKET HAATH MEIN', pop(t, tB, 0.4), { col: CR });
    if (t > tC - 0.05) for (let i = 0; i < 4; i++) slot(165 + i * 250, 600, 74, t, tC + i * 0.14);
    shake(t, tC + 0.5, 0.35, 16, () => stamp('4 GEND, 4 WICKET!', 540, 1150, t, tC + 0.5, { col: '#fff', size: 104, r: -0.03, bg: RED }));
    plate2('LASITH MALINGA', 'SRI LANKA · WORLD CUP 2007', 236, 800, pop(t, 0.3, 0.35), SLB);
    flash(t, 0.05, 0.2); flash(t, tC + 0.5, 0.2); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: Providence, 28 March 2007, and the scoreboard */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, 0.351), tB = VR(1, 0.749); wideVenue(t, { y0: 700, rows: 5, seed: 14 }); topShade(640, 0.5);
    dateCard('28 MARCH 2007', 'PROVIDENCE STADIUM, GUYANA', 'WORLD CUP · SUPER EIGHTS', t, { y: 350, t0: 0.1, t1: 0.5, size: 112 });
    vsChips('SRI LANKA', SLB, 'SOUTH AFRICA', SAG, 678, pop(t, tA, 0.4), { mid: CR, font: AF(48) });
    chip('SRI LANKA 209 ALL OUT · 49.3 OVER', 540, 766, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 26), h: 50, a: fade(t, tA + 0.4) });
    shake(t, tB, 0.25, 8, () => card(pop(t, tB, 0.45), 540, 968, 960, 300, () => { text('SOUTH AFRICA', -420, -112, { font: IF(900, 27), fill: TAN, align: 'left', ls: 4 }); text('TARGET 210', 420, -112, { font: IF(900, 27), fill: AMB, align: 'right', ls: 3 });
      text('206/5', 0, -20, { font: AF(150), fill: CR }); C.fillStyle = LINE; C.fillRect(-420, 62, 840, 3);
      [['4', 'RUN CHAHIYE'], ['32', 'GEND BAAQI'], ['5', 'WICKET BAAQI']].forEach(([n, l], i) => { const x = -300 + i * 300; C.font = AF(64); const wn = C.measureText(n).width; C.font = IF(800, 25); const wl = C.measureText(l).width, x0 = x - (wn + 12 + wl) / 2; text(n, x0, 106, { font: AF(64), fill: AMB, align: 'left' }); text(l, x0 + wn + 12, 110, { font: IF(800, 25), fill: CR, align: 'left' }); }); }, { bg: DARK, stroke: AMB, lw: 6 }));
    header(); caption(1, t - 0.1, d - 0.1); },
  /* side on: Pollock bowled, then Hall caught at cover (the catch on a small pitch map) */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, 0.294), tH1 = VR(2, 0.53), tR1 = tH1 - 0.4, tSw = VR(2, 0.616) - 0.05, tH2 = VR(2, 0.8), tR2 = tH2 - 0.4, tC2 = VR(2, 0.93), gy = 1086, sc = 0.9, bx = 800, second = t >= tSw;
    const tR = second ? tR2 : tR1, tH = second ? tH2 : tH1, run0 = second ? tSw : tA - 0.15;
    quake(t, tH1, 0.35, 16, () => { sideVenue(t, { gy, y0: 566, seed: 5 }); topShade(520, 0.45);
      /* the batter */
      shadow(bx, gy + 6, 100); const swk = second ? clamp((t - (tH2 - 0.12)) / 0.16) : clamp((t - (tH1 - 0.05)) / 0.2) * 0.45; const H = batsman(second ? HAL : POL, t, bx, gy, sc, { lift: 0.3 + 0.08 * Math.sin(t * 3), sw: swk, expr: !second && t > tH1 ? 'surprised' : null });
      if (second) stumps(t, 1e9, 936, gy + 6, 0.62); else wicket(t, tH1, 936, gy + 6, 0.62, 1);
      /* Malinga runs in and slings it */
      const kr = clamp((t - run0) / (tR - run0)), mx = lerp(60, 236, ease('inOut', kr)); shadow(mx, gy + 6, 100); let p;
      if (t < run0) { p = MOVES.idle(t, { seed: 4 }); p.yaw = 1.2; p.face.expr = 'determined'; p.armR.sw = 0.9; p.armR.el = 1.6; p.handR = 'fist'; } else if (t < tR + 0.45) p = sling(t, kr, 1.25); else { p = MOVES.idle(t, { seed: 4 }); p.yaw = 1.2; p.face.expr = 'determined'; }
      drawChar(MAL, p, mx, gy, 0.94, { t }); if (t < tR) { const [hx, hy] = jointPos(MAL, p, mx, gy, 0.94, 'wriR'); ball(hx + 6, hy + 4, 15); }
      /* the ball */
      const rel = [mx + 96, gy - 318], bnc = [690, gy - 2];
      if (!second) { const end = [952, gy - 84]; if (t >= tR && t < tH) { const u = (t - tR) / (tH - tR), kb = 0.7; const q = ballTrail(q0 => q0 < kb ? [lerp(rel[0], bnc[0], q0 / kb), lerp(rel[1], bnc[1], (q0 / kb) ** 1.3)] : [lerp(bnc[0], end[0], (q0 - kb) / (1 - kb)), lerp(bnc[1], end[1], (q0 - kb) / (1 - kb))], u, 16, t); if (u > kb && u < kb + 0.15) FX.dust(t, { x: bnc[0], y: gy + 4, t0: tR + kb * (tH - tR), n: 8, size: 0.35 }); }
        if (t >= tH) { FX.impactStar(t, { x: 970, y: gy - 120, t0: tH, size: 0.5, word: '' }); ring(970, gy - 120, t, tH, '255,90,90', 150); } }
      else { const hit = [bx - 86, gy - 150]; if (t >= tR && t < tH) { const u = (t - tR) / (tH - tR); ballTrail(q0 => [lerp(rel[0], hit[0], q0), lerp(rel[1], hit[1], q0 ** 1.2)], u, 16, t); }
        if (t >= tH) { const u = clamp((t - tH) / 0.7); if (u < 1) ballTrail(q0 => [lerp(hit[0], 520, q0), lerp(hit[1], 430, ease('out', q0)), lerp(16, 10, q0)], u, 16, t, 4); if (t < tH + 0.4) FX.impactStar(t, { x: hit[0], y: hit[1], t0: tH, size: 0.3, word: '' }); } } });
    tracker(t, [tH1 + 0.12, tC2, 1e9, 1e9]);
    plate2('LASITH MALINGA', 'SRI LANKA · TEZ GENDBAAZ', 250, 540, pop(t, 0.2, 0.35) * (1 - fade(t, tH2, 0.2)), SLB);
    plate2(second ? 'ANDREW HALL' : 'SHAUN POLLOCK', 'SOUTH AFRICA', 810, 540, pop(t, second ? tSw + 0.08 : tA, 0.35) * (second ? 1 : 1 - fade(t, tSw - 0.2, 0.15)), SAG);
    shake(t, tH1, 0.3, 12, () => { if (!second) stamp('BOWLED!', 470, 716, t, tH1, { col: '#fff', size: 110, r: -0.04, bg: RED }); });
    /* where the catch went: cover, on a small map of the ground */
    const km = pop(t, tH2 + 0.08, 0.4); if (km > 0) withT(() => { rr(-200, -196, 400, 392, 24); fillPath('rgba(8,18,14,0.95)', AMB, 6); groundTop(0, 6, 150, 150, { pl: 96, pw: 26 }); dot(0, 68, SAG, { r: 10, ring: '#fff' });
      const cv = [-104, 14], u = clamp((t - tH2 - 0.12) / (tC2 - tH2 - 0.12)), bq = [lerp(0, cv[0], u), lerp(44, cv[1], u) - Math.sin(u * Math.PI) * 46]; C.setLineDash([7, 8]); C.strokeStyle = 'rgba(255,255,255,0.85)'; C.lineWidth = 4; C.beginPath(); C.moveTo(0, 44); C.quadraticCurveTo(-52, -40, bq[0], bq[1]); C.stroke(); C.setLineDash([]);
      dot(cv[0], cv[1], SLB, { r: 15, ring: t >= tC2 ? AMB : '#fff' }); if (u < 1) ball(bq[0], bq[1], 9, { rot: t * 20 }); ring(cv[0], cv[1], t, tC2, '255,183,3', 60);
      text('COVER', 0, -168, { font: IF(900, 22), fill: TAN, ls: 5 }); tag('THARANGA', cv[0] + 6, cv[1] - 40, 1, SLB, '#fff', 18);
      const kc = pop(t, tC2, 0.35); if (kc > 0) withT(() => chip('CATCH!', 0, 0, { bg: RED, font: AF(50), h: 78, padX: 26 }), { x: 70, y: -70, s: kc, r: -0.06 }); }, { x: 500, y: 796, s: km });
    flash(t, tH1, 0.22, '255,235,235', 0.75); flash(t, tSw, 0.2, '255,255,255', 0.6); flash(t, tC2, 0.16, '255,220,150', 0.35); header(); caption(2, t - 0.1, d - 0.1); },
  /* the other end: Malinga's next over, Kallis edges behind. The hat-trick */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, 0.228), tE = VR(3, 0.8), tR = tE - 0.4, tK = tE + 0.2, tT = VR(3, 0.925) + 0.08, gy = 1086, sc = 0.9, kx = 430;
    quake(t, tT, 0.4, 16, () => { sideVenue(t, { gy, y0: 566, seed: 19, flip: true }); topShade(520, 0.45);
      stumps(t, 1e9, 246, gy + 6, 0.62);
      /* the keeper, standing back */
      const kp = crouch(t, 1.2, 6); if (t > tK) { kp.armL.sw = kp.armR.sw = 1.25; kp.armL.el = kp.armR.el = 0.2; kp.legL.kn = kp.legR.kn = 0.3; kp.lean = 0.1; kp.face.expr = 'happy'; } shadow(96, gy + 6, 90); drawChar(KEEP, kp, 96, gy, 0.88, { t }); const [gx, gyy] = jointPos(KEEP, kp, 96, gy, 0.88, 'wriR'); circle(gx + 8, gyy, 22); fillPath('#c9772f', '#7c4718', 4);
      /* Kallis drives */
      shadow(kx, gy + 6, 100); const swk = clamp((t - (tE - 0.14)) / 0.18); batsman(KAL, t, kx, gy, sc, { yaw: 1.25, lift: 0.3 + 0.08 * Math.sin(t * 3), sw: swk, expr: t > tK ? 'sad' : null });
      /* Malinga from the right */
      const run0 = tA + 0.1, kr = clamp((t - run0) / (tR - run0)), mx = lerp(1030, 850, ease('inOut', kr)); shadow(mx, gy + 6, 100); let p;
      if (t < run0) { p = MOVES.idle(t, { seed: 4 }); p.yaw = -1.2; p.face.expr = 'determined'; } else if (t < tK) p = sling(t, kr, -1.25); else { p = MOVES.celebrate(t - tK, { yaw: -0.5 }); p.face.expr = 'happy'; }
      drawChar(MAL, p, mx, gy, 0.94, { t }); if (t < tR) { const [hx, hy] = jointPos(MAL, p, mx, gy, 0.94, 'wriR'); ball(hx - 6, hy + 4, 15); }
      const rel = [mx - 96, gy - 318], edge = [kx + 96, gy - 176], glove = [gx + 8, gyy];
      if (t >= tR && t < tE) ballTrail(q0 => [lerp(rel[0], edge[0], q0), lerp(rel[1], edge[1], q0 ** 1.15)], (t - tR) / (tE - tR), 16, t);
      if (t >= tE && t < tK) ballTrail(q0 => [lerp(edge[0], glove[0], q0), lerp(edge[1], glove[1], q0)], (t - tE) / (tK - tE), 16, t, 3);
      if (t >= tE && t < tE + 0.35) FX.impactStar(t, { x: edge[0], y: edge[1], t0: tE, size: 0.26, word: '' }); if (t >= tK) { ball(glove[0], glove[1] - 4, 14); ring(glove[0], glove[1], t, tK, '255,183,3', 110); } });
    tracker(t, [-1, -1, tK + 0.05, 1e9], { t0: -1 });
    /* between the two overs */
    const a0 = fade(t, 0.1, 0.2) * (1 - fade(t, tA + 0.5, 0.25)); if (a0 > 0) { C.save(); C.globalAlpha = a0; card(pop(t, 0.1, 0.4), 540, 566, 900, 150, () => { text('BEECH KE OVER MEIN', -420, -34, { font: IF(900, 23), fill: TAN, align: 'left', ls: 3 }); text('+1 RUN', -420, 26, { font: AF(64), fill: AMB, align: 'left' }); text('SOUTH AFRICA 207/7', 420, -30, { font: AF(50), fill: CR, align: 'right' }); text('AB CHAHIYE 3 RUN', 420, 32, { font: IF(900, 27), fill: AMB, align: 'right', ls: 2 }); }, { bg: DARK, stroke: LINE, lw: 6 }); C.restore(); }
    const kb = pop(t, tA + 0.55, 0.35) * (1 - fade(t, tK - 0.1, 0.2)); plate2('JACQUES KALLIS', '86 RUN PAR KHEL RAHE', kx + 10, 540, kb, SAG); plate2('MALINGA', 'AGLA OVER · PEHLI GEND', 850, 540, kb, SLB);
    const kc = pop(t, tK, 0.35) * (1 - fade(t, tT - 0.05, 0.12)); if (kc > 0) withT(() => chip('WICKET KE PEECHE CATCH!', 0, 0, { bg: CR, fg: G, font: AF(50), h: 84, padX: 30 }), { x: 540, y: 560, s: kc, r: -0.02 });
    shake(t, tT, 0.35, 16, () => stamp('HAT-TRICK!', 540, 700, t, tT, { col: '#fff', size: 150, r: -0.05, bg: RED }));
    chip('WORLD CUP KI PAANCHVIN HAT-TRICK', 540, 884, { bg: AMB, fg: G, font: AF(40), h: 68, padX: 26, a: fade(t, tT + 0.12, 0.2) }); if (t > tT) FX.confetti(t, { t0: tT, n: 90 });
    flash(t, tK, 0.16, '255,220,150', 0.4); flash(t, tT, 0.22); header(); caption(3, t - 0.1, d - 0.1); },
  /* close on the stumps: the yorker to Ntini. Then the count: four in four */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tY = VR(4, 0.162) + 0.05, tH = VR(4, 0.31), tR = tH - 0.62, tF = VR(4, 0.502) + 0.05, gy = 1100, sc = 1.12, bx = 560, sx0 = 760;
    quake(t, tH, 0.45, 20, () => { sideVenue(t, { gy, y0: 520, rows: 6, seed: 27 }); topShade(520, 0.45);
      shadow(bx, gy + 6, 120); const swk = clamp((t - (tH - 0.04)) / 0.2) * 0.7; batsman(NTI, t, bx, gy, sc, { lift: 0.36, sw: swk, expr: t > tH ? 'surprised' : null });
      wicket(t, tH, sx0, gy + 6, 0.86, 1);
      /* the line of the yorker: flat, fast, into the base of the stumps */
      const rel = [-40, gy - 400], toe = [sx0 + 22, gy - 26], u = clamp((t - tR) / (tH - tR)), pos = q0 => [lerp(rel[0], toe[0], q0), lerp(rel[1], toe[1], q0 ** 1.5)];
      if (t >= tR) { C.save(); C.setLineDash([14, 14]); C.strokeStyle = 'rgba(255,255,255,0.8)'; C.lineWidth = 5; C.beginPath(); for (let i = 0; i <= 20; i++) { const q = pos(u * i / 20); i ? C.lineTo(q[0], q[1]) : C.moveTo(q[0], q[1]); } C.stroke(); C.restore(); }
      if (t >= tR && t < tH) { FX.motionStreaks(pos(u)[0] - 30, pos(u)[1], -1, 150, 4, 0.5); ballTrail(pos, u, 19, t, 6); }
      if (t >= tH) { FX.impactStar(t, { x: toe[0], y: toe[1] - 30, t0: tH, size: 0.6, word: '' }); FX.dust(t, { x: toe[0], y: gy + 6, t0: tH, n: 14, size: 0.6 }); ring(toe[0], toe[1], t, tH, '255,90,90', 190); } });
    tracker(t, [-1, -1, -1, tH + 0.1], { t0: -1 });
    const a0 = 1 - fade(t, tF - 0.1, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0; const k0 = pop(t, 0.12, 0.35) * (1 - fade(t, tY - 0.05, 0.15)); if (k0 > 0) withT(() => chip('AUR AGLI HI GEND…', 0, 0, { bg: CR, fg: G, font: AF(52), h: 86, padX: 32 }), { x: 540, y: 540, s: k0 });
      shake(t, tY, 0.25, 10, () => { if (t < tH + 0.02) stamp('YORKER!', 290, 640, t, tY, { col: G, size: 120, r: -0.06, bg: AMB }); });
      shake(t, tH, 0.3, 14, () => stamp('BOWLED!', 290, 640, t, tH + 0.02, { col: '#fff', size: 128, r: -0.05, bg: RED }));
      plate2('MAKHAYA NTINI', 'SOUTH AFRICA', 290, 840, pop(t, tH + 0.35, 0.35), SAG); C.restore(); }
    /* the count */
    const kf = fade(t, tF - 0.1, 0.25); if (kf > 0) { tint(`rgba(4,14,26,${0.86 * kf})`); tracker(t, [-1, -1, -1, -1], { t0: -1 });
      shake(t, tF, 0.3, 12, () => { const k1 = pop(t, tF, 0.45); if (k1 > 0) withT(() => { text('4 GEND', -452, 0, { font: AF(146), fill: CR, align: 'left' }); text('4 WICKET', 452, 0, { font: AF(146), fill: AMB, align: 'right' }); }, { x: 540, y: 566, s: k1 }); });
      chip('INTERNATIONAL CRICKET MEIN PEHLI BAAR', 540, 690, { bg: RED, fg: '#fff', font: AF(42), h: 72, padX: 28, a: fade(t, tF + 0.35) });
      board('PROVIDENCE · 28 MARCH 2007', [['POLLOCK', 'BOWLED', {}], ['HALL', 'CATCH · COVER', {}], ['KALLIS', 'CATCH · KEEPER', {}], ['NTINI', 'BOWLED', {}]].map(([a, b], i) => [`${BALLS[i]}   ${a}`, b, { vsize: 40, lsize: 34, col: i === 3 ? AMB : CR }]), t, tF + 0.5, { y: 752, w: 900, rowH: 80, step: 0.16 }); }
    flash(t, tH, 0.22, '255,235,235', 0.8); flash(t, tF, 0.18); header(); caption(4, t - 0.1, d - 0.1); },
  /* scoreboard: 207/9, three to win, one wicket left. Then, from behind the stumps, the ball that missed */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tA = VR(5, 0.436) - 0.05, tM = VR(5, 0.8), tR = tM - 0.75;
    if (t < tA) { stripes(t * 24, true); tint('rgba(4,16,12,0.5)'); FX.glow(540, 620, 600, '179,32,42', 0.22);
      card(pop(t, 0.1, 0.45), 540, 400, 940, 300, () => { text('SOUTH AFRICA', -430, -106, { font: IF(900, 30), fill: TAN, align: 'left', ls: 4 }); text('TARGET 210', 430, -106, { font: IF(900, 30), fill: AMB, align: 'right', ls: 3 }); text('207/9', 0, 34, { font: AF(210), fill: CR }); }, { bg: DARK, stroke: RED, lw: 7 });
      shake(t, VR(5, 0.02), 0.25, 8, () => tile(296, 740, '3', 'RUN CHAHIYE', pop(t, VR(5, 0.02), 0.4), { stroke: AMB, w: 452, h: 280 }));
      shake(t, VR(5, 0.22), 0.25, 8, () => tile(784, 740, '1', 'WICKET BAAQI', pop(t, VR(5, 0.22), 0.4), { col: '#ff6b6b', stroke: RED, w: 452, h: 280 }));
      chip('AAKHRI JODI: PETERSON AUR LANGEVELDT', 540, 968, { bg: CR, fg: G, font: AF(40), h: 70, a: fade(t, VR(5, 0.26)) }); }
    else { const u = clamp((t - tR) / 0.75), past = t >= tM;
      quake(t, tM, 0.3, 10, () => { daySky('#59b9ea', '#fdf1cf'); [[90, 0.9, 1], [330, 0.8, 2], [760, 0.85, 3], [1000, 0.95, 4]].forEach(([x, s, sd]) => palm(x, 470, s, t, sd)); rr(-20, 396, 1120, 30, 8); fillPath('#e7e2d2', '#8f8a78', 4); dayCrowd(460, 4, t, 33, 1, CROWD);
        ['#f2ead2', SLB, '#f2ead2', SAG, '#f2ead2', '#c95f3f'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, 626, 180, 24); }); C.fillStyle = GRASS; C.fillRect(0, 650, 1080, 1270); for (let i = 0; i < 10; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 650 + i * 64, 1080, 64); }
        C.beginPath(); C.moveTo(486, 690); C.lineTo(594, 690); C.lineTo(900, 1320); C.lineTo(180, 1320); C.closePath(); fillPath(PITCH); C.fillStyle = 'rgba(255,255,255,0.9)'; C.fillRect(466, 716, 148, 4); C.fillRect(250, 1120, 580, 7);
        stumps(t, 1e9, 523, 712, 0.16);
        /* Malinga at the far end, following through */
        const p = t < tR ? sling(t, clamp((t - tA) / (tR - tA)), 0) : MOVES.idle(t, { seed: 4 }); p.yaw = 0; drawChar(MAL, p, 590, 726, 0.26, { t });
        /* the ball, coming at us, and the stumps in front of us */
        const pos = q => [lerp(570, 740, q ** 1.3), lerp(640, 900, q ** 1.6), lerp(5, 44, q ** 1.8)];
        if (!past) ballTrail(pos, u, 10, t, 5);
        C.fillStyle = 'rgba(0,0,0,0.22)'; C.beginPath(); C.ellipse(540, 1262, 230, 26, 0, 0, TAU); C.fill();
        for (let k = 0; k < 3; k++) { const x = 420 + k * 120; rr(x - 21, 806, 42, 470, 10); fillPath(grad(x - 21, 0, x + 21, 0, [[0, '#fff8e6'], [0.6, '#ecd9a8'], [1, '#c9b27c']]), '#3a2f1e', 5); C.fillStyle = 'rgba(58,47,30,0.5)'; C.fillRect(x - 21, 836, 42, 4); }
        for (const x of [480, 600]) { rr(x - 62, 786, 124, 20, 8); fillPath(RED, '#5d0f15', 4); }
        if (past) { const v = clamp((t - tM) / 0.35); C.globalAlpha = 1 - v; ball(lerp(740, 850, v), lerp(900, 1080, v), lerp(44, 78, v), { rot: t * 20 }); C.globalAlpha = 1; const pu = 0.6 + 0.4 * Math.sin(t * 14); C.strokeStyle = `rgba(255,183,3,${pu})`; C.lineWidth = 7; C.setLineDash([9, 9]); C.beginPath(); C.moveTo(689, 830); C.lineTo(689, 990); C.stroke(); C.setLineDash([]); ring(690, 900, t, tM, '255,183,3', 130); } });
      C.strokeStyle = AMB; C.lineWidth = 5; C.globalAlpha = fade(t, tA + 0.2); C.beginPath(); C.moveTo(770, 760); C.lineTo(690, 800); C.stroke(); C.globalAlpha = 1;
      topShade(520, 0.5); tag('OFF STUMP', 850, 744, fade(t, tA + 0.2), AMB, G, 26);
      const k0 = pop(t, tA + 0.05, 0.35) * (1 - fade(t, tM - 0.05, 0.12)); if (k0 > 0) withT(() => chip('PHIR EK GEND…', 0, 0, { bg: CR, fg: G, font: AF(52), h: 86, padX: 32 }), { x: 540, y: 300, s: k0 });
      shake(t, tM, 0.3, 14, () => stamp('BAAL-BAAL BACHE!', 540, 320, t, tM, { col: '#fff', size: 104, r: -0.04, bg: RED }));
      chip('OFF STUMP KO CHHOOTE-CHHOOTE NIKLI', 540, 452, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 27), h: 54, a: fade(t, tM + 0.3) }); flash(t, tA, 0.2, '255,255,255', 0.6); flash(t, tM, 0.16, '255,220,150', 0.4); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* pitch map: Peterson's edge runs away through the slips for four. Then the result */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tE = VR(6, 0.47), tR = tE - 0.36, tF = VR(6, 0.585), tW = VR(6, 0.69), cx = 540, cy = 770, rx = 450, ry = 420, pl = 250; stripes(t * 22); tint('rgba(4,20,14,0.5)');
    quake(t, tF, 0.3, 12, () => { groundTop(cx, cy, rx, ry, { pl, pw: 62 });
      const yTop = cy - pl / 2 + 34, yBot = cy + pl / 2 - 38, bw = [cx - 4, yTop - 16], bt = [cx + 2, yBot + 6], rope = [cx - 262, cy + 341];
      /* the field: keeper and two slips behind the left-hander, the rest spread */
      [[300, 590], [800, 620], [230, 800], [850, 830], [430, 470], [690, 450], [700, 1010]].forEach(([x, y]) => dot(x, y, SLB, { r: 12, ring: 'rgba(255,255,255,0.8)' }));
      dot(cx + 2, yBot + 74, SLB, { r: 13, ring: SLY }); dot(cx - 46, yBot + 84, SLB, { r: 12, ring: 'rgba(255,255,255,0.8)' }); dot(cx - 92, yBot + 74, SLB, { r: 12, ring: 'rgba(255,255,255,0.8)' }); dot(cx + 8, yTop + 30, SAG, { r: 12, ring: 'rgba(255,255,255,0.8)' });
      dot(bw[0], bw[1], SLB, { r: 17, ring: AMB }); dot(bt[0], bt[1], SAG, { r: 17, ring: '#fff' });
      tag('MALINGA', bw[0] - 104, bw[1], fade(t, 0.2), SLB, '#fff', 20); tag('ROBIN PETERSON', bt[0] + 150, bt[1] - 6, fade(t, 0.3), SAG, '#fff', 20); tag('SLIP', cx - 150, yBot + 118, fade(t, 0.4) * (1 - fade(t, tW - 0.1, 0.2)), 'rgba(5,24,17,0.9)', TAN, 18);
      /* the ball: down the pitch, the edge, then away to the rope */
      const u1 = clamp((t - tR) / (tE - tR)), u2 = ease('out', clamp((t - tE) / (tF - tE)));
      if (t >= tR) { C.save(); C.setLineDash([9, 10]); C.strokeStyle = 'rgba(255,255,255,0.9)'; C.lineWidth = 5; C.beginPath(); C.moveTo(bw[0], bw[1] + 18); C.lineTo(lerp(bw[0], bt[0], u1), lerp(bw[1] + 18, bt[1] - 16, u1)); if (t >= tE) C.lineTo(lerp(bt[0], rope[0], u2), lerp(bt[1] - 16, rope[1], u2)); C.stroke(); C.restore();
        const bp = t < tE ? [lerp(bw[0], bt[0], u1), lerp(bw[1] + 18, bt[1] - 16, u1)] : [lerp(bt[0], rope[0], u2), lerp(bt[1] - 16, rope[1], u2)]; ball(bp[0], bp[1], 13, { rot: t * 28 }); }
      ring(bt[0], bt[1], t, tE, '255,255,255', 70); ring(rope[0], rope[1], t, tF, '255,183,3', 150); if (t >= tF) FX.sparks(t, { x: rope[0], y: rope[1], t0: tF, n: 26 }); });
    const a0 = 1 - fade(t, tW - 0.1, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0; card(pop(t, 0.1, 0.4), 540, 282, 900, 96, () => { text('SOUTH AFRICA 208/9', -420, 4, { font: AF(52), fill: CR, align: 'left' }); text('CHAHIYE 2 RUN', 420, 4, { font: AF(46), fill: AMB, align: 'right' }); }, { bg: DARK, stroke: LINE, lw: 6 });
      const ke = pop(t, tE, 0.3) * (1 - fade(t, tF - 0.05, 0.12)); if (ke > 0) withT(() => chip('KINARA!', 0, 0, { bg: CR, fg: G, font: AF(52), h: 82, padX: 28 }), { x: 730, y: 730, s: ke, r: 0.04 });
      shake(t, tF, 0.3, 14, () => stamp('CHAUKA!', 420, 640, t, tF, { col: '#fff', size: 140, r: -0.05, bg: RED })); C.restore(); }
    /* the result */
    const kw = fade(t, tW - 0.1, 0.25); if (kw > 0) { tint(`rgba(4,14,26,${0.84 * kw})`); const k1 = pop(t, tW, 0.45); if (k1 > 0) withT(() => { text('SOUTH AFRICA', 0, -56, { font: AF(100), fill: CR, shadow: 'rgba(0,0,0,0.4)' }); text('1 WICKET SE JEETA', 0, 58, { font: AF(112), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 360, s: k1 });
      board('WORLD CUP 2007 · SUPER EIGHTS', [['SRI LANKA  ·  49.3 OVER', '209', {}], ['SOUTH AFRICA  ·  48.2 OVER', '212/9', { col: AMB }], ['GEND BAAQI', '10', {}]].map(([a, b, o]) => [a, b, { lsize: 32, col: o.col || CR }]), t, tW + 0.35, { y: 540, w: 900, rowH: 100, step: 0.2 });
      chip('MALINGA: 9.2 OVER · 54 RUN · 4 WICKET', 540, 1004, { bg: SLB, fg: '#fff', font: IF(800, 28), h: 58, a: fade(t, tW + 1.1) }); }
    flash(t, tE, 0.14, '255,255,255', 0.4); flash(t, tF, 0.2); flash(t, tW, 0.16, '255,220,150', 0.3); header(); caption(6, t - 0.1, d - 0.1); },
  /* the front page, the second time in 2019, the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, cutK = S.cut ?? 0.64, at = f => va + (tEnd - va) * (f / cutK), tB = at(0.155), tQ = at(0.395); stripes(t * 26); tint('rgba(4,14,34,0.55)'); FX.glow(540, 520, 620, '28,63,156', 0.3);
    paper(t, 0.05, { y: 486, mast: 'KAHANI TIMES', date: 'PROVIDENCE, GUYANA · 28 MARCH 2007', head: ['HAARE, MAGAR', 'RECORD BANA GAYE!'], sub: 'L MALINGA 9.2-0-54-4 · 4 GEND MEIN 4 WICKET', hsize: 76, rot: -0.025, w: 860 });
    shake(t, tB, 0.25, 8, () => card(pop(t, tB, 0.45), 540, 882, 960, 250, () => { text('2019', -452, -44, { font: AF(128), fill: AMB, align: 'left' }); text('PHIR 4 GEND, 4 WICKET!', 452, -72, { font: AF(56), fill: CR, align: 'right' }); text('T20I · NEW ZEALAND KE KHILAAF', 452, -14, { font: IF(900, 27), fill: TAN, align: 'right', ls: 2 });
      const N = ['MUNRO', 'RUTHERFORD', 'DE GRANDHOMME', 'TAYLOR']; C.font = IF(900, 24); const W = N.map(n => C.measureText(n).width + 34), tot = W.reduce((a, b) => a + b, 0) + 3 * 12; let x = -tot / 2;
      N.forEach((n, i) => { chip(n, x + W[i] / 2, 74, { bg: RED, fg: '#fff', font: IF(900, 24), h: 48, padX: 17, a: fade(t, tB + 0.5 + i * 0.12) }); x += W[i] + 12; }); }, { bg: DARK, stroke: AMB, lw: 7 }));
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('SABSE KHATARNAK SPELL?', 0, 0, { bg: CR, fg: G, font: AF(50), h: 78, padX: 30 }), { x: 540, y: 1070, s: kq }); },
    { q: 'SABSE KHATARNAK SPELL?', next: '2011 FINAL · GAMBHIR KE 97' }),
};
window.drawCover = () => { coverBase('4 GEND', '4 WICKET', 'MALINGA · WORLD CUP 2007', { s1: 128, s2: 128, band: RED, c1: '#fff', c2: AMB });
  FX.glow(600, 1230, 760, '28,63,156', 0.5); FX.speedLines(0, { cx: 600, cy: 1200, n: 40, a: 0.1, inner: 460 });
  for (let i = 0; i < 4; i++) slot(150 + i * 260, 736, 88, 10, 0);
  const sc = 2.55, gy = groundForHead(MAL, 1100, sc), p = MOVES.idle(0.4, { seed: 2 }); p.yaw = 0.16; p.face.expr = 'determined'; p.armR.ab = 1.42; p.armR.el = 0.06; p.armR.sw = 0.12; p.handR = 'fist'; p.armL.ab = 0.35;
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); drawChar(MAL, p, 700, gy, sc, { t: 0.4 }); C.restore(); const [wx, wy] = jointPos(MAL, p, 700, gy, sc, 'wriR'); FX.glow(wx - 10, wy, 170, '255,120,90', 0.4); ball(wx - 14, wy + 6, 62, { rot: 0.5 });
  withT(() => chip('HAT-TRICK SE EK AAGE!', 0, 0, { bg: RED, font: AF(66), h: 110, padX: 34 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
