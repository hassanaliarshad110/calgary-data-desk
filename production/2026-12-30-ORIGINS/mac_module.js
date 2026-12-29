

// ======================= Ep 8 "Macleod Trail" scenes =======================
// City maps: real geography (OpenStreetMap roads named "Macleod Trail*", City of Calgary boundary and community outlines) in local metres, north up.
// Regional route map: schematic lon/lat (positions approximate, not to scale).
const MACROADS = (GEO.roads || []).filter(r => /Macleod/i.test(r.name || ''));
const MAC_N = 393, MAC_S = -22897, MAC_SEND = [4139, -22897];
Object.assign(PINS, { downtown: [0, 0], cityhall: [1061.9, 94.8], plaza: [880.9, 131.1], stampede: [1116.9, -655.3] });
Object.assign(PIN_LABEL, { downtown: 'Downtown', cityhall: 'City Hall · Olympic Plaza (approx.)', plaza: 'Olympic Plaza (approx.)', stampede: 'Stampede grounds (approx.)' });
Object.assign(VIEWS, {
  macHook: { c: [-3800, -10600], cv: [1400, -10300], z: .5, zv: .86, fixed: true },
  macWide: { c: [1500, -10800], cv: [1600, -11000], z: .44, zv: .66, fixed: true },
  macEnd: { c: [2200, -900], cv: [2300, -1100], z: 1.75, zv: 1.85, fixed: true },
  macDown: { c: [1000, -230], cv: [1000, -150], z: 4.6, zv: 5.2, fixed: true },
});
function macLine(c, X, alpha, prog, glowW, coreW) {
  const ycut = M.lerp(MAC_N + 200, MAC_S - 200, prog), cy = X([0, ycut])[1];
  c.save(); c.beginPath(); c.rect(0, -10, W, cy + 10); c.clip(); c.lineCap = 'round'; c.lineJoin = 'round';
  [[`rgba(255,214,120,${.35 * alpha})`, glowW], [`rgba(242,182,50,${alpha})`, coreW]].forEach(([col, lw]) => { c.strokeStyle = col; c.lineWidth = lw; MACROADS.forEach(r => (r.lines || []).forEach(l => { c.beginPath(); l.forEach((q, k) => { const [x, y] = X(q); k ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); })); });
  c.restore();
}
function flMapExtra(c, t, v, X, s) {
  if (v.mac) {
    const prog = v.still ? 1 : v.hookmap ? M.seg(t, 0, 1.4, 'inOutCubic') : M.seg(t, .1, 1.3, 'inOutCubic');
    const zoomK = Math.min(2.4, Math.max(1, s * 2200));
    macLine(c, X, 1, Math.max(v.hookmap ? .12 : 0, prog), 18 * SC * zoomK, 7 * SC * zoomK);
    const la = v.still ? 1 : M.seg(t, v.hookmap ? 1.1 : .9, v.hookmap ? 1.5 : 1.3);
    if (la > 0 && v.view !== 'macDown' && !v.hookmap) { const P = X([2900, -9800]); M.text(c, 'MACLEOD TRAIL', P[0] + 24 * SC, P[1], { size: (WIDE ? 40 : 44) * SC, weight: 800, base: 'middle', color: GOLD, stroke: 7, strokeColor: '#06101f', alpha: la }); }
    if (la > 0 && v.view === 'macDown') { const P = X([1030, -1050]); M.text(c, 'MACLEOD TRAIL', P[0], P[1], { size: (WIDE ? 40 : 44) * SC, weight: 800, align: 'center', base: 'middle', color: GOLD, stroke: 7, strokeColor: '#06101f', alpha: la }); }
  }
  if (v.south) { const a = v.still ? 1 : M.seg(t, 1.2, 1.7), P = X(MAC_SEND), bob = Math.sin(t * 4) * 8 * SC; if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = ORANGE; c.beginPath(); c.moveTo(P[0] - 26 * SC, P[1] + 20 * SC + bob); c.lineTo(P[0] + 26 * SC, P[1] + 20 * SC + bob); c.lineTo(P[0], P[1] + 64 * SC + bob); c.closePath(); c.fill(); c.restore();
      M.text(c, 'TO FORT MACLEOD ↓', P[0] + (WIDE ? 50 : -20) * SC, P[1] - 10 * SC, { size: (WIDE ? 36 : 40) * SC, weight: 800, align: WIDE ? 'left' : 'right', base: 'middle', color: ORANGE, stroke: 7, strokeColor: '#06101f', alpha: a }); } }
  if (v.oneway) { for (let j = 0; j < 4; j++) { const a = M.seg(t, .6 + j * .25, .9 + j * .25, 'outBack'); if (a <= 0) continue; const ph = fr(t * .6 + j * .25), P = X([975 + 0 * j, -560 + j * 230 + ph * 60]); c.save(); c.translate(P[0] + 34 * SC, P[1]); c.scale(Math.min(1, a), Math.min(1, a)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -22 * SC); c.lineTo(14 * SC, 4 * SC); c.lineTo(-14 * SC, 4 * SC); c.closePath(); c.fill(); c.restore(); }
    M.chip(c, 'ONE WAY ↑', WIDE ? W - 90 : W - 150, WIDE ? 220 : 1260, { align: 'right', size: (WIDE ? 40 : 48) * SC, alpha: M.seg(t, 1.2, 1.5) }); }
  if (v.shield) { [['2A', [2600, -12500], 1.0], ['2', [MAC_SEND[0] + 900, MAC_SEND[1] + 1200], 1.6]].forEach(([lab, q, at]) => { const a = M.seg(t, at, at + .35, 'outBack'); if (a <= 0) return; const P = X(q); c.save(); c.translate(P[0] + 60 * SC, P[1]); c.scale(Math.min(1.1, a), Math.min(1.1, a)); const w = 74 * SC, h = 84 * SC; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h * .15); c.quadraticCurveTo(0, h * .62, -w / 2, h * .15); c.closePath(); c.fill(); c.strokeStyle = '#1b2533'; c.lineWidth = 4 * SC; c.stroke(); M.text(c, lab, 0, -4 * SC, { size: 38 * SC, weight: 900, align: 'center', base: 'middle', color: '#1b2533', shadow: false }); c.restore(); }); }
  if (v.spiller) { const a = M.seg(t, 1.0, 1.5), P = X([2100, -1250]); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = ORANGE; c.beginPath(); c.arc(P[0], P[1], 12 * SC, 0, 7); c.fill(); c.restore();
      M.text(c, 'SPILLER ROAD', P[0] + 22 * SC, P[1] - 4 * SC, { size: (WIDE ? 44 : 46) * SC, weight: 800, base: 'bottom', color: ORANGE, stroke: 7, strokeColor: '#06101f', alpha: a });
      M.text(c, 'ORIGINAL ALIGNMENT (PRE-1967)', P[0] + 22 * SC, P[1] + 6 * SC, { size: (WIDE ? 28 : 30) * SC, weight: 700, base: 'top', color: '#fff', stroke: 6, strokeColor: '#06101f', alpha: a, maxW: (WIDE ? 700 : 520) * SC }); } }
}

