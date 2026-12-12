/* CRICKET KAHANI — Aakhri Gend: Gautam Gambhir's 97 in the 2011 World Cup final (India v Sri Lanka, Wankhede Stadium, Mumbai, 2 April 2011). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const INB = '#1e73c9', INL = '#58a6f0', SLB = '#16307f', SLY = '#f2c230', DARK = '#0a1512', LINE = '#2b3d36', NGR = '#1d6b3c', NGR2 = '#1a6035', NPITCH = '#cdb27c';
/* stylised figures in plain team colours (a drawing choice): India in blue, Sri Lanka in dark blue; no badges or logos */
const inBat = (name, skin, height) => kitOf(INB, null, { name, height, skin, hair: { style: 'short', color: '#15100b' } });
const GAM = inBat('Gambhir', '#b8835c', 428), KOH = inBat('Kohli', '#ba8660', 440), DHO = inBat('Dhoni', '#aa774f', 452), SEH = inBat('Sehwag', '#bd8a62', 432), SAC = inBat('Tendulkar', '#b78158', 406);
const slF = (name, o = {}) => kitOf(SLB, null, Object.assign({ name, height: 440, skin: '#8a5a3c', hair: { style: 'short', color: '#17100b' } }, o));
const MAL = slF('Malinga', { hair: { style: 'bigcurls', color: '#2b1b10', color2: '#d9a93e' } }), PER = slF('Perera', { height: 454 }), KEEP = kitOf(SLB, SLB, { name: 'Keeper', height: 424, skin: '#8a5a3c', hair: { style: 'short', color: '#17100b' } });

/* ---------- this episode's own drawing ---------- */
function oval(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.3)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function skyNight(t, seed = 1) { C.fillStyle = grad(0, 0, 0, 1000, [[0, '#040b1d'], [1, '#0d2c3c']]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 46; i++) { const x = hash(i * 7 + seed) * 1080, y = hash(i * 13 + seed * 3) * 470; C.fillStyle = `rgba(255,255,255,${0.2 + 0.5 * hash(i + seed) * (0.6 + 0.4 * Math.sin(t * 2 + i))})`; C.fillRect(x, y, 3, 3); } }
/* camera flashes in the stands */
function twinkle(t, y0, rows, seed = 1, n = 9) { for (let i = 0; i < n; i++) { const f = Math.floor(t * 7 + i * 3.3), u = (t * 7 + i * 3.3) % 1; if (hash(f * 5 + i + seed) < 0.55) continue; FX.glow(hash(f + i * 9 + seed) * 1080, y0 + hash(f * 3 + i) * rows * 40, 26, '255,255,255', 0.8 * (1 - u)); } }
/* Wankhede under lights, side on: towers, a dark crowd with camera flashes, plain boards, grass and the pitch strip. flip mirrors the furniture */
function nightSide(t, { y0 = 600, rows = 5, gy = 1090, seed = 7, flip = false } = {}) { skyNight(t, seed);
  floodlight(flip ? 930 : 150, y0 - 330, 0.9, t, 1); floodlight(flip ? 250 : 830, y0 - 250, 0.62, t, 1);
  C.fillStyle = '#10262f'; C.beginPath(); C.moveTo(0, y0 - 64); C.lineTo(1080, y0 - 92); C.lineTo(1080, y0 - 40); C.lineTo(0, y0 - 30); C.closePath(); C.fill();
  C.fillStyle = '#0a1d24'; C.fillRect(0, y0 - 34, 1080, rows * 40 + 50); crowd(y0, rows, t, seed); twinkle(t, y0, rows, seed); const by = y0 + rows * 40 + 8;
  [INB, '#e9e3cf', SLB, '#e9e3cf', '#c98a2e', '#e9e3cf'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, by, 180, 28); }); C.fillStyle = 'rgba(0,0,0,0.25)'; C.fillRect(0, by, 1080, 28);
  C.fillStyle = NGR; C.fillRect(0, by + 28, 1080, 1920 - by - 28); for (let i = 0; i < 14; i++) if (i % 2) { C.fillStyle = NGR2; C.fillRect(0, by + 28 + i * 56, 1080, 56); }
  C.fillStyle = NPITCH; C.fillRect(0, gy, 1080, 116); C.fillStyle = 'rgba(255,255,255,0.8)'; C.fillRect(0, gy + 2, 1080, 3); FX.glow(540, gy - 100, 700, '255,244,214', 0.1); }
/* the ground from high behind the batting end */
function nightWide(t, { y0 = 720, rows = 6, seed = 12 } = {}) { skyNight(t, seed); floodlight(150, y0 - 500, 1.0, t, 1); floodlight(930, y0 - 500, 1.0, t, 1);
  C.fillStyle = '#10262f'; C.beginPath(); C.moveTo(0, y0 - 70); C.quadraticCurveTo(540, y0 - 130, 1080, y0 - 70); C.lineTo(1080, y0 - 30); C.lineTo(0, y0 - 30); C.closePath(); C.fill();
  C.fillStyle = '#0a1d24'; C.fillRect(0, y0 - 34, 1080, rows * 40 + 50); crowd(y0, rows, t, seed); twinkle(t, y0, rows, seed, 12); const gy = y0 + rows * 40 + 8;
  [INB, '#e9e3cf', SLB, '#e9e3cf', '#c98a2e', '#e9e3cf'].forEach((c, i) => { C.fillStyle = c; C.fillRect(i * 180, gy, 180, 24); }); C.fillStyle = 'rgba(0,0,0,0.25)'; C.fillRect(0, gy, 1080, 24);
  C.fillStyle = NGR; C.fillRect(0, gy + 24, 1080, 1920 - gy - 24); for (let i = 0; i < 12; i++) if (i % 2) { C.fillStyle = NGR2; C.fillRect(0, gy + 24 + i * 62, 1080, 62); }
  C.beginPath(); C.moveTo(492, gy + 70); C.lineTo(588, gy + 70); C.lineTo(676, gy + 520); C.lineTo(404, gy + 520); C.closePath(); fillPath(NPITCH); stumps(t, 1e9, 529, gy + 78, 0.2); FX.glow(540, gy + 200, 760, '255,244,214', 0.1); return gy; }
