/* CRICKET KAHANI — Underdog: the Netherlands beat England at Lord's off the last ball (World Twenty20 opener, 5 June 2009). Vertical 1080x1920. */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const ORA = '#F26A1B', ORA2 = '#b9480a', NAVY = '#1d3266', NAVY2 = '#12214a';
/* stylised figures: the Netherlands in orange, England in dark blue (a drawing choice, not a claim about the shirts worn that day) */
const DUTCH = o => kitOf(ORA, ORA, Object.assign({ skin: '#e3b48f', hair: { style: 'short', color: '#5a3b22' } }, o));
const DEG = DUTCH({ name: 'deGrooth', height: 440 });
const SCH = DUTCH({ name: 'Schiferli', height: 452, hair: { style: 'short', color: '#3a2a1a' } });
const TEN = DUTCH({ name: 'tenDoeschate', height: 438, skin: '#dba781', hair: { style: 'short', color: '#6b4a2a' } });
const BROAD = kitOf(NAVY, null, { name: 'Broad', height: 478, skin: '#ecc3a2', hair: { style: 'short', color: '#d9b76a' } });

/* ---------- this episode's own drawing ---------- */
function groundShadow(x, y, w) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, y, w, w * 0.12, 0, 0, TAU); C.fill(); }
function skyShade() { C.fillStyle = grad(0, 0, 0, 520, [[0, 'rgba(5,14,30,0.55)'], [1, 'rgba(5,14,30,0)']]); C.fillRect(0, 0, 1080, 520); }
function arrow(x0, y0, x1, y1, col, lw = 10, a = 1) { if (a <= 0) return; const an = Math.atan2(y1 - y0, x1 - x0); C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0, y0); C.lineTo(x1 - Math.cos(an) * lw * 1.6, y1 - Math.sin(an) * lw * 1.6); C.stroke();
  withT(() => { poly([[0, 0], [-lw * 2.8, -lw * 1.6], [-lw * 2.8, lw * 1.6]]); fillPath(col); }, { x: x1, y: y1, r: an }); C.restore(); }
function cross(x, y, s, k, col = RED) { if (k <= 0) return; withT(() => { C.strokeStyle = '#fff'; C.lineWidth = s * 0.5; C.lineCap = 'round'; C.beginPath(); C.moveTo(-s, -s); C.lineTo(s, s); C.moveTo(s, -s); C.lineTo(-s, s); C.stroke(); C.strokeStyle = col; C.lineWidth = s * 0.28; C.stroke(); }, { x, y, s: k }); }
function tick(x, y, s, k, col = '#2fbf71') { if (k <= 0) return; withT(() => { C.strokeStyle = col; C.lineWidth = s * 0.3; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-s, 0); C.lineTo(-s * 0.3, s * 0.7); C.lineTo(s, -s * 0.7); C.stroke(); }, { x, y, s: k }); }
/* a cold, grey London evening under floodlights */
function duskSky() { C.fillStyle = grad(0, 0, 0, 1000, [[0, '#222e4a'], [0.55, '#5e6784'], [1, '#aa9fa6']]); C.fillRect(0, 0, 1080, 1920); }
function duskCrowd(y0, rows, t, seed) { dayCrowd(y0, rows, t, seed, 1, ['#c9a27a', '#e8e1d0', '#3b6b8a', '#9b3a3a', '#f08a3c', '#2e4f8a', '#d9c27a']); C.fillStyle = 'rgba(14,22,46,0.4)'; C.fillRect(0, y0 - 30, 1080, rows * 40 + 40); }
function duskWide(t, { rows = 5, y0 = 700, seed = 5 } = {}) { duskSky(); floodlight(170, y0 - 460, 1.0, t, 1); floodlight(910, y0 - 460, 1.0, t, 1); duskCrowd(y0, rows, t, seed);
  const gy = y0 + rows * 40 + 20; C.fillStyle = '#2a7340'; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 9; i++) if (i % 2) { C.fillStyle = '#266a3a'; C.fillRect(0, gy + i * 64, 1080, 64); }
  C.beginPath(); C.moveTo(480, gy); C.lineTo(600, gy); C.lineTo(690, gy + 480); C.lineTo(390, gy + 480); C.closePath(); fillPath('#cdb47e'); return gy; }
