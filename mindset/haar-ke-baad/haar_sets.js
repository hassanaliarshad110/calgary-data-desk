// ===== "After a Defeat: Rebuild or Fly Home?" — new sets and figures (Allia river, burning Rome + Capitol, Veii camp,
// rebuilding Rome, crossroads, prison window, plain + mountains, closed café, desert ruin with owls, falcon, falconer's arm)
const HB = { ember: '#FF7A2A', ember2: '#FFB45A', smoke: '#2A1A16', stone: '#3A2E2A', stone2: '#6A5646', sky: '#1A0C0A', moonB: '#BFD8F0', owlEye: '#FFC23A', falcon: '#0B0A0E' };
const CITE_D229 = '— Discourses on Livy, Book II, Ch. 29 (tr. N. H. Thomson)';
const CITE_LIVY = '— Livy, quoted in Discourses on Livy, Book II, Ch. 29 (tr. Thomson)';
const CITE_DED = '— The Prince, Dedication (tr. W. K. Marriott)';
const CITE_M2 = '— Masnavi, Book II (tr. R. A. Nicholson)';
const CITE_M1 = '— Masnavi, Book I (tr. R. A. Nicholson)';
const CITE_FAL = '— the falcon, in Rumi’s Masnavi, Book II (tr. Nicholson)';
const QH1 = 'So far does Fortune darken men’s minds when she would not have her ascendency gainsaid.';
const QH2 = '…causing Camillus to be banished, but not put to death; suffering Rome to be taken, but not the Capitol…';
const QH4 = '…they must never lose heart… they have always room for hope, and ought never to abandon it, whatsoever befalls…';
const QH5A = '…how unmeritedly I suffer a great and continued malignity of fortune.';
const QH5 = '…just as those who draw landscapes place themselves below in the plain to contemplate the nature of the mountains…';
const QH6 = '…I am not settling (here): I am going home.';
const QH7 = 'This ruin is a thriving abode in your eyes; for me, however, the King’s fore-arm is the place whither one returns.';
const QH8 = 'Go not to the neighbourhood of despair: there are hopes. Go not in the direction of darkness: there are suns.';
const TEALQ = { mark: '#1E6F78', goldCol: '#14505A' };

// ---------- figures
function spearman(x, y, s, t, seed, o = {}) { withT(x, y + Math.sin(t * 3 + seed) * 3, s, 0, () => { const c = o.col || '#050303';
  P(ell(0, -170, 20, 22), c, null); P(rr(-26, -148, 52, 100, 14), c, null); line(-10, -50, -14, 0, c, 14); line(10, -50, 14, 0, c, 14);
  line(30, -20, 40 + Math.sin(seed) * 6, -300, '#140A06', 5); P(poly([40 + Math.sin(seed) * 6, -300, 32, -270, 48, -270]), o.tip || 'rgba(255,170,90,0.9)', null);
  if (o.shield !== false) P(ell(-26, -100, 26, 40), c, 'rgba(255,140,60,0.35)', 3); }); }
function runner(x, y, s, t, seed, o = {}) { withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); const ph = t * 9 + seed, a = Math.sin(ph); const c = o.col || '#040203';
  withT(0, 0, 1, 0.25, () => { P(ell(10, -176, 19, 21), c, null); P(rr(-22, -150, 44, 96, 14), c, null); });
  line(0, -56, -30 * a, -6, c, 15); line(0, -56, 30 * a, -4, c, 15); line(6, -130, 40 * a + 16, -90, c, 11); line(6, -130, -36 * a, -100, c, 11);
  if (o.rim) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.strokeRect(-22, -150, 44, 96); ctx.restore(); } }); }
function droppedShield(x, y, s, rot) { withT(x, y, s, rot, () => { P(rr(-60, -24, 120, 48, 10), grad(-24, 24, '#5A1010', '#2A0606'), '#1A0404', 3); P(circ(0, 0, 10), '#8A6A2A', null); }); }
function owl(x, y, s, t, o = {}) { withT(x, y + (o.bob ? Math.sin(t * 6 + x) * 6 : 0), s, (o.tilt || 0) + Math.sin(t * 0.7 + x) * 0.04, () => {
  const c = o.col || '#06070C', puff = o.puff || 0;
  const b = new Path2D(); b.moveTo(0, -150 - puff * 20); b.bezierCurveTo(70 + puff * 20, -150, 80 + puff * 30, -40, 52, 0); b.lineTo(-52, 0); b.bezierCurveTo(-80 - puff * 30, -40, -70 - puff * 20, -150, 0, -150 - puff * 20); P(b, c, null);
  P(poly([-46, -140, -36, -186, -18, -146]), c, null); P(poly([46, -140, 36, -186, 18, -146]), c, null);
  if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.5; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.stroke(b); ctx.restore(); }
  const ey = -108, blink = (Math.sin(t * 1.3 + x * 0.01) > 0.985) ? 0.15 : 1, eg = o.eye ?? 1;
  for (const sx of [-24, 24]) { glow(sx, ey, 46, HB.owlEye, 0.35 * eg); P(ell(sx, ey, 17, 17 * blink), `rgba(255,${190 + 40 * eg},60,${0.35 + 0.65 * eg})`, null); P(ell(sx + (o.look || 0) * 5, ey, 6, 7 * blink), '#120800', null); }
  P(poly([-7, -90, 7, -90, 0, -74]), '#3A2A10', null);
  if (o.angry) { line(-40, ey - 26, -10, ey - 16, c, 8); line(40, ey - 26, 10, ey - 16, c, 8); }
  for (let i = 0; i < 3; i++) line(-20 + i * 20, -38, -14 + i * 20, -20, 'rgba(120,140,180,0.25)', 3); }); }
