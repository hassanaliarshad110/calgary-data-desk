/* Thumbnail for 2026-12-09 CIVIC "Calgary's budget has a Thursday-night deadline": same design as the opening frame
 * (blueprint map of downtown with the City Hall pin, gold deadline clock, gold/white hook). Text inside the centre 1080x1350 (y 285-1635).
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632';
const CH = M.geo.lm('Calgary Municipal Building') || [1100, -1000, 0];
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };
const clock = (c, x, y, r, mins) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(6,16,31,.9)'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.lineWidth = r * .09; c.strokeStyle = GOLD; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = i % 3 ? r * .03 : r * .06; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(Math.sin(a) * r * .78, -Math.cos(a) * r * .78); c.lineTo(Math.sin(a) * r * .9, -Math.cos(a) * r * .9); c.stroke(); }
  const ha = (11 + mins / 60) / 12 * Math.PI * 2, ma = mins / 60 * Math.PI * 2; c.lineCap = 'round'; c.strokeStyle = '#fff'; c.lineWidth = r * .08; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = r * .05; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * r * .74, -Math.cos(ma) * r * .74); c.stroke(); c.restore(); };
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false }); M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  w.at(CH, (ctx, sp) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 26, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, 14, 0, 7); ctx.fill(); });
  w.render(c, M.camera({ pos: [CH[0], CH[1] - 4200 * .35, 4200], look: CH, fov: 50 }, W, H));
  const b = c.createLinearGradient(0, 300, 0, 900); b.addColorStop(0, 'rgba(7,13,24,0)'); b.addColorStop(.1, 'rgba(7,13,24,.88)'); b.addColorStop(.9, 'rgba(7,13,24,.88)'); b.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = b; c.fillRect(0, 300, W, 600);
  M.text(c, 'BUDGET', CX, 360, { size: 160, weight: 900, align: 'center' });
  M.text(c, 'DEADLINE:', CX, 530, { size: 150, weight: 900, align: 'center' });
  M.text(c, 'THURSDAY', CX, 700, { size: 160, weight: 900, align: 'center', color: GOLD });
  clock(c, CX, 1130, 190, 59);
  M.chip(c, 'Your property tax', CX, 1380, { align: 'center', size: 58, bg: '#ffffff', color: '#0b1f3a' });
  if (window.LOGO) { c.save(); M.rr(c, 100, 1500, 400, 110, 24); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill(); c.restore(); c.drawImage(window.LOGO, 120, 1510, 90, 90); M.text(c, 'Calgary Insight', 225, 1555, { size: 44, weight: 700, base: 'middle' }); }
} }] });
