/* 2026-12-29 FLAGSHIP: "This is where Calgary's streets stop being straight" · Calgary Insight ORIGINS.
 * Lead identity Storyteller: a north-up night map of every real street (City of Calgary Street Centreline, 4dx8-rtm5),
 * gold = straight N-S/E-W segments, blue = curved or angled, orange = Upper Mount Royal + Scarboro (Olmsted / CPR).
 * Borrowed: Data Explainer (kinetic hook, stamps, chips, cumulative reveal), Civic Analyst (quote card, source lines, schematics).
 * --param cut=short|wide · --param thumb=1 · --param vd=<16 measured line lengths>. --assets assets/ (streets.js, shade.jpg) */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 124, stampY: 150, chip: 46, name: 104 } : { hookY: 300, hook: 132, stampY: 330, chip: 54, name: 110 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.6, 4.2, 6.6, 4.6, 4.2, 4.0, 8.2, 3.2, 8.0, 5.0, 5.2, 5.6, 5.6, 7.2, 3.0, 2.9];
const LINES = {
 L0: "This is where Calgary's streets stop being straight.",
 L1: 'And the shape of your street is a clue to when your neighbourhood was built.',
 L2: "It starts with a grid. In eighteen eighty-four, railway surveyors were laying out Calgary's streets and avenues.",
 L3: 'Across the prairie, the land survey drew squares, whatever the land looked like.',
 L4: 'For about seventy-five years, Calgary grew block by block, in a grid.',
 L5: 'But there was a big exception. And it came from the same railway.',
 L6: 'Around nineteen ten, the railway brought in the Olmsted Brothers, a design firm from Massachusetts, to plan Scarboro and help plan Mount Royal.',
 L7: 'In both neighbourhoods, the streets curve to follow the hills.',
 L8: 'Calgary almost went further. In nineteen thirteen, the City hired a planner named Thomas Mawson, who preferred curving streets to the grid.',
 L9: "Then the First World War ended Calgary's boom, and his plan was never carried out.",
 L10: 'The big change came after the Second World War, with a huge surge in car ownership.',
 L11: 'New neighbourhoods were planned around an elementary school, with crescents and bent streets.',
 L12: "And Calgary's suburbs built after nineteen sixty are full of curving streets and cul-de-sacs.",
 L13: 'One retired City transit planner says curves also meant more land to sell, with less of it going to roads and back lanes.',
 Q: 'So, is your street a straight line or a curve?',
 C: 'Straight or curved? Drop your thoughts below.',
};
const IDX = { Q: 14, C: 15 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = WIDE ? ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','L13','Q','C'] : ['L0','L1','L2','L4','L5','L6','L7','L10','L11','L12','Q','C'];
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 }), sc = S.scenes;
const GOLD = '#ffc24a', BLUE = '#4f9cff', ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#060c18', SEPIA = '#c9a46a';
const lp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (t, a, b, e) => M.seg(t, a, b, e);

