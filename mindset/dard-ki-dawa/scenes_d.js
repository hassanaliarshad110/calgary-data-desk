// ===== "The Lion With No Tail" — Rumi's Voice (Masnavi Book I, the man of Qazwin and the lion tattoo, tr. Nicholson 1926)
// Morning Short (dawn light). New for this episode: a shoulder close-up at sunrise with a blue-ink lion tattoo built from
// separate parts (tail, ears, belly, mane, head, legs, body) that can be inked, struck out or crumble to dust; the tattoo
// needle with a glint; a dawn street of Qazwin with flat roofs and wind towers and the barber's stall; the barber with his
// fingers in his teeth flinging the needle down; a cork goal-board where three sticky-note "tails" get SKIP stamps and erase
// the sketched lion; a sky lion drawn dot by dot over a dune ridge; a to-do list where THE TAIL jumps to the top with a
// 10-minute ring; a tail that curls into a question mark.
const DK = { ink: '#3FB6E8', ink2: '#9FE4FF', inkD: '#1A5C8A', skin: '#6A4334', skin2: '#3A2219', skinL: '#B07850', red: '#E2483A', steel: '#C9D4DE', teal: '#3FA7A8', cork: '#6A4A2C', cream: '#F1E2C4' };

// ---------- the ink lion: facing right, feet at y=0, ~640 x 420 at s=1.
// o.vis {part: 0..1}, o.x {part: 0..1 red cross}, o.col ink colour, o.w line width, o.dot dotted look, o.glow
const LPARTS = ['body', 'legs', 'belly', 'tail', 'mane', 'head', 'ear'];
const LCENT = { body: [-20, -250], legs: [-10, -90], belly: [-20, -130], tail: [-270, -170], mane: [175, -310], head: [250, -296], ear: [225, -378] };
function lionPath(part, t) {
  const p = new Path2D(), br = Math.sin(t * 1.2) * 3, sw = Math.sin(t * 1.6) * 10;
  if (part === 'body') { p.ellipse(-20, -200 + br, 185, 82, 0, Math.PI * 0.88, Math.PI * 2.12); }
  if (part === 'belly') { p.ellipse(-20, -200 + br, 185, 82, 0, Math.PI * 0.14, Math.PI * 0.86); }
  if (part === 'legs') { [[-150, 56, 40], [-95, 52, 38], [80, 58, 42], [140, 56, 40]].forEach(([lx, w0, w1]) => { p.moveTo(lx - w0 / 2, -165); p.lineTo(lx - w1 / 2, 0); p.lineTo(lx + w1 / 2 + 10, 0); p.moveTo(lx + w0 / 2, -165); p.lineTo(lx + w1 / 2, -10); }); }
  if (part === 'tail') { p.moveTo(-200, -235 + br); p.bezierCurveTo(-262, -225, -285, -160 + sw, -296, -110 + sw); p.moveTo(-296 + 18, -96 + sw); p.ellipse(-296, -96 + sw, 18, 27, 0.3, 0, 6.283); }
  if (part === 'mane') { const mx = 175, my = -310 + br; for (let i = 0; i <= 28; i++) { const a = -Math.PI * 0.95 + i * (Math.PI * 1.9 / 28); const r = (i % 2 ? 122 : 150) + Math.sin(t * 2 + i) * 3; const px = mx + Math.cos(a) * r * 0.92, py = my + Math.sin(a) * r; i ? p.lineTo(px, py) : p.moveTo(px, py); } }
  if (part === 'head') { p.ellipse(238, -296 + br, 72, 64, 0, 0, 6.283); p.moveTo(342, -290 + br); p.quadraticCurveTo(350, -250 + br, 300, -244 + br); p.moveTo(266, -322 + br); p.lineTo(282, -318 + br); }
  if (part === 'ear') { p.moveTo(222, -370 + br); p.arc(200, -370 + br, 22, 0, 6.283); p.moveTo(278, -372 + br); p.arc(258, -372 + br, 20, 0, 6.283); }
  return p;
}
function inkLion(x, y, s, t, o = {}) {
  const col = o.col || DK.ink, vis = o.vis || {}, xs = o.x || {}, w = o.w || 9;
  withT(x, y, s, 0, () => {
    LPARTS.forEach(part => { const a = vis[part] ?? 1; if (a <= 0.01) return; const p = lionPath(part, t);
      ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (o.glow !== 0) { ctx.shadowColor = o.glowCol || col; ctx.shadowBlur = 22 * (o.glow ?? 1); }
      if (o.dot !== false) ctx.setLineDash([1, w * 1.9]);
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(p);
      if (o.dot !== false) { ctx.setLineDash([]); ctx.shadowBlur = 0; ctx.globalAlpha *= 0.35; ctx.lineWidth = w * 0.35; ctx.strokeStyle = o.col2 || DK.ink2; ctx.stroke(p); }
      ctx.restore();
      const xk = xs[part] || 0; if (xk > 0) { const [cx, cy] = LCENT[part]; alpha(xk, () => { ctx.save(); ctx.strokeStyle = DK.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = DK.red; ctx.shadowBlur = 20; const r = 46 * back(xk);
        ctx.beginPath(); ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx + r, cy + r); ctx.moveTo(cx + r, cy - r); ctx.lineTo(cx - r, cy + r); ctx.stroke(); ctx.restore(); }); }
    });
  });
}
// crumbling: particles of ink fly up from a part's centre (k 0..1 progress)
function crumble(x, y, s, part, k, seed = 1, col = '110,200,240') { if (k <= 0 || k >= 1) return; const [cx, cy] = LCENT[part];
  for (let i = 0; i < 40; i++) { const r1 = rnd(i + seed * 13), r2 = rnd(i * 3 + seed), r3 = rnd(i * 7 + seed * 5);
    const px = x + (cx + (r1 - 0.5) * 170) * s + (r3 - 0.3) * 260 * k, py = y + (cy + (r2 - 0.5) * 100) * s - 360 * k * (0.4 + r2);
    ctx.fillStyle = `rgba(${col},${(1 - k) * 0.9})`; ctx.beginPath(); ctx.arc(px, py, 2 + r3 * 4, 0, 6.283); ctx.fill(); } }
