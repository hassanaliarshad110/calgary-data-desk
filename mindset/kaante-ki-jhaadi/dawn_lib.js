// ---- parrot + dawn sky, reused from mindset/tota-aur-saudagar (Nov 23) — added o.bald and o.open (beak) for this episode
// wild parrots at sunrise, song-waves that turn into bars, applause stage, split student/joker, the sapling at the window.
const T_ = { sky0: '#071233', sky1: '#2A2350', sky2: '#9A4A5A', sky3: '#F08A4E', sun: '#FFE3A0', gold: '#F6D27A', gold2: '#C9962E',
  green: '#2FB35E', green2: '#1D7A3E', lime: '#B8E05A', beak: '#D8452E', teal: '#3FA7A8', body: '#05060C', stone: '#140F1C' };
// ---------- dawn sky: gradient, sun with slow rays, thin clouds, last stars
function dawnSky(t, o = {}) {
  const sx = o.sx ?? 720, sy = o.sy ?? 1050, k = o.k ?? 1;
  const g = ctx.createLinearGradient(0, 0, 0, sy + 200); g.addColorStop(0, T_.sky0); g.addColorStop(0.45, T_.sky1); g.addColorStop(0.78, T_.sky2); g.addColorStop(1, T_.sky3);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  alpha(0.7, () => { for (let i = 0; i < 70; i++) { const x = rnd(i * 3 + 5) * W, y = rnd(i * 7 + 2) * sy * 0.45; const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + i)); ctx.fillStyle = `rgba(255,240,220,${0.5 * tw * (1 - y / (sy * 0.5))})`; ctx.fillRect(x, y, 2.4, 2.4); } });
  glow(sx, sy, 900 * k, '#FF9A5A', 0.35); glow(sx, sy, 420 * k, '#FFD48A', 0.55);
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.03); for (let i = 0; i < 18; i++) { ctx.rotate(Math.PI / 9); const a = 0.05 + 0.03 * Math.sin(t * 0.8 + i * 1.7); ctx.fillStyle = `rgba(255,220,150,${a * k})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1500, -60); ctx.lineTo(1500, 60); ctx.closePath(); ctx.fill(); } ctx.restore();
  P(circ(sx, sy, 110 * (o.sr ?? 1)), T_.sun, null); glow(sx, sy, 180, '#FFF4D0', 0.6);
  alpha(0.55, () => { for (let i = 0; i < 6; i++) { const y = sy - 380 + i * 70 + rnd(i) * 30, x = ((i * 260 + t * (12 + i * 3)) % (W + 700)) - 350; P(ell(x, y, 260 + rnd(i + 4) * 160, 14 + rnd(i) * 8), i % 2 ? 'rgba(255,170,130,0.45)' : 'rgba(150,110,170,0.5)', null); } });
}

// ---------- the parrot (rose-ringed, stylised). feet at (0,0) on a perch, facing right. o.f flip, o.pose perch|fly|lie, o.flap, o.sil
