/* Calgary Insight · CALGARY, ON THIS DAY: Dec 26, 1907 (the paper reported: Arthur Burn again won Calgary's Christmas road race; Mickleburg half a second behind; 16 started; six miles; McKay, a Western Canada College boy, third money).
 * Series look (sepia film, the real scan as torn clippings with printed words highlighted as read); drawn winter road with stylised runners (no real people); today's map (OSM + City of Calgary) with Western Canada High School.
 * Scan: Edmonton Daily Bulletin, Thu Dec 26, 1907, p. 9 (assets/item.jpg) and p. 1 nameplate/date line (assets/date.jpg); IA EDH_1907122601, Peel's Prairie Provinces.
 * Every word on screen maps to the claims table (packages/2026-12-26-HISTORY-1907-christmas-road-race.md).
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
const DUR = [6.61, 5.43, 4.316, 5.325, 3.115, 5.877, 7.464, 3.407];   // measured line lengths (durs.json, after trim_silence.py)
const LINES = ["On this day in nineteen oh seven, Calgary's Christmas road race made the news: won by half a second.",
  "A hundred and nineteen years ago today, the paper said Arthur Burn had won it again.",
  "Sixteen runners started, on a course of almost ten kilometres.",
  "Only one man gave Burn a race. Mickleburg finished half a second behind.",
  "Both men sprinted the last ninety metres or so.",
  "Third place, and third prize money, went to a Western Canada College boy named McKay.",
  "That college stood on Seventeenth Avenue. Today, Western Canada High School is on that land, and keeps its name.",
  "Would you race on Christmas Day? Yes or no?"];
const SEG = [[[0, "On this day in nineteen oh seven,"], [2.12, "Calgary's Christmas road race made the news:"], [5.17, "won by half a second."]],   // caption times from the measured pauses
  [[0, "A hundred and nineteen years ago today,"], [2.56, "the paper said Arthur Burn had won it again."]],
  [[0, "Sixteen runners started,"], [1.89, "on a course of almost ten kilometres."]],
  [[0, "Only one man gave Burn a race."], [2.58, "Mickleburg finished half a second behind."]],
  [[0, "Both men sprinted the last ninety metres or so."]],
  [[0, "Third place, and third prize money,"], [2.52, "went to a Western Canada College boy named McKay."]],
  [[0, "That college stood on Seventeenth Avenue."], [2.69, "Today, Western Canada High School is on that land,"], [6.28, "and keeps its name."]], [[0, ""]]];
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .12, tail: 1.2 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb), NS = 8;
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0 || i >= NS - 1) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const ARCH = "Peel's Prairie Provinces, U of A / Internet Archive";
const CREDIT = 'Edmonton Daily Bulletin, Dec 26, 1907, p. 9 · ' + ARCH, CREDIT1 = 'Edmonton Daily Bulletin, Dec 26, 1907, p. 1 · ' + ARCH;

function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 26, 1907', CX, 226, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
const dl = (c, s, x, y) => { c.save(); c.font = '600 24px "Fira Sans"'; const w = c.measureText(s).width; c.fillStyle = 'rgba(12,7,3,.72)'; M.rr(c, x - 10, y - 6, w + 20, 38, 8); c.fill(); M.text(c, s, x, y, { size: 24, weight: 600, align: 'left', color: CREAM, shadow: false }); c.restore(); };
const note = (c, s, y, a = 1, o = {}) => M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 34, weight: 700, bg: '#140b04', bgAlpha: .86, color: CREAM, alpha: a }, o));

// ---------- scans: assets/item.jpg 590x397 (p. 9 "BURN WON AT CALGARY."), assets/date.jpg 4350x435 (p. 1 nameplate + date line) ----------
const IMG = {};
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800].map(w => document.fonts.load(`${w} 40px "Fira Sans"`))).catch(() => 0);
  for (const [k, f] of [['item', 'assets/item.jpg'], ['date', 'assets/date.jpg']]) IMG[k] = await M.loadImage(f); };
// item.jpg rows: head 19-38 "BURN WON AT CALGARY." · 1 "Calgary, Dec. 26.—Arthur Burn again" 76-95 · 2 "won the Christmas road race, doing the" 106-126 · 3 "six miles in 35 . 2 1-2. A field of 16" 135-154
// 4 "started, but only one man gave Burn a" 164-184 · 5 "race and the finish was very exciting, as" 195-213 · 6 "Mickleburg, the second man finished" 222-243 · 7 "just 1-2 second behind Burn, both men" 253-272
// 8 "making a great sprint for the last hun-" 283-302 · 9 "dred yards. McKay, a western Canada" 313-330 · 10 "College boy made a great run, doing it" 342-361 · 11 "in 36.40 and taking third money." 371-390
const L = (y0, y1, x0 = 8, x1 = 585) => [x0, y0 - 3, x1, y1 + 3];
const HL = { date: [[1540, 388, 2585, 433]], head: [L(19, 38, 75, 520)], burn: [L(76, 95), L(106, 126, 8, 450)],
  miles: [L(135, 154, 8, 150)], field: [L(135, 154, 352, 585), L(164, 184, 8, 100)],
  race: [L(164, 184, 100, 585), L(195, 213, 8, 75)], mick: [L(222, 243), L(253, 272, 8, 395)],
  sprint: [L(253, 272, 395, 585), L(283, 302), L(313, 330, 8, 135)],
  mckay: [L(313, 330, 140, 585), L(342, 361, 8, 160)], money: [L(371, 390, 200, 500)] };

// ---------- drawn world: a winter prairie road at the edge of a small town, side view; stylised runners (no real people) ----------
const GY = 1110;   // horizon
function runner(c, x, y, s, q, T, o = {}) {   // side view, running to the right; q = stride phase
  const bob = -8 * Math.abs(Math.sin(q)), Lg = 86, A = 62; c.save(); c.translate(x, y + bob * s); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
  const hip = [0, -168], sh = [18, -262], head = [30, -300], body = o.shirt || T(236, 228, 210), dark = T(34, 24, 16);
  const leg = (ph, col) => { const th = .62 * Math.sin(ph), bend = .15 + 1.25 * Math.max(0, Math.sin(ph + 1.9)), k = [hip[0] + Lg * Math.sin(th), hip[1] + Lg * Math.cos(th)], sa = th - bend, f = [k[0] + Lg * Math.sin(sa), k[1] + Lg * Math.cos(sa)];
    c.strokeStyle = col; c.lineWidth = 24; c.beginPath(); c.moveTo(hip[0], hip[1]); c.lineTo(k[0], k[1]); c.lineTo(f[0], f[1]); c.stroke(); c.lineWidth = 20; c.beginPath(); c.moveTo(f[0] - 2, f[1]); c.lineTo(f[0] + 22, f[1] + 2); c.stroke(); };
  const arm = (ph, col) => { const ua = -.75 * Math.sin(ph), e = [sh[0] + A * Math.sin(ua), sh[1] + A * Math.cos(ua)], fa = ua + 1.5, hnd = [e[0] + 54 * Math.sin(fa), e[1] - 54 * Math.cos(fa) * -1];
    c.strokeStyle = col; c.lineWidth = 18; c.beginPath(); c.moveTo(sh[0], sh[1]); c.lineTo(e[0], e[1]); c.lineTo(e[0] + 52 * Math.sin(ua + 1.7), e[1] + 52 * Math.cos(ua + 1.7)); c.stroke(); };
  leg(q + Math.PI, T(60, 44, 30)); arm(q, T(60, 44, 30));
  c.strokeStyle = body; c.lineWidth = 46; c.beginPath(); c.moveTo(hip[0], hip[1] + 6); c.lineTo(sh[0], sh[1]); c.stroke();   // singlet
  c.strokeStyle = dark; c.lineWidth = 46; c.beginPath(); c.moveTo(hip[0] - 1, hip[1] + 30); c.lineTo(hip[0], hip[1] + 4); c.stroke();   // knee-length shorts (top)
  leg(q, dark); c.fillStyle = T(198, 170, 140); c.beginPath(); c.arc(head[0], head[1], 25, 0, 7); c.fill();   // head (no face)
  c.fillStyle = dark; c.beginPath(); c.arc(head[0] - 2, head[1] - 6, 26, Math.PI * 1.02, Math.PI * 2.02); c.fill(); c.fillRect(head[0], head[1] - 12, 34, 8);   // cap
  arm(q + Math.PI, dark);
  if (o.bib) { c.fillStyle = T(250, 246, 232); c.fillRect(6, -238, 30, 26); M.text(c, o.bib, 21, -225, { size: 20, weight: 800, align: 'center', base: 'middle', color: T(30, 20, 10), shadow: false }); }
  c.restore(); }
function road(c, t, o = {}) {   // o.cam: scroll in px; o.mono; o.tape: {x, cut}; o.runners: [{x, y, s, q, shirt, bib}]
  const m = !!o.mono, T = (r, g, b, a) => tone(m, r, g, b, a), cam = o.cam || 0;
  const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, T(88, 82, 86)); g.addColorStop(.6, T(176, 160, 150)); g.addColorStop(1, T(222, 206, 184)); c.fillStyle = g; c.fillRect(-60, -60, W + 120, GY + 80);
  // distant town (generic low frame buildings and a spire), slow parallax
  c.fillStyle = T(120, 108, 100); const r1 = M.rng(19); let x = -((cam * .08) % 1400) - 200; for (let k = 0; k < 60 && x < W + 200; k++) { const w = 40 + r1() * 70, hh = 24 + r1() * 60; c.fillRect(x, GY - hh, w, hh + 4); c.beginPath(); c.moveTo(x - 4, GY - hh); c.lineTo(x + w / 2, GY - hh - 22); c.lineTo(x + w + 4, GY - hh); c.fill(); if (k % 9 === 4) { c.fillRect(x + w / 2 - 9, GY - hh - 90, 18, 70); c.beginPath(); c.moveTo(x + w / 2 - 14, GY - hh - 90); c.lineTo(x + w / 2, GY - hh - 140); c.lineTo(x + w / 2 + 14, GY - hh - 90); c.fill(); } x += w + 10 + r1() * 40; }
  // snowy field
  const fg = c.createLinearGradient(0, GY, 0, H); fg.addColorStop(0, T(226, 218, 204)); fg.addColorStop(1, T(196, 186, 170)); c.fillStyle = fg; c.fillRect(-60, GY - 2, W + 120, H - GY + 80);
  // bare trees mid-distance
  c.strokeStyle = T(86, 72, 62); const r2 = M.rng(31); for (let k = -1; k < 9; k++) { const tx = ((k * 190 + r2() * 80 - cam * .3) % 1900 + 1900) % 1900 - 300, ty = GY + 40 + r2() * 30, hh = 120 + r2() * 90; c.lineWidth = 7; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx, ty - hh); c.stroke(); c.lineWidth = 3; for (let b = 0; b < 6; b++) { const by = ty - hh * (.35 + b * .11), d = (b % 2 ? 1 : -1) * (30 + r2() * 30); c.beginPath(); c.moveTo(tx, by); c.lineTo(tx + d, by - 30 - r2() * 20); c.stroke(); } }
  // the road (packed snow and dirt) and its ruts
  c.fillStyle = T(170, 150, 126); c.fillRect(-60, 1330, W + 120, 230); c.fillStyle = T(140, 122, 100, .6); c.fillRect(-60, 1390, W + 120, 10); c.fillRect(-60, 1480, W + 120, 10);
  c.fillStyle = T(240, 234, 222); c.fillRect(-60, 1320, W + 120, 14);
  // fence posts along the far edge of the road (full parallax)
  c.fillStyle = T(92, 70, 52); for (let k = -1; k < 12; k++) { const px = ((k * 150 - cam) % 1650 + 1650) % 1650 - 200; c.fillRect(px, 1218, 16, 110); } c.fillRect(-60, 1240, W + 120, 6); c.fillRect(-60, 1282, W + 120, 6);
  // finish tape
  if (o.tape) { const { x: fx, cut = 0 } = o.tape; c.fillStyle = T(80, 56, 36); c.fillRect(fx - 8, 1180, 16, 330); c.fillRect(fx + 50, 1060, 16, 330);
    c.strokeStyle = T(196, 46, 32); c.lineWidth = 7; c.beginPath(); if (cut <= 0) { c.moveTo(fx, 1270); c.lineTo(fx + 58, 1150); } else { const sw = Math.sin(t * 7) * 8 * (1 - Math.min(1, cut)); c.moveTo(fx, 1270); c.quadraticCurveTo(fx - 30, 1330 + sw, fx - 10 - 40 * Math.min(1, cut), 1390); c.moveTo(fx + 58, 1150); c.quadraticCurveTo(fx + 90, 1230 - sw, fx + 70 + 30 * Math.min(1, cut), 1300); } c.stroke(); }
  for (const R of (o.runners || [])) runner(c, R.x, R.y, R.s, R.q, T, R);
  // foreground snowbank
  c.fillStyle = T(248, 244, 236); c.beginPath(); c.moveTo(-60, 1620); for (let xx = -60; xx <= W + 60; xx += 30) c.lineTo(xx, 1600 - 18 * Math.sin((xx + cam * 1.4) / 120) - 8 * Math.sin((xx + cam * 1.4) / 37)); c.lineTo(W + 60, H + 60); c.lineTo(-60, H + 60); c.fill();
  // falling snow
  const r3 = M.rng(7); c.fillStyle = T(255, 255, 255, .8); for (let k = 0; k < 90; k++) { const sx = ((r3() * W + t * 30 * (r3() - .3) - cam * .5 * r3()) % W + W) % W, sy = ((r3() * H + t * (60 + r3() * 90)) % H), sz = 2 + r3() * 5; c.beginPath(); c.arc(sx, sy, sz, 0, 7); c.fill(); } }
const pair = (t, gapX = 140, o = {}) => [{ x: (o.x || 560) - gapX, y: o.y || 1470, s: o.s || 1.05, q: t * 11 + 1.3, shirt: tone(!!o.mono, 120, 100, 82), bib: o.bib ? '2' : 0 }, { x: o.x || 560, y: (o.y || 1470) + 14, s: (o.s || 1.05) * 1.02, q: t * 11.4, bib: o.bib ? '1' : 0 }];
const field = (t, n = 16, mono = false) => { const out = [], r = M.rng(1907); for (let k = 0; k < n; k++) { const row = k % 3; out.push({ x: 120 + k * 52 + r() * 30 + Math.sin(t * 1.3 + k) * 10, y: 1360 + row * 70, s: .48 + row * .08, q: t * (10 + r() * 2) + r() * 6, shirt: tone(mono, 140 + r() * 100, 120 + r() * 90, 100 + r() * 80) }); } return out.sort((a, b) => a.y - b.y); };

// today's Calgary from above (OSM + City of Calgary), a slow descent onto 17 Avenue SW and Western Canada High School (Wikipedia coordinates)
const WCHS = M.geo.xy(51.03736, -114.077302);
function todayMap(c, t, o = {}) {
  const cols = { land: '#3a3227', park: '#55653d', water: '#3f6f98', building: '#6a5d4b', road: '#8a7a62', motorway: '#c79a4a', community: '#f1e2bd' };
  const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 60000 } });
  M.geo.addBase(w, { buildings: true, communities: true, lineAlpha: .14, colors: cols });
  M.pin(w, WCHS, o.label ? 'Western Canada High School' : '', { p: o.pin, size: 40 }); if ((o.pin || 0) > .6) M.ping(w, WCHS, t, { r: 140 });
  const cam = M.moves.dive(WCHS, o.p, { h0: 20000, h1: 2600, back0: 1, back1: 2600 }); cam.fov = 55;
  w.render(c, M.camera(cam, W, H));
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(240,214,160,.45)'; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- hook ----------
function hookArt(c, t, o = {}) { const mono = !o.sepia, T = o.thumb ? 1.6 : t, fx = 1180 - 560 * M.seg(T, 0, 1.25, 'linear');
  const z = o.thumb ? 1.03 : 1 + .03 * t; c.save(); c.translate(CX, 1450); c.scale(z, z); c.translate(-CX, -1450);
  road(c, t, { mono, cam: T * 520, tape: { x: fx, cut: M.seg(T, 1.25, 1.8, 'outCubic') }, runners: pair(o.thumb ? .37 : t, 170, { mono, s: 1.3, y: 1530, x: 600 }) }); c.restore(); }
function hookText(c, t, o = {}) { const T = o.thumb ? 9 : t, g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.45, 'rgba(0,0,0,.62)'); g.addColorStop(.85, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1080);
  st(c, 'ON THIS DAY IN CALGARY', CX, 300, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 26, 1907', CX, 368, { size: 138, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 532, 480, 4);
  M.chip(c, 'THE PAPER REPORTED:', CX, 566, { align: 'center', size: 40, weight: 800, bg: '#a3241a', color: '#fff' });
  M.kinetic(c, "Calgary's Christmas", T, CX, 640, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'road race, won by', T, CX, 730, { t0: -.9, every: .05, size: 76, maxW: 1040, color: '#f4f4f4' });
  M.kinetic(c, 'half a second.', T, CX, 824, { t0: -.9, every: .05, size: 86, maxW: 1040, color: GOLD });
  stamp(c, '½ SECOND!', CX + 210, 1000, M.seg(T, 1.45, 1.67, 'inCubic'), { size: 70, rot: -.06, ink: '#a3241a', bg: 'rgba(250,244,230,.96)' }); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .3 }, scenes: [{ dur: 1, draw: c => { hookArt(c, 0, { thumb: true }); hookText(c, 0, { thumb: true }); dateChip(c, 1, true); dl(c, 'drawn illustration', 60, 1700); c.fillStyle = 'rgba(0,0,0,.6)'; M.rr(c, CX - 215, 1776, 430, 96, 22); c.fill(); c.drawImage(window.LOGO, CX - 190, 1792, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1824, { size: 42, base: 'middle', color: '#fff' }); } }] });
  const desk = (c, info) => { const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 }); return d; };
  const clip = (c, t, d, D, o) => { const nb = o.drop ? M.seg(t, o.drop[0], o.drop[1], 'outBack') : 1, pk = M.seg(t, 0, D, 'inOutSine'), [sx, sy, sw, sh] = o.src;
    scanClip(c, IMG[o.img || 'item'], { src: o.src, cx: (o.cx || 540) + d[0] * 5, cy: o.cy + (1 - nb) * 800 + d[1] * 6, zoom: M.lerp(o.z0, o.z1, pk), fx: sx + sw / 2, fy: sy + sh / 2, rot: o.rot ?? .006, alpha: Math.min(1, nb * 2), hl: o.hl, seed: o.seed || 5 }); };
  const topShade = (c, h = 900, a = .8) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(16,9,3,${a})`); g.addColorStop(1, 'rgba(16,9,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
  const sepia = c => { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(236,200,140,.55)'; c.fillRect(0, 0, W, H); c.restore(); };
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .08, vignette: .3 }, scenes: [
  // 0a HOOK
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); hookText(c, t); dl(c, 'drawn illustration', 60, 1790); vfx(c, info); } },
  // 0b THE PAPER: p. 1 nameplate and date line
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[0].sceneDur - HOOK;
      clip(c, t, d, D, { img: 'date', src: [0, 0, 4350, 360], cy: 700, z0: .245, z1: .252, rot: -.01, drop: [0, .35], seed: 3 });
      clip(c, t, d, D, { img: 'date', src: [1480, 362, 1170, 76], cy: 930, z0: .9, z1: .93, rot: .008, drop: [.25, .6], seed: 9, hl: [[HL.date, H_(t, .7, Math.max(1.2, D * .75))]] });
      pill(c, 'PAGE 1 · DEC 26, 1907', CX, 420, M.seg(t, .1, .4, 'linear'), { size: 52 }); credit(c, CREDIT1); vfx(c, info); } },
  // 1 119 YEARS AGO TODAY: the headline and "Arthur Burn again won the Christmas road race"
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const d = desk(c, info), D = sc[1].sceneDur, sp = sc[1].speech;
      clip(c, t, d, D, { img: 'date', src: [1480, 362, 1170, 76], cy: 560, z0: .9, z1: .92, rot: -.008, seed: 4, hl: [[HL.date, 1]] });
      clip(c, t, d, D, { src: [0, 0, 590, 132], cy: 900, z0: 1.74, z1: 1.8, rot: .008, drop: [.15, .55], seed: 21, hl: [[HL.head, H_(t, .5, sp * .4)], [HL.burn, H_(t, sp * .5, sp * .95)]] });
      pill(c, '119 YEARS AGO TODAY', CX, 330, M.seg(t, .05, .35, 'linear'), { size: 62 });
      note(c, 'Edmonton Daily Bulletin · p. 9 · Dec 26, 1907', 1150, M.seg(t, sp * .3, sp * .45, 'linear'));
      credit(c); vfx(c, info); } },
  // 2 SIXTEEN RUNNERS: a field of 16, six miles (≈10 km)
  { dur: sc[2].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => { const D = sc[2].sceneDur, sp = sc[2].speech, d = drift(info.t, 1);
      road(c, t + 3, { cam: t * 160, runners: field(t) }); sepia(c); topShade(c, 1120, .86);
      const p = M.seg(t, .1, sp * .4, 'outCubic'); if (p > 0) { M.counter(c, 16, p, CX - 170, 300, { size: 160, color: '#fff', slam: true, accent: GOLD }); M.text(c, 'RUNNERS', CX - 170, 470, { size: 58, weight: 800, align: 'center', color: GOLD, alpha: cl(p * 3) }); }
      pill(c, '≈10 KM', CX + 230, 400, M.seg(t, sp * .5, sp * .65, 'linear'), { size: 76, bg: GOLD });
      clip(c, t, d, D, { src: [0, 128, 590, 62], cy: 680, z0: 1.72, z1: 1.76, rot: .006, drop: [.05, .45], seed: 13, hl: [[HL.field, H_(t, .3, sp * .45)], [HL.miles, H_(t, sp * .5, sp * .75)]] });
      note(c, '“six miles” as printed · converted: 1 mile = 1.609 km', 860, M.seg(t, sp * .6, sp * .75, 'linear'), { size: 28 });
      dl(c, 'drawn illustration', 60, 1700); credit(c); vfx(c, info); } },
  // 3 HALF A SECOND: only one man gave Burn a race; Mickleburg 1-2 second behind
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t, info) => { const D = sc[3].sceneDur, sp = sc[3].speech, d = desk(c, info);
      clip(c, t, d, D, { src: [0, 158, 590, 120], cy: 830, z0: 1.72, z1: 1.78, rot: -.008, drop: [.02, .4], seed: 31, hl: [[HL.race, H_(t, .2, sp * .42)], [HL.mick, H_(t, sp * .5, sp * .95)]] });
      pill(c, 'BURN', CX - 200, 380, M.seg(t, .1, .35, 'linear'), { size: 58, bg: GOLD });
      pill(c, 'MICKLEBURG', CX + 160, 380, M.seg(t, sp * .48, sp * .6, 'linear'), { size: 58, bg: CREAM });
      stamp(c, '½ SECOND', CX, 1200, M.seg(t, sp * .7, sp * .86, 'inCubic'), { size: 84, rot: -.05, ink: GOLD });
      credit(c); vfx(c, info); } },
  // 4 THE SPRINT: both men sprinted the last hundred yards (≈90 m)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t, info) => { const D = sc[4].sceneDur, sp = sc[4].speech, d = drift(info.t, 1), p = M.seg(t, 0, D, 'linear');
      c.fillStyle = '#58524f'; c.fillRect(0, 0, W, H); c.save(); const z = 1.1 + .05 * p; c.translate(0, 190); c.translate(CX, 1500); c.scale(z, z); c.translate(-CX, -1500); road(c, t + 7, { cam: t * 700, tape: { x: 1240 - 520 * p, cut: 0 }, runners: pair(t * 1.25, 110, { bib: 1 }) }); c.restore(); sepia(c); topShade(c, 900, .86);
      pill(c, 'THE LAST ≈90 M', CX, 320, M.seg(t, .05, .3, 'linear'), { size: 62, bg: GOLD });
      const bw = 820 * (1 - p); c.fillStyle = 'rgba(12,7,3,.75)'; M.rr(c, CX - 420, 410, 840, 44, 22); c.fill(); c.fillStyle = GOLD; M.rr(c, CX - 410, 420, Math.max(24, bw), 24, 12); c.fill();
      M.text(c, Math.round(90 * (1 - p)) + ' m', CX, 470, { size: 46, weight: 800, align: 'center', color: '#fff' });
      clip(c, t, d, D, { src: [0, 248, 590, 88], cy: 680, z0: 1.7, z1: 1.74, rot: .006, drop: [0, .3], seed: 17, hl: [[HL.sprint, H_(t, .2, sp * .95)]] });
      note(c, '“hundred yards” as printed · converted: 1 yd = 0.914 m', 850, M.seg(t, sp * .4, sp * .55, 'linear'), { size: 28 });
      dl(c, 'drawn illustration', 60, 1700); credit(c); vfx(c, info); } },
  // 5 THIRD MONEY: McKay, a western Canada College boy, third
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t, info) => { const D = sc[5].sceneDur, sp = sc[5].speech, d = desk(c, info);
      clip(c, t, d, D, { src: [0, 306, 590, 91], cy: 800, z0: 1.74, z1: 1.8, rot: .008, drop: [.02, .4], seed: 41, hl: [[HL.money, H_(t, .3, sp * .4)], [HL.mckay, H_(t, sp * .5, sp * .95)]] });
      pill(c, '3RD PLACE · 3RD MONEY', CX, 360, M.seg(t, .1, .35, 'linear'), { size: 58, bg: GOLD });
      const r = M.seg(t, sp * .25, sp * .45, 'outBack'); if (r > 0) { c.save(); c.translate(CX, 1150); c.scale(r, r); c.rotate(Math.sin(t * 2) * .05); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.strokeStyle = '#7a5a12'; c.lineWidth = 10; c.stroke(); c.beginPath(); c.arc(0, 0, 86, 0, 7); c.lineWidth = 3; c.stroke(); M.text(c, '3', 0, 4, { size: 130, weight: 800, align: 'center', base: 'middle', color: INK, shadow: false }); c.restore(); }
      note(c, 'McKAY · WESTERN CANADA COLLEGE', 1320, M.seg(t, sp * .6, sp * .75, 'linear'), { size: 40, bg: CREAM, color: INK, bgAlpha: .95 });
      credit(c); vfx(c, info); } },
  // 6 TODAY: Western Canada High School on 17 Avenue SW, on the college's land
  { dur: sc[6].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => { const D = sc[6].sceneDur, sp = sc[6].speech;
      todayMap(c, t, { p: M.seg(t, 0, D * .9, 'inOutCubic'), pin: M.seg(t, sp * .35, sp * .5, 'linear'), label: t > sp * .4 }); topShade(c, 860, .86);
      pill(c, '17 AVENUE SW', CX, 316, M.seg(t, .05, .3, 'linear'), { size: 58, bg: CREAM });
      pill(c, 'TODAY: WESTERN CANADA HIGH SCHOOL', CX, 430, M.seg(t, sp * .36, sp * .5, 'linear'), { size: 44, bg: GOLD });
      note(c, 'Named for Western Canada College, which stood on this land', 560, M.seg(t, sp * .7, sp * .85, 'linear'), { size: 32 });
      M.source(c, 'Calgary Board of Education · University of Calgary Archives · Map: © OpenStreetMap contributors · City of Calgary Open Data', 60, 1452, { size: 20 }); vfx(c, info); } },
  // 7 CLOSING QUESTION
  { dur: sc[7].sceneDur, draw: (c, t, info) => { c.fillStyle = '#58524f'; c.fillRect(0, 0, W, H); c.save(); c.translate(0, 120); road(c, t + 9, { cam: t * 300, runners: pair(t, 170, { s: 1.2 }) }); c.restore(); sepia(c); const g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, 'rgba(12,7,3,.84)'); g.addColorStop(.75, 'rgba(12,7,3,.64)'); g.addColorStop(1, 'rgba(12,7,3,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 1150);
      M.kinetic(c, 'Would you race', t, CX, 300, { every: .06, size: 96, maxW: 1000, color: GOLD });
      M.kinetic(c, 'on Christmas Day?', t, CX, 420, { t0: .3, every: .05, size: 80, maxW: 1040 });
      M.kinetic(c, 'Yes or no?', t, CX, 560, { t0: .9, every: .08, size: 128, maxW: 1000, highlight: ['Yes', 'no?'], accent: GOLD });
      const a = M.seg(t, 1.4, 1.8, 'linear'); c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(12,7,3,.8)'; M.rr(c, CX - 400, 1640, 800, 170, 26); c.fill(); M.text(c, 'Drop your thoughts below 👇', CX, 1664, { size: 54, weight: 700, align: 'center', color: GOLD }); M.text(c, 'calgaryinsight.ca', CX, 1744, { size: 40, weight: 600, align: 'center', color: '#fff' }); c.restore(); vfx(c, info); } },
], overlay: (c, t, info) => { const closing = info.index === 8; dateChip(c, 1, t < HOOK);
  if (t > 3.2 && !closing) { const a = M.seg(t, 3.2, 3.6, 'linear'); M.header(c, window.LOGO, W, H, { alpha: a });
    const mid = S.total / 2, pp = (t - (mid - 1.1)) / 2.2; if (pp > 0 && pp < 1) M.chip(c, '🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day', CX, 1590, { align: 'center', size: 27, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, pp * 6, (1 - pp) * 6) }); }
  if (!closing && !(t < HOOK)) M.caption(c, captionAt(t), W, H, (info.index === 3 || info.index === 5) ? { bottom: 1190 } : {}); } }); };

// effects cue sheet; music box, crackle, projector, footfalls on snow and crowd murmur are added by audio.py
const T = i => sc[i].start, SD = i => sc[i].speech;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -13 }, { t: 1.25, sfx: 'pop', gain: -12 }, { t: 1.6, sfx: 'stamp', gain: -7 }, { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .3, sfx: 'thud', gain: -13 }, { t: HOOK + .7, sfx: 'thud', gain: -15 },
  { t: T(1) - .1, sfx: 'whoosh', gain: -17 }, { t: T(1) + .3, sfx: 'thud', gain: -14 }, { t: T(1) + SD(1) * .4, sfx: 'pop', gain: -13 }, { t: T(1) + SD(1) * .7, sfx: 'pop', gain: -13 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -16 }, { t: T(2) + .1, sfx: 'ticks', dur: SD(2) * .3, gain: -17 }, { t: T(2) + SD(2) * .4, sfx: 'ping', gain: -11 }, { t: T(2) + SD(2) * .55, sfx: 'pop', gain: -13 },
  { t: T(3) - .15, sfx: 'whoosh', gain: -14 }, { t: T(3) + .15, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .52, sfx: 'pop', gain: -13 }, { t: T(3) + SD(3) * .76, sfx: 'stamp', gain: -9 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -16 }, { t: T(4) + .1, sfx: 'ticks', dur: SD(4) * .9, gain: -18 },
  { t: T(5) - .1, sfx: 'whoosh', gain: -16 }, { t: T(5) + .15, sfx: 'pop', gain: -13 }, { t: T(5) + SD(5) * .33, sfx: 'thud', gain: -12 }, { t: T(5) + SD(5) * .65, sfx: 'pop', gain: -13 },
  { t: T(6) - .05, sfx: 'thud', gain: -12 }, { t: T(6) + SD(6) * .42, sfx: 'ping', gain: -11 }, { t: T(6) + SD(6) * .76, sfx: 'pop', gain: -12 }, { t: T(7) - .1, sfx: 'swell', gain: -15 } ];