// ---------- regional schematic route map ----------
const RT = { calgary: [-114.07, 51.05], macleod: [-113.41, 49.72], whoop: [-112.86, 49.60], benton: [-110.67, 47.82] };
const RT_LAB = { calgary: 'Calgary', macleod: 'Fort Macleod', whoop: 'Fort Whoop-Up', benton: 'Fort Benton' };
const MISSOURI = [[-111.9, 47.2], [-111.3, 47.52], [-110.95, 47.7], [-110.67, 47.82], [-110.2, 47.78], [-109.6, 47.72], [-108.9, 47.66], [-108.2, 47.6], [-107.4, 47.62]];
function routeScene(c, t, v, dur) {
  const st = v.step || 5, still = !!THUMB;
  const near = { c: [-113.75, 50.4], span: 2.6 }, far = WIDE ? { c: [-112.3, 49.2], span: 4.9 } : { c: [-112.3, 49.45], span: 5.6 };
  const zp = st >= 4 ? 1 : st === 3 ? M.seg(t, .2, 2.2, 'inOutCubic') : 0;
  const cc = [M.lerp(near.c[0], far.c[0], zp), M.lerp(near.c[1], far.c[1], zp)], span = M.lerp(near.span, far.span, zp) * (1 - .03 * M.seg(t, 0, dur, 'linear'));
  const k = Math.cos(50 * Math.PI / 180), sc0 = (WIDE ? H * .86 : H * .62) / span, ox = WIDE ? W * .52 : CX, oy = WIDE ? H * .55 : H * .58;
  const X = ([lo, la]) => [ox + (lo - cc[0]) * k * sc0, oy - (la - cc[1]) * sc0];
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16261c'); g.addColorStop(1, '#0d1914'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // terrain texture: faint foothills band to the west, prairie dots
  const r = M.rng(77); for (let j = 0; j < 500; j++) { const lo = -116 + r() * 9, la = 46.5 + r() * 6, P = X([lo, la]); c.fillStyle = `rgba(160,180,120,${.05 + .07 * r()})`; c.fillRect(P[0], P[1], 3 * SC, 3 * SC); }
  c.save(); for (let j = 0; j < 46; j++) { const la = 47 + j * .13, lo = -114.9 + Math.sin(j * 1.7) * .12 - (la - 49) * .28, P = X([lo, la]); c.fillStyle = 'rgba(200,210,225,.16)'; c.beginPath(); c.moveTo(P[0] - 26 * SC, P[1] + 14 * SC); c.lineTo(P[0], P[1] - 22 * SC); c.lineTo(P[0] + 26 * SC, P[1] + 14 * SC); c.fill(); } c.restore();
  // Alberta outline + border
  c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = 'rgba(40,70,50,.55)'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 3 * SC; c.stroke();
  const B0 = X([-117, 49]), B1 = X([-106, 49]); c.save(); c.setLineDash([16 * SC, 12 * SC]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3 * SC; c.beginPath(); c.moveTo(B0[0], B0[1]); c.lineTo(B1[0], B1[1]); c.stroke(); c.restore();
  const bl = X([-111.2, 49]); M.text(c, 'ALBERTA', bl[0], bl[1] - 16 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'bottom', color: '#dfe7f2', alpha: .75, tracking: .12 });
  if (zp > .3) M.text(c, 'MONTANA', bl[0], bl[1] + 16 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'top', color: '#dfe7f2', tracking: .12, alpha: .75 * Math.min(1, (zp - .3) * 2) });
  // Missouri River
  if (zp > .2) { c.strokeStyle = '#4f86b8'; c.lineWidth = 7 * SC; c.lineCap = 'round'; c.beginPath(); MISSOURI.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); const P = X([-108.6, 47.63]); M.text(c, 'Missouri River', P[0], P[1] - 18 * SC, { size: (WIDE ? 30 : 34) * SC, weight: 700, align: 'center', base: 'bottom', color: '#8fbbe0', stroke: 5, strokeColor: '#06101f' }); }
  const seg = (a, b, u, col, lw, dash) => { if (u <= 0) return; const A = X(RT[a]), Bq = X(RT[b]); c.save(); if (dash) c.setLineDash([22 * SC, 12 * SC]); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(M.lerp(A[0], Bq[0], u), M.lerp(A[1], Bq[1], u)); c.stroke(); c.restore(); };
  // legs
  const ufar = st === 4 ? M.seg(t, .3, 2.6, 'inOutCubic') * 2 : st >= 5 ? 2 : 0;
  if (st >= 4) { seg('benton', 'whoop', Math.min(1, ufar), 'rgba(242,182,50,.85)', 7 * SC, true); seg('whoop', 'macleod', Math.max(0, Math.min(1, ufar - 1)), 'rgba(242,182,50,.85)', 7 * SC, true); }
  const ulast = st === 1 ? M.seg(t, .3, 1.8, 'inOutCubic') : st === 5 ? (still ? 1 : M.seg(t, .1, 1.2, 'inOutCubic')) : 1;
  const glow = st === 2 ? .6 + .4 * Math.sin(t * 5) : 1;
  seg('macleod', 'calgary', ulast, `rgba(255,214,120,${.3 * glow})`, 20 * SC); seg('macleod', 'calgary', ulast, GOLD, 8 * SC);
  if ((st === 2 || st === 5) && ulast > .9) { const A = X(RT.macleod), Bq = X(RT.calgary), ang = Math.atan2(Bq[1] - A[1], Bq[0] - A[0]); c.save(); c.translate((A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2); c.rotate(ang + (ang < -Math.PI / 2 ? Math.PI : 0)); M.text(c, 'MACLEOD TRAIL', 0, -18 * SC, { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', base: 'bottom', color: GOLD, stroke: 6, strokeColor: '#06101f', alpha: st === 2 ? M.seg(t, .2, .6) : 1 }); c.restore(); }
  // points
  const pts = st >= 3 ? ['calgary', 'macleod', 'whoop', 'benton'] : ['calgary', 'macleod'];
  pts.forEach((n, j) => { const P = X(RT[n]), a = still ? 1 : (st === 3 && j >= 2) ? M.seg(t, 1.6 + j * .25, 2 + j * .25, 'outBack') : (st === 1 && n === 'macleod') ? M.seg(t, 1.5, 1.9, 'outBack') : 1; if (a <= 0) return;
    const fort = n !== 'calgary'; c.save(); c.translate(P[0], P[1]); c.scale(Math.min(1, a), Math.min(1, a));
    if (fort) { c.fillStyle = n === 'macleod' ? ORANGE : CREAM; const s = 15 * SC; c.fillRect(-s, -s, 2 * s, 2 * s); c.fillStyle = '#06101f'; c.fillRect(-s * .45, -s * .45, s * .9, s * .9); c.fillStyle = n === 'macleod' ? ORANGE : CREAM; for (let q = 0; q < 4; q++) c.fillRect(-s + q * s * .62, -s - 7 * SC, s * .3, 7 * SC); }
    else { c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 16 * SC, 0, 7); c.fill(); c.strokeStyle = '#06101f'; c.lineWidth = 4 * SC; c.stroke(); }
    c.restore();
    const right = n === 'calgary' || n === 'whoop' || (n === 'benton' && WIDE);
    M.text(c, RT_LAB[n] + (n === 'benton' ? ', Montana' : ''), P[0] + (right ? 30 : -30) * SC, P[1], { size: (WIDE ? 40 : 42) * SC, weight: 800, align: right ? 'left' : 'right', base: 'middle', color: '#fff', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, a) }); });
  // icons along the route
  const along = (u) => { const L = [['benton', 'whoop'], ['whoop', 'macleod'], ['macleod', 'calgary']], d = L.map(([a, b]) => Math.hypot(...[0, 1].map(i => X(RT[a])[i] - X(RT[b])[i]))), tot = d.reduce((x, y) => x + y, 0); let w = u * tot; for (let j = 0; j < 3; j++) { if (w <= d[j] || j === 2) { const f = Math.min(1, w / d[j]), A = X(RT[L[j][0]]), Bq = X(RT[L[j][1]]); return [M.lerp(A[0], Bq[0], f), M.lerp(A[1], Bq[1], f)]; } w -= d[j]; } };
  if (v.coachdot) { const u = still ? .8 : fr(t / Math.max(2.5, dur * .9)), P = along(u); coachIcon(c, P[0], P[1] - 26 * SC, .55 * SC); }
  const legPt = f => { const A = X(RT.macleod), Bq = X(RT.calgary); return [M.lerp(A[0], Bq[0], f), M.lerp(A[1], Bq[1], f)]; };
  if (v.stops) for (let j = 0; j < v.stops; j++) { const a = still ? 1 : M.seg(t, .4 + j * .3, .7 + j * .3, 'outBack'); if (a <= 0) continue; const P = legPt((j + 1) / (v.stops + 1)); c.save(); c.translate(P[0] + 34 * SC, P[1]); c.scale(Math.min(1.2, a) * SC, Math.min(1.2, a) * SC); c.fillStyle = CREAM; c.fillRect(-16, -14, 32, 22); c.beginPath(); c.moveTo(-20, -14); c.lineTo(0, -32); c.lineTo(20, -14); c.fill(); c.fillStyle = 'rgba(255,200,110,1)'; c.fillRect(-6, -6, 10, 10); c.restore(); }
  if (v.wheels) { let shown = 0; for (let j = 0; j < v.wheels; j++) { const a = still ? 1 : M.seg(t, .3 + j * .12, .5 + j * .12, 'outBack'); if (a <= 0) continue; shown++; const P = legPt(.02 + .96 * j / (v.wheels - 1)), off = (j % 2 ? 1 : -1) * 30 * SC; wheelIcon(c, P[0] + off, P[1], 13 * SC * Math.min(1.2, a)); }
    M.chip(c, `${shown} MARKERS`, WIDE ? W - 90 : W - 150, WIDE ? 220 : 1260, { align: 'right', size: (WIDE ? 44 : 52) * SC }); }
  M.source(c, 'Schematic · not to scale · positions approximate', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
function wheelIcon(c, x, y, r) { c.save(); c.translate(x, y); c.strokeStyle = '#c8a46a'; c.lineWidth = Math.max(2, r * .22); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.lineWidth = Math.max(1.5, r * .12); for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke(); } c.fillStyle = '#c8a46a'; c.beginPath(); c.arc(0, 0, r * .22, 0, 7); c.fill(); c.restore(); }
function coachIcon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e0523f'; M.rr(c, -40, -40, 80, 40, 8); c.fill(); c.fillStyle = CREAM; c.fillRect(-28, -32, 22, 16); c.fillRect(6, -32, 22, 16); c.fillStyle = '#111'; [[-26, 4], [26, 4]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 13, 0, 7); c.fill(); }); c.restore(); }

// ---------- painted trail scenes ----------
function ox(c, x, y, s, ph, col, graze) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -34, 34, 16, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-10, -44, 18, 10, 0, 0, 7); c.fill();
  const hy = graze ? -14 : -40; c.beginPath(); c.moveTo(26, -42); c.lineTo(46, hy - 4); c.lineTo(52, hy + 8); c.lineTo(30, -26); c.closePath(); c.fill(); c.beginPath(); c.ellipse(52, hy + 4, 10, 8, 0, 0, 7); c.fill();
  c.lineWidth = 3; c.beginPath(); c.moveTo(48, hy - 2); c.quadraticCurveTo(58, hy - 14, 66, hy - 10); c.stroke(); c.beginPath(); c.moveTo(48, hy - 2); c.quadraticCurveTo(40, hy - 16, 32, hy - 14); c.stroke();
  const sw = Math.sin(ph) * 7; c.lineWidth = 7; [[-24, sw], [-14, -sw], [16, -sw], [24, sw]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -24); c.lineTo(lx + d * .5, -10); c.lineTo(lx + d, 2); c.stroke(); });
  c.lineWidth = 3; c.beginPath(); c.moveTo(-34, -38); c.quadraticCurveTo(-42, -26, -40, -12); c.stroke(); c.restore(); }
