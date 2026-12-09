/* 2026-12-09 FLAGSHIP: "Nothing in Calgary Used to Be Taller Than This" (the Calgary Tower began as the Husky Tower). Calgary Insight ORIGINS.
 * Lead identity Storyteller: night 3D downtown from real OpenStreetMap footprints and heights (motion/geo/calgary_base.json),
 * the Calgary Tower drawn as its own stylised model (shaft, pod, mast) at its real map position.
 * Borrowed: Data Explainer counters, ruler and comparison bars; Civic Analyst document card.
 * Illustrations (labelled on screen): today's buildings lowered to stubs (1968 picture), growth order, name plate, construction.
 * One file, two cuts (+ thumbnails with --param thumb=1): --param cut=short|wide
 * Every number, date, name and label on screen maps to the audited claims table (audits/2026-12-09-FLAGSHIP.md). */
const PR = window.PARAMS || {}, CUT = PR.cut || 'short', THUMB = !!PR.thumb;
const WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 120, stampY: 190, chip: 44, src: [48, H - 40], fov: 50 }
               : { hookY: 300, hook: 124, stampY: 400, chip: 50, src: [60, 1462], fov: 64 };

// measured Kokoro line durations, index = line order in probe/tts_lines.json: 0-12 = L0-L12, 13 = Q, 14 = C
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.6, 2.4, 7.2, 4.8, 5.4, 5.0, 5.2, 4.4, 7.6, 6.2, 2.8, 6.0, 4.4, 1.6, 2.6];
const LINES = {
 L0: 'Nothing in Calgary used to be taller than this.',
 L1: "And it wasn't even called the Calgary Tower.",
 L2: "It opened in nineteen sixty-eight as the Husky Tower, built by Husky Oil and Marathon Realty, the railway's property company.",
 L3: "The idea was to honour Canada's hundredth birthday, and to help renew downtown.",
 L4: 'Building it took about fifteen months, and cost three and a half million dollars at the time.',
 L5: 'At about a hundred and ninety-one metres, it was the tallest structure in the city.',
 L6: 'In nineteen seventy-one, it was renamed the Calgary Tower, as a tribute to Calgarians.',
 L7: 'Then, in the nineteen seventies boom, office towers went up across downtown.',
 L8: "In nineteen eighty-three, the west tower of the Petro-Canada Centre finally passed it. Today, that's the Suncor Energy Centre.",
 L9: 'For the nineteen eighty-eight Winter Olympics, a gas-fired cauldron went on top, as an official Olympic flame.',
 L10: 'Its flame was officially lit as the Games opened.',
 L11: 'Today, the tallest building in Calgary is Brookfield Place East, at two hundred and forty-seven metres.',
 L12: 'But for almost fifteen years, nothing here stood higher than this tower.',
 Q: 'Have you been to the top?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 13, C: 14 };
const DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = { wide: ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','Q','C'],
                short: ['L0','L1','L2','L5','L6','L8','L9','L12','Q','C'] }[CUT];
const CNT = (c, v, p, x, y, o) => { if (p > 0) M.counter(c, v, p, x, y, o); };
const S = M.script(ORDER.map((id, i) => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : (['L8', 'L12'].includes(ORDER[i + 1]) ? .6 : undefined) })),
                   { lead: .3, gap: .4, tail: 1.3 });
const sc = S.scenes;

// ---------- palette and places (continuity bible) ----------
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', RED = '#e2483d', PALE = '#ffe9b8';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const COLS = { land: '#141f33', park: '#16302c', water: '#24476a', building: '#2b3b55', road: '#2a3a52', motorway: '#3f4f68' };
const CL = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const LM = n => (window.GEO.landmarks[n] || {}).xy || [0, 0];
const ease = (t, a, b, e = 'inOutCubic') => M.seg(t, a, b, e);
let _B = null;
function B() { if (_B) return _B; const T = LM('Calgary Tower'), r = M.rng(5), near = new Set(); let suncor = null, brook = null;
  window.GEO.buildings_downtown.items.forEach(b => { const cx = b.fp.reduce((a, p) => a + p[0], 0) / b.fp.length, cy = b.fp.reduce((a, p) => a + p[1], 0) / b.fp.length;
    b._r = r(); if (b.name === 'Suncor Energy Centre - West') suncor = b; if (b.name === 'Brookfield Place') brook = b;
    if (Math.hypot(cx - T[0], cy - T[1]) < 2600 && b.name !== 'Calgary Tower' && b.name !== 'Suncor Energy Centre - West') near.add(b); });
  return (_B = { T, near, suncor, brook }); }
