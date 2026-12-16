/* Calgary Insight · CALGARY, ON THIS DAY: Dec 16, 1910 ("A railway to Chestermere, never finished").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 16, 1910 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Bulletin, Fri Dec 16, 1910, p. 1 (Internet Archive / Peel's Prairie Provinces EDH_1910121601):
 * nameplate + date line (assets/masthead.jpg), "PROROGUES HOUSE" headline, deck and first paragraph (assets/head.jpg), Bills 60-62 (assets/bill.jpg).
 * Every word on screen maps to the claims table (packages/2026-12-16-HISTORY-1910-chestermere-railway.md; audit APPROVED round 3).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc */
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



// ================= story: Dec 16, 1910 — Bill No. 61, the Chestermere and Calgary Suburban Railway Company =================
const DUR = [6.677, 6.856, 5.205, 4.049, 5.931, 4.437, 4.304];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen ten, Alberta approved a railway company to link Calgary and Chestermere Lake.", "A hundred and sixteen years ago today, an Edmonton paper listed the bills that had just become law.", "Bill sixty-one created the Chestermere and Calgary Suburban Railway Company.", "Chestermere Lake was an irrigation reservoir east of the city.", "Local historians say part of the rail bed was built, but the line was never finished.", "Today, Chestermere is a city of its own, right next to Calgary.", "Would you take a train to Chestermere Lake? Yes or no?"];
const LAKE = '#5f7f86';
const SEGF = [[[0, "On this day in nineteen ten,"], [.3, "Alberta approved a railway company"], [.62, "to link Calgary and Chestermere Lake."]],
  [[0, "A hundred and sixteen years ago today,"], [.5, "an Edmonton paper listed the bills that had just become law."]],
  [[0, "Bill sixty-one created the Chestermere"], [.45, "and Calgary Suburban Railway Company."]],
  [[0, "Chestermere Lake was an irrigation reservoir"], [.6, "east of the city."]],
  [[0, "Local historians say part of the rail bed was built,"], [.6, "but the line was never finished."]],
  [[0, "Today, Chestermere is a city of its own,"], [.62, "right next to Calgary."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 16, 1910, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 16, 1910', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330, s = 'EDMONTON DAILY BULLETIN · DEC 16, 1910') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates, measured on the crops) ----------
const IMG = {};
window.PRELOAD = async () => { IMG.head = await M.loadImage('assets/head.jpg'); IMG.bill = await M.loadImage('assets/bill.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const MW = 2780, MH = 420;
const HL = { headline: [[160, 98, 586, 164]], deck: [[22, 210, 586, 242], [68, 242, 586, 274]],
  bill: [[28, 76, 566, 106], [0, 106, 566, 136], [0, 136, 280, 162]], date: [[960, 322, 2060, 372]] };

// ---------- drawn schematic map (not to scale): CALGARY west, CHESTERMERE LAKE east, the planned line between ----------
// o: { y: map centre, mono, line: 0..1 planned dashes drawn, built: 0..1 solid rail bed drawn, car: 0..1 position (-1 = none), carA, today: 0..1, labels }
const MAPX0 = 430, MAPX1 = 700;
function lakeShape(c, cx, cy, k) { c.beginPath(); const r = M.rng(77); const pts = 28;
  for (let i = 0; i <= pts; i++) { const a = i / pts * Math.PI * 2, rr = 1 + .12 * Math.sin(a * 3 + .6) + .06 * Math.sin(a * 5); const x = cx + Math.cos(a) * 150 * k * rr, y = cy + Math.sin(a) * 70 * k * rr; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.closePath(); }
function railMap(c, t, o) {
  const mono = o.mono, y = o.y, ink = mono ? '#f2f2f2' : CREAM, acc = mono ? '#ffffff' : GOLD;
  // prairie ground: faint survey grid across the full frame
  c.save(); c.globalAlpha *= .16; c.strokeStyle = ink; c.lineWidth = 2; for (let x = -20; x < W; x += 90) { c.beginPath(); c.moveTo(x, y - 520); c.lineTo(x, y + 520); c.stroke(); } for (let yy = y - 520; yy <= y + 520; yy += 90) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } c.restore();
  // Calgary (west): a block of streets
  c.save(); c.globalAlpha *= .9; c.fillStyle = mono ? 'rgba(255,255,255,.16)' : 'rgba(241,226,189,.16)'; M.rr(c, -40, y - 230, MAPX0 + 40, 460, 30); c.fill();
  c.strokeStyle = mono ? 'rgba(255,255,255,.35)' : 'rgba(241,226,189,.35)'; c.lineWidth = 3; for (let x = 30; x < MAPX0; x += 64) { c.beginPath(); c.moveTo(x, y - 210); c.lineTo(x, y + 210); c.stroke(); } for (let yy = y - 190; yy < y + 220; yy += 64) { c.beginPath(); c.moveTo(0, yy); c.lineTo(MAPX0 - 20, yy); c.stroke(); }
  c.restore();
  st(c, 'CALGARY', MAPX0 / 2 - 10, y - 150, { size: 56, weight: 800, color: ink, tracking: .08 });
  // the lake (east)
  const lx = 850, ly = y;
  c.save(); lakeShape(c, lx, ly, 1); c.fillStyle = mono ? '#8a8a8a' : LAKE; c.fill(); c.lineWidth = 4; c.strokeStyle = ink; c.stroke(); c.restore();
  c.save(); c.globalAlpha *= .35; c.strokeStyle = ink; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(lx - 70 + k * 40, ly - 12 + k * 14); c.quadraticCurveTo(lx - 50 + k * 40, ly - 22 + k * 14, lx - 30 + k * 40, ly - 12 + k * 14); c.stroke(); } c.restore();
  if (o.lakeLabel !== false) { M.text(c, 'CHESTERMERE', lx - 20, ly + 120, { size: 40, weight: 800, align: 'center', base: 'middle', color: ink, tracking: .06 }); M.text(c, 'LAKE', lx - 20, ly + 166, { size: 40, weight: 800, align: 'center', base: 'middle', color: ink, tracking: .06 }); }
  // today: Chestermere as a city next door, shared edge
  const td = o.today || 0; if (td > 0) { c.save(); c.globalAlpha *= td; c.fillStyle = 'rgba(242,182,50,.16)'; M.rr(c, 610, y - 240, 520, 480, 30); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 5; c.setLineDash([]); c.beginPath(); c.moveTo(MAPX0 + 180, y - 240); c.lineTo(MAPX0 + 180, y + 240); c.stroke();
    c.fillStyle = 'rgba(241,226,189,.16)'; c.fillRect(-40, y - 240, MAPX0 + 220, 480); c.restore();
    M.text(c, 'CITY OF CHESTERMERE', 850, y - 290, { size: 44, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .04, alpha: td }); }
  // the planned line: dashes, then the built part as a solid rail bed with ties
  const ln = o.line || 0, bt = o.built || 0, rx0 = MAPX0 - 10, rx1 = 690;
  if (ln > 0) { c.save(); c.strokeStyle = acc; c.lineWidth = 9; c.setLineDash([24, 16]); c.globalAlpha *= o.dashA ?? 1; c.beginPath(); c.moveTo(rx0, y); c.lineTo(M.lerp(rx0, rx1, ln), y); c.stroke(); c.restore(); }
  if (bt > 0) { const bx = M.lerp(rx0, o.builtTo || 560, bt); c.save(); c.fillStyle = mono ? '#bdbdbd' : '#8c6a3a'; c.fillRect(rx0, y - 16, bx - rx0, 32);
    c.strokeStyle = mono ? '#222' : '#3a2410'; c.lineWidth = 5; for (let x = rx0 + 8; x < bx; x += 22) { c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x, y + 20); c.stroke(); }
    c.strokeStyle = ink; c.lineWidth = 4; c.beginPath(); c.moveTo(rx0, y - 9); c.lineTo(bx, y - 9); c.moveTo(rx0, y + 9); c.lineTo(bx, y + 9); c.stroke(); c.restore(); }
  // a generic rail car on the line (fades out well before the lake)
  if ((o.car ?? -1) >= 0 && (o.carA ?? 1) > 0) { const x = M.lerp(rx0 + 40, 600, o.car); c.save(); c.globalAlpha *= o.carA ?? 1; c.translate(x, y - 40);
    c.fillStyle = mono ? '#e6e6e6' : '#c9a46a'; M.rr(c, -70, -50, 140, 70, 10); c.fill(); c.fillStyle = mono ? '#111' : INK; for (let k = 0; k < 4; k++) c.fillRect(-58 + k * 32, -38, 22, 24);
    c.fillStyle = mono ? '#999' : '#8c6a3a'; c.fillRect(-80, -58, 160, 10); c.strokeStyle = ink; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -58); c.lineTo(14, -92); c.stroke();
    c.fillStyle = mono ? '#222' : '#1a1208'; c.beginPath(); c.arc(-40, 26, 12, 0, 7); c.arc(40, 26, 12, 0, 7); c.fill(); c.restore(); }
  if (!o.noN) M.text(c, 'N ↑', 1000, y - 470, { size: 40, weight: 800, align: 'center', color: ink });
  if (!o.noDl) dl(c, 'drawn map, not to scale', 1010, y + 300);
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

function hookArt(c, t, o = {}) {
  const th = o.thumb; bg(c, t * 3, { mono: true, ring: .09 });
  const z = th ? 1.0 : M.lerp(.9, 1.0, M.ease.outCubic(M.seg(t, 0, 3, 'linear')));
  c.save(); c.translate(CX, 1130); c.scale(z * .85, z * .85); c.translate(-CX, -1130);
  railMap(c, t, { y: 1130, mono: true, noN: true, noDl: true, line: th ? 1 : M.seg(t, .15, .9, 'linear'), built: th ? 1 : M.seg(t, .15, 1.2, 'outCubic'), builtTo: 560, dashA: th ? .45 : 1 - .55 * M.seg(t, 1.2, 1.6, 'linear') });
  c.restore();
  dl(c, 'drawn map, not to scale', 1010, 960);
  stamp(c, 'NEVER FINISHED', 640, 1255, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 64, rot: -.1 });
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 16, 1910', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'A railway to Chestermere, never finished', th ? 9 : t, CX, 572, { t0: -.6, every: .05, size: 100, maxW: 960, color: '#f4f4f4', highlight: ['never'], accent: th ? GOLD : '#ffffff' });
  M.text(c, 'Approved by Alberta on this day in 1910', CX, 878, { size: 40, weight: 700, align: 'center', color: th ? CREAM : '#e0e0e0' });
}

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const clip = (c, t, info, D, img, o) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
    const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, o.pk[0], o.pk[1], 'inOutCubic');
    const z = M.lerp(o.z0, o.z1, pk) * (1 + .02 * M.seg(t, o.pk[1], D, 'linear'));
    scanClip(c, img, { cx: CX + d[0] * 14, cy: (o.cy || 760) + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: img.width / 2, fy: M.lerp(o.fy0, o.fy1, pk), win: WIN(330, 920), rot: o.rot || .012, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 });
  };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): drawn map, the line draws east from CALGARY and stops short; NEVER FINISHED stamp; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .4, 1.3, 'inOutCubic');
      const zm = M.lerp(.4, .82, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1510, pk), fy = M.lerp(MH / 2, 300, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(520, 500), hl: [[HL.date, H_(t, .9, 1.7)]] });
      paperTag(c, M.seg(t, .3, .7, 'linear'), 440);
      key(c, 'Friday, Dec 16, 1910', t, 1060, { t0: 1.0, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c); vfx(c, info);
  } },
  // 1 116 YEARS AGO TODAY · "PROROGUES HOUSE" + the deck, highlighted; chip THE NEW LAWS
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[1].sceneDur;
      clip(c, t, info, D, IMG.head, { drop: [1.1, 1.7], pk: [1.9, D * .8], z0: 1.75, z1: 1.75, cy: 800, fy0: 150, fy1: 300, hl: [[HL.headline, H_(t, 1.8, 2.6)], [HL.deck, H_(t, 2.6, D * .85)]] });
      below(c, 1 - M.seg(t, 1.2, 1.5, 'linear'), () => pill(c, '116 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      pill(c, 'THE NEW LAWS', CX, 1300, M.seg(t, D * .55, D * .55 + .35, 'linear'), { size: 52 });
      credit(c); vfx(c, info);
  } },
  // 2 BILL No. 61: "An Act to incorporate Chestermere and Calgary Suburban Railway Company." highlighted
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[2].sceneDur;
      clip(c, t, info, D, IMG.bill, { drop: [0, .5], pk: [.3, 1.2], z0: 1.7, z1: 1.8, cy: 780, fy0: 107, fy1: 118, hl: [[HL.bill, H_(t, .5, D * .9)]] });
      pill(c, 'BILL No. 61', CX, 1130, M.seg(t, .6, .95, 'linear'), { size: 60 });
      credit(c); vfx(c, info);
  } },
  // 3 THE LAKE: drawn map, CALGARY west, CHESTERMERE LAKE east; IRRIGATION RESERVOIR; "east of the city"
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[3].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.06, 1.0, M.seg(t, 0, D, 'linear')); c.save(); c.translate(CX, 950); c.scale(z, z); c.translate(-CX, -950);
      railMap(c, t, { y: 950 }); c.restore();
      const ar = M.seg(t, D * .45, D * .8, 'outCubic'); if (ar > 0) { c.save(); c.strokeStyle = GOLD; c.fillStyle = GOLD; c.lineWidth = 8; const x0 = 470, x1 = M.lerp(470, 680, ar); c.beginPath(); c.moveTo(x0, 1080); c.lineTo(x1, 1080); c.stroke(); c.beginPath(); c.moveTo(x1 + 22, 1080); c.lineTo(x1 - 6, 1064); c.lineTo(x1 - 6, 1096); c.closePath(); c.fill(); c.restore();
        M.text(c, 'east of the city', 575, 1130, { size: 40, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, ar * 2) }); }
      pill(c, 'IRRIGATION RESERVOIR', CX, 470, M.seg(t, .3, .7, 'linear'), { size: 52 });
      credit(c, "Sources: City of Chestermere history; Chestermere Historical Foundation; Bill 61 (1910), Legislative Assembly of Alberta"); vfx(c, info);
  } },
  // 4 NEVER FINISHED: the planned line draws, a rail car glides and fades before the lake; part built as a rail bed; stamp
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[4].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      railMap(c, t, { y: 950, line: M.seg(t, 0, .9, 'linear'), dashA: 1 - .6 * M.seg(t, D * .55, D * .7, 'linear'), built: M.seg(t, .9, D * .5, 'outCubic'), builtTo: 560,
        car: M.seg(t, .3, D * .55, 'inOutCubic'), carA: 1 - M.seg(t, D * .42, D * .55, 'linear') });
      pill(c, 'PART OF THE RAIL BED BUILT', CX, 470, M.seg(t, .9, 1.3, 'linear'), { size: 46 });
      below(c, M.seg(t, 1.0, 1.4, 'linear'), () => M.text(c, 'LOCAL HISTORIANS', CX, 565, { size: 28, weight: 800, align: 'center', color: '#cfc3a5', tracking: .1 }));
      stamp(c, 'NEVER FINISHED', CX + 120, 1180, M.seg(t, D * .62, D * .62 + .3, 'outCubic'), { size: 64, rot: -.08 });
      credit(c, 'Sources: Chestermere Historical Foundation (Airdrie City View; Kay Clarke talk notes, 2017)'); vfx(c, info);
  } },
  // 5 TODAY: Calgary and the City of Chestermere side by side
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[5].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      railMap(c, t, { y: 950, today: M.seg(t, .2, 1.0, 'outCubic'), lakeLabel: true });
      pill(c, 'TODAY: A CITY OF ITS OWN', CX, 470, M.seg(t, D * .3, D * .45, 'linear'), { size: 50 });
      below(c, M.seg(t, D * .45, D * .6, 'linear'), () => M.text(c, 'city since 2015', CX, 565, { size: 32, weight: 700, align: 'center', color: CREAM }));
      credit(c, 'Sources: City of Chestermere; Wikipedia (Chestermere)'); vfx(c, info);
  } },
  // 6 CLOSING QUESTION (spoken; no end card)
  { dur: sc[6].sceneDur, draw: (c, t, info) => {
      const D = sc[6].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .22; railMap(c, 0, { y: 1660, line: 1, built: 1, builtTo: 560, lakeLabel: false }); c.restore();
      M.closer(c, 'Would you take a train to Chestermere Lake? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['train', 'chestermere', 'yes', 'no?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 7;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1530, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum and rail clicks are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .2, sfx: 'whoosh', gain: -16 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + .9, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.1, sfx: 'whoosh', gain: -18 }, { t: T(1) + 1.6, sfx: 'thud', gain: -13 }, { t: T(1) + sc[1].sceneDur * .55, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, { t: T(2) + .6, sfx: 'pop', gain: -13 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + .3, sfx: 'pop', gain: -14 }, { t: T(3) + sc[3].sceneDur * .45, sfx: 'whoosh', gain: -16 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .9, sfx: 'pop', gain: -14 }, { t: T(4) + sc[4].sceneDur * .62, sfx: 'stamp', gain: -10 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .9, sfx: 'ping', gain: -12 }, { t: T(5) + sc[5].sceneDur * .3, sfx: 'pop', gain: -14 },
  { t: T(6) - .1, sfx: 'swell', gain: -15 },
];
