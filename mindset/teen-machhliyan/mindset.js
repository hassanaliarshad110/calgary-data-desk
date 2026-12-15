// ===== Awazzzz Mindset — "Half Your Life Is Luck" (The Prince, Ch. 25) — vertical 1080x1920, dark cinematic 2.5D
// Series engine for Machiavelli episodes: study set, silhouettes, chess, crown, scale, parchment quote cards,
// word-synced captions, watermark, end card. Uses rig.js helpers (P, rr, circ, glow, txt, withT, alpha, ease...).
let GT = 0;
const M = { red: '#8E1B1B', red2: '#C0392B', blood: '#5A0E0E', black: '#07060A', gold: '#E2B04A', gold2: '#F6D27A',
  parch: '#EADBB8', parch2: '#CDB68A', ink: '#1A120B', wood: '#2A1A10', wood2: '#3A2414', dawn1: '#2A1E3A', dawn2: '#E58A4E', dawn3: '#F7C47A',
  steel: '#20283A', teal: '#2E8C8C' };
function lt(id) { return GT - LINES[id].start; }
function act(id, pad = 0) { const L = LINES[id]; return L && GT >= L.start - pad && GT < L.start + L.dur + pad; }
function wordT(id, k) { return LINES[id].words[k][0]; }   // local time of word k in line id
function lineT(id) { return LINES[id].start; }
function fullFill(c) { ctx.fillStyle = c; ctx.fillRect(-400, -400, W + 800, H + 800); }

// ---- 2.5D layer stack: each layer {z, blur, draw}; camera push (zoom) + drift (px,py)
function layers(L, cam) {
  L.forEach(l => {
    ctx.save();
    const s = 1 + (cam.zoom - 1) * (0.3 + l.z);
    ctx.translate(W / 2 + (cam.fx || 0), (cam.cy || 900));
    ctx.scale(s, s);
    ctx.translate(-W / 2 - (cam.px || 0) * l.z, -(cam.cy || 900) - (cam.py || 0) * l.z);
    if (l.blur) ctx.filter = `blur(${l.blur}px)`;
    l.draw(); ctx.restore();
    if (l.haze) { ctx.fillStyle = `rgba(10,6,14,${l.haze})`; ctx.fillRect(0, 0, W, H); }
  });
}
function camAt(t, d, z0 = 1, z1 = 1.08, px = 30) { return { zoom: lerp(z0, z1, ease(t / d)), px: lerp(-px, px, ease(t / d)), py: 0 }; }

// ---- atmosphere
function dust(t, n = 60, area = [0, 200, W, 1300], col = '255,220,160', seed = 1) {
  for (let i = 0; i < n; i++) {
    const r = rnd(i * 3 + seed), r2 = rnd(i * 7 + seed), r3 = rnd(i * 11 + seed);
    const x = area[0] + ((r * area[2] + t * (8 + r3 * 14) + Math.sin(t * 0.6 + i) * 20) % area[2]);
    const y = area[1] + ((r2 * area[3] - t * (10 + r * 18)) % area[3] + area[3]) % area[3];
    const a = 0.15 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7));
    ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r3 * 2.6, 0, 6.283); ctx.fill();
  }
}
function beam(x1, y1, w1, x2, y2, w2, col = '255,190,120', a = 0.18) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x1 - w1 / 2, y1); ctx.lineTo(x1 + w1 / 2, y1); ctx.lineTo(x2 + w2 / 2, y2); ctx.lineTo(x2 - w2 / 2, y2); ctx.closePath(); ctx.fill();
}
function flick(t, s = 1) { return 1 + 0.06 * Math.sin(t * 13 * s) + 0.04 * Math.sin(t * 29 * s + 1) + 0.03 * Math.sin(t * 7.3); }
function candleM(x, y, t, s = 1, h = 90) {
  withT(x, y, s, 0, () => {
    glow(0, -h - 30, 260 * flick(t), '#FFB45A', 0.5);
    glow(0, -h - 30, 90 * flick(t + 3), '#FFE2A0', 0.6);
    const g = ctx.createLinearGradient(-16, 0, 16, 0); g.addColorStop(0, '#9C8A6A'); g.addColorStop(0.5, '#E8DCC0'); g.addColorStop(1, '#8A7656');
    P(rr(-16, -h, 32, h, 4), g, null);
    P(ell(0, -h, 16, 5), '#F2E6CC', null);
    P(rr(-34, -6, 68, 12, 5), '#3A2A1A', null);
    const fl = Math.sin(t * 9) * 3, fw = Math.sin(t * 13) * 1.5;
    const f = new Path2D(); f.moveTo(0 + fw, -h - 46 + fl); f.bezierCurveTo(13, -h - 26, 9, -h - 8, 0, -h - 6); f.bezierCurveTo(-9, -h - 8, -13, -h - 26, 0 + fw, -h - 46 + fl);
    P(f, '#FFC861', null); P(ell(0, -h - 15, 4, 8), '#FFF6D8', null);
    line(0, -h, 0, -h - 7, '#222', 2);
  });
}
function grain(t) { ctx.save(); ctx.globalAlpha = 0.05; for (let i = 0; i < 260; i++) { const x = rnd(i + Math.floor(t * 30) * 0.37) * W, y = rnd(i * 2.3 + Math.floor(t * 30)) * H; ctx.fillStyle = i % 2 ? '#fff' : '#000'; ctx.fillRect(x, y, 2, 2); } ctx.restore(); }
function vign(a = 0.65) { const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.85); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// ---- props
function crown(x, y, s = 1, t = 0, crack = 0) {
  withT(x, y, s, 0, () => {
    glow(0, -40, 230, M.gold, 0.28);
    const p = new Path2D(); p.moveTo(-120, 30); p.lineTo(-135, -80); p.lineTo(-70, -20); p.lineTo(0, -110); p.lineTo(70, -20); p.lineTo(135, -80); p.lineTo(120, 30); p.closePath();
    const g = ctx.createLinearGradient(-130, -110, 130, 40); g.addColorStop(0, '#FFE39A'); g.addColorStop(0.45, '#D79B2E'); g.addColorStop(1, '#7A4A10');
    P(p, g, '#3A2208', 4);
    P(rr(-125, 20, 250, 40, 8), '#B67A1E', '#3A2208', 4);
    [-70, 0, 70].forEach((cx, i) => P(circ(cx, 40, 12), i == 1 ? M.red2 : '#2E6E8E', '#2A1404', 3));
    [-135, 0, 135].forEach((cx, i) => P(circ(cx, i == 1 ? -112 : -82, 11), '#FFE6A0', '#3A2208', 3));
    // highlight sweep
    const sw = ((t * 0.35) % 1.6) - 0.3; ctx.save(); ctx.clip(p); alpha(0.35, () => beam(-140 + sw * 300, -120, 30, -100 + sw * 300, 60, 30, '255,255,255', 0.9)); ctx.restore();
    if (crack > 0) { ctx.save(); ctx.strokeStyle = '#1A0606'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
      const pts = [[0, -105], [-12, -60], [10, -30], [-8, 5], [6, 55]]; const n = Math.max(1, Math.floor(crack * (pts.length - 1)) + 1);
      ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
      if (crack > 0.6) { ctx.beginPath(); ctx.moveTo(10, -30); ctx.lineTo(50, -50); ctx.moveTo(-8, 5); ctx.lineTo(-55, 0); ctx.stroke(); }
      ctx.restore(); glow(0, -20, 160, M.red2, 0.35 * crack); }
  });
}
function heart(x, y, s = 1, col = '#C9415A', g = 0.4) {
  withT(x, y, s, 0, () => { glow(0, 0, 180, col, g); const p = new Path2D(); p.moveTo(0, 60); p.bezierCurveTo(-110, -10, -70, -100, 0, -50); p.bezierCurveTo(70, -100, 110, -10, 0, 60); P(p, col, '#2A0A10', 4);
    alpha(0.35, () => P(ell(-35, -40, 18, 10, -0.6), '#fff', null)); });
}
function chessPiece(kind, x, y, s = 1, fill = '#0B0A0E', rim = M.gold, rimA = 0.8) {
  withT(x, y, s, 0, () => {
    const p = new Path2D();
    if (kind === 'pawn') { p.moveTo(-50, 0); p.lineTo(50, 0); p.lineTo(42, -18); p.lineTo(26, -26); p.quadraticCurveTo(14, -70, 22, -96); p.arc(0, -120, 32, 0.75, Math.PI - 0.75, true); p.quadraticCurveTo(-14, -70, -26, -26); p.lineTo(-42, -18); p.closePath(); }
    else if (kind === 'king') { p.moveTo(-62, 0); p.lineTo(62, 0); p.lineTo(52, -24); p.lineTo(32, -34); p.quadraticCurveTo(22, -110, 40, -170); p.lineTo(26, -184); p.lineTo(-26, -184); p.lineTo(-40, -170); p.quadraticCurveTo(-22, -110, -32, -34); p.lineTo(-52, -24); p.closePath();
      p.rect(-7, -235, 14, 52); p.rect(-24, -218, 48, 13); }
    else { // queen
      p.moveTo(-60, 0); p.lineTo(60, 0); p.lineTo(50, -24); p.lineTo(30, -34); p.quadraticCurveTo(20, -110, 40, -165); p.lineTo(50, -195); p.lineTo(24, -178); p.lineTo(12, -205); p.lineTo(0, -180); p.lineTo(-12, -205); p.lineTo(-24, -178); p.lineTo(-50, -195); p.lineTo(-40, -165); p.quadraticCurveTo(-20, -110, -30, -34); p.lineTo(-50, -24); p.closePath(); p.arc(0, -214, 11, 0, 6.283); }
    P(p, fill, null);
    ctx.save(); ctx.clip(p); ctx.globalAlpha = rimA; ctx.lineWidth = 7; ctx.strokeStyle = rim; ctx.translate(6, 0); ctx.stroke(p); ctx.restore();
  });
}
function board(cx, cy, w, rows, t, spot = null, depth = 380) { // perspective chessboard
  const top = cy; const wTop = w * 0.62;
  for (let r = 0; r < rows; r++) for (let c = 0; c < 8; c++) {
    const y0 = top + depth * Math.pow(r / rows, 1.15), y1 = top + depth * Math.pow((r + 1) / rows, 1.15);
    const w0 = lerp(wTop, w, r / rows), w1 = lerp(wTop, w, (r + 1) / rows);
    const xa = cx - w0 / 2 + w0 * c / 8, xb = cx - w0 / 2 + w0 * (c + 1) / 8, xc = cx - w1 / 2 + w1 * (c + 1) / 8, xd = cx - w1 / 2 + w1 * c / 8;
    const dark = (r + c) % 2; let col = dark ? '#1A0F0A' : '#5A3E26';
    if (spot && spot[0] === r && spot[1] === c) col = dark ? '#6A4A22' : '#C89A52';
    P(poly([xa, y0, xb, y0, xc, y1, xd, y1]), col, null);
  }
  P(poly([cx - w / 2, top + depth, cx + w / 2, top + depth, cx + w / 2, top + depth + 40, cx - w / 2, top + depth + 40]), '#120A06', null);
}
function scale(x, y, s, tilt, t, leftFn, rightFn) { // balance: tilt>0 = right side down
  withT(x, y, s, 0, () => {
    const g = ctx.createLinearGradient(-10, 0, 10, 0); g.addColorStop(0, '#6A4A14'); g.addColorStop(0.5, '#E2B04A'); g.addColorStop(1, '#6A4A14');
    P(rr(-12, -40, 24, 470, 8), g, null); P(rr(-110, 420, 220, 34, 10), '#8A6220', null); P(rr(-150, 450, 300, 26, 10), '#5A3E12', null);
    glow(0, -40, 60, M.gold2, 0.6); P(circ(0, -40, 20), '#F2CE70', '#4A3008', 3);
    withT(0, -40, 1, tilt, () => {
      P(rr(-330, -10, 660, 20, 10), g, null);
      [-1, 1].forEach(sd => { const ax = sd * 310; const drop = 230 + 0; // pans hang vertically regardless of tilt
        ctx.save(); ctx.translate(ax, 0); ctx.rotate(-tilt);
        line(0, 0, -95, drop, '#B8892E', 3); line(0, 0, 95, drop, '#B8892E', 3);
        P(new Path2D(`M-125 ${drop} Q0 ${drop + 70} 125 ${drop} Z`), '#C79434', '#4A3008', 3);
        if (sd < 0) leftFn && leftFn(0, drop - 10); else rightFn && rightFn(0, drop - 10);
        ctx.restore(); });
    });
  });
}
// stylised Renaissance thinker silhouette (seated, writing, facing right); hand rests at local (205,-55)
function thinker(x, y, s, t, rim = M.gold2, rimA = 0.9) {
  withT(x, y, s, 0, () => {
    const wr = Math.sin(t * 5) * 5, nod = Math.sin(t * 0.8) * 0.03;
    const body = new Path2D();
    body.moveTo(-170, 60); body.bezierCurveTo(-190, -120, -150, -250, -80, -300); body.bezierCurveTo(-40, -330, 10, -330, 40, -300);
    body.bezierCurveTo(70, -270, 80, -230, 90, -200); body.bezierCurveTo(130, -170, 170 + wr, -110, 190 + wr, -70); body.lineTo(215 + wr, -62); body.lineTo(210 + wr, -40);
    body.bezierCurveTo(150, -50, 100, -100, 80, -120); body.bezierCurveTo(90, -80, 100, -30, 110, 60); body.closePath();
    P(body, '#050407', null);
    withT(15, -372, 1, nod, () => {
      const hd = new Path2D(); hd.moveTo(-50, -40); hd.bezierCurveTo(-40, -78, 30, -84, 46, -40); hd.lineTo(52, -12); hd.lineTo(74, 14); hd.lineTo(55, 22); hd.lineTo(59, 33); hd.lineTo(53, 42); hd.lineTo(51, 60); hd.bezierCurveTo(30, 76, -10, 72, -22, 62); hd.lineTo(-40, 44); hd.bezierCurveTo(-62, 20, -62, -20, -50, -40); hd.closePath();
      P(hd, '#050407', null); P(rr(-26, 50, 52, 70, 10), '#050407', null);
      const cap = new Path2D(); cap.moveTo(-64, -14); cap.bezierCurveTo(-80, -96, 44, -112, 60, -36); cap.bezierCurveTo(20, -52, -30, -44, -64, -14); cap.closePath(); P(cap, '#3A0A0A', null);
      ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(47, -34); ctx.lineTo(52, -12); ctx.lineTo(74, 14); ctx.lineTo(55, 22); ctx.lineTo(59, 33); ctx.lineTo(53, 42); ctx.lineTo(51, 60); ctx.stroke(); ctx.restore();
    });
    ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0); ctx.beginPath();
    ctx.moveTo(40, -300); ctx.bezierCurveTo(70, -270, 80, -230, 90, -200); ctx.bezierCurveTo(130, -170, 170 + wr, -110, 190 + wr, -70); ctx.stroke(); ctx.restore();
    withT(208 + wr, -58, 1, 0.35 + Math.sin(t * 5) * 0.06, () => { const q = new Path2D(); q.moveTo(0, 0); q.bezierCurveTo(14, -50, 34, -100, 26, -150); q.bezierCurveTo(6, -100, -6, -50, 0, 0); P(q, '#E9DCC0', null); line(0, 0, 22, -140, '#8A7A60', 2); });
  });
}
// modern person silhouette (standing or seated), facing f (1 right, -1 left)
function person(x, y, s, o = {}) {
  const f = o.f || 1, col = o.col || '#06060A', rim = o.rim || null, sit = o.sit, hair = o.hair;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const p = new Path2D(); let hy;
    if (sit) { hy = -282; p.moveTo(-18, -236); p.lineTo(18, -236); p.bezierCurveTo(52, -232, 72, -214, 74, -186); p.lineTo(78, 0); p.lineTo(-78, 0); p.lineTo(-74, -186); p.bezierCurveTo(-72, -214, -52, -232, -18, -236); p.closePath(); }
    else { hy = -430; p.moveTo(-22, -372); p.lineTo(22, -372); p.bezierCurveTo(60, -366, 86, -350, 90, -318); p.lineTo(94, -182); p.quadraticCurveTo(92, -160, 78, -162); p.lineTo(66, -170); p.lineTo(60, 0); p.lineTo(-60, 0); p.lineTo(-66, -170); p.lineTo(-78, -162); p.quadraticCurveTo(-92, -160, -94, -182); p.lineTo(-90, -318); p.bezierCurveTo(-86, -350, -60, -366, -22, -372); p.closePath(); }
    if (hair) P(rr(-50, hy - 50, 100, 120, [48, 48, 18, 18]), col, null);
    P(rr(-17, hy + 30, 34, 50, 6), col, null);
    P(ell(0, hy, 42, 50), col, null);
    P(p, col, null);
    if (!sit) line(0, -150, 0, -8, 'rgba(255,255,255,0.05)', 3);
    if (rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(3, 0); ctx.stroke(p); ctx.beginPath(); ctx.ellipse(0, hy, 42, 50, 0, -1.4, 1.4); ctx.stroke(); if (hair) { ctx.beginPath(); ctx.moveTo(50, hy - 2); ctx.lineTo(50, hy + 64); ctx.stroke(); } ctx.restore(); }
  });
}
function florenceSkyline(y, col) { // dome + campanile + rooftops (stylised)
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, y);
  for (let i = 0; i < 26; i++) { const x = -200 + i * 60; ctx.lineTo(x, y - 40 - rnd(i + 40) * 50); ctx.lineTo(x + 60, y - 40 - rnd(i + 40) * 50); }
  ctx.lineTo(1400, y); ctx.lineTo(1400, y + 400); ctx.lineTo(-200, y + 400); ctx.closePath(); ctx.fill();
  const d = new Path2D(); d.moveTo(380, y - 80); d.lineTo(380, y - 150); d.bezierCurveTo(390, y - 260, 450, y - 300, 470, y - 300); d.bezierCurveTo(490, y - 300, 550, y - 260, 560, y - 150); d.lineTo(560, y - 80); d.closePath();
  d.rect(458, y - 340, 24, 44); d.rect(340, y - 130, 260, 60); ctx.fill(d);
  ctx.fillRect(640, y - 270, 46, 200); ctx.beginPath(); ctx.moveTo(636, y - 270); ctx.lineTo(663, y - 300); ctx.lineTo(690, y - 270); ctx.fill();
}

