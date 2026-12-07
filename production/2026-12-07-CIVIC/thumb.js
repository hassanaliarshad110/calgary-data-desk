/* Thumbnail for 2026-12-07 CIVIC "The last Teddy Bear Toss at the Saddledome": same design as the opening frame (rink covered
 * in teddy bears, gold/white hook). Text inside the centre 1080x1350 (y 285-1635).
 * python3 ../../motion/engine/render.py thumb.js --stills 0.5 --outdir thumb */
const W = 1080, H = 1920, CX = W / 2, GOLD = '#f2b632', ICE = '#eef6fb', RED = '#d6333a', BLUE = '#2f6fd6';
const bear = (c, x, y, s, rot, tone) => {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const body = tone ? '#8a5a35' : '#b07a4a', light = tone ? '#c79a6b' : '#e0b88a';
  c.fillStyle = body; c.beginPath(); c.arc(-15, -17, 8, 0, 7); c.arc(15, -17, 8, 0, 7); c.fill();
  c.beginPath(); c.ellipse(0, 18, 17, 20, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -6, 17, 0, 7); c.fill();
  c.fillStyle = light; c.beginPath(); c.ellipse(0, 0, 8, 6, 0, 0, 7); c.fill();
  c.fillStyle = '#2a1a10'; c.beginPath(); c.arc(-6, -10, 2.4, 0, 7); c.arc(6, -10, 2.4, 0, 7); c.arc(0, -2, 2.6, 0, 7); c.fill();
  c.restore();
};
window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const x = 90, y = 300, w = 900, h = 1340;
  c.save(); M.rr(c, x, y, w, h, 160); c.fillStyle = ICE; c.fill(); c.lineWidth = 14; c.strokeStyle = '#fff'; c.stroke(); c.clip();
  c.fillStyle = RED; c.fillRect(x, y + h / 2 - 6, w, 12); c.fillStyle = BLUE; c.fillRect(x, y + h * .33 - 8, w, 16); c.fillRect(x, y + h * .67 - 8, w, 16);
  const R = M.rng(77); for (let i = 0; i < 520; i++) bear(c, x + 20 + R() * (w - 40), y + 20 + R() * (h - 40), 1.4 + R() * .8, (R() - .5) * 2.4, R() > .5);
  c.restore();
  const b = c.createLinearGradient(0, 380, 0, 1000); b.addColorStop(0, 'rgba(7,13,24,0)'); b.addColorStop(.12, 'rgba(7,13,24,.86)'); b.addColorStop(.88, 'rgba(7,13,24,.86)'); b.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = b; c.fillRect(0, 380, W, 620);
  M.text(c, '25,000+', CX, 430, { size: 170, weight: 900, align: 'center', color: GOLD, maxW: 1000 });
  M.text(c, 'BEARS ON', CX, 620, { size: 150, weight: 900, align: 'center', maxW: 1000 });
  M.text(c, 'THE ICE', CX, 790, { size: 150, weight: 900, align: 'center', maxW: 1000 });
  M.chip(c, 'Last one at the Saddledome', CX, 1400, { align: 'center', size: 62, bg: '#ffffff', color: '#0b1f3a' });
  if (window.LOGO) { c.save(); M.rr(c, 100, 1500, 400, 110, 24); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill(); c.restore(); c.drawImage(window.LOGO, 120, 1510, 90, 90); M.text(c, 'Calgary Insight', 225, 1555, { size: 44, weight: 700, base: 'middle' }); }
} }] });