// the tattoo needle (steel prong with a wooden grip); tip at (x,y), pointing along angle a
function needle(x, y, s, a, o = {}) { withT(x, y, s, a, () => {
  const g = ctx.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, '#6A7480'); g.addColorStop(0.5, '#F2F6FA'); g.addColorStop(1, '#4A525C');
  P(poly([0, 0, 260, -5, 260, 5]), g, null); P(rr(258, -13, 210, 26, 10), grad(-13, 13, '#7A4A26', '#3A2010'), null); line(270, -9, 460, -9, 'rgba(255,210,160,0.45)', 2);
  if (o.ink) P(circ(0, 0, 8 * o.ink), DK.ink, null);
  if (o.glint) { glow(4, 0, 50, '#FFFFFF', 0.6 * o.glint); P(poly([4, -26 * o.glint, 8, 0, 4, 26 * o.glint, 0, 0]), 'rgba(255,255,255,0.9)', null); }
}); }
// fingers holding the needle (barber's hand) — dark silhouette coming in from the right
function hand(x, y, s, a) { withT(x, y, s, a, () => { const c = '#120A08';
  P(rr(330, -46, 420, 92, 46), c, null); P(ell(320, 0, 70, 54), c, null);
  [[270, -26, 80, 22], [250, 2, 92, 22], [268, 28, 78, 20]].forEach(([fx, fy, fw, fh]) => P(rr(fx, fy - fh / 2, fw, fh, fh / 2), c, null));
  line(300, -50, 700, -48, 'rgba(255,190,120,0.45)', 4); }); }
