/* CRICKET KAHANI — Legends: Desert Storm (Sachin Tendulkar 143, India v Australia, Sharjah, 22 April 1998, day/night). Vertical 1080x1920.
   Two things run through the scenes: the sand (it stops the game, thins, and hangs in the lights afterwards) and a run strip with two lines on it,
   FINAL and JEET. The storm moves both lines (254 -> 237, 285 -> 276); the innings then crosses the first one and stops short of the second.
   Only what the sources give is shown (claims.md): no score at the stoppage, no losing margin, no verdict on the dismissal, no shot directions.
   Plain coloured kits, no badges, no logos, no likenesses, no sponsor name.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const INB = '#3d9be6', INB2 = '#14467e', AUG = '#f0c02e', AUD = '#0d5a3a', SAND = '#d9a25a', SAND2 = '#f3dcab', NIGHT = '#0a1330', DUSK2 = '#3a2748', PANEL = 'rgba(8,13,32,0.94)', LINE = '#3a4f86', TURF = '#1f6a44', TURF2 = '#1b5f3d', DUSK = ['#e58f52', '#fbdca2'];
/* stylised figures in plain kits */
const SACH = kitOf(INB, null, { name: 'Batter', height: 404, skin: '#c18d66', hair: { style: 'curly', color: '#17100b' }, pants: INB });
const AUS1 = kitOf(AUG, AUD, { name: 'Fielder', height: 440, skin: '#e2b79a', hair: { style: 'short', color: '#8a6a3a' }, pants: AUG });
const AUS2 = kitOf(AUG, AUD, { name: 'Fielder', height: 426, skin: '#dcae90', hair: { style: 'short', color: '#3a2a1c' }, pants: AUG });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.6)', 22, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) * (o.a ?? 1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
/* batting helmet over the figure's head; dir = which way the peak points */
function helm(spec, p, x, gy, sc, dir = 1, col = INB2) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'), r = solve(spec, p).hr * sc, dk = shade(col, -0.45);
  C.save(); C.translate(hx, hy); C.scale(dir, 1); C.lineCap = 'round'; C.beginPath(); C.arc(-r * 0.04, -r * 0.16, r * 1.14, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  rr(-r * 1.18, -r * 0.24, r * 0.54, r * 0.66, r * 0.2); fillPath(col, dk, 4); poly([[r * 0.3, -r * 0.3], [r * 1.5, -r * 0.2], [r * 1.46, -r * 0.05], [r * 0.3, -r * 0.12]]); fillPath(dk);
  C.strokeStyle = '#dfe5ea'; C.lineWidth = Math.max(3, r * 0.07); for (const k of [0.16, 0.45, 0.74]) { C.beginPath(); C.moveTo(r * 0.36, r * k); C.lineTo(r * 1.24, r * (k + 0.03)); C.stroke(); }
  C.beginPath(); C.moveTo(r * 1.24, -r * 0.05); C.lineTo(r * 1.24, r * 0.8); C.stroke(); C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-r * 0.3, -r * 0.78, r * 0.34, r * 0.13, -0.35, 0, TAU); C.fill(); C.restore(); }
/* the ground at night under lights: sky, two towers, a dark crowd, the outfield. Returns the y of the boundary edge */
function nightGround(t, { y0 = 720, rows = 5, seed = 5, lights = 1 } = {}) { C.fillStyle = grad(0, 0, 0, y0, [[0, NIGHT], [1, DUSK2]]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 26; i++) { const a = 0.25 + 0.45 * hash(i * 3.1); C.fillStyle = `rgba(255,244,214,${a * (0.6 + 0.4 * Math.sin(t * 2 + i))})`; C.fillRect(hash(i) * 1080, hash(i * 7) * (y0 - 320), 3, 3); }
  floodlight(140, y0 - 470, 1.0, t, lights); floodlight(940, y0 - 470, 1.0, t, lights); crowd(y0, rows, t, seed);
  const gy = y0 + rows * 40 + 20; C.fillStyle = TURF; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 8; i++) { C.fillStyle = i % 2 ? TURF : TURF2; C.fillRect(0, gy + i * 90, 1080, 90); }
  C.fillStyle = 'rgba(244,236,216,0.75)'; C.fillRect(0, gy - 3, 1080, 6); return gy; }
