// ===== Awazzzz Mindset — "Envy: Fire or Signal?" — new sets (Dec 6 2026): apartment, Konya palace, hammam, curtain gate,
// sideways ledge, glass heart, Soderini's gifts, decree, Rome map, war council, team lift, signal compass
const J = { env: '#8CF06A', env2: '#D8FF7A', envD: '#2E5A1A', teal: '#3FA7A8', teal2: '#8FE0E0', pal0: '#030A18', pal1: '#0A2238', ink: '#0B0710' };
const CITE_K = '— Masnavi, Book II, “The King and his Two Slaves” (tr. R. A. Nicholson)';
const CITE_B2 = '— Masnavi, Book II (tr. R. A. Nicholson)', CITE_B1 = '— Masnavi, Book I (tr. R. A. Nicholson)';
const CITE_D = '— Discourses on Livy, Book III, Ch. 30 (tr. N. H. Thomson)';
const QJ1 = 'Maybe, he sees in me faults I do not see in myself, O King.';
const QJ2 = 'In you the spirit is foul, and in your companion (only) the mouth.';
const QJ3 = 'Man is concealed underneath his tongue: this tongue is the curtain over the gate of the soul.';
const QJ4 = 'You are envious, saying, “I am inferior to so-and-so”… indeed envy is another defect and fault; nay, it is worse than all inferiorities.';
const QJ5 = 'When you practise deceit and envy against one who is without envy, from that envy black stains arise in your heart.';
const QJ6 = '…time stays not, worth suffices not, fortune shifts, and malice will not be won over by any benefit.';
const QJ7 = '…had brought men to fear nothing from his advancement.';

// ---- envy flame (green-gold, flickering teardrops)
function envyFlame(x, y, s, t, k = 1) { if (k <= 0) return; withT(x, y, s * (0.6 + 0.4 * k), 0, () => alpha(k, () => {
  glow(0, -40, 260, '#7CFF4A', 0.32); glow(0, -30, 110, '#E8FF9A', 0.4);
  [[1, '#2E8A2A', 0], [0.75, '#7CE04A', 1.3], [0.48, '#E8FF9A', 2.6]].forEach(([sc, col, ph]) => { const f = 1 + 0.12 * Math.sin(t * 11 + ph) + 0.06 * Math.sin(t * 23 + ph * 2); const sw = Math.sin(t * 7 + ph) * 10 * sc;
    const p = new Path2D(); p.moveTo(0, 0); p.bezierCurveTo(-70 * sc, -10 * sc, -60 * sc, -110 * sc * f, sw, -190 * sc * f); p.bezierCurveTo(60 * sc, -110 * sc * f, 70 * sc, -10 * sc, 0, 0); P(p, col, null); });
  for (let i = 0; i < 6; i++) { const u = ((t * 0.9 + i / 6) % 1); P(circ(Math.sin(i * 3 + t * 2) * 40, -60 - u * 220, 5 * (1 - u)), `rgba(220,255,160,${0.8 * (1 - u)})`, null); } })); }

