/* Calgary Insight · CALGARY, ON THIS DAY: Dec 22, 1909 (in the news: "Calgary let City Hall's architect go before it was even finished.").
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read), a drawn sandstone hall with a central tower (generic illustration).
 * Scan: Edmonton Daily Bulletin, Wed Dec 22, 1909, p. 2 (assets/item.jpg, date.jpg; IA EDH_1909122201), Peel's Prairie Provinces.
 * Today map: motion/geo/calgary_base.json (OpenStreetMap, City of Calgary Open Data); the lit footprint is OSM "Calgary City Hall".
 * Every word on screen maps to the claims table (packages/2026-12-22-HISTORY-1909-city-hall-architect.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  add --param thumb=1 --stills 0 --outdir thumbsrc */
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

// ================= story: Dec 22, 1909: Calgary had just let its City Hall architect go =================
const DUR = [5.421, 7.837, 6.847, 5.584, 4.787, 4.311, 2.31];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh nine, Calgary had just let its City Hall architect go.",
  "A hundred and seventeen years ago today, the Edmonton Bulletin reported council's vote to dispense with Architect Dodd.",
  "The sandstone hall was still unfinished. Costs had run over, and the builder had walked off the job.",
  "Ratepayers had voted down more money that April. Now council would ask them again.",
  "It finally opened in nineteen eleven, at about double the first budget.",
  "Today, it's a National Historic Site, and the mayor still works there.",
  "Was it worth double, yes or no?"];
