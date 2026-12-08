// ===== "Perfume Nearly Killed Him" — Rumi's Voice (Masnavi Book IV, the tanner in the perfumers' bazaar, tr. Whinfield 1898)
// Evening Short, Dec 8 2026. New for this episode: a moonlit TANNERY (honeycomb dye vats in perspective, hides on drying
// lines, rising fumes), a one-point-perspective PERFUMERS' BAZAAR (receding pointed arches, shelves of glowing glass
// bottles, hanging lanterns, scent ribbons), a BATHHOUSE cross-section (domed bath with star skylights above, the
// stove-room furnace and stoker below), a myth tag that tears, a modern reading room with the phone glowing in the next
// room, a profile head with a two-way "trained nose" gauge, an hourglass with ten minute-beads + one gold extra bead,
// and an end card in the bazaar.
const ZB = { stone: '#0E0907', stone2: '#1E1410', wall: '#1A110C', floor: '#120C08', gold: '#F6D27A', amber: '#FFB45A',
  stink: '120,104,52', stink2: '96,78,40', musk: '246,210,122', teal: '127,224,220', rose: '226,120,150', cold: '120,170,255' };
const BOT = ['#3FA7A8', '#F6D27A', '#C9415A', '#7FE0DC', '#E2B04A', '#9B6BD0', '#58C08A'];

// ---------- small helpers
function zRibbon(x0, y0, x1, y1, t, col, a = 0.6, w = 10, seed = 1, k = 1, amp = 40) {
  if (k <= 0 || a <= 0) return; const n = 48, dx = x1 - x0, dy = y1 - y0, Ln = Math.hypot(dx, dy) || 1, px = -dy / Ln, py = dx / Ln;
  const pt = u => { const off = amp * Math.sin(u * Math.PI) * Math.sin(u * 8 + t * 2.4 + seed); return [lerp(x0, x1, u) + px * off, lerp(y0, y1, u) + py * off]; };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [[w * 3.4, a * 0.18, 0], [w, a, 16]].forEach(([lw, aa, bl]) => { ctx.beginPath(); for (let i = 0; i <= Math.round(n * k); i++) { const [X, Y] = pt(i / n); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }
    ctx.strokeStyle = `rgba(${col},${aa})`; ctx.lineWidth = lw; ctx.shadowColor = `rgba(${col},0.9)`; ctx.shadowBlur = bl; ctx.stroke(); });
  ctx.shadowBlur = 0; for (let j = 0; j < 7; j++) { const u = ((t * 0.22 + j / 7) % 1) * k; const [X, Y] = pt(u); ctx.fillStyle = `rgba(${col},${a * Math.sin(u / Math.max(k, 0.01) * Math.PI)})`; ctx.beginPath(); ctx.arc(X, Y, w * 0.45, 0, 6.283); ctx.fill(); }
  ctx.restore();
}
function zWisps(x, y, t, col, a = 0.5, h = 300, n = 3, seed = 1, sp = 46, lw = 9) {
  for (let i = 0; i < n; i++) { const ph = (t * 0.45 + i / n + rnd(seed + i) * 0.3) % 1; const yy = y - ph * h;
    alpha(a * Math.sin(ph * Math.PI), () => { ctx.save(); ctx.strokeStyle = `rgba(${col},1)`; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
      for (let k = 0; k <= 12; k++) { const v = k / 12; const X = x + (i - (n - 1) / 2) * sp + Math.sin(v * 6 + t * 3 + i + seed) * 20; const Y = yy - v * 120; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore(); }); }
}
function zFog(x, y, r, col, a, t, seed = 1, n = 5) { for (let i = 0; i < n; i++) { const ox = Math.sin(t * 0.3 + i * 1.7 + seed) * r * 0.5, oy = Math.cos(t * 0.25 + i * 2.3 + seed) * r * 0.2; glow(x + ox + (i - n / 2) * r * 0.35, y + oy, r * (0.6 + rnd(i + seed) * 0.5), `rgb(${col})`, a); } }
function zBottle(x, y, s, col, t, seed = 1, lit = 1) { // sits on (x,y)
  withT(x, y, s, 0, () => { const kind = Math.floor(rnd(seed) * 3); const sh = 0.75 + 0.25 * Math.sin(t * 2 + seed * 3);
    if (lit > 0) glow(0, -40, 90, col, 0.32 * lit * sh);
    const b = new Path2D(); if (kind === 0) { b.ellipse(0, -30, 26, 30, 0, 0, 6.283); } else if (kind === 1) { b.roundRect(-20, -66, 40, 66, 8); } else { b.moveTo(-28, 0); b.lineTo(28, 0); b.lineTo(12, -58); b.lineTo(-12, -58); b.closePath(); }
    ctx.save(); ctx.globalAlpha *= 0.88; P(b, col, null); ctx.restore();
    alpha(0.55, () => P(ell(-8, -40, 5, 14, 0.2), '#FFFFFF', null));
    P(rr(-7, kind === 0 ? -76 : -84, 14, 22, 3), col, null); P(rr(-10, kind === 0 ? -88 : -96, 20, 14, 4), '#2A1A0A', null);
  });
}
function zArchPath(cx, yb, hw, hs, ha) { const p = new Path2D(); p.moveTo(cx - hw, yb); p.lineTo(cx - hw, yb - hs); p.quadraticCurveTo(cx - hw, yb - hs - ha * 0.95, cx, yb - hs - ha); p.quadraticCurveTo(cx + hw, yb - hs - ha * 0.95, cx + hw, yb - hs); p.lineTo(cx + hw, yb); p.closePath(); return p; }

// ---------- THE PERFUMERS' BAZAAR: one-point perspective corridor of pointed arches
// o.cam {zoom, px, cy}; o.depthFig(dFn) draws figures; o.musk scent strength; o.dim
const BVP = { x: 540, y: 700, fy: 1500 };
function bS(d) { return 1 / (1 + d * 0.62); }
function bFloor(d) { return BVP.y + (BVP.fy - BVP.y) * bS(d); }
function bX(d, px) { return BVP.x - px * bS(d); }
function bazaar(t, o = {}) {
  const cam = o.cam || { zoom: 1, px: 0, cy: 1000 }; const px = cam.px || 0; const N = 7; const musk = o.musk ?? 1;
  ctx.save(); ctx.translate(W / 2, cam.cy); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-W / 2, -cam.cy);
  fullFill('#07050A'); glow(bX(N, px), BVP.y - 120, 700, '#FF9A40', 0.35); glow(bX(N, px), BVP.y - 60, 260, '#FFE2A0', 0.5);
  for (let i = N - 1; i >= 0; i--) {
    const a = bS(i), b = bS(i + 1), xa = bX(i, px), xb = bX(i + 1, px), fa = bFloor(i), fb = bFloor(i + 1);
    const hwA = 470 * a, hwB = 470 * b, hsA = 760 * a, hsB = 760 * b, topA = fa - hsA - 120 * a, topB = fb - hsB - 120 * b;
    const lightK = 0.55 + 0.45 * (1 - i / N);
    // floor
    P(poly([xa - hwA, fa, xa + hwA, fa, xb + hwB, fb, xb - hwB, fb]), grad(fb, fa, '#1A120C', '#24180E'), null);
    alpha(0.35, () => { for (let k = 1; k < 4; k++) { const u = k / 4; line(lerp(xa - hwA, xb - hwB, 0) + (2 * hwA) * u, fa, xb - hwB + 2 * hwB * u, fb, '#0A0604', 2); } line(xa - hwA, fa, xa + hwA, fa, '#3A2814', 3); });
    // side walls with shelves + bottles
    [-1, 1].forEach(side => {
      const ex = xa + side * hwA, fx = xb + side * hwB;
      P(poly([ex, fa, ex, topA, fx, topB, fx, fb]), grad(topA, fa, '#140D09', '#22160E'), null);
      [0.22, 0.44, 0.66].forEach((h, si) => {
        const y0 = fa - h * hsA, y1 = fb - h * hsB; line(ex, y0, fx, y1, '#4A3018', Math.max(2, 9 * a));
        for (let j = 0; j < 5; j++) { const u = 0.1 + j * 0.19; const s = lerp(a, b, u); const xx = lerp(ex, fx, u) - side * 14 * s; const yy = lerp(y0, y1, u);
          zBottle(xx, yy - 3 * s, s * 0.95, BOT[(i * 7 + si * 3 + j + (side > 0 ? 2 : 0)) % BOT.length], t, i * 31 + si * 7 + j + side, (musk * 0.7 + 0.3) * lightK); }
      });
    });
    // hanging lantern in the middle of the segment
    const lm = (a + b) / 2; lantern(lerp(xa, xb, 0.5), lerp(fa, fb, 0.5) - 760 * lm - 20 * lm, lm * 0.95, t + i, 260);
    // arch frame at depth i
    const fr = new Path2D(); fr.rect(-600, -600, W + 1200, fa + 600); fr.addPath(zArchPath(xa, fa, hwA, hsA, 260 * a));
    ctx.save(); ctx.fillStyle = grad(fa - hsA - 400 * a, fa, i === 0 ? '#0A0705' : '#120C09', '#1C130D'); ctx.fill(fr, 'evenodd'); ctx.restore();
    ctx.save(); ctx.strokeStyle = `rgba(246,190,110,${0.5 * lightK})`; ctx.lineWidth = Math.max(2, 7 * a); ctx.stroke(zArchPath(xa, fa, hwA, hsA, 260 * a)); ctx.restore();
    alpha(0.35 * lightK, () => { ctx.save(); ctx.strokeStyle = '#6A4626'; ctx.lineWidth = Math.max(1, 3 * a); ctx.stroke(zArchPath(xa, fa, hwA + 40 * a, hsA, 300 * a)); ctx.restore(); });
    if (o.fig && o.fig[i]) o.fig[i]();
  }
  // near floor (in front of arch 0)
  P(poly([-600, BVP.fy, W + 600, BVP.fy, W + 600, H + 600, -600, H + 600]), grad(BVP.fy, H, '#1E150D', '#0A0604'), null);
  alpha(0.3, () => { for (let k = -4; k <= 8; k++) line(bX(0, px) - 470 + k * 120, BVP.fy, bX(0, px) - 470 + k * 240 - 400, H + 200, '#050302', 3); });
  if (o.near) o.near();
  // scent ribbons drifting down the corridor
  if (musk > 0) { zRibbon(bX(4, px) - 160 * bS(4), bFloor(4) - 300 * bS(4), 300, 900, t, ZB.musk, 0.45 * musk, 7, 1, 1, 60); zRibbon(bX(3, px) + 160 * bS(3), bFloor(3) - 420 * bS(3), 820, 820, t + 1.3, ZB.teal, 0.35 * musk, 6, 2, 1, 50); zRibbon(bX(5, px), bFloor(5) - 200 * bS(5), 560, 1100, t + 2.1, ZB.rose, 0.3 * musk, 5, 3, 1, 70); }
  ctx.restore();
  dust(t, 50, [0, 300, W, 1100], '255,220,160', 4);
}

