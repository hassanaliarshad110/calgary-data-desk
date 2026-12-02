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
function parrot(x, y, s, t, o = {}) {
  const f = o.f || 1, pose = o.pose || 'perch', sil = o.sil, rim = o.rim || 'rgba(255,214,150,0.9)';
  const cB = sil ? T_.body : T_.green, cB2 = sil ? T_.body : T_.green2, cC = sil ? T_.body : T_.lime, cK = sil ? T_.body : T_.beak;
  withT(x, y, s, o.rot || 0, () => { ctx.scale(f, 1);
    const bob = pose === 'perch' ? Math.sin(t * 2.2) * 3 : 0;
    // tail
    const tail = new Path2D(); if (pose === 'fly') { tail.moveTo(-40, -80); tail.quadraticCurveTo(-140, -70, -230, -40); tail.quadraticCurveTo(-140, -50, -40, -60); }
    else { tail.moveTo(-14, -30); tail.quadraticCurveTo(-40, 60, -70, 170); tail.quadraticCurveTo(-28, 70, 10, -26); }
    tail.closePath(); P(tail, cB2, null);
    // body
    const by = pose === 'fly' ? -70 : -78 + bob; const br = pose === 'fly' ? -1.35 : -0.35;
    const body = new Path2D(); body.ellipse(0, by, 40, 66, br, 0, 6.283); P(body, cB, null);
    if (!sil) { ctx.save(); ctx.clip(body); P(ell(16, by + 18, 24, 46, br), cC, null); ctx.restore(); }
    // head
    const hx = pose === 'fly' ? 66 : 20, hy = pose === 'fly' ? -88 : -146 + bob;
    P(circ(hx, hy, 30), cB, null);
    if (o.bald && !sil) { const bk2 = new Path2D(); bk2.arc(hx, hy, 30, Math.PI * 0.95, Math.PI * 2.15); bk2.closePath(); P(bk2, '#E8B8A8', null); P(ell(hx - 4, hy - 18, 10, 5, -0.3), 'rgba(255,255,255,0.75)', null); for (let i = 0; i < 4; i++) P(circ(hx - 20 + i * 12, hy - 2 + (i % 2) * 4, 2.2), 'rgba(160,90,80,0.6)', null); }
    if (o.bald && sil) glow(hx - 4, hy - 20, 26, '#FFE6C8', 0.8);
    if (!sil) { ctx.save(); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hx - 4, hy + 4, 27, 0.6, 2.2); ctx.stroke(); ctx.strokeStyle = '#E86A8A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx - 4, hy + 4, 31, 0.5, 2.0); ctx.stroke(); ctx.restore();
      P(circ(hx + 10, hy - 6, 5.5), '#0A0A0A', null); P(circ(hx + 12, hy - 8, 1.8), '#FFF', null); }
    const op = (o.open || 0) * 14; const bk = new Path2D(); bk.moveTo(hx + 22, hy - 14 - op * 0.4); bk.quadraticCurveTo(hx + 56, hy - 10 - op, hx + 48, hy + 18 - op); bk.quadraticCurveTo(hx + 38, hy + 4 - op * 0.6, hx + 24, hy + 6 - op * 0.3); bk.closePath(); P(bk, cK, null); if (op > 0) { const lw = new Path2D(); lw.moveTo(hx + 24, hy + 8); lw.quadraticCurveTo(hx + 44, hy + 10 + op * 0.4, hx + 36, hy + 24 + op * 0.4); lw.quadraticCurveTo(hx + 28, hy + 18, hx + 22, hy + 12); lw.closePath(); P(lw, sil ? T_.body : '#7A2A1E', null); }
    // wing
    if (pose === 'fly') { const fl = Math.sin(o.flap ?? t * 14); withT(0, -84, 1, 0, () => { const wg = new Path2D(); wg.moveTo(-30, 0); wg.quadraticCurveTo(-10, -150 * fl, 70, -170 * fl); wg.quadraticCurveTo(30, -60 * fl, 40, 0); wg.closePath(); P(wg, cB2, null); if (!sil) alpha(0.6, () => { ctx.strokeStyle = '#0F4A26'; ctx.lineWidth = 3; ctx.stroke(wg); }); }); }
    else { const wg = new Path2D(); wg.ellipse(-8, by + 6, 28, 58, br + 0.15, 0, 6.283); P(wg, cB2, null); if (!sil) alpha(0.5, () => { for (let i = 0; i < 4; i++) line(-20 + i * 6, by + 20 + i * 10, -30 + i * 6, by + 56, '#0F4A26', 3); }); }
    // feet
    if (pose === 'perch') { P(rr(-6, -16, 9, 18, 3), sil ? T_.body : '#7A6A5A', null); P(rr(10, -16, 9, 18, 3), sil ? T_.body : '#7A6A5A', null); }
    // rim light
    if (sil || o.rimA) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.translate(3, -2); ctx.beginPath(); ctx.ellipse(0, by, 40, 66, br, -1.9, 0.4); ctx.stroke(); ctx.beginPath(); ctx.arc(hx, hy, 30, -1.6, 0.8); ctx.stroke(); ctx.restore(); }
  });
}
// a falling feather
function feather(x, y, s, rot, col = T_.green) { withT(x, y, s, rot, () => { const p = new Path2D(); p.moveTo(0, -40); p.quadraticCurveTo(16, -10, 0, 40); p.quadraticCurveTo(-16, -10, 0, -40); P(p, col, null); line(0, -40, 0, 46, 'rgba(255,240,200,0.6)', 2); }); }