// ---- modern apartment at night: window city, sofa, a seated figure with a phone; chest ember k
function aptNight(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.0, 1.07, 18, 0, H * 0.6); const fy = PT ? H * 0.74 : H * 0.84; const sx = o.sx ?? (PT ? W * 0.5 : W * 0.33);
  layers([
    { z: 0.03, haze: 0.08, draw: () => { fullFill(grad(0, H, '#070B18', '#020306')); const wx = PT ? W * 0.07 : W * 0.5, ww = PT ? W * 0.86 : W * 0.44, wy = PT ? H * 0.08 : H * 0.07, wh = PT ? H * 0.40 : H * 0.55;
      ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); fullFill(grad(wy, wy + wh, '#0A1430', '#22325A')); moon(wx + ww * 0.78, wy + wh * 0.2, 30, t);
      skyline(wy + wh + 10, '#060B18', 4, wh * 0.6, 'rgba(255,200,120,0.75)', 40); bokeh(t, 16, '#FFB45A', 3, [wx, wy + wh * 0.5, ww, wh * 0.5], 16, 40, 0.14); ctx.restore();
      P(rr(wx, wy, ww, wh, 4), null, '#04060A', 18); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#04060A', 12); line(wx, wy + wh * 0.55, wx + ww, wy + wh * 0.55, '#04060A', 8);
      beam(wx + ww / 2, wy + wh * 0.5, ww * 0.6, sx, fy + 60, ww * 1.2, '140,170,240', 0.06); } },
    { z: 0.4, draw: () => { P(rr(-300, fy, W + 600, H, 0), grad(fy, H, '#0C1020', '#030407'), null); P(ell(sx, fy + 40, 520, 40), 'rgba(0,0,0,0.5)', null);
      if (!PT) { P(rr(W * 0.72, fy - 330, 26, 330, 6), '#05070C', null); P(poly([W * 0.72 - 80, fy - 330, W * 0.72 + 106, fy - 330, W * 0.72 + 60, fy - 440, W * 0.72 - 34, fy - 440]), '#120E0A', null); glow(W * 0.72 + 13, fy - 330, 240, '#FFB45A', 0.18); } } },
    { z: 0.62, draw: () => { // sofa + person
      P(rr(sx - 330, fy - 300, 660, 170, 46), '#0B0F1C', null); P(rr(sx - 360, fy - 150, 720, 120, 30), '#0E1322', null); P(rr(sx - 380, fy - 230, 70, 210, 26), '#0A0E1A', null); P(rr(sx + 310, fy - 230, 70, 210, 26), '#0A0E1A', null);
      const ps = PT ? 1.25 : 1.1; person(sx, fy - 120, ps, { sit: true, col: '#04050A', rim: o.ember > 0 ? lerpC('#7F8CA8', '#9CFF6A', o.ember) : '#7F8CA8', rimA: 0.6 });
      const php = [sx + 26 * ps, fy - 120 - 190 * ps]; withT(php[0], php[1], ps, -0.25, () => { glow(0, 0, 160, '#6AA8FF', 0.45 * (o.phone ?? 1)); P(rr(-22, -40, 44, 80, 8), '#0A0C12', '#2A2E3A', 3); P(rr(-18, -34, 36, 68, 5), `rgba(120,170,255,${0.9 * (o.phone ?? 1)})`, null); });
      line(sx - 40 * ps, fy - 120 - 200 * ps, php[0] - 10, php[1] + 20, '#04050A', 22 * ps);
      if (o.ember > 0) envyFlame(sx - 4 * ps, fy - 120 - 160 * ps, 0.45 * ps, t, o.ember);
      if (o.mid) o.mid(fy, sx); } },
    { z: 1.0, blur: 3, draw: () => { P(rr(PT ? -100 : -80, fy + (PT ? 120 : 60), PT ? 360 : 420, 200, 30), '#020306', null); if (o.near) o.near(fy); } },
  ], cam);
  dust(t, 28, [0, 0, W, H], '170,200,255', 31);
}
// phone close-up chat
function chatPhone(t, x, y, s, k1, k2, k3, o = {}) { phoneN(x, y, s, { glow: 1, screen: () => {
  P(rr(-132, -270, 264, 60, [26, 26, 0, 0]), 'rgba(20,30,60,0.95)', null); P(circ(-96, -240, 18), '#3FA7A8', null); txt('S', -96, -239, 22, '#06121E', 'Montserrat', 900); txt(o.name || 'Sam', -66, -240, 24, '#DDE8FF', 'Montserrat', 800, 'left');
  if (k1 > 0) withT(-10, -150, lerp(0.7, 1, back(k1)), 0, () => alpha(k1, () => { P(rr(-106, -36, 212, 72, 18), '#E8ECF4', null); txt('I GOT THE JOB!!', 0, 0, 22, '#111', 'Montserrat', 900); }));
  if (k2 > 0) { ctx.save(); ctx.font = '800 24px Montserrat'; const s2 = 'Congratulations!'.slice(0, Math.ceil(16 * clamp(k2))); ctx.restore(); withT(18, -40, 1, 0, () => { P(rr(-96, -30, 210, 60, 18), '#2A7A5A', null); txt(s2, -82, 0, 22, '#FFFFFF', 'Montserrat', 800, 'left'); }); }
  if (k3 > 0) withT(0, 120, 1, 0, () => alpha(k3, () => { glow(0, 0, 120, '#7CFF4A', 0.4); txt('…', 0, -6, 40, '#BFFF9A', 'Montserrat', 900); }));
} }); }

// ---- Konya palace at night: arches, lattice, lanterns, moon; dais + king; servants
function turbanMan(x, y, s, o = {}) { withT(x, y, s, o.lean || 0, () => { ctx.scale(o.f || 1, 1); const col = o.col || '#05070E';
  const p = new Path2D(); p.moveTo(-40, -330); p.bezierCurveTo(-78, -230, -100, -100, -108, 0); p.lineTo(108, 0); p.bezierCurveTo(100, -100, 78, -230, 40, -330); p.quadraticCurveTo(0, -348, -40, -330); p.closePath(); P(p, col, null);
  P(ell(0, -370, 32, 38), col, null); P(ell(0, -398, 42, 24), o.turban || col, null); P(ell(12, -414, 16, 12), o.turban || col, null);
  if (o.sash) P(rr(-70, -200, 140, 22, 8), o.sash, null);
  if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.translate(3, 0); ctx.stroke(p); ctx.beginPath(); ctx.ellipse(0, -370, 32, 38, 0, -1.3, 1.3); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -398, 42, 24, 0, -1.4, 0.4); ctx.stroke(); ctx.restore(); }
  if (o.arm) { const a = o.arm; line(30, -260, 30 + Math.cos(a) * 120, -260 + Math.sin(a) * 120, col, 22); }
  if (o.mouth > 0) glow(26, -360, 70, o.mouthCol || '#FF4A2A', 0.6 * o.mouth); }); }