const SEG = [[[0, "On this day in nineteen oh nine,"], [2.24, "Calgary had just let its City Hall architect go."]],   // caption times in seconds from the measured pauses
  [[0, "A hundred and seventeen years ago today,"], [2.84, "the Edmonton Bulletin reported council's vote"], [5.75, "to dispense with Architect Dodd."]],
  [[0, "The sandstone hall was still unfinished."], [2.83, "Costs had run over,"], [4.51, "and the builder had walked off the job."]],
  [[0, "Ratepayers had voted down more money that April."], [3.55, "Now council would ask them again."]],
  [[0, "It finally opened in nineteen eleven,"], [2.8, "at about double the first budget."]],
  [[0, "Today, it's a National Historic Site,"], [2.7, "and the mayor still works there."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .15, tail: 1.4 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Daily Bulletin, Dec 22, 1909, p. 2 · ' + ARCH;
const SAND = '#c9a46a';

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 22, 1909', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));
const tone = (mono, r, g, b, a = 1) => { if (!mono) return `rgba(${r},${g},${b},${a})`; const v = Math.round(.35 * r + .5 * g + .15 * b); return `rgba(${v},${v},${v},${a})`; };
const cl = v => Math.max(0, Math.min(1, v));
const hex = (h, a = 1) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), a];

// ---------- scans (pixels of assets/item.jpg 660x680 and assets/date.jpg 1200x95) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg']]) IMG[k] = await M.loadImage(f); };
const HL = { date: [[0, 20, 1200, 80]], head: [[86, 10, 645, 46]], sub: [[86, 68, 645, 102], [240, 100, 500, 132]],
  vote: [[248, 180, 648, 210], [88, 211, 476, 241]], bylaw: [[466, 270, 648, 300], [88, 302, 648, 332], [88, 332, 648, 362], [88, 362, 222, 392]] };

// ---------- the hall: a generic sandstone civic hall with a central tower (drawn). Origin = ground centre; ~900 units tall ----------
function hall(c, x, y, k, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), done = o.done || 0, lit = o.lit || 0; c.save(); c.translate(x, y); c.scale(k, k);
  const stone = (x0, y0, w, h, sh = 0) => { const g = c.createLinearGradient(x0, y0, x0 + w, y0); g.addColorStop(0, T(176 - sh, 140 - sh, 88 - sh)); g.addColorStop(.5, T(206 - sh, 168 - sh, 110 - sh)); g.addColorStop(1, T(160 - sh, 124 - sh, 76 - sh)); c.fillStyle = g; c.fillRect(x0, y0, w, h);
    c.strokeStyle = T(110, 80, 44, .35); c.lineWidth = 1.6; for (let yy = y0 + 16; yy < y0 + h; yy += 16) { c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + w, yy); c.stroke(); } c.strokeStyle = T(60, 40, 20, .8); c.lineWidth = 3; c.strokeRect(x0, y0, w, h); };
  const win = (wx, wy, ww, wh, arch) => { c.fillStyle = lit > 0 ? `rgba(255,${200 + 30 * lit},120,${.25 + .7 * lit})` : T(40, 30, 22); c.beginPath(); if (arch) { c.moveTo(wx, wy + wh); c.lineTo(wx, wy + ww / 2); c.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); c.lineTo(wx + ww, wy + wh); } else c.rect(wx, wy, ww, wh); c.closePath(); c.fill(); c.strokeStyle = T(236, 212, 160, .7); c.lineWidth = 3; c.stroke(); };
  // shadow on the ground
  c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 4, 520, 26, 0, 0, 7); c.fill();
  // wings and the main block
  stone(-470, -250, 120, 250, 14); stone(350, -250, 120, 250, 14); stone(-380, -360, 760, 360);
  c.fillStyle = T(120, 50, 30); c.beginPath(); c.moveTo(-400, -360); c.lineTo(-340, -440); c.lineTo(340, -440); c.lineTo(400, -360); c.closePath(); c.fill(); c.strokeStyle = T(50, 22, 12); c.lineWidth = 3; c.stroke();
  c.strokeStyle = T(160, 80, 50, .5); c.lineWidth = 2; for (let xx = -330; xx < 340; xx += 22) { c.beginPath(); c.moveTo(xx, -436); c.lineTo(xx + (xx < 0 ? -10 : 10), -364); c.stroke(); }
  for (const s of [-1, 1]) { c.fillStyle = T(120, 50, 30); c.beginPath(); c.moveTo(s * 480, -250); c.lineTo(s * 410, -300); c.lineTo(s * 360, -250); c.fill(); }
  for (const s of [-1, 1]) for (const dx of [250]) { c.fillStyle = T(196, 158, 100); c.beginPath(); c.moveTo(s * dx - 40, -440); c.lineTo(s * dx, -500); c.lineTo(s * dx + 40, -440); c.fill(); c.strokeStyle = T(60, 40, 20, .8); c.lineWidth = 3; c.stroke(); win(s * dx - 14, -474, 28, 30, true); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, j = i % 4, wx = s * (100 + j * 68) - (s < 0 ? 34 : 0); win(wx, -340 + r * 88, 34, 58, r === 3); }
  for (const s of [-1, 1]) for (let r = 0; r < 2; r++) win(s * 410 - 17, -220 + r * 100, 34, 56, r === 1);
  // the tower: body, then (when done) the clock stage and a pyramid roof
  const top = M.lerp(-640, -760, done); stone(-80, top, 160, -360 - top + 1, -10);
  win(-26, -330, 52, 120, true); c.fillStyle = T(60, 40, 22); c.beginPath(); c.moveTo(-50, 0); c.lineTo(-50, -70); c.arc(0, -70, 50, Math.PI, 0); c.lineTo(50, 0); c.fill();
  for (let r = 0; r < Math.floor(-(top + 380) / 90); r++) win(-18, -460 - r * 90, 36, 56, true);
  if (done > 0) { c.save(); c.globalAlpha *= done; stone(-92, -850, 184, 92, -14); c.fillStyle = T(244, 234, 210); c.beginPath(); c.arc(0, -804, 36, 0, 7); c.fill(); c.strokeStyle = T(40, 26, 12); c.lineWidth = 5; c.stroke();
    const hr = (o.clock ?? 0) * Math.PI * 2 / 12 + .5, mn = (o.clock ?? 0) * Math.PI * 2 + 1.5; c.lineCap = 'round'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -804); c.lineTo(Math.sin(hr) * 18, -804 - Math.cos(hr) * 18); c.stroke(); c.lineWidth = 3.5; c.beginPath(); c.moveTo(0, -804); c.lineTo(Math.sin(mn) * 28, -804 - Math.cos(mn) * 28); c.stroke();
    c.fillStyle = T(110, 46, 28); c.beginPath(); c.moveTo(-104, -850); c.lineTo(0, -960); c.lineTo(104, -850); c.closePath(); c.fill(); c.strokeStyle = T(50, 22, 12); c.lineWidth = 3; c.stroke();
    c.strokeStyle = T(40, 26, 12); c.lineWidth = 4; c.beginPath(); c.moveTo(0, -960); c.lineTo(0, -1040); c.stroke();
    if (o.flag) { const w = o.flag; c.fillStyle = tone(m, 170, 40, 30); c.beginPath(); c.moveTo(0, -1040); for (let i = 0; i <= 10; i++) c.lineTo(i * 7, -1040 + Math.sin(w * 6 + i * .7) * 4); for (let i = 10; i >= 0; i--) c.lineTo(i * 7, -1006 + Math.sin(w * 6 + i * .7) * 4); c.closePath(); c.fill(); }
    c.restore(); }
  if (done < 1) { c.save(); c.globalAlpha *= 1 - done; // scaffolding round the open tower top, and an idle hand derrick
    c.strokeStyle = T(92, 62, 34); c.lineWidth = 7; for (const px of [-118, -40, 40, 118]) { c.beginPath(); c.moveTo(px, -360); c.lineTo(px, -720); c.stroke(); }
    c.lineWidth = 5; for (let yy = -400; yy > -720; yy -= 56) { c.beginPath(); c.moveTo(-130, yy); c.lineTo(130, yy); c.stroke(); }
    c.lineWidth = 3.5; for (let yy = -400; yy > -680; yy -= 112) { c.beginPath(); c.moveTo(-118, yy); c.lineTo(-40, yy - 56); c.moveTo(40, yy - 56); c.lineTo(118, yy); c.stroke(); }
    c.fillStyle = T(120, 86, 50); for (let yy = -400; yy > -720; yy -= 112) c.fillRect(-140, yy - 6, 280, 10);
    const sw = Math.sin((o.t || 0) * .8) * .03; c.save(); c.translate(230, -440); c.lineWidth = 9; c.strokeStyle = T(70, 46, 24); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -360); c.stroke(); c.rotate(-.9 + sw); c.lineWidth = 7; c.beginPath(); c.moveTo(0, -330); c.lineTo(0, -40); c.stroke(); c.restore();
    c.strokeStyle = T(30, 20, 10, .8); c.lineWidth = 2; c.beginPath(); c.moveTo(230 + Math.sin(.9 - sw) * 290, -440 - 360 + 30 + Math.cos(.9) * 0); c.lineTo(230 + Math.sin(.9 - sw) * 290, -560); c.stroke();
    c.fillStyle = T(80, 56, 30); c.fillRect(220 + Math.sin(.9 - sw) * 290, -560, 20, 26);
    // stone blocks waiting on the ground
    for (let i = 0; i < 5; i++) { c.fillStyle = T(190, 150, 96); c.fillRect(-460 + i * 56, -40 - (i % 2) * 30, 50, 30); c.strokeStyle = T(80, 56, 30); c.lineWidth = 2; c.strokeRect(-460 + i * 56, -40 - (i % 2) * 30, 50, 30); }
    c.restore(); }
  c.restore(); }

