/* 2026-12-19 FLAGSHIP: "This bridge wasn't allowed to stand in the river" (Peace Bridge) · Calgary Insight ORIGINS.
 * Lead identity Storyteller (night, stylised 3D of the real Bow, downtown and bridge footprint: OpenStreetMap way/1313657677).
 * Borrowed: Civic Analyst (river cross-section, attributed chips, 7-6 vote lights); Data Explainer (stamps, counters).
 * The spirals, supports, fish, helicopter, flight line, moving tube and people lights are drawings, labelled "schematic".
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide (or format=wide).
 * Every figure and label maps to the audited claims table in packages/2026-12-19-FLAGSHIP-peace-bridge.md. */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 112, stampY: 170, chip: 44, src: [48, H - 40], fov: 44 }
               : { hookY: 320, hook: 124, stampY: 380, chip: 50, src: [60, 1484], fov: 60 };
// measured Kokoro line durations, index = line number in probe/tts_lines.json: 0-9 = L0-L9, 10 = Q, 11 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [5, 8, 7.5, 5.2, 5.2, 7.2, 9.5, 12, 4.8, 5, 3.4, 2.6];
const LINES = {
 L0: "This bridge wasn't allowed to stand in the river. Or rise too high above it.",
 L1: "Calgary's Peace Bridge crosses the Bow between downtown and Sunnyside. It runs a hundred and twenty-six metres, with nothing holding it up in the middle.",
 L2: "That's because supports in the water were ruled out, for environmental and safety reasons. This stretch of the Bow is sensitive trout habitat.",
 L3: 'Now look up. When it was designed, a helicopter flight path ran right over this spot.',
 L4: "So it had to fit in a narrow gap: above the river's flood level, and below the flight path.",
 L5: 'The answer was a see-through red steel tube. Two spirals wrap around each other, and the whole frame works as one long truss.',
 L6: 'Its steel pieces were made in Spain, and welded together on the south bank. Then, in late November of twenty eleven, about eight hundred and fifty tonnes of steel were moved across the Bow.',
 L7: 'Calgary argued about it for years. Council approved it by a single vote. Critics attacked the cost, and the lack of a design competition. Some in the arts community were excited to get a bridge by a world-famous architect.',
 L8: 'It finally opened in March of twenty twelve, more than a year later than planned.',
 L9: 'The City says up to nine thousand people a day use it in summer.',
 Q: "Is the Peace Bridge Calgary's best-looking bridge?",
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 10, C: 11 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','Q','C'], short: ['L0','L1','L2','L3','L4','L5','L6','L7','L9','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', PALE = '#f6dfa0', RED = '#e0342b', RIVER = '#2f6ea8', ICE = '#7fc4ff';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#1a2b3f', park: '#1d3a34', water: '#24507a', building: '#43556f', road: '#2b3b52', motorway: '#3a4a62', community: '#ffffff' };
const NB = [-531, 1063.1], SB = [-450.2, 974.4];                      // the two ends of the OSM bridge footprint (north, south)
const MID = [(NB[0] + SB[0]) / 2, (NB[1] + SB[1]) / 2], LEN = Math.hypot(SB[0] - NB[0], SB[1] - NB[1]);
const U = [(SB[0] - NB[0]) / LEN, (SB[1] - NB[1]) / LEN], N = [-U[1], U[0]];   // U: north bank -> south bank; N: downstream (north-east)
const at = (a, b, z = 0) => [MID[0] + U[0] * a + N[0] * b, MID[1] + U[1] * a + N[1] * b, z];  // local: a along the bridge, b downstream
const Z0 = 5, TH = 6, TW = 4;                                        // drawn tube: bottom height, height, half width (schematic)

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const lp = M.lerp, l3 = (a, b, k) => a.map((v, i) => lp(v, b[i], k));
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s, up = 0) => M.source(c, s, L.src[0], L.src[1] - up, { size: 20, maxW: WIDE ? 1300 : 860 });
const mapCredit = (c, extra) => { M.source(c, MAPC, L.src[0], L.src[1] - (extra ? (WIDE ? 34 : 42) : 0), { size: 19, maxW: WIDE ? 1300 : 860 }); if (extra) src(c, extra); };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 92 : 112);
  c.save(); c.translate(x, y); c.rotate(-.03); const s2 = lp(1.8, 1, k); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.88)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip + 2, alpha: Math.min(1, k) }, o)); };
const SCHEM = (c, k, s = 'schematic') => M.text(c, s, WIDE ? W - 48 : CX, WIDE ? H - 46 : 1530, { size: WIDE ? 24 : 28, weight: 600, align: WIDE ? 'right' : 'center', color: PALE, alpha: k });
function headline(c, t, txt, hl, y = L.hookY, size = L.hook) { band(c, WIDE ? 10 : 190, WIDE ? 380 : 840, .6);
  M.kinetic(c, txt, THUMB ? 9 : t, CX, y, { size, maxW: WIDE ? 1600 : 860, t0: -0.12, every: .1, highlight: hl }); }

// ---------- the world: the real Bow at the bridge, downtown behind ----------
const BOW = () => { const p = M.geo.riverPath('Bow River', MID, 5000).map(q => [q[0], q[1]]); let k = 0, best = 1e9;
  for (let i = 0; i < p.length - 1; i++) { const dx = p[i + 1][0] - p[i][0], dy = p[i + 1][1] - p[i][1], u = M.clamp(((MID[0] - p[i][0]) * dx + (MID[1] - p[i][1]) * dy) / (dx * dx + dy * dy)); const d = Math.hypot(p[i][0] + u * dx - MID[0], p[i][1] + u * dy - MID[1]); if (d < best) { best = d; k = i; } }
  p.splice(k + 1, 0, [MID[0], MID[1]]); return p; };