function kingFig(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { // seated king on throne, crown rim-lit
  P(new Path2D('M-150 0 L-150 -420 Q-150 -520 0 -540 Q150 -520 150 -420 L150 0 Z'), '#0A1424', 'rgba(201,150,46,0.7)', 5);
  const p = new Path2D(); p.moveTo(-50, -330); p.bezierCurveTo(-110, -260, -130, -120, -120, 0); p.lineTo(120, 0); p.bezierCurveTo(130, -120, 110, -260, 50, -330); p.quadraticCurveTo(0, -350, -50, -330); p.closePath(); P(p, '#04060C', null);
  P(ell(0, -372, 34, 40), '#04060C', null); P(rr(-66, -170, 132, 26, 8), '#5A3A12', null);
  const cr = new Path2D(); cr.moveTo(-36, -404); cr.lineTo(-40, -446); cr.lineTo(-20, -424); cr.lineTo(0, -458); cr.lineTo(20, -424); cr.lineTo(40, -446); cr.lineTo(36, -404); cr.closePath(); glow(0, -430, 80, M.gold2, 0.35); P(cr, M.gold, '#6A4A14', 3);
  ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = M.gold2; ctx.lineWidth = 4; ctx.translate(3, 0); ctx.stroke(p); ctx.restore();
  if (o.hand != null) { const a = o.hand; line(40, -250, 40 + Math.cos(a) * 150, -250 + Math.sin(a) * 150, '#04060C', 24); P(circ(40 + Math.cos(a) * 160, -250 + Math.sin(a) * 160, 18), '#04060C', null); } }); }
