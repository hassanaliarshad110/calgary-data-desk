/* Calgary Insight · CALGARY, ON THIS DAY: Dec 11, 1902 ("In the news: Calgary was getting rid of American silver dollars").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 11, 1902 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: The Wetaskiwin Times (weekly), Thu Dec 11, 1902, p. 1, "Town Topics" (Internet Archive / Peel's Prairie Provinces WKT_1902121101):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the item (assets/item.jpg). Word boxes from djvu.xml OCR (crop coordinates).
 * Every word on screen maps to the claims table (packages/2026-12-11-HISTORY-1902-silver-dollars.md; audit APPROVED round 2).
 * All coins are generic drawings with plain text (no real coin design), labelled "drawn illustration".
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.653, 5.611, 6.592, 5.504, 4.757, 5.803, 6.037, 4.88];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh two, Calgary was getting rid of American silver dollars.", "A hundred and twenty-four years ago today, a small-town weekly printed the news.", "It said that after New Year, those coins would not be taken at par in any offices in the city.", "In other words, an American silver dollar would no longer count as a full dollar.", "Back then, Canada didn't have a silver dollar of its own in circulation.", "Its first came in nineteen thirty-five, for King George the Fifth's Silver Jubilee.", "Today, Canada's dollar coin is the loonie, in circulation since nineteen eighty-seven.", "Do you still find American coins in your change? Yes or no?"];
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
  const m = 14 / z, r = M.rng(o.seed || 1902), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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

const SEGF = [[[0, "On this day in nineteen oh two,"], [.38, "Calgary was getting rid"], [.66, "of American silver dollars."]],
  [[0, "A hundred and twenty-four years ago today,"], [.58, "a small-town weekly printed the news."]],
  [[0, "It said that after New Year,"], [.33, "those coins would not be taken at par"], [.7, "in any offices in the city."]],
  [[0, "In other words,"], [.22, "an American silver dollar"], [.55, "would no longer count as a full dollar."]],
  [[0, "Back then, Canada didn't have"], [.45, "a silver dollar of its own in circulation."]],
  [[0, "Its first came in nineteen thirty-five,"], [.5, "for King George the Fifth's Silver Jubilee."]],
  [[0, "Today, Canada's dollar coin is the loonie,"], [.55, "in circulation since nineteen eighty-seven."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .25, tail: 1.8 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Wetaskiwin Times, Dec 11, 1902, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const SILVER = '#c9ccd1';

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 11, 1902', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -440, -36, 880, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'THE WETASKIWIN TIMES · DEC 11, 1902', 0, 0, { size: 32, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and word boxes ----------
const IMG = {};
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const WI = [["Calgary", 70, 21, 197, 58], ["has", 224, 22, 277, 50], ["taken", 304, 22, 390, 50], ["steps", 405, 24, 486, 58], ["to", 513, 24, 541, 50], ["get", 554, 25, 601, 56], ["rid", 35, 58, 77, 87], ["of", 91, 60, 122, 87], ["the", 139, 60, 190, 88], ["American", 204, 60, 359, 88], ["silver", 374, 59, 463, 88], ["dollars.", 488, 59, 602, 88], ["It", 35, 96, 64, 125], ["is", 88, 98, 113, 125], ["stated", 140, 97, 236, 125], ["that", 264, 97, 328, 126], ["after", 341, 97, 417, 125], ["New", 430, 97, 502, 126], ["Year", 524, 97, 599, 126], ["they", 35, 135, 101, 169], ["will", 129, 134, 188, 162], ["not", 211, 137, 263, 163], ["be", 291, 134, 325, 163], ["taken", 352, 135, 438, 163], ["at", 453, 137, 485, 164], ["par", 500, 145, 550, 171], ["in", 570, 136, 603, 164], ["any", 33, 181, 89, 207], ["offices", 103, 172, 203, 201], ["in", 216, 172, 248, 201], ["the", 263, 173, 313, 201], ["city.", 326, 173, 395, 204]];
const IW = 625, IH = 220, MW = 2950, MH = 460;   // crop sizes (px)
const HL = { first: rects(WI, 0, 11, 4), second: rects(WI, 12, 31, 4), par: rects(WI, 20, 25, 4), date: [[1000, 352, 2492, 440]] };

// ---------- drawn objects (generic illustrations, not to scale, no real coin designs) ----------
function coin(c, x, y, R, o = {}) {   // a plain coin seen face-on (sx < 1 squashes it for a spin); text only
  const mono = o.mono, gold = o.gold, sides = o.sides || 0; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(o.sx ?? 1, 1);
  const path = (r) => { c.beginPath(); if (!sides) c.arc(0, 0, r, 0, 7); else { for (let i = 0; i < sides; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / sides; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); } };
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = R * .25; c.shadowOffsetY = R * .08;
  let g = c.createLinearGradient(-R, -R, R, R);
  if (gold) { g.addColorStop(0, '#f8e08a'); g.addColorStop(.5, '#b8862a'); g.addColorStop(1, '#f0cf6a'); }
  else { g.addColorStop(0, mono ? '#fafafa' : '#eef0f2'); g.addColorStop(.5, mono ? '#8a8a8a' : '#8e949c'); g.addColorStop(1, mono ? '#e0e0e0' : '#d9dce0'); }
  c.fillStyle = g; path(R); c.fill(); c.shadowColor = 'transparent';
  g = c.createRadialGradient(-R * .3, -R * .35, R * .1, 0, 0, R * .9);
  if (gold) { g.addColorStop(0, '#fff0b8'); g.addColorStop(1, '#c99a3a'); } else { g.addColorStop(0, mono ? '#ffffff' : '#f7f8fa'); g.addColorStop(1, mono ? '#b9b9b9' : '#aeb3ba'); }
  c.fillStyle = g; path(R * .86); c.fill();
  c.strokeStyle = gold ? 'rgba(90,60,10,.55)' : 'rgba(40,40,40,.45)'; c.lineWidth = R * .02; path(R * .78); c.stroke();
  const ink = gold ? '#5a3c0a' : (mono ? '#2a2a2a' : '#3a3f46');
  (o.lines || []).forEach(([s, dy, sz]) => M.text(c, s, 0, dy * R, { size: sz * R, weight: 800, align: 'center', base: 'middle', color: ink, tracking: .06 }));
  if (o.shine != null) { c.save(); path(R * .86); c.clip(); const sx = M.lerp(-R * 1.6, R * 1.6, o.shine); const sg = c.createLinearGradient(sx - R * .3, -R, sx + R * .3, R); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sg; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); }
  c.restore();
}
const USCOIN = [['U.S.', -.34, .2], ['ONE', .02, .3], ['DOLLAR', .32, .2]];
function spin(t) { // the hook coin spins fast, slows and settles flat by ~1.6 s
  if (t >= 1.6) return { sx: 1, rot: 0 }; const p = t / 1.6, ph = (1 - (1 - p) ** 2) * 7 * Math.PI; return { sx: Math.max(.06, Math.abs(Math.cos(ph))), rot: (1 - p) * .25 * Math.sin(ph * .5) }; }
function scale(c, x, y, tip, o = {}) {   // a drawn brass balance: left pan "US $1" coin, right pan "$1" weight; tip > 0 = US side rises (worth less)
  const mono = o.mono; c.save(); c.translate(x, y);
  const brass = mono ? '#bdbdbd' : '#c99a3a', dark = mono ? '#555' : '#6a4a14';
  c.fillStyle = dark; c.fillRect(-14, -10, 28, 330); c.fillRect(-150, 310, 300, 30);
  const a = -.2 * tip; c.save(); c.rotate(a); c.fillStyle = brass; c.fillRect(-330, -12, 660, 22); c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); c.restore();
  const ends = [-1, 1].map(s => [Math.cos(a) * 320 * s, Math.sin(a) * 320 * s]);
  ends.forEach(([ex, ey], k) => { c.strokeStyle = brass; c.lineWidth = 4; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 110, ey + 150); c.moveTo(ex, ey); c.lineTo(ex + 110, ey + 150); c.stroke();
    c.fillStyle = brass; c.beginPath(); c.ellipse(ex, ey + 160, 140, 26, 0, 0, 7); c.fill();
    if (k === 0) coin(c, ex, ey + 80, 82, { mono, lines: [['US $1', 0, .34]] });
    else coin(c, ex, ey + 80, 82, { mono, gold: true, lines: [['$1', 0, .5]] }); });
  c.restore(); return ends; }
function emptySlot(c, x, y, R, t) {   // a dashed empty coin outline with a question mark
  c.save(); c.setLineDash([22, 16]); c.lineDashOffset = -t * 30; c.strokeStyle = CREAM; c.lineWidth = 8; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.restore();
  M.text(c, '?', x, y + 6, { size: R * 1.1, weight: 800, align: 'center', base: 'middle', color: GOLD, alpha: M.seg(t, .6, 1.0, 'linear') }); }
function hookArt(c, t, o = {}) {
  const th = o.thumb, sp = th ? { sx: 1, rot: 0 } : spin(t);
  bg(c, t * 3, { mono: true, ring: .09 });
  c.save(); c.globalAlpha = .25; c.fillStyle = '#000'; c.beginPath(); c.ellipse(CX, 1300, 230 * sp.sx + 30, 30, 0, 0, 7); c.fill(); c.restore();
  coin(c, CX, 1110, 190, { mono: true, sx: sp.sx, rot: sp.rot, lines: sp.sx > .55 ? USCOIN : [], shine: th ? .35 : M.seg(t, 1.7, 2.7, 'inOutSine') });
  dl(c, 'drawn illustration', 1010, 1290);
  c.save(); c.globalAlpha = .85; clock(c, CX - 340, 1520, 56, 9, 0, tickSec(t) + 12, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 11, 1902', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 600, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, 'Calgary was getting rid of American silver dollars', th ? 9 : t, CX, 656, { t0: -.6, every: .045, size: 74, maxW: 980, color: '#f4f4f4', highlight: ['American', 'silver', 'dollars'], accent: th ? GOLD : '#ffffff' });
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const yFirst = (WI[0][2] + WI[11][4]) / 2, ySecond = (WI[12][2] + WI[31][4]) / 2;
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): a drawn U.S. silver dollar spins and settles; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops onto the desk, push in to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .5, 1.6, 'inOutCubic');
      const zm = M.lerp(.35, .64, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1746, pk), fy = M.lerp(MH / 2, 330, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(560, 420), hl: [[HL.date, H_(t, 1.1, 2.0)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 440);
      key(c, 'Thursday, Dec 11, 1902', t, 1040, { t0: 1.2, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c); vfx(c, info);
  } },
  // 1 124 YEARS AGO TODAY · the item: "Calgary has taken steps to get rid of the American silver dollars."
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.6, 1.9, 'linear'), () => pill(c, '124 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.5, 2.1, 'outBack'), z = 1.62 * (1 + .04 * M.seg(t, 2.1, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 14, cy: 740 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: IH / 2, win: WIN(330, 860), rot: .012, alpha: Math.min(1, nb * 2), hl: [[HL.first, H_(t, 2.4, 4.4)]] });
      M.text(c, 'PAGE 1 · "TOWN TOPICS"', CX, 1010, { size: 38, weight: 800, align: 'center', color: GOLD, tracking: .04, alpha: M.seg(t, 2.2, 2.6, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 2 AFTER NEW YEAR: "It is stated that after New Year they will not be taken at par in any offices in the city."
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 20, dy: d[1] * 10 });
      const z = M.lerp(1.66, 1.74, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 16, cy: 680 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yFirst + 30, ySecond, M.seg(t, 0, 1.0, 'inOutCubic')), rot: -.01, win: WIN(330, 700), hl: [[HL.second, H_(t, .2, D - 1.0)]] });
      key(c, 'Not at par', t, 1110, { t0: 3.2, size: 112, maxW: 960, highlight: ['par'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 3 NOT A FULL DOLLAR: a drawn balance, "US $1" coin vs a "$1" weight; the US side rises
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const tip = M.seg(t, .8, 2.0, 'outBack');
      const ends = scale(c, CX + d[0] * 8, 560 + d[1] * 6, tip);
      M.text(c, 'LESS THAN $1', CX + d[0] * 8 + ends[0][0], 560 + ends[0][1] + 220, { size: 40, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 1.6, 2.0, 'linear') });
      dl(c, 'drawn illustration', 1010, 1000);
      stamp(c, 'NOT A FULL DOLLAR', CX, 1120, M.seg(t, 2.3, 2.55, 'outCubic'), { size: 60, rot: -.05 });
      credit(c, 'At par = at face value (Corporate Finance Institute) · drawn illustration'); vfx(c, info);
  } },
  // 4 NO DOLLAR COIN OF OUR OWN: an empty dashed coin outline, "CANADA · $1 COIN?"
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      emptySlot(c, CX + d[0] * 8, 640, 230, t);
      M.text(c, 'CANADA · SILVER DOLLAR', CX, 920, { size: 46, weight: 800, align: 'center', color: CREAM, tracking: .06, alpha: M.seg(t, .3, .7, 'linear') });
      key(c, 'No Canadian silver dollar yet', t, 1040, { t0: 1.3, size: 84, maxW: 960, highlight: ['yet'], every: .08 });
      credit(c, 'Sources: CoinWeek; Royal Canadian Mint'); vfx(c, info);
  } },
  // 5 1935: year counter 1902 -> 1935; a drawn silver coin "CANADA · 1935"; first circulating Canadian silver dollar, Silver Jubilee
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const yr = Math.round(M.lerp(1902, 1935, M.ease.outCubic(M.seg(t, .1, 1.3, 'linear'))));
      st(c, String(yr), CX, 320, { size: 170, color: yr === 1935 ? GOLD : CREAM });
      const ca = M.seg(t, 1.1, 1.7, 'outBack');
      if (ca > 0) coin(c, CX + d[0] * 8, 760, 200 * M.lerp(.6, 1, Math.min(1, ca)), { lines: [['CANADA', -.22, .2], ['1935', .14, .3]], shine: M.seg(t, 1.8, 2.8, 'inOutSine'), sx: Math.min(1, ca) });
      dl(c, 'drawn illustration', 1010, 980);
      key(c, 'First Canadian silver dollar', t, 1040, { t0: 2.0, size: 76, maxW: 980, highlight: ['First'], every: .07 });
      key(c, 'for the Silver Jubilee', t, 1220, { t0: 3.3, size: 60, maxW: 980, every: .07, color: CREAM, accent: GOLD });
      credit(c, 'Sources: Royal Canadian Mint; CoinWeek'); vfx(c, info);
  } },
  // 6 TODAY: a drawn generic gold 11-sided coin "1 DOLLAR"; the loonie since 1987
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'TODAY', CX, 320, { size: 110, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      const ca = M.seg(t, .3, 1.0, 'outBack');
      coin(c, CX + d[0] * 8, 760 + (1 - Math.min(1, ca)) * -300, 230, { gold: true, sides: 11, rot: M.lerp(-.6, 0, Math.min(1, ca)), lines: [['1', -.06, .55], ['DOLLAR', .36, .16]], shine: M.seg(t, 1.2, 2.2, 'inOutSine') });
      dl(c, 'drawn illustration', 1010, 1020);
      pill(c, 'THE LOONIE · SINCE 1987', CX, 1150, M.seg(t, 1.6, 2.0, 'linear'), { size: 56 });
      credit(c, 'Sources: Royal Canadian Mint; Wikipedia (Loonie); CBC Archives'); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .45 * M.seg(t, 0, .6, 'linear'); coin(c, CX + 300, 1560, 110, { lines: USCOIN }); coin(c, CX + 120, 1610, 90, { gold: true, sides: 11, lines: [['1', 0, .5]] }); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Do you still find American coins in your change? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['American', 'coins', 'Yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and the coin spin are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 }, { t: 1.6, sfx: 'pop', gain: -15 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.1, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.5, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.0, sfx: 'thud', gain: -13 }, { t: T(1) + 2.4, sfx: 'pop', gain: -14 },
  { t: T(2) + .2, sfx: 'pop', gain: -14 }, { t: T(2) + 3.2, sfx: 'thud', gain: -13 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .8, sfx: 'tick', gain: -10 }, { t: T(3) + 2.3, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .6, sfx: 'pop', gain: -14 }, { t: T(4) + 1.3, sfx: 'thud', gain: -14 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .1, sfx: 'tick', gain: -9 }, { t: T(5) + 1.3, sfx: 'ping', gain: -13 }, { t: T(5) + 2.0, sfx: 'thud', gain: -14 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + 1.0, sfx: 'ping', gain: -12 }, { t: T(6) + 1.6, sfx: 'pop', gain: -14 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