// ---------- street paths (built once) ----------
const NR = 64, RSTEP = 500, ORG = [-200, 300];   // rings of 500 m from downtown (Stephen Avenue area)
let RG, RC, LANE, MAJ, OLM, OLMO, BND, RIV, WAT, ROADS, SHADE, TER = { x0: -46000, x1: 16000, y0: -17000, y1: 23000 };
const ring = (x, y) => Math.min(NR - 1, Math.floor(Math.hypot(x - ORG[0], y - ORG[1]) / RSTEP));
function inPoly(x, y, polys) { let ins = false; polys.forEach(p => p.forEach(r => { for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } })); return ins; }
function build() {
  RG = Array.from({ length: NR }, () => new Path2D()); RC = Array.from({ length: NR }, () => new Path2D()); LANE = [new Path2D(), new Path2D()]; MAJ = new Path2D(); OLM = new Path2D();
  const G = window.GEO, com = n => G.communities.items.find(i => i.name === n).polys, UMR = com('UPPER MOUNT ROYAL'), SCA = com('SCARBORO');
  OLMO = [UMR, SCA];
  for (const s of window.STREETS) {
    const code = s[0], g = code & 1, lane = code & 2, maj = code & 4, n = (s.length - 1) / 2; let mx = 0, my = 0;
    for (let i = 0; i < n; i++) { mx += s[1 + 2 * i]; my += s[2 + 2 * i]; } mx /= n; my /= n;
    const path = lane ? LANE[g] : (g ? RG : RC)[ring(mx, my)];
    path.moveTo(s[1], s[2]); for (let i = 1; i < n; i++) path.lineTo(s[1 + 2 * i], s[2 + 2 * i]);
    if (maj) { MAJ.moveTo(s[1], s[2]); for (let i = 1; i < n; i++) MAJ.lineTo(s[1 + 2 * i], s[2 + 2 * i]); }
    if (!lane && Math.abs(mx + 1500) < 1700 && my < 200 && my > -2500 && (inPoly(mx, my, UMR) || inPoly(mx, my, SCA))) { OLM.moveTo(s[1], s[2]); for (let i = 1; i < n; i++) OLM.lineTo(s[1 + 2 * i], s[2 + 2 * i]); }
  }
  const P = rs => { const p = new Path2D(); rs.forEach(r => r.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); return p; };
  BND = new Path2D(); G.boundary.forEach(poly => BND.addPath(P(poly)));
  RIV = new Path2D(); G.rivers.forEach(r => r.lines.forEach(l => l.forEach((q, i) => i ? RIV.lineTo(q[0], q[1]) : RIV.moveTo(q[0], q[1]))));
  WAT = new Path2D(); G.water.forEach(w => w.polys.forEach(poly => WAT.addPath(P(poly))));
  ROADS = G.roads.filter(r => r.class === 'motorway' || r.class === 'trunk' || r.class === 'primary').flatMap(r => r.lines).map(l => { const c = [0]; for (let i = 1; i < l.length; i++) c.push(c[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1])); return { l, c, len: c[c.length - 1] }; }).filter(r => r.len > 800);
}
window.PRELOAD = async () => {
  await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©')));
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'streets.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  SHADE = await M.loadImage('shade.jpg'); build();
};

// ---------- camera: centre (m east, m north of downtown), metres per pixel ----------
const V = (x, y, m) => ({ x, y, m });
const mv = (a, b, p) => ({ x: lp(a.x, b.x, p), y: lp(a.y, b.y, p), m: Math.exp(lp(Math.log(a.m), Math.log(b.m), p)) });
const CITY = WIDE ? V(-900, -3600, 32) : V(-900, -4400, 25), CITYC = WIDE ? V(-600, -1500, 24) : V(-600, -1500, 15);
const CORE = WIDE ? V(-300, -600, 6.4) : V(-300, -900, 7.2), CORE2 = WIDE ? V(-300, -600, 12) : V(-300, -900, 13);
const SW = WIDE ? V(-1500, -1150, 2.0) : V(-1520, -1250, 3.0), SW2 = WIDE ? V(-1450, -1200, 1.6) : V(-1500, -1250, 2.4);
let VW = CITY;
const PX = (x, y) => ({ x: W / 2 + (x - VW.x) / VW.m, y: H / 2 - (y - VW.y) / VW.m });
function world(c, v) { VW = v; c.setTransform(1 / v.m, 0, 0, -1 / v.m, W / 2 - v.x / v.m, H / 2 + v.y / v.m); }
function screen(c) { c.setTransform(1, 0, 0, 1, 0, 0); }
/** draw the map. o: grid/curve brightness (0..1), gR/cR ring reach (metres; Infinity = all), olm (0..1 orange), relief, sepia, glowG/glowC */
function map(c, v, o = {}) {
  VW = v; screen(c); const g0 = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75); g0.addColorStop(0, '#0e1a30'); g0.addColorStop(1, INK); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  if (o.relief > 0) { const a = PX(TER.x0, TER.y1), b = PX(TER.x1, TER.y0); c.save(); c.globalAlpha = o.relief * .6; c.drawImage(SHADE, a.x, a.y, b.x - a.x, b.y - a.y); c.restore(); c.fillStyle = `rgba(8,16,32,${o.relief * .35})`; c.fillRect(0, 0, W, H); }
  world(c, v); const m = v.m, lw = px => px * m;
  c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(40,100,170,.55)'; c.fill(WAT, 'evenodd'); c.strokeStyle = 'rgba(90,160,230,.75)'; c.lineWidth = lw(m > 12 ? 2 : 3.5); c.stroke(RIV);
  const gb = o.grid ?? 1, cb = o.curve ?? .8, gR = o.gR ?? Infinity, cR = o.cR ?? Infinity, base = m > 14 ? .9 : m > 6 ? 1.3 : 2.0;
  const draw = (arr, reach, col, a, wpx, dimA) => { for (let i = 0; i < NR; i++) { const r0 = i * RSTEP, k = reach === Infinity ? 1 : cl((reach - r0) / RSTEP); const al = dimA + (a - dimA) * k; if (al <= .01) continue; c.globalAlpha = al; c.strokeStyle = col; c.lineWidth = lw(wpx); c.stroke(arr[i]); } };
  if (m < 9) { c.globalAlpha = .28 * Math.max(gb, cb); c.strokeStyle = '#8fa3c4'; c.lineWidth = lw(.8); c.stroke(LANE[0]); c.stroke(LANE[1]); }
  draw(RC, cR, BLUE, cb, base, o.cDim ?? cb * .25);
  draw(RG, gR, GOLD, gb, base * 1.1, o.gDim ?? gb * .25);
  if (o.glowG > 0) { c.save(); c.shadowColor = GOLD; c.shadowBlur = 18; draw(RG, Infinity, '#ffe2a0', o.glowG * .7, base * 1.6, 0); c.restore(); }
  if (o.glowC > 0) { c.save(); c.shadowColor = BLUE; c.shadowBlur = 18; draw(RC, Infinity, '#a8ccff', o.glowC * .6, base * 1.4, 0); c.restore(); }
  if (o.olm > 0) { c.globalAlpha = o.olm; c.save(); c.shadowColor = ORANGE; c.shadowBlur = 14; c.strokeStyle = ORANGE; c.lineWidth = lw(base * 2.4); c.stroke(OLM); c.restore(); }
  if (o.outline > 0) { c.globalAlpha = o.outline; c.strokeStyle = ORANGE; c.lineWidth = lw(5); c.setLineDash([lw(14), lw(10)]); OLMO.forEach(p => p.forEach(rs => rs.forEach(r => { c.beginPath(); r.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.stroke(); }))); c.setLineDash([]); }
  c.globalAlpha = .6; c.strokeStyle = '#ffffff'; c.lineWidth = lw(m > 12 ? 2.2 : 3); c.stroke(BND); c.globalAlpha = 1;
  screen(c);
  if (o.sepia > 0) { c.fillStyle = `rgba(70,48,20,${o.sepia * .45})`; c.fillRect(0, 0, W, H); }
}

