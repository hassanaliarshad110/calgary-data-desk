/* Calgary Insight · CALGARY, ON THIS DAY: Dec 12, 1916 ("In the news: Calgary voted down daylight saving time").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 12, 1916 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: The Morning Bulletin (Edmonton), Tue Dec 12, 1916, p. 1, "THE RESULTS IN ALBERTA" / "CALGARY." (Internet Archive / Peel's Prairie Provinces EDI_1916121201):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the Calgary item (assets/item.jpg). Highlight boxes from djvu.xml word boxes (crop coordinates).
 * Every word on screen maps to the claims table (packages/2026-12-12-HISTORY-1916-daylight-saving.md; audit APPROVED round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [6.485, 7.275, 5.312, 6.4, 6.421, 3.835];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen sixteen, Calgary was in the news for voting down daylight saving time.", "A hundred and ten years ago today, an Edmonton paper reported it: the daylight saving was defeated.", "More than three thousand voted against it, and fewer than thirteen hundred for it.", "In nineteen seventy-one, Albertans voted yes to daylight saving in a province-wide vote.", "And this fall, Alberta stopped changing its clocks, and now stays on daylight time all year.", "Do you like the clocks staying put? Yes or no?"];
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


// ================= story: Dec 12, 1916 — Calgary voted down daylight saving time =================
const SEGF = [[[0, "On this day in nineteen sixteen,"], [.38, "Calgary was in the news"], [.66, "for voting down daylight saving time."]],
  [[0, "A hundred and ten years ago today,"], [.5, "an Edmonton paper reported it:"], [.74, "the daylight saving was defeated."]],
  [[0, "More than three thousand"], [.3, "voted against it,"], [.55, "and fewer than thirteen hundred for it."]],
  [[0, "In nineteen seventy-one,"], [.3, "Albertans voted yes to daylight saving"], [.68, "in a province-wide vote."]],
  [[0, "And this fall,"], [.18, "Alberta stopped changing its clocks,"], [.58, "and now stays on daylight time all year."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .25, tail: 1.8 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Morning Bulletin (Edmonton), Dec 12, 1916, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 12, 1916', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'THE MORNING BULLETIN · EDMONTON · DEC 12, 1916', 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates, from the djvu word boxes) ----------
const IMG = {};
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const IW = 600, IH = 385, MW = 2430, MH = 440;
const HL = { head: [[55, 28, 545, 112]], dateline: [[52, 207, 340, 232]], defeated: [[518, 282, 580, 303], [20, 307, 428, 337]], date: [[590, 366, 1824, 418]] };

// ---------- drawn objects (generic illustrations) ----------
function bigClock(c, x, y, R, minutes, o = {}) {   // minutes past 9:00 drives both hands; o.mono for the B&W hook
  const hh = 9 + Math.floor(minutes / 60), mm = ((minutes % 60) + 60) % 60;
  clock(c, x, y, R, hh + (minutes < 0 ? -1 : 0), mm, 0, { mono: o.mono, swing: o.swing || 0 });
}
function arrow(c, x, y, len, ang, col, w = 14) { c.save(); c.translate(x, y); c.rotate(ang); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, len, -1.1, .2); c.stroke(); const ex = Math.cos(.2) * len, ey = Math.sin(.2) * len; c.beginPath(); c.moveTo(ex + 26, ey - 8); c.lineTo(ex - 6, ey + 30); c.lineTo(ex - 22, ey - 18); c.closePath(); c.fill(); c.restore(); }
function hookHand(t) {   // the minute hand springs forward an hour (0.2-1.0 s), wobbles, then snaps back (1.25-1.55 s)
  if (t < .2) return 0; if (t < 1.0) return 60 * M.ease.outBack((t - .2) / .8); if (t < 1.25) return 60; if (t < 1.55) return 60 * (1 - M.ease.inCubic((t - 1.25) / .3)); return 0; }
function hookArt(c, t, o = {}) {
  const th = o.thumb; bg(c, t * 3, { mono: true, ring: .09 });
  const mins = th ? 0 : hookHand(t);
  c.save(); c.globalAlpha = .25; c.fillStyle = '#000'; c.beginPath(); c.ellipse(CX, 1250, 220, 26, 0, 0, 7); c.fill(); c.restore();
  bigClock(c, CX, 1035, 175, mins, { mono: true, swing: th ? 0 : (t > 1.55 && t < 1.9 ? .04 * Math.sin((t - 1.55) * 40) : 0) });
  if (th || (t > .25 && t < 1.25)) arrow(c, CX, 1035, 225, -1.9, th ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.7)', 12);
  stamp(c, 'DEFEATED', CX + 150, 1150, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 64, rot: -.12 });
  dl(c, 'drawn illustration', 1010, 1222);
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 12, 1916', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 600, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, 'Calgary voted down daylight saving time', th ? 9 : t, CX, 656, { t0: -.6, every: .05, size: 80, maxW: 980, color: '#f4f4f4', highlight: ['voted', 'down'], accent: th ? GOLD : '#ffffff' });
}
function bars(c, t, x0, y0) {   // tally: AGAINST 3,162 vs FOR 1,257 (City of Calgary Municipal Manual, 1954, p. 69)
  const p = M.ease.outCubic(M.seg(t, .2, 1.6, 'linear')), maxW = 760, rows = [['AGAINST', 3162, GOLD], ['FOR', 1257, CREAM]];
  rows.forEach(([lab, v, col], k) => { const y = y0 + k * 190, w = maxW * v / 3162 * p;
    M.text(c, lab, x0, y, { size: 46, weight: 800, color: col, tracking: .06 });
    c.fillStyle = 'rgba(0,0,0,.35)'; M.rr(c, x0, y + 64, maxW, 70, 10); c.fill();
    c.fillStyle = col; M.rr(c, x0, y + 64, Math.max(4, w), 70, 10); c.fill();
    M.text(c, Math.round(v * p).toLocaleString('en-US'), x0 + Math.max(4, w) + 22, y + 74, { size: 54, weight: 800, color: '#fff' }); });
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): the clock springs forward an hour and snaps back; DEFEATED; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .5, 1.6, 'inOutCubic');
      const zm = M.lerp(.42, .78, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1207, pk), fy = M.lerp(MH / 2, 300, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(560, 420), hl: [[HL.date, H_(t, 1.1, 2.0)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 440);
      key(c, 'Tuesday, Dec 12, 1916', t, 1040, { t0: 1.2, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c); vfx(c, info);
  } },
  // 1 110 YEARS AGO TODAY · the front-page item: "THE RESULTS IN ALBERTA" · "CALGARY, Dec. 11." · "The Daylight Saving was defeated"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.6, 1.9, 'linear'), () => pill(c, '110 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.5, 2.1, 'outBack'), pk = M.seg(t, 3.6, 4.6, 'inOutCubic');
      const z = M.lerp(1.72, 1.8, pk) * (1 + .015 * M.seg(t, 4.6, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 14, cy: 760 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: M.lerp(IH / 2, 300, pk), win: WIN(330, 900), rot: .012, alpha: Math.min(1, nb * 2),
        hl: [[HL.head, H_(t, 2.1, 2.7)], [HL.dateline, H_(t, 2.7, 3.3)], [HL.defeated, H_(t, 4.6, D - .4)]] });
      M.text(c, 'FRONT PAGE · "THE RESULTS IN ALBERTA"', CX, 1140, { size: 36, weight: 800, align: 'center', color: GOLD, tracking: .04, alpha: M.seg(t, 2.2, 2.6, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 2 THE COUNT: AGAINST 3,162 · FOR 1,257
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'CALGARY · DAYLIGHT SAVING VOTE', CX, 360, { size: 50, weight: 800, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      M.text(c, 'December 11, 1916', CX, 440, { size: 40, weight: 600, align: 'center', color: '#cfc3a5', alpha: M.seg(t, .1, .5, 'linear') });
      bars(c, t, 110, 560);
      stamp(c, 'DEFEATED', CX, 1060, M.seg(t, 2.2, 2.45, 'outCubic'), { size: 64, rot: -.05 });
      credit(c, 'Source: City of Calgary, Calgary Municipal Manual (1954), p. 69'); vfx(c, info);
  } },
  // 3 1971: year counter; the clock springs forward and stays; ALBERTANS VOTE YES
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const yr = Math.round(M.lerp(1916, 1971, M.ease.outCubic(M.seg(t, .1, 1.5, 'linear'))));
      st(c, String(yr), CX, 320, { size: 170, color: yr === 1971 ? GOLD : CREAM });
      const m = 60 * M.ease.outBack(M.seg(t, 1.7, 2.4, 'linear'));
      bigClock(c, CX + d[0] * 8, 750, 200, m, {});
      if (t > 1.6 && t < 2.6) arrow(c, CX, 750, 260, -1.9, 'rgba(242,182,50,.8)', 12);
      dl(c, 'drawn illustration', 1010, 980);
      pill(c, 'ALBERTANS VOTE YES', CX, 1040, M.seg(t, 2.3, 2.7, 'linear'), { size: 52 });
      M.text(c, '1971 · province-wide vote', CX, 1128, { size: 40, weight: 700, align: 'center', color: CREAM, alpha: M.seg(t, 2.6, 3.0, 'linear') });
      credit(c, 'Sources: Global News; Daily Hive'); vfx(c, info);
  } },
  // 4 TODAY: the clock at rest; "FALL BACK?" crossed out; ALBERTA TIME, no more clock changes
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      st(c, 'TODAY', CX, 320, { size: 110, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      bigClock(c, CX + d[0] * 8, 760, 200, 60 + Math.floor(info.t * 0), {});
      const fb = M.seg(t, .5, .9, 'linear'), x = M.seg(t, 1.2, 1.6, 'outCubic');
      if (fb > 0) { M.text(c, 'FALL BACK?', CX, 1010, { size: 70, weight: 800, align: 'center', color: CREAM, alpha: fb });
        if (x > 0) { c.save(); c.strokeStyle = RUST; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX - 230, 1090); c.lineTo(CX - 230 + 460 * x, 1010 + (1 - x) * 80); c.stroke(); c.restore(); } }
      dl(c, 'drawn illustration', 1010, 990);
      pill(c, 'ALBERTA TIME · NO MORE CLOCK CHANGES', CX, 1120, M.seg(t, 2.0, 2.4, 'linear'), { size: 42 });
      M.text(c, 'since Nov 1, 2026', CX, 1200, { size: 42, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, 2.4, 2.8, 'linear') });
      credit(c, 'Sources: Government of Alberta; Daily Hive; CTV News'); vfx(c, info);
  } },
  // 5 CLOSING QUESTION (spoken; no end card)
  { dur: sc[5].sceneDur, draw: (c, t, info) => {
      const D = sc[5].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .5; bigClock(c, CX + 300, 1560, 110, 60, {}); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Do you like the clocks staying put? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['clocks', 'staying', 'put?', 'Yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum and clock ticks are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .25, sfx: 'whoosh', gain: -16 }, { t: 1.0, sfx: 'pop', gain: -14 }, { t: 1.3, sfx: 'whoosh', gain: -16 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.1, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.5, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.0, sfx: 'thud', gain: -13 }, { t: T(1) + 4.6, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + .2, sfx: 'tick', gain: -10 }, { t: T(2) + 2.2, sfx: 'stamp', gain: -10 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .1, sfx: 'tick', gain: -9 }, { t: T(3) + 1.7, sfx: 'whoosh', gain: -16 }, { t: T(3) + 2.3, sfx: 'ping', gain: -13 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.2, sfx: 'pop', gain: -13 }, { t: T(4) + 2.0, sfx: 'ping', gain: -12 },
  { t: T(5) - .1, sfx: 'swell', gain: -15 },
];
