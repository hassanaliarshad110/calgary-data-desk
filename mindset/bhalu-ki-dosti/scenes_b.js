// ===== "His Loyal Friend" — Rumi's Voice (Masnavi Book II, the fool who trusted the bear + the rider and the snake, tr. Nicholson 1926)
// Evening Short, Dec 9 2026. New for this episode: a moonlit MOUNTAIN GLADE (layered ridges, pines, a gnarled tree, rocks),
// a side-view BEAR silhouette (walk / sit / upright lifting a millstone), a coiling DRAGON in a ravine, flies with glints,
// a VHS rewind, a galloping RIDER with a mace and a snake, a night OFFICE with a reply-all laptop and a bear-shaped wall
// shadow, a vertical split HURT/SAVED vs LOVED/CRUSHED, a park BENCH under a lamp with FIX / EAR choice cards, a front-
// facing seated bear, and an end card by the stone.
const BB = { ink: '#03050A', ink2: '#060A14', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', amber: '#FFB45A', red: '#E2503A', blood: '#B3232E',
  ridge1: '#0B1E38', ridge2: '#071428', ridge3: '#040C1A', grass: '#030810', stone: '#5E6470', stone2: '#2A2E36' };

// ---------- small things
function bFly(x, y, s, t, seed = 1) {
  withT(x, y, s, 0, () => { const fl = Math.sin(t * 90 + seed * 7);
    alpha(0.45, () => { P(ell(-6, -8, 12, 5 + 3 * fl, -0.5), 'rgba(200,220,255,0.8)', null); P(ell(6, -8, 12, 5 - 3 * fl, 0.5), 'rgba(200,220,255,0.8)', null); });
    P(ell(0, 0, 9, 6), '#050608', null); P(circ(8, -1, 4.5), '#050608', null); alpha(0.9, () => P(circ(-2, -2, 2), BB.gold, null)); });
}
function bFlies(cx, cy, r, t, n = 6, k = 1, seed = 1, s = 1.6) { // a buzzing swarm around (cx,cy)
  for (let i = 0; i < n; i++) { const a = t * (2.2 + rnd(i + seed) * 1.8) * (i % 2 ? 1 : -1) + i * 1.9; const rr2 = r * (0.5 + 0.5 * rnd(i * 3 + seed)) * k;
    bFly(cx + Math.cos(a) * rr2 + Math.sin(t * 7 + i) * 8, cy + Math.sin(a * 1.3) * rr2 * 0.6 + Math.cos(t * 9 + i) * 6, s, t, i + seed); }
}
function millstone(x, y, r, rot = 0, lit = 0.8) {
  withT(x, y, 1, rot, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; const g = ctx.createRadialGradient(-r * 0.4, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, '#8C929C'); g.addColorStop(1, '#2A2E36');
    P(circ(0, 0, r), g, null); ctx.restore(); P(circ(0, 0, r * 0.2), '#0A0C10', null);
    alpha(0.35, () => { ctx.save(); ctx.strokeStyle = '#1A1D22'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = i * 0.7; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3); ctx.lineTo(Math.cos(a + 0.3) * r * 0.92, Math.sin(a + 0.3) * r * 0.92); ctx.stroke(); } ctx.restore(); });
    alpha(lit, () => { ctx.save(); ctx.strokeStyle = 'rgba(220,235,255,0.75)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, r - 3, -2.6, -0.5); ctx.stroke(); ctx.restore(); }); });
}
function pine(x, y, h, col, rim = null, seed = 1) {
  const p = new Path2D(); const w = h * 0.32; p.moveTo(x, y - h);
  for (let i = 0; i <= 5; i++) { const yy = y - h + (h * 0.9) * (i / 5); const ww = w * (0.25 + 0.75 * i / 5) * (0.9 + 0.2 * rnd(seed + i)); p.lineTo(x + ww, yy + h * 0.06); p.lineTo(x + ww * 0.45, yy + h * 0.04); }
  p.lineTo(x + w * 0.12, y); p.lineTo(x - w * 0.12, y);
  for (let i = 5; i >= 0; i--) { const yy = y - h + (h * 0.9) * (i / 5); const ww = w * (0.25 + 0.75 * i / 5) * (0.9 + 0.2 * rnd(seed + i + 9)); p.lineTo(x - ww * 0.45, yy + h * 0.04); p.lineTo(x - ww, yy + h * 0.06); }
  p.closePath(); if (rim) { ctx.save(); ctx.translate(4, -3); P(p, rim, null); ctx.restore(); } P(p, col, null);
}
function ridge(y, amp, col, seed, rim = null) {
  const p = new Path2D(); p.moveTo(-500, H + 600); for (let x = -500; x <= W + 500; x += 18) { const v = Math.abs(Math.sin(x * 0.0031 + seed)) * amp + Math.sin(x * 0.011 + seed * 2) * amp * 0.25 + Math.sin(x * 0.03 + seed) * amp * 0.06; p.lineTo(x, y - v); } p.lineTo(W + 500, H + 600); p.closePath();
  if (rim) { ctx.save(); ctx.translate(0, -4); P(p, rim, null); ctx.restore(); } P(p, col, null);
}
function oldTree(x, y, s, col = BB.ink, rim = 'rgba(127,224,220,0.35)') {
  withT(x, y, s, 0, () => {
    const tr = new Path2D(); tr.moveTo(-60, 0); tr.bezierCurveTo(-40, -200, -70, -380, -20, -560); tr.lineTo(30, -560); tr.bezierCurveTo(10, -400, 50, -200, 70, 0); tr.closePath();
    ctx.save(); ctx.translate(5, -3); P(tr, rim, null); ctx.restore(); P(tr, col, null);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
    [[0, -520, 260, -760, 34], [0, -480, -230, -700, 30], [10, -560, 60, -860, 26], [120, -640, 330, -700, 16], [-120, -610, -300, -640, 14]].forEach(([a, b, c, d, w]) => { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2 + 40, (b + d) / 2 - 40, c, d); ctx.stroke(); });
    ctx.restore();
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; P(ell(Math.cos(a) * 280 + 20, -800 + Math.sin(a) * 120, 150, 80, a), i % 3 ? col : '#050B16', null); }
  });
}
function rockB(x, y, s, col = '#05080F', rim = 'rgba(160,200,240,0.35)') { withT(x, y, s, 0, () => { const p = poly([-120, 0, -100, -60, -40, -100, 40, -90, 110, -40, 130, 0]); ctx.save(); ctx.translate(4, -4); P(p, rim, null); ctx.restore(); P(p, col, null); }); }

