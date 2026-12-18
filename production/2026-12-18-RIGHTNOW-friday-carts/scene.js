/* 2026-12-18 Calgary Right Now (kind 3, a City service change people run into next week): "Carts out on Fridays? Not next week."
 * City of Calgary holiday cart pickup schedule 2026: Fri Dec 25 -> Mon Dec 28; Fri Jan 1 (2027) -> Mon Jan 4; no other pickup day changes.
 * Lead identity Data Explainer. Continuity: blue dusk street, plain carts (no logos); gold = new day, red = the day that's off, green = no change.
 * Every on-screen figure maps to packages/2026-12-18-RIGHTNOW-friday-carts.md.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = 510, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 4.4, 4.0, 2.6, 6.2, 2.3];
const S = M.script([
  { text: 'Carts out on Fridays, Calgary? Not next week.', dur: DURS[0] },
  { text: 'Next Friday is Christmas Day, so pickup moves to Monday, December twenty-eighth.', dur: DURS[1] },
  { text: "New Year's Day, too. That pickup moves to Monday, January fourth.", dur: DURS[2] },
  { text: 'Any other cart day? Nothing changes.', dur: DURS[3] },
  { text: 'And burned-out Christmas lights? Keep them out of the blue cart. City Eco Centres take them free.', dur: DURS[4] },
  { text: 'Who takes the carts out at your place?', dur: DURS[5] },
], { lead: .2, gap: .15, tail: 1.3 });
const sc = S.scenes, GOLD = M.house.gold, RED = '#e2483d', GREEN = '#2fa866', NAVY = '#0b1f3a', INK = '#06101f';
const BLUE_C = '#2468b4', BLACK_C = '#2b313b', GREEN_C = '#3c8f4d';
const SRC1 = 'Source: City of Calgary · holiday cart pickup schedule', SRC2 = 'Source: City of Calgary · holiday waste';
{ const T0 = M.text; M.text = (c, ...a) => { c.lineJoin = 'round'; return T0(c, ...a); }; } // no mitre spikes on outlined type
const BULB = ['#ff5a4d', '#ffd24a', '#4fd07a', '#58b4ff', '#ff8ad0'];

function chipIn(c, s, t, t0, y, o = {}) { const p = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (p <= 0) return; c.save(); c.translate(CX, y + 40); c.scale(Math.max(.01, p), Math.max(.01, p)); M.chip(c, s, 0, -40, Object.assign({ align: 'center' }, o)); c.restore(); }
function bulbs(c, x0, y0, x1, y1, n, t, r = 8) { // a string of lights between two points
  c.strokeStyle = 'rgba(10,16,28,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 14, x1, y1); c.stroke();
  for (let i = 0; i <= n; i++) { const u = i / n, x = M.lerp(x0, x1, u), y = M.lerp(y0, y1, u) + 14 * 2 * u * (1 - u) + 8, k = .65 + .35 * Math.sin(t * 5 + i * 2.1);
    const g = c.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, M.css(BULB[i % 5], .75 * k)); g.addColorStop(1, M.css(BULB[i % 5], 0)); c.fillStyle = g; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
    c.fillStyle = M.css(BULB[i % 5]); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }
function house(c, x, base, w, h, wall, t, seed) {
  c.fillStyle = wall; c.fillRect(x, base - h, w, h);
  c.fillStyle = '#e9f1fa'; c.beginPath(); c.moveTo(x - 34, base - h + 6); c.lineTo(x + w / 2, base - h - w * .42); c.lineTo(x + w + 34, base - h + 6); c.closePath(); c.fill();
  c.fillStyle = M.css(M.shade(wall, .82)); c.beginPath(); c.moveTo(x + 14, base - h + 6); c.lineTo(x + w / 2, base - h - w * .42 + 44); c.lineTo(x + w - 14, base - h + 6); c.closePath(); c.fill();
  [[.16, .28], [.6, .28]].forEach(([u, v]) => { const wx = x + w * u, wy = base - h + h * v - 10, ww = w * .24, wh = h * .3;
    const g = c.createRadialGradient(wx + ww / 2, wy + wh / 2, 5, wx + ww / 2, wy + wh / 2, ww * 1.5); g.addColorStop(0, 'rgba(255,214,130,.55)'); g.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = g; c.fillRect(wx - ww, wy - wh, ww * 3, wh * 3);
    c.fillStyle = '#ffd98a'; c.fillRect(wx, wy, ww, wh); c.fillStyle = M.css(M.shade(wall, .6)); c.fillRect(wx + ww / 2 - 3, wy, 6, wh); c.fillRect(wx, wy + wh / 2 - 3, ww, 6); });
  c.fillStyle = M.css(M.shade(wall, .5)); c.fillRect(x + w * .42, base - h * .34, w * .16, h * .34);
  bulbs(c, x - 34, base - h + 8, x + w / 2, base - h - w * .42 + 4, 7, t + seed, 9); bulbs(c, x + w / 2, base - h - w * .42 + 4, x + w + 34, base - h + 8, 7, t + seed + 1, 9);
}
function street(c, t, zoom = 1, dim = 0) {
  const g = c.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#0b1a38'); g.addColorStop(.5, '#2c4a7c'); g.addColorStop(.85, '#b07a86'); g.addColorStop(1, '#f0b078'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(5); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.25 + r() * .5})`; c.beginPath(); c.arc(r() * W, r() * 620, 1 + r() * 2.2, 0, 7); c.fill(); }
  c.save(); c.translate(W / 2, 1100); c.scale(zoom, zoom); c.translate(-W / 2, -1100);
  house(c, -190, 1110, 350, 270, '#4a5f80', t, 0); house(c, 250, 1110, 420, 310, '#7b4a4a', t, 2); house(c, 770, 1110, 400, 280, '#5b6b52', t, 4);
  const s = c.createLinearGradient(0, 1080, 0, 1400); s.addColorStop(0, '#dfeaf6'); s.addColorStop(1, '#a9bfd9'); c.fillStyle = s; c.beginPath(); c.moveTo(-300, 1400); c.lineTo(-300, 1100); for (let x = -300; x <= W + 300; x += 60) c.lineTo(x, 1096 + Math.sin(x * .012) * 14); c.lineTo(W + 300, 1400); c.closePath(); c.fill();
  c.fillStyle = '#c3cfdd'; c.fillRect(-300, 1330, W + 600, 26); const rd = c.createLinearGradient(0, 1356, 0, H); rd.addColorStop(0, '#4b5a70'); rd.addColorStop(1, '#222e42'); c.fillStyle = rd; c.fillRect(-300, 1356, W + 600, 1200);
  c.fillStyle = 'rgba(235,243,252,.35)'; for (let x = -300; x < W + 300; x += 240) c.fillRect(x, 1600, 130, 14);
  c.restore(); if (dim) { c.fillStyle = `rgba(6,14,28,${dim})`; c.fillRect(0, 0, W, H); }
}
/** a plain wheeled cart standing on y=base; s = scale (1 = 300 px tall); lid 0..1 open; roll = wheel angle */
function cart(c, x, base, s, col, o = {}) {
  c.save(); c.translate(x, base); c.rotate(o.tilt || 0); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 2, 120, 14, 0, 0, 7); c.fill();
  const g = c.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, M.css(M.shade(col, 1.25))); g.addColorStop(.55, M.css(col)); g.addColorStop(1, M.css(M.shade(col, .65)));
  c.fillStyle = g; c.beginPath(); c.moveTo(-100, -252); c.lineTo(100, -252); c.lineTo(80, -10); c.lineTo(-80, -10); c.closePath(); c.fill();
  c.strokeStyle = M.css(M.shade(col, .55), .6); c.lineWidth = 5; [-45, 0, 45].forEach(k => { c.beginPath(); c.moveTo(k * 1.1, -225); c.lineTo(k * .9, -40); c.stroke(); });
  c.save(); c.translate(104, -256); c.rotate((o.lid || 0) * 1.9); c.fillStyle = M.css(M.shade(col, 1.1)); M.rr(c, -218, -30, 226, 34, 14); c.fill(); c.fillStyle = M.css(M.shade(col, 1.5), .5); c.fillRect(-200, -26, 170, 6); c.restore();
  c.fillStyle = M.css(M.shade(col, .6)); M.rr(c, 92, -262, 40, 16, 8); c.fill();
  [-62, 62].forEach(wx => { c.save(); c.translate(wx, -22); c.rotate(o.roll || 0); c.fillStyle = '#12161d'; c.beginPath(); c.arc(0, 0, 27, 0, 7); c.fill(); c.fillStyle = '#8fa0b5'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.fillRect(-2, -22, 4, 44); c.restore(); });
  c.restore();
}
function redX(c, x, y, r, p, w = 34) { if (p <= 0) return; c.save(); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = RED; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18;
  const a = Math.min(1, p * 2), b = Math.max(0, p * 2 - 1); c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); c.stroke(); if (b > 0) { c.beginPath(); c.moveTo(x + r, y - r); c.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); c.stroke(); } c.restore(); }
