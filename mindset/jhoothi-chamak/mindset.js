// ===== Awazzzz Mindset — "Bold Promise or Patient Plan?" (Discourses I.53, tr. Thomson) — vertical 1080x1920, dark cinematic 2.5D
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
const KEY = { n2: ['hannibal', 'italy'], n3: ['fabius', 'mocks', 'delayer'], n4: ['varro', 'finish'], n5: ['consul', 'cannae', 'worst'], n6: ['pattern', 'discourses'], n7: ['bold', 'patience', 'saves'], n8: ['fluent', 'double', 'loud', 'quiet', 'cost'], n9: ['twist', 'burns'], n10: ['amazing', 'cost', 'nobody'], n11: ['promise', 'below'], n12: ['awazzzz', 'shine'] };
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
  const k = 1 - seg(T, 3.2, 3.7); if (k > 0) alpha(k, () => { ctx.font = '700 30px Oswald'; const s = "MACHIAVELLI'S RULES"; const w = ctx.measureText(s).width + 36; P(rr(132, 98, w, 42, 21), 'rgba(10,6,8,0.7)', M.gold, 2); txt(s, 132 + w / 2, 120, 30, M.gold2, 'Oswald', 700); });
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

const DRAW = {};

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


// ===== "Waiting to Be Called Back" — scene set for The Prince, Ch. 24 (Why the Princes of Italy Have Lost Their States)
// New for this episode: Milan at dawn on the Lombard plain (Alps, walled city, square-towered castle, winding road, mist),
// an army's pike tips and pennants cresting a ridge, a cloaked duke who walks out of the gate, hired Swiss pikemen who
// march in through snow and later ground their pikes and turn away, a hooded figure caught in a spotlight, prison bars,
// calm-to-storm sky, a crown held up on three pikes that pull away, a dawn football pitch with floodlights, bench,
// coach and a player who gets up and runs drills between cones.
const MI = { sky0: '#140F2A', sky1: '#3A2348', sky2: '#B4574A', sky3: '#F2A35E', alps: '#4A3A5E', city: '#120C16', cityLit: '#FFB45A', road: '#2A1C18' };

function wi(id, pre, nth = 0) { const ws = LINES[id].words; let c = 0; for (let k = 0; k < ws.length; k++) { if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(pre)) { if (c === nth) return k; c++; } } return 0; }
function K(id, pre, d = 0.35, p = 0.1, nth = 0) { return easeOut(seg(lt(id), wt(id, wi(id, pre, nth)) - p, wt(id, wi(id, pre, nth)) - p + d)); }

// ---------- sky + land ----------
function dawnSkyM(t, o = {}) {
  const st = o.storm || 0, sun = o.sun ?? 1, sx = o.sx ?? 700, sy = o.sy ?? 880;
  const g = ctx.createLinearGradient(0, -200, 0, 1000);
  g.addColorStop(0, lerpC(MI.sky0, '#07080E', st)); g.addColorStop(0.45, lerpC(MI.sky1, '#12141E', st)); g.addColorStop(0.8, lerpC(MI.sky2, '#262634', st)); g.addColorStop(1, lerpC(MI.sky3, '#3A3A46', st));
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  alpha((1 - st) * 0.8, () => { for (let i = 0; i < 60; i++) { const x = rnd(i * 3 + 9) * W, y = rnd(i * 7 + 4) * 420; const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,240,220,${0.45 * tw * (1 - y / 460)})`; ctx.fillRect(x, y, 2.4, 2.4); } });
  alpha(sun * (1 - st), () => { glow(sx, sy, 820, '#FF9A5A', 0.4); glow(sx, sy, 360, '#FFD48A', 0.6); P(circ(sx, sy, 80), '#FFE6B0', null); glow(sx, sy, 140, '#FFF4D0', 0.6);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.02); for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = `rgba(255,215,150,${0.045 + 0.025 * Math.sin(t * 0.7 + i)})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -50); ctx.lineTo(1400, 50); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  alpha(0.5 * (1 - st), () => { for (let i = 0; i < 6; i++) { const y = 420 + i * 70 + rnd(i) * 30, x = ((i * 260 + t * (10 + i * 3)) % (W + 700)) - 350; P(ell(x, y, 240 + rnd(i + 4) * 160, 12 + rnd(i) * 8), i % 2 ? 'rgba(255,170,130,0.5)' : 'rgba(150,110,170,0.5)', null); } });
  if (st > 0) { cloudBank(140, `rgba(18,18,28,${0.95 * st})`, 1, t, 3); cloudBank(330, `rgba(28,28,40,${0.9 * st})`, 1, t * 1.3, 7); cloudBank(520, `rgba(40,40,54,${0.7 * st})`, 1, t * 0.8, 11); }
}
function alps(y, col, seed = 1, amp = 260) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, y + 200); let x = -300; let i = 0;
  while (x < W + 300) { const h = amp * (0.45 + rnd(seed + i) * 0.55); ctx.lineTo(x + 70, y - h); ctx.lineTo(x + 100, y - h + 30); ctx.lineTo(x + 170, y - h * 0.4); x += 170; i++; } ctx.lineTo(W + 300, y + 200); ctx.closePath(); ctx.fill();
  alpha(0.35, () => { x = -300; i = 0; ctx.fillStyle = '#F4E6F0'; while (x < W + 300) { const h = amp * (0.45 + rnd(seed + i) * 0.55); if (h > amp * 0.7) { ctx.beginPath(); ctx.moveTo(x + 40, y - h + 50); ctx.lineTo(x + 70, y - h); ctx.lineTo(x + 100, y - h + 30); ctx.lineTo(x + 86, y - h + 46); ctx.closePath(); ctx.fill(); } x += 170; i++; } }); }
