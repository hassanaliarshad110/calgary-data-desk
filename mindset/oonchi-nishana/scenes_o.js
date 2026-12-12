// ===== "Aim Higher Than the Target" — scene set for The Prince, Ch. 6 (tr. Marriott): the clever archers
// New for this episode: a dawn archery field (rolling hills, mist, a straw target on a tripod far away), a Renaissance
// archer silhouette with feathered cap and quiver whose aim angle animates, arrows that fly on true arcs (direct aim drops
// into the grass; the high aim lands in the gold), an ink sketch of the archer on a parchment page, a bullseye close-up,
// a hillside path of glowing footprints behind a great figure, a cut-away office tower at dawn (junior on floor 1, a
// senior two floors up), a desk lamp throwing the junior's taller shadow, a bow-limits diagram with three arcs and clouds,
// a morning notepad where "done" is struck out and "excellent" circled, a target full of arrows under comment bubbles.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipO(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const OC = { gold: '#F6D27A', grass0: '#1A1A12', grass1: '#0A0A07', hill1: '#3A2A3E', hill2: '#24182A', hill3: '#140E18' };

// ---------- geometry ----------
function qb(p0, c, p1, k) { const a = (1 - k) * (1 - k), b = 2 * (1 - k) * k, d = k * k; return [a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]]; }
function qbAng(p0, c, p1, k) { const dx = 2 * (1 - k) * (c[0] - p0[0]) + 2 * k * (p1[0] - c[0]), dy = 2 * (1 - k) * (c[1] - p0[1]) + 2 * k * (p1[1] - c[1]); return Math.atan2(dy, dx); }
function trail(p0, c, p1, k0, k1, col, lw = 6, dash = [18, 16], glowA = 0) {
  if (k1 <= k0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash(dash);
  if (glowA) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
  ctx.beginPath(); const n = 48; for (let i = 0; i <= n; i++) { const p = qb(p0, c, p1, lerp(k0, k1, i / n)); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.restore(); }
// arrow with its tip at (0,0) pointing +x
function arrowO(x, y, ang, s = 1, embed = 0) { withT(x, y, s, ang, () => {
  const tail = -170; line(tail, 0, -embed - 4, 0, '#E8D8B0', 7); line(tail, 0, -embed - 4, 0, 'rgba(90,60,30,0.6)', 2);
  if (embed < 20) P(poly([0, 0, -30, -12, -24, 0, -30, 12]), '#C8CCD4', '#3A3A40', 2);
  P(poly([tail + 40, 0, tail + 6, -20, tail - 4, -20, tail + 16, 0, tail - 4, 20, tail + 6, 20]), '#C0392B', null); }); }
function flyArrowO(p0, c, p1, k, s = 1) { if (k <= 0) return; const kk = Math.min(k, 1); const p = qb(p0, c, p1, kk), a = qbAng(p0, c, p1, kk); arrowO(p[0], p[1], a, s, k >= 1 ? 40 : 0); }
function puff(x, y, k, s = 1, col = '200,170,120') { if (k <= 0 || k >= 1) return; for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; const r = 30 + 110 * easeOut(k) * (0.6 + rnd(i) * 0.6);
  ctx.fillStyle = `rgba(${col},${0.5 * (1 - k)})`; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * s, y + Math.sin(a) * r * 0.5 * s, (18 + 22 * k) * s, 0, 6.283); ctx.fill(); } }

// ---------- set pieces ----------
function hillsO(y, amp, col, seed = 1, f = 0.004) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, H + 400);
  for (let x = -400; x <= W + 400; x += 30) ctx.lineTo(x, y - amp * (0.5 + 0.5 * Math.sin(x * f + seed)) - amp * 0.3 * Math.sin(x * f * 2.7 + seed * 3)); ctx.lineTo(W + 400, H + 400); ctx.closePath(); ctx.fill(); }
function grassTufts(y0, y1, n, t, col = '#060604', seed = 3, s = 1) { ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = rnd(i * 3 + seed) * (W + 300) - 150, y = lerp(y0, y1, rnd(i * 7 + seed)); const h = (20 + rnd(i) * 40) * s * (0.6 + (y - y0) / Math.max(1, y1 - y0)); const sw = Math.sin(t * 1.3 + i) * 5 * s;
    ctx.lineWidth = 3 * s; for (let b = -2; b <= 2; b++) { ctx.beginPath(); ctx.moveTo(x + b * 4 * s, y); ctx.quadraticCurveTo(x + b * 6 * s + sw * 0.5, y - h * 0.6, x + b * 10 * s + sw, y - h); ctx.stroke(); } } }
