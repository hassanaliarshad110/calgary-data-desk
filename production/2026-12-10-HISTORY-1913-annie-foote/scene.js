/* Calgary Insight · CALGARY, ON THIS DAY: Dec 10, 1913 ("In the news: a woman beat Calgary's school board chairman by 1,000 votes").
 * Series look (sepia film, dark desk, the real scan read as torn clippings with the printed words highlighted as they are read),
 * v2 rules: frame 0 = ON THIS DAY IN CALGARY + DEC 10, 1913 + the hook; date chip on every scene; one story; today beat; closing question.
 * Scan: Edmonton Daily Capital (Last Edition), Wed Dec 10, 1913, p. 10, "WOMAN ELECTED IN CALGARY." (Internet Archive / Peel's Prairie Provinces EDO_1913121001):
 * page-1 nameplate with the date line (assets/masthead.jpg) and the page-10 item (assets/item.jpg). Word boxes: assets/words.json (djvu.xml OCR, crop coordinates).
 * Every word on screen maps to the claims table (packages/2026-12-10-HISTORY-1913-annie-foote.md; audit APPROVED round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3
 * Thumb:  python3 ../../motion/engine/render.py scene.js --param thumb=1 --stills 0 --outdir thumbsrc --geo ../../motion/geo/calgary_base.json */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = [5.739, 5.397, 4.075, 5.76, 3.2, 6.08, 4.821, 3.493];   // measured line lengths (durs.json)
const LINES = ["On this day in nineteen thirteen, Calgary's first woman school trustee was in the news.", "A hundred and thirteen years ago today, an Edmonton daily printed the result.", "It said Miss Foote, the women's candidate, won a sweeping victory.", "She beat the school board's own chairman, Colonel James Walker, by a thousand votes.", "A Claresholm paper said she topped the whole list.", "Four years later, Calgary elected Annie Gale, the first woman alderman in Canada.", "Today, a school in Temple, in northeast Calgary, carries Annie Foote's name.", "Would you have voted for her? Yes or no?"];
const SEGF = [[[0, "On this day in nineteen thirteen,"], [.4, "Calgary's first woman school trustee"], [.76, "was in the news."]],
  [[0, "A hundred and thirteen years ago today,"], [.6, "an Edmonton daily printed the result."]],
  [[0, "It said Miss Foote,"], [.3, "the women's candidate,"], [.6, "won a sweeping victory."]],
  [[0, "She beat the school board's own chairman,"], [.47, "Colonel James Walker,"], [.72, "by a thousand votes."]],
  [[0, "A Claresholm paper said"], [.45, "she topped the whole list."]],
  [[0, "Four years later,"], [.25, "Calgary elected Annie Gale,"], [.6, "the first woman alderman in Canada."]],
  [[0, "Today, a school in Temple,"], [.4, "in northeast Calgary,"], [.65, "carries Annie Foote's name."]], [[0, ""]]];
let SEG = SEGF.map((L, i) => L.map(([f, s]) => [f * DUR[i], s]));
const S = M.script(DUR.map((d, i) => ({ text: LINES[i], dur: d })), { lead: .3, gap: .4, tail: 2.0 });
const sc = S.scenes, HOOK = 3.0, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const captionAt = t => { const i = sc.findIndex(s => t >= s.start && t < s.start + s.speech + .2); if (i < 0) return ''; const lt = t - sc[i].start; let out = ''; for (const [a, s] of SEG[i]) if (lt >= a) out = s; return out; };
const CREDIT = "Edmonton Daily Capital, Dec 10, 1913, p. 10 · Peel's Prairie Provinces, U of A Libraries / Internet Archive";
const MAPC = 'Map: City of Calgary community boundaries (Open Data) · © OpenStreetMap contributors';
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
  const m = 14 / z, r = M.rng(o.seed || 1911), j = () => (r() - .5) * 8 / z, step = 22 / z, X0 = -m, Y0 = -m, X1 = sw + m, Y1 = sh + m;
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


