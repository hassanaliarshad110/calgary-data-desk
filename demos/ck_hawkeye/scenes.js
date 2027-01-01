/* CRICKET KAHANI — Cricket Science: how Hawk-Eye knows where the ball was going (cameras, a 3D track, a predicted path, umpire's call). Vertical 1080x1920.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const SKY = '#8fd3f4', DEEP = '#06202b', DARK = '#0a1512', LIME = '#a6e38a', LEA = '#b3202a', SH = ['rgba(0,0,0,0.5)', 14, 0, 5];
const BATTER = kitOf('#efe9da', '#1f3a5f', { name: 'Batter', height: 430, skin: '#b07a4f', hair: { style: 'short', color: '#120d09' } });
const BOWLER = kitOf('#efe9da', null, { name: 'Bowler', height: 430, skin: '#a8744c', hair: { style: 'short', color: '#120d09' } });

/* ---------- this episode's own drawing ---------- */
function seg(x0, y0, x1, y1, col, lw = 5, dash = null, a = 1) { if (a <= 0) return; C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; if (dash) C.setLineDash(dash); C.beginPath(); C.moveTo(x0, y0); C.lineTo(x1, y1); C.stroke(); C.restore(); }
function pulse(x, y, t, t0, col = '255,220,150', sz = 90, n = 2) { for (let i = 0; i < n; i++) { const u = (t - t0 - i * 0.45) / 0.7; if (u <= 0 || u >= 1) continue; circle(x, y, 14 + sz * u); C.strokeStyle = `rgba(${col},${0.9 * (1 - u)})`; C.lineWidth = 7; C.stroke(); } }
/* a path given as fn(u) -> [x, y], drawn from u = a to u = b */
function trace(fn, a, b, col, lw = 10, dash = null, al = 1) { if (b <= a || al <= 0) return; C.save(); C.globalAlpha *= al; C.strokeStyle = col; C.lineWidth = lw; C.lineCap = 'round'; C.lineJoin = 'round'; if (dash) C.setLineDash(dash); C.beginPath(); const n = 48;
  for (let i = 0; i <= n; i++) { const p = fn(a + (b - a) * i / n); i ? C.lineTo(p[0], p[1]) : C.moveTo(p[0], p[1]); } C.stroke(); C.restore(); }
function samples(fn, k, n, col = AMB, r = 8) { for (let i = 0; i <= n; i++) { if (i / n > k) break; const p = fn(i / n); circle(p[0], p[1], r); fillPath(col, '#fff', 2.5); } }
/* a tracking camera seen from the side or from above; the lens points along `ang` */
function camIcon(x, y, ang, s = 1, col = CR, rec = 1) { if (s <= 0) return; withT(() => { rr(-38, -25, 70, 50, 10); fillPath(col, DARK, 5); poly([[32, -14], [62, -27], [62, 27], [32, 14]]); fillPath(col, DARK, 5); circle(-6, 0, 13); fillPath(DARK); circle(-6, 0, 6); fillPath(rec ? '#ff4d4d' : '#667'); }, { x, y, r: ang, s }); }
function gridBg(t, col = 'rgba(143,211,244,0.09)') { C.fillStyle = grad(0, 0, 0, 1920, [[0, '#04161e'], [0.55, DEEP], [1, '#04161e']]); C.fillRect(0, 0, 1080, 1920); C.strokeStyle = col; C.lineWidth = 2; for (let x = 30; x < 1080; x += 60) { C.beginPath(); C.moveTo(x, 0); C.lineTo(x, 1920); C.stroke(); } for (let y = 30; y < 1920; y += 60) { C.beginPath(); C.moveTo(0, y); C.lineTo(1080, y); C.stroke(); } }
function burst(x, y, t, t0, col = '#fff', n = 9, len = 70) { const u = (t - t0) / 0.32; if (u <= 0 || u >= 1) return; C.save(); C.strokeStyle = col; C.lineWidth = 8 * (1 - u); C.lineCap = 'round'; for (let i = 0; i < n; i++) { const an = i * TAU / n + 0.3; C.beginPath(); C.moveTo(x + Math.cos(an) * (26 + len * u * 0.6), y + Math.sin(an) * (26 + len * u * 0.6)); C.lineTo(x + Math.cos(an) * (30 + len * u), y + Math.sin(an) * (30 + len * u)); C.stroke(); } C.restore(); }
/* the wicket seen from the bowler's end, to scale: 22.86 cm wide, 71.1 cm high, bails on top; px = pixels per cm */
function wicketFront(cx, base, px, glow = 0) { const W = 22.86 * px, H = 71.1 * px, sw = 3.7 * px, xs = [cx - W / 2, cx - sw / 2, cx + W / 2 - sw];
  for (const x of xs) { rr(x, base - H, sw, H, sw * 0.28); fillPath(grad(x, 0, x + sw, 0, [[0, '#f8f1dc'], [0.6, CR], [1, '#c9bb96']]), '#6b5a35', 3); }
  for (const j of [0, 1]) { const x0 = xs[j] + sw * 0.45, x1 = xs[j + 1] + sw * 0.55; rr(x0, base - H - 1.27 * px, x1 - x0, 1.9 * px, 0.9 * px); fillPath(RED, DRED, 2.5); }
  if (glow > 0) FX.glow(cx, base - H / 2, H * 0.8, '255,220,150', 0.3 * glow); return { l: cx - W / 2, r: cx + W / 2, top: base - H - 1.27 * px, base }; }