function freightWagon(c, x, y, s, ph, col, cover) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-60, -46, 120, 30);
  if (cover) { c.fillStyle = '#d9cdb0'; c.beginPath(); c.moveTo(-56, -46); c.bezierCurveTo(-56, -96, 56, -96, 56, -46); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,60,40,.5)'; c.lineWidth = 2; for (let q = -36; q <= 36; q += 24) { c.beginPath(); c.moveTo(q, -46); c.quadraticCurveTo(q * 1.05, -88, q, -84); c.stroke(); } }
  else { c.fillStyle = '#6b5032'; c.fillRect(-50, -66, 34, 20); c.fillRect(-12, -70, 40, 24); c.fillRect(30, -62, 24, 16); }
  c.fillStyle = '#2a2018'; c.fillRect(60, -24, 26, 4); [[-40, 22], [40, 22]].forEach(([wx, r]) => { c.save(); c.translate(wx, -8); c.rotate(ph); c.strokeStyle = '#2a2018'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); for (let q = 0; q < 6; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q) * r, Math.sin(q) * r); c.stroke(); } c.restore(); }); c.restore(); }
function bullTrain(c, x, y, s, t, ink, opts = {}) { // oxen team + three wagons in a row, moving left to right; x = front
  const walk = opts.halt ? 0 : t * 5; const unitW = 92 * s;
  for (let j = 0; j < 3; j++) freightWagon(c, x - (5 * unitW) - j * 140 * s, y, s, walk * .5 + j, '#4a3524', j === 0);
  for (let j = 0; j < 4; j++) { ox(c, x - j * unitW, y, s * .95, walk + j * 1.3, ink, opts.graze && j % 2 === 0); ox(c, x - j * unitW - 18 * s, y + 10 * s, s * .98, walk + j * 1.3 + 2, M.blend ? M.blend(ink, '#5a4632', .35) : '#3a2c1e', opts.graze && j % 2 === 1); }
  person(c, x - 1.5 * unitW, y + 26 * s, 1.15 * s, '#1a120c', 'fedora', walk * .6);
  if (!opts.halt) { const wx = x - 1.5 * unitW + 20 * s, wy = y - 70 * s; c.save(); c.strokeStyle = '#1a120c'; c.lineWidth = 2.5 * s; c.beginPath(); c.moveTo(wx, wy + 20 * s); c.quadraticCurveTo(wx + 60 * s, wy - 40 * s + Math.sin(t * 3) * 20 * s, wx + 110 * s, wy + Math.sin(t * 3 + 1) * 24 * s); c.stroke(); c.restore(); } }