// walled Milan with a square-towered castle (stylised); baseline y; lit windows 0..1
function milanCity(cx, y, s, col, lit = 1, t = 0, banner = 0) {
  withT(cx, y, s, 0, () => {
    ctx.fillStyle = col;
    // houses + church roofs behind the wall
    for (let i = 0; i < 22; i++) { const x = -620 + i * 58, h = 60 + rnd(i + 21) * 90; ctx.fillRect(x, -h - 40, 50, h + 40); ctx.beginPath(); ctx.moveTo(x - 4, -h - 40); ctx.lineTo(x + 25, -h - 70); ctx.lineTo(x + 54, -h - 40); ctx.fill(); }
    ctx.fillRect(-420, -260, 30, 220); ctx.beginPath(); ctx.moveTo(-424, -260); ctx.lineTo(-405, -310); ctx.lineTo(-386, -260); ctx.fill();
    ctx.fillRect(330, -230, 34, 200); ctx.beginPath(); ctx.moveTo(326, -230); ctx.lineTo(347, -285); ctx.lineTo(368, -230); ctx.fill();
    // city wall with crenellations
    ctx.fillRect(-640, -60, 1280, 80); for (let i = 0; i < 40; i++) ctx.fillRect(-640 + i * 32, -78, 18, 20);
    // castle: two square corner towers + tall central gate tower
    const tower = (x, w, h) => { ctx.fillRect(x - w / 2, -h, w, h); for (let k = 0; k < 4; k++) ctx.fillRect(x - w / 2 + k * (w / 3.5), -h - 22, w / 6, 22); ctx.fillRect(x - w / 2 - 8, -h - 4, w + 16, 10); };
    tower(-150, 110, 230); tower(150, 110, 230); ctx.fillRect(-150, -170, 300, 170); for (let i = 0; i < 9; i++) ctx.fillRect(-150 + i * 34, -188, 18, 20);
    ctx.fillRect(-34, -360, 68, 360); ctx.beginPath(); ctx.moveTo(-46, -360); ctx.lineTo(0, -430); ctx.lineTo(46, -360); ctx.fill();
    // gate
    P(new Path2D('M-34 20 L-34 -50 Q0 -90 34 -50 L34 20 Z'), 'rgba(0,0,0,0.9)', null);
    // windows
    alpha(lit, () => { for (let i = 0; i < 26; i++) { const x = -600 + rnd(i * 4 + 3) * 1200, yy = -40 - rnd(i * 6 + 1) * 110; const f = 0.6 + 0.4 * Math.sin(t * 3 + i * 2); P(rr(x, yy, 8, 12, 2), `rgba(255,190,100,${f})`, null); }
      [[-150, -160], [150, -160], [0, -300], [0, -250]].forEach(([x, yy]) => { P(rr(x - 6, yy, 12, 18, 2), '#FFC870', null); glow(x, yy + 9, 30, '#FFB45A', 0.5); }); });
    if (banner > 0) { const bh = 90 * banner, wv = Math.sin(t * 4); line(0, -430, 0, -540, col, 6); P(new Path2D(`M2 -540 Q50 ${-530 + wv * 6} 96 ${-536 + wv * 3} L90 ${-540 + bh * 0.6} Q46 ${-500 + bh * 0.6 + wv * 5} 2 ${-540 + bh * 0.62} Z`), M.gold, '#5A3A10', 3); glow(40, -520, 120, M.gold2, 0.4 * banner); }
  });
}
function roadPath(y0, x0, x1) { const p = new Path2D(); p.moveTo(x0 - 20, y0); p.bezierCurveTo(x0 + 140, y0 + 300, x1 - 500, y0 + 500, x1 - 380, H + 200); p.lineTo(x1 + 380, H + 200); p.bezierCurveTo(x1 - 120, y0 + 520, x0 + 220, y0 + 280, x0 + 20, y0); p.closePath(); return p; }
function mist(y, t, a = 0.35, col = '255,200,170') { for (let i = 0; i < 7; i++) { const x = ((i * 300 + t * (14 + i * 4)) % (W + 900)) - 450; const g = ctx.createRadialGradient(x, y + rnd(i) * 60, 10, x, y + rnd(i) * 60, 360); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - 380, y - 300, 760, 640); } }
function snowFx(t, k = 1, n = 90) { if (k <= 0) return; for (let i = 0; i < n; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30 + t * 20) % W, y = (rnd(i * 3) * H + t * (60 + rnd(i * 5) * 80)) % H; ctx.fillStyle = `rgba(240,240,255,${0.55 * k})`; ctx.beginPath(); ctx.arc(x, y, 2 + rnd(i * 7) * 3, 0, 6.283); ctx.fill(); } }

