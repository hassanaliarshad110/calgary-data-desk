// ===== Awazzzz Mindset — "Anger: Weapon or Poison?" — new sets for this episode (landscape + portrait)
// Amida walls & Persian camp · word-arrows · bakery street · Roman shield line · locker room · Konya night · bazaar with lantern monk · two roads · profile head · night/morning phone
const A = { dusk0: '#1A0608', dusk1: '#5A1410', dusk2: '#C0502A', stone: '#2A1612', stone2: '#170A08', fire: '#FF8A3A', ink: '#050304', jeer: '#FF5A3A' };
function tri(a, b, c) { return poly([a[0], a[1], b[0], b[1], c[0], c[1]]); }
// ---- Persian tent: k 1 standing .. 0 struck flat
function tent(x, y, s, k, o = {}) { withT(x, y, s, 0, () => { const h = lerp(14, 150, ease(k)), w = lerp(260, 200, ease(k));
  P(ell(0, 4, w * 0.6, 16), 'rgba(0,0,0,0.5)', null);
  const p = new Path2D(); p.moveTo(-w / 2, 0); p.quadraticCurveTo(-w * 0.2, -h * 0.55, 0, -h); p.quadraticCurveTo(w * 0.2, -h * 0.55, w / 2, 0); p.closePath();
  P(p, o.col || '#2A0E0A', null); alpha(0.5, () => { ctx.save(); ctx.clip(p); P(poly([0, -h, w * 0.08, 0, -w * 0.08, 0]), 'rgba(255,140,60,0.25)', null); ctx.restore(); });
  ctx.save(); ctx.strokeStyle = o.rim || 'rgba(255,150,80,0.55)'; ctx.lineWidth = 3; ctx.stroke(p); ctx.restore();
  if (k > 0.6) { line(0, -h, 0, -h - 40 * k, '#0A0404', 4); P(poly([0, -h - 40 * k, 34 * k, -h - 30 * k, 0, -h - 20 * k]), o.flag || '#8E1B1B', null); } }); }
function campfire(x, y, s, t, k = 1) { if (k <= 0) return; withT(x, y, s, 0, () => { glow(0, -20, 160 * flick(t + x), '#FF7A2A', 0.45 * k);
  for (let i = 0; i < 3; i++) { const h = (60 + 24 * Math.sin(t * 9 + i * 2)) * k; P(new Path2D(`M${-22 + i * 16} 0 Q${-30 + i * 16} ${-h * 0.5} ${-8 + i * 16} ${-h} Q${6 + i * 16} ${-h * 0.5} ${4 + i * 16} 0 Z`), i === 1 ? '#FFD27A' : '#FF7A2A', null); }
  line(-30, 4, 30, -4, '#1A0A04', 8); line(-30, -4, 30, 4, '#1A0A04', 8); }); }
// ---- tiny jeering figure on the battlement (arms up, bobbing)
function jeerer(x, y, s, t, k, seed = 1) { withT(x, y - Math.abs(Math.sin(t * 7 + seed)) * 6 * k, s, 0, () => {
  P(ell(0, -78, 13, 15), A.ink, null); P(rr(-16, -64, 32, 64, 10), A.ink, null);
  const a = lerp(0.2, 1, k) * (0.8 + 0.2 * Math.sin(t * 9 + seed)); ctx.strokeStyle = A.ink; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -56); ctx.lineTo(-12 - 22 * a, -56 - 34 * a); ctx.moveTo(12, -56); ctx.lineTo(12 + 22 * a, -56 - 34 * a + Math.sin(t * 11 + seed) * 6 * k); ctx.stroke(); }); }