function book(x, y, s, t) { withT(x, y, s, 0, () => { P(poly([-200, 40, 0, 60, 0, -60, -180, -80]), '#E2D2AE', null); P(poly([0, 60, 200, 40, 180, -80, 0, -60]), '#D6C49C', null); P(poly([-210, 48, 0, 70, 210, 48, 200, 40, 0, 60, -200, 40]), '#5A1A12', null);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#5A4A30'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-160, -50 + i * 16); ctx.lineTo(-30, -38 + i * 16); ctx.moveTo(30, -38 + i * 16); ctx.lineTo(160, -50 + i * 16); ctx.stroke(); } ctx.restore(); }); }
function inkpot(x, y, s) { withT(x, y, s, 0, () => { P(ell(0, 0, 50, 14), '#000', null); P(new Path2D('M-42 0 Q-48 -60 -20 -70 L20 -70 Q48 -60 42 0 Z'), '#141018', null); P(rr(-18, -92, 36, 24, 4), '#2A1A10', null); alpha(0.5, () => line(28, -60, 34, -10, '#E0B070', 3)); }); }
// ---- reusable sets
function study(t, d, o = {}) { // candlelit Florentine study with dawn window
  const dawn = o.dawn ?? 0.5, cam = o.cam || camAt(t, d), red = o.red || 0;
  layers([
    { z: 0.04, draw: () => {
      fullFill(grad(-200, H, '#120A10', '#050307'));
      // arched window
      const wx = 640, wy = 330, ww = 330, wh = 640;
      const win = new Path2D(); win.moveTo(wx, wy + wh); win.lineTo(wx, wy + ww / 2); win.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); win.lineTo(wx + ww, wy + wh); win.closePath();
      ctx.save(); ctx.clip(win);
      const sk = ctx.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, lerpC('#0B1024', M.dawn1, dawn)); sk.addColorStop(0.65, lerpC('#1A1630', M.dawn2, dawn)); sk.addColorStop(1, lerpC('#2A1A20', M.dawn3, dawn));
      ctx.fillStyle = sk; ctx.fillRect(wx, wy, ww, wh);
      glow(wx + ww * 0.55, wy + wh * 0.92, 300, '#FFC27A', 0.55 * dawn);
      ctx.save(); ctx.translate(wx - 220, 0); ctx.scale(0.62, 0.62); florenceSkyline((wy + wh) / 0.62 - 40, lerpC('#06050A', '#3A2030', dawn * 0.5)); ctx.restore();
      ctx.restore();
      P(win, null, '#2A1A12', 22);
      line(wx + ww / 2, wy + 10, wx + ww / 2, wy + wh, '#2A1A12', 12); line(wx, wy + wh * 0.55, wx + ww, wy + wh * 0.55, '#2A1A12', 12);
      // wall texture stones
      alpha(0.25, () => { for (let i = 0; i < 40; i++) P(rr(rnd(i) * W, 120 + rnd(i + 5) * 1100, 90 + rnd(i + 2) * 80, 40, 6), null, '#2A1A1A', 2); });
    } },
    { z: 0.22, draw: () => { // light beam from window + shelves left
      beam(800, 420, 300, 430, 1250, 760, '255,190,120', 0.14 * (0.4 + dawn));
      P(rr(-40, 260, 300, 900, 6), '#0E0806', null);
      for (let r = 0; r < 5; r++) { P(rr(-40, 300 + r * 175, 300, 16, 3), '#1E120A', null);
        for (let b = 0; b < 9; b++) { const h = 100 + rnd(r * 9 + b) * 50; P(rr(-30 + b * 30, 300 + r * 175 - h, 26, h, 3), ['#3A0E0E', '#2A1A0E', '#1E1A12', '#4A2A10'][(r + b) % 4], null); } }
      glow(120, 700, 260, '#000', 0.4);
    } },
    ...(o.pre || []),
    { z: 0.55, draw: () => { // desk
      const dg = ctx.createLinearGradient(0, 1130, 0, 1500); dg.addColorStop(0, '#3E2614'); dg.addColorStop(1, '#120A06');
      P(rr(-200, 1130, W + 400, 520, 0), dg, null); line(-200, 1132, W + 200, 1132, 'rgba(255,200,140,0.35)', 3);
      ctx.save(); ctx.globalAlpha = 0.12; ctx.strokeStyle = '#E0A060'; ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { const yy = 1170 + i * i * 4.2; ctx.beginPath(); ctx.moveTo(-200, yy); ctx.bezierCurveTo(300, yy + 8 * Math.sin(i), 700, yy - 10 * Math.cos(i), W + 200, yy + 4); ctx.stroke(); } ctx.restore();
      glow(o.candleX ?? 250, 1230, 420, '#FF9A40', 0.18 * flick(t));
      book(250, 1640, 1.5, t); inkpot(860, 1560, 1.3);
      if (!o.noCandle) candleM(o.candleX ?? 250, 1150, t, 1.15);
      o.desk && o.desk();
    } },
    ...(o.extra || []),
    { z: 1.1, blur: 6, draw: () => { // foreground: blurred chess pieces bottom-left/right
      chessPiece('pawn', 90, 1900, 2.2, '#030203', M.gold, 0.25); chessPiece('king', 1010, 1960, 2.0, '#030203', M.gold, 0.2);
    } },
  ], cam);
  glow(o.candleX ?? 250, 1000, 520, '#FF9A40', 0.12 * flick(t));
  dust(t, 70, [380, 420, 560, 900]);
  if (red) { ctx.fillStyle = `rgba(120,10,10,${0.35 * red})`; ctx.fillRect(0, 0, W, H); }
}
function lerpC(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = Math.round(lerp(pa >> 16, pb >> 16, k)), g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, k)), bl = Math.round(lerp(pa & 255, pb & 255, k)); return `rgb(${r},${g},${bl})`; }