function palaceSet(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.0, 1.06, 22, 0, H * 0.6); const fy = PT ? H * 0.75 : H * 0.82; const PS = PT ? 1.4 : 1;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#04101E', '#010307')); const n = PT ? 3 : 5, aw = W / n;
      for (let a = 0; a < n; a++) { const ax = a * aw + aw * 0.16, w2 = aw * 0.68, top = fy - (PT ? 1050 : 760); const p = new Path2D(); p.moveTo(ax, fy); p.lineTo(ax, top + w2 * 0.6); p.quadraticCurveTo(ax, top, ax + w2 / 2, top - w2 * 0.25); p.quadraticCurveTo(ax + w2, top, ax + w2, top + w2 * 0.6); p.lineTo(ax + w2, fy); p.closePath();
        ctx.save(); ctx.clip(p); fullFill(grad(top, fy, '#0E2A48', '#061426')); if (a === (n >> 1)) { moon(ax + w2 / 2, top + w2 * 0.45, PT ? 70 : 60, t); starsT(t, 30, fy, a + 2); }
        ctx.strokeStyle = 'rgba(63,167,168,0.22)'; ctx.lineWidth = 3; for (let i = -10; i < 20; i++) { ctx.beginPath(); ctx.moveTo(ax + i * 40, top - 100); ctx.lineTo(ax + i * 40 + 600, fy); ctx.moveTo(ax + i * 40, top - 100); ctx.lineTo(ax + i * 40 - 600, fy); ctx.stroke(); } ctx.restore();
        P(p, null, '#1A3A52', 10); } }, haze: 0.06 },
    { z: 0.2, draw: () => { const n = PT ? 3 : 6; for (let i = 0; i < n; i++) lantern(W * (i + 0.5) / n, (PT ? H * 0.2 : H * 0.18) + (i % 2) * 50, PT ? 0.8 : 0.7, t + i, 600); } },
    { z: 0.4, draw: () => { P(rr(-300, fy, W + 600, H, 0), grad(fy, H, '#0C1A2A', '#02050A'), null);
      for (let i = -6; i < 16; i++) line(W / 2 + i * 220 - 1100, H + 40, W / 2 + (i - 5) * 46, fy, 'rgba(160,220,230,0.06)', 2);
      ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 9; i++) P(rr(W / 2 - 520 + i * 120, fy + 30, 70, 70, 6), null, '#3FA7A8', 2); ctx.restore();
      if (o.king !== false) { const kx = o.kx ?? W * 0.5; P(rr(kx - 260 * PS, fy - 40, 520 * PS, 50, 10), '#0E1C2C', '#C9962E', 3); kingFig(kx, fy - 40, (o.ks ?? (PT ? 0.95 : 0.85)) * PS, t, { hand: o.hand }); glow(kx, fy - 380, 340, '#FFC46A', 0.12); } } },
    { z: 0.62, draw: () => { (o.servants || []).forEach(sv => { if ((sv.k ?? 1) <= 0) return; alpha(sv.k ?? 1, () => { if (sv.glow) glow(sv.x, fy - 200, 300, sv.glowCol || M.gold2, sv.glow);
        turbanMan(sv.x, fy + (sv.dy || 0), (sv.s || (PT ? 1.05 : 0.95)) * PS, { f: sv.f, lean: sv.lean, rim: sv.charm ? M.gold2 : J.teal2, rimA: sv.rimA ?? 0.8, turban: sv.charm ? '#6A4A14' : '#0E2A3A', sash: sv.charm ? '#8E6A1E' : null, arm: sv.arm, mouth: sv.mouth, mouthCol: sv.mouthCol }); }); });
      if (o.mid) o.mid(fy); } },
    { z: 1.0, blur: 4, draw: () => { P(rr(-120, -40, 120, H + 80, 0), '#01040A', null); P(rr(W, -40, 120, H + 80, 0), '#01040A', null); if (o.near) o.near(fy); } },
  ], cam);
  dust(t, 40, [0, 0, W, H], '190,230,240', 41);
}
// ---- hammam: dome with star skylights, light shafts through steam, pool
function bathSet(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.04, 1.1, 14, 0, H * 0.55); const fy = PT ? H * 0.72 : H * 0.82;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0A1822', '#03080C')); const cx = W / 2, r = PT ? 620 : 900, cy = fy - (PT ? 300 : 120);
      P(new Path2D(`M${cx - r} ${cy} A${r} ${r * 0.9} 0 0 1 ${cx + r} ${cy} Z`), grad(cy - r, cy, '#123040', '#081822'), null);
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 0.7 * rnd(i * 3.1)), rr2 = r * (0.3 + 0.55 * rnd(i * 1.7)); const sx = cx + Math.cos(a) * rr2 * (i % 2 ? 1 : -1), sy = cy - Math.sin(a) * rr2 * 0.9;
        const st = new Path2D(); for (let k = 0; k < 10; k++) { const ang = k * Math.PI / 5 - 1.57, rad = k % 2 ? 9 : 22; k ? st.lineTo(sx + Math.cos(ang) * rad, sy + Math.sin(ang) * rad) : st.moveTo(sx + Math.cos(ang) * rad, sy + Math.sin(ang) * rad); } st.closePath(); P(st, '#FFF2C8', null); glow(sx, sy, 60, '#FFE2A0', 0.4);
        beam(sx, sy, 30, sx + 60, fy, 220, '255,236,190', 0.07); } } },
    { z: 0.3, draw: () => { P(rr(-300, fy, W + 600, H, 0), grad(fy, H, '#16323C', '#050C10'), null); P(ell(W / 2, fy + 90, PT ? 420 : 620, 60), 'rgba(63,167,168,0.35)', 'rgba(143,224,224,0.4)', 3);
      for (let i = 0; i < 4; i++) P(rr(W * (0.1 + i * 0.27), fy - 520, 60, 520, 6), '#0A1C26', null); } },
    { z: 0.6, draw: () => { if (o.walker != null) { const wx = o.walker; turbanMan(wx, fy + 10, PT ? 1.0 : 0.9, { f: o.wf || 1, rim: M.gold2, turban: '#6A4A14', sash: '#8E6A1E', lean: Math.sin(t * 6) * 0.02 }); }
      if (o.mid) o.mid(fy); } },
    { z: 0.85, draw: () => { for (let i = 0; i < 14; i++) { const u = ((t * 0.05 + rnd(i * 4)) % 1); const x = rnd(i * 7) * W + Math.sin(t * 0.6 + i) * 60, y = fy + 60 - u * (fy * 0.9); glow(x, y, 140 + 120 * rnd(i), '#CFE8EC', 0.10 * Math.sin(Math.PI * u)); } } },
  ], cam);
  dust(t, 20, [0, 0, W, H], '220,240,240', 51);
}
// ---- the gate of the soul: pointed arch, curtain halves lifted by wind (open 0..1); inside pearls/snakes
function pearls(cx, cy, w, h, t, k) { for (let i = 0; i < 26; i++) { const x = cx + (rnd(i * 3) - 0.5) * w, y = cy + (rnd(i * 5) - 0.2) * h * 0.7; const r = 10 + rnd(i) * 16; glow(x, y, r * 3, '#FFF2DC', 0.25 * k); P(circ(x, y, r), `rgba(250,244,230,${k})`, null); P(circ(x - r * 0.3, y - r * 0.3, r * 0.3), `rgba(255,255,255,${k})`, null); } }
function snakes(cx, cy, w, h, t, k) { for (let i = 0; i < 6; i++) { const x0 = cx + (rnd(i * 3) - 0.5) * w * 0.8, y0 = cy + h * 0.35 - rnd(i * 7) * h * 0.2; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#1A2A12'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20; const x = x0 + Math.sin(u * 7 + t * 2 + i) * 30, y = y0 - u * h * 0.55; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const hx = x0 + Math.sin(7 + t * 2 + i) * 30, hy = y0 - h * 0.55; P(ell(hx, hy, 18, 12), `rgba(26,42,18,${k})`, null); P(circ(hx + 6, hy - 3, 3), `rgba(255,70,40,${k})`, null); } }
function curtainGate(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.0, 1.06, 10, 0, H * 0.5); const gx = o.gx ?? W / 2, gy = PT ? H * 0.66 : H * 0.86, gw = o.gw ?? (PT ? 640 : 560), gh = o.gh ?? (PT ? 1000 : 760);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#061222', '#010307')); starsT(t, 80, H * 0.6, 17); P(rr(-300, gy, W + 600, H, 0), '#04080E', null);
      const wall = new Path2D(); wall.rect(-300, -300, W + 600, gy + 300); P(wall, grad(0, gy, '#0A1A2A', '#050C16'), null);
      for (let i = 0; i < 18; i++) for (let j = 0; j < 12; j++) P(rr(i * 120 - 60 + (j % 2) * 60, j * 90 - 20, 110, 82, 4), null, 'rgba(63,167,168,0.08)', 2); } },
    { z: 0.5, draw: () => { const top = gy - gh; const arch = new Path2D(); arch.moveTo(gx - gw / 2, gy); arch.lineTo(gx - gw / 2, top + gw * 0.55); arch.quadraticCurveTo(gx - gw / 2, top, gx, top - gw * 0.22); arch.quadraticCurveTo(gx + gw / 2, top, gx + gw / 2, top + gw * 0.55); arch.lineTo(gx + gw / 2, gy); arch.closePath();
      ctx.save(); ctx.clip(arch); fullFill(grad(top, gy, '#1A0E06', '#050202')); glow(gx, gy - gh * 0.35, gw, o.inside === 'snakes' ? '#5A1A0A' : '#FFE2A0', 0.35 * (o.open ?? 0));
      if (o.inside === 'pearls') pearls(gx, gy - gh * 0.3, gw * 0.8, gh * 0.6, t, o.open ?? 0); else if (o.inside === 'snakes') snakes(gx, gy - gh * 0.05, gw * 0.8, gh * 0.8, t, o.open ?? 0); else if (o.inside === 'both') { ctx.save(); ctx.beginPath(); ctx.rect(gx - gw, -200, gw, H * 2); ctx.clip(); pearls(gx - gw * 0.22, gy - gh * 0.3, gw * 0.4, gh * 0.6, t, o.open ?? 0); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(gx, -200, gw, H * 2); ctx.clip(); snakes(gx + gw * 0.22, gy - gh * 0.05, gw * 0.4, gh * 0.8, t, o.open ?? 0); ctx.restore(); }
      // curtain halves
      const op = ease(o.open ?? 0); for (const sd of [-1, 1]) { const cp = new Path2D(); const lift = op * gh * 0.75; const inner = gx + sd * 4 * (1 - op) - sd * 0; cp.moveTo(gx + sd * gw / 2, top - 200); cp.lineTo(gx, top - 200);
        for (let j = 0; j <= 12; j++) { const u = j / 12; const y = top - 200 + u * (gh + 220 - lift); const x = gx + sd * (op * gw * 0.45 * u + Math.sin(u * 9 + t * 3 + sd) * 10 * (0.3 + op)); cp.lineTo(x, y); }
        cp.lineTo(gx + sd * gw / 2, gy - lift * 0.4); cp.closePath(); P(cp, grad(top, gy, sd < 0 ? '#5A1414' : '#4A1010', '#1E0606'), null);
        ctx.save(); ctx.clip(cp); for (let f = 0; f < 6; f++) line(gx + sd * (20 + f * gw / 12), top - 200, gx + sd * (20 + f * gw / 12 + op * 60), gy, 'rgba(0,0,0,0.3)', 6); ctx.restore(); }
      ctx.restore(); P(arch, null, '#C9962E', 12); ctx.save(); ctx.globalAlpha = 0.5; P(arch, null, '#3FA7A8', 3); ctx.restore();
      if (o.mid) o.mid(gx, gy, gw, gh); } },
    { z: 1.0, draw: () => { if (o.near) o.near(); } },
  ], cam);
  dust(t, 40, [0, 0, W, H], '255,226,170', 61);
}
// ---- sideways: a row of people on one level; the viewer in the middle glancing sideways; a far tower above
function sidewaysSet(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.0, 1.06, 26, 0, H * 0.6); const ly = PT ? H * 0.70 : H * 0.80;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060814', '#010206')); starsT(t, 90, ly * 0.7, 71);
      const tx = PT ? W * 0.82 : W * 0.86; alpha(o.tower ?? 0.8, () => { const th = PT ? 1050 : 690; P(rr(tx - 26, ly - th, 52, th, 4), '#0C1020', null); glow(tx, ly - th - 20, 120, M.gold2, 0.5); P(circ(tx, ly - th - 20, 10), M.gold2, null);
        if (o.towerLabel > 0) chipAt('FAR ABOVE: NO ENVY', tx - (PT ? 170 : 150), ly - th + 60, o.towerLabel, M.gold, PT ? 26 : 24); }); } },
    { z: 0.4, draw: () => { P(rr(-300, ly, W + 600, 30, 6), '#2A2A3A', null); P(rr(-300, ly + 30, W + 600, H, 0), grad(ly, H, '#0A0C16', '#020306'), null); line(-300, ly, W + 300, ly, 'rgba(200,210,255,0.35)', 3); } },
    { z: 0.62, draw: () => { const n = PT ? 5 : 7, sp = W / (n + (PT ? 0.2 : 0.4)), mid = n >> 1; const s = PT ? 0.95 : 0.85;
      for (let i = 0; i < n; i++) { const x = W / 2 + (i - mid) * sp; const me = i === mid; const hi = (o.hi || []).includes(i - mid);
        if (hi) glow(x, ly - 220, 220, J.env, 0.25 * (o.hiK ?? 1));
        person(x, ly, s, { col: '#04050A', rim: me ? (o.envy > 0 ? lerpC('#BFD0FF', J.env, o.envy) : '#BFD0FF') : (hi ? J.env2 : '#5A6478'), rimA: me ? 0.9 : 0.5, f: i < mid ? 1 : -1 });
        if (me) { const look = o.look ?? 0; const hy = ly - 430 * s; P(ell(x - 14 + look * 12, hy - 6, 7, 5), '#E8FFD0', null); P(ell(x + 14 + look * 12, hy - 6, 7, 5), '#E8FFD0', null); P(circ(x - 14 + look * 15, hy - 6, 3), '#0A1A04', null); P(circ(x + 14 + look * 15, hy - 6, 3), '#0A1A04', null);
          if (o.envy > 0) envyFlame(x, ly - 250 * s, 0.35, t, o.envy); if (o.leak > 0) for (let k = 0; k < 2; k++) { const side = k ? 1 : -1; for (let j = 0; j < 7; j++) { const u = clamp(o.leak * 1.4 - j * 0.1); if (u <= 0) continue; glow(x + side * u * sp * 0.9, hy + 40 - Math.sin(u * 3.14) * 40 + Math.sin(t * 3 + j) * 8, 30, J.env, 0.35); } } }
        if (o.labels && o.labels[i - mid]) chipAt(o.labels[i - mid][0], x, ly - 480 * s - 50, o.labels[i - mid][1], J.env2, PT ? 26 : 24); } } },
  ], cam);
  dust(t, 30, [0, 0, W, H], '200,255,180', 81);
}
// ---- glass heart with black stains spreading (stain 0..1)
function glassHeart(x, y, s, t, stain = 0, o = {}) { withT(x, y, s, 0, () => { const h = new Path2D('M0 150 C-60 100 -220 20 -220 -80 C-220 -170 -140 -220 -76 -220 C-36 -220 -12 -196 0 -170 C12 -196 36 -220 76 -220 C140 -220 220 -170 220 -80 C220 20 60 100 0 150 Z');
  glow(0, -40, 380, o.col || '#8FE0E0', 0.25 * (1 - stain * 0.6)); P(h, 'rgba(160,230,240,0.18)', 'rgba(200,250,255,0.85)', 5);
  ctx.save(); ctx.clip(h); for (let i = 0; i < 12; i++) { const k = clamp(stain * 1.6 - i * 0.06); if (k <= 0) continue; const bx = (rnd(i * 3) - 0.5) * 340, by = -170 + rnd(i * 5) * 280; const r = 20 + 70 * k * (0.5 + rnd(i));
    const b = new Path2D(); for (let j = 0; j <= 14; j++) { const a = j / 14 * 6.283; const rr2 = r * (0.75 + 0.25 * Math.sin(a * 3 + i)); j ? b.lineTo(bx + Math.cos(a) * rr2, by + Math.sin(a) * rr2) : b.moveTo(bx + Math.cos(a) * rr2, by + Math.sin(a) * rr2); } b.closePath(); P(b, `rgba(6,8,10,${0.85 * k})`, null); }
  ctx.restore(); alpha(0.5, () => P(ell(-100, -140, 40, 18, -0.6), '#FFFFFF', null)); }); }