/* batting helmet, side on: dir 1 = facing right, -1 = facing left */
function helm(hx, hy, r, dir, col = INB) { C.save(); C.translate(hx, hy); C.scale(dir, 1); const dk = shade(col, -0.45);
  C.beginPath(); C.ellipse(-r * 0.04, -r * 0.16, r * 1.14, r * 1.02, 0, Math.PI, TAU); C.closePath(); fillPath(col, dk, 4);
  rr(-r * 1.16, -r * 0.3, r * 0.6, r * 0.66, r * 0.22); fillPath(col, dk, 4);
  C.beginPath(); C.moveTo(r * 0.3, -r * 0.3); C.lineTo(r * 1.5, -r * 0.24); C.lineTo(r * 1.46, -r * 0.1); C.lineTo(r * 0.3, -r * 0.14); C.closePath(); fillPath(dk);
  C.strokeStyle = '#dfe5ea'; C.lineWidth = Math.max(3, r * 0.07); C.lineCap = 'round'; for (const k of [0.12, 0.42, 0.72]) { C.beginPath(); C.moveTo(r * 0.3, r * k); C.quadraticCurveTo(r * 0.9, r * (k + 0.06), r * 1.24, r * k); C.stroke(); }
  C.beginPath(); C.moveTo(r * 1.24, -r * 0.1); C.lineTo(r * 1.24, r * 0.76); C.stroke(); C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-r * 0.3, -r * 0.72, r * 0.34, r * 0.12, -0.3, 0, TAU); C.fill(); C.restore(); }
/* helmet seen from the front (for the close-ups): dome, peak and a light grille that leaves the face readable */
function helmFront(hx, hy, r, col = INB) { C.save(); C.translate(hx, hy); const dk = shade(col, -0.45);
  C.beginPath(); C.ellipse(0, -r * 0.22, r * 1.16, r * 1.02, 0, Math.PI, TAU); C.closePath(); fillPath(col, dk, 5);
  for (const d of [-1, 1]) { rr(d > 0 ? r * 0.86 : -r * 1.2, -r * 0.34, r * 0.34, r * 0.86, r * 0.14); fillPath(col, dk, 4); }
  C.beginPath(); C.moveTo(-r * 1.2, -r * 0.3); C.quadraticCurveTo(0, -r * 0.66, r * 1.2, -r * 0.3); C.lineTo(r * 1.12, -r * 0.16); C.quadraticCurveTo(0, -r * 0.5, -r * 1.12, -r * 0.16); C.closePath(); fillPath(dk);
  C.strokeStyle = '#dfe5ea'; C.lineWidth = Math.max(3, r * 0.055); C.lineCap = 'round'; for (const k of [0.34, 0.6, 0.86]) { C.beginPath(); C.moveTo(-r * 0.92, r * (k - 0.08)); C.quadraticCurveTo(0, r * (k + 0.1), r * 0.92, r * (k - 0.08)); C.stroke(); }
  C.fillStyle = 'rgba(255,255,255,0.28)'; C.beginPath(); C.ellipse(-r * 0.42, -r * 0.8, r * 0.36, r * 0.12, -0.35, 0, TAU); C.fill(); C.restore(); }
function headAt(spec, p, x, gy, sc) { const [hx, hy] = jointPos(spec, p, x, gy, sc, 'head'); return [hx, hy, solve(spec, p).hr * sc]; }
/* a batter in the stance, with bat and helmet. sw = swing through, lift = backlift, step = stride forward (legs) */
function striker(spec, t, x, gy, sc, { sw = 0, lift = 0.25, yaw = -1.25, col = INB, expr = null, beaten = 0, step = 0, droop = 0 } = {}) { const p = battingPose(t, sw, beaten, yaw), dir = yaw > 0 ? 1 : -1; if (expr) p.face.expr = expr;
  if (step) { p.legL.sw += 0.5 * Math.sin(step * Math.PI * 3); p.legR.sw -= 0.4 * Math.sin(step * Math.PI * 3); p.lean += 0.1 * Math.sin(step * Math.PI); } if (droop) { p.head.pitch = 0.35 * droop; p.lean = lerp(p.lean, 0.02, droop); p.armL.sw = p.armR.sw = lerp(p.armL.sw, 0.15, droop); }
  drawChar(spec, p, x, gy, sc, { t }); const [bx, by] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(bx, by, dir * (-0.35 + 1.35 * lift - 2.3 * sw) * (1 - droop) + dir * 0.15 * droop, sc * 1.05); const H = headAt(spec, p, x, gy, sc); helm(H[0], H[1], H[2], dir, col); return H; }
