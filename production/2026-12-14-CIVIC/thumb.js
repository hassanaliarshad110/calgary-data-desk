/* Thumbnail for 2026-12-14 CIVIC "Alberta's new school flag rules": same design as the opening frame
 * (blueprint map of downtown with the City Hall pin, white flagpole with an empty "?" flag, white/gold hook). Text inside the centre 1080x1350 (y 285-1635). Full bleed.
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632', NAVY = '#0b1f3a';
const CH = M.geo.lm('Calgary Municipal Building') || [1100, -1000, 0];
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false }); M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  w.at(CH, (ctx, sp) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 26, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, 14, 0, 7); ctx.fill(); });
  w.render(c, M.camera({ pos: [CH[0], CH[1] - 4200 * .35, 4200], look: CH, fov: 50 }, W, H));
  const b = c.createLinearGradient(0, 300, 0, 1450); b.addColorStop(0, 'rgba(7,13,24,0)'); b.addColorStop(.08, 'rgba(7,13,24,.86)'); b.addColorStop(.92, 'rgba(7,13,24,.86)'); b.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = b; c.fillRect(0, 300, W, 1150);
  M.text(c, 'NOT JUST', CX, 350, { size: 170, weight: 900, align: 'center' });
  M.text(c, 'ANY FLAG', CX, 535, { size: 180, weight: 900, align: 'center', color: GOLD });
  // pole + empty "?" flag
  c.fillStyle = '#e8edf3'; c.fillRect(CX - 220, 790, 18, 430); c.fillStyle = GOLD; c.beginPath(); c.arc(CX - 211, 790, 16, 0, 7); c.fill();
  const fx = CX - 202, fy = 800, fw = 420, fh = 260;
  c.save(); c.beginPath(); c.moveTo(fx, fy); for (let i = 0; i <= 20; i++) c.lineTo(fx + fw * i / 20, fy + Math.sin(i / 20 * 5) * 14 * i / 20);
  for (let i = 20; i >= 0; i--) c.lineTo(fx + fw * i / 20, fy + fh + Math.sin(i / 20 * 5) * 14 * i / 20); c.closePath(); c.fillStyle = '#ffffff'; c.fill(); c.restore();
  M.text(c, '?', fx + fw / 2, fy + 10, { size: 220, weight: 900, align: 'center', color: NAVY, shadow: false });
  M.chip(c, 'New school rules · Jan 4', CX, 1270, { align: 'center', size: 62, bg: GOLD, color: NAVY });
  if (window.LOGO) { c.save(); M.rr(c, 100, 1480, 400, 110, 24); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill(); c.restore(); c.drawImage(window.LOGO, 120, 1490, 90, 90); M.text(c, 'Calgary Insight', 225, 1535, { size: 44, weight: 700, base: 'middle' }); }
} }] });