// ---------- furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(6,12,24,0)'); g.addColorStop(.25, `rgba(6,12,24,${a})`); g.addColorStop(.75, `rgba(6,12,24,${a})`); g.addColorStop(1, 'rgba(6,12,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || L.name, y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1452 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const MAPC = c => note(c, WIDE ? 'Streets: City of Calgary Open Data (Street Centreline) · Map © OpenStreetMap contributors · City of Calgary' : 'Streets: City of Calgary Open Data · Map © OpenStreetMap', 0);
const KEY = c => note(c, WIDE ? 'Gold: straight north-south or east-west streets · Blue: curved or angled' : 'Gold = straight grid · Blue = curved or angled', 1);
const pinS = (c, x, y, s, k, o = {}) => { if (k <= 0) return; const p = PX(x, y), dy = o.dy ?? (WIDE ? -90 : -110), size = o.size || (WIDE ? 46 : 52), r = Math.min(1, k), col = o.color || '#ffffff'; c.save(); c.globalAlpha = r; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; const X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w), Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.88)'; c.fill(); c.strokeStyle = col; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 150 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };
const legend = (c, k1, k2) => { const y = WIDE ? H - 230 : 1130; if (k1 > 0) M.chip(c, 'STRAIGHT GRID', WIDE ? CX - 20 : CX - 18, y, { align: 'right', size: L.chip, bg: GOLD, color: NAVY, alpha: Math.min(1, k1) }); if (k2 > 0) M.chip(c, 'CURVES', WIDE ? CX + 20 : CX + 18, y, { align: 'left', size: L.chip, bg: BLUE, color: '#fff', alpha: Math.min(1, k2) }); };
const tt = (t, d) => cl(t / d, -0.2, 1.2);

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = ease(t, 0, d + 1, 'inOutSine'); map(c, mv(CITY, CITYC, p * .75), { grid: 1, curve: .55, glowG: .35 + .35 * Math.sin(t * 3) ** 2 });
    band(c, WIDE ? 40 : 190, WIDE ? 520 : 760, .55); M.kinetic(c, 'Where the straight streets end', t, CX, L.hookY, { size: WIDE ? 140 : L.hook, maxW: WIDE ? 1500 : 880, t0: -.12, every: .12, weight: 900, highlight: ['straight'], accent: GOLD });
    MAPC(c); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(mv(CITY, CITYC, .75), CITYC, p), { grid: 1, curve: .8, glowG: Math.sin(Math.PI * cl(t / (d * .45))) , glowC: Math.sin(Math.PI * cl((t - d * .45) / (d * .45))) });
    legend(c, ease(t, d * .08, d * .08 + .3, 'outBack'), ease(t, d * .45, d * .45 + .3, 'outBack')); chip(c, 'YOUR STREET = A CLUE', L.stampY, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); north(c, 1); KEY(c); MAPC(c); },
  L2: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(CORE, mv(CORE, CORE2, .3), p), { grid: 1, curve: .5, gR: lp(200, 4200, ease(t, d * .2, d * .95, 'inOutSine')), gDim: .06, cDim: .1 });
    big(c, '1884', t, d * .38, { size: WIDE ? 170 : 190, color: GOLD }); chip(c, 'RAILWAY SURVEYORS', L.stampY + (WIDE ? 190 : 220), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    pinS(c, -100, 450, 'DOWNTOWN', ease(t, d * .2, d * .2 + .35, 'outBack'), { dy: WIDE ? 120 : 160 }); north(c, 1); MAPC(c); },
  L3: (c, t, d) => survey(c, t, d),
  L4: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(mv(CORE, CORE2, .3), WIDE ? V(-500, -1500, 15) : V(-600, -1800, 15), p), { grid: 1, curve: .5, gR: lp(4200, 9500, ease(t, 0, d * .9, 'inOutSine')), gDim: .06, cDim: .1, glowG: .25 });
    chip(c, 'ABOUT 75 YEARS OF GRID', L.stampY, ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: L.chip * 1.1 }); north(c, 1); MAPC(c); note(c, 'Grid shown growing outward from downtown: illustrative order', 1); },
  L5: (c, t, d) => { const p = ease(t, 0, d * .85, 'inOutCubic'); map(c, mv(WIDE ? V(-500, -1500, 15) : V(-600, -1800, 15), SW, p), { grid: 1, curve: .8, outline: ease(t, d * .45, d * .6) * (.6 + .4 * Math.sin(t * 6)) });
    chip(c, 'A BIG EXCEPTION', L.stampY, ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: ORANGE, color: '#fff', size: L.chip * 1.15 }); north(c, 1); MAPC(c); },
  L6: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(SW, SW2, p * .5), { grid: .85, curve: .7, outline: .55, olm: ease(t, d * .05, d * .3) });
    pinS(c, -2380, -420, 'SCARBORO', ease(t, d * .5, d * .5 + .35, 'outBack'), { dy: WIDE ? 190 : -20, dx: WIDE ? -120 : 330, color: ORANGE, size: WIDE ? 52 : 58 }); pinS(c, -900, -1650, 'MOUNT ROYAL', ease(t, d * .82, d * .82 + .35, 'outBack'), { dy: WIDE ? -170 : 60, dx: WIDE ? 60 : -300, color: ORANGE, size: WIDE ? 52 : 58 });
    chip(c, 'AROUND 1910', L.stampY, ease(t, .1, .45, 'outBack'), { bg: '#ffffff', color: NAVY, size: L.chip * 1.1 }); chip(c, 'OLMSTED BROTHERS · MASSACHUSETTS', L.stampY + (WIDE ? 92 : 112), ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: ORANGE, color: '#fff' });
    north(c, 1); MAPC(c); note(c, 'Highlighted: Upper Mount Royal and Scarboro', 1); },
  L7: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(mv(SW, SW2, .5), SW2, p), { grid: .6, curve: .55, olm: 1, relief: ease(t, 0, d * .5), outline: .3 });
    chip(c, 'FOLLOWING THE HILLS', L.stampY, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: ORANGE, color: '#fff', size: L.chip * 1.15 }); north(c, 1); MAPC(c); note(c, 'Shaded relief: Terrain Tiles (Mapzen)', 1); },
  L8: (c, t, d) => mawson(c, t, d, 0),
  L9: (c, t, d) => mawson(c, t, d, 1),
  L10: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(CITYC, CITY, p * .7), { grid: .55, curve: .35 }); cars(c, t);
    chip(c, 'AFTER THE SECOND WORLD WAR', L.stampY, ease(t, .1, .45, 'outBack'), { bg: '#ffffff', color: NAVY }); chip(c, 'CAR OWNERSHIP SURGES', L.stampY + (WIDE ? 92 : 112), ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ff5a4f', color: '#fff', size: L.chip * 1.1 }); north(c, 1); MAPC(c); },
  L11: (c, t, d) => unit(c, t, d),
  L12: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(mv(CITYC, CITY, .7), CITY, p), { grid: .9, curve: 1, cR: lp(3500, 26000, ease(t, d * .05, d * .9, 'inOutSine')), cDim: .08, glowC: .3 * ease(t, d * .4, d) });
    big(c, 'AFTER 1960', t, d * .15, { size: WIDE ? 130 : 140, color: '#a8ccff' }); chip(c, 'CURVES & CUL-DE-SACS', L.stampY + (WIDE ? 160 : 180), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: BLUE, color: '#fff', size: L.chip * 1.1 }); north(c, 1); KEY(c); MAPC(c); },
  L13: (c, t, d) => blocks(c, t, d),
  Q: (c, t, d) => { map(c, mv(CITY, CITYC, .2 + .25 * tt(t, d)), { grid: 1, curve: .9, glowG: .2, glowC: .2 }); band(c, WIDE ? 30 : 180, WIDE ? 560 : 900, .6);
    M.kinetic(c, 'Is your street a straight line or a curve?', t, CX, L.hookY, { size: WIDE ? 120 : 118, maxW: WIDE ? 1500 : 860, weight: 900, every: .07, highlight: ['straight', 'curve?'], accent: GOLD }); legend(c, 1, 1); MAPC(c); },
  C: (c, t, d) => { map(c, mv(CITY, CITYC, .45 + .2 * tt(t, d)), { grid: 1, curve: .9 }); c.fillStyle = 'rgba(6,12,24,.55)'; c.fillRect(0, 0, W, H); M.closer(c, 'Straight or curved?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['straight', 'curved?'] }); },
};
// L3: schematic survey squares laid over the land, rivers ignoring them
function survey(c, t, d) { const v = mv(V(-1500, -2500, WIDE ? 22 : 24), V(-1500, -2500, WIDE ? 19 : 20), tt(t, d)); map(c, v, { grid: .25, curve: .15, gDim: .25, cDim: .15 });
  const k = ease(t, d * .1, d * .8, 'inOutSine'), step = 1609; world(c, v); c.lineWidth = 3 * v.m; c.strokeStyle = 'rgba(255,236,190,.85)';
  for (let i = -14; i <= 12; i++) { const x = i * step - 200; const ext = 30000 * k; c.beginPath(); c.moveTo(x, 300 - ext); c.lineTo(x, 300 + ext); c.stroke(); }
  for (let j = -20; j <= 14; j++) { const y = j * step + 300; const ext = 30000 * k; c.beginPath(); c.moveTo(-200 - ext, y); c.lineTo(-200 + ext, y); c.stroke(); }
  c.lineWidth = 6 * v.m; c.strokeStyle = 'rgba(110,180,250,.95)'; c.stroke(RIV); screen(c);
  chip(c, 'THE LAND SURVEY: SQUARES', L.stampY, ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: '#fff4d8', color: NAVY, size: L.chip * 1.1 }); chip(c, 'RIVERS IGNORED', L.stampY + (WIDE ? 92 : 112), ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: '#7fc4ff', color: NAVY }); note(c, 'Schematic', 1); MAPC(c); }
