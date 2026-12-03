/* 2026-12-03 FLAGSHIP: "The Stampede's Free Seat: Why Is It Called Scotsman's Hill?" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: a night 3D view from Scotsman's Hill (OSM node 4365625291) across the Elbow River to Stampede Park,
 * the Saddledome and the downtown towers (real footprints/heights from motion/geo/calgary_base.json), drawn fireworks (illustration).
 * Borrowed: Data Explainer stamps/counter (1912, ~12,000, c. 1894, 1881), Civic Analyst document cards (Fraser's Hill, Scotsman's Grandstand),
 * a cross-section cutaway (glacial lake draining, quarry at the foot), a top-down map dive with the real Ramsay boundary.
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-03-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }
               : { hookY: 330, hook: 132, stampY: 400, chip: 50, src: [60, 1462], fov: 64 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-10 = L0-L10, 11 = Q, 12 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.4, 6.6, 6.4, 4.4, 10.6, 7.6, 4.8, 7.2, 7.4, 8.6, 6.8, 1.8, 3.2];
const LINES = {
 L0: "This hill is the Stampede's free seat.",
 L1: "It's Scotsman's Hill, in Ramsay, on the east side of the Elbow River, looking across at Stampede Park.",
 L2: 'From the earliest days of the Stampede, people used it as a free place to watch the events and the fireworks.',
 L3: 'The early grandstand faced in a way that gave the hill an excellent view.',
 L4: 'But the hill is far older than the Stampede. Its steep river bank and the valley behind it are believed to have formed about twelve thousand years ago, when glacial Lake Calgary drained.',
 L5: "At its foot, a sandstone quarry opened around eighteen ninety-four. Its stone went into some of Calgary's historic sandstone buildings.",
 L6: "So why Scotsman's Hill? Nobody knows for sure. There are two stories.",
 L7: "Story one. In frontier days, it was called Fraser's Hill, after landowner Angus Fraser, who was born in Scotland.",
 L8: "From eighteen eighty-one, Fraser homesteaded land that took in the north end of the hill. He may be the Scot it's named for.",
 L9: "Story two. The hill was also nicknamed the Scotsman's Grandstand. It may be named for the economical folks who watched the Stampede without paying.",
 L10: "Today, it's still a popular spot to watch the Stampede fireworks, with some of the best skyline views in the city.",
 Q: 'Fraser, or free seats?',
 C: 'Which story do you believe? Drop your thoughts below.',
};
const IDX = { Q: 11, C: 12 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','Q','C'],
                short: ['L0','L1','L2','L6','L7','L8','L9','L10','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L3', 'L4'].includes(ORDER[i + 1]) ? .7 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RIVER = '#5fb3ff', SAND = '#d9b27c', GRASS = '#7fd08a';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const HC = 'Sources: Heritage Calgary (Ramsay Historical Context Report, 2013; Ramsay Walking Tour)';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#33445e', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const HILL = M.geo.xy(51.0365, -114.04762);           // Scotsman's Hill, OSM node 4365625291 (x 1699, y -907)
const LM = n => (window.GEO.landmarks[n] || {}).xy || [0, 0];
const SPK = () => LM('Stampede Park'), DOME = () => LM('Scotiabank Saddledome'), TOWER = () => LM('Calgary Tower');
const commItem = n => window.GEO.communities.items.find(it => it.name === n);
const RV = name => (M.geo.river(name) || { lines: [] }).lines;

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, dy = 0) => M.source(c, s, L.src[0], L.src[1] - dy, { size: 20, maxW: WIDE ? 1500 : 860 });
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const north = c => { const nx = WIDE ? W - 90 : 110, ny = WIDE ? 170 : 1190; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) { const oo = Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o); if (!WIDE) oo.size = Math.max(48, oo.size); M.chip(c, s, o.x ?? CX, y, oo); } };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 96 : 110);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.86)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 78 : 1500, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 780, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1300 : 860, t0: -0.12, every: .09, highlight: hl }); }
const lbl = (w, p, s, k, o = {}) => { if (k <= 0) return; w.at([p[0], p[1], o.z || 0], (ctx, sp) => s.split('\n').forEach((ln, i) => M.text(ctx, ln, sp.x, sp.y + i * (o.size || 44) * 1.08, { size: o.size || (WIDE ? 44 : 50), weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, k), shadow: false, color: o.color || '#fff' }))); };

// ---------- fireworks (illustration): bursts drawn in screen space at a projected world point ----------
const FWC = ['#ffd166', '#ff6b6b', '#7bdff2', '#f7931e', '#ffffff', '#c77dff', '#7fd08a'];
function burst(ctx, x, y, age, col, r0, seed) { if (age < 0 || age > 2.2) return; const rnd = M.rng(seed), n = 46, rr = r0 * M.ease.outCubic(Math.min(1, age / 1.1));
  const fade = CL(1 - (age - .6) / 1.6); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (age < .25) { ctx.globalAlpha = 1 - age / .25; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r0 * .18, 0, 7); ctx.fill(); }
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd() * .1, k = .75 + rnd() * .35, px = x + Math.cos(a) * rr * k, py = y + Math.sin(a) * rr * k + age * age * r0 * .12;
    ctx.globalAlpha = fade * (.6 + rnd() * .4); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, Math.max(1.5, r0 * .022), 0, 7); ctx.fill();
    ctx.globalAlpha = fade * .35; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, r0 * .01); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * rr * k * .55, y + Math.sin(a) * rr * k * .55); ctx.lineTo(px, py); ctx.stroke(); }
  ctx.restore(); }
// schedule: [t0, dx, dz, colour index] repeating every `period` s
function fireworks(w, t, o = {}) { const base = o.at || [M.lerp(SPK()[0], TOWER()[0], WIDE ? .1 : .3), M.lerp(SPK()[1], TOWER()[1], WIDE ? .1 : .3)], per = o.period || 2.6, list = o.list || [[0.15, -80, 150, 0], [0.9, 220, 190, 2], [1.6, -260, 170, 1], [2.1, 60, 220, 3]];
  list.forEach(([t0, dx, dz, ci], j) => { const age = ((t - t0) % per + per) % per; if (t < t0 && !o.pre) return;
    w.at([base[0] + dx, base[1] + dx * .3, dz * (WIDE ? 1 : .8)], (ctx, sp) => burst(ctx, sp.x, sp.y, age, FWC[(ci + Math.floor((t - t0) / per)) % FWC.length], Math.min(WIDE ? 230 : 250, sp.k * (WIDE ? 90 : 110) * (o.scale || 1)), 7 + j * 13 + Math.floor((t - t0) / per))); }); }

// ---------- the 3D night view from the hill (MAP-B) ----------
function hillView(c, t, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 3000, far: 14000, max: .55, color: '#0d1830' } });
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050a16'); g.addColorStop(.55, '#132a4f'); g.addColorStop(1, '#0b1f3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  M.geo.addBase(w, { colors: COLS, riverW: 70, lrt: false, communities: false, windows: '#ffd98a', windowAlpha: .8, buildingColor: '#2b3b55', roofColor: '#3a4d6b' });
  if (o.sight) { const s = SPK(); w.line([[HILL[0] - 40, HILL[1] + 30], [M.lerp(HILL[0] - 40, s[0], o.sight), M.lerp(HILL[1] + 30, s[1] + 120, o.sight)]], { wm: 14, color: GOLD, order: 9, alpha: .95, minPx: 4, dash: [18, 12] }); }
  if (o.fw !== false) fireworks(w, t, o.fwo || {});
  if (o.labels) { lbl(w, DOME(), 'SADDLEDOME', o.labels, { z: 70, size: WIDE ? 34 : 38, color: '#ffe9b8' }); lbl(w, [SPK()[0] - 40, SPK()[1] - 140], 'STAMPEDE PARK', o.labels, { size: WIDE ? 34 : 38, color: '#ffe9b8' }); }
  const p = o.p ?? 0, h = (o.h ?? 55) + 30, back = o.back ?? 260;
  // camera stands on the hill crest, looking west-north-west across the Elbow to Stampede Park and downtown
  const dir = [TOWER()[0] - HILL[0], TOWER()[1] - HILL[1]], len = Math.hypot(dir[0], dir[1]), u = [dir[0] / len, dir[1] / len];
  const fwd = M.lerp(0, o.push ?? 380, p), pos = [HILL[0] - u[0] * (back - fwd), HILL[1] - u[1] * (back - fwd), h];
  const look = [HILL[0] + u[0] * 1300 + (o.lookDx || 0), HILL[1] + u[1] * 1300 + (o.lookDy || 0), o.lookZ ?? 120];
  w.render(c, cam({ pos, look }));
  if (o.crowd) crowd(c, t, o.crowd);
}
function crowd(c, t, k) { // small silhouetted figures on the slope in the foreground (illustration), no faces
  const rnd = M.rng(5), n = 60; c.save();
  for (let i = 0; i < n; i++) { const a = CL(k * 1.4 - i / n * .9); if (a <= 0) continue; const x = rnd() * W, y = H * (WIDE ? .86 : .74) + rnd() * H * (WIDE ? .12 : .08), s = (WIDE ? 14 : 18) * (.7 + (y / H - .7) * 2.4);
    c.globalAlpha = a; c.fillStyle = '#04070f'; c.beginPath(); c.arc(x, y - s * 1.9, s * .55, 0, 7); c.fill(); M.rr(c, x - s * .7, y - s * 1.4, s * 1.4, s * 1.8, s * .5); c.fill(); }
  c.restore(); }

// ---------- top-down night map (MAP-A) ----------
function map(c, cm, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 20000, far: 240000, max: .45, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: o.buildings ?? false, colors: COLS, riverW: 60, lrt: false, communities: false, windows: false });
  RV('Elbow River').forEach(l => w.line(l, { wm: 60, color: RIVER, order: 4, alpha: o.elbow ?? .7, minPx: 2.5 }));
  RV('Bow River').forEach(l => w.line(l, { wm: 80, color: RIVER, order: 4, alpha: .45, minPx: 2 }));
  const ram = commItem('RAMSAY'); if (ram && o.ramsay) ram.polys.forEach(p => w.area(p[0], { fill: GOLD, alpha: .22 * o.ramsay, order: 5, stroke: GOLD, strokeAlpha: .95 * o.ramsay, sw: 4 }));
  if (o.ramsay) lbl(w, [2250, -1350], 'RAMSAY', o.ramsay, { size: WIDE ? 46 : 52, color: '#ffe9b8' });
  if (o.labels) { lbl(w, [SPK()[0] - 150, SPK()[1] - 260], 'STAMPEDE\nPARK', o.labels, { size: WIDE ? 38 : 42 }); lbl(w, [1000, -1700], 'ELBOW\nRIVER', o.labels, { size: WIDE ? 34 : 38, color: '#bfe3ff' }); }
  if (o.pin) { M.ping(w, [HILL[0], HILL[1], 0], o.t || 0, { color: GOLD, r: WIDE ? 90 : 110 });
    w.at([HILL[0], HILL[1], 0], (ctx, sp) => { const k = o.pin, y = sp.y - 60 * (1 - k); ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, y - 34, 22, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(sp.x - 16, y - 24); ctx.lineTo(sp.x, y); ctx.lineTo(sp.x + 16, y - 24); ctx.fill(); ctx.fillStyle = NAVY; ctx.beginPath(); ctx.arc(sp.x, y - 34, 8, 0, 7); ctx.fill(); ctx.restore();
      M.text(ctx, "SCOTSMAN'S HILL", sp.x + (WIDE ? 0 : 0), y - (WIDE ? 120 : 130), { size: WIDE ? 50 : 56, weight: 800, align: 'center', stroke: 8, strokeColor: '#06101f', shadow: false, alpha: Math.min(1, k * 2) }); }); }
  if (o.northArrow) w.at([HILL[0], HILL[1] + 120, 0], (ctx, sp) => { const k = o.northArrow; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = GOLD; ctx.fillStyle = GOLD; ctx.lineWidth = 10; const L2 = (WIDE ? 150 : 170) * k;
      ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x, sp.y - L2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sp.x - 22, sp.y - L2 + 10); ctx.lineTo(sp.x, sp.y - L2 - 26); ctx.lineTo(sp.x + 22, sp.y - L2 + 10); ctx.fill();
      M.text(ctx, 'NORTH END', sp.x + 30, sp.y - L2 - 10, { size: WIDE ? 36 : 42, weight: 800, base: 'middle', stroke: 7, strokeColor: '#06101f', shadow: false, color: '#ffe9b8' }); ctx.restore(); });
  w.render(c, cm);
}
const above = (p, h, back = .2) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1], 0] });

// ---------- cross-section (illustration, not to scale): grounds | river | steep bank | hill | valley ----------
function profile(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1d38'); g.addColorStop(1, '#1d3459'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const y0 = WIDE ? 820 : 1180, x0 = WIDE ? 120 : 40, x1 = WIDE ? 1800 : 1000, sx = (x1 - x0) / 100, top = WIDE ? 470 : 820;
  const P = [[0, y0], [26, y0], [30, y0 + 40], [36, y0 + 40], [40, y0], [44, top + 40], [52, top], [64, top + 10], [74, y0 - 40], [82, y0 - 20], [90, y0 - 120], [100, y0 - 140]];
  const pts = P.map(([u, y]) => [x0 + u * sx, y]);
  if (o.lake != null) { const ly = M.lerp(top - 70, y0 + 30, o.lake); c.save(); c.fillStyle = 'rgba(95,179,255,.55)'; c.fillRect(x0, ly, x1 - x0, H - ly); c.restore(); }
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); pts.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(x1, H); c.lineTo(x0, H); c.closePath();
  const gg = c.createLinearGradient(0, top, 0, H); gg.addColorStop(0, '#6f7a4c'); gg.addColorStop(.12, '#8c7a58'); gg.addColorStop(.4, SAND); gg.addColorStop(1, '#7a5f3e'); c.fillStyle = gg; c.fill();
  for (let i = 1; i < 6; i++) { c.strokeStyle = 'rgba(70,50,30,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, top + 120 + i * (WIDE ? 50 : 60)); c.lineTo(x1, top + 120 + i * (WIDE ? 50 : 60)); c.stroke(); }
  c.fillStyle = RIVER; c.fillRect(x0 + 30 * sx, y0 + 6, 6 * sx, 34);
  if (o.grandstand != null) { const gx = x0 + 6 * sx, gy = y0, k = o.grandstand; c.save(); c.translate(gx + 6 * sx, gy); const sk = M.lerp(-1, 1, k); c.scale(sk, 1);
      c.fillStyle = '#e9e2d0'; c.beginPath(); c.moveTo(-5 * sx, 0); c.lineTo(5 * sx, 0); c.lineTo(5 * sx, -150); c.lineTo(-5 * sx, -40); c.closePath(); c.fill(); c.fillStyle = '#b5651d'; c.fillRect(-5 * sx, -52, 10.5 * sx, 14); c.restore();
      M.text(c, 'GRANDSTAND', gx + 6 * sx, gy + 30, { size: WIDE ? 34 : 34, weight: 800, align: 'center', color: '#fff' }); }
  if (o.labels) { const a = o.labels; M.text(c, 'ELBOW RIVER', x0 + 33 * sx, y0 + 60, { size: WIDE ? 32 : 30, weight: 800, align: 'center', color: '#bfe3ff', alpha: a });
    M.text(c, 'STEEP BANK', x0 + 40 * sx, top + 120, { size: WIDE ? 32 : 30, weight: 800, align: 'right', color: '#fff', alpha: a, stroke: 6, strokeColor: '#06101f', shadow: false });
    M.text(c, "SCOTSMAN'S HILL", x0 + 56 * sx, top - 70, { size: WIDE ? 40 : 38, weight: 800, align: 'center', color: GOLD, alpha: a, stroke: 6, strokeColor: '#06101f', shadow: false });
    M.text(c, 'VALLEY', x0 + 78 * sx, y0 + 10, { size: WIDE ? 32 : 30, weight: 800, align: 'center', color: '#fff', alpha: a, stroke: 6, strokeColor: '#06101f', shadow: false }); }
  if (o.sight) { const ax = x0 + 52 * sx, ay = top - 10, bx = x0 + 10 * sx, by = y0 - 120; c.save(); c.setLineDash([18, 12]); c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.moveTo(ax, ay); c.lineTo(M.lerp(ax, bx, o.sight), M.lerp(ay, by, o.sight)); c.stroke(); c.restore();
    c.fillStyle = '#04070f'; [-30, 0, 30].forEach(d => { c.beginPath(); c.arc(ax + d, ay - 34, 11, 0, 7); c.fill(); M.rr(c, ax + d - 13, ay - 24, 26, 30, 8); c.fill(); }); }
  if (o.blocks != null) { const n = 9, bx = x0 + 41 * sx, by = y0 - 30, tx = x0 + (WIDE ? 10 : 12) * sx, ty = WIDE ? 380 : 700;
    // building outline (generic sandstone facade, illustration)
    const bw = WIDE ? 330 : 300, bh = WIDE ? 270 : 300; c.save(); c.globalAlpha = CL(o.blocks * 2); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.strokeRect(tx - bw / 2, ty - bh, bw, bh); c.restore();
    for (let i = 0; i < n; i++) { const k = CL(o.blocks * 1.5 - i * .06), r = Math.floor(i / 3), col = i % 3, ex = tx - bw / 2 + 10 + col * (bw / 3), ey = ty - (r + 1) * (bh / 3) + 6;
      const x = M.lerp(bx, ex, M.ease.inOutCubic(k)), y = M.lerp(by, ey, M.ease.inOutCubic(k)) - Math.sin(k * Math.PI) * 120; if (k <= 0) continue;
      c.fillStyle = SAND; c.strokeStyle = '#7a5f3e'; c.lineWidth = 3; c.fillRect(x, y, bw / 3 - 14, bh / 3 - 12); c.strokeRect(x, y, bw / 3 - 14, bh / 3 - 12); }
    if (o.blocks > .9) { c.fillStyle = 'rgba(7,13,24,.85)'; [0, 1, 2].forEach(i => { const ax = tx - bw / 2 + 32 + i * (bw / 3), ay = ty - bh + 30; c.beginPath(); c.moveTo(ax, ay + 60); c.lineTo(ax, ay + 20); c.arc(ax + 22, ay + 20, 22, Math.PI, 0); c.lineTo(ax + 44, ay + 60); c.closePath(); c.fill(); }); } }
  note(c, 'illustration, not to scale');
}

function card(c, t, d, o) { // a document card
  const cw = WIDE ? 1000 : 900, ch = o.h || (WIDE ? 520 : 600), x = (WIDE ? W * .5 : CX) - cw / 2, y = o.y || (WIDE ? 330 : 560), k = ease(t, .1, .6, 'outCubic');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = o.bg || '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = o.edge || GOLD; c.stroke();
  (o.lines || []).forEach((ln, i) => { const a = ease(t, .4 + i * .35, .8 + i * .35); M.text(c, ln.s, x + cw / 2, y + ln.y, { size: ln.size, weight: ln.w || 800, align: 'center', color: ln.col || '#111a26', shadow: false, alpha: a, maxW: cw - 70 }); });
  c.restore(); }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = THUMB ? .55 : ease(t, 0, d + .4, 'outCubic');
    hillView(c, THUMB ? 1.35 : t, { p, push: 200, h: M.lerp(70, 55, p), fwo: { list: [[-0.3, -80, 150, 0], [0.35, 240, 200, 2], [1.1, -250, 170, 1], [1.8, 60, 230, 3]], pre: true } });
    if (THUMB) return;
    headline(c, t, "This hill is the Stampede's free seat", ['free', 'seat']);
    note(c, 'fireworks: illustration'); src(c, MAPC); },
  L1: (c, t, d) => { const p = ease(t, 0, d * .8, 'inOutCubic');
    map(c, above([M.lerp(HILL[0], 1500, p), M.lerp(HILL[1], -950, p)], M.lerp(1800, WIDE ? 5200 : 6200, p), .15), { ramsay: ease(t, d * .25, d * .5), labels: ease(t, d * .45, d * .7), pin: ease(t, .2, .7, 'outBack'), t, buildings: true });
    band(c, WIDE ? 20 : 220, WIDE ? 280 : 560, .6);
    chip(c, 'RAMSAY', WIDE ? 110 : 330, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'EAST OF THE ELBOW', WIDE ? 200 : 440, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    north(c); src(c, MAPC); },
  L2: (c, t, d) => { hillView(c, t, { p: ease(t, 0, d, 'inOutSine'), push: 200, back: 120, h: 50, sight: ease(t, .3, d * .5), labels: ease(t, .4, .9) });
    band(c, WIDE ? 20 : 220, WIDE ? 420 : 820, .6);
    stamp(c, '1912', t, .2, CX, WIDE ? 120 : 400, WIDE ? 84 : 100);
    chip(c, 'FIRST STAMPEDE', WIDE ? 225 : 530, ease(t, .5, .85, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'FREE VIEW', WIDE ? 310 : 630, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'EVENTS + FIREWORKS', WIDE ? 390 : 725, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    note(c, 'fireworks: illustration'); src(c, MAPC + ' · ' + HC + ' · Parks Canada'); },
  L3: (c, t, d) => { profile(c, t, { grandstand: ease(t, .3, d * .55, 'inOutBack'), labels: ease(t, 0, .4), sight: ease(t, d * .55, d * .9) });
    band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .55);
    chip(c, 'EARLY GRANDSTAND', WIDE ? 110 : 340, ease(t, .2, .55, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'AN EXCELLENT VIEW', WIDE ? 205 : 450, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    src(c, HC); },
  L4: (c, t, d) => { const drain = ease(t, d * .3, d * .85, 'inOutSine');
    profile(c, t, { lake: drain, labels: ease(t, d * .75, d * .95) });
    band(c, WIDE ? 20 : 220, WIDE ? 400 : 740, .6);
    M.counter(c, 12000, ease(t, d * .15, d * .5, 'outCubic'), CX, WIDE ? 60 : 270, { size: WIDE ? 150 : 160, color: '#bfe3ff', prefix: '~', slam: true, decimals: 0 });
    M.text(c, 'YEARS AGO', CX, WIDE ? 230 : 455, { size: WIDE ? 62 : 70, weight: 800, align: 'center', alpha: ease(t, d * .3, d * .45) });
    chip(c, 'BELIEVED FORMED AS', WIDE ? 315 : 575, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 44 });
    chip(c, 'GLACIAL LAKE CALGARY DRAINED', WIDE ? 380 : 665, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: RIVER, color: NAVY, size: WIDE ? 40 : 44 });
    src(c, HC); },
  L5: (c, t, d) => { profile(c, t, { blocks: ease(t, d * .2, d * .85, 'linear'), labels: .6 });
    band(c, WIDE ? 20 : 220, WIDE ? 320 : 640, .6);
    stamp(c, 'c. 1894', t, .2, CX, WIDE ? 120 : 400, WIDE ? 84 : 100, SAND);
    chip(c, 'SANDSTONE QUARRY AT ITS FOOT', WIDE ? 225 : 530, ease(t, .5, .85, 'outBack'), { bg: SAND, color: NAVY, size: WIDE ? 42 : 44 });
    chip(c, "SOME OF CALGARY'S SANDSTONE BUILDINGS", WIDE ? 300 : 625, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 40 });
    src(c, HC + ' · Heritage Inspires YYC'); },
  L6: (c, t, d) => { navyBg(c);
    const q = ease(t, 0, .5, 'outBack'); c.save(); c.globalAlpha = .18 * q; M.text(c, '?', CX, WIDE ? 40 : 260, { size: WIDE ? 900 : 1000, weight: 900, align: 'center', color: GOLD }); c.restore();
    M.kinetic(c, "Scotsman's Hill?", t, CX, WIDE ? 215 : 400, { size: WIDE ? 130 : 120, maxW: WIDE ? 1500 : 860, every: .08, highlight: ['Hill?'] });
    chip(c, 'NOBODY KNOWS FOR SURE', WIDE ? 430 : 700, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    const cy = WIDE ? 600 : 900; [['STORY 1', -1], ['STORY 2', 1]].forEach(([s, sgn], i) => { const k = ease(t, d * .6 + i * .2, d * .6 + i * .2 + .45, 'outBack'); if (k <= 0) return;
      const cw = WIDE ? 460 : 400, ch = WIDE ? 220 : 240, x = CX + sgn * (WIDE ? 300 : 225) - cw / 2 + (1 - k) * sgn * 300; c.save(); c.globalAlpha = Math.min(1, k); M.rr(c, x, cy, cw, ch, 24); c.fillStyle = i ? 'rgba(127,208,138,.15)' : 'rgba(242,182,50,.15)'; c.fill(); c.lineWidth = 6; c.strokeStyle = i ? GRASS : GOLD; c.stroke();
        M.text(c, s, x + cw / 2, cy + ch / 2 - (WIDE ? 40 : 44), { size: WIDE ? 76 : 80, weight: 900, align: 'center', color: '#fff' }); c.restore(); });
    src(c, HC); },
  L7: (c, t, d) => { map(c, above(HILL, 2600, .15), { ramsay: .5, pin: 1, t, buildings: true }); c.fillStyle = 'rgba(7,13,24,.6)'; c.fillRect(0, 0, W, H);
    chip(c, 'STORY 1', WIDE ? 150 : 400, ease(t, .1, .45, 'outBack'), { bg: GOLD, color: NAVY });
    card(c, t, d, { y: WIDE ? 260 : 520, h: WIDE ? 560 : 640, lines: [ { s: "FRASER'S HILL", y: WIDE ? 150 : 170, size: WIDE ? 110 : 104 }, { s: 'Angus Fraser', y: WIDE ? 300 : 330, size: WIDE ? 72 : 72, col: '#b5651d' },
      { s: 'frontier landowner', y: WIDE ? 400 : 450, size: WIDE ? 48 : 50, w: 700, col: '#3b4656' }, { s: 'born in Scotland', y: WIDE ? 470 : 530, size: WIDE ? 48 : 50, w: 700, col: '#3b4656' } ] });
    src(c, HC); },
  L8: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    map(c, above([HILL[0], HILL[1] + 150], M.lerp(3200, 2400, p), .15), { ramsay: .6, pin: 1, t, northArrow: ease(t, d * .25, d * .55), buildings: true });
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 720, .6);
    stamp(c, '1881', t, .2, CX, WIDE ? 120 : 400, WIDE ? 84 : 100);
    chip(c, 'HOMESTEAD: NORTH END OF THE HILL', WIDE ? 230 : 530, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 42 : 40 });
    chip(c, "MAY BE THE SCOT IT'S NAMED FOR", WIDE ? 315 : 630, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 42 : 42 });
    north(c); src(c, MAPC + ' · ' + HC); },
  L9: (c, t, d) => { hillView(c, t, { p: ease(t, 0, d, 'inOutSine'), push: 150, back: 60, h: 40, crowd: ease(t, .2, d * .5), labels: 0 });
    chip(c, 'STORY 2', WIDE ? 120 : 330, ease(t, .1, .45, 'outBack'), { bg: GRASS, color: NAVY });
    card(c, t, d, { y: WIDE ? 200 : 420, h: WIDE ? 290 : 330, bg: 'rgba(247,244,236,.96)', edge: GRASS, lines: [ { s: "SCOTSMAN'S", y: WIDE ? 100 : 110, size: WIDE ? 100 : 96 }, { s: 'GRANDSTAND', y: WIDE ? 200 : 215, size: WIDE ? 100 : 96, col: '#2f7d3a' } ] });
    M.text(c, 'nickname', CX, WIDE ? 515 : 770, { size: WIDE ? 40 : 44, weight: 700, align: 'center', color: '#e6ecf5', alpha: ease(t, .8, 1.2) });
    if (WIDE) chip(c, 'MAYBE NAMED FOR THOSE WHO WATCHED WITHOUT PAYING', 610, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: 40 });
    else { chip(c, 'MAYBE NAMED FOR THOSE', 860, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY }); chip(c, 'WHO WATCHED WITHOUT PAYING', 955, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY }); }
    note(c, 'figures, fireworks: illustration'); src(c, HC); },
  L10: (c, t, d) => { hillView(c, t, { p: ease(t, 0, d, 'inOutSine'), push: 300, back: 300, h: M.lerp(60, 90, ease(t, 0, d)), fwo: { period: 1.9, list: [[0, -80, 150, 0], [.3, 240, 200, 2], [.6, -250, 170, 1], [.9, 60, 230, 3], [1.2, 160, 130, 5], [1.5, -160, 250, 6]], pre: true, scale: 1.1 } });
    band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .55);
    chip(c, 'POPULAR FIREWORKS SPOT', WIDE ? 110 : 340, ease(t, .3, .65, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'SOME OF THE BEST SKYLINE VIEWS', WIDE ? 205 : 450, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 42 });
    note(c, 'fireworks: illustration'); src(c, MAPC + ' · Source: Daily Hive (2026)'); },
  Q: (c, t, d) => { hillView(c, t + 5, { p: .6, push: 300, back: 300, h: 80 }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .7);
    M.kinetic(c, 'Fraser, or free seats?', t, CX, WIDE ? 150 : 330, { size: WIDE ? 120 : 124, maxW: WIDE ? 1500 : 860, highlight: ['Fraser,', 'free'], every: .08 }); },
  C: (c, t, d) => { hillView(c, t + 7, { p: .6, push: 300, back: 300, h: 80 }); c.fillStyle = 'rgba(7,13,24,.9)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Fraser, or free seats? Which story do you believe?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Fraser,', 'free', 'seats?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .35 }, L1: { kind: 'whip', dur: .35 }, L2: { kind: 'dissolve', dur: .45 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'dissolve', dur: .4 },
  L5: { kind: 'wipe', dur: .4 }, L6: { kind: 'push', dur: .4 }, L7: { kind: 'zoom', dur: .4 }, L8: { kind: 'whip', dur: .35 }, L9: { kind: 'dissolve', dur: .45 },
  L10: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'THE STAMPEDE’S', 70, 120, { size: 110, weight: 900, color: '#fff' }); M.text(c, 'FREE SEAT', 70, 260, { size: 200, weight: 900, color: GOLD }); M.text(c, "SCOTSMAN'S HILL", 76, 500, { size: 90, weight: 900, color: '#fff' }); }
  else { band(c, 260, 1000, .74); M.text(c, 'THE STAMPEDE’S', CX, 330, { size: 110, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'FREE SEAT', CX, 470, { size: 190, weight: 900, align: 'center', color: GOLD, maxW: 920 }); M.text(c, "SCOTSMAN'S HILL", CX, 720, { size: 110, weight: 900, align: 'center', color: '#fff', maxW: 920 }); } }

function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 9 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));

window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: TR(id, i), draw: (c, t) => D[id](c, t, sc[i].sceneDur) })),
  letterbox: () => 0,
  overlay: (c, t, info) => {
    const last = info.index === ORDER.length - 1;
    if (THUMB) { thumbText(c); thumbBrand(c); return; }
    if (t > 3 && !last) originsHeader(c);
    if (!last) M.caption(c, capAt(t), W, H, WIDE ? {} : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: .35, sfx: 'pop', gain: -10 }, { t: .4, sfx: 'impact', gain: -16 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    const fwPops = (list, per, gain) => { for (let x = 0; x < d - .3; x += per) list.forEach(tt => { if (x + tt < d - .2) at(x + tt, 'pop', gain); }); };
    if (id === 'L0') { at(1.1, 'pop', -12); at(1.8, 'pop', -12); at(1.2, 'riser', -20, { dur: 1.1 }); }
    if (id === 'L1') { at(.2, 'ping', -12); at(d * .25, 'pop', -12); at(d * .5, 'pop', -12); }
    if (id === 'L2') { at(.2, 'stamp', -8); at(.5, 'pop', -12); at(d * .45, 'pop', -12); at(d * .6, 'pop', -12); fwPops([.15, .9, 1.6, 2.1], 2.6, -19); }
    if (id === 'L3') { at(.3, 'whoosh', -14); at(d * .6, 'pop', -12); }
    if (id === 'L4') { at(d * .15, 'ticks', -15, { dur: d * .35 }); at(d * .5, 'impact', -11); at(d * .3, 'wind', -18, { dur: d * .55 }); at(d * .55, 'pop', -12); }
    if (id === 'L5') { at(.2, 'stamp', -8); at(.5, 'pop', -12); for (let k = 0; k < 9; k++) at(d * .2 + k * d * .07, 'thud', -15); at(d * .55, 'pop', -12); }
    if (id === 'L6') { at(0, 'riser', -18, { dur: 1.2 }); at(d * .35, 'pop', -12); at(d * .6, 'whoosh', -13); at(d * .8, 'whoosh', -13); }
    if (id === 'L7' || id === 'L9') { at(.1, 'pop', -12); at(.4, 'whoosh', -14); }
    if (id === 'L9') { at(d * .5, 'pop', -12); fwPops([.15, .9, 1.6, 2.1], 2.6, -20); }
    if (id === 'L8') { at(.2, 'stamp', -8); at(d * .3, 'pop', -12); at(d * .6, 'pop', -12); }
    if (id === 'L10') { at(0, 'swell', -18, { dur: d }); fwPops([0, .3, .6, .9, 1.2, 1.5], 1.9, -16); at(.3, 'pop', -12); at(d * .5, 'pop', -12); at(1, 'impact', -18); }
    if (id === 'Q') { at(0, 'swell', -20, { dur: d }); fwPops([.15, .9, 1.6, 2.1], 2.6, -22); }
  });
  return cues; };
window.TOTAL = () => S.total;