// ---- the city of Amida on its rise: wall with towers, houses behind, defenders on the battlements
function amidaWall(cx, y, w, s, t, o = {}) { const jeer = o.jeer || 0, crack = o.crack || 0, fireK = o.burn || 0;
  withT(cx, y, s, 0, () => { const hw = w / 2;
    // houses behind the wall (flat roofs, warm windows)
    for (let i = 0; i < 16; i++) { const hx = -hw + 40 + i * (w - 80) / 15, hh = 110 + rnd(i * 3.1) * 120, ww = 70 + rnd(i * 1.7) * 40;
      P(rr(hx - ww / 2, -170 - hh, ww, hh + 10, 3), i % 2 ? '#1C0C0A' : '#140806', null);
      if (rnd(i * 4.2) > 0.35) P(rr(hx - 8, -150 - hh * 0.6, 14, 20, 2), `rgba(255,${160 + 40 * rnd(i)},80,${0.55 + 0.3 * Math.sin(t * 2 + i)})`, null); }
    // wall
    const wallTop = -170; P(rr(-hw, wallTop, w, 190, 0), grad(wallTop, 20, '#3A1C14', '#160806'), null);
    for (let i = 0; i < Math.floor(w / 40); i++) P(rr(-hw + i * 40 + 4, wallTop - 28, 26, 30, 2), '#3A1C14', null);  // crenels
    for (let r = 0; r < 5; r++) for (let c = 0; c < Math.floor(w / 70); c++) line(-hw + c * 70 + (r % 2) * 35, wallTop + 20 + r * 34, -hw + c * 70 + (r % 2) * 35 + 60, wallTop + 20 + r * 34, 'rgba(0,0,0,0.25)', 2);
    // towers
    [-hw + 30, -hw * 0.35, hw * 0.35, hw - 30].forEach((tx, i) => { P(rr(tx - 55, wallTop - 120, 110, 310, 4), grad(wallTop - 120, 190, '#40201A', '#170906'), null);
      for (let k = 0; k < 3; k++) P(rr(tx - 52 + k * 40, wallTop - 148, 26, 30, 2), '#40201A', null); P(rr(tx - 9, wallTop - 80, 18, 34, 9), 'rgba(255,170,90,0.6)', null); });
    // gate
    const g = new Path2D(); g.moveTo(-70, 20); g.lineTo(-70, -60); g.arc(0, -60, 70, Math.PI, 0); g.lineTo(70, 20); g.closePath(); P(g, '#080304', null);
    // defenders on battlements
    const n = o.crowd ?? 22; for (let i = 0; i < n; i++) { const jx = -hw + 70 + i * (w - 140) / (n - 1); jeerer(jx, wallTop - 26, 0.9 + 0.2 * rnd(i), t, jeer, i * 1.7); }
    // rim light on wall top
    alpha(0.6, () => line(-hw, wallTop, hw, wallTop, 'rgba(255,170,90,0.5)', 3));
    if (crack > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,90,50,${0.9 * crack})`; ctx.lineWidth = 6; ctx.shadowColor = '#FF4A2A'; ctx.shadowBlur = 20; ctx.beginPath(); let px = 110, py = wallTop + 8; ctx.moveTo(px, py);
      for (let i = 0; i < 9 * crack; i++) { px += (rnd(i * 2.3) - 0.4) * 50; py += 22; ctx.lineTo(px, py); } ctx.stroke(); ctx.restore(); }
    if (fireK > 0) { glow(0, wallTop - 60, w * 0.6, '#FF5A2A', 0.35 * fireK); }
  }); }
// ---- whole Amida set: dusk/night sky, hills, city, camp in the foreground
function amidaSet(t, d, o = {}) {
  const cam = o.cam || camL(t, d, 1.0, 1.07, 22, 0, H * 0.62); const night = o.night ?? 0.4;
  const cityY = PT ? H * 0.50 : H * 0.60, cityW = PT ? 1400 : 1900, campY = PT ? H * 0.66 : H * 0.88;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, lerpC('#3A0E0C', '#0A0410', night), lerpC('#C0502A', '#3A1410', night)));
      glow(W * 0.5, cityY - 80, W * 0.6, '#FF8A4A', 0.35 * (1 - night) + 0.12); if (night > 0.5) for (let i = 0; i < 70; i++) { const sx = rnd(i * 3) * W, sy = rnd(i * 7) * H * 0.4; P(circ(sx, sy, 1.6), `rgba(255,230,200,${(night - 0.5) * 1.4 * (0.4 + 0.6 * Math.sin(t + i))})`, null); }
      P(circ(W * 0.78, H * 0.18, 46), `rgba(255,${lerp(200, 230, night)},${lerp(140, 200, night)},0.85)`, null); } },
    { z: 0.08, draw: () => { const p = new Path2D(); p.moveTo(-300, cityY + 40); for (let i = 0; i <= 12; i++) p.lineTo(-300 + i * (W + 600) / 12, cityY - 40 - rnd(i * 2.2) * 140); p.lineTo(W + 300, H); p.lineTo(-300, H); p.closePath(); P(p, '#24090A', null); haze(cityY - 160, cityY + 60, '255,120,70', 0.18); } },
    { z: 0.25, draw: () => { P(new Path2D(`M-300 ${cityY + 30} Q ${W / 2} ${cityY - 30} ${W + 300} ${cityY + 30} L ${W + 300} ${H} L -300 ${H} Z`), '#150605', null);
      amidaWall(W / 2, cityY, cityW, PT ? 1.0 : 0.92, t, o); if (o.city) o.city(); } },
    { z: 0.55, draw: () => { P(rr(-300, campY - 60, W + 600, H, 0), grad(campY - 60, H, '#1A0806', '#070203'), null);
      const tk = o.tents ?? 1; const xs = PT ? [0.12, 0.42, 0.74, 0.98] : [0.08, 0.27, 0.50, 0.72, 0.93];
      xs.forEach((fx, i) => tent(W * fx, campY + (i % 2) * (PT ? 260 : 30) + (PT && i === 3 ? -130 : 0), PT ? 1.35 : 1.05, clamp(tk * 1.4 - i * 0.1), {}));
      [0.18, 0.6, 0.84].forEach((fx, i) => campfire(W * fx, campY + 60, PT ? 1.0 : 0.8, t + i, o.fires ?? 1));
      if (PT) { tent(W * 0.12, H * 0.95, 2.6, clamp((o.tents ?? 1) * 1.3), {}); tent(W * 0.9, H * 0.97, 2.9, clamp((o.tents ?? 1) * 1.2), {}); campfire(W * 0.52, H * 0.93, 1.9, t, o.fires ?? 1); for (let i = 0; i < 5; i++) line(W * (0.28 + i * 0.1), H * 0.98, W * (0.3 + i * 0.1), H * 0.80 - (i % 2) * 40, '#0A0404', 7); }
      if (o.camp) o.camp(campY); } },
    { z: 0.9, blur: 3, draw: () => { for (let i = 0; i < 9; i++) { const gx = -100 + i * (W + 200) / 8; P(new Path2D(`M${gx - 90} ${H + 20} Q ${gx} ${H - 120 - rnd(i) * 80} ${gx + 90} ${H + 20} Z`), '#050202', null); } } },
  ], cam);
  dust(t, 50, [0, 0, W, H], '255,170,110', 4); haze(H * 0.4, H, '40,10,8', 0.15);
}
// ---- spoken insult as a jagged glowing shard
function shard(s, x, y, size, k, rot = 0, col = A.jeer) { if (k <= 0) return; withT(x, y, lerp(0.5, 1, back(clamp(k))), rot, () => alpha(clamp(k * 1.4), () => {
  ctx.font = `900 ${size}px Montserrat`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.5; const p = new Path2D(); p.moveTo(-w / 2, -h / 2); for (let i = 1; i <= 6; i++) p.lineTo(-w / 2 + w * i / 6, -h / 2 + (i % 2 ? -10 : 6)); p.lineTo(w / 2 + 16, 0); p.lineTo(w / 2, h / 2); for (let i = 5; i >= 0; i--) p.lineTo(-w / 2 + w * i / 6, h / 2 + (i % 2 ? 10 : -6)); p.lineTo(-w / 2 - 16, 0); p.closePath();
  glow(0, 0, w * 0.7, col, 0.35); P(p, 'rgba(40,6,4,0.85)', col, 3); txt(s, 0, 2, size, '#FFE8D8', 'Montserrat', 900); })); }
// ---- a glowing arrow along a quadratic path; k = progress 0..1; returns tip position
function arrowPath(x0, y0, cx, cy, x1, y1, k, col = '255,106,58', lw = 7) { if (k <= 0) return [x0, y0]; const q = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1];
  const k0 = Math.max(0, k - 0.35); ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = `rgba(${col},0.9)`; ctx.shadowBlur = 24;
  for (let i = 0; i < 24; i++) { const a = lerp(k0, k, i / 24), b = lerp(k0, k, (i + 1) / 24); const [ax, ay] = q(a), [bx, by] = q(b); ctx.strokeStyle = `rgba(${col},${(i / 24) * 0.95})`; ctx.lineWidth = lw * (0.3 + 0.7 * i / 24); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
  const [tx, ty] = q(k), [px, py] = q(Math.max(0, k - 0.02)); const ang = Math.atan2(ty - py, tx - px);
  withT(tx, ty, 1, ang, () => { P(poly([18, 0, -16, -12, -8, 0, -16, 12]), `rgba(${col},1)`, null); }); ctx.restore(); return [tx, ty]; }
// ---- Machiavelli at his desk (landscape-friendly): study + thinker silhouette + book
function deskScene(t, d, o = {}) { studyL(t, d, { cam: o.cam || camL(t, d, 1.02, 1.1, 18) }); if (o.after) o.after(); }
// ---- open book with title (Discourses)
function openBook(x, y, s, title, k = 1, t = 0) { withT(x, y, s, 0, () => { glow(0, -40, 380, '#FFC46A', 0.25 * k);
  P(new Path2D('M-260 0 Q-130 -30 0 0 L0 -220 Q-130 -250 -260 -220 Z'), '#E8D6AE', null); P(new Path2D('M260 0 Q130 -30 0 0 L0 -220 Q130 -250 260 -220 Z'), '#DCC79A', null);
  P(new Path2D('M-272 10 Q-130 -18 0 12 Q130 -18 272 10 L262 0 Q130 -30 0 0 Q-130 -30 -262 0 Z'), '#5A1A12', null);
  alpha(k, () => { txt(title, -130, -190, 26, '#5A1A12', 'CrimsonText', 700); for (let i = 0; i < 6; i++) { line(-230, -150 + i * 24, -40, -152 + i * 24, 'rgba(40,24,10,0.55)', 3); line(30, -152 + i * 24, 230, -150 + i * 24, 'rgba(40,24,10,0.55)', 3); } }); }); }
// ---- bakery street at night: two shopfronts
function shopfront(x, y, s, name, lit, t, o = {}) { withT(x, y, s, 0, () => {
  P(rr(-260, -520, 520, 520, 6), o.wall || '#1A1012', null); P(rr(-280, -560, 560, 60, 6), '#0E0809', null);
  P(rr(-240, -360, 480, 300, 4), grad(-360, -60, lerpC('#1A1418', '#FFC37A', lit), lerpC('#0E0A0C', '#C8783A', lit)), '#0A0607', 10);
  glow(0, -200, 420, '#FFB45A', 0.45 * lit); alpha(0.3 + 0.7 * lit, () => { ctx.save(); ctx.font = '700 46px CrimsonText'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#FFC46A'; ctx.shadowBlur = 24 * lit; ctx.fillStyle = lerpC('#6A5A50', '#FFE7B8', lit); ctx.fillText(name, 0, -432); ctx.restore(); });
  // awning stripes
  for (let i = 0; i < 8; i++) P(poly([-260 + i * 65, -380, -260 + (i + 1) * 65, -380, -250 + (i + 1) * 65, -340, -250 + i * 65, -340]), i % 2 ? (o.aw1 || '#5A1410') : (o.aw2 || '#2A0A08'), null);
  // bread shelves
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) P(ell(-180 + c * 72, -250 + r * 90, 28, 14), `rgba(${lerp(60, 230, lit)},${lerp(40, 150, lit)},${lerp(30, 70, lit)},${0.5 + 0.5 * lit})`, null);
  P(rr(-60, -60, 120, 60, 2), '#0A0607', null); }); }
function bakeryStreet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 18, 0, H * 0.6); const sy = PT ? H * 0.62 : H * 0.74;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#06050C', '#120A10')); for (let i = 0; i < 9; i++) P(rr(i * W / 8 - 60, sy - 640 - rnd(i) * 200, 150, 700, 2), '#0B080E', null); bokeh(t, 10, '#FFB45A', 7, [0, 0, W, sy - 300], 20, 60, 0.08); } },
    { z: 0.3, draw: () => { const ls = PT ? 0.95 : 1.0; shopfront(PT ? W * 0.27 : W * 0.3, sy, ls, "ROSA'S", o.rosa ?? 0.15, t, {}); shopfront(PT ? W * 0.76 : W * 0.7, sy, ls, 'CRUST & CO', o.rival ?? 1, t, { aw1: '#3A3A4A', aw2: '#1A1A22' });
      P(rr(-300, sy, W + 600, H, 0), grad(sy, H, '#120C10', '#040305'), null); for (let i = 0; i < 12; i++) line(i * W / 11, sy + 40, i * W / 11 - 140, H, 'rgba(255,255,255,0.03)', 2);
      glow(PT ? W * 0.27 : W * 0.3, sy + 40, 260, '#FFB45A', 0.25 * (o.rosa ?? 0.15)); glow(PT ? W * 0.76 : W * 0.7, sy + 40, 260, '#FFB45A', 0.2 * (o.rival ?? 1)); } },
    { z: 0.6, draw: () => { const n = Math.round(o.crowd || 0); for (let i = 0; i < n; i++) { const fx = (PT ? W * 0.12 : W * 0.12) + i * (PT ? 70 : 64), fy = sy + 150 + (i % 2) * 20; person(fx, fy, PT ? 0.42 : 0.4, { col: '#050407', rim: '#FFB45A', rimA: 0.55, f: 1 }); } if (o.mid) o.mid(sy); } },
  ], cam); dust(t, 30, [0, 0, W, H], '255,210,160', 5); }
// ---- phone (generic, neutral) ; screen() draws in phone-local coords
function phoneN(x, y, s, o = {}) { withT(x, y, s, o.tilt || 0, () => { glow(0, 0, 480, o.glowCol || '#6AA8FF', 0.25 * (o.glow ?? 1)); P(rr(-150, -300, 300, 600, 40), '#0A0C12', '#2A2E3A', 6); P(rr(-132, -270, 264, 540, 26), grad(-270, 270, o.s1 || '#14203A', o.s2 || '#0A1222'), null); if (o.screen) o.screen(); }); }
function postCard(x, y, w, h, k, head, body, col = '#C0392B') { if (k <= 0) return; withT(x, y, lerp(0.7, 1, back(k)), 0, () => alpha(k, () => { P(rr(-w / 2, -h / 2, w, h, 18), '#F2F2F6', null); P(circ(-w / 2 + 34, -h / 2 + 34, 18), col, null); txt(head, -w / 2 + 62, -h / 2 + 34, 20, '#222', 'Montserrat', 800, 'left'); txt(body, -w / 2 + 20, 6, 22, '#111', 'Montserrat', 700, 'left'); })); }
// ---- Roman shield line (scuta); crack 0..1 runs along the line
function scutum(x, y, s, o = {}) { withT(x, y, s, 0, () => { P(ell(0, 2, 70, 12), 'rgba(0,0,0,0.5)', null); P(rr(-62, -230, 124, 230, 22), grad(-230, 0, o.c1 || '#7A1414', o.c2 || '#3A0808'), '#1A0404', 5);
  ctx.save(); ctx.strokeStyle = 'rgba(226,176,74,0.75)'; ctx.lineWidth = 5; ctx.strokeRect(-48, -214, 96, 198); ctx.restore(); P(circ(0, -115, 22), '#B8892E', null); line(0, -214, 0, -16, 'rgba(226,176,74,0.5)', 4); line(-48, -115, 48, -115, 'rgba(226,176,74,0.5)', 4);
  P(ell(0, -262, 28, 30), '#080506', null); P(poly([-6, -292, 6, -292, 0, -330]), '#C0392B', null); }); }
function shieldLine(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 24, 0, H * 0.6); const gy = PT ? H * 0.66 : H * 0.78;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#140606', '#050203')); glow(W * 0.5, gy - 300, W * 0.7, '#8E1B1B', 0.28); for (let i = 0; i < 40; i++) P(circ(rnd(i * 4) * W, rnd(i * 6) * gy * 0.6, 1.5), 'rgba(255,220,180,0.4)', null); } },
    { z: 0.15, draw: () => { if (o.standard !== false) withT(W * 0.5, gy - 330, PT ? 1.1 : 1, 0, () => { line(0, 0, 0, -260, '#2A1A0A', 8); P(poly([-60, -250, 60, -250, 50, -150, -50, -150]), '#6A1010', '#C9962E', 4); txt('SPQR', 0, -200, 34, '#E2B04A', 'CrimsonText', 700); }); haze(gy - 300, gy, '120,30,20', 0.25); } },
    { z: 0.45, draw: () => { P(rr(-300, gy, W + 600, H, 0), grad(gy, H, '#1A0A08', '#060203'), null); const n = PT ? 7 : 11, sp = (W + 200) / n;
      for (let i = 0; i < n; i++) { const off = (o.gap && Math.abs(i - (n >> 1)) < 0.6) ? o.gap * 60 : 0; withT(-100 + sp * (i + 0.5) + (i > n / 2 ? off : -off), gy + 10, PT ? 1.05 : 1.0, (o.sway || 0) * Math.sin(t * 2 + i) * 0.02, () => scutum(0, 0, 1, o.cols ? o.cols(i) : {})); }
      if (o.crack > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,90,50,${o.crack})`; ctx.lineWidth = 7; ctx.shadowColor = '#FF4A2A'; ctx.shadowBlur = 24; ctx.beginPath(); const cx0 = W / 2; ctx.moveTo(cx0, gy - 240); for (let i = 0; i < 14 * o.crack; i++) ctx.lineTo(cx0 + (rnd(i * 1.9) - 0.5) * 90, gy - 240 + i * 18); ctx.stroke(); ctx.restore(); }
      if (o.mid) o.mid(gy); } },
    { z: 0.9, blur: 4, draw: () => { for (let i = 0; i < 5; i++) P(ell(i * W / 4, H + 30, 260, 120), '#030101', null); } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,180,120', 8); }
// ---- locker room bench: group laughing, one apart
function lockerRoom(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 16, 0, H * 0.6); const fy = PT ? H * 0.70 : H * 0.82;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0C0E14', '#040508')); for (let i = 0; i < 14; i++) { const lx = i * (W / 12) - 40; P(rr(lx, fy - 640, W / 12 - 12, 600, 4), i % 2 ? '#141A24' : '#10151E', '#06080C', 4); P(rr(lx + 20, fy - 600, 40, 8, 2), '#06080C', null); }
      beam(W * 0.5, -40, 120, W * 0.5, fy, 900, '200,220,255', 0.10); txt(o.board || 'FULL TIME  1 – 2', W * 0.5, PT ? H * 0.16 : H * 0.12, PT ? 54 : 48, 'rgba(255,90,60,0.85)', 'Oswald', 700); } },
    { z: 0.4, draw: () => { P(rr(-300, fy, W + 600, H, 0), '#06070A', null); P(rr(W * 0.06, fy - 120, W * 0.88, 26, 6), '#3A2A1A', null);
      const grp = PT ? [0.18, 0.30, 0.42, 0.54] : [0.14, 0.24, 0.34, 0.44]; grp.forEach((fx, i) => withT(0, -Math.abs(Math.sin(t * 8 + i)) * 10 * (o.laugh ?? 1), 1, 0, () => person(W * fx, fy - 96, PT ? 0.62 : 0.55, { sit: true, col: '#050608', rim: '#7F8CA8', rimA: 0.5, f: i % 2 ? -1 : 1 })));
      const lx = PT ? W * 0.82 : W * 0.80; withT(lx, fy - 96, 1, 0.12 * (o.slump ?? 1), () => person(0, 0, PT ? 0.62 : 0.55, { sit: true, col: '#050608', rim: '#FF8A6A', rimA: 0.6 * (o.lone ?? 1) })); glow(lx, fy - 200, 260, '#FF6A4A', 0.15 * (o.lone ?? 1));
      if (o.mid) o.mid(fy); } },
  ], cam); dust(t, 25, [0, 0, W, H], '200,220,255', 3); }
