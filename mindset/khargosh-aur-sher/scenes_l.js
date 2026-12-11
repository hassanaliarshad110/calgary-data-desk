// ===== "The Lion Who Fought His Own Reflection" — Rumi's Voice (Mathnawi Book I, "The Lion and the Beasts",
// tr. R. A. Nicholson 1926). Evening Short, Dec 11 2026.
// New for this episode: a HARE silhouette rig (sit / hop / point), a FRONT-FACING LION FACE (mane, glowing eyes, roar),
// a moonlit SAVANNA with flat-top acacias and a line of animals (deer, jackal, hares), a STONE WELL (side view with
// posts and bucket) and a TOP-DOWN WELL whose water mirrors the lion and hare, a splash burst, a rising round MIRROR
// with the viewer's silhouette, a BLUE GLASS lens that tints a warm dawn world, a PUDDLE whose reflection points back,
// a PHONE with an angry draft and a pause, and a HAND MIRROR on the sand reflecting the moon.
const HH = { ink: '#03050A', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', amber: '#FFB45A', red: '#E2503A',
  grass: '#06100E', grass2: '#0B1A16', stone: '#1A2230', stone2: '#2A3446', water: '#0E3A4C', parch: '#EADBB8' };
const STORY_CHIP = 'Rumi · Masnavi, Book I';