function dateChip(c, a = 1, mono = false) { M.chip(c, 'ON THIS DAY · DEC 10, 1913', CX, 236, { align: 'center', size: 34, weight: 800, bg: mono ? '#f4f4f4' : GOLD, color: '#1a1208', alpha: a }); }
const credit = (c, s = CREDIT) => M.source(c, s, 60, 1452, { size: 20 });
function paperTag(c, a, y = 330) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(CX, y); c.rotate(-.02); M.rr(c, -440, -36, 880, 72, 8); c.fillStyle = 'rgba(12,7,3,.82)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  M.text(c, 'EDMONTON DAILY CAPITAL · DEC 10, 1913', 0, 0, { size: 32, weight: 800, align: 'center', base: 'middle', color: CREAM, tracking: .05 }); c.restore(); }

// ---------- scan images and word boxes ----------
const IMG = {}; let WORDS = null;
window.PRELOAD = async () => { IMG.item = await M.loadImage('assets/item.jpg'); IMG.mast = await M.loadImage('assets/masthead.jpg'); WORDS = { item: WORDS_ITEM }; };
const WORDS_ITEM = [["WOMAN", 27, 28, 158, 53], ["ELECTED", 182, 30, 340, 54], ["IN", 362, 31, 393, 55], ["CALGARY,", 414, 32, 592, 56], ["Calgary,", 42, 89, 161, 115], ["Dec.", 181, 91, 241, 112], ["10.\u2014One", 263, 90, 385, 113], ["of", 404, 93, 433, 113], ["the", 452, 92, 496, 114], ["Inter-", 517, 91, 603, 114], ["esting", 8, 121, 95, 147], ["resulls", 110, 122, 208, 145], ["of", 224, 124, 252, 145], ["the", 268, 122, 312, 145], ["municipal", 328, 123, 470, 150], ["election", 487, 123, 604, 147], ["as", 7, 160, 39, 176], ["disclosed", 54, 154, 183, 177], ["by", 200, 156, 233, 182], ["the", 249, 156, 294, 178], ["complete", 310, 155, 438, 182], ["returns", 454, 156, 567, 179], ["fs", 582, 156, 604, 178], ["the", 8, 187, 54, 209], ["sweeping", 72, 189, 205, 214], ["victory", 225, 188, 326, 214], ["of", 345, 189, 373, 211], ["Miss", 389, 189, 455, 211], ["Anna", 473, 190, 557, 212], ["G,", 576, 190, 603, 212], ["Foote,", 9, 221, 94, 245], ["women's", 117, 222, 241, 243], ["candidate", 263, 221, 403, 243], ["for", 432, 222, 473, 243], [" sehool", 509, 222, 603, 244], ["trustee,", 8, 254, 115, 279], ["Who", 138, 254, 197, 275], ["defeated", 219, 253, 341, 278], ["Colonel", 379, 253, 483, 276], ["James", 508, 254, 602, 275], ["Walker,", 7, 285, 120, 311], ["chatrman", 139, 287, 276, 308], ["of", 295, 286, 323, 308], ["the", 340, 287, 383, 308], ["sehool", 400, 285, 490, 308], ["board,", 508, 285, 601, 314], ["by", 8, 319, 42, 344], ["a", 62, 326, 77, 340], ["majority", 97, 320, 222, 345], ["of", 242, 321, 270, 341], ["1,000,", 294, 319, 363, 344]];
const IW = 616, IH = 363, MW = 4740, MH = 788;   // crop sizes (px)
const HL = () => ({ head: rects(WORDS.item, 0, 3, 5), victory: rects(WORDS.item, 24, 35, 4), walker: rects(WORDS.item, 37, 50, 4), date: [[1705, 682, 2775, 782]] });
const midY = (a, b) => { let y0 = 1e9, y1 = -1e9; for (let i = a; i <= b; i++) { y0 = Math.min(y0, WORDS.item[i][2]); y1 = Math.max(y1, WORDS.item[i][4]); } return (y0 + y1) / 2; };