// L8/L9: illustrative sketch of curving boulevards over the grid (NOT Mawson's drawing)
function mawson(c, t, d, part) { const v = mv(CORE, CORE2, part ? .55 + .2 * tt(t, d) : .3 + .25 * tt(t, d)); map(c, v, { grid: .8, curve: .4, sepia: part ? 1 - ease(t, d * .3, d * .9) : ease(t, 0, d * .3) });
  const draw = part ? 1 : ease(t, d * .25, d * .95, 'inOutSine'), fade = part ? 1 - ease(t, d * .15, d * .75) : 1; world(c, v); c.save(); c.globalAlpha = fade; c.strokeStyle = '#f3dcae'; c.lineWidth = 5 * v.m; c.setLineDash([]);
  const arcs = [[-300, -600, 1600], [-300, -600, 2600], [-300, -600, 3600]]; arcs.forEach(([x, y, r], i) => { c.beginPath(); c.arc(x, y, r, Math.PI * (.05 + i * .1), Math.PI * (.05 + i * .1) + Math.PI * 1.6 * cl(draw * 1.3 - i * .15)); c.stroke(); });
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3, r = 4200 * cl(draw * 1.2 - .2); c.beginPath(); c.moveTo(-300 + Math.cos(a) * 700, -600 + Math.sin(a) * 700); c.lineTo(-300 + Math.cos(a) * r, -600 + Math.sin(a) * r); c.stroke(); }
  c.beginPath(); c.arc(-300, -600, 600 * cl(draw * 2), 0, 7); c.stroke(); c.restore(); screen(c);
  if (part && fade < 1) { const r = M.rng(4); c.fillStyle = `rgba(243,220,174,${(1 - fade) * .5 * fade * 4})`; for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H + (1 - fade) * 140 * r(); c.fillRect(x, y, 5, 5); } }
  if (!part) { big(c, '1913', t, d * .3, { size: WIDE ? 160 : 180, color: SEPIA }); chip(c, 'THOMAS MAWSON', L.stampY + (WIDE ? 180 : 210), ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: '#f3dcae', color: NAVY, size: L.chip * 1.15 }); chip(c, 'CURVES OVER THE GRID', L.stampY + (WIDE ? 280 : 330), ease(t, d * .75, d * .75 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); }
  else { chip(c, 'FIRST WORLD WAR', L.stampY, ease(t, .1, .45, 'outBack'), { bg: '#d95c4a', color: '#fff', size: L.chip * 1.1 }); chip(c, 'NEVER CARRIED OUT', L.stampY + (WIDE ? 92 : 112), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); }
  note(c, 'Illustration, not Mawson\u2019s drawing', 1); MAPC(c); }