// ---- Konya at night (flat roofs, arches, no religious symbols)
function konyaNight(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 20, 0, H * 0.6); const hy = PT ? H * 0.62 : H * 0.70;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, R.sky0, R.sky2)); starsT(t, 170, hy, 5); moon(PT ? W * 0.72 : W * 0.78, PT ? H * 0.17 : H * 0.2, PT ? 80 : 70, t); } },
    { z: 0.12, draw: () => { const p = new Path2D(); p.moveTo(-300, hy); for (let i = 0; i <= 10; i++) p.lineTo(-300 + i * (W + 600) / 10, hy - 90 - rnd(i * 5.5) * 110); p.lineTo(W + 300, H); p.lineTo(-300, H); p.closePath(); P(p, '#06142A', null); haze(hy - 200, hy + 20, '63,167,168', 0.12); } },
    { z: 0.35, draw: () => { for (let i = 0; i < 18; i++) { const bx = -100 + i * (W + 200) / 17, bh = 120 + rnd(i * 2.7) * 160, bw = 120 + rnd(i * 3.3) * 60; P(rr(bx - bw / 2, hy - bh + 40, bw, bh + 300, 3), i % 2 ? '#050C1A' : '#040A16', null);
        if (rnd(i * 7) > 0.5) { const a = new Path2D(); a.moveTo(bx - 22, hy + 10); a.lineTo(bx - 22, hy - 40); a.arc(bx, hy - 40, 22, Math.PI, 0); a.lineTo(bx + 22, hy + 10); a.closePath(); P(a, `rgba(255,190,110,${0.5 + 0.3 * Math.sin(t * 1.5 + i)})`, null); } } } },
    { z: 0.7, draw: () => { P(rr(-300, hy + 120, W + 600, H, 0), '#02050C', null); if (o.near) o.near(hy); } },
  ], cam); dust(t, 30, [0, 0, W, H], '190,220,255', 6); }
