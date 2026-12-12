// ===== Awazzzz Mindset — "Aim Higher Than the Target" (The Prince, Ch. 6, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D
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
const KEY = { n2: ['great', 'higher'], n3: ['archer', 'beyond'], n4: ['drop', 'short'], n6: ['fantasy', 'real', 'target'], n7: ['essence', 'greats', 'trace'], n8: ['two', 'levels', 'prepare', 'decide'], n9: ['title', 'theirs'], n10: ['limits', 'high', 'clouds'], n11: ['one', 'excellent', 'there'], n12: ['whose', 'below'], n13: ['awazzzz', 'higher'] };
const NOCAP = { q1: 0 }; // from word index n onwards the quote card carries the words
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


// ===== "Aim Higher Than the Target" — scene set for The Prince, Ch. 6 (tr. Marriott): the clever archers
// New for this episode: a dawn archery field (rolling hills, mist, a straw target on a tripod far away), a Renaissance
// archer silhouette with feathered cap and quiver whose aim angle animates, arrows that fly on true arcs (direct aim drops
// into the grass; the high aim lands in the gold), an ink sketch of the archer on a parchment page, a bullseye close-up,
// a hillside path of glowing footprints behind a great figure, a cut-away office tower at dawn (junior on floor 1, a
// senior two floors up), a desk lamp throwing the junior's taller shadow, a bow-limits diagram with three arcs and clouds,
// a morning notepad where "done" is struck out and "excellent" circled, a target full of arrows under comment bubbles.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipO(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const OC = { gold: '#F6D27A', grass0: '#1A1A12', grass1: '#0A0A07', hill1: '#3A2A3E', hill2: '#24182A', hill3: '#140E18' };

// ---------- geometry ----------
function qb(p0, c, p1, k) { const a = (1 - k) * (1 - k), b = 2 * (1 - k) * k, d = k * k; return [a * p0[0] + b * c[0] + d * p1[0], a * p0[1] + b * c[1] + d * p1[1]]; }
function qbAng(p0, c, p1, k) { const dx = 2 * (1 - k) * (c[0] - p0[0]) + 2 * k * (p1[0] - c[0]), dy = 2 * (1 - k) * (c[1] - p0[1]) + 2 * k * (p1[1] - c[1]); return Math.atan2(dy, dx); }
function trail(p0, c, p1, k0, k1, col, lw = 6, dash = [18, 16], glowA = 0) {
  if (k1 <= k0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash(dash);
  if (glowA) { ctx.shadowColor = col; ctx.shadowBlur = 18; }
  ctx.beginPath(); const n = 48; for (let i = 0; i <= n; i++) { const p = qb(p0, c, p1, lerp(k0, k1, i / n)); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.restore(); }
// arrow with its tip at (0,0) pointing +x
function arrowO(x, y, ang, s = 1, embed = 0) { withT(x, y, s, ang, () => {
  const tail = -170; line(tail, 0, -embed - 4, 0, '#E8D8B0', 7); line(tail, 0, -embed - 4, 0, 'rgba(90,60,30,0.6)', 2);
  if (embed < 20) P(poly([0, 0, -30, -12, -24, 0, -30, 12]), '#C8CCD4', '#3A3A40', 2);
  P(poly([tail + 40, 0, tail + 6, -20, tail - 4, -20, tail + 16, 0, tail - 4, 20, tail + 6, 20]), '#C0392B', null); }); }
function flyArrowO(p0, c, p1, k, s = 1) { if (k <= 0) return; const kk = Math.min(k, 1); const p = qb(p0, c, p1, kk), a = qbAng(p0, c, p1, kk); arrowO(p[0], p[1], a, s, k >= 1 ? 40 : 0); }
function puff(x, y, k, s = 1, col = '200,170,120') { if (k <= 0 || k >= 1) return; for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; const r = 30 + 110 * easeOut(k) * (0.6 + rnd(i) * 0.6);
  ctx.fillStyle = `rgba(${col},${0.5 * (1 - k)})`; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * s, y + Math.sin(a) * r * 0.5 * s, (18 + 22 * k) * s, 0, 6.283); ctx.fill(); } }

// ---------- set pieces ----------
function hillsO(y, amp, col, seed = 1, f = 0.004) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, H + 400);
  for (let x = -400; x <= W + 400; x += 30) ctx.lineTo(x, y - amp * (0.5 + 0.5 * Math.sin(x * f + seed)) - amp * 0.3 * Math.sin(x * f * 2.7 + seed * 3)); ctx.lineTo(W + 400, H + 400); ctx.closePath(); ctx.fill(); }
function grassTufts(y0, y1, n, t, col = '#060604', seed = 3, s = 1) { ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = rnd(i * 3 + seed) * (W + 300) - 150, y = lerp(y0, y1, rnd(i * 7 + seed)); const h = (20 + rnd(i) * 40) * s * (0.6 + (y - y0) / Math.max(1, y1 - y0)); const sw = Math.sin(t * 1.3 + i) * 5 * s;
    ctx.lineWidth = 3 * s; for (let b = -2; b <= 2; b++) { ctx.beginPath(); ctx.moveTo(x + b * 4 * s, y); ctx.quadraticCurveTo(x + b * 6 * s + sw * 0.5, y - h * 0.6, x + b * 10 * s + sw, y - h); ctx.stroke(); } } }