function stagecoach(c, x, y, s, t, ink, dir = -1, halted = false) { const ph = halted ? 0 : t * 16;
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  c.fillStyle = '#7a1f1a'; M.rr(c, -70, -120, 140, 74, 12); c.fill(); c.fillStyle = '#5c1714'; c.fillRect(-76, -54, 152, 10); c.fillStyle = '#e8d9b0'; c.fillRect(-52, -108, 40, 30); c.fillRect(12, -108, 40, 30);
  c.fillStyle = '#3a2c1e'; c.fillRect(-60, -136, 120, 14); c.fillStyle = '#8a6a44'; c.fillRect(-48, -152, 40, 16); c.fillRect(-4, -150, 30, 14);
  c.fillStyle = '#c8a46a'; c.fillRect(-74, -82, 6, 6);
  [[-46, 30], [52, 34]].forEach(([wx, r]) => { c.save(); c.translate(wx, -14); c.rotate(-ph * .3); c.strokeStyle = '#1b130d'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); for (let q = 0; q < 8; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q * .785) * r, Math.sin(q * .785) * r); c.stroke(); } c.restore(); });
  c.fillStyle = '#1b130d'; c.fillRect(68, -136, 24, 40); c.beginPath(); c.arc(80, -146, 10, 0, 7); c.fill(); c.fillRect(68, -160, 24, 5);
  c.strokeStyle = '#1b130d'; c.lineWidth = 3; c.beginPath(); c.moveTo(90, -110); c.lineTo(200, -64); c.stroke();
  c.restore();
  for (let j = 0; j < 2; j++) for (let q = 0; q < 2; q++) horse(c, x + dir * (110 + j * 90 + q * 14) * s, y + (q * 10 - 6) * s, 1.05 * s, ph + j + q * 1.7, ink, dir);
  if (!halted) M.weather && c.save(); if (!halted) { const r = M.rng(3); for (let k = 0; k < 18; k++) { const u = fr(t * 1.4 + r()), px = x - dir * (90 + u * 220) * s, py = y - (6 + u * 50 + r() * 20) * s; c.fillStyle = `rgba(200,180,140,${.35 * (1 - u)})`; c.beginPath(); c.arc(px, py, (8 + u * 26) * s, 0, 7); c.fill(); } c.restore(); } }
function fortDraw(c, x, gy, k, t) { c.save(); c.fillStyle = '#5a4026';
  for (let j = 0; j < 30; j++) { const xx = x - 300 * k + j * 20 * k, h = (110 + (j % 3) * 6) * k; c.fillRect(xx, gy - h, 16 * k, h); c.beginPath(); c.moveTo(xx, gy - h); c.lineTo(xx + 8 * k, gy - h - 14 * k); c.lineTo(xx + 16 * k, gy - h); c.fill(); }
  c.fillStyle = '#6b4c2e'; c.fillRect(x + 220 * k, gy - 170 * k, 90 * k, 170 * k); c.fillStyle = '#4a3220'; c.beginPath(); c.moveTo(x + 210 * k, gy - 170 * k); c.lineTo(x + 265 * k, gy - 214 * k); c.lineTo(x + 320 * k, gy - 170 * k); c.fill();
  c.fillStyle = '#3a2c1e'; c.fillRect(x - 40 * k, gy - 70 * k, 60 * k, 70 * k);
  c.fillStyle = '#3a2c1e'; c.fillRect(x - 160 * k, gy - 260 * k, 5 * k, 150 * k); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(x - 155 * k, gy - 260 * k); for (let q = 0; q <= 6; q++) c.lineTo(x - 155 * k + q * 12 * k, gy - 260 * k + Math.sin(t * 5 + q) * 5 * k); for (let q = 6; q >= 0; q--) c.lineTo(x - 155 * k + q * 12 * k, gy - 222 * k + Math.sin(t * 5 + q) * 5 * k); c.fill();
  for (let q = 0; q < 6; q++) { const u = fr(t * .3 + q / 6); c.fillStyle = `rgba(210,210,210,${.35 * (1 - u)})`; c.beginPath(); c.arc(x + 265 * k + u * 60 * k, gy - 230 * k - u * 120 * k, (10 + u * 26) * k, 0, 7); c.fill(); }
  c.restore(); }
function steamboat(c, x, y, k, t) { c.save(); c.translate(x, y); c.scale(k, k); const bob = Math.sin(t * 1.5) * 3;
  c.translate(0, bob); c.fillStyle = '#e9e2d0'; c.beginPath(); c.moveTo(-300, -10); c.lineTo(280, -10); c.lineTo(320, -40); c.lineTo(-300, -40); c.closePath(); c.fill(); c.fillStyle = '#2a2420'; c.fillRect(-300, -12, 600, 10);
  c.fillStyle = '#f3ead7'; c.fillRect(-220, -110, 380, 70); c.fillStyle = '#7a1f1a'; c.fillRect(-230, -116, 400, 8); c.fillStyle = '#f3ead7'; c.fillRect(-120, -160, 170, 44); c.fillStyle = '#7a1f1a'; c.fillRect(-126, -166, 182, 7);
  c.fillStyle = 'rgba(60,50,40,.8)'; for (let q = 0; q < 10; q++) c.fillRect(-205 + q * 36, -96, 18, 30);
  c.fillStyle = '#1b1612'; c.fillRect(-70, -300, 22, 140); c.fillRect(-20, -300, 22, 140); c.fillRect(-76, -306, 34, 10); c.fillRect(-26, -306, 34, 10);
  c.save(); c.translate(-330, -50); c.rotate(-t * 1.6); c.strokeStyle = '#7a1f1a'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.stroke(); for (let q = 0; q < 10; q++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(q * .628) * 56, Math.sin(q * .628) * 56); c.stroke(); } c.restore();
  for (let q = 0; q < 10; q++) { const u = fr(t * .4 + q / 10); c.fillStyle = `rgba(70,70,70,${.5 * (1 - u)})`; c.beginPath(); c.arc(-48 + u * 140, -320 - u * 180, 18 + u * 50, 0, 7); c.fill(); }
  c.restore(); }
function streetSign(c, x, y, k, names, t, dur, modern) { const n = names.length, per = Math.max(1.2, dur / n), idx = THUMB ? n - 1 : Math.min(n - 1, Math.floor(Math.max(0, t - .4) / per)), within = THUMB ? 1 : (t - .4) - idx * per;
  const flip = idx > 0 ? M.seg(within, 0, .45, 'outBack') : 1, sy = Math.max(.04, Math.abs(Math.cos((1 - Math.min(1, flip)) * Math.PI / 2)));
  c.save(); c.fillStyle = modern ? '#7d8590' : '#5a4026'; c.fillRect(x - 8 * k, y, 16 * k, 520 * k);
  c.translate(x, y); c.scale(1, sy); const txt = names[idx]; c.font = M.font(64 * k, 800); const tw = Math.min(W * .86, c.measureText(txt).width + 90 * k), th = 120 * k;
  M.rr(c, -tw / 2, -th / 2, tw, th, modern ? 12 * k : 4 * k); c.fillStyle = modern ? '#0f6a3c' : '#c9a66b'; c.fill(); c.strokeStyle = modern ? '#fff' : '#3a2c1e'; c.lineWidth = 5 * k; c.stroke();
  M.text(c, txt, 0, 2 * k, { size: 64 * k, weight: 800, align: 'center', base: 'middle', color: modern ? '#fff' : '#2a1d12', shadow: false, maxW: tw - 40 * k }); c.restore(); }
