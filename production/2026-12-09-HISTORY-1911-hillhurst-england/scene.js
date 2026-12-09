/* Calgary Insight · CALGARY, ON THIS DAY: Dec 9, 1911 ("In the news: a Calgary neighbourhood team took on Liverpool's reserves in England").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 9, 1911 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: The Saturday News (Edmonton), Sat Dec 9, 1911, p. 4, "In the Athletic World" (Internet Archive / Peel's Prairie Provinces SDN_1911120901):
 * page-1 nameplate with the date line (assets/masthead.jpg) and page-4 column 1 (assets/item.jpg). Word boxes: assets/words.json (djvu.xml OCR).
 * Every word on screen maps to the claims table (packages/2026-12-09-HISTORY-1911-hillhurst-england.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [6.869, 5.355, 6.876, 6.229, 3.733, 6.891, 4.211, 3.749];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen eleven, Calgary's Hillhurst soccer team was in the news for its tour of England.", "A hundred and fifteen years ago today, an Edmonton weekly printed the story.", "It said Hillhurst opened against Liverpool's reserves, and lost by one goal in a nine-goal game.", "But first, England's Football Association had warned them not to play the touring Corinthians.", "They played anyway, and still got their games in England.", "In nineteen twenty-two, Hillhurst became the first Alberta team to win Canada's soccer championship.", "Today, Hillhurst is an inner-city community on the Bow River.", "Would you have risked the warning? Yes or no?"];
const SEGF = [[[0, "On this day in nineteen eleven,"], [.33, "Calgary's Hillhurst soccer team"], [.62, "was in the news for its tour of England."]],
  [[0, "A hundred and fifteen years ago today,"], [.62, "an Edmonton weekly printed the story."]],
  [[0, "It said Hillhurst opened"], [.3, "against Liverpool's reserves,"], [.58, "and lost by one goal in a nine-goal game."]],
  [[0, "But first, England's Football Association"], [.5, "had warned them not to play"], [.75, "the touring Corinthians."]],
  [[0, "They played anyway,"], [.45, "and still got their games in England."]],
  [[0, "In nineteen twenty-two,"], [.3, "Hillhurst became the first Alberta team"], [.68, "to win Canada's soccer championship."]],
  [[0, "Today, Hillhurst is an inner-city community"], [.66, "on the Bow River."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Saturday News (Edmonton), Dec 9, 1911, p. 4 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const MAPC = 'Map: City of Calgary community boundaries (Open Data) · river © OpenStreetMap contributors';
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', LEATHER = '#8a5a2b', PITCH = '#3f6b3a';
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
  const m = 14 / z, r = M.rng(o.seed || 1911), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 9, 1911', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -440, -36, 880, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'THE SATURDAY NEWS · EDMONTON · DEC 9, 1911', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }

// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["of", -1, 420, 18, 437], ["a", 8, 470, 18, 482], ["isl", -3, 1044, 13, 1060], ["IN", 201, 42, 262, 118], ["Tie", 286, 48, 363, 100], ["ATHLETIC", 256, 116, 460, 182], ["London", 84, 442, 155, 459], ["Truth", 171, 442, 228, 460], ["throws", 241, 442, 306, 460], ["this", 322, 442, 354, 460], ["interesting", 368, 442, 468, 464], ["sidelight", 482, 442, 562, 464], ["on", 45, 474, 67, 486], ["the", 80, 469, 110, 486], ["rceent", 123, 470, 180, 486], ["Calgary", 193, 468, 270, 491], ["football", 281, 469, 357, 486], ["team", 370, 470, 415, 487], ["tour", 428, 470, 466, 486], ["in", 478, 470, 494, 486], ["Great", 508, 468, 562, 486], ["Britain:", 45, 496, 116, 513], ["\u201cMy", 84, 522, 126, 544], ["friend", 142, 522, 198, 540], ["the", 216, 522, 246, 541], ["Sportsman", 263, 523, 366, 544], ["waxed", 390, 523, 450, 540], ["exceeding", 468, 523, 562, 545], ["wroth", 44, 550, 99, 566], ["with", 112, 549, 152, 567], ["the", 165, 550, 194, 566], ["Rev.", 208, 550, 250, 566], ["F.", 264, 550, 280, 566], ["B.", 294, 550, 312, 566], ["Meyer,", 327, 550, 390, 572], ["the", 404, 550, 434, 567], ["Archbishops", 446, 550, 562, 572], ["of", 44, 576, 64, 593], ["Canterbury", 76, 576, 186, 598], ["and", 198, 576, 232, 594], ["York,", 248, 576, 300, 597], ["and", 322, 576, 356, 594], ["a", 376, 582, 386, 594], ["few", 399, 576, 433, 594], ["other", 448, 577, 497, 594], ["spoil-", 510, 576, 562, 598], ["sports", 44, 604, 101, 624], ["for", 118, 602, 146, 620], ["protesting", 162, 603, 260, 625], ["against", 276, 603, 344, 625], ["the", 367, 604, 396, 620], ["Johnson-Wells", 419, 602, 562, 620], ["fight.", 44, 630, 90, 652], ["So", 110, 630, 134, 647], ["far", 146, 630, 174, 648], ["as", 186, 634, 205, 648], ["I", 218, 630, 222, 646], ["can", 236, 634, 268, 647], ["gather", 280, 630, 343, 651], ["England", 356, 630, 433, 652], ["is", 446, 630, 458, 648], ["in", 471, 630, 487, 648], ["conse-", 501, 635, 561, 648], ["quence", 44, 660, 110, 678], ["going", 124, 656, 178, 678], ["to", 192, 657, 209, 674], ["the", 224, 656, 254, 674], ["dogs.", 268, 656, 316, 678], ["Well,", 339, 656, 389, 678], ["let", 404, 657, 428, 674], ["me", 443, 662, 471, 674], ["call", 484, 657, 520, 674], ["my", 533, 662, 562, 679], ["contemporary\u2019s", 44, 684, 194, 705], ["attention", 210, 684, 296, 701], ["to", 314, 684, 331, 701], ["the", 348, 684, 378, 701], ["following", 393, 684, 484, 706], ["simple", 500, 684, 562, 706], ["facts,", 44, 710, 92, 728], ["The", 116, 710, 154, 728], ["Corinthians", 167, 709, 280, 728], ["play", 294, 710, 336, 732], ["Association", 356, 710, 464, 728], ["football,", 480, 710, 560, 731], ["they", 44, 736, 84, 758], ["are", 98, 742, 126, 754], ["old", 140, 736, 168, 754], ["public", 184, 736, 242, 759], ["school", 255, 737, 316, 754], ["and", 330, 738, 364, 755], ["university", 378, 737, 472, 759], ["players,", 486, 737, 559, 759], ["they", 39, 764, 82, 786], ["have", 94, 764, 139, 781], ["recently", 150, 764, 226, 786], ["been", 238, 764, 280, 781], ["on", 292, 769, 315, 781], ["tour", 328, 764, 366, 782], ["in", 376, 764, 392, 782], ["Canada", 404, 764, 474, 782], ["and", 485, 765, 520, 782], ["the", 532, 764, 560, 782], ["United", 44, 790, 105, 808], ["States.", 121, 791, 183, 808], ["The", 206, 790, 245, 815], ["Corinthians", 266, 790, 378, 808], ["are", 400, 796, 428, 808], ["a", 444, 796, 452, 808], ["club", 468, 790, 508, 808], ["that", 524, 792, 560, 808], ["owes", 43, 822, 90, 834], ["allegiance", 104, 817, 200, 839], ["to.", 213, 818, 232, 835], ["the", 248, 817, 276, 834], ["Amateur", 290, 818, 374, 834], ["Football", 388, 818, 467, 835], ["Associa-", 482, 818, 560, 834], ["tion.", 44, 844, 84, 861], ["When", 106, 844, 162, 862], ["they\u2019", 178, 844, 220, 866], ["got", 240, 844, 270, 866], ["to", 292, 844, 310, 860], ["Calgary,", 332, 844, 412, 866], ["Alberta,", 429, 844, 504, 864], ["they", 520, 844, 560, 866], ["were", 43, 876, 88, 888], ["fixed", 102, 871, 147, 888], ["up", 162, 876, 184, 892], ["to", 200, 870, 217, 888], ["play", 234, 870, 274, 892], ["Calgary.", 288, 871, 369, 892], ["The", 398, 871, 435, 888], ["crack", 454, 871, 506, 890], ["club", 522, 870, 560, 888], ["there", 42, 898, 90, 914], ["is", 103, 898, 116, 914], ["the", 130, 898, 158, 914], ["Hillhurst", 172, 898, 254, 914], ["team.", 268, 898, 320, 915], ["Naturally", 348, 897, 438, 920], ["their", 450, 898, 494, 914], ["mem-", 506, 902, 559, 914], ["bers", 43, 924, 80, 942], ["would", 94, 924, 150, 942], ["form", 165, 924, 210, 942], ["the", 226, 924, 254, 941], ["majority", 268, 924, 351, 946], ["of", 365, 924, 384, 941], ["the", 398, 924, 426, 942], ["home", 441, 924, 492, 942], ["team.", 508, 925, 558, 941], ["But", 43, 952, 73, 968], ["would", 88, 952, 143, 968], ["they", 158, 952, 198, 972], ["play?", 212, 950, 262, 972], ["There", 281, 952, 338, 968], ["was", 352, 956, 387, 968], ["consternation", 400, 951, 529, 968], ["in", 542, 952, 558, 968], ["the", 42, 978, 70, 995], ["camp.", 81, 982, 137, 1000], ["And", 157, 978, 194, 995], ["for", 206, 978, 234, 994], ["this", 246, 978, 278, 994], ["reason.", 290, 982, 358, 994], ["The", 370, 978, 408, 994], ["Hillhurst", 420, 978, 502, 995], ["team", 514, 979, 558, 994], ["were", 42, 1009, 87, 1022], ["arranging", 102, 1005, 194, 1026], ["a", 208, 1010, 217, 1022], ["tour", 234, 1006, 272, 1022], ["in", 286, 1004, 302, 1022], ["England", 319, 1004, 396, 1026], ["under", 411, 1004, 464, 1022], ["the", 479, 1004, 508, 1022], ["aus-", 522, 1010, 559, 1022], ["pices", 42, 1032, 88, 1052], ["of", 104, 1032, 122, 1048], ["the", 137, 1032, 167, 1048], ["Football", 182, 1031, 262, 1048], ["Association,", 278, 1032, 392, 1052], ["and", 409, 1032, 442, 1048], ["Mr.", 458, 1032, 488, 1048], ["F.", 506, 1032, 523, 1048], ["A.", 540, 1032, 558, 1048], ["Wall,", 42, 1058, 92, 1077], ["with", 106, 1058, 146, 1075], ["that", 160, 1058, 196, 1075], ["kindly", 210, 1058, 269, 1079], ["forethought", 282, 1058, 395, 1080], ["that", 409, 1058, 444, 1075], ["ever", 458, 1062, 500, 1074], ["ch.r-", 512, 1058, 558, 1074], ["acterises", 42, 1085, 122, 1102], ["his", 136, 1085, 161, 1102], ["actions", 175, 1084, 242, 1102], ["as", 256, 1090, 274, 1102], ["the", 288, 1084, 318, 1101], ["secretary", 332, 1086, 418, 1106], ["of", 432, 1085, 450, 1101], ["the", 464, 1085, 494, 1102], ["Foot-", 509, 1084, 559, 1101], ["ball", 42, 1111, 76, 1128], ["Association,", 92, 1111, 206, 1130], ["wrote", 224, 1112, 278, 1128], ["and", 296, 1112, 328, 1128], ["warned", 346, 1112, 414, 1128], ["the", 432, 1111, 460, 1128], ["Hillhurst", 477, 1110, 559, 1128], ["team", 42, 1139, 87, 1154], ["that", 104, 1138, 138, 1154], ["if", 154, 1138, 167, 1154], ["they", 182, 1138, 223, 1159], ["played", 239, 1138, 300, 1159], ["against", 323, 1138, 389, 1159], ["the", 405, 1138, 434, 1154], ["Corinthians", 448, 1138, 560, 1154], ["they", 42, 1164, 82, 1186], ["would", 92, 1164, 148, 1182], ["be", 160, 1164, 182, 1181], ["unable", 192, 1164, 254, 1181], ["to", 266, 1165, 283, 1180], ["meet", 295, 1166, 340, 1182], ["clubs", 352, 1164, 400, 1182], ["affiliated", 410, 1164, 491, 1181], ["to", 503, 1164, 520, 1180], ["the", 530, 1164, 559, 1180], ["Football", 43, 1191, 122, 1208], ["Association", 140, 1191, 248, 1208], ["in", 264, 1191, 280, 1208], ["England.", 306, 1190, 389, 1212], ["ttowever,", 422, 1195, 512, 1210], ["the", 531, 1190, 560, 1207], ["Hillhurst", 42, 1218, 122, 1234], ["men,", 134, 1222, 180, 1238], ["after", 192, 1218, 237, 1234], ["first", 248, 1218, 282, 1234], ["of", 294, 1218, 312, 1234], ["all", 323, 1218, 344, 1234], ["deciding", 356, 1218, 434, 1238], ["not", 444, 1218, 474, 1234], ["to", 484, 1218, 502, 1234], ["play,", 513, 1216, 558, 1238], ["ullimately", 42, 1244, 138, 1265], ["took", 152, 1244, 194, 1261], ["the", 209, 1244, 238, 1261], ["field.", 253, 1244, 298, 1261], ["And,", 320, 1244, 363, 1264], ["strange", 378, 1245, 447, 1264], ["as", 461, 1250, 480, 1261], ["it", 494, 1244, 506, 1260], ["may", 520, 1248, 560, 1265], ["seem,", 42, 1275, 94, 1290], ["they", 112, 1271, 152, 1292], ["are", 168, 1276, 196, 1288], ["now", 213, 1276, 252, 1287], ["playing", 268, 1270, 340, 1292], ["in", 362, 1271, 376, 1288], ["England", 400, 1271, 476, 1292], ["against", 494, 1270, 559, 1292], ["teams", 42, 1298, 98, 1314], ["affiliated", 111, 1297, 192, 1314], ["to", 208, 1298, 226, 1314], ["the", 242, 1298, 270, 1314], ["F.A.", 284, 1298, 324, 1314], ["They", 346, 1297, 396, 1318], ["opened", 410, 1297, 477, 1318], ["against", 493, 1296, 558, 1318], ["the", 42, 1324, 70, 1340], ["Liverpool", 84, 1324, 175, 1345], ["reserves,", 188, 1328, 270, 1344], ["who", 285, 1324, 324, 1340], ["beat", 338, 1324, 376, 1341], ["them", 390, 1324, 436, 1340], ["by", 450, 1324, 472, 1346], ["the", 484, 1324, 513, 1340], ["odd", 526, 1324, 558, 1340], ["goal", 42, 1350, 82, 1370], ["in", 96, 1350, 111, 1366], ["nine.", 126, 1350, 170, 1367], ["They", 192, 1350, 243, 1371], ["are", 256, 1354, 285, 1367], ["playing", 300, 1350, 370, 1372], ["several", 384, 1350, 451, 1367], ["men", 466, 1354, 506, 1367], ["who", 520, 1350, 559, 1367], ["played", 43, 1376, 104, 1398], ["for", 118, 1377, 146, 1393], ["Calgary.", 158, 1376, 238, 1398], ["But", 260, 1377, 291, 1394], ["now", 305, 1382, 344, 1394], ["they", 358, 1377, 399, 1398], ["are", 411, 1382, 440, 1394], ["in", 452, 1377, 467, 1394], ["England", 482, 1376, 558, 1398], ["they", 43, 1403, 84, 1424], ["will", 95, 1404, 128, 1420], ["not", 140, 1404, 169, 1420], ["be", 180, 1404, 202, 1420], ["able", 214, 1403, 252, 1420], ["to", 264, 1404, 282, 1420], ["play", 294, 1403, 334, 1424], ["against", 346, 1404, 412, 1424], ["those", 424, 1404, 474, 1420], ["football", 484, 1403, 560, 1420], ["outcasts,", 43, 1430, 123, 1450], ["the", 138, 1430, 166, 1446], ["Corinthians.", 178, 1430, 296, 1446], ["The", 310, 1430, 348, 1446], ["Football", 360, 1430, 438, 1447], ["Association", 452, 1430, 559, 1447], ["will", 43, 1456, 76, 1473], ["see", 88, 1460, 116, 1473], ["to", 128, 1457, 146, 1473], ["that.", 158, 1456, 200, 1474], ["I", 221, 1456, 226, 1472], ["believe", 239, 1456, 307, 1473], ["that", 318, 1456, 355, 1474], ["it", 367, 1456, 378, 1474], ["may", 391, 1461, 431, 1478], ["be", 442, 1456, 464, 1474], ["said", 476, 1456, 511, 1474], ["that", 523, 1456, 560, 1474], ["ithe", 38, 1482, 72, 1499], ["-Hillburst", 86, 1482, 167, 1502], ["men;", 180, 1486, 226, 1503], ["not", 240, 1483, 270, 1500], ["being", 282, 1482, 335, 1504], ["affiliated", 347, 1482, 428, 1500], ["to", 440, 1483, 458, 1500], ["the", 472, 1482, 502, 1500], ["F.A.,", 514, 1482, 559, 1504], ["escaped\u2019", 44, 1509, 121, 1531], ["any", 129, 1514, 164, 1536], ["technical", 176, 1508, 262, 1526], ["penalty.", 274, 1508, 350, 1532], ["However", 372, 1509, 458, 1527], ["that", 470, 1510, 508, 1528], ["may", 520, 1514, 560, 1532]];
const IW = 565, IH = 1545, MW = 2101, MH = 321;   // crop sizes (px)
const HL = () => ({ tour: rects(WORDS.item, 15, 21, 4), crack: rects(WORDS.item, 132, 139, 4), corinth: rects(WORDS.item, 80, 104, 4), warn: rects(WORDS.item, 206, 232, 4),
  field: rects(WORDS.item, 234, 248, 4), now: rects(WORDS.item, 255, 266, 4), liver: rects(WORDS.item, 267, 281, 4), date: [[585, 262, 1330, 312]] });
const midY = (a, b) => { let y0 = 1e9, y1 = -1e9; for (let i = a; i <= b; i++) { y0 = Math.min(y0, WORDS.item[i][2]); y1 = Math.max(y1, WORDS.item[i][4]); } return (y0 + y1) / 2; };

// ---------- drawn objects (generic illustrations, not to scale) ----------
function ball(c, x, y, r, rot, o = {}) {   // an old laced leather football
  const mono = o.mono; c.save(); c.translate(x, y); c.rotate(rot);
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = r * .4; c.shadowOffsetY = r * .15;
  const g = c.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, mono ? '#e6e6e6' : '#c8925a'); g.addColorStop(1, mono ? '#6a6a6a' : '#5e3a18');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore();
  c.strokeStyle = mono ? 'rgba(20,20,20,.7)' : 'rgba(36,20,6,.75)'; c.lineWidth = Math.max(1.5, r * .06);
  for (const a of [-.55, .55]) { c.beginPath(); c.ellipse(0, 0, r * Math.abs(Math.sin(a + 1.2)) * .95, r, 0, 0, 7); c.stroke(); }
  c.beginPath(); c.moveTo(-r, 0); c.quadraticCurveTo(0, r * .25, r, 0); c.stroke();
  c.strokeStyle = mono ? '#f8f8f8' : '#f1e2bd'; c.lineWidth = Math.max(1.2, r * .05); for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(-r * .12, k * r * .1 - r * .45); c.lineTo(r * .12, k * r * .1 - r * .45); c.stroke(); }
  c.beginPath(); c.moveTo(0, -r * .7); c.lineTo(0, -r * .2); c.stroke(); c.restore();
}
function routeCard(c, t, o = {}) {   // CALGARY -> ENGLAND, a dotted arc drawing itself and a ball bouncing along it (schematic, not to scale)
  const mono = o.mono, ink = mono ? '#f2f2f2' : CREAM, acc = mono ? '#ffffff' : GOLD, x0 = CX - 330, x1 = CX + 330, y0 = 1180, top = 960;
  const pt = u => [M.lerp(x0, x1, u), (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * top + u * u * y0];
  c.save(); c.strokeStyle = mono ? 'rgba(255,255,255,.18)' : 'rgba(241,226,189,.2)'; c.lineWidth = 2; M.rr(c, 70, 900, 880, 400, 22); c.stroke();
  // sea band under the arc
  c.fillStyle = mono ? 'rgba(255,255,255,.06)' : 'rgba(61,120,173,.14)'; c.fillRect(x0 + 70, 1205, x1 - x0 - 140, 18); c.restore();
  const p = o.p ?? 1, n = 46; c.save(); c.fillStyle = acc;
  for (let k = 0; k <= n; k++) { const u = k / n; if (u > p) break; const [x, y] = pt(u); c.beginPath(); c.arc(x, y, 4.5, 0, 7); c.fill(); } c.restore();
  for (const [x, lab, a] of [[x0, 'CALGARY', 1], [x1, 'ENGLAND', Math.min(1, p * 1.4)]]) { if (a <= 0) continue; c.save(); c.globalAlpha *= a;
    c.fillStyle = acc; c.beginPath(); c.moveTo(x, y0); c.bezierCurveTo(x - 26, y0 - 40, x - 24, y0 - 72, x, y0 - 72); c.bezierCurveTo(x + 24, y0 - 72, x + 26, y0 - 40, x, y0); c.fill();
    c.fillStyle = mono ? '#111' : INK; c.beginPath(); c.arc(x, y0 - 50, 9, 0, 7); c.fill();
    M.text(c, lab, x, y0 + 44, { size: 44, weight: 800, align: 'center', color: ink, tracking: .06 }); c.restore(); }
  const u = Math.min(p, 1), [bx, by] = pt(u), hop = Math.abs(Math.sin(u * Math.PI * 5)) * 46;
  ball(c, bx, by - 34 - hop, 30, u * 14, { mono });
  M.text(c, 'drawn illustration · not to scale', 930, 1268, { size: 22, weight: 600, align: 'right', color: mono ? '#cfcfcf' : '#e2d3ad' });
}
function cup(c, x, y, s, o = {}) {   // a plain two-handled trophy cup
  c.save(); c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, '#8a6a2a'); g.addColorStop(.45, '#f6dc8a'); g.addColorStop(1, '#7a5a20');
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 12; c.fillStyle = g;
  c.beginPath(); c.moveTo(-120, -160); c.lineTo(120, -160); c.bezierCurveTo(118, -20, 60, 40, 22, 60); c.lineTo(22, 120); c.lineTo(70, 150); c.lineTo(70, 180); c.lineTo(-70, 180); c.lineTo(-70, 150); c.lineTo(-22, 120); c.lineTo(-22, 60); c.bezierCurveTo(-60, 40, -118, -20, -120, -160); c.fill(); c.restore();
  c.strokeStyle = g; c.lineWidth = 16; c.beginPath(); c.arc(-130, -90, 48, Math.PI * .5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(130, -90, 48, -Math.PI * .5, Math.PI * .5); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-80, -150, 14, 140); c.fillStyle = '#3a2a10'; c.fillRect(-90, 180, 180, 40); c.restore();
}
function hookArt(c, t, o = {}) {
  const th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  routeCard(c, t, { mono: true, p: th ? .78 : M.seg(t, .15, 2.3, 'inOutSine') });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, 1540, 56, 9, 0, tickSec(t) + 12, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 9, 1911', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 600, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, "A Calgary neighbourhood team took on Liverpool's reserves in England", th ? 9 : t, CX, 656, { t0: -.6, every: .045, size: 74, maxW: 980, color: '#f4f4f4', highlight: ["Liverpool's", 'reserves'], accent: th ? GOLD : '#ffffff' });
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL(), yTour = midY(15, 21), yLiv = midY(267, 281), yWarn = midY(206, 232), yField = midY(234, 248), yNow = midY(255, 266);
  const hil = window.GEO && window.GEO.communities.items.find(x => x.name === 'HILLHURST');
  let HC = [-1500, 1900, 0]; if (hil) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; hil.polys.forEach(p => p.forEach(r => r.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }))); HC = [(x0 + x1) / 2, (y0 + y1) / 2, 0]; }
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): route card CALGARY -> ENGLAND, the dotted arc drawing itself, a ball bouncing along it; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops onto the desk, push in to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .7, 2.0, 'inOutCubic');
      const zm = M.lerp(.5, .95, pk) * M.lerp(1.4, 1, a), fx = M.lerp(958, 958, pk), fy = M.lerp(MH / 2, 287, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 560, 920, 400], hl: [[L.date, H_(t, 1.4, 2.6)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 440);
      key(c, 'Edmonton · Saturday, Dec 9, 1911', t, 1040, { t0: 1.6, size: 60, maxW: 960, every: .06, color: CREAM });
      credit(c); vfx(c, info);
  } },
  // 1 115 YEARS AGO TODAY · the page-4 clipping: "Calgary football team tour in Great Britain"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.6, 1.9, 'linear'), () => pill(c, '115 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.5, 2.1, 'outBack'), z = 1.55 * (1 + .03 * M.seg(t, 2.1, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 760 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: M.lerp(260, yTour, M.seg(t, 2.0, 3.2, 'inOutCubic')), win: [40, 330, 920, 860], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.tour, H_(t, 3.0, 4.6)]] });
      M.text(c, 'PAGE 4 · "IN THE ATHLETIC WORLD"', CX, 1236, { size: 34, weight: 800, align: 'center', color: GOLD, tracking: .05, alpha: M.seg(t, 2.2, 2.6, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 2 LIVERPOOL: "They opened against the Liverpool reserves, who beat them by the odd goal in nine."; key line
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 20, dy: d[1] * 10 });
      const z = M.lerp(1.6, 1.7, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 610 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yLiv - 70, yLiv, M.seg(t, 0, 1.2, 'inOutCubic')), rot: -.01, win: [40, 330, 920, 560], hl: [[L.liver, H_(t, .3, 3.2)]] });
      key(c, 'Lost by one goal', t, 960, { t0: 3.4, size: 100, maxW: 960, highlight: ['one'], every: .1 });
      key(c, 'nine goals in all', t, 1080, { t0: 4.3, size: 64, maxW: 960, every: .08, color: '#e2d3ad', accent: GOLD });
      const bt = M.seg(t, 4.2, D, 'linear'); if (bt > 0) ball(c, M.lerp(180, 880, bt), 1270 - Math.abs(Math.sin(bt * Math.PI * 3)) * 70, 36, bt * 12, {});
      credit(c); vfx(c, info);
  } },
  // 3 THE WARNING: the Football Association's printed condition highlighted; who the Corinthians were
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.56, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yWarn - 40, yWarn + 10, M.seg(t, 0, D, 'inOutSine')), rot: .01, win: [40, 330, 920, 640], hl: [[L.warn, H_(t, .4, D - .4)]] });
      key(c, 'A warning from England', t, 1000, { t0: .9, size: 72, maxW: 1000, highlight: ['warning'], every: .08 });
      pill(c, 'THE CORINTHIANS · ENGLISH AMATEUR CLUB ON TOUR', CX, 1200, M.seg(t, 2.6, 3.0, 'linear'), { size: 34, bg: CREAM });
      credit(c, CREDIT + ' · Canadian Soccer History (Colin Jose)'); vfx(c, info);
  } },
  // 4 PLAYED ANYWAY: "the Hillhurst men … ultimately took the field" then "now playing in England against teams affiliated to the F.A."
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.55, 1.6, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yField, yNow, M.seg(t, 1.3, 2.4, 'inOutCubic')), rot: -.01, win: [40, 330, 920, 600], hl: [[L.field, H_(t, .1, 1.4)], [L.now, H_(t, 1.9, 3.3)]] });
      stamp(c, 'PLAYED ANYWAY', CX, 1080, M.seg(t, .9, 1.15, 'outCubic'), { size: 72, rot: -.07 });
      credit(c); vfx(c, info);
  } },
  // 5 1922: year counter 1911 -> 1922, drawn cup, FIRST ALBERTA TEAM · CANADA'S CHAMPIONS
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const yr = Math.round(M.lerp(1911, 1922, M.ease.outCubic(M.seg(t, .1, 1.3, 'linear'))));
      st(c, String(yr), CX, 330, { size: 170, color: yr === 1922 ? GOLD : CREAM });
      cup(c, CX, 820 + (1 - M.seg(t, .9, 1.5, 'outBack')) * 80, 1.05, {}); c.save(); c.globalAlpha = .9 * M.seg(t, 1.2, 1.6, 'linear'); M.text(c, 'drawn illustration', 930, 1060, { size: 22, weight: 600, align: 'right', color: '#e2d3ad' }); c.restore();
      key(c, 'First Alberta team', t, 1110, { t0: 1.8, size: 92, maxW: 980, highlight: ['First', 'Alberta'], every: .09 });
      key(c, "to win Canada's championship", t, 1215, { t0: 3.0, size: 64, maxW: 980, every: .07, color: CREAM, accent: GOLD });
      credit(c, 'Sources: Canada Soccer (1922 Dominion of Canada Football Championship); Wikipedia (Calgary Hillhurst FC)'); vfx(c, info);
  } },
  // 6 TODAY: top-down real map, City community boundary HILLHURST beside the Bow River, pin; chip
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur, w = M.world({ sky: 'night', fog: false });
      M.geo.addBase(w, { buildings: false, roads: true, communities: true, highlightCommunity: 'HILLHURST', lineAlpha: .12, hiAlpha: .6, hiColor: GOLD, riverW: 90,
        colors: { land: '#3a2c1c', park: '#4a5a32', water: '#5f87a8', road: '#8a7656', motorway: '#a8894a', community: '#f1e2bd' } });
      M.pin(w, HC, 'HILLHURST', { p: M.seg(t, .9, 1.4, 'linear') });
      const bow = M.geo.river('Bow River'); let BP = null; if (bow) { let bd = 1e18; bow.lines.forEach(l => l.forEach(([x, y]) => { const dd = (x - HC[0]) ** 2 + (y - HC[1] + 900) ** 2; if (dd < bd) { bd = dd; BP = [x, y, 0]; } })); }
      if (BP) M.label(w, BP, 'BOW RIVER', { size: 40, dy: 62, alpha: M.seg(t, 1.6, 2.0, 'linear'), color: '#cfe3f5' });
      const cam = M.camera(M.moves.dive([HC[0], HC[1] - 700, 0], M.seg(t, 0, D, 'inOutSine'), { h0: 14000, h1: 7600, back0: 200, back1: 500, ahead: 0 }), W, H); w.render(c, cam);
      sepia(c, .3);
      st(c, 'TODAY', CX, 330, { size: 96, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      pill(c, 'INNER CITY · ON THE BOW RIVER', CX, 1250, M.seg(t, 2.0, 2.4, 'linear'), { size: 44 });
      M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      M.source(c, MAPC + ' · Wikipedia (Hillhurst, Calgary)', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .45 * M.seg(t, 0, .6, 'linear'); ball(c, CX + 300, 1540, 60, info.t * .8, {}); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Would you have risked the warning? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['warning?', 'Yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and ball kicks are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 }, { t: 2.3, sfx: 'pop', gain: -13 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.4, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.5, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.0, sfx: 'thud', gain: -13 }, { t: T(1) + 3.0, sfx: 'pop', gain: -14 },
  { t: T(2) + .3, sfx: 'pop', gain: -14 }, { t: T(2) + 3.4, sfx: 'thud', gain: -13 }, { t: T(2) + 4.3, sfx: 'pop', gain: -15 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .4, sfx: 'pop', gain: -15 }, { t: T(3) + 2.6, sfx: 'pop', gain: -14 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .92, sfx: 'stamp', gain: -10 }, { t: T(4) + 1.9, sfx: 'pop', gain: -15 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .1, sfx: 'tick', gain: -9 }, { t: T(5) + 1.3, sfx: 'ping', gain: -13 }, { t: T(5) + 1.8, sfx: 'thud', gain: -14 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .95, sfx: 'pop', gain: -14 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