/* the sandstorm: k = how thick (0..1). A warm veil, drifting banks of dust and streaks driven left to right */
function sand(t, k, seed = 1) { if (k <= 0) return; tint(`rgba(164,104,46,${0.56 * k})`);
  for (let i = 0; i < 8; i++) { const y = 160 + i * 230 + 70 * Math.sin(t * 0.9 + i * 2.1), x = ((t * (300 + i * 46) + i * 377) % 1800) - 360; FX.glow(x, y, 560, '240,196,126', 0.2 * k); }
  C.save(); C.lineCap = 'round';
  for (let i = 0; i < 170; i++) { const sp = 1000 + hash(i * 3 + seed) * 1500, y = hash(i * 7 + seed) * 1920 + 36 * Math.sin(t * 4 + i), x = ((hash(i + seed) * 1560 + t * sp) % 1560) - 240, len = 50 + hash(i * 5) * 190;
    C.strokeStyle = `rgba(252,230,178,${(0.1 + 0.3 * hash(i * 11)) * k})`; C.lineWidth = 2 + hash(i * 13) * 5; C.beginPath(); C.moveTo(x, y); C.lineTo(x + len, y - len * 0.07); C.stroke(); }
  for (let i = 0; i < 110; i++) { const sp = 700 + hash(i * 17 + seed) * 900, x = ((hash(i * 2.3 + seed) * 1200 + t * sp) % 1200) - 60, y = hash(i * 9.7 + seed) * 1920 + 60 * Math.sin(t * 3 + i * 0.7); circle(x, y, 2 + hash(i * 19) * 4); C.fillStyle = `rgba(255,236,190,${0.5 * k})`; C.fill(); }
  C.restore(); }
/* the run strip: 0..300 runs, filled to val, with two lines: FINAL (amber, lower flag) and JEET (red, taller flag) */
const RX = v => 110 + 860 * clamp(v / 300);
function runStrip(val, y, fin, win, { a = 1, h = 46, hotFin = 0, finLab = 'FINAL', winLab = 'JEET', team = INB } = {}) { if (a <= 0) return; C.save(); C.globalAlpha *= a;
  rr(102, y - h / 2 - 8, 876, h + 16, (h + 16) / 2); fillPath('rgba(4,8,22,0.94)', LINE, 4);
  if (val > 0) { const bw = Math.max(h, RX(val) - 110); rr(110, y - h / 2, bw, h, h / 2); fillPath(grad(110, 0, 970, 0, [[0, INB2], [0.75, team], [1, '#8fd0ff']])); ball(110 + bw - h * 0.1, y, h * 0.72, { rot: val * 0.3, col: '#f4f1e8', seam: '#7c8a99' }); }
  rr(88, y + h / 2 + 22, 904, 44, 14); fillPath('rgba(4,8,22,0.82)');
  for (const v of [50, 100, 150, 200, 250, 300]) { C.fillStyle = 'rgba(244,236,216,0.6)'; C.fillRect(RX(v) - 2, y + h / 2 + 10, 4, 12); text(String(v), Math.min(RX(v), 962), y + h / 2 + 44, { font: IF(800, 26), fill: val >= v ? AMB : TAN }); }
  text('RUN', 100, y + h / 2 + 44, { font: IF(900, 22), fill: TAN, align: 'left', ls: 3 });
  const flag = (v, lab, col, fg, up, hot) => { const x = RX(v); C.fillStyle = col; C.fillRect(x - 3, y - h / 2 - up, 6, h + up + 8); C.font = IF(900, 28); const str = `${lab} ${Math.round(v)}`, w = C.measureText(str).width + 32, cx = clamp(x, 110 + w / 2, 1000 - w / 2);
    withT(() => chip(str, 0, 0, { bg: col, fg, font: IF(900, 28), h: 48, padX: 16 }), { x: cx, y: y - h / 2 - up - 22, s: 1 + 0.14 * hot }); };
  flag(win, winLab, RED, '#fff', 104, 0); if (fin > 0) flag(fin, finLab, AMB, G, 42, hotFin); C.restore(); }