function office(t, d, o = {}) { // modern meeting room at dawn: window skyline, long table
  const cam = o.cam || camAt(t, d, 1, 1.07, 26), dawn = o.dawn ?? 0.6, cold = o.cold || 0;
  layers([
    { z: 0.04, draw: () => {
      const sk = ctx.createLinearGradient(0, 200, 0, 1150); sk.addColorStop(0, lerpC('#1C1A34', '#0C1424', cold)); sk.addColorStop(0.7, lerpC('#C46A3E', '#1E2A40', cold)); sk.addColorStop(1, lerpC('#F2B46A', '#2A3650', cold));
      fullFill('#05060A'); ctx.fillStyle = sk; ctx.fillRect(-100, 180, W + 200, 1000);
      glow(560, 1100, 420, lerpC('#FFC27A', '#6A8AC0', cold), 0.6 * (1 - cold * 0.6));
      ctx.fillStyle = lerpC('#140E18', '#0A0E18', cold);
      for (let i = 0; i < 16; i++) { const x = -60 + i * 80, h = 140 + rnd(i + 3) * 420; ctx.fillRect(x, 1150 - h, 70, h); for (let k = 0; k < 10; k++) if (rnd(i * 10 + k) > 0.6) { ctx.fillStyle = 'rgba(255,200,120,0.5)'; ctx.fillRect(x + 10 + (k % 3) * 18, 1150 - h + 20 + Math.floor(k / 3) * 40, 8, 14); ctx.fillStyle = lerpC('#140E18', '#0A0E18', cold); } }
    } },
    { z: 0.18, draw: () => { // window frame mullions
      ctx.fillStyle = '#07070B'; for (let i = 0; i < 5; i++) ctx.fillRect(-20 + i * 280, 150, 24, 1050); ctx.fillRect(-100, 150, W + 200, 40); ctx.fillRect(-100, 1180, W + 200, 30);
      beam(560, 1000, 500, 560, 1500, 1200, lerpC('#FFBE78', '#6A8AC0', cold).replace('rgb(', '').replace(')', ''), 0.1);
    } },
    ...(o.mid || []),
    { z: 0.7, draw: () => { // table
      P(poly([140, 1290, 940, 1290, 1500, 2000, -420, 2000]), grad(1290, 1950, '#1A120E', '#070505'), null); line(140, 1292, 940, 1292, 'rgba(255,190,130,0.4)', 3);
      alpha(0.25, () => P(poly([400, 1300, 680, 1300, 820, 1900, 260, 1900]), grad(1300, 1900, 'rgba(255,190,120,0.5)', 'rgba(255,190,120,0)'), null));
      [[250, 1640, -0.12], [830, 1640, 0.12]].forEach(([lx, ly, r]) => withT(lx, ly, 1.3, r, () => { glow(0, -60, 200, cold ? '#6A9AE0' : '#9AC0FF', 0.25); P(rr(-110, -150, 220, 140, 8), '#14161C', null); P(rr(-100, -142, 200, 124, 4), cold ? '#1A2436' : '#2A3A5A', null); P(poly([-130, 0, 130, 0, 118, -12, -118, -12]), '#22252C', null); }));
      withT(540, 1760, 1.2, 0, () => { P(rr(-34, -70, 68, 74, 10), '#E8E2D6', null); P(new Path2D('M34 -55 Q62 -50 58 -30 Q56 -14 34 -18'), null, '#E8E2D6', 8); });
      o.table && o.table();
    } },
  ], cam);
  dust(t, 40, [100, 500, 880, 800], cold ? '170,190,230' : '255,220,170', 5);
}

// ---- parchment quote card with word-synced reveal
function wrapWords(words, font, maxW) { ctx.font = font; const lines = []; let cur = [];
  words.forEach(w => { const tst = [...cur, w].join(' '); if (ctx.measureText(tst).width > maxW && cur.length) { lines.push(cur); cur = [w]; } else cur.push(w); }); if (cur.length) lines.push(cur); return lines; }
function quoteCard(id, from, text, cite, gold, o = {}) {
  const u = lt(id); const k = easeOut(seg(u, (o.in ?? (wordT(id, from) - 0.45)), (o.in ?? (wordT(id, from) - 0.45)) + 0.5));
  if (k <= 0) return;
  const words = text.split(' '); const size = o.size || 66; const font = `600 ${size}px CrimsonText`;
  const lines = wrapWords(words, font, 800); const lh = size * 1.22; const hh = lines.length * lh + 210; const cy = o.cy || 700;
  withT(W / 2, cy + (1 - k) * 60, 1, (1 - k) * 0.02, () => { alpha(k, () => {
    glow(0, 0, 640, '#000', 0.6);
    const pw = 920, ph = hh; const g = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2); g.addColorStop(0, '#F0E2C2'); g.addColorStop(1, '#D9C292');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    const pp = new Path2D(); pp.moveTo(-pw / 2, -ph / 2 + 10); for (let i = 0; i <= 20; i++) pp.lineTo(-pw / 2 + pw * i / 20, -ph / 2 + Math.sin(i * 2.1) * 5); pp.lineTo(pw / 2, ph / 2); for (let i = 20; i >= 0; i--) pp.lineTo(-pw / 2 + pw * i / 20, ph / 2 + Math.sin(i * 1.7) * 5); pp.closePath();
    P(pp, g, null); ctx.restore();
    alpha(0.5, () => { const r = ctx.createRadialGradient(0, 0, 200, 0, 0, 640); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.55)'); ctx.fillStyle = r; ctx.fill(pp); });
    txt('“', -pw / 2 + 70, -ph / 2 + 70, 150, M.red, 'CrimsonText', 700);
    let wi = 0; const y0 = -ph / 2 + 110 + lh / 2;
    lines.forEach((ln, li) => { ctx.font = font; const lw = ctx.measureText(ln.join(' ')).width; let x = -lw / 2;
      ln.forEach(w => { const gi = from + wi; const said = u >= wordT(id, Math.min(gi, LINES[id].words.length - 1)) - 0.03; const isG = gold.some(g => w.toLowerCase().replace(/[^a-z]/g, '').startsWith(g));
        const fw = `${isG && said ? 700 : 600} ${size}px CrimsonText`; ctx.font = fw; const ww = ctx.measureText(w + ' ').width;
        const col = said ? (isG ? '#8E1B1B' : '#24170C') : 'rgba(60,40,20,0.28)';
        txt(w, x, y0 + li * lh, size, col, 'CrimsonText', isG && said ? 700 : 600, 'left');
        if (isG && said) { ctx.font = fw; ctx.fillStyle = 'rgba(180,120,30,0.5)'; ctx.fillRect(x, y0 + li * lh + size * 0.42, ctx.measureText(w).width, 4); }
        x += ww; wi++; }); });
    txt(cite, 0, ph / 2 - 62, 40, '#5A3A1A', 'CrimsonText', 600);
  }); });
}

// ---- word-synced captions (≤5 words per chunk, gold key word), band y 1250-1450
const KEY = { n2: ['masnavi', 'nets'], n3: ['minute', 'stream'], n4: ['dead', 'stream'], n5: ['wildly', 'caught'], n6: ['verdict'], n8: ['light', 'ashamed'], n9: ['march', 'learns', 'borrows', 'complains'], n11: ['mock', 'half', 'whole'], n12: ['today', 'question'], n13: ['fish'], n14: ['torch', 'awazzzz'] };
const NOCAP = { q1: 0, q2: 0 }; // from word index n onwards the quote card carries the words
const CAPCH = {};
for (const id in LINES) { const ws = LINES[id].words.map(w => w.slice()); ws.forEach(w => { if (w[2].replace(/[^A-Za-z]/g, '') === 'Awaaz') w[2] = 'Awazzzz'; w[2] = w[2].replace(/\.\.\.$/, '…'); });
  const ch = []; let cur = [];
  ws.forEach((w, k) => { cur.push([w, k]); const endP = /[.?!…:]$/.test(w[2]); if (cur.length >= 5 || endP || (/,$/.test(w[2]) && cur.length >= 3)) { ch.push(cur); cur = []; } }); if (cur.length) ch.push(cur);
  // merge 1-word tail chunks into previous when short
  const out = []; ch.forEach(c => { if (c.length === 1 && out.length && out[out.length - 1].length <= 3 && !/[.?!…]$/.test(out[out.length - 1][out[out.length - 1].length - 1][0][2])) out[out.length - 1].push(...c); else out.push(c); });
  CAPCH[id] = out; }
