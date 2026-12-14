// ===== Awazzzz Mindset — "The Fortress That Could Not Save Her" (The Prince, Ch. 20, tr. Marriott) — vertical 1080x1920, dark cinematic 2.5D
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
const KEY = { n2: ['murdered', 'fortress', 'milan'], n3: ['eleven', 'cesare', 'borgia', 'gives', 'falls'], n4: ['same', 'enemy', 'foreigners'], n5: ['verdict'], n6: ['rule'], n7: ['hate', 'outside', 'sooner'], n8: ['cancel', 'resentful'], n9: ['rival', 'fortress', 'borgia'], n10: ['twist', 'problem', 'trusts', 'hated'], n11: ['morning', 'easier', 'one'], n12: ['company', 'leaving', 'below'], n13: ['awazzzz', 'defend'] };
const NOCAP = { q1: 0, q2: 0 }; // from word index n onwards the quote card carries the words
const CAPCH = {};
for (const id in LINES) { const ws = LINES[id].words.map(w => w.slice()); ws.forEach(w => { { const SUB = { Awaaz: 'Awazzzz', Forlee: 'Forlì', Katerina: 'Caterina', Chezaray: 'Cesare', Borja: 'Borgia' }; const kk = w[2].replace(/[^A-Za-z]/g, ''); if (SUB[kk]) w[2] = w[2].replace(kk, SUB[kk]); } w[2] = w[2].replace(/\.\.\.$/, '…'); });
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


// ===== "The Fortress That Couldn't Save Her" — scene set for The Prince, Ch. 20 (tr. Marriott): Caterina Sforza at Forli
// New for this episode: a squat Renaissance rocca (battered walls, round corner tower, square keep with machicolations,
// drawbridge gate) at a red dawn; Caterina as a silhouette with veil on the battlement; Forli at night with its tall
// campanile and conspirators' torches; Milanese riders cresting the hills at first light; a winter siege (snow, Borgia
// pikes and red-gold banners, the city gate swinging open, townsfolk walking out to the army, a breach and smoke);
// a 1488/1499 stacked split; a ring of townsfolk with linked arms as the "best fortress"; a wall cut-away with a rope
// ladder lowered to the enemy; a modern street with two gyms (a padlocked contract, members walking to the rival);
// a lord asleep behind his wall while the crowd turns; a dawn kitchen where one person slides a coffee to another;
// a phone with a greyed "Cancel" button and comment bubbles; end card at the rocca with defenders around it.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipQ(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const QC = { sky0: '#12060C', sky1: '#3A0E16', sky2: '#8E2A22', sky3: '#E0884A', stone: '#0A0608', stone2: '#160C10', rim: '#FFB070', snow: '#DCE4F0', borgia: '#C8961E', borgia2: '#8E1B1B' };

// ---------- skies ----------
function redDawn(t, o = {}) { const hz = o.hz ?? 1150, sx = o.sx ?? 760;
  const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, o.c0 || QC.sky0); g.addColorStop(0.5, o.c1 || QC.sky1); g.addColorStop(0.85, o.c2 || QC.sky2); g.addColorStop(1, o.c3 || QC.sky3);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 50; i++) { const y = rnd(i * 7 + 2) * hz * 0.45; ctx.fillStyle = `rgba(255,235,215,${(0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i))) * (1 - y / (hz * 0.5)) * (o.stars ?? 1)})`; ctx.fillRect(rnd(i * 3 + 1) * W, y, 2.2, 2.2); }
  if (o.sun ?? 1) { glow(sx, hz - 30, 900, '#FF7A40', 0.35 * (o.sun ?? 1)); glow(sx, hz - 30, 320, '#FFD08A', 0.5 * (o.sun ?? 1)); P(circ(sx, hz - 10, 70), `rgba(255,226,170,${o.sun ?? 1})`, null); }
  alpha(0.45, () => { for (let i = 0; i < 5; i++) { const y = hz - 520 + i * 90, x = ((i * 280 + t * (8 + i * 3)) % (W + 800)) - 400; P(ell(x, y, 260 + rnd(i) * 160, 14 + rnd(i + 2) * 8), i % 2 ? 'rgba(255,140,100,0.5)' : 'rgba(120,60,90,0.55)', null); } });
}
function nightSky(t, o = {}) { fullFill(grad(-200, o.hz ?? 1200, '#03040C', '#1A0C1C'));
  for (let i = 0; i < 90; i++) { const y = rnd(i * 5 + 3) * 900; ctx.fillStyle = `rgba(230,235,255,${0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.3 + i * 1.7))})`; ctx.fillRect(rnd(i * 9 + 1) * W, y, 2.2, 2.2); }
  if (o.moon ?? 1) { glow(o.mx ?? 820, o.my ?? 330, 260, '#C8D8FF', 0.22); P(circ(o.mx ?? 820, o.my ?? 330, 58), 'rgba(235,240,255,0.92)', null); P(circ((o.mx ?? 820) + 22, (o.my ?? 330) - 12, 50), 'rgba(3,4,12,0.9)', null); } }
