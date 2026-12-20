/* 2026-12-20 Calgary Right Now (kind 5, "the catch"): "Frozen pond near you, Calgary? Here's the catch."
 * City of Calgary news release Dec 17, 2026 + calgary.ca/stormpondsafety: more than 350 storm ponds; they collect runoff;
 * water moves between inlet and outlet pipes, levels change, air gaps weaken the ice; road salt in the water eats at it;
 * ice can look solid and still be unsafe; stay off; skate at rinks where ice thickness is regularly monitored.
 * Lead identity Data Explainer. Continuity: blue dusk community, stylised pond (no map: the City publishes no pond locations);
 * cut-away look: navy water, white ice, gold labels, cyan flow. Every on-screen figure maps to packages/2026-12-20-RIGHTNOW-storm-ponds.md.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = 510, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.9, 5.6, 5.3, 4.4, 4.2, 2.4];
const S = M.script([
  { text: "Frozen pond near you, Calgary? Here's the catch.", dur: DURS[0] },
  { text: "It might be one of Calgary's more than three hundred and fifty storm ponds. They collect runoff.", dur: DURS[1] },
  { text: 'Under the ice, water keeps moving between pipes. Levels change, and air gaps weaken the ice.', dur: DURS[2] },
  { text: 'Road salt eats away at it too. It can look solid and still be unsafe.', dur: DURS[3] },
  { text: 'The City says stay off. Skate at a rink where the ice is checked.', dur: DURS[4] },
  { text: 'Is there a storm pond near you? Yes or no?', dur: DURS[5] },
], { lead: .2, gap: .15, tail: 1.3 });
const sc = S.scenes, GOLD = M.house.gold, RED = '#e2483d', NAVY = '#0b1f3a', INK = '#06101f', CYAN = '#5fd4ff';
const SRC = 'Source: City of Calgary news release, Dec 17, 2026 · storm pond safety page';
{ const T0 = M.text; M.text = (c, ...a) => { c.lineJoin = 'round'; return T0(c, ...a); }; }

function chipIn(c, s, t, t0, y, o = {}) { const p = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (p <= 0) return; c.save(); c.translate(CX, y + 40); c.scale(Math.max(.01, p), Math.max(.01, p)); M.chip(c, s, 0, -40, Object.assign({ align: 'center' }, o)); c.restore(); }
function stamp(c, s, t, t0, x, y, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot || -.05); const z = M.lerp(1.7, 1, k); c.scale(z, z); c.globalAlpha = Math.min(1, k * 2);
  M.text(c, s, 0, 0, { size: o.size || 140, weight: 900, align: 'center', base: 'middle', color: o.color || '#fff', stroke: o.stroke || 10, strokeColor: o.strokeColor || INK }); c.restore(); }
function paper(c, top, bot) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function sky(c) { const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0a1834'); g.addColorStop(.55, '#2b4a7d'); g.addColorStop(.9, '#a97a8c'); g.addColorStop(1, '#e9a77a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(9); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${.2 + r() * .5})`; c.beginPath(); c.arc(r() * W, r() * 560, 1 + r() * 2, 0, 7); c.fill(); } }
function house(c, x, base, w, h, wall) {
  c.fillStyle = wall; c.fillRect(x, base - h, w, h);
  c.fillStyle = '#e6eef8'; c.beginPath(); c.moveTo(x - 26, base - h + 5); c.lineTo(x + w / 2, base - h - w * .4); c.lineTo(x + w + 26, base - h + 5); c.closePath(); c.fill();
  [[.15, .3], [.6, .3]].forEach(([u, v]) => { const wx = x + w * u, wy = base - h + h * v, ww = w * .24, wh = h * .3;
    const g = c.createRadialGradient(wx + ww / 2, wy + wh / 2, 4, wx + ww / 2, wy + wh / 2, ww * 1.6); g.addColorStop(0, 'rgba(255,214,130,.5)'); g.addColorStop(1, 'rgba(255,214,130,0)'); c.fillStyle = g; c.fillRect(wx - ww, wy - wh, ww * 3, wh * 3);
    c.fillStyle = '#ffd98a'; c.fillRect(wx, wy, ww, wh); });
}
function tree(c, x, base, s) { c.save(); c.translate(x, base); c.scale(s, s); c.strokeStyle = '#1a2338'; c.lineCap = 'round';
  const br = (l, a, w, d) => { if (d > 5) return; c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l); c.stroke(); c.save(); c.translate(0, -l); [-.45, .38].forEach((k, i) => { c.save(); c.rotate(k + (d % 2 ? .1 : -.08)); br(l * .72, a, w * .66, d + 1); c.restore(); }); c.restore(); };
  br(120, 0, 14, 0); c.restore(); }
/** the hero: a frozen community pond at dusk, seen from the bank */
function pondScene(c, t, zoom = 1) {
  sky(c); c.save(); c.translate(W / 2, 1000); c.scale(zoom, zoom); c.translate(-W / 2, -1000);
  c.fillStyle = '#c9d7e8'; c.beginPath(); c.moveTo(-300, 900); for (let x = -300; x <= W + 300; x += 80) c.lineTo(x, 760 + Math.sin(x * .006) * 40); c.lineTo(W + 300, 900); c.closePath(); c.fill();
  [[-120, 260, 190, '#4a5f80'], [140, 300, 220, '#7b4a4a'], [420, 260, 200, '#5b6b52'], [680, 290, 210, '#6a5a7a'], [930, 260, 190, '#4a6a7a']].forEach(([x, w, h, col]) => house(c, x, 880, w * .9, h, col));
  const sn = c.createLinearGradient(0, 860, 0, H); sn.addColorStop(0, '#e8f0fa'); sn.addColorStop(1, '#9fb6d2'); c.fillStyle = sn; c.fillRect(-300, 870, W + 600, 1300);
  tree(c, 60, 990, 1.4); tree(c, 980, 1010, 1.6); tree(c, 840, 960, 1.0);
  // the pond (ice)
  const ig = c.createLinearGradient(0, 1080, 0, 1560); ig.addColorStop(0, '#bfe0f3'); ig.addColorStop(.5, '#8fbcd9'); ig.addColorStop(1, '#6d9cc0'); c.fillStyle = ig;
  c.beginPath(); c.ellipse(W / 2, 1320, 660, 250, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 8; c.beginPath(); c.ellipse(W / 2, 1320, 660, 250, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  c.save(); c.beginPath(); c.ellipse(W / 2, 1320, 660, 250, 0, 0, 7); c.clip();
  const sh = ((((t * 120) % 1600) + 1600) % 1600) - 400; const sg = c.createLinearGradient(sh - 200, 0, sh + 200, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.45)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sg; c.fillRect(0, 1060, W, 520);
  c.fillStyle = 'rgba(240,248,255,.55)'; [[300, 1260, 120, 30], [700, 1390, 160, 34], [560, 1210, 90, 20]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, .1, 0, 7); c.fill(); }); c.restore();
  // pathway on the near bank
  c.strokeStyle = '#b3c3d6'; c.lineWidth = 70; c.lineCap = 'round'; c.beginPath(); c.moveTo(-100, 1760); c.quadraticCurveTo(W / 2, 1560, W + 100, 1800); c.stroke();
  c.restore();
}
/** full-frame cut-away of the pond: ground at top, ice, water with inlet (left) and outlet (right) pipes.
 *  o.flow 0..1 particle speed; o.level 0..1 water-line wobble (air gaps); o.salt 0..1 salty runoff; o.thin 0..1 ice thinning */
