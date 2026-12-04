// ===== "The 'What If' Walk" — scene set for The Prince, Ch. 14 (Philopoemen's peacetime walks; never stand idle in peace)
// New for this episode: golden-hour Greek hill country (sky, far ridge with "that hill", olive-tree mid hills, winding path,
// grass foreground), cloaked walkers with a crested-helmet general, a translucent ghost army that appears only as a "what if",
// a parchment terrain map with tokens and arrows, a footprint trail with suns cycling (walk after walk), a calm-day vs
// battle split, a presentation room with ghost audience and a question card that flips to answered, worry (ice, circling ?)
// vs preparation (? turning into ticks), a dusk park walk with a 10-minute ring and three signposts, end card on the hills.
const WC = { red: '#C0392B', redRGB: '220,70,50', gold: '#F6D27A', goldRGB: '246,200,110', ice: '#9FC4E8' };

// ---------- hill country ----------
function farRidge(x) { return 800 + 40 * Math.sin(x * 0.006 + 1.2) - 170 * Math.exp(-Math.pow((x - 780) / 170, 2)); }
function midRidge(x) { return 980 + 50 * Math.sin(x * 0.004 + 0.3) + 30 * Math.sin(x * 0.011); }
function pathX(p) { return W / 2 + 40 + Math.sin(p * 3.2 + 0.4) * (60 + 260 * p); } // p 0 far .. 1 near
function pathY(p) { return 1050 + Math.pow(p, 1.4) * 1000; }
function olive(x, y, s, col, rimA = 0) { withT(x, y, s, 0, () => {
  line(0, 0, -6, -70, col, 16); line(-4, -50, 24, -90, col, 9);
  [[-40, -110, 60, 38], [20, -128, 64, 40], [60, -100, 46, 30], [-10, -150, 52, 32]].forEach(([a, b, rx, ry]) => P(ell(a, b, rx, ry), col, null));
  if (rimA > 0) alpha(rimA, () => { ctx.strokeStyle = 'rgba(255,200,120,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(20, -128, 64, 40, 0, -2.6, -0.6); ctx.stroke(); }); }); }
function ghostArmy(k, t, x0 = 640, x1 = 920) { if (k <= 0) return; alpha(k, () => {
  glow((x0 + x1) / 2, farRidge((x0 + x1) / 2) - 40, 260, WC.red, 0.35);
  for (let i = 0; i < 14; i++) { const x = x0 + (x1 - x0) * i / 13, y = farRidge(x) + 4, h = 46 + rnd(i) * 14, sway = Math.sin(t * 1.5 + i) * 2;
    alpha(0.55 + 0.25 * Math.sin(t * 3 + i), () => { P(rr(x - 7, y - h, 14, h, 6), `rgba(${WC.redRGB},0.75)`, null); P(circ(x, y - h - 6, 8), `rgba(${WC.redRGB},0.75)`, null);
      line(x + 10, y - 6, x + 14 + sway, y - h - 48, `rgba(255,120,90,0.7)`, 3); }); }
  [700, 860].forEach((x, i) => { const y = farRidge(x) - 60; line(x, y + 50, x, y - 80, 'rgba(255,120,90,0.8)', 4);
    const fl = new Path2D(); fl.moveTo(x, y - 80); fl.quadraticCurveTo(x + 40, y - 70 + Math.sin(t * 4 + i) * 6, x + 70, y - 62); fl.lineTo(x, y - 40); fl.closePath(); P(fl, `rgba(${WC.redRGB},0.7)`, null); });
  // dashed "what if" outline on the hill
  ctx.save(); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = 'rgba(255,140,110,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, farRidge((x0 + x1) / 2) - 50, (x1 - x0) / 2 + 60, 110, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }); }
function hillsSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.07, 24), dusk = o.dusk ?? 0, ghost = o.ghost || 0;
  layers([
    { z: 0.03, draw: () => {
      const sk = ctx.createLinearGradient(0, 0, 0, 900);
      sk.addColorStop(0, lerpC('#2C2A5A', '#0E0C24', dusk)); sk.addColorStop(0.5, lerpC('#B0607A', '#3A2448', dusk)); sk.addColorStop(0.85, lerpC('#F2A05A', '#A0484A', dusk)); sk.addColorStop(1, lerpC('#FFD890', '#E07A4A', dusk));
      fullFill(sk);
      alpha(dusk * 0.9, () => { for (let i = 0; i < 60; i++) P(circ(rnd(i * 3.1) * W, rnd(i * 7.7) * 520, 1 + rnd(i) * 2), `rgba(255,240,215,${0.3 + 0.4 * Math.abs(Math.sin(t * 0.8 + i))})`, null); });
      const sx = 300, sy = lerp(640, 760, dusk); glow(sx, sy, 700, '#FFB060', 0.5 * (1 - dusk * 0.5)); P(circ(sx, sy, 80), lerpC('#FFF0C0', '#FFB070', dusk), null); glow(sx, sy, 140, '#FFF2D0', 0.6);
      alpha(0.55, () => cloudBank(420 + Math.sin(t * 0.2) * 6, lerpC('#E8A07A', '#5A3050', dusk), 0.5, t, 2));
      for (let i = 0; i < 4; i++) { const bx = (180 + i * 60 + t * 40) % (W + 200) - 100, by = 360 + i * 18 + Math.sin(t * 2 + i) * 6; ctx.strokeStyle = 'rgba(30,20,30,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 12, by); ctx.quadraticCurveTo(bx - 6, by - 8, bx, by); ctx.quadraticCurveTo(bx + 6, by - 8, bx + 12, by); ctx.stroke(); }
    } },
    { z: 0.1, draw: () => {
      ctx.fillStyle = lerpC('#5A4A72', '#241C38', dusk); ctx.beginPath(); ctx.moveTo(-300, H); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, farRidge(x)); ctx.lineTo(W + 300, H); ctx.closePath(); ctx.fill();
      alpha(0.5 * (1 - dusk), () => { ctx.strokeStyle = 'rgba(255,200,140,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 560; x <= 1000; x += 10) ctx.lineTo(x, farRidge(x)); ctx.stroke(); });
      ghostArmy(ghost, t);
      ctx.fillStyle = `rgba(${dusk > 0.5 ? '30,20,50' : '200,120,110'},0.25)`; ctx.fillRect(-300, 700, W + 600, 500);
    } },
    { z: 0.25, draw: () => {
      ctx.fillStyle = lerpC('#3A3A2A', '#16141E', dusk); ctx.beginPath(); ctx.moveTo(-300, H); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, midRidge(x)); ctx.lineTo(W + 300, H); ctx.closePath(); ctx.fill();
      [[-40, 0.7], [120, 0.55], [880, 0.6], [1010, 0.8]].forEach(([x, s], i) => olive(x, midRidge(x) + 10, s, lerpC('#20241A', '#0B0A10', dusk), 1 - dusk));
      alpha(0.35, () => { for (let i = 0; i < 40; i++) { const x = rnd(i * 4.4) * W, y = midRidge(x) + 30 + rnd(i * 2.2) * 200; P(ell(x, y, 30 + rnd(i) * 40, 8), 'rgba(255,190,120,0.18)', null); } });
    } },
    { z: 0.45, draw: () => {
      ctx.fillStyle = lerpC('#2A2418', '#0E0C12', dusk); ctx.fillRect(-300, 1060, W + 600, H);
      ctx.fillStyle = lerpC('#8A6A48', '#3A2E2E', dusk); ctx.beginPath();
      for (let i = 0; i <= 30; i++) { const p = i / 30; ctx.lineTo(pathX(p) - (20 + 240 * p), pathY(p)); }
      for (let i = 30; i >= 0; i--) { const p = i / 30; ctx.lineTo(pathX(p) + (20 + 240 * p), pathY(p)); } ctx.closePath(); ctx.fill();
      glow(300, 1100, 600, '#FFB060', 0.22 * (1 - dusk));
      alpha(0.5, () => { for (let i = 0; i < 50; i++) { const x = rnd(i * 9.1) * W, y = 1080 + rnd(i * 3.3) * 800; line(x, y, x + 6, y - 20 - rnd(i) * 20, 'rgba(10,8,6,0.8)', 3); } });
    } },
    ...(o.mid || []),
    { z: 0.95, blur: 3, draw: () => { if (o.noFg) return; ctx.fillStyle = '#050406';
      ctx.beginPath(); ctx.moveTo(-300, H + 100); for (let x = -300; x <= W + 300; x += 14) ctx.lineTo(x, H - 90 - 70 * Math.abs(Math.sin(x * 0.05)) - 40 * rnd(x)); ctx.lineTo(W + 300, H + 100); ctx.closePath(); ctx.fill(); } },
  ], cam);
  dust(t, 36, [0, 500, W, 900], dusk > 0.5 ? '200,200,240' : '255,220,170', 7);
  if (dusk > 0) { ctx.fillStyle = `rgba(10,8,30,${0.18 * dusk})`; ctx.fillRect(0, 0, W, H); }
}
// ---------- cloaked walker (ancient), feet at y, ~480 px tall at s=1; o.helm crested helmet; o.point 0..1 raises right arm ----------
function walker(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#060508', rim = o.rim || M.gold2, rimA = o.rimA ?? 0.85, wk = o.walk ?? 0, ph = t * 6 * wk + (o.ph || 0), pt = o.point || 0;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(ph) * 0.38 * Math.min(1, wk * 2), bob = Math.abs(Math.cos(ph)) * 6 * Math.min(1, wk * 2);
    ctx.translate(0, -bob);
    const leg = (a, c) => withT(0, -200, 1, a, () => { P(rr(-14, 0, 28, 200, 12), c, null); P(rr(-16, 188, 46, 16, 6), c, null); });
    leg(-sw - 0.07, col); leg(sw + 0.07, col);
    const b = new Path2D(); b.moveTo(-40, -380); b.lineTo(40, -380); b.bezierCurveTo(70, -370, 80, -330, 78, -290); b.lineTo(70, -170); b.lineTo(-70, -170); b.lineTo(-78, -290); b.bezierCurveTo(-80, -330, -70, -370, -40, -380); b.closePath();
    const cl = new Path2D(); cl.moveTo(-60, -372); cl.bezierCurveTo(-110, -300, -120 - sw * 30, -200, -140 - sw * 40, -120 - Math.sin(t * 3) * 6); cl.lineTo(-60, -160); cl.closePath();
    P(cl, o.cloak || '#2A0A0A', null); P(b, col, null);
    P(rr(-62, -176, 124, 26, 8), col, null);
    withT(-50, -360, 1, -0.1 + sw * 0.6, () => P(rr(-14, 0, 28, 170, 12), col, null));
    const aa = lerp(0.12 - sw * 0.6, -2.35, ease(pt)); withT(50, -360, 1, aa, () => { P(rr(-14, 0, 28, 180, 12), col, null); if (pt > 0.5) alpha(pt, () => P(circ(0, 186, 14), col, null)); });
    P(rr(-15, -410, 30, 40, 6), col, null); P(ell(4, -448, 38, 46), col, null);
    if (o.helm) { const h = new Path2D(); h.moveTo(-40, -446); h.bezierCurveTo(-44, -500, 44, -506, 46, -452); h.lineTo(40, -430); h.lineTo(-38, -430); h.closePath(); P(h, col, null);
      const cr = new Path2D(); cr.moveTo(-60, -470); cr.bezierCurveTo(-30, -540, 40, -540, 54, -490); cr.bezierCurveTo(30, -512, -20, -510, -60, -470); P(cr, '#7A1410', null); }
    else if (o.hair) P(ell(-2, -470, 40, 26), col, null);
    if (rim && rimA > 0) { ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0); ctx.beginPath(); ctx.moveTo(40, -380); ctx.bezierCurveTo(70, -370, 80, -330, 78, -290); ctx.lineTo(70, -170); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(4, -448, 38, 46, 0, -1.3, 1.2); ctx.stroke(); if (o.helm) { ctx.strokeStyle = '#FF9A70'; ctx.beginPath(); ctx.moveTo(-60, -470); ctx.bezierCurveTo(-30, -540, 40, -540, 54, -490); ctx.stroke(); } ctx.restore(); }
  });
}
function rockSeat(x, y, s, col = '#0C0A0C') { withT(x, y, s, 0, () => { P(poly([-120, 0, -100, -60, -40, -90, 60, -84, 110, -40, 124, 0]), col, null); alpha(0.4, () => line(-40, -90, 60, -84, 'rgba(255,190,120,0.8)', 4)); }); }
function helmetProp(x, y, s, col = '#0A0808') { withT(x, y, s, 0, () => { const h = new Path2D(); h.moveTo(-44, 0); h.bezierCurveTo(-48, -64, 48, -70, 50, -6); h.lineTo(-44, 0); P(h, col, null);
  const cr = new Path2D(); cr.moveTo(-60, -30); cr.bezierCurveTo(-30, -100, 40, -100, 58, -48); cr.bezierCurveTo(30, -72, -20, -70, -60, -30); P(cr, '#8A1A12', null); alpha(0.8, () => { ctx.strokeStyle = M.gold2; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, -30); ctx.bezierCurveTo(-30, -100, 40, -100, 58, -48); ctx.stroke(); }); }); }
function checkMark(x, y, s, k, col = M.gold2) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 16 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20;
  ctx.beginPath(); const p1 = [x - 40 * s, y], p2 = [x - 10 * s, y + 30 * s], p3 = [x + 46 * s, y - 34 * s]; const k1 = clamp(k * 2), k2 = clamp(k * 2 - 1);
  ctx.moveTo(p1[0], p1[1]); ctx.lineTo(lerp(p1[0], p2[0], k1), lerp(p1[1], p2[1], k1)); if (k2 > 0) ctx.lineTo(lerp(p2[0], p3[0], k2), lerp(p2[1], p3[1], k2)); ctx.stroke(); ctx.restore(); }
function qMark(x, y, size, col, a = 1) { alpha(a, () => { ctx.font = `900 ${size}px Montserrat`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.lineWidth = size * 0.12; ctx.strokeText('?', x, y); ctx.fillStyle = col; ctx.fillText('?', x, y); }); }
function hookLine(s, y, size, col, k) { bigText(s, W / 2, y, size, col, k); }

DRAW.sc1 = (t, d) => { // hook: a peaceful walk; the general stops, points; a ghost army appears on "that hill"
  const u = lt('h1');
  const stop = seg(u, wt('h1', 8) - 0.2, wt('h1', 10)), pt = seg(u, wt('h1', 12) - 0.3, wt('h1', 13)), gh = seg(u, wt('h1', 15) - 0.2, wt('h1', 19));
  const walkK = 1 - stop;
  const x0 = lerp(300, 520, ease(Math.min(u, wt('h1', 9)) / wt('h1', 9)));
  hillsSet(t, d, { ghost: gh, cam: { zoom: lerp(1.03, 1.1, ease(t / d)), px: lerp(-10, 20, ease(t / d)), py: 0, cy: 1150 }, mid: [
    { z: 0.62, draw: () => {
      walker(x0 - 250, 1600, 0.98, t, { walk: walkK * 0.9, ph: 1.3, hair: true, rimA: 0.6, cloak: '#1A1410' });
      walker(x0 - 110, 1660, 1.05, t, { walk: walkK * 0.9, ph: 2.4, hair: true, rimA: 0.6, cloak: '#141018' });
      walker(x0 + 90, 1720, 1.15, t, { walk: walkK, helm: true, point: pt, rim: M.gold2 });
    } },
  ] });
  const k1 = 1 - seg(u, wt('h1', 11) - 0.2, wt('h1', 12) - 0.05);
  hookLine('A PEACEFUL WALK…', 330, 84, '#FFFFFF', seg(u, 0, 0.15) * k1);
  hookLine('NO WAR. NO ENEMY.', 450, 66, M.gold2, kin('h1', 6, 0.1, 0.25) * k1);
  hookLine('WHAT IF…', 330, 120, M.gold2, kin('h1', 12, 0.1, 0.2));
  hookLine('…ON THAT HILL?', 470, 96, '#FF8A70', kin('h1', 15, 0.1, 0.25));
};
DRAW.sc2 = (t, d) => { // peacetime: the general rests on a rock, helmet set down; name card
  const u = lt('n2'); const kn = kin('n2', 6, 0.15, 0.35);
  hillsSet(t + 5, d, { dusk: 0.1, cam: { zoom: lerp(1.12, 1.2, ease(t / d)), px: lerp(20, -20, ease(t / d)), py: 0, cy: 1250 }, mid: [
    { z: 0.6, draw: () => { rockSeat(720, 1640, 1.3); helmetProp(720, 1530, 1.3);
      walker(420, 1700, 1.2, t, { walk: 0, hair: true, rim: M.gold2, cloak: '#3A0E0C' });
      glow(620, 1200, 420, '#FFC870', 0.25); } },
  ] });
  bigText('PEACETIME', W / 2, 360, 120, M.gold2, kin('n2', 2, 0.1, 0.25) * (1 - seg(u, wt('n2', 6) - 0.3, wt('n2', 6) - 0.05)));
  if (kn > 0) withT(W / 2, 400, lerp(0.92, 1, kn), 0, () => alpha(kn, () => {
    P(rr(-330, -110, 660, 220, 24), 'rgba(12,8,10,0.78)', M.gold, 3);
    txt('PHILOPOEMEN', 0, -38, 78, '#FFF3E0', 'Oswald', 700);
    txt('Greek general · 252–183 BC', 0, 52, 44, M.gold2, 'CrimsonText', 700); }));
};
// ---------- terrain map ----------
function terrainMap(t, k, u) {
  const cx = W / 2, cy = 720, w = 900, h = 700;
  withT(cx, cy + (1 - k) * 80, 1, -0.02 * (1 - k), () => alpha(k, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; P(rr(-w / 2, -h / 2, w, h, 10), grad(-h / 2, h / 2, '#EADBB8', '#CDB68A'), null); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
    for (let r = 0; r < 6; r++) { ctx.strokeStyle = `rgba(90,60,30,${0.25 + r * 0.06})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(170, -120, 60 + r * 46, 36 + r * 30, -0.3, 0, 6.283); ctx.stroke(); }
    for (let r = 0; r < 4; r++) { ctx.strokeStyle = 'rgba(90,60,30,0.3)'; ctx.beginPath(); ctx.ellipse(-250, 160, 50 + r * 40, 30 + r * 24, 0.4, 0, 6.283); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(60,110,140,0.7)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-w / 2, 40); ctx.bezierCurveTo(-200, -20, -60, 120, 80, 80); ctx.bezierCurveTo(200, 50, 300, 220, w / 2, 260); ctx.stroke();
    ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(80,50,20,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-380, 320); ctx.bezierCurveTo(-200, 200, -100, 260, 0, 180); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    txt('THAT HILL', 170, -220, 34, '#5A1A12', 'Oswald', 700);
    const kr = seg(u, wt('n3', 10) - 0.2, wt('n3', 13));
    alpha(kr, () => { for (let i = 0; i < 5; i++) { const x = 90 + i * 40, y = -120 + Math.sin(i) * 12; P(rr(x - 14, y - 14, 28, 28, 4), 'rgba(170,30,24,0.85)', '#3A0A08', 2); } });
    for (let i = 0; i < 4; i++) { const x = -300 + i * 44, y = 220 + (i % 2) * 20; P(circ(x, y, 16), '#E2B04A', '#3A2410', 3); }
    const ka = seg(u, wt('n3', 15) - 0.1, wt('n3', 18) + 0.3);
    if (ka > 0) { ctx.save(); ctx.strokeStyle = M.red; ctx.fillStyle = M.red; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); const N = 30; let px, py;
      for (let i = 0; i <= N * ka; i++) { const p = i / N; px = lerp(-240, 40, p); py = lerp(200, -10, p) - Math.sin(p * 3.14) * 90; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
      if (ka > 0.95) { ctx.beginPath(); ctx.moveTo(px + 26, py - 8); ctx.lineTo(px - 6, py - 22); ctx.lineTo(px - 2, py + 12); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    const kq = back(seg(u, wt('n3', 12) - 0.1, wt('n3', 12) + 0.3)); if (kq > 0) withT(-20, -160, kq, 0, () => qMark(0, 0, 130, M.red));
  }));
}
DRAW.sc3 = (t, d) => { // Machiavelli's study → the questions on a terrain map
  const u = lt('n3'); const km = seg(u, wt('n3', 9) - 0.1, wt('n3', 10) + 0.1);
  study(t, d, { dawn: 0.25, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1150 }, extra: [{ z: 0.7, draw: () => thinker(820, 1220, 0.9, t) }] });
  if (km > 0) { ctx.fillStyle = `rgba(4,3,6,${0.55 * km})`; ctx.fillRect(0, 0, W, H); }
  chipAt('The Prince · Chapter XIV', 300, seg(u, 0.1, 0.4) * (1 - km));
  terrainMap(t, easeOut(km), u);
  chipAt('in essence · The Prince, Ch. 14', 250, km, M.gold);
};
DRAW.sc4 = (t, d) => { // friends answer, he answers with reasons; walk after walk — suns cycle over a footprint trail
  const u = lt('n4'); const kw = seg(u, wt('n4', 10) - 0.2, wt('n4', 12) + 0.8);
  hillsSet(t + 9, d, { dusk: lerp(0.25, 0.6, kw), cam: { zoom: lerp(1.05, 1.0, ease(t / d)), px: lerp(-30, 30, ease(t / d)), py: 0, cy: 1100 }, mid: [
    { z: 0.6, draw: () => {
      walker(300, 1560, 0.8, t, { walk: 0.15, hair: true, rimA: 0.6, cloak: '#1A1410', f: 1 });
      walker(450, 1600, 0.84, t, { walk: 0.15, hair: true, rimA: 0.6, cloak: '#141018', ph: 2 });
      walker(760, 1640, 0.92, t, { walk: 0.15, helm: true, f: -1, point: 0.35 * seg(u, wt('n4', 5), wt('n4', 6)) });
      for (let i = 0; i < 9; i++) { const p = 0.25 + i * 0.08, x = pathX(p) + (i % 2 ? 22 : -22), y = pathY(p); alpha(clamp(kw * 9 - i), () => P(ell(x, y, 12 + p * 14, 6 + p * 6), 'rgba(255,210,150,0.55)', null)); }
    } },
  ] });
  const kf = kin('n4', 1, 0.2, 0.3) * (1 - seg(u, wt('n4', 5) - 0.1, wt('n4', 5) + 0.1));
  [[300, 880], [450, 830]].forEach(([x, y], i) => { const k = kf * clamp(seg(u, wt('n4', 1) + i * 0.25, wt('n4', 1) + i * 0.25 + 0.3)); if (k > 0) withT(x, y, back(k), 0, () => { const b = new Path2D(); b.roundRect(-80, -50, 160, 100, 30); b.moveTo(-10, 48); b.lineTo(-30, 80); b.lineTo(16, 48); P(b, 'rgba(240,232,215,0.92)', '#111', 3); for (let j = -1; j <= 1; j++) P(circ(j * 36, 0, 10), '#2A2420', null); }); });
  const kh = kin('n4', 5, 0.1, 0.3) * (1 - kw);
  if (kh > 0) withT(760, 820, back(kh), 0, () => { const b = new Path2D(); b.roundRect(-140, -64, 280, 128, 34); b.moveTo(10, 62); b.lineTo(30, 100); b.lineTo(-20, 62); P(b, 'rgba(20,12,8,0.92)', M.gold2, 4); txt('BECAUSE…', 0, 4, 52, M.gold2, 'Oswald', 700); });
  if (kw > 0) { for (let i = 0; i < 5; i++) { const ph = kw * 5 - i; if (ph < 0 || ph > 1.2) continue; const a = Math.PI * clamp(ph); alpha(Math.sin(Math.PI * clamp(ph)) * 0.9, () => { P(circ(W / 2 - Math.cos(a) * 380, 720 - Math.sin(a) * 260, 40), '#FFE2A0', null); glow(W / 2 - Math.cos(a) * 380, 720 - Math.sin(a) * 260, 120, '#FFC870', 0.6); }); } }
  bigText('WALK AFTER WALK', W / 2, 380, 96, M.gold2, kin('n4', 10, 0.1, 0.25));
};
DRAW.sc5 = (t, d) => { // quote card over the twilight hills
  const u = lt('q1');
  hillsSet(t + 14, d, { dusk: 0.8, cam: { zoom: lerp(1.02, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 }, mid: [
    { z: 0.62, draw: () => { walker(760, 1620, 0.85, t, { walk: 0, helm: true, f: -1, rim: '#FFC870', rimA: 0.7 }); } }] });
  quoteCard2('q1', 0, '…there could never arise, in time of war, any unexpected circumstances that he could not deal with.', ['— The Prince, Ch. 14 (tr. Marriott)'], ['never', 'unexpected', 'deal'], { size: 60, cy: 760, in: -0.15 });
};
DRAW.sc6 = (t, d) => { // calm day (think here) vs battle (not here)
  const u = lt('n5'); const kc = kin('n5', 7, 0.15, 0.3), kb = kin('n5', 11, 0.15, 0.3);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 960); ctx.clip();
  hillsSet(t + 3, d, { dusk: 0, noFg: true, cam: { zoom: 1.0 + 0.04 * ease(t / d), px: 0, py: 0, cy: 700, fx: 0 }, mid: [
    { z: 0.6, draw: () => { ctx.translate(0, -660); rockSeat(760, 1560, 1.0); helmetProp(760, 1470, 1.0); walker(470, 1560, 1.0, t, { walk: 0, helm: true, rim: M.gold2 }); } }] });
  ctx.fillStyle = `rgba(255,200,120,${0.12 * kc})`; ctx.fillRect(0, 0, W, 960); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 960, W, H - 960); ctx.clip();
  fullFill(grad(960, H, '#2A0808', '#080203')); glow(W / 2, 1300, 700, '#C0392B', 0.45 + 0.1 * Math.sin(t * 7));
  for (let i = 0; i < 16; i++) { const x = rnd(i) * W, y = 1150 + rnd(i * 3) * 200, h = 120 + rnd(i * 5) * 60; line(x, y, x + 20 + Math.sin(t * 3 + i) * 6, y - h, 'rgba(10,4,4,0.95)', 6); P(rr(x - 12, y - 40, 24, 80, 8), '#0A0404', null); }
  alpha(0.55, () => { for (let i = 0; i < 10; i++) P(ell(rnd(i * 7) * W, 1000 + ((t * 40 + i * 80) % 400), 200, 60), 'rgba(90,30,24,0.5)', null); });
  fx_embers(t); ctx.restore();
  line(0, 960, W, 960, 'rgba(246,210,122,0.9)', 5);
  bigText('THINK HERE', W / 2, 330, 104, M.gold2, kc);
  bigText('NOT HERE', W / 2, 1120, 104, '#FF6A5A', kb);
};
function fx_embers(t) { for (let i = 0; i < 40; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30), y = H - ((t * (80 + rnd(i * 2) * 120) + rnd(i * 3) * 900) % 960); P(circ(x, y, 2 + rnd(i) * 3), `rgba(255,${120 + rnd(i) * 80 | 0},60,${0.5 + 0.5 * rnd(i * 4)})`, null); } }
// ---------- presentation room ----------
DRAW.sc7 = (t, d) => { // walk the room in your head; the toughest question card flips to answered
  const u = lt('n6'); const kg = seg(u, wt('n6', 4) - 0.1, wt('n6', 9)), kq = back(seg(u, wt('n6', 12) - 0.15, wt('n6', 13) + 0.1)), ka = seg(u, wt('n6', 17) - 0.1, wt('n6', 17) + 0.35);
  office(t, d, { dawn: 0.7, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-14, 14, ease(t / d)), py: 0, cy: 1050 } });
  ctx.fillStyle = 'rgba(6,6,12,0.25)'; ctx.fillRect(0, 0, W, H);
  // presentation screen
  withT(W / 2, 640, 1, 0, () => { P(rr(-330, -170, 660, 340, 12), 'rgba(20,24,36,0.92)', 'rgba(246,210,122,0.6)', 3); glow(0, 0, 360, '#8FB0FF', 0.15);
    for (let i = 0; i < 5; i++) P(rr(-250 + i * 100, 100 - (40 + i * 30), 60, 40 + i * 30, 6), i === 4 ? M.gold : 'rgba(160,180,220,0.6)', null); txt('NEXT WEEK', 0, -120, 40, '#DDE6FF', 'Oswald', 700); });
  // ghost audience
  [[180, 1500], [370, 1540], [710, 1540], [900, 1500], [280, 1330], [800, 1330]].forEach(([x, y], i) => alpha(kg * (0.35 + 0.1 * Math.sin(t * 2 + i)), () => person(x, y, 0.62, { sit: true, col: 'rgba(170,200,255,0.55)', f: x < W / 2 ? 1 : -1 })));
  person(W / 2, 1220, 0.75, { rim: M.gold2, rimA: 0.9 });
  if (kq > 0) withT(890, 1060, kq, (1 - ka) * 0.06, () => { const flip = Math.cos(Math.PI * ka); ctx.scale(Math.max(0.02, Math.abs(flip)), 1);
    if (flip > 0) { P(rr(-120, -100, 240, 200, 18), 'rgba(60,8,8,0.95)', '#FF6A5A', 4); qMark(0, -6, 140, '#FF8A70'); }
    else { P(rr(-120, -100, 240, 200, 18), 'rgba(30,20,6,0.95)', M.gold2, 4); checkMark(0, 0, 1.4, seg(u, wt('n6', 17) + 0.2, wt('n6', 18) + 0.3)); } });
  bigText('WALK THE ROOM', W / 2, 330, 96, '#FFFFFF', kin('n6', 4, 0.1, 0.25) * (1 - seg(u, wt('n6', 10) - 0.2, wt('n6', 10))));
  bigText('THE TOUGHEST QUESTION?', W / 2, 330, 72, '#FF8A70', kin('n6', 10, 0.1, 0.25) * (1 - seg(u, wt('n6', 17) - 0.2, wt('n6', 17))));
  bigText('ANSWER IT NOW', W / 2, 330, 104, M.gold2, kin('n6', 17, 0.1, 0.25));
};
DRAW.sc8 = (t, d) => { // the chapter's last line
  const u = lt('n7');
  study(t + 4, d, { dawn: 0.45, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1150 }, extra: [{ z: 0.7, draw: () => thinker(820, 1220, 0.9, t) }] });
  chipAt('The Prince · end of Chapter XIV', 300, seg(u, 0.1, 0.4) * (1 - seg(GT, lineT('q2') - 0.4, lineT('q2') - 0.1)));
  if (GT >= lineT('q2') - 0.5) quoteCard2('q2', 0, '…never in peaceful times stand idle…', ['— The Prince, Ch. 14 (tr. Marriott)'], ['never', 'peaceful', 'idle'], { size: 86, cy: 760, in: -0.3 });
};
// ---------- worry vs preparation ----------
DRAW.sc9 = (t, d) => {
  const u = lt('n8'); const kL = seg(u, wt('n8', 3) - 0.2, wt('n8', 3) + 0.2), kF = seg(u, wt('n8', 8) - 0.1, wt('n8', 8) + 0.5), kR = seg(u, wt('n8', 9) - 0.2, wt('n8', 9) + 0.2), kA = seg(u, wt('n8', 14) - 0.2, wt('n8', 14) + 0.6);
  const camz = lerp(1.0, 1.05, ease(t / d));
  // left: worry (cold)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  fullFill(grad(0, H, '#0C1624', '#04060A')); glow(270, 900, 500, '#3A5A8A', 0.4);
  withT(270, 1000, camz, 0, () => { person(0, 420, 0.9, { col: '#05070C', rim: lerpC('#8FB0FF', '#DDEEFF', kF), rimA: 0.8 });
    for (let i = 0; i < 6; i++) { const a = t * (1.6 - kF * 1.4) + i * 1.047; qMark(Math.cos(a) * 200, -120 + Math.sin(a) * 90, 70, '#8FB0FF', 0.4 + 0.5 * kL); }
    if (kF > 0) alpha(kF * 0.7, () => { P(rr(-150, -260, 300, 700, 40), 'rgba(170,210,255,0.22)', 'rgba(220,240,255,0.8)', 4); for (let i = 0; i < 6; i++) line(-120 + i * 50, -230, -100 + i * 40, -150, 'rgba(255,255,255,0.5)', 3); }); });
  ctx.restore();
  // right: preparation (warm)
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  fullFill(grad(0, H, '#2A1608', '#0A0604')); glow(810, 900, 500, '#FFB060', 0.25 + 0.3 * kR);
  withT(810, 1000, camz, 0, () => { person(0, 420, 0.9, { col: '#0A0604', rim: M.gold2, rimA: 0.4 + 0.5 * kR, f: -1 });
    for (let i = 0; i < 3; i++) { const y = -200 + i * 130, kk = clamp(kA * 3 - i); alpha(kR, () => { if (kk < 0.5) qMark(-150 + 0, y, 80, '#FFD890', 1 - kk * 2); else checkMark(-150, y, 0.9, (kk - 0.5) * 2); }); } });
  ctx.restore();
  line(W / 2, 0, W / 2, H, 'rgba(246,210,122,0.85)', 4);
  bigText('WORRY', 270, 380, 86, '#9FC4E8', kL); bigText('FREEZES', 270, 480, 60, '#DDEEFF', kF, 'Oswald', 700);
  bigText('PREPARE', 810, 380, 86, M.gold2, kR); bigText('ANSWERS', 810, 480, 60, '#FFE2A0', kA, 'Oswald', 700);
  bigText("THIS ISN'T WORRY", W / 2, 260, 70, '#FFFFFF', seg(u, 0, 0.2) * (1 - kL));
};
// ---------- the action: a ten-minute dusk walk, three what-ifs ----------
DRAW.sc10 = (t, d) => {
  const u = lt('n9'); const kT = seg(u, wt('n9', 4) - 0.1, wt('n9', 21) + 0.4), k3 = seg(u, wt('n9', 7) - 0.15, wt('n9', 7) + 0.2), kAn = seg(u, wt('n9', 15) - 0.1, wt('n9', 18) + 0.2), kH = seg(u, wt('n9', 20) - 0.2, wt('n9', 21) + 0.3);
  hillsSet(t + 20, d, { dusk: 0.75, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1150 }, mid: [
    { z: 0.55, draw: () => {
      // house with a lit window at the end of the path
      withT(pathX(0.05) + 120, pathY(0.05) + 4, 0.8, 0, () => { P(poly([-90, 0, -90, -110, 0, -180, 90, -110, 90, 0]), '#0A080C', null); P(rr(-30, -90, 60, 60, 4), lerpC('#3A2A20', '#FFD27A', kH), null); glow(0, -60, 180, '#FFC060', 0.6 * kH); });
      [[210, 1250, 0.75], [880, 1210, 0.72], [600, 1110, 0.55]].forEach(([x, y, s], i) => { const ki = clamp(k3 * 3 - i), ka = clamp(kAn * 3 - i);
        if (ki <= 0) return; withT(x, y, s * back(ki), 0, () => { line(0, 0, 0, -220, '#120C08', 14); P(rr(-80, -320, 160, 110, 12), ka > 0.5 ? 'rgba(40,26,6,0.95)' : 'rgba(26,10,8,0.95)', ka > 0.5 ? M.gold2 : '#FF8A70', 4);
          if (ka < 0.5) qMark(0, -266, 90, '#FFB09A', 1 - ka * 2); else checkMark(0, -266, 1, (ka - 0.5) * 2); }); });
      const p = lerp(0.95, 0.12, ease(kT)); person(pathX(p), pathY(p), 0.35 + p * 0.65, { rim: M.gold2, rimA: 0.8, f: -1 });
    } },
  ] });
  // 10-minute ring
  const kr = kin('n9', 4, 0.15, 0.3); if (kr > 0) withT(W / 2, 600, back(kr), 0, () => { P(circ(0, 0, 130), 'rgba(10,6,8,0.75)', null); ctx.save(); ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(0, 0, 112, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = M.gold2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 112, -1.571, -1.571 + 6.283 * (1 - kT * 0.999)); ctx.stroke(); ctx.restore();
    const left = Math.max(0, 600 * (1 - kT)); txt(`${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`, 0, 6, 64, '#FFF3E0', 'Oswald', 700); });
  bigText('TODAY', W / 2, 330, 96, '#FFFFFF', kin('n9', 1, 0.1, 0.25) * (1 - seg(u, wt('n9', 7) - 0.3, wt('n9', 7) - 0.1)));
  bigText('3 WHAT-IFS', W / 2, 330, 104, M.gold2, kin('n9', 7, 0.1, 0.25) * (1 - seg(u, wt('n9', 15) - 0.3, wt('n9', 15) - 0.1)));
  bigText('ANSWER EACH ONE', W / 2, 330, 88, M.gold2, kin('n9', 15, 0.1, 0.25));
};
DRAW.sc11 = (t, d) => { // comment question
  const u = lt('n10');
  hillsSet(t + 26, d, { dusk: 0.9, ghost: 0.55, cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, py: 0, cy: 1000 }, mid: [
    { z: 0.62, draw: () => walker(560, 1640, 0.95, t, { walk: 0, helm: true, point: 1, rim: '#FFC870' }) }] });
  bigText('WHICH WHAT-IF', W / 2, 330, 100, '#FFFFFF', seg(u, 0, 0.2));
  bigText('ARE YOU AVOIDING?', W / 2, 450, 76, M.gold2, kin('n10', 4, 0.1, 0.25));
  const kc = back(seg(u, wt('n10', 9) - 0.05, wt('n10', 10) + 0.2)); if (kc > 0) withT(W / 2, 640, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc12 = (t, d) => { // end card on the hills at dusk
  hillsSet(t + 30, d, { dusk: 0.7, cam: { zoom: 1.12, px: 0, py: 0, cy: 1100 } });
  ctx.fillStyle = 'rgba(3,3,8,0.6)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('prepare on the calm days', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc12') { watermark(T); captions(); }
}
function drawCover() {
  GT = LINES.h1.start + 3.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  hillsSet(2.0, 4, { ghost: 1, cam: { zoom: 1.1, px: 10, py: 0, cy: 1150 }, mid: [
    { z: 0.62, draw: () => { walker(240, 1560, 0.78, 1, { walk: 0, hair: true, rimA: 0.6, cloak: '#1A1410' }); walker(360, 1610, 0.84, 1, { walk: 0, hair: true, rimA: 0.6, cloak: '#141018' }); walker(560, 1660, 0.95, 1, { walk: 0, helm: true, point: 1, rim: M.gold2 }); } }] });
  ctx.filter = 'none'; vign(0.5); glow(W / 2, 520, 700, '#000', 0.5);
  withT(W / 2, 250, 1, 0, () => { ctx.font = '700 54px Oswald'; const s = 'MACHIAVELLI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -44, w, 88, 44), 'rgba(110,14,14,0.92)', M.gold2, 4); txt(s, 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('WHAT IF…?', W / 2, 420, 140, '#FFFFFF', 1);
  bigText('THE CALM-DAY RULE', W / 2, 580, 78, M.gold2, 1);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(980, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 918, 48, 124, 124); ctx.restore();
  bigText('The Prince · Ch. 14', W / 2, 700, 64, M.parch, 1, 'CrimsonText', 700);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