function tick(c, x, y, r, p) { if (p <= 0) return; c.save(); c.translate(x, y); const k = M.ease.outBack(M.clamp(p)); c.scale(k, k); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = GREEN; c.lineWidth = r * .28; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .38); c.lineTo(r * .5, -r * .36); c.stroke(); c.restore(); }
function paper(c, top, bot) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function ground(c, y, off = 0) { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#eef5fc'); g.addColorStop(1, '#8fa7c4'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + Math.sin((x + off) * .012) * 12); c.lineTo(W, H); c.closePath(); c.fill(); }
/** full-bleed calendar strip: each day is a column that fills the frame height; cam = which column (0..3) is centred */
function strip(c, t, d, days, note, o = {}) {
  const CW = 760, p = M.seg(t, d * .42, d, 'inOutCubic'), cam = p * 3;
  days.forEach(([dow, num, mon], i) => { const x = CX + (i - cam) * CW, off = i === 0, on = i === 3; if (x < -CW || x > W + CW) return;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, off ? '#5a1e28' : on ? '#c98a12' : '#1b355c'); g.addColorStop(1, off ? '#8f3034' : on ? '#f2b632' : '#2a4c7d'); c.fillStyle = g; c.fillRect(x - CW / 2, 0, CW + 1, H);
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - CW / 2 - 3, 0, 6, H);
    M.text(c, dow, x, 300, { size: 130, weight: 900, align: 'center', color: '#fff' }); M.text(c, mon + ' ' + num, x, 440, { size: 200, weight: 900, align: 'center', color: '#fff' });
    if (off) { M.text(c, note, x, 680, { size: 84, weight: 800, align: 'center', color: '#ffe1a0' }); } });
  ground(c, 1150, cam * CW); const roll = cam * CW / 50, hop = Math.abs(Math.sin(roll * 1.3)) * 10 * Math.sin(Math.PI * p);
  [[BLUE_C, -250], [BLACK_C, 0], [GREEN_C, 250]].forEach(([col, dx], i) => cart(c, CX + dx, 1212 - hop * (i % 2 ? 1 : .6), 1.0, col, { roll, tilt: .1 * Math.sin(Math.PI * p) }));
  if (p < .4) redX(c, CX - cam * CW, 500, 200, M.seg(t, .2, .55, 'outCubic'), 26);
}
/** gold landing shot: the new pickup day, huge */
function landing(c, t, dow, date) {
  paper(c, '#c07f0c', '#f7c64d'); c.save(); c.translate(CX, 760); for (let i = 0; i < 16; i++) { c.rotate(Math.PI / 8); c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -130 + Math.sin(t) * 10); c.lineTo(1700, 130); c.closePath(); c.fill(); } c.restore();
  const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.35, 1, k) * (1 + t * .012); c.save(); c.translate(CX, 640); c.scale(s, s);
  M.text(c, dow, 0, -190, { size: 190, weight: 900, align: 'center', base: 'middle', color: NAVY, shadow: false }); M.text(c, date, 0, 30, { size: 270, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 12, strokeColor: '#0b1f3a' }); c.restore();
  chipIn(c, 'NEW PICKUP DAY', t, .2, 830, { size: 60, bg: NAVY, color: '#fff' });
  ground(c, 1150, 0); [[BLUE_C, -250], [BLACK_C, 0], [GREEN_C, 250]].forEach(([col, dx], i) => { const b = M.seg(t, .05 + i * .07, .4 + i * .07, 'outBack'); cart(c, CX + dx, 1212 - (1 - b) * 90, 1.0, col, {}); });
}
/** a tangle of old holiday lights centred at x,y */
function tangle(c, x, y, s, t, lit) { c.save(); c.translate(x, y); c.scale(s, s); const r = M.rng(17), pts = []; for (let i = 0; i < 26; i++) { const a = i * 2.4 + r() * .8, q = 40 + r() * 95; pts.push([Math.cos(a) * q * 1.25, Math.sin(a) * q * .8]); }
  c.strokeStyle = '#1e5a34'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([a, b], i) => { const n = pts[(i + 1) % pts.length]; i ? c.quadraticCurveTo(a, b, (a + n[0]) / 2, (b + n[1]) / 2) : c.moveTo(a, b); }); c.lineTo(215, 30); c.stroke();
  c.fillStyle = '#2a2f38'; c.fillRect(210, 18, 34, 24); c.fillStyle = '#c9d2df'; c.fillRect(244, 22, 14, 5); c.fillRect(244, 33, 14, 5);
  pts.forEach(([a, b], i) => { const on = lit && i % 3 === 0; c.fillStyle = M.css(M.shade(BULB[i % 5], on ? 1 : .62)); c.beginPath(); c.ellipse(a, b, 11, 16, i, 0, 7); c.fill(); }); c.restore(); }

