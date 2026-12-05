/* Calgary Insight · CALGARY, ON THIS DAY: Dec 4, 1905 ("One big flood could have swept this bridge away").
 * Series look (sepia film, dark desk, real scan crops read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 4, 1905 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Daily Edmonton Bulletin, Mon Dec 4, 1905 (Internet Archive / Peel's Prairie Provinces EDE_1905120401): page-1 masthead
 * (assets/masthead.jpg) and the page-3 item "KEEP UP THE GOOD WORK (Calgary Herald)" (assets/item.jpg, the item's own column only).
 * Word boxes: assets/words.json (from the item's djvu.xml OCR coordinates). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [6.379, 7.017, 6.336, 5.035, 7.424, 6.379, 3.771];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh five, Calgary's badly needed new bridge over the Bow was in the paper.", "A hundred and twenty-one years ago today, the Edmonton Bulletin reprinted a piece from the Calgary Herald.", "It said the old Bow Marsh bridge was so shaky, the first big flood could have carried it away.", "It praised the new Minister of Public Works, Calgary's own William Cushing.", "A steel bridge went up there in nineteen oh six, and it became known as the Louise Bridge, after his daughter.", "Today's concrete Louise Bridge still carries that name, linking the West End to Kensington.", "Have you crossed the Louise Bridge? Yes or no?"];
let SEG = [[[0, "On this day in nineteen oh five,"], [2.2, "Calgary's badly needed new bridge over the Bow was in the paper."]], [[0, "A hundred and twenty-one years ago today,"], [2.75, "the Edmonton Bulletin reprinted a piece from the Calgary Herald."]], [[0, "It said the old Bow Marsh bridge was so shaky,"], [3.55, "the first big flood could have carried it away."]], [[0, "It praised the new Minister of Public Works,"], [2.85, "Calgary's own William Cushing."]], [[0, "A steel bridge went up there in nineteen oh six,"], [3.25, "and it became known as the Louise Bridge,"], [6.3, "after his daughter."]], [[0, "Today's concrete Louise Bridge still carries that name,"], [4.0, "linking the West End to Kensington."]], [[0, ""]]];
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Daily Edmonton Bulletin, Dec 4, 1905, p. 3 (reprinted from the Calgary Herald) · Peel's Prairie Provinces, U of A Library / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', RIVER = '#6f8c96';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = WORDS_INLINE; };
const WORDS_INLINE = {"item":[["KEEP",31,26,179,55],["uP",204,24,270,53],["Gov",418,22,552,50],["work!",578,20,744,50],["(Calgary",222,70,372,101],["Herald)",405,68,534,98],[":",733,99,736,102],["-~",652,114,730,138],["ifon.",66,116,147,142],["Mr.",169,114,229,140],["Cushing",250,114,392,143],["haz",414,114,472,139],["made",496,120,586,138],["start",24,165,113,185],["as",148,167,182,184],["Minister",217,158,367,184],["of",399,158,433,184],["Public",472,158,582,183],["Works",618,156,731,181],["and",19,207,85,232],["member",114,205,252,232],["for",300,205,348,230],["Calgary.",394,204,544,234],["A",618,205,632,225],["new",661,211,721,227],["bridge",22,250,126,281],["over",164,257,244,277],["the",275,249,326,275],["Bow",360,249,429,273],["river",468,250,552,273],["west",589,255,660,272],["of",696,248,728,273],["the",20,295,79,321],["city",97,294,165,325],["and",186,294,246,319],["the",270,293,323,319],["establishment",345,292,592,318],["of",617,293,650,318],["the",676,293,727,316],["mormai",23,346,154,365],["school",177,338,284,365],["here",309,338,381,363],["are",409,345,462,362],["two",489,341,554,362],["items",579,344,671,362],["of",697,336,730,361],["policy",20,384,127,416],["that",158,382,230,409],["will",258,382,321,407],["certainly",349,381,508,413],["meet",538,388,620,406],["with",653,381,728,405],["wo",18,436,65,455],["opposition",83,427,266,459],["from",288,426,374,452],["tbe",398,431,453,452],["people",474,426,581,457],["of",606,425,636,450],["Cal-",659,424,726,449],["gary.",16,479,113,504],["In",153,471,191,497],["admitting",220,471,396,501],["that",427,470,501,496],["Calgary",531,469,664,501],["is",704,471,729,494],["the",17,518,74,544],["logical",96,516,211,548],["site",228,516,288,543],["for",312,517,360,542],["the",382,516,437,541],["provincial",457,515,634,548],["nor-",655,523,727,540],["mal",18,565,85,588],["school,",116,560,236,591],["the",286,560,342,586],["new",389,567,459,585],["government",511,567,725,590],["gsbows",15,608,130,633],["that",186,605,260,630],["it",314,605,339,630],["is",401,605,425,628],["possessed",482,604,643,635],["of",693,605,725,627],["at",17,650,52,676],["least",83,648,165,674],["some",190,656,280,675],["reason",310,655,422,672],["and",451,648,515,672],["fairness.",542,647,687,672],["The",53,694,121,720],["bridge",141,693,251,724],["over",268,701,346,720],["the",370,693,425,718],["Bow",447,693,520,717],["was",544,700,609,717],["badly",630,692,725,722],["needed,",15,737,147,769],["the",171,738,230,764],["oid",255,738,307,764],["Bowmarsh",339,738,525,763],["structure",557,743,722,762],["beings",13,784,135,815],["in",169,783,200,808],["such",230,782,309,808],["a",343,783,360,808],["precarious",387,783,569,815],["condi-",623,782,723,806],["dion",14,830,86,855],["that",119,827,191,854],["the",223,827,280,853],["first",310,828,381,852],["big",419,827,470,854],["flood",501,827,586,852],["would",619,826,719,851],["have",15,875,98,901],["carried",131,872,260,899],["it",291,873,317,898],["and",350,872,412,897],["the",449,874,500,897],["Langevin",556,872,719,896],["bridge",14,919,132,949],["down",159,918,253,944],["stream.",281,918,414,943],["Now",456,916,525,941],["that",565,917,631,942],["so",689,928,726,940],["good",12,965,98,997],["\u00ab",123,974,141,989],["start",164,964,252,989],["has",279,963,333,989],["been",364,964,439,989],["made",467,963,556,988],["it",585,964,603,988],["is",638,971,659,986],["io",689,969,723,986],["be",11,1012,51,1036],["hoped",79,1009,178,1042],["that",206,1009,278,1035],["Mr.",306,1008,369,1034],["Cushing\u2019s",395,1008,563,1038],["depart-",591,1011,718,1038],["ment",10,1056,106,1081],["will",133,1053,198,1080],["take",227,1053,304,1078],["into",331,1054,403,1078],["its",431,1052,476,1077],["serious",499,1059,618,1077],["con-",644,1059,718,1077],["sideration",10,1099,190,1126],["the",213,1096,264,1123],["crying",283,1103,402,1128],["need",424,1096,502,1122],["that",525,1096,597,1121],["exists",619,1101,721,1119],["for",11,1144,66,1171],["a",86,1151,103,1169],["bridge",131,1142,242,1174],["over",258,1149,336,1168],["the",360,1141,411,1167],["Bow",435,1140,511,1168],["south-east",530,1145,713,1166],["of",7,1188,46,1215],["the",73,1186,130,1213],["city.",149,1186,228,1218],["It",268,1185,298,1212],["is",325,1186,352,1212],["possible",377,1184,514,1219],["that",537,1185,608,1210],["both",641,1184,719,1209],["Walgary",9,1231,155,1263],["and",177,1231,241,1257],["the",263,1230,317,1257],["C.",340,1231,372,1256],["P.",397,1230,432,1255],["R.",457,1230,491,1255],["would",516,1230,622,1256],["con-",645,1236,718,1254],["tribute",9,1276,139,1303],["a",161,1283,179,1302],["portion",205,1276,334,1309],["of",359,1276,392,1302],["the",419,1274,474,1302],["cost",496,1281,566,1301],["of",592,1274,625,1300],["this",654,1273,717,1298]],"masthead":[["VOL",290,715,388,752],["Ill",411,715,472,751],["\u2018dmonton",1892,224,2863,534],["ulletin.",3175,222,4156,597],["EDMONTON,",1884,715,2175,760],["ALBERTA",2198,712,2427,753],["MONDAY,",2450,713,2676,756],["DECEMBER",2720,716,2991,755],["4,",3022,716,3056,754],["1905",3088,713,3182,748],["No",4322,726,4379,760],["280",4413,727,4483,761]]};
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
const IW = 740, IH = 1305;   // item crop size (px)
const HL = () => ({ head: rects(WORDS.item, 0, 3, 6), credit: rects(WORDS.item, 4, 5, 5), minister: rects(WORDS.item, 8, 22, 5), newbridge: rects(WORDS.item, 23, 33, 5),
  flood: rects(WORDS.item, 89, 122, 5), date: rects(WORDS.masthead, 4, 9, 12) });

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

// ---------- drawn bridges (generic, not to scale): wooden truss on piles -> steel truss -> concrete arches ----------
// x, y = deck centre; w = span width; kind 'wood' | 'steel' | 'arch'; o: mono, shake, water (0..1 flood level), t (time), alpha
function river(c, x, y, w, t, o = {}) {
  const mono = o.mono, lvl = o.water || 0, top = y + 120 - lvl * 70;
  const g = c.createLinearGradient(0, top, 0, y + 330); g.addColorStop(0, mono ? '#8c8c8c' : '#7d949a'); g.addColorStop(1, mono ? '#2a2a2a' : '#2d3a3c');
  c.fillStyle = g; c.fillRect(x - w / 2 - 200, top, w + 400, y + 330 - top);
  c.strokeStyle = mono ? 'rgba(255,255,255,.55)' : 'rgba(241,226,189,.5)'; c.lineWidth = 3;
  for (let k = 0; k < 9; k++) { const yy = top + 18 + k * 24, sp = 260 + k * 30, off = ((t * sp) % 160); c.beginPath();
    for (let xx = x - w / 2 - 200 - 160 + off; xx < x + w / 2 + 200; xx += 160) { c.moveTo(xx, yy + Math.sin(xx * .02 + t * 4 + k) * 5); c.lineTo(xx + 70, yy + Math.sin((xx + 70) * .02 + t * 4 + k) * 5); } c.stroke(); }
  return top;
}
function bridge(c, x, y, w, kind, o = {}) {
  const mono = o.mono, t = o.t || 0, sh = (o.shake || 0) * Math.sin(t * 38) * 5, a = o.alpha ?? 1; if (a <= 0) return;
  c.save(); c.globalAlpha *= a; c.translate(x + sh, y + Math.abs(sh) * .3); c.rotate((o.shake || 0) * Math.sin(t * 23) * .006);
  const L = -w / 2, R = w / 2, n = 6, step = w / n;
  if (kind === 'wood') {
    const wood = mono ? '#b9b9b9' : '#8a6a3a', dark = mono ? '#5a5a5a' : '#4a3418';
    c.fillStyle = dark; for (let i = 0; i <= n; i++) { const px = L + i * step; c.fillRect(px - 9, 10, 18, 250); c.fillRect(px - 26, 10, 10, 230); c.fillRect(px + 16, 10, 10, 230); }
    c.fillStyle = wood; c.fillRect(L - 40, -14, w + 80, 26);
    c.strokeStyle = wood; c.lineWidth = 9; c.lineCap = 'round';
    for (let i = 0; i < n; i++) { const a0 = L + i * step, a1 = a0 + step; c.beginPath(); c.moveTo(a0, -14); c.lineTo(a0, -110); c.lineTo(a1, -110); c.lineTo(a1, -14); c.moveTo(a0, -14); c.lineTo(a1, -110); c.moveTo(a1, -14); c.lineTo(a0, -110); c.stroke(); }
    c.strokeStyle = dark; c.lineWidth = 3; for (let i = 0; i < n * 4; i++) { const px = L + i * step / 4; c.beginPath(); c.moveTo(px, -14); c.lineTo(px, 12); c.stroke(); }
  } else if (kind === 'steel') {
    const s1 = mono ? '#d0d0d0' : '#5e6a6e', s2 = mono ? '#777' : '#3a4346';
    c.fillStyle = mono ? '#999' : '#a89878'; [L - 20, 0, R + 20].forEach(px => { c.fillRect(px - 34, 12, 68, 250); });
    c.fillStyle = s2; c.fillRect(L - 40, -12, w + 80, 22);
    c.strokeStyle = s1; c.lineWidth = 10; c.lineJoin = 'round';
    const hy = i => -60 - 90 * Math.sin(Math.PI * i / n);   // camelback top chord
    c.beginPath(); c.moveTo(L, -12); for (let i = 0; i <= n; i++) c.lineTo(L + i * step, hy(i)); c.lineTo(R, -12); c.stroke();
    c.lineWidth = 6; for (let i = 0; i < n; i++) { const a0 = L + i * step, a1 = a0 + step; c.beginPath(); c.moveTo(a0, -12); c.lineTo(a0, hy(i)); c.moveTo(i < n / 2 ? a0 : a1, -12); c.lineTo(i < n / 2 ? a1 : a0, i < n / 2 ? hy(i + 1) : hy(i)); c.stroke(); }
    c.fillStyle = s1; for (let i = 0; i <= n; i++) { c.beginPath(); c.arc(L + i * step, hy(i), 7, 0, 7); c.fill(); }
  } else {
    const cc = mono ? '#e0e0e0' : '#d8c9a6', cs = mono ? '#8a8a8a' : '#9a8a68', m = 5, sp = w / m;
    c.fillStyle = cc; c.fillRect(L - 40, -40, w + 80, 34); c.fillStyle = cs; c.fillRect(L - 40, -10, w + 80, 8);
    for (let i = 0; i < m; i++) { const a0 = L + i * sp, a1 = a0 + sp; c.fillStyle = cc; c.beginPath(); c.moveTo(a0, -6); c.lineTo(a1, -6); c.lineTo(a1, 200); c.quadraticCurveTo((a0 + a1) / 2, 20, a0, 200); c.closePath(); c.fill();
      c.strokeStyle = cs; c.lineWidth = 4; c.beginPath(); c.moveTo(a1, 200); c.quadraticCurveTo((a0 + a1) / 2, 20, a0, 200); c.stroke(); }
    c.fillStyle = cc; for (let i = 0; i <= m; i++) c.fillRect(L + i * sp - 22, 120, 44, 140);
    c.strokeStyle = cs; c.lineWidth = 3; for (let i = 0; i < 40; i++) { const px = L - 30 + i * (w + 60) / 40; c.beginPath(); c.moveTo(px, -40); c.lineTo(px, -66); c.stroke(); } c.beginPath(); c.moveTo(L - 40, -66); c.lineTo(R + 40, -66); c.stroke();
  }
  c.restore();
}
function bridgeScene(c, x, y, w, kind, t, o = {}) {   // river + bridge, water drawn over the piles' feet
  const top = river(c, x, y, w, t, o); bridge(c, x, y, w, kind, Object.assign({ t }, o));
  const g = c.createLinearGradient(0, top, 0, top + 80); g.addColorStop(0, o.mono ? 'rgba(120,120,120,.75)' : 'rgba(95,120,128,.7)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(x - w / 2 - 200, top, w + 400, 80);
  if (o.label !== false) M.text(c, 'drawn, not to scale', x - w / 2 - 20, y + 300, { size: 22, weight: 600, align: 'left', color: o.mono ? '#d0d0d0' : '#e2d3ad' });
}

// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 4, 1905', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -400, -36, 800, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'DAILY EDMONTON BULLETIN · DEC 4, 1905 · PAGE 3', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ---------- hook design (frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const th = o.thumb, u = M.seg(t, 0, HOOK, 'linear');
  bg(c, t * 3, { mono: true, ring: .09 });
  const surge = th ? .8 : .35 + .55 * M.seg(t, 0, 1.6, 'outCubic');
  bridgeScene(c, CX, th ? 1190 : 1120, 800 * (th ? 1.02 : 1 + .04 * u), 'wood', t, { mono: true, water: surge, shake: th ? .4 : .5 + .5 * Math.abs(Math.sin(t * 2.1)) });
  c.save(); c.globalAlpha = .85; clock(c, CX + 330, th ? 1530 : 1500, th ? 70 : 58, 10, 9, tickSec(t) + 34, { mono: true, swing: .12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 4, 1905', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.kinetic(c, 'One big flood could have swept this bridge away', th ? 9 : t, CX, 598, { t0: -.6, every: .05, size: 90, maxW: 960, color: '#f4f4f4', highlight: ['flood', 'away'], accent: th ? GOLD : '#ffffff' });
}

// ---------- today map: real Bow River geography near downtown (OpenStreetMap + City of Calgary open data), sepia ----------
const BRIDGE_LL = [51.05116, -114.08490], KEN_LL = [51.0548, -114.0905], WEST_LL = [51.0493, -114.0830];
function todayMap(c, t, D) {
  const P = M.geo.xy(...BRIDGE_LL), pk = M.seg(t, 0, D, 'inOutSine');
  const w = M.world({ sky: 'day', fog: false });
  M.geo.addBase(w, { buildings: true, buildingColor: '#b9a47c', roads: true, communities: false, riverW: 90,
    colors: { land: '#d9c9a3', park: '#a9a77a', water: '#5f7f8f', road: '#efe4c8', motorway: '#e8c98a', building: '#b9a47c' } });
  M.ping(w, P, t, { color: GOLD, r: 150 });
  M.pin(w, P, 'LOUISE BRIDGE · 10 STREET', { p: M.seg(t, .6, 1.2, 'linear'), size: 40, color: GOLD });
  M.label(w, M.geo.xy(...KEN_LL), 'KENSINGTON', { size: 40, weight: 800, alpha: M.seg(t, 5.2, 5.6, 'linear'), color: '#fff' });
  M.label(w, M.geo.xy(...WEST_LL), 'WEST END', { size: 40, weight: 800, alpha: M.seg(t, 4.3, 4.7, 'linear'), color: '#fff' });
  const cam = M.camera({ pos: [P[0], P[1] - M.lerp(900, 500, pk), M.lerp(3600, 2600, pk)], look: [P[0], P[1] + 80, 0], fov: 50 }, W, H);
  w.render(c, cam);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#e8d2a6'; c.fillRect(0, 0, W, H); c.restore();
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true });
    c.drawImage(window.LOGO, CX - 190, 1680, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1712, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL();
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): river surging under a shuddering wooden bridge; tag, date and hook on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE ITEM (sepia from here): the real clipping drops onto the desk, its headline highlighted; paper and date tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[0].sceneDur - HOOK; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), z = M.lerp(1.6, 1.12, a) * (1 + .04 * M.seg(t, .4, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 760 + d[1] * 14, zoom: z, fx: IW / 2, fy: 300, win: [50, 390, 900, 800], rot: -.02 + .004 * d[2], alpha: Math.min(1, a * 2.5), hl: [[L.head, H_(t, .5, 1.3)], [L.newbridge, H_(t, 1.3, D - .2)]] });
      paperTag(c, M.seg(t, .6, 1.0, 'linear'), 330);
      credit(c); vfx(c, info);
  } },
  // 1 121 YEARS AGO TODAY · masthead date line highlighted; then "(Calgary Herald)" on the clipping
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const ms = M.seg(t, 0, .5, 'outCubic');
      const pk = M.seg(t, .7, 1.9, 'inOutCubic'), zm = M.lerp(.2, .58, pk), fx = M.lerp(2450, 2500, pk), fy = M.lerp(420, 700, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 16 + (1 - ms) * 500, cy: M.lerp(600, 720, pk) + d[1] * 10, zoom: zm, fx, fy, rot: -.012, alpha: ms, src: [0, 0, 4900, 840], seed: 3, hl: [[L.date, H_(t, 1.4, 2.6)]] });
      below(c, 1 - M.seg(t, 3.0, 3.3, 'linear'), () => pill(c, '121 YEARS AGO TODAY', CX, 960, M.seg(t, .25, .6, 'linear'), { size: 60 }));
      const nb = M.seg(t, 3.1, 3.6, 'outBack');
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 1130 + (1 - nb) * 400 + d[1] * 10, zoom: 1.25, fx: IW / 2, fy: 90, win: [60, 950, 900, 400], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.head, 1], [L.credit, H_(t, 5.2, 6.2)]] });
      below(c, M.seg(t, 5.4, 5.8, 'linear'), () => st(c, 'reprinted from the Calgary Herald', CX, 880, { size: 46, color: CREAM, italic: true }));
      credit(c); vfx(c, info);
  } },
  // 2 THE FLOOD WARNING: zoom on "The bridge over the Bow was badly needed ... the first big flood would have carried it ..."
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.3, 1.42, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: 845, rot: -.01, win: [40, 300, 920, 660], hl: [[L.flood, H_(t, .3, D - 1.0)]] });
      key(c, 'The first big flood', t, 1050, { t0: 3.5, size: 96, maxW: 960, highlight: ['flood'], every: .12 });
      credit(c); vfx(c, info);
  } },
  // 3 THE MINISTER: "Hon. Mr. Cushing has made a good start as Minister of Public Works and member for Calgary. A new bridge over the Bow river west of the city"
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.35, 1.45, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 600 + d[1] * 12, zoom: z, fx: IW / 2, fy: 190, rot: .01, win: [40, 290, 920, 640], hl: [[L.head, 1], [L.minister, H_(t, .2, 2.6)], [L.newbridge, H_(t, 2.6, 3.6)]] });
      key(c, 'Minister of Public Works', t, 990, { t0: .9, size: 96, maxW: 880, highlight: ['public', 'works'], every: .1 });
      pill(c, 'WILLIAM CUSHING · MLA FOR CALGARY', CX, 1225, M.seg(t, 3.1, 3.5, 'linear'), { size: 44, bg: GOLD });
      credit(c, CREDIT.split(' · ')[0] + ' · William Henry Cushing: Wikipedia'); vfx(c, info);
  } },
  // 4 LOUISE: the wooden bridge gives way to a steel truss (drawn); timeline 1888 -> 1906; stamp THE LOUISE BRIDGE
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const y = 420, X = [250, 790], prog = M.seg(t, 1.0, 2.4, 'inOutCubic');
      c.save(); c.strokeStyle = 'rgba(241,226,189,.3)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[1], y); c.stroke();
      c.strokeStyle = GOLD; c.beginPath(); c.moveTo(X[0], y); c.lineTo(M.lerp(X[0], X[1], prog), y); c.stroke(); c.restore();
      [['1888', 'WOODEN BOW MARSH BRIDGE', 0], ['1906', 'STEEL BRIDGE, SAME SPOT', 1]].forEach(([s, sub, q], i) => { const on = prog >= q - .001; c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18, 0, 7); c.fill();
        M.text(c, s, X[i], y + 36, { size: 60, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' });
        if (on) M.text(c, sub, X[i], y + 110, { size: 32, weight: 800, align: 'center', color: CREAM, maxW: 470 }); });
      const mo = M.seg(t, 1.6, 2.8, 'inOutCubic');
      c.save(); c.beginPath(); c.rect(0, 640, W, 560); c.clip();
      river(c, CX, 900, 760, info.t, { water: .2 });
      bridge(c, CX, 900 + mo * 40, 760, 'wood', { t: info.t, alpha: 1 - mo });
      bridge(c, CX, 900 + (1 - mo) * -60, 760, 'steel', { t: info.t, alpha: mo });
      M.text(c, 'drawn, not to scale', CX + 420, 1170, { size: 22, weight: 600, align: 'right', color: '#e2d3ad' });
      c.restore();
      stamp(c, 'THE LOUISE BRIDGE', CX, 1250, M.seg(t, 4.8, 5.2, 'outBack'), { size: 58 });
      below(c, M.seg(t, 6.2, 6.6, 'linear'), () => st(c, 'named for Louise Cushing', CX, 1330, { size: 46, color: CREAM, italic: true }));
      credit(c, 'Sources: City of Calgary Archives, "Building Bridges"; SkyriseCities · bridges drawn, not the real structures'); vfx(c, info);
  } },
  // 5 TODAY: real map of the Bow by downtown, pin on the Louise Bridge (10 Street), Kensington north, West End south; drawn concrete arches inset
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[5].sceneDur; todayMap(c, t, D);
      const ia = M.seg(t, .9, 1.4, 'outCubic');
      below(c, ia, () => { c.save(); M.rr(c, 150, 300, 660, 270, 18); c.fillStyle = 'rgba(12,7,3,.85)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke(); c.beginPath(); M.rr(c, 150, 300, 660, 270, 18); c.clip();
        c.save(); c.translate(480, 400); c.scale(.62, .62); river(c, 0, 0, 760, info.t, { water: 0 }); bridge(c, 0, 0, 760, 'arch', { t: info.t }); c.restore(); M.text(c, 'drawn, not to scale', 795, 548, { size: 20, weight: 600, align: 'right', color: '#e2d3ad' }); c.restore();
        pill(c, 'TODAY · CONCRETE LOUISE BRIDGE', 480, 590, 1, { size: 34, bg: GOLD }); });
      M.source(c, 'Map data © OpenStreetMap contributors · City of Calgary Open Data · bridge position: Wikipedia, List of bridges in Calgary', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 6 CLOSING QUESTION (spoken; no end card)
  { dur: sc[6].sceneDur, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .45 * M.seg(t, 0, .6, 'linear'); c.beginPath(); c.rect(0, 1380, W, 540); c.clip(); river(c, CX, 1560, 700, info.t, {}); bridge(c, CX, 1560, 700, 'arch', { t: info.t }); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX + 330, 1500, 80, 10, 9, tickSec(info.t) + 34, {}); c.restore();
      M.closer(c, 'Have you crossed the Louise Bridge? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['louise', 'bridge?'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and river rush are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .05, sfx: 'wind', dur: 3.0, gain: -16 }, { t: .9, sfx: 'thud', gain: -15 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .25, sfx: 'pop', gain: -13 }, { t: T(1) + 3.1, sfx: 'whoosh', gain: -18 }, { t: T(1) + 3.55, sfx: 'thud', gain: -13 }, { t: T(1) + 5.2, sfx: 'pop', gain: -15 },
  { t: T(2) + .0, sfx: 'pop', gain: -13 }, { t: T(2) + 3.4, sfx: 'swell', gain: -18 }, { t: T(2) + 3.5, sfx: 'thud', gain: -12 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .9, sfx: 'pop', gain: -14 }, { t: T(3) + 3.1, sfx: 'stamp', gain: -11 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.0, sfx: 'ticks', dur: 1.4, gain: -15 }, { t: T(4) + 2.2, sfx: 'thud', gain: -12 }, { t: T(4) + 4.8, sfx: 'stamp', gain: -9 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .6, sfx: 'ping', gain: -13 }, { t: T(5) + .9, sfx: 'pop', gain: -14 },
  { t: T(6) - .1, sfx: 'swell', gain: -15 }, { t: T(6) + 1.0, sfx: 'tick', gain: -8 }, { t: T(6) + 2.0, sfx: 'tick', gain: -8 }, { t: T(6) + 3.0, sfx: 'tick', gain: -8 },
];
