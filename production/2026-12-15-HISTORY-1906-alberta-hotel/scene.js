/* Calgary Insight · CALGARY, ON THIS DAY: Dec 15, 1906 ("The railway didn't buy it": the Alberta Hotel leased, not sold to the C.P.R.).
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 15, 1906 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Bulletin, Sat Dec 15, 1906, p. 6, "CALGARY NOTES." first item (Internet Archive / Peel's Prairie Provinces EDF_1906121501):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the page-6 item only (assets/item.jpg). Highlight boxes measured on the crops.
 * Every word on screen maps to the claims table (packages/2026-12-15-HISTORY-1906-alberta-hotel.md; audit APPROVED round 1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [7.773, 5.12, 6.657, 5.141, 7.147, 6.059, 4.059, 4.475];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh six, Calgary's Alberta Hotel was in the paper: leased, not sold to the railway.", "A hundred and twenty years ago today, an Edmonton paper printed the news.", "A report said the hotel had been sold to the Canadian Pacific. The paper said that was incorrect.", "Instead, it had been leased to a man who had managed the Hotel Vancouver for years.", "The Alberta Hotel had opened in eighteen ninety, and was said to have the longest bar in Western Canada.", "Prohibition closed that bar in nineteen sixteen, and the hotel became a commercial block.", "Today the old Alberta Hotel still stands on Stephen Avenue.", "Have you walked past the old Alberta Hotel? Yes or no?"];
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


// ---------- pocket watch (small motif), envelope and rubber stamp (drawn) ----------
function clock(c, cx, cy, R, hh, mm, ss, o = {}) {
  const mono = o.mono; c.save(); c.translate(cx, cy); c.rotate(o.swing || 0);
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = R * .25; c.shadowOffsetY = R * .06;
  let g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, mono ? '#f2f2f2' : '#f0d898'); g.addColorStop(.5, mono ? '#7d7d7d' : '#9a742e'); g.addColorStop(1, mono ? '#dcdcdc' : '#e2c27a');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.13, 0, 7); c.fill(); c.shadowColor = 'transparent';
  g = c.createRadialGradient(-R * .25, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, mono ? '#ffffff' : '#fbf0d2'); g.addColorStop(1, mono ? '#cfcfcf' : '#dcc592'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  const ink = mono ? '#0c0c0c' : INK; c.fillStyle = ink; c.strokeStyle = ink;
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-R * (i % 5 ? .005 : .014), -R * .95, R * (i % 5 ? .01 : .028), R * (i % 5 ? .05 : .085)); c.restore(); }
  c.font = serif(R * .2, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { const a = i * Math.PI / 6; c.fillText(r, Math.sin(a) * R * .745, -Math.cos(a) * R * .745 + R * .01); });
  const hand = (ang, len, wd) => { c.save(); c.rotate(ang); c.beginPath(); c.moveTo(-wd, R * .1); c.lineTo(-wd * 1.5, -len * .62); c.lineTo(0, -len); c.lineTo(wd * 1.5, -len * .62); c.lineTo(wd, R * .1); c.closePath(); c.fill(); c.restore(); };
  hand(((hh % 12) + mm / 60) * Math.PI / 6, R * .5, R * .034); hand((mm + ss / 60) * Math.PI / 30, R * .8, R * .024);
  c.save(); c.rotate(ss * Math.PI / 30); c.fillStyle = mono ? '#555' : RUST; c.fillRect(-R * .006, -R * .86, R * .012, R * 1.06); c.restore();
  c.beginPath(); c.arc(0, 0, R * .055, 0, 7); c.fill(); c.restore();
}
const tickSec = t => { const n = Math.floor(t), f = t - n; return n + (f < .16 ? M.ease.outBack(f / .16) : 1); };


// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ================= story: Dec 15, 1906 — "CALGARY NOTES." the Alberta Hotel =================
const SEGF = [[[0, "On this day in nineteen oh six,"], [.36, "Calgary's Alberta Hotel was in the paper:"], [.7, "leased, not sold to the railway."]],
  [[0, "A hundred and twenty years ago today,"], [.58, "an Edmonton paper printed the news."]],
  [[0, "A report said the hotel had been sold to the Canadian Pacific."], [.58, "The paper said that was incorrect."]],
  [[0, "Instead, it had been leased to a man"], [.45, "who had managed the Hotel Vancouver for years."]],
  [[0, "The Alberta Hotel had opened in eighteen ninety,"], [.45, "and was said to have the longest bar in Western Canada."]],
  [[0, "Prohibition closed that bar in nineteen sixteen,"], [.55, "and the hotel became a commercial block."]],
  [[0, "Today the old Alberta Hotel still stands on Stephen Avenue."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 15, 1906, p. 6 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 15, 1906', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330, s = 'EDMONTON DAILY BULLETIN · DEC 15, 1906') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates, measured on assets/item.jpg and assets/masthead.jpg) ----------
const IMG = {};
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const IW = 715, IH = 423, MW = 3500, MH = 675;
const HL = { head: [[175, 26, 540, 68]],
  report: [[370, 158, 712, 197], [10, 203, 712, 242], [10, 248, 340, 287]],
  lease: [[345, 248, 712, 287], [10, 293, 712, 332], [10, 338, 712, 377], [10, 383, 235, 418]],
  date: [[900, 585, 2580, 648]] };

// ---------- drawn objects (generic illustrations, not a likeness of the real building) ----------
function hotelFront(c, x, base, k, o = {}) { const mono = o.mono, stone = mono ? '#cfcfcf' : '#c9a46a', dark = mono ? '#2a2a2a' : INK, trim = mono ? '#8a8a8a' : '#8c6a3a';
  c.save(); c.translate(x, base); c.scale(k, k); c.globalAlpha *= o.alpha ?? 1;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = stone; c.fillRect(-330, -560, 660, 560); c.shadowColor = 'transparent';
  c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = -540; y < 0; y += 28) c.fillRect(-330, y, 660, 2);      // stone courses
  c.fillStyle = trim; c.fillRect(-350, -600, 700, 44); c.fillRect(-340, -372, 680, 14); c.fillRect(-340, -192, 680, 14);   // cornice and string courses
  c.fillStyle = dark; for (let i = 0; i < 5; i++) { const wx = -270 + i * 120;                       // windows: arched top row, square rows below
    c.beginPath(); c.moveTo(wx, -440); c.lineTo(wx, -500); c.arc(wx + 30, -500, 30, Math.PI, 0); c.lineTo(wx + 60, -440); c.closePath(); c.fill();
    c.fillRect(wx, -330, 60, 100); if (i !== 2) c.fillRect(wx, -150, 60, 110); }
  c.fillRect(-45, -170, 90, 170); c.fillStyle = trim; c.beginPath(); c.arc(0, -170, 45, Math.PI, 0); c.fill();   // door
  c.fillStyle = mono ? '#111' : '#1a1208'; M.rr(c, -150, -236, 300, 52, 6); c.fill(); M.text(c, 'HOTEL', 0, -210, { size: 38, weight: 800, align: 'center', base: 'middle', color: mono ? '#f4f4f4' : CREAM, tracking: .2 });
  c.restore(); }
function placard(c, x, y, p, s, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(Math.sin((1 - Math.min(1, p)) * 6) * .25 * (1 - Math.min(1, p))); c.globalAlpha *= Math.min(1, p * 3);
  c.strokeStyle = o.mono ? '#ddd' : CREAM; c.lineWidth = 4; c.beginPath(); c.moveTo(-90, -80); c.lineTo(-60, 0); c.moveTo(90, -80); c.lineTo(60, 0); c.stroke();
  c.fillStyle = o.mono ? '#f0f0f0' : CREAM; M.rr(c, -150, 0, 300, 110, 8); c.fill(); M.text(c, s, 0, 56, { size: 66, weight: 800, align: 'center', base: 'middle', color: '#1a1208', tracking: .08 }); c.restore(); }
function hookArt(c, t, o = {}) {
  const th = o.thumb; bg(c, t * 3, { mono: true, ring: .09 });
  const z = th ? 1.0 : M.lerp(.86, 1.0, M.ease.outCubic(M.seg(t, 0, 3, 'linear')));
  hotelFront(c, CX, 1800, z * 1.3, { mono: true });
  placard(c, CX, 1800 - 260 * z * 1.3, th ? 1 : M.seg(t, .5, 1.1, 'linear'), 'SOLD', { mono: true });
  stamp(c, 'NOT SOLD', CX + 140, 1500, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 72, rot: -.12 });
  dl(c, 'drawn illustration', 1010, 1868);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 15, 1906', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'Leased, not sold to the railway', th ? 9 : t, CX, 572, { t0: -.6, every: .05, size: 100, maxW: 960, color: '#f4f4f4', highlight: ['not'], accent: th ? GOLD : '#ffffff' });
  M.text(c, "Calgary's Alberta Hotel, as the paper reported that day", CX, 800, { size: 38, weight: 700, align: 'center', color: th ? CREAM : '#e0e0e0' });
}
function longBar(c, p, a = 1) { if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha *= a; const x1 = M.lerp(-60, 1140, p);
  c.fillStyle = '#5a3416'; c.beginPath(); c.moveTo(-60, 1100); c.lineTo(x1, M.lerp(1100, 920, p)); c.lineTo(x1, M.lerp(1190, 980, p)); c.lineTo(-60, 1250); c.closePath(); c.fill();   // counter front
  c.fillStyle = '#8a5a2a'; c.beginPath(); c.moveTo(-60, 1070); c.lineTo(x1, M.lerp(1070, 905, p)); c.lineTo(x1, M.lerp(1100, 920, p)); c.lineTo(-60, 1100); c.closePath(); c.fill();     // counter top
  c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, 1270); c.lineTo(x1, M.lerp(1270, 995, p)); c.stroke();   // brass foot rail
  for (let i = 0; i < 9; i++) { const u = i / 9; if (u > p) break; const x = M.lerp(-60, 1140, u), y = M.lerp(1070, 905, u), s = M.lerp(1, .45, u);   // bottles
    c.fillStyle = 'rgba(241,226,189,.5)'; c.fillRect(x + 20 * s, y - 60 * s, 16 * s, 60 * s); c.fillRect(x + 24 * s, y - 80 * s, 8 * s, 20 * s); }
  c.restore(); }
function cornerMap(c, t, D) { // north up: Stephen Avenue (8 Ave SW) runs east-west, 1 Street SW runs north-south; pin on the southeast corner
  const a = M.seg(t, 0, .6, 'outCubic'), y0 = 820, x0 = CX - 40;
  c.save(); c.globalAlpha *= a; c.fillStyle = '#3a2a18'; c.fillRect(0, y0 - 70, W, 140); c.fillRect(x0 - 60, 330, 120, 1150);
  c.fillStyle = 'rgba(241,226,189,.12)'; for (let x = 0; x < W; x += 46) for (let k = 0; k < 3; k++) c.fillRect(x + (k % 2) * 23, y0 - 60 + k * 44, 40, 36);   // paved pedestrian mall
  c.fillStyle = 'rgba(241,226,189,.08)'; for (const [qx, qy] of [[0, 360], [x0 + 70, 360], [0, y0 + 80], [x0 + 70, y0 + 80]]) { const w = qx ? W - qx : x0 - 70; c.fillRect(qx, qy, w, qy < y0 ? y0 - 80 - qy : 1470 - qy); }
  M.text(c, 'STEPHEN AVENUE (8 AVE SW)', 70, y0, { size: 34, weight: 800, base: 'middle', color: CREAM, tracking: .04 });
  c.save(); c.translate(x0, 560); c.rotate(-Math.PI / 2); M.text(c, '1 STREET SW', 0, 0, { size: 34, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .06 }); c.restore();
  M.text(c, 'N ↑', 990, 450, { size: 40, weight: 800, align: 'center', color: CREAM }); c.restore();
  const b = M.seg(t, .5, 1.2, 'outBack'); if (b > 0) { c.save(); c.globalAlpha *= Math.min(1, b * 2); c.fillStyle = '#c9a46a'; c.fillRect(x0 + 80, y0 + 90, 300 * b, 260 * b); c.fillStyle = INK; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) c.fillRect(x0 + 105 + i * 70 * b, y0 + 115 + j * 80 * b, 34 * b, 46 * b); c.restore(); }
  const pp = M.seg(t, 1.0, 1.4, 'outBack'); if (pp > 0) { const px = x0 + 230, py = y0 + 110 - 60 * (1 - Math.min(1, pp)); c.save(); c.fillStyle = RUST; c.strokeStyle = CREAM; c.lineWidth = 5; c.beginPath(); c.arc(px, py - 60, 34, Math.PI * .85, Math.PI * .15); c.lineTo(px, py); c.closePath(); c.fill(); c.stroke(); c.fillStyle = CREAM; c.beginPath(); c.arc(px, py - 62, 12, 0, 7); c.fill(); c.restore();
    pill(c, 'THE ALBERTA HOTEL BUILDING', CX + 80, y0 - 150, pp, { size: 38 }); }
  dl(c, 'drawn map, not to scale', 1010, 1200);
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const clip = (c, t, info, D, o) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
    const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, o.pk[0], o.pk[1], 'inOutCubic');
    const z = M.lerp(o.z0, o.z1, pk) * (1 + .02 * M.seg(t, o.pk[1], D, 'linear'));
    scanClip(c, IMG.item, { cx: CX + d[0] * 14, cy: (o.cy || 760) + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: M.lerp(o.fx0 ?? IW / 2, o.fx1 ?? IW / 2, pk), fy: M.lerp(o.fy0, o.fy1, pk), win: WIN(330, 900), rot: o.rot || .012, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 });
  };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): drawn hotel front pushes in; SOLD placard swings down; NOT SOLD stamp; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .4, 1.3, 'inOutCubic');
      const zm = M.lerp(.32, .62, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1740, pk), fy = M.lerp(MH / 2, 560, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(520, 500), hl: [[HL.date, H_(t, .9, 1.7)]] });
      paperTag(c, M.seg(t, .3, .7, 'linear'), 440);
      key(c, 'Saturday, Dec 15, 1906', t, 1060, { t0: 1.0, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c, "Edmonton Daily Bulletin, Dec 15, 1906, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 1 120 YEARS AGO TODAY · the page-6 item: "CALGARY NOTES."
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[1].sceneDur;
      clip(c, t, info, D, { drop: [1.2, 1.8], pk: [2.0, 3.0], z0: 1.42, z1: 1.45, fy0: IH / 2, fy1: 170, hl: [[HL.head, H_(t, 2.2, 3.0)]] });
      below(c, 1 - M.seg(t, 1.3, 1.6, 'linear'), () => pill(c, '120 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      pill(c, 'PAGE 6 · DATELINE "CALGARY, DEC. 15"', CX, 1196, M.seg(t, 2.4, 2.8, 'linear'), { size: 34 });
      credit(c); vfx(c, info);
  } },
  // 2 THE REPORT: "The report that the Alberta Hotel has been sold to the C. P. R. is incorrect." + stamp INCORRECT
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[2].sceneDur;
      clip(c, t, info, D, { cy: 680, pk: [0, 1.0], z0: 1.45, z1: 1.45, fy0: 170, fy1: 222, hl: [[HL.report, H_(t, .4, D * .62)]] });
      stamp(c, 'INCORRECT', CX, 1140, M.seg(t, D * .66, D * .66 + .3, 'outCubic'), { size: 64, rot: -.06 });
      credit(c); vfx(c, info);
  } },
  // 3 THE LEASE: "The hotel has been leased to Mr. C. B. Tayperel, the manager of the Hotel Vancouver for a number of years." + chip
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[3].sceneDur;
      clip(c, t, info, D, { cy: 700, pk: [0, .9], z0: 1.45, z1: 1.45, fy0: 222, fy1: 300, hl: [[HL.lease, H_(t, .3, D * .85)]] });
      pill(c, 'LEASED, NOT SOLD', CX, 1150, M.seg(t, D * .35, D * .35 + .35, 'linear'), { size: 56 });
      credit(c); vfx(c, info);
  } },
  // 4 THE HOTEL: drawn front, OPENED 1890; the long bar draws on across the frame
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[4].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const f = M.seg(t, 0, D * .45, 'linear'), g = M.seg(t, D * .42, D * .55, 'linear');
      hotelFront(c, CX, 1420, M.lerp(1.0, 1.08, f), { alpha: 1 - g });
      pill(c, 'ALBERTA HOTEL · OPENED 1890', CX, 620, M.seg(t, .3, .7, 'linear') * (1 - g), { size: 64 });
      longBar(c, M.seg(t, D * .45, D * .85, 'outCubic'), g);
      below(c, M.seg(t, D * .6, D * .7, 'linear'), () => { M.text(c, 'said to be', CX, 470, { size: 46, weight: 700, align: 'center', color: CREAM }); M.text(c, 'the longest bar', CX, 540, { size: 96, weight: 800, align: 'center', color: GOLD }); M.text(c, 'in Western Canada', CX, 660, { size: 64, weight: 800, align: 'center', color: CREAM }); });
      dl(c, 'drawn illustration', 1010, 1500);
      credit(c, 'Sources: U of C Archives (Alberta Hotel fonds); Avenue Calgary; City of Calgary heritage walking tour'); vfx(c, info);
  } },
  // 5 1916: year flip, PROHIBITION; the bar fades; COMMERCIAL BLOCK
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[5].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      longBar(c, 1, 1 - M.seg(t, D * .3, D * .55, 'linear'));
      const f = M.seg(t, .2, .9, 'inOutCubic'); st(c, f < .5 ? '1906' : '1916', CX, 420 + Math.abs(Math.sin(f * Math.PI)) * 30, { size: 220, color: f < .5 ? CREAM : GOLD, alpha: 1 - .7 * Math.sin(f * Math.PI) });
      stamp(c, 'PROHIBITION', CX, 780, M.seg(t, 1.0, 1.3, 'outCubic'), { size: 64, rot: -.05 });
      pill(c, 'BAR CLOSED', CX, 930, M.seg(t, D * .3, D * .3 + .3, 'linear'), { size: 50 });
      pill(c, 'HOTEL → COMMERCIAL BLOCK', CX, 1040, M.seg(t, D * .55, D * .55 + .35, 'linear'), { size: 46 });
      dl(c, 'drawn illustration', 1010, 1530);
      credit(c, 'Source: City of Calgary, Historic Downtown Calgary heritage walking tour'); vfx(c, info);
  } },
  // 6 TODAY: drawn street corner, pin on the southeast corner of Stephen Avenue and 1 Street SW
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      cornerMap(c, t, D);
      pill(c, 'TODAY: STILL ON STEPHEN AVENUE', CX, 300 + 60, M.seg(t, D * .45, D * .6, 'linear'), { size: 46 });
      credit(c, 'Sources: City of Calgary heritage walking tours; Avenue Calgary; HMdb Stephen Avenue marker'); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .3; hotelFront(c, CX + 330, 1900, .7); c.restore();
      M.closer(c, 'Have you walked past the old Alberta Hotel? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['alberta', 'hotel?', 'yes', 'no?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 8;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1530, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum and the hook's sign creak are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .25, sfx: 'whoosh', gain: -16 }, { t: .6, sfx: 'pop', gain: -14 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + .9, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.2, sfx: 'whoosh', gain: -18 }, { t: T(1) + 1.7, sfx: 'thud', gain: -13 }, { t: T(1) + 2.4, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + DUR[2] * .66, sfx: 'stamp', gain: -10 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + DUR[3] * .35, sfx: 'pop', gain: -13 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .3, sfx: 'pop', gain: -14 }, { t: T(4) + DUR[4] * .45, sfx: 'whoosh', gain: -15 }, { t: T(4) + DUR[4] * .62, sfx: 'ping', gain: -14 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .55, sfx: 'tick', gain: -10 }, { t: T(5) + 1.0, sfx: 'stamp', gain: -11 }, { t: T(5) + DUR[5] * .55, sfx: 'pop', gain: -13 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + 1.0, sfx: 'ping', gain: -12 }, { t: T(6) + DUR[6] * .45, sfx: 'pop', gain: -14 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