const ICE_Y = 660;
function cutaway(c, t, o = {}) {
  const sk = c.createLinearGradient(0, 0, 0, ICE_Y); sk.addColorStop(0, '#0d2147'); sk.addColorStop(1, '#3a5f93'); c.fillStyle = sk; c.fillRect(0, 0, W, ICE_Y);
  // banks
  c.fillStyle = '#e5eef9'; c.beginPath(); c.moveTo(0, ICE_Y - 70); c.lineTo(170, ICE_Y - 40); c.lineTo(230, ICE_Y + 10); c.lineTo(0, ICE_Y + 10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W, ICE_Y - 70); c.lineTo(W - 170, ICE_Y - 40); c.lineTo(W - 230, ICE_Y + 10); c.lineTo(W, ICE_Y + 10); c.closePath(); c.fill();
  // earth
  const eg = c.createLinearGradient(0, ICE_Y, 0, H); eg.addColorStop(0, '#5a4636'); eg.addColorStop(1, '#2e241c'); c.fillStyle = eg; c.fillRect(0, ICE_Y, W, H - ICE_Y);
  // water basin
  const BOT = 1620; c.save(); c.beginPath(); c.moveTo(-10, ICE_Y); c.lineTo(W + 10, ICE_Y); c.lineTo(W + 10, BOT - 260); c.quadraticCurveTo(W / 2, BOT + 120, -10, BOT - 260); c.closePath(); c.clip();
  const wg = c.createLinearGradient(0, ICE_Y, 0, BOT); wg.addColorStop(0, '#1d5a8f'); wg.addColorStop(1, '#0a2446'); c.fillStyle = wg; c.fillRect(0, ICE_Y, W, BOT - ICE_Y + 50);
  // water line under the ice: wobbles to open air gaps
  const ice = M.lerp(70, 34, o.thin || 0), lv = o.level || 0;
  const wl = x => ICE_Y + ice + lv * (24 + 70 * Math.max(0, Math.sin(x * .011 + t * 1.6)) * (.75 + .25 * Math.sin(t * 2.3)));
  if (lv > 0) { c.fillStyle = '#04070d'; c.beginPath(); c.moveTo(0, ICE_Y + ice); for (let x = 0; x <= W; x += 12) c.lineTo(x, ICE_Y + ice); for (let x = W; x >= 0; x -= 12) c.lineTo(x, wl(x)); c.closePath(); c.fill(); }
  // flow particles from inlet (left) to outlet (right)
  const r = M.rng(4), sp = o.flow || 0;
  for (let i = 0; i < 90; i++) { const y0 = ICE_Y + ice + 70 + r() * 640, ph = r(), x = ((((ph * W * 1.3 + t * sp * 420) % (W * 1.3)) + W * 1.3) % (W * 1.3)) - W * .15; const len = 30 + r() * 40;
    if (sp > 0) { c.strokeStyle = M.css(CYAN, .35 + r() * .4); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y0 + Math.sin(x * .01 + i) * 14); c.lineTo(x + len, y0 + Math.sin((x + len) * .01 + i) * 14); c.stroke(); } }
  if (o.salt) { const rs = M.rng(11); for (let i = 0; i < 160; i++) { const ph = rs(), x = ((((ph * W + t * 260) % (W * 1.1)) + W * 1.1) % (W * 1.1)) - 40, y = ICE_Y + ice + 20 + rs() * 600 - Math.max(0, (x - 100)) * .25 * rs();
      c.fillStyle = `rgba(255,255,255,${(.5 + rs() * .5) * o.salt})`; c.fillRect(x, Math.max(ICE_Y + ice + 6, y), 6, 6); } }
  c.restore();
  // mud bottom line
  c.strokeStyle = '#7a5a3e'; c.lineWidth = 10; c.beginPath(); c.moveTo(-10, BOT - 260); c.quadraticCurveTo(W / 2, BOT + 120, W + 10, BOT - 260); c.stroke();
  // ice slab
  const ig = c.createLinearGradient(0, ICE_Y, 0, ICE_Y + ice); ig.addColorStop(0, '#f4fbff'); ig.addColorStop(1, '#a9d3ee'); c.fillStyle = ig; c.fillRect(0, ICE_Y, W, ice);
  c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(0, ICE_Y - 8, W, 10);
  // pipes
  const pipe = (x0, x1, y, dir) => { c.fillStyle = '#3d4a5c'; c.fillRect(Math.min(x0, x1), y - 46, Math.abs(x1 - x0), 92); c.fillStyle = '#5d6c80'; c.fillRect(Math.min(x0, x1), y - 46, Math.abs(x1 - x0), 18);
    c.fillStyle = '#1b222c'; c.beginPath(); c.ellipse(x1, y, 18, 46, 0, 0, 7); c.fill(); };
  pipe(-20, 150, 1010, 1); pipe(W + 20, W - 150, 1130, -1);
}
function label(c, s, x, y, t, t0, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 50, bg: GOLD, color: NAVY }, o)); c.restore(); }
function arrow(c, x0, y0, x1, y1, p, col = CYAN, w = 16) { if (p <= 0) return; const x = M.lerp(x0, x1, p), y = M.lerp(y0, y1, p), a = Math.atan2(y1 - y0, x1 - x0);
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(w * 2.2, 0); c.lineTo(-w, -w * 1.8); c.lineTo(-w, w * 1.8); c.closePath(); c.fill(); c.restore(); }
function sign(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3b4250'; c.fillRect(-14, 0, 28, 520);
  c.fillStyle = '#fff'; M.rr(c, -330, -330, 660, 360, 30); c.fill(); c.fillStyle = RED; M.rr(c, -310, -310, 620, 320, 22); c.fill();
  M.text(c, 'THE CITY OF CALGARY SAYS', 0, -255, { size: 38, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false });
  M.text(c, 'STAY OFF', 0, -110, { size: 150, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore(); }
function rink(c, t) {
  sky(c); c.fillStyle = '#d4e1ef'; c.fillRect(0, 900, W, H);
  // floodlights
  [[120, 520], [W - 120, 520]].forEach(([x, y]) => { c.fillStyle = '#2a3242'; c.fillRect(x - 8, y, 16, 520); const g = c.createRadialGradient(x, y, 10, x, y + 400, 700); g.addColorStop(0, 'rgba(255,245,210,.55)'); g.addColorStop(1, 'rgba(255,245,210,0)'); c.fillStyle = g; c.fillRect(0, y, W, 1100); c.fillStyle = '#fff6d8'; c.fillRect(x - 40, y - 20, 80, 30); });
  // rink surface + boards (full bleed, rink fills the lower frame)
  c.fillStyle = '#eaf6ff'; c.beginPath(); c.moveTo(-60, 1080); c.lineTo(W + 60, 1080); c.lineTo(W + 260, H + 40); c.lineTo(-260, H + 40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,200,230,.6)'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(100 + i * 120, 1100); c.lineTo(-100 + i * 180, H); c.stroke(); }
  c.fillStyle = '#ffffff'; c.fillRect(-60, 1020, W + 120, 66); c.fillStyle = '#c0392b'; c.fillRect(-60, 1070, W + 120, 14);
  c.fillStyle = '#b8323a'; c.fillRect(W / 2 - 6, 1100, 12, 820);
  // skater silhouette gliding
  const x = M.lerp(-80, W + 80, (((t * .28) % 1) + 1) % 1), y = 1420; c.save(); c.translate(x, y); c.fillStyle = '#0f1a2c';
  c.beginPath(); c.arc(0, -230, 34, 0, 7); c.fill(); c.save(); c.rotate(.25); M.rr(c, -34, -200, 68, 170, 30); c.fill(); c.restore();
  c.lineWidth = 26; c.lineCap = 'round'; c.strokeStyle = '#0f1a2c'; c.beginPath(); c.moveTo(20, -50); c.lineTo(-40, 60); c.lineTo(-20, 150); c.stroke(); c.beginPath(); c.moveTo(30, -50); c.lineTo(110, 40); c.lineTo(190, 60); c.stroke();
  c.beginPath(); c.moveTo(0, -170); c.lineTo(-110, -120); c.stroke(); c.beginPath(); c.moveTo(10, -170); c.lineTo(120, -210); c.stroke(); c.restore();
}

const A = 1.55, L1a = sc[1].sceneDur * .5, L2a = sc[2].sceneDur * .5, L3a = sc[3].sceneDur * .5, L4a = sc[4].sceneDur * .45;
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .16 }, scenes: [
  // S0a HOOK (frame 0): the frozen community pond, pushing in; FROZEN on screen at 0.0, 350+ slams (C1, C9)
  { dur: THUMB ? sc[0].sceneDur : A, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      pondScene(c, t, THUMB ? 1.04 : 1 + M.seg(t, 0, A, 'outCubic') * .1); c.fillStyle = 'rgba(8,16,36,.32)'; c.fillRect(0, 0, W, 900);
      M.kinetic(c, 'Frozen pond near you?', THUMB ? 9 : t, CX, THUMB ? 340 : 250, { t0: -.12, size: 136, maxW: 960, every: .08, highlight: ['frozen'], accent: GOLD });
      const k = THUMB ? 1 : M.lerp(1.4, 1, M.seg(t, .15, .45, 'outBack')); if (THUMB || t > .15) { c.save(); c.translate(CX, THUMB ? 790 : 690); c.scale(k, k); M.text(c, '350+', 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 14, strokeColor: INK }); c.restore(); }
      chipIn(c, 'STORM PONDS IN CALGARY', t, .3, THUMB ? 930 : 830, { size: 54, bg: NAVY, color: '#fff' });
      if (THUMB) stamp(c, 'STAY OFF', t, 0, CX, 1300, { size: 170, color: '#fff', strokeColor: RED, stroke: 16, rot: -.06 });
  } },
  // S0b: HERE'S THE CATCH stamped on the ice
  { dur: Math.max(.6, sc[0].sceneDur - A), trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      pondScene(c, t + 2, 1.35 + t * .05); c.fillStyle = 'rgba(8,16,36,.3)'; c.fillRect(0, 0, W, H);
      stamp(c, "HERE'S THE CATCH", t, .08, CX, 760, { size: 118, color: GOLD, rot: -.06 });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S1a: it may be a storm pond; counter to 350, then + (C1, C9)
  { dur: L1a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      paper(c, '#0b2448', '#1d5a8f');
      for (let i = 0; i < 4; i++) { const rr = Math.max(1, (((t * 260 + i * 260) % 1040) + 1040) % 1040); c.strokeStyle = `rgba(120,200,255,${.35 * (1 - rr / 1040)})`; c.lineWidth = 6; c.beginPath(); c.ellipse(CX, 820, rr, rr * .38, 0, 0, 7); c.stroke(); }
      chipIn(c, 'IT MAY BE A STORM POND', t, 0, 330, { size: 58, bg: GOLD, color: NAVY });
      const p = M.seg(t, .25, L1a * .78, 'linear'); M.counter(c, 350, p, CX - 40, 620, { size: 280, weight: 900, color: '#fff', slam: true });
      if (p >= 1) { const k = M.seg(t, L1a * .78, L1a * .78 + .25, 'outBack'); c.save(); c.translate(CX + 300, 760); c.scale(k, k); M.text(c, '+', 0, 0, { size: 280, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 12, strokeColor: INK }); c.restore(); }
      M.text(c, 'MORE THAN 350 STORM PONDS', CX, 990, { size: 70, weight: 900, align: 'center', color: '#fff', maxW: 980, alpha: M.seg(t, .4, .7) });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S1b: they collect runoff: street -> drain -> pipe -> pond (C2)
  { dur: sc[1].sceneDur - L1a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      sky(c); c.fillStyle = '#4b5a70'; c.fillRect(0, 560, W, 120); c.fillStyle = 'rgba(235,243,252,.35)'; for (let x = -100 + (t * 40) % 240; x < W; x += 240) c.fillRect(x, 612, 130, 12);
      c.fillStyle = '#c3cfdd'; c.fillRect(0, 680, W, 26); const eg = c.createLinearGradient(0, 706, 0, H); eg.addColorStop(0, '#5a4636'); eg.addColorStop(1, '#2e241c'); c.fillStyle = eg; c.fillRect(0, 706, W, H);
      c.fillStyle = '#1b222c'; c.fillRect(150, 660, 120, 30); for (let i = 0; i < 5; i++) { c.fillStyle = '#556172'; c.fillRect(158 + i * 22, 664, 10, 22); }
      c.fillStyle = '#3d4a5c'; c.fillRect(175, 690, 70, 520); c.fillRect(175, 1150, 560, 80);
      const pg = c.createLinearGradient(0, 1100, 0, 1600); pg.addColorStop(0, '#1d5a8f'); pg.addColorStop(1, '#0a2446'); c.fillStyle = pg; c.beginPath(); c.moveTo(700, 1060); c.lineTo(W + 20, 1060); c.lineTo(W + 20, 1620); c.quadraticCurveTo(880, 1640, 700, 1060); c.fill();
      c.fillStyle = '#eef7ff'; c.fillRect(700, 1040, W, 30);
      const d = sc[1].sceneDur - L1a; arrow(c, 820, 600, 280, 640, M.seg(t, 0, d * .3, 'outCubic')); arrow(c, 210, 720, 210, 1120, M.seg(t, d * .25, d * .55, 'inOutCubic')); arrow(c, 260, 1190, 760, 1190, M.seg(t, d * .5, d * .8, 'inOutCubic'));
      M.text(c, 'STREET', 820, 500, { size: 52, weight: 800, align: 'center', color: '#fff' }); M.text(c, 'STORM POND', 860, 960, { size: 56, weight: 900, align: 'center', color: '#fff' });
      chipIn(c, 'THEY COLLECT RUNOFF', t, .1, 300, { size: 64, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S2a: under the ice, water moves between inlet and outlet pipes (C3)
  { dur: L2a, trans: { kind: 'wipe', dur: .3 }, draw: (c, t) => {
      cutaway(c, t, { flow: 1, level: .15 });
      M.kinetic(c, 'Under the ice', t, CX, 250, { t0: -.05, size: 120, maxW: 980, every: .08 });
      label(c, 'INLET PIPE', 250, 860, t, .3); label(c, 'OUTLET PIPE', W - 270, 1240, t, .6);
      arrow(c, 170, 1010, 520, 1060, M.seg(t, .2, .8, 'outCubic')); arrow(c, 560, 1080, W - 170, 1130, M.seg(t, .6, 1.2, 'outCubic'));
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S2b: levels change, air gaps open under the ice (C3)
  { dur: sc[2].sceneDur - L2a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      cutaway(c, t + 3, { flow: .8, level: M.lerp(.4, 1.2, M.seg(t, 0, 1.2, 'outCubic')) });
      label(c, 'LEVELS CHANGE', CX, 360, t, .05, { size: 64 }); label(c, 'AIR GAPS', CX, 830, t, .6, { size: 64, bg: '#ffffff' });
      arrow(c, 300, 1000, 300, 860, Math.abs(Math.sin(t * 2.2)), '#ffffff', 12); arrow(c, 780, 860, 780, 1000, Math.abs(Math.sin(t * 2.2 + 1)), '#ffffff', 12);
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S3a: road salt comes in with the runoff and eats at the ice from below (C4)
  { dur: L3a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      cutaway(c, t + 6, { flow: .9, level: .3, salt: M.seg(t, 0, .6), thin: M.seg(t, .4, L3a, 'inOutCubic') });
      label(c, 'ROAD SALT', 330, 360, t, .05, { size: 70, bg: '#ffffff' }); arrow(c, 30, 1010, 380, 1010, M.seg(t, .1, .6, 'outCubic'), '#ffffff', 14);
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S3b: looks solid, can be unsafe (C5)
  { dur: sc[3].sceneDur - L3a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      pondScene(c, t + 5, 1.2 + t * .04); c.fillStyle = 'rgba(8,16,36,.45)'; c.fillRect(0, 0, W, H);
      stamp(c, 'LOOKS SOLID.', t, 0, CX, 470, { size: 130, color: '#fff', rot: -.03 });
      stamp(c, 'CAN BE UNSAFE.', t, .45, CX, 680, { size: 124, color: '#fff', strokeColor: RED, stroke: 14, rot: -.05 });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S4a: the City says stay off (C6)
  { dur: L4a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      pondScene(c, t + 7, 1.15); c.fillStyle = 'rgba(8,16,36,.25)'; c.fillRect(0, 0, W, H);
      const k = M.seg(t, 0, .35, 'outBack'); sign(c, CX, M.lerp(-500, 740, k), 1.25, t);
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S4b: skate where the ice is checked (C7); no claim that any rink is open today
  { dur: sc[4].sceneDur - L4a, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      rink(c, t);
      chipIn(c, 'SKATE WHERE THE ICE IS CHECKED', t, .05, 300, { size: 52, bg: GOLD, color: NAVY });
      chipIn(c, 'Check calgary.ca/rinks', t, .35, 430, { size: 44, bg: NAVY, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S5 QUESTION: no end card (under 2:00); hold ~1.3 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      pondScene(c, t + 9, 1.05); c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Is there a storm pond near you? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['storm', 'pond'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 10) M.header(c, window.LOGO, W, H);
  const tot = S.total; if (tot > 25) M.followPill(c, M.seg(t, tot / 2 - 1, tot / 2 + 1, 'linear'), W, H);
  if (info.index < 10) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = window.FILM.starts; return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .4, gain: -11 }, { t: .15, sfx: 'impact', gain: -5 }, { t: .35, sfx: 'pop', gain: -9 },
  { t: s[1] - .1, sfx: 'whoosh', gain: -10 }, { t: s[1] + .1, sfx: 'stamp', gain: -7 },
  { t: s[2] - .1, sfx: 'whoosh', gain: -10 }, { t: s[2] + .3, sfx: 'ticks', dur: L1a * .5, gain: -15 }, { t: s[2] + L1a * .8, sfx: 'impact', gain: -6 },
  { t: s[3] - .1, sfx: 'whoosh', gain: -11 }, { t: s[3] + .5, sfx: 'pop', gain: -10 },
  { t: s[4] - .1, sfx: 'whoosh', gain: -11 }, { t: s[4] + .35, sfx: 'pop', gain: -9 }, { t: s[4] + .65, sfx: 'pop', gain: -9 },
  { t: s[5] - .1, sfx: 'whoosh', gain: -11 }, { t: s[5] + .1, sfx: 'ping', gain: -10 }, { t: s[5] + .65, sfx: 'ping', gain: -11 },
  { t: s[6] - .1, sfx: 'whoosh', gain: -10 }, { t: s[6] + .1, sfx: 'pop', gain: -9 },
  { t: s[7] - .1, sfx: 'whoosh', gain: -10 }, { t: s[7] + .05, sfx: 'stamp', gain: -7 }, { t: s[7] + .5, sfx: 'stamp', gain: -6 },
  { t: s[8] - .1, sfx: 'whoosh', gain: -10 }, { t: s[8] + .3, sfx: 'thud', gain: -6 },
  { t: s[9] - .1, sfx: 'whoosh', gain: -11 }, { t: s[9] + .1, sfx: 'pop', gain: -10 },
  { t: s[10] - .1, sfx: 'whoosh', gain: -12 },
]; })();
