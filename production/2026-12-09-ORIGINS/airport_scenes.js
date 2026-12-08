// ======================= Ep "Calgary's airport" scenes =======================
// pins (metres, north up, from today's City of Calgary community outlines; positions approximate)
const AIRB = (() => { const it = COMMS['CALGARY INTERNATIONAL AIRPORT']; let ymax = -1e9, xs = 0, n = 0; if (it) it.polys.forEach(pp => pp[0].forEach(q => { if (q[1] > ymax) ymax = q[1]; })); return { ymax: ymax > -1e9 ? ymax : 12121 }; })();
Object.assign(PINS, { bowness: commCentre('BOWNESS'), renfrew: commCentre('RENFREW'), airport: commCentre('CALGARY INTERNATIONAL AIRPORT'), farm: [4100, AIRB.ymax + 700], currie: commCentre('CURRIE BARRACKS') });
Object.assign(PIN_LABEL, { bowness: 'Bowness · 1914', renfrew: 'Renfrew · by 1929', airport: "Today's airport · since 1938", farm: 'Forced landing, 1918 (approx.)', currie: 'Currie Barracks', sait: 'SAIT (Heritage Hall)' });
const VIEWS = {
  wideBA: { c: [-2700, 7300], z: .95, zv: .72 }, farm: { c: [3900, 10200], z: 1.45, zv: 1.15 }, BR: { c: [-3400, 3300], z: 1.0, zv: .78 },
  RA: { c: [3000, 6200], z: 1.05, zv: .9 }, war: { c: [0, 2100], z: .9, zv: .7 }, recap: { c: [-2700, 6200], z: .95, zv: .72 }, airportHook: { c: [3845, 7600], z: 1.25, zv: 1.0 },
};

// aircraft (side view, stylised; nose points +x before dir flip)
function biplane(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  const body = o.col || '#d9b44a', wing = o.wing || '#c9a23a', dark = '#2a1d10';
  c.fillStyle = body; c.beginPath(); c.moveTo(-90, -6); c.lineTo(40, -12); c.quadraticCurveTo(62, -8, 64, 0); c.quadraticCurveTo(62, 8, 40, 10); c.lineTo(-90, 2); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-92, -4); c.lineTo(-104, -30); c.lineTo(-86, -30); c.lineTo(-74, -6); c.fill();             // tail fin
  c.fillStyle = wing; M.rr(c, -30, -46, 86, 9, 3); c.fill(); M.rr(c, -34, 8, 92, 9, 3); c.fill();                   // wings
  c.strokeStyle = dark; c.lineWidth = 2.5; [[-20, -38, -20, 9], [40, -38, 40, 9], [-20, -38, 40, 9]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
  c.fillStyle = dark; c.beginPath(); c.arc(0, -14, 7, Math.PI, 0); c.fill(); if (o.two) { c.beginPath(); c.arc(22, -14, 6, Math.PI, 0); c.fill(); }
  c.fillRect(8, 16, 3, 14); c.beginPath(); c.arc(10, 32, 7, 0, 7); c.fill();                                          // wheel
  const spin = o.still ? .3 : (t * 40) % (Math.PI * 2); c.fillStyle = 'rgba(40,30,20,.55)'; c.beginPath(); c.ellipse(66, 0, 4, 26 * Math.abs(Math.cos(spin)) + 3, 0, 0, 7); c.fill();
  if (o.cargo) { c.fillStyle = '#8a6a44'; c.fillRect(14, -24, 18, 12); c.fillStyle = RED; c.fillRect(18, -21, 10, 3); }
  if (o.bag) { c.fillStyle = '#b9a27a'; c.beginPath(); c.ellipse(-6, -24, 10, 8, 0, 0, 7); c.fill(); }
  c.restore(); }
function propliner(c, x, y, s, t, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  c.fillStyle = o.col || '#c9cdd2'; c.beginPath(); c.moveTo(-150, -10); c.quadraticCurveTo(-60, -26, 110, -18); c.quadraticCurveTo(140, -14, 142, 0); c.quadraticCurveTo(130, 10, 100, 12); c.lineTo(-150, 6); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-140, -10); c.lineTo(-160, -56); c.lineTo(-132, -56); c.lineTo(-110, -14); c.fill(); c.fillStyle = '#9aa1a8'; M.rr(c, -30, -2, 110, 12, 4); c.fill();
  c.fillStyle = '#2f5d8a'; c.fillRect(-140, -4, 270, 4); c.fillStyle = '#1b2533'; for (let k = 0; k < 9; k++) c.fillRect(-90 + k * 20, -14, 8, 7);
  c.fillStyle = '#555'; c.fillRect(40, -2, 26, 12); c.fillStyle = 'rgba(40,40,40,.45)'; c.beginPath(); c.ellipse(70, 4, 3, 22 * Math.abs(Math.cos(t * 30)) + 3, 0, 0, 7); c.fill();
  c.fillStyle = '#222'; c.fillRect(46, 12, 3, 16); c.beginPath(); c.arc(48, 30, 7, 0, 7); c.fill(); c.beginPath(); c.arc(-130, 12, 5, 0, 7); c.fill(); c.restore(); }
