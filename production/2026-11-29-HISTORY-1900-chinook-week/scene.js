/* Calgary Insight · TODAY IN CALGARY HISTORY, episode 1: Nov 29, 1900 ("Skates… then straw hats?").
 * Lead identity: Storyteller (archival scans in 2.5D, slow pushes, film finish). Borrowed: Civic document highlight
 * (the exact printed words are highlighted on the real scan as they are read), Explainer kinetic key lines and chips.
 * Every word on screen comes from the audited claims table in package.json (C1-C7); the scans are cut by prep_assets.py
 * to the narrated items only (front page: masthead strip only).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 4
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [7.383, 5.227, 8.536, 6.253, 3.797, 8.343, 9.965, 3.093, 13.015, 8.209];
// captions: the audited narration word for word, shown one sentence (or clause) at a time; times are seconds into the line
const SEG = [
  [[0, 'November twenty-ninth, nineteen hundred.'], [3.1, 'The Weekly Herald hits the streets of Calgary, for five cents.']],
  [[0, 'Inside, its local news tells the story of one very Calgary week.']],
  [[0, "Thursday's news opens with a warning."], [2.87, 'Get out your skates.'], [4.68, 'No doubt whatever now as to the presence of winter.']],
  [[0, "Then, Saturday's news."], [1.73, 'Chinook weather at last.'], [3.78, 'Now our coal bills will be lighter.']],
  [[0, 'Straw hats and parasols may now be brought out again.']],
  [[0, 'The Fire Brigade Hockey Club met at the Fire Hall to get ready for the season,'], [4.78, 'and kept its old colours.'], [6.89, 'Black and white.']],
  [[0, 'A well known druggist lost a bunch of keys.'], [3.1, "At nine o'clock he asked the Herald to advertise for them."], [7.32, 'By ten, they were back with their owner.']],
  [[0, "There's nothing like advertising, the paper said."]],
  [[0, 'And settler families kept coming through,'], [2.56, 'from Kansas, Minnesota and the Dakotas,'], [5.95, 'most of them bound further north.'], [8.47, 'One family from Dakota came to settle in the Calgary district.']],
  [[0, 'Winter, then a chinook, in the same week.'], [3.2, 'Sounds familiar?'], [5.0, '']],   // the closing question is the closing frame itself
];
const S = M.script(DUR.map((d, i) => ({ text: SEG[i].map(s => s[1]).join(' '), dur: d })), { lead: .3, gap: .45, tail: 1.15 });
const sc = S.scenes, HOOK = 3.25;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Weekly Herald, Nov 29, 1900 · Peel's Prairie Provinces, U of A Library";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6';
// scan boxes (page pixels) of the only crops that are ever drawn: see prep_assets.py
const BOX = { masthead: [130, 40, 2160, 336], A: [68, 168, 348, 252], B: [354, 164, 634, 233], C: [354, 296, 634, 327], D: [354, 329, 634, 491],
  G: [354, 625, 634, 698], E: [66, 840, 348, 945], F: [634, 858, 922, 1120], headA: [68, 168, 348, 194], headB: [354, 164, 634, 192] };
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
function icon(c, kind, x, y, s, p) {
  if (p <= 0) return; const k = s / 100 * M.lerp(.5, 1, M.ease.outBack(Math.min(1, p)));
  c.save(); c.translate(x, y); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3); c.strokeStyle = CREAM; c.fillStyle = CREAM; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14;
  const L = (...a) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); };
  if (kind === 'skate') { c.beginPath(); c.moveTo(-62, -78); c.lineTo(-18, -78); c.lineTo(-10, -18); c.quadraticCurveTo(40, -10, 70, 8); c.quadraticCurveTo(88, 22, 84, 40); c.lineTo(-66, 40); c.closePath(); c.stroke();
    L(-44, 40, -44, 66); L(52, 40, 52, 66); c.beginPath(); c.moveTo(-78, 66); c.lineTo(92, 66); c.quadraticCurveTo(112, 62, 114, 42); c.stroke(); L(-34, -52, -14, -52); L(-30, -34, -10, -34); }
  if (kind === 'arch') { c.save(); c.globalAlpha *= .55; c.lineWidth = 30; c.beginPath(); c.arc(0, 90, 170, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); c.restore();
    c.fillStyle = GOLD; c.strokeStyle = GOLD; c.beginPath(); c.arc(0, 40, 40, 0, 7); c.fill(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; L(Math.cos(a) * 56, 40 + Math.sin(a) * 56, Math.cos(a) * 76, 40 + Math.sin(a) * 76); } }
  if (kind === 'hat') { c.beginPath(); c.ellipse(0, 34, 104, 22, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-54, 30); c.lineTo(-48, -34); c.quadraticCurveTo(0, -52, 48, -34); c.lineTo(54, 30); c.stroke(); c.save(); c.strokeStyle = GOLD; L(-51, 6, 51, 6); c.restore(); }
  if (kind === 'parasol') { c.beginPath(); c.moveTo(-96, 0); c.quadraticCurveTo(0, -130, 96, 0); c.stroke(); c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(-96 + i * 48, 0); c.quadraticCurveTo(-72 + i * 48, -22, -48 + i * 48, 0); } c.stroke(); L(0, -70, 0, 84); c.beginPath(); c.arc(-14, 84, 14, 0, Math.PI); c.stroke(); L(0, -66, 0, -84); }
  if (kind === 'keys') { c.beginPath(); c.arc(0, -46, 30, 0, 7); c.stroke(); [-.5, 0, .5].forEach(a => { c.save(); c.translate(0, -16); c.rotate(a); L(0, 0, 0, 96); L(0, 96, 22, 96); L(0, 76, 16, 76); c.beginPath(); c.arc(0, 10, 12, 0, 7); c.stroke(); c.restore(); }); }
  if (kind === 'sticks') { L(-70, -80, 40, 60); L(40, 60, 84, 52); L(70, -80, -40, 60); L(-40, 60, -84, 52); c.beginPath(); c.ellipse(0, 84, 22, 8, 0, 0, 7); c.fill(); }
  if (kind === 'north') { L(0, 80, 0, -70); c.beginPath(); c.moveTo(-40, -30); c.lineTo(0, -84); c.lineTo(40, -30); c.stroke(); }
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
  st(c, 'NOV 29, 1900', CX + (o.thumb ? 30 : 0), y0, { size: o.thumb ? 150 : 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX + (o.thumb ? 30 : 0) - 220, y0 + (o.thumb ? 176 : 160), 440, 4);
  M.kinetic(c, 'Skates… then straw hats?', t, CX + (o.thumb ? 30 : 0), y0 + (o.thumb ? 205 : 186), { t0: -.6, size: o.thumb ? 112 : 100, maxW: 900, color: o.thumb ? GOLD : '#f4f4f4' });
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true });
    M.text(c, 'TODAY IN CALGARY HISTORY', CX + 30, 318, { size: 40, weight: 800, align: 'center', color: '#fff', tracking: .14 });
    c.drawImage(window.LOGO, CX + 30 - 190, 1562, 64, 64); M.text(c, 'Calgary Insight', CX + 30 - 108, 1594, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): the old watch is already ticking and the date is already on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real masthead, camera pans to FIVE CENTS as it is said (C1)
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const q = M.seg(t, 2.7, 3.5, 'inOutCubic'), z = M.lerp(1, 1.75, q) * (1 + .05 * M.seg(t, -.3, 5, 'linear'));
      paper(c, 'masthead', { cx: CX + d[0] * 26, cy: 620 + d[1] * 18 - 70 * q, w: 1530, zoom: z, fx: M.lerp(1143, 1940, q), fy: M.lerp(190, 172, q), rot: -.012 + .004 * d[2],
        hl: [[745, 289, 1495, 324, H_(t, .15, 1.3)], [1822, 140, 2092, 190, H_(t, 3.1, 3.75)]] });
      key(c, 'Calgary · 1900', t, 900, { t0: .5, size: 112, highlight: ['1900'] });
      const cp = M.seg(t, 3.2, 3.55, 'linear'); if (cp > 0) { const k = M.lerp(1.9, 1, M.ease.outBack(cp)); c.save(); c.translate(CX, 1090); c.scale(k, k); c.globalAlpha = Math.min(1, cp * 3);
        c.fillStyle = 'rgba(12,7,3,.82)'; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 9; c.stroke(); c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 98, 0, 7); c.stroke(); st(c, '5¢', 0, 4, { size: 130, color: GOLD, base: 'middle' }); c.restore(); }
      credit(c); vfx(c, info);
  } },
  // 1 INSIDE: the masthead lifts away, the two real column headings open side by side
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const u = M.seg(t, 0, 1.1, 'inOutCubic'), z = 1 + .06 * M.seg(t, 0, sc[1].sceneDur, 'linear');
      paper(c, 'masthead', { cx: CX + d[0] * 20, cy: M.lerp(560, 400, u) + d[1] * 14, w: M.lerp(1530, 900, u), zoom: z, rot: -.012 });
      const a = M.seg(t, .9, 1.5, 'outCubic'), b = M.seg(t, 1.3, 1.9, 'outCubic');
      paper(c, 'headA', { cx: CX - 232 + d[0] * 34 - 300 * (1 - a), cy: 640 + d[1] * 22, w: 440, zoom: z, rot: -.03, alpha: a, hl: [[108, 175, 310, 189, H_(t, 1.7, 2.4)]] });
      paper(c, 'headB', { cx: CX + 232 + d[0] * 34 + 300 * (1 - b), cy: 655 + d[1] * 22, w: 440, zoom: z, rot: .025, alpha: b, hl: [[396, 172, 596, 187, H_(t, 2.1, 2.8)]] });
      key(c, 'One very Calgary week', t, 830, { t0: 3.55, size: 124, highlight: ['calgary'] });
      credit(c); vfx(c, info);
  } },
  // 2 THURSDAY: "Get out your skates." Snow starts falling over the clipping (C2)
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .6 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.12, M.seg(t, 0, D, 'inOutSine')), fy = M.lerp(196, 224, M.seg(t, 2.4, 4.2));
      paper(c, 'A', { cx: CX + d[0] * 30, cy: 540 + d[1] * 20, w: 880, zoom: z, fy, rot: -.012 + .005 * d[2],
        hl: [[108, 175, 310, 189, H_(t, .05, 1.0)], [84, 205, 234, 219, H_(t, 3.12, 4.3)], [84, 221, 346, 236, H_(t, 4.99, 6.95)], [72, 237, 214, 251, H_(t, 6.95, 8.2)]] });
      icon(c, 'skate', 175, 900, 105, M.seg(t, 3.2, 3.6, 'linear'));
      key(c, 'Get out your skates', t, 790, { x: CX + 110, t0: 3.12, size: 112, maxW: 600, every: .12, highlight: ['skates'] });
      c.save(); c.globalAlpha = M.seg(t, .3, 3.2, 'linear'); M.weather(c, 'snow', info.t, W, 1500, { count: 420, speed: 1.5, wind: -20, seed: 5 }); c.restore();
      credit(c); vfx(c, info);
  } },
  // 3 SATURDAY: "Chinook weather at last." The snow thins out and the chinook sun comes up (C3)
  { dur: sc[3].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const warm = M.seg(t, 1.6, 3.6); const g = c.createRadialGradient(CX, 900, 20, CX, 900, 900); g.addColorStop(0, `rgba(255,190,90,${.22 * warm})`); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const z = M.lerp(1, 1.1, M.seg(t, 0, D + 4, 'inOutSine'));
      paper(c, 'B', { cx: CX + d[0] * 30, cy: 520 + d[1] * 20, w: 880, zoom: z, rot: .012 + .005 * d[2],
        hl: [[396, 172, 596, 187, H_(t, .35, 1.45)], [366, 203, 550, 217, H_(t, 1.95, 3.4)], [366, 218, 614, 233, H_(t, 4.13, 6.1)]] });
      icon(c, 'arch', CX, 800, 120, M.seg(t, 2.0, 2.5, 'linear'));
      key(c, 'Chinook weather at last', t, 930, { t0: 1.95, size: 112, maxW: 880, highlight: ['chinook'] });
      c.save(); c.globalAlpha = 1 - M.seg(t, .4, 2.6, 'linear'); M.weather(c, 'snow', info.t, W, 1500, { count: 420, speed: 1.5, wind: -20, seed: 5 }); c.restore();
      credit(c); vfx(c, info);
  } },
  // 4 STRAW HATS: the Saturday clipping stays (same column), the next printed line slides in under it (C4)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const g = c.createRadialGradient(CX, 900, 20, CX, 900, 900); g.addColorStop(0, 'rgba(255,190,90,.22)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const u = M.seg(t, -.3, .5, 'outCubic'), z = M.lerp(1, 1.08, M.seg(t, 0, D, 'linear'));
      paper(c, 'B', { cx: CX + d[0] * 22, cy: M.lerp(520, 400, u) + d[1] * 14, w: M.lerp(960, 640, u), rot: .012, alpha: M.lerp(1, .8, u), hl: [[396, 172, 596, 187, 1], [366, 203, 550, 217, 1], [366, 218, 614, 233, 1]] });
      paper(c, 'C', { cx: CX + d[0] * 34 + 500 * (1 - u), cy: 610 + d[1] * 22, w: 900, zoom: z, rot: -.014, alpha: u, hl: [[366, 298, 630, 312, H_(t, .05, 2.0)], [354, 313, 514, 327, H_(t, 2.2, 3.6)]] });
      icon(c, 'hat', 250, 800, 110, M.seg(t, .25, .65, 'linear')); icon(c, 'parasol', 770, 790, 100, M.seg(t, 1.0, 1.4, 'linear'));
      key(c, 'Straw hats and parasols', t, 900, { t0: .05, size: 112, maxW: 800, highlight: ['straw', 'hats', 'parasols'] });
      credit(c); vfx(c, info);
  } },
  // 5 FIRE BRIGADE HOCKEY CLUB: the camera reads down the item; on "Black and white." the film itself drops to black and white (C5)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const dn = M.seg(t, 4.3, 5.4, 'inOutCubic'), z = M.lerp(1.0, 1.1, M.seg(t, 0, D, 'linear'));
      paper(c, 'F', { cx: CX + d[0] * 24, cy: 600 + d[1] * 16, w: 900, zoom: z, fy: M.lerp(941, 1037, dn), win: [36, 308, 948, 600],
        hl: [[650, 863, 902, 878, H_(t, 0, 1.5)], [650, 880, 914, 894, H_(t, 1.5, 2.3)], [640, 895, 914, 909, H_(t, 2.3, 3.4)], [640, 909, 840, 923, H_(t, 3.4, 4.4)],
          [690, 1091, 914, 1105, H_(t, 4.97, 6.2)], [640, 1106, 756, 1120, H_(t, 6.2, 6.66)], [756, 1106, 890, 1120, H_(t, 7.12, 8.0)]] });
      icon(c, 'sticks', 165, 1050, 95, M.seg(t, .3, .7, 'linear') * (1 - M.seg(t, 6.7, 7.0, 'linear')));
      key(c, 'Fire Brigade Hockey Club', t, 960, { x: CX + 90, t0: .1, size: 92, maxW: 640, highlight: ['hockey'], alpha: 1 - M.seg(t, 6.7, 7.0, 'linear') });
      const bw = M.seg(t, 7.1, 7.5, 'linear'); if (bw > 0) { const k = M.lerp(1.5, 1, M.ease.outBack(bw)); c.save(); c.translate(CX, 1065); c.scale(k, k); c.globalAlpha = Math.min(1, bw * 3);
        M.rr(c, -420, -80, 400, 160, 18); c.fillStyle = '#0a0a0a'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke(); M.rr(c, 20, -80, 400, 160, 18); c.fillStyle = '#fafafa'; c.fill(); c.stroke();
        M.text(c, 'BLACK', -220, 0, { size: 110, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false }); M.text(c, 'WHITE', 220, 0, { size: 110, weight: 800, align: 'center', base: 'middle', color: '#0a0a0a', shadow: false }); c.restore(); }
      credit(c); vfx(c, info, { mono: M.seg(t, 7.05, 7.4, 'linear') * (1 - M.seg(t, D - .35, D - .05, 'linear')) });
  } },
  // 6 THE DRUGGIST'S KEYS: the watch from the hook returns and runs from nine to ten as the words are read (C6)
  { dur: sc[6].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[6].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.1, M.seg(t, 0, D, 'linear'));
      paper(c, 'E', { cx: CX + d[0] * 30, cy: 500 + d[1] * 20, w: 880, zoom: z, rot: -.01 + .004 * d[2],
        hl: [[84, 845, 342, 859, H_(t, 0, 1.9)], [70, 860, 128, 873, H_(t, 1.9, 2.6)], [306, 860, 344, 873, H_(t, 3.35, 3.8)], [66, 875, 342, 888, H_(t, 3.8, 5.9)], [66, 889, 184, 903, H_(t, 5.9, 7.0)],
          [220, 889, 310, 903, H_(t, 7.6, 8.3)], [310, 889, 342, 903, H_(t, 8.3, 8.5)], [68, 904, 342, 917, H_(t, 8.5, 9.4)], [66, 918, 114, 931, H_(t, 9.4, 9.75)]] });
      const run = M.seg(t, 7.0, 8.1, 'inOutCubic'), ca = M.seg(t, 2.9, 3.4, 'linear');
      icon(c, 'keys', CX, 960, 150, M.seg(t, .5, .9, 'linear') * (1 - M.seg(t, 2.8, 3.1, 'linear')));
      if (ca > 0) { c.save(); c.globalAlpha = ca; clock(c, CX, 1020, 150 * M.lerp(.8, 1, M.ease.outBack(ca)), 9 + run, run * 60 % 60, null, { second: false }); c.restore();
        M.text(c, "9 O'CLOCK", 270, 760, { size: 56, weight: 800, align: 'center', color: run < .5 ? GOLD : CREAM, alpha: ca * (run < .5 ? 1 : .55) });
        M.text(c, "10 O'CLOCK", 750, 760, { size: 56, weight: 800, align: 'center', color: run >= 1 ? GOLD : CREAM, alpha: ca * (run >= 1 ? 1 : .4) });
        icon(c, 'keys', 820, 1020, 90, M.seg(t, 8.2, 8.6, 'linear')); }
      credit(c); vfx(c, info);
  } },
  // 7 "There's nothing like advertising": the same clipping, the camera pushes onto the last printed sentence (C6)
  { dur: sc[7].sceneDur, trans: { kind: 'flash', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[7].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const u = M.seg(t, -.2, .7, 'inOutCubic'), z = M.lerp(1.1, 1.2, u) * (1 + .04 * M.seg(t, 0, D, 'linear'));
      paper(c, 'E', { cx: CX + d[0] * 30, cy: M.lerp(500, 640, u) + d[1] * 20, w: 880, zoom: z, fx: 207, fy: M.lerp(892, 920, u), rot: -.01,
        hl: [[84, 845, 342, 859, 1], [70, 860, 128, 873, 1], [306, 860, 344, 873, 1], [66, 875, 342, 888, 1], [66, 889, 184, 903, 1], [220, 889, 342, 903, 1], [68, 904, 342, 917, 1], [66, 918, 114, 931, 1],
          [134, 918, 342, 931, H_(t, .02, 1.5)], [68, 932, 106, 945, H_(t, 1.5, 1.85)]] });
      key(c, "“There's nothing like advertising”", t, 830, { t0: .05, size: 112, maxW: 900, highlight: ['advertising'], every: .14 });
      credit(c); vfx(c, info);
  } },
  // 8 THE SETTLERS: the arrivals column; the place names are highlighted as they are said, then the one family that stayed (C7)
  { dur: sc[8].sceneDur, trans: { kind: 'dissolve', dur: .6 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[8].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const out = M.seg(t, 8.1, 8.8, 'inOutCubic'), z = M.lerp(1, 1.08, M.seg(t, 0, 8.5, 'linear'));
      paper(c, 'D', { cx: CX + d[0] * 28, cy: 560 - 700 * out + d[1] * 18, w: 800, zoom: z, rot: .008, alpha: 1 - out,
        hl: [[356, 404, 412, 418, H_(t, 2.75, 3.4)], [456, 345, 532, 359, H_(t, 4.0, 4.7)], [420, 461, 524, 475, H_(t, 4.9, 5.7)],
          [354, 360, 506, 374, H_(t, 6.19, 7.1)], [518, 404, 634, 418, H_(t, 7.1, 7.5)], [356, 419, 414, 432, H_(t, 7.5, 7.75)], [354, 476, 512, 490, H_(t, 7.75, 8.2)]] });
      c.save(); c.globalAlpha = 1 - out;
      pill(c, 'KANSAS', 200, 880, M.seg(t, 2.75, 3.1, 'linear')); pill(c, 'MINNESOTA', 590, 880, M.seg(t, 4.0, 4.35, 'linear')); pill(c, 'THE DAKOTAS', 330, 990, M.seg(t, 4.9, 5.25, 'linear'));
      icon(c, 'north', 760, 1050 - 30 * M.seg(t, 6.3, 8, 'outCubic'), 80, M.seg(t, 6.19, 6.6, 'linear'));
      M.text(c, 'BOUND NORTH', 430, 1110, { size: 64, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 6.3, 6.7, 'linear') });
      c.restore();
      const inn = M.seg(t, 8.4, 9.1, 'outCubic');
      paper(c, 'G', { cx: CX + d[0] * 30, cy: 500 + 500 * (1 - inn) + d[1] * 20, w: 860, zoom: M.lerp(1, 1.1, M.seg(t, 8.4, D, 'linear')), rot: -.01, alpha: inn,
        hl: [[508, 667, 562, 681, H_(t, 9.3, 10.2)], [566, 667, 634, 681, H_(t, 10.83, 11.5)], [354, 682, 522, 697, H_(t, 11.5, 12.8)]] });
      key(c, 'To settle in the Calgary district', t, 760, { t0: 10.83, size: 112, maxW: 800, highlight: ['calgary'], every: .16 });
      credit(c); vfx(c, info);
  } },
  // 9 THE SAME WEEK, then the closing question (no end card: the film is under two minutes)
  { dur: sc[9].sceneDur, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[9].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10, ring: .09 });
      const a = 1 - M.seg(t, 4.75, 5.15, 'linear');
      if (a > 0) { c.save(); c.globalAlpha = a;
        const pa = M.seg(t, -.2, .5, 'outCubic'), pb = M.seg(t, .7, 1.4, 'outCubic');
        paper(c, 'A', { cx: CX - 236 + d[0] * 30, cy: 430 + d[1] * 20 + 80 * (1 - pa), w: 452, rot: -.03, alpha: pa, hl: [[84, 205, 234, 219, 1], [84, 221, 346, 236, 1], [72, 237, 214, 251, 1]] });
        paper(c, 'B', { cx: CX + 236 + d[0] * 30, cy: 440 + d[1] * 20 + 80 * (1 - pb), w: 452, rot: .028, alpha: pb, hl: [[366, 203, 550, 217, 1], [366, 218, 614, 233, 1]] });
        icon(c, 'skate', CX - 236, 640, 80, M.seg(t, 0, .4, 'linear')); icon(c, 'arch', CX + 236, 610, 85, M.seg(t, .95, 1.35, 'linear'));
        pill(c, 'THE SAME WEEK', CX, 745, M.seg(t, 1.9, 2.3, 'linear'), { size: 56 });
        key(c, 'Sounds familiar?', t, 900, { t0: 3.4, size: 128, highlight: ['familiar'], alpha: a });
        c.save(); c.beginPath(); c.rect(0, 0, CX, 1500); c.clip(); c.globalAlpha = a * (1 - M.seg(t, 1.0, 2.4, 'linear')) * .9; M.weather(c, 'snow', info.t, W, 1500, { count: 380, speed: 1.5, wind: -20, seed: 5 }); c.restore();
        c.restore(); }
      if (t > 5.05) { c.save(); c.globalAlpha = .5 * M.seg(t, 5.05, 5.6, 'linear'); clock(c, CX, 1560, 210, 10, 9, tickSec(info.t) + 34, { swing: 0 }); c.restore();
        M.closer(c, 'Would you have moved here in 1900?', M.seg(t, 5.05, D + 1.6, 'linear'), W, H, { highlight: ['1900'] }); }
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 10 && t > sc[9].sceneStart + 4.9;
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
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 },
  { t: T(0) + 6.1 + .0, sfx: 'pop', gain: -11 },
  { t: T(1) + .9, sfx: 'whoosh', gain: -17 }, { t: T(1) + 3.55, sfx: 'thud', gain: -12 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + .3, sfx: 'wind', dur: 7.5, gain: -22 }, { t: T(2) + 3.2, sfx: 'pop', gain: -13 },
  { t: T(3) + 1.9, sfx: 'swell', gain: -16 }, { t: T(3) + 2.0, sfx: 'pop', gain: -13 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .25, sfx: 'pop', gain: -13 }, { t: T(4) + 1.0, sfx: 'pop', gain: -13 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + 7.1, sfx: 'shutter', gain: -10 }, { t: T(5) + 7.12, sfx: 'thud', gain: -10 },
  { t: T(6) + .5, sfx: 'click', gain: -10 }, { t: T(6) + 3.35, sfx: 'tick', gain: -6 }, { t: T(6) + 7.0, sfx: 'ticks', dur: 1.1, gain: -9 }, { t: T(6) + 8.2, sfx: 'ping', gain: -14 },
  { t: T(7) - .05, sfx: 'shutter', gain: -11 }, { t: T(7) + .1, sfx: 'stamp', gain: -9 },
  { t: T(8) - .2, sfx: 'whoosh', gain: -17 }, { t: T(8) + 2.75, sfx: 'pop', gain: -13 }, { t: T(8) + 4.0, sfx: 'pop', gain: -13 }, { t: T(8) + 4.9, sfx: 'pop', gain: -13 },
  { t: T(8) + 8.2, sfx: 'whoosh', gain: -16 }, { t: T(8) + 10.83, sfx: 'thud', gain: -12 },
  { t: T(9) + 1.9, sfx: 'pop', gain: -13 }, { t: T(9) + 3.4, sfx: 'thud', gain: -11 }, { t: T(9) + 5.05, sfx: 'swell', gain: -15 },
  { t: T(9) + 6.0, sfx: 'tick', gain: -8 }, { t: T(9) + 7.0, sfx: 'tick', gain: -8 }, { t: T(9) + 8.0, sfx: 'tick', gain: -8 }, { t: T(9) + 9.0, sfx: 'tick', gain: -9 },
];
