/* 2026-12-17 FLAGSHIP: "Fort Calgary was sold to a railway" · Calgary Insight ORIGINS.
 * Lead identity Storyteller (night, stylised 3D of the real Bow-Elbow confluence from OpenStreetMap / City of Calgary data;
 * the 1875 fort, the 1882 post, the rail yard, the rebuilt barracks and the buried posts are schematic drawings on the real site).
 * Borrowed: Data Explainer (year stamps, 1875-1975 timeline); Civic Analyst (underground cutaway, before/after wipe, attributed chips).
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide (or format=wide).
 * Every date, name and label on screen maps to the audited claims table in packages/2026-12-17-FLAGSHIP-fort-calgary-rail-yard.md. */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 112, stampY: 170, chip: 44, src: [48, H - 40], fov: 44 }
               : { hookY: 320, hook: 124, stampY: 380, chip: 50, src: [60, 1462], fov: 60 };

// measured Kokoro line durations, index = line number in probe/tts_lines.json: 0-10 = L0-L10, 11 = Q, 12 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [3.4, 6.4, 6.8, 4.6, 5.6, 3.8, 6.6, 3.4, 5.2, 6.6, 5.8, 3.4, 2.6];
const LINES = {
 L0: 'Fort Calgary stood right here. Then it was sold to a railway.',
 L1: 'In eighteen seventy-five, the North-West Mounted Police built a wooden fort here, where the Bow and Elbow rivers meet.',
 L2: 'Long before the fort, this meeting of two rivers was a gathering place for Indigenous peoples, to hunt, trade and hold ceremonies.',
 L3: 'In eighteen eighty-two, the fort was rebuilt as the police headquarters for the district.',
 L4: 'Then, in nineteen fourteen, the police left. The Grand Trunk Pacific Railway had bought the site.',
 L5: "The fort's buildings were torn down to make way for a rail terminal.",
 L6: 'In nineteen twenty-five, Canada named it a national historic site. But it stayed a rail yard for another fifty years.',
 L7: 'In nineteen seventy-five, the City of Calgary bought the land.',
 L8: 'Archaeologists dug where the fort had stood, and found parts of the original wooden fort.',
 L9: 'In nineteen seventy-eight, it opened as Fort Calgary Historic Park. Later, the barracks and stables were rebuilt.',
 L10: 'In twenty twenty-four, it got a new name: The Confluence, for the place where two rivers meet.',
 Q: 'Did you know the Fort Calgary site was a rail yard for decades?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 11, C: 12 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','Q','C'],
                short: ['L0','L1','L2','L4','L5','L6','L7','L9','L10','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L4', 'L7'].includes(ORDER[i + 1]) ? .55 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', PALE = '#f6dfa0', GREEN = '#46c37b', ICE = '#9fd0ff', WOOD = '#8a6a44', RIVER = '#4f93d6';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#4a5d78', road: '#25344b', motorway: '#33435c', community: '#ffffff' };
const G = () => window.GEO;
const F = [1838, 62];            // OSM landmark "Fort Calgary" (way/921415589): the fort site, west bank of the Elbow
const J = [2190, 92];            // where the Elbow joins the Bow (nearest points of the two river lines in the geo pack)
const FS = 40;                   // half-side of the schematic palisade (drawing only, no claim)

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const lerp3 = (a, b, k) => [M.lerp(a[0], b[0], k), M.lerp(a[1], b[1], k), 0];
const orbitCam = (deg, r, h, lookZ = 6, target = F, o = {}) => { const a = deg * Math.PI / 180; return cam(Object.assign({ pos: [target[0] + Math.cos(a) * r, target[1] + Math.sin(a) * r, h], look: [target[0] + (o.lx || 0), target[1] + (o.ly || 0), lookZ] }, o)); };
const above = (p, h, back = .3) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1] + (WIDE ? 0 : h * .12), 0] });
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, up = 0) => M.source(c, s, L.src[0], L.src[1] - up, { size: 20, maxW: WIDE ? 1500 : 860 });
const mapCredit = (c, extra) => { M.source(c, MAPC, L.src[0], L.src[1] - (extra ? (WIDE ? 34 : 56) : 0), { size: 19, maxW: WIDE ? 1500 : 860 }); if (extra) src(c, extra); };
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const north = c => { const nx = WIDE ? W - 90 : W - 190, ny = WIDE ? 170 : 300; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 92 : 112);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, k); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.88)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o)); };
const SCHEM = (c, k, s = 'schematic') => M.text(c, s, WIDE ? W - 48 : CX, WIDE ? H - 46 : 1505, { size: WIDE ? 24 : 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: k });
function headline(c, t, txt, hl, y = L.hookY, size = L.hook) { band(c, WIDE ? 10 : 190, WIDE ? 380 : 840, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, y, { size, maxW: WIDE ? 1600 : 860, t0: -0.12, every: .1, highlight: hl }); }

