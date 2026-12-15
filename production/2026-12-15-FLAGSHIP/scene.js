/* 2026-12-15 FLAGSHIP: "The Saddledome's last winter" · Calgary Insight ORIGINS.
 * Lead identity Storyteller (night, snow, stylised 3D of the real Stampede Park / downtown footprints from OpenStreetMap,
 * the saddle roof drawn as a hyperbolic paraboloid on the Saddledome's real footprint centre).
 * Borrowed: Data Explainer (391 counter slam, year stamps); Civic Analyst (exploded cutaway of the cable net and panels,
 * schematic flood cutaway, project-status chip, attributed plan chip).
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide (or format=wide).
 * Every number, date, name and label on screen maps to the audited claims table in packages/2026-12-15-FLAGSHIP-saddledome-last-winter.md. */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 112, stampY: 170, chip: 44, src: [48, H - 40], fov: 44, big: 150 }
               : { hookY: 320, hook: 124, stampY: 380, chip: 50, src: [60, 1462], fov: 60, big: 190 };

// measured Kokoro line durations, index = line number in probe/tts_lines.json: 0-10 = L0-L10, 11 = Q, 12 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.6, 6.0, 6.6, 5.2, 8.6, 4.0, 6.4, 4.6, 6.0, 7.2, 6.6, 1.8, 2.6];
const LINES = {
 L0: "This is the Flames' last winter under this roof.",
 L1: 'Work began in Victoria Park in July nineteen eighty-one, on a building first called the Olympic Coliseum.',
 L2: 'With shovels already in the ground, it helped Calgary win the bid for the nineteen eighty-eight Winter Olympics that September.',
 L3: 'The twist is the roof: a saddle of concrete panels, hung on a web of steel cables.',
 L4: 'Three hundred and ninety-one panels cover a span of one hundred and twenty-two metres, with no pillars. The roof is only sixty centimetres thick.',
 L5: "When it was built, it was the world's largest clear-span concrete roof.",
 L6: 'It opened on October fifteenth, nineteen eighty-three, with the Flames against the Oilers. The Oilers won.',
 L7: 'It was built to host Olympic hockey and figure skating in nineteen eighty-eight.',
 L8: 'In June twenty thirteen, floodwater reached the eighth row of seats. It reopened that September.',
 L9: 'Now its replacement is rising at Twelfth Avenue and Olympic Way: Scotia Place, set to open in fall twenty twenty-seven.',
 L10: 'After that, the City says the Saddledome will be taken apart, and its land handed over to the Calgary Stampede.',
 Q: 'Will you miss the Saddledome?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 11, C: 12 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','Q','C'],
                short: ['L0','L1','L3','L4','L5','L6','L8','L9','L10','Q','C'] }[CUT];
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L3', 'L8', 'L9'].includes(ORDER[i + 1]) ? .55 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RED = '#e2483d', PALE = '#f6dfa0', GREEN = '#46c37b', ICE = '#9fd0ff';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#16263f', park: '#1b3531', water: '#2c5378', building: '#4a5d78', road: '#25344b', motorway: '#33435c', community: '#ffffff' };
const G = () => window.GEO;
const C0 = [1378, -820];                 // Scotiabank Saddledome footprint centre (OSM, buildings_downtown item "Scotiabank Saddledome")
const SPL = [1402, -505];                 // Scotia Place (OSM landmark)
const STP = [1400, -995];                 // Stampede Park (OSM landmark)
const DT = [0, 0];                        // downtown origin of the geo pack
const R = 70, HW = 20, A = 16;            // schematic dome: radius (m), mean wall height, saddle amplitude (drawing only, no claim)
const roofZ = (x, y) => HW + A * (x * x - y * y) / (R * R);

