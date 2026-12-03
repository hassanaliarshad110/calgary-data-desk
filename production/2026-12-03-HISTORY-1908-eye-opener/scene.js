/* Calgary Insight · CALGARY, ON THIS DAY: Dec 3, 1908 ("A Calgary paper was reported banned from the mail").
 * Series look (sepia film, dark desk, real scan crops read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 3, 1908 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Bulletin, Thu Dec 3, 1908 (Internet Archive / Peel's Prairie Provinces EDH_1908120301): page-1 masthead
 * (assets/masthead.jpg) and the page-3 notice "Official Notice of Refusal." (assets/notice.jpg, the notice's own column only).
 * Word boxes: assets/words.json (from the item's djvu.xml OCR coordinates). Every word on screen maps to the claims table (package).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.696, 6.229, 5.931, 7.083, 6.421, 3.899];   // measured line lengths (durs.json), filled after narration
const LINES = ['On this day in nineteen oh eight, a Calgary newspaper was reported banned from the mail.',
  'A hundred and eighteen years ago today, the Edmonton Bulletin carried the notice from Ottawa.',
  "The banned paper was the Calgary Eye Opener, famous for Bob Edwards' humour and satire.",
  'That year, it had a circulation of eighteen thousand five hundred, with four thousand sold in Toronto.',
  'Bob Edwards ran it until nineteen twenty-two, and today a Calgary school carries his name.',
  'Would you have read the Eye Opener? Yes or no?'];
// caption segments [seconds into the line, text]; re-timed from the narration word timings
let SEG = [
  [[0, 'On this day in nineteen oh eight,'], [2.3, 'a Calgary newspaper was reported banned from the mail.']],
  [[0, 'A hundred and eighteen years ago today,'], [2.88, 'the Edmonton Bulletin carried the notice from Ottawa.']],
  [[0, 'The banned paper was the Calgary Eye Opener,'], [3.05, "famous for Bob Edwards' humour and satire."]],
  [[0, 'That year, it had a circulation'], [2.1, 'of eighteen thousand five hundred,'], [4.42, 'with four thousand sold in Toronto.']],
  [[0, 'Bob Edwards ran it until nineteen twenty-two,'], [3.5, 'and today a Calgary school carries his name.']],
  [[0, '']]];
if (window.SEGS) SEG = window.SEGS;
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .45, tail: 2.4 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 3, 1908, p. 3 · Peel's Prairie Provinces, U of A Library / Internet Archive";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.notice = await M.loadImage('assets/notice.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg');
  WORDS = WORDS_INLINE; };
const WORDS_INLINE = {"notice":[["Official",100,14,200,35],["Notice",221,14,305,35],["of",324,14,347,34],["Refusal.",368,14,477,34],["&quot;a",367,64,383,68],[";",507,63,509,65],["Ottawa,",43,69,149,85],["Ont,",163,67,229,85],["Dee.",247,63,285,85],["2.-\u2014-The",315,63,409,85],["postal",432,68,510,89],["de-",535,63,564,83],["partment",18,98,141,119],["at",169,97,190,112],["Ottawa",216,96,311,112],["has",338,93,382,114],["issued",409,93,490,113],["=",506,87,512,123],["in",532,99,554,112],["uctions",57,128,139,143],["to",178,126,201,141],["postwarters",225,127,387,148],["throughout",412,121,561,141],["the",17,137,56,170],["Dominion",85,138,217,171],["directing",243,149,364,171],["attention",392,153,516,168],["to",546,151,568,167],["the",16,180,57,200],["fact",79,184,124,200],["that",147,179,198,198],["the",221,178,262,198],["Calgary",282,177,382,202],["Eye-Opener",410,177,564,202],["has",16,210,59,230],["been",79,210,137,229],["refused",157,207,253,228],["the",272,208,312,228],["use",329,215,364,228],["of",388,211,409,226],["the",428,206,461,226],["mails.\u2019",486,206,558,226]],"masthead":[["ee",95,163,515,292],["dimonton",927,98,1635,286],["a",1855,43,2067,322],["B",2637,30,2855,318],["ull",2868,75,3090,265],["tin.",3089,76,3424,261],["=",3562,156,3905,250],["VoL.",84,395,171,446],["v.",174,395,213,447],["303",407,398,460,455],[".",1210,394,1214,396],["EDMONTON,",1550,386,1753,456],["ALBERTA,",1769,386,1942,453],["THURSDAY,",1960,406,2160,452],["DECEMBER",2160,381,2351,450],["3",2380,385,2409,435],["3",2396,417,2421,440],["1908.",2438,382,2521,438],["PRICE",3676,398,3781,427],["FIVE",3793,398,3876,427],["CENTS",3887,397,4000,428]]};
// rectangles (one per printed line) covering words a..b of a word list
function rects(list, a, b, pad = 4) { const out = []; let cur = null;
  for (let i = a; i <= b; i++) { const [, l, t, r, bt] = list[i]; if (cur && l < cur[2] - 40) { out.push(cur); cur = null; }
    if (!cur) cur = [l, t, r, bt]; else { cur[0] = Math.min(cur[0], l); cur[1] = Math.min(cur[1], t); cur[2] = Math.max(cur[2], r); cur[3] = Math.max(cur[3], bt); } }
  if (cur) out.push(cur); return out.map(([l, t, r, bt]) => [l - pad, t - pad, r + pad, bt + pad]); }
const NOTICE_LINES = {   // printed lines of the notice (y bands from the OCR boxes), used for clean line-by-line highlights
  head: [[94, 8, 484, 40]],
  ottawa: [[38, 60, 570, 92], [12, 92, 318, 122]],
  posts: [[218, 120, 568, 150], [12, 150, 222, 176]],
  eye: [[214, 174, 570, 205], [12, 204, 564, 234]] };
// o: cx, cy (screen point the focus lands on), zoom, fx, fy (focus in image px), rot, alpha, mono, hl: [[rects, p]], win, src [sx,sy,sw,sh]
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
const NW = 578, NH = 244;   // notice crop size (px)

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
// a plain paper envelope (no real address), with an inked REFUSED stamp that lands at p
function envelope(c, x, y, s, o = {}) {
  const mono = o.mono; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s / 100, s / 100); c.globalAlpha *= o.alpha ?? 1;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = mono ? '#e8e8e8' : '#ead7ac'; M.rr(c, -260, -160, 520, 320, 10); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = mono ? 'rgba(0,0,0,.25)' : 'rgba(80,50,15,.3)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-260, -160); c.lineTo(0, 40); c.lineTo(260, -160); c.stroke();
  c.beginPath(); c.moveTo(-260, 160); c.lineTo(-60, 0); c.moveTo(260, 160); c.lineTo(60, 0); c.stroke();
  c.fillStyle = mono ? '#bdbdbd' : '#c8a96a'; c.fillRect(170, -140, 70, 84); c.strokeStyle = mono ? '#777' : '#8a6a2a'; c.setLineDash([6, 5]); c.strokeRect(166, -144, 78, 92); c.setLineDash([]);
  c.fillStyle = mono ? 'rgba(0,0,0,.28)' : 'rgba(60,35,10,.28)'; [[-150, 40, 220], [-150, 76, 260], [-150, 112, 180]].forEach(([a, b, w]) => c.fillRect(a, b, w, 10));
  const p = o.stamp ?? 0; if (p > 0) { const k = M.lerp(1.9, 1, M.ease.outBack(Math.min(1, p))); c.save(); c.translate(-10, -30); c.rotate(-.16); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
    c.strokeStyle = mono ? '#111' : RUST; c.lineWidth = 12; M.rr(c, -215, -62, 430, 124, 10); c.stroke(); c.lineWidth = 4; M.rr(c, -198, -46, 396, 92, 6); c.stroke();
    c.font = `900 88px "Fira Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = mono ? '#111' : RUST; c.fillText('REFUSED', 0, 6); c.restore(); }
  c.restore();
}

// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 3, 1908', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -400, -36, 800, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'EDMONTON DAILY BULLETIN · DEC 3, 1908 · PAGE 3', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }

// ---------- hook design (frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const u = M.seg(t, 0, HOOK, 'outCubic'), th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  const rise = th ? 1 : M.seg(t, 0, .4, 'outCubic');
  envelope(c, CX, (th ? 1230 : 1085) + (1 - rise) * 160, (th ? 150 : 106) * (1 + .05 * u), { mono: true, rot: -.05 + Math.sin(t * 2) * .015, stamp: th ? 1 : M.seg(t, .3, .62, 'linear') });
  c.save(); c.globalAlpha = .9; clock(c, CX + 290, th ? 1460 : 1210, th ? 80 : 66, 10, 9, tickSec(t) + 34, { mono: true, swing: .12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 3, 1908', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.kinetic(c, 'A Calgary paper was reported banned from the mail', th ? 9 : t, CX, 598, { t0: -.6, every: .05, size: 90, maxW: 960, color: '#f4f4f4', highlight: ['banned', 'mail'], accent: th ? GOLD : '#ffffff' });
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true });
    c.drawImage(window.LOGO, CX - 190, 1610, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1642, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const NL = NOTICE_LINES;
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): envelope rises, REFUSED stamp slams; tag, date and hook on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE NOTICE (sepia from here): the real clipping drops onto the desk, its headline highlighted; paper and date tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[0].sceneDur - HOOK; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), z = M.lerp(2.3, 1.55, a) * (1 + .04 * M.seg(t, .4, D, 'linear'));
      scanClip(c, IMG.notice, { cx: CX + d[0] * 20, cy: 820 + d[1] * 14, zoom: z, fx: NW / 2, fy: NH / 2, rot: -.02 + .004 * d[2], alpha: Math.min(1, a * 2.5), hl: [[NL.head, H_(t, .5, 1.3)]] });
      paperTag(c, M.seg(t, .6, 1.0, 'linear'));
      credit(c); vfx(c, info);
  } },
  // 1 118 YEARS AGO TODAY · masthead date line highlighted; then "Ottawa … the postal department at Ottawa" on the notice
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const ms = M.seg(t, 0, .5, 'outCubic'), dl = rects(WORDS.masthead, 13, 17, 10);
      // masthead: nameplate first, then push in on the date line
      const pk = M.seg(t, .7, 1.9, 'inOutCubic'), zm = M.lerp(.27, .95, pk), fx = M.lerp(2100, 2240, pk), fy = M.lerp(230, 420, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 16 + (1 - ms) * 500, cy: M.lerp(560, 760, pk) + d[1] * 10, zoom: zm, fx, fy, rot: -.012, alpha: ms, src: [500, 0, 3600, 470], seed: 3, hl: [[dl, H_(t, 1.4, 2.4)]] });
      below(c, 1 - M.seg(t, 2.6, 2.9, 'linear'), () => pill(c, '118 YEARS AGO TODAY', CX, 1040, M.seg(t, .25, .6, 'linear'), { size: 60 }));
      const nb = M.seg(t, 2.8, 3.3, 'outBack');
      scanClip(c, IMG.notice, { cx: CX + d[0] * 18, cy: 1095 + (1 - nb) * 400 + d[1] * 10, zoom: 1.2, fx: NW / 2, fy: NH / 2, rot: .015, alpha: Math.min(1, nb * 2), hl: [[NL.head, 1], [NL.ottawa, H_(t, 3.3, D - .4)]] });
      credit(c); vfx(c, info);
  } },
  // 2 THE CALGARY EYE OPENER: zoom on "the Calgary Eye-Opener has been refused the use of the mails."; HUMOUR · SATIRE
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.7, 1.85, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.notice, { cx: CX + d[0] * 20, cy: 650 + d[1] * 12, zoom: z, fx: NW / 2, fy: 175, rot: -.01, hl: [[NL.head, 1], [NL.ottawa, 1], [NL.eye, H_(t, .9, 2.6)]] });
      key(c, 'The Calgary Eye Opener', t, 900, { t0: 1.0, size: 104, maxW: 720, highlight: ['eye', 'opener'], every: .14 });
      pill(c, 'HUMOUR', CX - 170, 1180, M.seg(t, 4.3, 4.65, 'linear'), { size: 54, bg: GOLD });
      pill(c, 'SATIRE', CX + 170, 1180, M.seg(t, 4.95, 5.3, 'linear'), { size: 54, bg: GOLD });
      below(c, M.seg(t, 3.1, 3.5, 'linear'), () => st(c, "Bob Edwards' paper", CX, 1095, { size: 50, color: CREAM, italic: true }));
      credit(c, CREDIT + ' · Dictionary of Canadian Biography'); vfx(c, info);
  } },
  // 3 READ ACROSS CANADA: circulation counter, a schematic line from Calgary east to Toronto
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'CIRCULATION, 1908', CX, 340, { size: 48, weight: 800, color: CREAM, tracking: .08, alpha: M.seg(t, 0, .4, 'linear') });
      M.counter(c, 18500, M.seg(t, 1.9, 3.9), CX, 420, { size: 190, color: GOLD, slam: true, accent: CREAM });
      st(c, 'COPIES', CX, 625, { size: 46, weight: 800, color: CREAM, tracking: .1, alpha: M.seg(t, 3.6, 4.0, 'linear') });
      // schematic map strip (not to scale): Calgary (west) to Toronto (east)
      const y0 = 900, XA = 250, XB = 770, pr = M.seg(t, 4.4, 5.8, 'inOutCubic'), mp = M.seg(t, 3.9, 4.4, 'linear');
      below(c, mp, () => {
        M.rr(c, 90, 700, 840, 360, 22); c.fillStyle = 'rgba(236,220,182,.92)'; c.fill();
        c.strokeStyle = 'rgba(36,23,11,.15)'; c.lineWidth = 2; for (let x = 140; x < 930; x += 70) { c.beginPath(); c.moveTo(x, 700); c.lineTo(x, 1060); c.stroke(); }
        st(c, 'CANADA · NOT TO SCALE', CX, 718, { size: 26, weight: 700, color: 'rgba(36,23,11,.6)', shadow: false, tracking: .12 });
        c.strokeStyle = 'rgba(138,43,26,.35)'; c.lineWidth = 6; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(XA, y0); c.quadraticCurveTo(CX, y0 - 150, XB, y0 + 20); c.stroke(); c.setLineDash([]);
        c.strokeStyle = RUST; c.lineWidth = 8; c.beginPath(); c.moveTo(XA, y0); const steps = 40; for (let i = 1; i <= steps * pr; i++) { const q = i / steps, x = (1 - q) * (1 - q) * XA + 2 * (1 - q) * q * CX + q * q * XB, y = (1 - q) * (1 - q) * y0 + 2 * (1 - q) * q * (y0 - 150) + q * q * (y0 + 20); c.lineTo(x, y); } c.stroke();
        [[XA, y0, 'CALGARY', 1], [XB, y0 + 20, 'TORONTO', pr >= 1 ? 1 : 0]].forEach(([x, y, s, on]) => { c.fillStyle = on ? RUST : 'rgba(138,43,26,.35)'; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); st(c, s, x, y + 30, { size: 40, weight: 800, color: INK, shadow: false }); });
      });
      const tp = M.seg(t, 4.6, 5.0, 'outBack'); if (tp > 0) stamp(c, '4,000 SOLD IN TORONTO', CX, 1175, tp, { size: 50 });
      credit(c, 'Source: Dictionary of Canadian Biography, "Edwards, Robert Chambers" (circulation by 1908)'); vfx(c, info);
  } },
  // 4 TODAY: timeline 1908 -> 1922 (Bob Edwards' last issue) -> TODAY; generic drawn school, stamp BOB EDWARDS SCHOOL
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const y = 470, X = [170, 520, 870], prog = M.seg(t, .2, 4.0, 'inOutCubic');
      c.save(); c.strokeStyle = 'rgba(241,226,189,.3)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[2], y); c.stroke();
      c.strokeStyle = GOLD; c.beginPath(); c.moveTo(X[0], y); c.lineTo(M.lerp(X[0], X[2], prog), y); c.stroke();
      [['1908', 'REPORTED BANNED', 0], ['1922', "BOB EDWARDS' LAST ISSUE", .5], ['TODAY', '', 1]].forEach(([s, sub, q], i) => { const on = prog >= q - .001; c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18, 0, 7); c.fill();
        M.text(c, s, X[i], y + 36, { size: 54, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' });
        if (sub && on) { c.save(); c.globalAlpha *= .9; const words = sub.split(' '); const l1 = words.slice(0, 2).join(' '), l2 = words.slice(2).join(' '); M.text(c, l1, X[i], y + 104, { size: 34, weight: 800, align: 'center', color: CREAM }); if (l2) M.text(c, l2, X[i], y + 146, { size: 34, weight: 800, align: 'center', color: CREAM }); c.restore(); } });
      c.restore();
      // a generic drawn schoolhouse (not a picture of the real building)
      const sp = M.seg(t, 3.5, 4.2, 'outCubic'); below(c, sp, () => { c.save(); c.translate(CX, 930 + (1 - sp) * 60); c.fillStyle = '#c8b182';
        c.fillRect(-300, -120, 600, 230); c.fillStyle = '#8a6a3a'; c.beginPath(); c.moveTo(-330, -120); c.lineTo(0, -250); c.lineTo(330, -120); c.closePath(); c.fill();
        c.fillStyle = '#3a2812'; for (let i = 0; i < 6; i++) { const x = -260 + i * 90; if (i === 2 || i === 3) continue; c.fillRect(x, -80, 56, 70); c.fillRect(x, 20, 56, 64); }
        c.fillRect(-60, -10, 120, 120); c.fillStyle = '#f2b632'; c.beginPath(); c.arc(0, -175, 26, 0, 7); c.fill(); c.restore(); });
      stamp(c, 'TODAY · BOB EDWARDS SCHOOL, CALGARY', CX, 1170, M.seg(t, 4.5, 4.9, 'outBack'), { size: 34 });
      credit(c, 'Sources: Dictionary of Canadian Biography; Calgary Board of Education, Bob Edwards School · building drawn, not the real school'); vfx(c, info);
  } },
  // 5 CLOSING QUESTION (spoken; no end card)
  { dur: sc[5].sceneDur, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10, ring: .09 });
      c.save(); c.globalAlpha = .5 * M.seg(t, 0, .6, 'linear'); envelope(c, CX - 160, 1600, 70, { rot: -.12, stamp: 1 }); clock(c, CX + 220, 1610, 110, 10, 9, tickSec(info.t) + 34, {}); c.restore();
      M.closer(c, 'Would you have read the Eye Opener? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['eye', 'opener?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 6;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1530, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle and projector hum are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .34, sfx: 'stamp', gain: -6 }, { t: 1.00, sfx: 'tick', gain: -5 }, { t: 2.00, sfx: 'tick', gain: -5 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .25, sfx: 'pop', gain: -13 }, { t: T(1) + 2.8, sfx: 'whoosh', gain: -18 }, { t: T(1) + 3.25, sfx: 'thud', gain: -13 },
  { t: T(2) + .0, sfx: 'pop', gain: -13 }, { t: T(2) + 1.0, sfx: 'thud', gain: -12 }, { t: T(2) + 4.3, sfx: 'pop', gain: -14 }, { t: T(2) + 4.95, sfx: 'pop', gain: -14 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + 1.9, sfx: 'ticks', dur: 2.0, gain: -14 }, { t: T(3) + 3.9, sfx: 'thud', gain: -11 }, { t: T(3) + 4.4, sfx: 'swell', gain: -19 }, { t: T(3) + 4.6, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .3, sfx: 'ticks', dur: 3.4, gain: -15 }, { t: T(4) + 3.5, sfx: 'ping', gain: -14 }, { t: T(4) + 4.5, sfx: 'stamp', gain: -10 },
  { t: T(5) - .1, sfx: 'swell', gain: -15 }, { t: T(5) + 1.0, sfx: 'tick', gain: -8 }, { t: T(5) + 2.0, sfx: 'tick', gain: -8 }, { t: T(5) + 3.0, sfx: 'tick', gain: -8 }, { t: T(5) + 4.0, sfx: 'tick', gain: -9 },
];
