/* Calgary Insight · CALGARY, ON THIS DAY: Jan 2, 1912 (Edmonton Daily Bulletin, Morning Edition, p. 1, "Calgary Street Railway Profit."): "Calgary, Jan. 1—Though complete returns are not in yet, nevertheless it is known that the Calgary street railway owned by the city, made a profit over everything of $125,000. The street railway pays interest on investment, sinking fund taxes and every other charge."
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic early streetcar on a drawn winter street (no people, no real building, no lettering); a 1909 · 1912 · 1950 timeline; a today beat (Calgary Transit; Calgary Herald, Dec 3, 2026: fares earn back about 27 cents of every transit dollar).
 * Scan: Edmonton Daily Bulletin, Tue Jan 2, 1912, p. 1 (assets/cMast nameplate + date line, assets/cArt the item only); IA EDH_1912010201, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2027-01-02-HISTORY-1912-calgary-streetcar-profit.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

function scanClip(c, img, o) {
  if (!img || (o.alpha ?? 1) <= 0) return; const [sx, sy, sw, sh] = o.src || [0, 0, img.width, img.height];
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.translate(o.cx, o.cy); c.rotate(o.rot || 0); const z = o.zoom || 1; c.scale(z, z); c.translate(-((o.fx ?? sx + sw / 2) - sx), -((o.fy ?? sy + sh / 2) - sy));
  const m = 10 / z, r = M.rng(o.seed || 1903), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
  c.beginPath(); c.moveTo(X0 + j(), Y0 + j()); for (let x = X0 + step; x < X1; x += step) c.lineTo(x, Y0 + j()); c.lineTo(X1 + j(), Y0 + j());
  for (let y = Y0 + step; y < Y1; y += step) c.lineTo(X1 + j(), y); c.lineTo(X1 + j(), Y1 + j());
  for (let x = X1 - step; x > X0; x -= step) c.lineTo(x, Y1 + j()); c.lineTo(X0 + j(), Y1 + j());
  for (let y = Y1 - step; y > Y0; y -= step) c.lineTo(X0 + j(), y); c.closePath();
  c.save(); c.shadowColor = 'rgba(0,0,0,.75)'; c.shadowBlur = 40 / z; c.shadowOffsetY = 16 / z; c.fillStyle = PAPER; c.fill(); c.restore(); c.clip();
  c.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#f0dcae'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  const g = c.createRadialGradient(sw / 2, sh / 2, Math.min(sw, sh) * .2, sw / 2, sh / 2, Math.max(sw, sh) * .75); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,.35)'); c.fillStyle = g; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  for (const [rs, p] of (o.hl || [])) { if (p <= 0) continue; const n = rs.length; rs.forEach(([l, t, rr, b], k) => { const pp = Math.max(0, Math.min(1, p * n - k)); if (pp <= 0) return;
    c.fillStyle = 'rgba(255,196,40,.85)'; c.fillRect(l - sx, t - sy, (rr - l) * pp, b - t); }); }
  c.globalCompositeOperation = 'source-over'; c.restore();
}

// ---------- backdrop: dark desk, faint turning clock ring ----------
const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function bg(c, T, o = {}) {
  const g = c.createRadialGradient(CX, 760, 60, CX, 860, 1250);
  g.addColorStop(0, '#4a3520'); g.addColorStop(.55, '#22170c'); g.addColorStop(1, '#120a04'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + (o.dx || 0), 820 + (o.dy || 0)); c.rotate(T * .035); c.globalAlpha = .07; c.strokeStyle = CREAM; c.fillStyle = CREAM;
  c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 640, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 500, 0, 7); c.stroke();
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-2, -632, i % 5 ? 3 : 8, i % 5 ? 26 : 52); c.restore(); }
  c.font = serif(96, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { c.save(); c.rotate(i * Math.PI / 6); c.fillText(r, 0, -560); c.restore(); });
  c.restore();
}
function vfx(c, info) {
  const f = info.frame, r = M.rng(f * 131 + 7), fl = .035 + .05 * Math.abs(M.noise(f * .9)) + (r() < .06 ? .08 : 0);
  c.save(); c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H);
  const r2 = M.rng(Math.floor(f / 2) * 977 + 3), n = r2() < .75 ? 1 + Math.floor(r2() * 3) : 0;
  for (let i = 0; i < n; i++) { const x = r2() * W, a = .1 + r2() * .22; c.fillStyle = r2() < .7 ? `rgba(255,244,214,${a})` : `rgba(0,0,0,${a + .1})`; c.fillRect(x, 0, 1 + r2() * 2, H); }
  for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H, s = 1 + r() * 4; c.fillStyle = r() < .5 ? `rgba(0,0,0,${.35 + r() * .4})` : `rgba(255,244,214,${.25 + r() * .4})`; c.beginPath(); c.ellipse(x, y, s, s * (.5 + r()), r() * 3, 0, 7); c.fill(); }
  c.restore();
}
const drift = (t, a = 1, seed = 0) => M.drift(t, a, .3, seed);
const H_ = (t, a, b) => M.seg(t, a, b, 'linear');
const cl = v => Math.max(0, Math.min(1, v));
const tone = (mono, r, g, b, a = 1) => { if (!mono) return `rgba(${r},${g},${b},${a})`; const v = Math.round(.35 * r + .5 * g + .15 * b); return `rgba(${v},${v},${v},${a})`; };

function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = o.ink || GOLD; c.lineWidth = 9; M.rr(c, -w / 2, -64, w, 128, 14); c.fillStyle = o.bg || 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: o.ink || GOLD, tracking: .04, shadow: false }); c.restore(); }


// ================= story =================
const DUR = [5.306, 5.63, 6.154, 5.679, 6.005, 9.423, 3.19];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen twelve, Calgary's streetcars were reported to be making money.",
  "A hundred and fifteen years ago today, the Edmonton Bulletin printed this news from Calgary.",
  "The street railway, owned by the city, made a profit of a hundred and twenty-five thousand dollars.",
  "That was after paying interest, and every other charge. And the full returns weren't in yet.",
  "The streetcars had only started in nineteen oh nine. The last one ran in nineteen fifty.",
  "Today, that city system is Calgary Transit. The Calgary Herald reports fares earn back about twenty-seven cents of every transit dollar.",
  "Should transit pay for itself? Yes or no?"];
const SEG = [[[0, "On this day in nineteen twelve,"], [2.2, "Calgary's streetcars were reported to be making money."]], [[0, "A hundred and fifteen years ago today,"], [2.4, "the Edmonton Bulletin printed this news from Calgary."]], [[0, "The street railway,"], [1.25, "owned by the city,"], [2.5, "made a profit of a hundred and twenty-five thousand dollars."]], [[0, "That was after paying interest,"], [2.05, "and every other charge."], [3.7, "And the full returns weren't in yet."]], [[0, "The streetcars had only started in nineteen oh nine."], [3.52, "The last one ran in nineteen fifty."]], [[0, "Today,"], [0.68, "that city system is Calgary Transit."], [3.15, "The Calgary Herald reports"], [4.5, "fares earn back about twenty-seven cents"], [6.68, "of every transit dollar."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Daily Bulletin, Jan 2, 1912, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · JAN 2, 1912', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: cMast 4660x465 (p. 1 nameplate + date line, cropped above the headlines), cArt 608x280 (the item only: headline + eight lines) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const k of ['Mast', 'Art']) IMG[k.toLowerCase()] = await M.loadImage(`assets/c${k}.jpg`); };
// cArt rows: 10-40 headline · 42-70 "Calgary, Jan. 1—Though complete" · 72-100 "returns are not in yet, nevertheless" · 102-130 "it is known that the Calgary street" · 132-160 "railway owned by the city, made a" · 162-190 "profit over everything of $125,000. The" · 192-220 "street railway pays interest on invest-" · 222-250 "ment, sinking fund taxes and every" · 252-278 "other charge."
const HL = { mast: [[2220, 383, 3125, 437]],
  head: [[70, 12, 512, 40]], dateline: [[40, 44, 240, 70]],
  owned: [[330, 104, 580, 130], [12, 134, 580, 160], [12, 164, 500, 190]],
  charge: [[205, 194, 580, 220], [12, 224, 580, 250], [12, 254, 215, 278]],
  returns: [[250, 44, 580, 70], [12, 74, 330, 100]] };

// ---------- drawn world: a generic winter street in perspective, rails converging, plain storefront silhouettes, an early streetcar (no number, no lettering) ----------
const VX = CX, VY = 900;
function street(c, t, o = {}) {   // o.mono; o.cam 0..1 push; o.car 0..1 approach (0 far, 1 near); o.spark
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), z = 1 + (o.cam || 0) * .12;
  c.save(); c.translate(CX, 1100); c.scale(z, z); c.translate(-CX, -1100);
  const sk = c.createLinearGradient(0, -200, 0, VY); sk.addColorStop(0, T(18, 22, 34)); sk.addColorStop(1, T(96, 92, 100)); c.fillStyle = sk; c.fillRect(-300, -300, W + 600, VY + 310);
  const r0 = M.rng(1912); c.fillStyle = T(255, 255, 255, .55); for (let i = 0; i < 70; i++) { const y = (r0() * 2100 + t * 90 * (.5 + r0())) % 2100 - 100; c.beginPath(); c.arc(-100 + r0() * (W + 200), y, 1 + r0() * 2.5, 0, 7); c.fill(); }
  // ground: snowy road
  const gr = c.createLinearGradient(0, VY, 0, 2000); gr.addColorStop(0, T(150, 148, 150)); gr.addColorStop(1, T(225, 222, 218)); c.fillStyle = gr; c.fillRect(-300, VY, W + 600, 1200);
  // storefront silhouettes both sides, receding (plain blocks with cornices and windows)
  for (const side of [-1, 1]) for (let k = 9; k >= 0; k--) {
    const d0 = Math.pow(.72, k), d1 = Math.pow(.72, k + 1), xo = x => VX + side * x, h0 = 700 * d0, h1 = 700 * d1, w0 = 380 + 1100 * d0, w1 = 380 + 1100 * d1;
    const xa = xo(w0 * .5 + 80 * d0), xb = xo(w1 * .5 + 80 * d1), ya = VY + 900 * d0, yb = VY + 900 * d1, ht = 0.5 + .5 * ((k * 7 + (side > 0 ? 3 : 0)) % 5) / 4;
    c.fillStyle = T(44 + k * 4, 36 + k * 4, 34 + k * 4); c.beginPath(); c.moveTo(xa, ya); c.lineTo(xb, yb); c.lineTo(xb, yb - h1 * (1.1 + ht)); c.lineTo(xa, ya - h0 * (1.1 + ht)); c.closePath(); c.fill();
    c.fillStyle = T(255, 214, 140, .22 + .1 * ((k + 1) % 2)); for (const f of [.35, .7]) { const yy = u => M.lerp(ya, yb, u) - M.lerp(h0, h1, u) * (f * (1.1 + ht)); c.beginPath(); c.moveTo(M.lerp(xa, xb, .25), yy(.25)); c.lineTo(M.lerp(xa, xb, .45), yy(.45)); c.lineTo(M.lerp(xa, xb, .45), yy(.45) + 80 * M.lerp(d0, d1, .45)); c.lineTo(M.lerp(xa, xb, .25), yy(.25) + 80 * M.lerp(d0, d1, .25)); c.fill(); }
  }
  // rails converging to the vanishing point, ties streaming toward camera
  const rx = (u, y) => VX + u * (y - VY) * 1.05;
  c.strokeStyle = T(60, 58, 60); c.lineWidth = 3; const off = (t * 1.6) % 1;
  for (let k = 0; k < 26; k++) { const f = Math.pow((k + off) / 26, 2.2), y = VY + 8 + f * 1100; c.lineWidth = 2 + f * 18; c.beginPath(); c.moveTo(rx(-.42, y), y); c.lineTo(rx(.42, y), y); c.stroke(); }
  c.strokeStyle = T(210, 210, 215); for (const u of [-.3, .3]) { c.lineWidth = 4; c.beginPath(); c.moveTo(VX, VY); c.lineTo(rx(u, 2100), 2100); c.stroke(); }
  // overhead wire and poles
  c.strokeStyle = T(20, 20, 24, .9); c.lineWidth = 3; c.beginPath(); c.moveTo(VX, VY - 160); c.lineTo(VX, -200); c.stroke();
  for (let k = 0; k < 7; k++) { const f = Math.pow((k + off * .6) / 7, 2), y = VY + f * 1000, s = .04 + f; for (const side of [-1, 1]) { const x = VX + side * (70 + 900 * f); c.lineWidth = 2 + 10 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 900 * s - 60); c.stroke(); } c.lineWidth = 1 + 3 * s; c.beginPath(); c.moveTo(VX - (70 + 900 * f), y - 900 * s - 40); c.lineTo(VX + (70 + 900 * f), y - 900 * s - 40); c.stroke(); }
  // the streetcar, front view, approaching
  const a = o.car ?? .5, s = .18 + 1.0 * Math.pow(a, 1.6), cy = VY + 20 + 860 * Math.pow(a, 1.6);
  car(c, VX, cy, s, m, o.spark, t);
  c.restore();
}
function car(c, x, yb, s, m, spark, t) {   // front view, wheels on the rails at (x, yb), scale s
  const T = (r, g, b, a) => tone(m, r, g, b, a), w = 520 * s, h = 600 * s;
  c.save(); c.translate(x, yb);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 0, w * .62, 26 * s, 0, 0, 7); c.fill();
  c.strokeStyle = T(20, 20, 20); c.lineWidth = 8 * s; c.beginPath(); c.moveTo(0, -h - 40 * s); c.lineTo(0, -h - 520 * s); c.stroke();   // trolley pole
  c.fillStyle = T(122, 30, 26); M.rr(c, -w / 2, -h * .42, w, h * .42 - 20 * s, 10 * s); c.fill();   // dark red lower dash
  c.fillStyle = T(228, 214, 178); M.rr(c, -w / 2, -h, w, h * .6, 30 * s); c.fill();                    // cream upper body
  c.fillStyle = T(90, 70, 50); c.beginPath(); c.moveTo(-w * .56, -h); c.quadraticCurveTo(0, -h - 90 * s, w * .56, -h); c.lineTo(w * .5, -h + 24 * s); c.lineTo(-w * .5, -h + 24 * s); c.fill();   // roof
  c.fillStyle = T(40, 52, 66); for (const k of [-1, 0, 1]) { M.rr(c, k * w * .31 - w * .14, -h * .9, w * .28, h * .36, 10 * s); c.fill(); }   // three front windows
  c.fillStyle = T(255, 236, 170, .35); M.rr(c, -w * .14, -h * .9, w * .28, h * .12, 6 * s); c.fill();
  c.fillStyle = T(255, 240, 190); c.beginPath(); c.arc(0, -h * .25, 30 * s, 0, 7); c.fill();   // headlamp
  const gl = c.createRadialGradient(0, -h * .25, 10 * s, 0, -h * .25, 260 * s); gl.addColorStop(0, T(255, 240, 190, .5)); gl.addColorStop(1, T(255, 240, 190, 0)); c.fillStyle = gl; c.beginPath(); c.arc(0, -h * .25, 260 * s, 0, 7); c.fill();
  c.fillStyle = T(30, 30, 30); M.rr(c, -w * .58, -40 * s, w * 1.16, 30 * s, 6 * s); c.fill();   // fender
  if (spark) { const r = M.rng(Math.floor(t * 30)); c.fillStyle = T(255, 250, 220, .95); for (let i = 0; i < 14; i++) { const aa = r() * 7, d = r() * 60 * s; c.beginPath(); c.arc(Math.cos(aa) * d, -h - 520 * s + Math.sin(aa) * d, 2 + r() * 5 * s, 0, 7); c.fill(); }
    const g2 = c.createRadialGradient(0, -h - 520 * s, 2, 0, -h - 520 * s, 90 * s); g2.addColorStop(0, T(220, 235, 255, .8)); g2.addColorStop(1, T(220, 235, 255, 0)); c.fillStyle = g2; c.beginPath(); c.arc(0, -h - 520 * s, 90 * s, 0, 7); c.fill(); }
  c.restore();
}
function carSide(c, x, y, s, a = 1) {   // side view, generic early streetcar
  c.save(); c.globalAlpha *= a; c.translate(x, y); const w = 420 * s, h = 150 * s;
  c.strokeStyle = '#1a1208'; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(w * .1, -h - 20 * s); c.lineTo(-w * .25, -h - 150 * s); c.stroke();
  c.fillStyle = '#7a1e1a'; M.rr(c, -w / 2, -h * .45, w, h * .45, 8 * s); c.fill(); c.fillStyle = CREAM; M.rr(c, -w / 2, -h, w, h * .58, 14 * s); c.fill();
  c.fillStyle = '#5a4630'; M.rr(c, -w * .52, -h - 18 * s, w * 1.04, 22 * s, 8 * s); c.fill();
  c.fillStyle = '#2c3a48'; for (let k = 0; k < 7; k++) { M.rr(c, -w * .45 + k * w * .13, -h * .9, w * .1, h * .36, 4 * s); c.fill(); }
  c.fillStyle = '#1a1208'; for (const k of [-.3, .3]) { c.beginPath(); c.arc(k * w, 0, 18 * s, 0, 7); c.fill(); }
  c.restore();
}

// ---------- timeline 1909 · 1912 · 1950 ----------
function timeline(c, t, D, sp) {
  const g = c.createRadialGradient(CX, 900, 80, CX, 900, 1300); g.addColorStop(0, '#5a4227'); g.addColorStop(1, '#1d140a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const y = 840, x0 = 90, x1 = W - 90, X = yr => M.lerp(x0, x1, (yr - 1905) / (1954 - 1905));
  c.strokeStyle = '#c9b48a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(0, y + 18); c.lineTo(W, y + 18); c.stroke();
  for (let xx = -20; xx < W + 20; xx += 46) { c.fillStyle = 'rgba(201,180,138,.5)'; c.fillRect(xx, y - 4, 10, 30); }
  const mk = (yr, l1, l2, p, up) => { if (p <= 0) return; const x = X(yr), k = M.ease.outBack(Math.min(1, p)); c.save(); c.globalAlpha *= cl(p * 3); c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, 22 * k, 0, 7); c.fill();
    st(c, String(yr), x, up ? y - 390 : y + 70, { size: 96, color: '#fff' }); M.text(c, l1, x, up ? y - 275 : y + 180, { size: 40, weight: 800, align: 'center', color: GOLD }); if (l2) M.text(c, l2, x, up ? y - 230 : y + 228, { size: 34, weight: 700, align: 'center', color: CREAM }); c.restore(); };
  const p1 = M.seg(t, .05, .4, 'linear'), p2 = M.seg(t, sp * .3, sp * .45, 'linear'), p3 = M.seg(t, sp * .6, sp * .75, 'linear');
  mk(1909, 'FIRST', 'STREETCARS', p1, true); mk(1912, 'THIS REPORT', '', p2, false); mk(1950, 'LAST', 'STREETCAR', p3, true);
  const cx = X(1909) + (X(1950) - X(1909)) * M.seg(t, .3, sp * .75, 'inOutSine'), fade = 1 - M.seg(t, sp * .8, sp * .98, 'linear');
  carSide(c, Math.max(120, Math.min(W - 120, cx)), y - 6, .5, fade);
  dl(c, 'drawn illustration', 60, 1700);
}

// ---------- today: a generic modern light-rail silhouette + a coin split ----------
function today(c, t, D, sp) {
  const g = c.createRadialGradient(CX, 1000, 80, CX, 1000, 1300); g.addColorStop(0, '#3e3426'); g.addColorStop(1, '#120c06'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // platform line and train gliding right to left
  const ty = 720; c.fillStyle = 'rgba(236,220,182,.12)'; c.fillRect(0, ty + 20, W, 14);
  const tx = 60 - 1150 * M.seg(t, 0, D, 'linear'); c.save(); c.translate(tx, ty);
  for (let k = 0; k < 3; k++) { const x = k * 620; c.fillStyle = '#d8d2c4'; M.rr(c, x, -190, 600, 190, 30); c.fill(); c.fillStyle = '#8a2b1a'; c.fillRect(x + 10, -70, 580, 24);
    c.fillStyle = '#2c3a48'; for (let j = 0; j < 6; j++) { M.rr(c, x + 40 + j * 92, -160, 70, 70, 10); c.fill(); } c.fillStyle = '#1a1208'; for (const j of [110, 490]) { c.beginPath(); c.arc(x + j, 6, 22, 0, 7); c.fill(); } }
  c.fillStyle = '#d8d2c4'; c.beginPath(); c.moveTo(0, -190); c.quadraticCurveTo(-90, -150, -70, 0); c.lineTo(20, 0); c.fill(); c.restore();
  c.strokeStyle = 'rgba(20,14,8,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, ty - 260); c.lineTo(W, ty - 260); c.stroke();
  pill(c, 'TODAY', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 62, bg: GOLD });
  st(c, 'CALGARY TRANSIT', CX, 445, { size: 78, color: '#fff', alpha: M.seg(t, .15, .45, 'linear') });
  // coin: 27¢ of every $1
  const q = M.seg(t, sp * .42, sp * .6, 'outCubic'); if (q > 0) { const cx = CX, cy = 990, R = 160; c.save(); c.globalAlpha *= cl(q * 2);
    c.fillStyle = 'rgba(12,7,3,.88)'; M.rr(c, 60, 790, W - 120, 360, 30); c.fill();
    c.fillStyle = '#6b5a44'; c.beginPath(); c.arc(cx - 250, cy, R, 0, 7); c.fill(); c.strokeStyle = '#c9b48a'; c.lineWidth = 6; c.stroke();
    const sw = .27 * Math.PI * 2 * M.seg(t, sp * .5, sp * .78, 'inOutCubic'); c.fillStyle = GOLD; c.beginPath(); c.moveTo(cx - 250, cy); c.arc(cx - 250, cy, R, -Math.PI / 2, -Math.PI / 2 + sw); c.closePath(); c.fill();
    M.text(c, '$1', cx - 250, cy + 40, { size: 64, weight: 800, align: 'center', base: 'middle', color: '#fff' });
    st(c, '27¢', cx + 170, 815, { size: 140, color: GOLD }); M.text(c, 'of every $1', cx + 170, 975, { size: 46, weight: 800, align: 'center', color: '#fff' });
    M.text(c, 'earned back by fares', cx + 170, 1035, { size: 38, weight: 700, align: 'center', color: CREAM });
    M.text(c, 'Calgary Herald, Dec 2026', CX + 170, 1110, { size: 30, weight: 600, align: 'center', color: '#c9b48a' }); c.restore(); }
  dl(c, 'drawn illustration', 60, 1700);
}

// ---------- hook ----------
const HIT0 = 1.35;
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.6 : t; street(c, T, { mono: true, cam: .2 + T * .1, car: o.thumb ? .5 : cl(.32 + T / 7), spark: (Math.floor(T * 10) % 7) < 2 || o.thumb }); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.45, 'rgba(0,0,0,.66)'); g.addColorStop(.85, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'JAN 2, 1912', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, "Calgary's city-owned", T, CX, 648, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'streetcars made a', T, CX, 738, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, '$125,000 PROFIT', T, CX, 836, { t0: -.9, every: .05, size: 124, maxW: 1040, color: GOLD });
  c.restore();
  if (!o.thumb) stamp(c, 'IN THE BLACK', CX, 1440, M.seg(T, HIT0 + .05, HIT0 + .27, 'inCubic'), { size: 60, rot: -.05, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  const quote = (c, l1, l2, y, q) => { if (q <= 0) return; c.save(); c.globalAlpha *= cl(q * 2); c.fillStyle = 'rgba(12,7,3,.9)'; M.rr(c, 60, y, W - 120, 240, 30); c.fill();
    st(c, l1, CX, y + 28, { size: 58, italic: true, color: CREAM }); st(c, l2, CX, y + 104, { size: 58, italic: true, color: GOLD }); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK: the streetcar rolling toward camera at frame 0, stamp at 1.35 s
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'mast', src: [0, 0, 4660, 375], cy: 720, z0: .222, z1: .228, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'mast', src: [1650, 375, 1550, 80], cy: 930, z0: .64, z1: .66, rot: .008, drop: [.1, .38], seed: 9, hl: [[HL.mast, H_(t, .25, Math.max(.6, D * .85))]] });
      pill(c, 'PAGE 1 · JAN 2, 1912', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c); vfx(c, info); } },
  // 1 115 YEARS AGO TODAY: the item's headline and dateline
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'art', src: [0, 0, 608, 280], cy: 800, z0: 1.62, z1: 1.68, rot: -.008, drop: [0, .4], seed: 21, hl: [[HL.head, H_(t, sp * .35, sp * .6)], [HL.dateline, H_(t, sp * .72, sp * .92)]] });
      pill(c, '115 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Edmonton Daily Bulletin · p. 1', 1110, M.seg(t, sp * .35, sp * .5, 'linear'));
      note(c, 'News sent from Calgary, Jan. 1', 1180, M.seg(t, sp * .72, sp * .85, 'linear'), { bg: '#a3241a', bgAlpha: .95, color: '#fff' });
      credit(c); vfx(c, info); } },
  // 2 THE PROFIT: highlighted as read, counter rolls to $125,000
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { img: 'art', src: [0, 95, 608, 100], cy: 560, z0: 1.66, z1: 1.72, rot: .008, drop: [0, .35], seed: 31, hl: [[HL.owned, H_(t, .2, sp * .85)]] });
      note(c, 'owned by the city', 690, M.seg(t, sp * .3, sp * .45, 'linear'), { bg: '#a3241a', bgAlpha: .95, color: '#fff' });
      const cp = M.seg(t, sp * .5, sp * .9, 'outCubic'); if (cp > 0) { c.save(); c.globalAlpha *= cl(cp * 4); c.fillStyle = 'rgba(12,7,3,.9)'; M.rr(c, 60, 780, W - 120, 330, 30); c.fill();
        const v = Math.round(125000 * cp / 1000) * 1000; st(c, '$' + v.toLocaleString('en-US'), CX, 805, { size: 170, color: GOLD }); M.text(c, 'PROFIT', CX, 1015, { size: 56, weight: 800, align: 'center', color: '#fff', tracking: .2 }); c.restore(); }
      credit(c); vfx(c, info); } },
  // 3 AFTER EVERY CHARGE, and the returns weren't in yet
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[3].sceneDur, sp = sc[3].speech, sw = sp * .55;
      if (t < sw + .3) clip(c, t, d, D, { img: 'art', src: [0, 185, 608, 95], cy: 700, z0: 1.66, z1: 1.72, rot: -.006, drop: [0, .35], seed: 41, hl: [[HL.charge, H_(t, .15, sw - .2)]] });
      stamp(c, 'AFTER EVERY CHARGE', CX, 960, M.seg(t, sw * .55, sw * .7, 'inCubic'), { size: 56, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      const a2 = M.seg(t, sw, sw + .3, 'linear'); if (a2 > 0) { c.save(); c.globalAlpha *= a2; desk(c, info);
        clip(c, t - sw, d, D - sw, { img: 'art', src: [0, 38, 608, 66], cy: 640, z0: 1.7, z1: 1.76, rot: .006, drop: [0, .3], seed: 43, hl: [[HL.returns, H_(t, sw + .3, sp * .95)]] });
        quote(c, '“complete returns', 'are not in yet”', 880, M.seg(t, sw + .4, sw + .8, 'outCubic')); credit(c); c.restore(); }
      else credit(c);
      vfx(c, info); } },
  // 4 1909 → 1950 timeline
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { timeline(c, t, sc[4].sceneDur, sc[4].speech); sepia(c); vfx(c, info); } },
  // 5 TODAY: Calgary Transit, 27 cents of every dollar (Calgary Herald)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { today(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { street(c, t + 5, { cam: .2 + t * .05, car: .45 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.66)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Should transit', t, CX, 330, { every: .06, size: 96, maxW: 1040, color: GOLD });
      M.kinetic(c, 'pay for itself?', t, CX, 470, { t0: .3, every: .06, size: 110, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 640, { t0: .8, every: .07, size: 90, maxW: 1040, color: CREAM });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.3, 1.7, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector, streetcar bell and wheel clatter are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: HIT0 + .05, sfx: 'stamp', gain: -9 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .72, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -14 }, { t: T(2) + SD(2) * .3, sfx: 'pop', gain: -13 }, { t: T(2) + SD(2) * .9, sfx: 'ping', gain: -11 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .15, sfx: 'thud', gain: -13 }, { t: T(3) + SD(3) * .33, sfx: 'stamp', gain: -9 }, { t: T(3) + SD(3) * .55, sfx: 'whoosh', gain: -16 }, { t: T(3) + SD(3) * .55 + .2, sfx: 'thud', gain: -14 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .1, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .3, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .6, sfx: 'pop', gain: -13 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + .25, sfx: 'pop', gain: -12 }, { t: T(5) + SD(5) * .45, sfx: 'pop', gain: -12 }, { t: T(5) + SD(5) * .75, sfx: 'ping', gain: -12 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
window.HITS = { hook: HIT0 };
