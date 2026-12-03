/* 2026-12-03 NOSTALGIA · Remember This, Calgary? Ep 1: "Calgary has a garden on top of a mall." (Devonian Gardens)
 * Lead identity Data Explainer (kinetic hook, chips, stamps, counter slam), borrowing a Storyteller 3D map dive over real Calgary
 * geography (S1) and a THEN -> NOW wipe (S6). Continuity anchor: the drawn "garden under glass" set (gold-framed glass dome,
 * palms, waterfall, koi pond, footbridge) reused in every scene. Retro VHS finish (scanlines, tracking band, chroma fringe,
 * PLAY chip) on THEN scenes. Every on-screen fact maps to the audited claims table
 * (packages/2026-12-03-NOSTALGIA-devonian-gardens.md, C1-C12; audits/2026-12-03-NOSTALGIA.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=... */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {}, THUMB = !!P.thumb;
const DURS = P.durs ? String(P.durs).split(',').map(Number) : [2.3, 5.6, 2.4, 4.6, 1.5, 4.4, 5.6, 4.6];
const S = M.script([
  { text: 'Calgary has a garden on top of a mall.', dur: DURS[0] },
  { text: 'Devonian Gardens opened in nineteen seventy-seven, on the top floor of what is now the Core shopping centre.', dur: DURS[1] },
  { text: 'Under glass, it covered a full city block.', dur: DURS[2] },
  { text: 'Inside were more than twenty thousand plants, koi ponds, bridges and waterfalls.', dur: DURS[3] },
  { text: 'Even turtles lived there.', dur: DURS[4] },
  { text: 'Then it closed for four years of renovation, and reopened in twenty twelve.', dur: DURS[5] },
  { text: "It's still there today, with more than five hundred and fifty trees, fish ponds and a playground.", dur: DURS[6] },
  { text: 'Did you visit as a kid? Yes or no? Drop your memories below.', dur: DURS[7] },
], { lead: .3, gap: .3, tail: 1.6 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#ff6b5e', KOI = '#F7931E', LEAF = '#3f8f4e', LEAF2 = '#2c6b3c', LEAF3 = '#5fb05f', WATER = '#2f86a6';
const SRC = 'Sources: City of Calgary (Devonian Gardens) · CBC News, Global News (June 2012)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const DG = () => M.geo.lm('Devonian Gardens') || [180, -170, 0];

function bg(c, top = '#13284a', bot = '#070f1f') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 50, alpha: Math.min(1, k) }, o)); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 90, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false }); c.restore();
}

// ---------- the garden set ----------
function palm(c, x, y, s, t, ph) {
  const sway = Math.sin(t * 1.3 + ph) * .06; c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = '#8a6a3f'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8, -60, 4 + sway * 120, -130); c.stroke();
  c.translate(4 + sway * 120, -130); c.rotate(sway);
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6 + Math.sin(t * 1.7 + ph + i) * .05; c.save(); c.rotate(a); c.fillStyle = i % 2 ? LEAF : LEAF3;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(38, -20, 82, 8); c.quadraticCurveTo(40, 4, 0, 0); c.fill(); c.restore(); }
  c.restore();
}
function bush(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, Math.PI, 0); c.arc(x + r * .9, y, r * .7, Math.PI, 0); c.arc(x - r * .9, y, r * .7, Math.PI, 0); c.fill(); }
function koi(c, x, y, s, a, col = KOI) { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 22, 9, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-18, 0); c.lineTo(-34, -10); c.lineTo(-34, 10); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(4, -2, 7, 4, 0, 0, 7); c.fill(); c.restore(); }
function turtle(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); const pad = Math.sin(t * 8) * .4;
  c.fillStyle = '#6b8f3a'; [[-20, -14, pad], [20, -14, -pad], [-18, 14, -pad], [18, 14, pad]].forEach(([px, py, r]) => { c.save(); c.translate(px, py); c.rotate(r); c.beginPath(); c.ellipse(0, 0, 10, 6, 0, 0, 7); c.fill(); c.restore(); });
  c.beginPath(); c.ellipse(32, 0, 11, 9, 0, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(36, -3, 2.2, 0, 7); c.fill();
  c.fillStyle = '#4e6b2a'; c.beginPath(); c.ellipse(0, 0, 28, 20, 0, 0, 7); c.fill(); c.strokeStyle = '#3a5220'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-14, -14); c.lineTo(-6, 0); c.lineTo(-14, 14); c.moveTo(14, -14); c.lineTo(6, 0); c.lineTo(14, 14); c.moveTo(-6, 0); c.lineTo(6, 0); c.stroke(); c.restore(); }
