// ===== "The Treasure Under His Own Floor" — Rumi's Voice (Masnavi Book VI, tr. Whinfield 1898: the man of Baghdad who
// dreamt of treasure in Egypt + Story VI "The Faqir and the Hidden Treasure"). Evening Short, Dec 10 2026.
// New for this episode: a HOUSE CROSS-SECTION with a buried chest under the floor, BAGHDAD ROOFTOPS by the river with a
// rooftop sleeper and a dream bubble, a PARCHMENT MAP with a dotted route (out west, back east in gold), a TORCH-LIT patrol
// street with arches, the guard's dream bubble that matches the hero's house (palm + blue door), a DAWN homecoming with
// light pouring from under the door, an ARCHER on a dawn plain shooting farther each day (holes receding, day counter,
// treasure glint at his feet), a modern NIGHT DESK (course cards vs friends' CV requests), a top-down NOTEBOOK list, a
// home doorway question, and a floorboard tilt-down into the end card.
const KK = { ink: '#03050A', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', amber: '#FFB45A', red: '#E2503A',
  mud: '#1A1410', mud2: '#2A1E16', soil1: '#1C130C', soil2: '#120B07', soil3: '#0A0604', blue: '#2F6FA8', parch: '#EADBB8' };
function liftL(L, dy) { return L.map(l => Object.assign({}, l, { draw: () => { ctx.translate(0, -dy); l.draw(); } })); }
function chipAt2(s, y, k, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const STORY_CHIP = 'Masnavi, Book VI · in essence';

// ---------- props
function chest(x, y, s, t, o = {}) { // origin bottom centre; o.open 0..1, o.glow 0..1
  const op = o.open || 0, gk = o.glow ?? 1;
  withT(x, y, s, 0, () => {
    if (gk > 0) { glow(0, -90, 420 * gk * flick(t, 0.5), '#FFC861', 0.45 * gk); glow(0, -90, 160 * gk, '#FFF2C0', 0.5 * gk); }
    P(rr(-130, -110, 260, 110, 10), grad(-110, 0, '#5A3216', '#2A160A'), '#120804', 4);
    [-90, 0, 90].forEach(bx => P(rr(bx - 10, -110, 20, 110, 3), '#C9962E', null));
    P(rr(-18, -78, 36, 40, 6), '#E8C060', '#5A3A10', 3);
    if (op > 0.02) { // coins spilling light
      for (let i = 0; i < 9; i++) P(ell(-80 + i * 20, -112 - Math.sin(i * 1.3) * 10, 16, 7), '#F6D27A', '#8A6010', 2);
      beam(0, -120, 200, 0, -120 - 700 * op, 600, '255,214,120', 0.35 * op);
    }
    withT(0, -110, 1, -op * 1.2, () => { const lid = new Path2D(); lid.moveTo(-134, 0); lid.lineTo(-134, -40); lid.quadraticCurveTo(0, -110, 134, -40); lid.lineTo(134, 0); lid.closePath();
      P(lid, grad(-100, 0, '#6A3E1C', '#3A200E'), '#120804', 4); [-90, 0, 90].forEach(bx => alpha(0.9, () => line(bx, -4, bx, bx === 0 ? -72 : -58, '#C9962E', 18))); });
    alpha(0.6, () => line(-120, -104, 120, -104, 'rgba(255,230,160,0.7)', 3));
  });
}
function palm(x, y, h, t, col = '#04080F', rim = 'rgba(127,224,220,0.35)', seed = 1) {
  const sw = Math.sin(t * 0.8 + seed) * 0.04; const tx = x + h * 0.12 + Math.sin(sw) * h * 0.2, ty = y - h;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = rim; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 4 - h * 0.05, y - h * 0.5, tx + 4, ty); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - h * 0.05, y - h * 0.5, tx, ty); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.42 + Math.sin(t * 1.2 + i + seed) * 0.05; const L = h * (0.42 + 0.1 * rnd(i + seed));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.35 * Math.abs(Math.cos(a));
    const f = new Path2D(); f.moveTo(tx, ty); f.quadraticCurveTo((tx + ex) / 2, ty - L * 0.35, ex, ey); f.quadraticCurveTo((tx + ex) / 2 + 6, ty - L * 0.18, tx, ty + 8); P(f, col, null); }
}
function mudHouse(x, y, s, o = {}) { // flat-roofed house; origin bottom centre; o.door 'blue'|'warm'; o.win warm 0..1
  const w = o.w || 360, h = o.h || 300, warm = o.warm ?? 0.8;
  withT(x, y, s, 0, () => {
    P(rr(-w / 2, -h, w, h, 4), o.col || '#0C0A0E', null);
    P(rr(-w / 2 - 14, -h - 26, w + 28, 30, 3), o.col2 || '#151218', null); // parapet
    for (let i = 0; i < 6; i++) P(rr(-w / 2 + 10 + i * (w - 20) / 5 - 8, -h - 44, 16, 22, 2), o.col2 || '#151218', null);
    if (o.rim) alpha(0.8, () => { line(w / 2 + 14, -h - 24, w / 2 + 14, 0, o.rim, 5); line(-w / 2 - 14, -h - 26, w / 2 + 14, -h - 26, o.rim, 3); });
    const dc = o.door === 'blue' ? KK.blue : `rgba(255,190,100,${0.85 * warm})`;
    P(rr(-44, -170, 88, 170, [44, 44, 0, 0]), dc, null); if (o.door === 'blue') { alpha(0.6, () => line(0, -160, 0, 0, '#1A3A5A', 4)); P(circ(24, -80, 6), KK.gold, null); }
    [[-w / 2 + 70, -h + 80], [w / 2 - 70, -h + 80]].forEach(([wx, wy]) => { glow(wx, wy, 80 * warm, '#FFB45A', 0.3 * warm); P(rr(wx - 22, wy - 30, 44, 60, [22, 22, 2, 2]), `rgba(255,200,120,${0.85 * warm})`, null); });
  });
}
function torch(x, y, t, s = 1) { withT(x, y, s, 0, () => { line(0, 0, 0, 120, '#2A1A0A', 12); P(rr(-14, -16, 28, 26, 6), '#3A2410', null);
  glow(0, -30, 320 * flick(t, 1.3), '#FF9A40', 0.45); glow(0, -30, 90, '#FFE2A0', 0.6);
  const fl = Math.sin(t * 11) * 5; const f = new Path2D(); f.moveTo(0, -90 + fl); f.bezierCurveTo(26, -50, 20, -14, 0, -12); f.bezierCurveTo(-20, -14, -26, -50, 0, -90 + fl); P(f, '#FFB040', null); P(ell(0, -34, 8, 16), '#FFF2C0', null); }); }