function duskSide(t, { rows = 5, y0 = 600, seed = 7, gy = 1120 } = {}) { duskSky(); floodlight(150, 120, 0.9, t, 1); floodlight(930, 120, 0.9, t, 1); duskCrowd(y0, rows, t, seed); field(gy, y0 + rows * 40 + 10); C.fillStyle = 'rgba(14,22,46,0.12)'; C.fillRect(0, y0 + rows * 40 + 10, 1080, 1920); }
/* the six balls of the last over: marks = text per ball ('' = not bowled yet), bad = balls that carry a red cross */
function overRow(y, marks, t, t0s, { r = 30, gap = 92, cur = -1, bad = [] } = {}) { for (let i = 0; i < 6; i++) { const x = 540 + (i - 2.5) * gap, on = marks[i] && t >= (t0s[i] ?? 0), k = on ? pop(t, t0s[i] ?? 0, 0.3) : 0;
  circle(x, y, r); fillPath(on ? CR : 'rgba(5,24,17,0.85)', i === cur ? AMB : 'rgba(244,236,216,0.55)', i === cur ? 6 : 3);
  if (i === cur && !on) { C.globalAlpha = 0.5 + 0.5 * Math.sin(t * 8); circle(x, y, r + 9); C.strokeStyle = AMB; C.lineWidth = 3; C.stroke(); C.globalAlpha = 1; }
  if (k > 0) withT(() => text(marks[i], 0, 3, { font: AF(r * 1.15), fill: G }), { x, y, s: k }); if (on && bad.includes(i)) cross(x + r * 0.75, y - r * 0.75, 9, k); } }
function needBox(y, runs, balls, k, { w = 820 } = {}) { if (k <= 0) return; withT(() => { rr(-w / 2, -72, w, 144, 22); fillPath('#0b1410', '#2a3a33', 6); text('NETHERLANDS KO CHAHIYE', -w / 2 + 34, -40, { font: IF(800, 25), fill: TAN, align: 'left', ls: 2 });
  text(runs + ' RUN', -w / 2 + 34, 22, { font: AF(82), fill: AMB, align: 'left' }); text(balls + ' GEND MEIN', w / 2 - 34, 22, { font: AF(60), fill: CR, align: 'right' }); }, { x: 540, y, s: k }); }
function nameTag(str, x, y, a = 1, bg = 'rgba(5,24,17,0.9)', fg = CR) { chip(str, x, y, { bg, fg, font: IF(900, 23), h: 42, padX: 18, a }); }
/* a batter with the bat in his hands; sw 0..1 = the swing */
function batter(spec, t, x, gy, sc, sw, yaw, lift = 0) { const p = battingPose(t, sw, 0, yaw), dir = yaw > 0 ? 1 : -1; drawChar(spec, p, x, gy, sc, { t }); const [hx, hy] = jointPos(spec, p, x, gy, sc, 'wriR');
  bat(hx, hy, dir * (-0.35 + 1.2 * lift - 2.3 * sw), sc * 1.05); return [hx, hy]; }

