/* CRICKET KAHANI — Cricket Science: why a cricket ball swings (seam, shine and the air on each side of the ball). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const SKY = '#8fd3f4', DEEP = '#06202b', DARK = '#0a1512', LEA = '#b3202a', LEA2 = '#7a1019', SH = ['rgba(0,0,0,0.5)', 14, 0, 5];
const BOWL = kitOf(WHITE, null, { name: 'Bowler', height: 430, build: 'average', skin: '#a8744c', hair: { style: 'short', color: '#120d09' } });

/* ---------- this episode's own drawing ---------- */
/* open Catmull-Rom curve through points (the ends are clamped) */
function curve(pts) { C.beginPath(); C.moveTo(...pts[0]); for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  C.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } }
function arrow(x0, y0, x1, y1, { col = AMB, lw = 10, k = 1, head = 3.2 } = {}) { if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k), an = Math.atan2(y1 - y0, x1 - x0), h = lw * head;
  C.save(); C.strokeStyle = col; C.fillStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.beginPath(); C.moveTo(x0, y0); C.lineTo(x - Math.cos(an) * h * 0.6, y - Math.sin(an) * h * 0.6); C.stroke();
  C.beginPath(); C.moveTo(x, y); C.lineTo(x - Math.cos(an - 0.5) * h, y - Math.sin(an - 0.5) * h); C.lineTo(x - Math.cos(an + 0.5) * h, y - Math.sin(an + 0.5) * h); C.closePath(); C.fill(); C.restore(); }