// Milan set: o.city {x,y,s}, o.storm, o.sun, o.lit, o.banner, o.mid [], o.fg (draw), o.snow, o.army (0..1)
function milanSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.06, 18), st = o.storm || 0;
  const cy = o.cityY ?? 1010;
  layers([
    { z: 0.02, draw: () => dawnSkyM(t, { storm: st, sun: o.sun ?? 1, sy: o.sunY ?? 860, sx: o.sunX ?? 700 }) },
    { z: 0.1, draw: () => { alps(cy - 120, lerpC(MI.alps, '#1A1A26', st), 3, 300); alpha(0.5, () => mist(cy - 140, t, 0.25)); } },
    { z: 0.18, draw: () => { alps(cy - 30, lerpC('#2E2238', '#101018', st), 9, 150);
      if (o.army > 0) armyRidge(t, o.army, cy - 70); } },
    { z: 0.3, draw: () => { milanCity(o.cityX ?? 540, cy, o.cityS ?? 0.78, lerpC(MI.city, '#08080C', st), o.lit ?? 1, t, o.banner || 0); alpha(0.6, () => mist(cy + 10, t * 1.2, 0.22)); } },
    { z: 0.45, draw: () => { // plain + road
      P(rr(-300, cy + 8, W + 600, H, 0), grad(cy, H, lerpC('#2A1A20', '#101014', st), '#07050A'), null);
      const rp = roadPath(cy + 14, o.cityX ?? 540, 600); P(rp, grad(cy, H, lerpC('#6A4A3A', '#22222A', st), '#1A120E'), null);
      alpha(0.35 * (1 - st), () => { ctx.save(); ctx.clip(rp); glow(o.sunX ?? 700, cy + 120, 520, '#FFB070', 0.5); ctx.restore(); });
      for (let i = 0; i < 30; i++) { const x = rnd(i * 3 + 2) * W, y = cy + 60 + rnd(i * 5) * 700; withT(x, y, 0.4 + (y - cy) / 900, 0, () => P(poly([-30, 0, -20, -40 - rnd(i) * 30, -8, -10, 0, -60 - rnd(i * 2) * 30, 8, -8, 18, -36, 30, 0]), 'rgba(8,6,10,0.85)', null)); }
    } },
    ...(o.mid || []),
    { z: 0.95, blur: o.fgBlur ?? 0, draw: () => { o.fg ? o.fg() : null; } },
  ], cam);
  if (o.snow) snowFx(t, o.snow);
  if (st > 0.2) rainFx(t, st, 5);
}
function armyRidge(t, k, y) { // pike tips + pennants cresting the ridge, left side, glinting
  const n = Math.floor(40 * k);
  for (let i = 0; i < n; i++) { const x = -40 + i * 16 + Math.sin(i * 1.7) * 6, yy = y - 10 + rnd(i * 3) * 30, h = 70 + rnd(i * 5) * 40, lean = Math.sin(t * 2 + i) * 2;
    line(x, yy, x + lean, yy - h, 'rgba(10,8,12,0.95)', 3); P(poly([x + lean - 4, yy - h, x + lean, yy - h - 14, x + lean + 4, yy - h]), '#D8D0C8', null);
    if (i % 6 === 0) { const wv = Math.sin(t * 5 + i); P(poly([x + lean, yy - h + 6, x + lean + 34, yy - h + 12 + wv * 3, x + lean, yy - h + 22]), i % 12 ? '#1E2A5A' : '#6A1A1A', null); }
    if (rnd(i * 9 + Math.floor(t * 3)) > 0.92) glow(x + lean, yy - h - 8, 16, '#FFF2C0', 0.9); }
  alpha(0.35, () => { for (let i = 0; i < 6; i++) glow(40 + i * 90 * k, y + 20, 120, '#C8A080', 0.35); }); // dust
}