// ---------- THE TANNERY: moonlit yard, mud-brick walls, hides on lines, honeycomb vats
const VAT = ['#7A5A22', '#6A2E1A', '#4A3218', '#3A4A22', '#8A8A78', '#5A3A1A'];
function tannery(t, o = {}) {
  const cam = o.cam || { zoom: 1, px: 0, cy: 1000 }; const px = cam.px || 0;
  ctx.save(); ctx.translate(W / 2, cam.cy); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-W / 2, -cam.cy);
  // sky
  ctx.save(); ctx.translate(-px * 0.05, 0); fullFill(grad(0, 1100, '#02040C', '#0B2238')); starsT(t, 120, 700, 5); moon(800, 300, 80, t); ctx.restore();
  // far town (flat roofs, small lit windows)
  ctx.save(); ctx.translate(-px * 0.15, 0);
  for (let i = 0; i < 10; i++) { const x = -60 + i * 125, w = 110 + rnd(i) * 50, h = 140 + rnd(i + 4) * 160; P(rr(x, 880 - h, w, h + 300, 4), '#050A14', null); if (rnd(i + 9) > 0.4) P(rr(x + w * 0.4, 880 - h * 0.6, 16, 22, 3), `rgba(255,180,90,${0.5 + 0.3 * Math.sin(t * 2 + i)})`, null); }
  ctx.restore();
  // back wall of the yard
  ctx.save(); ctx.translate(-px * 0.3, 0);
  P(rr(-200, 860, W + 400, 300, 0), grad(860, 1160, '#1A140E', '#0C0906'), null);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) alpha(0.25, () => P(rr(-180 + c * 100 + (r % 2) * 50, 870 + r * 46, 92, 40, 3), null, '#2A2016', 2));
  // drying lines with hides
  [[880, 0.9], [960, 1.0]].forEach(([ly, sc], li) => { ctx.save(); ctx.strokeStyle = '#2A2016'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, ly - 40); ctx.quadraticCurveTo(W / 2, ly + 20, W + 100, ly - 40); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 6; k++) { const x = 40 + k * 190 + li * 90; const y = ly - 40 + 60 * (1 - Math.pow((x - W / 2) / (W / 2 + 100), 2)) * 1; const sw = Math.sin(t * 1.2 + k + li) * 0.04;
      withT(x, y, sc, sw, () => { const hp = new Path2D(); hp.moveTo(-60, 0); hp.lineTo(60, 0); hp.quadraticCurveTo(80, 20, 70, 50); hp.lineTo(86, 70); hp.quadraticCurveTo(64, 90, 62, 150); hp.quadraticCurveTo(70, 190, 84, 210); hp.quadraticCurveTo(40, 230, 0, 220); hp.quadraticCurveTo(-40, 230, -84, 210); hp.quadraticCurveTo(-70, 190, -62, 150); hp.quadraticCurveTo(-64, 90, -86, 70); hp.lineTo(-70, 50); hp.quadraticCurveTo(-80, 20, -60, 0); hp.closePath();
        P(hp, ['#5A3A1E', '#6A4422', '#4A2E16', '#7A5028'][(k + li) % 4], null); alpha(0.3, () => P(hp, null, 'rgba(200,220,255,0.5)', 2)); line(-40, 0, 40, 0, '#1A120A', 4); }); }
  });
  ctx.restore();
  if (o.mid) o.mid();
  // ground + vats in perspective (honeycomb)
  ctx.save(); ctx.translate(-px * 0.7, 0);
  P(rr(-400, 1160, W + 800, 900, 0), grad(1160, H, '#1A140C', '#0A0805'), null);
  for (let r = 0; r < 5; r++) { const s = 0.45 + r * 0.32, y = 1190 + r * r * 34 + r * 120; const n = 7 - Math.min(r, 3);
    for (let c = -1; c <= n; c++) { const x = (c + (r % 2) * 0.5) * (W / n) + 20; const rx = 120 * s, ry = 40 * s;
      P(ell(x, y, rx + 18 * s, ry + 10 * s), '#3A2C1C', null); P(ell(x, y + 2 * s, rx, ry), VAT[(r * 3 + c + 9) % VAT.length], null);
      alpha(0.35, () => P(ell(x - rx * 0.3, y - ry * 0.2, rx * 0.35, ry * 0.18), 'rgba(220,230,255,0.6)', null)); } }
  ctx.restore();
  if (o.near) o.near();
  ctx.restore();
  // fumes
  zFog(W / 2, 1150, 420, '90,96,40', 0.10 * (o.fume ?? 1), t, 2, 6);
  for (let i = 0; i < 6; i++) zWisps(80 + i * 190, 1300 + (i % 2) * 120, t + i * 0.7, ZB.stink, 0.45 * (o.fume ?? 1), 380, 2, i * 5, 40, 8);
  dust(t, 40, [0, 300, W, 1000], '190,215,255', 6);
}

