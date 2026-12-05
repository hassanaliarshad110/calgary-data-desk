/* 2026-12-05 FLAGSHIP: "Calgary's Zoo Is on an Island" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: a night top-down map of today's Calgary (real downtown footprints, Elbow River, landmarks from
 * motion/geo/calgary_base.json; St. Patrick's Island outline from OpenStreetMap way 541442153 via the studio library GEO-014).
 * St. George's Island outline and the Bow channels around the two islands are drawn SCHEMATIC (labelled on screen).
 * Borrowed: Data Explainer stamps/counters (1890, 1917, 1929, June 2013, 100+, 4 m, $50M, 1,000,000+, 100), Civic Analyst
 * document card (Zoological Society) and timeline, a cross-section cutaway (water depth, hippo in the building), a ferry
 * illustration, a flood spread with animals streaming off the island, a barrier draw-on, a Zoolights glow.
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-05-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }
               : { hookY: 330, hook: 132, stampY: 400, chip: 50, src: [60, 1462], fov: 64 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-11 = L0-L11, 12 = Q, 13 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [3.479, 7.659, 5.292, 5.505, 6.955, 2.261, 6.746, 6.234, 5.281, 3.648, 7.553, 2.901, 1.408, 2.875];
const LINES = {
 L0: "Calgary's zoo is on an island. This one, in the Bow River.",
 L1: 'In eighteen ninety, the Town of Calgary leased three river islands from the federal government, and named the lower one for Saint George.',
 L2: 'It became a park. To reach it, a ferry was built, and the river swept it away, twice.',
 L3: 'In nineteen seventeen, two deer were penned on the island. It was the start of an animal park.',
 L4: 'In nineteen twenty-nine, the Calgary Zoological Society was founded, and the animal park became the Calgary Zoo.',
 L5: 'But an island in the Bow comes with a risk.',
 L6: 'In June twenty thirteen, the river rose. Staff moved more than a hundred animals off the island in a matter of hours.',
 L7: 'In low-lying areas, the water reached four metres. A young hippo got out of his enclosure and roamed the building.',
 L8: "The damage came to about fifty million dollars. The zoo didn't fully reopen until late November.",
 L9: 'Afterwards, work began on a flood barrier to hold the river back.',
 L10: 'Today, on winter nights, the island glows. This season, Zoolights celebrates its thirtieth anniversary, with over a million lights.',
 L11: 'And in twenty twenty-nine, the zoo turns one hundred.',
 Q: 'Have you been to Zoolights?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 12, C: 13 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','Q','C'],
                short: ['L0','L1','L2','L3','L6','L7','L8','L10','L11','Q','C'] }[CUT];
const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L5', 'L6'].includes(ORDER[i + 1]) ? .6 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RIVER = '#2f6fa6', RIVERHI = '#5fb3ff', GRASS = '#2f5d3a', GRASSHI = '#7fd08a', FLOOD = '#4a86c0';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const PB = 'City of Calgary, Parks history';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#33445e', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const LM = n => (window.GEO.landmarks[n] || {}).xy || [0, 0];
const TOWER = () => LM('Calgary Tower'), FORT = () => LM('Fort Calgary');
const RV = name => (M.geo.river(name) || { lines: [] }).lines;
// St. Patrick's Island, OSM way 541442153 (local metres, every 3rd vertex)
const STPAT = [[2479,251],[2474,196],[2494,159],[2560,117],[2588,94],[2574,69],[2534,56],[2505,58],[2478,72],[2449,85],[2407,103],[2378,103],[2354,113],[2396,160],[2376,181],[2381,158],[2320,126],[2288,143],[2176,169],[2114,208],[2086,229],[2055,249],[2006,270],[1973,290],[1900,330],[1860,360],[1830,395],[1870,410],[1960,395],[2060,380],[2160,360],[2260,340],[2360,310],[2440,280]];
// St. George's Island: SCHEMATIC lens around the zoo (OSM landmark 'Calgary Zoo' centre 3213, 292)
const ISLE_C = [3230, 270], ISLE_A = 560, ISLE_B = 175, ISLE_R = .04;
const lens = (grow = 0, n = 64) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = Math.cos(a) * (ISLE_A + grow), y = Math.sin(a) * (ISLE_B + grow) * (1 - .25 * Math.cos(a) * Math.cos(a));
  pts.push([ISLE_C[0] + x * Math.cos(ISLE_R) - y * Math.sin(ISLE_R), ISLE_C[1] + x * Math.sin(ISLE_R) + y * Math.cos(ISLE_R)]); } return pts; };
const ISLE = lens();
// Bow channels around the two islands (schematic ribbon), joined to the real centreline west and east
const BOWPATH = [[1100, 640], [1500, 470], [1900, 300], [2300, 230], [2800, 260], [3250, 268], [3750, 255], [4150, 80], [4330, -300], [4340, -460], [4150, -778]];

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
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 78 : 1545, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 780, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1300 : 860, t0: -0.12, every: .09, highlight: hl }); }
const lbl = (w, p, s, k, o = {}) => { if (k <= 0) return; w.at([p[0], p[1], o.z || 0], (ctx, sp) => s.split('\n').forEach((ln, i) => M.text(ctx, ln, sp.x, sp.y + i * (o.size || 44) * 1.08, { size: o.size || (WIDE ? 44 : 50), weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, k), shadow: false, color: o.color || '#fff' }))); };
const inIsle = (x, y) => { const dx = x - ISLE_C[0], dy = y - ISLE_C[1], u = dx * Math.cos(-ISLE_R) - dy * Math.sin(-ISLE_R), v = dx * Math.sin(-ISLE_R) + dy * Math.cos(-ISLE_R); return (u * u) / (ISLE_A * ISLE_A) + (v * v) / ((ISLE_B * .8) ** 2) < .85; };
const LIGHTS = (() => { const r = M.rng(11), out = []; while (out.length < 420) { const x = ISLE_C[0] + (r() * 2 - 1) * ISLE_A, y = ISLE_C[1] + (r() * 2 - 1) * ISLE_B; if (inIsle(x, y)) out.push([x, y, r() * 6.28, r()]); } return out; })();
const LCOL = ['#ffd166', '#ff6b6b', '#7bdff2', '#f7931e', '#ffffff', '#c77dff', '#7fd08a'];
const EVAC = (() => { const r = M.rng(23), out = []; while (out.length < 70) { const x = ISLE_C[0] + (r() * 2 - 1) * ISLE_A * .9, y = ISLE_C[1] + (r() * 2 - 1) * ISLE_B * .7; if (inIsle(x, y)) out.push([x, y, r()]); } return out; })();

// ---------- the night map (MAP-A) ----------
function isleMap(c, cm, t, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 20000, far: 240000, max: .45, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: o.buildings ?? true, colors: COLS, rivers: false, riverW: 60, lrt: false, communities: false, windows: '#ffd98a', windowAlpha: .7, buildingColor: '#2b3b55', roofColor: '#3a4d6b' });
  RV('Elbow River').forEach(l => w.line(l, { wm: 60, color: RIVER, order: -3, alpha: .9, minPx: 2 }));
  RV('Bow River').forEach(l => w.line(l.filter(p => p[0] < 1100 || p[0] > 4300 || p[1] < -800), { wm: 110, color: RIVER, order: -3, alpha: .9, minPx: 2 }));
  const fl = o.flood || 0;
  w.line(BOWPATH, { wm: 560 + 260 * fl, color: fl > 0 ? FLOOD : RIVER, order: -3, alpha: .95, minPx: 3 });
  w.area(STPAT, { fill: GRASS, order: 1, alpha: .95 });
  // St. George's Island (schematic): green, then lit gold glow, then flooded
  w.area(ISLE, { fill: GRASS, order: 2, alpha: 1 });
  if (o.glow) w.area(ISLE, { fill: GOLD, alpha: .28 * o.glow, order: 3, stroke: GOLD, strokeAlpha: .95 * o.glow, sw: 5 });
  if (fl > 0) { w.area(lens(-ISLE_B * (1 - fl) * .9), { fill: FLOOD, alpha: .92 * Math.min(1, fl * 1.4), order: 4 });
    for (let k = 0; k < 3; k++) { const ph = ((t * .5 + k / 3) % 1); w.area(lens(-ISLE_B * .9 + ISLE_B * ph * 1.1), { fill: null, stroke: '#bfe3ff', strokeAlpha: (1 - ph) * .5 * fl, sw: 2, order: 5 }); } }
  if (o.barrier) { const pts = lens(45, 120).concat([lens(45, 120)[0]]), n = Math.max(2, Math.floor(pts.length * o.barrier)); w.line(pts.slice(0, n), { wm: 26, color: GOLD, order: 8, alpha: 1, minPx: 5, dash: [16, 10] }); }
  if (o.lights) LIGHTS.forEach(([x, y, ph, r], i) => { const k = CL(o.lights * 1.6 - r * .6); if (k <= 0) return; const tw = .55 + .45 * Math.sin(t * (2 + r * 3) + ph);
    w.at([x, y, 0], (ctx, sp) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * tw; ctx.fillStyle = LCOL[i % LCOL.length]; const rr = Math.max(2, Math.min(WIDE ? 5 : 6, sp.k * 9)); ctx.beginPath(); ctx.arc(sp.x, sp.y, rr, 0, 7); ctx.fill(); ctx.globalAlpha = k * tw * .12; ctx.beginPath(); ctx.arc(sp.x, sp.y, rr * 2.4, 0, 7); ctx.fill(); ctx.restore(); }); });
  if (o.evac) EVAC.forEach(([x, y, r]) => { const k = CL((o.evac - r * .5) / .5); if (k <= 0) return; const ty = ISLE_C[1] + 620 + r * 120, yy = M.lerp(y, ty, M.ease.inOutCubic(k));
    w.at([x, yy, 0], (ctx, sp) => { ctx.save(); ctx.globalAlpha = .95; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, WIDE ? 6 : 7, 0, 7); ctx.fill(); ctx.restore(); }); });
  if (o.labels) { lbl(w, [ISLE_C[0], ISLE_C[1] + 320], "ST. GEORGE'S\nISLAND", o.labels, { size: WIDE ? 44 : 52, color: '#ffe9b8' });
    lbl(w, [3700, -280], 'BOW RIVER', o.labels * (o.riverLbl ?? 1), { size: WIDE ? 34 : 40, color: '#bfe3ff' }); }
  if (o.downtown) lbl(w, [TOWER()[0], TOWER()[1] + 350], 'DOWNTOWN', o.downtown, { size: WIDE ? 34 : 40, color: '#ffffff' });
  if (o.stpat) lbl(w, [2150, 520], "ST. PATRICK'S", o.stpat, { size: WIDE ? 30 : 34, color: '#c9f0cf' });
  w.render(c, cm);
}
const above = (p, h, back = .2) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1], 0] });
const mapNote = c => note(c, 'island outline and channels: schematic');

// ---------- cross-section (illustration, not to scale): river | island | building ----------
function section(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1d38'); g.addColorStop(1, '#1d3459'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const y0 = WIDE ? 860 : 1250, x0 = WIDE ? 120 : 40, x1 = WIDE ? 1800 : 1000, sx = (x1 - x0) / 100, m = WIDE ? 70 : 80; // m = px per metre
  // water level (metres above the island's low ground)
  const lvl = o.level ?? -1, ly = y0 - lvl * m;
  c.save(); c.fillStyle = 'rgba(74,134,192,.75)'; c.fillRect(x0, ly, x1 - x0, H - ly); c.restore();
  // ground: river bed low at the edges, island in the middle
  c.beginPath(); c.moveTo(x0, y0 + 90); c.lineTo(x0 + 14 * sx, y0 + 90); c.lineTo(x0 + 22 * sx, y0); c.lineTo(x0 + 78 * sx, y0); c.lineTo(x0 + 86 * sx, y0 + 90); c.lineTo(x1, y0 + 90); c.lineTo(x1, H); c.lineTo(x0, H); c.closePath();
  c.fillStyle = '#4b5d3a'; c.fill();
  // building (hippo house, illustration)
  if (o.building) { const bx = x0 + 34 * sx, bw = 32 * sx, bh = 5.2 * m; c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 5; c.strokeRect(bx, y0 - bh, bw, bh); c.beginPath(); c.moveTo(bx - 10, y0 - bh); c.lineTo(bx + bw / 2, y0 - bh - 70); c.lineTo(bx + bw + 10, y0 - bh); c.stroke();
    // enclosure wall
    c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(bx + bw * .55, y0 - 1.2 * m, 8, 1.2 * m); c.restore();
    hippo(c, bx + bw * .78, y0 - 6, WIDE ? .9 : 1, 0, .55); // stays in its enclosure
    if (o.hippo != null) hippo(c, M.lerp(bx + bw * .7, bx + bw * .2, o.hippo), y0 - 6 - Math.max(0, lvl) * m * .0, WIDE ? 1 : 1.1, t, 1); }
  // gauge
  if (o.gauge) { const gx = x0 + (WIDE ? 8 : 9) * sx; c.save(); c.fillStyle = 'rgba(7,13,24,.8)'; M.rr(c, gx - 40, y0 - 4.6 * m, 80, 4.6 * m + 20, 14); c.fill();
    for (let k = 0; k <= 4; k++) { const yy = y0 - k * m; c.fillStyle = '#fff'; c.fillRect(gx - 22, yy - 2, 44, 4); M.text(c, k + ' m', gx + 50, yy, { size: WIDE ? 30 : 32, weight: 800, base: 'middle', color: '#fff' }); } c.restore(); }
  note(c, 'illustration, not to scale');
}
function hippo(c, x, y, s, t, a) { // simple hippo silhouette standing on y (illustration)
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); const bob = Math.sin(t * 6) * 3; c.fillStyle = '#8a7f9a';
  c.beginPath(); c.ellipse(0, -55 + bob, 80, 45, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-78, -62 + bob, 38, 28, -.2, 0, 7); c.fill();
  c.fillRect(-55, -25 + bob, 18, 25); c.fillRect(30, -25 + bob, 18, 25); c.fillRect(-15, -25 + bob, 16, 25); c.fillRect(55, -25 + bob, 16, 25);
  c.beginPath(); c.arc(-90, -88 + bob, 8, 0, 7); c.fill(); c.fillStyle = '#06101f'; c.beginPath(); c.arc(-82, -70 + bob, 4, 0, 7); c.fill(); c.restore(); }
function deer(c, x, y, s, t, flip) { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s); const b = Math.sin(t * 3) * 2; c.fillStyle = '#c9a27a'; c.strokeStyle = '#c9a27a'; c.lineWidth = 7; c.lineCap = 'round';
  c.beginPath(); c.ellipse(0, -80, 55, 26, 0, 0, 7); c.fill(); [[-38, 0], [-25, 0], [28, 0], [40, 0]].forEach(([lx]) => { c.beginPath(); c.moveTo(lx, -64); c.lineTo(lx + (lx < 0 ? -2 : 2), 0); c.stroke(); });
  c.beginPath(); c.moveTo(42, -92); c.lineTo(62, -138 + b); c.stroke(); c.beginPath(); c.ellipse(72, -142 + b, 20, 12, .3, 0, 7); c.fill();
  c.lineWidth = 4; c.strokeStyle = '#e8d6bd'; c.beginPath(); c.moveTo(64, -152 + b); c.lineTo(58, -178 + b); c.moveTo(60, -168 + b); c.lineTo(48, -176 + b); c.stroke(); c.restore(); }

function card(c, t, d, o) { // a document card
  const cw = WIDE ? 1000 : 900, ch = o.h || (WIDE ? 520 : 600), x = (WIDE ? W * .5 : CX) - cw / 2, y = o.y || (WIDE ? 330 : 560), k = ease(t, .1, .6, 'outCubic');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = o.bg || '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = o.edge || GOLD; c.stroke();
  (o.lines || []).forEach((ln, i) => { const a = ease(t, .4 + i * .35, .8 + i * .35); M.text(c, ln.s, x + cw / 2, y + ln.y, { size: ln.size, weight: ln.w || 800, align: 'center', color: ln.col || '#111a26', shadow: false, alpha: a, maxW: cw - 70 }); });
  c.restore(); }
function tline(c, t, d, a, b, p, o = {}) { // horizontal two-point timeline with a travelling dot
  const x0 = WIDE ? 360 : 230, x1 = WIDE ? 1560 : 830, y = o.y || (WIDE ? 640 : 1000);
  c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  c.strokeStyle = o.col || GOLD; c.beginPath(); c.moveTo(x0, y); c.lineTo(M.lerp(x0, x1, p), y); c.stroke(); c.fillStyle = o.col || GOLD; c.beginPath(); c.arc(M.lerp(x0, x1, p), y, 20, 0, 7); c.fill();
  [[x0, a], [x1, b]].forEach(([x, s], i) => { const lines = s.split('\n'); lines.forEach((ln, j) => M.text(c, ln, x, y + 50 + j * (WIDE ? 56 : 60), { size: j ? (WIDE ? 40 : 44) : (WIDE ? 56 : 60), weight: 800, align: 'center', color: j ? '#dfe7f2' : '#fff', alpha: i ? M.seg(p, .85, 1) : 1 })); });
  c.restore(); }

// ---------- ferry (illustration): screen-space channel, crossing swept downstream twice ----------
function ferry(c, t, d) {
  navyBg(c); const y0 = WIDE ? 380 : 700, y1 = WIDE ? 860 : 1300;
  c.fillStyle = '#2d4b2f'; c.fillRect(0, y0 - 140, W, 140); c.fillStyle = '#3b5f3a'; c.fillRect(0, y1, W, 220);
  c.fillStyle = RIVER; c.fillRect(0, y0, W, y1 - y0);
  for (let k = 0; k < 14; k++) { const yy = y0 + 30 + k * (y1 - y0 - 60) / 13, ph = ((t * .35 + k * .37) % 1); c.strokeStyle = 'rgba(191,227,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(ph * W * 1.2 - 200, yy); c.lineTo(ph * W * 1.2 - 60, yy); c.stroke(); }
  M.text(c, 'TOWN', WIDE ? 120 : 80, y1 + 60, { size: WIDE ? 40 : 44, weight: 800, color: '#e6ecf5' });
  M.text(c, "ST. GEORGE'S ISLAND", WIDE ? W - 120 : W - 160, y0 - 110, { size: WIDE ? 40 : 44, weight: 800, align: 'right', color: '#ffe9b8' });
  M.text(c, 'current →', WIDE ? W - 260 : W - 300, (y0 + y1) / 2 - 20, { size: WIDE ? 34 : 36, weight: 700, color: '#bfe3ff', alpha: .8 });
  const tries = [[d * .18, d * .52], [d * .55, d * .9]];
  tries.forEach(([a, b], i) => { const k = ease(t, a, b, 'linear'); if (k <= 0 || k >= 1) return; const up = Math.min(1, k * 1.8), sweep = M.ease.inCubic(CL((k - .45) / .55));
    const x = (WIDE ? 520 : 300) + sweep * W * .9, y = M.lerp(y1 - 40, M.lerp(y1 - 40, y0 + 60, .55), up);
    c.save(); c.translate(x, y); c.rotate(sweep * .6); c.fillStyle = '#b5651d'; M.rr(c, -80, -26, 160, 52, 8); c.fill(); c.fillStyle = '#e9e2d0'; c.fillRect(-30, -60, 60, 34); c.restore(); });
  const swept = (t > d * .52 ? 1 : 0) + (t > d * .9 ? 1 : 0);
  if (swept) M.text(c, '×' + swept, WIDE ? W - 200 : W - 200, WIDE ? 150 : 1450, { size: WIDE ? 130 : 140, weight: 900, align: 'center', color: GOLD });
  note(c, 'illustration');
}

// ---------- scenes ----------
const ISLE_P = [ISLE_C[0], ISLE_C[1]];
const D = {
  L0: (c, t, d) => { const p = THUMB ? .8 : ease(t, 0, Math.min(d, 3.2), 'outCubic');
    const from = [M.lerp(TOWER()[0], ISLE_C[0], .45), TOWER()[1] + 200];
    isleMap(c, above([M.lerp(from[0], ISLE_P[0], p), M.lerp(from[1], ISLE_P[1], p)], M.lerp(WIDE ? 6200 : 7400, WIDE ? 2700 : 3300, p), .18), THUMB ? 2 : t,
      { glow: 1, lights: THUMB ? 1 : M.lerp(.7, 1, p), labels: THUMB ? 1 : ease(t, 1.2, 1.8), riverLbl: 1, downtown: THUMB ? 0 : 1 - ease(t, 1, 1.6) });
    if (THUMB) return;
    headline(c, t, "Calgary's zoo is on an island", ['island']);
    north(c); mapNote(c); src(c, MAPC); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    isleMap(c, above([M.lerp(2900, 2800, p), 300], M.lerp(4200, 4800, p), .15), t, { glow: ease(t, d * .6, d * .8), labels: ease(t, d * .6, d * .8), riverLbl: .9, stpat: ease(t, d * .3, d * .5) });
    band(c, WIDE ? 20 : 220, WIDE ? 420 : 760, .62);
    stamp(c, '1890', t, .2, CX, WIDE ? 120 : 400, WIDE ? 84 : 100);
    chip(c, 'TOWN LEASED 3 RIVER ISLANDS', WIDE ? 225 : 530, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 42 : 46 });
    chip(c, 'FROM THE DOMINION GOVERNMENT', WIDE ? 305 : 620, ease(t, d * .4, d * .4 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 44 });
    chip(c, 'NAMED FOR SAINT GEORGE', WIDE ? 385 : 710, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    north(c); mapNote(c); src(c, MAPC + ' · ' + PB); },
  L2: (c, t, d) => { ferry(c, t, d);
    chip(c, 'A PARK', WIDE ? 120 : 330, ease(t, .1, .45, 'outBack'), { bg: GRASSHI, color: NAVY });
    chip(c, 'FERRY SWEPT AWAY', WIDE ? 210 : 430, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    src(c, PB); },
  L3: (c, t, d) => { navyBg(c); const gy = WIDE ? 860 : 1250;
    c.fillStyle = GRASS; c.beginPath(); c.ellipse(CX, gy + 60, WIDE ? 820 : 520, WIDE ? 160 : 200, 0, 0, 7); c.fill();
    const fw = WIDE ? 640 : 640, fx = CX - fw / 2, k = ease(t, .3, 1.2, 'outCubic'); c.save(); c.strokeStyle = '#d9c9a8'; c.lineWidth = 7;
    for (let i = 0; i <= 8; i++) { const x = fx + i * fw / 8; c.globalAlpha = CL(k * 9 - i); c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - 130); c.stroke(); }
    c.globalAlpha = k; [gy - 110, gy - 50].forEach(yy => { c.beginPath(); c.moveTo(fx, yy); c.lineTo(fx + fw * k, yy); c.stroke(); }); c.restore();
    const dk = ease(t, .8, 1.4); c.save(); c.globalAlpha = dk; deer(c, CX - 130, gy - 8, WIDE ? 1.1 : 1.2, t, false); deer(c, CX + 140, gy - 8, WIDE ? 1 : 1.1, t + 1, true); c.restore();
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 700, .5);
    stamp(c, '1917', t, .2, CX, WIDE ? 120 : 400, WIDE ? 84 : 100);
    chip(c, '2 DEER PENNED ON THE ISLAND', WIDE ? 225 : 530, ease(t, .6, .95, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 42 : 46 });
    chip(c, 'START OF AN ANIMAL PARK', WIDE ? 310 : 625, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    note(c, 'illustration'); src(c, 'Sources: Daily Hive · Calgary Heritage Initiative'); },
  L4: (c, t, d) => { isleMap(c, above(ISLE_P, 3000, .15), t, { glow: .5, labels: .6 }); c.fillStyle = 'rgba(7,13,24,.6)'; c.fillRect(0, 0, W, H);
    stamp(c, '1929', t, .1, CX, WIDE ? 120 : 400, WIDE ? 84 : 100);
    card(c, t, d, { y: WIDE ? 250 : 540, h: WIDE ? 440 : 520, lines: [ { s: 'CALGARY', y: WIDE ? 110 : 120, size: WIDE ? 96 : 92 }, { s: 'ZOOLOGICAL SOCIETY', y: WIDE ? 220 : 230, size: WIDE ? 78 : 70, col: '#2f5d3a' },
      { s: 'founded 1929', y: WIDE ? 340 : 370, size: WIDE ? 56 : 58, w: 700, col: '#3b4656' } ] });
    chip(c, 'THE CALGARY ZOO', WIDE ? 760 : 1150, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    src(c, 'Sources: Wilder Institute/Calgary Zoological Society financial statements · Calgary Heritage Initiative'); },
  L5: (c, t, d) => { section(c, t, { level: M.lerp(-1.1, .2, ease(t, 0, d, 'inOutSine')), gauge: true });
    band(c, WIDE ? 20 : 220, WIDE ? 280 : 560, .55);
    chip(c, 'AN ISLAND IN THE BOW', WIDE ? 120 : 340, ease(t, .1, .45, 'outBack'), { bg: RIVERHI, color: NAVY }); },
  L6: (c, t, d) => { const f = ease(t, .3, d * .55, 'inOutSine');
    isleMap(c, above(ISLE_P, WIDE ? 2600 : 3000, .15), t, { flood: f, evac: ease(t, d * .35, d * .95, 'linear'), labels: WIDE ? .8 : 1 - ease(t, d * .6, d * .7), riverLbl: 0 });
    const LX = WIDE ? 390 : CX; if (WIDE) { const g = c.createLinearGradient(0, 0, 860, 0); g.addColorStop(0, 'rgba(7,13,24,.8)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, 860, H); } else band(c, 220, 760, .62);
    stamp(c, 'JUNE 2013', t, .2, LX, WIDE ? 250 : 400, WIDE ? 84 : 96, RIVERHI);
    CNT(c, 100, ease(t, d * .4, d * .65, 'outCubic'), LX, WIDE ? 330 : 490, { size: WIDE ? 110 : 120, suffix: '+', slam: true, decimals: 0 });
    chip(c, 'ANIMALS MOVED OFF THE ISLAND', WIDE ? 480 : 640, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 38 : 44, x: LX });
    chip(c, 'IN HOURS', WIDE ? 570 : 735, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    north(c); mapNote(c); src(c, MAPC + ' · Sources: The Globe and Mail · CanadaHelps'); },
  L7: (c, t, d) => { const lv = ease(t, .2, d * .45, 'outCubic') * 4;
    section(c, t, { level: lv, gauge: true, building: true, hippo: ease(t, d * .55, d, 'linear') });
    band(c, WIDE ? 20 : 220, WIDE ? 320 : 640, .6);
    CNT(c, 4, ease(t, .2, d * .45, 'outCubic'), CX, WIDE ? 40 : 260, { size: WIDE ? 120 : 130, suffix: ' m', slam: true, decimals: 0, color: '#bfe3ff' });
    chip(c, 'LOW-LYING AREAS', WIDE ? 180 : 430, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, '1 HIPPO ROAMED THE BUILDING', WIDE ? 265 : 530, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 42 : 46 });
    src(c, 'Source: The Globe and Mail (June 2013)'); },
  L8: (c, t, d) => { navyBg(c);
    CNT(c, 50, ease(t, .2, d * .4, 'outCubic'), CX, WIDE ? 150 : 400, { size: WIDE ? 190 : 200, prefix: '$', suffix: 'M', slam: true, decimals: 0 });
    chip(c, 'DAMAGE (ABOUT)', WIDE ? 380 : 650, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    tline(c, t, d, 'JUNE 2013\nflood', 'NOV 28, 2013\nfully reopened', ease(t, d * .5, d * .95, 'inOutSine'), { y: WIDE ? 640 : 1000 });
    src(c, 'Sources: CBC News, Global News (Nov 28, 2013)'); },
  L9: (c, t, d) => { isleMap(c, above(ISLE_P, WIDE ? 2600 : 3100, .15), t, { barrier: ease(t, .3, d * .85, 'inOutSine'), labels: .8 });
    band(c, WIDE ? 20 : 220, WIDE ? 260 : 540, .6);
    chip(c, 'FLOOD BARRIER', WIDE ? 120 : 360, ease(t, .2, .55, 'outBack'), { bg: GOLD, color: NAVY });
    north(c); note(c, 'barrier line, island outline and channels: schematic'); src(c, MAPC + ' · Source: CBC News'); },
  L10: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    isleMap(c, above([ISLE_P[0] + M.lerp(-120, 120, p), ISLE_P[1]], M.lerp(WIDE ? 2400 : 2900, WIDE ? 1700 : 2100, p), .2), t, { lights: ease(t, .2, d * .5, 'linear'), glow: .5, labels: 1 - ease(t, d * .2, d * .4), riverLbl: 0 });
    band(c, WIDE ? 20 : 220, WIDE ? 420 : 760, .62);
    chip(c, 'ZOOLIGHTS · 30TH ANNIVERSARY', WIDE ? 110 : 330, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 44 : 46 });
    CNT(c, 1000000, ease(t, d * .55, d * .85, 'outCubic'), CX, WIDE ? 190 : 430, { size: WIDE ? 110 : 112, suffix: '+', slam: true, decimals: 0 });
    chip(c, 'LIGHTS', WIDE ? 300 : 565, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'NOV 13, 2026 – JAN 3, 2027', WIDE ? 380 : 665, ease(t, d * .8, d * .8 + .35, 'outBack'), { bg: 'rgba(7,13,24,.85)', color: '#ffe9b8', size: WIDE ? 36 : 48 });
    note(c, 'lights: illustration'); src(c, MAPC + ' · Source: Wilder Institute/Calgary Zoo, ZOOLIGHTS 2026'); },
  L11: (c, t, d) => { navyBg(c);
    tline(c, t, d, '1929', '2029', ease(t, .2, d * .7, 'inOutSine'), { y: WIDE ? 700 : 1050 });
    CNT(c, 100, ease(t, d * .4, d * .8, 'outCubic'), CX, WIDE ? 170 : 430, { size: WIDE ? 220 : 240, slam: true, decimals: 0, color: GOLD });
    M.text(c, 'YEARS', CX, WIDE ? 430 : 720, { size: WIDE ? 70 : 80, weight: 800, align: 'center', alpha: ease(t, d * .6, d * .8) });
    src(c, 'Source: Wilder Institute/Calgary Zoo (June 2026)'); },
  Q: (c, t, d) => { isleMap(c, above(ISLE_P, WIDE ? 1900 : 2300, .2), t + 4, { lights: 1, glow: .5 }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .7);
    M.kinetic(c, 'Have you been to Zoolights?', t, CX, WIDE ? 150 : 330, { size: WIDE ? 120 : 124, maxW: WIDE ? 1500 : 860, highlight: ['Zoolights?'], every: .08 }); },
  C: (c, t, d) => { isleMap(c, above(ISLE_P, WIDE ? 1900 : 2300, .2), t + 6, { lights: 1, glow: .5 }); c.fillStyle = 'rgba(7,13,24,.88)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Have you been to Zoolights? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Zoolights?', 'Yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .35 }, L1: { kind: 'whip', dur: .35 }, L2: { kind: 'wipe', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'push', dur: .4 },
  L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'whip', dur: .35 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'push', dur: .4 }, L9: { kind: 'dissolve', dur: .45 },
  L10: { kind: 'zoom', dur: .4 }, L11: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, "CALGARY'S ZOO", 70, 140, { size: 130, weight: 900, color: '#fff' }); M.text(c, 'IS ON AN', 70, 300, { size: 130, weight: 900, color: '#fff' }); M.text(c, 'ISLAND', 70, 450, { size: 230, weight: 900, color: GOLD }); }
  else { band(c, 260, 1060, .74); M.text(c, "CALGARY'S ZOO", CX, 330, { size: 120, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'IS ON AN', CX, 480, { size: 120, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'ISLAND', CX, 630, { size: 230, weight: 900, align: 'center', color: GOLD, maxW: 920 }); } }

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

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: .4, sfx: 'swell', gain: -16, dur: 2 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') { at(1.2, 'pop', -12); at(1.4, 'riser', -20, { dur: 1.2 }); }
    if (id === 'L1') { at(.2, 'stamp', -8); at(d * .2, 'pop', -12); at(d * .4, 'pop', -12); at(d * .7, 'pop', -12); }
    if (id === 'L2') { at(.1, 'pop', -12); at(0, 'rain', -18, { dur: d }); at(d * .45, 'whoosh', -12); at(d * .85, 'whoosh', -12); at(d * .52, 'impact', -14); at(d * .9, 'impact', -14); }
    if (id === 'L3') { at(.2, 'stamp', -8); for (let k = 0; k < 9; k++) at(.3 + k * .1, 'tick', -18); at(.6, 'pop', -12); at(d * .55, 'pop', -12); }
    if (id === 'L4') { at(.1, 'stamp', -8); at(.4, 'shutter', -14); at(d * .6, 'pop', -12); }
    if (id === 'L5') { at(0, 'rain', -16, { dur: d }); at(0, 'riser', -18, { dur: d }); }
    if (id === 'L6') { at(.2, 'stamp', -8); at(0, 'rain', -14, { dur: d }); at(d * .4, 'ticks', -15, { dur: d * .25 }); at(d * .65, 'impact', -11); at(d * .5, 'pop', -12); at(d * .7, 'pop', -12); }
    if (id === 'L7') { at(.2, 'rain', -14, { dur: d * .4 }); at(d * .45, 'impact', -11); at(d * .3, 'pop', -12); at(d * .55, 'pop', -12); }
    if (id === 'L8') { at(.2, 'ticks', -15, { dur: d * .2 }); at(d * .4, 'impact', -10); at(d * .3, 'pop', -12); at(d * .95, 'ping', -12); }
    if (id === 'L9') { at(.2, 'pop', -12); for (let k = 0; k < 8; k++) at(.4 + k * d * .07, 'thud', -16); }
    if (id === 'L10') { at(0, 'swell', -18, { dur: d }); at(.3, 'swell', -16, { dur: d * .6 }); at(d * .3, 'pop', -12); at(d * .55, 'ticks', -15, { dur: d * .3 }); at(d * .85, 'impact', -12); at(d * .8, 'pop', -12); }
    if (id === 'L11') { at(.2, 'whoosh', -14); at(d * .4, 'ticks', -15, { dur: d * .4 }); at(d * .8, 'impact', -10); }
    if (id === 'Q') { at(0, 'swell', -20, { dur: d }); at(0, 'swell', -20, { dur: d }); }
  });
  return cues; };
window.TOTAL = () => S.total;