let _bow = null;
function world(c, cm, o = {}) {
  const w = M.world({ sky: 'night', fog: { near: 900, far: 9000, max: .55, color: '#14213a' } });
  M.geo.addBase(w, { buildings: o.buildings !== false, only: b => { const f = b.fp[0], d = Math.hypot(f[0] - MID[0], f[1] - MID[1]); if (d < 95 || d > 2300) return false; _bow = _bow || BOW(); for (let i = 0; i < _bow.length - 1; i++) { const a = _bow[i], b = _bow[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], u = M.clamp(((f[0] - a[0]) * dx + (f[1] - a[1]) * dy) / (dx * dx + dy * dy)); if (Math.hypot(a[0] + u * dx - f[0], a[1] + u * dy - f[1]) < 72) return false; } return true; }, colors: COLS, rivers: false, roads: true, lrt: false, windows: '#ffd58a', windowAlpha: .85 });
  _bow = _bow || BOW(); const strip = hw => { const n = _bow.length, nm = i => { const a = _bow[Math.max(0, i - 1)], b = _bow[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }; const A = _bow.map((q, i) => { const m = nm(i); return [q[0] + m[0] * hw, q[1] + m[1] * hw]; }), B = _bow.map((q, i) => { const m = nm(i); return [q[0] - m[0] * hw, q[1] - m[1] * hw]; }).reverse(); return A.concat(B); };
  w.area(strip(60), { fill: '#37506a', order: 1 }); w.area(strip(52), { fill: RIVER, order: 2 });
  const t = o.t || 0; // ripples: short light dashes drifting downstream
  const rnd = M.rng(9); for (let i = 0; i < 46; i++) { const a = (rnd() - .5) * 88, b = ((rnd() * 420 + t * (7 + rnd() * 5)) % 420) - 210, ln = 5 + rnd() * 9; w.line([at(a, b, 0), at(a, b + ln, 0)], { wm: .5, color: '#9fd0ff', alpha: .35, order: 3, minPx: 1 }); }
  if (o.reflect !== 0) { const off = o.off || 0; for (const [ww, al] of [[24, .035], [20, .045], [16, .055], [12, .065], [8, .075], [4, .09]]) w.area([at(-46 + off, -ww), at(46, -ww), at(46, ww), at(-46 + off, ww)].map(q => [q[0], q[1]]), { fill: RED, alpha: al * (o.reflect ?? 1), order: 4 }); }
  [[-63, 8], [63, 8]].forEach(([a, b]) => w.box([at(a - 7, -b), at(a + 7, -b), at(a + 7, b), at(a - 7, b)].map(q => [q[0], q[1]]), Z0 + .6, { color: '#5b6675', roof: '#76828f' }));
  if (o.extra) o.extra(w);
  w.render(c, cm); return w; }

/** the bridge: o = {s1, s2 (0-1 spirals drawn on), k1, k2 (0-1 colour toward red), off (metres toward the south bank), people, deck, t} */
function bridge(c, cm, o = {}) {
  const off = o.off || 0, s1 = o.s1 ?? 1, s2 = o.s2 ?? 1, segs = [], TURNS = 8, HL = LEN / 2 + 2, zc = Z0 + TH / 2;
  const P = (u, th) => at(lp(-HL, HL, u) + off, Math.cos(th) * TW, zc + Math.sin(th) * TH / 2);
  const col = k => M.blend(k.from || RED, RED, k.k ?? 1);
  const add = (a, b, r, color, al = 1) => { const ca = cm.toCam(a), cb = cm.toCam(b); if (ca[2] < 1.2 || cb[2] < 1.2) return; const pa = cm.proj(ca), pb = cm.proj(cb), d = (ca[2] + cb[2]) / 2; segs.push({ pa, pb, d, w: Math.max(1.1, r * 2 * cm.focal / d), color, al }); };
  const n = TURNS * 22;
  [[1, s1, { from: GOLD, k: o.k1 ?? 1 }, 0], [-1, s2, { from: '#ffffff', k: o.k2 ?? 1 }, Math.PI]].forEach(([dir, upto, k, ph]) => { const cc = col(k); for (let i = 0; i < n * upto; i++) add(P(i / n, ph + dir * i / n * TURNS * 2 * Math.PI), P((i + 1) / n, ph + dir * (i + 1) / n * TURNS * 2 * Math.PI), .3, cc); });
  const ch = o.chords ?? Math.min(s1, s2); if (ch > 0) [Math.PI / 2, -Math.PI / 2, -.42, Math.PI + .42].forEach((th, j) => { for (let i = 0; i < 40; i++) add(P(i / 40, th), P((i + 1) / 40, th), j < 2 ? .24 : .34, '#b8261f', ch); });
  // deck (lit from inside) as quads, behind the near strands
  const dk = o.deck ?? 1, dz = Z0 + .9; if (dk > 0) for (let i = 0; i < 40; i++) { const a0 = lp(-HL, HL, i / 40) + off, a1 = lp(-HL, HL, (i + 1) / 40) + off; const q = [at(a0, -3.2, dz), at(a1, -3.2, dz), at(a1, 3.2, dz), at(a0, 3.2, dz)].map(cm.toCam); if (q.some(v => v[2] < 1.2)) continue; segs.push({ quad: q.map(cm.proj), d: q.reduce((m, v) => m + v[2], 0) / 4 + 1.5, al: dk }); }
  if (o.people) { const rnd = M.rng(21); for (let i = 0; i < 46; i++) { const dir = i % 2 ? 1 : -1, lane = dir * (.8 + rnd() * 1.7), sp = i % 5 === 0 ? 7 : 2.6 + rnd(); const a = ((((rnd() * 2 * HL + dir * sp * (o.t || 0)) % (2 * HL)) + 2 * HL) % (2 * HL)) - HL; const base = cm.toCam(at(a, lane, dz)), top = cm.toCam(at(a, lane, dz + 1.75)); if (base[2] < 1.2 || top[2] < 1.2) continue; segs.push({ person: [cm.proj(base), cm.proj(top)], d: base[2], w: Math.max(2.4, .55 * cm.focal / base[2]), al: M.clamp(o.people * 1.5 - i / 46 * .5) }); } }
  segs.sort((a, b) => b.d - a.d);
  c.save(); c.lineCap = 'round'; c.globalCompositeOperation = 'lighter'; for (const s of segs) if (s.pa && s.al > .5) { c.globalAlpha = .035; c.strokeStyle = RED; c.lineWidth = s.w * 5 + 6; c.beginPath(); c.moveTo(...s.pa); c.lineTo(...s.pb); c.stroke(); } c.restore();
  c.save(); c.lineCap = 'round';
  for (const s of segs) { c.globalAlpha = s.al;
    if (s.quad) { c.fillStyle = '#ffdca0'; c.strokeStyle = '#ffdca0'; c.lineWidth = 1; c.beginPath(); s.quad.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); c.stroke(); continue; }
    if (s.person) { c.strokeStyle = '#0d1726'; c.lineWidth = s.w; c.beginPath(); c.moveTo(...s.person[0]); c.lineTo(...s.person[1]); c.stroke(); continue; }
    c.strokeStyle = M.css(M.shade(s.color, .55)); c.lineWidth = s.w; c.beginPath(); c.moveTo(...s.pa); c.lineTo(...s.pb); c.stroke();
    c.strokeStyle = M.css(s.color); c.lineWidth = s.w * .64; c.beginPath(); c.moveTo(s.pa[0], s.pa[1] - s.w * .1); c.lineTo(s.pb[0], s.pb[1] - s.w * .1); c.stroke(); }
  c.restore(); }
