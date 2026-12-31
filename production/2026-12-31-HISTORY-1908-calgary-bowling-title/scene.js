/* Calgary Insight · CALGARY, ON THIS DAY: Dec 31, 1908 (The Edmonton Daily Bulletin, p. 8, "SPORTING NEWS / BOWLING. / CALGARY BOWLERS WIN."): Calgary won the bowling championship of Alberta, beating Edmonton by one pin; Calgary had won six straight at home, Edmonton won five of six in the return match, and Edmonton's last bowler, needing nine to win, left three pins standing; "the joy of the cowpunchers was great".
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic 1900s bowling alley (no people, no likeness of a real photo); a simplified drawn map of Alberta (Calgary, Edmonton) for the today beat (the Battle of Alberta).
 * Scan: Edmonton Daily Bulletin, Thu Dec 31, 1908, p. 8 (assets/cHead, cTitle, cSeries, cLast) and p. 1 nameplate/date line (assets/cMast); IA EDH_1908123101, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-31-HISTORY-1908-calgary-bowling-title.md).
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
  const m = 10 / z, r = M.rng(o.seed || 1908), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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
const DUR = [5.538, 8.564, 5.865, 4.826, 6.758, 5.138, 3.326];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh eight, Calgary's single-pin win over Edmonton made the news.",
  "A hundred and eighteen years ago today, the Edmonton Daily Bulletin reported that Calgary had won the bowling championship of Alberta.",
  "Calgary had won six straight games at home. Then Edmonton won five of six in the return match.",
  "Edmonton's last bowler needed nine pins to win. He left three standing.",
  "That made Calgary the champions, by a single pin. The paper said the joy of the cowpunchers was great.",
  "Today, the rivalry between Calgary and Edmonton is called the Battle of Alberta.",
  "Calgary or Edmonton: who wins the battle now?"];
const SEG = [[[0, "On this day in nineteen oh eight,"], [2.05, "Calgary's single-pin win over Edmonton"], [4.35, "made the news."]],   // caption times from the measured pauses
  [[0, "A hundred and eighteen years ago today,"], [2.53, "the Edmonton Daily Bulletin reported"], [5.0, "that Calgary"], [5.94, "had won the bowling championship of Alberta."]],
  [[0, "Calgary had won six straight games at home."], [2.72, "Then Edmonton won five of six"], [4.5, "in the return match."]],
  [[0, "Edmonton's last bowler needed nine pins to win."], [3.36, "He left three standing."]],
  [[0, "That made Calgary the champions,"], [2.1, "by a single pin."], [3.55, "The paper said the joy"], [5.0, "of the cowpunchers was great."]],
  [[0, "Today,"], [0.73, "the rivalry between Calgary and Edmonton"], [3.0, "is called the Battle of Alberta."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Daily Bulletin, Dec 31, 1908, p. 8 · ' + ARCH, CREDIT1 = 'Edmonton Daily Bulletin, Dec 31, 1908, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 31, 1908', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: cMast 3950x382 (p. 1 nameplate + date line, cropped above the headline row), cHead 1000x57 (p. 8 running head), cTitle 614x315, cSeries 614x165, cLast 590x306 (p. 8 article) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const k of ['Mast', 'Head', 'Title', 'Series', 'Last']) IMG[k.toLowerCase()] = await M.loadImage(`assets/c${k}.jpg`); };
// rows: cTitle 14-33 "BOWLING." · 62-83 "CALGARY BOWLERS WIN." · 93-113 "The Calgary bowling team won the" · 121-141 "bowling championship of Alberta at the" · 149-169 · 177-199 "...bowlers by the narrow" · 207-227 "margin of one pin. The match was" · 234-255 "...the joy of the" · 267-283 "cowpunchers was great when they won" · 296-311
// cSeries 3-23 · 32-51 · 61-80 "was defeated six straight games in Cal-" · 89-108 "gary on Monday. Yesterday in the re-" · 118-137 "turn match they won five games from" · 147-165 "Calgary."
// cLast 3-25 "...When Sammy Schuelz," · 32-53 · 59-84 "up Edmonton only required 8 pins to" · 88-109 "tie or 9 to win and it looked like a" · 116-137 · 144-166 · 174-195 "...and left" · 205-223 "two pins, on one side and one on the" · 231-253 "other still standing. This made Calgary" · 261-281 "winners by one pin and gave them the"
const R = (y0, y1, x0 = 8, x1 = 606) => [x0, y0 - 3, x1, y1 + 3];
const HL = { mast: [[1380, 338, 2400, 382]], head: [[420, 14, 965, 48]],
  title: [R(62, 83, 90, 530)], champ: [R(93, 113, 400, 606), R(121, 141, 8, 470)], onepin: [R(177, 199, 470, 606), R(207, 227, 8, 300)], joy: [R(234, 255, 380, 606), R(267, 283, 8, 380)],
  six: [R(61, 80, 60, 606), R(89, 108, 8, 110)], five: [R(118, 137, 260, 606), R(147, 165, 8, 115)],
  need: [R(59, 84, 150, 584), R(88, 109, 8, 250)], left: [R(174, 195, 470, 584), R(205, 223, 8, 584), R(231, 253, 8, 250)], won: [R(231, 253, 260, 584), R(261, 281, 8, 584)] };

// ---------- drawn world: a generic 1900s ten-pin alley in perspective (no people, no real place) ----------
const PIN_ROWS = [[0], [-1, 1], [-2, 0, 2], [-3, -1, 1, 3]];   // head pin first; x in half-spacings
const PINS = PIN_ROWS.flatMap((r, i) => r.map(x => ({ x, row: i })));   // 10 pins: idx 0 head ... 6-9 back row
function drawPin(c, x, y, s, o = {}) {   // one wooden pin at base (x, y), height ~ 150*s; o.rot fall angle; o.mono; o.glow
  const T = (r, g, b, a) => tone(o.mono, r, g, b, a);
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (o.glow) { c.save(); c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 40; c.fillStyle = 'rgba(242,182,50,.0)'; c.fillRect(-1, -1, 2, 2); c.restore(); }
  c.beginPath(); c.moveTo(-14, 0); c.bezierCurveTo(-30, -40, -28, -70, -12, -92); c.bezierCurveTo(-6, -100, -8, -112, -14, -124); c.bezierCurveTo(-18, -140, -8, -152, 0, -152); c.bezierCurveTo(8, -152, 18, -140, 14, -124); c.bezierCurveTo(8, -112, 6, -100, 12, -92); c.bezierCurveTo(28, -70, 30, -40, 14, 0); c.closePath();
  if (o.glow) { c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 36; }
  const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, T(206, 196, 176)); g.addColorStop(.45, T(252, 248, 238)); g.addColorStop(1, T(190, 178, 156)); c.fillStyle = g; c.fill(); c.shadowBlur = 0;
  c.fillStyle = T(170, 40, 30); c.fillRect(-9, -112, 18, 5); c.fillRect(-10, -102, 20, 5);   // two neck stripes
  c.restore();
}
function alley(c, t, o = {}) {   // o.mono; o.cam 0..1 push; o.ball [0..1 progress down the lane] ; o.hit time since impact (s) or null; o.keep (indices left standing after the hit)
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), z = 1 + (o.cam || 0) * .12;
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  // back wall and lamps
  const yF = o.yF || 1130, wg = c.createLinearGradient(0, 0, 0, yF); wg.addColorStop(0, T(30, 20, 12)); wg.addColorStop(1, T(84, 56, 32)); c.fillStyle = wg; c.fillRect(-200, -200, W + 400, yF + 220);
  for (const lx of [200, CX, 860]) { const ly = yF - 300, lg = c.createRadialGradient(lx, ly, 4, lx, ly, 260); lg.addColorStop(0, T(255, 226, 160, .55)); lg.addColorStop(1, T(255, 226, 160, 0)); c.fillStyle = lg; c.fillRect(lx - 270, ly - 270, 540, 540); c.fillStyle = T(255, 236, 190); c.beginPath(); c.arc(lx, ly, 14, 0, 7); c.fill(); }
  // pit (dark) behind the pins
  c.fillStyle = T(18, 12, 8); c.fillRect(CX - 320, yF - 150, 640, 170);
  // lane in perspective: near width ~1700 at y=2050, far width ~420 at yF
  const yN = 2050, wF = 420, wN = 1700, X = (u, y) => { const k = (y - yF) / (yN - yF); return CX + u * (wF + (wN - wF) * k) / 2; };
  c.fillStyle = T(52, 34, 20); c.beginPath(); c.moveTo(X(-1.25, yF), yF); c.lineTo(X(1.25, yF), yF); c.lineTo(X(1.25, yN), yN); c.lineTo(X(-1.25, yN), yN); c.fill();   // gutters
  const lg = c.createLinearGradient(0, yF, 0, yN); lg.addColorStop(0, T(150, 100, 52)); lg.addColorStop(1, T(196, 140, 80)); c.fillStyle = lg; c.beginPath(); c.moveTo(X(-1, yF), yF); c.lineTo(X(1, yF), yF); c.lineTo(X(1, yN), yN); c.lineTo(X(-1, yN), yN); c.fill();
  c.strokeStyle = T(140, 92, 48, .55); c.lineWidth = 2; for (let k = -9; k <= 9; k++) { c.beginPath(); c.moveTo(X(k / 10, yF), yF); c.lineTo(X(k / 10, yN), yN); c.stroke(); }   // boards
  c.fillStyle = T(255, 240, 210, .18); c.beginPath(); c.moveTo(X(-.25, yF), yF); c.lineTo(X(.1, yF), yF); c.lineTo(X(.5, yN), yN); c.lineTo(X(-.6, yN), yN); c.fill();   // lamp reflection
  // pins at the far end
  const hit = o.hit, keep = o.keep || [];
  const order = PINS.map((p, i) => ({ p, i })).sort((a, b) => b.p.row - a.p.row);
  for (const { p, i } of order) { const py = yF + 30 - p.row * 34, sx = X(p.x * .15, py), s = .8;
    if (hit == null || keep.includes(i)) { drawPin(c, sx, py, s, { mono: m, glow: o.glowKeep && keep.includes(i) }); continue; }
    const r = M.rng(i * 17 + 3), dir = p.x === 0 ? (r() < .5 ? -1 : 1) : Math.sign(p.x), tt = Math.min(hit, 1.2), fall = Math.min(1, tt * 3.2);
    drawPin(c, sx + dir * tt * (90 + r() * 120), py - Math.sin(Math.min(1, tt * 2.2) * Math.PI) * 50 * (1 - tt * .3) + tt * 30, s, { mono: m, rot: dir * fall * (1.4 + r() * .6) + tt * r() * 2 }); }
  // the ball
  if (o.ball != null && o.ball <= 1) { const u = o.ball, y = yN - 240 - (yN - 240 - (yF + 40)) * (1 - Math.pow(1 - u, 1.6)), k = (y - yF) / (yN - yF), r = 30 + 120 * k, x = X(.08 * Math.sin(u * 3), y);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + r * .9, r * 1.05, r * .25, 0, 0, 7); c.fill();
    const bgd = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); bgd.addColorStop(0, T(90, 84, 80)); bgd.addColorStop(1, T(12, 10, 10)); c.fillStyle = bgd; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = T(0, 0, 0, .8); const a0 = u * 14; for (const [dx, dy] of [[-.18, -.1], [.12, -.22], [.05, .12]]) { c.beginPath(); c.arc(x + r * (dx * Math.cos(a0) - dy * Math.sin(a0)), y + r * (dx * Math.sin(a0) + dy * Math.cos(a0)), r * .09, 0, 7); c.fill(); } }
  c.restore();
}

// ---------- close view: the last ball, seven pins fall, three stay up (two on one side, one on the other) ----------
const KEEP = [3, 6, 9];   // left: pins 3 (second row from back, far left) and 6 (back left); right: pin 9 (back right)
function pinsClose(c, t, sp) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c120a'); g.addColorStop(.5, '#3a2614'); g.addColorStop(1, '#2a1a0e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const lg = c.createLinearGradient(0, 900, 0, H); lg.addColorStop(0, '#9c6a38'); lg.addColorStop(1, '#d9a464'); c.fillStyle = lg; c.beginPath(); c.moveTo(80, 900); c.lineTo(W - 80, 900); c.lineTo(W + 260, H); c.lineTo(-260, H); c.fill();
  c.strokeStyle = 'rgba(120,80,40,.5)'; c.lineWidth = 2; for (let k = -10; k <= 10; k++) { c.beginPath(); c.moveTo(CX + k * 46, 900); c.lineTo(CX + k * 70, H); c.stroke(); }
  const tHit = sp * .64, hit = t >= tHit ? t - tHit : null;
  const order = PINS.map((p, i) => ({ p, i })).sort((a, b) => a.p.row - b.p.row).reverse();
  for (const { p, i } of order) { const py = 1080 - p.row * 62, sx = CX + p.x * 92, s = 1.25 - p.row * .04;
    if (hit == null || KEEP.includes(i)) { drawPin(c, sx, py, s, { glow: hit != null && hit > .6 && KEEP.includes(i) }); continue; }
    const r = M.rng(i * 29 + 5), dir = p.x === 0 ? -1 : Math.sign(p.x), tt = Math.min(hit, 1.4), fall = Math.min(1, tt * 3);
    drawPin(c, sx + dir * tt * (70 + r() * 110) - (KEEP.includes(i) ? 0 : 0), py - Math.sin(Math.min(1, tt * 2) * Math.PI) * 60 * (1 - tt * .4) + tt * 50, s, { rot: dir * fall * (1.5 + r() * .5) + tt * r() * 1.6 }); }
  // the ball rolls in from the bottom, through the middle
  const bp = M.seg(t, 0, tHit + .5, 'linear'); if (bp < 1) { const y = 1950 - (1950 - 960) * bp, r = 150 - 50 * bp, x = CX + 40 - 60 * bp;
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + r * .92, r, r * .22, 0, 0, 7); c.fill();
    const bg2 = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); bg2.addColorStop(0, '#5a5450'); bg2.addColorStop(1, '#0c0a0a'); c.fillStyle = bg2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  const g2 = c.createLinearGradient(0, 0, 0, 760); g2.addColorStop(0, 'rgba(12,7,3,.8)'); g2.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g2; c.fillRect(0, 0, W, 760);
}

// ---------- today: simplified Alberta (lat/long outline), pins on Edmonton and Calgary, a gold arc between them ----------
const AB = [[-120, 60], [-110, 60], [-110, 49], [-114.06, 49], [-114.68, 49.63], [-115.3, 50.4], [-116.29, 51.45], [-117.4, 52.2], [-118.46, 52.88], [-120, 53.8]];
const YYC = [-114.07, 51.05], YEG = [-113.49, 53.55];
function abMap(c, t, D, sp) {
  const g = c.createRadialGradient(CX, 900, 80, CX, 900, 1300); g.addColorStop(0, '#5a4227'); g.addColorStop(1, '#1d140a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .08; c.strokeStyle = CREAM; c.lineWidth = 2; for (let x = -40; x < W + 40; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
  const z = 1 + .06 * M.seg(t, 0, D, 'linear'), kx = 110 * Math.cos(54.5 * Math.PI / 180), ky = 110, P = ([lo, la]) => [CX + (lo + 115) * kx, 880 - (la - 54.5) * ky];
  c.save(); c.translate(CX, 1100); c.scale(z, z); c.translate(-CX, -1100);
  c.beginPath(); AB.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = 'rgba(236,220,182,.92)'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; c.strokeStyle = '#6b4a24'; c.lineWidth = 5; c.stroke();
  st(c, 'ALBERTA', CX + 30, 500, { size: 54, weight: 700, color: '#8a6a3a', shadow: false, tracking: .2 });
  const [ex, ey] = P(YEG), [cx2, cy2] = P(YYC);
  const ar = M.seg(t, sp * .3, sp * .75, 'inOutCubic'); if (ar > 0) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 10; c.lineCap = 'round'; c.setLineDash([2, 22]); c.beginPath(); const N = 40; for (let i = 0; i <= N * ar; i++) { const u = i / N, x = M.lerp(ex, cx2, u) + Math.sin(u * Math.PI) * 170, y = M.lerp(ey, cy2, u); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore(); }
  const pin = (x, y, s, p) => { if (p <= 0) return; c.save(); c.translate(x, y - 6); const kk = M.lerp(.3, 1, Math.min(1, p)); c.scale(kk, kk); c.fillStyle = '#c8321f'; c.beginPath(); c.arc(0, -46, 26, 0, 7); c.fill(); c.beginPath(); c.moveTo(-20, -32); c.lineTo(0, 0); c.lineTo(20, -32); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -46, 10, 0, 7); c.fill(); c.restore();
    M.chip(c, s, x - 30, y - 150, { align: 'right', size: 46, weight: 800, bg: CREAM, color: INK, alpha: cl(p * 3) }); };
  pin(ex, ey, 'EDMONTON', M.seg(t, .1, .45, 'outBack')); pin(cx2, cy2, 'CALGARY', M.seg(t, .3, .65, 'outBack'));
  c.restore();
  pill(c, 'TODAY', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 62, bg: GOLD });
  stamp(c, 'BATTLE OF ALBERTA', CX, 1500, M.seg(t, sp * .62, sp * .8, 'inCubic'), { size: 62, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
  dl(c, 'simplified map', 60, 1660);
}

// ---------- hook ----------
const HIT0 = 1.35;
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.2 : t; alley(c, T, { mono: true, cam: .3 + T * .2, ball: o.thumb ? .82 : cl(T / HIT0), hit: o.thumb ? null : (T >= HIT0 ? T - HIT0 : null) }); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 31, 1908', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'Calgary beat Edmonton', T, CX, 648, { t0: -.9, every: .05, size: 80, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'by ONE pin', T, CX, 750, { t0: -.9, every: .05, size: 124, maxW: 1040, color: GOLD });
  M.kinetic(c, "for Alberta's bowling title", T, CX, 892, { t0: -.9, every: .05, size: 64, maxW: 1040, color: '#f4f4f4' });
  c.restore();
  if (!o.thumb) stamp(c, 'ALBERTA CHAMPIONS', CX, 1480, M.seg(T, HIT0 + .05, HIT0 + .27, 'inCubic'), { size: 52, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  const bigNum = (c, s, sub, y, p) => { if (p <= 0) return; c.save(); c.globalAlpha *= cl(p * 3); c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, CX - 400, y - 120, 800, 230, 30); c.fill(); c.restore(); c.save(); c.translate(CX, y - 20); const k = M.lerp(1.25, 1, Math.min(1, p)); c.globalAlpha *= cl(p * 2.5); c.scale(k, k);
    M.text(c, s, 0, 0, { size: 112, weight: 800, align: 'center', base: 'middle', color: '#fff' }); c.restore(); if (sub) M.text(c, sub, CX, y + 58, { size: 30, weight: 700, align: 'center', color: GOLD, alpha: cl(p * 3) }); };
  const tally = (c, label, a, an, b, bn, y, p, cnt) => { if (p <= 0) return; c.save(); c.globalAlpha *= cl(p * 3); c.fillStyle = 'rgba(12,7,3,.88)'; M.rr(c, 60, y, W - 120, 215, 28); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; M.rr(c, 60, y, W - 120, 215, 28); c.stroke();
    M.text(c, label, CX, y + 24, { size: 40, weight: 800, align: 'center', color: GOLD, tracking: .06 });
    const na = Math.round(an * cnt), nb2 = Math.round(bn * cnt);
    M.text(c, a, 110, y + 135, { size: 46, weight: 800, align: 'left', base: 'middle', color: '#fff' }); M.text(c, String(na), 440, y + 135, { size: 104, weight: 800, align: 'center', base: 'middle', color: '#fff' });
    M.text(c, String(nb2), 600, y + 135, { size: 104, weight: 800, align: 'center', base: 'middle', color: '#fff' }); M.text(c, b, W - 110, y + 135, { size: 46, weight: 800, align: 'right', base: 'middle', color: '#fff' });
    M.text(c, '·', 520, y + 135, { size: 90, weight: 800, align: 'center', base: 'middle', color: GOLD }); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK: the ball rolling at frame 0, pins scatter at 1.35 s
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'mast', src: [0, 0, 3950, 330], cy: 720, z0: .255, z1: .262, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'mast', src: [1200, 320, 1400, 62], cy: 930, z0: .7, z1: .72, rot: .008, drop: [.12, .4], seed: 9, hl: [[HL.mast, H_(t, .3, Math.max(.7, D * .85))]] });
      pill(c, 'PAGE 1 · DEC 31, 1908', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 118 YEARS AGO TODAY: p. 8 running head + headline + first lines
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'head', src: [0, 0, 1000, 57], cy: 540, z0: 1.0, z1: 1.03, rot: -.008, seed: 4, drop: [0, .35], hl: [[HL.head, H_(t, .3, sp * .35)]] });
      clip(c, t, d, D, { img: 'title', src: [0, 0, 614, 172], cy: 860, z0: 1.62, z1: 1.68, rot: .01, drop: [.15, .55], seed: 21, hl: [[HL.title, H_(t, sp * .38, sp * .55)], [HL.champ, H_(t, sp * .62, sp * .95)]] });
      pill(c, '118 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Edmonton Daily Bulletin · p. 8', 1070, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 THE SERIES: six straight in Calgary, then Edmonton five of six
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { img: 'series', src: [0, 0, 614, 165], cy: 640, z0: 1.62, z1: 1.68, rot: -.006, drop: [.02, .4], seed: 31, hl: [[HL.six, H_(t, .15, sp * .42)], [HL.five, H_(t, sp * .55, sp * .9)]] });
      tally(c, 'IN CALGARY', 'CALGARY', 6, 'EDMONTON', 0, 815, M.seg(t, .2, .5, 'linear'), M.seg(t, .3, sp * .42, 'linear'));
      tally(c, 'IN EDMONTON', 'EDMONTON', 5, 'CALGARY', 1, 1060, M.seg(t, sp * .5, sp * .62, 'linear'), M.seg(t, sp * .52, sp * .9, 'linear'));
      credit(c); vfx(c, info); } },
  // 3 THE LAST BALL: needed nine, left three standing
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech; pinsClose(c, t, sp); sepia(c);
      bigNum(c, 'NEEDED 9 PINS', 'to win, as the paper reported', 480, M.seg(t, .1, .35, 'outBack') * (t < sp * .64 ? 1 : cl(1 - (t - sp * .64) * 5)));
      bigNum(c, '3 LEFT STANDING', 'as the paper reported', 480, M.seg(t, sp * .74, sp * .88, 'outBack'));
      dl(c, 'drawn illustration', 60, 1700); vfx(c, info); } },
  // 4 BY A SINGLE PIN + "the joy of the cowpunchers was great"
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[4].sceneDur, sp = sc[4].speech, sw = sp * .5;
      const a1 = t < sw ? 1 : cl(1 - (t - sw) * 4), a2 = M.seg(t, sw, sw + .3, 'linear');
      if (a1 > 0) { c.save(); c.globalAlpha *= a1; clip(c, t, d, D, { img: 'last', src: [0, 168, 590, 138], cy: 700, z0: 1.7, z1: 1.76, rot: .006, drop: [0, .35], seed: 13, hl: [[HL.won, H_(t, .1, sw * .9)]] }); c.restore(); }
      if (a2 > 0) { c.save(); c.globalAlpha *= a2; clip(c, t, d, D, { img: 'title', src: [0, 226, 614, 90], cy: 700, z0: 1.62, z1: 1.68, rot: -.008, seed: 41, hl: [[HL.joy, H_(t, sw + .3, sp * .95)]] }); c.restore(); }
      stamp(c, 'BY ONE PIN', CX, 400, M.seg(t, sp * .18, sp * .3, 'inCubic'), { size: 64, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      const q = M.seg(t, sw + .4, sw + .8, 'outCubic'); if (q > 0) { c.save(); c.globalAlpha *= cl(q * 2); c.fillStyle = 'rgba(12,7,3,.88)'; M.rr(c, 70, 960, W - 140, 330, 30); c.fill();
        st(c, '“the joy of the', CX, 990, { size: 70, italic: true, color: CREAM }); st(c, 'cowpunchers was great”', CX, 1075, { size: 70, italic: true, color: GOLD });
        M.text(c, "the paper's word for Calgary's team", CX, 1200, { size: 34, weight: 700, align: 'center', color: CREAM }); c.restore(); }
      credit(c); vfx(c, info); } },
  // 5 TODAY: the Battle of Alberta
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { abMap(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { alley(c, t + 5, { cam: .2 + t * .05 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.66)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Calgary or Edmonton:', t, CX, 330, { every: .06, size: 74, maxW: 1040, color: GOLD });
      M.kinetic(c, 'who wins', t, CX, 450, { t0: .3, every: .06, size: 110, maxW: 1040 });
      M.kinetic(c, 'the battle now?', t, CX, 590, { t0: .6, every: .07, size: 110, maxW: 1040, highlight: ['battle'], accent: GOLD });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.3, 1.7, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector, ball roll and pin crashes are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: HIT0 + .05, sfx: 'stamp', gain: -9 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + .35, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -13 }, { t: T(2) + .3, sfx: 'ticks', dur: SD(2) * .3, gain: -18 }, { t: T(2) + SD(2) * .52, sfx: 'ticks', dur: SD(2) * .35, gain: -18 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .15, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .76, sfx: 'ping', gain: -10 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .2, sfx: 'thud', gain: -14 }, { t: T(4) + SD(4) * .2, sfx: 'stamp', gain: -9 }, { t: T(4) + SD(4) * .46, sfx: 'pop', gain: -12 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + .25, sfx: 'pop', gain: -12 }, { t: T(5) + SD(5) * .64, sfx: 'stamp', gain: -9 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
window.HITS = { hook: HIT0, last: () => T(3) + SD(3) * .64 };