// falcon: o.fly 0 perched .. 1 wings spread; o.rim gold rim
function falcon(x, y, s, t, o = {}) { withT(x, y, s * (o.f || 1), o.rot || 0, () => { if (o.f && o.f < 0) ctx.scale(-1, 1);
  const c = o.col || HB.falcon, fly = o.fly ?? 0, fl = Math.sin(t * (o.speed || 7)) * fly;
  if (o.glow) glow(0, -60, 260, M.gold2, 0.25 * o.glow);
  // wings
  for (const sd of [-1, 1]) { const w = new Path2D(); const tipX = sd * lerp(40, 260, fly), tipY = lerp(-30, -140 + fl * 120, fly);
    w.moveTo(sd * 10, -80); w.quadraticCurveTo(sd * lerp(30, 150, fly), lerp(-90, -170 + fl * 60, fly), tipX, tipY); w.quadraticCurveTo(sd * lerp(36, 150, fly), lerp(-10, -70 + fl * 40, fly), sd * 20, -30); w.closePath(); P(w, c, null);
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.7; ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.stroke(w); ctx.restore(); }
    if (o.torn && sd > 0) for (let i = 0; i < 3; i++) P(poly([tipX - i * 30, tipY + 10 + i * 6, tipX - i * 30 - 14, tipY + 30 + i * 6, tipX - i * 30 + 10, tipY + 28]), '#000', null); }
  const b = new Path2D(); b.moveTo(0, -130); b.bezierCurveTo(34, -120, 36, -60, 22, -10); b.lineTo(30, 40); b.lineTo(0, 30); b.lineTo(-30, 40); b.lineTo(-22, -10); b.bezierCurveTo(-36, -60, -34, -120, 0, -130); P(b, c, null);
  P(ell(0, -138, 20, 18), c, null); P(poly([14, -142, 34, -134, 16, -126]), '#C9962E', null); P(circ(8, -142, 4), o.eye || '#FFE2A0', null);
  if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.7; ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.stroke(b); ctx.restore(); }
  if (fly < 0.3) { line(-8, 30, -10, 50, '#C9962E', 4); line(8, 30, 10, 50, '#C9962E', 4); } }); }
function feathers(x, y, u, n, k) { if (k <= 0) return; for (let i = 0; i < n; i++) { const a = rnd(i * 3.1) * 6.283, r = (40 + rnd(i * 5) * 220) * easeOut(u), yy = y + Math.sin(a) * r * 0.6 + u * 90 * rnd(i);
  withT(x + Math.cos(a) * r, yy, 1, a + u * 3, () => alpha(k * (1 - seg(u, 0.6, 1.4)), () => P(ell(0, 0, 18, 5), i % 3 ? '#14121A' : '#3A3440', null))); } }
// falconer's gloved fist with a royal sleeve running off to the right (the King's arm); golden light. Fist top = perch point (0,-62*s)
function kingArm(x, y, s, t, k = 1) { if (k <= 0) return; withT(x, y, s, 0, () => alpha(k, () => { glow(0, -40, 380, M.gold2, 0.35); glow(0, -40, 140, '#FFF3DC', 0.28);
  const sl = new Path2D(); sl.moveTo(70, -70); sl.quadraticCurveTo(500, -120, 1300, -150); sl.lineTo(1300, 190); sl.quadraticCurveTo(500, 150, 70, 80); sl.closePath(); P(sl, grad(-120, 190, '#5A1010', '#1A0404'), null);
  for (let i = 0; i < 5; i++) line(200 + i * 200, -90 - i * 8, 260 + i * 200, 150 + i * 6, 'rgba(0,0,0,0.35)', 6);
  P(new Path2D('M60 -80 L120 -86 L120 96 L60 90 Z'), grad(-86, 96, '#F6D27A', '#9A6A10'), null); for (let i = 0; i < 4; i++) P(circ(90, -50 + i * 40, 6), '#FFF3DC', null);
  const g = new Path2D(); g.moveTo(-70, -60); g.quadraticCurveTo(-120, -62, -118, 0); g.quadraticCurveTo(-116, 60, -60, 72); g.lineTo(70, 76); g.lineTo(70, -66); g.closePath(); P(g, grad(-66, 76, '#6A4424', '#2A160A'), '#C9962E', 3);
  for (let i = 0; i < 3; i++) line(-108 + i * 4, -30 + i * 34, -70, -30 + i * 34, 'rgba(0,0,0,0.5)', 4);
  P(rr(-90, -78, 130, 26, 12), '#7A5230', '#C9962E', 2); })); }
