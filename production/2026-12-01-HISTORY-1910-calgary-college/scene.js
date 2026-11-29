/* Calgary Insight · TODAY IN CALGARY HISTORY, episode 3: Dec 1, 1910 ("Calgary's lost college name?").
 * Same series look as episode 1. Lead identity: Storyteller (archival scans in 2.5D, slow pushes, film finish). Borrowed: Civic
 * document highlight (the exact printed words are highlighted on the real scan as they are read), Explainer kinetic key lines,
 * chips and a drawn timeline. Every word on screen comes from the audited claims table in package.json; the scan is cut by
 * prep_assets.py to the masthead strip and the one article "The Calgary College" only. The two follow-up lines (charter, name,
 * 1911, today) have no scan: they are sepia typeset cards with a source line, no logos or brand marks.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 4
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [7.361, 5.973, 10.603, 8.045, 9.772, 2.859, 10.583, 5.292, 3.669];   // /home/claude/vo3/durs.json
// captions: the audited narration word for word, shown one sentence (or clause) at a time; times are seconds into the line
const SEG = [
  [[0, 'December first, nineteen ten.'], [2.7, 'A small-town paper, the Claresholm Review,'], [5.62, 'has big news from Calgary.']],
  [[0, 'Plans for the new Calgary College have been accepted,'], [3.45, 'and the digging is now well under way.']],
  [[0, 'A temporary building of red brick and stone,'], [3.72, 'facing Mewata Park from Eleventh Street West,'], [7.21, 'with a view down the Bow River Valley to the mountains.']],
  [[0, 'Ladies on the west side.'], [2.14, 'Boys and men on the north.'], [4.32, 'Classes to open September first, nineteen eleven.']],
  [[0, 'Stenography, music, art,'], [2.5, 'even the first year of university.'], [5.08, 'Open to all classes and creeds,'], [7.65, 'with bias or prejudice to none.']],
  [[0, 'Its principal: the Reverend George Kerby.']],
  [[0, 'Two weeks later, on December sixteenth,'], [2.7, 'the province granted its charter.'], [5.02, 'The name Calgary College was already taken,'], [8.1, 'so it became Mount Royal College.']],
  [[0, 'It opened in nineteen eleven.'], [2.6, "Today, it's Mount Royal University."]],
  [[0, '']],   // the closing question is the closing frame itself
];
const LINES = ['December first, nineteen ten. A small-town paper, the Claresholm Review, has big news from Calgary.', 'Plans for the new Calgary College have been accepted, and the digging is now well under way.',
  'A temporary building of red brick and stone, facing Mewata Park from Eleventh Street West, with a view down the Bow River Valley to the mountains.', 'Ladies on the west side. Boys and men on the north. Classes to open September first, nineteen eleven.',
  'Stenography, music, art, even the first year of university. Open to all classes and creeds, with bias or prejudice to none.', 'Its principal: the Reverend George Kerby.',
  'Two weeks later, on December sixteenth, the province granted its charter. The name Calgary College was already taken, so it became Mount Royal College.', "It opened in nineteen eleven. Today, it's Mount Royal University.", 'Did you, or someone you know, study at Mount Royal?'];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .45, tail: 2.4 });
const sc = S.scenes, HOOK = 3.25;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Claresholm Review, Dec 1, 1910 · Peel's Prairie Provinces, U of A Library";
const SOURCES = 'Sources: Mount Royal University history; The Reflector; Wikipedia';
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a';
// scan boxes (page pixels) of the only crops that are ever drawn: see prep_assets.py
const BOX = { masthead: [60, 176, 1860, 424], title: [1517, 1700, 1803, 1750], art: [1517, 1700, 1803, 2680] };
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


// ---------- small engraved-style line drawings (decorative signposts) ----------
function icon(c, kind, x, y, s, p) {
  if (p <= 0) return; const k = s / 100 * M.lerp(.5, 1, M.ease.outBack(Math.min(1, p)));
  c.save(); c.translate(x, y); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3); c.strokeStyle = CREAM; c.fillStyle = CREAM; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14;
  const L = (...a) => { c.beginPath(); c.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); };
  if (kind === 'shovel') { c.rotate(.5); L(0, -96, 0, 30); L(-22, -96, 22, -96); c.beginPath(); c.moveTo(-30, 30); c.lineTo(30, 30); c.lineTo(30, 66); c.quadraticCurveTo(0, 104, -30, 66); c.closePath(); c.stroke(); }
  if (kind === 'bricks') { for (let r = 0; r < 3; r++) for (let q = -1; q < 2; q++) { const bx = q * 64 + (r % 2 ? 32 : 0) - 32, by = r * 34 - 50; c.strokeRect(bx, by, 60, 30); } }
  if (kind === 'peaks') { L(-150, 50, -80, -40, -46, 0, 10, -84, 70, -6, 104, -44, 160, 50); c.save(); c.strokeStyle = GOLD; c.beginPath(); c.moveTo(-150, 84); c.bezierCurveTo(-70, 60, -20, 110, 50, 84); c.bezierCurveTo(90, 70, 120, 92, 160, 84); c.stroke(); c.restore(); L(-4, -64, 10, -84, 26, -62); }
  c.restore();
}
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
const credit = c => M.source(c, CREDIT, 60, 1452, { size: 20 });
const WIN = [36, 300, 948, 560], WCY = 580;            // the reading window on the article column
const below = (c, a, fn) => { if (a <= 0) return; c.save(); c.globalAlpha *= a; fn(); c.restore(); };

// ---------- sepia typeset card (for the two follow-up lines, which have no scan) and the drawn timeline ----------
function card(c, cx, cy, w, h, rot) {
  c.save(); c.translate(cx, cy); c.rotate(rot || 0);
  const r = M.rng(4711), j = () => (r() - .5) * 5; c.beginPath(); c.moveTo(-w / 2 + j(), -h / 2 + j());
  for (let x = -w / 2 + 22; x < w / 2; x += 22) c.lineTo(x, -h / 2 + j()); c.lineTo(w / 2 + j(), -h / 2 + j());
  for (let y = -h / 2 + 22; y < h / 2; y += 22) c.lineTo(w / 2 + j(), y); c.lineTo(w / 2 + j(), h / 2 + j());
  for (let x = w / 2 - 22; x > -w / 2; x -= 22) c.lineTo(x, h / 2 + j()); c.lineTo(-w / 2 + j(), h / 2 + j());
  for (let y = h / 2 - 22; y > -h / 2; y -= 22) c.lineTo(-w / 2 + j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 46; c.shadowOffsetY = 18; c.fillStyle = PAPER; c.fill(); c.restore(); c.clip();
  const g = c.createRadialGradient(0, 0, h * .2, 0, 0, h * .85); g.addColorStop(0, 'rgba(60,35,10,0)'); g.addColorStop(1, 'rgba(60,35,10,.3)'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
  const r2 = M.rng(99); c.fillStyle = 'rgba(60,35,10,.08)'; for (let i = 0; i < 260; i++) c.fillRect(-w / 2 + r2() * w, -h / 2 + r2() * h, 1 + r2() * 3, 1 + r2() * 2);
  c.strokeStyle = 'rgba(36,23,11,.7)'; c.lineWidth = 4; c.strokeRect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52); c.lineWidth = 1.5; c.strokeRect(-w / 2 + 36, -h / 2 + 36, w - 72, h - 72);
  c.restore();
}
const ink = (c, s, x, y, o = {}) => st(c, s, x, y, Object.assign({ color: INK, shadow: false }, o));
// nodes: 1910 -> 1911 -> TODAY; prog 0..2 is how far the gold line has run
function timeline(c, y, prog, a) {
  if (a <= 0) return; const X = [200, CX, 820], LAB = ['1910', '1911', 'TODAY']; c.save(); c.globalAlpha *= a;
  c.strokeStyle = 'rgba(241,226,189,.35)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[2], y); c.stroke();
  const px = prog <= 1 ? M.lerp(X[0], X[1], Math.max(0, prog)) : M.lerp(X[1], X[2], Math.min(1, prog - 1)); c.strokeStyle = GOLD; c.beginPath(); c.moveTo(X[0], y); c.lineTo(px, y); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.moveTo(px + 26, y); c.lineTo(px + 4, y - 13); c.lineTo(px + 4, y + 13); c.closePath(); if (prog > 0 && prog < 2) c.fill();
  X.forEach((x, i) => { const on = prog >= i - .001, k = on ? 1 + .35 * Math.max(0, 1 - Math.abs(prog - i) * 5) : 1; c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(x, y, 17 * k, 0, 7); c.fill(); c.strokeStyle = '#0c0703'; c.lineWidth = 4; c.stroke();
    M.text(c, LAB[i], x, y + 34, { size: 50, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' }); });
  c.restore();
}

// ---------- hook design (shared by frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const u = M.seg(t, 0, HOOK, 'outCubic'), z = 1 + .1 * u;
  bg(c, t * 3, { mono: true, ring: .09 });
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  clock(c, CX, o.thumb ? 1230 : 1020, o.thumb ? 240 : 190, 10, 9, tickSec(t) + 34, { mono: true, crown: true, swing: Math.sin(t * Math.PI) * .035 });
  c.restore();
  const y0 = o.thumb ? 380 : 292;
  st(c, 'DEC 1, 1910', CX + (o.thumb ? 30 : 0), y0, { size: o.thumb ? 150 : 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX + (o.thumb ? 30 : 0) - 220, y0 + (o.thumb ? 176 : 160), 440, 4);
  M.kinetic(c, 'Calgary’s lost college name?', t, CX + (o.thumb ? 30 : 0), y0 + (o.thumb ? 205 : 186), { t0: -.6, size: o.thumb ? 112 : 100, maxW: 900, color: o.thumb ? GOLD : '#f4f4f4' });
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true });
    M.text(c, 'TODAY IN CALGARY HISTORY', CX + 30, 318, { size: 40, weight: 800, align: 'center', color: '#fff', tracking: .14 });
    c.drawImage(window.LOGO, CX + 30 - 190, 1562, 64, 64); M.text(c, 'Calgary Insight', CX + 30 - 108, 1594, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const art = (c, t, info, o) => { const d = drift(info.t, 1); paper(c, 'art', Object.assign({ cx: CX + d[0] * 24, cy: WCY + d[1] * 16, w: 860, win: WIN, fx: 1660 }, o)); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): the old watch is already ticking and the date is already on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real masthead, date line then title highlighted; the real headline drops in on "big news from Calgary"
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const q = M.seg(t, 2.25, 2.95, 'inOutCubic'), z = (1 + .07 * M.seg(t, -.3, 5, 'linear')) * M.lerp(1, .86, q);
      paper(c, 'masthead', { cx: CX + d[0] * 26, cy: M.lerp(560, 430, q) + d[1] * 18, w: 1290, zoom: z, fx: 955, fy: 300, rot: -.012 + .004 * d[2],
        hl: [[752, 382, 1094, 408, H_(t, 0, .55)], [286, 218, 1626, 346, H_(t, .5, 2.0)]] });
      below(c, 1 - M.seg(t, 2.2, 2.5, 'linear'), () => key(c, 'A small-town paper', t, 760, { t0: -.2, size: 118, maxW: 860, highlight: ['small-town'] }));
      const a = M.seg(t, 2.5, 2.95, 'linear');
      if (a > 0) { const k = M.lerp(1.5, 1, M.ease.outBack(a)); paper(c, 'title', { cx: CX + d[0] * 34, cy: 760 + d[1] * 22, w: 860, zoom: k * (1 + .04 * M.seg(t, 2.9, 5, 'linear')), rot: .014, alpha: Math.min(1, a * 3), hl: [[1560, 1708, 1766, 1740, H_(t, 3.2, 4.2)]] });
        key(c, 'Big news from Calgary', t, 930, { t0: 2.67, size: 124, maxW: 860, highlight: ['calgary'] }); }
      credit(c); vfx(c, info);
  } },
  // 1 PLANS ACCEPTED, DIGGING UNDER WAY: the top of the real article, the read words highlighted
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      art(c, t, info, { zoom: M.lerp(1, 1.05, M.seg(t, 0, D, 'linear')), fy: M.lerp(1772, 1806, M.seg(t, 1.6, 3.6)),
        hl: [[1548, 1762, 1803, 1777, H_(t, 0, .9)], [1522, 1783, 1803, 1798, H_(t, .9, 2.1)], [1522, 1802, 1722, 1816, H_(t, 2.1, 3.06)], [1586, 1840, 1803, 1855, H_(t, 3.45, 5.0)], [1522, 1860, 1612, 1875, H_(t, 5.0, 5.9)]] });
      pill(c, 'PLANS ACCEPTED', CX, 905, M.seg(t, 2.1, 2.45, 'linear'), { size: 56 });
      icon(c, 'shovel', 160, 1130, 95, M.seg(t, 3.5, 3.9, 'linear'));
      key(c, 'Digging well under way', t, 1030, { x: CX + 90, t0: 3.45, size: 96, maxW: 640, highlight: ['digging'] });
      credit(c); vfx(c, info);
  } },
  // 2 THE BUILDING AND ITS SITE: red brick and stone; facing Mewata Park from Eleventh Street West; the view to the mountains
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      art(c, t, info, { zoom: M.lerp(1.05, 1.1, M.seg(t, 0, D, 'linear')), fy: M.lerp(1884, 2066, M.seg(t, 3.2, 4.0)),
        hl: [[1766, 1860, 1803, 1875, H_(t, 0, .25)], [1522, 1880, 1700, 1895, H_(t, .25, 1.5)], [1596, 1898, 1803, 1913, H_(t, 1.6, 3.2)],
          [1630, 2034, 1803, 2049, H_(t, 3.9, 4.9)], [1522, 2053, 1752, 2068, H_(t, 4.9, 6.7)], [1522, 2073, 1803, 2088, H_(t, 7.21, 8.9)], [1522, 2092, 1718, 2109, H_(t, 8.9, 10.5)]] });
      below(c, 1 - M.seg(t, 3.35, 3.65, 'linear'), () => { pill(c, 'TEMPORARY BUILDING', CX, 905, M.seg(t, .3, .65, 'linear'), { size: 52 });
        icon(c, 'bricks', 170, 1135, 95, M.seg(t, 1.7, 2.1, 'linear')); key(c, 'Red brick and stone', t, 1035, { x: CX + 90, t0: 1.6, size: 108, maxW: 640, highlight: ['red', 'brick'] }); });
      below(c, M.seg(t, 3.65, 3.9, 'linear') * (1 - M.seg(t, 6.85, 7.15, 'linear')), () => { key(c, 'Facing Mewata Park', t, 925, { t0: 3.75, size: 112, maxW: 860, highlight: ['mewata', 'park'] });
        pill(c, 'FROM ELEVENTH STREET WEST', CX, 1170, M.seg(t, 5.0, 5.35, 'linear'), { size: 50 }); });
      below(c, M.seg(t, 7.15, 7.4, 'linear'), () => { pill(c, 'DOWN THE BOW RIVER VALLEY', CX, 905, M.seg(t, 7.3, 7.65, 'linear'), { size: 50 }); key(c, 'To the mountains', t, 1015, { t0: 9.1, size: 100, maxW: 900, highlight: ['mountains'] }); icon(c, 'peaks', CX, 1195, 78, M.seg(t, 9.2, 9.6, 'linear')); });
      credit(c); vfx(c, info);
  } },
  // 3 WEST SIDE, NORTH SIDE; then the camera goes back up the column to the opening date
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      art(c, t, info, { zoom: M.lerp(1.05, 1.1, M.seg(t, 0, D, 'linear')), fy: M.lerp(2198, 2010, M.seg(t, 3.75, 4.5)),
        hl: [[1548, 2190, 1770, 2205, H_(t, 0, 1.67)], [1522, 2208, 1803, 2224, H_(t, 2.14, 3.85)], [1606, 1995, 1803, 2011, H_(t, 4.4, 5.3)], [1522, 2014, 1694, 2029, H_(t, 5.3, 7.8)]] });
      below(c, 1 - M.seg(t, 3.95, 4.25, 'linear'), () => { [['WEST SIDE', 'Ladies', 0, 272], ['NORTH SIDE', 'Boys and men', 2.14, 736]].forEach(([a, b, t0, x]) => { const p = M.seg(t, t0, t0 + .35, 'linear'); if (p <= 0) return;
          const k = M.lerp(.6, 1, M.ease.outBack(p)); c.save(); c.translate(x, 1075); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3); M.rr(c, -218, -130, 436, 260, 18); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
          M.text(c, a, 0, -62, { size: 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .08 }); M.text(c, b, 0, 40, { size: b.length > 8 ? 60 : 84, weight: 800, align: 'center', base: 'middle', color: CREAM }); c.restore(); }); });
      below(c, M.seg(t, 4.25, 4.5, 'linear'), () => { pill(c, 'CLASSES TO OPEN', CX, 905, M.seg(t, 4.32, 4.65, 'linear'), { size: 56 }); key(c, 'September 1, 1911', t, 1020, { t0: 5.3, size: 124, maxW: 860, highlight: ['1911'], every: .3 }); });
      credit(c); vfx(c, info);
  } },
  // 4 THE COURSES, then "open its doors to all classes and creeds, with bias or prejudice to none"
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      art(c, t, info, { zoom: M.lerp(1.05, 1.1, M.seg(t, 0, D, 'linear')), fy: M.lerp(2378, 2478, M.seg(t, 4.4, 5.1)),
        hl: [[1753, 2363, 1803, 2378, H_(t, 0, .3)], [1520, 2386, 1650, 2400, H_(t, .3, .95)], [1746, 2402, 1803, 2416, H_(t, 1.1, 1.6)], [1666, 2421, 1702, 2435, H_(t, 1.77, 2.1)], [1558, 2324, 1803, 2339, H_(t, 2.56, 4.5)],
          [1520, 2479, 1803, 2493, H_(t, 5.08, 6.7)], [1520, 2498, 1572, 2514, H_(t, 6.7, 7.2)], [1576, 2498, 1800, 2514, H_(t, 7.65, 9.7)]] });
      below(c, 1 - M.seg(t, 4.6, 4.9, 'linear'), () => { pill(c, 'STENOGRAPHY', 235, 905, M.seg(t, 0, .35, 'linear'), { size: 54 }); pill(c, 'MUSIC', 575, 905, M.seg(t, 1.1, 1.45, 'linear'), { size: 54 }); pill(c, 'ART', 800, 905, M.seg(t, 1.77, 2.1, 'linear'), { size: 54 });
        key(c, 'Even first year of university', t, 1030, { t0: 2.56, size: 100, maxW: 860, highlight: ['university'] }); });
      below(c, M.seg(t, 4.9, 5.15, 'linear'), () => { key(c, '“Open to all classes and creeds”', t, 935, { t0: 5.08, size: 78, maxW: 920, highlight: ['all'], every: .2 });
        M.text(c, 'with bias or prejudice to none', CX, 1155, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 7.65, 8.05, 'linear') }); });
      credit(c); vfx(c, info);
  } },
  // 5 THE PRINCIPAL: "Rev. G. W. Kerby B. A." on the scan
  { dur: sc[5].sceneDur, trans: { kind: 'flash', dur: .45 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      art(c, t, info, { zoom: M.lerp(1.06, 1.1, M.seg(t, 0, D, 'outCubic')), fy: M.lerp(2250, 2264, M.seg(t, 0, D, 'outCubic')),
        hl: [[1744, 2247, 1803, 2262, H_(t, 0, .5)], [1520, 2266, 1552, 2282, H_(t, .5, .86)], [1554, 2266, 1730, 2282, H_(t, 1.15, 2.7)]] });
      pill(c, 'PRINCIPAL', CX, 905, M.seg(t, 0, .35, 'linear'), { size: 56 });
      key(c, 'Rev. George Kerby', t, 1030, { t0: 1.15, size: 124, maxW: 860, highlight: ['george', 'kerby'], every: .2 });
      credit(c); vfx(c, info);
  } },
  // 6 TWO WEEKS LATER (no scan: a sepia typeset card): the charter, and the name that was already taken
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[6].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1, 1.035, M.seg(t, 0, D, 'linear')), x0 = CX + d[0] * 20, y0 = 670 + d[1] * 14;
      c.save(); c.translate(x0, y0); c.rotate(-.008 + .003 * d[2]); c.scale(z, z); c.translate(-CX, -670);
      card(c, CX, 670, 880, 740);
      ink(c, 'Two weeks later', CX, 352, { size: 46, italic: true, weight: 600, alpha: M.seg(t, .05, .4, 'linear') });
      const a1 = M.seg(t, 1.1, 1.4, 'linear'); if (a1 > 0) { const k = M.lerp(1.25, 1, M.ease.outBack(a1)); c.save(); c.translate(CX, 472); c.scale(k, k); ink(c, 'DEC 16, 1910', 0, 0, { size: 112, base: 'middle', alpha: Math.min(1, a1 * 3) }); c.restore(); }
      c.fillStyle = 'rgba(36,23,11,.7)'; c.fillRect(CX - 170 * M.seg(t, 1.4, 1.9), 548, 340 * M.seg(t, 1.4, 1.9), 3);
      ink(c, 'The province granted its charter', CX, 574, { size: 47, italic: true, weight: 600, alpha: M.seg(t, 2.74, 3.2, 'linear') });
      const a2 = M.seg(t, 5.02, 5.4, 'linear'); ink(c, 'Calgary College', CX, 672, { size: 100, alpha: a2 * M.lerp(1, .55, M.seg(t, 6.9, 7.3)) });
      const sp = M.seg(t, 6.6, 6.95, 'outCubic'); if (sp > 0) { c.fillStyle = RUST; c.fillRect(CX - 370, 730, 740 * sp, 8); }
      const a3 = M.seg(t, 6.95, 7.25, 'linear'); if (a3 > 0) { const k = M.lerp(1.8, 1, M.ease.outBack(a3)); c.save(); c.translate(CX + 120, 812); c.rotate(-.07); c.scale(k, k); c.globalAlpha *= Math.min(1, a3 * 3) * .92;
        c.strokeStyle = RUST; c.lineWidth = 6; M.rr(c, -275, -40, 550, 80, 10); c.stroke(); c.font = '800 46px "Fira Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = RUST; if ('letterSpacing' in c) c.letterSpacing = '3px'; c.fillText('NAME ALREADY TAKEN', 0, 3); c.restore(); }
      const a4 = M.seg(t, 9.0, 9.4, 'linear'); if (a4 > 0) { const k = M.lerp(1.3, 1, M.ease.outBack(a4)); c.save(); c.translate(CX, 925); c.scale(k, k); ink(c, 'Mount Royal College', 0, 0, { size: 76, base: 'middle', alpha: Math.min(1, a4 * 3) }); c.restore();
        c.fillStyle = '#b07a12'; c.fillRect(CX - 340, 974, 680 * M.seg(t, 9.3, 10.0, 'outCubic'), 7); }
      c.restore();
      timeline(c, 1135, 0, M.seg(t, .4, .9, 'linear'));
      M.source(c, SOURCES, 60, 1452, { size: 20 }); vfx(c, info);
  } },
  // 7 1911, AND TODAY (same card style): the timeline runs 1910 -> 1911 -> today
  { dur: sc[7].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[7].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.0, 1.03, M.seg(t, 0, D, 'linear')), x0 = CX + d[0] * 20, y0 = 670 + d[1] * 14;
      c.save(); c.translate(x0, y0); c.rotate(.008 + .003 * d[2]); c.scale(z, z); c.translate(-CX, -670);
      card(c, CX, 670, 880, 740);
      ink(c, 'OPENED', CX, 356, { size: 46, tracking: .2, alpha: M.seg(t, .1, .45, 'linear') });
      const a1 = M.seg(t, .95, 1.3, 'linear'); if (a1 > 0) { const k = M.lerp(1.3, 1, M.ease.outBack(a1)); c.save(); c.translate(CX, 530); c.scale(k, k); ink(c, '1911', 0, 0, { size: 230, base: 'middle', alpha: Math.min(1, a1 * 3) }); c.restore(); }
      c.fillStyle = 'rgba(36,23,11,.7)'; c.fillRect(CX - 170 * M.seg(t, 2.2, 2.6), 668, 340 * M.seg(t, 2.2, 2.6), 3);
      ink(c, 'TODAY', CX, 698, { size: 46, tracking: .2, alpha: M.seg(t, 2.63, 2.95, 'linear') });
      const a2 = M.seg(t, 3.2, 3.6, 'linear'); ink(c, 'Mount Royal', CX, 752, { size: 96, alpha: a2 }); ink(c, 'University', CX, 852, { size: 96, alpha: M.seg(t, 3.9, 4.25, 'linear') });
      ink(c, 'university since 2009', CX, 955, { size: 34, italic: true, weight: 600, alpha: .8 * M.seg(t, 4.5, 4.9, 'linear') });
      c.restore();
      timeline(c, 1135, M.seg(t, .2, 1.1, 'inOutCubic') + M.seg(t, 2.3, 3.2, 'inOutCubic'), 1);
      M.source(c, SOURCES, 60, 1452, { size: 20 }); vfx(c, info);
  } },
  // 8 THE CLOSING QUESTION (spoken; no end card: the film is under two minutes)
  { dur: sc[8].sceneDur, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[8].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10, ring: .09 });
      c.save(); c.globalAlpha = .5 * M.seg(t, 0, .6, 'linear'); clock(c, CX, 1610, 210, 10, 9, tickSec(info.t) + 34, { swing: 0 }); c.restore();
      M.closer(c, 'Did you, or someone you know, study at Mount Royal?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['mount', 'royal'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 9;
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
  { t: HOOK + 2.5, sfx: 'whoosh', gain: -17 }, { t: HOOK + 2.8, sfx: 'thud', gain: -11 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + 2.1, sfx: 'pop', gain: -13 }, { t: T(1) + 3.5, sfx: 'thud', gain: -12 },
  { t: T(2) + .3, sfx: 'pop', gain: -13 }, { t: T(2) + 1.7, sfx: 'thud', gain: -13 }, { t: T(2) + 3.3, sfx: 'whoosh', gain: -18 }, { t: T(2) + 5.0, sfx: 'pop', gain: -13 }, { t: T(2) + 7.3, sfx: 'pop', gain: -13 }, { t: T(2) + 9.1, sfx: 'swell', gain: -17 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .0, sfx: 'pop', gain: -13 }, { t: T(3) + 2.14, sfx: 'pop', gain: -13 }, { t: T(3) + 3.8, sfx: 'whoosh', gain: -18 }, { t: T(3) + 5.3, sfx: 'thud', gain: -12 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .0, sfx: 'pop', gain: -13 }, { t: T(4) + 1.1, sfx: 'pop', gain: -13 }, { t: T(4) + 1.77, sfx: 'pop', gain: -13 }, { t: T(4) + 4.5, sfx: 'whoosh', gain: -18 }, { t: T(4) + 5.08, sfx: 'thud', gain: -12 },
  { t: T(5) - .05, sfx: 'shutter', gain: -11 }, { t: T(5) + 1.15, sfx: 'thud', gain: -11 },
  { t: T(6) - .25, sfx: 'whoosh', gain: -16 }, { t: T(6) + 1.1, sfx: 'thud', gain: -12 }, { t: T(6) + 6.6, sfx: 'whoosh', gain: -18 }, { t: T(6) + 6.97, sfx: 'stamp', gain: -9 }, { t: T(6) + 9.0, sfx: 'ping', gain: -14 },
  { t: T(7) + .2, sfx: 'ticks', dur: .9, gain: -10 }, { t: T(7) + .97, sfx: 'thud', gain: -11 }, { t: T(7) + 2.3, sfx: 'ticks', dur: .9, gain: -10 }, { t: T(7) + 3.2, sfx: 'ping', gain: -14 },
  { t: T(8) - .1, sfx: 'swell', gain: -15 },
  { t: T(8) + 1.0, sfx: 'tick', gain: -8 }, { t: T(8) + 2.0, sfx: 'tick', gain: -8 }, { t: T(8) + 3.0, sfx: 'tick', gain: -8 }, { t: T(8) + 4.0, sfx: 'tick', gain: -8 }, { t: T(8) + 5.0, sfx: 'tick', gain: -9 },
];
