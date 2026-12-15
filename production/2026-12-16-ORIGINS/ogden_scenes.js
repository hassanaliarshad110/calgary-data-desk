
// ======================= Ep "The Ogden Shops" scenes =======================
// pins and map views (metres, north up; centres of today's City of Calgary community outlines)
Object.assign(PINS, { shops: commCentre('OGDEN SHOPS'), downtown: [0, 0], ogden: commCentre('OGDEN') });
Object.assign(PIN_LABEL, { shops: 'Ogden Shops', downtown: 'Downtown', ogden: 'Ogden' });
Object.assign(VIEWS, {
  shopsHook: { c: [3300, -3900], cv: [3600, -4300], z: 1.25, zv: 1.15 },
  wideDS: { c: [2500, -2700], cv: [2600, -2900], z: 1.25, zv: 1.05 },
  ogdenClose: { c: [4500, -5600], cv: [4500, -5650], z: 2.4, zv: 2.0 },
});
const BRICK = '#8a3b2a', BRICK_D = '#6e2c1f', ROOF = '#3e3330', MAROON = '#6b1f1f', NAVAL = '#7d8792', NAVAL_D = '#59626c';

// ---------- buildings and machines (stylised, not to scale) ----------
// the long brick locomotive shop: x = left edge; returns geometry for doors etc.
function shopDraw(c, x, fy, k, t, o = {}) {
  const bays = o.long ? 22 : 14, bw = 58 * k, w = bays * bw, h = 150 * k, lit = o.lit, dark = o.dark || 0;
  // powerhouse + chimney on the left
  const px = x - 150 * k; c.fillStyle = BRICK_D; c.fillRect(px, fy - 110 * k, 130 * k, 110 * k);
  c.fillStyle = ROOF; c.beginPath(); c.moveTo(px - 8 * k, fy - 110 * k); c.lineTo(px + 65 * k, fy - 140 * k); c.lineTo(px + 138 * k, fy - 110 * k); c.fill();
  const chx = px + 30 * k, chH = (o.chimneyH || 380) * k; c.fillStyle = '#b9b2a6'; c.beginPath(); c.moveTo(chx - 16 * k, fy - 100 * k); c.lineTo(chx - 11 * k, fy - chH); c.lineTo(chx + 11 * k, fy - chH); c.lineTo(chx + 16 * k, fy - 100 * k); c.fill();
  c.fillStyle = '#8f887d'; c.fillRect(chx - 13 * k, fy - chH, 26 * k, 10 * k);
  if (!o.cold) for (let j = 0; j < 10; j++) { const q = fr(t * .18 + j / 10); c.fillStyle = `rgba(${lit ? '120,120,130' : '225,225,228'},${.42 * (1 - q)})`; c.beginPath(); c.arc(chx + q * 260 * k + Math.sin(q * 6 + j) * 12 * k, fy - chH - 10 * k - q * 200 * k, (16 + q * 60) * k, 0, 7); c.fill(); }
  // main hall: brick walls, clerestory roof
  c.fillStyle = BRICK; c.fillRect(x, fy - h, w, h);
  c.fillStyle = ROOF; c.beginPath(); c.moveTo(x - 10 * k, fy - h); c.lineTo(x + w * .08, fy - h - 46 * k); c.lineTo(x + w * .92, fy - h - 46 * k); c.lineTo(x + w + 10 * k, fy - h); c.fill();
  c.fillStyle = '#5a4a44'; c.fillRect(x + w * .1, fy - h - 66 * k, w * .8, 20 * k); c.fillStyle = lit ? 'rgba(255,210,130,.85)' : 'rgba(190,210,225,.6)'; for (let j = 0; j < bays * 2; j++) c.fillRect(x + w * .1 + 6 * k + j * (w * .8 - 12 * k) / (bays * 2), fy - h - 62 * k, (w * .8) / (bays * 2) - 6 * k, 12 * k);
  // tall arched windows, one per bay; dark = fraction of bays gone dark (from the right)
  for (let j = 0; j < bays; j++) { const wx = x + j * bw + bw * .2, ww = bw * .6, wy = fy - h + 26 * k, wh = h * .62, off = j >= bays * (1 - dark);
    c.fillStyle = off ? '#1d1714' : lit ? `rgba(255,${200 + (j % 3) * 12},120,.95)` : 'rgba(170,195,215,.75)'; c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + ww / 2); c.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); c.lineTo(wx + ww, wy + wh); c.fill();
    c.strokeStyle = 'rgba(60,30,20,.7)'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * .55); c.lineTo(wx + ww, wy + wh * .55); c.stroke();
    c.fillStyle = BRICK_D; c.fillRect(x + j * bw - 3 * k, fy - h, 6 * k, h); }
  c.fillStyle = '#d8cdb8'; c.fillRect(x, fy - h, w, 6 * k);
  // big door at the right end (open = 0..1)
  const dx = x + w - 120 * k, dw = 96 * k, dh = 110 * k, open = o.door == null ? 1 : o.door;
  c.fillStyle = lit ? 'rgba(255,190,100,.9)' : '#2a1f1a'; c.fillRect(dx, fy - dh, dw, dh);
  c.fillStyle = '#4a2a20'; c.fillRect(dx, fy - dh, dw / 2 * (1 - open), dh); c.fillRect(dx + dw - dw / 2 * (1 - open), fy - dh, dw / 2 * (1 - open), dh);
  // water tower on the right
  if (!o.noTower) { const tx = x + w + 90 * k; c.strokeStyle = '#3a2c24'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(tx - 30 * k, fy); c.lineTo(tx - 22 * k, fy - 150 * k); c.moveTo(tx + 30 * k, fy); c.lineTo(tx + 22 * k, fy - 150 * k); c.stroke(); c.fillStyle = '#5a4636'; c.fillRect(tx - 40 * k, fy - 210 * k, 80 * k, 62 * k); c.beginPath(); c.moveTo(tx - 46 * k, fy - 210 * k); c.lineTo(tx, fy - 236 * k); c.lineTo(tx + 46 * k, fy - 210 * k); c.fill(); }
  // rails in front
  c.strokeStyle = '#2b2520'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(-W, fy + 10 * k); c.lineTo(W * 2, fy + 10 * k); c.moveTo(-W, fy + 24 * k); c.lineTo(W * 2, fy + 24 * k); c.stroke();
  return { door: [dx + dw / 2, fy], w, x, h };
}
// steel frame going up: prog 0..1 = share of bays standing; grows a little over the scene
function steelDraw(c, x, fy, k, prog) {
  const bays = 18, bw = 58 * k, h = 150 * k; c.strokeStyle = '#3b3f46'; c.lineWidth = 6 * k;
  for (let j = 0; j <= bays; j++) { const g = clamp01(prog * bays - j + 1); if (g <= 0) break; const xx = x + j * bw; c.beginPath(); c.moveTo(xx, fy); c.lineTo(xx, fy - h * g); c.stroke();
    if (g >= 1 && j > 0) { c.lineWidth = 4 * k; c.beginPath(); c.moveTo(xx - bw, fy - h); c.lineTo(xx - bw / 2, fy - h - 40 * k); c.lineTo(xx, fy - h); c.moveTo(xx - bw, fy - h); c.lineTo(xx, fy - h * .5); c.stroke(); c.lineWidth = 6 * k; } }
}
function derrick(c, x, fy, k, t) { c.strokeStyle = '#2a2520'; c.lineWidth = 7 * k; c.beginPath(); c.moveTo(x, fy); c.lineTo(x, fy - 300 * k); c.stroke();
  const a = -.9 + Math.sin(t * .6) * .25, bx = x + Math.cos(a) * 280 * k, by = fy - 300 * k + Math.sin(a) * 280 * k * .6; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(x, fy - 40 * k); c.lineTo(bx, by); c.stroke();
  c.lineWidth = 2 * k; c.beginPath(); c.moveTo(x, fy - 300 * k); c.lineTo(bx, by); c.moveTo(bx, by); c.lineTo(bx, by + 120 * k); c.stroke(); c.fillStyle = '#3b3f46'; c.fillRect(bx - 50 * k, by + 120 * k, 100 * k, 10 * k); }