/** garden interior inside a rect (x, y, w, h) with a glass dome above it; o: {dome, trees (0..1 density), bridge, falls, koi, turtle: p, playground, grey} */
function garden(c, x, y, w, h, t, o = {}) {
  c.save(); if (o.grey) c.filter = `grayscale(${o.grey}) brightness(${1 - .35 * o.grey})`;
  // dome glass
  const dh = o.domeH ?? h * .55;
  if (o.dome !== false) { c.save(); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - dh * 1.6, x + w, y); c.closePath();
    const g = c.createLinearGradient(0, y - dh, 0, y); g.addColorStop(0, 'rgba(170,220,255,.35)'); g.addColorStop(1, 'rgba(120,180,230,.12)'); c.fillStyle = g; c.fill();
    c.strokeStyle = GOLD; c.lineWidth = 6; c.stroke(); c.clip(); c.strokeStyle = 'rgba(242,182,50,.55)'; c.lineWidth = 3;
    for (let i = 1; i < 8; i++) { const xx = x + w * i / 8; c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y - dh); c.stroke(); }
    for (let j = 1; j < 4; j++) { c.beginPath(); c.moveTo(x, y - dh * j / 4); c.lineTo(x + w, y - dh * j / 4); c.stroke(); }
    const gl = ((t * .25) % 1.6) - .3; c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(x + w * gl, y - dh); c.lineTo(x + w * (gl + .08), y - dh); c.lineTo(x + w * (gl - .1), y); c.lineTo(x + w * (gl - .18), y); c.fill(); c.restore(); }
  // floor + room
  c.fillStyle = '#1d3a2a'; c.fillRect(x, y, w, h); c.fillStyle = '#28503a'; c.fillRect(x, y + h * .62, w, h * .38);
  // waterfall (right side)
  if (o.falls !== false) { const fx = x + w * .78, fw = w * .1, top = y + h * .12, bot = y + h * .68;
    c.fillStyle = '#6f6a62'; c.fillRect(fx - 14, top - 18, fw + 28, 30); c.fillStyle = '#8fd3ee'; c.fillRect(fx, top, fw, bot - top);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const yy = top + ((t * 260 + i * 60) % (bot - top)); c.beginPath(); c.moveTo(fx + 6 + i * fw / 7, yy); c.lineTo(fx + 6 + i * fw / 7, yy + 30); c.stroke(); } }
  // pond
  const px = x + w * .5, py = y + h * .78, pr = w * .32;
  c.fillStyle = WATER; c.beginPath(); c.ellipse(px, py, pr, h * .12, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const ph = ((t * .6 + i / 3) % 1); c.globalAlpha = 1 - ph; c.beginPath(); c.ellipse(x + w * .78 + w * .05, py - h * .04, 20 + ph * 70, 6 + ph * 18, 0, 0, 7); c.stroke(); } c.globalAlpha = 1;
  if (o.koi !== false) for (let i = 0; i < 3; i++) { const a = t * .7 + i * 2.1; koi(c, px + Math.cos(a) * pr * .6, py + Math.sin(a) * h * .06, w / 900, a + Math.PI / 2, i === 1 ? '#f4f1ea' : KOI); }
  if (o.turtle != null && o.turtle > 0) turtle(c, M.lerp(px - pr * .8, px + pr * .5, o.turtle), py + 4, w / 700, t);
  // bridge
  if (o.bridge !== false) { c.strokeStyle = '#c0703a'; c.lineWidth = w / 70; c.beginPath(); c.moveTo(px - pr * .55, py + h * .03); c.quadraticCurveTo(px, py - h * .2, px + pr * .55, py + h * .03); c.stroke();
    c.lineWidth = w / 200; for (let i = 1; i < 6; i++) { const u = i / 6, bx = M.lerp(px - pr * .55, px + pr * .55, u), by = py + h * .03 - Math.sin(u * Math.PI) * h * .115; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - h * .06); c.stroke(); }
    c.beginPath(); c.moveTo(px - pr * .55, py - h * .03); c.quadraticCurveTo(px, py - h * .26, px + pr * .55, py - h * .03); c.stroke(); }
  // trees
  const n = Math.round(4 + 8 * (o.trees ?? .5)), r = M.rng(7);
  for (let i = 0; i < n; i++) { const tx = x + w * (.05 + .62 * (i / Math.max(1, n - 1))) + (r() - .5) * 20, base = y + h * (.62 + r() * .06); palm(c, tx, base, w / 900 * (.8 + r() * .5), t, i * 1.3); }
  bush(c, x + w * .08, y + h * .98, w * .07, LEAF2); bush(c, x + w * .92, y + h * .98, w * .07, LEAF); bush(c, x + w * .3, y + h * .99, w * .05, LEAF3);
  if (o.playground) { const gx = x + w * .14, gy = y + h * .95, s = w / 900; c.fillStyle = '#e2483d'; c.fillRect(gx, gy - 90 * s, 12 * s, 90 * s); c.fillRect(gx + 60 * s, gy - 90 * s, 12 * s, 90 * s);
    c.fillStyle = GOLD; c.fillRect(gx - 6 * s, gy - 98 * s, 84 * s, 14 * s); c.strokeStyle = '#2bb3a3'; c.lineWidth = 16 * s; c.beginPath(); c.moveTo(gx + 72 * s, gy - 90 * s); c.quadraticCurveTo(gx + 130 * s, gy - 40 * s, gx + 170 * s, gy); c.stroke(); }
  c.restore();
}
/** the mall block: floors stacked below the garden; litTop lights the top floor */
function mall(c, x, y, w, floors, fh, o = {}) {
  for (let i = 0; i < floors; i++) { const yy = y + i * fh, top = i === 0; c.fillStyle = top && o.litTop ? 'rgba(95,176,95,.9)' : (i % 2 ? '#2a3c58' : '#324766'); c.fillRect(x, yy, w, fh - 4);
    c.fillStyle = top && o.litTop ? 'rgba(255,255,255,.3)' : 'rgba(255,214,140,.55)'; for (let k = 0; k < 9; k++) c.fillRect(x + 24 + k * (w - 48) / 9, yy + fh * .3, (w - 48) / 9 - 14, fh * .4); }
}
// ---------- VHS finish (THEN scenes) ----------
function vhs(c, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha = .16 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  const by = ((t * 210) % (H + 300)) - 150; c.save(); c.globalAlpha = .18 * k; const g = c.createLinearGradient(0, by - 40, 0, by + 40); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, by - 40, W, 80); c.restore();
  c.save(); c.globalAlpha = .07 * k; c.globalCompositeOperation = 'screen'; c.fillStyle = '#ff2a2a'; c.fillRect(0, 0, 4, H); c.fillStyle = '#2affff'; c.fillRect(W - 4, 0, 4, H); c.restore();
  c.save(); c.globalAlpha = .1 * k; c.fillStyle = '#ffb060'; c.fillRect(0, 0, W, H); c.restore();
  if (o.play !== false) { const on = Math.floor(t * 2) % 2 === 0; M.text(c, 'PLAY ▶', 60, 70, { size: 44, weight: 700, color: '#ffffff', alpha: (on ? .95 : .7) * k, shadow: 6 }); }
}
const HOOK = 'A garden on top of a mall';

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 already shows the series tag, the first hook word and the garden-on-the-mall rising (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      bg(c, '#173563', '#070f1f');
      const rise = THUMB ? 1 : M.seg(t, 0, 1.0, 'outCubic'), gy = M.lerp(1500, 930, rise), z = 1 + .05 * M.seg(t, 0, sc[0].sceneDur, 'linear');
      c.save(); c.translate(W / 2, gy); c.scale(z, z); c.translate(-W / 2, -gy);
      garden(c, 110, gy, 860, 330, t, { trees: .6, domeH: 230 }); mall(c, 110, gy + 330, 860, 4, 110, { litTop: false });
      c.restore();
      dark(c, 160, 640, .7);
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 220, { size: 64, weight: 800, align: 'center', color: GOLD, tracking: .02 });
      M.kinetic(c, HOOK, t, CX, 320, { t0: -.3, size: 122, maxW: 900, highlight: ['garden', 'mall'], every: .08 });
      vhs(c, t, 1);
  } },
  // S1 where/when: map dive onto the Devonian Gardens pin; OPENED 1977; floor stack with the top floor lit (C2, C3, C4, C10, C12)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
      M.pin(w, DG(), 'DEVONIAN GARDENS', { p: M.seg(t, .3, .8, 'linear'), size: 46, scale: 1.25 }); M.ping(w, DG(), t, { r: 110 });
      w.render(c, M.camera(M.moves.dive(DG(), M.seg(t, 0, sc[1].sceneDur * .7, 'outCubic'), { h0: 9000, h1: 1300, back0: 1, back1: 1900, ahead: 100 }), W, H));
      M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
      chipIn(c, 'OPENED 1977', t, sc[1].speech * .2, 300, { size: 64 });
      const k = M.seg(t, sc[1].speech * .5, sc[1].speech * .5 + .4, 'outCubic');
      if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.4); const yy = M.lerp(1240, 960, k);
        M.rr(c, 50, yy - 30, 400, 300, 18); c.fillStyle = 'rgba(7,13,24,.82)'; c.fill();
        mall(c, 80, yy, 340, 4, 60, { litTop: M.seg(t, sc[1].speech * .5 + .4, sc[1].speech * .5 + .7, 'linear') > .5 });
        c.restore(); chipIn(c, "TOP FLOOR · TODAY'S THE CORE", t, sc[1].speech * .55, 420, { size: 50, bg: '#ffffff' }); }
  } },
  // S2 size: plan view of the block, glass panes drawing across it (C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      bg(c, '#0e2547', '#070f1f');
      const x0 = 190, y0 = 520, bw = 700, bh = 560, f = M.seg(t, .1, sc[2].speech * .85, 'inOutCubic');
      c.fillStyle = '#c9d2df'; c.fillRect(x0 - 70, y0 - 70, bw + 140, bh + 140); c.fillStyle = '#1b2f4d'; c.fillRect(x0, y0, bw, bh);
      const cols = 7, rows = 6, n = cols * rows, on = Math.floor(n * f);
      for (let i = 0; i < n; i++) { const cx = i % cols, cy = Math.floor(i / cols); if (i >= on) break; c.fillStyle = 'rgba(150,215,255,.45)'; c.fillRect(x0 + cx * bw / cols + 4, y0 + cy * bh / rows + 4, bw / cols - 8, bh / rows - 8); }
      c.strokeStyle = GOLD; c.lineWidth = 6; c.strokeRect(x0, y0, bw, bh);
      c.save(); c.globalAlpha = .55; garden(c, x0 + 90, y0 + 230, bw - 180, 300, t, { dome: false, trees: .4 }); c.restore();
      M.text(c, '8 AVE SW', x0 + bw / 2, y0 + bh + 82, { size: 48, weight: 800, align: 'center', color: '#fff' });
      c.save(); c.translate(x0 - 88, y0 + bh / 2); c.rotate(-Math.PI / 2); M.text(c, '3 ST SW', 0, -24, { size: 44, weight: 800, align: 'center', color: '#fff' }); c.restore();
      c.save(); c.translate(x0 + bw + 88, y0 + bh / 2); c.rotate(Math.PI / 2); M.text(c, '2 ST SW', 0, -24, { size: 44, weight: 800, align: 'center', color: '#fff' }); c.restore();
      chipIn(c, 'A FULL CITY BLOCK', t, .15, 260, { size: 60 }); chipIn(c, 'UNDER GLASS', t, sc[2].speech * .35, 370, { size: 52, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .8);
  } },
  // S3 inside: counter slam, then koi ponds / bridges / waterfalls light up one by one (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      bg(c, '#12305a', '#070f1f'); const z = 1 + .06 * M.seg(t, 0, sc[3].sceneDur, 'linear');
      c.save(); c.translate(W / 2, 1000); c.scale(z, z); c.translate(-W / 2, -1000); garden(c, 60, 720, 960, 520, t, { trees: .9, domeH: 160 }); c.restore();
      dark(c, 200, 640, .75);
      M.counter(c, 20000, M.seg(t, .05, sc[3].speech * .35, 'linear'), CX, 240, { size: 150, suffix: '+', slam: true });
      chipIn(c, 'PLANTS', t, sc[3].speech * .3, 420, { size: 52, bg: '#ffffff' });
      const labs = [['KOI PONDS', .5], ['BRIDGES', .65], ['WATERFALLS', .8]];
      labs.forEach(([s, f], i) => chipIn(c, s, t, sc[3].speech * f, 520, { size: 48, x: 230 + i * 320 }));
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .8);
  } },
  // S4 turtles: a turtle paddles across the pond (C7)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      bg(c, '#12305a', '#070f1f'); c.save(); c.translate(W / 2, 1000); c.scale(1.35, 1.35); c.translate(-W / 2, -1000);
      garden(c, 60, 720, 960, 520, t + 4, { trees: .9, domeH: 160, turtle: M.seg(t, 0, sc[4].sceneDur, 'linear') }); c.restore();
      chipIn(c, 'TURTLES TOO', t, .1, 330, { size: 76 }); vhs(c, t, .8);
  } },
  // S5 change: greyed under scaffolding, CLOSED FOR 4 YEARS stamp, then REOPENED 2012 as colour floods back (C8, C9)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      bg(c, '#0e2547', '#070f1f'); const back = M.seg(t, sc[5].speech * .62, sc[5].speech * .62 + .5, 'inOutCubic');
      garden(c, 90, 720, 900, 500, t, { trees: .7, domeH: 200, grey: 1 - back, koi: back > .3 });
      if (back < 1) { c.save(); c.globalAlpha = 1 - back; c.strokeStyle = '#d8a13a'; c.lineWidth = 10; for (let i = 0; i < 6; i++) { const xx = 140 + i * 160; c.beginPath(); c.moveTo(xx, 1230); c.lineTo(xx, 640); c.stroke(); }
        for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(120, 700 + j * 170); c.lineTo(960, 700 + j * 170); c.stroke(); } c.restore(); }
      stamp(c, 'CLOSED FOR 4 YEARS', CX, 380, M.seg(t, .2, .5, 'outBack') * (1 - back), { size: 76, color: RED, rot: -.04 });
      chipIn(c, 'REOPENED 2012', t, sc[5].speech * .62, 500, { size: 72 });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .5 * (1 - back), { play: false });
  } },
  // S6 THEN -> NOW: left warm VHS 1977, right bright today; a wipe reveals NOW (C3, C11)
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      bg(c, '#0e2547', '#070f1f'); const wipe = M.seg(t, .2, 1.4, 'inOutCubic'), X = M.lerp(W, W / 2, wipe);
      c.save(); c.beginPath(); c.rect(0, 0, X, H); c.clip(); c.save(); c.filter = 'sepia(.55) saturate(.9)'; garden(c, 40, 760, 1000, 520, t, { trees: .35, domeH: 200 }); c.restore();
      vhs(c, t, 1, { play: false }); c.restore();
      c.save(); c.beginPath(); c.rect(X, 0, W - X, H); c.clip(); garden(c, 40, 760, 1000, 520, t, { trees: 1, domeH: 200, playground: true }); c.restore();
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(X, 560); c.lineTo(X, 1330); c.stroke(); c.restore();
      M.chip(c, 'THEN · 1977', W / 4 + 10, 620, { align: 'center', size: 48, bg: '#ffffff' });
      if (wipe > .5) M.chip(c, 'NOW', W * .75 - 30, 620, { align: 'center', size: 48, alpha: M.seg(wipe, .5, 1) });
      chipIn(c, 'TODAY: 550+ TREES', t, sc[6].speech * .35, 300, { size: 60 });
      chipIn(c, 'FISH PONDS · PLAYGROUND', t, sc[6].speech * .6, 410, { size: 52, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 });
  } },
  // S7 CLOSE: memory question, no end card (under 2:00)
  { dur: sc[7].sceneDur, draw: (c, t) => {
      bg(c, '#0b1f3a', '#070f1f'); c.save(); c.globalAlpha = .28; garden(c, 140, 1450, 800, 300, t, { trees: .6, domeH: 150 }); c.restore();
      const p = M.seg(t, 0, sc[7].sceneDur, 'linear');
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 470, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 0, .3) });
      M.kinetic(c, 'Did you visit as a kid? Yes or no?', t, CX, 600, { size: 96, maxW: W - 240, every: .07, highlight: ['yes', 'no?'] });
      M.text(c, 'Drop your memories below 👇', CX, 1060, { size: 56, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, sc[7].speech * .55, sc[7].speech * .55 + .3) });
      M.text(c, 'calgaryinsight.ca', CX, 1180, { size: 40, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, sc[7].speech * .6, sc[7].speech * .6 + .3) * .9 });
      vhs(c, t, .35, { play: false });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  const mid = S.total / 2; M.followPill(c, (t - (mid - 1)) / 2, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

const T = i => sc[i].sceneStart;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -6 }, { t: .3, sfx: 'pop', gain: -11 }, { t: .9, sfx: 'pop', gain: -13 },
  { t: T(1) - .15, sfx: 'whoosh', gain: -10 }, { t: T(1) + sc[1].speech * .2, sfx: 'pop', gain: -10 }, { t: T(1) + sc[1].speech * .55, sfx: 'pop', gain: -11 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -11 }, { t: T(2) + .15, sfx: 'pop', gain: -11 }, { t: T(2) + .2, sfx: 'ticks', dur: sc[2].speech * .7, gain: -16 }, { t: T(2) + sc[2].speech * .35, sfx: 'pop', gain: -12 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -10 }, { t: T(3) + .05, sfx: 'ticks', dur: sc[3].speech * .3, gain: -15 }, { t: T(3) + sc[3].speech * .35, sfx: 'impact', gain: -9 },
  { t: T(3) + sc[3].speech * .5, sfx: 'pop', gain: -12 }, { t: T(3) + sc[3].speech * .65, sfx: 'pop', gain: -12 }, { t: T(3) + sc[3].speech * .8, sfx: 'pop', gain: -12 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -12 }, { t: T(4) + .1, sfx: 'pop', gain: -10 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -11 }, { t: T(5) + .2, sfx: 'stamp', gain: -7 }, { t: T(5) + sc[5].speech * .62, sfx: 'impact', gain: -9 }, { t: T(5) + sc[5].speech * .62, sfx: 'pop', gain: -10 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -12 }, { t: T(6) + .2, sfx: 'whoosh', gain: -13 }, { t: T(6) + sc[6].speech * .35, sfx: 'pop', gain: -10 }, { t: T(6) + sc[6].speech * .6, sfx: 'pop', gain: -11 },
  { t: T(7) - .15, sfx: 'whoosh', gain: -12 },
];

// Designed thumbnail (PARAMS.card): same look as the opening frame; all text inside the centre 1080x1350 (y 285-1635)
if (P.card) window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  { dur: 1, draw: (c) => {
      bg(c, '#173563', '#070f1f');
      garden(c, 110, 1010, 860, 330, 1.2, { trees: .6, domeH: 230 }); mall(c, 110, 1340, 860, 3, 95, {});
      dark(c, 280, 860, .7);
      M.text(c, 'REMEMBER THIS, CALGARY?', W / 2, 330, { size: 70, weight: 800, align: 'center', color: GOLD });
      M.text(c, 'A GARDEN ON', W / 2, 450, { size: 140, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'TOP OF A MALL', W / 2, 610, { size: 140, weight: 800, align: 'center', color: GOLD });
      vhs(c, 0, 1);
      M.chip(c, 'DEVONIAN GARDENS', W / 2, 1490, { align: 'center', size: 56 });
      if (window.LOGO) c.drawImage(window.LOGO, 950, 1530, 90, 90);
  } }] });
