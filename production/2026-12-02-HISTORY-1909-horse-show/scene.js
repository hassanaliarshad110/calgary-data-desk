/* Calgary Insight · CALGARY, ON THIS DAY: Dec 2, 1909 ("Calgary's top society event was a horse show").
 * Series look of episodes 1-3 (sepia film, desk backdrop, clipping highlighted as it is read), v2 rules: frame 0 says
 * ON THIS DAY IN CALGARY + DEC 2, 1909 + the hook; date chip on every scene; one story; today beat; closing question.
 * The page image could not be downloaded in this run, so the article is shown as a RETYPED clipping (labelled as retyped on
 * screen) of the exact printed words, never as a fake scan. Every word on screen maps to the claims table (package.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 2
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.33, 6.41, 6.47, 6.57, 3.28, 3.55];   // measured line lengths (vo/durs.json)
const LINES = ["On this day in nineteen oh nine, Calgary's top society event was a horse show.",
  "A hundred and seventeen years ago today, a paper called it Calgary's premier society event.",
  "The big Horse Show: four days in April at Sherman's Auditorium, bigger and better than ever.",
  "Sherman's rink and auditorium stood at Seventeenth Avenue and Centre Street, in today's Beltline.",
  'And heavy horses still show at the Calgary Stampede.', 'Would you dress up for a horse show? Yes or no?'];
const SEG = [
  [[0, 'On this day in nineteen oh nine,'], [1.85, "Calgary's top society event was a horse show."]],
  [[0, 'A hundred and seventeen years ago today,'], [2.4, "a paper called it Calgary's premier society event."]],
  [[0, 'The big Horse Show:'], [1.2, "four days in April at Sherman's Auditorium,"], [4.45, 'bigger and better than ever.']],
  [[0, "Sherman's rink and auditorium stood"], [2.2, 'at Seventeenth Avenue and Centre Street,'], [4.55, "in today's Beltline."]],
  [[0, 'And heavy horses still show at the Calgary Stampede.']],
  [[0, '']]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .45, tail: 2.4 });
const sc = S.scenes, HOOK = 3.0;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Retyped from The Gleichen Call, Dec 2, 1909, p. 2 · Peel's Prairie Provinces, U of A Library";
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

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
function vfx(c, info, o = {}) {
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

// ---------- pocket watch (small motif) and a drawn horseshoe ----------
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
function horseshoe(c, x, y, s, o = {}) {      // a plain horseshoe, opening up, with nail holes
  const mono = o.mono; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s / 100, s / 100); c.globalAlpha *= o.alpha ?? 1;
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  const g = c.createLinearGradient(-110, -120, 110, 120); g.addColorStop(0, mono ? '#f4f4f4' : '#f0d898'); g.addColorStop(.5, mono ? '#7a7a7a' : '#9a742e'); g.addColorStop(1, mono ? '#d8d8d8' : '#e2c27a');
  c.fillStyle = g; c.beginPath();
  c.moveTo(-104, -96); c.bezierCurveTo(-130, 20, -120, 132, 0, 132); c.bezierCurveTo(120, 132, 130, 20, 104, -96);
  c.lineTo(62, -96); c.bezierCurveTo(80, 0, 78, 84, 0, 84); c.bezierCurveTo(-78, 84, -80, 0, -62, -96); c.closePath(); c.fill();
  c.shadowColor = 'transparent'; c.fillStyle = mono ? '#222' : '#2a1a08';
  [[-92, -40], [-96, 20], [-80, 76], [92, -40], [96, 20], [80, 76]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 6, 10, a < 0 ? .3 : -.3, 0, 7); c.fill(); });
  c.fillStyle = mono ? '#555' : '#6b4a16'; c.fillRect(-104, -104, 42, 12); c.fillRect(62, -104, 42, 12);
  c.restore();
}

// ---------- the retyped clipping: exact printed words, laid out as a column; phrases highlighted as read ----------
const WIN = [36, 300, 948, 560];
const CLIP_W = 760, PAD = 46, BODY = 40, LH = 54;
const HEAD = 'Calgary Horse Show';
const BODYTXT = "Calgary.—The big Horse Show, Calgary's premier society event, will be held on April 5, 6, 7 and 8, at Sherman's Auditorium. The Fat Stock Show and Pure Bred Stock Sale will be held at the Exhibition grounds. … bigger and better than ever …";
let LAY = null;     // word boxes (clip coordinates), computed once
function layout(c) {
  if (LAY) return LAY; c.save(); c.font = serif(BODY, 500); const words = BODYTXT.split(' '), sp = c.measureText(' ').width, maxW = CLIP_W - PAD * 2;
  const out = []; let x = PAD + 34, y = 196;         // first line indented
  for (const w of words) { const ww = c.measureText(w).width; if (x + ww > PAD + maxW) { x = PAD; y += LH; } out.push({ w, x, y, ww }); x += ww + sp; }
  c.restore(); LAY = { words: out, h: y + LH + 40 }; return LAY;
}
const PH = { premier: ["Calgary's", 'premier', 'society', 'event,'], dates: ['April', '5,', '6,', '7', 'and', '8,'], sherman: ["Sherman's", 'Auditorium.'], fat: ['The', 'Fat', 'Stock', 'Show'], exh: ['Exhibition', 'grounds.'], bigger: ['bigger', 'and', 'better', 'than', 'ever'] };
function idx(c, key) { const L = layout(c).words, seq = PH[key]; for (let i = 0; i <= L.length - seq.length; i++) if (seq.every((s, k) => L[i + k].w === s)) return [i, i + seq.length]; return [0, 0]; }
// o: cx, cy (screen point the focus lands on), zoom, fx, fy (focus in clip coords), rot, alpha, hl: [[key, p]], head (headline highlight p)
function clipping(c, o) {
  const L = layout(c), Hh = L.h; if ((o.alpha ?? 1) <= 0) return;
  c.save(); c.globalAlpha *= o.alpha ?? 1; if (o.win) { M.rr(c, o.win[0], o.win[1], o.win[2], o.win[3], 10); c.clip(); } c.translate(o.cx, o.cy); c.rotate(o.rot || 0); const z = o.zoom || 1; c.scale(z, z); c.translate(-(o.fx ?? CLIP_W / 2), -(o.fy ?? Hh / 2));
  const r = M.rng(1909), j = () => (r() - .5) * 5, step = 24; c.beginPath(); c.moveTo(j(), j());
  for (let x = step; x < CLIP_W; x += step) c.lineTo(x, j()); c.lineTo(CLIP_W + j(), j());
  for (let y = step; y < Hh; y += step) c.lineTo(CLIP_W + j(), y); c.lineTo(CLIP_W + j(), Hh + j());
  for (let x = CLIP_W - step; x > 0; x -= step) c.lineTo(x, Hh + j()); c.lineTo(j(), Hh + j());
  for (let y = Hh - step; y > 0; y -= step) c.lineTo(j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 46; c.shadowOffsetY = 18; c.fillStyle = PAPER; c.fill(); c.restore(); c.clip();
  const g = c.createRadialGradient(CLIP_W / 2, Hh / 2, Hh * .2, CLIP_W / 2, Hh / 2, Hh * .9); g.addColorStop(0, 'rgba(60,35,10,0)'); g.addColorStop(1, 'rgba(60,35,10,.32)'); c.fillStyle = g; c.fillRect(0, 0, CLIP_W, Hh);
  const r2 = M.rng(77); c.fillStyle = 'rgba(60,35,10,.08)'; for (let i = 0; i < 300; i++) c.fillRect(r2() * CLIP_W, r2() * Hh, 1 + r2() * 3, 1 + r2() * 2);
  // headline (highlight behind it), rule
  c.font = serif(62, 800); c.textAlign = 'center'; c.textBaseline = 'top'; const hw = c.measureText(HEAD).width;
  if ((o.head || 0) > 0) { c.fillStyle = 'rgba(255,200,64,.62)'; c.fillRect(CLIP_W / 2 - hw / 2 - 8, 58, (hw + 16) * Math.min(1, o.head), 76); }
  c.fillStyle = INK; c.fillText(HEAD, CLIP_W / 2, 64);
  c.fillStyle = 'rgba(36,23,11,.8)'; c.fillRect(CLIP_W / 2 - 110, 160, 220, 3);
  // highlights (multiply), then words
  c.globalCompositeOperation = 'multiply';
  for (const [k, p] of (o.hl || [])) { if (p <= 0) continue; const [a, b] = idx(c, k), n = b - a; for (let i = a; i < b; i++) { const q = M.clamp ? 0 : 0; const pp = Math.max(0, Math.min(1, p * n - (i - a))); if (pp <= 0) continue; const w = L.words[i]; c.fillStyle = 'rgba(255,200,64,.7)'; c.fillRect(w.x - 4, w.y - 4, (w.ww + 12) * pp, BODY + 12); } }
  c.globalCompositeOperation = 'source-over'; c.font = serif(BODY, 500); c.textAlign = 'left'; c.fillStyle = INK;
  for (const w of L.words) c.fillText(w.w, w.x, w.y);
  c.restore();
}
function wordCenter(c, key) { const L = layout(c), [a, b] = idx(c, key), A = L.words[a], B = L.words[b - 1]; return [(A.x + B.x + B.ww) / 2, A.y + BODY / 2]; }

// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 2, 1909', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, 330); c.rotate(-.02); M.rr(c, -330, -36, 660, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'THE GLEICHEN CALL · DEC 2, 1909 · PAGE 2', 0, 0, { size: 30, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .06 }); c.restore(); }

// ---------- hook design (frame 0 and the thumbnail) ----------
function hookArt(c, t, o = {}) {
  const u = M.seg(t, 0, HOOK, 'outCubic'), th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  const drop = th ? 1 : M.seg(t, 0, .55, 'outBack');
  horseshoe(c, CX, th ? 1230 : 1240 + (1 - drop) * 220, (th ? 270 : 230) * (1 + .08 * u), { mono: true, rot: Math.sin(t * 2.2) * .05 });
  c.save(); c.globalAlpha = .9; clock(c, CX + 300, th ? 1470 : 1440, 92, 10, 9, tickSec(t) + 34, { mono: true, swing: .12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, th ? 300 : 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 2, 1909', CX, th ? 372 : 372, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 548, 480, 4);
  M.kinetic(c, 'Calgary’s top society event was a horse show', th ? 9 : t, CX, 580, { t0: -.6, every: .05, size: 104, maxW: 900, color: '#f4f4f4', highlight: ['horse', 'show'], accent: th ? GOLD : '#ffffff' });
}

window.BUILD = () => {
  if ((window.PARAMS || {}).thumb) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true });
    c.drawImage(window.LOGO, CX - 190, 1580, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1612, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): the horseshoe drops in, the watch ticks; tag, date and hook on screen at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE CLIPPING (sepia from here): the article drops onto the desk, headline highlighted; paper and date tag
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), z = M.lerp(1.4, 1.05, a) * (1 + .03 * M.seg(t, .4, 3.1, 'linear'));
      clipping(c, { cx: CX + d[0] * 20, cy: 860 + d[1] * 14, zoom: z, rot: -.025 + .004 * d[2], alpha: Math.min(1, a * 2.5), head: H_(t, .5, 1.3) });
      paperTag(c, M.seg(t, .6, 1.0, 'linear'));
      credit(c); vfx(c, info);
  } },
  // 1 117 YEARS AGO TODAY · "Calgary's premier society event" highlighted on the column
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const [fx, fy] = wordCenter(c, 'premier');
      clipping(c, { win: WIN, cx: CX + d[0] * 22, cy: 580 + d[1] * 14, zoom: M.lerp(1.25, 1.42, M.seg(t, 0, D, 'linear')), fx, fy: fy + 30, rot: -.015, head: 1, hl: [['premier', H_(t, 2.4, 5.6)]] });
      pill(c, '117 YEARS AGO TODAY', CX, 905, M.seg(t, .2, .55, 'linear'), { size: 56 });
      key(c, "“Calgary's premier society event”", t, 1040, { t0: 2.4, size: 84, maxW: 900, highlight: ['premier'], every: .18, upper: false });
      credit(c); vfx(c, info);
  } },
  // 2 FOUR DAYS IN APRIL at Sherman's Auditorium; bigger and better than ever
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const [ax, ay] = wordCenter(c, 'dates'), [bx, by] = wordCenter(c, 'bigger'), m = M.seg(t, 4.1, 4.7);
      clipping(c, { win: WIN, cx: CX + d[0] * 22, cy: 580 + d[1] * 14, zoom: 1.3, fx: M.lerp(ax, bx, m), fy: M.lerp(ay + 20, by - 10, m), rot: .012, head: 1,
        hl: [['premier', 1], ['dates', H_(t, 1.2, 2.6)], ['sherman', H_(t, 2.7, 4.2)], ['bigger', H_(t, 4.45, 6.2)]] });
      below(c, 1 - M.seg(t, 4.2, 4.5, 'linear'), () => {
        pill(c, 'THE BIG HORSE SHOW', CX, 885, M.seg(t, 0, .35, 'linear'), { size: 52 });
        ['5', '6', '7', '8'].forEach((n, i) => { const p = M.seg(t, 1.3 + i * .22, 1.6 + i * .22, 'outBack'); if (p <= 0) return; const x = CX - 285 + i * 190, y = 1050;
          c.save(); c.translate(x, y); c.scale(M.lerp(.5, 1, p), M.lerp(.5, 1, p)); c.globalAlpha *= Math.min(1, p * 2); M.rr(c, -78, -92, 156, 184, 14); c.fillStyle = PAPER; c.fill(); c.fillStyle = RUST; M.rr(c, -78, -92, 156, 50, 14); c.fill(); c.fillRect(-78, -60, 156, 18);
          M.text(c, 'APRIL', 0, -64, { size: 30, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false, tracking: .1 }); st(c, n, 0, 28, { size: 96, base: 'middle', color: INK, shadow: false }); c.restore(); });
        key(c, "At Sherman's Auditorium", t, 1158, { t0: 2.7, size: 70, maxW: 900, highlight: ['shermans'], every: .12, upper: false });
      });
      below(c, M.seg(t, 4.45, 4.7, 'linear'), () => key(c, 'Bigger and better than ever', t, 1010, { t0: 4.45, size: 112, maxW: 900, highlight: ['bigger', 'better'] }));
      credit(c); vfx(c, info);
  } },
  // 3 WHERE IT STOOD: a drawn crossroads, 17th Avenue and Centre Street; pin; TODAY · BELTLINE
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.12, 1, M.seg(t, 0, 1.6, 'outCubic')) * (1 + .03 * M.seg(t, 1.6, D, 'linear')), ox = CX + d[0] * 16, oy = 840 + d[1] * 12;
      c.save(); c.translate(ox, oy); c.scale(z, z);
      M.rr(c, -440, -440, 880, 880, 22); c.fillStyle = '#e4d2a6'; c.fill(); c.save(); c.clip();
      c.strokeStyle = 'rgba(36,23,11,.16)'; c.lineWidth = 2; for (let k = -440; k <= 440; k += 110) { c.beginPath(); c.moveTo(k, -440); c.lineTo(k, 440); c.stroke(); c.beginPath(); c.moveTo(-440, k); c.lineTo(440, k); c.stroke(); }
      const rd = M.seg(t, .2, 1.4, 'outCubic');
      c.fillStyle = '#5a4122'; c.fillRect(-440, -34, 880 * rd, 68); c.fillRect(-34, -440, 68, 880 * rd);
      c.fillStyle = 'rgba(241,226,189,.75)'; for (let k = -430; k < -430 + 880 * rd; k += 60) c.fillRect(k, -3, 30, 6); for (let k = -430; k < -430 + 880 * rd; k += 60) c.fillRect(-3, k, 6, 30);
      c.restore();
      st(c, '17TH AVENUE', -250, -92, { size: 40, weight: 800, color: INK, shadow: false, alpha: M.seg(t, 2.2, 2.6, 'linear') });
      c.save(); c.translate(52, 230); c.rotate(-Math.PI / 2); st(c, 'CENTRE STREET', 0, 0, { size: 40, weight: 800, color: INK, shadow: false, alpha: M.seg(t, 3.0, 3.4, 'linear') }); c.restore();
      const pp = M.seg(t, 2.4, 2.9, 'outBack'); if (pp > 0) { c.save(); c.translate(-30, 120 - (1 - pp) * 120); c.globalAlpha *= Math.min(1, pp * 2);
        c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(-60, 150, 50, 14, 0, 0, 7); c.fill();
        c.fillStyle = RUST; c.beginPath(); c.moveTo(-60, 150); c.bezierCurveTo(-110, 60, -130, 20, -130, -10); c.arc(-60, -10, 70, Math.PI, 0); c.bezierCurveTo(10, 20, -10, 60, -60, 150); c.fill();
        c.fillStyle = PAPER; c.beginPath(); c.arc(-60, -10, 28, 0, 7); c.fill(); c.restore(); }
      c.restore();
      below(c, M.seg(t, .2, .6, 'linear'), () => pill(c, "SHERMAN'S RINK & AUDITORIUM", CX, 330, 1, { size: 44 }));
      const tb = M.seg(t, 4.55, 4.95, 'outBack'); if (tb > 0) { c.save(); c.translate(CX + 150, 1150); c.rotate(-.06); c.scale(M.lerp(1.8, 1, tb), M.lerp(1.8, 1, tb)); c.globalAlpha *= Math.min(1, tb * 3);
        c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -260, -62, 520, 124, 12); c.fillStyle = 'rgba(12,7,3,.85)'; c.fill(); c.stroke();
        M.text(c, 'TODAY · BELTLINE', 0, 4, { size: 56, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .06 }); c.restore(); }
      credit(c, 'Location: Glenbow Archives, U of C (CU1122890); FlamesNation, "Calgary Arena History: Sherman Rink" · drawn, not to scale'); vfx(c, info);
  } },
  // 4 TODAY: heavy horses still show at the Calgary Stampede; drawn timeline 1909 -> TODAY
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[4].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      horseshoe(c, CX + d[0] * 10, 560 + d[1] * 8, 190 * M.lerp(.7, 1, M.seg(t, 0, .5, 'outBack')), { rot: Math.sin(info.t * 1.7) * .05, alpha: M.seg(t, 0, .3, 'linear') });
      key(c, 'Heavy horses still show at the Stampede', t, 790, { t0: .2, size: 98, maxW: 900, highlight: ['heavy', 'horses', 'stampede'], every: .12 });
      const y = 1150, X = [230, 790], prog = M.seg(t, .4, 1.6, 'inOutCubic');
      c.save(); c.strokeStyle = 'rgba(241,226,189,.35)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(X[0], y); c.lineTo(X[1], y); c.stroke();
      c.strokeStyle = GOLD; c.beginPath(); c.moveTo(X[0], y); c.lineTo(M.lerp(X[0], X[1], prog), y); c.stroke();
      [['1909', 0], ['TODAY', 1]].forEach(([s, i]) => { const on = prog >= i - .001; c.fillStyle = on ? GOLD : '#5d4a2c'; c.beginPath(); c.arc(X[i], y, 18, 0, 7); c.fill(); M.text(c, s, X[i], y + 36, { size: 50, weight: 800, align: 'center', color: on ? CREAM : '#8f7f5e' }); });
      c.restore();
      credit(c, 'Source: Calgary Stampede, Heavy Horse Show (2026 show, July 3-6)'); vfx(c, info);
  } },
  // 5 CLOSING QUESTION (spoken; no end card)
  { dur: sc[5].sceneDur, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[5].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10, ring: .09 });
      c.save(); c.globalAlpha = .55 * M.seg(t, 0, .6, 'linear'); horseshoe(c, CX - 170, 1610, 150, { rot: -.2 }); clock(c, CX + 190, 1620, 120, 10, 9, tickSec(info.t) + 34, {}); c.restore();
      M.closer(c, 'Would you dress up for a horse show? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['horse', 'show?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 6;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1478, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle and projector hum are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -10 }, { t: .45, sfx: 'tick', gain: -5 }, { t: 1.00, sfx: 'tick', gain: -5 }, { t: 2.00, sfx: 'tick', gain: -5 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'pop', gain: -13 }, { t: T(1) + 2.4, sfx: 'thud', gain: -13 },
  { t: T(2) + .0, sfx: 'pop', gain: -13 }, { t: T(2) + 1.3, sfx: 'pop', gain: -15 }, { t: T(2) + 1.52, sfx: 'pop', gain: -15 }, { t: T(2) + 1.74, sfx: 'pop', gain: -15 }, { t: T(2) + 1.96, sfx: 'pop', gain: -15 }, { t: T(2) + 4.2, sfx: 'whoosh', gain: -18 }, { t: T(2) + 4.45, sfx: 'thud', gain: -12 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .3, sfx: 'swell', gain: -19 }, { t: T(3) + 2.45, sfx: 'thud', gain: -12 }, { t: T(3) + 4.6, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .1, sfx: 'ping', gain: -14 }, { t: T(4) + .5, sfx: 'ticks', dur: .9, gain: -11 },
  { t: T(5) - .1, sfx: 'swell', gain: -15 }, { t: T(5) + 1.0, sfx: 'tick', gain: -8 }, { t: T(5) + 2.0, sfx: 'tick', gain: -8 }, { t: T(5) + 3.0, sfx: 'tick', gain: -8 }, { t: T(5) + 4.0, sfx: 'tick', gain: -9 },
];
