/* Calgary Insight · CALGARY, ON THIS DAY: Dec 27, 1901 (the paper reported: the Bow River Ranching and Development Co., Limited, being incorporated for an extensive ranching concern in the Calgary district; some 10,000 acres already acquired northwest of Calgary, with a frontage on the Bow river).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); drawn generic prairie (no real place, no people); a to-scale size scene; today's city outline (OSM + City of Calgary) with the same square, size only.
 * Scan: Edmonton Bulletin, Fri Dec 27, 1901, p. 6 (assets/item.jpg, assets/head6.jpg) and p. 1 nameplate/date line (assets/date.jpg); IA EDD_1901122701, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-27-HISTORY-1901-bow-river-ranch.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const CREAM = '#f1e2bd', GOLD = '#f2b632', INK = '#24170b', PAPER = '#ecdcb6', RUST = '#8a2b1a', GRASS = '#7d8f4e';
const serif = (size, weight = 700, italic = false) => `${italic ? 'italic ' : ''}${weight} ${size}px "Gelasio", "DejaVu Serif", serif`;
function st(c, s, x, y, o = {}) { c.save(); c.font = serif(o.size || 60, o.weight || 700, o.italic); c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'top'; c.globalAlpha *= o.alpha ?? 1;
  if ('letterSpacing' in c && o.tracking) c.letterSpacing = (o.tracking * (o.size || 60)) + 'px';
  if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = (o.size || 60) * .18; } c.fillStyle = o.color || '#fff'; c.fillText(s, x, y); c.restore(); }

function scanClip(c, img, o) {
  if (!img || (o.alpha ?? 1) <= 0) return; const [sx, sy, sw, sh] = o.src || [0, 0, img.width, img.height];
  c.save(); c.globalAlpha *= o.alpha ?? 1;
  c.translate(o.cx, o.cy); c.rotate(o.rot || 0); const z = o.zoom || 1; c.scale(z, z); c.translate(-((o.fx ?? sx + sw / 2) - sx), -((o.fy ?? sy + sh / 2) - sy));
  const m = 10 / z, r = M.rng(o.seed || 1907), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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
const DUR = [4.206, 6.899, 7.533, 6.777, 5.776, 4.143, 4.257];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh one, Calgary was in big ranch news.",
  "A hundred and twenty-five years ago today, the Edmonton Bulletin passed on a report from the Lethbridge News.",
  "A new company, the Bow River Ranching and Development Company, was being set up for a big ranch in the Calgary district.",
  "About four thousand hectares had already been acquired northwest of Calgary, with land on the Bow River.",
  "That's about forty square kilometres, at a time when Calgary had about four thousand people.",
  "Today, the whole city of Calgary covers about twenty times that.",
  "Could you picture one ranch that big near the city? Yes or no?"];
const SEG = [[[0, "On this day in nineteen oh one,"], [1.98, "Calgary was in big ranch news."]],   // caption times from the measured pauses
  [[0, "A hundred and twenty-five years ago today,"], [2.76, "the Edmonton Bulletin passed on"], [4.27, "a report from the Lethbridge News."]],
  [[0, "A new company,"], [1.19, "the Bow River Ranching and Development Company,"], [4.12, "was being set up for a big ranch"], [5.9, "in the Calgary district."]],
  [[0, "About four thousand hectares"], [1.53, "had already been acquired northwest of Calgary,"], [4.84, "with land on the Bow River."]],
  [[0, "That's about forty square kilometres,"], [2.39, "at a time when Calgary"], [3.85, "had about four thousand people."]],
  [[0, "Today, the whole city of Calgary"], [2.35, "covers about twenty times that."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Bulletin, Dec 27, 1901, p. 6 · ' + ARCH, CREDIT1 = 'Edmonton Bulletin, Dec 27, 1901, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 27, 1901', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: item.jpg 760x410 (p. 6 the whole item), head6.jpg 2000x150 (p. 6 running head), date.jpg 3808x660 (p. 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg'], ['head', 'assets/head6.jpg']]) IMG[k] = await M.loadImage(f); };
// item.jpg rows: 1 "—Lethbridge News--The Bow Riv-" 39-66 · 2 "er Ranching and Development Co.," 80-110 · 3 "Limited, is being incorporated for the" 124-153
// 4 "purpose of developing an extensive" 166-198 · 5 "ranching concern in the Calgary dis-" 213-245 · 6 "trict. Some 10,000 acres of land has" 258-290
// 7 "already been acquired to the north-" 296-322 · 8 "west of Calgary with a frontage on" 326-352 · 9 "the Bow river." 356-384
const L = (y0, y1, x0 = 18, x1 = 742) => [x0, y0 - 3, x1, y1 + 3];
const HL = { date: [[773, 568, 1962, 648]], head: [[200, 12, 1700, 80]], leth: [L(39, 66, 30, 405)],
  company: [L(39, 66, 405, 742), L(80, 110), L(124, 153, 18, 560)], district: [L(166, 198), L(213, 245)],
  acres: [L(258, 290, 120, 742), L(296, 322), L(326, 352), L(356, 384, 18, 280)] };

// ---------- drawn world: generic open prairie with a river ribbon, fence line and far mountains (no real place, no people) ----------
const GY = 1000;   // horizon
function prairie(c, t, o = {}) {   // o.cam scroll px; o.mono; o.cattle
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cam = o.cam || 0;
  const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, T(96, 112, 140)); g.addColorStop(.65, T(198, 196, 186)); g.addColorStop(1, T(236, 218, 186)); c.fillStyle = g; c.fillRect(-60, -60, W + 120, GY + 80);
  // a few soft clouds
  c.fillStyle = T(250, 246, 236, .5); const rc = M.rng(5); for (let k = 0; k < 6; k++) { const x = ((rc() * 1600 - cam * .04 + t * 6) % 1600 + 1600) % 1600 - 260, y = 180 + rc() * 420, s = 60 + rc() * 70; for (let q = 0; q < 4; q++) { c.beginPath(); c.ellipse(x + q * s * .7, y + Math.sin(q) * 10, s, s * .38, 0, 0, 7); c.fill(); } }
  // far mountains (generic jagged line)
  c.fillStyle = T(150, 158, 176); c.beginPath(); c.moveTo(-60, GY); const r1 = M.rng(11); let x = -60 - ((cam * .03) % 120);
  while (x < W + 120) { c.lineTo(x, GY - 60 - r1() * 120); x += 40 + r1() * 70; c.lineTo(x, GY - 20 - r1() * 50); x += 30 + r1() * 40; } c.lineTo(W + 120, GY); c.fill();
  c.fillStyle = T(236, 236, 240, .8); const r1b = M.rng(11); x = -60 - ((cam * .03) % 120); while (x < W + 120) { const px = x, py = GY - 60 - r1b() * 120; x += 40 + r1b() * 70; const qy = GY - 20 - r1b() * 50; x += 30 + r1b() * 40; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 18, py + 22); c.lineTo(px - 14, py + 20); c.fill(); }
  // rolling grassland bands
  const bands = [[GY - 10, [196, 178, 128], .06, 40], [GY + 120, [182, 160, 104], .14, 60], [GY + 300, [166, 142, 88], .3, 80], [GY + 560, [150, 126, 74], .6, 90]];
  for (const [y0, col, par, amp] of bands) { c.fillStyle = T(...col); c.beginPath(); c.moveTo(-60, H + 60); for (let xx = -60; xx <= W + 60; xx += 20) c.lineTo(xx, y0 - amp * .5 * Math.sin((xx + cam * par) / 260) - amp * .3 * Math.sin((xx + cam * par) / 97)); c.lineTo(W + 60, H + 60); c.fill();
    if (y0 === GY + 120) {   // the river ribbon, winding across the middle distance
      c.save(); c.strokeStyle = T(120, 150, 170); c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); for (let xx = -80; xx <= W + 80; xx += 16) { const yy = GY + 150 + 46 * Math.sin((xx + cam * .2) / 210) + 18 * Math.sin((xx + cam * .2) / 73); xx === -80 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke();
      c.strokeStyle = T(214, 226, 230, .7); c.lineWidth = 3; const rs = M.rng(3); for (let k = 0; k < 26; k++) { const xx = ((rs() * W + t * 40 + cam * .2) % (W + 100)) - 50, yy = GY + 150 + 46 * Math.sin((xx + cam * .2) / 210) + 18 * Math.sin((xx + cam * .2) / 73) + (rs() - .5) * 14; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 14 + rs() * 16, yy); c.stroke(); } c.restore(); } }
  // cattle silhouettes (closing scene only)
  if (o.cattle) { const rq = M.rng(29); for (let k = 0; k < 7; k++) { const cx = ((k * 170 + rq() * 60 - cam * .3) % 1400 + 1400) % 1400 - 160, cy = GY + 250 + rq() * 90, s = .7 + rq() * .4; c.save(); c.translate(cx, cy); c.scale(s * (k % 2 ? 1 : -1), s); c.fillStyle = T(64, 46, 32);
    c.beginPath(); c.ellipse(0, 0, 46, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(46, -4 + 4 * Math.sin(t * 1.3 + k), 16, 12, .5, 0, 7); c.fill(); for (const lx of [-30, -16, 18, 30]) c.fillRect(lx, 12, 7, 26); c.restore(); } }
  // fence line in the foreground
  c.fillStyle = T(86, 64, 44); for (let k = -1; k < 12; k++) { const px = ((k * 170 - cam) % 1870 + 1870) % 1870 - 200; c.fillRect(px, 1560, 18, 170); } c.fillRect(-60, 1590, W + 120, 5); c.fillRect(-60, 1650, W + 120, 5);
  // grass tufts swaying
  c.strokeStyle = T(120, 98, 56); c.lineWidth = 4; const rg = M.rng(17); for (let k = 0; k < 70; k++) { const gx = ((rg() * 1400 - cam * 1.2) % 1400 + 1400) % 1400 - 150, gy = 1700 + rg() * 220, hh = 30 + rg() * 50, sw = Math.sin(t * 2 + k) * 8; for (let b = -2; b <= 2; b++) { c.beginPath(); c.moveTo(gx + b * 5, gy); c.quadraticCurveTo(gx + b * 8, gy - hh * .6, gx + b * 12 + sw, gy - hh); c.stroke(); } } }

// ---------- to-scale size scene: a 40.47 km² square (side 6.36 km) on a 1 km grid ----------
function sizeScene(c, t, D, sp) {
  c.fillStyle = '#2a1f12'; c.fillRect(0, 0, W, H); const pxkm = 80, side = 6.362 * pxkm, x0 = CX - side / 2, y0 = 580;
  c.save(); c.strokeStyle = 'rgba(241,226,189,.13)'; c.lineWidth = 2; for (let gx = (x0 % pxkm) - pxkm; gx < W + pxkm; gx += pxkm) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.stroke(); } for (let gy = (y0 % pxkm) - pxkm; gy < H + pxkm; gy += pxkm) { c.beginPath(); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); } c.restore();
  const p = M.seg(t, .15, sp * .35, 'inOutCubic'); c.save(); c.fillStyle = `rgba(242,182,50,${.25 * p})`; c.fillRect(x0, y0, side, side); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath();
  const per = 4 * side * p; let left = per; const pts = [[x0, y0], [x0 + side, y0], [x0 + side, y0 + side], [x0, y0 + side], [x0, y0]]; c.moveTo(x0, y0);
  for (let k = 1; k < 5 && left > 0; k++) { const [ax, ay] = pts[k - 1], [bx, by] = pts[k], seg = Math.min(left, side); c.lineTo(ax + (bx - ax) * seg / side, ay + (by - ay) * seg / side); left -= side; } c.stroke(); c.restore();
  const r = M.seg(t, sp * .3, sp * .5, 'outCubic'); if (r > 0) { c.save(); c.globalAlpha *= r; c.strokeStyle = CREAM; c.lineWidth = 4; const ry = y0 + side + 50; c.beginPath(); c.moveTo(x0, ry); c.lineTo(x0 + side * r, ry); c.moveTo(x0, ry - 16); c.lineTo(x0, ry + 16); c.moveTo(x0 + side * r, ry - 16); c.lineTo(x0 + side * r, ry + 16); c.stroke(); M.text(c, '≈6.4 km', CX, ry + 30, { size: 48, weight: 800, align: 'center', color: CREAM }); c.restore(); }
  const q = M.seg(t, .3, sp * .4, 'outCubic'); if (q > 0) { M.counter(c, 40, q, CX, y0 + side / 2 - 80, { size: 150, color: '#fff', slam: true, accent: GOLD, prefix: '≈' }); M.text(c, 'KM²', CX, y0 + side / 2 + 80, { size: 60, weight: 800, align: 'center', color: GOLD, alpha: cl(q * 3) }); }
  note(c, 'TO SCALE · CONVERTED · size only, not location', y0 - 58, M.seg(t, sp * .35, sp * .5, 'linear'), { size: 30 });
  // 1901 population pill, apart from the square, with a small non-scale people icon
  const a = M.seg(t, sp * .5, sp * .65, 'linear'); pill(c, 'CALGARY, 1901: ≈4,000 PEOPLE', CX, 330, a, { size: 50, bg: CREAM });
  if (a > 0) { c.save(); c.globalAlpha *= cl(a * 2); c.fillStyle = CREAM; for (let k = 0; k < 5; k++) { const px = CX - 120 + k * 60, py = 420; c.beginPath(); c.arc(px, py, 13, 0, 7); c.fill(); M.rr(c, px - 15, py + 17, 30, 40, 10); c.fill(); } c.restore(); }
  M.source(c, 'Converted: 10,000 acres × 0.4047 ha = 4,047 ha ≈ 40.5 km² · Population: Census of Canada 1901 (4,091), via Wikipedia', 60, 1452, { size: 20 }); }

// ---------- today's city outline from motion/geo (OSM + City of Calgary), north up, with the same square to scale ----------
function cityScene(c, t, D, sp) {
  c.fillStyle = '#1c150c'; c.fillRect(0, 0, W, H); const G = window.GEO; const s = .0196, ox = 420, oy = 960; const P = p => [ox + p[0] * s, oy - p[1] * s];
  const pull = M.seg(t, 0, D, 'linear'), z = 1.06 - .06 * pull; c.save(); c.translate(CX, 960); c.scale(z, z); c.translate(-CX, -960);
  if (G) { const poly = G.boundary[0], ring = Array.isArray(poly[0][0]) ? poly[0] : poly; c.beginPath(); ring.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = '#4a3b26'; c.fill(); c.strokeStyle = CREAM; c.lineWidth = 4; c.stroke();
    c.save(); c.clip(); for (const rv of G.rivers) { if (rv.kind !== 'river') continue; c.strokeStyle = '#4f7fa6'; c.lineWidth = rv.name === 'Bow River' ? 7 : 4; for (const ln of rv.lines) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } } c.restore(); }
  M.text(c, 'BOW RIVER', 300, 820, { size: 26, weight: 700, color: '#9cc3e0', alpha: .9 });
  const side = 6362 * s, sx = 840, sy = 1060;   // the single square sits off the south-east side, away from the northwest and the Bow
  const a = M.seg(t, .1, .5, 'outBack'); if (a > 0) { c.save(); c.globalAlpha *= cl(a); c.fillStyle = 'rgba(242,182,50,.55)'; c.fillRect(sx, sy, side, side); c.strokeStyle = GOLD; c.lineWidth = 4; c.strokeRect(sx, sy, side, side); c.restore(); M.text(c, '≈40 km²', sx + side / 2, sy + side + 14, { size: 30, weight: 800, align: 'center', color: GOLD }); }
  // then 20 copies tile the same total area (5 x 4) over the city, counted up
  const n = Math.floor(20 * M.seg(t, sp * .3, sp * .85, 'linear')); const gx0 = ox - 2.5 * side - 10, gy0 = oy - 2 * side + 40;
  for (let k = 0; k < n; k++) { const i = k % 5, j = Math.floor(k / 5); c.fillStyle = 'rgba(242,182,50,.32)'; c.strokeStyle = GOLD; c.lineWidth = 3; c.fillRect(gx0 + i * side, gy0 + j * side, side - 3, side - 3); c.strokeRect(gx0 + i * side, gy0 + j * side, side - 3, side - 3); }
  c.restore();
  if (n > 0) { M.text(c, '≈ ' + n + ' ×', 860, 640, { size: 96, weight: 800, align: 'center', color: '#fff' }); }
  pill(c, "TODAY'S CALGARY ≈ 820 KM²", CX, 330, M.seg(t, .05, .3, 'linear'), { size: 52, bg: GOLD });
  note(c, 'squares show size only, not location', 420, M.seg(t, .3, .6, 'linear'), { size: 28 });
  M.source(c, 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Land area 820.62 km²: 2021 Census (via Wikipedia)', 60, 1452, { size: 20 }); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, T = o.thumb ? 1.2 : t; const z = o.thumb ? 1.03 : 1.04 + .03 * t; c.save(); c.translate(CX, 1300); c.scale(z, z); c.translate(-CX, -1300); prairie(c, T, { mono, cam: 300 + T * 260 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 27, 1901', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'Land for a new ranch', T, CX, 640, { t0: -.9, every: .05, size: 78, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'near Calgary:', T, CX, 732, { t0: -.9, every: .05, size: 78, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'about 4,000 hectares.', T, CX, 826, { t0: -.9, every: .05, size: 86, maxW: 1040, color: GOLD });
  M.text(c, 'converted from “10,000 acres” as printed', CX, 932, { size: 30, weight: 600, align: 'center', color: '#f4f4f4' }); c.restore();
  stamp(c, "≈ 1/20 THE SIZE OF TODAY'S CITY", CX, 1080, M.seg(T, 1.35, 1.57, 'inCubic'), { size: 40, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const topShade = (c, h = 900, a = .8) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(16,9,3,${a})`); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 3808, 540], cy: 700, z0: .27, z1: .278, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'date', src: [700, 548, 1340, 110], cy: 930, z0: .78, z1: .8, rot: .008, drop: [.15, .45], seed: 9, hl: [[HL.date, H_(t, .4, Math.max(.8, D * .8))]] });
      pill(c, 'PAGE 1 · DEC 27, 1901', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 125 YEARS AGO TODAY: p. 6 running head + "—Lethbridge News"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'head', src: [150, 0, 1650, 100], cy: 560, z0: .6, z1: .62, rot: -.008, seed: 4, drop: [0, .35], hl: [[HL.head, H_(t, .3, sp * .5)]] });
      clip(c, t, d, D, { src: [0, 28, 760, 92], cy: 880, z0: 1.32, z1: 1.37, rot: .008, drop: [.15, .55], seed: 21, hl: [[HL.leth, H_(t, sp * .65, sp * .95)]] });
      pill(c, '125 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Edmonton Bulletin · p. 6 · Dec 27, 1901', 1110, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 A NEW RANCHING COMPANY: item lines 1-5
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { src: [0, 28, 760, 226], cy: 860, z0: 1.32, z1: 1.38, rot: -.006, drop: [.02, .4], seed: 31, hl: [[HL.company, H_(t, .2, sp * .55)], [HL.district, H_(t, sp * .6, sp * .98)]] });
      pill(c, 'A NEW RANCHING COMPANY', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 58, bg: GOLD });
      credit(c); vfx(c, info); } },
  // 3 ABOUT 4,000 HECTARES, NORTHWEST OF CALGARY, ON THE BOW: drawn empty prairie + item lines 6-9
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = drift(info.t, 1);
      prairie(c, t + 4, { cam: 900 + t * 140 }); sepia(c); topShade(c, 1100, .86);
      const p = M.seg(t, .1, sp * .35, 'outCubic'); if (p > 0) { M.counter(c, 4000, p, CX, 290, { size: 150, color: '#fff', slam: true, accent: GOLD, prefix: '≈', sep: ',' }); M.text(c, 'HECTARES', CX, 450, { size: 58, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      clip(c, t, d, D, { src: [0, 250, 760, 140], cy: 700, z0: 1.34, z1: 1.38, rot: .006, drop: [.05, .45], seed: 13, hl: [[HL.acres, H_(t, .3, sp * .95)]] });
      note(c, '“10,000 acres” as printed · converted: 1 acre = 0.4047 ha', 880, M.seg(t, sp * .3, sp * .45, 'linear'), { size: 28 });
      pill(c, 'NORTHWEST OF CALGARY · ON THE BOW', CX, 990, M.seg(t, sp * .55, sp * .7, 'linear'), { size: 46, bg: CREAM });
      dl(c, 'drawn illustration', 60, 1700); credit(c); vfx(c, info); } },
  // 4 ≈40 KM², TO SCALE; Calgary 1901 ≈4,000 people
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { sizeScene(c, t, sc[4].sceneDur, sc[4].speech); vfx(c, info); } },
  // 5 TODAY: the whole city ≈ 20 times
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { cityScene(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { prairie(c, t + 9, { cam: 1500 + t * 120, cattle: true }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Could you picture', t, CX, 300, { every: .06, size: 92, maxW: 1000, color: GOLD });
      M.kinetic(c, 'one ranch that big?', t, CX, 420, { t0: .3, every: .05, size: 84, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 560, { t0: .9, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector, prairie wind and (closing only) distant cattle are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.35, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .5, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .65, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -13 }, { t: T(2) + .3, sfx: 'pop', gain: -13 }, { t: T(2) + SD(2) * .6, sfx: 'pop', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .1, sfx: 'ticks', dur: SD(3) * .3, gain: -17 }, { t: T(3) + SD(3) * .35, sfx: 'ping', gain: -11 }, { t: T(3) + SD(3) * .55, sfx: 'pop', gain: -13 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .15, sfx: 'ticks', dur: SD(4) * .3, gain: -18 }, { t: T(4) + SD(4) * .4, sfx: 'ping', gain: -11 }, { t: T(4) + SD(4) * .55, sfx: 'pop', gain: -13 },
  { t: T(5) - .05, sfx: 'thud', gain: -12 }, { t: T(5) + SD(5) * .3, sfx: 'ticks', dur: SD(5) * .55, gain: -17 }, { t: T(5) + SD(5) * .88, sfx: 'ping', gain: -11 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
