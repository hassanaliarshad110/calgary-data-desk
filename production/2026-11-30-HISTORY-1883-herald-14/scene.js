/* Calgary Insight · TODAY IN CALGARY HISTORY, episode 2: Nov 30, 1883 ("A town not even located yet?").
 * The Calgary Herald, Friday, November 30, 1883, Number 14. Same series look as episode 1.
 * Lead identity: Storyteller (archival scans in 2.5D, slow pushes, film finish). Borrowed: Civic document highlight
 * (the exact printed words are highlighted on the real scan as they are read), Explainer kinetic key lines and chips.
 * Every word on screen comes from the audited claims table in package.json (C1-C8); the scan is cut by prep_assets.py
 * to the masthead and the narrated items only. No other column of page 1 is ever loaded or drawn.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 4
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [6.273, 10.177, 9.58, 12.737, 7.589, 12.417, 3.963, 4.757];
// captions: the audited narration word for word, one sentence (or clause) at a time; times are seconds into the line (measured pauses)
const SEG = [
  [[0, 'November thirtieth, eighteen eighty-three.'], [3.1, 'The Calgary Herald prints issue number fourteen.']],
  [[0, 'The railway reached Calgary only that August.'], [3.3, 'A New Brunswick millionaire was reportedly planning to invest here,'], [7.75, 'as soon as the town is located.']],
  [[0, 'On the river, an ice bridge is completely formed across the Bow,'], [4.5, 'and teams now cross.'], [6.5, 'It is not yet considered safe for heavy loads.']],
  [[0, 'Two local men hired workers to clear part of the Elbow for a skating rink.'], [5.3, 'One hundred and forty feet square, to be flooded,'], [8.75, 'enclosed with evergreens, and hung with Chinese lanterns.']],
  [[0, 'The Herald even asked: why not form a curling club?'], [4.1, 'Surely the rink owners would set aside part of the river.']],
  [[0, 'Good news for travellers too.'], [2.2, 'This week the mixed train from the east made better time,'], [6.3, 'arriving between seven and nine at night,'], [9.5, 'instead of the usual three or four in the morning.']],
  [[0, "Over at King and Company's store?"], [2.5, 'Fresh oysters.']],
  [[0, '']],   // the closing question is the closing frame itself
];
const S = M.script(DUR.map((d, i) => ({ text: SEG[i].map(s => s[1]).join(' '), dur: d })), { lead: .3, gap: .45, tail: 1.15 });
const sc = S.scenes, HOOK = 3.25;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Calgary Herald, Nov 30, 1883 · Peel's Prairie Provinces, U of A Library";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6';
// scan boxes (page-1 pixels) of the only crops that are ever drawn: see prep_assets.py
const BOX = { masthead: [150, 300, 1990, 546], oyster: [1378, 571, 1670, 599], august: [1374, 1703, 1670, 1747], invest: [1378, 790, 1670, 926],
  bow: [1678, 830, 1975, 920], rink: [1061, 2228, 1356, 2646], curl: [1378, 1000, 1670, 1202], trains: [1678, 1037, 1975, 1151] };
const IMG = {};
window.PRELOAD = async () => { for (const k of Object.keys(BOX)) IMG[k] = await M.loadImage('assets/' + k + '.jpg'); };

const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Lora", "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

// ---------- backdrop: a dark desk with a huge, faint clock ring turning behind everything (far parallax layer) ----------
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function bg(c, T, o = {}) {
  const mono = o.mono, g = c.createRadialGradient(CX, 760, 60, CX, 860, 1250);
  g.addColorStop(0, mono ? '#3a3a3a' : '#4a3520'); g.addColorStop(.55, mono ? '#1b1b1b' : '#22170c'); g.addColorStop(1, mono ? '#050505' : '#0c0703'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + (o.dx || 0), 780 + (o.dy || 0)); c.rotate(T * .035); c.globalAlpha = o.ring ?? .07; c.strokeStyle = mono ? '#fff' : CREAM; c.fillStyle = mono ? '#fff' : CREAM;
  c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 640, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 500, 0, 7); c.stroke();
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-2, -632, i % 5 ? 3 : 8, i % 5 ? 26 : 52); c.restore(); }
  c.font = serif(96, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { c.save(); c.rotate(i * Math.PI / 6); c.fillText(r, 0, -560); c.restore(); });
  c.restore();
}
// ---------- old-film finish drawn inside every scene: flicker, vertical scratches, dust, hair (pure function of the frame) ----------
function vfx(c, info, o = {}) {
  const f = info.frame, r = M.rng(f * 131 + 7), fl = .035 + .05 * Math.abs(M.noise(f * .9)) + (r() < .06 ? .08 : 0);
  c.save(); c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H);
  const r2 = M.rng(Math.floor(f / 2) * 977 + 3), n = r2() < .75 ? 1 + Math.floor(r2() * 3) : 0;
  for (let i = 0; i < n; i++) { const x = r2() * W, a = .1 + r2() * .22; c.fillStyle = r2() < .7 ? `rgba(255,244,214,${a})` : `rgba(0,0,0,${a + .1})`; c.fillRect(x, 0, 1 + r2() * 2, H); }
  for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 4; c.fillStyle = r() < .5 ? `rgba(0,0,0,${.35 + r() * .4})` : `rgba(255,244,214,${.25 + r() * .4})`; c.beginPath(); c.ellipse(x, y, s, s * (.5 + r()), r() * 3, 0, 7); c.fill(); }
  if (r() < .1) { c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2; const x = r() * W, y = r() * H; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40 - r() * 80, y + 30, x + 60 - r() * 120, y + 70, x + 30 - r() * 60, y + 120); c.stroke(); }
  if (o.mono) { c.globalCompositeOperation = 'saturation'; c.globalAlpha = o.mono; c.fillStyle = '#808080'; c.fillRect(0, 0, W, H); }
  c.restore();
}
// ---------- a clipping of the real scan, with the camera aimed at a point on the page and the read words highlighted ----------
// o: cx, cy (screen point the focus lands on), w (clip width on screen at zoom 1), zoom, fx, fy (focus, page px), rot, alpha, hl [[x0,y0,x1,y1,p]], win [x,y,w,h]
function paper(c, key, o) {
  const [X0, Y0, X1, Y1] = BOX[key], img = IMG[key]; if (!img || (o.alpha ?? 1) <= 0) return;
  const k = o.w / (X1 - X0) * (o.zoom || 1), fx = o.fx ?? (X0 + X1) / 2, fy = o.fy ?? (Y0 + Y1) / 2;
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  if (o.win) { M.rr(c, o.win[0], o.win[1], o.win[2], o.win[3], 10); c.clip(); }
  c.translate(o.cx, o.cy); c.rotate(o.rot || 0); c.scale(k, k); c.translate(-fx, -fy);
  const r = M.rng(key.charCodeAt(0) * 53 + key.length), j = () => (r() - .5) * 2.2 / Math.max(1, k / 3.2), step = Math.max(5, (X1 - X0) / 46);
  c.beginPath(); c.moveTo(X0 + j(), Y0 + j());
  for (let x = X0 + step; x < X1; x += step) c.lineTo(x, Y0 + j()); c.lineTo(X1 + j(), Y0 + j());
  for (let y = Y0 + step; y < Y1; y += step) c.lineTo(X1 + j(), y); c.lineTo(X1 + j(), Y1 + j());
  for (let x = X1 - step; x > X0; x -= step) c.lineTo(x, Y1 + j()); c.lineTo(X0 + j(), Y1 + j());
  for (let y = Y1 - step; y > Y0; y -= step) c.lineTo(X0 + j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 46; c.shadowOffsetY = 18; c.fillStyle = PAPER; c.fill(); c.restore();
  c.clip(); c.drawImage(img, X0, Y0, X1 - X0, Y1 - Y0);
  c.globalCompositeOperation = 'multiply';
  for (const [x0, y0, x1, y1, p] of (o.hl || [])) { if (p <= 0) continue; c.fillStyle = 'rgba(255,200,64,.62)'; c.fillRect(x0 - 1.5, y0 - 1, (x1 - x0 + 3) * Math.min(1, p), y1 - y0 + 2); }
  c.globalCompositeOperation = 'source-over';
  const e = c.createLinearGradient(X0, 0, X1, 0); e.addColorStop(0, 'rgba(60,35,10,.28)'); e.addColorStop(.06, 'rgba(60,35,10,0)'); e.addColorStop(.94, 'rgba(60,35,10,0)'); e.addColorStop(1, 'rgba(60,35,10,.3)'); c.fillStyle = e; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  c.restore();
  if (o.win) { c.save(); for (const [ya, yb] of [[o.win[1], o.win[1] + 36], [o.win[1] + o.win[3], o.win[1] + o.win[3] - 36]]) { const g = c.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, 'rgba(12,7,3,.9)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(o.win[0], Math.min(ya, yb), o.win[2], 36); } c.restore(); }
}
const H_ = (t, a, b) => M.seg(t, a, b, 'linear');           // highlighter progress, linear with the voice
const drift = (t, a = 1, seed = 0) => M.drift(t, a, .3, seed);

// ---------- the clock: antique pocket-watch face drawn in code (mono for the hook, brass in sepia scenes) ----------
function clock(c, cx, cy, R, hh, mm, ss, o = {}) {
  const mono = o.mono; c.save(); c.translate(cx, cy); c.rotate(o.swing || 0);
  if (o.crown) { c.strokeStyle = mono ? '#cfcfcf' : '#c9a55a'; c.lineWidth = R * .07; c.beginPath(); c.arc(0, -R * 1.42, R * .2, 0, 7); c.stroke(); c.fillStyle = mono ? '#9a9a9a' : '#a8833e'; M.rr(c, -R * .1, -R * 1.27, R * .2, R * .2, 6); c.fill(); }
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = R * .25; c.shadowOffsetY = R * .06;
  let g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, mono ? '#f2f2f2' : '#f0d898'); g.addColorStop(.5, mono ? '#7d7d7d' : '#9a742e'); g.addColorStop(1, mono ? '#dcdcdc' : '#e2c27a');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.13, 0, 7); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = mono ? '#2a2a2a' : '#3a2a12'; c.beginPath(); c.arc(0, 0, R * 1.03, 0, 7); c.fill();
  g = c.createRadialGradient(-R * .25, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, mono ? '#ffffff' : '#fbf0d2'); g.addColorStop(1, mono ? '#cfcfcf' : '#dcc592'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  const ink = mono ? '#0c0c0c' : INK; c.strokeStyle = ink; c.fillStyle = ink; c.lineWidth = R * .008; c.beginPath(); c.arc(0, 0, R * .955, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, R * .6, 0, 7); c.stroke();
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-R * (i % 5 ? .005 : .014), -R * .95, R * (i % 5 ? .01 : .028), R * (i % 5 ? .05 : .085)); c.restore(); }
  c.font = serif(R * .2, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { const a = i * Math.PI / 6; c.fillText(r, Math.sin(a) * R * .745, -Math.cos(a) * R * .745 + R * .01); });
  const hand = (ang, len, wd, tail) => { c.save(); c.rotate(ang); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = R * .03; c.shadowOffsetY = R * .015; c.beginPath(); c.moveTo(-wd, tail); c.lineTo(-wd * 1.5, -len * .62); c.lineTo(0, -len); c.lineTo(wd * 1.5, -len * .62); c.lineTo(wd, tail); c.closePath(); c.fill(); c.restore(); };
  hand(((hh % 12) + mm / 60) * Math.PI / 6, R * .5, R * .034, R * .1); hand((mm + ss / 60) * Math.PI / 30, R * .8, R * .024, R * .12);
  if (ss != null && o.second !== false) { c.save(); c.rotate(ss * Math.PI / 30); c.fillStyle = mono ? '#555' : '#8a2b1a'; c.fillRect(-R * .006, -R * .86, R * .012, R * 1.06); c.restore(); }
  c.fillStyle = ink; c.beginPath(); c.arc(0, 0, R * .055, 0, 7); c.fill(); c.fillStyle = mono ? '#bbb' : '#c9a55a'; c.beginPath(); c.arc(0, 0, R * .022, 0, 7); c.fill();
  g = c.createLinearGradient(-R, -R, R * .4, R * .6); g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(.45, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  c.restore();
}
const tickSec = t => { const n = Math.floor(t), f = t - n; return n + (f < .16 ? M.ease.outBack(f / .16) : 1); };   // the second hand steps, with a little bounce

// ---------- small engraved-style line drawings (decorative signposts for each printed item) ----------
function icon(c, kind, x, y, s, p, o = {}) {
  if (p <= 0) return; const k = s / 100 * M.lerp(.5, 1, M.ease.outBack(Math.min(1, p)));
  c.save(); c.translate(x, y); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3); c.strokeStyle = CREAM; c.fillStyle = CREAM; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14;
  const L = (...a) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); };
  if (kind === 'skate') { c.beginPath(); c.moveTo(-62, -78); c.lineTo(-18, -78); c.lineTo(-10, -18); c.quadraticCurveTo(40, -10, 70, 8); c.quadraticCurveTo(88, 22, 84, 40); c.lineTo(-66, 40); c.closePath(); c.stroke();
    L(-44, 40, -44, 66); L(52, 40, 52, 66); c.beginPath(); c.moveTo(-78, 66); c.lineTo(92, 66); c.quadraticCurveTo(112, 62, 114, 42); c.stroke(); L(-34, -52, -14, -52); L(-30, -34, -10, -34); }
  if (kind === 'rail') { L(-110, -22, 110, -22); L(-110, 22, 110, 22); for (let i = -4; i <= 4; i++) L(i * 24, -38, i * 24, 38); }
  if (kind === 'ice') { c.beginPath(); c.moveTo(-110, -6); c.lineTo(-60, -22); c.lineTo(-10, -8); c.lineTo(50, -24); c.lineTo(110, -8); c.lineTo(110, 18); c.lineTo(-110, 18); c.closePath(); c.stroke(); L(-40, -4, -20, 10); L(30, -8, 48, 8);
    c.save(); c.globalAlpha *= .6; for (const yy of [44, 70]) { c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(-104 + i * 52, yy); c.quadraticCurveTo(-78 + i * 52, yy - 16, -52 + i * 52, yy); } c.stroke(); } c.restore(); }
  if (kind === 'tree') { L(0, -90, -44, -30, -22, -30, -58, 24, -30, 24, -66, 78, 66, 78, 30, 24, 58, 24, 22, -30, 44, -30, 0, -90); L(0, 78, 0, 104); }
  if (kind === 'lantern') { const gl = o.glow ?? 1; L(0, -92, 0, -62); c.save(); c.shadowColor = `rgba(255,190,70,${.9 * gl})`; c.shadowBlur = 50 * gl; c.fillStyle = `rgba(242,182,50,${.25 + .6 * gl})`; c.beginPath(); c.ellipse(0, 0, 46, 58, 0, 0, 7); c.fill(); c.restore();
    c.strokeStyle = GOLD; c.beginPath(); c.ellipse(0, 0, 46, 58, 0, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 22, 58, 0, 0, 7); c.stroke(); c.lineWidth = 7; L(-22, -58, 22, -58); L(-22, 58, 22, 58); L(0, 58, 0, 84); }
  if (kind === 'stone') { c.beginPath(); c.ellipse(0, 30, 92, 44, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(0, 14, 92, 44, 0, Math.PI, 0); c.stroke(); L(-92, 14, -92, 30); L(92, 14, 92, 30);
    c.save(); c.strokeStyle = GOLD; c.lineWidth = 12; c.beginPath(); c.moveTo(-10, -22); c.lineTo(-10, -60); c.lineTo(52, -60); c.stroke(); c.restore(); }
  if (kind === 'train') { M.rr(c, -110, -30, 130, 70, 8); c.stroke(); M.rr(c, 20, -72, 80, 112, 8); c.stroke(); L(-84, -30, -84, -76, -58, -76, -58, -30); L(-36, -30, -36, -50); M.rr(c, 38, -52, 44, 34, 4); c.stroke();
    for (const xx of [-74, -16, 58]) { c.beginPath(); c.arc(xx, 58, 22, 0, 7); c.stroke(); } L(-74, 58, 58, 58); L(-110, 40, -136, 62); L(-130, 84, 118, 84); }
  if (kind === 'oyster') { c.beginPath(); c.moveTo(-96, 30); c.quadraticCurveTo(-90, -70, 0, -76); c.quadraticCurveTo(90, -70, 96, 30); c.quadraticCurveTo(0, 86, -96, 30); c.closePath(); c.stroke();
    c.lineWidth = 4; for (const a of [-.9, -.45, 0, .45, .9]) L(0, 52, Math.sin(a) * 84, 52 - Math.cos(a) * 112); c.fillStyle = GOLD; c.shadowColor = 'rgba(255,220,140,.9)'; c.shadowBlur = 26; c.beginPath(); c.arc(0, 8, 17, 0, 7); c.fill(); }
  c.restore();
}
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
const credit = c => M.source(c, CREDIT, 60, 1452, { size: 20 });

// ---------- hook design (shared by frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const u = M.seg(t, 0, HOOK, 'outCubic'), z = 1 + .1 * u;
  bg(c, t * 3, { mono: true, ring: .09 });
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  clock(c, CX, o.thumb ? 1230 : 1020, o.thumb ? 240 : 190, 10, 9, tickSec(t) + 34, { mono: true, crown: true, swing: Math.sin(t * Math.PI) * .035 });
  c.restore();
  const y0 = o.thumb ? 380 : 292;
  st(c, 'NOV 30, 1883', CX + (o.thumb ? 30 : 0), y0, { size: o.thumb ? 150 : 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX + (o.thumb ? 30 : 0) - 220, y0 + (o.thumb ? 176 : 160), 440, 4);
  M.kinetic(c, 'A town not even located yet?', t, CX + (o.thumb ? 30 : 0), y0 + (o.thumb ? 205 : 186), { t0: -.9, size: o.thumb ? 108 : 100, maxW: o.thumb ? 980 : 900, color: o.thumb ? GOLD : '#f4f4f4' });
}
const glow = (c, a) => { const g = c.createRadialGradient(CX, 900, 20, CX, 900, 900); g.addColorStop(0, `rgba(255,190,90,${a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.6, { thumb: true });
    M.text(c, 'TODAY IN CALGARY HISTORY', CX + 30, 318, { size: 40, weight: 800, align: 'center', color: '#fff', tracking: .14 });
    c.drawImage(window.LOGO, CX + 30 - 190, 1562, 64, 64); M.text(c, 'Calgary Insight', CX + 30 - 108, 1594, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): the old watch is already ticking and the date is already on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real masthead; the camera pushes onto the date line, then pans to NUMBER 14 as it is said (C1)
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const u = M.seg(t, -.25, .95, 'inOutCubic'), q = M.seg(t, 1.6, 2.4, 'inOutCubic');
      paper(c, 'masthead', { cx: CX + d[0] * 26, cy: 600 + d[1] * 18, w: M.lerp(980, 2250, u) * (1 + .04 * M.seg(t, 0, 4, 'linear')), fx: M.lerp(M.lerp(1070, 1112, u), 1795, q), fy: M.lerp(423, 478, u), rot: -.012 + .004 * d[2],
        hl: [[765, 510, 1462, 544, H_(t, .3, 1.4)], [1810, 510, 1980, 544, H_(t, 2.0, 2.9)]] });
      key(c, 'Calgary · 1883', t, 880, { t0: .5, size: 112, highlight: ['1883'] });
      const cp = M.seg(t, 2.3, 2.65, 'linear'); if (cp > 0) { const k = M.lerp(1.9, 1, M.ease.outBack(cp)); c.save(); c.translate(CX, 1110); c.scale(k, k); c.globalAlpha = Math.min(1, cp * 3);
        c.fillStyle = 'rgba(12,7,3,.82)'; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 9; c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 98, 0, 7); c.stroke();
        st(c, 'No.', 0, -52, { size: 48, color: CREAM, base: 'middle' }); st(c, '14', 0, 22, { size: 118, color: GOLD, base: 'middle' }); c.restore(); }
      credit(c); vfx(c, info);
  } },
  // 1 THE RAILWAY, THEN THE MILLIONAIRE: two lines of LARGE BUSINESS, then the WILL INVEST item slides in under them (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .6 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const u = M.seg(t, 2.95, 3.75, 'inOutCubic'), z = M.lerp(1, 1.07, M.seg(t, 0, D, 'linear'));
      paper(c, 'august', { cx: CX + d[0] * 22, cy: M.lerp(540, 372, u) + d[1] * 14, w: M.lerp(900, 600, u), zoom: M.lerp(z, 1, u), rot: -.012, alpha: M.lerp(1, .85, u),
        hl: [[1562, 1704, 1669, 1725, H_(t, .1, .7)], [1376, 1726, 1623, 1747, H_(t, .7, 2.8)]] });
      const fa = 1 - M.seg(t, 2.8, 3.1, 'linear');
      icon(c, 'rail', CX, 760, 110, M.seg(t, .3, .7, 'linear') * fa);
      key(c, 'The railway reached Calgary that August', t, 860, { t0: .15, size: 100, maxW: 860, highlight: ['august'], every: .12, alpha: fa });
      paper(c, 'invest', { cx: CX + d[0] * 34 + 560 * (1 - u), cy: 650 + d[1] * 22, w: 900, zoom: z, rot: .01 + .004 * d[2], alpha: u,
        hl: [[1378, 815, 1669, 836, H_(t, 3.46, 5.0)], [1380, 837, 1457, 858, H_(t, 5.0, 5.5)], [1452, 859, 1669, 880, H_(t, 5.6, 6.8)], [1378, 881, 1633, 902, H_(t, 6.8, 7.4)],
          [1640, 881, 1669, 902, H_(t, 7.9, 8.1)], [1380, 902, 1633, 924, H_(t, 8.1, 10.0)]] });
      const fb = 1 - M.seg(t, 7.5, 7.8, 'linear');
      pill(c, 'NEW BRUNSWICK MILLIONAIRE', CX, 960, M.seg(t, 3.7, 4.05, 'linear') * fb);
      pill(c, 'IS SAID TO BE PLANNING TO INVEST', CX, 1075, M.seg(t, 5.3, 5.65, 'linear') * fb, { size: 44, bg: GOLD });
      key(c, 'As soon as the town is located', t, 940, { t0: 7.9, size: 106, maxW: 860, highlight: ['located'], every: .14 });
      credit(c); vfx(c, info);
  } },
  // 2 THE BOW: the ice-bridge item, read phrase by phrase; light snow (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.1, M.seg(t, 0, D, 'inOutSine'));
      paper(c, 'bow', { cx: CX + d[0] * 30, cy: 540 + d[1] * 20, w: 900, zoom: z, rot: -.012 + .005 * d[2],
        hl: [[1802, 832, 1974, 853, H_(t, 1.06, 2.2)], [1680, 853, 1934, 875, H_(t, 2.2, 4.17)], [1942, 853, 1974, 875, H_(t, 4.63, 4.85)], [1680, 875, 1820, 897, H_(t, 4.85, 6.1)],
          [1836, 875, 1974, 897, H_(t, 6.66, 7.9)], [1680, 897, 1908, 919, H_(t, 7.9, 9.5)]] });
      const fa = 1 - M.seg(t, 6.3, 6.6, 'linear');
      icon(c, 'ice', CX, 800, 120, M.seg(t, 1.1, 1.5, 'linear') * fa);
      key(c, 'An ice bridge across the Bow', t, 900, { t0: 1.06, size: 104, maxW: 860, highlight: ['ice', 'bridge'], alpha: fa });
      pill(c, 'TEAMS NOW CROSS', CX, 1150, M.seg(t, 4.63, 5.0, 'linear') * fa);
      key(c, 'Not yet safe for heavy loads', t, 880, { t0: 6.66, size: 112, maxW: 860, highlight: ['not', 'yet', 'safe'], every: .14 });
      c.save(); c.globalAlpha = .8 * M.seg(t, 0, 1.5, 'linear'); M.weather(c, 'snow', info.t, W, 1500, { count: 300, speed: 1.3, wind: -16, seed: 8 }); c.restore();
      credit(c); vfx(c, info);
  } },
  // 3 SKATING RINK: the camera reads down the item; the plan arrives chip by chip and the lanterns light on "Chinese lanterns" (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .6 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const dn = M.seg(t, 4.7, 5.8, 'inOutCubic'), z = M.lerp(1.0, 1.06, M.seg(t, 0, D, 'linear'));
      glow(c, .2 * M.seg(t, 11.0, 12.2, 'linear'));
      paper(c, 'rink', { cx: CX + d[0] * 24, cy: 608 + d[1] * 16, w: 900, zoom: z, fy: M.lerp(2322, 2410, dn), win: [36, 308, 948, 600],
        hl: [[1222, 2315, 1356, 2336, H_(t, .3, 1.2)], [1062, 2337, 1356, 2358, H_(t, 1.2, 2.3)], [1062, 2359, 1356, 2380, H_(t, 2.3, 3.5)], [1064, 2381, 1273, 2402, H_(t, 3.5, 4.9)],
          [1064, 2402, 1191, 2423, H_(t, 5.45, 7.4)], [1064, 2424, 1239, 2445, H_(t, 7.67, 8.45)], [1247, 2424, 1355, 2445, H_(t, 8.91, 9.4)], [1064, 2446, 1195, 2467, H_(t, 9.4, 10.3)],
          [1216, 2446, 1355, 2467, H_(t, 10.5, 11.2)], [1064, 2468, 1261, 2489, H_(t, 11.2, 12.6)]] });
      const fa = 1 - M.seg(t, 4.9, 5.2, 'linear');
      icon(c, 'skate', 165, 1050, 100, M.seg(t, 2.6, 3.0, 'linear') * fa);
      key(c, 'A skating rink on the Elbow', t, 945, { x: CX + 100, t0: 2.6, size: 96, maxW: 640, highlight: ['elbow'], alpha: fa });
      pill(c, '140 FEET SQUARE', CX, 935, M.seg(t, 5.45, 5.8, 'linear'), { size: 62 });
      pill(c, 'TO BE FLOODED', 262, 1045, M.seg(t, 7.67, 8.0, 'linear'), { size: 48 }); pill(c, 'EVERGREENS', 716, 1045, M.seg(t, 9.3, 9.65, 'linear'), { size: 48 });
      pill(c, 'CHINESE LANTERNS', CX, 1150, M.seg(t, 11.2, 11.55, 'linear'), { bg: GOLD });
      const lp = M.seg(t, 11.3, 11.7, 'linear'), gl = M.seg(t, 11.5, 12.3, 'linear') * (.85 + .15 * Math.sin(info.t * 5));
      icon(c, 'lantern', 118 + 6 * Math.sin(info.t * 1.7), 1190, 62, lp, { glow: gl }); icon(c, 'lantern', 902 + 6 * Math.sin(info.t * 1.7 + 1), 1190, 62, lp, { glow: gl });
      credit(c); vfx(c, info);
  } },
  // 4 CURLIANA: the Herald's own suggestion, highlighted on the item (C6)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.05, M.seg(t, 0, D, 'linear'));
      paper(c, 'curl', { cx: CX + d[0] * 28, cy: 612 + d[1] * 18, w: 860, zoom: z, rot: .01 + .004 * d[2],
        hl: [[1395, 1003, 1483, 1024, H_(t, .1, 1.4)], [1500, 1091, 1669, 1112, H_(t, 1.9, 3.1)], [1380, 1113, 1427, 1134, H_(t, 3.1, 3.6)], [1445, 1113, 1669, 1134, H_(t, 4.26, 5.4)],
          [1378, 1134, 1669, 1156, H_(t, 5.4, 6.5)], [1380, 1156, 1635, 1178, H_(t, 6.5, 7.5)]] });
      const sl = M.seg(t, 1.9, 3.4, 'outCubic');
      icon(c, 'stone', M.lerp(60, 185, sl), 1050, 95, M.seg(t, 1.9, 2.3, 'linear'));
      key(c, 'A curling club?', t, 945, { x: CX + 110, t0: 1.9, size: 112, maxW: 600, highlight: ['curling'], every: .14 });
      pill(c, 'A PORTION OF THE RIVER', CX, 1190, M.seg(t, 6.5, 6.85, 'linear'), { size: 44 });
      credit(c); vfx(c, info);
  } },
  // 5 THE TRAINS: the watch from the hook returns and runs from seven to nine as the printed times are read (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'flash', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.08, M.seg(t, 0, D, 'linear'));
      paper(c, 'trains', { cx: CX + d[0] * 30, cy: 500 + d[1] * 20, w: 880, zoom: z, rot: -.01 + .004 * d[2],
        hl: [[1698, 1040, 1813, 1061, H_(t, .2, 1.6)], [1828, 1040, 1974, 1061, H_(t, 2.8, 3.5)], [1680, 1062, 1974, 1083, H_(t, 3.5, 5.2)], [1680, 1084, 1812, 1105, H_(t, 5.2, 5.98)],
          [1814, 1084, 1974, 1105, H_(t, 6.42, 8.6)], [1680, 1106, 1723, 1127, H_(t, 8.6, 9.1)], [1726, 1106, 1943, 1127, H_(t, 9.65, 12.3)]] });
      const fa = 1 - M.seg(t, 5.9, 6.2, 'linear');
      icon(c, 'train', 160 + 30 * M.seg(t, .4, 5.9, 'outCubic'), 890, 90, M.seg(t, .4, .8, 'linear') * fa);
      key(c, 'The train made better time', t, 790, { x: CX + 120, t0: 2.36, size: 100, maxW: 600, highlight: ['better'], alpha: fa });
      const run = M.seg(t, 6.6, 8.8, 'inOutCubic'), ca = M.seg(t, 6.2, 6.7, 'linear');
      if (ca > 0) { c.save(); c.globalAlpha = ca; clock(c, CX, 1000, 150 * M.lerp(.8, 1, M.ease.outBack(ca)), 7 + 2 * run, (run * 120) % 60, null, { second: false }); c.restore();
        M.text(c, 'THIS WEEK: 7 TO 9 P.M.', CX, 745, { size: 60, weight: 800, align: 'center', color: GOLD, alpha: ca });
        M.text(c, 'USUALLY 3 OR 4 A.M.', CX, 1196, { size: 52, weight: 800, align: 'center', color: CREAM, alpha: .8 * M.seg(t, 9.65, 10.1, 'linear') }); }
      credit(c); vfx(c, info);
  } },
  // 6 FRESH OYSTERS: one printed line, pushed in on (C8)
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[6].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); glow(c, .16);
      const z = M.lerp(1, 1.12, M.seg(t, 0, D, 'inOutSine'));
      paper(c, 'oyster', { cx: CX + d[0] * 30, cy: 520 + d[1] * 20, w: 880, zoom: z, rot: -.014 + .005 * d[2],
        hl: [[1513, 573, 1653, 598, H_(t, .5, 1.9)], [1396, 573, 1511, 598, H_(t, 2.66, 3.5)]] });
      pill(c, "AT KING'S & CO'S", CX, 690, M.seg(t, .5, .85, 'linear'));
      icon(c, 'oyster', CX, 900, 120, M.seg(t, 2.6, 3.0, 'linear'));
      key(c, 'Fresh oysters', t, 1010, { t0: 2.66, size: 128, maxW: 880, highlight: ['oysters'], every: .2 });
      credit(c); vfx(c, info);
  } },
  // 7 THE CLOSING QUESTION (no end card: the film is under two minutes)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[7].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10, ring: .09 });
      c.save(); c.globalAlpha = .5 * M.seg(t, 0, .6, 'linear'); clock(c, CX, 1560, 210, 10, 9, tickSec(info.t) + 34, { swing: 0 }); c.restore();
      M.closer(c, 'Which would you try first: the ice bridge, or the rink on the Elbow?', M.seg(t, -.3, D + 1.6, 'linear'), W, H, { highlight: ['ice', 'bridge,', 'rink'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 8;
  if (t > 3.45 && !closing) { const a = M.seg(t, 3.45, 3.9, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    M.text(c, 'TODAY IN CALGARY HISTORY', CX, 232, { size: 30, weight: 800, align: 'center', color: GOLD, tracking: .16, alpha: a * (pp > 0 && pp < 1 ? 0 : 1) });
    M.followPill(c, pp, W, H); }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (every cue is tied to a visual event); the music-box bed, crackle and projector hum are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'tick', gain: -3 }, { t: 1.00, sfx: 'tick', gain: -3 }, { t: 2.00, sfx: 'tick', gain: -3 }, { t: 3.00, sfx: 'tick', gain: -4 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + 2.3, sfx: 'pop', gain: -11 },
  { t: T(1) + .3, sfx: 'pop', gain: -14 }, { t: T(1) + 2.95, sfx: 'whoosh', gain: -17 }, { t: T(1) + 3.7, sfx: 'pop', gain: -13 }, { t: T(1) + 5.3, sfx: 'pop', gain: -13 }, { t: T(1) + 7.9, sfx: 'thud', gain: -12 },
  { t: T(2) + .1, sfx: 'wind', dur: 8.5, gain: -23 }, { t: T(2) + 1.1, sfx: 'pop', gain: -13 }, { t: T(2) + 4.63, sfx: 'pop', gain: -13 }, { t: T(2) + 6.66, sfx: 'thud', gain: -11 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + 2.6, sfx: 'pop', gain: -13 }, { t: T(3) + 5.45, sfx: 'thud', gain: -12 }, { t: T(3) + 7.67, sfx: 'pop', gain: -13 }, { t: T(3) + 9.3, sfx: 'pop', gain: -13 },
  { t: T(3) + 11.2, sfx: 'ping', gain: -14 }, { t: T(3) + 11.4, sfx: 'swell', gain: -17 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + 1.9, sfx: 'whoosh', gain: -15 }, { t: T(4) + 2.0, sfx: 'pop', gain: -13 }, { t: T(4) + 6.5, sfx: 'pop', gain: -13 },
  { t: T(5) - .05, sfx: 'shutter', gain: -11 }, { t: T(5) + .4, sfx: 'click', gain: -10 }, { t: T(5) + 2.4, sfx: 'pop', gain: -13 }, { t: T(5) + 6.2, sfx: 'tick', gain: -6 }, { t: T(5) + 6.6, sfx: 'ticks', dur: 2.2, gain: -9 },
  { t: T(5) + 8.8, sfx: 'ping', gain: -14 }, { t: T(5) + 9.65, sfx: 'pop', gain: -14 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .5, sfx: 'pop', gain: -13 }, { t: T(6) + 2.66, sfx: 'stamp', gain: -9 },
  { t: T(7) + .05, sfx: 'swell', gain: -15 }, { t: T(7) + 1.0, sfx: 'tick', gain: -8 }, { t: T(7) + 2.0, sfx: 'tick', gain: -8 }, { t: T(7) + 3.0, sfx: 'tick', gain: -8 }, { t: T(7) + 4.0, sfx: 'tick', gain: -8 }, { t: T(7) + 5.0, sfx: 'tick', gain: -9 },
];