function dimmed(a, fn) { C.save(); C.globalAlpha *= a; fn(); C.restore(); }
function lines(arr, x, y, gap, t, t0, step, o) { arr.forEach(([s, col], i) => { const k = t - t0 - i * step; if (k <= 0) return; withT(() => text(s, 0, 0, Object.assign({ fill: col }, o)), { x, y: y + i * gap, s: 1 + 0.5 * (1 - ease('expoOut', k / 0.3)), a: clamp(k / 0.12) }); }); }

/* the batter in a forward defensive stance that the ball has beaten: pads on, bat tucked in beside the back leg */
function guard(t, k = 0) { const p = battingPose(t, 0, k); p.armL.sw = p.armR.sw = 0.2; p.armL.el = p.armR.el = 0.42; return p; }
function legPad(a, b, s) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); withT(() => { rr(-15 * s, -16 * s, 30 * s, L + 22 * s, 12 * s); fillPath('#fbf7ea', '#8c8368', 3); C.fillStyle = '#b9b097'; for (let i = 1; i <= 3; i++) C.fillRect(-15 * s, L * i / 4 - 2, 30 * s, 4); }, { x: a[0], y: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2 }); }
function batter(x, gy, s, t, k = 0, ang = -0.55) { const p = guard(t, k), [hx, hy] = jointPos(BATTER, p, x, gy, s, 'wriR'); bat(hx, hy, ang, 0.86 * s);
  drawChar(BATTER, p, x, gy, s, { t }); for (const n of ['R', 'L']) legPad(jointPos(BATTER, p, x, gy, s, 'kne' + n), jointPos(BATTER, p, x, gy, s, 'ank' + n), s); }

/* s0 and the cover: a ball arriving from the left, stopped by the front pad; the stumps stand behind the batter */
const HK = { gy: 1062, pad: [650, 930], st: [872, 862] };
HK.ghost = u => [lerp(HK.pad[0], HK.st[0], u), lerp(HK.pad[1], HK.st[1], u) + 14 * Math.sin(Math.PI * u) * 0];
/* s3: the whole delivery from the side. u 0..0.66 = through the air to the bounce, 0.66..1 = bounce to pad */
const DV = { rel: [212, 640], b: [664, 952], pad: [892, 886] };
DV.fn = u => { if (u < 0.66) { const k = u / 0.66; return [lerp(DV.rel[0], DV.b[0], k), DV.rel[1] + (DV.b[1] - DV.rel[1]) * Math.pow(k, 1.55)]; } const k = (u - 0.66) / 0.34; return [lerp(DV.b[0], DV.pad[0], k), DV.b[1] - (DV.b[1] - DV.pad[1]) * (1.45 * k - 0.45 * k * k)]; };
/* s4: the virtual replay. Measured part: x 40..PX (the pad); predicted part: PX..SX (the stumps) */
const VP = { gy: 965, bx: 226, PX: 585, SX: 858 };
VP.y = x => x < VP.bx ? VP.gy - (VP.bx - x) * 0.8 : VP.gy - 0.512 * (x - VP.bx) + 0.00035 * (x - VP.bx) * (x - VP.bx);
VP.m = u => { const x = lerp(40, VP.PX, u); return [x, VP.y(x)]; }; VP.p = u => { const x = lerp(VP.PX, VP.SX, u); return [x, VP.y(x)]; };