function perch(x, y, s) { return [x - 30 * s, y - 78 * s]; }
// ---------- sets
// Allia: dusk battlefield; o.gauls 0..1 arrive on ridge; o.flee 0..1 Romans run; o.camp shows camp w/o trench; o.thin spreads lines
function alliaSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 24, 0, H * 0.62); const hy = PT ? H * 0.52 : H * 0.56, ry = PT ? H * 0.62 : H * 0.68, gy = PT ? H * 0.74 : H * 0.84;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, hy, '#120608', '#7A2A12')); glow(W * 0.62, hy, W * 0.55, '#FF7A2A', 0.35); glow(W * 0.62, hy - 30, 140, '#FFD27A', 0.5);
      for (let i = 0; i < 6; i++) P(ell(W * (i / 5) + Math.sin(t * 0.2 + i) * 40, hy * (0.25 + 0.1 * (i % 3)), 300, 40), 'rgba(40,14,10,0.5)', null); } },
    { z: 0.1, haze: 0.05, draw: () => { const p = new Path2D(); p.moveTo(-300, hy + 10); for (let i = 0; i <= 14; i++) p.lineTo(-300 + i * (W + 600) / 14, hy - 40 - rnd(i * 2.3) * 70); p.lineTo(W + 300, H); p.lineTo(-300, H); p.closePath(); P(p, '#1E0A08', null);
      const g = o.gauls ?? 0; if (g > 0) for (let i = 0; i < (PT ? 26 : 44); i++) { const x = -200 + i * (W + 400) / (PT ? 26 : 44); spearman(x, hy - 30 - rnd(i * 2.3) * 40 + (1 - g) * 120, 0.32, t, i, { col: '#0A0303', tip: `rgba(255,190,110,${0.9 * g})` }); }
      haze(hy - 120, hy + 40, '255,120,60', 0.2); } },
    { z: 0.3, draw: () => { P(rr(-300, hy + 30, W + 600, H, 0), grad(hy, H, '#2A100A', '#0A0403'), null);
      // the river Allia
      ctx.save(); const rv = new Path2D(); rv.moveTo(-300, ry - 18); for (let x = -300; x <= W + 300; x += 40) rv.lineTo(x, ry - 18 + Math.sin(x * 0.004) * 16); for (let x = W + 300; x >= -300; x -= 40) rv.lineTo(x, ry + 22 + Math.sin(x * 0.004) * 16); rv.closePath();
      P(rv, grad(ry - 20, ry + 20, '#C8582A', '#3A140A'), null); ctx.clip(rv); for (let i = 0; i < 18; i++) line(rnd(i) * W + Math.sin(t + i) * 30, ry - 6 + rnd(i * 3) * 18, rnd(i) * W + 80 + Math.sin(t + i) * 30, ry - 6 + rnd(i * 3) * 18, 'rgba(255,210,150,0.4)', 2); ctx.restore();
      if (o.label) serifLabel('the river Allia', W * 0.78, ry + 50, PT ? 40 : 34, '#FFD9B0', o.label, true);
      if (o.camp) { for (let i = 0; i < 5; i++) tent(W * (0.16 + i * 0.16), gy - 60, PT ? 0.55 : 0.5, 1, { col: '#2A0E0A' }); if (o.noTrench) { alpha(o.noTrench, () => { ctx.save(); ctx.setLineDash([14, 14]); ctx.strokeStyle = 'rgba(255,220,160,0.6)'; ctx.lineWidth = 4; ctx.strokeRect(W * 0.08, gy - 150, W * 0.84, 130); ctx.restore(); serifLabel('no trench · no fence', W / 2, gy - 175, PT ? 44 : 40, '#FFE2A0', 1, true); }); } } } },
    { z: 0.55, draw: () => { const fl = o.flee ?? 0, n = PT ? 6 : 9, spread = 1 + (o.thin || 0) * 0.9;
      if (o.line !== false) for (let i = 0; i < n; i++) { const bx = W / 2 + (i - (n - 1) / 2) * (PT ? 150 : 170) * spread;
        if (fl < 0.05) withT(bx, gy + 20, PT ? 0.62 : 0.58, 0, () => scutum(0, 0, 1, {}));
        else { const u = fl; runner(bx + (i % 2 ? 1 : -1) * 60 * u - (i % 3) * 30, gy + 30 + 40 * u, (PT ? 0.8 : 0.72) * (1 + 0.4 * u), t + i, i, { f: i % 3 === 0 ? -1 : 1, col: '#050203', rim: '#FF9A5A' }); droppedShield(bx - 40, gy + 50, PT ? 0.7 : 0.6, 0.3 + i); } }
      if (o.mid) o.mid(gy); } },
    { z: 0.95, blur: 4, draw: () => { for (let i = 0; i < 6; i++) P(ell(i * W / 5, H + 40, 260, 120), '#050202', null); if (o.near) o.near(); } },
  ], cam);
  dust(t, 50, [0, 0, W, H], '255,170,110', 7);
}
// Rome on its hills at night: o.fire 0..1 burning lower city; o.capitol glow; o.refugees 0..1 streaming uphill; o.gate open
function romeHills(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.08, 20, 0, H * 0.6); const hy = PT ? H * 0.6 : H * 0.66; const cx = PT ? W * 0.6 : W * 0.62, fire = o.fire ?? 0, cap = o.capitol ?? 1;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#08040A', lerpC('#141020', '#3A120A', fire))); starsT(t, 80, hy * 0.6, 4); if (fire > 0) glow(W * 0.4, hy, W * 0.6, '#FF6A2A', 0.35 * fire);
      for (let i = 0; i < 5 * fire; i++) { const sx = W * (0.15 + i * 0.16), yy = hy - 100 - ((t * 40 + i * 70) % 500); P(ell(sx + Math.sin(t * 0.5 + i) * 50, yy, 140, 60), `rgba(30,16,14,${0.5 * fire})`, null); } } },
    { z: 0.15, draw: () => { // Capitoline hill with citadel
      const hp = new Path2D(); hp.moveTo(cx - (PT ? 520 : 520), hy + 60); hp.quadraticCurveTo(cx - 200, hy - (PT ? 380 : 300), cx, hy - (PT ? 400 : 320)); hp.quadraticCurveTo(cx + 220, hy - (PT ? 380 : 300), cx + (PT ? 520 : 560), hy + 60); hp.closePath(); P(hp, '#0C0806', null);
      const ty = hy - (PT ? 400 : 320); glow(cx, ty - 40, 320, M.gold2, 0.35 * cap); for (let i = -3; i <= 3; i++) P(rr(cx + i * 46 - 18, ty - 90 - (i % 2 ? 0 : 30), 36, 100 + (i % 2 ? 0 : 30), 2), '#140C08', `rgba(246,210,122,${0.6 * cap})`, 2);
      P(rr(cx - 170, ty - 10, 340, 30, 2), '#140C08', `rgba(246,210,122,${0.6 * cap})`, 2); for (let i = 0; i < 6; i++) P(rr(cx - 140 + i * 52, ty - 60, 10, 14, 2), `rgba(255,220,140,${0.8 * cap})`, null);
      if (o.label) serifLabel('the Capitol', cx, ty - 150, PT ? 46 : 40, '#FFE2A0', o.label, true);
      if ((o.refugees ?? 0) > 0) for (let i = 0; i < 14; i++) { const u = ((t * 0.12 + i / 14) % 1) * o.refugees; const px = lerp(cx - 480, cx - 40, u), py = lerp(hy + 40, ty + 20, Math.pow(u, 0.8)); walker(px, py, 0.16, t * 2, i, { col: '#050302' }); } } },
    { z: 0.38, draw: () => { // lower city roofs, burning
      for (let i = 0; i < 22; i++) { const bx = -150 + i * (W + 300) / 21, bh = 60 + rnd(i * 2.1) * 110, bw = 90 + rnd(i * 3.7) * 60; P(rr(bx - bw / 2, hy - bh + 60, bw, bh + 300, 2), i % 2 ? '#0A0605' : '#0E0806', null); P(poly([bx - bw / 2 - 10, hy - bh + 62, bx, hy - bh + 20, bx + bw / 2 + 10, hy - bh + 62]), '#120806', null);
        if (fire > 0 && rnd(i * 5) < 0.75) { const fh = (50 + 40 * Math.sin(t * 7 + i)) * fire; glow(bx, hy - bh + 40, 120, '#FF6A2A', 0.5 * fire); P(new Path2D(`M${bx - 30} ${hy - bh + 50} Q${bx - 20} ${hy - bh - fh * 0.5} ${bx} ${hy - bh - fh} Q${bx + 20} ${hy - bh - fh * 0.5} ${bx + 30} ${hy - bh + 50} Z`), '#FF8A3A', null); }
        else if (rnd(i * 7) > 0.5) P(rr(bx - 8, hy - bh + 90, 16, 20, 3), 'rgba(255,190,110,0.5)', null); }
      if (o.gate) { const gx = PT ? W * 0.18 : W * 0.16; P(rr(gx - 110, hy - 140, 220, 260, 4), '#0A0605', null); const op = o.gate; P(rr(gx - 60, hy - 60, 120 * (1 - op * 0.7), 180, 2), '#2A1A0A', null); glow(gx, hy + 20, 140, '#FFB45A', 0.25 * op); if (o.gateLabel) serifLabel('gates left open', gx, hy - 180, PT ? 40 : 36, '#FFD9B0', o.gateLabel, true); }
      haze(hy - 60, hy + 140, '255,120,60', 0.15 * fire); } },
    { z: 0.8, draw: () => { P(rr(-300, hy + 160, W + 600, H, 0), '#030202', null); if (fire > 0) for (let i = 0; i < 30; i++) { const ex = rnd(i * 3) * W, ey = H - ((t * (40 + rnd(i) * 60) + rnd(i * 2) * H) % H); P(circ(ex + Math.sin(t + i) * 20, ey, 2 + rnd(i) * 2), `rgba(255,${140 + rnd(i) * 80},60,${0.7 * fire})`, null); } if (o.near) o.near(hy); } },
  ], cam); }