function captions() {
  for (const id of Object.keys(LINES).filter(i => act(i, 0.05) && GT >= LINES[i].start - 0.08).sort((a, b) => LINES[b].start - LINES[a].start).slice(0, 1)) { if (id === 'h1') continue; const u = lt(id); const chs = CAPCH[id];
    let ci = chs.findIndex((c, i) => u >= c[0][0][0] - 0.08 && (i === chs.length - 1 || u < chs[i + 1][0][0][0] - 0.08));
    if (ci < 0) continue; const c = chs[ci];
    if (id in NOCAP && c[0][1] >= NOCAP[id]) continue;
    const endT = c[c.length - 1][0][0] + c[c.length - 1][0][1] + 0.5; if (u > endT && ci === chs.length - 1) continue;
    const pop = 1 + 0.07 * (1 - seg(u - c[0][0][0], -0.08, 0.1));
    const words = c.map(x => x[0][2]); const size = 74; ctx.font = `900 ${size}px Montserrat`;
    // up to 2 lines
    let lines = [words]; if (ctx.measureText(words.join(' ')).width > 900) { const h = Math.ceil(words.length / 2); lines = [words.slice(0, h), words.slice(h)]; }
    withT(W / 2, 1350, pop, 0, () => { let k = 0;
      lines.forEach((ln, li) => { const y = (li - (lines.length - 1) / 2) * (size * 1.12); ctx.font = `900 ${size}px Montserrat`; const lw = ctx.measureText(ln.join(' ')).width; let x = -lw / 2;
        ln.forEach(w => { const wi = c[k][1]; const said = u >= LINES[id].words[wi][0] - 0.04; const key = (KEY[id] || []).some(g => w.toLowerCase().replace(/[^a-z]/g, '').startsWith(g));
          ctx.font = `900 ${size}px Montserrat`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
          ctx.strokeStyle = 'rgba(0,0,0,0.92)'; ctx.lineWidth = 14; ctx.strokeText(w, x, y);
          ctx.fillStyle = key ? M.gold2 : (said ? '#FFFFFF' : 'rgba(255,255,255,0.78)'); ctx.fillText(w, x, y);
          x += ctx.measureText(w + ' ').width; k++; }); }); });
  }
}
// ---- persistent overlays
function watermark(T) {
  const L = document.getElementById('logo'); const x = 78, y = 118, r = 40;
  alpha(0.92, () => { ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); if (L && L.complete) ctx.drawImage(L, x - r * 1.04, y - r * 1.04, r * 2.08, r * 2.08); ctx.restore();
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.strokeStyle = M.gold; ctx.lineWidth = 3; ctx.stroke(); });
  const k = 1 - seg(T, 3.2, 3.7); if (k > 0) alpha(k, () => { ctx.font = '700 30px Oswald'; const s = "RUMI'S VOICE"; const w = ctx.measureText(s).width + 36; P(rr(132, 98, w, 42, 21), 'rgba(10,6,8,0.7)', M.gold, 2); txt(s, 132 + w / 2, 120, 30, M.gold2, 'Oswald', 700); });
}
function bigText(s, x, y, size, col, k, font = 'Montserrat', wt = 900) { if (k <= 0) return; withT(x, y, lerp(1.25, 1, easeOut(k)), 0, () => alpha(k, () => { ctx.font = `${wt} ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = size * 0.16; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); })); }
function flash(t, col = '255,255,255', d = 0.25, a = 0.6) { if (t >= 0 && t < d) { ctx.fillStyle = `rgba(${col},${(1 - t / d) * a})`; ctx.fillRect(0, 0, W, H); } }


// ================= LION & FOX (stylised silhouettes, back-lit rim) =================
// draws a list of parts twice: rim colour offset first, then the dark body on top → crisp rim light on one edge
function rimDraw(parts, rim, rimA, off = [6, -4], body = '#050407') {
  const draw = (col) => parts.forEach(p => { if (p.s) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = p.w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(p.s); ctx.restore(); } else P(p, col, null); });
  if (rim && rimA > 0) { ctx.save(); ctx.globalAlpha *= rimA; ctx.translate(off[0], off[1]); draw(rim); ctx.restore(); }
  draw(body);
}
// lion facing right, feet on y=0, ~400 px tall, ~640 px long at s=1
function tleg(lx, top, w0, w1) { return poly([lx - w0 / 2, top, lx + w0 / 2, top, lx + w1 / 2 + 4, -14, lx + w1 / 2 + 10, 0, lx - w1 / 2, 0]); }
function lion(x, y, s, t, o = {}) {
  withT(x, y, s, 0, () => { if (o.f === -1) ctx.scale(-1, 1);
    const sw = Math.sin(t * 1.6) * 14, br = Math.sin(t * 1.2) * 3;
    const parts = [];
    parts.push(ell(-20, -200 + br, 185, 82), ell(110, -212 + br, 92, 98));
    [[-150, 56, 40], [-95, 52, 38], [80, 58, 42], [140, 56, 40]].forEach(([lx, w0, w1]) => parts.push(tleg(lx, -175, w0, w1)));
    const tail = new Path2D(); tail.moveTo(-190, -235 + br); tail.bezierCurveTo(-255, -225, -280, -160 + sw, -292, -105 + sw); parts.push({ s: tail, w: 15 }); parts.push(ell(-294, -96 + sw, 19, 28, 0.3));
    const mane = new Path2D(); const mx = 175, my = -310 + br;
    for (let i = 0; i <= 28; i++) { const a = -Math.PI * 0.95 + i * (Math.PI * 1.9 / 28); const r = (i % 2 ? 122 : 152) + Math.sin(t * 2 + i) * 4; const px = mx + Math.cos(a) * r * 0.92, py = my + Math.sin(a) * r; i ? mane.lineTo(px, py) : mane.moveTo(px, py); }
    mane.closePath(); parts.push(mane);
    parts.push(ell(238, -296 + br, 72, 64), rr(252, -302 + br, 90, 60, 26), circ(198, -370 + br, 22));
    rimDraw(parts, o.rim || M.gold2, o.rimA ?? 0.9, o.off || [7, -5]);
    if (o.eye) { glow(268, -316 + br, 26, '#FFD27A', 0.8 * o.eye); P(ell(268, -316 + br, 7, 4), `rgba(255,214,130,${o.eye})`, null); }
  });
}
// fox facing right, feet on y=0, ~340 px tall, ~540 px long at s=1 (o.wolf: heavier, lower tail, red eyes)
const FOXHEAD = [150, -250];
function fox(x, y, s, t, o = {}) {
  withT(x, y, s, 0, () => { if (o.f === -1) ctx.scale(-1, 1);
    const wf = o.wolf ? 1 : 0, sw = Math.sin(t * 2.2 + (o.ph || 0)) * 0.07, br = Math.sin(t * 1.5) * 2, hy = -250 + br + 18 * wf;
    const parts = [];
    parts.push(ell(0, -138 + br, 122 + 25 * wf, 46 + 16 * wf));
    parts.push(poly([62, -172 + br, 122, hy + 10, 165, hy + 30, 140, -140, 90, -108]));
    [[-98, 30, 16], [-68, 28, 15], [76, 28, 15], [104, 28, 15]].forEach(([lx, w0, w1]) => parts.push(tleg(lx, -130, w0 + 8 * wf, w1 + 5 * wf)));
    parts.push(ell(150, hy, 42 + 6 * wf, 36 + 4 * wf));
    parts.push(poly([164, hy - 24, 248 + 18 * wf, hy + 12, 244 + 18 * wf, hy + 22, 158, hy + 28]));
    parts.push(poly([124, hy - 18, 128, hy - 86 + 22 * wf, 154, hy - 28]), poly([150, hy - 28, 170, hy - 90 + 22 * wf, 184, hy - 22]));
    const tp = new Path2D(); const r = (o.wolf ? -0.75 : -0.37) + sw;
    tp.ellipse(-200 + 15 * wf, -118 + br + 15 * wf, 104 - 20 * wf, 34 - 4 * wf, r, 0, 6.283); parts.push(tp);
    rimDraw(parts, o.rim || '#F08A3C', o.rimA ?? 0.9, o.off || [6, -5]);
    if (o.eye) { glow(176, hy - 6, 30, o.eyeCol || '#FFB040', 0.9 * o.eye); P(ell(176, hy - 6, 8, 4, 0.3), o.eyeCol || '#FFC860', null); }
  });
}
function foxHead(X, Y, s, f = 1) { return [X + f * FOXHEAD[0] * s, Y + FOXHEAD[1] * s]; }
function snare(x, y, s, t, tight = 0, lit = 0) { // rope snare: peg + noose loop on the ground
  withT(x, y, s, 0, () => {
    if (lit) glow(0, -10, 180, '#FFD27A', 0.5 * lit);
    P(poly([-8, -150, 8, -150, 4, 0, -4, 0]), '#2A1A0E', null);
    ctx.save(); ctx.strokeStyle = lit ? lerpC('#8A6A3A', '#FFD27A', lit) : '#8A6A3A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -140); ctx.bezierCurveTo(30, -150, 60, -60, 50, -20); ctx.stroke();
    const r = lerp(80, 26, tight); ctx.beginPath(); ctx.ellipse(50 + r * 0.2, -10, r, r * 0.32, 0, 0, 6.283); ctx.stroke(); ctx.restore();
  });
}
function jawTrap(x, y, s, col = M.red2) { // tiny toothed trap icon (in the small print)
  withT(x, y, s, 0, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 40, Math.PI, 0); ctx.stroke(); ctx.beginPath(); for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; const r = i % 2 ? 26 : 40; const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    line(-50, 0, 50, 0, col, 6); P(circ(0, 0, 8), col, null); ctx.restore(); });
}
function magnifier(x, y, s, r = 120) { withT(x, y, s, 0, () => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1A120B'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(r * 0.72, r * 0.72); ctx.lineTo(r * 1.6, r * 1.6); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = M.gold; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke(); ctx.restore(); }); }
function mask(x, y, s, t) { // theatre mask (plain, smiling)
  withT(x, y, s, 0, () => { glow(0, 0, 160, '#F6E2B0', 0.25);
    const p = new Path2D(); p.moveTo(-80, -70); p.bezierCurveTo(-40, -100, 40, -100, 80, -70); p.bezierCurveTo(90, 10, 50, 90, 0, 100); p.bezierCurveTo(-50, 90, -90, 10, -80, -70); p.closePath();
    P(p, '#EFE3C6', '#3A2A1A', 4);
    P(ell(-34, -24, 20, 11, 0.15), '#0A0608', null); P(ell(34, -24, 20, 11, -0.15), '#0A0608', null);
    ctx.save(); ctx.strokeStyle = '#0A0608'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 18, 38, 0.35, Math.PI - 0.35); ctx.stroke(); ctx.restore();
    alpha(0.4, () => P(ell(-44, 22, 14, 8), '#D88A7A', null)); alpha(0.4, () => P(ell(44, 22, 14, 8), '#D88A7A', null));
    line(-80, -60, -130, -40, '#8E1B1B', 5); line(80, -60, 130, -40, '#8E1B1B', 5); });
}
function contract(x, y, s, t, o = {}) { // agreement page; o.sig 0..1 signature, o.lens {x,y,k}
  withT(x, y, s, 0, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; P(rr(-300, -380, 600, 760, 8), grad(-380, 380, '#F2EADA', '#D8CCB0'), null); ctx.restore();
    txt('AGREEMENT', 0, -310, 50, '#24170C', 'Oswald', 700); line(-230, -270, 230, -270, '#8A6A3A', 3);
    for (let i = 0; i < 9; i++) P(rr(-230, -230 + i * 34, 460 - (i % 3) * 60, 12, 6), 'rgba(40,30,20,0.35)', null);
    for (let i = 0; i < 5; i++) P(rr(-230, 90 + i * 14, 460, 5, 2), 'rgba(40,30,20,0.3)', null);   // small print
    txt('SIGN HERE', -120, 220, 26, '#8E1B1B', 'Oswald', 700); line(-230, 290, 60, 290, '#24170C', 3);
    const sg = o.sig || 0; if (sg > 0) { ctx.save(); ctx.strokeStyle = '#13235A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.floor(sg * 40);
      for (let i = 0; i <= n; i++) { const u = i / 40; const px = -210 + u * 250, py = 270 - Math.sin(u * 18) * 22 * (1 - u * 0.4) - u * 10; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
    if (o.lens) { const { x: lx, y: ly, k } = o.lens; if (k > 0) alpha(k, () => { ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, 120, 0, 6.283); ctx.clip(); P(rr(lx - 130, ly - 130, 260, 260, 0), '#F6F0E2', null);
      txt('…clause 14(c):', lx, ly - 66, 30, '#24170C', 'CrimsonText', 700); jawTrap(lx, ly + 20, 1.3); txt('no way out', lx, ly + 72, 30, M.red, 'CrimsonText', 700); ctx.restore(); magnifier(lx, ly, 1, 120); }); }
  });
}
function bookIcon(x, y, s) { withT(x, y, s, 0, () => { P(poly([-60, 30, 0, 40, 0, -40, -55, -50]), M.parch, null); P(poly([0, 40, 60, 30, 55, -50, 0, -40]), M.parch2, null); }); }
// ground plane / floor for animal scenes
function floorSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.08, 24); const dawn = o.dawn ?? 0.5;
  layers([
    { z: 0.03, draw: () => { const sk = ctx.createLinearGradient(0, 0, 0, 1250); sk.addColorStop(0, lerpC('#07060C', '#1A1530', dawn)); sk.addColorStop(0.7, lerpC('#120A10', '#7A3A2A', dawn)); sk.addColorStop(1, lerpC('#1A0E0E', '#E8A060', dawn)); fullFill(sk);
      glow(W / 2, 1150, 520, '#FFC27A', 0.35 * dawn); ctx.save(); ctx.translate(-160, 0); ctx.scale(1.1, 1); florenceSkyline(1180, lerpC('#05040A', '#2A1420', dawn)); ctx.restore(); } },
    { z: 0.25, draw: () => { alpha(0.9, () => board(W / 2, 1150, 2100, 8, t, o.spot || null, 760)); } },
    ...(o.mid || []),
    { z: 1.1, blur: 6, draw: () => { chessPiece('pawn', 80, 1920, 2.1, '#030203', M.gold, 0.25); chessPiece('king', 1020, 1980, 1.9, '#030203', M.gold, 0.2); } },
  ], cam);
  dust(t, 60, [0, 300, W, 1000], '255,220,170', o.seed || 3);
}

// ===== "Half Your Life Is Luck" — scene set for The Prince, Ch. 25 (fortune and the raging river)
// New props: fortune coin, storm (rain + lightning), perspective river with flood / barriers / canal / bend, brick wall, boat.

function rainFx(t, k, seed = 1, area = [0, 0, W, H], n = 150) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.55 * k; ctx.strokeStyle = 'rgba(175,195,235,0.7)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  const [x0, y0, w, h] = area;
  for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i + seed) * (w + 200) + t * 260) % (w + 200)) - 100, y = y0 + ((rnd(i * 3.1 + seed) * h + t * 1900) % h); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16, y + 58); ctx.stroke(); }
  ctx.restore();
}
function bolt(x, y, len, seed, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#EAF2FF'; ctx.lineWidth = 7; ctx.shadowColor = '#9FC4FF'; ctx.shadowBlur = 30; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); let cx = x, cy = y; for (let i = 1; i <= 8; i++) { cx += (rnd(seed + i) - 0.5) * 120; cy += len / 8; ctx.lineTo(cx, cy); } ctx.stroke(); ctx.restore(); }
function lightning(u, at, x = 760, y = 160, len = 700, seed = 3) { const dt = u - at; if (dt < 0 || dt > 0.45) return; const a = dt < 0.08 ? 1 : (dt < 0.16 ? 0.3 : (dt < 0.24 ? 0.9 : 1 - (dt - 0.24) / 0.21));
  ctx.fillStyle = `rgba(200,220,255,${0.32 * a})`; ctx.fillRect(0, 0, W, H); bolt(x, y, len, seed, a); }
function cloudBank(y, col, a = 1, t = 0, seed = 1) { alpha(a, () => { for (let i = 0; i < 9; i++) { const x = -100 + i * 160 + Math.sin(t * 0.3 + i) * 20; P(ell(x, y + rnd(i + seed) * 70, 170 + rnd(i * 2 + seed) * 80, 80 + rnd(i * 5 + seed) * 40), col, null); } }); }

// ---- fortune coin: spinning disc, left half storm, right half gold
function fortuneCoin(x, y, r, spin, split = 0, t = 0) {
  const sx = Math.max(0.06, Math.abs(Math.cos(spin)));
  withT(x, y, 1, 0, () => { ctx.save(); ctx.scale(sx, 1);
    glow(0, 0, r * 1.8, '#E2B04A', 0.35);
    P(circ(0, 0, r + 14), '#5A3A10', null);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.clip();
    P(rr(-r, -r, 2 * r, 2 * r, 0), grad(-r, r, '#F6D27A', '#B07A20'), null);
    // dark half (luck/storm) slides in with split
    const dk = split; if (dk > 0) { ctx.fillStyle = `rgba(16,24,44,${0.96 * dk})`; ctx.fillRect(-r, -r, r, 2 * r);
      alpha(dk, () => { cloudBank(-r * 0.25, '#2A3550', 1, t, 4); ctx.save(); ctx.strokeStyle = '#DDE8FF'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.1); ctx.lineTo(-r * 0.62, r * 0.25); ctx.lineTo(-r * 0.42, r * 0.22); ctx.lineTo(-r * 0.58, r * 0.6); ctx.stroke(); ctx.restore(); });
      alpha(dk, () => { chessPiece('king', r * 0.45, r * 0.55, 1.1, '#3A2208', '#FFF0C0', 0.6); }); }
    else { txt('?', 0, 8, r * 1.1, '#6A4510', 'CrimsonText', 700); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = '#FFE7A0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.2832); ctx.stroke(); ctx.setLineDash([4, 14]); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r - 22, 0, 6.2832); ctx.stroke(); ctx.restore();
    if (split > 0) { ctx.fillStyle = '#FFE7A0'; ctx.fillRect(-3, -r, 6, 2 * r * split); }
    ctx.restore(); });
}

// ---- perspective river set: o.flood 0..1, o.wall 0..1 (barriers height), o.calm 0..1 (weather), o.canal 0..1, o.bend -1..1
const HY = 820;
function rp(p) { return HY + Math.pow(p, 1.35) * (H + 160 - HY); }           // depth p (0 horizon .. 1 bottom) -> screen y
function riverGeom(o) { const bend = o.bend || 0, fl = o.flood ?? 0, wl = o.wall ?? 0;
  return p => { const y = rp(p); const cx = W / 2 + bend * 460 * Math.pow(1 - p, 1.6) - bend * 60 * p; const hw = 30 + p * 520 * (1 + 0.35 * fl * (1 - wl)); return { y, cx, hw }; }; }
function brick(x, y, w, h, c1 = '#6A4A34', c2 = '#3A2618') { P(rr(x, y, w, h, 3), grad(y, y + h, c1, c2), 'rgba(20,10,5,0.9)', 2); }
function brickWall(x, y, w, h, k, o = {}) { // builds row by row from bottom, k 0..1
  const bw = o.bw || 90, bh = o.bh || 40, rows = Math.round(h / bh), tot = rows; const built = k * tot;
  for (let r = 0; r < rows; r++) { const rk = clamp(built - r, 0, 1); if (rk <= 0) break; const off = (r % 2) * bw / 2; const yy = y + h - (r + 1) * bh;
    for (let c = -1; c * bw < w + bw; c++) { const xx = x + c * bw + off; if (xx + bw < x || xx > x + w) continue; const ck = clamp(rk * 1.4 - (c / (w / bw)) * 0.4, 0, 1); if (ck <= 0) continue;
      ctx.save(); ctx.beginPath(); ctx.rect(x, y - 400, w, h + 400); ctx.clip(); withT(0, (1 - easeOut(ck)) * -120, 1, 0, () => alpha(ck, () => brick(xx + 2, yy + 2, bw - 4, bh - 4, o.c1, o.c2))); ctx.restore(); } }
  if (o.gold != null) { const r = Math.floor(rows * 0.5), xx = x + Math.floor(w / bw / 2) * bw + (r % 2) * bw / 2, yy = y + h - (r + 1) * bh; glow(xx + bw / 2, yy + bh / 2, 160, '#FFD27A', 0.7 * o.gold); alpha(o.gold, () => brick(xx + 2, yy + 2, bw - 4, bh - 4, '#FFE29A', '#C88A2A')); }
}
function riverSet(t, d, o = {}) {
  const fl = o.flood ?? 1, wl = o.wall ?? 0, calm = o.calm ?? 0, can = o.canal ?? 0, cam = o.cam || camAt(t, d, 1, 1.08, 20); const G = riverGeom(o);
  const N = 40;
  layers([
    { z: 0.03, draw: () => { // sky: storm -> dawn
      const sk = ctx.createLinearGradient(0, 0, 0, HY + 40); sk.addColorStop(0, lerpC('#0A0E1C', '#1E1A36', calm)); sk.addColorStop(0.7, lerpC('#1A2234', '#B8603C', calm)); sk.addColorStop(1, lerpC('#2A3248', '#F4B870', calm)); fullFill(sk);
      glow(W / 2 + 120, HY - 20, 520, '#FFC27A', 0.55 * calm); if (calm > 0) alpha(calm, () => P(circ(W / 2 + 120, HY - 10, 90), '#FFE7B0', null));
      cloudBank(260, lerpC('#1A2030', '#4A2A3A', calm), 0.95 - 0.55 * calm, t, 2); cloudBank(420, lerpC('#222A3C', '#6A3A3A', calm), 0.85 - 0.6 * calm, t * 1.3, 7);
      // distant Tuscan hills + Florence
      ctx.fillStyle = lerpC('#0C101A', '#3A2030', calm); ctx.beginPath(); ctx.moveTo(-200, HY + 10); for (let i = 0; i <= 12; i++) ctx.lineTo(-200 + i * 125, HY - 40 - 50 * Math.sin(i * 1.3) - 30 * rnd(i)); ctx.lineTo(W + 200, HY + 10); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(W * 0.55, 0); ctx.scale(0.45, 0.45); florenceSkyline((HY + 6) / 0.45, lerpC('#06080E', '#2A1420', calm)); ctx.restore();
    } },
    { z: 0.3, draw: () => { // plains + river body
      P(rr(-300, HY, W + 600, H, 0), grad(HY, H, lerpC('#141A16', '#3A3020', calm), '#050605'), null);
      // fields stripes
      alpha(0.25, () => { for (let i = 1; i < 14; i++) { const y = rp(i / 14); line(-300, y, W + 300, y, '#000', 2); } });
      // river polygon
      const L = [], R = []; for (let i = 0; i <= N; i++) { const g = G(i / N); L.push([g.cx - g.hw, g.y]); R.push([g.cx + g.hw, g.y]); }
      const rv = new Path2D(); rv.moveTo(...L[0]); L.forEach(q => rv.lineTo(...q)); R.reverse().forEach(q => rv.lineTo(...q)); rv.closePath();
      P(rv, grad(HY, H, lerpC('#2A3A52', '#C07A4A', calm * 0.8), lerpC('#0A1220', '#1A2A3A', calm)), null);
      // canal (branch to the right) glowing gold when built
      if (can > 0) { const g = G(0.42), g2 = G(0.32); alpha(can, () => { const c = new Path2D(); c.moveTo(g.cx + g.hw - 10, g.y); c.lineTo(W + 200, g.y - 70); c.lineTo(W + 200, g2.y - 120); c.lineTo(g2.cx + g2.hw - 10, g2.y); c.closePath(); P(c, grad(g2.y - 120, g.y, '#E2A060', '#5A4A50'), null); line(g.cx + g.hw, g.y, W + 200, g.y - 70, '#8A6A4A', 6); }); }
      // flood water spreading over the plains
      const ov = fl * (1 - wl); if (ov > 0.02) { ctx.save(); ctx.globalAlpha = 0.75 * ov; ctx.fillStyle = grad(HY, H, '#2A3A52', '#101A28'); ctx.beginPath(); ctx.moveTo(-300, H + 200);
        for (let i = 0; i <= N; i++) { const g = G(i / N); ctx.lineTo(g.cx - g.hw - ov * 700 * (i / N) - 40 * Math.sin(i + t * 3), g.y); }
        for (let i = N; i >= 0; i--) { const g = G(i / N); ctx.lineTo(g.cx + g.hw + ov * 700 * (i / N) + 40 * Math.sin(i * 1.3 + t * 3), g.y); }
        ctx.lineTo(W + 300, H + 200); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // waves rushing toward the viewer
      const sp = 0.12 + 0.35 * fl * (1 - 0.5 * calm);
      for (let j = 0; j < 22; j++) { const p = (j / 22 + t * sp) % 1; const g = G(p); const amp = (3 + 26 * fl * (1 - calm * 0.6)) * p;
        ctx.save(); ctx.globalAlpha = 0.25 + 0.5 * p; ctx.strokeStyle = lerpC('#BFD4F0', '#FFE0B0', calm); ctx.lineWidth = 1.5 + 4 * p; ctx.beginPath();
        for (let k = 0; k <= 16; k++) { const x = g.cx - g.hw * 0.92 + (2 * g.hw * 0.92) * k / 16; const y = g.y + Math.sin(k * 1.7 + j * 2 + t * 5) * amp; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
      // debris swept along by the flood (tree trunks, a roof)
      if (fl > 0.3 && calm < 0.6) for (let i = 0; i < 4; i++) { const p = (i / 4 + t * 0.16) % 1; const g = G(p); const s = 0.2 + p * 1.2; alpha(fl * (1 - calm), () => withT(g.cx + (rnd(i) - 0.5) * g.hw, g.y, s, Math.sin(t * 2 + i) * 0.4, () => {
        if (i % 2) { P(rr(-60, -10, 120, 20, 8), '#2A1A10', null); line(-20, -10, -40, -40, '#2A1A10', 6); } else { P(poly([-50, 0, 0, -36, 50, 0]), '#3A1A14', null); P(rr(-40, 0, 80, 26, 2), '#1A1210', null); } })); }
    } },
    { z: 0.6, draw: () => { // barriers along both banks (perspective brick walls)
      if (wl <= 0) return;
      [-1, 1].forEach(sd => { for (let i = 2; i < N; i++) { const p0 = i / N, p1 = (i + 1) / N; const a = G(p0), b = G(p1); const h0 = wl * (8 + 150 * p0), h1 = wl * (8 + 150 * p1);
        const x0 = a.cx + sd * (a.hw + 4), x1 = b.cx + sd * (b.hw + 4); const f = new Path2D(); f.moveTo(x0, a.y); f.lineTo(x1, b.y); f.lineTo(x1, b.y - h1); f.lineTo(x0, a.y - h0); f.closePath();
        P(f, i % 2 ? '#5A4030' : '#4A3426', 'rgba(15,8,4,0.8)', 1.5); const top = new Path2D(); top.moveTo(x0, a.y - h0); top.lineTo(x1, b.y - h1); ctx.strokeStyle = lerpC('#8A6A4A', '#F0C080', calm); ctx.lineWidth = 2 + 4 * p1; ctx.stroke(top); } });
    } },
    ...(o.mid || []),
    { z: 1.1, blur: 6, draw: () => { // foreground reeds + stones
      for (let i = 0; i < 18; i++) { const x = i < 9 ? -40 + i * 26 : W - 200 + (i - 9) * 26; const h = 220 + rnd(i) * 200; const sw = Math.sin(t * 1.5 + i) * (10 + 30 * fl * (1 - calm));
        ctx.save(); ctx.strokeStyle = '#030403'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, H + 20); ctx.quadraticCurveTo(x + sw * 0.5, H - h * 0.5, x + sw, H - h); ctx.stroke(); ctx.restore(); }
      P(ell(80, H + 10, 220, 90), '#030303', null); P(ell(W - 60, H + 20, 240, 100), '#030303', null);
    } },
  ], cam);
  rainFx(t, fl * (1 - calm), 5);
  dust(t, 40, [0, 300, W, 900], '255,220,170', o.seed || 9);
}
function boat(x, y, s, rot, t, o = {}) { withT(x, y + Math.sin(t * 2.2) * 4 * s, s, rot, () => {
  glow(0, -60, 160, o.glowCol || '#FFC27A', o.glow ?? 0.3);
  P(new Path2D('M-90 0 Q0 40 90 0 L70 -24 L-70 -24 Z'), '#120A06', null); line(0, -24, 0, -200, '#120A06', 7);
  P(poly([4, -196, 4, -40, 92, -50]), o.sail || '#E8D8B4', '#120A06', 3); P(poly([-4, -170, -4, -50, -62, -56]), o.sail2 || '#CDB68A', '#120A06', 3);
  if (o.rim) { ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, 40, 90, 0); ctx.stroke(); ctx.restore(); }
}); }
function rock(x, y, s, col = '#0C0A0A') { withT(x, y, s, 0, () => { P(poly([-70, 0, -50, -50, -10, -80, 40, -60, 70, 0]), col, null); alpha(0.5, () => line(-10, -80, 40, -60, '#C0392B', 3)); }); }
function chipTop(s, y = 300, col = M.gold) { ctx.font = '600 44px CrimsonText'; const w = ctx.measureText(s).width + 56; P(rr(W / 2 - w / 2, y - 37, w, 74, 37), 'rgba(10,6,8,0.62)', col, 2); txt(s, W / 2, y, 44, M.parch, 'CrimsonText', 600); }

// ================= SCENES =================

const R = { sky0: '#02040C', sky1: '#061230', sky2: '#0D2C4C', teal: '#1E6F78', teal2: '#3FA7A8', moon: '#F4EBCB', body: '#03050B' };
function sc(id) { return SCENES.find(s => s.id === id); }
function wT(id, k) { return LINES[id].words[k][0]; }

function starsT(t, n = 170, ymax = 1150, seed = 3) {
  for (let i = 0; i < n; i++) {
    const x = rnd(i * 3 + seed) * W, y = rnd(i * 5 + seed) * ymax, big = rnd(i * 7 + seed) < 0.08;
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1 + rnd(i) * 2.5) + i));
    ctx.fillStyle = `rgba(255,246,222,${(0.25 + rnd(i * 11) * 0.6) * tw})`; ctx.beginPath(); ctx.arc(x, y, big ? 3.2 : 1.6, 0, 6.283); ctx.fill();
    if (big) glow(x, y, 16, '#FFF6DE', 0.25 * tw);
  }
  alpha(0.1, () => { for (let i = 0; i < 260; i++) { const u = rnd(i + 900); const x = u * W, y = 120 + u * 700 + (rnd(i + 77) - 0.5) * 220; ctx.fillStyle = '#CFE2FF'; ctx.fillRect(x, y, 2, 2); } });
}
function moon(x, y, r, t) {
  glow(x, y, r * 6, '#7FA8D8', 0.28); glow(x, y, r * 2.4, '#F4EBCB', 0.5);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#FFFBEA'); g.addColorStop(1, '#E6D8A8');
  P(circ(x, y, r), g, null);
  alpha(0.12, () => { P(circ(x + r * 0.3, y - r * 0.2, r * 0.22), '#8A7A50', null); P(circ(x - r * 0.35, y + r * 0.25, r * 0.15), '#8A7A50', null); P(circ(x + r * 0.05, y + r * 0.45, r * 0.1), '#8A7A50', null); });
}
function dunePath(y, amp, seed) { const p = new Path2D(); p.moveTo(-400, H + 600); for (let x = -400; x <= W + 400; x += 20) p.lineTo(x, y + amp * Math.sin(x * 0.0042 + seed) + amp * 0.45 * Math.sin(x * 0.011 + seed * 2.1)); p.lineTo(W + 400, H + 600); p.closePath(); return p; }
function dunes(y, amp, col, seed, rim = null, rimW = 4) {
  const p = dunePath(y, amp, seed); P(p, col, null);
  if (rim) { ctx.save(); ctx.clip(p); ctx.strokeStyle = rim; ctx.lineWidth = rimW * 2; ctx.stroke(p); ctx.restore(); }
}
function ripples(y0, n, col = 'rgba(160,190,230,0.12)', seed = 1) { ctx.strokeStyle = col; ctx.lineWidth = 2; for (let i = 0; i < n; i++) { const y = y0 + i * i * 3.2; ctx.beginPath(); for (let x = -300; x <= W + 300; x += 30) { const yy = y + 10 * Math.sin(x * 0.012 + i * 1.7 + seed); x === -300 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } }
function lantern(x, y, s, t, chain = 420) {
  withT(x, y, s, Math.sin(t * 0.9 + x) * 0.03, () => {
    line(0, -chain, 0, -92, '#0E0A06', 4);
    glow(0, 5, 260 * flick(t + x), '#FFB45A', 0.42); glow(0, 5, 90, '#FFE2A0', 0.5);
    P(poly([-34, -60, 34, -60, 20, -96, -20, -96]), '#2A1A0A', null); P(circ(0, -102, 8), '#3A2410', null);
    const b = new Path2D(); b.moveTo(-40, -60); b.lineTo(40, -60); b.lineTo(54, 0); b.lineTo(40, 70); b.lineTo(-40, 70); b.lineTo(-54, 0); b.closePath();
    const g = ctx.createLinearGradient(0, -60, 0, 70); g.addColorStop(0, '#FFE19A'); g.addColorStop(0.5, '#F2A040'); g.addColorStop(1, '#A8521A');
    P(b, g, null);
    ctx.save(); ctx.clip(b); ctx.strokeStyle = 'rgba(40,20,6,0.85)'; ctx.lineWidth = 5; for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(i * 18, -70); ctx.lineTo(i * 18 + 60, 80); ctx.moveTo(i * 18, -70); ctx.lineTo(i * 18 - 60, 80); ctx.stroke(); } ctx.restore();
    P(b, null, '#2A1A0A', 5); P(poly([-40, 70, 40, 70, 18, 96, -18, 96]), '#2A1A0A', null);
  });
}
// reed flute (ney): centred at (x,y), length len, angle rot; lit = 0..1 inner light
function ney(x, y, len, rot, s = 1, lit = 0, holes = 1) {
  withT(x, y, s, rot, () => {
    const th = 24, L = len / 2;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
    const g = ctx.createLinearGradient(0, -th, 0, th); g.addColorStop(0, '#E8C98A'); g.addColorStop(0.45, '#B48A4E'); g.addColorStop(1, '#5A3E1E');
    P(rr(-L, -th / 2, len, th, th / 2), g, null); ctx.restore();
    for (let k = 1; k < 7; k++) { const nx = -L + len * k / 7; P(rr(nx - 4, -th / 2 - 2, 8, th + 4, 3), '#6A4A22', null); }
    P(rr(-L - 8, -th / 2 - 4, 46, th + 8, 6), '#C9962E', '#5A3A10', 2); // mouthpiece cap
    line(-L + 20, -th / 2 + 5, L - 10, -th / 2 + 5, 'rgba(255,240,200,0.55)', 3);
    for (let h = 0; h < 6; h++) { const hx = L * 0.12 + h * L * 0.13; const hk = holes * clamp(h + 1 - (1 - holes) * 6); if (hk <= 0) continue;
      P(ell(hx, 0, 6.5, 5), '#1A0E04', null); if (lit > 0) glow(hx, 0, 34, '#FFE2A0', 0.55 * lit); }
    if (lit > 0) { glow(L, 0, 120 * lit, '#FFE2A0', 0.6 * lit); glow(-L, 0, 80 * lit, '#FFE2A0', 0.4 * lit); }
  });
}
// sound waves leaving a point, aimed at angle dir
function waves(x, y, t, dir = 0, n = 5, reach = 520, a = 0.5, col = '246,210,122') {
  for (let i = 0; i < n; i++) { const ph = (t * 0.55 + i / n) % 1; const r = 40 + ph * reach;
    ctx.strokeStyle = `rgba(${col},${(1 - ph) * a})`; ctx.lineWidth = 6 * (1 - ph) + 1.5; ctx.beginPath(); ctx.arc(x, y, r, dir - 0.45, dir + 0.45); ctx.stroke(); }
}
// stylised whirling silhouette (no face), feet at (x,y); spin = phase
function whirler(x, y, s, t, spin, rim = R.teal2, rimA = 0.8) {
  withT(x, y, s, 0, () => {
    const hw = 170 + 22 * Math.sin(spin * 2);
    const sk = new Path2D(); sk.moveTo(-46, -300); sk.bezierCurveTo(-90, -200, -hw * 0.9, -90, -hw, 0);
    for (let xx = -hw; xx <= hw; xx += 10) sk.lineTo(xx, 8 * Math.sin(xx * 0.05 + spin * 3));
    sk.bezierCurveTo(hw * 0.9, -90, 90, -200, 46, -300); sk.closePath();
    P(sk, R.body, null);
    ctx.save(); ctx.clip(sk); for (let k = 0; k < 10; k++) { const a = spin + k * 0.628; const c = Math.cos(a); if (c < 0) continue; const fx = Math.sin(a);
      ctx.strokeStyle = `rgba(63,167,168,${0.22 * c})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx * 40, -300); ctx.quadraticCurveTo(fx * hw * 0.6, -140, fx * hw, 6); ctx.stroke(); } ctx.restore();
    const tor = new Path2D(); tor.moveTo(-46, -300); tor.lineTo(-60, -445); tor.quadraticCurveTo(0, -470, 60, -445); tor.lineTo(46, -300); tor.closePath(); P(tor, R.body, null);
    ctx.strokeStyle = R.body; ctx.lineCap = 'round'; ctx.lineWidth = 30;
    ctx.beginPath(); ctx.moveTo(52, -440); ctx.quadraticCurveTo(110, -520, 150, -600); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-52, -440); ctx.quadraticCurveTo(-120, -440, -185, -410); ctx.stroke();
    P(ell(158, -612, 20, 13, -0.9), R.body, null); P(ell(-196, -406, 20, 12, 0.3), R.body, null);
    P(rr(-15, -500, 30, 40, 8), R.body, null); P(ell(0, -520, 34, 40), R.body, null);
    P(poly([-26, -548, 26, -548, 19, -668, -19, -668]), R.body, null); P(ell(0, -668, 19, 10), R.body, null);
    ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.translate(3, 0);
    ctx.stroke(sk); ctx.beginPath(); ctx.ellipse(0, -520, 34, 40, 0, -1.2, 1.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(26, -548); ctx.lineTo(19, -668); ctx.stroke(); ctx.restore();
  });
}
// robed figure playing the ney (stylised, no face detail), feet at (x,y), facing right
function fluteFigure(x, y, s, t, rim = M.gold2, rimA = 0.85) {
  withT(x, y, s, 0, () => {
    const sway = Math.sin(t * 1.1) * 4;
    const robe = new Path2D(); robe.moveTo(-58, -440); robe.bezierCurveTo(-90, -300, -150, -120, -160, 0); robe.lineTo(150, 0); robe.bezierCurveTo(130, -140, 80, -300, 62, -440); robe.quadraticCurveTo(0, -470, -58, -440); robe.closePath();
    P(robe, R.body, null);
    withT(sway * 0.5, 0, 1, 0, () => {
      P(rr(-15, -505, 30, 50, 8), R.body, null); P(ell(6, -528, 36, 42), R.body, null); P(poly([36, -540, 52, -520, 38, -512]), R.body, null);
      P(poly([-24, -556, 30, -556, 22, -676, -16, -676]), R.body, null); P(ell(3, -676, 19, 10), R.body, null);
      ctx.strokeStyle = R.body; ctx.lineCap = 'round'; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.moveTo(40, -430); ctx.quadraticCurveTo(110, -420, 130, -390); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, -400); ctx.quadraticCurveTo(150, -360, 200, -330); ctx.stroke();
      ney(160, -400, 300, 0.62, 1, 0, 1);
      ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(6, -528, 36, 42, 0, -1.3, 0.9); ctx.stroke(); ctx.restore();
    });
    ctx.save(); ctx.globalAlpha = rimA * 0.8; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(62, -440); ctx.bezierCurveTo(80, -300, 130, -140, 150, 0); ctx.stroke(); ctx.restore();
  });
}
function reedStalk(x, y, h, t, i, col = '#06121A', rim = 'rgba(63,167,168,0.5)', plume = 1) {
  const sw = Math.sin(t * 1.1 + i * 0.7) * 0.05 * h / 600; const tx = x + Math.sin(sw) * h, ty = y - h;
  ctx.strokeStyle = col; ctx.lineWidth = 8 + rnd(i) * 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * h * 0.3, y - h * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = rim; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.quadraticCurveTo(x + 4 + sw * h * 0.3, y - h * 0.5, tx + 3, ty); ctx.stroke();
  const lf = new Path2D(); const ly = y - h * (0.35 + rnd(i + 3) * 0.3), d = rnd(i + 5) > 0.5 ? 1 : -1; lf.moveTo(x + sw * h * 0.2, ly); lf.quadraticCurveTo(x + d * 90, ly - 60, x + d * 170, ly + 30 + Math.sin(t + i) * 8); lf.quadraticCurveTo(x + d * 80, ly - 30, x + sw * h * 0.2, ly + 10); P(lf, col, null);
  if (plume) { withT(tx, ty, 1, sw * 2 + 0.1, () => { P(ell(0, -36, 12, 46), '#2A2416', null); alpha(0.6, () => P(ell(4, -36, 5, 40), 'rgba(246,210,122,0.5)', null)); }); }
}
function nightSky(t, o = {}) {
  fullFill(grad(0, 1500, R.sky0, o.sky2 || R.sky2)); glow(W / 2, 1250, 900, R.teal, 0.25); starsT(t, 170, 1150, o.seed || 3);
  moon(o.mx ?? 790, o.my ?? 400, o.mr ?? 105, t);
}
function desert(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.08, 26);
  layers([
    { z: 0.02, draw: () => nightSky(t, o) },
    { z: 0.15, haze: 0.06, draw: () => dunes(1180, 60, '#0A1A34', 1.0, 'rgba(160,200,240,0.28)') },
    { z: 0.32, draw: () => { dunes(1320, 85, '#071229', 2.3, 'rgba(190,220,255,0.32)'); o.far && o.far(); } },
    ...(o.mid || []),
    { z: 0.62, draw: () => { dunes(1560, 70, '#040A18', 4.1, 'rgba(230,200,140,0.35)'); ctx.save(); ctx.clip(dunePath(1560, 70, 4.1)); ripples(1600, 12); ctx.restore(); o.near && o.near(); } },
    ...(o.extra || []),
    { z: 1.1, blur: 7, draw: () => { for (let i = 0; i < 5; i++) reedStalk(40 + i * 34, 2000, 420 + rnd(i) * 200, t, i, '#020408', 'rgba(63,167,168,0.25)'); for (let i = 0; i < 4; i++) reedStalk(1000 + i * 30, 2010, 380 + rnd(i + 9) * 180, t, i + 9, '#020408', 'rgba(246,210,122,0.2)'); } },
  ], cam);
  dust(t, 55, [0, 300, W, 1250], '190,215,255', o.seed || 2); dust(t, 25, [200, 900, 700, 700], '246,210,122', 7);
}
function compass(x, y, r, ang, t) {
  withT(x, y, 1, 0, () => {
    glow(0, 0, r * 1.8, M.gold, 0.25);
    const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#FFE39A'); g.addColorStop(0.5, '#C9962E'); g.addColorStop(1, '#6A4A14');
    P(circ(0, 0, r), g, null); P(circ(0, 0, r * 0.88), '#081A2A', null);
    for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, l = i % 4 ? 0.05 : 0.12; line(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, Math.cos(a) * r * (0.86 - l), Math.sin(a) * r * (0.86 - l), 'rgba(246,210,122,0.7)', i % 4 ? 2 : 4); }
    [['N', 0], ['E', 1], ['S', 2], ['W', 3]].forEach(([c, k]) => { const a = -Math.PI / 2 + k * Math.PI / 2; txt(c, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.16, M.gold2, 'Oswald', 700); });
    const st = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, rr_ = i % 2 ? r * 0.16 : r * 0.42; st.push(Math.cos(a) * rr_, Math.sin(a) * rr_); } alpha(0.35, () => P(poly(st), R.teal2, null));
    withT(0, 0, 1, ang, () => { P(poly([0, -r * 0.78, r * 0.08, 0, 0, r * 0.1, -r * 0.08, 0]), '#F6D27A', '#5A3A10', 2); P(poly([0, r * 0.78, r * 0.08, 0, 0, -r * 0.1, -r * 0.08, 0]), R.teal2, '#0A2A30', 2); glow(0, -r * 0.7, 60, '#FFE2A0', 0.5); });
    P(circ(0, 0, r * 0.06), '#FFE39A', '#5A3A10', 3);
  });
}
function house(x, y, s, warm = 1) { withT(x, y, s, 0, () => { glow(0, -40, 220, '#FFB45A', 0.35 * warm); P(poly([-90, 0, 90, 0, 90, -90, 0, -150, -90, -90]), '#04080F', null); P(rr(-20, -60, 40, 60, [20, 20, 0, 0]), `rgba(255,190,100,${0.9 * warm})`, null); P(rr(40, -75, 26, 26, 4), `rgba(255,200,120,${0.8 * warm})`, null); P(rr(-66, -75, 26, 26, 4), `rgba(255,200,120,${0.8 * warm})`, null); }); }