// ---------- the site through time (all schematic, on the real OSM position) ----------
const keep = b => { const fp = b.fp[0]; const d = Math.hypot(fp[0] - F[0], fp[1] - F[1]); return d > 170 && (d < 2600 || b.h > 45); };
function fort(w, k) { if (k <= 0) return; const h = 7 * M.ease.outBack(Math.min(1, k)), tk = 3, s = FS;
  const wall = (x0, y0, x1, y1) => w.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], h, { color: '#a27c4f', roof: '#c49a64' });
  wall(F[0] - s, F[1] - s, F[0] + s, F[1] - s + tk); wall(F[0] - s, F[1] + s - tk, F[0] + s, F[1] + s); wall(F[0] - s, F[1] - s, F[0] - s + tk, F[1] + s); wall(F[0] + s - tk, F[1] - s, F[0] + s, F[1] + s);
  [[-1, -1], [1, 1]].forEach(([a, b]) => w.box([[F[0] + a * s - 5, F[1] + b * s - 5], [F[0] + a * s + 5, F[1] + b * s - 5], [F[0] + a * s + 5, F[1] + b * s + 5], [F[0] + a * s - 5, F[1] + b * s + 5]], h * 1.5, { color: '#7a5c3a', roof: '#a7845a' }));
  [[-14, 16, 34, 9], [12, -14, 28, 9], [-18, -16, 12, 12]].forEach(([dx, dy, a, b]) => w.box([[F[0] + dx - a / 2, F[1] + dy - b / 2], [F[0] + dx + a / 2, F[1] + dy - b / 2], [F[0] + dx + a / 2, F[1] + dy + b / 2], [F[0] + dx - a / 2, F[1] + dy + b / 2]], h * .8, { color: '#9b7a50', roof: '#6b5035' })); }
const HQ = [[-60, 40, 40, 12], [-10, 52, 44, 12], [44, 40, 36, 12], [-62, -8, 14, 30], [62, -6, 14, 34], [-30, -50, 38, 12], [26, -48, 44, 12], [0, 0, 20, 14]];
function hq(w, k) { if (k <= 0) return; HQ.forEach(([dx, dy, a, b], i) => { const kk = M.clamp(k * 1.6 - i * .08); if (kk <= 0) return;
  w.box([[F[0] + dx - a / 2, F[1] + dy - b / 2], [F[0] + dx + a / 2, F[1] + dy - b / 2], [F[0] + dx + a / 2, F[1] + dy + b / 2], [F[0] + dx - a / 2, F[1] + dy + b / 2]], 7 * M.ease.outBack(kk), { color: '#a08660', roof: '#5f4a33', windows: '#ffd58a', windowAlpha: .5 }); }); }
const TRK = [-72, -48, -24, 0, 24, 48, 72];
function tracks(w, k, t, o = {}) { if (k <= 0) return; const x0 = F[0] - 300, x1 = F[0] + 290;
  TRK.forEach((dy, i) => { const kk = M.clamp(k * 1.5 - i * .07); if (kk <= 0) return; const xe = M.lerp(x1, x0, M.ease.outCubic(kk));
    w.line([[x1, F[1] + dy], [xe, F[1] + dy]], { wm: 5, color: o.col || '#c7b8a0', order: 7, minPx: 1.4, alpha: o.alpha ?? 1, glow: o.glow ? 3 : 0 }); });
  if (o.cars) { const rnd = M.rng(5); TRK.forEach((dy, i) => { if (i % 2) return; for (let n = 0; n < 6; n++) { const len = 16, off = rnd() * 600, sp = (i % 4 ? -1 : 1) * 9;
      let x = x0 + ((off + t * sp) % 590 + 590) % 590; if (x + len > x1) continue; const kk = M.clamp(o.cars * 1.4 - n * .1); if (kk <= 0) continue;
      w.box([[x, F[1] + dy - 2], [x + len, F[1] + dy - 2], [x + len, F[1] + dy + 2], [x, F[1] + dy + 2]], 4.2 * kk, { color: n % 3 ? '#6b3a2a' : '#3e4a5a', roof: n % 3 ? '#8a4c36' : '#56657a' }); } }); } }
