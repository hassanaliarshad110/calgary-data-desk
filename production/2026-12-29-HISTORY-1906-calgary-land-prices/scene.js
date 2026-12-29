/* Calgary Insight · CALGARY, ON THIS DAY: Dec 29, 1906 (The Saturday News, Edmonton, p. 4, "With the Investor": real estate activity rising in Calgary; capital from the eastern states; land southwest of the city bought some months ago at $17 an acre sold at $1?0 an acre; property dealers no longer see Calgary and Edmonton as rivals).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic winter prairie with survey stakes and a far-off generic skyline (no real place, no people); today's city limits (OSM + City of Calgary) with a population counter.
 * Scan: The Saturday News, Sat Dec 29, 1906, p. 4 (assets/item.jpg, head4.jpg, col.jpg) and p. 1 nameplate/date line (assets/date.jpg); IA SDN_1906122901, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-29-HISTORY-1906-calgary-land-prices.md).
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
const DUR = [4.413, 5.947, 6.558, 5.711, 7.638, 6.329, 3.963];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh six, Calgary land prices made the news.",
  "A hundred and twenty years ago today, an Edmonton weekly, the Saturday News, reported it.",
  "It said real estate activity in Calgary was rising, with money coming in from the eastern states.",
  "Land southwest of the city sold for more than eight times what it cost some months before.",
  "It added that property dealers no longer saw Calgary and Edmonton as rivals. Both would become great cities.",
  "That year, about twelve thousand people lived in Calgary. Today, more than one and a half million do.",
  "Are Calgary and Edmonton still rivals? Yes or no?"];
const SEG = [[[0, "On this day in nineteen oh six,"], [2.12, "Calgary land prices made the news."]],   // caption times from the measured pauses
  [[0, "A hundred and twenty years ago today,"], [2.43, "an Edmonton weekly,"], [3.99, "the Saturday News, reported it."]],
  [[0, "It said real estate activity"], [1.72, "in Calgary was rising,"], [3.96, "with money coming in"], [5.44, "from the eastern states."]],
  [[0, "Land southwest of the city"], [1.74, "sold for more than eight times"], [3.93, "what it cost some months before."]],
  [[0, "It added that property dealers"], [2.01, "no longer saw Calgary"], [3.61, "and Edmonton as rivals."], [5.66, "Both would become great cities."]],
  [[0, "That year,"], [0.82, "about twelve thousand people"], [2.25, "lived in Calgary."], [3.75, "Today,"], [4.48, "more than one and a half million do."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'The Saturday News (Edmonton), Dec 29, 1906, p. 4 · ' + ARCH, CREDIT1 = 'The Saturday News (Edmonton), Dec 29, 1906, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 29, 1906', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: item.jpg 832x1380 (p. 4 col. 1, the whole Calgary item), head4.jpg 3200x90 (p. 4 running head), col.jpg 660x80 (column head), date.jpg 3401x580 (p. 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg'], ['head', 'assets/head4.jpg'], ['col', 'assets/col.jpg']]) IMG[k] = await M.loadImage(f); };
// item.jpg rows (top-bottom): 1 18-62 "There is no question regarding" · 2 69-105 · 3 120-165 "in Calgary." ends x280 · 5 220-265 "A good deal of capital from the" · 6 272-308 "eastern states is coming in." ends x646, "Some" from x705
// 7 323-368 · 8 372-415 · 9 421-459 "months ago for $17 an acre has" · 10 473-509 · 11 523-558 · 12 572-611 "Young for $1?0 an acre." ends x656
// 21 1027-1072 "Those who are dealing in property" · 22 1080-1115 · 23 1128-1165 "Calgary and Edmonton as rivals." · 24 1178-1214 · 25 1230-1267 "come great cities," ends x449
const L = (y0, y1, x0 = 30, x1 = 824) => [x0, y0 - 3, x1, y1 + 3];
const HL = { date: [[930, 466, 2520, 540]], head: [[1380, 8, 2100, 84]], col: [[20, 6, 640, 74]],
  activity: [L(18, 62, 80), L(69, 105), L(120, 165, 30, 282)], capital: [L(220, 265), L(272, 308, 30, 648)],
  land: [L(272, 308, 700), L(323, 368), L(372, 415), L(421, 459)], sold: [L(473, 509), L(523, 558), L(572, 611, 30, 658)],
  rivals: [L(1027, 1072), L(1080, 1115), L(1128, 1165)], great: [L(1178, 1214), L(1230, 1267, 30, 451)] };

// ---------- drawn world: a generic winter prairie at a town's edge, a row of survey stakes with flags, a small generic skyline far off (no real place, no people) ----------
const GY = 1200;   // horizon
function prairie(c, t, o = {}) {   // o.cam push px; o.mono; o.day
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cam = o.cam || 0;
  const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, T(70, 92, 128)); g.addColorStop(.6, T(190, 182, 170)); g.addColorStop(1, T(244, 214, 168)); c.fillStyle = g; c.fillRect(-60, -60, W + 120, GY + 80);
  // low winter sun
  const sg = c.createRadialGradient(780, GY - 120, 10, 780, GY - 120, 260); sg.addColorStop(0, T(255, 236, 190, .95)); sg.addColorStop(.25, T(255, 220, 160, .5)); sg.addColorStop(1, T(255, 220, 160, 0)); c.fillStyle = sg; c.fillRect(400, GY - 420, 760, 420);
  // a few long clouds
  c.fillStyle = T(250, 240, 226, .45); const rc = M.rng(8); for (let k = 0; k < 5; k++) { const x = ((rc() * 1500 + t * 8) % 1500) - 240, y = 200 + rc() * 380, s = 90 + rc() * 80; c.beginPath(); c.ellipse(x, y, s * 1.8, s * .22, 0, 0, 7); c.fill(); }
  // small generic skyline on the horizon (a town far off: a few blocks, a water tower, a church spire, chimney smoke)
  c.fillStyle = T(92, 84, 82); const blocks = [[300, 36, 40], [340, 28, 62], [372, 44, 48], [420, 30, 78], [454, 40, 54], [500, 26, 44], [530, 34, 66], [568, 46, 40], [618, 30, 52], [652, 22, 36]];
  for (const [bx, bw, bh] of blocks) c.fillRect(bx, GY - bh, bw, bh);
  c.fillRect(432, GY - 118, 6, 40); c.beginPath(); c.moveTo(426, GY - 118); c.lineTo(435, GY - 150); c.lineTo(444, GY - 118); c.fill();   // spire
  c.fillRect(700, GY - 64, 5, 64); c.fillRect(716, GY - 64, 5, 64); c.fillRect(694, GY - 96, 34, 34);   // water tower
  for (let k = 0; k < 8; k++) { const life = (t * .25 + k / 8) % 1; c.fillStyle = T(170, 166, 168, .3 * (1 - life)); c.beginPath(); c.arc(548 + life * 120, GY - 70 - life * 160, 10 + life * 34, 0, 7); c.fill(); }
  // snowy ground with drifts, and the cart track to town
  const gg = c.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, T(226, 222, 214)); gg.addColorStop(1, T(244, 240, 232)); c.fillStyle = gg; c.fillRect(-60, GY, W + 120, H - GY + 60);
  const rd = M.rng(21); for (let k = 0; k < 40; k++) { const y = GY + 20 + Math.pow(rd(), 1.6) * (H - GY), s = (y - GY) / (H - GY); c.fillStyle = T(186, 172, 140, .3); c.beginPath(); c.ellipse(rd() * W, y, 24 + s * 90, 3 + s * 8, 0, 0, 7); c.fill(); }
  c.strokeStyle = T(150, 128, 96, .7); c.lineWidth = 6; for (const dx of [-70, 70]) { c.beginPath(); c.moveTo(470 + dx * .1, GY + 4); c.quadraticCurveTo(520 + dx * .6, GY + 300, 360 + dx * 3.2, H + 40); c.stroke(); }
  // survey stakes in a row toward the town, each with a small cloth flag fluttering; push-in by cam
  const vx = 600, vy = GY + 2; for (let k = 15; k >= 0; k--) { const d = ((k * 150 - cam) % 2400 + 2400) % 2400 + 60, s = 300 / d; if (s > 2.7) continue; const x = vx - 200 * s, y = vy + 250 * s, h = 230 * s, w = 14 * s;
    c.save(); c.globalAlpha *= cl((2.7 - s) / .9); c.fillStyle = T(96, 70, 46); c.fillRect(x - w / 2, y - h, w, h); const fl = Math.sin(t * 6 + k) * .5 + .5; c.fillStyle = T(196, 60, 44); c.beginPath(); c.moveTo(x + w / 2, y - h); c.quadraticCurveTo(x + w / 2 + 40 * s, y - h + 10 * s + 8 * s * fl, x + w / 2 + 70 * s, y - h + 6 * s); c.lineTo(x + w / 2 + 64 * s, y - h + 40 * s); c.quadraticCurveTo(x + w / 2 + 34 * s, y - h + 44 * s - 8 * s * fl, x + w / 2, y - h + 34 * s); c.fill();
    c.fillStyle = T(240, 240, 244, .9); c.beginPath(); c.ellipse(x, y, 24 * s, 6 * s, 0, 0, 7); c.fill(); c.restore(); }
  // fine snow blowing across
  const rs = M.rng(4); c.fillStyle = T(255, 255, 255, .55); for (let k = 0; k < 50; k++) { const x = ((rs() * W + t * (160 + rs() * 120)) % (W + 40)) - 20, y = GY - 200 + rs() * (H - GY + 200); c.fillRect(x, y, 3, 2); } }

// ---------- today: Calgary's city limits from above (OSM + City of Calgary), population counter ----------
function cityScene(c, t, D, sp) {
  c.fillStyle = '#1c150c'; c.fillRect(0, 0, W, H); const G = window.GEO; const s = .0205, ox = CX + 30, oy = 900; const P = p => [ox + p[0] * s, oy - p[1] * s];
  const pull = M.seg(t, 0, D, 'linear'), z = 1.02 + .06 * pull; c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  const dr = M.seg(t, 0, sp * .45, 'inOutCubic');
  if (G) { const poly = G.boundary[0], ring = Array.isArray(poly[0][0]) ? poly[0] : poly; c.beginPath(); ring.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = `rgba(74,59,38,${.4 + .6 * dr})`; c.fill();
    c.save(); c.clip(); for (const rv of G.rivers) { if (rv.kind !== 'river') continue; c.strokeStyle = '#4f7fa6'; c.lineWidth = rv.name === 'Bow River' ? 7 : 4; for (const ln of rv.lines) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } }
      c.strokeStyle = 'rgba(241,226,189,.10)'; c.lineWidth = 2; for (const rd of (G.roads || [])) for (const ln of (rd.lines || [])) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } c.restore();
    // boundary draws on
    const n = ring.length, k = Math.floor(n * dr); c.strokeStyle = CREAM; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= k && i < n; i++) { const [x, y] = P(ring[i]); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }
  c.restore();
  M.text(c, 'BOW RIVER', 250, 640, { size: 26, weight: 700, color: '#9cc3e0', alpha: .9 });
  // population: 1906 census, then today
  const a = M.seg(t, .1, .4, 'linear'); pill(c, '1906 CENSUS: 11,967 PEOPLE', CX, 330, a, { size: 50, bg: CREAM });
  const q = M.seg(t, sp * .5, sp * .8, 'outCubic'); if (q > 0) { c.save(); c.globalAlpha *= cl(q * 3); c.fillStyle = 'rgba(12,7,3,.78)'; M.rr(c, CX - 440, 850, 880, 330, 30); c.fill(); c.restore();
    pill(c, 'TODAY', CX, 896, q, { size: 46, bg: GOLD });
    M.counter(c, 1558700, q, CX, 980, { size: 130, color: '#fff', slam: true, accent: GOLD });
    M.text(c, 'CITY OF CALGARY ESTIMATE, 2025', CX, 1126, { size: 36, weight: 800, align: 'center', color: GOLD, alpha: cl(q * 3) }); }
  M.source(c, 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Census of the Northwest Provinces 1906 · City of Calgary, Spring 2026 Economic Outlook', 60, 1452, { size: 19 }); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.2 : t; const z = o.thumb ? 1.03 : 1.04 + .03 * t; c.save(); c.translate(CX, 1300); c.scale(z, z); c.translate(-CX, -1300); prairie(c, T, { mono: true, cam: 100 + T * 220 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 29, 1906', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'Land southwest of Calgary', T, CX, 648, { t0: -.9, every: .05, size: 60, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'sold for over 8×', T, CX, 728, { t0: -.9, every: .05, size: 100, maxW: 1040, color: GOLD });
  M.kinetic(c, 'what it cost.', T, CX, 842, { t0: -.9, every: .05, size: 100, maxW: 1040, color: GOLD });
  c.restore();
  stamp(c, 'MONTHS LATER', CX, 1045, M.seg(T, 1.35, 1.57, 'inCubic'), { size: 56, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 3401, 450], cy: 700, z0: .3, z1: .31, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'date', src: [880, 450, 1700, 110], cy: 930, z0: .6, z1: .62, rot: .008, drop: [.12, .4], seed: 9, hl: [[HL.date, H_(t, .3, Math.max(.7, D * .85))]] });
      pill(c, 'PAGE 1 · DEC 29, 1906', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 120 YEARS AGO TODAY: p. 4 running head + "With the Investor"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'head', src: [1100, 0, 1300, 90], cy: 600, z0: .74, z1: .77, rot: -.008, seed: 4, drop: [0, .35], hl: [[HL.head, H_(t, .3, sp * .55)]] });
      clip(c, t, d, D, { img: 'col', src: [0, 0, 660, 80], cy: 860, z0: 1.4, z1: 1.45, rot: .01, drop: [.15, .55], seed: 21, hl: [[HL.col, H_(t, sp * .6, sp * .9)]] });
      pill(c, '120 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'The Saturday News · Edmonton weekly · p. 4', 1110, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 REAL ESTATE: item lines 1-6
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { src: [0, 8, 832, 310], cy: 870, z0: 1.2, z1: 1.26, rot: -.006, drop: [.02, .4], seed: 31, hl: [[HL.activity, H_(t, .15, sp * .45)], [HL.capital, H_(t, sp * .55, sp * .95)]] });
      pill(c, 'CALGARY REAL ESTATE, 1906', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 56, bg: GOLD });
      credit(c); vfx(c, info); } },
  // 3 THE PRICE: item lines 6-12 (the prices are seen only in the scan), 8x slam
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[3].sceneDur, sp = sc[3].speech;
      clip(c, t, d, D, { src: [0, 264, 832, 356], cy: 800, z0: 1.2, z1: 1.25, rot: .006, drop: [.02, .4], seed: 13, hl: [[HL.land, H_(t, .1, sp * .4)], [HL.sold, H_(t, sp * .42, sp * .8)]] });
      pill(c, 'SOUTHWEST OF THE CITY', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 54, bg: CREAM });
      const p = M.seg(t, sp * .6, sp * .8, 'outBack'); if (p > 0) { c.save(); c.globalAlpha *= cl(p * 3); c.fillStyle = 'rgba(12,7,3,.84)'; M.rr(c, CX - 330, 1035, 660, 250, 30); c.fill(); c.restore(); c.save(); c.translate(CX, 1125); const k = M.lerp(1.7, 1, Math.min(1, p)); c.scale(k, k);
        M.text(c, 'OVER 8×', 0, 0, { size: 150, weight: 800, align: 'center', base: 'middle', color: '#fff' }); c.restore(); M.text(c, 'THE PRICE, MONTHS LATER', CX, 1212, { size: 44, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      credit(c); vfx(c, info); } },
  // 4 NOT RIVALS: item lines 21-25
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[4].sceneDur, sp = sc[4].speech;
      clip(c, t, d, D, { src: [0, 1020, 832, 256], cy: 860, z0: 1.24, z1: 1.29, rot: -.006, drop: [0, .35], seed: 17, hl: [[HL.rivals, H_(t, .2, sp * .62)], [HL.great, H_(t, sp * .7, sp * .97)]] });
      stamp(c, 'NOT RIVALS?', CX, 380, M.seg(t, sp * .5, sp * .64, 'inCubic'), { size: 64, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      credit(c); vfx(c, info); } },
  // 5 TODAY: city limits + population
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { cityScene(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { prairie(c, t + 5, { cam: 900 + t * 120 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Are Calgary and', t, CX, 300, { every: .06, size: 92, maxW: 1000, color: GOLD });
      M.kinetic(c, 'Edmonton', t, CX, 410, { t0: .2, every: .05, size: 92, maxW: 1040 });
      M.kinetic(c, 'still rivals?', t, CX, 520, { t0: .35, every: .05, size: 92, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 650, { t0: .9, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector and prairie wind (hook) are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.35, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .72, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -13 }, { t: T(2) + .3, sfx: 'pop', gain: -13 }, { t: T(2) + SD(2) * .6, sfx: 'pop', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .2, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .45, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .62, sfx: 'ping', gain: -10 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .3, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .52, sfx: 'stamp', gain: -9 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + .15, sfx: 'pop', gain: -14 }, { t: T(5) + SD(5) * .5, sfx: 'ticks', dur: SD(5) * .35, gain: -18 }, { t: T(5) + SD(5) * .86, sfx: 'ping', gain: -11 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
