// ===== "Rumi's Frozen Snake: Your Bad Habit Isn't Dead" — Rumi's Voice (Masnavi Book III, Story IV, the snake-catcher
// and the frozen snake, tr. E. H. Whinfield 1898). Evening Short, Dec 16 2026.
// New for this episode: a SNAKE rig (coiled ↔ rising, frost crust, melt drips, closed/glowing eye, rim light),
// a SNOWY MOUNTAIN set (moonlit ridges with snow caps, falling snow, rock ledge), a desert ROAD to a flat-roofed
// BAGHDAD skyline at dawn, a ring of idle onlookers, a SUNRISE THAW set, an inner-snake silhouette, a winter-to-sunrise
// OFFICE with a growing snake shadow on the wall, and a cold lantern-lit NOTEBOOK desk.
const SN = { ink: '#02050A', ice: '#BFE6F5', ice2: '#7FC4E0', frost: '#E8F7FF', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A',
  gold2: '#C9962E', amber: '#FFB04A', red: '#FF6A4A', sky0: '#01040B', sky1: '#071A33', sun: '#FFC861', parch: '#EADBB8' };
const DRAW = {};

// ---------- snake rig. origin = centre of the coil on the ground. rise 0 = coiled flat, 1 = reared up.
// o: s scale, frost 0..1, eye 0 closed .. 1 glowing, rim colour, melt 0..1 (drips), f facing (1 right / -1 left)
function snakePts(rise, t, o = {}) {
  const N = 90, pts = [];
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    // coiled: flattened spiral, tail inside, head resting on the outer loop
    const a = s * 2.7 * 6.283 + 0.4, r = 34 + 150 * Math.pow(s, 0.85);
    let cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.42 - s * 46;
    if (s > 0.93) { const k = (s - 0.93) / 0.07; cx = lerp(cx, cx + 40, k); cy = lerp(cy, cy - 26, k); }
    // reared: back half stays coiled, front half climbs in an S-curve
    const q = clamp((s - 0.52) / 0.48);
    const sway = Math.sin(t * 1.6) * 18 * rise;
    const rx = Math.cos(0.52 * 2.7 * 6.283 + 0.4) * 128 + Math.sin(q * 5.2) * 70 * (1 - q * 0.4) + q * 60 + sway * q;
    const ry = -40 - q * 520 + Math.sin(q * 3.1) * 20;
    const w = s < 0.52 ? 0 : ease(clamp(rise * 1.6 - (s - 0.52) * 0.6));
    pts.push([lerp(cx, rx, w), lerp(cy, ry, w), s]);
  }
  return pts;
}
function snake(x, y, t, o = {}) {
  const rise = o.rise || 0, frost = o.frost ?? 0, eye = o.eye || 0, sc = o.s || 1, rim = o.rim || SN.ice2, f = o.f || 1;
  const pts = snakePts(rise, t, o);
  const wid = s => 8 + 46 * Math.sin(Math.PI * Math.min(1, 0.06 + s * 1.05)) * (s > 0.9 ? 0.85 : 1);
  withT(x, y, sc, 0, () => { ctx.scale(f, 1);
    // ground shadow
    alpha(0.55, () => P(ell(10, 20, 230, 64), 'rgba(0,0,0,0.6)', null));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // draw back-to-front by depth: coil loops further back (smaller y) first
    const segs = []; for (let i = 0; i < pts.length - 1; i++) segs.push(i);
    const body = (col, extra, off) => { for (const i of segs) { const [x1, y1, s1] = pts[i], [x2, y2] = pts[i + 1]; ctx.strokeStyle = col; ctx.lineWidth = wid(s1) + extra; ctx.beginPath(); ctx.moveTo(x1 + off[0], y1 + off[1]); ctx.lineTo(x2 + off[0], y2 + off[1]); ctx.stroke(); } };
    ctx.save(); ctx.globalAlpha *= 0.9; body(rim, 6, [4, -5]); ctx.restore();
    body('#04070C', 0, [0, 0]);
    // belly sheen + scale chevrons along the body
    alpha(0.5, () => { for (let i = 2; i < pts.length - 4; i += 3) { const [x1, y1, s1] = pts[i], [x2, y2] = pts[i + 1]; const a = Math.atan2(y2 - y1, x2 - x1), w = wid(s1) * 0.32;
      withT(x1, y1, 1, a, () => { ctx.strokeStyle = frost > 0.3 ? 'rgba(200,235,250,0.35)' : 'rgba(255,200,120,0.28)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-6, -w); ctx.lineTo(4, 0); ctx.lineTo(-6, w); ctx.stroke(); }); } });
    // head
    const [hx, hy] = pts[pts.length - 1], [px, py] = pts[pts.length - 4]; const ha = Math.atan2(hy - py, hx - px);
    withT(hx, hy, 1, ha, () => {
      const hd = new Path2D(); hd.moveTo(-26, -30); hd.bezierCurveTo(30, -40, 78, -22, 84, 0); hd.bezierCurveTo(78, 22, 30, 40, -26, 30); hd.closePath();
      ctx.save(); ctx.globalAlpha *= 0.9; ctx.translate(4, -5); P(hd, rim, null); ctx.restore(); P(hd, '#04070C', null);
      if (eye > 0.05) { glow(44, -14, 70 * eye, SN.amber, 0.7 * eye); P(ell(44, -14, 11, 8), `rgba(255,${170 + 60 * eye},80,${eye})`, null); P(ell(46, -14, 2.5, 7), '#120400', null); }
      else line(36, -14, 54, -12, 'rgba(190,225,240,0.7)', 3);
      if (o.tongue) { const k = Math.max(0, Math.sin(t * 9)); if (k > 0.2) { line(84, 0, 84 + 40 * k, 0, '#D23A2A', 4); line(84 + 40 * k, 0, 96 + 40 * k, -8, '#D23A2A', 3); line(84 + 40 * k, 0, 96 + 40 * k, 8, '#D23A2A', 3); } }
    });
    // frost crust: pale coat + crystals
    if (frost > 0) {
      alpha(frost * 0.45, () => body('rgba(200,235,250,0.55)', -wid(0.5) * 0.45, [0, -6]));
      for (let i = 0; i < pts.length; i += 2) { const [x1, y1, s1] = pts[i]; const r1 = rnd(i * 3.1), w = wid(s1) * 0.5;
        if (r1 < 0.55) alpha(frost * (0.5 + 0.5 * r1), () => { const cx = x1 + (rnd(i) - 0.5) * w, cy = y1 - w * 0.6 + rnd(i + 9) * 6, L = 5 + r1 * 9;
          ctx.strokeStyle = SN.frost; ctx.lineWidth = 1.6; for (let k = 0; k < 3; k++) { const a = k * 1.047 + r1; ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * L, cy - Math.sin(a) * L); ctx.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); ctx.stroke(); } }); }
      // icicles hanging under the outer loop
      for (let i = 10; i < pts.length - 6; i += 7) { const [x1, y1, s1] = pts[i]; if (rnd(i + 4) < 0.5) continue; const L = (14 + rnd(i) * 26) * frost; P(poly([x1 - 5, y1 + wid(s1) * 0.4, x1 + 5, y1 + wid(s1) * 0.4, x1, y1 + wid(s1) * 0.4 + L]), 'rgba(210,240,255,0.75)', null); }
    }
    // melting: drips falling + steam
    if (o.melt > 0) { for (let i = 0; i < 14; i++) { const p = pts[8 + i * 5] || pts[pts.length - 1]; const ph = (t * (0.9 + rnd(i) * 0.6) + rnd(i + 2)) % 1;
        alpha(o.melt * (1 - ph), () => P(ell(p[0] + (rnd(i + 5) - 0.5) * 20, p[1] + 20 + ph * 120, 4, 7), 'rgba(190,230,255,0.85)', null)); }
      for (let i = 0; i < 8; i++) { const ph = (t * 0.35 + rnd(i + 30)) % 1; const p = pts[10 + i * 9] || pts[pts.length - 1];
        alpha(o.melt * Math.sin(ph * Math.PI) * 0.35, () => P(ell(p[0] + Math.sin(t + i) * 20, p[1] - 30 - ph * 220, 30 + ph * 50, 18 + ph * 26), 'rgba(255,240,220,0.35)', null)); } }
  });
}

// ---------- environment
function snowFall(t, n = 140, seed = 1, a = 1) {
  for (let i = 0; i < n; i++) { const r = rnd(i * 3 + seed), r2 = rnd(i * 7 + seed), sz = 1.5 + rnd(i * 11 + seed) * 4;
    const x = ((r * (W + 200) + Math.sin(t * 0.8 + i) * 30 + t * 14) % (W + 200)) - 100, y = ((r2 * (H + 200) + t * (40 + sz * 22)) % (H + 200)) - 100;
    ctx.fillStyle = `rgba(235,245,255,${(0.35 + 0.4 * rnd(i)) * a})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, 6.283); ctx.fill(); }
}
function ridgeY(x, y, amp, seed) { let h = 0; for (let i = 0; i < 7; i++) { const xi = -300 + i * (W + 600) / 6 + (rnd(seed * 7 + i) - 0.5) * 160, hi = amp * (0.5 + 0.5 * rnd(seed * 3 + i * 5)), sl = 0.75 + rnd(seed + i * 11) * 0.6; h = Math.max(h, hi - Math.abs(x - xi) * sl); }
  return y - h - 7 * Math.sin(x * 0.05 + seed) - 4 * Math.sin(x * 0.13 + seed * 2); }
function ridge(y, amp, seed) { const p = new Path2D(); p.moveTo(-400, H + 600); for (let x = -400; x <= W + 400; x += 12) p.lineTo(x, ridgeY(x, y, amp, seed)); p.lineTo(W + 400, H + 600); p.closePath(); return p; }
function mountains(y, amp, col, seed, snowA = 0.5, rim = 'rgba(190,220,255,0.35)') {
  const p = ridge(y, amp, seed); P(p, col, null);
  ctx.save(); ctx.clip(p);
  if (snowA > 0) { const sp = new Path2D(); sp.moveTo(-400, -400); sp.lineTo(-400, y - amp * 0.58); for (let x = -400; x <= W + 400; x += 16) sp.lineTo(x, y - amp * 0.58 + 22 * Math.sin(x * 0.045 + seed) + 14 * Math.sin(x * 0.11)); sp.lineTo(W + 400, -400); sp.closePath();
    P(sp, `rgba(205,225,245,${snowA * 0.55})`, null); alpha(snowA * 0.5, () => { ctx.translate(-14, 0); ctx.globalCompositeOperation = 'source-atop'; P(sp, 'rgba(255,255,255,0.25)', null); }); }
  ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.stroke(p); ctx.restore();
}
function winterSky(t, o = {}) { fullFill(grad(0, 1600, SN.sky0, o.sky2 || '#0B2A4A')); glow(W / 2, 1300, 900, '#1E5A78', 0.22); starsT(t, 120, 900, o.seed || 5); if (o.moon !== false) moon(o.mx ?? 800, o.my ?? 360, o.mr ?? 90, t); }
function cityBaghdad(y, col, seed, lit = 0.8, warm = '255,190,110') { // flat roofs, arches, a few plain towers; no religious symbols
  let x = -60, i = 0;
  while (x < W + 60) { const w = 90 + rnd(seed + i) * 120, h = 90 + rnd(seed + i * 2) * 170; const tower = rnd(seed + i * 5) > 0.82;
    P(rr(x, y - h, w, h + 400, 2), col, null);
    if (tower) { P(rr(x + w / 2 - 22, y - h - 170, 44, 180, 3), col, null); P(rr(x + w / 2 - 30, y - h - 182, 60, 16, 3), col, null); }
    for (let k = 0; k < 3; k++) if (rnd(seed + i * 13 + k) < lit) { const wx = x + 16 + k * (w - 32) / 3, wy = y - h + 34; P(rr(wx, wy, 18, 30, [9, 9, 0, 0]), `rgba(${warm},${0.45 + 0.45 * rnd(seed + i + k)})`, null); }
    x += w - 6; i++; }
}
function rope(pts, col = '#8A6A3A', w = 7) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function sunDisc(x, y, r, k) { if (k <= 0) return; glow(x, y, r * 8, SN.amber, 0.35 * k); glow(x, y, r * 3, '#FFE2A0', 0.55 * k); P(circ(x, y, r), `rgba(255,214,130,${k})`, null); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // That habit you swear is dead?... It's not dead. It's cold.
  const kn = kw('h1', 'not', 0.1, 0.4), kc = kw('h1', 'cold', 0.1, 0.45);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#020812', '#0A2238')); glow(540, 1000, 800, '#2A6A8A', 0.25); } },
    { z: 0.15, draw: () => { mountains(900, 260, '#06122A', 2.2, 0.7); } },
    { z: 0.4, draw: () => { P(ell(540, 1210, 520, 120), grad(1100, 1330, '#C9E4F2', '#5E8AA8'), null); alpha(0.5, () => P(ell(540, 1200, 480, 90), 'rgba(255,255,255,0.4)', null)); } },
    { z: 0.6, draw: () => { snake(540, 1180, t, { s: 1.55, frost: 1, eye: kc > 0 ? 0.12 * Math.max(0, Math.sin(t * 3)) : 0, rim: SN.ice2 });
      if (kc > 0) glow(540 + 1.55 * 150, 1180 - 1.55 * 80, 140, SN.amber, 0.25 * kc * (0.5 + 0.5 * Math.sin(t * 2.5))); } },
    { z: 1.0, draw: () => snowFall(t, 90, 3, 0.9) },
  ], { zoom: lerp(1.0, 1.12, ease(t / d)), px: 0, cy: 1150 });
  const k0 = 1 - kn;
  if (k0 > 0) { bigText('THAT HABIT', W / 2, 300, 100, '#FFFFFF', easeOut(seg(t, 0.05, 0.35)) * k0); bigText("YOU 'KILLED'?", W / 2, 420, 100, SN.ice, easeOut(seg(t, 0.25, 0.55)) * k0); }
  if (kn > 0) { bigText("IT'S NOT DEAD.", W / 2, 300, 104, '#FFFFFF', kn); bigText("IT'S COLD.", W / 2, 430, 130, SN.ice, kc); }
};
DRAW.sc2 = (t, d) => { // In Rumi's Masnavi, a snake-catcher finds a large snake in the mountains... frozen stiff.
  const u = lt('n2'); const kf = kw('n2', 'finds', 0.1, 0.5), ks = kw('n2', 'frozen', 0.1, 0.4);
  const walk = 1 - seg(u, wts('n2', 'finds') - 0.2, wts('n2', 'finds') + 0.5);
  layers([
    { z: 0.02, draw: () => winterSky(t, { mx: 300, my: 330, seed: 11 }) },
    { z: 0.12, haze: 0.05, draw: () => mountains(980, 330, '#0A1C38', 1.3, 0.8) },
    { z: 0.28, draw: () => mountains(1240, 260, '#06122A', 3.7, 0.6) },
    { z: 0.5, draw: () => { // rock ledge with snow + the catcher
      const ledge = new Path2D(); ledge.moveTo(-300, 1500); ledge.bezierCurveTo(200, 1400, 600, 1440, 1400, 1380); ledge.lineTo(1400, 2400); ledge.lineTo(-300, 2400); ledge.closePath();
      P(ledge, grad(1380, 2000, '#0A1626', '#02050A'), null); ctx.save(); ctx.clip(ledge); ctx.strokeStyle = 'rgba(220,240,255,0.7)'; ctx.lineWidth = 30; ctx.stroke(ledge); ctx.restore();
      robed(lerp(1000, 800, 1 - walk), 1420, 0.78, t, { f: -1, walk: walk > 0.05 ? t * 4 : null, staff: true, col: '#02040A', rim: 'rgba(190,220,255,0.55)', rimA: 0.8, point: kf > 0.9 && walk < 0.05 ? -2.6 : undefined });
      snake(380, 1600, t, { s: 1.15, frost: 1, rim: SN.ice2 });
      if (ks > 0) alpha(ks, () => { ctx.save(); ctx.strokeStyle = 'rgba(200,240,255,0.7)'; ctx.setLineDash([12, 12]); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(400, 1560, 320 + Math.sin(t * 3) * 6, 150, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }); } },
    { z: 1.0, draw: () => snowFall(t, 130, 7) },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 1300 });
  chipAt('Rumi · Masnavi, Book III', 300, easeOut(seg(u, 0, 0.4)) * (1 - seg(u, d - 0.8, d - 0.4)), SN.teal2);
  bigText('FROZEN STIFF', W / 2, 440, 104, SN.ice, ks);
};
DRAW.sc3 = (t, d) => { // Thinking it's dead, he ties it up... and takes it to Baghdad. The idlers crowd round to stare.
  const u = lt('n3'); const kt = kw('n3', 'ties', 0.1, 0.6), kb = kw('n3', 'baghdad', 0.2, 0.6), ki = kw('n3', 'idlers', 0.2, 0.8);
  const travel = seg(u, wts('n3', 'takes') - 0.2, wts('n3', 'idlers') - 0.2);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1500, '#061024', lerp(0, 1, kb) > 0.5 ? '#3A2A40' : '#1A2A48')); glow(540, 1100, 900, '#E58A4E', 0.18 * kb); starsT(t, 70, 700, 17); } },
    { z: 0.12, haze: 0.04, draw: () => { alpha(0.3 + 0.7 * kb, () => cityBaghdad(1180 - 120 * (1 - kb), '#070A14', 23, 0.5 + 0.4 * kb)); } },
    { z: 0.3, draw: () => { dunes(1360, 40, '#0A1226', 3.3, 'rgba(255,190,120,0.25)'); } },
    { z: 0.55, draw: () => {
      P(rr(-400, 1500, W + 800, 800, 0), grad(1500, H, '#0C1220', '#020306'), null); line(-400, 1502, W + 400, 1502, 'rgba(255,190,120,0.25)', 3);
      if (ki < 0.5) { // carrying: coiled snake tied with rope on his back
        const x = lerp(260, 640, travel); const k = 1 - ki * 2;
        alpha(k, () => { snake(x - 70, 1180, t, { s: 0.52, frost: 0.9, rim: SN.ice2 }); if (kt > 0) rope([[x - 150, 1180], [x - 70, 1150 - 30 * kt], [x + 10, 1180], [x - 60, 1215], [x - 150, 1180]]); line(x - 60, 1200, x - 10, 1280, '#8A6A3A', 6);
          robed(x, 1520, 0.8, t, { f: 1, walk: t * 4.2, col: '#02040A', rim: 'rgba(255,190,120,0.5)', rimA: 0.75 }); }); }
      if (ki > 0) { // in the city: the snake on the ground, idle onlookers in a ring
        alpha(ki, () => { snake(540, 1640, t, { s: 0.9, frost: 0.8, rim: SN.ice2 }); rope([[340, 1640], [540, 1590], [740, 1640]]);
          const ring = [[150, 1540, 0.62, 1], [290, 1500, 0.55, 1], [800, 1500, 0.56, -1], [930, 1545, 0.64, -1], [60, 1720, 0.82, 1], [1020, 1730, 0.84, -1], [430, 1470, 0.48, 1], [660, 1468, 0.5, -1]];
          ring.forEach(([x, y, s, f], i) => robed(x + Math.sin(t * 0.8 + i) * 4, y, s, t + i, { f, col: '#03050B', rim: i % 2 ? 'rgba(255,190,120,0.55)' : 'rgba(160,200,240,0.45)', rimA: 0.8, point: i === 1 || i === 2 ? -0.5 : undefined, lean: 0.05 * f })); }); } } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-15, 15, ease(t / d)), cy: 1300 });
  bigText('BAGHDAD', W / 2, 340, 116, SN.gold, kb * (1 - ki));
  bigText('THE IDLERS', W / 2, 340, 104, '#FFFFFF', ki);
};
DRAW.sc4 = (t, d) => { // The sun warms it. It wakes... and the crowd pays the price.
  const u = lt('n4'); const ks = seg(u, wts('n4', 'sun') - 0.4, wts('n4', 'warms') + 0.8); const kw_ = kw('n4', 'wakes', 0.1, 0.5); const kp = kw('n4', 'pays', 0.1, 0.5);
  const rise = ease(seg(u, wts('n4', 'wakes'), wts('n4', 'pays') + 0.2));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1500, lerp(0, 1, ks) > 0.5 ? '#3A1E22' : '#0A1428', '#E58A4E')); alpha(1 - ks, () => fullFill(grad(0, 1500, '#061024', '#1A2A48'))); sunDisc(540, lerp(1240, 760, ease(ks)), 110, ks); } },
    { z: 0.14, haze: 0.04, draw: () => cityBaghdad(1180, '#0A0610', 23, 0.6, '255,170,90') },
    { z: 0.55, draw: () => {
      P(rr(-400, 1500, W + 800, 800, 0), grad(1500, H, '#1A1010', '#040203'), null); line(-400, 1502, W + 400, 1502, `rgba(255,190,120,${0.25 + 0.4 * ks})`, 3);
      beam(540, 760, 200, 540, 1600, 900, '255,200,120', 0.12 * ks);
      snake(540, 1640, t, { s: 0.8, frost: 1 - ks, melt: ks * (1 - rise), eye: kw_, rise, rim: ks > 0.5 ? SN.amber : SN.ice2, tongue: rise > 0.6 });
      const rec = kp; const ring = [[120, 1560, 0.62, 1], [270, 1520, 0.55, 1], [810, 1520, 0.56, -1], [960, 1565, 0.64, -1], [40, 1740, 0.82, 1], [1040, 1750, 0.84, -1]];
      ring.forEach(([x, y, s, f], i) => { const away = (x < 540 ? -1 : 1) * rec * (120 + i * 20); robed(x + away, y, s, t + i, { f: rec > 0.3 ? -f : f, walk: rec > 0.3 ? t * 7 + i : null, col: '#03050B', rim: 'rgba(255,190,120,0.6)', rimA: 0.8, lean: -0.12 * f * kw_ + 0.1 * f * rec }); });
      if (kp > 0) { glow(540, 1200, 500, SN.red, 0.18 * kp); } } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)) + 0.02 * kp * Math.sin(t * 30) * (1 - seg(u, wts('n4', 'pays') + 0.4, wts('n4', 'pays') + 0.8)), px: 0, cy: 1350 });
  flash(u - wts('n4', 'pays') + 0.05, '255,120,60', 0.3, 0.35);
  bigText('IT WAKES.', W / 2, 330, 124, SN.amber, kw_);
};
DRAW.sc5 = (t, d) => { // Rumi calls that snake lust... in essence, the hungry self in all of us. And he asks: + q1
  const u = lt('n5'); const ke = kw('n5', 'essence', 0.2, 0.5), kh = kw('n5', 'hungry', 0.1, 0.6); const q = GT >= LINES.q1.start - 0.5 ? 1 : 0;
  layers([
    { z: 0.02, draw: () => { nightSky(t, { mx: 860, my: 300, mr: 70, seed: 33 }); } },
    { z: 0.2, haze: 0.05, draw: () => { dunes(1300, 60, '#071229', 2.9, 'rgba(160,200,240,0.25)'); } },
    { z: 0.45, draw: () => { dunes(1560, 80, '#040A18', 5.3, 'rgba(255,190,120,0.35)');
      // a human silhouette; inside the chest a small frozen coiled snake that glows as "hungry" is said
      const px = 540, py = 1640; glow(px, py - 470, 520, '#1E5A78', 0.25);
      person(px, py, 1.75, { col: '#03060C', rim: 'rgba(127,224,220,0.6)', rimA: 0.8 });
      ctx.save(); const cp = new Path2D(); cp.ellipse(px, py - 470, 120, 120, 0, 0, 6.283); ctx.clip(cp); glow(px, py - 470, 160, SN.teal, 0.3 + 0.3 * kh);
      snake(px - 10, py - 440, t, { s: 0.4, frost: 1 - 0.4 * kh, eye: 0.35 * kh * (0.5 + 0.5 * Math.sin(t * 3)), rim: kh > 0 ? SN.gold : SN.ice2 }); ctx.restore();
      alpha(0.6, () => { ctx.strokeStyle = 'rgba(127,224,220,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py - 470, 124, 0, 6.283); ctx.stroke(); }); } },
    { z: 0.9, draw: () => snowFall(t, 40, 9, 0.5) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, cy: 1200 });
  chipAt('In essence', 300, ke * (1 - q), SN.teal2);
  if (!q) bigText('THE HUNGRY SELF', W / 2, 430, 92, SN.gold, kh);
  quoteCard2('q1', 0, 'How say you it is dead? It is only frozen…', ['— Masnavi, Book III (tr. Whinfield)'], ['dead', 'frozen'], { cy: 520, size: 70 });
};
DRAW.sc6 = (t, d) => { // So your cold was never willpower. It was circumstance. No money kept the spending small. Being the new guy kept the ego quiet.
  const u = lt('n6'); const kwp = kw('n6', 'willpower', 0.1, 0.4), kci = kw('n6', 'circumstance', 0.1, 0.5), km = kw('n6', 'money', 0.1, 0.5), kg = kw('n6', 'guy', 0.2, 0.6);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#030914', '#0B1E33')); // frosted window
      P(rr(110, 560, 860, 560, 12), '#050C18', 'rgba(191,230,245,0.3)', 4); ctx.save(); ctx.beginPath(); ctx.rect(110, 560, 860, 560); ctx.clip(); fullFill(grad(560, 1120, '#0A2238', '#1A3A58')); snowFall(t, 50, 21, 0.8); skyline(1120, '#040A14', 9, 260, 'rgba(160,200,240,0.4)', 50);
      alpha(0.5, () => { for (let i = 0; i < 40; i++) { const x = 110 + rnd(i) * 860, y = 560 + Math.pow(rnd(i + 3), 2) * 160; P(circ(x, y, 18 + rnd(i + 7) * 40), 'rgba(220,240,255,0.18)', null); } }); ctx.restore();
      line(540, 560, 540, 1120, '#050C18', 10); } },
    { z: 0.35, draw: () => { P(rr(-400, 1360, W + 800, 800, 0), grad(1360, H, '#0A1220', '#020306'), null);
      // left: empty wallet with frost; right: small desk at the back marked NEW
      withT(290, 1660, 1.25, -0.06, () => alpha(km, () => { glow(0, 0, 200, SN.ice2, 0.2); P(rr(-130, -80, 260, 160, 18), '#2A1C12', SN.ice2, 4); P(rr(-130, -80, 260, 60, [18, 18, 0, 0]), '#3A2618', null); P(rr(60, -24, 90, 50, 10), '#1A120C', SN.ice2, 3); txt('$0', -30, 30, 56, SN.ice, 'Oswald', 700);
        for (let i = 0; i < 8; i++) { const a = i * 0.8, L = 10; ctx.strokeStyle = SN.frost; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-120 + i * 30 - Math.cos(a) * L, -80 - Math.sin(a) * L); ctx.lineTo(-120 + i * 30 + Math.cos(a) * L, -80 + Math.sin(a) * L); ctx.stroke(); } }));
      withT(790, 1640, 1.15, 0, () => alpha(kg, () => { P(rr(-140, -20, 280, 22, 5), '#0B0E16', 'rgba(191,230,245,0.3)', 2); line(-120, 2, -120, 140, '#0B0E16', 10); line(120, 2, 120, 140, '#0B0E16', 10);
        person(0, 120, 0.45, { sit: true, col: '#03050A', rim: SN.ice2, rimA: 0.7 }); withT(0, -70, back(kg), 0, () => { P(rr(-70, -28, 140, 56, 10), SN.ice, '#0A1A2A', 3); txt('NEW', 0, 2, 40, '#0A1A2A', 'Oswald', 700); }); })); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 1100 });
  if (kci < 1) bigText('NOT WILLPOWER', W / 2, 330, 96, '#FFFFFF', kwp * (1 - kci));
  bigText('CIRCUMSTANCE', W / 2, 330, 100, SN.ice, kci * (1 - seg(u, wts('n6', 'money') - 0.2, wts('n6', 'money') + 0.1) * 0));
};
DRAW.sc7 = (t, d) => { // Then the sun comes out. A bonus. A title. A big win.
  const u = lt('n7'); const ks = seg(u, wts('n7', 'sun') - 0.3, wts('n7', 'out') + 0.6); const kb = kw('n7', 'bonus', 0.1, 0.4), kt = kw('n7', 'title', 0.1, 0.4), kg = kw('n7', 'win', 0.1, 0.4);
  const grow = ease(clamp(ks * 0.25 + kb * 0.25 + kt * 0.25 + kg * 0.25));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060A14', '#1A1420')); alpha(ks, () => fullFill(grad(0, H, '#2A1A14', '#3A2416')));
      P(rr(110, 360, 860, 560, 12), '#050810', 'rgba(255,200,120,0.3)', 4); ctx.save(); ctx.beginPath(); ctx.rect(110, 360, 860, 560); ctx.clip(); fullFill(grad(360, 920, lerp(0, 1, ks) > 0.5 ? '#E58A4E' : '#1A3A58', '#F7C47A')); alpha(1 - ks, () => fullFill(grad(360, 920, '#0A2238', '#1A3A58'))); sunDisc(540, lerp(1000, 640, ease(ks)), 90, ks); skyline(920, '#0A0608', 9, 260, 'rgba(255,200,120,0.6)', 50); ctx.restore(); line(540, 360, 540, 920, '#050810', 10);
      beam(540, 700, 500, 540, 1900, 1200, '255,200,120', 0.16 * ks); } },
    { z: 0.25, draw: () => { // the snake's shadow on the wall behind the person grows with every warm thing
      alpha(0.55 * ks, () => { ctx.save(); snake(700, 1500, t, { s: 0.7 + 0.9 * grow, rise: grow, rim: 'rgba(0,0,0,0)', eye: grow > 0.6 ? 0.6 : 0, tongue: grow > 0.8 }); ctx.restore(); }); } },
    { z: 0.45, draw: () => { P(rr(-400, 1560, W + 800, 800, 0), grad(1560, H, '#1A120C', '#040203'), null); line(-400, 1562, W + 400, 1562, `rgba(255,200,120,${0.2 + 0.4 * ks})`, 3);
      person(380, 1660, 0.95, { col: '#05040A', rim: ks > 0.4 ? SN.gold : SN.ice2, rimA: 0.85 });
      // the three warm things pop in to the right
      withT(820, 1120, back(kb), -0.08, () => alpha(kb, () => { glow(0, 0, 160, SN.gold, 0.3); P(rr(-110, -66, 220, 132, 10), SN.parch, '#5A3A1A', 3); P(poly([-110, -66, 0, 10, 110, -66]), 'rgba(90,60,20,0.25)', '#5A3A1A', 3); txt('BONUS', 0, 36, 40, '#5A2A0A', 'Oswald', 700); }));
      withT(820, 1330, back(kt), 0.05, () => alpha(kt, () => { glow(0, 0, 160, SN.gold, 0.3); P(rr(-140, -44, 280, 88, 8), grad(-44, 44, '#F6D27A', '#B8862A'), '#3A2410', 3); txt('TEAM LEAD', 0, 4, 46, '#2A1606', 'Oswald', 700); }));
      withT(820, 1520, back(kg), 0, () => alpha(kg, () => { glow(0, -60, 180, SN.gold, 0.35); const cup = new Path2D(); cup.moveTo(-70, -150); cup.lineTo(70, -150); cup.bezierCurveTo(70, -60, 30, -40, 12, -36); cup.lineTo(12, -10); cup.lineTo(40, 0); cup.lineTo(-40, 0); cup.lineTo(-12, -10); cup.lineTo(-12, -36); cup.bezierCurveTo(-30, -40, -70, -60, -70, -150); cup.closePath(); P(cup, grad(-150, 0, '#FFE39A', '#B8862A'), '#3A2410', 3); ctx.strokeStyle = '#C9962E'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-74, -112, 26, 1.6, 4.7); ctx.stroke(); ctx.beginPath(); ctx.arc(74, -112, 26, -1.6, 1.6); ctx.stroke(); })); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1200 });
  bigText('THE SUN', W / 2, 230, 116, SN.amber, kw('n7', 'sun', 0.1, 0.4));
};
DRAW.sc8 = (t, d) => { // q2 key quote card
  const u = lt('q2'); const kr = kw('q2', 'release', 0.1, 0.8), kp = kw('q2', 'prey', 0.1, 0.5);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#020812', '#0A1E34')); alpha(kr, () => fullFill(grad(0, H, '#1A0C10', '#3A1E16'))); starsT(t, 70, 900, 51); } },
    { z: 0.2, draw: () => { mountains(1420, 220, '#06122A', 6.1, 0.6 * (1 - kr)); sunDisc(860, lerp(1400, 1200, kr), 80, kr); } },
    { z: 0.5, draw: () => { P(ell(540, 1680, 560, 140), grad(1560, 1820, lerp(0, 1, kr) > 0.5 ? '#5A3A2A' : '#9FC4DD', '#1A2A3A'), null);
      snake(540, 1640, t, { s: 1.0, frost: 1 - kr, melt: kr * (1 - kp), eye: kr, rise: 0.75 * kp, rim: kr > 0.5 ? SN.amber : SN.ice2, tongue: kp > 0.5 }); } },
    { z: 1.0, draw: () => snowFall(t, 70, 13, 1 - kr) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1300 });
  quoteCard2('q2', 0, 'So long as that snake is frozen, it is well; When it finds release from frost you become its prey.', ['— Masnavi, Book III (tr. Whinfield)'], ['frozen', 'well', 'release', 'prey'], { cy: 640, size: 66 });
};
DRAW.sc9 = (t, d) => { // Today, while it's still cold, name one. And set its rule now... like where the bonus goes, before it lands.
  const u = lt('n8'); const kn = kw('n8', 'name', 0.1, 0.5), kr = kw('n8', 'rule', 0.1, 0.5), kb = kw('n8', 'bonus', 0.1, 0.5);
  const wr1 = seg(u, wts('n8', 'name'), wts('n8', 'name') + 0.9), wr2 = seg(u, wts('n8', 'rule'), wts('n8', 'lands') + 0.3);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#030812', '#0A1A2C')); snowFall(t, 30, 41, 0.5); } },
    { z: 0.3, draw: () => { P(rr(-400, 560, W + 800, 1600, 0), grad(560, H, '#2A1A10', '#0A0604'), null); line(-400, 562, W + 400, 562, 'rgba(255,200,120,0.3)', 3);
      lantern(930, 520, 0.8, t, 300); glow(560, 880, 600, '#FFB45A', 0.12);
      // open notebook, words writing themselves in two lines
      withT(540, 870, 1, -0.03, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-400, -250, 800, 500, 14), SN.parch, '#5A3A1A', 3); ctx.restore(); line(0, -240, 0, 240, 'rgba(90,60,20,0.4)', 4);
        const write = (s, x, y, k, col) => { if (k <= 0) return; ctx.save(); ctx.font = '700 56px Kalam'; const w = ctx.measureText(s).width; ctx.beginPath(); ctx.rect(x, y - 50, w * k, 100); ctx.clip(); txt(s, x, y, 56, col, 'Kalam', 700, 'left'); ctx.restore(); };
        write('My snake:', -370, -150, seg(u, wts('n8', 'name') - 0.2, wts('n8', 'name') + 0.3), '#5A2A0A'); write('spending', -340, -60, wr1, '#24170C');
        write('Rule:', 30, -150, seg(u, wts('n8', 'rule') - 0.2, wts('n8', 'rule') + 0.3), '#5A2A0A'); write('half the', 40, -60, wr2 * 2, '#24170C'); write('bonus saved', 40, 30, clamp(wr2 * 2 - 1), '#24170C');
        if (kb > 0) alpha(kb, () => { ctx.save(); ctx.strokeStyle = '#8E1B1B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(170, 30, 190, 56, -0.03, 0, 6.283); ctx.stroke(); ctx.restore(); });
        // a pen
        const pk = wr2 > 0 && wr2 < 1 ? 1 : wr1 > 0 && wr1 < 1 ? 1 : 0; withT(pk ? (wr2 > 0 ? 80 + 300 * (wr2 * 2 % 1) : -300 + 260 * wr1) : 300, pk ? (wr2 > 0.5 ? 40 : -50) : 150, 1, 0.7, () => { P(rr(-8, -150, 16, 150, 6), '#1A120C', '#C9962E', 2); P(poly([-8, 0, 8, 0, 0, 22]), '#C9962E', null); }); });
      // a tiny frozen snake tied with rope beside the book
      snake(540, 1640, t, { s: 0.6, frost: 1, rim: SN.ice2 }); rope([[420, 1640], [540, 1610], [660, 1640]], '#8A6A3A', 6); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1300 });
  bigText('WHILE IT\'S COLD', W / 2, 250, 96, SN.ice, kw('n8', 'cold', 0.1, 0.4));
  bigText('SET THE RULE', W / 2, 365, 104, SN.gold, kr);
};
DRAW.sc10 = (t, d) => { // Which snake did you think was dead? One word... in the comments.
  const u = lt('n9'); const k1 = kw('n9', 'which', 0.1, 0.4), kc = kw('n9', 'comments', 0.2, 0.5), ko = kw('n9', 'one', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => winterSky(t, { mx: 820, my: 260, mr: 60, seed: 61 }) },
    { z: 0.2, draw: () => mountains(1300, 300, '#06122A', 8.2, 0.7) },
    { z: 0.5, draw: () => { // block of ice with the coiled snake inside
      withT(540, 1400, 1, 0, () => { glow(0, -60, 600, SN.ice2, 0.18); const blk = new Path2D(); blk.moveTo(-330, 200); blk.lineTo(-360, -240); blk.lineTo(-120, -330); blk.lineTo(300, -300); blk.lineTo(360, -60); blk.lineTo(320, 210); blk.closePath();
        ctx.save(); ctx.clip(blk); fullFill('rgba(120,190,220,0.18)'); snake(0, 60, t, { s: 0.9, frost: 0.7, rim: SN.ice2 }); ctx.restore();
        P(blk, 'rgba(190,230,250,0.16)', 'rgba(220,245,255,0.7)', 5); alpha(0.5, () => { line(-300, -200, -120, -290, '#fff', 4); line(240, -260, 320, -80, '#fff', 3); }); }); } },
    { z: 1.0, draw: () => snowFall(t, 80, 17, 0.8) },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, cy: 1300 });
  bigText('WHICH SNAKE', W / 2, 260, 104, '#FFFFFF', k1); bigText('WAS "DEAD"?', W / 2, 375, 104, SN.ice, k1);
  if (ko > 0) withT(760, 780, 1.4 * back(ko), 0, () => alpha(ko, () => { const b = new Path2D(); b.roundRect(-160, -70, 320, 130, 36); b.moveTo(-60, 58); b.lineTo(-90, 110); b.lineTo(-10, 58); P(b, 'rgba(10,14,24,0.9)', SN.gold, 5); txt('ONE WORD', 0, -4, 52, SN.gold, 'Oswald', 700); }));
};
DRAW.sc11 = (t, d) => { // Mind the warm days. Follow Awazzzz. + end card
  const kt = kw('n10', 'warm', 0.15, 0.5); const endK = easeOut(seg(GT, TOTAL - 2.25, TOTAL - 1.85));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#030A18', '#1A2238')); glow(540, 1150, 900, '#E58A4E', 0.25 + 0.2 * kt); starsT(t, 100, 800, 71); moon(260, 320, 60, t); } },
    { z: 0.15, draw: () => { glow(540, 1140, 400, SN.amber, 0.2 * kt); mountains(1180, 240, '#071428', 9.3, 0.7, 'rgba(255,190,120,0.35)'); } },
    { z: 0.4, draw: () => { mountains(1520, 200, '#030812', 4.4, 0.5, 'rgba(190,220,255,0.35)'); } },
    { z: 0.6, draw: () => { P(ell(540, 1780, 600, 140), grad(1660, 1920, '#9FC4DD', '#1A2A3A'), null); snake(540, 1740, t, { s: 0.95, frost: 1, rim: SN.ice2 }); } },
    { z: 1.0, draw: () => snowFall(t, 90, 29, 0.8) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, cy: 1300 });
  if (endK < 1) { bigText('MIND THE', W / 2, 260, 100, '#FFFFFF', kt * (1 - endK)); bigText('WARM DAYS', W / 2, 380, 120, SN.amber, kt * (1 - endK)); }
  if (endK > 0) { ctx.fillStyle = `rgba(2,3,8,${0.66 * endK})`; ctx.fillRect(0, 0, W, H);
    const k = endK, tt = GT - (TOTAL - 2.25); const Lg = document.getElementById('logo');
    withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
    bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(tt, 0.1, 0.4));
    bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(tt, 0.3, 0.6), 'Oswald', 700);
    alpha(seg(tt, 0.5, 0.8), () => txt('Rumi · Machiavelli · one idea a day', W / 2, 1080, 46, M.parch, 'CrimsonText', 600));
    const pulse = 1 + 0.04 * Math.sin(tt * 6); withT(W / 2, 1210, back(seg(tt, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); }); }
};

function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1 && s.id !== 'sc1') { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 2.25) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 2;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#020812', '#0A2238')); glow(540, 1100, 800, '#2A6A8A', 0.3); glow(1000, 1500, 600, SN.amber, 0.25); } },
    { z: 0.15, draw: () => mountains(1000, 280, '#06122A', 2.2, 0.7) },
    { z: 0.4, draw: () => { P(ell(540, 1330, 540, 130), grad(1220, 1460, '#C9E4F2', '#5E8AA8'), null); } },
    { z: 0.6, draw: () => { snake(540, 1300, t, { s: 1.6, frost: 0.85, eye: 1, rim: SN.ice2 }); } },
    { z: 1.0, draw: () => snowFall(t, 80, 3, 0.8) },
  ], { zoom: 1, px: 0, cy: 1200 });
  glow(W / 2, 330, 640, '#000', 0.6);
  withT(W / 2, 110, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText('NOT DEAD.', W / 2, 300, 150, '#FFFFFF', 1);
  bigText('…just frozen', W / 2, 460, 96, SN.ice, 1, 'CrimsonText', 700);
  bigText('Rumi · Masnavi, Book III', W / 2, 1760, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