function locoDraw(c, x, y, k, t, o = {}) { // steam locomotive, facing left (-x)
  c.save(); c.translate(x, y); c.scale(k * (o.dir || 1), k); const col = o.col || '#151515';
  c.fillStyle = col; c.fillRect(-150, -70, 190, 46); c.beginPath(); c.arc(-150, -47, 23, Math.PI / 2, Math.PI * 1.5); c.fill();   // boiler
  c.fillRect(40, -110, 70, 86); c.fillStyle = '#2b2b2b'; c.fillRect(30, -118, 90, 10);                                         // cab
  c.fillStyle = o.lit ? 'rgba(255,190,100,.9)' : '#555'; c.fillRect(56, -100, 36, 26);
  c.fillStyle = col; c.fillRect(-140, -108, 22, 40); c.fillRect(-146, -112, 34, 8); c.beginPath(); c.arc(-60, -72, 14, Math.PI, 0); c.fill();   // stack, dome
  c.fillRect(120, -66, 110, 42);                                                                                             // tender
  c.beginPath(); c.moveTo(-170, -24); c.lineTo(-196, 0); c.lineTo(-160, 0); c.fill();                                       // pilot
  const sp = o.moving ? t * 6 : 0; c.fillStyle = '#0a0a0a'; [-110, -60, -10].forEach(wx => { c.beginPath(); c.arc(wx, -14, 22, 0, 7); c.fill(); c.strokeStyle = '#777'; c.lineWidth = 3; c.beginPath(); c.moveTo(wx, -14); c.lineTo(wx + Math.cos(sp) * 18, -14 + Math.sin(sp) * 18); c.stroke(); });
  [140, 175, 210].forEach(wx => { c.beginPath(); c.arc(wx, -12, 12, 0, 7); c.fill(); });
  c.strokeStyle = '#888'; c.lineWidth = 4; c.beginPath(); c.moveTo(-110 + Math.cos(sp) * 12, -14 + Math.sin(sp) * 12); c.lineTo(-10 + Math.cos(sp) * 12, -14 + Math.sin(sp) * 12); c.stroke();
  c.restore();
  if (o.steam !== false) for (let j = 0; j < 8; j++) { const q = fr(t * .9 + j / 8); c.fillStyle = `rgba(235,235,238,${.5 * (1 - q)})`; c.beginPath(); c.arc(x - 129 * k * (o.dir || 1) + q * 140 * k * (o.dir || 1), y - (114 + q * 140) * k, (14 + q * 46) * k, 0, 7); c.fill(); }
}
function dieselDraw(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = MAROON; M.rr(c, -170, -96, 340, 72, 8); c.fill(); c.fillStyle = '#9aa0a6'; c.fillRect(-170, -60, 340, 12);
  c.fillStyle = MAROON; c.beginPath(); c.moveTo(-170, -96); c.lineTo(-200, -70); c.lineTo(-200, -24); c.lineTo(-170, -24); c.fill(); c.fillStyle = '#cfe0ea'; c.fillRect(-186, -88, 24, 18);
  c.fillStyle = '#111'; [-130, -90, 90, 130].forEach(wx => { c.beginPath(); c.arc(wx, -14, 14, 0, 7); c.fill(); }); c.fillRect(-170, -26, 340, 6); c.restore(); }
