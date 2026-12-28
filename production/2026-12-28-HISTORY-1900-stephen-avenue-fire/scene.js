/* Calgary Insight · CALGARY, ON THIS DAY: Dec 28, 1900 (the paper reported "GREAT FIRE IN CALGARY.": the Clarence and Norman blocks on Stephen Avenue burned on Christmas morning; owned by Senator Lougheed; loss about $200,000; "No lives lost.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); a drawn generic 1900 main street (not a likeness, no people, no flames); today's downtown from above (OSM + City of Calgary) with a pin on the 100 block of 8 Avenue SW.
 * Scan: Edmonton Bulletin, Fri Dec 28, 1900, p. 6 (assets/item.jpg, assets/head6.jpg) and p. 1 nameplate/date line (assets/date.jpg); IA EDD_1900122801, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-28-HISTORY-1900-stephen-avenue-fire.md).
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
const DUR = [4.616, 6.467, 6.053, 6.897, 2.658, 6.231, 4.241];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen hundred, Calgary's Stephen Avenue made the news.",
  "A hundred and twenty-six years ago today, the Edmonton Bulletin reported a great fire in Calgary.",
  "On Christmas morning, two stone blocks on Stephen Avenue burned: the Clarence and the Norman.",
  "Both belonged to Senator James Lougheed, and the paper put the loss at about two hundred thousand dollars.",
  "But it also said: no lives lost.",
  "The Clarence Block on Stephen Avenue today dates from nineteen oh one, the year after the fire.",
  "Did you know Stephen Avenue had a Christmas fire? Yes or no?"];
const SEG = [[[0, "On this day in nineteen hundred,"], [2.0, "Calgary's Stephen Avenue made the news."]],   // caption times from the measured pauses
  [[0, "A hundred and twenty-six years ago today,"], [2.75, "the Edmonton Bulletin reported"], [4.55, "a great fire in Calgary."]],
  [[0, "On Christmas morning,"], [1.4, "two stone blocks on Stephen Avenue burned:"], [4.45, "the Clarence and the Norman."]],
  [[0, "Both belonged to Senator James Lougheed,"], [2.85, "and the paper put the loss"], [4.45, "at about two hundred thousand dollars."]],
  [[0, "But it also said:"], [1.3, "no lives lost."]],
  [[0, "The Clarence Block on Stephen Avenue today"], [2.55, "dates from nineteen oh one,"], [4.62, "the year after the fire."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = Math.min(3.0, sc[0].sceneDur - .9), THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 7;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Bulletin, Dec 28, 1900, p. 6 · ' + ARCH, CREDIT1 = 'Edmonton Bulletin, Dec 28, 1900, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 28, 1900', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: item.jpg 793x1390 (p. 6 the whole item), head6.jpg 1780x96 (p. 6 running head), date.jpg 2950x700 (p. 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg'], ['head', 'assets/head6.jpg']]) IMG[k] = await M.loadImage(f); };
// item.jpg rows (left, top, right, bottom): headline 163,0-653,55 · 1 "The Clarence and Norman blocks on" 65-107 · 2 "Stephen Avenue, Calgary, were burn-" 113-158
// 3 "ed on Christmas morning, with most of" 159-198 · 4 "their contents. Loss about $200,000." 204-242 · 5 "The buildings were of solid stone, and" 249-294
// 6 "were among the finest in Calgary. They" 296-341 · 7 "were owned by Senator Lougheed. The" 344-386 · 16 "ance. Cause of fire unknown. No" 708-750 · 17 "lives lost. The Calgary Herald gives" 754-797
// last three: "The Herald praises the fire brigade" 1267-1312 · "and mounted police for their efforts" 1306-1348 · "in quelling the fire." 1348-1390
const HL = { date: [[840, 618, 2110, 690]], head: [[0, 4, 1780, 92]], headline: [[160, 2, 656, 56]],
  blocks: [[60, 62, 793, 108], [24, 112, 775, 157], [22, 158, 520, 198]], stone: [[28, 248, 776, 294]],
  owner: [[130, 343, 700, 386]], loss: [[345, 203, 774, 242]],
  lives: [[718, 707, 776, 750], [30, 753, 230, 797]], praise: [[70, 1266, 772, 1311], [32, 1305, 772, 1348], [32, 1347, 408, 1390]] };

// ---------- drawn world: a generic 1900 main street of two- and three-storey stone blocks (not a likeness, no people, no flames) ----------
const GY = 1480;   // street line
function street(c, t, o = {}) {   // o.cam scroll px; o.mono; o.night; o.smoke
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cam = o.cam || 0, night = !!o.night;
  const g = c.createLinearGradient(0, 0, 0, GY);
  if (night) { g.addColorStop(0, T(14, 18, 34)); g.addColorStop(.7, T(40, 46, 66)); g.addColorStop(1, T(70, 70, 84)); }
  else { g.addColorStop(0, T(120, 150, 186)); g.addColorStop(.7, T(206, 210, 214)); g.addColorStop(1, T(232, 224, 208)); }
  c.fillStyle = g; c.fillRect(-60, -60, W + 120, GY + 80);
  if (night) { const rs = M.rng(41); c.fillStyle = T(236, 236, 246, .8); for (let k = 0; k < 60; k++) { const x = rs() * W, y = rs() * 700, s = rs() * 2.4 + .6; c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 1.3 + k)); c.fillRect(x, y, s, s); } c.globalAlpha = 1; }
  // a row of facades, scrolled by cam (repeats every 1800 px)
  const blocks = [[0, 380, 3, [196, 170, 128]], [380, 330, 2, [176, 150, 112]], [710, 420, 3, [204, 180, 136]], [1130, 300, 2, [186, 160, 118]], [1430, 370, 3, [170, 146, 108]]];
  const span = 1800, off = ((cam % span) + span) % span;
  for (let rep = -1; rep <= 1; rep++) for (const [bx, bw, fl, col] of blocks) {
    const x0 = bx + rep * span - off - 60; if (x0 > W + 40 || x0 + bw < -40) continue; const fh = 260, top = GY - 120 - fl * fh;
    c.fillStyle = T(...col); c.fillRect(x0, top, bw, GY - top);
    // stone courses
    c.strokeStyle = T(col[0] - 40, col[1] - 40, col[2] - 40, .35); c.lineWidth = 2; for (let y = top + 26; y < GY - 120; y += 26) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + bw, y); c.stroke(); }
    // cornice and parapet
    c.fillStyle = T(col[0] - 50, col[1] - 50, col[2] - 50); c.fillRect(x0 - 10, top - 34, bw + 20, 34); c.fillRect(x0 - 4, top - 6, bw + 8, 12);
    c.fillStyle = T(col[0] + 20, col[1] + 20, col[2] + 20); c.fillRect(x0 + bw * .3, top - 70, bw * .4, 40);
    // arched upper windows
    const nw = Math.max(2, Math.round(bw / 95)), ww = 46;
    for (let f = 0; f < fl; f++) for (let k = 0; k < nw; k++) { const wx = x0 + (k + .5) * bw / nw - ww / 2, wy = top + 50 + f * fh, wh = 150;
      const lit = night && ((k * 7 + f * 3 + bx) % 5 === 0); c.fillStyle = lit ? T(240, 196, 110) : T(night ? 30 : 60, night ? 34 : 62, night ? 46 : 70);
      c.beginPath(); c.moveTo(wx, wy + wh); c.lineTo(wx, wy + ww / 2); c.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); c.lineTo(wx + ww, wy + wh); c.closePath(); c.fill();
      c.strokeStyle = T(col[0] + 30, col[1] + 30, col[2] + 30); c.lineWidth = 5; c.stroke(); c.fillStyle = T(col[0] - 30, col[1] - 30, col[2] - 30); c.fillRect(wx - 8, wy + wh, ww + 16, 10); }
    // ground-floor storefront
    c.fillStyle = T(night ? 24 : 70, night ? 26 : 66, night ? 34 : 62); c.fillRect(x0 + 24, GY - 110, bw - 48, 100);
    c.fillStyle = T(col[0] - 60, col[1] - 60, col[2] - 60); c.fillRect(x0 + 14, GY - 128, bw - 28, 20);
    c.strokeStyle = T(col[0] - 20, col[1] - 20, col[2] - 20); c.lineWidth = 4; for (let k = 1; k < 4; k++) { const px = x0 + 24 + k * (bw - 48) / 4; c.beginPath(); c.moveTo(px, GY - 110); c.lineTo(px, GY - 10); c.stroke(); }
    // snow on the cornice
    c.fillStyle = T(240, 242, 246, .95); c.beginPath(); c.ellipse(x0 + bw / 2, top - 36, bw / 2 + 12, 9, 0, Math.PI, 0); c.fill(); }
  // smoke wisp drifting in the wind from one roofline (hook only; faint grey, no flames)
  if (o.smoke) { const sx = 900 - off - 60 + 210, base = GY - 120 - 3 * 260 - 40; for (let k = 0; k < 14; k++) { const life = ((t * .35 + k / 14) % 1), x = sx + life * 420 + 30 * M.noise(k * 3 + t), y = base - life * 520, r = 30 + life * 110;
    c.fillStyle = T(150, 150, 156, .2 * (1 - life)); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } }
  // snowy street and boardwalk
  const sg = c.createLinearGradient(0, GY, 0, H); sg.addColorStop(0, T(night ? 150 : 232, night ? 154 : 230, night ? 168 : 226)); sg.addColorStop(1, T(night ? 96 : 206, night ? 100 : 200, night ? 116 : 192)); c.fillStyle = sg; c.fillRect(-60, GY, W + 120, H - GY + 60);
  c.fillStyle = T(110, 84, 58); c.fillRect(-60, GY, W + 120, 22);
  c.strokeStyle = T(night ? 120 : 186, night ? 124 : 180, night ? 140 : 170, .6); c.lineWidth = 6; for (const yy of [1640, 1720]) { c.beginPath(); for (let xx = -60; xx <= W + 60; xx += 30) { const y = yy + 6 * Math.sin((xx + cam * .6) / 140); xx === -60 ? c.moveTo(xx, y) : c.lineTo(xx, y); } c.stroke(); }
  // wooden hitching posts along the boardwalk
  c.fillStyle = T(80, 60, 42); for (let k = -1; k < 8; k++) { const px = ((k * 260 - cam * 1.1) % 2080 + 2080) % 2080 - 200; c.fillRect(px, GY + 16, 14, 90); } }

// ---------- today: downtown from above (building footprints + Bow River, OSM / City of Calgary), pin on the 100 block of 8 Avenue SW ----------
const PIN = [615, 92], AVE = [[0, 97], [800, 97]];
function mapScene(c, t, D, sp) {
  c.fillStyle = '#1d160d'; c.fillRect(0, 0, W, H); const G = window.GEO; const z = M.lerp(.42, 1.05, M.seg(t, 0, sp * .75, 'inOutCubic')), cx = M.lerp(380, PIN[0], M.seg(t, 0, sp * .75, 'inOutCubic')), cy = M.lerp(300, PIN[1], M.seg(t, 0, sp * .75, 'inOutCubic'));
  const P = p => [CX + (p[0] - cx) * z, 900 - (p[1] - cy) * z], xmin = cx - (CX + 80) / z, xmax = cx + (W - CX + 80) / z, ymin = cy - (H - 900 + 80) / z, ymax = cy + (900 + 80) / z;
  if (G) {
    c.save(); for (const rv of G.rivers) { if (rv.name !== 'Bow River' && rv.name !== 'Elbow River') continue; c.strokeStyle = '#4f7fa6'; c.lineWidth = Math.max(8, 120 * z); c.lineCap = 'round'; c.lineJoin = 'round'; for (const ln of rv.lines) { c.beginPath(); ln.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } } c.restore();
    const B = G.buildings_downtown.items; c.fillStyle = '#6b5a40'; c.strokeStyle = 'rgba(241,226,189,.25)'; c.lineWidth = 1;
    for (const b of B) { const p0 = b.fp[0]; if (p0[0] < xmin || p0[0] > xmax || p0[1] < ymin || p0[1] > ymax) continue; c.beginPath(); b.fp.forEach((p, i) => { const [x, y] = P(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); }
  }
  // Stephen Avenue (8 Ave SW) as a gold band
  const a = M.seg(t, sp * .3, sp * .55, 'outCubic'); if (a > 0) { const [x0, y0] = P(AVE[0]), [x1, y1] = P(AVE[1]); c.save(); c.strokeStyle = `rgba(242,182,50,${.85 * a})`; c.lineWidth = Math.max(10, 22 * z); c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (x1 - x0) * a, y1); c.stroke(); c.restore();
    M.text(c, 'STEPHEN AVENUE · 8 AVE SW', CX, y0 + 70, { size: 40, weight: 800, align: 'center', color: GOLD, alpha: cl(a * 2) }); }
  // pin drops
  const pd = M.seg(t, sp * .5, sp * .68, 'outBack'); if (pd > 0) { const [px, py] = P(PIN), yy = py - (1 - pd) * 300; c.save(); c.globalAlpha *= cl(pd * 2); c.fillStyle = '#a3241a'; c.strokeStyle = '#fff'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(px, yy); c.bezierCurveTo(px - 50, yy - 70, px - 46, yy - 130, px, yy - 130); c.bezierCurveTo(px + 46, yy - 130, px + 50, yy - 70, px, yy); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px, yy - 92, 16, 0, 7); c.fill(); c.restore(); }
  pill(c, 'TODAY', CX, 330, M.seg(t, .05, .3, 'linear'), { size: 58, bg: GOLD });
  pill(c, 'CLARENCE BLOCK · 1901', CX, 1180, M.seg(t, sp * .45, sp * .62, 'linear'), { size: 60, bg: CREAM });
  note(c, 'pin: approximate', 1290, M.seg(t, sp * .6, sp * .75, 'linear'), { size: 28 });
  M.source(c, 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Date: City of Calgary heritage inventory', 60, 1452, { size: 20 }); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const T = o.thumb ? 1.2 : t; const z = o.thumb ? 1.03 : 1.04 + .035 * t; c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200); street(c, T, { mono: true, night: true, smoke: true, cam: 200 + T * 60 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.42)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1180);
  const k = o.thumb ? 1 : 1 + .04 * (1 - M.seg(T, 0, .35, 'outCubic')); c.save(); c.translate(CX, 600); c.scale(k, k); c.translate(-CX, -600);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 28, 1900', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'Fire on Stephen Avenue', T, CX, 640, { t0: -.9, every: .05, size: 82, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'on Christmas morning.', T, CX, 740, { t0: -.9, every: .05, size: 86, maxW: 1040, color: GOLD });
  c.restore();
  stamp(c, 'NO LIVES LOST', CX, 930, M.seg(T, 1.35, 1.57, 'inCubic'), { size: 56, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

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
      clip(c, t, d, D, { img: 'date', src: [0, 0, 2950, 560], cy: 700, z0: .34, z1: .35, rot: -.01, drop: [0, .3], seed: 3 });
      clip(c, t, d, D, { img: 'date', src: [780, 600, 1420, 100], cy: 930, z0: .7, z1: .72, rot: .008, drop: [.12, .4], seed: 9, hl: [[HL.date, H_(t, .3, Math.max(.7, D * .85))]] });
      pill(c, 'PAGE 1 · DEC 28, 1900', CX, 420, M.seg(t, .05, .3, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 126 YEARS AGO TODAY: p. 6 running head + headline
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'head', src: [0, 0, 1780, 96], cy: 560, z0: .56, z1: .58, rot: -.008, seed: 4, drop: [0, .35], hl: [[HL.head, H_(t, .3, sp * .5)]] });
      clip(c, t, d, D, { src: [0, 0, 793, 110], cy: 880, z0: 1.28, z1: 1.33, rot: .008, drop: [.15, .55], seed: 21, hl: [[HL.headline, H_(t, sp * .7, sp * .95)]] });
      pill(c, '126 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Edmonton Bulletin · p. 6 · Dec 28, 1900', 1110, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 CHRISTMAS MORNING, 1900: item lines 1-6
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[2].sceneDur, sp = sc[2].speech;
      clip(c, t, d, D, { src: [0, 58, 793, 290], cy: 860, z0: 1.3, z1: 1.36, rot: -.006, drop: [.02, .4], seed: 31, hl: [[HL.blocks, H_(t, .15, sp * .7)], [HL.stone, H_(t, sp * .72, sp * .98)]] });
      pill(c, 'CHRISTMAS MORNING, 1900', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 58, bg: GOLD });
      credit(c); vfx(c, info); } },
  // 3 OWNER + LOSS: item lines 4-7, counter
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[3].sceneDur, sp = sc[3].speech;
      clip(c, t, d, D, { src: [0, 196, 793, 196], cy: 860, z0: 1.3, z1: 1.35, rot: .006, drop: [.02, .4], seed: 13, hl: [[HL.owner, H_(t, .2, sp * .4)], [HL.loss, H_(t, sp * .55, sp * .9)]] });
      pill(c, 'OWNER: SENATOR JAMES LOUGHEED', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 48, bg: CREAM });
      const p = M.seg(t, sp * .55, sp * .85, 'outCubic'); if (p > 0) { M.counter(c, 200000, p, CX, 1110, { size: 150, color: '#fff', slam: true, accent: GOLD, prefix: '$' }); M.text(c, 'LOSS, AS PRINTED', CX, 1270, { size: 50, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      credit(c); vfx(c, info); } },
  // 4 NO LIVES LOST: item lines 16-17 + the Herald's praise
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[4].sceneDur, sp = sc[4].speech;
      clip(c, t, d, D, { src: [0, 700, 793, 104], cy: 620, z0: 1.3, z1: 1.34, rot: -.006, drop: [0, .3], seed: 17, hl: [[HL.lives, H_(t, .3, sp * .9)]] });
      clip(c, t, d, D, { src: [0, 1260, 793, 130], cy: 980, z0: 1.3, z1: 1.33, rot: .006, drop: [.2, .55], seed: 19, hl: [[HL.praise, H_(t, sp * .5, D * .95)]] });
      stamp(c, 'NO LIVES LOST', CX, 360, M.seg(t, sp * .45, sp * .62, 'inCubic'), { size: 60, rot: -.04, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' });
      credit(c); vfx(c, info); } },
  // 5 TODAY: downtown map, Stephen Avenue, pin, Clarence Block 1901
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { mapScene(c, t, sc[5].sceneDur, sc[5].speech); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { street(c, t + 5, { cam: 700 + t * 90 }); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Did you know', t, CX, 300, { every: .06, size: 92, maxW: 1000, color: GOLD });
      M.kinetic(c, 'Stephen Avenue had', t, CX, 410, { t0: .2, every: .05, size: 84, maxW: 1040 });
      M.kinetic(c, 'a Christmas fire?', t, CX, 510, { t0: .4, every: .05, size: 84, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 640, { t0: 1.0, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      dl(c, 'drawn illustration', 60, 1560);
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, {}); } }); };

// effects cue sheet; music box, crackle, projector, winter wind and a distant bell (hook) are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.35, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .25, sfx: 'thud', gain: -13 }, { t: HOOK + .45, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .2, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .72, sfx: 'pop', gain: -13 },
  { t: T(2) - .15, sfx: 'whoosh', gain: -14 }, { t: T(2) + .15, sfx: 'thud', gain: -13 }, { t: T(2) + .3, sfx: 'pop', gain: -13 }, { t: T(2) + SD(2) * .72, sfx: 'pop', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -16 }, { t: T(3) + .2, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .55, sfx: 'ticks', dur: SD(3) * .3, gain: -17 }, { t: T(3) + SD(3) * .85, sfx: 'ping', gain: -11 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .3, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .5, sfx: 'stamp', gain: -9 },
  { t: T(5) - .05, sfx: 'whoosh', gain: -14 }, { t: T(5) + SD(5) * .3, sfx: 'ticks', dur: SD(5) * .25, gain: -18 }, { t: T(5) + SD(5) * .55, sfx: 'thud', gain: -12 }, { t: T(5) + SD(5) * .6, sfx: 'ping', gain: -11 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
