/* Calgary Insight · CALGARY, ON THIS DAY: Dec 23, 1911 (the paper reported: "A Calgary firm had placed the world's largest steel pipe order.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); drawn train of pipe cars, trench, flare, schematic map.
 * Scan: The Strathmore & Bow Valley Standard, Sat Dec 23, 1911, p. 3 "World's Record Steel Pipe Order" (assets/item.jpg) and p. 1 nameplate/date (assets/date.jpg);
 * IA SBS_1911122301, Peel's Prairie Provinces. Every word on screen maps to the claims table (packages/2026-12-23-HISTORY-1911-gas-pipe-order.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', FLAME = '#ff9a3d';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

function scanClip(c, img, o) {
  if (!img || (o.alpha ?? 1) <= 0) return; const [sx, sy, sw, sh] = o.src || [0, 0, img.width, img.height];
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.translate(o.cx, o.cy); c.rotate(o.rot || 0); const z = o.zoom || 1; c.scale(z, z); c.translate(-((o.fx ?? sx + sw / 2) - sx), -((o.fy ?? sy + sh / 2) - sy));
  const m = 10 / z, r = M.rng(o.seed || 1911), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
  c.beginPath(); c.moveTo(X0 + j(), Y0 + j()); for (let x = X0 + step; x < X1; x += step) c.lineTo(x, Y0 + j()); c.lineTo(X1 + j(), Y0 + j());
  for (let y = Y0 + step; y < Y1; y += step) c.lineTo(X1 + j(), y); c.lineTo(X1 + j(), Y1 + j());
  for (let x = X1 - step; x > X0; x -= step) c.lineTo(x, Y1 + j()); c.lineTo(X0 + j(), Y1 + j());
  for (let y = Y1 - step; y > Y0; y -= step) c.lineTo(X0 + j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 40 / z; c.shadowOffsetY = 16 / z; c.fillStyle = PAPER; c.fill(); c.restore(); c.clip();
  c.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#f0dcae'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  const g = c.createRadialGradient(sw / 2, sh / 2, Math.min(sw, sh) * .2, sw / 2, sh / 2, Math.max(sw, sh) * .75); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.35)'); c.fillStyle = g; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  for (const [rs, p] of (o.hl || [])) { if (p <= 0) continue; const n = rs.length; rs.forEach(([l, t, rr, b], k) => { const pp = Math.max(0, Math.min(1, p * n - k)); if (pp <= 0) return;
    c.fillStyle = 'rgba(255,196,40,.85)'; c.fillRect(l - sx, t - sy, (rr - l) * pp, b - t); }); }
  c.globalCompositeOperation = 'source-over'; c.restore();
}

// ---------- backdrop: dark desk, faint turning clock ring ----------
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function bg(c, T, o = {}) {
  const g = c.createRadialGradient(CX, 760, 60, CX, 860, 1250);
  g.addColorStop(0, '#4a3520'); g.addColorStop(.55, '#22170c'); g.addColorStop(1, '#120a04'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + (o.dx || 0), 820 + (o.dy || 0)); c.rotate(T * .035); c.globalAlpha = .07; c.strokeStyle = CREAM; c.fillStyle = CREAM;
  c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 640, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 500, 0, 7); c.stroke();
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-2, -632, i % 5 ? 3 : 8, i % 5 ? 26 : 52); c.restore(); }
  c.font = serif(96, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { c.save(); c.rotate(i * Math.PI / 6); c.fillText(r, 0, -560); c.restore(); });
  c.restore();
}
function vfx(c, info) {
  const f = info.frame, r = M.rng(f * 131 + 7), fl = .035 + .05 * Math.abs(M.noise(f * .9)) + (r() < .06 ? .08 : 0);
  c.save(); c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H);
  const r2 = M.rng(Math.floor(f / 2) * 977 + 3), n = r2() < .75 ? 1 + Math.floor(r2() * 3) : 0;
  for (let i = 0; i < n; i++) { const x = r2() * W, a = .1 + r2() * .22; c.fillStyle = r2() < .7 ? `rgba(255,244,214,${a})` : `rgba(0,0,0,${a + .1})`; c.fillRect(x, 0, 1 + r2() * 2, H); }
  for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 4; c.fillStyle = r() < .5 ? `rgba(0,0,0,${.35 + r() * .4})` : `rgba(255,244,214,${.25 + r() * .4})`; c.beginPath(); c.ellipse(x, y, s, s * (.5 + r()), r() * 3, 0, 7); c.fill(); }
  c.restore();
}
const drift = (t, a = 1, seed = 0) => M.drift(t, a, .3, seed);
const H_ = (t, a, b) => M.seg(t, a, b, 'linear');
const cl = v => Math.max(0, Math.min(1, v));
const tone = (mono, r, g, b, a = 1) => { if (!mono) return `rgba(${r},${g},${b},${a})`; const v = Math.round(.35 * r + .5 * g + .15 * b); return `rgba(${v},${v},${v},${a})`; };

function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = o.ink || GOLD; c.lineWidth = 9; M.rr(c, -w / 2, -64, w, 128, 14); c.fillStyle = o.bg || 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: o.ink || GOLD, tracking: .04, shadow: false }); c.restore(); }

// ================= story =================
const DUR = [6.35,  9.861,  7.004,  3.93,  4.62,  5.879,  3.25,  5.563];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen eleven, Calgary made the paper with what it called a world-record pipe order.",
  "A hundred and fifteen years ago today, the Strathmore Standard reported it as the largest order for steel pipe ever placed by any firm in the world.",
  "A Calgary firm had ordered twenty-five hundred cars of pipe, about three million dollars with the couplings.",
  "The job: carry natural gas from Bow Island to Calgary.",
  "The next year, crews laid the line by hand, in just eighty-six days.",
  "That July, more than twelve thousand Calgarians came to watch the line's first flare lit.",
  "The company that built it became today's ATCO Gas.",
  "Did you know Calgary's gas once came all the way from Bow Island, yes or no?"];
const SEG = [[[0, "On this day in nineteen eleven,"], [2.09, "Calgary made the paper"], [3.93, "with what it called a world-record pipe order."]],   // caption times from the measured pauses
  [[0, "A hundred and fifteen years ago today,"], [2.49, "the Strathmore Standard reported it"], [4.9, "as the largest order for steel pipe"], [7.48, "ever placed by any firm in the world."]],
  [[0, "A Calgary firm had ordered"], [1.7, "twenty-five hundred cars of pipe,"], [4.18, "about three million dollars with the couplings."]],
  [[0, "The job:"], [1.0, "carry natural gas from Bow Island to Calgary."]],
  [[0, "The next year,"], [1.0, "crews laid the line by hand,"], [2.81, "in just eighty-six days."]],
  [[0, "That July,"], [1.13, "more than twelve thousand Calgarians"], [3.2, "came to watch the line's first flare lit."]],
  [[0, "The company that built it"], [1.5, "became today's ATCO Gas."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 8;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Strathmore & Bow Valley Standard, Dec 23, 1911, pp. 1, 3 · ' + ARCH;
const CREDIT3 = 'Strathmore & Bow Valley Standard, Dec 23, 1911, p. 3 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 23, 1911', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT3) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: assets/item.jpg 538x722 (article), assets/date.jpg 2610x675 (page 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg']]) IMG[k] = await M.loadImage(f); };
// printed lines in item.jpg (y bands): 0 head 19-39 · 1 "Calgary.—The largest order for steel" 53-69 · 2 "pipe ever placed by any firm in the" 82-99 · 3 "world has been let by a Calgary firm." 107-122
// 7 "hundred miles of pipe to carry natural" 213-228 · 8 "gas from Bow Island to Calgary. The" 237-255 · 12 "Penn., will run into about $3,000,000." 344-360 · 13 "There will be 2500 cars of pipe and" 370-386
// 19-21 "that the Canadian Western Natural / Gas, Light, Heat & Power company / will start to lay the pipe about April 1." 526-597
const L_ = (y0, y1, x0 = 8, x1 = 530) => [x0, y0 - 3, x1, y1 + 3];
const HL = { date: [[840, 598, 1920, 668]], head: [[40, 14, 500, 44]],
  record: [L_(53, 69, 92), L_(82, 99), L_(107, 122)], gas: [L_(213, 228, 268), L_(237, 255, 8, 418)],
  money: [L_(344, 360, 220)], cars: [L_(370, 386, 8, 418)], cw: [L_(526, 544, 160), L_(554, 571)] };

// ---------- drawn world ----------
// prairie: sky, low hills, snow; mono = black and white (hook), night = flare scene
function prairie(c, t, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), gy = o.ground || 1500, n = o.night || 0;
  const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, n ? T(14, 12, 22) : T(70, 52, 40)); g.addColorStop(.6, n ? T(40, 28, 34) : T(170, 120, 78)); g.addColorStop(1, n ? T(90, 54, 40) : T(232, 186, 120)); c.fillStyle = g; c.fillRect(-80, -80, W + 160, gy + 100);
  const r = M.rng(23); for (let i = 0; i < 5; i++) { const x = ((r() * 1500 + t * (10 + r() * 14)) % 1600) - 260, y = 330 + r() * 520, s = .7 + r() * .9; c.fillStyle = T(250, 236, 206, (n ? .05 : .14) + r() * .08); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 70 * s, y + Math.sin(k * 2) * 14, 110 * s, 40 * s, 0, 0, 7); c.fill(); } }
  c.fillStyle = n ? T(36, 28, 30) : T(150, 120, 92); c.beginPath(); c.moveTo(-80, gy); for (let x = -80; x <= W + 80; x += 40) c.lineTo(x, gy - 60 - 40 * Math.sin(x / 210 + 1) - 22 * Math.sin(x / 77)); c.lineTo(W + 80, gy); c.fill();
  const sg = c.createLinearGradient(0, gy, 0, H); sg.addColorStop(0, n ? T(70, 60, 66) : T(236, 228, 212)); sg.addColorStop(1, n ? T(30, 24, 26) : T(200, 186, 160)); c.fillStyle = sg; c.fillRect(-80, gy, W + 160, H - gy + 80); }
// a steam freight train of flat cars loaded with steel pipe (side view). x = locomotive front, moving left
function train(c, x, y, k, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cars = o.cars || 9, t = o.t || 0; c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = T(60, 50, 44); c.fillRect(-200, -6, 4600, 10);   // rails
  for (let i = 0; i < 46; i++) { c.fillStyle = T(80, 62, 44); c.fillRect(-200 + i * 100, 2, 60, 12); }
  // locomotive
  c.fillStyle = T(34, 30, 30); c.fillRect(0, -190, 300, 140); c.fillRect(210, -270, 110, 220); c.fillRect(40, -240, 44, 60); c.beginPath(); c.moveTo(30, -240); c.lineTo(94, -240); c.lineTo(82, -262); c.lineTo(42, -262); c.fill();
  c.beginPath(); c.moveTo(0, -60); c.lineTo(-50, -10); c.lineTo(20, -10); c.fill(); c.fillStyle = T(200, 170, 110, .85); c.fillRect(232, -250, 60, 50);
  for (const wx of [60, 150, 240]) { c.fillStyle = T(24, 20, 20); c.beginPath(); c.arc(wx, -30, 38, 0, 7); c.fill(); c.strokeStyle = T(140, 120, 100); c.lineWidth = 4; c.beginPath(); c.arc(wx, -30, 26, 0, 7); c.stroke(); const a = -t * 6; c.beginPath(); c.moveTo(wx, -30); c.lineTo(wx + Math.cos(a) * 26, -30 + Math.sin(a) * 26); c.stroke(); }
  // smoke puffs drifting back
  for (let i = 0; i < 7; i++) { const ph = ((t * .9 + i / 7) % 1), sx = 62 + ph * 520, sy = -280 - ph * 260 - Math.sin(i) * 20; c.fillStyle = T(230, 222, 210, .5 * (1 - ph)); c.beginPath(); c.ellipse(sx, sy, 40 + ph * 120, 30 + ph * 80, 0, 0, 7); c.fill(); }
  // flat cars with stacked pipe (ends drawn as rings)
  for (let j = 0; j < cars; j++) { const cx = 340 + j * 420; c.fillStyle = T(70, 50, 34); c.fillRect(cx, -70, 400, 26);
    for (const wx of [40, 110, 290, 360]) { c.fillStyle = T(24, 20, 20); c.beginPath(); c.arc(cx + wx, -32, 24, 0, 7); c.fill(); }
    for (let row = 0; row < 3; row++) for (let p = 0; p < 4 - row; p++) { const py = -96 - row * 44, px = cx + 18 + row * 22 + p * 0;
      const gg = c.createLinearGradient(0, py - 22, 0, py + 22); gg.addColorStop(0, T(150, 160, 168)); gg.addColorStop(.5, T(110, 120, 128)); gg.addColorStop(1, T(60, 66, 72)); c.fillStyle = gg; c.fillRect(px, py - 21 + 0, 364 - row * 44, 42); }
    for (let row = 0; row < 3; row++) for (let p = 0; p < 4 - row; p++) { const py = -96 - row * 44, px = cx + 18 + row * 22 + p * 88; if (px > cx + 360) continue; c.fillStyle = T(40, 44, 48); c.beginPath(); c.arc(px + 20, py, 20, 0, 7); c.fill(); c.strokeStyle = T(170, 178, 184); c.lineWidth = 4; c.beginPath(); c.arc(px + 20, py, 20, 0, 7); c.stroke(); }
    c.fillStyle = T(40, 32, 26); c.fillRect(cx + 400, -64, 20, 10); }
  c.restore(); }

// schematic map of southern Alberta: lon/lat to screen
const CAL = [-114.06, 51.05], BOW = [-111.38, 49.87];
function mapProj(o) { const s = o.s || 300, cx = o.cx || 540, cy = o.cy || 900, c0 = o.c0 || [-112.7, 50.45], kx = Math.cos(50.5 * Math.PI / 180); return ([lo, la]) => [cx + (lo - c0[0]) * s * kx, cy - (la - c0[1]) * s]; }
function gasMap(c, t, o = {}) { const n = o.night || 0, P = mapProj(o), p = o.draw ?? 1;
  const g = c.createRadialGradient(540, 900, 100, 540, 900, 1300); g.addColorStop(0, n ? '#2a1d10' : '#e8d4a6'); g.addColorStop(1, n ? '#0e0803' : '#b8995e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // parchment grid of townships (faint), 1 degree lines
  c.strokeStyle = n ? 'rgba(241,226,189,.06)' : 'rgba(90,60,30,.16)'; c.lineWidth = 2;
  for (let lo = -118; lo <= -108; lo += .5) { const a = P([lo, 47]), b = P([lo, 54]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  for (let la = 47; la <= 54; la += .5) { const a = P([-118, la]), b = P([-108, la]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  // stylised mountains to the west (decoration, no claim)
  const mx = P([-115.3, 50.4])[0]; c.fillStyle = n ? 'rgba(241,226,189,.10)' : 'rgba(90,60,30,.22)'; for (let i = 0; i < 18; i++) { const y = 120 + i * 100, x = mx - 60 + Math.sin(i * 1.7) * 40; c.beginPath(); c.moveTo(x - 70, y + 60); c.lineTo(x, y - 30); c.lineTo(x + 70, y + 60); c.fill(); }
  // the line (curved, schematic)
  const A = P(BOW), B = P(CAL), C1 = [A[0] - 60, A[1] - 380], C2 = [B[0] + 260, B[1] + 160];
  const bz = u => { const v = 1 - u; return [v * v * v * A[0] + 3 * v * v * u * C1[0] + 3 * v * u * u * C2[0] + u * u * u * B[0], v * v * v * A[1] + 3 * v * v * u * C1[1] + 3 * v * u * u * C2[1] + u * u * u * B[1]]; };
  if (p > 0) { c.save(); c.lineCap = 'round'; if (n) { c.shadowColor = GOLD; c.shadowBlur = 30; } c.strokeStyle = n ? GOLD : RUST; c.lineWidth = 14; c.setLineDash(n ? [] : [30, 16]); c.beginPath(); const N = 80; for (let i = 0; i <= N * p; i++) { const q = bz(i / N); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); c.restore();
    // gas pulses running along the line
    for (let k = 0; k < 4; k++) { const u = ((t * .35 + k / 4) % 1) * p, q = bz(u); c.fillStyle = n ? 'rgba(255,240,180,.9)' : 'rgba(255,214,120,.95)'; c.beginPath(); c.arc(q[0], q[1], 9, 0, 7); c.fill(); } }
  for (const [pt, lab, dx, big] of [[CAL, 'CALGARY', 0, 1], [BOW, 'BOW ISLAND', 0, 0]]) { const q = P(pt), pu = .6 + .4 * Math.sin(t * 5);
    if (n && big) { const rg = c.createRadialGradient(q[0], q[1], 4, q[0], q[1], 150); rg.addColorStop(0, `rgba(242,182,50,${.7 * pu})`); rg.addColorStop(1, 'rgba(242,182,50,0)'); c.fillStyle = rg; c.beginPath(); c.arc(q[0], q[1], 150, 0, 7); c.fill(); }
    c.fillStyle = n ? GOLD : INK; c.beginPath(); c.arc(q[0], q[1], big ? 20 : 16, 0, 7); c.fill(); c.strokeStyle = n ? '#fff' : CREAM; c.lineWidth = 5; c.stroke();
    M.chip(c, lab, q[0] + dx, q[1] - 86, { align: 'center', size: 40, weight: 800, bg: n ? GOLD : INK, color: n ? '#1a1208' : CREAM, alpha: o.labels ?? 1 }); }
  return { A, B }; }

// trench with pipe lowered by hand-winch tripods; silhouettes far away, no faces
function trench(c, t, o = {}) { prairie(c, t, { ground: 980 }); const vx = 540, vy = 960;
  c.fillStyle = '#6b4c2e'; c.beginPath(); c.moveTo(vx - 6, vy); c.lineTo(vx + 6, vy); c.lineTo(760, H + 40); c.lineTo(320, H + 40); c.closePath(); c.fill();
  c.fillStyle = '#3a2716'; c.beginPath(); c.moveTo(vx - 3, vy); c.lineTo(vx + 3, vy); c.lineTo(690, H + 40); c.lineTo(390, H + 40); c.closePath(); c.fill();
  c.fillStyle = '#9a7a52'; c.beginPath(); c.moveTo(vx - 8, vy); c.lineTo(vx - 30, vy); c.lineTo(80, H + 40); c.lineTo(300, H + 40); c.closePath(); c.fill();   // spoil heap
  const lay = o.lay ?? 1; // pipe laid in the trench (grows toward the viewer)
  c.strokeStyle = '#8f9aa2'; c.lineCap = 'butt'; for (let i = 0; i < 40; i++) { const u0 = i / 40, u1 = (i + .92) / 40; if (u1 > lay) break; const y0 = vy + (H - vy) * u0 * u0, y1 = vy + (H - vy) * u1 * u1; c.lineWidth = 6 + 120 * u0 * u0; c.beginPath(); c.moveTo(540, y0); c.lineTo(540, y1); c.stroke(); }
  // tripods along the trench with hanging pipe sections, and small figures
  for (const [u, side] of [[.42, -1], [.62, 1], [.8, -1]]) { const y = vy + (H - vy) * u * u, s = .3 + 1.4 * u * u, x = 540 + side * 160 * s; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#2a1d10'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(-90, 0); c.lineTo(0, -300); c.lineTo(90, 0); c.moveTo(0, -300); c.lineTo(30, 20); c.stroke(); const sw = Math.sin(t * 1.6 + u * 9) * 8, ly = -120 + 40 * Math.sin(t * .8 + u * 5);
    c.lineWidth = 3; c.beginPath(); c.moveTo(0, -300); c.lineTo(sw, ly); c.stroke(); c.fillStyle = '#7d8a92'; c.fillRect(-150 + sw, ly, 300, 34); c.fillStyle = '#3d454b'; c.beginPath(); c.ellipse(-150 + sw, ly + 17, 8, 17, 0, 0, 7); c.fill();
    for (const fx of [-140, 130]) { c.fillStyle = '#20160c'; c.beginPath(); c.arc(fx, -138, 16, 0, 7); c.fill(); c.fillRect(fx - 16, -122, 32, 74); c.fillRect(fx - 14, -50, 11, 50); c.fillRect(fx + 3, -50, 11, 50); c.fillRect(fx - 20, -104, 6, 50); c.save(); c.translate(fx + 16, -110); c.rotate(-.7 + .2 * Math.sin(t * 3 + fx)); c.fillRect(0, 0, 6, 52); c.restore(); }
    c.restore(); } }

// gas flare at night over a drawn town edge, crowd silhouettes
function flare(c, t, o = {}) { prairie(c, t, { ground: 1380, night: 1 }); const fx = 560, fy = 1190, h = (o.h ?? 1) * 640;
  // glow
  const gl = c.createRadialGradient(fx, fy - h * .5, 40, fx, fy - h * .5, 900); gl.addColorStop(0, `rgba(255,170,70,${.55 * (o.h ?? 1)})`); gl.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  // stack
  c.fillStyle = '#1a120a'; c.fillRect(fx - 18, fy, 36, 200); c.fillRect(fx - 34, fy + 180, 68, 30);
  // flame: layered flickering tongues
  if (h > 0) for (let L = 0; L < 3; L++) { const w = [150, 100, 54][L], col = [FLAME, '#ffd36a', '#fff4d0'][L]; c.fillStyle = col; c.beginPath(); c.moveTo(fx - w * .5, fy);
    const N = 18; for (let i = 0; i <= N; i++) { const u = i / N, yy = fy - h * (1 - L * .18) * u, ww = w * (1 - u) * (1 + .25 * M.noise(t * 6 + u * 4 + L * 7)), xx = fx + 30 * M.noise(t * 3 + u * 2 + L) * u; c.lineTo(xx - ww * .5, yy); }
    for (let i = N; i >= 0; i--) { const u = i / N, yy = fy - h * (1 - L * .18) * u, ww = w * (1 - u) * (1 + .25 * M.noise(t * 6 + u * 4 + L * 7 + 3)), xx = fx + 30 * M.noise(t * 3 + u * 2 + L) * u; c.lineTo(xx + ww * .5, yy); }
    c.closePath(); c.fill(); }
  // town edge (generic low buildings) and crowd
  c.fillStyle = '#120c08'; const r = M.rng(41); let x = -40; while (x < W + 40) { const w = 70 + r() * 90, hh = 60 + r() * 140; if (Math.abs(x + w / 2 - fx) > 140) { c.fillRect(x, 1380 - hh, w, hh); c.beginPath(); c.moveTo(x - 6, 1380 - hh); c.lineTo(x + w / 2, 1380 - hh - 40); c.lineTo(x + w + 6, 1380 - hh); c.fill(); } x += w + 14; }
  const cr = o.crowd ?? 1; if (cr > 0) { const rr = M.rng(77); for (let i = 0; i < 160; i++) { const px = rr() * (W + 80) - 40, row = rr(), py = 1520 + row * 380, s = .6 + row * 1.1; if (rr() > cr) continue; c.fillStyle = `rgba(10,6,4,${.85 + row * .15})`; c.beginPath(); c.arc(px, py - 70 * s, 13 * s, 0, 7); c.fill(); c.beginPath(); c.moveTo(px - 20 * s, py + 40 * s); c.lineTo(px - 16 * s, py - 54 * s); c.lineTo(px + 16 * s, py - 54 * s); c.lineTo(px + 20 * s, py + 40 * s); c.fill(); if (i % 3 === 0) { c.fillRect(px - 14 * s, py - 92 * s, 28 * s, 8 * s); c.fillRect(px - 9 * s, py - 104 * s, 18 * s, 14 * s); } } } }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, z = o.thumb ? 1.04 : 1 + .035 * t; c.save(); c.translate(CX, 1400); c.scale(z, z); c.translate(-CX, -1400);
  prairie(c, t, { mono, ground: 1440 }); train(c, o.thumb ? 60 : 240 - t * 200, 1600, 1.35, { mono, t, cars: 9 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1020); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.4, 'rgba(0,0,0,.62)'); g.addColorStop(.8, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1020);
  stamp(c, '“WORLD\'S RECORD”', CX - 10, o.thumb ? 1080 : 1110, M.seg(T, 1.45, 1.67, 'inCubic'), { size: 84, rot: -.05, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 23, 1911', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'A Calgary firm had placed', T, CX, 640, { t0: -.9, every: .05, size: 70, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, "the world's largest", T, CX, 724, { t0: -.9, every: .05, size: 74, maxW: 1040, color: GOLD });
  M.kinetic(c, 'steel pipe order.', T, CX, 812, { t0: -.9, every: .05, size: 74, maxW: 1040, color: GOLD }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const dim = (c, a) => { c.fillStyle = `rgba(12,7,3,${a})`; c.fillRect(0, 0, W, H); };
  const topShade = (c, h = 900, a = .8) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(16,9,3,${a})`); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: page 1 nameplate + date, then the article heading
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 2610, 675], cy: 560, z0: .4, z1: .41, rot: -.01, drop: [0, .4], seed: 3, hl: [[HL.date, H_(t, .4, 1.0)]] });
      clip(c, t, d, D, { img: 'item', src: [0, 0, 538, 130], cy: 960, z0: 1.9, z1: 1.96, rot: .01, drop: [.3, .75], seed: 21, hl: [[HL.head, H_(t, .75, D * .75)]] });
      pill(c, 'PAGE 3 · SATURDAY', CX, 1130, M.seg(t, .2, .5, 'linear'), { size: 50 }); credit(c, CREDIT); vfx(c, info); } },
  // 1 THE CLAIM, as printed
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[1].sceneDur, sp = sc[1].speech, d = drift(info.t, 1);
      c.save(); c.translate(0, 80); hookArt(c, t + 3, { sepia: true }); c.restore(); dim(c, .5);
      clip(c, t, d, D, { src: [0, 0, 538, 130], cy: 800, z0: 1.9, z1: 1.97, rot: -.006, drop: [.05, .5], seed: 9, hl: [[HL.head, H_(t, .5, 1.2)], [HL.record, H_(t, sp * .45, sp * .97)]] });
      pill(c, '115 YEARS AGO TODAY', CX, 330, M.seg(t, .1, .4, 'linear'), { size: 62 }); note(c, 'as printed, Dec 23, 1911', 1150, M.seg(t, sp * .4, sp * .5, 'linear'));
      dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 2 THE ORDER: 2,500 cars of pipe, about $3,000,000
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, d = drift(info.t, 1);
      prairie(c, t + 4, { ground: 1240 }); train(c, 900 - (t * 260 % 840) - 840, 1330, .8, { t, cars: 12 }); train(c, 900 - (t * 260 % 840), 1330, .8, { t, cars: 12 });
      topShade(c, 1000, .82);
      const p = M.seg(t, sp * .2, sp * .5, 'linear'); if (p > 0) { M.counter(c, 2500, p, CX, 300, { size: 170, color: '#fff', slam: true, accent: GOLD }); M.text(c, 'CARS OF PIPE', CX, 482, { size: 64, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      clip(c, t, d, D, { src: [0, 335, 538, 62], cy: 720, z0: 1.9, z1: 1.94, rot: .006, drop: [sp * .5, sp * .7], seed: 13, hl: [[HL.money, H_(t, sp * .62, sp * .8)], [HL.cars, H_(t, sp * .8, sp * .98)]] });
      pill(c, 'ABOUT $3,000,000 WITH COUPLINGS', CX, 900, M.seg(t, sp * .7, sp * .8, 'linear'), { size: 46, bg: GOLD }); dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 3 THE JOB: Bow Island to Calgary
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = drift(info.t, 1);
      gasMap(c, t, { s: 360, cx: 540, cy: 920, draw: M.seg(t, sp * .3, sp * .95, 'inOutSine') }); topShade(c, 720, .78);
      clip(c, t, d, D, { src: [0, 205, 538, 58], cy: 420, z0: 1.85, z1: 1.9, rot: -.006, drop: [.05, .45], seed: 17, hl: [[HL.gas, H_(t, sp * .3, sp * .9)]] });
      pill(c, 'NATURAL GAS', CX, 1560, M.seg(t, sp * .4, sp * .5, 'linear'), { size: 56, bg: GOLD }); dl(c, 'drawn map · not the exact route', 60, 1506); credit(c); vfx(c, info); } },
  // 4 BUILT BY HAND IN 86 DAYS
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur, sp = sc[4].speech; const z = 1 + .04 * t; c.save(); c.translate(540, 1100); c.scale(z, z); c.translate(-540, -1100);
      trench(c, t, { lay: M.seg(t, 0, D, 'linear') }); c.restore(); topShade(c, 860, .8);
      pill(c, '1912', CX, 320, M.seg(t, .05, .3, 'linear'), { size: 66, bg: GOLD }); pill(c, 'LAID BY HAND', CX, 430, M.seg(t, sp * .3, sp * .4, 'linear'), { size: 56 });
      const p = M.seg(t, sp * .55, sp * .95, 'outCubic'); if (p > 0) { M.counter(c, 86, p, CX, 520, { size: 170, color: '#fff', slam: true, accent: GOLD }); M.text(c, 'DAYS', CX, 702, { size: 64, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      dl(c, 'drawn illustration', 60, 1506); M.source(c, 'Alberta Energy Regulator; Wikipedia, History of the petroleum industry in Canada (natural gas)', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 5 FIRST FLARE, JULY 1912
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[5].sceneDur, sp = sc[5].speech;
      flare(c, t, { h: M.seg(t, sp * .55, sp * .8, 'outBack'), crowd: M.seg(t, .1, sp * .5, 'linear') }); topShade(c, 760, .75);
      pill(c, 'JULY 1912', CX, 320, M.seg(t, .05, .3, 'linear'), { size: 66, bg: GOLD });
      const p = M.seg(t, sp * .2, sp * .5, 'outCubic'); if (p > 0) { M.counter(c, 12000, p, CX, 450, { size: 150, color: '#fff', suffix: '+', slam: true, accent: GOLD }); M.text(c, 'CALGARIANS CAME TO WATCH', CX, 612, { size: 50, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      dl(c, 'drawn illustration', 60, 1506); M.source(c, 'Alberta Energy Regulator, "Building it old school: Alberta\'s first pipeline"', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 6 TODAY
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[6].sceneDur, sp = sc[6].speech, z = M.lerp(300, 360, M.ease.inOutCubic(cl(t / D)));
      gasMap(c, t + 5, { s: z, cx: 540, cy: 1000, night: 1, draw: 1 }); topShade(c, 760, .85);
      pill(c, 'TODAY', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 62, bg: CREAM });
      M.chip(c, 'CANADIAN WESTERN NATURAL GAS', CX, 430, { align: 'center', size: 42, weight: 800, bg: CREAM, color: INK, alpha: M.seg(t, .2, .5, 'linear') });
      M.text(c, '↓', CX, 492, { size: 70, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, sp * .4, sp * .5, 'linear') });
      pill(c, 'ATCO GAS', CX, 610, M.seg(t, sp * .55, sp * .65, 'linear'), { size: 76, bg: GOLD });
      dl(c, 'drawn map · not the exact route', 60, 1506); M.source(c, 'ATCO (2012); Calgary Heritage Initiative; The Canadian Encyclopedia', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 7 CLOSING QUESTION
  { dur: sc[7].sceneDur, draw: (c, t, info) => { flare(c, t + 3, { h: 1, crowd: 1 }); const g = c.createLinearGradient(0, 0, 0, 1050); g.addColorStop(0, 'rgba(12,7,3,.82)'); g.addColorStop(.75, 'rgba(12,7,3,.62)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1050);
      M.kinetic(c, 'Did you know?', t, CX, 300, { every: .07, size: 112, maxW: 1000, color: GOLD });
      M.kinetic(c, "Calgary's gas once came", t, CX, 440, { t0: .3, every: .05, size: 66, maxW: 1040 });
      M.kinetic(c, 'all the way from', t, CX, 520, { t0: .6, every: .05, size: 66, maxW: 1040 });
      M.kinetic(c, 'Bow Island.', t, CX, 600, { t0: .8, every: .05, size: 66, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 720, { t0: 1.1, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1560, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1584, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1664, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 8; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and the train chug are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.6, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .35, sfx: 'thud', gain: -13 }, { t: HOOK + .75, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .4, sfx: 'thud', gain: -13 }, { t: T(1) + SD(1) * .45, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + SD(2) * .2, sfx: 'ticks', dur: SD(2) * .3, gain: -17 }, { t: T(2) + SD(2) * .5, sfx: 'ping', gain: -11 }, { t: T(2) + SD(2) * .72, sfx: 'pop', gain: -12 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + SD(3) * .4, sfx: 'pop', gain: -12 }, { t: T(3) + SD(3) * .95, sfx: 'ping', gain: -11 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -15 }, { t: T(4) + SD(4) * .3, sfx: 'thud', gain: -13 }, { t: T(4) + SD(4) * .55, sfx: 'ticks', dur: SD(4) * .4, gain: -17 }, { t: T(4) + SD(4) * .95, sfx: 'ping', gain: -11 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -16 }, { t: T(5) + SD(5) * .2, sfx: 'ticks', dur: SD(5) * .3, gain: -18 }, { t: T(5) + SD(5) * .56, sfx: 'swell', gain: -13 },
  { t: T(6) - .1, sfx: 'whoosh', gain: -16 }, { t: T(6) + SD(6) * .58, sfx: 'ping', gain: -11 }, { t: T(7) - .1, sfx: 'swell', gain: -15 } ];