function bunkDraw(c, x, fy, k, lit, t) { for (let j = 0; j < 4; j++) { const bx = x + j * 170 * k; c.fillStyle = '#6d5a44'; c.fillRect(bx, fy - 50 * k, 150 * k, 50 * k); c.fillStyle = '#4d3f30'; c.beginPath(); c.moveTo(bx - 6 * k, fy - 50 * k); c.lineTo(bx + 75 * k, fy - 74 * k); c.lineTo(bx + 156 * k, fy - 50 * k); c.fill();
    c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#2a2018'; for (let w = 0; w < 4; w++) c.fillRect(bx + 14 * k + w * 34 * k, fy - 38 * k, 16 * k, 14 * k); }
  const mx = x - 260 * k; c.fillStyle = '#7a6650'; c.fillRect(mx, fy - 64 * k, 220 * k, 64 * k); c.fillStyle = '#4d3f30'; c.fillRect(mx - 8 * k, fy - 72 * k, 236 * k, 10 * k); c.fillRect(mx + 170 * k, fy - 110 * k, 14 * k, 40 * k);
  c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#2a2018'; for (let w = 0; w < 5; w++) c.fillRect(mx + 16 * k + w * 40 * k, fy - 48 * k, 20 * k, 18 * k);
  for (let j = 0; j < 6; j++) { const q = fr(t * .4 + j / 6); c.fillStyle = `rgba(200,200,205,${.4 * (1 - q)})`; c.beginPath(); c.arc(mx + 177 * k + q * 60 * k, fy - 116 * k - q * 90 * k, (8 + q * 26) * k, 0, 7); c.fill(); } }
function hotelDraw(c, x, fy, k, t, o = {}) { // three-storey red-brick hotel with verandas (x = centre)
  const w = 340 * k, h = 190 * k, x0 = x - w / 2; c.fillStyle = BRICK; c.fillRect(x0, fy - h, w, h); c.fillStyle = '#d9ccb4'; c.fillRect(x0 - 6 * k, fy - h - 12 * k, w + 12 * k, 14 * k); c.fillRect(x0, fy - h * .66, w, 4 * k); c.fillRect(x0, fy - h * .33, w, 4 * k);
  for (let fl = 0; fl < 3; fl++) for (let j = 0; j < 8; j++) { const on = o.lightOn != null ? clamp01(o.lightOn * 24 - (fl * 8 + j)) : (o.lit ? 1 : 0); const wx = x0 + 18 * k + j * 40 * k, wy = fy - h + 22 * k + fl * 62 * k;
      c.fillStyle = on > .5 ? 'rgba(255,205,120,.95)' : 'rgba(160,185,205,.75)'; c.fillRect(wx, wy, 20 * k, 34 * k); c.fillStyle = '#d9ccb4'; c.fillRect(wx - 3 * k, wy - 5 * k, 26 * k, 5 * k); }
  // two-level front veranda
  c.fillStyle = '#efe6d2'; for (let lv = 0; lv < 2; lv++) { const vy = fy - lv * 62 * k; c.fillRect(x0 + 30 * k, vy - 6 * k, w - 60 * k, 6 * k); for (let j = 0; j < 9; j++) c.fillRect(x0 + 36 * k + j * (w - 72 * k) / 8, vy - 58 * k, 5 * k, 52 * k); c.fillRect(x0 + 26 * k, vy - 62 * k, w - 52 * k, 6 * k); }
  // flagpole on the roof
  const fx = x + w * .3; c.fillStyle = '#3a2c24'; c.fillRect(fx, fy - h - 110 * k, 4 * k, 100 * k);
  if (o.redcross) { const up = o.raise == null ? 1 : o.raise, yy = fy - h - 14 * k - up * 90 * k; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(fx + 4 * k, yy - 40 * k); for (let q = 0; q <= 6; q++) c.lineTo(fx + 4 * k + q * 11 * k, yy - 40 * k + Math.sin(t * 5 + q) * 3 * k); for (let q = 6; q >= 0; q--) c.lineTo(fx + 4 * k + q * 11 * k, yy + Math.sin(t * 5 + q) * 3 * k); c.fill();
    c.fillStyle = RED; c.fillRect(fx + 30 * k, yy - 34 * k, 10 * k, 30 * k); c.fillRect(fx + 20 * k, yy - 24 * k, 30 * k, 10 * k); }
  if (o.sign) { M.rr(c, x - 110 * k, fy - h + 4 * k, 220 * k, 30 * k, 4); c.fillStyle = '#1c2a3a'; c.fill(); }
}
function cottages(c, x0, fy, k, n, ink, lit) { for (let j = 0; j < n; j++) { const x = x0 + j * 150 * k, s = k * (.55 + (j % 3) * .06); cabin(c, x, fy - (j % 2) * 6 * k, s, ['#7a6a58', '#6a5a4a', '#8a7a64'][j % 3], lit); } }
function laundryDraw(c, x, fy, k, lit, t) { const w = 230 * k, h = 130 * k; c.fillStyle = '#7e3a28'; c.fillRect(x, fy - h, w, h); c.fillStyle = '#d9ccb4'; c.fillRect(x - 4 * k, fy - h - 10 * k, w + 8 * k, 12 * k);
  c.fillStyle = lit ? 'rgba(255,205,120,.95)' : '#9fb0c8'; c.fillRect(x + 20 * k, fy - 56 * k, 110 * k, 46 * k); c.fillStyle = '#2a1a14'; c.fillRect(x + 150 * k, fy - 58 * k, 34 * k, 58 * k);
  c.fillStyle = lit ? 'rgba(255,205,120,.8)' : '#9fb0c8'; for (let j = 0; j < 4; j++) c.fillRect(x + 20 * k + j * 52 * k, fy - h + 22 * k, 24 * k, 32 * k);
  // washing line out back
  const lx = x + w + 30 * k; c.strokeStyle = '#3a2c24'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(lx, fy); c.lineTo(lx, fy - 90 * k); c.moveTo(lx + 200 * k, fy); c.lineTo(lx + 200 * k, fy - 90 * k); c.moveTo(lx, fy - 84 * k); c.quadraticCurveTo(lx + 100 * k, fy - 70 * k, lx + 200 * k, fy - 84 * k); c.stroke();
  ['#f3ead7', '#c9d6e3', '#f3ead7', '#e8dcc0', '#c9d6e3'].forEach((col, j) => { const sx = lx + 20 * k + j * 36 * k, sw = Math.sin(t * 3 + j) * 4 * k; c.fillStyle = col; c.fillRect(sx + sw, fy - 80 * k + j % 2 * 2 * k, 24 * k, 30 * k); }); }
function navalGun(c, x, y, k, t, o = {}) { // pedestal-mounted naval gun with shield; o.turn = -1..1 (fake orbit)
  const tn = o.turn == null ? 1 : o.turn; c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = NAVAL_D; c.beginPath(); c.moveTo(-50, 0); c.lineTo(-30, -70); c.lineTo(30, -70); c.lineTo(50, 0); c.fill(); c.fillRect(-70, -6, 140, 10);       // pedestal
  c.fillStyle = NAVAL; c.fillRect(-46, -110, 92, 44);                                                                                                  // cradle
  c.save(); c.translate(0, -92); c.rotate(-.12); c.fillStyle = NAVAL_D; c.fillRect(-40, -12, (200 + 60 * Math.abs(tn)) * Math.sign(tn || 1), 24); c.fillStyle = NAVAL; c.fillRect((200 + 60 * Math.abs(tn)) * Math.sign(tn || 1) - (tn < 0 ? -14 : 14), -16, 14 * Math.sign(tn || 1), 32); c.restore();   // barrel
  c.fillStyle = NAVAL; c.beginPath(); c.moveTo(-60 * tn, -160); c.lineTo(40 * tn, -150); c.lineTo(50 * tn, -66); c.lineTo(-56 * tn, -66); c.closePath(); c.fill();           // shield
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-56 * tn, -158, 12 * tn, 90); c.restore(); }
function flatcar(c, x, y, k) { c.fillStyle = '#2b2520'; c.fillRect(x - 220 * k, y - 34 * k, 440 * k, 16 * k); c.fillStyle = '#111'; [-180, -140, 140, 180].forEach(d => { c.beginPath(); c.arc(x + d * k, y - 10 * k, 12 * k, 0, 7); c.fill(); }); }
function hqDraw(c, x, fy, k, t, lit) { const w = 1300 * k, h = 120 * k, x0 = x - w / 2; c.fillStyle = BRICK; c.fillRect(x0, fy - h * .45, w, h * .45);
  const g = c.createLinearGradient(0, fy - h, 0, fy - h * .45); g.addColorStop(0, lit ? 'rgba(255,214,150,.95)' : 'rgba(150,190,220,.95)'); g.addColorStop(1, lit ? 'rgba(255,190,120,.85)' : 'rgba(100,140,175,.95)'); c.fillStyle = g; c.fillRect(x0, fy - h, w, h * .55);
  c.strokeStyle = 'rgba(40,50,60,.6)'; c.lineWidth = 2 * k; for (let j = 0; j <= 40; j++) { c.beginPath(); c.moveTo(x0 + j * w / 40, fy - h); c.lineTo(x0 + j * w / 40, fy - h * .45); c.stroke(); }
  c.fillStyle = '#2f3338'; c.fillRect(x0 - 10 * k, fy - h - 12 * k, w + 20 * k, 14 * k); c.fillStyle = BRICK_D; for (let j = 0; j < 20; j++) c.fillRect(x0 + j * w / 20, fy - h * .45, 5 * k, h * .45); }