function dawnField(t, o = {}) { // sky + three hill layers + meadow; returns nothing; o.hz horizon, o.sx sun x
  const hz = o.hz ?? 1160;
  dawnSkyM(t, { sx: o.sx ?? 760, sy: hz - 120, sun: o.sun ?? 1 });
  alpha(0.9, () => hillsO(hz - 40, 150, OC.hill1, 1.3, 0.0035)); mist(hz - 60, t, 0.28, '255,190,160');
  hillsO(hz + 10, 90, OC.hill2, 4.1, 0.005);
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#2A2418'); g.addColorStop(0.35, OC.grass0); g.addColorStop(1, OC.grass1);
  ctx.fillStyle = g; ctx.fillRect(-400, hz + 40, W + 800, H + 400 - hz);
  alpha(0.35, () => { const r = ctx.createRadialGradient(o.sx ?? 760, hz + 40, 10, o.sx ?? 760, hz + 40, 700); r.addColorStop(0, 'rgba(255,190,120,0.6)'); r.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = r; ctx.fillRect(-400, hz, W + 800, 800); });
}
// archery target on a tripod; ground at (x,y); face centre at local (0,-300); o.lit, o.arrows [[dx,dy,ang]]
function targetO(x, y, s, t, o = {}) { withT(x, y, s, 0, () => {
  [[-120, 30], [120, 30], [0, 60]].forEach(([dx, dz]) => line(0, -300, dx, 0 + dz * 0.1, '#1A120A', 16));
  if (o.lit) glow(0, -300, 340, '#FFD27A', 0.35 * o.lit);
  P(circ(0, -300, 190), '#C8A060', '#3A2A14', 8); // straw
  alpha(0.35, () => { ctx.strokeStyle = '#7A5A28'; ctx.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 160, -300 + Math.sin(a) * 160); ctx.lineTo(Math.cos(a) * 188, -300 + Math.sin(a) * 188); ctx.stroke(); } });
  [[160, '#F2EEE4'], [128, '#16161C'], [96, '#2A6AC8'], [64, '#C0392B'], [32, '#F6D27A']].forEach(([r, c]) => P(circ(0, -300, r), c, 'rgba(0,0,0,0.25)', 2));
  if (o.lit) alpha(o.lit, () => glow(0, -300, 70, '#FFF0B0', 0.7));
  (o.arrows || []).forEach(([dx, dy, a]) => arrowO(dx, -300 + dy, a, 0.9, 40));
}); }
// Renaissance archer facing right, feet at (0,0), ~500 px tall at s=1. o.aim (radians, negative = up), o.pull 0..1
function archerO(x, y, s, t, o = {}) {
  const aim = o.aim ?? -0.1, pull = o.pull ?? 0.8, rim = o.rim || OC.gold, rimA = o.rimA ?? 0.85, col = o.col || '#050407';
  withT(x, y, s, 0, () => {
    const br = Math.sin(t * 1.5) * 3;
    // quiver
    withT(-48, -400 + br, 1, -0.35, () => { P(rr(-24, -20, 48, 170, 10), '#2A140C', null); [-10, 4, 16].forEach((dx, i) => { line(dx, -20, dx - 4, -70, '#D8C8A0', 4); P(poly([dx - 4, -70, dx - 14, -96, dx - 2, -80, dx + 8, -96]), i % 2 ? '#C0392B' : '#E8E0D0', null); }); });
    // legs
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 36;
    ctx.beginPath(); ctx.moveTo(-14, -230); ctx.lineTo(-62, -110); ctx.lineTo(-84, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, -230); ctx.lineTo(48, -110); ctx.lineTo(62, -8); ctx.stroke(); ctx.restore();
    P(rr(-112, -22, 60, 22, 10), col, null); P(rr(46, -22, 62, 22, 10), col, null);
    // tunic
    const b = new Path2D(); b.moveTo(-46, -410 + br); b.lineTo(42, -410 + br); b.bezierCurveTo(56, -360, 54, -290, 62, -200); b.lineTo(-66, -200); b.bezierCurveTo(-58, -290, -58, -360, -46, -410 + br); b.closePath(); P(b, col, null);
    P(rr(-58, -262, 116, 16, 6), '#3A1A0E', null);
    // head + cap with feather
    P(rr(-14, -440 + br, 28, 40, 6), col, null); P(ell(8, -470 + br, 34, 40), col, null);
    const cap = new Path2D(); cap.moveTo(-34, -478 + br); cap.bezierCurveTo(-30, -530 + br, 40, -536 + br, 52, -484 + br); cap.lineTo(62, -476 + br); cap.lineTo(-38, -472 + br); cap.closePath(); P(cap, '#3A0A0A', null);
    const fe = new Path2D(); fe.moveTo(-20, -512 + br); fe.bezierCurveTo(-70, -560 + br, -120, -560 + br, -150, -530 + br + Math.sin(t * 2) * 6); fe.bezierCurveTo(-110, -540 + br, -70, -530 + br, -20, -500 + br); fe.closePath(); P(fe, OC.gold, null);
    if (rim) alpha(rimA, () => { ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(44, -404 + br); ctx.bezierCurveTo(58, -360, 56, -290, 64, -204); ctx.stroke(); ctx.beginPath(); ctx.ellipse(10, -470 + br, 34, 40, 0, -1.2, 1.2); ctx.stroke(); });
    // bow arm + bow (in the aim frame, origin at the front shoulder)
    const sx = 26, sy = -392 + br, arm = 190; const hx = sx + Math.cos(aim) * arm, hy = sy + Math.sin(aim) * arm;
    const ca = Math.cos(aim), sa = Math.sin(aim); const nockL = -(40 + pull * 150);
    const nx = hx + ca * nockL, ny = hy + sa * nockL;
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, sy - 4); ctx.lineTo(lerp(-18, nx, 0.55), lerp(sy, ny, 0.55) + 18); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
    withT(hx, hy, 1, aim, () => { const R = 220, bend = 70 + pull * 30;
      ctx.save(); ctx.strokeStyle = '#1A0E06'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-24, -R); ctx.quadraticCurveTo(bend, 0, -24, R); ctx.stroke();
      ctx.strokeStyle = rim; ctx.globalAlpha = 0.55; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(235,225,205,0.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-24, -R); ctx.lineTo(nockL, 0); ctx.lineTo(-24, R); ctx.stroke(); ctx.restore();
      if (o.arrow !== false) { line(nockL, 0, 70, 0, '#E8D8B0', 6); P(poly([96, 0, 66, -12, 70, 0, 66, 12]), '#C8CCD4', null); P(poly([nockL + 40, 0, nockL + 6, -18, nockL - 4, -18, nockL + 16, 0, nockL - 4, 18, nockL + 6, 18]), '#C0392B', null); }
      P(circ(0, 0, 16), col, null);
    });
  });
}
// where the arrow leaves the bow (world coords) for an archerO call
function bowTip(x, y, s, aim) { const sx = 26, sy = -392, arm = 190; return [x + (sx + Math.cos(aim) * (arm + 90)) * s, y + (sy + Math.sin(aim) * (arm + 90)) * s]; }
function footprint(x, y, s, r, k, col = '#FFD27A') { if (k <= 0) return; withT(x, y, s, r, () => alpha(k, () => { glow(0, 0, 60, col, 0.35 * k); P(ell(0, -18, 14, 24), col, null); P(ell(0, 22, 11, 14), col, null); })); }
function tower(t, o = {}) { // cut-away office tower: floors y list, lit levels
  const x0 = 120, x1 = 960, fl = o.floors || [1180, 900, 620, 340];
  P(rr(x0 - 30, 180, x1 - x0 + 60, 1080, 6), '#0B0A10', null);
  fl.forEach((fy, i) => { const top = fy - 260; const lit = (o.lit || [])[i] || 0;
    const g = ctx.createLinearGradient(0, top, 0, fy); g.addColorStop(0, lerpC('#14121C', '#4A3020', lit)); g.addColorStop(1, lerpC('#0E0C14', '#2A1A10', lit)); ctx.fillStyle = g; ctx.fillRect(x0, top, x1 - x0, 250);
    if (lit) glow(540, fy - 150, 420, '#FFB45A', 0.25 * lit);
    P(rr(x0 - 30, fy - 10, x1 - x0 + 60, 22, 3), '#1E1A24', null); line(x0, fy - 10, x1, fy - 10, 'rgba(255,200,140,0.25)', 2);
    alpha(0.5, () => { for (let w = 0; w < 6; w++) P(rr(x0 + 30 + w * 140, top + 30, 100, 110, 6), lit ? 'rgba(255,210,140,0.10)' : 'rgba(120,140,190,0.06)', null); });
    txt(String(i + 1), x0 + 26, top + 26, 30, lit ? M.gold2 : '#5A5A6A', 'Oswald', 700, 'left'); });
}
function deskO(x, y, s, lamp = 0, t = 0) { withT(x, y, s, 0, () => { P(rr(-200, -12, 400, 22, 4), '#2A1A10', null); P(rr(-180, 10, 16, 120, 3), '#120A06', null); P(rr(164, 10, 16, 120, 3), '#120A06', null);
  withT(-90, -12, 1, 0, () => { P(rr(-60, -110, 120, 100, 6), '#14161C', null); P(rr(-52, -102, 104, 84, 4), '#2A3A5A', null); P(rr(-10, -12, 20, 12, 2), '#14161C', null); });
  if (lamp > 0) { line(130, -12, 130, -140, '#1A120A', 8); P(poly([100, -140, 170, -140, 150, -175, 120, -175]), '#3A2A14', null); glow(135, -120, 220, '#FFC27A', 0.5 * lamp); } }); }
