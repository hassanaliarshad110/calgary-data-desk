/* Calgary Insight · CALGARY, ON THIS DAY: Dec 13, 1904 ("In the news: for its size, Calgary 'leads the entire North-West' in building").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 13, 1904 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Daily Edmonton Bulletin, Tue Dec 13, 1904, p. 5, "Calgary's Building Record" (credited "Herald:") (Internet Archive / Peel's Prairie Provinces EDE_1904121301):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the page-5 item (assets/item.jpg). Highlight boxes from djvu.xml word boxes (crop coordinates).
 * Every word on screen maps to the claims table (packages/2026-12-13-HISTORY-1904-building-record.md; audit APPROVED round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [4.672, 6.464, 4.971, 7.061, 3.328, 4.823, 4.413, 5.157];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh four, Calgary's building boom made the news.", "A hundred and twenty-two years ago today, an Edmonton paper printed Calgary's building record.", "By the paper's count, one and a quarter million dollars of building that year.", "The item said that, for its size, Calgary compared well with Winnipeg, and led the entire North-West.", "And it said next year would probably be even bigger.", "Alberta wasn't even a province yet. That came the next September.", "Last year, building permits in Calgary topped seven billion dollars.", "Does Calgary still feel like one big building site? Yes or no?"];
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


// ================= story: Dec 13, 1904 — "Calgary's Building Record" =================
const SEGF = [[[0, "On this day in nineteen oh four,"], [.45, "Calgary's building boom made the news."]],
  [[0, "A hundred and twenty-two years ago today,"], [.45, "an Edmonton paper printed"], [.7, "Calgary's building record."]],
  [[0, "By the paper's count,"], [.27, "one and a quarter million dollars"], [.72, "of building that year."]],
  [[0, "The item said that, for its size,"], [.33, "Calgary compared well with Winnipeg,"], [.66, "and led the entire North-West."]],
  [[0, "And it said next year"], [.45, "would probably be even bigger."]],
  [[0, "Alberta wasn't even a province yet."], [.55, "That came the next September."]],
  [[0, "Last year, building permits in Calgary"], [.6, "topped seven billion dollars."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .25, tail: 1.8 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Daily Edmonton Bulletin, Dec 13, 1904, p. 5 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 13, 1904', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330, s = 'DAILY EDMONTON BULLETIN · DEC 13, 1904') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates, from the djvu word boxes: evidence/item_words.json, mast_words.json) ----------
const IMG = {};
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const IW = 860, IH = 995, MW = 5428, MH = 1250;
const HL = { head: [[52, 20, 815, 82]], herald: [[16, 108, 192, 152]],
  million: [[58, 158, 854, 208], [13, 211, 854, 259], [13, 264, 648, 313]],
  next: [[224, 419, 852, 466], [13, 471, 852, 521], [13, 520, 147, 575]],
  prop: [[4, 855, 854, 907], [13, 896, 854, 946], [13, 935, 460, 992]],
  date: [[1680, 1003, 3345, 1112]] };

// ---------- drawn objects (generic illustrations) ----------
function block(c, x, y, w, h, mono, shade = 0) { c.save(); const g = c.createLinearGradient(x, y, x, y + h);
  const tn = h => 'rgb(' + M.shade(h, 1 + shade).join(',') + ')'; g.addColorStop(0, tn(mono ? '#d8d8d8' : '#d9b77c')); g.addColorStop(1, tn(mono ? '#9a9a9a' : '#a8803f'));
  c.fillStyle = g; c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 10; c.shadowOffsetY = 5; c.fillRect(x, y, w, h); c.shadowColor = 'transparent';
  c.strokeStyle = mono ? 'rgba(0,0,0,.55)' : 'rgba(60,35,10,.6)'; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  c.fillStyle = mono ? 'rgba(0,0,0,.12)' : 'rgba(80,45,10,.15)'; for (let k = 0; k < 4; k++) c.fillRect(x + 8 + k * w / 4.4, y + 6, 3, h - 12); c.restore(); }
// a wall of blocks rising course by course; p = 0..1 progress (blocks fall in from above)
function wall(c, cx, base, p, o = {}) { const bw = 150, bh = 62, rows = o.rows || 5, cols = 4, n = rows * cols, mono = o.mono;
  for (let k = 0; k < n; k++) { const r = Math.floor(k / cols), col = k % cols, a = M.seg(p * n, k, k + 1, 'outBounce'); if (a <= 0) continue;
    const off = r % 2 ? bw / 2 : 0, x = cx - cols * bw / 2 - bw / 4 + col * bw + off, y = base - (r + 1) * bh;
    block(c, x + 2, y - (1 - a) * 180, bw - 4, bh - 4, mono, ((k * 37) % 5 - 2) * .04); } }
function derrick(c, x, base, swing, hang, o = {}) {   // a wooden mast-and-boom derrick with a block on its rope
  const ink = o.mono ? '#e6e6e6' : CREAM; c.save(); c.strokeStyle = ink; c.lineCap = 'round';
  c.lineWidth = 16; c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - 400); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(x, base - 400); c.lineTo(x - 110, base); c.moveTo(x, base - 400); c.lineTo(x + 90, base); c.stroke();
  const ang = -.95 + swing, L = 330, bx = x + Math.cos(ang) * L, by = base - 90 + Math.sin(ang) * L;
  c.lineWidth = 13; c.beginPath(); c.moveTo(x, base - 90); c.lineTo(bx, by); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(x, base - 400); c.lineTo(bx, by); c.stroke(); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by + hang); c.stroke();
  c.restore(); if (o.block !== false) block(c, bx - 60, by + hang, 120, 52, o.mono); }
function hookArt(c, t, o = {}) {
  const th = o.thumb, p = th ? 1 : M.seg(t, .05, 1.5, 'linear'); bg(c, t * 3, { mono: true, ring: .09 });
  c.save(); c.globalAlpha = .3; c.fillStyle = '#000'; c.beginPath(); c.ellipse(CX + 40, 1300, 400, 30, 0, 0, 7); c.fill(); c.restore();
  wall(c, CX + 150, 1300, p, { mono: true, rows: 4 });
  derrick(c, CX - 320, 1300, th ? .05 : .08 * Math.sin(t * 2.4), 110 + (th ? 0 : 14 * Math.sin(t * 3)), { mono: true });
  stamp(c, 'BUILDING RECORD', CX + 110, 1150, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 58, rot: -.1 });
  dl(c, 'drawn illustration', 1010, 1308);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 13, 1904', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 572, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, 'For its size, Calgary “leads the entire North-West”', th ? 9 : t, CX, 628, { t0: -.6, every: .05, size: 74, maxW: 1000, color: '#f4f4f4', highlight: ['“leads', 'North-West”'], accent: th ? GOLD : '#ffffff' });
  M.text(c, 'in building · a Herald item reprinted in Edmonton', CX, 872, { size: 34, weight: 700, align: 'center', color: th ? CREAM : '#d8d8d8' });
}
const ALB = [[-120, 60], [-110, 60], [-110, 49], [-114.06, 49], [-114.4, 49.5], [-114.7, 50.3], [-115.3, 50.7], [-115.9, 51.1], [-116.5, 51.7], [-117.2, 52.2], [-117.9, 52.6], [-118.4, 52.9], [-118.8, 53.2], [-119.4, 53.5], [-120, 53.9]];
function alberta(c, cx, cy, sc0, p, o = {}) {   // drawn outline of today's Alberta (schematic), Calgary pin
  const P = ([lo, la]) => [cx + (lo + 115) * sc0 * .62, cy - (la - 54.5) * sc0];
  c.save(); c.beginPath(); ALB.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = `rgba(242,182,50,${.28 * p})`; c.fill(); c.setLineDash([24, 14]); c.lineDashOffset = -o.t * 30; c.strokeStyle = CREAM; c.lineWidth = 6; c.globalAlpha = Math.min(1, p * 3); c.stroke(); c.restore();
  const [x, y] = P([-114.07, 51.05]), k = M.seg(p, .5, 1, 'outBack'); if (k > 0) { c.save(); c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, 16 * k, 0, 7); c.fill(); c.restore();
    M.text(c, 'Calgary', x + 30, y - 4, { size: 42, weight: 800, color: '#fff', base: 'middle', alpha: Math.min(1, k) }); } }
function skyline(c, base, p, t) {   // generic silhouettes and two cranes rising (drawn, no real buildings)
  const B = [[60, 120, 380], [190, 110, 560], [310, 140, 470], [460, 120, 700], [590, 150, 520], [750, 110, 640], [870, 130, 430]];
  B.forEach(([x, w, h], i) => { const a = M.ease.outCubic(M.seg(p, i * .08, i * .08 + .45, 'linear')); if (a <= 0) return; const hh = h * a;
    c.fillStyle = 'rgba(30,20,10,.92)'; c.fillRect(x, base - hh, w, hh); c.fillStyle = 'rgba(242,182,50,.35)';
    for (let yy = base - hh + 24; yy < base - 20; yy += 46) for (let xx = x + 16; xx < x + w - 20; xx += 34) if (((xx * 7 + yy * 3) | 0) % 5 > 1) c.fillRect(xx, yy, 14, 20); });
  [[420, 820], [820, 760]].forEach(([x, h], i) => { const a = M.seg(p, .3 + i * .15, .8 + i * .15, 'outCubic'); if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = CREAM; c.lineWidth = 6;
    c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - h); c.moveTo(x - 160, base - h + 10); c.lineTo(x + 260, base - h + 10); c.stroke();
    const tx = x + 120 + 60 * Math.sin(t * 1.3 + i); c.lineWidth = 2; c.beginPath(); c.moveTo(tx, base - h + 10); c.lineTo(tx, base - h + 160); c.stroke(); c.restore(); });
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];
const fmtD = v => '$' + Math.round(v).toLocaleString('en-US');

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  // one clipping scene reading a passage: push to (fy), highlight list hl
  const clip = (c, t, info, D, o) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
    const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, o.pk[0], o.pk[1], 'inOutCubic');
    const z = M.lerp(o.z0, o.z1, pk) * (1 + .02 * M.seg(t, o.pk[1], D, 'linear'));
    scanClip(c, IMG.item, { cx: CX + d[0] * 14, cy: (o.cy || 760) + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: M.lerp(o.fx0 ?? IW / 2, o.fx1 ?? IW / 2, pk), fy: M.lerp(o.fy0, o.fy1, pk), win: WIN(330, 900), rot: o.rot || .012, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 });
  };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): blocks drop into a rising wall beside a derrick; BUILDING RECORD stamp; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .5, 1.6, 'inOutCubic');
      const zm = M.lerp(.215, .62, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 2510, pk), fy = M.lerp(MH / 2 + 60, 990, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(520, 500), hl: [[HL.date, H_(t, 1.1, 2.0)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 440);
      key(c, 'Tuesday, Dec 13, 1904', t, 1060, { t0: 1.2, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c, "Daily Edmonton Bulletin, Dec 13, 1904, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 1 122 YEARS AGO TODAY · the page-5 item: "Calgary's Building Record"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[1].sceneDur;
      clip(c, t, info, D, { drop: [1.4, 2.0], pk: [2.2, 3.4], z0: 1.12, z1: 1.3, fy0: IH / 2, fy1: 150, hl: [[HL.head, H_(t, 2.4, 3.2)], [HL.herald, H_(t, 3.4, 3.8)]] });
      below(c, 1 - M.seg(t, 1.5, 1.8, 'linear'), () => pill(c, '122 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      M.text(c, 'PAGE 5 · "CALGARY\'S BUILDING RECORD"', CX, 1262, { size: 38, weight: 800, align: 'center', color: GOLD, tracking: .04, alpha: M.seg(t, 2.6, 3.0, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 2 THE FIGURE: "One million and a quarter, is the record of building operations in Calgary for the present year." + counter
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[2].sceneDur;
      clip(c, t, info, D, { cy: 700, pk: [0, 1.0], z0: 1.3, z1: 1.38, fy0: 150, fy1: 236, hl: [[HL.million, H_(t, .6, 2.6)]] });
      const p = M.seg(t, 1.0, 2.8, 'linear'); if (p > 0) { c.save(); c.globalAlpha = Math.min(1, p * 4); c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, 90, 1010, W - 180, 230, 18); c.fill(); c.restore();
        M.text(c, fmtD(1250000 * M.ease.outExpo(p)), CX, 1030, { size: 120, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, p * 4) });
        M.text(c, "THE PAPER'S FIGURE · 1904", CX, 1168, { size: 40, weight: 800, align: 'center', color: CREAM, tracking: .05, alpha: Math.min(1, p * 4) }); }
      credit(c); vfx(c, info);
  } },
  // 3 THE CLAIM: "Proportionately, it compares favorably with Winnipeg, and leads the entire North-West." + stamp
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[3].sceneDur;
      clip(c, t, info, D, { cy: 800, pk: [0, 1.3], z0: 1.15, z1: 1.38, fy0: 500, fy1: 820, hl: [[HL.prop, H_(t, 1.2, D - 1.2)]] });
      stamp(c, 'LEADS THE NORTH-WEST', CX, 1150, M.seg(t, D - 1.4, D - 1.1, 'outCubic'), { size: 54, rot: -.05 });
      M.text(c, '"Proportionately" = for its size', CX, 1290, { size: 34, weight: 700, align: 'center', color: CREAM, alpha: M.seg(t, 1.6, 2.0, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 4 NEXT YEAR: "That next year will even exceed these figures, is said to be probable." + 1904 -> 1905 ?
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[4].sceneDur;
      clip(c, t, info, D, { cy: 690, pk: [0, 1.0], z0: 1.38, z1: 1.38, fy0: 900, fy1: 490, hl: [[HL.next, H_(t, .7, D - .4)]] });
      const f = M.seg(t, 1.2, 1.7, 'inOutCubic'); c.save(); c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, 250, 1040, W - 500, 190, 18); c.globalAlpha = M.seg(t, .2, .5, 'linear'); c.fill(); c.restore();
      st(c, f < .5 ? '1904' : '1905 ?', CX, 1052 + Math.abs(Math.sin(f * Math.PI)) * 30, { size: 140, color: f < .5 ? CREAM : GOLD, alpha: M.seg(t, .2, .5, 'linear') * (1 - .7 * Math.sin(f * Math.PI)) });
      credit(c); vfx(c, info);
  } },
  // 5 NOT A PROVINCE YET: drawn Alberta outline fills in; PROVINCE OF ALBERTA · SEPT 1, 1905
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'IN 1904', CX, 330, { size: 70, color: CREAM, alpha: M.seg(t, 0, .3, 'linear') });
      M.text(c, 'District of Alberta, North-West Territories', CX, 420, { size: 38, weight: 700, align: 'center', color: '#e6d6b0', alpha: M.seg(t, .2, .6, 'linear') });
      alberta(c, CX + 40, 800, 52, M.seg(t, .3, 2.2, 'linear'), { t: info.t });
      dl(c, 'drawn illustration, not to scale', 1010, 1130);
      pill(c, 'PROVINCE OF ALBERTA · SEPT 1, 1905', CX, 1210, M.seg(t, 2.4, 2.8, 'linear'), { size: 44 });
      credit(c, 'Sources: Government of Alberta; Provincial Archives of Alberta'); vfx(c, info);
  } },
  // 6 TODAY: skyline and cranes rise; $7.4 BILLION in building permits (2025)
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'TODAY', CX, 320, { size: 110, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      skyline(c, 1300, M.seg(t, .1, 2.6, 'linear'), info.t);
      const p = M.seg(t, .8, 2.6, 'linear'); c.save(); c.fillStyle = 'rgba(12,7,3,.8)'; c.globalAlpha = Math.min(1, p * 4); M.rr(c, 110, 470, W - 220, 290, 18); c.fill(); c.restore();
      M.text(c, '$' + (7.4 * M.ease.outExpo(p)).toFixed(1) + ' BILLION', CX, 490, { size: 116, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, p * 4) });
      M.text(c, '2025 · BUILDING PERMITS · CALGARY', CX, 630, { size: 40, weight: 800, align: 'center', color: CREAM, tracking: .04, alpha: Math.min(1, p * 4) });
      M.text(c, 'not adjusted for inflation', CX, 690, { size: 30, weight: 600, align: 'center', color: '#cfc3a5', alpha: Math.min(1, p * 4) });
      dl(c, 'drawn illustration', 1010, 1380);
      credit(c, 'Source: Alberta Regional Dashboard (Government of Alberta), value of building permits, 2025'); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .4; wall(c, CX + 300, 1700, 1, { rows: 3 }); c.restore();
      M.closer(c, 'Does Calgary still feel like one big building site? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['building', 'site?', 'Yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum and block thuds are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .25, sfx: 'whoosh', gain: -16 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.1, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.4, sfx: 'whoosh', gain: -18 }, { t: T(1) + 1.9, sfx: 'thud', gain: -13 }, { t: T(1) + 2.4, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + 1.0, sfx: 'tick', gain: -10 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + DUR[3] - 1.4, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.2, sfx: 'pop', gain: -13 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + 2.4, sfx: 'ping', gain: -13 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .8, sfx: 'tick', gain: -10 }, { t: T(6) + 2.6, sfx: 'ping', gain: -12 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