// ---------- helpers ----------
const cam = o => M.camera(Object.assign({ fov: L.fov }, o), W, H);
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
const lerp3 = (a, b, k) => [M.lerp(a[0], b[0], k), M.lerp(a[1], b[1], k), 0];
const orbitCam = (deg, r, h, lookZ = 12, target = C0, o = {}) => { const a = deg * Math.PI / 180; return cam(Object.assign({ pos: [target[0] + Math.cos(a) * r, target[1] + Math.sin(a) * r, h], look: [target[0] + (o.lx || 0), target[1] + (o.ly || 0), lookZ] }, o)); };
const above = (p, h, back = .3) => cam({ pos: [p[0], p[1] - h * back, h], look: [p[0], p[1], 0] });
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
function card(c, t, t0, title, lines, o = {}) { const k = ease(t, t0, t0 + .45, 'outCubic'); if (k <= 0) return;
  const cw = WIDE ? 760 : 860, ch = (WIDE ? 150 : 170) + lines.length * (WIDE ? 70 : 84), x = o.x ?? (WIDE ? W - cw - 90 : CX - cw / 2), y = (o.y ?? (WIDE ? 330 : 640)) + (1 - k) * 40;
  c.save(); c.globalAlpha = k; M.rr(c, x, y, cw, ch, 24); c.fillStyle = 'rgba(247,244,236,.97)'; c.fill(); c.fillStyle = o.col || GOLD; M.rr(c, x, y, 18, ch, 9); c.fill(); c.restore();
  M.text(c, title, x + 50, y + 34, { size: WIDE ? 54 : 60, weight: 800, color: '#1b2533', shadow: false, alpha: k, maxW: cw - 90 });
  lines.forEach((ln, i) => M.text(c, ln, x + 50, y + (WIDE ? 120 : 140) + i * (WIDE ? 70 : 84), { size: WIDE ? 50 : 58, weight: 800, color: i === lines.length - 1 ? (o.last || '#b3261e') : '#3a4656', shadow: false, alpha: ease(t, t0 + .35 + i * .5, t0 + .7 + i * .5), maxW: cw - 90 })); }

// ---------- the saddle dome (schematic hyperbolic paraboloid on the real footprint centre) ----------
const CELL = 7;
const CELLS = (() => { const out = []; for (let gx = -R; gx < R; gx += CELL) for (let gy = -R; gy < R; gy += CELL) { const cx = gx + CELL / 2, cy = gy + CELL / 2; if (Math.hypot(cx, cy) < R - 2) out.push([gx, gy]); }
  const rng = M.rng(7); out.forEach(o => o.push(rng())); out.sort((a, b) => (a[1] - b[1]) * 3 + (a[0] - b[0]) * .4 + (a[2] - b[2]) * 30); return out; })();
