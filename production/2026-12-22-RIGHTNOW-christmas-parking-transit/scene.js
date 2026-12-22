/* 2026-12-22 Calgary Right Now (kind 3, something people run into this week): "Street parking this Friday? It's free."
 * Calgary Parking: on-street parking free Dec 25, Dec 26 (2026) and Jan 1 (2027); other restrictions still apply; holiday rates at its parkades/lots.
 * Calgary Transit Holiday Service 2026: buses and CTrains on a Sunday level of service Dec 25, Dec 26 and Jan 1; regular price.
 * Lead identity Data Explainer. Continuity: blue-dusk snowy street, plain vehicles and signs (no logos); gold = FREE / the answer.
 * Every on-screen figure maps to packages/2026-12-22-RIGHTNOW-christmas-parking-transit.md (claims C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = 510, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 5.2, 4.6, 4.2, 3.9];
const S = M.script([
  { text: "Parking on the street this Friday, Calgary? It's free.", dur: DURS[0] },
  { text: 'On Christmas Day and Boxing Day, street parking costs nothing. Other parking signs still apply.', dur: DURS[1] },
  { text: 'Buses and CTrains run a Sunday level of service both days, at the regular fare.', dur: DURS[2] },
  { text: "New Year's Day gets the same: free street parking and Sunday service.", dur: DURS[3] },
  { text: 'Getting around this Christmas: bus or car? Drop your thoughts below.', dur: DURS[4] },
], { lead: .2, gap: .15, tail: 1.3 });
const sc = S.scenes, GOLD = M.house.gold, RED = '#e2483d', GREEN = '#2fa866', NAVY = '#0b1f3a', INK = '#06101f';
const SRC_P = 'Source: Calgary Parking · holiday parking', SRC_T = 'Source: Calgary Transit · Holiday Service 2026';
{ const T0 = M.text; M.text = (c, ...a) => { c.lineJoin = 'round'; return T0(c, ...a); }; } // no mitre spikes on outlined type
const BULB = ['#ff5a4d', '#ffd24a', '#4fd07a', '#58b4ff', '#ff8ad0'];

function chipIn(c, s, t, t0, y, o = {}) { const p = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (p <= 0) return; c.save(); c.translate(CX, y + 40); c.scale(Math.max(.01, p), Math.max(.01, p)); M.chip(c, s, 0, -40, Object.assign({ align: 'center' }, o)); c.restore(); }
function bulbs(c, x0, y0, x1, y1, n, t, r = 8) {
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
/** dusk street: houses, snowbank, curb at y=1330, road below */
function street(c, t, zoom = 1, dim = 0) {
  const g = c.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#0b1a38'); g.addColorStop(.5, '#2c4a7c'); g.addColorStop(.85, '#b07a86'); g.addColorStop(1, '#f0b078'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(5); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.25 + r() * .5})`; c.beginPath(); c.arc(r() * W, r() * 620, 1 + r() * 2.2, 0, 7); c.fill(); }
  c.save(); c.translate(W / 2, 1100); c.scale(zoom, zoom); c.translate(-W / 2, -1100);
  house(c, -190, 1110, 350, 270, '#4a5f80', t, 0); house(c, 250, 1110, 420, 310, '#7b4a4a', t, 2); house(c, 770, 1110, 400, 280, '#5b6b52', t, 4);
  const s = c.createLinearGradient(0, 1080, 0, 1400); s.addColorStop(0, '#dfeaf6'); s.addColorStop(1, '#a9bfd9'); c.fillStyle = s; c.beginPath(); c.moveTo(-300, 1400); c.lineTo(-300, 1100); for (let x = -300; x <= W + 300; x += 60) c.lineTo(x, 1096 + Math.sin(x * .012) * 14); c.lineTo(W + 300, 1400); c.closePath(); c.fill();
  c.fillStyle = '#c3cfdd'; c.fillRect(-300, 1330, W + 600, 26); const rd = c.createLinearGradient(0, 1356, 0, H); rd.addColorStop(0, '#4b5a70'); rd.addColorStop(1, '#222e42'); c.fillStyle = rd; c.fillRect(-300, 1356, W + 600, 1200);
  c.fillStyle = 'rgba(235,243,252,.35)'; for (let x = -300; x < W + 300; x += 240) c.fillRect(x, 1640, 130, 14);
  c.restore(); if (dim) { c.fillStyle = `rgba(6,14,28,${dim})`; c.fillRect(0, 0, W, H); }
}
function paper(c, top, bot) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function ground(c, y, off = 0) { const g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#eef5fc'); g.addColorStop(1, '#8fa7c4'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + Math.sin((x + off) * .012) * 12); c.lineTo(W, H); c.closePath(); c.fill(); }
function tick(c, x, y, r, p) { if (p <= 0) return; c.save(); c.translate(x, y); const k = M.ease.outBack(M.clamp(p)); c.scale(k, k); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = GREEN; c.lineWidth = r * .28; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .38); c.lineTo(r * .5, -r * .36); c.stroke(); c.restore(); }
/** gold FREE stamp centred at x,y; p 0..1 slam-in */
function stamp(c, txt, x, y, size, p, rot = -.08, col = GOLD) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const k = M.lerp(1.9, 1, M.ease.outBack(M.clamp(p))); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2.5);
  M.text(c, txt, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col, stroke: size * .06, strokeColor: INK }); c.restore(); }