// ---- the monk with his lantern (robed silhouette, hood, lantern held out)
function monk(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const bob = Math.sin(t * 3.2) * 4; ctx.translate(0, bob);
  const p = new Path2D(); p.moveTo(-30, -300); p.bezierCurveTo(-70, -220, -100, -100, -110, 0); p.lineTo(110, 0); p.bezierCurveTo(100, -100, 70, -220, 30, -300); p.quadraticCurveTo(0, -320, -30, -300); p.closePath(); P(p, '#03050B', null);
  P(new Path2D('M-44 -300 Q-50 -380 0 -392 Q50 -380 44 -300 Q0 -318 -44 -300 Z'), '#03050B', null);
  ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = '#FFC46A'; ctx.lineWidth = 4; ctx.stroke(p); ctx.restore();
  // arm + lantern
  line(40, -230, 130, -200, '#03050B', 22); const lx = 150, ly = -180; line(lx, -200, lx, ly - 10, '#1A1208', 3);
  glow(lx, ly + 30, 340 * flick(t), '#FFB45A', 0.5 * (o.lamp ?? 1)); glow(lx, ly + 30, 90, '#FFE8B0', 0.7 * (o.lamp ?? 1));
  P(rr(lx - 22, ly, 44, 64, 8), `rgba(255,214,140,${0.75 * (o.lamp ?? 1)})`, '#3A2410', 4); P(poly([lx - 26, ly, lx + 26, ly, lx, ly - 22]), '#3A2410', null); }); }