// ---- Soderini's gifts: a robed figure offering coins/scrolls to rivals whose rims stay red
function giftsSet(t, d, o = {}) { hallSet(t, d, { cam: o.cam || camL(t, d, 1.0, 1.06, 22, 0, H * 0.6), row: (fy) => {
    const sx = PT ? W * 0.5 : W * 0.3; const ry = fy + 20; robed(sx, ry, PT ? 1.1 : 1.0, { col: '#0A0507', rim: M.gold2, rimA: 0.85, capCol: '#7A1414', glow: 0.18 });
    alpha(o.banner ?? 1, () => { line(sx - 150, ry, sx - 150, ry - 560, '#3A2410', 8); P(poly([sx - 150, ry - 550, sx - 30, ry - 530, sx - 50, ry - 460, sx - 150, ry - 470]), '#8E1B1B', '#C9962E', 3); txt('GONFALONIERE', sx - 100, ry - 500, 14, '#F6D27A', 'Oswald', 700); });
    const rv = PT ? [[0.18, 1.32], [0.5, 1.38], [0.82, 1.32]] : [[0.56, 0], [0.68, 0], [0.80, 0], [0.92, 0]];
    rv.forEach(([fx, fyOff], i) => { const x = W * fx, y = PT ? fy + 20 + (fyOff - 1) * 700 : ry; robed(x, y, PT ? 0.8 : 0.85, { col: '#07050A', rim: '#FF5A3A', rimA: 0.35 + 0.5 * (o.cold ?? 0), capCol: '#2A1A1A' }); glow(x, y - 330 * (PT ? 0.8 : 0.85), 50, '#FF3A2A', 0.4 * (o.cold ?? 0)); });
    const gk = o.gifts ?? 0; for (let i = 0; i < rv.length * 2; i++) { const u = clamp(gk * 2 - i * 0.18); if (u <= 0) continue; const tgt = rv[i % rv.length]; const tx = W * tgt[0], ty = PT ? fy + 20 + (tgt[1] - 1) * 700 - 280 : ry - 280;
      const bounce = u > 0.7 ? (u - 0.7) / 0.3 : 0; const x = lerp(sx + 60, tx, Math.min(u / 0.7, 1)), y = lerp(ry - 300, ty, Math.min(u / 0.7, 1)) - Math.sin(Math.min(u / 0.7, 1) * 3.14) * 160 + bounce * bounce * 400;
      alpha(1 - bounce, () => { if (i % 2) { P(circ(x, y, 16), M.gold, '#6A4A14', 3); glow(x, y, 40, M.gold2, 0.4); } else { P(rr(x - 26, y - 12, 52, 24, 10), '#EADBB8', '#8A6A3A', 2); } }); }
    if (o.mid) o.mid(fy); } }); }
