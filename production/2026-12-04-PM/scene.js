/* 2026-12-04 PM fun fact: "This giant rock came all the way from Jasper." (Big Rock, the Okotoks Erratic)
 * Lead identity Data Explainer (kinetic hook, counter slam, stamps, chips), borrowing a Storyteller drawn-landscape push-in (S0),
 * a Civic-style process cutaway (S2: rockslide onto a glacier) and a schematic route map (S0b, S3, labelled schematic).
 * Continuity anchor: one boulder shape (split down the middle) in S0, S1, S2, S3 (icon) and faded in S4.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-04-PM-big-rock-from-jasper.md, C1-C8, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 4.6, 3.4, 4.6, 3.6];
const S = M.script([
  { text: 'This giant rock came all the way from Jasper.', dur: DURS[0] },
  { text: 'Big Rock, near Okotoks, is about the size of a three-storey apartment building.', dur: DURS[1] },
  { text: 'In the last ice age, a rockslide dropped it onto a glacier.', dur: DURS[2] },
  { text: 'The ice carried it nearly four hundred kilometres, then left it on the prairie.', dur: DURS[3] },
  { text: 'Have you seen Big Rock? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.2;
const SRC = 'Sources: Government of Alberta · University of Calgary · CBC News · Wikipedia';
const SCHEM = 'Schematic map · route simplified';
const GOLD = M.house.gold, TEAL = '#2bb3a3', ICE = '#cfe9ff', ICE2 = '#7cc4ff', ROCK = '#b9a9ad', ROCK2 = '#8d7c86', STRAW = '#c9b26a';

// ---------- helpers ----------
function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function illus(c) { M.source(c, 'illustration', 60, 1460, { size: 20 }); }
// the boulder (end-on view, about twice as wide as tall), split down the middle; anchor = bottom centre, w = width in px
const RA = [[-.5, 0], [-.47, -.42], [-.36, -.78], [-.18, -.95], [-.03, -.9], [-.02, 0]];
const RB = [[.02, 0], [.03, -.86], [.2, -1], [.38, -.84], [.48, -.5], [.5, 0]];
function rock(c, x, y, w, o = {}) {
  const h = w * .5; c.save(); c.translate(x, y); c.globalAlpha *= o.alpha ?? 1;
  if (o.shadow !== false) { c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 4, w * .56, h * .09, 0, 0, 7); c.fill(); }
  [[RA, -1], [RB, 1]].forEach(([poly, side]) => {
    const g = c.createLinearGradient(-w / 2, -h, w / 2, 0); g.addColorStop(0, side < 0 ? '#d4c4c6' : '#c7b2b8'); g.addColorStop(1, side < 0 ? ROCK2 : '#7a6873');
    c.beginPath(); poly.forEach(([px, py], i) => { const X = px * w, Y = py * h; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(60,45,55,.55)'; c.lineWidth = Math.max(2, w * .006); c.stroke(); });
  // strata lines and a pink vein (quartzite)
  c.strokeStyle = 'rgba(255,220,230,.35)'; c.lineWidth = Math.max(2, w * .008);
  [[-.42, -.35, -.08, -.42], [-.4, -.6, -.1, -.66], [.08, -.4, .44, -.34], [.1, -.7, .36, -.72]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a * w, b * h); c.lineTo(d * w, e * h); c.stroke(); });
  if (o.snow) { c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(-.22 * w, -.9 * h, w * .14, h * .05, -.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(.22 * w, -.96 * h, w * .15, h * .05, .1, 0, 7); c.fill(); }
  c.restore();
}
function snowfall(c, t, n = 90, seed = 3) { const r = M.rng(seed); c.fillStyle = 'rgba(255,255,255,.8)';
  for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 60 + r() * 80, s = 2 + r() * 4, y = ((r() * H + t * sp) % H), x = x0 + Math.sin(t * .8 + i) * 18; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); } }
function prairieWinter(c, t) {
  const g = c.createLinearGradient(0, 0, 0, 1060); g.addColorStop(0, '#4f7fb3'); g.addColorStop(1, '#e8d9bf'); c.fillStyle = g; c.fillRect(0, 0, W, 1060);
  // faint Rockies on the horizon
  c.fillStyle = 'rgba(170,185,210,.75)'; c.beginPath(); c.moveTo(0, 1060); [[0, 990], [90, 950], [170, 985], [260, 930], [350, 975], [430, 945], [520, 990], [620, 955], [700, 985], [800, 940], [900, 980], [1000, 950], [1080, 975], [1080, 1060]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.7)'; [[260, 930], [430, 945], [800, 940], [90, 950]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 22, y + 16); c.lineTo(x, y); c.lineTo(x + 22, y + 16); c.closePath(); c.fill(); });
  const gg = c.createLinearGradient(0, 1050, 0, H); gg.addColorStop(0, '#d9d2c2'); gg.addColorStop(1, '#a89c80'); c.fillStyle = gg; c.fillRect(0, 1050, W, H - 1050);
  const r = M.rng(9); c.lineCap = 'round';
  for (let i = 0; i < 260; i++) { const x = r() * W, y = 1070 + Math.pow(r(), .8) * 840, h = 10 + (y - 1050) * .05, sw = M.noise(t * 1.2 + x * .01) * h * .4;
    c.strokeStyle = M.css(M.blend('#8a7434', STRAW, r()), .8); c.lineWidth = 2 + (y - 1050) * .003; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * .4, y - h * .6, x + sw, y - h); c.stroke(); }
}
// ---------- schematic map (equirectangular, cos(lat) 0.616), north up ----------
const P = (lat, lon) => [150 + (lon + 119.3) * .616 * 200, 650 + (53.4 - lat) * 200];
const JAS = P(52.87, -118.08), YYC = P(51.05, -114.07), OKO = P(50.73, -113.98), BIG = P(50.704, -114.149);
const FRONT = [[53.35, -117.6], [52.4, -116.5], [51.5, -115.3], [50.4, -114.5]].map(([a, b]) => P(a, b));
const ROUTE = [[52.87, -118.08], [53.15, -117.45], [52.3, -116.0], [51.5, -114.85], [50.704, -114.149]].map(([a, b]) => P(a, b));
function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
function along(pts, u) { let d = polyLen(pts) * Math.max(0, Math.min(1, u));
  for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= s) { const k = s ? d / s : 0; return [M.lerp(pts[i - 1][0], pts[i][0], k), M.lerp(pts[i - 1][1], pts[i][1], k)]; } d -= s; }
  return pts[pts.length - 1]; }
function partial(pts, u) { const out = [pts[0]], L = polyLen(pts) * Math.max(0, Math.min(1, u)); let d = 0;
  for (let i = 1; i < pts.length; i++) { const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(pts[i - 1][0], pts[i][0], k), M.lerp(pts[i - 1][1], pts[i][1], k)]); return out; } out.push(pts[i]); d += s; }
  return out; }
function stroke(c, pts, o) { if (pts.length < 2) return; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.stroke(); c.setLineDash([]); }
function pin(c, [x, y], label, k, o = {}) { if (k <= 0) return; const s = M.lerp(.4, 1, M.ease ? Math.min(1, k) : Math.min(1, k)); c.save(); c.globalAlpha = Math.min(1, k * 2);
  c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 16 * s, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = '#081428'; c.stroke();
  if (label) M.text(c, label, x + (o.dx ?? 0), y + (o.dy ?? -78), { size: o.size || 50, weight: 800, align: o.align || 'center', color: o.tc || '#fff' }); c.restore(); }
function baseMap(c, t) {
  navyBg(c, '#13304f', '#0a1a30');
  // land plate
  M.rr(c, 50, 620, 920, 650, 28); c.fillStyle = '#2e4560'; c.fill(); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.12)'; c.stroke();
  c.save(); M.rr(c, 50, 620, 920, 650, 28); c.clip();
  // prairie east of the mountain front
  c.fillStyle = '#5d6248'; c.beginPath(); c.moveTo(FRONT[0][0], 600); FRONT.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(FRONT[3][0], 1300); c.lineTo(1000, 1300); c.lineTo(1000, 600); c.closePath(); c.fill();
  // mountain band: rows of peaks west of the front
  const r = M.rng(21);
  for (let i = 0; i < 70; i++) { const u = r(), off = 16 + r() * 150, a = along(FRONT, u), x = a[0] - off * .82, y = a[1] - off * .57 + 24; if (x < 60) continue; const s = 18 + r() * 14;
    c.fillStyle = M.css(M.blend('#5a6f8c', '#7d8fa8', r()), .95); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(x - s * .3, y - s * .45); c.lineTo(x, y - s * .9); c.lineTo(x + s * .3, y - s * .45); c.closePath(); c.fill(); }
  c.restore();
  M.text(c, 'ROCKY MOUNTAINS', 90, 1150, { size: 44, weight: 800, color: '#e6eefa', alpha: .85 });
  M.text(c, 'PRAIRIE', 640, 820, { size: 44, weight: 800, color: '#f0e1b4', alpha: .85 });
  M.text(c, 'N ↑', 880, 640, { size: 36, weight: 700, color: '#fff' });
  M.source(c, SCHEM, 60, 1440, { size: 22 });
}
function rockIcon(c, [x, y], w = 70, o = {}) { rock(c, x, y + w * .18, w, o); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 the boulder on winter prairie, fast push-in, snow drifting; hook words from frame 0 (C1)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const k = THUMB ? .6 : M.seg(t, 0, SPLIT + .4, 'outCubic'), s = M.lerp(1.0, 1.32, k);
      c.save(); c.translate(W / 2, 1150); c.scale(s, s); c.translate(-W / 2, -1150); prairieWinter(c, t); rock(c, W / 2 - 20, 1230, 760, { snow: true }); c.restore();
      snowfall(c, t + 2);
      if (THUMB) return;
      dark(c, 150, 760, .62);
      M.kinetic(c, 'This rock came from Jasper', t, CX, 270, { t0: -.45, size: 132, maxW: 900, highlight: ['jasper'], every: .09 });
      illus(c);
  } },
  // S0b WHERE: schematic map, Jasper pin, dotted route draws to Big Rock near Okotoks / Calgary (C1, C3, M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      baseMap(c, t);
      pin(c, YYC, 'CALGARY', M.seg(t, .05, .35), { dy: -82, size: 44 });
      pin(c, JAS, 'JASPER', M.seg(t, .15, .45, 'outBack'), { color: ICE2, dy: -80, size: 56 });
      const u = M.seg(t, .3, Math.max(.9, sc[0].sceneDur - SPLIT - .2), 'inOutSine');
      stroke(c, partial(ROUTE, u), { color: GOLD, w: 10, dash: [4, 22] });
      if (u > .05) rockIcon(c, along(ROUTE, u), 64);
      pin(c, BIG, 'BIG ROCK', M.seg(t, .9, 1.2), { dy: 26, size: 44, color: GOLD });
      dark(c, 150, 520, .55);
      M.kinetic(c, 'This rock came from Jasper', t + 5, CX, 230, { size: 120, maxW: 900, highlight: ['jasper'] });
  } },
  // S1 HOW BIG: BIG ROCK stamp, about 16,500 tonnes, the rock beside a 3-storey apartment building of the same height (C2, C3, C4, C5)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c);
      stamp(c, [['BIG ROCK', 120, GOLD]], CX, 330, M.seg(t, .05, .35, 'outBack'), { rot: -.04 });
      chipIn(c, 'ABOUT', t, .5, 440, { size: 48, bg: '#ffffff', color: '#0b1f3a' });
      M.counter(c, 16500, M.seg(t, .55, 1.5), CX, 525, { size: 170, slam: true });                       // C4
      M.text(c, 'TONNES', CX, 705, { size: 72, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 1.3, 1.6) });
      // ground and comparison (same height): building 3 storeys
      const gy = 1230, rh = 220, bw = 280, gk = M.seg(t, sc[1].speech * .45, sc[1].speech * .45 + .8, 'outCubic');
      c.fillStyle = '#2a3f2c'; c.fillRect(0, gy, W, 14);
      rock(c, 320, gy, rh * 2, {});
      const bx = 650, bh = rh * gk; if (bh > 2) { c.fillStyle = '#c8cfd8'; c.fillRect(bx, gy - bh, bw, bh); c.fillStyle = '#6c7a8c'; c.fillRect(bx - 10, gy - bh - 14, bw + 20, 14);
        c.save(); c.beginPath(); c.rect(bx, gy - bh, bw, bh); c.clip(); for (let f = 0; f < 3; f++) for (let wi = 0; wi < 4; wi++) { c.fillStyle = '#ffd98a'; c.fillRect(bx + 20 + wi * 66, gy - rh + 18 + f * (rh / 3), 38, rh / 3 - 40); }
        c.fillStyle = '#3a4656'; c.fillRect(bx + bw / 2 - 26, gy - 70, 52, 70); c.restore(); }
      // same-height guide
      const gl = M.seg(t, sc[1].speech * .45 + .7, sc[1].speech * .45 + 1.1); if (gl > 0) { c.save(); c.globalAlpha = gl; c.setLineDash([16, 12]); c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); c.moveTo(70, gy - rh); c.lineTo(980, gy - rh); c.stroke(); c.restore(); }
      M.text(c, '3-STOREY', bx + bw / 2, gy - rh - 118, { size: 50, weight: 800, align: 'center', color: '#fff', alpha: gl });
      M.text(c, 'APARTMENT BUILDING', bx + bw / 2, gy - rh - 62, { size: 36, weight: 700, align: 'center', color: '#dfe7f2', alpha: gl });
      M.text(c, 'near Okotoks, south of Calgary', CX, 790, { size: 48, weight: 700, align: 'center', color: '#dfe7f2', alpha: M.seg(t, .4, .7) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 HOW: last ice age, a rockslide breaks off the valley wall and lands on the glacier (C6)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#355a86'); g.addColorStop(1, '#a9c3dd'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      // valley walls
      c.fillStyle = '#56657a'; c.beginPath(); c.moveTo(0, 520); c.lineTo(180, 600); c.lineTo(330, 820); c.lineTo(420, 1180); c.lineTo(0, 1500); c.closePath(); c.fill();
      c.fillStyle = '#4b596d'; c.beginPath(); c.moveTo(1080, 560); c.lineTo(880, 650); c.lineTo(760, 900); c.lineTo(700, 1180); c.lineTo(1080, 1500); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(0, 520); c.lineTo(180, 600); c.lineTo(120, 640); c.lineTo(0, 600); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(1080, 560); c.lineTo(880, 650); c.lineTo(960, 670); c.lineTo(1080, 640); c.closePath(); c.fill();
      // glacier filling the valley floor
      const gg = c.createLinearGradient(0, 1000, 0, H); gg.addColorStop(0, ICE); gg.addColorStop(1, '#9fd0f2'); c.fillStyle = gg;
      c.beginPath(); c.moveTo(420, 1180); c.lineTo(700, 1180); c.lineTo(1080, 1500); c.lineTo(1080, H); c.lineTo(0, H); c.lineTo(0, 1500); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(80,140,190,.45)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const y = 1230 + i * 90 + ((t * 20) % 90); c.beginPath(); c.moveTo(300 - i * 60, y); c.quadraticCurveTo(W / 2, y + 30, 820 + i * 60, y); c.stroke(); }
      // the slab breaks off the left wall (scar stays) and slides onto the ice
      const k0 = sc[2].speech * .5, fall = M.seg(t, k0 - .6, k0 + .5, 'inCubic'), land = M.seg(t, k0 + .5, k0 + .9, 'outCubic');
      c.fillStyle = '#3c4757'; c.beginPath(); c.moveTo(250, 690); c.lineTo(320, 760); c.lineTo(300, 860); c.lineTo(230, 800); c.closePath(); c.globalAlpha = fall > 0 ? 1 : 0; c.fill(); c.globalAlpha = 1;
      const x = M.lerp(285, 560, fall), y = M.lerp(840, 1330, fall) + Math.sin(fall * Math.PI) * -40;
      rock(c, x, y, M.lerp(160, 300, fall), { shadow: land > 0 });
      if (fall > .7) { const r = M.rng(4); for (let i = 0; i < 16; i++) { const a = r() * Math.PI, d = (fall - .7) * 3 * (60 + r() * 140); c.fillStyle = `rgba(230,225,220,${.6 * (1 - land)})`; c.beginPath(); c.arc(x + Math.cos(a) * d * 1.6, y - Math.sin(a) * d * .7, 14 + r() * 20, 0, 7); c.fill(); } }
      dark(c, 160, 560, .5);
      chipIn(c, 'LAST ICE AGE', t, .05, 260, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      if (t > k0 - .7) M.text(c, 'ROCKSLIDE', 80, 470, { size: 64, weight: 800, color: GOLD, alpha: M.seg(t, k0 - .7, k0 - .4) });
      M.text(c, 'GLACIER', 640, 1470, { size: 64, weight: 800, align: 'center', color: '#0b3a66', shadow: false, alpha: M.seg(t, .3, .6) });
      illus(c);
  } },
  // S3 HOW FAR: the ice carries the rock along the mountain front (nearly 400 km, estimate), melts, leaves it on the prairie (C7, C8, M1)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      baseMap(c, t);
      pin(c, YYC, 'CALGARY', 1, { dy: -82, size: 44 });
      pin(c, BIG, 'BIG ROCK', M.seg(t, sc[3].speech * .62 + .3, sc[3].speech * .62 + .6), { dy: 26, size: 44, color: GOLD });
      pin(c, JAS, 'JASPER', 1, { color: ICE2, dy: -80, size: 56 });
      const sp = sc[3].speech, u = M.seg(t, .2, sp * .62, 'inOutSine'), melt = M.seg(t, sp * .62, sp * .62 + 1.0, 'linear');
      const ice = partial(ROUTE, u);
      c.save(); c.globalAlpha = 1 - melt; stroke(c, ice, { color: 'rgba(207,233,255,.55)', w: 70 }); stroke(c, ice, { color: 'rgba(124,196,255,.9)', w: 26 }); c.restore();
      rockIcon(c, along(ROUTE, u), 78);
      dark(c, 150, 560, .6);
      const ck = M.seg(t, .3, sp * .62);
      M.text(c, 'NEARLY', CX, 205, { size: 56, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, .2, .4) });
      M.counter(c, 400, ck, CX, 265, { size: 150, suffix: ' km', slam: true });                       // C7
      M.evidence(c, 'estimate', CX, 440, { align: 'center', size: 48 });
      const lk = M.seg(t, sp * .62 + .6, sp * .62 + .9, 'outBack');
      stamp(c, [['LEFT ON THE PRAIRIE', 78, GOLD]], CX, 600, lk, { rot: -.03 });
      M.source(c, SRC, 60, 1440, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .3; rock(c, W / 2 - 20, 1700, 700, { snow: true }); c.restore();
      M.closer(c, 'Have you seen Big Rock? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S0b = SPLIT, S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, K0 = S2 + sc[2].speech * .5, MT = S3 + sc[3].speech * .62;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: S0b - .15, sfx: 'whoosh', gain: -11 }, { t: S0b + .2, sfx: 'pop', gain: -11 }, { t: S0b + .4, sfx: 'ticks', dur: .8, gain: -15 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'stamp', gain: -7 }, { t: S1 + .55, sfx: 'ticks', dur: .95, gain: -14 }, { t: S1 + 1.5, sfx: 'impact', gain: -8 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .1, sfx: 'pop', gain: -11 }, { t: K0 + .45, sfx: 'impact', gain: -5 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .3, sfx: 'ticks', dur: 1.6, gain: -15 }, { t: MT + .6, sfx: 'stamp', gain: -7 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
 ]; })();