// ---------- BATHHOUSE cross-section: domed bath above (y 0-960), stove-room below (y 1000-2000)
function bathhouse(t, o = {}) {
  const cam = o.cam || { zoom: 1, px: 0, cy: 1000 };
  ctx.save(); ctx.translate(W / 2, cam.cy); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-W / 2 - (cam.px || 0), -cam.cy);
  fullFill('#05070C');
  // upper: domed bath hall
  P(rr(-300, 120, W + 600, 860, 0), grad(120, 980, '#0E2A36', '#163E48'), null);
  const dome = new Path2D(); dome.moveTo(-300, 520); dome.quadraticCurveTo(W / 2, -120, W + 300, 520); dome.lineTo(W + 300, -400); dome.lineTo(-300, -400); dome.closePath(); P(dome, '#05070C', null);
  ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-300, 520); ctx.quadraticCurveTo(W / 2, -120, W + 300, 520); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 5; i++) { const x = 220 + i * 160, y = 250 + Math.abs(i - 2) * 50; glow(x, y, 50, '#DFFBFF', 0.6); P(poly([x, y - 16, x + 6, y - 5, x + 17, y - 5, x + 8, y + 3, x + 11, y + 15, x, y + 8, x - 11, y + 15, x - 8, y + 3, x - 17, y - 5, x - 6, y - 5]), '#EFFFFF', null);
    beam(x, y, 20, x + 40, 900, 120, '200,250,255', 0.07 * (o.bathLight ?? 1)); }
  // pool + steam
  P(rr(160, 840, W - 320, 100, 20), grad(840, 940, '#2E8C8C', '#14505A'), 'rgba(160,240,240,0.4)', 3);
  for (let i = 0; i < 5; i++) zWisps(220 + i * 170, 850, t + i, '220,245,250', 0.35, 360, 2, i * 3, 50, 12);
  // floor slab
  P(rr(-300, 960, W + 600, 70, 0), grad(960, 1030, '#3A2C22', '#1A120C'), null);
  for (let c = 0; c < 14; c++) line(-260 + c * 100, 960, -260 + c * 100, 1030, '#120C08', 3);
  // lower: vaulted stove-room
  P(rr(-300, 1030, W + 600, 1100, 0), grad(1030, 1950, '#140A06', '#0A0503'), null);
  alpha(0.25, () => { for (let r = 0; r < 18; r++) for (let c = 0; c < 13; c++) P(rr(-260 + c * 96 + (r % 2) * 48, 1040 + r * 50, 88, 42, 3), null, '#3A2418', 2); });
  // furnace mouth with fire
  const fx = o.fx ?? 540, fy = 1640; glow(fx, fy - 60, 620, '#FF6A20', 0.35 * flick(t));
  P(zArchPath(fx, fy, 170, 120, 90), '#050201', null);
  ctx.save(); ctx.clip(zArchPath(fx, fy, 170, 120, 90));
  for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + rnd(i) ) % 1; const x = fx - 140 + rnd(i * 3) * 280, h = 120 + rnd(i * 7) * 140; alpha(1 - ph, () => P(new Path2D(`M${x - 30} ${fy} Q${x - 10 + Math.sin(t * 8 + i) * 14} ${fy - h * (0.5 + ph * 0.5)} ${x + Math.sin(t * 6 + i) * 10} ${fy - h - ph * 40} Q${x + 14} ${fy - h * 0.4} ${x + 30} ${fy} Z`), i % 3 ? '#FF8A2A' : '#FFD27A', null)); }
  ctx.restore(); ctx.save(); ctx.strokeStyle = '#6A3A1A'; ctx.lineWidth = 16; ctx.stroke(zArchPath(fx, fy, 186, 120, 100)); ctx.restore();
  P(rr(fx - 260, fy, 520, 50, 6), '#2A1A10', null);
  // fuel pile (dried dung cakes) on the left
  for (let i = 0; i < 12; i++) { const r = Math.floor(i / 4), c = i % 4; P(ell(110 + c * 62 + r * 30, 1690 - r * 34, 36, 15), ['#3A2A18', '#4A3420', '#2E2012'][i % 3], '#120A04', 2); }
  // smoke rising to a flue
  for (let i = 0; i < 4; i++) zWisps(fx - 60 + i * 40, 1460, t + i * 0.4, '70,60,56', 0.55, 420, 2, i * 7, 50, 16);
  zFog(fx, 1180, 300, '40,34,30', 0.35, t, 3, 5);
  if (o.mid) o.mid();
  ctx.restore();
  dust(t, 50, [0, 1050, W, 800], '255,150,80', 8);
}