// sky + ground behind the hall
function street(c, t, o = {}) { const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), dusk = o.dusk || 0;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T(...(dusk ? [40, 26, 40] : [92, 70, 44]))); g.addColorStop(.6, T(...(dusk ? [170, 96, 60] : [176, 140, 92]))); g.addColorStop(1, T(...(dusk ? [214, 150, 90] : [226, 196, 146]))); c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120);
  const r = M.rng(9); for (let i = 0; i < 6; i++) { const x = ((r() * 1500 + t * (14 + r() * 18)) % 1600) - 260, y = 330 + r() * 600, s = .7 + r() * .9; c.fillStyle = T(250, 236, 206, .16 + r() * .1); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x + k * 70 * s, y + Math.sin(k * 2) * 14, 110 * s, 40 * s, 0, 0, 7); c.fill(); } }
  c.fillStyle = T(236, 226, 206); c.fillRect(-60, o.ground || 1700, W + 120, H); c.fillStyle = T(190, 176, 150, .6); c.fillRect(-60, (o.ground || 1700) - 6, W + 120, 10); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, z = o.thumb ? 1.03 : 1 + .03 * t; c.save(); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500);
  street(c, t, { mono, ground: 1830, dusk: o.dusk }); hall(c, 540, 1840, o.k || 1.2, { mono, done: o.done || 0, t, flag: o.done ? t : 0, clock: 8.2, lit: o.lit || 0 }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 960); g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(.35, 'rgba(0,0,0,.6)'); g.addColorStop(.75, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 960);
  const p = M.seg(T, 1.45, 1.67, 'inCubic'); if (p > 0) { c.save(); c.translate(CX - 10, o.thumb ? 1290 : 1330); c.rotate(-.06); const k = M.lerp(2.1, 1, p); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 2); M.rr(c, -400, -84, 800, 168, 18); c.fillStyle = 'rgba(250,244,230,.96)'; c.fill(); c.strokeStyle = '#a3241a'; c.lineWidth = 12; c.stroke(); M.text(c, 'STILL UNFINISHED', 0, 4, { size: 92, weight: 800, align: 'center', base: 'middle', color: '#a3241a', shadow: false }); c.restore(); }
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 22, 1909', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'IN THE NEWS:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, "Calgary let City Hall's", T, CX, 636, { t0: -.9, every: .05, size: 70, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'architect go before', T, CX, 720, { t0: -.9, every: .05, size: 70, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'it was even finished.', T, CX, 804, { t0: -.9, every: .05, size: 74, maxW: 1040, color: GOLD }); }