function city4(c, t, gy, k) { const r = M.rng(4); for (let j = 0; j < 14; j++) { const bw = (70 + r() * 90) * k, bh = (200 + r() * 420) * k, bx = j * W / 13 - 40 * k; c.fillStyle = '#141b26'; c.fillRect(bx, gy - bh, bw, bh); windowGrid(c, bx + 6 * k, gy - bh + 10 * k, bw - 12 * k, bh - 20 * k, 4, Math.floor(bh / (24 * k)), .5, 30 + j); } }

// everything that sits on the painted prairie for this episode
function ogdenLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  const k = S0 * (WIDE ? .95 : .8), tod = v.tod || 'day', lit = tod === 'dusk' || tod === 'night', fy = gy + H * (WIDE ? .07 : .05), p = clamp01(t / Math.max(1, dur));
  if (v.stakes) { for (let j = 0; j < 7; j++) { const x = W * (.12 + j * .13) - drift, y = fy + (j % 2) * 10 * k; c.fillStyle = '#c9a66b'; c.fillRect(x, y - 60 * k, 6 * k, 60 * k); c.fillStyle = RED; c.beginPath(); c.moveTo(x + 6 * k, y - 60 * k); c.lineTo(x + 30 * k, y - 52 * k); c.lineTo(x + 6 * k, y - 44 * k); c.fill(); }
    c.strokeStyle = 'rgba(240,230,200,.6)'; c.setLineDash([10 * k, 8 * k]); c.lineWidth = 2 * k; c.beginPath(); c.moveTo(W * .12 - drift, fy - 30 * k); c.lineTo(W * .9 - drift, fy - 20 * k); c.stroke(); c.setLineDash([]);
    const sx = W * (WIDE ? .6 : .55) - drift, dig = Math.abs(Math.sin(t * 2.2)); c.fillStyle = '#5a4026'; c.beginPath(); c.ellipse(sx + 40 * k, fy + 30 * k, 90 * k, 26 * k, 0, Math.PI, 0); c.fill(); c.save(); c.translate(sx, fy + 20 * k); c.rotate(-.5 + dig * .4); c.fillStyle = '#3a2c1e'; c.fillRect(-4 * k, -150 * k, 8 * k, 140 * k); c.fillStyle = '#8f9aa5'; c.fillRect(-16 * k, -14 * k, 32 * k, 30 * k); c.restore(); }
  const SX = W * (WIDE ? .16 : -.05) - drift * .6;
  if (v.steel != null && !v.shops) { const prog = Math.min(1, v.steel + p * .25); steelDraw(c, SX, fy, k, prog); if (v.crane) derrick(c, SX + 18 * 58 * k * prog + 80 * k, fy, k, t); }
  if (v.bunk) bunkDraw(c, W * (WIDE ? .5 : .45) - drift * .8, fy + 40 * k, k * 1.1, lit, t);
  let sh = null;
  if (v.shops) { const far = v.far ? .55 : 1, kk = k * far, sx = v.long ? W * .05 - p * W * (WIDE ? .35 : .9) : (v.far ? W * (WIDE ? .55 : .45) : SX), ffy = v.far ? fy - 30 * k : fy;
    let door = 1; if (v.closing) door = 1 - M.seg(t, dur * .55, dur * .9); if (v.refit || v.gun) door = 1;
    sh = shopDraw(c, sx, ffy, kk, t, { long: v.long, lit, dark: v.closing ? M.seg(t, .5, dur * .55) : (v.cold ? .8 : 0), door, cold: v.cold, chimneyH: v.chimneyUp ? 420 : 380 });
    if (v.loco === 'in') { const u = M.seg(t, 0, Math.min(dur * .9, 4.5), 'outCubic'); locoDraw(c, M.lerp(W * 1.15, sh.door[0] + 160 * kk, u), sh.door[1] + 8 * kk, kk * 1.1, t, { moving: u < 1, lit }); }
    if (v.loco === 'out') { const u = M.seg(t, .2, dur, 'inCubic'); if (v.diesel) dieselDraw(c, M.lerp(sh.door[0] + 120 * kk, W * 1.3, u), sh.door[1] + 8 * kk, kk * 1.1); else locoDraw(c, M.lerp(sh.door[0], W * 1.3, u), sh.door[1] + 8 * kk, kk * 1.1, t, { moving: true, dir: -1 }); }
    if (v.refit) { const u = M.seg(t, .2, dur, 'linear'); for (let j = 0; j < 3; j++) { const x = M.lerp(W * 1.1, sh.door[0] + (40 + j * 120) * kk, clamp01(u * 1.6 - j * .3)); c.fillStyle = NAVAL_D; c.fillRect(x, sh.door[1] - 40 * kk, 200 * kk, 16 * kk); c.fillStyle = '#2b2520'; c.fillRect(x + 20 * kk, sh.door[1] - 24 * kk, 160 * kk, 10 * kk); } }
    if (v.sparks || v.refit) for (let j = 0; j < 26; j++) { const q = fr(t * 1.7 + j / 26), a = j * 2.4; c.fillStyle = `rgba(255,${180 + (j % 4) * 15},90,${1 - q})`; c.fillRect(sh.door[0] + Math.cos(a) * q * 90 * kk, sh.door[1] - 60 * kk + Math.sin(a) * q * 60 * kk + q * q * 40 * kk, 3 * kk, 3 * kk); }
    if (v.gun) { const u = M.seg(t, 0, Math.min(dur, 4), 'inOutCubic'), gx = sh.door[0] + 260 * kk, hookY = M.lerp(sh.door[1] - 260 * kk, sh.door[1] - 44 * kk, u); flatcar(c, gx, sh.door[1] + 12 * kk, kk); c.strokeStyle = '#2a2520'; c.lineWidth = 3 * kk; c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, hookY - 150 * kk); c.stroke(); navalGun(c, gx, hookY, kk * .8, t); }
  }
  if (v.hotel) { const kk = v.hotelClose ? k * 1.7 : k * 1.15, hx = v.hotelClose ? CX : W * (WIDE ? .3 : .42) - drift * .8; hotelDraw(c, hx, fy + (v.hotelClose ? 120 * k : 20 * k), kk, t, { redcross: v.redcross, raise: v.redcross && !v.soldiers ? M.seg(t, .3, 3) : 1, lightOn: v.hotelClose ? M.seg(t, .2, dur * .8, 'linear') : null, lit, sign: v.today });
    if (v.soldiers) for (let j = 0; j < 6; j++) { const x = hx + (-120 + j * 48) * kk, y = fy + 20 * k - 10 * kk; person(c, x, y, 1.5 * kk, '#3a3226', j % 2 ? 'none' : 'fedora', 0); if (j % 2 === 0) { c.strokeStyle = '#3a3226'; c.lineWidth = 3 * kk; c.beginPath(); c.moveTo(x + 14 * kk, y); c.lineTo(x + 18 * kk, y - 70 * kk); c.stroke(); } }
    if (v.hostel) for (let j = 0; j < 9; j++) person(c, hx + (150 + j * 34) * kk + Math.sin(t + j) * 2, fy + 34 * k, 1.6 * kk, '#1f1c1a', j % 3 ? 'fedora' : 'none', 0);
    if (v.today) { const u = fr(t * .18); dieselCar(c, M.lerp(-W * .2, W * 1.2, u), fy + 70 * k, k); }
    if (v.redcross && !v.soldiers) { const u = M.seg(t, 0, dur, 'outCubic'); c.fillStyle = '#e8dcc0'; c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u), fy - 10 * k, 120 * kk, 56 * kk); c.fillStyle = RED; c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u) + 50 * kk, fy + 2 * k, 20 * kk, 6 * kk); c.fillRect(M.lerp(W * 1.1, hx + 220 * kk, u) + 57 * kk, fy - 5 * k, 6 * kk, 20 * kk); c.fillStyle = '#111'; c.beginPath(); c.arc(M.lerp(W * 1.1, hx + 220 * kk, u) + 24 * kk, fy + 46 * kk, 12 * kk, 0, 7); c.arc(M.lerp(W * 1.1, hx + 220 * kk, u) + 96 * kk, fy + 46 * kk, 12 * kk, 0, 7); c.fill(); }
  }
  if (v.plats) { c.strokeStyle = 'rgba(240,230,200,.5)'; c.lineWidth = 2 * k; for (let j = 0; j < 9; j++) { const x = W * (.1 + j * .1) - drift; c.beginPath(); c.moveTo(x, fy + 60 * k); c.lineTo(x - 40 * k, fy + 160 * k); c.stroke(); } }
  if (v.houses) cottages(c, (v.laundry ? W * .62 : W * .05) - drift * .8 + (v.laundry ? 0 : -p * 40 * k), fy + 46 * k, k * 1.1, v.laundry ? 4 : (WIDE ? 10 : 7), ink, lit);
  if (v.canal) { c.fillStyle = tod === 'night' ? '#20344f' : '#5f8fb8'; c.beginPath(); c.moveTo(-10, fy + 100 * k); c.bezierCurveTo(W * .3, fy + 80 * k, W * .7, fy + 120 * k, W + 10, fy + 96 * k); c.lineTo(W + 10, fy + 112 * k); c.bezierCurveTo(W * .7, fy + 136 * k, W * .3, fy + 96 * k, -10, fy + 116 * k); c.fill(); }
  if (v.laundry) laundryDraw(c, W * (WIDE ? .2 : .08) - drift * .8, fy + 40 * k, k * 1.25, lit, t);
  if (v.streetcar) { const u = fr(t * .12), x = M.lerp(W * 1.2, -W * .2, u); c.strokeStyle = '#2b2520'; c.lineWidth = 3 * k; c.beginPath(); c.moveTo(0, fy + 128 * k); c.lineTo(W, fy + 128 * k); c.stroke(); streetcar(c, x, fy + 126 * k, k * .9, lit); }
  if (v.gunClose) { const gx = WIDE ? W * .62 : CX + 40 * SC, gyy = fy + (WIDE ? 160 : 240) * k; if (v.today) { c.fillStyle = 'rgba(90,140,70,.85)'; c.fillRect(0, gyy - 6 * k, W, H); hqDraw(c, W * .5, gyy - 90 * k, k * .9, t, false); }
    navalGun(c, gx, gyy, k * (WIDE ? 2.2 : 2.0) * (1 + p * .06), t, { turn: Math.cos(.6 + p * 1.6) }); }
  if (v.hq) { hqDraw(c, W * .5 - drift * .5, fy + 30 * k, k * (WIDE ? 1.05 : 1.2), t, lit || tod === 'dawn'); }
  if (v.loco29) loco29Scene(c, t, dur, k, fy);
}
function dieselCar(c, x, y, k) { c.fillStyle = '#2f5d8a'; M.rr(c, x - 60 * k, y - 34 * k, 120 * k, 26 * k, 8 * k); c.fill(); c.fillRect(x - 34 * k, y - 50 * k, 64 * k, 20 * k); c.fillStyle = '#111'; c.beginPath(); c.arc(x - 34 * k, y - 8 * k, 10 * k, 0, 7); c.arc(x + 34 * k, y - 8 * k, 10 * k, 0, 7); c.fill(); }
function loco29Scene(c, t, dur, k, fy) { // night downtown: two cranes lower the old locomotive onto a temporary track
  c.fillStyle = 'rgba(5,8,15,.55)'; c.fillRect(0, 0, W, H); city4(c, t, fy + 20 * k, k * 1.1);
  c.fillStyle = '#23262c'; c.fillRect(0, fy + 20 * k, W, H); c.strokeStyle = '#8f9aa5'; c.lineWidth = 4 * k; c.beginPath(); c.moveTo(W * .1, fy + 80 * k); c.lineTo(W * .9, fy + 80 * k); c.moveTo(W * .1, fy + 96 * k); c.lineTo(W * .9, fy + 96 * k); c.stroke();
  const u = M.seg(t, .3, Math.min(dur * .8, 5), 'inOutCubic'), ly = M.lerp(fy - 120 * k, fy + 86 * k, u), lx = CX + 20 * k;
  [-1, 1].forEach(sd => { const bx = lx + sd * (WIDE ? 520 : 330) * k; c.fillStyle = '#e0a82e'; c.fillRect(bx - 40 * k, fy + 20 * k, 80 * k, 40 * k); c.strokeStyle = '#e0a82e'; c.lineWidth = 12 * k; c.beginPath(); c.moveTo(bx, fy + 20 * k); c.lineTo(bx - sd * 260 * k, fy - 420 * k); c.stroke(); c.strokeStyle = '#ddd'; c.lineWidth = 2 * k; c.beginPath(); c.moveTo(bx - sd * 260 * k, fy - 420 * k); c.lineTo(lx + sd * 120 * k, ly - 110 * k); c.stroke(); });
  locoDraw(c, lx, ly, k * 1.4, t, { col: '#1b1b1b', steam: false });
  c.fillStyle = 'rgba(255,240,200,.08)'; c.beginPath(); c.moveTo(lx - 300 * k, 0); c.lineTo(lx - 120 * k, ly); c.lineTo(lx + 120 * k, ly); c.lineTo(lx + 300 * k, 0); c.fill();
}