function notepad(x, y, s, t, o = {}) { withT(x, y, s, -0.04, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-280, -360, 560, 720, 16), grad(-360, 360, '#F2E8D2', '#D8C8A4'), null); ctx.restore();
  P(rr(-280, -360, 560, 70, [16, 16, 0, 0]), '#8E1B1B', null); txt('TODAY', 0, -325, 44, '#FFF2D6', 'Oswald', 700);
  alpha(0.35, () => { for (let i = 0; i < 9; i++) line(-240, -230 + i * 66, 240, -230 + i * 66, '#7A8AA8', 2); });
  txt('ONE TASK', -230, -190, 50, '#24170C', 'Kalam', 700, 'left');
  alpha(o.done ?? 0, () => { txt('☐ just done', -230, -40, 56, '#5A4A3A', 'Kalam', 700, 'left'); });
  if ((o.strike ?? 0) > 0) { ctx.save(); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-240, -36); ctx.lineTo(-240 + 420 * easeOut(o.strike), -46); ctx.stroke(); ctx.restore(); }
  alpha(o.exc ?? 0, () => { txt('EXCELLENT =', -230, 110, 60, '#8E1B1B', 'Kalam', 700, 'left'); txt('what would the best', -230, 190, 40, '#3A2A1A', 'Kalam', 700, 'left'); txt('version look like?', -230, 240, 40, '#3A2A1A', 'Kalam', 700, 'left'); });
  if ((o.circle ?? 0) > 0) { ctx.save(); ctx.strokeStyle = '#C8901A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(-40, 108, 230, 62, -0.04, -1.6, -1.6 + 6.283 * easeOut(o.circle)); ctx.stroke(); ctx.restore(); }
}); }

