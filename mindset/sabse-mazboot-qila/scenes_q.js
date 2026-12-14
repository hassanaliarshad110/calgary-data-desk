// ===== "The Fortress That Couldn't Save Her" — scene set for The Prince, Ch. 20 (tr. Marriott): Caterina Sforza at Forli
// New for this episode: a squat Renaissance rocca (battered walls, round corner tower, square keep with machicolations,
// drawbridge gate) at a red dawn; Caterina as a silhouette with veil on the battlement; Forli at night with its tall
// campanile and conspirators' torches; Milanese riders cresting the hills at first light; a winter siege (snow, Borgia
// pikes and red-gold banners, the city gate swinging open, townsfolk walking out to the army, a breach and smoke);
// a 1488/1499 stacked split; a ring of townsfolk with linked arms as the "best fortress"; a wall cut-away with a rope
// ladder lowered to the enemy; a modern street with two gyms (a padlocked contract, members walking to the rival);
// a lord asleep behind his wall while the crowd turns; a dawn kitchen where one person slides a coffee to another;
// a phone with a greyed "Cancel" button and comment bubbles; end card at the rocca with defenders around it.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipQ(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
const QC = { sky0: '#12060C', sky1: '#3A0E16', sky2: '#8E2A22', sky3: '#E0884A', stone: '#0A0608', stone2: '#160C10', rim: '#FFB070', snow: '#DCE4F0', borgia: '#C8961E', borgia2: '#8E1B1B' };

// ---------- skies ----------
function redDawn(t, o = {}) { const hz = o.hz ?? 1150, sx = o.sx ?? 760;
  const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, o.c0 || QC.sky0); g.addColorStop(0.5, o.c1 || QC.sky1); g.addColorStop(0.85, o.c2 || QC.sky2); g.addColorStop(1, o.c3 || QC.sky3);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  for (let i = 0; i < 50; i++) { const y = rnd(i * 7 + 2) * hz * 0.45; ctx.fillStyle = `rgba(255,235,215,${(0.2 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2 + i))) * (1 - y / (hz * 0.5)) * (o.stars ?? 1)})`; ctx.fillRect(rnd(i * 3 + 1) * W, y, 2.2, 2.2); }
  if (o.sun ?? 1) { glow(sx, hz - 30, 900, '#FF7A40', 0.35 * (o.sun ?? 1)); glow(sx, hz - 30, 320, '#FFD08A', 0.5 * (o.sun ?? 1)); P(circ(sx, hz - 10, 70), `rgba(255,226,170,${o.sun ?? 1})`, null); }
  alpha(0.45, () => { for (let i = 0; i < 5; i++) { const y = hz - 520 + i * 90, x = ((i * 280 + t * (8 + i * 3)) % (W + 800)) - 400; P(ell(x, y, 260 + rnd(i) * 160, 14 + rnd(i + 2) * 8), i % 2 ? 'rgba(255,140,100,0.5)' : 'rgba(120,60,90,0.55)', null); } });
}
function nightSky(t, o = {}) { fullFill(grad(-200, o.hz ?? 1200, '#03040C', '#1A0C1C'));
  for (let i = 0; i < 90; i++) { const y = rnd(i * 5 + 3) * 900; ctx.fillStyle = `rgba(230,235,255,${0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2.3 + i * 1.7))})`; ctx.fillRect(rnd(i * 9 + 1) * W, y, 2.2, 2.2); }
  if (o.moon ?? 1) { glow(o.mx ?? 820, o.my ?? 330, 260, '#C8D8FF', 0.22); P(circ(o.mx ?? 820, o.my ?? 330, 58), 'rgba(235,240,255,0.92)', null); P(circ((o.mx ?? 820) + 22, (o.my ?? 330) - 12, 50), 'rgba(3,4,12,0.9)', null); } }