const view = (a, b, h, la = 0, lb = 0, lz = 8, o = {}) => cam(Object.assign({ pos: at(a, b, h), look: at(la, lb, lz) }, o));
const arc = (deg, r, h, lz = 8, o = {}) => { const A = deg * Math.PI / 180; return view(Math.cos(A) * r, Math.sin(A) * r, h, o.la || 0, o.lb || 0, lz, o); };  // deg: 0 = from the south bank, 180 = from the north bank, 270 = from upstream

function heli(c, x, y, s, t, dir = 1) { c.save(); c.translate(x, y + Math.sin(t * 3) * s * .04); c.scale(dir * s, s); c.rotate(.07); // side view, unit = body length ~1
  c.fillStyle = '#f3f6fb'; c.beginPath(); c.ellipse(0, 0, .42, .24, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-.3, -.1); c.lineTo(-1.15, -.12); c.lineTo(-1.15, -.04); c.lineTo(-.3, .12); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-1.02, -.1); c.lineTo(-1.24, -.36); c.lineTo(-1.12, -.36); c.lineTo(-.92, -.1); c.closePath(); c.fill(); c.fillStyle = ORANGE; c.fillRect(-.95, -.11, .55, .05);
  c.fillStyle = '#27507c'; c.beginPath(); c.ellipse(.2, -.04, .2, .15, 0, 0, 7); c.fill();
  c.strokeStyle = '#cfd8e6'; c.lineWidth = .035; c.lineCap = 'round'; c.beginPath(); c.moveTo(-.32, .36); c.lineTo(.36, .36); c.moveTo(-.16, .2); c.lineTo(-.18, .36); c.moveTo(.16, .2); c.lineTo(.18, .36); c.moveTo(0, -.22); c.lineTo(0, -.36); c.stroke();
  const rw = 1.1 * (.55 + .45 * Math.abs(Math.cos(t * 23))); c.strokeStyle = 'rgba(230,238,250,.95)'; c.lineWidth = .045; c.beginPath(); c.moveTo(-rw, -.37); c.lineTo(rw, -.37); c.stroke(); c.fillStyle = 'rgba(230,238,250,.16)'; c.beginPath(); c.ellipse(0, -.37, 1.1, .07, 0, 0, 7); c.fill(); c.restore(); }