function tile(k, x, y, w, h, top, big, sub, { bg = PANEL, stroke = LINE, cb = AMB, ct = TAN, cs = CR, size = 112 } = {}) { card(k, x, y, w, h, () => { text(top, 0, -h / 2 + 38, { font: IF(900, 27), fill: ct, ls: 4 }); text(big, 0, 12, { font: AF(size), fill: cb }); if (sub) text(sub, 0, h / 2 - 34, { font: IF(900, 24), fill: cs, ls: 2 }); }, { bg, stroke, lw: 6 }); }
/* a figure bracing against the wind: knees bent, one arm across the face */
function brace(t, yaw, seed = 2) { const p = MOVES.holdHead ? MOVES.holdHead(t, { seed }) : MOVES.idle(t, { seed }); p.yaw = yaw; p.lean = 0.26; p.legL.kn = p.legR.kn = 0.5; p.face.expr = 'scared'; return p; }
/* the batter's swing: k 0..1 through the shot; yaw > 0 faces right */
function swingPose(t, k, yaw = 1.25) { const p = battingPose(t, ease('out', clamp(k)), 0, yaw); p.face.expr = 'determined'; return p; }
function batterAt(t, x, gy, sc, k, { yaw = 1.25, helmCol = INB2 } = {}) { const p = swingPose(t, k, yaw); shadowAt(x, gy, 100 * sc); drawChar(SACH, p, x, gy, sc, { t }); helm(SACH, p, x, gy, sc, yaw > 0 ? 1 : -1, helmCol);
  const [wx, wy] = jointPos(SACH, p, x, gy, sc, yaw > 0 ? 'wriL' : 'wriR'); withT(() => bat(0, 0, 0, sc), { x: wx, y: wy, r: (yaw > 0 ? 1 : -1) * lerp(-2.5, -0.85, ease('out', clamp(k))) }); return p; }
function clockFace(x, y, r, k) { circle(x, y, r); fillPath(CR, G, 6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; C.fillStyle = G; C.fillRect(x + Math.sin(a) * r * 0.82 - 2, y - Math.cos(a) * r * 0.82 - 2, 5, 5); }
  C.beginPath(); C.moveTo(x, y); C.arc(x, y, r * 0.74, -Math.PI / 2, -Math.PI / 2 + TAU * (25 / 60) * k); C.closePath(); fillPath('rgba(179,32,42,0.85)');
  const a = TAU * (25 / 60) * k; C.strokeStyle = G; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(x, y); C.lineTo(x + Math.sin(a) * r * 0.74, y - Math.cos(a) * r * 0.74); C.stroke(); circle(x, y, 7); fillPath(G); }
function whiteBall(x, y, r, rot = 0, a = 1) { ball(x, y, r, { rot, a, col: '#f4f1e8', seam: '#7c8a99' }); }

