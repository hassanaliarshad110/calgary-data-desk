/* 2026-12-07 FLAGSHIP: "How Calgary's Oldest Neighbourhood Beat the Downtown Penetrator" (Calgary Insight ORIGINS).
 * Lead identity Storyteller: a night top-down map of today's Calgary (real downtown footprints, Bow and Elbow rivers,
 * Inglewood and Ramsay community boundaries, Fort Calgary landmark, from motion/geo/calgary_base.json).
 * Planned roads, the 9 Avenue SE line, house/factory icons and resident dots are SCHEMATIC / illustration (labelled on screen).
 * Borrowed: Data Explainer stamps and the 6-lanes counter; Civic Analyst document cards (1960 plan, penetrator name, Walker's home).
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-07-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }
               : { hookY: 330, hook: 132, stampY: 400, chip: 50, src: [60, 1462], fov: 64 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-12 = L0-L12, 13 = Q, 14 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [5.2, 6.8, 5.0, 6.5, 4.0, 4.6, 7.0, 8.6, 2.2, 5.6, 7.4, 4.6, 5.6, 1.6, 3.2];
const LINES = {
 L0: "Calgary's oldest neighbourhood was once planned for industry, and a six-lane highway.",
 L1: 'This is Inglewood. It grew up beside Fort Calgary, east of the Elbow River, from eighteen seventy-five.',
 L2: "In eighteen eighty-four, the settlement moved west of the Elbow, to the railway's new townsite.",
 L3: "East Calgary stayed behind: homes and industry, with its own main street, today's Ninth Avenue Southeast.",
 L4: "Its name, Inglewood, came from Colonel James Walker's home nearby.",
 L5: "Then, in nineteen sixty, Calgary's general plan labelled the area industrial.",
 L6: 'By the late nineteen sixties, plans to expand Blackfoot and Bow trails threatened the very future of Inglewood and Ramsay.',
 L7: 'In nineteen seventy-two came a six-lane highway plan to bring suburban traffic downtown, with an unforgettable name: the East Calgary Downtown Penetrator.',
 L8: 'Dozens of homes stood in its way.',
 L9: "Residents fought back. Architect Jack Long, later the area's alderman, helped lead them.",
 L10: 'In nineteen seventy-four, with the community associations taking part, a new plan brought zoning changes and funding for homes.',
 L11: 'And by nineteen seventy-six, they had won. That was the end of the penetrator.',
 L12: "In twenty fourteen, Canada's planners named Inglewood the country's greatest neighbourhood.",
 Q: 'Highway or neighbourhood?',
 C: 'Which would you have picked? Drop your thoughts below.',
};
const IDX = { Q: 13, C: 14 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'],
                short: ['L0','L1','L2','L5','L6','L7','L8','L9','L11','L12','Q','C'] }[CUT];
const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L5', 'L11'].includes(ORDER[i + 1]) ? .6 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RIVER = '#2f6fa6', RIVERHI = '#5fb3ff', RED = '#e2483d', PALE = '#ffe9b8', GREY = '#7d8796';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const LAP = 'City of Calgary, Historic East Calgary LAP (2021)';
const CBCP = 'CBC News';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#33445e', road: '#2a3a52', motorway: '#46566e', community: '#ffffff' };
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const LM = n => (window.GEO.landmarks[n] || {}).xy || [0, 0];
const TOWER = () => LM('Calgary Tower'), FORT = () => LM('Fort Calgary');
const RV = name => (M.geo.river(name) || { lines: [] }).lines;
const COMM = n => { const it = (window.GEO.communities.items || []).find(x => x.name === n); return it ? it.polys.map(p => p[0]) : []; };
let _ING, _RAM; const ING = () => _ING || (_ING = COMM('INGLEWOOD')), RAM = () => _RAM || (_RAM = COMM('RAMSAY'));
const ING_C = [3050, -700], RAM_C = [1950, -1050];
// SCHEMATIC planned roads (not real routes): an east-west band toward downtown, and a north-south band
const EW = [[700, -380], [1500, -400], [2100, -420], [2700, -430], [3400, -440], [4200, -460], [4900, -480]];
const NS = [[2380, 300], [2380, -400], [2330, -1000], [2250, -1700], [2200, -2400]];
const AVE9 = [[2120, -440], [2600, -440], [3100, -445], [3600, -450]];
const HOUSES = (() => { const r = M.rng(7), out = []; for (let x = 1900; x <= 3900; x += 130) for (const s of [-1, 1]) out.push([x + (r() - .5) * 40, -435 + s * (150 + r() * 60), r()]); return out; })();
const DOTS = (() => { const r = M.rng(19), out = []; for (let i = 0; i < 90; i++) { const a = r() * 6.283, rr = 700 + r() * 900; out.push([ING_C[0] + Math.cos(a) * rr * 1.3, ING_C[1] + Math.sin(a) * rr * .8, r()]); } return out; })();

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
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? 330 : 1545, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
function headline(c, t, txt, hl, o = {}) { band(c, WIDE ? 10 : 200, WIDE ? 380 : 780, .62);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, o.y ?? L.hookY, { size: (o.size || L.hook), maxW: WIDE ? 1300 : 860, t0: -0.12, every: .09, highlight: hl }); }
const lbl = (w, p, s, k, o = {}) => { if (k <= 0) return; w.at([p[0], p[1], o.z || 0], (ctx, sp) => s.split('\n').forEach((ln, i) => M.text(ctx, ln, sp.x, sp.y + i * (o.size || 44) * 1.08, { size: o.size || (WIDE ? 44 : 50), weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', alpha: Math.min(1, k), shadow: false, color: o.color || '#fff' }))); };

// ---------- the night map (MAP-A) ----------
function house(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s, y - s * 1.1); ctx.lineTo(x, y - s * 1.9); ctx.lineTo(x + s, y - s * 1.1); ctx.lineTo(x + s, y); ctx.closePath(); ctx.fill(); }
function factory(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.fillRect(x - s * 1.4, y - s * 1.2, s * 2.8, s * 1.2); ctx.fillRect(x + s * .6, y - s * 2.6, s * .6, s * 1.4); }
function igMap(c, cm, t, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 20000, far: 240000, max: .45, color: '#0d1830' } });
  navyBg(c);
  M.geo.addBase(w, { buildings: true, colors: COLS, rivers: false, lrt: false, communities: false, windows: '#ffd98a', windowAlpha: .7, buildingColor: '#2b3b55', roofColor: '#3a4d6b' });
  RV('Elbow River').forEach(l => w.line(l, { wm: 60, color: RIVER, order: -3, alpha: .95, minPx: 2 }));
  RV('Bow River').forEach(l => w.line(l, { wm: 110, color: RIVER, order: -3, alpha: .95, minPx: 2 }));
  if (o.ram) RAM().forEach(r => w.area(r, { fill: PALE, alpha: .18 * o.ram, order: 2, stroke: PALE, strokeAlpha: .8 * o.ram, sw: 3 }));
  const gl = o.glow ?? 1, gr = o.grey || 0;
  ING().forEach(r => { w.area(r, { fill: gr > 0 ? GREY : GOLD, alpha: (gr > 0 ? .35 * gr : .26 * gl), order: 3, stroke: gr > .5 ? '#c3cad4' : GOLD, strokeAlpha: .95 * Math.max(gl, gr), sw: 5 }); });
  if (o.ave9) w.line(AVE9, { wm: 40, color: '#ffffff', order: 6, alpha: .9, minPx: 3, p: o.ave9 });
  const bandA = 1 - (o.strike || 0);
  if (o.ns && bandA > 0) w.line(NS, { wm: 170, color: RED, order: 7, alpha: .62 * bandA, minPx: 5, p: o.ns });
  if (o.ew && bandA > 0) { const wm = 170 + 230 * (o.six || 0); w.line(EW, { wm, color: RED, order: 8, alpha: .7 * bandA, minPx: 6, p: o.ew });
    if (o.six) for (const dy of [-2, -1, 0, 1, 2]) w.line(EW.map(([x, y]) => [x, y + dy * wm / 6]), { wm: dy ? 8 : 14, color: dy ? '#ffffff' : PALE, order: 9, alpha: .85 * o.six * bandA, minPx: 1.5, dash: dy ? [24, 22] : null, p: o.ew }); }
  if (o.houses) HOUSES.forEach(([x, y, r], i) => { const k = CL(o.houses * 1.5 - r * .5); if (k <= 0) return; const hit = Math.abs(y + 435) < 260 * (1 + (o.six || 0)) && o.flash;
    w.at([x, y, 0], (ctx, sp) => { ctx.save(); ctx.globalAlpha = k; const f = hit ? (.5 + .5 * Math.sin(t * 10 + i)) : 0; house(ctx, sp.x, sp.y, WIDE ? 9 : 11, hit ? `rgb(255,${Math.round(255 - 180 * f)},${Math.round(255 - 190 * f)})` : '#ffffff'); ctx.restore(); }); });
  if (o.factories) [[2500, -150], [3300, -120], [2900, -1300], [3600, -900]].forEach(([x, y], i) => { const k = CL(o.factories * 2 - i * .25); if (k > 0) w.at([x, y, 0], (ctx, sp) => { ctx.save(); ctx.globalAlpha = k; factory(ctx, sp.x, sp.y, WIDE ? 12 : 14, '#c3cad4'); ctx.restore(); }); });
  if (o.dots) DOTS.forEach(([x, y, r]) => { const k = CL((o.dots - r * .4) / .6); if (k <= 0) return; const tx = M.lerp(x, ING_C[0] + (x - ING_C[0]) * .45, M.ease.inOutCubic(k)), ty = M.lerp(y, ING_C[1] + (y - ING_C[1]) * .45, M.ease.inOutCubic(k));
    w.at([tx, ty, 0], (ctx, sp) => { ctx.save(); ctx.globalAlpha = .95; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, WIDE ? 6 : 7, 0, 7); ctx.fill(); ctx.restore(); }); });
  if (o.fort) { const f = FORT(), k = o.fort; w.at([f[0], f[1], 0], (ctx, sp) => { ctx.save(); ctx.globalAlpha = k; const yy = sp.y - (1 - k) * 60; ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(sp.x, yy - 34, 16, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(sp.x - 11, yy - 28); ctx.lineTo(sp.x, yy); ctx.lineTo(sp.x + 11, yy - 28); ctx.fill(); ctx.restore(); });
    lbl(w, [f[0] - 420, f[1] + 420], 'FORT\nCALGARY', k, { size: WIDE ? 38 : 44, color: PALE }); }
  if (o.labels) { lbl(w, [ING_C[0], ING_C[1] - 150], 'INGLEWOOD', o.labels, { size: WIDE ? 50 : 60, color: '#fff' }); }
  if (o.rivers) { lbl(w, [1350, 1250], 'BOW RIVER', o.rivers, { size: WIDE ? 32 : 38, color: '#bfe3ff' }); lbl(w, [1100, -1500], 'ELBOW\nRIVER', o.rivers, { size: WIDE ? 32 : 38, color: '#bfe3ff' }); }
  if (o.ramLbl) lbl(w, [RAM_C[0] - 250, RAM_C[1] - 250], 'RAMSAY', o.ramLbl, { size: WIDE ? 44 : 52, color: PALE });
  if (o.downtown) lbl(w, [TOWER()[0] - 300, TOWER()[1] + 500], 'DOWNTOWN', o.downtown, { size: WIDE ? 36 : 42, color: '#ffffff' });
  w.render(c, cm);
}
const above = (p, h, back = .2) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1], 0] });
const HI = WIDE ? 4300 : 6600;
const roadNote = c => note(c, 'planned roads: schematic, not exact routes');

function card(c, t, o) { // a document card
  const cw = WIDE ? 1000 : 900, ch = o.h || (WIDE ? 460 : 560), x = (WIDE ? W * .5 : CX) - cw / 2, y = o.y || (WIDE ? 330 : 560), k = ease(t, .1, .6, 'outCubic');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = o.bg || '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = o.edge || GOLD; c.stroke();
  (o.lines || []).forEach((ln, i) => { const a = ease(t, .4 + i * .35, .8 + i * .35); M.text(c, ln.s, x + cw / 2, y + ln.y, { size: ln.size, weight: ln.w || 800, align: 'center', color: ln.col || '#111a26', shadow: false, alpha: a, maxW: cw - 70 }); });
  c.restore(); }
function rubber(c, s, t, t0, x, y, size) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-.12); const s2 = M.lerp(2.2, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.4) * .92;
  c.font = M.font(size, 900); const tw = c.measureText(s).width; c.lineWidth = 10; c.strokeStyle = RED; M.rr(c, -tw / 2 - 30, -size * .7, tw + 60, size * 1.35, 14); c.stroke(); M.text(c, s, 0, -size * .55, { size, weight: 900, align: 'center', color: RED, shadow: false }); c.restore(); }
const panelL = c => { const g = c.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(7,13,24,.85)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, 900, H); };
const LX = WIDE ? 420 : CX;
const topBand = (c, y1) => { if (WIDE) panelL(c); else band(c, 220, y1, .64); };

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = THUMB ? 1 : ease(t, 0, Math.min(d, 3.4), 'outCubic');
    const from = [M.lerp(TOWER()[0], ING_C[0], .6), -200];
    igMap(c, above([M.lerp(from[0], ING_C[0], p), M.lerp(from[1], ING_C[1], p)], M.lerp(HI * 1.3, HI, p), .18), THUMB ? 2 : t,
      { glow: 1, ew: THUMB ? 1 : M.lerp(.3, 1, ease(t, 0, 2.2, 'outCubic')), six: THUMB ? .6 : 0, labels: THUMB ? 1 : ease(t, 1.4, 2), downtown: THUMB || WIDE ? 0 : 1 - ease(t, 1, 1.6), factories: THUMB ? 0 : ease(t, 2.2, 3.2) });
    if (THUMB) return;
    headline(c, t, 'Planned for industry + a highway', ['highway']);
    chip(c, "CALGARY'S OLDEST NEIGHBOURHOOD", WIDE ? 300 : 690, ease(t, 1.8, 2.15, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 40 : 46 });
    north(c); roadNote(c); src(c, MAPC); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    igMap(c, above([M.lerp(2900, 2500, p), -500], M.lerp(HI, HI * .92, p), .15), t, { glow: ease(t, .2, .8), labels: 1, fort: ease(t, d * .35, d * .5, 'outBack'), rivers: ease(t, d * .55, d * .7), downtown: ease(t, d * .6, d * .75) });
    topBand(c, 700);
    stamp(c, '1875', t, .2, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'EAST OF THE ELBOW', WIDE ? 380 : 560, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    north(c); src(c, MAPC + ' · Heritage Calgary · Canadian Register of Historic Places'); },
  L2: (c, t, d) => { const p = ease(t, .3, d * .8, 'inOutCubic');
    igMap(c, above([M.lerp(2500, 1300, ease(t, 0, d, 'inOutSine')), -300], HI * 1.05, .15), t, { glow: M.lerp(1, .45, p), labels: 1, fort: 1, downtown: 1, rivers: .8 });
    // a glow travels west across the Elbow (screen-space arrow over the map)
    topBand(c, 720);
    stamp(c, '1884', t, .2, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'SETTLEMENT MOVES WEST', WIDE ? 380 : 560, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    chip(c, "RAILWAY'S NEW TOWNSITE", WIDE ? 470 : 650, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    const ax0 = WIDE ? 1500 : 820, ax1 = WIDE ? 950 : 260, ay = WIDE ? 760 : 1080, ax = M.lerp(ax0, ax1, p);
    if (p > 0) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(ax0, ay); c.lineTo(ax, ay); c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.moveTo(ax - 30, ay); c.lineTo(ax + 6, ay - 26); c.lineTo(ax + 6, ay + 26); c.closePath(); c.fill(); c.restore(); }
    north(c); note(c, 'arrow: illustration'); src(c, MAPC + ' · ' + LAP); },
  L3: (c, t, d) => { igMap(c, above([2900, -500], HI * .62, .15), t, { glow: .8, labels: .9, ave9: ease(t, d * .45, d * .9, 'inOutSine'), houses: ease(t, .3, d * .5), factories: ease(t, d * .25, d * .55) });
    topBand(c, 800);
    chip(c, 'EAST CALGARY', WIDE ? 250 : 380, ease(t, .1, .45, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    chip(c, 'HOMES + INDUSTRY', WIDE ? 340 : 480, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    chip(c, 'MAIN STREET: 9 AVENUE SE', WIDE ? 430 : 580, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    north(c); note(c, 'street line and icons: schematic'); src(c, MAPC + ' · ' + LAP); },
  L4: (c, t, d) => { igMap(c, above(ING_C, HI, .15), t, { glow: .5, labels: .6 }); c.fillStyle = 'rgba(7,13,24,.62)'; c.fillRect(0, 0, W, H);
    card(c, t, { y: WIDE ? 260 : 520, h: WIDE ? 420 : 500, lines: [ { s: 'INGLEWOOD', y: WIDE ? 120 : 130, size: WIDE ? 110 : 104 }, { s: 'named for', y: WIDE ? 230 : 250, size: WIDE ? 52 : 54, w: 700, col: '#3b4656' },
      { s: "Colonel James Walker's home", y: WIDE ? 310 : 340, size: WIDE ? 62 : 58, col: '#7a5a12' } ] });
    src(c, 'Source: Canadian Register of Historic Places (Colonel James Walker House)'); },
  L5: (c, t, d) => { const g = ease(t, .2, 1.2);
    igMap(c, above(ING_C, HI, .15), t, { glow: 1 - g, grey: g, labels: 1, factories: 1 });
    topBand(c, 760);
    stamp(c, '1960', t, .1, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'CALGARY GENERAL PLAN', WIDE ? 380 : 560, ease(t, .5, .85, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    rubber(c, 'INDUSTRIAL', t, d * .45, WIDE ? 1350 : CX, WIDE ? 800 : 1180, WIDE ? 110 : 120);
    north(c); src(c, MAPC + ' · Sources: CBC News · J. W. Long (McGill, 1973)'); },
  L6: (c, t, d) => { igMap(c, above([2700, -800], HI * 1.05, .15), t, { glow: 0, grey: 1, labels: 1, ram: ease(t, .4, 1), ramLbl: ease(t, .6, 1.1), ew: ease(t, d * .2, d * .6, 'inOutSine'), ns: ease(t, d * .4, d * .8, 'inOutSine') });
    topBand(c, 820);
    stamp(c, 'LATE 1960s', t, .1, LX, WIDE ? 250 : 400, WIDE ? 80 : 96);
    chip(c, 'EXPAND BLACKFOOT TRAIL', WIDE ? 380 : 560, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: RED, color: '#ffffff', x: LX });
    chip(c, 'EXPAND BOW TRAIL', WIDE ? 470 : 655, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: RED, color: '#ffffff', x: LX });
    chip(c, 'THREAT: INGLEWOOD + RAMSAY', WIDE ? 560 : 750, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX, size: WIDE ? 40 : 46 });
    north(c); roadNote(c); src(c, MAPC + ' · ' + LAP); },
  L7: (c, t, d) => { const six = ease(t, d * .3, d * .6, 'inOutCubic');
    igMap(c, above([2600, -450], HI * .8, .15), t, { glow: 0, grey: 1, labels: .8, ew: 1, six });
    // suburbs -> downtown arrows along the band (screen space, illustration)
    topBand(c, 860);
    stamp(c, '1972', t, .1, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    CNT(c, 6, six, LX, WIDE ? 330 : 480, { size: WIDE ? 110 : 120, suffix: ' LANES', slam: true, decimals: 0, color: '#ffd0cb' });
    chip(c, 'SUBURBS → DOWNTOWN', WIDE ? 500 : 650, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    if (t > d * .55) { const k = ease(t, d * .55, d * .55 + .5, 'outCubic'), cw = WIDE ? 760 : 900, x0 = (WIDE ? LX : CX) - cw / 2, y0 = WIDE ? 600 : 1000;
      c.save(); c.globalAlpha = k; M.rr(c, x0, y0, cw, WIDE ? 200 : 230, 18); c.fillStyle = '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = RED; c.stroke();
      M.text(c, 'EAST CALGARY', x0 + cw / 2, y0 + (WIDE ? 28 : 30), { size: WIDE ? 56 : 64, weight: 900, align: 'center', color: '#111a26', shadow: false });
      M.text(c, 'DOWNTOWN PENETRATOR', x0 + cw / 2, y0 + (WIDE ? 104 : 118), { size: WIDE ? 62 : 70, weight: 900, align: 'center', color: RED, shadow: false, maxW: cw - 40 }); c.restore(); }
    north(c); roadNote(c); src(c, MAPC + ' · Source: CBC News'); },
  L8: (c, t, d) => { igMap(c, above([2800, -440], HI * .55, .15), t, { glow: 0, grey: 1, ew: 1, six: 1, houses: 1, flash: t > .3 });
    topBand(c, 700);
    chip(c, 'DOZENS OF HOMES IN ITS WAY', WIDE ? 250 : 420, ease(t, .15, .5, 'outBack'), { bg: RED, color: '#ffffff', x: LX, size: WIDE ? 44 : 48 });
    note(c, 'planned road and homes: schematic'); src(c, MAPC + ' · Source: CBC News'); },
  L9: (c, t, d) => { const pb = ease(t, d * .35, d * .95, 'inOutSine');
    igMap(c, above(ING_C, HI * .95, .15), t, { glow: pb * .6, grey: 1 - pb * .6, labels: 1, ew: 1, six: 1, strike: pb * .45, dots: ease(t, .1, d * .6, 'linear') });
    topBand(c, 820);
    chip(c, 'RESIDENTS FOUGHT BACK', WIDE ? 250 : 400, ease(t, .15, .5, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    chip(c, 'ARCHITECT JACK LONG', WIDE ? 340 : 500, ease(t, d * .4, d * .4 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    chip(c, 'LATER WARD 9 ALDERMAN', WIDE ? 430 : 595, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: '#0b1f3a', bgAlpha: .92, color: PALE, x: LX });
    north(c); note(c, 'residents and planned road: illustration'); src(c, MAPC + ' · ' + LAP + ' · CBC News'); },
  L10: (c, t, d) => { const g = ease(t, .3, d * .6);
    igMap(c, above(ING_C, HI * .9, .15), t, { glow: g, grey: 1 - g, labels: 1, houses: ease(t, d * .35, d * .8), ew: 1, six: 1, strike: .45 + .25 * g });
    topBand(c, 820);
    stamp(c, '1974', t, .1, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'NEW PLAN', WIDE ? 380 : 560, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    chip(c, 'ZONING CHANGES', WIDE ? 470 : 655, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    chip(c, 'FUNDING FOR HOMES', WIDE ? 560 : 750, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    north(c); note(c, 'icons and planned road: schematic'); src(c, MAPC + ' · ' + LAP); },
  L11: (c, t, d) => { const s = ease(t, .2, d * .5);
    igMap(c, above(ING_C, HI * .95, .15), t, { glow: 1, labels: 1, houses: 1, ew: 1, six: 1, strike: .7 + .3 * s });
    topBand(c, 760);
    stamp(c, '1976', t, .1, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'THEY WON', WIDE ? 380 : 560, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    chip(c, 'END OF THE PENETRATOR', WIDE ? 470 : 655, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    north(c); src(c, MAPC + ' · Source: CBC News'); },
  L12: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    igMap(c, above([ING_C[0], ING_C[1] + 100], M.lerp(HI * .8, HI * 1.15, p), .2), t, { glow: 1 + .3 * Math.sin(t * 3), labels: 1, houses: 1 });
    topBand(c, 820);
    stamp(c, '2014', t, .1, LX, WIDE ? 250 : 400, WIDE ? 84 : 100);
    chip(c, 'GREAT NEIGHBOURHOOD · GRAND PRIZE', WIDE ? 380 : 560, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: WIDE ? 520 : LX, size: WIDE ? 38 : 48 });
    chip(c, 'CANADIAN INSTITUTE OF PLANNERS', WIDE ? 470 : 655, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: WIDE ? 520 : LX, size: WIDE ? 38 : 46 });
    north(c); src(c, MAPC + ' · Sources: Canadian Institute of Planners (2014) · CBC News'); },
  Q: (c, t, d) => { igMap(c, above(ING_C, HI * 1.1, .2), t + 4, { glow: 1, houses: 1, labels: .6 }); band(c, WIDE ? 20 : 220, WIDE ? 420 : 860, .7);
    M.kinetic(c, 'Highway or neighbourhood?', t, CX, WIDE ? 150 : 330, { size: WIDE ? 120 : 124, maxW: WIDE ? 1500 : 860, highlight: ['Highway', 'neighbourhood?'], every: .08 }); },
  C: (c, t, d) => { igMap(c, above(ING_C, HI * 1.1, .2), t + 6, { glow: 1, houses: 1 }); c.fillStyle = 'rgba(7,13,24,.88)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Highway or neighbourhood? Which would you have picked?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Highway', 'neighbourhood?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .35 }, L1: { kind: 'whip', dur: .35 }, L2: { kind: 'wipe', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'push', dur: .4 },
  L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'whip', dur: .35 }, L7: { kind: 'push', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'whip', dur: .35 },
  L10: { kind: 'dissolve', dur: .45 }, L11: { kind: 'zoom', dur: .4 }, L12: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { const g = c.createLinearGradient(0, 0, W * .8, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'A HIGHWAY', 70, 150, { size: 170, weight: 900, color: '#fff' }); M.text(c, 'THROUGH', 70, 340, { size: 170, weight: 900, color: '#fff' }); M.text(c, 'HERE?', 70, 530, { size: 210, weight: 900, color: GOLD });
    M.chip(c, "CALGARY'S OLDEST NEIGHBOURHOOD", 70, 820, { size: 46, bg: GOLD, color: NAVY }); }
  else { band(c, 250, 1120, .74); M.text(c, 'A HIGHWAY', CX, 300, { size: 150, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'THROUGH', CX, 470, { size: 150, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'HERE?', CX, 640, { size: 200, weight: 900, align: 'center', color: GOLD, maxW: 920 });
    M.chip(c, "CALGARY'S OLDEST NEIGHBOURHOOD", CX, 900, { align: 'center', size: 50, bg: GOLD, color: NAVY }); } }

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
    if (id === 'L0') { at(1.8, 'pop', -12); at(2.2, 'riser', -20, { dur: 1.2 }); }
    if (id === 'L1') { at(.2, 'stamp', -8); at(d * .4, 'thud', -12); at(d * .5, 'pop', -12); }
    if (id === 'L2') { at(.2, 'stamp', -8); at(.3, 'whoosh', -14); at(d * .25, 'pop', -12); at(d * .55, 'pop', -12); }
    if (id === 'L3') { at(.1, 'pop', -12); for (let k = 0; k < 8; k++) at(.3 + k * .12, 'tick', -18); at(d * .3, 'pop', -12); at(d * .6, 'pop', -12); }
    if (id === 'L4') { at(.4, 'shutter', -14); }
    if (id === 'L5') { at(.1, 'stamp', -8); at(.5, 'pop', -12); at(d * .45, 'impact', -8); }
    if (id === 'L6') { at(.1, 'stamp', -8); at(0, 'riser', -18, { dur: d }); at(d * .25, 'pop', -12); at(d * .45, 'pop', -12); at(d * .7, 'pop', -12); }
    if (id === 'L7') { at(.1, 'stamp', -8); for (let k = 0; k < 6; k++) at(d * .3 + k * d * .05, 'thud', -14); at(d * .6, 'impact', -10); at(d * .35, 'pop', -12); at(d * .55, 'shutter', -14); }
    if (id === 'L8') { at(.15, 'pop', -12); at(.3, 'ticks', -15, { dur: d * .7 }); }
    if (id === 'L9') { at(.15, 'pop', -12); at(.2, 'ticks', -16, { dur: d * .5 }); at(d * .4, 'pop', -12); at(d * .62, 'pop', -12); at(d * .9, 'impact', -12); }
    if (id === 'L10') { at(.1, 'stamp', -8); at(.3, 'swell', -18, { dur: d * .6 }); at(d * .2, 'pop', -12); at(d * .45, 'pop', -12); at(d * .7, 'pop', -12); }
    if (id === 'L11') { at(.1, 'stamp', -8); at(d * .2, 'impact', -10); at(d * .55, 'pop', -12); at(0, 'swell', -18, { dur: d }); }
    if (id === 'L12') { at(.1, 'stamp', -8); at(0, 'swell', -16, { dur: d }); at(d * .3, 'ping', -12); at(d * .5, 'pop', -12); }
    if (id === 'Q') { at(0, 'swell', -20, { dur: d }); }
  });
  return cues; };
window.TOTAL = () => S.total;
