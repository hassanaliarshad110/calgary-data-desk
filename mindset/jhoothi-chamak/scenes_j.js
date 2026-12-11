// ===== "Bold Promise or Patient Plan?" — scene set for Discourses I.53 (tr. Thomson)
// New for this episode: twin rostra in a dusk forum (hook: the boaster lit gold and cheered, the quiet man with an
// hourglass), a parchment map of Italy where Hannibal's red route crawls south, Fabius on a dawn ridge above enemy
// campfires with an hourglass in the foreground, a torch-lit marketplace with Varro on a crate over a cheering crowd,
// a consul's fasces then the smoking field of Cannae, the study with the thinker under a Discourses chip, a gilded
// facade with ruin behind it (quote card), a balance of torch vs hourglass, a phone of loud ads whose small print a lens
// reveals, the crowd's cheers turning into pointing hands at a lone general (twist + second quote), a dawn window with a
// gold price tag that flips to "THE COST?", a field of comment bubbles, end card on the hourglass.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipJ(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const JC = { dusk0: '#120A1C', dusk1: '#3A1A2A', dusk2: '#A0442E', dusk3: '#E88A4A', stone: '#1A1216', stone2: '#2A1E22' };

// ---------- props ----------
function leafJ(x, y, s, r, col) { withT(x, y, s, r, () => { const p = new Path2D(); p.moveTo(0, 0); p.quadraticCurveTo(14, -22, 0, -46); p.quadraticCurveTo(-14, -22, 0, 0); P(p, col, null); }); }
function laurelJ(x, y, s, k = 1, t = 0) {
  if (k <= 0) return;
  withT(x, y, s, 0, () => alpha(clamp(k), () => {
    glow(0, 0, 230, M.gold2, 0.3 + 0.08 * Math.sin(t * 3));
    [-1, 1].forEach(f => { ctx.save(); ctx.scale(f, 1);
      ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -10, 120, Math.PI * 0.55, Math.PI * 1.32); ctx.stroke();
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.6 + i * 0.085); const px = Math.cos(a) * 120, py = -10 + Math.sin(a) * 120;
        const g = grad(-40, 0, '#FFE39A', '#C08A26'); leafJ(px, py, 1, a + Math.PI * 0.15, g); leafJ(px, py, 0.8, a - Math.PI * 0.95, g); }
      ctx.restore(); });
  }));
}
// hourglass: k = share of sand already fallen (0..1)
function hourglass(x, y, s, t, k = 0.4, g = 0.5) {
  withT(x, y, s, 0, () => {
    if (g > 0) glow(0, -150, 260, M.gold2, 0.35 * g);
    const wood = grad(-20, 20, '#5A3A1E', '#2A1A0E');
    P(rr(-110, -320, 220, 30, 8), wood, null); P(rr(-110, -10, 220, 30, 8), wood, null);
    [-95, 95].forEach(px => P(rr(px - 8, -300, 16, 300, 6), '#3A2412', null));
    const top = new Path2D(); top.moveTo(-72, -290); top.lineTo(72, -290); top.bezierCurveTo(72, -200, 10, -175, 8, -155); top.lineTo(-8, -155); top.bezierCurveTo(-10, -175, -72, -200, -72, -290); top.closePath();
    const bot = new Path2D(); bot.moveTo(-72, -10); bot.lineTo(72, -10); bot.bezierCurveTo(72, -100, 10, -125, 8, -145); bot.lineTo(-8, -145); bot.bezierCurveTo(-10, -125, -72, -100, -72, -10); bot.closePath();
    P(top, 'rgba(200,220,255,0.10)', 'rgba(230,240,255,0.55)', 3); P(bot, 'rgba(200,220,255,0.10)', 'rgba(230,240,255,0.55)', 3);
    const sand = '#E6B860';
    ctx.save(); ctx.clip(top); const ty = lerp(-250, -160, k); P(rr(-80, ty, 160, 200, 0), sand, null); ctx.restore();
    ctx.save(); ctx.clip(bot); const hgt = lerp(8, 110, k); P(new Path2D(`M-80 -10 L-80 ${-10 - hgt * 0.45} Q0 ${-10 - hgt * 1.25} 80 ${-10 - hgt * 0.45} L80 -10 Z`), sand, null); ctx.restore();
    if (k < 0.98) { ctx.strokeStyle = sand; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -155); ctx.lineTo(0, -12 - hgt * 1.1); ctx.stroke();
      for (let i = 0; i < 4; i++) { const f = (t * 2 + i / 4) % 1; P(circ(Math.sin(i * 3 + t) * 1.5, lerp(-152, -14 - hgt, f), 2.2), '#FFE2A0', null); } }
    line(-60, -280, -40, -210, 'rgba(255,255,255,0.35)', 4);
  });
}
// standing Roman figure: feet at (0,0), ~470 px tall at s=1; o.arm 0 (down) .. 1 (raised forward), o.helm, o.f, o.rim
function roman(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#06050A', rim = o.rim, rimA = o.rimA ?? 0.85, arm = o.arm ?? 0;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const wv = Math.sin(t * 1.6) * 8;
    const cloak = new Path2D(); cloak.moveTo(-50, -370); cloak.bezierCurveTo(-100, -300, -120 - wv, -160, -128 - wv, -40); cloak.lineTo(-40, -60); cloak.lineTo(-30, -360); cloak.closePath(); P(cloak, o.cloak || '#3A0A0C', null);
    P(rr(-34, -170, 26, 170, 8), col, null); P(rr(8, -170, 26, 170, 8), col, null);
    const body = new Path2D(); body.moveTo(-52, -372); body.lineTo(52, -372); body.bezierCurveTo(66, -330, 64, -260, 58, -220); body.lineTo(74, -150); body.lineTo(-74, -150); body.lineTo(-58, -220); body.bezierCurveTo(-64, -260, -66, -330, -52, -372); body.closePath(); P(body, col, null);
    P(rr(-15, -402, 30, 36, 6), col, null); P(ell(2, -440, 38, 46), col, null);
    if (o.helm !== false) { P(new Path2D('M-42 -446 Q-44 -500 4 -504 Q48 -500 46 -446 Z'), col, null); // helmet + crest
      const cr = new Path2D(); cr.moveTo(-40, -500); cr.bezierCurveTo(-30, -560, 40, -566, 56, -508); cr.bezierCurveTo(30, -530, -10, -530, -40, -500); cr.closePath(); P(cr, o.crest || '#8E1B1B', null); }
    // arm (thick stroke) from shoulder
    const a = lerp(0.18, -2.3, arm) + Math.sin(t * 3) * 0.04 * arm; const sx = 40, sy = -350; const ex = sx + Math.sin(a + Math.PI) * -1 * 0 + Math.cos(a - Math.PI / 2) * 0;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 150); ctx.lineTo(arm > 0.5 ? 6 : 12, 190); ctx.stroke(); P(circ(arm > 0.5 ? 6 : 12, 196, 18), col, null); ctx.restore();
    if (o.staff) { line(-58, -330, -58, 0, '#1A120C', 10); }
    if (rim) { ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0); ctx.beginPath(); ctx.moveTo(52, -372); ctx.bezierCurveTo(66, -330, 64, -260, 58, -220); ctx.lineTo(74, -150); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(2, -440, 38, 46, 0, -1.2, 1.3); ctx.stroke(); ctx.restore(); }
  });
}
// crowd of head-and-shoulder silhouettes; mode: 0 still, 'cheer' raised fists, 'point' arms toward (tx,ty)
function crowd(y, n, t, o = {}) {
  const k = o.k ?? 1, col = o.col || '#050307', s = o.s || 1, x0 = o.x0 ?? -40, x1 = o.x1 ?? W + 40, rim = o.rim;
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + rnd(i * 5 + (o.seed || 0)) * 0.6) / n), yy = y + rnd(i * 3 + (o.seed || 0)) * 40 * s, sc = s * (0.85 + rnd(i * 7) * 0.3);
    withT(x, yy, sc, 0, () => {
      const bob = Math.abs(Math.sin(t * 6 + i * 1.3)) * 14 * (o.cheer || 0);
      const armUp = (o.cheer || 0) > 0 && i % 2 === 0; const pt = (o.point || 0) > 0 && i % 2 === 1;
      if (armUp) { const ang = -0.25 + Math.sin(t * 5 + i) * 0.2; ctx.save(); ctx.translate(i % 4 ? 46 : -46, -130 - bob); ctx.rotate(ang * (i % 4 ? 1 : -1)); alpha(o.cheer, () => { ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke(); P(circ(0, -160, 18), col, null); }); ctx.restore(); }
      if (pt) { const dx = (o.tx ?? W / 2) - x, dy = (o.ty ?? 600) - yy; const ang = Math.atan2(dy, dx); ctx.save(); ctx.translate(30, -150); ctx.rotate(ang); alpha(o.point, () => { ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(160, 0); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(160, 0); ctx.lineTo(205, 0); ctx.stroke(); }); ctx.restore(); }
      P(new Path2D(`M-80 40 L-80 ${-90 - bob} Q-70 ${-150 - bob} 0 ${-155 - bob} Q70 ${-150 - bob} 80 ${-90 - bob} L80 40 Z`), col, null);
      P(ell(0, -205 - bob, 40, 48), col, null);
      if (rim) alpha(0.55, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -205 - bob, 40, 48, 0, -2.2, -0.6); ctx.stroke(); });
    });
  }
}
function columns(x0, n, gap, y, h, col = JC.stone) { for (let i = 0; i < n; i++) { const x = x0 + i * gap; P(rr(x - 28, y - h, 56, h, 4), col, null); P(rr(x - 44, y - h - 26, 88, 30, 4), col, null); P(rr(x - 44, y - 12, 88, 18, 3), col, null);
  alpha(0.25, () => { for (let f = -2; f <= 2; f++) line(x + f * 10, y - h + 10, x + f * 10, y - 16, '#000', 3); }); } }