function skylineFar(c, gy, k, tod) { const r = M.rng(55); c.fillStyle = tod === 'dusk' || tod === 'night' ? 'rgba(20,24,34,.9)' : 'rgba(120,135,155,.85)'; let x = W * .55; while (x < W * .98) { const w = (30 + r() * 50) * k, h = (80 + r() * 260) * k; c.fillRect(x, gy - h, w, h); if (tod === 'dusk' || tod === 'night') { c.fillStyle = 'rgba(255,214,140,.7)'; for (let q = 0; q < 8; q++) c.fillRect(x + r() * w * .8, gy - r() * h, 3 * k, 4 * k); c.fillStyle = 'rgba(20,24,34,.9)'; } x += w + 6 * k; } }
function trailScene(c, t, v, dur, i) {
  if (v.modern) { stripScene(c, t, { tod: v.tod || 'day', lanes: 2, era: 'today', quiet: true }, dur, i); }
  else landscape(c, t, { tod: v.tod || 'day', snow: v.snow }, dur, i);
  const hz = H * (WIDE ? .56 : .5), gy = hz + H * .16, k = (WIDE ? 1.15 : 1.0) * SC, tod = v.tod || 'day';
  const ink = tod === 'night' ? '#05070b' : tod === 'storm' ? '#2a2c30' : tod === 'dusk' ? '#140e0a' : '#22190f';
  const fadeR = v.fade ? 1 - M.seg(t, .5, dur, 'inOutSine') * .85 : 1;
  const vx = W * (WIDE ? .58 : .55), vy = hz + H * .1;
  if (!v.modern) { // wagon ruts curving to the horizon
    c.save(); c.globalAlpha = fadeR; c.strokeStyle = tod === 'storm' ? 'rgba(120,110,100,.6)' : 'rgba(90,64,36,.75)'; c.lineCap = 'round';
    [-1, 1].forEach(sd => { c.lineWidth = 14 * k; c.beginPath(); c.moveTo(W * .42 + sd * 150 * k, H + 20); c.bezierCurveTo(W * .5 + sd * 90 * k, H * .86, vx - 60 * k + sd * 26 * k, vy + 40 * k, vx + sd * 6 * k, vy); c.stroke(); });
    c.restore();
    if (v.fade) { const r = M.rng(8); c.strokeStyle = 'rgba(150,160,80,.9)'; c.lineWidth = 2.4 * SC; const gg = M.seg(t, .5, dur); for (let q = 0; q < 260 * gg; q++) { const u = r(), x = M.lerp(W * .38, vx, u) + (r() - .5) * 300 * k * (1 - u), y = M.lerp(H, vy, u); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3, y - (10 + 20 * r()) * (1 - u * .8) * k); c.stroke(); } }
  }
  if (v.oldtrail) { const pu = .55 + .45 * Math.sin(t * 2.2), ap = THUMB ? 1 : M.seg(t, .3, 2.2); c.save(); c.globalAlpha = ap; c.setLineDash([10 * k, 14 * k]); c.lineCap = 'round';
    [[`rgba(255,226,160,${.25 * pu})`, 30 * k], [`rgba(255,236,190,${.85 * pu})`, 5 * k]].forEach(([col, lw]) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(-40, gy + H * .2); c.bezierCurveTo(W * .25, gy + H * .12, W * .4, H * .95, W * .5, H + 30); c.stroke(); c.beginPath(); c.moveTo(W * .5, H + 30); c.bezierCurveTo(W * .56, gy + H * .14, vx - 20 * k, vy + 26 * k, vx, vy); c.lineTo(W + 40, vy - 10 * k); c.stroke(); }); c.restore(); }
  const by = WIDE ? gy + H * .07 : H * .645;
  if (v.river) { c.fillStyle = tod === 'dawn' ? '#7a8fb0' : '#5f8fb8'; c.beginPath(); c.moveTo(0, gy + 6 * k); c.bezierCurveTo(W * .3, gy - 8 * k, W * .6, gy + 26 * k, W, gy + 4 * k); c.lineTo(W, gy + 44 * k); c.bezierCurveTo(W * .6, gy + 60 * k, W * .3, gy + 30 * k, 0, gy + 46 * k); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; for (let q = 0; q < 14; q++) c.fillRect(fr(q * .13 + t * .02) * W, gy + 18 * k + (q % 3) * 8 * k, 40 * k, 2 * k); }
  if (v.fort) fortDraw(c, W * (WIDE ? .62 : .6), gy + 2 * k, (WIDE ? .95 : .75) * k, t);
  if (v.cabin) { const cx = W * (WIDE ? .64 : .62); cabin(c, cx, by, 1.5 * k, '#4a3220', tod === 'dusk' || tod === 'dawn'); for (let q = 0; q < 6; q++) { const u = fr(t * .3 + q / 6); c.fillStyle = `rgba(210,210,210,${.3 * (1 - u)})`; c.beginPath(); c.arc(cx + 54 * k + u * 40 * k, by - 150 * k - u * 90 * k, (8 + u * 20) * k, 0, 7); c.fill(); } }
  if (v.stop) { const sx = W * (WIDE ? .66 : .66); cabin(c, sx, by + 10 * k, 2.1 * k, '#4a3220', true); cabin(c, sx - 230 * k, by + 4 * k, 1.3 * k, '#3a2818', true);
    if (v.mail) { c.save(); c.translate(sx, by - 210 * k); M.rr(c, -150 * k, -34 * k, 300 * k, 68 * k, 6); c.fillStyle = '#efe4c8'; c.fill(); c.strokeStyle = '#3a2c1e'; c.lineWidth = 4 * k; c.stroke(); M.text(c, 'POST OFFICE', 0, 0, { size: 38 * k, weight: 900, align: 'center', base: 'middle', color: '#3a2c1e', shadow: false }); c.restore(); c.fillStyle = '#b9a27a'; for (let q = 0; q < 3; q++) { c.beginPath(); c.ellipse(sx - 80 * k + q * 40 * k, by + 4 * k, 18 * k, 26 * k, 0, 0, 7); c.fill(); } } }
  if (v.steam) { c.fillStyle = '#4f7fa8'; c.fillRect(0, gy - 10 * k, W, H * .2); c.fillStyle = 'rgba(255,255,255,.2)'; for (let q = 0; q < 24; q++) c.fillRect(fr(q * .17 + t * .03) * W, gy + (q % 5) * 18 * k, 60 * k, 2 * k);
    const bk = WIDE ? 1.15 * k : .95 * k; steamboat(c, W * (WIDE ? .52 : .58), WIDE ? gy + H * .1 : H * .6, bk, t); c.fillStyle = GROUND[tod] ? GROUND[tod][2] : '#c2b45e'; c.fillRect(0, gy + H * .14, W, H); c.fillStyle = '#6b5032'; for (let q = 0; q < 7; q++) c.fillRect(W * .12 + q * 70 * k, gy + H * .16 - (q % 2) * 40 * k, 60 * k, 40 * k); }
  if (v.rail) { const ry = gy + H * .03; c.fillStyle = '#3a2c1e'; c.fillRect(0, ry, W, 6 * k); for (let q = 0; q < 60; q++) c.fillRect(q * W / 60, ry - 2 * k, 6 * k, 12 * k); const tx = W * 1.1 - fr(t / Math.max(4, dur * 1.1)) * W * 2.2; train(c, tx, ry, .95 * k, t, ink); }
  if (v.marker) { const mx = W * (WIDE ? .66 : .62), my = by + 40 * k; if (v.bridge) { skylineFar(c, hz + H * .02, k, tod); c.strokeStyle = '#8a8f98'; c.lineWidth = 10 * k; c.beginPath(); c.moveTo(W * .05, gy + 8 * k); for (let q = 0; q <= 3; q++) c.quadraticCurveTo(W * (.12 + q * .12), gy - 50 * k, W * (.17 + q * .12), gy + 8 * k); c.stroke(); }
    c.fillStyle = '#8b8378'; M.rr(c, mx - 90 * k, my - 60 * k, 180 * k, 60 * k, 8 * k); c.fill(); c.fillStyle = '#6f685f'; c.fillRect(mx - 90 * k, my - 14 * k, 180 * k, 14 * k); wheelIcon(c, mx, my - 160 * k, 100 * k); }
  if (v.signs) streetSign(c, W * (WIDE ? .5 : .5), H * (WIDE ? .42 : .5), (WIDE ? 1.0 : 1.05) * SC, v.signs, t, dur, !!v.modern);
  // moving vehicles
  if (v.oxen) { const s = (WIDE ? 1.5 : 1.75) * k; if (v.last) { const u = THUMB ? .4 : M.seg(t, 0, dur, 'linear'); c.save(); c.globalAlpha = 1 - M.seg(t, dur * .55, dur); bullTrain(c, M.lerp(W * .55, W * .95, u), by + 30 * k - u * 40 * k, s * (1 - u * .45), t, ink); c.restore(); }
    else { const x = v.grass ? W * .78 : ((W * .35 + t * 26 * SC) % (W * 1.9)); bullTrain(c, x, by + 10 * k, s, t, ink, { halt: !!v.grass, graze: !!v.grass }); if (!v.grass) bullTrain(c, x - W * 1.15, by + 4 * k, s * .9, t + 1, ink); }
    if (v.grass) { const r = M.rng(4); c.strokeStyle = 'rgba(120,140,60,.95)'; c.lineWidth = 3 * SC; for (let q = 0; q < 220; q++) { const x = r() * W, y = by + 20 * k + r() * (H - by); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(t * 2 + q) * 4, y - (20 + 30 * r()) * k); c.stroke(); } } }
  if (v.coach) { const s = (WIDE ? 1.4 : 1.6) * k; if (v.halted) stagecoach(c, W * (WIDE ? .36 : .3), by + 10 * k, s, t, ink, -1, true); else { const x = W * 1.3 - fr(t / Math.max(3.5, dur)) * W * 1.75; stagecoach(c, x, by + 14 * k, s, t, ink, -1, false); } }
  if (v.snow) M.weather(c, 'snow', t, W, H, { count: 500, wind: 180, speed: 1.4 });
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? H - 50 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
  if (v.src) srcLine(c, v.src);
}