// ---- crowd walker silhouette (simple, shuffling)
function walker(x, y, s, t, seed, o = {}) { withT(x, y, s, 0, () => { const ph = t * 2.4 + seed; const sw = Math.sin(ph) * 14; P(ell(0, -178, 22, 25), o.col || '#02040A', null); P(rr(-30, -152, 60, 110, 18), o.col || '#02040A', null);
  line(-12, -50, -12 + sw, 0, o.col || '#02040A', 18); line(12, -50, 12 - sw, 0, o.col || '#02040A', 18); if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.6; ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.strokeRect(-30, -152, 60, 110); ctx.restore(); } }); }
// ---- bazaar: stalls, awnings, string lanterns, crowd; monk walks through at o.mx
function bazaarSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.07, 22, 0, H * 0.6); const gy = PT ? H * 0.58 : H * 0.84;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, R.sky0, '#0A2440')); starsT(t, 120, gy * 0.55, 9); moon(PT ? W * 0.8 : W * 0.86, PT ? H * 0.12 : H * 0.14, PT ? 60 : 54, t); } },
    { z: 0.15, draw: () => { for (let i = 0; i < 12; i++) { const bx = -150 + i * (W + 300) / 11, bh = 260 + rnd(i * 4.1) * 160; P(rr(bx - 90, gy - bh - 120, 180, bh + 200, 3), '#04101E', null); if (rnd(i) > 0.4) P(rr(bx - 14, gy - bh - 60, 28, 40, 14), 'rgba(255,190,110,0.45)', null); } haze(gy - 420, gy - 80, '63,167,168', 0.12); } },
    { z: 0.4, draw: () => { // stalls with striped awnings
        for (let i = 0; i < 6; i++) { const sx = -60 + i * (W + 120) / 5, sw = PT ? 300 : 300; P(rr(sx - sw / 2, gy - 200, sw, 200, 4), '#061222', null); for (let k = 0; k < 6; k++) P(poly([sx - sw / 2 + k * sw / 6, gy - 250, sx - sw / 2 + (k + 1) * sw / 6, gy - 250, sx - sw / 2 + (k + 1) * sw / 6 + 8, gy - 200, sx - sw / 2 + k * sw / 6 + 8, gy - 200]), k % 2 ? '#0F3A4A' : '#5A3A12', null);
          for (let k = 0; k < 4; k++) P(ell(sx - 100 + k * 66, gy - 130, 26, 18), ['#B8892E', '#8E3A1A', '#3FA7A8', '#C9962E'][(i + k) % 4], null); }
        // string of lanterns
        ctx.save(); ctx.strokeStyle = 'rgba(20,14,8,0.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, gy - 470); ctx.quadraticCurveTo(W / 2, gy - 360, W + 100, gy - 470); ctx.stroke(); ctx.restore();
        for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, lx = -100 + u * (W + 200), ly = (1 - u) * (1 - u) * (gy - 470) + 2 * (1 - u) * u * (gy - 360) + u * u * (gy - 470); glow(lx, ly + 22, 90, '#FFB45A', 0.35 * flick(t + i)); P(ell(lx, ly + 22, 14, 20), '#FFC46A', null); } } },
    { z: 0.62, draw: () => { P(rr(-300, gy, W + 600, H, 0), grad(gy, H, '#06121E', '#02060C'), null);
        const n = o.crowd ?? (PT ? 9 : 14); for (let i = 0; i < n; i++) { const dir = i % 2 ? 1 : -1, sp = 40 + rnd(i * 3) * 30; let x = (rnd(i * 7) * (W + 400) + dir * t * sp) % (W + 400); if (x < 0) x += W + 400; walker(x - 200, gy + 40 + (i % 3) * 26, (PT ? 0.95 : 0.85) + rnd(i) * 0.15, t, i, { rim: 'rgba(63,167,168,0.7)', rimA: 0.35 }); }
        if (o.mx !== undefined) { glow(o.mx + (PT ? 140 : 125), gy - 120, 420, '#FFB45A', 0.22); monk(o.mx, gy + 70, PT ? 1.15 : 1.0, t, { lamp: o.lamp ?? 1 }); }
        if (o.mid) o.mid(gy); } },
    { z: 0.95, blur: 4, draw: () => { for (let i = 0; i < 4; i++) P(ell(i * W / 3, H + 40, 280, 110), '#010308', null); } },
  ], cam); dust(t, 40, [0, 0, W, H], '255,214,150', 11); }