function liftL(L, dy) { return L.map(l => Object.assign({}, l, { draw: () => { ctx.translate(0, -dy); l.draw(); } })); }
// ---------- the moonlit mountain glade (4 parallax layers); o.lift raises the world (default 230 px)
function glade(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.07, 24);
  layers(liftL([
    { z: 0.02, draw: () => { fullFill(grad(0, 1500, '#02040C', '#0C2848')); glow(W / 2, 1100, 900, R.teal, 0.2); starsT(t, 150, 1000, o.seed || 4); moon(o.mx ?? 760, o.my ?? 520, o.mr ?? 170, t); } },
    { z: 0.12, haze: 0.05, draw: () => { ridge(1050, 260, BB.ridge1, 1.3, 'rgba(160,200,240,0.25)'); } },
    { z: 0.25, draw: () => { ridge(1230, 170, BB.ridge2, 2.7, 'rgba(127,224,220,0.3)'); for (let i = 0; i < 9; i++) pine(40 + i * 130 + rnd(i) * 40, 1230 - rnd(i + 2) * 40, 200 + rnd(i + 5) * 120, BB.ridge3, 'rgba(127,224,220,0.25)', i); o.far && o.far(); } },
    { z: 0.45, draw: () => { ridge(1480, 60, BB.ink2, 4.2, 'rgba(160,200,240,0.3)'); if (o.tree !== false) oldTree(o.treeX ?? 190, 1500, 1.0); rockB(980, 1500, 0.9); o.mid && o.mid(); } },
    { z: 0.62, draw: () => { P(rr(-600, 1490, W + 1200, 1200, 0), grad(1490, 1920, '#050A14', '#010205'), null); alpha(0.35, () => { for (let i = 0; i < 70; i++) { const x = rnd(i) * W, y = 1500 + rnd(i + 3) * 420; line(x, y, x + Math.sin(t * 1.5 + i) * 6, y - 26 - rnd(i + 7) * 30, 'rgba(127,224,220,0.5)', 3); } }); o.near && o.near(); } },
    ...(o.extra || []),
    { z: 1.1, blur: 6, draw: () => { if (o.fg === false) return; for (let i = 0; i < 6; i++) { const x = -40 + i * 46, h = 240 + rnd(i) * 200; line(x, 1980, x + Math.sin(t + i) * 30, 1980 - h, '#010204', 18); } rockB(1010, 2010, 2.2, '#010204', 'rgba(127,224,220,0.12)'); } },
  ], o.lift ?? 230), cam);
  dust(t, 50, [0, 300, W, 1200], '190,215,255', o.seed || 2);
  for (let i = 0; i < 14; i++) { const x = (rnd(i) * W + Math.sin(t * 0.6 + i) * 60), y = 900 + rnd(i + 4) * 600 + Math.cos(t * 0.8 + i) * 40; const a = 0.5 + 0.5 * Math.sin(t * 3 + i * 2); glow(x, y, 14, BB.gold, 0.5 * a); P(circ(x, y, 3), `rgba(255,236,170,${0.8 * a})`, null); }
}

