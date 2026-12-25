/* Calgary Insight · CALGARY, ON THIS DAY: Dec 25, 1913 (the paper reported: Calgary eyed four power plants of its own; 40,000 horsepower within fifty miles; engineers favourable).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); drawn river valley with four powerhouses switching on; drawn map of the Bow (not to scale) with Horseshoe Falls; today's map (OSM + City of Calgary).
 * Scan: The Wetaskiwin Times, Thu Dec 25, 1913, p. 8 (assets/item.jpg) and p. 1 nameplate/date line/Christmas banner (assets/date.jpg); IA WKT_1913122501, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-25-HISTORY-1913-power-plants.md).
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
const DUR = [4.805, 5.787, 7.621, 3.161, 6.277, 6.023, 4.888, 3.54];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen thirteen, Calgary eyed four power plants of its own.",
  "A hundred and thirteen years ago today, a Christmas Day paper in Alberta carried the news.",
  "Calgary's industrial bureau heard a report on developing forty thousand horsepower within about eighty kilometres.",
  "Government engineers gave it a favourable report.",
  "City officials were thinking of acquiring the power rights and building four plants within eighteen months.",
  "By then, a dam at Horseshoe Falls, up the Bow River, was already making power for Calgary.",
  "Today, the City of Calgary is the sole owner of the power company ENMAX.",
  "Should a city own its own power company, yes or no?"];
const SEG = [[[0, "On this day in nineteen thirteen,"], [2.11, "Calgary eyed four power plants of its own."]],   // caption times from the measured pauses
  [[0, "A hundred and thirteen years ago today,"], [2.52, "a Christmas Day paper in Alberta carried the news."]],
  [[0, "Calgary's industrial bureau heard a report"], [3.02, "on developing forty thousand horsepower"], [5.25, "within about eighty kilometres."]],
  [[0, "Government engineers gave it a favourable report."]],
  [[0, "City officials were thinking of acquiring"], [2.35, "the power rights and building four plants"], [4.75, "within eighteen months."]],
  [[0, "By then,"], [0.74, "a dam at Horseshoe Falls, up the Bow River,"], [3.86, "was already making power for Calgary."]],
  [[0, "Today, the City of Calgary is the sole owner"], [2.7, "of the power company ENMAX."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 8;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'The Wetaskiwin Times, Dec 25, 1913, p. 8 · ' + ARCH, CREDIT1 = 'The Wetaskiwin Times, Dec 25, 1913, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 25, 1913', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: assets/item.jpg 610x510 (p. 8 item "Calgary, Dec. 20."), assets/date.jpg 2400x627 (p. 1 nameplate, date line, Christmas banner) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg']]) IMG[k] = await M.loadImage(f); };
// printed lines in item.jpg (y bands): 1 "Calgary, Dec. 20.—The feasibility of" 28-62 · 2 "developing 40,000 continuous horse" 70-100 · 3 "power within fifty miles of Calgary" 112-146
// 4 "was reported on at the annual meeting" 155-190 · 5 "of the industrial bureau last night." 198-232 · 6 "The government engineers have passed" 238-272 · 7 "upon the power possibilities favorably" 280-313
// 8 "and the municipal authorities contem-" 318-352 · 9 "plate the acquisition of the power" 355-390 · 10 "rights and the construction of four gen" 393-428 · 11 "erating plants within the next 18" 432-466 · 12 "months." 468-495
const HL = { date: [[816, 270, 1600, 310]], xmas: [[70, 404, 2335, 488], [560, 492, 1840, 576]], dateline: [[30, 25, 330, 64]],
  hp: [[5, 67, 605, 103], [5, 109, 602, 149]], bureau: [[5, 152, 610, 193], [5, 195, 605, 235]],
  eng: [[5, 235, 605, 275], [5, 277, 610, 316]], plants: [[150, 315, 605, 355], [5, 352, 605, 393], [5, 390, 605, 431], [5, 429, 600, 469], [5, 465, 135, 498]] };

// ---------- drawn world: a river valley below the foothills, a small generic town, four powerhouses (drawn, not real sites) ----------
const RIV = [[90, 930], [260, 1060], [210, 1240], [430, 1400], [380, 1600], [640, 1780], [700, 2000]];
const PH = [[300, 1090], [205, 1290], [470, 1440], [400, 1650]], TOWN = [800, 1250];
function rivPath(c) { c.beginPath(); c.moveTo(RIV[0][0], RIV[0][1]); for (let i = 1; i < RIV.length - 1; i++) { const mx = (RIV[i][0] + RIV[i + 1][0]) / 2, my = (RIV[i][1] + RIV[i + 1][1]) / 2; c.quadraticCurveTo(RIV[i][0], RIV[i][1], mx, my); } c.lineTo(RIV[RIV.length - 1][0], RIV[RIV.length - 1][1]); }
function powerhouse(c, x, y, s, lit, T, t, k) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = T(120, 70, 50); c.fillRect(-46, -58, 92, 58); c.fillStyle = T(80, 46, 32); c.beginPath(); c.moveTo(-54, -58); c.lineTo(0, -88); c.lineTo(54, -58); c.fill();
  c.fillRect(22, -112, 14, 40);
  for (let i = 0; i < 3; i++) { const on = lit > 0 ? Math.min(1, lit * 1.4) * (.85 + .15 * Math.sin(t * 9 + i + k)) : 0; c.fillStyle = on > 0 ? T(255, 214, 120, .35 + .65 * on) : T(40, 28, 20); M.rr(c, -36 + i * 26, -44, 18, 28, 4); c.fill();
    if (on > .2) { c.save(); c.globalAlpha *= .25 * on; c.fillStyle = T(255, 220, 140); c.beginPath(); c.arc(-27 + i * 26, -30, 30, 0, 7); c.fill(); c.restore(); } }
  c.restore(); }
function valley(c, t, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), gy = 960;
  const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, T(70, 58, 50)); g.addColorStop(.6, T(170, 128, 90)); g.addColorStop(1, T(228, 186, 130)); c.fillStyle = g; c.fillRect(-80, -80, W + 160, gy + 100);
  const r = M.rng(23); for (let i = 0; i < 5; i++) { const x = ((r() * 1500 + t * (8 + r() * 12)) % 1600) - 260, y = 300 + r() * 420, s = .7 + r() * .9; c.fillStyle = T(250, 236, 206, .12 + r() * .08); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 70 * s, y + Math.sin(k * 2) * 14, 110 * s, 40 * s, 0, 0, 7); c.fill(); } }
  // mountains (back) with snow, then foothills
  c.fillStyle = T(128, 112, 104); c.beginPath(); c.moveTo(-80, gy); const mt = [[-80, 760], [60, 640], [170, 760], [300, 600], [420, 740], [520, 690], [640, 800], [760, 760], [900, 860], [1160, 880]];
  mt.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(W + 80, gy); c.fill();
  c.fillStyle = T(246, 240, 230, .85); [[60, 640], [300, 600], [520, 690]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 40, y + 52); c.lineTo(x - 12, y + 40); c.lineTo(x + 8, y + 58); c.lineTo(x + 40, y + 50); c.fill(); });
  c.fillStyle = T(150, 124, 90); c.beginPath(); c.moveTo(-80, gy + 20); for (let x = -80; x <= W + 80; x += 40) c.lineTo(x, gy - 30 - 34 * Math.sin(x / 190 + .5) - 14 * Math.sin(x / 61)); c.lineTo(W + 80, gy + 20); c.fill();
  // plain
  const fg = c.createLinearGradient(0, gy, 0, H); fg.addColorStop(0, T(176, 160, 110)); fg.addColorStop(1, T(118, 112, 70)); c.fillStyle = fg; c.fillRect(-80, gy - 10, W + 160, H - gy + 90);
  const gr = M.rng(5); c.strokeStyle = T(84, 84, 50, .45); c.lineWidth = 3; for (let i = 0; i < 140; i++) { const px = gr() * W, py = gy + Math.pow(gr(), .7) * (H - gy), s = .3 + (py - gy) / (H - gy) * 1.3; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 6 * s, py - 20 * s); c.stroke(); }
  // river (shimmer)
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = T(70, 96, 112); c.lineWidth = 46; rivPath(c); c.stroke(); c.strokeStyle = T(140, 170, 184); c.lineWidth = 26; rivPath(c); c.stroke();
  c.strokeStyle = T(230, 240, 240, .5); c.lineWidth = 3; c.setLineDash([18, 40]); c.lineDashOffset = -t * 60; rivPath(c); c.stroke(); c.restore();
  // the town on the plain (low frame buildings, a spire: generic)
  const [tx, ty] = TOWN; c.fillStyle = T(92, 70, 52); const rr = M.rng(11); let x = tx - 190; while (x < tx + 220) { const w = 34 + rr() * 40, hh = 22 + rr() * 46; c.fillRect(x, ty - hh, w, hh); c.beginPath(); c.moveTo(x - 3, ty - hh); c.lineTo(x + w / 2, ty - hh - 18); c.lineTo(x + w + 3, ty - hh); c.fill(); x += w + 6 + rr() * 16; }
  c.fillRect(tx + 30, ty - 130, 18, 90); c.beginPath(); c.moveTo(tx + 25, ty - 130); c.lineTo(tx + 39, ty - 180); c.lineTo(tx + 53, ty - 130); c.fill();
  // radius ring round the town (o.ring 0..1)
  const rg = o.ring ?? 0; if (rg > 0) { c.save(); c.strokeStyle = T(242, 182, 50, .95); c.lineWidth = 6; c.setLineDash([22, 14]); c.lineDashOffset = -t * 40; c.beginPath(); c.ellipse(tx, ty - 20, 520 * rg, 300 * rg, 0, 0, 7); c.stroke(); c.restore(); }
  // powerhouses (o.ph: how many shown 0..4, o.lit: how many lit 0..4) and lines to the town
  const ph = o.ph ?? 0, li = o.lit ?? 0;
  PH.forEach(([px, py], k) => { const a = cl(ph - k); if (a <= 0) return; const s = (.9 + (py - 960) / 960 * .9) * M.ease.outBack(Math.min(1, a)), lit = cl(li - k);
    if (lit > 0) { c.save(); c.strokeStyle = T(40, 30, 20, .7); c.lineWidth = 2.5; c.beginPath(); const ex = TOWN[0] - 150 + k * 40, ey = TOWN[1] - 40; c.moveTo(px + 20, py - 70 * s); c.quadraticCurveTo((px + ex) / 2, Math.min(py, ey) - 30, px + 20 + (ex - px - 20) * Math.min(1, lit * 1.2), py - 70 * s + (ey - py + 70 * s) * Math.min(1, lit * 1.2)); c.stroke(); c.restore(); }
    powerhouse(c, px, py, s, lit, T, t, k); }); }

// ---------- the Bow, drawn map (not to scale): mountains, Horseshoe Falls, Calgary ----------
const BOW = [[40, 820], [180, 900], [300, 960], [420, 1010], [560, 1050], [700, 1110], [860, 1160], [1100, 1220]];
function bowMap(c, t, o = {}) { c.fillStyle = '#d9c39a'; c.fillRect(0, 0, W, H);
  const r = M.rng(77); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(110,80,40,${.03 + r() * .05})`; c.beginPath(); c.arc(r() * W, r() * H, 2 + r() * 30, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(90,62,30,.18)'; c.lineWidth = 2; for (let y = 120; y < H; y += 120) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } for (let x = 60; x < W; x += 120) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  // mountains (hatched triangles) on the left
  const mm = [[40, 640], [120, 760], [70, 900], [180, 700], [150, 1040], [40, 1100], [240, 820]]; mm.forEach(([x, y], k) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(92,64,36,.55)'; c.beginPath(); c.moveTo(-60, 50); c.lineTo(0, -60); c.lineTo(60, 50); c.fill(); c.fillStyle = 'rgba(250,242,226,.8)'; c.beginPath(); c.moveTo(-18, -26); c.lineTo(0, -60); c.lineTo(18, -26); c.fill(); c.restore(); });
  M.text(c, 'MOUNTAINS', 150, 1180, { size: 30, weight: 700, align: 'center', color: '#5a3d1e', shadow: false, italic: true });
  // river drawing on
  const p = o.draw ?? 1; c.save(); c.strokeStyle = '#4f7590'; c.lineWidth = 16; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const N = BOW.length - 1, upto = p * N;
  c.moveTo(BOW[0][0], BOW[0][1]); for (let i = 1; i <= N; i++) { const f = cl(upto - (i - 1)); if (f <= 0) break; c.lineTo(BOW[i - 1][0] + (BOW[i][0] - BOW[i - 1][0]) * f, BOW[i - 1][1] + (BOW[i][1] - BOW[i - 1][1]) * f); } c.stroke(); c.restore();
  if (p > .5) M.text(c, 'BOW RIVER', 640, 1000, { size: 34, weight: 700, align: 'center', color: '#2f5670', shadow: false, italic: true, alpha: cl((p - .5) * 3) });
  // Calgary
  const ca = cl((p - .8) * 5); if (ca > 0) { c.save(); c.globalAlpha *= ca; c.fillStyle = '#7a2a18'; c.beginPath(); c.arc(860, 1160, 26, 0, 7); c.fill(); c.strokeStyle = '#f1e2bd'; c.lineWidth = 5; c.stroke(); c.restore(); M.text(c, 'CALGARY', 860, 1206, { size: 46, weight: 800, align: 'center', color: '#3a2412', shadow: false, alpha: ca }); }
  // Horseshoe Falls pin
  const pp = o.pin ?? 0; if (pp > 0) { const [x, y] = BOW[2], k = M.ease.outBack(Math.min(1, pp)), dy = (1 - Math.min(1, pp * 1.5)) * -120; c.save(); c.translate(x, y + dy); c.scale(k, k);
    c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-34, -40, -34, -86, 0, -86); c.bezierCurveTo(34, -86, 34, -40, 0, 0); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(0, -58, 11, 0, 7); c.fill(); c.restore();
    if (pp > .6) { const q = (t * .9) % 1; c.save(); c.strokeStyle = `rgba(242,182,50,${1 - q})`; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 40 + 90 * q, 16 + 36 * q, 0, 0, 7); c.stroke(); c.restore(); } } }

// today's Calgary from above (OSM + City of Calgary), a slow descent over the city centre
const CORE = M.geo.xy(51.0447, -114.0719);
function todayMap(c, t, o = {}) {
  const cols = { land: '#3a3227', park: '#55653d', water: '#3f6f98', building: '#6a5d4b', road: '#8a7a62', motorway: '#c79a4a', community: '#f1e2bd' };
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 60000 } });
  M.geo.addBase(w, { buildings: true, communities: true, lineAlpha: .14, colors: cols });
  const cam = M.moves.dive(CORE, o.p, { h0: 22000, h1: 7000, back0: 1, back1: 4000 }); cam.fov = 55;
  w.render(c, M.camera(cam, W, H));
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(240,214,160,.55)'; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, z = o.thumb ? 1.04 : 1 + .04 * t; c.save(); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500);
  const T = o.thumb ? 9 : t; valley(c, t, { mono, ph: o.ph ?? Math.min(4, .6 + T * 3.2), lit: o.lit ?? Math.max(0, Math.min(4, (T - .45) * 4.2)) }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1020); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.4, 'rgba(0,0,0,.62)'); g.addColorStop(.8, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1020);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 25, 1913', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, 'Calgary eyed', T, CX, 640, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'four power plants', T, CX, 730, { t0: -.9, every: .05, size: 80, maxW: 1040, color: GOLD });
  M.kinetic(c, 'of its own.', T, CX, 824, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  stamp(c, '4 PLANTS?', CX + 230, o.thumb ? 1560 : 1560, M.seg(T, 1.45, 1.67, 'inCubic'), { size: 70, rot: -.06, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true, ph: 4, lit: 4 }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const dim = (c, a) => { c.fillStyle = `rgba(12,7,3,${a})`; c.fillRect(0, 0, W, H); };
  const topShade = (c, h = 900, a = .8) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(16,9,3,${a})`); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
  const vz = (c, t, f) => { const z = 1 + .03 * t; c.save(); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500); f(); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 2400, 627], cy: 820, z0: .46, z1: .48, rot: -.01, drop: [0, .35], seed: 3, hl: [[HL.date, H_(t, .3, Math.max(.6, D * .8))]] });
      pill(c, 'PAGE 1 · CHRISTMAS DAY', CX, 420, M.seg(t, .1, .4, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 113 YEARS AGO TODAY: the Christmas banner, then the Calgary item's dateline
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'date', src: [0, 250, 2400, 377], cy: 560, z0: .45, z1: .46, rot: -.008, seed: 4, hl: [[HL.date, 1], [HL.xmas, H_(t, sp * .45, sp * .85)]] });
      clip(c, t, d, D, { src: [0, 0, 610, 240], cy: 1050, z0: 1.6, z1: 1.66, rot: .008, drop: [.4, .85], seed: 21, hl: [[HL.dateline, H_(t, sp * .7, sp * .95)]] });
      pill(c, '113 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'The Wetaskiwin Times · Alberta · Dec 25, 1913', 1300, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 HORSEPOWER: 40,000 hp within fifty miles (≈80 km), reported at the industrial bureau
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, d = drift(info.t, 1);
      vz(c, t, () => valley(c, t + 3, { ring: M.seg(t, sp * .62, sp * .92, 'outCubic'), ph: 0 })); topShade(c, 1120, .86);
      pill(c, "CALGARY'S INDUSTRIAL BUREAU", CX, 300, M.seg(t, .05, .35, 'linear'), { size: 44 });
      const p = M.seg(t, sp * .3, sp * .6, 'outCubic'); if (p > 0) { M.counter(c, 40000, p, CX, 380, { size: 150, color: '#fff', slam: true, accent: GOLD }); M.text(c, 'HORSEPOWER', CX, 548, { size: 62, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      clip(c, t, d, D, { src: [0, 64, 610, 175], cy: 830, z0: 1.6, z1: 1.64, rot: .006, drop: [.1, .5], seed: 13, hl: [[HL.bureau, H_(t, .3, sp * .35)], [HL.hp, H_(t, sp * .4, sp * .9)]] });
      const rg = M.seg(t, sp * .7, sp * .85, 'linear'); if (rg > 0) { pill(c, '≈80 KM', TOWN[0], 1530, rg, { size: 58, bg: GOLD }); }
      note(c, '“fifty miles” as printed · converted: 1 mile = 1.609 km', 1010, M.seg(t, sp * .75, sp * .85, 'linear'), { size: 28 });
      dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 3 ENGINEERS: "passed upon the power possibilities favorably"
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = desk(c, info);
      clip(c, t, d, D, { src: [0, 230, 610, 92], cy: 860, z0: 1.62, z1: 1.7, rot: -.008, drop: [.02, .4], seed: 31, hl: [[HL.eng, H_(t, .2, sp * .95)]] });
      pill(c, 'GOVERNMENT ENGINEERS', CX, 380, M.seg(t, .05, .3, 'linear'), { size: 54 });
      stamp(c, '“FAVORABLY”', CX, 1150, M.seg(t, sp * .6, sp * .78, 'inCubic'), { size: 76, rot: -.05, ink: GOLD });
      credit(c); vfx(c, info); } },
  // 4 FOUR PLANTS: acquiring the power rights, four generating plants, 18 months
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur, sp = sc[4].speech, d = drift(info.t, 1);
      vz(c, t, () => valley(c, t + 6, { ph: 4, lit: M.lerp(0, 4.2, M.seg(t, sp * .45, sp * .95, 'linear')) })); topShade(c, 1150, .86);
      clip(c, t, d, D, { src: [0, 312, 610, 190], cy: 720, z0: 1.6, z1: 1.64, rot: .006, drop: [.05, .45], seed: 41, hl: [[HL.plants, H_(t, .3, sp * .95)]] });
      pill(c, 'POWER RIGHTS', CX - 250, 330, M.seg(t, sp * .2, sp * .32, 'linear'), { size: 46, bg: CREAM });
      pill(c, '4 PLANTS', CX + 40, 330, M.seg(t, sp * .5, sp * .62, 'linear'), { size: 46, bg: GOLD });
      pill(c, '18 MONTHS', CX + 300, 330, M.seg(t, sp * .8, sp * .9, 'linear'), { size: 46, bg: GOLD });
      dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 5 HORSESHOE FALLS: already running since 1911 (drawn map, not to scale)
  { dur: sc[5].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => { const D = sc[5].sceneDur, sp = sc[5].speech;
      const z = 1 + .015 * t; c.save(); c.translate(540, 1000); c.scale(z, z); c.translate(-540, -1000); bowMap(c, t, { draw: M.seg(t, .1, sp * .7, 'inOutSine'), pin: M.seg(t, sp * .25, sp * .45, 'linear') }); c.restore();
      c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(240,214,160,.25)'; c.fillRect(0, 0, W, H); c.restore(); topShade(c, 640, .7);
      pill(c, 'ALREADY RUNNING', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 60, bg: CREAM });
      pill(c, 'HORSESHOE FALLS · 1911', CX, 430, M.seg(t, sp * .3, sp * .45, 'linear'), { size: 54, bg: GOLD });
      note(c, 'Built by Calgary Power (now TransAlta)', 530, M.seg(t, sp * .55, sp * .7, 'linear'));
      dl(c, 'drawn map · not to scale', 60, 1506);
      M.source(c, 'Alberta Energy Heritage (Government of Alberta) · Wikipedia: Seebe, Alberta', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 6 TODAY: the City of Calgary is ENMAX's sole shareholder
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[6].sceneDur, sp = sc[6].speech;
      todayMap(c, t, { p: M.seg(t, 0, D, 'inOutCubic') }); topShade(c, 820, .86);
      pill(c, 'TODAY', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 62, bg: CREAM });
      pill(c, 'ENMAX', CX, 440, M.seg(t, sp * .55, sp * .7, 'linear'), { size: 84, bg: GOLD });
      note(c, 'The City of Calgary is its sole shareholder', 590, M.seg(t, sp * .3, sp * .45, 'linear'), { size: 38 });
      M.source(c, 'ENMAX, Shareholder Relationship · CBC News · Map: © OpenStreetMap contributors · City of Calgary Open Data', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 7 CLOSING QUESTION
  { dur: sc[7].sceneDur, draw: (c, t, info) => { c.save(); c.translate(0, 100); valley(c, t + 9, { ph: 4, lit: 4 }); c.restore(); const g = c.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1100);
      M.kinetic(c, 'Should a city', t, CX, 300, { every: .06, size: 96, maxW: 1000, color: GOLD });
      M.kinetic(c, 'own its own', t, CX, 420, { t0: .3, every: .05, size: 76, maxW: 1040 });
      M.kinetic(c, 'power company?', t, CX, 512, { t0: .6, every: .05, size: 76, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 640, { t0: 1.0, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1560, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1584, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1664, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 8; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and the river are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: .45, sfx: 'pop', gain: -15 }, { t: .8, sfx: 'pop', gain: -15 }, { t: 1.15, sfx: 'pop', gain: -15 }, { t: 1.6, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .3, sfx: 'thud', gain: -13 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .5, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .5, sfx: 'pop', gain: -13 }, { t: T(1) + SD(1) * .75, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + .2, sfx: 'thud', gain: -13 }, { t: T(2) + SD(2) * .3, sfx: 'ticks', dur: SD(2) * .3, gain: -17 }, { t: T(2) + SD(2) * .6, sfx: 'ping', gain: -11 }, { t: T(2) + SD(2) * .72, sfx: 'pop', gain: -13 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + SD(3) * .62, sfx: 'stamp', gain: -9 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + SD(4) * .25, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .55, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .84, sfx: 'pop', gain: -13 }, { t: T(4) + SD(4) * .5, sfx: 'ticks', dur: SD(4) * .45, gain: -18 },
  { t: T(5) - .05, sfx: 'thud', gain: -12 }, { t: T(5) + SD(5) * .4, sfx: 'ping', gain: -11 },
  { t: T(6) - .1, sfx: 'whoosh', gain: -16 }, { t: T(6) + SD(6) * .6, sfx: 'pop', gain: -12 }, { t: T(7) - .1, sfx: 'swell', gain: -15 } ];