function winterSky(t) { fullFill(grad(-200, 1200, '#0C1018', '#3A3A48')); glow(300, 900, 700, '#8A90A8', 0.25); cloudBank(180, 'rgba(20,22,32,0.85)', 1, t, 4); cloudBank(380, 'rgba(40,42,56,0.7)', 1, t * 1.2, 8); }
function snowQ(t, n = 120, k = 1) { if (k <= 0) return; for (let i = 0; i < n; i++) { const sp = 40 + rnd(i * 3) * 60; const x = (rnd(i) * (W + 200) + Math.sin(t * 0.8 + i) * 40 + t * 15) % (W + 200) - 100, y = (rnd(i * 7) * H + t * sp) % H; ctx.fillStyle = `rgba(235,240,255,${(0.35 + rnd(i * 5) * 0.5) * k})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + rnd(i * 11) * 3, 0, 6.283); ctx.fill(); } }
function ground(y, col, amp = 40, seed = 1) { const p = new Path2D(); p.moveTo(-400, y + 30); for (let x = -400; x <= W + 400; x += 40) p.lineTo(x, y - amp * Math.sin(x * 0.004 + seed) - amp * 0.4 * Math.sin(x * 0.013 + seed * 2)); p.lineTo(W + 400, H + 600); p.lineTo(-400, H + 600); p.closePath(); P(p, col, null); }

// ---------- the rocca (Ravaldino, stylised) : ground at (x,y); ~760 wide, ~700 tall at s=1 ----------
function rocca(x, y, s, t, o = {}) { const lit = o.lit ?? 1, br = o.breach || 0, rim = o.rim || QC.rim, rimA = o.rimA ?? 0.6, col = o.col || QC.stone;
  withT(x, y, s, 0, () => {
    const b = new Path2D();
    // battered curtain wall (sloped scarp + straight upper wall)
    b.moveTo(-400, 0); b.lineTo(-360, -150); b.lineTo(-360, -330); b.lineTo(380, -330); b.lineTo(380, -150); b.lineTo(420, 0); b.closePath();
    // round corner tower (left)
    b.moveTo(-500, 0); b.lineTo(-470, -150); b.lineTo(-470, -440); b.lineTo(-250, -440); b.lineTo(-250, -150); b.lineTo(-220, 0); b.closePath();
    // square keep (mastio)
    b.rect(60, -640, 220, 640); b.rect(40, -690, 260, 56);
    // gate tower
    b.rect(-140, -420, 170, 420);
    P(b, col, null);
    // crenellations
    const cren = (x0, x1, top) => { for (let xx = x0; xx < x1; xx += 34) P(rr(xx, top - 28, 20, 30, 2), col, null); };
    cren(-360, 380, -330); cren(-470, -250, -440); cren(40, 300, -690); cren(-140, 30, -420);
    // machicolation corbels under the keep top
    for (let xx = 46; xx < 296; xx += 26) P(poly([xx, -634, xx + 16, -634, xx + 8, -606]), col, null);
    // round tower shading + bands
    alpha(0.5, () => { P(rr(-470, -440, 60, 440, 0), '#000', null); line(-470, -150, -250, -150, 'rgba(255,170,110,0.18)', 4); line(-360, -150, 380, -150, 'rgba(255,170,110,0.18)', 4); });
    // gate arch + drawbridge
    P(new Path2D('M-110 0 L-110 -150 Q-55 -230 0 -150 L0 0 Z'), '#020103', null);
    if (o.gate != null) { const a = o.gate; withT(-55, 0, 1, 0, () => { ctx.save(); ctx.transform(1, 0, 0, Math.cos(a * 1.4), 0, 0); P(rr(-56, -150, 112, 150, 4), '#2A160C', '#120804', 3); ctx.restore(); }); }
    // windows
    const win = [[150, -560], [210, -560], [150, -460], [210, -460], [-400, -360], [-320, -360], [-60, -330], [200, -260], [300, -250], [-200, -250]];
    win.forEach(([wx, wy], i) => { const on = lit * (0.7 + 0.3 * Math.sin(GT * 3 + i)) * (rnd(i + 5) > 0.2 ? 1 : 0.35); if (on <= 0.02) return; glow(wx, wy, 60, '#FFB050', 0.45 * on); P(rr(wx - 10, wy - 22, 20, 38, [10, 10, 0, 0]), `rgba(255,190,90,${0.9 * on})`, null); });
    // rim light (sun side)
    alpha(rimA, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; [[300, -690, 300, 0], [380, -330, 380, -150], [380, -150, 420, 0], [30, -420, 30, -330]].forEach(([a, b2, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b2); ctx.lineTo(c, d); ctx.stroke(); }); line(40, -690, 300, -690, rim, 4); });
    // breach: a dark bite out of the curtain wall + rubble + smoke
    if (br > 0) { const k = easeOut(br); P(new Path2D(`M${200 - 90 * k} -330 L${215 - 30 * k} ${-330 + 210 * k} L${250 + 20 * k} ${-330 + 250 * k} L${300 + 40 * k} ${-330 + 180 * k} L${330} -330 Z`), '#1A0A06', null);
      glow(260, -260, 220 * k, '#FF6A2A', 0.45 * k); for (let i = 0; i < 9; i++) P(rr(200 + rnd(i) * 160, -20 - rnd(i + 3) * 40 * k, 30 + rnd(i * 2) * 30, 20 + rnd(i * 4) * 16, 4), '#120806', null);
      for (let i = 0; i < 7; i++) { const f = (t * 0.25 + i / 7) % 1; P(circ(260 + Math.sin(i * 2 + t) * 40 + f * 60, -300 - f * 420, (40 + 90 * f) * k), `rgba(40,30,34,${0.55 * (1 - f) * k})`, null); } }
    // banner on the keep
    if (o.flag ?? 1) { line(170, -690, 170, -840, '#120A06', 7); const wv = q => Math.sin(t * 3 + q * 2) * 9; const fl = new Path2D(); fl.moveTo(174, -836); fl.lineTo(300, -826 + wv(0)); fl.lineTo(290, -770 + wv(1)); fl.lineTo(174, -780); fl.closePath(); P(fl, o.flagCol || '#2A6A9A', 'rgba(0,0,0,0.5)', 2); }
  }); }
// Caterina: a veiled female silhouette (back-lit), feet at (x,y)
function caterina(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const col = o.col || '#040205', rim = o.rim || QC.rim; const br = Math.sin(t * 1.6) * 3;
  const d = new Path2D(); d.moveTo(-30, -360 + br); d.bezierCurveTo(-70, -300, -80, -150, -120, 0); d.lineTo(120, 0); d.bezierCurveTo(80, -150, 70, -300, 30, -360 + br); d.closePath(); P(d, col, null);
  P(ell(0, -400 + br, 36, 44), col, null);
  const v = new Path2D(); v.moveTo(-40, -420 + br); v.bezierCurveTo(-60, -380, -70 + Math.sin(t * 2) * 6, -300, -90 + Math.sin(t * 2) * 10, -240); v.lineTo(-40, -300); v.closePath(); P(v, col, null);
  // arm on hip / arm pointing
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(30, -330 + br); const pa = o.point || 0; ctx.lineTo(lerp(60, 150, pa), lerp(-250, -360, pa) + br); ctx.lineTo(lerp(30, 230, pa), lerp(-190, -380, pa) + br); ctx.stroke(); ctx.restore();
  alpha(o.rimA ?? 0.85, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(2, -400 + br, 36, 44, 0, -1.3, 1.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(32, -356 + br); ctx.bezierCurveTo(70, -300, 80, -150, 120, -4); ctx.stroke(); });
}); }
function torchQ(x, y, s, t) { withT(x, y, s, 0, () => { P(rr(-6, 0, 12, 110, 4), '#1A0E08', null); const f = flick(t + x * 0.013); glow(0, -20, 160 * f, '#FF9A40', 0.5);
  const fl = new Path2D(); fl.moveTo(-15, 0); fl.quadraticCurveTo(-20, -38 * f, 0, -74 * f); fl.quadraticCurveTo(20, -38 * f, 15, 0); fl.closePath(); P(fl, '#FFC060', null); P(ell(0, -18, 6, 15 * f), '#FFF1C0', null); }); }
function townRoofs(y, col, seed = 1, campX = 300) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, y + 600); let x = -300;
  while (x < W + 300) { const w = 70 + rnd(x * 0.01 + seed) * 90, h = 60 + rnd(x * 0.02 + seed * 3) * 110; ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h - 40); ctx.lineTo(x + w, y - h); x += w; }
  ctx.lineTo(W + 300, y + 600); ctx.closePath(); ctx.fill();
  if (campX != null) { ctx.fillRect(campX - 34, y - 520, 68, 520); ctx.beginPath(); ctx.moveTo(campX - 40, y - 520); ctx.lineTo(campX, y - 640); ctx.lineTo(campX + 40, y - 520); ctx.fill(); ctx.fillRect(campX - 44, y - 400, 88, 14); } }
function windowsLit(y, n, t, seed = 2, a = 1) { for (let i = 0; i < n; i++) { const x = rnd(i * 3 + seed) * W, yy = y - 40 - rnd(i * 5 + seed) * 110; const on = a * (0.6 + 0.4 * Math.sin(t * 2 + i)); glow(x, yy, 30, '#FFB050', 0.3 * on); P(rr(x - 6, yy - 10, 12, 18, 2), `rgba(255,190,90,${0.8 * on})`, null); } }
function rider(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const col = o.col || '#05030A'; const g = Math.sin(t * 9 + x) * 6;
  P(ell(0, -110 + g * 0.3, 120, 46), col, null); P(poly([90, -130, 170, -220, 200, -205, 130, -110]), col, null); P(ell(185, -215, 34, 22, 0.5), col, null);
  [[-80, 1], [-50, -1], [60, 1], [90, -1]].forEach(([lx, ph]) => line(lx, -80, lx + Math.sin(t * 9 + ph + x) * 30, 0, col, 16));
  P(rr(-30, -230, 50, 100, 18), col, null); P(circ(-5, -255, 24), col, null);
  line(-10, -200, -10, -420, col, 7); const wv = Math.sin(t * 4 + x) * 8; P(poly([-6, -418, 90, -408 + wv, 80, -372 + wv, -6, -380]), o.flag || '#2A6A9A', null);
  if (o.rim) alpha(0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -110, 120, 46, 0, -2.8, -0.4); ctx.stroke(); }); }); }
function pikeRow(y, n, t, o = {}) { const col = o.col || '#06040A'; for (let i = 0; i < n; i++) { const x = (o.x0 ?? -40) + i * (o.gap ?? 70) + rnd(i) * 20, s = (o.s ?? 1) * (0.9 + rnd(i * 3) * 0.2), bob = Math.sin(t * 5 + i) * 3 * (o.march || 0);
  withT(x, y + bob, s, 0, () => { P(rr(-24, -150, 48, 150, 14), col, null); P(circ(0, -172, 22), col, null); P(poly([-26, -186, 26, -186, 0, -214]), col, null); line(18, -120, 30, -420, '#1A120A', 5); P(poly([26, -420, 34, -420, 30, -460]), '#9AA0AC', null); }); } }
function borgiaBanner(x, y, s, t, ph = 0) { withT(x, y, s, 0, () => { line(0, 0, 0, -520, '#120A06', 8); P(circ(0, -528, 10), '#C8A050', null); const wv = q => Math.sin(t * 2.6 + ph + q * 2) * 10;
  const c = new Path2D(); c.moveTo(6, -510); c.lineTo(170, -510 + wv(0)); c.lineTo(170, -280 + wv(1)); c.lineTo(88, -246 + wv(1.5)); c.lineTo(6, -280); c.closePath(); P(c, QC.borgia, 'rgba(0,0,0,0.6)', 3);
  ctx.save(); ctx.clip(c); for (let i = 0; i < 4; i++) P(rr(6 + i * 44, -520, 20, 300, 0), 'rgba(142,27,27,0.85)', null); ctx.restore(); glow(88, -400, 180, '#FFB040', 0.15); }); }
function townsfolk(x, y, s, t, i, o = {}) { const walk = o.walk || 0; const bob = Math.abs(Math.sin(t * 6 + i)) * 6 * (walk ? 1 : 0); person(x, y - bob, s, { f: o.f || 1, col: o.col || '#040205', rim: o.rim, rimA: o.rimA ?? 0.7, hair: i % 3 === 1 }); }
function contractQ(x, y, s, t, o = {}) { withT(x, y, s, o.rot || 0, () => { P(rr(-170, -220, 340, 440, 8), '#EDE4CF', '#2A2218', 4);
  txt('MEMBERSHIP', 0, -170, 40, '#2A2218', 'Oswald', 700); txt('12 MONTHS · NO EXIT', 0, -124, 26, '#8E1B1B', 'Oswald', 700);
  for (let i = 0; i < 7; i++) line(-130, -70 + i * 34, 130 - (i % 3) * 40, -70 + i * 34, 'rgba(40,30,20,0.45)', 6);
  if (o.lock) { const k = o.lock; ctx.save(); ctx.strokeStyle = `rgba(160,166,176,${k})`; ctx.lineWidth = 16; ctx.setLineDash([26, 10]); ctx.beginPath(); ctx.moveTo(-210, -150); ctx.lineTo(210, 150); ctx.moveTo(210, -150); ctx.lineTo(-210, 150); ctx.stroke(); ctx.restore();
    withT(0, 0, back(k), 0, () => { ctx.save(); ctx.strokeStyle = '#B8BCC4'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -40, 46, Math.PI, 0); ctx.stroke(); ctx.restore(); P(rr(-70, -40, 140, 110, 14), '#C8A040', '#5A4010', 4); P(circ(0, 6, 12), '#3A2A08', null); P(rr(-5, 8, 10, 30, 3), '#3A2A08', null); }); }
  if (o.tear) { const k = o.tear; alpha(k, () => { ctx.save(); ctx.strokeStyle = '#FF5A4A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, -230); ctx.lineTo(10, -120); ctx.lineTo(-15, -20); ctx.lineTo(20, 90); ctx.lineTo(-5, 230); ctx.stroke(); ctx.restore(); }); }
}); }
function gymFront(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const w = 420, h = 600;
  P(rr(-w / 2, -h, w, h, 0), o.wall || '#1A1418', null); P(rr(-w / 2 - 20, -h - 30, w + 40, 40, 4), '#0C0A0C', null);
  const sg = o.sign || 'GYM'; const on = o.neon ?? 1; ctx.font = '700 64px Oswald'; const sw = ctx.measureText(sg).width + 50;
  P(rr(-sw / 2, -h + 30, sw, 96, 12), '#08060A', o.signCol || '#FF5A4A', 4); if (on > 0) glow(0, -h + 78, 260, o.signCol || '#FF5A4A', 0.35 * on); txt(sg, 0, -h + 82, 64, on > 0.3 ? (o.signCol || '#FF5A4A') : '#4A3A3A', 'Oswald', 700);
  P(rr(-w / 2 + 30, -h + 170, w - 60, 270, 6), o.glass || 'rgba(255,200,140,0.22)', '#0C0A0C', 8); glow(0, -h + 300, 220, o.glow || '#FFB070', 0.25);
  P(rr(-60, -160, 120, 160, 4), '#0A0808', '#2A2028', 4); if (o.door) { alpha(o.door, () => { P(rr(-56, -156, 112, 156, 2), 'rgba(255,220,160,0.8)', null); glow(0, -80, 200, '#FFE0A0', 0.5); }); }
  (o.inside || []).forEach((p, i) => { withT(-120 + i * 120, -h + 430, 0.42, 0, () => { person(0, 0, 1, { col: '#0A0608', rim: o.rimIn || 'rgba(255,170,120,0.6)', rimA: 0.7 }); if (p < 0) alpha(0.9, () => P(poly([-30, -470, 30, -470, 0, -440]), '#FF5A4A', null)); }); });
}); }
function bubbleQ(x, y, k, col = '#F6F2E8') { if (k <= 0) return; withT(x, y, back(k) * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, col, '#111', 4); for (let j = -1; j <= 1; j++) P(circ(j * 48, -5, 13), '#222', null); }); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: the rocca at red dawn, Caterina on the wall; IMPENETRABLE stamp cracks
  const u = lt('h1'), kI = K('h1', 'impenetrable', 0.4), kC = K('h1', 'couldn', 0.5), kS = K('h1', 'save', 0.4);
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1150, sx: 820 }) },
    { z: 0.15, haze: 0.06, draw: () => { ground(1120, '#1A0810', 60, 2); mist(1080, t, 0.25, '255,150,120'); } },
    { z: 0.4, draw: () => { ground(1300, '#0C0408', 30, 5); rocca(540, 1340, 0.98, t, { lit: 0.9, breach: kS * 0.6, rimA: 0.75 }); caterina(250, 1340 - 0.98 * 440 - 2, 0.42, t, { rim: '#FFC08A' }); } },
    { z: 0.85, blur: 3, draw: () => { ground(1700, '#050204', 25, 9); torchQ(80, 1720, 1.5, t); torchQ(1000, 1760, 1.4, t + 2); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, -30, ease(t / d)), cy: 1000 });
  dust(t, 40, [0, 500, W, 1000], '255,170,120', 5);
  bigText('HER FORTRESS', W / 2, 270, 96, '#FFFFFF', seg(u, -0.1, 0.25));
  if (kI > 0) withT(W / 2, 420, lerp(1.6, 1, easeOut(kI)), -0.06, () => alpha(kI, () => { ctx.font = '900 92px Montserrat'; const w = ctx.measureText('IMPENETRABLE').width + 60; P(rr(-w / 2, -66, w, 132, 14), 'rgba(10,4,6,0.55)', M.gold2, 8); txt('IMPENETRABLE', 0, 6, 92, M.gold2, 'Montserrat', 900);
    if (kC > 0) { ctx.save(); ctx.strokeStyle = '#FF4A3A'; ctx.lineWidth = 9; ctx.shadowColor = '#FF2A1A'; ctx.shadowBlur = 16; ctx.beginPath(); const pts = [[-w / 2 + 40, -50], [-120, 10], [-40, -30], [60, 40], [160, -20], [w / 2 - 30, 50]]; const n = Math.max(1, Math.ceil(kC * (pts.length - 1))); ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); ctx.stroke(); ctx.restore(); } }));
  flash(u - KW('h1', 'save'), '255,90,60', 0.3, 0.3);
};
DRAW.sc2 = (t, d) => { // 1488: Forli at night, conspirators' torches; Caterina holds the keep; riders of Milan at first light
  const u = lt('n2'), kY = seg(u, 0, 0.4), kM = K('n2', 'murdered', 0.4), kW = K('n2', 'widow', 0.4), kH = K('n2', 'holds', 0.4), kMi = K('n2', 'milan', 0.6), kHe = K('n2', 'help', 0.5);
  layers([
    { z: 0.03, draw: () => { nightSky(t, { mx: 880, my: 600 }); alpha(kMi, () => { glow(950, 1050, 700, '#FF9A5A', 0.45); fullFill('rgba(0,0,0,0)'); }); } },
    { z: 0.12, draw: () => { ground(1080, '#0E0A16', 50, 3); if (kMi > 0) for (let i = 0; i < 4; i++) rider(lerp(1250, 620 + i * 110, easeOut(kMi)), 1080 - 10 * i, 0.32, t + i, { rim: '#FFC08A', flag: '#2A6A9A' }); } },
    { z: 0.35, draw: () => { townRoofs(1420, '#07050C', 4, 220); windowsLit(1420, 14, t, 6, 0.8); rocca(760, 1420, 0.6, t, { lit: 0.4 + 0.6 * kH, rimA: 0.3 + 0.4 * kH, rim: '#9AB4FF' }); caterina(830, 1420 - 0.6 * 640, 0.32, t, { rim: '#FFC08A', rimA: kW, point: kHe }); glow(830, 1100, 200 * kW, '#FFD08A', 0.25 * kW); } },
    { z: 0.7, draw: () => { ground(1640, '#040208', 20, 8); for (let i = 0; i < 7; i++) { const x = 60 + i * 120 + Math.sin(t * 0.7 + i) * 10; person(x, 1720 + (i % 2) * 30, 0.42, { col: '#030205', rim: 'rgba(255,150,80,0.55)' }); torchQ(x + 34, 1560 + (i % 2) * 30, 0.7, t + i); } } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 });
  bigText('FORLÌ · 1488', W / 2, 270, 92, '#FFFFFF', kY);
  bigText('THE COUNT IS MURDERED', W / 2, 390, 62, '#FF7A68', kM * (1 - kW));
  bigText('SHE HOLDS THE FORTRESS', W / 2, 390, 62, M.gold2, kH * (1 - kMi));
  bigText('HELP FROM MILAN', W / 2, 390, 72, '#BFE4FF', kMi);
};
DRAW.sc3 = (t, d) => { // 1499: winter, Borgia's army; the city gate swings open; the fortress falls within weeks
  const u = lt('n3'), kE = K('n3', 'eleven', 0.4), kB = K('n3', 'chez', 0.6), kG = K('n3', 'gives', 0.8), kF = K('n3', 'fortress', 0.8), kFa = K('n3', 'falls', 0.6);
  layers([
    { z: 0.03, draw: () => winterSky(t) },
    { z: 0.15, haze: 0.05, draw: () => { ground(1020, '#2A2A36', 40, 2); alpha(0.9, () => ground(1030, 'rgba(220,228,240,0.18)', 40, 2)); } },
    { z: 0.35, draw: () => { ground(1240, '#14141C', 30, 6); rocca(700, 1250, 0.55, t, { lit: 0.6, breach: kFa, rim: '#B8C8E8', rimA: 0.4, flagCol: kFa > 0.5 ? QC.borgia : '#2A6A9A' });
      // town wall + gate on the left
      P(rr(-200, 1080, 520, 180, 0), '#0C0C12', null); for (let xx = -200; xx < 320; xx += 34) P(rr(xx, 1056, 20, 26, 2), '#0C0C12', null);
      P(new Path2D('M120 1260 L120 1150 Q170 1090 220 1150 L220 1260 Z'), kG > 0 ? `rgba(255,200,130,${0.7 * kG})` : '#020204', null);
      withT(120, 1260, 1, 0, () => { ctx.save(); ctx.transform(Math.cos(kG * 1.3), 0, 0, 1, 0, 0); P(rr(0, -110, 50, 110, 2), '#2A1A10', '#0A0604', 3); ctx.restore(); });
      withT(220, 1260, 1, 0, () => { ctx.save(); ctx.transform(Math.cos(kG * 1.3), 0, 0, 1, 0, 0); P(rr(-50, -110, 50, 110, 2), '#2A1A10', '#0A0604', 3); ctx.restore(); });
      for (let i = 0; i < 5; i++) { const w = seg(kG, i * 0.12, 0.6 + i * 0.1); if (w <= 0) continue; person(170 + w * (180 + i * 40), 1290 + i * 8, 0.22, { col: '#06060A', rim: 'rgba(255,200,140,0.6)' }); } } },
    { z: 0.65, draw: () => { ground(1680, '#08080C', 25, 4); alpha(0.8, () => ground(1686, 'rgba(220,228,240,0.12)', 25, 4));
      const adv = lerp(300, 0, easeOut(kB)); withT(adv, 0, 1, 0, () => { pikeRow(1840, 16, t, { x0: 40, gap: 66, s: 0.7, march: 1 }); borgiaBanner(240, 1800, 0.58, t); borgiaBanner(620, 1810, 0.62, t, 1.3); borgiaBanner(930, 1795, 0.55, t, 2.1); }); } },
    { z: 1.0, draw: () => snowQ(t, 130) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(15, -15, ease(t / d)), py: 0, cy: 1150 });
  bigText('1499', W / 2, 270, 110, '#FFFFFF', kE * (1 - kG));
  bigText('CESARE BORGIA', W / 2, 400, 80, QC.borgia, kB * (1 - kG));
  bigText('THE CITY GIVES UP', W / 2, 300, 76, '#FFFFFF', kG); bigText('THE FORTRESS FALLS', W / 2, 410, 70, '#FF7A68', kFa);
};
DRAW.sc4 = (t, d) => { // stacked split: 1488 (people beside her, gold) over 1499 (people walk to the invader, red)
  const u = lt('n4'), kS = K('n4', 'same', 0.4), kN = K('n4', 'now', 0.4), kE = K('n4', 'enemy', 0.5), kA = K('n4', 'allied', 0.6), kF = K('n4', 'foreign', 0.4);
  const split = 960;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, split); ctx.clip();
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 820, sx: 820, sun: 0.8 }) },
    { z: 0.35, draw: () => { ground(900, '#12060A', 20, 2); rocca(560, 900, 0.62, t, { lit: 1, rimA: 0.8, flag: 1 }); for (let i = 0; i < 6; i++) person(130 + i * 160, 1020, 0.36, { col: '#050204', rim: M.gold2, rimA: 0.9, f: 1 }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 700 });
  alpha(0.9, () => { ctx.font = '700 44px Oswald'; P(rr(40, 60 + 140, 180, 66, 33), 'rgba(8,4,6,0.7)', M.gold2, 3); txt('1488', 130, 233, 44, M.gold2, 'Oswald', 700); });
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, split, W, H - split); ctx.clip();
  layers([
    { z: 0.03, draw: () => { winterSky(t); ctx.fillStyle = 'rgba(60,8,10,0.35)'; ctx.fillRect(0, split, W, H); } },
    { z: 0.35, draw: () => { ground(1700, '#100C12', 20, 3); rocca(560, 1700, 0.62, t, { lit: 0.25, rim: '#FF6A50', rimA: 0.5, flag: 0 });
      withT(0, 0, 1, 0, () => { pikeRow(1820, 6, t, { x0: 820, gap: 60, s: 0.55 }); borgiaBanner(900, 1790, 0.5, t); });
      for (let i = 0; i < 6; i++) { const w = seg(kA, i * 0.06, 0.6 + i * 0.06); person(130 + i * 110 + w * 300, 1830, 0.36, { col: '#050204', rim: '#FF6A50', rimA: 0.8, f: 1 }); } } },
    { z: 1.0, draw: () => snowQ(t, 60) },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1500 });
  alpha(0.9, () => { P(rr(40, split + 120, 180, 66, 33), 'rgba(8,4,6,0.7)', '#FF7A68', 3); txt('1499', 130, split + 153, 44, '#FF7A68', 'Oswald', 700); });
  ctx.restore();
  line(0, split, W, split, M.gold2, 5);
  bigText('SAME WALLS', W / 2, 400, 104, '#FFFFFF', kS * (1 - kE));
  bigText('THE PEOPLE:', W / 2, 330, 80, '#FFFFFF', kE); bigText('HER ENEMY', W / 2, 440, 104, '#FF7A68', kE);
};
DRAW.sc5 = (t, d) => { // verdict quote card over a dim rocca seen from the study window at dusk
  const u = lt('n5'), kV = K('n5', 'verdict', 0.4);
  layers([
    { z: 0.03, draw: () => { redDawn(t, { hz: 1300, sx: 540, sun: 0.5, c3: '#7A3A2A' }); } },
    { z: 0.3, haze: 0.25, draw: () => { ground(1500, '#0A0406', 30, 4); rocca(540, 1520, 0.72, t, { lit: 0.5, rimA: 0.4 }); } },
    { z: 0.7, draw: () => { candleM(140, 1820, t, 1.4, 110); candleM(960, 1840, t + 1, 1.2, 90); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('HIS VERDICT', W / 2, 330, 104, M.gold2, kV * (1 - seg(lt('q1'), -0.6, -0.2)));
  quoteCard2('q1', 0, '…it would have been safer for her… not to have been hated by the people than to have had the fortresses.', ['— The Prince, Ch. 20 (tr. Marriott)'], ['safer', 'hated', 'people', 'fortresses'], { cy: 760, size: 62, in: -0.3 });
};
DRAW.sc6 = (t, d) => { // the best fortress: a ring of townsfolk with linked arms around a small keep at dawn
  const u = lt('n6'), kR = K('n6', 'rule', 0.4), uq = lt('q2'), kRing = seg(uq, wt('q2', 6) - 0.2, wt('q2', 11));
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1350, sx: 540, sun: 1, c2: '#B04A2A', c3: '#F2A35E' }) },
    { z: 0.3, draw: () => { ground(1500, '#1A0A0C', 20, 3); rocca(540, 1500, 0.42, t, { lit: 0.8, rimA: 0.8 }); } },
    { z: 0.55, draw: () => { const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (0.08 + 0.84 * i / (n - 1)); const x = 540 - Math.cos(a) * 470, y = 1560 + Math.sin(a) * 120; const k = seg(kRing, i * 0.05, 0.4 + i * 0.05);
        if (k > 0) alpha(k, () => person(x, y + (1 - k) * 40, 0.46 + Math.sin(a) * 0.08, { col: '#050204', rim: M.gold2, rimA: 0.9, hair: i % 3 === 1 })); }
      if (kRing > 0.6) alpha(seg(kRing, 0.6, 1), () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.85)'; ctx.lineWidth = 6; ctx.shadowColor = M.gold2; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(540, 1420, 470, 110, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.restore(); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1400 });
  bigText('HIS RULE', W / 2, 330, 104, '#FFFFFF', kR * (1 - seg(uq, -0.5, -0.1)));
  quoteCard2('q2', 0, '…the best possible fortress is— not to be hated by the people…', ['— The Prince, Ch. 20 (tr. Marriott)'], ['best', 'fortress', 'hated', 'people'], { cy: 620, size: 70, in: -0.3 });
};
DRAW.sc7 = (t, d) => { // cut-away: angry townsfolk inside the walls lower a rope ladder to soldiers outside
  const u = lt('n7'), kE = K('n7', 'essence', 0.3), kH = K('n7', 'hate', 0.4), kO = K('n7', 'outside', 0.6), kS = K('n7', 'sooner', 0.5);
  layers([
    { z: 0.03, draw: () => { nightSky(t, { mx: 900, my: 700 }); glow(300, 1300, 600, '#8E1B1B', 0.35 * kH); } },
    { z: 0.35, draw: () => { ground(1560, '#0A060A', 10, 2);
      // the wall in cross-section, centre-right
      P(rr(560, 880, 150, 680, 0), '#140C10', null); for (let yy = 900; yy < 1560; yy += 50) line(560, yy, 710, yy, 'rgba(0,0,0,0.5)', 3); for (let xx = 560; xx < 710; xx += 40) P(rr(xx, 850, 24, 34, 2), '#140C10', null);
      alpha(0.6, () => line(712, 880, 712, 1560, 'rgba(160,190,255,0.4)', 4));
      // inside: townsfolk, red-lit
      for (let i = 0; i < 4; i++) person(110 + i * 120, 1590 + (i % 2) * 20, 0.46, { col: '#050204', rim: '#FF6A50', rimA: 0.4 + 0.5 * kH, f: 1 });
      // one on the wall lowering a ladder outside
      person(620, 850, 0.34, { col: '#050204', rim: '#FF6A50', rimA: 0.8, f: 1 });
      if (kO > 0) { const L = 640 * easeOut(kO); ctx.save(); ctx.strokeStyle = '#8A6A40'; ctx.lineWidth = 5; [740, 790].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x + Math.sin(t * 2) * 6, 860 + L); ctx.stroke(); }); for (let yy = 900; yy < 860 + L; yy += 46) line(740, yy, 790, yy, '#8A6A40', 4); ctx.restore(); }
      // outside: soldiers arriving with a banner
      withT(lerp(300, 0, easeOut(kO)), 0, 1, 0, () => { pikeRow(1640, 4, t, { x0: 800, gap: 80, s: 0.85, march: 1 }); borgiaBanner(870, 1600, 0.62, t); }); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1200 });
  chipQ('in essence · The Prince, Ch. 20', kE, 230, M.gold2);
  bigText('HATE INSIDE', W / 2, 380, 100, '#FF7A68', kH); bigText('FINDS HELP OUTSIDE', W / 2, 500, 74, '#FFFFFF', kO);
  chipAt2('sooner or later', 540, 640, kS, '#BFE4FF');
};
DRAW.sc8 = (t, d) => { // modern street at dawn: IRON KEEP gym, members inside slumped; the contract padlocks shut
  const u = lt('n8'), kP = K('n8', 'picture', 0.4), kC = K('n8', 'contract', 0.5), kN = K('n8', 'cancel', 0.5), kR = K('n8', 'resent', 0.5);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, 1300, '#1A1430', '#E08A5A')); glow(800, 1150, 600, '#FFB070', 0.35); for (let i = 0; i < 8; i++) P(rr(-100 + i * 160, 700 - rnd(i) * 300, 130, 900, 0), '#2A1E2E', null); } },
    { z: 0.3, draw: () => { P(rr(-300, 1250, W + 600, 900, 0), '#141018', null); line(-300, 1250, W + 300, 1250, 'rgba(255,190,140,0.35)', 3);
      gymFront(330, 1250, 1.0, t, { sign: 'IRON KEEP GYM', signCol: '#FF7A40', inside: [-1, -1, -1], rimIn: 'rgba(255,140,90,0.7)' }); } },
    { z: 0.6, draw: () => { contractQ(790, 1080, 0.85, t, { lock: kN, rot: 0.06 }); } },
    { z: 0.95, blur: 2, draw: () => { P(rr(-300, 1720, W + 600, 400, 0), '#0A080C', null); for (let i = 0; i < 6; i++) P(rr(60 + i * 180, 1800, 110, 16, 3), 'rgba(240,240,240,0.35)', null); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1150 });
  bigText('A GYM CONTRACT', W / 2, 300, 84, '#FFFFFF', kP * (1 - kN)); bigText("YOU CAN'T CANCEL", W / 2, 300, 84, '#FF7A68', kN * (1 - kR));
  bigText('MEMBERS STAY…', W / 2, 300, 84, '#FFFFFF', kR); bigText('RESENTFUL', W / 2, 420, 100, '#FF7A68', kR);
};
DRAW.sc9 = (t, d) => { // the rival opens across the street; members cross; contract = FORTRESS, rival = BORGIA
  const u = lt('n9'), kO = K('n9', 'rival', 0.6), kX = K('n9', 'across', 0.5), kF = K('n9', 'fortress', 0.5), kB = K('n9', 'borja', 0.5);
  const walk = seg(u, KW('n9', 'across'), d);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, 1300, '#241A3A', '#F2A35E')); glow(540, 1150, 700, '#FFD08A', 0.4); for (let i = 0; i < 8; i++) P(rr(-100 + i * 160, 650 - rnd(i + 4) * 300, 130, 900, 0), '#2E2236', null); } },
    { z: 0.3, draw: () => { P(rr(-300, 1180, W + 600, 900, 0), '#141018', null);
      gymFront(220, 1180, 0.62, t, { sign: 'IRON KEEP', signCol: '#FF7A40', neon: 1 - kB * 0.7, inside: [-1] });
      gymFront(820, 1180, 0.72, t, { sign: 'NEW GYM · OPEN', signCol: '#4AE0B0', neon: kO, glow: '#8FFFD8', glass: 'rgba(140,255,220,0.2)', door: kO, inside: [1, 1] });
      if (kO > 0) for (let i = 0; i < 6; i++) { const f = (t * 0.6 + i / 6) % 1; P(circ(990 + (i % 3) * 26 + Math.sin(t + i) * 10, 640 - f * 80, 18), `hsla(${i * 60},80%,65%,${0.8 * kO})`, null); }
      contractQ(220, 900, 0.45, t, { lock: 1, tear: kB }); } },
    { z: 0.6, draw: () => { P(rr(-300, 1480, W + 600, 300, 0), '#1E1A22', null); for (let i = 0; i < 7; i++) P(rr(-40 + i * 170, 1560, 110, 120, 2), 'rgba(235,235,235,0.55)', null);
      for (let i = 0; i < 4; i++) { const w = seg(walk, i * 0.12, 0.6 + i * 0.12); person(lerp(180 + i * 40, 760 + i * 50, w), 1720 + (i % 2) * 24, 0.5, { col: '#050407', rim: 'rgba(140,255,220,0.7)', rimA: 0.4 + 0.5 * w, f: 1, hair: i === 1 }); } } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 });
  chipAt2('THE FORTRESS', 220, 600, kF, '#FF9A70'); chipAt2('BORGIA', 820, 560, kB, QC.borgia);
  bigText('A RIVAL OPENS', W / 2, 300, 90, '#8FFFD8', kO * (1 - kF));
};
DRAW.sc10 = (t, d) => { // twist: the wall stands fine; the lord dozes behind it while the crowd outside turns away
  const u = lt('n10'), kT = K('n10', 'twist', 0.4), kW = K('n10', 'walls', 0.5), kE = K('n10', 'essence', 0.3), kTr = K('n10', 'trusts', 0.5), kI = K('n10', 'ignores', 0.5), kHa = K('n10', 'hated', 0.4);
  layers([
    { z: 0.03, draw: () => { redDawn(t, { hz: 1000, sx: 900, sun: 0.7 }); } },
    { z: 0.35, draw: () => { ground(1230, '#120608', 10, 2); ctx.save(); ctx.translate(0, -280);
      // big stone wall, intact (left half), lord in a chair behind it (right of wall = inside)
      P(rr(380, 900, 130, 600, 0), '#140C10', null); for (let xx = 380; xx < 510; xx += 34) P(rr(xx, 872, 20, 30, 2), '#140C10', null); for (let yy = 930; yy < 1500; yy += 48) line(380, yy, 510, yy, 'rgba(0,0,0,0.45)', 3);
      if (kW > 0) withT(290, 960, back(kW), 0, () => { P(circ(0, 0, 40), 'rgba(80,200,120,0.9)', '#0A2A12', 4); P(poly([-18, 2, -6, 16, 20, -14]), null, '#FFFFFF', 7); });
      person(760, 1500, 0.62, { sit: true, col: '#050204', rim: M.gold2, rimA: 0.8, f: -1 }); crown(760, 1500 - 0.62 * 330, 0.32, t);
      if (kI > 0) alpha(kI, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.5 + i / 3) % 1; txt('z', 830 + i * 22 + f * 30, 1230 - f * 120, 40 + i * 8, `rgba(255,240,200,${1 - f})`, 'Oswald', 700); } });
      // crowd outside (left of the wall), turning red
      for (let i = 0; i < 4; i++) person(70 + i * 85, 1560 + (i % 2) * 20, 0.4, { col: '#050204', rim: kHa > 0 ? '#FF5A4A' : 'rgba(255,170,120,0.5)', rimA: 0.5 + 0.4 * kHa, f: 1 }); ctx.restore(); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('THE TWIST', W / 2, 300, 104, M.gold2, kT * (1 - kE));
  bigText("WALLS AREN'T", W / 2, 420, 84, '#FFFFFF', kW * (1 - kE)); bigText('THE PROBLEM', W / 2, 520, 84, '#FFFFFF', kW * (1 - kE));
  chipQ('in essence · The Prince, Ch. 20', kE, 230, M.gold2);
  bigText('TRUSTING THEM', W / 2, 360, 92, '#FFFFFF', kTr); bigText('WHILE HATED', W / 2, 470, 100, '#FF7A68', kHa);
};
DRAW.sc11 = (t, d) => { // dawn kitchen: one person slides a coffee across to another; the action
  const u = lt('n11'), kM = K('n11', 'morning', 0.4), kE = K('n11', 'easier', 0.5), kO = K('n11', 'one', 0.4, 0.1, 1), kD = K('n11', 'deal', 0.4); const slide = seg(u, KW('n11', 'easier') - 0.2, KW('n11', 'person') + 0.3);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1C24', '#0A0608')); const wx = 160, wy = 260, ww = 760, wh = 640; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); redDawn(t, { hz: wy + wh - 40, sx: 700, c0: '#1A1430', c1: '#5A2A40', c2: '#D06A4A', c3: '#F6C27A', stars: 0.3 }); ground(wy + wh, '#2A1418', 20, 3); rocca(380, wy + wh + 10, 0.22, t, { lit: 0.6, rimA: 0.5 }); ctx.restore();
      P(rr(wx - 16, wy - 16, ww + 32, wh + 32, 6), null, '#120A10', 30); line(540, wy, 540, wy + wh, '#120A10', 14); } },
    { z: 0.25, draw: () => { beam(700, 900, 300, 560, 1900, 1100, '255,200,140', 0.12); P(rr(-200, 1140, W + 400, 900, 0), grad(1140, 1900, '#3A2616', '#0E0806'), null); line(-200, 1142, W + 200, 1142, 'rgba(255,200,140,0.4)', 3); } },
    { z: 0.55, draw: () => { person(190, 1150, 0.72, { sit: true, col: '#050407', rim: '#FFB070', rimA: 0.8, f: 1 }); person(890, 1150, 0.72, { sit: true, col: '#050407', rim: M.gold2, rimA: 0.5 + 0.4 * slide, f: -1, hair: true });
      const cx = lerp(330, 720, easeOut(slide)); withT(cx, 1135, 1, 0, () => { P(rr(-46, -90, 92, 90, 12), '#E8E2D6', null); P(new Path2D('M46 -76 Q80 -70 76 -44 Q72 -22 46 -26'), null, '#E8E2D6', 10); alpha(0.5, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-14 + i * 14 + Math.sin(t + i) * 6, -100 - f * 110, 10 + f * 12), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); });
      if (slide >= 1) glow(890, 1000, 260, '#FFD27A', 0.25); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('THIS MORNING', W / 2, 320, 100, M.gold2, kM * (1 - kE));
  bigText('MAKE ONE THING', W / 2, 300, 88, '#FFFFFF', kE); bigText('EASIER', W / 2, 415, 110, M.gold2, kE);
};
DRAW.sc12 = (t, d) => { // phone: "Cancel membership" greyed out + padlock; comment bubbles rise
  const u = lt('n12'), kW = K('n12', 'which', 0.4), kL = K('n12', 'leaving', 0.4), kT = K('n12', 'tell', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1020', '#06040A')); glow(540, 1000, 700, '#6A3A8A', 0.25); } },
    { z: 0.45, draw: () => { withT(540, 1050, 1, -0.03, () => { P(rr(-260, -480, 520, 960, 50), '#0A0A10', '#3A3A48', 6); P(rr(-230, -440, 460, 880, 30), '#141824', null);
      txt('My subscriptions', 0, -370, 40, '#E8E8F0', 'Montserrat', 700);
      [['Gym', '#FF7A40'], ['Phone plan', '#8FB4FF'], ['Streaming', '#C88AFF']].forEach(([s, c], i) => { const y = -250 + i * 170; P(rr(-200, y - 60, 400, 130, 20), '#1E2232', null); P(circ(-140, y + 5, 32), c, null); txt(s, -30, y - 12, 36, '#E8E8F0', 'Montserrat', 700, 'left');
        P(rr(-30, y + 18, 190, 44, 22), 'rgba(120,120,130,0.35)', null); txt('Cancel', 65, y + 41, 26, 'rgba(200,200,210,0.45)', 'Montserrat', 700); if (kL > 0) alpha(kL, () => { withT(140, y + 40, 0.42, 0, () => { ctx.save(); ctx.strokeStyle = '#B8BCC4'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -40, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); P(rr(-60, -40, 120, 96, 12), '#C8A040', null); }); }); });
      glow(0, 0, 400, '#8FB4FF', 0.12); }); } },
    { z: 0.75, draw: () => { for (let i = 0; i < 5; i++) { const f = seg(u, KW('n12', 'tell') - 0.2 + i * 0.18, KW('n12', 'tell') + 0.3 + i * 0.18); if (f <= 0) continue; bubbleQ(150 + (i * 197) % 780, 1800 - i * 20 - easeOut(f) * 170, f, i % 2 ? M.gold2 : '#F6F2E8'); } } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('WHICH COMPANY', W / 2, 330, 92, '#FFFFFF', kW); bigText('KEEPS YOU LOCKED IN?', W / 2, 440, 70, M.gold2, kW);
};
DRAW.sc13 = (t, d) => { // end card: the rocca at dawn with townsfolk around it, logo, follow
  const u = lt('n13');
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1450, sx: 540, c2: '#B04A2A', c3: '#F2A35E' }) },
    { z: 0.4, draw: () => { ground(1640, '#140608', 20, 4); rocca(540, 1650, 0.7, t, { lit: 1, rimA: 0.9 }); for (let i = 0; i < 8; i++) person(80 + i * 131, 1780 + (i % 2) * 24, 0.38, { col: '#050204', rim: M.gold2, rimA: 0.9, hair: i % 3 === 1 }); } },
  ], { zoom: lerp(1.02, 1.07, ease(t / d)), px: 0, py: 0, cy: 1400 });
  ctx.fillStyle = 'rgba(3,3,8,0.38)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 520, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 760, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 890, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(u, KW('n13', 'be') - 0.1, KW('n13', 'be') + 0.3), () => txt('be someone people would defend', W / 2, 990, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1130, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  const endCard = s.id === 'sc13';
  if (!endCard) { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 1.2;
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1250, sx: 820 }) },
    { z: 0.15, haze: 0.05, draw: () => ground(1200, '#1A0810', 60, 2) },
    { z: 0.4, draw: () => { ground(1420, '#0C0408', 30, 5); rocca(540, 1460, 1.05, t, { lit: 0.9, breach: 0.7, rimA: 0.85 }); caterina(220, 1460 - 1.05 * 440 - 2, 0.45, t, { rim: '#FFC08A' }); } },
    { z: 0.85, draw: () => { ground(1760, '#050204', 25, 9); for (let i = 0; i < 6; i++) person(120 + i * 170, 1900, 0.4, { col: '#030204', rim: '#FF6A50', rimA: 0.8, f: 1 }); } },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1200 });
  { const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(0,0,0,0.65)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 800); }
  vign(0.5);
  bigText('WALLS', W / 2, 250, 170, '#FFFFFF', 1);
  bigText("AREN'T", W / 2, 420, 150, '#FF7A68', 1);
  bigText('ENOUGH', W / 2, 580, 150, M.gold2, 1);
  withT(W / 2, 1790, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
