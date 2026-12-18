/* Calgary Insight · CALGARY, ON THIS DAY: Dec 18, 1907 ("Calgary voted on a big fair. Only 11 said no.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read), full-frame drawn fairground.
 * Scan: Edmonton Daily Bulletin, Wed Dec 18, 1907, p. 1 nameplate (assets/masthead.jpg) and item (assets/item.jpg, 2x), IA EDH_1907121801, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-18-HISTORY-1907-dominion-fair-vote.md).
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

// ================= story: Dec 18, 1907 — the Dominion Fair by-law vote =================
const DUR = [5.227, 2.496, 8.853, 5.44, 5.504, 4.864, 4.779, 3.264, 2.261];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh seven, Calgary's vote for a big fair made the news.", "Only eleven votes were against it.", "A hundred and nineteen years ago today, the Edmonton Bulletin said ratepayers had agreed to raise thirty-five thousand dollars.", "It was for more buildings for the Dominion Fair, a national fair due the next summer.", "That fair drew more than a hundred thousand people, and an airship flew over the grounds.", "It also brought a Wild West show, and a trick roper named Guy Weadick.", "Four years later, he came back and staged the first Calgary Stampede.", "Today, the Stampede still calls those grounds home.", "Would you have voted yes or no?"];
const SEGF = [[[0, "On this day in nineteen oh seven,"], [.45, "Calgary's vote for a big fair made the news."]],
  [[0, "Only eleven votes were against it."]],
  [[0, "A hundred and nineteen years ago today,"], [.32, "the Edmonton Bulletin said ratepayers"], [.62, "had agreed to raise thirty-five thousand dollars."]],
  [[0, "It was for more buildings for the Dominion Fair,"], [.56, "a national fair due the next summer."]],
  [[0, "That fair drew more than a hundred thousand people,"], [.56, "and an airship flew over the grounds."]],
  [[0, "It also brought a Wild West show,"], [.5, "and a trick roper named Guy Weadick."]],
  [[0, "Four years later, he came back"], [.46, "and staged the first Calgary Stampede."]],
  [[0, "Today, the Stampede still calls those grounds home."]], [[0, ""]]];
const SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 18, 1907, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const BOOK = 'Sources: Foran (ed.), Icon, Brand, Myth: The Calgary Stampede (AU Press, 2008); Calgary Stampede SAM Centre; Wikipedia';

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 18, 1907', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y, s) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y, al = 'right', col = '#cfc3a5') => M.text(c, s, x, y, { size: 22, weight: 600, align: al, color: col, shadow: 6 });

// ---------- scan images and highlight boxes (pixels of the crops) ----------
const IMG = {};
window.PRELOAD = async () => { for (const [k, f] of [['mast', 'assets/masthead.jpg'], ['item', 'assets/item.jpg']]) IMG[k] = await M.loadImage(f); };
const HL = { date: [[765, 380, 1835, 424]], head: [[170, 12, 1000, 66], [22, 136, 1136, 188], [442, 192, 714, 244]],
  rate: [[398, 348, 1128, 398], [20, 404, 1128, 456], [20, 461, 518, 512]],
  build: [[548, 461, 1128, 512], [20, 518, 1018, 570]], fair: [[366, 576, 1128, 628], [20, 634, 1120, 685], [20, 692, 398, 743]],
  eleven: [[970, 750, 1122, 800], [20, 810, 1118, 862]] };

// ---------- full-frame drawn fairground: hall, grandstand, tents, flags, crowd, airship (generic drawing, not a portrait of the real grounds) ----------
const C = (mono, s, m) => mono ? m : s;
function flag(c, x, y, h, t, col, seed = 0) { c.strokeStyle = col[1]; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  c.fillStyle = col[0]; c.beginPath(); c.moveTo(x, y - h); for (let i = 0; i <= 8; i++) c.lineTo(x + i * 8, y - h + i * 1.6 + Math.sin(t * 7 - i * .8 + seed) * i * .9); for (let i = 8; i >= 0; i--) c.lineTo(x + i * 8, y - h + 34 - i * 1.6 + Math.sin(t * 7 - i * .8 + seed) * i * .9); c.closePath(); c.fill(); }
function hall(c, x, y, w, h, t, o) { const p = M.ease.outBack(Math.min(1, Math.max(0, o.p ?? 1))); if ((o.p ?? 1) <= 0) return; c.save(); c.beginPath(); c.rect(x - 60, 0, w + 120, y); c.clip(); c.translate(0, (1 - p) * (h + 180));
  c.fillStyle = o.wall; c.fillRect(x, y - h, w, h); c.fillStyle = o.roof; c.beginPath(); c.moveTo(x - 24, y - h); c.lineTo(x + w / 2, y - h - w * .26); c.lineTo(x + w + 24, y - h); c.closePath(); c.fill();
  c.fillStyle = o.dark; const n = Math.max(3, Math.round(w / 62)); for (let i = 0; i < n; i++) { const xx = x + (i + .5) * w / n; M.rr(c, xx - 14, y - h + 30, 28, h * .34, 12); c.fill(); }
  M.rr(c, x + w / 2 - 34, y - h * .42, 68, h * .42, 14); c.fill(); flag(c, x + w / 2, y - h - w * .26 + 4, 78, t, o.flag, x); c.restore(); }
function tent(c, x, y, w, h, t, o) { c.save(); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? o.a : o.b; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x - w / 2 + i * w / 6, y - h * .34); c.lineTo(x - w / 2 + (i + 1) * w / 6, y - h * .34); c.closePath(); c.fill();
    c.fillRect(x - w / 2 + i * w / 6, y - h * .34, w / 6 + 1, h * .34); } c.fillStyle = o.door; c.beginPath(); c.moveTo(x, y - h * .34); c.lineTo(x - 26, y); c.lineTo(x + 26, y); c.closePath(); c.fill(); flag(c, x, y - h + 4, 60, t, o.flag, x * .3); c.restore(); }
function stand(c, x, y, w, h, o) { c.save(); c.fillStyle = o.wall; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * .25); c.lineTo(x + w, y - h * .78); c.lineTo(x + w, y); c.closePath(); c.fill();
  c.strokeStyle = o.dark; c.lineWidth = 4; for (let i = 1; i < 6; i++) { const yy = i * h * .12; c.beginPath(); c.moveTo(x, y - h * .25 + yy); c.lineTo(x + w, y - h * .78 + yy); c.stroke(); }
  for (let i = 0; i <= 4; i++) { const xx = x + i * w / 4; c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y - h); c.stroke(); }
  c.fillStyle = o.roof; c.beginPath(); c.moveTo(x - 30, y - h * .9); c.lineTo(x + w + 20, y - h * 1.12); c.lineTo(x + w + 20, y - h * 1.0); c.lineTo(x - 30, y - h * .78); c.closePath(); c.fill(); c.restore(); }
function airship(c, x, y, s, t, mono) { c.save(); c.translate(x, y + Math.sin(t * 1.4) * 8); c.scale(s, s); c.rotate(Math.sin(t * .9) * .02); const g = c.createLinearGradient(0, -80, 0, 80); g.addColorStop(0, mono ? '#f2f2f2' : '#f7e6bd'); g.addColorStop(1, mono ? '#8a8a8a' : '#9c7338'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-290, 0); c.bezierCurveTo(-210, -96, 170, -104, 290, 0); c.bezierCurveTo(170, 104, -210, 96, -290, 0); c.fill(); c.strokeStyle = 'rgba(40,24,8,.45)'; c.lineWidth = 2; for (const k of [-.55, 0, .55]) { c.beginPath(); c.moveTo(-285, 0); c.bezierCurveTo(-200, 96 * k, 170, 104 * k, 288, 0); c.stroke(); }
  c.strokeStyle = mono ? '#222' : '#2c1c0c'; c.lineWidth = 2.5; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 46, 72 - Math.abs(i) * 6); c.lineTo(i * 40, 150); c.stroke(); } c.lineWidth = 6; c.beginPath(); c.moveTo(-190, 150); c.lineTo(190, 150); c.moveTo(-170, 176); c.lineTo(170, 176); c.stroke(); c.lineWidth = 3; for (let i = -8; i < 8; i++) { c.beginPath(); c.moveTo(i * 22, 150); c.lineTo(i * 22 + 22, 176); c.stroke(); }
  const pr = Math.abs(Math.cos(t * 23)) * 46 + 6; c.lineWidth = 7; c.beginPath(); c.moveTo(204, 163 - pr); c.lineTo(204, 163 + pr); c.stroke(); c.fillStyle = mono ? '#333' : '#4a2f14'; c.beginPath(); c.moveTo(-200, 140); c.lineTo(-262, 120); c.lineTo(-262, 190); c.lineTo(-200, 172); c.closePath(); c.fill();
  c.fillStyle = mono ? '#222' : '#24170b'; c.beginPath(); c.arc(-20, 124, 10, 0, 7); c.fill(); c.fillRect(-28, 132, 16, 24); c.restore(); }
function fair(c, t, o = {}) {
  const m = o.mono, y = o.y || 1250; let g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, C(m, '#1c1107', '#0c0c0c')); g.addColorStop(o.skyStop ?? .45, C(m, '#4b3116', '#262626')); g.addColorStop(1, C(m, '#c99a55', '#8a8a8a')); c.fillStyle = g; c.fillRect(0, 0, W, y + 2);
  c.save(); c.globalAlpha *= .16; c.fillStyle = C(m, '#ffe7b0', '#fff'); for (let i = 0; i < 5; i++) { const xx = ((i * 310 + t * 10) % 1500) - 200, yy = y - 560 + (i * 97) % 300; c.beginPath(); c.ellipse(xx, yy, 190, 20, 0, 0, 7); c.ellipse(xx + 80, yy - 16, 110, 18, 0, 0, 7); c.fill(); } c.restore();
  c.fillStyle = C(m, '#7d5a2c', '#555'); c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 30) c.lineTo(x, y - 46 - 26 * Math.sin(x * .006 + 1) - 12 * Math.sin(x * .021)); c.lineTo(W, y); c.fill();
  g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, C(m, '#8a6330', '#5d5d5d')); g.addColorStop(.5, C(m, '#4a3015', '#2a2a2a')); g.addColorStop(1, C(m, '#1a0f06', '#0b0b0b')); c.fillStyle = g; c.fillRect(0, y, W, H - y);
  const F = [C(m, RUST, '#ddd'), C(m, '#2c1c0c', '#111')], A = { wall: C(m, '#a9793c', '#8f8f8f'), roof: C(m, '#5a3717', '#3b3b3b'), dark: C(m, '#2c1c0c', '#151515'), flag: F }, N = { wall: C(m, '#d9b676', '#c4c4c4'), roof: C(m, '#8a2b1a', '#5a5a5a'), dark: C(m, '#3a240f', '#1c1c1c'), flag: [C(m, GOLD, '#fff'), F[1]] };
  const r = o.rise ?? 3; stand(c, 700, y + 26, 420, 250, A); hall(c, 40, y + 20, 220, 130, t, Object.assign({ p: 1 }, A));
  hall(c, 285, y + 34, 330, 190, t, Object.assign({}, N, { p: r })); hall(c, -60, y + 70, 250, 170, t, Object.assign({}, N, { p: r - .5 })); hall(c, 610, y + 64, 250, 150, t, Object.assign({}, N, { p: r - 1 }));
  const TT = { a: C(m, CREAM, '#eee'), b: C(m, RUST, '#777'), door: C(m, '#2c1c0c', '#151515'), flag: F }; tent(c, 250, y + 130, 210, 170, t, TT); tent(c, 960, y + 140, 240, 190, t, Object.assign({}, TT, { b: C(m, '#4d5f4a', '#666') }));
  const cr = o.crowd || 0; if (cr > 0) { const R = M.rng(1908), n = 620; for (let i = 0; i < n; i++) { const d = i / n, yy = y + 120 + d * d * 620 + R() * 26, xx = R() * (W + 60) - 30, s = .55 + d * 1.5, a = R(), k = R(), sw = Math.sin(t * (1 + k) + i) * 3 * s; if (a > cr) continue; c.fillStyle = m ? ['#111', '#333', '#777'][i % 3] : ['#24170b', '#3a2410', '#6d4a22', '#1a1209'][i % 4]; M.rr(c, xx - 8 * s + sw, yy - 26 * s, 16 * s, 30 * s, 6 * s); c.fill(); c.beginPath(); c.arc(xx + sw, yy - 34 * s, 7.5 * s, 0, 7); c.fill(); c.fillStyle = i % 5 ? (m ? '#0d0d0d' : '#1a1209') : (m ? '#cfcfcf' : CREAM); c.fillRect(xx - 12 * s + sw, yy - 40 * s, 24 * s, 4 * s); c.fillRect(xx - 7 * s + sw, yy - 48 * s, 14 * s, 9 * s); } }
  if (o.ship !== undefined) airship(c, o.ship, o.shipY || 640, o.shipS || 1, t, m);
}
function ballot(c, x, y, p, i, mono) { if (p <= 0) return; const r = M.rng(i * 31 + 5), rot = (r() - .5) * .22, k = M.lerp(1.3, 1, M.ease.outCubic(p)); c.save(); c.globalAlpha *= Math.min(1, p * 3); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillStyle = mono ? '#f2f2f2' : PAPER; c.fillRect(-66, -54, 132, 108); c.shadowColor = 'transparent'; c.strokeStyle = mono ? '#777' : '#8a6a3a'; c.lineWidth = 3; c.strokeRect(-58, -46, 116, 92);
  M.text(c, 'NO', 0, 2, { size: 64, weight: 800, align: 'center', base: 'middle', color: mono ? '#111' : RUST, shadow: false }); c.restore(); }
function hat(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.shadowOffsetY = 18; c.fillStyle = '#c99a55'; c.beginPath(); c.moveTo(-260, -20); c.bezierCurveTo(-190, 62, 190, 62, 260, -20); c.bezierCurveTo(200, 16, 120, 20, 0, 20); c.bezierCurveTo(-120, 20, -200, 16, -260, -20); c.fill();
  c.beginPath(); c.moveTo(-128, 26); c.bezierCurveTo(-132, -80, -110, -164, -62, -164); c.bezierCurveTo(-34, -164, -20, -140, 0, -140); c.bezierCurveTo(20, -140, 34, -164, 62, -164); c.bezierCurveTo(110, -164, 132, -80, 128, 26); c.bezierCurveTo(60, 44, -60, 44, -128, 26); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = RUST; c.beginPath(); c.moveTo(-129, 26); c.lineTo(-130, -14); c.bezierCurveTo(-60, 6, 60, 6, 130, -14); c.lineTo(129, 26); c.bezierCurveTo(60, 44, -60, 44, -129, 26); c.fill(); c.restore(); }
function rope(c, pts, w = 12) { for (const [col, lw, dash] of [['#2c1c0c', w + 5, null], ['#e0bd7c', w, null], ['rgba(90,55,20,.55)', w, [5, 11]]]) { c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = dash ? 'butt' : 'round'; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore(); } }
const loop = (x, y, rx, ry, t, k = 1) => { const out = []; for (let i = 0; i <= 64 * k; i++) { const a = i / 64 * Math.PI * 2 + t; out.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry + Math.sin(a * 3 + t * 2) * 5]); } return out; };

// ---------- TODAY: real geography (north up), full frame, pin on Stampede Park ----------
function map(c, t, D) { const G = window.GEO, k = M.lerp(.128, .2, M.ease.inOutCubic(Math.min(1, t / (D * .8)))), ox = 1500, oy = -1250, X = p => [480 + (p[0] - ox) * k, 900 - (p[1] - oy) * k];
  c.fillStyle = '#d8bd86'; c.fillRect(0, 0, W, H); const poly = (ps, f) => { c.fillStyle = f; for (const P of ps) { c.beginPath(); for (const ring of (Array.isArray(P[0][0]) ? P : [P])) ring.forEach((q, i) => { const [x, y] = X(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.fill('evenodd'); } };
  for (const p of G.parks) poly(p.polys, 'rgba(108,122,70,.5)'); const line = (L, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; for (const l of L) { c.beginPath(); l.forEach((q, i) => { const [x, y] = X(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } };
  for (const r of G.roads) line(r.lines, 'rgba(120,84,40,.45)', r.class === 'motorway' ? 9 : 5);
  for (const w of G.water) poly(w.polys, '#54798a'); for (const r of G.rivers) line(r.lines, '#54798a', r.name === 'Bow River' ? 26 : r.name === 'Elbow River' ? 13 : 5);
  for (const b of G.buildings_downtown.items) { c.fillStyle = b.h > 60 ? 'rgba(90,58,24,.85)' : 'rgba(141,104,53,.5)'; c.beginPath(); b.fp.forEach((q, i) => { const [x, y] = X(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.fill(); } return X; }
const WIN = (y, h) => [0, y, W, h];

function hookArt(c, t, o = {}) { const th = o.thumb, T = th ? 9 : t;
  fair(c, t, { mono: true, y: 1330, skyStop: .62, rise: 3, crowd: 1 });
  let g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(.8, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1000);
  for (let i = 0; i < 11; i++) { const row = i < 6 ? 0 : 1, col = row ? i - 6 : i; ballot(c, 120 + col * 152 + row * 10, 1012 + row * 126, i === 0 ? 1 : M.seg(T, .02 + i * .14, .02 + i * .14 + .16, 'linear'), i, true); }
  stamp(c, 'PASSED', 800, 1215, M.seg(T, 1.95, 2.2, 'outCubic'), { size: 74, rot: -.1 });
  st(c, 'ON THIS DAY IN CALGARY', CX, 306, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 18, 1907', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'Calgary voted on a big fair.', T, CX, 560, { t0: -.6, every: .05, size: 92, maxW: 930, color: '#f4f4f4' });
  M.kinetic(c, 'Only 11 said no.', T, CX, 756, { t0: -.7, every: .05, size: 116, maxW: 1000, color: GOLD });
  M.text(c, 'Reported on this day in 1907', CX, 886, { size: 38, weight: 700, align: 'center', color: '#e0e0e0', shadow: 8 });
  dl(c, 'drawn illustration', 60, 1440, 'left', '#f0f0f0');
}

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .35 }, scenes: [{ dur: 1, draw: (c, t) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true); c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const clip = (c, t, info, D, o) => { const d = drift(info.t, 1), img = IMG.item; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine');
    const z = M.lerp(o.z0, o.z1, pk), a = { cx: CX + 18 + d[0] * 10, cy: (o.cy || 745) + (1 - nb) * 800 + d[1] * 8, zoom: z, fx: 578, fy: 431, rot: o.rot ?? .008, alpha: Math.min(1, nb * 2), hl: o.hl, seed: 5 }; scanClip(c, img, a); return a; };
  const back = (c, info, o, dark = .55) => { fair(c, info.t, o); c.fillStyle = `rgba(16,9,3,${dark})`; c.fillRect(0, 0, W, H); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .4 }, scenes: [
  // 0a HOOK (black and white)
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .4, 'outBack'), pk = M.seg(t, .25, 1.0, 'inOutCubic'), zm = M.lerp(.375, .5, pk) * M.lerp(1.3, 1, a), fx = M.lerp(1400, 1300, pk);
      scanClip(c, IMG.mast, { cx: CX + 30 + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy: 221, rot: -.012, alpha: Math.min(1, a * 2.5), seed: 3, hl: [[HL.date, H_(t, .6, 1.15)]] });
      paperTag(c, M.seg(t, .15, .45, 'linear'), 440, 'EDMONTON DAILY BULLETIN · DEC 18, 1907'); key(c, 'Wednesday, Dec 18, 1907', t, 1080, { t0: .3, size: 66, maxW: 960, every: .05, color: CREAM }); credit(c); vfx(c, info); } },
  // 1 ONLY ELEVEN: the clipping drops in; the last line highlighted, the 11 ringed
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[1].sceneDur;
      const a = clip(c, t, info, D, { drop: [0, .4], z0: .93, z1: .95, hl: [[HL.eleven, H_(t, .35, 1.1)]] }); const p = M.seg(t, .75, 1.15, 'outCubic');
      if (p > 0) { c.save(); c.translate(a.cx, a.cy); c.rotate(.008); c.scale(a.zoom, a.zoom); c.translate(-578, -431); c.strokeStyle = RUST; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.ellipse(356, 836, 56, 42, -.1, -2.2, -2.2 + p * 6.6); c.stroke(); c.restore(); }
      pill(c, '11 VOTES AGAINST', CX, 1170, M.seg(t, .95, 1.25, 'linear'), { size: 58, bg: GOLD }); credit(c); vfx(c, info); } },
  // 2 119 YEARS AGO TODAY: headline, then the ratepayers' decision
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur;
      clip(c, t, info, D, { z0: .95, z1: .91, rot: -.006, hl: [[HL.head, H_(t, .3, D * .34)], [HL.rate, H_(t, D * .42, D * .9)]] });
      below(c, 1 - M.seg(t, D * .55, D * .6, 'linear'), () => pill(c, '119 YEARS AGO TODAY', CX, 1170, M.seg(t, .1, .4, 'linear'), { size: 58 })); pill(c, '$35,000', CX, 1160, M.seg(t, D * .72, D * .78, 'linear'), { size: 76, bg: GOLD }); credit(c); vfx(c, info); } },
  // 3 MORE BUILDINGS: clipping lines at the top, the drawn fairground below; new halls rise
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, d = drift(info.t, 1);
      fair(c, info.t, { y: 1210, rise: M.seg(t, .5, D * .55, 'linear') * 2.1, crowd: 0, skyStop: .5 });
      scanClip(c, IMG.item, { cx: CX + 18 + d[0] * 10, cy: 515 + d[1] * 6, zoom: .93, rot: -.008, seed: 9, src: [0, 455, 1156, 296], hl: [[HL.build, H_(t, .2, D * .42)], [HL.fair, H_(t, D * .48, D * .88)]] });
      pill(c, 'A NATIONAL FAIR · SUMMER 1908', CX, 730, M.seg(t, D * .56, D * .56 + .3, 'linear'), { size: 50, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c); vfx(c, info); } },
  // 4 THE FAIR: crowd fills in, the airship crosses
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur, z = 1 + .05 * t / D; c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200);
      fair(c, info.t, { y: 1210, crowd: M.seg(t, 0, D * .5, 'linear'), skyStop: .5, ship: M.lerp(-420, 700, M.seg(t, D * .3, D, 'outSine')), shipY: 700, shipS: 1.05 }); c.restore();
      pill(c, '1908 · 100,000+ PEOPLE', CX, 400, M.seg(t, D * .2, D * .2 + .3, 'linear'), { size: 62 }); pill(c, 'AN AIRSHIP', CX, 505, M.seg(t, D * .62, D * .62 + .3, 'linear'), { size: 54, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c, BOOK); vfx(c, info); } },
  // 5 THE TRICK ROPER: a lariat spins over an empty hat
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[5].sceneDur; back(c, info, { y: 1210, crowd: 1, skyStop: .5 }, .5); const sp = t * 5.5, gr = M.seg(t, 0, .9, 'outCubic'), lx = CX + Math.sin(t * 1.7) * 26, ly = 750;
      const tail = []; for (let i = 0; i <= 20; i++) { const u = i / 20; tail.push([M.lerp(lx + Math.cos(sp) * 380 * gr, CX, u) + Math.sin(u * 5 + sp) * 26 * (1 - u) * u * 4, M.lerp(ly + Math.sin(sp) * 105 * gr, 1000, u)]); }
      rope(c, loop(lx, ly, 380 * gr, 105 * gr, sp)); rope(c, tail); hat(c, CX, 1050, 1.05);
      key(c, 'Guy Weadick', t, 385, { t0: D * .52, size: 116, maxW: 960, every: .12, color: CREAM, highlight: ['weadick'] });
      below(c, 1 - M.seg(t, D * .5, D * .55, 'linear'), () => pill(c, 'WILD WEST SHOW', CX, 440, M.seg(t, .25, .55, 'linear'), { size: 64 })); pill(c, 'TRICK ROPER', CX, 555, M.seg(t, D * .72, D * .72 + .3, 'linear'), { size: 54, bg: GOLD });
      pill(c, 'MILLER BROTHERS 101 RANCH SHOW', CX, 1170, M.seg(t, .5, .8, 'linear'), { size: 48 }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c, BOOK); vfx(c, info); } },
  // 6 FOUR YEARS LATER: the rope flies from 1908 and loops 1912
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[6].sceneDur; back(c, info, { y: 1210, crowd: 1, skyStop: .5 }, .66); const p = M.seg(t, .35, D * .5, 'inOutCubic'), A = [250, 1050], B = [640, 640];
      st(c, '1908', A[0], A[1] - 70, { size: 130, color: CREAM }); M.text(c, 'WILD WEST SHOW', A[0], A[1] + 86, { size: 40, weight: 800, align: 'center', color: CREAM, shadow: 10 });
      const arc = []; for (let i = 0; i <= 40 * p; i++) { const u = i / 40; arc.push([M.lerp(A[0] + 170, B[0] + 60, u) + Math.sin(u * Math.PI) * 130, M.lerp(A[1] - 10, B[1] + 118, u)]); } if (arc.length > 1) rope(c, arc, 11);
      const q = M.seg(t, D * .46, D * .62, 'outCubic'); if (q > 0) { rope(c, loop(B[0], B[1], 330, 125, -.9 + Math.sin(t * 2) * .05, q), 11); } const yb = M.seg(t, D * .44, D * .56, 'outBack');
      if (yb > 0) { c.save(); c.translate(B[0], B[1]); c.scale(yb, yb); st(c, '1912', 0, -95, { size: 170, color: GOLD }); c.restore(); } key(c, 'First Calgary Stampede', t, 372, { t0: D * .6, size: 78, maxW: 980, every: .08, color: CREAM, highlight: ['stampede'] });
      pill(c, '4 YEARS LATER', 730, 1040, M.seg(t, .2, .5, 'linear'), { size: 54, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514, 'left', CREAM); credit(c, BOOK); vfx(c, info); } },
  // 7 TODAY: the real map, pin on Stampede Park
  { dur: sc[7].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[7].sceneDur, X = map(c, t, D), lab = (s, p, col = '#2c1c0c', sz = 44) => { const [x, y] = X(p); c.save(); c.font = M.font(sz, 800); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = 12; c.strokeStyle = '#ecdcb6'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
      const [px, py] = X(PARK), q = M.seg(t, .25, .65, 'outBounce'); for (let i = 0; i < 3; i++) { const ph = (t * .8 + i / 3) % 1; c.strokeStyle = `rgba(138,43,26,${(1 - ph) * .7})`; c.lineWidth = 7; c.beginPath(); c.arc(px, py, 30 + ph * 170, 0, 7); c.stroke(); }
      c.save(); c.translate(px, py - (1 - q) * 500); c.fillStyle = RUST; c.strokeStyle = CREAM; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-64, -76, -62, -160, 0, -160); c.bezierCurveTo(62, -160, 64, -76, 0, 0); c.fill(); c.stroke(); c.fillStyle = CREAM; c.beginPath(); c.arc(0, -104, 22, 0, 7); c.fill(); c.restore();
      lab('DOWNTOWN', [250, 330], '#2c1c0c', 48); lab('BOW RIVER', [2950, -560], '#264653', 40); lab('ELBOW RIVER', [700, -2650], '#264653', 40); M.text(c, 'N ↑', 960, 420, { size: 46, weight: 800, align: 'center', color: '#2c1c0c' });
      pill(c, 'STAMPEDE PARK', px + 40, py + 70, M.seg(t, .7, 1.0, 'linear'), { size: 60, bg: GOLD }); pill(c, 'TODAY', CX, 318, M.seg(t, .05, .35, 'linear'), { size: 64 }); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(190,150,90,.35)'; c.fillRect(0, 0, W, H); c.restore(); credit(c, 'Map data © OpenStreetMap contributors · City of Calgary Open Data · Sources: Foran (2008); Wikipedia'); vfx(c, info); } },
  // 8 CLOSING QUESTION
  { dur: sc[8].sceneDur, draw: (c, t, info) => { const D = sc[8].sceneDur; back(c, info, { y: 1500, crowd: 1, skyStop: .6 }, .62); M.closer(c, 'Would you have voted yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['yes', 'no', 'no?'] }); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 9; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); if (info.index === 8) { c.fillStyle = 'rgba(16,9,3,.55)'; M.rr(c, 350, 128, 390, 94, 20); c.fill(); } M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1560, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing) M.caption(c, captionAt(t), W, H); } }); };
const PARK = [1401, -995];

// effects cue sheet; music box, crackle, projector, ballot slaps and propeller hum are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .2, sfx: 'whoosh', gain: -17 }, { t: 1.95, sfx: 'stamp', gain: -9 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .4, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .35, sfx: 'thud', gain: -12 }, { t: T(1) + .95, sfx: 'pop', gain: -12 }, { t: T(2) + .1, sfx: 'pop', gain: -14 }, { t: T(2) + sc[2].sceneDur * .72, sfx: 'stamp', gain: -11 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -15 }, { t: T(3) + .9, sfx: 'thud', gain: -14 }, { t: T(3) + 1.5, sfx: 'thud', gain: -14 }, { t: T(3) + 2.2, sfx: 'thud', gain: -14 }, { t: T(3) + sc[3].sceneDur * .56, sfx: 'pop', gain: -13 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -16 }, { t: T(4) + sc[4].sceneDur * .2, sfx: 'pop', gain: -13 }, { t: T(4) + sc[4].sceneDur * .62, sfx: 'pop', gain: -13 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -14 }, { t: T(5) + 1.1, sfx: 'whoosh', gain: -18 }, { t: T(5) + 2.2, sfx: 'whoosh', gain: -18 }, { t: T(5) + sc[5].sceneDur * .52, sfx: 'pop', gain: -12 },
  { t: T(6) + .35, sfx: 'whoosh', gain: -13 }, { t: T(6) + sc[6].sceneDur * .46, sfx: 'stamp', gain: -10 }, { t: T(7) - .2, sfx: 'whoosh', gain: -16 }, { t: T(7) + .6, sfx: 'ping', gain: -11 }, { t: T(8) - .1, sfx: 'swell', gain: -15 } ];