// Veii camp at night: tents, fires, gathering soldiers; o.camillus 0..1 robed figure arriving with torch
function veiiCamp(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 22, 0, H * 0.6); const gy = PT ? H * 0.68 : H * 0.8;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, gy, '#05060E', '#1A1424')); starsT(t, 120, gy * 0.7, 8); moon(PT ? W * 0.78 : W * 0.82, PT ? H * 0.14 : H * 0.18, PT ? 60 : 52, t); } },
    { z: 0.12, haze: 0.06, draw: () => { // Veii walls on a far rise
      const wy = gy - (PT ? 260 : 200); P(poly([-200, gy, W * 0.15, wy + 40, W * 0.55, wy, W + 200, wy + 60, W + 200, gy]), '#141424', null);
      for (let i = 0; i < 8; i++) P(rr(W * 0.22 + i * 90, wy - 50 - (i % 3) * 16, 70, 70 + (i % 3) * 16, 2), '#1C1C30', 'rgba(180,190,240,0.3)', 2); if (o.label) serifLabel('Veii', W * 0.5, wy - 110, PT ? 48 : 42, '#DCE6FF', o.label, true); } },
    { z: 0.4, draw: () => { P(rr(-300, gy - 20, W + 600, H, 0), grad(gy, H, '#120C10', '#040306'), null);
      const n = PT ? 4 : 6; for (let i = 0; i < n; i++) { const tx = W * (i + 0.5) / n + (i % 2 ? 30 : -30); tent(tx, gy + 10 - (i % 2) * 20, PT ? 0.75 : 0.7, 1, { col: '#1A0C0A' }); campfire(tx + 120, gy + 40, PT ? 0.8 : 0.7, t + i, 1); }
      const g = o.gather ?? 0.5; for (let i = 0; i < (PT ? 10 : 16); i++) { const x = W * (0.08 + 0.84 * rnd(i * 2.2)), y = gy + 80 + rnd(i * 4.1) * (PT ? 160 : 90); withT(lerp(x, W * 0.5 + (x - W * 0.5) * 0.45, g), y, 1, 0, () => walker(0, 0, PT ? 0.5 : 0.42, t * 0.3, i, { col: '#030204', rim: '#FF9A5A', rimA: 0.4 })); } } },
    { z: 0.75, draw: () => { const ck = o.camillus ?? 0; if (ck > 0) { const x = lerp(W + 200, W * (PT ? 0.7 : 0.74), ease(ck)), y = H + (PT ? 60 : 40); glow(x - 60, y - 520, 260, '#FFB45A', 0.4 * ck); robed(x, y, PT ? 1.25 : 1.05, { col: '#050305', rim: M.gold2, rimA: 0.8, capCol: '#5A1010' });
        withT(x - 150, y - 420, 1, 0, () => { line(0, 0, 0, 220, '#2A1A0A', 8); P(new Path2D(`M-14 0 Q-20 -40 0 ${-70 - 10 * Math.sin(t * 9)} Q20 -40 14 0 Z`), '#FFB45A', null); glow(0, -30, 120 * flick(t), '#FFB45A', 0.5); }); } if (o.near) o.near(gy); } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,200,150', 11); }
// rebuilding Rome: ash ground, half walls rising; o.build 0..1; o.sign 0..1 glowing signpost to Veii; o.crowd
function rebuildSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 18, 0, H * 0.6); const gy = PT ? H * 0.7 : H * 0.82; const b = o.build ?? 0;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, gy, '#1A1012', lerpC('#3A2418', '#B8723A', b * 0.7))); glow(W * 0.5, gy, W * 0.6, '#FFB45A', 0.15 + 0.25 * b); for (let i = 0; i < 4; i++) P(ell(W * (0.1 + i * 0.27), gy - 300 - (i % 2) * 80 - t * 6, 220, 50), 'rgba(30,20,20,0.35)', null); } },
    { z: 0.15, draw: () => { // ruined columns / broken arches
      for (let i = 0; i < 6; i++) { const x = W * (0.06 + i * 0.18), h = 200 + rnd(i * 3) * 220; P(rr(x - 26, gy - h, 52, h, 3), '#1A1210', null); P(poly([x - 30, gy - h, x + 30, gy - h - 20 + rnd(i) * 30, x + 30, gy - h + 10]), '#1A1210', null); } } },
    { z: 0.4, draw: () => { P(rr(-300, gy, W + 600, H, 0), grad(gy, H, '#1A100C', '#050302'), null);
      brickWall(PT ? W * 0.08 : W * 0.12, gy - (PT ? 420 : 340), PT ? W * 0.84 : W * 0.76, PT ? 420 : 340, b, { bw: PT ? 80 : 90, bh: PT ? 36 : 40 });
      if ((o.sign ?? 0) > 0) { const sx = PT ? W * 0.82 : W * 0.86; alpha(o.sign, () => { line(sx, gy, sx, gy - 260, '#2A1A0A', 10); withT(sx + 40, gy - 230, 1, 0.05, () => { P(poly([-90, -34, 100, -34, 130, 0, 100, 34, -90, 34]), '#C9962E', '#5A3A12', 3); txt('VEII →', 10, 2, 36, '#2A1A0A', 'Oswald', 700); }); glow(sx + 40, gy - 230, 180, '#FFE2A0', 0.3); }); } } },
    { z: 0.75, draw: () => { if (o.camillus) { robed(PT ? W * 0.26 : W * 0.24, H + 50, PT ? 1.2 : 1.05, { col: '#040203', rim: M.gold2, rimA: 0.85 * o.camillus, capCol: '#5A1010' }); }
      const cr = o.crowd ?? 0; for (let i = 0; i < 9 * cr; i++) walker(W * (0.42 + i * 0.07), H + 10 + (i % 2) * 20, PT ? 0.8 : 0.7, 0, i, { col: '#030202', rim: '#FFB06A', rimA: 0.35 }); if (o.near) o.near(gy); } },
  ], cam); dust(t, 50, [0, 0, W, H], '230,200,170', 12); }