// ---- decree / date card (1512)
function decree(t, k, rows, o = {}) { const cx = W / 2, cy = PT ? H * 0.42 : H * 0.48; const pw = PT ? 900 : 1240, ph = PT ? 1060 : 720;
  withT(cx, cy + (1 - easeOut(k)) * 60, 1, -0.01, () => alpha(clamp(k * 1.5), () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; P(rr(-pw / 2, -ph / 2, pw, ph, 10), grad(-ph / 2, ph / 2, '#EADBB8', '#C9B080'), null); ctx.restore();
    txt(o.year || '1512', 0, -ph / 2 + (PT ? 150 : 120), PT ? 150 : 130, '#5A1A12', 'CrimsonText', 700); line(-pw / 2 + 80, -ph / 2 + (PT ? 250 : 210), pw / 2 - 80, -ph / 2 + (PT ? 250 : 210), '#5A1A12', 3);
    rows.forEach(([s, rk, col], i) => { if (rk <= 0) return; alpha(rk, () => { const y = -ph / 2 + (PT ? 340 : 290) + i * (PT ? 130 : 110); P(circ(-pw / 2 + 110, y, 12), col || '#8E1B1B', null); txt(s, -pw / 2 + 150, y + 2, PT ? 46 : 46, '#24170C', 'CrimsonText', 700, 'left'); }); });
    if (o.seal > 0) withT(pw / 2 - 130, ph / 2 - 120, lerp(1.6, 1, easeOut(o.seal)), 0, () => alpha(o.seal, () => { P(circ(0, 0, 70), '#7A1414', '#4A0A0A', 6); txt(o.sealT || 'M', 0, 4, 60, '#E8A0A0', 'CrimsonText', 700); })); })); }