function lying(x, y, s, t, o = {}) { // sleeper on his back, head to the right
  withT(x, y, s, 0, () => { const br = Math.sin(t * 1.4) * 3; const col = o.col || '#04060C'; const rim = o.rim || 'rgba(127,224,220,0.45)';
    const body = new Path2D(); body.moveTo(-320, 0); body.quadraticCurveTo(-330, -60, -250, -70); body.lineTo(-120, -90 - br); body.quadraticCurveTo(60, -120 - br, 170, -85); body.lineTo(200, 0); body.closePath();
    ctx.save(); ctx.translate(0, -4); P(body, rim, null); ctx.restore(); P(body, col, null);
    P(poly([-180, -60, -120, -170, -70, -70]), col, null); P(ell(260, -60, 62, 54), col, null); P(ell(300, -100, 30, 22), col, null); P(ell(240, -105, 70, 32, -0.2), col, null);
    alpha(0.9, () => { ctx.save(); ctx.strokeStyle = rim; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(260, -60, 62, 54, 0, -1.9, -0.2); ctx.stroke(); ctx.restore(); });
  });
}
function kneel(x, y, s, t, o = {}) { const sh = o.shield ?? 0; robed(x, y, s, t, { f: o.f || 1, lean: 0.12 + 0.18 * sh, point: lerp(0.9, -2.0, sh), rim: o.rim || KK.teal2, rimA: 0.95 }); }
function kneelOld(x, y, s, t, o = {}) {
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); const col = o.col || '#04060C', rim = o.rim || KK.teal2; const sh = o.shield ?? 0;
    const parts = [ell(-20, -150, 110, 130), ell(40, -40, 140, 44), ell(60, -300 + sh * 30, 52, 58), ell(50, -340 + sh * 30, 64, 30, -0.1)];
    rimDraw(parts, rim, o.rimA ?? 0.8, [6, -4], col);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(40, -230); ctx.quadraticCurveTo(120, -260 - 80 * sh, 110 + 20 * sh, -330 - 90 * sh); ctx.stroke(); ctx.restore();
  });
}
function guard(x, y, s, t, o = {}) { // robed patrolman with torch (left hand) + club (right); o.lean, o.club angle, o.laugh
  const rim = o.rim || KK.amber; const lau = o.laugh || 0; const bob = lau * Math.abs(Math.sin(t * 14)) * 8;
  withT(x, y - bob, s, 0, () => { ctx.scale(o.f || 1, 1);
    robed(0, 0, 1, t, { lean: (o.lean || 0) - lau * 0.12, rim, rimA: 0.9, point: o.club ?? -0.4, tall: true });
    const a = o.club ?? -0.4; withT(30 + Math.cos(a) * 160, -380 + Math.sin(a) * 160, 1, a + 1.2, () => { P(rr(-12, -170, 24, 190, 10), '#140C06', null); alpha(0.7, () => line(8, -160, 8, 10, rim, 3)); });
    torch(-70, -300, t, 0.9);
  });
}
function archer(x, y, s, t, pull = 0, o = {}) { // archer facing right, bow raised at angle o.aim; pull 0..1
  const aim = o.aim ?? -0.32, rim = o.rim || KK.gold;
  withT(x, y, s, 0, () => {
    robed(0, 0, 1, t, { lean: -0.06, rim, rimA: 0.9 });
    withT(40, -400, 1, aim, () => { const bx = 170, R = 210;
      ctx.save(); ctx.strokeStyle = '#140C06'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 30 - pull * 30, -R); ctx.quadraticCurveTo(bx + 70 + pull * 40, 0, bx - 30 - pull * 30, R); ctx.stroke();
      ctx.strokeStyle = rim; ctx.globalAlpha = 0.6; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      const nx = bx - 30 - pull * 180; const sc = pull > 0.7 ? `rgba(255,110,80,${0.5 + 0.5 * Math.sin(t * 30)})` : 'rgba(230,220,200,0.7)';
      ctx.save(); ctx.strokeStyle = sc; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx - 30 - pull * 30, -R); ctx.lineTo(nx, 0); ctx.lineTo(bx - 30 - pull * 30, R); ctx.stroke(); ctx.restore();
      if (o.arrow !== false) { line(nx, 0, bx + 130, 0, '#D8C8A0', 6); P(poly([bx + 150, 0, bx + 120, -12, bx + 120, 12]), '#C0C4CC', null); P(poly([nx, 0, nx - 26, -14, nx - 10, 0, nx - 26, 14]), KK.red, null); }
      ctx.save(); ctx.strokeStyle = '#04060C'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, 30); ctx.lineTo(bx + 40, 0); ctx.moveTo(-10, 20); ctx.lineTo(nx, 0); ctx.stroke(); ctx.restore();
    });
  });
}
function flyArrow(x0, y0, x1, y1, k, s = 1, arc = 300) { if (k <= 0 || k >= 1) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * arc;
  const dx = (x1 - x0), dy = (y1 - y0) - Math.cos(k * Math.PI) * Math.PI * arc; const a = Math.atan2(dy, dx);
  withT(x, y, s, a, () => { line(-60, 0, 30, 0, '#E8D8B0', 5); P(poly([44, 0, 24, -9, 24, 9]), '#C0C4CC', null); P(poly([-60, 0, -76, -10, -66, 0, -76, 10]), KK.red, null); });
  alpha(0.25, () => { ctx.save(); ctx.strokeStyle = '#FFE2A0'; ctx.setLineDash([6, 14]); ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const kk = k * i / 20; const xx = lerp(x0, x1, kk), yy = lerp(y0, y1, kk) - Math.sin(kk * Math.PI) * arc; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); });
}
function hole(x, y, s, k) { if (k <= 0) return; withT(x, y, s * easeOut(k), 0, () => { P(ell(0, 0, 70, 20), '#05030A', null); P(ell(-60, -10, 40, 16), '#3A2A1C', null); P(ell(64, -8, 34, 14), '#3A2A1C', null); }); }
function soilSection(y0, t, o = {}) { // underground cutaway below ground line y0
  P(rr(-400, y0, W + 800, H - y0 + 600, 0), grad(y0, H, KK.soil1, KK.soil3), null);
  alpha(0.5, () => { for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(90,60,30,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -300; x <= W + 300; x += 30) { const yy = y0 + 120 + i * 150 + 14 * Math.sin(x * 0.01 + i * 2); x === -300 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } });
  for (let i = 0; i < 26; i++) { const x = rnd(i * 3 + 7) * W, y = y0 + 40 + rnd(i * 5 + 7) * (H - y0); P(ell(x, y, 14 + rnd(i) * 26, 9 + rnd(i * 2) * 12, rnd(i) * 3), '#2A1C12', null); }
  P(rr(-400, y0 - 4, W + 800, 12, 0), '#3A2A1C', null);
}
function parchMap(t, o = {}) { // full-frame parchment map; route out (west) and back (east)
  const out = o.out ?? 1, back = o.back ?? 0, walker = o.walker ?? -1;
  fullFill('#0A0604'); glow(W / 2, 900, 900, '#3A2410', 0.5);
  withT(W / 2, 880, 1, -0.03, () => {
    const pw = 980, ph = 1240; const g = ctx.createRadialGradient(0, 0, 100, 0, 0, 800); g.addColorStop(0, '#EEDDB4'); g.addColorStop(1, '#BFA272');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-pw / 2, -ph / 2, pw, ph, 12), g, null); ctx.restore();
    alpha(0.25, () => { for (let i = 0; i < 70; i++) P(circ(-pw / 2 + rnd(i * 3) * pw, -ph / 2 + rnd(i * 7) * ph, 2 + rnd(i) * 5), '#7A5A30', null); });
    // coast / sea at top-left, rivers: Nile (left, vertical) and the two rivers (right)
    alpha(0.6, () => { P(new Path2D('M-490 -620 L-80 -620 Q-140 -500 -260 -470 Q-380 -430 -490 -380 Z'), '#9DB8B0', null); });
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(60,100,120,0.75)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-330, -450); ctx.bezierCurveTo(-300, -200, -360, 50, -320, 400); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(250, -560); ctx.bezierCurveTo(300, -300, 330, -80, 390, 220); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(140, -540); ctx.bezierCurveTo(180, -260, 280, -60, 390, 220); ctx.stroke(); ctx.restore();
    // dunes hatch
    alpha(0.35, () => { for (let i = 0; i < 18; i++) { const x = -200 + rnd(i * 9) * 380, y = -300 + rnd(i * 4) * 600; ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 26, 3.6, 5.8); ctx.stroke(); } });
    const A = [-330, -40], B = [320, -120]; // Egypt (west), Baghdad (east)
    const pt = (k) => [lerp(B[0], A[0], k), lerp(B[1], A[1], k) + Math.sin(k * Math.PI) * -160];
    ctx.save(); ctx.setLineDash([16, 16]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(142,27,27,0.85)'; ctx.beginPath();
    for (let i = 0; i <= 60 * out; i++) { const [px, py] = pt(i / 60); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
    if (back > 0) { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#C9962E'; ctx.shadowColor = '#FFD27A'; ctx.shadowBlur = 20; ctx.beginPath();
      for (let i = 0; i <= 60 * back; i++) { const k = 1 - i / 60; const [px, py] = [lerp(B[0], A[0], k), lerp(B[1], A[1], k) + Math.sin(k * Math.PI) * 120]; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
    [[A, 'EGYPT'], [B, 'BAGHDAD']].forEach(([[px, py], s]) => { P(circ(px, py, 18), '#5A1A12', '#2A0A06', 3); txt(s, px, py + 64, 54, '#3A2410', 'CrimsonText', 700); });
    if (o.home > 0) { glow(B[0], B[1], 200 * o.home, '#FFD27A', 0.7 * o.home); withT(B[0], B[1] - 30, back_(o.home), 0, () => { P(new Path2D('M0 0 C-40 -50 -40 -100 0 -100 C40 -100 40 -50 0 0 Z'), '#C9962E', '#5A3A10', 3); P(circ(0, -66, 14), '#FFF2C0', null); }); }
    if (walker >= 0 && walker <= 1) { const [px, py] = pt(walker); withT(px, py - 20, 0.22, 0, () => robed(0, 0, 1, t, { walk: t * 6, staff: true, col: '#2A1A0A', f: -1 })); }
    // compass rose
    withT(-pw / 2 + 140, ph / 2 - 150, 1, 0, () => { alpha(0.6, () => { P(poly([0, -80, 14, 0, 0, 80, -14, 0]), '#5A3A1A', null); P(poly([-80, 0, 0, -14, 80, 0, 0, 14]), '#7A5A30', null); txt('N', 0, -104, 34, '#5A3A1A', 'CrimsonText', 700); }); });
  });
}
function back_(k) { return back(k); }

// ---------- sets
function baghdadNight(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.08, 20);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1300, '#02040C', '#0D2C4C')); glow(W / 2, 1000, 900, R.teal, 0.2); starsT(t, 150, 900, 21); moon(o.mx ?? 800, o.my ?? 420, 95, t); } },
    { z: 0.15, haze: 0.06, draw: () => { for (let i = 0; i < 11; i++) { const x = -60 + i * 110, h = 140 + rnd(i + 3) * 160; P(rr(x, 980 - h, 96, h + 40, 2), '#08142A', null); if (rnd(i * 4) > 0.45) P(rr(x + 30, 980 - h + 40, 16, 22, 3), 'rgba(255,200,120,0.55)', null); }
      palm(160, 960, 300, t, '#061024', 'rgba(127,224,220,0.2)', 2); palm(900, 970, 340, t, '#061024', 'rgba(127,224,220,0.2)', 5); } },
    { z: 0.3, draw: () => { P(rr(-400, 1000, W + 800, 160, 0), grad(1000, 1160, '#0A2440', '#06142A'), null); alpha(0.7, () => { for (let i = 0; i < 9; i++) P(rr((o.mx ?? 800) - 60 + Math.sin(t * 2 + i) * 20, 1010 + i * 16, 120 - i * 8, 4, 2), 'rgba(244,235,203,0.5)', null); }); ripples(1015, 6, 'rgba(160,190,230,0.12)', 3); } },
    { z: 0.6, draw: () => { o.near && o.near(); } },
  ], cam);
  dust(t, 30, [0, 300, W, 900], '190,215,255', 4);
}
function egyptStreet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.02, 1.1, 24);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1400, '#05030A', '#1A0E14')); starsT(t, 70, 600, 31); } },
    { z: 0.18, haze: 0.04, draw: () => { P(rr(-400, 520, W + 800, 900, 0), grad(520, 1320, '#3A2216', '#1E120C'), null); for (let i = 0; i < 5; i++) { const x = -40 + i * 240; P(rr(x + 40, 760, 140, 560, [70, 70, 0, 0]), '#0A0606', null); glow(x + 110, 900, 160, '#FF9A40', 0.22); } alpha(0.25, () => { for (let r = 0; r < 8; r++) line(-400, 560 + r * 90, W + 400, 560 + r * 90, '#120A06', 3); }); glow(540, 1150, 700, '#FF8A3A', 0.28); } },
    { z: 0.4, draw: () => { P(rr(-400, 1300, W + 800, 900, 0), grad(1300, 2000, '#1A100A', '#060304'), null); alpha(0.4, () => { for (let i = 0; i < 12; i++) line(-200 + i * 140, 1300, -500 + i * 200, 1920, 'rgba(255,170,90,0.25)', 2); }); } },
    { z: 0.62, draw: () => { o.near && o.near(); } },
  ], cam);
  dust(t, 40, [0, 500, W, 1000], '255,190,120', 9);
}
function dawnPlain(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.06, 16); const dim = o.dim || 0;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 980, '#0A1A34', '#E58A4E')); glow(760, 960, 700, '#F7C47A', 0.5); P(circ(760, 980, 110), '#FFE2A0', null); starsT(t, 40, 400, 41); } },
    { z: 0.15, haze: 0.05, draw: () => { dunes(980, 26, '#2A1E3A', 1.3, 'rgba(255,200,140,0.35)'); } },
    { z: 0.3, draw: () => { P(rr(-400, 1000, W + 800, 1200, 0), grad(1000, 1900, '#3A2A30', '#0A0608'), null); alpha(0.25, () => { for (let i = 0; i < 14; i++) { const y = 1010 + i * i * 5; line(-300, y, W + 300, y, 'rgba(255,190,140,0.25)', 2); } }); o.far && o.far(); } },
    { z: 0.6, draw: () => { o.near && o.near(); } },
  ], cam);
  dust(t, 40, [0, 500, W, 900], '255,214,150', 11);
  if (dim) { ctx.fillStyle = `rgba(2,3,8,${dim})`; ctx.fillRect(0, 0, W, H); }
}