// ---- two roads in the desert (anger / desire) and a walker
function roadsSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.08, 14, 0, H * 0.55); const hy = PT ? H * 0.42 : H * 0.48;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, R.sky0, R.sky2)); starsT(t, 150, hy, 13); moon(W * 0.5, hy - (PT ? 380 : 250), PT ? 70 : 56, t); } },
    { z: 0.1, draw: () => { dunes(hy, 30, '#061A30', 3, 'rgba(63,167,168,0.35)'); } },
    { z: 0.45, draw: () => { P(rr(-300, hy + 10, W + 600, H, 0), grad(hy, H, '#08203A', '#020610'), null);
        const road = (side, col, label, k) => { const x0 = W / 2 + side * 40, x1 = W / 2 + side * (PT ? 520 : 700); const wob = o.twist && side < 0 ? o.twist : 0;
          ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - 12, hy + 12); ctx.bezierCurveTo(x0 + side * 90 + wob * 160, hy + (H - hy) * 0.35, x1 - side * 80 - wob * 220, hy + (H - hy) * 0.7, x1 - (PT ? 150 : 240), H + 40); ctx.lineTo(x1 + (PT ? 150 : 240), H + 40); ctx.bezierCurveTo(x1 - side * 80 - wob * 220 + 160, hy + (H - hy) * 0.7, x0 + side * 90 + wob * 160 + 30, hy + (H - hy) * 0.35, x0 + 12, hy + 12); ctx.closePath();
          ctx.fillStyle = col; ctx.globalAlpha = 0.55 * k; ctx.shadowColor = col; ctx.shadowBlur = 40; ctx.fill(); ctx.restore();
          if (label) alpha(k, () => serifLabel(label, x0 + side * (PT ? 250 : 330), hy + (H - hy) * 0.5, PT ? 54 : 50, '#FFF3DC', 1)); };
        road(-1, '#C0392B', o.l1 ?? 'ANGER', o.r1 ?? 1); road(1, '#C9962E', o.l2 ?? 'DESIRE', o.r2 ?? 1);
        if (o.walker) o.walker(hy); } },
  ], cam); dust(t, 30, [0, 0, W, H], '190,220,255', 14); }
