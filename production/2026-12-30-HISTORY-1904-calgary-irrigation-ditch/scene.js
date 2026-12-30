/* Calgary Insight · CALGARY, ON THIS DAY: Dec 30, 1904 (Daily Edmonton Bulletin, p. 3, "A New Land of Promise", special correspondence datelined Calgary: the digging at Calgary of what it called the biggest irrigation project in America, excelled only in India and Egypt; three steam diggers advancing about 100 feet a day, leaving a ditch the size of a small river, sixty feet wide).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic prairie with a steam shovel cutting a wide ditch (no people, no likeness of a real photo); today's Calgary (OSM + City of Calgary) with the Western Headworks main canal drawing on from its start on the Bow at Harvie Passage.
 * Scan: Daily Edmonton Bulletin, Fri Dec 30, 1904, p. 3 (assets/art.jpg, cHead.jpg, cDate.jpg) and p. 1 nameplate/date line (assets/cMast.jpg); IA EDE_1904123001, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-30-HISTORY-1904-calgary-irrigation-ditch.md).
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
const DUR = [4.408, 6.559, 7.09, 5.898, 4.619, 5.142, 2.849];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh four, Calgary's giant ditch made the news.",
  "A hundred and twenty-two years ago today, the Daily Edmonton Bulletin printed a report from Calgary.",
  "It called the digging there the biggest irrigation project in America, beaten only in India and Egypt.",
  "It said three steam diggers took huge bites of earth, moving ahead about thirty metres a day.",
  "They left a ditch the size of a small river, about eighteen metres wide.",
  "Today, that canal still starts on the Bow River in Calgary, at Harvie Passage.",
  "Have you seen this canal? Yes or no?"];
const SEG = [[[0, "On this day in nineteen oh four,"], [2.09, "Calgary's giant ditch made the news."]],   // caption times from the measured pauses
  [[0, "A hundred and twenty-two years ago today,"], [2.68, "the Daily Edmonton Bulletin"], [4.64, "printed a report from Calgary."]],
  [[0, "It called the digging there"], [1.54, "the biggest irrigation project in America,"], [4.38, "beaten only in India and Egypt."]],
  [[0, "It said three steam diggers"], [1.6, "took huge bites of earth,"], [3.44, "moving ahead about thirty metres a day."]],
  [[0, "They left a ditch"], [1.0, "the size of a small river,"], [2.8, "about eighteen metres wide."]],
  [[0, "Today, that canal still starts"], [1.8, "on the Bow River in Calgary,"], [3.8, "at Harvie Passage."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Daily Edmonton Bulletin, Dec 30, 1904, p. 3 · ' + ARCH, CREDIT1 = 'Daily Edmonton Bulletin, Dec 30, 1904, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 30, 1904', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: art.jpg 850x1110 (p. 3 col. 2: heading to "twelve to twenty feet deep"), cHead.jpg 1250x100 (p. 3 running head), cDate.jpg 800x75 (p. 3 editorial date), cMast.jpg 5030x705 (p. 1 nameplate + date line, cropped above the headline row) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['art', 'assets/art.jpg'], ['mast', 'assets/cMast.jpg'], ['head', 'assets/cHead.jpg'], ['date', 'assets/cDate.jpg']]) IMG[k] = await M.loadImage(f); };
// art.jpg rows (top-bottom): 44-82 "A New Land of Promise" · 211-246 "Calgary, N. W. T., Dec. 20." · 267-303 "I stopped at Calgary, just in the" · 309-344 · 357-396 "ies, to see the digging of the biggest"
// 407-450 "irrigation project in America, excelled" · 455-493 "only once in India and once in Egypt." · 507-549 "I expected..." · 554-593 · 603-643 "stead, three colossal steam giants," · 648-690 · 701-741 "down, took a huge bite out of the"
// 751-788 · 799-837 · 849-886 "these three machines advance just" · 897-934 "about 100 feet a day, leaving in their" · 945-981 "wake a ditch which is the size of a" · 994-1030 "small river, sixty feet wide and from" · 1040-1080 "twelve to twenty feet deep. This"
const L = (y0, y1, x0 = 16, x1 = 818) => [x0, y0 - 3, x1, y1 + 3];
const HL = { mast: [[1720, 612, 3290, 688]], head: [[470, 18, 1110, 74]], date: [[60, 16, 765, 58]],
  title: [L(44, 82, 110, 734)], dateline: [L(211, 246, 250, 818)],
  big: [L(357, 396, 260, 818), L(407, 450), L(455, 493)],
  giants: [L(603, 643, 150, 818), L(648, 690), L(701, 741)], feet: [L(849, 886), L(897, 934, 16, 560)],
  ditch: [L(897, 934, 560, 818), L(945, 981), L(994, 1030, 16, 640)] };

// ---------- drawn world: a generic prairie, a steam shovel with a long boom biting a wide ditch that runs to the horizon (no people, no real place) ----------
const GY = 1150;   // horizon
function digWorld(c, t, o = {}) {   // o.mono; o.water (0..1: the ditch carries water); o.cam push px
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cam = o.cam || 0, wat = o.water || 0;
  const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, T(78, 100, 132)); g.addColorStop(.6, T(196, 186, 168)); g.addColorStop(1, T(240, 214, 170)); c.fillStyle = g; c.fillRect(-60, -60, W + 120, GY + 80);
  const sg = c.createRadialGradient(260, GY - 140, 10, 260, GY - 140, 240); sg.addColorStop(0, T(255, 236, 190, .9)); sg.addColorStop(.3, T(255, 220, 160, .4)); sg.addColorStop(1, T(255, 220, 160, 0)); c.fillStyle = sg; c.fillRect(0, GY - 400, 600, 400);
  // distant mountains (faint, west) and long clouds
  c.fillStyle = T(150, 160, 178, .55); c.beginPath(); c.moveTo(-40, GY); for (let x = -40; x <= W + 40; x += 40) c.lineTo(x, GY - 40 - 34 * Math.abs(Math.sin(x * .011)) - 18 * Math.abs(Math.sin(x * .037))); c.lineTo(W + 40, GY); c.fill();
  c.fillStyle = T(250, 240, 226, .4); const rc = M.rng(9); for (let k = 0; k < 5; k++) { const x = ((rc() * 1500 + t * 7) % 1500) - 240, y = 180 + rc() * 360, s = 90 + rc() * 80; c.beginPath(); c.ellipse(x, y, s * 1.8, s * .22, 0, 0, 7); c.fill(); }
  // ground
  const gg = c.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, T(186, 170, 126)); gg.addColorStop(1, T(150, 128, 86)); c.fillStyle = gg; c.fillRect(-60, GY, W + 120, H - GY + 60);
  const rd = M.rng(21); for (let k = 0; k < 50; k++) { const y = GY + 10 + Math.pow(rd(), 1.5) * (H - GY), s = (y - GY) / (H - GY); c.fillStyle = T(120, 104, 66, .35); c.beginPath(); c.ellipse(rd() * W, y, 20 + s * 80, 2 + s * 6, 0, 0, 7); c.fill(); }
  // the ditch: a wide channel in perspective from the bottom-right to a vanishing point on the horizon
  const vx = 640, vy = GY + 2, z = 1 + cam / 2400;
  const Lb = 330 - 260 * (z - 1), Rb = 1080 + 140 * (z - 1);
  c.fillStyle = T(92, 70, 44); c.beginPath(); c.moveTo(vx - 6, vy); c.lineTo(vx + 6, vy); c.lineTo(Rb + 60, H + 40); c.lineTo(Lb - 60, H + 40); c.closePath(); c.fill();   // spoil banks
  c.fillStyle = T(60, 44, 28); c.beginPath(); c.moveTo(vx - 3, vy); c.lineTo(vx + 3, vy); c.lineTo(Rb - 40, H + 40); c.lineTo(Lb + 40, H + 40); c.closePath(); c.fill();   // ditch floor
  if (wat > 0) { const wg = c.createLinearGradient(0, vy, 0, H); wg.addColorStop(0, T(150, 176, 196, wat)); wg.addColorStop(1, T(80, 120, 150, wat)); c.fillStyle = wg; c.beginPath(); c.moveTo(vx - 2, vy); c.lineTo(vx + 2, vy); c.lineTo(Rb - 60, H + 40); c.lineTo(Lb + 60, H + 40); c.closePath(); c.fill();
    c.strokeStyle = T(230, 240, 246, .35 * wat); c.lineWidth = 3; for (let k = 0; k < 14; k++) { const p = ((k / 14 + t * .08) % 1), y = vy + Math.pow(p, 2) * (H - vy), hw = (y - vy) / (H - vy); c.beginPath(); c.moveTo(vx + (Lb + 60 - vx) * hw * .8 + 30, y); c.lineTo(vx + (Rb - 60 - vx) * hw * .6, y + 2); c.stroke(); } }
  // spoil piles along the left bank
  const rp = M.rng(5); for (let k = 0; k < 9; k++) { const p = (k + .5) / 9, y = vy + Math.pow(p, 1.8) * (H - vy), s = (y - vy) / (H - vy), x = vx + (Lb - 120 - vx) * s; c.fillStyle = T(120, 96, 62); c.beginPath(); c.ellipse(x, y, 60 + 200 * s, 16 + 70 * s, 0, Math.PI, 0); c.fill(); }
  // the steam shovel (generic 1900s railway-type shovel on the left bank): cab, boiler stack, long boom, dipper arm swinging into the ditch
  const bx = 260 - 40 * (z - 1), by = 1520 + 60 * (z - 1), S2 = .95 * z;
  c.save(); c.translate(bx, by); c.scale(S2, S2);
  const cyc = (t * .55) % 1, dip = Math.sin(cyc * Math.PI * 2), sw = .18 * Math.sin(cyc * Math.PI * 2 + .8);
  c.fillStyle = T(34, 30, 28); c.fillRect(-190, 30, 380, 46); for (const wx of [-140, -60, 20, 100]) { c.beginPath(); c.arc(wx + 20, 96, 26, 0, 7); c.fill(); }   // truck and wheels
  c.fillStyle = T(52, 44, 38); c.fillRect(-170, -150, 300, 180); c.fillStyle = T(70, 58, 48); c.fillRect(-160, -170, 280, 26);   // cab and roof
  c.fillStyle = T(200, 180, 130, .55); c.fillRect(-140, -120, 60, 60); c.fillRect(-60, -120, 60, 60);   // cab windows (empty)
  c.fillStyle = T(30, 26, 24); c.fillRect(70, -290, 34, 150);   // stack
  for (let k = 0; k < 9; k++) { const life = (t * .6 + k / 9) % 1; c.fillStyle = T(236, 232, 226, .5 * (1 - life)); c.beginPath(); c.arc(87 + life * 160, -300 - life * 260, 18 + life * 70, 0, 7); c.fill(); }   // steam
  c.save(); c.translate(120, -60); c.rotate(-.55 + sw); c.fillStyle = T(40, 34, 30); c.fillRect(0, -14, 520, 28);   // boom
  c.strokeStyle = T(40, 34, 30); c.lineWidth = 6; c.beginPath(); c.moveTo(0, -14); c.lineTo(260, -80); c.lineTo(520, -14); c.stroke();
  c.translate(470, 0); c.rotate(1.1 + .45 * dip); c.fillRect(-10, 0, 20, 330); c.translate(0, 330); c.rotate(-.4 - .3 * dip);   // dipper arm
  c.fillStyle = T(30, 26, 24); c.beginPath(); c.moveTo(-50, -20); c.lineTo(60, -20); c.lineTo(70, 70); c.lineTo(-40, 80); c.closePath(); c.fill();   // bucket
  c.fillStyle = T(240, 240, 240); for (let k = 0; k < 4; k++) c.fillRect(-36 + k * 28, 76, 10, 16);   // teeth
  if (dip > .2) { c.fillStyle = T(110, 86, 56); c.beginPath(); c.ellipse(10, -10, 52, 22, 0, Math.PI, 0); c.fill(); }   // a bite of earth
  c.restore(); c.restore();
  // a second and third shovel far down the ditch (small silhouettes)
  for (const [p, ph] of [[.18, .4], [.07, .8]]) { const y = vy + Math.pow(p, 1.8) * (H - vy), s = (y - vy) / (H - vy), x = vx + (Lb - 40 - vx) * s; c.save(); c.translate(x, y); c.scale(s * 1.6 + .08, s * 1.6 + .08); c.fillStyle = T(46, 40, 36); c.fillRect(-170, -150, 300, 180); c.fillRect(70, -290, 34, 150); c.save(); c.translate(120, -60); c.rotate(-.55 + .15 * Math.sin(t * 3 + ph * 7)); c.fillRect(0, -14, 520, 28); c.restore();
    for (let k = 0; k < 5; k++) { const life = (t * .6 + k / 5 + ph) % 1; c.fillStyle = T(236, 232, 226, .45 * (1 - life)); c.beginPath(); c.arc(87 + life * 120, -300 - life * 200, 20 + life * 60, 0, 7); c.fill(); } c.restore(); }
}

// ---------- today: Calgary from above (OSM + City of Calgary), the Western Headworks main canal drawing on from its start on the Bow at Harvie Passage ----------
function canalMap(c, t, D, sp) {
  c.fillStyle = '#1c150c'; c.fillRect(0, 0, W, H); const G = window.GEO; if (!G) return;
  const s = .066, ox = 540 - 8000 * s, oy = 980 - 3300 * s; const P = p => [ox + p[0] * s, oy - p[1] * s];
  const pull = M.seg(t, 0, D, 'linear'), z = 1.0 + .08 * pull, canal = G.rivers.find(r => r.kind === 'canal' && r.lines.length && r.lines[0].length > 10).lines[0];
  const st0 = canal[0], [hx, hy] = P(st0);
  c.save(); c.translate(hx, hy); c.scale(z, z); c.translate(-hx, -hy);
  const poly = G.boundary[0], ring = Array.isArray(poly[0][0]) ? poly[0] : poly; c.beginPath(); ring.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = 'rgba(74,59,38,.85)'; c.fill(); c.strokeStyle = 'rgba(241,226,189,.45)'; c.lineWidth = 3; c.stroke();
  c.save(); c.clip(); c.strokeStyle = 'rgba(241,226,189,.10)'; c.lineWidth = 3; for (const rd of (G.roads || [])) for (const ln of (rd.lines || [])) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } c.restore();
  for (const rv of G.rivers) { if (rv.kind !== 'river') continue; c.strokeStyle = '#4f7fa6'; c.lineWidth = rv.name === 'Bow River' ? 11 : 6; for (const ln of rv.lines) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } }
  // the canal draws on from the Bow, with a moving water glint
  const dr = M.seg(t, sp * .15, sp * .8, 'inOutCubic'), n = canal.length, k = Math.max(1, Math.floor(n * dr));
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 22; c.beginPath(); for (let i = 0; i <= k && i < n; i++) { const [x, y] = P(canal[i]); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 9; c.stroke();
  c.restore();
  { const bw = G.rivers.find(r => r.name === 'Bow River'), bp = bw.lines.flat().find(p => p[1] < -4500 && p[0] > 2000) || [3000, -6000], [bx2, by2] = P(bp); M.text(c, 'BOW RIVER', hx + (bx2 - hx) * z - 30, hy + (by2 - hy) * z, { size: 32, weight: 800, align: 'right', color: '#9cc3e0' }); }
  // pin at the canal's start
  const pp = M.seg(t, .2, .55, 'outBack'); if (pp > 0) { c.save(); c.translate(hx, hy - 6); const kk = M.lerp(.3, 1, Math.min(1, pp)); c.scale(kk, kk); c.fillStyle = '#c8321f'; c.beginPath(); c.arc(0, -46, 26, 0, 7); c.fill(); c.beginPath(); c.moveTo(-20, -32); c.lineTo(0, 0); c.lineTo(20, -32); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -46, 10, 0, 7); c.fill(); c.restore();
    pill(c, 'HARVIE PASSAGE', hx + 40, hy - 150, pp, { size: 48, bg: CREAM }); }
  const ql = M.seg(t, sp * .55, sp * .8, 'linear'); if (ql > 0) { const [ex, ey] = P(canal[Math.floor(n * .62)]); M.chip(c, 'WESTERN HEADWORKS CANAL', CX, ey + 150, { align: 'center', size: 40, weight: 800, bg: GOLD, color: '#1a1208', alpha: ql }); }
  pill(c, 'TODAY', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 62, bg: GOLD });
  M.source(c, 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Western Irrigation District', 60, 1452, { size: 20 }); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.1 : t; const z = o.thumb ? 1.03 : 1.04 + .03 * t; c.save(); c.translate(CX, 1300); c.scale(z, z); c.translate(-CX, -1300); digWorld(c, T, { mono: true, cam: 100 + T * 200 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 30, 1904', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'A ditch the size of', T, CX, 648, { t0: -.9, every: .05, size: 72, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'a small river', T, CX, 738, { t0: -.9, every: .05, size: 112, maxW: 1040, color: GOLD });
  M.kinetic(c, 'was being dug at Calgary', T, CX, 866, { t0: -.9, every: .05, size: 64, maxW: 1040, color: '#f4f4f4' });
  c.restore();
  stamp(c, 'BIGGEST IN AMERICA?', CX, 1045, M.seg(T, 1.35, 1.57, 'inCubic'), { size: 52, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'art'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  const bigNum = (c, s, sub, y, p, sub2) => { if (p <= 0) return; c.save(); c.globalAlpha *= cl(p * 3); c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, CX - 380, y - 120, 760, sub2 ? 300 : 250, 30); c.fill(); c.restore(); c.save(); c.translate(CX, y - 20); const k = M.lerp(1.25, 1, Math.min(1, p)); c.globalAlpha *= cl(p * 2.5); c.scale(k, k);
    M.text(c, s, 0, 0, { size: 130, weight: 800, align: 'center', base: 'middle', color: '#fff' }); c.restore(); M.text(c, sub, CX, y + 62, { size: 30, weight: 700, align: 'center', color: GOLD, alpha: cl(p * 3) }); if (sub2) M.text(c, sub2, CX, y + 112, { size: 30, weight: 700, align: 'center', color: CREAM, alpha: cl(p * 3) }); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'mast', src: [0, 0, 5030, 600], cy: 720, z0: .205, z1: .212, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'mast', src: [1500, 560, 2000, 145], cy: 940, z0: .5, z1: .52, rot: .008, drop: [.12, .4], seed: 9, hl: [[HL.mast, H_(t, .3, Math.max(.7, D * .85))]] });
      pill(c, 'PAGE 1 · DEC 30, 1904', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 122 YEARS AGO TODAY: p. 3 running head + the article heading and dateline
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'head', src: [100, 0, 1150, 100], cy: 560, z0: .9, z1: .93, rot: -.008, seed: 4, drop: [0, .35], hl: [[HL.head, H_(t, .3, sp * .45)]] });
      clip(c, t, d, D, { src: [0, 20, 850, 240], cy: 880, z0: 1.18, z1: 1.23, rot: .01, drop: [.15, .55], seed: 21, hl: [[HL.title, H_(t, sp * .5, sp * .72)], [HL.dateline, H_(t, sp * .74, sp * .95)]] });
      pill(c, '122 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Daily Edmonton Bulletin · p. 3', 1150, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 BIGGEST IN AMERICA? "I stopped at Calgary ... once in Egypt."
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { src: [0, 255, 850, 250], cy: 860, z0: 1.18, z1: 1.24, rot: -.006, drop: [.02, .4], seed: 31, hl: [[HL.big, H_(t, .15, sp * .92)]] });
      pill(c, 'THE BIGGEST IN AMERICA?', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 56, bg: GOLD });
      note(c, 'as the paper reported', 1160, M.seg(t, .3, .55, 'linear'));
      credit(c); vfx(c, info); } },
  // 3 THREE STEAM DIGGERS, ~30 m a day
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[3].sceneDur, sp = sc[3].speech;
      clip(c, t, d, D, { src: [0, 598, 850, 345], cy: 690, z0: 1.16, z1: 1.21, rot: .006, drop: [.02, .4], seed: 13, hl: [[HL.giants, H_(t, .1, sp * .45)], [HL.feet, H_(t, sp * .55, sp * .85)]] });
      bigNum(c, '≈ 30 m A DAY', 'converted from 100 feet', 1080, M.seg(t, sp * .7, sp * .88, 'outBack'), 'as the paper reported');
      credit(c); vfx(c, info); } },
  // 4 A SMALL RIVER, ~18 m wide
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[4].sceneDur, sp = sc[4].speech;
      clip(c, t, d, D, { src: [0, 890, 850, 150], cy: 740, z0: 1.2, z1: 1.25, rot: -.006, drop: [0, .35], seed: 17, hl: [[HL.ditch, H_(t, .15, sp * .8)]] });
      stamp(c, 'A SMALL RIVER', CX, 400, M.seg(t, sp * .3, sp * .44, 'inCubic'), { size: 62, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      const wb = M.seg(t, sp * .55, sp * .9, 'outCubic'); if (wb > 0) { c.save(); c.fillStyle = 'rgba(79,127,166,.9)'; const bw = 900 * wb; M.rr(c, CX - bw / 2, 960, bw, 40, 12); c.fill(); c.fillStyle = CREAM; c.fillRect(CX - bw / 2 - 4, 940, 8, 80); c.fillRect(CX + bw / 2 - 4, 940, 8, 80); c.restore(); }
      bigNum(c, '≈ 18 m WIDE', 'converted from 60 feet', 1150, M.seg(t, sp * .62, sp * .8, 'outBack'), 'as the paper reported');
      credit(c); vfx(c, info); } },
  // 5 TODAY: the canal on the map
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { canalMap(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { digWorld(c, t + 5, { cam: 300 + t * 60, water: 1 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Have you seen', t, CX, 330, { every: .06, size: 104, maxW: 1000, color: GOLD });
      M.kinetic(c, 'this canal?', t, CX, 460, { t0: .25, every: .05, size: 104, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 620, { t0: .8, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.3, 1.7, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector, steam chuffs (hook) and water (map) are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.35, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .72, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -13 }, { t: T(2) + .3, sfx: 'pop', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .2, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .72, sfx: 'ping', gain: -10 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + SD(4) * .32, sfx: 'stamp', gain: -9 }, { t: T(4) + SD(4) * .55, sfx: 'ticks', dur: SD(4) * .35, gain: -18 }, { t: T(4) + SD(4) * .64, sfx: 'ping', gain: -11 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + .25, sfx: 'pop', gain: -12 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