// ================= SCENES =================
const DRAW = {};
DRAW.sc1 = (t, d) => { // hook: he travelled to Egypt for a treasure... buried under his own house
  const kb = kw('h1', 'buried', 0.15, 0.5); const cam = { zoom: lerp(1.0, 1.06, ease(t / d)) + 0.04 * kb, px: 0, py: 0, cy: 1100 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1000, '#02040C', '#123456')); starsT(t, 140, 820, 3); moon(860, 300, 80, t); glow(540, 900, 700, R.teal, 0.18); } },
    { z: 0.15, haze: 0.05, draw: () => { dunes(900, 40, '#0A1A34', 1.0, 'rgba(160,200,240,0.3)'); } },
    { z: 0.3, draw: () => { dunes(990, 50, '#071229', 2.3, 'rgba(190,220,255,0.35)');
      alpha(0.55, () => { for (let i = 0; i < 14; i++) { const k = i / 13; P(ell(lerp(460, 860, k), lerp(1040, 930, k) + Math.sin(i) * 4, 6 - k * 3, 3), 'rgba(230,200,140,0.8)', null); } });
      withT(lerp(820, 880, t / d), 930, 0.16, 0, () => robed(0, 0, 1, t, { walk: t * 7, staff: true, rim: KK.teal2, rimA: 0.9 })); } },
    { z: 0.45, draw: () => { soilSection(1060, t); mudHouse(270, 1062, 0.8, { door: 'blue', warm: 0.4, rim: 'rgba(127,224,220,0.5)' }); palm(470, 1062, 330, t, '#03060E', 'rgba(127,224,220,0.4)', 7);
      alpha(0.5 + 0.5 * kb, () => { ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(246,210,122,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(270, 1070); ctx.lineTo(270, 1380); ctx.stroke(); ctx.restore(); });
      chest(270, 1500, 0.9, t, { glow: 0.35 + 0.65 * kb, open: 0 }); } },
  ], cam);
  dust(t, 40, [0, 1100, W, 600], '246,210,122', 5);
  const k1 = easeOut(seg(t, 0.05, 0.4)); bigText('HE WENT TO EGYPT', W / 2, 240, 76, '#FFFFFF', k1); bigText('FOR TREASURE...', W / 2, 330, 76, '#FFFFFF', k1);
  bigText('IT WAS UNDER HIS HOUSE', W / 2, 440, 66, KK.gold, kb);
};
DRAW.sc2 = (t, d) => { // Rumi tells it in Book VI; a poor man in Baghdad dreams of a great treasure... in Egypt
  const kd = kw('n2', 'dreams', 0.1, 0.5), ke = kw('n2', 'egypt', 0.1, 0.4);
  baghdadNight(t, d, { cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 10, t / d), cy: 1200 },
    near: () => { P(rr(-400, 1180, W + 800, 900, 0), grad(1180, 1900, '#0A0C14', '#030408'), null); P(rr(-400, 1150, W + 800, 40, 2), '#12141C', null);
      P(rr(120, 1150, 520, 30, 8), '#3A2016', null); alpha(0.6, () => line(130, 1152, 630, 1152, 'rgba(255,190,120,0.5)', 3));
      lying(380, 1152, 0.85, t, { rim: 'rgba(127,224,220,0.6)' }); candleM(760, 1150, t, 0.8, 60); } });
  // dream bubble
  for (let i = 0; i < 3; i++) { const k = seg(lt('n2'), wts('n2', 'dreams') - 0.1 + i * 0.12, wts('n2', 'dreams') + 0.1 + i * 0.12); if (k > 0) P(circ(640 + i * 50, 1000 - i * 90, (14 + i * 10) * back(k)), 'rgba(230,240,255,0.85)', null); }
  if (kd > 0) withT(640, 640, back(kd), 0, () => { const b = new Path2D(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.moveTo(0, 0); }
    ctx.save(); ctx.shadowColor = 'rgba(127,224,220,0.6)'; ctx.shadowBlur = 40; P(ell(0, 0, 330, 230), 'rgba(12,30,52,0.94)', 'rgba(230,240,255,0.85)', 6); ctx.restore();
    ctx.save(); ctx.clip(ell(0, 0, 326, 226)); fullFill('rgba(0,0,0,0)'); P(rr(-340, 40, 680, 200, 0), '#C98A4A', null); glow(0, -40, 300, '#F7C47A', 0.4);
      [[-170, 40, 150], [-40, 40, 110]].forEach(([px, py, h]) => P(poly([px - h, py, px, py - h * 0.95, px + h, py]), '#8A5A2A', null));
      chest(150, 120, 0.55, t, { glow: 1, open: 0.6 * ke }); ctx.restore();
    if (ke > 0) txt('EGYPT', 0, -160, 50, KK.gold, 'Oswald', 700); });
  chipAt2(STORY_CHIP, 250, easeOut(seg(lt('n2'), 0.2, 0.6)) * (1 - kd));
};
DRAW.sc3 = (t, d) => { // In Egypt, the patrol beats him... they think he's a thief
  const u = lt('n3'); const cut = wts('n3', 'the') - 0.05;
  if (u < cut) { const k = seg(u, -0.1, cut); parchMap(t, { out: ease(k), walker: ease(k) }); chipAt2(STORY_CHIP, 230, 1); return; }
  const kb = kw('n3', 'beats', 0.05, 0.25), kt = kw('n3', 'thief', 0.1, 0.4); const sh = kb > 0 && kb < 1 ? Math.sin(t * 60) * 14 * (1 - kb) : 0;
  egyptStreet(t, d, { cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: sh, cy: 1100 }, near: () => {
    guard(250, 1520, 0.78, t, { club: lerp(-1.6, -0.2, kb), rim: KK.amber }); guard(830, 1530, 0.82, t + 1, { f: -1, club: lerp(-1.4, -0.3, kb), rim: KK.amber });
    kneel(560, 1520, 0.8, t, { shield: kb, rim: KK.teal2 }); } });
  flash(u - wts('n3', 'beats'), '255,200,160', 0.2, 0.5);
  bigText('THIEF?', W / 2, 330, 120, KK.red, kt);
};
DRAW.sc4 = (t, d) => { // he tells them his dream; one scoffs: I've dreamed of treasure in Baghdad too... never fool enough to go
  const kd = kw('n4', 'dream', 0.1, 0.4), ks = kw('n4', 'scoffs', 0.1, 0.3), kg = kw('n4', 'baghdad', 0.3, 0.5), kn = kw('n4', 'never', 0.1, 0.35);
  egyptStreet(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(10, -10, t / d), cy: 1250 }, near: () => {
    kneel(300, 1560, 0.85, t, { shield: 0.1 * (1 - kd), rim: KK.teal2 }); guard(760, 1570, 1.0, t, { f: -1, club: 0.9, laugh: ks * (1 - kn * 0.5), lean: -0.05, rim: KK.amber }); } });
  // the man's small dream bubble (chest)
  if (kd > 0) alpha(1 - kg, () => withT(330, 860, back(kd) * 0.7, 0, () => { P(ell(0, 0, 160, 110), 'rgba(12,30,52,0.92)', 'rgba(230,240,255,0.8)', 5); chest(0, 60, 0.45, t, { glow: 1 }); }));
  sayBubble(730, 640, ks * (1 - kg), 'HA!', KK.amber, 80);
  // the guard's own dream: a house in Baghdad with a palm and a blue door
  if (kg > 0) withT(540, 560, back(kg), 0, () => { ctx.save(); ctx.shadowColor = 'rgba(255,180,90,0.6)'; ctx.shadowBlur = 40; P(ell(0, 0, 400, 260), 'rgba(16,10,14,0.94)', 'rgba(255,220,170,0.85)', 6); ctx.restore();
    ctx.save(); ctx.clip(ell(0, 0, 396, 256)); fullFill('rgba(0,0,0,0)'); P(rr(-420, -280, 840, 560, 0), grad(-260, 260, '#0A1A34', '#2A3A5A'), null); moon(230, -150, 50, t);
      palm(150, 200, 300, t, '#04080F', 'rgba(127,224,220,0.5)', 7); mudHouse(-40, 200, 0.6, { door: 'blue', warm: 0.5, rim: 'rgba(127,224,220,0.6)' });
      const xk = kw('n4', 'too', 0.1, 0.4); if (xk > 0) { glow(-40, 230, 120, '#FFD27A', 0.8 * xk); alpha(xk, () => { line(-70, 200, -10, 250, KK.gold, 10); line(-10, 200, -70, 250, KK.gold, 10); }); }
      ctx.restore(); txt('BAGHDAD', 0, -300, 46, KK.gold, 'Oswald', 700); });
  if (kn > 0) bigText('"NEVER FOOL ENOUGH TO GO"', W / 2, 960, 50, '#FFFFFF', kn);
  chipAt2(STORY_CHIP, 230, 1 - seg(lt('n4'), wts('n4', 'baghdad') - 0.75, wts('n4', 'baghdad') - 0.45));
};
DRAW.sc5 = (t, d) => { // the spot he names... is the poor man's own house. He goes home... and there it is.
  const u = lt('n5'); const ko = kw('n5', 'own', 0.1, 0.4); const cut = wts('n5', 'he') - 0.1; const cut2 = wts('n5', 'goes') - 0.15;
  if (u < cut2) { // match cut: the dream house = his house
    baghdadNight(t, d, { cam: { zoom: lerp(1.15, 1.25, ease(u / cut2)), px: 0, cy: 1100 }, mx: 860, my: 380, near: () => {
      P(rr(-400, 1250, W + 800, 900, 0), '#05060A', null); palm(720, 1260, 480, t, '#03060E', 'rgba(127,224,220,0.55)', 7); mudHouse(430, 1262, 1.1, { door: 'blue', warm: 0.6, rim: 'rgba(127,224,220,0.6)' }); } });
    glow(430, 1150, 400 * ko, '#FFD27A', 0.35 * ko);
    bigText("HIS OWN HOUSE", W / 2, 330, 104, KK.gold, ko); chipAt2(STORY_CHIP, 220, 1 - ko); return; }
  const kh = seg(u, cut2, wts('n5', 'and')); const ki = kw('n5', 'there', 0.15, 0.6);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1200, '#1A2A4A', '#F0A060')); glow(540, 1100, 800, '#F7C47A', 0.45); starsT(t, 30, 400, 6); } },
    { z: 0.2, haze: 0.05, draw: () => { for (let i = 0; i < 10; i++) { const x = -60 + i * 120, h = 160 + rnd(i + 9) * 150; P(rr(x, 1100 - h, 104, h + 40, 2), '#2A1E30', null); } palm(120, 1100, 320, t, '#1A1424', 'rgba(255,200,140,0.3)', 3); } },
    { z: 0.5, draw: () => { P(rr(-400, 1360, W + 800, 900, 0), grad(1360, 1920, '#1A1018', '#050308'), null);
      palm(820, 1362, 480, t, '#06040A', 'rgba(255,200,140,0.6)', 7); mudHouse(560, 1362, 1.1, { door: 'blue', warm: 0.4, col: '#0E0A10', rim: 'rgba(255,200,140,0.6)' });
      robed(lerp(-60, 400, ease(kh)), 1380, 0.62, t, { walk: kh < 1 ? t * 7 : null, staff: true, rim: KK.amber, rimA: 0.9 });
      if (ki > 0) { beam(560, 1362, 260, 560, 1362 - 900 * ki, 900, '255,214,120', 0.4 * ki); glow(560, 1340, 500 * ki, '#FFD27A', 0.6 * ki);
        alpha(ki, () => { for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; line(560, 1360, 560 + Math.cos(a) * 520 * ki, 1360 + Math.sin(a) * 520 * ki, 'rgba(255,230,160,0.35)', 6); } }); } } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1150 });
  if (ki > 0) withT(560, 1230, 0.7 * ki, 0, () => chest(0, 0, 1, t, { glow: 1, open: ki }));
};
DRAW.sc6 = (t, d) => { // in the same book, another poor man is told: shoot an arrow, dig where it falls. Every day he pulls the bow harder.
  const u = lt('n6'); const ks = wts('n6', 'shoot'), kdg = wts('n6', 'dig'), kev = wts('n6', 'every'), kh = wts('n6', 'harder');
  const shots = [[ks + 0.2, 0.95], [kev + 0.1, 0.6], [kev + 0.6, 0.42], [kev + 1.1, 0.28], [kh - 0.05, 0.16]]; // time, depth p (screen y)
  const ys = p => lerp(1000, 1560, p); const xs = p => lerp(980, 560, p);
  let pull = 0; shots.forEach(([tt], i) => { const a = seg(u, tt - 0.5, tt - 0.05) * (1 - seg(u, tt, tt + 0.06)); pull = Math.max(pull, a * (0.5 + i * 0.12)); });
  if (u > kh - 0.4) pull = Math.max(pull, 1);
  const day = shots.filter(([tt]) => u >= tt).length;
  dawnPlain(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-8, 8, t / d), cy: 1200 },
    far: () => { shots.forEach(([tt, p], i) => { hole(xs(p), ys(p), lerp(0.25, 1.1, p), seg(u, tt + 0.5, tt + 0.8)); }); },
    near: () => { archer(240, 1600, 0.9, t, pull, { aim: -0.28 }); glow(300, 1600, 160, '#FFD27A', 0.25 + 0.1 * Math.sin(t * 3)); P(ell(300, 1606, 10, 4), '#FFE9A0', null); } });
  shots.forEach(([tt, p]) => flyArrow(400, 1240, xs(p), ys(p), seg(u, tt, tt + 0.5), lerp(0.4, 1, p), 260 - p * 120));
  if (day >= 2) chipAt2(`DAY ${['ONE', 'TWO', 'THREE', 'FOUR', 'NINE'][day - 1]}`, 420, 1, KK.gold);
  chipAt2(STORY_CHIP, 250, easeOut(seg(u, 0.1, 0.5)));
};
DRAW.sc7 = (t, d) => { // quote card
  const u = lt('q1');
  dawnPlain(t + 7, d, { dim: 0.35, cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, cy: 1300 },
    far: () => { [0.16, 0.28, 0.42, 0.6].forEach((p, i) => hole(lerp(980, 560, p), lerp(1000, 1560, p), lerp(0.25, 1.1, p), 1)); },
    near: () => { archer(240, 1600, 0.9, t, 0.2, { aim: -0.28, arrow: false }); const kt = kw('q1', 'treasure', 0.2, 0.8); glow(300, 1600, 160 + 260 * kt, '#FFD27A', 0.3 + 0.5 * kt); } });
  flyArrow(400, 1240, 1300, 900, seg(u, 0, 2.5), 0.4, 200);
  quoteCard2('q1', 0, 'The further a man shoots, the further off he is, and the more removed from the treasure he seeks.', ['— Masnavi, Book VI (tr. Whinfield)'], ['further', 'treasure'], { in: -0.2, cy: 760, size: 64 });
};
DRAW.sc8 = (t, d) => { // the Baghdad man's trip is how he learned the address; leaving wasn't his mistake... never looking home would have been
  const u = lt('n7'); const kb = seg(u, wts('n7', 'learned') - 0.2, wts('n7', 'address') + 0.4); const ka = kw('n7', 'address', 0.1, 0.4), kl = kw('n7', 'leaving', 0.1, 0.4), kn = kw('n7', 'never', 0.1, 0.4);
  ctx.save(); const z = lerp(1.0, 1.05, ease(t / d)); ctx.translate(W / 2, 900); ctx.scale(z, z); ctx.translate(-W / 2, -900);
  parchMap(t, { out: 1, back: ease(kb), home: kn }); ctx.restore();
  bigText('THE TRIP GAVE HIM', W / 2, 170, 64, '#FFFFFF', ka * (1 - kl));
  bigText('THE ADDRESS', W / 2, 260, 84, KK.gold, ka * (1 - kl));
  bigText("LEAVING WASN'T", W / 2, 170, 76, '#FFFFFF', kl); bigText('THE MISTAKE', W / 2, 260, 76, '#FFFFFF', kl);
  bigText('NEVER LOOKING HOME IS', W / 2, 1640, 60, KK.gold, kn);
};
DRAW.sc9 = (t, d) => { // maybe you keep buying courses for a side hustle... while friends keep asking you to fix their CVs
  const u = lt('n8'); const kc = kw('n8', 'courses', 0.2, 0.5), kf = kw('n8', 'friends', 0.1, 0.3);
  const cam = { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-10, 10, t / d), cy: 1000 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1400, '#03050C', '#0A1428')); P(rr(640, 220, 340, 460, 6), '#0A1830', '#14223A', 6); starsT(t, 30, 600, 51); alpha(0.9, () => { ctx.save(); ctx.beginPath(); ctx.rect(650, 230, 320, 440); ctx.clip(); starsT(t, 40, 680, 52); moon(880, 330, 40, t); ctx.restore(); }); line(810, 220, 810, 680, '#14223A', 6); } },
    { z: 0.2, draw: () => { P(rr(-400, 1180, W + 800, 40, 4), '#2A1A10', null); P(rr(-400, 1220, W + 800, 900, 0), grad(1220, 1920, '#140C08', '#050304'), null); } },
    { z: 0.45, draw: () => { // laptop + course cards
      withT(380, 1180, 1.35, 0, () => { P(rr(-230, -300, 460, 290, 14), '#0A0C10', '#2A2E36', 4); P(rr(-214, -286, 428, 262, 6), grad(-286, -24, '#1A3A6A', '#0A1A34'), null); glow(0, -150, 400, '#4A8AE0', 0.25);
        ['SIDE HUSTLE 101', 'GET RICH COURSE', 'MASTERCLASS', 'BUY NOW'].forEach((s, i) => { const k = seg(u, wts('n8', 'buying') + i * 0.22, wts('n8', 'buying') + i * 0.22 + 0.25); if (k <= 0) return;
          withT(-10 + i * 12, -230 + i * 50, back(k), (i - 1.5) * 0.04, () => { P(rr(-170, -24, 340, 48, 10), i === 3 ? '#C0392B' : '#E8ECF4', null); txt(s, 0, 2, 26, i === 3 ? '#FFF' : '#1A2A4A', 'Montserrat', 900); }); });
        P(rr(-280, -10, 560, 22, 6), '#14161C', null); });
      // phone
      withT(800, 1176, 1, 0, () => { P(rr(-60, -18, 120, 20, 6), '#0A0C10', null); if (kf > 0) glow(0, -20, 200 * kf, '#F6D27A', 0.5 * kf); P(rr(-50, -14, 100, 10, 3), kf > 0 ? '#F6D27A' : '#1A1E26', null); });
      // the person at the desk (from behind, rim lit by the screen)
      bust(600, 1480, 1.35, { rim: 'rgba(120,170,255,0.8)', rimA: 0.8, f: -1, nod: Math.sin(t * 1.4) * 0.03 }); } },
  ], cam);
  // friends' messages (gold) stacking above the phone
  [['Sam', 'fix my CV?'], ['Ali', 'can you check my CV?'], ['Priya', 'CV help pls?']].forEach(([n, m], i) => { const k = seg(u, wts('n8', 'friends') + i * 0.35, wts('n8', 'friends') + i * 0.35 + 0.3); if (k <= 0) return;
    withT(640, 700 - i * 120, back(k), 0, () => { ctx.font = '700 34px Montserrat'; const w = ctx.measureText(n + ': ' + m).width + 60; P(rr(-w / 2, -40, w, 80, 24), 'rgba(20,16,10,0.9)', KK.gold, 4); txt(n + ': ' + m, 0, 2, 34, KK.gold, 'Montserrat', 700); }); });
};
DRAW.sc10 = (t, d) => { // tonight, write down three things people already come to you for. Dig there first.
  const u = lt('n9'); const items = ['fixing CVs', 'honest advice', 'the best biryani']; const kdg = kw('n9', 'dig', 0.1, 0.4);
  const cam = { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 900 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#1A0E08', '#070403')); glow(760, 300, 700, '#FFB45A', 0.35); alpha(0.2, () => { for (let i = 0; i < 12; i++) line(0, 200 + i * 150, W, 180 + i * 150, '#3A2414', 3); }); } },
    { z: 0.3, draw: () => { withT(540, 820, 1, -0.04, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20; P(rr(-400, -440, 800, 860, 10), '#F2E8D0', null); ctx.restore();
      alpha(0.35, () => { for (let i = 0; i < 12; i++) line(-360, -300 + i * 62, 360, -300 + i * 62, '#7AA0C8', 2); line(-300, -440, -300, 420, '#D06060', 3); });
      txt('PEOPLE COME TO ME FOR:', 20, -350, 46, '#1A2A4A', 'Kalam', 700);
      items.forEach((s, i) => { const k = seg(u, wts('n9', 'three') + 0.15 + i * 0.4, wts('n9', 'three') + 0.5 + i * 0.4); if (k <= 0) return;
        ctx.save(); ctx.beginPath(); ctx.rect(-280, -240 + i * 124 - 40, 640 * k, 80); ctx.clip(); txt('— ' + s, -270, -240 + i * 124, 56, '#1A2A4A', 'Kalam', 700, 'left'); ctx.restore(); });
      if (kdg > 0) { ctx.save(); ctx.strokeStyle = '#C9962E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(-60, -240, 260 * kdg + 10, 60, -0.03, 0, 6.283 * kdg); ctx.stroke(); ctx.restore(); }
    }); } },
    { z: 0.6, draw: () => { // pen + small spade
      const i = Math.min(2, Math.floor(seg(u, wts('n9', 'three') + 0.15, wts('n9', 'three') + 1.35) * 3)); const k = seg(u, wts('n9', 'three') + 0.15 + i * 0.4, wts('n9', 'three') + 0.5 + i * 0.4);
      withT(300 + 600 * k, 610 + i * 124 + Math.sin(t * 20) * 4, 1, -0.7, () => { P(rr(-12, -260, 24, 260, 10), '#1A1A22', null); P(poly([-12, 0, 12, 0, 0, 34]), '#C9962E', null); });
      if (kdg > 0) withT(880, 1080, back(kdg), 0.5, () => { line(0, -200, 0, 40, '#3A2614', 14); P(new Path2D('M-40 40 L40 40 L32 120 Q0 150 -32 120 Z'), grad(40, 150, '#D8D0C0', '#6A6256'), '#1A140E', 3); }); } },
  ], cam);
};
DRAW.sc11 = (t, d) => { // what do people always ask you to help with? Tell me below.
  const u = lt('n10'); const k1 = kw('n10', 'what', 0.1, 0.4), k2 = kw('n10', 'help', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#02040C', '#0C2040')); starsT(t, 100, 800, 61); moon(860, 420, 70, t); } },
    { z: 0.25, draw: () => { mudHouse(540, 1500, 2.0, { door: 'warm', warm: 1, w: 420, h: 360, rim: 'rgba(127,224,220,0.5)' }); lantern(800, 760, 0.9, t, 300); } },
    { z: 0.5, draw: () => { P(rr(-400, 1500, W + 800, 900, 0), grad(1500, 1920, '#0A0A12', '#020205'), null); beam(540, 1500, 170, 540, 1900, 500, '255,190,100', 0.3); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1200 });
  bigText('WHAT DO PEOPLE', W / 2, 260, 84, '#FFFFFF', k1);
  bigText('ASK YOU FOR?', W / 2, 370, 96, KK.gold, k2);
};
DRAW.sc12 = (t, d) => { // before you buy the ticket... check under your own floor. Follow Awazzzz. + end card
  const u = lt('n11'); const kt = kw('n11', 'ticket', 0.2, 0.4), kc = kw('n11', 'check', 0.1, 0.4), kf = kw('n11', 'floor', 0.2, 0.6); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85));
  const tilt = ease(seg(u, wts('n11', 'check') - 0.2, wts('n11', 'floor') + 0.4));
  layers([
    { z: 0.05, draw: () => { ctx.translate(0, -700 * tilt); fullFill(grad(-800, H, '#0A0A14', '#1A1210'));
      P(rr(160, 300, 330, 820, [160, 160, 0, 0]), grad(300, 1120, '#0C1A34', '#16284A'), '#2A1A10', 10); starsT(t, 30, 700, 71); // open doorway at night
      P(rr(600, 300, 300, 260, 8), '#0A0806', null); glow(750, 430, 160, '#FFB45A', 0.3);
      P(rr(-400, 1120, W + 800, 1600, 0), grad(1120, 2700, '#2A1A10', '#120A06'), null);
      for (let i = 0; i < 14; i++) line(-400, 1160 + i * i * 9, W + 400, 1160 + i * i * 9, '#140C06', 4);
      for (let j = 0; j < 9; j++) line(80 + j * 120, 1120, -300 + j * 220, 2700, '#140C06', 3);
      // suitcase + ticket
      withT(700, 1180, 1, 0, () => { P(rr(-130, -220, 260, 220, 16), '#3A2414', '#120804', 4); P(rr(-50, -250, 100, 40, [16, 16, 0, 0]), null, '#120804', 10); line(-130, -120, 130, -120, '#5A3A1A', 6); });
      if (kt > 0) withT(420, 1220, back(kt), -0.12, () => { P(rr(-120, -46, 240, 92, 10), '#E8DCC0', '#5A3A1A', 3); txt('TICKET', -20, 0, 34, '#5A1A12', 'Oswald', 700); alpha(0.6, () => { ctx.save(); ctx.setLineDash([6, 6]); line(70, -40, 70, 40, '#5A3A1A', 3); ctx.restore(); }); });
      // glowing seams under the boards
      const g = 0.3 + 0.7 * kf; for (let i = 0; i < 5; i++) { const y = 1700 + i * 120; glow(540, y, 300 * g, '#FFD27A', 0.25 * g); line(140, y, 940, y, `rgba(255,214,120,${0.7 * g})`, 6); }
      if (kf > 0) withT(540, 2150, 1, 0, () => chest(0, 0, 1.2, t, { glow: kf, open: 0.4 * kf })); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 1000 });
  if (endK < 1) { bigText('BEFORE THE TICKET...', W / 2, 260, 70, '#FFFFFF', kt * (1 - kc) * (1 - endK));
    bigText('CHECK UNDER', W / 2, 230, 84, KK.gold, kc * (1 - endK)); bigText('YOUR OWN FLOOR', W / 2, 330, 84, KK.gold, kc * (1 - endK)); }
  if (endK > 0) { ctx.fillStyle = `rgba(2,3,8,${0.66 * endK})`; ctx.fillRect(0, 0, W, H);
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
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1 && s.id !== 'sc1') { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 2.25) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 2;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1000, '#02040C', '#123456')); starsT(t, 140, 820, 3); moon(860, 520, 90, t); glow(540, 900, 700, R.teal, 0.18); } },
    { z: 0.15, draw: () => { dunes(900, 40, '#0A1A34', 1.0, 'rgba(160,200,240,0.3)'); withT(860, 880, 0.18, 0, () => robed(0, 0, 1, t, { walk: 1, staff: true, rim: KK.teal2, rimA: 0.9 })); } },
    { z: 0.3, draw: () => { soilSection(1000, t); mudHouse(330, 1002, 1.0, { door: 'blue', warm: 0.5, rim: 'rgba(127,224,220,0.5)' }); palm(600, 1002, 420, t, '#03060E', 'rgba(127,224,220,0.4)', 7); chest(330, 1420, 1.25, t, { glow: 1, open: 0.5 }); } },
  ], { zoom: 1, px: 0, cy: 1000 });
  glow(W / 2, 300, 620, '#000', 0.5);
  withT(W / 2, 110, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText('THE TREASURE', W / 2, 260, 120, '#FFFFFF', 1);
  bigText('WAS HOME', W / 2, 410, 140, KK.gold, 1);
  bigText('Rumi · Masnavi, Book VI', W / 2, 1720, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