const A = 1.55, L1a = sc[1].sceneDur * .52, L2a = sc[2].sceneDur * .52, L4a = sc[4].sceneDur * .62;
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .18 }, scenes: [
  // S0a HOOK (frame 0): dusk street, three carts bouncing to the curb (C1)
  { dur: THUMB ? sc[0].sceneDur : A, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      street(c, t, THUMB ? 1.05 : 1 + M.seg(t, 0, A, 'outCubic') * .09); c.fillStyle = 'rgba(8,16,36,.35)'; c.fillRect(0, 0, W, 760);
      [[BLUE_C, -270], [BLACK_C, 0], [GREEN_C, 270]].forEach(([col, dx], i) => { const b = THUMB ? 1 : M.seg(t, -.12 + i * .09, .28 + i * .09, 'outBack'); cart(c, CX + dx, 1235 - (1 - b) * 130, 1.12, col, { lid: THUMB ? 0 : .25 * Math.max(0, Math.sin((t - .3 - i * .09) * 12)) * Math.exp(-(t - .3) * 5) }); });
      M.kinetic(c, 'Friday carts?', THUMB ? 9 : t, CX, 290, { t0: -.12, size: 140, maxW: 960, every: .09, highlight: ['friday'], accent: GOLD });
      if (THUMB) { M.text(c, 'NOW MON', CX, 470, { size: 120, weight: 900, align: 'center', color: '#fff', stroke: 8, strokeColor: INK }); M.text(c, 'DEC 28', CX, 590, { size: 250, weight: 900, align: 'center', color: GOLD, stroke: 12, strokeColor: INK }); }
      else { M.kinetic(c, 'Not next week.', t, CX, 445, { t0: .36, size: 120, maxW: 980, every: .07, color: '#fff' });
        const k = M.lerp(1.15, 1, M.seg(t, 0, .3, 'outBack')); c.save(); c.translate(CX, 740); c.scale(k, k); M.text(c, 'DEC 25', 0, 0, { size: 270, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 12, strokeColor: INK }); c.restore(); }
  } },
  // S0b: the calendar page for Friday Dec 25 fills the frame and gets struck out (C1)
  { dur: Math.max(.6, sc[0].sceneDur - A), trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      paper(c, '#f3f6fb', '#c5d3e6'); c.fillStyle = RED; c.fillRect(0, 0, W, 560);
      for (let x = 60; x < W; x += 160) { c.fillStyle = '#7c1f1b'; c.beginPath(); c.arc(x, 70, 24, 0, 7); c.fill(); }
      const z = 1 + t * .03; c.save(); c.translate(CX, 800); c.scale(z, z); M.text(c, 'FRI', 0, -400, { size: 210, weight: 900, align: 'center', base: 'middle', color: '#fff' }); M.text(c, 'DEC 25', 0, 10, { size: 290, weight: 900, align: 'center', base: 'middle', color: NAVY, shadow: false }); c.restore();
      redX(c, CX, 810, 320, M.seg(t, .25, .6, 'outCubic'), 46); M.source(c, SRC1, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S1a: the carts leave Friday the 25th and roll along the calendar (C1)
  { dur: L1a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { strip(c, t, L1a + .1, [['FRI', 25, 'DEC'], ['SAT', 26, 'DEC'], ['SUN', 27, 'DEC'], ['MON', 28, 'DEC']], 'CHRISTMAS DAY'); M.source(c, SRC1, 40, 1500, { size: 24, maxW: 960 }); } },
  // S1b: landing on Monday, December 28 (C1)
  { dur: sc[1].sceneDur - L1a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => { landing(c, t, 'MON', 'DEC 28'); M.source(c, SRC1, 40, 1500, { size: 24, maxW: 960 }); } },
  // S2a: New Year's Day (C2)
  { dur: L2a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { strip(c, t, L2a + .1, [['FRI', 1, 'JAN'], ['SAT', 2, 'JAN'], ['SUN', 3, 'JAN'], ['MON', 4, 'JAN']], "NEW YEAR'S DAY"); M.source(c, SRC1, 40, 1500, { size: 24, maxW: 960 }); } },
  // S2b: landing on Monday, January 4 (C2)
  { dur: sc[2].sceneDur - L2a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => { landing(c, t, 'MON', 'JAN 4'); M.source(c, SRC1, 40, 1500, { size: 24, maxW: 960 }); } },
  // S3: any other day, no change: the two Thursdays the City names (C3, C7)
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .35 }, draw: (c, t) => {
      paper(c, '#12603a', '#2fa866'); c.fillStyle = 'rgba(255,255,255,.07)'; for (let i = -6; i < 14; i++) { c.save(); c.translate(i * 180 + t * 30, 0); c.rotate(.35); c.fillRect(0, -400, 80, 2900); c.restore(); }
      M.kinetic(c, 'Not a Friday?', t, CX, 290, { t0: -.05, size: 130, maxW: 960, every: .08 });
      [['THU DEC 24', 530, .3], ['THU DEC 31', 750, .5]].forEach(([s, y, t0]) => { const p = M.seg(t, t0, t0 + .3, 'outCubic'); if (p <= 0) return; c.save(); c.globalAlpha = p; c.translate((1 - p) * -200, 0); M.text(c, s, 90, y, { size: 124, weight: 900, color: '#fff' }); c.restore(); tick(c, 880, y + 70, 64, M.seg(t, t0 + .2, t0 + .5, 'linear')); });
      const k = M.seg(t, .95, 1.25, 'outBack'); if (k > 0) { c.save(); c.translate(CX, 1050); c.rotate(-.05); c.scale(k, k); M.text(c, 'NO CHANGE', 0, 0, { size: 150, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 10, strokeColor: INK }); c.restore(); }
      M.source(c, 'Homes with City carts: check your schedule for which go out. Condo or private hauler? Check with your building or hauler.', 40, 1470, { size: 30, maxW: 960 }); M.source(c, SRC1, 40, 1580, { size: 24, maxW: 960 });
  } },
  // S4a: old lights never go in the blue cart (C4)
  { dur: L4a, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      street(c, t, 1.5, .28); const hit = L4a * .5, lid = t < hit ? .85 : M.lerp(.85, 0, M.seg(t, hit, hit + .18, 'inQuad'));
      cart(c, CX, 1238, 1.75, BLUE_C, { lid, tilt: t > hit ? Math.sin((t - hit) * 30) * .02 * Math.exp(-(t - hit) * 6) : 0 });
      const y = t < hit ? M.lerp(380, 600, M.seg(t, 0, hit, 'inQuad')) : 600 - Math.sin(Math.min(1, (t - hit) / .7) * Math.PI) * 110 - M.seg(t, hit, hit + .7) * 60, x = CX + (t > hit ? M.seg(t, hit, hit + .7, 'outCubic') * -40 : 0);
      tangle(c, x, y, 1.25, t, false); redX(c, CX, 1010, 150, M.seg(t, hit + .1, hit + .4, 'outCubic'), 40);
      if (t > hit) { const p = M.seg(t, hit, hit + .25, 'outBack'); c.save(); c.translate(CX, 340); c.scale(p, p); M.text(c, 'NOT IN BLUE', 0, 0, { size: 140, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: RED }); c.restore(); }
      M.source(c, SRC2, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S4b: City Eco Centre takes them free (C5, C6)
  { dur: sc[4].sceneDur - L4a, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      paper(c, '#0d2745', '#2f6b7a'); ground(c, 1150, 0);
      c.fillStyle = '#d8e2ec'; c.beginPath(); c.moveTo(-40, 560); c.lineTo(W + 40, 470); c.lineTo(W + 40, 540); c.lineTo(-40, 630); c.closePath(); c.fill(); c.fillStyle = '#24506b'; c.beginPath(); c.moveTo(-40, 630); c.lineTo(W + 40, 540); c.lineTo(W + 40, 1160); c.lineTo(-40, 1160); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 70) c.fillRect(x, 640, 6, 520);
      M.kinetic(c, 'City Eco Centre', t, CX, 300, { t0: -.05, size: 118, maxW: 980, every: .07 });
      const drop = M.seg(t, 0, .45, 'inQuad'); tangle(c, CX, M.lerp(560, 930, drop), 1.1, t, false);
      c.fillStyle = '#1b7a55'; c.beginPath(); c.moveTo(CX - 330, 940); c.lineTo(CX + 330, 940); c.lineTo(CX + 285, 1240); c.lineTo(CX - 285, 1240); c.closePath(); c.fill(); c.fillStyle = '#2aa273'; c.fillRect(CX - 350, 915, 700, 44);
      const k = M.seg(t, .5, .8, 'outBack'); if (k > 0) { c.save(); c.translate(CX, 1090); c.rotate(-.08); c.scale(M.lerp(1.8, 1, k), M.lerp(1.8, 1, k)); c.globalAlpha = Math.min(1, k * 2); M.text(c, 'FREE', 0, 0, { size: 200, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 12, strokeColor: INK }); c.restore(); }
      chipIn(c, 'NO ECO CENTRE TRIP? BLACK CART', t, .75, 700, { size: 48, bg: '#12161d', color: '#fff', outline: '#fff' });
      M.source(c, SRC2, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S5 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      street(c, t, 1.12); const off = M.lerp(-620, 0, M.seg(t, 0, 1.3, 'outCubic')); [[BLUE_C, -270], [BLACK_C, 0], [GREEN_C, 270]].forEach(([col, dx]) => cart(c, CX + dx + off, 1720, 1.15, col, { roll: off / 30, tilt: off < -4 ? .08 : 0 }));
      c.fillStyle = 'rgba(8,16,30,.5)'; c.fillRect(0, 0, W, 1400);
      M.closer(c, 'Who takes the carts out at your place?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['who'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3) M.header(c, window.LOGO, W, H);
  if (info.index < 9) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = window.FILM.starts; return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .4, gain: -11 }, { t: .05, sfx: 'impact', gain: -5 }, { t: .2, sfx: 'thud', gain: -10 }, { t: .45, sfx: 'pop', gain: -9 },
  { t: s[1] - .1, sfx: 'whoosh', gain: -10 }, { t: s[1] + .3, sfx: 'stamp', gain: -7 },
  { t: s[2] - .1, sfx: 'whoosh', gain: -11 }, { t: s[2] + L1a * .45, sfx: 'ticks', dur: .8, gain: -15 }, { t: s[3], sfx: 'impact', gain: -6 }, { t: s[3] + .25, sfx: 'ping', gain: -10 },
  { t: s[4] - .1, sfx: 'whoosh', gain: -11 }, { t: s[4] + L2a * .45, sfx: 'ticks', dur: .8, gain: -15 }, { t: s[5], sfx: 'impact', gain: -6 }, { t: s[5] + .25, sfx: 'ping', gain: -10 },
  { t: s[6] - .1, sfx: 'whoosh', gain: -10 }, { t: s[6] + .5, sfx: 'pop', gain: -9 }, { t: s[6] + .7, sfx: 'pop', gain: -9 }, { t: s[6] + 1.0, sfx: 'stamp', gain: -8 },
  { t: s[7] - .1, sfx: 'whoosh', gain: -10 }, { t: s[7] + L4a * .5 + .15, sfx: 'thud', gain: -6 },
  { t: s[8] + .4, sfx: 'thud', gain: -9 }, { t: s[8] + .55, sfx: 'stamp', gain: -6 }, { t: s[9] - .1, sfx: 'whoosh', gain: -12 },
]; })();