function temple(cx, y, w, h, col = JC.stone) { // pediment + columns facade silhouette
  P(poly([cx - w / 2 - 30, y - h - 40, cx + w / 2 + 30, y - h - 40, cx, y - h - 40 - w * 0.22]), col, null);
  P(rr(cx - w / 2 - 30, y - h - 44, w + 60, 50, 3), col, null);
  columns(cx - w / 2 + 40, 6, (w - 80) / 5, y, h - 20, col); P(rr(cx - w / 2 - 50, y, w + 100, 40, 3), col, null); }
function duskSky(t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, o.hz || 1200); g.addColorStop(0, o.c0 || JC.dusk0); g.addColorStop(0.5, o.c1 || JC.dusk1); g.addColorStop(0.85, o.c2 || JC.dusk2); g.addColorStop(1, o.c3 || JC.dusk3);
  fullFill('#06040A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, (o.hz || 1200) + 400);
  glow(o.sunX ?? 540, (o.hz || 1200) - 40, 520, o.sun || '#FFB070', o.sunA ?? 0.5);
  for (let i = 0; i < 40; i++) { const a = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.5 + i)); P(circ(rnd(i * 2) * W, rnd(i * 5) * (o.hz || 1200) * 0.45, 1.6 + rnd(i) * 1.4), `rgba(255,240,220,${a * (o.stars ?? 0.6)})`, null); }
}
function rostrum(x, y, w, h, col = '#100A0C', lit = 0) { P(rr(x - w / 2, y - h, w, h, 6), col, null); P(rr(x - w / 2 - 20, y - h - 18, w + 40, 24, 5), col, null);
  if (lit > 0) alpha(lit, () => line(x - w / 2 - 20, y - h - 17, x + w / 2 + 20, y - h - 17, 'rgba(255,200,130,0.7)', 3)); }
function torch(x, y, t, s = 1) { withT(x, y, s, 0, () => { line(0, 0, 0, -200, '#1A0E08', 14); P(rr(-20, -230, 40, 36, 6), '#2A1A10', null);
  glow(0, -260, 220 * flick(t), '#FF9A40', 0.55); const fl = Math.sin(t * 9) * 5; const f = new Path2D(); f.moveTo(0 + fl, -330); f.bezierCurveTo(28, -290, 26, -240, 0, -228); f.bezierCurveTo(-26, -240, -28, -290, 0 + fl, -330); P(f, '#FFB040', null); P(ell(0, -255, 9, 18), '#FFF2C0', null); }); }