// ---------- river cross-section (full frame): left = Sunnyside (north bank), right = downtown (south bank) ----------
const X = WIDE ? { x0: 330, x1: 1590, water: 730, bed: 900, flood: 655, sky: 395, bt: 455, bb: 610 } : { x0: 120, x1: 930, water: 1075, bed: 1250, flood: 1005, sky: 700, bt: 775, bb: 950 };
function section(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, X.water); g.addColorStop(0, '#0a1730'); g.addColorStop(1, '#27466e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); const z = o.zoom || 1; c.translate(W / 2, X.water - 60); c.scale(z, z); c.translate(-W / 2, -(X.water - 60));
  const rnd = M.rng(4); c.fillStyle = '#12233d'; for (let i = 0; i < 26; i++) { const bw = WIDE ? 60 : 44, bx = X.x1 - 40 + i * bw * .8 - (i > 12 ? 900 : 0); if (bx < X.x1 - 60) continue; const bh = 90 + rnd() * (WIDE ? 260 : 330); c.fillRect(bx, X.water - 60 - bh, bw * .7, bh + 60); } // downtown side
  for (let i = 0; i < 9; i++) { const bw = 70; c.fillRect(-60 + i * 48, X.water - 60 - 50 - rnd() * 50, 40, 120); if (-60 + i * 48 > X.x0 - 90) break; }                                                                                   // Sunnyside houses
  const wg = c.createLinearGradient(0, X.water, 0, X.bed + 60); wg.addColorStop(0, '#2f7fbe'); wg.addColorStop(1, '#12395f'); c.fillStyle = wg; c.beginPath(); c.moveTo(X.x0 - 60, X.water);
  for (let x = X.x0 - 60; x <= X.x1 + 60; x += 12) c.lineTo(x, X.water + Math.sin(x * .03 + t * 2.4) * 5 + Math.sin(x * .011 - t * 1.3) * 4); c.lineTo(X.x1 + 60, X.bed + 80); c.lineTo(X.x0 - 60, X.bed + 80); c.closePath(); c.fill();
  if (o.fish) trout(c, t, o.fish);
  if (o.piers > 0) [.34, .66].forEach((f, i) => { const px = lp(X.x0, X.x1, f), k = M.clamp(o.piers * 1.4 - i * .3), y1 = X.bed + 30, y0 = lp(y1, X.bb, M.ease.outCubic(k)), w2 = WIDE ? 34 : 30, a = 1 - (o.gone || 0); c.save(); c.globalAlpha = a; c.fillStyle = '#9aa6b4'; c.fillRect(px - w2, y0, w2 * 2, y1 - y0); c.fillStyle = '#7b8796'; c.fillRect(px + w2 * .3, y0, w2 * .7, y1 - y0); c.restore();
    const kx = M.clamp((o.cross || 0) * 1.5 - i * .4); if (kx > 0) { const cy = (X.bb + X.water) / 2 + 60, r = WIDE ? 78 : 84; c.save(); c.globalAlpha = a; c.lineCap = 'round'; c.strokeStyle = '#ff4b3e'; c.lineWidth = 22; const k1 = M.clamp(kx * 2), k2 = M.clamp(kx * 2 - 1); c.beginPath(); c.moveTo(px - r, cy - r); c.lineTo(px - r + 2 * r * k1, cy - r + 2 * r * k1); c.stroke(); if (k2 > 0) { c.beginPath(); c.moveTo(px + r, cy - r); c.lineTo(px + r - 2 * r * k2, cy - r + 2 * r * k2); c.stroke(); } c.restore(); } });
  // bed and banks
  c.fillStyle = '#4b3b2b'; c.beginPath(); c.moveTo(-200, X.water - 60); c.lineTo(X.x0 - 10, X.water - 60); c.bezierCurveTo(X.x0 + 40, X.water + 30, X.x0 + 60, X.bed, X.x0 + 150, X.bed + 8); c.lineTo(X.x1 - 150, X.bed + 8); c.bezierCurveTo(X.x1 - 60, X.bed, X.x1 - 40, X.water + 30, X.x1 + 10, X.water - 60); c.lineTo(W + 200, X.water - 60); c.lineTo(W + 200, H + 300); c.lineTo(-200, H + 300); c.closePath(); c.fill();
  c.fillStyle = '#2f6b48'; c.fillRect(-200, X.water - 74, X.x0 + 192, 18); c.fillRect(X.x1 + 8, X.water - 74, W + 200 - X.x1, 18);
  const rr = M.rng(8); c.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 90; i++) { c.beginPath(); c.ellipse(rr() * W, X.bed + 40 + rr() * (H - X.bed), 8 + rr() * 20, 5 + rr() * 9, 0, 0, 7); c.fill(); }
  if (o.gap > 0) { const h = (X.flood - X.sky) * o.gap, my = (X.flood + X.sky) / 2; c.save(); c.globalAlpha = .34 + .1 * Math.sin(t * 5); c.fillStyle = GOLD; c.fillRect(-200, my - h / 2, W + 400, h); c.restore(); }
  if (o.flood > 0) { c.save(); c.strokeStyle = ICE; c.lineWidth = 9; c.beginPath(); c.moveTo(-200, X.flood); c.lineTo(lp(-200, W + 200, o.flood), X.flood); c.stroke(); c.restore(); }
  if (o.path > 0) { c.save(); c.strokeStyle = ORANGE; c.lineWidth = 9; c.setLineDash([34, 22]); c.lineDashOffset = -t * 60; c.beginPath(); c.moveTo(-200, X.sky); c.lineTo(lp(-200, W + 200, o.path), X.sky); c.stroke(); c.restore(); }
  if (o.tube != null) tube2d(c, lp(W + 80, X.x0 - 30, o.tube), X.x1 - X.x0 + 60, o.ghost ? .35 : 1);
  c.restore(); }
function tube2d(c, x, len, a) { const top = X.bt, bot = X.bb, my = (top + bot) / 2, r = (bot - top) / 2 - 8; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,220,160,.85)'; c.fillRect(x, bot - 34, len, 12); c.lineCap = 'round';
  for (const ph of [0, Math.PI]) { c.strokeStyle = '#8f1f19'; c.lineWidth = 17; line(ph); c.strokeStyle = RED; c.lineWidth = 11; line(ph); } c.strokeStyle = '#b8261f'; c.lineWidth = 10; [top + 8, bot - 8].forEach(y => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y); c.stroke(); }); c.restore();
  function line(ph) { c.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200, y = my + r * Math.sin(ph + u * 8 * 2 * Math.PI); i ? c.lineTo(x + len * u, y) : c.moveTo(x, y); } c.stroke(); } }