// ================= SCENES =================


function S(id) { return SCENES.find(s => s.id === id); }
function wt(id, k) { return LINES[id].words[Math.min(k, LINES[id].words.length - 1)][0]; }
function kin(id, k, pre = 0.1, d = 0.35) { const u = lt(id); return easeOut(seg(u, wt(id, k) - pre, wt(id, k) - pre + d)); }
function chipAt(s, y, k, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }

// ---- head-and-shoulders silhouette; origin bottom centre
function bust(x, y, s, o = {}) {
  const col = o.col || '#06050A', f = o.f || 1;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const b = new Path2D(); b.moveTo(-125, 0); b.bezierCurveTo(-125, -92, -84, -132, -32, -142); b.lineTo(32, -142); b.bezierCurveTo(84, -132, 125, -92, 125, 0); b.closePath();
    P(b, col, null);
    withT(0, -138, 1, o.nod || 0, () => { P(rr(-19, -46, 38, 50, 8), col, null); P(ell(6, -92, 46, 56), col, null);
      if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(9, -92, 46, 56, 0, -1.25, 1.3); ctx.stroke(); ctx.restore(); } });
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(34, -141); ctx.bezierCurveTo(86, -131, 127, -92, 127, 0); ctx.stroke(); ctx.restore(); }
  });
}
function sayBubble(x, y, k, s, col = M.gold2, size = 44, red = false) { if (k <= 0) return; withT(x, y, back(k), 0, () => alpha(clamp(k * 1.5), () => {
  ctx.font = `900 ${size}px Montserrat`; const w = ctx.measureText(s).width + 46; const h = size * 1.7; const b = new Path2D(); b.roundRect(-w / 2, -h / 2, w, h, h / 2.4); b.moveTo(-12, h / 2 - 2); b.lineTo(-28, h / 2 + 26); b.lineTo(12, h / 2 - 2);
  P(b, red ? 'rgba(60,8,8,0.9)' : 'rgba(14,10,8,0.86)', col, 3); txt(s, 0, 2, size, col, 'Montserrat', 900); })); }