// the shoulder close-up (back view, left shoulder blade), lit by dawn from the top right
function shoulder(t, o = {}) {
  const sk = new Path2D(); sk.moveTo(-200, H + 200); sk.lineTo(-200, 640); sk.bezierCurveTo(40, 600, 160, 470, 250, 330); sk.lineTo(330, 300);
  sk.bezierCurveTo(470, 420, 760, 520, 960, 640); sk.bezierCurveTo(1120, 740, 1200, 900, 1260, 1100); sk.lineTo(1260, H + 200); sk.closePath();
  P(rr(230, 200, 120, 200, 50), DK.skin2, null); P(ell(250, 110, 165, 200, -0.15), '#0C0706', null); // neck + back of the head (hair)
  ctx.save(); ctx.strokeStyle = 'rgba(255,200,130,0.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(250, 110, 165, 200, -0.15, -1.2, 0.5); ctx.stroke(); ctx.restore();
  const g = ctx.createRadialGradient(760, 700, 80, 560, 1100, 1300); g.addColorStop(0, o.lit ? '#9A6448' : DK.skin); g.addColorStop(0.55, DK.skin2); g.addColorStop(1, '#120806'); P(sk, g, null);
  ctx.save(); ctx.clip(sk); glow(860, 640, 520, '#FFB070', 0.3); // dawn on the skin
  alpha(0.1, () => { ctx.strokeStyle = '#1A0C08'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(240, 760); ctx.bezierCurveTo(420, 900, 470, 1250, 380, 1700); ctx.stroke(); }); // shoulder-blade shading
  for (let i = 0; i < 140; i++) P(circ(rnd(i * 5) * W, 400 + rnd(i * 9) * 1500, 1.4), 'rgba(255,200,170,0.08)', null);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,200,130,0.85)'; ctx.lineWidth = 7; ctx.shadowColor = '#FFB070'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(330, 304); ctx.bezierCurveTo(470, 424, 760, 524, 960, 644); ctx.bezierCurveTo(1120, 744, 1200, 904, 1260, 1104); ctx.stroke(); ctx.restore();
}
function dawnBack(t, o = {}) { dawnSky(t, { sx: o.sx ?? 820, sy: o.sy ?? 420, k: o.k ?? 0.8, sr: o.sr ?? 0.7 }); }
// flat roofs, wind towers and poplars of an old town at dawn (no religious buildings)
function oldTown(y, t, col = '#1E1222', seed = 2) {
  ctx.fillStyle = col; for (let i = 0; i < 10; i++) { const bx = -60 + i * 120 + rnd(i + seed) * 20, bh = 90 + rnd(i * 3 + seed) * 170; ctx.fillRect(bx, y - bh, 116, bh + 400);
    if (rnd(i * 5 + seed) > 0.55) { const tx = bx + 30, th = 120; ctx.fillRect(tx, y - bh - th, 44, th); for (let k = 0; k < 3; k++) P(rr(tx + 6 + k * 12, y - bh - th + 14, 6, 40, 3), 'rgba(255,170,110,0.35)', null); }
    if (rnd(i * 7 + seed) > 0.5) P(rr(bx + 20, y - bh + 30, 22, 30, 11), 'rgba(255,180,110,0.4)', null); }
  [[60, y + 20], [1010, y + 10], [520, y + 30]].forEach(([px, py], i) => { P(ell(px, py - 200, 30, 150), '#120A16', null); line(px, py, px, py - 60, '#120A16', 8); });
}
function stall(t, o = {}) { // the barber's stall: awning, lantern, mirror, stool
  P(rr(80, 700, 920, 1000, 0), grad(700, 1700, '#2A1812', '#0C0605'), null);
  P(rr(160, 820, 760, 640, 10), grad(820, 1460, '#170C0A', '#24130C'), null); glow(540, 1050, 480, '#FFB070', 0.3);
  const aw = new Path2D(); aw.moveTo(40, 820); aw.lineTo(1040, 820); aw.lineTo(990, 700); aw.lineTo(90, 700); aw.closePath(); P(aw, DK.teal, null);
  for (let i = 0; i < 12; i++) P(poly([90 + i * 76, 700, 128 + i * 76, 700, 134 + i * 78, 820, 96 + i * 78, 820]), 'rgba(241,226,196,0.8)', null);
  for (let i = 0; i < 13; i++) P(ell(70 + i * 78, 822, 38, 15), i % 2 ? DK.teal : DK.cream, null);
  P(rr(640, 900, 200, 260, 90), 'rgba(170,190,200,0.25)', '#C9962E', 8); glow(740, 1000, 130, '#FFE6C8', 0.25); // mirror
  lantern(300, 830, 0.8, t, 60);
}

