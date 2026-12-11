/* DRAFT, NOT RENDERED (run stopped at audit round 3, blocked-by-audit). Untested: render stills and QC before use.
 * 2026-12-11 FLAGSHIP: "Calgary Sits Right Inside Hailstorm Alley" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: a night map of Alberta (Natural Earth outline, public domain) with the Hailstorm Alley band drawn
 * APPROXIMATE after Western University's description, pushing in to Calgary; then a night map of Calgary (motion/geo/calgary_base.json:
 * OpenStreetMap + City of Calgary communities) with the City's sectors highlighted (labelled approximate, not the exact hail path).
 * Borrowed: Data Explainer counters, comparison bars and icon field; Civic Analyst quote card; a mountains-to-prairie cutaway;
 * hail particle FX; farmland dissolve (illustration) and cumulative reveal of new communities.
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-11-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }
               : { hookY: 330, hook: 128, stampY: 400, chip: 50, src: [60, 1462], fov: 64 };

// measured Kokoro line durations (index = line order in probe/tts_lines.json): 0-12 = L0-L12, 13 = Q, 14 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.0, 6.2, 6.0, 8.0, 4.8, 7.2, 5.6, 7.0, 5.4, 5.8, 8.6, 6.6, 3.4, 2.0, 2.9];
const LINES = {
 L0: "Calgary sits right inside this.",
 L1: "It's called Hailstorm Alley, one of the most severe regions in the world for hail-producing thunderstorms.",
 L2: "It runs from High River, through Calgary and Red Deer to Lacombe, and west to Rocky Mountain House.",
 L3: "A hail researcher says several important factors come together here, and the mountains play a role. And Calgary is known as the hailstorm capital of Canada.",
 L4: "Hail season starts in early June, peaks in July, and tapers off in August.",
 L5: "On June thirteenth, twenty twenty, hail as big as tennis balls hit northeast Calgary, Airdrie and Rocky View County.",
 L6: "It shredded siding, smashed windows, and damaged at least seventy thousand homes and vehicles.",
 L7: "It caused about one point two billion dollars in insured damage, at the time the costliest hailstorm in Canadian history.",
 L8: "Then, on August fifth, twenty twenty-four, hail hit the same area of north Calgary again.",
 L9: "Some hailstones were the size of chicken eggs. Nearly sixty thousand homes in the Calgary area were affected.",
 L10: "The final insured estimate: about three point three five billion dollars. Canada's largest hail catastrophe, and the second-costliest insured disaster in Canadian history.",
 L11: "Here's the twist. An analysis of the storm's path found that forty years ago, it would have hit mostly farmland.",
 L12: "Since then, new neighbourhoods have been built across its path.",
 Q: 'Has hail ever hit your home or car?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 13, C: 14 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'],
                short: ['L0','L1','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'] }[CUT];
const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L5', 'L8', 'L11'].includes(ORDER[i + 1]) ? .6 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', ICE = '#9fe3ff', ICEHI = '#dff6ff', FIELD = '#5f7d3a', FIELD2 = '#7d9a4a';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const ABC = 'Province outline: Natural Earth · band after Western University (Northern Hail Project)';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#33445e', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, dy = 0) => M.source(c, s, L.src[0], L.src[1] - dy, { size: 20, maxW: WIDE ? 1500 : 860 });
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const north = c => { const nx = WIDE ? W - 90 : 110, ny = WIDE ? 170 : 1190; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) { const oo = Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o); if (!WIDE) oo.size = Math.max(48, oo.size); M.chip(c, s, o.x ?? CX, y, oo); } };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 96 : 104);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.86)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 78 : 1545, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9, maxW: WIDE ? 1200 : 900 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 780, .55);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1300 : 860, t0: -0.12, every: .09, highlight: hl }); }

// ---------- hail particles (screen space, illustration) ----------
const HAIL = (() => { const r = M.rng(7), out = []; for (let i = 0; i < 260; i++) out.push([r(), r(), .6 + r() * .8, r()]); return out; })();
function hail(c, t, k, o = {}) { if (k <= 0) return; const x0 = o.x0 ?? 0, x1 = o.x1 ?? W, y0 = o.y0 ?? 0, y1 = o.y1 ?? H, n = Math.floor(HAIL.length * Math.min(1, k)), mask = o.mask;
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const [rx, ry, sp, rs] = HAIL[i]; const ph = ((ry + t * sp * (o.speed || 1.1)) % 1); const x = x0 + rx * (x1 - x0) - ph * 60, y = y0 + ph * (y1 - y0);
    if (mask && !mask(x, y)) continue; const len = (o.len || (WIDE ? 26 : 32)) * sp;
    c.globalAlpha = .75 * Math.min(1, k); c.strokeStyle = ICEHI; c.lineWidth = 2 + rs * 3; c.beginPath(); c.moveTo(x + len * .35, y - len); c.lineTo(x, y); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, 2 + rs * 3, 0, 7); c.fill(); }
  c.restore(); }

// ---------- Alberta map (2D, km from Calgary; equirectangular at 51.05 N) ----------
const AB = [[-110.006,60.0],[-110.0,49.0],[-114.068,48.999],[-114.135,49.016],[-114.375,49.231],[-114.62,49.505],[-114.69,49.553],[-114.725,49.676],[-114.696,49.756],[-114.715,49.845],[-114.828,49.931],[-114.888,50.081],[-115.0,50.208],[-115.248,50.24],[-115.329,50.315],[-115.538,50.393],[-115.648,50.483],[-115.762,50.535],[-115.802,50.641],[-116.021,50.719],[-116.163,50.904],[-116.299,51.027],[-116.519,51.174],[-116.665,51.281],[-116.856,51.383],[-117.017,51.503],[-117.225,51.639],[-117.369,51.835],[-117.548,51.965],[-117.799,52.124],[-118.007,52.242],[-118.209,52.396],[-118.311,52.586],[-118.458,52.74],[-118.639,52.876],[-118.896,53.014],[-119.026,53.123],[-119.199,53.198],[-119.433,53.32],[-119.659,53.408],[-119.894,53.524],[-120.0,53.64],[-120.0,60.0]];
const KX = 111.32 * Math.cos(51.05 * Math.PI / 180), KY = 111.2;
const km = (lat, lon) => [(lon + 114.07) * KX, (lat - 51.05) * KY];
const ABK = AB.map(([lon, lat]) => km(lat, lon));
const TOWNS = { 'HIGH RIVER': km(50.58, -113.87), CALGARY: [0, 0], 'RED DEER': km(52.27, -113.80), LACOMBE: km(52.47, -113.73), 'ROCKY MOUNTAIN HOUSE': km(52.37, -114.92), EDMONTON: km(53.55, -113.50) };
// Hailstorm Alley: APPROXIMATE band around High River → Calgary → Red Deer → Lacombe, west to Rocky Mountain House
const BAND = [[-22, -72], [30, -76], [44, -10], [50, 70], [54, 150], [46, 182], [8, 190], [-55, 178], [-88, 158], [-78, 128], [-40, 104], [-30, 40], [-34, -20]];
function smooth(c, pts) { c.beginPath(); const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (i === 0) { const z = pts[n - 1]; c.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } c.quadraticCurveTo(a[0], a[1], m[0], m[1]); } c.closePath(); }
// view: centre (km) and scale (px per km)
function abMap(c, t, v, o = {}) {
  const g = c.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, H); g.addColorStop(0, '#13243f'); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const cy = o.cy ?? (WIDE ? H * .58 : H * .52);
  const P = ([x, y]) => [CX + (x - v.x) * v.s, cy - (y - v.y) * v.s];
  // neighbouring land (BC to the west, Saskatchewan to the east) as a slightly lighter wash
  c.save(); c.fillStyle = '#101d33'; c.fillRect(0, 0, W, H); c.restore();
  // Alberta
  c.save(); c.beginPath(); ABK.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath();
  const lg = c.createLinearGradient(0, 0, W, H); lg.addColorStop(0, '#1d3354'); lg.addColorStop(1, '#172a47'); c.fillStyle = lg; c.fill(); c.lineWidth = 4; c.strokeStyle = 'rgba(255,255,255,.55)'; c.stroke(); c.restore();
  // Rockies (west edge) as soft ridges along the BC border: illustration of terrain
  if (o.mtn) { c.save(); c.globalAlpha = .5 * o.mtn; c.strokeStyle = '#c9d6e8'; c.lineWidth = 3; for (let i = 2; i < AB.length - 2; i += 2) { const q = P(ABK[i]); c.beginPath(); c.moveTo(q[0] + 6, q[1] + 18); c.lineTo(q[0] + 22, q[1] - 10); c.lineTo(q[0] + 38, q[1] + 18); c.stroke(); } c.restore(); }
  if (o.abLabel) M.text(c, 'ALBERTA', P([170, 520])[0], P([170, 520])[1], { size: WIDE ? 64 : 70, weight: 800, align: 'center', color: '#ffffff', alpha: .35 * o.abLabel });
  // band
  const bk = o.band ?? 1;
  if (bk > 0) { c.save(); smooth(c, BAND.map(P)); c.fillStyle = `rgba(159,227,255,${.26 * bk})`; c.fill(); c.lineWidth = 5; c.setLineDash([18, 12]); c.strokeStyle = `rgba(223,246,255,${.9 * bk})`; c.stroke(); c.setLineDash([]);
    // pulsing inner glow
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = .18 * bk * (.7 + .3 * Math.sin(t * 3)); c.fillStyle = ICE; smooth(c, BAND.map(P)); c.fill(); c.restore();
    // hail inside the band
    if (o.hail) { c.save(); smooth(c, BAND.map(P)); c.clip(); const bb = BAND.map(P), xs = bb.map(p => p[0]), ys = bb.map(p => p[1]);
      hail(c, t, o.hail * bk, { x0: Math.min(...xs) - 40, x1: Math.max(...xs) + 80, y0: Math.min(...ys) - 40, y1: Math.max(...ys) + 40, len: 22 }); c.restore(); }
    // lightning flicker
    if (o.flash) { const f = Math.max(0, Math.sin(t * 9.1) * Math.sin(t * 3.7)); if (f > .82) { c.save(); c.globalAlpha = (f - .82) * 3 * o.flash; c.fillStyle = '#ffffff'; smooth(c, BAND.map(P)); c.fill(); c.restore(); } } }
  if (o.bandLabel) { const q = P([-120, 120]); M.text(c, 'HAILSTORM\nALLEY'.split('\n')[0], q[0], q[1] - 10, { size: WIDE ? 58 : 60, weight: 900, align: 'right', color: ICEHI, alpha: o.bandLabel, stroke: 7, strokeColor: '#06101f' });
    M.text(c, 'ALLEY', q[0], q[1] + (WIDE ? 52 : 56), { size: WIDE ? 58 : 60, weight: 900, align: 'right', color: ICEHI, alpha: o.bandLabel, stroke: 7, strokeColor: '#06101f' }); }
  // route + pins
  if (o.route) { const R = ['HIGH RIVER', 'CALGARY', 'RED DEER', 'LACOMBE', 'ROCKY MOUNTAIN HOUSE'].map(n => TOWNS[n]); const segs = R.length - 1, pr = o.route * segs;
    c.save(); c.strokeStyle = GOLD; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); const a0 = P(R[0]); c.moveTo(a0[0], a0[1]);
    for (let i = 0; i < segs; i++) { const k = CL(pr - i); if (k <= 0) break; const a = P(R[i]), b = P(R[i + 1]); c.lineTo(M.lerp(a[0], b[0], k), M.lerp(a[1], b[1], k)); } c.stroke(); c.restore(); }
  const pins = o.pins || {};
  Object.entries(TOWNS).forEach(([n, p]) => { const k = pins[n] ?? 0; if (k <= 0) return; const q = P(p), d = M.ease.outBack(CL(k)), big = n === 'CALGARY';
    c.save(); c.globalAlpha = CL(k * 3); c.fillStyle = big ? GOLD : '#ffffff'; c.beginPath(); c.arc(q[0], q[1] - (1 - d) * 120, big ? 16 : 12, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = NAVY; c.stroke();
    const right = n === 'RED DEER' || n === 'HIGH RIVER' || n === 'LACOMBE' || n === 'EDMONTON' || (n === 'CALGARY' && !o.calLeft), dx = right ? 26 : -26;
    M.text(c, n, q[0] + dx, q[1] - (1 - d) * 120, { size: big ? (WIDE ? 44 : 48) : (WIDE ? 34 : 36), weight: 800, base: 'middle', align: right ? 'left' : 'right', color: big ? '#ffe9b8' : '#fff', stroke: 6, strokeColor: '#06101f' }); c.restore(); });
  if (o.ping) { const q = P([0, 0]); for (let k = 0; k < 3; k++) { const ph = ((t * .9 + k / 3) % 1); c.save(); c.strokeStyle = `rgba(255,209,102,${(1 - ph) * .9 * o.ping})`; c.lineWidth = 5; c.beginPath(); c.arc(q[0], q[1], 14 + ph * 90, 0, 7); c.stroke(); c.restore(); } }
}
const abView = p => ({ x: M.lerp(150, -10, p), y: M.lerp(420, 60, p), s: M.lerp(WIDE ? .72 : 1.18, WIDE ? 3.1 : 3.4, p) });
const abNote = c => note(c, 'band: approximate, after Western University\'s description');

// ---------- Calgary map (engine world) ----------
const G = () => window.GEO;
const COMMS = () => (G().communities.items || []);
const inSector = (it, secs) => secs.includes(((it.props || {}).sector) || '');
const NEWC = () => COMMS().filter(it => inSector(it, ['NORTH', 'NORTHEAST']) && ['DEVELOPING', 'COMPLETE'].includes((it.props || {}).srg));
const centroid = it => { const r = it.polys[0][0]; let x = 0, y = 0; r.forEach(p => { x += p[0]; y += p[1]; }); return [x / r.length, y / r.length]; };
function yycMap(c, cm, t, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 30000, far: 300000, max: .35, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: false, colors: COLS, rivers: true, riverW: 90, lrt: false, communities: false, roads: true });
  const hi = (secs, col, a) => COMMS().forEach(it => { if (!inSector(it, secs)) return; it.polys.forEach(poly => w.area(poly, { fill: col, alpha: .42 * a, stroke: col, strokeAlpha: .9 * a, sw: 2.5, order: 3 })); });
  if (o.ne2020) hi(['NORTHEAST'], GOLD, o.ne2020);
  if (o.ne2020line) COMMS().forEach(it => { if (!inSector(it, ['NORTHEAST'])) return; it.polys.forEach(poly => w.area(poly, { fill: null, stroke: GOLD, strokeAlpha: .85 * o.ne2020line, sw: 3, order: 5 })); });
  if (o.n2024) hi(['NORTH', 'NORTHEAST'], ORANGE, o.n2024);
  // farmland: newer north communities turn into field stripes; then pop back
  if (o.farm != null) { const list = NEWC(); list.forEach((it, i) => { const back = CL((o.back || 0) * list.length - i);
      it.polys.forEach(poly => { if (o.farm > 0 && back < 1) w.area(poly, { fill: (i % 2 ? FIELD : FIELD2), alpha: .95 * o.farm * (1 - back), order: 6, stroke: '#a9c27a', strokeAlpha: .5 * o.farm * (1 - back), sw: 2 });
        if (back > 0) w.area(poly, { fill: ORANGE, alpha: .55 * back, stroke: '#ffd9a8', strokeAlpha: back, sw: 3, order: 7 }); }); }); }
  if (o.lbl) o.lbl.forEach(([p, s, k, col]) => { if (k > 0) M.label(w, [p[0], p[1], 0], s, { size: WIDE ? 40 : 46, weight: 800, color: col || '#fff', alpha: Math.min(1, k), stroke: 7 }); });
  w.render(c, cm);
  // field stripes overlay texture (screen) is implied by colour; hail on top
  if (o.hail) hail(c, t, o.hail, { len: WIDE ? 24 : 30 });
}
const above = (p, h, back = .2) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1], 0] });
const NE = [6500, 7500], NC = [1500, 9500], AIR = [0, 14000];

// ---------- cutaways ----------
function mountains(c, t, d) { // west → east cross-section (illustration)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0c1a33'); g.addColorStop(1, '#1b3156'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const gy = WIDE ? 860 : 1300; c.fillStyle = '#26384f'; c.fillRect(0, gy, W, H - gy);
  c.fillStyle = '#4f6582'; c.beginPath(); c.moveTo(0, gy); const peaks = WIDE ? [[0, 420], [160, 560], [300, 380], [460, 600], [600, 470], [760, 760], [900, gy]] : [[0, 760], [120, 900], [240, 720], [380, 940], [480, 860], [600, 1150], [720, gy]];
  peaks.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(0, gy); c.closePath(); c.fill();
  c.fillStyle = '#e8eef7'; peaks.slice(1, -2).forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 40, y + 50); c.lineTo(x, y); c.lineTo(x + 40, y + 50); c.closePath(); c.fill(); });
  // storm cloud building over the plains
  const k = ease(t, .2, d * .6, 'outCubic'), cx0 = WIDE ? 1250 : 800, cy0 = WIDE ? 380 : 760, sz = (WIDE ? 1 : 1.05) * M.lerp(.4, 1, k);
  c.save(); c.globalAlpha = .95; c.fillStyle = '#9aa9bf'; [[0, 0, 220], [-180, 60, 150], [180, 60, 160], [-90, -110, 150], [100, -130, 140], [0, -230, 130]].forEach(([x, y, r]) => { c.beginPath(); c.arc(cx0 + x * sz, cy0 + y * sz, r * sz, 0, 7); c.fill(); });
  c.fillStyle = '#5d6c84'; c.fillRect(cx0 - 300 * sz, cy0 + 40 * sz, 600 * sz, 90 * sz); c.restore();
  if (k > .5) hail(c, t, (k - .5) * 2, { x0: cx0 - 260 * sz, x1: cx0 + 300 * sz, y0: cy0 + 120 * sz, y1: gy, len: 26 });
  // city on the plains
  c.fillStyle = '#ffd98a'; for (let i = 0; i < 14; i++) { const x = (WIDE ? 1020 : 640) + i * (WIDE ? 34 : 24), h = 20 + ((i * 37) % 60); c.globalAlpha = .8; c.fillRect(x, gy - h, WIDE ? 24 : 16, h); } c.globalAlpha = 1;
  M.text(c, 'ROCKY MOUNTAINS', WIDE ? 300 : 230, gy + 50, { size: WIDE ? 34 : 34, weight: 800, align: 'center', color: '#dfe7f2' });
  M.text(c, 'CALGARY', WIDE ? 1250 : 800, gy + 50, { size: WIDE ? 34 : 34, weight: 800, align: 'center', color: '#ffe9b8' });
  M.text(c, 'WEST', 40, gy + 120, { size: 28, weight: 700, color: '#9fb0c8' }); M.text(c, 'EAST', W - (WIDE ? 40 : 160), gy + 120, { size: 28, weight: 700, align: 'right', color: '#9fb0c8' });
  note(c, 'illustration, not to scale');
}
function house(c, t, d) { // siding peels, window cracks, car dents (illustration)
  navyBg(c); const gy = WIDE ? 900 : 1300, hx = WIDE ? 620 : 300, hw = WIDE ? 520 : 460, hh = WIDE ? 340 : 330, s = WIDE ? 1 : 1;
  c.fillStyle = '#22324a'; c.fillRect(0, gy, W, H - gy);
  // house body with siding rows
  c.fillStyle = '#c8d2de'; c.fillRect(hx, gy - hh, hw, hh); c.fillStyle = '#4c5d76'; c.beginPath(); c.moveTo(hx - 30, gy - hh); c.lineTo(hx + hw / 2, gy - hh - 170); c.lineTo(hx + hw + 30, gy - hh); c.closePath(); c.fill();
  const peel = ease(t, d * .15, d * .7, 'linear');
  for (let r = 0; r < 9; r++) { const y = gy - hh + 10 + r * (hh - 20) / 9; for (let k = 0; k < 6; k++) { const x = hx + k * hw / 6, gone = ((r * 7 + k * 3) % 10) / 10 < peel * .6;
      c.save(); if (gone) { c.translate(x + hw / 12, y + 10); c.rotate(.6 + ((r + k) % 3) * .3); c.globalAlpha = .35; c.fillStyle = '#8a97a8'; c.fillRect(-hw / 14, -6, hw / 7, 12); }
      else { c.strokeStyle = 'rgba(80,95,115,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x + hw / 6, y + 14); c.stroke(); } c.restore(); } }
  // window with crack
  const wx = hx + hw * .58, wy = gy - hh * .75, ww = hw * .26, wh = hh * .36; c.fillStyle = '#ffd98a'; c.fillRect(wx, wy, ww, wh);
  const ck = ease(t, d * .35, d * .5, 'outCubic'); if (ck > 0) { c.save(); c.strokeStyle = '#1a2433'; c.lineWidth = 3; c.globalAlpha = ck; const ox = wx + ww * .4, oy = wy + wh * .45; [[-1, -.8], [.9, -.6], [1, .7], [-.7, .9], [.1, 1], [-1, .2]].forEach(([a, b]) => { c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + a * ww * .55 * ck, oy + b * wh * .55 * ck); c.stroke(); }); c.restore(); }
  // car with dents
  const cx0 = WIDE ? 1340 : 560, cy0 = gy - 10; c.fillStyle = '#6e86a6'; M.rr(c, cx0, cy0 - 90, WIDE ? 380 : 360, 80, 18); c.fill(); M.rr(c, cx0 + 70, cy0 - 150, WIDE ? 220 : 210, 70, 22); c.fill();
  c.fillStyle = '#0b1220'; [[cx0 + 70, cy0 - 8], [cx0 + (WIDE ? 310 : 290), cy0 - 8]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); });
  const dk = ease(t, d * .3, d * .8, 'linear'); c.fillStyle = 'rgba(30,40,60,.55)'; for (let i = 0; i < Math.floor(dk * 14); i++) { c.beginPath(); c.arc(cx0 + 90 + (i * 53) % 200, cy0 - 140 + (i * 29) % 50, 6, 0, 7); c.fill(); }
  hail(c, t, 1, { len: WIDE ? 28 : 34 }); note(c, 'illustration');
}
function eggs(c, t, d) { navyBg(c); // one egg-sized hailstone + icon field of homes
  const k = ease(t, 0, .7, 'outBounce'), x = CX, y = M.lerp(-120, WIDE ? 330 : 640, k), r = WIDE ? 70 : 80;
  const pk = ease(t, d * .45, d * .95, 'linear');
  if (pk < .15 || WIDE) { c.save(); const g = c.createRadialGradient(x - r * .3, y - r * .4, r * .1, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#a9d8ef'); c.fillStyle = g; c.beginPath(); c.ellipse(WIDE ? x - 520 : x, y, r * .8, r, 0, 0, 7); c.fill(); c.restore(); }
  // homes icon field
  const cols = WIDE ? 22 : 12, rows = WIDE ? 6 : 8, gx = WIDE ? 330 : 90, gyy = WIDE ? 560 : 860, step = WIDE ? 62 : 70;
  for (let rr = 0; rr < rows; rr++) for (let cc = 0; cc < cols; cc++) { const i = rr * cols + cc, on = i / (rows * cols) < pk, px = gx + cc * step, py = gyy + rr * step;
    if (!WIDE && pk < .1) continue; c.save(); c.globalAlpha = on ? 1 : .25; c.fillStyle = on ? ORANGE : '#5f7fa8'; c.beginPath(); c.moveTo(px, py + 18); c.lineTo(px + 22, py); c.lineTo(px + 44, py + 18); c.lineTo(px + 44, py + 44); c.lineTo(px, py + 44); c.closePath(); c.fill(); c.restore(); }
  note(c, 'icons: illustration');
}
function bars(c, t, d) { navyBg(c);
  const x0 = WIDE ? 520 : 150, bw = WIDE ? 300 : 300, gap = WIDE ? 260 : 140, base = WIDE ? 860 : 1330, maxH = WIDE ? 520 : 720, vals = [1.2, 3.349];
  const p = [ease(t, .1, d * .35, 'outCubic'), ease(t, d * .2, d * .6, 'outCubic')];
  vals.forEach((v, i) => { const h = maxH * v / 3.5 * p[i], x = x0 + i * (bw + gap); c.fillStyle = i ? ORANGE : GOLD; M.rr(c, x, base - h, bw, Math.max(2, h), 14); c.fill();
    M.text(c, i ? '2024' : '2020', x + bw / 2, base + 20, { size: WIDE ? 56 : 60, weight: 800, align: 'center' });
    if (p[i] > .05) CNT(c, i ? 3.35 : 1.2, p[i], x + bw / 2, base - h - (WIDE ? 90 : 100), { size: WIDE ? 70 : 76, prefix: '$', suffix: 'B', decimals: i ? 2 : 1, slam: true }); });
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 - 40, base); c.lineTo(x0 + 2 * bw + gap + 40, base); c.stroke();
  M.text(c, 'CatIQ final estimate, Aug 2026', x0 + 1.5 * bw + gap, base + (WIDE ? 90 : 96), { size: WIDE ? 30 : 32, weight: 700, align: 'center', color: '#ffd9a8', alpha: ease(t, d * .5, d * .7) });
}

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = THUMB ? .78 : ease(t, 0, Math.max(d + .4, 2.6), 'outCubic');
    abMap(c, THUMB ? 2.2 : t, abView(p), { band: 1, hail: 1, flash: 1, pins: { CALGARY: THUMB ? 1 : 1 }, ping: 1, abLabel: 1 - p, mtn: .6 });
    if (THUMB) return;
    headline(c, t, 'Calgary sits right inside this', ['this']);
    abNote(c); north(c); src(c, ABC); },
  L1: (c, t, d) => { abMap(c, t, abView(1), { band: 1, hail: 1.3, flash: 1.5, pins: { CALGARY: 1 }, bandLabel: ease(t, .2, .7), mtn: .6 });
    band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .6);
    chip(c, 'ONE OF THE MOST SEVERE', WIDE ? 120 : 360, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'HAIL REGIONS IN THE WORLD', WIDE ? 205 : 450, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ICE, color: NAVY });
    abNote(c); north(c); src(c, 'Source: Western University, Northern Mesonet Project · ' + ABC); },
  L2: (c, t, d) => { const ord = ['HIGH RIVER', 'CALGARY', 'RED DEER', 'LACOMBE', 'ROCKY MOUNTAIN HOUSE'], step = d * .8 / 4, pins = {};
    ord.forEach((n, i) => pins[n] = ease(t, .1 + i * step, .1 + i * step + .4, 'linear'));
    abMap(c, t, { x: -15, y: 60, s: WIDE ? 3.2 : 3.6 }, { band: 1, hail: .5, pins, route: ease(t, .2, d * .85, 'linear'), mtn: .6, calLeft: false });
    abNote(c); north(c); src(c, 'Source: Western University, Northern Mesonet Project · ' + ABC); },
  L3: (c, t, d) => { const half = d * .52;
    if (t < half) { mountains(c, t, half); band(c, WIDE ? 20 : 220, WIDE ? 300 : 620, .55);
      chip(c, 'SEVERAL FACTORS COME TOGETHER', WIDE ? 120 : 360, ease(t, .2, .55, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 46 });
      chip(c, 'THE MOUNTAINS PLAY A ROLE', WIDE ? 205 : 455, ease(t, half * .5, half * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY });
      src(c, 'Source: Julian Brimelow, Northern Hail Project (CBC News)'); }
    else { const tt = t - half; abMap(c, t, abView(1), { band: .6, hail: .6, pins: { CALGARY: 1 }, mtn: .6 }); c.fillStyle = 'rgba(7,13,24,.62)'; c.fillRect(0, 0, W, H);
      const cw = WIDE ? 1100 : 900, ch = WIDE ? 470 : 560, x = CX - cw / 2, y = WIDE ? 280 : 560, k = ease(tt, 0, .45, 'outCubic');
      c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = ICE; c.stroke();
      M.text(c, 'CALGARY', CX, y + (WIDE ? 70 : 80), { size: WIDE ? 100 : 104, weight: 900, align: 'center', color: NAVY, shadow: false });
      M.text(c, '"the hailstorm capital', CX, y + (WIDE ? 220 : 250), { size: WIDE ? 66 : 72, weight: 800, align: 'center', color: '#1d4f73', shadow: false, alpha: ease(tt, .3, .7) });
      M.text(c, 'of Canada"', CX, y + (WIDE ? 300 : 340), { size: WIDE ? 66 : 72, weight: 800, align: 'center', color: '#1d4f73', shadow: false, alpha: ease(tt, .3, .7) });
      M.text(c, 'Western University', CX, y + (WIDE ? 400 : 460), { size: WIDE ? 40 : 44, weight: 600, align: 'center', color: '#3b4656', shadow: false, alpha: ease(tt, .6, 1) }); c.restore();
      src(c, 'Source: Western University, Northern Mesonet Project'); } },
  L4: (c, t, d) => { navyBg(c); const x0 = WIDE ? 260 : 90, x1 = WIDE ? 1660 : 990, base = WIDE ? 760 : 1180, amp = WIDE ? 380 : 520, p = ease(t, .1, d * .85, 'linear');
    // season ribbon (shape: illustration)
    c.save(); c.beginPath(); const N = 80; for (let i = 0; i <= N * p; i++) { const u = i / N, x = M.lerp(x0, x1, u), y = base - amp * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.05)), 2) * (u < .55 ? 1 : 1 - (u - .55) * .9); i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.lineWidth = 14; c.lineCap = 'round'; c.strokeStyle = ICE; c.stroke(); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, base); c.lineTo(x1, base); c.stroke();
    [['JUNE', 'STARTS · EARLY JUNE', .12], ['JULY', 'PEAKS · JULY', .5], ['AUGUST', 'TAPERS OFF · AUGUST', .86]].forEach(([m, s, u], i) => { const x = M.lerp(x0, x1, u), k = ease(t, .2 + i * d * .28, .5 + i * d * .28, 'outBack');
      M.text(c, m, x, base + 30, { size: WIDE ? 54 : 52, weight: 800, align: 'center', alpha: CL(k) });
      chip(c, s, WIDE ? 160 + i * 90 : 330 + i * 100, k, { bg: i === 1 ? ICE : '#ffffff', color: NAVY, size: WIDE ? 44 : 48 }); });
    note(c, 'shape: illustration'); src(c, 'Source: Julian Brimelow, Northern Hail Project (CBC News)'); },
  L5: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    yycMap(c, above([M.lerp(0, NE[0], p), M.lerp(1000, NE[1], p)], M.lerp(WIDE ? 52000 : 62000, WIDE ? 34000 : 42000, p), .12), t,
      { ne2020: ease(t, .4, 1.2), hail: ease(t, .6, 1.4), lbl: [[[NE[0] + 2000, NE[1] + 2500], 'NORTHEAST', ease(t, .8, 1.3), '#ffe9b8'], [[AIR[0], AIR[1] - 600], '↑ AIRDRIE', ease(t, d * .65, d * .75)], [[-12000, 15000], 'ROCKY VIEW COUNTY', ease(t, d * .75, d * .85), '#c9d3e0']] });
    band(c, WIDE ? 20 : 220, WIDE ? 420 : 780, .62);
    stamp(c, 'JUNE 13, 2020', t, .15, CX, WIDE ? 120 : 400, WIDE ? 84 : 92);
    chip(c, 'TENNIS-BALL HAIL', WIDE ? 230 : 540, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: ICE, color: NAVY });
    chip(c, 'NE CALGARY · AIRDRIE · ROCKY VIEW COUNTY', WIDE ? 315 : 640, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 40 });
    north(c); note(c, "shaded: the City's Northeast sector, approximate, not the exact hail path"); src(c, MAPC + ' · Source: CBC News'); },
  L6: (c, t, d) => { house(c, t, d); band(c, WIDE ? 10 : 200, WIDE ? 330 : 700, .6);
    CNT(c, 70000, ease(t, d * .3, d * .7, 'outCubic'), CX, WIDE ? 40 : 300, { size: WIDE ? 150 : 160, suffix: '+', slam: true, decimals: 0 });
    chip(c, 'HOMES AND VEHICLES DAMAGED', WIDE ? 240 : 530, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    src(c, 'Source: CBC News (July 2020), citing the Insurance Bureau of Canada'); },
  L7: (c, t, d) => { yycMap(c, above(NE, WIDE ? 36000 : 44000, .12), t, { ne2020: .6 }); c.fillStyle = 'rgba(7,13,24,.7)'; c.fillRect(0, 0, W, H);
    CNT(c, 1.2, ease(t, .1, d * .35, 'outCubic'), CX, WIDE ? 200 : 450, { size: WIDE ? 200 : 210, prefix: '$', suffix: 'B', decimals: 1, slam: true });
    chip(c, 'INSURED DAMAGE (ABOUT)', WIDE ? 450 : 730, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'AT THE TIME:', WIDE ? 560 : 870, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: 'rgba(7,13,24,.9)', color: '#ffe9b8' });
    chip(c, 'COSTLIEST HAILSTORM', WIDE ? 650 : 970, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'IN CANADIAN HISTORY', WIDE ? 740 : 1070, ease(t, d * .65, d * .65 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    src(c, 'Sources: CBC News · Global News / Canadian Press (July 2020), citing the Insurance Bureau of Canada'); },
  L8: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    yycMap(c, above([M.lerp(NE[0], NC[0], p), M.lerp(NE[1], NC[1], p)], M.lerp(WIDE ? 34000 : 42000, WIDE ? 40000 : 48000, p), .12), t,
      { ne2020line: 1, n2024: ease(t, d * .3, d * .6), hail: ease(t, d * .35, d * .6) });
    band(c, WIDE ? 20 : 220, WIDE ? 330 : 700, .62);
    stamp(c, 'AUG 5, 2024', t, .15, CX, WIDE ? 120 : 400, WIDE ? 84 : 92, ORANGE);
    chip(c, 'THE SAME AREA OF NORTH CALGARY', WIDE ? 235 : 545, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 46 });
    north(c); note(c, "shaded: the City's North and Northeast sectors, approximate, not the exact hail path"); src(c, MAPC + ' · Source: Insurance Bureau of Canada'); },
  L9: (c, t, d) => { eggs(c, t, d); band(c, WIDE ? 10 : 200, WIDE ? 470 : 820, .55);
    chip(c, 'HAILSTONES THE SIZE OF CHICKEN EGGS', WIDE ? 110 : 330, ease(t, .4, .75, 'outBack'), { bg: ICE, color: NAVY, size: WIDE ? 46 : 42 });
    CNT(c, 60000, ease(t, d * .45, d * .85, 'outCubic'), CX, WIDE ? 200 : 440, { size: WIDE ? 130 : 140, slam: true, decimals: 0, prefix: 'NEARLY ' });
    chip(c, 'HOMES IN THE CALGARY AREA AFFECTED', WIDE ? 380 : 640, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 42 });
    src(c, 'Sources: Insurance Bureau of Canada (Sep 2024, Feb 2025), citing Environment and Climate Change Canada'); },
  L10: (c, t, d) => { bars(c, t, d); band(c, WIDE ? 10 : 200, WIDE ? 250 : 600, .5);
    chip(c, "CANADA'S LARGEST HAIL CATASTROPHE", WIDE ? 90 : 300, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 46 : 42 });
    chip(c, '2ND-COSTLIEST DISASTER IN CANADIAN HISTORY', WIDE ? 175 : 395, ease(t, d * .68, d * .68 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 42 : 38 });
    chip(c, '(INSURED LOSSES)', WIDE ? 250 : 480, ease(t, d * .72, d * .72 + .35, 'outBack'), { bg: 'rgba(7,13,24,.9)', color: '#dfe7f2', size: WIDE ? 36 : 48 });
    src(c, 'Sources: CatIQ (Aug 5, 2026) · Insurance Bureau of Canada · insured losses, not adjusted for inflation'); },
  L11: (c, t, d) => { const f = ease(t, d * .3, d * .75, 'inOutSine');
    yycMap(c, above(NC, WIDE ? 40000 : 48000, .12), t, { farm: f, n2024: .35 * (1 - f) });
    band(c, WIDE ? 20 : 220, WIDE ? 330 : 700, .62);
    chip(c, "HERE'S THE TWIST", WIDE ? 110 : 340, ease(t, .1, .45, 'outBack'), { bg: GOLD, color: NAVY });
    stamp(c, '40 YEARS EARLIER', t, d * .35, CX, WIDE ? 220 : 480, WIDE ? 76 : 80, FIELD2);
    chip(c, 'MOSTLY FARMLAND', WIDE ? 310 : 610, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#c9e29a', color: NAVY });
    north(c); note(c, 'illustration of an analysis cited by the Insurance Bureau of Canada'); src(c, MAPC + ' · Source: Insurance Bureau of Canada (Feb 2025)'); },
  L12: (c, t, d) => { yycMap(c, above(NC, WIDE ? 40000 : 48000, .12), t, { farm: 1, back: ease(t, .1, d * .85, 'linear'), hail: ease(t, d * .6, d) });
    band(c, WIDE ? 20 : 220, WIDE ? 250 : 560, .62);
    chip(c, 'NEW NEIGHBOURHOODS', WIDE ? 120 : 360, ease(t, .2, .55, 'outBack'), { bg: ORANGE, color: NAVY });
    north(c); note(c, "communities shown: the City's 'developing' communities in north Calgary; not the exact path"); src(c, MAPC + ' · Source: Insurance Bureau of Canada (Feb 2025)'); },
  Q: (c, t, d) => { yycMap(c, above(NC, WIDE ? 36000 : 44000, .12), t + 2, { n2024: .5, hail: .7 }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .7);
    M.kinetic(c, 'Has hail ever hit your home or car?', t, CX, WIDE ? 150 : 330, { size: WIDE ? 116 : 120, maxW: WIDE ? 1500 : 860, highlight: ['hail', 'home', 'car?'], every: .07 }); },
  C: (c, t, d) => { yycMap(c, above(NC, WIDE ? 36000 : 44000, .12), t + 4, { n2024: .5, hail: .7 }); c.fillStyle = 'rgba(7,13,24,.88)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Has hail ever hit your home or car? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['hail', 'Yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .3 }, L1: { kind: 'dissolve', dur: .35 }, L2: { kind: 'wipe', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'whip', dur: .35 },
  L5: { kind: 'push', dur: .4 }, L6: { kind: 'whip', dur: .35 }, L7: { kind: 'push', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'whip', dur: .35 },
  L10: { kind: 'zoom', dur: .4 }, L11: { kind: 'dissolve', dur: .45 }, L12: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.9)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'CALGARY IS IN', 70, 150, { size: 120, weight: 900, color: '#fff' }); M.text(c, 'HAILSTORM', 70, 300, { size: 190, weight: 900, color: ICE }); M.text(c, 'ALLEY', 70, 500, { size: 190, weight: 900, color: ICE }); }
  else { band(c, 240, 1080, .7); M.text(c, 'CALGARY IS IN', CX, 330, { size: 116, weight: 900, align: 'center', color: '#fff', maxW: 940 }); M.text(c, 'HAILSTORM', CX, 480, { size: 190, weight: 900, align: 'center', color: ICE, maxW: 940 }); M.text(c, 'ALLEY', CX, 690, { size: 210, weight: 900, align: 'center', color: ICE, maxW: 940 }); } }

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
    if (!last && info.index > 0) M.caption(c, capAt(t), W, H, WIDE ? {} : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'rain', gain: -16, dur: 2.5 }, { t: .4, sfx: 'swell', gain: -16, dur: 2 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') { at(1.0, 'ticks', -16, { dur: 1.2 }); }
    if (id === 'L1') { at(0, 'rain', -17, { dur: d }); at(d * .35, 'pop', -12); at(d * .45, 'pop', -12); }
    if (id === 'L2') { for (let k = 0; k < 5; k++) at(.1 + k * d * .2, 'thud', -14); }
    if (id === 'L3') { at(.2, 'pop', -12); at(d * .26, 'pop', -12); at(d * .3, 'rain', -18, { dur: d * .2 }); at(d * .52, 'shutter', -14); }
    if (id === 'L4') { at(.2, 'pop', -12); at(d * .3, 'pop', -12); at(d * .58, 'pop', -12); }
    if (id === 'L5') { at(.15, 'stamp', -8); at(.6, 'rain', -14, { dur: d - .6 }); at(.8, 'ticks', -14, { dur: d * .5 }); at(d * .35, 'pop', -12); at(d * .6, 'pop', -12); }
    if (id === 'L6') { at(0, 'rain', -14, { dur: d }); at(d * .4, 'impact', -14); at(d * .3, 'ticks', -15, { dur: d * .4 }); at(d * .7, 'impact', -11); at(d * .55, 'pop', -12); }
    if (id === 'L7') { at(.1, 'ticks', -15, { dur: d * .25 }); at(d * .35, 'impact', -10); at(d * .25, 'pop', -12); at(d * .55, 'pop', -12); at(d * .65, 'pop', -12); }
    if (id === 'L8') { at(.15, 'stamp', -8); at(d * .35, 'rain', -14, { dur: d * .6 }); at(d * .4, 'ticks', -14, { dur: d * .4 }); at(d * .5, 'pop', -12); }
    if (id === 'L9') { at(.6, 'thud', -8); at(.4, 'pop', -12); at(d * .45, 'ticks', -15, { dur: d * .4 }); at(d * .85, 'impact', -11); at(d * .6, 'pop', -12); }
    if (id === 'L10') { at(.1, 'ticks', -15, { dur: d * .5 }); at(d * .35, 'impact', -11); at(d * .6, 'impact', -10); at(d * .45, 'pop', -12); at(d * .68, 'pop', -12); }
    if (id === 'L11') { at(0, 'riser', -18, { dur: d * .35 }); at(.1, 'pop', -12); at(d * .35, 'stamp', -8); at(d * .6, 'pop', -12); at(d * .3, 'swell', -18, { dur: d * .5 }); }
    if (id === 'L12') { at(.2, 'pop', -12); for (let k = 0; k < 8; k++) at(.3 + k * d * .1, 'tick', -18); at(d * .6, 'rain', -17, { dur: d * .4 }); }
    if (id === 'Q') { at(0, 'swell', -20, { dur: d }); at(0, 'rain', -20, { dur: d }); }
    if (id === 'C') { at(0, 'ping', -12); }
  });
  return cues; };
window.TOTAL = () => S.total;