function trout(c, t, a) { const rnd = M.rng(3); c.save(); c.globalAlpha = a; for (let i = 0; i < 6; i++) { const sp = 50 + rnd() * 45, x = X.x0 + 60 + ((rnd() * 900 + t * sp) % (X.x1 - X.x0 - 120)), y = lp(X.water + 48, X.bed - 22, rnd()), s = WIDE ? 46 + rnd() * 18 : 40 + rnd() * 16, wg = Math.sin(t * 9 + i) * .22;
    c.save(); c.translate(x, y); c.fillStyle = '#e7c58c'; c.beginPath(); c.ellipse(0, 0, s, s * .27, 0, 0, 7); c.fill(); c.save(); c.translate(-s * .92, 0); c.rotate(wg); c.beginPath(); c.moveTo(0, 0); c.lineTo(-s * .45, -s * .28); c.lineTo(-s * .34, 0); c.lineTo(-s * .45, s * .28); c.closePath(); c.fill(); c.restore();
    c.beginPath(); c.moveTo(-s * .1, -s * .2); c.lineTo(-s * .25, -s * .46); c.lineTo(s * .22, -s * .22); c.closePath(); c.fill(); c.fillStyle = 'rgba(226,96,80,.55)'; c.fillRect(-s * .7, -s * .04, s * 1.3, s * .08); c.fillStyle = '#3a2c1c'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(-s * .5 + k * s * .22, -s * .12, s * .035, 0, 7); c.fill(); } c.beginPath(); c.arc(s * .72, -s * .05, s * .05, 0, 7); c.fill(); c.restore(); } c.restore(); }