// fog over a desk (modern defeat): o.fog 0..1; o.kind 'exam'|'client'
function fogDesk(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 12, 0, H * 0.6); const dy = PT ? H * 0.66 : H * 0.74, fg = o.fog ?? 0;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0C1018', '#04060A')); windowSky(PT ? W * 0.5 : W * 0.72, PT ? H * 0.3 : H * 0.32, PT ? 560 : 460, PT ? 520 : 400, 0.1, t); glow(W * 0.36, dy - 60, 420, '#FFD9A0', 0.2); } },
    { z: 0.35, draw: () => { P(rr(-100, dy, W + 200, 40, 4), '#2A1A10', null); P(rr(-100, dy + 40, W + 200, H, 0), '#0E0806', null); bulb(PT ? W * 0.18 : W * 0.14, dy - 200, 1, 1);
      person(PT ? W * 0.62 : W * 0.4, dy + 60, PT ? 1.05 : 0.95, { col: '#05060A', rim: '#8FA8D8', rimA: 0.5, sit: true });
      if (o.kind === 'client') { withT(PT ? W * 0.32 : W * 0.62, dy - 10, PT ? 1.1 : 1, 0.05, () => { P(rr(-170, -110, 340, 220, 8), '#F2ECE0', null); txt('CONTRACT', 0, -70, 30, '#3A2A1A', 'Oswald', 700); line(-120, -20, 120, -20, '#AAA', 3); line(-120, 10, 90, 10, '#AAA', 3); txt('CANCELLED', 0, 60, 40, '#C0392B', 'Oswald', 700); }); }
      else { withT(PT ? W * 0.32 : W * 0.64, dy - 10, PT ? 1.1 : 1, -0.06, () => { P(rr(-150, -110, 300, 220, 6), '#F4EEDF', null); for (let i = 0; i < 5; i++) line(-110, -60 + i * 30, 90, -60 + i * 30, 'rgba(80,120,200,0.3)', 3); txt('F', 70, -30, 120, '#C0392B', 'Kalam', 700); }); } } },
    { z: 0.8, draw: () => { if (fg > 0) for (let i = 0; i < 8; i++) { const fx = ((t * (30 + i * 8) + i * 300) % (W + 800)) - 400, fy = H * (0.2 + 0.1 * i); P(ell(fx, fy, 520, 110), `rgba(150,160,180,${0.16 * fg})`, null); } if (o.near) o.near(dy); } },
  ], cam); }