DRAW.sc1 = (t, d) => { // HOOK — the lion he wanted fades away part by part
  const u = lt('h1'); const kf = (i) => 1 - seg(u, wt('h1', 7) + i * 0.16 - 0.1, wt('h1', 7) + i * 0.16 + 0.25);
  const order = ['tail', 'ear', 'belly', 'mane', 'head', 'legs', 'body'];
  const vis = {}; order.forEach((p, i) => vis[p] = 0.12 + 0.88 * kf(i));
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 950 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 900, sy: 300 }); } },
    { z: 0.3, draw: () => { shoulder(t, { lit: 1 }); inkLion(560, 1130, 1.15, t, { vis, glow: 1.2 });
      order.forEach((p, i) => crumble(560, 1130, 1.15, p, seg(u, wt('h1', 7) + i * 0.16 - 0.1, wt('h1', 7) + i * 0.16 + 0.8), i + 1)); } },
  ], cam);
  dust(t, 40, [60, 300, 960, 1000], '255,215,170', 2);
  const k1 = seg(u, 0, 0.15) * (1 - kin('h1', 7, 0.15, 0.2));
  bigText('HE WANTED', W / 2, 270, 80, '#FFFFFF', k1); bigText('A LION', W / 2, 380, 130, DK.ink2, k1);
  bigText('GOT…', W / 2, 270, 80, '#FFFFFF', kin('h1', 8, 0.1, 0.2)); bigText('NO LION', W / 2, 390, 140, M.gold2, kin('h1', 11, 0.1, 0.25));
};
DRAW.sc2 = (t, d) => { // dawn in Qazwin: the man walks to the barber's stall, a ghost lion beside him
  const u = lt('n2'); const kl = kin('n2', 13, 0.15, 0.6);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 760, sy: 560, k: 0.9, sr: 0.8 }); } },
    { z: 0.1, haze: 0.05, draw: () => { oldTown(700, t, '#1E1222', 3); } },
    { z: 0.3, draw: () => { stall(t); ctx.fillStyle = grad(1600, H + 200, '#22140E', '#070404'); ctx.fillRect(-300, 1600, W + 600, 700); } },
    { z: 0.5, draw: () => { person(820, 1640, 1.0, { col: '#080506', rim: '#FFC890', rimA: 0.7, f: -1 }); // the barber
      const mx = lerp(60, 300, ease(seg(u, 0, 2.6)));
      alpha(0.35 + 0.65 * kl, () => inkLion(mx + 120, 1690, 0.78, t, { glow: 1.6 }));
      person(mx, 1700, 1.05, { col: '#060405', rim: '#FFB070', rimA: 0.75 }); } },
    { z: 1.05, blur: 6, draw: () => { P(rr(-60, 1780, 360, 300, 40), '#0A0605', null); lantern(980, 160, 1.0, t, 300); } },
  ], cam);
  dust(t, 40, [100, 600, 880, 900], '255,210,160', 5);
  chipAt('Rumi · Masnavi, Book I', 300, seg(u, 0.05, 0.35) * (1 - kl), DK.teal);
  bigText('TATTOO ME A LION', W / 2, 330, 84, M.gold2, kl);
};
DRAW.sc3 = (t, d) => { // close-up: the needle starts on the tail — leave it out; then the ear; then the belly
  const off = lineT('n4') - lineT('n3'); const u3 = lt('n3'), u4 = lt('n4');
  const ink = { tail: seg(u3, wt('n3', 1), wt('n3', 5) + 0.3), ear: seg(u4, wt('n4', 1), wt('n4', 2) + 0.3), belly: seg(u4, wt('n4', 6), wt('n4', 7) + 0.3) };
  const xk = { tail: kin('n3', 10, 0.05, 0.3), ear: kin('n4', 3, 0.05, 0.3), belly: kin('n4', 8, 0.05, 0.3) };
  const fadeX = (p) => 1 - 0.75 * seg(GT - (p === 'tail' ? lineT('n3') + wt('n3', 10) : lineT('n4') + (p === 'ear' ? wt('n4', 3) : wt('n4', 8))), 0.5, 1.1);
  const vis = { body: 0.22, legs: 0.22, mane: 0.22, head: 0.22 }; ['tail', 'ear', 'belly'].forEach(p => vis[p] = 0.22 + 0.78 * ink[p] * fadeX(p));
  const groan = Math.max(seg(u3, wt('n3', 4), wt('n3', 5) + 0.5) * (1 - seg(u3, wt('n3', 5) + 0.4, wt('n3', 5) + 0.9)), 0);
  const sh = groan * 10 * Math.sin(t * 60);
  // needle target: tail tip → ear → belly
  const S_ = 1.15, LX = 560, LY = 1130; const tgt = (p) => [LX + LCENT[p][0] * S_, LY + LCENT[p][1] * S_];
  let nt = tgt('tail'); if (u4 >= -0.2) nt = (u4 < wt('n4', 6) - 0.3) ? tgt('ear') : tgt('belly');
  const jab = Math.abs(Math.sin(t * 16)) * 14;
  const cam = { zoom: lerp(1.04, 1.12, ease(t / d)), px: sh, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 940, sy: 260, k: 0.6 }); } },
    { z: 0.3, draw: () => { shoulder(t, { lit: 1 }); inkLion(LX, LY, S_, t, { vis, x: xk, glow: 1 });
      if (groan > 0) alpha(groan, () => { ctx.strokeStyle = 'rgba(255,90,60,0.6)'; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { const r = 60 + ((t * 2 + i / 3) % 1) * 220; ctx.globalAlpha = groan * (1 - ((t * 2 + i / 3) % 1)); ctx.beginPath(); ctx.arc(nt[0], nt[1], r, 0, 6.283); ctx.stroke(); } }); } },
    { z: 0.55, draw: () => { const a = -0.55; hand(nt[0] + Math.cos(a) * jab, nt[1] + Math.sin(a) * jab, 1.0, a); needle(nt[0] + Math.cos(a) * jab, nt[1] + Math.sin(a) * jab, 1.0, a, { ink: 1, glint: 0.6 + 0.4 * Math.sin(t * 7) }); } },
  ], cam);
  dust(t, 30, [100, 500, 880, 800], '255,215,170', 7);
  // tally at the top: TAIL ✕  EAR ✕  BELLY ✕
  [['TAIL', xk.tail, 220], ['EAR', xk.ear, 540], ['BELLY', xk.belly, 850]].forEach(([s, k, x]) => { if (k <= 0) return; withT(x, 330, back(k), 0, () => { ctx.font = '900 64px Montserrat'; const w = ctx.measureText(s).width + 120; P(rr(-w / 2, -50, w, 100, 50), 'rgba(12,6,6,0.75)', DK.red, 4); txt(s, -26, 3, 64, '#FFFFFF', 'Montserrat', 900); txt('✕', w / 2 - 50, 3, 58, DK.red, 'Montserrat', 900); }); });
  bigText('OUCH', W / 2, 330, 120, '#FF8A6A', groan * (1 - xk.tail));
};
DRAW.sc4 = (t, d) => { // the barber, fingers in his teeth — then the needle hits the floor
  const u = lt('n5'); const kt = kin('n5', 4, 0.15, 0.5); const kth = seg(u, wt('n5', 9) - 0.05, wt('n5', 9) + 0.45); const hit = wt('n5', 9) + 0.45;
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#1E120E', '#070404')); beam(980, 200, 160, 520, 1700, 700, '255,190,130', 0.16); glow(760, 500, 500, '#FFB070', 0.2); } },
    { z: 0.25, draw: () => { P(rr(-100, 1600, W + 200, 600, 0), grad(1600, H, '#2A1810', '#0A0605'), null); for (let i = 0; i < 9; i++) line(-100, 1640 + i * i * 9, W + 100, 1640 + i * i * 9, 'rgba(255,190,130,0.08)', 3);
      P(rr(120, 520, 300, 420, 140), 'rgba(170,190,200,0.18)', '#C9962E', 8); lantern(860, 520, 0.85, t, 120); } },
    { z: 0.5, draw: () => { // customer on the stool, back to us, a few lonely blue dots on his shoulder
      P(rr(170, 1500, 220, 30, 8), '#3A2214', null); line(190, 1530, 180, 1700, '#2A160C', 12); line(370, 1530, 380, 1700, '#2A160C', 12);
      person(280, 1520, 1.0, { col: '#080506', rim: '#FFB070', rimA: 0.55, sit: true });
      for (let i = 0; i < 6; i++) { const dx = 240 + rnd(i) * 80, dy = 1240 + rnd(i * 3) * 60; glow(dx, dy, 14, DK.ink, 0.8); }
      // the barber: standing, a hand raised to his mouth
      const bx = 700, by = 1720, s = 1.25; person(bx, by, s, { col: '#090607', rim: '#FFC890', rimA: 0.8, f: -1 });
      withT(bx, by, s, 0, () => { ctx.scale(-1, 1); ctx.strokeStyle = '#090607'; ctx.lineWidth = 32; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -330); ctx.quadraticCurveTo(lerp(110, 120, kt), lerp(-240, -330, kt), lerp(100, 40, kt), lerp(-200, -470, kt)); ctx.stroke(); P(circ(lerp(100, 40, kt), lerp(-200, -470, kt), 22), '#090607', null);
        // the other arm throws the needle
        const ta = lerp(-0.6, 0.9, ease(kth)); ctx.beginPath(); ctx.moveTo(-50, -330); ctx.lineTo(-50 - Math.cos(ta) * 170, -330 + Math.sin(-ta) * -170 - 60 * (1 - kth)); ctx.stroke(); });
      // flying needle
      if (u < hit) { const k = seg(u, wt('n5', 9), hit); const nx = lerp(bx + 150, 560, k), ny = lerp(by - 520, 1780, k * k); needle(nx, ny, 0.5, lerp(-1.2, 3.6, k), { glint: 0.7 }); }
      else { needle(560, 1780, 0.5, 0.15, { glint: 0.3 }); const k = seg(u, hit, hit + 0.6); if (k < 1) { glow(560, 1780, 200 * k, '#FFE6C8', 0.6 * (1 - k)); for (let i = 0; i < 14; i++) { const a = -Math.PI * rnd(i + 2); P(circ(560 + Math.cos(a) * 160 * k, 1780 + Math.sin(a) * 90 * k, 3), `rgba(255,220,170,${1 - k})`, null); } } } } },
  ], cam);
  dust(t, 40, [300, 300, 700, 1300], '255,215,170', 9);
  if (u > hit) flash(u - hit, '255,240,220', 0.2, 0.35);
  bigText('…', W / 2, 330, 130, '#FFFFFF', kt * (1 - kth));
};
DRAW.sc5 = (t, d) => { // QUOTE CARD 1 — the barber's own words, over the unfinished lion
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 540, sy: 1500, k: 0.8 }); ctx.fillStyle = 'rgba(4,6,14,0.45)'; ctx.fillRect(0, 0, W, H); } },
    { z: 0.4, draw: () => { inkLion(560, 1720, 1.3, t, { vis: { tail: 0.08, ear: 0.08, belly: 0.08 }, glow: 1.3 }); } },
  ], cam);
  quoteCard2('q1', 0, 'Who (ever) saw a lion without tail and head and belly?', ['— Masnavi, Book I (tr. Nicholson)'], ['lion', 'tail', 'head', 'belly'], { size: 66, cy: 690, in: -0.2 });
};
DRAW.sc6 = (t, d) => { // our take: he never said "I quit" — he trimmed, one piece at a time
  const u = lt('n6'); const steps = [['tail', 8], ['ear', 9], ['belly', 11], ['mane', 14], ['head', 16], ['legs', 17], ['body', 18]];
  const vis = {}; steps.forEach(([p, w]) => vis[p] = 1 - seg(u, wt('n6', w) - 0.05, wt('n6', w) + 0.3));
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 540, sy: 1180, k: 1, sr: 0.9 }); } },
    { z: 0.15, haze: 0.04, draw: () => { oldTown(1300, t, '#1A0E1A', 6); } },
    { z: 0.35, draw: () => { ctx.fillStyle = grad(1280, H, '#1E120E', '#050304'); ctx.fillRect(-300, 1280, W + 600, 800);
      inkLion(560, 1060, 1.15, t, { vis, glow: 1.3 }); steps.forEach(([p, w], i) => crumble(560, 1060, 1.15, p, seg(u, wt('n6', w) - 0.05, wt('n6', w) + 0.9), i + 3)); } },
    { z: 0.7, draw: () => { person(820, 2150, 1.55, { col: '#040203', rim: M.gold2, rimA: 0.7, f: -1 }); } },
  ], cam);
  dust(t, 40, [80, 500, 920, 900], '255,215,170', 4);
  const k1 = seg(u, 0.2, 0.45) * (1 - kin('n6', 6, 0.15, 0.2));
  bigText('NEVER "I QUIT"', W / 2, 330, 96, '#FFFFFF', k1);
  bigText('ONE PIECE AT A TIME', W / 2, 330, 76, M.gold2, kin('n6', 7, 0.1, 0.25));
};
DRAW.sc7 = (t, d) => { // how goals die: a goal card with a sketched lion; three sticky-note tails get SKIP — and erase the lion
  const u7 = lt('n7'), u8 = lt('n8');
  const notes = [['last 10 min', 'of practice', 1, 'tail'], ['the hard', 'chapter', 7, 'ear'], ['the awkward', 'call', 10, 'belly']];
  const kn = notes.map(n => u8 > -1 ? kin('n8', n[2], 0.15, 0.4) : 0); const ks = notes.map((n, i) => u8 > -1 ? seg(u8, wt('n8', n[2]) + 0.45, wt('n8', n[2]) + 0.7) : 0);
  const vis = {}; notes.forEach((n, i) => vis[n[3]] = 1 - ks[i] * 0.92);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 950 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 860, sy: 820, k: 0.9 }); ctx.fillStyle = '#0E0A10'; for (let i = 0; i < 10; i++) { const x = -40 + i * 120, h = 80 + rnd(i + 31) * 200; ctx.fillRect(x, 1000 - h, 110, h + 900); } } },
    { z: 0.1, draw: () => { ctx.fillStyle = '#0A0709'; ctx.fillRect(-200, 0, W + 400, 200); ctx.fillRect(-200, 1360, W + 400, 800); ctx.fillRect(-200, 0, 120, H); ctx.fillRect(W + 80, 0, 200, H); } },
    { z: 0.3, draw: () => { // cork board
      P(rr(60, 470, 900, 900, 16), grad(470, 1370, '#7A5634', '#4A3018'), '#2A180C', 10); for (let i = 0; i < 260; i++) P(circ(80 + rnd(i * 3) * 860, 490 + rnd(i * 5) * 860, 2), 'rgba(30,16,6,0.35)', null);
      withT(510, 720, 1, -0.02, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 26; P(rr(-330, -210, 660, 420, 8), DK.cream, null); ctx.restore(); P(circ(0, -190, 12), DK.red, null);
        txt('MY GOAL', -300, -160, 44, '#3A2A10', 'Kalam', 700, 'left'); inkLion(-10, 170, 0.62, t, { vis, col: '#1A4A7A', col2: '#3A7AB0', glow: 0, w: 8 }); });
      notes.forEach(([l1, l2], i) => { const k = kn[i]; if (k <= 0) return; const x = 230 + i * 290, y = 1130;
        withT(x, y + (1 - back(clamp(k))) * 50, 1, (i - 1) * 0.05, () => alpha(clamp(k * 2), () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; P(rr(-125, -110, 250, 220, 6), ['#FFD84A', '#9FE0B0', '#FFB0A0'][i], null); ctx.restore();
          txt(l1, 0, -30, 40, '#2A2010', 'Kalam', 700); txt(l2, 0, 22, 40, '#2A2010', 'Kalam', 700); if (ks[i] > 0) stamp('SKIP', 0, 0, 64, DK.red, ks[i] * 0.5, -0.2); })); });
    } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '255,220,170', 11);
  const kA = seg(u7, 0, 0.2) * (1 - kin('n7', 5, 0.15, 0.2)), kB = kin('n7', 5, 0.1, 0.25) * (1 - kin('n7', 12, 0.15, 0.2)), kC = kin('n7', 12, 0.1, 0.25) * (u8 > 0 ? 1 - seg(u8, 0, 0.2) : 1);
  bigText('HOW GOALS DIE', W / 2, 300, 96, '#FFFFFF', kA); bigText('NOT ONE BIG "NO"', W / 2, 300, 88, '#FFFFFF', kB); bigText('SMALL SKIPS', W / 2, 300, 110, M.gold2, kC);
  bigText('EACH ONE = A TAIL', W / 2, 300, 88, M.gold2, kin('n8', 12, 0.1, 0.25));
};
DRAW.sc8 = (t, d) => { // Rumi's line: dawn over the dunes, a whirling silhouette; the needle catches the first light
  const u9 = lt('n9');
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 1180, k: 1.1, sr: 1.0 }); } },
    { z: 0.15, draw: () => { dunes(1280, 60, '#2A1424', 4, 'rgba(255,190,130,0.5)'); } },
    { z: 0.3, draw: () => { dunes(1420, 90, '#160A12', 7, 'rgba(255,170,120,0.45)'); whirler(760, 1360, 0.55, t, t * 2.2, '#FFD8A0', 0.8); } },
    { z: 0.55, draw: () => { dunes(1640, 120, '#0A0508', 9); needle(240, 1520, 1.25, -0.35, { glint: 0.7 + 0.3 * Math.sin(t * 5) }); glow(240, 1520, 120, '#FFE6C8', 0.35); } },
  ], cam);
  dust(t, 40, [60, 700, 960, 900], '255,215,170', 12);
  chipAt('Rumi · right after the story', 300, seg(u9, 0.05, 0.35) * (1 - seg(lt('q2'), -0.4, -0.1)), DK.teal);
  quoteCard2('q2', 0, 'O brother, endure the pain of the lancet…', ['— Masnavi, Book I (tr. Nicholson)'], ['endure', 'pain', 'lancet'], { size: 76, cy: 700, in: -0.25 });
  alpha(seg(lt('q2'), 0.3, 0.7), () => { txt('lancet = the needle', W / 2, 990, 40, M.gold2, 'Montserrat', 700); });
};
DRAW.sc9 = (t, d) => { // the sting may be the lion being drawn: a sky lion inked dot by dot over a climber on the ridge
  const ua = lt('n10'), ub = lt('n10b'); const order = ['legs', 'body', 'belly', 'tail', 'mane', 'head', 'ear'];
  const prog = seg(GT - lineT('n10'), 0.3, d - 1.2); const vis = {}; order.forEach((p, i) => vis[p] = seg(prog * 7 - i, 0, 1));
  const cur = order[Math.min(6, Math.floor(prog * 7))]; const S_ = 1.15, LX = 560, LY = 1080;
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(30, 0, ease(t / d)), cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 1250, k: 1.1 + 0.3 * prog, sr: 1.1 }); } },
    { z: 0.2, draw: () => { inkLion(LX, LY, S_, t, { vis, glow: 1.6, col: '#7FD8FF' }); if (prog < 1) { const [cx, cy] = LCENT[cur]; const nx = LX + cx * S_ + Math.sin(t * 9) * 20, ny = LY + cy * S_; glow(nx, ny, 60, '#FFFFFF', 0.8); needle(nx, ny, 0.7, -0.6, { glint: 1 }); } } },
    { z: 0.4, draw: () => { dunes(1620, 70, '#1A0C14', 5, 'rgba(255,190,130,0.55)'); const cx = lerp(180, 620, ease(t / d)); person(cx, 1620, 0.36, { col: '#050304', rim: '#FFD8A0', rimA: 0.8 }); } },
    { z: 0.65, draw: () => { dunes(1740, 110, '#070406', 13); } },
  ], cam);
  dust(t, 40, [60, 400, 960, 1100], '255,215,170', 14);
  chipAt('in essence', 300, seg(ua, 0.05, 0.3) * (1 - seg(ub, -0.3, 0)), M.gold);
  bigText('STING ≠ FAILURE', W / 2, 330, 96, '#FFFFFF', kin('n10b', 4, 0.1, 0.25) * (1 - kin('n10b', 10, 0.15, 0.2)));
  bigText('THE LION, BEING DRAWN', W / 2, 330, 76, M.gold2, kin('n10b', 11, 0.1, 0.25));
};
DRAW.sc10 = (t, d) => { // action: the to-do list at sunrise — THE TAIL jumps to the top; a 10-minute ring
  const u = lt('n11'); const kup = ease(seg(u, wt('n11', 9) - 0.1, wt('n11', 11) + 0.2)); const kr = seg(u, wt('n11', 12) - 0.1, d);
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 860, sy: 520, k: 0.9 }); ctx.fillStyle = '#0C080C'; for (let i = 0; i < 10; i++) { const x = -40 + i * 120, h = 60 + rnd(i + 51) * 180; ctx.fillRect(x, 700 - h, 110, h + 900); } } },
    { z: 0.15, draw: () => { P(rr(-200, 1480, W + 400, 700, 0), grad(1480, H, '#3A2214', '#100806'), null); line(-200, 1482, W + 200, 1482, 'rgba(255,210,160,0.5)', 4); } },
    { z: 0.35, draw: () => { withT(400, 980, 1, -0.03, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 30; P(rr(-280, -380, 560, 760, 8), DK.cream, null); ctx.restore();
        txt('TODAY', -230, -310, 56, '#3A2A10', 'Kalam', 700, 'left'); line(-240, -270, 240, -270, '#8A6A3A', 3);
        const items = ['reply to emails', 'tidy the desk', 'scroll the news', 'THE TAIL'];
        items.forEach((s, i) => { const slot = i === 3 ? lerp(3, 0, kup) : i + kup; const y = -190 + slot * 120; const tail = i === 3;
          if (tail) { glow(-40, y, 160, M.gold2, 0.35 * kup); P(rr(-250, y - 48, 500, 96, 12), `rgba(246,210,122,${0.25 + 0.5 * kup})`, null); }
          P(rr(-230, y - 20, 40, 40, 6), null, '#3A2A10', 4); txt(s, -170, y + 2, tail ? 52 : 44, tail ? '#8E1B1B' : '#2A2010', 'Kalam', 700, 'left');
          if (tail && kup > 0.6) txt('1', 210, y + 2, 52, '#8E1B1B', 'Kalam', 700); }); });
      // the 10-minute ring
      if (kr > 0) withT(820, 700, 0.85 * back(clamp(kr * 3)), 0, () => { P(circ(0, 0, 130), 'rgba(10,6,8,0.8)', null); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 6.283); ctx.stroke();
        ctx.strokeStyle = M.gold2; ctx.lineCap = 'round'; ctx.shadowColor = M.gold2; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, 110, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(kr * 1.4)); ctx.stroke(); ctx.restore();
        txt('10:00', 0, -6, 64, '#FFFFFF', 'Oswald', 700); txt('min', 0, 50, 34, M.gold2, 'Oswald', 700); }); } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '255,220,170', 15);
  bigText('TODAY', W / 2, 300, 120, '#FFFFFF', seg(u, 0, 0.2) * (1 - kin('n11', 9, 0.15, 0.2)));
  bigText('DO THE TAIL FIRST', W / 2, 300, 88, M.gold2, kin('n11', 9, 0.1, 0.25));
};
DRAW.sc11 = (t, d) => { // comment question: the lion's tail curls into a question mark
  const u = lt('n12'); const kq = ease(seg(u, 0.1, 1.2)); const kc = kin('n12', 6, 0.1, 0.35);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 950 };
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 540, sy: 1300, k: 1 }); ctx.fillStyle = 'rgba(4,6,14,0.35)'; ctx.fillRect(0, 0, W, H); } },
    { z: 0.35, draw: () => { inkLion(700, 1150, 0.9, t, { vis: { tail: 1 - kq }, glow: 1.2 });
      if (kq > 0) withT(400, 880, lerp(0.4, 1, easeOut(kq)), lerp(-0.4, -0.08, kq), () => alpha(kq, () => { ctx.save(); ctx.font = '900 460px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.setLineDash([1, 26]); ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = DK.ink; ctx.shadowColor = DK.ink; ctx.shadowBlur = 30; ctx.strokeText('?', 0, 0);
        ctx.setLineDash([]); ctx.shadowBlur = 0; ctx.globalAlpha *= 0.3; ctx.lineWidth = 5; ctx.strokeStyle = DK.ink2; ctx.strokeText('?', 0, 0); ctx.restore(); })); } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '200,230,255', 16);
  bigText('YOUR TAIL?', W / 2, 300, 120, M.gold2, seg(u, 0.1, 0.35));
  if (kc > 0) withT(860, 560, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 104); b.lineTo(12, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -6, 13), '#222', null); });
};
DRAW.sc12 = (t, d) => { // end card: the whole lion walks across the sunrise
  dawnSky(t, { sx: 540, sy: 1300, k: 1.2, sr: 1.2 }); dunes(1560, 80, '#12080E', 3, 'rgba(255,190,130,0.5)');
  inkLion(lerp(-100, 820, t / d), 1560, 0.75, t, { glow: 1.4, col: '#7FD8FF' });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('keep the whole lion', W / 2, 1080, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1200, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc12') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  layers([
    { z: 0.02, draw: () => { dawnBack(t, { sx: 900, sy: 360, k: 0.9 }); } },
    { z: 0.3, draw: () => { ctx.save(); ctx.translate(0, 260); shoulder(t, { lit: 1 }); inkLion(560, 1130, 1.15, t, { vis: { tail: 0.15, ear: 0.15, belly: 0.15 }, x: { tail: 1, ear: 1, belly: 1 }, glow: 1.4 }); ctx.restore();
      hand(760, 1150, 1.0, -0.55); needle(760, 1150, 1.0, -0.55, { ink: 1, glint: 1 }); } },
  ], { zoom: 1, px: 0, py: 0, cy: 1000 });
  glow(W / 2, 480, 720, '#000', 0.6);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('NO TAIL', W / 2, 390, 200, '#FFFFFF', 1);
  bigText('NO LION', W / 2, 580, 190, M.gold2, 1);
  bigText('the man who skipped the painful parts', W / 2, 730, 48, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