const DRAW_FN = {
  /* hook: the result first */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tN = VR(0, 0.37), tL = VR(0, 0.74); stripes(t * 30); tint('rgba(4,20,14,0.5)'); FX.speedLines(t, { cx: 540, cy: 960, n: 44, a: 0.1, inner: 430 });
    const kb = pop(t, 0.03, 0.35); if (kb > 0) withT(() => { rr(-250, -60, 500, 120, 22); fillPath(CR); text("LORD'S MEIN", 0, 6, { font: AF(82), fill: G }); }, { x: 540, y: 252, s: kb });
    const k2 = pop(t, 0.3, 0.4); if (k2 > 0) withT(() => { text('ENGLAND', 0, -70, { font: AF(150), fill: '#fff' }); text('HAAR GAYA!', 0, 74, { font: AF(150), fill: AMB }); }, { x: 540, y: 474, s: k2 });
    const kn = fade(t, tN, 0.25); FX.glow(540, 1000, 520, '242,106,27', 0.22 * kn);
    if (kn > 0) { C.save(); C.globalAlpha = kn; groundShadow(170, 1200, 100); groundShadow(910, 1200, 100); drawChar(DEG, MOVES.celebrate(t - tN, { yaw: 0.25 }), 170, 1195, 0.72, { t }); drawChar(SCH, MOVES.celebrate(t - tN + 0.45, { yaw: -0.25 }), 910, 1195, 0.72, { t }); C.restore(); }
    shake(t, tN, 0.3, 12, () => stamp('…NETHERLANDS SE!', 540, 694, t, tN, { col: '#fff', size: 90, r: -0.04, bg: ORA }));
    const kl = pop(t, tL - 0.25, 0.4); if (kl > 0) ball(540, 912, 74 * kl, { rot: t * 3 });
    stamp('AAKHRI GEND PAR!', 540, 1092, t, tL, { col: G, size: 66, r: 0.03, bg: AMB }); flash(t, tN, 0.22); flash(t, tL, 0.16, '255,220,150', 0.4); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: where and when */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tT = VR(1, 0.26), tV = VR(1, 0.6), tN = VR(1, 0.86); duskWide(t, { rows: 5, y0: 700, seed: 5 }); skyShade(); FX.rain(t, { n: 70, a: 0.12, len: 22, speed: 900, seed: 4 });
    dateCard('5 JUNE 2009', "LORD'S · LONDON", '', t, { y: 350, t0: 0.12, t1: 0.75, size: 120 });
    const kt = pop(t, tT, 0.4); if (kt > 0) withT(() => chip('T20 WORLD CUP · PEHLA MATCH', 0, 0, { bg: RED, font: AF(46), h: 80, padX: 30 }), { x: 540, y: 632, s: kt });
    const ke = pop(t, tV, 0.4), kd = pop(t, tN, 0.4);
    if (ke > 0) { withT(() => chip('ENGLAND', 0, 0, { bg: NAVY, font: AF(58), h: 96, padX: 34 }), { x: 226, y: 1030, s: ke }); chip('MEZBAAN', 226, 950, { bg: CR, fg: G, font: IF(900, 24), h: 42, a: fade(t, tV + 0.15) }); text('vs', 410, 1032, { font: AF(50), fill: CR, a: fade(t, tV + 0.2) }); }
    if (kd > 0) withT(() => chip('NETHERLANDS', 0, 0, { bg: ORA, font: AF(58), h: 96, padX: 34 }), { x: 724, y: 1030, s: kd });
    chip('TOSS: NETHERLANDS · PEHLE FIELDING', 540, 1150, { bg: 'rgba(5,24,17,0.9)', fg: TAN, font: IF(800, 27), h: 52, a: fade(t, tN + 0.45) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* scoreboard: England's innings, and the zero */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tW = VR(2, 0.37), tZ = VR(2, 0.82); stripes(t * 30); tint('rgba(4,20,14,0.5)');
    shake(t, tZ, 0.3, 14, () => { board('ENGLAND KI PAARI · 20 OVER', [['SCORE', '162/5', { t0: VR(2, 0.08), vsize: 78 }], ['LUKE WRIGHT', '71 (49)', { col: CR, t0: tW }], ['RAVI BOPARA', '46 (34)', { col: CR, t0: tW + 0.4 }], ['PEHLE WICKET KI SAJHEDARI', '102', { col: CR, t0: tW + 0.8, lsize: 31 }]], t, 0.12, { y: 240, rowH: 98, w: 900 });
      const kc = pop(t, VR(2, 0.62), 0.4); if (kc > 0) withT(() => { rr(-450, -190, 900, 380, 26); fillPath('#0b1410', t > tZ ? RED : '#2a3a33', 8); text('CHHAKKE', -400, -128, { font: IF(800, 34), fill: AMB, align: 'left', ls: 4 });
        for (let i = 0; i < 3; i++) { const bx = -300 + i * 150, by = 26; ball(bx, by, 52, { rot: 0.4 + i, a: t > tZ ? 0.35 : 1 }); text('6', bx, by + 4, { font: AF(56), fill: '#fff', a: t > tZ ? 0.4 : 1, stroke: 'rgba(0,0,0,0.5)', lw: 6 }); cross(bx, by, 40, pop(t, tZ + i * 0.09, 0.25)); }
        const kz = pop(t, tZ, 0.4); if (kz > 0) withT(() => text('0', 0, 0, { font: AF(300), fill: AMB }), { x: 290, y: 18, s: kz }); else text('?', 290, 18, { font: AF(220), fill: 'rgba(244,236,216,0.35)' });
        text('POORI PAARI MEIN EK BHI CHHAKKA NAHIN', 0, 148, { font: IF(900, 30), fill: CR, a: fade(t, tZ + 0.2) }); }, { x: 540, y: 982, s: kc }); });
    flash(t, tZ, 0.2); header(); caption(2, t - 0.1, d - 0.1); },
  /* character close-up: Tom de Grooth */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tP = VR(3, 0.1), tC = VR(3, 0.22), tE = VR(3, 0.58), tO = VR(3, 0.69), gy = 1110, per = 1.2, hit = 0.5; duskSide(t, { gy, y0: 580, seed: 12 }); skyShade();
    const live = t > 0.25 && t < tO + 0.2, ph = live ? ((t - 0.25) % per) / per : 0, lift = live ? clamp((ph - 0.12) / 0.2) * (1 - clamp((ph - hit + 0.08) / 0.08)) : 0, sw = live ? clamp((ph - hit + 0.08) / 0.14) * (1 - clamp((ph - 0.86) / 0.14)) : 0;
    groundShadow(330, gy + 4, 160); batter(DEG, t, 330, gy, 1.12, sw, 1.25, lift);
    if (live) { const cx = 470, cy = gy - 250; if (ph < hit) { const u = ph / hit, x = lerp(1160, cx, u), y = lerp(gy - 420, cy, u) - Math.sin(u * Math.PI) * -60; ball(x, y, 22, { rot: t * 20 }); }
      else { const u = (ph - hit) / (1 - hit), x = lerp(cx, 1180, ease('out', u)), y = cy - 620 * ease('out', u) + 120 * u * u; for (let j = 3; j >= 1; j--) { const q = Math.max(0, u - j * 0.03); C.globalAlpha = 0.12; ball(lerp(cx, 1180, ease('out', q)), cy - 620 * ease('out', q) + 120 * q * q, 22); } C.globalAlpha = 1; ball(x, y, 22, { rot: t * 20 }); if (u < 0.12) FX.glow(cx, cy, 120, '255,230,160', 0.6 * (1 - u / 0.12)); } }
    plate('TOM DE GROOTH', 'NETHERLANDS · MAN OF THE MATCH', ORA, 330, pop(t, tP, 0.45));
    const kk = clamp((t - tC) / (tE - tC)), kc = pop(t, tC - 0.2, 0.4), done = kk >= 1;
    card(kc, 812, 760, 400, 360, () => { text('RUN', 0, -144, { font: IF(800, 30), fill: TAN, ls: 4 }); text(count(49, kk), 0, -30, { font: AF(150), fill: AMB }); C.fillStyle = '#22322b'; C.fillRect(-150, 66, 300, 3); text(count(30, kk) + ' GEND', 0, 118, { font: AF(62), fill: CR }); }, { bg: '#0b1410', stroke: done ? AMB : '#2a3a33', lw: 7 });
    const ko = pop(t, tO, 0.4); if (ko > 0) withT(() => chip('TARGET 163 · MATCH AAKHRI OVER TAK!', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 76, padX: 28 }), { x: 540, y: 474, s: ko });
    if (done) flash(t, tE, 0.18, '255,220,150', 0.35); header(); caption(3, t - 0.1, d - 0.1); },
  /* pitch map: the last over, ball by ball */
  s4: t => { const S = TL.shot('s4'), d = S.dur, t7 = VR(4, 0.45), B = [VR(4, 0.6), VR(4, 0.73), VR(4, 0.86)], cx = 540, cy = 742, pl = 250; stripes(t * 22, true); tint('rgba(4,20,14,0.5)');
    chip('AAKHRI OVER · GENDBAAZ STUART BROAD', 540, 250, { bg: RED, font: AF(42), h: 78, a: fade(t, 0.08) });
    const nb = B.filter(x => t >= x + 0.45).length; needBox(408, 7 - nb, 6 - nb, pop(t, t7 - 0.25, 0.4)); if (t > t7) B.forEach(x => flash(t, x + 0.45, 0.12, '255,220,150', 0.25));
    groundTop(cx, cy, 440, 226, { pl, pw: 62 });
    [[250, 640], [820, 650], [200, 800], [880, 820], [400, 560], [700, 920], [330, 900], [760, 590]].forEach(([x, y]) => dot(x, y, NAVY, { r: 13, ring: 'rgba(255,255,255,0.8)' }));
    /* the two batters cross for a single on each ball */
    const cur = B.findIndex(x => t >= x && t < x + 0.9), u = cur >= 0 ? ease('inOut', clamp((t - B[cur]) / 0.7)) : 0, swap = (nb + (cur >= 0 && t >= B[cur] + 0.45 ? 0 : 0)) % 2;
    const done = B.filter(x => t >= x + 0.9).length, par = done % 2, yTop = cy - pl / 2 + 40, yBot = cy + pl / 2 - 40, k = cur >= 0 ? u : 0, ya = par ? lerp(yTop, yBot, k) : lerp(yBot, yTop, k), yb = par ? lerp(yBot, yTop, k) : lerp(yTop, yBot, k);
    dot(cx - 44, ya, ORA, { r: 17 }); dot(cx + 44, yb, ORA, { r: 17 }); dot(cx + 6, cy - 36, NAVY, { r: 19, ring: AMB }); C.beginPath(); C.moveTo(cx + 28, cy - 36); C.lineTo(cx + 92, cy - 36); C.strokeStyle = 'rgba(244,236,216,0.7)'; C.lineWidth = 3; C.stroke(); nameTag('BROAD', cx + 136, cy - 36, 1, NAVY, '#fff'); dot(cx, cy + pl / 2 + 34, NAVY, { r: 13, ring: 'rgba(255,255,255,0.8)' });
    const EV = [['GEND 1', 'RUN-OUT KA THROW CHOOK GAYA'], ['GEND 2', 'BAILS HAATH SE GIRIN: NOT OUT'], ['GEND 3', 'RETURN CATCH CHHOOT GAYA']];
    if (cur >= 0 || done > 0) { const i = cur >= 0 ? cur : done - 1, ke = pop(t, B[i], 0.3); if (ke > 0) withT(() => { C.font = IF(900, 29); const w = C.measureText(EV[i][1]).width + 190; rr(-w / 2, -32, w, 64, 32); fillPath('#0b1410', RED, 5); rr(-w / 2 + 6, -26, 120, 52, 26); fillPath(RED); text(EV[i][0], -w / 2 + 66, 2, { font: AF(30), fill: '#fff' }); text(EV[i][1], -w / 2 + 144, 2, { font: IF(900, 29), fill: CR, align: 'left' }); }, { x: 540, y: 1004, s: ke });
      if (cur >= 0) { const sx = cx, sy = cur === 2 ? cy - 36 : cur === 0 ? yTop - 26 : yTop - 26; cross(sx + (cur === 2 ? 46 : 0), sy, 20, pop(t, B[cur] + 0.3, 0.25)); } }
    overRow(1076, ['1', '1', '1', '', '', ''], t, [B[0] + 0.45, B[1] + 0.45, B[2] + 0.45], { r: 28, gap: 92, bad: [0, 1, 2] });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* the last ball: two to win, Schiferli hits it back towards the bowler and runs */
  s5: t => { const S = TL.shot('s5'), d = S.dur, t2 = VR(5, 0.2), tB = VR(5, 0.42), tH = VR(5, 0.68), tR = VR(5, 0.88), gy = 1110, sc = 0.8; duskSide(t, { gy, y0: 600, seed: 31 }); skyShade();
    chip('AAKHRI GEND', 540, 250, { bg: RED, font: AF(48), h: 80, a: fade(t, 0.08) });
    overRow(352, ['1', '1', '1', 'B', '1', ''], t, [0, 0, 0, 0.2, 0.55], { r: 26, gap: 84, cur: 5, bad: [0, 1, 2] }); text('BYE', 540 + 0.5 * 84, 402, { font: IF(800, 20), fill: TAN, a: fade(t, 0.3) });
    const k2 = pop(t, t2, 0.45); if (k2 > 0) withT(() => { rr(-330, -84, 660, 168, 24); fillPath('#0b1410', AMB, 7); text('2', -210, 6, { font: AF(150), fill: AMB }); text('RUN', -92, -22, { font: AF(60), fill: CR, align: 'left' }); text('CHAHIYE', -92, 36, { font: IF(800, 26), fill: TAN, align: 'left', ls: 2 });
      C.fillStyle = '#22322b'; C.fillRect(74, -56, 3, 112); text('1', 150, 6, { font: AF(150), fill: CR }); text('GEND', 208, -22, { font: AF(60), fill: CR, align: 'left' }); text('BAAQI', 208, 36, { font: IF(800, 26), fill: TAN, align: 'left', ls: 2 }); }, { x: 540, y: 520, s: k2 });
    /* Broad runs in from the left, Schiferli waits on the right */
    const kb = clamp((t - (tB - 1.1)) / 1.1), bx = lerp(60, 250, ease('out', kb)), after = t > tB, hitBack = clamp((t - tH) / 0.5);
    stumps(t, 1e9, 902, gy, 0.6); groundShadow(bx, gy + 4, 100);
    const pb = after ? (t > tH ? crouch(t, 1.1, 5) : (() => { const p = bowlPose(t, 1, 1.25); return p; })()) : bowlPose(t, kb, 1.25); drawChar(BROAD, pb, bx, gy, sc, { t }); const hb = jointPos(BROAD, pb, bx, gy, sc, 'wriR');
    const run = clamp((t - tR) / 0.9), sx = lerp(820, 640, ease('in', run)); groundShadow(sx, gy + 4, 100);
    if (t < tR) { const sw = clamp((t - tH + 0.1) / 0.14) * (1 - clamp((t - tH - 0.35) / 0.3)), lift = clamp((t - tH + 0.4) / 0.25) * (1 - clamp((t - tH + 0.1) / 0.08)); batter(SCH, t, 820, gy, sc, sw, -1.25, lift); }
    else { const p = MOVES.run(t, { yaw: -Math.PI / 2, speed: 1.3 }); drawChar(SCH, p, sx, gy, sc, { t }); const [hx, hy] = jointPos(SCH, p, sx, gy, sc, 'wriR'); bat(hx, hy, 1.9, sc * 1.05); FX.motionStreaks(sx + 70, gy - 170, 1, 150, 4, 0.5); }
    if (!after) ball(hb[0], hb[1] - 8, 15, { rot: t * 6 });
    else if (t < tH) { const u = (t - tB) / (tH - tB), x = lerp(bx + 40, 742, u), y = u < 0.62 ? lerp(gy - 400, gy - 16, Math.pow(u / 0.62, 1.6)) : lerp(gy - 16, gy - 120, (u - 0.62) / 0.38); ball(x, y, 15, { rot: t * 20 }); }
    else { const x = lerp(742, bx + 150, ease('out', hitBack)), y = lerp(gy - 120, gy - 18, ease('out', clamp(hitBack * 2.2))) - Math.abs(Math.sin(hitBack * 9)) * 16 * (1 - hitBack); for (let j = 3; j >= 1; j--) { C.globalAlpha = 0.12; ball(x + j * 22 * (1 - hitBack), y, 15); } C.globalAlpha = 1; ball(x, y, 15, { rot: -t * 20 }); if (hitBack < 0.25) FX.glow(742, gy - 120, 90, '255,230,160', 0.6 * (1 - hitBack / 0.25)); }
    nameTag('STUART BROAD', Math.max(150, bx), gy - 470, fade(t, 0.5), NAVY, '#fff'); nameTag('EDGAR SCHIFERLI', Math.min(850, sx + 30), gy - 440, fade(t, tB - 0.2), ORA, '#fff');
    const kh = pop(t, tH + 0.15, 0.35) * (1 - fade(t, tR + 0.6, 0.3)); if (kh > 0) withT(() => chip('SEEDHI BROAD KI TARAF', 0, 0, { bg: CR, fg: G, font: IF(900, 28), h: 54 }), { x: 540, y: gy + 62, s: kh });
    const kr = pop(t, tR, 0.35); if (kr > 0) withT(() => chip('AUR DAUD!', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 74, padX: 28 }), { x: 560, y: gy - 300, s: kr });
    flash(t, tH, 0.14, '255,240,200', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* the throw misses, the overthrow, the second run; then the front page */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tT = VR(6, 0.12), tM = VR(6, 0.25), tO = VR(6, 0.43), tW = VR(6, 0.7), gy = 1080, sc = 0.82;
    if (t < tW) { shake(t, tM, 0.3, 12, () => { duskSide(t, { gy, y0: 560, seed: 44 }); skyShade();
        const X0 = 420, sx0 = X0 + 30; stumps(t, 1e9, X0, gy, 1.0);
        /* Broad, close in, throws at the stumps */
        const kt = clamp((t - tT) / 0.2), p = MOVES.idle(t, { seed: 5 }); p.yaw = 1.1; p.lean = 0.2 + 0.12 * kt; p.legL.kn = p.legR.kn = 0.45; p.lean = 0.42; p.armR.ab = 0.12; p.armR.sw = lerp(-0.7, 1.0, kt); p.armR.el = lerp(0.5, 0.08, kt); p.handR = 'fist'; p.face = Object.assign(p.face || {}, { expr: t > tM ? 'sad' : 'determined' });
        groundShadow(150, gy + 4, 100); drawChar(BROAD, p, 150, gy, sc, { t }); const hb = jointPos(BROAD, p, 150, gy, sc, 'wriR'); nameTag('STUART BROAD', 170, gy - 450, 1, NAVY, '#fff');
        /* Schiferli: in from the right for the first run, then back for the second */
        const r1 = clamp((t - 0) / (tM + 0.05)), r2 = clamp((t - tO) / (tW - tO - 0.05)), going = t < tO, rx = going ? lerp(1030, 720, ease('out', r1)) : lerp(720, 1140, ease('in', r2));
        groundShadow(rx, gy + 4, 100); const pr = (going && r1 >= 1) ? (() => { const q = MOVES.idle(t, { seed: 2 }); q.yaw = -0.9; q.lean = 0.15; return q; })() : MOVES.run(t, { yaw: going ? -Math.PI / 2 : Math.PI / 2, speed: 1.35 }); drawChar(SCH, pr, rx, gy, sc, { t }); const [hx, hy] = jointPos(SCH, pr, rx, gy, sc, 'wriR'); bat(hx, hy, going ? (r1 >= 1 ? 0.5 : 1.9) : -1.9, sc * 1.05); if (!going) FX.motionStreaks(rx - 70, gy - 170, -1, 150, 4, 0.5);
        /* the ball: thrown at tT, passes over the bails at tM, runs away to the right */
        const by0 = gy + 34; if (t < tT) ball(hb[0], hb[1] - 6, 16, { rot: t * 4 });
        else { const u = (t - tT) / (tM - tT), x = lerp(hb[0] + 20, sx0 + 4, u), y = lerp(hb[1] - 10, by0, ease('out', Math.min(u, 1))) - Math.abs(Math.sin(u * 5)) * 10; if (x < 1160) { for (let j = 4; j >= 1; j--) { C.globalAlpha = 0.1; ball(x - j * 26, y, 19); } C.globalAlpha = 1; ball(x, y, 19, { rot: t * 22 }); } }
        if (t > tM) { C.save(); C.setLineDash([10, 12]); C.strokeStyle = 'rgba(255,255,255,0.75)'; C.lineWidth = 4; C.beginPath(); C.moveTo(sx0 - 190, by0 - 4); C.lineTo(Math.min(1080, sx0 + (t - tM) * 900), by0); C.stroke(); C.restore(); circle(sx0 + 4, by0, 34 + 6 * Math.sin(t * 10)); C.strokeStyle = RED; C.lineWidth = 6; C.stroke(); }
        const ko = pop(t, tO, 0.35); if (ko > 0) { withT(() => chip('OVERTHROW!', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 78, padX: 28 }), { x: 850, y: gy - 470, s: ko }); arrow(760, gy - 400, 960, gy - 400, AMB, 9, fade(t, tO + 0.1)); }
        /* run counter */
        const k1 = pop(t, 0.1, 0.35); if (k1 > 0) withT(() => { rr(-250, -62, 500, 124, 22); fillPath('#0b1410', '#2a3a33', 6); text('CHAHIYE 2', -224, 2, { font: AF(46), fill: CR, align: 'left' });
          for (let i = 0; i < 2; i++) { const on = i === 0 ? t > tM + 0.1 : r2 >= 1 || t > tW - 0.15; circle(60 + i * 110, 0, 40); fillPath(on ? ORA : '#16241d', on ? '#fff' : 'rgba(244,236,216,0.5)', 4); text(String(i + 1), 60 + i * 110, 3, { font: AF(46), fill: on ? '#fff' : 'rgba(244,236,216,0.5)' }); } }, { x: 540, y: 300, s: k1 }); });
      stamp('NISHANA CHOOK GAYA!', 540, 466, t, tM + 0.05, { col: '#fff', size: 76, r: -0.04, bg: RED }); flash(t, tM, 0.2); }
    else { stripes(t * 22); tint('rgba(4,20,14,0.5)'); FX.glow(540, 620, 620, '242,106,27', 0.2); FX.confetti(t, { t0: tW, n: 110, seed: 8 });
      paper(t, tW, { y: 566, mast: 'KAHANI TIMES', date: "LORD'S · 5 JUNE 2009", head: ['NETHERLANDS', 'KA KAMAAL!'], sub: 'AAKHRI GEND PAR 4 WICKET SE JEET', hsize: 104, rot: -0.03 });
      card(pop(t, tW + 0.55), 540, 968, 940, 190, () => { text('ENGLAND 162/5', -235, -42, { font: AF(54), fill: CR }); text('NETHERLANDS 163/6', 212, -42, { font: AF(54), fill: ORA }); C.fillStyle = '#22322b'; C.fillRect(-430, 4, 860, 3); text('TOM DE GROOTH 49 (30) · MAN OF THE MATCH', 0, 50, { font: IF(800, 28), fill: AMB, ls: 1 }); }, { bg: '#0b1410', stroke: ORA, lw: 6 }); flash(t, tW, 0.22); }
    header(); caption(6, t - 0.1, d - 0.1); },
  /* the question, then the end card */
  s7: t => lastShot(t, (t, S) => { const va = S.vo_at; stripes(t * 30); tint('rgba(4,20,14,0.45)'); FX.glow(540, 800, 480, '242,106,27', 0.16);
    title2('T20 WORLD CUP KA', 'SABSE BADA ULATPHER?', 312, t, 0.05, { sa: 78, sb: 96, gap: 100 });
    const ka = pop(t, 0.25, 0.4), kb = pop(t, 0.5, 0.4); if (ka > 0) withT(() => chip('ENGLAND 162/5', 0, 0, { bg: NAVY, font: AF(52), h: 88, padX: 32 }), { x: 300, y: 560, s: ka }); if (kb > 0) withT(() => chip('NETHERLANDS 163/6', 0, 0, { bg: ORA, font: AF(52), h: 88, padX: 32 }), { x: 700, y: 664, s: kb });
    groundShadow(540, 1216, 120); drawChar(TEN, MOVES.think(t, { yaw: 0 }), 540, 1210, 0.84, { t }); [[352, 930], [540, 792], [728, 930]].forEach(([x, y], i) => text('?', x, y + Math.sin(t * 3 + i * 2) * 10, { font: AF(84), fill: AMB, a: 0.9 * fade(t, 0.6 + i * 0.2) }));
    [[190, 1100, 'HAAN!'], [890, 1100, 'NAHIN!']].forEach(([x, y, s], i) => { const kk = pop(t, va + 0.5 + i * 0.4, 0.35); if (kk > 0) withT(() => chip(s, 0, 0, { bg: i ? CR : AMB, fg: G, font: AF(48), h: 80, padX: 30 }), { x, y, s: kk }); }); },
    { q: 'SABSE BADA ULATPHER?', next: 'LARA KE 400*' }),
};
window.drawCover = () => { coverBase('NETHERLANDS NE', 'ENGLAND KO HARAYA!', "LORD'S · 2009 · AAKHRI GEND PAR", { s1: 116, s2: 104, band: ORA, c1: '#fff', c2: AMB });
  FX.glow(540, 1150, 720, '242,106,27', 0.26); FX.speedLines(0, { cx: 540, cy: 1150, n: 40, a: 0.1, inner: 380 });
  const gy = 1600; groundShadow(330, gy + 6, 230); drawChar(DEG, MOVES.celebrate(0.37, { yaw: 0.2 }), 330, gy, 1.75, { t: 0 });
  stumps(0, 1e9, 742, gy, 1.25); const by = gy - 375 - 78; C.save(); C.setLineDash([14, 16]); C.strokeStyle = 'rgba(255,255,255,0.8)'; C.lineWidth = 6; C.beginPath(); C.moveTo(560, by + 30); C.lineTo(1010, by - 44); C.stroke(); C.restore(); ball(948, by - 34, 44, { rot: 0.5 });
  withT(() => chip('THROW CHOOK GAYA!', 0, 0, { bg: RED, font: AF(50), h: 86, padX: 30 }), { x: 790, y: 880, r: -0.04 });
  withT(() => chip('162/5  vs  163/6', 0, 0, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(46), h: 78, padX: 30 }), { x: 806, y: 1006 });
  rr(280, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.86)'); coverFoot(); };
ckBoot();