// ---------- drawn objects (generic illustrations, not to scale) ----------
function ballotBox(c, x, y, s, t, o = {}) {   // a plain wooden ballot box with a slot; a folded paper ballot drops in
  const mono = o.mono; c.save(); c.translate(x, y); c.scale(s, s);
  const p = o.drop ?? 1;   // 0 = ballot above, 1 = landed
  if (p < 1) { const by = M.lerp(-150, -60, M.ease.inCubic(p)), rot = M.lerp(-.5, 0, p);
    c.save(); c.translate(0, by); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.fillStyle = mono ? '#f2f2f2' : '#f6ecd2'; c.fillRect(-70, -44, 140, 88); c.shadowColor = 'transparent';
    c.strokeStyle = mono ? '#777' : '#b89a62'; c.lineWidth = 2; c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.stroke();
    c.strokeStyle = mono ? '#111' : INK; c.lineWidth = 6; c.beginPath(); c.moveTo(20, -26); c.lineTo(46, 10); c.moveTo(46, -26); c.lineTo(20, 10); c.stroke(); c.restore(); }
  const g = c.createLinearGradient(-190, 0, 190, 0); g.addColorStop(0, mono ? '#3a3a3a' : '#5a3818'); g.addColorStop(.5, mono ? '#8a8a8a' : '#9a6a38'); g.addColorStop(1, mono ? '#2e2e2e' : '#4a2c10');
  c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.shadowOffsetY = 14; c.fillStyle = g; c.fillRect(-190, -40, 380, 250); c.restore();
  c.fillStyle = mono ? '#a8a8a8' : '#b07c44'; c.beginPath(); c.moveTo(-190, -40); c.lineTo(-150, -80); c.lineTo(230, -80); c.lineTo(190, -40); c.closePath(); c.fill();
  c.fillStyle = mono ? '#111' : '#1a0f05'; c.fillRect(-60, -66, 140, 14);
  c.strokeStyle = mono ? 'rgba(255,255,255,.25)' : 'rgba(255,230,180,.25)'; c.lineWidth = 3; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-180, 10 + k * 55); c.lineTo(180, 10 + k * 55); c.stroke(); }
  c.fillStyle = mono ? '#dcdcdc' : GOLD; c.font = '800 44px "Fira Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BALLOTS', 0, 110);
  c.restore();
}
function tally(c, x, y, p, o = {}) {   // tally marks drawing themselves in gates of five
  const mono = o.mono, n = 12, k = p * n; c.save(); c.strokeStyle = mono ? '#f4f4f4' : CREAM; c.lineWidth = 8; c.lineCap = 'round';
  for (let i = 0; i < n; i++) { const f = Math.max(0, Math.min(1, k - i)); if (f <= 0) break; const grp = Math.floor(i / 5), j = i % 5, gx = x + grp * 170;
    c.beginPath(); if (j < 4) { const xx = gx + j * 30; c.moveTo(xx, y); c.lineTo(xx, y + 100 * f); } else { c.moveTo(gx - 16, y + 84); c.lineTo(gx - 16 + 124 * f, y + 84 - 70 * f); } c.stroke(); }
  c.restore(); }
