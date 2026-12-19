/* Calgary Insight · CALGARY, ON THIS DAY: Dec 19, 1901 ("A Calgary paper wanted pennies gone.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read), full-frame shop counter and drawn one-cent coins.
 * Scan: The Weekly Herald (Calgary), Thu Dec 19, 1901, p. 1 nameplate (assets/masthead.jpg) and p. 2 editorial "Not Wanted." (assets/item.jpg, 2x), IA CAH_1901121901, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-19-HISTORY-1901-pennies-not-wanted.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3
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

// ================= story: Dec 19, 1901 — "Not Wanted.": the paper against pennies =================
const DUR = [4.843, 3.704, 6.165, 4.629, 3.557, 6.592, 4.177, 3.328, 2.368];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh one, a Calgary paper wanted pennies gone.", "The Weekly Herald called them a nuisance which nobody wants.", "A hundred and twenty-five years ago today, it said the Bank of Montreal had brought them in.", "It checked with merchants, and found nobody who had asked for the coins.", "It thought Calgary was the first western town to get them.", "Then, in nineteen oh five, Eaton's shipped pennies to Winnipeg, and soon they were all over the West.", "It took until twenty thirteen for Canada to stop handing them out.", "Today, cash totals are rounded to the nearest nickel.", "Do you miss the penny, yes or no?"];
const SEGF = [[[0, "On this day in nineteen oh one,"], [.45, "a Calgary paper wanted pennies gone."]],
  [[0, "The Weekly Herald called them"], [.42, "a nuisance which nobody wants."]],
  [[0, "A hundred and twenty-five years ago today,"], [.4, "it said the Bank of Montreal had brought them in."]],
  [[0, "It checked with merchants,"], [.36, "and found nobody who had asked for the coins."]],
  [[0, "It thought Calgary was the first western town to get them."]],
  [[0, "Then, in nineteen oh five,"], [.26, "Eaton's shipped pennies to Winnipeg,"], [.62, "and soon they were all over the West."]],
  [[0, "It took until twenty thirteen"], [.45, "for Canada to stop handing them out."]],
  [[0, "Today, cash totals are rounded to the nearest nickel."]], [[0, ""]]];
const SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Weekly Herald, Calgary, Dec 19, 1901, p. 2 · Peel's Prairie Provinces, U of A / Internet Archive";
const TCE = "Source: The Canadian Encyclopedia / Maclean's, A Penny Dropped";
const GOV = 'Sources: Government of Canada, Feb 4, 2013; Bank of Canada Museum';

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 19, 1901', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y, s) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -40, 940, 80, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 36, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => { c.save(); c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, 206, 36, 8); c.fill(); M.text(c, s, x, y, { size: 22, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };

// ---------- scan images and highlight boxes (pixels of assets/item.jpg and masthead.jpg) ----------
const IMG = {};
window.PRELOAD = async () => { for (const [k, f] of [['mast', 'assets/masthead.jpg'], ['item', 'assets/item.jpg']]) IMG[k] = await M.loadImage(f); };
const HL = { date: [[1228, 326, 2496, 374]], head: [[314, 18, 846, 76]],
  bank: [[574, 254, 1122, 306], [12, 326, 1120, 380], [12, 394, 746, 446]],
  ask: [[840, 394, 1118, 446], [12, 462, 1120, 514], [12, 534, 1120, 586], [12, 590, 1114, 640]],
  first: [[534, 1380, 1104, 1432], [2, 1436, 1106, 1490], [2, 1494, 1104, 1548], [2, 1552, 268, 1604]],
  nuis: [[876, 1662, 1104, 1716], [0, 1720, 1104, 1774]] };

// ---------- the coin: ONE CENT 1901 in a beaded circle, leafy vine around it (generic engine drawing) ----------
let COIN = null;
function coinFace() { if (COIN) return COIN; const R = 400, cv = document.createElement('canvas'); cv.width = cv.height = R * 2; const c = cv.getContext('2d'); c.translate(R, R);
  let g = c.createRadialGradient(-R * .35, -R * .4, R * .1, 0, 0, R); g.addColorStop(0, '#f0b184'); g.addColorStop(.45, '#bf7140'); g.addColorStop(1, '#74391a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R - 2, 0, 7); c.fill();
  c.lineWidth = 16; c.strokeStyle = '#e0986a'; c.beginPath(); c.arc(0, 0, R - 12, 0, 7); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#5a2a10'; c.beginPath(); c.arc(0, 0, R - 24, 0, 7); c.stroke();
  const bead = (r, n, s) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * r, y = Math.sin(a) * r; c.fillStyle = '#5a2a10'; c.beginPath(); c.arc(x + 1.5, y + 2, s, 0, 7); c.fill(); c.fillStyle = '#f3bd92'; c.beginPath(); c.arc(x - 1, y - 1, s * .8, 0, 7); c.fill(); } };
  bead(R - 40, 110, 6); bead(218, 72, 6.5);
  const leaf = s => { c.beginPath(); const P = [[0, 0], [-14, -8], [-40, -4], [-34, -22], [-52, -42], [-30, -42], [-26, -58], [-12, -48], [0, -84], [12, -48], [26, -58], [30, -42], [52, -42], [34, -22], [40, -4], [14, -8]]; P.forEach((p, i) => i ? c.lineTo(p[0] * s, p[1] * s) : c.moveTo(p[0] * s, p[1] * s)); c.closePath(); };
  const N = 16; for (const [dx, dy, col, lw] of [[2, 3, '#5a2a10', 12], [-1, -1, '#f0b48a', 7]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (let i = 0; i <= 320; i++) { const a = i / 320 * Math.PI * 2, r = 290 + Math.sin(a * N / 2) * 22; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r + dx, Math.sin(a) * r + dy); } c.stroke(); }
  for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2, out = i % 2 ? 1 : -1, r = 290 + Math.sin(a * N / 2) * 22; c.save(); c.rotate(a); c.translate(r, 0); c.rotate(out > 0 ? Math.PI / 2 : -Math.PI / 2); c.translate(0, out > 0 ? 4 : 4); leaf(.66); c.save(); c.translate(3, 4); c.fillStyle = '#5a2a10'; c.fill(); c.restore(); c.fillStyle = '#e8a87c'; c.fill(); c.strokeStyle = '#8c4a22'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -48); c.stroke(); c.restore(); }
  c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [s, y, z] of [['ONE', -108, 96], ['CENT', 0, 112], ['1901', 108, 92]]) { c.font = `700 ${z}px "Gelasio", serif`; c.fillStyle = '#4e230c'; c.fillText(s, 4, y + 5); c.fillStyle = '#f8cba6'; c.fillText(s, -1, y - 1); }
  return COIN = cv; }
let SHD = null, SMALL = null;   // cached soft shadow and a small copy of the face (fast to draw by the hundred)
function shadowDisc() { if (SHD) return SHD; const cv = document.createElement('canvas'); cv.width = cv.height = 472; const c = cv.getContext('2d'); c.filter = 'blur(12px)'; c.fillStyle = '#000'; c.beginPath(); c.arc(236, 236, 200, 0, 7); c.fill(); return SHD = cv; }
function smallFace() { if (SMALL) return SMALL; const cv = document.createElement('canvas'); cv.width = cv.height = 260; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(coinFace(), 0, 0, 260, 260); return SMALL = cv; }
function coin(c, x, y, r, o = {}) { const f = r < 130 ? smallFace() : coinFace(); c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x, y); const h = o.h || 0; // h: height above the table
  if (!o.noShadow) { const sh = shadowDisc(), k = r * 1.01 * 1.18; c.save(); c.globalAlpha *= .55 / (1 + h * .02); c.drawImage(sh, 10 + h * .5 - k * (o.sx ?? 1), 16 + h * .9 - k * (o.sy ?? 1), k * 2 * (o.sx ?? 1), k * 2 * (o.sy ?? 1)); c.restore(); }
  if (o.edge) { c.fillStyle = '#6b3416'; for (let i = o.edge; i > 0; i -= 2) { c.beginPath(); c.ellipse(i * Math.sign(o.ex ?? 1), 0, r * (o.sx ?? 1), r, 0, 0, 7); c.fill(); } }
  c.scale(o.sx ?? 1, o.sy ?? 1); c.rotate(o.rot || 0); c.drawImage(f, -r, -r, r * 2, r * 2);
  if (o.shine !== undefined) { c.rotate(-(o.rot || 0)); c.globalCompositeOperation = 'lighter'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); const g = c.createLinearGradient(-r, -r, r, r), p = Math.max(.12, Math.min(.88, o.shine)); g.addColorStop(p - .12, 'rgba(255,220,180,0)'); g.addColorStop(p, 'rgba(255,220,180,.42)'); g.addColorStop(p + .12, 'rgba(255,220,180,0)'); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2); } c.restore(); }
// ---------- full-frame wooden shop counter, seen from above ----------
const TOPS = {};
function counter(c, mono) { const k = mono ? 'm' : 's'; if (!TOPS[k]) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), r = M.rng(1901); const n = 7, ph = H / n;
    for (let i = 0; i < n; i++) { const b = 30 + r() * 16, y = i * ph; x.fillStyle = mono ? `rgb(${b * 1.7},${b * 1.7},${b * 1.7})` : `rgb(${b * 2.7},${b * 1.75},${b * .95})`; x.fillRect(0, y, W, ph); for (let j = 0; j < 46; j++) { const yy = y + r() * ph, a = .05 + r() * .13; x.strokeStyle = r() < .6 ? `rgba(0,0,0,${a})` : `rgba(255,220,170,${a * .5})`; x.lineWidth = 1 + r() * 2.5; x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(W * .3, yy + (r() - .5) * 26, W * .7, yy + (r() - .5) * 26, W, yy + (r() - .5) * 10); x.stroke(); }
      if (r() < .7) { const kx = r() * W, ky = y + ph * (.3 + r() * .4); for (let q = 5; q > 0; q--) { x.strokeStyle = `rgba(0,0,0,${.1 + .04 * (5 - q)})`; x.lineWidth = 3; x.beginPath(); x.ellipse(kx, ky, q * 12, q * 5, 0, 0, 7); x.stroke(); } } x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(0, y - 3, W, 5); x.fillStyle = 'rgba(255,225,180,.08)'; x.fillRect(0, y + 2, W, 2); }
    const g = x.createRadialGradient(CX, 900, 200, CX, 960, 1300); g.addColorStop(0, 'rgba(255,220,160,.12)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); x.fillStyle = g; x.fillRect(0, 0, W, H); TOPS[k] = cv; } c.drawImage(TOPS[k], 0, 0); }
// hook coins: [x, y, r, landing time, rotation]; the first five are already on the counter at frame 0
const HC = [[170, 1120, 190, -1, -.3], [880, 1060, 170, -1, .35], [560, 1560, 235, -1, .1], [60, 1690, 180, -1, .8], [1000, 1560, 170, -1, -.5], [520, 1130, 205, .16, -.12], [250, 1440, 165, .5, .5], [820, 1330, 185, .82, -.35], [330, 1840, 190, 1.1, .2], [790, 1840, 200, 1.3, -.15]];
function dropCoins(c, t, list) { for (const [x, y, r, at, rot] of list) { const q = (t - at + .32) / .32; if (q <= 0) continue; const p = Math.min(1, q), e = p * p, h = (1 - e) * 300, b = q > 1 ? Math.max(0, Math.sin((q - 1) * 5) * 26 * Math.exp(-(q - 1) * 2.2)) : 0; coin(c, x, y - h * .5 - b * .5, r * (1 + (h + b) / 520), { h: h + b, rot: rot + (1 - e) * 1.4, alpha: Math.min(1, p * 4), shine: at < 0 ? .5 + .3 * Math.sin(t * .9 + x) : undefined }); } }

function hookArt(c, t, o = {}) { const T = o.thumb ? 9 : t, z = o.thumb ? 1 : 1 + .02 * t; c.save(); c.translate(CX, 1300); c.scale(z, z); c.translate(-CX, -1300); counter(c, true); dropCoins(c, o.thumb ? 9 : t, HC); c.restore();
  const g = c.createLinearGradient(0, 0, 0, 1060); g.addColorStop(0, 'rgba(0,0,0,.78)'); g.addColorStop(.78, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1060);
  const p = M.seg(T, 1.5, 1.72, 'inCubic'); if (p > 0) { c.save(); c.translate(CX, 1130); c.rotate(-.09); const k = M.lerp(2.1, 1, p); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 2); c.font = '800 128px "Fira Sans", sans-serif'; const w = c.measureText('NOT WANTED').width + 80; M.rr(c, -w / 2, -100, w, 200, 18); c.fillStyle = 'rgba(250,244,230,.94)'; c.fill(); c.strokeStyle = '#a3241a'; c.lineWidth = 14; c.stroke(); M.text(c, 'NOT WANTED', 0, 6, { size: 128, weight: 800, align: 'center', base: 'middle', color: '#a3241a', shadow: false }); c.restore(); }
  st(c, 'ON THIS DAY IN CALGARY', CX, 306, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 19, 1901', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'A Calgary paper wanted', T, CX, 566, { t0: -.7, every: .05, size: 80, maxW: 1060, color: '#f4f4f4' });
  M.kinetic(c, 'pennies gone.', T, CX, 668, { t0: -.7, every: .05, size: 134, maxW: 1060, color: GOLD });
  dl(c, 'drawn illustration', 60, 1440, 'left', '#f0f0f0'); }

// prairie with a town sign: one coin rolls in from the east (scene 4)
function prairie(c, t, D) { const y = 1180; let g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#1c1107'); g.addColorStop(.5, '#5a3d1b'); g.addColorStop(1, '#d2a45c'); c.fillStyle = g; c.fillRect(0, 0, W, y + 2);
  c.fillStyle = '#9a7238'; c.beginPath(); c.moveTo(0, y + 30); for (let x = 0; x <= W; x += 20) c.lineTo(x, y - 60 - 34 * Math.sin(x * .005 + .6) - 10 * Math.sin(x * .02)); c.lineTo(W, y + 30); c.fill();
  g = c.createLinearGradient(0, y - 30, 0, H); g.addColorStop(0, '#86602c'); g.addColorStop(.5, '#4a3015'); g.addColorStop(1, '#1a0f06'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 30) c.lineTo(x, y - 14 * Math.sin(x * .007)); c.lineTo(W, H); c.fill();
  const R = M.rng(44); c.lineWidth = 4; for (let i = 0; i < 230; i++) { const x = R() * W, yy = y + 20 + R() * R() * 760, h = 18 + (yy - y) * .09, sw = Math.sin(t * 1.6 + x * .01) * h * .25; c.strokeStyle = ['rgba(222,176,98,.5)', 'rgba(60,38,14,.6)', 'rgba(176,128,60,.55)'][i % 3]; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + sw * .3, yy - h * .6, x + sw, yy - h); c.stroke(); }
  // sign
  c.fillStyle = '#3a240f'; c.fillRect(150, 880, 26, 330); c.fillRect(464, 880, 26, 330); c.save(); c.translate(320, 900); c.rotate(-.02); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 20; c.shadowOffsetY = 10; c.fillStyle = '#dcc08a'; M.rr(c, -255, -66, 510, 132, 10); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = '#5a3717'; c.lineWidth = 8; c.stroke(); st(c, 'CALGARY', 0, -48, { size: 86, color: INK, shadow: false }); c.restore();
  const p = M.seg(t, .3, D * .68, 'outCubic'), r = 150, x = M.lerp(1300, 735, p); c.save(); c.globalAlpha = .5; c.fillStyle = '#000'; c.beginPath(); c.ellipse(x + 8, 1236, r * .9, 20, 0, 0, 7); c.fill(); c.restore(); coin(c, x, 1236 - r + Math.abs(Math.sin(p * 9)) * -14 * (1 - p), r, { rot: -(1300 - x) / r - .0 + (1300 - 735) / r * 1, noShadow: true, shine: .5 }); }
// scene 5: a crate tips and coins pour out until they cover the counter
const POUR = (() => { const r = M.rng(1905), out = []; for (let i = 0; i < 210; i++) { const u = i / 210, y = 700 + r() * 1300, x = -40 + r() * (W + 80); out.push([x, y, 72 + r() * 40, u, r() * 6]); } return out; })();
function pour(c, t, D) { counter(c, false); const f = t / (D * .86); for (const [x, y, r, u, rot] of POUR) { const p = M.clamp ? M.clamp((f - u * .84) / .13) : Math.max(0, Math.min(1, (f - u * .84) / .13)); if (p <= 0) continue; const e = 1 - (1 - p) ** 2, X = M.lerp(CX + 30, x, e), Y = M.lerp(745, y, e), h = Math.sin(p * Math.PI) * 90; coin(c, X, Y - h * .6, r * (1 + h / 500) * M.lerp(.5, 1, e), { h: h * .5, rot: rot + (1 - e) * 5 }); }
  const tip = M.seg(t, 0, .7, 'outBack'); c.save(); c.translate(CX + 10, 625); c.rotate(Math.sin(t * 9) * .012 * (f < 1 ? 1 : 0)); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 40; c.shadowOffsetY = 22; const w = 560, h = M.lerp(330, 250, tip); c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2 - 20, h / 2); c.lineTo(-w / 2 + 20, h / 2); c.closePath(); c.fill(); c.shadowColor = 'transparent';
  for (let i = 1; i < 4; i++) { c.fillStyle = 'rgba(30,16,4,.7)'; c.fillRect(-w / 2 + 6, -h / 2 + i * h / 4 - 3, w - 12, 6); } c.fillStyle = '#6d431c'; c.fillRect(-w / 2 + 14, -h / 2, 44, h); c.fillRect(w / 2 - 58, -h / 2, 44, h); c.fillStyle = '#1c0f04'; c.beginPath(); c.ellipse(0, h / 2 - 6, w / 2 - 60, 46 * tip, 0, 0, 7); c.fill(); c.restore(); }
// scene 7: a till receipt fills the frame
function receipt(c, t, D) { c.fillStyle = '#efe3c6'; c.fillRect(0, 0, W, H); const r = M.rng(9); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(120,90,40,${r() * .07})`; c.fillRect(r() * W, r() * H, 40 + r() * 160, 2 + r() * 3); } let g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(90,60,20,.4)'); g.addColorStop(.12, 'rgba(90,60,20,0)'); g.addColorStop(.88, 'rgba(90,60,20,0)'); g.addColorStop(1, 'rgba(90,60,20,.4)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sl = (1 - M.seg(t, 0, .5, 'outCubic')) * 260; c.save(); c.translate(0, -sl); const tx = (s, x, y, z, al, col = INK, a = 1) => { c.save(); c.globalAlpha *= a; c.font = `700 ${z}px "DejaVu Sans Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
  const dash = y => { c.save(); c.strokeStyle = 'rgba(36,23,11,.6)'; c.lineWidth = 5; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.restore(); }; dash(484); tx('TOTAL', 70, 590, 84, 'left'); tx('$1.57', 940, 590, 120, 'right'); dash(710);
  const q = M.seg(t, D * .3, D * .42, 'linear'); if (q > 0) { tx('CASH', 70, 870, 84, 'left', RUST, q); const k = M.seg(t, D * .42, D * .62, 'inOutCubic'); tx('$1.5', 856, 870, 120, 'right', RUST, q); c.save(); c.beginPath(); c.rect(856, 800, 100, 140); c.clip(); for (const [s, o] of [['7', 0], ['6', 1], ['5', 2]]) tx(s, 892, 870 + (o - k * 2) * 130, 120, 'center', RUST, q); c.restore(); }
  dash(1020); for (let i = 0; i < 46; i++) { const b = M.rng(i + 3)(); c.fillStyle = 'rgba(36,23,11,.8)'; c.fillRect(70 + i * 19.5, 1600, 5 + b * 10, 400); } c.restore(); }
const deskCoins = (c, t, seed) => { const L = [[120, 1720, 170, -.3], [470, 1830, 190, .2], [900, 1740, 180, .5]]; L.forEach(([x, y, r, rot], i) => coin(c, x, y, r, { rot: rot + seed, shine: ((t * .16 + i * .3 + seed) % 1.4) - .1 })); c.fillStyle = 'rgba(12,7,3,.3)'; c.fillRect(0, 1480, W, 440); dl(c, 'drawn illustration', 60, 1514); };

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: (c, t) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true); c.fillStyle = 'rgba(0,0,0,.55)'; M.rr(c, CX - 215, 1712, 430, 100, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info, k = 0) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); deskCoins(c, info.t, k); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [, sy, sw, sh] = o.src;
    const a = { src: o.src, cx: CX + 26 + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 8, zoom: M.lerp(o.z0, o.z1, pk), fx: sw / 2, fy: sy + sh / 2, rot: o.rot ?? .008, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }; scanClip(c, IMG.item, a); return a; };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .35 }, scenes: [
  // 0a HOOK (black and white counter, copper coins)
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info, .1);
      const a = M.seg(t, 0, .4, 'outBack'), pk = M.seg(t, .2, 1.0, 'inOutCubic'), zm = M.lerp(.285, .312, pk) * M.lerp(1.3, 1, a), fx = 1735;
      scanClip(c, IMG.mast, { cx: CX + 24 + d[0] * 8, cy: 740 + d[1] * 12, zoom: zm, fx, fy: 205, rot: -.012, alpha: Math.min(1, a * 2.5), seed: 3, hl: [[HL.date, H_(t, .55, 1.1)]] });
      paperTag(c, M.seg(t, .15, .45, 'linear'), 480, 'THE WEEKLY HERALD · CALGARY'); key(c, 'Thursday, Dec 19, 1901', t, 1040, { t0: .25, size: 72, maxW: 960, every: .05, color: CREAM }); credit(c, CREDIT.replace('p. 2', 'p. 1')); vfx(c, info); } },
  // 1 A NUISANCE
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[1].sceneDur, d = desk(c, info, .4);
      clip(c, t, d, D, { src: [0, 1262, 1126, 860], cy: 730, drop: [0, .4], z0: .915, z1: .94, hl: [[HL.nuis, H_(t, D * .36, D * .82)]] });
      pill(c, 'COPPERS = PENNIES', CX, 1190, M.seg(t, .55, .85, 'linear'), { size: 58, bg: GOLD }); credit(c); vfx(c, info); } },
  // 2 125 YEARS AGO TODAY: headline, then the bank
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, d = desk(c, info, .7);
      clip(c, t, d, D, { src: [0, 0, 1126, 860], cy: 712, z0: .94, z1: .915, rot: -.006, hl: [[HL.head, H_(t, .3, .9)], [HL.bank, H_(t, D * .42, D * .85)]] });
      pill(c, '125 YEARS AGO TODAY', CX, 1158, M.seg(t, .1, .4, 'linear'), { size: 58 }); credit(c); vfx(c, info); } },
  // 3 NOBODY ASKED
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, d = desk(c, info, 1.1);
      clip(c, t, d, D, { src: [0, 318, 1126, 800], cy: 705, z0: .915, z1: .94, rot: .006, seed: 9, hl: [[HL.ask, H_(t, .3, D * .8)]] });
      pill(c, 'THE PAPER: NOBODY ASKED FOR THEM', CX, 1170, M.seg(t, D * .45, D * .45 + .3, 'linear'), { size: 46, bg: GOLD }); credit(c); vfx(c, info); } },
  // 4 THE FIRST WESTERN TOWN, "as far as we know": strip on top, a coin rolls up to the town sign
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur, d = drift(info.t, 1); prairie(c, t, D);
      clip(c, t, d, D, { src: [0, 1366, 1126, 252], cy: 425, z0: .935, z1: .935, rot: -.006, seed: 11, hl: [[HL.first, H_(t, .2, D * .8)]] });
      pill(c, '“AS FAR AS WE KNOW”', CX, 650, M.seg(t, .5, .8, 'linear'), { size: 58, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c); vfx(c, info); } },
  // 5 EATON'S, 1905
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[5].sceneDur; pour(c, t, D);
      pill(c, '1905 · WINNIPEG', CX, 340, M.seg(t, .3, .6, 'linear'), { size: 72 }); pill(c, '$500 IN ONE-CENT COINS', CX, 452, M.seg(t, D * .34, D * .34 + .3, 'linear'), { size: 54, bg: GOLD });
      pill(c, 'ALL OVER THE WEST', CX, 1170, M.seg(t, D * .66, D * .66 + .3, 'linear'), { size: 72, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c, TCE); vfx(c, info); } },
  // 6 2013: the year runs, the coin spins and fades to an outline
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[6].sceneDur; counter(c, false); c.fillStyle = 'rgba(12,7,3,.45)'; c.fillRect(0, 0, W, H); const p = M.seg(t, .2, D * .44, 'inOutCubic'), yr = Math.round(M.lerp(1901, 2013, p)), off = M.seg(t, D * .5, D * .78, 'inOutSine'), an = t * 4.2 * (1 - M.seg(t, D * .4, D * .5, 'linear') * .0), R = 285;
      const ck = Math.min(t, D * .5), ang = ck / (D * .5) * Math.PI * 4, sx = Math.max(.06, Math.abs(Math.cos(ang)));
      if (off < 1) coin(c, CX, 610, R, { sx, alpha: 1 - off, edge: Math.abs(Math.sin(ang)) * 22, ex: Math.sin(ang * 1), shine: .5 }); if (off > 0) { c.save(); c.globalAlpha = off; c.strokeStyle = CREAM; c.lineWidth = 7; c.setLineDash([22, 18]); c.lineDashOffset = -t * 30; c.beginPath(); c.arc(CX, 610, R, 0, 7); c.stroke(); c.restore(); }
      st(c, String(yr), CX, 925, { size: 210, color: p >= 1 ? GOLD : CREAM }); pill(c, 'NO MORE PENNIES IN YOUR CHANGE', CX, 1200, M.seg(t, D * .5, D * .5 + .3, 'linear'), { size: 48, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c, GOV); vfx(c, info); } },
  // 7 TODAY: the till receipt
  { dur: sc[7].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[7].sceneDur, z = 1 + .03 * t / D; c.save(); c.translate(CX, 760); c.scale(z, z); c.translate(-CX, -760); receipt(c, t, D); c.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(214,180,120,.35)'; c.fillRect(0, 0, W, H); c.restore();
      pill(c, 'TODAY', CX, 342, M.seg(t, .05, .35, 'linear'), { size: 68, bg: RUST, color: CREAM }); pill(c, 'ROUNDED TO THE NEAREST 5¢', CX, 1150, M.seg(t, D * .6, D * .6 + .3, 'linear'), { size: 56, bg: GOLD }); credit(c, 'Example: Government of Canada, Feb 4, 2013 (cash totals only)'); vfx(c, info); } },
  // 8 CLOSING QUESTION
  { dur: sc[8].sceneDur, draw: (c, t, info) => { const D = sc[8].sceneDur; counter(c, false); for (const [x, y, r, , rot] of HC) coin(c, x, y, r, { rot: rot + .4, shine: .5 + .3 * Math.sin(t + x) }); coin(c, 200, 500, 180, { rot: .3 }); coin(c, 840, 460, 160, { rot: -.4 }); c.fillStyle = 'rgba(12,7,3,.66)'; c.fillRect(0, 0, W, H); M.closer(c, 'Do you miss the penny, yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['yes', 'no', 'no?'] }); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 9; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); if (info.index >= 6) { c.fillStyle = 'rgba(16,9,3,.6)'; M.rr(c, 350, 128, 390, 70, 18); c.fill(); } M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1560, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and coin clinks are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].sceneDur;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.70, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .4, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .35, sfx: 'thud', gain: -12 }, { t: T(1) + .6, sfx: 'pop', gain: -13 }, { t: T(2) + .1, sfx: 'pop', gain: -13 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -15 }, { t: T(3) + SD(3) * .45, sfx: 'pop', gain: -12 }, { t: T(4) - .1, sfx: 'whoosh', gain: -17 }, { t: T(4) + .5, sfx: 'pop', gain: -13 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -14 }, { t: T(5) + .3, sfx: 'pop', gain: -13 }, { t: T(5) + SD(5) * .34, sfx: 'pop', gain: -13 }, { t: T(5) + SD(5) * .66, sfx: 'stamp', gain: -11 },
  { t: T(6) - .1, sfx: 'whoosh', gain: -16 }, { t: T(6) + SD(6) * .44, sfx: 'stamp', gain: -9 }, { t: T(7) - .2, sfx: 'whoosh', gain: -15 }, { t: T(7) + SD(7) * .62, sfx: 'ping', gain: -10 }, { t: T(8) - .1, sfx: 'swell', gain: -15 } ];
