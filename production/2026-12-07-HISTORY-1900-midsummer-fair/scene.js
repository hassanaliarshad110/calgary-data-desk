/* Calgary Insight · CALGARY, ON THIS DAY: Dec 7, 1900 ("Calgary's big fair was once a fall fair").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 7, 1900 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Bulletin, Fri Dec 7, 1900, p. 2 (Internet Archive / Peel's Prairie Provinces EDD_1900120701): page-2 running head with
 * the date (assets/masthead.jpg) and column 2 "INTER-WESTERN PACIFIC EXHIBITION." (assets/item.jpg, column 2 only).
 * Word boxes: assets/words.json (djvu.xml OCR coordinates, inlined below). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.909, 5.035, 3.093, 4.779, 4.012, 5.12, 5.397, 4.011];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen hundred, Calgary's fair made the news: it planned a move to summer.", "A hundred and twenty-six years ago today, the Edmonton Bulletin printed it.", "Calgary's fair had started out as a fall fair.", "But at its annual meeting, it chose midsummer for future exhibitions.", "Its newly elected vice-president was Alfred Ernest Cross.", "In nineteen twelve, he was one of the Big Four who backed the first Stampede.", "Today, the fair's grounds are Stampede Park, and the show runs every July.", "Summer or fall: when would you hold Calgary's big fair?"];
const SEGF = [[[0, "On this day in nineteen hundred,"], [.36, "Calgary's fair made the news:"], [.66, "it planned a move to summer."]],
  [[0, "A hundred and twenty-six years ago today,"], [.6, "the Edmonton Bulletin printed it."]],
  [[0, "Calgary's fair had started out as a fall fair."]],
  [[0, "But at its annual meeting,"], [.42, "it chose midsummer for future exhibitions."]],
  [[0, "Its newly elected vice-president"], [.55, "was Alfred Ernest Cross."]],
  [[0, "In nineteen twelve, he was one of the Big Four"], [.64, "who backed the first Stampede."]],
  [[0, "Today, the fair's grounds are Stampede Park,"], [.6, "and the show runs every July."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Bulletin, Dec 7, 1900, p. 2 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', COPPER = '#b5652d', LEAF = '#c0632a', SKY = '#6f8f9f';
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
  const m = 14 / z, r = M.rng(o.seed || 1908), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 7, 1900', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -400, -36, 800, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'EDMONTON BULLETIN · DEC 7, 1900', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["INTER-WESTERN", 56, 30, 338, 62], ["PACIFIC", 355, 37, 488, 66], ["EXHIBITION.", 505, 40, 721, 68], ["The", 53, 86, 122, 124], ["annual", 153, 91, 278, 129], ["meeting", 306, 93, 454, 127], ["of", 478, 96, 516, 123], ["the", 544, 96, 600, 124], ["Inter-", 651, 96, 765, 124], ["Western", 23, 120, 176, 158], ["Pacific", 209, 126, 328, 152], ["Exhib\u2018tion", 358, 129, 551, 158], ["associa-", 615, 129, 765, 169], ["tionj", 23, 159, 96, 187], ["took", 107, 158, 187, 194], ["place", 209, 161, 299, 192], ["in", 321, 163, 352, 188], ["Calgary", 373, 165, 517, 199], ["on", 538, 175, 579, 193], ["Wednes-", 605, 168, 765, 195], ["day,", 25, 192, 95, 225], ["Nov,", 127, 194, 201, 222], ["28th.", 229, 197, 314, 224], ["The", 356, 198, 421, 226], ["financial", 449, 201, 609, 230], ["state-", 657, 205, 766, 232], ["ment", 25, 235, 119, 256], ["showed", 136, 232, 271, 262], ["a", 289, 244, 305, 260], ["balance-in", 327, 235, 516, 267], ["favor", 538, 239, 633, 268], ["of", 652, 241, 687, 270], ["\u2018the", 703, 241, 768, 271], ["company", 22, 275, 182, 301], ["of", 205, 271, 240, 296], ["$2,786.", 264, 271, 380, 304], ["It", 424, 274, 452, 300], ["was", 480, 284, 547, 303], ["decided", 572, 277, 706, 306], ["to", 733, 281, 766, 309], ["make", 27, 304, 122, 327], ["an", 151, 313, 192, 330], ["offer", 217, 306, 308, 344], ["to", 325, 313, 370, 345], ["the", 396, 310, 453, 335], ["city", 478, 311, 548, 344], ["council", 576, 315, 704, 342], ["to", 734, 321, 770, 344], ["lease", 25, 336, 111, 362], ["the", 140, 339, 198, 377], ["exhibition", 221, 341, 409, 369], ["grownds", 430, 349, 583, 376], ["for", 630, 350, 683, 376], ["21", 732, 350, 766, 376], ["years,", 27, 379, 132, 416], ["with", 151, 376, 228, 403], ["the", 249, 377, 303, 405], ["option", 318, 380, 437, 419], ["of", 448, 382, 485, 409], ["purchase,", 501, 384, 674, 417], ["Also", 689, 385, 771, 414], ["ta", 28, 414, 62, 435], ["hold", 80, 411, 152, 437], ["future", 175, 412, 290, 441], ["exhibitions", 311, 416, 514, 447], ["at", 534, 429, 568, 450], ["mid-sum-", 591, 422, 768, 451], ["mer,", 29, 454, 106, 474], ["J.", 137, 448, 167, 474], ["R.", 200, 451, 234, 476], ["Sutherland,", 263, 453, 480, 487], ["was", 512, 465, 578, 485], ["elected", 627, 459, 757, 489], ["president:", 31, 493, 212, 522], ["A,", 237, 497, 270, 523], ["E.", 295, 497, 329, 522], ["Cross,", 352, 500, 460, 532], ["M.", 485, 501, 528, 528], ["L.", 555, 503, 586, 528], ["A.,", 615, 505, 660, 537], ["vice-", 685, 506, 770, 533], ["President;", 32, 535, 209, 564], ["and", 240, 539, 304, 564], ["John", 333, 541, 421, 569], ["de", 450, 544, 490, 569], ["Sousa,", 518, 545, 630, 573], ["secre-", 662, 556, 769, 574], ["tary.", 30, 586, 115, 614], ["The", 157, 581, 221, 610], ["necessary", 253, 594, 428, 623], ["committees", 459, 590, 670, 622], ["were", 685, 602, 771, 624], ["appointed,", 33, 627, 218, 660], ["No", 262, 633, 310, 658], ["pains", 329, 635, 423, 667], ["will", 446, 638, 514, 666], ["be", 534, 638, 575, 666], ["spared", 595, 643, 715, 674], ["ito", 738, 648, 772, 673], ["ensure", 31, 679, 153, 699], ["the", 172, 675, 229, 701], ["success", 247, 685, 378, 705], ["of", 394, 681, 431, 707], ["the", 451, 682, 506, 709], ["fair", 527, 683, 595, 710], ["of", 612, 685, 649, 712], ["1901,", 672, 688, 753, 717]];
const IW = 780, IH = 735, MW = 1800, MH = 150;   // crop sizes (px)
const HL = () => ({ head: rects(WORDS.item, 0, 2, 5), meeting: rects(WORDS.item, 3, 5, 5), calgary: rects(WORDS.item, 14, 17, 5),
  mid: rects(WORDS.item, 60, 67, 5), cross: rects(WORDS.item, 74, 81, 5), date: [[1236, 50, 1678, 112]] });

// ---------- drawn objects (generic illustrations, not to scale) ----------
function leaf(c, x, y, s, rot, col) {   // a simple five-lobed leaf
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = col;
  for (const a of [-1.25, -.62, 0, .62, 1.25]) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -26, 11, 28, 0, 0, 7); c.fill(); c.restore(); }
  c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 34); c.stroke(); c.restore();
}
function leaves(c, t, o = {}) {   // drifting leaves; o.n, o.mono, o.alpha, o.y0/o.y1 band
  const n = o.n || 14, y0 = o.y0 ?? 300, y1 = o.y1 ?? 1450; c.save(); c.globalAlpha *= o.alpha ?? 1;
  for (let i = 0; i < n; i++) { const r = M.rng(i * 37 + 11), sp = 70 + r() * 90, ph = r(), x0 = r() * W, yy = y0 + (((t * sp / (y1 - y0)) + ph) % 1) * (y1 - y0);
    const x = x0 + Math.sin(t * (1 + r()) + i) * 60, col = o.mono ? ['#cfcfcf', '#9a9a9a', '#e6e6e6'][i % 3] : [LEAF, '#d99a3a', RUST][i % 3];
    leaf(c, x, yy, .7 + r() * .7, t * (r() - .5) * 3 + i, col); }
  c.restore();
}
function sun(c, x, y, R, t, o = {}) { c.save(); c.translate(x, y); c.globalAlpha *= o.alpha ?? 1; const col = o.mono ? '#f2f2f2' : GOLD;
  c.strokeStyle = col; c.lineWidth = R * .09; c.lineCap = 'round'; c.rotate(t * .25);
  for (let k = 0; k < 12; k++) { c.save(); c.rotate(k * Math.PI / 6); c.beginPath(); c.moveTo(0, -R * 1.25); c.lineTo(0, -R * 1.6); c.stroke(); c.restore(); }
  c.fillStyle = col; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.restore(); }
function bunting(c, y, t, o = {}) {   // fair bunting strung across the frame, swaying
  const mono = o.mono, cols = mono ? ['#f0f0f0', '#9a9a9a', '#cfcfcf'] : [RUST, GOLD, CREAM], x0 = -20, x1 = W + 20, sag = o.sag || 70;
  c.save(); c.globalAlpha *= o.alpha ?? 1; const yy = x => y + sag * (1 - Math.pow((x - (x0 + x1) / 2) / ((x1 - x0) / 2), 2)) + 6 * Math.sin(t * 1.6 + x * .004);
  c.strokeStyle = mono ? '#dcdcdc' : '#e2d3ad'; c.lineWidth = 3; c.beginPath(); for (let x = x0; x <= x1; x += 20) x === x0 ? c.moveTo(x, yy(x)) : c.lineTo(x, yy(x)); c.stroke();
  let k = 0; for (let x = x0 + 30; x < x1 - 20; x += 72, k++) { const a = yy(x), b = yy(x + 56), sw = Math.sin(t * 2.2 + k) * .08;
    c.save(); c.translate(x + 28, (a + b) / 2); c.rotate(sw); c.fillStyle = cols[k % 3]; c.beginPath(); c.moveTo(-28, 0); c.lineTo(28, 0); c.lineTo(0, 58); c.closePath(); c.fill(); c.restore(); }
  c.restore();
}
function calPage(c, w, h, kind, mono) {   // a calendar page at (0,0) top-left; kind 'fall' or 'summer'
  c.fillStyle = mono ? '#f2f2f2' : '#efe0b8'; c.fillRect(0, 0, w, h);
  c.fillStyle = mono ? (kind === 'fall' ? '#5a5a5a' : '#8a8a8a') : (kind === 'fall' ? RUST : SKY); c.fillRect(0, 0, w, 86);
  M.text(c, kind === 'fall' ? 'FALL' : 'SUMMER', w / 2, 44, { size: 56, weight: 800, align: 'center', base: 'middle', color: '#fff', tracking: .08, shadow: false });
  if (kind === 'fall') { leaf(c, w / 2, h * .52, 3.0, -.2, mono ? '#4a4a4a' : LEAF); }
  else sun(c, w / 2, h * .54, 62, 0, { mono: false, alpha: 1 });
  c.strokeStyle = mono ? 'rgba(0,0,0,.25)' : 'rgba(36,23,11,.25)'; c.lineWidth = 2; for (let r = 0; r < 2; r++) for (let q = 0; q < 7; q++) c.strokeRect(14 + q * ((w - 28) / 7), h - 92 + r * 38, (w - 28) / 7, 38);
}
function calendar(c, x, y, s, flip, o = {}) {   // wall calendar on a nail; flip 0 = FALL page shown, 1 = page turned up to SUMMER
  const mono = o.mono, w = 360, h = 420; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.swing || 0);
  c.strokeStyle = mono ? '#ddd' : CREAM; c.lineWidth = 3; c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -46); c.lineTo(60, 0); c.stroke();
  c.fillStyle = mono ? '#bbb' : '#8a7a5a'; c.beginPath(); c.arc(0, -46, 8, 0, 7); c.fill();
  c.translate(-w / 2, 0); c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 12; c.fillStyle = mono ? '#f2f2f2' : '#efe0b8'; c.fillRect(0, 0, w, h); c.restore();
  calPage(c, w, h, 'summer', mono);
  const f = Math.max(0, Math.min(1, flip)), k = Math.cos(f * Math.PI);
  if (f < 1) { c.save(); c.scale(1, k); if (k > 0) calPage(c, w, h, 'fall', mono); else { c.fillStyle = mono ? '#d8d8d8' : '#d9c79c'; c.fillRect(0, 0, w, h); } c.restore(); }
  c.fillStyle = mono ? '#333' : INK; c.fillRect(-6, -10, w + 12, 18); for (let q = 0; q < 9; q++) { c.fillStyle = mono ? '#aaa' : '#8a7a5a'; c.beginPath(); c.arc(20 + q * 40, -1, 5, 0, 7); c.fill(); }
  c.restore();
}
function hat(c, x, y, s, o = {}) {   // a generic cowboy hat
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#c9a56a'; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.ellipse(0, 0, 120, 26, 0, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-62, -4); c.bezierCurveTo(-70, -80, -40, -96, 0, -78); c.bezierCurveTo(40, -96, 70, -80, 62, -4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = o.band || RUST; c.fillRect(-62, -26, 124, 16); c.restore();
}
function grandstand(c, x, y, s, o = {}) {   // a generic fair grandstand silhouette
  c.save(); c.translate(x, y); c.scale(s, s); const col = o.col || '#5a4326';
  c.fillStyle = col; c.beginPath(); c.moveTo(-200, 0); c.lineTo(-200, -90); c.lineTo(200, -150); c.lineTo(200, 0); c.closePath(); c.fill();
  c.fillStyle = '#8a6a40'; c.beginPath(); c.moveTo(-220, -100); c.lineTo(220, -166); c.lineTo(220, -150); c.lineTo(-220, -84); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(241,226,189,.6)'; c.lineWidth = 3; for (let r = 1; r < 5; r++) { c.beginPath(); c.moveTo(-196, -90 + r * 18); c.lineTo(196, -150 + r * 28); c.stroke(); }
  for (const fx of [-200, 0, 200]) { const top = fx === -200 ? -90 : fx === 0 ? -120 : -150; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(fx, top - 10); c.lineTo(fx, top - 60); c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.moveTo(fx, top - 60); c.lineTo(fx + 34, top - 50); c.lineTo(fx, top - 40); c.fill(); }
  c.restore();
}
function hookArt(c, t, o = {}) {
  const th = o.thumb, flip = th ? .32 : M.seg(t, 1.3, 2.1, 'inOutCubic');
  bg(c, t * 3, { mono: true, ring: .09 });
  bunting(c, 770, t, { mono: true, sag: 56 });
  leaves(c, th ? 2.2 : t + 2, { mono: true, n: 10, y0: 860, y1: 1300, alpha: .9 * (1 - (th ? .3 : flip * .7)) });
  calendar(c, CX, 905, .8, flip, { mono: true, swing: th ? .02 : Math.sin(t * 2.4) * .03 });
  M.text(c, 'drawn illustration', 960, 1250, { size: 22, weight: 600, align: 'right', color: '#d0d0d0' });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, 1540, 56, 9, 0, tickSec(t) + 12, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 7, 1900', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.kinetic(c, "Calgary's big fair was once a fall fair", th ? 9 : t, CX, 598, { t0: -.6, every: .05, size: 84, maxW: 980, color: '#f4f4f4', highlight: ['fall'], accent: th ? GOLD : '#ffffff' });
}
// ---------- today: drawn map (Bow and Elbow), pin on Stampede Park, drawn grandstand ----------
function cityMap(c, t, D) {
  const pk = M.seg(t, 0, D, 'inOutSine'), z = M.lerp(1.0, 1.05, pk);
  c.save(); c.translate(CX, 820); c.scale(z, z); c.translate(-CX, -820);
  c.fillStyle = '#d9c9a3'; M.rr(c, 70, 470, 900, 760, 24); c.fill(); c.save(); M.rr(c, 70, 470, 900, 760, 24); c.clip();
  const rp = M.seg(t, .1, 1.6, 'inOutCubic'); c.save(); c.beginPath(); c.rect(70, 470, 900 * rp, 800); c.clip();
  c.strokeStyle = '#5f7f8f'; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.moveTo(70, 640); c.bezierCurveTo(250, 600, 420, 720, 560, 700); c.bezierCurveTo(700, 690, 760, 760, 830, 880); c.lineTo(980, 1120); c.stroke();   // Bow
  c.lineWidth = 12; c.beginPath(); c.moveTo(430, 1240); c.bezierCurveTo(470, 1050, 600, 980, 560, 860); c.bezierCurveTo(540, 790, 580, 740, 590, 702); c.stroke();      // Elbow
  c.restore();
  const la = M.seg(t, 1.2, 1.6, 'linear');
  M.text(c, 'BOW RIVER', 150, 585, { size: 26, weight: 700, align: 'left', color: '#3e5a66', alpha: la });
  M.text(c, 'ELBOW RIVER', 250, 1050, { size: 26, weight: 700, align: 'left', color: '#3e5a66', alpha: la });
  M.text(c, 'DOWNTOWN', 330, 760, { size: 32, weight: 800, align: 'center', color: '#5a4a2c', alpha: la });
  c.restore();
  const K = [650, 930], pp = M.seg(t, .9, 1.4, 'outBack');
  if (pp > 0) { c.save(); c.translate(K[0], K[1] - (1 - pp) * 60); c.globalAlpha *= Math.min(1, pp * 2); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, -46, 26, 0, 7); c.moveTo(-18, -32); c.lineTo(0, 0); c.lineTo(18, -32); c.fill(); c.stroke(); c.restore();
    const rr = (((t * 1.2) % 1) + 1) % 1; c.save(); c.strokeStyle = `rgba(242,182,50,${1 - rr})`; c.lineWidth = 5; c.beginPath(); c.arc(K[0], K[1], 20 + rr * 70, 0, 7); c.stroke(); c.restore(); }
  below(c, M.seg(t, 1.3, 1.7, 'linear'), () => { M.chip(c, 'STAMPEDE PARK', K[0] + 40, K[1] + 26, { align: 'center', size: 40, weight: 800, bg: GOLD, color: INK }); });
  const fa = M.seg(t, 2.0, 2.6, 'outCubic');
  below(c, fa, () => { grandstand(c, 760, 1185 - (1 - fa) * 30, .62); M.text(c, 'drawn, not to scale', 940, 1200, { size: 20, weight: 600, align: 'right', color: '#3e2f18' }); });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#f0dcae'; c.fillRect(0, 0, W, H); c.restore();
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL();
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): drawn wall calendar turning FALL -> SUMMER, bunting, drifting leaves; tag, date and hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real running head drops onto the desk, the date highlighted; paper tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .7, 2.0, 'inOutCubic');
      const zm = M.lerp(.5, .7, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1150, pk), fy = M.lerp(MH / 2, 80, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 520, 920, 480], hl: [[L.date, H_(t, 1.3, 2.5)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 400);
      credit(c); vfx(c, info);
  } },
  // 1 126 YEARS AGO TODAY · the column-2 clipping: headline, then "took place in Calgary"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.9, 2.2, 'linear'), () => pill(c, '126 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.8, 2.4, 'outBack'), z = 1.13 * (1 + .03 * M.seg(t, 2.4, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 790 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: IH / 2, win: [40, 330, 920, 920], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.head, H_(t, 2.4, 3.3)], [L.calgary, H_(t, 3.4, 4.3)]] });
      credit(c); vfx(c, info);
  } },
  // 2 IT STARTED AS A FALL FAIR: falling leaves, the calendar on its FALL page, chip 1886 · FIRST FAIR
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      leaves(c, info.t, { n: 16, y0: 300, y1: 1450 });
      calendar(c, CX, 430 + (1 - M.seg(t, 0, .5, 'outBack')) * 60, .8, 0, { swing: Math.sin(info.t * 2) * .03 });
      key(c, 'It started as a fall fair', t, 860, { t0: .3, size: 92, maxW: 960, highlight: ['fall'], every: .08 });
      pill(c, '1886 · FIRST FAIR', CX, 1150, M.seg(t, 1.2, 1.6, 'linear'), { size: 48, bg: GOLD });
      M.text(c, 'drawn illustration', 960, 800, { size: 22, weight: 600, align: 'right', color: '#e2d3ad' });
      credit(c, 'Sources: Foran (ed.), Icon, Brand, Myth (AU Press, 2008); L. C. English, U of C thesis (1999); Calgary Stampede SAM Centre'); vfx(c, info);
  } },
  // 3 THE DECISION: "The annual meeting" ... "Also to hold future exhibitions at mid-summer." + key line, a drawn sun rising
  { dur: sc[3].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      sun(c, CX + 380, M.lerp(1420, 1240, M.seg(t, .6, 2.6, 'outCubic')), 46, info.t, { alpha: M.seg(t, .6, 1.2, 'linear') });
      const fy = M.lerp(120, 420, M.seg(t, .5, 1.6, 'inOutCubic')), z = M.lerp(1.12, 1.2, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy, rot: -.01, win: [40, 330, 920, 600], hl: [[L.meeting, H_(t, .1, 1.0)], [L.mid, H_(t, 1.6, D - .4)]] });
      key(c, 'Future fairs: midsummer', t, 1010, { t0: 1.8, size: 92, maxW: 960, highlight: ['midsummer'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 4 THE MAN: "A. E. Cross, M. L. A., vice-president" highlighted
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.12, 1.17, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: 515, rot: .01, win: [40, 330, 920, 600], hl: [[L.cross, H_(t, .3, D - .6)]] });
      key(c, 'Elected vice-president:', t, 985, { t0: 1.0, size: 72, maxW: 1000, every: .08 });
      key(c, 'A. E. Cross', t, 1075, { t0: 1.4, size: 100, maxW: 1000, highlight: ['Cross'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 5 THE TWIST: dated points 1900 -> 1912 lighting in turn; four drawn hats pop in one by one
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const y = 470, X = [240, 780];
      c.save(); c.strokeStyle = 'rgba(241,226,189,.3)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[1], y); c.stroke(); c.restore();
      [['1900', 'VICE-PRESIDENT OF THE FAIR', .05], ['1912', 'ONE OF THE BIG FOUR WHO BACKED THE FIRST STAMPEDE', .9]].forEach(([s, sub, at], i) => { const on = t >= at; const p = M.seg(t, at, at + .4, 'outBack');
        c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18 + 6 * p, 0, 7); c.fill();
        M.text(c, s, X[i], y + 40, { size: 72, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' });
        if (on) M.text(c, sub, X[i], y + 132, { size: 32, weight: 800, align: 'center', color: CREAM, maxW: 440, alpha: Math.min(1, p * 2) }); });
      [[CX - 330, 2.2], [CX - 110, 2.6], [CX + 110, 3.0], [CX + 330, 3.4]].forEach(([hx, at], i) => { const p = M.seg(t, at, at + .35, 'outBack'); if (p <= 0) return;
        c.save(); c.globalAlpha *= Math.min(1, p * 2); hat(c, hx, 1080 - (1 - p) * 60 + Math.sin(info.t * 2 + i) * 4, .78, { band: [RUST, GOLD, '#4a3520', '#6a3d0c'][i] }); c.restore(); });
      key(c, 'The Big Four', t, 1160, { t0: 2.4, size: 84, maxW: 900, highlight: ['Four'], every: .1 });
      M.text(c, 'drawn illustration', 960, 1290, { size: 22, weight: 600, align: 'right', color: '#e2d3ad', alpha: M.seg(t, 2.2, 2.6, 'linear') });
      credit(c, 'Sources: Wikipedia (Alfred Ernest Cross; The Big Four (Calgary); Calgary Stampede)'); vfx(c, info);
  } },
  // 6 TODAY: drawn map with the Stampede Park pin, grandstand, chips TODAY and EVERY JULY
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, {}); cityMap(c, t, D);
      pill(c, 'TODAY', CX, 400, M.seg(t, .0, .4, 'linear'), { size: 54, bg: GOLD });
      pill(c, 'EVERY JULY', CX - 230, 1180, M.seg(t, 3.0, 3.4, 'linear'), { size: 46, bg: CREAM });
      M.source(c, 'Sources: Calgary Stampede SAM Centre; Wikipedia (Calgary Stampede); calgarystampede.com · map and grandstand drawn, not to scale', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .4 * M.seg(t, 0, .6, 'linear'); calendar(c, CX + 330, 1520, .42, .5 + .5 * Math.sin(info.t * 1.2), {}); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Summer or fall: when would you hold Calgary\'s big fair?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['Summer', 'fall'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle and projector hum are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 1.35, sfx: 'whoosh', gain: -18 }, { t: 2.00, sfx: 'tick', gain: -6 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.3, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.8, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.3, sfx: 'thud', gain: -13 }, { t: T(1) + 3.4, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + .3, sfx: 'thud', gain: -14 }, { t: T(2) + 1.2, sfx: 'pop', gain: -14 },
  { t: T(3) + .0, sfx: 'pop', gain: -13 }, { t: T(3) + 1.8, sfx: 'stamp', gain: -11 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.0, sfx: 'pop', gain: -14 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .05, sfx: 'pop', gain: -14 }, { t: T(5) + .9, sfx: 'stamp', gain: -11 },
  { t: T(5) + 2.2, sfx: 'pop', gain: -16 }, { t: T(5) + 2.6, sfx: 'pop', gain: -16 }, { t: T(5) + 3.0, sfx: 'pop', gain: -16 }, { t: T(5) + 3.4, sfx: 'pop', gain: -16 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .9, sfx: 'ping', gain: -13 }, { t: T(6) + 3.0, sfx: 'pop', gain: -15 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
