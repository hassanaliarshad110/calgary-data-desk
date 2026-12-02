/* Thumbnail for 2026-12-02 CIVIC "Calgary's police and fire chiefs make their case for more money": same design as the opening frame
 * (real city map, red and amber dots at downtown). Text inside the centre 1080x1350 (y 285-1635).
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632', RED = '#ff4d5e', AMBER = '#ff9f1c';
const TOWER = M.geo.lm('Calgary Tower') || [0, 0, 0];
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' }, lineAlpha: .5 });
  w.at(TOWER, (ctx, sp) => { [[-34, RED], [34, AMBER]].forEach(([dx, col]) => { ctx.globalAlpha = .45; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(sp.x + dx, sp.y, 58, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sp.x + dx, sp.y, 24, 0, 7); ctx.fill(); }); });
  const cam = M.camera({ pos: [TOWER[0], TOWER[1] - 6000, 30000], look: TOWER, fov: 50 }, W, H); w.render(c, cam);
  const g = c.createLinearGradient(0, 280, 0, 900); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.1, 'rgba(7,13,24,.8)'); g.addColorStop(.9, 'rgba(7,13,24,.8)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 280, W, 620);
  M.text(c, 'POLICE & FIRE', CX, 380, { size: 140, weight: 900, align: 'center', maxW: 1000 });
  M.text(c, 'MAKE THEIR', CX, 570, { size: 150, weight: 900, align: 'center', color: GOLD, maxW: 1000 });
  M.text(c, 'CASE', CX, 760, { size: 150, weight: 900, align: 'center', color: GOLD, maxW: 1000 });
  M.chip(c, 'Council budget questions', CX, 1300, { align: 'center', size: 60, bg: '#ffffff', color: '#0b1f3a' });
  if (window.LOGO) { c.drawImage(window.LOGO, 70, 1500, 90, 90); M.text(c, 'Calgary Insight', 180, 1545, { size: 44, weight: 700, base: 'middle' }); }
} }] });