// ---------- scenes ----------
const ARCH = { x: 230, y: 1500, s: 0.95 };
DRAW.sc1 = (t, d) => { // hook: wide dawn field; a straight shot drops into the grass short of a far target
  const u = lt('h1'), rel = KW('h1', 'straight') + 0.1, land = KW('h1', 'fall') + 0.15, kF = K('h1', 'fall', 0.3);
  const aim = -0.06, p0 = bowTip(ARCH.x, ARCH.y, ARCH.s, aim), p1 = [700, 1330], c = [480, 1180];
  const k = seg(u, rel, land);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1160, sx: 780 }) },
    { z: 0.3, draw: () => { targetO(880, 1290, 0.42, t, { lit: 0.6 }); } },
    { z: 0.5, draw: () => { grassTufts(1250, 1420, 60, t, '#0C0B08', 5, 0.8); if (k > 0 && k < 1) trail(p0, c, p1, Math.max(0, k - 0.35), k, 'rgba(255,240,210,0.5)', 4, [10, 10]);
      if (k >= 1) { arrowO(p1[0], p1[1], 0.7, 0.7, 50); puff(p1[0], p1[1], seg(u, land, land + 0.9), 0.8); } else flyArrowO(p0, c, p1, k, 0.7); } },
    { z: 0.75, draw: () => { archerO(ARCH.x, ARCH.y, ARCH.s, t, { aim, pull: u < rel ? lerp(0.4, 1, seg(u, 0, rel)) : 0.2, arrow: u < rel }); grassTufts(1480, 1700, 40, t, '#040403', 9, 1.6); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 20, ease(t / d)), py: 0, cy: 1250 });
  dust(t, 40, [0, 700, W, 700], '255,210,160', 3);
  bigText('AIM STRAIGHT', W / 2, 330, 104, '#FFFFFF', seg(u, -0.2, 0.0) * (1 - kF));
  bigText('AT THE GOAL?', W / 2, 450, 92, M.gold2, seg(u, 0.4, 0.7) * (1 - kF));
  bigText('YOU FALL', W / 2, 330, 120, '#FFFFFF', kF); bigText('SHORT', W / 2, 470, 150, '#FF6A58', kF);
};
DRAW.sc2 = (t, d) => { // candlelit study at dawn: a longbow and quiver by the window, the thinker writes
  const u = lt('n2'), kR = K('n2', 'realistic', 0.3), kM = K('n2', 'machiavelli', 0.3), kG = K('n2', 'great', 0.3), kA = K('n2', 'aim', 0.3);
  study(t, d, { dawn: 0.75, candleX: 860, cam: { zoom: lerp(1.03, 1.12, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.3, draw: () => { withT(990, 1140, 1, 0.08, () => { ctx.save(); ctx.strokeStyle = '#2A160A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -760); ctx.quadraticCurveTo(-90, -380, 0, 0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,200,140,0.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); line(0, -760, 0, 0, 'rgba(230,220,200,0.5)', 2); });
        withT(560, 1135, 1, -0.12, () => { P(rr(-30, -280, 60, 280, 12), '#3A1A0E', null); [-14, 0, 14].forEach((dx, i) => { line(dx, -280, dx, -340, '#D8C8A0', 4); P(poly([dx, -340, dx - 10, -372, dx, -356, dx + 10, -372]), i === 1 ? '#C0392B' : '#E8E0D0', null); }); }); } },
      { z: 0.42, draw: () => thinker(300, 1150, 1.1, t, M.gold2, 0.4 + 0.6 * kM) }],
    desk: () => { withT(560, 1210, 0.55, -0.04, () => { P(rr(-170, -100, 340, 200, 6), grad(-100, 100, '#EEDDB8', '#CDB282'), null);
      [[52, '#5A3A1A'], [36, '#7A4A2A'], [20, '#8E1B1B']].forEach(([r, c]) => P(circ(60, 0, r), null, c, 4)); line(-120, 40, 60 * 0 + 50, 0, '#3A2A1A', 3);
      alpha(kA, () => { ctx.save(); ctx.strokeStyle = '#8E1B1B'; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(-130, 60); ctx.quadraticCurveTo(-40, -120 * kA, 56, -4); ctx.stroke(); ctx.restore(); }); }); } });
  bigText('BE REALISTIC', W / 2, 330, 100, '#C8C8D2', kR * (1 - kA));
  chipO('Machiavelli · the great realist', kG * (1 - kA), 470, M.gold2);
  bigText('AIM HIGHER', W / 2, 360, 128, M.gold2, kA);
};
DRAW.sc3 = (t, d) => { // ink sketch on a parchment page: the archer, a target almost beyond his bow
  const u = lt('n3'), kP = K('n3', 'prince', 0.4), kA = K('n3', 'archer', 0.5), kT = K('n3', 'target', 0.4), kB = K('n3', 'beyond', 0.4);
  const ink = '#3A2414';
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#140C08', '#050304')); glow(160, 1700, 500, '#FF9A40', 0.2 * flick(t)); } },
    { z: 0.4, draw: () => { withT(540, 960, 1, 0.02, () => { const pw = 960, ph = 1300; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-pw / 2, -ph / 2, pw, ph, 12), grad(-ph / 2, ph / 2, '#EEDFBC', '#CDB282'), null); ctx.restore();
        alpha(0.45, () => { const r = ctx.createRadialGradient(0, 0, 260, 0, 0, 800); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.75)'); ctx.fillStyle = r; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); });
        alpha(0.5, () => { txt('VI', 0, -560, 60, ink, 'CrimsonText', 700); for (let i = 0; i < 5; i++) line(-380, -480 + i * 36, 380 - (i === 4 ? 300 : 0), -480 + i * 36, 'rgba(58,36,20,0.4)', 4); });
        // ground line + ink archer + far target drawn in
        alpha(kA, () => { line(-420, 260, 420, 260, ink, 4); ctx.save(); ctx.translate(-300, 260); ctx.scale(0.55, 0.55); ctx.globalAlpha *= 0.95; archerO(0, 0, 1, t, { aim: -0.05, pull: 0.9, col: ink, rim: null }); ctx.restore(); });
        alpha(kT, () => { ctx.save(); ctx.translate(340, 260); ctx.scale(0.3, 0.3); targetO(0, 0, 1, t, {}); ctx.restore(); });
        if (kB > 0) { ctx.save(); ctx.strokeStyle = M.red; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); const xe = lerp(-90, 340, easeOut(kB)); ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(xe, 40); ctx.stroke(); ctx.restore();
          line(-90, 20, -90, 60, M.red, 5); alpha(kB, () => { line(340, 20, 340, 60, M.red, 5); txt('almost too far', 125, -10, 46, M.red, 'Kalam', 700); }); }
      }); } },
    { z: 0.95, blur: 4, draw: () => { candleM(110, 1960, t, 1.6); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, 30, ease(t / d)), cy: 1000 });
  chipO('The Prince · Ch. 6 (tr. Marriott)', kP, 230, M.gold2);
};
DRAW.sc4 = (t, d) => { // grass-level side shot: aim line straight at the gold, the arrow sinks into the grass
  const u = lt('n4'), rel = KW('n4', 'it') + 0.1, land = KW('n4', 'drop') + 0.25, kD = K('n4', 'drop', 0.3);
  const aim = -0.03, ax = 150, ay = 1520, as = 0.85, p0 = bowTip(ax, ay, as, aim), tgt = [900, 1260], p1 = [640, 1500], c = [420, 1210];
  const k = seg(u, rel, land);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1080, sx: 560 }) },
    { z: 0.4, draw: () => { targetO(900, 1520, 0.88, t, { lit: 0.5 }); } },
    { z: 0.55, draw: () => { alpha(1 - seg(u, land, land + 0.6) * 0.5, () => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 4; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(tgt[0] - 10, tgt[1] - 0); ctx.stroke(); ctx.restore(); });
      if (k > 0 && k < 1) trail(p0, c, p1, Math.max(0, k - 0.4), k, 'rgba(255,120,90,0.7)', 5, [12, 10]);
      if (k >= 1) { trail(p0, c, p1, 0, 1, 'rgba(255,110,80,0.55)', 5, [12, 10]); arrowO(p1[0], p1[1], 0.55, 0.85, 60); puff(p1[0], p1[1], seg(u, land, land + 0.8), 1); } else flyArrowO(p0, c, p1, k, 0.85);
      archerO(ax, ay, as, t, { aim, pull: u < rel ? 1 : 0.2, arrow: u < rel }); } },
    { z: 0.9, draw: () => { grassTufts(1560, 1900, 70, t, '#030302', 11, 2.2); } },
  ], { zoom: lerp(1.04, 1.1, ease(t / d)), px: 0, py: 0, cy: 1350 });
  bigText('AIM RIGHT AT IT', W / 2, 330, 92, '#FFFFFF', seg(u, -0.2, 0) * (1 - clamp(kD * 4)));
  bigText('IT DROPS SHORT', W / 2, 330, 104, '#FF6A58', kD);
};
DRAW.sc5 = (t, d) => { // close on the archer: the bow rises high, gold rim light
  const u = lt('n5'), kC = K('n5', 'clever', 0.3); const aim = lerp(-0.08, -0.62, ease(seg(u, 0.1, d - 0.2)));
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1350, sx: 820 }) },
    { z: 0.6, draw: () => { glow(520, 900, 520, '#FFD27A', 0.25 + 0.2 * kC); archerO(330, 1780, 1.7, t, { aim, pull: 1, rimA: 1 }); } },
    { z: 0.95, draw: () => { grassTufts(1700, 1950, 40, t, '#030302', 13, 2.6); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: lerp(0, -20, ease(t / d)), cy: 1300 });
  dust(t, 50, [0, 300, W, 1000], '255,220,170', 6);
  bigText('THE CLEVER', W / 2, 300, 100, '#FFFFFF', kC); bigText('ARCHERS…', W / 2, 420, 100, M.gold2, kC);
};
DRAW.sc6 = (t, d) => { // quote card over the field: the high golden arc lands in the gold
  const u = lt('q1'); const aim = -0.62, ax = 150, ay = 1680, as = 0.7, p0 = bowTip(ax, ay, as, aim), p1 = [840, 1450], c = [430, 380];
  const k = seg(u, 0.2, KW('q1', 'reach') + 0.2);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1420, sx: 700 }) },
    { z: 0.45, draw: () => { targetO(860, 1680, 0.75, t, { lit: 0.3 + 0.7 * seg(u, KW('q1', 'reach'), KW('q1', 'reach') + 0.4) }); trail(p0, c, p1, 0, Math.min(1, k), 'rgba(246,210,122,0.85)', 6, [16, 12], 1);
      if (k < 1) flyArrowO(p0, c, p1, k, 0.7); else arrowO(p1[0] + 18, p1[1] + 4, qbAng(p0, c, p1, 1), 0.7, 40);
      archerO(ax, ay, as, t, { aim, pull: k > 0 ? 0.2 : 1, arrow: k <= 0 }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1300 });
  ctx.fillStyle = 'rgba(4,2,6,0.25)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q1', 0, '…take aim much higher than the mark… to be able with the aid of so high an aim to hit the mark they wish to reach.', ['— The Prince, Ch. 6 (tr. Marriott)'], ['higher', 'mark…', 'mark', 'high', 'aim', 'reach.'].map(s => s.replace(/[^a-z]/g, '')), { cy: 760, size: 62, in: -0.3 });
};
DRAW.sc7 = (t, d) => { // bullseye close-up: the arrow thunks into the gold
  const u = lt('n6'), kF = K('n6', 'fantasy', 0.3), hitT = KW('n6', 'hit') + 0.05, kR = K('n6', 'real', 0.3); const k = seg(u, hitT - 0.45, hitT);
  const p0 = [-200, 300], c = [300, 200], p1 = [540, 900];
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1A22', '#0A0608')); glow(540, 900, 900, '#FFB070', 0.25); } },
    { z: 0.5, draw: () => { withT(0, 0, 1, 0, () => { ctx.save(); ctx.translate(540, 900); ctx.scale(2.6, 2.6); ctx.translate(0, 300); targetO(0, 0, 1, t, { lit: seg(u, hitT, hitT + 0.3) }); ctx.restore(); });
      if (k < 1) flyArrowO(p0, c, p1, k, 1.4); else { withT(540, 900, 1, 0, () => { const sh = Math.sin(seg(u, hitT, hitT + 0.5) * 30) * 6 * (1 - seg(u, hitT, hitT + 0.5)); arrowO(sh * 0.3, 0, qbAng(p0, c, p1, 1) + sh * 0.004, 1.4, 50); }); } } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)) + 0.03 * seg(u, hitT, hitT + 0.1) * (1 - seg(u, hitT + 0.1, hitT + 0.4)), px: 0, py: 0, cy: 900 });
  flash(u - hitT, '255,230,160', 0.3, 0.45);
  bigText('NOT FANTASY', W / 2, 300, 104, '#FFFFFF', kF * (1 - kR)); bigText('A TOOL', W / 2, 420, 110, M.gold2, kF * (1 - kR));
  bigText('THE REAL TARGET', W / 2, 320, 92, M.gold2, kR);
};
DRAW.sc8 = (t, d) => { // a dawn hillside path: a great figure far ahead, a small figure stepping into glowing footprints
  const u = lt('n7'), kE = K('n7', 'essence', 0.3), kF = K('n7', 'follow', 0.3), kN = K('n7', 'never', 0.3), kT = K('n7', 'trace', 0.4);
  const walk = seg(u, 0.4, d);
  layers([
    { z: 0.03, draw: () => { dawnSkyM(t, { sx: 640, sy: 760, sun: 1 }); } },
    { z: 0.15, draw: () => { alpha(0.9, () => hillsO(860, 160, OC.hill1, 2.2, 0.004)); mist(860, t, 0.3, '255,190,160'); } },
    { z: 0.35, draw: () => { // path rising to the sun
      const pth = new Path2D(); pth.moveTo(160, 1960); pth.bezierCurveTo(300, 1500, 720, 1250, 620, 900); pth.lineTo(660, 900); pth.bezierCurveTo(800, 1250, 600, 1500, 900, 1960); pth.closePath();
      ctx.fillStyle = OC.hill2; ctx.fillRect(-400, 880, W + 800, 1400); P(pth, '#3A2C22', null); alpha(0.4, () => P(pth, null, 'rgba(255,200,140,0.5)', 3));
      // great figure far up the path
      person(640, 960, 0.38, { col: '#050407', rim: M.gold2, rimA: 0.95 }); glow(640, 860, 160, '#FFD27A', 0.35);
      // footprints from the figure down to the viewer
      for (let i = 0; i < 9; i++) { const kk = i / 8; const px = lerp(640, 470, kk) + (i % 2 ? 22 : -22) * (0.4 + kk), py = lerp(1000, 1700, kk * kk); footprint(px, py, 0.4 + kk * 1.1, -0.2, 0.35 + 0.65 * kT); }
    } },
    { z: 0.7, draw: () => { const kk = lerp(0.95, 0.72, walk); const px = lerp(640, 470, kk) - 10, py = lerp(1000, 1700, kk * kk) + 40; person(px, py, 0.8 + 0.2 * (1 - walk), { col: '#040305', rim: '#FFB070', rimA: 0.7, f: 1 }); } },
    { z: 0.95, draw: () => { grassTufts(1650, 1950, 50, t, '#030302', 17, 2.2); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, -40, ease(t / d)), cy: 1200 });
  chipO('in essence · The Prince, Ch. 6', kE, 230, M.gold2);
  bigText('FOLLOW', W / 2, 370, 110, '#FFFFFF', kF * (1 - kN)); bigText('THE GREATS', W / 2, 490, 104, M.gold2, kF * (1 - kN));
  bigText('YOUR WORK CARRIES', W / 2, 370, 76, '#FFFFFF', kN); bigText('THEIR TRACE', W / 2, 480, 96, M.gold2, kT);
};
DRAW.sc9 = (t, d) => { // cut-away office tower at dawn: junior on floor 1, the senior two floors up
  const u = lt('n8'), kN = K('n8', 'new', 0.3), kS = K('n8', 'study', 0.3), kTw = K('n8', 'two', 0.35), kP = K('n8', 'prepare', 0.3), kD = K('n8', 'decide', 0.3);
  layers([
    { z: 0.03, draw: () => { dawnSkyM(t, { sx: 900, sy: 1250, sun: 0.8 }); hillsO(1300, 60, OC.hill3, 1, 0.006); ctx.fillStyle = '#08070C'; ctx.fillRect(-400, 1280, W + 800, 1200); } },
    { z: 0.4, draw: () => { tower(t, { lit: [0.35, 0, 0.3 + 0.7 * kTw, 0] });
      person(360, 1170, 0.5, { sit: true, col: '#050407', rim: '#9AB4FF', rimA: 0.8 }); deskO(470, 1100, 0.7, 0.6, t);
      person(600, 610, 0.52, { col: '#050407', rim: M.gold2, rimA: 0.4 + 0.6 * kTw, f: -1 });
      withT(780, 470, 1, 0, () => { P(rr(-90, -60, 180, 120, 6), '#E8E4DC', '#2A2A30', 4); alpha(kP, () => { for (let i = 0; i < 4; i++) line(-70, -36 + i * 24, -70 + 140 * clamp(kP * 4 - i), -36 + i * 24, '#2A3A6A', 4); }); });
      if (kD > 0) withT(470, 470, back(kD) * 0.9, 0, () => { P(circ(0, 0, 34), M.gold2, '#3A2A0A', 4); P(poly([-14, 2, -4, 14, 16, -12]), null, '#3A2A0A', 6); });
      if (kS > 0) { ctx.save(); ctx.strokeStyle = `rgba(246,210,122,${0.8 * kS})`; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(390, 960); ctx.quadraticCurveTo(300, 760, 560, 560); ctx.stroke(); ctx.restore(); }
      if (kTw > 0) withT(250, 760, back(kTw), 0, () => { P(rr(-70, -40, 140, 80, 40), 'rgba(12,8,6,0.85)', M.gold2, 3); txt('+2', 0, 2, 50, M.gold2, 'Oswald', 700); }); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: lerp(10, -20, ease(t / d)), cy: 800 });
  bigText('NEW AT WORK?', W / 2, 1560, 84, '#FFFFFF', kN * (1 - kTw) * 0);
  chipO('how they prepare', kP * (1 - kD), 1540, M.gold2); chipO('how they decide', kD, 1540, M.gold2);
};
DRAW.sc10 = (t, d) => { // the junior's desk lamp throws a taller shadow on the wall: the senior's outline
  const u = lt('n9'), kTi = K('n9', 'title', 0.3), kW = K('n9', 'work', 0.4), kL = K('n9', 'theirs', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1420', '#08060A')); glow(780, 1100, 600, '#FFB45A', 0.22); } },
    { z: 0.2, draw: () => { // wall shadow grows into the senior silhouette
      alpha(0.55 + 0.25 * kW, () => person(420, 1300, lerp(1.3, 1.9, easeOut(kW)), { col: 'rgba(0,0,0,0.85)' }));
      if (kL > 0) alpha(kL, () => person(420, 1300, 1.9, { col: 'rgba(0,0,0,0)', rim: M.gold2, rimA: 0.9 })); } },
    { z: 0.55, draw: () => { P(rr(-200, 1300, W + 400, 700, 0), grad(1300, 1700, '#2A1A10', '#0C0806'), null); line(-200, 1302, W + 200, 1302, 'rgba(255,200,140,0.4)', 3);
      person(380, 1420, 0.85, { sit: true, col: '#040305', rim: '#FFB070', rimA: 0.8 });
      withT(700, 1300, 1, 0, () => { line(0, 0, 0, -230, '#1A120A', 10); P(poly([-50, -230, 60, -230, 34, -290, -24, -290]), '#3A2A14', null); glow(10, -200, 300, '#FFC27A', 0.55); });
      withT(560, 1290, 1, -0.05, () => { for (let i = 0; i < 4; i++) P(rr(-110, -i * 14, 220, 12, 3), lerpC('#E8E0CC', '#FFE39A', kW), 'rgba(0,0,0,0.3)', 2); if (kW > 0) glow(0, -30, 160, '#FFD27A', 0.45 * kW); });
      alpha(kTi, () => withT(880, 1290, 1, 0, () => { P(poly([-90, 0, 90, 0, 70, -60, -70, -60]), '#2A1A10', '#5A3A1A', 3); txt('JUNIOR', 0, -30, 30, '#C8B48A', 'Oswald', 700); })); } },
  ], { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1100 });
  bigText('THE TITLE', W / 2, 330, 104, '#FFFFFF', kTi * (1 - kW)); bigText('CAN WAIT', W / 2, 450, 104, M.gold2, kTi * (1 - kW));
  bigText('YOUR WORK', W / 2, 330, 104, '#FFFFFF', kW); bigText('LOOKS LIKE THEIRS', W / 2, 450, 84, M.gold2, kL);
};
DRAW.sc11 = (t, d) => { // the bow's limits: max-range marker, the right arc hits, the steep "clouds" arc falls short
  const u = lt('n10'), kSk = K('n10', 'skip', 0.3), kL = K('n10', 'limits', 0.4), kH = K('n10', 'high', 0.3), kC = K('n10', 'clouds', 0.3);
  const ax = 170, ay = 1560, as = 0.75; const aimG = -0.5, aimC = -1.15;
  const aim = kC > 0 ? lerp(aimG, aimC, kC) : aimG;
  const pG0 = bowTip(ax, ay, as, aimG), tg = [860, 1310], cG = [480, 520];
  const pC0 = bowTip(ax, ay, as, aimC), pC1 = [420, 1540], cC = [330, -500];
  const kG = seg(u, KW('n10', 'high') - 0.2, KW('n10', 'aim') + 0.1), kCl = seg(u, KW('n10', 'not') - 0.1, d - 0.05);
  layers([
    { z: 0.03, draw: () => { dawnField(t, { hz: 1300, sx: 700 }); cloudBank(160, 'rgba(60,40,70,0.75)', 1, t, 5); cloudBank(300, 'rgba(90,60,90,0.5)', 1, t * 1.2, 9); } },
    { z: 0.45, draw: () => { targetO(tg[0], 1560, 0.68, t, { lit: kG >= 1 ? 1 : 0.3 });
      if (kL > 0) alpha(kL, () => { ctx.save(); ctx.strokeStyle = 'rgba(160,220,255,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(ax + 60, 1580); ctx.lineTo(lerp(ax + 60, 930, easeOut(kL)), 1580); ctx.stroke(); ctx.restore();
        line(930, 1555, 930, 1605, 'rgba(160,220,255,0.9)', 5); });
      trail(pG0, cG, tg, 0, Math.min(1, kG), 'rgba(246,210,122,0.9)', 6, [16, 12], 1); if (kG > 0 && kG < 1) flyArrowO(pG0, cG, tg, kG, 0.65); if (kG >= 1) arrowO(tg[0] + 14, tg[1] + 4, qbAng(pG0, cG, tg, 1), 0.65, 40);
      if (kCl > 0) { trail(pC0, cC, pC1, 0, Math.min(1, kCl), 'rgba(255,100,80,0.85)', 6, [12, 10]); if (kCl < 1) flyArrowO(pC0, cC, pC1, kCl, 0.65); else { arrowO(pC1[0], pC1[1], qbAng(pC0, cC, pC1, 1), 0.65, 60); withT(pC1[0], pC1[1] - 60, back(seg(u, d - 0.6, d - 0.3)), 0, () => { line(-34, -34, 34, 34, '#FF5A4A', 12); line(34, -34, -34, 34, '#FF5A4A', 12); }); } }
      archerO(ax, ay, as, t, { aim, pull: 0.9, arrow: kG <= 0 || (kC > 0 && kCl <= 0) }); } },
    { z: 0.9, draw: () => { grassTufts(1620, 1950, 50, t, '#030302', 21, 2.2); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('THE DETAIL', W / 2, 330, 96, '#FFFFFF', seg(u, -0.1, 0.2) * (1 - kL)); bigText('PEOPLE SKIP', W / 2, 450, 96, M.gold2, kSk * (1 - kL));
  bigText("KNOW YOUR BOW'S", W / 2, 330, 84, '#FFFFFF', kL * (1 - kC)); bigText('LIMITS', W / 2, 450, 120, '#BFE4FF', kL * (1 - kC));
  bigText('NOT THE CLOUDS', W / 2, 360, 100, '#FF7A68', kC);
  chipAt2('MAX RANGE', 560, 1520, kL * (1 - kC), '#BFE4FF');
};
DRAW.sc12 = (t, d) => { // morning notepad: "just done" struck out, "excellent" circled; a gold arrow into a target sticker
  const u = lt('n11'), kM = K('n11', 'morning', 0.3), kO = K('n11', 'pick', 0.3), kD = K('n11', 'decide', 0.3), kE = K('n11', 'excellent', 0.4), kN = K('n11', 'not', 0.3), kDn = K('n11', 'done', 0.4), kA = K('n11', 'aim', 0.3);
  const hit = KW('n11', 'there');
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1C2A', '#0A0608'));
      const wx = 120, wy = 160, ww = 840, wh = 560; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); dawnSkyM(t, { sx: 760, sy: wy + wh - 60, sun: 1 }); hillsO(wy + wh, 60, OC.hill3, 3, 0.008); ctx.restore();
      P(rr(wx - 16, wy - 16, ww + 32, wh + 32, 6), null, '#120A10', 30); line(540, wy, 540, wy + wh, '#120A10', 16); } },
    { z: 0.25, draw: () => { beam(760, 720, 300, 560, 1900, 1000, '255,200,140', 0.13); P(rr(-200, 780, W + 400, 1300, 0), grad(780, 1900, '#3A2616', '#0E0806'), null); line(-200, 782, W + 200, 782, 'rgba(255,200,140,0.4)', 3); } },
    { z: 0.55, draw: () => { notepad(470, 1000, 0.95, t, { done: kN, strike: kDn, exc: kE, circle: seg(u, KW('n11', 'excellent'), KW('n11', 'looks') + 0.6) });
      withT(890, 760, 0.42, 0, () => { targetO(0, 300, 1, t, { lit: seg(u, hit, hit + 0.3) }); });
      const p0 = [1200, 460], c = [1000, 580], p1 = [890, 760]; const k = seg(u, hit - 0.45, hit); if (k > 0 && k < 1) flyArrowO(p0, c, p1, k, 0.55); else if (k >= 1) arrowO(p1[0] + 4, p1[1], qbAng(p0, c, p1, 1), 0.55, 40);
      withT(900, 1600, 1.2, 0, () => { P(rr(-50, -100, 100, 100, 14), '#E8E2D6', null); P(new Path2D('M50 -80 Q86 -74 80 -46 Q76 -24 50 -28'), null, '#E8E2D6', 10); alpha(0.5, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-14 + i * 14 + Math.sin(t + i) * 6, -110 - f * 120, 10 + f * 14), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('THIS MORNING', W / 2, 300, 100, M.gold2, kM * (1 - kD));
  bigText('ONE TASK', W / 2, 420, 92, '#FFFFFF', kO * (1 - kD));
  bigText('AIM THERE', W / 2, 330, 110, M.gold2, kA);
};
DRAW.sc13 = (t, d) => { // comment question: a target full of arrows, comment bubbles rising
  const u = lt('n12'), kW = K('n12', 'whose', 0.3), kC = K('n12', 'comment', 0.3);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1200, sx: 540, sun: 0.7 }) },
    { z: 0.45, draw: () => { targetO(540, 1600, 1.5, t, { lit: 0.6, arrows: [[10, -6, 2.6], [-60, 40, 2.4], [50, 70, 2.9], [-30, -90, 2.2], [90, -30, 2.7]] }); } },
    { z: 0.7, draw: () => { for (let i = 0; i < 6; i++) { const f = seg(u, 0.1 + i * 0.25, 0.5 + i * 0.25); if (f <= 0) continue; const x = 170 + (i * 151) % 740, y = 1000 - i * 50 - easeOut(f) * 180;
        withT(x, y, back(f) * 0.75, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, i % 3 ? '#F6F2E8' : M.gold2, '#111', 4); for (let j = -1; j <= 1; j++) P(circ(j * 48, -5, 13), '#222', null); }); } } },
  ], camAt(t, d, 1.0, 1.05, 10));
  bigText('WHOSE WORK', W / 2, 330, 104, '#FFFFFF', kW); bigText('DO YOU AIM AT?', W / 2, 450, 92, M.gold2, kW);
  chipO('comment below', kC, 590, M.gold2);
};
DRAW.sc14 = (t, d) => { // end card on the target with an arrow in the gold
  layers([{ z: 0.03, draw: () => dawnField(t, { hz: 1250, sx: 540 }) }, { z: 0.5, draw: () => targetO(540, 1880, 1.2, t, { lit: 1, arrows: [[0, 0, 2.5]] }) }], { zoom: 1.04, px: 0, py: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(3,3,8,0.4)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 560, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 800, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 930, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('aim higher', W / 2, 1020, 54, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1180, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  const endCard = s.id === 'sc14' && u > 1.6;
  if (!endCard) { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 1.2, aim = -0.6, ax = 230, ay = 1700, as = 1.1, p0 = bowTip(ax, ay, as, aim), p1 = [860, 1330], c = [560, 260];
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1320, sx: 760 }) },
    { z: 0.45, draw: () => { targetO(880, 1560, 0.75, t, { lit: 1 }); trail(p0, c, p1, 0, 1, 'rgba(246,210,122,0.95)', 8, [18, 12], 1); arrowO(p1[0] + 14, p1[1] + 4, qbAng(p0, c, p1, 1), 0.75, 40);
      archerO(ax, ay, as, t, { aim, pull: 0.3, arrow: false, rimA: 1 }); } },
    { z: 0.9, draw: () => grassTufts(1700, 1950, 40, t, '#030302', 13, 2.4) },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1300 });
  { const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760); }
  vign(0.5);
  bigText('AIM', W / 2, 260, 170, '#FFFFFF', 1);
  bigText('HIGHER', W / 2, 440, 190, M.gold2, 1);
  withT(W / 2, 1810, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