function jetliner(c, x, y, s, o = {}) { c.save(); c.translate(x, y); c.scale(s * (o.dir || 1), s); c.rotate(o.tilt || 0);
  c.fillStyle = o.col || '#e9edf1'; c.beginPath(); c.moveTo(-200, -6); c.quadraticCurveTo(-120, -24, 160, -20); c.quadraticCurveTo(200, -16, 204, 0); c.quadraticCurveTo(190, 12, 150, 12); c.lineTo(-190, 8); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-180, -8); c.lineTo(-214, -72); c.lineTo(-184, -72); c.lineTo(-140, -14); c.fill();
  c.fillStyle = '#b8c0c8'; c.beginPath(); c.moveTo(-40, 2); c.lineTo(40, 2); c.lineTo(-30, 30); c.lineTo(-70, 30); c.closePath(); c.fill(); M.rr(c, -20, 14, 50, 16, 7); c.fill();
  c.fillStyle = o.stripe || '#2f5d8a'; c.fillRect(-190, -2, 380, 4); c.fillStyle = '#1b2533'; for (let k = 0; k < 16; k++) c.fillRect(-140 + k * 18, -14, 7, 6); c.restore(); }

function carouselDraw(c, x, gy, k, t, spin = true) {
  const r = 190 * k, h = 150 * k, rot = spin ? t * 1.2 : 0; c.fillStyle = '#5a4026'; c.fillRect(x - r, gy - 10 * k, r * 2, 10 * k);
  for (let j = 0; j < 8; j++) { const a = rot + j / 8 * Math.PI * 2, px = x + Math.cos(a) * r * .8, front = Math.sin(a) > 0; c.fillStyle = front ? '#e8dcc0' : '#b9ad94'; c.fillRect(px - 3 * k, gy - h, 6 * k, h);
    const bob = Math.sin(t * 3 + j) * 10 * k; c.fillStyle = ['#f3ead7', '#b03a2e', '#2f5d8a', GOLD][j % 4]; c.globalAlpha = front ? 1 : .5; c.beginPath(); c.ellipse(px, gy - h * .45 + bob, 22 * k, 11 * k, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(px + 18 * k, gy - h * .55 + bob, 8 * k, 6 * k, .5, 0, 7); c.fill(); c.globalAlpha = 1; }
  c.fillStyle = '#c8743a'; c.fillRect(x - 6 * k, gy - h - 30 * k, 12 * k, h + 30 * k);
  for (let j = 0; j < 12; j++) { const a0 = j / 12, col = j % 2 ? '#b03a2e' : '#f3ead7'; c.fillStyle = col; c.beginPath(); c.moveTo(x, gy - h - 100 * k); c.lineTo(x - r * 1.08 + a0 * r * 2.16, gy - h); c.lineTo(x - r * 1.08 + (a0 + 1 / 12) * r * 2.16, gy - h); c.closePath(); c.fill(); }
  c.fillStyle = '#e8dcc0'; c.fillRect(x - r * 1.08, gy - h, r * 2.16, 16 * k); for (let j = 0; j < 14; j++) { c.fillStyle = j % 2 ? GOLD : '#b03a2e'; c.beginPath(); c.arc(x - r * 1.04 + j * r * 2.08 / 13, gy - h + 16 * k, 8 * k, 0, Math.PI); c.fill(); }
  return { top: gy - h - 100 * k, eave: gy - h };
}
function crowdRow(c, x0, x1, y, k, t, n = 26, seed = 3) { const r = M.rng(seed); for (let j = 0; j < n; j++) { const x = x0 + (x1 - x0) * (j + r() * .6) / n, yy = y + r() * 30 * k; person(c, x, yy, (1.6 + r() * .5) * k, ['#2b2a33', '#3c2a2a', '#1f2a36', '#4a3a2a', '#5a2018'][j % 5], j % 3 === 0 ? 'fedora' : j % 3 === 1 ? 'bowler' : 'none', Math.sin(t * 2 + j) * .5); } }
function hangarDraw(c, x, gy, k, col = '#6b5a46', curved = true, lit = false) { const w = 300 * k, h = 140 * k; c.fillStyle = col; c.fillRect(x - w / 2, gy - h * .6, w, h * .6);
  c.beginPath(); if (curved) { c.moveTo(x - w / 2, gy - h * .6); c.quadraticCurveTo(x, gy - h * 1.35, x + w / 2, gy - h * .6); } else { c.moveTo(x - w / 2, gy - h * .6); c.lineTo(x, gy - h); c.lineTo(x + w / 2, gy - h * .6); } c.closePath(); c.fill();
  c.fillStyle = lit ? 'rgba(255,214,140,.85)' : 'rgba(20,16,12,.65)'; c.fillRect(x - w * .32, gy - h * .5, w * .64, h * .5); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2 * k; for (let j = 1; j < 6; j++) { c.beginPath(); c.moveTo(x - w * .32 + j * w * .64 / 6, gy - h * .5); c.lineTo(x - w * .32 + j * w * .64 / 6, gy); c.stroke(); } }
function terminalDraw(c, kind, x, gy, k, t, lit) {
  if (kind === '1956') { const w = 640 * k; c.fillStyle = '#d8d2c2'; c.fillRect(x - w / 2, gy - 90 * k, w, 90 * k); c.fillStyle = '#c4bca8'; c.fillRect(x - w / 2 - 20 * k, gy - 100 * k, w + 40 * k, 12 * k);
    windowGrid(c, x - w / 2 + 12 * k, gy - 82 * k, w - 24 * k, 70 * k, 16, 2, lit ? .8 : .1, 71); c.fillStyle = '#bfb7a3'; c.fillRect(x + w * .2, gy - 170 * k, 60 * k, 70 * k); c.fillStyle = lit ? 'rgba(160,220,255,.9)' : 'rgba(120,170,200,.75)'; c.fillRect(x + w * .2 - 10 * k, gy - 210 * k, 80 * k, 40 * k); c.fillStyle = '#7a7466'; c.fillRect(x + w * .2 - 14 * k, gy - 216 * k, 88 * k, 8 * k); }
  if (kind === '1977') { const w = 1100 * k; c.fillStyle = '#b9b4aa'; c.fillRect(x - w / 2, gy - 190 * k, w, 190 * k); c.fillStyle = '#a19b90'; for (let j = 0; j < 4; j++) c.fillRect(x - w / 2, gy - 190 * k + j * 46 * k, w, 6 * k);
    windowGrid(c, x - w / 2 + 14 * k, gy - 182 * k, w - 28 * k, 170 * k, 30, 4, lit ? .7 : .1, 72); c.fillStyle = '#8e8a82'; for (let j = 0; j < 4; j++) { const bx = x - w * .4 + j * w * .26; c.fillRect(bx, gy - 60 * k, 90 * k, 22 * k); } }
  if (kind === '2016') { const w = 1300 * k, h = 150 * k; const g = c.createLinearGradient(0, gy - h, 0, gy); g.addColorStop(0, lit ? 'rgba(120,190,240,.95)' : 'rgba(150,190,220,.9)'); g.addColorStop(1, lit ? 'rgba(255,214,140,.85)' : 'rgba(90,130,170,.9)'); c.fillStyle = g; c.fillRect(x - w / 2, gy - h, w, h);
    c.fillStyle = '#e8edf2'; c.beginPath(); c.moveTo(x - w / 2 - 30 * k, gy - h); for (let j = 0; j <= 40; j++) { const xx = x - w / 2 - 30 * k + j * (w + 60 * k) / 40; c.lineTo(xx, gy - h - 26 * k - Math.sin(j / 40 * Math.PI * 3) * 22 * k); } c.lineTo(x + w / 2 + 30 * k, gy - h + 10 * k); c.lineTo(x - w / 2 - 30 * k, gy - h + 10 * k); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2 * k; for (let j = 1; j < 26; j++) { c.beginPath(); c.moveTo(x - w / 2 + j * w / 26, gy - h); c.lineTo(x - w / 2 + j * w / 26, gy); c.stroke(); } }
}
// airfield elements layered into the painted landscape (called from extraLand)
function airfieldLand(c, t, v, dur, i, gy, hz, ink, S0, drift) {
  const k = S0, tod = v.tod || 'day', lit = tod === 'dusk' || tod === 'night', fy = gy + H * (WIDE ? .07 : .05);
  if (v.strip) { c.fillStyle = 'rgba(160,170,90,.55)'; c.beginPath(); c.moveTo(-W * .1 - drift, fy + 50 * k); c.lineTo(W * 1.1 - drift, fy + 6 * k); c.lineTo(W * 1.1 - drift, fy + 30 * k); c.lineTo(-W * .1 - drift, fy + 110 * k); c.closePath(); c.fill(); }
  if (v.farm) { cabin(c, W * .78 - drift * .7, fy - 8 * k, k * .9, ink, false); barn(c, W * .9 - drift * .7, fy - 4 * k, k * .7, '#5a2018'); c.strokeStyle = ink; c.lineWidth = 3 * k; for (let j = 0; j < 12; j++) { const x = W * .05 + j * W * .06 - drift; c.beginPath(); c.moveTo(x, fy + 70 * k); c.lineTo(x, fy + 40 * k); c.stroke(); } c.beginPath(); c.moveTo(W * .05 - drift, fy + 50 * k); c.lineTo(W * .71 - drift, fy + 50 * k); c.stroke(); }
  if (v.hangar) { const n = v.hangar; for (let j = 0; j < n; j++) hangarDraw(c, W * ((WIDE ? .72 : .7) - j * (WIDE ? .2 : .3)) - drift * .7, fy - 6 * k, k * (v.rutledge ? 1.25 : 1), v.rutledge ? '#7a5a3a' : '#6b6255', true, lit); }
  if (v.drill) { c.fillStyle = '#7d6e5a'; c.fillRect(W * (WIDE ? .05 : -.1) - drift * .7, fy - 70 * k, 420 * k, 64 * k); c.beginPath(); c.moveTo(W * (WIDE ? .05 : -.1) - drift * .7 - 10 * k, fy - 70 * k); c.lineTo(W * (WIDE ? .05 : -.1) - drift * .7 + 210 * k, fy - 110 * k); c.lineTo(W * (WIDE ? .05 : -.1) - drift * .7 + 430 * k, fy - 70 * k); c.fill(); windowGrid(c, W * (WIDE ? .05 : -.1) - drift * .7 + 10 * k, fy - 62 * k, 400 * k, 40 * k, 12, 1, lit ? .8 : 0, 81); }
  if (v.terminal) terminalDraw(c, v.terminal, W * (WIDE ? .55 : .5) - drift * .5, fy, k, t, lit);
  if (v.hut) { const hx = v.hutClose ? (WIDE ? W * .62 : CX + 120 * SC) : W * .66, hs = v.hutClose ? k * 2.2 : k; const x = hx - drift * .8; c.fillStyle = '#5a4026'; c.fillRect(x - 60 * hs, fy - 70 * hs, 120 * hs, 70 * hs); c.fillStyle = '#4a3220'; c.beginPath(); c.moveTo(x - 72 * hs, fy - 70 * hs); c.lineTo(x + 72 * hs, fy - 84 * hs); c.lineTo(x + 72 * hs, fy - 72 * hs); c.lineTo(x - 72 * hs, fy - 58 * hs); c.fill();
    c.fillStyle = '#2a1d10'; c.fillRect(x - 46 * hs, fy - 52 * hs, 30 * hs, 52 * hs); c.fillStyle = lit ? 'rgba(255,200,110,.95)' : '#9fb0c8'; c.fillRect(x + 10 * hs, fy - 50 * hs, 26 * hs, 20 * hs); }
  if (v.sock) { const x = W * (WIDE ? .86 : .9) - drift * .8, y = fy - 4 * k; c.fillStyle = '#3a2c1e'; c.fillRect(x, y - 150 * k, 5 * k, 150 * k); const flap = Math.sin(t * 5) * 6 * k; c.fillStyle = ORANGE; c.beginPath(); c.moveTo(x + 5 * k, y - 150 * k); c.lineTo(x + 70 * k, y - 140 * k + flap); c.lineTo(x + 70 * k, y - 128 * k + flap); c.lineTo(x + 5 * k, y - 126 * k); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.fillRect(x + 28 * k, y - 145 * k + flap * .4, 10 * k, 18 * k); }
  if (v.sign) { const x = W * (WIDE ? .2 : .25) - drift * .8; c.fillStyle = '#3a2c1e'; c.fillRect(x - 120 * k, fy - 120 * k, 8 * k, 120 * k); c.fillRect(x + 112 * k, fy - 120 * k, 8 * k, 120 * k); M.rr(c, x - 140 * k, fy - 170 * k, 280 * k, 64 * k, 6); c.fillStyle = CREAM; c.fill(); M.text(c, v.sign, x, fy - 138 * k, { size: 38 * k, weight: 900, align: 'center', base: 'middle', color: NAVY, shadow: false }); }
  if (v.planes) { const n = v.planes; for (let j = 0; j < n; j++) { const x = W * (.15 + j * (WIDE ? .22 : .3)) - drift * .9, y = fy + 60 * k + (j % 2) * 18 * k;
      if (v.terminal === '1977' || v.terminal === '2016') jetliner(c, x, y - 18 * k, k * .55, { col: j % 2 ? '#e9edf1' : '#f3f3ef', stripe: [RED, '#2f5d8a', '#1f8a6a'][j % 3] });
      else if (v.terminal === '1956') propliner(c, x, y - 14 * k, k * .7, t, {});
      else biplane(c, x, y - 18 * k, k * .55, t, { col: '#e8c84a', wing: '#d8b43a', still: true }); } }
  if (v.fair) { const by = fy - 6 * k; ['#b03a2e', '#e8dcc0', '#2f5d8a', '#e8dcc0', '#b03a2e', '#2f5d8a'].forEach((col, j) => tent(c, W * (.05 + j * .12) - drift * .8, by + (j % 2) * 10 * k, k * 1.1, col)); for (let j = 0; j < 4; j++) flag(c, W * (.1 + j * .2) - drift * .8, by - 40 * k, k, t + j, [GOLD, '#b03a2e', '#2f5d8a', GOLD][j]); }
  let car = null; if (v.carousel) car = carouselDraw(c, W * (WIDE ? .64 : .6) - drift * .6, fy + 40 * k, k * (WIDE ? 1.15 : 1.05), t, v.plane !== 'onroof' && v.plane !== 'carousel');
  if (v.crowd) crowdRow(c, -W * .02, W * 1.02, fy + (WIDE ? 120 : 160) * k, k, t, WIDE ? 34 : 24, 7 + i);
  // the plane's action
  const pl = v.plane; if (!pl) return; const p = clamp01(t / Math.max(1, dur));
  if (pl === 'park') biplane(c, W * (WIDE ? .38 : .42) - drift * .9, fy + 40 * k, k * 1.25, t, { col: '#e8c84a', wing: '#d8b43a', still: !!v.hangar });
  if (pl === 'prop') propliner(c, W * (WIDE ? .4 : .45) - drift * .9, fy + 30 * k, k * 1.1, t, {});
  if (pl === 'fly') { const x = M.lerp(-W * .15, W * 1.15, p), y = H * .25 + Math.sin(t * 1.3) * H * .05; biplane(c, x, y, k * (v.cargo ? 1.4 : 1.1), t, { tilt: Math.cos(t * 1.3) * .08, cargo: v.cargo }); }
  if (pl === 'takeoff') { const u = M.seg(t, 0, Math.min(dur, 5), 'inCubic'), x = M.lerp(W * .1, W * 1.1, u), y = fy + 40 * k - Math.max(0, u - .35) * H * .55; biplane(c, x, y, k * 1.15, t, { tilt: u > .35 ? -.18 : 0, two: true }); }
  if (pl === 'land') { const u = M.seg(t, 0, Math.min(dur * .8, 4), 'outCubic'), x = M.lerp(W * 1.1, W * .35, u), y = M.lerp(H * .2, fy + 40 * k, Math.min(1, u * 1.25)); biplane(c, x, y, k * 1.15, t, { dir: -1, tilt: u < .8 ? .06 : 0, two: true }); }
  if (pl === 'stall') { const u = clamp01(t / Math.max(1.5, dur)), x = M.lerp(W * .25, W * .6, u), y = H * (WIDE ? .2 : .26) - Math.sin(u * Math.PI) * H * .04; biplane(c, x, y, k * 1.3, t, { tilt: -.25 - u * .35 + Math.sin(t * 9) * .05, two: true, still: u > .6 });
    for (let j = 0; j < 6; j++) { const q = fr(t * .9 + j / 6); c.fillStyle = `rgba(60,60,60,${.5 * (1 - q)})`; c.beginPath(); c.arc(x - (30 + q * 120) * k, y + q * 30 * k, (8 + q * 26) * k, 0, 7); c.fill(); } }
  if ((pl === 'carousel' || pl === 'onroof') && car) { const u = pl === 'onroof' || THUMB ? 1 : M.seg(t, .2, 1.8, 'inCubic'), cx0 = W * (WIDE ? .64 : .6) - drift * .6, tx = cx0, ty = car.top + 16 * k;
    const x = M.lerp(W * .1, tx, u), y = M.lerp(H * .12, ty, u); biplane(c, x, y, k * 1.35, t, { tilt: u < 1 ? .25 : .32, still: u >= 1, two: true });
    if (u >= 1 && pl === 'carousel' && !THUMB) { const sh = M.seg(t, 1.8, 2.1); if (sh > 0 && sh < 1) { c.fillStyle = `rgba(230,220,200,${.6 * (1 - sh)})`; c.beginPath(); c.arc(tx, ty, 160 * k * sh, 0, 7); c.fill(); } } }
  if (pl === 'forced') { const u = THUMB ? 1 : M.seg(t, 0, Math.min(dur * .85, 3.2), 'outCubic'), x = M.lerp(-W * .1, W * .5, u), y = M.lerp(H * .18, fy + 46 * k, Math.min(1, u * 1.1)) - (u > .9 ? Math.abs(Math.sin(t * 14)) * 6 * k * (1 - u) * 10 : 0);
    biplane(c, x, y, k * 1.3, t, { tilt: u < .95 ? .12 : 0, bag: true, still: u >= 1 }); if (u < 1) for (let j = 0; j < 5; j++) { const q = fr(t * 1.1 + j / 5); c.fillStyle = `rgba(60,60,60,${.45 * (1 - q)})`; c.beginPath(); c.arc(x - (30 + q * 110) * k, y - q * 20 * k, (7 + q * 22) * k, 0, 7); c.fill(); } }
  if (v.jet) { const u = M.seg(t, .3, Math.min(dur, 4), 'inOutSine'); jetliner(c, M.lerp(-W * .3, W * 1.3, u), H * (WIDE ? .22 : .28) - u * H * .08, k * .9, { tilt: -.08 }); }
}

// Alberta flight map (schematic) and the 1943 Alaska route
const RAIL = [[-114.07, 51.05], [-114.0, 51.6], [-113.81, 52.27], [-113.7, 52.75], [-113.49, 53.55]];
function railPt(u) { const segs = RAIL.length - 1, f = clamp01(u) * segs, j = Math.min(segs - 1, Math.floor(f)), w = f - j; return [M.lerp(RAIL[j][0], RAIL[j + 1][0], w), M.lerp(RAIL[j][1], RAIL[j + 1][1], w)]; }
function flightScene(c, t, v, dur, still) {
  const tt = still ? 30 : t; c.fillStyle = '#0b1626'; c.fillRect(0, 0, W, H);
  if (v.step === 3) { // western North America, schematic (lon/lat equirectangular)
    const k = Math.cos(56 * Math.PI / 180), mw = WIDE ? W * .8 : W - 120, s = Math.min(mw / (60 * k), (WIDE ? H * .8 : 1100) / 30), ox = WIDE ? W * .5 : CX, oy = WIDE ? H * .55 : 860, cc = [-128, 56];
    const X = ([lo, la]) => [ox + (lo - cc[0]) * k * s, oy - (la - cc[1]) * s];
    c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = '#1d2b22'; c.fill(); c.strokeStyle = 'rgba(242,182,50,.45)'; c.lineWidth = 3 * SC; c.stroke();
    const AK = X([-150, 64]), CG = X(ABX.Calgary), SO = X([-112, 43]);
    c.fillStyle = 'rgba(159,176,200,.18)'; c.beginPath(); c.ellipse(AK[0], AK[1], 150 * SC, 90 * SC, -.2, 0, 7); c.fill(); M.text(c, 'ALASKA', AK[0], AK[1], { size: (WIDE ? 44 : 48) * SC, weight: 800, align: 'center', base: 'middle', color: '#dfe7f2' });
    M.text(c, 'ALBERTA', X([-115.5, 56.5])[0], X([-115.5, 56.5])[1], { size: (WIDE ? 34 : 38) * SC, weight: 800, align: 'center', color: '#dfe7f2', alpha: .55 });
    const pts = [SO, CG, AK], u = still ? 1 : M.seg(tt, .3, 2.6, 'inOutCubic');
    c.strokeStyle = GOLD; c.lineWidth = 6 * SC; c.setLineDash([18 * SC, 10 * SC]); c.lineDashOffset = -tt * 40; c.beginPath(); c.moveTo(SO[0], SO[1]); const L1 = Math.min(1, u * 2); c.lineTo(M.lerp(SO[0], CG[0], L1), M.lerp(SO[1], CG[1], L1)); if (u > .5) { const L2 = (u - .5) * 2; c.lineTo(M.lerp(CG[0], AK[0], L2), M.lerp(CG[1], AK[1], L2)); } c.stroke(); c.setLineDash([]);
    [[SO, CG], [CG, AK]].forEach(([a, b], j) => { if (u < .5 * (j + 1)) return; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ang = Math.atan2(b[1] - a[1], b[0] - a[0]); [0, Math.PI].forEach((d, q) => { c.save(); c.translate(mx + Math.cos(ang + d) * 40 * SC * (q ? 1 : -1) * -1, my + Math.sin(ang + d) * 40 * SC * (q ? 1 : -1) * -1); c.rotate(ang + d); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(16 * SC, 0); c.lineTo(-12 * SC, -12 * SC); c.lineTo(-12 * SC, 12 * SC); c.fill(); c.restore(); }); });
    c.fillStyle = GOLD; c.beginPath(); c.arc(CG[0], CG[1], 15 * SC, 0, 7); c.fill(); M.text(c, 'Calgary', CG[0] + 26 * SC, CG[1], { size: (WIDE ? 46 : 50) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' });
    M.text(c, 'to and from', SO[0], SO[1] + 20 * SC, { size: (WIDE ? 32 : 36) * SC, weight: 700, align: 'center', color: '#9fb0c8' });
    M.source(c, 'Schematic · not to scale', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 }); return; }
  const k = Math.cos(52 * Math.PI / 180), mw = WIDE ? W * .5 : W - 160, mh = WIDE ? H * .84 : 1050, s = Math.min(mw / (4.2 * k), mh / 3.6), cc = [-113.8, 52.3], ox = WIDE ? W * .6 : CX, oy = WIDE ? H * .54 : 900;
  const X = ([lo, la]) => [ox + (lo - cc[0]) * k * s, oy - (la - cc[1]) * s];
  c.fillStyle = '#1d2b22'; c.beginPath(); AB.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 3 * SC; c.stroke();
  // railway: black-white tie line
  c.strokeStyle = '#9fb0c8'; c.lineWidth = 5 * SC; c.beginPath(); RAIL.forEach((q, j) => { const [x, y] = X(q); j ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
  c.strokeStyle = '#0b1626'; c.lineWidth = 3 * SC; c.setLineDash([6 * SC, 10 * SC]); c.stroke(); c.setLineDash([]);
  const rl = X(railPt(.45)); M.text(c, 'railway', rl[0] + 22 * SC, rl[1], { size: (WIDE ? 30 : 34) * SC, weight: 700, base: 'middle', color: '#9fb0c8' });
  Object.entries(ABX).forEach(([n, ll]) => { const q = X(ll); c.fillStyle = n === 'Calgary' ? GOLD : CREAM; c.beginPath(); c.arc(q[0], q[1], 14 * SC, 0, 7); c.fill(); M.text(c, n, q[0] + 26 * SC, q[1], { size: (WIDE ? 46 : 50) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' }); });
  let u, dir = -Math.PI / 2;
  if (v.modern) { u = still ? 1 : M.seg(tt, .3, Math.max(1.5, dur - 1.2), 'inOutSine'); }
  else if (v.step === 1) { // out a little, forced down, back to Calgary, then north toward ~45 %
    const a = M.seg(tt, 0, .8), b = M.seg(tt, 1.0, 1.8), d = M.seg(tt, 2.0, Math.max(2.6, dur - .5), 'inOutSine'); u = a * .05 - b * .05 + d * .45;
    const fp = X([-114.0, 51.2]); if (tt > .7) { c.strokeStyle = RED; c.lineWidth = 5 * SC; c.beginPath(); c.moveTo(fp[0] - 12 * SC, fp[1] - 12 * SC); c.lineTo(fp[0] + 12 * SC, fp[1] + 12 * SC); c.moveTo(fp[0] + 12 * SC, fp[1] - 12 * SC); c.lineTo(fp[0] - 12 * SC, fp[1] + 12 * SC); c.stroke(); M.text(c, 'forced landing', fp[0] - 24 * SC, fp[1], { size: (WIDE ? 28 : 32) * SC, weight: 700, align: 'right', base: 'middle', color: RED, stroke: 5, strokeColor: '#06101f' }); }
    if (b > 0 && b < 1) dir = Math.PI / 2; }
  else u = still ? 1 : .45 + M.seg(tt, .2, Math.max(1.2, dur - 1.4), 'inOutSine') * .55;
  // flown track
  c.strokeStyle = v.modern ? '#8fbbe0' : GOLD; c.lineWidth = 6 * SC; c.beginPath(); const steps = Math.max(2, Math.ceil(u * 40)); for (let j = 0; j <= steps; j++) { const q = X(railPt(u * j / steps)); j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } if (u > .005) c.stroke();
  if (v.telegraph) for (let j = 1; j < 9; j++) { const pu = j / 9, q = X(railPt(pu)), on = fr(tt * .8 - pu * 1.2); const a = pu > u ? Math.max(0, 1 - on * 3) : .25; c.fillStyle = `rgba(242,182,50,${a})`; c.beginPath(); c.arc(q[0], q[1], (10 + 14 * (1 - on)) * SC, 0, 7); c.fill(); }
  const P0 = X(railPt(u)), P1 = X(railPt(Math.min(1, u + .02))); const ang = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]);
  c.save(); c.translate(P0[0], P0[1]); c.rotate(dir === Math.PI / 2 ? Math.PI / 2 : (u >= .999 ? -Math.PI / 2 : ang)); if (v.modern) { c.scale(.32 * SC, .32 * SC); c.rotate(0); jetliner(c, 0, 0, 1, { col: '#fff', stripe: '#1f8a6a' }); } else { c.scale(.55 * SC, .55 * SC); biplane(c, 0, 0, 1, tt, { col: '#e8c84a', wing: '#d8b43a', bag: true }); } c.restore();
  if (u >= .999) { const E = X(ABX.Edmonton), b = fr(tt * .8); c.strokeStyle = `rgba(242,182,50,${1 - b})`; c.lineWidth = 5 * SC; c.beginPath(); c.arc(E[0], E[1], (20 + 90 * b) * SC, 0, 7); c.stroke();
    if (v.modern) { c.fillStyle = '#b9a27a'; c.beginPath(); c.ellipse(E[0] - 60 * SC, E[1] - 50 * SC, 26 * SC, 20 * SC, 0, 0, 7); c.fill(); M.text(c, '259', E[0] - 60 * SC, E[1] - 50 * SC, { size: 22 * SC, weight: 800, align: 'center', base: 'middle', color: NAVY, shadow: false }); } }
  M.source(c, 'Schematic · not to scale · route follows the railway', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}

// top-down schematic airfield (1940: four runways + five hangars; 2014: the new parallel runway)
function runwayTop(c, t, v, dur, still) {
  const tt = still ? 30 : t; c.fillStyle = '#2b3524'; c.fillRect(0, 0, W, H);
  const r = M.rng(4); for (let j = 0; j < 400; j++) { c.fillStyle = `rgba(${60 + r() * 30},${70 + r() * 30},40,.25)`; c.fillRect(r() * W, r() * H, 30 * SC, 3 * SC); }
  const cx = WIDE ? W * .5 : CX, cy = WIDE ? H * .55 : 920, L = (WIDE ? 760 : 720) * SC, rw = 34 * SC;
  const RW = v.newrw ? [[cx - 120 * SC, cy, Math.PI / 2, L * .9], [cx - 380 * SC, cy + 40 * SC, Math.PI / 2 + .02, L * .82], [cx, cy + 60 * SC, .1, L * .55]] : [[cx, cy, Math.PI / 2, L * .7], [cx - 60 * SC, cy - 40 * SC, .05, L * .7], [cx + 20 * SC, cy, Math.PI / 4, L * .6], [cx, cy + 20 * SC, -Math.PI / 4, L * .55]];
  RW.slice(0, v.count || RW.length).forEach(([x, y, a, len], j) => { const p = still ? 1 : M.seg(tt, .2 + j * .35, 1.0 + j * .35, 'outCubic'); if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#5c5f63'; c.fillRect(-len / 2, -rw / 2, len * p, rw); c.strokeStyle = '#fff'; c.lineWidth = 2 * SC; c.setLineDash([16 * SC, 14 * SC]); c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(-len / 2 + len * p, 0); c.stroke(); c.setLineDash([]); c.restore(); });
  if (v.hangars) for (let j = 0; j < v.hangars; j++) { const p = still ? 1 : M.seg(tt, 1.2 + j * .2, 1.5 + j * .2, 'outBack'); if (p <= 0) continue; const x = cx + (WIDE ? 260 : 200) * SC + (j % 3) * 70 * SC, y = cy - 200 * SC + Math.floor(j / 3) * 90 * SC; c.save(); c.translate(x, y); c.scale(p, p); c.fillStyle = '#c9a66b'; c.fillRect(-26 * SC, -20 * SC, 52 * SC, 40 * SC); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-26 * SC, 12 * SC, 52 * SC, 8 * SC); c.restore(); }
  if (v.newrw) { const p = still ? 1 : M.seg(tt, 1.4, 3.2, 'inOutCubic'), x = cx + 260 * SC, len = L * 1.25; c.save(); c.translate(x, cy); c.rotate(Math.PI / 2); c.shadowColor = GOLD; c.shadowBlur = 30; c.fillStyle = GOLD; c.fillRect(-len / 2, -rw * .6, len * p, rw * 1.2); c.shadowBlur = 0; c.strokeStyle = NAVY; c.lineWidth = 3 * SC; c.setLineDash([18 * SC, 14 * SC]); c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(-len / 2 + len * p, 0); c.stroke(); c.setLineDash([]); c.restore();
    if (p > .95) { M.text(c, 'MORE THAN 4 KM', x + 50 * SC, cy, { size: (WIDE ? 54 : 56) * SC, weight: 900, base: 'middle', color: GOLD, stroke: 7, strokeColor: '#06101f' }); M.text(c, '2014', x + 50 * SC, cy + 64 * SC, { size: (WIDE ? 40 : 44) * SC, weight: 800, base: 'middle', color: '#fff', stroke: 6, strokeColor: '#06101f' }); } }
  M.source(c, 'Schematic · not to scale · layout simplified', WIDE ? 60 : 50, WIDE ? H - 60 : 1450, { size: (WIDE ? 22 : 24) * SC, maxW: WIDE ? 1400 : 860 });
}
// low, fast dolly along an endless runway at dusk (hook)
function runwayDolly(c, t, dur) {
  const hz = H * (WIDE ? .46 : .42); skyFill(c, 'dusk', hz + 2); const g = c.createRadialGradient(W * .5, hz, 10, W * .5, hz, W * .6); g.addColorStop(0, 'rgba(255,170,100,.7)'); g.addColorStop(1, 'rgba(255,170,100,0)'); c.fillStyle = g; c.fillRect(0, 0, W, hz);
  drawRidge(c, R1, hz, H * (WIDE ? .07 : .05), t * 6, '#3d3550', '#c9a7a0', 2.2);
  c.fillStyle = '#2a2620'; c.fillRect(0, hz, W, H - hz); const vx = W * .5;
  c.fillStyle = '#4d4f53'; c.beginPath(); c.moveTo(vx - 6 * SC, hz); c.lineTo(vx + 6 * SC, hz); c.lineTo(W * (WIDE ? .95 : 1.3), H); c.lineTo(W * (WIDE ? .05 : -.3), H); c.closePath(); c.fill();
  const sp = t * 1.6; for (let j = 0; j < 14; j++) { const z = fr(j / 14 - sp * .25), d = z * z, y = hz + (H - hz) * d, wdt = (WIDE ? 10 : 8) * SC + 40 * SC * d; c.fillStyle = '#e9e4d8'; c.fillRect(vx - wdt / 2, y, wdt, Math.max(2, 70 * SC * d)); }
  for (let j = 0; j < 20; j++) { const z = fr(j / 20 - sp * .25), d = z * z, y = hz + (H - hz) * d, xo = (W * (WIDE ? .45 : .8)) * d; [vx - xo - 6, vx + xo + 6].forEach(x => { c.fillStyle = `rgba(255,236,170,${.4 + .6 * d})`; c.beginPath(); c.arc(x, y, (2 + 14 * d) * SC, 0, 7); c.fill(); c.fillStyle = `rgba(255,236,170,${.25 * d})`; c.fillRect(x - 2 * SC, y - 40 * SC * d, 4 * SC, 40 * SC * d); }); }
  c.fillStyle = 'rgba(6,14,28,.15)'; c.fillRect(0, 0, W, H);
}