function spark(x, y, s, a = 1, col = '#fff') { if (a <= 0 || s <= 0) return; withT(() => { C.beginPath(); for (let i = 0; i < 8; i++) { const an = i * TAU / 8, rr_ = i % 2 ? 0.24 : 1; C.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_); } C.closePath(); C.fillStyle = col; C.fill(); }, { x, y, s, a }); }
function twinkle(pts, t, s = 26) { pts.forEach(([x, y], i) => { const k = 0.5 + 0.5 * Math.sin(t * 7 + i * 2.1); spark(x, y, s * (0.5 + 0.6 * k), 0.35 + 0.65 * k); }); }
function line(x0, y0, x1, y1, col, lw = 5, dash = null, a = 1) { C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; if (dash) C.setLineDash(dash); C.beginPath(); C.moveTo(x0, y0); C.lineTo(x1, y1); C.stroke(); C.restore(); }
function ring(x, y, t, t0, col = '255,220,150', sz = 90, n = 2) { for (let i = 0; i < n; i++) { const u = (t - t0 - i * 0.5) / 0.7; if (u <= 0 || u >= 1) continue; circle(x, y, 14 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 7; C.stroke(); } }
/* the ball seen from the side: the half left of the seam polished, the other half dull */
function sideBall(x, y, r, { gloss = 0, rot = 0 } = {}) { if (r <= 0) return; ball(x, y, r, { rot, col: LEA }); withT(() => { C.save(); circle(0, 0, r); C.clip();
  C.fillStyle = 'rgba(40,10,10,0.26)'; C.fillRect(r * 0.2, -r, r, 2 * r); C.strokeStyle = 'rgba(255,255,255,0.10)'; C.lineWidth = Math.max(2, r * 0.02); for (let i = 0; i < 7; i++) { const sx = r * (0.34 + 0.5 * hash(i * 3 + 1)), sy = r * (hash(i * 7 + 2) * 1.5 - 0.75); C.beginPath(); C.moveTo(sx, sy); C.lineTo(sx + r * 0.1, sy + r * 0.05 * (i % 2 ? 1 : -1)); C.stroke(); }
  C.fillStyle = `rgba(255,255,255,${0.1 + 0.36 * gloss})`; C.beginPath(); C.ellipse(-r * 0.56, -r * 0.2, r * 0.17, r * 0.5, 0.3, 0, TAU); C.fill(); C.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * gloss})`; C.beginPath(); C.ellipse(-r * 0.62, -r * 0.46, r * 0.07, r * 0.13, 0.5, 0, TAU); C.fill();
  C.restore(); }, { x, y, r: rot }); }
/* the ball seen from above, travelling DOWN the screen (towards the batter). ang = how far the seam is turned off the line of flight:
   ang > 0 turns the front of the seam to screen right, ang < 0 to screen left. The polished half is the one left facing the batter. */
function topBall(x, y, r, ang = 0, { gloss = 0.6, a = 1, rot = 0 } = {}) { if (r <= 0) return; const sd = ang >= 0 ? -1 : 1;
  withT(() => { circle(0, 0, r); C.fillStyle = rgrad(sd * r * 0.35, r * 0.15, r * 0.1, r * 1.3, [[0, '#d63a44'], [0.55, LEA], [1, LEA2]]); C.fill(); C.save(); circle(0, 0, r); C.clip();
    C.fillStyle = 'rgba(40,10,10,0.25)'; C.fillRect(sd > 0 ? -r : 0, -r, r, 2 * r); C.strokeStyle = 'rgba(255,255,255,0.10)'; C.lineWidth = Math.max(2, r * 0.02);
    for (let i = 0; i < 7; i++) { const sx = -sd * r * (0.25 + 0.55 * hash(i * 3 + 1)), sy = r * (hash(i * 7 + 2) * 1.5 - 0.75); C.beginPath(); C.moveTo(sx, sy); C.lineTo(sx + r * 0.1, sy + r * 0.05 * (i % 2 ? 1 : -1)); C.stroke(); }
    C.fillStyle = `rgba(255,255,255,${0.1 + 0.34 * gloss})`; C.beginPath(); C.ellipse(sd * r * 0.55, r * 0.12, r * 0.17, r * 0.48, -sd * 0.3, 0, TAU); C.fill(); C.fillStyle = `rgba(255,255,255,${0.15 + 0.6 * gloss})`; C.beginPath(); C.ellipse(sd * r * 0.6, r * 0.42, r * 0.07, r * 0.12, -sd * 0.5, 0, TAU); C.fill();
    C.fillStyle = shade(LEA, -0.42); C.fillRect(-r * 0.095, -r, r * 0.19, 2 * r); C.strokeStyle = '#eadfc4'; C.lineCap = 'round'; C.lineWidth = Math.max(1.5, r * 0.018); C.beginPath(); C.moveTo(0, -r); C.lineTo(0, r); C.stroke();
    C.lineWidth = Math.max(1.6, r * 0.026); for (let yy = -r; yy < r; yy += r * 0.115) for (const s of [-1, 1]) { C.beginPath(); C.moveTo(s * r * 0.025, yy); C.lineTo(s * r * 0.082, yy + r * 0.055); C.stroke(); }
    C.restore(); circle(0, 0, r); C.strokeStyle = 'rgba(0,0,0,0.45)'; C.lineWidth = Math.max(2, r * 0.03); C.stroke(); }, { x, y, r: -ang + rot, a }); }
/* one moving line of air */
function flowLine(pts, t, { col = SKY, lw = 7, a = 1, speed = 260 } = {}) { if (a <= 0) return; C.save(); C.globalAlpha *= a; C.lineCap = 'round'; C.lineJoin = 'round'; curve(pts); C.strokeStyle = rgba(col, 0.22); C.lineWidth = lw; C.stroke();
  curve(pts); C.setLineDash([36, 30]); C.lineDashOffset = -t * speed; C.strokeStyle = col; C.lineWidth = lw; C.stroke(); C.restore(); }
/* air streaming UP the screen past a ball travelling down it. Screen left = the smooth side: the air lets go at the widest point.
   Screen right = the seam side: the stirred-up air stays on the ball until `sep` degrees further round, so the wake leans to the left. */
function airflow(cx, cy, r, t, { aL = 1, aR = 1, up = 2.4, down = 2.75, lanes = 3, sep = 50, curls = 1 } = {}) { const sa = sep * Math.PI / 180;
  for (let j = 0; j < lanes; j++) { const R = r + 18 + j * 30;
    flowLine([[cx - 26 - j * 34, cy + r * down], [cx - 40 - j * 40, cy + r * down * 0.68], [cx - R * 0.8, cy + r * 0.95], [cx - R, cy + r * 0.25], [cx - R - 2, cy - r * 0.1], [cx - R - 8 - j * 4, cy - r * up * 0.45], [cx - R - 10 - j * 6, cy - r * up]], t, { col: SKY, a: aL });
    const p = [[cx + 26 + j * 34, cy + r * down], [cx + 40 + j * 40, cy + r * down * 0.68], [cx + R * 0.8, cy + r * 0.95], [cx + R, cy + r * 0.25]];
    for (const an of [0.12, sa * 0.5, sa]) p.push([cx + R * Math.cos(an), cy - R * Math.sin(an)]);
    p.push([cx + R * Math.cos(sa) - r * 0.5, cy - R * Math.sin(sa) - r * 0.7], [cx - r * 0.2 + j * 30, cy - r * up]); flowLine(p, t, { col: AMB, a: aR }); }
  if (curls > 0 && aR > 0) { C.save(); C.globalAlpha *= aR * curls; C.strokeStyle = '#ffd36b'; C.lineWidth = Math.max(3, r * 0.028); C.lineCap = 'round';
    for (let i = 0; i < 7; i++) { const an = -0.95 + i * (sa + 0.95) / 6, x = cx + (r + 9) * Math.cos(an), y = cy - (r + 9) * Math.sin(an), a0 = t * 9 + i * 1.3; C.beginPath(); C.arc(x, y, r * 0.062, a0, a0 + 4.6); C.stroke(); } C.restore(); } }
function cloudPuff(x, y, s, col = '#dfe3e6', a = 1) { withT(() => { C.fillStyle = col; for (const [dx, dy, q] of [[-90, 10, 60], [-30, -25, 80], [50, -10, 70], [110, 15, 50], [10, 25, 75]]) { circle(dx, dy, q); C.fill(); } rr(-140, 20, 290, 60, 30); C.fill(); }, { x, y, s, a }); }
function crown(x, y, s) { if (s <= 0) return; withT(() => { poly([[-120, 70], [-140, -50], [-64, 6], [0, -90], [64, 6], [140, -50], [120, 70]]); fillPath(AMB, shade(AMB, -0.35), 8); rr(-124, 62, 248, 34, 10); fillPath(shade(AMB, -0.12), shade(AMB, -0.35), 6);
  for (const [dx, dy, c] of [[-140, -50, RED], [0, -90, RED], [140, -50, RED], [0, 28, CR]]) { circle(dx, dy, 16); fillPath(c, shade(AMB, -0.35), 5); } }, { x, y, s }); }
/* hook: the delivery seen from behind the stumps. u = 0 at the bowler, 1 at the batter's stumps */
const HK = { sc: u => 0.13 + 0.87 * Math.pow(u, 1.7), yg: u => 925 + 420 * Math.pow(u, 1.7), ws: u => 40 + 215 * u, wa: u => 40 + 215 * u - 300 * Math.pow(clamp((u - 0.3) / 0.7), 2) };
HK.pos = (u, straight) => { const s = HK.sc(u); return [540 + (straight ? HK.ws(u) : HK.wa(u)) * s, HK.yg(u) - (175 + 95 * Math.sin(Math.PI * u)) * s, s]; };

const DRAW_FN = {
  /* hook: night ground from behind the stumps. The ball never lands, yet it bends in the air */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tB = VR(0, NP(0, 0.435)), tK = VR(0, NP(0, 0.795)), t0 = 0.3, tArr = tB + 0.55, u = ease('linear', clamp((t - t0) / (tArr - t0))), gy = 920;
    nightSky(); FX.glow(150, 230, 460, '255,240,200', 0.2); FX.glow(930, 230, 460, '255,240,200', 0.2); crowd(700, 5, t, 4);
    C.fillStyle = G; C.fillRect(0, gy, 1080, 1000); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = G2; C.fillRect(0, gy + i * 90, 1080, 90); }
    poly([[474, gy], [606, gy], [856, 1500], [224, 1500]]); fillPath(TAN); C.fillStyle = CR; C.fillRect(300, 1296, 480, 7); C.fillRect(488, 944, 104, 3);
    stumps(t, 1e9, 536, 928, 0.11); drawChar(BOWL, t < t0 ? bowlPose(t * 3, t / t0, 0) : MOVES.idle(t, { seed: 2 }), 500, 932, 0.2, { t });
    stumps(t, 1e9, 509, 1345, 0.9);
    if (t > t0) { C.save(); C.lineCap = 'round'; const n = Math.max(1, Math.round(u * 50));
      C.setLineDash([4, 18]); C.strokeStyle = 'rgba(216,188,133,0.9)'; C.lineWidth = 7; C.beginPath(); for (let i = 0; i <= n; i++) { const p = HK.pos(u * i / n, true); i ? C.lineTo(p[0], p[1]) : C.moveTo(p[0], p[1]); } C.stroke(); C.setLineDash([]);
      for (let i = 0; i < n; i++) { const a = HK.pos(u * i / n), b = HK.pos(u * (i + 1) / n); C.strokeStyle = 'rgba(255,183,3,0.92)'; C.lineWidth = 4 + 18 * b[2]; C.beginPath(); C.moveTo(a[0], a[1]); C.lineTo(b[0], b[1]); C.stroke(); } C.restore();
      const s = HK.sc(u); C.fillStyle = 'rgba(0,0,0,0.38)'; C.beginPath(); C.ellipse(540 + HK.wa(u) * s, HK.yg(u), 46 * s, 11 * s, 0, 0, TAU); C.fill();
      const p = HK.pos(u); if (u >= 1) FX.glow(p[0], p[1], 150, '255,220,150', 0.45 + 0.2 * Math.sin(t * 9)); ball(p[0], p[1], 62 * p[2], { rot: t * 14, col: LEA }); }
    text('PITCH KO CHHUA TAK NAHIN…', 540, 330, { font: AF(80), fill: CR, a: fade(t, 0.06, 0.2), shadow: SH });
    const kb = t - tB; if (kb > 0) withT(() => text('HAWA MEIN MUD GAYI!', 0, 0, { font: AF(106), fill: AMB, shadow: SH }), { x: 540, y: 452, s: 1 + 1.2 * (1 - ease('expoOut', kb / 0.3)), a: clamp(kb / 0.12) });
    stamp('KAISE?', 812, 640, t, tK, { col: '#fff', size: 112, r: -0.08, bg: RED });
    flash(t, tB, 0.2, '255,235,190', 0.45); header(fade(t, 2.4, 0.5)); caption(0, t - 0.5, d - 0.5); },
  /* the two secrets on the ball itself; then a bowler polishing one side on his trousers */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tS = VR(1, 0.05), tC = VR(1, NP(1, 0.237)), tB = VR(1, NP(1, 0.425)) - 0.04;
    if (t < tB) { stripes(t * 30); tint('rgba(4,20,14,0.5)'); FX.glow(540, 640, 560, '255,190,150', 0.16); const bx = 540, by = 640, r = 205 * pop(t, 0.02, 0.4), rot = 0.22;
      chip('SWING KA RAAZ', 540, 296, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.03, 0.2) });
      sideBall(bx, by, r, { gloss: fade(t, tC, 0.4), rot });
      if (t > tS) { ring(bx + 12, by - 30, t, tS, '255,183,3', 150); line(770, 432, 572, 560, AMB, 6, null, fade(t, tS, 0.2)); const k = pop(t, tS, 0.4); withT(() => chip('SEAM', 0, 0, { bg: AMB, fg: G, font: AF(92), h: 128, padX: 40 }), { x: 840, y: 400, s: k, r: 0.03 }); }
      if (t > tC) { line(318, 880, 420, 742, '#fff', 6, null, fade(t, tC, 0.2)); const k = pop(t, tC, 0.4); withT(() => chip('CHAMAK', 0, 0, { bg: '#fff', fg: G, font: AF(92), h: 128, padX: 40 }), { x: 262, y: 940, s: k, r: -0.03 });
        twinkle([[400, 520], [352, 640], [430, 760], [466, 600]], t, 34); } }
    else { const u = t - tB; sideGround(t, { gy: 1180, seed: 9 }); tint('rgba(4,20,14,0.16)');
      const p = MOVES.idle(t, { seed: 2 }); p.yaw = 0.5; p.face.expr = 'determined'; p.head.pitch = 0.22; p.armR.sw = 0.3 + 0.16 * Math.sin(t * 15); p.armR.el = 0.22; p.armR.ab = 0.12; p.handR = 'fist'; p.lean = 0.06;
      drawChar(BOWL, p, 390, 1180, 1.72, { t }); const [hx, hy] = jointPos(BOWL, p, 390, 1180, 1.72, 'wriR');
      C.fillStyle = 'rgba(179,32,42,0.22)'; C.beginPath(); C.ellipse(hx + 6, hy + 26, 40, 74, 0.1, 0, TAU); C.fill();
      sideBall(hx + 4, hy + 30, 30, { gloss: clamp(u / 1.5), rot: -0.4 }); twinkle([[hx + 44, hy - 6], [hx - 34, hy + 62], [hx + 50, hy + 76]], t, 20);
      chip('EK TARAF CHAMKAATE RAHO', 540, 306, { bg: RED, font: AF(58), h: 96, padX: 36, a: fade(u, 0.05, 0.2) });
      const k = pop(u, 0.25, 0.45); if (k > 0) { withT(() => { circle(0, 0, 158); fillPath(INK, AMB, 7); }, { x: 820, y: 640, s: k }); sideBall(820, 640, 112 * k, { gloss: clamp(u / 1.6), rot: 0.2 }); if (u > 0.6) twinkle([[752, 590], [770, 700], [730, 648]], t, 26);
        chip('EK TARAF: CHAMAKDAAR', 820, 838, { bg: CR, fg: G, font: IF(900, 26), h: 54, a: fade(u, 0.7, 0.25) }); }
      flash(t, tB, 0.16, '255,255,240', 0.5); }
    header(); caption(1, t - 0.1, d - 0.1); },
  /* release, seen from above: the seam turned a little off the line of flight, the polished half leading */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tT = VR(2, NP(2, 0.325)), tC = VR(2, NP(2, 0.581)), cx = 540, cy = 650, r = 182, ang = 0.42 * ease('back', clamp((t - tT) / 0.5));
    stripes(t * 30, true); tint('rgba(4,20,14,0.55)'); FX.glow(cx, cy, 520, '255,200,150', 0.12);
    chip('GEND CHHODTE WAQT', 540, 300, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.05, 0.2) });
    line(cx, 372, cx, 1020, TAN, 6, [6, 20], fade(t, 0.1, 0.3)); arrow(cx, 1000, cx, 1048, { col: TAN, lw: 8, k: fade(t, 0.1, 0.3) }); text('SEEDHI LINE', cx + 22, 404, { font: IF(800, 24), fill: TAN, align: 'left', a: fade(t, 0.2, 0.3) });
    for (let k = -1; k <= 1; k++) { rr(cx - 6 + k * 22, 1062, 12, 52, 4); fillPath(CR); } chip('BALLEBAAZ', cx, 1152, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 26), h: 50, a: fade(t, 0.15, 0.3) });
    topBall(cx, cy, r * pop(t, 0.03, 0.4), ang, { gloss: 0.25 + 0.75 * fade(t, tC, 0.4) });
    if (t < tT) chip('SEAM SEEDHI? NAHIN…', 800, 880, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: AF(44), h: 76, a: fade(t, VR(2, 0.12), 0.2) });
    else { const dx = Math.sin(ang), dy = Math.cos(ang), kk = fade(t, tT, 0.3); arrow(cx + dx * (r + 14), cy + dy * (r + 14), cx + dx * (r + 150), cy + dy * (r + 150), { col: AMB, lw: 12, k: kk });
      C.save(); C.globalAlpha = kk; C.strokeStyle = AMB; C.lineWidth = 6; C.beginPath(); C.arc(cx, cy, r + 76, Math.PI / 2 - Math.max(0.01, ang), Math.PI / 2); C.stroke(); C.restore();
      const k = pop(t, tT + 0.2, 0.4); withT(() => chip('THODI TIRCHHI!', 0, 0, { bg: AMB, fg: G, font: AF(54), h: 88, padX: 30 }), { x: 836, y: 836, s: k, r: -0.03 }); }
    if (t > tC) { twinkle([[452, 742], [410, 668], [498, 800], [436, 590]], t, 30); line(300, 900, 432, 772, '#fff', 6, null, fade(t, tC, 0.2));
      card(pop(t, tC + 0.05, 0.4), 246, 962, 430, 132, () => { text('CHAMAKDAAR HISSA', 0, -22, { font: AF(48), fill: '#fff' }); text('AAGE · BALLEBAAZ KI TARAF', 0, 34, { font: IF(900, 23), fill: AMB, maxW: 390 }); }, { bg: DARK, stroke: '#fff', lw: 5 }); }
    flash(t, tT, 0.14, '255,235,190', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* the air: lets go early on the smooth side, stirred up and clinging on the seam side */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tL = 0.25, tR = VR(3, NP(3, 0.377)), tK = VR(3, NP(3, 0.737)), cx = 540, cy = 664, r = 150;
    C.fillStyle = DEEP; C.fillRect(0, 0, 1080, 1920); FX.glow(cx, cy, 640, '88,183,232', 0.13);
    airflow(cx, cy, r, t, { aL: fade(t, 0.03, 0.3), aR: fade(t, 0.03, 0.3) * (t < tR ? 0.3 : 1), curls: fade(t, tR, 0.3), down: 2.7, up: 2.35 }); topBall(cx, cy, r, 0.42, { gloss: 1 });
    const lx = cx - r - 12, sa = 50 * Math.PI / 180, rx = cx + (r + 12) * Math.cos(sa), ry = cy - (r + 12) * Math.sin(sa);
    if (t > tL) { ring(lx, cy, t, tL, '143,211,244', 70, 3); circle(lx, cy, 13); fillPath(SKY, '#fff', 4); line(196, 852, lx - 10, cy + 14, SKY, 5, [3, 12], fade(t, tL, 0.2));
      card(pop(t, tL + 0.1, 0.4), 192, 930, 336, 150, () => { text('CHIKNI TARAF', 0, -26, { font: AF(48), fill: CR }); text('HAWA JALDI CHHOOT GAYI', 0, 36, { font: IF(900, 22), fill: SKY, maxW: 300 }); }, { bg: DARK, stroke: SKY, lw: 5 }); }
    if (t > tR) { line(880, 852, rx + 12, ry + 10, AMB, 5, [3, 12], fade(t, tR, 0.2));
      card(pop(t, tR + 0.05, 0.4), 886, 930, 352, 150, () => { text('SEAM WALI TARAF', 0, -26, { font: AF(48), fill: AMB }); text(t >= tK ? 'HALCHAL · DER TAK CHIPKI' : 'HAWA MEIN HALCHAL', 0, 36, { font: IF(900, 22), fill: CR, maxW: 316 }); }, { bg: DARK, stroke: AMB, lw: 5 }); }
    if (t > tK) { ring(rx, ry, t, tK, '255,183,3', 70, 3); circle(rx, ry, 13); fillPath(AMB, '#fff', 4); }
    chip('HAWA', 286, 1082, { bg: 'rgba(5,24,17,0.9)', fg: SKY, font: IF(900, 26), h: 48, a: fade(t, 0.3, 0.3) }); arrow(376, 1104, 376, 1058, { col: SKY, lw: 8, k: fade(t, 0.3, 0.3) });
    chip('GEND', 780, 1082, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 26), h: 48, a: fade(t, 0.3, 0.3) }); arrow(864, 1058, 864, 1106, { col: CR, lw: 8, k: fade(t, 0.3, 0.3) });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* the push; then the pitch from above: seam to the slips = outswing, seam to fine leg = inswing */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = VR(4, NP(4, 0.41)) - 0.06, tI = VR(4, NP(4, 0.724)), tO = tA + 0.12;
    if (t < tA) { const tp = VR(4, 0.2), kx = ease('out', clamp((t - tp) / 0.6)), bx = 440 + 70 * kx, by = 660; stripes(t * 30); tint('rgba(4,20,14,0.55)'); FX.glow(bx, by, 520, '255,200,150', 0.12);
      airflow(bx, by, 150, t, { up: 1.75, down: 1.9, curls: 1 }); topBall(bx, by, 150, 0.42, { gloss: 1 });
      chip('BAGHAL KA DHAKKA', 540, 300, { bg: RED, font: AF(64), h: 100, padX: 36, a: fade(t, 0.05, 0.2) });
      arrow(bx + 196, by, bx + 196 + 250, by, { col: AMB, lw: 34, k: ease('out', clamp((t - tp) / 0.45)), head: 2.2 }); text('DHAKKA', bx + 330, by - 78, { font: AF(64), fill: AMB, a: fade(t, tp + 0.15, 0.25), shadow: SH }); }
    else { const out = u => [575 - 60 * u + 110 * u * u, 385 + 570 * u], inn = u => [562 + 70 * u - 112 * u * u, 385 + 570 * u];
      C.fillStyle = GRASS; C.fillRect(0, 0, 1080, 1920); for (let i = 0; i < 10; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, i * 192, 1080, 192); } C.fillStyle = grad(0, 0, 0, 270, [[0, 'rgba(5,24,17,0.85)'], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 270);
      rr(455, 290, 170, 740, 8); fillPath(PITCH); C.fillStyle = CR; C.fillRect(438, 362, 204, 5); C.fillRect(438, 952, 204, 5); for (const yy of [338, 980]) for (let k = -1; k <= 1; k++) { circle(540 + k * 20, yy, 7); fillPath('#fff', '#5a4a2a', 2); }
      chip('GENDBAAZ', 540, 262, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 22), h: 40 }); chip('BALLEBAAZ', 352, 968, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 22), h: 40 });
      dot(712, 1058, WHITE, { r: 17 }); dot(778, 1030, WHITE, { r: 17 }); dot(548, 1096, WHITE, { r: 17 }); chip('SLIP', 842, 1096, { bg: AMB, fg: G, font: AF(38), h: 56, padX: 22 });
      arrow(330, 1050, 178, 1128, { col: SKY, lw: 10 }); chip('FINE LEG', 206, 1010, { bg: SKY, fg: G, font: AF(38), h: 56, padX: 22 });
      const draw = (fn, t0, col, endS) => { const k = ease('inOut', clamp((t - t0) / 0.95)); if (t < t0) return; const s = fn(0), e0 = fn(0.05); line(s[0], s[1], s[0] + (e0[0] - s[0]) * 20, s[1] + (e0[1] - s[1]) * 20, 'rgba(244,236,216,0.75)', 5, [4, 16]);
        C.save(); C.strokeStyle = col; C.lineWidth = 13; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); for (let i = 0; i <= 40; i++) { const p = fn(k * i / 40); i ? C.lineTo(p[0], p[1]) : C.moveTo(p[0], p[1]); } C.stroke(); C.restore(); const p = fn(k); ball(p[0], p[1], 22, { rot: t * 12, col: LEA }); };
      draw(out, tO, AMB); draw(inn, tI, SKY);
      const ko = pop(t, tO, 0.4); if (ko > 0) { withT(() => { circle(0, 0, 104); fillPath(INK, AMB, 6); }, { x: 858, y: 500, s: ko }); topBall(858, 500, 72 * ko, 0.45, { gloss: 1 }); arrow(858 + Math.sin(0.45) * 80, 500 + Math.cos(0.45) * 80, 858 + Math.sin(0.45) * 150, 500 + Math.cos(0.45) * 150, { col: AMB, lw: 10, k: fade(t, tO + 0.2, 0.25) });
        withT(() => chip('OUTSWING', 0, 0, { bg: AMB, fg: G, font: AF(58), h: 92, padX: 30 }), { x: 850, y: 690, s: ko }); chip('SEAM → SLIP', 850, 766, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 26), h: 50, a: fade(t, tO + 0.25, 0.25) }); }
      const ki = pop(t, tI, 0.4); if (ki > 0) { withT(() => { circle(0, 0, 104); fillPath(INK, SKY, 6); }, { x: 222, y: 500, s: ki }); topBall(222, 500, 72 * ki, -0.45, { gloss: 1 }); arrow(222 - Math.sin(0.45) * 80, 500 + Math.cos(0.45) * 80, 222 - Math.sin(0.45) * 150, 500 + Math.cos(0.45) * 150, { col: SKY, lw: 10, k: fade(t, tI + 0.2, 0.25) });
        withT(() => chip('INSWING', 0, 0, { bg: SKY, fg: G, font: AF(58), h: 92, padX: 30 }), { x: 230, y: 690, s: ki }); chip('SEAM → FINE LEG', 230, 766, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 26), h: 50, a: fade(t, tI + 0.25, 0.25) }); }
      flash(t, tA, 0.16, '255,255,240', 0.45); }
    header(); caption(4, t - 0.1, d - 0.1); },
  /* the wind tunnel: the fan speeds up, the force bar fills, the reading stops at about 113 km/h */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tN = VR(5, 0.03), tW = VR(5, 0.34), tR = VR(5, 0.46), tP = VR(5, 0.74), f = ease('inOut', clamp((t - tR) / (tP - tR))), v = 113 * f, done = t >= tP;
    stripes(t * 30); tint('rgba(4,20,14,0.55)'); plate('RABINDRA MEHTA', 'NASA SCIENTIST', SKY, 322, pop(t, tN, 0.45));
    const kT = pop(t, tW - 0.45, 0.45); if (kT > 0) { withT(() => { rr(-470, -145, 940, 290, 44); fillPath(DEEP, '#3a6170', 8); C.save(); rr(-462, -137, 924, 274, 38); C.clip(); C.lineCap = 'round';
        for (let i = 0; i < 7; i++) { C.setLineDash([40, 34]); C.lineDashOffset = -t * (90 + 620 * f) - i * 23; C.strokeStyle = 'rgba(143,211,244,0.6)'; C.lineWidth = 5; C.beginPath(); C.moveTo(-250, -114 + i * 38); C.lineTo(462, -114 + i * 38); C.stroke(); } C.setLineDash([]);
        withT(() => { circle(0, 0, 104); fillPath('#0c2c3a', '#3a6170', 6); for (let b = 0; b < 4; b++) withT(() => { C.beginPath(); C.ellipse(0, -50, 21, 46, 0, 0, TAU); fillPath(SKY); }, { r: b * TAU / 4 + t * 2 + 22 * (t > tR ? (t - tR) * (0.3 + f) : 0) }); circle(0, 0, 17); fillPath(CR); }, { x: -350, y: 0 });
        C.restore(); C.fillStyle = '#7d8b84'; C.fillRect(190, -5, 276, 10); withT(() => topBall(0, 0, 84, 0.35, { gloss: 1 }), { x: 130, y: 0, r: Math.PI / 2 });
        chip('WIND TUNNEL TEST', 0, -145, { bg: SKY, fg: G, font: AF(40), h: 60, padX: 26 }); }, { x: 540, y: 618, s: kT });
      const a = fade(t, tW, 0.3), bw = 860; text('BAGHAL KA ZOR', 110, 796, { font: IF(900, 26), fill: CR, align: 'left', ls: 2, a }); C.save(); C.globalAlpha = a; rr(110, 818, bw, 42, 14); fillPath('rgba(5,24,17,0.9)', '#2b3d36', 4); if (f > 0.01) { rr(110, 818, Math.max(30, bw * f), 42, 14); fillPath(done ? AMB : SKY); } C.restore();
      shake(t, tP, 0.3, 14, () => { text((done ? '≈' : '') + Math.round(v), 420, 988, { font: AF(166), fill: done ? AMB : CR, a, shadow: SH }); text('KM/H', 716, 1010, { font: AF(80), fill: CR, a }); });
      text('(70 MPH)', 722, 928, { font: IF(800, 34), fill: TAN, a: fade(t, tP + 0.1, 0.25) });
      const k1 = pop(t, tP + 0.05, 0.4); withT(() => chip('SABSE ZYADA ZOR', 0, 0, { bg: RED, font: AF(44), h: 72, padX: 26 }), { x: 304, y: 1120, s: k1 }); const k2 = pop(t, tP + 0.4, 0.4); withT(() => chip('SEAM: 20° TIRCHHI', 0, 0, { bg: CR, fg: G, font: AF(44), h: 72, padX: 26 }), { x: 770, y: 1120, s: k2 }); }
    flash(t, tP, 0.2, '255,225,170', 0.4); header(); caption(5, t - 0.1, d - 0.1); },
  /* a grey, cloudy ground; our own front page with the 2012 study; then the researchers' own guess */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tP = VR(6, NP(6, 0.126)), tH = VR(6, NP(6, 0.566)) + 0.05;
    sideGround(t, { sky: ['#6f7c86', '#b3bbbc'], gy: 1180, y0: 640, seed: 5 });
    for (const [x0, y, s, sp, c] of [[60, 330, 1.5, 14, '#c9ced2'], [640, 300, 1.8, 9, '#dfe3e6'], [380, 480, 1.3, 18, '#b8bec3'], [940, 520, 1.5, 12, '#d2d7da'], [-200, 560, 1.6, 10, '#c3c9cd']]) cloudPuff(((x0 + t * sp + 400) % 1700) - 300, y, s, c, 0.96);
    tint('rgba(8,14,18,0.34)');
    chip('BAADALON WALE DIN?', 540, 300, { bg: CR, fg: G, font: AF(60), h: 92, padX: 34, a: fade(t, 0.05, 0.2) });
    paper(t, tP, { x: 540, y: 624, rot: -0.025, w: 900, mast: 'KAHANI TIMES', date: 'MAY 2012', head: ['NAMEE AUR SWING:', 'KOI RISHTA NAHIN MILA'], sub: 'SHEFFIELD + AUCKLAND KE RESEARCHERS', hsize: 76 });
    stamp('2012 KI STUDY', 746, 812, t, tP + 0.7, { col: RED, size: 50, r: -0.07, bg: '#efe6cf' });
    card(pop(t, tH, 0.45), 540, 992, 940, 168, () => { cloudPuff(-366, -6, 0.42, '#dfe3e6'); text('ANDAZA (ABHI SAABIT NAHIN)', 64, -44, { font: IF(900, 28), fill: TAN, ls: 2 }); text('BAADAL = SHAANT HAWA?', 64, 26, { font: AF(70), fill: CR }); }, { bg: DARK, stroke: SKY, lw: 6 });
    flash(t, tP, 0.14, '255,255,240', 0.35); header(); caption(6, t - 0.1, d - 0.1); },
  /* the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = VR(7, NP(7, 0.288)); stripes(t * 30); tint('rgba(4,20,14,0.5)'); FX.glow(540, 760, 520, '255,210,140', 0.18);
    title2('SWING KA', 'BAADSHAH KAUN?', 318, t, 0.05, { sa: 84, sb: 112, gap: 108 });
    crown(540, 640 + Math.sin(t * 3) * 8, pop(t, 0.2, 0.5));
    for (const [dir, ph] of [[1, 0], [-1, 0.5]]) { const u = (t * 0.7 + ph) % 1, f = uu => [540 + dir * (70 + 260 * uu * uu), 790 + 330 * uu], col = dir > 0 ? AMB : SKY;
      C.save(); C.strokeStyle = col; C.lineWidth = 10; C.lineCap = 'round'; C.globalAlpha = 0.85; C.beginPath(); for (let i = 0; i <= 30; i++) { const p = f(u * i / 30); i ? C.lineTo(p[0], p[1]) : C.moveTo(p[0], p[1]); } C.stroke(); C.restore(); const p = f(u); topBall(p[0], p[1], 40, dir * 0.42, { gloss: 1 }); }
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => chip('COMMENT MEIN NAAM LIKHIYE', 0, 0, { bg: RED, font: AF(50), h: 84, padX: 30 }), { x: 540, y: 1214, s: kq, r: -0.02 }); },
    { q: 'SWING KA BAADSHAH KAUN?', next: 'KOHLI KE 973 RUN' }),
};
window.drawCover = () => { coverBase('GEND SWING', 'KYUN HOTI HAI?', 'CRICKET SCIENCE', { s1: 124, s2: 104, band: RED, c1: '#fff', c2: AMB });
  const cx = 470, cy = 1090, r = 196; FX.glow(cx, cy, 700, '88,183,232', 0.22); airflow(cx, cy, r, 0.4, { up: 1.85, down: 1.95 }); topBall(cx, cy, r, 0.42, { gloss: 1 });
  arrow(cx + 250, cy, cx + 540, cy, { col: AMB, lw: 44, head: 2.1 }); twinkle([[cx - 110, cy + 90], [cx - 150, cy - 10], [cx - 60, cy + 150]], 0.3, 34);
  chip('HAWA MEIN MOD · KAISE?', 540, 664, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 34), h: 64 });
  withT(() => chip('SEAM + CHAMAK + HAWA', 0, 0, { bg: AMB, fg: G, font: AF(76), h: 120, padX: 36 }), { x: 540, y: 1560, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