/** a plain parking-zone sign: pole from base up, plate with big P and a price plate (no logos) */
function pSign(c, x, base, s, price, t) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = '#7d8896'; c.fillRect(-9, -620, 18, 620); c.fillStyle = '#5b6573'; c.fillRect(-9, -620, 6, 620);
  c.fillStyle = '#f4f7fb'; M.rr(c, -130, -640, 260, 330, 18); c.fill(); c.strokeStyle = '#1a5fb4'; c.lineWidth = 10; M.rr(c, -120, -630, 240, 310, 14); c.stroke();
  M.text(c, 'P', 0, -470, { size: 230, weight: 900, align: 'center', base: 'middle', color: '#1a5fb4', shadow: false });
  c.fillStyle = '#eef2f7'; M.rr(c, -130, -290, 260, 120, 14); c.fill(); c.strokeStyle = '#2b313b'; c.lineWidth = 6; M.rr(c, -124, -284, 248, 108, 12); c.stroke();
  M.text(c, price, 0, -230, { size: 78, weight: 900, align: 'center', base: 'middle', color: price === '$0' ? '#13824a' : '#2b313b', shadow: false });
  c.fillStyle = 'rgba(255,255,255,.85)'; M.rr(c, -134, -650, 268, 26, 12); c.fill(); // snow on top
  c.restore();
}
/** a time-limit / no-stopping style sign (generic) */
function limitSign(c, x, base, s) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = '#7d8896'; c.fillRect(-9, -640, 18, 640);
  c.fillStyle = '#f4f7fb'; M.rr(c, -150, -680, 300, 380, 18); c.fill(); c.strokeStyle = RED; c.lineWidth = 12; M.rr(c, -138, -668, 276, 356, 14); c.stroke();
  c.strokeStyle = RED; c.lineWidth = 16; c.beginPath(); c.arc(0, -560, 70, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-50, -510); c.lineTo(50, -610); c.stroke();
  M.text(c, 'P', 0, -560, { size: 90, weight: 900, align: 'center', base: 'middle', color: '#2b313b', shadow: false });
  c.fillStyle = '#2b313b'; [-440, -400, -360].forEach((y, i) => c.fillRect(-100 + i * 10, y, 200 - i * 40, 16));
  c.restore();
}
/** a plain city bus, side view, facing right, standing on y=base */
function bus(c, x, base, s, t) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 4, 420, 22, 0, 0, 7); c.fill();
  const g = c.createLinearGradient(0, -330, 0, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfd8e3'); c.fillStyle = g; M.rr(c, -420, -330, 840, 300, 30); c.fill();
  c.fillStyle = '#5c6b7d'; c.fillRect(-420, -120, 840, 26);
  c.fillStyle = '#16304f'; for (let i = 0; i < 5; i++) { M.rr(c, -390 + i * 140, -300, 118, 120, 10); c.fill(); }
  c.fillStyle = '#ffe9a8'; for (let i = 0; i < 5; i++) { c.globalAlpha = .35; M.rr(c, -384 + i * 140, -294, 106, 108, 8); c.fill(); } c.globalAlpha = 1;
  c.fillStyle = '#1b2533'; M.rr(c, 330, -300, 80, 230, 12); c.fill(); // windshield/door
  c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(405, -60, 16, 0, 7); c.fill();
  const gl = c.createRadialGradient(470, -60, 0, 470, -60, 140); gl.addColorStop(0, 'rgba(255,230,150,.55)'); gl.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = gl; c.fillRect(330, -200, 280, 280);
  [-260, 250].forEach(wx => { c.save(); c.translate(wx, -28); c.rotate(t * 8); c.fillStyle = '#12161d'; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.fill(); c.fillStyle = '#8fa0b5'; c.beginPath(); c.arc(0, 0, 24, 0, 7); c.fill(); c.fillRect(-3, -44, 6, 88); c.restore(); });
  c.fillStyle = 'rgba(255,255,255,.9)'; M.rr(c, -410, -344, 820, 24, 12); c.fill();
  c.restore();
}
/** a plain two-car light-rail train, side view, facing right */
function train(c, x, base, s, t) {
  c.save(); c.translate(x, base); c.scale(s, s);
  for (let k = 0; k < 2; k++) { const ox = k * -900;
    const g = c.createLinearGradient(0, -360, 0, 0); g.addColorStop(0, '#e8edf3'); g.addColorStop(1, '#aab6c4'); c.fillStyle = g; M.rr(c, ox - 430, -360, 860, 320, 40); c.fill();
    c.fillStyle = '#34465c'; c.fillRect(ox - 430, -150, 860, 22);
    c.fillStyle = '#16304f'; for (let i = 0; i < 4; i++) { M.rr(c, ox - 380 + i * 190, -320, 150, 130, 10); c.fill(); }
    c.fillStyle = '#ffe9a8'; c.globalAlpha = .3; for (let i = 0; i < 4; i++) { M.rr(c, ox - 374 + i * 190, -314, 138, 118, 8); c.fill(); } c.globalAlpha = 1;
    [-300, 300].forEach(wx => { c.fillStyle = '#12161d'; c.beginPath(); c.arc(ox + wx - 40, -30, 30, 0, 7); c.arc(ox + wx + 40, -30, 30, 0, 7); c.fill(); }); }
  c.fillStyle = '#1b2533'; M.rr(c, 330, -330, 96, 200, 30); c.fill(); c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(420, -90, 14, 0, 7); c.fill();
  c.strokeStyle = '#3a4656'; c.lineWidth = 6; c.beginPath(); c.moveTo(-200, -360); c.lineTo(-120, -470); c.lineTo(-40, -360); c.stroke(); // pantograph
  c.restore();
  c.strokeStyle = '#2b313b'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, base - 470 * s); c.lineTo(W, base - 470 * s); c.stroke(); // overhead wire
}
/** a plain hatchback, facing left */
function car(c, x, base, s, col) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 4, 200, 14, 0, 0, 7); c.fill();
  c.fillStyle = col; M.rr(c, -200, -120, 400, 90, 26); c.fill(); c.beginPath(); c.moveTo(-120, -118); c.lineTo(-70, -200); c.lineTo(110, -200); c.lineTo(170, -118); c.closePath(); c.fill();
  c.fillStyle = '#16304f'; c.beginPath(); c.moveTo(-100, -122); c.lineTo(-62, -186); c.lineTo(20, -186); c.lineTo(20, -122); c.closePath(); c.fill(); c.beginPath(); c.moveTo(36, -122); c.lineTo(36, -186); c.lineTo(102, -186); c.lineTo(148, -122); c.closePath(); c.fill();
  c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(-196, -84, 10, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.9)'; M.rr(c, -70, -214, 180, 18, 9); c.fill();
  [-120, 120].forEach(wx => { c.fillStyle = '#12161d'; c.beginPath(); c.arc(wx, -30, 36, 0, 7); c.fill(); c.fillStyle = '#8fa0b5'; c.beginPath(); c.arc(wx, -30, 15, 0, 7); c.fill(); });
  c.restore();
}
/** calendar page column: two days sliding; cam 0..1 */
function days(c, t, d) {
  const CW = 860, p = M.seg(t, d * .35, d * .68, 'inOutCubic'), cam = p;
  [['FRI', 'DEC 25', 'CHRISTMAS DAY'], ['SAT', 'DEC 26', 'BOXING DAY']].forEach(([dow, date, name], i) => { const x = CX + (i - cam) * CW; if (x < -CW || x > W + CW) return;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, i ? '#123a63' : '#5a1e28'); g.addColorStop(1, i ? '#2a5c8f' : '#8f3034'); c.fillStyle = g; c.fillRect(x - CW / 2, 0, CW + 1, H);
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(x - CW / 2 - 3, 0, 6, H);
    M.text(c, dow, x, 330, { size: 140, weight: 900, align: 'center', color: '#fff' }); M.text(c, date, x, 480, { size: 210, weight: 900, align: 'center', color: '#fff' });
    M.text(c, name, x, 700, { size: 84, weight: 800, align: 'center', color: '#ffe1a0' });
    const t0 = i ? d * .64 : .25; stamp(c, 'FREE', x, 960, 240, M.seg(t, t0, t0 + .3, 'linear'), -.1);
  });
  ground(c, 1240, cam * CW);
  chipIn(c, 'ON-STREET PARKING', t, .1, 1120, { size: 56, bg: NAVY, color: '#fff' });
}