function dawnField(t, o = {}) { // sky + three hill layers + meadow; returns nothing; o.hz horizon, o.sx sun x
  const hz = o.hz ?? 1160;
  dawnSkyM(t, { sx: o.sx ?? 760, sy: hz - 120, sun: o.sun ?? 1 });
  alpha(0.9, () => hillsO(hz - 40, 150, OC.hill1, 1.3, 0.0035)); mist(hz - 60, t, 0.28, '255,190,160');
  hillsO(hz + 10, 90, OC.hill2, 4.1, 0.005);
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#2A2418'); g.addColorStop(0.35, OC.grass0); g.addColorStop(1, OC.grass1);
  ctx.fillStyle = g; ctx.fillRect(-400, hz + 40, W + 800, H + 400 - hz);
  alpha(0.35, () => { const r = ctx.createRadialGradient(o.sx ?? 760, hz + 40, 10, o.sx ?? 760, hz + 40, 700); r.addColorStop(0, 'rgba(255,190,120,0.6)'); r.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = r; ctx.fillRect(-400, hz, W + 800, 800); });
}
// archery target on a tripod; ground at (x,y); face centre at local (0,-300); o.lit, o.arrows [[dx,dy,ang]]
function targetO(x, y, s, t, o = {}) { withT(x, y, s, 0, () => {
  [[-120, 30], [120, 30], [0, 60]].forEach(([dx, dz]) => line(0, -300, dx, 0 + dz * 0.1, '#1A120A', 16));
  if (o.lit) glow(0, -300, 340, '#FFD27A', 0.35 * o.lit);
  P(circ(0, -300, 190), '#C8A060', '#3A2A14', 8); // straw
  alpha(0.35, () => { ctx.strokeStyle = '#7A5A28'; ctx.lineWidth = 3; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 160, -300 + Math.sin(a) * 160); ctx.lineTo(Math.cos(a) * 188, -300 + Math.sin(a) * 188); ctx.stroke(); } });
  [[160, '#F2EEE4'], [128, '#16161C'], [96, '#2A6AC8'], [64, '#C0392B'], [32, '#F6D27A']].forEach(([r, c]) => P(circ(0, -300, r), c, 'rgba(0,0,0,0.25)', 2));
  if (o.lit) alpha(o.lit, () => glow(0, -300, 70, '#FFF0B0', 0.7));
  (o.arrows || []).forEach(([dx, dy, a]) => arrowO(dx, -300 + dy, a, 0.9, 40));
}); }
// Renaissance archer facing right, feet at (0,0), ~500 px tall at s=1. o.aim (radians, negative = up), o.pull 0..1
function archerO(x, y, s, t, o = {}) {
  const aim = o.aim ?? -0.1, pull = o.pull ?? 0.8, rim = o.rim || OC.gold, rimA = o.rimA ?? 0.85, col = o.col || '#050407';
  withT(x, y, s, 0, () => {
    const br = Math.sin(t * 1.5) * 3;
    // quiver
    withT(-48, -400 + br, 1, -0.35, () => { P(rr(-24, -20, 48, 170, 10), '#2A140C', null); [-10, 4, 16].forEach((dx, i) => { line(dx, -20, dx - 4, -70, '#D8C8A0', 4); P(poly([dx - 4, -70, dx - 14, -96, dx - 2, -80, dx + 8, -96]), i % 2 ? '#C0392B' : '#E8E0D0', null); }); });
    // legs
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 36;
    ctx.beginPath(); ctx.moveTo(-14, -230); ctx.lineTo(-62, -110); ctx.lineTo(-84, -8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, -230); ctx.lineTo(48, -110); ctx.lineTo(62, -8); ctx.stroke(); ctx.restore();
    P(rr(-112, -22, 60, 22, 10), col, null); P(rr(46, -22, 62, 22, 10), col, null);
    // tunic
    const b = new Path2D(); b.moveTo(-46, -410 + br); b.lineTo(42, -410 + br); b.bezierCurveTo(56, -360, 54, -290, 62, -200); b.lineTo(-66, -200); b.bezierCurveTo(-58, -290, -58, -360, -46, -410 + br); b.closePath(); P(b, col, null);
    P(rr(-58, -262, 116, 16, 6), '#3A1A0E', null);
    // head + cap with feather
    P(rr(-14, -440 + br, 28, 40, 6), col, null); P(ell(8, -470 + br, 34, 40), col, null);
    const cap = new Path2D(); cap.moveTo(-34, -478 + br); cap.bezierCurveTo(-30, -530 + br, 40, -536 + br, 52, -484 + br); cap.lineTo(62, -476 + br); cap.lineTo(-38, -472 + br); cap.closePath(); P(cap, '#3A0A0A', null);
    const fe = new Path2D(); fe.moveTo(-20, -512 + br); fe.bezierCurveTo(-70, -560 + br, -120, -560 + br, -150, -530 + br + Math.sin(t * 2) * 6); fe.bezierCurveTo(-110, -540 + br, -70, -530 + br, -20, -500 + br); fe.closePath(); P(fe, OC.gold, null);
    if (rim) alpha(rimA, () => { ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(44, -404 + br); ctx.bezierCurveTo(58, -360, 56, -290, 64, -204); ctx.stroke(); ctx.beginPath(); ctx.ellipse(10, -470 + br, 34, 40, 0, -1.2, 1.2); ctx.stroke(); });
    // bow arm + bow (in the aim frame, origin at the front shoulder)
    const sx = 26, sy = -392 + br, arm = 190; const hx = sx + Math.cos(aim) * arm, hy = sy + Math.sin(aim) * arm;
    const ca = Math.cos(aim), sa = Math.sin(aim); const nockL = -(40 + pull * 150);
    const nx = hx + ca * nockL, ny = hy + sa * nockL;
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, sy - 4); ctx.lineTo(lerp(-18, nx, 0.55), lerp(sy, ny, 0.55) + 18); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
    withT(hx, hy, 1, aim, () => { const R = 220, bend = 70 + pull * 30;
      ctx.save(); ctx.strokeStyle = '#1A0E06'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-24, -R); ctx.quadraticCurveTo(bend, 0, -24, R); ctx.stroke();
      ctx.strokeStyle = rim; ctx.globalAlpha = 0.55; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(235,225,205,0.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-24, -R); ctx.lineTo(nockL, 0); ctx.lineTo(-24, R); ctx.stroke(); ctx.restore();
      if (o.arrow !== false) { line(nockL, 0, 70, 0, '#E8D8B0', 6); P(poly([96, 0, 66, -12, 70, 0, 66, 12]), '#C8CCD4', null); P(poly([nockL + 40, 0, nockL + 6, -18, nockL - 4, -18, nockL + 16, 0, nockL - 4, 18, nockL + 6, 18]), '#C0392B', null); }
      P(circ(0, 0, 16), col, null);
    });
  });
}
// where the arrow leaves the bow (world coords) for an archerO call
function bowTip(x, y, s, aim) { const sx = 26, sy = -392, arm = 190; return [x + (sx + Math.cos(aim) * (arm + 90)) * s, y + (sy + Math.sin(aim) * (arm + 90)) * s]; }
function footprint(x, y, s, r, k, col = '#FFD27A') { if (k <= 0) return; withT(x, y, s, r, () => alpha(k, () => { glow(0, 0, 60, col, 0.35 * k); P(ell(0, -18, 14, 24), col, null); P(ell(0, 22, 11, 14), col, null); })); }
function tower(t, o = {}) { // cut-away office tower: floors y list, lit levels
  const x0 = 120, x1 = 960, fl = o.floors || [1180, 900, 620, 340];
  P(rr(x0 - 30, 180, x1 - x0 + 60, 1080, 6), '#0B0A10', null);
  fl.forEach((fy, i) => { const top = fy - 260; const lit = (o.lit || [])[i] || 0;
    const g = ctx.createLinearGradient(0, top, 0, fy); g.addColorStop(0, lerpC('#14121C', '#4A3020', lit)); g.addColorStop(1, lerpC('#0E0C14', '#2A1A10', lit)); ctx.fillStyle = g; ctx.fillRect(x0, top, x1 - x0, 250);
    if (lit) glow(540, fy - 150, 420, '#FFB45A', 0.25 * lit);
    P(rr(x0 - 30, fy - 10, x1 - x0 + 60, 22, 3), '#1E1A24', null); line(x0, fy - 10, x1, fy - 10, 'rgba(255,200,140,0.25)', 2);
    alpha(0.5, () => { for (let w = 0; w < 6; w++) P(rr(x0 + 30 + w * 140, top + 30, 100, 110, 6), lit ? 'rgba(255,210,140,0.10)' : 'rgba(120,140,190,0.06)', null); });
    txt(String(i + 1), x0 + 26, top + 26, 30, lit ? M.gold2 : '#5A5A6A', 'Oswald', 700, 'left'); });
}
function deskO(x, y, s, lamp = 0, t = 0) { withT(x, y, s, 0, () => { P(rr(-200, -12, 400, 22, 4), '#2A1A10', null); P(rr(-180, 10, 16, 120, 3), '#120A06', null); P(rr(164, 10, 16, 120, 3), '#120A06', null);
  withT(-90, -12, 1, 0, () => { P(rr(-60, -110, 120, 100, 6), '#14161C', null); P(rr(-52, -102, 104, 84, 4), '#2A3A5A', null); P(rr(-10, -12, 20, 12, 2), '#14161C', null); });
  if (lamp > 0) { line(130, -12, 130, -140, '#1A120A', 8); P(poly([100, -140, 170, -140, 150, -175, 120, -175]), '#3A2A14', null); glow(135, -120, 220, '#FFC27A', 0.5 * lamp); } }); }