const PARK = [[F[0] - 230, F[1] - 140], [F[0] + 250, F[1] - 140], [F[0] + 250, F[1] + 150], [F[0] - 230, F[1] + 150]];
function rebuilt(w, k) { if (k <= 0) return; const b = (dx, dy, a, bb, h, col, roof) => w.box([[F[0] + dx - a / 2, F[1] + dy - bb / 2], [F[0] + dx + a / 2, F[1] + dy - bb / 2], [F[0] + dx + a / 2, F[1] + dy + bb / 2], [F[0] + dx - a / 2, F[1] + dy + bb / 2]], h * M.ease.outBack(Math.min(1, k)), { color: col, roof, windows: '#ffd58a', windowAlpha: .6 });
  b(-10, 24, 46, 13, 9, '#b08a5c', '#4d3a28'); b(24, -22, 32, 11, 5, '#9b7a50', '#5f4a33'); }
function site(w, a, col = GOLD) { if (a <= 0) return; const s = FS + 6; const sq = [[F[0] - s, F[1] - s], [F[0] + s, F[1] - s], [F[0] + s, F[1] + s], [F[0] - s, F[1] + s]];
  w.area(sq, { fill: col, alpha: .35 * a, order: 6 }); w.line(sq.concat([sq[0]]), { wm: 4, color: col, alpha: a, order: 8, minPx: 2.5, glow: 5 }); }
function rivers(w, a = 1) { if (a <= 0) return; ['Bow River', 'Elbow River'].forEach(n => { const p = M.geo.riverPath(n, J, n === 'Bow River' ? 9000 : 6000); if (p.length) w.line(p, { wm: 34, color: RIVER, alpha: .8 * a, order: 2, minPx: 2, glow: 6 }); }); }
// one world: o = {modern (0-1 buildings grow), roads, fort, hq, tracks, cars, park, rebuilt, site, pins, t}
function scene(c, cm, o = {}) {
  const w = M.world({ sky: 'night', drawSky: !o.flat, fog: { near: 1800, far: 26000, max: .6, color: '#14213a' } });
  if (o.flat) navyBg(c);
  M.geo.addBase(w, { buildings: (o.modern || 0) > 0, buildingsGrow: o.modern || 0, only: keep, colors: COLS, riverW: 70, roads: !!o.roads, lrt: false, communities: false, windows: '#ffd58a', windowAlpha: .85 });
  if (o.bnd) G().boundary.forEach(r => w.line(r, { wm: 60, color: '#ffffff', alpha: o.bnd, order: 6, minPx: 1.5 }));
  if (o.prairie) w.area([[F[0] - 4000, F[1] - 4000], [F[0] + 4000, F[1] - 4000], [F[0] + 4000, F[1] + 4000], [F[0] - 4000, F[1] + 4000]], { fill: '#2a3f2c', alpha: .75 * o.prairie, order: -5 });
  rivers(w, o.glow ?? 1);
  if (o.park) w.area(PARK, { fill: '#2f6b48', alpha: .85 * o.park, order: 5 });
  site(w, o.site || 0, o.siteCol);
  fort(w, o.fort || 0); hq(w, o.hq || 0); tracks(w, o.tracks || 0, o.t || 0, { cars: o.cars || 0 }); rebuilt(w, o.rebuilt || 0);
  if (o.ping) M.ping(w, [F[0], F[1], 0], o.t || 0, { r: WIDE ? 140 : 170, color: GOLD });
  (o.pins || []).forEach(pn => M.pin(w, [pn.p[0], pn.p[1], pn.z || 0], pn.s, { p: pn.k, color: pn.col, size: pn.size || (WIDE ? 40 : 48), scale: WIDE ? 1 : 1.2 }));
  w.render(c, cm); return w; }