// ---------- rigs
function hare(x, y, s, t, o = {}) { // sitting hare facing right, ~330 px tall incl. ears at s=1, origin = ground under body
  const hop = o.hop ?? -1; const hp = hop >= 0 ? Math.abs(Math.sin(hop)) : 0; const st = hop >= 0 ? Math.sin(hop) : 0;
  withT(x, y - hp * 70, s, (o.tilt || 0) + st * 0.08, () => { if (o.f === -1) ctx.scale(-1, 1);
    const br = Math.sin(t * 3) * 2, tw = (o.twitch ? Math.sin(t * 18) * 0.06 * o.twitch : 0) + Math.sin(t * 1.3) * 0.03;
    const parts = [];
    parts.push(ell(-14, -92 + br, 100 + hp * 18, 84 - hp * 8, 0.12));       // haunch
    parts.push(ell(52, -130 + br, 56, 74, -0.35));                          // chest
    parts.push(ell(100, -200 + br, 50, 40, 0.25));                          // head
    parts.push(ell(140, -188 + br, 20, 16, 0.3));                           // muzzle
    withT(0, 0, 1, 0, () => {});
    const e1 = new Path2D(); e1.ellipse(72, -300 + br, 19, 84, -0.32 + tw + (o.earsBack || 0), 0, 6.2832); parts.push(e1);
    const e2 = new Path2D(); e2.ellipse(98, -300 + br, 17, 80, -0.08 - tw * 0.7 + (o.earsBack || 0) * 0.8, 0, 6.2832); parts.push(e2);
    if (o.point) { const pt = new Path2D(); pt.moveTo(60, -120); pt.quadraticCurveTo(120, -150 - o.point * 20, 190 + o.point * 40, -150 - o.point * 40); parts.push({ s: pt, w: 22 }); }
    else parts.push(rr(70, -40 + hp * 10, 46, 40, 16));                    // front paw
    parts.push(ell(10 - hp * 40, -10 + hp * 20, 70 + hp * 30, 16, -hp * 0.4)); // hind foot
    rimDraw(parts, o.rim || HH.teal2, o.rimA ?? 0.85, o.off || [5, -4], o.col || '#040608');
    P(circ(-112, -86 + br, 24), o.tail || 'rgba(200,220,230,0.55)', null);   // tail puff catches moonlight
    const ey = o.eye ?? 0.7; glow(116, -210 + br, 22, HH.gold, 0.6 * ey); P(circ(116, -210 + br, 6), `rgba(255,226,150,${ey})`, null);
  });
}
function lionFace(x, y, s, t, o = {}) { // front-facing lion head, mane radius ~300 at s=1
  const roar = o.roar || 0, br = Math.sin(t * 1.4) * 4;
  withT(x, y, s, o.rot || 0, () => {
    const mane = new Path2D(); const n = 34;
    for (let i = 0; i <= n; i++) { const a = i / n * 6.2832; const r = (i % 2 ? 250 : 310) + Math.sin(t * 2 + i * 1.7) * 8 + br; const px = Math.cos(a) * r * 0.95, py = Math.sin(a) * r + 20; i ? mane.lineTo(px, py) : mane.moveTo(px, py); }
    mane.closePath();
    if (o.rim) { ctx.save(); ctx.globalAlpha *= o.rimA ?? 0.8; ctx.translate(6, -6); P(mane, o.rim, null); ctx.restore(); }
    P(mane, o.col || '#050407', null);
    P(circ(-120, -150, 44), o.face || '#0C0908', null); P(circ(120, -150, 44), o.face || '#0C0908', null); // ears
    const fc = new Path2D(); fc.moveTo(-150, -120); fc.bezierCurveTo(-170, 20, -110, 170, 0, 200 + roar * 60); fc.bezierCurveTo(110, 170, 170, 20, 150, -120); fc.bezierCurveTo(90, -190, -90, -190, -150, -120); fc.closePath();
    P(fc, o.face || '#0C0908', null);
    if (o.rim) alpha(o.rimA ?? 0.8, () => { ctx.save(); ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.stroke(fc); ctx.restore(); });
    // brow + muzzle lines
    alpha(0.55, () => { line(-110, -60, -40, -40, o.rim || HH.gold, 4); line(110, -60, 40, -40, o.rim || HH.gold, 4); line(0, -20, 0, 70, o.rim || HH.gold, 3); });
    P(poly([-34, 60, 34, 60, 0, 96]), '#020202', null);                       // nose
    if (roar > 0) { const m = new Path2D(); m.ellipse(0, 140 + roar * 20, 70 * roar + 20, 60 * roar + 6, 0, 0, 6.2832); P(m, '#2A0606', null);
      ctx.fillStyle = '#E8DCC0'; [[-40, 1], [40, 1]].forEach(([fx]) => { ctx.beginPath(); ctx.moveTo(fx - 10, 100 + roar * 10); ctx.lineTo(fx + 10, 100 + roar * 10); ctx.lineTo(fx, 140 + roar * 26); ctx.fill(); }); }
    const ey = o.eye ?? 1; [-62, 62].forEach(ex => { glow(ex, -40, 60, o.eyeCol || '#FFC44A', 0.7 * ey); P(ell(ex, -40, 26, 12, ex < 0 ? 0.2 : -0.2), `rgba(255,${o.red ? 120 : 214},${o.red ? 60 : 120},${ey})`, null); P(ell(ex, -40, 5, 11), '#000', null); });
  });
}
function deer(x, y, s, t, o = {}) { // walking deer facing right, ~430 tall incl. antlers
  const ph = o.walk ?? 0, mv = o.walk != null ? 1 : 0;
  withT(x, y, s, 0, () => { if (o.f === -1) ctx.scale(-1, 1);
    const parts = []; const bob = Math.abs(Math.sin(ph)) * 5 * mv;
    parts.push(ell(0, -210 - bob, 120, 52));
    [[-80, ph], [-60, ph + Math.PI], [70, ph + Math.PI], [90, ph]].forEach(([lx, p]) => { const sw = Math.sin(p) * 26 * mv; const lg = new Path2D(); lg.moveTo(lx, -190 - bob); lg.lineTo(lx + sw, 0); parts.push({ s: lg, w: 14 }); });
    const nk = new Path2D(); nk.moveTo(80, -230 - bob); nk.lineTo(150, -330 - bob); parts.push({ s: nk, w: 46 });
    parts.push(ell(175, -345 - bob, 44, 26, 0.4)); parts.push(ell(140, -378 - bob, 12, 26, -0.6));
    const an = new Path2D(); an.moveTo(158, -370 - bob); an.lineTo(140, -440 - bob); an.lineTo(110, -470 - bob); an.moveTo(140, -440 - bob); an.lineTo(170, -470 - bob); an.moveTo(150, -400 - bob); an.lineTo(190, -430 - bob); parts.push({ s: an, w: 7 });
    parts.push(ell(-118, -232 - bob, 16, 22));
    rimDraw(parts, o.rim || HH.teal2, o.rimA ?? 0.7, [5, -4], o.col || '#040608');
  });
}
function acacia(x, y, s, col = '#03060C', rim = 'rgba(127,224,220,0.35)') {
  withT(x, y, s, 0, () => {
    const tr = new Path2D(); tr.moveTo(-14, 0); tr.quadraticCurveTo(-20, -160, -60, -260); tr.lineTo(-40, -270); tr.quadraticCurveTo(0, -200, 6, -150); tr.quadraticCurveTo(40, -230, 90, -280); tr.lineTo(104, -268); tr.quadraticCurveTo(30, -170, 16, 0); tr.closePath();
    const cn = new Path2D(); cn.ellipse(10, -300, 260, 46, 0, 0, 6.2832); cn.ellipse(-120, -286, 110, 30, 0, 0, 6.2832); cn.ellipse(140, -288, 120, 30, 0, 0, 6.2832);
    ctx.save(); ctx.translate(4, -5); P(cn, rim, null); ctx.restore(); P(tr, col, null); P(cn, col, null);
  });
}
function grassBand(y, n, h, t, col, seed = 1, rim = null) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = -60 + (i + rnd(i + seed) * 0.8) * (W + 120) / n; const hh = h * (0.5 + rnd(i * 3 + seed) * 0.6); const sw = Math.sin(t * 1.3 + i * 0.7 + seed) * 12;
    ctx.strokeStyle = col; ctx.lineWidth = 6 + rnd(i + 7) * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * 0.3, y - hh * 0.5, x + sw + (rnd(i) - 0.5) * 40, y - hh); ctx.stroke();
    if (rim && i % 3 === 0) { ctx.strokeStyle = rim; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 3, y - hh * 0.4); ctx.quadraticCurveTo(x + sw * 0.3 + 3, y - hh * 0.6, x + sw + (rnd(i) - 0.5) * 40 + 3, y - hh); ctx.stroke(); } }
  P(rr(-400, y - 2, W + 800, 1400, 0), col, null); ctx.restore();
}
function plain(t, yH = 1100, o = {}) { // moonlit savanna backdrop
  fullFill(grad(0, yH + 200, '#02040C', o.sky2 || '#0D2C4C')); glow(o.mx ?? 760, yH - 100, 900, HH.teal, 0.18); starsT(t, 150, yH - 80, o.seed || 5);
  moon(o.mx ?? 760, o.my ?? 420, o.mr ?? 120, t);
  dunes(yH, 30, '#08162C', 1.4, 'rgba(160,200,240,0.25)');
}
function well(x, y, s, t, o = {}) { // side view stone well, origin bottom centre, ~520 px tall with posts
  withT(x, y, s, 0, () => {
    const g = o.glow || 0;
    if (g > 0) { glow(0, -220, 380 * g, HH.teal2, 0.35 * g); beam(0, -220, 330, 0, -900, 520, '127,224,220', 0.18 * g); }
    line(-170, -200, -170, -520, '#120C08', 22); line(170, -200, 170, -520, '#120C08', 22);
    P(poly([-230, -500, 0, -600, 230, -500, 210, -480, 0, -570, -210, -480]), '#0E0A08', null);
    line(-170, -470, 170, -470, '#1A120C', 12); line(30, -470, 30, -320 + Math.sin(t * 1.2) * 6, '#3A2A1A', 4);
    P(rr(6, -330 + Math.sin(t * 1.2) * 6, 50, 46, [4, 4, 12, 12]), '#1A120C', null);
    const body = new Path2D(); body.moveTo(-190, -200); body.lineTo(-180, 0); body.lineTo(180, 0); body.lineTo(190, -200); body.closePath();
    P(body, grad(-200, 0, HH.stone2, '#0A0E16'), null);
    ctx.save(); ctx.clip(body); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 3;
    for (let r = 0; r < 5; r++) { const yy = -200 + r * 40; ctx.beginPath(); ctx.moveTo(-200, yy); ctx.lineTo(200, yy); ctx.stroke(); for (let k = 0; k < 6; k++) { const xx = -200 + (k + (r % 2) * 0.5) * 72; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 40); ctx.stroke(); } }
    ctx.restore();
    if (o.rim) alpha(0.8, () => line(190, -200, 180, 0, o.rim, 5));
    P(ell(0, -200, 200, 44), HH.stone2, null); P(ell(0, -200, 168, 32), '#010204', null);
    if (g > 0) alpha(g, () => P(ell(0, -196, 150, 26), 'rgba(127,224,220,0.35)', null));
  });
}
function wellTop(cx, cy, r, t, fn, o = {}) { // top-down well: stone ring + water disc; fn draws the reflection (clipped)
  withT(cx, cy, 1, 0, () => {
    glow(0, 0, r * 1.8, '#000', 0.5);
    P(circ(0, 0, r * 1.32), grad(-r * 1.3, r * 1.3, '#2E3A50', '#0C111A'), null);
    ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 4; for (let k = 0; k < 22; k++) { const a = k / 22 * 6.2832; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 1.02, Math.sin(a) * r * 1.02); ctx.lineTo(Math.cos(a) * r * 1.32, Math.sin(a) * r * 1.32); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, r * 1.17, 0, 6.2832); ctx.stroke(); ctx.restore();
    alpha(0.5, () => { ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r * 1.32, -2.6, -0.6); ctx.stroke(); ctx.restore(); });
    const wg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); wg.addColorStop(0, '#2A6A80'); wg.addColorStop(0.6, HH.water); wg.addColorStop(1, '#03101A');
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.clip(); ctx.fillStyle = wg; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    starsT(t, 40, 3000, 91); // faint reflected stars (positions wrap over the canvas; clipped)
    if (fn) fn(r);
    const rip = o.rip || 0; if (rip > 0) { ctx.strokeStyle = `rgba(200,240,255,${0.5 * rip})`; ctx.lineWidth = 5; for (let k = 0; k < 6; k++) { const rr2 = ((t * 160 + k * 90) % (r * 1.2)); ctx.beginPath(); ctx.ellipse(0, 0, rr2, rr2 * 0.96, 0, 0, 6.2832); ctx.stroke(); } }
    const g = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.7)'); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.restore();
  });
}
function splash(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; withT(x, y, s, 0, () => {
  for (let i = 0; i < 46; i++) { const a = rnd(i) * 6.2832, sp = 300 + rnd(i + 3) * 700; const d = easeOut(k) * sp; const px = Math.cos(a) * d, py = Math.sin(a) * d; const r = (10 + rnd(i + 9) * 22) * (1 - k);
    P(circ(px, py, r), `rgba(210,245,255,${0.9 * (1 - k)})`, null); }
  ctx.save(); ctx.strokeStyle = `rgba(230,250,255,${1 - k})`; ctx.lineWidth = 16 * (1 - k); ctx.beginPath(); ctx.arc(0, 0, 80 + 520 * easeOut(k), 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
function shakeCam(t, a) { return a > 0 ? [Math.sin(t * 53) * 14 * a, Math.cos(t * 41) * 10 * a] : [0, 0]; }
function phoneBig(x, y, s, t, o = {}) { // hand-held phone, screen content by o.screen(w,h)
  withT(x, y, s, o.rot || 0, () => {
    // hand
    const hd = new Path2D(); hd.moveTo(-250, 520); hd.quadraticCurveTo(-260, 260, -210, 120); hd.lineTo(-170, 60); hd.lineTo(-150, 300); hd.lineTo(200, 330); hd.quadraticCurveTo(260, 420, 240, 620); hd.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 60; P(rr(-230, -470, 460, 920, 56), '#0A0B10', null); ctx.restore();
    P(rr(-230, -470, 460, 920, 56), '#0A0B10', 'rgba(127,224,220,0.45)', 3);
    const sw = 420, sh = 860; ctx.save(); ctx.beginPath(); ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 40); ctx.clip(); ctx.fillStyle = '#0E1420'; ctx.fillRect(-sw / 2, -sh / 2, sw, sh); if (o.screen) withT(-sw / 2, -sh / 2, 1, 0, () => o.screen(sw, sh)); ctx.restore();
    P(hd, '#06070B', null); alpha(0.6, () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.5)'; ctx.lineWidth = 4; ctx.stroke(hd); ctx.restore(); });
    if (o.thumb != null) { const ty = o.thumb; P(ell(110, ty, 52, 74, -0.5), '#06070B', 'rgba(246,210,122,0.5)', 3); }
  });
}
function handMirror(x, y, s, t, o = {}) { withT(x, y, s, o.rot || 0, () => {
  P(rr(-26, 150, 52, 260, 18), '#2A1A0C', '#C9962E', 4);
  P(ell(0, 0, 180, 190), grad(-190, 190, '#E2B04A', '#7A5418'), null); P(ell(0, 0, 160, 170), '#0B2A40', null);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 160, 170, 0, 0, 6.2832); ctx.clip(); const g = ctx.createLinearGradient(-160, -170, 160, 170); g.addColorStop(0, '#2A6A88'); g.addColorStop(1, '#061626'); ctx.fillStyle = g; ctx.fillRect(-170, -180, 340, 360);
  if (o.inner) o.inner(); alpha(0.35, () => P(poly([-120, -170, -40, -170, 60, 180, -20, 180]), 'rgba(255,255,255,0.35)', null)); ctx.restore(); }); }

// ---------- scenes
const DRAW = {};
function groundPlane(y0, t, seed = 1, o = {}) { // moonlit ground filling the lower frame: sheen, stones, tufts (bigger nearer)
  P(rr(-400, y0, W + 800, H - y0 + 600, 0), grad(y0, H + 200, o.c1 || '#183048', o.c2 || '#050A12'), null);
  alpha(0.5, () => { const g = ctx.createRadialGradient(o.mx ?? 540, y0 + 60, 20, o.mx ?? 540, y0 + 60, 520); g.addColorStop(0, 'rgba(200,230,255,0.35)'); g.addColorStop(1, 'rgba(200,230,255,0)'); ctx.fillStyle = g; ctx.save(); ctx.translate(o.mx ?? 540, y0 + 60); ctx.scale(1, 0.28); ctx.translate(-(o.mx ?? 540), -(y0 + 60)); ctx.fillRect(-400, y0 - 600, W + 800, 1400); ctx.restore(); });
  for (let i = 0; i < 26; i++) { const p = rnd(i + seed * 7); const yy = y0 + 20 + Math.pow(p, 1.4) * (H - y0 + 80); const sz = 0.3 + 1.4 * (yy - y0) / (H - y0); const xx = rnd(i * 3 + seed) * (W + 200) - 100;
    if (i % 3 === 0) { P(ell(xx, yy, 34 * sz, 14 * sz), '#0A121C', null); alpha(0.6, () => { ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(xx, yy, 34 * sz, 14 * sz, 0, -2.8, -0.4); ctx.stroke(); ctx.restore(); }); }
    else { ctx.save(); ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.3 + Math.sin(t * 1.4 + i + k) * 0.06; ctx.strokeStyle = k === 2 ? 'rgba(127,224,220,0.45)' : '#07101A'; ctx.lineWidth = 4 * sz; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(a) * 60 * sz, yy + Math.sin(a) * 60 * sz); ctx.stroke(); } ctx.restore(); } }
}
DRAW.sc1 = (t, d) => { // You're a hare. Today... you're the lion's lunch.
  const kl = kw('h1', 'lion', 0.3, 0.6); const sh = shakeCam(t, kw('h1', 'lunch', 0.05, 0.2) * (1 - seg(t, 2.6, 3)));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1300, '#02040C', '#0D2C4C')); starsT(t, 140, 1100, 8); moon(540, 760, 360, t); } },
    { z: 0.2, draw: () => { ctx.translate(sh[0], sh[1]); lionFace(540, 760 + (1 - kl) * 80, 1.3, t, { eye: kl, rim: HH.gold, rimA: 0.7 }); } },
    { z: 0.45, draw: () => { groundPlane(1240, t, 1, { mx: 540 }); hare(450, 1560, 1.45, t, { tilt: -0.08, earsBack: -0.1 * kl, twitch: 1, eye: 1, rim: HH.gold }); } },
    { z: 0.9, blur: 6, draw: () => grassBand(2000, 46, 420, t, '#020509', 3, 'rgba(127,224,220,0.35)') },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, cy: 1000 });
  dust(t, 40, [0, 900, W, 900], '190,215,255', 4);
  bigText("YOU'RE THE", W / 2, 260, 92, '#FFFFFF', 1);
  bigText("LION'S LUNCH", W / 2, 380, 110, HH.gold, 1);
};
DRAW.sc2 = (t, d) => { // A tale from Rumi's Masnavi, Book One. Each day, one animal must go to the lion.
  const u = lt('n2'); const ke = seg(u, wts('n2', 'each') - 0.1, LINES.n2.dur + 0.3); const kc = kw('n2', 'masnavi', 0.2, 0.4);
  layers([
    { z: 0.02, draw: () => plain(t, 1000, { mx: 820, my: 330, mr: 110 }) },
    { z: 0.2, haze: 0.05, draw: () => { acacia(180, 1010, 0.75); acacia(1000, 1020, 0.55);
      P(poly([480, 1120, 580, 900, 800, 860, 980, 910, 1100, 1120]), '#050912', null); alpha(0.7, () => { line(580, 900, 800, 860, 'rgba(127,224,220,0.5)', 4); line(800, 860, 980, 910, 'rgba(127,224,220,0.5)', 4); });
      lion(640, 885, 0.62, t, { f: 1, eye: 0.9, rim: HH.gold, rimA: 0.85 }); } },
    { z: 0.4, draw: () => { groundPlane(1080, t, 2, { mx: 760 });
      alpha(0.4 + 0.5 * ke, () => { ctx.save(); ctx.setLineDash([18, 24]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = 'rgba(246,210,122,0.75)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(300, 1500); ctx.quadraticCurveTo(560, 1300, 720, 1130); ctx.stroke(); ctx.restore(); });
      fox(170, 1560, 0.6, t, { f: 1, wolf: true, rim: HH.teal2, rimA: 0.6 }); hare(20, 1580, 0.75, t, { rim: HH.teal2 }); hare(110, 1640, 0.62, t + 1, { rim: HH.teal2 });
      deer(260, 1540, 0.95, t, { f: 1 });
      const dx = lerp(380, 700, ease(ke)); deer(dx, lerp(1520, 1150, ease(ke)), lerp(0.9, 0.42, ease(ke)), t, { walk: ke > 0 ? u * 7 : null, rim: HH.gold, rimA: 0.85 }); } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 40, 380, t, '#020509', 11, 'rgba(127,224,220,0.3)') },
  ], { zoom: lerp(1.04, 1.1, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 1050 });
  chipAt(STORY_CHIP, 300, kc);
};
DRAW.sc3 = (t, d) => { // On his day, the hare walks slowly... on purpose.
  const u = lt('n3'); const ks = kw('n3', 'slowly', 0.1, 0.5); const kp = kw('n3', 'purpose', 0.2, 0.5);
  const travel = seg(u, 0, wts('n3', 'purpose')); const hx = lerp(120, 440, ease(travel)); const hopPh = u * lerp(9, 3.5, ks);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1300, '#02040C', '#0D2C4C')); ctx.save(); ctx.translate(540, 1400); ctx.rotate(t * 0.12); ctx.translate(-540, -1400); starsT(0, 170, 1200, 12); ctx.restore(); moon(lerp(200, 880, ease(t / d)), lerp(520, 360, Math.sin(Math.PI * t / d)), 90, t); } },
    { z: 0.2, haze: 0.04, draw: () => { dunes(1040, 26, '#08162C', 3.1, 'rgba(160,200,240,0.22)'); acacia(130, 1050, 0.5); well(840, 1180, 0.78, t, { glow: kp, rim: 'rgba(127,224,220,0.5)' }); } },
    { z: 0.45, draw: () => { groundPlane(1120, t, 3, { mx: 600 });
      for (let i = 0; i < 9; i++) { const fx = 120 + i * 50; if (fx < hx - 60) alpha(0.5, () => P(ell(fx, 1236 + (i % 2) * 14, 18, 7), 'rgba(246,210,122,0.6)', null)); }
      hare(hx, 1230, 1.2, t, { hop: kp > 0.5 ? -1 : hopPh, earsBack: kp * -0.15, twitch: kp, eye: 0.6 + 0.4 * kp, rim: HH.gold, rimA: 0.8 });
      if (kp > 0) alpha(kp, () => { ctx.save(); ctx.setLineDash([12, 18]); ctx.strokeStyle = 'rgba(246,210,122,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hx + 140, 975); ctx.quadraticCurveTo(700, 800, 820, 880); ctx.stroke(); ctx.restore(); glow(hx + 140, 978, 50, HH.gold, 0.8); }); } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 40, 420, t, '#020509', 21, 'rgba(127,224,220,0.3)') },
  ], { zoom: lerp(1.05, 1.12, ease(t / d)), px: lerp(-30, 30, ease(t / d)), cy: 1100 });
  dust(t, 30, [0, 600, W, 900], '246,210,122', 9);
};
DRAW.sc4 = (t, d) => { // Late, he tells the raging lion: another lion took my companion... he lives in that well.
  const u = lt('n4'); const kr = kw('n4', 'raging', 0.2, 0.3); const ka = kw('n4', 'another', 0.1, 0.4); const kc = kw('n4', 'companion', 0.1, 0.4); const kwl = kw('n4', 'well', 0.4, 0.5);
  const roarA = kr * (1 - seg(u, wts('n4', 'another') - 0.2, wts('n4', 'another') + 0.3)); const sh = shakeCam(t, roarA);
  layers([
    { z: 0.02, draw: () => { plain(t, 1000, { mx: 860, my: 300, mr: 90, sky2: '#1A1430' }); if (roarA > 0) { ctx.fillStyle = `rgba(120,10,10,${0.22 * roarA})`; ctx.fillRect(0, 0, W, H); } } },
    { z: 0.2, haze: 0.04, draw: () => { well(880, 1060, 0.6, t, { glow: kwl, rim: 'rgba(127,224,220,0.5)' }); } },
    { z: 0.45, draw: () => { ctx.translate(sh[0], sh[1]); groundPlane(1060, t, 4, { mx: 300 });
      lion(-120, 1500, 1.25, t, { f: 1, eye: 1, rim: HH.gold, rimA: 0.85 });
      if (roarA > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,120,80,${0.6 * roarA})`; ctx.lineWidth = 9; for (let k = 0; k < 3; k++) { const rr2 = 60 + ((t * 300 + k * 70) % 240); ctx.beginPath(); ctx.arc(330, 1100, rr2, -0.7, 0.7); ctx.stroke(); } ctx.restore(); }
      hare(800, 1520, 0.9, t, { f: -1, point: 0, earsBack: roarA * 0.4, twitch: 1, rim: HH.gold, rimA: 0.8 }); } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 40, 360, t, '#020509', 31, 'rgba(127,224,220,0.3)') },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1100 });
  const kb = ka * (1 - kwl * 0.9); if (kb > 0) withT(640, 640, back(kb), 0, () => alpha(kb, () => {
    P(ell(0, 0, 280, 190), 'rgba(10,20,36,0.82)', 'rgba(127,224,220,0.6)', 3); P(circ(60, 230, 24), 'rgba(10,20,36,0.82)', null); P(circ(100, 280, 13), 'rgba(10,20,36,0.82)', null);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 276, 186, 0, 0, 6.2832); ctx.clip(); lion(-190, 130, 0.5, t, { f: 1, rim: 'rgba(127,224,220,0.9)', rimA: 0.9, eye: 1 }); if (kc > 0) alpha(1 - kc * 0.6, () => hare(170 - kc * 70, 130, 0.4, t, { f: -1, rim: HH.gold })); ctx.restore(); }));
  if (kwl > 0) alpha(kwl, () => { ctx.save(); ctx.setLineDash([12, 16]); ctx.lineDashOffset = -t * 50; ctx.strokeStyle = 'rgba(127,224,220,0.9)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(720, 1360); ctx.quadraticCurveTo(760, 1050, 880, 900); ctx.stroke(); ctx.restore(); });
};
DRAW.sc5 = (t, d) => { // The lion looks down. He sees a lion, with a plump hare at his side... and leaps in. To fight himself.
  const u = lt('n5'); const kd = kw('n5', 'looks', 0.1, 0.8); const ks = kw('n5', 'sees', 0.0, 0.7); const kh = kw('n5', 'plump', 0.1, 0.5);
  const tl = wts('n5', 'leaps') - 0.05; const lp = seg(u, tl - 0.1, tl + 0.35); const sp = seg(u, tl + 0.25, tl + 1.4); const kf = kw('n5', 'fight', 0.1, 0.5);
  const sh = shakeCam(t, sp > 0 && sp < 1 ? 1 - sp : 0);
  const zoom = lerp(1.0, 1.06, ease(t / d)) + 0.1 * ease(lp);
  ctx.save(); ctx.translate(sh[0], sh[1]);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#16222E', '#070A10')); for (let i = 0; i < 60; i++) P(ell(rnd(i) * W, rnd(i + 5) * H, 30 + rnd(i + 2) * 60, 14 + rnd(i + 3) * 22, rnd(i) * 3), i % 4 ? 'rgba(46,60,74,0.45)' : 'rgba(20,90,60,0.35)', null); glow(540, 820, 900, HH.teal, 0.12); } },
    { z: 0.3, draw: () => wellTop(540, 820, 400, t, (r) => {
        if (lp < 1) alpha(ks * (1 - lp), () => { const wob = Math.sin(t * 2.2) * 0.03; lionFace(-50, 10 + lp * 40, 0.92 + lp * 0.6, t, { eye: 1, rot: wob, rim: 'rgba(127,224,220,0.8)', rimA: 0.7, col: '#06141C', face: '#0B1E28', roar: lp }); if (kh > 0) alpha(kh * (1 - lp), () => hare(130, 300, 0.75, t, { rim: HH.gold, col: '#06141C', f: -1, eye: 1 })); });
        if (sp > 0) { alpha(1 - sp * 0.5, () => { ctx.fillStyle = `rgba(220,245,255,${0.6 * (1 - sp)})`; ctx.fillRect(-r, -r, 2 * r, 2 * r); });
          if (kf > 0) alpha(0.85 * kf, () => { lionFace(-120, 0, 0.55, t * 3, { rot: 0.5 + Math.sin(t * 8) * 0.2, col: '#06141C', face: '#0B1E28', rim: 'rgba(127,224,220,0.8)', red: true }); lionFace(120, 20, 0.55, t * 3 + 1, { rot: -0.5 - Math.sin(t * 8) * 0.2, col: '#06141C', face: '#0B1E28', rim: 'rgba(127,224,220,0.8)', red: true }); }); }
      }, { rip: sp > 0 ? 1 : 0.25 }) },
    { z: 0.55, draw: () => { // the real lion's mane, seen from above, entering at the bottom; it lunges in at "leaps"
      const ey = lerp(2250, 1640, ease(kd)) - 600 * ease(lp); const sc = 1.3 - 0.8 * ease(lp);
      if (sp < 0.2) alpha(1 - sp * 5, () => withT(540, ey, sc, 0, () => { const m = new Path2D(); m.moveTo(-1200, 900); m.lineTo(-1200, 0); m.lineTo(-380, 0);
        for (let i = 0; i <= 40; i++) { const a = Math.PI + i / 40 * Math.PI; const r = (i % 2 ? 300 : 370) + Math.sin(t * 2 + i) * 8; m.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); }
        m.lineTo(1200, 0); m.lineTo(1200, 900); m.closePath();
        const top = new Path2D(); for (let i = 0; i <= 40; i++) { const a = Math.PI + i / 40 * Math.PI; const r = (i % 2 ? 300 : 370) + Math.sin(t * 2 + i) * 8; const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.8; i ? top.lineTo(px, py) : top.moveTo(px, py); }
        P(m, grad(-380, 400, '#1A120A', '#040305'), null); ctx.save(); ctx.clip(m); ctx.strokeStyle = 'rgba(246,210,122,0.18)'; ctx.lineWidth = 5; for (let i = 0; i < 70; i++) { const a = Math.PI + rnd(i) * Math.PI; const r0 = 80 + rnd(i + 3) * 200; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0 * 0.6, Math.sin(a) * r0 * 0.5); ctx.quadraticCurveTo(Math.cos(a + 0.1) * r0, Math.sin(a + 0.1) * r0 * 0.75, Math.cos(a) * (r0 + 90), Math.sin(a) * (r0 + 90) * 0.8); ctx.stroke(); } ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.75)'; ctx.lineWidth = 6; ctx.translate(0, -3); ctx.stroke(top); ctx.restore();
        P(circ(-170, -250, 46), '#040305', null); P(circ(170, -250, 46), '#040305', null); alpha(0.7, () => { line(-200, -290, -130, -292, HH.gold, 4); line(130, -292, 200, -290, HH.gold, 4); }); }));
      splash(540, 820, sp, 1); } },
  ], { zoom, px: 0, cy: 820 });
  ctx.restore();
  flash(u - tl - 0.25, '220,245,255', 0.3, 0.7);
};
DRAW.sc6 = (t, d) => { // The hare only pointed. Rage did the rest.
  const kr = kw('n6', 'rage', 0.1, 0.5); const kp = kw('n6', 'pointed', 0.2, 0.4); const WS = 1.25, WY = 1330;
  layers([
    { z: 0.02, draw: () => plain(t, 1060, { mx: 560, my: 560, mr: 190, seed: 17 }) },
    { z: 0.2, haze: 0.04, draw: () => { acacia(100, 1070, 0.55); acacia(990, 1080, 0.45); } },
    { z: 0.45, draw: () => { groundPlane(1100, t, 6, { mx: 560 });
      well(560, WY, WS, t, { glow: 0.3 + 0.5 * (1 - kr) * Math.abs(Math.sin(t * 2)), rim: 'rgba(127,224,220,0.5)' });
      hare(560 - 205 * WS + 40, WY - 200 * WS + 46, 0.75, t, { point: kp * (1 - kr), eye: 1, rim: HH.gold, rimA: 0.9 });
      if (kr > 0) for (let i = 0; i < 7; i++) { const yy = WY - 250 - ((t * 120 + i * 60) % 320); alpha(kr * 0.6, () => P(circ(600 + Math.sin(i * 2 + t) * 70, yy, 9 + i % 3 * 5), 'rgba(200,240,255,0.5)', null)); } } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 40, 380, t, '#020509', 41, 'rgba(127,224,220,0.3)') },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, cy: 1100 });
};
DRAW.sc7 = (t, d) => { // Then Rumi turns to us. + quote card (low), the mirror (high)
  const kt = kw('n7', 'turns', 0.2, 1.0); const kq = seg(GT, LINES.q1.start - 0.5, LINES.q1.start); const my = lerp(860, 600, ease(kq)); const ms = lerp(1, 0.78, ease(kq));
  layers([
    { z: 0.02, draw: () => { nightSky(t, { mx: 860, my: 250, mr: 70, seed: 23 }); } },
    { z: 0.15, haze: 0.06, draw: () => { dunes(1240, 50, '#0A1A34', 1.0, 'rgba(160,200,240,0.28)'); withT(150, 1240, 0.42, 0, () => whirler(0, 0, 1, t, t * 2.2)); } },
    { z: 0.35, draw: () => { lantern(130, 380, 0.75, t, 260); lantern(950, 470, 0.65, t + 1, 330);
      const sy = lerp(0.12, 1, ease(kt)); withT(540, my, ms, 0, () => { ctx.scale(1, sy);
        glow(0, 0, 520, HH.teal2, 0.25); P(circ(0, 0, 360), grad(-360, 360, '#E2B04A', '#6A4A14'), null);
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 330, 0, 6.2832); ctx.clip(); const g = ctx.createRadialGradient(-100, -120, 40, 0, 0, 330); g.addColorStop(0, '#3A8AA0'); g.addColorStop(1, '#06202E'); ctx.fillStyle = g; ctx.fillRect(-340, -340, 680, 680);
        alpha(ease(kt), () => bust(0, 330, 1.7, { col: '#020509', rim: HH.gold2, rimA: 0.85 }));
        alpha(0.3, () => P(poly([-260, -260, -150, -320, 200, 300, 90, 330]), 'rgba(255,255,255,0.25)', null)); ctx.restore(); }); } },
    { z: 0.62, draw: () => { dunes(1500, 60, '#08142A', 4.1, 'rgba(230,200,140,0.4)'); ctx.save(); ctx.clip(dunePath(1500, 60, 4.1)); ripples(1540, 16, 'rgba(230,200,140,0.12)'); ctx.restore(); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 900 });
  if (kq > 0) { ctx.fillStyle = `rgba(2,4,10,${0.3 * kq})`; ctx.fillRect(0, 0, W, H); }
  quoteCard2('q1', 0, 'Many an iniquity that you see in others is your own nature (reflected) in them…', ['— Masnavi, Book I (tr. Nicholson)'], ['own', 'nature', 'reflected'], { cy: 1230, size: 66 });
};
DRAW.sc8 = (t, d) => { // His image: blue glass over your eye... and the whole world looks blue.
  const u = lt('n8'); const kg = kw('n8', 'blue', 0.2, 0.6); const kwh = kw('n8', 'whole', 0.1, 0.9); const ki = kw('n8', 'his', 0.3, 0.4);
  const world = () => { fullFill(grad(0, 1300, '#3A1E2A', '#F0A050')); glow(540, 1000, 700, '#FFD27A', 0.5); P(circ(540, 980, 150), '#FFE2A0', null);
    dunes(1150, 50, '#5A2A1A', 1.6, 'rgba(255,214,140,0.5)'); palmT(200, 1200, 420, t); palmT(900, 1220, 360, t + 2);
    dunes(1350, 70, '#3A1C10', 3.2, 'rgba(255,200,120,0.5)'); withT(620, 1340, 0.55, 0, () => robed(0, 0, 1, t, { walk: t * 4, staff: true, col: '#1A0A06', rim: '#FFD27A' }));
    dunes(1600, 60, '#2A1208', 4.6, 'rgba(255,190,100,0.5)'); ctx.save(); ctx.clip(dunePath(1600, 60, 4.6)); ripples(1640, 14, 'rgba(255,200,120,0.15)'); ctx.restore(); };
  layers([{ z: 0.1, draw: world }], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1000 });
  const R0 = 240, rad = lerp(R0, 1300, ease(kwh)); const gx = 540, gy = lerp(lerp(1700, 860, ease(kg)), 960, kwh);
  if (kg > 0) { ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, rad, 0, 6.2832); ctx.clip(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#2060FF'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(90,140,255,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    if (kwh < 1) alpha(1 - kwh, () => { ctx.save(); ctx.strokeStyle = '#A8C8FF'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(gx, gy, rad, 0, 6.2832); ctx.stroke(); ctx.restore(); alpha(0.35, () => P(poly([gx - 150, gy - 160, gx - 80, gy - 200, gx + 120, gy + 160, gx + 50, gy + 200]), 'rgba(255,255,255,0.35)', null));
      withT(gx + rad - 10, gy + 60, 1, 0.3, () => { P(rr(-20, -30, 170, 56, 28), '#120808', null); P(rr(-10, 34, 160, 52, 26), '#120808', null); P(rr(-6, 96, 150, 50, 25), '#120808', null); P(rr(60, -40, 300, 220, 70), '#120808', null); }); }); }
  chipAt("Rumi's image · in essence", 300, ki * (1 - seg(u, LINES.n8.dur - 0.1, LINES.n8.dur + 0.2)));
};
function palmT(x, y, h, t) { palm(x, y, h, t, '#1A0A06', 'rgba(255,200,120,0.5)', x); }
function palm(x, y, h, t, col = '#04080F', rim = 'rgba(127,224,220,0.35)', seed = 1) {
  const sw = Math.sin(t * 0.8 + seed) * 0.04; const tx = x + h * 0.12 + Math.sin(sw) * h * 0.2, ty = y - h;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = rim; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 4 - h * 0.05, y - h * 0.5, tx + 4, ty); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - h * 0.05, y - h * 0.5, tx, ty); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.42 + Math.sin(t * 1.2 + i + seed) * 0.05; const L = h * (0.42 + 0.1 * rnd(i + seed));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.35 * Math.abs(Math.cos(a));
    const f = new Path2D(); f.moveTo(tx, ty); f.quadraticCurveTo((tx + ex) / 2, ty - L * 0.35, ex, ey); f.quadraticCurveTo((tx + ex) / 2 + 6, ty - L * 0.18, tx, ty + 8); P(f, col, null); }
}
function pointer(x, y, s, t, o = {}) { // standing modern person pointing (facing o.f); o.arm angle in local coords
  person(x, y, s, { f: o.f || 1, col: o.col || '#05060A', rim: o.rim, rimA: o.rimA, hair: o.hair });
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); const a = o.arm ?? -0.15; ctx.save(); ctx.strokeStyle = o.col || '#05060A'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -330); ctx.lineTo(60 + Math.cos(a) * 210, -330 + Math.sin(a) * 210); ctx.stroke(); ctx.restore();
    if (o.rim) alpha(o.rimA ?? 0.85, () => line(60, -346, 60 + Math.cos(a) * 214, -346 + Math.sin(a) * 214, o.rim, 4)); });
}
DRAW.sc9 = (t, d) => { // The friend you call selfish? Sometimes... that's the water, showing your own face.
  const u = lt('n9'); const kwtr = kw('n9', 'water', 0.2, 0.7); const kf = kw('n9', 'face', 0.2, 0.5); const ks = kw('n9', 'sometimes', 0.1, 0.6);
  const GY = 860, PS = 1.0;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, GY, '#04060E', '#142238')); starsT(t, 60, 500, 33); glow(820, 260, 500, HH.teal, 0.2);
      for (let i = 0; i < 4; i++) { const lx = 80 + i * 320; line(lx, GY - 40, lx, GY - 560, '#0A0E16', 12); glow(lx, GY - 570, 170, '#FFB45A', 0.35); P(circ(lx, GY - 570, 18), '#FFE2A0', null); } } },
    { z: 0.3, draw: () => { P(rr(-400, GY, W + 800, 1400, 0), grad(GY, H, '#1A2433', '#05070B'), null);
      for (let i = 0; i < 4; i++) { const lx = 80 + i * 320; alpha(0.35, () => { const g = ctx.createLinearGradient(0, GY, 0, H); g.addColorStop(0, 'rgba(255,180,90,0.6)'); g.addColorStop(1, 'rgba(255,180,90,0)'); ctx.fillStyle = g; ctx.fillRect(lx - 14 - (i - 1.5) * 20, GY, 28, H - GY); }); }
      for (let k = 0; k < 9; k++) line(-200, GY + 40 + k * k * 14, W + 200, GY + 40 + k * k * 14, 'rgba(0,0,0,0.35)', 3);
      // puddle with the pointer's reflection; at "water" the reflection's hand points back up at him
      const PX = 430, PY = GY + 230, RX = 430, RY = 200;
      ctx.save(); ctx.beginPath(); ctx.ellipse(PX, PY, RX, RY, 0, 0, 6.2832); ctx.clip(); ctx.fillStyle = grad(GY, PY + RY, '#24486A', '#0A1828'); ctx.fillRect(0, GY, W, 700);
      starsT(t, 30, 3000, 77); ctx.translate(0, 2 * GY); ctx.scale(1, -1);
      alpha(0.9, () => pointer(330, GY, PS, t, { f: 1, col: '#02040A', rim: kwtr > 0 ? HH.gold : 'rgba(127,224,220,0.6)', rimA: 0.6 + 0.4 * kwtr, arm: lerp(-0.15, 1.15, ease(kwtr)) }));
      ctx.restore(); ctx.save(); ctx.strokeStyle = 'rgba(200,230,255,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(PX, PY, RX, RY, 0, 0, 6.2832); ctx.stroke(); ctx.restore();
      if (kf > 0) glow(330, GY + 300, 300 * kf, HH.gold, 0.3 * kf);
      pointer(330, GY, PS, t, { f: 1, rim: HH.teal2, rimA: 0.7 });
      alpha(1 - 0.6 * ks, () => person(800, GY, PS, { f: -1, col: '#05060A', rim: 'rgba(255,120,90,0.7)', hair: true })); } },
  ], { zoom: lerp(1.0, 1.04, ease(t / d)), px: 0, cy: 900 });
};
DRAW.sc10 = (t, d) => { // When someone gets on your nerves today, pause before you leap... and ask: do I do this too?
  const u = lt('n10'); const kp = kw('n10', 'pause', 0.1, 0.4); const kq = kw('n10', 'ask', 0.1, 0.5); const kdo = seg(u, wkt('n10', 1) - 0.2, wkt('n10', 1) + 0.2);
  const typed = ['Seriously?? You', 'ALWAYS do this...']; const nch = Math.floor(clamp(u / 1.6) * 32);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060912', '#101C2E')); for (let i = 0; i < 22; i++) glow(rnd(i) * W, 300 + rnd(i + 4) * 1100, 60 + rnd(i) * 90, i % 3 ? '#FFB45A' : HH.teal2, 0.12); } },
    { z: 0.15, draw: () => { P(rr(-400, 1520, W + 800, 800, 0), grad(1520, H, '#2A1C14', '#0A0605'), null); line(-400, 1522, W + 400, 1522, 'rgba(255,190,120,0.4)', 4); glow(800, 1560, 400, '#FFB45A', 0.25);
      withT(860, 1640, 1, 0, () => { P(rr(-80, -150, 160, 170, [10, 10, 30, 30]), '#0A0706', 'rgba(255,190,120,0.5)', 3); ctx.save(); ctx.strokeStyle = '#0A0706'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(95, -70, 40, -1.4, 1.4); ctx.stroke(); ctx.restore(); for (let k = 0; k < 3; k++) alpha(0.3, () => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; ctx.beginPath(); const sx = -30 + k * 30; ctx.moveTo(sx, -170); ctx.bezierCurveTo(sx - 20, -210 - Math.sin(t * 2 + k) * 10, sx + 20, -240, sx, -290); ctx.stroke(); ctx.restore(); }); }); } },
    { z: 0.3, draw: () => withT(500, 930, 1.08, -0.04, () => {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 60; P(rr(-230, -470, 460, 920, 56), '#0A0B10', null); ctx.restore(); P(rr(-230, -470, 460, 920, 56), '#0A0B10', 'rgba(127,224,220,0.5)', 3);
      const sw = 420, sh = 860; ctx.save(); ctx.beginPath(); ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 40); ctx.clip(); ctx.fillStyle = '#0E1420'; ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
      withT(-sw / 2, -sh / 2, 1, 0, () => { ctx.fillStyle = '#121A28'; ctx.fillRect(0, 0, sw, 90); txt('Sam', sw / 2, 52, 36, '#DDE6F0', 'Montserrat', 700);
        P(rr(24, 130, 300, 90, 24), '#24324A', null); txt('running late again', 44, 175, 28, '#DDE6F0', 'Montserrat', 600, 'left');
        P(rr(16, 330, sw - 32, 150, 24), '#1C2638', 'rgba(255,120,90,0.6)', 2); let left = nch; typed.forEach((s, i) => { const n = Math.max(0, Math.min(s.length, left)); left -= s.length; txt(s.slice(0, n), 36, 378 + i * 50, 32, '#FFB8A8', 'Montserrat', 700, 'left'); });
        P(rr(sw - 190, 500, 170, 70, 35), kp > 0 ? '#3A4456' : '#E2503A', null); txt('SEND', sw - 105, 537, 30, '#fff', 'Montserrat', 900);
        if (kq > 0) alpha(kq * 0.92, () => { ctx.fillStyle = 'rgba(2,4,8,0.92)'; ctx.fillRect(0, 0, sw, sh); bust(sw / 2, sh - 60, 1.4, { col: '#000', rim: HH.gold2, rimA: 0.9 }); alpha(0.25, () => P(poly([20, 0, 140, 0, 400, sh, 280, sh]), 'rgba(255,255,255,0.3)', null)); }); });
      ctx.restore();
      // thumb hovering over SEND, stops at "pause"
      const ty = lerp(200, 120, kp) + Math.sin(t * 3) * 6 * (1 - kp); alpha(1 - kq, () => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(246,210,122,0.55)'; ctx.lineWidth = 116; ctx.beginPath(); ctx.moveTo(300, 400); ctx.lineTo(150, ty); ctx.stroke(); ctx.strokeStyle = '#07080C'; ctx.lineWidth = 108; ctx.stroke(); ctx.restore(); }); }) },
  ], { zoom: lerp(1.0, 1.04, ease(t / d)), px: 0, cy: 900 });
  if (kp > 0 && kq < 1) withT(500, 860, back(kp), 0, () => alpha(kp * (1 - kq), () => { P(circ(0, 0, 120), 'rgba(6,8,14,0.85)', HH.gold, 6); P(rr(-46, -56, 30, 112, 8), HH.gold, null); P(rr(16, -56, 30, 112, 8), HH.gold, null); }));
  bigText('DO I DO', W / 2, 250, 96, '#FFFFFF', kdo); bigText('THIS TOO?', W / 2, 370, 112, HH.gold, kdo);
};
function wkt(id, k) { return LINES[id].words[Math.min(k + LINES[id].words.findIndex(w => w[2].toLowerCase().startsWith('ask')), LINES[id].words.length - 1)][0]; }
DRAW.sc11 = (t, d) => { // Which habit bugs you most in other people? Answer in the comments... honestly.
  const k1 = kw('n11', 'which', 0.1, 0.4), k2 = kw('n11', 'bugs', 0.1, 0.4), kc = kw('n11', 'comments', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 910, my: 820, mr: 70, seed: 51 }) },
    { z: 0.2, haze: 0.04, draw: () => { dunes(1100, 50, '#0A1A34', 1.3, 'rgba(160,200,240,0.28)'); lantern(170, 640, 0.8, t, 300); } },
    { z: 0.45, draw: () => { dunes(1230, 60, '#0C1A30', 2.7, 'rgba(230,200,140,0.4)'); ctx.save(); ctx.clip(dunePath(1230, 60, 2.7)); ripples(1270, 22, 'rgba(230,200,140,0.14)'); ctx.restore();
      withT(560, 1180, 1, 0, () => { ctx.save(); ctx.scale(1, 0.3); glow(0, 0, 420, '#000', 0.6); ctx.restore(); });
      withT(540, 1400, 1, 0, () => { // standing oval mirror on the sand, reflecting the moon and a silhouette
        ctx.save(); ctx.scale(1, 0.25); glow(0, 0, 380, '#000', 0.7); ctx.restore();
        line(-150, 0, -110, -260, '#3A2A12', 16); line(150, 0, 110, -260, '#3A2A12', 16);
        withT(0, -520, 1, Math.sin(t * 0.6) * 0.02, () => { glow(0, 0, 420, HH.teal2, 0.18); P(ell(0, 0, 230, 340), grad(-340, 340, '#F6D27A', '#7A5418'), null); P(ell(0, 0, 204, 314), '#061626', null);
          ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 204, 314, 0, 0, 6.2832); ctx.clip(); ctx.fillStyle = grad(-314, 314, '#2A6A88', '#061626'); ctx.fillRect(-210, -320, 420, 640);
          starsT(t, 30, 3000, 61); moon(-70, -170, 56, t); alpha(0.9, () => bust(20, 330, 1.25, { col: '#02050A', rim: HH.gold2, rimA: 0.8 })); alpha(0.3, () => P(poly([-200, -200, -120, -300, 200, 220, 120, 320]), 'rgba(255,255,255,0.25)', null)); ctx.restore();
          for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832; P(circ(Math.cos(a) * 217, Math.sin(a) * 327, 6), '#FFE9A8', null); } }); }); } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 30, 380, t, '#020509', 61, 'rgba(246,210,122,0.3)') },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-15, 15, ease(t / d)), cy: 1000 });
  bigText('WHICH HABIT', W / 2, 260, 96, '#FFFFFF', k1); bigText('BUGS YOU MOST?', W / 2, 375, 96, HH.gold, k2);
  if (kc > 0) withT(860, 1580, back(kc), 0, () => alpha(kc, () => { const b = new Path2D(); b.roundRect(-90, -60, 180, 110, 30); b.moveTo(-40, 48); b.lineTo(-60, 90); b.lineTo(-4, 48); P(b, 'rgba(10,14,24,0.88)', HH.gold, 4); [-40, 0, 40].forEach(dx => P(circ(dx, -5, 11), HH.gold, null)); }));
};
DRAW.sc12 = (t, d) => { // Look before you leap... especially into a well. Follow Awazzzz. + end card
  const kl = kw('n12', 'look', 0.1, 0.5), kwl = kw('n12', 'well', 0.2, 0.6); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85)); const WS = 1.3, WY = 1420;
  layers([
    { z: 0.02, draw: () => plain(t, 1060, { mx: 540, my: 640, mr: 280, seed: 71 }) },
    { z: 0.2, haze: 0.04, draw: () => { acacia(100, 1070, 0.6); acacia(1000, 1080, 0.5); } },
    { z: 0.45, draw: () => { groundPlane(1100, t, 12, { mx: 540 });
      well(540, WY, WS, t, { glow: kwl, rim: 'rgba(127,224,220,0.5)' });
      hare(540 - 205 * WS + 40, WY - 200 * WS + 46, 0.8, t, { eye: 1, twitch: kl, rim: HH.gold, rimA: 0.9, tilt: 0.2 * kl * (1 - kwl) }); } },
    { z: 0.95, blur: 6, draw: () => grassBand(2000, 40, 380, t, '#020509', 81, 'rgba(127,224,220,0.3)') },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, cy: 1100 });
  if (endK < 1) { bigText('LOOK BEFORE', W / 2, 250, 92, '#FFFFFF', kl * (1 - endK)); bigText('YOU LEAP', W / 2, 365, 110, HH.gold, kl * (1 - endK)); }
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
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 2;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#0A1018', '#04060A')); } },
    { z: 0.3, draw: () => wellTop(540, 1000, 430, t, (r) => { lionFace(-40, 0, 1.1, t, { eye: 1, rot: 0, rim: 'rgba(127,224,220,0.9)', rimA: 0.8, col: '#06141C', face: '#0B1E28', red: true }); hare(170, 330, 0.8, t, { rim: HH.gold, col: '#06141C', f: -1, eye: 1 }); }, { rip: 0.3 }) },
    { z: 0.5, draw: () => { hare(250, 1600, 0.9, t, { eye: 1, rim: HH.gold, rimA: 0.9, tilt: 0.15 }); } },
  ], { zoom: 1, px: 0, cy: 1000 });
  glow(W / 2, 300, 620, '#000', 0.6);
  withT(W / 2, 110, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText('HE FOUGHT', W / 2, 270, 130, '#FFFFFF', 1);
  bigText('HIMSELF', W / 2, 420, 160, HH.gold, 1);
  bigText('Rumi · Masnavi, Book I', W / 2, 1760, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