const DRAW_FN = {
  /* hook: night, close on the batter. The ball dies on the pad; a dotted line carries on to the stumps */
  s0: t => { const S = TL.shot('s0'), d = S.dur, gy = HK.gy, tHit = VR(0, 0.15), tN = VR(0, NP(0, 0.2)) + 0.12, tQ = VR(0, NP(0, 0.47)) + 0.03, tS = Math.max(tQ + 0.9, VR(0, 0.84)), u = t - tHit;
    sideGround(t, { night: true, gy: gy - 52, y0: 590, rows: 6, seed: 4 }); tint('rgba(3,14,10,0.18)');
    stumps(t, 1e9, 838, gy, 0.92); batter(704, gy, 1.24, t, clamp(u * 4) * 0.5);
    if (t > tQ) { const k = ease('inOut', clamp((t - tQ - 0.15) / (tS - tQ - 0.15))); trace(HK.ghost, 0, k, SKY, 9, [5, 20]); const p = HK.ghost(k); dimmed(0.6, () => ball(p[0], p[1], 30, { rot: t * 10, col: LEA }));
      if (t > tS) { pulse(HK.st[0], HK.st[1], t, tS, '143,211,244', 110, 3); withT(() => text('?', 0, 0, { font: AF(190), fill: SKY, shadow: SH }), { x: 944, y: 700, s: pop(t, tS, 0.4), r: 0.1 }); } }
    if (u < 0) ballFly(t, 0.12, tHit - 0.12, [-60, 800], HK.pad, { r: 34, n: 6, col: LEA });
    else { const f = clamp(u / 0.5), bx = HK.pad[0] - 58 * ease('out', f), by = HK.pad[1] + (gy + 6 - HK.pad[1]) * ease('bounce', f); C.fillStyle = 'rgba(0,0,0,0.35)'; C.beginPath(); C.ellipse(bx, gy + 36, 34, 8, 0, 0, TAU); C.fill(); ball(bx, by, 34, { rot: -f * 2.2, col: LEA }); burst(HK.pad[0], HK.pad[1], t, tHit, '#fff', 10, 90); }
    const aOld = 1 - fade(t, tQ - 0.12, 0.18);
    text('GEND PAD PAR LAGI…', 540, 318, { font: AF(92), fill: CR, a: fade(t, 0.05, 0.18) * aOld, shadow: SH });
    const kn = t - tN; if (kn > 0 && aOld > 0) withT(() => text('STUMP TAK PAHUNCHI HI NAHIN', 0, 0, { font: AF(70), fill: AMB, shadow: SH }), { x: 540, y: 428, s: 1 + 1.1 * (1 - ease('expoOut', kn / 0.3)), a: clamp(kn / 0.12) * aOld });
    if (t > tQ) { text('PHIR HAWK-EYE KO', 540, 312, { font: AF(88), fill: CR, a: fade(t, tQ, 0.18), shadow: SH }); const kq = t - tQ - 0.25; if (kq > 0) withT(() => text('KAISE PATA?', 0, 0, { font: AF(128), fill: AMB, shadow: SH }), { x: 540, y: 436, s: 1 + 1.2 * (1 - ease('expoOut', kq / 0.3)), a: clamp(kq / 0.12) }); }
    flash(t, tHit, 0.18, '255,235,190', 0.4); header(fade(t, 2.6, 0.5)); caption(0, t - 0.5, d - 0.5); },
  /* the ground from above: cameras come on all round it; then pictures per second, TV camera against tracking camera */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tC = VR(1, 0.27), tF = VR(1, NP(1, 0.55)) + 0.02, cx = 540, cy = 716, R = 350, AN = [-2.2, -0.94, 0, 0.94, 2.2, Math.PI];
    stripes(t * 30); tint('rgba(4,20,14,0.55)'); groundTop(cx, cy, R, R, { pl: 236, pw: 60 });
    chip('MAIDAAN KE CHAARON TARAF', 540, 288, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.05, 0.2) });
    AN.forEach((an, i) => { const t0 = 0.22 + i * Math.max(0.16, (tC + 0.25 - 0.22) / 6), k = pop(t, t0, 0.35); if (k <= 0) return; const x = cx + Math.cos(an) * (R + 52), y = cy + Math.sin(an) * (R + 52), ax = cx + Math.cos(an) * 40, ay = cy + Math.sin(an) * 40;
      C.save(); C.globalAlpha = 0.16 * fade(t, t0, 0.3); poly([[x, y], [ax - Math.sin(an) * 62, ay + Math.cos(an) * 62], [ax + Math.sin(an) * 62, ay - Math.cos(an) * 62]]); fillPath(SKY); C.restore();
      seg(x, y, ax, ay, SKY, 4, [4, 14], fade(t, t0, 0.3) * 0.9); pulse(x, y, t, t0, '143,211,244', 50, 1); camIcon(x, y, an + Math.PI, 0.92 * k, CR, Math.sin(t * 7 + i) > -0.4 ? 1 : 0); });
    ball(cx + Math.sin(t * 1.3) * 6, cy + ((t * 0.55) % 1) * 170 - 85, 13, { rot: t * 9, col: LEA });
    const kc = pop(t, tC, 0.45); if (kc > 0 && t < tF + 0.3) withT(() => { circle(0, 0, 150); fillPath(INK, AMB, 7); text('6+', 0, -18, { font: AF(150), fill: AMB }); text('TEZ CAMERE', 0, 82, { font: IF(900, 30), fill: CR, ls: 2 }); }, { x: cx, y: cy, s: kc * (1 - fade(t, tF, 0.25)) });
    if (t > tF) { const uu = t - tF; tint(`rgba(3,14,10,${0.72 * fade(uu, 0, 0.25)})`);
      card(pop(uu, 0.02, 0.4), 540, 700, 960, 640, () => { text('EK SECOND MEIN TASVEEREIN', 0, -268, { font: IF(900, 30), fill: TAN, ls: 3 }); C.fillStyle = '#22322b'; C.fillRect(-430, -8, 860, 3);
        const row = (y, lab, num, col, n, r, t0) => { const a = fade(uu, t0, 0.25); if (a <= 0) return; C.save(); C.globalAlpha *= a; text(lab, -430, y - 78, { font: IF(900, 32), fill: CR, align: 'left' }); text(num, 430, y - 64, { font: AF(104), fill: col, align: 'right' });
          const f = q => [-400 + 560 * q, y + 92 - 118 * Math.sin(Math.PI * (0.12 + 0.76 * q))], kk = clamp((uu - t0) / 0.9); trace(f, 0, 1, 'rgba(244,236,216,0.18)', 4);
          for (let i = 0; i < n; i++) { if (i / (n - 1) > kk) break; const p = f(i / (n - 1)); circle(p[0], p[1], r); fillPath(col === CR ? '#d6cdb6' : AMB, DARK, 2.5); } C.restore(); };
        row(-120, 'AAM TV CAMERA', '25', CR, 5, 15, 0.2); row(160, 'HAWK-EYE CAMERA', '100+', AMB, 22, 10, 0.7);
        text('100 SE ZYADA', 430, 208, { font: IF(900, 26), fill: AMB, align: 'right', a: fade(uu, 0.9, 0.25) }); }, { bg: DARK, stroke: SKY, lw: 6 }); }
    header(); caption(1, t - 0.1, d - 0.1); },
  /* three cameras, three flat views of one ball; together they give its place in space */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tC = VR(2, NP(2, 0.41)) + 0.03, t3 = VR(2, NP(2, 0.88)) + 0.05, pos = q => [540 + 74 * Math.sin(q * 1.1), 722 - 46 * Math.sin(q * 1.1 + 0.7)], [bx, by] = pos(t);
    const CAMS = [{ x: 168, y: 452, col: SKY, sx: 168, sy: 612, o: [-30, 10], n: 'CAMERA 1' }, { x: 912, y: 452, col: AMB, sx: 912, sy: 612, o: [34, -14], n: 'CAMERA 2' }, { x: 214, y: 986, col: LIME, sx: 470, sy: 986, o: [4, 24], n: 'CAMERA 3' }];
    gridBg(t); FX.glow(bx, by, 420, '143,211,244', 0.12);
    chip('HAR CAMERA · ALAG KON', 540, 288, { bg: CR, fg: G, font: AF(54), h: 86, padX: 32, a: fade(t, 0.05, 0.2) });
    CAMS.forEach((c, i) => { const t0 = 0.12 + i * 0.3, k = pop(t, t0, 0.35); if (k <= 0) return; const an = Math.atan2(by - c.y, bx - c.x), on = t > tC ? 1 : 0.55;
      seg(c.x, c.y, bx, by, c.col, t > tC ? 7 : 5, t > tC ? null : [6, 14], fade(t, t0 + 0.1, 0.3) * on); camIcon(c.x, c.y, an, 1.05 * k, c.col);
      withT(() => { rr(-92, -64, 184, 128, 12); fillPath('#030f14', c.col, 5); C.strokeStyle = 'rgba(255,255,255,0.16)'; C.lineWidth = 2; C.beginPath(); C.moveTo(-80, 0); C.lineTo(80, 0); C.moveTo(0, -52); C.lineTo(0, 52); C.stroke();
        const px = c.o[0] + (bx - 540) * (i === 1 ? -0.55 : 0.55), py = c.o[1] + (by - 722) * (i === 2 ? 0.9 : 0.5); circle(px, py, 15); fillPath(LEA, '#fff', 3); text(c.n, 0, i === 2 ? -84 : 86, { font: IF(900, 22), fill: c.col, ls: 2 }); }, { x: c.sx, y: c.sy, s: k }); });
    if (t > tC) { for (let j = 12; j >= 1; j--) { const q = t - j * 0.14; if (q < tC) continue; const p = pos(q); circle(p[0], p[1], 7); fillPath(rgba(AMB, 0.25 + 0.6 * (1 - j / 12)), null); } pulse(bx, by, t, tC, '255,183,3', 120, 2);
      const kc = pop(t, tC, 0.4); withT(() => chip('COMPUTER: SAB MILAKAR', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 76, padX: 28 }), { x: 540, y: 388, s: kc });
      chip('HAR PAL GEND KI JAGAH', 742, 1040, { bg: 'rgba(3,15,20,0.92)', fg: AMB, font: IF(900, 26), h: 52, a: fade(t, tC + 0.5, 0.25) }); }
    ball(bx, by, 40, { rot: t * 5, col: LEA });
    if (t > t3) { const k = fade(t, t3, 0.25); for (const [dx, dy, lab] of [[150, 0, 'X'], [0, -150, 'Y'], [-104, 92, 'Z']]) { seg(bx, by, bx + dx * k, by + dy * k, '#fff', 7); text(lab, bx + dx * 1.18, by + dy * 1.18, { font: AF(44), fill: '#fff', a: k }); }
      stamp('3D', 858, 902, t, t3, { col: AMB, size: 128, r: -0.08, bg: '#030f14' }); flash(t, t3, 0.16, '255,235,190', 0.3); }
    header(); caption(2, t - 0.1, d - 0.1); },
  /* the ground from the side by day: the delivery is laid down dot by dot from hand to pad; three things read off it */
  s3: t => { const S = TL.shot('s3'), d = S.dur, gy = 952, tE = VR(3, 0.42), k = clamp((t - 0.18) / Math.max(0.8, tE - 0.18)), tA = VR(3, NP(3, 0.55)) + 0.05, tB = VR(3, 0.7), tM = VR(3, 0.82);
    sideGround(t, { gy: gy - 50, y0: 470, rows: 5, seed: 6 }); tint('rgba(4,20,14,0.2)');
    stumps(t, 1e9, 38, gy, 0.5); stumps(t, 1e9, 952, gy, 0.5);
    drawChar(BOWLER, bowlPose(0.37, 1), 150, gy, 0.8, { t: 0.37 }); batter(916, gy, 0.8, t, 0);
    chip('HAATH SE PAD TAK · POORA RAASTA', 540, 288, { bg: CR, fg: G, font: AF(50), h: 86, padX: 30, a: fade(t, 0.05, 0.2) });
    trace(DV.fn, 0, k, 'rgba(255,183,3,0.55)', 6); samples(DV.fn, k, 30, AMB, 9); const p = DV.fn(k); ball(p[0], p[1], 20, { rot: t * 14, col: LEA });
    if (k >= 1) { burst(DV.pad[0], DV.pad[1], t, 0.18 + Math.max(0.8, tE - 0.18), '#fff', 8, 50); }
    chip('HAATH', DV.rel[0] + 6, DV.rel[1] - 58, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 24), h: 46, a: fade(t, 0.25, 0.25) }); chip('PAD', DV.pad[0] - 58, DV.pad[1] - 62, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 24), h: 46, a: fade(t, 0.18 + Math.max(0.8, tE - 0.18), 0.2) });
    const ic = [() => { for (let i = 0; i < 3; i++) seg(-112, -16 + i * 16, -70 + i * 6, -16 + i * 16, AMB, 6); ball(-42, 0, 19, { col: LEA }); }, () => { C.save(); C.strokeStyle = AMB; C.lineWidth = 7; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-112, -20); C.lineTo(-82, 20); C.lineTo(-46, -22); C.stroke(); C.restore(); seg(-116, 22, -40, 22, CR, 4); },
      () => { C.save(); C.strokeStyle = AMB; C.lineWidth = 7; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(-112, -20); C.lineTo(-82, 2); C.lineTo(-46, -6); C.stroke(); C.restore(); seg(-82, 2, -48, 26, 'rgba(244,236,216,0.55)', 4, [3, 9]); }];
    [['RAFTAAR', tA, 196], ['UCHHAAL', tB, 540], ['MOD', tM, 884]].forEach(([lab, t0, x], i) => card(pop(t, t0, 0.4), x, 1092, 316, 112, () => { withT(() => ic[i](), { x: -30 }); text(lab, -34, 2, { font: AF(50), fill: CR, align: 'left' }); }, { bg: DARK, stroke: AMB, lw: 5 }));
    if (t > tB) pulse(DV.b[0], DV.b[1], t, tB, '255,183,3', 70, 2); if (t > tM) { const q = DV.fn(0.83); pulse(q[0], q[1], t, tM, '255,255,255', 60, 2); }
    header(); caption(3, t - 0.1, d - 0.1); },
  /* the virtual replay: the measured line stops at the pad; the computer carries it on as a dotted line to the stumps */
  s4: t => { const S = TL.shot('s4'), d = S.dur, gy = VP.gy, tP = Math.min(1.0, VR(4, 0.1)), km = ease('out', clamp((t - 0.08) / (tP - 0.08))), tX = VR(4, NP(4, 0.4)) + 0.05, tS = Math.max(tX + 0.9, VR(4, NP(4, 0.745))), tA = VR(4, NP(4, 0.8)) + 0.12, kp = ease('inOut', clamp((t - tX) / (tS - tX))), P = VP.m(1), Sx = VP.p(1);
    gridBg(t); C.fillStyle = 'rgba(143,211,244,0.16)'; C.fillRect(0, gy, 1080, 56); C.fillStyle = 'rgba(143,211,244,0.5)'; C.fillRect(0, gy, 1080, 4);
    batter(650, gy, 1.02, 1.1, 0.5); C.fillStyle = 'rgba(6,32,43,0.55)'; C.fillRect(400, 430, 480, gy - 430);
    C.fillStyle = 'rgba(143,211,244,0.16)'; C.fillRect(400, gy, 480, 4);
    stumps(t, 1e9, 826, gy, 0.86); if (t > tS) FX.glow(Sx[0], Sx[1], 170, '143,211,244', 0.4 + 0.15 * Math.sin(t * 8));
    chip('PAD KE BAAD KA RAASTA?', 540, 288, { bg: RED, font: AF(56), h: 88, padX: 32, a: fade(t, 0.05, 0.2) });
    if (t < tX + 0.3) { const a = fade(t, tP, 0.25) * (1 - fade(t, tX, 0.3)); text('?', 772, 770, { font: AF(170), fill: CR, a: a * 0.9, shadow: SH }); chip('KISI NE NAHIN DEKHA', 772, 560, { bg: 'rgba(3,15,20,0.92)', fg: CR, font: IF(900, 26), h: 52, a }); }
    trace(VP.m, 0, km, AMB, 11); samples(VP.m, km, 16, AMB, 9);
    if (t > tX) { trace(VP.p, 0, kp, SKY, 10, [4, 21]); const g = VP.p(kp); dimmed(0.65, () => ball(g[0], g[1], 25, { rot: t * 10, col: LEA })); if (t > tS) pulse(Sx[0], Sx[1], t, tS, '143,211,244', 100, 3); }
    ball(P[0] * km + 40 * (1 - km), VP.y(lerp(40, VP.PX, km)), 26, { rot: t * (km < 1 ? 14 : 0), col: LEA }); burst(P[0], P[1], t, tP, '#fff', 9, 70);
    const k1 = pop(t, tP + 0.15, 0.4); withT(() => chip('NAAPA HUA RAASTA', 0, 0, { bg: AMB, fg: G, font: AF(42), h: 70, padX: 26 }), { x: 262, y: 700, s: k1 }); seg(300, 740, 360, 838, AMB, 4, [3, 10], fade(t, tP + 0.2, 0.25));
    const k2 = pop(t, tX + 0.35, 0.4); withT(() => chip('ANUMAAN', 0, 0, { bg: SKY, fg: G, font: AF(50), h: 78, padX: 28 }), { x: 800, y: 560, s: k2 }); seg(780, 604, 742, 770, SKY, 4, [3, 10], fade(t, tX + 0.4, 0.25));
    stamp('ANUMAAN = PREDICTION', 540, 426, t, tA, { col: '#fff', size: 66, r: -0.035, bg: RED }); flash(t, tA, 0.16, '255,235,190', 0.3);
    header(); caption(4, t - 0.1, d - 0.1); },
  /* the ICC's reason; then the wicket from the front, to scale: more than half the ball inside the zone, or not */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tU = VR(5, NP(5, 0.33)) + 0.38, tR = VR(5, NP(5, 0.52)) + 0.03;
    stripes(t * 30); tint('rgba(4,20,14,0.58)');
    if (t < tR) { FX.glow(540, 640, 520, '255,210,140', 0.12); chip('ICC CRICKET COMMITTEE, 2021', 540, 292, { bg: CR, fg: G, font: AF(50), h: 84, padX: 30, a: fade(t, 0.05, 0.2) });
      card(pop(t, 0.12, 0.4), 540, 566, 920, 300, () => { text('TECHNOLOGY MEIN', 0, -58, { font: AF(96), fill: CR }); text('ANUMAAN SHAAMIL', 0, 56, { font: AF(96), fill: SKY }); }, { bg: DARK, stroke: SKY, lw: 6 });
      text('ISLIYE…', 540, 792, { font: IF(900, 38), fill: TAN, ls: 4, a: fade(t, tU - 0.35, 0.2) }); stamp("UMPIRE'S CALL", 540, 918, t, tU, { col: AMB, size: 120, r: -0.045, bg: DARK }); flash(t, tU, 0.16, '255,235,190', 0.35); }
    else { const u = t - tR, cx = 540, base = 992, px = 7.2, tA = Math.max(0.5, VR(5, 0.74) - tR), tB = Math.max(tA + 0.7, VR(5, 0.9) - tR), r = 3.6 * px, yb = 610;
      chip('NOT OUT KAB PALTEGA?', 540, 292, { bg: RED, font: AF(56), h: 88, padX: 32, a: fade(u, 0.03, 0.2) });
      text('STUMP KA DAAYRA: NEECHE SE BAILS KE OOPAR TAK (APRIL 2021 SE)', 540, 372, { font: IF(800, 24), fill: TAN, a: fade(u, 0.3, 0.3) });
      const z = wicketFront(cx, base, px, 0); C.fillStyle = '#3f8a52'; C.fillRect(150, base, 780, 8);
      const kz = fade(u, 0.15, 0.3); C.save(); C.globalAlpha = kz; C.fillStyle = 'rgba(255,183,3,0.2)'; C.fillRect(z.l, z.top, z.r - z.l, base - z.top); C.setLineDash([12, 10]); C.strokeStyle = AMB; C.lineWidth = 5; C.strokeRect(z.l, z.top, z.r - z.l, base - z.top); C.restore();
      chip('STUMP KA DAAYRA', cx, z.top - 40, { bg: AMB, fg: G, font: IF(900, 24), h: 46, a: kz });
      const small = (x, k) => { if (k <= 0) return; ball(x, yb, r * k, { col: LEA, rot: 0.4 }); circle(x, yb, r * k); C.strokeStyle = '#fff'; C.lineWidth = 3; C.stroke(); };
      /* a close look at the edge of the zone. side -1: the zone lies to the right of the edge and the ball's centre is inside it; side 1: the zone lies to the left and the centre is outside */
      const inset = (X, k, side, col) => { if (k <= 0) return; withT(() => { circle(0, 0, 106); fillPath('#07140f', col, 7); C.save(); circle(0, 0, 101); C.clip(); const ex = side < 0 ? -16 : 14; C.fillStyle = 'rgba(255,183,3,0.26)'; C.fillRect(side < 0 ? ex : -120, -110, side < 0 ? 140 : 120 + ex, 220);
        C.setLineDash([10, 8]); C.strokeStyle = AMB; C.lineWidth = 5; C.beginPath(); C.moveTo(ex, -110); C.lineTo(ex, 110); C.stroke(); C.setLineDash([]); const bx = side < 0 ? ex + 22 : ex + 26; ball(bx, 0, 62, { col: LEA, rot: 0.4 }); circle(bx, 0, 62); C.strokeStyle = '#fff'; C.lineWidth = 4; C.stroke(); circle(bx, 0, 9); fillPath('#fff', DARK, 3); C.restore(); }, { x: X, y: yb, s: k }); };
      small(z.l + 8, pop(u, tA, 0.35)); small(z.r + 9, pop(u, tB, 0.35));
      if (u > tA) { seg(z.l + 8 - r - 6, yb, 346, yb, '#fff', 4, [3, 10], fade(u, tA, 0.2)); inset(234, pop(u, tA + 0.05, 0.4), -1, '#fff'); chip('AADHE SE ZYADA GEND ANDAR', 234, 752, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 22), h: 46, padX: 18, a: fade(u, tA + 0.15, 0.2) });
        const k = pop(u, tA + 0.25, 0.4); withT(() => chip('HITTING', 0, 0, { bg: RED, font: AF(62), h: 92, padX: 34 }), { x: 234, y: 830, s: k }); }
      if (u > tB) { seg(z.r + 9 + r + 6, yb, 734, yb, AMB, 4, [3, 10], fade(u, tB, 0.2)); inset(846, pop(u, tB + 0.05, 0.4), 1, AMB); chip('AADHI YA KAM ANDAR', 846, 752, { bg: 'rgba(5,24,17,0.92)', fg: CR, font: IF(900, 22), h: 46, padX: 18, a: fade(u, tB + 0.15, 0.2) });
        const k = pop(u, tB + 0.25, 0.4); withT(() => chip("UMPIRE'S CALL", 0, 0, { bg: AMB, fg: G, font: AF(50), h: 84, padX: 26 }), { x: 846, y: 826, s: k }); chip('MAIDAANI FAISLA QAAYAM', 846, 896, { bg: 'rgba(5,24,17,0.92)', fg: AMB, font: IF(900, 22), h: 46, padX: 18, a: fade(u, tB + 0.55, 0.25) }); }
      flash(t, tR, 0.14, '255,255,240', 0.3); }
    header(); caption(5, t - 0.1, d - 0.1); },
  /* our own front page for 2001 and a two-step timeline; then what its inventor says */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tT = VR(6, 0.2), tH = VR(6, NP(6, 0.4)) + 0.03;
    stripes(t * 30, true); tint('rgba(4,20,14,0.55)');
    if (t < tH) { paper(t, 0.06, { x: 540, y: 600, rot: -0.03, w: 900, mast: 'KAHANI TIMES', date: '2001', head: ['TV PAR PEHLI BAAR:', 'HAWK-EYE'], sub: "LORD'S TEST · ENGLAND v PAKISTAN", hsize: 88 });
      const k1 = pop(t, tT, 0.4), k2 = pop(t, tT + 0.5, 0.4); seg(330, 966, 330 + 420 * fade(t, tT + 0.2, 0.4), 966, TAN, 6, [4, 14]);
      withT(() => chip('2001 · TV PAR', 0, 0, { bg: CR, fg: G, font: AF(46), h: 78, padX: 28 }), { x: 270, y: 966, s: k1 }); withT(() => chip('2009 · DRS MEIN', 0, 0, { bg: AMB, fg: G, font: AF(46), h: 78, padX: 28 }), { x: 796, y: 966, s: k2 }); }
    else { const u = t - tH, tQ = Math.max(0.7, VR(6, NP(6, 0.62)) + 0.03 - tH); FX.glow(540, 700, 560, '143,211,244', 0.12);
      plate('PAUL HAWKINS', 'HAWK-EYE KE INVENTOR', SKY, 338, pop(u, 0.04, 0.45));
      card(pop(u, 0.3, 0.4), 540, 700, 940, 440, () => { C.fillStyle = AMB; C.fillRect(-420, -176, 10, 352); }, { bg: DARK, stroke: AMB, lw: 6 });
      lines([["HUM UMPIRE'S CALL KE", CR], ['DAAYRE SE KAHIN', CR], ['ZYADA SATEEK HAIN', AMB]], 552, 588, 112, u, tQ, 0.42, { font: AF(88) });
      chip('PAUL HAWKINS, 2024', 540, 980, { bg: CR, fg: G, font: IF(900, 30), h: 60, a: fade(u, tQ + 1.0, 0.3) }); flash(t, tH, 0.14, '255,255,240', 0.3); }
    header(); caption(6, t - 0.1, d - 0.1); },
  /* his second remark; the question, as two buttons; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tZ = VR(7, 0.2), tV = VR(7, NP(7, 0.38)) + 0.03, tY = VR(7, NP(7, 0.465, 0.04)) + 0.03, tC = VR(7, NP(7, 0.53, 0.04)) + 0.03; stripes(t * 30); tint('rgba(4,20,14,0.55)'); FX.glow(540, 700, 520, '255,210,140', 0.14);
    if (t < tV) { chip('PAUL HAWKINS KE MUTABIQ', 540, 300, { bg: CR, fg: G, font: AF(48), h: 80, padX: 30, a: fade(t, 0.05, 0.2) }); text('AAJ DOBARA BANAAYEIN?', 540, 500, { font: AF(104), fill: CR, a: fade(t, 0.12, 0.2), shadow: SH });
      card(pop(t, tZ, 0.4), 540, 770, 920, 300, () => { text("SHAYAD UMPIRE'S CALL KI", 0, -56, { font: AF(76), fill: AMB }); text('ZAROORAT NAHIN', 0, 54, { font: AF(100), fill: CR }); }, { bg: DARK, stroke: AMB, lw: 6 }); }
    else { const u = t - tV; text("UMPIRE'S CALL", 540, 330, { font: AF(128), fill: CR, a: fade(u, 0, 0.2), shadow: SH }); text('AAPKI RAAY?', 540, 444, { font: IF(900, 40), fill: TAN, ls: 4, a: fade(u, 0.1, 0.2) });
      const b = (x, lab, bg, fg, t0, ph) => { const k = pop(u, t0, 0.4); if (k <= 0) return; withT(() => { rr(-206, -130, 412, 260, 36); fillPath(bg, '#fff', 7); text(lab, 0, 8, { font: AF(150), fill: fg }); }, { x, y: 720, s: k * (1 + 0.035 * Math.sin(t * 5 + ph)), r: ph ? 0.025 : -0.025 }); };
      b(274, 'RAHE?', '#2f8f57', '#fff', 0.12, 0); b(806, 'HATE?', RED, '#fff', Math.max(0.4, tY - tV), Math.PI); text('YA', 540, 720, { font: AF(64), fill: AMB, a: fade(u, Math.max(0.3, tY - tV - 0.12), 0.2), shadow: SH });
      const kc = pop(t, tC, 0.4); if (kc > 0) withT(() => chip('COMMENT MEIN BATAIYE', 0, 0, { bg: CR, fg: G, font: AF(54), h: 88, padX: 32 }), { x: 540, y: 976, s: kc, r: -0.02 }); flash(t, tV, 0.14, '255,255,240', 0.3); } },
    { q: "UMPIRE'S CALL: RAHE YA HATE?", next: 'NEWLANDS 2018: PEELA KAAGAZ' }),
};
window.drawCover = () => { coverBase('HAWK-EYE KO', 'KAISE PATA?', 'CRICKET SCIENCE', { s1: 124, s2: 124, band: RED, c1: '#fff', c2: AMB });
  const gy = 1500; FX.glow(560, 1180, 720, '143,211,244', 0.2); C.fillStyle = 'rgba(217,192,138,0.92)'; rr(70, gy - 14, 940, 74, 16); C.fill();
  chip('GEND STUMP TAK PAHUNCHI HI NAHIN…', 540, 668, { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 34), h: 64 });
  for (const [x, y] of [[150, 800], [930, 800]]) { const an = Math.atan2(1290 - y, 520 - x); seg(x, y, 520, 1290, SKY, 5, [5, 16], 0.8); camIcon(x, y, an, 1.25, CR); }
  stumps(0, 1e9, 770, gy + 20, 1.5); batter(560, gy + 20, 1.72, 0.6, 0.5);
  const P = [462, 1322], Sx = [826, 1214]; seg(P[0], P[1], Sx[0], Sx[1], SKY, 13, [5, 28]); FX.glow(Sx[0], Sx[1], 190, '143,211,244', 0.55); dimmed(0.6, () => ball(Sx[0], Sx[1], 40, { col: LEA, rot: 0.5 }));
  seg(84, 1236, P[0] - 50, 1306, AMB, 13); for (let i = 0; i < 5; i++) { circle(100 + i * 62, 1240 + i * 14.4, 11); fillPath(AMB, '#fff', 3); }
  ball(P[0] - 14, P[1], 50, { col: LEA, rot: 0.3 }); withT(() => text('?', 0, 0, { font: AF(230), fill: SKY, shadow: SH }), { x: 952, y: 1076, r: 0.1 });
  withT(() => chip('CAMERE + COMPUTER + ANUMAAN', 0, 0, { bg: AMB, fg: G, font: AF(62), h: 104, padX: 34 }), { x: 540, y: 1626, r: -0.03 });
  rr(180, 1682, 720, 130, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