// ---------- figures ----------
// cloaked duke: feet at (0,0), facing f; o.hood (disguise), o.walk 0..1 stride phase, o.rim
function duke(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#06050A', rim = o.rim, rimA = o.rimA ?? 0.85, w = o.walk || 0;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(w * 6.283) * 26;
    const legs = new Path2D(); legs.moveTo(-26, -150); legs.lineTo(-30 + sw, 0); legs.lineTo(-10 + sw, 0); legs.lineTo(0, -140); legs.lineTo(10 - sw, 0); legs.lineTo(30 - sw, 0); legs.lineTo(26, -150); legs.closePath(); P(legs, col, null);
    const cloak = new Path2D(); cloak.moveTo(-34, -380); cloak.bezierCurveTo(-90, -330, -110, -200, -120 - sw * 0.6, -90); cloak.lineTo(100 - sw * 0.3, -110); cloak.bezierCurveTo(96, -220, 80, -330, 34, -380); cloak.closePath(); P(cloak, col, null);
    P(rr(-16, -410, 32, 40, 6), col, null);
    if (o.hood) { P(new Path2D('M-58 -400 Q-60 -500 0 -510 Q62 -500 56 -400 Q40 -380 0 -384 Q-40 -380 -58 -400 Z'), col, null); }
    else { P(ell(4, -446, 38, 46), col, null); P(new Path2D('M-46 -470 Q-40 -512 10 -510 Q60 -506 58 -470 Q20 -480 -46 -470 Z'), '#3A0A0A', null); } // ducal beret
    if (rim) { ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0); ctx.beginPath(); ctx.moveTo(34, -380); ctx.bezierCurveTo(80, -330, 96, -220, 100, -110); ctx.stroke();
      ctx.beginPath(); if (o.hood) { ctx.moveTo(10, -508); ctx.quadraticCurveTo(62, -500, 56, -400); } else ctx.ellipse(4, -446, 38, 46, 0, -1.3, 1.3); ctx.stroke(); ctx.restore(); }
  });
}
// pikeman: kettle hat + long pike; o.ang pike angle from vertical (rad), o.turn (back to us), o.march phase
function pikeman(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#07060A', ang = o.ang ?? 0.12, m = o.march ?? 0;
  withT(x, y + Math.abs(Math.sin(m * 6.283)) * -6, s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(m * 6.283) * 20;
    P(new Path2D(`M-24 -170 L${-26 + sw} 0 L${-8 + sw} 0 L0 -150 L${8 - sw} 0 L${26 - sw} 0 L24 -170 Z`), col, null);
    P(new Path2D('M-46 -330 Q-50 -360 -20 -372 L20 -372 Q50 -360 46 -330 L54 -170 L-54 -170 Z'), col, null);
    P(rr(-14, -392, 28, 26, 6), col, null); P(ell(0, -420, 34, 40), col, null);
    P(new Path2D('M-62 -430 Q-40 -478 0 -480 Q40 -478 62 -430 Q0 -440 -62 -430 Z'), col, null); // kettle hat brim
    if (o.rim) alpha(o.rimA ?? 0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(62, -430); ctx.quadraticCurveTo(40, -478, 0, -480); ctx.stroke(); ctx.beginPath(); ctx.moveTo(46, -330); ctx.lineTo(54, -170); ctx.stroke(); });
    withT(40, -250, 1, ang, () => { line(0, 200, 0, -560, '#1A120C', 8); P(poly([-9, -560, 0, -610, 9, -560]), '#C8C4C0', null); glow(0, -585, 30, '#FFF0D0', 0.25); });
    P(circ(40, -250, 14), col, null);
  });
}
function runner(x, y, s, t, o = {}) { // sprinting athlete silhouette, phase from t
  const ph = t * (o.speed ?? 2.4) * 6.283, f = o.f || 1, col = o.col || '#07060A';
  withT(x, y, s, 0, () => { ctx.scale(f, 1); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const hip = [0, -190 + Math.abs(Math.sin(ph)) * -10], sh = [22, -330 + Math.abs(Math.sin(ph)) * -10];
    const leg = (a) => { const th = Math.sin(ph + a) * 0.9; const kn = [hip[0] + Math.sin(th) * 95, hip[1] + Math.cos(th) * 95]; const sh2 = Math.max(0, -Math.sin(ph + a - 0.9)) * 1.4; const ft = [kn[0] + Math.sin(th - 0.2 - sh2) * 95, kn[1] + Math.cos(th - 0.2 - sh2) * 95];
      ctx.strokeStyle = col; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...kn); ctx.lineTo(...ft); ctx.stroke(); };
    const arm = (a) => { const th = -Math.sin(ph + a) * 1.0; const el = [sh[0] + Math.sin(th) * 70, sh[1] + Math.cos(th) * 70]; const hd = [el[0] + Math.sin(th + 1.4) * 60, el[1] + Math.cos(th + 1.4) * 60 - 20];
      ctx.strokeStyle = col; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke(); };
    leg(Math.PI); arm(0);
    ctx.strokeStyle = col; ctx.lineWidth = 62; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...sh); ctx.stroke();
    P(circ(sh[0] + 22, sh[1] - 56, 36), col, null);
    leg(0); arm(Math.PI);
    if (o.rim) alpha(0.75, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sh[0] + 22, sh[1] - 56, 38, -1.2, 1.0); ctx.stroke(); });
  });
}
function bars(k, t) { if (k <= 0) return; const y0 = lerp(-H, 0, easeOut(k)); ctx.save(); ctx.translate(0, y0);
  for (let i = 0; i < 7; i++) { const x = 70 + i * 160; const g = ctx.createLinearGradient(x - 22, 0, x + 22, 0); g.addColorStop(0, '#0A0A0C'); g.addColorStop(0.45, '#4A4A50'); g.addColorStop(1, '#0A0A0C'); ctx.fillStyle = g; ctx.fillRect(x - 22, -40, 44, H + 80); }
  [380, 1180].forEach(yy => { ctx.fillStyle = '#16161A'; ctx.fillRect(-20, yy, W + 40, 40); line(-20, yy + 4, W + 20, yy + 4, 'rgba(200,200,210,0.3)', 3); }); ctx.restore(); }
