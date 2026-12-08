/* Calgary Insight · CALGARY, ON THIS DAY: Dec 8, 1903 ("In the news: Calgary's next mayor won without a single vote").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 8, 1903 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Daily Edmonton Bulletin, Tue Dec 8, 1903, p. 1 (Internet Archive / Peel's Prairie Provinces EDE_1903120801): nameplate with the
 * date line (assets/masthead.jpg) and column 1 "CALGARY NOMINATIONS / RAMSAY FOR MAYOR BY ACCLAMATION" (assets/item.jpg, column 1 only).
 * Word boxes: assets/words.json (djvu.xml OCR coordinates, inlined below). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [6.699, 5.461, 6.123, 3.648, 5.504, 7.915, 4.368];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh three, Calgary's next mayor made the news: he won without a single vote.", "A hundred and twenty-three years ago today, the Edmonton Bulletin printed the news.", "When nominations closed, only one name stood for mayor: Alderman Silas Ramsay.", "No one ran against him, so he won by acclamation.", "Even the outgoing mayor, Thomas Underwood, was on the list, running for alderman.", "Compare twenty twenty-five: nine people ran for mayor, and nearly three hundred and fifty thousand Calgarians voted.", "Should a mayor ever win without a vote? Yes or no?"];
const SEGF = [[[0, "On this day in nineteen oh three,"], [.4, "Calgary's next mayor made the news:"], [.7, "he won without a single vote."]],
  [[0, "A hundred and twenty-three years ago today,"], [.6, "the Edmonton Bulletin printed the news."]],
  [[0, "When nominations closed,"], [.3, "only one name stood for mayor:"], [.66, "Alderman Silas Ramsay."]],
  [[0, "No one ran against him,"], [.45, "so he won by acclamation."]],
  [[0, "Even the outgoing mayor, Thomas Underwood,"], [.52, "was on the list, running for alderman."]],
  [[0, "Compare twenty twenty-five:"], [.22, "nine people ran for mayor,"], [.47, "and nearly three hundred and fifty thousand"], [.82, "Calgarians voted."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Daily Edmonton Bulletin, Dec 8, 1903, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', COPPER = '#b5652d', WOOD = '#7a5530', WOOD2 = '#5a3d20';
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
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 8, 1903', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -440, -36, 880, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'DAILY EDMONTON BULLETIN · DEC 8, 1903', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["TELEGRAPHIC", 105, 22, 701, 63], ["CALGARY", 40, 144, 315, 209], ["NOMINATIONS]", 370, 140, 761, 205], ["RAMSAY", 43, 284, 278, 317], ["FOR", 321, 282, 428, 314], ["MAYOR", 458, 280, 654, 313], ["BY", 688, 279, 762, 310], ["ACCLAMATION", 212, 327, 600, 363], ["Contests", 53, 439, 214, 472], ["in", 237, 437, 274, 469], ["Two", 303, 436, 384, 468], ["Wards", 407, 434, 530, 466], ["--", 553, 447, 593, 456], ["Premier", 618, 431, 763, 463], ["Haultain", 128, 493, 337, 527], ["is", 307, 482, 345, 532], ["Public", 358, 491, 473, 523], ["Spirited.", 496, 488, 652, 527], ["Will", 679, 486, 763, 518], ["See", 123, 551, 185, 583], ["it", 203, 551, 234, 582], ["Out.", 246, 550, 321, 582], ["(Bulletin", 152, 655, 310, 688], ["Special", 339, 650, 462, 685], ["Dispatch).", 489, 646, 667, 682], ["Calgary,", 111, 710, 263, 741], ["Dec.", 289, 707, 360, 733], ["8.\u2014The", 384, 703, 512, 731], ["result", 536, 702, 636, 728], ["of", 656, 702, 690, 728], ["the", 711, 701, 767, 728], ["mominations", 50, 754, 274, 784], ["yesterday", 301, 749, 471, 783], ["is", 503, 747, 528, 772], ["as", 556, 754, 590, 771], ["follows:", 621, 745, 765, 771], ["Mayor,", 89, 800, 213, 833], ["Ald.", 243, 797, 314, 824], ["Ramsay,", 345, 795, 494, 825], ["by", 523, 792, 561, 823], ["aeclama-", 609, 790, 768, 818], ["tion.", 50, 847, 131, 873], ["School", 89, 897, 204, 926], ["trustees,", 232, 897, 385, 923], ["Major", 413, 891, 519, 923], ["Walker", 547, 888, 678, 915], ["and", 705, 889, 768, 915], ["W.", 52, 942, 104, 971], ["H.", 131, 941, 167, 969], ["Cushing,", 195, 939, 348, 969], ["acclamation.", 375, 933, 598, 962], ["Councillors", 87, 983, 292, 1019], [";\u2014Ward", 302, 979, 447, 1012], ["one,", 470, 984, 540, 1009], ["Ald.", 566, 977, 636, 1004], ["Emer-", 658, 970, 769, 1013], ["son,", 49, 1041, 120, 1064], ["Ald.", 147, 1031, 218, 1058], ["Bott,", 246, 1028, 337, 1059], ["J.", 362, 1027, 392, 1052], ["A,", 421, 1025, 457, 1056], ["McKenzie,", 477, 1022, 660, 1053], ["J.", 682, 1022, 713, 1049], ["T.", 736, 1021, 769, 1048], ["Macdonald,", 47, 1073, 254, 1106], ["R.", 274, 1072, 311, 1099], ["A.", 333, 1071, 368, 1096], ["Janes,", 387, 1069, 495, 1099], ["Arthur", 516, 1066, 640, 1094], ["Davies", 654, 1065, 771, 1093], ["and", 50, 1121, 115, 1148], ["G.", 149, 1119, 184, 1145], ["Mathews;", 218, 1116, 396, 1143], ["Ward", 430, 1112, 528, 1137], ["two,", 562, 1113, 637, 1141], ["Ald.", 696, 1111, 766, 1137], ["Cushing,", 50, 1164, 206, 1196], ["Ald.", 236, 1160, 305, 1188], ["Civen,", 334, 1158, 443, 1188], ["J.", 470, 1154, 500, 1181], ["H,", 529, 1153, 569, 1188], ["Kerr,", 610, 1154, 704, 1186], ["by", 729, 1153, 768, 1186], ["acclamation", 47, 1204, 256, 1245], [";", 272, 1215, 286, 1235], ["Ward", 363, 1203, 462, 1229], ["three,", 509, 1202, 611, 1232], ["Mayor", 655, 1199, 769, 1233], ["Underwood,", 52, 1250, 265, 1280], ["Ald.", 315, 1247, 385, 1273], ["\u201cArmstrong,", 430, 1244, 637, 1273], ["Ald.", 698, 1242, 768, 1268], ["Horbury,", 52, 1295, 214, 1325], ["Ald.", 244, 1292, 313, 1317], ["Brocklebank", 345, 1286, 566, 1315], ["and", 595, 1286, 654, 1311], ["S.", 685, 1286, 713, 1311], ["J,", 738, 1286, 768, 1314], ["Clarke.", 48, 1339, 178, 1369], ["In", 89, 1384, 126, 1412], ["an", 154, 1391, 194, 1409], ["interview,", 223, 1380, 403, 1410], ["Premier", 430, 1375, 572, 1403], ["Haultain,", 602, 1374, 768, 1406], ["who", 51, 1430, 126, 1457], ["was", 155, 1435, 221, 1453], ["here", 249, 1425, 323, 1452], ["yesterday,", 352, 1421, 533, 1454], ["said", 579, 1420, 645, 1445], ["that", 691, 1420, 765, 1445], ["rumors", 49, 1479, 180, 1500], ["regarding", 200, 1468, 374, 1500], ["his", 397, 1466, 446, 1492], ["abandoning", 467, 1462, 671, 1494], ["Ter-", 695, 1462, 768, 1487], ["ritorial", 50, 1515, 179, 1544], ["politics", 208, 1513, 339, 1547], ["for", 366, 1511, 416, 1536], ["a", 444, 1516, 461, 1532], ["judgeship", 489, 1507, 660, 1539], ["were", 684, 1514, 766, 1532], ["He", 293, 1554, 339, 1582], ["would", 368, 1551, 474, 1579], ["stop", 502, 1552, 577, 1584], ["with", 603, 1549, 683, 1579], ["the", 712, 1549, 767, 1579], ["not", 48, 1562, 106, 1591], ["true.", 140, 1562, 224, 1586], ["Territories", 49, 1605, 244, 1634], ["as", 275, 1610, 308, 1627], ["long", 342, 1600, 417, 1629], ["as", 449, 1605, 484, 1625], ["they", 533, 1597, 607, 1629], ["wanted", 638, 1597, 765, 1623], ["him.", 48, 1650, 128, 1679]];
const IW = 785, IH = 1705, MW = 4420, MH = 590;   // crop sizes (px)
const HL = () => ({ head: rects(WORDS.item, 1, 2, 5), deck: rects(WORDS.item, 3, 7, 5), dateline: rects(WORDS.item, 25, 32, 5),
  mayor: rects(WORDS.item, 36, 41, 5), under: rects(WORDS.item, 85, 88, 5), date: [[2540, 450, 3250, 565]] });

// ---------- drawn objects (generic illustrations, not to scale) ----------
function ballotBox(c, x, y, s, t, o = {}) {   // a wooden ballot box with a slot and a padlock swinging on its hasp
  const mono = o.mono; c.save(); c.translate(x, y); c.scale(s, s);
  const wd = mono ? '#8a8a8a' : WOOD, wd2 = mono ? '#5a5a5a' : WOOD2, br = mono ? '#e0e0e0' : '#d9a441';
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 14;
  c.fillStyle = wd2; c.beginPath(); c.moveTo(-200, -120); c.lineTo(-150, -170); c.lineTo(250, -170); c.lineTo(200, -120); c.closePath(); c.fill();   // lid top
  c.fillStyle = wd; c.fillRect(-200, -120, 400, 260); c.restore();
  c.fillStyle = wd2; c.beginPath(); c.moveTo(200, -120); c.lineTo(250, -170); c.lineTo(250, 90); c.lineTo(200, 140); c.closePath(); c.fill();          // side
  c.strokeStyle = mono ? 'rgba(0,0,0,.25)' : 'rgba(36,23,11,.35)'; c.lineWidth = 3; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-200, -120 + k * 65); c.lineTo(200, -120 + k * 65); c.stroke(); }
  c.fillStyle = '#120a04'; c.beginPath(); c.moveTo(-60, -150); c.lineTo(-40, -158); c.lineTo(90, -158); c.lineTo(70, -150); c.closePath(); c.fill();      // slot on the lid
  c.fillStyle = br; c.fillRect(-24, -128, 48, 34);                                                                                                         // hasp
  const sw = o.swing ?? Math.sin(t * 3.2) * .22; c.save(); c.translate(0, -100); c.rotate(sw);
  c.strokeStyle = br; c.lineWidth = 9; c.beginPath(); c.arc(0, 18, 24, Math.PI, 0); c.stroke();
  c.fillStyle = br; M.rr(c, -36, 14, 72, 64, 10); c.fill(); c.fillStyle = '#2a1a08'; c.beginPath(); c.arc(0, 40, 8, 0, 7); c.fill(); c.fillRect(-3, 42, 6, 18); c.restore();
  c.restore();
}
function counter(c, x, y, s, digits, o = {}) {   // a mechanical flip counter: digits is a string; o.label under it
  const mono = o.mono, n = digits.length, tw = 96, th = 136, gap = 10, w = n * tw + (n - 1) * gap; c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 24; c.fillStyle = mono ? '#2a2a2a' : '#2a1b0c'; M.rr(c, -w / 2 - 22, -th / 2 - 22, w + 44, th + 44, 16); c.fill(); c.restore();
  for (let k = 0; k < n; k++) { const tx = -w / 2 + k * (tw + gap); c.fillStyle = mono ? '#f2f2f2' : '#efe0b8'; M.rr(c, tx, -th / 2, tw, th, 8); c.fill();
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(tx, -1, tw, 3);
    c.font = `800 ${o.size || 110}px "Fira Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = mono ? '#111' : INK; c.fillText(digits[k], tx + tw / 2, 6); }
  if (o.label) M.text(c, o.label, 0, th / 2 + 48, { size: 34, weight: 800, align: 'center', base: 'middle', color: mono ? '#f0f0f0' : CREAM, tracking: .06 });
  c.restore();
}
function ballot(c, x, y, s, rot, o = {}) {   // a folded paper ballot with an X
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 12; c.shadowOffsetY = 5; c.fillStyle = o.mono ? '#f0f0f0' : '#efe0b8'; c.fillRect(-46, -32, 92, 64); c.restore();
  c.strokeStyle = 'rgba(36,23,11,.35)'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-34, -16 + k * 14); c.lineTo(12, -16 + k * 14); c.stroke(); c.strokeRect(20, -21 + k * 14, 12, 10); }
  c.strokeStyle = RUST; c.lineWidth = 3; c.beginPath(); c.moveTo(21, 8); c.lineTo(31, 18); c.moveTo(31, 8); c.lineTo(21, 18); c.stroke(); c.restore();
}
const rollDigit = (t, t0, t1, from = 9) => { if (t >= t1) return 0; if (t <= t0) return from; const p = M.ease.outCubic((t - t0) / (t1 - t0)); return Math.max(0, Math.round(from * (1 - p))); };
function hookArt(c, t, o = {}) {
  const th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  ballotBox(c, CX - 180, 1110, 1.0, t, { mono: true, swing: th ? .12 : undefined });
  const dg = th ? 0 : rollDigit(t, .25, 1.6, 9), bump = th ? 0 : Math.max(0, 1 - Math.abs(t - 1.6) / .15) * .06;
  counter(c, CX + 270, 1040, .95 + bump, String(dg), { mono: true, label: 'VOTES FOR MAYOR' });
  M.text(c, 'drawn illustration', 960, 1262, { size: 22, weight: 600, align: 'right', color: '#d0d0d0' });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, 1540, 56, 9, 0, tickSec(t) + 12, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 8, 1903', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 604, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, "Calgary's next mayor won without a single vote", th ? 9 : t, CX, 662, { t0: -.6, every: .05, size: 80, maxW: 980, color: '#f4f4f4', highlight: ['single', 'vote'], accent: th ? GOLD : '#ffffff' });
}
function card(c, x, y, w, h, a, fn) { if (a <= 0) return; c.save(); c.globalAlpha *= Math.min(1, a); c.translate(x, y + (1 - Math.min(1, a)) * 40);
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, 0, 0, w, h, 18); c.fill(); c.restore(); c.strokeStyle = GOLD; c.lineWidth = 3; M.rr(c, 0, 0, w, h, 18); c.stroke(); fn(); c.restore(); }
const fmt = n => n.toLocaleString('en-CA');

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL();
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): drawn ballot box with a swinging padlock, VOTES FOR MAYOR counter rolling down to 0; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops onto the desk, push in to the date line, DECEMBER 8 1903 highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .8, 2.1, 'inOutCubic');
      const zm = M.lerp(.2, .48, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 2350, pk), fy = M.lerp(MH / 2, 505, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 520, 920, 480], hl: [[L.date, H_(t, 1.5, 2.7)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 420);
      credit(c); vfx(c, info);
  } },
  // 1 123 YEARS AGO TODAY · the column-1 clipping: headline, then the deck "RAMSAY FOR MAYOR BY ACCLAMATION"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.9, 2.2, 'linear'), () => pill(c, '123 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.8, 2.4, 'outBack'), z = 1.1 * (1 + .03 * M.seg(t, 2.4, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 790 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: 300, win: [40, 330, 920, 920], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.head, H_(t, 2.4, 3.2)], [L.deck, H_(t, 3.3, 4.8)]] });
      credit(c); vfx(c, info);
  } },
  // 2 ONE NAME: "Calgary, Dec. 8.—The result of the nominations yesterday" then "Mayor, Ald. Ramsay, by acclamation."; key line MAYOR: ONE NAME
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 20, dy: d[1] * 10 });
      const fy = M.lerp(720, 810, M.seg(t, .3, 2.4, 'inOutCubic')), z = M.lerp(1.12, 1.2, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy, rot: -.01, win: [40, 330, 920, 600], hl: [[L.dateline, H_(t, .1, 1.6)], [L.mayor, H_(t, 2.4, 4.4)]] });
      key(c, 'Mayor: one name', t, 1000, { t0: 2.6, size: 104, maxW: 960, highlight: ['one'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 3 ACCLAMATION: definition card (Elections Calgary, condensed), padlocked ballot box, stamp ELECTED · NO VOTE
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'ACCLAMATION', CX, 330, { size: 104, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      below(c, M.seg(t, .4, .8, 'linear'), () => { M.text(c, 'ONLY ONE CANDIDATE NOMINATED', CX, 500, { size: 46, weight: 800, align: 'center', color: GOLD, maxW: 900 }); });
      below(c, M.seg(t, .9, 1.3, 'linear'), () => { M.text(c, '↓', CX, 560, { size: 56, weight: 800, align: 'center', color: CREAM }); M.text(c, 'DECLARED ELECTED WITHOUT', CX, 636, { size: 46, weight: 800, align: 'center', color: CREAM, maxW: 900 }); M.text(c, 'THE NEED FOR A VOTE', CX, 694, { size: 46, weight: 800, align: 'center', color: CREAM, maxW: 900 }); });
      M.text(c, 'Elections Calgary definition, condensed', CX, 770, { size: 24, weight: 600, align: 'center', color: '#d9c9a3', alpha: M.seg(t, .9, 1.3, 'linear') });
      ballotBox(c, CX, 1110 + (1 - M.seg(t, 0, .5, 'outBack')) * 60, .82, info.t, {});
      stamp(c, 'ELECTED · NO VOTE', CX, 1040, M.seg(t, 1.6, 1.85, 'outCubic'), { size: 58, rot: -.08 });
      M.text(c, 'drawn illustration', 960, 1262, { size: 22, weight: 600, align: 'right', color: '#e2d3ad' });
      credit(c, 'Sources: Daily Edmonton Bulletin, Dec 8, 1903, p. 1; Wikipedia (Silas Alexander Ramsay); Elections Calgary (election terms)'); vfx(c, info);
  } },
  // 4 THE OUTGOING MAYOR: "Ward three, Mayor Underwood" highlighted; key lines; chip MAYOR 1902-1904
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.12, 1.18, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(1120, 1190, M.seg(t, 0, 1.2, 'inOutCubic')), rot: .01, win: [40, 330, 920, 600], hl: [[L.under, H_(t, .3, 2.2)]] });
      key(c, 'Outgoing mayor:', t, 975, { t0: .9, size: 80, maxW: 1000, every: .08 });
      key(c, 'running for alderman', t, 1062, { t0: 2.6, size: 72, maxW: 1000, highlight: ['alderman'], every: .1 });
      pill(c, 'T. UNDERWOOD · MAYOR 1902-1904', CX, 1215, M.seg(t, 1.3, 1.7, 'linear'), { size: 38, bg: CREAM });
      credit(c, CREDIT + ' · Wikipedia (Thomas Underwood)'); vfx(c, info);
  } },
  // 5 TODAY: 1903 vs 2025 cards; 2025 voter counter rolls up; nine drawn ballots pop in
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const lw = 430, rx = 530, top = 380, ch = 880;
      card(c, 60, top, lw, ch, M.seg(t, 0, .5, 'outCubic') * (1 - .35 * M.seg(t, 1.2, 1.8, 'linear')), () => {
        st(c, '1903', lw / 2, 40, { size: 110, color: CREAM, shadow: false });
        M.text(c, 'MAYOR:', lw / 2, 230, { size: 40, weight: 800, align: 'center', color: '#d9c9a3' });
        M.text(c, '1 NAME', lw / 2, 290, { size: 76, weight: 800, align: 'center', color: GOLD });
        ballotBox(c, lw / 2, 590, .62, info.t, {});
        M.text(c, 'NO VOTE', lw / 2, 740, { size: 52, weight: 800, align: 'center', color: CREAM });
        M.text(c, 'NEEDED', lw / 2, 800, { size: 52, weight: 800, align: 'center', color: CREAM });
      });
      card(c, rx, top, lw, ch, M.seg(t, 1.1, 1.6, 'outCubic'), () => {
        st(c, '2025', lw / 2, 40, { size: 110, color: CREAM, shadow: false });
        M.text(c, 'MAYOR:', lw / 2, 230, { size: 40, weight: 800, align: 'center', color: '#d9c9a3' });
        M.text(c, '9 CANDIDATES', lw / 2, 290, { size: 62, weight: 800, align: 'center', color: GOLD });
        for (let k = 0; k < 9; k++) { const at = 1.9 + k * .16, p = M.seg(t, at, at + .3, 'outBack'); if (p <= 0) continue; const gx = lw / 2 + ((k % 3) - 1) * 118, gy = 450 + Math.floor(k / 3) * 92;
          c.save(); c.globalAlpha *= Math.min(1, p * 2); ballot(c, gx, gy - (1 - p) * 30, .95, ((k * 37) % 7 - 3) * .03, {}); c.restore(); }
        const v = Math.round(349815 * M.ease.outCubic(M.seg(t, 3.4, 5.6, 'linear')));
        M.text(c, fmt(v), lw / 2, 735, { size: 74, weight: 800, align: 'center', color: CREAM, alpha: M.seg(t, 3.3, 3.6, 'linear') });
        M.text(c, 'VOTERS', lw / 2, 815, { size: 40, weight: 800, align: 'center', color: '#d9c9a3', alpha: M.seg(t, 3.3, 3.6, 'linear') });
      });
      M.source(c, 'Sources: Wikipedia (2025 Calgary municipal election); City of Calgary newsroom and Elections Calgary, official 2025 results · ballots drawn', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 6 CLOSING QUESTION (spoken; no end card)
  { dur: sc[6].sceneDur, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .4 * M.seg(t, 0, .6, 'linear'); ballotBox(c, CX + 300, 1530, .42, info.t, {}); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Should a mayor ever win without a vote? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['vote?', 'Yes', 'no?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 7;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1530, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and counter clicks are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 1.60, sfx: 'stamp', gain: -14 }, { t: 2.00, sfx: 'tick', gain: -6 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.5, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.8, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.3, sfx: 'thud', gain: -13 }, { t: T(1) + 3.3, sfx: 'pop', gain: -14 },
  { t: T(2) + .1, sfx: 'pop', gain: -14 }, { t: T(2) + 2.4, sfx: 'pop', gain: -13 }, { t: T(2) + 2.7, sfx: 'thud', gain: -13 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .4, sfx: 'pop', gain: -15 }, { t: T(3) + 1.62, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .3, sfx: 'pop', gain: -14 }, { t: T(4) + 1.3, sfx: 'pop', gain: -15 }, { t: T(4) + 2.6, sfx: 'thud', gain: -13 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + 1.1, sfx: 'whoosh', gain: -18 },
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => ({ t: T(5) + 1.9 + k * .16, sfx: 'pop', gain: -19 })), { t: T(5) + 3.4, sfx: 'tick', gain: -9 }, { t: T(5) + 5.6, sfx: 'ping', gain: -14 },
  { t: T(6) - .1, sfx: 'swell', gain: -15 },
];