// ---------- modern reading room (night): lamp, desk, open book, doorway with the phone glowing next door
function readRoom(t, o = {}) {
  const cam = o.cam || { zoom: 1, px: 0, cy: 1000 };
  ctx.save(); ctx.translate(W / 2, cam.cy); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-W / 2 - (cam.px || 0), -cam.cy);
  fullFill(grad(0, H, '#0A0E1A', '#05070C'));
  // doorway to the next room (right)
  const dx = 700, dw = 300, dTop = 420, dBot = 1180; const ph = o.phone ?? 1;
  P(rr(dx, dTop, dw, dBot - dTop, 6), grad(dTop, dBot, '#0C1630', '#060A18'), null);
  glow(dx + dw / 2, 980, 360, '#5A8CFF', 0.35 * ph);
  P(rr(dx + 40, 1040, dw - 80, 24, 4), '#1A2238', null); line(dx + 70, 1064, dx + 70, 1180, '#1A2238', 8); line(dx + dw - 70, 1064, dx + dw - 70, 1180, '#1A2238', 8);
  withT(dx + dw / 2, 1030, 1, -0.05, () => { glow(0, -20, 140, '#8AB4FF', 0.6 * ph); P(rr(-34, -64, 68, 120, 12), '#0A0F1C', '#2A3550', 3); P(rr(-28, -56, 56, 104, 8), `rgba(140,190,255,${0.35 + 0.55 * ph})`, null); });
  ctx.save(); ctx.strokeStyle = '#1C2236'; ctx.lineWidth = 18; ctx.strokeRect(dx, dTop, dw, dBot - dTop); ctx.restore();
  // shelf + plant silhouettes on the left wall
  P(rr(60, 520, 300, 16, 4), '#141A2A', null); [0, 1, 2, 3, 4].forEach(i => P(rr(80 + i * 46, 430 + (i % 2) * 14, 34, 90 - (i % 2) * 14, 3), ['#2A2030', '#1E2A3A', '#302418'][i % 3], null));
  // lamp + warm pool
  glow(230, 880, 520, '#FFB45A', 0.4 * flick(t * 0.2, 0.2));
  P(poly([150, 760, 310, 760, 270, 680, 190, 680]), '#3A2A18', null); line(230, 760, 230, 1100, '#2A2016', 8); P(ell(230, 1102, 60, 12), '#2A2016', null); glow(230, 780, 120, '#FFE2A0', 0.6);
  beam(230, 760, 80, 330, 1120, 380, '255,200,130', 0.12);
  // desk
  P(rr(-100, 1110, 820, 40, 6), grad(1110, 1150, '#4A3020', '#2A1A10'), null); P(rr(-100, 1150, 820, 900, 0), '#120C08', null);
  // open book
  withT(460, 1100, 0.95, 0, () => { P(poly([-200, 0, 0, 14, 0, -60, -190, -74]), '#EADBB8', null); P(poly([0, 14, 200, 0, 190, -74, 0, -60]), '#D9C49C', null); alpha(0.4, () => { for (let k = 0; k < 6; k++) { line(-170, -60 + k * 10, -20, -48 + k * 10, '#5A4A30', 2); line(20, -48 + k * 10, 170, -60 + k * 10, '#5A4A30', 2); } }); });
  if (o.mid) o.mid();
  ctx.restore();
  dust(t, 30, [100, 500, 600, 600], '255,220,170', 9);
}
function zPerson(x, y, s, t, o = {}) { // seated reader: head and shoulders silhouette facing right, rim light
  bust(x, y, s, { col: o.col || '#04050A', rim: o.rim || '#FFC890', rimA: o.rimA ?? 0.8, nod: o.nod || 0, f: o.f || 1 });
}
function zNotif(x, y, k, s, label) { if (k <= 0) return; withT(x, y, back(k) * s, 0, () => alpha(clamp(k * 1.5), () => { ctx.save(); ctx.shadowColor = 'rgba(90,140,255,0.8)'; ctx.shadowBlur = 24; P(rr(-130, -34, 260, 68, 22), 'rgba(18,26,48,0.95)', '#6A9CFF', 3); ctx.restore(); P(circ(-96, 0, 14), '#E2503A', null); txt(label, 14, 2, 30, '#DDE8FF', 'Montserrat', 800); })); }