// ---------- the road: Macleod Trail in perspective ----------
function car(c, x, y, s, col, lit, era) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; M.rr(c, -46, -30, 92, 26, 6); c.fill(); M.rr(c, era === '1950' ? -30 : -26, -48, era === '1950' ? 52 : 50, 20, 8); c.fill(); c.fillStyle = 'rgba(180,210,235,.7)'; c.fillRect(-22, -44, 40, 12); c.fillStyle = '#111'; c.beginPath(); c.arc(-26, -4, 9, 0, 7); c.arc(26, -4, 9, 0, 7); c.fill(); if (lit) { c.fillStyle = 'rgba(255,240,190,.95)'; c.fillRect(40, -24, 6, 6); } c.restore(); }
function stripScene(c, t, v, dur, i) {
  const tod = v.tod || 'day', era = v.era || 'today', hz = H * (WIDE ? .5 : .46), k = (WIDE ? 1.1 : 1.0) * SC;
  skyFill(c, tod, hz + 40);
  const mt = { day: ['#7f93ad', '#f4f7fa'], dusk: ['#3d3550', '#c9a7a0'], night: ['#121a28', '#55657d'] }[tod] || ['#7f93ad', '#fff'];
  if (tod === 'night') { const r = M.rng(5); for (let q = 0; q < 120; q++) { c.fillStyle = `rgba(255,255,255,${.3 + .5 * r()})`; c.fillRect(r() * W, r() * hz * .8, 2, 2); } }
  drawRidge(c, R1, hz, H * (WIDE ? .14 : .1), -t * 4, mt[0], mt[1]);
  const G = GROUND[tod] || GROUND.day; c.fillStyle = era === 'today' ? (tod === 'day' ? '#8a8f74' : '#2a2c2a') : G[1]; c.fillRect(0, hz, W, H - hz);
  const vx = W * .5, vy = hz; const roadW = (v.lanes || 4) * (WIDE ? 150 : 120) * SC;
  // roadside buildings (parallax, moving toward viewer)
  const r = M.rng(19); const lit = tod !== 'day';
  if (!v.drivein && !v.mall) for (let q = 0; q < 16; q++) { const side = q % 2 ? 1 : -1, z = fr(q / 16 + t * .06), sc2 = .15 + z * z * 1.6, x = vx + side * (roadW * .5 * sc2 + 80 * k * sc2 + (r() * 90) * k * sc2), y = vy + (H - vy) * z * z * .9; const bw = (160 + r() * 140) * k * sc2, bh = (era === 'today' ? 110 + r() * 160 : 70 + r() * 60) * k * sc2;
    c.fillStyle = era === 'today' ? ['#b7a891', '#9aa3ad', '#c7b9a1', '#8d8577'][q % 4] : ['#c9b48a', '#a89272', '#d8c7a0'][q % 3]; const bx = side > 0 ? x : x - bw; c.fillRect(bx, y - bh, bw, bh);
    if (lit) { c.fillStyle = 'rgba(255,210,130,.8)'; c.fillRect(bx + bw * .1, y - bh * .5, bw * .8, bh * .2); }
    const signCol = ['#e0523f', '#2f7bbf', '#f2b632', '#3aa06a'][q % 4]; c.fillStyle = signCol; if (era === '1950' && q % 3 === 0) { c.fillRect(bx + bw * .4, y - bh - 90 * k * sc2, 8 * k * sc2, 90 * k * sc2); M.rr(c, bx + bw * .2, y - bh - 130 * k * sc2, bw * .6, 46 * k * sc2, 6 * sc2); c.fill(); if (lit) { c.fillStyle = 'rgba(255,240,200,.85)'; c.fillRect(bx + bw * .26, y - bh - 112 * k * sc2, bw * .48, 8 * k * sc2); } }
    else c.fillRect(bx + bw * .15, y - bh - 18 * k * sc2, bw * .7, 14 * k * sc2); }
  if (v.drivein) { const sx = WIDE ? W * .72 : W * .66, sy = hz - 10 * k; c.fillStyle = '#3a3a3a'; c.fillRect(sx - 220 * k, sy - 20 * k, 12 * k, 200 * k); c.fillRect(sx + 208 * k, sy - 20 * k, 12 * k, 200 * k); const glow = .85 + .15 * Math.sin(t * 9); c.fillStyle = `rgba(235,240,250,${glow})`; c.fillRect(sx - 240 * k, sy - 230 * k, 480 * k, 220 * k); c.fillStyle = `rgba(200,215,240,${.12 * glow})`; c.beginPath(); c.moveTo(sx - 240 * k, sy - 10 * k); c.lineTo(sx + 240 * k, sy - 10 * k); c.lineTo(sx + 500 * k, H); c.lineTo(sx - 500 * k, H); c.fill();
    for (let row = 0; row < 4; row++) for (let q = 0; q < 7; q++) car(c, sx - 330 * k + q * 110 * k + row * 20 * k, hz + 80 * k + row * 70 * k, (.7 + row * .15) * k, ['#7a1f1a', '#2f5d8a', '#d8cdb4', '#3a5a3a'][(q + row) % 4], false, '1950'); }
  if (v.mall) { const mx = WIDE ? W * .7 : W * .62, my = hz + 40 * k; c.fillStyle = '#d8d2c2'; c.fillRect(mx - 420 * k, my - 110 * k, 840 * k, 110 * k); c.fillStyle = '#b9b2a2'; c.fillRect(mx - 430 * k, my - 124 * k, 860 * k, 16 * k); c.fillStyle = 'rgba(80,110,140,.8)'; for (let q = 0; q < 12; q++) c.fillRect(mx - 400 * k + q * 68 * k, my - 80 * k, 44 * k, 56 * k);
    c.fillStyle = '#5e6266'; c.fillRect(0, my + 6 * k, W, 120 * k); for (let row = 0; row < 3; row++) for (let q = 0; q < 12; q++) car(c, 60 * k + q * 150 * k + row * 30 * k, my + 40 * k + row * 34 * k, .5 * k, ['#7a1f1a', '#2f5d8a', '#d8cdb4', '#3a5a3a', '#c9a66b'][(q + row) % 5], false, '1960'); }
  // road surface
  c.fillStyle = era === 'today' ? '#3b3d40' : '#55524c'; c.beginPath(); c.moveTo(vx - 10 * k, vy); c.lineTo(vx + 10 * k, vy); c.lineTo(vx + roadW * 1.25, H); c.lineTo(vx - roadW * 1.25, H); c.closePath(); c.fill();
  const lanes = v.lanes || 4; c.strokeStyle = 'rgba(255,255,255,.85)';
  for (let q = 1; q < lanes; q++) { const f = q / lanes - .5, yel = era !== 'today' && q === lanes / 2; c.strokeStyle = yel || (era === 'today' && q === lanes / 2) ? 'rgba(242,190,60,.95)' : 'rgba(255,255,255,.8)';
    for (let d = 0; d < 14; d++) { const z0 = fr(d / 14 + t * .35), z1 = z0 + .03; if (z1 > 1) continue; const y0 = vy + (H - vy) * z0 * z0, y1 = vy + (H - vy) * z1 * z1, x0 = vx + f * 2 * roadW * 1.25 * z0 * z0, x1 = vx + f * 2 * roadW * 1.25 * z1 * z1; c.lineWidth = Math.max(1, 8 * k * z0 * z0); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } }
  // traffic
  if (!v.quiet) for (let q = 0; q < (lanes >= 6 ? 14 : 7); q++) { const lane = q % lanes, f = (lane + .5) / lanes - .5, dirIn = f < 0, z = fr(q * .137 + t * (dirIn ? .08 : -.05) + 10), zz = z * z, x = vx + f * 2 * roadW * 1.25 * zz, y = vy + (H - vy) * zz; car(c, x, y, Math.max(.05, 1.7 * zz) * k, ['#c0392b', '#e8e8e8', '#2f5d8a', '#222', '#9aa3ad', '#d4a21c'][q % 6], lit, era); }
  if (era === 'today') for (let q = 0; q < 10; q++) { const z = fr(q / 10 + t * .35), zz = z * z, side = q % 2 ? 1 : -1, x = vx + side * (roadW * 1.32 * zz + 6), y = vy + (H - vy) * zz; c.fillStyle = '#6b7079'; c.fillRect(x - 2 * k * zz, y - 260 * k * zz, Math.max(1, 5 * k * zz), 260 * k * zz); if (lit) { c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.arc(x, y - 260 * k * zz, Math.max(1, 9 * k * zz), 0, 7); c.fill(); } }
  if (tod === 'dusk' || tod === 'night') { c.fillStyle = tod === 'night' ? 'rgba(4,8,18,.25)' : 'rgba(40,20,40,.12)'; c.fillRect(0, 0, W, H); }
  M.text(c, 'Illustration', WIDE ? W - 60 : W - 140, WIDE ? 120 : 300, { size: 22 * SC, weight: 500, align: 'right', color: '#dfe7f2', alpha: .7, shadow: false });
}

