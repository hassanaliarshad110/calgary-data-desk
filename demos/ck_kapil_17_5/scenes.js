/* CRICKET KAHANI — Kapil Dev's 175 not out, India v Zimbabwe, World Cup, Tunbridge Wells, 18 June 1983. Vertical 1080x1920.
   Players are stylised figures in plain whites (as the 1983 World Cup was played); the cap colours only tell the sides apart.
   No footage, photos, crests or logos. The television in the last shot shows static only: no video of this match is known. */
const INB = '#1f4e9c', IND2 = '#143a78', ZIM = '#a3352c', ZIMD = '#6e1f19', NAVY = '#0b1410', WOOD = '#6b4a2b', OKG = '#3ddc84', LEAF = '#2e6b3f', LEAF2 = '#3d8250';
const KAPIL = kitOf(WHITE, INB, { name: 'Kapil', height: 470, build: 'average', skin: '#b9825a', hair: { style: 'short', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b', brows: 1.2 });
const INBAT = kitOf(WHITE, INB, { name: 'Batter', height: 440, skin: '#a8714c', hair: { style: 'short', color: '#17100b' } });
const ZFLD = kitOf(WHITE, ZIM, { name: 'Fielder', height: 430, skin: '#e3b68f', hair: { style: 'short', color: '#5a3a1a' } });
/* a moment inside a shot: fraction f of its voice line (0 = first word, 1 = last word) */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };

/* ---------- this episode's own drawing ---------- */
function banner(str, y, k, { bg = RED, fg = '#fff', size = 70, x = 540 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 96, h = size * 1.34;
    poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 + 26, 0], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2 - 26, 0]]); fillPath(bg); text(str, 0, 5, { font: AF(size), fill: fg }); }, { x, y, s: k }); }
function topShade(a = 0.7) { C.fillStyle = grad(0, 0, 0, 340, [[0, `rgba(5,24,17,${a})`], [1, 'rgba(5,24,17,0)']]); C.fillRect(0, 0, 1080, 340); }
function tree(x, y, s, c = LEAF) { C.fillStyle = '#5a4026'; C.fillRect(x - 7 * s, y - 60 * s, 14 * s, 64 * s); C.fillStyle = c; for (const [dx, dy, r] of [[0, -120, 62], [-48, -92, 46], [50, -90, 48], [-10, -150, 44], [24, -64, 40], [-30, -62, 38]]) { circle(x + dx * s, y + dy * s, r * s); C.fill(); } }
function treeLine(y, seed = 1) { for (let i = 0; i < 10; i++) tree(-30 + i * 124 + hash(i * 7 + seed) * 40, y, 0.9 + hash(i * 3 + seed) * 0.5, i % 2 ? LEAF : LEAF2); }
function tent(x, y, s) { withT(() => { poly([[-120, -70], [0, -130], [120, -70]]); fillPath('#fbf7ea', '#b9ad92', 4); rr(-110, -70, 220, 70, 4); fillPath('#f1ead6', '#b9ad92', 4); C.fillStyle = '#d9cfb4'; for (let i = -2; i <= 2; i++) C.fillRect(i * 40 - 3, -70, 6, 70); }, { x, y, s }); }
/* a small English county ground seen from one end: trees and marquees instead of big stands */
function countyWide(t, gy = 940) { daySky('#9fd3ea', '#eef0d2'); treeLine(800, 3); tent(210, 800, 0.9); tent(850, 800, 0.9); dayCrowd(810, 3, t, 41, 0.85);
  C.fillStyle = GRASS; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 7; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, gy + i * 80, 1080, 80); }
  C.beginPath(); C.moveTo(486, gy + 20); C.lineTo(594, gy + 20); C.lineTo(680, gy + 470); C.lineTo(400, gy + 470); C.closePath(); fillPath(PITCH); }