function board(c, t, o = {}) {   // a drawn chalk result board: PUBLIC SCHOOL BOARD · ELECTED · 1. ANNIE FOOTE (heads the list)
  const x = 110, y = 420, w = 860, h = 560; c.save();
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = '#5a3a1c'; M.rr(c, x - 22, y - 22, w + 44, h + 44, 14); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = '#1e2a22'; M.rr(c, x, y, w, h, 8); c.fill();
  const r = M.rng(77); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 60; i++) c.fillRect(x + r() * w, y + r() * h, 30 + r() * 120, 2);
  M.text(c, 'PUBLIC SCHOOL BOARD', CX, y + 60, { size: 48, weight: 800, align: 'center', color: '#e8eee6', tracking: .06, alpha: M.seg(t, .1, .5, 'linear') });
  M.text(c, 'ELECTED', CX, y + 130, { size: 40, weight: 700, align: 'center', color: '#c9d3c6', tracking: .2, alpha: M.seg(t, .3, .7, 'linear') });
  c.strokeStyle = 'rgba(232,238,230,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 120, y + 196); c.lineTo(x + 120 + (w - 240) * M.seg(t, .5, 1.0, 'outCubic'), y + 196); c.stroke();
  const a = M.seg(t, .8, 1.3, 'outBack'); if (a > 0) { c.save(); c.translate(CX, y + 300); const k = M.lerp(1.4, 1, Math.min(1, a)); c.scale(k, k); c.globalAlpha *= Math.min(1, a * 2);
    M.text(c, '1.  ANNIE FOOTE', 0, 0, { size: 84, weight: 800, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
  const e = M.seg(t, 1.4, 2.1, 'inOutSine'); if (e > 0) { c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.ellipse(CX, y + 300, 380, 74, -.03, -Math.PI * .6, -Math.PI * .6 + Math.PI * 2 * e); c.stroke(); }
  M.text(c, 'HEADS THE LIST', CX, y + 420, { size: 56, weight: 800, align: 'center', color: '#e8eee6', tracking: .08, alpha: M.seg(t, 2.0, 2.4, 'linear') });
  M.text(c, 'drawn illustration', x + w - 10, y + h - 40, { size: 22, weight: 600, align: 'right', color: '#c9d3c6' });
  c.restore(); }
function hookArt(c, t, o = {}) {
  const th = o.thumb;
  bg(c, t * 3, { mono: true, ring: .09 });
  ballotBox(c, CX - 120, 1085, .85, t, { mono: true, drop: th ? 1 : M.seg(t, .35, 1.0, 'linear') });
  tally(c, CX + 150, 1010, th ? .85 : M.seg(t, 1.1, 2.6, 'linear'), { mono: true });
  M.text(c, 'drawn illustration', 930, 1262, { size: 22, weight: 600, align: 'right', color: '#cfcfcf' });
  c.save(); c.globalAlpha = .85; clock(c, CX - 330, 1540, 56, 9, 0, tickSec(t) + 12, { mono: true, swing: -.12 }); c.restore();
  st(c, 'ON THIS DAY IN CALGARY', CX, 318, { size: 54, weight: 800, color: '#fff', tracking: .06 });
  st(c, 'DEC 10, 1913', CX, 388, { size: 150, color: '#fff' });
  c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(CX - 240, 562, 480, 4);
  M.text(c, 'IN THE NEWS:', CX, 600, { size: 44, weight: 800, align: 'center', color: th ? GOLD : '#e8e8e8', tracking: .08 });
  M.kinetic(c, "A woman beat Calgary's school board chairman by 1,000 votes", th ? 9 : t, CX, 656, { t0: -.6, every: .045, size: 76, maxW: 980, color: '#f4f4f4', highlight: ['1,000', 'votes'], accent: th ? GOLD : '#ffffff' });
}
function sepia(c, a = .45) { c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(150,110,60,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

window.BUILD = () => {
  if (THUMB) return M.film({ W, H, identity: 'storyteller', look: { bg: '#050505', grain: .07, vignette: .6 }, scenes: [{ dur: 1, draw: (c, t, info) => {
    hookArt(c, 1.2, { thumb: true }); dateChip(c, 1, true);
    c.drawImage(window.LOGO, CX - 190, 1730, 64, 64); M.text(c, 'Calgary Insight', CX - 108, 1762, { size: 42, base: 'middle', color: '#fff' });
  } }] });
  const L = HL(), yHead = midY(0, 3), yVic = midY(24, 35), yWal = midY(37, 50);
  const tem = window.GEO && window.GEO.communities.items.find(x => x.name === 'TEMPLE');
  let HC = [3500, -6000, 0]; if (tem) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; tem.polys.forEach(p => p.forEach(r => r.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }))); HC = [(x0 + x1) / 2, (y0 + y1) / 2, 0]; }
  return M.film({ W, H, identity: 'storyteller', look: { bg: '#0c0703', grain: .085, vignette: .62 }, scenes: [
  // 0a HOOK (black and white): a ballot drops into a drawn ballot box, tally marks draw themselves; tag, date, hook at frame 0
  { dur: HOOK, trans: { kind: 'flash', dur: .5 }, draw: (c, t, info) => { hookArt(c, t); vfx(c, info); } },
  // 0b THE PAPER (sepia from here): the real nameplate drops onto the desk, push in to the date line, highlighted
  { dur: sc[0].sceneDur - HOOK, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const a = M.seg(t, 0, .45, 'outBack'), pk = M.seg(t, .6, 1.8, 'inOutCubic');
      const zm = M.lerp(.19, .62, pk) * M.lerp(1.4, 1, a), fx = M.lerp(MW / 2, 2240, pk), fy = M.lerp(MH / 2, 732, pk);
      scanClip(c, IMG.mast, { cx: CX + d[0] * 18, cy: 760 + d[1] * 12, zoom: zm, fx, fy, rot: -.015, alpha: Math.min(1, a * 2.5), src: [0, 0, MW, MH], seed: 3, win: [40, 560, 920, 400], hl: [[L.date, H_(t, 1.2, 2.2)]] });
      paperTag(c, M.seg(t, .4, .8, 'linear'), 440);
      key(c, 'Edmonton · Wednesday, Dec 10, 1913', t, 1040, { t0: 1.4, size: 56, maxW: 960, every: .06, color: CREAM });
      credit(c); vfx(c, info);
  } },
  // 1 113 YEARS AGO TODAY · the page-10 item: "WOMAN ELECTED IN CALGARY."
  { dur: sc[1].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[1].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      below(c, 1 - M.seg(t, 1.6, 1.9, 'linear'), () => pill(c, '113 YEARS AGO TODAY', CX, 860, M.seg(t, .1, .45, 'linear'), { size: 64 }));
      const nb = M.seg(t, 1.5, 2.1, 'outBack'), z = 1.45 * (1 + .04 * M.seg(t, 2.1, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 18, cy: 740 + (1 - nb) * 700 + d[1] * 10, zoom: z, fx: IW / 2, fy: IH / 2, win: [40, 330, 920, 860], rot: .012, alpha: Math.min(1, nb * 2), hl: [[L.head, H_(t, 2.6, 3.6)]] });
      M.text(c, 'PAGE 10 · "WOMAN ELECTED IN CALGARY."', CX, 1120, { size: 34, weight: 800, align: 'center', color: GOLD, tracking: .04, alpha: M.seg(t, 2.2, 2.6, 'linear') });
      credit(c); vfx(c, info);
  } },
  // 2 SWEEPING VICTORY: "the sweeping victory of Miss Anna G. Foote, women's candidate for school trustee"
  { dur: sc[2].sceneDur, trans: { kind: 'cut' }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[2].sceneDur; bg(c, info.t, { dx: d[0] * 20, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.58, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yVic - 40, yVic, M.seg(t, 0, 1.0, 'inOutCubic')), rot: -.01, win: [40, 330, 920, 600], hl: [[L.victory, H_(t, .2, 3.0)]] });
      key(c, 'A sweeping victory', t, 1000, { t0: 1.6, size: 92, maxW: 960, highlight: ['sweeping'], every: .09 });
      pill(c, 'A RETIRED CALGARY TEACHER', CX, 1200, M.seg(t, 2.6, 3.0, 'linear'), { size: 46 });
      credit(c, CREDIT + ' · Calgary Board of Education'); vfx(c, info);
  } },
  // 3 THE CHAIRMAN: "who defeated Colonel James Walker, chairman of the school board, by a majority of 1,000."
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t, info) => {
      const d = drift(info.t, 1), D = sc[3].sceneDur; bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const z = M.lerp(1.5, 1.56, M.seg(t, 0, D, 'linear'));
      scanClip(c, IMG.item, { cx: CX + d[0] * 20, cy: 640 + d[1] * 12, zoom: z, fx: IW / 2, fy: M.lerp(yWal - 30, yWal + 10, M.seg(t, 0, D, 'inOutSine')), rot: .01, win: [40, 330, 920, 600], hl: [[L.walker, H_(t, .3, D - .9)]] });
      stamp(c, 'BEAT THE CHAIRMAN', CX, 1020, M.seg(t, 1.6, 1.85, 'outCubic'), { size: 64, rot: -.06 });
      key(c, 'By 1,000 votes', t, 1160, { t0: 3.6, size: 96, maxW: 960, highlight: ['1,000'], every: .1 });
      credit(c); vfx(c, info);
  } },
  // 4 TOPPED THE LIST: drawn chalk result board, as the Claresholm Review reported ("she heads the list")
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      c.save(); c.translate(d[0] * 10, d[1] * 8); board(c, t); c.restore();
      M.text(c, 'The Claresholm Review, Dec 11, 1913:', CX, 1110, { size: 40, weight: 700, align: 'center', color: CREAM, alpha: M.seg(t, .6, 1.0, 'linear') });
      M.text(c, '"she heads the list"', CX, 1170, { size: 64, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 1.0, 1.4, 'linear') });
      credit(c, "The Claresholm Review, Dec 11, 1913, p. 4 · Peel's Prairie Provinces, U of A Libraries / Internet Archive"); vfx(c, info);
  } },
  // 5 1917: year counter 1913 -> 1917; Annie Gale, Canada's first woman alderman
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const d = drift(info.t, 1); bg(c, info.t, { dx: d[0] * 14, dy: d[1] * 10 });
      const yr = Math.round(M.lerp(1913, 1917, M.ease.outCubic(M.seg(t, .1, 1.2, 'linear'))));
      st(c, String(yr), CX, 330, { size: 170, color: yr === 1917 ? GOLD : CREAM });
      c.save(); c.globalAlpha = M.seg(t, .6, 1.0, 'linear'); ballotBox(c, CX, 860 + (1 - M.seg(t, .6, 1.1, 'outBack')) * 60, .8, t, { drop: M.seg(t, 1.0, 1.6, 'linear') }); c.restore();
      key(c, 'Annie Gale', t, 1060, { t0: 1.9, size: 112, maxW: 980, highlight: ['Annie', 'Gale'], every: .1 });
      key(c, "Canada's first woman alderman", t, 1190, { t0: 3.0, size: 64, maxW: 980, every: .07, color: CREAM, accent: GOLD });
      credit(c, 'Sources: City of Calgary (Annie Gale; City Archives, Calgary Votes)'); vfx(c, info);
  } },
  // 6 TODAY: top-down real map, City community boundary TEMPLE (northeast), pin; chip
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .5 }, draw: (c, t, info) => {
      const D = sc[6].sceneDur, w = M.world({ sky: 'night', fog: false });
      M.geo.addBase(w, { buildings: false, roads: true, communities: true, highlightCommunity: 'TEMPLE', lineAlpha: .12, hiAlpha: .6, hiColor: GOLD, riverW: 90,
        colors: { land: '#3a2c1c', park: '#4a5a32', water: '#5f87a8', road: '#8a7656', motorway: '#a8894a', community: '#f1e2bd' } });
      M.pin(w, HC, 'TEMPLE', { p: M.seg(t, .9, 1.4, 'linear') });
      const cam = M.camera(M.moves.dive([HC[0] - 600, HC[1] - 600, 0], M.seg(t, 0, D, 'inOutSine'), { h0: 10000, h1: 7200, back0: 200, back1: 500, ahead: 0 }), W, H); w.render(c, cam);
      sepia(c, .3);
      st(c, 'TODAY', CX, 330, { size: 96, color: CREAM, alpha: M.seg(t, 0, .4, 'linear') });
      pill(c, 'ANNIE FOOTE SCHOOL · TEMPLE, NE CALGARY', CX, 1250, M.seg(t, 1.6, 2.0, 'linear'), { size: 40 });
      M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      M.source(c, MAPC + ' · Calgary Board of Education', 60, 1452, { size: 19 }); vfx(c, info);
  } },
  // 7 CLOSING QUESTION (spoken; no end card)
  { dur: sc[7].sceneDur, draw: (c, t, info) => {
      const D = sc[7].sceneDur; bg(c, info.t, { ring: .09 });
      c.save(); c.globalAlpha = .4 * M.seg(t, 0, .6, 'linear'); ballotBox(c, CX + 290, 1560, .55, t, {}); c.restore();
      c.save(); c.globalAlpha = .55; clock(c, CX - 330, 1500, 70, 9, 0, tickSec(info.t) + 12, {}); c.restore();
      M.closer(c, 'Would you have voted for her? Yes or no?', M.seg(t, -.1, D + 1.6, 'linear'), W, H, { highlight: ['voted', 'Yes', 'no?'] });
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

// effects cue sheet (each cue tied to a visual event); the music-box bed, crackle, projector hum and the ballot drop are added by audio.py
const T = i => sc[i].start;
window.CUES = [
  { t: 0.00, sfx: 'thud', gain: -12 }, { t: 1.00, sfx: 'tick', gain: -6 }, { t: 2.00, sfx: 'tick', gain: -6 }, { t: 1.6, sfx: 'pop', gain: -15 },
  { t: HOOK - .05, sfx: 'shutter', gain: -9 }, { t: HOOK + .1, sfx: 'whoosh', gain: -15 }, { t: HOOK + .45, sfx: 'thud', gain: -12 }, { t: HOOK + 1.2, sfx: 'pop', gain: -15 },
  { t: T(1) - .2, sfx: 'whoosh', gain: -17 }, { t: T(1) + .15, sfx: 'pop', gain: -13 }, { t: T(1) + 1.5, sfx: 'whoosh', gain: -18 }, { t: T(1) + 2.0, sfx: 'thud', gain: -13 }, { t: T(1) + 2.6, sfx: 'pop', gain: -14 },
  { t: T(2) + .2, sfx: 'pop', gain: -14 }, { t: T(2) + 1.6, sfx: 'thud', gain: -13 }, { t: T(2) + 2.6, sfx: 'pop', gain: -15 },
  { t: T(3) - .2, sfx: 'whoosh', gain: -17 }, { t: T(3) + 1.62, sfx: 'stamp', gain: -10 }, { t: T(3) + 3.6, sfx: 'thud', gain: -14 },
  { t: T(4) - .2, sfx: 'whoosh', gain: -17 }, { t: T(4) + .8, sfx: 'pop', gain: -14 }, { t: T(4) + 1.4, sfx: 'ping', gain: -13 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -17 }, { t: T(5) + .1, sfx: 'tick', gain: -9 }, { t: T(5) + 1.2, sfx: 'ping', gain: -13 }, { t: T(5) + 1.9, sfx: 'thud', gain: -14 },
  { t: T(6) - .2, sfx: 'whoosh', gain: -17 }, { t: T(6) + .95, sfx: 'pop', gain: -14 },
  { t: T(7) - .1, sfx: 'swell', gain: -15 },
];
