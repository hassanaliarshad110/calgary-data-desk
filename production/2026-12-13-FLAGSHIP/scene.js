/* 2026-12-13 FLAGSHIP: "This Road Around Calgary Took a Lifetime to Close" (Stoney Trail / Tsuut'ina Trail) · Calgary Insight ORIGINS.
 * Lead identity Storyteller (north-up night map of the real city; the ring road lights stretch by stretch and stays lit).
 * Borrowed: Data Explainer (101 km counter slam, year stamps); Civic Analyst (vote stamps, 2013 agreement document card).
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide (or format=wide).
 * Every number, date, name and label on screen maps to the audited claims table in packages/2026-12-13-FLAGSHIP-stoney-trail-ring-road.md.
 * Ring geometry: OpenStreetMap (motion/geo/calgary_base.json); stretch ends are placed at the named crossings (approximate, labelled). */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 120, hook: 116, stampY: 170, chip: 44, src: [48, H - 40], fov: 46, big: 120 }
               : { hookY: 320, hook: 128, stampY: 360, chip: 50, src: [60, 1462], fov: 62, big: 150 };

// measured Kokoro line durations, index = line number in probe/tts_lines.json: 0-11 = L0-L11, 12 = Q, 13 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.8, 6.4, 5.3, 6.6, 2.6, 3.3, 3.0, 9.2, 6.6, 4.7, 4.2, 5.4, 2.6, 2.6];
const LINES = {
 L0: 'This road around Calgary took a lifetime to close.',
 L1: 'The idea goes back to nineteen fifty-two, when the city first pictured a bypass west of the Glenmore Reservoir.',
 L2: 'But the first stretch of Stoney Trail only opened in nineteen ninety-seven, in the northwest.',
 L3: 'The northwest and northeast were finished in two thousand nine. The southeast followed in two thousand thirteen.',
 L4: 'Then the ring hit a gap: the southwest.',
 L5: "The planned route crossed land of the Tsuut'ina Nation.",
 L6: 'In two thousand nine, Nation members voted a deal down.',
 L7: 'In two thousand thirteen, they voted yes. The Nation transferred land for the road, in exchange for new land and two hundred and seventy-five million dollars from the province.',
 L8: "Part of the new road is named Tsuut'ina Trail. It opened in twenty twenty, and the rest of the southwest a year later.",
 L9: 'The last piece, in the west, opened on December nineteenth, twenty twenty-three.',
 L10: 'A hundred and one kilometres of freeway, all the way around the city.',
 L11: 'And the southwest piece, first pictured in nineteen fifty-two, took almost seventy years to open.',
 Q: 'Has the ring road changed how you get around?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 12, C: 13 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','Q','C'],
                short: ['L0','L1','L3','L4','L5','L6','L7','L9','L10','L11','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L4', 'L9'].includes(ORDER[i + 1]) ? .6 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RED = '#e2483d', PALE = '#f6dfa0', GREEN = '#46c37b';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#3a4a60', road: '#25344b', motorway: '#33435c', community: '#ffffff' };
const G = () => window.GEO;
const road = (name, cls, i) => G().roads.find(r => r.name === name && r.class === cls).lines[i];
let SEG = null;
function segs() { if (SEG) return SEG;
  const nw = road('Stoney Trail NW', 'motorway', 0).slice().reverse();            // Trans-Canada (west) → Deerfoot (north)
  const cut = 19;                                                                   // nearest vertex to Crowchild Trail (approximate)
  SEG = {
    s97: nw.slice(0, cut + 1),                                                      // 1997: Trans-Canada Hwy → Crowchild Trail (claim 3)
    s09a: nw.slice(cut),                                                            // 2009: rest of the northwest (claim 4)
    s09b: road('Stoney Trail NE', 'motorway', 1),                                   // 2009: northeast (claim 4)
    s13: road('Stoney Trail SE', 'motorway', 0),                                    // 2013: southeast (claim 5)
    s20: road("Tsuut'ina Trail", 'motorway', 0),                                    // 2020: Tsuut'ina Trail, north → south (claim 12)
    s21: road('Stoney Trail SW', 'motorway', 2),                                    // 2021: Fish Creek Blvd → Hwy 22X (claim 13)
    s23: road('Stoney Trail SW', 'motorway', 1),                                    // 2023: west, Glenmore → Trans-Canada (claim 14)
  }; return SEG; }