// ---- Rome map (parchment): Rome centre, enemies converging, three armies
function romeMap(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 10, 0, H * 0.5);
  layers([{ z: 0.03, draw: () => { fullFill(grad(0, H, '#140A06', '#050302')); glow(W / 2, H / 2, W * 0.6, '#FFB45A', 0.12); } },
    { z: 0.5, draw: () => { const pw = PT ? 980 : 1500, ph = PT ? 1500 : 820, cx = W / 2, cy = PT ? H * 0.46 : H * 0.46; withT(cx, cy, 1, 0.005, () => {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-pw / 2, -ph / 2, pw, ph, 8), grad(-ph / 2, ph / 2, '#E6D4AA', '#BFA270'), null); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(90,60,30,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-pw * 0.1, -ph / 2); ctx.bezierCurveTo(-pw * 0.05, -ph * 0.1, pw * 0.05, ph * 0.05, -pw * 0.02, ph / 2); ctx.stroke(); ctx.restore(); txt('TIBER', -pw * 0.1, -ph * 0.3, 26, 'rgba(90,60,30,0.6)', 'CrimsonText', 600);
      const rk = o.rome ?? 1; alpha(rk, () => { glow(0, 0, 120, '#C0392B', 0.3); P(circ(0, 0, 54), 'rgba(142,27,27,0.25)', '#5A1A12', 6); for (let i = 0; i < 12; i++) { const a = i * 0.5236; P(rr(Math.cos(a) * 54 - 7, Math.sin(a) * 54 - 7, 14, 14, 2), '#5A1A12', null); } txt('ROMA', 0, 92, 44, '#5A1A12', 'CrimsonText', 700); });
      const foes = [['ETRURIA', 0, -ph * 0.36], ['LATINS · HERNICI', pw * 0.30, ph * 0.08], ['VOLSCI', -pw * 0.12, ph * 0.36]];
      foes.forEach(([nm, x, y], i) => { const k = clamp((o.foes ?? 0) * 1.5 - i * 0.25); if (k <= 0) return; alpha(k, () => { txt(nm, x, y, PT ? 40 : 40, '#24170C', 'Oswald', 700); const ax = x * (1 - 0.65 * k), ay = y * (1 - 0.65 * k) + 0; ctx.save(); ctx.strokeStyle = '#8E1B1B'; ctx.lineWidth = 10; ctx.setLineDash([22, 12]); ctx.beginPath(); ctx.moveTo(x * 0.85, y * 0.85 + 40 * Math.sign(-y)); ctx.lineTo(ax * 0.9, ay * 0.9); ctx.stroke(); ctx.restore(); P(circ(ax * 0.9, ay * 0.9, 14), '#8E1B1B', null); }); });
      const ar = [['I · CAMILLUS', -pw * 0.2, -ph * 0.14], ['II · SERVILIUS', pw * 0.2, ph * 0.22], ['III · CITY GUARD', pw * 0.1, -ph * 0.12]];
      ar.forEach(([nm, x, y], i) => { const k = clamp((o.armies ?? 0) * 1.6 - i * 0.3); if (k <= 0) return; withT(x, y, lerp(0.6, 1, back(k)), 0, () => alpha(k, () => { P(rr(-24, -60, 48, 60, 8), '#7A1414', '#C9962E', 3); line(0, -60, 0, -100, '#3A2410', 5); txt(nm, 0, 30, PT ? 28 : 26, '#24170C', 'Oswald', 700); })); });
      if (o.mid) o.mid(pw, ph); }); } }], cam);
  dust(t, 30, [0, 0, W, H], '255,220,170', 91); }
