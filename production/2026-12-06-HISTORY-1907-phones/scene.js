/* Calgary Insight · CALGARY, ON THIS DAY: Dec 6, 1907 ("Calgary's government phone deal: $15 for a house phone").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 6, 1907 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Bulletin, Fri Dec 6, 1907, p. 1 (Internet Archive / Peel's Prairie Provinces EDH_1907120601): masthead strip with
 * the date line (assets/masthead.jpg, above every headline) and column 3 "TELEPHONES FOR CALGARY" (assets/item.jpg, column 3 only).
 * Word boxes: assets/words.json (djvu.xml OCR coordinates, inlined below). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.568, 5.611, 4.245, 4.055, 5.099, 4.224, 5.771, 4.773];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh seven, Calgary got word of a deal for government phones.", "A hundred and nineteen years ago today, the Edmonton Daily Bulletin reported it.", "The province would run its own telephone system on the city's streets.", "Thirty dollars for a business. Fifteen for a house phone.", "And downtown, the minister wanted the wires underground, not on poles.", "In nineteen oh eight, the province bought Bell's Alberta lines.", "Its nineteen oh nine automatic exchange in Inglewood still stands on Ninth Avenue.", "Would you have paid fifteen dollars for a house phone? Yes or no?"];
const SEGF = [[[0, "On this day in nineteen oh seven,"], [.4, "Calgary got word of a deal for government phones."]],
  [[0, "A hundred and nineteen years ago today,"], [.55, "the Edmonton Daily Bulletin reported it."]],
  [[0, "The province would run its own telephone system"], [.66, "on the city's streets."]],
  [[0, "Thirty dollars for a business."], [.5, "Fifteen for a house phone."]],
  [[0, "And downtown, the minister wanted"], [.47, "the wires underground, not on poles."]],
  [[0, "In nineteen oh eight,"], [.38, "the province bought Bell's Alberta lines."]],
  [[0, "Its nineteen oh nine automatic exchange"], [.52, "in Inglewood still stands on Ninth Avenue."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 6, 1907, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', COPPER = '#b5652d';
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
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 6, 1907', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -400, -36, 800, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'EDMONTON DAILY BULLETIN · DEC 6, 1907', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["\u2014\u2014&lt;\u2014\u2014__\u2014\u2014\u2014",125,23,586,32],["FOR",192,144,295,216],["CALGARY",332,145,587,213],["me),",269,254,330,258],["Bulletin",30,498,143,523],["Special",160,501,257,528],["Minister",29,307,155,337],["of",168,312,196,337],["Public",209,311,302,340],["Works",316,313,414,342],["Arranging",432,312,590,355],["Mh",32,348,79,399],["for",95,352,138,379],["a",150,360,167,379],["Gove-nment",180,354,364,384],["Exchange",374,357,523,392],["..",538,374,573,395],["in",172,396,199,422],["Southern",224,397,360,425],["City,",373,399,442,433],["Cal",56,528,100,549],["5",161,537,164,541],["Dee,",213,539,238,545],["Bask",269,535,308,547],["ene",356,541,404,548],["\u2019",498,543,501,548],["~~",563,542,581,548],["cbntgrense",28,535,176,580],["Wis",190,531,236,581],["tld",252,537,307,584],["pestcteae",329,535,449,585],["Geoll",472,536,580,587],["the",28,585,68,606],["fire",90,588,133,608],["department",153,584,381,615],["and",331,580,379,623],["the",401,586,444,614],["1",464,600,470,614],["ister",524,576,580,613],["Hon.",296,620,353,642],["W",387,622,412,642],["a",446,622,466,643],["OC",500,597,527,642],["h.",555,601,576,644],["ing,",28,650,76,668],["upon",102,652,167,671],["the",205,648,244,668],["telephone",283,638,422,676],["question:",452,630,579,678],[";",27,673,37,722],["he",47,674,76,713],["meeting",99,678,207,700],["was",229,684,276,698],["closed,",300,679,391,701],["but",414,680,456,701],["it",481,685,496,701],["has",536,681,578,701],[":",26,710,42,749],["en",58,710,88,744],["learned",110,704,210,744],["that",232,707,284,727],["an",307,715,338,729],["agreeinent",358,713,500,734],["has",536,709,577,730],["een",35,739,86,753],["arrived",105,734,201,755],["at",218,739,239,756],["and",259,737,309,757],["will",329,737,376,759],["be",395,737,421,758],["submitted",437,738,576,759],["to",25,762,49,780],["the",68,762,110,782],["council",129,764,226,784],["at",245,769,268,785],["an",290,772,322,786],["early",340,765,407,787],["date",425,767,485,787],["Iby",545,768,573,788],["it",25,793,40,810],["the",67,791,109,811],["city",133,795,178,811],["permits",207,797,311,818],["the",333,796,373,816],["province",395,784,516,821],["to",553,788,577,816],["use",23,825,65,839],["the",91,819,133,839],["streets",157,814,243,842],["for",266,824,299,844],["the",328,822,369,844],["purpose",405,830,514,851],["of",553,826,575,846],["putting",24,850,125,873],["in",148,856,170,871],["a",194,857,205,871],["telephone",228,850,363,878],["system.",385,855,488,878],["The",525,853,576,875],["city",22,877,72,903],["has",93,878,138,898],["the",157,878,197,899],["very",216,886,274,906],["best",296,881,348,902],["protection",366,884,508,908],["and",527,882,574,903],["according",22,905,156,931],["to",176,911,200,928],["the",220,910,264,930],["agreement",283,915,424,935],["can",448,918,496,932],["take",519,911,575,932],["over",21,940,79,955],["the",97,935,139,955],["line",157,936,204,957],["at",219,941,241,958],["an",260,944,292,959],["early",309,938,377,965],["date,",393,938,459,960],["The",49,964,100,984],["rates",120,968,184,985],["that",200,965,250,986],["are",270,974,312,987],["to",330,971,354,987],["be",372,968,398,988],["charged",416,968,525,993],["by",544,968,572,995],["the",21,992,61,1013],["government",83,999,249,1017],["are",270,1002,312,1017],["to",335,1000,359,1017],["be",395,997,425,1017],["$30",460,999,505,1020],["for",539,998,570,1018],["business",21,1022,137,1043],["houses",153,1025,240,1044],["and",254,1025,304,1045],["$15",321,1026,363,1048],["for",376,1026,407,1046],["house",426,1026,502,1047],["tele-",516,1026,572,1047],["phones,",19,1051,123,1081],["Though",174,1052,275,1078],["there",299,1053,368,1075],["is",390,1060,408,1073],["no",444,1061,476,1076],["time",513,1059,571,1076],["limit",20,1080,83,1100],["in",106,1087,131,1101],["the",150,1080,190,1101],["agreement",222,1086,364,1107],["the",399,1083,440,1104],["depart-",474,1083,571,1110],["ment",19,1113,84,1130],["is",108,1115,128,1129],["of",149,1110,172,1130],["the",192,1109,232,1131],["opinion",251,1116,357,1137],["that",377,1112,429,1133],["the",450,1112,494,1133],["tele-",515,1113,571,1133],["phones",19,1137,114,1162],["will",131,1138,179,1160],["be",196,1139,224,1159],["in",240,1140,264,1161],["use",284,1148,328,1161],["within",346,1141,431,1163],["one",448,1149,496,1163],["year",513,1149,566,1168],["from",18,1172,79,1187],["the",102,1170,145,1188],["time",166,1172,230,1189],["that",245,1172,299,1189],["the",324,1170,364,1190],["agreement",384,1176,526,1194],["is",551,1177,569,1191],["completed.",18,1196,167,1221],["Myr.",216,1197,261,1218],["Cushing",282,1199,394,1223],["stated",415,1201,495,1221],["that",517,1200,568,1220],["the",16,1227,56,1245],["government,",75,1231,236,1250],["lines",260,1227,324,1248],["in",345,1235,368,1249],["the",388,1229,427,1249],["province",448,1235,568,1254],["ot",27,619,48,636],["public",73,616,159,641],["works,",184,620,269,642],["were",18,1259,77,1274],["rapidly",100,1254,197,1281],["growing,",217,1262,337,1281],["and",360,1258,407,1277],["only",429,1258,488,1283],["the",528,1259,567,1278],["other",17,1283,81,1303],["day",107,1283,150,1309],["he",178,1289,205,1305],["purchased",226,1285,367,1310],["the",390,1287,429,1306],["Macleod",454,1286,567,1307],["system,",17,1316,119,1337],["one",140,1320,168,1334],["ot",202,1319,224,1334],["the",245,1314,286,1335],["main",308,1321,374,1336],["links",395,1315,461,1335],["in",483,1322,507,1336],["the",529,1317,568,1336],["whole",16,1341,93,1362],["Bell",117,1341,167,1362],["system",187,1346,278,1367],["in",302,1349,325,1365],["Alberta.",347,1344,453,1365],["When",489,1344,565,1365],["ask\u00b0d",16,1369,93,1390],["it",130,1374,145,1391],["he",185,1374,212,1391],["would",250,1372,332,1393],["=",346,1365,353,1403],["string",375,1377,453,1397],["poles",500,1373,568,1399],["through",13,1399,122,1424],["the",158,1400,197,1420],["city,",232,1405,291,1426],["he",329,1402,357,1422],["stated",392,1402,473,1422],["that",512,1403,562,1423],["thougn",16,1427,110,1449],["the",144,1429,183,1449],["agreement",214,1434,358,1453],["allowed",390,1430,494,1451],["the",528,1434,567,1451],["government",12,1463,174,1481],["to",197,1462,220,1478],["do",237,1459,268,1480],["so,",289,1468,323,1481],["he",358,1459,386,1479],["/",401,1455,416,1489],["was",422,1467,471,1480],["very",509,1466,564,1485],["much",13,1487,85,1507],["adverse",112,1487,215,1507],["to",237,1492,262,1507],["that",287,1488,340,1508],["system",380,1492,474,1513],["and",515,1490,562,1509],["would",13,1515,92,1537],["have",114,1516,175,1536],["all",193,1516,224,1537],["the",242,1517,283,1538],["lines",304,1517,366,1537],["underground",385,1518,562,1542],["in",15,1551,37,1565],["the",58,1545,100,1565],["central",120,1546,213,1566],["portion",234,1550,334,1571],["of",354,1546,376,1567],["the",396,1547,437,1566],["city",455,1551,506,1572],["at",541,1552,562,1567],["least.",14,1573,83,1594],["The",137,1574,186,1594],["prices",209,1581,288,1600],["in",314,1582,337,1596],["the",359,1576,399,1596],["agreement",421,1579,563,1596],["hold",15,1602,71,1623],["for",98,1604,134,1624],["five",157,1604,202,1624],["years.",222,1610,303,1629],["At",357,1605,382,1625],["the",407,1605,449,1625],["end",472,1606,521,1625],["of",543,1609,563,1624],["that",13,1632,64,1652],["time",90,1637,149,1652],["the",172,1634,210,1652],["city",232,1637,281,1658],["can",305,1640,351,1654],["take",373,1633,428,1653],["the",451,1635,477,1653],["line",516,1633,563,1655],["over",11,1668,62,1682],["at",99,1666,122,1682],["cost,",155,1666,213,1684],["less",232,1662,279,1682],["depreciation",295,1663,467,1688],["Hy",526,1661,554,1683],["stated",13,1690,93,1711],["that",116,1690,167,1710],["as",189,1699,215,1710],["soon",234,1699,291,1711],["as",314,1699,340,1711],["the",361,1691,400,1711],["agreement",420,1695,562,1715],["passed",11,1721,99,1744],["the",119,1720,159,1740],["city",175,1724,222,1746],["council",238,1720,338,1741],["he",356,1720,385,1741],["would",402,1719,481,1741],["have",500,1720,562,1740],["plans",12,1749,84,1775],["prepared,",103,1750,231,1775],["and",247,1749,297,1770],["after",315,1751,373,1770],["the",395,1750,435,1770],["opening",453,1755,562,1774],["of",10,1782,32,1799],["the",66,1778,109,1798],["legislature",144,1778,287,1801],["will",331,1778,378,1798],["commence",417,1784,562,1798],["operations.",9,1811,161,1833],["In",235,1807,260,1827],["speaking",299,1807,419,1832],["of",456,1813,480,1827],["the",521,1807,561,1826],["government",10,1840,172,1859],["long",196,1836,250,1860],["distance",272,1836,387,1855],["lines,",423,1836,497,1858],["be",534,1835,555,1854],["stated",9,1866,89,1886],["that",113,1866,165,1886],["in",190,1873,212,1886],["about",233,1866,308,1886],["two",332,1869,378,1885],["years\u2019",397,1865,478,1890],["time",501,1864,560,1885],["all",7,1895,40,1916],["the",62,1895,104,1916],["important",126,1898,259,1920],["towns",283,1899,362,1914],["aim",396,1900,420,1914],["Alberta",458,1892,558,1914],["would",11,1924,90,1945],["be",115,1924,142,1944],["connected,",165,1924,311,1944],["and",348,1923,395,1943],["by",433,1922,463,1948],["next",504,1925,558,1942],["fall",9,1954,52,1975],["the",67,1954,109,1974],["government",124,1957,284,1979],["would",304,1951,381,1972],["have",398,1952,460,1972],["a",475,1958,487,1971],["long",514,1957,560,1974],["distanc?",7,1982,121,2003],["line",146,1982,194,2002],["from",217,1982,278,2002],["Macleod",305,1980,416,2001],["to",454,1985,479,2001],["Ed-",517,1980,559,2000],["monton,",9,2015,122,2032],["taking",143,2011,227,2034],["over",248,2017,302,2030],["the",329,2010,369,2030],["Bell",393,2009,442,2030],["\u00a5f_",456,2010,481,2029],["the",520,2008,560,2028],["government",12,2044,168,2062],["could",217,2039,290,2060],["\u2014",309,2032,324,2073],["get",338,2042,374,2062],["reasonable",410,2037,558,2059],["terms.",8,2075,92,2090],["Failing",141,2069,235,2092],["that,",252,2068,317,2090],["they",334,2068,389,2091],["would",408,2066,488,2087],["con-",505,2072,560,2086],["atruct",6,2102,81,2120],["a",102,2106,114,2119],["line",134,2099,183,2119],["of",200,2099,223,2118],["their",242,2097,303,2118],["own",325,2103,377,2116],["Mr.",35,2128,79,2149],["Cushing",95,2127,208,2152],["also",220,2126,273,2148],["stated",287,2126,368,2146],["that",383,2125,433,2145],["had",450,2124,501,2145],["not",517,2127,555,2145],["application",7,2157,164,2184],["been",181,2157,239,2177],["made",256,2156,330,2177],["for",346,2156,376,2175],["government",394,2155,557,2178],["oF",5,2193,31,2208],["municipal",52,2186,192,2211],["\u2018phones,",217,2184,331,2211],["the",368,2183,408,2203],["cost",444,2188,495,2203],["to",536,2186,559,2201],["Bell",7,2215,56,2238],["subscribers",82,2214,238,2236],["in",265,2219,289,2234],["Calgary",329,2212,434,2237],["would",475,2210,556,2231],["have",5,2245,66,2266],["b\u00e9en",91,2245,151,2265],["greatly",171,2243,260,2268],["inereased",287,2241,412,2262],["over",435,2247,489,2260],["the",517,2240,556,2260],["present",6,2277,104,2300],["rates",139,2276,201,2293],["existing",230,2275,341,2293],["here",372,2271,428,2291],["It",487,2269,505,2289],["4s",540,2273,557,2286],["probable",5,2303,125,2325],["that",146,2302,196,2323],["the",218,2302,258,2321],["Lorimer",281,2301,390,2321],["system,",409,2302,514,2323],["o!",535,2303,555,2317],["be",234,2331,260,2350],["installed",281,2328,398,2350],["here,",418,2328,483,2348]];
const IW = 590, IH = 2350, MW = 4200, MH = 448;   // crop sizes (px)
const HL = () => ({ head: [[26, 38, 486, 134], [186, 138, 592, 222]], dateline: [[44, 520, 262, 556]], streets: rects(WORDS.item, 79, 97, 5),
  rates: rects(WORDS.item, 119, 141, 5), under: rects(WORDS.item, 238, 262, 5), date: [[1554, 388, 2510, 442]] });

// ---------- drawn objects (generic illustrations, not to scale) ----------
function phone(c, x, y, s, t, o = {}) {   // candlestick telephone; o.ring = 0..1 shake; ring arcs
  const mono = o.mono, metal = mono ? '#1a1a1a' : '#2a1d10', hi = mono ? '#9a9a9a' : '#8c6a3a', brass = mono ? '#d8d8d8' : '#d2a85a';
  const ring = o.ring || 0, sh = ring * Math.sin(t * 70) * .05;
  c.save(); c.translate(x, y); c.scale(s, s);
  if (ring > 0) { for (let k = 0; k < 3; k++) { const ph = ((t * 2.2 + k / 3) % 1); c.strokeStyle = mono ? `rgba(255,255,255,${.7 * (1 - ph) * ring})` : `rgba(242,182,50,${.75 * (1 - ph) * ring})`; c.lineWidth = 6;
    for (const d of [-1, 1]) { c.beginPath(); c.arc(0, -330, 90 + ph * 150, d < 0 ? Math.PI * .95 : -Math.PI * .25, d < 0 ? Math.PI * 1.25 : Math.PI * .05); c.stroke(); } } }
  c.rotate(sh);
  c.fillStyle = metal; c.beginPath(); c.ellipse(0, 0, 110, 26, 0, 0, 7); c.fill(); c.fillRect(-90, -34, 180, 34); c.beginPath(); c.ellipse(0, -34, 90, 20, 0, 0, 7); c.fillStyle = hi; c.fill();
  c.fillStyle = metal; c.fillRect(-16, -300, 32, 270); c.fillStyle = hi; c.fillRect(-16, -300, 8, 270);
  c.fillStyle = metal; c.beginPath(); c.moveTo(-22, -300); c.lineTo(22, -300); c.lineTo(60, -360); c.lineTo(-60, -360); c.closePath(); c.fill();
  c.fillStyle = brass; c.beginPath(); c.ellipse(0, -362, 62, 16, 0, 0, 7); c.fill(); c.fillStyle = metal; c.beginPath(); c.ellipse(0, -362, 34, 8, 0, 0, 7); c.fill();
  // hook arm and hanging receiver (lifts a little while ringing)
  c.strokeStyle = brass; c.lineWidth = 8; c.beginPath(); c.moveTo(14, -250); c.lineTo(70, -262); c.stroke();
  const ry = -250 - ring * Math.abs(Math.sin(t * 35)) * 6; c.fillStyle = metal; M.rr(c, 64, ry, 34, 120, 14); c.fill(); c.fillStyle = brass; c.beginPath(); c.ellipse(81, ry + 124, 26, 12, 0, 0, 7); c.fill();
  c.strokeStyle = metal; c.lineWidth = 5; c.beginPath(); c.moveTo(81, ry + 130); c.bezierCurveTo(140, -40, 40, 10, 100, 0); c.stroke();
  c.restore();
}
function poleRow(c, y0, t, o = {}) {   // a row of telephone poles receding to a small skyline; wires sag between them
  const mono = o.mono, col = o.col || (mono ? '#e8e8e8' : '#3a2a16'), wire = o.wire || (mono ? 'rgba(240,240,240,.85)' : 'rgba(40,28,14,.9)'), a = o.alpha ?? 1;
  c.save(); c.globalAlpha *= a;
  c.fillStyle = o.sky || (mono ? 'rgba(200,200,200,.35)' : 'rgba(58,42,22,.35)'); const r = M.rng(77);
  for (let i = 0; i < 16; i++) { const bx = 560 + i * 34, bh = 30 + r() * 70; c.fillRect(bx, y0 - bh, 30, bh); }
  const PH = o.h || 520, P = []; for (let k = 0; k < 6; k++) { const f = Math.pow(.72, k), x = (o.x0 || 80) + (1 - f) * 640, h = PH * f; P.push([x, y0 + 120 * f - 120 * .2, h, f]); }
  for (const [x, yb, h, f] of P) { c.fillStyle = col; c.fillRect(x - 9 * f, yb - h, 18 * f, h); c.fillRect(x - 70 * f, yb - h + 30 * f, 140 * f, 12 * f); c.fillRect(x - 52 * f, yb - h + 70 * f, 104 * f, 10 * f); }
  if (o.wires !== false) { c.strokeStyle = wire; for (let w = 0; w < 4; w++) { c.lineWidth = 2.5; c.beginPath();
    for (let k = 0; k < P.length - 1; k++) { const [x1, y1, h1, f1] = P[k], [x2, y2, h2, f2] = P[k + 1]; const ox1 = (-60 + w * 40) * f1, ox2 = (-60 + w * 40) * f2, yy1 = y1 - h1 + 28 * f1, yy2 = y2 - h2 + 28 * f2;
      if (k === 0) c.moveTo(x1 + ox1, yy1); c.quadraticCurveTo((x1 + x2) / 2 + (ox1 + ox2) / 2, (yy1 + yy2) / 2 + 40 * f1 + 4 * Math.sin(t * 2 + w), x2 + ox2, yy2); } c.stroke(); } }
  c.restore();
}
function rateCard(c, s1, s2, x, y, p, o = {}) {   // a swinging paper rate card on a string
  if (p <= 0) return; c.save(); c.translate(x, y); c.rotate((o.swing || 0) + (1 - Math.min(1, p)) * .5); const k = M.lerp(1.6, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.strokeStyle = o.mono ? '#ddd' : CREAM; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -90); c.lineTo(0, -40); c.stroke();
  const w = o.w || 300, h = o.h || 170; c.fillStyle = o.mono ? '#f2f2f2' : '#efe0b8'; c.beginPath(); c.moveTo(-w / 2 + 34, -40); c.lineTo(w / 2 - 34, -40); c.lineTo(w / 2, -6); c.lineTo(w / 2, h - 40); c.lineTo(-w / 2, h - 40); c.lineTo(-w / 2, -6); c.closePath();
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.shadowOffsetY = 10; c.fill(); c.shadowBlur = 0; c.shadowOffsetY = 0; c.strokeStyle = o.mono ? '#222' : INK; c.lineWidth = 3; c.stroke();
  c.fillStyle = o.mono ? '#444' : '#8a7a5a'; c.beginPath(); c.arc(0, -22, 8, 0, 7); c.fill();
  M.text(c, s1, 0, 30, { size: o.size1 || 84, weight: 800, align: 'center', base: 'middle', color: o.mono ? '#111' : (o.accent || RUST), shadow: false });
  M.text(c, s2, 0, 92, { size: o.size2 || 32, weight: 800, align: 'center', base: 'middle', color: o.mono ? '#222' : INK, tracking: .06, shadow: false });
  c.restore();
}
function hookArt(c, t, o = {}) {
  const th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  poleRow(c, 1235, t, { mono: true, alpha: .9, h: 330, x0: 120 });
  phone(c, CX + 250, 1240, .86, t, { mono: true, ring: th ? .7 : (.6 + .4 * Math.abs(Math.sin(t * 1.7))) });
  rateCard(c, '$15', 'HOUSE RATE', CX - 230, 1060, 1, { mono: true, swing: th ? -.06 : Math.sin(t * 2.6) * .12 });
  M.text(c, 'drawn illustration', 960, 1250, { size: 22, weight: 600, align: 'right', color: '#d0d0d0' });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, 1540, 56, 10, 9, tickSec(t) + 34, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 6, 1907', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.kinetic(c, "Calgary's government phone deal: $15 for a house phone", th ? 9 : t, CX, 598, { t0: -.6, every: .05, size: 80, maxW: 980, color: '#f4f4f4', highlight: ['$15'], accent: th ? GOLD : '#ffffff' });
}
// ---------- street cross-section: his plan for downtown (poles fade to an outline, wires sketched underground) ----------
function section(c, t, D) {
  const gy = 960, x0 = 70, x1 = 970, pf = M.seg(t, .6, 2.0, 'inOutSine'), wp = M.seg(t, 1.6, 3.6, 'inOutCubic');
  c.save(); M.rr(c, x0, 580, x1 - x0, 660, 22); c.fillStyle = 'rgba(236,220,182,.92)'; c.fill(); M.rr(c, x0, 580, x1 - x0, 660, 22); c.clip();
  // buildings
  c.fillStyle = '#b9a67c'; [[110, 170], [250, 230], [400, 150], [560, 260], [720, 190], [850, 220]].forEach(([x, h]) => { c.fillRect(x, gy - h, 120, h); c.fillStyle = '#a3906a'; for (let r = 0; r < Math.floor(h / 50); r++) for (let q = 0; q < 3; q++) c.fillRect(x + 14 + q * 36, gy - h + 16 + r * 50, 20, 26); c.fillStyle = '#b9a67c'; });
  // poles + overhead wires: solid, then a faint dashed outline
  c.save(); c.globalAlpha = M.lerp(1, .28, pf); if (pf > .5) c.setLineDash([10, 10]); c.strokeStyle = INK; c.lineWidth = 12;
  [190, 490, 790].forEach(x => { c.beginPath(); c.moveTo(x, gy); c.lineTo(x, gy - 330); c.stroke(); c.beginPath(); c.lineWidth = 8; c.moveTo(x - 60, gy - 300); c.lineTo(x + 60, gy - 300); c.stroke(); c.lineWidth = 12; });
  c.lineWidth = 3; for (let w = 0; w < 3; w++) { c.beginPath(); c.moveTo(x0, gy - 300 + w * 2); [190, 490, 790].forEach((x, i, A) => { const px = i ? A[i - 1] : x0; c.quadraticCurveTo((px + x) / 2, gy - 255 + w * 6, x, gy - 300); }); c.quadraticCurveTo(880, gy - 255, x1, gy - 300); c.stroke(); } c.restore();
  // street and ground
  c.fillStyle = '#6d5a3c'; c.fillRect(x0, gy, x1 - x0, 26); c.fillStyle = '#8f7a54'; c.fillRect(x0, gy + 26, x1 - x0, 400);
  for (let k = 0; k < 40; k++) { const r = M.rng(k + 5); c.fillStyle = 'rgba(60,44,24,.35)'; c.beginPath(); c.arc(x0 + r() * 900, gy + 50 + r() * 300, 3 + r() * 5, 0, 7); c.fill(); }
  // conduit under the street with dashed copper wires drawn in (a proposal)
  c.strokeStyle = CREAM; c.lineWidth = 5; c.setLineDash([16, 10]); M.rr(c, x0 + 40, gy + 110, x1 - x0 - 80, 90, 45); c.stroke(); c.setLineDash([]);
  c.save(); c.beginPath(); c.rect(x0, gy + 100, (x1 - x0) * wp + 10, 120); c.clip(); c.strokeStyle = COPPER; c.lineWidth = 7; c.setLineDash([22, 12]);
  for (let w = 0; w < 3; w++) { c.beginPath(); c.moveTo(x0 + 70, gy + 135 + w * 20); c.lineTo(x1 - 70, gy + 135 + w * 20); c.stroke(); } c.restore();
  M.text(c, 'UNDER THE STREET', CX, gy + 238, { size: 30, weight: 800, align: 'center', color: CREAM, alpha: M.seg(t, 3.0, 3.4, 'linear') });
  c.restore();
  M.text(c, 'drawn, not to scale', 950, 1205, { size: 22, weight: 600, align: 'right', color: '#3e2f18' });
  M.chip(c, 'HIS PLAN · DOWNTOWN', x0 + 30, 612, { align: 'left', size: 36, weight: 800, bg: RUST, color: CREAM, alpha: M.seg(t, .2, .6, 'linear') });
}
// ---------- today: drawn map (Bow and Elbow), pin on the Inglewood exchange, and a simple drawn facade ----------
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
  M.text(c, 'ELBOW RIVER', 300, 1030, { size: 26, weight: 700, align: 'left', color: '#3e5a66', alpha: la });
  M.text(c, 'DOWNTOWN', 330, 760, { size: 32, weight: 800, align: 'center', color: '#5a4a2c', alpha: la });
  c.restore();
  const K = [720, 830], pp = M.seg(t, .9, 1.4, 'outBack');
  if (pp > 0) { c.save(); c.translate(K[0], K[1] - (1 - pp) * 60); c.globalAlpha *= Math.min(1, pp * 2); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, -46, 26, 0, 7); c.moveTo(-18, -32); c.lineTo(0, 0); c.lineTo(18, -32); c.fill(); c.stroke(); c.restore();
    const rr = (((t * 1.2) % 1) + 1) % 1; c.save(); c.strokeStyle = `rgba(242,182,50,${1 - rr})`; c.lineWidth = 5; c.beginPath(); c.arc(K[0], K[1], 20 + rr * 70, 0, 7); c.stroke(); c.restore(); }
  below(c, M.seg(t, 1.3, 1.7, 'linear'), () => { M.chip(c, 'INGLEWOOD', K[0], K[1] + 26, { align: 'center', size: 40, weight: 800, bg: GOLD, color: INK }); M.text(c, '1311 9 AVE SE', K[0], K[1] + 104, { size: 28, weight: 800, align: 'center', color: INK }); });
  // facade beside the pin, labelled TODAY
  const fa = M.seg(t, 2.2, 2.8, 'outCubic');
  below(c, fa, () => { const fx = 300, fy = 1150 - (1 - fa) * 40, w = 300, h = 150; c.fillStyle = '#9c4b2e'; c.fillRect(fx - w / 2, fy - h, w, h);
    c.fillStyle = '#7f3a22'; c.beginPath(); c.moveTo(fx - w / 2 - 10, fy - h); c.lineTo(fx, fy - h - 80); c.lineTo(fx + w / 2 + 10, fy - h); c.closePath(); c.fill(); c.strokeStyle = '#e2d3ad'; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#e2d3ad'; for (let q = 0; q < 4; q++) { c.fillRect(fx - w / 2, fy - h + q * 38, 14, 24); c.fillRect(fx + w / 2 - 14, fy - h + q * 38, 14, 24); }
    c.fillStyle = '#2a1d10'; c.beginPath(); c.moveTo(fx - 26, fy); c.lineTo(fx - 26, fy - 70); c.arc(fx, fy - 70, 26, Math.PI, 0); c.lineTo(fx + 26, fy); c.closePath(); c.fill();
    c.fillStyle = '#3a4a55'; c.fillRect(fx - 110, fy - 105, 50, 64); c.fillRect(fx + 60, fy - 105, 50, 64);
    c.fillStyle = '#6d5a3c'; c.fillRect(fx - w / 2 - 30, fy, w + 60, 10);
    M.chip(c, 'TODAY', fx, fy - h - 140, { align: 'center', size: 34, weight: 800, bg: INK, color: CREAM });
    M.text(c, 'drawn, not to scale', fx, fy + 18, { size: 20, weight: 600, align: 'center', color: '#3e2f18' }); });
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
  // 0a HOOK (black and white): drawn candlestick phone ringing, poles and wires, swinging $15 rate card; tag, date and hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real masthead drops onto the desk, the date line highlighted; paper tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .7, 2.0, 'inOutCubic');
      const zm = M.lerp(.215, .9, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 2030, pk), fy = M.lerp(MH / 2, 330, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 520, 920, 480], hl: [[L.date, H_(t, 1.3, 2.5)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 400);
      credit(c); vfx(c, info);
  } },
  // 1 119 YEARS AGO TODAY · the column-3 clipping: headline TELEPHONES FOR CALGARY, then the dateline "Calgary, Dec. 6"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 2.2, 2.5, 'linear'), () => pill(c, '119 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 2.0, 2.6, 'outBack'), z = 1.42 * (1 + .03 * M.seg(t, 2.6, D, 'linear')), fy = M.lerp(260, 330, M.seg(t, 3.4, D, 'inOutSine'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 780 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy, win: [60, 320, 880, 900], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.head, H_(t, 2.6, 3.6)], [L.dateline, H_(t, 3.8, 4.6)]] });
      credit(c); vfx(c, info);
  } },
  // 2 THE SYSTEM: "By it the city permits the province to use the streets for the purpose of putting in a telephone system."
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.6, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: 835, rot: -.01, win: [40, 330, 920, 600], hl: [[L.streets, H_(t, .2, D - .9)]] });
      key(c, "The province's own phone system", t, 1010, { t0: 1.4, size: 84, maxW: 960, highlight: ['own'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 3 THE RATES: "$30 for business houses and $15 for house telephones" + two rate cards
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.55, 1.62, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 560 + d[1] * 12, zoom: z, fx: IW / 2, fy: 1020, rot: .01, win: [40, 320, 920, 470], hl: [[L.rates, H_(t, .1, D - .8)]] });
      rateCard(c, '$30', 'BUSINESS', CX - 220, 970, M.seg(t, .5, .9, 'outBack'), { swing: Math.sin(info.t * 2.2) * .05 });
      rateCard(c, '$15', 'HOUSE PHONE', CX + 220, 970, M.seg(t, 2.1, 2.5, 'outBack'), { swing: Math.sin(info.t * 2.4 + 1) * .05, accent: '#6a3d0c' });
      credit(c); vfx(c, info);
  } },
  // 4 THE TWIST: his plan for downtown, wires underground (a stated wish, drawn as a proposal), clipping inset above
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 10, dy: d[1] * 8 });
      section(c, t, D);
      key(c, 'Minister wanted downtown wires underground', t, 300, { t0: 1.0, size: 66, maxW: 1000, highlight: ['underground'], every: .08 });
      credit(c, CREDIT + ' · street section drawn'); vfx(c, info);
  } },
  // 5 WHAT HAPPENED: dated points lighting in turn (no cause-and-effect arrow); drawn line of poles and wires below
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const y = 520, X = [240, 780];
      c.save(); c.strokeStyle = 'rgba(241,226,189,.3)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[1], y); c.stroke(); c.restore();
      [['DEC 1907', 'DEAL REPORTED', .1], ['1908', "PROVINCE BUYS BELL'S ALBERTA LINES", 1.3]].forEach(([s, sub, at], i) => { const on = t >= at; const p = M.seg(t, at, at + .4, 'outBack');
        c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18 + 6 * p, 0, 7); c.fill();
        M.text(c, s, X[i], y + 40, { size: 64, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' });
        if (on) M.text(c, sub, X[i], y + 120, { size: 32, weight: 800, align: 'center', color: CREAM, maxW: 440, alpha: Math.min(1, p * 2) }); });
      c.save(); c.globalAlpha = M.seg(t, 1.6, 2.4, 'linear') * .9; poleRow(c, 1230, info.t, { col: '#e2d3ad', wire: 'rgba(242,182,50,.9)', sky: 'rgba(226,211,173,.25)', h: 420, x0: 140 }); c.restore();
      M.text(c, 'drawn illustration', 960, 1250, { size: 22, weight: 600, align: 'right', color: '#e2d3ad', alpha: M.seg(t, 1.6, 2.4, 'linear') });
      credit(c, 'Sources: Canada\'s Historic Places / Alberta HeRMIS (Inglewood Telephone Building); Wikipedia (Alberta Government Telephones)'); vfx(c, info);
  } },
  // 6 TODAY: 1909 automatic exchange; drawn map with the Inglewood pin and a drawn facade labelled TODAY; provincial historic resource
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, {}); cityMap(c, t, D);
      pill(c, '1909 · AUTOMATIC EXCHANGE', CX, 400, M.seg(t, .0, .4, 'linear'), { size: 50, bg: GOLD });
      pill(c, 'PROVINCIAL HISTORIC RESOURCE', CX + 140, 1180, M.seg(t, 3.4, 3.8, 'linear'), { size: 34, bg: CREAM });
      M.source(c, "Sources: Canada's Historic Places; Alberta HeRMIS; Alberta's Historic Places · map and building drawn, not to scale", 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .4 * M.seg(t, 0, .6, 'linear'); phone(c, CX + 300, 1640, .55, info.t, { ring: M.seg(t, 0, 1, 'linear') * (t < 1.6 ? 1 : 0) }); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 10, 9, tickSec(info.t) + 34, {}); c.restore();
      M.closer(c, 'Would you have paid $15 for a house phone? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['$15'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and the telephone bell are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.3, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 2.0, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.5, sfx: 'thud', gain: -13 }, { t: T(1) + 3.8, sfx: 'pop', gain: -14 },
  { t: T(2) + .0, sfx: 'pop', gain: -13 }, { t: T(2) + 1.4, sfx: 'pop', gain: -15 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .5, sfx: 'stamp', gain: -11 }, { t: T(3) + 2.1, sfx: 'stamp', gain: -11 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.0, sfx: 'pop', gain: -15 }, { t: T(4) + 1.6, sfx: 'whoosh_rev', gain: -19 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .1, sfx: 'pop', gain: -14 }, { t: T(5) + 1.3, sfx: 'stamp', gain: -11 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .9, sfx: 'ping', gain: -13 }, { t: T(6) + 2.2, sfx: 'pop', gain: -14 }, { t: T(6) + 3.4, sfx: 'pop', gain: -15 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