const DRAW_FN = {
  /* hook: the sand takes the ground and the game stops; it thins, and the other storm walks out */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tR = VR(0, 0.2), tA = VR(0, NP(0, 0.36)) + 0.03, tT = VR(0, NP(0, 0.57)) + 0.02, tN = VR(0, NP(0, 0.8)) + 0.03, tS = VR(0, NP(0, 0.86)) + 0.03;
    const gy = nightGround(t, { y0: 760, rows: 5, seed: 3, lights: t < tA ? 0.6 : 1 });
    const kS = t < tA ? ease('out', clamp((t + 0.2) / 0.6)) : lerp(1, 0.16, ease('inOut', clamp((t - tA) / 0.7)));
    if (t < tA + 0.5) { [[AUS1, 250, 0.9], [AUS2, 830, -0.9]].forEach(([sp, x, yaw], i) => { const p = brace(t, yaw, 3 + i); shadowAt(x, gy + 230, 56); drawChar(sp, p, x, gy + 230, 0.56, { t }); }); }
    else { const k = clamp(((t - tT) % 1.3) / 0.26); batterAt(t, 540, gy + 226, 0.72, t < tT ? 0 : k); }
    sand(t, kS, 2);
    if (t < tA) { slam('RET KI AANDHI', 540, 318, t, 0.06, 150, '#fff'); if (t >= tR) shake(t, tR, 0.3, 14, () => stamp('MATCH RUKA!', 540, 520, t, tR, { col: RED, size: 112, r: -0.03, bg: CR })); }
    else { slam('PHIR AAYA', 540, 300, t, tA, 104, CR); slam('ASLI TOOFAN', 540, 440, t, tT, 150, AMB); FX.speedLines(t, { cx: 540, cy: 900, n: 36, a: 0.05 * fade(t, tT, 0.2), inner: 420 }); }
    const kn = pop(t, tN, 0.4); if (kn > 0) { tint(`rgba(6,10,26,${0.5 * Math.min(kn, 1)})`); shake(t, tS, 0.3, 12, () => withT(() => { rr(-430, -128, 860, 256, 28); fillPath(PANEL, AMB, 7); text('NAAM?', 0, -84, { font: IF(900, 32), fill: TAN, ls: 8 });
        if (t >= tS) { text('SACHIN TENDULKAR', 0, 4, { font: AF(100), fill: '#fff', a: fade(t, tS, 0.12) }); text('SHARJAH · 1998', 0, 86, { font: IF(900, 34), fill: AMB, ls: 6, a: fade(t, tS + 0.15, 0.15) }); } }, { x: 540, y: 720, s: kn, r: -0.012 })); }
    flash(t, 0.06, 0.18, '255,226,170', 0.6); flash(t, tA, 0.16, '255,240,210', 0.4); flash(t, tS, 0.14, '255,220,150', 0.35); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide at dusk: the date and the place; then the board with Australia's innings */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tP = VR(1, 0.24), tA = VR(1, NP(1, 0.3)) + 0.04, tSc = VR(1, 0.43), tB = VR(1, NP(1, 0.62)) + 0.05, tW = VR(1, NP(1, 0.86)) + 0.05;
    const gy = wideGround(t, { rows: 5, y0: 800, seed: 17, sky: DUSK }); tint('rgba(70,30,40,0.2)'); FX.glow(900, 300, 420, '255,200,120', 0.3);
    dateCard('22 APRIL 1998', 'SHARJAH · DAY/NIGHT', 'BHARAT v AUSTRALIA', t, { y: 336, t0: 0.08, t1: tP, size: 124 });
    board('AUSTRALIA · 50 OVER', [['SCORE', '284/7', { t0: tSc, vsize: 84 }], ['MICHAEL BEVAN · 103 GEND', '101*', { t0: tB, lsize: 30 }], ['MARK WAUGH · 99 GEND', '81', { t0: tW, lsize: 30 }]], t, tA, { y: 604, w: 900, rowH: 108, tcol: AUG });
    const kc = pop(t, tSc + 0.5, 0.35); if (kc > 0) withT(() => chip('AUSTRALIA KI PEHLE BATTING', 0, 0, { bg: AUG, fg: G, font: IF(900, 27), h: 48, padX: 18 }), { x: 540, y: 1094, s: kc });
    flash(t, 0.08, 0.16); flash(t, tSc, 0.12, '255,220,150', 0.25); header(); caption(1, t - 0.1, d - 0.1); },
  /* the ground from above, dimmed: two targets, two lines on the run strip */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tJ = VR(2, NP(2, 0.24)) + 0.04, tF = VR(2, NP(2, 0.4)) + 0.05, tN = VR(2, 0.56), t254 = VR(2, 0.88);
    C.fillStyle = NIGHT; C.fillRect(0, 0, 1080, 1920); groundTop(540, 800, 500, 620); tint('rgba(6,10,28,0.78)'); FX.glow(540, 520, 620, '61,155,230', 0.1);
    const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => { text('BHARAT KE SAAMNE', 0, -52, { font: IF(900, 34), fill: TAN, ls: 6 }); text('DO LAKSHYA', 0, 30, { font: AF(120), fill: CR, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }); }, { x: 540, y: 330, s: k0 });
    tile(pop(t, tJ, 0.4), 292, 596, 440, 250, 'JEET KE LIYE', '285', 'RUN', { bg: RED, stroke: CR, cb: '#fff', ct: '#fff' });
    if (t >= tF) { tile(pop(t, tF, 0.4), 788, 596, 440, 250, 'FINAL KE LIYE', t >= t254 - 0.1 ? '254' : '?', 'RUN', { bg: AMB, stroke: '#fff', cb: G, ct: G, cs: G }); if (t >= t254 - 0.1) flash(t, t254 - 0.1, 0.12, '255,220,150', 0.25); }
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => { rr(-450, -46, 900, 92, 20); fillPath(PANEL, LINE, 5); text('NEW ZEALAND SE BEHTAR RUN RATE CHAHIYE', 0, 2, { font: IF(900, 30), fill: CR, ls: 1 }); }, { x: 540, y: 796, s: kn });
    runStrip(0, 1010, t >= t254 - 0.1 ? 254 : 0, 285, { a: fade(t, tJ + 0.3, 0.3) });
    flash(t, 0.08, 0.14); flash(t, tJ, 0.12, '255,200,200', 0.25); header(); caption(2, t - 0.1, d - 0.1); },
  /* the storm itself: the stoppage, the lost overs; then both lines on the strip move */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tC = VR(3, NP(3, 0.17)) + 0.05, tO = VR(3, 0.33), tH = VR(3, NP(3, 0.47)) + 0.04, tJ = VR(3, 0.7), tF = VR(3, 0.9);
    const gy = nightGround(t, { y0: 560, rows: 3, seed: 9, lights: t < tH ? 0.55 : 1 });
    [[AUS1, 220, 0.9, 0.5], [SACH, 540, -0.2, 0.5], [AUS2, 860, -0.9, 0.48]].forEach(([sp, x, yaw, sc], i) => { const p = t < tH + 0.5 ? brace(t, yaw, 4 + i) : Object.assign(MOVES.idle(t, { seed: 4 + i }), { yaw }); shadowAt(x, gy + 190, 50); drawChar(sp, p, x, gy + 190, sc, { t }); if (sp === SACH) helm(SACH, p, x, gy + 190, sc, -1); });
    const kS = t < tH ? ease('out', clamp((t + 0.1) / 0.5)) : lerp(1, 0.3, ease('inOut', clamp((t - tH) / 0.8))); sand(t, kS, 5);
    slam('RET KI AANDHI!', 540, 300, t, 0.06, 128, '#fff', { a: 1 - fade(t, tH - 0.1, 0.2) });
    const kn = pop(t, tH, 0.4); if (kn > 0) withT(() => chip('NAYA HISAAB · 46 OVER', 0, 0, { bg: CR, fg: G, font: AF(64), h: 100, padX: 34 }), { x: 540, y: 300, s: kn, r: -0.012 });
    const kc = pop(t, tC, 0.4); card(kc, 292, 520, 440, 220, () => { clockFace(-132, 0, 70, clamp((t - tC) / 1.1)); text('QAREEB', 70, -62, { font: IF(900, 26), fill: TAN, ls: 5 }); text('25', 70, 6, { font: AF(104), fill: AMB }); text('MINUTE RUKA', 70, 76, { font: IF(900, 25), fill: CR, ls: 2 }); }, { bg: PANEL, stroke: LINE, lw: 6 });
    const ko = pop(t, tO, 0.4); if (ko > 0) shake(t, tO, 0.3, 10, () => card(ko, 788, 520, 440, 220, () => { text('OVER', 0, -72, { font: IF(900, 26), fill: TAN, ls: 6 }); text('50', -110, 6, { font: AF(92), fill: '#8f9bb8' }); C.fillStyle = RED; C.fillRect(-166, 2, 112, 8);
        poly([[-28, -8], [10, -8], [10, -26], [44, 4], [10, 34], [10, 16], [-28, 16]]); fillPath(AMB); text('46', 118, 6, { font: AF(104), fill: '#fff' }); text('4 OVER KAM', 0, 78, { font: IF(900, 25), fill: CR, ls: 2 }); }, { bg: PANEL, stroke: LINE, lw: 6 }));
    { const kw = ease('inOut', clamp((t - tJ + 0.15) / 0.5)), kf = ease('inOut', clamp((t - tF + 0.15) / 0.5)); runStrip(0, 1004, lerp(254, 237, kf), lerp(285, 276, kw), { a: fade(t, tH + 0.2, 0.3), hotFin: Math.sin(Math.PI * clamp((t - tF) / 0.4)) });
      if (t >= tJ) flash(t, tJ, 0.12, '255,200,200', 0.2); if (t >= tF) flash(t, tF, 0.12, '255,220,150', 0.25); }
    flash(t, 0.06, 0.2, '255,226,170', 0.6); header(); caption(3, t - 0.1, d - 0.1); },
  /* close on the batter under the lights, dust still in the air: the swing, the white ball gone into the night; the whole-innings count */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tS = VR(4, NP(4, 0.13)) + 0.05, tP = VR(4, NP(4, 0.62)) + 0.03, t4 = VR(4, 0.8), t6 = VR(4, 0.91), gy = 1196;
    C.fillStyle = grad(0, 0, 0, 1000, [[0, NIGHT], [1, DUSK2]]); C.fillRect(0, 0, 1080, 1920); floodlight(150, 250, 1.1, t, 1); floodlight(930, 250, 1.1, t, 1); crowd(720, 6, t, 21); C.fillStyle = TURF; C.fillRect(0, 980, 1080, 940); C.fillStyle = TURF2; C.fillRect(0, 1080, 1080, 120); C.fillStyle = TAN; C.fillRect(0, gy - 20, 1080, 140);
    FX.glow(330, 760, 520, '255,220,150', 0.16);
    const cyc = ((t - tS + 0.5) % 1.25 + 1.25) % 1.25, sw = t < tS - 0.5 ? 0 : clamp((cyc - 0.38) / 0.2);
    if (t >= tS - 0.5 && cyc > 0.5) { const k = (cyc - 0.5) / 0.75, n = Math.floor((t - tS + 0.5) / 1.25), ex = [1000, 880, 1060][n % 3], ey = [300, 240, 420][n % 3]; for (let j = 4; j >= 0; j--) { const kk = Math.max(0, k - j * 0.04); whiteBall(lerp(470, ex, kk), lerp(gy - 420, ey, ease('out', kk)), lerp(26, 10, kk), t * 14, j ? 0.14 : 1); } FX.sparks(t, { x: 470, y: gy - 420, t0: t - (cyc - 0.5), n: 14, seed: 30 + n }); }
    batterAt(t, 320, gy, 1.34, sw);
    sand(t, 0.14, 8);
    slam('KHEL LAUTA!', 540, 300, t, 0.06, 124, CR, { a: 1 - fade(t, tS - 0.15, 0.15) });
    const kp = pop(t, tS, 0.4); if (kp > 0) withT(() => { rr(-400, -84, 800, 168, 24); fillPath(PANEL, AMB, 6); text('SACHIN TENDULKAR', 0, -24, { font: AF(80), fill: '#fff' }); text('UMAR 24 · BHARAT', 0, 46, { font: IF(900, 30), fill: AMB, ls: 5 }); }, { x: 540, y: 316, s: kp });
    chip('POORI PAARI MEIN', 800, 478, { bg: CR, fg: G, font: IF(900, 27), h: 48, padX: 18, a: fade(t, tP, 0.2) });
    const row = (k, y, n, lab, r, hot) => card(k, 800, y, 440, 190, () => { text(String(n), -196, 8, { font: AF(128), fill: hot ? '#fff' : AMB, align: 'left' }); text(lab, 196, -44, { font: IF(900, 32), fill: hot ? '#fff' : CR, align: 'right', ls: 3 });
      for (let i = 0; i < n; i++) { const kk = pop(t, (hot ? t6 : t4) + 0.12 + i * 0.05, 0.25); if (kk > 0) whiteBall(196 - r - i * (r * 2 + 5), 34, r * Math.min(kk, 1.1), i); } }, { bg: hot ? RED : PANEL, stroke: hot ? CR : LINE, lw: 6 });
    row(pop(t, t4, 0.4), 620, 9, 'CHAUKE', 11, false); if (t >= t6) shake(t, t6, 0.3, 12, () => row(pop(t, t6, 0.4), 836, 5, 'CHHAKKE', 17, true));
    flash(t, 0.06, 0.16); flash(t, t6, 0.14, '255,220,150', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* the numbers: 143 off 131; the strip fills to 242, over the FINAL line and short of the JEET line */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tB = 0.08, t143 = VR(5, 0.19), tO = VR(5, NP(5, 0.3)) + 0.05, t242 = VR(5, 0.62), tP = VR(5, NP(5, 0.72)) + 0.05, tF = VR(5, NP(5, 0.86)) + 0.05;
    stripes(t * 14); tint('rgba(6,10,30,0.88)'); FX.glow(540, 420, 600, '61,155,230', 0.14); sand(t, 0.07, 11);
    const k1 = pop(t, t143, 0.4); if (k1 > 0) withT(() => { text('143', -260, 48, { font: AF(250), fill: AMB, align: 'left', shadow: ['rgba(0,0,0,0.5)', 22, 0, 10] }); }, { x: 420, y: 372, s: k1 }); chip('SACHIN TENDULKAR · 22 APRIL 1998', 540, 252, { bg: 'rgba(4,8,22,0.9)', fg: TAN, font: IF(900, 26), h: 46, padX: 18, a: fade(t, 0.2, 0.25) });
    const k2 = pop(t, tB, 0.4); card(k2, 800, 400, 340, 190, () => { text('131', 0, -14, { font: AF(112), fill: '#fff' }); text('GENDON MEIN', 0, 60, { font: IF(900, 27), fill: CR, ls: 3 }); }, { bg: INB2, stroke: CR, lw: 6 });
    const val = t < tO ? 0 : lerp(0, 242, ease('inOut', clamp((t - tO) / Math.max(0.6, t242 - tO)))), crossed = val >= 237;
    runStrip(val, 772, 237, 276, { a: fade(t, 0.3, 0.3), hotFin: t >= tP ? 0.6 + 0.4 * Math.sin((t - tP) * 9) : 0 });
    const ko = pop(t, t242, 0.4); if (ko > 0) shake(t, t242, 0.3, 10, () => withT(() => { rr(-330, -64, 660, 128, 22); fillPath(PANEL, RED, 6); text('SACHIN OUT · SCORE 242/5', 0, -18, { font: AF(50), fill: '#fff' }); text('c GILCHRIST b FLEMING', 0, 36, { font: IF(900, 25), fill: TAN, ls: 3 }); }, { x: 540, y: 962, s: ko }));
    const kp = pop(t, tP, 0.4); if (kp > 0) withT(() => chip('242 > 237', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 92, padX: 30 }), { x: 232, y: 1116, s: kp, r: -0.02 });
    if (t >= tF) shake(t, tF, 0.35, 14, () => stamp('BHARAT FINAL MEIN!', 706, 1118, t, tF, { col: '#fff', size: 64, r: -0.02, bg: INB2 }));
    flash(t, 0.08, 0.16); if (crossed) flash(t, tO + (t242 - tO) * 0.93, 0.14, '255,220,150', 0.3); flash(t, tF, 0.16, '190,220,255', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* two front pages, two days apart: the night India lost and went through; the birthday final */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tM = VR(6, NP(6, 0.17)) + 0.05, tD = VR(6, NP(6, 0.37)) + 0.04, tH = VR(6, 0.7), tC = VR(6, NP(6, 0.86)) + 0.05;
    stripes(t * 16, true); tint('rgba(8,12,34,0.86)'); FX.glow(540, 620, 640, '255,183,3', 0.12 * fade(t, tD, 0.3));
    C.save(); C.translate(290, 500); C.scale(0.56, 0.56); C.translate(-290, -500); paper(t, 0.06, { x: 290, y: 500, mast: 'KAHANI TIMES', date: 'SHARJAH · 22 APRIL 1998', head: ['MATCH HAARE,', 'FINAL MEIN'], sub: 'BHARAT 250/5 · 46 OVER', hsize: 112, rot: -0.04, w: 820, from: -1 }); C.restore();
    const km = pop(t, tM, 0.4); if (km > 0) shake(t, tM, 0.3, 8, () => withT(() => { rr(-232, -58, 464, 116, 20); fillPath(INB2, AMB, 6); text('MAN OF THE MATCH', 0, -18, { font: IF(900, 28), fill: AMB, ls: 3 }); text('SACHIN · 143', 0, 26, { font: AF(46), fill: '#fff' }); }, { x: 290, y: 772, s: km, r: -0.015 }));
    if (t >= tD) { const k = pop(t, tD, 0.4); withT(() => chip('2 DIN BAAD', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 72, padX: 24 }), { x: 540, y: 286, s: k });
      C.save(); C.translate(790, 520); C.scale(0.56, 0.56); C.translate(-790, -520); paper(t, tD + 0.1, { x: 790, y: 520, mast: 'KAHANI TIMES', date: 'SHARJAH · 24 APRIL 1998 · FINAL', head: ['25va JANMDIN', t >= tH ? 'PHIR SHATAK' : ''], sub: t >= tH ? 'SACHIN 134 · 131 GEND' : '', hsize: 112, rot: 0.04, w: 820, from: 1 }); C.restore(); }
    const kc = pop(t, tC, 0.45); if (kc > 0) { shake(t, tC, 0.35, 12, () => withT(() => { rr(-450, -82, 900, 164, 26); fillPath(PANEL, AMB, 7); trophy(-350, 34, 0.6); text('BHARAT CHAMPION!', 60, -22, { font: AF(84), fill: AMB }); text('6 WICKET SE JEET · AUS 272/9 · BHARAT 275/4', 60, 46, { font: IF(900, 24), fill: CR, ls: 1 }); }, { x: 540, y: 968, s: kc })); FX.confetti(t, { t0: tC, n: 110, seed: 4 }); }
    flash(t, tD, 0.14, '255,240,210', 0.35); flash(t, tC, 0.18, '255,220,150', 0.4); header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, with three of his innings this channel has checked; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = 0.12, tO = Math.min(VR(7, 0.08), tEnd - 1.9);
    stripes(t * 18); tint('rgba(8,12,34,0.84)'); FX.glow(540, 620, 620, '255,183,3', 0.14); sand(t, 0.06, 14);
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('SACHIN KI', 0, -110, { font: AF(96), fill: CR }); text('SABSE MAHAAN', 0, 4, { font: AF(124), fill: AMB, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }); text('ODI PAARI?', 0, 124, { font: AF(124), fill: '#fff' }); }, { x: 540, y: 430, s: kq });
    [['143', 'SHARJAH 1998', INB2], ['134', 'FINAL 1998', AUD], ['200*', 'GWALIOR 2010', DRED]].forEach(([n, lab, bg], i) => { const k = pop(t, tO + i * 0.22, 0.35); card(k, 204 + i * 336, 770, 310, 190, () => { text(n, 0, -18, { font: AF(96), fill: '#fff' }); text(lab, 0, 58, { font: IF(900, 25), fill: AMB, ls: 2 }); }, { bg, stroke: CR, lw: 5 }); });
    chip('…YA KOI AUR? COMMENT MEIN BATAIYE', 540, 930, { bg: CR, fg: G, font: IF(900, 30), h: 56, padX: 22, a: fade(t, tO + 0.8, 0.25) }); flash(t, tQ, 0.16, '255,220,150', 0.35); },
    { q: 'SACHIN KI SABSE MAHAAN PAARI?', next: 'AFGHANISTAN' }),
};
window.drawCover = () => { C.fillStyle = grad(0, 0, 0, 1920, [[0, NIGHT], [0.5, DUSK2], [1, '#6a3e22']]); C.fillRect(0, 0, 1080, 1920); floodlight(130, 760, 1.2, 0, 1); floodlight(950, 760, 1.2, 0, 1); FX.glow(540, 1280, 760, '255,190,110', 0.3);
  sand(0.7, 0.5, 3); C.fillStyle = grad(0, 0, 0, 760, [[0, 'rgba(8,13,32,0.72)'], [1, 'rgba(8,13,32,0)']]); C.fillRect(0, 0, 1080, 760);
  text('DESERT', 540, 300, { font: AF(270), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] }); text('STORM', 540, 556, { font: AF(270), fill: '#fff', shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] });
  rr(60, 706, 960, 150, 26); fillPath(RED); text('RET KI AANDHI… AUR SACHIN', 540, 786, { font: AF(88), fill: '#fff' });
  chip('SHARJAH · 22 APRIL 1998', 540, 926, { bg: CR, fg: G, font: IF(900, 44), h: 84 });
  { C.fillStyle = 'rgba(31,106,68,0.85)'; C.fillRect(0, 1560, 1080, 360); batterAt(0.9, 470, 1640, 1.42, 1); whiteBall(880, 1040, 30, 0.6); for (let j = 1; j < 5; j++) whiteBall(880 - j * 44, 1040 + j * 40, 30 - j * 3, 0, 0.14); }
  withT(() => { rr(-170, -110, 340, 220, 24); fillPath(AMB, '#fff', 7); text('143', 0, -18, { font: AF(150), fill: G }); text('131 GEND', 0, 72, { font: IF(900, 34), fill: G, ls: 3 }); }, { x: 852, y: 1330, r: 0.035 });
  withT(() => { rr(-150, -70, 300, 140, 22); fillPath('rgba(8,13,32,0.94)', AMB, 6); text('BHARAT v', 0, -24, { font: AF(46), fill: '#fff' }); text('AUSTRALIA', 0, 30, { font: AF(46), fill: AMB }); }, { x: 186, y: 1062, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