// ---- profile head silhouette (facing right) with a mouth point
function headProfile(x, y, s, o = {}) { withT(x, y, s, 0, () => { const p = new Path2D(); p.moveTo(-160, 260); p.bezierCurveTo(-170, 160, -200, 60, -190, -40); p.bezierCurveTo(-180, -200, -60, -270, 40, -250); p.bezierCurveTo(140, -230, 190, -150, 186, -70); p.lineTo(220, 10); p.lineTo(192, 30); p.lineTo(200, 64); p.lineTo(186, 84); p.bezierCurveTo(196, 110, 180, 140, 140, 140); p.bezierCurveTo(120, 180, 110, 220, 120, 260); p.closePath();
  P(p, o.col || '#050304', null); if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.stroke(p); ctx.restore(); }
  if (o.heat) glow(60, -60, 220, '#FF4A2A', 0.35 * o.heat); }); return [x + 200 * s, y + 50 * s]; }
// ---- word slip flying out of a mouth
function slip(s, x, y, k, rot, col = '#FFE8D8', bg = 'rgba(120,20,12,0.85)', size = 30) { if (k <= 0) return; withT(x, y, lerp(0.4, 1, easeOut(clamp(k * 2))), rot, () => alpha(clamp(k * 2), () => { ctx.font = `800 ${size}px Montserrat`; const w = ctx.measureText(s).width + 40; P(rr(-w / 2, -size * 0.9, w, size * 1.8, 8), bg, 'rgba(255,170,120,0.8)', 2); txt(s, 0, 2, size, col, 'Montserrat', 800); })); }
// ---- heart-shaped lantern box leaking light through cracks
function heartLantern(x, y, s, t, leak = 0) { withT(x, y, s, 0, () => { glow(0, 0, 360, '#FFB45A', 0.2 + 0.3 * leak); const h = new Path2D('M0 120 C-40 80 -170 20 -170 -60 C-170 -130 -110 -170 -60 -170 C-30 -170 -10 -150 0 -130 C10 -150 30 -170 60 -170 C110 -170 170 -130 170 -60 C170 20 40 80 0 120 Z');
  P(h, '#0A1626', '#C9962E', 6); for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45, len = 120 + 260 * leak; ctx.save(); ctx.globalAlpha = 0.5 * leak; ctx.strokeStyle = '#FFE2A0'; ctx.lineWidth = 10; ctx.shadowColor = '#FFC46A'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(Math.cos(a - 1.57) * 60, Math.sin(a - 1.57) * 60); ctx.lineTo(Math.cos(a - 1.57) * len, Math.sin(a - 1.57) * len); ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < 4; i++) line(-120 + i * 70, -90 + (i % 2) * 40, -90 + i * 70, -40 + (i % 2) * 60, `rgba(255,226,160,${0.4 + 0.5 * leak})`, 4); }); }
// ---- window that goes from night to morning (k)
function windowSky(x, y, w, h, k, t) { ctx.save(); P(rr(x - w / 2, y - h / 2, w, h, 8), grad(y - h / 2, y + h / 2, lerpC('#06102A', '#F4A65A', k), lerpC('#0A1838', '#FFE2B0', k)), '#05070C', 18);
  ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.clip(); if (k < 0.6) moon(x + w * 0.2, y - h * 0.22, 26, t); else glow(x, y + h * 0.4, w, '#FFD27A', 0.6 * k); line(x, y - h / 2, x, y + h / 2, '#05070C', 12); line(x - w / 2, y, x + w / 2, y, '#05070C', 12); ctx.restore(); }