// crossroads on a dark plain at night, untravelled paths with a lantern-bearer
function crossroads(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.08, 14, 0, H * 0.6); const hy = PT ? H * 0.48 : H * 0.5;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, hy, '#03050C', '#1A2236')); starsT(t, 160, hy, 12); glow(W * 0.62, hy, 420, '#F4EBCB', 0.25 * (o.dawn ?? 0.3)); } },
    { z: 0.2, draw: () => { P(rr(-300, hy, W + 600, H, 0), grad(hy, H, '#0C1016', '#020306'), null); const vx = W * 0.5;
      [[-0.9, 0.5], [-0.35, 0.8], [0.3, 1], [0.9, 0.6]].forEach(([dx, a], i) => { const p = new Path2D(); p.moveTo(vx - 60, H + 40); p.lineTo(vx + 60, H + 40); p.lineTo(vx + dx * W * 0.5 + 8, hy + 4); p.lineTo(vx + dx * W * 0.5 - 8, hy + 4); p.closePath(); P(p, `rgba(200,190,160,${0.12 * a})`, null); }); } },
    { z: 0.6, draw: () => { const wx = lerp(W * 0.44, W * 0.56, ease(t / d)), wy = PT ? H * 0.74 : H * 0.8; walker(wx, wy, PT ? 1.4 : 1.2, t * 0.6, 3, { col: '#020305', rim: '#FFD9A0', rimA: 0.5 }); lantern(wx + (PT ? 80 : 70), wy - (PT ? 190 : 160), PT ? 0.42 : 0.38, t, 60); if (o.near) o.near(); } },
  ], cam); dust(t, 40, [0, 0, W, H], '220,220,255', 13); }
// prison window: bars, moonlight shaft, seated silhouette
function cellSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 10, 0, H * 0.6);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0E0C10', '#040305')); for (let r = 0; r < 14; r++) for (let c = 0; c < 12; c++) P(rr(c * 170 + (r % 2) * 85 - 60, r * 80, 164, 74, 4), `rgba(${30 + rnd(r * 12 + c) * 14},${26 + rnd(r * 12 + c) * 10},${28},0.9)`, null);
      const wx = PT ? W * 0.5 : W * 0.66, wy = PT ? H * 0.26 : H * 0.26; P(rr(wx - 120, wy - 90, 240, 180, 4), grad(wy - 90, wy + 90, '#1A2A4A', '#4A6A9A'), null); for (let i = 0; i < 5; i++) line(wx - 100 + i * 50, wy - 90, wx - 100 + i * 50, wy + 90, '#050406', 12);
      beam(wx, wy, 220, PT ? wx : wx - 360, PT ? H * 0.72 : H * 0.9, 640, '170,200,255', 0.12); } },
    { z: 0.5, draw: () => { const sx = PT ? W * 0.5 : W * 0.4, sy = PT ? H * 0.74 : H * 0.88; person(sx, sy, PT ? 1.2 : 1.0, { col: '#030204', rim: '#9FB8E8', rimA: 0.5, sit: true }); if (o.near) o.near(); } },
  ], cam); dust(t, 30, [0, 0, W, H], '200,210,255', 14); }
