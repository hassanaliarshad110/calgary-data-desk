/* Thumbnail for 2026-12-11 CIVIC "Calgary's budget passed by a single vote": same design as the opening frame
 * (blueprint map of downtown with the City Hall pin, 15-seat vote board 8 gold / 7 grey, gold/white hook). Text inside the centre 1080x1350 (y 285-1635). Full bleed.
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632', GREY = '#8a99ad';
const CH = M.geo.lm('Calgary Municipal Building') || [1100, -1000, 0];
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false }); M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  w.at(CH, (ctx, sp) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 26, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, 14, 0, 7); ctx.fill(); });
  w.render(c, M.camera({ pos: [CH[0], CH[1] - 4200 * .35, 4200], look: CH, fov: 50 }, W, H));
  const b = c.createLinearGradient(0, 300, 0, 1450); b.addColorStop(0, 'rgba(7,13,24,0)'); b.addColorStop(.08, 'rgba(7,13,24,.86)'); b.addColorStop(.92, 'rgba(7,13,24,.86)'); b.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = b; c.fillRect(0, 300, W, 1150);
  M.text(c, 'PASSED BY', CX, 360, { size: 160, weight: 900, align: 'center' });
  M.text(c, 'ONE VOTE', CX, 540, { size: 175, weight: 900, align: 'center', color: GOLD });
  const r = 54, gap = r * 2.7;
  for (let i = 0; i < 15; i++) { const col = i % 5, row = Math.floor(i / 5), f = i < 8; const x = CX + (col - 2) * gap, y = 960 + (row - 1) * gap;
    c.fillStyle = f ? GOLD : '#3a4a60'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.lineWidth = 8; c.strokeStyle = f ? '#fff' : GREY; c.stroke(); }
  M.chip(c, 'Your property tax', CX, 1250, { align: 'center', size: 62, bg: '#ffffff', color: '#0b1f3a' });
  if (window.LOGO) { c.save(); M.rr(c, 100, 1480, 400, 110, 24); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill(); c.restore(); c.drawImage(window.LOGO, 120, 1490, 90, 90); M.text(c, 'Calgary Insight', 225, 1535, { size: 44, weight: 700, base: 'middle' }); }
} }] });
