/* 2026-12-01 FLAGSHIP: "This Hill Was Almost a Suburb: How Calgarians Saved Nose Hill" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: night map of today's Calgary (north up), Nose Hill Park's real outline (OSM). Frame 0: the hill is covered
 * with a drawn grid of house lots (illustration) that wipes away to green; the grid creeps back in 1979 and is wiped again by the "no" vote;
 * in 1989 the park fills green and stays; at the end the 12 bordering communities light up one by one (cumulative reveal, 0b.2b).
 * Borrowed: Data Explainer counters (11+ km², 10,500+ years, 8, $26.6M), Civic Analyst document card (citizens' brief / landmark sign),
 * stamps for dates, the march animated along the real John Laurie Boulevard NW, cutaways (tipi-ring hilltop, fescue grassland).
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-01-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 170, chip: 44, src: [48, H - 40], fov: 46 }
               : { hookY: 330, hook: 132, stampY: 380, chip: 50, src: [60, 1462], fov: 62 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-12 = L0-L12, 13 = Q, 14 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.2, 6.0, 7.0, 6.0, 6.0, 7.2, 8.0, 4.2, 5.0, 6.6, 9.8, 6.0, 4.8, 1.6, 2.8];
const LINES = {
 L0: 'This hill was almost a suburb.',
 L1: "Nose Hill Park covers more than eleven square kilometres. It's the largest City of Calgary park.",
 L2: 'People have lived in this area for at least ten thousand five hundred years, and there are tipi rings on the hill.',
 L3: 'On the hill, a Blackfoot Confederacy landmark sign gives its Blackfoot name, which means Look Out Hill.',
 L4: 'In nineteen sixty-two, the Calgary Local Council of Women named Nose Hill as a possible park.',
 L5: 'But much of the land was privately owned. In nineteen seventy-two, City Council turned down a plan to develop it.',
 L6: "Residents from eight communities met in Thorncliffe and sent City Council a citizens' brief. Council set up a park steering committee.",
 L7: 'In nineteen seventy-nine, landowners asked to rezone land on the hill.',
 L8: 'Thousands of Calgarians signed a petition and marched along John Laurie Boulevard.',
 L9: 'City Council voted against any rezoning. In nineteen eighty, it adopted the first master plan for Nose Hill Park.',
 L10: 'Buying the land took years. In nineteen eighty-nine, the City and the Province shared the twenty-six point six million dollar cost, and the hill became public land.',
 L11: 'Today it contains one of the most significant examples of fescue grassland left on the Canadian prairies.',
 L12: 'The hill that was almost a suburb is now a park surrounded by twelve communities.',
 Q: 'Have you walked Nose Hill?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 13, C: 14 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'],
                short: ['L0','L1','L5','L7','L8','L9','L10','L12','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L4', 'L11'].includes(ORDER[i + 1]) ? .7 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', GRASS = '#7fd08a', DEAD = '#7d8694', RIVER = '#5fb3ff', LOT = '#f2a65a';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const FONHS = 'Source: Friends of Nose Hill Society';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#3a4a60', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const NH = () => window.GEO.parks.find(p => p.name === 'Nose Hill Park');
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const NHC = [-2700, 7300];                 // centre of the park outline (bbox x -4718..-792, y 5009..9727)
const inPoly = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
let LOTS = null;                            // drawn house lots inside the real park outline (illustration of "a suburb")
const lots = () => { if (LOTS) return LOTS; LOTS = []; const ring = NH().polys[0][0], step = 150, s = 52;
  for (let x = -4700; x < -800; x += step) for (let y = 5000; y < 9740; y += step) { const xx = x + ((Math.round(y / step) % 2) ? step / 2 : 0);
    if (inPoly(ring, xx, y) && inPoly(ring, xx - s, y - s) && inPoly(ring, xx + s, y + s)) LOTS.push([xx, y]); }
  return LOTS; };
const COMM = [ // the 12 communities around the park (City of Calgary: 12; names as listed by CREB, 2017), polygons from City Open Data
  ['EDGEMONT', 'EDGEMONT'], ['DALHOUSIE', 'DALHOUSIE'], ['BRENTWOOD', 'BRENTWOOD'], ['CHARLESWOOD', 'CHARLESWOOD'], ['COLLINGWOOD', 'COLLINGWOOD'],
  ['CAMBRIAN HEIGHTS', 'CAMBRIAN\nHEIGHTS'], ['NORTH HAVEN', 'NORTH\nHAVEN'], ['THORNCLIFFE', 'THORNCLIFFE'], ['HUNTINGTON HILLS', 'HUNTINGTON\nHILLS'],
  ['BEDDINGTON HEIGHTS', 'BEDDINGTON\nHEIGHTS'], ['SANDSTONE VALLEY', 'SANDSTONE\nVALLEY'], ['MACEWAN GLEN', 'MACEWAN'] ];
const commItem = n => window.GEO.communities.items.find(it => it.name === n);
const centroid = it => { let sx = 0, sy = 0, n = 0; it.polys.forEach(p => p[0].forEach(q => { sx += q[0]; sy += q[1]; n++; })); return [sx / n, sy / n]; };
let JL = null;   // John Laurie Boulevard NW, the stretch along the park's south side, west to east
const johnLaurie = () => { if (JL) return JL; const pts = []; window.GEO.roads.filter(r => r.name === 'John Laurie Boulevard NW').forEach(r => r.lines.forEach(l => l.forEach(p => { if (p[0] > -5200 && p[0] < -300 && p[1] < 6400) pts.push(p); })));
  pts.sort((a, b) => a[0] - b[0]); const out = []; pts.forEach(p => { if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) > 60) out.push(p); }); JL = out; return JL; };
const BND = () => { const b = window.GEO.boundary[0]; let best = b[0]; (Array.isArray(b[0][0]) ? b : [b]).forEach(r => { if (r.length > best.length) best = r; }); return Array.isArray(best[0]) ? best : b; };
const RV = name => (M.geo.river(name) || { lines: [] }).lines;

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const above = (p, h, back = .35, o = {}) => cam({ pos: [p[0] + (o.dx || 0), p[1] - h * back, h], look: [p[0], p[1] + (o.ahead || 0), 0] });
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, dy = 0) => M.source(c, s, L.src[0], L.src[1] - dy, { size: 20, maxW: WIDE ? 1500 : 860 });
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const north = c => { const nx = WIDE ? W - 90 : W - 190, ny = WIDE ? 170 : 1190; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) { const oo = Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o); if (!WIDE) oo.size = Math.max(48, oo.size); M.chip(c, s, o.x ?? CX, y, oo); } };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 96 : 110);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.86)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 78 : 1500, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 760, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1250 : 860, t0: -0.12, every: .09, highlight: hl }); }
const lbl = (w, p, s, k, o = {}) => { if (k <= 0) return; w.at([p[0], p[1], 0], (ctx, sp) => s.split('\n').forEach((ln, i) => M.text(ctx, ln, sp.x, sp.y + i * (o.size || 44) * 1.08, { size: o.size || (WIDE ? 44 : 50), weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, k), shadow: false, color: o.color || '#fff' }))); };

// ---------- the night map (MAP-A: north up, gold city limit, Bow, Nose Hill outline) ----------
// o.lots: 0..1 how much of the lot grid is shown (wipe from east to west when o.wipe); o.park: green fill 0..1; o.parkCol; o.outline
function map(c, cm, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 20000, far: 240000, max: .45, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: false, colors: COLS, riverW: 120, lrt: false, communities: false });
  w.line(BND(), { wm: 200, color: GOLD, order: 6, alpha: .7, minPx: 2 });
  ['Bow River', 'Elbow River'].forEach(n => RV(n).forEach(l => w.line(l, { wm: 160, color: RIVER, order: 4, alpha: .55, minPx: 1.6 })));
  const ring = NH().polys[0][0];
  if (o.park) w.area(ring, { fill: o.parkCol || GRASS, alpha: .62 * o.park, order: 7, stroke: o.parkCol || GRASS, strokeAlpha: Math.min(1, o.park), sw: 5 });
  w.area(ring, { fill: null, alpha: 0, order: 8, stroke: o.outline || '#ffffff', strokeAlpha: o.outlineA ?? .9, sw: 4 });
  if (o.lots) { const xs = lots(); const x0 = -4718, x1 = -792;
    xs.forEach(([x, y], i) => { const f = (x - x0) / (x1 - x0); // wipe progress: lots disappear from east to west when o.wipe, appear west to east when o.grow
      let a = o.lots; if (o.wipe != null) a *= CL((1 - f) - o.wipe * 1.2 + .2, 0, 1) > 0 ? CL(((1 - f) - (o.wipe * 1.25 - .25)) * 6, 0, 1) : 0;
      if (o.grow != null) a *= CL((o.grow * 1.25 - f) * 6, 0, 1);
      if (a <= .01) return; const s = 50; w.area([[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]], { fill: LOT, alpha: .85 * a, order: 9 }); }); }
  if (o.comms) o.comms.forEach(([n, lab, k]) => { if (k <= 0) return; const it = commItem(n); if (!it) return; it.polys.forEach(p => w.area(p[0], { fill: GOLD, alpha: .28 * k, order: 5, stroke: GOLD, strokeAlpha: .9 * k, sw: 3 }));
    if (lab) lbl(w, (o.commAt && o.commAt[n]) || centroid(it), lab, k, { size: o.bigLabel ? (WIDE ? 44 : 50) : (WIDE ? 32 : 34), color: '#ffe9b8' }); });
  if (o.route != null) { const r = johnLaurie(), n = Math.max(2, Math.round(r.length * o.route)); if (n > 1) w.line(r.slice(0, n), { wm: 90, color: '#ffffff', order: 10, alpha: .95, minPx: 4, dash: [16, 12] });
    if (o.walkers) for (let k = 0; k < 14; k++) { const f = ((o.walkers + k / 14) % 1) * o.route, i = Math.min(r.length - 1, Math.floor(f * (r.length - 1))); const p = r[i];
      w.at([p[0], p[1] + 70, 0], (ctx, sp) => { ctx.fillStyle = k % 3 ? '#ffffff' : GOLD; ctx.beginPath(); ctx.arc(sp.x, sp.y, WIDE ? 6 : 7, 0, 7); ctx.fill(); }); } }
  if (o.label) lbl(w, o.labelAt || [NHC[0], NHC[1] + 400], o.label, o.labelK ?? 1, { size: WIDE ? 54 : 62, color: o.labelCol || '#fff' });
  if (o.extra) o.extra(w);
  w.render(c, cm);
}
const focus = (p, h, back = .18) => WIDE ? above(p, h * .62, back) : above(p, h, back);
const HILLCAM = (h, p = NHC) => focus(WIDE ? [p[0], p[1] + h * .025] : p, h * (WIDE ? .72 : .6));

// ---------- illustrations ----------
function hilltop(c, t, d) { // the hill at dusk with a ring of stones (illustration)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2f55'); g.addColorStop(.55, '#c9875a'); g.addColorStop(1, '#3b3a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const gy = WIDE ? 760 : 1180, drift = t * 6;
  c.fillStyle = '#6b6a44'; c.beginPath(); c.moveTo(0, gy + 60); c.bezierCurveTo(W * .3, gy - 90, W * .65, gy - 70, W, gy + 40); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
  c.fillStyle = '#545534'; c.fillRect(0, gy + 120, W, H);
  // stones in a ring, drawn in perspective, appearing one by one
  const rx = WIDE ? 330 : 300, ry = WIDE ? 90 : 95, cx = WIDE ? 1220 : CX, cy = gy + (WIDE ? 150 : 200), n = 22;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = ease(t, .2 + i * .05, .5 + i * .05, 'outBack'); if (k <= 0) continue;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, s = (WIDE ? 20 : 22) * (1 + Math.sin(a) * .25) * k;
    c.fillStyle = '#b8b2a2'; c.beginPath(); c.ellipse(x, y, s * 1.3, s * .8, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + s * .5, s * 1.3, s * .35, 0, 0, 7); c.fill(); }
  // grass strokes
  c.save(); c.strokeStyle = 'rgba(214,205,140,.55)'; c.lineWidth = 3; for (let i = 0; i < 160; i++) { const x = (i * 97.3 + drift) % W, y = gy + 140 + (i * 53) % (H - gy - 140), sw = Math.sin(t * 2 + i) * 6; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw, y - 16, x + sw * 1.6, y - 34); c.stroke(); } c.restore();
  note(c, 'illustration');
}
function fescue(c, t, d) { // rough fescue grassland swaying in the wind (illustration), city far below
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a4d7a'); g.addColorStop(.6, '#a9c4d8'); g.addColorStop(1, '#d8cf9c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // distant downtown silhouette (generic low skyline band, not specific buildings) and mountains
  const hy = WIDE ? 640 : 1040; c.fillStyle = '#7f95ab'; c.beginPath(); c.moveTo(0, hy); for (let x = 0; x <= W; x += 40) c.lineTo(x, hy - 60 - Math.abs(Math.sin(x * .004)) * 90); c.lineTo(W, hy); c.closePath(); c.fill();
  c.fillStyle = '#b9a96a'; c.fillRect(0, hy, W, H - hy);
  for (let layer = 0; layer < 3; layer++) { const n = WIDE ? 220 : 170, base = hy + 30 + layer * (WIDE ? 130 : 230), len = (WIDE ? 70 : 90) * (1 + layer * .6);
    c.save(); c.strokeStyle = ['#a89b5c', '#c4b36e', '#e0cf86'][layer]; c.lineWidth = 2 + layer * 1.5;
    for (let i = 0; i < n; i++) { const x = (i * 131.7 + layer * 41) % (W + 40) - 20, y = base + (i * 37) % (WIDE ? 120 : 220), sw = Math.sin(t * 1.6 + i * .3 + layer) * (8 + layer * 6);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * .5, y - len * .5, x + sw, y - len); c.stroke(); } c.restore(); }
  note(c, 'illustration');
}
function card(c, t, d, o) { // a document / sign card
  const cw = WIDE ? 1000 : 900, ch = WIDE ? 560 : 640, x = (WIDE ? W * .62 : CX) - cw / 2, y = WIDE ? 300 : 560, k = ease(t, .1, .6, 'outCubic');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = o.bg || '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = o.edge || GOLD; c.stroke();
  (o.lines || []).forEach((ln, i) => { const a = ease(t, .4 + i * .35, .8 + i * .35); M.text(c, ln.s, x + cw / 2, y + ln.y, { size: ln.size, weight: ln.w || 800, align: 'center', color: ln.col || '#111a26', shadow: false, alpha: a, maxW: cw - 70 }); });
  c.restore(); }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = THUMB ? .7 : ease(t, 0, Math.min(d + .3, 2.8), 'outCubic'), wipe = THUMB ? 0 : ease(t, Math.max(.9, d * .55), d + .25, 'inOutSine');
    // frame 0: the hill covered with house lots, the camera pushing in; the lots wipe away to grass
    map(c, HILLCAM(M.lerp(WIDE ? 30000 : 26000, WIDE ? 19000 : 16000, p)), { lots: 1, wipe, park: wipe, label: THUMB ? null : 'NOSE HILL', labelAt: [NHC[0], NHC[1] - (WIDE ? 1600 : 1000)], labelK: ease(t, .2, .6) });
    if (THUMB) return;
    headline(c, t, 'This hill was almost a suburb', ['almost', 'suburb']);
    note(c, 'house lots: illustration'); north(c); src(c, MAPC); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    map(c, HILLCAM(M.lerp(16000, 21000, p)), { park: 1, label: 'NOSE HILL PARK', labelAt: [NHC[0], NHC[1] - 300] });
    band(c, WIDE ? 20 : 220, WIDE ? 360 : 700, .62);
    M.counter(c, 11, ease(t, .15, d * .45, 'outCubic'), CX, WIDE ? 70 : 280, { size: WIDE ? 170 : 180, color: GRASS, suffix: '+ km²', slam: true, decimals: 0 });
    chip(c, 'LARGEST CITY OF CALGARY PARK', WIDE ? 300 : 560, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GRASS, color: NAVY, size: WIDE ? 46 : 44 });
    north(c); src(c, MAPC + ' · Source: City of Calgary'); },
  L2: (c, t, d) => { hilltop(c, t, d);
    M.counter(c, 10500, ease(t, .2, d * .45, 'outCubic'), WIDE ? 560 : CX, WIDE ? 110 : 300, { size: WIDE ? 170 : 170, color: '#ffe0a8', suffix: '+', slam: true, decimals: 0 });
    M.text(c, 'YEARS', WIDE ? 560 : CX, WIDE ? 300 : 490, { size: WIDE ? 70 : 76, weight: 800, align: 'center', alpha: ease(t, .4, .8) });
    chip(c, 'TIPI RINGS ON THE HILL', WIDE ? 420 : 640, ease(t, d * .58, d * .58 + .35, 'outBack'), { x: WIDE ? 560 : CX, bg: '#ffffff', color: NAVY });
    src(c, 'Source: City of Calgary'); },
  L3: (c, t, d) => { map(c, HILLCAM(M.lerp(18000, 15500, ease(t, 0, d))), { park: 1, outline: GOLD }); c.fillStyle = 'rgba(7,13,24,.55)'; c.fillRect(0, 0, W, H);
    card(c, t, d, { lines: [ { s: "Ootssapi'tomowa", y: WIDE ? 170 : 200, size: WIDE ? 92 : 84 }, { s: 'LOOK OUT HILL', y: WIDE ? 320 : 360, size: WIDE ? 84 : 80, col: '#b5651d' },
      { s: 'Blackfoot name', y: WIDE ? 430 : 480, size: WIDE ? 36 : 38, w: 700, col: '#3b4656' }, { s: 'Siksikaitsitapi landmark sign (City of Calgary)', y: WIDE ? 480 : 540, size: WIDE ? 30 : 32, w: 600, col: '#3b4656' } ] });
    north(c); src(c, MAPC + ' · Source: Siksikaitsitapi landmark interpretive sign (City of Calgary)'); },
  L4: (c, t, d) => { map(c, HILLCAM(M.lerp(22000, 18000, ease(t, 0, d))), { park: .35 * ease(t, .6, 1.4), outline: GOLD, outlineA: .5 + .5 * Math.abs(Math.sin(t * 3)) });
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 720, .62);
    stamp(c, '1962', t, .2);
    chip(c, 'CALGARY LOCAL COUNCIL OF WOMEN', L.stampY + (WIDE ? 115 : 135), ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 46 : 40 });
    chip(c, 'NAMED AS A POSSIBLE PARK', L.stampY + (WIDE ? 200 : 235), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GRASS, color: NAVY, size: WIDE ? 46 : 44 });
    north(c); src(c, MAPC + ' · ' + FONHS); },
  L5: (c, t, d) => { map(c, HILLCAM(M.lerp(17000, 19000, ease(t, 0, d))), { park: 0, outline: ORANGE, lots: ease(t, d * .1, d * .45) * .45 });
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 740, .62);
    chip(c, 'MUCH OF IT PRIVATELY OWNED', WIDE ? 110 : 330, ease(t, .3, .7, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 46 : 44 });
    stamp(c, '1972', t, d * .45, CX, WIDE ? 215 : 460);
    chip(c, 'COUNCIL TURNED DOWN', WIDE ? 315 : 575, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 44 });
    chip(c, 'A DEVELOPMENT PLAN', WIDE ? 390 : 665, ease(t, d * .74, d * .74 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 44 });
    note(c, 'house lots: illustration'); north(c); src(c, MAPC + ' · ' + FONHS); },
  L6: (c, t, d) => { const th = centroid(commItem('THORNCLIFFE')), cut = d * .5;
    if (t < cut) { map(c, focus([M.lerp(NHC[0], th[0], ease(t, 0, cut)), M.lerp(NHC[1], th[1], ease(t, 0, cut)), 0], M.lerp(13000, 9000, ease(t, 0, cut))), { park: .25, outline: GOLD,
        comms: [['THORNCLIFFE', 'THORNCLIFFE', ease(t, cut * .4, cut * .8)]], commAt: {}, bigLabel: 1 });
      band(c, WIDE ? 20 : 220, WIDE ? 330 : 640, .62);
      M.counter(c, 8, ease(t, .1, cut * .4, 'outCubic'), CX, WIDE ? 60 : 270, { size: WIDE ? 150 : 170, color: GOLD, slam: true, decimals: 0 });
      M.text(c, 'COMMUNITIES', CX, WIDE ? 230 : 470, { size: WIDE ? 62 : 66, weight: 800, align: 'center', alpha: ease(t, .3, .7) });
      north(c); src(c, MAPC + ' · ' + FONHS); return; }
    const tt = t - cut, dd = d - cut; navyBg(c);
    M.doc(c, { x: WIDE ? 560 : 90, y: WIDE ? 320 : 640, w: WIDE ? 800 : 820, h: WIDE ? 560 : 600, p: M.seg(tt, 0, dd * .9, 'linear'), title: "CITIZENS' BRIEF · TO CITY COUNCIL, 1972", quote: 'Residents from eight communities', size: WIDE ? 44 : 48, source: FONHS.replace('Source: ', '') });
    chip(c, "CITIZENS' BRIEF", WIDE ? 120 : 340, ease(tt, .1, .45, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'PARK STEERING COMMITTEE', WIDE ? 215 : 450, ease(tt, dd * .5, dd * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 46 : 44 });
    src(c, FONHS); },
  L7: (c, t, d) => { map(c, HILLCAM(M.lerp(19000, 15500, ease(t, 0, d))), { park: .4, outline: ORANGE, lots: 1, grow: ease(t, .3, d - .2, 'inOutSine') });
    band(c, WIDE ? 180 : 220, WIDE ? 470 : 640, .62);
    stamp(c, '1979', t, .2, CX, WIDE ? 290 : L.stampY);
    chip(c, 'REZONING PROPOSED', WIDE ? 410 : L.stampY + 140, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    note(c, 'house lots: illustration'); north(c); src(c, MAPC + ' · ' + FONHS); },
  L8: (c, t, d) => { const r = ease(t, .3, d * .85, 'inOutSine'), jl = johnLaurie(), mid = jl[Math.floor(jl.length / 2)] || [-2800, 5200];
    map(c, focus([M.lerp(NHC[0], mid[0], .6), M.lerp(NHC[1], mid[1] + 600, .6), 0], M.lerp(11000, 8800, ease(t, 0, d))), { park: .4, lots: .55, outline: ORANGE, route: r, walkers: t * .08,
      });
    band(c, WIDE ? 20 : 220, WIDE ? 330 : 640, .62);
    chip(c, 'THOUSANDS SIGNED A PETITION', WIDE ? 120 : 340, ease(t, .2, .6, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 48 : 44 });
    if (WIDE) chip(c, 'AND MARCHED ALONG JOHN LAURIE BLVD', 215, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: 46 });
    else { chip(c, 'AND MARCHED ALONG', 445, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); chip(c, 'JOHN LAURIE BLVD', 545, ease(t, d * .58, d * .58 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); }
    note(c, 'house lots: illustration'); north(c); src(c, MAPC + ' · ' + FONHS); },
  L9: (c, t, d) => { const cut = d * .45, wipe = ease(t, .2, cut + .4, 'inOutSine');
    map(c, HILLCAM(M.lerp(15500, 18500, ease(t, 0, d))), { park: .4 + .4 * wipe, outline: GRASS, lots: 1, wipe });
    band(c, WIDE ? 20 : 220, WIDE ? 380 : 720, .62);
    stamp(c, 'NO REZONING', t, .25, CX, L.stampY, WIDE ? 90 : 96, GRASS);
    chip(c, '1980: FIRST MASTER PLAN', L.stampY + (WIDE ? 125 : 145), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GRASS, color: NAVY });
    north(c); src(c, MAPC + ' · ' + FONHS); },
  L10: (c, t, d) => { const fill = ease(t, d * .6, d * .85);
    map(c, HILLCAM(M.lerp(19000, 16500, ease(t, 0, d))), { park: .45 + .55 * fill, outline: GRASS, label: fill > .1 ? 'PUBLIC LAND' : null, labelK: fill, labelAt: [NHC[0], NHC[1] - 200], labelCol: '#eaffef' });
    band(c, WIDE ? 20 : 220, WIDE ? 420 : 800, .62);
    stamp(c, '1989', t, d * .2, CX, WIDE ? 85 : 330, WIDE ? 72 : 92);
    M.counter(c, 26.6, ease(t, d * .3, d * .6, 'outCubic'), CX, WIDE ? 160 : 450, { size: WIDE ? 120 : 150, color: GOLD, prefix: '$', suffix: 'M', slam: true, decimals: 1 });
    chip(c, 'SHARED: CITY + PROVINCE', WIDE ? 330 : 660, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    north(c); src(c, MAPC + ' · ' + FONHS + ' · CREB (2018)'); },
  L11: (c, t, d) => { fescue(c, t, d);
    chip(c, 'FESCUE GRASSLAND', WIDE ? 130 : 340, ease(t, .2, .6, 'outBack'), { bg: GRASS, color: NAVY });
    ['ONE OF THE MOST SIGNIFICANT', 'EXAMPLES LEFT ON THE', 'CANADIAN PRAIRIES'].forEach((s, i) => M.text(c, s, CX, (WIDE ? 220 : 450) + i * (WIDE ? 70 : 76), { size: WIDE ? 60 : 56, weight: 800, align: 'center', alpha: ease(t, d * .3 + i * .25, d * .3 + i * .25 + .4), stroke: 6, strokeColor: '#0b1f3a', shadow: false }));
    src(c, 'Source: City of Calgary'); },
  L12: (c, t, d) => { const n = COMM.length, p = ease(t, 0, d, 'inOutSine');
    const comms = COMM.map(([nm, lab], i) => [nm, lab, ease(t, .15 + i * (d * .75 / n), .45 + i * (d * .75 / n))]);
    map(c, HILLCAM(M.lerp(WIDE ? 30000 : 28000, WIDE ? 33000 : 32000, p), [NHC[0] + 300, NHC[1] - 400]), { park: 1, outline: GRASS, comms, commAt: { 'COLLINGWOOD': [-2350, 3700], 'CAMBRIAN HEIGHTS': [-600, 4350] } });
    band(c, WIDE ? 20 : 220, WIDE ? 250 : 560, .62);
    M.counter(c, 12, ease(t, .1, d * .8, 'linear'), CX, WIDE ? 40 : 260, { size: WIDE ? 120 : 150, color: GOLD, decimals: 0 });
    chip(c, 'COMMUNITIES AROUND IT', WIDE ? 200 : 450, ease(t, .4, .8, 'outBack'), { bg: GOLD, color: NAVY });
    north(c); src(c, MAPC + ' · Sources: City of Calgary · CREB (2017)'); },
  Q: (c, t, d) => { map(c, HILLCAM(M.lerp(41000, 39000, ease(t, 0, d)), [NHC[0] + 300, NHC[1] - 400]), { park: 1, outline: GRASS, comms: COMM.map(([nm]) => [nm, null, 1]) }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .66);
    M.kinetic(c, 'Have you walked Nose Hill?', t, CX, WIDE ? 150 : 320, { size: WIDE ? 110 : 120, maxW: WIDE ? 1500 : 860, highlight: ['walked'], every: .08 }); },
  C: (c, t, d) => { map(c, HILLCAM(39000, [NHC[0] + 300, NHC[1] - 400]), { park: 1, outline: GRASS }); c.fillStyle = 'rgba(7,13,24,.9)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Have you walked Nose Hill? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'dissolve', dur: .4 }, L1: { kind: 'push', dur: .4 }, L2: { kind: 'dissolve', dur: .45 }, L3: { kind: 'zoom', dur: .4 }, L4: { kind: 'wipe', dur: .4 },
  L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'whip', dur: .35 }, L7: { kind: 'zoom', dur: .4 }, L8: { kind: 'match', dur: .45 }, L9: { kind: 'dissolve', dur: .4 },
  L10: { kind: 'wipe', dur: .45 }, L11: { kind: 'dissolve', dur: .5 }, L12: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'ALMOST', 70, 110, { size: 160, weight: 900, color: '#fff' }); M.text(c, 'A SUBURB', 70, 290, { size: 160, weight: 900, color: LOT }); M.text(c, 'NOSE HILL', 76, 490, { size: 96, weight: 900, color: GRASS }); }
  else { band(c, 280, 980, .74); M.text(c, 'ALMOST', CX, 340, { size: 160, weight: 900, align: 'center', color: '#fff', maxW: 900 }); M.text(c, 'A SUBURB', CX, 520, { size: 150, weight: 900, align: 'center', color: LOT, maxW: 900 }); M.text(c, 'NOSE HILL', CX, 720, { size: 110, weight: 900, align: 'center', color: GRASS, maxW: 900 }); } }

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

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -18, dur: Math.min(3, sc[0].sceneDur) }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' || k === 'match' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') { at(Math.max(.9, d * .55), 'riser', -18, { dur: 1.2 }); at(.4, 'ping', -14); }
    if (id === 'L1') { at(.15, 'ticks', -15, { dur: d * .3 }); at(d * .45, 'thud', -10); at(d * .55, 'pop', -12); at(0, 'wind', -22, { dur: d }); }
    if (id === 'L2') { at(.2, 'ticks', -15, { dur: d * .25 }); at(d * .45, 'impact', -10); at(d * .58, 'pop', -12); at(0, 'wind', -20, { dur: d }); }
    if (id === 'L3') { at(.4, 'ping', -12); at(1.2, 'pop', -13); }
    if (id === 'L4' || id === 'L7') { at(.2, 'stamp', -8); at(d * .3, 'pop', -12); at(d * .45, 'pop', -12); at(d * .55, 'pop', -12); }
    if (id === 'L5') { at(.3, 'pop', -12); at(d * .45, 'stamp', -8); at(d * .7, 'thud', -10); }
    if (id === 'L6') { at(.1, 'ticks', -15, { dur: d * .2 }); at(d * .25, 'ping', -12); at(d * .5, 'whoosh', -12); at(d * .52, 'pop', -12); at(d * .75, 'pop', -12); }
    if (id === 'L8') { at(.2, 'pop', -12); at(.3, 'riser', -20, { dur: d * .5 }); at(d * .5, 'pop', -12); }
    if (id === 'L9') { at(.25, 'stamp', -7); at(d * .6, 'pop', -12); }
    if (id === 'L10') { at(d * .2, 'stamp', -8); at(d * .3, 'ticks', -15, { dur: d * .3 }); at(d * .6, 'impact', -10); at(d * .5, 'pop', -12); }
    if (id === 'L11') { at(0, 'wind', -16, { dur: d }); at(.2, 'pop', -12); }
    if (id === 'L12') { at(0, 'swell', -18, { dur: d }); COMM.forEach((_, j) => at(.2 + j * (d * .75 / COMM.length), 'pop', -16)); }
  });
  return cues; };
window.TOTAL = () => S.total;