// ---- laurel wreath
function laurel(x, y, s, k = 1) { withT(x, y, s, 0, () => alpha(k, () => { for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const a = -0.3 - i * 0.42; withT(sd * Math.cos(a) * 40, Math.sin(a) * -22 + 10, 1, sd * (a + 1.4), () => P(ell(0, 0, 12, 5), '#C9A030', null)); } glow(0, 0, 70, M.gold2, 0.3); })); }
// ---- war council: commanders in an arc around Camillus; standard; brazier light
function councilSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 20, 0, H * 0.62); const fy = PT ? H * 0.70 : H * 0.84;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#160A06', '#040202')); for (let i = 0; i < (PT ? 4 : 7); i++) { const cx = W * (i + 0.5) / (PT ? 4 : 7); P(rr(cx - 40, fy - 760, 80, 760, 6), grad(fy - 760, fy, '#2A1A12', '#0C0604'), null); P(rr(cx - 60, fy - 790, 120, 40, 4), '#2A1A12', null); for (let f = -2; f <= 2; f++) line(cx + f * 14, fy - 750, cx + f * 14, fy - 10, 'rgba(0,0,0,0.35)', 3); } haze(fy - 600, fy, '180,80,30', 0.15); }, haze: 0.08 },
    { z: 0.3, draw: () => { P(rr(-300, fy, W + 600, H, 0), grad(fy, H, '#1E0E08', '#050202'), null); withT(W * 0.5, fy - (PT ? 980 : 690), PT ? 1.1 : 1, 0, () => { line(0, 0, 0, 260, '#2A1A0A', 8); P(poly([-60, 10, 60, 10, 50, 110, -50, 110]), '#6A1010', '#C9962E', 4); txt('SPQR', 0, 60, 34, '#E2B04A', 'CrimsonText', 700); }); } },
    { z: 0.6, draw: () => { const cx = W / 2; const n = PT ? 4 : 6; const nod = o.nod ?? 0;
      for (let i = 0; i < n; i++) { const side = i < n / 2 ? -1 : 1, j = i < n / 2 ? i : i - n / 2; const x = cx + side * ((PT ? 230 : 300) + j * (PT ? 200 : 230)), y = fy + 10 - j * 10;
        withT(x, y, 1, side * -0.12 * nod * (0.5 + 0.5 * Math.sin(t * 2 + i)), () => robed(0, 0, PT ? 0.72 : 0.7, { col: '#0A0504', rim: '#FFB06A', rimA: 0.35 + 0.35 * (o.warm ?? 0), cap: false })); }
      glow(cx, fy - 260, 360, M.gold2, 0.2 + 0.2 * (o.cam_glow ?? 1)); robed(cx, fy + 20, PT ? 0.95 : 0.9, { col: '#0A0504', rim: M.gold2, rimA: 0.9, cap: false }); laurel(cx, fy + 20 - 372 * (PT ? 0.95 : 0.9) - 26, PT ? 1.0 : 0.95, o.laurel ?? 1);
      // brazier
      const bx = PT ? W * 0.5 : W * 0.5; const by = fy + (PT ? 260 : 140); if (!PT) { P(poly([bx - 70, by - 60, bx + 70, by - 60, bx + 40, by, bx - 40, by]), '#2A1A0A', null); glow(bx, by - 90, 200, '#FF8A3A', 0.5 * flick(t)); for (let i = 0; i < 3; i++) P(ell(bx - 30 + i * 30, by - 80 - 20 * flick(t + i), 16, 34 * flick(t + i * 2)), '#FFB45A', null); }
      if (o.mid) o.mid(fy); } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,180,120', 101); }
// ---- signal compass: needle points to a star "ONE THING"
function signalCompass(x, y, r, t, k, o = {}) { withT(x, y, 1, 0, () => { glow(0, 0, r * 1.8, '#8FE0E0', 0.25 * k); P(circ(0, 0, r), 'rgba(6,20,32,0.9)', '#C9962E', 8); for (let i = 0; i < 24; i++) { const a = i * 0.2618; line(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, Math.cos(a) * r * (i % 6 ? 0.9 : 0.75), Math.sin(a) * r * (i % 6 ? 0.9 : 0.75), '#C9962E', i % 6 ? 2 : 5); }
  const ang = lerp(Math.sin(t * 7) * 1.5, o.to ?? -0.6, ease(k)); withT(0, 0, 1, ang, () => { P(poly([0, -r * 0.7, 18, 0, 0, r * 0.25, -18, 0]), '#E8FF9A', null); P(poly([0, r * 0.7, 18, 0, -18, 0]), '#3A4A5A', null); }); P(circ(0, 0, 14), '#C9962E', null); }); }
