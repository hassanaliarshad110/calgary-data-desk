/* 2026-12-31 FLAGSHIP: "This Calgary hill got its name from a billboard" (Tom Campbell's Hill) · Calgary Insight ORIGINS.
 * Lead identity Storyteller: north-up night map of the real confluence (OSM + City of Calgary via calgary_base.json):
 * the hill's real park outline in gold, Bow River + Nose Creek in blue, only the downtown-district building footprints.
 * The hill's fill tells its lives: sepia (sign), green + fence (zoo pasture), grey blocks (industrial plan), bright green (park).
 * Borrowed: Data Explainer (kinetic hook, stamps, chips), Civic Analyst (attributed City quote, schematic blocks, source lines).
 * --param cut=short|wide · --param thumb=1 · --param vd=<14 measured line lengths> */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 130, stampY: 150, chip: 46, name: 104 } : { hookY: 300, hook: 136, stampY: 330, chip: 54, name: 110 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.6, 5.4, 4.6, 5.2, 3.4, 2.8, 4.4, 3.0, 6.0, 5.6, 5.0, 4.4, 6.0, 2.6];
const LINES = {
 L0: 'This Calgary hill got its name from a billboard.',
 L1: "It's Tom Campbell's Hill, in northeast Calgary, looking over the Bow River and Nose Creek.",
 L2: "Tom Campbell sold hats. His men's hat shop dated back to nineteen ten.",
 L3: "And for many years, a large sign stood on this hill, advertising Tom Campbell's Hats.",
 L4: "The City says that sign is where the hill's name comes from.",
 L5: "But the billboard isn't the only surprise up here.",
 L6: 'For a time, the hill was a pasture for exotic animals from the Calgary Zoo.',
 L7: 'Then came a plan to turn it into an industrial park.',
 L8: 'That plan was strongly opposed. And in nineteen ninety-one, the hill became a natural park instead.',
 L9: "Today it protects a small patch of rough fescue grassland, one of this area's major ecosystems.",
 L10: "It's home to Richardson's ground squirrels, which are getting harder to find in the city.",
 L11: "And from its interpretive exhibit, there's an excellent view of the city skyline.",
 L12: "A hat seller's sign, zoo animals, and an industrial park that was never built. All on one hill.",
 Q: 'Did you know? Drop your thoughts below.',
};
const IDX = { Q: 13 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = WIDE ? ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q'] : ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L12','Q'];
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id) })), { lead: .3, gap: WIDE ? .4 : .26, tail: 1.2 }), sc = S.scenes;
const GOLD = '#ffc24a', BLUE = '#4f9cff', ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#060c18', SEPIA = '#c9a46a', GREEN = '#5fbf6a', RED = '#e0523f';
const lp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (t, a, b, e) => M.seg(t, a, b, e);