function crack(x, y, k, seed = 1, col = '#FF4A3A') { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 24;
  for (let b = 0; b < 6; b++) { const a0 = -0.2 + b * 0.68 + rnd(b + seed) * 0.3; let px = x, py = y; ctx.beginPath(); ctx.moveTo(px, py); const n = 7;
    for (let i = 1; i <= n * k; i++) { const a = a0 + (rnd(b * 9 + i + seed) - 0.5) * 0.9; px += Math.cos(a) * 60; py += Math.sin(a) * 22; ctx.lineTo(px, py); } ctx.stroke(); } ctx.restore(); }
function quoteCard2(id, from, text, cites, gold, o = {}) {
  const u = lt(id); const k0 = o.in ?? (wordT(id, from) - 0.45); const k = easeOut(seg(u, k0, k0 + 0.5)); if (k <= 0) return;
  const words = text.split(' '); const size = o.size || 66; const font = `600 ${size}px CrimsonText`;
  const lines = wrapWords(words, font, 800); const lh = size * 1.22; const ch = cites.length * 48; const hh = lines.length * lh + 170 + ch; const cy = o.cy || 700;
  withT(W / 2, cy + (1 - k) * 60, 1, (1 - k) * 0.02, () => alpha(k, () => {
    glow(0, 0, 640, '#000', 0.6); const pw = 920, ph = hh; const g = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2); g.addColorStop(0, '#F0E2C2'); g.addColorStop(1, '#D9C292');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    const pp = new Path2D(); pp.moveTo(-pw / 2, -ph / 2 + 10); for (let i = 0; i <= 20; i++) pp.lineTo(-pw / 2 + pw * i / 20, -ph / 2 + Math.sin(i * 2.1) * 5); pp.lineTo(pw / 2, ph / 2); for (let i = 20; i >= 0; i--) pp.lineTo(-pw / 2 + pw * i / 20, ph / 2 + Math.sin(i * 1.7) * 5); pp.closePath();
    P(pp, g, null); ctx.restore();
    alpha(0.5, () => { const r = ctx.createRadialGradient(0, 0, 200, 0, 0, 640); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.55)'); ctx.fillStyle = r; ctx.fill(pp); });
    txt('“', -pw / 2 + 70, -ph / 2 + 70, 150, M.red, 'CrimsonText', 700);
    let wi = 0; const y0 = -ph / 2 + 110 + lh / 2;
    lines.forEach((ln, li) => { ctx.font = font; const lw = ctx.measureText(ln.join(' ')).width; let x = -lw / 2;
      ln.forEach(w => { const gi = from + wi; const said = u >= wordT(id, Math.min(gi, LINES[id].words.length - 1)) - 0.03; const isG = gold.some(g => w.toLowerCase().replace(/[^a-z]/g, '') === g);
        const fw = `${isG && said ? 700 : 600} ${size}px CrimsonText`; ctx.font = fw; const ww = ctx.measureText(w + ' ').width;
        txt(w, x, y0 + li * lh, size, said ? (isG ? '#8E1B1B' : '#24170C') : 'rgba(60,40,20,0.28)', 'CrimsonText', isG && said ? 700 : 600, 'left');
        if (isG && said) { ctx.font = fw; ctx.fillStyle = 'rgba(180,120,30,0.5)'; ctx.fillRect(x, y0 + li * lh + size * 0.42, ctx.measureText(w).width, 4); }
        x += ww; wi++; }); });
    cites.forEach((c, i) => txt(c, 0, ph / 2 - 50 - (cites.length - 1 - i) * 48, 38, '#5A3A1A', 'CrimsonText', 600));
  }));
}


