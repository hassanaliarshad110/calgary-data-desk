/* Calgary Insight · CALGARY, ON THIS DAY: Dec 5, 1901 ("The paper printed a warning: tourists 'pass Calgary by'").
 * Series look (sepia film, dark desk, real scan crops read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 5, 1901 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: The Weekly Herald, Calgary, Thu Dec 5, 1901 (Internet Archive / Peel's Prairie Provinces CAH_1901120501): page-1 masthead strip
 * (assets/masthead.jpg, above the first headlines) and page 2, column 2 (assets/item.jpg: Rev. Mr. Herdman's address, column 2 only).
 * Word boxes: assets/words.json (djvu.xml OCR coordinates). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [7.637, 8.64, 7.424, 3.115, 7.765, 6.336, 3.563];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh one, a Calgary paper printed a minister's warning that tourists were passing the city by.", "A hundred and twenty-five years ago today, the Weekly Herald reported a talk by the Reverend James Herdman, of Knox church.", "He said thousands of tourists from all over the world came for the Rockies, but passed Calgary by without thought.", "He hoped the Herald would print a guide for tourists.", "A keen climber, he became an original member of the Alpine Club of Canada, founded in nineteen oh six.", "Today, that club's national office is in Canmore, about eighty kilometres west of Calgary.", "Mountains or city: where would you spend your weekend?"];
let SEG = [[[0, "On this day in nineteen oh one,"], [2.3, "a Calgary paper printed a minister's warning"], [5.3, "that tourists were passing the city by."]],
  [[0, "A hundred and twenty-five years ago today,"], [2.95, "the Weekly Herald reported a talk"], [5.0, "by the Reverend James Herdman,"], [7.3, "of Knox church."]],
  [[0, "He said thousands of tourists"], [1.9, "from all over the world came for the Rockies,"], [5.0, "but passed Calgary by without thought."]],
  [[0, "He hoped the Herald would print a guide for tourists."]],
  [[0, "A keen climber,"], [1.7, "he became an original member"], [3.7, "of the Alpine Club of Canada,"], [5.75, "founded in nineteen oh six."]],
  [[0, "Today, that club's national office is in Canmore,"], [3.55, "about eighty kilometres west of Calgary."]], [[0, ""]]];
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Weekly Herald, Calgary, Dec 5, 1901, p. 2 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', SLATE = '#6f7f86';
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
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 5, 1901', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -400, -36, 800, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'THE WEEKLY HERALD · CALGARY · DEC 5, 1901', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }



// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["then\u2014followed",61,2,261,19],["a",290,5,300,16],["most",331,1,393,15],["interesting/",423,-1,570,16],["and",29,34,69,49],["practical",89,33,206,51],["address",227,32,323,46],["by",345,29,368,43],["the",393,28,431,43],["Rev.",449,26,493,44],["Heradman,",29,61,143,76],["of",180,59,203,74],["Knox",224,58,288,74],["church,",310,55,400,72],["Mr.",431,54,459,68],["Herd",491,53,556,70],["lan",6,69,72,103],["dewoted",118,87,204,102],["a",226,90,236,101],["great",259,86,323,102],["part",350,85,400,102],["of",424,82,448,96],["bis",469,82,504,98],["ad-|",528,81,556,97],["dress",32,116,89,128],["to",107,117,132,130],["a",152,120,164,130],["question",182,114,290,135],["4n",307,116,334,132],["which",356,111,430,127],["he",451,111,470,127],["takes",495,110,566,126],["deep",58,147,114,162],["personal",137,144,248,162],["interest,",271,142,372,157],["namely,",404,137,496,158],["the",527,138,567,154],["subject",33,172,123,191],["\u2018of",143,171,181,186],["mountain",210,170,343,186],["climbing",368,167,483,186],["and",512,166,561,184],["Kocky",25,198,100,218],["mountain",124,199,251,215],["stenery",270,198,373,216],["Mr.",428,193,460,212],["Herd",489,193,554,212],["|man",23,230,75,243],["showed",97,228,197,243],["the",220,227,254,242],["great",280,225,349,241],["but",375,224,414,240],["neglected",437,221,564,243],[",",574,215,585,253],["opportunity",22,256,181,276],["which",202,253,276,269],["Caigarians",295,253,443,271],["have",461,251,524,268],["of|",541,247,579,267],["enjoying",18,285,133,302],["the",149,282,191,298],["beauties",207,281,314,304],["which",330,279,408,297],["lie",425,279,453,296],["almost",469,277,560,296],["at",22,313,41,326],["their",58,313,119,326],["door,",137,312,196,326],["and",218,310,262,326],["Incidentally",279,307,436,327],["of",454,306,479,324],["ing",23,343,58,356],["great",78,340,146,357],["material",171,337,278,354],["benefit.",301,336,389,352],["Thousands",417,333,564,352],["]",-3,357,6,393],["of",20,368,42,383],["tourtets,",62,368,166,382],["he",194,366,222,381],["said.",239,366,288,380],["from",318,364,382,380],["all",401,363,431,380],["parts",451,364,519,384],["of",537,361,563,378],["the",17,396,55,411],["wortd",72,395,147,410],["are",166,396,199,409],["attracted",221,392,342,409],["by",363,392,387,410],["the",407,390,446,407],["magni-/",463,393,547,409],["ficent",20,422,87,439],["scenery",117,424,216,441],["of",248,420,271,437],["tthe",291,420,338,436],["Rockies,",375,419,475,437],["but",515,418,555,435],["they",19,452,72,466],["pass",90,453,147,470],["Calgary",164,450,266,468],["by",285,448,310,464],["without",336,447,435,464],["thought!",453,445,574,465],["because",17,482,110,494],["Calgary",146,479,251,495],["has",278,476,322,493],["not",353,477,391,491],["interested",422,474,555,492],["itself",18,506,81,522],["in",101,509,123,521],["any",146,509,188,521],["way,",214,508,257,520],["and",290,508,339,520],["has",362,505,402,519],["not",422,504,459,519],["taken",482,502,558,519],["advantage",21,535,152,552],["of",170,534,195,549],["the",212,534,244,550],["splendid",267,531,381,552],["opportunity|,,",398,531,554,552],["\u201c",38,545,42,550],[".",300,544,302,548],["*",547,548,549,550],["which",17,563,92,578],["exists",108,563,188,577],["to",203,564,225,577],["associate",240,561,356,577],["the",380,560,412,575],["city",431,561,477,576],["with",498,558,557,576],[";",469,577,471,579],["the",16,593,49,605],["beauties",72,591,183,606],["and",200,589,243,605],["advantages",262,589,413,605],["of",430,586,453,604],["moun",471,590,546,603],["tain",15,620,63,634],["climbing",85,619,205,635],["and",227,616,270,633],["mountain",295,616,423,633],["scenery",447,616,546,634],["Mr.",16,645,48,663],["Meraman",78,647,203,662],["described",225,645,350,661],["in",374,648,393,660],["detail",416,643,489,660],["one",511,645,558,657],["trtp",13,674,58,693],["of",77,674,100,690],["unusual",138,675,239,690],["magnficence",275,671,440,690],["might",15,703,87,719],["be",115,703,142,719],["taken.",168,703,238,717],["\u2018by",278,700,303,720],["Calgarians,",332,699,473,716],["and)",509,697,556,715],["which",15,732,89,746],["would",117,730,195,745],["not",221,730,258,745],["occupy",285,730,374,748],["more",405,730,469,743],["than",494,726,555,743],["three",13,759,78,773],["days",101,759,163,775],["from",184,757,245,773],["the",267,756,308,772],["time",331,756,391,772],["of",410,754,434,771],["leaving)",457,755,556,772],["the",12,788,50,803],["ratiway",70,788,168,802],["to",189,786,215,801],["returning",234,785,364,802],["He",392,781,424,799],["express",443,785,544,804],["ed",11,817,36,827],["the",62,814,101,829],["\u2018ope",144,817,181,833],["that",210,812,259,828],["The",292,811,336,828],["Herald",363,810,448,827],["would",474,809,554,825],["take",9,844,62,858],["the",83,843,118,857],["matter",148,842,234,857],["up",256,843,286,860],["and",309,840,356,855],["devote",378,840,454,855],["some",483,841,546,854],["attention",8,871,130,885],["to",148,870,173,882],["publishing",190,869,331,888],["Information",349,867,508,884],["tn",528,868,551,881],["to",119,898,146,913],["the.",171,898,210,912],["Kockiee>",242,896,356,913],["-and",366,882,420,920],["compil-",448,896,539,915],["ing",22,927,52,942],["sometmng",79,927,221,941],["of",247,924,272,941],["the",303,924,343,940],["nature",374,923,456,939],["of",486,922,511,939],["guide",7,954,77,973],["for",93,954,133,970],["tourists",152,953,252,969],["amd",269,952,318,972],["others.",336,952,419,968],["He",445,950,480,968],["said",497,949,550,966]];
const IW = 580, IH = 973, MW = 3620, MH = 450;   // crop sizes (px)
const HL = () => ({ address: rects(WORDS.item, 0, 13, 5), tourists: rects(WORDS.item, 75, 103, 5), guide: rects(WORDS.item, 177, 213, 5), date: [[1090, 386, 2390, 454]] });

// ---------- drawn Rockies, signpost and a small distant train (generic illustrations, not to scale) ----------
function peaks(c, y0, t, o = {}) {   // two layers of jagged peaks with snowcaps; y0 = foot of the range
  const mono = o.mono, sh = o.shift || 0;
  const layers = [{ h: o.h1 || 330, n: 6, seed: 11, col: mono ? '#8a8a8a' : '#7d8b90', snow: mono ? '#f2f2f2' : '#efe3c6', par: .5 }, { h: o.h2 || 220, n: 8, seed: 23, col: mono ? '#5a5a5a' : '#55636a', snow: mono ? '#d8d8d8' : '#e2d3ad', par: 1 }];
  for (const L of layers) { const r = M.rng(L.seed), pts = []; const step = (W + 400) / L.n;
    for (let i = 0; i <= L.n; i++) pts.push([-200 + i * step + (r() - .5) * step * .4 + sh * L.par, y0 - L.h * (.55 + r() * .45)]);
    c.fillStyle = L.col; c.beginPath(); c.moveTo(-220, y0); for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i]; c.lineTo(x, y); if (i < pts.length - 1) { const nx = pts[i + 1][0]; c.lineTo((x + nx) / 2, y0 - L.h * .28 - r() * 30); } }
    c.lineTo(W + 220, y0); c.closePath(); c.fill();
    c.fillStyle = L.snow; for (const [x, y] of pts) { const s = 22 + (y0 - y) * .07; c.beginPath(); c.moveTo(x, y); c.lineTo(x - s, y + s * .9); c.lineTo(x - s * .35, y + s * .7); c.lineTo(x, y + s * 1.05); c.lineTo(x + s * .4, y + s * .72); c.lineTo(x + s, y + s * .9); c.closePath(); c.fill(); } }
  const g = c.createLinearGradient(0, y0, 0, y0 + 260); g.addColorStop(0, mono ? '#8a8a8a' : '#a08a5c'); g.addColorStop(1, mono ? '#2b2b2b' : '#3a2a14'); c.fillStyle = g; c.fillRect(0, y0, W, 300);
}
function train(c, x, y, s, t, o = {}) {   // a tiny steam train heading left (west, toward the peaks), smoke puffs drifting back
  const mono = o.mono, col = mono ? '#151515' : '#20160c'; c.save(); c.translate(x, y); c.scale(s, s);
  for (let k = 0; k < 6; k++) { const ph = ((t * 1.6 + k / 6) % 1); c.fillStyle = mono ? `rgba(235,235,235,${.55 * (1 - ph)})` : `rgba(241,226,189,${.5 * (1 - ph)})`; c.beginPath(); c.arc(14 + ph * 120, -62 - ph * 50, 10 + ph * 26, 0, 7); c.fill(); }
  c.fillStyle = col; c.fillRect(0, -40, 70, 34); c.fillRect(46, -60, 24, 22); c.fillRect(10, -58, 10, 20); c.beginPath(); c.moveTo(0, -6); c.lineTo(-14, 0); c.lineTo(0, 0); c.fill();
  for (let k = 0; k < 3; k++) { c.fillRect(80 + k * 64, -36, 56, 30); }
  c.fillStyle = mono ? '#bdbdbd' : '#c8b48a'; for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) c.fillRect(86 + k * 64 + j * 16, -30, 9, 9);
  c.fillStyle = col; for (let k = 0; k < 8; k++) { c.beginPath(); c.arc(10 + k * 28, -3, 7, 0, 7); c.fill(); }
  c.restore();
}
function signpost(c, x, y, t, o = {}) {   // two-armed wooden signpost: THE ROCKIES (left, west) and CALGARY (right)
  const mono = o.mono, wood = mono ? '#cfcfcf' : '#b38b52', dark = mono ? '#4a4a4a' : '#4a3418', txt = mono ? '#111' : INK;
  c.save(); c.translate(x, y); c.fillStyle = dark; c.fillRect(-13, -330, 26, 330);
  const arm = (label, dir, yy, ang, glow) => { c.save(); c.translate(0, yy); c.rotate(ang); const w = 330, h = 74;
    c.beginPath(); if (dir < 0) { c.moveTo(20, -h / 2); c.lineTo(-w + 40, -h / 2); c.lineTo(-w, 0); c.lineTo(-w + 40, h / 2); c.lineTo(20, h / 2); } else { c.moveTo(-20, -h / 2); c.lineTo(w - 40, -h / 2); c.lineTo(w, 0); c.lineTo(w - 40, h / 2); c.lineTo(-20, h / 2); }
    c.closePath(); if (glow) { c.shadowColor = mono ? 'rgba(255,255,255,.9)' : 'rgba(242,182,50,.9)'; c.shadowBlur = 30 * glow; } c.fillStyle = glow ? (mono ? '#f4f4f4' : '#e8c46c') : wood; c.fill(); c.shadowBlur = 0; c.strokeStyle = dark; c.lineWidth = 4; c.stroke();
    M.text(c, label, dir < 0 ? -w / 2 - 6 : w / 2 + 6, 2, { size: 40, weight: 800, align: 'center', base: 'middle', color: txt, tracking: .04 }); c.restore(); };
  arm('CALGARY', 1, -200, .02, 0);
  arm('THE ROCKIES', -1, -290, -.05 + .05 * Math.sin(t * 3.2), o.glow ?? .8);
  c.restore();
}
function hookScene(c, t, o = {}) { const mono = o.mono, th = o.thumb, y0 = 1200;
  peaks(c, y0, t, { mono, shift: -t * 14, h1: 290, h2: 190 });
  const tx = th ? 260 : M.lerp(440, 150, M.seg(t, 0, 3, 'linear')); train(c, tx, y0 + 62, .5, t, { mono });
  signpost(c, 650, 1310, t, { mono, glow: th ? 1 : .5 + .5 * Math.abs(Math.sin(t * 2.4)) });
  M.text(c, 'drawn illustration, not to scale', 60, 1290, { size: 22, weight: 600, align: 'left', color: mono ? '#d0d0d0' : '#e2d3ad' });
}

// ---------- hook design (frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  hookScene(c, t, { mono: true, thumb: th });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, th ? 1520 : 1500, th ? 64 : 56, 10, 9, tickSec(t) + 34, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 5, 1901', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.kinetic(c, "The paper printed a warning: tourists ‘pass Calgary by’", th ? 9 : t, CX, 598, { t0: -.6, every: .05, size: 88, maxW: 960, color: '#f4f4f4', highlight: ['pass', 'calgary', 'by'], accent: th ? GOLD : '#ffffff' });
}

// ---------- today: drawn route map, Calgary on the plain, Canmore in the mountains ~80 km west ----------
function routeMap(c, t, D) {
  const pk = M.seg(t, 0, D, 'inOutSine'), z = M.lerp(1.0, 1.06, pk);
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  c.fillStyle = '#d9c9a3'; M.rr(c, 70, 520, 900, 740, 24); c.fill();
  c.save(); M.rr(c, 70, 520, 900, 740, 24); c.clip();
  // mountains (west, left third)
  for (let i = 0; i < 9; i++) { const x = 90 + (i % 3) * 110 + (i > 2 ? 40 : 0), y = 640 + Math.floor(i / 3) * 210; c.fillStyle = '#7f7a66'; c.beginPath(); c.moveTo(x - 70, y + 80); c.lineTo(x, y - 40); c.lineTo(x + 70, y + 80); c.closePath(); c.fill(); c.fillStyle = '#efe3c6'; c.beginPath(); c.moveTo(x - 20, y - 6); c.lineTo(x, y - 40); c.lineTo(x + 20, y - 6); c.closePath(); c.fill(); }
  // the Bow, west to east (drawn), revealed left to right
  const rp = M.seg(t, .2, 2.0, 'inOutCubic'); c.save(); c.beginPath(); c.rect(70, 520, 900 * rp, 800); c.clip();
  c.strokeStyle = '#5f7f8f'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 760); c.bezierCurveTo(260, 820, 340, 900, 470, 930); c.bezierCurveTo(600, 960, 700, 900, 800, 960); c.lineTo(960, 1010); c.stroke(); c.restore();
  M.text(c, 'BOW RIVER', 540, 875, { size: 26, weight: 700, align: 'left', color: '#3e5a66', alpha: M.seg(t, 1.6, 2.0, 'linear') });
  c.restore();
  // pins
  const C = [800, 960], K = [300, 838];
  c.fillStyle = INK; c.beginPath(); c.arc(C[0], C[1], 16, 0, 7); c.fill();
  M.text(c, 'CALGARY', C[0], C[1] + 30, { size: 42, weight: 800, align: 'center', color: INK });
  const pp = M.seg(t, .6, 1.1, 'outBack');
  if (pp > 0) { c.save(); c.translate(K[0], K[1] - (1 - pp) * 60); c.globalAlpha *= Math.min(1, pp * 2); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, -46, 26, 0, 7); c.moveTo(-18, -32); c.lineTo(0, 0); c.lineTo(18, -32); c.fill(); c.stroke(); c.restore();
    const rr = (((t * 1.2) % 1) + 1) % 1; c.save(); c.strokeStyle = `rgba(242,182,50,${1 - rr})`; c.lineWidth = 5; c.beginPath(); c.arc(K[0], K[1], 20 + rr * 70, 0, 7); c.stroke(); c.restore(); }
  below(c, M.seg(t, 1.0, 1.4, 'linear'), () => { M.chip(c, 'CANMORE', K[0] + 10, K[1] + 26, { align: 'center', size: 40, weight: 800, bg: GOLD, color: INK }); M.text(c, 'ALPINE CLUB OF CANADA', K[0] + 10, K[1] + 110, { size: 28, weight: 800, align: 'center', color: INK }); M.text(c, 'national office', K[0] + 10, K[1] + 146, { size: 26, weight: 600, align: 'center', color: INK, italic: true }); });
  // distance arrow
  const da = M.seg(t, 2.6, 3.6, 'inOutCubic');
  if (da > 0) { c.save(); c.strokeStyle = RUST; c.lineWidth = 6; c.setLineDash([18, 12]); const x0 = C[0] - 30, x1 = M.lerp(x0, K[0] + 40, da); c.beginPath(); c.moveTo(x0, 1180); c.lineTo(x1, 1180); c.stroke(); c.setLineDash([]);
    c.fillStyle = RUST; c.beginPath(); c.moveTo(x1 - 20, 1180); c.lineTo(x1 + 6, 1164); c.lineTo(x1 + 6, 1196); c.fill(); c.restore(); }
  below(c, M.seg(t, 3.4, 3.8, 'linear'), () => M.chip(c, '≈ 80 KM WEST', (C[0] + K[0]) / 2, 1215, { align: 'center', size: 48, weight: 800, bg: RUST, color: CREAM }));
  M.text(c, 'drawn, not to scale', 950, 540, { size: 22, weight: 600, align: 'right', color: '#5a4a2c' });
  c.restore();
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#f0dcae'; c.fillRect(0, 0, W, H); c.restore();
}
// ---------- climbing scene: drawn peak, a rope line climbing to a summit flag ----------
function climb(c, t, x, y, p) {
  c.save(); c.translate(x, y);
  c.fillStyle = '#5d6a6e'; c.beginPath(); c.moveTo(-380, 300); c.lineTo(-60, -170); c.lineTo(20, -230); c.lineTo(120, -120); c.lineTo(400, 300); c.closePath(); c.fill();
  c.fillStyle = '#efe3c6'; c.beginPath(); c.moveTo(-120, -80); c.lineTo(-60, -170); c.lineTo(20, -230); c.lineTo(120, -120); c.lineTo(70, -70); c.lineTo(20, -110); c.lineTo(-30, -60); c.closePath(); c.fill();
  const path = [[-300, 280], [-200, 160], [-140, 60], [-90, -40], [-30, -150], [20, -228]];
  const segs = path.length - 1, q = p * segs; c.strokeStyle = GOLD; c.lineWidth = 6; c.setLineDash([14, 9]); c.beginPath(); c.moveTo(...path[0]);
  for (let i = 1; i <= segs; i++) { const f = Math.max(0, Math.min(1, q - (i - 1))); if (f <= 0) break; c.lineTo(M.lerp(path[i - 1][0], path[i][0], f), M.lerp(path[i - 1][1], path[i][1], f)); } c.stroke(); c.setLineDash([]);
  if (p >= .999) { const w = Math.sin(t * 6) * 6; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(20, -228); c.lineTo(20, -310); c.stroke(); c.fillStyle = RUST; c.beginPath(); c.moveTo(20, -310); c.quadraticCurveTo(60, -300 + w, 90, -290); c.lineTo(20, -270); c.fill(); }
  c.restore();
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL();
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): drawn Rockies, signpost swinging to THE ROCKIES, a small train far off heading west; tag, date and hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real masthead drops onto the desk, the date line highlighted; paper tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[0].sceneDur - HOOK; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .9, 2.6, 'inOutCubic');
      const zm = M.lerp(.27, .62, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1740, pk), fy = M.lerp(MH / 2, 400, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 520, 920, 480], hl: [[L.date, H_(t, 1.6, 3.0)]] });
      paperTag(c, M.seg(t, .5, .9, 'linear'), 400);
      below(c, M.seg(t, 2.9, 3.3, 'linear'), () => key(c, "‘Pass Calgary by’", t, 1080, { t0: 2.9, size: 104, highlight: ['pass', 'calgary', 'by'], every: .1 }));
      credit(c); vfx(c, info);
  } },
  // 1 125 YEARS AGO TODAY · the page-2 clipping, "address by the Rev. Mr. Herdman, of Knox church" highlighted; name chip
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 2.6, 2.9, 'linear'), () => pill(c, '125 YEARS AGO TODAY', CX, 900, M.seg(t, .2, .55, 'linear'), { size: 64 }));
      const nb = M.seg(t, 2.4, 3.0, 'outBack'), z = 1.5 * (1 + .03 * M.seg(t, 3, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 700 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: 150, win: [50, 330, 900, 720], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.address, H_(t, 3.2, 7.4)]] });
      pill(c, 'REV. JAMES HERDMAN · KNOX CHURCH', CX, 1150, M.seg(t, 5.3, 5.7, 'linear'), { size: 46, bg: GOLD });
      credit(c, CREDIT + ' · first name: Knox College'); vfx(c, info);
  } },
  // 2 THE CLAIM: zoom on "Thousands of tourists, he said, from all parts of the world ... they pass Calgary by without thought"
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.6, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 620 + d[1] * 12, zoom: z, fx: IW / 2, fy: 440, rot: -.01, win: [40, 300, 920, 640], hl: [[L.tourists, H_(t, .2, D - 1.2)]] });
      key(c, "‘They pass Calgary by’", t, 1030, { t0: 4.9, size: 84, maxW: 980, highlight: ['pass', 'calgary', 'by'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 3 THE FIX: "He expressed the hope that The Herald would ... compiling something of the nature of a guide for tourists and others"
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.58, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 620 + d[1] * 12, zoom: z, fx: IW / 2, fy: 835, rot: .01, win: [40, 300, 920, 640], hl: [[L.guide, H_(t, .1, D - .6)]] });
      key(c, 'A guide for tourists', t, 1010, { t0: 1.3, size: 104, maxW: 900, highlight: ['guide'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 4 THE CLIMBER: drawn peak with a rope line to a summit flag; timeline 1901 -> 1906; stamp HERDMAN · ORIGINAL MEMBER
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const y = 400, X = [250, 790], prog = M.seg(t, 3.4, 4.6, 'inOutCubic');
      c.save(); c.strokeStyle = 'rgba(241,226,189,.3)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[1], y); c.stroke();
      c.strokeStyle = GOLD; c.beginPath(); c.moveTo(X[0], y); c.lineTo(M.lerp(X[0], X[1], prog), y); c.stroke(); c.restore();
      [['1901', 'HIS TALK, REPORTED', 0], ['1906', 'ALPINE CLUB OF CANADA FOUNDED', 1]].forEach(([s, sub, q], i) => { const on = prog >= q - .001; c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18, 0, 7); c.fill();
        M.text(c, s, X[i], y + 36, { size: 60, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' });
        if (on) M.text(c, sub, X[i], y + 110, { size: 30, weight: 800, align: 'center', color: CREAM, maxW: 420 }); });
      climb(c, info.t, CX, 880, M.seg(t, .2, 2.4, 'inOutSine'));
      M.text(c, 'drawn, not to scale', CX + 420, 1110, { size: 22, weight: 600, align: 'right', color: '#e2d3ad' });
      stamp(c, 'HERDMAN · ORIGINAL MEMBER', CX, 1225, M.seg(t, 5.0, 5.4, 'outBack'), { size: 50 });
      credit(c, 'Sources: Canadian Alpine Journal vol. 1, list of members; Knox College; Wikipedia / The Canadian Encyclopedia (founding, 1906)'); vfx(c, info);
  } },
  // 5 TODAY: drawn route map, Calgary on the plain, pin on Canmore in the mountains ~80 km west (national office of the Alpine Club of Canada)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[5].sceneDur; bg(c, info.t, {}); routeMap(c, t, D);
      below(c, M.seg(t, 0, .4, 'linear'), () => pill(c, 'TODAY', CX, 430, 1, { size: 56, bg: GOLD }));
      M.source(c, 'Sources: Wikipedia (Alpine Club of Canada; Canmore, Alberta); The Canadian Encyclopedia · map drawn, not to scale', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 6 CLOSING QUESTION (spoken; no end card)
  { dur: sc[6].sceneDur, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .45 * M.seg(t, 0, .6, 'linear'); c.beginPath(); c.rect(0, 1330, W, 590); c.clip(); peaks(c, 1700, info.t, { shift: -info.t * 6 }); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX + 330, 1500, 80, 10, 9, tickSec(info.t) + 34, {}); c.restore();
      M.closer(c, 'Mountains or city: where would you spend your weekend?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['mountains', 'city'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and train chuff are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .05, sfx: 'wind', dur: 3.0, gain: -18 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.6, sfx: 'pop', gain: -15 }, { t: HOOK + 2.9, sfx: 'stamp', gain: -12 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .25, sfx: 'pop', gain: -13 }, { t: T(1) + 2.4, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.9, sfx: 'thud', gain: -13 }, { t: T(1) + 5.3, sfx: 'pop', gain: -14 },
  { t: T(2) + .0, sfx: 'pop', gain: -13 }, { t: T(2) + 4.9, sfx: 'thud', gain: -12 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + 1.3, sfx: 'pop', gain: -13 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .2, sfx: 'wind', dur: 2.2, gain: -19 }, { t: T(4) + 3.4, sfx: 'ticks', dur: 1.2, gain: -15 }, { t: T(4) + 5.0, sfx: 'stamp', gain: -9 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .6, sfx: 'ping', gain: -13 }, { t: T(5) + 3.4, sfx: 'pop', gain: -14 },
  { t: T(6) - .1, sfx: 'swell', gain: -15 }, { t: T(6) + 1.0, sfx: 'tick', gain: -8 }, { t: T(6) + 2.0, sfx: 'tick', gain: -8 }, { t: T(6) + 3.0, sfx: 'tick', gain: -8 },
];
