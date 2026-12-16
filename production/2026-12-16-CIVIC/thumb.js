/* Thumbnail for 2026-12-16 CIVIC "Calgary Transit fares change January 1": same design as the opening frame
 * (blueprint map with the glowing red CTrain network, gold ticket, white/gold hook). Text inside the centre 1080x1350 (y 285-1635). Full bleed.
 * python3 ../../motion/engine/render.py thumb.js --geo ../../motion/geo/calgary_base.json --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632', NAVY = '#0b1f3a', LRT = '#ff5a5f';
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff', lrt: LRT };
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false }); M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55, lrt: true });
  const G = window.GEO; if (G && G.lrt) G.lrt.forEach(l => { w.line(l, { wm: 300, color: LRT, order: 2, minPx: 12, alpha: .3 }); w.line(l, { wm: 100, color: '#ffb3b5', order: 3, minPx: 5, alpha: .95 }); });
  const look = [0, 300, 0], dist = 16000; w.render(c, M.camera({ pos: [look[0], look[1] - dist * .35, dist], look, fov: 50 }, W, H));
  const b = c.createLinearGradient(0, 300, 0, 900); b.addColorStop(0, 'rgba(7,13,24,0)'); b.addColorStop(.12, 'rgba(7,13,24,.8)'); b.addColorStop(.85, 'rgba(7,13,24,.8)'); b.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = b; c.fillRect(0, 300, W, 600);
  M.text(c, 'MOST FARES', CX, 370, { size: 165, weight: 900, align: 'center' });
  M.text(c, 'UP JAN 1', CX, 555, { size: 185, weight: 900, align: 'center', color: GOLD });
  // the ticket
  c.save(); c.translate(CX, 1060); c.rotate(-.07); const tw = 640, th = 320;
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 50; c.shadowOffsetY = 16; M.rr(c, -tw / 2, -th / 2, tw, th, 30); c.fillStyle = GOLD; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = NAVY; c.beginPath(); c.arc(-tw / 2, 0, 38, 0, 7); c.fill(); c.beginPath(); c.arc(tw / 2, 0, 38, 0, 7); c.fill();
  c.setLineDash([14, 12]); c.strokeStyle = 'rgba(11,31,58,.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(tw / 2 - 170, -th / 2 + 20); c.lineTo(tw / 2 - 170, th / 2 - 20); c.stroke(); c.setLineDash([]);
  M.text(c, '2027', tw / 2 - 100, -30, { size: 50, weight: 900, color: NAVY, shadow: false, align: 'center' });
  // bus and CTrain glyphs
  c.fillStyle = NAVY; M.rr(c, -250, -55, 170, 95, 16); c.fill(); c.fillStyle = GOLD; for (let i = 0; i < 4; i++) c.fillRect(-238 + i * 40, -42, 28, 28); c.fillStyle = NAVY; c.beginPath(); c.arc(-210, 45, 18, 0, 7); c.arc(-120, 45, 18, 0, 7); c.fill();
  c.fillStyle = NAVY; c.beginPath(); c.moveTo(-40, 40); c.lineTo(-40, -45); c.quadraticCurveTo(-40, -60, -22, -60); c.lineTo(120, -60); c.quadraticCurveTo(150, -50, 150, 40); c.closePath(); c.fill(); c.fillStyle = GOLD; for (let i = 0; i < 4; i++) c.fillRect(-28 + i * 42, -46, 30, 28);
  c.strokeStyle = NAVY; c.lineWidth = 7; c.beginPath(); c.moveTo(55, -60); c.lineTo(30, -92); c.lineTo(80, -92); c.stroke(); c.fillStyle = NAVY; c.fillRect(-50, 50, 210, 10);
  c.restore();
  M.chip(c, 'Calgary Transit · Jan 1', CX, 1330, { align: 'center', size: 62, bg: '#ffffff', color: NAVY });
  if (window.LOGO) { c.save(); M.rr(c, 100, 1480, 400, 110, 24); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill(); c.restore(); c.drawImage(window.LOGO, 120, 1490, 90, 90); M.text(c, 'Calgary Insight', 225, 1535, { size: 44, weight: 700, base: 'middle' }); }
} }] });