function winterSky(t) { fullFill(grad(-200, 1200, '#0C1018', '#3A3A48')); glow(300, 900, 700, '#8A90A8', 0.25); cloudBank(180, 'rgba(20,22,32,0.85)', 1, t, 4); cloudBank(380, 'rgba(40,42,56,0.7)', 1, t * 1.2, 8); }
function snowQ(t, n = 120, k = 1) { if (k <= 0) return; for (let i = 0; i < n; i++) { const sp = 40 + rnd(i * 3) * 60; const x = (rnd(i) * (W + 200) + Math.sin(t * 0.8 + i) * 40 + t * 15) % (W + 200) - 100, y = (rnd(i * 7) * H + t * sp) % H; ctx.fillStyle = `rgba(235,240,255,${(0.35 + rnd(i * 5) * 0.5) * k})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + rnd(i * 11) * 3, 0, 6.283); ctx.fill(); } }
function ground(y, col, amp = 40, seed = 1) { const p = new Path2D(); p.moveTo(-400, y + 30); for (let x = -400; x <= W + 400; x += 40) p.lineTo(x, y - amp * Math.sin(x * 0.004 + seed) - amp * 0.4 * Math.sin(x * 0.013 + seed * 2)); p.lineTo(W + 400, H + 600); p.lineTo(-400, H + 600); p.closePath(); P(p, col, null); }

// ---------- the rocca (Ravaldino, stylised) : ground at (x,y); ~760 wide, ~700 tall at s=1 ----------
function rocca(x, y, s, t, o = {}) { const lit = o.lit ?? 1, br = o.breach || 0, rim = o.rim || QC.rim, rimA = o.rimA ?? 0.6, col = o.col || QC.stone;
  withT(x, y, s, 0, () => {
    const b = new Path2D();
    // battered curtain wall (sloped scarp + straight upper wall)
    b.moveTo(-400, 0); b.lineTo(-360, -150); b.lineTo(-360, -330); b.lineTo(380, -330); b.lineTo(380, -150); b.lineTo(420, 0); b.closePath();
    // round corner tower (left)
    b.moveTo(-500, 0); b.lineTo(-470, -150); b.lineTo(-470, -440); b.lineTo(-250, -440); b.lineTo(-250, -150); b.lineTo(-220, 0); b.closePath();
    // square keep (mastio)
    b.rect(60, -640, 220, 640); b.rect(40, -690, 260, 56);
    // gate tower
    b.rect(-140, -420, 170, 420);
    P(b, col, null);
    // crenellations
    const cren = (x0, x1, top) => { for (let xx = x0; xx < x1; xx += 34) P(rr(xx, top - 28, 20, 30, 2), col, null); };
    cren(-360, 380, -330); cren(-470, -250, -440); cren(40, 300, -690); cren(-140, 30, -420);
    // machicolation corbels under the keep top
    for (let xx = 46; xx < 296; xx += 26) P(poly([xx, -634, xx + 16, -634, xx + 8, -606]), col, null);
    // round tower shading + bands
    alpha(0.5, () => { P(rr(-470, -440, 60, 440, 0), '#000', null); line(-470, -150, -250, -150, 'rgba(255,170,110,0.18)', 4); line(-360, -150, 380, -150, 'rgba(255,170,110,0.18)', 4); });
    // gate arch + drawbridge
    P(new Path2D('M-110 0 L-110 -150 Q-55 -230 0 -150 L0 0 Z'), '#020103', null);
    if (o.gate != null) { const a = o.gate; withT(-55, 0, 1, 0, () => { ctx.save(); ctx.transform(1, 0, 0, Math.cos(a * 1.4), 0, 0); P(rr(-56, -150, 112, 150, 4), '#2A160C', '#120804', 3); ctx.restore(); }); }
    // windows
    const win = [[150, -560], [210, -560], [150, -460], [210, -460], [-400, -360], [-320, -360], [-60, -330], [200, -260], [300, -250], [-200, -250]];
    win.forEach(([wx, wy], i) => { const on = lit * (0.7 + 0.3 * Math.sin(GT * 3 + i)) * (rnd(i + 5) > 0.2 ? 1 : 0.35); if (on <= 0.02) return; glow(wx, wy, 60, '#FFB050', 0.45 * on); P(rr(wx - 10, wy - 22, 20, 38, [10, 10, 0, 0]), `rgba(255,190,90,${0.9 * on})`, null); });
    // rim light (sun side)
    alpha(rimA, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; [[300, -690, 300, 0], [380, -330, 380, -150], [380, -150, 420, 0], [30, -420, 30, -330]].forEach(([a, b2, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b2); ctx.lineTo(c, d); ctx.stroke(); }); line(40, -690, 300, -690, rim, 4); });
    // breach: a dark bite out of the curtain wall + rubble + smoke
    if (br > 0) { const k = easeOut(br); P(new Path2D(`M${200 - 90 * k} -330 L${215 - 30 * k} ${-330 + 210 * k} L${250 + 20 * k} ${-330 + 250 * k} L${300 + 40 * k} ${-330 + 180 * k} L${330} -330 Z`), '#1A0A06', null);
      glow(260, -260, 220 * k, '#FF6A2A', 0.45 * k); for (let i = 0; i < 9; i++) P(rr(200 + rnd(i) * 160, -20 - rnd(i + 3) * 40 * k, 30 + rnd(i * 2) * 30, 20 + rnd(i * 4) * 16, 4), '#120806', null);
      for (let i = 0; i < 7; i++) { const f = (t * 0.25 + i / 7) % 1; P(circ(260 + Math.sin(i * 2 + t) * 40 + f * 60, -300 - f * 420, (40 + 90 * f) * k), `rgba(40,30,34,${0.55 * (1 - f) * k})`, null); } }
    // banner on the keep
    if (o.flag ?? 1) { line(170, -690, 170, -840, '#120A06', 7); const wv = q => Math.sin(t * 3 + q * 2) * 9; const fl = new Path2D(); fl.moveTo(174, -836); fl.lineTo(300, -826 + wv(0)); fl.lineTo(290, -770 + wv(1)); fl.lineTo(174, -780); fl.closePath(); P(fl, o.flagCol || '#2A6A9A', 'rgba(0,0,0,0.5)', 2); }
  }); }
// Caterina: a veiled female silhouette (back-lit), feet at (x,y)
function caterina(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const col = o.col || '#040205', rim = o.rim || QC.rim; const br = Math.sin(t * 1.6) * 3;
  const d = new Path2D(); d.moveTo(-30, -360 + br); d.bezierCurveTo(-70, -300, -80, -150, -120, 0); d.lineTo(120, 0); d.bezierCurveTo(80, -150, 70, -300, 30, -360 + br); d.closePath(); P(d, col, null);
  P(ell(0, -400 + br, 36, 44), col, null);
  const v = new Path2D(); v.moveTo(-40, -420 + br); v.bezierCurveTo(-60, -380, -70 + Math.sin(t * 2) * 6, -300, -90 + Math.sin(t * 2) * 10, -240); v.lineTo(-40, -300); v.closePath(); P(v, col, null);
  // arm on hip / arm pointing
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(30, -330 + br); const pa = o.point || 0; ctx.lineTo(lerp(60, 150, pa), lerp(-250, -360, pa) + br); ctx.lineTo(lerp(30, 230, pa), lerp(-190, -380, pa) + br); ctx.stroke(); ctx.restore();
  alpha(o.rimA ?? 0.85, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(2, -400 + br, 36, 44, 0, -1.3, 1.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(32, -356 + br); ctx.bezierCurveTo(70, -300, 80, -150, 120, -4); ctx.stroke(); });
}); }
function torchQ(x, y, s, t) { withT(x, y, s, 0, () => { P(rr(-6, 0, 12, 110, 4), '#1A0E08', null); const f = flick(t + x * 0.013); glow(0, -20, 160 * f, '#FF9A40', 0.5);
  const fl = new Path2D(); fl.moveTo(-15, 0); fl.quadraticCurveTo(-20, -38 * f, 0, -74 * f); fl.quadraticCurveTo(20, -38 * f, 15, 0); fl.closePath(); P(fl, '#FFC060', null); P(ell(0, -18, 6, 15 * f), '#FFF1C0', null); }); }
function townRoofs(y, col, seed = 1, campX = 300) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, y + 600); let x = -300;
  while (x < W + 300) { const w = 70 + rnd(x * 0.01 + seed) * 90, h = 60 + rnd(x * 0.02 + seed * 3) * 110; ctx.lineTo(x, y - h); ctx.lineTo(x + w / 2, y - h - 40); ctx.lineTo(x + w, y - h); x += w; }
  ctx.lineTo(W + 300, y + 600); ctx.closePath(); ctx.fill();
  if (campX != null) { ctx.fillRect(campX - 34, y - 520, 68, 520); ctx.beginPath(); ctx.moveTo(campX - 40, y - 520); ctx.lineTo(campX, y - 640); ctx.lineTo(campX + 40, y - 520); ctx.fill(); ctx.fillRect(campX - 44, y - 400, 88, 14); } }
function windowsLit(y, n, t, seed = 2, a = 1) { for (let i = 0; i < n; i++) { const x = rnd(i * 3 + seed) * W, yy = y - 40 - rnd(i * 5 + seed) * 110; const on = a * (0.6 + 0.4 * Math.sin(t * 2 + i)); glow(x, yy, 30, '#FFB050', 0.3 * on); P(rr(x - 6, yy - 10, 12, 18, 2), `rgba(255,190,90,${0.8 * on})`, null); } }
function rider(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const col = o.col || '#05030A'; const g = Math.sin(t * 9 + x) * 6;
  P(ell(0, -110 + g * 0.3, 120, 46), col, null); P(poly([90, -130, 170, -220, 200, -205, 130, -110]), col, null); P(ell(185, -215, 34, 22, 0.5), col, null);
  [[-80, 1], [-50, -1], [60, 1], [90, -1]].forEach(([lx, ph]) => line(lx, -80, lx + Math.sin(t * 9 + ph + x) * 30, 0, col, 16));
  P(rr(-30, -230, 50, 100, 18), col, null); P(circ(-5, -255, 24), col, null);
  line(-10, -200, -10, -420, col, 7); const wv = Math.sin(t * 4 + x) * 8; P(poly([-6, -418, 90, -408 + wv, 80, -372 + wv, -6, -380]), o.flag || '#2A6A9A', null);
  if (o.rim) alpha(0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -110, 120, 46, 0, -2.8, -0.4); ctx.stroke(); }); }); }
function pikeRow(y, n, t, o = {}) { const col = o.col || '#06040A'; for (let i = 0; i < n; i++) { const x = (o.x0 ?? -40) + i * (o.gap ?? 70) + rnd(i) * 20, s = (o.s ?? 1) * (0.9 + rnd(i * 3) * 0.2), bob = Math.sin(t * 5 + i) * 3 * (o.march || 0);
  withT(x, y + bob, s, 0, () => { P(rr(-24, -150, 48, 150, 14), col, null); P(circ(0, -172, 22), col, null); P(poly([-26, -186, 26, -186, 0, -214]), col, null); line(18, -120, 30, -420, '#1A120A', 5); P(poly([26, -420, 34, -420, 30, -460]), '#9AA0AC', null); }); } }
function borgiaBanner(x, y, s, t, ph = 0) { withT(x, y, s, 0, () => { line(0, 0, 0, -520, '#120A06', 8); P(circ(0, -528, 10), '#C8A050', null); const wv = q => Math.sin(t * 2.6 + ph + q * 2) * 10;
  const c = new Path2D(); c.moveTo(6, -510); c.lineTo(170, -510 + wv(0)); c.lineTo(170, -280 + wv(1)); c.lineTo(88, -246 + wv(1.5)); c.lineTo(6, -280); c.closePath(); P(c, QC.borgia, 'rgba(0,0,0,0.6)', 3);
  ctx.save(); ctx.clip(c); for (let i = 0; i < 4; i++) P(rr(6 + i * 44, -520, 20, 300, 0), 'rgba(142,27,27,0.85)', null); ctx.restore(); glow(88, -400, 180, '#FFB040', 0.15); }); }
function townsfolk(x, y, s, t, i, o = {}) { const walk = o.walk || 0; const bob = Math.abs(Math.sin(t * 6 + i)) * 6 * (walk ? 1 : 0); person(x, y - bob, s, { f: o.f || 1, col: o.col || '#040205', rim: o.rim, rimA: o.rimA ?? 0.7, hair: i % 3 === 1 }); }
function contractQ(x, y, s, t, o = {}) { withT(x, y, s, o.rot || 0, () => { P(rr(-170, -220, 340, 440, 8), '#EDE4CF', '#2A2218', 4);
  txt('MEMBERSHIP', 0, -170, 40, '#2A2218', 'Oswald', 700); txt('12 MONTHS · NO EXIT', 0, -124, 26, '#8E1B1B', 'Oswald', 700);
  for (let i = 0; i < 7; i++) line(-130, -70 + i * 34, 130 - (i % 3) * 40, -70 + i * 34, 'rgba(40,30,20,0.45)', 6);
  if (o.lock) { const k = o.lock; ctx.save(); ctx.strokeStyle = `rgba(160,166,176,${k})`; ctx.lineWidth = 16; ctx.setLineDash([26, 10]); ctx.beginPath(); ctx.moveTo(-210, -150); ctx.lineTo(210, 150); ctx.moveTo(210, -150); ctx.lineTo(-210, 150); ctx.stroke(); ctx.restore();
    withT(0, 0, back(k), 0, () => { ctx.save(); ctx.strokeStyle = '#B8BCC4'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, -40, 46, Math.PI, 0); ctx.stroke(); ctx.restore(); P(rr(-70, -40, 140, 110, 14), '#C8A040', '#5A4010', 4); P(circ(0, 6, 12), '#3A2A08', null); P(rr(-5, 8, 10, 30, 3), '#3A2A08', null); }); }
  if (o.tear) { const k = o.tear; alpha(k, () => { ctx.save(); ctx.strokeStyle = '#FF5A4A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, -230); ctx.lineTo(10, -120); ctx.lineTo(-15, -20); ctx.lineTo(20, 90); ctx.lineTo(-5, 230); ctx.stroke(); ctx.restore(); }); }
}); }
function gymFront(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { const w = 420, h = 600;
  P(rr(-w / 2, -h, w, h, 0), o.wall || '#1A1418', null); P(rr(-w / 2 - 20, -h - 30, w + 40, 40, 4), '#0C0A0C', null);
  const sg = o.sign || 'GYM'; const on = o.neon ?? 1; ctx.font = '700 64px Oswald'; const sw = ctx.measureText(sg).width + 50;
  P(rr(-sw / 2, -h + 30, sw, 96, 12), '#08060A', o.signCol || '#FF5A4A', 4); if (on > 0) glow(0, -h + 78, 260, o.signCol || '#FF5A4A', 0.35 * on); txt(sg, 0, -h + 82, 64, on > 0.3 ? (o.signCol || '#FF5A4A') : '#4A3A3A', 'Oswald', 700);
  P(rr(-w / 2 + 30, -h + 170, w - 60, 270, 6), o.glass || 'rgba(255,200,140,0.22)', '#0C0A0C', 8); glow(0, -h + 300, 220, o.glow || '#FFB070', 0.25);
  P(rr(-60, -160, 120, 160, 4), '#0A0808', '#2A2028', 4); if (o.door) { alpha(o.door, () => { P(rr(-56, -156, 112, 156, 2), 'rgba(255,220,160,0.8)', null); glow(0, -80, 200, '#FFE0A0', 0.5); }); }
  (o.inside || []).forEach((p, i) => { withT(-120 + i * 120, -h + 430, 0.42, 0, () => { person(0, 0, 1, { col: '#0A0608', rim: o.rimIn || 'rgba(255,170,120,0.6)', rimA: 0.7 }); if (p < 0) alpha(0.9, () => P(poly([-30, -470, 30, -470, 0, -440]), '#FF5A4A', null)); }); });
}); }
function bubbleQ(x, y, k, col = '#F6F2E8') { if (k <= 0) return; withT(x, y, back(k) * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, col, '#111', 4); for (let j = -1; j <= 1; j++) P(circ(j * 48, -5, 13), '#222', null); }); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: the rocca at red dawn, Caterina on the wall; IMPENETRABLE stamp cracks
  const u = lt('h1'), kI = K('h1', 'impenetrable', 0.4), kC = K('h1', 'couldn', 0.5), kS = K('h1', 'save', 0.4);
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1150, sx: 820 }) },
    { z: 0.15, haze: 0.06, draw: () => { ground(1120, '#1A0810', 60, 2); mist(1080, t, 0.25, '255,150,120'); } },
    { z: 0.4, draw: () => { ground(1300, '#0C0408', 30, 5); rocca(540, 1340, 0.98, t, { lit: 0.9, breach: kS * 0.6, rimA: 0.75 }); caterina(250, 1340 - 0.98 * 440 - 2, 0.42, t, { rim: '#FFC08A' }); } },
    { z: 0.85, blur: 3, draw: () => { ground(1700, '#050204', 25, 9); torchQ(80, 1720, 1.5, t); torchQ(1000, 1760, 1.4, t + 2); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, -30, ease(t / d)), cy: 1000 });
  dust(t, 40, [0, 500, W, 1000], '255,170,120', 5);
  bigText('HER FORTRESS', W / 2, 270, 96, '#FFFFFF', seg(u, -0.1, 0.25));
  if (kI > 0) withT(W / 2, 420, lerp(1.6, 1, easeOut(kI)), -0.06, () => alpha(kI, () => { ctx.font = '900 92px Montserrat'; const w = ctx.measureText('IMPENETRABLE').width + 60; P(rr(-w / 2, -66, w, 132, 14), 'rgba(10,4,6,0.55)', M.gold2, 8); txt('IMPENETRABLE', 0, 6, 92, M.gold2, 'Montserrat', 900);
    if (kC > 0) { ctx.save(); ctx.strokeStyle = '#FF4A3A'; ctx.lineWidth = 9; ctx.shadowColor = '#FF2A1A'; ctx.shadowBlur = 16; ctx.beginPath(); const pts = [[-w / 2 + 40, -50], [-120, 10], [-40, -30], [60, 40], [160, -20], [w / 2 - 30, 50]]; const n = Math.max(1, Math.ceil(kC * (pts.length - 1))); ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); ctx.stroke(); ctx.restore(); } }));
  flash(u - KW('h1', 'save'), '255,90,60', 0.3, 0.3);
};
DRAW.sc2 = (t, d) => { // 1488: Forli at night, conspirators' torches; Caterina holds the keep; riders of Milan at first light
  const u = lt('n2'), kY = seg(u, 0, 0.4), kM = K('n2', 'murdered', 0.4), kW = K('n2', 'widow', 0.4), kH = K('n2', 'holds', 0.4), kMi = K('n2', 'milan', 0.6), kHe = K('n2', 'help', 0.5);
  layers([
    { z: 0.03, draw: () => { nightSky(t, { mx: 880, my: 600 }); alpha(kMi, () => { glow(950, 1050, 700, '#FF9A5A', 0.45); fullFill('rgba(0,0,0,0)'); }); } },
    { z: 0.12, draw: () => { ground(1080, '#0E0A16', 50, 3); if (kMi > 0) for (let i = 0; i < 4; i++) rider(lerp(1250, 620 + i * 110, easeOut(kMi)), 1080 - 10 * i, 0.32, t + i, { rim: '#FFC08A', flag: '#2A6A9A' }); } },
    { z: 0.35, draw: () => { townRoofs(1420, '#07050C', 4, 220); windowsLit(1420, 14, t, 6, 0.8); rocca(760, 1420, 0.6, t, { lit: 0.4 + 0.6 * kH, rimA: 0.3 + 0.4 * kH, rim: '#9AB4FF' }); caterina(830, 1420 - 0.6 * 640, 0.32, t, { rim: '#FFC08A', rimA: kW, point: kHe }); glow(830, 1100, 200 * kW, '#FFD08A', 0.25 * kW); } },
    { z: 0.7, draw: () => { ground(1640, '#040208', 20, 8); for (let i = 0; i < 7; i++) { const x = 60 + i * 120 + Math.sin(t * 0.7 + i) * 10; person(x, 1720 + (i % 2) * 30, 0.42, { col: '#030205', rim: 'rgba(255,150,80,0.55)' }); torchQ(x + 34, 1560 + (i % 2) * 30, 0.7, t + i); } } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 });
  bigText('FORLÌ · 1488', W / 2, 270, 92, '#FFFFFF', kY);
  bigText('THE COUNT IS MURDERED', W / 2, 390, 62, '#FF7A68', kM * (1 - kW));
  bigText('SHE HOLDS THE FORTRESS', W / 2, 390, 62, M.gold2, kH * (1 - kMi));
  bigText('HELP FROM MILAN', W / 2, 390, 72, '#BFE4FF', kMi);
};
DRAW.sc3 = (t, d) => { // 1499: winter, Borgia's army; the city gate swings open; the fortress falls within weeks
  const u = lt('n3'), kE = K('n3', 'eleven', 0.4), kB = K('n3', 'chez', 0.6), kG = K('n3', 'gives', 0.8), kF = K('n3', 'fortress', 0.8), kFa = K('n3', 'falls', 0.6);
  layers([
    { z: 0.03, draw: () => winterSky(t) },
    { z: 0.15, haze: 0.05, draw: () => { ground(1020, '#2A2A36', 40, 2); alpha(0.9, () => ground(1030, 'rgba(220,228,240,0.18)', 40, 2)); } },
    { z: 0.35, draw: () => { ground(1240, '#14141C', 30, 6); rocca(700, 1250, 0.55, t, { lit: 0.6, breach: kFa, rim: '#B8C8E8', rimA: 0.4, flagCol: kFa > 0.5 ? QC.borgia : '#2A6A9A' });
      // town wall + gate on the left
      P(rr(-200, 1080, 520, 180, 0), '#0C0C12', null); for (let xx = -200; xx < 320; xx += 34) P(rr(xx, 1056, 20, 26, 2), '#0C0C12', null);
      P(new Path2D('M120 1260 L120 1150 Q170 1090 220 1150 L220 1260 Z'), kG > 0 ? `rgba(255,200,130,${0.7 * kG})` : '#020204', null);
      withT(120, 1260, 1, 0, () => { ctx.save(); ctx.transform(Math.cos(kG * 1.3), 0, 0, 1, 0, 0); P(rr(0, -110, 50, 110, 2), '#2A1A10', '#0A0604', 3); ctx.restore(); });
      withT(220, 1260, 1, 0, () => { ctx.save(); ctx.transform(Math.cos(kG * 1.3), 0, 0, 1, 0, 0); P(rr(-50, -110, 50, 110, 2), '#2A1A10', '#0A0604', 3); ctx.restore(); });
      for (let i = 0; i < 5; i++) { const w = seg(kG, i * 0.12, 0.6 + i * 0.1); if (w <= 0) continue; person(170 + w * (180 + i * 40), 1290 + i * 8, 0.22, { col: '#06060A', rim: 'rgba(255,200,140,0.6)' }); } } },
    { z: 0.65, draw: () => { ground(1680, '#08080C', 25, 4); alpha(0.8, () => ground(1686, 'rgba(220,228,240,0.12)', 25, 4));
      const adv = lerp(300, 0, easeOut(kB)); withT(adv, 0, 1, 0, () => { pikeRow(1840, 16, t, { x0: 40, gap: 66, s: 0.7, march: 1 }); borgiaBanner(240, 1800, 0.58, t); borgiaBanner(620, 1810, 0.62, t, 1.3); borgiaBanner(930, 1795, 0.55, t, 2.1); }); } },
    { z: 1.0, draw: () => snowQ(t, 130) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(15, -15, ease(t / d)), py: 0, cy: 1150 });
  bigText('1499', W / 2, 270, 110, '#FFFFFF', kE * (1 - kG));
  bigText('CESARE BORGIA', W / 2, 400, 80, QC.borgia, kB * (1 - kG));
  bigText('THE CITY GIVES UP', W / 2, 300, 76, '#FFFFFF', kG); bigText('THE FORTRESS FALLS', W / 2, 410, 70, '#FF7A68', kFa);
};
DRAW.sc4 = (t, d) => { // stacked split: 1488 (people beside her, gold) over 1499 (people walk to the invader, red)
  const u = lt('n4'), kS = K('n4', 'same', 0.4), kN = K('n4', 'now', 0.4), kE = K('n4', 'enemy', 0.5), kA = K('n4', 'allied', 0.6), kF = K('n4', 'foreign', 0.4);
  const split = 960;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, split); ctx.clip();
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 820, sx: 820, sun: 0.8 }) },
    { z: 0.35, draw: () => { ground(900, '#12060A', 20, 2); rocca(560, 900, 0.62, t, { lit: 1, rimA: 0.8, flag: 1 }); for (let i = 0; i < 6; i++) person(130 + i * 160, 1020, 0.36, { col: '#050204', rim: M.gold2, rimA: 0.9, f: 1 }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 700 });
  alpha(0.9, () => { ctx.font = '700 44px Oswald'; P(rr(40, 60 + 140, 180, 66, 33), 'rgba(8,4,6,0.7)', M.gold2, 3); txt('1488', 130, 233, 44, M.gold2, 'Oswald', 700); });
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, split, W, H - split); ctx.clip();
  layers([
    { z: 0.03, draw: () => { winterSky(t); ctx.fillStyle = 'rgba(60,8,10,0.35)'; ctx.fillRect(0, split, W, H); } },
    { z: 0.35, draw: () => { ground(1700, '#100C12', 20, 3); rocca(560, 1700, 0.62, t, { lit: 0.25, rim: '#FF6A50', rimA: 0.5, flag: 0 });
      withT(0, 0, 1, 0, () => { pikeRow(1820, 6, t, { x0: 820, gap: 60, s: 0.55 }); borgiaBanner(900, 1790, 0.5, t); });
      for (let i = 0; i < 6; i++) { const w = seg(kA, i * 0.06, 0.6 + i * 0.06); person(130 + i * 110 + w * 300, 1830, 0.36, { col: '#050204', rim: '#FF6A50', rimA: 0.8, f: 1 }); } } },
    { z: 1.0, draw: () => snowQ(t, 60) },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1500 });
  alpha(0.9, () => { P(rr(40, split + 120, 180, 66, 33), 'rgba(8,4,6,0.7)', '#FF7A68', 3); txt('1499', 130, split + 153, 44, '#FF7A68', 'Oswald', 700); });
  ctx.restore();
  line(0, split, W, split, M.gold2, 5);
  bigText('SAME WALLS', W / 2, 400, 104, '#FFFFFF', kS * (1 - kE));
  bigText('THE PEOPLE:', W / 2, 330, 80, '#FFFFFF', kE); bigText('HER ENEMY', W / 2, 440, 104, '#FF7A68', kE);
};
DRAW.sc5 = (t, d) => { // verdict quote card over a dim rocca seen from the study window at dusk
  const u = lt('n5'), kV = K('n5', 'verdict', 0.4);
  layers([
    { z: 0.03, draw: () => { redDawn(t, { hz: 1300, sx: 540, sun: 0.5, c3: '#7A3A2A' }); } },
    { z: 0.3, haze: 0.25, draw: () => { ground(1500, '#0A0406', 30, 4); rocca(540, 1520, 0.72, t, { lit: 0.5, rimA: 0.4 }); } },
    { z: 0.7, draw: () => { candleM(140, 1820, t, 1.4, 110); candleM(960, 1840, t + 1, 1.2, 90); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('HIS VERDICT', W / 2, 330, 104, M.gold2, kV * (1 - seg(lt('q1'), -0.6, -0.2)));
  quoteCard2('q1', 0, '…it would have been safer for her… not to have been hated by the people than to have had the fortresses.', ['— The Prince, Ch. 20 (tr. Marriott)'], ['safer', 'hated', 'people', 'fortresses'], { cy: 760, size: 62, in: -0.3 });
};
DRAW.sc6 = (t, d) => { // the best fortress: a ring of townsfolk with linked arms around a small keep at dawn
  const u = lt('n6'), kR = K('n6', 'rule', 0.4), uq = lt('q2'), kRing = seg(uq, wt('q2', 6) - 0.2, wt('q2', 11));
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1350, sx: 540, sun: 1, c2: '#B04A2A', c3: '#F2A35E' }) },
    { z: 0.3, draw: () => { ground(1500, '#1A0A0C', 20, 3); rocca(540, 1500, 0.42, t, { lit: 0.8, rimA: 0.8 }); } },
    { z: 0.55, draw: () => { const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (0.08 + 0.84 * i / (n - 1)); const x = 540 - Math.cos(a) * 470, y = 1560 + Math.sin(a) * 120; const k = seg(kRing, i * 0.05, 0.4 + i * 0.05);
        if (k > 0) alpha(k, () => person(x, y + (1 - k) * 40, 0.46 + Math.sin(a) * 0.08, { col: '#050204', rim: M.gold2, rimA: 0.9, hair: i % 3 === 1 })); }
      if (kRing > 0.6) alpha(seg(kRing, 0.6, 1), () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.85)'; ctx.lineWidth = 6; ctx.shadowColor = M.gold2; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(540, 1420, 470, 110, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.restore(); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1400 });
  bigText('HIS RULE', W / 2, 330, 104, '#FFFFFF', kR * (1 - seg(uq, -0.5, -0.1)));
  quoteCard2('q2', 0, '…the best possible fortress is— not to be hated by the people…', ['— The Prince, Ch. 20 (tr. Marriott)'], ['best', 'fortress', 'hated', 'people'], { cy: 620, size: 70, in: -0.3 });
};
DRAW.sc7 = (t, d) => { // cut-away: angry townsfolk inside the walls lower a rope ladder to soldiers outside
  const u = lt('n7'), kE = K('n7', 'essence', 0.3), kH = K('n7', 'hate', 0.4), kO = K('n7', 'outside', 0.6), kS = K('n7', 'sooner', 0.5);
  layers([
    { z: 0.03, draw: () => { nightSky(t, { mx: 900, my: 700 }); glow(300, 1300, 600, '#8E1B1B', 0.35 * kH); } },
    { z: 0.35, draw: () => { ground(1560, '#0A060A', 10, 2);
      // the wall in cross-section, centre-right
      P(rr(560, 880, 150, 680, 0), '#140C10', null); for (let yy = 900; yy < 1560; yy += 50) line(560, yy, 710, yy, 'rgba(0,0,0,0.5)', 3); for (let xx = 560; xx < 710; xx += 40) P(rr(xx, 850, 24, 34, 2), '#140C10', null);
      alpha(0.6, () => line(712, 880, 712, 1560, 'rgba(160,190,255,0.4)', 4));
      // inside: townsfolk, red-lit
      for (let i = 0; i < 4; i++) person(110 + i * 120, 1590 + (i % 2) * 20, 0.46, { col: '#050204', rim: '#FF6A50', rimA: 0.4 + 0.5 * kH, f: 1 });
      // one on the wall lowering a ladder outside
      person(620, 850, 0.34, { col: '#050204', rim: '#FF6A50', rimA: 0.8, f: 1 });
      if (kO > 0) { const L = 640 * easeOut(kO); ctx.save(); ctx.strokeStyle = '#8A6A40'; ctx.lineWidth = 5; [740, 790].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 860); ctx.lineTo(x + Math.sin(t * 2) * 6, 860 + L); ctx.stroke(); }); for (let yy = 900; yy < 860 + L; yy += 46) line(740, yy, 790, yy, '#8A6A40', 4); ctx.restore(); }
      // outside: soldiers arriving with a banner
      withT(lerp(300, 0, easeOut(kO)), 0, 1, 0, () => { pikeRow(1640, 4, t, { x0: 800, gap: 80, s: 0.85, march: 1 }); borgiaBanner(870, 1600, 0.62, t); }); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1200 });
  chipQ('in essence · The Prince, Ch. 20', kE, 230, M.gold2);
  bigText('HATE INSIDE', W / 2, 380, 100, '#FF7A68', kH); bigText('FINDS HELP OUTSIDE', W / 2, 500, 74, '#FFFFFF', kO);
  chipAt2('sooner or later', 540, 640, kS, '#BFE4FF');
};
DRAW.sc8 = (t, d) => { // modern street at dawn: IRON KEEP gym, members inside slumped; the contract padlocks shut
  const u = lt('n8'), kP = K('n8', 'picture', 0.4), kC = K('n8', 'contract', 0.5), kN = K('n8', 'cancel', 0.5), kR = K('n8', 'resent', 0.5);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, 1300, '#1A1430', '#E08A5A')); glow(800, 1150, 600, '#FFB070', 0.35); for (let i = 0; i < 8; i++) P(rr(-100 + i * 160, 700 - rnd(i) * 300, 130, 900, 0), '#2A1E2E', null); } },
    { z: 0.3, draw: () => { P(rr(-300, 1250, W + 600, 900, 0), '#141018', null); line(-300, 1250, W + 300, 1250, 'rgba(255,190,140,0.35)', 3);
      gymFront(330, 1250, 1.0, t, { sign: 'IRON KEEP GYM', signCol: '#FF7A40', inside: [-1, -1, -1], rimIn: 'rgba(255,140,90,0.7)' }); } },
    { z: 0.6, draw: () => { contractQ(790, 1080, 0.85, t, { lock: kN, rot: 0.06 }); } },
    { z: 0.95, blur: 2, draw: () => { P(rr(-300, 1720, W + 600, 400, 0), '#0A080C', null); for (let i = 0; i < 6; i++) P(rr(60 + i * 180, 1800, 110, 16, 3), 'rgba(240,240,240,0.35)', null); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1150 });
  bigText('A GYM CONTRACT', W / 2, 300, 84, '#FFFFFF', kP * (1 - kN)); bigText("YOU CAN'T CANCEL", W / 2, 300, 84, '#FF7A68', kN * (1 - kR));
  bigText('MEMBERS STAY…', W / 2, 300, 84, '#FFFFFF', kR); bigText('RESENTFUL', W / 2, 420, 100, '#FF7A68', kR);
};
DRAW.sc9 = (t, d) => { // the rival opens across the street; members cross; contract = FORTRESS, rival = BORGIA
  const u = lt('n9'), kO = K('n9', 'rival', 0.6), kX = K('n9', 'across', 0.5), kF = K('n9', 'fortress', 0.5), kB = K('n9', 'borja', 0.5);
  const walk = seg(u, KW('n9', 'across'), d);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, 1300, '#241A3A', '#F2A35E')); glow(540, 1150, 700, '#FFD08A', 0.4); for (let i = 0; i < 8; i++) P(rr(-100 + i * 160, 650 - rnd(i + 4) * 300, 130, 900, 0), '#2E2236', null); } },
    { z: 0.3, draw: () => { P(rr(-300, 1180, W + 600, 900, 0), '#141018', null);
      gymFront(220, 1180, 0.62, t, { sign: 'IRON KEEP', signCol: '#FF7A40', neon: 1 - kB * 0.7, inside: [-1] });
      gymFront(820, 1180, 0.72, t, { sign: 'NEW GYM · OPEN', signCol: '#4AE0B0', neon: kO, glow: '#8FFFD8', glass: 'rgba(140,255,220,0.2)', door: kO, inside: [1, 1] });
      if (kO > 0) for (let i = 0; i < 6; i++) { const f = (t * 0.6 + i / 6) % 1; P(circ(990 + (i % 3) * 26 + Math.sin(t + i) * 10, 640 - f * 80, 18), `hsla(${i * 60},80%,65%,${0.8 * kO})`, null); }
      contractQ(220, 900, 0.45, t, { lock: 1, tear: kB }); } },
    { z: 0.6, draw: () => { P(rr(-300, 1480, W + 600, 300, 0), '#1E1A22', null); for (let i = 0; i < 7; i++) P(rr(-40 + i * 170, 1560, 110, 120, 2), 'rgba(235,235,235,0.55)', null);
      for (let i = 0; i < 4; i++) { const w = seg(walk, i * 0.12, 0.6 + i * 0.12); person(lerp(180 + i * 40, 760 + i * 50, w), 1720 + (i % 2) * 24, 0.5, { col: '#050407', rim: 'rgba(140,255,220,0.7)', rimA: 0.4 + 0.5 * w, f: 1, hair: i === 1 }); } } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 });
  chipAt2('THE FORTRESS', 220, 600, kF, '#FF9A70'); chipAt2('BORGIA', 820, 560, kB, QC.borgia);
  bigText('A RIVAL OPENS', W / 2, 300, 90, '#8FFFD8', kO * (1 - kF));
};
DRAW.sc10 = (t, d) => { // twist: the wall stands fine; the lord dozes behind it while the crowd outside turns away
  const u = lt('n10'), kT = K('n10', 'twist', 0.4), kW = K('n10', 'walls', 0.5), kE = K('n10', 'essence', 0.3), kTr = K('n10', 'trusts', 0.5), kI = K('n10', 'ignores', 0.5), kHa = K('n10', 'hated', 0.4);
  layers([
    { z: 0.03, draw: () => { redDawn(t, { hz: 1000, sx: 900, sun: 0.7 }); } },
    { z: 0.35, draw: () => { ground(1230, '#120608', 10, 2); ctx.save(); ctx.translate(0, -280);
      // big stone wall, intact (left half), lord in a chair behind it (right of wall = inside)
      P(rr(380, 900, 130, 600, 0), '#140C10', null); for (let xx = 380; xx < 510; xx += 34) P(rr(xx, 872, 20, 30, 2), '#140C10', null); for (let yy = 930; yy < 1500; yy += 48) line(380, yy, 510, yy, 'rgba(0,0,0,0.45)', 3);
      if (kW > 0) withT(290, 960, back(kW), 0, () => { P(circ(0, 0, 40), 'rgba(80,200,120,0.9)', '#0A2A12', 4); P(poly([-18, 2, -6, 16, 20, -14]), null, '#FFFFFF', 7); });
      person(760, 1500, 0.62, { sit: true, col: '#050204', rim: M.gold2, rimA: 0.8, f: -1 }); crown(760, 1500 - 0.62 * 330, 0.32, t);
      if (kI > 0) alpha(kI, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.5 + i / 3) % 1; txt('z', 830 + i * 22 + f * 30, 1230 - f * 120, 40 + i * 8, `rgba(255,240,200,${1 - f})`, 'Oswald', 700); } });
      // crowd outside (left of the wall), turning red
      for (let i = 0; i < 4; i++) person(70 + i * 85, 1560 + (i % 2) * 20, 0.4, { col: '#050204', rim: kHa > 0 ? '#FF5A4A' : 'rgba(255,170,120,0.5)', rimA: 0.5 + 0.4 * kHa, f: 1 }); ctx.restore(); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('THE TWIST', W / 2, 300, 104, M.gold2, kT * (1 - kE));
  bigText("WALLS AREN'T", W / 2, 420, 84, '#FFFFFF', kW * (1 - kE)); bigText('THE PROBLEM', W / 2, 520, 84, '#FFFFFF', kW * (1 - kE));
  chipQ('in essence · The Prince, Ch. 20', kE, 230, M.gold2);
  bigText('TRUSTING THEM', W / 2, 360, 92, '#FFFFFF', kTr); bigText('WHILE HATED', W / 2, 470, 100, '#FF7A68', kHa);
};
DRAW.sc11 = (t, d) => { // dawn kitchen: one person slides a coffee across to another; the action
  const u = lt('n11'), kM = K('n11', 'morning', 0.4), kE = K('n11', 'easier', 0.5), kO = K('n11', 'one', 0.4, 0.1, 1), kD = K('n11', 'deal', 0.4); const slide = seg(u, KW('n11', 'easier') - 0.2, KW('n11', 'person') + 0.3);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1C24', '#0A0608')); const wx = 160, wy = 260, ww = 760, wh = 640; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); redDawn(t, { hz: wy + wh - 40, sx: 700, c0: '#1A1430', c1: '#5A2A40', c2: '#D06A4A', c3: '#F6C27A', stars: 0.3 }); ground(wy + wh, '#2A1418', 20, 3); rocca(380, wy + wh + 10, 0.22, t, { lit: 0.6, rimA: 0.5 }); ctx.restore();
      P(rr(wx - 16, wy - 16, ww + 32, wh + 32, 6), null, '#120A10', 30); line(540, wy, 540, wy + wh, '#120A10', 14); } },
    { z: 0.25, draw: () => { beam(700, 900, 300, 560, 1900, 1100, '255,200,140', 0.12); P(rr(-200, 1140, W + 400, 900, 0), grad(1140, 1900, '#3A2616', '#0E0806'), null); line(-200, 1142, W + 200, 1142, 'rgba(255,200,140,0.4)', 3); } },
    { z: 0.55, draw: () => { person(190, 1150, 0.72, { sit: true, col: '#050407', rim: '#FFB070', rimA: 0.8, f: 1 }); person(890, 1150, 0.72, { sit: true, col: '#050407', rim: M.gold2, rimA: 0.5 + 0.4 * slide, f: -1, hair: true });
      const cx = lerp(330, 720, easeOut(slide)); withT(cx, 1135, 1, 0, () => { P(rr(-46, -90, 92, 90, 12), '#E8E2D6', null); P(new Path2D('M46 -76 Q80 -70 76 -44 Q72 -22 46 -26'), null, '#E8E2D6', 10); alpha(0.5, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-14 + i * 14 + Math.sin(t + i) * 6, -100 - f * 110, 10 + f * 12), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); });
      if (slide >= 1) glow(890, 1000, 260, '#FFD27A', 0.25); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('THIS MORNING', W / 2, 320, 100, M.gold2, kM * (1 - kE));
  bigText('MAKE ONE THING', W / 2, 300, 88, '#FFFFFF', kE); bigText('EASIER', W / 2, 415, 110, M.gold2, kE);
};
DRAW.sc12 = (t, d) => { // phone: "Cancel membership" greyed out + padlock; comment bubbles rise
  const u = lt('n12'), kW = K('n12', 'which', 0.4), kL = K('n12', 'leaving', 0.4), kT = K('n12', 'tell', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1020', '#06040A')); glow(540, 1000, 700, '#6A3A8A', 0.25); } },
    { z: 0.45, draw: () => { withT(540, 1050, 1, -0.03, () => { P(rr(-260, -480, 520, 960, 50), '#0A0A10', '#3A3A48', 6); P(rr(-230, -440, 460, 880, 30), '#141824', null);
      txt('My subscriptions', 0, -370, 40, '#E8E8F0', 'Montserrat', 700);
      [['Gym', '#FF7A40'], ['Phone plan', '#8FB4FF'], ['Streaming', '#C88AFF']].forEach(([s, c], i) => { const y = -250 + i * 170; P(rr(-200, y - 60, 400, 130, 20), '#1E2232', null); P(circ(-140, y + 5, 32), c, null); txt(s, -30, y - 12, 36, '#E8E8F0', 'Montserrat', 700, 'left');
        P(rr(-30, y + 18, 190, 44, 22), 'rgba(120,120,130,0.35)', null); txt('Cancel', 65, y + 41, 26, 'rgba(200,200,210,0.45)', 'Montserrat', 700); if (kL > 0) alpha(kL, () => { withT(140, y + 40, 0.42, 0, () => { ctx.save(); ctx.strokeStyle = '#B8BCC4'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -40, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); P(rr(-60, -40, 120, 96, 12), '#C8A040', null); }); }); });
      glow(0, 0, 400, '#8FB4FF', 0.12); }); } },
    { z: 0.75, draw: () => { for (let i = 0; i < 5; i++) { const f = seg(u, KW('n12', 'tell') - 0.2 + i * 0.18, KW('n12', 'tell') + 0.3 + i * 0.18); if (f <= 0) continue; bubbleQ(150 + (i * 197) % 780, 1800 - i * 20 - easeOut(f) * 170, f, i % 2 ? M.gold2 : '#F6F2E8'); } } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('WHICH COMPANY', W / 2, 330, 92, '#FFFFFF', kW); bigText('KEEPS YOU LOCKED IN?', W / 2, 440, 70, M.gold2, kW);
};
DRAW.sc13 = (t, d) => { // end card: the rocca at dawn with townsfolk around it, logo, follow
  const u = lt('n13');
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1450, sx: 540, c2: '#B04A2A', c3: '#F2A35E' }) },
    { z: 0.4, draw: () => { ground(1640, '#140608', 20, 4); rocca(540, 1650, 0.7, t, { lit: 1, rimA: 0.9 }); for (let i = 0; i < 8; i++) person(80 + i * 131, 1780 + (i % 2) * 24, 0.38, { col: '#050204', rim: M.gold2, rimA: 0.9, hair: i % 3 === 1 }); } },
  ], { zoom: lerp(1.02, 1.07, ease(t / d)), px: 0, py: 0, cy: 1400 });
  ctx.fillStyle = 'rgba(3,3,8,0.38)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 520, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 760, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 890, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(u, KW('n13', 'be') - 0.1, KW('n13', 'be') + 0.3), () => txt('be someone people would defend', W / 2, 990, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1130, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  const endCard = s.id === 'sc13';
  if (!endCard) { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 1.2;
  layers([
    { z: 0.03, draw: () => redDawn(t, { hz: 1250, sx: 820 }) },
    { z: 0.15, haze: 0.05, draw: () => ground(1200, '#1A0810', 60, 2) },
    { z: 0.4, draw: () => { ground(1420, '#0C0408', 30, 5); rocca(540, 1460, 1.05, t, { lit: 0.9, breach: 0.7, rimA: 0.85 }); caterina(220, 1460 - 1.05 * 440 - 2, 0.45, t, { rim: '#FFC08A' }); } },
    { z: 0.85, draw: () => { ground(1760, '#050204', 25, 9); for (let i = 0; i < 6; i++) person(120 + i * 170, 1900, 0.4, { col: '#030204', rim: '#FF6A50', rimA: 0.8, f: 1 }); } },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1200 });
  { const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(0,0,0,0.65)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 800); }
  vign(0.5);
  bigText('WALLS', W / 2, 250, 170, '#FFFFFF', 1);
  bigText("AREN'T", W / 2, 420, 150, '#FF7A68', 1);
  bigText('ENOUGH', W / 2, 580, 150, M.gold2, 1);
  withT(W / 2, 1790, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