/* a low, slinging arm for the fast bowler */
function slingPose(t, k, yaw) { const p = bowlPose(t, k, yaw), e = ease('inOut', clamp((k - 0.55) / 0.45)); p.armR.ab -= 0.85 * e; p.lean += 0.06 * e; p.face.expr = 'determined'; return p; }
function plateName(name, role, x, y, k, col) { if (k <= 0) return; withT(() => { chip(name, 0, -30, { bg: col, font: AF(40), h: 64, padX: 24 }); chip(role, 0, 30, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 42, padX: 16 }); }, { x, y, s: k }); }
function arrow(x, y, w, col = AMB) { C.save(); C.translate(x, y); C.strokeStyle = col; C.lineWidth = 9; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-w / 2, 0); C.lineTo(w / 2, 0); C.moveTo(w / 2 - 16, -15); C.lineTo(w / 2, 0); C.lineTo(w / 2 - 16, 15); C.stroke(); C.restore(); }
function pulse(x, y, t, t0, col = '255,220,150', sz = 110) { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; circle(x, y, 20 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 8; C.stroke(); }
function jolt(t, t0, d, amt, fn) { const u = t - t0, k = u > 0 && u < d ? 1 - u / d : 0; C.save(); C.translate(540 + (hash(t * 99 | 0) - 0.5) * amt * k, 960 + (hash(t * 77 | 0) - 0.5) * amt * k); C.scale(1 + 0.03 * k, 1 + 0.03 * k); C.translate(-540, -960); fn(); C.restore(); }
function flight(pos, u, r, t, n = 5) { for (let j = n; j >= 1; j--) { const q = pos(Math.max(0, u - j * 0.04)); C.globalAlpha = 0.12; ball(q[0], q[1], q[2] || r, { col: '#f4f1e8', seam: '#9aa3a8' }); } C.globalAlpha = 1; const q = pos(u); ball(q[0], q[1], q[2] || r, { rot: t * 26, col: '#f4f1e8', seam: '#9aa3a8' }); return q; }
/* the wicket strip across the top of the action scenes: over, scorecard line, score */
function wicketStrip(t, t0, over, line, score, { y = 330, hot = false } = {}) { card(pop(t, t0, 0.4), 540, y, 960, 150, () => { text(over, -452, -34, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text(score, 452, -34, { font: AF(46), fill: hot ? AMB : CR, align: 'right' }); C.fillStyle = LINE; C.fillRect(-452, 2, 904, 3); text(line, 0, 40, { font: IF(800, 29), fill: CR, maxW: 900 }); }, { bg: 'rgba(8,18,14,0.94)', stroke: hot ? AMB : LINE, lw: 6 }); }
function statTile(x, y, big, lab, k, { w = 440, h = 230, col = AMB, stroke = LINE } = {}) { card(k, x, y, w, h, () => { text(big, 0, -h * 0.11, { font: AF(h * 0.62), fill: col }); text(lab, 0, h * 0.33, { font: IF(900, 31), fill: CR, ls: 1 }); }, { bg: DARK, stroke, lw: 6 }); }
/* the road to a hundred: a bar that fills to v out of 100 */
function centuryBar(x, y, w, v, k, { out = false } = {}) { const h = 44; rr(x - w / 2, y - h / 2, w, h, 12); fillPath('#16241d', LINE, 4); const fw = (w - 8) * (v / 100) * ease('out', clamp(k)); rr(x - w / 2 + 4, y - h / 2 + 4, Math.max(8, fw), h - 8, 9); fillPath(out ? RED : AMB);
  C.fillStyle = out ? 'rgba(179,32,42,0.35)' : 'rgba(255,183,3,0.22)'; C.fillRect(x - w / 2 + 4 + (w - 8) * 0.97, y - h / 2 + 4, (w - 8) * 0.03, h - 8); for (const m of [50, 100]) { const mx = x - w / 2 + 4 + (w - 8) * m / 100; C.fillStyle = CR; C.fillRect(mx - 2, y - h / 2 - 10, 3, h + 20); text(String(m), mx, y + h / 2 + 28, { font: IF(900, 22), fill: TAN }); } }
/* small rocket burst for the celebration */
function firework(t, t0, x, y, col, seed) { const u = t - t0; if (u < 0 || u > 1.5) return; const k = ease('out', clamp(u / 0.9)), a = clamp(1.6 - u * 1.2); C.save(); C.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const an = i / 26 * TAU + hash(i + seed) * 0.3, d = (120 + 110 * hash(i * 3 + seed)) * k; C.fillStyle = `rgba(${col},${a})`; circle(x + Math.cos(an) * d, y + Math.sin(an) * d + 60 * u * u, 7 * (1 - 0.5 * k)); C.fill(); } C.restore(); FX.glow(x, y, 200, col, 0.25 * a); }

const DRAW_FN = {
  /* hook: the six everyone remembers… and the 97 before it */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, 0.635), tS = 0.75; const gy = nightWide(t, { y0: 600, rows: 6, seed: 12 });
    /* the batter, and the ball sailing into the stands */
    const bx = 600, by = gy + 330, sw = clamp((t - (tS - 0.16)) / 0.22); oval(bx, by + 6, 120); striker(DHO, t, bx, by, 1.2, { yaw: 1.25, lift: 0.4, sw });
    const p0 = [bx + 120, by - 330], p1 = [980, 640], u = clamp((t - tS) / 1.5), pos = q => [lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q) - Math.sin(q * Math.PI) * 250, lerp(22, 10, q)];
    if (t >= tS) { C.save(); C.setLineDash([12, 13]); C.strokeStyle = 'rgba(255,255,255,0.85)'; C.lineWidth = 5; C.beginPath(); for (let i = 0; i <= 24; i++) { const q = pos(u * i / 24); i ? C.lineTo(q[0], q[1]) : C.moveTo(q[0], q[1]); } C.stroke(); C.restore();
      const q = pos(u); FX.glow(q[0], q[1], 90, '255,240,200', 0.5); if (u < 1) flight(pos, u, 18, t, 5); else { pulse(p1[0], p1[1], t, tS + 1.5, '255,183,3', 150); FX.sparks(t, { x: p1[0], y: p1[1], t0: tS + 1.5, n: 30 }); } }
    if (t >= tS && t < tS + 0.4) FX.impactStar(t, { x: p0[0], y: p0[1], t0: tS, size: 0.4, word: '' });
    const a0 = 1 - fade(t, tB - 0.12, 0.2);
    if (a0 > 0) { C.save(); C.globalAlpha = a0; jolt(t, 0.05, 0.3, 12, () => { const k = pop(t, 0.05, 0.4); if (k > 0) withT(() => { rr(-400, -110, 800, 220, 28); fillPath(RED, '#fff', 6); text('2011 FINAL', 0, 8, { font: AF(150), fill: '#fff' }); }, { x: 540, y: 300, s: k }); });
      chip('WORLD CUP · WANKHEDE, MUMBAI', 540, 452, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 27), h: 54, a: fade(t, 0.35) });
      const k2 = pop(t, tS + 0.35, 0.4); if (k2 > 0) withT(() => { chip('DHONI KA CHHAKKA', 0, -40, { bg: CR, fg: G, font: AF(56), h: 88, padX: 28 }); chip('SABKO YAAD HAI', 0, 44, { bg: AMB, fg: G, font: AF(42), h: 68, padX: 26 }); }, { x: 292, y: 610, s: k2, r: -0.03 }); C.restore(); }
    /* …but the 97? */
    const kb = fade(t, tB - 0.12, 0.22); if (kb > 0) { tint(`rgba(3,10,26,${0.86 * kb})`); FX.glow(540, 760, 620, '30,115,201', 0.4 * kb);
      chip('PAR USSE PEHLE KE…', 540, 380, { bg: CR, fg: G, font: AF(56), h: 90, padX: 34, a: fade(t, tB - 0.05, 0.2) });
      jolt(t, tB + 0.25, 0.35, 18, () => { const k = t - (tB + 0.25); if (k > 0) { const s = 1 + 1.4 * (1 - ease('expoOut', k / 0.35)); withT(() => { text('97', 0, 0, { font: AF(500), fill: AMB, shadow: 'rgba(0,0,0,0.5)' }); }, { x: 540, y: 740, s, a: clamp(k / 0.12) }); } });
      const kq = pop(t, tB + 0.6, 0.4); if (kq > 0) withT(() => chip('RUN… YAAD HAIN?', 0, 0, { bg: RED, fg: '#fff', font: AF(74), h: 116, padX: 40 }), { x: 540, y: 1090, s: kq, r: -0.03 }); }
    flash(t, 0.05, 0.2); flash(t, tS, 0.14, '255,255,255', 0.45); flash(t, tB + 0.25, 0.2); caption(0, t - 0.5, d - 0.5); },
  /* scoreboard: the date, Sri Lanka's 274, Jayawardene's hundred, the target */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tA = VR(1, 0.29), tJ = VR(1, 0.5), tB = VR(1, 0.756); stripes(t * 26); tint('rgba(3,10,28,0.62)'); FX.glow(540, 700, 700, '22,48,127', 0.5);
    dateCard('2 APRIL 2011', 'WANKHEDE STADIUM, MUMBAI', 'WORLD CUP FINAL · DAY-NIGHT', t, { y: 350, t0: 0.1, t1: 0.5, size: 118 });
    board('PEHLI PARI · 50 OVER', [['SRI LANKA', '274/6', { t0: tA + 0.1, col: CR, vsize: 84 }], ['MAHELA JAYAWARDENE', '103*', { t0: tJ, col: SLY, lsize: 34, vsize: 76 }]], t, tA - 0.2, { y: 600, w: 940, rowH: 122 });
    chip('88 GEND · 13 CHAUKE · NAABAAD', 540, 996, { bg: SLB, fg: '#fff', font: IF(800, 27), h: 54, a: fade(t, tJ + 0.4) });
    jolt(t, tB, 0.3, 12, () => card(pop(t, tB, 0.45), 540, 1110, 940, 140, () => { text('BHARAT KO CHAHIYE', -430, 4, { font: AF(52), fill: CR, align: 'left' }); text('275', 430, 6, { font: AF(112), fill: AMB, align: 'right' }); }, { bg: DARK, stroke: AMB, lw: 7 }));
    flash(t, tB, 0.18, '255,220,150', 0.35); header(); caption(1, t - 0.1, d - 0.1); },
  /* side on, under lights: Sehwag lbw second ball, then Tendulkar caught behind. 31 for 2 */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tA = VR(2, 0.364), tB = VR(2, 0.765), tH1 = VR(2, 0.2), tR1 = tH1 - 0.4, tSw = tA - 0.08, tE2 = VR(2, 0.6), tR2 = tE2 - 0.4, tK2 = tE2 + 0.2, gy = 1090, sc = 0.9, bx = 716, second = t >= tSw;
    const tR = second ? tR2 : tR1, run0 = second ? tSw : 0.05;
    jolt(t, second ? tK2 : tH1, 0.3, 14, () => { nightSide(t, { gy, y0: 600, seed: 5 });
      /* keeper standing back, stumps, batter */
      const kp = crouch(t, -1.2, 6); if (second && t > tK2) { kp.armL.sw = kp.armR.sw = 1.25; kp.armL.el = kp.armR.el = 0.2; kp.legL.kn = kp.legR.kn = 0.3; kp.lean = -0.1; kp.face.expr = 'happy'; } oval(996, gy + 6, 86); drawChar(KEEP, kp, 996, gy, 0.86, { t }); const [gx, gyy] = jointPos(KEEP, kp, 996, gy, 0.86, 'wriL'); circle(gx - 8, gyy, 21); fillPath('#c9772f', '#7c4718', 4);
      stumps(t, 1e9, 840, gy + 6, 0.6); oval(bx, gy + 6, 100);
      const swk = second ? clamp((t - (tE2 - 0.14)) / 0.18) * 0.8 : clamp((t - (tH1 - 0.1)) / 0.2) * 0.3; striker(second ? SAC : SEH, t, bx, gy, sc, { lift: 0.3 + 0.07 * Math.sin(t * 3), sw: swk, expr: (second ? t > tK2 : t > tH1) ? 'sad' : null, beaten: !second && t > tH1 ? 1 : 0 });
      /* the bowler runs in and slings it */
      const kr = clamp((t - run0) / (tR - run0)), mx = lerp(50, 226, ease('inOut', kr)); oval(mx, gy + 6, 100); let p; if (t < tR + 0.45) p = slingPose(t, kr, 1.25); else { p = MOVES.idle(t, { seed: 4 }); p.yaw = 1.2; p.face.expr = 'determined'; }
      drawChar(MAL, p, mx, gy, 0.94, { t }); if (t < tR) { const [hx, hy] = jointPos(MAL, p, mx, gy, 0.94, 'wriR'); ball(hx + 6, hy + 4, 15, { col: '#f4f1e8', seam: '#9aa3a8' }); }
      const rel = [mx + 96, gy - 318];
      if (!second) { const pad = [bx - 62, gy - 92], bnc = [560, gy - 2], kb = 0.62; if (t >= tR && t < tH1) flight(q => q < kb ? [lerp(rel[0], bnc[0], q / kb), lerp(rel[1], bnc[1], (q / kb) ** 1.3)] : [lerp(bnc[0], pad[0], (q - kb) / (1 - kb)), lerp(bnc[1], pad[1], (q - kb) / (1 - kb))], (t - tR) / (tH1 - tR), 16, t);
        if (t >= tH1) { if (t < tH1 + 0.5) FX.impactStar(t, { x: pad[0], y: pad[1], t0: tH1, size: 0.4, word: '' }); pulse(pad[0], pad[1], t, tH1, '255,90,90', 130); const u = clamp((t - tH1) / 0.5); if (u < 1) flight(q => [lerp(pad[0], pad[0] - 110, q), lerp(pad[1], gy - 6, ease('in', q))], u, 16, t, 2); } }
      else { const edge = [bx - 84, gy - 176], glove = [gx - 8, gyy]; if (t >= tR && t < tE2) flight(q => [lerp(rel[0], edge[0], q), lerp(rel[1], edge[1], q ** 1.15)], (t - tR) / (tE2 - tR), 16, t);
        if (t >= tE2 && t < tK2) flight(q => [lerp(edge[0], glove[0], q), lerp(edge[1], glove[1], q) - Math.sin(q * Math.PI) * 26], (t - tE2) / (tK2 - tE2), 16, t, 3);
        if (t >= tE2 && t < tE2 + 0.35) FX.impactStar(t, { x: edge[0], y: edge[1], t0: tE2, size: 0.26, word: '' }); if (t >= tK2) { ball(glove[0], glove[1] - 4, 14, { col: '#f4f1e8', seam: '#9aa3a8' }); pulse(glove[0], glove[1], t, tK2, '255,183,3', 110); } } });
    if (!second) wicketStrip(t, 0.1, '0.2 OVER · PARI KI DOOSRI GEND', t >= tH1 ? 'V SEHWAG   lbw b MALINGA   0' : 'BHARAT KA JAWAB SHURU · TARGET 275', t >= tH1 ? 'BHARAT 0/1' : 'BHARAT 0/0', { hot: t >= tH1 });
    else wicketStrip(t, -1, t >= tK2 ? '6.1 OVER' : '0.2 OVER · PARI KI DOOSRI GEND', t >= tK2 ? 'SR TENDULKAR   c SANGAKKARA b MALINGA   18' : 'V SEHWAG   lbw b MALINGA   0', t >= tK2 ? 'BHARAT 31/2' : 'BHARAT 0/1', { hot: t >= tK2 });
    const a0 = 1 - fade(t, tB - 0.1, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      plateName('LASITH MALINGA', 'SRI LANKA · TEZ GENDBAAZ', 250, 566, pop(t, 0.25, 0.35) * (1 - fade(t, tH1 - 0.1, 0.15)), SLB);
      plateName(second ? 'SACHIN TENDULKAR' : 'VIRENDER SEHWAG', second ? 'BHARAT · 18 RUN' : 'BHARAT · OPENER', 700, 566, pop(t, second ? tSw + 0.1 : 0.4, 0.35) * (second ? 1 - fade(t, tK2 + 0.5, 0.15) : 1 - fade(t, tSw - 0.25, 0.15)), INB);
      jolt(t, tH1, 0.3, 12, () => { if (!second) stamp('LBW!', 452, 724, t, tH1, { col: '#fff', size: 124, r: -0.05, bg: RED }); });
      jolt(t, tK2, 0.3, 12, () => { if (second) stamp('CATCH OUT!', 452, 724, t, tK2, { col: '#fff', size: 94, r: -0.04, bg: RED }); }); C.restore(); }
    /* the score */
    const kb2 = fade(t, tB - 0.1, 0.22); if (kb2 > 0) { tint(`rgba(3,10,26,${0.82 * kb2})`); wicketStrip(t, -1, '6.1 OVER', 'SR TENDULKAR   c SANGAKKARA b MALINGA   18', 'BHARAT 31/2', { hot: true });
      jolt(t, tB + 0.05, 0.3, 14, () => { const k = pop(t, tB + 0.05, 0.45); if (k > 0) withT(() => { text('31', -40, 0, { font: AF(330), fill: CR, align: 'right', shadow: 'rgba(0,0,0,0.4)' }); text('/2', -20, 0, { font: AF(330), fill: RED, align: 'left', shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 700, s: k }); });
      chip('SEHWAG 0 · TENDULKAR 18', 540, 920, { bg: CR, fg: G, font: AF(48), h: 80, padX: 30, a: fade(t, tB + 0.35) }); chip('AB BHI CHAHIYE 244 RUN', 540, 1016, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 30), h: 60, a: fade(t, tB + 0.6) }); }
    flash(t, tH1, 0.2, '255,235,235', 0.7); flash(t, tSw, 0.2, '255,255,255', 0.6); flash(t, tK2, 0.16, '255,220,150', 0.4); flash(t, tB + 0.05, 0.16); header(); caption(2, t - 0.1, d - 0.1); },
  /* close-up: Gambhir at the crease; the 83 with Kohli */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tA = VR(3, 0.351); stripes(t * 24, true); tint('rgba(3,12,34,0.6)'); FX.glow(360, 820, 640, '30,115,201', 0.55); FX.speedLines(t, { cx: 360, cy: 800, n: 36, a: 0.06, inner: 480 });
    C.save(); C.beginPath(); C.rect(0, 0, 1080, 1262); C.clip();
    /* Kohli, a step behind */
    const kk = pop(t, tA + 0.05, 0.45); if (kk > 0) { const sc2 = 1.62, g2 = groundForHead(KOH, 830, sc2) + (1 - kk) * 500, p2 = MOVES.idle(t, { seed: 5 }); p2.yaw = -0.3; p2.face.expr = 'happy'; p2.armR.sw = 0.25; p2.armR.el = 0.5; p2.handR = 'fist'; drawChar(KOH, p2, 812, g2, sc2, { t }); const [bx, by] = jointPos(KOH, p2, 812, g2, sc2, 'wriR'); bat(bx, by, 0.35, sc2 * 1.0); const H2 = headAt(KOH, p2, 812, g2, sc2); helmFront(H2[0], H2[1], H2[2]); }
    /* Gambhir, front on, bat grounded */
    const sc = 2.2, gy = groundForHead(GAM, 760, sc), p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.18; p.face.expr = 'determined'; p.armR.sw = 0.3; p.armR.el = 0.55; p.handR = 'fist'; p.armL.ab = 0.2; drawChar(GAM, p, 350, gy, sc, { t });
    const [wx, wy] = jointPos(GAM, p, 350, gy, sc, 'wriR'); bat(wx, wy, -0.28, sc * 1.0); const H = headAt(GAM, p, 350, gy, sc); helmFront(H[0], H[1], H[2]); C.restore();
    const k0 = pop(t, 0.1, 0.4); if (k0 > 0) withT(() => { chip('GAUTAM GAMBHIR', 0, -36, { bg: INB, font: AF(76), h: 110, padX: 36 }); chip('NUMBER 3 · CREASE PAR', 0, 52, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 27), h: 52, padX: 20 }); }, { x: 540, y: 330, s: k0 });
    jolt(t, tA + 0.3, 0.25, 8, () => card(pop(t, tA + 0.3, 0.45), 540, 540, 960, 170, () => { text('TEESRA WICKET', -448, -40, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text('GAMBHIR + KOHLI', -448, 22, { font: AF(60), fill: CR, align: 'left' });
      text(count(83, (t - tA - 0.4) / 0.9), 330, 4, { font: AF(140), fill: AMB, align: 'right' }); text('RUN', 346, -26, { font: AF(46), fill: CR, align: 'left' }); text('93 GEND', 346, 30, { font: IF(900, 24), fill: TAN, align: 'left', ls: 1 }); }, { bg: DARK, stroke: AMB, lw: 7 }));
    plateName('VIRAT KOHLI', '35 RUN (49 GEND)', 812, 1010, pop(t, tA + 0.55, 0.35), INB);
    const ks = pop(t, tA + 1.0, 0.4); if (ks > 0) withT(() => { chip('31/2', -130, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(50), h: 78, padX: 26 }); arrow(0, 2, 56); chip('114/3', 136, 0, { bg: AMB, fg: G, font: AF(50), h: 78, padX: 26 }); }, { x: 790, y: 1130, s: ks });
    flash(t, 0.05, 0.18); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map: Dhoni walks in ahead of Yuvraj; the 109 with Gambhir */
  s4: t => { const S = TL.shot('s4'), d = S.dur, t1 = VR(4, 0.2), tA = VR(4, 0.546), cx = 540, cy = 800; nightSky('#06131f'); FX.glow(540, 800, 760, '30,115,201', 0.22);
    groundTop(cx, cy, 420, 300, { pl: 250, pw: 66 }); for (const [fx, fy] of [[-250, -150], [230, -180], [-330, 40], [320, 70], [-180, 200], [170, 215]]) dot(cx + fx, cy + fy, SLB, { r: 13, ring: SLY });
    dot(cx + 44, cy - 150, SLB, { r: 13, ring: SLY });
    /* the two batters run between the wickets once the stand begins */
    const run = t > tA ? (t - tA) / 0.62 : 0, ph = Math.floor(run), fr = ease('inOut', clamp((run - ph) / 0.7)), v = t > tA ? (ph % 2 ? 1 - 2 * fr : -1 + 2 * fr) : -1, ya = cy + v * 88, yb = cy - v * 88; const kd = pop(t, t1 + 0.5, 0.4);
    C.save(); C.setLineDash([8, 9]); C.strokeStyle = 'rgba(255,255,255,0.55)'; C.lineWidth = 4; for (const dx of [-22, 22]) { C.beginPath(); C.moveTo(cx + dx, cy - 88); C.lineTo(cx + dx, cy + 88); C.stroke(); } C.restore();
    dot(cx - 22, ya, INB, { r: 19, ring: '#fff' }); chip('GAMBHIR', cx - 118, ya, { bg: INB, fg: '#fff', font: IF(900, 22), h: 40, padX: 14 });
    if (kd > 0) withT(() => { dot(0, 0, INL, { r: 19, ring: AMB }); chip('DHONI', 92, 0, { bg: AMB, fg: G, font: IF(900, 22), h: 40, padX: 14 }); }, { x: cx + 22, y: yb, s: kd });
    /* the batting order: the swap */
    const sw = ease('inOut', clamp((t - t1) / 0.55)), yU = lerp(40, -40, sw), yD = lerp(-40, 40, sw);
    card(pop(t, 0.1, 0.4), 540, 350, 960, 230, () => { C.fillStyle = LINE; C.fillRect(-250, -2, 700, 3); text('BATTING', -448, -30, { font: IF(900, 24), fill: TAN, align: 'left', ls: 3 }); text('ORDER', -448, 6, { font: IF(900, 24), fill: TAN, align: 'left', ls: 3 }); text('114/3', -448, 62, { font: AF(46), fill: CR, align: 'left' });
      text('NO. 5', -240, -40, { font: AF(44), fill: AMB, align: 'left' }); text('NO. 6', -240, 40, { font: AF(44), fill: TAN, align: 'left' });
      withT(() => { rr(-10, -32, 470, 64, 14); fillPath(sw > 0.5 ? AMB : '#16241d', sw > 0.5 ? '#fff' : LINE, 4); text('MS DHONI  (CAPTAIN)', 225, 3, { font: AF(40), fill: sw > 0.5 ? G : CR }); }, { x: -20, y: yU });
      withT(() => { rr(-10, -32, 470, 64, 14); fillPath('#16241d', LINE, 4); text('YUVRAJ SINGH', 225, 3, { font: AF(40), fill: sw > 0.5 ? TAN : CR }); }, { x: -20, y: yD }); }, { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
    const ku = pop(t, t1 + 0.5, 0.4) * (1 - fade(t, tA + 0.1, 0.2)); if (ku > 0) withT(() => chip('YUVRAJ SE PEHLE KHUD UTRE', 0, 0, { bg: CR, fg: G, font: AF(46), h: 78, padX: 28 }), { x: 540, y: 536, s: ku, r: -0.02 });
    /* the stand */
    jolt(t, tA + 0.15, 0.25, 8, () => card(pop(t, tA + 0.15, 0.45), 540, 1064, 960, 170, () => { text('CHAUTHA WICKET', -448, -40, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text('GAMBHIR + DHONI', -448, 22, { font: AF(60), fill: CR, align: 'left' });
      text(count(109, (t - tA - 0.25) / 1.1), 320, 4, { font: AF(140), fill: AMB, align: 'right' }); text('RUN', 336, -26, { font: AF(46), fill: CR, align: 'left' }); text('118 GEND', 336, 30, { font: IF(900, 24), fill: TAN, align: 'left', ls: 1 }); }, { bg: DARK, stroke: AMB, lw: 7 }));
    const ks = pop(t, tA + 0.9, 0.4); if (ks > 0) withT(() => { chip('114', -136, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(46), h: 72, padX: 24 }); arrow(0, 2, 52); chip('223', 136, 0, { bg: AMB, fg: G, font: AF(46), h: 72, padX: 24 }); }, { x: 540, y: 536, s: ks });
    flash(t, t1, 0.14, '255,255,255', 0.3); flash(t, tA + 0.15, 0.16, '255,220,150', 0.3); header(); caption(4, t - 0.1, d - 0.1); },
  /* three short of the hundred: the charge, and Perera hits the stumps */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tA = VR(5, 0.194), tB = VR(5, 0.457), tC = VR(5, 0.726), tH = VR(5, 0.6), tR = tH - 0.44, tGo = tR - 0.3, gy = 1090, sc = 0.94, out = t >= tH;
    jolt(t, tH, 0.4, 18, () => { nightSide(t, { gy, y0: 600, seed: 21 });
      stumps(t, tH, 846, gy + 6, 0.62);
      const kgo = clamp((t - tGo) / (tH - 0.04 - tGo)), bx = lerp(716, 590, ease('inOut', kgo)), swk = clamp((t - (tH - 0.2)) / 0.2), dr = out ? fade(t, tH + 0.25, 0.5) : 0;
      oval(bx, gy + 6, 104); striker(GAM, t, bx, gy, sc, { lift: 0.32 + 0.08 * Math.sin(t * 3), sw: swk * (1 - dr), step: kgo > 0 && kgo < 1 ? kgo : 0, expr: out ? 'sad' : 'determined', droop: dr });
      const run0 = tA + 0.1, kr = clamp((t - run0) / (tR - run0)), mx = lerp(40, 220, ease('inOut', kr)); oval(mx, gy + 6, 100); let p;
      if (t < run0) { p = MOVES.idle(t, { seed: 4 }); p.yaw = 1.2; p.face.expr = 'determined'; p.armR.sw = 0.9; p.armR.el = 1.6; p.handR = 'fist'; } else if (t < tH + 0.1) p = bowlPose(t, kr, 1.25); else { p = MOVES.celebrate(t - tH, { yaw: 0.6 }); p.face.expr = 'happy'; }
      drawChar(PER, p, mx, gy, 0.96, { t }); if (t < tR) { const [hx, hy] = jointPos(PER, p, mx, gy, 0.96, 'wriR'); ball(hx + 6, hy + 4, 15, { col: '#f4f1e8', seam: '#9aa3a8' }); }
      const rel = [mx + 96, gy - 340], bnc = [520, gy - 2], end = [866, gy - 120], kb = 0.5;
      if (t >= tR && t < tH) flight(q => q < kb ? [lerp(rel[0], bnc[0], q / kb), lerp(rel[1], bnc[1], (q / kb) ** 1.3)] : [lerp(bnc[0], end[0], (q - kb) / (1 - kb)), lerp(bnc[1], end[1], (q - kb) / (1 - kb))], (t - tR) / (tH - tR), 16, t);
      if (out) { if (t < tH + 0.6) FX.impactStar(t, { x: 880, y: gy - 130, t0: tH, size: 0.5, word: '' }); pulse(880, gy - 130, t, tH, '255,90,90', 170); FX.dust(t, { x: 866, y: gy + 6, t0: tH, n: 10, size: 0.5 }); } });
    /* the road to the hundred */
    card(pop(t, 0.1, 0.4), 540, 350, 960, 230, () => { text('GAUTAM GAMBHIR', -448, -72, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text(out ? 'b PERERA' : 'NAABAAD', 448, -72, { font: IF(900, 25), fill: out ? '#ff8a8a' : AMB, align: 'right', ls: 3 });
      text('97', -448, 12, { font: AF(120), fill: out ? '#ff8a8a' : AMB, align: 'left' }); centuryBar(150, 0, 560, 97, (t - 0.3) / 0.9, { out }); }, { bg: 'rgba(8,18,14,0.95)', stroke: out ? RED : AMB, lw: 6 });
    const a0 = 1 - fade(t, tC - 0.1, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0;
      const k1 = pop(t, 0.45, 0.4) * (1 - fade(t, tB - 0.1, 0.2)); if (k1 > 0) withT(() => chip('SHATAK SE SIRF 3 RUN DOOR', 0, 0, { bg: CR, fg: G, font: AF(52), h: 86, padX: 30 }), { x: 540, y: 530, s: k1, r: -0.02 });
      plateName('THISARA PERERA', 'SRI LANKA · GENDBAAZ', 250, 640, pop(t, tA + 0.2, 0.35) * (1 - fade(t, tH - 0.1, 0.15)), SLB);
      const k2 = pop(t, tGo, 0.3) * (1 - fade(t, tH, 0.12)); if (k2 > 0) withT(() => chip('AAGE BADHKAR…', 0, 0, { bg: AMB, fg: G, font: AF(48), h: 78, padX: 26 }), { x: 640, y: 640, s: k2, r: 0.03 });
      jolt(t, tH, 0.35, 16, () => stamp('BOWLED!', 470, 572, t, tH, { col: '#fff', size: 128, r: -0.05, bg: RED })); C.restore(); }
    /* 97 off 122 */
    const kc = fade(t, tC - 0.1, 0.22); if (kc > 0) { tint(`rgba(3,10,26,${0.84 * kc})`); card(1, 540, 350, 960, 230, () => { text('GAUTAM GAMBHIR', -448, -72, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text('b PERERA', 448, -72, { font: IF(900, 25), fill: '#ff8a8a', align: 'right', ls: 3 }); text('97', -448, 12, { font: AF(120), fill: '#ff8a8a', align: 'left' }); centuryBar(150, 0, 560, 97, 1, { out: true }); }, { bg: 'rgba(8,18,14,0.95)', stroke: RED, lw: 6 });
      statTile(290, 650, '97', 'RUN', pop(t, tC, 0.4), { stroke: AMB }); statTile(790, 650, '122', 'GEND', pop(t, tC + 0.45, 0.4), { col: CR });
      chip('9 CHAUKE · SHATAK SE 3 RUN DOOR', 540, 846, { bg: RED, fg: '#fff', font: AF(42), h: 72, padX: 26, a: fade(t, tC + 0.8) }); chip('BHARAT 223/4 · 41.2 OVER', 540, 940, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 30), h: 60, a: fade(t, tC + 1.05) }); }
    flash(t, tH, 0.22, '255,235,235', 0.8); flash(t, tC, 0.16); header(); caption(5, t - 0.1, d - 0.1); },
  /* 52 to win; Dhoni's six; the World Cup after 28 years */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tA = VR(6, 0.264), tS = VR(6, 0.43), t91 = VR(6, 0.58), tB = VR(6, 0.704); const gy = nightWide(t, { y0: 580, rows: 6, seed: 31 });
    const bx = 470, by = gy + 320, sw = clamp((t - (tS - 0.16)) / 0.22), fin = t > tS + 0.5; oval(bx, by + 6, 120);
    if (!fin) striker(DHO, t, bx, by, 1.2, { yaw: 1.25, lift: 0.4, sw }); else { const p = MOVES.idle(t, { seed: 3 }); p.yaw = 1.0; p.face.expr = 'happy'; p.armR.ab = 0.5; p.armR.sw = 0.5; p.armR.el = 0.3; p.handR = 'fist'; drawChar(DHO, p, bx, by, 1.2, { t }); const [wx, wy] = jointPos(DHO, p, bx, by, 1.2, 'wriR'); bat(wx, wy, 2.3, 1.26); const H = headAt(DHO, p, bx, by, 1.2); helm(H[0], H[1], H[2], 1); }
    const p0 = [bx + 120, by - 330], p1 = [930, 650], u = clamp((t - tS) / 1.1), pos = q => [lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q) - Math.sin(q * Math.PI) * 250, lerp(22, 10, q)];
    if (t >= tS && t < tB + 0.3) { C.save(); C.setLineDash([12, 13]); C.strokeStyle = 'rgba(255,255,255,0.85)'; C.lineWidth = 5; C.beginPath(); for (let i = 0; i <= 24; i++) { const q = pos(u * i / 24); i ? C.lineTo(q[0], q[1]) : C.moveTo(q[0], q[1]); } C.stroke(); C.restore();
      if (u < 1) { const q = pos(u); FX.glow(q[0], q[1], 90, '255,240,200', 0.5); flight(pos, u, 18, t, 5); } else { pulse(p1[0], p1[1], t, tS + 1.1, '255,183,3', 170); FX.sparks(t, { x: p1[0], y: p1[1], t0: tS + 1.1, n: 34 }); } }
    if (t >= tS && t < tS + 0.4) FX.impactStar(t, { x: p0[0], y: p0[1], t0: tS, size: 0.45, word: '' });
    [[0.2, 230, 470, '255,183,3', 1], [0.55, 830, 450, '120,190,255', 2], [0.9, 530, 430, '255,255,255', 3], [1.3, 300, 500, '255,140,90', 4], [1.7, 770, 480, '255,183,3', 5], [2.1, 540, 450, '120,190,255', 6]].forEach(([dt, x, y, c, sd]) => firework(t, tS + 1.2 + dt, x, y, c, sd));
    /* what was left when Gambhir fell */
    const a0 = 1 - fade(t, tA + 0.35, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0; card(pop(t, 0.08, 0.4), 540, 320, 960, 110, () => { text('GAMBHIR OUT · 41.2 OVER', -448, 4, { font: IF(900, 28), fill: TAN, align: 'left', ls: 2 }); text('BHARAT 223/4', 448, 4, { font: AF(52), fill: CR, align: 'right' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: LINE, lw: 6 });
      jolt(t, 0.3, 0.25, 8, () => { statTile(290, 492, '52', 'RUN CHAHIYE', pop(t, 0.3, 0.4), { stroke: AMB, h: 200 }); statTile(790, 492, '52', 'GEND BAAQI', pop(t, 0.55, 0.4), { col: CR, h: 200 }); }); C.restore(); }
    const a1 = fade(t, tA + 0.4, 0.2) * (1 - fade(t, tB - 0.1, 0.2)); if (a1 > 0) { C.save(); C.globalAlpha = a1; card(1, 540, 320, 960, 110, () => { text('48.2 OVER · KULASEKARA KI GEND', -448, 4, { font: IF(900, 27), fill: TAN, align: 'left', ls: 1 }); text(t >= tS + 0.3 ? 'BHARAT 277/4' : 'BHARAT 271/4', 448, 4, { font: AF(52), fill: t >= tS + 0.3 ? AMB : CR, align: 'right' }); }, { bg: 'rgba(8,18,14,0.95)', stroke: t >= tS + 0.3 ? AMB : LINE, lw: 6 });
      jolt(t, tS + 0.2, 0.3, 14, () => stamp('CHHAKKA!', 330, 506, t, tS + 0.2, { col: '#fff', size: 124, r: -0.05, bg: RED }));
      const k9 = pop(t, t91, 0.4); if (k9 > 0) withT(() => { chip('MS DHONI', 0, -44, { bg: INB, font: AF(58), h: 88, padX: 30 }); chip('NAABAAD 91 · 79 GEND', 0, 36, { bg: AMB, fg: G, font: AF(42), h: 68, padX: 26 }); }, { x: 790, y: 930, s: k9 }); C.restore(); }
    /* the Cup */
    const kb = fade(t, tB - 0.1, 0.22); if (kb > 0) { tint(`rgba(3,10,26,${0.84 * kb})`); FX.glow(540, 470, 520, '255,200,90', 0.35 * kb); const kt = pop(t, tB, 0.5); if (kt > 0) trophy(540, 500 + (1 - kt) * 60, 1.75 * kt);
      jolt(t, tB + 0.3, 0.3, 12, () => { const k = pop(t, tB + 0.3, 0.45); if (k > 0) withT(() => { text('28 SAAL BAAD', 0, 0, { font: AF(136), fill: CR, shadow: 'rgba(0,0,0,0.4)' }); text('WORLD CUP BHARAT KA!', 0, 122, { font: AF(96), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 738, s: k }); });
      chip('BHARAT 6 WICKET SE JEETA · 10 GEND BAAQI', 540, 964, { bg: INB, fg: '#fff', font: IF(900, 29), h: 60, a: fade(t, tB + 0.7) }); chip('PLAYER OF THE MATCH: MS DHONI 91*', 540, 1046, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 28), h: 58, a: fade(t, tB + 0.95) }); FX.confetti(t, { t0: tB + 0.2, n: 110 }); }
    flash(t, tS, 0.16, '255,255,255', 0.5); flash(t, tB, 0.2, '255,220,150', 0.4); header(); caption(6, t - 0.1, d - 0.1); },
  /* the front page: two finals, top scorer in both; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, cutK = S.cut ?? 0.69, at = f => va + (tEnd - va) * (f / cutK), t07 = at(0.02), t11 = at(0.3), tQ = at(0.395); stripes(t * 26); tint('rgba(3,10,30,0.58)'); FX.glow(540, 560, 640, '30,115,201', 0.3);
    paper(t, 0.05, { y: 448, mast: 'KAHANI TIMES', date: 'DO FINAL · EK NAAM', head: ['DO FINAL, DONON MEIN', 'BHARAT KE TOP SCORER'], sub: 'GAUTAM GAMBHIR', hsize: 62, rot: -0.02, w: 900 });
    const fin = (x, yr, ev, sc, balls, pom, k, hot) => card(k, x, 838, 458, 250, () => { text(yr, -206, -76, { font: AF(66), fill: hot ? AMB : CR, align: 'left' }); text(ev, 206, -86, { font: IF(900, 20), fill: TAN, align: 'right', ls: 1 }); text('FINAL', 206, -58, { font: IF(900, 20), fill: TAN, align: 'right', ls: 3 }); C.fillStyle = LINE; C.fillRect(-206, -34, 412, 3);
      text(sc, -206, 28, { font: AF(108), fill: hot ? AMB : CR, align: 'left' }); text('RUN', 30, 12, { font: AF(40), fill: CR, align: 'left' }); text(balls, 30, 52, { font: IF(900, 22), fill: TAN, align: 'left' }); text('PLAYER OF THE MATCH: ' + pom, 0, 100, { font: IF(800, 19), fill: TAN }); }, { bg: DARK, stroke: hot ? AMB : LINE, lw: 6 });
    jolt(t, t07 + 1.0, 0.2, 8, () => fin(290, '2007', 'T20 WORLD CUP', '75', '54 GEND', 'IRFAN PATHAN', pop(t, t07 + 1.0, 0.45), false)); jolt(t, t07 + 1.9, 0.2, 8, () => fin(790, '2011', 'WORLD CUP', '97', '122 GEND', 'MS DHONI', pop(t, t07 + 1.9, 0.45), true));
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('2011 KA HERO KAUN?', 0, 0, { bg: CR, fg: G, font: AF(60), h: 92, padX: 34 }), { x: 540, y: 1040, s: kq, r: -0.02 }); },
    { q: '2011 KA HERO KAUN?', next: 'ROHIT SHARMA KE 264' }),
};
window.drawCover = () => { coverBase('2011 FINAL', 'GAMBHIR KE 97', 'WORLD CUP FINAL · WANKHEDE', { s1: 124, s2: 124, band: RED, c1: '#fff', c2: AMB });
  FX.glow(560, 1180, 760, '30,115,201', 0.55); FX.speedLines(0, { cx: 560, cy: 1160, n: 40, a: 0.09, inner: 470 });
  text('97', 800, 900, { font: AF(430), fill: 'rgba(255,183,3,0.92)', shadow: 'rgba(0,0,0,0.45)' });
  const sc = 2.5, gy = groundForHead(GAM, 960, sc), p = MOVES.idle(0.4, { seed: 2 }); p.yaw = 0.2; p.face.expr = 'determined'; p.armR.sw = 0.3; p.armR.el = 0.55; p.handR = 'fist'; p.armL.ab = 0.2;
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1640); C.clip(); drawChar(GAM, p, 380, gy, sc, { t: 0.4 }); const [wx, wy] = jointPos(GAM, p, 380, gy, sc, 'wriR'); bat(wx, wy, -0.28, sc); const H = headAt(GAM, p, 380, gy, sc); helmFront(H[0], H[1], H[2]); C.restore();
  withT(() => chip('122 GEND', 0, 0, { bg: CR, fg: G, font: AF(60), h: 96, padX: 30 }), { x: 810, y: 1150, r: 0.03 });
  withT(() => chip('CHHAKKE SE PEHLE KI KAHANI', 0, 0, { bg: RED, font: AF(62), h: 108, padX: 32 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