function spotlight(x, y, k, col = '255,236,200') { if (k <= 0) return; alpha(k, () => { beam(x, -100, 80, x, y + 40, 420, col, 0.35); glow(x, y, 240, '#FFF0C8', 0.35); }); }

// ---------- dawn football pitch ----------
function pitchSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.06, 16), hy = 880;
  layers([
    { z: 0.02, draw: () => { dawnSkyM(t, { sun: o.sun ?? 1, sy: 840, sx: o.sunX ?? 300 }); } },
    { z: 0.12, draw: () => { // stand + floodlights + scoreboard
      P(poly([-300, hy, -300, hy - 160, 1400, hy - 220, 1400, hy]), '#120E18', null);
      alpha(0.4, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 40; i++) P(rr(-280 + i * 44, hy - 150 + r * 34 - i * 1.2, 30, 10, 3), '#2A2030', null); });
      [[110, 260], [970, 230]].forEach(([x, yy], j) => { line(x, hy - 40, x, yy, '#0A080C', 14); P(rr(x - 70, yy - 70, 140, 70, 6), '#0A080C', null);
        for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { P(rr(x - 60 + a * 42, yy - 62 + b * 32, 34, 26, 4), o.lights ? '#FFF6DC' : '#3A3440', null); }
        if (o.lights) { glow(x, yy - 35, 260, '#FFF0C8', 0.35 * o.lights); beam(x, yy - 30, 140, x + (j ? -260 : 260), hy + 500, 700, '255,240,210', 0.08 * o.lights); } });
      P(rr(560, hy - 230, 220, 110, 8), '#0C0A10', '#2A2230', 4); txt(o.clock || '06:41', 670, hy - 175, 56, '#FFB45A', 'Oswald', 700); glow(670, hy - 175, 110, '#FF9A40', 0.18);
    } },
    { z: 0.3, draw: () => { // pitch with stripes + lines + goal
      P(rr(-400, hy, W + 800, H, 0), grad(hy, H, '#2E4A2A', '#0C140C'), null);
      for (let i = 0; i < 9; i++) { const y0 = hy + Math.pow(i / 9, 1.6) * 1100, y1 = hy + Math.pow((i + 0.5) / 9, 1.6) * 1100; alpha(0.18, () => P(rr(-400, y0, W + 800, y1 - y0, 0), '#4A6A40', null)); }
      alpha(0.55, () => { line(-400, hy + 40, W + 400, hy + 40, '#E8E8D8', 4); ctx.strokeStyle = '#E8E8D8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(540, hy + 260, 320, 70, 0, 0, 6.283); ctx.stroke(); line(540, hy + 40, 540, hy + 600, '#E8E8D8', 4); });
      withT(890, hy + 40, 0.5, 0, () => { ctx.strokeStyle = '#EDEDE0'; ctx.lineWidth = 10; ctx.strokeRect(-180, -150, 360, 150); alpha(0.25, () => { for (let i = 0; i < 10; i++) line(-180 + i * 40, -150, -180 + i * 40, 0, '#fff', 2); }); });
      alpha(0.35, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(o.sunX ?? 300, hy + 60, 700, '#FFB070', 0.35); ctx.restore(); });
      o.pitch && o.pitch();
    } },
    ...(o.mid || []),
    { z: 0.9, draw: () => { o.fg && o.fg(); } },
  ], cam);
  alpha(0.5, () => mist(hy + 40, t, 0.18));
  dust(t, 40, [0, 400, W, 900], '255,220,170', 4);
}
function bench(x, y, s) { withT(x, y, s, 0, () => { P(rr(-240, -120, 480, 26, 6), '#2A1C14', null); P(rr(-240, -220, 480, 22, 6), '#24180F', null); [-200, 200].forEach(xx => { P(rr(xx - 10, -120, 20, 120, 3), '#0E0A08', null); P(rr(xx - 8, -230, 16, 120, 3), '#0E0A08', null); }); line(-240, -122, 240, -122, 'rgba(255,200,150,0.35)', 3); }); }
function coneM(x, y, s) { withT(x, y, s, 0, () => { P(poly([-26, 0, 0, -60, 26, 0]), '#E0702A', null); P(rr(-34, -4, 68, 10, 3), '#B0501A', null); P(poly([-14, -32, 14, -32, 9, -42, -9, -42]), '#F2E6D8', null); }); }
function phoneM(x, y, s, t, k = 0) { withT(x, y, s, 0, () => { P(rr(-40, -72, 80, 144, 14), '#0A0A0E', '#3A3A44', 3); P(rr(-32, -60, 64, 118, 8), k > 0 ? '#1A2A3A' : '#10141C', null); glow(0, 0, 120, '#8FB4FF', 0.25 + 0.1 * Math.sin(t * 3)); alpha(0.8, () => { for (let i = 0; i < 3; i++) P(circ(-14 + i * 14, 0, 4 + 2 * Math.max(0, Math.sin(t * 5 - i))), '#CFE0FF', null); }); }); }
function chipAt2(s, x, y, k, col = M.gold2) { if (k <= 0) return; withT(x, y, back(k), 0, () => { ctx.font = '700 46px Montserrat'; const w = ctx.measureText(s).width + 60; P(rr(-w / 2, -40, w, 80, 40), 'rgba(12,8,6,0.8)', col, 3); txt(s, 0, 2, 46, col, 'Montserrat', 700); }); }
function coin(x, y, s = 1, spin = 0) { withT(x, y, s, 0, () => { ctx.save(); ctx.scale(Math.max(0.15, Math.abs(Math.cos(spin))), 1); glow(0, 0, 50, '#FFD27A', 0.5); P(circ(0, 0, 24), grad(-24, 24, '#FFE59A', '#C88A22'), '#6A4410', 3); ctx.restore(); }); }
function inEssence24(k) { if (k > 0) alpha(k, () => chipTop('in essence · The Prince, Ch. 24', 300)); }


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
