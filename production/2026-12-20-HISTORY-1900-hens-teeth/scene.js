/* Calgary Insight · CALGARY, ON THIS DAY: Dec 20, 1900 ("Calgary had almost no empty houses.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read), a drawn hen and prairie cottages, 2026 vacancy towers.
 * Scan: The Weekly Herald (Calgary), Thu Dec 20, 1900, p. 1 nameplate (assets/masthead.jpg), p. 7 "Calgary's New Buildings" heading (assets/head.jpg) and first two paragraphs (assets/item.jpg, 2.2x), IA CAH_1900122001, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-20-HISTORY-1900-hens-teeth.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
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


// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }

// ================= story: Dec 20, 1900: empty houses "scarcer than hen's teeth" =================
const DUR = [4.949, 3.307, 7.979, 6.267, 8.251, 3.723, 5.804, 4.032];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen hundred, Calgary had almost no empty houses.", "The Weekly Herald said they were scarcer than hen's teeth.", "A hundred and twenty-six years ago today, it said people arrived nearly every day, and generally searched in vain.", "Its tip? Build eight hundred dollar cottages, and rent them at ten dollars a month.", "Now the twist. This month, a national report gave Calgary the highest rental vacancy rate of Canada's big cities.", "About one in fifteen rental apartments was vacant.", "And ten dollars a month? The average two-bedroom is now about nineteen hundred.", "Is it easy to find a home in Calgary now, yes or no?"];
const SEGF = [[[0, "On this day in nineteen hundred,"], [.42, "Calgary had almost no empty houses."]],
  [[0, "The Weekly Herald said they were scarcer than hen's teeth."]],
  [[0, "A hundred and twenty-six years ago today,"], [.37, "it said people arrived nearly every day,"], [.7, "and generally searched in vain."]],
  [[0, "Its tip? Build eight hundred dollar cottages,"], [.57, "and rent them at ten dollars a month."]],
  [[0, "Now the twist."], [.18, "This month, a national report gave Calgary"], [.53, "the highest rental vacancy rate of Canada's big cities."]],
  [[0, "About one in fifteen rental apartments was vacant."]],
  [[0, "And ten dollars a month?"], [.34, "The average two-bedroom is now about nineteen hundred."]], [[0, ""]]];
const SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "The Weekly Herald, Calgary, Dec 20, 1900, p. 7 · Peel's Prairie Provinces, U of A / Internet Archive";
const CMHC = 'Source: CMHC, 2026 Rental Market Report (Dec 8, 2026)';

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 20, 1900', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y, s) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -40, 940, 80, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 36, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => { c.save(); c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, 206, 36, 8); c.fill(); M.text(c, s, x, y, { size: 22, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };

// ---------- scan images and highlight boxes (pixels of the assets) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0); for (const [k, f] of [['mast', 'assets/masthead.jpg'], ['item', 'assets/item.jpg'], ['head', 'assets/head.jpg']]) IMG[k] = await M.loadImage(f); };
const HL = { date: [[436, 396, 1966, 466]], head: [[88, 70, 1056, 148]],
  teeth: [[48, 1088, 1256, 1148], [42, 1156, 964, 1218]],
  vain: [[100, 1216, 1244, 1276], [42, 1280, 1248, 1342], [40, 1346, 636, 1410]],
  tip: [[858, 1408, 1242, 1468], [40, 1470, 1240, 1534], [40, 1530, 1240, 1592], [36, 1594, 874, 1654]] };

// tone helper: one palette, black and white in the hook, sepia after it
const tone = (mono, r, g, b, a = 1) => { if (!mono) return `rgba(${r},${g},${b},${a})`; const v = Math.round(.35 * r + .5 * g + .15 * b); return `rgba(${v},${v},${v},${a})`; };

// ---------- prairie cottage, front view (w = wall width); build 0..1 raises it in steps ----------
function cottage(c, x, y, w, o = {}) { const m = o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), b = o.build ?? 1, h = w * .52, q = (a, z) => Math.max(0, Math.min(1, (b - a) / (z - a))); c.save(); c.translate(x, y);
  if (b < 1) { const f = q(0, .25); c.strokeStyle = T(196, 150, 90); c.lineWidth = w * .016; for (let i = 0; i <= 8; i++) { const p = Math.max(0, Math.min(1, f * 9 - i)); if (p > 0) { const X = -w / 2 + i * w / 8; c.beginPath(); c.moveTo(X, 0); c.lineTo(X, -h * p); c.stroke(); } } if (f > .95) { c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(w / 2, -h); c.stroke(); }
    const r = q(.22, .42); if (r > 0) { c.beginPath(); for (let i = 0; i <= 4; i++) { const u = i / 4; c.moveTo(-w * .5 * (1 - u * .0) + i * w / 4, -h); c.lineTo(0, -h - w * .3 * r); } c.stroke(); } }
  const wp = q(.4, .66); if (wp > 0) { c.save(); c.beginPath(); c.rect(-w / 2 - 4, -h * wp, w + 8, h * wp + 4); c.clip(); const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, T(214, 188, 142)); g.addColorStop(1, T(150, 118, 76)); c.fillStyle = g; c.fillRect(-w / 2, -h, w, h); c.strokeStyle = T(70, 44, 20, .45); c.lineWidth = Math.max(1, w * .006); for (let i = 1; i < 11; i++) { c.beginPath(); c.moveTo(-w / 2, -h * i / 11); c.lineTo(w / 2, -h * i / 11); c.stroke(); } c.restore(); }
  const rp = q(.62, .8); if (rp > 0) { c.save(); c.globalAlpha *= rp; c.translate(0, (1 - rp) * -w * .2); const ov = w * .07, g = c.createLinearGradient(0, -h - w * .34, 0, -h); g.addColorStop(0, T(98, 62, 34)); g.addColorStop(1, T(58, 34, 16)); c.fillStyle = T(186, 156, 108); c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(0, -h - w * .3); c.lineTo(w / 2, -h); c.fill(); c.strokeStyle = g; c.lineWidth = w * .07; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(-w / 2 - ov, -h + w * .03); c.lineTo(0, -h - w * .32); c.lineTo(w / 2 + ov, -h + w * .03); c.stroke(); c.fillStyle = T(120, 66, 40); c.fillRect(w * .2, -h - w * .34, w * .09, w * .2); c.restore(); }
  const dp = q(.8, .96); if (dp > 0) { c.save(); c.globalAlpha *= dp; c.fillStyle = T(72, 40, 18); c.fillRect(-w * .07, -h * .66, w * .14, h * .66); c.fillStyle = T(220, 180, 100); c.beginPath(); c.arc(w * .045, -h * .32, w * .008, 0, 7); c.fill();
    for (const sx of [-1, 1]) { const X = sx * w * .29, W1 = w * .17, H1 = h * .36, Y = -h * .66; const lit = o.lit ?? 1; c.save(); if (lit > 0) { c.shadowColor = T(255, 206, 110, .9 * lit); c.shadowBlur = w * .09 * (o.glow ?? 1); } c.fillStyle = lit > 0 ? T(255, 214, 126) : T(40, 30, 22); c.fillRect(X - W1 / 2, Y, W1, H1); c.restore(); c.strokeStyle = T(240, 228, 200); c.lineWidth = w * .013; c.strokeRect(X - W1 / 2, Y, W1, H1); c.beginPath(); c.moveTo(X, Y); c.lineTo(X, Y + H1); c.moveTo(X - W1 / 2, Y + H1 / 2); c.lineTo(X + W1 / 2, Y + H1 / 2); c.stroke(); } c.restore();
    if (o.smoke !== undefined) for (let i = 0; i < 6; i++) { const u = ((o.smoke * .22 + i / 6) % 1); c.fillStyle = T(230, 220, 200, .26 * (1 - u)); c.beginPath(); c.arc(w * .245 + u * w * .22 + Math.sin(u * 6 + i) * w * .02, -h - w * .36 - u * w * .42, w * (.03 + u * .07), 0, 7); c.fill(); } }
  c.restore(); }

// ---------- the hen, facing right. Origin = centre of the head; R = head radius ----------
let FEATH = {};
function hen(c, x, y, R, o = {}) { const m = o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), op = o.open || 0, tilt = o.tilt || 0; c.save(); c.translate(x, y); c.scale(R / 100, R / 100);
  const body = () => { c.beginPath(); c.moveTo(62, 60); c.bezierCurveTo(130, 170, 235, 300, 250, 470); c.bezierCurveTo(262, 640, 170, 800, 40, 900); c.lineTo(-620, 900); c.bezierCurveTo(-700, 700, -745, 560, -770, 330); c.bezierCurveTo(-730, 350, -650, 420, -560, 440); c.bezierCurveTo(-420, 450, -250, 330, -150, 120); c.bezierCurveTo(-130, 70, -110, 40, -92, 0); c.closePath(); };
  // tail feathers
  for (let i = 0; i < 6; i++) { c.save(); c.translate(-600, 520); c.rotate(-.95 + i * .2); const g = c.createLinearGradient(0, 0, -40, -380); g.addColorStop(0, T(120, 66, 26)); g.addColorStop(1, T(44, 22, 10)); c.fillStyle = g; c.strokeStyle = T(20, 10, 4, .7); c.lineWidth = 4; c.beginPath(); c.moveTo(-34, 40); c.bezierCurveTo(-90, -140, -70, -330, -10, -400); c.bezierCurveTo(46, -320, 60, -140, 34, 40); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 50; body(); let g = c.createLinearGradient(-500, 0, 260, 300); g.addColorStop(0, T(116, 60, 22)); g.addColorStop(.55, T(176, 98, 40)); g.addColorStop(1, T(214, 142, 72)); c.fillStyle = g; c.fill(); c.restore();
  c.save(); body(); c.clip(); const r = M.rng(77);
  for (let row = 0; row < 21; row++) { const yy = 120 + row * 40, sz = 30 + Math.min(row, 10) * 2.2; for (let i = -26; i < 14; i++) { const X = i * 36 + (row % 2) * 18 + (r() - .5) * 8, Y = yy + (r() - .5) * 8, k = r(); const base = M.clamp ? Math.max(0, Math.min(1, (X + 700) / 950)) : .5; c.fillStyle = T(110 + base * 110 + k * 26, 56 + base * 84 + k * 18, 20 + base * 46 + k * 12); c.beginPath(); c.moveTo(X - sz * .62, Y - sz * .3); c.bezierCurveTo(X - sz * .7, Y + sz * .8, X + sz * .7, Y + sz * .8, X + sz * .62, Y - sz * .3); c.fill(); c.strokeStyle = T(50, 24, 8, .5); c.lineWidth = 2.6; c.stroke(); c.strokeStyle = T(255, 220, 160, .22); c.lineWidth = 2; c.beginPath(); c.moveTo(X, Y - sz * .2); c.lineTo(X, Y + sz * .36); c.stroke(); } }
  // hackle feathers (neck)
  for (let i = 0; i < 190; i++) { const u = r(), v = r(), X = M.lerp(-100 - u * 110, 60 + u * 110, v), Y = 40 + u * 250, L = 70 + r() * 50, dx = (v - .5) * 60; c.strokeStyle = i % 3 ? T(228, 158, 80, .85) : T(140, 76, 30, .8); c.lineWidth = 5 + r() * 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo(X + dx * .4, Y + L * .5, X + dx, Y + L); c.stroke(); }
  g = c.createLinearGradient(0, 200, 0, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(-900, 0, 1300, 1000);
  // wing
  c.save(); c.translate(-190, 520); c.rotate(.12); g = c.createLinearGradient(-300, 0, 200, 0); g.addColorStop(0, T(84, 42, 16)); g.addColorStop(1, T(168, 94, 40)); c.fillStyle = g; c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 26; c.beginPath(); c.moveTo(190, -60); c.bezierCurveTo(150, 130, -80, 220, -380, 120); c.bezierCurveTo(-330, -30, -80, -170, 190, -60); c.fill(); c.shadowColor = 'transparent'; for (let i = 0; i < 7; i++) { c.strokeStyle = T(44, 20, 6, .6); c.lineWidth = 5; c.beginPath(); c.moveTo(130 - i * 18, -40 + i * 20); c.bezierCurveTo(20 - i * 20, 60 + i * 12, -160, 90 + i * 10, -360 + i * 26, 110 + i * 6); c.stroke(); } c.restore(); c.restore();
  // head (tilts a little)
  c.rotate(tilt);
  c.fillStyle = T(200, 44, 34); c.strokeStyle = T(96, 12, 8, .8); c.lineWidth = 4;                                  // comb
  c.beginPath(); c.moveTo(-72, -58); c.bezierCurveTo(-120, -110, -104, -150, -70, -128); c.bezierCurveTo(-74, -180, -30, -196, -20, -146); c.bezierCurveTo(-8, -204, 42, -196, 38, -142); c.bezierCurveTo(64, -176, 100, -140, 70, -70); c.closePath(); c.fill(); c.stroke();
  g = c.createRadialGradient(-20, -40, 10, 0, 0, 120); g.addColorStop(0, T(232, 168, 96)); g.addColorStop(1, T(168, 92, 38)); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 98, 96, 0, 0, 7); c.fill();
  for (let i = 0; i < 60; i++) { const a = r() * 6.28, q = r() * 86; c.strokeStyle = T(120, 62, 24, .5); c.lineWidth = 3; const X = Math.cos(a) * q, Y = Math.sin(a) * q; c.beginPath(); c.moveTo(X, Y); c.lineTo(X - 14, Y + 8); c.stroke(); }
  // beak: the two halves swing open
  const up = -.1 - op * .34, dn = .1 + op * .5;
  if (op > .02) { c.fillStyle = T(86, 16, 20); c.beginPath(); c.moveTo(62, 6); c.lineTo(62 + 128 * Math.cos(up), 4 + 128 * Math.sin(up)); c.lineTo(62 + 112 * Math.cos(dn), 12 + 112 * Math.sin(dn)); c.closePath(); c.fill(); c.fillStyle = T(214, 98, 92); c.save(); c.translate(64, 12); c.rotate(dn * .55); c.beginPath(); c.ellipse(46, 2, 42, 9, 0, 0, 7); c.fill(); c.restore(); }
  for (const [s, a] of [[-1, up], [1, dn]]) { c.save(); c.translate(60, s < 0 ? 2 : 14); c.rotate(a); g = c.createLinearGradient(0, s * 40, 0, 0); g.addColorStop(0, T(250, 206, 96)); g.addColorStop(1, T(196, 132, 40)); c.fillStyle = g; c.strokeStyle = T(90, 54, 10, .8); c.lineWidth = 3.5; c.beginPath(); if (s < 0) { c.moveTo(-6, -46); c.bezierCurveTo(50, -50, 112, -26, 142, 12); c.lineTo(-6, 6); } else { c.moveTo(-8, -4); c.lineTo(112, -2); c.bezierCurveTo(90, 26, 40, 34, -8, 30); } c.closePath(); c.fill(); c.stroke(); if (s < 0) { c.fillStyle = T(90, 54, 10); c.beginPath(); c.ellipse(38, -24, 8, 4, .3, 0, 7); c.fill(); } c.restore(); }
  // wattle and eye
  c.fillStyle = T(200, 44, 34); c.strokeStyle = T(96, 12, 8, .8); c.lineWidth = 4; c.save(); c.translate(46, 44 + op * 14); c.rotate(Math.sin(o.sway || 0) * .08); c.beginPath(); c.moveTo(-22, -6); c.bezierCurveTo(-44, 70, -8, 116, 14, 104); c.bezierCurveTo(44, 92, 34, 30, 22, -8); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle = T(206, 70, 50); c.beginPath(); c.ellipse(28, -14, 44, 38, 0, 0, 7); c.fill(); c.fillStyle = T(250, 190, 60); c.beginPath(); c.arc(28, -20, 24, 0, 7); c.fill(); const bl = o.blink ? .12 : 1; c.fillStyle = '#0c0805'; c.beginPath(); c.ellipse(31, -20, 13, 13 * bl, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(36, -26, 5, 0, 7); c.fill();
  c.restore(); }

// ---------- winter-evening yard behind the hen (full frame) ----------
function yard(c, t, mono) { const T = (r, g, b, a) => tone(mono, r, g, b, a); let g = c.createLinearGradient(0, 0, 0, 1260); g.addColorStop(0, T(104, 78, 48)); g.addColorStop(.6, T(128, 92, 52)); g.addColorStop(1, T(206, 160, 92)); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = T(120, 88, 48); c.beginPath(); c.moveTo(0, 1240); for (let x = 0; x <= W; x += 20) c.lineTo(x, 1170 - 34 * Math.sin(x * .004 + 1) - 9 * Math.sin(x * .02)); c.lineTo(W, 1260); c.fill();
  g = c.createLinearGradient(0, 1200, 0, H); g.addColorStop(0, T(122, 88, 46)); g.addColorStop(1, T(34, 20, 8)); c.fillStyle = g; c.fillRect(0, 1216, W, H - 1216); const r = M.rng(5); for (let i = 0; i < 260; i++) { const x = r() * W, y = 1230 + r() * r() * 690; c.strokeStyle = [T(220, 180, 110, .4), T(50, 30, 12, .5)][i % 2]; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 24, y - 10 - (y - 1230) * .05); c.stroke(); } }
function hookArt(c, t, o = {}) { const z = o.thumb ? 1 : 1 + .022 * t, mono = !o.sepia; c.save(); c.translate(CX, 1250); c.scale(z, z); c.translate(-CX, -1250); yard(c, t, mono); cottage(c, 262, 1300, 470, { mono, smoke: t + 3, glow: .8 });
  const op = o.thumb ? 1 : o.sepia ? Math.max(0, Math.sin(t * 2.2)) * .5 : M.seg(t, .55, 1.15, 'outBack') * (.94 + .06 * Math.sin(t * 22)), tilt = o.thumb ? -.1 : M.lerp(.1, -.1, M.seg(t, 0, .9, 'inOutCubic')) + Math.sin(t * 3) * .012;
  hen(c, 760, 1060 + Math.sin(t * 4) * 3, 128, { mono, open: op, tilt, sway: t * 8, blink: !o.thumb && t > .3 && t < .42 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(0,0,0,.3)'); g.addColorStop(.3, 'rgba(0,0,0,.5)'); g.addColorStop(.75, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
  const p = M.seg(T, 1.5, 1.72, 'inCubic'); if (p > 0) { c.save(); c.translate(CX - 10, 1370); c.rotate(-.06); const k = M.lerp(2.1, 1, p); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 2); M.rr(c, -455, -126, 910, 252, 18); c.fillStyle = 'rgba(250,244,230,.95)'; c.fill(); c.strokeStyle = '#a3241a'; c.lineWidth = 12; c.stroke(); M.text(c, '“SCARCER THAN', 0, -52, { size: 100, weight: 800, align: 'center', base: 'middle', color: '#a3241a', shadow: false }); M.text(c, 'HEN’S TEETH”', 0, 56, { size: 112, weight: 800, align: 'center', base: 'middle', color: '#a3241a', shadow: false }); c.restore(); }
  st(c, 'ON THIS DAY IN CALGARY', CX, 306, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 20, 1900', CX, 376, { size: 134, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'Calgary had almost', T, CX, 562, { t0: -.7, every: .05, size: 90, maxW: 1060, color: '#f4f4f4' });
  M.kinetic(c, 'no empty houses.', T, CX, 668, { t0: -.7, every: .05, size: 106, maxW: 1060, color: GOLD }); }

// ---------- scene 2: a street of lit cottages; newcomers with bags walk past (silhouettes) ----------
function walker(c, x, y, h, t, ph) { c.save(); c.translate(x, y); const k = h / 100; c.scale(k, k); const s = Math.sin(t * 5 + ph); c.fillStyle = c.strokeStyle = '#140b04'; c.lineCap = 'round'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -46); c.lineTo(s * 14, 0); c.moveTo(0, -46); c.lineTo(-s * 14, 0); c.stroke(); M.rr(c, -13, -82, 26, 46, 9); c.fill(); c.beginPath(); c.arc(1, -92, 9, 0, 7); c.fill(); c.fillRect(-14, -101, 30, 4); M.rr(c, -9, -113, 19, 13, 4); c.fill(); c.lineWidth = 6; c.beginPath(); c.moveTo(4, -76); c.lineTo(14, -44); c.stroke(); M.rr(c, 5, -44, 24, 17, 3); c.fill(); c.restore(); }
function street(c, t) { let g = c.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#150c05'); g.addColorStop(.6, '#3b2612'); g.addColorStop(1, '#8a6130'); c.fillStyle = g; c.fillRect(0, 0, W, H); g = c.createLinearGradient(0, 1200, 0, H); g.addColorStop(0, '#5a3c1c'); g.addColorStop(1, '#160c05'); c.fillStyle = g; c.fillRect(0, 1200, W, H - 1200); const off = t * 46; for (let i = 0; i < 6; i++) cottage(c, 120 + i * 400 - off, 1216, 320, { smoke: t + i * 1.7, glow: .7 }); const R = M.rng(21); for (let i = 0; i < 150; i++) { const x = R() * 1300 - (off * 1.15) % 1300, y = 1290 + R() * 600; c.fillStyle = `rgba(${R() < .5 ? '20,10,4' : '200,150,84'},.3)`; c.fillRect(x < -60 ? x + 1300 : x, y, 30 + R() * 60, 4); } for (let i = 0; i < 4; i++) walker(c, -60 + i * 250 + t * 84, 1262 + (i % 2) * 16, 178 - (i % 2) * 12, t, i * 1.9); const fo = (t * 120) % 92; for (const y of [1730, 1830]) { c.fillStyle = '#2c1a0b'; c.fillRect(0, y, W, 26); } for (let x = -92 - fo; x < W + 92; x += 92) { c.fillStyle = '#4a2e14'; c.beginPath(); c.moveTo(x, H); c.lineTo(x, 1660); c.lineTo(x + 29, 1624); c.lineTo(x + 58, 1660); c.lineTo(x + 58, H); c.fill(); c.fillStyle = 'rgba(255,210,140,.1)'; c.fillRect(x, 1660, 8, H); } }

// ---------- scene 4: seven towers as tall as each city's vacancy rate ----------
const CITIES = [['Halifax', 2.5], ['Toronto', 3.6], ['Vancouver', 3.6], ['Ottawa', 3.8], ['Montréal', 5.0], ['Edmonton', 5.1], ['Calgary', 6.6]];
function nightSky(c, seed = 3) { const g = c.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#0f0904'); g.addColorStop(.7, '#38230f'); g.addColorStop(1, '#7a5426'); c.fillStyle = g; c.fillRect(0, 0, W, H); const r = M.rng(seed); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,236,196,${.15 + r() * .5})`; c.fillRect(r() * W, r() * 760, 2 + r() * 2, 2 + r() * 2); } }
function towers(c, t, D) { nightSky(c); const base = 1232, u = 102, w = 130, gap = 12, x0 = CX - (7 * w + 6 * gap) / 2; const r0 = M.rng(8); for (let i = 0; i < 26; i++) { const bw = 40 + r0() * 70, bh = 80 + r0() * 210; c.fillStyle = 'rgba(30,18,8,.75)'; c.fillRect(i * 44 - 20, base - bh, bw, bh + 10); }
  c.fillStyle = '#1a0f06'; c.fillRect(0, base, W, H - base); CITIES.forEach(([nm, v], i) => { const last = i === 6, a = last ? D * .5 : D * .17 + i * D * .035, p = M.seg(t, a, a + (last ? D * .2 : .6), last ? 'inOutCubic' : 'outCubic'); if (p <= 0) return; const h = v * u * p, x = x0 + i * (w + gap), y = base - h; let g = c.createLinearGradient(x, 0, x + w, 0); if (last) { g.addColorStop(0, '#f6c34c'); g.addColorStop(1, '#c98a1c'); } else { g.addColorStop(0, '#8a6a42'); g.addColorStop(1, '#5c4224'); } c.save(); c.shadowColor = last ? 'rgba(255,196,70,.6)' : 'rgba(0,0,0,.6)'; c.shadowBlur = last ? 40 : 16; c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); const r = M.rng(i * 31 + 5); for (let yy = base - 40; yy > base - v * u; yy -= 42) for (let k = 0; k < 2; k++) { c.fillStyle = last ? (r() < .5 ? 'rgba(90,48,6,.35)' : 'rgba(255,246,214,.5)') : (r() < .4 ? 'rgba(255,214,130,.55)' : 'rgba(20,12,6,.45)'); c.fillRect(x + (k ? w - 32 : 12), yy, 20, 24); } c.restore();
    if (h > 190) { const al = Math.min(1, (h - 190) / 50); c.save(); c.globalAlpha *= al; c.translate(x + w / 2, base - 16); c.rotate(-Math.PI / 2); M.text(c, nm, 0, 2, { size: last ? 58 : 46, weight: 800, align: 'left', base: 'middle', color: last ? INK : '#fff6dd', shadow: last ? false : 6 }); c.restore(); }
    if (v * p > 1.2) M.text(c, (v * p).toFixed(1) + '%', x + w / 2, y - 14, { size: last ? 64 : 44, weight: 800, align: 'center', base: 'bottom', color: last ? GOLD : CREAM }); });
  // wet street: a faded mirror of the towers fills the frame to the bottom
  c.save(); c.beginPath(); c.rect(0, base, W, H - base); c.clip(); c.globalAlpha = .2; c.translate(0, base * 2); c.scale(1, -1); c.drawImage(c.canvas, 0, base - 690, W, 690, 0, base - 690, W, 690); c.restore(); const g = c.createLinearGradient(0, base, 0, H); g.addColorStop(0, 'rgba(12,7,3,.15)'); g.addColorStop(1, 'rgba(70,46,22,.75)'); c.fillStyle = g; c.fillRect(0, base, W, H - base); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(12,7,3,.4)'; c.fillRect(0, base + 10 + i * 17, W, 3 + (i % 3)); } c.fillStyle = '#d7b478'; c.fillRect(0, base, W, 5); }

// ---------- scene 5: fifteen windows fill the frame; one goes dark ----------
function wall(c, t, D) { const cw = W / 3, ch = H / 5, r = M.rng(15); c.fillStyle = '#6b4526'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 24) for (let x = -(y / 24 % 2) * 30; x < W; x += 60) { const k = r(); c.fillStyle = `rgba(${90 + k * 60},${54 + k * 34},${26 + k * 20},.9)`; c.fillRect(x + 1.5, y + 1.5, 57, 21); }
  const off = M.seg(t, D * .3, D * .42, 'linear'); for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) { const x = i * cw + cw / 2, y = j * ch + ch / 2, w = 236, h = 268, dark = i === 1 && j === 2, li = dark ? 1 - off : 1; c.save(); c.translate(x, y); c.shadowColor = `rgba(255,200,100,${.7 * li})`; c.shadowBlur = 46; c.fillStyle = '#1a120c'; c.fillRect(-w / 2, -h / 2, w, h); c.shadowColor = 'transparent'; c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.globalAlpha = li; let g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#ffe3a0'); g.addColorStop(1, '#e79f42'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h);
      const kind = (i * 2 + j * 3) % 5; c.fillStyle = 'rgba(90,44,14,.8)'; if (kind === 0) { c.beginPath(); c.moveTo(0, -60); c.lineTo(52, 60); c.lineTo(-52, 60); c.fill(); c.fillRect(-9, 60, 18, 40); for (let q = 0; q < 7; q++) { c.fillStyle = Math.sin(t * 7 + q * 2) > 0 ? '#fff3c4' : '#c23a24'; c.beginPath(); c.arc(Math.sin(q * 2.4) * (8 + q * 5), -34 + q * 14, 6, 0, 7); c.fill(); } } else if (kind === 1) { c.fillRect(-30, 20, 60, 120); c.beginPath(); c.moveTo(-50, 24); c.lineTo(-26, -40); c.lineTo(26, -40); c.lineTo(50, 24); c.fill(); } else if (kind === 2) { c.beginPath(); c.arc(0, 0, 32, 0, 7); c.fill(); M.rr(c, -56, 36, 112, 140, 40); c.fill(); } else if (kind === 3) { M.rr(c, -80, 50, 160, 90, 22); c.fill(); M.rr(c, -62, 6, 124, 70, 18); c.fill(); } else { c.fillRect(-40, 70, 80, 70); for (let q = -3; q <= 3; q++) { c.save(); c.translate(0, 74); c.rotate(q * .3); c.beginPath(); c.ellipse(0, -56, 12, 58, 0, 0, 7); c.fill(); c.restore(); } }
      c.fillStyle = 'rgba(150,60,30,.55)'; c.fillRect(-w / 2, -h / 2, 42, h); c.fillRect(w / 2 - 42, -h / 2, 42, h); c.restore(); if (dark && off > 0) { c.globalAlpha = off; c.fillStyle = 'rgba(120,150,190,.12)'; c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-20, -h / 2); c.lineTo(50, -h / 2); c.lineTo(-50, h / 2); c.fill(); c.globalAlpha = 1; }
      c.strokeStyle = dark && off > .5 ? GOLD : '#e9d7b0'; c.lineWidth = 14; c.strokeRect(-w / 2, -h / 2, w, h); c.lineWidth = 8; c.beginPath(); c.moveTo(0, -h / 2); c.lineTo(0, h / 2); c.moveTo(-w / 2, -20); c.lineTo(w / 2, -20); c.stroke(); c.fillStyle = '#d7c193'; c.fillRect(-w / 2 - 18, h / 2 + 4, w + 36, 18);
      if (dark) { const p = M.seg(t, D * .42, D * .52, 'outBack'); if (p > 0) { c.save(); c.scale(p, p); c.rotate(-.05); M.rr(c, -122, -42, 244, 84, 10); c.fillStyle = CREAM; c.fill(); c.strokeStyle = RUST; c.lineWidth = 7; c.stroke(); M.text(c, 'VACANT', 0, 3, { size: 54, weight: 800, align: 'center', base: 'middle', color: RUST, shadow: false }); c.restore(); } } c.restore(); }
  const g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, 'rgba(12,7,3,.75)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 520); }

// ---------- scene 6: a rent ledger fills the frame ----------
function ledger(c, t, D) { c.fillStyle = '#efe3c6'; c.fillRect(0, 0, W, H); const r = M.rng(9); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(120,90,40,${r() * .07})`; c.fillRect(r() * W, r() * H, 40 + r() * 160, 2 + r() * 3); } for (let y = 60; y < H; y += 92) { c.fillStyle = 'rgba(80,110,130,.35)'; c.fillRect(0, y, W, 3); } c.fillStyle = 'rgba(170,50,40,.5)'; c.fillRect(56, 0, 4, H); c.fillRect(68, 0, 3, H); let g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(90,60,20,.4)'); g.addColorStop(.14, 'rgba(90,60,20,0)'); g.addColorStop(.88, 'rgba(90,60,20,0)'); g.addColorStop(1, 'rgba(90,60,20,.4)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  feather(c, 660, 1700, 620, -1.15, 1); const row = (a, y, yr, nm, val, col) => { if (a <= 0) return; c.save(); c.beginPath(); c.rect(0, y - 10, W * a, 420); c.clip(); st(c, yr, 96, y, { size: 96, align: 'left', color: col, shadow: false }); M.text(c, nm, 96, y + 116, { size: 50, weight: 700, color: INK, shadow: false }); st(c, val, 96, y + 184, { size: 176, align: 'left', color: col, shadow: false }); c.font = serif(176); const w = c.measureText(val).width; M.text(c, 'a month', 96 + w + 26, y + 292, { size: 58, weight: 700, color: INK, shadow: false }); c.restore(); };
  row(M.seg(t, .1, .7, 'inOutSine'), 316, '1900', 'an $800 cottage, rented at', '$10', INK); c.fillStyle = 'rgba(36,23,11,.5)'; c.fillRect(96, 728, 840, 5); const k = M.seg(t, D * .42, D * .72, 'inOutCubic'); row(M.seg(t, D * .34, D * .48, 'inOutSine'), 762, '2026', 'average two-bedroom apartment', '$' + Math.round(M.lerp(10, 1913, k)).toLocaleString('en-CA'), RUST); return k; }

// loose hen feathers lying on the desk (lower part of the two scan scenes)
function feather(c, x, y, L, rot, k) { c.save(); c.translate(x, y); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 26; c.shadowOffsetY = 12; const g = c.createLinearGradient(0, -L / 2, 0, L / 2); g.addColorStop(0, k ? '#e3b277' : '#b06a30'); g.addColorStop(.7, k ? '#b67838' : '#74401a'); g.addColorStop(1, '#efe0c0'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -L / 2); c.bezierCurveTo(L * .2, -L * .34, L * .17, L * .18, 0, L * .4); c.bezierCurveTo(-L * .17, L * .18, -L * .2, -L * .34, 0, -L / 2); c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(50,24,8,.35)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const v = -L * .42 + i * L * .03, w = L * .13 * Math.sin((i + 2) / 29 * Math.PI); c.beginPath(); c.moveTo(0, v + L * .04); c.lineTo(w, v - L * .01); c.moveTo(0, v + L * .04); c.lineTo(-w, v - L * .01); c.stroke(); } c.strokeStyle = '#f3e6c8'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -L * .44); c.quadraticCurveTo(L * .02, 0, 0, L * .54); c.stroke(); c.restore(); }
const feathers = (c, t, s) => { [[170, 1690, 420, 1.1, 0], [520, 1800, 520, -1.25, 1], [900, 1660, 440, .5, 0], [1010, 1880, 380, -.7, 1]].forEach(([x, y, L, a, k], i) => feather(c, x + Math.sin(t * .6 + i) * 5 + s * 30, y, L, a + s * .3 + Math.sin(t * .8 + i * 2) * .02, k)); dl(c, 'feathers: drawn', 60, 1860); };
window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: (c, t) => {
    hookArt(c, 2.0, { thumb: true }); hookText(c, 2.0, { thumb: true }); dateChip(c, 1, true); c.fillStyle = 'rgba(0,0,0,.55)'; M.rr(c, CX - 215, 1752, 430, 100, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1770, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1802, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info, k = 0) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); feathers(c, info.t, k); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [, sy, sw, sh] = o.src;
    const a = { src: o.src, cx: CX + 26 + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }; scanClip(c, IMG[o.img || 'item'], a); return a; };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .33 }, scenes: [
  // 0a HOOK (black and white: the hen opens her beak)
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1620); vfx(c, info); } },
  // 0b THE PAPER
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info);
      const a = M.seg(t, 0, .4, 'outBack'), pk = M.seg(t, .2, 1.0, 'inOutCubic'), zm = M.lerp(.405, .425, pk) * M.lerp(1.3, 1, a);
      scanClip(c, IMG.mast, { cx: CX + 28 + d[0] * 8, cy: 740 + d[1] * 12, zoom: zm, fx: 1270, fy: 240, rot: -.012, alpha: Math.min(1, a * 2.5), seed: 3, hl: [[HL.date, H_(t, .55, 1.1)]] });
      paperTag(c, M.seg(t, .15, .45, 'linear'), 520, 'THE WEEKLY HERALD · CALGARY'); key(c, 'Thursday, Dec 20, 1900', t, 960, { t0: .25, size: 72, maxW: 960, every: .05, color: CREAM }); credit(c, CREDIT.replace('p. 7', 'p. 1')); vfx(c, info); } },
  // 1 HEN'S TEETH
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[1].sceneDur, d = desk(c, info, .6);
      clip(c, t, d, D, { img: 'head', src: [0, 0, 1140, 365], cy: 500, drop: [0, .35], z0: .9, z1: .915, rot: -.01, seed: 8, hl: [[HL.head, H_(t, .3, .7)]] });
      clip(c, t, d, D, { src: [0, 760, 1276, 462], cy: 890, drop: [.15, .55], z0: .81, z1: .835, hl: [[HL.teeth, H_(t, D * .42, D * .86)]] });
      pill(c, 'THE PAPER’S OWN WORDS', CX, 1148, M.seg(t, .7, 1, 'linear'), { size: 50, bg: GOLD }); credit(c); vfx(c, info); } },
  // 2 SEARCHED IN VAIN
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, d = drift(info.t, 1); street(c, t);
      clip(c, t, d, D, { src: [0, 1036, 1276, 388], cy: 620, z0: .835, z1: .815, rot: -.006, seed: 9, hl: [[HL.vain, H_(t, D * .38, D * .92)]] });
      pill(c, '126 YEARS AGO TODAY', CX, 322, M.seg(t, .1, .4, 'linear'), { size: 62 }); dl(c, 'drawn illustration', 60, 1514); credit(c); vfx(c, info); } },
  // 3 THE TIP: a cottage goes up
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, d = drift(info.t, 1); yard(c, t, false); cottage(c, CX, 1262, 560, { build: M.seg(t, .25, D * .78, 'linear'), smoke: t, glow: .6 });
      clip(c, t, d, D, { src: [0, 1404, 1276, 256], cy: 432, z0: .82, z1: .835, rot: .005, seed: 11, hl: [[HL.tip, H_(t, .3, D * .85)]] });
      pill(c, '$800 TO BUILD', CX, 572, M.seg(t, D * .28, D * .28 + .3, 'linear'), { size: 56 }); pill(c, '$10 A MONTH TO RENT', CX, 676, M.seg(t, D * .64, D * .64 + .3, 'linear'), { size: 56, bg: GOLD }); dl(c, 'drawn illustration', 60, 1514); credit(c); vfx(c, info); } },
  // 4 THE TWIST
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur; towers(c, t, D); pill(c, 'RENTAL VACANCY, FALL 2026', CX, 318, M.seg(t, .15, .45, 'linear'), { size: 56, bg: GOLD }); M.text(c, 'purpose-built rental apartments, metro areas', CX, 424, { size: 34, weight: 700, align: 'center', color: CREAM, alpha: M.seg(t, .4, .7, 'linear') }); credit(c, CMHC + ', Figure 1'); vfx(c, info); } },
  // 5 ONE IN FIFTEEN
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[5].sceneDur, z = 1 + .03 * t / D; c.save(); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960); wall(c, t, D); c.restore(); pill(c, '1 IN 15 VACANT', CX, 560, M.seg(t, D * .5, D * .5 + .3, 'linear'), { size: 96, bg: GOLD }); M.chip(c, 'purpose-built rentals, Calgary area, fall 2026', CX, 726, { align: 'center', size: 34, weight: 700, bg: '#140b04', color: CREAM, alpha: M.seg(t, D * .55, D * .7, 'linear') }); dl(c, 'drawn illustration', 60, 1514); credit(c, CMHC + ': 6.6%, or about 1 in 15'); vfx(c, info); } },
  // 6 THE RENT
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[6].sceneDur, z = 1 + .025 * t / D; c.save(); c.translate(CX, 760); c.scale(z, z); c.translate(-CX, -760); ledger(c, t, D); c.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(214,180,120,.35)'; c.fillRect(0, 0, W, H); c.restore();
      M.chip(c, 'not adjusted for inflation · 2026: purpose-built rental, Calgary area', CX, 1168, { align: 'center', size: 28, weight: 700, bg: '#24170b', color: CREAM, alpha: M.seg(t, D * .5, D * .62, 'linear') }); credit(c, 'Sources: The Weekly Herald, Dec 20, 1900, p. 7; CMHC, 2026 Rental Market Report'); vfx(c, info); } },
  // 7 CLOSING QUESTION
  { dur: sc[7].sceneDur, draw: (c, t, info) => { const D = sc[7].sceneDur; hookArt(c, t, { sepia: true }); c.fillStyle = 'rgba(12,7,3,.6)'; c.fillRect(0, 0, W, H); M.closer(c, 'Is it easy to find a home in Calgary now, yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['yes', 'no'] }); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 8; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); if (info.index >= 6) { c.fillStyle = 'rgba(16,9,3,.72)'; M.rr(c, 350, 128, 390, 94, 18); c.fill(); } M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1580, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector, cluck and hammer taps are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].sceneDur;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.70, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .4, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .35, sfx: 'thud', gain: -12 }, { t: T(1) + .75, sfx: 'pop', gain: -13 }, { t: T(2) + .1, sfx: 'pop', gain: -13 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -15 }, { t: T(3) + SD(3) * .28, sfx: 'pop', gain: -12 }, { t: T(3) + SD(3) * .64, sfx: 'pop', gain: -12 }, 
  { t: T(4) - .1, sfx: 'whoosh', gain: -14 }, { t: T(4) + SD(4) * .48, sfx: 'whoosh', gain: -11 }, { t: T(4) + SD(4) * .7, sfx: 'stamp', gain: -8 }, { t: T(5) - .1, sfx: 'whoosh', gain: -17 }, { t: T(5) + SD(5) * .36, sfx: 'thud', gain: -11 }, { t: T(5) + SD(5) * .5, sfx: 'pop', gain: -11 },
  { t: T(6) - .1, sfx: 'whoosh', gain: -16 }, { t: T(6) + SD(6) * .72, sfx: 'ping', gain: -10 }, { t: T(7) - .1, sfx: 'swell', gain: -15 } ];