function countySide(t, gy, seed = 9) { daySky('#a7d4e6', '#eef0d2'); treeLine(680, seed); tent(880, 690, 0.8); dayCrowd(700, 4, t, seed, 0.8); field(gy); }
/* a numbered fallen wicket */
function wicketIcon(x, y, k, n) { if (k <= 0) return; withT(() => { for (let j = -1; j <= 1; j++) withT(() => { rr(-6, -92, 12, 92, 3); fillPath(CR, '#8a7a55', 2); }, { x: j * 22, y: 0, r: j * 0.24 + (j === 0 ? 0.1 : 0) });
    withT(() => { rr(-18, -4, 36, 8, 3); fillPath(RED); }, { x: 34, y: -112, r: 0.7 }); withT(() => { rr(-18, -4, 36, 8, 3); fillPath(RED); }, { x: -30, y: -106, r: -0.5 });
    circle(0, 34, 24); fillPath(RED, CR, 3); text(String(n), 0, 36, { font: IF(900, 26), fill: '#fff' }); }, { x, y, s: k }); }
/* a film camera with a red "no" sign drawn over it as k goes 0..1 */
function camIcon(x, y, s, k = 1) { withT(() => { rr(-70, -40, 120, 84, 12); fillPath('#2b2d42', CR, 5); poly([[50, -14], [96, -40], [96, 44], [50, 18]]); fillPath('#2b2d42', CR, 5);
    circle(-36, -62, 22); fillPath('#2b2d42', CR, 5); circle(18, -66, 26); fillPath('#2b2d42', CR, 5); circle(-10, 2, 22); fillPath('#111', CR, 4);
    if (k > 0) { const e = clamp(k); C.strokeStyle = RED; C.lineWidth = 14; C.lineCap = 'round'; C.beginPath(); C.arc(8, -6, 120, -Math.PI * 0.75, -Math.PI * 0.75 + TAU * e); C.stroke(); C.beginPath(); C.moveTo(-77, -91); C.lineTo(-77 + 170 * e, -91 + 170 * e); C.stroke(); } }, { x, y, s }); }
/* a 1980s television showing nothing but static */
function tvSet(x, y, s, t, a = 1) { if (a <= 0) return; withT(() => { C.strokeStyle = '#9aa3a0'; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(-20, -170); C.lineTo(-105, -262); C.moveTo(20, -170); C.lineTo(96, -270); C.stroke();
    rr(-230, -170, 460, 340, 34); fillPath(WOOD, '#3d2a17', 8); rr(-204, -144, 308, 258, 28); fillPath('#0c0f0e', '#2a1c10', 6);
    C.save(); rr(-198, -138, 296, 246, 22); C.clip(); const f = Math.floor(t * 14);
    for (let i = 0; i < 260; i++) { const px = -198 + hash(i * 3.1 + f * 7.7) * 296, py = -138 + hash(i * 5.3 + f * 3.3) * 246, g = (90 + hash(i + f * 1.7) * 150) | 0; C.fillStyle = `rgba(${g},${g},${g},0.55)`; C.fillRect(px, py, 10 + hash(i * 9 + f) * 26, 4); }
    C.fillStyle = 'rgba(0,0,0,0.28)'; for (let yy = -138; yy < 108; yy += 8) C.fillRect(-198, yy, 296, 3); C.restore();
    circle(167, -92, 24); fillPath('#d8c9a3', '#3d2a17', 4); circle(167, -24, 24); fillPath('#d8c9a3', '#3d2a17', 4); for (let i = 0; i < 5; i++) { rr(137, 36 + i * 16, 60, 7, 3); fillPath('#3d2a17'); }
    C.strokeStyle = '#3d2a17'; C.lineWidth = 12; C.beginPath(); C.moveTo(-150, 170); C.lineTo(-178, 214); C.moveTo(150, 170); C.lineTo(178, 214); C.stroke(); }, { x, y, s, a }); }
function tick(x, y, r, col = OKG) { C.save(); C.strokeStyle = col; C.lineWidth = r * 0.36; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x - r, y); C.lineTo(x - r * 0.3, y + r * 0.7); C.lineTo(x + r, y - r * 0.8); C.stroke(); C.restore(); }
function cross(x, y, r, col = '#ff6b6b') { C.save(); C.strokeStyle = col; C.lineWidth = r * 0.36; C.lineCap = 'round'; C.beginPath(); C.moveTo(x - r, y - r); C.lineTo(x + r, y + r); C.moveTo(x + r, y - r); C.lineTo(x - r, y + r); C.stroke(); C.restore(); }
/* a labelled record bar: val out of max, with a not-out star */
function recBar(lab, val, max, y, k, col, { x = 90, w = 900, h = 84, fg = G } = {}) { if (k <= 0) return; const e = ease('out', clamp(k)); rr(x, y, w, h, 16); fillPath('rgba(244,236,216,0.12)'); const bw = Math.max(h, w * (val / max) * e); rr(x, y, bw, h, 16); fillPath(col);
  text(lab, x + 24, y + h / 2 + 2, { font: IF(800, 30), fill: fg, align: 'left' }); text(Math.round(val * e) + (e >= 1 ? '*' : ''), x + bw - 20, y + h / 2 + 4, { font: AF(60), fill: fg, align: 'right' }); }