// ---------- bear (side view, facing right; feet on y=0). o.pose: 'walk' | 'sit' | 'up'; o.lift 0..1 (stone overhead), o.swing 0..1
function bear(x, y, s, t, o = {}) {
  const rim = o.rim ?? 'rgba(127,224,220,0.9)', rimA = o.rimA ?? 0.85, f = o.f || 1, pose = o.pose || 'walk';
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const parts = []; const breathe = Math.sin(t * 2.2) * 4; let HX = null, HY = null;
    if (o.halo !== 0) glow(pose === 'up' ? 0 : 0, pose === 'up' ? -380 : -200, pose === 'up' ? 420 : 340, '#6F9CCF', 0.22 * (o.halo ?? 1));
    if (pose === 'walk' || pose === 'four') {
      const ph = o.walk != null ? o.walk : 0, mv = o.walk != null ? 1 : 0;
      [[-190, ph], [-110, ph + Math.PI], [100, ph + Math.PI * 0.9], [170, ph + 0.1]].forEach(([lx, p]) => { const sw = Math.sin(p) * 26 * mv, lift = Math.max(0, Math.cos(p)) * 14 * mv; parts.push(rr(lx + sw - 34, -150 - lift, 68, 150, 28)); });
      parts.push(ell(-10, -185 + breathe * 0.5, 230, 118), ell(-80, -245 + breathe, 120, 70), ell(-175, -175, 90, 98));
      const hb = Math.sin((o.walk || 0) * 2) * 5 * mv; parts.push(circ(215, -205 + hb, 70), ell(285, -188 + hb, 52, 34, 0.15), circ(195, -268 + hb, 22), circ(240, -270 + hb, 20));
    } else if (pose === 'sit') {
      parts.push(ell(-20, -170 + breathe * 0.5, 150, 175), ell(20, -60, 150, 60), rr(70, -150, 60, 150, 26), rr(140, -150, 56, 150, 26), circ(60, -350 + breathe, 72), ell(130, -334 + breathe, 50, 32, 0.12), circ(30, -412 + breathe, 22), circ(84, -414 + breathe, 20));
    } else { // upright: lift 0 = arms at chest, 1 = stone overhead; swing 0..1 brings it forward and down
      const lift = o.lift ?? 0, sw = o.swing ?? 0;
      parts.push(rr(-95, -170, 86, 170, 34), rr(10, -170, 86, 170, 34), ell(0, -330 + breathe, 160, 205), ell(-10, -470 + breathe, 130, 90), circ(40, -590 + breathe, 80), ell(118, -572 + breathe, 54, 34, 0.12), circ(4, -656 + breathe, 25), circ(70, -660 + breathe, 23));
      const hx = lerp(lerp(70, 20, lift), 330, sw), hy = lerp(lerp(-420, -800, lift), -250, ease(sw));
      parts.push({ s: (() => { const p = new Path2D(); p.moveTo(-90, -470); p.quadraticCurveTo(-120, (hy - 470) / 2 - 40, hx - 70, hy + 10); p.moveTo(100, -470); p.quadraticCurveTo(140, (hy - 470) / 2 - 40, hx + 70, hy + 10); return p; })(), w: 74 });
      HX = hx; HY = hy;
    }
    rimDraw(parts, rim, rimA, [7, -5], o.body || '#03050A');
    if (pose === 'up' && o.hands) o.hands(HX, HY);
    if (o.eye !== false) { const ex = pose === 'sit' ? 92 : pose === 'up' ? 70 : 240, ey = pose === 'sit' ? -362 : pose === 'up' ? -612 : -218; P(circ(ex, ey, 6), o.eyeCol || 'rgba(246,210,122,0.9)', null); }
  });
}
// front-facing seated bear
function bearFront(x, y, s, t, o = {}) {
  withT(x, y, s, 0, () => { const br = Math.sin(t * 2) * 5; const rim = o.rim || 'rgba(127,224,220,0.8)';
    const parts = [ell(0, -230 + br * 0.5, 220, 240), ell(-150, -40, 90, 50), ell(150, -40, 90, 50), circ(0, -520 + br, 125), circ(-100, -625 + br, 42), circ(100, -625 + br, 42), ell(0, -480 + br, 58, 44)];
    rimDraw(parts, rim, 0.8, [0, -5], '#03050A');
    P(circ(-45, -540 + br, 9), BB.gold, null); P(circ(45, -540 + br, 9), BB.gold, null); alpha(0.7, () => P(ell(0, -492 + br, 20, 13), '#0E1218', null)); });
}
// lying sleeper (on his back, head to the right; ground y=0)
function sleeper(x, y, s, t, o = {}) {
  withT(x, y, s, 0, () => { const br = Math.sin(t * 1.4) * 3; const col = o.col || '#04060C';
    const body = new Path2D(); body.moveTo(-320, 0); body.quadraticCurveTo(-330, -60, -250, -70); body.lineTo(-120, -90 - br); body.quadraticCurveTo(60, -120 - br, 170, -85); body.lineTo(200, 0); body.closePath();
    ctx.save(); ctx.translate(0, -4); P(body, 'rgba(127,224,220,0.4)', null); ctx.restore(); P(body, col, null);
    P(poly([-180, -60, -120, -170, -70, -70]), col, null); // raised knee
    P(ell(260, -60, 62, 54), col, null); P(ell(300, -100, 30, 22), col, null); // head + nose profile up
    P(ell(240, -105, 70, 32, -0.2), col, null); // turban
    alpha(0.9, () => { ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.8)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(260, -60, 62, 54, 0, -1.9, -0.2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(300, -100, 30, 22, 0, -2.6, 0.2); ctx.stroke(); ctx.restore(); });
    if (o.zz) alpha(o.zz * (0.5 + 0.5 * Math.sin(t * 2)), () => { txt('z', 340, -190 - (t * 30) % 60, 40, 'rgba(220,235,255,0.7)', 'Oswald', 700); txt('z', 380, -250 - (t * 30) % 60, 30, 'rgba(220,235,255,0.5)', 'Oswald', 700); });
  });
}
// coiling dragon around a point (cx,cy); k = grip 0..1; hp = head pull back 0..1
function dragon(cx, cy, s, t, k = 1, hp = 0, part = 'all') {
  withT(cx, cy, s, 0, () => {
    const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; const a = -1.2 + u * 9.0; const r = lerp(330, 150, u) * lerp(1.5, 1, k) + Math.sin(t * 3 + u * 10) * 8; pts.push([Math.cos(a) * r * 1.1, Math.sin(a) * r * 0.45 - 150 + u * 40]); }
    const tail = pts[0];
    if (part !== 'head') { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = new Path2D(); pts.forEach(([X, Y], i) => i ? path.lineTo(X, Y) : path.moveTo(X, Y));
    ctx.strokeStyle = 'rgba(90,220,170,0.45)'; ctx.lineWidth = 84; ctx.translate(0, -5); ctx.stroke(path); ctx.translate(0, 5);
    ctx.strokeStyle = '#05100C'; ctx.lineWidth = 76; ctx.stroke(path);
    ctx.setLineDash([10, 26]); ctx.strokeStyle = 'rgba(90,220,170,0.35)'; ctx.lineWidth = 40; ctx.stroke(path); ctx.setLineDash([]);
    ctx.restore(); }
    if (part === 'coil') return;
    const [hx0, hy0] = pts[pts.length - 1]; const hx = hx0 + 120 - hp * 260, hy = hy0 - 260 - hp * 120;
    ctx.save(); ctx.strokeStyle = '#05100C'; ctx.lineWidth = 70; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx0, hy0); ctx.quadraticCurveTo(hx0 + 160, hy0 - 60, hx, hy); ctx.stroke(); ctx.restore();
    withT(hx, hy, 1, -0.35 - hp * 0.6, () => { const jaw = 0.35 + 0.15 * Math.sin(t * 6);
      P(poly([-40, -40, 120, -30, 170, -10, 60, 6, -40, 20]), '#05100C', 'rgba(90,220,170,0.6)', 3);
      withT(0, 10, 1, jaw, () => P(poly([-30, 0, 150, 10, 60, 40, -30, 30]), '#05100C', 'rgba(90,220,170,0.6)', 3));
      for (let i = 0; i < 5; i++) P(poly([40 + i * 22, -6, 50 + i * 22, 12, 60 + i * 22, -6]), '#E8E2D0', null);
      glow(40, -22, 40, BB.red, 0.8); P(circ(40, -22, 8), '#FF6A4A', null);
      P(poly([-30, -40, -90, -110, -10, -50]), '#05100C', null); });
  });
}
// galloping horse + rider with mace (facing right, hooves on y=0). ph = gallop phase, mace angle
function rider(x, y, s, t, o = {}) {
  const ph = o.ph ?? t * 9, rim = o.rim || 'rgba(246,210,122,0.85)';
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); const bob = Math.sin(ph * 2) * 10;
    const parts = [];
    [[-150, 0], [-110, 1.6], [120, 3.1], [160, 4.4]].forEach(([lx, p]) => { const a = Math.sin(ph + p) * 0.6; parts.push({ s: (() => { const q = new Path2D(); q.moveTo(lx, -230 + bob); const kx = lx + Math.sin(a) * 60, ky = -120 + bob; q.lineTo(kx, ky); q.lineTo(kx + Math.sin(a + 0.6) * 60, -6 + Math.max(0, -Math.cos(ph + p)) * -30); return q; })(), w: 26 }); });
    parts.push(ell(0, -270 + bob, 210, 82, -0.04));
    parts.push({ s: (() => { const q = new Path2D(); q.moveTo(160, -300 + bob); q.quadraticCurveTo(230, -400 + bob, 250, -440 + bob); return q; })(), w: 60 });
    parts.push(ell(300, -440 + bob, 76, 34, 0.5));
    parts.push(poly([240, -470 + bob, 250, -520 + bob, 268, -476 + bob]));
    parts.push({ s: (() => { const q = new Path2D(); q.moveTo(-200, -300 + bob); q.quadraticCurveTo(-290, -260 + bob + Math.sin(ph) * 30, -300, -170 + bob); return q; })(), w: 26 });
    // rider
    parts.push(poly([-60, -330 + bob, 50, -330 + bob, 40, -520 + bob, -30, -520 + bob]), circ(10, -565 + bob, 38), ell(4, -595 + bob, 50, 22));
    const ma = o.mace ?? -1.4; const sx = 20, sy = -480 + bob; const mx = sx + Math.cos(ma) * 160, my = sy + Math.sin(ma) * 160;
    parts.push({ s: (() => { const q = new Path2D(); q.moveTo(sx, sy); q.lineTo(mx, my); return q; })(), w: 22 }, circ(mx, my, 30));
    parts.push({ s: (() => { const q = new Path2D(); q.moveTo(-40, -330 + bob); q.lineTo(-20, -240 + bob); return q; })(), w: 22 });
    rimDraw(parts, rim, 0.85, [-5, -4], '#030409');
    // cloak
    alpha(0.95, () => P(poly([-30, -510 + bob, -170 - Math.sin(t * 12) * 30, -420 + bob, -150, -350 + bob, -40, -360 + bob]), '#030409', null));
  });
}
function snakeCurve(x0, y0, x1, y1, t, w = 14, k = 1, wig = 30, col = '#050706', rim = 'rgba(160,240,190,0.6)') {
  if (k <= 0) return; const n = 30; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pt = u => [lerp(x0, x1, u) + Math.sin(u * 9 - t * 8) * wig * (1 - u * 0.5), lerp(y0, y1, u) + Math.cos(u * 9 - t * 8) * wig * 0.35];
  const p = new Path2D(); for (let i = 0; i <= Math.round(n * k); i++) { const [X, Y] = pt(i / n); i ? p.lineTo(X, Y) : p.moveTo(X, Y); }
  ctx.strokeStyle = rim; ctx.lineWidth = w + 5; ctx.stroke(p); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(p);
  const [hx, hy] = pt(k); P(ell(hx, hy, w * 1.2, w * 0.8), col, rim, 2); P(circ(hx + 4, hy - 3, 2.5), '#FF5A3A', null); ctx.restore();
}
function vhs(t, k) { if (k <= 0) return; alpha(k, () => { ctx.fillStyle = 'rgba(10,20,40,0.35)'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const y = ((rnd(i) * H + t * 2400 * (1 + rnd(i + 2))) % H); ctx.fillStyle = `rgba(220,235,255,${0.08 + 0.14 * rnd(i + 5)})`; ctx.fillRect(0, y, W, 3 + rnd(i + 9) * 10); }
  ctx.font = '700 64px Oswald'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.fillText('◀◀  REWIND', 110, 300); }); }

