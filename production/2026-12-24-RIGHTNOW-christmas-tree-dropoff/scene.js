/* 2026-12-24 Calgary Right Now (kind 3, with a map): "Real tree this year? Sixteen free places to drop it off."
 * The City's 16 Christmas tree drop-off locations (calgary.ca/waste/residential/christmas-tree-composting.html), placed by build_data.py -> sites.js
 * (positions from the City's own drop-off map; names + coordinates only). Lead identity Data Explainer + Civic real map (north up) + drawn tree, carts, compost.
 * Full frame edge to edge, nothing boxed. Every on-screen word and figure: packages/2026-12-24-RIGHTNOW-christmas-tree-dropoff.md (audited).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=$(cat durs_param.txt) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.6, 3.4, 4.0, 3.4, 2.2, 3.2];
const LINES = [
  'Real tree this year, Calgary? There are sixteen free places to drop it off.',
  'They open on Boxing Day, and stay open until January thirty-first.',
  "The catch: strip off the lights, ornaments and stand, and don't bag it.",
  'Or cut it up to fit your green cart. Never the black cart.',
  'Either way, your tree becomes compost.',
  'Drop-off or green cart? Drop your thoughts below.',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .15, tail: 1.4 });
const sc = S.scenes, G = window.GEO;
const GOLD = '#ffc233', ICE = '#45d3ff', CORAL = '#ff5a5f', MINT = '#6ee7a8', INK = '#06101f', PINE = '#1f5b45', PINE2 = '#17483a';
const MAPSRC = 'Sites: City of Calgary, Christmas tree composting program and drop-off map · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const CITYSRC = 'Source: City of Calgary, Christmas tree composting program (calgary.ca/christmastree)';
let P = null, SL = [];
window.PRELOAD = () => new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'sites.js'; s.onload = async () => { build(); for (const w of [500, 700, 800, 900]) await document.fonts.load(w + ' 40px "Fira Sans"'); res(); }; s.onerror = rej; document.head.appendChild(s); });
function build() {
  P = {}; const bd = new Path2D(); (G.boundary[0] || []).forEach(r => { r.forEach(([x, y], i) => i ? bd.lineTo(x, -y) : bd.moveTo(x, -y)); bd.closePath(); }); P.bd = bd;
  const rv = new Path2D(); G.rivers.filter(r => /Bow|Elbow/.test(r.name)).forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rv.lineTo(x, -y) : rv.moveTo(x, -y)))); P.rv = rv;
  const wt = new Path2D(); G.water.forEach(w => w.polys.forEach(p => p.forEach(r => { r.forEach(([x, y], i) => i ? wt.lineTo(x, -y) : wt.moveTo(x, -y)); wt.closePath(); }))); P.wt = wt;
  const rd = new Path2D(); G.roads.forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rd.lineTo(x, -y) : rd.moveTo(x, -y)))); P.rd = rd;
  const pk = new Path2D(); G.parks.forEach(p => (p.polys || []).forEach(q => q.forEach(r => { r.forEach(([x, y], i) => i ? pk.lineTo(x, -y) : pk.moveTo(x, -y)); pk.closePath(); }))); P.pk = pk;
  SL = window.SITES.slice().sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
}
let CAM = { x: 0, y: -1900, z: .04, sy: 1000 };
const sp = (x, y) => [(x - CAM.x) * CAM.z + CX + 20, (CAM.y - y) * CAM.z + CAM.sy];
const zoomTo = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)), sy: M.lerp(a.sy, b.sy, p) });
const CITY = { x: -300, y: -1900, z: .0405, sy: 1020 }, CITY2 = { x: -200, y: -1700, z: .0455, sy: 1010 };
/** o.split: 0..1 colour the 3 landfill/Eco Centres ice blue; o.shown: lit count; o.dim */
function map(c, t, o = {}) {
  const z = CAM.z, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1a31'); g.addColorStop(1, '#0d2442'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + 20, CAM.sy); c.scale(z, z); c.translate(-CAM.x, CAM.y); c.lineCap = 'round'; c.lineJoin = 'round';
  const px = n => n / z;
  c.fillStyle = '#132d52'; c.fill(P.bd, 'evenodd'); c.fillStyle = 'rgba(40,90,80,.35)'; c.fill(P.pk, 'evenodd');
  c.strokeStyle = 'rgba(160,195,235,.5)'; c.lineWidth = px(2.5); c.stroke(P.bd);
  c.fillStyle = '#0a3350'; c.fill(P.wt, 'evenodd'); c.strokeStyle = '#0e4468'; c.lineWidth = Math.max(px(5), 90); c.stroke(P.rv);
  c.strokeStyle = 'rgba(120,150,195,.45)'; c.lineWidth = px(2.2); c.stroke(P.rd);
  c.restore();
  const shown = o.shown ?? SL.length, split = o.split || 0;
  SL.forEach((h, i) => { const [x, y] = sp(h.x, h.y); if (i >= shown) return;
    const eco = h.k === 'eco', col = eco && split > 0 ? ICE : GOLD;
    const pop = o.popT != null ? M.seg(o.popT - i * (o.popEvery || 0), 0, .25, 'outBack') : 1; if (pop <= 0) return;
    const pulse = 1 + .18 * Math.sin(t * 5 + i), r = (o.r || 17) * pop * (eco && split > 0 ? M.lerp(1, 1.35, split) : 1);
    c.save(); c.globalAlpha = o.dim ?? 1;
    c.fillStyle = col; c.globalAlpha *= .28; c.beginPath(); c.arc(x, y, r * 2.4 * pulse, 0, 7); c.fill(); c.globalAlpha /= .28;
    // tiny tree glyph inside the pin
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = INK; c.beginPath(); c.moveTo(x, y - r * .62); c.lineTo(x - r * .5, y + r * .35); c.lineTo(x + r * .5, y + r * .35); c.fill(); c.fillRect(x - r * .1, y + r * .35, r * .2, r * .25);
    c.restore(); });
}
const shadeTop = (c, a = .85, h = 760) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(6,14,28,${a})`); g.addColorStop(.6, `rgba(6,14,28,${a * .72})`); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
const north = (c, y = 1200) => M.text(c, 'N ↑', 930, y, { size: 44, weight: 800, color: '#fff' });
const src = (c, a) => M.source(c, a, 40, 1500, { size: 22, maxW: 900 });
const chip = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .25, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y + (1 - k) * 24, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
const big = (c, s, t, t0, x, y, size, col) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; const q = M.lerp(1.5, 1, k); c.save(); c.translate(x, y); c.scale(q, q); M.text(c, s, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col || '#fff', alpha: Math.min(1, k * 2), stroke: 10, strokeColor: INK }); c.restore(); };

// ---------- drawn backdrop: a warm room at night, full bleed (window with snow, floor) ----------
function room(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a1f3d'); g.addColorStop(.62, '#3b2a45'); g.addColorStop(.63, '#4a3326'); g.addColorStop(1, '#2c1d15'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // big window (part of the wall, bleeding off the left edge; not a frame around the picture)
  c.fillStyle = '#0c1a36'; c.fillRect(-20, 260, 560, 820); c.save(); c.beginPath(); c.rect(-20, 260, 560, 820); c.clip(); M.weather(c, 'snow', t, W, H, { count: 70, speed: .9, wind: 30, seed: 11 }); c.restore();
  c.strokeStyle = '#5a4560'; c.lineWidth = 18; c.beginPath(); c.moveTo(260, 260); c.lineTo(260, 1080); c.moveTo(-20, 670); c.lineTo(540, 670); c.stroke();
  // floor boards
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let y = 1250; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // warm glow
  const r = c.createRadialGradient(o.gx ?? 700, o.gy ?? 1000, 50, o.gx ?? 700, o.gy ?? 1000, 900); r.addColorStop(0, 'rgba(255,190,110,.28)'); r.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H);
}
/** tree at (x, base y), scale s; o.dec 0..1 how much decoration remains; o.fly 0..1 decorations flying off; o.stand */
function tree(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 10, 300, 40, 0, 0, 7); c.fill();
  c.fillStyle = '#5b3a22'; c.fillRect(-28, -110, 56, 120);
  const standK = o.stand ?? 1; if (standK > 0) { c.save(); c.globalAlpha = standK; c.translate((1 - standK) * 260, (1 - standK) * 160); c.rotate((1 - standK) * .6); c.fillStyle = '#c0392b'; M.rr(c, -120, -60, 240, 70, 18); c.fill(); c.fillStyle = '#922b21'; c.fillRect(-120, -10, 240, 14); c.restore(); }
  const tiers = [[-110, 300, 300], [-330, 245, 290], [-540, 185, 270], [-730, 120, 230]];
  tiers.forEach(([ty, w, h], i) => { c.fillStyle = i % 2 ? PINE2 : PINE; c.beginPath(); c.moveTo(0, ty - h); c.lineTo(-w, ty); c.quadraticCurveTo(0, ty + 40, w, ty); c.closePath(); c.fill(); });
  const dec = o.dec ?? 1, fly = o.fly ?? 0;
  if (dec > 0 || fly > 0) {
    // light strings (gold dots along curves), ornaments, tinsel
    const R = M.rng(5);
    for (let k = 0; k < 4; k++) { const yy = -170 - k * 190, w = 250 - k * 55;
      for (let j = 0; j <= 9; j++) { const u = j / 9, lx = M.lerp(-w, w, u), ly = yy + 30 * Math.sin(u * Math.PI); const f = M.seg(fly, k * .08, k * .08 + .4, 'inQuad');
        c.globalAlpha = (1 - f) * (.6 + .4 * Math.sin(t * 6 + j + k)); c.fillStyle = '#ffd56b'; c.beginPath(); c.arc(lx - f * 500, ly - f * 300, 11, 0, 7); c.fill(); } }
    c.globalAlpha = 1;
    [[-150, -200, '#e74c3c'], [140, -260, '#3498db'], [-60, -420, '#f1c40f'], [110, -480, '#e74c3c'], [-120, -560, '#3498db'], [40, -650, '#e74c3c'], [200, -150, '#f1c40f'], [-220, -120, '#3498db']].forEach(([ox, oy, col], j) => {
      const f = M.seg(fly, .15 + j * .04, .55 + j * .04, 'inQuad'); if (f >= 1) return; const dx = (j % 2 ? 1 : -1) * f * 700, dy = -f * 500 + f * f * 900;
      c.save(); c.translate(ox + dx, oy + dy); c.rotate(f * 4); c.fillStyle = col; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(-11, -11, 10, 0, 7); c.fill(); c.fillStyle = '#ccc'; c.fillRect(-9, -44, 18, 12); c.restore(); });
    const ft = M.seg(fly, .3, .7); c.strokeStyle = 'rgba(220,230,255,.75)'; c.lineWidth = 7; c.globalAlpha = 1 - ft;
    for (let k = 0; k < 3; k++) { c.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, w = 230 - k * 60; const lx = M.lerp(w, -w, u) + ft * 400, ly = -260 - k * 190 + 26 * Math.sin(u * 9 + k); j ? c.lineTo(lx, ly - ft * 200) : c.moveTo(lx, ly - ft * 200); } c.stroke(); }
    c.globalAlpha = 1;
    // star
    const fs = M.seg(fly, .05, .45, 'inQuad'); if (fs < 1) { c.save(); c.translate(fs * -300, -860 - fs * 400); c.rotate(fs * 3); c.fillStyle = '#ffd56b'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 26 : 62; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.fill(); c.restore(); }
  }
  c.restore();
}
/** waste cart at (x, base y); col body, lid open 0..1 */
function cart(c, x, y, s, col, lid, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 8, 230, 30, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(-170, -560); c.lineTo(170, -560); c.lineTo(140, -20); c.lineTo(-140, -20); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 3; k++) c.fillRect(-120 + k * 90, -470, 50, 380);
  c.fillStyle = '#1c1c1c'; c.beginPath(); c.arc(-120, -10, 38, 0, 7); c.arc(120, -10, 38, 0, 7); c.fill();
  if (o.pieces) o.pieces(c);
  c.save(); c.translate(-190, -575); c.rotate(-lid * 1.9); c.fillStyle = o.lidCol || col; M.rr(c, 0, -26, 380, 46, 16); c.fill(); c.restore();
  c.restore();
}
function compost(c, x, y, s, k, t) {
  c.save(); c.translate(x, y); c.scale(s * k, s * k);
  c.fillStyle = '#4a2e1c'; c.beginPath(); c.moveTo(-340, 0); c.quadraticCurveTo(-180, -330, 0, -340); c.quadraticCurveTo(180, -330, 340, 0); c.closePath(); c.fill();
  const R = M.rng(9); for (let j = 0; j < 90; j++) { const a = R() * Math.PI, rr = R() * 300; const px = Math.cos(a) * rr, py = -Math.sin(a) * rr * .95; c.fillStyle = j % 3 ? '#6b4430' : '#2f5d3a'; c.beginPath(); c.arc(px, py, 6 + R() * 9, 0, 7); c.fill(); }
  c.fillStyle = MINT; for (let j = 0; j < 3; j++) { const sx = -90 + j * 90, h = 70 + 20 * Math.sin(t * 2 + j); c.beginPath(); c.moveTo(sx, -330); c.quadraticCurveTo(sx - 40, -330 - h, sx - 60, -330 - h * .6); c.quadraticCurveTo(sx - 10, -330 - h * .4, sx, -330); c.fill(); }
  c.restore();
}
function calPage(c, x, y, s, top, day, sub, col, k) {
  if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * M.lerp(1.4, 1, k), s * M.lerp(1.4, 1, k)); c.globalAlpha = Math.min(1, k * 2);
  c.fillStyle = 'rgba(0,0,0,.35)'; M.rr(c, -186, -206, 380, 430, 28); c.fill();
  c.fillStyle = '#fff'; M.rr(c, -190, -215, 380, 430, 28); c.fill(); c.fillStyle = col; M.rr(c, -190, -215, 380, 110, 28); c.fill(); c.fillRect(-190, -140, 380, 35);
  M.text(c, top, 0, -158, { size: 52, weight: 900, align: 'center', base: 'middle', color: '#fff' });
  M.text(c, day, 0, 30, { size: 170, weight: 900, align: 'center', base: 'middle', color: INK });
  if (sub) M.text(c, sub, 0, 165, { size: 40, weight: 800, align: 'center', base: 'middle', color: col });
  c.restore();
}
function clock(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 18; c.stroke();
  c.fillStyle = INK; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; c.beginPath(); c.arc(Math.sin(a) * 118, -Math.cos(a) * 118, 8, 0, 7); c.fill(); }
  c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 14; const a1 = t * 6, a2 = t * .5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a1) * 100, -Math.cos(a1) * 100); c.stroke(); c.lineWidth = 18; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a2) * 65, -Math.cos(a2) * 65); c.stroke(); c.restore(); }
function bagX(c, x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s);
  // plain plastic bag with two loop handles (no logo)
  c.strokeStyle = '#aab7b8'; c.lineWidth = 16; c.beginPath(); c.arc(-50, -70, 42, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(50, -70, 42, Math.PI, 0); c.stroke();
  c.fillStyle = '#95a5a6'; c.beginPath(); c.moveTo(-130, -70); c.lineTo(130, -70); c.lineTo(150, 220); c.quadraticCurveTo(0, 250, -150, 220); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-100, -40, 30, 220);
  if (k > 0) { c.strokeStyle = CORAL; c.lineWidth = 26; c.lineCap = 'round'; c.globalAlpha = Math.min(1, k * 1.5);
    c.beginPath(); c.arc(0, 80, 215, 0, 7 * Math.min(1, k)); c.stroke(); if (k > .5) { c.beginPath(); c.moveTo(-152, -72); c.lineTo(152, 232); c.stroke(); } }
  c.restore(); }
function bigX(c, x, y, s, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * M.lerp(1.6, 1, k), s * M.lerp(1.6, 1, k)); c.globalAlpha = Math.min(1, k * 2); c.strokeStyle = CORAL; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(-150, -150); c.lineTo(150, 150); c.moveTo(150, -150); c.lineTo(-150, 150); c.stroke(); c.restore(); }
const pieces = (k, t) => c2 => { const R = M.rng(3); for (let j = 0; j < 7; j++) { const px = -100 + R() * 200, fy = M.lerp(-900, -520 + j * 8, M.seg(k, j * .08, j * .08 + .45, 'inQuad')); c2.save(); c2.translate(px, fy); c2.rotate(R() * 2 - 1); c2.fillStyle = '#5b3a22'; c2.fillRect(-60, -9, 120, 18); c2.fillStyle = j % 2 ? PINE : PINE2; c2.beginPath(); c2.moveTo(-60, -9); c2.lineTo(0, -60); c2.lineTo(60, -9); c2.fill(); c2.restore(); } };

const q0 = 2.0, q1a = Math.min(1.9, sc[1].sceneDur * .52), q2a = 1.5, q3a = Math.min(2.0, sc[3].sceneDur * .52);
const shots = [
  // S0a HOOK: the whole map with the 16 sites lit at frame 0, pushing in (C1, C3)
  { dur: THUMB ? 5 : q0, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, THUMB ? 0 : M.seg(t, 0, q0, 'outCubic')); map(c, t, { r: 18 }); M.weather(c, 'snow', t, W, H, { count: 150, speed: 1.2, wind: 80, seed: 4 }); shadeTop(c, .92, 860);
      const ty = THUMB ? 140 : 0; M.kinetic(c, 'Real tree this year?', THUMB ? 9 : t, CX, 190 + ty, { t0: -.5, size: 140, maxW: 900, every: .07, highlight: ['tree'], accent: GOLD });
      big(c, '16', t, -.2, CX, 690 + ty, 330, GOLD); chip(c, 'FREE TREE DROP-OFFS', t, .2, 890 + ty, { size: 58, bg: '#fff', color: INK });
      if (!THUMB) { north(c); src(c, MAPSRC); } } },
  // S0b split: 13 temporary + 3 landfill & Eco Centres (C2)
  { dur: sc[0].sceneEnd - q0, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { const d = sc[0].sceneEnd - q0; CAM = zoomTo(CITY2, CITY, M.seg(t, 0, d)); map(c, t, { split: M.seg(t, .5, .9), r: 18 }); shadeTop(c, .9, 640);
      chip(c, '13 TEMPORARY SITES', t, .1, 250, { size: 60, bg: GOLD, color: INK }); chip(c, '+ 3 LANDFILLS & ECO CENTRES', t, .55, 360, { size: 54, bg: ICE, color: INK });
      north(c); src(c, MAPSRC); } },
  // S1a calendar: SAT DEC 26 -> SUN JAN 31 (C4)
  { dur: q1a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { room(c, t, { gx: 540, gy: 900 }); c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H);
      calPage(c, 290, 760, .95, 'SAT DEC', '26', 'BOXING DAY', CORAL, THUMB ? 1 : M.seg(t, 0, .3, 'outBack'));
      const a = M.seg(t, .35, .8); if (a > 0) { c.strokeStyle = GOLD; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(480, 760); c.lineTo(M.lerp(480, 600, a), 760); c.stroke(); if (a > .9) { c.fillStyle = GOLD; c.beginPath(); c.moveTo(625, 760); c.lineTo(590, 730); c.lineTo(590, 790); c.fill(); } }
      calPage(c, 800, 760, .95, 'SUN JAN', '31', '', '#2e86de', M.seg(t, .55, .85, 'outBack'));
      chip(c, 'OPEN DEC 26 – JAN 31', t, .8, 1110, { size: 60, bg: GOLD, color: INK }); src(c, CITYSRC); } },
  // S1b map + clock: most sites open 24 hours (C5)
  { dur: sc[1].sceneEnd - sc[1].sceneStart - q1a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, M.seg(t, 0, 2.5)); map(c, t, { split: 1, r: 16, dim: .85 }); shadeTop(c, .9, 900);
      clock(c, CX, 400, M.seg(t, 0, .3, 'outBack'), t); big(c, 'MOST SITES OPEN', t, .15, CX, 650, 84, '#fff'); big(c, '24 HOURS A DAY', t, .3, CX, 750, 96, GOLD);
      M.text(c, 'Eco Centres keep their regular hours', CX, 840, { size: 40, weight: 600, align: 'center', color: '#dfe8f5', alpha: M.seg(t, .5, .8) }); north(c); src(c, MAPSRC); } },
  // S2a THE CATCH over the decorated tree
  { dur: q2a, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { room(c, t); tree(c, 700, 1450, M.lerp(1.0, 1.06, M.seg(t, 0, q2a)), t); c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H);
      M.kinetic(c, 'The catch', t, CX, 330, { t0: 0, size: 160, maxW: 860, every: .12, highlight: ['catch'], accent: GOLD }); src(c, CITYSRC); } },
  // S2b decorations fly off, the bag is struck through (C6)
  { dur: sc[2].sceneDur - q2a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { const d = sc[2].sceneDur - q2a, f = M.seg(t, .05, .9); room(c, t);
      tree(c, 620, 1520, .72, t, { fly: f, stand: 1 - M.seg(t, .6, 1.0, 'inQuad') });
      ['LIGHTS', 'ORNAMENTS', 'TINSEL', 'STAND'].forEach((w, i) => chip(c, w, t, .05 + i * .18, 250 + i * 92, { size: 48, x: 250, bg: '#fff', color: INK }));
      const bk = M.seg(t, .7, 1.0, 'outBack'); if (bk > 0) bagX(c, 800, 360, .62 * bk, M.seg(t, .95, 1.4));
      big(c, "DON'T BAG IT", t, 1.0, CX, 690, 110, CORAL); chip(c, 'NOT EVEN A COMPOSTABLE BAG', t, 1.2, 800, { size: 50, bg: GOLD, color: INK }); src(c, CITYSRC); } },
  // S3a green cart fills, lid closes (C7)
  { dur: q3a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { room(c, t, { gx: 540 }); const k = M.seg(t, .05, q3a * .75);
      cart(c, CX, 1480, 1.25, '#2f8f4e', 1 - M.seg(t, q3a * .7, q3a * .9, 'outBack'), { pieces: pieces(k, t) });
      big(c, 'CUT IT TO FIT', t, .05, CX, 300, 120, '#fff'); chip(c, 'GREEN CART · LID CLOSED', t, .3, 420, { size: 56, bg: MINT, color: INK }); src(c, CITYSRC); } },
  // S3b black cart, red X (C8)
  { dur: sc[3].sceneDur - q3a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { room(c, t, { gx: 540 }); cart(c, CX, 1480, 1.25, '#2b2b2e', 0, { lidCol: '#1e1e21' }); c.fillStyle = 'rgba(6,14,28,.25)'; c.fillRect(0, 0, W, H);
      bigX(c, CX, 1130, 1.1, M.seg(t, .1, .4, 'outBack')); big(c, 'BLACK CART:', t, .05, CX, 290, 110, '#fff'); big(c, 'NOT COLLECTED', t, .25, CX, 420, 110, CORAL); src(c, CITYSRC); } },
  // S4 pieces -> compost (C9)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { const d = sc[4].sceneDur; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d3b2c'); g.addColorStop(1, '#0f2219'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const k = M.seg(t, .1, d * .6); const R = M.rng(21);
      for (let j = 0; j < 10; j++) { const px = 160 + R() * 760, py = 700 + R() * 500; c.save(); c.globalAlpha = 1 - k; c.translate(M.lerp(px, CX, k), M.lerp(py, 1300, k)); c.rotate(R() * 3); c.fillStyle = '#5b3a22'; c.fillRect(-70, -10, 140, 20); c.fillStyle = PINE; c.beginPath(); c.moveTo(-70, -10); c.lineTo(0, -70); c.lineTo(70, -10); c.fill(); c.restore(); }
      compost(c, CX, 1450, 1.35, Math.max(.001, M.seg(t, d * .25, d * .7, 'outBack')), t);
      big(c, 'IT BECOMES', t, .05, CX, 330, 120, '#fff'); big(c, 'COMPOST', t, .25, CX, 470, 150, MINT); src(c, CITYSRC); } },
  // S5 closer over the map; held 1.4 s after the voice, no end card
  { dur: sc[5].sceneDur, draw: (c, t) => { CAM = zoomTo(CITY2, CITY, M.seg(t, 0, 3.5)); map(c, t, { split: 1, r: 17 }); c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H);
      big(c, 'DROP-OFF', t, 0, CX, 480, 150, GOLD); big(c, 'OR GREEN CART?', t, .35, CX, 650, 118, MINT);
      M.text(c, 'Drop your thoughts below 👇', CX, 830, { size: 58, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, 1.2, 1.6) }); M.text(c, 'calgaryinsight.ca', CX, 930, { size: 44, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, 1.3, 1.7) }); src(c, MAPSRC); } },
];
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .12, grain: 0 }, scenes: shots, overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < shots.length - 1) M.header(c, window.LOGO, W, H);
  if (info.index < shots.length - 1) M.caption(c, S.captionAt(t), W, H);
} });
window.CUES = (() => { const s = window.FILM.starts, q = [{ t: 0, sfx: 'whoosh_rev', gain: -10 }, { t: .02, sfx: 'impact', gain: -4 }, { t: .2, sfx: 'pop', gain: -9 }];
  s.slice(1).forEach(x => q.push({ t: x - .12, sfx: 'whoosh', gain: -11 }));
  q.push({ t: s[1] + .1, sfx: 'pop', gain: -9 }, { t: s[1] + .55, sfx: 'pop', gain: -8 }, { t: s[2] + .05, sfx: 'stamp', gain: -7 }, { t: s[2] + .6, sfx: 'stamp', gain: -7 },
    { t: s[3] + .05, sfx: 'ticks', dur: 1.6, gain: -15 }, { t: s[4] + .05, sfx: 'riser', dur: 1.2, gain: -16 });
  for (let i = 0; i < 4; i++) q.push({ t: s[5] + .05 + i * .18, sfx: 'pop', gain: -9 });
  q.push({ t: s[5] + 1.0, sfx: 'stamp', gain: -5 }, { t: s[6] + q3a * .75, sfx: 'thud', gain: -6 }, { t: s[7] + .15, sfx: 'stamp', gain: -5 }, { t: s[8] + sc[4].sceneDur * .5, sfx: 'ping', gain: -9 }, { t: s[9] + .05, sfx: 'impact', gain: -8 });
  return q.filter(x => x.t >= 0).sort((a, b) => a.t - b.t); })();