// ---------- geometry (built once) ----------
const DT = ['DOWNTOWN COMMERCIAL CORE', 'DOWNTOWN WEST END', 'EAU CLAIRE', 'DOWNTOWN EAST VILLAGE', 'CHINATOWN'];
const HILLC = [2990, 780], ZOO = [3210, 120], DOWNTOWN = [250, 250], NOSE = [3444, 1020], BOWP = [3216, -229], EXHIBIT = [2960, 640];
let HILL, HILLPTS, BLD, RIV, WAT, ROADS, MEM, BND, PRINTS, BLOCKS;
function inPoly(x, y, polys) { let ins = false; polys.forEach(p => p.forEach(r => { for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } })); return ins; }
function build() {
  const G = window.GEO, P = rs => { const p = new Path2D(); rs.forEach(r => { r.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); }); return p; };
  const hp = G.parks.find(p => p.name === "Tom Campbell's Hill").polys; HILLPTS = hp; HILL = new Path2D(); hp.forEach(poly => HILL.addPath(P(poly)));
  const dpolys = G.communities.items.filter(i => DT.includes(i.name)).map(i => i.polys);
  BLD = new Path2D(); (G.buildings_downtown.items || []).forEach(b => { const f = b.fp; if (!f || f.length < 3) return; let mx = 0, my = 0; f.forEach(q => { mx += q[0]; my += q[1]; }); mx /= f.length; my /= f.length; if (!dpolys.some(pp => inPoly(mx, my, pp))) return; f.forEach((q, i) => i ? BLD.lineTo(q[0], q[1]) : BLD.moveTo(q[0], q[1])); BLD.closePath(); });
  RIV = new Path2D(); G.rivers.forEach(r => r.lines.forEach(l => l.forEach((q, i) => i ? RIV.lineTo(q[0], q[1]) : RIV.moveTo(q[0], q[1]))));
  WAT = new Path2D(); G.water.forEach(w => w.polys.forEach(poly => WAT.addPath(P(poly))));
  ROADS = new Path2D(); MEM = new Path2D(); G.roads.filter(r => ['motorway', 'trunk', 'primary'].includes(r.class)).forEach(r => r.lines.forEach(l => { const pth = /Memorial/.test(r.name) ? MEM : ROADS; l.forEach((q, i) => i ? pth.lineTo(q[0], q[1]) : pth.moveTo(q[0], q[1])); }));
  BND = new Path2D(); G.boundary.forEach(poly => BND.addPath(P(poly)));
  const r = M.rng(7); PRINTS = []; let n = 0; while (PRINTS.length < 26 && n < 4000) { n++; const x = 2770 + r() * 450, y = 390 + r() * 780; if (inPoly(x, y, hp)) PRINTS.push([x, y, r() * Math.PI * 2]); }
  BLOCKS = []; for (let y = 440; y < 1160; y += 115) for (let x = 2790; x < 3200; x += 105) { if (inPoly(x + 40, y + 45, hp) && inPoly(x, y, hp) && inPoly(x + 80, y + 90, hp)) BLOCKS.push([x, y, 80, 90]); }
}
window.PRELOAD = async () => { await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©'))); build(); };

// ---------- camera: centre (m east, m north of downtown), metres per pixel ----------
const V = (x, y, m) => ({ x, y, m });
const mv = (a, b, p) => ({ x: lp(a.x, b.x, p), y: lp(a.y, b.y, p), m: Math.exp(lp(Math.log(a.m), Math.log(b.m), p)) });
const HV = WIDE ? V(2990, 888, 1.05) : V(2990, 920, 1.15), HV2 = WIDE ? V(2990, 856, .85) : V(2990, 894, .95);
const AREA = WIDE ? V(1650, 380, 2.3) : V(1900, 250, 3.9), CLOSE = WIDE ? V(3000, 807, .62) : V(3000, 821, .72), ZOOV = WIDE ? V(3050, 520, 1.15) : V(3050, 450, 1.6);
let VW = HV;
const PX = (x, y) => ({ x: W / 2 + (x - VW.x) / VW.m, y: H / 2 - (y - VW.y) / VW.m });
function world(c, v) { VW = v; c.setTransform(1 / v.m, 0, 0, -1 / v.m, W / 2 - v.x / v.m, H / 2 + v.y / v.m); }
function screen(c) { c.setTransform(1, 0, 0, 1, 0, 0); }
/** o: fill {sepia, pasture, grey, park} (0..1), edge glow, bld (downtown glow 0..1), dim */
function map(c, v, o = {}) {
  VW = v; screen(c); const g0 = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75); g0.addColorStop(0, '#102038'); g0.addColorStop(1, INK); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  world(c, v); const m = v.m, lw = px => px * m; c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(40,100,170,.6)'; c.fill(WAT, 'evenodd'); c.strokeStyle = 'rgba(100,170,240,.9)'; c.lineWidth = lw(m > 2 ? 4 : 6); c.stroke(RIV);
  c.strokeStyle = 'rgba(150,160,180,.35)'; c.lineWidth = lw(m > 2 ? 3 : 5); c.stroke(ROADS); c.strokeStyle = 'rgba(200,190,160,.55)'; c.lineWidth = lw(m > 2 ? 4 : 6); c.stroke(MEM);
  const bg = o.bld ?? .55; c.fillStyle = `rgba(255,${Math.round(200 + 30 * bg)},140,${.25 + .55 * bg})`; c.fill(BLD); if (bg > .7) { c.save(); c.shadowColor = '#ffd27a'; c.shadowBlur = 14 * bg; c.fill(BLD); c.restore(); }
  const f = Object.assign({ sepia: 0, pasture: 0, grey: 0, park: .35 }, o.fill || {});
  const fill = (col, a) => { if (a > .01) { c.globalAlpha = a; c.fillStyle = col; c.fill(HILL); c.globalAlpha = 1; } };
  fill('#3a5a3a', f.park * .6); fill(SEPIA, f.sepia * .55); fill('#4f8f45', f.pasture * .7); fill('#6d7480', f.grey * .6); fill(GREEN, (o.bright || 0) * .75);
  c.save(); c.shadowColor = GOLD; c.shadowBlur = 10 + 20 * (o.glow ?? .5); c.strokeStyle = GOLD; c.lineWidth = lw(5); c.stroke(HILL); c.restore();
  c.globalAlpha = .35; c.strokeStyle = '#ffffff'; c.lineWidth = lw(2); c.stroke(BND); c.globalAlpha = 1;
  screen(c); if (o.dim) { c.fillStyle = `rgba(6,12,24,${o.dim})`; c.fillRect(0, 0, W, H); }
}