const TC = { ink: '#05070C', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', red: '#E2503A', blood: '#B3232E',
  leaf: '#123A2A', leaf2: '#2F8F5A', fresh: '#6FD08A', stem: '#2A1E14', stem2: '#4A3220', parch: '#EADBB8', soil: '#2A1A12' };
function wk(id, s) { const ws = LINES[id].words; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) return k; return 0; }
function wkn(id, s, n) { const ws = LINES[id].words; let c = 0; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) { if (c === n) return k; c++; } return wk(id, s); }
function kw(id, s, pre = 0.1, d = 0.35) { return kin(id, wk(id, s), pre, d); }
function wts(id, s) { return wt(id, wk(id, s)); }
function kout(id, s) { return 1 - seg(lt(id), wts(id, s) - 0.32, wts(id, s) - 0.12); }
// ---------- robed figure (from the handmaiden episode, + spade, staff, sash, age)
function robed(x, y, s, t, o = {}) {
  const ph = o.walk ?? 0, col = o.col || TC.ink, age = o.age || 0;
  withT(x, y, s, (o.lean || 0) + age * 0.22 * (o.f || 1), () => { ctx.scale(o.f || 1, 1 - age * 0.08);
    const bob = Math.abs(Math.sin(ph)) * 6 * (o.walk != null ? 1 : 0); ctx.translate(0, -bob);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22;
    [[ph, -10], [ph + Math.PI, 12]].forEach(([p, ox]) => { const sw = Math.sin(p) * 26 * (o.walk != null ? 1 : 0); ctx.beginPath(); ctx.moveTo(ox, -150); ctx.lineTo(ox + sw, bob); ctx.stroke(); });
    ctx.restore();
    const hem = Math.sin(ph * 2) * 6;
    const robe = new Path2D(); robe.moveTo(-52, -400); robe.bezierCurveTo(-74, -300, -100, -180, -110 - hem, -60); robe.lineTo(106 + hem, -64); robe.bezierCurveTo(94, -200, 72, -300, 54, -400); robe.quadraticCurveTo(0, -426, -52, -400); robe.closePath();
    P(robe, col, null);
    if (o.tear) { const f = Math.sin(t * 14) * 8; P(poly([96, -140, 150 + f, -120, 128, -96 + f, 104, -100]), col, null); alpha(0.8, () => line(98, -138, 104, -100, TC.gold, 2)); }
    if (o.sash) P(poly([-56, -380, 54, -380, 70, -330, -70, -330]), o.sash, null);
    const hx = 4 + age * 26, hy = -468 + age * 34;
    P(rr(-14, -440, 28, 44, 8), col, null); P(ell(hx, hy, 34, 40), col, null);
    P(ell(hx - 2, hy - 32, 48 + (o.tall ? 6 : 0), 26 + (o.tall ? 8 : 0), -0.08), col, null); P(ell(hx + 6, hy - 46 - (o.tall ? 14 : 0), 30, 18 + (o.tall ? 6 : 0)), col, null);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(-30, -380); ctx.lineTo(-56, -260); ctx.stroke();
    if (o.spade != null) { const a = o.spade; const hx2 = 30 + Math.cos(a) * 130, hy2 = -380 + Math.sin(a) * 130; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(hx2, hy2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#3A2614'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx2, hy2 - 70); ctx.lineTo(hx2 + 6, hy2 + 300 - age * 40); ctx.stroke(); ctx.restore();
      withT(hx2 + 8, hy2 + 300 - age * 40, 1, 0.04, () => { P(new Path2D('M-34 0 L34 0 L28 70 Q0 96 -28 70 Z'), grad(0, 90, '#B8B0A0', '#5A5246'), '#1A140E', 3); alpha(0.5, () => line(-20, 10, -14, 60, '#fff', 3)); }); ctx.save(); }
    else if (o.wave != null) { const a = -1.2 + Math.sin(t * 4) * 0.25 * o.wave; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 140, -380 + Math.sin(a) * 140); ctx.stroke(); }
    else if (o.point != null) { const a = o.point; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 160, -380 + Math.sin(a) * 160); ctx.stroke(); }
    else if (o.staff) { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(70, -300); ctx.stroke(); ctx.restore(); line(78, -560, 70, 0, '#2A1A0A', 10); P(circ(78, -566, 12), TC.gold, null); ctx.save(); }
    else { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(52, -262); ctx.stroke(); }
    ctx.restore();
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(54, -400); ctx.bezierCurveTo(72, -300, 94, -200, 106 + hem, -64); ctx.stroke(); ctx.beginPath(); ctx.ellipse(hx, hy, 34, 40, 0, -1.3, 1.2); ctx.stroke(); ctx.restore(); }
  });
}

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
