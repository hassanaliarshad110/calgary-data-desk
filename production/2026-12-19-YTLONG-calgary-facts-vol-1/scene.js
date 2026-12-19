/* 2026-12-19 YTLONG vol. 1: "Calgary Facts Most Locals Don't Know: 8 Surprising Stories" · 1920x1080, YouTube only.
 * Built by build.py: src_a.js (frame, helpers, chapters 1-6 redrawn widescreen from their audited scenes) + the zoo and ring-road
 * scenes taken from their own scene.js (cut=wide) + src_b.js (scene list, overlay, cues).
 * Every on-screen fact maps to the claims table in packages/2026-12-19-YTLONG-calgary-facts-vol-1.md (line numbers match lines.json). */
const PARAM = window.PARAMS || {}, TH = !!PARAM.thumb;
const W = 1920, H = 1080, CX = W / 2;
const GOLD = M.house.gold, NAVY = '#0b1f3a', INK = '#070d18', WHITE = '#ffffff', RED = '#e0322d', RGLOW = '#ff6b5e', TEAL = '#3cc6c0', WATER = '#4fc3f7', GLOW = '#9be7ff', ICE = '#cfe9ff', GREEN = '#46c37b';
const MAPCREDIT = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const G = window.GEO;
{ const cnt0 = M.counter; M.counter = (c, v, p, x, y, o = {}) => cnt0(c, v, p, x, y, Object.assign({}, o, { slam: false })); }
const ez = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const CLP = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ---------- shared furniture ----------
const bandT = (c, y0, y1, a = .65) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const leftShade = (c, w = 1150, a = .9) => { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, `rgba(7,13,24,${a})`); g.addColorStop(.62, `rgba(7,13,24,${a * .72})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, w, H); };
function stp(c, s, t, t0, x, y, size = 96, col = GOLD, o = {}) { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? -.03); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.88)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: o.tc || WHITE }); c.restore(); }
function chp(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .32, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 46, bg: WHITE, color: NAVY, alpha: Math.min(1, k) }, o)); }
const srcline = (c, s) => M.source(c, s, 48, H - 40, { size: 19, maxW: 1780 });
const northA = c => { const nx = W - 80, ny = 190; c.save(); c.globalAlpha = .9; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(nx, ny - 34); c.lineTo(nx + 15, ny + 8); c.lineTo(nx - 15, ny + 8); c.closePath(); c.fill(); M.text(c, 'N', nx, ny + 14, { size: 28, weight: 800, align: 'center' }); c.restore(); };
const navy = (c, a = '#0e2b52', b = '#081428') => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); };

// ---------- shared real map (metres, flat, north up, night look) ----------
let GC = { x: 0, y: 0, z: .02 };
const GP = ([x, y]) => [(x - GC.x) * GC.z + W / 2, (GC.y - y) * GC.z + H / 2];
const camMix = (a, b, k) => ({ x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) });
const gpath = (c, p, close) => { p.forEach((q, i) => { const [x, y] = GP(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); };
const OUTER = G.boundary.map(p => p[0]), COMMS = G.communities.items;
const polysOf = (arr, n) => ((arr || []).find(p => p.name === n) || { polys: [] }).polys;
const WEASEL = polysOf(G.parks, 'Weaselhead Flats'), GLEN = polysOf(G.water, 'Glenmore Reservoir'), SIG = polysOf(COMMS, 'SIGNAL HILL');
const rivL = n => ((G.rivers || []).find(r => r.name === n) || { lines: [] }).lines;
function gmap(c, o = {}) {
  c.fillStyle = '#0c1a2e'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); gpath(c, r, true); c.fillStyle = o.land || '#1a2d49'; c.fill(); });
  (G.parks || []).forEach(p => p.polys.forEach(poly => { c.beginPath(); poly.forEach(r => gpath(c, r, true)); c.fillStyle = '#1f4036'; c.fill('evenodd'); }));
  c.strokeStyle = 'rgba(190,210,240,.13)'; c.lineWidth = 1.5; COMMS.forEach(cm => cm.polys.forEach(p => { c.beginPath(); gpath(c, p[0], true); c.stroke(); }));
  c.strokeStyle = 'rgba(200,215,240,.22)'; c.lineWidth = Math.max(1.5, 22 * GC.z); (G.roads || []).forEach(r => r.lines.forEach(l => { c.beginPath(); gpath(c, l); c.stroke(); }));
  c.lineCap = c.lineJoin = 'round';
  (G.water || []).forEach(w => w.polys.forEach(poly => { c.beginPath(); poly.forEach(r => gpath(c, r, true)); c.fillStyle = '#2f6fa6'; c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => r.lines.forEach(l => { c.beginPath(); gpath(c, l); c.strokeStyle = '#2f6fa6'; c.lineWidth = r.kind === 'river' ? Math.max(4, 90 * GC.z) : Math.max(1, 16 * GC.z); c.stroke(); }));
  OUTER.forEach(r => { c.beginPath(); gpath(c, r, true); c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.45)'; c.stroke(); });
}
const glabel = (c, p, s, o = {}) => { if ((o.alpha ?? 1) <= 0) return; const [x, y] = GP(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), Object.assign({ size: 44, weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', shadow: false }, o)); };
const pLen = p => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
function pAlong(p, u) { let d = pLen(p) * CLP(u); for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= s) { const k = s ? d / s : 0; return [M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]; } d -= s; } return p[p.length - 1]; }
function pPart(p, u) { if (u <= 0) return []; const out = [p[0]], L = pLen(p) * Math.min(1, u); let d = 0;
  for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]); return out; } out.push(p[i]); d += s; } return out; }
function sline(c, p, o) { if (p.length < 2) return; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }

// ============================================================ 1 · THE BOW (schematic map) ============================================================
const BOWCH = (() => {
  const B = ([lat, lon]) => [540 + (lon + 101) * .588 * 46, 950 + (54.6 - lat) * 46], raw = a => a.map(B), smoothP = (p, n = 8) => { const f = M.spline(p), out = [], N = (p.length - 1) * n; for (let i = 0; i <= N; i++) out.push(f(i / N)); return out; }, pts = a => a.length > 3 ? smoothP(raw(a)) : raw(a);
  const BOW = pts([[51.67, -116.45], [51.43, -116.18], [51.18, -115.57], [51.09, -115.35], [51.19, -114.47], [51.05, -114.07], [50.88, -113.55], [50.78, -112.47], [49.93, -111.70]]);
  const OLD = pts([[49.45, -114.1], [49.6, -113.3], [49.69, -112.84], [49.8, -112.2], [49.93, -111.70]]);
  const SSR = pts([[49.93, -111.70], [50.04, -110.68], [50.55, -109.6], [50.9, -107.9], [51.3, -107.2], [52.13, -106.67], [52.8, -105.9], [53.23, -105.08]]);
  const NSR = pts([[53.55, -113.5], [53.0, -112.0], [52.8, -109.0], [52.75, -108.3], [53.2, -106.0], [53.23, -105.08]]);
  const SASK = pts([[53.23, -105.08], [53.5, -104.2], [53.65, -102.6], [53.82, -101.25], [53.45, -100.5], [53.25, -99.6], [53.15, -99.0]]);
  const LAKEX = pts([[53.15, -99.0], [53.5, -98.5], [53.98, -97.84]]);
  const NEL = pts([[53.98, -97.84], [54.9, -97.6], [55.7, -96.9], [56.2, -96.1], [56.35, -94.7], [56.8, -93.4], [57.05, -92.5]]);
  const LWPG = pts([[53.85, -98.05], [53.95, -97.75], [53.6, -97.6], [52.9, -97.3], [52.2, -96.95], [51.6, -96.75], [50.9, -96.6], [50.45, -96.85], [50.6, -97.05], [51.3, -97.25], [51.9, -97.6], [52.5, -98.4], [53.0, -99.0], [53.3, -99.0], [53.6, -98.6]]);
  const HB = pts([[66, -86], [64.2, -87.5], [62.8, -92.1], [61.1, -94.1], [60, -94.8], [59.3, -94.7], [58.77, -94.2], [58.2, -93.0], [57.4, -92.6], [57.05, -92.5], [56.9, -91.5], [56.5, -89.5], [56.0, -87.6], [55.6, -86.0], [55.3, -84.5], [55.2, -82.3], [53.2, -82.2], [51.3, -80.4], [52.6, -78.6], [54.6, -79.6], [56.5, -76.6], [58.5, -78.1], [60, -77.4], [62.4, -77.9], [64, -74], [66, -74]]);
  const FRONT = pts([[58.5, -123], [56, -121.5], [54.2, -119.5], [53.4, -118.5], [52.2, -116.9], [51.2, -115.1], [49.0, -114.0], [46.5, -113]]);
  const CAL = B([51.05, -114.07]), LL = B([51.43, -116.18]), BF = B([51.18, -115.57]), HBL = B([59.2, -86.5]), LWL = B([52.3, -97.4]), MOUTH = NEL[NEL.length - 1];
  const AB_SK = pts([[44, -110], [64, -110]]), SK_MB = pts([[44, -101.4], [64, -102]]), BRD = pts([[49, -125], [49, -95.2], [48.2, -89]]);
  const CAMS = { cal: { x: CAL[0] - 44, y: CAL[1] - 4, z: 9 }, hook: { x: 440, y: 900, z: 1.52 }, full: { x: 620, y: 905, z: 1.62 }, mtn: { x: CAL[0] - 26, y: CAL[1] - 8, z: 9.5 }, ab: { x: 262, y: 1120, z: 3.5 }, east: { x: 430, y: 1030, z: 2.35 } };
  let C = CAMS.full; const X = ([x, y]) => [(x - C.x) * C.z + W / 2, (y - C.y) * C.z + H / 2], XP = p => p.map(X);
  const fill = (c, p, col) => { c.beginPath(); XP(p).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = col; c.fill(); };
  function river(c, p, u, t, w0 = 3.2) { const w = CLP(w0 * Math.sqrt(C.z) * 1.25, 4, 18) * (TH ? 2.4 : 1); sline(c, XP(p), { color: 'rgba(120,170,210,.45)', w: w * .7 }); const q = XP(pPart(p, u)); if (q.length < 2) return;
    sline(c, q, { color: 'rgba(155,231,255,.28)', w: w * 3.2 }); sline(c, q, { color: WATER, w }); sline(c, q, { color: 'rgba(255,255,255,.85)', w: w * .45, dash: [w * 1.2, w * 3.5], off: -t * 60 }); }
  function drop(c, p) { const [x, y] = X(p); c.save(); c.translate(x, y); const g = c.createRadialGradient(0, 0, 2, 0, 0, 52); g.addColorStop(0, 'rgba(155,231,255,.9)'); g.addColorStop(1, 'rgba(155,231,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill();
    c.fillStyle = '#e9fbff'; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(14, -12, 20, 0, 18, 9); c.arc(0, 9, 18, 0, Math.PI); c.bezierCurveTo(-20, 0, -14, -12, 0, -30); c.fill(); c.strokeStyle = '#1b6fa8'; c.lineWidth = 4; c.stroke(); c.restore(); }
  const lb = (c, p, s, o = {}) => { if (window.NOLAB || (o.alpha ?? 1) <= 0) return; const [x, y] = X(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), Object.assign({ size: 42, weight: 800, align: 'center', stroke: 7, strokeColor: '#06101f', shadow: false }, o)); };
  const pin = (c, p, s, k = 1, o = {}) => { if (k <= 0) return; const [x, y] = X(p); c.save(); c.globalAlpha = Math.min(1, k * 2); c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = '#081428'; c.stroke(); c.restore(); lb(c, p, s, Object.assign({ dy: -72, alpha: Math.min(1, k) }, o.l || {})); };
  function base(c) {
    c.fillStyle = '#3f4a30'; c.fillRect(0, 0, W, H);
    const g = c.createLinearGradient(0, X([0, 640])[1], 0, X([0, 1060])[1]); g.addColorStop(0, 'rgba(18,58,56,1)'); g.addColorStop(.55, 'rgba(24,62,50,.75)'); g.addColorStop(1, 'rgba(24,62,50,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const tr = M.rng(77); for (let i = 0; i < 900; i++) { const px = 40 + tr() * 1250, py = 480 + tr() * 900, q = X([px, py]), kk = tr(), s = (2 + kk * 3) * Math.sqrt(C.z); if (q[0] < -20 || q[0] > W + 20 || q[1] < -20 || q[1] > H + 20) continue; const north = py < 930 + 60 * Math.sin(px / 60); c.fillStyle = north ? 'rgba(10,40,36,.55)' : 'rgba(214,190,110,.16)'; if (north) { c.beginPath(); c.moveTo(q[0], q[1] - s * 1.6); c.lineTo(q[0] + s, q[1] + s); c.lineTo(q[0] - s, q[1] + s); c.fill(); } else c.fillRect(q[0], q[1], s * 4, s * .7); }
    fill(c, FRONT.concat([[-4000, 6000], [-4000, -4000]]), '#2c3a50');
    const r = M.rng(21); for (let i = 0; i < 150; i++) { const u = r(), off = 4 + r() * 95, a = pAlong(FRONT, u), [x, y] = X([a[0] - off * .9, a[1] - off * .35]); const kk = r(), s = Math.max(9, 8 * Math.sqrt(C.z) * (1 + kk * .6)), cc = r(); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
      c.fillStyle = M.css(M.blend('#4d617c', '#7789a3', cc), .95); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(x - s * .3, y - s * .45); c.lineTo(x, y - s * .9); c.lineTo(x + s * .3, y - s * .45); c.closePath(); c.fill(); }
    fill(c, HB, '#12406e'); sline(c, XP(HB), { color: 'rgba(155,231,255,.4)', w: 3 }); fill(c, LWPG, '#1f5f8f');
    [AB_SK, SK_MB, BRD].forEach(b => sline(c, XP(b), { color: 'rgba(255,255,255,.3)', w: 3, dash: [14, 12] }));
    sline(c, XP(NSR), { color: 'rgba(120,170,210,.35)', w: 4 });
  }
  function map(c, t, st) { C = st.cam; base(c);
    if (st.hb > 0) { c.save(); c.globalAlpha = st.hb * (.5 + .4 * Math.sin(t * 5)); fill(c, HB, 'rgba(120,205,255,.5)'); c.restore(); }
    if (st.lake > 0) { c.save(); c.globalAlpha = st.lake; fill(c, LWPG, WATER); c.restore(); }
    river(c, OLD, st.old || 0, t, 2.6); river(c, BOW, st.bow || 0, t); river(c, SSR, st.ssr || 0, t, 3.6); river(c, SASK, st.sask || 0, t, 3.8); river(c, LAKEX, st.lx || 0, t, 3.8); river(c, NEL, st.nel || 0, t, 4);
    (st.labels || []).forEach(f => f(c)); if (st.drop) drop(c, st.drop); if (TH) return; northA(c); M.source(c, 'Schematic map, rivers simplified · Sources: The Canadian Encyclopedia', 48, H - 40, { size: 19, maxW: 1700 }); }
  const ROUTE = [...BOW, ...SSR.slice(1), ...SASK.slice(1), ...LAKEX.slice(1), ...NEL.slice(1)];
  const LENS = [BOW, SSR, SASK, LAKEX, NEL].map(pLen), TOT = LENS.reduce((a, b) => a + b, 0);
  const prog = u => { let d = u * TOT; return LENS.map(l => { const k = CLP(d / l); d -= l; return k; }); };
  const cams = (a, b, k) => ({ x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) });
  const calP = LENS[0] * .42 / TOT;
  function art(c, t) { const u = M.lerp(calP, 1, ez((t + .8) % 6, 0, 4.2, 'inOutSine')), p = prog(u); map(c, t, { cam: CAMS.full, bow: p[0], old: 1, ssr: p[1], sask: p[2], lx: p[3], nel: p[4], lake: p[3] * .8, hb: p[4], drop: pAlong(ROUTE, u), labels: [cc => pin(cc, CAL, 'CALGARY', 1, { l: { dy: 26, size: 40 } }), cc => lb(cc, HBL, 'HUDSON BAY', { size: 52, color: GOLD })] }); }
  // frame-0 hook: Calgary close, camera rips back along the water to Hudson Bay
  function hook(c, t, d) { const k = TH ? 1 : ez(t, .15, 1.9, 'inOutCubic'), u = TH ? 1 : M.lerp(calP, 1, ez(t, .25, 2.6, 'inOutSine')), p = prog(u);
    map(c, t, { cam: cams(CAMS.cal, CAMS.hook, k), bow: Math.max(p[0], .55), old: 1, ssr: p[1], sask: p[2], lx: p[3], nel: p[4], lake: p[3] * .8, hb: ez(t, 1.2, 2), drop: pAlong(ROUTE, u),
      labels: TH ? [cc => pin(cc, CAL, 'CALGARY', 1, { l: { dy: 30, size: 84 } })] : [cc => pin(cc, CAL, 'CALGARY', 1, { l: { dy: M.lerp(-86, 26, k), dx: M.lerp(150, 0, k), size: M.lerp(60, 40, k) } }), cc => lb(cc, B([51.16, -114.35]), 'BOW RIVER', { size: 46, color: GLOW, alpha: 1 - ez(t, .5, .9), dy: -78, dx: -120 }), cc => lb(cc, HBL, 'HUDSON BAY', { size: 60, color: GOLD, alpha: ez(t, 1.1, 1.5), dx: -70 })] }); }
  const S2 = (c, t) => { // glacier plate, widescreen illustration
    const s = 1 + .05 * ez(t, 0, 6, 'linear'); c.save(); c.translate(W / 2, 620); c.scale(s, s); c.translate(-W / 2, -620);
    const sky = c.createLinearGradient(0, 0, 0, 700); sky.addColorStop(0, '#3e6fa8'); sky.addColorStop(1, '#bcd6ee'); c.fillStyle = sky; c.fillRect(-100, -100, W + 200, 900);
    c.fillStyle = '#6d7d94'; c.beginPath(); c.moveTo(-100, 700); [[0, 420], [180, 280], [330, 360], [520, 220], [700, 300], [860, 170], [1010, 120], [1180, 210], [1330, 150], [1500, 290], [1680, 230], [1850, 350], [2020, 300], [2020, 700]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.8)'; [[180, 280], [520, 220], [1680, 230], [1330, 150]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 50, y + 42); c.lineTo(x, y); c.lineTo(x + 50, y + 40); c.lineTo(x + 12, y + 30); c.closePath(); c.fill(); });
    const gl = c.createLinearGradient(0, 150, 0, 640); gl.addColorStop(0, '#ffffff'); gl.addColorStop(1, ICE); c.fillStyle = gl; c.beginPath(); c.moveTo(800, 235); c.quadraticCurveTo(1000, 90, 1260, 225); c.lineTo(1160, 520); c.quadraticCurveTo(1010, 620, 880, 530); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,140,190,.45)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(835 + i * 9, 270 + i * 48); c.quadraticCurveTo(1010, 310 + i * 48, 1220 - i * 11, 262 + i * 48); c.stroke(); }
    c.fillStyle = '#4a586c'; c.beginPath(); c.moveTo(-100, 800); c.lineTo(-100, 470); c.lineTo(420, 540); c.lineTo(760, 700); c.lineTo(860, 800); c.closePath(); c.fill(); c.beginPath(); c.moveTo(2020, 800); c.lineTo(2020, 480); c.lineTo(1560, 560); c.lineTo(1260, 700); c.lineTo(1180, 800); c.closePath(); c.fill();
    const g2 = c.createLinearGradient(0, 720, 0, H); g2.addColorStop(0, '#3f5b3c'); g2.addColorStop(1, '#233524'); c.fillStyle = g2; c.fillRect(-100, 720, W + 200, 460);
    const lk = c.createLinearGradient(0, 640, 0, 780); lk.addColorStop(0, '#47d0c6'); lk.addColorStop(1, '#1f8f9a'); c.fillStyle = lk; c.beginPath(); c.ellipse(1010, 715, 430, 74, 0, 0, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 5; i++) { const x = 760 + ((t * 40 + i * 110) % 420); c.beginPath(); c.moveTo(x, 700 + i * 11); c.lineTo(x + 70, 700 + i * 11); c.stroke(); }
    const rr = M.rng(5); for (let i = 0; i < 60; i++) { const x = rr() * W, y = 760 + rr() * 260; if (Math.abs(x - 1010) < 330 + (y - 760)) continue; const h = 60 + (y - 740) * .3; c.fillStyle = rr() < .5 ? '#1c3a2a' : '#24482f'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + h * .3, y); c.lineTo(x - h * .3, y); c.closePath(); c.fill(); }
    const rv = [[1010, 780], [1090, 830], [960, 890], [1060, 960], [980, 1100]], q = pPart(rv, ez(t, .2, 2, 'inOutSine')); sline(c, q, { color: 'rgba(155,231,255,.3)', w: 60 }); sline(c, q, { color: WATER, w: 30 }); sline(c, q, { color: '#fff', w: 8, dash: [20, 40], off: -t * 90 });
    c.restore(); bandT(c, 60, 300, .4);
    M.text(c, 'BOW GLACIER', 1010, 330, { size: 52, weight: 800, align: 'center', color: '#0b3a66', shadow: false, alpha: ez(t, 1, 1.4) }); chp(c, 'BANFF NATIONAL PARK', t, .1, CX, 130, { size: 56 }); srcline(c, 'illustration · Source: The Canadian Encyclopedia'); };
  return { art, hook, 2: (c, t, d) => { if (t < d * .42) art(c, t); else S2(c, t - d * .42); },
    3: (c, t, d) => { const k = ez(t, 0, d, 'inOutSine'); map(c, t, { cam: cams({ x: LL[0] + 14, y: LL[1] + 2, z: 15 }, { x: CAL[0] - 12, y: CAL[1] - 2, z: 11 }, k), bow: M.lerp(.04, .62, k), drop: pAlong(BOW, M.lerp(.04, .6, k)), labels: [cc => pin(cc, LL, 'LAKE LOUISE', ez(t, .2, .5), { color: ICE }), cc => pin(cc, BF, 'BANFF', ez(t, d * .25, d * .25 + .3), { color: ICE }), cc => pin(cc, CAL, 'CALGARY', ez(t, d * .5, d * .5 + .3), { l: { size: 58 } })] }); },
    4: (c, t, d) => { const bu = M.lerp(.6, 1, ez(t, .1, d * .25, 'inOutSine')), su = ez(t, d * .3, d * .9, 'inOutSine');
      map(c, t, { cam: cams({ ...CAMS.ab, z: 4.4 }, CAMS.east, ez(t, d * .35, d * .9)), bow: bu, old: ez(t, .2, d * .25, 'inOutSine'), ssr: su, drop: su > 0 ? pAlong(SSR, su) : pAlong(BOW, bu),
        labels: [cc => pin(cc, CAL, 'CALGARY'), cc => lb(cc, B([49.2, -113.6]), 'OLDMAN RIVER', { color: GLOW, alpha: ez(t, .4, .8) * (1 - ez(t, d * .5, d * .6)) }), cc => lb(cc, B([53.6, -116]), 'ALBERTA', { size: 38, alpha: .7 })] });
      bandT(c, 40, 420, .55); stp(c, 'SOUTH SASKATCHEWAN', t, d * .34, CX, 160, 84); const ck = ez(t, d * .58, d * .84, 'outCubic'); if (ck > 0) M.counter(c, 1392, ck, CX, 240, { size: 110, suffix: ' km', slam: true, decimals: 0, color: GOLD }); },
    5: (c, t, d) => { const su = ez(t, .1, d * .62, 'inOutSine'), lx = ez(t, d * .6, d * .85); map(c, t, { cam: cams(CAMS.east, { x: 560, y: 1000, z: 2.2 }, ez(t, 0, d)), bow: 1, old: 1, ssr: 1, sask: su, lx: 0, lake: lx, drop: pAlong(SASK, su),
        labels: [cc => lb(cc, B([54.9, -106]), 'SASKATCHEWAN', { size: 48, alpha: ez(t, .2, .5) }), cc => lb(cc, B([55.9, -99.8]), 'MANITOBA', { size: 48, alpha: ez(t, d * .35, d * .5) }), cc => lb(cc, LWL, 'LAKE WINNIPEG', { size: 50, color: GOLD, dx: 210, alpha: lx })] }); },
    6: (c, t, d) => { const lx = ez(t, 0, .5), nu = ez(t, .4, d * .7, 'inOutSine'); map(c, t, { cam: cams({ x: 560, y: 1000, z: 2.2 }, CAMS.full, ez(t, 0, d * .7)), bow: 1, old: 1, ssr: 1, sask: 1, lake: .9, lx, nel: nu, hb: ez(t, d * .55, d * .75), drop: nu > 0 ? pAlong(NEL, nu) : pAlong(LAKEX, lx),
        labels: [cc => pin(cc, CAL, 'CALGARY'), cc => lb(cc, B([55.6, -100.4]), 'NELSON RIVER', { color: GLOW, alpha: ez(t, .3, .6) }), cc => lb(cc, LWL, 'LAKE WINNIPEG', { size: 36, dx: 170 })] });
      stp(c, 'HUDSON BAY', t, d * .62, X(HBL)[0] + 20, X(HBL)[1] + 60, 92); } };
})();

// ============================================================ 2 · THE CTRAIN AND THE WIND ============================================================
const WINDCH = (() => {
  const HZ = 640, TR = 850, TRED = '#c62828';
  const TURB = [[330, 668, 420], [960, 655, 380], [1600, 672, 440], [120, 648, 250], [650, 644, 235], [1270, 646, 255], [1830, 642, 225], [210, 641, 165], [500, 640, 160], [810, 641, 170], [1120, 639, 150], [1440, 640, 165]];
  function turb(c, x, yb, h, a, k) { if (k <= 0) return; const hh = h * M.ease.outBack(Math.min(1, k)), hy = yb - hh; c.save(); c.globalAlpha = Math.min(1, k * 2); c.strokeStyle = '#eef2f6'; c.lineCap = 'round'; c.lineWidth = Math.max(5, h * .035); c.beginPath(); c.moveTo(x, yb); c.lineTo(x, hy); c.stroke(); const bl = h * .46; c.fillStyle = '#f7f9fb';
    for (let i = 0; i < 3; i++) { c.save(); c.translate(x, hy); c.rotate(a + i * 2.0944); c.beginPath(); c.moveTo(0, -h * .02); c.quadraticCurveTo(bl * .5, -h * .045, bl, 0); c.quadraticCurveTo(bl * .5, h * .012, 0, h * .02); c.closePath(); c.fill(); c.restore(); } c.fillStyle = '#d9dee5'; c.beginPath(); c.arc(x, hy, h * .03, 0, 7); c.fill(); c.restore(); }
  function train(c, x0) { const car = 470, gap = 14, ht = 128, y = TR, nx = x0 + 3 * car + 2 * gap; { const g = c.createRadialGradient(nx - 20, y - 26, 0, nx - 20, y - 26, 260); g.addColorStop(0, 'rgba(255,246,200,.45)'); g.addColorStop(1, 'rgba(255,246,200,0)'); c.fillStyle = g; c.fillRect(nx - 280, y - 286, 520, 520); } c.strokeStyle = '#2b2f36'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y - ht - 60); c.lineTo(W, y - ht - 60); c.stroke();
    for (let j = 0; j < 3; j++) { const x = x0 + j * (car + gap), bx = x + car * .5; c.strokeStyle = '#3a3f47'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 30, y - ht); c.lineTo(bx, y - ht - 58); c.lineTo(bx + 30, y - ht); c.stroke();
      M.rr(c, x, y - ht, car, ht, j === 2 ? 34 : 14); c.fillStyle = '#f3f4f6'; c.fill(); c.fillStyle = TRED; c.fillRect(x, y - ht * .42, car, ht * .3); c.fillStyle = '#1b2533'; for (let w = 0; w < 5; w++) { M.rr(c, x + 30 + w * 86, y - ht * .9, 66, ht * .38, 8); c.fill(); } c.fillStyle = '#2a2e35'; [80, car - 80].forEach(wx => { c.beginPath(); c.arc(x + wx, y + 4, 21, 0, 7); c.fill(); }); M.text(c, 'CTRAIN', bx, y - ht * .4 - 2, { size: 36, weight: 800, align: 'center', shadow: false }); }
    c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(x0 + 3 * car + 2 * gap - 14, y - ht * .2, 8, 0, 7); c.fill(); }
  function plate(c, t, o = {}) { const g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#0d2244'); g.addColorStop(.55, '#2d5a8a'); g.addColorStop(1, '#f0b37a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(70,90,130,.6)'; c.beginPath(); c.moveTo(0, HZ); [[0, 560], [140, 505], [290, 570], [440, 490], [610, 566], [780, 515], [960, 580], [1120, 525], [1300, 590], [1500, 550], [1700, 600], [1920, 575]].forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, HZ); c.closePath(); c.fill();
    const pg = c.createLinearGradient(0, HZ, 0, H); pg.addColorStop(0, '#8b8a4e'); pg.addColorStop(1, '#3f4a26'); c.fillStyle = pg; c.fillRect(0, HZ, W, H - HZ); const r = M.rng(9); c.fillStyle = 'rgba(60,66,30,.35)'; for (let i = 0; i < 220; i++) c.fillRect(r() * W, HZ + 14 + r() * 420, 34, 4);
    TURB.slice(0, o.n ?? 12).map((tb, i) => [tb, i]).sort((a, b) => a[0][2] - b[0][2]).forEach(([[x, y, h], i]) => turb(c, x, y, h, t * (o.spin ?? 1.7) + i * 1.3, o.pop == null ? 1 : CLP(o.pop - i)));
    if (o.grid > 0) { const p = [[180, 770], [560, 762], [940, 770], [1320, 762]]; p.forEach(([x, y], i) => { const k = M.seg(o.grid, i * .2, i * .2 + .3); if (k <= 0) return; c.save(); c.globalAlpha = k; c.strokeStyle = '#e8e3d2'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 26, y); c.lineTo(x, y - 130); c.lineTo(x + 26, y); c.moveTo(x - 38, y - 108); c.lineTo(x + 38, y - 108); c.stroke(); if (i) { const [a, b] = p[i - 1]; c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.moveTo(a, b - 108); c.quadraticCurveTo((a + x) / 2, b - 70, x, y - 108); c.stroke(); } c.restore(); }); }
    c.fillStyle = '#5c5f63'; c.fillRect(0, TR + 24, W, 14); c.fillStyle = '#3d4044'; for (let x = 0; x < W; x += 40) c.fillRect(x, TR + 34, 20, 10);
    if (o.train != null) train(c, o.train); if (o.dim) { c.fillStyle = `rgba(8,20,40,${o.dim})`; c.fillRect(0, 0, W, H); } }
  function lrt(c, t, u, dots) { [[20, 'rgba(242,182,50,.28)'], [8, '#ff4b45']].forEach(([lw, col]) => G.lrt.forEach(l => { const q = pPart(l, u).map(GP); sline(c, q, { color: col, w: lw }); }));
    if (dots) G.lrt.forEach((l, i) => { if (l.length < 10) return; for (let k = 0; k < 7; k++) { const uu = ((t * .07 + k / 7 + i * .13) % 1), [x, y] = GP(pAlong(l, i % 2 ? uu : 1 - uu)); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); } }); }
  const art = (c, t) => plate(c, t, { n: 12, train: -900 + (t * 260) % 3200 });
  return { art, 7: (c, t, d) => { plate(c, t, { n: 12, spin: 2.2, train: M.lerp(-1300, 520, ez(t, 0, d, 'outSine')) }); srcline(c, 'illustration'); },
    8: (c, t, d) => { const h = d * .52; if (t < h) { GC = camMix({ x: 0, y: 1800, z: .034 }, { x: 0, y: 1500, z: .03 }, ez(t, 0, h)); gmap(c); lrt(c, t, ez(t, 0, 1.6, 'outCubic')); bandT(c, 60, 460, .6); chp(c, '2001', t, .3, CX, 110, { size: 70 }); stp(c, 'RIDE THE WIND', t, h * .55, CX, 320, 116); northA(c); srcline(c, MAPCREDIT + ' · Source: Pembina Institute, 2001'); }
      else { const u = t - h, dd = d - h; plate(c, t, { n: 12, pop: ez(u, .1, dd - .7, 'linear') * 12 }); bandT(c, 40, 400, .6); M.counter(c, 12, ez(u, .1, dd - .7, 'linear'), CX, 90, { size: 170, ease: 'linear', decimals: 0 }); M.text(c, 'NEW TURBINES', CX, 270, { size: 64, weight: 800, align: 'center', color: GOLD }); chp(c, 'SOUTHERN ALBERTA', u, dd * .5, CX, 360, {}); srcline(c, 'illustration · Sources: Metro Magazine, 2001 · Green Energy Futures'); } },
    9: (c, t, d) => { const h = d * .42; plate(c, t, { n: 12, grid: ez(t, 0, h * .8), train: M.lerp(760, 800, ez(t, 0, d)) });
      const gk = ez(t, h * .4, h * .4 + .3, 'outBack'); if (gk > 0 && t < h + .5) { c.save(); c.globalAlpha = Math.min(1, gk) * (1 - ez(t, h + .1, h + .5)); c.strokeStyle = '#ff5252'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(1440, 590); c.lineTo(1510, 660); c.moveTo(1510, 590); c.lineTo(1440, 660); c.stroke(); c.restore(); }
      bandT(c, 40, M.lerp(330, 720, ez(t, h, h + .5)), .7); if (t < h + .3) chp(c, 'NOT WIRED DIRECTLY', t, .2, CX, 140, { size: 60, alpha: 1 - ez(t, h, h + .3) });
      const bk = ez(t, h + .3, d * .82); if (bk > 0) { const b = 600, hh = 330 * bk; [[CX - 190, 'TRAINS USE', '#c62828'], [CX + 190, 'WIND BOUGHT', GOLD]].forEach(([x, l, col]) => { c.fillStyle = col; M.rr(c, x - 120, b - hh, 240, hh, 14); c.fill(); M.text(c, l, x, b + 14, { size: 42, weight: 800, align: 'center' }); }); chp(c, 'SAME AMOUNT', t, d * .84, CX, 150, { size: 60, bg: GOLD }); }
      srcline(c, 'illustration · Sources: Green Energy Futures · The Canadian Encyclopedia'); },
    10: (c, t, d) => { plate(c, t, { n: 12, train: M.lerp(-900, 260, ez(t, 0, d, 'outSine')) }); bandT(c, 40, 520, .62); stp(c, 'THE ONLY ONE IN NORTH AMERICA', t, d * .45, CX, 220, 92); chp(c, 'SAYS CALGARY TRANSIT', t, .15, CX, 340, {}); srcline(c, 'illustration · Source: Calgary Transit'); },
    11: (c, t, d) => { GC = camMix({ x: 0, y: 1500, z: .036 }, { x: 0, y: 1500, z: .03 }, ez(t, 0, d)); gmap(c); lrt(c, t, 1, true); leftShade(c, 1000, .8); const k = ez(t, d * .35, d * .75, 'outCubic'); M.counter(c, 91, k, 420, 330, { size: 210, decimals: 0, slam: true, color: GOLD }); M.text(c, 'MILLION+ TRIPS', 420, 560, { size: 74, weight: 800, align: 'center', alpha: ez(t, d * .5, d * .6) }); chp(c, 'IN 2018', t, d * .3, 420, 670, { size: 52 }); northA(c); srcline(c, MAPCREDIT + ' · Source: The Canadian Encyclopedia'); } };
})();

// ============================================================ 3 · BIG ROCK ============================================================
const ROCKCH = (() => {
  const RA = [[-.5, 0], [-.47, -.42], [-.36, -.78], [-.18, -.95], [-.03, -.9], [-.02, 0]], RB = [[.02, 0], [.03, -.86], [.2, -1], [.38, -.84], [.48, -.5], [.5, 0]];
  function rock(c, x, y, w, o = {}) { const h = w * .5; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.shadow !== false) { c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 4, w * .56, h * .09, 0, 0, 7); c.fill(); }
    [[RA, -1], [RB, 1]].forEach(([p, s]) => { const g = c.createLinearGradient(-w / 2, -h, w / 2, 0); g.addColorStop(0, s < 0 ? '#d4c4c6' : '#c7b2b8'); g.addColorStop(1, s < 0 ? '#8d7c86' : '#7a6873'); c.beginPath(); p.forEach(([a, b], i) => i ? c.lineTo(a * w, b * h) : c.moveTo(a * w, b * h)); c.closePath(); c.fillStyle = g; c.fill(); c.save(); c.clip(); const q = M.rng(s + 8); for (let i = 0; i < 70; i++) { const x = (s < 0 ? -.5 : 0) * w + q() * w * .5, yy = -q() * h; c.fillStyle = q() < .5 ? 'rgba(70,52,62,.16)' : 'rgba(255,235,240,.14)'; c.beginPath(); c.ellipse(x, yy, w * (.01 + q() * .045), h * (.008 + q() * .03), -.1, 0, 7); c.fill(); }
      if (o.snow) { c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = h * .13; c.lineJoin = 'round'; c.beginPath(); (s < 0 ? p.slice(1, 5) : p.slice(1, 5)).forEach(([a, b], i) => i ? c.lineTo(a * w, b * h) : c.moveTo(a * w, b * h)); if (s < 0 || true) { c.setLineDash([]); c.globalAlpha = .9; const ys = -.72 * h; c.save(); c.beginPath(); c.rect(-w, -h * 1.2, w * 2, h * 1.2 + ys); c.clip(); c.beginPath(); p.slice(1, 5).forEach(([a, b], i) => i ? c.lineTo(a * w, b * h) : c.moveTo(a * w, b * h)); c.stroke(); c.restore(); } } c.restore(); c.beginPath(); p.forEach(([a, b], i) => i ? c.lineTo(a * w, b * h) : c.moveTo(a * w, b * h)); c.closePath(); c.strokeStyle = 'rgba(60,45,55,.55)'; c.lineWidth = Math.max(2, w * .006); c.stroke(); });
    c.strokeStyle = 'rgba(255,220,230,.35)'; c.lineWidth = Math.max(2, w * .008); [[-.42, -.35, -.08, -.42], [-.4, -.6, -.1, -.66], [.08, -.4, .44, -.34], [.1, -.7, .36, -.72]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a * w, b * h); c.lineTo(d * w, e * h); c.stroke(); });
    c.restore(); }
  const snow = (c, t, n = 130) => { const r = M.rng(3); c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 60 + r() * 80, s = 2 + r() * 4, y = (r() * H + t * sp) % H; c.beginPath(); c.arc(x0 + Math.sin(t * .8 + i) * 18, y, s, 0, 7); c.fill(); } };
  function prairie(c, t) { const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#4f7fb3'); g.addColorStop(1, '#e8d9bf'); c.fillStyle = g; c.fillRect(-200, -200, W + 400, 860);
    c.fillStyle = 'rgba(170,185,210,.8)'; c.beginPath(); c.moveTo(-200, 650); [[-200, 600], [0, 570], [130, 520], [270, 565], [420, 500], [570, 560], [720, 515], [880, 572], [1050, 525], [1200, 568], [1380, 505], [1540, 560], [1720, 520], [1880, 560], [2120, 540], [2120, 650]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.75)'; [[130, 520], [420, 500], [720, 515], [1050, 525], [1380, 505], [1720, 520]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x - 34, y + 20); c.lineTo(x, y); c.lineTo(x + 34, y + 20); c.closePath(); c.fill(); });
    const gg = c.createLinearGradient(0, 640, 0, H); gg.addColorStop(0, '#d9d2c2'); gg.addColorStop(1, '#95896c'); c.fillStyle = gg; c.fillRect(-200, 640, W + 400, 700);
    const r = M.rng(9); c.lineCap = 'round'; for (let i = 0; i < 420; i++) { const x = r() * (W + 200) - 100, y = 655 + Math.pow(r(), .8) * 480, h = 10 + (y - 640) * .07, sw = M.noise(t * 1.2 + x * .01) * h * .4; c.strokeStyle = M.css(M.blend('#8a7434', '#c9b26a', r()), .8); c.lineWidth = 2 + (y - 640) * .004; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * .4, y - h * .6, x + sw, y - h); c.stroke(); } }
  const art = (c, t) => { const s = 1 + .03 * Math.min(4, t); c.save(); c.translate(1280, 780); c.scale(s, s); c.translate(-1280, -780); prairie(c, t); rock(c, 1290, 880, 960, { snow: true }); c.restore(); snow(c, t + 2); };
  // schematic map, centre frame
  const P = (lat, lon) => [780 + (lon + 119.3) * .616 * 210, 190 + (53.4 - lat) * 210];
  const JAS = P(52.87, -118.08), YYC = P(51.05, -114.07), BIG = P(50.704, -114.149), FR = [[54.6, -119.6], [53.35, -117.6], [52.4, -116.5], [51.5, -115.3], [50.4, -114.5], [48.8, -113.6]].map(a => P(...a)), ROUTE = [[52.87, -118.08], [53.15, -117.45], [52.3, -116.0], [51.5, -114.85], [50.704, -114.149]].map(a => P(...a));
  const pin = (c, [x, y], s, k, o = {}) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 2); c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = '#081428'; c.stroke(); M.text(c, s, x + (o.dx ?? 34), y + (o.dy ?? -26), { size: o.size || 46, weight: 800, align: o.align || 'left', stroke: 7, strokeColor: '#06101f', shadow: false }); c.restore(); };
  function smap(c) { c.fillStyle = '#4b5338'; c.fillRect(0, 0, W, H); c.fillStyle = '#2c3a50'; c.beginPath(); FR.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineTo(FR[5][0], 1400); c.lineTo(-100, 1400); c.lineTo(-100, -300); c.closePath(); c.fill();
    const r = M.rng(21); for (let i = 0; i < 190; i++) { const u = r(), off = 20 + r() * 620, a = pAlong(FR, u), x = a[0] - off * .86, y = a[1] - off * .1 + 20, s = 20 + r() * 16, cc = r(); c.fillStyle = M.css(M.blend('#4d617c', '#7789a3', cc), .95); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(x - s * .3, y - s * .45); c.lineTo(x, y - s * .9); c.lineTo(x + s * .3, y - s * .45); c.closePath(); c.fill(); } northA(c); }
  return { art, rock, 12: (c, t) => { art(c, t); srcline(c, 'illustration'); },
    13: (c, t, d) => { navy(c); const gy = 820, rh = 320, rw = rh * 2; c.fillStyle = '#2a3f2c'; c.fillRect(0, gy, W, H - gy); stp(c, 'BIG ROCK', t, .05, 520, 190, 100); const gk = ez(t, d * .25, d * .25 + .8, 'outCubic');
      rock(c, 520, gy, rw, {}); const bx = 1060, bw = 520, bh = rh * gk; if (bh > 2) { c.fillStyle = '#c8cfd8'; c.fillRect(bx, gy - bh, bw, bh); c.fillStyle = '#6c7a8c'; c.fillRect(bx - 12, gy - bh - 16, bw + 24, 16); c.save(); c.beginPath(); c.rect(bx, gy - bh, bw, bh); c.clip(); for (let f = 0; f < 3; f++) for (let w = 0; w < 6; w++) { c.fillStyle = '#ffd98a'; c.fillRect(bx + 30 + w * 80, gy - rh + 26 + f * (rh / 3), 48, rh / 3 - 52); } c.fillStyle = '#3a4656'; c.fillRect(bx + bw / 2 - 32, gy - 84, 64, 84); c.restore(); }
      const gl = ez(t, d * .25 + .7, d * .25 + 1.1); c.save(); c.globalAlpha = gl; c.setLineDash([16, 12]); c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); c.moveTo(150, gy - rh); c.lineTo(1640, gy - rh); c.stroke(); c.restore(); M.text(c, '3-STOREY APARTMENT BUILDING', bx + bw / 2, gy - rh - 84, { size: 40, weight: 800, align: 'center', alpha: gl });
      const nk = ez(t, d * .62, d * .85, 'outCubic'); if (nk > 0) { M.text(c, 'ABOUT', 1320, 106, { size: 44, weight: 800, align: 'center', alpha: nk }); M.counter(c, 16500, nk, 1320, 150, { size: 140, slam: true, color: GOLD, decimals: 0 }); M.text(c, 'TONNES', 1320, 300, { size: 54, weight: 800, align: 'center', alpha: ez(t, d * .72, d * .8) }); } srcline(c, 'illustration, heights to match · Source: Government of Alberta'); },
    14: (c, t, d) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#355a86'); g.addColorStop(1, '#a9c3dd'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = '#56657a'; c.beginPath(); c.moveTo(0, 170); c.lineTo(300, 120); c.lineTo(520, 300); c.lineTo(720, 660); c.lineTo(0, 900); c.closePath(); c.fill(); c.fillStyle = '#4b596d'; c.beginPath(); c.moveTo(W, 210); c.lineTo(1640, 170); c.lineTo(1420, 380); c.lineTo(1240, 660); c.lineTo(W, 900); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(0, 170); c.lineTo(300, 120); c.lineTo(370, 178); c.lineTo(220, 200); c.lineTo(0, 240); c.closePath(); c.fill(); c.beginPath(); c.moveTo(W, 210); c.lineTo(1640, 170); c.lineTo(1590, 220); c.lineTo(1760, 236); c.lineTo(W, 280); c.closePath(); c.fill();
      const gg = c.createLinearGradient(0, 600, 0, H); gg.addColorStop(0, ICE); gg.addColorStop(1, '#9fd0f2'); c.fillStyle = gg; c.beginPath(); c.moveTo(720, 650); c.lineTo(1240, 650); c.lineTo(W, 880); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, 880); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,140,190,.45)'; c.lineWidth = 4; for (let i = 0; i < 6; i++) { const y = 690 + i * 64 + ((t * 18) % 64); c.beginPath(); c.moveTo(640 - i * 110, y); c.quadraticCurveTo(W / 2, y + 30, 1320 + i * 110, y); c.stroke(); }
      const k0 = d * .5, fall = ez(t, k0 - .7, k0 + .4, 'inCubic'), land = ez(t, k0 + .4, k0 + .9, 'outCubic'); if (fall > 0) { c.fillStyle = '#3c4757'; c.beginPath(); c.moveTo(430, 250); c.lineTo(540, 340); c.lineTo(520, 450); c.lineTo(400, 360); c.closePath(); c.fill(); }
      rock(c, M.lerp(475, 900, fall), M.lerp(420, 830, fall) - Math.sin(fall * Math.PI) * 50, M.lerp(170, 420, fall), { shadow: land > 0, rot: (1 - fall) * .35 }); if (fall > .7) { const r = M.rng(4); for (let i = 0; i < 22; i++) { const a = r() * Math.PI, q = (fall - .7) * 3 * (80 + r() * 180); c.fillStyle = `rgba(230,225,220,${.6 * (1 - land)})`; c.beginPath(); c.arc(900 + Math.cos(a) * q * 1.6, 820 - Math.sin(a) * q * .7, 16 + r() * 24, 0, 7); c.fill(); } }
      chp(c, 'LAST ICE AGE', t, .05, CX, 130, { size: 60 }); M.text(c, 'ROCKSLIDE', 600, 470, { size: 58, weight: 800, color: GOLD, alpha: ez(t, k0 - .7, k0 - .4), stroke: 7, strokeColor: '#06101f' }); M.text(c, 'GLACIER', 1400, 790, { size: 58, weight: 800, align: 'center', color: '#0b3a66', shadow: false, alpha: ez(t, .3, .6) }); srcline(c, 'illustration · Source: Government of Alberta'); },
    15: (c, t, d) => { smap(c); pin(c, YYC, 'CALGARY', 1, { dy: -60, size: 40 }); pin(c, JAS, 'JASPER', 1, { color: '#7cc4ff', size: 54, dx: -34, align: 'right' }); const u = ez(t, .2, d * .62, 'inOutSine'), melt = ez(t, d * .62, d * .85, 'linear'), ice = pPart(ROUTE, u); c.save(); c.globalAlpha = 1 - melt; sline(c, ice, { color: 'rgba(207,233,255,.5)', w: 80 }); sline(c, ice, { color: 'rgba(124,196,255,.9)', w: 28 }); c.restore(); sline(c, ice, { color: GOLD, w: 6, dash: [4, 18] });
      const [rx, ry] = pAlong(ROUTE, u); rock(c, rx, ry + 20, 110, {}); if (u >= 1) pin(c, BIG, 'BIG ROCK', ez(t, d * .65, d * .7), { dy: 14, dx: 62 }); leftShade(c, 820, .85);
      M.text(c, 'NEARLY', 330, 250, { size: 56, weight: 800, align: 'center', alpha: ez(t, .2, .4) }); M.counter(c, 400, ez(t, .3, d * .55), 330, 310, { size: 150, suffix: ' km', slam: true, decimals: 0, color: GOLD }); M.evidence(c, 'estimate', 330, 490, { align: 'center', size: 40 }); chp(c, 'LEFT ON THE PRAIRIE', t, d * .75, 1480, 820, { bg: GOLD }); M.source(c, 'Schematic map, route simplified · Sources: University of Calgary · Government of Alberta', 48, H - 40, { size: 19, maxW: 1700 }); },
    16: (c, t, d) => { art(c, t + 3); leftShade(c, 1150, .88); M.text(c, 'OKOTOKS', 110, 260, { size: 150, weight: 800, color: GOLD, alpha: ez(t, d * .05, d * .05 + .4) }); chp(c, 'FROM THE BLACKFOOT WORD FOR', t, d * .25, 110, 470, { align: 'left', size: 46 }); M.kinetic(c, '"ROCK"', t, 110, 570, { size: 170, align: 'left', t0: d * .42 }); srcline(c, 'illustration · Sources: Natural Resources Canada · Government of Alberta · The Canadian Encyclopedia'); } };
})();

// ============================================================ 4 · SIGNAL HILL ============================================================
const HILLCH = (() => {
  const NUMS = ['137', '113', '151', '51'], SLOT = { '137': [520, 980], '113': [1120, 900], '151': [1700, 820], '51': [2200, 760] }, PW = 2600, slope = x => 1180 - x * .17; let ST = null;
  const stones = () => { if (ST) return ST; ST = {}; const cv = document.createElement('canvas'); cv.width = 520; cv.height = 300; const g = cv.getContext('2d'); NUMS.forEach((n, ni) => { g.clearRect(0, 0, 520, 300); g.fillStyle = '#000'; g.font = '800 250px "Fira Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 260, 160); const d = g.getImageData(0, 0, 520, 300).data, a = [], r = M.rng(11 + ni);
    for (let y = 0; y < 300; y += 10) for (let x = 0; x < 520; x += 10) { const jx = x + (r() - .5) * 5, jy = y + (r() - .5) * 5, i = (Math.round(CLP(jy, 0, 299)) * 520 + Math.round(CLP(jx, 0, 519))) * 4; const s = 3.4 + r() * 2.4, o = r(); if (d[i + 3] > 128) a.push([jx - 260, jy - 160, s, o]); } ST[n] = a; }); return ST; };
  function hill(c, t, cam, o = {}) { const N = stones(); c.save(); const sky = c.createLinearGradient(0, 0, 0, H * .7); sky.addColorStop(0, '#20365e'); sky.addColorStop(.55, '#c9805a'); sky.addColorStop(1, '#f2c27a'); c.fillStyle = sky; c.fillRect(0, 0, W, H); c.translate(W / 2, H / 2); c.scale(cam.s, cam.s); c.translate(-cam.x, -(cam.y ?? 960));
    c.fillStyle = '#7a6a7e'; c.beginPath(); c.moveTo(-1200, 900); for (let x = -1200; x <= PW + 1200; x += 120) c.lineTo(x, 640 + Math.sin(x * .004) * 60 + Math.sin(x * .011) * 25); c.lineTo(PW + 1200, 1500); c.lineTo(-1200, 1500); c.fill();
    const gg = c.createLinearGradient(0, 500, 0, 2000); gg.addColorStop(0, '#9aa95a'); gg.addColorStop(.5, '#75843e'); gg.addColorStop(1, '#4f5c2a'); c.fillStyle = gg; c.beginPath(); c.moveTo(-1200, slope(-1200) - 200); for (let x = -1200; x <= PW + 1200; x += 60) c.lineTo(x, slope(x) - 200 + Math.sin(x * .006) * 18); c.lineTo(PW + 1200, 6000); c.lineTo(-1200, 6000); c.closePath(); c.fill();
    const r = M.rng(3); c.strokeStyle = 'rgba(60,72,28,.55)'; c.lineWidth = 3; for (let i = 0; i < 620; i++) { const x = r() * (PW + 1800) - 900, y = slope(x) - 160 + r() * 1000, l = 10 + r() * 18; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(t * 2 + i) * 3, y - l); c.stroke(); }
    if (o.houses > 0) { const rr = M.rng(21); c.fillStyle = '#3d4a22'; c.fillRect(-1200, 1430, PW + 2400, 4600); for (let i = 0; i < 34; i++) { const x = -700 + i * 120 + rr() * 30, b = 1440 + (rr() - .5) * 20, h = (120 + rr() * 60) * CLP(o.houses * 1.6 - i * .015); if (h <= 2) continue; c.fillStyle = ['#e8dcc8', '#c9b9a0', '#d7c7b0', '#b7a58a'][i % 4]; c.fillRect(x, b - h, 100, h); c.fillStyle = '#5b4636'; c.beginPath(); c.moveTo(x - 10, b - h); c.lineTo(x + 50, b - h - 45); c.lineTo(x + 110, b - h); c.fill(); c.fillStyle = 'rgba(255,214,120,.9)'; if (h > 60) { c.fillRect(x + 18, b - h + 22, 22, 22); c.fillRect(x + 60, b - h + 22, 22, 22); } } }
    const bk = o.build ?? 1; NUMS.forEach((n, ni) => { const [sx, sy] = SLOT[n]; c.save(); c.translate(sx, sy); c.transform(1, -.17, 0, .62, 0, 0); N[n].forEach(([x, y, rad, ord]) => { const lo = CLP(bk * 4 - ni - ord * .6); if (lo <= 0) return; const fall = (1 - Math.min(1, lo * 1.6)) * -60; c.fillStyle = 'rgba(40,40,20,.35)'; c.beginPath(); c.ellipse(x + 2, y + 3, rad * 1.15, rad * .9, 0, 0, 7); c.fill(); c.globalAlpha = Math.min(1, lo * 2); c.fillStyle = '#fbfaf3'; c.beginPath(); c.ellipse(x, y + fall, rad, rad * .82, ord * 3, 0, 7); c.fill(); c.globalAlpha = 1; }); c.restore(); });
    if (o.carriers) for (let i = 0; i < 8; i++) { const u = (t * .07 + i * .125) % 1, x = 150 + u * 2300, y = slope(x) + 210, bob = Math.abs(Math.sin(t * 7 + i)) * 6; c.save(); c.translate(x, y - bob); c.scale(1.5, 1.5); c.fillStyle = '#2a2418'; c.beginPath(); c.arc(0, -150, 18, 0, 7); c.fill(); c.fillRect(-15, -130, 30, 80); c.beginPath(); c.ellipse(-26, -112, 26, 32, -.3, 0, 7); c.fillStyle = '#8a7350'; c.fill(); c.strokeStyle = '#2a2418'; c.lineWidth = 11; c.lineCap = 'round'; const sw = Math.sin(t * 7 + i) * 14; c.beginPath(); c.moveTo(-6, -52); c.lineTo(-6 + sw, 0); c.moveTo(6, -52); c.lineTo(6 - sw, 0); c.stroke(); c.fillStyle = '#2a2418'; c.beginPath(); c.ellipse(0, -170, 26, 6, 0, 0, 7); c.fill(); c.restore(); }
    c.restore(); }
  const BP = [-7083, -2641];
  function tents(c, t, d) { const sky = c.createLinearGradient(0, 0, 0, 560); sky.addColorStop(0, '#22406e'); sky.addColorStop(1, '#f0c48a'); c.fillStyle = sky; c.fillRect(0, 0, W, H); c.fillStyle = '#6b7a92'; c.beginPath(); c.moveTo(0, 560); [[0, 470], [220, 420], [460, 480], [700, 410], [960, 470], [1240, 400], [1500, 470], [1740, 425], [1920, 470], [1920, 560]].forEach(([x, y]) => c.lineTo(x, y)); c.fill(); const g = c.createLinearGradient(0, 550, 0, H); g.addColorStop(0, '#a89a5c'); g.addColorStop(1, '#5c5a30'); c.fillStyle = g; c.fillRect(0, 550, W, H);
    for (let row = 0; row < 7; row++) { const y = 585 + row * row * 9 + row * 18, s = .28 + row * .13, n = Math.ceil(W / (210 * s)) + 2, off = -((t * 14 * s) % (210 * s)); for (let i = 0; i < n; i++) { const x = off + i * 210 * s + (row % 2) * 100 * s; c.fillStyle = '#efe8d6'; c.beginPath(); c.moveTo(x, y - 150 * s); c.lineTo(x + 78 * s, y - 24 * s); c.lineTo(x + 70 * s, y); c.lineTo(x - 70 * s, y); c.lineTo(x - 78 * s, y - 24 * s); c.closePath(); c.fill(); c.fillStyle = 'rgba(120,108,80,.35)'; c.beginPath(); c.moveTo(x, y - 150 * s); c.lineTo(x + 78 * s, y - 24 * s); c.lineTo(x + 70 * s, y); c.lineTo(x + 14 * s, y); c.closePath(); c.fill(); c.fillStyle = '#4c4632'; c.beginPath(); c.moveTo(x - 4 * s, y - 92 * s); c.lineTo(x + 14 * s, y); c.lineTo(x - 22 * s, y); c.closePath(); c.fill(); } } }
  const art = (c, t) => hill(c, t, { x: 1380 + Math.sin(t * .3) * 60, s: .78, y: 900 }, { build: 1 });
  return { art, 17: (c, t, d) => { hill(c, t, { x: M.lerp(900, 1350, ez(t, 0, d, 'inOutSine')), s: M.lerp(.95, .78, ez(t, 0, d)), y: 900 }, { build: 1 }); srcline(c, 'illustration'); },
    18: (c, t, d) => { GC = camMix({ x: 0, y: 1500, z: .03 }, { x: -6900, y: -1150, z: .12 }, ez(t, .1, d * .42)); gmap(c); const k = ez(t, d * .2, d * .4); SIG.forEach(p => { c.save(); c.beginPath(); gpath(c, p[0], true); c.fillStyle = M.css(GOLD, .6 * k); c.fill(); c.lineWidth = 5; c.strokeStyle = M.css(WHITE, k); c.stroke(); c.restore(); });
      const pk = ez(t, d * .32, d * .4, 'outBack'); if (pk > 0) { const [x, y] = GP(BP); c.fillStyle = '#d32f2f'; c.beginPath(); c.arc(x, y - 40, 24 * Math.min(1, pk), 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke(); } glabel(c, BP, 'BATTALION PARK', { dy: -130, size: 50, alpha: ez(t, d * .34, d * .42) }); glabel(c, BP, 'SIGNAL HILL', { dy: 50, size: 42, color: GOLD, alpha: k });
      bandT(c, 40, 440, .62); chp(c, 'FIRST WORLD WAR', t, .1, CX, 110, { size: 58, bg: GOLD }); chp(c, 'SARCEE CAMP, 1915', t, d * .34, CX, 220, {}); chp(c, "ON LAND THAT HAD BEEN PART OF THE TSUUT'INA NATION'S RESERVE", t, d * .55, CX, 315, { size: 40, bg: '#f7931e' }); northA(c); srcline(c, MAPCREDIT + ' · Source: Parks Canada'); },
    19: (c, t, d) => { tents(c, t, d); bandT(c, 40, 480, .6); M.counter(c, 45000, ez(t, .1, d * .5, 'outCubic'), CX, 110, { size: 190, suffix: '+', slam: true, decimals: 0, color: GOLD }); chp(c, 'TRAINED AT SARCEE CAMP', t, d * .4, CX, 340, {}); srcline(c, 'illustration · Source: Parks Canada'); },
    20: (c, t, d) => { hill(c, t, { x: M.lerp(1150, 1400, ez(t, 0, d, 'linear')), s: .78, y: 930 }, { build: ez(t, .2, d * .85, 'inOutSine'), carriers: 1 }); chp(c, 'THOUSANDS OF STONES', t, .1, CX, 120, { size: 54 }); chp(c, 'CARRIED IN SACKS', t, d * .3, CX, 222, { bg: GOLD }); stp(c, 'BATTALION NUMBERS', t, d * .68, CX, 390, 72); srcline(c, 'illustration · Sources: City of Calgary · Veterans Affairs Canada'); },
    21: (c, t, d) => { hill(c, t, { x: 1350, s: M.lerp(.66, .7, ez(t, 0, d)), y: 1060 }, { build: 1, houses: ez(t, .2, d * .5, 'outCubic') }); chp(c, '1915–16  →  TODAY', t, .1, CX, 116, { size: 54 }); stp(c, 'ONE ORIGINAL, OTHERS RECREATED', t, d * .32, CX, 270, 66); chp(c, 'BATTALION PARK', t, d * .75, CX, 350, { bg: GOLD }); srcline(c, 'illustration · Sources: Parks Canada · Veterans Affairs Canada'); } };
})();

// ============================================================ 5 · THE RED MILE (night 3D Beltline) ============================================================
const REDCH = (() => {
  const SY = -759, X0 = -2420, X1 = 690, SAD = G.landmarks['Scotiabank Saddledome'].xy; let NEAR = null;
  const near = () => NEAR || (NEAR = G.buildings_downtown.items.filter(b => b.fp && b.fp[0][0] > -2900 && b.fp[0][0] < 1600 && b.fp[0][1] > -1600 && b.fp[0][1] < 900));
  const FANS = (() => { const r = M.rng(2004), a = []; for (let i = 0; i < 1500; i++) { const side = r() < .5 ? 1 : -1, xs = X0 + 150 + Math.floor(r() * 18) * ((X1 - X0 - 300) / 17); a.push({ xs: xs + (r() - .5) * 20, y0: SY + side * (90 + r() * 340), ta: r(), dx: (r() - .5) * 300, dy: (r() - .5) * 30, ph: r() * 6 }); } return a; })();
  function city(c, t, cm, o = {}) { navy(c, '#0b1a33', '#060d1a'); const w = M.world({ sky: 'night', ambient: .55, fog: { near: 1800, far: 9000, max: .7, color: '#14264a' } }); const cam = M.camera(Object.assign({ fov: 46 }, cm), W, H);
    M.geo.addBase(w, { buildings: false, colors: { land: '#16263f', park: '#1b3531', water: '#2c5378', road: '#2a3a52', motorway: '#3c4c66' }, riverW: 70 });
    const vary = M.rng(11); near().forEach(b => { const k = vary(); w.box(b.fp, b.h, { color: '#4a628a', roof: '#6f8cb8', windows: '#ffd98a', windowAlpha: .45 + k * .55 }); });
    const red = o.red ?? 1, pl = .75 + .25 * Math.sin(t * 6); w.line([[X0, SY], [X1, SY]], { wm: 22, color: '#dfe6f2', order: 6 }); if (red > 0) w.line([[X0, SY], [X1, SY]], { wm: 26, color: RED, glow: 22 * pl, alpha: red, order: 8, noFog: true, minPx: 8 });
    w.render(c, cam); const f = o.flow ?? 1, n = Math.floor(FANS.length * (o.n ?? 1)); for (let i = 0; i < n; i++) { const q = FANS[i], k = CLP((f - q.ta * .7) / .3); if (k <= 0) continue; const e = M.ease.outCubic(k), p = cam.project([q.xs + q.dx * e + Math.sin(t * 3 + q.ph) * 4, M.lerp(q.y0, SY + q.dy, e) + Math.cos(t * 4 + q.ph) * 3, 2]); if (!p || p.x < -20 || p.x > W + 20) continue; const r = CLP(p.k * 5, 2.5, 10); c.fillStyle = i % 9 === 0 ? '#fff' : '#ff3b34'; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); }
    const lab = (p, s, col, size) => { if (window.NOLAB) return; const q = cam.project(p); if (q) M.text(c, s, q.x, q.y, { size, weight: 800, align: 'center', color: col, stroke: 8, strokeColor: '#06101f', shadow: false }); };
    if (o.name) lab([-900, SY - 60, 0], o.name, o.nameCol || WHITE, o.nameSize || 54); if (o.saddle !== false) lab([SAD[0], SAD[1], 90], 'SADDLEDOME', '#cfe0ff', 30); srcline(c, (o.src ? o.src + ' · ' : '') + MAPCREDIT + ' · street line and crowd schematic'); }
  const cmA = k => M.moves.orbit([-850, SY + 60, 0], M.lerp(2000, 1150, k), M.lerp(1250, 640, k), 258, 24 * k, 1);
  const ROWS = [['BEAT VANCOUVER', '✓'], ['BEAT DETROIT', '✓'], ['BEAT SAN JOSE', '✓'], ['LOST TO TAMPA BAY', 'GAME 7, 2–1']];
  const art = (c, t) => city(c, t, cmA(.5 + .04 * t), { red: 1, n: .8, name: 'THE RED MILE', nameCol: RGLOW });
  return { art, 23: (c, t, d) => city(c, t, cmA(ez(t, 0, d, 'outSine') * .55), { red: .5 + .5 * Math.sin(t * 5) ** 2, n: 0, name: t > 2.1 ? '17 AVENUE SW' : '' }),
    24: (c, t, d) => { city(c, t, cmA(M.lerp(.55, .85, ez(t, 0, d, 'linear'))), { red: ez(t, d * .6, d) * .6, flow: ez(t, d * .4, d + .6, 'inOutSine'), n: .5, name: '17 AVENUE SW', src: 'Sources: Global News · Wikipedia' }); bandT(c, 40, 330, .6); chp(c, '2004 PLAYOFFS', t, .1, CX, 110, { size: 56, bg: RED, color: WHITE }); chp(c, 'ROUND 1: FLAMES KNOCK OUT VANCOUVER', t, d * .22, CX, 215, {}); },
    25: (c, t, d) => { const f = ez(t, 0, d * .4, 'inOutSine'), fl = t > d * .72; city(c, t, cmA(M.lerp(.85, 1.15, ez(t, 0, d, 'linear'))), { red: .6 + .4 * f, n: .5 + .5 * f, name: fl ? 'THE RED MILE' : '17 AVENUE SW', nameCol: fl ? RGLOW : WHITE, nameSize: fl ? 76 : 54, src: 'Source: Global News' }); bandT(c, 40, 330, .6); stp(c, 'TENS OF THOUSANDS', t, d * .12, CX, 180, 96); },
    26: (c, t, d) => { const cut = d * .64; if (t < cut) { navy(c); c.save(); c.globalAlpha = .18; c.strokeStyle = RED; c.lineWidth = 50; c.beginPath(); c.moveTo(-50, 960); c.lineTo(W + 50, 820); c.stroke(); c.restore(); chp(c, '2004 PLAYOFFS', t, 0, 640, 120, { size: 50, bg: RED, color: WHITE });
        ROWS.forEach(([b, r], i) => { const k = ez(t, .1 + i * .28, .4 + i * .28, 'outBack'); if (k <= 0) return; const y = 235 + i * 158, last = i === 3; c.save(); c.globalAlpha = Math.min(1, k); c.translate(M.lerp(-80, 0, Math.min(1, k)), 0); M.rr(c, 140, y, 1000, 138, 20); c.fillStyle = last ? 'rgba(224,50,45,.2)' : 'rgba(255,255,255,.07)'; c.fill(); c.lineWidth = 4; c.strokeStyle = last ? RED : 'rgba(255,255,255,.25)'; c.stroke(); if (last) M.text(c, 'STANLEY CUP FINAL', 175, y + 14, { size: 34, weight: 800, color: GOLD }); M.text(c, b, 175, y + (last ? 58 : 38), { size: 58, weight: 800 }); M.text(c, r, 1105, y + (last ? 66 : 38), { size: last ? 46 : 58, weight: 800, align: 'right', color: last ? RGLOW : '#7ee08a' }); c.restore(); });
        stp(c, 'ONE WIN SHORT', t, cut * .55, 1500, 520, 84); srcline(c, 'Sources: Wikipedia · CBC News'); } else { const u = t - cut; city(c, t, cmA(1.15 - u * .05), { name: 'THE RED MILE', nameCol: RGLOW, nameSize: 76 }); bandT(c, 40, 330, .6); stp(c, 'THE NAME STUCK', u, .05, CX, 180, 100); } },
    27: (c, t, d) => { city(c, t, cmA(1.1 - ez(t, 0, d) * .6), { name: 'THE RED MILE', nameCol: RGLOW, nameSize: 66, src: 'Source: Wikipedia' }); bandT(c, 40, 360, .6); stp(c, '2006', t, d * .42, CX - 260, 190, 110); stp(c, '2022', t, d * .74, CX + 260, 190, 110); } };
})();

// ============================================================ 6 · THE WEASELHEAD ============================================================
const DELTACH = (() => {
  const ELB = rivL('Elbow River'), UP = (ELB[0] || []).filter(p => p[0] > -17000);
  function lit(c, o, t) { GLEN.forEach(poly => { c.save(); c.globalAlpha = (o.glen || 0) * .85; c.beginPath(); poly.forEach(r => gpath(c, r, true)); c.fillStyle = '#5fa8e6'; c.fill('evenodd'); c.restore(); });
    const w = CLP(GC.z * 300, 7, 40), q = pPart(UP, o.elb ?? 1).map(GP); if (q.length > 1) { sline(c, q, { color: M.css(TEAL, .3), w: w * 3 }); sline(c, q, { color: TEAL, w }); sline(c, q, { color: 'rgba(255,255,255,.85)', w: w * .4, dash: [w * 1.4, w * 3.5], off: -(o.flow ?? t * 70) }); }
    if (o.we > 0) WEASEL.forEach(poly => { c.save(); c.beginPath(); poly.forEach(r => gpath(c, r, true)); c.globalAlpha = o.we * (.35 + .15 * Math.sin(t * 5)); c.fillStyle = GOLD; c.fill('evenodd'); c.globalAlpha = o.we; c.lineWidth = 7; c.strokeStyle = GOLD; c.stroke(); c.restore(); }); }
  const CAMS = { city: { x: -3200, y: -2500, z: .032 }, we: { x: -5000, y: -6500, z: .15 }, riv: { x: -7600, y: -6600, z: .1 }, mouth: { x: -5000, y: -5700, z: .2 } };
  // delta plate: river enters left, fans right into the reservoir (illustration)
  const R = M.rng(21), AP = [560, 540], EX = 1480, CH = Array.from({ length: 8 }, (_, i) => { const ey = 130 + i * 118 + (R() - .5) * 40, p = [AP]; for (let j = 1; j <= 6; j++) { const u = j / 6; p.push([M.lerp(AP[0], EX + 30, u), M.lerp(AP[1], ey, u) + Math.sin(u * 9 + i * 2) * 26 * u]); } return p; });
  const BARS = Array.from({ length: 24 }, () => { const u = .2 + R() * .8; return { x: M.lerp(AP[0], EX, u), y: M.lerp(AP[1], 90 + R() * 900, u), rx: 46 + R() * 76, ry: 15 + R() * 24, rot: (R() - .5) * .9, d: R() * .5 }; }), MARSH = Array.from({ length: 260 }, () => { const u = .25 + R() * .75; return { x: M.lerp(AP[0], EX, u) + (R() - .5) * 60, y: M.lerp(AP[1], 70 + R() * 940, u), r: 3 + R() * 6, d: R() }; }), GR = Array.from({ length: 190 }, () => ({ y0: 480 + R() * 120, ph: R(), lane: R() })), SP = Array.from({ length: 130 }, () => ({ x: R() * 1400, y: R() < .5 ? R() * 400 : 680 + R() * 400, s: 22 + R() * 26 }));
  function delta(c, t, k) { c.fillStyle = '#3f5a3a'; c.fillRect(0, 0, W, H); SP.forEach(s => { const lim = Math.abs(s.y - 540) > 90 + Math.max(0, s.x - AP[0]) * .55; if (!lim) return; c.fillStyle = '#22402b'; c.beginPath(); c.moveTo(s.x, s.y - s.s); c.lineTo(s.x + s.s * .55, s.y + s.s * .5); c.lineTo(s.x - s.s * .55, s.y + s.s * .5); c.closePath(); c.fill(); });
    const rg = c.createLinearGradient(EX - 60, 0, W, 0); rg.addColorStop(0, '#4f8fc4'); rg.addColorStop(1, '#2a5c8c'); c.fillStyle = rg; c.beginPath(); c.moveTo(EX + 10, 0); for (let y = 0; y <= H; y += 40) c.lineTo(EX + 10 + Math.sin(y / 90 + t) * 8, y); c.lineTo(W, H); c.lineTo(W, 0); c.closePath(); c.fill();
    c.strokeStyle = TEAL; c.lineCap = 'round'; c.lineWidth = 96; c.beginPath(); c.moveTo(-40, 600); c.bezierCurveTo(180, 430, 380, 660, AP[0], AP[1]); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 8; c.setLineDash([30, 60]); c.lineDashOffset = -t * 220; c.stroke(); c.setLineDash([]);
    c.fillStyle = 'rgba(80,170,190,.55)'; c.beginPath(); c.moveTo(AP[0], AP[1] - 50); c.lineTo(EX + 20, 30); c.lineTo(EX + 20, H - 30); c.lineTo(AP[0], AP[1] + 50); c.closePath(); c.fill();
    BARS.forEach(b => { const q = CLP((k - b.d) / .45); if (q <= 0) return; c.save(); c.translate(b.x, b.y); c.rotate(b.rot); c.scale(q, q); c.fillStyle = '#d9c38c'; c.beginPath(); c.ellipse(0, 0, b.rx, b.ry, 0, 0, 7); c.fill(); c.strokeStyle = '#b89c5e'; c.lineWidth = 3; c.stroke(); c.restore(); }); CH.forEach((ch, i) => sline(c, pPart(ch, CLP(k * 1.4 - i * .04)), { color: TEAL, w: 17 }));
    MARSH.forEach(m => { const a = CLP((k - .45 - m.d * .3) * 3); if (a <= 0) return; c.globalAlpha = a; c.fillStyle = m.d > .5 ? '#7fae5a' : '#5d8f45'; c.beginPath(); c.arc(m.x, m.y, m.r, 0, 7); c.fill(); }); c.globalAlpha = 1;
    GR.forEach(g => { const p = (t / 2 + g.ph) % 1, x = M.lerp(0, EX - 30, Math.pow(p, .6)), y = g.y0 + (x > AP[0] ? (g.lane - .5) * (x - AP[0]) * .95 : Math.sin(x / 80) * 20); c.fillStyle = g.lane > .5 ? '#f1dfae' : '#c9b37f'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }); M.text(c, 'RESERVOIR', 1710, 560, { size: 44, weight: 800, align: 'center', color: '#dff0ff' }); }
  function forest(c, t, o = {}) { const sky = c.createLinearGradient(0, 0, 0, 640); sky.addColorStop(0, '#1c3a63'); sky.addColorStop(.7, '#c98a5e'); sky.addColorStop(1, '#e9b27a'); c.fillStyle = sky; c.fillRect(0, 0, W, H); c.fillStyle = '#5a6b7e'; c.beginPath(); c.moveTo(0, 620); [[0, 500], [300, 420], [620, 500], [940, 400], [1260, 490], [1600, 420], [1920, 510], [1920, 700], [0, 700]].forEach(([x, y]) => c.lineTo(x, y)); c.fill(); c.fillStyle = '#2d4a33'; c.fillRect(0, 590, W, 500);
    const r = M.rng(4); for (let i = 0; i < 46; i++) { const x = r() * W, h = 260 + r() * 260, yb = 610 + r() * 50, cc = r(), skip = r(); if (x > 560 && x < 1360 && skip < .75) continue; c.fillStyle = M.css(M.blend('#163222', '#24452e', cc), 1); for (let j = 0; j < 7; j++) { const yy = yb - h + j * h / 7, ww = 24 + j * h / 24; c.beginPath(); c.moveTo(x, yy - 20); c.lineTo(x + ww, yy + h / 6); c.lineTo(x - ww, yy + h / 6); c.closePath(); c.fill(); } }
    c.fillStyle = TEAL; c.fillRect(0, 800, W, 110); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 6; c.setLineDash([40, 70]); c.lineDashOffset = -t * 120; c.beginPath(); c.moveTo(0, 850); c.lineTo(W, 850); c.stroke(); c.setLineDash([]); c.fillStyle = '#1f3a28'; c.fillRect(0, 910, W, 200);
    if (o.bear != null) { c.save(); c.translate(o.bear, 692); c.scale(1.15, 1.15); c.fillStyle = '#0d0d10'; const sw = Math.sin(t * 7) * 14; [[-70, sw], [-40, -sw], [45, -sw], [75, sw]].forEach(([lx, d]) => { c.save(); c.translate(lx, 30); c.rotate(d / 100); M.rr(c, -14, 0, 28, 62, 10); c.fill(); c.restore(); }); [[0, 0, 110, 58], [-20, -30, 60, 40], [118, -22, 44, 34], [158, -10, 22, 14]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); }); c.beginPath(); c.arc(102, -52, 13, 0, 7); c.arc(128, -54, 13, 0, 7); c.fill(); c.restore(); } }
  const art = (c, t) => { GC = { ...CAMS.we, z: .15 + .004 * t }; gmap(c); lit(c, { glen: .6, elb: 1, we: 1 }, t); glabel(c, [-3100, -6300], 'WEASELHEAD', { size: 44, color: GOLD, alpha: 0 }); };
  return { art, 28: (c, t, d) => { GC = camMix(CAMS.city, CAMS.we, ez(t, 0, d * .8)); gmap(c); lit(c, { glen: .5, elb: 1, we: 1 }, t); northA(c); srcline(c, MAPCREDIT); },
    29: (c, t, d) => { GC = camMix(CAMS.we, CAMS.riv, ez(t, 0, d * .5)); gmap(c); lit(c, { glen: ez(t, d * .6, d * .85), elb: ez(t, d * .15, d * .75, 'inOutSine'), we: 1 }, t); glabel(c, [-5700, -4700], 'WEASELHEAD', { color: GOLD, size: 52 }); glabel(c, [-12600, -5200], 'ELBOW RIVER', { color: '#8ff0ea', alpha: ez(t, d * .3, d * .45) }); glabel(c, [-3000, -8300], 'GLENMORE RESERVOIR', { color: '#cfe6ff', alpha: ez(t, d * .65, d * .8) }); chp(c, 'SOUTHWEST CALGARY', t, .2, CX, 120, {}); northA(c); srcline(c, MAPCREDIT + ' · Source: City of Calgary'); },
    30: (c, t, d) => { GC = camMix(CAMS.riv, CAMS.mouth, ez(t, 0, 1.6)); gmap(c); lit(c, { glen: .6, elb: 1, we: .8, flow: Math.min(t * 90, 200) }, t); bandT(c, 60, 480, .55); stp(c, '1933', t, d * .3, CX, 180, 130); chp(c, 'GLENMORE DAM CREATED', t, d * .6, CX, 310, { size: 54 }); northA(c); srcline(c, MAPCREDIT + ' · Source: City of Calgary'); },
    31: (c, t, d) => { delta(c, t, ez(t, .2, d * .9, 'inOutSine')); chp(c, 'SAND + GRAVEL', t, d * .3, 330, 160, { bg: '#f1dfae', size: 50 }); chp(c, 'SANDBARS', t, d * .62, 1000, 130, { bg: GOLD, size: 50 }); chp(c, 'CHANNELS', t, d * .72, 1000, 235, { bg: TEAL, size: 50 }); chp(c, 'MARSH', t, d * .82, 1000, 340, { bg: '#9fe08a', size: 50 }); srcline(c, 'illustration · Source: City of Calgary'); },
    32: (c, t, d) => { const h = d * .4; if (t < h) { delta(c, t + 5, 1); c.fillStyle = 'rgba(7,13,24,.35)'; c.fillRect(0, 0, W, H); stp(c, 'THE ONLY DELTA IN THE CITY', t, .3, CX, 420, 100); srcline(c, 'illustration · Source: City of Calgary'); } else { const u = t - h; forest(c, t, { bear: M.lerp(-160, 980, ez(u, 0, d - h, 'linear')) }); chp(c, 'BLACK BEARS', u, .2, CX, 130, { size: 58 }); stp(c, "BEST CHANCE IN THE CITY'S PARKS", u, (d - h) * .45, CX, 300, 72); srcline(c, 'illustration · Source: City of Calgary'); } },
    33: (c, t, d) => { GC = camMix({ x: -5000, y: -5000, z: .13 }, { x: -5000, y: -5200, z: .15 }, ez(t, 0, d)); gmap(c); lit(c, { glen: .5, elb: 1, we: 1 }, t); bandT(c, 60, 400, .6); chp(c, 'LIKELY NAMED FOR', t, .2, CX, 110, {}); stp(c, 'CHIEF WEASELHEAD', t, d * .4, CX, 250, 92); chp(c, "TSUUT'INA NATION", t, d * .55, CX, 345, { bg: '#f7931e' }); northA(c); srcline(c, MAPCREDIT + ' · Source: City of Calgary (origin of the name is uncertain)'); },
    34: (c, t, d) => { forest(c, t, {}); c.fillStyle = 'rgba(7,13,24,.45)'; c.fillRect(0, 0, W, H); const a = d * .3, b = d * .58; if (t < b) { chp(c, 'MILITARY TRAINING AREA', t, .3, CX, 190, { size: 54 }); const p = ez(t, .6, a, 'inOutSine'), x0 = 480, x1 = 1440, y = 470; c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.strokeStyle = GOLD; c.beginPath(); c.moveTo(x0, y); c.lineTo(M.lerp(x0, x1, p), y); c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.arc(M.lerp(x0, x1, p), y, 20, 0, 7); c.fill(); M.text(c, '1908', x0, y + 40, { size: 70, weight: 800, align: 'center' }); M.text(c, '1998', x1, y + 40, { size: 70, weight: 800, align: 'center', alpha: ez(p, .8, 1) }); chp(c, '2013 FLOOD UNCOVERED OLD EXPLOSIVES', t, a + .2, CX, 660, { bg: '#f7931e', size: 50 }); }
      else { const u = t - b; M.rr(c, 460, 250, 1000, 470, 30); c.fillStyle = '#f2b632'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#111'; c.stroke(); M.text(c, 'SEE ONE?', CX, 290, { size: 110, weight: 800, align: 'center', color: '#111', shadow: false, alpha: ez(u, 0, .3) }); M.text(c, "DON'T TOUCH IT.", CX, 425, { size: 104, weight: 800, align: 'center', color: '#b3150f', shadow: false, alpha: ez(u, (d - b) * .17, (d - b) * .17 + .25) }); M.text(c, 'LEAVE. CALL 911.', CX, 560, { size: 110, weight: 800, align: 'center', color: '#111', shadow: false, alpha: ez(u, (d - b) * .42, (d - b) * .42 + .25) }); } srcline(c, 'illustration · Sources: City of Calgary · CBC News'); } };
})();
// ===== from 2026-12-05-FLAGSHIP/scene.js (cut=wide) =====
const ZOOCH = (() => { const WIDE = true, THUMB = false, PR = {}; const L = { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }; const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };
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
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, H - 40, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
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
  if (o.labels) { lbl(w, [ISLE_C[0], ISLE_C[1] + (o.lblY || 320)], "ST. GEORGE'S\nISLAND", o.labels, { size: WIDE ? 44 : 52, color: '#ffe9b8' });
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
  const y0 = WIDE ? 860 : 1250, x0 = -40, x1 = 1960, sx = (x1 - x0) / 100, m = WIDE ? 70 : 80; // m = px per metre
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
  if (swept) M.text(c, '×' + swept, CX + 360, 190, { size: 120, weight: 900, align: 'center', color: GOLD });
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
    chip(c, 'FROM THE FEDERAL GOVERNMENT', WIDE ? 305 : 620, ease(t, d * .4, d * .4 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 44 });
    chip(c, 'NAMED FOR SAINT GEORGE', WIDE ? 385 : 710, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    north(c); mapNote(c); src(c, MAPC + ' · ' + PB); },
  L2: (c, t, d) => { ferry(c, t, d);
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
    card(c, t, d, { y: WIDE ? 250 : 540, h: WIDE ? 440 : 520, lines: [ { s: 'THE ANIMAL PARK BECAME', y: 90, size: 60, col: '#3b4656' }, { s: 'THE CALGARY ZOO', y: 190, size: 108, col: '#2f5d3a' },
      { s: '1929', y: 335, size: 70, w: 800, col: '#8a5a00' } ] });
    src(c, 'Source: Calgary Heritage Initiative'); },
  L5: (c, t, d) => { section(c, t, { level: M.lerp(-1.1, .2, ease(t, 0, d, 'inOutSine')), gauge: true });
    band(c, WIDE ? 20 : 220, WIDE ? 280 : 560, .55);
    chip(c, 'AN ISLAND IN THE BOW', WIDE ? 120 : 340, ease(t, .1, .45, 'outBack'), { bg: RIVERHI, color: NAVY }); },
  L6: (c, t, d) => { const f = ease(t, .3, d * .55, 'inOutSine');
    isleMap(c, above(ISLE_P, WIDE ? 2600 : 3000, .15), t, { flood: f, evac: ease(t, d * .35, d * .95, 'linear'), labels: WIDE ? .8 : 1 - ease(t, d * .6, d * .7), riverLbl: 0 });
    const LX = WIDE ? 390 : CX; if (WIDE) { const g = c.createLinearGradient(0, 0, 860, 0); g.addColorStop(0, 'rgba(7,13,24,.8)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, 860, H); } else band(c, 220, 760, .62);
    stamp(c, 'JUNE 2013', t, .2, LX, WIDE ? 250 : 400, WIDE ? 84 : 96, RIVERHI);
    CNT(c, 100, ease(t, d * .4, d * .65, 'outCubic'), LX, WIDE ? 330 : 490, { size: WIDE ? 110 : 120, suffix: '+', slam: true, decimals: 0 });
    chip(c, 'ANIMALS MOVED OFF THE ISLAND', WIDE ? 480 : 640, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 38 : 44, x: LX });
    chip(c, 'IN ABOUT 10 HOURS', WIDE ? 570 : 735, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    north(c); mapNote(c); src(c, MAPC + ' · Sources: The Globe and Mail · CanadaHelps'); },
  L7: (c, t, d) => { const lv = ease(t, .2, d * .45, 'outCubic') * 4;
    section(c, t, { level: lv, gauge: true, building: true, hippo: ease(t, d * .55, d, 'linear') });
    band(c, WIDE ? 20 : 220, WIDE ? 320 : 640, .6);
    CNT(c, 4, ease(t, .2, d * .45, 'outCubic'), CX, WIDE ? 40 : 260, { size: WIDE ? 120 : 130, suffix: ' m', slam: true, decimals: 0, color: '#bfe3ff' });
    chip(c, 'LOW-LYING AREAS', WIDE ? 180 : 430, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    chip(c, 'LOBI THE HIPPO ROAMED THE BUILDING', WIDE ? 265 : 530, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 42 : 46 });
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
    chip(c, 'NOV 13, 2026 – JAN 3, 2027', WIDE ? 380 : 665, ease(t, d * .8, d * .8 + .35, 'outBack'), { bg: '#081428', color: '#ffe9b8', size: WIDE ? 36 : 48 });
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

return { D, isleMap, above, ISLE_P, north, mapNote, src }; })();
// ===== from 2026-12-13-FLAGSHIP/scene.js (cut=wide) =====
const RINGCH = (() => { const WIDE = true, THUMB = false, PR = {}; const L = { hookY: 120, hook: 116, stampY: 170, chip: 44, src: [48, H - 40], fov: 46, big: 120 };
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
  M.source(c, (extra ? extra + ' · ' : '') + base, L.src[0], L.src[1], { size: 19, maxW: 1780 }); };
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
    M.text(c, 'dashed line: schematic', WIDE ? W - 60 : CX, 880, { size: 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: ease(t, d * .6, d * .75) });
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
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55); stamp(c, 'STILL TO BUILD', t, .3, CX, L.stampY, 100, RED); chip(c, 'WEST + SOUTHWEST', L.stampY + 95, ease(t, .9, 1.25), { bg: '#ffffff', color: NAVY });
    north(c); mapCredit(c); },
  L5: (c, t, d) => { const pulse = .55 + .45 * Math.sin(t * 7);
    map(c, above(lerp3(SW, [-8000, -8600, 0], ease(t, 0, d)), WIDE ? 30000 : 36000, .25), all(GAP), { gap: pulse, bnd: .55,
      labels: [{ p: TSU, s: "TSUUT'INA NATION", k: ease(t, .3, .9), size: WIDE ? 50 : 54, col: ORANGE, dy: 0 }] });
    band(c, WIDE ? 40 : 230, WIDE ? 360 : 620, .55);
    chip(c, 'THE SOUTHWEST ROUTE CROSSED', L.stampY - (WIDE ? 20 : 10), ease(t, .6, .95)); chip(c, "TSUUT'INA NATION LAND", L.stampY + (WIDE ? 60 : 80), ease(t, .8, 1.15), { bg: ORANGE, color: NAVY });
    M.text(c, 'label only · no boundary drawn', WIDE ? W - 60 : CX, 880, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: ease(t, .8, 1.3) });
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
    M.text(c, 'dashed line: schematic', WIDE ? W - 60 : CX, 880, { size: 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: ease(t, d * .5, d * .65) });
    north(c); mapCredit(c, 'Source: Government of Alberta, Calgary Ring Road'); },
  Q: (c, t, d) => { map(c, above(CITY, M.lerp(CITYH, CITYH * .92, ease(t, 0, d)), .22), all(), { bnd: .3 });
    headline(c, t, 'Has the ring road changed how you get around?', ['ring', 'road'], L.hookY, WIDE ? 100 : 112);
    mapCredit(c, null, false); },
  C: (c, t, d) => { map(c, above(CITY, CITYH * .92, .22), all(), { bnd: .3 }); c.fillStyle = 'rgba(7,13,24,.92)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Has the ring road changed how you get around? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};

return { D, map, above, CITY, CITYH, north, mapCredit, all }; })();
// ============================================================ the film ============================================================
const D_ = {}; [BOWCH, WINDCH, ROCKCH, HILLCH, REDCH, DELTACH].forEach(m => Object.keys(m).forEach(k => { if (/^\d+$/.test(k)) D_[k] = m[k]; }));
const zooArt = (c, t) => { ZOOCH.isleMap(c, ZOOCH.above(ZOOCH.ISLE_P, 2700 - 40 * Math.min(6, t), .2), t, { glow: 1, lights: 1, riverLbl: 0 }); };
const ringArt = (c, t) => { const u = ((t + 1) % 7) / 4; RINGCH.map(c, RINGCH.above(RINGCH.CITY, RINGCH.CITYH, .22), { s97: ez(u, 0, .2), s09a: ez(u, .15, .35), s09b: ez(u, .25, .5), s13: ez(u, .4, .65), s20: ez(u, .6, .75), s21: ez(u, .7, .85), s23: ez(u, .85, 1) }, { bnd: .35 }); };
const ART = [BOWCH.art, WINDCH.art, ROCKCH.art, HILLCH.art, REDCH.art, DELTACH.art, zooArt, ringArt];
const TITLES = ['WHERE THE BOW RIVER GOES', 'THE CTRAIN RUNS ON WIND', 'THE ROCK THAT CAME FROM JASPER', 'SOLDIERS MADE THESE NUMBERS', 'HOW THE RED MILE GOT ITS NAME', "CALGARY'S RIVER DELTA", 'THE ZOO ON AN ISLAND', 'THE ROAD THAT TOOK A LIFETIME'];
const CARD = { 2: 0, 7: 1, 12: 2, 17: 3, 23: 4, 28: 5, 35: 6, 43: 7 };
const CROP = [.52, .5, .68, .5, .5, .5, .5, .5], STILLT = [4.2, 4.4, 2, 2, 2, 2, 3, 4.6], STC = {};
const STILL = i => { if (!STC[i]) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = INK; x.fillRect(0, 0, W, H); window.NOLAB = true; ART[i](x, STILLT[i]); window.NOLAB = false; STC[i] = cv; } return STC[i]; };
function chapterCard(c, n, t, d) { const a = d > 4.6 ? 1 - ez(t, Math.min(3.1, d * .42) - .35, Math.min(3.1, d * .42), 'linear') : 1; if (a <= 0) return; c.save(); c.globalAlpha = a; leftShade(c, 1250, .9);
  const k = ez(t, -.05, .35, 'outBack'); c.save(); c.translate(270, 430); const s = M.lerp(1.7, 1, Math.min(1, k)); c.scale(s, s); M.text(c, String(n + 1), 0, -270, { size: 480, weight: 800, align: 'center', color: GOLD }); c.restore();
  M.kinetic(c, TITLES[n], t, 480, 285, { size: 106, maxW: 800, align: 'left', t0: .1, every: .09 }); c.restore(); }
function tiles(c, t, o = {}) { const n = o.n || 8, cols = o.cols || 4, rows = n / cols, tw = W / cols, th = H / rows; for (let i = 0; i < n; i++) { const k = ez(t, i * (o.step ?? .12), i * (o.step ?? .12) + .35, 'outCubic'); if (k <= 0) continue; const x = (i % cols) * tw, y = Math.floor(i / cols) * th, z = (th / H) * (1.06 + .02 * Math.sin(t * .6 + i)), sw = tw / z, sh = th / z, sx = CLP(W * CROP[i] - sw / 2, 0, W - sw), sy = (H - sh) / 2;
    c.save(); c.globalAlpha = k; c.beginPath(); c.rect(x, y, tw, th); c.clip(); c.drawImage(STILL(i), sx, sy, sw, sh, x, y, tw, th); c.fillStyle = `rgba(7,13,24,${o.shade ?? .35})`; c.fillRect(x, y, tw, th); if (o.num !== false) { M.text(c, String(i + 1), x + 34, y + (y ? th - (o.low ? 330 : 190) : 118), { size: 120, weight: 800, color: GOLD }); if (o.titles !== false) M.text(c, TITLES[i], x + 120, y + (y ? th - (o.low ? 316 : 176) : 132), { size: 32, weight: 800, maxW: tw - 150, lh: 1.1 }); } c.restore(); c.fillStyle = 'rgba(7,13,24,.9)'; c.fillRect(x - 2, y, 4, th); c.fillRect(x, y - 2, tw, 4); } }
const ZO = ZOOCH.D, RO = RINGCH.D;
Object.assign(D_, {
  0: (c, t, d) => { BOWCH.hook(c, t, d); if (TH) return; leftShade(c, 1080, .82); M.kinetic(c, "8 things most Calgarians don't know", t, 90, 150, { size: 132, maxW: 900, align: 'left', t0: -2, highlight: ['8'] }); chp(c, 'THIS RIVER ENDS UP IN HUDSON BAY', t, .55, 90, 715, { align: 'left', size: 46, bg: GOLD }); },
  1: (c, t, d) => { const h = d * .64, n = 7, st = h / n; if (t < h) { const i = Math.min(n - 1, Math.floor(t / st)), u = t - i * st; c.save(); const z = 1.12 - .1 * ez(u, 0, st, 'outCubic'); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2); ART[i + 1](c, STILLT[i + 1] + u); c.restore(); if (u < .12) { c.fillStyle = `rgba(255,246,224,${.7 * (1 - u / .12)})`; c.fillRect(0, 0, W, H); } leftShade(c, 520, .7); M.text(c, String(i + 2), 190, 300, { size: 420, weight: 800, align: 'center', color: GOLD }); }
      else { const u = t - h; tiles(c, u + 9, { shade: .62, titles: false }); bandT(c, 330, 760, .85); M.kinetic(c, 'Keep count: how many did you know?', u, CX, 430, { size: 104, maxW: 1400, highlight: ['count'] }); } },
  22: (c, t, d) => { tiles(c, t, { n: 4, cols: 4, step: .12, shade: .45, titles: false, num: true }); bandT(c, 420, 860, .88); M.kinetic(c, 'Halfway: how many so far?', t, CX, 590, { size: 104, maxW: 1800, t0: .3, highlight: ['halfway'] }); },
  35: (c, t, d) => { ZOOCH.isleMap(c, ZOOCH.above([M.lerp(2100, 3230, ez(t, 0, d * .8, 'outCubic')), 270], M.lerp(5200, 2700, ez(t, 0, d * .8, 'outCubic')), .18), t, { glow: 1, lights: 1, labels: 0 }); ZOOCH.north(c); ZOOCH.mapNote(c); ZOOCH.src(c, MAPCREDIT); },
  36: ZO.L1, 37: ZO.L2, 38: (c, t, d) => { const h = d * .55; t < h ? ZO.L3(c, t, h) : ZO.L4(c, t - h, d - h); }, 39: ZO.L6, 40: ZO.L7, 41: ZO.L8, 42: ZO.L10,
  43: (c, t, d) => { ringArt(c, t); RINGCH.north(c); RINGCH.mapCredit(c, null); },
  44: RO.L1, 45: RO.L2, 46: RO.L3, 47: (c, t, d) => { const h = d * .42; t < h ? RO.L4(c, t, h) : RO.L5(c, t - h, d - h); },
  48: (c, t, d) => { const h = d * .5; t < h ? RO.L6(c, t, h) : RO.L7(c, t - h, 1e4); }, 49: (c, t, d) => RO.L7(c, t + 3, (3.1) / .3), 50: RO.L8, 51: RO.L9, 52: RO.L10,
  53: (c, t, d) => { tiles(c, t, { step: .1, shade: .5, low: true }); bandT(c, 360, 700, .9); M.kinetic(c, t < d * .5 ? 'How many of these 8 did you know?' : 'Which one surprised you most?', t < d * .5 ? t - .5 : t - d * .5, CX, 470, { size: 100, maxW: 1780, highlight: ['8', 'surprised'] }); },
  54: (c, t, d) => { const k = ez(t, 0, .5); c.drawImage(STILL(7), 0, 0); c.fillStyle = `rgba(7,13,24,${.55 + .25 * k})`; c.fillRect(0, 0, W, H);
    const s = 1 + .035 * Math.sin(t * 4), tap = ez(t, 1.2, 1.35) * (1 - ez(t, 1.4, 1.6)); c.save(); c.translate(CX, 300); c.scale(s * (1 - .08 * tap), s * (1 - .08 * tap)); M.rr(c, -330, -80, 660, 160, 30); c.fillStyle = '#ff2d20'; c.fill(); M.text(c, 'SUBSCRIBE', 0, 4, { size: 92, weight: 800, align: 'center', base: 'middle', shadow: false }); c.restore();
    M.text(c, '🔔 Follow @calgaryinsight', CX, 430, { size: 52, weight: 700, align: 'center', alpha: ez(t, .5, .8) }); M.text(c, '💬 Comment below', CX, 560, { size: 78, weight: 800, align: 'center', color: GOLD, alpha: ez(t, .9, 1.2) }); M.text(c, 'More at calgaryinsight.ca', CX, 720, { size: 70, weight: 800, align: 'center', alpha: ez(t, 1.3, 1.6) });
    if (window.LOGO) { c.globalAlpha = ez(t, 1.3, 1.6); c.drawImage(window.LOGO, CX - 50, 850, 100, 100); c.globalAlpha = 1; } },
});
const LINES = ["The river through Calgary ends up in Hudson Bay.", "That's the first of eight things most Calgarians don't know about their city, and the land around it. Keep count of how many you already knew.", "Number one. Where the Bow River goes. It begins in Banff National Park, fed by the Bow Glacier.", "It runs past Lake Louise and Banff, then through Calgary.", "Downstream, it meets the Oldman River, and together they form the South Saskatchewan. That river alone is almost fourteen hundred kilometres long.", "From there, the water crosses Saskatchewan and Manitoba to Lake Winnipeg.", "Then the Nelson River carries it the rest of the way, to Hudson Bay.", "Number two. Calgary's CTrain runs on the wind.", "It started in two thousand one, with a project called Ride the Wind. Twelve new wind turbines went up in southern Alberta.", "The trains aren't wired to the turbines. They run on the regular power grid, and enough wind power is bought to match what they use.", "Calgary Transit says it's the only light rail system in North America powered by wind.", "And it moves a lot of people. In twenty eighteen, riders took more than ninety-one million trips on the CTrain.", "Number three. This giant rock, near Okotoks, came all the way from Jasper.", "It's called Big Rock. It's about the size of a three-storey apartment building, and it weighs about sixteen thousand five hundred tonnes.", "In the last ice age, a rockslide dropped it onto a glacier.", "By one estimate, the ice carried it nearly four hundred kilometres, then left it on the prairie.", "Its name in Blackfoot comes from the word for rock. So does the name of the town next door, Okotoks.", "Number four. The giant white numbers on a hill in southwest Calgary were made by soldiers.", "During the First World War, they trained nearby at Sarcee Camp, on land that had been part of the Tsuut'ina Nation's reserve.", "More than forty-five thousand Canadians trained there before going overseas.", "Soldiers hauled thousands of stones up the hill in sacks, and spelled out the numbers of their battalions.", "Today, one original number and several recreated ones mark the hill, in Battalion Park.", "That's four. How many have you known so far?", "Number five. Hockey fans gave a Calgary street a new nickname.", "In two thousand four, the Flames knocked the Vancouver Canucks out of the playoffs, and fans poured onto Seventeenth Avenue Southwest.", "The crowds grew to tens of thousands. A sea of red jerseys. The street became the Red Mile.", "The Flames lost the Stanley Cup Final in the seventh game. But the name stuck.", "Fans came back to the Red Mile in two thousand six, and again in twenty twenty-two.", "Number six. Calgary has a river delta.", "It's called the Weaselhead, and it's where the Elbow River runs into the Glenmore Reservoir.", "It started to take shape in nineteen thirty-three, when the Glenmore Dam was created.", "The river slows down as it reaches the reservoir, and drops its sand and gravel. That makes sandbars, channels and marsh.", "The City calls it the only delta in Calgary. It's also the best place in the City's parks to see a black bear.", "Its name likely comes from a Tsuut'ina chief, Weaselhead.", "And it comes with a warning. The military trained here until nineteen ninety-eight, and the twenty thirteen flood uncovered old explosives. If you ever see one, don't touch it. Leave right away, and call nine one one.", "Number seven. Calgary's zoo is on an island, in the Bow River.", "In eighteen ninety, the Town of Calgary leased three river islands from the federal government, and named the lower one for Saint George.", "A ferry was set up to reach them. The river swept it away, twice.", "In nineteen seventeen, two deer were caged on the island. It was the start of an animal park, and in nineteen twenty-nine, it became the Calgary Zoo.", "But an island comes with a risk. In June twenty thirteen, the river flooded, and staff moved more than a hundred animals in about ten hours.", "In low-lying areas, the water reached four metres. A young hippo named Lobi got out of his enclosure and roamed the building.", "The flood did about fifty million dollars in damage. The zoo fully reopened five months later.", "On winter nights, the island glows. This season, Zoolights is celebrating its thirtieth anniversary, with more than a million lights.", "Number eight. The ring road around Calgary took a lifetime to complete.", "The idea goes back to nineteen fifty-two, when the city first pictured a bypass west of the Glenmore Reservoir.", "But the first stretch of Stoney Trail only opened in nineteen ninety-seven, in the northwest.", "The northwest and northeast sections were open by two thousand nine. The southeast followed in two thousand thirteen.", "That left the west and the southwest. The southwest route crossed land of the Tsuut'ina Nation.", "In two thousand nine, Nation members voted a deal down. In two thousand thirteen, they voted yes.", "The Nation transferred land for the road, in exchange for new land and two hundred and seventy-five million dollars from the province.", "Part of the new road is named Tsuut'ina Trail. It opened in twenty twenty, and the rest of the southwest a year later.", "The last piece, in the west, opened on December nineteenth, twenty twenty-three.", "A hundred and one kilometres of freeway, all the way around the city.", "So, how many of these eight did you already know? And which one surprised you most? Drop your thoughts below.", "Subscribe to Calgary Insight for more stories like these. And for more Calgary stories, studies and analysis, visit calgary insight dot c a."];
const VD = PARAM.vd ? PARAM.vd.split(',').map(Number) : [2.511, 7.721, 6.712, 3.227, 8.964, 4.309, 3.85, 3.364, 7.355, 7.721, 5.213, 6.69, 5.194, 7.893, 3.651, 5.617, 5.808, 5.83, 7.471, 4.446, 5.842, 5.549, 2.977, 4.099, 8.113, 6.021, 4.876, 5.101, 2.981, 5.084, 4.796, 7.601, 6.354, 3.274, 13.62, 4.083, 8.01, 4.029, 9.189, 8.827, 7.441, 5.664, 8.026, 4.503, 6.761, 5.13, 6.954, 5.318, 6.244, 7.935, 6.902, 4.654, 3.919, 6.742, 9.337] || LINES.map(l => l.split(' ').length / 2.75 + .35);
const NL = LINES.length, CHS = Object.keys(CARD).map(Number);
const GAP = i => i === 0 ? .35 : CHS.includes(i + 1) || i === 52 ? 1.25 : i === 21 ? .9 : .5;
const S = M.script(LINES.map((text, i) => ({ text, dur: VD[i], gapAfter: i === NL - 1 ? 3.2 : GAP(i) })), { lead: .3 }), sc = S.scenes;
const chapterOf = i => { let n = -1; CHS.forEach((l, k) => { if (i >= l) n = k; }); return i >= 53 ? -1 : n; };
const KINDS = ['dissolve', 'push', 'dissolve', 'wipe', 'dissolve', 'push'];
const TRN = i => i === NL - 1 ? undefined : CHS.includes(i + 1) ? { kind: ['zoom', 'whip'][CHS.indexOf(i + 1) % 2], dur: .5 } : i === 0 ? { kind: 'flash', dur: .25 } : i === 48 ? { kind: 'cut', dur: 0 } : { kind: KINDS[i % KINDS.length], dur: .4 };
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = []; ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 11 && rest >= 3) { out.push(cur.join(' ')); cur = []; } }); if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.length, 0); let acc = 0; for (const ch of cs) { acc += ch.length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => sc.map(s => ({ start: s.start, end: s.start + s.speech, text: s.caption, chunks: chunks(s.caption) }));
function thumb(c) { BOWCH.hook(c, 5, 3); c.save(); c.translate(430, 250); c.scale(1, .52); const g = c.createRadialGradient(0, 0, 200, 0, 0, 1080); g.addColorStop(0, 'rgba(7,13,24,.94)'); g.addColorStop(.6, 'rgba(7,13,24,.78)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(-1200, -1200, 2800, 2600); c.restore();
  M.text(c, 'IT ENDS UP', 80, 70, { size: 190, weight: 900 }); M.text(c, 'WHERE?', 72, 260, { size: 300, weight: 900, color: GOLD });
  c.save(); c.translate(1570, 900); c.rotate(-.05); M.rr(c, -290, -125, 580, 250, 38); c.fillStyle = '#e2231a'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(); M.text(c, '8 FACTS', 0, 8, { size: 138, weight: 900, align: 'center', base: 'middle', shadow: false }); c.restore();
  if (window.LOGO) c.drawImage(window.LOGO, 60, H - 160, 110, 110); }
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { grain: .03, vignette: .35 }, scenes: TH ? [{ dur: 1, draw: c => thumb(c) }] : LINES.map((_, i) => ({ dur: sc[i].sceneDur, trans: TRN(i), draw: (c, t) => { const d = sc[i].sceneDur; D_[i](c, t, d); if (i in CARD) chapterCard(c, CARD[i], t, d); } })),
  overlay: (c, t, info) => { if (TH) return; const i = info.index; if (t > 3.4 && i < NL - 1 && i !== 1) M.header(c, window.LOGO, W, H);
    const n = chapterOf(i); if (n >= 0 && i !== 22) M.chip(c, `${n + 1}/8 · HOW MANY DID YOU KNOW?`, W - 40, 38, { align: 'right', size: 27, bg: '#081428', bgAlpha: .82, color: '#ffe3a1', outline: GOLD });
    if (i < NL - 1) M.caption(c, capAt(t), W, H, { bottom: 62 }); const mid = sc[24].sceneStart + 1; M.followPill(c, M.seg(t, mid, mid + 2.4, 'linear'), W, H); } }); };
const CUESFN = () => { const q = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: .55, sfx: 'pop', gain: -12 }, { t: .3, sfx: 'riser', gain: -20, dur: 1.6 }], at = (i, f, sfx, gain, o = {}) => q.push(Object.assign({ t: sc[i].sceneStart + (f < 1 && f > 0 ? f * sc[i].sceneDur : f === 1 ? .12 : 0), sfx, gain }, o));
  LINES.forEach((_, i) => { if (!i) return; const k = TRN(i - 1).kind; if (k === 'cut') return; q.push({ t: sc[i].sceneStart - .2, sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -18 : -12 }); if (i in CARD) { at(i, 1, 'impact', -8); at(i, 1, 'swell', -20, { dur: 2 }); } });
  for (let k = 0; k < 7; k++) q.push({ t: sc[1].sceneStart + k * sc[1].sceneDur * .64 / 7, sfx: 'shutter', gain: -13 }); at(1, .66, 'stamp', -10);
  const C = { 3: [[.25, 'ping', -16], [.5, 'ping', -14]], 4: [[.34, 'stamp', -9], [.58, 'ticks', -17, { dur: 1.6 }], [.84, 'impact', -12]], 5: [[.6, 'swell', -18, { dur: 1.6 }]], 6: [[.62, 'stamp', -8]], 8: [[.04, 'pop', -13], [.29, 'stamp', -8], [.54, 'ticks', -18, { dur: 2 }], [.9, 'impact', -12]], 9: [[.03, 'pop', -13], [.17, 'thud', -10], [.84, 'pop', -11]], 10: [[.45, 'stamp', -8]], 11: [[.36, 'ticks', -17, { dur: 1.8 }], [.74, 'impact', -11]], 13: [[.01, 'stamp', -8], [.62, 'ticks', -17, { dur: 1.3 }], [.85, 'impact', -11]], 14: [[.02, 'pop', -13], [.5, 'boom', -8]], 15: [[.05, 'ticks', -18, { dur: 2 }], [.55, 'impact', -13], [.75, 'pop', -12]], 16: [[.05, 'thud', -12], [.42, 'stamp', -9]], 18: [[.02, 'pop', -13], [.34, 'ping', -13], [.55, 'pop', -13]], 19: [[.02, 'ticks', -17, { dur: 2 }], [.5, 'impact', -11]], 20: [[.02, 'pop', -13], [.3, 'pop', -13], [.1, 'ticks', -20, { dur: 4 }], [.68, 'stamp', -8]], 21: [[.32, 'stamp', -8], [.75, 'pop', -12]], 22: [[.15, 'stamp', -9]], 24: [[.22, 'pop', -12], [.4, 'crowd_murmur', -17, { dur: 4.5 }]], 25: [[.12, 'stamp', -8], [.01, 'crowd_murmur', -14, { dur: 6 }], [.72, 'impact', -9]], 26: [[.02, 'pop', -13], [.07, 'pop', -13], [.12, 'pop', -13], [.17, 'thud', -11], [.36, 'stamp', -8], [.65, 'stamp', -8]], 27: [[.42, 'stamp', -9], [.74, 'stamp', -9], [.01, 'crowd_murmur', -18, { dur: 5 }]], 29: [[.15, 'swell', -20, { dur: 3 }]], 30: [[.3, 'stamp', -8], [.6, 'pop', -12]], 31: [[.3, 'pop', -13], [.62, 'pop', -13], [.72, 'pop', -13], [.82, 'pop', -13], [.02, 'rain', -24, { dur: 6 }]], 32: [[.05, 'stamp', -9], [.67, 'stamp', -9]], 33: [[.4, 'stamp', -9]], 34: [[.1, 'riser', -20, { dur: 2 }], [.32, 'thud', -10], [.58, 'impact', -9]], 36: [[.02, 'stamp', -9], [.2, 'pop', -13], [.4, 'pop', -13], [.7, 'pop', -13]], 37: [[.5, 'whoosh', -12], [.52, 'thud', -12], [.9, 'thud', -12]], 38: [[.02, 'stamp', -9], [.3, 'pop', -13], [.56, 'stamp', -9], [.82, 'pop', -12]], 39: [[.02, 'stamp', -9], [.02, 'rain', -17, { dur: 6 }], [.4, 'ticks', -17, { dur: 2 }], [.65, 'impact', -12]], 40: [[.03, 'rain', -17, { dur: 4 }], [.45, 'impact', -12], [.55, 'pop', -12]], 41: [[.04, 'ticks', -17, { dur: 1.6 }], [.4, 'impact', -11], [.95, 'ping', -13]], 42: [[.1, 'swell', -17, { dur: 4 }], [.3, 'pop', -13], [.55, 'ticks', -17, { dur: 2 }], [.85, 'impact', -13]], 44: [[.3, 'stamp', -9], [.45, 'pop', -13]], 45: [[.35, 'stamp', -9], [.3, 'riser', -20, { dur: 2 }]], 46: [[.06, 'stamp', -9], [.5, 'stamp', -9]], 47: [[.04, 'stamp', -8], [.5, 'pop', -13]], 48: [[.02, 'stamp', -9], [.08, 'thud', -9], [.52, 'stamp', -9], [.57, 'stamp', -8]], 49: [[.05, 'pop', -13], [.12, 'pop', -13], [.2, 'pop', -13]], 50: [[.06, 'stamp', -9], [.55, 'stamp', -9]], 51: [[.05, 'riser', -18, { dur: 2.5 }], [.6, 'impact', -8], [.62, 'ping', -13]], 52: [[.04, 'ticks', -17, { dur: 1.4 }], [.3, 'impact', -11]], 53: [[.06, 'stamp', -10], [.5, 'stamp', -10]], 54: [[.08, 'pop', -12], [.12, 'click', -8], [.13, 'ping', -11]] };
  Object.entries(C).forEach(([i, a]) => a.forEach(x => at(+i, ...x))); return q.filter(x => x.t >= 0).sort((a, b) => a.t - b.t); };
window.TOTAL = () => S.total;