const bankTags = (c, k) => { const y = WIDE ? X.water + 60 : X.bed + 60; M.text(c, 'SUNNYSIDE', WIDE ? 60 : 40, WIDE ? y : X.bt - 78, { size: WIDE ? 32 : 30, weight: 800, color: '#fff', alpha: k }); M.text(c, 'DOWNTOWN', WIDE ? W - 60 : 1040, WIDE ? y : X.bt - 78, { size: WIDE ? 32 : 30, weight: 800, align: 'right', color: '#fff', alpha: k }); };

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const k = THUMB ? .3 : ease(t, -.4, d + .6, 'outCubic'); const cm = WIDE ? view(lp(-66, -58, k), lp(-92, -62, k), lp(14, 18, k), lp(-2, -6, k), 0, THUMB ? 14 : 15) : view(lp(-92, -80, k), lp(-50, -36, k), lp(13, 16, k), lp(-26, -20, k), 0, THUMB ? 13.5 : 14.5);
    world(c, cm, { t }); bridge(c, cm, { t, people: .6 });
    if (THUMB) return;
    headline(c, t, "It wasn't allowed to stand in the river.", ["wasn't", 'allowed', 'river.']);
    chip(c, 'OR RISE TOO HIGH ABOVE IT', WIDE ? 390 : 866, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    mapCredit(c); },
  L1: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'), cm = arc(lp(232, 262, p), lp(WIDE ? 135 : 178, WIDE ? 155 : 205, p), lp(45, WIDE ? 85 : 120, p), WIDE ? 14 : 20), km = ease(t, d * .45, d * .7);
    world(c, cm, { t }); bridge(c, cm, { t, people: .6 });
    const lz = Z0 + TH + 5; if (km > 0) { const a = cm.project(at(-LEN / 2, 0, lz)), b = cm.project(at(lp(-LEN / 2, LEN / 2, km), 0, lz)); c.save(); c.strokeStyle = GOLD; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); [a, b].forEach(q => { c.beginPath(); c.moveTo(q.x, q.y - 22); c.lineTo(q.x, q.y + 22); c.stroke(); }); c.restore(); }
    [['SUNNYSIDE', -80, 12], ['DOWNTOWN', 84, 12]].forEach(([s, a, z], i) => { const q = cm.project(at(a, 0, z)), kk = ease(t, .9 + i * .35, 1.25 + i * .35, 'outBack'); if (q) M.chip(c, s, M.clamp(q.x, 190, W - 220), WIDE ? q.y + 60 : Math.min(q.y + 70, 1165), { align: 'center', size: WIDE ? 34 : 38, bg: '#ffffff', color: NAVY, alpha: Math.min(1, kk) }); });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .55);
    stamp(c, '126 METRES', t, d * .5); chip(c, 'ONE SINGLE SPAN', L.stampY + (WIDE ? 110 : 140), ease(t, d * .74, d * .74 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    mapCredit(c, 'Sources: Architect Magazine, 2012 · ENR, 2011'); },
  L2: (c, t, d) => { section(c, t, { zoom: lp(1, 1.07, ease(t, 0, d, 'inOutSine')), fish: 1, tube: 1, piers: ease(t, .1, 1.2, 'linear'), cross: ease(t, 1.3, 2.4, 'linear'), gone: ease(t, d * .42, d * .55) });
    band(c, WIDE ? 10 : 230, WIDE ? 340 : 660, .5); bankTags(c, 1);
    chip(c, 'NO SUPPORTS IN THE WATER', WIDE ? 130 : 350, ease(t, 1.4, 1.75, 'outBack'), { bg: '#ff4b3e', color: '#fff' });
    chip(c, 'SENSITIVE TROUT HABITAT', WIDE ? 225 : 460, ease(t, d * .68, d * .68 + .35, 'outBack'), { bg: ICE, color: NAVY });
    SCHEM(c, 1); src(c, 'Sources: Canadian Institute of Steel Construction · Canadian Consulting Engineer, 2014'); },
  L3: (c, t, d) => { const k = ease(t, 0, d * .5), cm = WIDE ? view(-58, -62, 5, lp(-4, 0, k), 0, lp(9, 18, k), { fov: 56 }) : view(-74, -58, 7, lp(-14, -10, k), 0, lp(8, 17, k), { fov: 70 });
    world(c, cm, { t }); bridge(c, cm, { t, people: .5 });
    const fz = WIDE ? 29 : 31, FP = u => at(lp(150, -70, u), lp(70, -18, u), fz), kp = ease(t, .3, d * .5); c.save(); c.strokeStyle = ORANGE; c.lineWidth = 9; c.setLineDash([30, 20]); c.lineDashOffset = -t * 50; c.beginPath(); let on = false; for (let i = 0; i <= 60 * kp; i++) { const q = cm.project(FP(i / 60)); if (!q) continue; on ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); on = true; } c.stroke(); c.restore();
    const u = lp(.02, .86, ease(t, .2, d, 'linear')), q = cm.project(FP(u)); if (q) heli(c, q.x, q.y - 10, M.clamp(q.k * 11, 100, WIDE ? 210 : 215), t, -1);
    band(c, WIDE ? 10 : 230, WIDE ? 330 : 640, .42);
    chip(c, 'HELICOPTER FLIGHT PATH', WIDE ? 130 : 350, ease(t, d * .42, d * .42 + .35, 'outBack'), { bg: ORANGE, color: NAVY });
    chip(c, 'WHEN IT WAS DESIGNED', WIDE ? 225 : 460, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY });
    SCHEM(c, 1); mapCredit(c, 'Source: Canadian Consulting Engineer, 2014'); },
  L4: (c, t, d) => { const kt = ease(t, d * .62, d * .95);
    section(c, t, { zoom: lp(1.07, 1.0, ease(t, 0, d, 'inOutSine')), fish: 1, flood: ease(t, d * .3, d * .5), path: ease(t, d * .55, d * .75), gap: ease(t, .2, d * .3), tube: kt > 0 ? kt : null });
    const hk = ease(t, d * .5, d, 'linear'); if (t > d * .5) heli(c, lp(-120, W * .8, hk), X.sky - (WIDE ? 62 : 80), WIDE ? 90 : 96, t, 1);
    band(c, WIDE ? 10 : 230, WIDE ? 260 : 560, .5);
    chip(c, 'IT HAD TO FIT IN HERE', WIDE ? 130 : 370, ease(t, .5, .85, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? 54 : 60 });
    M.text(c, 'FLOOD LEVEL', WIDE ? 60 : 40, X.flood + 14, { size: WIDE ? 38 : 40, weight: 800, color: '#bfe4ff', stroke: 6, strokeColor: INK, alpha: ease(t, d * .42, d * .55) });
    M.text(c, 'FLIGHT PATH', WIDE ? W - 60 : 1040 - 90, X.sky - (WIDE ? 56 : 58), { size: WIDE ? 38 : 40, weight: 800, align: 'right', color: '#ffc27a', stroke: 6, strokeColor: INK, alpha: ease(t, d * .66, d * .78) * (1 - ease(t, d * .86, d * .9) * 0) });
    SCHEM(c, 1, 'schematic, not to scale'); src(c, 'Source: Architect Magazine, 2012'); },
  L5: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'), cm = WIDE ? view(lp(-46, -8, p), lp(-32, -38, p), lp(13, 17, p), lp(-14, 12, p), 0, 10, { fov: 50 }) : view(lp(-64, -46, p), lp(-30, -40, p), lp(14, 19, p), lp(-24, -6, p), 0, 13.5, { fov: 62 });
    const a = ease(t, d * .36, d * .56, 'linear'), b = ease(t, d * .5, d * .72, 'linear'), pre = t < d * .33 ? 1 : 1 - ease(t, d * .33, d * .37), kr = ease(t, d * .78, d * .92);
    world(c, cm, { t }); if (pre > 0) { c.save(); bridge(c, cm, { t }); c.restore(); if (pre < 1) { /* quick cut to the bare spirals */ } } else bridge(c, cm, { t, s1: a, s2: b, k1: kr, k2: kr, chords: Math.max(.0, kr), deck: .9 });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .5);
    chip(c, 'A SEE-THROUGH STEEL TUBE', WIDE ? 130 : 350, t < d * .36 ? ease(t, .5, .85, 'outBack') : 1 - ease(t, d * .36, d * .4), { bg: RED, color: '#fff' });
    if (t > d * .37) { chip(c, 'SPIRAL 1', WIDE ? 130 : 350, ease(t, d * .38, d * .38 + .3, 'outBack'), { bg: GOLD, color: NAVY, x: WIDE ? CX - 190 : CX - 190 }); chip(c, 'SPIRAL 2', WIDE ? 130 : 350, ease(t, d * .52, d * .52 + .3, 'outBack'), { bg: '#ffffff', color: NAVY, x: WIDE ? CX + 190 : CX + 190 }); }
    chip(c, 'ONE LONG TRUSS', WIDE ? 225 : 460, ease(t, d * .8, d * .8 + .35, 'outBack'), { bg: RED, color: '#fff' });
    SCHEM(c, 1); mapCredit(c, 'Source: Architect Magazine, 2012'); },
  L6: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'), mv = ease(t, d * .42, d * .97, 'inOutSine'), off = lp(128, 0, mv), cm = arc(lp(212, 240, p), lp(WIDE ? 215 : 265, WIDE ? 190 : 240, p), WIDE ? 95 : 130, WIDE ? 14 : 30, { la: lp(WIDE ? 50 : 60, 0, mv) });
    world(c, cm, { t, reflect: mv, off }); bridge(c, cm, { t, off, s1: 1, s2: 1, deck: 1 });
    band(c, WIDE ? 20 : 230, WIDE ? 400 : 760, .58);
    const ph2 = t > d * .4; if (!ph2) { chip(c, 'MADE IN SPAIN', WIDE ? 130 : 350, ease(t, .4, .75, 'outBack'), { bg: '#ffffff', color: NAVY }); chip(c, 'WELDED ON THE SOUTH BANK', WIDE ? 225 : 460, ease(t, d * .2, d * .2 + .35, 'outBack'), { bg: GOLD, color: NAVY }); }
    else { stamp(c, 'NOV 2011', t, d * .41); const kc = ease(t, d * .62, d * .8, 'outCubic'); if (kc > 0) chip(c, 'ABOUT 850 TONNES', L.stampY + (WIDE ? 110 : 140), Math.min(1, kc * 4), { bg: RED, color: '#fff', size: WIDE ? 54 : 60 });
      chip(c, 'LOWERED INTO PLACE IN DECEMBER', L.stampY + (WIDE ? 205 : 245), ease(t, d * .9, d * .9 + .3, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 40 : 44 }); }
    SCHEM(c, 1); mapCredit(c, 'Sources: Journal of Commerce, 2011 · Global News, 2012'); },
  L7: (c, t, d) => { const cm = arc(250 + 10 * t / d, WIDE ? 130 : 170, WIDE ? 34 : 45, WIDE ? 14 : 20); world(c, cm, { t }); bridge(c, cm, { t }); c.fillStyle = 'rgba(7,13,24,.62)'; c.fillRect(0, 0, W, H);
    const ys = WIDE ? 150 : 330; M.text(c, 'COUNCIL, 2008', CX, ys, { size: WIDE ? 58 : 64, weight: 800, align: 'center', color: '#fff', alpha: ease(t, d * .14, d * .18) });
    const r = WIDE ? 38 : 42, gx = WIDE ? 110 : 116, y1 = ys + (WIDE ? 150 : 170), y2 = y1 + (WIDE ? 110 : 125), t0 = d * .17;
    for (let i = 0; i < 13; i++) { const f = i < 7, j = f ? i : i - 7, n = f ? 7 : 6, kx = ease(t, t0 + i * .1, t0 + i * .1 + .25, 'outBack'); if (kx <= 0) continue; const x = CX - (n - 1) * gx / 2 + j * gx, y = f ? y1 : y2; c.save(); c.shadowColor = f ? GOLD : '#fff'; c.shadowBlur = 26; c.fillStyle = f ? GOLD : '#e8eef7'; c.beginPath(); c.arc(x, y, r * kx, 0, 7); c.fill(); c.restore(); }
    const kv = ease(t, t0 + 1.4, t0 + 1.7, 'outBack'); M.text(c, '7 FOR  ·  6 AGAINST', CX, y2 + (WIDE ? 62 : 74), { size: WIDE ? 84 : 92, weight: 900, align: 'center', color: '#fff', alpha: Math.min(1, kv) });
    const card = (head, l1, l2, x, y, w, k, col) => { if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k); const hh = WIDE ? 210 : 190; M.rr(c, x, y + (1 - k) * 40, w, hh, 22); c.fillStyle = 'rgba(11,31,58,.92)'; c.fill(); c.fillStyle = col; c.fillRect(x, y + (1 - k) * 40 + 20, 12, hh - 40); M.text(c, head, x + 40, y + (1 - k) * 40 + 24, { size: WIDE ? 36 : 36, weight: 800, color: col, maxW: w - 60 }); M.text(c, l1, x + 40, y + (1 - k) * 40 + 76, { size: WIDE ? 42 : 44, weight: 700, color: '#fff', maxW: w - 60 }); M.text(c, l2, x + 40, y + (1 - k) * 40 + 128, { size: WIDE ? 42 : 44, weight: 700, color: '#fff', maxW: w - 60 }); c.restore(); };
    const ka = ease(t, d * .36, d * .36 + .4, 'outBack'), kb = ease(t, d * .67, d * .67 + .4, 'outBack');
    if (WIDE) { card('CRITICS', 'The cost, and the lack', 'of a design competition', 250, 650, 690, ka, '#ffffff'); card('SOME IN THE ARTS COMMUNITY', 'Excited by a world-famous', 'architect', 980, 650, 690, kb, GOLD); }
    else { card('CRITICS', 'The cost, and the lack', 'of a design competition', 70, 835, 850, ka, '#ffffff'); card('SOME IN THE ARTS COMMUNITY', 'Excited by a world-famous', 'architect', 70, 1045, 850, kb, GOLD); }
    src(c, 'Sources: LiveWire Calgary, 2022 · CREB, 2019 · Maclean’s, 2012 · CBC News'); },
  L8: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'), cm = arc(lp(150, 128, p), lp(150, 130, p), lp(30, 42, p), 12); world(c, cm, { t }); bridge(c, cm, { t, people: ease(t, d * .4, d * .9) });
    band(c, 20, 420, .58); stamp(c, 'MARCH 2012', t, d * .3);
    chip(c, 'PLANNED: FALL 2010', L.stampY + 110, ease(t, .3, .65, 'outBack'), { bg: '#ffffff', color: NAVY, x: CX - 320 }); chip(c, 'OPENED: MARCH 24, 2012', L.stampY + 110, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: CX + 290 });
    SCHEM(c, 1); mapCredit(c, 'Sources: CBC News · City of Calgary'); },
  L9: (c, t, d) => { const p = ease(t, 0, d, 'linear'), cm = view(lp(-100, -82, p), WIDE ? -3 : -1.5, lp(11.5, 10.5, p), 0, 0, WIDE ? 10.5 : 13, { fov: WIDE ? 40 : 58 }); world(c, cm, { t }); bridge(c, cm, { t, people: 1.2 });
    band(c, WIDE ? 20 : 230, WIDE ? 420 : 760, .6); const k = ease(t, d * .2, d * .6, 'outCubic');
    M.text(c, 'UP TO', CX, L.stampY - (WIDE ? 90 : 90), { size: WIDE ? 52 : 58, weight: 800, align: 'center', color: GOLD, alpha: ease(t, d * .15, d * .25) });
    M.text(c, Math.round(9000 * k / 50) * 50 >= 1000 ? (Math.round(9000 * k / 50) * 50).toLocaleString('en-CA') : String(Math.round(9000 * k / 50) * 50), CX, L.stampY - (WIDE ? 30 : 20), { size: WIDE ? 170 : 200, weight: 900, align: 'center', alpha: ease(t, d * .18, d * .26) });
    chip(c, 'PEOPLE A DAY, IN SUMMER', L.stampY + (WIDE ? 190 : 245), ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY });
    SCHEM(c, 1); mapCredit(c, 'Source: City of Calgary, November 2023'); },
  Q: (c, t, d) => { const cm = arc(236 + 8 * t / d, WIDE ? 130 : 165, WIDE ? 26 : 32, WIDE ? 18 : 26); world(c, cm, { t }); bridge(c, cm, { t, people: .6 });
    headline(c, t, "Is the Peace Bridge Calgary's best-looking bridge?", ['bestlooking'], L.hookY, WIDE ? 100 : 104); },
  C: (c, t, d) => { const cm = arc(244 + 8 * t / d, WIDE ? 130 : 165, WIDE ? 26 : 32, WIDE ? 18 : 26); world(c, cm, { t }); bridge(c, cm, { t, people: .6 }); c.fillStyle = 'rgba(7,13,24,.78)'; c.fillRect(0, 0, W, H);
    M.closer(c, "Calgary's best-looking bridge? Yes or no?", M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no'] }); },
};
const TRANS = { L0: { kind: 'dissolve', dur: .4 }, L1: { kind: 'wipe', dur: .45 }, L2: { kind: 'push', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'zoom', dur: .4 }, L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'dissolve', dur: .35 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { // designed cover: the frame-0 picture + hook, full bleed
  if (!WIDE) { band(c, 180, 900, .66); M.text(c, 'NOT ALLOWED', CX + 20, 310, { size: 142, weight: 900, align: 'center', color: GOLD }); M.text(c, 'TO STAND IN', CX + 20, 470, { size: 142, weight: 900, align: 'center' }); M.text(c, 'THE RIVER', CX + 20, 630, { size: 160, weight: 900, align: 'center' }); }
  else { const g = c.createLinearGradient(0, 0, 0, H * .62); g.addColorStop(0, 'rgba(7,13,24,.9)'); g.addColorStop(.7, 'rgba(7,13,24,.6)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'NOT ALLOWED', 90, 70, { size: 190, weight: 900, color: GOLD }); M.text(c, 'TO STAND IN THE RIVER', 90, 275, { size: 146, weight: 900 }); }
  if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 90 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 34 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 34 : 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }

function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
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
    if (!last && info.index > 0 && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 104 } : { bottom: 1410 });
    if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
  } }); };