// plain + mountains: painter with easel below; o.view 0..1 dotted sight lines reveal the whole mountain; o.summit shows a tiny figure in clouds on top
function plainView(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 18, 0, H * 0.62); const hy = PT ? H * 0.66 : H * 0.72, v = o.view ?? 0;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, hy, '#1A1830', '#C8784A')); glow(W * 0.5, hy, W * 0.5, '#FFB45A', 0.35); } },
    { z: 0.1, draw: () => { const mp = new Path2D(); mp.moveTo(-200, hy); mp.lineTo(W * 0.18, hy - (PT ? 520 : 400)); mp.lineTo(W * 0.3, hy - (PT ? 420 : 330)); mp.lineTo(W * 0.5, hy - (PT ? 820 : 600)); mp.lineTo(W * 0.68, hy - (PT ? 470 : 360)); mp.lineTo(W * 0.82, hy - (PT ? 560 : 430)); mp.lineTo(W + 200, hy); mp.closePath(); P(mp, grad(hy - 600, hy, '#2A1E34', '#120C18'), null);
      ctx.save(); ctx.clip(mp); glow(W * 0.42, hy - 500, 300, '#FFD9A0', 0.25); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * v; ctx.strokeStyle = '#FFD9A0'; ctx.lineWidth = 4; ctx.stroke(mp); ctx.restore();
      if (o.summit) { for (let i = 0; i < 5; i++) P(ell(W * 0.5 + (i - 2) * 120, hy - (PT ? 820 : 600) + 30 + (i % 2) * 20, 160, 50), 'rgba(230,220,240,0.75)', null); person(W * 0.5, hy - (PT ? 800 : 585), 0.18, { col: '#050305' }); } } },
    { z: 0.4, draw: () => { P(rr(-300, hy, W + 600, H, 0), grad(hy, H, '#2A1A12', '#0A0604'), null); for (let i = 0; i < 40; i++) line(rnd(i) * W, hy + 20 + rnd(i * 3) * (H - hy), rnd(i) * W + 30, hy + 14 + rnd(i * 3) * (H - hy), 'rgba(255,200,140,0.12)', 3);
      const px = PT ? W * 0.3 : W * 0.24, py = PT ? H * 0.86 : H * 0.92; robed(px, py, PT ? 0.7 : 0.55, { col: '#050304', rim: M.gold2, rimA: 0.7, capCol: '#7A1414' });
      withT(px + (PT ? 170 : 140), py, PT ? 0.9 : 0.75, 0, () => { line(-60, 0, 0, -260, '#2A1A0A', 7); line(60, 0, 0, -260, '#2A1A0A', 7); line(0, 0, 0, -240, '#2A1A0A', 6); P(rr(-90, -250, 180, 130, 3), '#E8DCC0', '#2A1A0A', 4); withT(0, -185, 0.18, 0, () => { P(poly([-400, 200, -150, -200, 0, -60, 150, -280, 400, 200]), '#5A4060', null); }); });
      if (v > 0) { ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = `rgba(255,226,160,${0.7 * v})`; ctx.lineWidth = 3; [[0.18, PT ? 520 : 400], [0.5, PT ? 820 : 600], [0.82, PT ? 560 : 430]].forEach(([fx, hh]) => { ctx.beginPath(); ctx.moveTo(px + 10, py - (PT ? 220 : 180)); ctx.lineTo(lerp(px, W * fx, v), lerp(py - 200, hy - hh, v)); ctx.stroke(); }); ctx.restore(); } } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,220,170', 15); }
// closed café at night: o.closed sign; o.notes 0..1 three sticky notes (Rent / Location / Cash)
function cafeClosed(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 14, 0, H * 0.6); const gy = PT ? H * 0.7 : H * 0.86;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#0A0C16', '#040408')); for (let i = 0; i < 9; i++) P(rr(-100 + i * 260, gy - 700 - rnd(i) * 200, 220, 900, 2), '#070810', null); } },
    { z: 0.35, draw: () => { P(rr(-200, gy, W + 400, H, 0), '#0C0A0C', null); withT(W / 2, gy, PT ? 1.25 : 1.1, 0, () => { shopfront(0, 0, 1, 'CAFÉ', 0.08, t, {}); withT(0, -200, 1, Math.sin(t * 1.5) * 0.05, () => { line(-40, -50, 0, -80, '#888', 2); line(40, -50, 0, -80, '#888', 2); P(rr(-90, -50, 180, 64, 6), '#F2ECE0', null); txt('CLOSED', 0, -18, 36, '#C0392B', 'Oswald', 700); }); }); } },
    { z: 0.7, draw: () => { const nk = o.notes ?? 0; ['RENT', 'LOCATION', 'CASH'].forEach((s, i) => { const k = clamp(nk * 3 - i); if (k <= 0) return; withT(W * (PT ? 0.24 + i * 0.26 : 0.2 + i * 0.3), PT ? H * 0.3 : H * 0.22, lerp(0.7, 1, back(k)), -0.05 + i * 0.05, () => alpha(k, () => { P(rr(-120, -60, 240, 120, 4), '#F6D27A', null); txt(s, 0, 4, PT ? 44 : 40, '#2A1A0A', 'Kalam', 700); })); }); if (o.near) o.near(); } },
  ], cam); }