function bedroomSet(t, d, o = {}) { const cam = o.cam || camL(t, d, 1.0, 1.06, 10, 0, H * 0.55); const k = o.morning ?? 0;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, lerpC('#04060E', '#2A1A14', k), lerpC('#010103', '#120A08', k))); windowSky(PT ? W * 0.5 : W * 0.78, PT ? H * 0.17 : H * 0.32, PT ? 520 : 420, PT ? 420 : 500, k, t);
      if (k > 0.3) beam(PT ? W * 0.5 : W * 0.78, PT ? H * 0.17 : H * 0.32, 200, PT ? W * 0.5 : W * 0.4, H, 900, '255,200,140', 0.12 * k);
      if (o.clock) txt(o.clock, PT ? W * 0.5 : W * 0.16, PT ? H * 0.34 : H * 0.16, PT ? 70 : 64, k > 0.5 ? 'rgba(255,220,160,0.9)' : 'rgba(255,90,60,0.85)', 'Oswald', 700); } },
    { z: 0.4, draw: () => { P(rr(-300, H * (PT ? 0.78 : 0.76), W + 600, H, 0), grad(H * 0.76, H, lerpC('#0E1220', '#3A2418', k), '#040508'), null); } },
    { z: 0.62, draw: () => { phoneN(o.px ?? (PT ? W / 2 : W * 0.4), o.py ?? (PT ? H * 0.52 : H * 0.48), o.ps ?? (PT ? 1.45 : 1.05), { screen: o.screen, glow: 0.7, glowCol: k > 0.5 ? '#FFC46A' : '#6AA8FF' }); if (o.mid) o.mid(); } },
  ], cam); dust(t, 25, [0, 0, W, H], k > 0.5 ? '255,220,170' : '170,200,255', 15); }
// ---- message draft bubble inside phone (local coords)
function draft(lines, k, y0 = -150, col = '#3A1A1A', red = true) { if (k <= 0) return; alpha(k, () => { P(rr(-118, y0, 236, 54 + lines.length * 34, 16), red ? 'rgba(192,57,43,0.92)' : 'rgba(30,111,120,0.92)', null); lines.forEach((l, i) => txt(l, -102, y0 + 32 + i * 34, 22, '#FFF0E8', 'Montserrat', 700, 'left')); }); }
function sendBtn(y, k, hot = 1) { alpha(k, () => { P(rr(-70, y, 140, 52, 26), hot ? '#C0392B' : '#3A4050', null); txt('SEND', 0, y + 27, 24, '#FFFFFF', 'Oswald', 700); }); }

const CITE26 = '— Discourses on Livy, Book II, Ch. 26 (tr. N. H. Thomson)', CITET = '— Discourses on Livy, Book II, Ch. 26 (tr. N. H. Thomson), quoting Tacitus';
const CITE5 = "— Masnavi, Book V, “The monk's search for a man” (tr. E. H. Whinfield)", CITE3 = '— Masnavi, Book III, “The hands and feet of criminals betray their crimes” (tr. E. H. Whinfield)';
const QT1 = 'That taunts and abuse breed hatred against him who uses them, without yielding him any advantage.';
const QT2 = '…in truth, they are weapons which wound those who use them.';
const QT3 = 'The biting jest which flavours too much of truth, leaves always behind it a rankling memory.';
const QT4 = 'I seek a man who walks straight as well in the road of anger as in that of lust. Where is one who shows himself a man in anger and lust?';
const QT5 = 'Especially in seasons of passion and angry talk it betrays thy secrets one by one.';
const TEAL = { goldCol: '#0D4C5C', mark: '#1E6F78' };
// dagger + vial icons for the hook
function dagger(x, y, s, rot, k = 1) { withT(x, y, s, rot, () => alpha(k, () => { glow(0, -60, 220, '#FF4A2A', 0.35); P(poly([-14, 0, 14, 0, 4, -230, 0, -250, -4, -230]), '#E8E0D8', '#FFB09A', 2); P(rr(-60, -4, 120, 18, 6), '#B8892E', null); P(rr(-12, 14, 24, 90, 6), '#3A1A0A', null); P(circ(0, 110, 16), '#B8892E', null); })); }
function vial(x, y, s, rot, k = 1, t = 0) { withT(x, y, s, rot, () => alpha(k, () => { glow(0, 0, 220, '#3AFFB0', 0.25); const p = new Path2D('M-20 -150 L20 -150 L20 -80 Q90 -40 90 40 Q90 130 0 130 Q-90 130 -90 40 Q-90 -40 -20 -80 Z'); P(p, 'rgba(20,60,50,0.6)', '#9FE8D0', 4);
  ctx.save(); ctx.clip(p); P(rr(-100, 10 + Math.sin(t * 2) * 6, 200, 140, 0), 'rgba(60,220,150,0.65)', null); ctx.restore(); P(rr(-26, -176, 52, 30, 6), '#3A2410', null); for (let i = 0; i < 4; i++) P(circ(-30 + i * 22, 60 - ((t * 40 + i * 30) % 80), 6), 'rgba(200,255,230,0.6)', null); })); }
function wheel(x, y, r, rot, col = '#C9962E') { withT(x, y, 1, rot, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.14; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke(); ctx.lineWidth = r * 0.1; for (let i = 0; i < 6; i++) { const a = i * 1.047; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); } for (let i = 0; i < 10; i++) { const a = i * 0.628; P(rr(Math.cos(a) * r * 1.08 - 12, Math.sin(a) * r * 1.08 - 12, 24, 24, 4), col, null); } ctx.restore(); P(circ(0, 0, r * 0.2), col, null); }); }