function smoke(x, y, t, a = 0.4, n = 6, col = '60,40,40') { for (let i = 0; i < n; i++) { const f = (t * 0.12 + i / n) % 1; const r = 80 + f * 260; ctx.fillStyle = `rgba(${col},${a * (1 - f) * Math.min(1, f * 5)})`; ctx.beginPath(); ctx.arc(x + Math.sin(i * 2 + t * 0.3) * 60 + f * 120, y - f * 900, r, 0, 6.283); ctx.fill(); } }
const ITALY = [0, 120, 60, 70, 150, 40, 250, 50, 360, 40, 420, 110, 400, 170, 440, 250, 500, 330, 560, 420, 620, 500, 660, 560, 650, 600, 610, 590, 560, 560, 530, 590, 520, 650, 500, 720, 455, 800, 420, 790, 430, 720, 400, 640, 340, 570, 280, 500, 220, 430, 170, 360, 120, 300, 70, 250, 20, 210];
const SICILY = [360, 830, 470, 810, 520, 840, 490, 900, 400, 905, 340, 870];
const SARD = [110, 470, 170, 460, 180, 560, 160, 640, 110, 630, 100, 540];
function italyMap(cx, cy, s, t, k, o = {}) { // parchment-ink map; k = Hannibal's route progress
  withT(cx, cy, s, 0, () => { ctx.translate(-330, -470);
    const ink = '#3A2414';
    [ITALY, SICILY, SARD].forEach(pp => { P(poly(pp), 'rgba(120,80,40,0.18)', ink, 5); });
    alpha(0.5, () => { for (let i = 0; i < 9; i++) { const x = 30 + i * 42; P(poly([x, 120 - (i % 2) * 20, x + 22, 70 - (i % 3) * 10, x + 44, 120 - (i % 2) * 20]), null, ink, 3); } }); // Alps
    alpha(0.45, () => { ctx.strokeStyle = ink; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(470 + i * 30, 200 + i * 10); ctx.quadraticCurveTo(500 + i * 30, 215 + i * 10, 530 + i * 30, 200 + i * 10); ctx.stroke(); } });
    // Rome
    P(circ(255, 440, 13), M.red, '#2A0A06', 3); alpha(o.romeK ?? 1, () => txt('ROMA', 255, 400, 34, ink, 'CrimsonText', 700));
    // Hannibal's route (red ink, drawn by k), arrow head at the tip
    const R = [[60, 100], [120, 180], [170, 260], [230, 330], [300, 380], [380, 410], [450, 450], [520, 480]];
    const n = (R.length - 1) * k; if (k > 0) { ctx.save(); ctx.strokeStyle = M.red2; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([26, 16]); ctx.beginPath(); ctx.moveTo(...R[0]);
      for (let i = 1; i <= Math.floor(n); i++) ctx.lineTo(...R[i]); const fr = n - Math.floor(n); let tip = R[Math.floor(n)];
      if (Math.floor(n) < R.length - 1) { const a = R[Math.floor(n)], b = R[Math.floor(n) + 1]; tip = [lerp(a[0], b[0], fr), lerp(a[1], b[1], fr)]; ctx.lineTo(...tip); } ctx.stroke(); ctx.restore();
      glow(tip[0], tip[1], 90, '#FF5A3A', 0.6); P(circ(tip[0], tip[1], 18), M.red2, '#2A0606', 4); }
    if (o.cannae > 0) alpha(o.cannae, () => { P(circ(520, 480, 16), '#1A0606', M.red2, 4); txt('CANNAE', 560, 525, 34, M.red, 'CrimsonText', 700, 'left'); });
  });
}
function fasces(x, y, s, k = 1) { withT(x, y, s, 0, () => alpha(k, () => { glow(0, -150, 220, M.gold2, 0.35); for (let i = -3; i <= 3; i++) P(rr(i * 15 - 7, -300, 14, 300, 6), '#6A4422', '#2A1A0E', 2);
  [-250, -150, -50].forEach(yy => P(rr(-60, yy - 6, 120, 14, 4), '#B8862A', null)); P(poly([10, -300, 70, -360, 80, -330, 40, -290]), '#C8C4C0', '#3A3A3A', 3); line(0, -300, 12, -340, '#3A2412', 8); })); }
function fallenSpear(x, y, len, ang, col = '#140C08') { withT(x, y, 1, ang, () => { line(0, 0, len, 0, col, 9); P(poly([len, -9, len + 40, 0, len, 9]), '#5A5450', null); }); }
function shieldJ(x, y, s, r, col = '#3A1212') { withT(x, y, s, r, () => { P(rr(-60, -90, 120, 180, 30), col, '#0A0406', 4); P(circ(0, 0, 18), '#7A6A4A', null); line(-50, 0, 50, 0, 'rgba(0,0,0,0.5)', 6); }); }
function standard(x, y, s, t, tilt = 0, torn = 0) { withT(x, y, s, tilt, () => { line(0, 0, 0, -420, '#1A100A', 10); P(rr(-70, -400, 140, 14, 4), '#6A4A20', null);
  const b = new Path2D(); b.moveTo(-60, -386); b.lineTo(60, -386); b.lineTo(60, -230 + Math.sin(t * 2) * 6); for (let i = 6; i >= 0; i--) b.lineTo(-60 + i * 20, -230 + (i % 2 ? -26 * torn : 0) + Math.sin(t * 2 + i) * 6); b.closePath(); P(b, '#6A1414', null);
  P(circ(0, -430, 22), '#B8862A', null); }); }
function phoneBig(x, y, s, fn) { withT(x, y, s, 0, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-260, -520, 520, 1040, 60), '#0A0A10', '#3A3A48', 6); ctx.restore();
  P(rr(-236, -490, 472, 980, 42), '#0E1018', null); ctx.save(); const cl = new Path2D(); cl.roundRect(-236, -490, 472, 980, 42); ctx.clip(cl); fn(); ctx.restore(); P(rr(-60, -478, 120, 26, 13), '#000', null); }); }