const A = 1.6, L1a = sc[1].sceneDur * .55, L2a = sc[2].sceneDur * .52;
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .18 }, scenes: [
  // S0a HOOK (frame 0): dusk street, parking sign, FREE stamp, DEC 25 (C1, C2)
  { dur: THUMB ? sc[0].sceneDur : A, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      const z = THUMB ? 1.04 : 1 + M.seg(t, 0, A, 'outCubic') * .08, shake = THUMB ? 0 : Math.sin(t * 70) * 10 * Math.exp(-Math.max(0, t - .1) * 9) * (t > .1 ? 1 : 0);
      c.save(); c.translate(shake, 0); street(c, t, z);
      car(c, 300, 1420, 1.1, '#8c2f2f'); pSign(c, 880, 1440, .92, '$0', t);
      c.fillStyle = 'rgba(8,16,36,.38)'; c.fillRect(0, 0, W, 860);
      M.kinetic(c, 'Street parking this Friday?', THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 1000, every: .07, highlight: ['street'], accent: GOLD });
      stamp(c, 'FREE', CX, 600, 280, THUMB ? 1 : M.seg(t, -.2, .15, 'linear'), -.07);
      const k = THUMB ? 1 : M.lerp(.7, 1, M.seg(t, 0, .3, 'outBack')); if (k > 0) { c.save(); c.translate(CX, 830); c.scale(k, k); M.text(c, 'DEC 25', 0, 0, { size: 170, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: INK }); c.restore(); }
      c.restore();
  } },
  // S0b: close on the sign, price plate shows $0 (C1)
  { dur: Math.max(.6, sc[0].sceneDur - A), trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      street(c, t, 1.6, .25); const p = M.seg(t, 0, .35, 'outCubic');
      pSign(c, CX, 1560, 1.7, '$0', t);
      chipIn(c, 'ON-STREET PARKING', t, .15, 200, { size: 64, bg: NAVY, color: '#fff' });
      stamp(c, 'FREE', CX, 380, 180, M.seg(t, .3, .6, 'linear'), .06);
      M.source(c, SRC_P, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S1a: calendar FRI DEC 25 -> SAT DEC 26, FREE on both (C1, C2)
  { dur: L1a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { days(c, t, L1a); M.source(c, SRC_P, 40, 1500, { size: 24, maxW: 960 }); } },
  // S1b: other signs still apply; parkades and lots: holiday rates (C3, C4)
  { dur: sc[1].sceneDur - L1a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      paper(c, '#2a0f14', '#6b1f24'); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = -6; i < 14; i++) { c.save(); c.translate(i * 180 + t * 30, 0); c.rotate(.35); c.fillRect(0, -400, 80, 2900); c.restore(); }
      ground(c, 1240, 0); limitSign(c, CX, 1330, 1.05 + t * .02);
      M.kinetic(c, 'Other signs still apply', t, CX, 300, { t0: -.05, size: 118, maxW: 980, every: .08, highlight: ['still'], accent: GOLD });
      M.source(c, 'Calgary Parking parkades and lots: holiday rates · some partner lots differ', 40, 1440, { size: 32, maxW: 960 });
      M.source(c, SRC_P, 40, 1540, { size: 24, maxW: 960 });
  } },
  // S2a: a bus crosses: SUNDAY SERVICE, FRI DEC 25 · SAT DEC 26 (C5)
  { dur: L2a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      street(c, t, 1.0); const bx = M.lerp(-500, 1500, M.seg(t, 0, L2a + .4, 'linear')); bus(c, bx, 1600, 1.0, t);
      c.fillStyle = 'rgba(8,16,36,.4)'; c.fillRect(0, 0, W, 900);
      M.kinetic(c, 'Sunday service', t, CX, 330, { t0: -.05, size: 150, maxW: 1000, every: .09, highlight: ['sunday'], accent: GOLD });
      chipIn(c, 'FRI DEC 25 · SAT DEC 26', t, .35, 700, { size: 58, bg: NAVY, color: '#fff' });
      M.source(c, SRC_T, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S2b: a train slides through: BUSES + CTRAINS, REGULAR FARE (C5, C6)
  { dur: sc[2].sceneDur - L2a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      paper(c, '#0b1a38', '#3a5f94'); const r = M.rng(9); for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${.2 + r() * .5})`; c.beginPath(); c.arc(r() * W, r() * 700, 1 + r() * 2, 0, 7); c.fill(); }
      ground(c, 1300, t * 200); c.fillStyle = '#3b4656'; c.fillRect(0, 1290, W, 14);
      train(c, M.lerp(1500, 560, M.seg(t, 0, .9, 'outCubic')), 1300, .9, t);
      chipIn(c, 'BUSES + CTRAINS', t, .05, 250, { size: 62, bg: NAVY, color: '#fff' });
      stamp(c, 'REGULAR FARE', CX, 470, 150, M.seg(t, .45, .75, 'linear'), -.05, '#fff');
      M.source(c, SRC_T, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S3: New Year's Day: same (C7)
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .35 }, draw: (c, t) => {
      paper(c, '#f3f6fb', '#c5d3e6'); c.fillStyle = RED; c.fillRect(0, 0, W, 600);
      for (let x = 60; x < W; x += 160) { c.fillStyle = '#7c1f1b'; c.beginPath(); c.arc(x, 70, 24, 0, 7); c.fill(); }
      const z = 1 + t * .02; c.save(); c.translate(CX, 380); c.scale(z, z); M.text(c, 'FRI JAN 1', 0, -60, { size: 170, weight: 900, align: 'center', base: 'middle', color: '#fff' }); M.text(c, "NEW YEAR'S DAY", 0, 110, { size: 84, weight: 800, align: 'center', base: 'middle', color: '#ffe1a0' }); c.restore();
      [['FREE STREET PARKING', 820, .5], ['SUNDAY SERVICE', 1040, .9]].forEach(([s, y, t0]) => { const p = M.seg(t, t0, t0 + .3, 'outCubic'); if (p <= 0) return; c.save(); c.globalAlpha = p; c.translate((1 - p) * -200, 0); M.text(c, s, 70, y, { size: s.length > 15 ? 80 : 96, weight: 900, color: NAVY, shadow: false }); c.restore(); tick(c, 950, y + 44, 56, M.seg(t, t0 + .2, t0 + .5, 'linear')); });
      M.source(c, 'Sources: Calgary Parking · holiday parking; Calgary Transit · Holiday Service 2026', 40, 1500, { size: 24, maxW: 960, color: NAVY });
  } },
  // S4 QUESTION: no end card (under 2:00); hold ~1.3 s after the voice
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      street(c, t, 1.1); bus(c, M.lerp(-500, 700, M.seg(t, 0, sc[4].sceneDur, 'outCubic')), 1660, .8, t); car(c, M.lerp(1400, 820, M.seg(t, .2, 2.2, 'outCubic')), 1820, .9, '#8c2f2f');
      c.fillStyle = 'rgba(8,16,30,.5)'; c.fillRect(0, 0, W, 1450);
      M.closer(c, 'Getting around this Christmas: bus or car?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['bus', 'car?'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = window.FILM.starts; return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .4, gain: -11 }, { t: .05, sfx: 'impact', gain: -5 }, { t: .12, sfx: 'stamp', gain: -8 },
  { t: s[1] - .1, sfx: 'whoosh', gain: -10 }, { t: s[1] + .35, sfx: 'stamp', gain: -8 },
  { t: s[2] - .1, sfx: 'whoosh', gain: -11 }, { t: s[2] + .3, sfx: 'stamp', gain: -7 }, { t: s[2] + L1a * .64, sfx: 'stamp', gain: -7 },
  { t: s[3] - .1, sfx: 'whoosh', gain: -11 }, { t: s[3] + .2, sfx: 'thud', gain: -8 },
  { t: s[4] - .1, sfx: 'whoosh', gain: -10 }, { t: s[4] + .3, sfx: 'pop', gain: -10 },
  { t: s[5] - .1, sfx: 'whoosh', gain: -10 }, { t: s[5] + .5, sfx: 'stamp', gain: -7 },
  { t: s[6] - .1, sfx: 'whoosh', gain: -11 }, { t: s[6] + .7, sfx: 'pop', gain: -9 }, { t: s[6] + 1.1, sfx: 'pop', gain: -9 },
  { t: s[7] - .1, sfx: 'whoosh', gain: -12 },
]; })();