const LIGHT = M.v3.norm([-.45, -.55, .7]);
const rgb = (c, k, a = 1) => `rgba(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)},${a})`;
function dome(w, o = {}) {
  const panels = o.panels ?? 1, cables = o.cables ?? 1, explode = o.explode || 0, lift = o.lift || 0, glow = o.glow || 0;
  w.at([C0[0], C0[1], 0], (ctx, sp, cm) => {
    const P = (x, y, z) => cm.project([C0[0] + x, C0[1] + y, z]);
    const camRel = [cm.pos[0] - C0[0], cm.pos[1] - C0[1]];
    const far = [], near = [], roof = [];
    const N = 72;
    for (let i = 0; i < N; i++) { const a0 = i / N * 2 * Math.PI, a1 = (i + 1) / N * 2 * Math.PI, am = (a0 + a1) / 2;
      const p = [[R * Math.cos(a0), R * Math.sin(a0), 0], [R * Math.cos(a1), R * Math.sin(a1), 0], [R * Math.cos(a1), R * Math.sin(a1), HW + A * Math.cos(2 * a1)], [R * Math.cos(a0), R * Math.sin(a0), HW + A * Math.cos(2 * a0)]];
      const facing = Math.cos(am) * (camRel[0] - R * Math.cos(am)) + Math.sin(am) * (camRel[1] - R * Math.sin(am)) > 0;
      const n = [Math.cos(am), Math.sin(am), 0], k = .38 + .5 * Math.max(0, M.v3.dot(n, LIGHT));
      (facing ? near : far).push({ p, fill: rgb([70, 82, 100], k + .15 * glow), win: true, am }); }
    CELLS.forEach(([gx, gy], idx) => { const order = idx / CELLS.length;
      if (panels <= 0) return; const kIn = M.clamp((panels * 1.08 - order) / .08); if (kIn <= 0) return;
      const kOut = lift > 0 ? M.clamp((lift * 1.08 - (1 - order)) / .08) : 0; if (kOut >= 1) return;
      const dz = (1 - M.ease.outCubic(kIn)) * 45 + explode * 26 + M.ease.inCubic(kOut) * 60;
      const q = [[gx, gy], [gx + CELL, gy], [gx + CELL, gy + CELL], [gx, gy + CELL]].map(([x, y]) => [x, y, roofZ(x, y) + dz]);
      const n = M.v3.norm(M.v3.cross(M.v3.sub(q[1], q[0]), M.v3.sub(q[3], q[0]))), k = .55 + .45 * Math.max(0, M.v3.dot(n[2] < 0 ? n.map(v => -v) : n, LIGHT));
      roof.push({ p: q, fill: rgb([214, 208, 196], k * (.82 + .18 * glow)), a: Math.min(1, kIn * 1.5) * (1 - kOut), stroke: true }); });
    const draw = f => { const pts = f.p.map(v => P(v[0], v[1], v[2])); if (pts.some(v => !v)) return; ctx.globalAlpha = f.a ?? 1; ctx.beginPath(); pts.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.closePath(); ctx.fillStyle = f.fill; ctx.fill();
      if (f.stroke) { ctx.strokeStyle = 'rgba(40,46,56,.55)'; ctx.lineWidth = 1; ctx.stroke(); } else { ctx.strokeStyle = f.fill; ctx.lineWidth = 1; ctx.stroke(); }
      if (f.win) { const b0 = P(f.p[0][0] * 1.002, f.p[0][1] * 1.002, 5), b1 = P(f.p[1][0] * 1.002, f.p[1][1] * 1.002, 5), t1 = P(f.p[1][0] * 1.002, f.p[1][1] * 1.002, 8), t0 = P(f.p[0][0] * 1.002, f.p[0][1] * 1.002, 8);
        if (b0 && b1 && t1 && t0) { ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.lineTo(t1.x, t1.y); ctx.lineTo(t0.x, t0.y); ctx.closePath(); ctx.fillStyle = `rgba(255,205,120,${.55 + .35 * glow})`; ctx.fill(); } }
      ctx.globalAlpha = 1; };
    const depth = f => f.p.reduce((s, v) => s + cm.toCam([C0[0] + v[0], C0[1] + v[1], v[2]])[2], 0) / f.p.length;
    far.sort((a, b) => depth(b) - depth(a)).forEach(draw);
    // ring beam
    const ring = []; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI; ring.push(P(R * Math.cos(a), R * Math.sin(a), HW + A * Math.cos(2 * a))); }
    // cable net (sagging one way, hogging the other)
    if (cables > 0) { ctx.save(); ctx.lineCap = 'round';
      const fam = (dir) => { for (let g = -R + CELL; g < R; g += CELL) { const half = Math.sqrt(Math.max(0, R * R - g * g)); const pts = [];
        for (let s = 0; s <= 24; s++) { const u = -half + 2 * half * s / 24, x = dir ? u : g, y = dir ? g : u; pts.push(P(x, y, roofZ(x, y) - .4)); }
        const n = Math.max(0, Math.min(pts.length, Math.round(pts.length * M.clamp(cables * 1.4 - (g + R) / (2 * R) * .4)))); if (n < 2) continue;
        ctx.beginPath(); for (let s = 0; s < n; s++) { const v = pts[s]; if (!v) continue; s ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y); } ctx.strokeStyle = dir ? 'rgba(255,214,110,.95)' : 'rgba(255,170,80,.95)'; ctx.lineWidth = Math.max(1.4, sp.k * 1.1); ctx.stroke(); } };
      fam(true); fam(false); ctx.restore(); }
    roof.sort((a, b) => depth(b) - depth(a)).forEach(draw);
    ctx.beginPath(); ring.forEach((v, i) => { if (v) i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y); }); ctx.strokeStyle = 'rgba(232,228,220,.95)'; ctx.lineWidth = Math.max(2, sp.k * 2.2); ctx.stroke();
    near.sort((a, b) => depth(b) - depth(a)).forEach(draw);
  });
}
// 3D night scene of Stampede Park and downtown (real OSM footprints), with the schematic dome
const keep = (b) => { if (b.name === 'Scotiabank Saddledome') return false; const fp = b.fp[0]; const d = Math.hypot(fp[0] - C0[0], fp[1] - C0[1]); return d < 1500 || b.h > 45; };
function city(c, cm, o = {}) {
  const w = M.world({ sky: 'night', fog: { near: 1500, far: 9000, max: .7, color: '#14213a' } });
  M.geo.addBase(w, { buildings: o.buildings !== false, only: keep, colors: COLS, riverW: 70, lrt: false, communities: false, windows: '#ffd58a', windowAlpha: .85 });
  if (o.site) { const fp = G().buildings_downtown.items.find(b => b.name === 'Scotiabank Saddledome').fp; w.area(fp, { fill: GOLD, alpha: o.site, order: 4 }); }
  if (o.dome !== false) dome(w, o.dome || {});
  if (o.scotia) { const k = o.scotia; const ring = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * 2 * Math.PI; ring.push([SPL[0] + Math.cos(a) * 85, SPL[1] + Math.sin(a) * 70]); }
    w.area(ring, { fill: ORANGE, alpha: .28 * k, order: 4 }); w.line(ring, { wm: 6, color: ORANGE, alpha: k, order: 6, minPx: 3, glow: 4 }); }
  (o.pins || []).forEach(pn => M.pin(w, [pn.p[0], pn.p[1], pn.z || 0], pn.s, { p: pn.k, color: pn.col, size: pn.size || (WIDE ? 40 : 50), scale: WIDE ? 1 : 1.2 }));
  w.render(c, cm);
  if (o.snow !== false) M.weather(c, 'snow', o.t || 0, W, H, { count: WIDE ? 260 : 320, speed: .8, wind: 12 });
  return w;
}
function map(c, cm, o = {}) {
  const w = M.world({ sky: 'night', drawSky: false, fog: { near: 9000, far: 140000, max: .5, color: '#0d1830' } }); navyBg(c);
  M.geo.addBase(w, { buildings: !!o.buildings, only: keep, colors: COLS, riverW: 80, lrt: false, communities: false });
  if (o.bnd) G().boundary.forEach(r => w.line(r, { wm: 70, color: '#ffffff', alpha: o.bnd, order: 6, minPx: 1.5 }));
  if (o.site) { const fp = G().buildings_downtown.items.find(b => b.name === 'Scotiabank Saddledome').fp; w.area(fp, { fill: GOLD, alpha: o.site, order: 7 }); w.line(fp.concat([fp[0]]), { wm: 8, color: GOLD, alpha: o.site, order: 8, minPx: 3, glow: 5 }); }
  (o.pins || []).forEach(pn => M.pin(w, [pn.p[0], pn.p[1], 0], pn.s, { p: pn.k, color: pn.col, size: pn.size || (WIDE ? 40 : 50), scale: WIDE ? 1 : 1.2 }));
  w.render(c, cm); return w;
}
const HERO = (t, d, a0 = -52, turn = 14, r = WIDE ? 380 : 430, h = WIDE ? 120 : 150) => orbitCam(a0 + turn * ease(t, 0, d, 'linear'), r, h, WIDE ? 30 : 10, C0, { ly: WIDE ? 0 : 50 });

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const k = THUMB ? 1.15 : ease(t, 0, d + 1, 'outCubic');
    city(c, orbitCam(-58 + 10 * k, M.lerp(WIDE ? 640 : 720, WIDE ? 400 : 450, k), M.lerp(WIDE ? 230 : 300, WIDE ? 120 : 150, k), WIDE ? 30 : 10, C0, { ly: WIDE ? 0 : 50 }), { t, dome: { glow: .7 } });
    if (THUMB) return;
    headline(c, t, "The Flames' last winter under this roof.", ['last', 'winter']);
    chip(c, '2026–27: SADDLEDOME FAREWELL SEASON', WIDE ? 380 : 870, ease(t, .9, 1.3, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 40 : 48 });
    src(c, 'Source: City of Calgary, Scotia Place FAQ · 3D: schematic roof on OpenStreetMap footprints'); },
  L1: (c, t, d) => { const p = ease(t, 0, d * .7, 'inOutCubic');
    map(c, above(lerp3([-400, -1500], C0, p), M.lerp(WIDE ? 26000 : 32000, WIDE ? 1500 : 1900, p), .35), { bnd: .25 * (1 - p), site: ease(t, d * .55, d * .75), buildings: p > .6,
      pins: [{ p: C0, s: 'VICTORIA PARK', k: ease(t, d * .6, d * .8), col: GOLD }] });
    band(c, WIDE ? 40 : 230, WIDE ? 380 : 680, .55);
    stamp(c, 'JULY 1981', t, d * .2); chip(c, 'THE OLYMPIC COLISEUM', L.stampY + (WIDE ? 100 : 130), ease(t, d * .5, d * .5 + .35), { bg: '#ffffff', color: NAVY });
    north(c); mapCredit(c, 'Sources: Global News, Oct 2023 · NHL.com, 2026'); },
  L2: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine');
    map(c, above(lerp3(C0, [-300, -1500], p), M.lerp(1900, 30000, p), .35), { bnd: .3 * p, site: 1 });
    band(c, WIDE ? 40 : 230, WIDE ? 420 : 760, .6);
    stamp(c, 'SEPT 1981', t, .3); chip(c, 'HELPED WIN THE 1988 WINTER OLYMPICS BID', L.stampY + (WIDE ? 100 : 130), ease(t, .8, 1.15, 'outBack'), { bg: ORANGE, color: NAVY, size: WIDE ? 44 : 44, maxW: 880 });
    north(c); mapCredit(c, 'Source: Global News, Oct 2023'); },
  L3: (c, t, d) => { const kc = ease(t, .2, d * .55), kp = ease(t, d * .45, d), ex = 1 - ease(t, d * .75, d);
    city(c, HERO(t, d, -40, 18, WIDE ? 320 : 360, WIDE ? 210 : 260), { t, snow: false, buildings: true, dome: { cables: kc, panels: kp * .35, explode: .7 + .3 * ex } });
    band(c, WIDE ? 10 : 190, WIDE ? 330 : 640, .6);
    chip(c, 'STEEL CABLE NET', WIDE ? 120 : 300, ease(t, .3, .7), { bg: GOLD, color: NAVY });
    chip(c, 'PRECAST CONCRETE PANELS', WIDE ? 200 : 400, ease(t, d * .5, d * .5 + .4), { bg: '#ffffff', color: NAVY });
    chip(c, 'HUNG ON CABLES', WIDE ? 280 : 500, ease(t, d * .7, d * .7 + .4, 'outBack'), { bg: ORANGE, color: NAVY });
    SCHEM(c, ease(t, .5, 1)); src(c, 'Sources: CPCI · Global News, Oct 2023'); },
  L4: (c, t, d) => { const kp = .35 + .65 * ease(t, 0, d * .55, 'linear');
    city(c, HERO(t, d, -22, 22, WIDE ? 340 : 380, WIDE ? 220 : 270), { t, snow: false, dome: { panels: kp, cables: 1, explode: .6 * (1 - ease(t, d * .55, d * .8)) } });
    band(c, WIDE ? 0 : 180, WIDE ? 420 : 760, .65);
    const kc = ease(t, .1, d * .5, 'linear');
    M.counter(c, 391, kc, WIDE ? W * .28 : CX, WIDE ? 130 : 250, { size: L.big, color: kc >= 1 ? GOLD : '#fff', slam: true });
    M.text(c, 'PANELS', WIDE ? W * .28 : CX, WIDE ? 300 : 460, { size: WIDE ? 60 : 64, weight: 800, align: 'center', alpha: ease(t, .3, .7) });
    const cx2 = WIDE ? W * .72 : CX, y0 = WIDE ? 150 : 560, dy = WIDE ? 90 : 90;
    chip(c, '122 m SPAN', y0 + (WIDE ? 0 : 0), ease(t, d * .3, d * .3 + .35, 'outBack'), { x: cx2 });
    chip(c, 'NO PILLARS', y0 + dy, ease(t, d * .45, d * .45 + .35, 'outBack'), { x: cx2, bg: '#ffffff', color: NAVY });
    chip(c, 'ONLY 60 cm THICK', y0 + 2 * dy, ease(t, d * .7, d * .7 + .35, 'outBack'), { x: cx2, bg: ORANGE, color: NAVY });
    SCHEM(c, .9, 'schematic: panel grid not to count'); src(c, 'Source: CPCI (Canadian Precast/Prestressed Concrete Institute)'); },
  L5: (c, t, d) => { const pulse = Math.max(0, 1 - Math.abs(t - .55) / .4);
    city(c, HERO(t, d, -2, 26), { t, dome: { glow: .5 + .5 * pulse } });
    band(c, WIDE ? 20 : 230, WIDE ? 360 : 700, .62);
    stamp(c, "WORLD'S LARGEST", t, .35, CX, L.stampY, WIDE ? 96 : 100);
    chip(c, 'CLEAR-SPAN CONCRETE ROOF · WHEN BUILT', L.stampY + (WIDE ? 110 : 140), ease(t, .9, 1.25, 'outBack'), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 42 });
    src(c, 'Sources: Global News, Oct 2023 · NHL.com, 2026'); },
  L6: (c, t, d) => { city(c, HERO(t, d, 30, 20), { t, snow: false, dome: { glow: 1 } });
    const sweep = .5 + .5 * Math.sin(t * 2.4); c.save(); c.globalAlpha = .12 + .1 * sweep; const g = c.createRadialGradient(W * (.3 + .4 * sweep), H * .2, 10, W * .5, H * .4, H * .8); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, 'rgba(255,243,196,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
    const dim = ease(t, d * .25, d * .25 + .4); c.fillStyle = `rgba(7,13,24,${.25 + .35 * dim})`; c.fillRect(0, 0, W, H);
    stamp(c, 'OCT 15, 1983', t, .2, WIDE ? 520 : CX, WIDE ? 200 : L.stampY, WIDE ? 96 : 104);
    card(c, t, d * .25, 'OPENING NIGHT', ['Flames vs Oilers', 'Oilers win'], { y: WIDE ? 330 : 620 });
    src(c, 'Source: Global News, Oct 2023'); },
  L7: (c, t, d) => { city(c, HERO(t, d, 60, 18), { t, dome: { glow: .6 } });
    band(c, WIDE ? 20 : 230, WIDE ? 380 : 720, .62);
    stamp(c, 'BUILT FOR 1988', t, .3);
    chip(c, 'OLYMPIC HOCKEY', L.stampY + (WIDE ? 110 : 140), ease(t, .9, 1.25, 'outBack'), { x: WIDE ? CX - 230 : CX });
    chip(c, 'FIGURE SKATING', L.stampY + (WIDE ? 110 : 230), ease(t, 1.3, 1.65, 'outBack'), { x: WIDE ? CX + 230 : CX, bg: ICE, color: NAVY });
    src(c, 'Source: CPCI'); },
  L8: (c, t, d) => { navyBg(c); M.weather(c, 'rain', t, W, H, { count: 260 });
    // schematic seating-bowl section: ice on the left, rows stepping up to the right
    const x0 = WIDE ? 140 : 70, x1 = WIDE ? W - 140 : W - 150, yb = WIDE ? 960 : 1300, rows = 12, stepW = (x1 - x0 - (WIDE ? 380 : 220)) / rows, stepH = WIDE ? 42 : 52, ice = x0 + (WIDE ? 380 : 220);
    const fill = ease(t, .4, d * .45, 'inOutSine'), drain = ease(t, d * .62, d * .92, 'inOutSine'), level8 = yb - 8 * stepH, lvl = M.lerp(yb, level8, fill * (1 - drain));
    c.fillStyle = '#d9e6f2'; c.fillRect(x0, yb - 10, ice - x0, 10); M.text(c, 'ICE', (x0 + ice) / 2, yb + 18, { size: WIDE ? 34 : 40, weight: 800, align: 'center', color: ICE });
    for (let r = 0; r < rows; r++) { const xs = ice + r * stepW, ys = yb - (r + 1) * stepH; c.fillStyle = r < 8 ? '#3a4a60' : '#2a3648'; c.fillRect(xs, ys, x1 - xs, stepH); c.fillStyle = '#c84b3a'; c.fillRect(xs + 6, ys - 16, stepW * .55, 16);
      if (r < 8) M.text(c, String(r + 1), xs + stepW * .3, ys + stepH * .2, { size: WIDE ? 30 : 34, weight: 800, align: 'center', color: '#fff', alpha: .9 }); }
    if (lvl < yb - 1) { c.save(); c.globalAlpha = .78; const g = c.createLinearGradient(0, lvl, 0, yb); g.addColorStop(0, '#5aa2dc'); g.addColorStop(1, '#1d4f7e'); c.fillStyle = g; c.beginPath(); c.moveTo(x0, yb); for (let x = x0; x <= x1; x += 12) c.lineTo(x, lvl + Math.sin(x * .03 + t * 4) * 6); c.lineTo(x1, yb); c.closePath(); c.fill(); c.restore(); }
    if (fill > .95 && drain < .2) { c.save(); c.setLineDash([18, 12]); c.strokeStyle = PALE; c.lineWidth = 4; c.beginPath(); c.moveTo(x0, level8); c.lineTo(x1, level8); c.stroke(); c.restore(); }
    band(c, WIDE ? 20 : 230, WIDE ? 360 : 640, .55);
    stamp(c, 'JUNE 2013', t, .2);
    if (drain < .3) chip(c, 'WATER TO ROW 8', L.stampY + (WIDE ? 110 : 140), ease(t, d * .4, d * .4 + .35, 'outBack'), { bg: ICE, color: NAVY });
    else chip(c, 'REOPENED SEPT 2013', L.stampY + (WIDE ? 110 : 140), ease(t, d * .65, d * .65 + .35, 'outBack'), { bg: GREEN, color: NAVY });
    SCHEM(c, ease(t, .4, .9), 'schematic seating section'); src(c, 'Sources: CBC News · Global News, June 2013 · Global News, Oct 2023'); },
  L9: (c, t, d) => { const p = ease(t, 0, d * .6, 'inOutCubic');
    city(c, cam({ pos: [M.lerp(C0[0] + 520, C0[0] + 700, p), M.lerp(C0[1] - 640, C0[1] - 900, p), M.lerp(WIDE ? 300 : 420, WIDE ? 640 : 820, p)], look: [C0[0] + 10, C0[1] + (WIDE ? 420 : 120), 0] }),
      { t, scotia: ease(t, d * .3, d * .5), pins: [{ p: C0, z: 34, s: 'SADDLEDOME', k: ease(t, .2, .6), col: GOLD }, { p: SPL, s: 'SCOTIA PLACE', k: ease(t, d * .3, d * .5), col: ORANGE }] });
    band(c, WIDE ? 10 : 190, WIDE ? 360 : 620, .6);
    stamp(c, 'FALL 2027', t, d * .55, CX, L.stampY, WIDE ? 92 : 104, ORANGE);
    chip(c, '12 AVE & OLYMPIC WAY SE', L.stampY + (WIDE ? 110 : 140), ease(t, d * .3, d * .3 + .35), { bg: '#ffffff', color: NAVY });
    if (ease(t, d * .7, d * .7 + .3) > 0) M.evidence(c, 'building', WIDE ? CX - 150 : CX - 170, L.stampY + (WIDE ? 190 : 240), { size: WIDE ? 36 : 44, alpha: ease(t, d * .7, d * .7 + .3) });
    north(c); mapCredit(c, 'Sources: City of Calgary · Global News, June 2026'); },
  L10: (c, t, d) => { const lift = ease(t, .3, d * .6, 'inOutSine');
    city(c, HERO(t, d, -30, 24), { t, site: ease(t, d * .55, d * .8) * .7, dome: { lift, cables: 1 - ease(t, d * .45, d * .65) },
      pins: [{ p: STP, s: 'CALGARY STAMPEDE', k: ease(t, d * .6, d * .8), col: GREEN }] });
    band(c, WIDE ? 10 : 190, WIDE ? 360 : 640, .6);
    chip(c, 'CITY PLAN: TAKEN APART AFTER THE MOVE', L.stampY - (WIDE ? 40 : 30), ease(t, .3, .7), { bg: '#ffffff', color: NAVY, size: WIDE ? 44 : 42 });
    chip(c, 'LAND TO THE CALGARY STAMPEDE', L.stampY + (WIDE ? 60 : 80), ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GREEN, color: NAVY, size: WIDE ? 44 : 46 });
    SCHEM(c, ease(t, .5, 1)); mapCredit(c, 'Source: City of Calgary, Scotia Place FAQ'); },
  Q: (c, t, d) => { city(c, HERO(t, d, -60, 10), { t, dome: { glow: .7 } });
    headline(c, t, 'Will you miss the Saddledome?', ['miss', 'saddledome?'], L.hookY, WIDE ? 104 : 116); },
  C: (c, t, d) => { city(c, HERO(t + 2, d + 2, -60, 10), { t, dome: { glow: .7 } }); c.fillStyle = 'rgba(7,13,24,.88)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Will you miss the Saddledome? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .4 }, L1: { kind: 'dissolve', dur: .45 }, L2: { kind: 'push', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'push', dur: .4 },
  L5: { kind: 'flash', dur: .3 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'wipe', dur: .45 }, L9: { kind: 'dissolve', dur: .45 }, L10: { kind: 'dissolve', dur: .45 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => { if (!ORDER[i + 1]) return undefined; if (CUT === 'short' && id === 'L1') return { kind: 'push', dur: .4 }; if (CUT === 'short' && id === 'L6') return { kind: 'dissolve', dur: .4 }; return TRANS[id]; };

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { // designed cover: the frame-0 picture + 3-6 word hook, full bleed
  if (!WIDE) { band(c, 180, 1000, .7); M.text(c, 'LAST WINTER', CX, 290, { size: 150, weight: 900, align: 'center', color: GOLD }); M.text(c, 'UNDER', CX, 460, { size: 150, weight: 900, align: 'center' });
    M.text(c, 'THIS ROOF', CX, 630, { size: 150, weight: 900, align: 'center' }); M.chip(c, 'THE SADDLEDOME', CX, 1210, { align: 'center', size: 58, bg: ORANGE, color: NAVY }); }
  else { const g = c.createLinearGradient(0, 0, W * .62, 0); g.addColorStop(0, 'rgba(7,13,24,.92)'); g.addColorStop(.75, 'rgba(7,13,24,.6)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    M.text(c, 'LAST WINTER', 90, 170, { size: 170, weight: 900, color: GOLD }); M.text(c, 'UNDER', 90, 360, { size: 170, weight: 900 }); M.text(c, 'THIS ROOF', 90, 550, { size: 170, weight: 900 });
    M.chip(c, 'THE SADDLEDOME', 94, 800, { size: 64, bg: ORANGE, color: NAVY }); }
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

const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: .9, sfx: 'pop', gain: -13 }, { t: 0, sfx: 'wind', gain: -24, dur: 3 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, at = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TR(ORDER[i - 1], i - 1) && TR(ORDER[i - 1], i - 1).kind; cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L1') { at(d * .2, 'stamp', -8); at(d * .5, 'pop', -12); at(d * .6, 'ping', -14); }
    if (id === 'L2') { at(.3, 'stamp', -8); at(.8, 'pop', -12); at(0, 'swell', -20, { dur: d }); }
    if (id === 'L3') { at(.2, 'riser', -18, { dur: d * .5 }); at(.3, 'pop', -13); at(d * .5, 'pop', -13); at(d * .7, 'pop', -12); }
    if (id === 'L4') { at(.1, 'ticks', -15, { dur: d * .4 }); at(d * .5, 'impact', -10); at(d * .3, 'pop', -12); at(d * .45, 'pop', -12); at(d * .7, 'pop', -12); }
    if (id === 'L5') { at(.35, 'stamp', -7); at(.55, 'impact', -9); at(.9, 'pop', -12); }
    if (id === 'L6') { at(.2, 'stamp', -8); at(d * .25, 'thud', -13); at(d * .25 + .85, 'pop', -12); at(d * .25 + 1.35, 'pop', -11); }
    if (id === 'L7') { at(.3, 'stamp', -8); at(.9, 'pop', -12); at(1.3, 'pop', -12); }
    if (id === 'L8') { at(0, 'rain', -20, { dur: d * .6 }); at(.2, 'stamp', -8); at(.4, 'swell', -18, { dur: d * .45 }); at(d * .4, 'pop', -12); at(d * .65, 'ping', -12); }
    if (id === 'L9') { at(.2, 'pop', -13); at(d * .3, 'pop', -12); at(d * .55, 'stamp', -7); at(d * .7, 'ping', -13); }
    if (id === 'L10') { at(.3, 'pop', -12); at(.3, 'riser', -20, { dur: d * .5 }); at(d * .55, 'pop', -11); }
  });
  return cues; };

window.TOTAL = () => S.total;