// L10: headlights flowing along the real major roads
function cars(c, t) { const r = M.rng(11); world(c, VW); c.fillStyle = '#ffe9b0'; c.save(); c.shadowColor = '#ffd27a'; c.shadowBlur = 8;
  ROADS.forEach((rd, ri) => { const n = Math.max(1, Math.round(rd.len / 1600)); for (let k = 0; k < n; k++) { const off = r() * rd.len, sp = 1800 + r() * 900, dir = r() < .5 ? 1 : -1; let s = ((off + dir * t * sp) % rd.len + rd.len) % rd.len; let i = 1; while (i < rd.c.length - 1 && rd.c[i] < s) i++; const f = (s - rd.c[i - 1]) / Math.max(1, rd.c[i] - rd.c[i - 1]); const x = lp(rd.l[i - 1][0], rd.l[i][0], f), y = lp(rd.l[i - 1][1], rd.l[i][1], f); c.beginPath(); c.arc(x, y, 3.6 * VW.m, 0, 7); c.fill(); } });
  c.restore(); screen(c); }
// L11: schematic neighbourhood unit (full frame)
function unit(c, t, d) { const g = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .8); g.addColorStop(0, '#13243f'); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const cx = CX, cy = WIDE ? H * .56 : H * .5, s = (WIDE ? 1.0 : 1.15) * lp(1.06, 1, ease(t, 0, d)), R = r => r * s;
  c.save(); c.strokeStyle = 'rgba(120,150,200,.12)'; c.lineWidth = 2; for (let x = -40; x < W + 40; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
  const k1 = ease(t, .1, d * .3, 'outCubic'), k2 = ease(t, d * .3, d * .85, 'inOutSine');
  c.save(); c.globalAlpha = k1; c.fillStyle = '#2f6b3f'; M.rr(c, cx - R(190), cy - R(40), R(380), R(230), R(20)); c.fill(); c.fillStyle = '#f3e7c8'; M.rr(c, cx - R(110), cy - R(150), R(220), R(110), R(10)); c.fill(); c.fillStyle = NAVY; c.fillRect(cx - R(20), cy - R(80), R(40), R(40)); c.restore();
  c.save(); c.strokeStyle = BLUE; c.lineCap = 'round'; c.lineWidth = R(16); c.shadowColor = BLUE; c.shadowBlur = 12;
  const rings = [[330, -.15, 1.15], [330, .85, 2.15], [470, .05, .95], [470, 1.05, 1.95], [610, -.1, .6], [610, .4, 1.1], [610, .9, 1.6], [610, 1.4, 2.1]];
  rings.forEach(([r, a0, a1], i) => { const k = cl(k2 * 1.6 - i * .08); if (k <= 0) return; c.beginPath(); c.ellipse(cx, cy + R(40), R(r) * (WIDE ? 1.45 : 1), R(r) * (WIDE ? .78 : 1.15), 0, a0 * Math.PI, (a0 + (a1 - a0) * k) * Math.PI); c.stroke(); });
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .5, k = cl(k2 * 1.4 - .3 - i * .06); if (k <= 0) continue; const rx = WIDE ? 1.45 : 1, ry = WIDE ? .78 : 1.15; c.beginPath(); c.moveTo(cx + Math.cos(a) * R(330) * rx, cy + R(40) + Math.sin(a) * R(330) * ry); c.lineTo(cx + Math.cos(a) * R(lp(330, 760, k)) * rx, cy + R(40) + Math.sin(a) * R(lp(330, 760, k)) * ry); c.stroke(); }
  c.restore();
  chip(c, 'ELEMENTARY SCHOOL', cy - R(240), ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: '#f3e7c8', color: NAVY, size: WIDE ? 40 : 46 });
  chip(c, 'CRESCENTS', cy + R(WIDE ? 430 : 820), ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: BLUE, color: '#fff', size: WIDE ? 44 : 50 });
  chip(c, 'NEIGHBOURHOOD UNIT', L.stampY, ease(t, 0, .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: L.chip * 1.1 }); note(c, 'Schematic', 1); }