function notepad(x, y, s, t, o = {}) { withT(x, y, s, -0.04, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-280, -360, 560, 720, 16), grad(-360, 360, '#F2E8D2', '#D8C8A4'), null); ctx.restore();
  P(rr(-280, -360, 560, 70, [16, 16, 0, 0]), '#8E1B1B', null); txt('TODAY', 0, -325, 44, '#FFF2D6', 'Oswald', 700);
  alpha(0.35, () => { for (let i = 0; i < 9; i++) line(-240, -230 + i * 66, 240, -230 + i * 66, '#7A8AA8', 2); });
  txt('ONE TASK', -230, -190, 50, '#24170C', 'Kalam', 700, 'left');
  alpha(o.done ?? 0, () => { txt('☐ just done', -230, -40, 56, '#5A4A3A', 'Kalam', 700, 'left'); });
  if ((o.strike ?? 0) > 0) { ctx.save(); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-240, -36); ctx.lineTo(-240 + 420 * easeOut(o.strike), -46); ctx.stroke(); ctx.restore(); }
  alpha(o.exc ?? 0, () => { txt('EXCELLENT =', -230, 110, 60, '#8E1B1B', 'Kalam', 700, 'left'); txt('what would the best', -230, 190, 40, '#3A2A1A', 'Kalam', 700, 'left'); txt('version look like?', -230, 240, 40, '#3A2A1A', 'Kalam', 700, 'left'); });
  if ((o.circle ?? 0) > 0) { ctx.save(); ctx.strokeStyle = '#C8901A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(-40, 108, 230, 62, -0.04, -1.6, -1.6 + 6.283 * easeOut(o.circle)); ctx.stroke(); ctx.restore(); }
}); }

