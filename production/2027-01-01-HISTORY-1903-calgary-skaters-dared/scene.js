/* Calgary Insight · CALGARY, ON THIS DAY: Jan 1, 1903 (The Wetaskiwin Times, p. 2, "SOMETHING ABOUT CHAMPIONSHIP."): an Edmonton skater had challenged Wetaskiwin's M. E. Bick for "the championship of the Territories"; the Calgary Albertan said "skaters in Calgary ... can easily defeat any of these bombastic men"; the Times dared them to race Mister Bick at Wetaskiwin "at any time", asked that "the bombastic editor accompany his sprinters", and ended "trot along your men or crawfish".
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic frozen river with two racing skate tracks (no people); a simplified map of central Alberta (Edmonton, Wetaskiwin, Calgary); a drawn long-track oval for the today beat (the Olympic Oval, "The Fastest Ice in the World", the Oval's own slogan).
 * Scan: Wetaskiwin Times, Thu Jan 1, 1903, p. 2 (assets/cTitle, cBoast, cDare) and p. 1 nameplate/date line (assets/cMast); IA WKT_1903010101, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2027-01-01-HISTORY-1903-calgary-skaters-dared.md).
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
const DUR = [3.897, 6.805, 10.358, 5.846, 4.264, 4.813, 4.086];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh three, Calgary's skaters got a dare.",
  "A hundred and twenty-four years ago today, the Wetaskiwin Times answered a Calgary paper, the Albertan.",
  "An Edmonton skater had challenged Wetaskiwin's Mister Bick for a championship. The Albertan said skaters in Calgary could easily defeat these bombastic men.",
  "The reply: race Mister Bick at Wetaskiwin, any time. And bring the bombastic editor too.",
  "Then: trot along your men, or crawfish. In other words, back down.",
  "Today, Calgary's Olympic Oval calls its ice the fastest in the world.",
  "Would Calgary's skaters have beaten Mister Bick? Yes or no?"];
const SEG = [[[0, "On this day in nineteen oh three,"], [2.05, "Calgary's skaters got a dare."]],   // caption times from the measured pauses
  [[0, "A hundred and twenty-four years ago today,"], [2.69, "the Wetaskiwin Times answered a Calgary paper,"], [5.93, "the Albertan."]],
  [[0, "An Edmonton skater had challenged"], [2.1, "Wetaskiwin's Mister Bick for a championship."], [5.27, "The Albertan said skaters in Calgary"], [7.88, "could easily defeat these bombastic men."]],
  [[0, "The reply:"], [1.03, "race Mister Bick at Wetaskiwin, any time."], [3.76, "And bring the bombastic editor too."]],
  [[0, "Then: trot along your men, or crawfish."], [2.66, "In other words, back down."]],
  [[0, "Today,"], [0.76, "Calgary's Olympic Oval"], [2.0, "calls its ice the fastest in the world."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Wetaskiwin Times, Jan 1, 1903, p. 2 · ' + ARCH, CREDIT1 = 'Wetaskiwin Times, Jan 1, 1903, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · JAN 1, 1903', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: cMast 4220x485 (p. 1 nameplate + date line, cropped above the column heads), cTitle 700x570, cBoast 700x392, cDare 700x930 (p. 2 article column; x 40-655 is the article's own column) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const k of ['Mast', 'Title', 'Boast', 'Dare']) IMG[k.toLowerCase()] = await M.loadImage(`assets/c${k}.jpg`); };
// rows: cTitle 24-58 "SOMETHING ABOUT CHAM-" · 73-102 "PIONSHIP." · 157-190 "The following clipping and com-" · 217-241 "ment appeared in a recent issue of" · 266-298 "the Calgary Albertan:—"
// cBoast 19-49 "What is the championship of" · 73-103 · 126-156 "Who can claim it? There are" · 181-212 "skaters in Calgary who can easily" · 234-264 "defeat any of these bombastic" · 289-319 "men who are talking of champion-" · 355-385 "ships."
// cDare 444-481 "opportunity of extending a chal-" · 499-528 "lenge to the men referred to in the" · 552-581 "Albertan to skate against Mr. Bick" · 607-635 "at Wetaskiwin at any time they" · 662-690 "may wish to name, and it is very" · 715-743 "desirable that the bombastic editor" · 770-798 "accompany his sprinters. Now," · 824-851 "Mr. Albertan trot along your men" · 878-908 "or crawfish."
const HL = { mast: [[2400, 405, 3340, 482]],
  title: [[40, 22, 650, 60], [225, 71, 455, 104]], alb: [[44, 264, 340, 300]],
  boast: [[505, 124, 652, 158], [52, 179, 652, 214], [52, 232, 652, 266], [52, 287, 652, 321], [52, 353, 150, 387]],
  dare: [[270, 444, 640, 482], [58, 497, 640, 530], [58, 550, 640, 583], [58, 605, 640, 637], [58, 660, 402, 692]],
  editor: [[402, 660, 640, 692], [58, 713, 640, 745], [58, 768, 522, 800]],
  craw: [[556, 768, 640, 800], [58, 822, 640, 853], [58, 876, 266, 910]] };

// ---------- drawn world: a generic frozen prairie river in perspective, two racing skate tracks (no people, no real place) ----------
function ice(c, t, o = {}) {   // o.mono; o.cam push 0..1; o.p track progress 0..1 (tip position); o.yF horizon
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), z = 1 + (o.cam || 0) * .14, yF = o.yF || 1010;
  c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200);
  const sk = c.createLinearGradient(0, -200, 0, yF); sk.addColorStop(0, T(14, 18, 30)); sk.addColorStop(1, T(70, 76, 92)); c.fillStyle = sk; c.fillRect(-300, -300, W + 600, yF + 310);
  const r0 = M.rng(1903); c.fillStyle = T(255, 255, 255, .5); for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(-200 + r0() * (W + 400), r0() * (yF - 80), .8 + r0() * 1.8, 0, 7); c.fill(); }
  // far bank: low hills and a line of bare trees
  c.fillStyle = T(36, 34, 40); c.beginPath(); c.moveTo(-300, yF); for (let x = -300; x <= W + 300; x += 40) c.lineTo(x, yF - 40 - 30 * Math.sin(x * .006) - 14 * Math.sin(x * .021)); c.lineTo(W + 300, yF); c.fill();
  c.strokeStyle = T(30, 28, 32); c.lineWidth = 3; const r1 = M.rng(77); for (let i = 0; i < 26; i++) { const x = -250 + i * 60 + r1() * 30, h = 40 + r1() * 60, yb = yF - 40 - 30 * Math.sin(x * .006); c.beginPath(); c.moveTo(x, yb); c.lineTo(x, yb - h); c.moveTo(x, yb - h * .6); c.lineTo(x - 12, yb - h * .85); c.moveTo(x, yb - h * .5); c.lineTo(x + 14, yb - h * .8); c.stroke(); }
  // river ice in perspective between snowy banks
  const yN = 2100, X = (u, y) => { const k = (y - yF) / (yN - yF); return CX + u * (300 + 2400 * k) / 2; };
  const snow = c.createLinearGradient(0, yF, 0, yN); snow.addColorStop(0, T(200, 204, 214)); snow.addColorStop(1, T(250, 250, 252)); c.fillStyle = snow; c.fillRect(-300, yF, W + 600, yN - yF + 40);
  const ig = c.createLinearGradient(0, yF, 0, yN); ig.addColorStop(0, T(52, 70, 96)); ig.addColorStop(.5, T(86, 112, 142)); ig.addColorStop(1, T(120, 150, 180)); c.fillStyle = ig;
  c.beginPath(); c.moveTo(X(-1, yF), yF); c.lineTo(X(1, yF), yF); c.lineTo(X(1, yN), yN); c.lineTo(X(-1, yN), yN); c.fill();
  c.strokeStyle = T(255, 255, 255, .22); c.lineWidth = 2; const r2 = M.rng(5); for (let i = 0; i < 18; i++) { const y = yF + 20 + r2() * (yN - yF - 40), u = (r2() - .5) * 1.6; c.beginPath(); c.moveTo(X(u, y), y); c.lineTo(X(u + .25, y + 30), y + 30); c.stroke(); }
  c.fillStyle = T(255, 250, 235, .14); c.beginPath(); c.moveTo(X(-.15, yF), yF); c.lineTo(X(.1, yF), yF); c.lineTo(X(.45, yN), yN); c.lineTo(X(-.5, yN), yN); c.fill();   // moonlight reflection
  // two racing skate tracks, carved from near to far; the tip moves away with spray
  const p = o.p ?? 1, N = 90;
  for (const [ph, amp, off] of [[0, .22, -.18], [1.9, .2, .2]]) {
    const pt = u => { const y = yN - 40 - (yN - 40 - (yF + 8)) * (1 - Math.pow(1 - u, 1.35)); const uu = off + amp * Math.sin(u * 9 + ph) * (1 - u * .5); return [X(uu, y), y, (y - yF) / (yN - yF)]; };
    c.lineCap = 'round';
    for (const [col, wk] of [[T(20, 28, 40, .55), 2.2], [T(250, 252, 255, .97), 1]]) { c.strokeStyle = col; for (let i = 0; i < N * p; i++) { const [x1, y1, k1] = pt(i / N), [x2, y2] = pt(Math.min(p, (i + 1) / N)); c.lineWidth = (2 + 14 * k1) * wk; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); } }
    if (p < 1 && p > 0) { const [tx, ty, tk] = pt(p), rs = M.rng(Math.floor(t * 30) + off * 100); c.fillStyle = T(255, 255, 255, .85);
      for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (rs() - .5) * 2.6, d = rs() * 90 * (tk + .15); c.beginPath(); c.arc(tx + Math.cos(a) * d, ty + Math.sin(a) * d * .5 - rs() * 20 * tk, 1 + rs() * 4 * (tk + .2), 0, 7); c.fill(); }
      c.fillStyle = T(255, 240, 200, .9); c.beginPath(); c.arc(tx, ty, 4 + 10 * tk, 0, 7); c.fill(); }
  }
  c.restore();
}

// ---------- map: central Alberta (simplified), pins on Edmonton, Wetaskiwin, Calgary ----------
const AB = [[-120, 60], [-110, 60], [-110, 49], [-114.06, 49], [-114.68, 49.63], [-115.3, 50.4], [-116.29, 51.45], [-117.4, 52.2], [-118.46, 52.88], [-120, 53.8]];
const YYC = [-114.07, 51.05], YEG = [-113.49, 53.55], WET = [-113.38, 52.97];
function abMap(c, t, D, sp, o = {}) {
  const g = c.createRadialGradient(CX, 900, 80, CX, 900, 1300); g.addColorStop(0, '#5a4227'); g.addColorStop(1, '#1d140a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const z = 1 + .05 * M.seg(t, 0, D, 'linear'), ky = 270, kx = ky * Math.cos(52.3 * Math.PI / 180), P = ([lo, la]) => [CX + 60 + (lo + 113.8) * kx, 860 - (la - 52.6) * ky];
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  c.beginPath(); AB.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = 'rgba(236,220,182,.94)'; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0; c.strokeStyle = '#6b4a24'; c.lineWidth = 5; c.stroke();
  c.save(); c.globalAlpha = .1; c.strokeStyle = '#6b4a24'; c.lineWidth = 2; for (let x = -40; x < W + 40; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
  const [ex, ey] = P(YEG), [wx, wy] = P(WET), [cx2, cy2] = P(YYC);
  const ar = M.seg(t, .6, 1.8, 'inOutCubic'); if (ar > 0) { c.save(); c.strokeStyle = '#a3241a'; c.lineWidth = 9; c.lineCap = 'round'; c.setLineDash([2, 20]); c.beginPath(); const N = 30; for (let i = 0; i <= N * ar; i++) { const u = i / N, x = M.lerp(ex, wx, u) + Math.sin(u * Math.PI) * 120, y = M.lerp(ey, wy, u); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    M.chip(c, 'CHALLENGE', ex + 150, (ey + wy) / 2 - 24, { align: 'left', size: 34, weight: 800, bg: '#a3241a', color: '#fff', alpha: cl((ar - .6) * 3) }); }
  const pin = (x, y, s, p, col = '#c8321f') => { if (p <= 0) return; c.save(); c.translate(x, y - 6); const kk = M.lerp(.3, 1, Math.min(1, p)); c.scale(kk, kk); c.fillStyle = col; c.beginPath(); c.arc(0, -40, 22, 0, 7); c.fill(); c.beginPath(); c.moveTo(-17, -28); c.lineTo(0, 0); c.lineTo(17, -28); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -40, 8, 0, 7); c.fill(); c.restore();
    M.chip(c, s, x - 36, y - 64, { align: 'right', size: 40, weight: 800, bg: CREAM, color: INK, alpha: cl(p * 3) }); };
  pin(ex, ey, 'EDMONTON SKATER', M.seg(t, .05, .4, 'outBack'));
  pin(wx, wy, "WETASKIWIN'S M. E. BICK", M.seg(t, .3, .65, 'outBack'));
  pin(cx2, cy2, 'CALGARY', M.seg(t, o.calgaryAt ?? 2.2, (o.calgaryAt ?? 2.2) + .35, 'outBack'), '#1f5fa8');
  c.restore();
  const tp = M.seg(t, .8, 1.2, 'linear'); if (tp > 0) { c.save(); c.globalAlpha *= tp; c.fillStyle = 'rgba(12,7,3,.88)'; M.rr(c, 60, 300, W - 120, 176, 24); c.fill(); c.restore();
    M.text(c, '“CHAMPIONSHIP OF THE TERRITORIES”', CX, 322, { size: 40, weight: 800, align: 'center', color: GOLD, alpha: tp });
    M.text(c, 'Alberta was still part of the', CX, 378, { size: 36, weight: 700, align: 'center', color: CREAM, alpha: tp });
    M.text(c, 'North-West Territories', CX, 422, { size: 36, weight: 700, align: 'center', color: CREAM, alpha: tp }); }
  dl(c, 'simplified map', 60, 1700);
}

// ---------- today: a drawn two-lane long-track oval, a gold trail racing around it ----------
function oval(c, t, D, sp) {
  const g = c.createRadialGradient(CX, 1000, 80, CX, 1000, 1300); g.addColorStop(0, '#4a3a2a'); g.addColorStop(1, '#140d06'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const z = 1 + .07 * M.seg(t, 0, D, 'linear'); c.save(); c.translate(CX, 880); c.scale(z, z * .62); c.translate(-CX, -880);   // tilt: squash vertically for perspective
  const track = (rx, ry, hw) => { c.beginPath(); c.moveTo(CX - hw, 880 - ry); c.lineTo(CX + hw, 880 - ry); c.arc(CX + hw, 880, ry, -Math.PI / 2, Math.PI / 2); c.lineTo(CX - hw, 880 + ry); c.arc(CX - hw, 880, ry, Math.PI / 2, Math.PI * 1.5); c.closePath(); };
  c.fillStyle = '#d9e4ea'; track(0, 300, 210); c.fill();
  c.fillStyle = '#eef3f6'; track(0, 262, 210); c.fill();
  c.strokeStyle = 'rgba(60,80,110,.55)'; c.lineWidth = 6; for (const ry of [300, 262, 224]) { track(0, ry, 210); c.stroke(); }
  c.fillStyle = '#5a4a3a'; track(0, 190, 210); c.fill(); c.fillStyle = 'rgba(236,220,182,.2)'; track(0, 190, 210); c.fill();
  const pp = M.seg(t, .1, D, 'linear') * 1.6, L = 2 * 420 + 2 * Math.PI * 243, pos = s => { s = ((s % L) + L) % L; const hw = 210, ry = 243; if (s < 2 * hw) return [CX - hw + s, 880 - ry]; s -= 2 * hw; if (s < Math.PI * ry) { const a = -Math.PI / 2 + s / ry; return [CX + hw + Math.cos(a) * ry, 880 + Math.sin(a) * ry]; } s -= Math.PI * ry; if (s < 2 * hw) return [CX + hw - s, 880 + ry]; s -= 2 * hw; const a = Math.PI / 2 + s / ry; return [CX - hw + Math.cos(a) * ry, 880 + Math.sin(a) * ry]; };
  c.strokeStyle = GOLD; c.lineCap = 'round'; const head = pp * L; for (let k = 0; k < 60; k++) { const s0 = head - k * 8, [x1, y1] = pos(s0), [x2, y2] = pos(s0 - 8); c.globalAlpha = 1 - k / 60; c.lineWidth = 12 - k * .15; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  c.globalAlpha = 1; c.restore();
  pill(c, 'TODAY', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 62, bg: GOLD });
  st(c, 'OLYMPIC OVAL', CX, 440, { size: 112, color: '#fff', alpha: M.seg(t, .15, .45, 'linear') });
  M.text(c, 'University of Calgary', CX, 580, { size: 46, weight: 700, align: 'center', color: CREAM, alpha: M.seg(t, .3, .6, 'linear') });
  const q = M.seg(t, sp * .4, sp * .62, 'outCubic'); if (q > 0) { c.save(); c.globalAlpha *= cl(q * 2); c.fillStyle = 'rgba(12,7,3,.88)'; M.rr(c, 70, 1100, W - 140, 200, 28); c.fill();
    st(c, '“The Fastest Ice in the World”', CX, 1125, { size: 62, italic: true, color: GOLD }); M.text(c, "the Oval's own slogan", CX, 1220, { size: 34, weight: 700, align: 'center', color: CREAM }); c.restore(); }
  dl(c, 'drawn illustration', 60, 1700);
}

// ---------- hook ----------
const HIT0 = 1.35;
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.2 : t; ice(c, T, { mono: true, cam: .25 + T * .12, p: o.thumb ? .7 : cl(.38 + T / 4.2) }); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'JAN 1, 1903', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, "NEW YEAR'S DAY, 1903:", CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, "Calgary's skaters were", T, CX, 648, { t0: -.9, every: .05, size: 80, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'DARED TO RACE', T, CX, 750, { t0: -.9, every: .05, size: 124, maxW: 1040, color: GOLD });
  M.kinetic(c, "by a rival town's paper", T, CX, 892, { t0: -.9, every: .05, size: 64, maxW: 1040, color: '#f4f4f4' });
  c.restore();
  if (!o.thumb) stamp(c, 'CHALLENGE!', CX, 1440, M.seg(T, HIT0 + .05, HIT0 + .27, 'inCubic'), { size: 60, rot: -.05, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  const quote = (c, l1, l2, y, q, sub) => { if (q <= 0) return; c.save(); c.globalAlpha *= cl(q * 2); c.fillStyle = 'rgba(12,7,3,.9)'; M.rr(c, 60, y, W - 120, sub ? 300 : 240, 30); c.fill();
    st(c, l1, CX, y + 28, { size: 58, italic: true, color: CREAM }); st(c, l2, CX, y + 104, { size: 58, italic: true, color: GOLD }); if (sub) M.text(c, sub, CX, y + 206, { size: 32, weight: 700, align: 'center', color: CREAM }); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK: tracks carving on the ice at frame 0, stamp at 1.35 s
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'mast', src: [0, 0, 4220, 385], cy: 720, z0: .242, z1: .249, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'mast', src: [1700, 390, 1750, 95], cy: 930, z0: .58, z1: .6, rot: .008, drop: [.1, .38], seed: 9, hl: [[HL.mast, H_(t, .25, Math.max(.6, D * .85))]] });
      pill(c, 'PAGE 1 · JAN 1, 1903', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 124 YEARS AGO TODAY: p. 2 headline + "the Calgary Albertan"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'title', src: [40, 10, 615, 300], cy: 800, z0: 1.6, z1: 1.66, rot: -.008, drop: [0, .4], seed: 21, hl: [[HL.title, H_(t, sp * .3, sp * .6)], [HL.alb, H_(t, sp * .7, sp * .95)]] });
      pill(c, '124 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Wetaskiwin Times · p. 2', 1110, M.seg(t, sp * .3, sp * .45, 'linear'));
      note(c, 'The Albertan: a Calgary paper', 1180, M.seg(t, sp * .72, sp * .85, 'linear'), { bg: '#a3241a', bgAlpha: .95, color: '#fff' });
      credit(c); vfx(c, info); } },
  // 2 THE CHALLENGE (map) then THE BOAST (the Albertan's comment)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, sw = sp * .46;
      if (t < sw + .3) { c.save(); abMap(c, t, D, sp, { calgaryAt: sw - .5 }); c.restore(); }
      const a2 = M.seg(t, sw, sw + .3, 'linear'); if (a2 > 0) { c.save(); c.globalAlpha *= a2; const d = desk(c, info);
        clip(c, t - sw, d, D - sw, { img: 'boast', src: [40, 8, 615, 384], cy: 800, z0: 1.58, z1: 1.64, rot: .008, drop: [0, .35], seed: 31, hl: [[HL.boast, H_(t, sw + .5, sp * .97)]] });
        note(c, 'The Albertan, as quoted by the Wetaskiwin Times', 1170, M.seg(t, sw + .3, sw + .6, 'linear'));
        credit(c); c.restore(); }
      vfx(c, info); } },
  // 3 THE REPLY: race Mister Bick at Wetaskiwin, any time; bring the bombastic editor
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[3].sceneDur, sp = sc[3].speech;
      clip(c, t, d, D, { img: 'dare', src: [40, 430, 615, 378], cy: 760, z0: 1.5, z1: 1.55, rot: -.006, drop: [0, .35], seed: 41, hl: [[HL.dare, H_(t, .15, sp * .5)], [HL.editor, H_(t, sp * .6, sp * .95)]] });
      stamp(c, 'ANY TIME', CX, 400, M.seg(t, sp * .44, sp * .54, 'inCubic'), { size: 64, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      quote(c, '“...the bombastic editor', 'accompany his sprinters”', 1072, M.seg(t, sp * .62, sp * .8, 'outCubic'));
      credit(c); vfx(c, info); } },
  // 4 OR CRAWFISH: the last lines + a dictionary card
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[4].sceneDur, sp = sc[4].speech;
      clip(c, t, d, D, { img: 'dare', src: [40, 700, 615, 218], cy: 560, z0: 1.62, z1: 1.7, rot: .008, drop: [0, .3], seed: 51, hl: [[HL.craw, H_(t, .15, sp * .45)]] });
      quote(c, '“trot along your men', 'or crawfish”', 790, M.seg(t, sp * .2, sp * .35, 'outCubic'));
      const dq = M.seg(t, sp * .55, sp * .75, 'outBack'); if (dq > 0) { c.save(); c.translate(0, (1 - dq) * 200); c.globalAlpha *= cl(dq * 2); c.fillStyle = 'rgba(250,244,230,.97)'; M.rr(c, 100, 1060, W - 200, 230, 24); c.fill();
        st(c, 'crawfish', 150, 1085, { size: 66, italic: true, color: INK, align: 'left', shadow: false }); M.text(c, '(verb)', 460, 1108, { size: 36, weight: 600, align: 'left', color: RUST, shadow: false });
        M.text(c, 'to back out', 150, 1180, { size: 56, weight: 800, align: 'left', color: INK, shadow: false }); M.text(c, 'Merriam-Webster', W - 140, 1250, { size: 26, weight: 600, align: 'right', color: '#5a4a3a', shadow: false }); c.restore(); }
      credit(c); vfx(c, info); } },
  // 5 TODAY: the Olympic Oval
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { oval(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { ice(c, t + 5, { cam: .2 + t * .05, p: 1 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.66)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, "Would Calgary's skaters", t, CX, 330, { every: .06, size: 74, maxW: 1040, color: GOLD });
      M.kinetic(c, 'have beaten', t, CX, 450, { t0: .3, every: .06, size: 110, maxW: 1040 });
      M.kinetic(c, 'Mr. Bick?', t, CX, 590, { t0: .6, every: .07, size: 110, maxW: 1040, highlight: ['Bick?'], accent: GOLD });
      M.kinetic(c, 'Yes or no?', t, CX, 760, { t0: 1.0, every: .07, size: 84, maxW: 1040, color: CREAM });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.3, 1.7, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector and skate glides are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: HIT0 + .05, sfx: 'stamp', gain: -9 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .72, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .1, sfx: 'pop', gain: -14 }, { t: T(2) + .4, sfx: 'pop', gain: -14 }, { t: T(2) + SD(2) * .46 - .4, sfx: 'pop', gain: -14 }, { t: T(2) + SD(2) * .46, sfx: 'whoosh', gain: -16 }, { t: T(2) + SD(2) * .46 + .2, sfx: 'thud', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .15, sfx: 'thud', gain: -13 }, { t: T(3) + SD(3) * .45, sfx: 'stamp', gain: -9 }, { t: T(3) + SD(3) * .63, sfx: 'pop', gain: -12 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .15, sfx: 'thud', gain: -14 }, { t: T(4) + SD(4) * .22, sfx: 'pop', gain: -12 }, { t: T(4) + SD(4) * .56, sfx: 'whoosh', gain: -16 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + .25, sfx: 'pop', gain: -12 }, { t: T(5) + SD(5) * .42, sfx: 'ping', gain: -12 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
window.HITS = { hook: HIT0 };
