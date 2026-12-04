/* Thumbnail for 2026-12-04 CIVIC "Alberta asks companies to pitch a Calgary-Edmonton high-speed train": same design as the
 * opening frame (real Calgary map, gold rail line leaving downtown to the north). Text inside the centre 1080x1350 (y 285-1635).
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632';
const TOWER = M.geo.lm('Calgary Tower') || [0, 0, 0];
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' }, lineAlpha: .5 });
  const pts = []; for (let i = 0; i <= 30; i++) { const d = 90000 * i / 30; pts.push([TOWER[0] + Math.sin(d / 9000) * 600, TOWER[1] + d]); }
  w.line(pts, { wm: 520, color: GOLD, order: 8, minPx: 10 });
  w.at(TOWER, (ctx, sp) => { ctx.globalAlpha = .45; ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(sp.x, sp.y, 60, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 26, 0, 7); ctx.fill(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, 14, 0, 7); ctx.fill(); });
  const cam = M.camera({ pos: [TOWER[0], TOWER[1] - 2000, 28000], look: [TOWER[0], TOWER[1] + 4500, 0], fov: 50 }, W, H); w.render(c, cam);
  const g = c.createLinearGradient(0, 280, 0, 960); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.1, 'rgba(7,13,24,.8)'); g.addColorStop(.9, 'rgba(7,13,24,.8)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 280, W, 680);
  M.text(c, 'HIGH-SPEED', CX, 360, { size: 150, weight: 900, align: 'center', maxW: 1000 });
  M.text(c, 'TRAIN TO', CX, 540, { size: 150, weight: 900, align: 'center', maxW: 1000 });
  M.text(c, 'EDMONTON?', CX, 720, { size: 150, weight: 900, align: 'center', color: GOLD, maxW: 1000 });
  M.chip(c, 'Province asks for proposals', CX, 1360, { align: 'center', size: 60, bg: '#ffffff', color: '#0b1f3a' });
  if (window.LOGO) { c.drawImage(window.LOGO, 70, 1500, 90, 90); M.text(c, 'Calgary Insight', 180, 1545, { size: 44, weight: 700, base: 'middle' }); }
} }] });