// ---------- scenes ----------
const ARCH = { x: 230, y: 1500, s: 0.95 };
DRAW.sc1 = (t, d) => { // hook: wide dawn field; a straight shot drops into the grass short of a far target
  const u = lt('h1'), rel = KW('h1', 'straight') + 0.1, land = KW('h1', 'fall') + 0.15, kF = K('h1', 'fall', 0.3);
  const aim = -0.06, p0 = bowTip(ARCH.x, ARCH.y, ARCH.s, aim), p1 = [700, 1330], c = [480, 1180];
  const k = seg(u, rel, land);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1160, sx: 780 }) },
    { z: 0.3, draw: () => { targetO(880, 1290, 0.42, t, { lit: 0.6 }); } },
    { z: 0.5, draw: () => { grassTufts(1250, 1420, 60, t, '#0C0B08', 5, 0.8); if (k > 0 && k < 1) trail(p0, c, p1, Math.max(0, k - 0.35), k, 'rgba(255,240,210,0.5)', 4, [10, 10]);
      if (k >= 1) { arrowO(p1[0], p1[1], 0.7, 0.7, 50); puff(p1[0], p1[1], seg(u, land, land + 0.9), 0.8); } else flyArrowO(p0, c, p1, k, 0.7); } },
    { z: 0.75, draw: () => { archerO(ARCH.x, ARCH.y, ARCH.s, t, { aim, pull: u < rel ? lerp(0.4, 1, seg(u, 0, rel)) : 0.2, arrow: u < rel }); grassTufts(1480, 1700, 40, t, '#040403', 9, 1.6); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 20, ease(t / d)), py: 0, cy: 1250 });
  dust(t, 40, [0, 700, W, 700], '255,210,160', 3);
  bigText('AIM STRAIGHT', W / 2, 330, 104, '#FFFFFF', seg(u, -0.2, 0.0) * (1 - kF));
  bigText('AT THE GOAL?', W / 2, 450, 92, M.gold2, seg(u, 0.4, 0.7) * (1 - kF));
  bigText('YOU FALL', W / 2, 330, 120, '#FFFFFF', kF); bigText('SHORT', W / 2, 470, 150, '#FF6A58', kF);
};
DRAW.sc2 = (t, d) => { // candlelit study at dawn: a longbow and quiver by the window, the thinker writes
  const u = lt('n2'), kR = K('n2', 'realistic', 0.3), kM = K('n2', 'machiavelli', 0.3), kG = K('n2', 'great', 0.3), kA = K('n2', 'aim', 0.3);
  study(t, d, { dawn: 0.75, candleX: 860, cam: { zoom: lerp(1.03, 1.12, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.3, draw: () => { withT(990, 1140, 1, 0.08, () => { ctx.save(); ctx.strokeStyle = '#2A160A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -760); ctx.quadraticCurveTo(-90, -380, 0, 0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,200,140,0.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); line(0, -760, 0, 0, 'rgba(230,220,200,0.5)', 2); });
        withT(560, 1135, 1, -0.12, () => { P(rr(-30, -280, 60, 280, 12), '#3A1A0E', null); [-14, 0, 14].forEach((dx, i) => { line(dx, -280, dx, -340, '#D8C8A0', 4); P(poly([dx, -340, dx - 10, -372, dx, -356, dx + 10, -372]), i === 1 ? '#C0392B' : '#E8E0D0', null); }); }); } },
      { z: 0.42, draw: () => thinker(300, 1150, 1.1, t, M.gold2, 0.4 + 0.6 * kM) }],
    desk: () => { withT(560, 1210, 0.55, -0.04, () => { P(rr(-170, -100, 340, 200, 6), grad(-100, 100, '#EEDDB8', '#CDB282'), null);
      [[52, '#5A3A1A'], [36, '#7A4A2A'], [20, '#8E1B1B']].forEach(([r, c]) => P(circ(60, 0, r), null, c, 4)); line(-120, 40, 60 * 0 + 50, 0, '#3A2A1A', 3);
      alpha(kA, () => { ctx.save(); ctx.strokeStyle = '#8E1B1B'; ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(-130, 60); ctx.quadraticCurveTo(-40, -120 * kA, 56, -4); ctx.stroke(); ctx.restore(); }); }); } });
  bigText('BE REALISTIC', W / 2, 330, 100, '#C8C8D2', kR * (1 - kA));
  chipO('Machiavelli · the great realist', kG * (1 - kA), 470, M.gold2);
  bigText('AIM HIGHER', W / 2, 360, 128, M.gold2, kA);
};
DRAW.sc3 = (t, d) => { // ink sketch on a parchment page: the archer, a target almost beyond his bow
  const u = lt('n3'), kP = K('n3', 'prince', 0.4), kA = K('n3', 'archer', 0.5), kT = K('n3', 'target', 0.4), kB = K('n3', 'beyond', 0.4);
  const ink = '#3A2414';
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#140C08', '#050304')); glow(160, 1700, 500, '#FF9A40', 0.2 * flick(t)); } },
    { z: 0.4, draw: () => { withT(540, 960, 1, 0.02, () => { const pw = 960, ph = 1300; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-pw / 2, -ph / 2, pw, ph, 12), grad(-ph / 2, ph / 2, '#EEDFBC', '#CDB282'), null); ctx.restore();
        alpha(0.45, () => { const r = ctx.createRadialGradient(0, 0, 260, 0, 0, 800); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.75)'); ctx.fillStyle = r; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); });
        alpha(0.5, () => { txt('VI', 0, -560, 60, ink, 'CrimsonText', 700); for (let i = 0; i < 5; i++) line(-380, -480 + i * 36, 380 - (i === 4 ? 300 : 0), -480 + i * 36, 'rgba(58,36,20,0.4)', 4); });
        // ground line + ink archer + far target drawn in
        alpha(kA, () => { line(-420, 260, 420, 260, ink, 4); ctx.save(); ctx.translate(-300, 260); ctx.scale(0.55, 0.55); ctx.globalAlpha *= 0.95; archerO(0, 0, 1, t, { aim: -0.05, pull: 0.9, col: ink, rim: null }); ctx.restore(); });
        alpha(kT, () => { ctx.save(); ctx.translate(340, 260); ctx.scale(0.3, 0.3); targetO(0, 0, 1, t, {}); ctx.restore(); });
        if (kB > 0) { ctx.save(); ctx.strokeStyle = M.red; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); const xe = lerp(-90, 340, easeOut(kB)); ctx.beginPath(); ctx.moveTo(-90, 40); ctx.lineTo(xe, 40); ctx.stroke(); ctx.restore();
          line(-90, 20, -90, 60, M.red, 5); alpha(kB, () => { line(340, 20, 340, 60, M.red, 5); txt('almost too far', 125, -10, 46, M.red, 'Kalam', 700); }); }
      }); } },
    { z: 0.95, blur: 4, draw: () => { candleM(110, 1960, t, 1.6); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, 30, ease(t / d)), cy: 1000 });
  chipO('The Prince · Ch. 6 (tr. Marriott)', kP, 230, M.gold2);
};
DRAW.sc4 = (t, d) => { // grass-level side shot: aim line straight at the gold, the arrow sinks into the grass
  const u = lt('n4'), rel = KW('n4', 'it') + 0.1, land = KW('n4', 'drop') + 0.25, kD = K('n4', 'drop', 0.3);
  const aim = -0.03, ax = 150, ay = 1520, as = 0.85, p0 = bowTip(ax, ay, as, aim), tgt = [900, 1260], p1 = [640, 1500], c = [420, 1210];
  const k = seg(u, rel, land);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1080, sx: 560 }) },
    { z: 0.4, draw: () => { targetO(900, 1520, 0.88, t, { lit: 0.5 }); } },
    { z: 0.55, draw: () => { alpha(1 - seg(u, land, land + 0.6) * 0.5, () => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 4; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(tgt[0] - 10, tgt[1] - 0); ctx.stroke(); ctx.restore(); });
      if (k > 0 && k < 1) trail(p0, c, p1, Math.max(0, k - 0.4), k, 'rgba(255,120,90,0.7)', 5, [12, 10]);
      if (k >= 1) { trail(p0, c, p1, 0, 1, 'rgba(255,110,80,0.55)', 5, [12, 10]); arrowO(p1[0], p1[1], 0.55, 0.85, 60); puff(p1[0], p1[1], seg(u, land, land + 0.8), 1); } else flyArrowO(p0, c, p1, k, 0.85);
      archerO(ax, ay, as, t, { aim, pull: u < rel ? 1 : 0.2, arrow: u < rel }); } },
    { z: 0.9, draw: () => { grassTufts(1560, 1900, 70, t, '#030302', 11, 2.2); } },
  ], { zoom: lerp(1.04, 1.1, ease(t / d)), px: 0, py: 0, cy: 1350 });
  bigText('AIM RIGHT AT IT', W / 2, 330, 92, '#FFFFFF', seg(u, -0.2, 0) * (1 - clamp(kD * 4)));
  bigText('IT DROPS SHORT', W / 2, 330, 104, '#FF6A58', kD);
};
DRAW.sc5 = (t, d) => { // close on the archer: the bow rises high, gold rim light
  const u = lt('n5'), kC = K('n5', 'clever', 0.3); const aim = lerp(-0.08, -0.62, ease(seg(u, 0.1, d - 0.2)));
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1350, sx: 820 }) },
    { z: 0.6, draw: () => { glow(520, 900, 520, '#FFD27A', 0.25 + 0.2 * kC); archerO(330, 1780, 1.7, t, { aim, pull: 1, rimA: 1 }); } },
    { z: 0.95, draw: () => { grassTufts(1700, 1950, 40, t, '#030302', 13, 2.6); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: lerp(0, -20, ease(t / d)), cy: 1300 });
  dust(t, 50, [0, 300, W, 1000], '255,220,170', 6);
  bigText('THE CLEVER', W / 2, 300, 100, '#FFFFFF', kC); bigText('ARCHERS…', W / 2, 420, 100, M.gold2, kC);
};
DRAW.sc6 = (t, d) => { // quote card over the field: the high golden arc lands in the gold
  const u = lt('q1'); const aim = -0.62, ax = 150, ay = 1680, as = 0.7, p0 = bowTip(ax, ay, as, aim), p1 = [840, 1450], c = [430, 380];
  const k = seg(u, 0.2, KW('q1', 'reach') + 0.2);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1420, sx: 700 }) },
    { z: 0.45, draw: () => { targetO(860, 1680, 0.75, t, { lit: 0.3 + 0.7 * seg(u, KW('q1', 'reach'), KW('q1', 'reach') + 0.4) }); trail(p0, c, p1, 0, Math.min(1, k), 'rgba(246,210,122,0.85)', 6, [16, 12], 1);
      if (k < 1) flyArrowO(p0, c, p1, k, 0.7); else arrowO(p1[0] + 18, p1[1] + 4, qbAng(p0, c, p1, 1), 0.7, 40);
      archerO(ax, ay, as, t, { aim, pull: k > 0 ? 0.2 : 1, arrow: k <= 0 }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1300 });
  ctx.fillStyle = 'rgba(4,2,6,0.25)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q1', 0, '…take aim much higher than the mark… to be able with the aid of so high an aim to hit the mark they wish to reach.', ['— The Prince, Ch. 6 (tr. Marriott)'], ['higher', 'mark…', 'mark', 'high', 'aim', 'reach.'].map(s => s.replace(/[^a-z]/g, '')), { cy: 760, size: 62, in: -0.3 });
};
DRAW.sc7 = (t, d) => { // bullseye close-up: the arrow thunks into the gold
  const u = lt('n6'), kF = K('n6', 'fantasy', 0.3), hitT = KW('n6', 'hit') + 0.05, kR = K('n6', 'real', 0.3); const k = seg(u, hitT - 0.45, hitT);
  const p0 = [-200, 300], c = [300, 200], p1 = [540, 900];
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1A22', '#0A0608')); glow(540, 900, 900, '#FFB070', 0.25); } },
    { z: 0.5, draw: () => { withT(0, 0, 1, 0, () => { ctx.save(); ctx.translate(540, 900); ctx.scale(2.6, 2.6); ctx.translate(0, 300); targetO(0, 0, 1, t, { lit: seg(u, hitT, hitT + 0.3) }); ctx.restore(); });
      if (k < 1) flyArrowO(p0, c, p1, k, 1.4); else { withT(540, 900, 1, 0, () => { const sh = Math.sin(seg(u, hitT, hitT + 0.5) * 30) * 6 * (1 - seg(u, hitT, hitT + 0.5)); arrowO(sh * 0.3, 0, qbAng(p0, c, p1, 1) + sh * 0.004, 1.4, 50); }); } } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)) + 0.03 * seg(u, hitT, hitT + 0.1) * (1 - seg(u, hitT + 0.1, hitT + 0.4)), px: 0, py: 0, cy: 900 });
  flash(u - hitT, '255,230,160', 0.3, 0.45);
  bigText('NOT FANTASY', W / 2, 300, 104, '#FFFFFF', kF * (1 - kR)); bigText('A TOOL', W / 2, 420, 110, M.gold2, kF * (1 - kR));
  bigText('THE REAL TARGET', W / 2, 320, 92, M.gold2, kR);
};
DRAW.sc8 = (t, d) => { // a dawn hillside path: a great figure far ahead, a small figure stepping into glowing footprints
  const u = lt('n7'), kE = K('n7', 'essence', 0.3), kF = K('n7', 'follow', 0.3), kN = K('n7', 'never', 0.3), kT = K('n7', 'trace', 0.4);
  const walk = seg(u, 0.4, d);
  layers([
    { z: 0.03, draw: () => { dawnSkyM(t, { sx: 640, sy: 760, sun: 1 }); } },
    { z: 0.15, draw: () => { alpha(0.9, () => hillsO(860, 160, OC.hill1, 2.2, 0.004)); mist(860, t, 0.3, '255,190,160'); } },
    { z: 0.35, draw: () => { // path rising to the sun
      const pth = new Path2D(); pth.moveTo(160, 1960); pth.bezierCurveTo(300, 1500, 720, 1250, 620, 900); pth.lineTo(660, 900); pth.bezierCurveTo(800, 1250, 600, 1500, 900, 1960); pth.closePath();
      ctx.fillStyle = OC.hill2; ctx.fillRect(-400, 880, W + 800, 1400); P(pth, '#3A2C22', null); alpha(0.4, () => P(pth, null, 'rgba(255,200,140,0.5)', 3));
      // great figure far up the path
      person(640, 960, 0.38, { col: '#050407', rim: M.gold2, rimA: 0.95 }); glow(640, 860, 160, '#FFD27A', 0.35);
      // footprints from the figure down to the viewer
      for (let i = 0; i < 9; i++) { const kk = i / 8; const px = lerp(640, 470, kk) + (i % 2 ? 22 : -22) * (0.4 + kk), py = lerp(1000, 1700, kk * kk); footprint(px, py, 0.4 + kk * 1.1, -0.2, 0.35 + 0.65 * kT); }
    } },
    { z: 0.7, draw: () => { const kk = lerp(0.95, 0.72, walk); const px = lerp(640, 470, kk) - 10, py = lerp(1000, 1700, kk * kk) + 40; person(px, py, 0.8 + 0.2 * (1 - walk), { col: '#040305', rim: '#FFB070', rimA: 0.7, f: 1 }); } },
    { z: 0.95, draw: () => { grassTufts(1650, 1950, 50, t, '#030302', 17, 2.2); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, -40, ease(t / d)), cy: 1200 });
  chipO('in essence · The Prince, Ch. 6', kE, 230, M.gold2);
  bigText('FOLLOW', W / 2, 370, 110, '#FFFFFF', kF * (1 - kN)); bigText('THE GREATS', W / 2, 490, 104, M.gold2, kF * (1 - kN));
  bigText('YOUR WORK CARRIES', W / 2, 370, 76, '#FFFFFF', kN); bigText('THEIR TRACE', W / 2, 480, 96, M.gold2, kT);
};
DRAW.sc9 = (t, d) => { // cut-away office tower at dawn: junior on floor 1, the senior two floors up
  const u = lt('n8'), kN = K('n8', 'new', 0.3), kS = K('n8', 'study', 0.3), kTw = K('n8', 'two', 0.35), kP = K('n8', 'prepare', 0.3), kD = K('n8', 'decide', 0.3);
  layers([
    { z: 0.03, draw: () => { dawnSkyM(t, { sx: 900, sy: 1250, sun: 0.8 }); hillsO(1300, 60, OC.hill3, 1, 0.006); ctx.fillStyle = '#08070C'; ctx.fillRect(-400, 1280, W + 800, 1200); } },
    { z: 0.4, draw: () => { tower(t, { lit: [0.35, 0, 0.3 + 0.7 * kTw, 0] });
      person(360, 1170, 0.5, { sit: true, col: '#050407', rim: '#9AB4FF', rimA: 0.8 }); deskO(470, 1100, 0.7, 0.6, t);
      person(600, 610, 0.52, { col: '#050407', rim: M.gold2, rimA: 0.4 + 0.6 * kTw, f: -1 });
      withT(780, 470, 1, 0, () => { P(rr(-90, -60, 180, 120, 6), '#E8E4DC', '#2A2A30', 4); alpha(kP, () => { for (let i = 0; i < 4; i++) line(-70, -36 + i * 24, -70 + 140 * clamp(kP * 4 - i), -36 + i * 24, '#2A3A6A', 4); }); });
      if (kD > 0) withT(470, 470, back(kD) * 0.9, 0, () => { P(circ(0, 0, 34), M.gold2, '#3A2A0A', 4); P(poly([-14, 2, -4, 14, 16, -12]), null, '#3A2A0A', 6); });
      if (kS > 0) { ctx.save(); ctx.strokeStyle = `rgba(246,210,122,${0.8 * kS})`; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(390, 960); ctx.quadraticCurveTo(300, 760, 560, 560); ctx.stroke(); ctx.restore(); }
      if (kTw > 0) withT(250, 760, back(kTw), 0, () => { P(rr(-70, -40, 140, 80, 40), 'rgba(12,8,6,0.85)', M.gold2, 3); txt('+2', 0, 2, 50, M.gold2, 'Oswald', 700); }); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: lerp(10, -20, ease(t / d)), cy: 800 });
  bigText('NEW AT WORK?', W / 2, 1560, 84, '#FFFFFF', kN * (1 - kTw) * 0);
  chipO('how they prepare', kP * (1 - kD), 1540, M.gold2); chipO('how they decide', kD, 1540, M.gold2);
};
DRAW.sc10 = (t, d) => { // the junior's desk lamp throws a taller shadow on the wall: the senior's outline
  const u = lt('n9'), kTi = K('n9', 'title', 0.3), kW = K('n9', 'work', 0.4), kL = K('n9', 'theirs', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1420', '#08060A')); glow(780, 1100, 600, '#FFB45A', 0.22); } },
    { z: 0.2, draw: () => { // wall shadow grows into the senior silhouette
      alpha(0.55 + 0.25 * kW, () => person(420, 1300, lerp(1.3, 1.9, easeOut(kW)), { col: 'rgba(0,0,0,0.85)' }));
      if (kL > 0) alpha(kL, () => person(420, 1300, 1.9, { col: 'rgba(0,0,0,0)', rim: M.gold2, rimA: 0.9 })); } },
    { z: 0.55, draw: () => { P(rr(-200, 1300, W + 400, 700, 0), grad(1300, 1700, '#2A1A10', '#0C0806'), null); line(-200, 1302, W + 200, 1302, 'rgba(255,200,140,0.4)', 3);
      person(380, 1420, 0.85, { sit: true, col: '#040305', rim: '#FFB070', rimA: 0.8 });
      withT(700, 1300, 1, 0, () => { line(0, 0, 0, -230, '#1A120A', 10); P(poly([-50, -230, 60, -230, 34, -290, -24, -290]), '#3A2A14', null); glow(10, -200, 300, '#FFC27A', 0.55); });
      withT(560, 1290, 1, -0.05, () => { for (let i = 0; i < 4; i++) P(rr(-110, -i * 14, 220, 12, 3), lerpC('#E8E0CC', '#FFE39A', kW), 'rgba(0,0,0,0.3)', 2); if (kW > 0) glow(0, -30, 160, '#FFD27A', 0.45 * kW); });
      alpha(kTi, () => withT(880, 1290, 1, 0, () => { P(poly([-90, 0, 90, 0, 70, -60, -70, -60]), '#2A1A10', '#5A3A1A', 3); txt('JUNIOR', 0, -30, 30, '#C8B48A', 'Oswald', 700); })); } },
  ], { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1100 });
  bigText('THE TITLE', W / 2, 330, 104, '#FFFFFF', kTi * (1 - kW)); bigText('CAN WAIT', W / 2, 450, 104, M.gold2, kTi * (1 - kW));
  bigText('YOUR WORK', W / 2, 330, 104, '#FFFFFF', kW); bigText('LOOKS LIKE THEIRS', W / 2, 450, 84, M.gold2, kL);
};
DRAW.sc11 = (t, d) => { // the bow's limits: max-range marker, the right arc hits, the steep "clouds" arc falls short
  const u = lt('n10'), kSk = K('n10', 'skip', 0.3), kL = K('n10', 'limits', 0.4), kH = K('n10', 'high', 0.3), kC = K('n10', 'clouds', 0.3);
  const ax = 170, ay = 1560, as = 0.75; const aimG = -0.5, aimC = -1.15;
  const aim = kC > 0 ? lerp(aimG, aimC, kC) : aimG;
  const pG0 = bowTip(ax, ay, as, aimG), tg = [860, 1310], cG = [480, 520];
  const pC0 = bowTip(ax, ay, as, aimC), pC1 = [420, 1540], cC = [330, -500];
  const kG = seg(u, KW('n10', 'high') - 0.2, KW('n10', 'aim') + 0.1), kCl = seg(u, KW('n10', 'not') - 0.1, d - 0.05);
  layers([
    { z: 0.03, draw: () => { dawnField(t, { hz: 1300, sx: 700 }); cloudBank(160, 'rgba(60,40,70,0.75)', 1, t, 5); cloudBank(300, 'rgba(90,60,90,0.5)', 1, t * 1.2, 9); } },
    { z: 0.45, draw: () => { targetO(tg[0], 1560, 0.68, t, { lit: kG >= 1 ? 1 : 0.3 });
      if (kL > 0) alpha(kL, () => { ctx.save(); ctx.strokeStyle = 'rgba(160,220,255,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(ax + 60, 1580); ctx.lineTo(lerp(ax + 60, 930, easeOut(kL)), 1580); ctx.stroke(); ctx.restore();
        line(930, 1555, 930, 1605, 'rgba(160,220,255,0.9)', 5); });
      trail(pG0, cG, tg, 0, Math.min(1, kG), 'rgba(246,210,122,0.9)', 6, [16, 12], 1); if (kG > 0 && kG < 1) flyArrowO(pG0, cG, tg, kG, 0.65); if (kG >= 1) arrowO(tg[0] + 14, tg[1] + 4, qbAng(pG0, cG, tg, 1), 0.65, 40);
      if (kCl > 0) { trail(pC0, cC, pC1, 0, Math.min(1, kCl), 'rgba(255,100,80,0.85)', 6, [12, 10]); if (kCl < 1) flyArrowO(pC0, cC, pC1, kCl, 0.65); else { arrowO(pC1[0], pC1[1], qbAng(pC0, cC, pC1, 1), 0.65, 60); withT(pC1[0], pC1[1] - 60, back(seg(u, d - 0.6, d - 0.3)), 0, () => { line(-34, -34, 34, 34, '#FF5A4A', 12); line(34, -34, -34, 34, '#FF5A4A', 12); }); } }
      archerO(ax, ay, as, t, { aim, pull: 0.9, arrow: kG <= 0 || (kC > 0 && kCl <= 0) }); } },
    { z: 0.9, draw: () => { grassTufts(1620, 1950, 50, t, '#030302', 21, 2.2); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('THE DETAIL', W / 2, 330, 96, '#FFFFFF', seg(u, -0.1, 0.2) * (1 - kL)); bigText('PEOPLE SKIP', W / 2, 450, 96, M.gold2, kSk * (1 - kL));
  bigText("KNOW YOUR BOW'S", W / 2, 330, 84, '#FFFFFF', kL * (1 - kC)); bigText('LIMITS', W / 2, 450, 120, '#BFE4FF', kL * (1 - kC));
  bigText('NOT THE CLOUDS', W / 2, 360, 100, '#FF7A68', kC);
  chipAt2('MAX RANGE', 560, 1520, kL * (1 - kC), '#BFE4FF');
};
DRAW.sc12 = (t, d) => { // morning notepad: "just done" struck out, "excellent" circled; a gold arrow into a target sticker
  const u = lt('n11'), kM = K('n11', 'morning', 0.3), kO = K('n11', 'pick', 0.3), kD = K('n11', 'decide', 0.3), kE = K('n11', 'excellent', 0.4), kN = K('n11', 'not', 0.3), kDn = K('n11', 'done', 0.4), kA = K('n11', 'aim', 0.3);
  const hit = KW('n11', 'there');
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1C2A', '#0A0608'));
      const wx = 120, wy = 160, ww = 840, wh = 560; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); dawnSkyM(t, { sx: 760, sy: wy + wh - 60, sun: 1 }); hillsO(wy + wh, 60, OC.hill3, 3, 0.008); ctx.restore();
      P(rr(wx - 16, wy - 16, ww + 32, wh + 32, 6), null, '#120A10', 30); line(540, wy, 540, wy + wh, '#120A10', 16); } },
    { z: 0.25, draw: () => { beam(760, 720, 300, 560, 1900, 1000, '255,200,140', 0.13); P(rr(-200, 780, W + 400, 1300, 0), grad(780, 1900, '#3A2616', '#0E0806'), null); line(-200, 782, W + 200, 782, 'rgba(255,200,140,0.4)', 3); } },
    { z: 0.55, draw: () => { notepad(470, 1000, 0.95, t, { done: kN, strike: kDn, exc: kE, circle: seg(u, KW('n11', 'excellent'), KW('n11', 'looks') + 0.6) });
      withT(890, 760, 0.42, 0, () => { targetO(0, 300, 1, t, { lit: seg(u, hit, hit + 0.3) }); });
      const p0 = [1200, 460], c = [1000, 580], p1 = [890, 760]; const k = seg(u, hit - 0.45, hit); if (k > 0 && k < 1) flyArrowO(p0, c, p1, k, 0.55); else if (k >= 1) arrowO(p1[0] + 4, p1[1], qbAng(p0, c, p1, 1), 0.55, 40);
      withT(900, 1600, 1.2, 0, () => { P(rr(-50, -100, 100, 100, 14), '#E8E2D6', null); P(new Path2D('M50 -80 Q86 -74 80 -46 Q76 -24 50 -28'), null, '#E8E2D6', 10); alpha(0.5, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-14 + i * 14 + Math.sin(t + i) * 6, -110 - f * 120, 10 + f * 14), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('THIS MORNING', W / 2, 300, 100, M.gold2, kM * (1 - kD));
  bigText('ONE TASK', W / 2, 420, 92, '#FFFFFF', kO * (1 - kD));
  bigText('AIM THERE', W / 2, 330, 110, M.gold2, kA);
};
DRAW.sc13 = (t, d) => { // comment question: a target full of arrows, comment bubbles rising
  const u = lt('n12'), kW = K('n12', 'whose', 0.3), kC = K('n12', 'comment', 0.3);
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1200, sx: 540, sun: 0.7 }) },
    { z: 0.45, draw: () => { targetO(540, 1600, 1.5, t, { lit: 0.6, arrows: [[10, -6, 2.6], [-60, 40, 2.4], [50, 70, 2.9], [-30, -90, 2.2], [90, -30, 2.7]] }); } },
    { z: 0.7, draw: () => { for (let i = 0; i < 6; i++) { const f = seg(u, 0.1 + i * 0.25, 0.5 + i * 0.25); if (f <= 0) continue; const x = 170 + (i * 151) % 740, y = 1000 - i * 50 - easeOut(f) * 180;
        withT(x, y, back(f) * 0.75, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, i % 3 ? '#F6F2E8' : M.gold2, '#111', 4); for (let j = -1; j <= 1; j++) P(circ(j * 48, -5, 13), '#222', null); }); } } },
  ], camAt(t, d, 1.0, 1.05, 10));
  bigText('WHOSE WORK', W / 2, 330, 104, '#FFFFFF', kW); bigText('DO YOU AIM AT?', W / 2, 450, 92, M.gold2, kW);
  chipO('comment below', kC, 590, M.gold2);
};
DRAW.sc14 = (t, d) => { // end card on the target with an arrow in the gold
  layers([{ z: 0.03, draw: () => dawnField(t, { hz: 1250, sx: 540 }) }, { z: 0.5, draw: () => targetO(540, 1880, 1.2, t, { lit: 1, arrows: [[0, 0, 2.5]] }) }], { zoom: 1.04, px: 0, py: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(3,3,8,0.4)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 560, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 800, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 930, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('aim higher', W / 2, 1020, 54, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1180, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  const endCard = s.id === 'sc14' && u > 1.6;
  if (!endCard) { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 1.2, aim = -0.6, ax = 230, ay = 1700, as = 1.1, p0 = bowTip(ax, ay, as, aim), p1 = [860, 1330], c = [560, 260];
  layers([
    { z: 0.03, draw: () => dawnField(t, { hz: 1320, sx: 760 }) },
    { z: 0.45, draw: () => { targetO(880, 1560, 0.75, t, { lit: 1 }); trail(p0, c, p1, 0, 1, 'rgba(246,210,122,0.95)', 8, [18, 12], 1); arrowO(p1[0] + 14, p1[1] + 4, qbAng(p0, c, p1, 1), 0.75, 40);
      archerO(ax, ay, as, t, { aim, pull: 0.3, arrow: false, rimA: 1 }); } },
    { z: 0.9, draw: () => grassTufts(1700, 1950, 40, t, '#030302', 13, 2.4) },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1300 });
  { const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760); }
  vign(0.5);
  bigText('AIM', W / 2, 260, 170, '#FFFFFF', 1);
  bigText('HIGHER', W / 2, 440, 190, M.gold2, 1);
  withT(W / 2, 1810, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