// L13: grid block vs curved block, road area tinted, with the attributed quote (wide only)
function blocks(c, t, d) { c.fillStyle = INK; c.fillRect(0, 0, W, H); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#13243f'); g.addColorStop(1, INK); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const k = ease(t, .1, d * .45, 'inOutSine'), box = (x0, y0, w, h) => ({ x0, y0, w, h }), A = box(230, 300, 620, 400), B = box(1070, 300, 620, 400);
  c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(255,194,74,.16)'; c.fillRect(A.x0, A.y0, A.w, A.h); c.fillStyle = 'rgba(79,156,255,.16)'; c.fillRect(B.x0, B.y0, B.w, B.h);
  c.fillStyle = 'rgba(200,210,230,.55)'; for (let i = 0; i <= 4; i++) { c.fillRect(A.x0 + i * A.w / 4 - 12, A.y0, 24, A.h); } for (let j = 0; j <= 3; j++) c.fillRect(A.x0, A.y0 + j * A.h / 3 - 12, A.w, 24);
  c.fillStyle = 'rgba(200,210,230,.30)'; for (let i = 0; i < 4; i++) c.fillRect(A.x0 + (i + .5) * A.w / 4 - 5, A.y0, 10, A.h);
  c.strokeStyle = 'rgba(200,210,230,.55)'; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(B.x0, B.y0 + B.h * .5); c.bezierCurveTo(B.x0 + B.w * .35, B.y0 + B.h * .05, B.x0 + B.w * .65, B.y0 + B.h * .95, B.x0 + B.w, B.y0 + B.h * .5); c.stroke();
  [[.25, .3, -1], [.5, .55, 1], [.75, .7, -1]].forEach(([u, v, s]) => { const x = B.x0 + B.w * u, y = B.y0 + B.h * v; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 20 * s, y + s * 150); c.stroke(); c.beginPath(); c.arc(x + 20 * s, y + s * 150 + s * 26, 34, 0, 7); c.stroke(); });
  c.restore();
  big(c, 'GRID', t, .2, { x: A.x0 + A.w / 2, y: 170, size: 92, color: GOLD }); big(c, 'CURVES', t, .45, { x: B.x0 + B.w / 2, y: 170, size: 92, color: '#a8ccff' });
  const q = ease(t, d * .35, d * .55, 'outCubic'); if (q > 0) { c.save(); c.globalAlpha = q; const y = 770 - (1 - q) * 30; M.rr(c, 230, y - 30, 1460, 132, 18); c.fillStyle = 'rgba(6,14,28,.9)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
    M.text(c, '\u201CMore saleable land \u2026 less land devoted to roadways and alleys\u201D', W / 2, y - 6, { size: 46, weight: 700, align: 'center', color: '#fff', maxW: 1400 }); M.text(c, '\u2014 Neil McKendrick, retired City of Calgary transit planner (via Everyday Tourist)', W / 2, y + 56, { size: 28, weight: 500, align: 'center', color: '#dfe7f2', maxW: 1400 }); c.restore(); }
  note(c, 'Schematic', 1); }