// ---------- furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(6,12,24,0)'); g.addColorStop(.2, `rgba(6,12,24,${a})`); g.addColorStop(.8, `rgba(6,12,24,${a})`); g.addColorStop(1, 'rgba(6,12,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || L.name, y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); if (o.rot) c.rotate(o.rot); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5) * (o.alpha ?? 1), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1470 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const MAPC = c => note(c, 'Map data © OpenStreetMap contributors · City of Calgary Open Data', 0);
const pinS = (c, x, y, s, k, o = {}) => { if (k <= 0) return; const p = PX(x, y), dy = o.dy ?? (WIDE ? -90 : -110), size = o.size || (WIDE ? 44 : 50), r = Math.min(1, k), col = o.color || '#ffffff'; c.save(); c.globalAlpha = r; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; const X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w), Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.88)'; c.fill(); c.strokeStyle = col; c.lineWidth = 3; c.stroke(); c.fillStyle = col === '#ffffff' ? '#fff' : col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 150 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };
const tt = (t, d) => cl(t / d, -0.2, 1.2);

// billboard illustration standing on the hill (screen space, anchored to a map point)
function billboard(c, k, t, o = {}) { if (k <= 0) return; const p = PX(o.at ? o.at[0] : HILLC[0], o.at ? o.at[1] : HILLC[1] - 60), s = (o.scale || 1) * (WIDE ? .9 : 1), bw = 420 * s, bh = 190 * s, post = 150 * s, rise = lp(.15, 1, cl(k));
  c.save(); c.translate(p.x, p.y); c.globalAlpha = Math.min(1, k * 2);
  c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(0, 6, bw * .55, 22 * s, 0, 0, 7); c.fill();
  const top = -post * rise - bh; c.fillStyle = '#4a3726'; [-bw * .32, bw * .32].forEach(x => c.fillRect(x - 9 * s, -post * rise, 18 * s, post * rise + 4));
  c.translate(0, top + bh); c.scale(1, rise); c.translate(0, -bh);
  const lit = o.lit ?? 1, fl = lit * (.85 + .15 * Math.sin(t * 9) ** 2);
  if (lit > 0) { c.save(); c.globalAlpha *= .35 * fl; const g = c.createRadialGradient(0, bh * .5, 10, 0, bh * .5, bw * .85); g.addColorStop(0, '#ffe7a8'); g.addColorStop(1, 'rgba(255,231,168,0)'); c.fillStyle = g; c.fillRect(-bw, -bh * .6, bw * 2, bh * 2.2); c.restore(); }
  M.rr(c, -bw / 2, 0, bw, bh, 8 * s); c.fillStyle = '#f2e3c4'; c.fill(); c.lineWidth = 7 * s; c.strokeStyle = '#6b4a2c'; c.stroke();
  M.text(c, "TOM CAMPBELL'S", 0, bh * .14, { size: 50 * s, weight: 900, align: 'center', color: '#5a2e14', shadow: false });
  M.text(c, 'HATS', 0, bh * .48, { size: 74 * s, weight: 900, align: 'center', color: '#a8321e', shadow: false });
  c.restore(); }
// hat silhouettes (illustration)
function hat(c, x, y, s, col, band) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 18, 150, 26, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 150, 34, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-82, -6); c.bezierCurveTo(-90, -80, -70, -120, -30, -128); c.quadraticCurveTo(0, -112, 30, -128); c.bezierCurveTo(70, -120, 90, -80, 82, -6); c.closePath(); c.fill();
  c.fillStyle = band; c.fillRect(-84, -34, 168, 26); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(-30, -80, 22, 40, -.3, 0, 7); c.fill(); c.restore(); }