const ORDER_SEG = ['s97', 's09a', 's09b', 's13', 's20', 's21', 's23'];
const GAP = ['s20', 's21', 's23'];
const CITY = [-300, -1200, 0], SW = [-6200, -8200, 0], NWP = [-10200, 7600, 0], GLEN = [-3400, -6200, 0], TSU = [-9600, -10600, 0];
// 1952 idea: schematic dashed line west of the Glenmore Reservoir (claim 2; route not drawn from a plan: labelled "schematic")
const IDEA = [[-6700, -3200], [-6550, -5000], [-6300, -6800], [-5900, -8600], [-5400, -10400]];

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const ZF = +(PR.zf || (WIDE ? .62 : .52)), ZC = +(PR.zc || (WIDE ? 1.0 : .66)), LOC = WIDE ? 20000 : 24000;
const zoomK = h => ZF + (ZC - ZF) * Math.max(0, Math.min(1, (h - LOC) / (CITYH - LOC)));
const above = (p, h, back = .3, o = {}) => { h *= zoomK(h); return cam({ pos: [p[0] + (o.dx || 0), p[1] - h * back + (o.ahead || 0), h], look: [p[0], p[1] + (o.ahead || 0), 0] }); };
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const lerp3 = (a, b, k) => [M.lerp(a[0], b[0], k), M.lerp(a[1], b[1], k), 0];
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, up = 0) => M.source(c, s, L.src[0], L.src[1] - up, { size: 20, maxW: WIDE ? 1500 : 860 });
const mapCredit = (c, extra, approx = true) => { const base = MAPC + (approx ? ' · stretches approximate' : '');
  M.source(c, base, L.src[0], L.src[1] - (extra ? (WIDE ? 34 : 56) : 0), { size: 19, maxW: WIDE ? 1500 : 860 }); if (extra) src(c, extra); };
const navyBg = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NAVY); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const north = c => { const nx = WIDE ? W - 90 : W - 190, ny = WIDE ? 170 : 300; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 92 : 110);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, k); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.88)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o)); };
// dashed polyline: resample by length and emit every other piece
function dashed(w, pts, o) { const D = o.dash || 700; let acc = 0, on = true, cur = [pts[0]]; const out = [];
  for (let i = 1; i < pts.length; i++) { let a = pts[i - 1], b = pts[i]; let len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (acc + len >= D) { const f = (D - acc) / len, m = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; cur.push(m); if (on) out.push(cur); on = !on; cur = [m]; a = m; len = Math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0; }
    acc += len; cur.push(b); }
  if (on && cur.length > 1) out.push(cur);
  out.forEach(p => w.line(p, { wm: o.wm || 220, color: o.color, alpha: o.alpha ?? 1, order: o.order || 8, minPx: o.minPx || 3, glow: o.glow })); }