const TRANS = { L0: { kind: 'cut' }, L1: { kind: 'dissolve', dur: .4 }, L2: { kind: 'zoom', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'dissolve', dur: .3 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'dissolve', dur: .3 }, L9: { kind: 'push', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'zoom', dur: .4 }, L12: { kind: 'push', dur: .4 }, L13: { kind: 'dissolve', dur: .4 }, Q: { kind: 'cut' } };
if (!WIDE) { TRANS.L2 = { kind: 'dissolve', dur: .4 }; TRANS.L7 = { kind: 'push', dur: .4 }; TRANS.L12 = { kind: 'dissolve', dur: .4 }; }
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { map(c, WIDE ? V(-600, -1700, 19) : mv(CITY, CITYC, .55), { grid: 1, curve: .75, glowG: .55 }); band(c, WIDE ? -160 : 160, WIDE ? 760 : 1000, .6);
  if (!WIDE) { M.text(c, 'WHERE', CX, 300, { size: 190, weight: 900, align: 'center' }); M.text(c, 'THE GRID', CX, 480, { size: 175, weight: 900, align: 'center', color: GOLD }); M.text(c, 'ENDS', CX, 660, { size: 250, weight: 900, align: 'center', color: '#8fc0ff' }); }
  else { M.text(c, 'WHERE THE', 80, 60, { size: 190, weight: 900 }); M.text(c, 'GRID', 80, 250, { size: 230, weight: 900, color: GOLD }); M.text(c, 'ENDS', 640, 250, { size: 230, weight: 900, color: '#8fc0ff' }); }
  const s = WIDE ? 64 : 84, x = WIDE ? 70 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { vignette: THUMB ? 0 : .14, grain: THUMB ? 0 : .03 }, scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: ORDER[i + 1] ? TRANS[id] : undefined, draw: (c, t) => THUMB ? thumbArt(c) : D[id](c, t, sc[i].sceneDur) })), letterbox: () => 0,
  overlay: (c, t, info) => { if (THUMB) return; const last = info.index === ORDER.length - 1; if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0 && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 130 } : { bottom: 1420 });
    const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); } }); };
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -17 : -12 }); }
    if (id === 'L1') { a(d * .08, 'pop', -12); a(d * .45, 'pop', -12); a(d * .7, 'stamp', -10); }
    if (id === 'L2') { a(d * .2, 'pop', -12); a(d * .38, 'stamp', -8); a(d * .55, 'pop', -12); a(d * .2, 'riser', -21, { dur: d * .7 }); }
    if (id === 'L3') { a(d * .15, 'pop', -12); a(d * .7, 'pop', -12); }
    if (id === 'L4') { a(0, 'riser', -20, { dur: d * .9 }); a(d * .25, 'stamp', -10); }
    if (id === 'L5') { a(d * .15, 'impact', -10); a(d * .5, 'ping', -12); }
    if (id === 'L6') { a(.1, 'pop', -12); a(d * .2, 'pop', -12); a(d * .5, 'pop', -11); a(d * .82, 'pop', -11); }
    if (id === 'L7') { a(0, 'swell', -18, { dur: d * .6 }); a(d * .3, 'stamp', -10); }
    if (id === 'L8') { a(d * .25, 'whoosh_rev', -14); a(d * .3, 'stamp', -8); a(d * .45, 'pop', -12); a(d * .75, 'pop', -12); }
    if (id === 'L9') { a(.1, 'boom', -12); a(d * .2, 'whoosh_rev', -13); a(d * .55, 'stamp', -9); }
    if (id === 'L10') { a(0, 'wind', -26, { dur: d }); a(.1, 'pop', -12); a(d * .5, 'stamp', -9); }
    if (id === 'L11') { a(0, 'pop', -12); a(d * .15, 'pop', -12); a(d * .3, 'riser', -21, { dur: d * .5 }); a(d * .7, 'pop', -11); }
    if (id === 'L12') { a(d * .05, 'riser', -19, { dur: d * .85 }); a(d * .15, 'stamp', -8); a(d * .6, 'pop', -11); }
    if (id === 'L13') { a(.2, 'pop', -12); a(.45, 'pop', -12); a(d * .35, 'whoosh', -14); }
    if (id === 'Q') a(0, 'impact', -10); });
  return cues; };
window.TOTAL = () => S.total;
