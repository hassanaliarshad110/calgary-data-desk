/* Calgary Insight · CALGARY, ON THIS DAY: Dec 24, 1910 (the paper reported: Calgary's Ezra Riley, a former MLA, gave six acres for an athletic ground).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); drawn prairie field being staked out, today's map (OSM + City of Calgary) diving to Riley Park, Hillhurst.
 * Scan: The Saturday News (Edmonton), Sat Dec 24, 1910, p. 1, col. 3 (assets/item.jpg) and p. 1 nameplate/date line (assets/date.jpg);
 * IA SDN_1910122401, Peel's Prairie Provinces. Every word on screen maps to the claims table (packages/2026-12-24-HISTORY-1910-riley-athletic-ground.md).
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
  const m = 10 / z, r = M.rng(o.seed || 1910), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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
const DUR = [6.338, 6.556, 8.575, 6.381, 2.457, 5.546, 4.403];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen ten, Calgary's Ezra Riley made the paper for giving away land for sport.",
  "Riley, a former member of the legislature, gave almost two and a half hectares for an athletic ground.",
  "A hundred and sixteen years ago today, Edmonton's Saturday News called it an example to the wealthy men of Calgary and other cities.",
  "Then it joked that this was less costly, and a great deal more satisfying, than being an MLA.",
  "The paper didn't say where the ground was.",
  "Today, the Riley name is on Riley Park in Hillhurst, where cricket is still played.",
  "Should wealthy Calgarians give more land for parks, yes or no?"];
const SEG = [[[0, "On this day in nineteen ten,"], [2.02, "Calgary's Ezra Riley made the paper"], [4.15, "for giving away land for sport."]],   // caption times from the measured pauses
  [[0, "Riley,"], [0.84, "a former member of the legislature,"], [2.99, "gave almost two and a half hectares"], [4.74, "for an athletic ground."]],
  [[0, "A hundred and sixteen years ago today,"], [2.56, "Edmonton's Saturday News called it"], [4.52, "an example to the wealthy men"], [6.45, "of Calgary and other cities."]],
  [[0, "Then it joked that this was less costly,"], [2.73, "and a great deal more satisfying,"], [4.96, "than being an MLA."]],
  [[0, "The paper didn't say where the ground was."]],
  [[0, "Today,"], [0.55, "the Riley name is on Riley Park in Hillhurst,"], [3.87, "where cricket is still played."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'The Saturday News (Edmonton), Dec 24, 1910, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 24, 1910', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: assets/item.jpg 1186x956 (p. 1 col. 3 item), assets/date.jpg 2400x611 (p. 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg']]) IMG[k] = await M.loadImage(f); };
// printed lines in item.jpg (y bands): 1 "Mr. E. H. Riley, ex-M.P.P. of Calgary, has" 77-116 · 2 "set an example to the wealthy men of that and other" 132-165
// 3 "cities by donating six acres of land for the purposes" 182-223 · 4 "of an athletic ground and arranging to have it fitted" 232-273 · 5 "up so that it will fully answer the purpose intended." 283-323
// 12 "with a smaller outlay. Mr. Riley will find that to" 633-668 · 13 "thus earn the gratitude of present and future genera-" 685-725
// 14 "tions of citizens is less costly and a great deal more" 736-776 · 15 "satisfactory than being member for Gleichen." 785-821
const L_ = (y0, y1, x0 = 52, x1 = 1058) => [x0, y0 - 3, x1, y1 + 3];
const SRC = [50, 60, 1012, 780], SRC_TOP = [50, 60, 1012, 280], SRC_JOKE = [50, 615, 1012, 225];
const HL = { date: [[796, 567, 1512, 597]], name: [L_(77, 116, 96)],
  example: [L_(132, 165), L_(182, 223, 52, 150)], donate: [L_(182, 223, 150), L_(232, 273, 52, 420)],
  joke: [L_(633, 668, 700), L_(685, 725), L_(736, 776), L_(785, 821, 52, 770)] };

// ---------- drawn world ----------
// prairie field on the edge of a small town: sky, low hills, grass; mono = black and white (hook)
function field(c, t, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), gy = o.ground || 1180;
  const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, T(84, 66, 52)); g.addColorStop(.6, T(176, 132, 88)); g.addColorStop(1, T(230, 190, 132)); c.fillStyle = g; c.fillRect(-80, -80, W + 160, gy + 100);
  const r = M.rng(19); for (let i = 0; i < 5; i++) { const x = ((r() * 1500 + t * (10 + r() * 14)) % 1600) - 260, y = 330 + r() * 480, s = .7 + r() * .9; c.fillStyle = T(250, 236, 206, .14 + r() * .08); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 70 * s, y + Math.sin(k * 2) * 14, 110 * s, 40 * s, 0, 0, 7); c.fill(); } }
  // far hills, then a small generic town edge (low frame buildings, a church spire, no real place)
  c.fillStyle = T(150, 120, 92); c.beginPath(); c.moveTo(-80, gy); for (let x = -80; x <= W + 80; x += 40) c.lineTo(x, gy - 70 - 40 * Math.sin(x / 210 + 1) - 22 * Math.sin(x / 77)); c.lineTo(W + 80, gy); c.fill();
  c.fillStyle = T(92, 70, 52); const rr = M.rng(7); let x = -30; while (x < W + 30) { const w = 50 + rr() * 70, hh = 30 + rr() * 70; c.fillRect(x, gy - hh, w, hh); c.beginPath(); c.moveTo(x - 4, gy - hh); c.lineTo(x + w / 2, gy - hh - 26); c.lineTo(x + w + 4, gy - hh); c.fill(); x += w + 10 + rr() * 30; }
  c.fillRect(720, gy - 190, 26, 120); c.beginPath(); c.moveTo(714, gy - 190); c.lineTo(733, gy - 260); c.lineTo(752, gy - 190); c.fill();
  // the field: grass running to the bottom edge
  const fg = c.createLinearGradient(0, gy, 0, H); fg.addColorStop(0, T(150, 150, 96)); fg.addColorStop(1, T(96, 110, 62)); c.fillStyle = fg; c.fillRect(-80, gy - 4, W + 160, H - gy + 90);
  const gr = M.rng(3); c.strokeStyle = T(70, 84, 44, .5); c.lineWidth = 3; for (let i = 0; i < 160; i++) { const px = gr() * W, py = gy + Math.pow(gr(), .7) * (H - gy), s = .3 + (py - gy) / (H - gy) * 1.4; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 6 * s, py - 22 * s); c.stroke(); }
  // perspective plot: four stakes and a rope outline drawn in (o.plot 0..1), a goal frame at the far end (o.posts 0..1)
  const P = [[300, gy + 90], [780, gy + 90], [1040, H - 160], [40, H - 160]], pl = o.plot ?? 1;
  if (pl > 0) { c.save(); c.strokeStyle = T(248, 236, 200, .95); c.lineWidth = 7; c.setLineDash([26, 14]); c.lineDashOffset = -t * 30; c.beginPath(); const per = 4 * pl;
    for (let k = 0; k < 4; k++) { const f = Math.max(0, Math.min(1, per - k)); if (f <= 0) break; const a = P[k], b = P[(k + 1) % 4]; if (k === 0) c.moveTo(a[0], a[1]); c.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); } c.stroke(); c.restore();
    P.forEach((p, k) => { const s = .5 + (p[1] - gy) / (H - gy) * 1.2, a = Math.max(0, Math.min(1, per - k + .6)); if (a <= 0) return; c.save(); c.globalAlpha *= a; c.fillStyle = T(120, 84, 48); c.fillRect(p[0] - 7 * s, p[1] - 70 * s, 14 * s, 74 * s); c.fillStyle = T(200, 60, 40); c.fillRect(p[0] - 7 * s, p[1] - 70 * s, 14 * s, 14 * s); c.restore(); }); }
  const po = o.posts ?? 0; if (po > 0) { c.save(); c.globalAlpha *= Math.min(1, po * 2); c.strokeStyle = T(250, 246, 236); c.lineWidth = 8; const gx = 540, gyy = gy + 96, hh = 150 * Math.min(1, po);
    c.beginPath(); c.moveTo(gx - 80, gyy); c.lineTo(gx - 80, gyy - hh); c.moveTo(gx + 80, gyy); c.lineTo(gx + 80, gyy - hh); c.moveTo(gx - 80, gyy - 60); c.lineTo(gx + 80, gyy - 60); c.stroke(); c.restore(); }
  // a few small figures far off (silhouettes, no faces): o.people 0..1
  const pp = o.people ?? 0; if (pp > 0) { const rq = M.rng(51); for (let i = 0; i < 9; i++) { if (rq() > pp) continue; const u = rq(), px = 260 + rq() * 560 + Math.sin(t * 1.3 + i) * 30, py = gy + 140 + u * 380, s = .5 + u * .8; c.fillStyle = T(36, 26, 18, .9);
    c.beginPath(); c.arc(px, py - 62 * s, 10 * s, 0, 7); c.fill(); c.fillRect(px - 9 * s, py - 52 * s, 18 * s, 32 * s); const sw = Math.sin(t * 6 + i) * 8 * s; c.fillRect(px - 8 * s + sw * .3, py - 20 * s, 6 * s, 20 * s); c.fillRect(px + 2 * s - sw * .3, py - 20 * s, 6 * s, 20 * s); } } }

// cricket wicket + bat icon (drawn, generic)
function wicket(c, x, y, k, a = 1) { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.globalAlpha *= a; c.fillStyle = CREAM; c.strokeStyle = INK; c.lineWidth = 3;
  for (const dx of [-26, 0, 26]) { M.rr(c, dx - 6, -110, 12, 110, 4); c.fill(); c.stroke(); } M.rr(c, -34, -120, 32, 9, 3); c.fill(); M.rr(c, 2, -120, 32, 9, 3); c.fill();
  c.save(); c.translate(70, -10); c.rotate(-.5); c.fillStyle = '#d9b77a'; M.rr(c, -12, -120, 24, 92, 8); c.fill(); c.stroke(); c.fillStyle = '#3a2716'; M.rr(c, -5, -160, 10, 44, 4); c.fill(); c.restore(); c.restore(); }

// today's Calgary from above (OSM + City of Calgary), diving to Riley Park in Hillhurst
const RILEY = M.geo.xy(51.05846, -114.08907);
function todayMap(c, t, o = {}) {
  const cols = { land: '#3a3227', park: '#55653d', water: '#3f6f98', building: '#6a5d4b', road: '#8a7a62', motorway: '#c79a4a', community: '#f1e2bd' };
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 60000 } });
  M.geo.addBase(w, { buildings: true, communities: true, highlightCommunity: o.hi ? 'HILLHURST' : null, hiColor: GOLD, hiAlpha: .35 * (o.hi || 0), lineAlpha: .14, colors: cols });
  if (o.pinP != null) { M.pin(w, RILEY, 'Riley Park', { p: o.pinP, scale: 1.5 }); if (o.pinP > .6) M.ping(w, RILEY, t, { r: 160 }); }
  const cam = M.moves.dive(RILEY, o.p, { h0: o.h0 || 16000, h1: o.h1 || 2600, back0: 1, back1: o.back1 || 1800 }); cam.fov = 55;
  w.render(c, M.camera(cam, W, H));
  // sepia wash to keep the series look
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(240,214,160,.55)'; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, z = o.thumb ? 1.04 : 1 + .04 * t; c.save(); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500);
  field(c, t, { mono, plot: o.thumb ? 1 : cl(.35 + t * .3), posts: 1, people: .7 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1040); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.4, 'rgba(0,0,0,.62)'); g.addColorStop(.8, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1040);
  stamp(c, 'DONATED', CX - 10, o.thumb ? 1080 : 1110, M.seg(T, 1.45, 1.67, 'inCubic'), { size: 96, rot: -.05, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 24, 1910', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'A former MLA gave away', T, CX, 640, { t0: -.9, every: .05, size: 72, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'land for an', T, CX, 726, { t0: -.9, every: .05, size: 76, maxW: 1040, color: GOLD });
  M.kinetic(c, 'athletic ground.', T, CX, 816, { t0: -.9, every: .05, size: 76, maxW: 1040, color: GOLD }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const dim = (c, a) => { c.fillStyle = `rgba(12,7,3,${a})`; c.fillRect(0, 0, W, H); };
  const topShade = (c, h = 900, a = .8) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(16,9,3,${a})`); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: page 1 nameplate + date line, then the item's first line (Riley, ex-M.P.P. of Calgary)
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 2400, 611], cy: 560, z0: .44, z1: .45, rot: -.01, drop: [0, .4], seed: 3, hl: [[HL.date, H_(t, .4, 1.0)]] });
      clip(c, t, d, D, { src: SRC_TOP, cy: 1060, z0: 1.04, z1: 1.08, rot: .01, drop: [.3, .75], seed: 21, hl: [[HL.name, H_(t, .9, D * .8)]] });
      pill(c, 'PAGE 1 · SATURDAY', CX, 735, M.seg(t, .2, .5, 'linear'), { size: 50 }); credit(c); vfx(c, info); } },
  // 1 THE GIFT: a former MLA, about 2.4 ha (six acres as printed), an athletic ground
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[1].sceneDur, sp = sc[1].speech, d = drift(info.t, 1);
      const z = 1 + .03 * t; c.save(); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500); field(c, t + 3, { plot: M.seg(t, sp * .4, sp * .95, 'inOutSine'), posts: M.seg(t, sp * .7, sp, 'outBack'), people: 0 }); c.restore();
      topShade(c, 1080, .84);
      pill(c, 'FORMER MEMBER OF THE LEGISLATURE', CX, 316, M.seg(t, .1, .4, 'linear'), { size: 44 });
      const p = M.seg(t, sp * .42, sp * .7, 'outCubic'); if (p > 0) { M.counter(c, 2.4, p, CX, 400, { size: 170, color: '#fff', prefix: '≈', decimals: 1, slam: true, accent: GOLD }); M.text(c, 'HECTARES', CX, 582, { size: 64, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      clip(c, t, d, D, { src: [50, 170, 1012, 115], cy: 800, z0: .98, z1: 1.0, rot: .006, drop: [sp * .55, sp * .75], seed: 13, hl: [[HL.donate, H_(t, sp * .68, sp * .98)]] });
      note(c, '“six acres” as printed · converted: 1 acre = 0.4047 ha', 920, M.seg(t, sp * .75, sp * .85, 'linear'), { size: 28 });
      dl(c, 'drawn illustration · not the real site', 60, 1506); credit(c); vfx(c, info); } },
  // 2 "AN EXAMPLE TO THE WEALTHY MEN"
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, d = drift(info.t, 1);
      c.save(); c.translate(0, 60); hookArt(c, t + 3, { sepia: true }); c.restore(); dim(c, .55);
      clip(c, t, d, D, { src: SRC_TOP, cy: 860, z0: 1.04, z1: 1.1, rot: -.006, drop: [.05, .5], seed: 9, hl: [[HL.name, H_(t, .5, 1.3)], [HL.example, H_(t, sp * .5, sp * .95)]] });
      pill(c, '116 YEARS AGO TODAY', CX, 330, M.seg(t, .1, .4, 'linear'), { size: 62 });
      note(c, 'The Saturday News · Edmonton · Dec 24, 1910', 1150, M.seg(t, sp * .25, sp * .35, 'linear'));
      dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 3 THE JOKE: less costly and a great deal more satisfactory than being member for Gleichen
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = desk(c, info);
      clip(c, t, d, D, { src: SRC_JOKE, cy: 820, z0: 1.04, z1: 1.09, rot: .008, drop: [.02, .45], seed: 31, hl: [[HL.joke, H_(t, sp * .1, sp * .95)]] });
      pill(c, '“LESS COSTLY”', CX - 230, 380, M.seg(t, sp * .2, sp * .32, 'linear'), { size: 54, bg: GOLD });
      pill(c, '“MORE SATISFACTORY”', CX + 170, 480, M.seg(t, sp * .45, sp * .57, 'linear'), { size: 54, bg: GOLD });
      note(c, 'Riley had been MLA for Gleichen until 1910', 1080, M.seg(t, sp * .7, sp * .8, 'linear'));
      credit(c); vfx(c, info); } },
  // 4 WHERE? today's map, high
  { dur: sc[4].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => { const D = sc[4].sceneDur;
      todayMap(c, t, { p: M.seg(t, 0, D, 'linear') * .25 }); topShade(c, 760, .82);
      const a = M.seg(t, .1, .4, 'outBack'); if (a > 0) { c.save(); c.translate(CX, 1000); c.scale(a, a); c.globalAlpha *= Math.min(1, a); M.text(c, '?', 0, 0, { size: 300, weight: 800, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
      pill(c, 'WHERE WAS IT?', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 64 }); note(c, 'The paper did not say', 450, M.seg(t, .4, .6, 'linear'));
      M.source(c, 'Map data © OpenStreetMap contributors · City of Calgary Open Data', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 5 TODAY: Riley Park, Hillhurst, cricket
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[5].sceneDur, sp = sc[5].speech;   // entered by a hard cut: a new shot, not the answer to 'where'
      todayMap(c, t + 3, { p: M.lerp(.5, 1, M.seg(t, 0, D * .8, 'inOutCubic')), hi: M.seg(t, sp * .2, sp * .45, 'linear'), pinP: M.seg(t, sp * .3, sp * .55, 'linear') }); topShade(c, 760, .85);
      pill(c, 'TODAY', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 62, bg: CREAM });
      pill(c, 'RILEY PARK · HILLHURST', CX, 430, M.seg(t, sp * .25, sp * .4, 'linear'), { size: 56, bg: GOLD });
      pill(c, 'CRICKET IS STILL PLAYED HERE', CX, 545, M.seg(t, sp * .7, sp * .82, 'linear'), { size: 46 });
      note(c, 'Not said to be the land in the 1910 paper', 1140, M.seg(t, .1, .35, 'linear'), { size: 32 });
      wicket(c, CX + 20, 790, .8, M.seg(t, sp * .65, sp * .8, 'linear'));
      M.source(c, 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Riley Park: City of Calgary; Alberta Register of Historic Places', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { c.save(); c.translate(0, 120); field(c, t + 6, { plot: 1, posts: 1, people: 1 }); c.restore(); const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1100);
      M.kinetic(c, 'Should wealthy', t, CX, 300, { every: .06, size: 96, maxW: 1000, color: GOLD });
      M.kinetic(c, 'Calgarians give more', t, CX, 420, { t0: .3, every: .05, size: 72, maxW: 1040 });
      M.kinetic(c, 'land for parks?', t, CX, 510, { t0: .6, every: .05, size: 72, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 640, { t0: 1.0, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1560, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1584, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1664, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and the field ambience are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.6, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .35, sfx: 'thud', gain: -13 }, { t: HOOK + .75, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + SD(1) * .42, sfx: 'ticks', dur: SD(1) * .28, gain: -17 }, { t: T(1) + SD(1) * .7, sfx: 'ping', gain: -11 }, { t: T(1) + SD(1) * .75, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + .3, sfx: 'thud', gain: -13 }, { t: T(2) + SD(2) * .5, sfx: 'pop', gain: -13 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + SD(3) * .2, sfx: 'pop', gain: -12 }, { t: T(3) + SD(3) * .45, sfx: 'pop', gain: -12 }, { t: T(3) + SD(3) * .7, sfx: 'ping', gain: -12 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -15 }, { t: T(4) + .15, sfx: 'thud', gain: -12 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -16 }, { t: T(5) + SD(5) * .3, sfx: 'ping', gain: -11 }, { t: T(5) + SD(5) * .7, sfx: 'pop', gain: -12 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
