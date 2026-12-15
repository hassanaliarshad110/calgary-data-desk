// ===== "Three Fish Saw the Same Danger. The Busiest One Died." — Rumi's Voice (Masnavi Book IV, Story V,
// "The Three Fishes", tr. E. H. Whinfield 1898). Evening Short, Dec 15 2026.
// New for this episode: a FISH silhouette rig (swim / dart / belly-up float, coloured rim per fate: gold = wise,
// teal = half wise, ember red = fool), an UNDERWATER set (moon shafts, caustics, bubbles, reed bed, shimmering
// surface), a LAKE SECTION set (sky above the waterline, bank, outflow to a running stream), a descending NET with
// lead weights, a desert CARAVAN led by a torch-bearer, a lone LAMPLESS wanderer with glowing footprints of a guide,
// a night OFFICE with three desks and a wall screen, and a winding moonlit STREAM in perspective.
const FF = { ink: '#02060B', gold: '#F6D27A', gold2: '#C9962E', teal: '#3FA7A8', teal2: '#7FE0DC', red: '#FF6A4A', red2: '#B3232E',
  w0: '#010A14', w1: '#06243A', w2: '#0E4A63', sand: '#0A1420', parch: '#EADBB8' };
const DRAW = {};

// ---------- fish rig: side view, facing right at f=1, ~340 px long at s=1, origin = body centre
function fish(x, y, s, t, o = {}) {
  const wf = o.wig ?? 3, w = Math.sin(t * wf * 2) * (o.wa ?? 14), belly = o.belly || 0;
  withT(x, y, s, (o.rot || 0) + belly * Math.PI, () => { if ((o.f ?? 1) === -1) ctx.scale(-1, 1);
    if (o.aura) glow(0, 0, 260, o.rim || FF.gold, o.aura);
    const parts = [];
    const b = new Path2D(); b.moveTo(160, 4); b.bezierCurveTo(130, -78, -40, -84, -112, -12 + w * 0.2); b.lineTo(-112, 12 + w * 0.2); b.bezierCurveTo(-40, 80, 128, 66, 160, 4); b.closePath(); parts.push(b);
    parts.push(poly([-104, w * 0.2, -196, -74 + w, -172, w * 0.6, -196, 74 + w]));                 // tail
    parts.push(poly([20, -66, -30, -112 + w * 0.2, -76, -48]));                                      // dorsal fin
    parts.push(poly([0, 52, -30, 92 + w * 0.3, -54, 44]));                                           // anal fin
    rimDraw(parts, o.rim || FF.teal2, o.rimA ?? 0.85, o.off || [4, -5], o.col || '#03070C');
    const pf = new Path2D(); pf.ellipse(52, 26, 36, 12, 0.6 + Math.sin(t * 6) * 0.25, 0, 6.2832); P(pf, 'rgba(255,255,255,0.06)', null);
    alpha(0.35 * (o.rimA ?? 0.85), () => { ctx.save(); ctx.strokeStyle = o.rim || FF.teal2; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(70 - i * 34, 4, 46, 2.3, 3.9); ctx.stroke(); } ctx.restore(); });
    const ey = o.eye ?? 0.9; glow(112, -16, 24, o.rim || FF.gold, 0.5 * ey); P(circ(112, -16, 9), `rgba(255,236,180,${ey})`, null); P(circ(114, -16, 4), '#000', null);
  });
}
function bubbles(t, x, y, n = 8, seed = 1, h = 600) {
  for (let i = 0; i < n; i++) { const r = rnd(i * 5 + seed); const life = (t * (0.5 + r * 0.6) + r) % 1; const bx = x + Math.sin(t * 3 + i) * 10 + (rnd(i + seed) - 0.5) * 40, by = y - life * h;
    alpha((1 - life) * 0.7, () => { ctx.save(); ctx.strokeStyle = 'rgba(200,240,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bx, by, 4 + r * 9, 0, 6.283); ctx.stroke(); ctx.restore(); }); }
}
// ---------- underwater set: surface at sy, moon shafts, caustics, particles, reed bed
function underwater(t, o = {}) {
  const sy = o.sy ?? 260;
  fullFill(grad(sy, H, o.top || FF.w2, FF.w0));
  if (sy > -100) { ctx.fillStyle = grad(-400, sy, '#020612', '#0A2236'); ctx.fillRect(-400, -400, W + 800, sy + 400); }
  // surface: bright shimmering line with moon blur
  ctx.save(); ctx.beginPath(); for (let x = -400; x <= W + 400; x += 20) { const yy = sy + Math.sin(x * 0.012 + t * 1.6) * 8 + Math.sin(x * 0.031 - t * 2.1) * 4; x === -400 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.strokeStyle = 'rgba(190,235,255,0.55)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  glow(o.mx ?? 720, sy + 10, 260, '#CFE8FF', 0.35);
  for (let i = 0; i < 5; i++) { const x = (o.mx ?? 720) - 360 + i * 170 + Math.sin(t * 0.4 + i) * 30; beam(x, sy, 120, x - 160 + i * 60, sy + 1300, 420, '170,220,255', 0.09); }
  alpha(0.25, () => { ctx.save(); ctx.strokeStyle = 'rgba(170,230,255,0.5)'; ctx.lineWidth = 2; for (let j = 0; j < 14; j++) { ctx.beginPath(); const y0 = sy + 30 + j * 14; for (let x = -200; x <= W + 200; x += 40) { const yy = y0 + Math.sin(x * 0.02 + t * 1.3 + j) * 6; x === -200 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } ctx.restore(); });
  dust(t, 70, [0, sy + 40, W, H - sy], '160,220,240', o.seed || 4);
}
function reedBed(y, t, seed = 1, col = '#020A10', rim = 'rgba(127,224,220,0.3)') {
  P(new Path2D(`M-400 ${H + 400} L-400 ${y} Q 270 ${y - 40} 540 ${y + 10} T ${W + 400} ${y - 10} L ${W + 400} ${H + 400} Z`), col, null);
  for (let i = 0; i < 16; i++) reedStalk(-60 + i * 80 + rnd(i + seed) * 40, y + 60, 200 + rnd(i * 3 + seed) * 320, t, i + seed, col, rim, 0);
  for (let i = 0; i < 10; i++) { const x = rnd(i * 7 + seed) * W; P(ell(x, y + 40 + rnd(i) * 30, 30 + rnd(i + 2) * 40, 18), '#06121A', null); }
}
// ---------- lake section: sky + far bank above the waterline (wl), water below, outflow stream on the right
function lakeSection(t, o = {}) {
  const wl = o.wl ?? 760;
  ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, W + 800, wl + 400); ctx.clip();
  nightSky(t, { mx: o.mx ?? 820, my: o.my ?? 300, mr: 80, seed: o.seed || 13 });
  dunes(wl - 60, 40, '#071226', 1.7, 'rgba(160,200,240,0.25)');
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-400, wl, W + 800, H + 400); ctx.clip();
  fullFill(grad(wl, H, FF.w2, FF.w0));
  for (let i = 0; i < 4; i++) beam(200 + i * 220, wl, 100, 120 + i * 260, wl + 1100, 380, '170,220,255', 0.07);
  dust(t, 45, [0, wl + 40, W, H - wl], '160,220,240', 9);
  ctx.restore();
  ctx.save(); ctx.beginPath(); for (let x = -400; x <= W + 400; x += 20) { const yy = wl + Math.sin(x * 0.014 + t * 1.5) * 6; x === -400 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.strokeStyle = 'rgba(190,235,255,0.6)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  alpha(0.6, () => { for (let i = 0; i < 8; i++) { const x = (o.mx ?? 820) - 120 + i * 30; line(x, wl + 8 + i * 6, x + 60, wl + 8 + i * 6, 'rgba(244,235,203,0.5)', 3); } });
}
function bank(x0, x1, y, col = '#03070C', rim = 'rgba(127,224,220,0.35)', dir = 1) { // earth bank from x0 to x1 sloping into the water
  const p = new Path2D(); p.moveTo(x0, y - 30); p.bezierCurveTo(lerp(x0, x1, 0.4), y - 40, lerp(x0, x1, 0.8), y - 10, x1, y + 60); p.lineTo(x1 - 120 * dir, y + 260); p.lineTo(x0, y + 400); p.closePath(); P(p, col, null);
  ctx.save(); ctx.strokeStyle = rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y - 30); ctx.bezierCurveTo(lerp(x0, x1, 0.4), y - 40, lerp(x0, x1, 0.8), y - 10, x1, y + 60); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 7; i++) reedStalk(lerp(x0, x1, 0.15 + i * 0.1), y - 28, 160 + rnd(i + x0) * 140, t0(), i + 40, '#02060B', 'rgba(127,224,220,0.3)', 1);
}
let __t = 0; function t0() { return __t; }
function outflow(t, x, y, k = 1) { // rocky gap on the right where the lake runs into a stream; bright current lines flow out
  glow(x + 120, y, 320, FF.teal2, 0.22 * k);
  alpha(0.7 * k, () => { ctx.save(); ctx.strokeStyle = 'rgba(160,240,240,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const ph = (t * 0.9 + rnd(i)) % 1; const yy = y - 120 + rnd(i + 3) * 240; const xx = x - 200 + ph * 520; ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 70, yy + Math.sin(i) * 6); ctx.stroke(); } ctx.restore(); });
  const wall = new Path2D(); wall.moveTo(x - 40, -400); wall.bezierCurveTo(x - 90, y - 420, x - 60, y - 200, x - 20, y - 130); wall.quadraticCurveTo(x + 80, y - 150, W + 400, y - 170); wall.lineTo(W + 400, -400); wall.closePath();
  const wall2 = new Path2D(); wall2.moveTo(x - 20, H + 400); wall2.bezierCurveTo(x - 110, y + 520, x - 70, y + 240, x - 10, y + 140); wall2.quadraticCurveTo(x + 80, y + 160, W + 400, y + 180); wall2.lineTo(W + 400, H + 400); wall2.closePath();
  [wall, wall2].forEach(p => { P(p, '#02070C', null); ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.35)'; ctx.lineWidth = 4; ctx.stroke(p); ctx.restore(); });
}
function net(cx, top, w, h, k, t, o = {}) { // hanging net: rope rim at top, mesh bag closing by o.close (0..1), lead weights at bottom
  if (k <= 0) return; const y0 = top + (1 - k) * -900; const cl = o.close || 0;
  ctx.save(); ctx.strokeStyle = 'rgba(220,210,180,0.55)'; ctx.lineWidth = 2.5;
  const px = (u, v) => { const sw = Math.sin(t * 1.2 + v * 2) * 16; const half = w / 2 * (1 - cl * 0.75 * v * v) * (1 - 0.15 * v); return [cx + (u - 0.5) * 2 * half + sw * v, y0 + v * h * (1 - cl * 0.2)]; };
  for (let i = 0; i <= 12; i++) { ctx.beginPath(); for (let j = 0; j <= 12; j++) { const [X, Y] = px(i / 12, j / 12); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
  for (let j = 0; j <= 12; j++) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const [X, Y] = px(i / 12, j / 12); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
  ctx.strokeStyle = '#3A2A16'; ctx.lineWidth = 9; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const [X, Y] = px(i / 12, 0); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
  ctx.restore(); for (let i = 0; i <= 12; i += 2) { const [X, Y] = px(i / 12, 1); P(ell(X, Y, 12, 9), '#1A1A20', 'rgba(220,210,180,0.5)', 2); }
  line(cx, y0 - 900, cx, y0, 'rgba(220,210,180,0.5)', 4);
}
function fisherman(x, y, s, t, o = {}) { // robed fisher silhouette; o.lamp draws a hand lantern on a short pole
  robed(x, y, s, t, { f: o.f || 1, walk: o.walk, point: o.point, col: '#02040A', rim: o.rim || 'rgba(255,180,90,0.75)', rimA: 0.8 });
  if (o.lamp) { const lx = x + (o.f || 1) * 70 * s, ly = y - 330 * s; line(x + (o.f || 1) * 30 * s, y - 380 * s, lx, ly - 40 * s, '#2A1A0A', 6 * s); glow(lx, ly, 200 * s * flick(t), '#FFB45A', 0.45); P(rr(lx - 16 * s, ly - 30 * s, 32 * s, 46 * s, 6 * s), '#FFD488', '#2A1A0A', 3); }
}
function torchFlame(x, y, s, t) { glow(x, y, 300 * s * flick(t), '#FFB45A', 0.5); glow(x, y, 90 * s, '#FFE2A0', 0.8);
  withT(x, y, s, 0, () => { const f = new Path2D(); f.moveTo(-18, 10); f.quadraticCurveTo(-26, -30 - Math.sin(t * 11) * 6, 0, -70 - Math.sin(t * 9) * 10); f.quadraticCurveTo(26, -30 + Math.sin(t * 13) * 6, 18, 10); f.closePath(); P(f, grad(-70, 10, '#FFF2C0', '#FF8A2A'), null); }); }
function torchBearer(x, y, s, t, o = {}) { robed(x, y, s, t, { f: o.f || 1, walk: o.walk, staff: true, col: '#02040A', rim: FF.gold, rimA: 0.9 }); torchFlame(x + (o.f || 1) * 78 * s, y - 586 * s, s * 1.1, t); }
function deskSet(x, y, s, t, o = {}) { // desk + monitor (+ lamp); o.screen 0..1 brightness, o.scol, o.lamp 0..1
  withT(x, y, s, 0, () => {
    P(rr(-170, -10, 340, 26, 6), '#0B0E16', 'rgba(127,224,220,0.25)', 2); line(-150, 16, -150, 200, '#0B0E16', 12); line(150, 16, 150, 200, '#0B0E16', 12);
    P(rr(-90, -190, 180, 120, 10), '#05070C', 'rgba(200,220,240,0.25)', 3); P(rr(-12, -70, 24, 60, 4), '#05070C', null);
    if (o.screen) { glow(0, -130, 220, o.scol || FF.teal2, 0.3 * o.screen); P(rr(-80, -180, 160, 100, 6), `rgba(${o.scrgb || '127,224,220'},${0.25 + 0.55 * o.screen})`, null); if (o.scrFn) o.scrFn(); }
    if (o.lamp != null) { line(120, -10, 150, -150, '#1A1A22', 8); line(150, -150, 110, -180, '#1A1A22', 8); P(poly([90, -190, 140, -200, 120, -160]), '#1A1A22', null); if (o.lamp > 0) { glow(110, -150, 240, FF.gold, 0.55 * o.lamp); beam(115, -170, 40, 60, 0, 260, '255,210,130', 0.3 * o.lamp); } }
  });
}

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // Three fish saw the same danger. The one that died... was the busiest.
  __t = t; const kb = kw('h1', 'busiest', 0.15, 0.4); const kd = kw('h1', 'died', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: 330, mx: 640, seed: 3 }) },
    { z: 0.12, draw: () => { // the fishers, seen only as a wavering upside-down reflection + lantern glow under the surface
      glow(800, 470, 260 * flick(t), '#FFB45A', 0.35); glow(800, 470, 70, '#FFE2A0', 0.5); beam(800, 470, 60, 760, 1100, 300, '255,190,120', 0.08); } },
    { z: 0.35, draw: () => reedBed(1640, t, 2) },
    { z: 0.55, draw: () => {
      fish(250 + Math.sin(t * 0.8) * 20, 940, 0.9, t, { rim: FF.gold, aura: 0.12, eye: 1 });
      fish(560 + Math.sin(t * 0.7 + 1) * 18, 1110, 0.9, t + 0.4, { rim: FF.teal2, eye: 0.9 });
      const dx = kb > 0 ? Math.sin(t * 7) * 120 * kb : Math.sin(t * 0.9 + 2) * 20, dy = kb > 0 ? Math.cos(t * 9) * 60 * kb : 0;
      fish(830 + dx, 980 + dy, 0.9, t, { rim: FF.red, wig: 3 + 6 * kb, wa: 14 + 10 * kb, f: kb > 0 && Math.cos(t * 7) < 0 ? -1 : 1, rot: dy * 0.003, eye: 1 });
      if (kb > 0) { bubbles(t, 830 + dx, 980 + dy, 10, 5, 400); alpha(kb * 0.5, () => { ctx.save(); ctx.strokeStyle = 'rgba(255,106,74,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(830, 980, 160 + i * 40, t * 4 + i, t * 4 + i + 2); ctx.stroke(); } ctx.restore(); }); } } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-12, 12, ease(t / d)), cy: 1000 });
  const k2 = Math.max(kb, kd);
  if (k2 < 1) { bigText('THREE FISH.', W / 2, 250, 104, '#FFFFFF', 1 - k2); bigText('ONE DANGER.', W / 2, 375, 104, FF.gold, 1 - k2); }
  if (k2 > 0) { bigText('THE BUSIEST', W / 2, 250, 104, '#FFFFFF', k2); bigText('ONE DIED.', W / 2, 375, 116, FF.red, k2); }
};
DRAW.sc2 = (t, d) => { // Rumi's Masnavi, Book Four. Fishermen spot fish in a lake... and run home for their nets.
  __t = t; const u = lt('n2'); const ks = kw('n2', 'spot', 0.1, 0.4); const kr = kw('n2', 'run', 0.1, 0.4); const tr = Math.max(0, u - wts('n2', 'run'));
  const WL = 820;
  layers([
    { z: 0.02, draw: () => lakeSection(t, { wl: WL, mx: 820, my: 330, seed: 21 }) },
    { z: 0.25, draw: () => { bank(-400, 360, WL, '#02050A', 'rgba(255,180,90,0.35)');
      const fx = 120 - tr * 170, fx2 = 250 - tr * 170;
      fisherman(fx2, WL - 34, 0.62, t, { f: kr > 0 ? -1 : 1, walk: kr > 0 ? t * 6 : null, point: kr > 0 ? null : lerp(0.4, -0.1, ks) });
      fisherman(fx, WL - 30, 0.66, t + 1, { f: kr > 0 ? -1 : 1, walk: kr > 0 ? t * 6 + 1 : null, lamp: 1 }); } },
    { z: 0.45, draw: () => { reedBed(1720, t, 7);
      fish(560 + Math.sin(t) * 30, 1080, 0.75, t, { rim: FF.gold, eye: 1 }); fish(780 + Math.sin(t * 0.8) * 30, 1180, 0.75, t + 0.3, { rim: FF.teal2, f: -1 }); fish(470 + Math.sin(t * 1.1) * 30, 1560, 0.75, t + 0.7, { rim: FF.red });
      if (ks > 0) alpha(ks * (1 - kr * 0.6), () => { [[560, 1080], [780, 1180], [470, 1560]].forEach(([x, y], i) => { ctx.save(); ctx.strokeStyle = 'rgba(255,200,120,0.6)'; ctx.setLineDash([10, 12]); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 150 + Math.sin(t * 4 + i) * 6, 0, 6.283); ctx.stroke(); ctx.restore(); }); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 900 });
  chipAt('Rumi · Masnavi, Book IV', 300, easeOut(seg(u, 0, 0.4)) * (1 - seg(u, 3.2, 3.6)), FF.teal2);
};
DRAW.sc3 = (t, d) => { // The first fish doesn't wait a minute. It slips out by the stream.
  __t = t; const u = lt('n3'); const kgo = seg(u, wts('n3', 'slips') - 0.3, wts('n3', 'stream') + 0.9);
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: 220, mx: 400, seed: 6 }) },
    { z: 0.3, draw: () => { reedBed(1700, t, 4); outflow(t, 880, 920, 0.6 + 0.4 * kgo); } },
    { z: 0.55, draw: () => {
      fish(240 + Math.sin(t) * 16, 1180, 0.8, t + 0.4, { rim: FF.teal2, rimA: 0.5, eye: 0.6 }); fish(380 + Math.sin(t * 1.2) * 16, 1580, 0.75, t + 0.9, { rim: FF.red, rimA: 0.5, eye: 0.6 });
      const x = lerp(300, 1250, easeIn(kgo)), y = lerp(960, 900, kgo);
      if (kgo > 0.05) alpha(0.5, () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(Math.max(300, x - 500), y + 10); ctx.lineTo(x - 140, y + 4); ctx.stroke(); ctx.restore(); });
      fish(x, y, 0.95, t, { rim: FF.gold, aura: 0.2, wig: 3 + 5 * kgo, eye: 1 }); bubbles(t, x - 150, y, 6, 3, 300); } },
  ], { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(-10, 30, ease(t / d)), cy: 1000 });
  bigText('NO DELAY', W / 2, 330, 110, FF.gold, kw('n3', 'wait', 0.1, 0.4) * (1 - seg(u, d - 0.5, d)));
};
DRAW.sc4 = (t, d) => { // The second waits for the nets, then floats... playing dead. Tossed into the stream.
  __t = t; const u = lt('n4'); const kn = kw('n4', 'nets', 0.4, 0.9); const kf = seg(u, wts('n4', 'floats') - 0.2, wts('n4', 'dead') + 0.3); const kt = seg(u, wts('n4', 'tossed') - 0.1, wts('n4', 'stream') + 0.4);
  const WL = 700;
  layers([
    { z: 0.02, draw: () => lakeSection(t, { wl: WL, mx: 300, my: 260, seed: 31 }) },
    { z: 0.2, draw: () => { outflow(t, 960, 1120, 0.8); reedBed(1760, t, 9); } },
    { z: 0.4, draw: () => {
      net(520, WL - 40, 560, 820, kn, t, { close: 0 });
      // the half-wise fish: still, then belly-up floating to the surface, then flung in an arc into the stream
      let x = 540, y = 1250, rot = 0, bel = 0;
      if (kf > 0) { bel = ease(kf); y = lerp(1250, WL + 40, ease(kf)); x = 540 + Math.sin(t * 1.5) * 6 * kf; }
      if (kt > 0) { x = lerp(540, 980, kt); y = lerp(WL + 40, 1120, kt) - Math.sin(kt * Math.PI) * 520; rot = kt * 4; }
      fish(x, y, 0.85, t, { rim: FF.teal2, belly: bel, rot, wig: kf > 0 && kt === 0 ? 0.3 : 3, wa: kf > 0 && kt === 0 ? 2 : 14, eye: kf > 0 && kt === 0 ? 0.15 : 0.9 });
      if (kt > 0.8) splash(980, 1080, (kt - 0.8) * 4, 1);
      if (kf > 0.6 && kt === 0) alpha(0.6, () => { ctx.save(); ctx.strokeStyle = 'rgba(190,235,255,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = ((t * 60 + i * 50) % 150) + 20; ctx.beginPath(); ctx.ellipse(540, WL + 6, r * 1.6, r * 0.25, 0, 0, 6.283); ctx.stroke(); } ctx.restore(); });
      fisherman(150, WL - 10, 0.66, t, { lamp: 1, point: kt > 0 ? lerp(-0.2, -1.1, kt) : -0.2 }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 950 });
  bigText('PLAYING DEAD', W / 2, 330, 100, FF.teal2, kw('n4', 'playing', 0.1, 0.4) * (1 - kt));
};
function splash(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; withT(x, y, s, 0, () => { for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i - 5.5) * 0.18; const r = 40 + k * 220 * (0.6 + rnd(i) * 0.6); alpha(1 - k, () => P(circ(Math.cos(a) * r, Math.sin(a) * r + k * k * 160, 8 + rnd(i + 3) * 8), 'rgba(200,240,255,0.8)', null)); } }); }
DRAW.sc5 = (t, d) => { // The third swims wildly about... Caught.
  __t = t; const u = lt('n5'); const kc = kw('n5', 'caught', 0.35, 0.5);
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: 180, mx: 760, seed: 8, top: '#0B3A50' }) },
    { z: 0.3, draw: () => reedBed(1720, t, 12) },
    { z: 0.5, draw: () => {
      net(540, 380, 760, 960, 1, t, { close: kc });
      const sp = 1 - kc * 0.85; const a = t * 5.2 * sp; const rx = 230 * (1 - kc * 0.6), ry = 300 * (1 - kc * 0.6);
      const x = 540 + Math.cos(a) * rx, y = 900 + Math.sin(a * 1.3) * ry; const dir = -Math.sin(a) >= 0 ? 1 : -1;
      fish(x, y, 0.85, t, { rim: FF.red, wig: 8 * sp + 0.5, wa: 18, f: dir, rot: Math.cos(a * 1.3) * 0.3 * dir, eye: 1 - kc * 0.6 });
      bubbles(t, x, y, 12, 9, 380);
      alpha(0.35 * (1 - kc), () => { ctx.save(); ctx.strokeStyle = 'rgba(255,106,74,0.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(540, 900, rx + 60, ry + 60, 0, a - 1.6, a); ctx.stroke(); ctx.restore(); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)) + kc * 0.04, px: Math.sin(t * 20) * 6 * kc, cy: 950 });
  if (kc > 0) { ctx.fillStyle = `rgba(80,0,0,${0.3 * kc})`; ctx.fillRect(0, 0, W, H); }
  flash(u - wts('n5', 'caught') + 0.05, '255,90,60', 0.3, 0.45);
  bigText('CAUGHT.', W / 2, 330, 130, FF.red, kc);
};
function caravanBg(t, o = {}) { nightSky(t, { mx: o.mx ?? 250, my: o.my ?? 330, mr: 70, seed: o.seed || 41 }); dunes(1180, 50, '#0A1A34', 1.3, 'rgba(160,200,240,0.28)'); }
DRAW.sc6 = (t, d) => { // Rumi's verdict: + q1 "The wise man is he who possesses a torch of his own…"
  __t = t; const kq = act('q1', 0.4) || GT > LINES.q1.start ? 1 : 0;
  layers([
    { z: 0.02, draw: () => caravanBg(t, { mx: 860, my: 260, seed: 43 }) },
    { z: 0.25, haze: 0.04, draw: () => dunes(1380, 70, '#071229', 2.6, 'rgba(190,220,255,0.3)') },
    { z: 0.5, draw: () => { dunes(1560, 80, '#040A18', 4.4, 'rgba(255,190,120,0.45)'); ctx.save(); ctx.clip(dunePath(1560, 80, 4.4)); ripples(1600, 12, 'rgba(255,200,140,0.12)'); ctx.restore();
      const px = (t * 22) % 60; for (let i = 0; i < 4; i++) robed(140 + i * 130 + px * 0.3, 1600 - i * 18, 0.62 - i * 0.04, t + i, { f: 1, walk: t * 4 + i, col: '#02040A', rim: 'rgba(255,190,120,0.6)', rimA: 0.7 });
      torchBearer(760 + px * 0.3, 1580, 0.78, t, { walk: t * 4 });
      beam(840, 1130, 40, 1100, 1700, 500, '255,190,120', 0.12); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-20, 10, ease(t / d)), cy: 1300 });
  quoteCard2('q1', 0, 'The wise man is he who possesses a torch of his own…', ['— Masnavi, Book IV (tr. Whinfield)'], ['torch', 'own'], { cy: 640, size: 70 });
};
DRAW.sc7 = (t, d) => { // q2 "He has no lamp wherewith to light himself on his way, nor half a lamp which might recognize and seek light."
  __t = t;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1500, '#010208', '#081428')); starsT(t, 60, 1100, 71); glow(900, 1150, 500, '#123A5A', 0.2); } },
    { z: 0.2, draw: () => { dunes(1260, 60, '#060E1E', 1.9, 'rgba(160,200,240,0.18)'); alpha(0.7, () => { torchFlame(930, 1215, 0.18, t); for (let i = 0; i < 3; i++) robed(870 - i * 26, 1232, 0.08, t, { col: '#000' }); }); } },
    { z: 0.5, draw: () => { dunes(1560, 90, '#03070F', 5.2, 'rgba(120,160,200,0.22)');
      const lost = Math.sin(t * 0.9); robed(420 + t * 18, 1730, 0.8, t, { f: lost > 0 ? 1 : -1, walk: t * 3, col: '#010206', rim: 'rgba(120,160,200,0.45)', rimA: 0.6 });
      // an unlit lamp lying in the sand
      withT(720, 1760, 1, 0.5, () => { P(ell(0, 0, 60, 22), '#0A0C10', 'rgba(120,160,200,0.4)', 2); P(poly([50, -6, 96, -20, 60, 10]), '#0A0C10', null); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: lerp(10, -10, ease(t / d)), cy: 1400 });
  quoteCard2('q2', 0, 'He has no lamp wherewith to light himself on his way, nor half a lamp which might recognize and seek light.', ['— Masnavi, Book IV (tr. Whinfield)'], ['lamp', 'half', 'light'], { cy: 680, size: 64 });
};
DRAW.sc8 = (t, d) => { // In essence: no light of his own... and too ashamed to follow one.
  __t = t; const u = lt('n8'); const ka = kw('n8', 'ashamed', 0.1, 0.6); const ke = easeOut(seg(u, 0, 0.4));
  layers([
    { z: 0.02, draw: () => caravanBg(t, { mx: 200, my: 300, seed: 53 }) },
    { z: 0.25, draw: () => { dunes(1300, 60, '#071229', 3.3, 'rgba(190,220,255,0.25)'); torchBearer(860, 1290, 0.3, t, { walk: t * 3 }); } },
    { z: 0.5, draw: () => { dunes(1500, 70, '#040A18', 6.1, 'rgba(255,190,120,0.35)');
      for (let i = 0; i < 9; i++) { const p = i / 8; const x = lerp(470, 830, p) + (i % 2 ? 14 : -14), y = lerp(1820, 1330, Math.pow(p, 0.8)); alpha(0.85 - p * 0.5, () => { glow(x, y, 40 - p * 20, FF.gold, 0.45); P(ell(x, y, 18 - p * 9, 8 - p * 4, -0.6), 'rgba(246,210,122,0.85)', null); }); }
      const turn = ka; robed(380 - turn * u * 30, 1840, 0.85, t, { f: turn > 0.5 ? -1 : 1, walk: turn > 0.5 ? t * 4 : null, col: '#010206', rim: turn > 0.5 ? 'rgba(255,106,74,0.6)' : 'rgba(120,160,200,0.5)', rimA: 0.7, lean: turn > 0.5 ? 0.05 : 0 }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1400 });
  chipAt('In essence', 300, ke * (1 - seg(u, d - 0.4, d)), FF.teal2);
};
DRAW.sc9 = (t, d) => { // At work, the old system dies in March. One colleague learns... One waits, then borrows her notes. One just complains.
  __t = t; const u = lt('n9');
  const km = kw('n9', 'march', 0.1, 0.4), k1 = kw('n9', 'learns', 0.2, 0.5), k2 = kw('n9', 'waits', 0.1, 0.4), kb = kw('n9', 'borrows', 0.1, 0.8), k3 = kw('n9', 'complains', 0.2, 0.4);
  const prog = clamp((u - wts('n9', 'learns')) / 4);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#04070E', '#0A1220')); // window with city lights
      P(rr(60, 140, 960, 620, 10), '#050A14', 'rgba(127,224,220,0.2)', 3); ctx.save(); ctx.beginPath(); ctx.rect(60, 140, 960, 620); ctx.clip(); fullFill(grad(140, 760, '#061230', '#0D2C4C')); starsT(t, 40, 500, 91); skyline(760, '#030812', 7, 320, 'rgba(255,200,120,0.7)', 50); ctx.restore();
      line(540, 140, 540, 760, '#050A14', 10); line(60, 450, 1020, 450, '#050A14', 8); } },
    { z: 0.15, draw: () => { // wall screen: OLD SYSTEM → ENDS MARCH
      withT(540, 440, 1, 0, () => { glow(0, 0, 360, km > 0 ? FF.red : FF.teal2, 0.18); P(rr(-300, -130, 600, 260, 14), '#0B1018', 'rgba(200,220,240,0.4)', 4);
        txt('OLD SYSTEM', 0, -40, 64, '#DDE6F0', 'Oswald', 700); if (km > 0) alpha(km, () => { P(rr(-230, 20, 460, 76, 8), FF.red2, null); txt('ENDS IN MARCH', 0, 60, 48, '#fff', 'Oswald', 700); }); }); } },
    { z: 0.35, draw: () => { P(rr(-400, 1180, W + 800, 900, 0), grad(1180, H, '#0A0E16', '#020306'), null); line(-400, 1182, W + 400, 1182, 'rgba(127,224,220,0.25)', 3);
      // desk 1 — learns (gold)
      deskSet(200, 1060, 0.85, t, { screen: k1, scol: FF.gold, scrgb: '246,210,122', lamp: k1, scrFn: () => { if (k1 > 0) { txt('NEW', 0, -150, 30, '#1A1206', 'Oswald', 700); P(rr(-60, -116, 120, 14, 7), 'rgba(0,0,0,0.4)', null); P(rr(-60, -116, 120 * prog, 14, 7), '#1A1206', null); } } });
      person(200, 1150, 0.62, { sit: true, f: 1, col: '#03050A', rim: k1 > 0 ? FF.gold : 'rgba(127,224,220,0.3)', rimA: 0.85 });
      // desk 2 — waits, then borrows the notes (teal)
      deskSet(540, 1060, 0.85, t, { screen: 0.2 + 0.6 * kb, scol: FF.teal2 });
      person(540 - kb * 60, 1150, 0.62, { sit: true, f: -1, col: '#03050A', rim: k2 > 0 ? FF.teal2 : 'rgba(127,224,220,0.3)', rimA: 0.85 });
      const nx = lerp(270, 470, ease(kb)), ny = 1045 - Math.sin(kb * Math.PI) * 60; if (k1 > 0) withT(nx, ny, 0.9, -0.1 + kb * 0.2, () => { P(rr(-40, -26, 80, 52, 4), FF.parch, 'rgba(0,0,0,0.5)', 2); for (let i = 0; i < 4; i++) line(-28, -14 + i * 10, 24, -14 + i * 10, 'rgba(40,30,20,0.6)', 2); });
      // desk 3 — complains (ember red, standing, shaking)
      deskSet(880, 1060, 0.85, t, { screen: 0.15, scol: FF.red });
      const sh = k3 > 0 ? Math.sin(t * 22) * 6 * k3 : 0;
      if (k3 > 0) { glow(880, 900, 300, FF.red, 0.2 * k3); person(880 + sh, 1180, 0.6, { f: -1, col: '#03050A', rim: FF.red, rimA: 0.9 });
        withT(780, 690, back(k3), 0, () => alpha(k3, () => { const b = new Path2D(); const n = 14; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, r = i % 2 ? 70 : 104; i ? b.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.8) : b.moveTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.8); } b.closePath(); P(b, 'rgba(40,6,6,0.9)', FF.red, 4); txt('!?#!', 0, 4, 56, FF.red, 'Oswald', 700); })); }
      else person(880, 1150, 0.62, { sit: true, f: -1, col: '#03050A', rim: 'rgba(127,224,220,0.3)', rimA: 0.85 });
      // fate labels as tiny fish icons under each desk
      [[200, FF.gold, k1], [540, FF.teal2, k2], [880, FF.red, k3]].forEach(([x, c, k]) => { if (k > 0) alpha(k, () => fish(x, 1560, 0.32, t, { rim: c, aura: 0.15 })); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: lerp(-10, 10, ease(t / d)), cy: 1000 });
};
DRAW.sc10 = (t, d) => { // Rumi doesn't mock the second fish. Half a lamp is enough... if it finds a whole one.
  __t = t; const u = lt('n11'); const kh = kw('n11', 'half', 0.1, 0.5), kw1 = kw('n11', 'whole', 0.1, 0.6);
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: 140, mx: 820, seed: 14, top: '#0E4A63' }) },
    { z: 0.25, draw: () => { reedBed(1740, t, 21); alpha(0.6, () => { ctx.save(); ctx.strokeStyle = 'rgba(160,240,240,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 16; i++) { const ph = (t * 0.6 + rnd(i)) % 1; const y = 500 + rnd(i + 2) * 1100; const x = -100 + ph * 1300; ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.6; line(x, y, x + 90, y - 30, 'rgba(160,240,240,0.4)', 3); } ctx.restore(); }); } },
    { z: 0.5, draw: () => {
      const gx = 780 + Math.sin(t * 0.7) * 20, gy = 760 + Math.cos(t * 0.6) * 16;
      // the gold fish's light trail, the teal fish follows it
      alpha(0.4 + 0.4 * kw1, () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.5)'; ctx.setLineDash([4, 18]); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx - 160, gy + 30); ctx.quadraticCurveTo(500, 1000, 330, 1120); ctx.stroke(); ctx.restore(); });
      fish(gx, gy, 0.9, t, { rim: FF.gold, aura: 0.22 + 0.2 * kw1, rot: -0.35, eye: 1 });
      const fx = lerp(260, 420, ease(u / d)), fy = lerp(1180, 1060, ease(u / d));
      ctx.save(); ctx.beginPath(); ctx.rect(fx - 300, fy - 300, 300, 600); ctx.clip(); glow(fx, fy, 200, FF.teal2, 0.15 + 0.3 * kh); ctx.restore();
      fish(fx, fy, 0.85, t + 0.5, { rim: FF.teal2, rot: -0.35, eye: 0.9 });
      if (kh > 0) glow(fx, fy, 240, FF.teal2, 0.25 * kh); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-10, 20, ease(t / d)), cy: 950 });
  bigText('HALF A LAMP', W / 2, 330, 100, '#FFFFFF', kh * (1 - kw1 * 0.0)); bigText('IS ENOUGH', W / 2, 445, 100, FF.gold, kw('n11', 'enough', 0.1, 0.4));
};
DRAW.sc11 = (t, d) => { // Today, find someone who already made the change you're avoiding. Ask one question.
  __t = t; const u = lt('n12'); const kf = kw('n12', 'find', 0.1, 0.5), ka = kw('n12', 'ask', 0.1, 0.4), kq = kw('n12', 'question', 0.1, 0.5);
  const walk = seg(u, wts('n12', 'find'), wts('n12', 'ask'));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#03060C', '#0A1424')); for (let i = 0; i < 6; i++) { const x = 90 + i * 180; P(rr(x, 260, 120, 760, 8), '#050912', 'rgba(127,224,220,0.12)', 2); } } },
    { z: 0.2, draw: () => { P(rr(-400, 1180, W + 800, 900, 0), grad(1180, H, '#0B111C', '#020306'), null);
      // corridor floor lines in perspective
      alpha(0.4, () => { for (let i = 0; i < 9; i++) line(540, 1180, -400 + i * 235, H + 200, 'rgba(127,224,220,0.18)', 2); }); } },
    { z: 0.45, draw: () => {
      // the one who already moved: lit desk on the right, gold rim
      deskSet(800, 1100, 0.9, t, { screen: 1, scol: FF.gold, scrgb: '246,210,122', lamp: 1 }); person(820, 1190, 0.66, { sit: true, f: -1, col: '#03050A', rim: FF.gold, rimA: 0.9 });
      // our viewer: teal rim, walks over
      const x = lerp(160, 560, ease(walk)); person(x, 1300, 0.72, { f: 1, col: '#03050A', rim: FF.teal2, rimA: 0.85 });
      if (kq > 0) withT(x + 40, 760, back(kq), 0, () => alpha(kq, () => { const b = new Path2D(); b.roundRect(-90, -80, 180, 150, 40); b.moveTo(-30, 66); b.lineTo(-60, 120); b.lineTo(10, 66); P(b, 'rgba(8,16,24,0.92)', FF.teal2, 5); txt('?', 0, -4, 110, FF.gold, 'Oswald', 700); })); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1100 });
  bigText('ASK ONE', W / 2, 260, 104, '#FFFFFF', ka); bigText('QUESTION', W / 2, 375, 112, FF.gold, ka);
};
DRAW.sc12 = (t, d) => { // Which fish were you, last time? Tell me below.
  __t = t; const u = lt('n13'); const k1 = kw('n13', 'which', 0.1, 0.4), kc = kw('n13', 'tell', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: -200, seed: 31, top: '#0A3348' }) },
    { z: 0.3, draw: () => reedBed(1760, t, 31) },
    { z: 0.5, draw: () => { [[FF.gold, 600], [FF.teal2, 850], [FF.red, 1100]].forEach(([c, y], i) => { const k = seg(u, 0.1 + i * 0.25, 0.5 + i * 0.25);
      if (k > 0) alpha(k, () => { fish(600 + Math.sin(t + i) * 14, y, 0.8, t + i, { rim: c, aura: 0.12, eye: 1 }); withT(250, y, 1, 0, () => { P(circ(0, 0, 54), 'rgba(4,10,18,0.85)', c, 5); txt(String(i + 1), 0, 4, 64, c, 'Oswald', 700); }); }); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 950 });
  bigText('WHICH FISH', W / 2, 250, 104, '#FFFFFF', k1); bigText('WERE YOU?', W / 2, 365, 112, FF.gold, k1);
  if (kc > 0) withT(860, 1600, back(kc), 0, () => alpha(kc, () => { const b = new Path2D(); b.roundRect(-90, -60, 180, 110, 30); b.moveTo(-40, 48); b.lineTo(-60, 90); b.lineTo(-4, 48); P(b, 'rgba(10,14,24,0.88)', FF.gold, 4); [-40, 0, 40].forEach(dx => P(circ(dx, -5, 11), FF.gold, null)); }));
};
function streamPersp(t) { // winding moonlit stream from the bottom of frame to the horizon
  const pts = []; for (let i = 0; i <= 40; i++) { const p = i / 40; const y = lerp(H + 100, 1000, Math.pow(p, 0.7)); const cx = 540 + Math.sin(p * 4.2 + 0.6) * 260 * (1 - p); const w = lerp(700, 20, Math.pow(p, 0.6)); pts.push([cx, y, w]); }
  const p = new Path2D(); pts.forEach(([x, y, w], i) => i ? p.lineTo(x - w / 2, y) : p.moveTo(x - w / 2, y)); for (let i = pts.length - 1; i >= 0; i--) p.lineTo(pts[i][0] + pts[i][2] / 2, pts[i][1]); p.closePath();
  P(p, grad(1000, H, '#2A5A7A', '#0A2234'), null);
  ctx.save(); ctx.clip(p); for (let i = 0; i < 26; i++) { const ph = (t * 0.25 + rnd(i)) % 1; const q = pts[Math.floor((1 - ph) * 39)]; alpha(Math.sin(ph * Math.PI) * 0.7, () => line(q[0] - q[2] * 0.3 + rnd(i + 5) * q[2] * 0.6, q[1], q[0] - q[2] * 0.3 + rnd(i + 5) * q[2] * 0.6 + q[2] * 0.12, q[1], 'rgba(244,235,203,0.6)', 3)); } ctx.restore();
  return pts;
}
DRAW.sc13 = (t, d) => { // Carry your own torch. Follow Awazzzz. + end card
  __t = t; const kt = kw('n14', 'torch', 0.15, 0.5); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85));
  layers([
    { z: 0.02, draw: () => { nightSky(t, { mx: 540, my: 640, mr: 110, seed: 61 }); dunes(1020, 40, '#071226', 2.2, 'rgba(160,200,240,0.25)'); } },
    { z: 0.35, draw: () => { dunes(1000, 26, '#03070D', 3.1, 'rgba(160,200,240,0.2)'); const pts = streamPersp(t);
      for (let i = 0; i < 6; i++) { reedStalk(60 + i * 40, 1950, 300 + rnd(i) * 200, t, i + 70, '#010306', 'rgba(127,224,220,0.3)', 1); reedStalk(1020 - i * 40, 1950, 280 + rnd(i + 3) * 200, t, i + 80, '#010306', 'rgba(246,210,122,0.3)', 1); }
      const p = 0.12 + 0.3 * ease(t / d); const q = pts[Math.floor(p * 40)]; const s = lerp(0.6, 0.35, p);
      glow(q[0], q[1], 260 * s / 0.6, FF.gold, 0.35 + 0.25 * kt); fish(q[0], q[1], s, t, { rim: FF.gold, aura: 0.2 + 0.2 * kt, rot: -Math.PI / 2, eye: 1 }); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, cy: 1100 });
  if (endK < 1) { bigText('CARRY YOUR', W / 2, 250, 100, '#FFFFFF', kt * (1 - endK)); bigText('OWN TORCH', W / 2, 365, 116, FF.gold, kt * (1 - endK)); }
  if (endK > 0) { ctx.fillStyle = `rgba(2,3,8,${0.66 * endK})`; ctx.fillRect(0, 0, W, H);
    const k = endK, tt = GT - (TOTAL - 2.25); const Lg = document.getElementById('logo');
    withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
    bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(tt, 0.1, 0.4));
    bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(tt, 0.3, 0.6), 'Oswald', 700);
    alpha(seg(tt, 0.5, 0.8), () => txt('Rumi · Machiavelli · one idea a day', W / 2, 1080, 46, M.parch, 'CrimsonText', 600));
    const pulse = 1 + 0.04 * Math.sin(tt * 6); withT(W / 2, 1210, back(seg(tt, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); }); }
};

function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1 && s.id !== 'sc1') { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 2.25) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 2; __t = t;
  layers([
    { z: 0.02, draw: () => underwater(t, { sy: 120, mx: 760, seed: 5 }) },
    { z: 0.3, draw: () => reedBed(1700, t, 3) },
    { z: 0.5, draw: () => { net(560, 560, 620, 760, 1, t, { close: 0.7 }); fish(560, 1060, 0.95, t, { rim: FF.red, f: -1, rot: 0.3, eye: 0.7 });
      fish(900, 640, 0.75, t, { rim: FF.gold, aura: 0.3, rot: -0.55, eye: 1 }); fish(250, 1380, 0.75, t, { rim: FF.teal2, belly: 1, eye: 0.2 }); } },
  ], { zoom: 1, px: 0, cy: 1000 });
  glow(W / 2, 300, 620, '#000', 0.6);
  withT(W / 2, 110, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText('THE BUSIEST', W / 2, 270, 124, '#FFFFFF', 1);
  bigText('ONE DIED', W / 2, 420, 160, FF.red, 1);
  bigText('Rumi · Masnavi, Book IV', W / 2, 1760, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