/* Kapil with the bat: sw 0 = backlift, 1 = follow-through; facing right. Returns the hand position. */
function kapilBat(t, x, gy, sc, sw, expr = 'determined') { const p = battingPose(t, sw, 0, 1.25); p.face.expr = expr; drawChar(KAPIL, p, x, gy, sc, { t }); const [hx, hy] = jointPos(KAPIL, p, x, gy, sc, 'wriR'); bat(hx + 6, hy, 2.4 - sw * 4.9, sc * 0.86); return [hx, hy]; }

const DRAW_FN = {
  /* hook: the scoreboard, five fallen wickets, and "no video" */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tV = VR(0, 0.52);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#07130f'], [0.5, '#10382b'], [1, '#061712']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 600, n: 40, a: 0.1, inner: 470 });
    banner('WORLD CUP 1983 · BHARAT v ZIMBABWE', 268, pop(t, 0.03, 0.35), { bg: RED, size: 50 });
    shake(t, 0.08, 0.45, 22, () => card(pop(t, 0.04, 0.35), 540, 590, 880, 430, () => { rr(-412, -188, 824, 70, 14); fillPath('#16241d'); text('BHARAT', 0, -152, { font: IF(800, 34), fill: TAN, ls: 8 });
      text('17', -150, 46, { font: AF(300), fill: AMB, align: 'right', a: 1 }); text('/', -92, 40, { font: AF(240), fill: 'rgba(244,236,216,0.5)' }); text('5', -30, 46, { font: AF(300), fill: '#ff6b6b', align: 'left' });
      text('RUN', -300, 170, { font: IF(800, 28), fill: TAN, ls: 4 }); text('WICKET', 60, 170, { font: IF(800, 28), fill: TAN, ls: 4 }); }, { bg: NAVY, stroke: '#2a3a33', lw: 8, r: 28 }));
    flash(t, 0.08, 0.2);
    for (let i = 0; i < 5; i++) wicketIcon(220 + i * 160, 950, pop(t, 0.3 + i * 0.13, 0.3), i + 1);
    const kv = pop(t, tV, 0.4); card(kv, 540, 1110, 900, 150, () => { camIcon(-340, 4, 0.42, (t - tV - 0.2) / 0.35); text('IS PARI KA', -236, -32, { font: IF(800, 30), fill: CR, align: 'left', ls: 3 }); text('KOI VIDEO NAHI', -238, 26, { font: AF(70), fill: AMB, align: 'left' }); }, { bg: 'rgba(5,24,17,0.96)', stroke: AMB, lw: 6 });
    caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: a small county ground on a June day */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tV = VR(1, 0.6), gy = 940; countyWide(t, gy);
    for (let k = -1; k <= 1; k++) { C.fillStyle = CR; C.fillRect(538 + k * 9, gy + 22, 4, 26); C.fillRect(538 + k * 12, gy + 400, 6, 34); }
    [[190, gy + 110, 0.33, 3, 0.5], [900, gy + 120, 0.33, 5, -0.5], [110, gy + 330, 0.4, 7, 0.6], [985, gy + 340, 0.4, 9, -0.6], [330, gy + 60, 0.28, 11, 0.4], [770, gy + 64, 0.28, 13, -0.4]].forEach(([x, y, s, sd, yw]) => { const p = MOVES.idle(t, { seed: sd }); p.yaw = yw; drawChar(ZFLD, p, x, y, s, { t }); });
    const pb = battingPose(t, 0, 0, 0.5); drawChar(INBAT, pb, 520, gy + 96, 0.3, { t }); const [hx, hy] = jointPos(INBAT, pb, 520, gy + 96, 0.3, 'wriR'); bat(hx + 2, hy, -2.4, 0.24);
    const pn = MOVES.idle(t, { seed: 2 }); pn.yaw = -0.4; drawChar(INBAT, pn, 584, gy + 214, 0.35, { t }); tint('rgba(4,20,14,0.16)'); topShade();
    dateCard('18 JUNE 1983', 'NEVILL GROUND · TUNBRIDGE WELLS', 'WORLD CUP · MATCH No. 20', t, { y: 350, t0: 0.15, t1: VR(1, 0.38), size: 118 });
    if (t > tV + 0.12) { circle(540, 654, 40); fillPath(INK); } vsChips('BHARAT', INB, 'ZIMBABWE', ZIM, 654, pop(t, tV, 0.45), { mid: CR });
    chip('TOSS: BHARAT · PEHLE BATTING · 60 OVER KA MATCH', 540, 1200, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(800, 27), h: 50, a: fade(t, tV + 0.5) });
    header(); caption(1, t - 0.1, d - 0.1); },
  /* pitch map from above: four wickets go down, then the captain walks out */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tW = [VR(2, 0.0) + 0.1, VR(2, 0.2), VR(2, 0.4), VR(2, 0.52)], tK = VR(2, 0.68); stripes(t * 20); tint('rgba(4,20,14,0.55)');
    const OUTS = [['GAVASKAR', '0'], ['SRIKKANTH', '0'], ['AMARNATH', '5'], ['PATIL', '1']], SC = ['0/0', '0/1', '6/2', '6/3', '9/4'], n = tW.filter(x => t >= x).length;
    banner('GENDBAAZ: PETER RAWSON · KEVIN CURRAN', 268, pop(t, 0.05, 0.4), { bg: ZIM, size: 44 });
    card(pop(t, 0.1, 0.4), 540, 378, 620, 104, () => { text('BHARAT', -280, 2, { font: IF(800, 34), fill: TAN, align: 'left', ls: 5 }); text(SC[n], 280, 6, { font: AF(84), fill: n ? '#ff8f8f' : CR, align: 'right' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    OUTS.forEach(([nm, r], i) => { const k = pop(t, tW[i] + 0.05, 0.3); if (k > 0) withT(() => { rr(-112, -30, 224, 60, 12); fillPath(i < n ? '#3a1216' : NAVY, RED, 4); text(nm, -98, 1, { font: IF(800, 22), fill: CR, align: 'left' }); text(r, 98, 3, { font: AF(40), fill: '#ff8f8f', align: 'right' }); }, { x: 177 + i * 242, y: 474, s: k }); });
    const cx = 540, cy = 830, CRZ = [cx - 4, cy + 84], NST = [cx + 30, cy - 86], PAV = [1010, cy + 250];
    groundTop(cx, cy, 456, 318, { pl: 250, pw: 72 });
    [[cx, cy + 176], [cx + 62, cy + 190], [cx + 108, cy + 176], [cx - 230, cy + 40], [cx + 300, cy - 20], [cx - 300, cy - 150], [cx + 210, cy - 210], [cx - 120, cy + 230], [cx + 20, cy - 250]].forEach(([x, y], i) => dot(x, y, ZIM, { r: i < 1 ? 15 : 13, ring: CR }));
    dot(cx + 44, cy - 250 + clamp(((t * 0.9) % 1.6) / 0.9) * 120, ZIM, { r: 15, ring: CR });
    dot(NST[0], NST[1], INB, { r: 16, ring: '#fff' });
    /* the batter on strike: out at tW[i], walks off, the next one walks in */
    for (let i = 0; i < 4; i++) { const u = t - tW[i]; if (u > 0 && u < 0.9) { const k = ease('in', u / 0.9), p = [lerp(CRZ[0], PAV[0], k), lerp(CRZ[1], PAV[1], k)]; C.save(); C.globalAlpha = 1 - k * 0.8; dot(p[0], p[1], '#8c2a2f', { r: 16, ring: '#fff' }); C.restore(); } FX.impactStar(t, { x: CRZ[0], y: CRZ[1] - 26, t0: tW[i], size: 0.42, word: '' }); }
    const last = tW.filter(x => t >= x).pop(); const kap = n === 4, tin = kap ? tK : (last ?? -9) + 0.25, kin = ease('out', clamp((t - tin) / (kap ? 0.9 : 0.5)));
    if (n === 0 || t >= tin) { const p = n === 0 ? CRZ : [lerp(PAV[0], CRZ[0], kin), lerp(PAV[1], CRZ[1], kin)]; if (kap) FX.glow(p[0], p[1], 80, '255,183,3', 0.45 + 0.2 * Math.sin(t * 8)); dot(p[0], p[1], kap ? AMB : INB, { r: kap ? 21 : 17, ring: kap ? G : '#fff' }); }
    chip('PAVILION', 946, cy + 300, { bg: 'rgba(5,24,17,0.85)', fg: CR, font: IF(800, 20), h: 36, padX: 14 });
    const kk = pop(t, tK + 0.25, 0.4); if (kk > 0) withT(() => chip('KAPIL DEV · CAPTAIN · No. 6', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 74, padX: 30 }), { x: 470, y: cy + 262, s: kk });
    header(); caption(2, t - 0.1, d - 0.1); },
  /* character close-up: the captain at the crease as the fifth wicket goes */
  s3: t => { const S = TL.shot('s3'), d = S.dur, t17 = VR(3, 0.1), tM = VR(3, 0.32), tS = VR(3, 0.6), gy = 1130, sc = 1.16; countySide(t, gy, 9);
    stumps(t, 1e9, 60, gy, 0.86);
    const wx = lerp(560, 1240, clamp(t / 3.2)), pw = MOVES.walk(t, { yaw: 1.3, speed: 0.7 }); pw.head.pitch = 0.3; pw.face.expr = 'sad'; if (wx < 1200) { drawChar(INBAT, pw, wx, gy, 0.86, { t }); const [bx, by] = jointPos(INBAT, pw, wx, gy, 0.86, 'wriR'); bat(bx, by, 0.3, 0.62); }
    const pk = MOVES.idle(t, { seed: 5 }); pk.yaw = 0.75; pk.face.expr = 'determined'; pk.handR = 'fist'; pk.armR.sw = 0.2; pk.armR.el = 0.25; drawChar(KAPIL, pk, 290, gy, sc, { t }); const [hx, hy] = jointPos(KAPIL, pk, 290, gy, sc, 'wriR'); bat(hx + 4, hy, 0.12, sc * 0.86);
    tint('rgba(4,20,14,0.2)'); topShade();
    banner('JALD HI… 17 PAR 5', 268, pop(t, 0.05, 0.4), { bg: RED, size: 70 });
    shake(t, t17, 0.3, 12, () => card(pop(t, t17, 0.4), 762, 462, 516, 220, () => { text('BHARAT', -228, -70, { font: IF(800, 26), fill: TAN, align: 'left', ls: 4 }); text('17/5', 228, 28, { font: AF(150), fill: '#ff8f8f', align: 'right' }); wicketIcon(-150, 60, 0.62, 5); }, { bg: NAVY, stroke: RED, lw: 6 }));
    chip('YASHPAL SHARMA 9 · OUT', 762, 606, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 26), h: 48, a: fade(t, t17 + 0.4) });
    card(pop(t, tM, 0.4), 762, 742, 516, 170, () => { text('WORLD CUP MEIN AB TAK', 0, -52, { font: IF(800, 24), fill: TAN, ls: 2 }); [1, 1, 0, 0].forEach((w, i) => { const x = -168 + i * 64; circle(x, 22, 26); fillPath(w ? '#123a26' : '#3a1216', w ? OKG : '#ff6b6b', 4); w ? tick(x, 22, 12) : cross(x, 22, 10); });
      text('2 JEET', 150, 0, { font: AF(44), fill: OKG }); text('2 HAAR', 150, 48, { font: AF(44), fill: '#ff8f8f' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    card(pop(t, tS, 0.4), 762, 938, 516, 176, () => { text('YEH MATCH HAARE TO…', 0, -50, { font: IF(800, 26), fill: CR, ls: 1 }); text('SEMI-FINAL KI RAAH', 0, 2, { font: AF(50), fill: AMB }); text('BEHAD MUSHKIL', 0, 56, { font: AF(50), fill: AMB }); }, { bg: 'rgba(5,24,17,0.96)', stroke: AMB, lw: 6 });
    header(); caption(3, t - 0.1, d - 0.1); },
  /* stats + action: the score climbs slowly, then fast, as the boundaries are counted */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = VR(4, 0.46), t16 = VR(4, 0.66), t6 = VR(4, 0.86), gy = 1150, X0 = 110, BW = 860, px = v => X0 + BW * v / 266; stripes(t * 24); tint('rgba(4,20,14,0.5)'); FX.glow(330, 820, 420, '255,210,140', 0.14);
    banner(t < tA ? 'PEHLE PARI SAMBHALI…' : '…PHIR HAMLA BOLA!', 268, pop(t, t < tA ? 0.05 : tA, 0.35), { bg: t < tA ? INB : RED, size: 66 });
    const v = t < tA ? lerp(17, 140, ease('inOut', clamp((t - 0.25) / (tA - 0.25)))) : lerp(140, 266, ease('out', clamp((t - tA) / 1.5)));
    card(pop(t, 0.1, 0.4), 540, 470, 980, 236, () => { text('BHARAT KA SCORE', -456, -78, { font: IF(800, 26), fill: TAN, align: 'left', ls: 3 }); text(String(Math.round(v)), 456, -66, { font: AF(76), fill: t < tA ? CR : AMB, align: 'right' });
      rr(X0 - 540, -14, BW, 38, 12); fillPath('#22322b'); rr(X0 - 540, -14, Math.max(38, BW * v / 266), 38, 12); fillPath(t < tA ? '#7fa6d9' : AMB);
      [[17, '17/5'], [77, '77/6'], [140, '140/8'], [266, '266/8']].forEach(([r, l]) => { const x = px(r) - 540, on = v >= r - 0.5; C.fillStyle = on ? CR : 'rgba(244,236,216,0.35)'; C.fillRect(x - 2, -22, 4, 54); text(l, Math.min(x, 420), 60, { font: IF(800, 24), fill: on ? CR : 'rgba(244,236,216,0.4)' }); }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    /* Kapil: watchful before tA, swinging after */
    const ph = t < tA ? 0 : ((t - tA) % 0.8) / 0.8, sw = t < tA ? 0.5 + 0.04 * Math.sin(t * 3) : ease('out', clamp(ph / 0.28)) * (1 - clamp((ph - 0.6) / 0.4));
    C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(300, gy + 6, 190, 22, 0, 0, TAU); C.fill();
    const hd = kapilBat(t, 290, gy, 1.12, sw, t < tA ? 'determined' : 'happy');
    if (t >= tA) { const m = Math.floor((t - tA) / 0.8); for (let j = 0; j <= m; j++) { const six = j % 2 === 1, t0 = tA + j * 0.8 + 0.2; ballFly(t, t0, six ? 0.9 : 0.75, [460, 800], six ? [1180, 690] : [1180, 1080], { arc: six ? 120 : 20, r: 20, n: 6 }); } const u = ph - 0.25; if (u > 0 && u < 0.2) FX.impactStar(t, { x: 462, y: 800, t0: t - u * 0.8, size: 0.5, word: '' }); }
    const k4 = pop(t, t16, 0.4), k6 = pop(t, t6, 0.4);
    card(k4, 790, 742, 430, 160, () => { text(count(16, (t - t16) / 0.7), -190, 6, { font: AF(126), fill: CR, align: 'left' }); text('CHAUKE', 190, 6, { font: AF(64), fill: '#7fa6d9', align: 'right' }); }, { bg: NAVY, stroke: '#7fa6d9', lw: 6 });
    card(k6, 790, 930, 430, 160, () => { text(count(6, (t - t6) / 0.5), -190, 6, { font: AF(126), fill: CR, align: 'left' }); text('CHHAKKE', 190, 6, { font: AF(64), fill: AMB, align: 'right' }); }, { bg: NAVY, stroke: AMB, lw: 6 });
    header(); caption(4, t - 0.1, d - 0.1); },
  /* scoreboard: the number, the record it broke, and a first for India */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tN = VR(5, 0.27), tR = VR(5, 0.38), tF = VR(5, 0.74);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#0b1410'], [0.5, '#0e3b2c'], [1, '#0b1410']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 480, 520, '255,183,3', 0.16 + 0.05 * Math.sin(t * 3)); topShade(0.4);
    banner('KAPIL DEV · NAABAAD', 268, pop(t, 0.05, 0.4), { bg: INB, size: 66 });
    const kn = pop(t, 0.12, 0.45), e = clamp((t - 0.2) / (tN - 0.2)); if (kn > 0) withT(() => { C.font = AF(330); const num = String(Math.round(175 * ease('out', e))); text(num + (e >= 1 ? '*' : ''), 0, 0, { font: AF(330), fill: AMB, shadow: 'rgba(0,0,0,0.4)' }); }, { x: 540, y: 500, s: kn });
    flash(t, tN, 0.2);
    chip('138 GENDON MEIN · 16 CHAUKE · 6 CHHAKKE', 540, 690, { bg: CR, fg: G, font: IF(900, 32), h: 64, a: fade(t, tN + 0.3) });
    text('ODI MEIN KISI BALLEBAAZ KA SABSE BADA SCORE (US WAQT)', 540, 772, { font: IF(800, 26), fill: TAN, ls: 1, a: fade(t, tR - 0.1) });
    recBar('PURANA RECORD: GLENN TURNER (1975)', 171, 175, 806, (t - tR) / 0.7, '#c9b08a'); recBar('KAPIL DEV (1983)', 175, 175, 906, (t - tR - 0.5) / 0.7, AMB);
    const kf = pop(t, tF, 0.45); card(kf, 540, 1078, 940, 110, () => { text('ODI MEIN KISI BHARATIYA KA', -440, 2, { font: IF(800, 30), fill: CR, align: 'left' }); text('PEHLA SHATAK', 440, 4, { font: AF(62), fill: AMB, align: 'right' }); }, { bg: NAVY, stroke: AMB, lw: 6 }); flash(t, tF, 0.16);
    header(); caption(5, t - 0.1, d - 0.1); },
  /* newspaper montage: the stand with Kirmani, then the result */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tP = VR(6, 0.36), tB = VR(6, 0.57), tJ = VR(6, 0.8); stripes(t * 26, true); tint('rgba(4,20,14,0.5)');
    banner('9vaan WICKET · NAABAAD SAJHEDARI', 268, pop(t, 0.05, 0.4), { bg: INB, size: 52 });
    card(pop(t, 0.12, 0.4), 540, 470, 960, 250, () => { text('KAPIL DEV', -440, -70, { font: AF(54), fill: CR, align: 'left' }); text('175*', -440, 20, { font: AF(100), fill: AMB, align: 'left' });
      text('SYED KIRMANI', 440, -70, { font: AF(54), fill: CR, align: 'right' }); text('24*', 440, 20, { font: AF(100), fill: '#7fa6d9', align: 'right' });
      text('+', 0, -40, { font: AF(70), fill: TAN }); const kp = pop(t, tP - 0.2, 0.4); if (kp > 0) withT(() => { rr(-150, -52, 300, 104, 18); fillPath(AMB); text(count(126, (t - tP + 0.2) / 0.8) + ' RUN', 0, 4, { font: AF(64), fill: G }); }, { x: 0, y: 62, s: kp });
      text('140/8 SE 266/8 TAK', 0, 106, { font: IF(700, 22), fill: 'rgba(0,0,0,0)' }); }, { bg: NAVY, stroke: '#2a3a33', lw: 6 });
    chip('140/8 SE 266/8 · DONON AAKHIR TAK NAABAAD', 540, 626, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 25), h: 46, a: fade(t, tP + 0.5) });
    paper(t, tB - 0.25, { y: 896, w: 820, mast: 'KAHANI TIMES', date: 'TUNBRIDGE WELLS · 18 JUNE 1983', head: ['BHARAT 266/8,', 'ZIMBABWE 235'], sub: 'KAPIL DEV 175* · MAN OF THE MATCH', hsize: 70, rot: -0.025 });
    stamp('31 RUN SE JEET!', 716, 1082, t, tJ, { col: RED, size: 70, r: -0.07, bg: CR }); if (t > tJ) FX.confetti(t, { t0: tJ, n: 70 });
    chip('ZIMBABWE: KEVIN CURRAN 73 · BHARAT: MADAN LAL 3/42', 540, 1178, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(800, 23), h: 42, a: fade(t, tJ + 0.5) });
    header(); caption(6, t - 0.1, d - 0.1); },
  /* a television with nothing on it, the title seven days later, the question, then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const va = S.vo_at, L = tEnd - va, t7 = va + L * 0.26, tQ = va + L * 0.535, tC = va + L * 0.865, aTV = 1 - fade(t, tQ - 0.25, 0.3);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#1d1712'], [0.45, '#2a2118'], [0.8, '#0e3b2c'], [1, '#0a2a20']]); C.fillRect(0, 0, 1080, 1920); FX.glow(340, 600, 360, '170,200,220', 0.12 * aTV * (0.8 + 0.2 * hash(Math.floor(t * 14)))); topShade(0.5);
    banner('TV PAR DIKHAYA HI NAHI GAYA', 268, pop(t, va, 0.4), { bg: RED, size: 60 });
    tvSet(340, 570, 0.86, t, aTV); if (aTV > 0) { C.save(); C.globalAlpha = aTV; camIcon(800, 520, 0.95, (t - va - 0.5) / 0.4); chip('KOI VIDEO NAHI', 800, 690, { bg: CR, fg: RED, font: AF(46), h: 76, padX: 28, a: fade(t, va + 0.8) }); C.restore(); }
    const k7 = pop(t, t7, 0.45); card(k7, 540, 872, 960, 196, () => { trophy(-386, 34, 0.62); text('25 JUNE 1983 · LORD\'S', 440, -56, { font: IF(800, 28), fill: TAN, align: 'right', ls: 2 }); text('BHARAT WORLD CHAMPION', 440, 6, { font: AF(64), fill: AMB, align: 'right' });
      text('FINAL: WEST INDIES KO 43 RUN SE HARAYA', 440, 64, { font: IF(800, 25), fill: CR, align: 'right' }); }, { bg: NAVY, stroke: AMB, lw: 6 });
    if (k7 > 0) withT(() => chip('7 DIN BAAD', 0, 0, { bg: AMB, fg: G, font: AF(40), h: 62, padX: 26 }), { x: 230, y: 770, s: k7, r: -0.05 }); if (t > t7) FX.confetti(t, { t0: t7 + 0.1, n: 80 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('ODI KI SABSE BADI', 0, -96, { font: AF(84), fill: CR, shadow: 'rgba(0,0,0,0.45)' }); text('PARI KAUN SI?', 0, 4, { font: AF(104), fill: AMB, shadow: 'rgba(0,0,0,0.45)' }); }, { x: 540, y: 520, s: kq * (1 + 0.02 * Math.sin(t * 9)) });
    chip('COMMENT MEIN BATAIYE', 540, 660, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(800, 30), h: 56, a: fade(t, tC) }); },
    { q: 'SABSE BADI ODI PARI?', next: 'WARNE KI BALL OF THE CENTURY' }),
};
window.drawCover = () => { coverBase('17 PAR 5…', 'AUR KAPIL DEV!', 'WORLD CUP · TUNBRIDGE WELLS · 18 JUNE 1983', { s1: 124, s2: 112, band: RED, c1: '#fff', c2: AMB });
  C.fillStyle = GRASS; C.fillRect(0, 1420, 1080, 220); C.fillStyle = PITCH; C.fillRect(0, 1444, 1080, 90); C.fillStyle = grad(0, 1534, 0, 1650, [[0, 'rgba(14,59,44,0)'], [1, G]]); C.fillRect(0, 1534, 1080, 120);
  FX.glow(360, 1080, 520, '255,210,140', 0.25);
  withT(() => { rr(-250, -160, 500, 320, 26); fillPath(NAVY, '#2a3a33', 8); text('BHARAT', 0, -122, { font: IF(800, 30), fill: TAN, ls: 6 }); text('17/5', 0, 34, { font: AF(190), fill: '#ff8f8f' }); }, { x: 772, y: 820, r: 0.04 });
  kapilBat(0.4, 300, 1444, 1.42, 0.56, 'determined');
  withT(() => { C.font = AF(150); const w = C.measureText('175*').width + 90; rr(-w / 2, -104, w, 208, 22); fillPath(AMB, CR, 10); text('175*', 0, 10, { font: AF(150), fill: G }); }, { x: 790, y: 1130, r: -0.06 });
  chip('WOH PARI JISKA KOI VIDEO NAHI', 762, 1318, { bg: 'rgba(5,24,17,0.94)', fg: CR, font: IF(900, 30), h: 62 }); coverFoot(); };
ckBoot();