// desert ruin under the moon with owls; o.owls 0..1 appear; o.attack 0..1; o.falcon {x,y,s,fly,...}; o.leave 0..1 falcon rises; o.armK 0..1 king's arm glow on horizon
function ruinSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 18, 0, H * 0.6); const gy = PT ? H * 0.75 : H * 0.8, ow = o.owls ?? 1, at = o.attack ?? 0;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, gy, R.sky0, R.sky2)); starsT(t, 170, gy * 0.8, 21); moon(PT ? W * 0.74 : W * 0.8, PT ? H * 0.14 : H * 0.18, PT ? 86 : 70, t); if (o.armK) kingArm(PT ? W * 0.72 : W * 0.8, PT ? H * 0.3 : H * 0.3, PT ? 0.6 : 0.5, t, o.armK); } },
    { z: 0.12, haze: 0.05, draw: () => { dunes(gy - 160, 40, '#0A1A34', 1.7, 'rgba(160,200,240,0.25)'); } },
    { z: 0.35, draw: () => { // the ruin: broken arches + fallen blocks
      const rx = PT ? W * 0.47 : W * 0.42, ry = gy + 10, sc = PT ? 1.3 : 1;
      withT(rx, ry, sc, 0, () => { P(rr(-560, -40, 1120, 80, 4), '#081226', null);
        for (let i = -2; i <= 2; i++) { const ax = i * 220, ah = 300 + (i % 2 ? 60 : 0) - Math.abs(i) * 30; P(rr(ax - 36, -ah, 72, ah, 3), '#0A1630', 'rgba(120,160,220,0.25)', 2);
          if (i < 2 && i !== 0) { const a = new Path2D(); a.moveTo(ax + 36, -ah + 40); a.quadraticCurveTo(ax + 110, -ah - 90, ax + 184, -ah + 40); a.lineTo(ax + 184, -ah + 80); a.quadraticCurveTo(ax + 110, -ah - 40, ax + 36, -ah + 80); a.closePath(); P(a, '#0A1630', null); } }
        P(poly([-460, -40, -380, -90, -300, -40]), '#0A1630', null); P(rr(300, -70, 130, 60, 4), '#0A1630', null); P(rr(-200, -60, 110, 50, 4), '#0A1630', null); glow(0, -100, 400, R.teal2, 0.1); }); } },
    { z: 0.55, draw: () => { const rx = PT ? W * 0.47 : W * 0.42, ry = gy + 10, sc = PT ? 1.3 : 1;
      if (ow > 0) { const spots = [[-440, -330], [-220, -350], [0, -300], [220, -390], [440, -330], [-300, -60], [330, -90]]; spots.forEach(([sx, sy], i) => { const k = clamp(ow * 7 - i); if (k <= 0) return;
          const lunge = at * (0.5 + 0.5 * Math.sin(t * 8 + i)) * 40; owl(rx + sx * sc + (o.falcon ? Math.sign((o.falcon.x ?? rx) - (rx + sx * sc)) * lunge : 0), ry + sy * sc + (1 - k) * 30, (PT ? 0.62 : 0.5) * (1 + at * 0.15), t, { rim: R.teal2, rimA: 0.4, eye: k, angry: at > 0.2, puff: at, look: o.falcon ? Math.sign((o.falcon.x ?? rx) - (rx + sx * sc)) : 0, bob: at > 0 }); }); }
      if (o.falcon) { const f = o.falcon; falcon(f.x, f.y, f.s || 1, t, f); if (at > 0) feathers(f.x, f.y - 80, (t * 0.7) % 1.4, 14, at); }
      if (o.mid) o.mid(gy); } },
    { z: 0.9, blur: PT ? 0 : 3, draw: () => { if (PT) { P(rr(-200, gy + 60, W + 400, H, 0), grad(gy + 60, H, '#0A1A34', '#02060F'), null); ripples(gy + 120, 9, 'rgba(160,200,240,0.14)', 2); P(rr(-40, gy - 120, 110, 900, 4), '#030814', 'rgba(120,160,220,0.3)', 3); P(poly([-40, gy - 120, 70, gy - 160, 70, gy - 110]), '#030814', null); withT(W * 0.8, H - 230, 1, 0.12, () => P(rr(-150, -70, 300, 140, 6), '#030814', 'rgba(120,160,220,0.3)', 3)); }
      P(dunePath(H - (PT ? 120 : 60), 30, 4.2), '#02060F', null); if (o.near) o.near(gy); } },
  ], cam); dust(t, 50, [0, 0, W, H], '190,220,255', 19); }
// two directions: a dark alley (despair) and a road toward rising suns (hopes); o.walk 0..1 walker heads toward suns
function twoRoads(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 12, 0, H * 0.6); const hy = PT ? H * 0.55 : H * 0.6, s1 = o.suns ?? 1;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, R.sky0, '#0A1A30')); starsT(t, 100, hy, 23); const sx = PT ? W * 0.68 : W * 0.72;
      for (let i = 0; i < 3; i++) { const k = clamp(s1 * 3 - i); if (k <= 0) continue; const x = sx + (i - 1) * (PT ? 150 : 170), y = hy - 40 - (i === 1 ? 70 : 0); glow(x, y, 240, '#FFD27A', 0.45 * k); P(circ(x, y, 40 * k), '#FFE9B0', null); } } },
    { z: 0.25, draw: () => { P(rr(-300, hy, W + 600, H, 0), grad(hy, H, '#081426', '#020408'), null);
      // dark alley left
      const ax = PT ? W * 0.22 : W * 0.24; P(rr(ax - 260, hy - 420, 170, 640, 2), '#0A1426', 'rgba(120,150,200,0.2)', 2); P(rr(ax + 90, hy - 380, 190, 600, 2), '#0A1426', 'rgba(120,150,200,0.2)', 2); P(poly([ax - 90, hy + 220, ax + 90, hy + 220, ax + 40, hy - 160, ax - 40, hy - 160]), 'rgba(0,0,0,0.6)', null);
      if (o.labels) { serifLabel('despair', ax, hy - 470, PT ? 48 : 42, '#8AA0C0', o.labels, true); serifLabel('hopes', PT ? W * 0.68 : W * 0.72, hy - 220, PT ? 48 : 42, '#FFE2A0', o.labels, true); }
      const rp = new Path2D(); const rx = PT ? W * 0.68 : W * 0.72; rp.moveTo(W * 0.42, H + 40); rp.lineTo(W * 0.72, H + 40); rp.lineTo(rx + 18, hy + 4); rp.lineTo(rx - 18, hy + 4); rp.closePath(); P(rp, 'rgba(255,220,160,0.16)', null); } },
    { z: 0.6, draw: () => { const w = o.walk ?? 0; const x = lerp(W * 0.5, PT ? W * 0.62 : W * 0.64, ease(w)), y = lerp(PT ? H * 0.84 : H * 0.9, PT ? H * 0.74 : H * 0.8, ease(w)); walker(x, y, (PT ? 1.0 : 0.8) * (1 - 0.3 * w), t * 0.8, 5, { col: '#020306', rim: '#FFD9A0', rimA: 0.5 }); if (o.near) o.near(); } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,226,160', 25); }
