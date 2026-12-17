/* Calgary Insight · CALGARY, ON THIS DAY: Dec 17, 1903 ("Phone line to Edmonton: 'by the end of next week'").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 17, 1903 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scans: Daily Edmonton Bulletin, Thu Dec 17, 1903, p. 1 nameplate (assets/masthead.jpg) and p. 2 item (assets/item.jpg), IA EDE_1903121701;
 * follow-ups: Dec 22, 1903, p. 8 (assets/dec22.jpg, EDE_1903122201); Jan 11, 1904, p. 4 (assets/jan11.jpg, EDE_1904011101). Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-17-HISTORY-1903-phone-line.md; audit APPROVED round 2).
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





// ================= story: Dec 17, 1903 — Bell's long-distance line, Edmonton to Calgary, "by the end of next week" =================
const DUR = [5.739, 7.893, 5.739, 1.344, 7.04, 5.013, 2.965, 4.603];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh three, Calgary was waiting on a new phone line to Edmonton.", "A hundred and twenty-three years ago today, the Edmonton Bulletin said Bell linemen were stringing the wire into Lacombe.", "The whole line, Edmonton to Calgary, was expected to work by the end of next week.", "It took longer.", "Five days later, the paper said the wire was done, but the phones for the northern section hadn't arrived.", "In January, the paper reported the line was in regular working order.", "Today, you can call Edmonton from your pocket.", "Could you wait weeks for a phone line to Edmonton? Yes or no?"];
const SEGF = [[[0, "On this day in nineteen oh three,"], [.42, "Calgary was waiting on a new phone line to Edmonton."]],
  [[0, "A hundred and twenty-three years ago today,"], [.42, "the Edmonton Bulletin said Bell linemen"], [.7, "were stringing the wire into Lacombe."]],
  [[0, "The whole line, Edmonton to Calgary,"], [.45, "was expected to work by the end of next week."]],
  [[0, "It took longer."]],
  [[0, "Five days later, the paper said the wire was done,"], [.5, "but the phones for the northern section hadn't arrived."]],
  [[0, "In January, the paper reported the line"], [.55, "was in regular working order."]],
  [[0, "Today, you can call Edmonton from your pocket."]], [[0, ""]]];
const SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .2, tail: 1.5 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Daily Edmonton Bulletin, Dec 17, 1903, p. 2 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 17, 1903', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y, s) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y, al = 'right') => M.text(c, s, x, y, { size: 22, weight: 600, align: al, color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates, measured on the crops) ----------
const IMG = {};
window.PRELOAD = async () => { for (const k of ['mast', 'item', 'dec22', 'jan11']) IMG[k] = await M.loadImage({ mast: 'assets/masthead.jpg', item: 'assets/item.jpg', dec22: 'assets/dec22.jpg', jan11: 'assets/jan11.jpg' }[k]); };
const MW = 5220, MH = 595;
const HL = { date: [[1650, 508, 3410, 588]],
  wire: [[60, 16, 728, 60], [26, 62, 728, 103], [26, 104, 728, 145]],
  expect: [[26, 148, 728, 191], [26, 192, 728, 235], [26, 236, 728, 278]],
  done: [[60, 12, 708, 56], [26, 57, 708, 99], [26, 99, 345, 141]],
  instr: [[350, 99, 708, 141], [26, 142, 708, 184], [26, 185, 708, 227]],
  est: [[54, 4, 718, 46], [18, 47, 718, 87], [18, 87, 718, 127], [18, 126, 718, 166], [18, 164, 330, 199]] };

// ---------- drawn route map (north up, not to scale): EDMONTON north, LACOMBE between, CALGARY south; wire on small poles ----------
function routeMap(c, t, o) {
  const mono = o.mono, ink = mono ? '#f2f2f2' : CREAM, acc = mono ? '#ffffff' : GOLD, P = o.pts, sz = o.label || 52;
  // faint survey grid across the full frame
  c.save(); c.globalAlpha *= .13; c.strokeStyle = ink; c.lineWidth = 2; for (let x = -20; x < W; x += 90) { c.beginPath(); c.moveTo(x, o.gy0 ?? 380); c.lineTo(x, o.gy1 ?? 1440); c.stroke(); } for (let yy = o.gy0 ?? 380; yy <= (o.gy1 ?? 1440); yy += 90) { c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } c.restore();
  // planned route: faint dashes all the way
  c.save(); c.strokeStyle = ink; c.globalAlpha *= .35; c.lineWidth = 4; c.setLineDash([14, 14]); c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (const p of P.slice(1)) c.lineTo(p[0], p[1]); c.stroke(); c.restore();
  // wire drawn from P[0] along the route to fraction w (0..1), with poles
  const segs = []; let L = 0; for (let i = 0; i < P.length - 1; i++) { const d = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); segs.push([P[i], P[i + 1], L, d]); L += d; }
  const at = s => { for (const [a, b, l0, d] of segs) if (s <= l0 + d) { const f = (s - l0) / d; return [M.lerp(a[0], b[0], f), M.lerp(a[1], b[1], f)]; } return P[P.length - 1]; };
  const wl = (o.wire || 0) * L, ph = o.poleH || 34;
  if (wl > 0) {
    c.save(); c.strokeStyle = mono ? '#bdbdbd' : '#8c6a3a'; c.lineWidth = 6; for (let s = 0; s <= wl; s += 46) { const [x, y] = at(s); c.beginPath(); c.moveTo(x, y + 6); c.lineTo(x, y - ph); c.moveTo(x - 12, y - ph + 6); c.lineTo(x + 12, y - ph + 6); c.stroke(); } c.restore();
    c.save(); c.strokeStyle = acc; c.lineWidth = o.glow ? 7 : 5; if (o.glow) { c.shadowColor = GOLD; c.shadowBlur = 24 * o.glow; } c.beginPath(); let st0 = at(0); c.moveTo(st0[0], st0[1] - ph + 6);
    for (let s = 23; s <= wl; s += 23) { const [x, y] = at(s); c.lineTo(x, y - ph + 6 + 3 * Math.sin(s * .14)); } const [ex, ey] = at(wl); c.lineTo(ex, ey - ph + 6); c.stroke(); c.restore();
  }
  // towns
  for (const [x, y, name, side] of P) { c.save(); c.fillStyle = mono ? '#fff' : CREAM; c.strokeStyle = mono ? '#000' : INK; c.lineWidth = 5; c.beginPath(); c.arc(x, y, name === 'LACOMBE' ? 13 : 20, 0, 7); c.fill(); c.stroke(); c.restore();
    st(c, name, side === 'l' ? x - 34 : x + 34, y - sz * .62, { size: name === 'LACOMBE' ? sz * .8 : sz, weight: 800, color: ink, align: side === 'l' ? 'right' : 'left', tracking: .06 }); }
  if (!o.noN) M.text(c, 'N ↑', o.nx || 1000, o.ny || 420, { size: 40, weight: 800, align: 'center', color: ink });
  if (!o.noDl) dl(c, 'drawn map, not to scale', o.dlx || 1010, o.dly || 1385);
}
const P_HOOK = [[420, 1282, 'CALGARY', 'r'], [520, 1185, 'LACOMBE', 'l'], [690, 960, 'EDMONTON', 'r']];
const P_MAIN = [[200, 1180, 'CALGARY', 'r'], [300, 880, 'LACOMBE', 'r'], [420, 600, 'EDMONTON', 'r']];

function calendar(c, t, o) {   // a drawn tear-off desk calendar, pushed in to fill the width
  const x = CX, y = o.y || 900, w = 900, h = 760, day = o.day, mon = o.mon, fl = o.flip || 0;
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 50; c.shadowOffsetY = 20; c.fillStyle = PAPER; M.rr(c, x - w / 2, y - h / 2, w, h, 16); c.fill(); c.restore();
  c.fillStyle = RUST; M.rr(c, x - w / 2, y - h / 2, w, 150, 16); c.fill(); c.fillRect(x - w / 2, y - h / 2 + 100, w, 50);
  for (let k = 0; k < 7; k++) { c.fillStyle = '#2a1d10'; c.beginPath(); c.arc(x - w / 2 + 90 + k * 120, y - h / 2 + 18, 12, 0, 7); c.fill(); }
  M.text(c, mon, x, y - h / 2 + 88, { size: 64, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .08 });
  st(c, day, x, y - 150, { size: day.length > 3 ? 230 : 330, weight: 800, color: INK, shadow: false });
  if (fl > 0) { c.save(); c.globalAlpha *= 1 - fl; c.translate(x, y - h / 2 + 150); c.scale(1, Math.max(.02, 1 - fl)); c.rotate(-fl * .25); c.fillStyle = '#f3e7c8'; c.fillRect(-w / 2, 0, w, h - 150); c.restore(); }
  dl(c, 'drawn illustration', x + w / 2 - 10, y + h / 2 + 14);
}
function pocketPhone(c, x, y, p, t) {   // a generic drawn pocket phone (no brand), screen glowing, call rings
  if (p <= 0) return; c.save(); c.globalAlpha *= Math.min(1, p * 2); c.translate(x, y); const k = M.lerp(.8, 1, M.ease.outBack(Math.min(1, p))); c.scale(k, k);
  for (let i = 0; i < 3; i++) { const ph = (t * .9 + i / 3) % 1; c.strokeStyle = `rgba(242,182,50,${.6 * (1 - ph)})`; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 200 + ph * 160, 0, 7); c.stroke(); }
  c.fillStyle = '#1a1208'; M.rr(c, -125, -235, 250, 470, 38); c.fill(); c.strokeStyle = CREAM; c.lineWidth = 5; c.stroke();
  const g = c.createLinearGradient(0, -200, 0, 200); g.addColorStop(0, '#f6d27a'); g.addColorStop(1, '#c98f2a'); c.fillStyle = g; M.rr(c, -105, -205, 210, 400, 22); c.fill();
  M.text(c, 'CALLING', 0, -110, { size: 28, weight: 800, align: 'center', color: INK, tracking: .1 }); M.text(c, 'EDMONTON', 0, -62, { size: 36, weight: 800, align: 'center', color: INK });
  c.fillStyle = '#2f7d32'; c.beginPath(); c.arc(0, 110, 40, 0, 7); c.fill(); c.restore();
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

function hookArt(c, t, o = {}) {
  const th = o.thumb; bg(c, t * 3, { mono: true, ring: .09 });
  const z = th ? 1.0 : M.lerp(.9, 1.0, M.ease.outCubic(M.seg(t, 0, 3, 'linear')));
  c.save(); c.translate(CX, 1115); c.scale(z, z); c.translate(-CX, -1115);
  routeMap(c, t, { pts: P_HOOK, mono: true, noN: true, noDl: true, gy0: 930, gy1: 1920, label: 46, poleH: 26, wire: th ? .56 : .56 * M.seg(t, .15, 1.3, 'outCubic') });
  c.restore();
  dl(c, 'drawn map, not to scale', 1010, 1296);
  stamp(c, 'IT TOOK UNTIL JANUARY', 650, 1040, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 46, rot: -.08 });
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 17, 1903', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, "Phone line to Edmonton: 'by the end of next week'", th ? 9 : t, CX, 566, { t0: -.6, every: .05, size: 84, maxW: 960, color: '#f4f4f4', highlight: ['next', "week'"], accent: th ? GOLD : '#ffffff' });
  M.text(c, 'Reported on this day in 1903', CX, 878, { size: 38, weight: 700, align: 'center', color: th ? CREAM : '#e0e0e0' });
}

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const clip = (c, t, info, D, img, o) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
    const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, o.pk[0], o.pk[1], 'inOutCubic');
    const z = M.lerp(o.z0, o.z1, pk) * (1 + .02 * M.seg(t, o.pk[1], D, 'linear'));
    scanClip(c, img, { cx: CX + d[0] * 14, cy: (o.cy || 800) + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: img.width / 2, fy: M.lerp(o.fy0, o.fy1, pk), win: WIN(330, 920), rot: o.rot || .012, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 });
  };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): drawn route map, the wire draws north from CALGARY past LACOMBE and stops short of EDMONTON; stamp; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .4, 1.2, 'inOutCubic');
      const zm = M.lerp(.205, .52, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 2530, pk), fy = M.lerp(MH / 2, 470, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(520, 500), hl: [[HL.date, H_(t, .8, 1.5)]] });
      paperTag(c, M.seg(t, .3, .7, 'linear'), 440, 'DAILY EDMONTON BULLETIN · DEC 17, 1903');
      key(c, 'Thursday, Dec 17, 1903', t, 1060, { t0: .9, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c, "Daily Edmonton Bulletin, Dec 17, 1903, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 1 123 YEARS AGO TODAY · the page-2 item drops in: "The Bell Telephone linemen are stringing the wires into Lacombe for the long distance line." highlighted
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[1].sceneDur;
      clip(c, t, info, D, IMG.item, { drop: [1.0, 1.6], pk: [1.6, D * .7], z0: 1.36, z1: 1.42, cy: 830, fy0: 182, fy1: 130, hl: [[HL.wire, H_(t, 1.9, D * .9)]] });
      below(c, 1 - M.seg(t, 1.1, 1.4, 'linear'), () => pill(c, '123 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      pill(c, 'BELL LINEMEN · LACOMBE', CX, 1170, M.seg(t, D * .62, D * .62 + .35, 'linear'), { size: 50 });
      credit(c); vfx(c, info);
  } },
  // 2 BY THE END OF NEXT WEEK: the same clipping pushes down; "It is expected … by the end of next week." highlighted
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => {
      const D = sc[2].sceneDur;
      clip(c, t, info, D, IMG.item, { pk: [0, .9], z0: 1.42, z1: 1.5, cy: 830, fy0: 130, fy1: 215, hl: [[HL.wire, 1], [HL.expect, H_(t, .5, D * .85)]] });
      pill(c, 'EXPECTED: END OF NEXT WEEK', CX, 1170, M.seg(t, D * .5, D * .5 + .35, 'linear'), { size: 48 });
      credit(c); vfx(c, info);
  } },
  // 3 IT TOOK LONGER: a drawn desk calendar flips DEC 17 → … → 26, then JANUARY
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => {
      const D = sc[3].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const days = [17, 18, 19, 20, 21, 22, 23, 24, 25, 26], tf = D * .62, step = tf / days.length;
      const k = Math.min(days.length, Math.floor(t / step)), fl = (t % step) / step;
      if (k < days.length) calendar(c, t, { y: 920, mon: 'DECEMBER 1903', day: String(days[k]), flip: k < days.length - 1 ? fl : 0 });
      else calendar(c, t, { y: 920, mon: 'JANUARY 1904', day: 'JAN' });
      key(c, 'IT TOOK LONGER', t, 420, { t0: 0, size: 96, maxW: 960, every: .08, color: CREAM, highlight: ['longer'] });
      vfx(c, info);
  } },
  // 4 FIVE DAYS LATER: the Dec 22, 1903 item; "line has been completed" then "the instruments … expected daily" highlighted
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[4].sceneDur;
      clip(c, t, info, D, IMG.dec22, { drop: [0, .5], pk: [.3, D * .8], z0: 1.4, z1: 1.46, cy: 835, fy0: 120, fy1: 175, hl: [[HL.done, H_(t, .6, D * .42)], [HL.instr, H_(t, D * .5, D * .92)]], seed: 8 });
      below(c, 1 - M.seg(t, 1.3, 1.6, 'linear'), () => pill(c, '5 DAYS LATER', CX, 450, M.seg(t, .05, .35, 'linear'), { size: 60 }));
      paperTag(c, M.seg(t, .4, .8, 'linear'), 1218, 'DAILY EDMONTON BULLETIN · DEC 22, 1903');
      pill(c, 'WIRE DONE · PHONES NOT YET', CX, 450, M.seg(t, D * .55, D * .55 + .35, 'linear'), { size: 46 });
      credit(c, "Daily Edmonton Bulletin, Dec 22, 1903, p. 8 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 5 JANUARY: the Jan 11, 1904 item, highlighted; stamp REGULAR WORKING ORDER
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[5].sceneDur;
      clip(c, t, info, D, IMG.jan11, { drop: [0, .5], pk: [.3, D * .8], z0: 1.38, z1: 1.44, cy: 760, fy0: 100, fy1: 110, hl: [[HL.est, H_(t, .5, D * .8)]], seed: 11 });
      paperTag(c, M.seg(t, .3, .7, 'linear'), 1060, 'DAILY EDMONTON BULLETIN · JAN 11, 1904');
      stamp(c, 'REGULAR WORKING ORDER', CX, 1230, M.seg(t, D * .7, D * .7 + .3, 'outCubic'), { size: 50, rot: -.06 });
      credit(c, "Daily Edmonton Bulletin, Jan 11, 1904, p. 4 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 6 TODAY: the route lit end to end; a drawn pocket phone calling Edmonton
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      routeMap(c, t, { pts: P_MAIN, wire: 1, glow: M.seg(t, .1, .8, 'linear'), nx: 1000, ny: 560, noDl: true });
      pocketPhone(c, 800, 1000, M.seg(t, .3, .9, 'linear'), t);
      dl(c, 'drawn map and illustration, not to scale', 1010, 1248);
      pill(c, 'TODAY: IN YOUR POCKET', CX, 460, M.seg(t, .2, .55, 'linear'), { size: 52 });
      vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .2; routeMap(c, 0, { pts: [[260, 1760, 'CALGARY', 'r'], [420, 1590, 'LACOMBE', 'r'], [580, 1420, 'EDMONTON', 'r']], wire: 1, noN: true, noDl: true, gy0: 1380, gy1: 1900, label: 44 }); c.restore();
      M.closer(c, 'Could you wait weeks for a phone line to Edmonton? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['weeks', 'edmonton?', 'yes', 'no?'] });
      vfx(c, info);
  } },
], overlay: (c, t, info) => {
  const closing = info.index === 8;
  dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2;
    if (pp > 0 && pp < 1) { const al = Math.min(1, pp * 6, (1 - pp) * 6); M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day every day', CX, 1530, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: al }); } }
  if (!closing) M.caption(c, captionAt(t), W, H);
} }); };

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum, wire ticks and page flips are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .2, sfx: 'whoosh', gain: -16 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + .8, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.0, sfx: 'whoosh', gain: -18 }, { t: T(1) + 1.5, sfx: 'thud', gain: -13 }, { t: T(1) + sc[1].sceneDur * .62, sfx: 'pop', gain: -14 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -18 }, { t: T(2) + sc[2].sceneDur * .5, sfx: 'pop', gain: -13 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -17 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .1, sfx: 'pop', gain: -14 }, { t: T(4) + sc[4].sceneDur * .55, sfx: 'pop', gain: -14 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + sc[5].sceneDur * .7, sfx: 'stamp', gain: -10 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .4, sfx: 'ping', gain: -12 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