function adCard(x, y, w, h, k, c1, c2, l1, l2, t) { if (k <= 0) return; withT(x, y, back(k), Math.sin(t * 3 + x) * 0.015, () => {
  const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, c1); g.addColorStop(1, c2); P(rr(-w / 2, -h / 2, w, h, 26), g, '#FFFFFF', 3);
  alpha(0.25 + 0.15 * Math.sin(t * 8), () => { const sw = ((t * 0.6) % 1.4) - 0.2; beam(-w / 2 + sw * w, -h / 2, 40, -w / 2 + sw * w - 60, h / 2, 40, '255,255,255', 0.9); });
  txt(l1, 0, -h * 0.17, l1.length > 8 ? 40 : 52, '#FFFFFF', 'Montserrat', 900); txt(l2, 0, h * 0.2, 46, '#FFF2A0', 'Montserrat', 900); }); }
function tagJ(x, y, s, flip, t) { // gold hanging price tag; flip 0 front ("AMAZING!") .. 1 back ("THE COST?")
  withT(x, y, s, Math.sin(t * 1.4) * 0.05, () => { line(0, -380, 0, -170, '#C8A060', 4);
    const sc = Math.cos(flip * Math.PI); ctx.save(); ctx.scale(Math.max(0.03, Math.abs(sc)), 1);
    const p = new Path2D(); p.moveTo(-170, -120); p.lineTo(100, -120); p.lineTo(190, 0); p.lineTo(100, 120); p.lineTo(-170, 120); p.closePath(); ctx.save(); ctx.rotate(-Math.PI / 2); ctx.translate(0, 0);
    const front = sc >= 0; glow(0, 0, 300, front ? M.gold2 : '#FF5A3A', 0.3);
    P(p, front ? grad(-120, 120, '#FFE39A', '#C08A26') : grad(-120, 120, '#2A1414', '#120808'), front ? '#5A3A0A' : M.red2, 5); P(circ(130, 0, 18), '#0A0606', null);
    ctx.restore(); ctx.restore();
    if (front) alpha(clamp(sc * 3), () => withT(0, 0, Math.max(0.03, sc), 0, () => { txt('AMAZING!', 0, -20, 38, '#3A1E04', 'Montserrat', 900); txt('ONLY TODAY', 0, 40, 26, '#5A3A0A', 'Montserrat', 800); }));
    else alpha(clamp(-sc * 3), () => withT(0, 0, Math.max(0.03, -sc), 0, () => { txt('THE', 0, -50, 40, '#FFFFFF', 'Montserrat', 900); txt('COST?', 0, 20, 64, M.red2, 'Montserrat', 900); }));
  });
}