// ---------- diverging diamond interchange (schematic, top-down) ----------
function ddiScene(c, t, v, dur, hook) {
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1d2a22'); bg.addColorStop(1, '#14201a'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  const cx = WIDE ? W * .5 : CX, cy = WIDE ? H * .56 : H * .56, u = (WIDE ? 1.0 : .95) * SC, rot = hook ? 0 : 0;
  const draw = THUMB || v.cross || hook ? 1 : M.seg(t, .2, 2.2, 'inOutCubic');
  c.save(); c.translate(cx, cy); const zoom = 1 + .05 * M.seg(t, 0, dur, 'linear') + (hook ? .12 * (1 - M.seg(t, 0, 2, 'outCubic')) : 0); c.scale(zoom, zoom);
  const Lh = (WIDE ? 860 : 560) * u, Lv = (WIDE ? 520 : 880) * u, d = 34 * u, cxo = (WIDE ? 220 : 170) * u, e = (WIDE ? 90 : 70) * u;
  // Macleod Trail (vertical, below the bridge)
  c.fillStyle = '#3b3d40'; c.fillRect(-120 * u, -Lv, 240 * u, 2 * Lv); c.strokeStyle = 'rgba(242,190,60,.9)'; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(-6 * u, -Lv); c.lineTo(-6 * u, Lv); c.moveTo(6 * u, -Lv); c.lineTo(6 * u, Lv); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.setLineDash([18 * u, 18 * u]); c.lineWidth = 3 * u; [-60, 60].forEach(xx => { c.beginPath(); c.moveTo(xx * u, -Lv); c.lineTo(xx * u, Lv); c.stroke(); }); c.setLineDash([]);
  // ramps (diamond)
  const ramp = (sx, sy, ex, ey, p) => { c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, sy, M.lerp(sx, ex, p), M.lerp(sy, ey, p)); c.stroke(); };
  c.strokeStyle = '#4a4c50'; c.lineWidth = 36 * u; c.lineCap = 'round'; [[-cxo - 30 * u, -d * 1.6, -110 * u, -Lv * .75], [-cxo - 30 * u, d * 1.6, -110 * u, Lv * .75], [cxo + 30 * u, -d * 1.6, 110 * u, -Lv * .75], [cxo + 30 * u, d * 1.6, 110 * u, Lv * .75]].forEach(([a, b, ex, ey]) => ramp(a, b, ex, ey, draw));
  // 162 Avenue (horizontal, on the bridge) with the crossovers
  c.fillStyle = '#55585c'; c.fillRect(-Lh, -d * 2.2, 2 * Lh * draw, d * 4.4); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-150 * u, d * 2.2, 300 * u, 16 * u); c.strokeStyle = '#c9c9c9'; c.lineWidth = 3 * u; c.strokeRect(-150 * u, -d * 2.2, 300 * u, d * 4.4);
  const EB = [[-Lh, d], [-cxo - e, d], [-cxo + e, -d], [cxo - e, -d], [cxo + e, d], [Lh, d]], WB = EB.map(([x, y]) => [-x, -y]);
  const pathLen = P => { let s = 0; for (let j = 1; j < P.length; j++) s += Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); return s; };
  const at = (P, f) => { let w = f * pathLen(P); for (let j = 1; j < P.length; j++) { const L = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); if (w <= L) return [M.lerp(P[j - 1][0], P[j][0], w / L), M.lerp(P[j - 1][1], P[j][1], w / L), Math.atan2(P[j][1] - P[j - 1][1], P[j][0] - P[j - 1][0])]; w -= L; } const n = P.length - 1; return [P[n][0], P[n][1], 0]; };
  const strokeP = (P, col, lw, frac) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); const N = 80; for (let q = 0; q <= N * frac; q++) { const p = at(P, q / N); q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); };
  const hl = v.cross || hook ? .7 + .3 * Math.sin(t * 4) : 1;
  strokeP(EB, `rgba(242,182,50,${.9 * hl})`, 8 * u, draw); strokeP(WB, `rgba(120,190,255,${.9 * hl})`, 8 * u, draw);
  // traffic
  if (draw > .95) { for (let q = 0; q < 7; q++) { [[EB, '#f2b632', 0], [WB, '#78beff', .5]].forEach(([P, col, off]) => { const p = at(P, fr(q / 7 + t * .09 + off)); c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.fillStyle = col; M.rr(c, -18 * u, -10 * u, 36 * u, 20 * u, 5 * u); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(6 * u, -7 * u, 8 * u, 14 * u); c.restore(); }); } }
  if (v.turn) { const f = fr(t / 2.8), A0 = [cxo - e, -d], C0 = [cxo + 120 * u, -d * 2], E0 = [110 * u, -Lv * .6]; let p;
    if (f < .55) { const EBh = EB.slice(0, 4).concat([A0]); p = at(EBh, f / .55); } else { const w = (f - .55) / .45, bx = (1 - w) ** 2 * A0[0] + 2 * (1 - w) * w * C0[0] + w * w * E0[0], byy = (1 - w) ** 2 * A0[1] + 2 * (1 - w) * w * C0[1] + w * w * E0[1], dx = 2 * (1 - w) * (C0[0] - A0[0]) + 2 * w * (E0[0] - C0[0]), dy = 2 * (1 - w) * (C0[1] - A0[1]) + 2 * w * (E0[1] - C0[1]); p = [bx, byy, Math.atan2(dy, dx)]; }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4 * u; c.setLineDash([10 * u, 8 * u]); c.beginPath(); c.moveTo(A0[0], A0[1]); c.quadraticCurveTo(C0[0], C0[1], E0[0], E0[1]); c.stroke(); c.setLineDash([]);
    c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.fillStyle = '#ffffff'; M.rr(c, -22 * u, -12 * u, 44 * u, 24 * u, 6 * u); c.fill(); c.restore(); }
  c.restore();
  // labels (screen space)
  const lab = (s, x, y, o = {}) => M.text(c, s, x, y, Object.assign({ size: (WIDE ? 32 : 36) * SC, weight: 800, align: 'center', base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' }, o));
  lab('MACLEOD TRAIL', cx + (WIDE ? 190 : 170) * SC, cy + (WIDE ? 300 : 330) * SC, { color: GOLD, align: 'left' });
  lab('162 AVENUE', cx - (WIDE ? 640 : 330) * SC, cy - (WIDE ? 95 : 110) * SC);
  if (v.cross || hook) { const a = THUMB ? 1 : M.seg(t, .6, 1); lab('← LEFT SIDE →', cx, cy - (WIDE ? 120 : 150) * SC, { color: ORANGE, size: (WIDE ? 36 : 44) * SC, alpha: a }); }
  M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}

// ---------- overrides of shared scene pieces for this episode ----------
function chapterCard(c, t, v, dur, i) {
  trailScene(c, t, { tod: 'dawn' }, dur, i); c.fillStyle = 'rgba(6,14,28,.42)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .2, .8, 'outCubic'), y = WIDE ? H * .16 : 420; c.save(); c.globalAlpha = a;
  M.text(c, 'CALGARY INSIGHT ORIGINS', CX, y, { size: (WIDE ? 40 : 46) * SC, weight: 700, align: 'center', color: ORANGE, tracking: .14 });
  M.text(c, 'Macleod Trail', CX, y + 70 * SC, { size: (WIDE ? 130 : 120) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1600 : 860 });
  M.chip(c, `PART 1 OF 4 · ${CH_TITLES[1].toUpperCase()}`, CX, y + (WIDE ? 330 : 420) * SC, { align: 'center', size: (WIDE ? 36 : 40) * SC }); c.restore();
}
function macBg(c, t, bg, dur, i) {
  if (bg === 'oxen') trailScene(c, t, { tod: 'dusk', oxen: true }, dur, i);
  else if (bg === 'coach') trailScene(c, t, { tod: 'day', coach: true }, dur, i);
  else if (bg === 'cabin') trailScene(c, t, { tod: 'day', cabin: true, rail: true }, dur, i);
  else if (bg === 'marker') trailScene(c, t, { tod: 'dusk', marker: true }, dur, i);
  else if (bg === 'fort') trailScene(c, t, { tod: 'dawn', fort: true, river: true }, dur, i);
  else if (bg === 'stop') trailScene(c, t, { tod: 'dusk', stop: true }, dur, i);
  else if (bg === 'homestead') trailScene(c, t, { tod: 'dawn', cabin: true }, dur, i);
  else if (bg === 'ddi') ddiScene(c, t, { cross: true }, dur);
  else trailScene(c, t, { tod: 'dusk' }, dur, i);
}
function qBackground(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); }
function fullFilmScene(c, t, v, dur, i) {
  trailScene(c, t, { tod: 'dusk', oxen: true }, dur, i); c.fillStyle = 'rgba(6,14,28,.7)'; c.fillRect(0, 0, W, H);
  const a = M.seg(t, .1, .5, 'outCubic'); c.save(); c.globalAlpha = a; const y = WIDE ? H * .3 : 520;
  M.chip(c, `PART ${PART} OF 4 · ${CH_TITLES[PART].toUpperCase()}`, CX, y - 80 * SC, { align: 'center', size: (WIDE ? 36 : 48) * SC });
  M.text(c, '▶ The full film', CX, y + 20 * SC, { size: (WIDE ? 110 : 116) * SC, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1500 : 860 });
  M.text(c, 'on our YouTube channel', CX, y + (WIDE ? 160 : 170) * SC, { size: (WIDE ? 56 : 60) * SC, weight: 700, align: 'center', color: GOLD, maxW: WIDE ? 1500 : 860 });
  if (PART < 4) M.text(c, `Next: Part ${PART + 1} · ${CH_TITLES[PART + 1]}`, CX, y + (WIDE ? 260 : 290) * SC, { size: (WIDE ? 44 : 50) * SC, weight: 600, align: 'center', color: '#dfe7f2', maxW: WIDE ? 1500 : 860 });
  c.restore();
}
function macStats(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H); stats(c, t, v, dur); srcLine(c, v.src); }
function macName(c, t, v, dur, i) { macBg(c, t, v.bg, dur, i); nameScene(c, t, Object.assign({}, v, { bg: 'none-drawn' }), dur, i); if (v.src) srcLine(c, v.src); }
function macDoc(c, t, v, dur, i) { trailScene(c, t * .2, { tod: 'dusk', coach: v.title.indexOf('Register') >= 0, halted: true, stop: v.title.indexOf('Register') >= 0, rail: v.title.indexOf('Gazette') >= 0 }, dur, i); c.fillStyle = 'rgba(6,14,28,.62)'; c.fillRect(0, 0, W, H); docCard(c, t, v); }
function macHookBg(c, t, v, dur, i) {
  if (v.bg === 'coach') { landscape(c, t, { tod: 'day' }, dur, i); const k = (WIDE ? 1.15 : 1.0) * SC, hz = H * (WIDE ? .56 : .5), by = hz + H * .16 + H * (WIDE ? .07 : .05); const u = THUMB ? .5 : M.seg(t, 0, dur, 'linear'); stagecoach(c, M.lerp(W * .78, W * .5, u), by + 60 * k + u * 60 * k, (1.0 + .5 * u) * k, t, '#22190f', -1, false); M.weather(c, 'dust', t, W, H, { count: 120 }); }
  else if (v.bg === 'sign') { stripScene(c, t, { tod: 'day', lanes: 2, era: 'today', quiet: true }, dur, i); streetSign(c, W * .5, H * (WIDE ? .52 : .6), (WIDE ? 1.05 : 1.1) * SC, ['MACLEOD TRAIL', 'ORR STREET', 'SPILLER ROAD'], THUMB ? 9 : t * 1.4 + .3, 3.2, true); }
  else if (v.bg === 'ddi') ddiScene(c, t, { cross: true }, dur, true);
}