// hoofprint
function hoof(c, x, y, a, s) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#e9dcc0'; [-1, 1].forEach(k => { c.beginPath(); c.ellipse(k * 6 * s, 0, 5 * s, 9 * s, k * .15, 0, 7); c.fill(); }); c.restore(); }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = ease(t, 0, d + .8, 'inOutSine'); map(c, mv(HV, HV2, p), { fill: { sepia: .6 }, glow: .5 + .5 * Math.sin(t * 4) ** 2, bld: .5 });
    billboard(c, 1, t, { scale: 1.05 }); band(c, WIDE ? 30 : 180, WIDE ? 470 : 720, .6);
    M.kinetic(c, 'Its name came from a billboard', t, CX, L.hookY, { size: WIDE ? 140 : L.hook, maxW: WIDE ? 1500 : 880, t0: -.12, every: .12, weight: 900, highlight: ['billboard'], accent: GOLD });
    note(c, 'Billboard: illustration, not the real sign', 1); MAPC(c); },
  L1: (c, t, d) => { const p = ease(t, 0, d * .8, 'inOutCubic'); map(c, mv(HV2, AREA, p), { fill: { sepia: .3 }, bld: .55 + .35 * ease(t, d * .7, d) });
    pinS(c, HILLC[0] - 100, HILLC[1] + 250, "TOM CAMPBELL'S HILL", ease(t, d * .15, d * .15 + .35, 'outBack'), { color: GOLD, dy: WIDE ? -110 : -170, dx: WIDE ? -80 : -170, size: WIDE ? 46 : 50 });
    pinS(c, BOWP[0] - 1500, -10, 'BOW RIVER', ease(t, d * .5, d * .5 + .35, 'outBack'), { color: '#8fc4ff', dy: WIDE ? 70 : 120, dx: WIDE ? 0 : -60 });
    pinS(c, NOSE[0], NOSE[1], 'NOSE CREEK', ease(t, d * .66, d * .66 + .35, 'outBack'), { color: '#8fc4ff', dy: WIDE ? -110 : 300, dx: WIDE ? 120 : -40 });
    pinS(c, DOWNTOWN[0], DOWNTOWN[1], 'DOWNTOWN', ease(t, d * .8, d * .8 + .35, 'outBack'), { dy: WIDE ? -80 : -120, dx: WIDE ? 0 : 60 });
    chip(c, 'NORTHEAST CALGARY', L.stampY, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); north(c, 1); MAPC(c); },
  L2: (c, t, d) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a1a'); g.addColorStop(1, '#140d07'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,220,170,.10)'; c.lineWidth = 3; for (let y = 60; y < H; y += 46) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + Math.sin(y) * 6); c.stroke(); }
    const rows = WIDE ? [[H * .58, 5], [H * .77, 6]] : [[H * .52, 3], [H * .66, 3]], cols = [['#2b2b2e', '#8a1f1f'], ['#5b4630', '#1b1b1b'], ['#3d4652', '#c9a46a'], ['#6a5a48', '#2b2b2e'], ['#1f2630', '#8a1f1f'], ['#4a3a2c', '#c9a46a']];
    const drift = lp(30, -30, ease(t, 0, d)); rows.forEach(([y, n], ri) => { for (let i = 0; i < n; i++) { const k = ease(t, .1 + (ri * n + i) * .12, .5 + (ri * n + i) * .12, 'outBack'); if (k <= 0) continue; const x = (W / (n + 1)) * (i + 1) + drift * (ri ? -1 : 1) + (WIDE ? 0 : -30); const [a, b] = cols[(ri * n + i) % cols.length]; c.globalAlpha = Math.min(1, k); hat(c, x, y + (1 - k) * 80, (WIDE ? 1.05 : 1.15) * k, a, b); c.globalAlpha = 1; } });
    const v = c.createRadialGradient(W / 2, H / 2, H * .2, W / 2, H / 2, H * .8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    big(c, '1910', t, d * .42, { size: WIDE ? 170 : 200, color: SEPIA }); chip(c, "MEN'S HAT SHOP", L.stampY + (WIDE ? 200 : 240), ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: SEPIA, color: NAVY, size: L.chip * 1.1 });
    note(c, 'Hats: illustration', 1); note(c, 'Source: Calgary Heritage Initiative', 0); },
  L3: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); map(c, mv(HV2, CLOSE, p), { fill: { sepia: .8 }, glow: .4, bld: .35 });
    billboard(c, ease(t, .1, d * .5, 'outCubic'), t, { scale: 1.25, lit: ease(t, d * .45, d * .6) }); chip(c, 'FOR MANY YEARS', L.stampY, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: SEPIA, color: NAVY, size: L.chip * 1.1 });
    north(c, 1); note(c, 'Billboard: illustration, not the real sign', 1); MAPC(c); },
  L4: (c, t, d) => { map(c, mv(CLOSE, HV2, tt(t, d) * .4), { fill: { sepia: .8 }, glow: .3, bld: .3, dim: .62 });
    const y0 = WIDE ? 250 : 560, y1 = WIDE ? 830 : 1380; band(c, y0 - 60, y1 + 40, .9);
    const q = "\u201CThe name originates from a large sign that stood on the hill for many years advertising Tom Campbell's Hats.\u201D", words = q.split(' '), n = Math.ceil(words.length * cl(t / (d * .6)));
    M.text(c, words.slice(0, n).join(' '), CX, y0, { size: WIDE ? 62 : 74, weight: 800, align: 'center', color: '#fff', maxW: WIDE ? 1500 : 880, lh: 1.2 });
    M.text(c, '\u2014 The City of Calgary', CX, y1 - (WIDE ? 70 : 90), { size: WIDE ? 40 : 48, weight: 700, align: 'center', color: GOLD, alpha: ease(t, d * .5, d * .7) }); },
  L5: (c, t, d) => { const p = ease(t, 0, d, 'outCubic'); map(c, mv(AREA, HV, p), { fill: { sepia: .3 }, glow: ease(t, d * .3, d) * (.5 + .5 * Math.sin(t * 8)), bld: .4 });
    chip(c, 'MORE SURPRISES', L.stampY, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: ORANGE, color: '#fff', size: L.chip * 1.15 }); north(c, 1); MAPC(c); },
  L6: (c, t, d) => { const v = mv(HV, ZOOV, ease(t, 0, d, 'inOutSine')); map(c, v, { fill: { pasture: ease(t, .1, d * .4) }, glow: .4, bld: .35 });
    world(c, v); const fk = ease(t, d * .1, d * .6, 'inOutSine'); c.save(); c.strokeStyle = '#e9dcc0'; c.lineWidth = 3 * v.m; c.setLineDash([16 * v.m, 10 * v.m]); c.lineDashOffset = 0; c.globalAlpha = fk;
    HILLPTS.forEach(poly => poly.forEach(r => { c.beginPath(); r.forEach((q, i) => { const cx = lp(HILLC[0], q[0], .93), cy = lp(HILLC[1], q[1], .93); i ? c.lineTo(cx, cy) : c.moveTo(cx, cy); }); c.closePath(); c.stroke(); })); c.restore(); screen(c);
    PRINTS.forEach(([x, y, a], i) => { const k = ease(t, d * .2 + i * .07, d * .2 + i * .07 + .2); if (k <= 0) return; const p = PX(x, y); c.globalAlpha = k; hoof(c, p.x, p.y, a, WIDE ? 1.1 : 1.2); c.globalAlpha = 1; });
    pinS(c, ZOO[0], ZOO[1], 'CALGARY ZOO', ease(t, d * .35, d * .35 + .35, 'outBack'), { color: ORANGE, dy: WIDE ? 70 : 100, dx: WIDE ? 160 : -40 });
    chip(c, 'ZOO PASTURE', L.stampY, ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: GREEN, color: NAVY, size: L.chip * 1.15 }); chip(c, 'FOR A TIME', L.stampY + (WIDE ? 92 : 112), ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    north(c, 1); note(c, 'Hoofprints: illustration · Source: City of Calgary', 1); MAPC(c); },
  L7: (c, t, d) => { const v = mv(HV, HV2, tt(t, d) * .6); map(c, v, { fill: { grey: .5 }, glow: .3, bld: .35 }); blocks(c, v, t, d, 1);
    chip(c, 'PLAN: INDUSTRIAL PARK', L.stampY, ease(t, d * .15, d * .15 + .35, 'outBack'), { bg: '#9aa3b2', color: NAVY, size: L.chip * 1.1 }); north(c, 1); note(c, 'Schematic · Source: City of Calgary', 1); MAPC(c); },
  L8: (c, t, d) => { const v = mv(HV2, HV, tt(t, d) * .6), gone = ease(t, d * .3, d * .55); map(c, v, { fill: { grey: .5 * (1 - gone), park: .3 }, bright: ease(t, d * .5, d * .75), glow: .3 + .7 * ease(t, d * .5, d * .8), bld: .35 }); blocks(c, v, t, d, 1 - gone, gone);
    big(c, 'STRONGLY OPPOSED', t, .15, { size: WIDE ? 96 : 104, color: RED, rot: -.06, maxW: WIDE ? 1400 : 860, alpha: 1 - ease(t, d * .48, d * .58) });
    big(c, '1991', t, d * .55, { size: WIDE ? 170 : 200, color: '#9ee6a6' }); chip(c, 'NATURAL PARK', L.stampY + (WIDE ? 200 : 240), ease(t, d * .68, d * .68 + .35, 'outBack'), { bg: GREEN, color: NAVY, size: L.chip * 1.15 });
    north(c, 1); note(c, 'Source: City of Calgary', 1); MAPC(c); },
  L9: (c, t, d) => grass(c, t, d, 0),
  L10: (c, t, d) => grass(c, t, d, 1),
  L11: (c, t, d) => { const v = mv(HV, AREA, ease(t, 0, d * .6, 'inOutCubic')), sw = ease(t, d * .3, d * .85, 'inOutSine'); map(c, v, { bright: .9, glow: .4, bld: .35 + .65 * sw });
    const a = PX(EXHIBIT[0], EXHIBIT[1]), b1 = PX(-700, 800), b2 = PX(-700, -500), tip = { x: lp(a.x, (b1.x + b2.x) / 2, sw), y: lp(a.y, (b1.y + b2.y) / 2, sw) };
    if (sw > 0) { c.save(); const g = c.createLinearGradient(a.x, a.y, (b1.x + b2.x) / 2, (b1.y + b2.y) / 2); g.addColorStop(0, 'rgba(255,194,74,.55)'); g.addColorStop(1, 'rgba(255,194,74,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(lp(a.x, b1.x, sw), lp(a.y, b1.y, sw)); c.lineTo(lp(a.x, b2.x, sw), lp(a.y, b2.y, sw)); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = GOLD; c.beginPath(); c.arc(a.x, a.y, 14, 0, 7); c.fill();
    chip(c, 'SKYLINE VIEW', L.stampY, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: L.chip * 1.15 }); north(c, 1); note(c, 'Direction of view: illustration', 1); MAPC(c); },
  L12: (c, t, d) => { const v = mv(HV, HV2, tt(t, d) * .5); map(c, v, { bright: .8, glow: .6, bld: .45 });
    const items = [['SIGN', SEPIA, NAVY], ['ZOO PASTURE', GREEN, NAVY], ['NEVER BUILT', '#9aa3b2', NAVY], ['PARK', '#9ee6a6', NAVY]];
    items.forEach(([s, bg, col], i) => chip(c, s, L.stampY + i * (WIDE ? 84 : 104), ease(t, .15 + i * d * .17, .5 + i * d * .17, 'outBack'), { bg, color: col, size: L.chip * 1.1, x: WIDE ? 330 : CX }));
    north(c, 1); MAPC(c); },
  Q: (c, t, d) => { map(c, mv(HV, HV2, .3 + .3 * tt(t, d)), { bright: .8, glow: .5 + .5 * Math.sin(t * 3) ** 2, bld: .45 }); c.fillStyle = 'rgba(6,12,24,.6)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Did you know? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['Yes', 'no?'] }); },
};
function blocks(c, v, t, d, alpha, crack = 0) { if (alpha <= 0) return; screen(c);
  BLOCKS.forEach(([x, y, w, h], i) => { const k = ease(t, .1 + i * .06, .35 + i * .06, 'outBack'); if (k <= 0) return; const a = PX(x, y + h), b = PX(x + w, y), ht = 22 * k * (1 - crack); c.save(); c.globalAlpha = alpha * Math.min(1, k);
    c.translate(0, crack * 40 * ((i * 37) % 7) / 7); c.fillStyle = '#4b525e'; c.fillRect(a.x + 6, a.y - ht + 6, b.x - a.x, b.y - a.y); c.fillStyle = '#9aa3b2'; c.fillRect(a.x, a.y - ht, b.x - a.x, b.y - a.y); c.strokeStyle = '#d7dde8'; c.lineWidth = 2; c.strokeRect(a.x, a.y - ht, b.x - a.x, b.y - a.y); c.restore(); }); }
// L9/L10: drawn prairie grass at golden hour; L10 adds a ground squirrel (illustration)
function grass(c, t, d, squirrel) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3f66'); g.addColorStop(.45, '#e7a95c'); g.addColorStop(.62, '#f3cf8a'); g.addColorStop(1, '#6a5a2c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const hz = H * .6, sun = c.createRadialGradient(W * .7, hz - 40, 10, W * .7, hz - 40, H * .35); sun.addColorStop(0, 'rgba(255,240,200,.9)'); sun.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = sun; c.fillRect(0, 0, W, H);
  c.fillStyle = '#7d6a36'; c.fillRect(0, hz, W, H - hz); const r = M.rng(squirrel ? 21 : 5), push = lp(1, 1.08, tt(t, d));
  c.save(); c.translate(W / 2, hz); c.scale(push, push); c.translate(-W / 2, -hz);
  const n = WIDE ? 900 : 700; for (let i = 0; i < n; i++) { const x = r() * W * 1.1 - W * .05, depth = r(), y = hz + depth ** 1.6 * (H - hz) + 10, h = lp(30, WIDE ? 260 : 330, depth) * (.6 + .5 * r()), sway = Math.sin(t * 1.6 + x * .01 + r() * 2) * h * .12, hue = r();
    c.strokeStyle = `rgba(${Math.round(lp(150, 220, hue))},${Math.round(lp(120, 175, hue))},${Math.round(lp(60, 90, hue))},${lp(.5, 1, depth)})`; c.lineWidth = lp(1.2, 4.5, depth); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sway * .4, y - h * .6, x + sway, y - h); c.stroke(); }
  c.restore();
  if (squirrel) { const k = ease(t, d * .15, d * .45, 'outBack'), x = CX, y = H * (WIDE ? .86 : .74); c.save(); c.translate(x, y); const s = WIDE ? 1.3 : 1.6; c.scale(s, s);
    c.fillStyle = '#5b4526'; c.beginPath(); c.ellipse(0, 18, 120, 30, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.rect(-120, -260, 240, 270); c.clip(); c.translate(0, (1 - k) * 220);
    c.fillStyle = '#b98d55'; c.beginPath(); c.ellipse(0, -60, 42, 70, 0, 0, 7); c.fill(); c.fillStyle = '#e3c79a'; c.beginPath(); c.ellipse(0, -48, 26, 50, 0, 0, 7); c.fill();
    const look = Math.sin(t * 2.2) * .15; c.save(); c.translate(0, -140); c.rotate(look); c.fillStyle = '#b98d55'; c.beginPath(); c.ellipse(0, 0, 32, 30, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(-18, -24, 8, 10, 0, 0, 7); c.ellipse(18, -24, 8, 10, 0, 0, 7); c.fill();
    c.fillStyle = '#1a120a'; c.beginPath(); c.arc(-12, -4, 5, 0, 7); c.arc(12, -4, 5, 0, 7); c.fill(); c.beginPath(); c.arc(0, 10, 4, 0, 7); c.fill(); c.restore();
    c.fillStyle = '#a07a46'; c.beginPath(); c.ellipse(-20, -90, 9, 18, .5, 0, 7); c.ellipse(20, -90, 9, 18, -.5, 0, 7); c.fill(); c.restore(); }
  if (!squirrel) { chip(c, 'ROUGH FESCUE GRASSLAND', L.stampY, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: '#f3cf8a', color: NAVY, size: L.chip * 1.15 }); chip(c, "ONE OF THIS AREA'S MAJOR ECOSYSTEMS", L.stampY + (WIDE ? 92 : 112), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 44 }); }
  else { chip(c, "RICHARDSON'S GROUND SQUIRREL", L.stampY, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#e3c79a', color: NAVY, size: WIDE ? L.chip : 50 }); chip(c, 'HARDER TO FIND IN THE CITY', L.stampY + (WIDE ? 92 : 112), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY }); }
  note(c, 'Illustration · Source: City of Calgary', 1); }

const TRANS = { L0: { kind: 'cut' }, L1: { kind: 'dissolve', dur: .4 }, L2: { kind: 'push', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'whip', dur: .35 }, L5: { kind: 'dissolve', dur: .35 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'cut' }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'dissolve', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'dissolve', dur: .4 }, L12: { kind: 'cut' } };
if (!WIDE) TRANS.L8 = { kind: 'dissolve', dur: .4 };
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { map(c, WIDE ? V(2560, 830, 1.0) : V(2990, 1060, 1.0), { fill: { sepia: .6 }, glow: .9, bld: .5 }); band(c, WIDE ? -100 : 160, WIDE ? 700 : 880, .65); billboard(c, 1, 0, { scale: WIDE ? 1.05 : 1.2 });
  if (!WIDE) { M.text(c, 'NAMED', CX, 300, { size: 200, weight: 900, align: 'center' }); M.text(c, 'AFTER A', CX, 490, { size: 160, weight: 900, align: 'center', color: GOLD }); M.text(c, 'BILLBOARD', CX, 650, { size: 160, weight: 900, align: 'center', color: GOLD }); }
  else { M.text(c, 'NAMED', 70, 60, { size: 200, weight: 900 }); M.text(c, 'AFTER A', 70, 260, { size: 150, weight: 900, color: GOLD }); M.text(c, 'BILLBOARD', 70, 420, { size: 150, weight: 900, color: GOLD }); }
  const s = WIDE ? 64 : 84, x = WIDE ? 70 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { vignette: THUMB ? 0 : .12, grain: THUMB ? 0 : .03 }, scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: ORDER[i + 1] ? TRANS[id] : undefined, draw: (c, t) => THUMB ? thumbArt(c) : D[id](c, t, sc[i].sceneDur) })), letterbox: () => 0,
  overlay: (c, t, info) => { if (THUMB) return; const last = info.index === ORDER.length - 1; if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0 && ORDER[info.index] !== 'L4') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 130 } : { bottom: 1420 });
    const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); } }); };
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -17 : -12 }); }
    if (id === 'L1') { a(d * .15, 'ping', -13); a(d * .3, 'pop', -12); a(d * .5, 'pop', -12); a(d * .66, 'pop', -12); a(d * .8, 'pop', -12); }
    if (id === 'L2') { for (let k = 0; k < 6; k++) a(.1 + k * .12, 'tick', -16); a(d * .15, 'pop', -12); a(d * .42, 'stamp', -8); }
    if (id === 'L3') { a(.1, 'riser', -20, { dur: d * .45 }); a(d * .45, 'click', -10); a(d * .5, 'swell', -18, { dur: d * .4 }); a(d * .55, 'stamp', -10); }
    if (id === 'L4') { a(0, 'ticks', -20, { dur: d * .6 }); a(d * .5, 'pop', -13); }
    if (id === 'L5') { a(d * .2, 'impact', -11); a(d * .3, 'ping', -13); }
    if (id === 'L6') { a(d * .15, 'stamp', -10); a(d * .35, 'ping', -12); a(d * .5, 'pop', -12); for (let k = 0; k < 6; k++) a(d * .2 + k * .3, 'tick', -18); }
    if (id === 'L7') { a(d * .15, 'stamp', -10); for (let k = 0; k < 8; k++) a(.1 + k * .24, 'thud', -16); }
    if (id === 'L8') { a(.15, 'stamp', -7); a(.2, 'boom', -13); a(d * .3, 'glitch', -16); a(d * .35, 'riser', -20, { dur: d * .2 }); a(d * .55, 'impact', -9); a(d * .68, 'pop', -11); }
    if (id === 'L9') { a(0, 'wind', -24, { dur: d }); a(d * .2, 'pop', -12); a(d * .55, 'pop', -12); }
    if (id === 'L10') { a(0, 'wind', -27, { dur: d }); a(d * .2, 'pop', -10); a(d * .3, 'stamp', -12); a(d * .6, 'pop', -12); }
    if (id === 'L11') { a(d * .3, 'swell', -16, { dur: d * .55 }); a(d * .45, 'stamp', -10); }
    if (id === 'L12') { for (let k = 0; k < 4; k++) a(.15 + k * d * .17, 'pop', -11); }
    if (id === 'Q') a(0, 'impact', -11); });
  return cues; };
window.TOTAL = () => S.total;