// ---------- today: downtown at night from real geography, the Historic City Hall footprint lit ----------
const CH = [1005, 170];
function downtown(c, t, D) { const G = window.GEO, z = M.lerp(.32, .62, M.ease.inOutCubic(cl(t / (D * .7)))), ox = 540, oy = 900, P = ([x, y]) => [ox + (x - CH[0]) * z, oy - (y - CH[1]) * z];
  const g = c.createRadialGradient(540, 900, 80, 540, 900, 1300); g.addColorStop(0, '#3a2814'); g.addColorStop(1, '#120a04'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const vis = ([x, y]) => Math.abs(x - CH[0]) < 1000 / z && Math.abs(y - CH[1]) < 1600 / z;
  c.fillStyle = 'rgba(80,140,170,.55)'; for (const wv of G.water) for (const poly of (wv.polys || [])) for (const ring of poly) { if (!ring.some(vis)) continue; c.beginPath(); ring.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.fill(); }
  for (const rv of G.rivers) { if (!/Bow|Elbow/.test(rv.name)) continue; for (const ln of rv.lines) { if (!ln.some(vis)) continue; c.beginPath(); ln.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.strokeStyle = 'rgba(120,180,210,.6)'; c.lineWidth = 26 * z / .4; c.lineCap = c.lineJoin = 'round'; c.stroke(); } }
  for (const rd of G.roads) for (const ln of (rd.lines || [])) { if (!ln.some(vis)) continue; c.beginPath(); ln.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.strokeStyle = 'rgba(241,226,189,.22)'; c.lineWidth = 6; c.stroke(); }
  let hit = null; for (const b of G.buildings_downtown.items) { const f = b.fp; if (!f || !vis(f[0])) continue; const mine = b.name === 'Calgary City Hall'; if (mine) { hit = f; continue; } c.beginPath(); f.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); const h = Math.min(1, b.h / 120); c.fillStyle = `rgba(${90 + 60 * h},${70 + 40 * h},${44 + 20 * h},.75)`; c.fill(); }
  if (hit) { const pulse = .6 + .4 * Math.sin(t * 5); c.save(); c.shadowColor = GOLD; c.shadowBlur = 40 * pulse; c.beginPath(); hit.forEach((p, i) => { const q = P(p); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); c.fillStyle = GOLD; c.fill(); c.restore(); }
  const q = P(CH); for (let k = 0; k < 3; k++) { const ph = (((t * .7 + k / 3) % 1) + 1) % 1; c.strokeStyle = `rgba(242,182,50,${(1 - ph) * .9})`; c.lineWidth = 5; c.beginPath(); c.ellipse(q[0], q[1], ph * 170, ph * 170 * .55, 0, 0, 7); c.stroke(); }
  const pin = M.seg(t, .3, .8, 'outBack'); if (pin > 0) { c.save(); c.translate(q[0], q[1] - 20); c.scale(pin, pin); c.fillStyle = '#a3241a'; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-34, -50, -44, -70, -44, -94); c.arc(0, -94, 44, Math.PI, 0); c.bezierCurveTo(44, -70, 34, -50, 0, 0); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -94, 17, 0, 7); c.fill(); c.restore(); }
  return q; }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: 540 + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const dim = (c, a) => { c.fillStyle = `rgba(12,7,3,${a})`; c.fillRect(0, 0, W, H); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'item', src: [0, 0, 660, 140], cy: 900, z0: 1.48, z1: 1.53, rot: .01, drop: [.3, .75], seed: 21, hl: [[HL.head, H_(t, .75, D * .7)], [HL.sub, H_(t, D * .6, D)]] });
      clip(c, t, d, D, { img: 'date', src: [0, 0, 1200, 95], cy: 560, z0: .86, z1: .88, rot: -.01, drop: [0, .4], seed: 3, hl: [[HL.date, H_(t, .4, .9)]] });
      pill(c, 'PAGE 2 · WEDNESDAY', CX, 1130, M.seg(t, .2, .5, 'linear'), { size: 50 }); credit(c); vfx(c, info); } },
  // 1 THE VOTE
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[1].sceneDur, sp = sc[1].speech, d = drift(info.t, 1);
      c.save(); c.translate(0, 120); hookArt(c, t + 3, { sepia: true, k: 1.15 }); c.restore(); dim(c, .45);
      clip(c, t, d, D, { src: [0, 140, 660, 132], cy: 700, z0: 1.5, z1: 1.55, rot: -.006, drop: [.05, .5], seed: 9, hl: [[HL.vote, H_(t, sp * .55, sp * .95)]] });
      pill(c, '117 YEARS AGO TODAY', CX, 330, M.seg(t, .1, .4, 'linear'), { size: 62 }); note(c, 'the council vote, as printed', 990, M.seg(t, sp * .5, sp * .6, 'linear')); dl(c, 'drawn illustration', 60, 1506); credit(c); vfx(c, info); } },
  // 2 UNFINISHED, OVER BUDGET
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech; c.save(); const pan = M.seg(t, 0, D, 'inOutSine'); c.translate(0, M.lerp(-120, 160, pan)); hookArt(c, t + 6, { sepia: true, k: 1.4 }); c.restore();
      const g = c.createLinearGradient(0, 260, 0, 880); g.addColorStop(0, 'rgba(16,9,3,.78)'); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
      stamp(c, 'STILL UNFINISHED', 540, 360, M.seg(t, sp * .05, sp * .1, 'inCubic'), { size: 62, rot: -.03 });
      const p = M.seg(t, sp * .36, sp * .62, 'inOutSine'); if (p > 0) { const x0 = 150, x1 = 930, yb = 640; c.save(); c.globalAlpha *= cl(p * 4); c.setLineDash([18, 14]); c.strokeStyle = CREAM; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x1, yb); c.stroke(); c.setLineDash([]);
        M.text(c, 'BUDGET', x0, yb + 14, { size: 34, weight: 800, align: 'left', color: CREAM }); c.strokeStyle = '#ff6a3d'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); const n = 30; for (let i = 0; i <= n * p; i++) { const u = i / n, xx = M.lerp(x0, x1, u), yy = yb + 120 - 300 * u * u; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.restore();
        pill(c, 'COSTS RAN OVER', 690, 520, M.seg(t, sp * .5, sp * .58, 'linear'), { size: 50, bg: '#ff6a3d', color: '#1a0c04' }); }
      pill(c, 'BUILDER WALKED OFF THE JOB', CX, 800, M.seg(t, sp * .72, sp * .8, 'linear'), { size: 52, bg: CREAM, color: RUST }); dl(c, 'drawn illustration · cost line not to scale', 60, 1506); vfx(c, info); } },
  // 3 ASK AGAIN
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = desk(c, info);
      stamp(c, 'APRIL 1909: VOTED DOWN', 540, 380, M.seg(t, sp * .25, sp * .3, 'inCubic'), { size: 58, rot: -.04 });
      clip(c, t, d, D, { src: [0, 60, 660, 76], cy: 640, z0: 1.5, z1: 1.53, rot: .008, drop: [sp * .45, sp * .7], seed: 13, hl: [[HL.sub, H_(t, sp * .6, sp * .78)]] });
      clip(c, t, d, D, { src: [0, 266, 660, 130], cy: 960, z0: 1.5, z1: 1.53, rot: -.006, drop: [sp * .5, sp * .75], seed: 15, hl: [[HL.bylaw, H_(t, sp * .7, sp * 1.05)]] });
      pill(c, 'ASKING AGAIN', CX, 1240, M.seg(t, sp * .62, sp * .7, 'linear'), { size: 62, bg: GOLD }); credit(c); vfx(c, info); } },
  // 4 OPENED 1911, ABOUT DOUBLE
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[4].sceneDur, sp = sc[4].speech, up = M.seg(t, .1, 1.2, 'inOutCubic');
      street(c, t, { ground: 1840 }); hall(c, 540, 1850, 1.0, { done: up, flag: t, clock: 8.2 + t * .3, t });
      const g = c.createLinearGradient(0, 260, 0, 1000); g.addColorStop(0, 'rgba(16,9,3,.72)'); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1000);
      pill(c, 'OPENED 1911', CX, 320, M.seg(t, .1, .4, 'linear'), { size: 66, bg: GOLD });
      const b = M.seg(t, sp * .3, sp * .65, 'outCubic'), base = 900, h1 = 180; c.save(); c.globalAlpha *= cl(b * 4);
      for (const [x, h, lab, col] of [[230, h1, 'FIRST BUDGET', CREAM], [850, h1 * 2, 'FINAL COST', '#ff9a3d']]) { const hh = h * (x > 500 ? b : cl(b * 2)); c.fillStyle = 'rgba(12,7,3,.6)'; c.fillRect(x - 92, base - h * 1 - 4, 184, h + 8); c.fillStyle = col; c.fillRect(x - 80, base - hh, 160, hh); M.text(c, lab, x, base + 14, { size: 32, weight: 800, align: 'center', color: '#fff', shadow: 12 }); }
      c.restore(); M.text(c, '$300,000', 850, base - 2 * h1 - 70, { size: 56, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, sp * .58, sp * .68, 'linear'), shadow: 16 });
      pill(c, 'ABOUT DOUBLE', 540, 560, M.seg(t, sp * .62, sp * .72, 'linear'), { size: 56, bg: '#ff9a3d', color: '#1a0c04' }); dl(c, 'drawn illustration', 60, 1506); M.source(c, 'City of Calgary, The Making of Historic City Hall', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 5 TODAY
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const sp = sc[5].speech, D = sc[5].sceneDur; const q = downtown(c, t, D); const g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(16,9,3,.85)'); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 560);
      pill(c, 'TODAY', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 62, bg: CREAM }); M.chip(c, 'HISTORIC CITY HALL', q[0], q[1] - 190, { align: 'center', size: 44, weight: 800, bg: GOLD, color: '#1a1208', alpha: M.seg(t, .6, .9, 'linear') });
      pill(c, 'NATIONAL HISTORIC SITE (1984)', CX, 1130, M.seg(t, sp * .12, sp * .22, 'linear'), { size: 50, bg: GOLD }); pill(c, "STILL THE MAYOR'S OFFICE", CX, 1236, M.seg(t, sp * .62, sp * .72, 'linear'), { size: 50, bg: CREAM, color: INK });
      M.source(c, 'Parks Canada · Map © OpenStreetMap contributors · City of Calgary Open Data', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 6 CLOSING QUESTION
  { dur: sc[6].sceneDur, draw: (c, t, info) => { street(c, t, { dusk: 1, ground: 1840 }); hall(c, 540, 1850, 1.0, { done: 1, flag: t, clock: 9, lit: .9, t }); const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(12,7,3,.78)'); g.addColorStop(.7, 'rgba(12,7,3,.6)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1000);
      M.kinetic(c, 'Was it worth', t, CX, 330, { every: .07, size: 116, maxW: 1000 }); M.kinetic(c, 'double,', t, CX, 452, { t0: .35, every: .07, size: 116, maxW: 1000, color: GOLD }); M.kinetic(c, 'yes or no?', t, CX, 580, { t0: .8, every: .08, size: 128, maxW: 1000, highlight: ['yes', 'no'], accent: GOLD });
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.78)'; M.rr(c, CX - 400, 1560, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1584, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1664, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 7; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H); } }); };

// effects cue sheet; music box, crackle, projector and the clock tick are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.65, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .35, sfx: 'thud', gain: -13 }, { t: HOOK + .75, sfx: 'thud', gain: -12 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .4, sfx: 'thud', gain: -13 }, { t: T(1) + SD(1) * .55, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + SD(2) * .08, sfx: 'stamp', gain: -9 }, { t: T(2) + SD(2) * .52, sfx: 'pop', gain: -12 }, { t: T(2) + SD(2) * .74, sfx: 'pop', gain: -12 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + SD(3) * .28, sfx: 'stamp', gain: -8 }, { t: T(3) + SD(3) * .5, sfx: 'thud', gain: -13 }, { t: T(3) + SD(3) * .66, sfx: 'pop', gain: -12 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -15 }, { t: T(4) + SD(4) * .3, sfx: 'ticks', dur: SD(4) * .35, gain: -17 }, { t: T(4) + SD(4) * .66, sfx: 'ping', gain: -11 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -16 }, { t: T(5) + .5, sfx: 'ping', gain: -11 }, { t: T(5) + SD(5) * .62, sfx: 'pop', gain: -12 }, { t: T(6) - .1, sfx: 'swell', gain: -15 } ];