const HERO = (t, d, a0 = -70, turn = 14, r = WIDE ? 270 : 300, h = WIDE ? 115 : 140) => orbitCam(a0 + turn * ease(t, 0, d, 'linear'), r, h, 4, F, { ly: WIDE ? 0 : 40 });

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const k = THUMB ? 1 : ease(t, 0, Math.min(d, 3.2), 'outCubic');
    scene(c, above(lerp3([F[0] - 300, F[1] - 2600], F, k), M.lerp(WIDE ? 15000 : 18000, WIDE ? 1500 : 1750, k), .22), { flat: true, modern: 1, roads: true, bnd: .5 * (1 - k * .6), site: .6 + .4 * Math.abs(Math.sin(t * 3)), ping: !THUMB, t, tracks: THUMB ? 1 : ease(t, d * .62, d * .95), siteCol: GOLD });
    if (THUMB) return;
    headline(c, t, 'Fort Calgary stood right here.', ['fort', 'calgary']);
    chip(c, 'THEN IT WAS SOLD TO A RAILWAY', WIDE ? 390 : 880, ease(t, 1.2, 1.55, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 44 : 50 });
    north(c); mapCredit(c); },
  L1: (c, t, d) => { const kf = ease(t, d * .2, d * .75, 'linear');
    scene(c, HERO(t, d, -80, 22), { t, fort: kf, glow: 1, prairie: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .6);
    stamp(c, '1875', t, .25);
    chip(c, 'NORTH-WEST MOUNTED POLICE', L.stampY + (WIDE ? 110 : 140), ease(t, .8, 1.15, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'WHERE THE BOW AND ELBOW MEET', L.stampY + (WIDE ? 200 : 240), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: RIVER, color: '#fff' });
    SCHEM(c, ease(t, .5, 1), 'schematic fort on the real site'); mapCredit(c, 'Sources: CTV News, May 2024 · Parks Canada (Canada’s Historic Places)'); },
  L2: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    scene(c, orbitCam(-60 + 25 * p, M.lerp(WIDE ? 700 : 800, WIDE ? 1500 : 1700, p), M.lerp(WIDE ? 300 : 380, WIDE ? 900 : 1100, p), 0, [M.lerp(F[0], J[0], .6), F[1]], { ly: WIDE ? 0 : 120 }), { t, fort: 0, glow: .6 + .4 * Math.sin(t * 2) ** 2, prairie: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 420 : 820, .62);
    chip(c, 'AN INDIGENOUS GATHERING PLACE', L.stampY - (WIDE ? 40 : 40), ease(t, .3, .7, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 48 : 50 });
    chip(c, 'LONG BEFORE THE FORT', L.stampY + (WIDE ? 60 : 70), ease(t, .9, 1.3, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'HUNT · TRADE · CEREMONY', L.stampY + (WIDE ? 160 : 180), ease(t, d * .55, d * .55 + .4, 'outBack'), { bg: RIVER, color: '#fff' });
    north(c); mapCredit(c, 'Sources: CBC News · Global News, May 2024'); },
  L3: (c, t, d) => { const kf = 1 - ease(t, .2, d * .4), kh = ease(t, d * .35, d * .85, 'linear');
    scene(c, HERO(t, d, -50, 20, WIDE ? 330 : 370, WIDE ? 135 : 165), { t, fort: kf, hq: kh, prairie: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .6);
    stamp(c, '1882', t, .25); chip(c, 'DISTRICT HEADQUARTERS', L.stampY + (WIDE ? 110 : 140), ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Sources: Parks Canada (Canada’s Historic Places) · The Canadian Encyclopedia'); },
  L4: (c, t, d) => { const kt = ease(t, d * .35, d * .95, 'linear');
    scene(c, HERO(t, d, -30, 20, WIDE ? 430 : 480, WIDE ? 180 : 220), { t, hq: 1, tracks: kt, prairie: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 400 : 760, .62);
    stamp(c, '1914', t, .2, CX, L.stampY, undefined, ORANGE);
    chip(c, 'THE POLICE LEAVE', L.stampY + (WIDE ? 110 : 140), ease(t, .7, 1.05, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'BOUGHT BY THE GRAND TRUNK PACIFIC RAILWAY', L.stampY + (WIDE ? 200 : 240), ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 44 : 40 });
    SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Sources: The Canadian Encyclopedia · Fort Calgary history (Wikipedia)'); },
  L5: (c, t, d) => { const kd = ease(t, .1, d * .55);
    scene(c, HERO(t, d, -10, 18, WIDE ? 430 : 480, WIDE ? 190 : 230), { t, hq: 1 - kd, tracks: 1, cars: ease(t, d * .4, d), prairie: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 360 : 680, .62);
    chip(c, 'TORN DOWN', L.stampY - (WIDE ? 0 : 0), ease(t, .3, .65, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 60 : 64 });
    chip(c, 'FOR A RAIL TERMINAL', L.stampY + (WIDE ? 110 : 130), ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Source: The Canadian Encyclopedia'); },
  L6: (c, t, d) => { scene(c, HERO(t + 4, d + 4, -10, 18, WIDE ? 560 : 640, WIDE ? 260 : 320), { t, tracks: 1, cars: 1 });
    c.fillStyle = 'rgba(7,13,24,.78)'; c.fillRect(0, 0, W, H);
    const EV = [[1875, 'FORT BUILT'], [1914, 'SOLD TO A RAILWAY'], [1925, 'NATIONAL HISTORIC SITE'], [1975, 'CITY BUYS THE LAND']];
    const lx = WIDE ? 560 : 130, y0 = WIDE ? 300 : 560, dy = WIDE ? 180 : 220, ys = EV.map((e, i) => y0 + i * dy);
    c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 8; c.beginPath(); c.moveTo(lx, ys[0]); c.lineTo(lx, ys[3]); c.stroke();
    const p = ease(t, .2, d * .8, 'linear'), yh = M.lerp(ys[0], ys[3], p);
    c.strokeStyle = GOLD; c.beginPath(); c.moveTo(lx, ys[0]); c.lineTo(lx, Math.min(yh, ys[1])); c.stroke();
    if (yh > ys[1]) { c.strokeStyle = ORANGE; c.lineWidth = 16; c.beginPath(); c.moveTo(lx, ys[1]); c.lineTo(lx, yh); c.stroke(); }
    c.restore();
    EV.forEach(([yr, lab], i) => { const on = yh >= ys[i] - 1, k = on ? 1 : .3; c.save(); c.globalAlpha = k; c.fillStyle = on ? (i === 0 ? GOLD : i === 3 ? GREEN : ORANGE) : '#9fb0c8'; c.beginPath(); c.arc(lx, ys[i], on ? 18 : 12, 0, 7); c.fill(); c.restore();
      M.text(c, String(yr), lx + 50, ys[i] - (WIDE ? 44 : 50), { size: WIDE ? 76 : 84, weight: 800, color: on ? '#fff' : '#7f8ea4', alpha: k });
      M.text(c, lab, lx + (WIDE ? 290 : 300), ys[i] - (WIDE ? 26 : 30), { size: WIDE ? 46 : 46, weight: 800, color: on ? (i === 0 ? GOLD : i === 3 ? GREEN : '#ffffff') : '#7f8ea4', alpha: k, maxW: WIDE ? 900 : 560 }); });
    const ky = ease(t, d * .55, d * .55 + .4, 'outBack'); if (ky > 0) { c.save(); c.translate(lx - 50, (ys[1] + ys[3]) / 2); c.rotate(-Math.PI / 2); M.text(c, 'RAIL YARD', 0, -24, { size: 44, weight: 800, color: ORANGE, align: 'center', alpha: Math.min(1, ky) }); c.restore(); }
    chip(c, 'STILL A RAIL YARD', WIDE ? 120 : 330, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    src(c, 'Sources: Parks Canada (Canada’s Historic Places) · CBC News'); },
  L7: (c, t, d) => { const wipe = ease(t, d * .25, d * .8, 'inOutSine');
    scene(c, above([F[0] + 20, F[1] - 10], WIDE ? 900 : 1100, .2), { t, tracks: 1 - wipe, cars: 1 - wipe, park: wipe, site: wipe * .5 });
    if (wipe > 0 && wipe < 1) { const x = WIDE ? W * wipe : W * wipe; c.fillStyle = '#fff'; c.fillRect(x - 3, 0, 6, H); }
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .62);
    stamp(c, '1975', t, .2, CX, L.stampY, undefined, GREEN);
    chip(c, 'THE CITY OF CALGARY BUYS THE LAND', L.stampY + (WIDE ? 110 : 140), ease(t, .8, 1.15, 'outBack'), { bg: GREEN, color: NAVY, size: WIDE ? 44 : 44 });
    north(c); SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Sources: CBC News · Fort Calgary history (Wikipedia)'); },
  L8: (c, t, d) => { navyBg(c); const p = ease(t, 0, d, 'inOutSine'), zoom = M.lerp(1, 1.12, p);
    c.save(); c.translate(W / 2, H * .62); c.scale(zoom, zoom); c.translate(-W / 2, -H * .62);
    const gy = WIDE ? 560 : 980, x0 = -40, x1 = W + 40, open = ease(t, .3, d * .5);
    c.fillStyle = '#2f6b48'; c.fillRect(x0, gy - 16, x1 - x0, 16);
    [['#5a4632', 70], ['#4a3a2a', 110], ['#3a2e22', 160], ['#2b2219', 400]].reduce((y, [col, h]) => { c.fillStyle = col; c.fillRect(x0, y, x1 - x0, h); return y + h; }, gy);
    const tx0 = W * .22, tx1 = W * .78; c.save(); c.globalAlpha = open; c.fillStyle = '#20180f'; c.fillRect(tx0, gy - 16, tx1 - tx0, (WIDE ? 220 : 260) * open + 16); c.restore();
    for (let i = 0; i < 11; i++) { const px = tx0 + 40 + i * (tx1 - tx0 - 80) / 10, ka = ease(t, d * .3 + i * .06, d * .3 + i * .06 + .4); if (ka <= 0) continue;
      c.save(); c.globalAlpha = ka; c.fillStyle = '#8a6a44'; c.fillRect(px - 11, gy + 40, 22, WIDE ? 150 : 180); c.fillStyle = '#a7845a'; c.beginPath(); c.ellipse(px, gy + 40, 11, 5, 0, 0, 7); c.fill(); c.restore(); }
    c.restore();
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .5);
    chip(c, 'ARCHAEOLOGISTS DIG', L.stampY - (WIDE ? 20 : 20), ease(t, .3, .65, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'PARTS OF THE ORIGINAL WOODEN FORT FOUND', L.stampY + (WIDE ? 80 : 100), ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 44 : 40 });
    SCHEM(c, ease(t, .4, .9), 'schematic cutaway'); src(c, 'Sources: Parks Canada (Canada’s Historic Places, archaeological site) · The Canadian Encyclopedia'); },
  L9: (c, t, d) => { const kr = ease(t, d * .5, d * .9, 'linear');
    scene(c, HERO(t, d, -100, 24, WIDE ? 230 : 250, WIDE ? 90 : 110), { t, park: 1, rebuilt: kr, site: .25 });
    band(c, WIDE ? 20 : 230, WIDE ? 400 : 760, .62);
    stamp(c, '1978', t, .2, CX, L.stampY, undefined, GREEN);
    chip(c, 'FORT CALGARY HISTORIC PARK', L.stampY + (WIDE ? 110 : 140), ease(t, .8, 1.15, 'outBack'), { bg: GREEN, color: NAVY });
    chip(c, 'BARRACKS & STABLES REBUILT', L.stampY + (WIDE ? 200 : 240), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Sources: The Canadian Encyclopedia · Fort Calgary history (Wikipedia)'); },
  L10: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'), km = ease(t, .1, d * .7);
    scene(c, orbitCam(-95 + 30 * p, M.lerp(WIDE ? 600 : 700, WIDE ? 2000 : 2300, p), M.lerp(WIDE ? 260 : 320, WIDE ? 1100 : 1300, p), 0, [M.lerp(F[0], J[0], .5), F[1] + 100], { ly: WIDE ? 0 : 200 }),
      { t, modern: km, roads: true, park: 1, rebuilt: 1, glow: .7 + .3 * Math.sin(t * 2.2) ** 2, pins: [{ p: F, z: 10, s: 'THE CONFLUENCE', k: ease(t, d * .45, d * .7), col: GOLD }] });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .62);
    stamp(c, '2024', t, .2);
    chip(c, 'A NEW NAME: THE CONFLUENCE', L.stampY + (WIDE ? 110 : 140), ease(t, .9, 1.25, 'outBack'), { bg: GOLD, color: NAVY });
    chip(c, 'WHERE TWO RIVERS MEET', L.stampY + (WIDE ? 200 : 240), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: RIVER, color: '#fff' });
    north(c); mapCredit(c, 'Sources: Global News, May 2024 · Fort Calgary news release, May 2, 2024'); },
  Q: (c, t, d) => { scene(c, HERO(t, d, -60, 10, WIDE ? 700 : 800, WIDE ? 330 : 420), { t, modern: 1, roads: true, park: 1, rebuilt: 1, site: .5 });
    headline(c, t, 'Did you know the Fort Calgary site was a rail yard for decades?', ['rail', 'yard'], L.hookY, WIDE ? 96 : 100); },
  C: (c, t, d) => { scene(c, HERO(t + 2, d + 2, -60, 10, WIDE ? 700 : 800, WIDE ? 330 : 420), { t, modern: 1, roads: true, park: 1, rebuilt: 1 }); c.fillStyle = 'rgba(7,13,24,.88)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .4 }, L1: { kind: 'dissolve', dur: .45 }, L2: { kind: 'push', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'flash', dur: .3 },
  L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'wipe', dur: .45 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'dissolve', dur: .45 }, L10: { kind: 'dissolve', dur: .45 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => { if (!ORDER[i + 1]) return undefined; if (CUT === 'short' && id === 'L2') return { kind: 'flash', dur: .3 }; if (CUT === 'short' && id === 'L7') return { kind: 'dissolve', dur: .4 }; return TRANS[id]; };

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { // designed cover: the frame-0 picture + 6-word hook, full bleed
  if (!WIDE) { band(c, 180, 1000, .72); M.text(c, 'FORT CALGARY', CX, 300, { size: 140, weight: 900, align: 'center', color: GOLD }); M.text(c, 'WAS SOLD', CX, 460, { size: 150, weight: 900, align: 'center' });
    M.text(c, 'TO A RAILWAY', CX, 630, { size: 140, weight: 900, align: 'center', color: ORANGE }); }
  else { const g = c.createLinearGradient(0, 0, W * .62, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(.75, 'rgba(7,13,24,.6)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'FORT CALGARY', 90, 170, { size: 150, weight: 900, color: GOLD }); M.text(c, 'WAS SOLD', 90, 360, { size: 170, weight: 900 }); M.text(c, 'TO A RAILWAY', 90, 550, { size: 150, weight: 900, color: ORANGE }); }
  if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 90 : 60, y = WIDE ? H - s - 60 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 34 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 800, color: ORANGE }); }

function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 9 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));

const BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: TR(id, i), draw: (c, t) => D[id](c, t, sc[i].sceneDur) })),
  letterbox: () => 0,
  overlay: (c, t, info) => {
    const last = info.index === ORDER.length - 1;
    if (THUMB) { thumbArt(c); return; }
    if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0) M.caption(c, capAt(t), W, H, WIDE ? {} : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };
window.BUILD = BUILD;

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: 1.2, sfx: 'pop', gain: -12 }, { t: 0, sfx: 'wind', gain: -24, dur: 3 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L1') { at(.25, 'stamp', -8); at(.8, 'pop', -12); at(d * .6, 'pop', -12); }
    if (id === 'L2') { at(.3, 'pop', -12); at(.9, 'pop', -12); at(d * .55, 'pop', -12); at(0, 'swell', -20, { dur: d }); }
    if (id === 'L3') { at(.25, 'stamp', -8); at(d * .45, 'pop', -12); }
    if (id === 'L4') { at(.2, 'stamp', -7); at(.7, 'pop', -12); at(d * .35, 'riser', -18, { dur: d * .5 }); at(d * .5, 'impact', -10); }
    if (id === 'L5') { at(.3, 'thud', -10); at(d * .45, 'pop', -12); at(d * .4, 'ticks', -18, { dur: d * .5 }); }
    if (id === 'L6') { at(.2, 'ticks', -15, { dur: d * .7 }); at(d * .55, 'pop', -12); at(d * .85, 'ping', -13); }
    if (id === 'L7') { at(.2, 'stamp', -7); at(d * .25, 'whoosh', -14); at(.8, 'pop', -12); at(d * .8, 'ping', -13); }
    if (id === 'L8') { at(.3, 'pop', -12); at(d * .3, 'thud', -14); at(d * .5, 'ping', -12); }
    if (id === 'L9') { at(.2, 'stamp', -7); at(.8, 'pop', -12); at(d * .55, 'pop', -12); }
    if (id === 'L10') { at(.2, 'stamp', -8); at(.9, 'pop', -12); at(0, 'swell', -19, { dur: d }); at(d * .55, 'ping', -13); }
  });
  return cues; };

window.TOTAL = () => S.total;