// ---------- scenes ----------
DRAW.sc1 = (t, d) => { // hook: twin rostra in a dusk forum — the boaster cheered in gold, the quiet man with an hourglass
  const u = lt('h1'); const kO = K('h1', 'other', 0.3), kW = K('h1', 'wait', 0.25), kV = K('h1', 'who', 0.3);
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1150, sunX: 300 }); } },
    { z: 0.2, haze: 0.12, draw: () => { temple(540, 1050, 760, 420, '#140C12'); } },
    { z: 0.45, draw: () => {
      rostrum(280, 1320, 330, 230, '#0E080A', 1); rostrum(820, 1320, 300, 230, '#0E080A', 0.4 + 0.6 * kW);
      spotlight(280, 1060, 1 - 0.6 * kW, '255,200,120');
      roman(280, 1080, 0.78, t, { arm: 0.6 + 0.4 * Math.abs(Math.sin(t * 2)), rim: M.gold2, rimA: 1 - 0.5 * kW, crest: '#B8242A' });
      roman(820, 1080, 0.74, t, { f: -1, arm: 0, rim: '#8FB4FF', rimA: 0.35 + 0.65 * kW, crest: '#2A2A3A', cloak: '#141A2A' });
      hourglass(930, 1080, 0.42, t, seg(u, 0, 5), 0.3 + 0.7 * kW);
      if (kW > 0) spotlight(820, 1060, kW, '190,210,255'); } },
    { z: 0.8, draw: () => { crowd(1660, 11, t, { s: 1.05, cheer: 1 - 0.5 * kW, col: '#040205', rim: '#A05A3A', seed: 2 }); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 });
  dust(t, 50, [0, 500, W, 900], '255,200,150');
  sayBubble(430, 590, seg(u, 0.25, 0.6), 'END THIS WAR IN A DAY!', M.gold2, 42);
  sayBubble(800, 700, kW, 'WAIT.', '#BFD4FF', 64);
  bigText('BOLD PROMISE...', W / 2, 330, 92, '#FFFFFF', seg(u, -0.2, 0.0) * (1 - kV));
  bigText('OR WAIT?', W / 2, 450, 110, M.gold2, seg(u, -0.2, 0.0) * (1 - kV));
  if (kV > 0) { bigText('WHO GETS', W / 2, 330, 100, '#FFFFFF', kV); bigText('YOUR VOTE?', W / 2, 450, 116, M.gold2, kV); }
};
DRAW.sc2 = (t, d) => { // parchment map of Italy; Hannibal's red route crawls south
  const u = lt('n2'); const kR = K('n2', 'rome', 0.3), kH = K('n2', 'hannibal', 0.3), kI = K('n2', 'italy', 0.3);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#120A0A', '#040304')); glow(260, 1500, 500, '#FF9A40', 0.18 * flick(t)); } },
    { z: 0.35, draw: () => { withT(540, 1010, 1, -0.03, () => { const pw = 900, ph = 1180; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-pw / 2, -ph / 2, pw, ph, 14), grad(-ph / 2, ph / 2, '#EADBB8', '#C9B07E'), null); ctx.restore();
        alpha(0.45, () => { const r = ctx.createRadialGradient(0, 0, 250, 0, 0, 760); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.75)'); ctx.fillStyle = r; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); }); });
      italyMap(540, 1000, 1.18, t, seg(u, KW('n2', 'hannibal') - 0.2, LINES.n2.dur + 0.6), { romeK: kR }); } },
    { z: 0.9, blur: 4, draw: () => { candleM(170, 1900, t, 1.5); withT(900, 1880, 1.6, 0.3, () => P(rr(-30, -200, 60, 220, 10), '#1A0E08', null)); } },
  ], { zoom: lerp(1.0, 1.12, ease(t / d)), px: 0, py: lerp(0, 40, ease(t / d)), cy: 1000 });
  chipJ('ROME · 217 BC', kR, 300, M.gold2);
  bigText('HANNIBAL', W / 2, 430, 110, '#FF6A58', kH * (1 - 0.0 * kI));
};
DRAW.sc3 = (t, d) => { // Fabius on a dawn ridge above the enemy's campfires; the hourglass runs; Rome mocks
  const u = lt('n3'); const kWo = K('n3', 'won', 0.3), kDn = K('n3', 'down', 0.3), kMo = K('n3', 'mocks', 0.3), kDe = K('n3', 'delayer', 0.3);
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 900, c0: '#0E1024', c1: '#2A2440', c2: '#8A4A4A', c3: '#E8A060', sunX: 780, sunA: 0.45, stars: 0.4 }); } },
    { z: 0.18, haze: 0.1, draw: () => { ctx.fillStyle = '#1A1220'; ctx.beginPath(); ctx.moveTo(-300, 980); for (let x = -300; x <= W + 300; x += 60) ctx.lineTo(x, 900 + Math.sin(x * 0.01) * 40 + rnd(x) * 30); ctx.lineTo(W + 300, H); ctx.lineTo(-300, H); ctx.fill(); } },
    { z: 0.32, draw: () => { P(rr(-300, 1000, W + 600, 900, 0), grad(1000, 1500, '#140C14', '#080508'), null);
      for (let i = 0; i < 26; i++) { const x = 380 + rnd(i * 3) * 760, y = 1040 + rnd(i * 7) * 220; const a = 0.5 + 0.5 * Math.sin(t * 7 + i); glow(x, y, 30 + 20 * a, '#FF8A3A', 0.7); P(circ(x, y, 3), '#FFE2A0', null); }
      alpha(0.6, () => txt("HANNIBAL'S CAMP", 800, 1010, 30, '#E8A070', 'Oswald', 700)); } },
    { z: 0.6, draw: () => { const rg = new Path2D(); rg.moveTo(-300, 1250); rg.bezierCurveTo(100, 1150, 360, 1160, 520, 1300); rg.lineTo(600, H + 200); rg.lineTo(-300, H + 200); rg.closePath(); P(rg, '#050307', null);
      roman(250, 1225, 0.82, t, { arm: 0, staff: true, rim: '#FFC88A', rimA: 0.9, crest: '#3A3A4A', cloak: '#1A1E2E' });
      if (kMo > 0) { [[620, 620, 'COWARD?', 0], [880, 780, 'COWARD?', 0.3], [520, 820, 'FIGHT!', 0.15]].forEach(([x, y, s, dl]) => sayBubble(x, y, seg(u, KW('n3', 'mocks') + dl - 0.1, KW('n3', 'mocks') + dl + 0.25) * (1 - kDe), s, '#FF8A70', 40, true)); } } },
    { z: 1.0, draw: () => { hourglass(860, 1800, 0.95, t, lerp(0.1, 0.8, seg(u, 0, d)), 0.6 + 0.4 * kDn); } },
  ], { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(10, -20, ease(t / d)), py: 0, cy: 1100 });
  bigText('FABIUS', W / 2, 330, 104, '#FFFFFF', seg(u, -0.1, 0.2) * (1 - kMo));
  bigText("WON'T FIGHT", W / 2, 450, 84, '#BFD4FF', kWo * (1 - kMo));
  chipJ('“CUNCTATOR” · THE DELAYER', kDe, 380, M.gold2);
};
DRAW.sc4 = (t, d) => { // torch-lit marketplace: Varro on a crate, the crowd cheers
  const u = lt('n4'); const kMa = K('n4', 'machiavelli', 0.4), kV = K('n4', 'varro', 0.3), kMk = K('n4', 'marketplaces', 0.3), kF = K('n4', 'finish', 0.25), kAl = K('n4', 'allowed', 0.3);
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1000, c2: '#7A2A2A', c3: '#D86A3A', sunX: 540, sunA: 0.35 }); } },
    { z: 0.2, haze: 0.14, draw: () => { columns(80, 6, 184, 1050, 520, '#150C12'); P(rr(-100, 470, W + 200, 60, 4), '#150C12', null); } },
    { z: 0.4, draw: () => { // market stalls with awnings
      [[150, '#6A1A1A'], [930, '#1E2A5A']].forEach(([x, c], i) => { P(rr(x - 150, 1020, 300, 260, 4), '#0C0709', null); const a = new Path2D(); a.moveTo(x - 180, 1030); a.lineTo(x + 180, 1030); a.lineTo(x + 150, 960); a.lineTo(x - 150, 960); a.closePath(); P(a, c, null);
        for (let j = 0; j < 6; j++) alpha(0.4, () => P(rr(x - 180 + j * 60, 1030, 30, 26, [0, 0, 12, 12]), c, null)); });
      torch(330, 1250, t, 0.9); torch(760, 1250, t + 1, 0.9);
      rostrum(540, 1340, 260, 140, '#0A0608', 1);
      roman(540, 1200, 0.85, t, { arm: 0.55 + 0.45 * kF + Math.sin(t * 2.4) * 0.1 * kF, rim: M.gold2, rimA: 1, crest: '#B8242A' }); spotlight(540, 1000, 0.8); } },
    { z: 0.85, draw: () => { crowd(1700, 10, t, { s: 1.1, cheer: lerp(0.3, 1, kF), col: '#040205', rim: '#C06A3A', seed: 4 }); } },
  ], { zoom: lerp(1.04, 1.14, ease(t / d)), px: 0, py: lerp(0, 30, ease(t / d)), cy: 1150 });
  dust(t, 50, [0, 600, W, 900], '255,190,130', 4);
  chipJ('as Machiavelli tells it', kMa * (1 - kV), 300);
  bigText('VARRO', W / 2, 330, 120, M.gold2, kV * (1 - kF));
  sayBubble(540, 520, kF, "I'LL FINISH HANNIBAL!", M.gold2, 52);
};
DRAW.sc5 = (t, d) => { // consul's fasces in gold → hard cut to the smoking field of Cannae
  const u = lt('n5'); const kC = K('n5', 'consul', 0.3), cut = KW('n5', 'cannae') - 0.12, kCa = seg(u, cut, cut + 0.05), kW = K('n5', 'worst', 0.35);
  if (u < cut) {
    layers([
      { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A0E08', '#050305')); glow(540, 800, 700, '#FFB45A', 0.28); } },
      { z: 0.35, draw: () => { columns(150, 5, 195, 1500, 1200, '#100A0A'); } },
      { z: 0.6, draw: () => { fasces(540, 1000, 1.6, 0.3 + 0.7 * kC); laurelJ(540, 600, 1.0, kC, t); } },
    ], { zoom: lerp(1.0, 1.1, ease(t / Math.max(0.5, cut))), px: 0, py: 0, cy: 900 });
    bigText('NEXT YEAR', W / 2, 330, 96, '#FFFFFF', seg(u, -0.1, 0.2));
    bigText('CONSUL', W / 2, 470, 130, M.gold2, kC);
    return;
  }
  const v = u - cut;
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1000, c0: '#16060A', c1: '#4A0E10', c2: '#9A2A1A', c3: '#E06A2A', sunX: 700, sunA: 0.55, stars: 0 }); } },
    { z: 0.2, draw: () => { smoke(300, 1000, t, 0.35, 5); smoke(820, 980, t + 3, 0.3, 5); P(rr(-300, 990, W + 600, 900, 0), grad(990, 1400, '#1A0A08', '#060304'), null); } },
    { z: 0.45, draw: () => { [[120, 1150, 0.4], [300, 1120, -0.3], [700, 1160, 0.6], [930, 1130, -0.5]].forEach(([x, y, a], i) => fallenSpear(x, y, 260, a));
      standard(420, 1260, 0.85, t, -0.5, 1); standard(820, 1250, 0.7, t + 2, 0.7, 1);
      shieldJ(240, 1300, 0.7, 0.9); shieldJ(640, 1330, 0.75, -1.2); shieldJ(940, 1300, 0.6, 0.4, '#2A1010'); } },
    { z: 0.9, blur: 3, draw: () => { fallenSpear(-60, 1820, 520, -0.25, '#050304'); shieldJ(900, 1800, 1.4, 1.2, '#140606'); } },
  ], { zoom: lerp(1.12, 1.0, easeOut(seg(v, 0, 2.5))), px: 0, py: 0, cy: 1100 });
  flash(v, '255,120,80', 0.35, 0.7);
  bigText('CANNAE', W / 2, 360, 150, '#FF6A58', seg(v, 0, 0.2));
  chipJ('216 BC', seg(v, 0.1, 0.4), 500, M.red2);
  bigText("ONE OF ROME'S", W / 2, 640, 76, '#FFFFFF', kW); bigText('WORST DEFEATS', W / 2, 740, 90, M.gold2, kW);
};
DRAW.sc6 = (t, d) => { // the study: the thinker writes; Discourses chip; hourglass on the desk
  const kP = K('n6', 'pattern', 0.35), kD = K('n6', 'discourses', 0.4);
  study(t, d, { dawn: 0.25, candleX: 860, cam: { zoom: lerp(1.04, 1.13, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.4, draw: () => thinker(330, 1150, 1.1, t, M.gold2, 0.9) }],
    desk: () => { hourglass(640, 1180, 0.5, t, 0.6, 0.5); withT(470, 1200, 0.6, -0.05, () => { P(rr(-170, -90, 340, 180, 6), grad(-90, 90, '#EEDDB8', '#CDB282'), null); alpha(0.6, () => { for (let i = 0; i < 4; i++) line(-130, -50 + i * 34, -130 + 260 * clamp(kP * 4 - i), -50 + i * 34, '#3A2A1A', 4); }); }); } });
  bigText('THE PATTERN', W / 2, 360, 100, '#FFFFFF', kP);
  chipJ('Discourses · Book I, Ch. 53', kD, 490, M.gold2);
};
DRAW.sc7 = (t, d) => { // quote card over a gilded facade with ruin showing through its cracks
  const u = lt('q1');
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#140A08', '#040203')); } },
    { z: 0.3, draw: () => { withT(540, 1500, 1, 0, () => { // gilded false front
      const g = ctx.createLinearGradient(-420, -1100, 420, 0); g.addColorStop(0, '#FFE39A'); g.addColorStop(0.5, '#C08A26'); g.addColorStop(1, '#6A4010');
      P(poly([-460, 0, -460, -820, 0, -1080, 460, -820, 460, 0]), g, '#3A2208', 5);
      [-300, -100, 100, 300].forEach(x => P(rr(x - 34, -780, 68, 760, 6), 'rgba(255,240,200,0.25)', null));
      const sw = ((t * 0.3) % 1.6) - 0.3; ctx.save(); ctx.clip(poly([-460, 0, -460, -820, 0, -1080, 460, -820, 460, 0])); alpha(0.35, () => beam(-500 + sw * 1000, -1100, 80, -300 + sw * 1000, 0, 80, '255,255,255', 0.9)); ctx.restore();
      crack(-60, -500, clamp(seg(u, 0.5, 3.5)), 7, '#1A0606'); crack(180, -260, clamp(seg(u, 1.5, 4)), 3, '#1A0606'); }); } },
    { z: 0.9, blur: 4, draw: () => { candleM(120, 1950, t, 1.6); } },
  ], camAt(t, d, 1.0, 1.06, 0));
  dust(t, 60, [100, 300, 880, 1300], '255,220,150', 7);
  quoteCard2('q1', 0, '…a people deceived by a false show of advantage will often labour for its own destruction…', ['— Discourses, Book I, Ch. 53 (tr. Thomson)'], ['deceived', 'false', 'show', 'destruction'], { cy: 900, size: 64, in: -0.25 });
};
DRAW.sc8 = (t, d) => { // balance: torch (bold) vs hourglass (patience); it swings to patience on "saves"
  const u = lt('n7'); const kB = K('n7', 'bold', 0.3), kBr = K('n7', 'brave', 0.3), kPa = K('n7', 'patience', 0.3), kWe = K('n7', 'weak', 0.3), kS = K('n7', 'saves', 0.4);
  const tilt = lerp(-0.2, 0.22, easeOut(kS));
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#120A10', '#040205')); glow(540, 700, 600, '#FFB070', 0.15); } },
    { z: 0.2, haze: 0.15, draw: () => { columns(60, 6, 192, 1750, 1500, '#0E080C'); } },
    { z: 0.55, draw: () => { scale(540, 620, 1.2, tilt, t, (x, y) => torch(x, y + 20, t, 0.55 * (1 - 0.4 * kS)), (x, y) => hourglass(x, y + 10, 0.45, t, 0.5, 0.3 + 0.9 * kS)); } },
  ], camAt(t, d, 1.0, 1.06, 0));
  bigText('BRAVE', 230, 400, 84, M.gold2, kBr * (1 - kS)); bigText('WEAK', 850, 400, 84, '#8A8A9A', kWe * (1 - kS));
  bigText('PATIENCE', W / 2, 330, 104, M.gold2, kS); bigText('SAVES YOU', W / 2, 450, 90, '#FFFFFF', kS);
  bigText('BOLD', 200, 1080, 64, '#FFFFFF', kB); bigText('PATIENCE', 880, 1080, 58, '#BFD4FF', kPa);
};
DRAW.sc9 = (t, d) => { // phone of loud ads; a lens finds the small print ("quiet cost")
  const u = lt('n8'); const kF = K('n8', 'fluent', 0.3), kD = K('n8', 'double', 0.3), kL = K('n8', 'loud', 0.3), kQ = K('n8', 'quiet', 0.35);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#0A0814', '#030206')); glow(540, 1000, 700, '#5A3AFF', 0.2 + 0.1 * Math.sin(t * 4)); } },
    { z: 0.5, draw: () => { phoneBig(540, 880, 1.1, () => { fullFill(grad(-490, 490, '#1A1030', '#0A0610'));
        adCard(0, -290, 420, 250, kF, '#FF3A8A', '#7A2AFF', 'FLUENT', 'IN A WEEK!', t);
        adCard(0, 10, 420, 250, kD, '#1AC86A', '#0A6A8A', '2X YOUR MONEY', 'BY FRIDAY!', t + 1);
        alpha(kQ, () => { txt('*results not typical · fees apply', 0, 170, 22, '#9A9AAA', 'Montserrat', 600); txt('*you can lose what you put in', 0, 202, 22, '#9A9AAA', 'Montserrat', 600); });
        if (kQ > 0) { const mx = lerp(260, 0, easeOut(kQ)); ctx.save(); const cl = new Path2D(); cl.arc(mx, 186, 120, 0, 6.283); ctx.clip(cl); ctx.translate(mx, 186); ctx.scale(2.0, 2.0); ctx.translate(-mx, -186);
          fullFill('#F2EEE6'); txt('*results not typical · fees apply', 0, 170, 22, '#8E1B1B', 'Montserrat', 800); txt('*you can lose what you put in', 0, 202, 22, '#8E1B1B', 'Montserrat', 800); ctx.restore(); } });
      if (kQ > 0) { const mx = 540 + lerp(260, 0, easeOut(kQ)) * 1.1; magnifier(mx, 880 + 186 * 1.1, 1.1, 120); } } },
  ], camAt(t, d, 1.0, 1.05, 0));
  bigText("TODAY'S VARROS", W / 2, 230, 80, '#FFFFFF', seg(u, -0.1, 0.2) * (1 - kL));
  bigText('LOUD PROMISE', W / 2, 230, 90, '#FFFFFF', kL);
  bigText('QUIET COST', W / 2, 1640, 96, M.gold2, kQ);
};
DRAW.sc10 = (t, d) => { // the twist: the crowd's cheers turn into pointing hands; the laurel falls → second quote card
  const u = lt('n9'), kT = K('n9', 'twist', 0.3), kBu = K('n9', 'burns', 0.3), kG = K('n9', 'generals', 0.3);
  const fall = seg(u, KW('n9', 'burns'), KW('n9', 'burns') + 1.2);
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1100, c0: '#0A0610', c1: '#2A0E18', c2: '#6A1A1A', c3: '#A03A2A', sunX: 540, sunA: 0.3, stars: 0.5 }); } },
    { z: 0.22, haze: 0.15, draw: () => { temple(540, 1000, 700, 380, '#120A10'); } },
    { z: 0.5, draw: () => { rostrum(540, 1300, 300, 200, '#0A0608', 0.6);
      roman(540, 1100, 0.8, t, { arm: 0, helm: false, rim: lerp(1, 0, kBu) > 0.5 ? M.gold2 : '#FF6A58', rimA: 0.9 });
      ctx.save(); ctx.translate(lerp(542, 640, fall), lerp(1100 - 478 * 0.8, 1290, easeIn(fall))); ctx.rotate(fall * 2.5); ctx.scale(1, lerp(0.42, 0.9, fall)); laurelJ(0, 0, 0.34, 1 - 0.5 * fall, t); ctx.restore();
      if (kBu > 0) glow(540, 900, 400, '#FF3A2A', 0.3 * kBu); } },
    { z: 0.85, draw: () => { glow(540, 1560, 700, '#FF3A2A', 0.18 + 0.3 * kBu); crowd(1700, 10, t, { s: 1.1, cheer: 1 - kBu, point: kBu, tx: 540, ty: 820, col: '#040205', rim: '#C04A3A', seed: 6 }); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('THE TWIST', W / 2, 330, 110, M.gold2, kT * (1 - kG));
  if (act('q2', 0.4) || GT > lineT('q2')) { ctx.fillStyle = `rgba(4,2,4,${0.5 * seg(lt('q2'), -0.4, 0)})`; ctx.fillRect(0, 0, W, H); }
  quoteCard2('q2', 0, '…all past services are cancelled by a present loss.', ['— Discourses, Book I, Ch. 53 (tr. Thomson)'], ['past', 'cancelled', 'present', 'loss'], { cy: 820, size: 70, in: -0.3 });
};
DRAW.sc11 = (t, d) => { // action: dawn window; a gold price tag flips to "THE COST?"
  const u = lt('n10'); const kT = K('n10', 'today', 0.3), kA = K('n10', 'amazing', 0.3), kC = K('n10', 'cost', 0.3), kN = K('n10', 'nobody', 0.3);
  const flip = easeOut(seg(u, KW('n10', 'cost') - 0.5, KW('n10', 'cost') + 0.1));
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1030', '#080510'));
      const wx = 150, wy = 300, ww = 780, wh = 1000; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      const sk = ctx.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, '#2A2448'); sk.addColorStop(0.6, '#C06A5A'); sk.addColorStop(1, '#F2B06A'); ctx.fillStyle = sk; ctx.fillRect(wx, wy, ww, wh);
      glow(700, wy + wh - 60, 380, '#FFD08A', 0.7); ctx.fillStyle = '#1A1020'; ctx.beginPath(); ctx.moveTo(wx, wy + wh); for (let x = wx; x <= wx + ww; x += 40) ctx.lineTo(x, wy + wh - 120 - rnd(x) * 160 * (x % 80 ? 1 : 0.6)); ctx.lineTo(wx + ww, wy + wh); ctx.fill(); ctx.restore();
      P(rr(wx - 20, wy - 20, ww + 40, wh + 40, 8), null, '#120A10', 34); line(540, wy, 540, wy + wh, '#120A10', 18); line(wx, wy + wh * 0.5, wx + ww, wy + wh * 0.5, '#120A10', 18); } },
    { z: 0.25, draw: () => { beam(700, 1200, 300, 500, 1900, 900, '255,200,140', 0.12); } },
    { z: 0.55, draw: () => { tagJ(540, 1000, 1.25, flip, t); } },
    { z: 0.95, draw: () => { P(rr(-200, 1600, W + 400, 500, 0), grad(1600, H, '#24160E', '#080404'), null); line(-200, 1602, W + 200, 1602, 'rgba(255,200,140,0.4)', 3); withT(180, 1600, 1, 0, () => phoneM(0, -80, 1.1, t, 1)); } },
  ], camAt(t, d, 1.0, 1.06, 0));
  bigText('TODAY', W / 2, 230, 100, M.gold2, kT * (1 - kC));
  bigText("WHAT'S THE COST", W / 2, 230, 84, '#FFFFFF', kC); bigText("NOBODY'S MENTIONING?", W / 2, 1720, 68, M.gold2, kN);
};
DRAW.sc12 = (t, d) => { // comment question: comment bubbles rising over a dark forum
  const u = lt('n11'); const kW = K('n11', 'which', 0.3), kB = K('n11', 'below', 0.3);
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1300, c0: '#08060E', c1: '#1A1024', c2: '#3A1A2A', c3: '#6A2A2A', sunA: 0.25, stars: 0.8 }); } },
    { z: 0.3, haze: 0.2, draw: () => { columns(100, 5, 220, 1500, 700, '#0E080C'); } },
    { z: 0.6, draw: () => { for (let i = 0; i < 7; i++) { const f = seg(u, 0.2 + i * 0.22, 0.6 + i * 0.22); if (f <= 0) continue; const x = 160 + (i * 137) % 760, y = 1200 - i * 60 - easeOut(f) * 200;
        withT(x, y, back(f) * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, i % 3 ? '#F6F2E8' : M.gold2, '#111', 4); for (let j = -1; j <= 1; j++) P(circ(j * 48, -5, 13), '#222', null); }); }
      hourglass(540, 1700, 0.8, t, 0.85, 0.6); } },
  ], camAt(t, d, 1.0, 1.05, 10));
  bigText('WHICH BIG PROMISE', W / 2, 330, 80, '#FFFFFF', kW); bigText('FOOLED YOU?', W / 2, 445, 104, M.gold2, kW);
  chipJ('tell me below', kB, 580, M.gold2);
};
DRAW.sc13 = (t, d) => { // end card on the hourglass
  layers([{ z: 0.03, draw: () => { fullFill(grad(-200, H, '#120A10', '#040205')); glow(540, 1500, 600, '#FFB070', 0.25); } }, { z: 0.5, draw: () => hourglass(540, 1750, 0.9, t, 1, 0.9) }], { zoom: 1.04, px: 0, py: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(3,3,8,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  laurelJ(W / 2, 640, 1.25, k, t);
  withT(W / 2, 620, lerp(0.8, 1, k), 0, () => alpha(k, () => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('look past the shine', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1340, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 1.2;
  layers([
    { z: 0.03, draw: () => { duskSky(t, { hz: 1250, sunX: 300 }); } },
    { z: 0.2, haze: 0.12, draw: () => { temple(540, 1150, 760, 420, '#140C12'); } },
    { z: 0.45, draw: () => { rostrum(300, 1420, 330, 230, '#0E080A', 1); rostrum(800, 1420, 300, 230, '#0E080A', 1);
      spotlight(300, 1160, 1, '255,200,120'); spotlight(800, 1160, 0.8, '190,210,255');
      roman(300, 1180, 0.86, t, { arm: 1, rim: M.gold2, rimA: 1, crest: '#B8242A' });
      roman(800, 1180, 0.82, t, { f: -1, arm: 0, rim: '#8FB4FF', rimA: 1, crest: '#2A2A3A', cloak: '#141A2A' }); hourglass(920, 1180, 0.46, t, 0.5, 1); } },
    { z: 0.8, draw: () => { crowd(1760, 11, t, { s: 1.05, cheer: 1, col: '#040205', rim: '#A05A3A', seed: 2 }); } },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1100 });
  { const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700); }
  vign(0.5);
  bigText('BOLD PROMISE', W / 2, 250, 118, '#FFFFFF', 1);
  bigText('OR WAIT?', W / 2, 410, 150, M.gold2, 1);
  withT(W / 2, 1560, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
