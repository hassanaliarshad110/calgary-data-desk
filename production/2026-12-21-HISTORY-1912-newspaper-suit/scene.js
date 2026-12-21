/* Calgary Insight · CALGARY, ON THIS DAY: Dec 21, 1912 ("Off to walk the world in a suit of newspapers.").
 * Series look (sepia film, the real scans as torn clippings with printed words highlighted as read), a drawn walker in newsprint on a turning globe.
 * Scans: Edmonton Daily Bulletin, Sat Dec 21, 1912, p. 1 (assets/masthead.jpg, head.jpg, item.jpg; IA EDH_1912122101) and Thu Dec 11, 1913, p. 9 (follow.jpg; IA EDH_1913121101), Peel's Prairie Provinces.
 * Land outlines: Natural Earth 1:110m (public domain), assets/land110.json. Calgary map: motion/geo/calgary_base.json (OpenStreetMap, City of Calgary Open Data).
 * Every word on screen maps to the claims table (packages/2026-12-21-HISTORY-1912-newspaper-suit.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', WOOD = '#7a4f28', VIOLET = '#6b4a8a';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

// rectangles (one per printed line) covering words a..b of a word list
function rects(list, a, b, pad = 4) { const out = []; let cur = null;
  for (let i = a; i <= b; i++) { const [, l, t, r, bt] = list[i]; if (cur && l < cur[2] - 40) { out.push(cur); cur = null; }
    if (!cur) cur = [l, t, r, bt]; else { cur[0] = Math.min(cur[0], l); cur[1] = Math.min(cur[1], t); cur[2] = Math.max(cur[2], r); cur[3] = Math.max(cur[3], bt); } }
  if (cur) out.push(cur); return out.map(([l, t, r, bt]) => [l - pad, t - pad, r + pad, bt + pad]); }
function scanClip(c, img, o) {
  if (!img || (o.alpha ?? 1) <= 0) return; const [sx, sy, sw, sh] = o.src || [0, 0, img.width, img.height];
  c.save(); c.globalAlpha *= o.alpha ?? 1; if (o.win) { M.rr(c, o.win[0], o.win[1], o.win[2], o.win[3], 10); c.clip(); }
  c.translate(o.cx, o.cy); c.rotate(o.rot || 0); const z = o.zoom || 1; c.scale(z, z); c.translate(-((o.fx ?? sx + sw / 2) - sx), -((o.fy ?? sy + sh / 2) - sy));
  const m = 14 / z, r = M.rng(o.seed || 1916), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
  c.beginPath(); c.moveTo(X0 + j(), Y0 + j()); for (let x = X0 + step; x < X1; x += step) c.lineTo(x, Y0 + j()); c.lineTo(X1 + j(), Y0 + j());
  for (let y = Y0 + step; y < Y1; y += step) c.lineTo(X1 + j(), y); c.lineTo(X1 + j(), Y1 + j());
  for (let x = X1 - step; x > X0; x -= step) c.lineTo(x, Y1 + j()); c.lineTo(X0 + j(), Y1 + j());
  for (let y = Y1 - step; y > Y0; y -= step) c.lineTo(X0 + j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 40 / z; c.shadowOffsetY = 16 / z; c.fillStyle = o.mono ? '#e9e9e9' : PAPER; c.fill(); c.restore(); c.clip();
  c.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = o.mono ? '#e4e4e4' : '#f0dcae'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  const g = c.createRadialGradient(sw / 2, sh / 2, Math.min(sw, sh) * .2, sw / 2, sh / 2, Math.max(sw, sh) * .75); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.35)'); c.fillStyle = g; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  for (const [rs, p] of (o.hl || [])) { if (p <= 0) continue; const n = rs.length; rs.forEach(([l, t, rr, b], k) => { const pp = Math.max(0, Math.min(1, p * n - k)); if (pp <= 0) return;
    c.fillStyle = 'rgba(255,196,40,.85)'; c.fillRect(l - sx, t - sy, (rr - l) * pp, b - t); }); }
  c.globalCompositeOperation = 'source-over'; c.restore();
}

// ---------- backdrop: dark desk, huge faint clock ring turning (far layer) ----------
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function bg(c, T, o = {}) {
  const mono = o.mono, g = c.createRadialGradient(CX, 760, 60, CX, 860, 1250);
  g.addColorStop(0, mono ? '#3a3a3a' : '#4a3520'); g.addColorStop(.55, mono ? '#1b1b1b' : '#22170c'); g.addColorStop(1, mono ? '#050505' : '#0c0703'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + (o.dx || 0), 820 + (o.dy || 0)); c.rotate(T * .035); c.globalAlpha = o.ring ?? .07; c.strokeStyle = mono ? '#fff' : CREAM; c.fillStyle = mono ? '#fff' : CREAM;
  c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 640, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 500, 0, 7); c.stroke();
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-2, -632, i % 5 ? 3 : 8, i % 5 ? 26 : 52); c.restore(); }
  c.font = serif(96, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { c.save(); c.rotate(i * Math.PI / 6); c.fillText(r, 0, -560); c.restore(); });
  c.restore();
}
// ---------- old-film finish: flicker, scratches, dust, hair ----------
function vfx(c, info) {
  const f = info.frame, r = M.rng(f * 131 + 7), fl = .035 + .05 * Math.abs(M.noise(f * .9)) + (r() < .06 ? .08 : 0);
  c.save(); c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H);
  const r2 = M.rng(Math.floor(f / 2) * 977 + 3), n = r2() < .75 ? 1 + Math.floor(r2() * 3) : 0;
  for (let i = 0; i < n; i++) { const x = r2() * W, a = .1 + r2() * .22; c.fillStyle = r2() < .7 ? `rgba(255,244,214,${a})` : `rgba(0,0,0,${a + .1})`; c.fillRect(x, 0, 1 + r2() * 2, H); }
  for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 4; c.fillStyle = r() < .5 ? `rgba(0,0,0,${.35 + r() * .4})` : `rgba(255,244,214,${.25 + r() * .4})`; c.beginPath(); c.ellipse(x, y, s, s * (.5 + r()), r() * 3, 0, 7); c.fill(); }
  if (r() < .1) { c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2; const x = r() * W, y = r() * H; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40 - r() * 80, y + 30, x + 60 - r() * 120, y + 70, x + 30 - r() * 60, y + 120); c.stroke(); }
  c.restore();
}
const drift = (t, a = 1, seed = 0) => M.drift(t, a, .3, seed);
const H_ = (t, a, b) => M.seg(t, a, b, 'linear');
const below = (c, a, fn) => { if (a <= 0) return; c.save(); c.globalAlpha *= a; fn(); c.restore(); };


// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }

// ================= story: Dec 21, 1912: off to walk the world in a suit of newspapers =================
const DUR = [4.893, 6.696, 6.562, 3.769, 6.295, 8.781, 5.791, 2.606];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen twelve, Calgary had a man ready to walk the world.", "A hundred and fourteen years ago today, the Edmonton Bulletin said he'd leave in a suit of newspapers.", "He'd walk about forty thousand kilometres without a dollar, and he couldn't beg, borrow or steal.", "The wager? A section of land in northern Alberta.", "His route? Ottawa, Europe, India, Australia, Peru, Mexico, and back to Calgary.", "Almost a year later, the paper said his honeymoon walk around the world was on hold, after about eleven thousand kilometres.", "His full goal, today? Every regional pathway in Calgary, about forty times.", "Would you walk it for the land, yes or no?"];
const SEG = [[[0, "On this day in nineteen twelve,"], [2.34, "Calgary had a man ready to walk the world."]],   // caption times in seconds from the measured pauses
  [[0, "A hundred and fourteen years ago today,"], [2.77, "the Edmonton Bulletin said"], [4.25, "he'd leave in a suit of newspapers."]],
  [[0, "He'd walk about forty thousand kilometres"], [2.65, "without a dollar,"], [3.86, "and he couldn't beg, borrow or steal."]],
  [[0, "The wager?"], [1.34, "A section of land in northern Alberta."]],
  [[0, "His route? Ottawa, Europe,"], [2.54, "India, Australia, Peru,"], [4.42, "Mexico, and back to Calgary."]],
  [[0, "Almost a year later, the paper said"], [2.5, "his honeymoon walk around the world was on hold,"], [6.04, "after about eleven thousand kilometres."]],
  [[0, "His full goal, today?"], [1.79, "Every regional pathway in Calgary,"], [4.35, "about forty times."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .15, tail: 1.4 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Daily Bulletin, Dec 21, 1912, p. 1 · ' + ARCH, CREDIT13 = 'Edmonton Daily Bulletin, Dec 11, 1913, p. 9 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 21, 1912', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scan images and highlight boxes (pixels of the assets) ----------
const IMG = {}; let LAND = [];
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['mast', 'assets/masthead.jpg'], ['item', 'assets/item.jpg'], ['head', 'assets/head.jpg'], ['follow', 'assets/follow.jpg']]) IMG[k] = await M.loadImage(f);
  LAND = (await (await fetch('assets/land110.json')).json()).map(rg => { let add = 0; return rg.map((q, i) => { if (i) { const d = q[0] - rg[i - 1][0]; if (d > 180) add -= 360; else if (d < -180) add += 360; } return [q[0] + add, q[1]]; }); }); buildTex(); buildGlobe(true); buildGlobe(false); };
const HL = { date: [[960, 222, 1762, 264]], head: [[28, 18, 952, 152], [238, 176, 1264, 316]],
  suit: [[34, 170, 1255, 236], [30, 250, 1042, 316]], walk: [[30, 330, 1256, 398], [26, 408, 700, 476]], rules: [[770, 408, 1256, 476], [22, 488, 1252, 558]],
  wager: [[878, 570, 1256, 634], [24, 638, 1254, 700], [24, 704, 456, 766]],
  f1: [[26, 30, 1216, 150], [172, 182, 1268, 298]], f2: [[86, 530, 1216, 604], [430, 618, 858, 692]] };
const tone = (mono, r, g, b, a = 1) => { if (!mono) return `rgba(${r},${g},${b},${a})`; const v = Math.round(.35 * r + .5 * g + .15 * b); return `rgba(${v},${v},${v},${a})`; };
const cl = v => Math.max(0, Math.min(1, v));

// ---------- newsprint texture (meaningless drawn lines, no real page) ----------
const TEX = {};
function buildTex() { for (const mono of [true, false]) { const b = document.createElement('canvas'); b.width = 420; b.height = 560; const x = b.getContext('2d'), T = (r, g, bb, a) => tone(mono, r, g, bb, a), r = M.rng(1912);
  x.fillStyle = T(240, 226, 190); x.fillRect(0, 0, 420, 560); for (let col = 0; col < 4; col++) { const X = 8 + col * 104; let y = 8; x.fillStyle = T(60, 42, 22, .5); x.fillRect(X + 98, 0, 1.6, 560);
    while (y < 555) { const k = r(); if (k < .28) { x.fillStyle = T(36, 24, 12, .92); const n = 1 + Math.floor(r() * 2); for (let i = 0; i < n; i++) { let px = X; while (px < X + 84) { const w = 8 + r() * 20; x.fillRect(px, y, Math.min(w, X + 90 - px), 11); px += w + 5; } y += 17; } y += 4; }
      else if (k < .34) { x.fillStyle = T(120, 96, 62, .8); x.fillRect(X, y, 90, 52); x.fillStyle = T(60, 42, 22, .7); x.beginPath(); x.moveTo(X, y + 52); x.lineTo(X + 34, y + 18); x.lineTo(X + 58, y + 40); x.lineTo(X + 74, y + 26); x.lineTo(X + 90, y + 52); x.fill(); y += 60; }
      else { const n = 4 + Math.floor(r() * 7); for (let i = 0; i < n; i++) { x.fillStyle = T(70, 52, 30, .62); let px = X; const end = i === n - 1 ? X + 40 : X + 90; while (px < end) { const w = 5 + r() * 14; x.fillRect(px, y, Math.min(w, end - px), 3.6); px += w + 3; } y += 7.6; } y += 7; } } }
  TEX[mono] = b; } }
function news(c, mono, rot = 0, s = 1, dx = 0, dy = 0) { const p = c.createPattern(TEX[!!mono], 'repeat'); p.setTransform(new DOMMatrix().translate(dx, dy).rotate(rot).scale(s)); return p; }

// ---------- globe: orthographic view baked once, turned as a disc under his feet ----------
const GL = {};
function buildGlobe(mono) { const N = 1500, R = N / 2 - 4, b = document.createElement('canvas'); b.width = b.height = N; const x = b.getContext('2d'), T = (r, g, bb, a) => tone(mono, r, g, bb, a), l0 = -98 * Math.PI / 180, p0 = 24 * Math.PI / 180;
  const pr = (lo, la) => { const l = lo * Math.PI / 180 - l0, p = la * Math.PI / 180; const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l); let X = Math.cos(p) * Math.sin(l), Y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l); if (z < 0) { const h = Math.hypot(X, Y) || 1; X /= h; Y /= h; } return [N / 2 + X * R, N / 2 - Y * R, z]; };
  x.save(); x.beginPath(); x.arc(N / 2, N / 2, R, 0, 7); x.clip(); const g = x.createRadialGradient(N * .4, N * .3, 40, N / 2, N / 2, R); g.addColorStop(0, T(150, 122, 84)); g.addColorStop(1, T(74, 54, 32)); x.fillStyle = g; x.fillRect(0, 0, N, N);
  x.strokeStyle = T(240, 220, 170, .22); x.lineWidth = 2; for (let la = -75; la <= 75; la += 15) { x.beginPath(); let on = false; for (let lo = -180; lo <= 180; lo += 4) { const q = pr(lo, la); if (q[2] < 0) { on = false; continue; } on ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); on = true; } x.stroke(); } for (let lo = -180; lo < 180; lo += 15) { x.beginPath(); let on = false; for (let la = -88; la <= 88; la += 4) { const q = pr(lo, la); if (q[2] < 0) { on = false; continue; } on ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); on = true; } x.stroke(); }
  for (const ring of LAND) { let any = false; x.beginPath(); ring.forEach(([lo, la], i) => { const q = pr(lo, la); any = any || q[2] > 0; i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); if (!any) continue; x.closePath(); x.fillStyle = T(232, 204, 146); x.fill(); x.strokeStyle = T(70, 44, 18, .9); x.lineWidth = 4; x.stroke(); }
  const s = x.createRadialGradient(N * .42, N * .24, N * .1, N / 2, N / 2, R); s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(.7, 'rgba(0,0,0,.12)'); s.addColorStop(1, 'rgba(0,0,0,.62)'); x.fillStyle = s; x.fillRect(0, 0, N, N); x.restore(); GL[mono] = b; }

// ---------- the walker, facing right. Origin = ground under the hips; about 700 units tall ----------
function seg(c, x0, y0, x1, y1, w0, w1, fill, mono, o = {}) { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); c.save(); c.translate(x0, y0); c.rotate(a); c.beginPath(); c.moveTo(0, -w0); c.lineTo(L, -w1); c.arc(L, 0, w1, -Math.PI / 2, Math.PI / 2); c.lineTo(0, w0); c.arc(0, 0, w0, Math.PI / 2, Math.PI * 1.5); c.closePath();
  c.fillStyle = fill; c.fill(); if (o.dark) { c.fillStyle = `rgba(0,0,0,${o.dark})`; c.fill(); } const g = c.createLinearGradient(0, -w0, 0, w0); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.34)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(20,10,4,.85)'; c.lineWidth = 4; c.stroke(); c.restore(); }
function boot(c, x, y, a, mono, dk = 0) { const T = (r, g, b, q) => tone(mono, r, g, b, q); c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = T(58 - dk, 34 - dk * .6, 18 - dk * .3); c.strokeStyle = T(16, 8, 2); c.lineWidth = 4; c.beginPath(); c.moveTo(-24, -40); c.lineTo(20, -40); c.lineTo(24, -14); c.bezierCurveTo(50, -12, 74, -4, 74, 14); c.lineTo(-26, 14); c.closePath(); c.fill(); c.stroke(); c.fillStyle = T(20, 10, 4); c.fillRect(-27, 12, 102, 9); c.strokeStyle = T(200, 160, 100, .7); c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(2, -34 + i * 9); c.lineTo(20, -31 + i * 9); c.stroke(); } c.restore(); }
function walker(c, x, y, k, ph, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), F = o.plain ? T(74, 52, 32) : null, tx = (rot, s = .9, dx = 0) => F || news(c, m, rot, s, dx, dx * .7); c.save(); c.translate(x, y); c.scale(k, k);
  const bob = -Math.abs(Math.sin(ph)) * 12, hip = [0, -318 + bob], sh = [22, -560 + bob]; const leg = (p, dk) => { const th = Math.sin(p) * .52, kn = .1 + .85 * Math.max(0, Math.cos(p)), K = [hip[0] + Math.sin(th) * 160, hip[1] + Math.cos(th) * 160], s2 = th - kn, A = [K[0] + Math.sin(s2) * 150, K[1] + Math.cos(s2) * 150]; boot(c, A[0], A[1] + 10, -s2 * .55, m, dk ? 16 : 0); seg(c, K[0], K[1], A[0] - Math.sin(s2) * 22, A[1] - Math.cos(s2) * 22, 37, 29, tx(80, .8, 40), m, { dark: dk }); seg(c, hip[0], hip[1], K[0], K[1], 50, 38, tx(86, .8, 90), m, { dark: dk }); };
  const arm = (p, dk) => { const a = Math.sin(p) * .55, E = [sh[0] + Math.sin(a) * 112, sh[1] + 22 + Math.cos(a) * 112], b = a + .55, Hd = [E[0] + Math.sin(b) * 104, E[1] + Math.cos(b) * 104]; c.fillStyle = T(214, 164, 118); c.strokeStyle = T(60, 32, 14); c.lineWidth = 4; c.beginPath(); c.arc(Hd[0] + Math.sin(b) * 22, Hd[1] + Math.cos(b) * 22, 22, 0, 7); c.fill(); c.stroke(); seg(c, E[0], E[1], Hd[0], Hd[1], 31, 26, tx(70, .75, 20), m, { dark: dk }); seg(c, sh[0], sh[1] + 22, E[0], E[1], 38, 32, tx(76, .75, 160), m, { dark: dk }); return Hd; };
  arm(ph + Math.PI, .34); leg(ph + Math.PI, .34); leg(ph, 0);
  // jacket: ragged paper hem, lapels, buttons
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 22; c.beginPath(); c.moveTo(-46, sh[1] - 6); c.bezierCurveTo(-20, sh[1] - 34, 62, sh[1] - 34, 82, sh[1] + 2); c.bezierCurveTo(112, sh[1] + 90, 96, hip[1] - 90, 84, hip[1] + 34); const n = 9; for (let i = 0; i <= n; i++) c.lineTo(84 - i * (168 / n), hip[1] + 44 + (i % 2 ? 22 : -2) + Math.sin(ph * 2 + i) * 4); c.bezierCurveTo(-96, hip[1] - 70, -78, sh[1] + 100, -46, sh[1] - 6); c.closePath(); c.fillStyle = tx(4, .95, 0); c.fill(); c.restore();
  let g = c.createLinearGradient(-90, 0, 100, 0); g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(.5, 'rgba(0,0,0,.04)'); g.addColorStop(1, 'rgba(255,255,255,.1)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(20,10,4,.9)'; c.lineWidth = 5; c.stroke();
  c.lineWidth = 4; c.beginPath(); c.moveTo(60, sh[1] - 18); c.lineTo(46, sh[1] + 96); c.lineTo(84, sh[1] + 60); c.moveTo(48, sh[1] + 96); c.lineTo(54, hip[1] + 40); c.stroke(); c.fillStyle = T(40, 24, 10); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(66, sh[1] + 122 + i * 44, 7, 0, 7); c.fill(); }
  // scarf, head (generic face), paper hat
  c.fillStyle = T(148, 44, 32); c.strokeStyle = T(50, 12, 8); c.lineWidth = 4; c.beginPath(); c.ellipse(24, sh[1] - 28, 46, 22, .05, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-14, sh[1] - 26); c.quadraticCurveTo(-70, sh[1] - 40 + Math.sin(ph * 2) * 10, -128, sh[1] - 14 + Math.sin(ph * 2 + 1) * 14); c.lineTo(-122, sh[1] + 14 + Math.sin(ph * 2 + 1) * 14); c.quadraticCurveTo(-60, sh[1] - 8, -8, sh[1] - 8); c.closePath(); c.fill(); c.stroke();
  const hy = sh[1] - 92; c.fillStyle = T(222, 172, 126); c.strokeStyle = T(60, 32, 14); c.beginPath(); c.moveTo(-26, hy - 40); c.lineTo(66, hy - 40); c.bezierCurveTo(72, hy - 20, 70, hy - 12, 74, hy - 4); c.lineTo(92, hy + 14); c.lineTo(74, hy + 20); c.bezierCurveTo(74, hy + 50, 58, hy + 62, 30, hy + 62); c.bezierCurveTo(-14, hy + 60, -30, hy + 10, -26, hy - 40); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = T(70, 42, 20); c.beginPath(); c.moveTo(-30, hy - 40); c.lineTo(8, hy - 40); c.lineTo(4, hy + 4); c.lineTo(-10, hy + 22); c.bezierCurveTo(-28, hy + 10, -34, hy - 14, -30, hy - 40); c.fill(); c.fillStyle = T(206, 150, 106); c.beginPath(); c.ellipse(2, hy + 6, 11, 16, 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = '#120a04'; c.beginPath(); c.ellipse(52, hy - 8, 6, o.blink ? 1.5 : 8, 0, 0, 7); c.fill(); c.lineWidth = 5; c.beginPath(); c.moveTo(38, hy - 25); c.lineTo(64, hy - 22); c.stroke(); c.fillStyle = T(70, 42, 20); c.beginPath(); c.moveTo(84, hy + 28); c.quadraticCurveTo(60, hy + 18, 38, hy + 34); c.quadraticCurveTo(62, hy + 40, 84, hy + 28); c.fill();
  c.save(); c.translate(20, hy - 42); c.rotate(-.05); c.beginPath(); c.moveTo(-84, 4); c.lineTo(100, 4); c.lineTo(76, -42); c.lineTo(8, -118); c.lineTo(-60, -42); c.closePath(); c.fillStyle = tx(-8, .9, 60); c.fill(); g = c.createLinearGradient(-80, 0, 100, 0); g.addColorStop(0, 'rgba(0,0,0,.34)'); g.addColorStop(1, 'rgba(255,255,255,.08)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(20,10,4,.9)'; c.lineWidth = 5; c.stroke(); c.beginPath(); c.moveTo(-60, -42); c.lineTo(76, -42); c.stroke(); c.restore();
  const Hd = arm(ph, 0); if (!o.nostick) { const lean = Math.sin(ph) * .22; c.save(); c.translate(Hd[0], Hd[1]); c.rotate(-.12 + lean * .4); c.strokeStyle = T(46, 26, 10); c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -70); c.lineTo(0, -Hd[1] - 6); c.stroke(); c.strokeStyle = T(134, 88, 44); c.lineWidth = 8; c.stroke(); c.restore(); c.fillStyle = T(222, 172, 126); c.strokeStyle = T(60, 32, 14); c.lineWidth = 4; c.beginPath(); c.arc(Hd[0], Hd[1] + 4, 22, 0, 7); c.fill(); c.stroke(); }
  c.restore(); }
// one loose newspaper sheet, folded and turning in the wind
function sheet(c, x, y, s, a, fl, mono, al = 1) { if (al <= 0) return; c.save(); c.globalAlpha *= al; c.translate(x, y); c.rotate(a); c.scale(s, s * (.35 + .65 * Math.abs(Math.cos(fl)))); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fillStyle = news(c, mono, 0, .55, 0, 0); c.beginPath(); c.moveTo(-90, -120); c.quadraticCurveTo(0, -134 + Math.sin(fl * 2) * 14, 90, -118); c.lineTo(88, 120); c.quadraticCurveTo(0, 106 + Math.sin(fl * 2) * 14, -92, 122); c.closePath(); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = `rgba(0,0,0,${.12 + .2 * Math.abs(Math.sin(fl))})`; c.fill(); c.restore(); }
function sheets(c, t, mono, n = 7, y0 = 300, y1 = 1500, sp = 190) { const r = M.rng(44); for (let i = 0; i < n; i++) { const v = sp * (.7 + r() * .7), s = .5 + r() * .6, L = 1500, x = W + 200 - ((t * v + r() * L) % L), y = M.lerp(y0, y1, (i + r() * .6) / n) + Math.sin(t * 1.7 + i * 2) * 46; sheet(c, x, y, s, Math.sin(t * .9 + i) * .7, t * 2.4 + i * 1.3, mono); } }

// ---------- hook picture ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, T = (r, g, b, a) => tone(mono, r, g, b, a), z = o.thumb ? 1 : 1 + .02 * t; c.save(); c.translate(CX, 1400); c.scale(z, z); c.translate(-CX, -1400);
  let g = c.createLinearGradient(0, -80, 0, 1500); g.addColorStop(0, T(84, 60, 34)); g.addColorStop(.55, T(150, 112, 66)); g.addColorStop(1, T(224, 184, 118)); c.fillStyle = g; c.fillRect(-120, -120, W + 240, H + 240);
  c.save(); c.translate(540, 2130); c.rotate(t * .05); for (let i = 0; i < 40; i += 2) { c.fillStyle = T(255, 232, 180, .13); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2600, i * Math.PI / 20, (i + 1) * Math.PI / 20); c.fill(); } c.restore();
  sheets(c, t + 3, mono, 5, 860, 1420, 260);
  const R = 660, top = 1452; c.save(); c.translate(540, top + R); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 60; c.beginPath(); c.arc(0, 0, R - 2, 0, 7); c.fillStyle = '#000'; c.fill(); c.shadowColor = 'transparent'; c.rotate(.12 - t * .16); c.drawImage(GL[mono], -R, -R, R * 2, R * 2); c.restore();
  c.save(); c.globalAlpha *= .35; c.fillStyle = '#000'; c.beginPath(); c.ellipse(520, top + 8, 170, 16, 0, 0, 7); c.fill(); c.restore();
  walker(c, 520, top - 14, .765, o.thumb ? .95 : t * 5.2 + .95, { mono, blink: !o.thumb && t > 2.1 && t < 2.22 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(0,0,0,.36)'); g.addColorStop(.3, 'rgba(0,0,0,.56)'); g.addColorStop(.72, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
  const p = M.seg(T, 1.45, 1.67, 'inCubic'); if (p > 0) { c.save(); c.translate(CX - 10, o.thumb ? 1488 : 1600); c.rotate(-.05); const k = M.lerp(2.1, 1, p); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 2); M.rr(c, -440, -138, 880, 276, 18); c.fillStyle = 'rgba(250,244,230,.96)'; c.fill(); c.strokeStyle = '#a3241a'; c.lineWidth = 12; c.stroke(); const q = (s, y, z) => M.text(c, s, 0, y, { size: z, weight: 800, align: 'center', base: 'middle', color: '#a3241a', shadow: false }); q('ABOUT 40,000 KM.', -72, 92); q('NO MONEY.', 22, 104); q('25,000 miles, converted', 98, 36); c.restore(); }
  st(c, 'ON THIS DAY IN CALGARY', CX, 306, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 21, 1912', CX, 376, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'Off to walk the world', T, CX, 562, { t0: -.9, every: .05, size: 82, maxW: 1060, color: '#f4f4f4' });
  M.kinetic(c, 'in a suit of newspapers.', T, CX, 658, { t0: -.9, every: .05, size: 80, maxW: 1060, color: GOLD }); }

// ---------- scene 1: snowy prairie street at dusk; sheets fly in and become the suit ----------
function townDusk(c, t, sp = 0) { let g = c.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#1d1208'); g.addColorStop(.6, '#5a3c1e'); g.addColorStop(1, '#c08d4c'); c.fillStyle = g; c.fillRect(0, 0, W, H); const off = t * sp; const r = M.rng(12);
  c.fillStyle = 'rgba(60,38,18,.9)'; for (let i = 0; i < 26; i++) { const w = 90 + r() * 110, h = 110 + r() * 170, x = ((i * 150 - off * .35) % 3900 + 3900) % 3900 - 300; c.fillStyle = `rgba(${58 + r() * 20},${36 + r() * 12},${16 + r() * 8},1)`; if (r() < .5) { c.beginPath(); c.moveTo(x, 1240); c.lineTo(x, 1240 - h); c.lineTo(x + w / 2, 1240 - h - 46); c.lineTo(x + w, 1240 - h); c.lineTo(x + w, 1240); c.fill(); } else { c.fillRect(x, 1240 - h, w, h); c.fillRect(x - 6, 1240 - h - 14, w + 12, 20); } for (let k = 0; k < 4; k++) { c.fillStyle = r() < .7 ? 'rgba(255,214,130,.85)' : 'rgba(20,10,4,.6)'; c.fillRect(x + 16 + (k % 2) * (w - 56), 1240 - h + 34 + Math.floor(k / 2) * 60, 24, 32); } }
  g = c.createLinearGradient(0, 1236, 0, H); g.addColorStop(0, '#d8bd8c'); g.addColorStop(.3, '#a98553'); g.addColorStop(1, '#3a2410'); c.fillStyle = g; c.fillRect(0, 1236, W, H - 1236); for (let i = 0; i < 70; i++) { const y = 1262 + Math.pow(r(), 1.6) * 650, k = (y - 1236) / 680, L = 1700, x = ((r() * L - off * (.7 + k * 1.6)) % L + L) % L - 300; c.fillStyle = `rgba(60,36,14,${.12 + k * .22})`; c.fillRect(x, y, 80 + 240 * k, 4 + 9 * k); } }
// ---------- scene 3: forest and survey lines from above; one square lit ----------
let LANDTOP = null;
function landTop(c, t, D) { if (!LANDTOP) { LANDTOP = document.createElement('canvas'); LANDTOP.width = 1500; LANDTOP.height = 2300; const x = LANDTOP.getContext('2d'), r = M.rng(640); x.fillStyle = '#4b3518'; x.fillRect(0, 0, 1500, 2300); for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${120 + r() * 50},${86 + r() * 36},${40 + r() * 20},.35)`; x.beginPath(); x.ellipse(r() * 1500, r() * 2300, 80 + r() * 220, 50 + r() * 140, r() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 9000; i++) { const X = r() * 1500, Y = r() * 2300; if (M.noise(X * .006 + 9) + M.noise(Y * .005 + 40) < -.55) continue; const s = 5 + r() * 9; const q = r(); x.fillStyle = `rgba(${28 + q * 46},${21 + q * 34},${8 + q * 14},.92)`; x.beginPath(); x.moveTo(X, Y - s * 1.7); x.lineTo(X + s, Y + s); x.lineTo(X - s, Y + s); x.fill(); }
    x.strokeStyle = '#d9b678'; x.lineWidth = 46; x.lineCap = 'round'; x.beginPath(); x.moveTo(-40, 1900); x.bezierCurveTo(420, 1700, 300, 1340, 640, 1500); x.bezierCurveTo(1000, 1660, 1040, 1300, 1560, 1420); x.stroke(); x.strokeStyle = '#8a6430'; x.lineWidth = 34; x.stroke(); }
  const z = M.lerp(1.0, 1.12, M.seg(t, 0, D, 'inOutSine')), q = 420, gx = 330, gy = 1010; c.save(); c.translate(540, 1010); c.scale(z, z); c.translate(-540, -1010); c.drawImage(LANDTOP, -210, -190);
  const p = M.seg(t, .2, D * .4, 'inOutCubic'); c.strokeStyle = 'rgba(255,232,180,.6)'; c.lineWidth = 4; c.setLineDash([22, 12]); for (let i = -3; i < 5; i++) { c.beginPath(); c.moveTo(gx + i * q, -200); c.lineTo(gx + i * q, -200 + 2400 * p); c.stroke(); c.beginPath(); c.moveTo(-200, gy - 210 + i * q); c.lineTo(-200 + 1500 * p, gy - 210 + i * q); c.stroke(); } c.setLineDash([]);
  const l = M.seg(t, D * .42, D * .55, 'outBack'); if (l > 0) { c.save(); c.globalAlpha = Math.min(1, l); c.shadowColor = 'rgba(255,200,70,.9)'; c.shadowBlur = 60; c.fillStyle = 'rgba(255,200,70,.34)'; c.fillRect(gx, gy - 210, q, q); c.strokeStyle = GOLD; c.lineWidth = 14; c.strokeRect(gx, gy - 210, q, q); c.shadowColor = 'transparent'; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { c.fillStyle = CREAM; c.fillRect(gx + a * q - 11, gy - 210 + b * q - 11, 22, 22); } c.restore(); } c.restore(); }

// ---------- scene 4: antique world map, the printed route draws itself ----------
const RT = [[-114.1, 51, 'CALGARY', .0], [-75.7, 45.4, 'OTTAWA', .2], [-2, 53, '', .25], [13, 47, 'EUROPE', .285], [72.9, 19, '', .385], [88.4, 22.6, 'INDIA', .405], [114, 1, '', .44], [143, -6, '', .465], [134, -25, 'AUSTRALIA', .49], [174, -41, '', .525], [18.5, -34, 'THE CAPE', .56], [-56.2, -34.9, '', .585], [-71.6, -33, '', .598], [-77.1, -12, 'PERU', .612], [-79.5, 9, '', .655], [-99, 19.4, 'MEXICO', .705], [-108, 38, '', .77], [-123.1, 49.3, '', .83], [-114.1, 51, '', .9]];
const KX = 5.3, mercY = la => { const p = Math.max(-62, Math.min(80, la)) * Math.PI / 180; return Math.log(Math.tan(Math.PI / 4 + p / 2)) * 180 / Math.PI; };
const LABD = { CALGARY: [0, -92], OTTAWA: [40, 40], EUROPE: [10, -110], INDIA: [-20, -120], AUSTRALIA: [0, 44], 'THE CAPE': [0, 40], PERU: [-76, -96], MEXICO: [-90, -88] };
let MAPB = null; const MX = lo => (lo + 200) * KX, MY = la => 1000 - mercY(la) * 5.9;
function buildMap() { MAPB = document.createElement('canvas'); MAPB.width = Math.ceil(420 * KX); MAPB.height = 2000; const x = MAPB.getContext('2d'); x.fillStyle = '#b08a52'; x.fillRect(0, 0, MAPB.width, 2000); const r = M.rng(9); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < .5 ? '90,60,26' : '236,206,150'},${.03 + r() * .06})`; x.beginPath(); x.ellipse(r() * MAPB.width, r() * 2000, 10 + r() * 90, 4 + r() * 30, r(), 0, 7); x.fill(); }
  x.strokeStyle = 'rgba(70,44,18,.32)'; x.lineWidth = 2; for (let lo = -200; lo <= 220; lo += 20) { x.beginPath(); x.moveTo(MX(lo), 0); x.lineTo(MX(lo), 2000); x.stroke(); } for (let y = 40; y < 2000; y += 106) { x.beginPath(); x.moveTo(0, y); x.lineTo(MAPB.width, y); x.stroke(); }
  for (const wrap of [-360, 0, 360]) for (const ring of LAND) { if (ring.every(p => p[1] < -60)) continue; x.beginPath(); ring.forEach(([lo, la], i) => i ? x.lineTo(MX(lo + wrap), MY(la)) : x.moveTo(MX(lo + wrap), MY(la))); x.closePath(); x.fillStyle = '#ecd6a4'; x.shadowColor = 'rgba(60,34,10,.55)'; x.shadowBlur = 14; x.fill(); x.shadowBlur = 0; x.strokeStyle = '#4a2c10'; x.lineWidth = 3; x.stroke(); }
  for (let i = 0; i < 90; i++) { const X = r() * MAPB.width, Y = 1420 + r() * 560; x.strokeStyle = 'rgba(70,44,18,.32)'; x.lineWidth = 3; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + 14, Y - 12, X + 28, Y); x.quadraticCurveTo(X + 42, Y - 12, X + 56, Y); x.stroke(); } }
function routeAt(u) { let i = 0; while (i < RT.length - 2 && u >= RT[i + 1][3]) i++; const a = RT[i], b = RT[i + 1], f = cl((u - a[3]) / (b[3] - a[3])); return { i, f, x: M.lerp(MX(a[0]), MX(b[0]), f), y: M.lerp(MY(a[1]), MY(b[1]), f) }; }
function route(c, t, D) { if (!MAPB) buildMap(); const u = cl(t / D), h = routeAt(u); let cam = 0, n = 0; for (let k = -12; k <= 12; k++) { cam += routeAt(cl(u + k * .012)).x; n++; } cam = Math.max(540, Math.min(MAPB.width - 540, cam / n)); c.save(); c.translate(540 - cam, -60 + 0); c.drawImage(MAPB, 0, 0);
  c.lineJoin = c.lineCap = 'round'; const path = () => { c.beginPath(); RT.slice(0, h.i + 1).forEach((p, i) => i ? c.lineTo(MX(p[0]), MY(p[1])) : c.moveTo(MX(p[0]), MY(p[1]))); c.lineTo(h.x, h.y); }; c.strokeStyle = 'rgba(250,240,214,.9)'; c.lineWidth = 17; path(); c.stroke(); c.strokeStyle = '#a3241a'; c.lineWidth = 9; path(); c.stroke();
  RT.forEach(([lo, la, nm, at]) => { if (u < at) return; const X = MX(lo), Y = MY(la); c.fillStyle = '#a3241a'; c.beginPath(); c.arc(X, Y, nm ? 15 : 9, 0, 7); c.fill(); c.strokeStyle = '#fbf0d6'; c.lineWidth = 4; c.stroke(); if (nm) { const p = cl((u - at) / .035), [dx, dy] = LABD[nm]; M.chip(c, nm, X + dx, Y + dy, { align: 'center', size: 46, weight: 800, bg: nm === 'CALGARY' ? GOLD : INK, color: nm === 'CALGARY' ? INK : CREAM, alpha: p }); } });
  c.fillStyle = GOLD; c.beginPath(); c.arc(h.x, h.y, 20 + 4 * Math.sin(t * 12), 0, 7); c.fill(); c.strokeStyle = '#4a1a08'; c.lineWidth = 5; c.stroke(); c.restore(); }

// ---------- scene 5: resting boots and the paper hat on the desk ----------
function resting(c, t) { c.save(); c.translate(0, 0); const g = c.createLinearGradient(0, 1600, 0, H); g.addColorStop(0, 'rgba(90,58,26,0)'); g.addColorStop(1, 'rgba(110,72,34,.55)'); c.fillStyle = g; c.fillRect(0, 1500, W, H - 1500); for (const [x, y, k, a] of [[300, 1790, 3.1, -.03], [560, 1830, 3.3, .03]]) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(24, 22, 64, 9, 0, 0, 7); c.fill(); boot(c, 0, 0, a, false); c.restore(); }
  c.translate(880, 1800); c.rotate(.12); c.scale(1.25, 1.25); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.beginPath(); c.moveTo(-100, 4); c.lineTo(110, 4); c.lineTo(84, -46); c.lineTo(8, -128); c.lineTo(-70, -46); c.closePath(); c.fillStyle = news(c, false, -8, .9); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(20,10,4,.9)'; c.lineWidth = 5; c.stroke(); c.beginPath(); c.moveTo(-70, -46); c.lineTo(84, -46); c.stroke(); c.restore(); }

// ---------- scene 6: today's Calgary at night, dots walk the river lines ----------
let RIV = null;
function cityNight(c, t, D) { const G = window.GEO, k = .0372 * (1 + .03 * t / D), ox = 540, oy = 905, P = ([x, y]) => [ox + (x + 1500) * k, oy - (y - 1200) * k]; const g = c.createRadialGradient(540, 900, 80, 540, 900, 1300); g.addColorStop(0, '#4c351b'); g.addColorStop(1, '#150c05'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.lineJoin = c.lineCap = 'round'; c.beginPath(); for (const pl of G.boundary) for (const ring of (Array.isArray(pl[0][0]) ? pl : [pl])) ring.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.fillStyle = 'rgba(150,108,56,.42)'; c.fill('evenodd'); c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
  c.strokeStyle = 'rgba(241,226,189,.16)'; c.lineWidth = 3; for (const rd of G.roads) for (const ln of (rd.lines || [])) { c.beginPath(); ln.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); }
  if (!RIV) { RIV = []; for (const rv of G.rivers) { if (!/Bow|Elbow|Fish|Nose/.test(rv.name)) continue; for (const ln of rv.lines) { let L = 0; const cum = [0]; for (let i = 1; i < ln.length; i++) { L += Math.hypot(ln[i][0] - ln[i - 1][0], ln[i][1] - ln[i - 1][1]); cum.push(L); } if (L > 1500) RIV.push({ ln, cum, L, big: /Bow|Elbow/.test(rv.name) }); } } }
  for (const r of RIV) { c.beginPath(); r.ln.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.strokeStyle = 'rgba(255,214,130,.3)'; c.lineWidth = r.big ? 20 : 12; c.stroke(); c.strokeStyle = '#ffe2a0'; c.lineWidth = r.big ? 8 : 5; c.stroke(); }
  for (const r of RIV) { const n = Math.max(1, Math.round(r.L / 3600)); for (let j = 0; j < n; j++) { const s = ((j / n + t * .035) % 1) * r.L; let i = 1; while (i < r.cum.length - 1 && r.cum[i] < s) i++; const f = (s - r.cum[i - 1]) / Math.max(1, r.cum[i] - r.cum[i - 1]), q = P([M.lerp(r.ln[i - 1][0], r.ln[i][0], f), M.lerp(r.ln[i - 1][1], r.ln[i][1], f)]); c.save(); c.shadowColor = '#fff'; c.shadowBlur = 18; c.fillStyle = '#fff'; c.beginPath(); c.arc(q[0], q[1], 8, 0, 7); c.fill(); c.restore(); } } }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: 540 + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK; sheets(c, t + 9, false, 4, 1560, 1900, 120);
      clip(c, t, d, D, { img: 'head', src: [0, 0, 1276, 340], cy: 940, z0: .81, z1: .84, rot: .012, drop: [.35, .8], seed: 21, hl: [[HL.head, H_(t, .8, D)]] });
      clip(c, t, d, D, { img: 'mast', src: [430, 0, 1700, 269], cy: 600, z0: .6, z1: .62, rot: -.012, drop: [0, .4], seed: 3, hl: [[HL.date, H_(t, .5, 1.0)]] });
      pill(c, 'PAGE 1, SATURDAY MORNING', CX, 340, M.seg(t, .15, .45, 'linear'), { size: 50 }); credit(c); vfx(c, info); } },
  // 1 THE SUIT
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[1].sceneDur, d = drift(info.t, 1), f = D * .56, on = M.seg(t, f, f + .9, 'inOutCubic'); townDusk(c, t, 0);
      const wx = 540, wy = 1640, k = 1.0, ph = Math.PI + .25 + Math.sin(t * 1.4) * .05; walker(c, wx, wy, k, ph, { plain: true, nostick: true }); if (on > 0) { c.save(); c.beginPath(); c.rect(0, wy - 800 * on, W, 900 * on + 20); c.clip(); walker(c, wx, wy, k, ph, { nostick: true }); c.restore(); }
      const r = M.rng(77); for (let i = 0; i < 10; i++) { const a = r() * 6.28, st0 = f - 1.1 + i * .13, p = M.seg(t, st0, st0 + .9, 'inCubic'); if (p <= 0 || p >= 1) continue; const X = 540 + Math.cos(a) * 1000 * (1 - p), Y = 1330 + Math.sin(a) * 1000 * (1 - p) + (r() - .5) * 300 * p; sheet(c, X, Y, .9 - .5 * p, a + p * 5, p * 9, false); }
      clip(c, t, d, D, { src: [0, 158, 1262, 322], cy: 580, z0: .82, z1: .845, rot: -.006, drop: [.05, .5], seed: 9, hl: [[HL.suit, H_(t, D * .42, D * .94)]] });
      pill(c, '114 YEARS AGO TODAY', CX, 316, M.seg(t, .1, .4, 'linear'), { size: 62 }); dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 2 THE RULES
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, d = drift(info.t, 1); townDusk(c, t, 210); walker(c, 540, 1720, .98, t * 4.6, {});
      c.fillStyle = 'rgba(20,11,4,.35)'; c.fillRect(0, 560, W, 420);
      clip(c, t, d, D, { src: [0, 322, 1262, 238], cy: 420, z0: .83, z1: .845, rot: .005, seed: 11, hl: [[HL.walk, H_(t, sp * .1, sp * .62)], [HL.rules, H_(t, sp * .6, sp * .95)]] });
      const p = M.seg(t, sp * .1, sp * .4, 'outCubic'), v = Math.round(40000 * p / 500) * 500; M.text(c, 'ABOUT ' + v.toLocaleString('en-CA') + ' KM', CX, 566, { size: 112, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 8), shadow: 20 }); note(c, 'on foot · 25,000 miles, converted', 700, M.seg(t, sp * .3, sp * .42, 'linear'));
      [['NO BEGGING', .72], ['NO BORROWING', .81], ['NO STEALING', .9]].forEach(([s, a], i) => pill(c, s, [205, 530, 865][i] , 790 + (i === 1 ? 0 : 0), M.seg(t, sp * a, sp * a + .25, 'linear'), { size: 38, bg: CREAM, color: RUST })); dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 3 THE PRIZE
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, d = drift(info.t, 1); landTop(c, t, D);
      clip(c, t, d, D, { src: [0, 562, 1262, 210], cy: 412, z0: .83, z1: .845, rot: -.005, seed: 13, hl: [[HL.wager, H_(t, .3, D * .85)]] });
      pill(c, 'THE WAGER', CX, 548, M.seg(t, .15, .4, 'linear'), { size: 64, bg: GOLD }); below(c, M.seg(t, D * .5, D * .62, 'linear'), () => { M.text(c, 'ONE SECTION', 540, 916, { size: 62, weight: 800, align: 'center', color: '#fff', shadow: 18 }); M.text(c, 'OF LAND', 540, 982, { size: 62, weight: 800, align: 'center', color: '#fff', shadow: 18 }); M.text(c, 'about 2.6 km²', 540, 1058, { size: 48, weight: 800, align: 'center', color: GOLD, shadow: 18 }); });
      dl(c, 'drawn illustration · 1 square mile, converted', 60, 1506); credit(c); vfx(c, info); } },
  // 4 THE ROUTE
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].speech; route(c, t, D); const g = c.createLinearGradient(0, 0, 0, 460); g.addColorStop(0, 'rgba(16,9,3,.7)'); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 460); pill(c, 'THE PLANNED ROUTE', CX, 316, M.seg(t, .1, .4, 'linear'), { size: 66, bg: GOLD }); dl(c, 'route line is schematic · land: Natural Earth', 60, 1506); credit(c); vfx(c, info); } },
  // 5 A YEAR LATER
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const sp = sc[5].speech, D = sc[5].sceneDur, d = desk(c, info); resting(c, t);
      clip(c, t, d, D, { img: 'follow', src: [0, 6, 1271, 700], cy: 700, z0: .8, z1: .825, rot: .006, drop: [.05, .5], seed: 17, hl: [[HL.f1, H_(t, sp * .28, sp * .5)], [HL.f2, H_(t, sp * .72, sp * .96)]] });
      pill(c, 'DEC 11, 1913', CX, 308, M.seg(t, .15, .45, 'linear'), { size: 66 }); stamp(c, 'TRIP ON HOLD', 540, 708, M.seg(t, sp * .59, sp * .62, 'inCubic'), { size: 60, rot: -.03 });
      pill(c, 'REPORTED: ABOUT 11,000 KM', CX, 1030, M.seg(t, sp * .74, sp * .78, 'linear'), { size: 58, bg: GOLD }); note(c, '7,000 miles, converted · walk begun that spring', 1140, M.seg(t, sp * .8, sp * .86, 'linear')); note(c, 'We found no report that he finished.', 1506, M.seg(t, sp * .64, sp * .7, 'linear'), { size: 40, bg: CREAM, color: INK, bgAlpha: 1 }); credit(c, CREDIT13); vfx(c, info); } },
  // 6 TODAY
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const sp = sc[6].speech, D = sc[6].sceneDur; cityNight(c, t, D); const g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(16,9,3,.8)'); g.addColorStop(.7, 'rgba(16,9,3,.55)'); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 620);
      pill(c, 'THE 1912 PLAN: ABOUT 40,000 KM', CX, 304, M.seg(t, .05, .3, 'linear'), { size: 52, bg: CREAM }); M.text(c, 'ABOUT 1,000 KM OF', CX, 416, { size: 68, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, sp * .3, sp * .38, 'linear') }); M.text(c, 'REGIONAL PATHWAYS', CX, 490, { size: 74, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, sp * .4, sp * .48, 'linear') });
      const n = Math.max(1, Math.round(40 * M.seg(t, sp * .64, sp * .9, 'inOutCubic'))); if (t > sp * .62) { c.save(); c.translate(CX, 1010); const k = M.lerp(.7, 1, M.seg(t, sp * .62, sp * .72, 'outBack')); c.scale(k, k); M.text(c, '× ' + n, 0, 0, { size: 300, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: 60 }); c.restore(); }
      dl(c, 'dots follow the rivers; not a pathway map', 60, 1506); credit(c, 'City of Calgary, Pathways and trails · Map © OpenStreetMap contributors · City Open Data'); vfx(c, info); } },
  // 7 CLOSING QUESTION
  { dur: sc[7].sceneDur, draw: (c, t, info) => { const D = sc[7].sceneDur; hookArt(c, t, { sepia: true }); const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(12,7,3,.75)'); g.addColorStop(.7, 'rgba(12,7,3,.6)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1000);
      M.kinetic(c, 'Would you walk it', t, CX, 330, { every: .07, size: 104, maxW: 1000 }); M.kinetic(c, 'for the land,', t, CX, 440, { t0: .5, every: .07, size: 104, maxW: 1000 }); M.kinetic(c, 'yes or no?', t, CX, 556, { t0: 1.0, every: .08, size: 128, maxW: 1000, highlight: ['yes', 'no'], accent: GOLD });
      const a = M.seg(t, 1.5, 1.9, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.78)'; M.rr(c, CX - 400, 1560, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1584, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1664, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 8; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and footsteps are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.65, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .35, sfx: 'thud', gain: -13 }, { t: HOOK + .75, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .4, sfx: 'thud', gain: -13 }, { t: T(1) + SD(1) * .5, sfx: 'whoosh', gain: -12 }, { t: T(1) + SD(1) * .74, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + SD(2) * .46, sfx: 'pop', gain: -12 }, ...[.72, .81, .9].map(f => ({ t: T(2) + SD(2) * f, sfx: 'stamp', gain: -13 })),
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + SD(3) * .48, sfx: 'stamp', gain: -9 }, { t: T(4) - .1, sfx: 'whoosh', gain: -15 }, ...[.2, .285, .405, .49, .612, .705].map(f => ({ t: T(4) + SD(4) * f, sfx: 'pop', gain: -14 })), { t: T(4) + SD(4) * .9, sfx: 'ping', gain: -11 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -15 }, { t: T(5) + .4, sfx: 'thud', gain: -12 }, { t: T(5) + SD(5) * .615, sfx: 'stamp', gain: -8 }, { t: T(5) + SD(5) * .76, sfx: 'pop', gain: -12 },
  { t: T(6) - .1, sfx: 'whoosh', gain: -16 }, { t: T(6) + SD(6) * .6, sfx: 'ticks', dur: SD(6) * .3, gain: -17 }, { t: T(6) + SD(6) * .92, sfx: 'ping', gain: -10 }, { t: T(7) - .1, sfx: 'swell', gain: -15 } ];