// ring state: { seg: p (0..1 drawn) } for open stretches; gap: alpha of the red dashed missing stretches
function map(c, cm, st = {}, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 9000, far: 140000, max: .5, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: false, colors: COLS, riverW: 80, lrt: false, communities: false });
  const S_ = segs();
  if (o.bnd) { const b = G().boundary; b.forEach(r => w.line(r, { wm: 70, color: '#ffffff', alpha: o.bnd, order: 6, minPx: 1.5 })); }
  if (o.gap) GAP.forEach(k => { if ((st[k] || 0) < 1) dashed(w, S_[k], { color: RED, alpha: o.gap, wm: 260, glow: 3 }); });
  if (o.idea > .02) { const n = IDEA.length, k = o.idea; const pts = []; for (let i = 0; i < n; i++) { const f = i / (n - 1); if (f <= k) pts.push(IDEA[i]); else { const a = IDEA[i - 1], f0 = (i - 1) / (n - 1); const g = (k - f0) / (f - f0); pts.push([M.lerp(a[0], IDEA[i][0], g), M.lerp(a[1], IDEA[i][1], g)]); break; } }
    if (pts.length > 1) dashed(w, pts, { color: PALE, alpha: o.ideaA ?? 1, wm: 240, dash: 450, order: 9, glow: 3, minPx: 5 }); }
  ORDER_SEG.forEach(k => { const p = st[k] || 0; if (p <= 0) return; const hot = o.hot && o.hot.includes(k);
    w.line(S_[k], { wm: hot ? 420 : 330, color: hot ? '#ffe08a' : GOLD, p, order: 10, minPx: 4, glow: hot ? 6 : 4, alpha: 1 }); });
  (o.labels || []).forEach(l => w.at([l.p[0], l.p[1], 0], (ctx, sp) => { const a = Math.min(1, l.k ?? 1); if (a <= 0) return;
    if (l.dot) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = l.col || '#fff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 12, 0, 7); ctx.fill(); ctx.restore(); }
    M.text(ctx, l.s, sp.x + (l.dx || 0), sp.y + (l.dy ?? -60), { size: l.size || (WIDE ? 42 : 48), weight: 800, align: 'center', color: l.col || '#fff', stroke: 7, strokeColor: '#06101f', alpha: a, shadow: false, maxW: l.maxW }); }));
  w.render(c, cm);
  if (o.pulse) { c.save(); c.globalAlpha = o.pulse * .35; c.fillStyle = GOLD; c.fillRect(0, 0, W, H); c.restore(); }
  return w;
}
const all = (except = []) => { const o = {}; ORDER_SEG.forEach(k => { if (!except.includes(k)) o[k] = 1; }); return o; };
const CITYH = WIDE ? 46000 : 62000;
function headline(c, t, txt, hl, y = L.hookY, size = L.hook) { band(c, WIDE ? 20 : 190, WIDE ? 360 : 820, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, y, { size, maxW: WIDE ? 1500 : 860, t0: -0.12, every: .1, highlight: hl }); }
function card(c, t, t0, title, lines, status, o = {}) { const k = ease(t, t0, t0 + .45, 'outCubic'); if (k <= 0) return;
  const cw = WIDE ? 820 : 860, ch = (WIDE ? 150 : 170) + lines.length * (WIDE ? 66 : 76) + (status ? (WIDE ? 80 : 90) : 10), x = o.x ?? (WIDE ? W - cw - 90 : CX - cw / 2), y = (o.y ?? (WIDE ? 330 : 640)) + (1 - k) * 40;
  c.save(); c.globalAlpha = k; M.rr(c, x, y, cw, ch, 24); c.fillStyle = 'rgba(247,244,236,.97)'; c.fill(); c.fillStyle = o.col || GOLD; M.rr(c, x, y, 18, ch, 9); c.fill(); c.restore();
  M.text(c, title, x + 50, y + 34, { size: WIDE ? 52 : 58, weight: 800, color: '#1b2533', shadow: false, alpha: k, maxW: cw - 90 });
  lines.forEach((ln, i) => M.text(c, ln, x + 50, y + (WIDE ? 120 : 135) + i * (WIDE ? 66 : 76), { size: WIDE ? 46 : 50, weight: 700, color: i === lines.length - 1 ? '#8a5a00' : '#3a4656', shadow: false, alpha: ease(t, t0 + .35 + i * .45, t0 + .7 + i * .45), maxW: cw - 90 }));
  if (status) { const ks = ease(t, t0 + .8 + lines.length * .45, t0 + 1.1 + lines.length * .45, 'outBack'); if (ks > 0) M.chip(c, status, x + 50, y + ch - (WIDE ? 82 : 92), { size: WIDE ? 40 : 44, bg: GREEN, color: NAVY, alpha: Math.min(1, ks) }); } }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const dv = THUMB ? .7 : ease(t, 0, d + .8, 'outCubic'), pulse = .55 + .45 * Math.sin(t * 7);
    map(c, above(CITY, M.lerp(CITYH * 1.3, CITYH * 1.05, dv), .22, { ahead: WIDE ? 0 : 5200 }), all(GAP), { gap: THUMB ? 1 : pulse, bnd: .3,
      labels: THUMB ? [] : [{ p: [-6600, -9000], s: 'MISSING', col: RED, k: ease(t, 1.1, 1.5), size: WIDE ? 40 : 46, dx: WIDE ? -150 : 150, dy: 0 }] });
    if (THUMB) return;
    headline(c, t, 'This road around Calgary took a lifetime to close.', ['lifetime']);
    north(c); mapCredit(c, null, false); },
  L1: (c, t, d) => { const p = ease(t, 0, d * .55, 'inOutCubic');
    map(c, above(lerp3(CITY, GLEN, p), M.lerp(CITYH, WIDE ? 20000 : 24000, p), .3), {}, { bnd: .25, idea: ease(t, d * .35, d * .75), labels: [{ p: GLEN, s: 'GLENMORE RESERVOIR', k: ease(t, d * .3, d * .45), dy: 10, size: WIDE ? 38 : 42 }] });
    band(c, WIDE ? 40 : 230, WIDE ? 420 : 700, .55);
    stamp(c, '1952', t, d * .3); chip(c, 'CITY FIRST ENVISIONS A BYPASS', L.stampY + (WIDE ? 95 : 125), ease(t, d * .45, d * .45 + .35));
    chip(c, 'WEST OF GLENMORE RESERVOIR', L.stampY + (WIDE ? 165 : 210), ease(t, d * .52, d * .52 + .35), { bg: '#ffffff', color: NAVY });
    M.text(c, 'dashed line: schematic', WIDE ? W - 60 : CX, WIDE ? H - 120 : 1330, { size: 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: ease(t, d * .6, d * .75) });
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road', false); },
  L2: (c, t, d) => { const p = ease(t, 0, d * .5, 'inOutCubic');
    map(c, above(lerp3(GLEN, NWP, p), M.lerp(WIDE ? 20000 : 24000, WIDE ? 19000 : 23000, p), .3), { s97: ease(t, d * .3, d * .7) }, { bnd: .25,
      labels: [{ p: [-11253, 5898], s: 'BOW RIVER', k: ease(t, d * .2, d * .35), dx: WIDE ? -160 : -170, dy: 10, size: WIDE ? 36 : 40, col: '#9fd0ff' }, { p: [-11100, 9600], s: 'CROWCHILD TRAIL', k: ease(t, d * .6, d * .75), dx: WIDE ? -40 : 60, dy: -40, size: WIDE ? 34 : 38 }] });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    stamp(c, '1997', t, d * .35); chip(c, 'FIRST STRETCH OF STONEY TRAIL', L.stampY + (WIDE ? 95 : 125), ease(t, d * .55, d * .55 + .35));
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  L3: (c, t, d) => { const p = ease(t, 0, d * .4, 'inOutCubic'), h = d * .5, k1 = ease(t, .3, h - .2), k2 = ease(t, h, d - .3);
    const from = WIDE ? NWP : GLEN, st = { s97: WIDE ? 1 : k1, s09a: k1, s09b: k1, s13: k2 };
    map(c, above(lerp3(from, CITY, p), M.lerp(WIDE ? 20000 : 24000, CITYH, p), .22), st, { bnd: .3 });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    if (t < h) { stamp(c, '2009', t, .4); chip(c, 'NORTHWEST + NORTHEAST', L.stampY + (WIDE ? 95 : 125), ease(t, .7, 1.05)); }
    else { stamp(c, '2013', t, h); chip(c, 'SOUTHEAST', L.stampY + (WIDE ? 95 : 125), ease(t, h + .3, h + .65)); }
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  L4: (c, t, d) => { const p = ease(t, 0, d * .8, 'inOutCubic'), pulse = .55 + .45 * Math.sin(t * 7);
    map(c, above(lerp3(CITY, SW, p), M.lerp(CITYH, WIDE ? 30000 : 36000, p), .25), all(GAP), { gap: pulse, bnd: .3 });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55); stamp(c, 'THE GAP', t, .3, CX, L.stampY, WIDE ? 100 : 120, RED);
    north(c); mapCredit(c); },
  L5: (c, t, d) => { const pulse = .55 + .45 * Math.sin(t * 7);
    map(c, above(lerp3(SW, [-8000, -8600, 0], ease(t, 0, d)), WIDE ? 30000 : 36000, .25), all(GAP), { gap: pulse, bnd: .55,
      labels: [{ p: TSU, s: "TSUUT'INA NATION", k: ease(t, .3, .9), size: WIDE ? 50 : 54, col: ORANGE, dy: 0 }] });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    chip(c, 'THE ROUTE CROSSED', L.stampY - (WIDE ? 20 : 10), ease(t, .6, .95)); chip(c, "TSUUT'INA NATION LAND", L.stampY + (WIDE ? 60 : 80), ease(t, .8, 1.15), { bg: ORANGE, color: NAVY });
    M.text(c, 'label only · no boundary drawn', WIDE ? W - 60 : CX, WIDE ? H - 120 : 1330, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: ease(t, .8, 1.3) });
    north(c); mapCredit(c, 'Sources: CTV News · Global News, 2013'); },
  L6: (c, t, d) => { map(c, above([-8000, -8600, 0], WIDE ? 30000 : 36000, .25), all(GAP), { gap: .5, bnd: .55, labels: [{ p: TSU, s: "TSUUT'INA NATION", size: WIDE ? 50 : 54, col: ORANGE, dy: 0 }] });
    c.fillStyle = 'rgba(7,13,24,.35)'; c.fillRect(0, 0, W, H);
    stamp(c, '2009', t, .1, CX, WIDE ? 330 : 620, WIDE ? 110 : 130, '#ffffff'); stamp(c, 'VOTE: NO', t, .55, CX, WIDE ? 520 : 840, WIDE ? 120 : 140, RED);
    north(c); mapCredit(c, 'Sources: CTV News, 2013 · CBC News'); },
  L7: (c, t, d) => { map(c, above([-8000, -8600, 0], WIDE ? 30000 : 36000, .25), all(GAP), { gap: .5, bnd: .55, labels: [{ p: TSU, s: "TSUUT'INA NATION", size: WIDE ? 50 : 54, col: ORANGE, dy: 0 }] });
    const dim = ease(t, d * .3, d * .3 + .4); c.fillStyle = `rgba(7,13,24,${.35 + .4 * dim})`; c.fillRect(0, 0, W, H);
    stamp(c, '2013', t, .1, WIDE ? 470 : CX, WIDE ? 330 : 400, WIDE ? 100 : 120, '#ffffff'); stamp(c, 'VOTE: YES', t, .5, WIDE ? 470 : CX, WIDE ? 520 : 590, WIDE ? 110 : 130, GREEN);
    card(c, t, d * .3, 'THE 2013 AGREEMENT', ['Land for the road', '⇄  New land', '+ $275 MILLION from the province'], null, { y: WIDE ? 300 : 760 });
    src(c, 'Sources: CTV News · Global News, October 2013'); },
  L8: (c, t, d) => { const h = d * .55, k1 = ease(t, .4, h - .2), k2 = ease(t, h, d - .3);
    map(c, above(lerp3([-8000, -8600, 0], [-4000, -11000, 0], ease(t, 0, d)), WIDE ? 28000 : 34000, .25), Object.assign(all(GAP), { s20: k1, s21: k2 }), { gap: .45, bnd: .4, hot: ['s20', 's21'],
      labels: [{ p: [-5900, -9300], s: "TSUUT'INA TRAIL", k: ease(t, h * .6, h * .8), dx: WIDE ? 230 : 0, dy: WIDE ? 0 : -70, size: WIDE ? 44 : 50, col: '#ffe08a' }] });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    if (t < h) stamp(c, '2020', t, .4); else { stamp(c, '2021', t, h); chip(c, 'REST OF THE SOUTHWEST', L.stampY + (WIDE ? 95 : 125), ease(t, h + .3, h + .65)); }
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  L9: (c, t, d) => { const pre = WIDE ? 0 : .9, kSW = WIDE ? 1 : ease(t, 0, pre), k = ease(t, pre + .1, d * .6), p = ease(t, 0, d, 'inOutSine');
    const closeT = d * .6, pulse = Math.max(0, 1 - Math.abs(t - closeT - .15) / .35);
    map(c, above(lerp3([-6500, -2000, 0], CITY, ease(t, d * .5, d)), M.lerp(WIDE ? 34000 : 40000, CITYH, p), .22), Object.assign(all(['s23']), { s20: kSW, s21: kSW, s23: k }), { gap: t < closeT ? .45 : 0, bnd: .3, hot: k < 1 ? ['s23'] : null, pulse });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    if (!WIDE && t < pre + .9) chip(c, 'SOUTHWEST: 2020-2021', L.stampY, ease(t, 0, .3));
    else { stamp(c, 'DEC 19, 2023', t, pre + .3, CX, L.stampY, WIDE ? 92 : 96); chip(c, 'THE LOOP CLOSES', L.stampY + (WIDE ? 95 : 125), ease(t, closeT, closeT + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); }
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  L10: (c, t, d) => { map(c, cam(M.moves.orbit([CITY[0], CITY[1] + (WIDE ? 0 : 3000), 0], CITYH * ZC * .62, CITYH * ZC * .8, 255, 22, ease(t, 0, d, 'linear'))), all(), { bnd: .3 });
    band(c, WIDE ? 40 : 230, WIDE ? 420 : 720, .6); const k = ease(t, .2, 1.6, 'outCubic');
    M.text(c, Math.round(101 * k) + ' km', CX, WIDE ? 70 : 290, { size: L.big + (WIDE ? 20 : 30), weight: 800, align: 'center', color: k >= 1 ? GOLD : '#fff' });
    chip(c, 'FREEWAY ALL THE WAY AROUND', WIDE ? 290 : 560, ease(t, 1.5, 1.9, 'outBack'));
    mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road', false); },
  L11: (c, t, d) => { const p = ease(t, 0, d * .5, 'inOutCubic');
    map(c, above(lerp3(CITY, [-5600, -8000, 0], p), M.lerp(CITYH, WIDE ? 24000 : 28000, p), .28), all(), { bnd: .3, hot: ['s20', 's21'], idea: ease(t, d * .3, d * .55), ideaA: .9,
      labels: [{ p: [-4600, -9800], s: 'TODAY', k: ease(t, d * .55, d * .7), dx: WIDE ? 200 : 150, dy: 0, size: WIDE ? 40 : 44, col: '#ffe08a' }, { p: [-6600, -5200], s: '1952 IDEA', k: ease(t, d * .4, d * .55), dx: WIDE ? -170 : -150, dy: 0, size: WIDE ? 40 : 44, col: PALE }] });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    stamp(c, '1952 → 2021', t, d * .25, CX, L.stampY, WIDE ? 92 : 96); chip(c, 'ALMOST 70 YEARS', L.stampY + (WIDE ? 95 : 125), ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    M.text(c, 'dashed line: schematic', WIDE ? W - 60 : CX, WIDE ? H - 120 : 1330, { size: 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: ease(t, d * .5, d * .65) });
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  Q: (c, t, d) => { map(c, above(CITY, M.lerp(CITYH, CITYH * .92, ease(t, 0, d)), .22), all(), { bnd: .3 });
    headline(c, t, 'Has the ring road changed how you get around?', ['ring', 'road'], L.hookY, WIDE ? 100 : 112);
    mapCredit(c, null, false); },
  C: (c, t, d) => { map(c, above(CITY, CITYH * .92, .22), all(), { bnd: .3 }); c.fillStyle = 'rgba(7,13,24,.92)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Has the ring road changed how you get around? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .4 }, L1: { kind: 'push', dur: .4 }, L2: { kind: 'dissolve', dur: .45 }, L3: { kind: 'push', dur: .4 }, L4: { kind: 'dissolve', dur: .4 },
  L5: { kind: 'dissolve', dur: .35 }, L6: { kind: 'dissolve', dur: .35 }, L7: { kind: 'push', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'zoom', dur: .4 },
  L10: { kind: 'dissolve', dur: .45 }, L11: { kind: 'dissolve', dur: .45 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => { if (!ORDER[i + 1]) return undefined; if (CUT === 'short' && id === 'L1') return { kind: 'push', dur: .4 }; if (CUT === 'short' && id === 'L7') return { kind: 'push', dur: .4 }; return TRANS[id]; };

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { // designed cover: frame-0 map + 3-6 word hook, full bleed
  if (!WIDE) { band(c, 180, 1000, .7); M.text(c, 'IT TOOK', CX, 300, { size: 150, weight: 900, align: 'center' }); M.text(c, 'A LIFETIME', CX, 470, { size: 150, weight: 900, align: 'center', color: GOLD });
    M.text(c, 'TO CLOSE', CX, 640, { size: 150, weight: 900, align: 'center' }); M.chip(c, "CALGARY'S RING ROAD", CX, 860, { align: 'center', size: 58, bg: RED, color: '#fff' }); }
  else { const g = c.createLinearGradient(0, 0, W * .62, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(.75, 'rgba(7,13,24,.6)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'IT TOOK', 90, 170, { size: 170, weight: 900 }); M.text(c, 'A LIFETIME', 90, 360, { size: 170, weight: 900, color: GOLD }); M.text(c, 'TO CLOSE', 90, 550, { size: 170, weight: 900 });
    M.chip(c, "CALGARY'S RING ROAD", 94, 800, { size: 64, bg: RED, color: '#fff' }); }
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

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: 1.1, sfx: 'pop', gain: -13 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L1') { at(d * .3, 'stamp', -8); at(d * .45, 'pop', -12); at(d * .35, 'riser', -20, { dur: d * .4 }); }
    if (id === 'L2') { at(d * .3, 'riser', -18, { dur: d * .4 }); at(d * .35, 'stamp', -8); at(d * .55, 'pop', -12); }
    if (id === 'L3') { at(.3, 'riser', -18, { dur: d * .4 }); at(.4, 'stamp', -8); at(d * .5, 'stamp', -8); at(d * .5, 'riser', -18, { dur: d * .4 }); }
    if (id === 'L4') { at(.3, 'stamp', -6); at(0, 'swell', -20, { dur: d }); }
    if (id === 'L5') { at(.4, 'ping', -13); at(.7, 'pop', -12); }
    if (id === 'L6') { at(.1, 'stamp', -8); at(.55, 'thud', -8); }
    if (id === 'L7') { at(.1, 'stamp', -8); at(.5, 'stamp', -7); at(d * .3, 'thud', -13); [0, 1, 2].forEach(j => at(d * .3 + .35 + j * .45, 'pop', -13)); }
    if (id === 'L8') { at(.4, 'riser', -18, { dur: d * .4 }); at(.4, 'stamp', -8); at(d * .55, 'stamp', -8); }
    if (id === 'L9') { at(WIDE ? 0 : .9, 'riser', -16, { dur: d * .5 }); at((WIDE ? 0 : .9) + .3, 'stamp', -7); at(d * .6, 'impact', -7); at(d * .6, 'ping', -12); }
    if (id === 'L10') { at(.2, 'ticks', -15, { dur: 1.4 }); at(1.6, 'impact', -10); at(1.9, 'pop', -12); }
    if (id === 'L11') { at(0, 'swell', -18, { dur: d }); at(d * .25, 'stamp', -8); at(d * .45, 'pop', -12); }
  });
  return cues; };

window.TOTAL = () => S.total;