// schematic map of southern Canada: Calgary → Montreal / Halifax
const CAN = { 'Calgary': [-114.07, 51.05], 'Montreal': [-73.57, 45.5], 'Halifax': [-63.57, 44.65] };
function railScene(c, t, v, dur) {
  c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  const lon0 = -125, lon1 = -55, lat0 = 40, lat1 = 60, mx = WIDE ? 90 : 40, mw = W - mx * 2, top = WIDE ? H * .22 : 520, mh = WIDE ? H * .6 : 760;
  const X = ([lo, la]) => [mx + (lo - lon0) / (lon1 - lon0) * mw, top + (lat1 - la) / (lat1 - lat0) * mh];
  // land band (schematic), ocean to the east
  c.fillStyle = '#15243a'; c.beginPath(); const pts = [[-125, 49], [-123, 60], [-60, 60], [-60, 47], [-64, 45.3], [-66, 45], [-70, 46.5], [-76, 44.5], [-83, 42.2], [-95, 49], [-125, 49]]; pts.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); c.strokeStyle = 'rgba(159,176,200,.35)'; c.lineWidth = 2; c.stroke();
  const ox = X([-59, 44])[0]; for (let j = 0; j < 7; j++) { c.strokeStyle = 'rgba(79,134,184,.35)'; c.lineWidth = 2; c.beginPath(); for (let x = ox; x < W; x += 12) c.lineTo(x, X([0, 46 - j * .8])[1] + Math.sin(x * .03 + t * 2 + j) * 5); c.stroke(); }
  M.text(c, 'ATLANTIC', X([-57.5, 42.5])[0], X([0, 42.5])[1], { size: (WIDE ? 30 : 30) * SC, weight: 700, align: 'center', color: 'rgba(159,176,200,.8)' });
  // the railway: Calgary → Montreal → Halifax
  const route = [CAN.Calgary, [-100, 49.9], [-84, 47.5], CAN.Montreal, CAN.Halifax].map(X);
  c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 6 * SC; c.setLineDash([16 * SC, 10 * SC]); c.beginPath(); route.forEach((q, j) => j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.setLineDash([]);
  const segL = []; let tot = 0; for (let j = 1; j < route.length; j++) { const L = Math.hypot(route[j][0] - route[j - 1][0], route[j][1] - route[j - 1][1]); segL.push(L); tot += L; }
  const at = u => { let d = u * tot; for (let j = 0; j < segL.length; j++) { if (d <= segL[j]) { const w = d / segL[j]; return [M.lerp(route[j][0], route[j + 1][0], w), M.lerp(route[j][1], route[j + 1][1], w)]; } d -= segL[j]; } return route[route.length - 1]; };
  if (v.step === 1) { const u = M.seg(t, .4, Math.max(1.5, dur - 1), 'inOutCubic'); c.strokeStyle = GOLD; c.lineWidth = 7 * SC; c.beginPath(); for (let w = 0; w <= u + 1e-6; w += .01) { const q = at(Math.min(w, u)); w ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke();
    const q = at(u); c.save(); c.translate(q[0], q[1] - 26 * SC); c.fillStyle = '#2b2520'; c.fillRect(-46 * SC, 10 * SC, 92 * SC, 10 * SC); c.restore(); navalGun(c, q[0], q[1] - 16 * SC, .32 * SC, t); }
  if (v.step === 2) { const a1 = M.seg(t, .4, .9, 'outBack'), a2 = M.seg(t, 1.4, 1.9, 'outBack'); if (a2 > 0) { const q = X(CAN.Montreal); c.save(); c.globalAlpha = Math.min(1, a2); tankIcon(c, q[0], q[1] - 70 * SC, .9 * SC); c.restore(); }
    if (a1 > 0) { const q = X(CAN.Calgary); c.save(); c.globalAlpha = Math.min(1, a1); navalGun(c, q[0], q[1] - 30 * SC, .42 * SC, t); c.restore(); } }
  Object.entries(CAN).forEach(([nm, ll]) => { const q = X(ll), on = nm === 'Calgary' || (v.step === 1 && nm === 'Halifax') || (v.step === 2 && nm === 'Montreal'); c.fillStyle = on ? (nm === 'Calgary' ? ORANGE : GOLD) : '#9fb0c8'; c.beginPath(); c.arc(q[0], q[1], (on ? 14 : 9) * SC, 0, 7); c.fill(); c.strokeStyle = '#06101f'; c.lineWidth = 3 * SC; c.stroke();
    M.text(c, nm, q[0], q[1] + 22 * SC, { size: (on ? (WIDE ? 44 : 46) : (WIDE ? 32 : 34)) * SC, weight: 800, align: 'center', color: '#fff', stroke: 6, strokeColor: '#06101f' }); });
  M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: 860 });
}
function tankIcon(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6b7355'; M.rr(c, -60, -10, 120, 30, 12); c.fill(); c.fillRect(-40, -30, 70, 22); c.fillRect(20, -24, 60, 8); c.fillStyle = '#2b2b22'; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(-44 + j * 22, 12, 8, 0, 7); c.fill(); } c.restore(); }
function seaScene(c, t, v, dur) {
  const hz = H * (WIDE ? .52 : .46), g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#1d2340'); g.addColorStop(.7, '#5b4a5e'); g.addColorStop(1, '#c98a5c'); c.fillStyle = g; c.fillRect(0, 0, W, hz);
  const sg = c.createLinearGradient(0, hz, 0, H); sg.addColorStop(0, '#3b4a5a'); sg.addColorStop(1, '#141c26'); c.fillStyle = sg; c.fillRect(0, hz, W, H - hz);
  for (let j = 0; j < 26; j++) { const y = hz + (j / 26) ** 1.6 * (H - hz); c.strokeStyle = `rgba(200,210,220,${.06 + .1 * (j / 26)})`; c.lineWidth = 1 + 3 * j / 26; c.beginPath(); for (let x = 0; x <= W; x += 16) c.lineTo(x, y + Math.sin(x * (.01 - j * .0002) + t * (1 + j * .05) + j) * (2 + j * .6)); c.stroke(); }
  // far ship and the near corvette silhouette with a gun on the foredeck
  const k = (WIDE ? 1.3 : 1.1) * SC, p = clamp01(t / Math.max(1, dur)), bob = Math.sin(t * 1.3) * 8 * k, roll = Math.sin(t * 1.1) * .03;
  shipSil(c, W * .2 + p * 40, hz + 6 * k, k * .35, 0, '#2a2f3a');
  c.save(); c.translate(M.lerp(W * .62, W * .5, p), hz + (WIDE ? 120 : 260) * k + bob); c.rotate(roll); shipSil(c, 0, 0, k, t, '#141820'); c.restore();
  for (let j = 0; j < 14; j++) { const q = fr(t * .8 + j / 14); c.fillStyle = `rgba(230,236,242,${.35 * (1 - q)})`; c.beginPath(); c.arc(M.lerp(W * .62, W * .5, p) - 260 * k - q * 120 * k, hz + (WIDE ? 130 : 270) * k - q * 40 * k, (6 + q * 18) * k, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(6,14,28,.2)'; c.fillRect(0, 0, W, H);
}
function shipSil(c, x, y, k, t, col) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = col; c.beginPath(); c.moveTo(-300, -30); c.lineTo(280, -40); c.lineTo(250, 10); c.lineTo(-270, 10); c.closePath(); c.fill();
  c.fillRect(-60, -110, 120, 72); c.fillRect(-20, -170, 30, 60); c.fillRect(60, -90, 24, 52); c.fillRect(-140, -70, 60, 32);
  c.fillRect(150, -62, 30, 24); c.save(); c.translate(165, -56); c.rotate(-.08); c.fillRect(0, -4, 80, 8); c.restore(); c.restore(); }