window.BUILD = BUILD;

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -24, dur: 4 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') a(d * .62, 'pop', -11);
    if (id === 'L1') { a(.9, 'pop', -13); a(1.25, 'pop', -13); a(d * .5, 'stamp', -8); a(d * .74, 'pop', -12); }
    if (id === 'L2') { a(.1, 'riser', -19, { dur: 1.1 }); a(1.3, 'thud', -9); a(1.75, 'thud', -9); a(d * .68, 'pop', -12); }
    if (id === 'L3') { a(.2, 'wind', -17, { dur: d - .3 }); a(.3, 'whoosh', -12); a(d * .42, 'pop', -12); a(d * .6, 'pop', -12); }
    if (id === 'L4') { a(.2, 'swell', -18, { dur: d * .6 }); a(.5, 'pop', -12); a(d * .62, 'whoosh', -13); a(d * .95, 'impact', -11); }
    if (id === 'L5') { a(.5, 'pop', -12); a(d * .36, 'riser', -18, { dur: d * .4 }); a(d * .38, 'pop', -13); a(d * .52, 'pop', -13); a(d * .8, 'impact', -11); }
    if (id === 'L6') { a(.4, 'pop', -12); a(d * .2, 'pop', -12); a(d * .41, 'stamp', -7); a(d * .42, 'swell', -17, { dur: d * .5 }); a(d * .62, 'ticks', -17, { dur: d * .18 }); a(d * .9, 'ping', -13); }
    if (id === 'L7') { for (let k = 0; k < 13; k++) a(d * .17 + k * .1, 'tick', -15); a(d * .17 + 1.4, 'stamp', -8); a(d * .36, 'pop', -12); a(d * .67, 'pop', -12); }
    if (id === 'L8') { a(.3, 'pop', -12); a(d * .3, 'stamp', -7); a(d * .45, 'ping', -13); }
    if (id === 'L9') { a(d * .2, 'ticks', -16, { dur: d * .4 }); a(d * .6, 'ping', -12); }
  });
  return cues; };
window.TOTAL = () => S.total;
