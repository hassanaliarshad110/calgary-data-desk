/* Calgary Insight · CALGARY, ON THIS DAY: Dec 14, 1909 ("One station for three railways": a union depot plan reported from Calgary).
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 14, 1909 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Bulletin (5 P.M. Edition), Tue Dec 14, 1909, p. 5, "UNION DEPOT IN CALGARY." (Internet Archive / Peel's Prairie Provinces EDH_1909121401):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the page-5 item (assets/item.jpg). Highlight boxes from djvu.xml word boxes (crop coordinates).
 * Every word on screen maps to the claims table (packages/2026-12-14-HISTORY-1909-union-depot.md; audit APPROVED round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.504, 5.483, 8.314, 3.115, 4.928, 5.269, 4.761, 5.413];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen oh nine, Calgary talked of one station for three railways.", "A hundred and seventeen years ago today, an Edmonton paper printed the news.", "The Grand Trunk Pacific was willing to consider a union depot in Calgary, with Canadian Pacific and Canadian Northern.", "But only if the plan could be shown to be feasible.", "The word came to Alfred Cross, president of the Calgary Board of Trade.", "Three years later, he was one of the Big Four behind the first Calgary Stampede.", "Canadian Pacific's station of that day stood where the Calgary Tower is now.", "Did you know the Calgary Tower stands where that station was? Yes or no?"];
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


// ---------- pocket watch (small motif), envelope and rubber stamp (drawn) ----------
function clock(c, cx, cy, R, hh, mm, ss, o = {}) {
  const mono = o.mono; c.save(); c.translate(cx, cy); c.rotate(o.swing || 0);
  c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = R * .25; c.shadowOffsetY = R * .06;
  let g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, mono ? '#f2f2f2' : '#f0d898'); g.addColorStop(.5, mono ? '#7d7d7d' : '#9a742e'); g.addColorStop(1, mono ? '#dcdcdc' : '#e2c27a');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, R * 1.13, 0, 7); c.fill(); c.shadowColor = 'transparent';
  g = c.createRadialGradient(-R * .25, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, mono ? '#ffffff' : '#fbf0d2'); g.addColorStop(1, mono ? '#cfcfcf' : '#dcc592'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill();
  const ink = mono ? '#0c0c0c' : INK; c.fillStyle = ink; c.strokeStyle = ink;
  for (let i = 0; i < 60; i++) { c.save(); c.rotate(i * Math.PI / 30); c.fillRect(-R * (i % 5 ? .005 : .014), -R * .95, R * (i % 5 ? .01 : .028), R * (i % 5 ? .05 : .085)); c.restore(); }
  c.font = serif(R * .2, 700); c.textAlign = 'center'; c.textBaseline = 'middle'; ROMAN.forEach((r, i) => { const a = i * Math.PI / 6; c.fillText(r, Math.sin(a) * R * .745, -Math.cos(a) * R * .745 + R * .01); });
  const hand = (ang, len, wd) => { c.save(); c.rotate(ang); c.beginPath(); c.moveTo(-wd, R * .1); c.lineTo(-wd * 1.5, -len * .62); c.lineTo(0, -len); c.lineTo(wd * 1.5, -len * .62); c.lineTo(wd, R * .1); c.closePath(); c.fill(); c.restore(); };
  hand(((hh % 12) + mm / 60) * Math.PI / 6, R * .5, R * .034); hand((mm + ss / 60) * Math.PI / 30, R * .8, R * .024);
  c.save(); c.rotate(ss * Math.PI / 30); c.fillStyle = mono ? '#555' : RUST; c.fillRect(-R * .006, -R * .86, R * .012, R * 1.06); c.restore();
  c.beginPath(); c.arc(0, 0, R * .055, 0, 7); c.fill(); c.restore();
}
const tickSec = t => { const n = Math.floor(t), f = t - n; return n + (f < .16 ? M.ease.outBack(f / .16) : 1); };


// ---------- type helpers ----------
function key(c, s, t, y, o = {}) { const oo = Object.assign({ size: 112, maxW: 900, color: CREAM, accent: GOLD, every: .1 }, o), a = o.alpha ?? 1; if (a <= 0) return; if (a >= 1) return M.kinetic(c, s, t, o.x || CX, y, oo);
  const [b, x] = M.buffer('kin', W, H); M.kinetic(x, s, t, o.x || CX, y, oo); c.save(); c.globalAlpha *= a; c.drawImage(b, 0, 0); c.restore(); }
function pill(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); const k = M.lerp(.6, 1, M.ease.outBack(Math.min(1, p))); c.translate(x, y); c.scale(k, k); M.chip(c, s, 0, 0, Object.assign({ align: 'center', size: 52, weight: 800, bg: CREAM, color: INK, alpha: Math.min(1, p * 3) }, o)); c.restore(); }
function stamp(c, s, x, y, p, o = {}) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? -.06); const k = M.lerp(1.8, 1, Math.min(1, p)); c.scale(k, k); c.globalAlpha *= Math.min(1, p * 3);
  c.font = `800 ${o.size || 52}px "Fira Sans", sans-serif`; const w = c.measureText(s).width + 70; c.strokeStyle = GOLD; c.lineWidth = 7; M.rr(c, -w / 2, -60, w, 120, 12); c.fillStyle = 'rgba(12,7,3,.88)'; c.fill(); c.stroke();
  M.text(c, s, 0, 4, { size: o.size || 52, weight: 800, align: 'center', base: 'middle', color: GOLD, tracking: .05 }); c.restore(); }


// ================= story: Dec 14, 1909 — "UNION DEPOT IN CALGARY." =================
const SEGF = [[[0, "On this day in nineteen oh nine,"], [.45, "Calgary talked of one station for three railways."]],
  [[0, "A hundred and seventeen years ago today,"], [.55, "an Edmonton paper printed the news."]],
  [[0, "The Grand Trunk Pacific was willing to consider"], [.4, "a union depot in Calgary,"], [.62, "with Canadian Pacific and Canadian Northern."]],
  [[0, "But only if the plan could be shown to be feasible."]],
  [[0, "The word came to Alfred Cross,"], [.45, "president of the Calgary Board of Trade."]],
  [[0, "Three years later, he was one of the Big Four"], [.55, "behind the first Calgary Stampede."]],
  [[0, "Canadian Pacific's station of that day"], [.5, "stood where the Calgary Tower is now."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .25, tail: 1.8 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Bulletin, Dec 14, 1909, p. 5 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 14, 1909', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330, s = 'EDMONTON DAILY BULLETIN · DEC 14, 1909') { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -470, -36, 940, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, s, 0, 0, { size: 29, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .04 }); c.restore(); }
const dl = (c, s, x, y) => M.text(c, s, x, y, { size: 22, weight: 600, align: 'right', color: '#cfc3a5' });

// ---------- scan images and highlight boxes (crop pixel coordinates; word boxes in evidence/item_words.json, mast_words.json) ----------
const IMG = {};
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); };
const IW = 568, IH = 585, MW = 2750, MH = 460;
const HL = { head: [[40, 8, 525, 70]],
  gtp: [[280, 168, 556, 200], [4, 198, 556, 228], [4, 229, 558, 259], [4, 256, 558, 288], [4, 287, 558, 320], [4, 314, 75, 341]],
  feas: [[85, 316, 558, 347], [4, 345, 292, 375]],
  cross: [[350, 350, 558, 376], [4, 376, 558, 409], [4, 404, 92, 430]],
  date: [[780, 370, 1725, 446]] };

// ---------- drawn objects (generic illustrations) ----------
// three tracks converging on one depot; p = 0..1 draw-on progress; engines slide along each track
const TRK = [[[-80, 1220], [180, 1160], [380, 1110], [CX - 60, 1070]], [[CX + 10, 1290], [CX - 10, 1220], [CX - 5, 1150], [CX, 1080]], [[1160, 1210], [900, 1150], [700, 1105], [CX + 60, 1070]]];
const bez = (P, u) => { const v = 1 - u; return [0, 1].map(k => v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k]); };
function tracks(c, p, mono) { const ink = mono ? '#e8e8e8' : CREAM;
  TRK.forEach((P, i) => { const pp = M.seg(p, i * .12, .55 + i * .12, 'outCubic'); if (pp <= 0) return; const N = 40, m = Math.ceil(N * pp);
    for (let k = 0; k <= m; k++) { const u = k / N, [x, y] = bez(P, u), [x2, y2] = bez(P, Math.min(1, u + .01)), a = Math.atan2(y2 - y, x2 - x), w = M.lerp(34, 14, u);   // ties
      c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2); c.fillStyle = mono ? 'rgba(200,200,200,.55)' : 'rgba(150,110,60,.7)'; c.fillRect(-w, -3, w * 2, 6); c.restore(); }
    for (const s of [-1, 1]) { c.beginPath(); for (let k = 0; k <= m; k++) { const u = k / N, [x, y] = bez(P, u), [x2, y2] = bez(P, Math.min(1, u + .01)), a = Math.atan2(y2 - y, x2 - x), o = M.lerp(22, 9, u) * s;
        const X = x + Math.cos(a + Math.PI / 2) * o, Y = y + Math.sin(a + Math.PI / 2) * o; k ? c.lineTo(X, Y) : c.moveTo(X, Y); }
      c.strokeStyle = ink; c.lineWidth = 4; c.stroke(); } }); }
function engine(c, x, y, k, flip, mono) { c.save(); c.translate(x, y); c.scale(flip ? -k : k, k); const f = mono ? '#f0f0f0' : CREAM;
  c.fillStyle = f; c.fillRect(-60, -46, 70, 34); c.fillRect(10, -70, 38, 58); c.fillRect(-52, -70, 14, 26); c.fillRect(-66, -14, 120, 8);
  c.fillStyle = mono ? '#111' : INK; for (const wx of [-44, -16, 28]) { c.beginPath(); c.arc(wx, -2, 12, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(240,240,240,.35)'; c.beginPath(); c.arc(-45, -86, 12, 0, 7); c.arc(-30, -102, 16, 0, 7); c.fill(); c.restore(); }
function depot(c, x, base, k, o = {}) { const mono = o.mono, f = mono ? '#dcdcdc' : '#c9a46a', d = mono ? '#5a5a5a' : '#6b4a26'; c.save(); c.translate(x, base); c.scale(k, k); c.globalAlpha *= o.alpha ?? 1;
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 20; c.fillStyle = f; c.fillRect(-170, -120, 340, 120); c.shadowColor = 'transparent';
  c.fillStyle = d; c.beginPath(); c.moveTo(-200, -118); c.lineTo(0, -210); c.lineTo(200, -118); c.closePath(); c.fill();
  c.fillStyle = mono ? '#2a2a2a' : INK; c.fillRect(-26, -78, 52, 78); for (const wx of [-130, -80, 58, 108]) c.fillRect(wx, -86, 26, 40);
  c.fillStyle = mono ? '#f4f4f4' : CREAM; c.fillRect(-14, -250, 28, 60); c.restore(); }
function hookArt(c, t, o = {}) {
  const th = o.thumb, p = th ? 1 : M.seg(t, -.7, 1.2, 'linear'); bg(c, t * 3, { mono: true, ring: .09 });
  tracks(c, p, true);
  TRK.forEach((P, i) => { const u = th ? .62 : M.lerp(.2, .66, M.ease.outCubic(M.seg(t, i * .1, 2.2 + i * .1, 'linear'))); const [x, y] = bez(P, u); engine(c, x, y - 8, M.lerp(1.1, .6, u), i === 2, true); });
  depot(c, CX, 1115, 1.0, { mono: true });
  stamp(c, 'UNION DEPOT?', CX + 250, 935, th ? 1 : M.seg(t, 1.6, 1.85, 'outCubic'), { size: 58, rot: -.1 });
  dl(c, 'drawn illustration', 1010, 1240);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 14, 1909', CX, 368, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 540, 480, 4);
  M.kinetic(c, 'One station for three railways', th ? 9 : t, CX, 572, { t0: -.6, every: .05, size: 100, maxW: 960, color: '#f4f4f4', highlight: ['one', 'three'], accent: th ? GOLD : '#ffffff' });
  M.text(c, 'a union depot plan, reported from Calgary', CX, 800, { size: 36, weight: 700, align: 'center', color: th ? CREAM : '#d8d8d8' });
}
function bunting(c, y, p, t) { const n = 11; for (let i = 0; i < n; i++) { const a = M.seg(p, i * .05, i * .05 + .3, 'outBack'); if (a <= 0) continue; const x = 40 + i * 100, sw = Math.sin(t * 2 + i) * .08;
  c.save(); c.translate(x + 50, y + 14 * Math.sin(i / (n - 1) * Math.PI)); c.rotate(sw); c.scale(1, a); c.fillStyle = [GOLD, RUST, CREAM][i % 3]; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(0, 80); c.closePath(); c.fill(); c.restore(); }
  c.strokeStyle = CREAM; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 20; i++) { const x = 40 + i * 50, yy = y + 14 * Math.sin(i / 20 * Math.PI); i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.globalAlpha = Math.min(1, p * 3); c.stroke(); c.globalAlpha = 1; }
function tower(c, x, base, h, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; const f = '#e9dcc0';
  c.fillStyle = f; c.beginPath(); c.moveTo(x - 46, base); c.lineTo(x - 26, base - h * .78); c.lineTo(x + 26, base - h * .78); c.lineTo(x + 46, base); c.closePath(); c.fill();   // tapered shaft
  c.fillStyle = 'rgba(60,40,20,.35)'; c.fillRect(x - 4, base - h * .78, 8, h * .78);
  const py = base - h * .78; c.fillStyle = f; c.beginPath(); c.moveTo(x - 60, py); c.lineTo(x - 82, py - 46); c.lineTo(x + 82, py - 46); c.lineTo(x + 60, py); c.closePath(); c.fill();   // pod
  c.fillStyle = GOLD; c.fillRect(x - 82, py - 66, 164, 20); c.fillStyle = f; c.fillRect(x - 70, py - 92, 140, 26);
  c.fillRect(x - 5, py - 92 - h * .14, 10, h * .14); c.restore(); }   // spire
function railsFlat(c, y, a) { c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(150,110,60,.7)'; for (let x = 0; x < W; x += 34) c.fillRect(x, y - 16, 10, 32); c.fillStyle = CREAM; c.fillRect(0, y - 12, W, 4); c.fillRect(0, y + 8, W, 4); c.restore(); }
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }
const WIN = (y, h) => [0, y, W, h];

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .5 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 2.0, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  // one clipping scene reading a passage: push to (fy), highlight list hl
  const clip = (c, t, info, D, o) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
    const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, o.pk[0], o.pk[1], 'inOutCubic');
    const z = M.lerp(o.z0, o.z1, pk) * (1 + .02 * M.seg(t, o.pk[1], D, 'linear'));
    scanClip(c, IMG.item, { cx: CX + d[0] * 14, cy: (o.cy || 760) + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: M.lerp(o.fx0 ?? IW / 2, o.fx1 ?? IW / 2, pk), fy: M.lerp(o.fy0, o.fy1, pk), win: WIN(330, 900), rot: o.rot || .012, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 });
  };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .5 }, scenes: [
  // 0a HOOK (black and white): three tracks converge on one drawn depot, engines slide in; UNION DEPOT? stamp; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops in, push to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .4, 1.3, 'inOutCubic');
      const zm = M.lerp(.42, 1.02, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 1252, pk), fy = M.lerp(MH / 2, 408, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: WIN(520, 500), hl: [[HL.date, H_(t, .9, 1.7)]] });
      paperTag(c, M.seg(t, .3, .7, 'linear'), 440);
      key(c, 'Tuesday, Dec 14, 1909', t, 1060, { t0: 1.0, size: 64, maxW: 960, every: .06, color: CREAM });
      credit(c, "Edmonton Daily Bulletin, Dec 14, 1909, p. 1 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 1 117 YEARS AGO TODAY · the page-5 item: "UNION DEPOT IN CALGARY."
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[1].sceneDur;
      clip(c, t, info, D, { drop: [1.2, 1.8], pk: [2.0, 3.0], z0: 1.8, z1: 2.0, fy0: IH / 2, fy1: 150, hl: [[HL.head, H_(t, 2.2, 3.0)]] });
      below(c, 1 - M.seg(t, 1.3, 1.6, 'linear'), () => pill(c, '117 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      pill(c, 'PAGE 5 · DATELINE "CALGARY, DEC. 14"', CX, 1196, M.seg(t, 2.4, 2.8, 'linear'), { size: 34 });
      credit(c); vfx(c, info);
  } },
  // 2 THE OFFER: the G.T.P. sentence highlighted, three railway chips
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[2].sceneDur;
      clip(c, t, info, D, { cy: 640, pk: [0, 1.0], z0: 2.0, z1: 1.95, fy0: 150, fy1: 250, hl: [[HL.gtp, H_(t, .4, D * .7)]] });
      const names = ['GRAND TRUNK PACIFIC', 'CANADIAN PACIFIC', 'CANADIAN NORTHERN'];
      const pa = M.seg(t, D * .3, D * .3 + .3, 'linear'); if (pa > 0) { c.save(); c.globalAlpha = pa; c.fillStyle = 'rgba(12,7,3,.86)'; M.rr(c, 120, 1000, W - 240, 250, 18); c.fill(); c.restore(); }
      names.forEach((s, i) => pill(c, s, CX, 1048 + i * 76, M.seg(t, D * .3 + i * D * .17, D * .3 + i * D * .17 + .35, 'linear'), { size: 42 }));
      credit(c); vfx(c, info);
  } },
  // 3 THE CATCH: "providing it can be shown that the plan is feasible." + stamp
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[3].sceneDur;
      clip(c, t, info, D, { cy: 700, pk: [0, .8], z0: 1.95, z1: 1.95, fy0: 250, fy1: 345, hl: [[HL.feas, H_(t, .3, D - .5)]] });
      stamp(c, 'ONLY IF FEASIBLE', CX, 1140, M.seg(t, D - .9, D - .6, 'outCubic'), { size: 56, rot: -.05 });
      credit(c); vfx(c, info);
  } },
  // 4 WHO HEARD IT: "A. E. Cross, president of the Calgary Board of Trade,"
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const D = sc[4].sceneDur;
      clip(c, t, info, D, { cy: 700, pk: [0, .9], z0: 1.95, z1: 1.95, fy0: 345, fy1: 392, hl: [[HL.cross, H_(t, .4, D * .75)]] });
      pill(c, 'A. E. CROSS · BOARD OF TRADE PRESIDENT', CX, 1150, M.seg(t, D * .45, D * .45 + .35, 'linear'), { size: 38 });
      credit(c); vfx(c, info);
  } },
  // 5 BIG FOUR: 1912, the first Calgary Stampede; drawn bunting
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      bunting(c, 360, M.seg(t, 0, 1.2, 'linear'), info.t);
      const f = M.seg(t, .2, .9, 'inOutCubic'); st(c, f < .5 ? '1909' : '1912', CX, 560 + Math.abs(Math.sin(f * Math.PI)) * 30, { size: 220, color: f < .5 ? CREAM : GOLD, alpha: 1 - .7 * Math.sin(f * Math.PI) });
      pill(c, 'FIRST CALGARY STAMPEDE', CX, 900, M.seg(t, 1.1, 1.5, 'linear'), { size: 56 });
      M.text(c, 'A. E. Cross: one of the Big Four', CX, 1000, { size: 46, weight: 800, align: 'center', color: CREAM, alpha: M.seg(t, 1.8, 2.2, 'linear') });
      dl(c, 'drawn illustration', 1010, 1236);
      credit(c, 'Sources: The Canadian Encyclopedia; Wikipedia (A. E. Cross; The Big Four)'); vfx(c, info);
  } },
  // 6 TODAY: the drawn station sinks away, the drawn Calgary Tower rises in its place
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur, d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      railsFlat(c, 1250, 1);
      const s = M.seg(t, .2, D * .45, 'inOutCubic'), r = M.seg(t, D * .4, D * .85, 'outCubic');
      depot(c, CX, 1236 + s * 40, .9, { alpha: 1 - s });
      pill(c, 'CPR STATION · 1908-1965', CX, 860, M.seg(t, .1, .4, 'linear') * (1 - M.seg(t, D * .4, D * .5, 'linear')), { size: 46 });
      tower(c, CX, 1236, 700 * r, Math.min(1, r * 3));
      pill(c, 'TODAY: THE CALGARY TOWER', CX, 360, M.seg(t, D * .55, D * .7, 'linear'), { size: 54 });
      dl(c, 'drawn illustration', 1010, 1290);
      credit(c, 'Sources: Wikipedia (Calgary station; Calgary Tower)'); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .35; tower(c, CX + 380, 1800, 520, 1); railsFlat(c, 1810, 1); c.restore();
      M.closer(c, 'Did you know the Calgary Tower stands where that station was? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['tower', 'station', 'yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); music-box bed, crackle, projector hum and rail clacks are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: .25, sfx: 'whoosh', gain: -16 }, { t: 1.6, sfx: 'stamp', gain: -9 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + .9, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.2, sfx: 'whoosh', gain: -18 }, { t: T(1) + 1.7, sfx: 'thud', gain: -13 }, { t: T(1) + 2.2, sfx: 'pop', gain: -14 },
  { t: T(2) - .2, sfx: 'whoosh', gain: -17 }, ...[0, 1, 2].map(i => ({ t: T(2) + DUR[2] * (.3 + i * .17), sfx: 'pop', gain: -13 })),
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + DUR[3] - .9, sfx: 'stamp', gain: -10 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + DUR[4] * .45, sfx: 'pop', gain: -13 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .55, sfx: 'tick', gain: -10 }, { t: T(5) + 1.1, sfx: 'ping', gain: -13 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + DUR[6] * .45, sfx: 'whoosh', gain: -15 }, { t: T(6) + DUR[6] * .75, sfx: 'ping', gain: -12 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