// =============================== SCENES ===============================
DRAW.sc1 = (t, d) => { // cold open: bear lifts the millstone over the sleeper against the moon
  const u = lt('h1'); const lift = easeOut(seg(u, 0.0, 1.0)); const sw = ease(seg(u, wts('h1', 'smashed') + 0.15, wts('h1', 'stone') + 0.45));
  glade(t, d, { cam: { zoom: lerp(1.12, 1.2, ease(t / d)), px: 0, cy: 1000 }, mx: 700, my: 760, mr: 230,
    mid: () => { sleeper(430, 1500, 1.0, t, { zz: 1 - lift }); bFlies(720, 1430, 90, t, 6, 1, 3, 1.4);
      bear(840, 1505, 0.95, t, { pose: 'up', lift, swing: sw, f: -1, hands: (hx, hy) => { millstone(hx, hy - 40, 125, t * 0.2, 0.9); } }); } });
  const kh = seg(u, 0.0, 0.25), kg = kw('h1', 'smashed', 0.1, 0.3);
  bigText('HIS LOYAL FRIEND...', W / 2, 1270, 88, '#FFFFFF', kh);
  bigText('SMASHED A STONE INTO HIS FACE', W / 2, 1390, 52, BB.gold, kg);
  const kf = seg(u, wts('h1', 'face') + 0.05, wts('h1', 'face') + 0.15), kr = seg(u, wts('h1', 'face') + 0.4, wts('h1', 'face') + 0.7);
  if (kf > 0) { ctx.fillStyle = `rgba(0,0,0,${kf * (1 - 0.55 * kr)})`; ctx.fillRect(0, 0, W, H); flash(u - wts('h1', 'face') - 0.05, '255,255,255', 0.12, 0.5); }
  vhs(t, kr * 0.8);
};
DRAW.sc2 = (t, d) => { // rewind, then the rescue from the dragon in a ravine
  const u = lt('n2'); const rw = 1 - seg(u, wts('n2', 'a') - 0.1, wts('n2', 'a') + 0.1);
  if (rw > 0.01) { const back2 = 1 - seg(u, 0, wts('n2', 'a'));
    glade(t, d, { cam: { zoom: 1.2, px: 0, cy: 1000 }, mx: 700, my: 760, mr: 230, mid: () => { sleeper(430, 1500, 1.0, t); bear(840, 1505, 0.95, t, { pose: 'up', lift: back2, f: -1, hands: (hx, hy) => millstone(hx, hy - 40, 125, -t, 0.9) }); } });
    vhs(t, rw); if (seg(u, 0.4, 1) > 0) alpha(seg(u, 0.4, 1) * 0.9, () => chipTop('A STORY FROM THE MASNAVI · BOOK II', 420)); return; }
  const kg = kw('n2', 'saves', 0.2, 0.9), kd = kw('n2', 'dragon', 0.1, 0.8);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(20, -20, ease(t / d)), cy: 1100 };
  layers(liftL([
    { z: 0.02, draw: () => { fullFill(grad(0, 1500, '#02040C', '#0A2240')); starsT(t, 120, 800, 7); moon(540, 560, 150, t); } },
    { z: 0.2, haze: 0.06, draw: () => { P(poly([-300, 0, 330, 0, 280, 500, 360, 900, 250, 1300, 380, 2100, -300, 2100]), '#071428', null); P(poly([W + 300, 0, 760, 0, 820, 420, 720, 900, 840, 1300, 700, 2100, W + 300, 2100]), '#071428', null); } },
    { z: 0.4, draw: () => { P(poly([-300, 300, 200, 300, 160, 800, 240, 1200, 120, 2100, -300, 2100]), '#040C1A', 'rgba(127,224,220,0.35)', 4); P(poly([W + 300, 260, 880, 260, 930, 700, 840, 1150, 960, 2100, W + 300, 2100]), '#040C1A', 'rgba(127,224,220,0.35)', 4); } },
    { z: 0.6, draw: () => { P(rr(-500, 1540, W + 1000, 900, 0), grad(1540, 1920, '#050A14', '#010205'), null);
      const shake = (1 - kd) * Math.sin(t * 30) * 6;
      dragon(560, 1450, 0.9, t, 1 - kd * 0.9, kd, 'coil');
      bear(500 + shake, 1560, 0.72, t, { pose: 'up', lift: 0.15, rim: 'rgba(127,224,220,0.95)' });
      dragon(560, 1450, 0.9, t, 1 - kd * 0.9, kd, 'head');
      if (kg > 0) { const rx = lerp(-160, 180, easeOut(kg)); robed(rx, 1560, 0.95, t, { walk: kg < 1 ? t * 9 : undefined, staff: true, rim: BB.gold, rimA: 1, lean: 0.1 });
        if (kd > 0) { flash(u - wts('n2', 'dragon'), '246,210,122', 0.25, 0.5); for (let i = 0; i < 10; i++) { const a = i * 0.63; glow(560 + Math.cos(a) * 200 * kd, 1300 + Math.sin(a) * 120 * kd, 12, BB.gold, 0.7 * (1 - kd)); } } } } },
    { z: 1.1, blur: 6, draw: () => { for (let i = 0; i < 5; i++) { const x = 900 + i * 50, h = 260 + rnd(i) * 220; line(x, 1980, x + Math.sin(t + i) * 30, 1980 - h, '#010204', 18); } } },
  ], 230), cam);
  dust(t, 40, [0, 400, W, 1100], '190,215,255', 5);
};
DRAW.sc3 = (t, d) => { // the grateful bear never leaves his side: walking a ridge path at night
  const u = lt('n3'); const kg = kw('n3', 'grateful', 0.1, 0.5), ks = kw('n3', 'side', 0.1, 0.5);
  glade(t, d, { cam: { zoom: 1.04, px: lerp(-160, 160, t / d), cy: 1000 }, tree: false, mx: 820, my: 430, mr: 120,
    near: () => { const wx = 520 + lerp(-160, 160, t / d) * 0.62; robed(wx + 120, 1640, 0.95, t, { walk: t * 6, staff: true, rim: BB.teal2, rimA: 0.9 });
      bear(wx - 230, 1650, 0.62, t, { pose: 'walk', walk: t * 6 + 1, rim: BB.gold }); } });
  if (ks > 0) { alpha(ks, () => { for (let i = 0; i < 3; i++) glow(470 + i * 60, 1460, 30, BB.gold, 0.25); }); }
};
DRAW.sc4 = (t, d) => { // a passer-by with a lantern warns him; the man calls him jealous
  const u = lt('n4'); const kp = kw('n4', 'passer', 0.2, 0.8), kd = kw('n4', 'drive', 0.1, 0.35), kj = kw('n4', 'jealous', 0.1, 0.35), km = kw('n4', 'man', 0.1, 0.4);
  glade(t, d, { cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, cy: 1050 }, mx: 300, my: 480, mr: 110, treeX: 120,
    near: () => { bear(300, 1660, 0.6, t, { pose: 'sit', rim: BB.teal2 }); robed(540, 1660, 0.9, t, { wave: km > 0 ? 1 : undefined, rim: BB.teal2, rimA: 0.9, f: 1 });
      const px = lerp(1250, 860, easeOut(kp)); robed(px, 1660, 0.88, t, { walk: kp < 1 ? t * 6 : undefined, f: -1, point: kd > 0 ? Math.PI * 1.08 : undefined, rim: BB.amber, rimA: 0.9 });
      lantern(px - 70, 1330, 0.5, t, 20); } });
  sayBubble(800, 700, kd * kout('n4', 'man'), 'DRIVE IT AWAY!', BB.amber, 56);
  sayBubble(540, 700, kj, 'YOU\'RE JEALOUS.', '#FF8A70', 56, true);
};
DRAW.sc5 = (t, d) => { // he naps; flies land on his face; the bear swats... they come back
  const u = lt('n5'); const kf = kw('n5', 'flies', 0.1, 0.5), ksw = seg(u, wts('n5', 'swats') - 0.05, wts('n5', 'swats') + 0.35), kb = seg(u, wts('n5', 'back') - 0.1, wts('n5', 'back') + 0.5);
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1000 };
  layers([
    { z: 0.05, draw: () => { fullFill(grad(0, H, '#030812', '#0A1E36')); moon(880, 300, 90, t); starsT(t, 60, 700, 9); } },
    { z: 0.3, blur: 4, draw: () => { oldTree(980, 1180, 1.2); } },
    { z: 0.6, draw: () => { P(rr(-400, 1120, W + 800, 1000, 0), grad(1120, 1920, '#060C18', '#010205'), null); glow(560, 900, 380, '#6F9CCF', 0.28); sleeper(-40, 1120, 2.1, t, { zz: 1 - kf });
      // flies on the face
      const fx = -40 + 2.1 * 290, fy = 1120 - 2.1 * 110; const away = ksw * (1 - kb);
      for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * 2; const land = 1 - away; const ox = Math.cos(a) * (30 + 260 * away) + (i - 2) * 26 * land, oy = Math.sin(a) * (20 + 200 * away) - 260 * away + Math.sin(t * 20 + i) * 3;
        if (kf > 0) alpha(kf, () => bFly(fx + ox * (1 - kf * land * 0.6), fy + oy - (1 - kf) * 300, 2.8, t, i + 3)); } } },
    { z: 0.85, draw: () => { // the bear paw sweeping in from the right
      const pa = ksw > 0 ? Math.sin(ksw * Math.PI) : 0; const px = lerp(1300, 860, pa), py = lerp(560, 760, pa);
      withT(px, py, 1.6, -0.6 + pa * 0.5, () => { rimDraw([ell(0, 0, 150, 90), circ(-120, -50, 30), circ(-140, 0, 30), circ(-120, 50, 30), rr(40, -60, 400, 120, 50)], 'rgba(127,224,220,0.9)', 0.8, [-4, -4], '#03050A'); for (let i = -1; i <= 1; i++) line(-150, i * 45, -190, i * 52, '#C9C2B0', 6); });
      if (pa > 0.2) alpha(pa, () => { ctx.save(); ctx.strokeStyle = 'rgba(220,235,255,0.5)'; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(1000, 1000, 300 + i * 40, 3.5, 4.3); ctx.stroke(); } ctx.restore(); }); } },
  ], cam);
  if (kb > 0) bigText('THEY COME BACK.', W / 2, 300, 84, BB.gold, kb);
};
DRAW.sc6 = (t, d) => { // the bear fetches a huge stone... and strikes at the flies (cut before impact)
  const u = lt('n6'); const lift = easeOut(seg(u, wts('n6', 'fetches') - 0.1, wts('n6', 'stone') + 0.2)); const sw = ease(seg(u, wts('n6', 'strikes'), wts('n6', 'flies') + 0.1));
  glade(t, d, { cam: { zoom: lerp(1.15, 1.32, ease(t / d)), px: 0, cy: 1150 }, mx: 560, my: 560, mr: 260, tree: false,
    mid: () => { bFlies(760, 1450, 80, t, 7, 1 + sw * 3, 5, 1.6);
      bear(460, 1520, 1.05, t, { pose: 'up', lift, swing: sw, eyeCol: '#FF6A4A', hands: (hx, hy) => millstone(hx, hy - 40, 140, t * 0.3, 0.9) }); } });
  if (lift > 0.9 && sw < 0.05) glow(560, 700, 500, '#FFFFFF', 0.05);
  const ki = seg(u, wts('n6', 'flies') + 0.05, wts('n6', 'flies') + 0.2); if (ki > 0) { ctx.fillStyle = `rgba(0,0,0,${ki})`; ctx.fillRect(0, 0, W, H); }
  flash(u - wts('n6', 'flies') - 0.05, '255,240,220', 0.15, 0.45);
  if (ki > 0.8) { for (let i = 0; i < 18; i++) { const tt = u - wts('n6', 'flies'); glow(540 + Math.cos(i) * tt * 600, 1300 - Math.abs(Math.sin(i * 1.7)) * tt * 700, 8, BB.gold, 0.6 * (1 - seg(tt, 0.2, 1))); } }
};
DRAW.sc7 = (t, d) => { // quote card: the love of a fool is the love of a bear
  glade(t, d, { cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 1000 }, mx: 540, my: 380, mr: 120,
    mid: () => { millstone(640, 1440, 110, 0.3, 0.7); bFlies(640, 1280, 110, t, 6, 1, 9, 1.3); bear(900, 1505, 0.6, t, { pose: 'sit', f: -1, rim: BB.teal2 }); } });
  ctx.fillStyle = 'rgba(2,4,10,0.35)'; ctx.fillRect(0, 0, W, H);
  quoteCard('q1', 0, 'The love of a fool is for sure the love of a bear: his hate is love and his love is hate.', '— Masnavi, Book II (tr. Nicholson)', ['fool', 'bear', 'hate', 'love'], { cy: 760, size: 70, in: -0.2 });
};
DRAW.sc8 = (t, d) => { // modern office at night: the coworker who "defends" you with a reply-all; his wall shadow is a bear
  const u = lt('n7'); const kd = kw('n7', 'defend', 0.1, 0.4), kr = kw('n7', 'reply', 0.1, 0.3), ko = kw('n7', 'office', 0.1, 0.5);
  const cam = { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 1000 };
  layers([
    { z: 0.05, draw: () => { fullFill('#05070D'); P(rr(-200, -200, W + 400, 1800, 0), '#0B0E16', null); P(rr(70, 200, 520, 720, 8), grad(200, 920, '#0A1830', '#14284A'), '#1A2640', 6);
      for (let i = 0; i < 18; i++) { const x = 100 + rnd(i) * 440, h = 150 + rnd(i + 3) * 380; P(rr(x, 920 - h, 40 + rnd(i + 5) * 50, h, 2), '#08101E', null); for (let j = 0; j < 6; j++) if (rnd(i * 7 + j) > 0.55) P(rr(x + 8, 920 - h + 20 + j * 50, 10, 14, 1), 'rgba(255,214,150,0.6)', null); }
      line(330, 200, 330, 920, '#1A2640', 8); line(70, 540, 590, 540, '#1A2640', 8); glow(800, 700, 460, '#FFB45A', 0.3); P(rr(600, 200, 480, 1200, 0), 'rgba(60,40,24,0.25)', null); } },
    { z: 0.3, draw: () => { // wall shadow: a bear, arms up
      const sh = 0.35 + 0.35 * kd; alpha(sh, () => withT(790, 1180, 1.05, 0, () => { ctx.scale(-1, 1); bear(0, 0, 1, t, { pose: 'up', lift: kr, rim: null, rimA: 0, halo: 0, body: 'rgba(0,0,0,0.95)', eye: false }); })); } },
    { z: 0.55, draw: () => { P(rr(-200, 1360, W + 400, 70, 6), '#1A1410', null); P(rr(-200, 1430, W + 400, 600, 0), '#07060A', null);
      // laptop
      withT(430, 1360, 0.95, 0, () => { P(poly([-300, 0, 300, 0, 330, 30, -330, 30]), '#2A2E36', null); P(rr(-280, -400, 560, 390, 14), '#111418', '#2A2E36', 6);
        P(rr(-262, -384, 524, 358, 6), '#EEF2F8', null); glow(0, -200, 420, '#9FC4FF', 0.25);
        txt('To:  All Staff  (48)', -240, -350, 30, '#1A1E26', 'Montserrat', 700, 'left'); txt('Re: the deadline', -240, -306, 28, '#3A4250', 'Montserrat', 600, 'left');
        for (let i = 0; i < 4; i++) P(rr(-240, -260 + i * 34, 380 - i * 50, 14, 7), '#C8CFDA', null);
        txt('LET ME BE VERY CLEAR...', -240, -112, 26, '#B3232E', 'Montserrat', 900, 'left');
        withT(150, -70, 1 + 0.12 * Math.sin(kr * Math.PI), 0, () => { P(rr(-100, -28, 200, 56, 28), kr > 0 ? '#E2503A' : '#2E6BE6', null); txt('REPLY ALL', 0, 2, 28, '#fff', 'Montserrat', 900); }); });
      // coworker silhouette (back three-quarter) typing
      withT(960, 1560, 1.0, 0, () => { const ty = Math.sin(t * 18) * 4 * (1 - kr); rimDraw([ell(0, -200, 170, 210), circ(-10, -470, 92), { s: (() => { const q = new Path2D(); q.moveTo(-120, -300); q.lineTo(-300, -150 + ty); return q; })(), w: 54 }], BB.amber, 0.8, [-5, -4], '#04050A'); });
      if (ko > 0) for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.36; const r = 120 + 520 * easeOut(ko); withT(430 + Math.cos(a) * r, 1000 + Math.sin(a) * r * 0.9, back(clamp(ko * 1.5 - i * 0.08)), 0, () => { P(rr(-38, -26, 76, 52, 8), '#F6F2E8', '#111', 3); P(poly([-38, -26, 0, 4, 38, -26]), null, '#111', 3); }); } } },
  ], cam);
  if (ko > 0) bigText('48 PEOPLE', W / 2, 300, 96, '#FF8A70', ko);
};
DRAW.sc9 = (t, d) => { // the story right before: a rider sees a snake crawl into a sleeper's mouth... beats him till he throws it up
  const u = lt('n8'); const kr = seg(u, wts('n8', 'rider') - 0.3, wts('n8', 'sees') + 0.2), ksn = seg(u, wts('n8', 'snake') - 0.1, wts('n8', 'mouth') + 0.1);
  const kb = seg(u, wts('n8', 'beats') - 0.1, wts('n8', 'throws')), kt = seg(u, wts('n8', 'throws') - 0.05, wts('n8', 'up') + 0.3), kop = kw('n8', 'opposite', 0.1, 0.4);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(30, -30, ease(t / d)), cy: 1100 };
  layers(liftL([
    { z: 0.02, draw: () => { fullFill(grad(0, 1400, '#060A1C', '#3A2A3A')); glow(W / 2, 1250, 900, '#E28A4A', 0.35); glow(W / 2, 1300, 300, '#FFD08A', 0.4); starsT(t, 80, 700, 11); } },
    { z: 0.2, haze: 0.05, draw: () => { ridge(1260, 120, '#120E1E', 5.1, 'rgba(255,190,120,0.35)'); } },
    { z: 0.5, draw: () => { P(rr(-500, 1380, W + 1000, 1400, 0), grad(1380, 2300, '#0A0710', '#010103'), null); oldTree(860, 1420, 0.7, '#05040A', 'rgba(255,190,120,0.35)'); } },
    { z: 0.65, draw: () => {
      const G = 1560; const runX = lerp(600, 700, ease(kb)); glow(lerp(600, 700, kb), G - 160, 360, '#E28A4A', 0.32);
      if (kb <= 0) { sleeper(560, G - 20, 0.95, t, { col: '#05040A' }); snakeCurve(1060, G - 30, lerp(1060, 850, ksn), lerp(G - 30, G - 100, ksn), t, 13, Math.max(0.05, ksn), 16); }
      else if (kt < 0.45) robed(runX, G, 0.9, t, { walk: t * 12, col: '#05040A', f: 1, lean: 0.15, rim: 'rgba(255,190,120,0.9)', rimA: 1 });
      else { robed(700, G, 0.9, t, { col: '#05040A', f: 1, lean: 0.5, rim: 'rgba(255,190,120,0.9)', rimA: 1 }); const k2 = ease(seg(kt, 0.45, 1)); snakeCurve(860, G - 330, lerp(860, 960, k2), lerp(G - 330, G - 20, k2), t, 16, 1, 18); }
      if (kt > 0.35 && kt < 0.9) flash((kt - 0.35) * 2, '255,230,180', 0.3, 0.3);
      const rx = kb > 0 ? lerp(110, 330, ease(kb)) : lerp(-500, 110, easeOut(kr));
      const mace = kb > 0 && kt < 0.45 ? -1.4 + Math.abs(Math.sin(u * 8)) * 1.6 : -1.4;
      rider(rx, G + 20, 0.95, t, { ph: kb > 0 && kt < 0.6 ? t * 9 : (kr < 1 ? t * 9 : 0.4), mace, rim: 'rgba(255,190,120,0.9)' }); } },
    { z: 1.1, blur: 6, draw: () => { for (let i = 0; i < 6; i++) { const x = -40 + i * 46, h = 240 + rnd(i) * 200; line(x, 1980, x + Math.sin(t + i) * 30, 1980 - h, '#010103', 18); } } },
  ], 380), cam);
  dust(t, 40, [0, 900, W, 700], '255,200,140', 12);
  alpha(seg(u, 0.0, 0.25) * (1 - kw('n8', 'rider', 0.3, 0.3)), () => chipTop('THE STORY RIGHT BEFORE IT', 300));
  if (kop > 0) bigText('THE OPPOSITE', W / 2, 440, 96, BB.gold, kop * kout('n8', 'rider'));
};
DRAW.sc10 = (t, d) => { // split: hurt by a stranger... saved  |  loved by a friend... crushed
  const u = lt('n9'); const k1 = kw('n9', 'hurt', 0.1, 0.35), k2 = kw('n9', 'saved', 0.1, 0.35), k3 = kw('n9', 'loved', 0.1, 0.35), k4 = kw('n9', 'crushed', 0.1, 0.35);
  const split = 930; const zm = lerp(1.0, 1.05, ease(t / d));
  // top: warm dusk, rider + kneeling saved man, snake on the ground
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, split); ctx.clip();
  withT(W / 2, 600, zm, 0, () => withT(-W / 2, -600, 1, 0, () => { fullFill(grad(0, split, '#0A0A1C', '#4A3030')); glow(W / 2, 760, 700, '#E28A4A', 0.35); ridge(760, 90, '#120E1E', 5.1, 'rgba(255,190,120,0.3)'); P(rr(-100, 860, W + 200, 300, 0), '#05040A', null);
    rider(330, 880, 0.62, t, { ph: 0.4, mace: -1.0, rim: 'rgba(255,190,120,0.9)' }); robed(720, 880, 0.6, t, { lean: 0.5, col: '#05040A', rim: 'rgba(255,190,120,0.9)', rimA: 0.9 }); snakeCurve(840, 868, 1000, 872, t * 0.3, 9, 1, 8); }));
  ctx.restore();
  // bottom: moonlit glade, bear with the stone over the sleeper
  ctx.save(); ctx.beginPath(); ctx.rect(0, split, W, H - split); ctx.clip();
  withT(W / 2, 1500, zm, 0, () => withT(-W / 2, -1500, 1, 0, () => { fullFill(grad(split, H, '#02040C', '#0C2848')); moon(820, 1180, 110, t); starsT(t, 60, 1300, 13); ridge(1560, 110, BB.ridge2, 2.7, 'rgba(127,224,220,0.3)'); P(rr(-100, 1640, W + 200, 400, 0), '#010205', null);
    sleeper(380, 1650, 0.7, t); bear(700, 1650, 0.62, t, { pose: 'up', lift: 1, f: -1, eyeCol: '#FF6A4A', hands: (hx, hy) => millstone(hx, hy - 30, 100, 0.3, 0.9) }); }));
  ctx.restore();
  P(rr(0, split - 4, W, 8, 0), BB.gold, null);
  bigText('HURT', 240, 200, 92, '#FF8A70', k1); bigText('→ SAVED', 720, 200, 92, BB.gold, k2);
  bigText('LOVED', 220, 1030, 92, '#FFFFFF', k3); bigText('→ CRUSHED', 750, 1030, 84, BB.red, k4);
};
DRAW.sc11 = (t, d) => { // action: before you help anyone today, ask one question: a fix... or an ear?
  const u = lt('n10'); const kq = kw('n10', 'question', 0.1, 0.4), kf = kw('n10', 'fix', 0.1, 0.35), ke = kw('n10', 'ear', 0.1, 0.35);
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 1150 };
  layers(liftL([
    { z: 0.03, draw: () => { fullFill(grad(0, 1500, '#02040C', '#0E2440')); starsT(t, 90, 900, 15); moon(220, 620, 80, t); } },
    { z: 0.2, haze: 0.06, draw: () => { for (let i = 0; i < 12; i++) { const x = -40 + i * 100, h = 260 + rnd(i) * 360; P(rr(x, 1300 - h, 80, h, 2), '#06101E', null); for (let j = 0; j < 5; j++) if (rnd(i * 5 + j) > 0.6) P(rr(x + 20, 1300 - h + 30 + j * 60, 14, 18, 1), 'rgba(255,214,150,0.5)', null); } } },
    { z: 0.45, draw: () => { P(rr(-400, 1300, W + 800, 1400, 0), grad(1300, 2300, '#060A12', '#010205'), null);
      // lamp
      line(860, 1560, 860, 880, '#0A0C10', 16); P(rr(820, 850, 80, 40, 10), '#0A0C10', null); glow(860, 900, 420 * flick(t), '#FFB45A', 0.35); glow(860, 900, 90, '#FFE2A0', 0.6); beam(860, 900, 40, 600, 1560, 700, '255,190,120', 0.12);
      // bench
      P(rr(250, 1430, 560, 26, 8), '#140E0A', null); P(rr(250, 1340, 560, 22, 8), '#140E0A', null); line(290, 1456, 290, 1560, '#0A0806', 14); line(770, 1456, 770, 1560, '#0A0806', 14);
      // venting friend (slumped, head in hand) + listener leaning in
      robed(400, 1560, 0.72, t, { lean: 0.22, rim: BB.amber, rimA: 0.8 }); robed(650, 1560, 0.72, t, { f: -1, lean: -0.12 + 0.05 * kq, rim: BB.teal2, rimA: 0.85 });
      // scribble cloud over the venting friend
      alpha(0.8 * (1 - kf), () => { ctx.save(); ctx.strokeStyle = 'rgba(255,138,112,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i < 40; i++) { const a = i * 0.9 + t * 4; ctx.lineTo(400 + Math.cos(a) * (40 + (i % 5) * 8), 1130 + Math.sin(a * 1.3) * 30); } ctx.stroke(); ctx.restore(); }); } },
  ], 330), { zoom: cam.zoom * 1.25, px: cam.px, cy: 1000 });
  sayBubble(640, 700, kq * (1 - kf), '?', BB.teal2, 80);
  [[300, 'A FIX?', kf, '#FF8A70'], [780, 'AN EAR?', ke, BB.gold]].forEach(([x, s, k, c]) => { if (k > 0) withT(x, 430, back(k), (x < 540 ? -0.04 : 0.04), () => { P(rr(-200, -90, 400, 180, 30), 'rgba(10,8,8,0.82)', c, 5); txt(s, 0, 4, 76, c, 'Montserrat', 900); }); });
  if (kf > 0) bigText('ASK FIRST', W / 2, 260, 70, '#FFFFFF', kq);
};
DRAW.sc12 = (t, d) => { // who's the bear in your life... or were you the bear?
  const u = lt('n11'); const kb = kw('n11', 'bear', 0.1, 0.4), kw2 = kw('n11', 'were', 0.1, 0.4);
  glade(t, d, { cam: { zoom: lerp(1.0, 1.12, ease(t / d)), px: 0, cy: 1100 }, mx: 830, my: 900, mr: 150, tree: false,
    mid: () => { bearFront(540, 1520, 1.05 + 0.04 * kw2, t, { rim: kw2 > 0 ? BB.gold : 'rgba(127,224,220,0.8)' }); } });
  bigText("WHO'S THE BEAR", W / 2, 260, 92, '#FFFFFF', kb);
  bigText('...OR WERE YOU?', W / 2, 380, 84, BB.gold, kw2);
};
DRAW.sc13 = (t, d) => { // the flies always come back; choose who holds the stone; Follow Awazzzz + end card
  const u = lt('n12'); const kf = kw('n12', 'flies', 0.1, 0.4), kc = kw('n12', 'choose', 0.1, 0.4); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85));
  glade(t, d, { cam: { zoom: lerp(1.18, 1.05, ease(t / d)), px: 0, cy: 1150 }, mx: 760, my: 480, mr: 150,
    mid: () => { millstone(560, 1450, 120, 0.2 + t * 0.02, 0.8); bFlies(560, 1290, 130 - 30 * kf, t, 8, 1, 17, 1.4); } });
  if (endK < 1) { bigText('THE FLIES COME BACK.', W / 2, 300, 76, '#FFFFFF', kf * (1 - endK));
    bigText('CHOOSE WHO HOLDS THE STONE', W / 2, 420, 56, BB.gold, kc * (1 - endK)); }
  if (endK > 0) { ctx.fillStyle = `rgba(2,3,8,${0.62 * endK})`; ctx.fillRect(0, 0, W, H);
    const k = endK, tt = GT - (TOTAL - 2.25); const Lg = document.getElementById('logo');
    withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
    bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(tt, 0.1, 0.4));
    bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(tt, 0.3, 0.6), 'Oswald', 700);
    alpha(seg(tt, 0.5, 0.8), () => txt('Rumi · Machiavelli · one idea a day', W / 2, 1080, 46, M.parch, 'CrimsonText', 600));
    const pulse = 1 + 0.04 * Math.sin(tt * 6); withT(W / 2, 1210, back(seg(tt, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); }); }
};

function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0 && s.id !== 'sc2') { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1 && s.id !== 'sc1') { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 2.25) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  glade(t, 3, { cam: { zoom: 1.0, px: 0, cy: 1100 }, lift: 0, mx: 560, my: 760, mr: 250,
    mid: () => { sleeper(400, 1500, 1.0, t); bFlies(690, 1420, 90, t, 6, 1, 3, 1.4); bear(800, 1505, 1.0, t, { pose: 'up', lift: 1, f: -1, eyeCol: '#FF6A4A', hands: (hx, hy) => millstone(hx, hy - 40, 135, 0.4, 1) }); } });
  glow(W / 2, 260, 620, '#000', 0.55); glow(W / 2, 1640, 600, '#000', 0.5);
  withT(W / 2, 110, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText('HIS LOYAL', W / 2, 250, 130, '#FFFFFF', 1);
  bigText('FRIEND...', W / 2, 400, 140, BB.gold, 1);
  bigText('DID THIS.', W / 2, 1650, 130, '#FF6A4A', 1);
  bigText('Rumi · Masnavi, Book II', W / 2, 1780, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