const STUB = 14;

// ---------- the tower model (stylised: shaft, two-level pod, roof, mast; 190.8 m) ----------
const ring = (c, r, n = 20) => Array.from({ length: n }, (_, i) => [c[0] + Math.cos(i / n * 6.2832) * r, c[1] + Math.sin(i / n * 6.2832) * r]);
function tower(w, o = {}) { const T = B().T, b = o.build ?? 1; if (b <= 0) return;
  const sh = 150 * CL(b / .7), pod = CL((b - .7) / .2), mast = CL((b - .9) / .1), lit = o.lit ?? 1;
  w.box(ring(T, 9), sh, { color: M.blend('#9c9384', '#e9d3a0', lit), edge: null });
  if (pod > 0) { w.box(ring(T, 17), 10 * pod, { z0: 150, color: M.blend('#7d7466', GOLD, lit) });
    w.box(ring(T, 19.5), 11 * pod, { z0: 160, color: M.blend('#8a8172', '#ffd27a', lit), windows: '#fff7dc', windowAlpha: .8 });
    w.box(ring(T, 12), 4 * pod, { z0: 171, color: M.blend('#6f675b', '#d9a441', lit) }); }
  if (mast > 0) w.box(ring(T, 2.2, 8), (190.8 - 175) * mast, { z0: 175, color: '#e9e2d2' });
  if (o.cauldron) w.box(ring(T, 4.5, 10), 3.5 * o.cauldron, { z0: 186, color: '#4a4f57' });
  if (lit > 0) w.at([T[0], T[1], 140], (ctx, sp) => { const R = sp.k * 120; const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, R); g.addColorStop(0, `rgba(242,182,50,${.22 * lit})`); g.addColorStop(1, 'rgba(242,182,50,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(sp.x - R, sp.y - R, R * 2, R * 2); });
}
function flame(w, t, k) { if (k <= 0) return; const T = B().T;
  w.at([T[0], T[1], 190], (ctx, sp) => { const hgt = sp.k * 34 * k, wid = sp.k * 9; ctx.globalCompositeOperation = 'lighter';
    const g0 = ctx.createRadialGradient(sp.x, sp.y - hgt * .4, 0, sp.x, sp.y - hgt * .4, hgt * 1.4); g0.addColorStop(0, `rgba(255,170,60,${.45 * k})`); g0.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g0; ctx.fillRect(sp.x - hgt * 1.5, sp.y - hgt * 2, hgt * 3, hgt * 3);
    [['#ff5a1f', 1, 1], ['#ffa23a', .75, .8], ['#fff1b8', .45, .55]].forEach(([col, s, a], j) => { const fl = 1 + .18 * M.noise(t * 7 + j * 3), sw = M.noise(t * 5 + j) * wid * .5;
      ctx.fillStyle = col; ctx.globalAlpha = a * k; ctx.beginPath(); ctx.moveTo(sp.x - wid * s, sp.y); ctx.bezierCurveTo(sp.x - wid * s * 1.2, sp.y - hgt * .5 * s, sp.x + sw, sp.y - hgt * .8 * s * fl, sp.x + sw * 1.4, sp.y - hgt * s * fl);
      ctx.bezierCurveTo(sp.x + sw, sp.y - hgt * .6 * s, sp.x + wid * s * 1.2, sp.y - hgt * .4 * s, sp.x + wid * s, sp.y); ctx.closePath(); ctx.fill(); }); }); }

// ---------- the city ----------
// o.stub 0..1 lowers buildings to stubs; o.riseLow / o.riseHigh 0..1 raise the buildings under / over the tower's height (staggered, illustrative order)
function city(c, cm, t, o = {}) {
  const w = M.world({ sky: o.sky || 'night', ambient: .5, fog: { near: 900, far: 9000, max: .55, color: '#101b30' } });
  const { near, suncor, brook } = B();
  const gOf = b => { const stubK = Math.min(1, STUB / b.h), tall = b.h >= 190;
    let k = tall ? (o.riseHigh ?? (1 - (o.stub ?? 0))) : (o.riseLow ?? (1 - (o.stub ?? 0)));
    if (o.riseLow != null || o.riseHigh != null) k = CL((k - b._r * .6) / .4); return M.lerp(stubK, 1, M.ease.inOutCubic(CL(k))); };
  M.geo.addBase(w, { buildings: true, colors: COLS, lrt: false, communities: false, windows: '#ffd98a', windowAlpha: .75, buildingColor: '#2b3b55', roofColor: '#3a4d6b',
    only: b => near.has(b), buildingsGrow: b => gOf(b) });
  if (brook && o.brook) w.box(brook.fp, 247 * gOf(brook) + .5, { color: M.blend('#2b3b55', '#7fb8ff', o.brook), windows: '#ffffff', windowAlpha: .5, edge: '#bfe3ff' });
  if (suncor) { const hS = o.suncorH != null ? o.suncorH : M.lerp(STUB, 215, M.ease.inOutCubic(CL(o.riseHigh ?? (1 - (o.stub ?? 0)))));
    w.box(suncor.fp, Math.max(STUB, hS), { color: o.suncorHi ? M.blend('#2b3b55', '#c0392b', o.suncorHi) : '#2b3b55', roof: '#3a4d6b', windows: '#ffd98a', windowAlpha: .6, edge: o.suncorHi ? '#ff9b8f' : null }); }
  tower(w, { build: o.build ?? 1, lit: o.lit ?? 1, cauldron: o.cauldron || 0 });
  flame(w, t, o.flame || 0);
  if (o.ruler) { const T = B().T, x = T[0] + 48, hh = 190.8 * o.ruler; w.line([[x, T[1], 0], [x, T[1], hh]], { wm: 3, color: GOLD, minPx: 5, order: 20 });
    [50, 100, 150].forEach(m => { if (hh >= m) w.at([x, T[1], m], (ctx, sp) => { ctx.fillStyle = GOLD; ctx.fillRect(sp.x - 14, sp.y - 2, 28, 4); M.text(ctx, m + ' m', sp.x + 22, sp.y, { size: WIDE ? 28 : 34, weight: 700, base: 'middle', color: PALE, stroke: 5, strokeColor: '#06101f' }); }); }); }
  if (o.tags) o.tags.forEach(([p3, s, k, col]) => { if (k > 0) w.at(p3, (ctx, sp) => M.text(ctx, s, sp.x, sp.y - 20, { size: WIDE ? 36 : 44, weight: 800, align: 'center', color: col || '#fff', stroke: 7, strokeColor: '#06101f', alpha: CL(k) })); });
  w.render(c, cm);
}
// orbit camera around the tower: a (deg, 0 = east, -90 = south), R metres, h height, lookZ, side (metres; + puts the tower right of centre)
function orb(a, R, h, lookZ, side = 0, target) { const T = target || B().T, r = a * Math.PI / 180, rx = -Math.sin(r), ry = Math.cos(r);
  return M.camera({ fov: L.fov, pos: [T[0] + Math.cos(r) * R, T[1] + Math.sin(r) * R, h], look: [T[0] - rx * side, T[1] - ry * side, lookZ] }, W, H); }
// hero framing: vertical keeps the tower in the lower half under the text; widescreen puts it right of the text panel
const HERO = (a, k = 1) => WIDE ? orb(a, 430 / k, 70, 100, 115) : orb(a, 540 / k, 60, 160, 0);
const WIDEV = (a, k = 1) => WIDE ? orb(a, 1150 / k, 300, 110, 220) : orb(a, 1050 / k, 260, 150, 0);

// ---------- text furniture ----------
const band = (c, y0, y1, a = .7) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const src = (c, s) => M.source(c, s, L.src[0], L.src[1], { size: 20, maxW: WIDE ? 1500 : 860 });
const chip = (c, s, y, k, o = {}) => { if (k > 0) { const oo = Object.assign({ align: 'center', size: L.chip + 4, alpha: Math.min(1, k) }, o); if (!WIDE) oo.size = Math.max(48, oo.size); M.chip(c, s, o.x ?? CX, y, oo); } };
const stamp = (c, s, t, t0, x = CX, y = L.stampY, size, col = GOLD) => { const k = M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; size = size || (WIDE ? 96 : 110);
  c.save(); c.translate(x, y); c.rotate(-.04); const s2 = M.lerp(1.8, 1, Math.min(1, k)); c.scale(s2, s2); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(size, 800); const tw = c.measureText(s).width; M.rr(c, -tw / 2 - 34, -size * .62, tw + 68, size * 1.24, 22); c.fillStyle = 'rgba(7,13,24,.86)'; c.fill(); c.lineWidth = 8; c.strokeStyle = col; c.stroke();
  M.text(c, s, 0, -size * .52, { size, weight: 800, align: 'center', color: '#fff' }); c.restore(); };
const note = (c, s) => M.text(c, s, WIDE ? W - 60 : CX, WIDE ? H - 150 : 1545, { size: 26, weight: 600, align: WIDE ? 'right' : 'center', color: '#c9d3e0', alpha: .9 });
const panelL = c => { const g = c.createLinearGradient(0, 0, 980, 0); g.addColorStop(0, 'rgba(7,13,24,.86)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, 980, H); };
const LX = WIDE ? 440 : CX;
const topBand = (c, y1) => { if (WIDE) panelL(c); else band(c, 220, y1, .64); };
function headline(c, t, txt, hl, o = {}) { if (WIDE) panelL(c); else band(c, 200, 900, .6);
  M.kinetic(c, txt, THUMB ? 9 : t, WIDE ? LX : CX, o.y ?? (WIDE ? 230 : L.hookY), { size: (o.size || L.hook), maxW: WIDE ? 780 : 860, t0: -0.12, every: .09, highlight: hl }); }
function plate(c, t, from, to, flipAt, o = {}) { const T = B().T; const f = CL((t - flipAt) / .5), sy = Math.abs(Math.cos(f * Math.PI)), s = f < .5 ? from : to;
  const size = WIDE ? 76 : 84, x = WIDE ? LX : CX, y = WIDE ? 330 : 470; c.save(); c.font = M.font(size, 900); const tw = c.measureText(s).width;
  c.translate(x, y); c.scale(1, Math.max(.04, sy)); M.rr(c, -tw / 2 - 40, -size * .75, tw + 80, size * 1.5, 16); c.fillStyle = f < .5 ? '#f7f4ec' : (to === 'HUSKY TOWER' ? '#c0392b' : '#f7f4ec'); c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke();
  M.text(c, s, 0, -size * .55, { size, weight: 900, align: 'center', color: (f >= .5 && to === 'HUSKY TOWER') ? '#fff' : NAVY, shadow: false }); c.restore(); }
function card(c, t, o) { const cw = WIDE ? 860 : 900, ch = o.h || (WIDE ? 520 : 600), x = (WIDE ? LX : CX) - cw / 2, y = o.y || (WIDE ? 300 : 560), k = ease(t, .1, .6, 'outCubic');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 60); M.rr(c, x, y, cw, ch, 22); c.fillStyle = '#f7f4ec'; c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke();
  (o.lines || []).forEach((ln, i) => { const a = ease(t, .4 + i * .45, .8 + i * .45); M.text(c, ln.s, x + cw / 2, y + ln.y, { size: ln.size, weight: ln.w || 800, align: 'center', color: ln.col || '#111a26', shadow: false, alpha: a, maxW: cw - 70 }); });
  c.restore(); }
function bars(c, t, d, vS, lab) { // screen-space comparison, bars start at zero, max 230 m
  const x0 = WIDE ? 120 : 110, y0 = WIDE ? 840 : 1190, hMax = WIDE ? 360 : 300, bw = WIDE ? 150 : 130, gap = WIDE ? 110 : 90, k = ease(t, .1, .6);
  if (k <= 0) return; c.save(); c.globalAlpha = k; M.rr(c, x0 - 40, y0 - hMax - 120, bw * 2 + gap + 80 + (WIDE ? 200 : 60), hMax + 200, 18); c.fillStyle = 'rgba(7,13,24,.8)'; c.fill();
  [[190.8, GOLD, 'CALGARY TOWER', '190.8 m'], [vS, '#e0604f', 'PETRO-CANADA WEST', lab]].forEach(([v, col, name, val], i) => { const x = x0 + i * (bw + gap), h = hMax * v / 230;
    c.fillStyle = col; c.fillRect(x, y0 - h, bw, h); M.text(c, val, x + bw / 2, y0 - h - 50, { size: WIDE ? 36 : 40, weight: 800, align: 'center', color: '#fff' });
    M.text(c, name, x + bw / 2, y0 + 14, { size: WIDE ? 22 : 26, weight: 700, align: 'center', color: '#dfe7f2', maxW: bw + gap - 10 }); });
  c.restore(); }

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const tt = THUMB ? 1.5 : t; city(c, HERO(-100 + 8 * tt / Math.max(d, 1), M.lerp(.9, 1, ease(tt, 0, d, 'outCubic'))), tt, { stub: 1 });
    if (THUMB) return; headline(c, t, 'Nothing in Calgary used to be taller than this.', ['taller']);
    note(c, "illustration: today's buildings lowered"); src(c, MAPC); },
  L1: (c, t, d) => { city(c, HERO(-92 + 4 * t / d, M.lerp(1, 1.12, ease(t, 0, d))), t, { stub: 1 }); topBand(c, 700);
    plate(c, t, 'CALGARY TOWER', 'HUSKY TOWER', d * .3); note(c, 'name plate: illustration'); src(c, MAPC); },
  L2: (c, t, d) => { city(c, HERO(-88 + 6 * t / d), t, { stub: 1, lit: .6 }); c.fillStyle = 'rgba(7,13,24,.5)'; c.fillRect(0, 0, W, H);
    stamp(c, '1968', t, .15, LX, WIDE ? 190 : 330, WIDE ? 84 : 100);
    card(c, t, { y: WIDE ? 300 : 470, h: WIDE ? 520 : 640, lines: [ { s: 'HUSKY TOWER', y: WIDE ? 50 : 60, size: WIDE ? 96 : 104 }, { s: 'built by', y: WIDE ? 180 : 200, size: 50, w: 700, col: '#3b4656' },
      { s: 'Husky Oil', y: WIDE ? 250 : 280, size: WIDE ? 70 : 76, col: '#7a5a12' }, { s: '+ Marathon Realty', y: WIDE ? 340 : 380, size: WIDE ? 70 : 76, col: '#7a5a12' },
      { s: "the railway's property company (CPR)", y: WIDE ? 440 : 500, size: WIDE ? 40 : 46, w: 700, col: '#3b4656' } ] });
    src(c, 'Sources: CBC News · Wikipedia (Calgary Tower) · Daily Hive'); },
  L3: (c, t, d) => { const p = ease(t, 0, d, 'inOutSine'); const T = B().T;
    const cm = M.camera({ fov: L.fov, pos: [T[0] + 60, T[1] - 230, M.lerp(15, 170, p)], look: [T[0] + (WIDE ? 70 : 0), T[1], M.lerp(70, 175, p)] }, W, H);
    city(c, cm, t, { stub: 1 }); topBand(c, 760);
    chip(c, "CANADA'S CENTENNIAL", WIDE ? 300 : 420, ease(t, .2, .55, 'outBack'), { bg: '#d52b1e', color: '#fff', x: LX });
    chip(c, 'RENEW DOWNTOWN', WIDE ? 400 : 530, ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    src(c, MAPC + ' · Sources: Wikipedia · Daily Hive · calgarytower.com'); },
  L4: (c, t, d) => { const b = ease(t, .1, d * .85, 'inOutSine'); city(c, HERO(-95 + 5 * t / d, 1.05), t, { stub: 1, build: b, lit: .4 + .6 * b }); topBand(c, 860);
    chip(c, '≈ 15 MONTHS', WIDE ? 230 : 380, ease(t, .2, .55, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX, size: WIDE ? 52 : 60 });
    CNT(c, 3.5, ease(t, d * .35, d * .75, 'linear'), LX, WIDE ? 310 : 470, { size: WIDE ? 104 : 116, prefix: '$', suffix: ' MILLION', decimals: 1, slam: true, color: '#fff' });
    chip(c, 'AT THE TIME (1968)', WIDE ? 460 : 640, ease(t, d * .7, d * .7 + .3, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    note(c, 'construction: illustration'); src(c, 'Sources: calgarytower.com · CBC News · Wikipedia'); },
  L5: (c, t, d) => { const r = ease(t, .1, d * .75, 'inOutSine'); city(c, HERO(-60 + 6 * t / d, .95), t, { stub: 1, ruler: r }); topBand(c, 860);
    CNT(c, 190.8, r, LX, WIDE ? 200 : 340, { size: WIDE ? 120 : 132, suffix: ' m', decimals: 1, slam: true, color: '#fff' });
    chip(c, 'TALLEST STRUCTURE IN THE CITY', WIDE ? 360 : 520, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX, size: WIDE ? 40 : 48 });
    note(c, "illustration: today's buildings lowered"); src(c, MAPC + ' · Sources: CTBUH · CBC News · Heritage Calgary'); },
  L6: (c, t, d) => { city(c, HERO(-80 + 5 * t / d, 1.1), t, { stub: 1 }); topBand(c, 760);
    plate(c, t, 'HUSKY TOWER', 'CALGARY TOWER', d * .2); stamp(c, '1971', t, .1, LX, WIDE ? 170 : 300, WIDE ? 70 : 84);
    chip(c, 'A TRIBUTE TO CALGARIANS', WIDE ? 470 : 640, ease(t, d * .55, d * .55 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    note(c, 'name plate: illustration'); src(c, 'Source: calgarytower.com (Nov 1, 1971)'); },
  L7: (c, t, d) => { const r = ease(t, .1, d * .9, 'linear'); city(c, WIDEV(-100 + 14 * t / d), t, { riseLow: r, riseHigh: 0 }); topBand(c, 640);
    stamp(c, '1970s', t, .1, LX, WIDE ? 190 : 360, WIDE ? 84 : 100); chip(c, 'OFFICE TOWERS GO UP', WIDE ? 330 : 510, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    note(c, 'growth order: illustration'); src(c, MAPC + ' · Source: Heritage Calgary'); },
  L8: (c, t, d) => { const p1 = ease(t, .2, d * .42, 'inOutSine'), p2 = ease(t, d * .5, d * .72, 'inOutSine');
    const hS = p2 > 0 ? M.lerp(191, 215, p2) : M.lerp(STUB, 191, p1);
    const T = B().T, sun = B().suncor, mid = sun ? [(T[0] + 520) / 2, (T[1] + 368) / 2, 0] : T;
    const cm = WIDE ? orb(-93 + 5 * t / d, 900, 80, 120, 250) : orb(-93 + 5 * t / d, 700, 60, 130, 150);
    city(c, cm, t, { riseLow: WIDE ? 1 : ease(t, 0, d * .35), riseHigh: 0, suncorH: hS, suncorHi: ease(t, .2, .8) });
    topBand(c, 760); stamp(c, '1983', t, .1, LX, WIDE ? 170 : 330, WIDE ? 80 : 96);
    chip(c, 'PETRO-CANADA CENTRE (WEST)', WIDE ? 300 : 480, ease(t, .4, .75, 'outBack'), { bg: '#e0604f', color: '#fff', x: LX, size: WIDE ? 40 : 48 });
    chip(c, p2 > .5 ? 'COMPLETED 1984 · 215 m' : '1983 · PASSES AT 191 m', WIDE ? 390 : 575, ease(t, d * .3, d * .3 + .3, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX, size: WIDE ? 40 : 48 });
    chip(c, "TODAY: SUNCOR ENERGY CENTRE", WIDE ? 480 : 670, ease(t, d * .78, d * .78 + .3, 'outBack'), { bg: GOLD, color: NAVY, x: LX, size: WIDE ? 40 : 48 });
    bars(c, t, d, hS, p2 > .5 ? '215 m' : (p1 >= 1 ? '191 m' : ''));
    src(c, MAPC + ' · Sources: Wikipedia (Suncor Energy Centre) · CTBUH · Heritage Calgary'); },
  L9: (c, t, d) => { const k = ease(t, .3, d * .45, 'outBack'), f = ease(t, d * .5, d * .8, 'outCubic'); const T = B().T;
    const cm = WIDE ? orb(-95 + 10 * t / d, 210, 175, 180, 55) : orb(-95 + 10 * t / d, 230, 170, 200, 0);
    city(c, cm, t, { riseLow: 1, riseHigh: 0, suncorH: 215, cauldron: CL(k), flame: f }); topBand(c, 720);
    stamp(c, '1988 WINTER OLYMPICS', t, .1, LX, WIDE ? 190 : 330, WIDE ? 64 : 72);
    chip(c, 'GAS-FIRED CAULDRON', WIDE ? 320 : 470, ease(t, d * .3, d * .3 + .3, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX });
    chip(c, 'OFFICIAL OLYMPIC FLAME', WIDE ? 410 : 570, ease(t, d * .6, d * .6 + .3, 'outBack'), { bg: GOLD, color: NAVY, x: LX });
    note(c, 'cauldron and flame: illustration'); src(c, 'Source: calgarytower.com (1987)'); },
  L10: (c, t, d) => { city(c, WIDE ? orb(-80 + 8 * t / d, 420, 150, 160, 110) : orb(-80 + 8 * t / d, 520, 150, 170, 0), t + 5, { riseLow: 1, riseHigh: 0, suncorH: 215, cauldron: 1, flame: 1 }); topBand(c, 640);
    chip(c, 'OFFICIALLY LIT: OPENING DAY', WIDE ? 260 : 420, ease(t, .15, .5, 'outBack'), { bg: GOLD, color: NAVY, x: LX, size: WIDE ? 42 : 48 });
    note(c, 'flame: illustration'); src(c, 'Sources: Calgary Herald (2013) · Wikipedia'); },
  L11: (c, t, d) => { const r = ease(t, .1, d * .6); city(c, WIDEV(-110 + 12 * t / d, .95), t, { riseLow: 1, riseHigh: r, cauldron: 1, brook: ease(t, d * .45, d * .7),
      tags: [[[B().brook ? B().brook.fp[0][0] : 407, B().brook ? B().brook.fp[0][1] : 277, 255], 'BROOKFIELD PLACE EAST', ease(t, d * .5, d * .7), '#bfe3ff']] });
    topBand(c, 700);
    CNT(c, 247, ease(t, d * .45, d * .85, 'linear'), LX, WIDE ? 190 : 330, { size: WIDE ? 110 : 124, suffix: ' m', decimals: 0, slam: true, color: '#bfe3ff' });
    chip(c, 'TALLEST BUILDING IN CALGARY TODAY', WIDE ? 340 : 500, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, x: LX, size: WIDE ? 40 : 46 });
    note(c, 'growth order: illustration'); src(c, MAPC + ' · Sources: Heritage Calgary · Wikipedia (tallest buildings in Calgary)'); },
  L12: (c, t, d) => { const s = ease(t, .1, d * .6); city(c, HERO(-100 + 6 * t / d, M.lerp(.6, 1, s)), t, { stub: s, cauldron: 1 }); topBand(c, 760);
    stamp(c, '1968 → 1983', t, .1, LX, WIDE ? 190 : 330, WIDE ? 84 : 96);
    chip(c, 'ALMOST 15 YEARS ON TOP', WIDE ? 330 : 500, ease(t, d * .45, d * .45 + .35, 'outBack'), { bg: GOLD, color: NAVY, x: LX, size: WIDE ? 48 : 54 });
    note(c, "illustration: today's buildings lowered"); src(c, MAPC); },
  Q: (c, t, d) => { city(c, HERO(-94 + 4 * t / d), t + 3, { stub: 1, cauldron: 1 }); if (WIDE) panelL(c); else band(c, 220, 860, .7);
    M.kinetic(c, 'Have you been to the top?', t, WIDE ? LX : CX, WIDE ? 300 : 360, { size: WIDE ? 120 : 128, maxW: WIDE ? 780 : 860, highlight: ['top?'], every: .08 }); },
  C: (c, t, d) => { city(c, HERO(-90 + 3 * t / d), t + 5, { stub: 1, cauldron: 1 }); c.fillStyle = 'rgba(7,13,24,.86)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Have you been to the top? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['top?', 'Yes', 'no?'] }); },
};
const TRANS = { L0: { kind: 'zoom', dur: .35 }, L1: { kind: 'whip', dur: .35 }, L2: { kind: 'push', dur: .4 }, L3: { kind: 'dissolve', dur: .4 }, L4: { kind: 'wipe', dur: .4 },
  L5: { kind: 'whip', dur: .35 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'zoom', dur: .4 }, L8: { kind: 'flash', dur: .3 }, L9: { kind: 'dissolve', dur: .4 },
  L10: { kind: 'push', dur: .4 }, L11: { kind: 'dissolve', dur: .45 }, L12: { kind: 'dissolve', dur: .4 }, Q: { kind: 'dissolve', dur: .35 } };
const TR = (id, i) => ORDER[i + 1] ? TRANS[id] : undefined;

function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbBrand(c) { if (!window.LOGO) return; const s = WIDE ? 64 : 84, x = WIDE ? 40 : 60, y = WIDE ? H - s - 30 : 1490; c.drawImage(window.LOGO, x, y, s, s);
  c.font = M.font(WIDE ? 32 : 40, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 700 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: WIDE ? 32 : 40, base: 'middle', weight: 800, color: ORANGE }); }
function thumbText(c) { if (WIDE) { panelL(c); panelL(c);
    M.text(c, 'NOTHING', 70, 130, { size: 170, weight: 900, color: '#fff' }); M.text(c, 'WAS', 70, 320, { size: 170, weight: 900, color: '#fff' }); M.text(c, 'TALLER', 70, 510, { size: 190, weight: 900, color: GOLD });
    M.chip(c, 'THE HUSKY TOWER', 70, 790, { size: 54, bg: '#c0392b', color: '#fff' }); }
  else { band(c, 250, 980, .74); M.text(c, 'NOTHING WAS', CX, 300, { size: 140, weight: 900, align: 'center', color: '#fff', maxW: 920 }); M.text(c, 'TALLER', CX, 470, { size: 200, weight: 900, align: 'center', color: GOLD, maxW: 920 });
    M.chip(c, 'THE HUSKY TOWER', CX, 730, { align: 'center', size: 58, bg: '#c0392b', color: '#fff' }); } }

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
    if (id === 'L1') { at(d * .3, 'shutter', -10); at(d * .45, 'impact', -12); }
    if (id === 'L2') { at(.15, 'stamp', -8); at(.4, 'shutter', -14); }
    if (id === 'L3') { at(.2, 'pop', -12); at(d * .5, 'pop', -12); at(0, 'swell', -18, { dur: d }); }
    if (id === 'L4') { at(.2, 'pop', -12); at(.1, 'riser', -18, { dur: d * .8 }); for (let k = 0; k < 10; k++) at(d * .35 + k * d * .04, 'tick', -18); at(d * .75, 'impact', -10); at(d * .7, 'pop', -12); }
    if (id === 'L5') { at(.1, 'ticks', -15, { dur: d * .65 }); at(d * .75, 'impact', -10); at(d * .6, 'pop', -12); }
    if (id === 'L6') { at(.1, 'stamp', -8); at(d * .2, 'shutter', -10); at(d * .55, 'ping', -12); }
    if (id === 'L7') { at(.1, 'stamp', -8); at(0, 'riser', -18, { dur: d }); at(d * .3, 'pop', -12); }
    if (id === 'L8') { at(.1, 'stamp', -8); at(.2, 'riser', -16, { dur: d * .4 }); at(d * .42, 'impact', -8); at(d * .72, 'thud', -10); at(d * .78, 'pop', -12); }
    if (id === 'L9') { at(.1, 'stamp', -8); at(d * .3, 'pop', -12); at(d * .5, 'whoosh', -8); at(d * .5, 'swell', -14, { dur: d * .5 }); at(d * .6, 'pop', -12); }
    if (id === 'L10') { at(.15, 'pop', -12); at(0, 'swell', -16, { dur: d }); }
    if (id === 'L11') { at(0, 'riser', -18, { dur: d * .6 }); at(d * .85, 'impact', -10); at(d * .6, 'pop', -12); }
    if (id === 'L12') { at(.1, 'stamp', -8); at(0, 'swell', -16, { dur: d }); at(d * .45, 'pop', -12); }
    if (id === 'Q') { at(0, 'swell', -20, { dur: d }); }
  });
  return cues; };
window.TOTAL = () => S.total;