// ---------- profile head (facing right), origin = bottom of neck
function zHead(x, y, s, col = '#05060B', rim = ZB.gold, rimA = 0.8) {
  withT(x, y, s, 0, () => { const p = new Path2D(); p.moveTo(-220, 0); p.bezierCurveTo(-230, -140, -260, -330, -170, -470); p.bezierCurveTo(-90, -590, 120, -600, 190, -470);
    p.bezierCurveTo(215, -420, 215, -380, 222, -350); p.lineTo(272, -280); p.quadraticCurveTo(280, -262, 252, -256); p.lineTo(236, -250); p.quadraticCurveTo(250, -222, 232, -200);
    p.quadraticCurveTo(246, -180, 226, -160); p.quadraticCurveTo(240, -120, 200, -100); p.quadraticCurveTo(150, -96, 120, -104); p.lineTo(110, 0); p.closePath();
    P(p, col, null); if (rimA > 0) { ctx.save(); ctx.globalAlpha *= rimA; ctx.strokeStyle = rim; ctx.lineWidth = 6; ctx.stroke(p); ctx.restore(); } });
}
function zHourglass(x, y, s, t, k) { // k 0..1 sand fallen
  withT(x, y, s, 0, () => { P(rr(-170, -330, 340, 36, 10), '#4A3018', '#120A04', 3); P(rr(-170, 294, 340, 36, 10), '#4A3018', '#120A04', 3);
    line(-150, -294, -150, 294, '#3A2414', 14); line(150, -294, 150, 294, '#3A2414', 14);
    const g = new Path2D(); g.moveTo(-120, -294); g.lineTo(120, -294); g.bezierCurveTo(120, -120, 20, -40, 14, 0); g.bezierCurveTo(20, 40, 120, 120, 120, 294); g.lineTo(-120, 294); g.bezierCurveTo(-120, 120, -20, 40, -14, 0); g.bezierCurveTo(-20, -40, -120, -120, -120, -294); g.closePath();
    P(g, 'rgba(160,220,230,0.10)', 'rgba(200,240,250,0.55)', 4);
    ctx.save(); ctx.clip(g); const top = lerp(-250, -10, k); P(rr(-130, top, 260, -10 - top + 2, 0), '#E2B04A', null); const bh = 40 + 220 * k; P(new Path2D(`M-125 294 L125 294 L125 ${294 - bh * 0.6} Q0 ${294 - bh * 1.2} -125 ${294 - bh * 0.6} Z`), '#E2B04A', null);
    if (k < 1) line(0, 0, 0, 294 - bh * 0.9, '#F6D27A', 4); ctx.restore(); glow(0, 0, 260, '#F6D27A', 0.18); });
}
function zTag(x, y, s, rot, k, tear, t) { // the MYTH tag
  if (k <= 0) return;
  withT(x, y + (1 - easeOut(k)) * 80, s, rot, () => alpha(k, () => {
    const halves = [[-1, -tear * 120, -tear * 0.25], [1, tear * 120, tear * 0.25]];
    halves.forEach(([sd, dx, dr]) => withT(dx, tear * 40, 1, dr, () => { ctx.save(); const cp = new Path2D(); if (sd < 0) { cp.moveTo(-600, -400); cp.lineTo(10, -400); for (let i = 0; i <= 10; i++) cp.lineTo(10 + (i % 2 ? -18 : 18), -260 + i * 52); cp.lineTo(-600, 400); } else { cp.moveTo(600, -400); cp.lineTo(10, -400); for (let i = 0; i <= 10; i++) cp.lineTo(10 + (i % 2 ? -18 : 18), -260 + i * 52); cp.lineTo(600, 400); } cp.closePath(); ctx.clip(cp);
      ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; P(rr(-420, -250, 840, 500, 24), grad(-250, 250, '#F0E2C2', '#D6BE8E'), null); ctx.shadowBlur = 0;
      P(circ(-360, -190, 22), '#3A2410', null);
      txt('If it’s good for you,', 0, -40, 62, '#24170C', 'CrimsonText', 700); txt('you’ll enjoy it.', 0, 40, 62, '#24170C', 'CrimsonText', 700);
      withT(150, -170, 1, -0.12, () => { P(rr(-120, -44, 240, 88, 10), null, '#B3232E', 7); txt('MYTH', 0, 4, 64, '#B3232E', 'Oswald', 700); });
      ctx.restore(); }));
  }));
}

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK: a perfume bottle uncorks in the dark bazaar; the scent ribbon hits a man who recoils
  const u = lt('h1'); const kg = kw('h1', 'good', 0.1, 0.4), kb = kw('h1', 'bad', 0.15, 0.4);
  bazaar(t, { cam: { zoom: lerp(1.25, 1.15, ease(t / d)), px: 40, cy: 900 }, musk: 0.4 });
  ctx.fillStyle = 'rgba(4,3,8,0.45)'; ctx.fillRect(0, 0, W, H);
  // big bottle (left) and the man (right)
  glow(330, 1000, 420, '#F6D27A', 0.25 * kg);
  zBottle(330, 1160, 3.4, '#E2B04A', t, 4, 1);
  if (kg > 0) withT(330, 1160 - 96 * 3.4 - kg * 120, 3.4, kg * 0.6, () => P(rr(-10, -14, 20, 14, 4), '#2A1A0A', null));
  zRibbon(330, 780, 760, 820, t, ZB.musk, 0.8 * kg, 12, 1, kg, 70);
  zPerson(780, 1240, 1.55, t, { f: -1, nod: -0.32 * kb, rim: '#F6D27A', rimA: 0.9 });
  bigText('GOOD HABITS', W / 2, 330, 104, '#FFFFFF', seg(u, 0.0, 0.25));
  bigText('FEEL BAD?', W / 2, 480, 150, ZB.gold, kb);
};
DRAW.sc2 = (t, d) => { // the tanner in his moonlit yard; the stink is normal to him
  const u = lt('n2'); const kt = kw('n2', 'tanner', 0.1, 0.4), kh = kw('n2', 'hides', 0.1, 0.4), ks = kw('n2', 'stink', 0.1, 0.4), kn = kw('n2', 'normal', 0.1, 0.4);
  tannery(t, { cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-30, 30, ease(t / d)), cy: 1100 }, fume: 0.6 + 0.6 * ks,
    mid: () => { robed(560, 1250, 0.95, t, { f: -1, point: 1.9, rim: '#BFD8FF', rimA: 0.8 }); line(530, 1060, 470, 1330, '#3A2614', 10); zWisps(560, 820, t, ZB.stink, 0.7 * ks, 200, 3, 2, 40, 7); } });
  chipAt('MASNAVI · BOOK IV', 250, seg(u, 0.05, 0.4) * (1 - seg(u, wts('n2', 'hides') - 0.3, wts('n2', 'hides'))));
  bigText('A TANNER', W / 2, 330, 120, '#FFFFFF', kt * kout('n2', 'stink'));
  bigText('THE STINK?', W / 2, 300, 104, '#C9D28A', ks);
  bigText('NORMAL.', W / 2, 440, 130, ZB.gold, kn);
};
DRAW.sc3 = (t, d) => { // he walks into the perfumers' bazaar; musk everywhere; it nearly kills him
  const u = lt('n3'); const kp = kw('n3', 'perfumers', 0.2, 0.6), km = kw('n3', 'musk', 0.1, 0.5), ke = kw('n3', 'everywhere', 0.1, 0.8), kk = kw('n3', 'kills', 0.15, 0.5);
  const walk = clamp(u / (wts('n3', 'musk') + 0.4)); const fall = easeOut(seg(u, wts('n3', 'nearly') - 0.1, wts('n3', 'him') + 0.3));
  const fx = lerp(220, 700, easeOut(walk)); const sway = Math.sin(t * 9) * 0.07 * seg(u, wts('n3', 'everywhere'), wts('n3', 'nearly'));
  bazaar(t, { cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-40, 20, ease(t / d)), cy: 1000 }, musk: 0.3 + 1.2 * km,
    near: () => { robed(fx, 1520, 1.05, t, { walk: walk < 1 ? t * 6 : undefined, lean: sway - fall * 1.45, rim: ZB.gold, rimA: 0.85 }); } });
  if (km > 0) { for (let i = 0; i < 6; i++) zRibbon(i % 2 ? -50 : W + 50, 500 + i * 150, fx + 40, 1120 + (i - 3) * 30, t + i, [ZB.musk, ZB.teal, ZB.rose][i % 3], 0.55 * km, 7, i + 4, clamp(ke * 1.2), 60); }
  flash(u - wts('n3', 'kills'), '255,230,170', 0.3, 0.5);
  bigText('THE PERFUMERS’ BAZAAR', W / 2, 300, 76, '#FFFFFF', kp * kout('n3', 'musk'));
  bigText('MUSK', W / 2, 330, 170, ZB.gold, km * kout('n3', 'nearly'));
  bigText('IT NEARLY KILLS HIM', W / 2, 330, 80, '#FF8A70', kk);
};
DRAW.sc4 = (t, d) => { // what brings him round? the smell he knows — a brown wisp from the tannery
  const u = lt('n4'); const ks = kw('n4', 'smell', 0.2, 0.8), kd = kw('n4', 'dung', 0.1, 0.4); const up = easeOut(seg(u, wts('n4', 'dung') + 0.1, wts('n4', 'dung') + 0.8));
  bazaar(t, { cam: { zoom: lerp(1.18, 1.26, ease(t / d)), px: 60, cy: 1250 }, musk: 0.8,
    near: () => { robed(700, 1520, 1.05, t, { lean: -1.45 + up * 1.2, rim: ZB.gold, rimA: 0.85 });
      zRibbon(-60, 1280, 420, 1450, t, ZB.stink2, 0.85 * ks, 14, 9, ks, 50); zWisps(380, 1480, t, ZB.stink, 0.6 * ks, 160, 3, 4); } });
  bigText('WHAT BRINGS HIM ROUND?', W / 2, 330, 72, '#FFFFFF', seg(u, 0.0, 0.25) * kout('n4', 'smell'));
  bigText('THE OLD SMELL', W / 2, 330, 110, '#C9D28A', ks);
  bigText('DUNG.', W / 2, 480, 140, '#B08A50', kd);
};
DRAW.sc5 = (t, d) => { // q1 — quote card over the stove-room fire
  bathhouse(t, { cam: { zoom: 1.15, px: 0, cy: lerp(1500, 1450, ease(t / d)) } });
  ctx.fillStyle = 'rgba(3,2,4,0.35)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q1', 0, 'Whoso was born in the stove-room and never saw purity, the smell of sweet musk is disagreeable to him.', ['— Masnavi, Book IV (tr. Whinfield)'], ['stove-room', 'sweet', 'musk', 'disagreeable'], { cy: 700, size: 64, in: -0.35 });
};
DRAW.sc6 = (t, d) => { // the stove-room is a bathhouse furnace; live by the smoke... clean air feels wrong
  const u = lt('n6'); const kf = kw('n6', 'furnace', 0.15, 0.4), ksm = kw('n6', 'smoke', 0.1, 0.5), kc = kw('n6', 'clean', 0.15, 0.5), kw2 = kw('n6', 'wrong', 0.1, 0.4);
  const tilt = ease(seg(u, wts('n6', 'enough') + 0.2, wts('n6', 'air') + 0.2));
  bathhouse(t, { cam: { zoom: lerp(1.1, 0.92, tilt), px: 0, cy: lerp(1450, 1050, tilt) }, bathLight: 1 + 2 * kc,
    mid: () => { // hatch beam of clean light into the stove-room, stoker recoils
      if (kc > 0) { alpha(kc, () => { P(rr(700, 1030, 120, 0 + 0, 0), null, null); beam(760, 1030, 70, 790, 1720, 240, '200,250,255', 0.28); glow(780, 1700, 200, '#BFF6FF', 0.3); }); }
      robed(870, 1720, 0.95, t, { f: -1, point: 0.2 - 0.6 * kw2, lean: 0.14 * kw2, rim: '#FF9A50', rimA: 0.9 }); } });
  chipAt('THE STOVE-ROOM', 250, kw('n6', 'stove', 0.1, 0.3) * kout('n6', 'live'));
  bigText('A BATHHOUSE FURNACE', W / 2, 360, 76, '#FFB070', kf * kout('n6', 'live'));
  bigText('SMOKE... FOR YEARS', W / 2, 360, 84, '#D8C8B8', ksm * kout('n6', 'clean'));
  bigText('CLEAN AIR', W / 2, 330, 120, '#DFFBFF', kc);
  bigText('FEELS WRONG', W / 2, 480, 110, '#FF7A5A', kw2);
};
DRAW.sc7 = (t, d) => { // myth: if it's good for you you'll enjoy it -> tears: NOT AT FIRST
  const u = lt('n7'); const km = kw('n7', 'myth', 0.25, 0.5), kn = kw('n7', 'not', 0.08, 0.35); const tear = easeOut(seg(u, wts('n7', 'not') - 0.05, wts('n7', 'not') + 0.45));
  bazaar(t, { cam: { zoom: 1.35, px: 0, cy: 700 }, musk: 0.5 }); ctx.fillStyle = 'rgba(4,3,8,0.6)'; ctx.fillRect(0, 0, W, H);
  zTag(W / 2, 760, 1.0, -0.04, km, tear, t);
  if (kn > 0) { flash(u - wts('n7', 'not'), '255,230,170', 0.25, 0.4); bigText('NOT AT FIRST', W / 2, 1120, 136, ZB.gold, kn); }
};
DRAW.sc8 = (t, d) => { // phone in another room; ten minutes into a book; brain begs for the feed; that's the tanner
  const u = lt('n8'); const kp = kw('n8', 'phone', 0.1, 0.4), kten = kw('n8', 'ten', 0.1, 0.4), kbeg = kw('n8', 'begs', 0.15, 0.6), ktan = kw('n8', 'tanner', 0.2, 0.6);
  readRoom(t, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 900 }, phone: 0.5 + 0.5 * kp,
    mid: () => {
      if (ktan > 0) alpha(0.55 * ktan, () => robed(330, 1110, 0.95, t, { f: 1, rim: ZB.gold, rimA: 1, col: 'rgba(10,8,4,0.0)' }));
      zPerson(380, 1120, 1.45, t, { f: 1, nod: 0.12 - 0.3 * kbeg + 0.02 * Math.sin(t * 2), rim: ktan > 0 ? ZB.gold : '#FFC890', rimA: 0.85 });
      if (kbeg > 0) { zRibbon(850, 980, 470, 830, t, ZB.cold, 0.75 * kbeg, 9, 3, kbeg, 50); zRibbon(850, 1000, 450, 900, t + 1, ZB.cold, 0.5 * kbeg, 6, 6, kbeg, 70); }
      zNotif(830, 760, kw('n8', 'brain', 0.1, 0.35), 1, '12 new'); zNotif(780, 860, kw('n8', 'for', 0.1, 0.35), 0.9, 'you’ll love this'); zNotif(860, 640, kw('n8', 'feed', 0.1, 0.35), 0.85, 'trending now');
    } });
  if (kten > 0) withT(W / 2, 330, back(kten), 0, () => { P(rr(-170, -56, 340, 112, 56), 'rgba(10,8,6,0.75)', ZB.gold, 3); txt('10:00', 0, 4, 76, ZB.gold, 'Oswald', 700); });
  bigText('PHONE: NEXT ROOM', W / 2, 330, 78, '#BFD4FF', kp * kout('n8', 'ten'));
  if (ktan > 0) bigText('THE TANNER IN THE BAZAAR', W / 2, 470, 52, ZB.gold, ktan);
};
DRAW.sc9 = (t, d) => { // his nose wasn't broken... just trained; training goes both ways — gauge in a profile head
  const u = lt('n9'); const kb = kw('n9', 'broken', 0.1, 0.4), ktr = kw('n9', 'trained', 0.1, 0.4), kbo = kw('n9', 'both', 0.1, 0.5);
  const needle = lerp(-1.15, -1.15 + 1.6 * easeOut(seg(u, wts('n9', 'ways'), wts('n9', 'ways') + 1.0)), 1) + Math.sin(t * 3) * 0.03;
  // split background: tannery (left, murky) vs bazaar (right, gold)
  fullFill('#05060A'); glow(150, 900, 700, '#5A5A28', 0.35); glow(980, 900, 700, '#F6A040', 0.3); for (let i = 0; i < 4; i++) zWisps(110 + i * 70, 1500, t + i, ZB.stink, 0.4, 600, 2, i, 40, 8);
  for (let i = 0; i < 3; i++) zRibbon(W + 40, 500 + i * 260, 760, 760 + i * 60, t + i, [ZB.musk, ZB.teal, ZB.rose][i], 0.45, 6, i + 2, 1, 50);
  const cam = lerp(1.0, 1.05, ease(t / d)); withT(W / 2, 960, cam, 0, () => withT(-W / 2, -960, 1, 0, () => {
    zHead(470, 1320, 1.3, '#06070C', ZB.gold, 0.85);
    // gauge inside the head
    withT(420, 860, 1, 0, () => { P(new Path2D('M-190 40 A190 190 0 0 1 190 40 Z'), 'rgba(12,10,8,0.9)', 'rgba(246,210,122,0.6)', 4);
      ctx.save(); ctx.lineWidth = 22; ctx.lineCap = 'butt'; ctx.strokeStyle = '#6A5A28'; ctx.beginPath(); ctx.arc(0, 40, 160, Math.PI, Math.PI * 1.5); ctx.stroke(); ctx.strokeStyle = '#E2B04A'; ctx.beginPath(); ctx.arc(0, 40, 160, Math.PI * 1.5, Math.PI * 2); ctx.stroke(); ctx.restore();
      txt('OLD AIR', -120, 90, 30, '#C9D28A', 'Oswald', 700); txt('MUSK', 130, 90, 30, ZB.gold, 'Oswald', 700);
      withT(0, 40, 1, needle, () => { line(0, 0, 0, -140, '#FFFFFF', 8); }); P(circ(0, 40, 16), '#FFFFFF', null);
      if (kbo > 0) alpha(kbo, () => { ctx.save(); ctx.strokeStyle = ZB.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 40, 215, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); ctx.restore();
        [[Math.PI * 1.12, 1], [Math.PI * 1.88, -1]].forEach(([a, sg]) => withT(Math.cos(a) * 215, 40 + Math.sin(a) * 215, 1, a + (sg > 0 ? -Math.PI / 2 : Math.PI / 2) * 1, () => P(poly([0, -18, 0, 18, sg * -26, 0]), ZB.gold, null))); });
    });
    // nose glow
    glow(470 + 272 * 1.3, 1320 - 280 * 1.3, 90, '#F6D27A', 0.4 * ktr);
  }));
  bigText('NOT BROKEN', W / 2, 300, 104, '#FFFFFF', kb * kout('n9', 'training'));
  bigText('JUST TRAINED', W / 2, 430, 104, ZB.gold, ktr * kout('n9', 'training'));
  bigText('TRAINING GOES BOTH WAYS', W / 2, 330, 60, ZB.gold, kbo);
};
DRAW.sc10 = (t, d) => { // action: ten minutes, even if it feels strange; when you want to run, stay one more minute
  const u = lt('n10'); const kten = kw('n10', 'ten', 0.1, 0.4), kst = kw('n10', 'strange', 0.1, 0.4), krun = kw('n10', 'run', 0.1, 0.4), kstay = kw('n10', 'stay', 0.1, 0.4), kmore = kin('n10', wkn('n10', 'minute', 1), 0.2, 0.5);
  const sand = clamp(seg(u, wts('n10', 'ten'), wts('n10', 'run')) * 1.0);
  bazaar(t, { cam: { zoom: 1.0, px: 0, cy: 900 }, musk: 0.7 }); ctx.fillStyle = 'rgba(4,3,8,0.55)'; ctx.fillRect(0, 0, W, H);
  const hgX = W / 2, hgY = 820; zHourglass(hgX, hgY, 1.05 + 0.03 * Math.sin(t * 2) * krun, t, sand);
  for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (i / 11) * 6.283; const x = hgX + Math.cos(a) * 430, y = hgY + Math.sin(a) * 430; const on = i < 10 ? sand * 10 > i : 0; const extra = i === 10;
    if (extra) { if (kmore > 0) withT(x, y, back(kmore) * 1.4, 0, () => { glow(0, 0, 90, ZB.gold, 0.7); P(circ(0, 0, 30), ZB.gold, '#FFF3C4', 4); txt('+1', 0, 2, 34, '#3A2410', 'Oswald', 700); }); }
    else P(circ(x, y, 22), on ? ZB.gold : 'rgba(246,210,122,0.18)', 'rgba(246,210,122,0.6)', 3); }
  if (krun > 0 && kstay < 1) alpha(krun * (1 - kstay), () => { zRibbon(hgX - 80, hgY + 200, -60, hgY + 260, t, ZB.stink2, 0.7, 9, 3, 1, 40); });
  bigText('TEN MINUTES', W / 2, 260, 104, '#FFFFFF', kten * kout('n10', 'when'));
  bigText('EVEN IF IT FEELS STRANGE', W / 2, 1180, 56, '#DFFBFF', kst * kout('n10', 'when'));
  bigText('WANT TO RUN?', W / 2, 260, 104, '#FF8A70', krun * kout('n10', 'stay'));
  bigText('ONE MORE MINUTE', W / 2, 260, 100, ZB.gold, kstay);
};
DRAW.sc11 = (t, d) => { // question: which good thing do you keep running from?
  const u = lt('n11'); const kr = kw('n11', 'running', 0.1, 0.5), kc = kw('n11', 'comments', 0.15, 0.5);
  bazaar(t, { cam: { zoom: lerp(1.05, 1.2, ease(t / d)), px: 0, cy: 1000 }, musk: 0.9,
    near: () => robed(lerp(470, 160, easeOut(kr)), 1520, 1.0, t, { f: -1, walk: kr < 1 && kr > 0 ? t * 6 : undefined, rim: ZB.gold, rimA: 0.8 }) });
  bigText('WHICH GOOD THING', W / 2, 320, 92, '#FFFFFF', seg(u, 0.0, 0.25));
  bigText('ARE YOU RUNNING FROM?', W / 2, 450, 66, ZB.gold, kr);
  if (kc > 0) withT(W / 2 + 140, 1020, back(kc), 0, () => { const b = new Path2D(); b.roundRect(-210, -80, 420, 150, 34); b.moveTo(-60, 70); b.lineTo(-100, 120); b.lineTo(-10, 70); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 60, -6, 15), i + 1 <= Math.floor(t * 3) % 3 ? '#222' : '#999', null); });
};
DRAW.sc12 = (t, d) => { // one more minute... the musk starts to smell sweet; Follow Awazzzz; end card in the last 2.2 s
  const u = lt('n12'); const ks = kw('n12', 'sweet', 0.2, 0.8); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85));
  bazaar(t, { cam: { zoom: lerp(1.1, 1.0, ease(t / d)), px: 0, cy: 1000 }, musk: 0.8 + 0.8 * ks,
    near: () => { robed(540, 1520, 1.05, t, { lean: -0.04 * Math.sin(t * 1.5), rim: ZB.gold, rimA: 0.95 }); for (let i = 0; i < 4; i++) zRibbon(i % 2 ? W + 40 : -40, 700 + i * 120, 560, 1020, t + i, [ZB.musk, ZB.teal, ZB.rose, ZB.musk][i], 0.5 * ks, 6, i + 11, ks, 50); } });
  if (endK < 1) { bigText('ONE MORE MINUTE...', W / 2, 320, 84, '#FFFFFF', seg(u, 0.0, 0.25) * (1 - endK));
    bigText('IT STARTS TO SMELL SWEET', W / 2, 450, 64, ZB.gold, ks * (1 - endK)); }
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
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 2.25) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  bazaar(t, { cam: { zoom: 1.0, px: 0, cy: 1000 }, musk: 1.6, near: () => { robed(560, 1520, 1.1, t, { lean: -0.35, rim: ZB.gold, rimA: 1 }); for (let i = 0; i < 5; i++) zRibbon(i % 2 ? W + 40 : -40, 820 + i * 110, 600, 1150, t + i, [ZB.musk, ZB.teal, ZB.rose][i % 3], 0.75, 9, i + 1, 1, 60); } });
  glow(W / 2, 480, 720, '#000', 0.65);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('WHY GOOD', W / 2, 400, 140, '#FFFFFF', 1);
  bigText('FEELS BAD', W / 2, 580, 150, ZB.gold, 1);
  bigText('Rumi · Masnavi, Book IV', W / 2, 760, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
