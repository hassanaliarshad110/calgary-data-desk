/* CRICKET KAHANI film kit — widescreen 1920x1080 drawing helpers for the Sunday long-form films.
   A film page loads the studio engine, this file, caps.js (CAPS, CHAPTERS) and scenes.js (DRAW_FN, drawThumb), then calls filmBoot().
   The small helpers (ball, bat, chip, stamp, poses) follow the Shorts kit (demos/ck_kit/kit.js) so the channel looks the same;
   everything that depends on the frame (grounds, boards, captions, cards) is drawn for 16:9 here. */
window.PAGE_READY = false; stage(1920, 1080);
const W = 1920, H = 1080, CX = 960;
let TL; const LOGO = new Image(); LOGO.src = '../../channels/cricketkahani/logo_badge.png';
const G = '#0E3B2C', G2 = '#114535', G3 = '#1B5644', TAN = '#D8BC85', CR = '#F4ECD8', RED = '#B3202A', DRED = '#7E1219', AMB = '#FFB703';
const INK = 'rgba(5,24,17,0.9)', WHITE = '#f4f1e8', GRASS = '#2f7d46', GRASS2 = '#2a7340', PITCH = '#d9c08a', NAVY = '#0b1410', OKG = '#3ddc84', BAD = '#ff6b6b';
const LEAF = '#2e6b3f', LEAF2 = '#3d8250', WOOD = '#6b4a2b';
const INB = '#1f4e9c', ZIM = '#a3352c', WIM = '#6d1f2b', AUS = '#1d5a3a', ENG = '#1b2a55';
const AF = s => `400 ${s}px Anton`, IF = (w, s) => `${w} ${s}px InterV`;
const SH = ['rgba(0,0,0,0.45)', 10, 0, 4];

/* ---------- timing ---------- */
const pop = (t, t0, d = 0.45) => t <= t0 ? 0 : ease('back', (t - t0) / d);
const fade = (t, t0, d = 0.33) => clamp((t - t0) / d);
const fio = (t, t0, t1, d = 0.3) => clamp((t - t0) / d) * clamp((t1 - t) / d);
const SHOT = i => TL.shot('s' + String(i).padStart(2, '0'));
const SG = (i, k) => { const S = SHOT(i); return S.seg[Math.min(k, S.seg.length - 1)][0]; };   // start of caption segment k (seconds into the shot)
const SE = (i, k) => { const S = SHOT(i); return S.seg[Math.min(k, S.seg.length - 1)][1]; };
const SF = (i, k, f) => lerp(SG(i, k), SE(i, k), f);                                           // a moment inside segment k
const count = (v, k) => Math.round(v * ease('out', clamp(k)));

/* ---------- small parts ---------- */
function seamPath(sx) { C.beginPath(); C.moveTo(sx * -8, -46); C.bezierCurveTo(sx * -17, -20, sx * -17, 20, sx * -8, 46); }
function ball(x, y, r, { rot = 0, a = 1, col = RED, seam = CR } = {}) { withT(() => { const k = 1 / 48; C.save(); C.scale(r * k, r * k);
  circle(0, 0, 48); fillPath(col); C.save(); circle(0, 0, 48); C.clip();
  for (const sx of [1, -1]) { seamPath(sx); C.strokeStyle = shade(col, -0.3); C.lineWidth = 1.6; C.stroke();
    C.save(); C.translate(sx * -2.6, 0); seamPath(sx); C.setLineDash([1.4, 2.4]); C.lineCap = 'round'; C.strokeStyle = seam; C.lineWidth = 1.8; C.stroke(); C.restore(); }
  C.restore(); C.restore(); }, { x, y, r: rot, a }); }
function logo(x, y, r) { C.drawImage(LOGO, x - r, y - r, 2 * r, 2 * r); }
function wrap(str, font, maxW) { return wrapLines(str, font, maxW); }
/* wrap, then narrow the width until the lines are balanced (no one-word last line) */
function wrapBal(str, font, maxW) { const L = wrapLines(str, font, maxW); if (L.length < 2) return L; let lo = maxW / L.length * 0.8, hi = maxW; for (let i = 0; i < 12; i++) { const mid = (lo + hi) / 2; if (wrapLines(str, font, mid).length > L.length) lo = mid; else hi = mid; } return wrapLines(str, font, hi); }
function chip(str, x, y, { bg = RED, fg = '#fff', font = IF(800, 30), a = 1, padX = 26, h = 60, align = 'center' } = {}) { if (a <= 0) return 0; C.save(); C.globalAlpha *= a; C.font = font; const w = C.measureText(str).width + padX * 2;
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2; rr(x0, y - h / 2, w, h, h / 2); fillPath(bg); text(str, x0 + w / 2, y + 1, { font, fill: fg }); C.restore(); return w; }
function box(x, y, w, h, { bg = INK, stroke = null, lw = 6, r = 22 } = {}) { rr(x - w / 2, y - h / 2, w, h, r); fillPath(bg, stroke, lw); }
function card(k, x, y, w, h, fn, o = {}) { if (k <= 0) return; withT(() => { box(0, 0, w, h, o); fn(); }, { x, y, s: k }); }
function tint(col) { C.fillStyle = col; C.fillRect(0, 0, W, H); }
function flash(t, t0, d = 0.25, col = '255,255,240', a = 0.7) { const u = t - t0; if (u > 0 && u < d) tint(`rgba(${col},${a * (1 - u / d)})`); }
function shake(t, t0, d, amt, fn) { const u = t - t0; const sh = u > 0 && u < d ? (1 - u / d) * amt : 0; C.save(); C.translate((hash(t * 99 | 0) - 0.5) * sh, (hash(t * 77 | 0) - 0.5) * sh); fn(); C.restore(); }
function stamp(str, x, y, t, t0, { col = RED, size = 120, r = -0.1, bg = 'rgba(244,236,216,0.96)' } = {}) { const k = t - t0; if (k < 0) return; const s = 1 + 1.6 * (1 - ease('expoOut', k / 0.35));
  withT(() => { C.font = AF(size); const w = C.measureText(str).width + 70; rr(-w / 2, -size * 0.72, w, size * 1.4, 18); fillPath(bg, col, 10); text(str, 0, 6, { font: AF(size), fill: col }); }, { x, y, s, r, a: clamp(k / 0.15) }); }
function bigNum(str, x, y, k, { size = 240, col = AMB, label = '', lcol = CR, lsize = 34, align = 'center' } = {}) { if (k <= 0) return; withT(() => { text(str, 0, 0, { font: AF(size), fill: col, shadow: SH, align }); if (label) text(label, 0, size * 0.58, { font: IF(800, lsize), fill: lcol, ls: 3, align }); }, { x, y, s: k }); }
function plate(title, sub, col, x, y, k, { size = 58, w0 = 520, subcol = AMB } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = Math.max(w0, C.measureText(title).width + 90); C.font = IF(800, 26); const w2 = Math.max(w, sub ? C.measureText(sub).width + 110 : 0); const h = sub ? size * 2.25 : size * 1.6; rr(-w2 / 2, -h / 2, w2, h, 18); fillPath(INK, col, 6);
  text(title, 0, sub ? -size * 0.28 : 4, { font: AF(size), fill: CR }); if (sub) text(sub, 0, size * 0.62, { font: IF(800, 26), fill: subcol, ls: 2 }); }, { x, y, s: k }); }
function banner(str, x, y, k, { bg = RED, fg = '#fff', size = 56 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = C.measureText(str).width + 96, h = size * 1.34;
  poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 + 26, 0], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2 - 26, 0]]); fillPath(bg); text(str, 0, 4, { font: AF(size), fill: fg }); }, { x, y, s: k }); }
function bubble(lines, x, y, k, { size = 54, tailX = -160, tailY = 150, bg = CR, fg = G, maxW = 0, font = null } = {}) { if (k <= 0) return; const f = font || AF(size);
  withT(() => { C.font = f; const L = typeof lines === 'string' ? (maxW ? wrap(lines, f, maxW) : [lines]) : lines; C.font = f; const w = Math.max(...L.map(l => C.measureText(l).width)) + 90, h = size * (0.7 + 1.16 * L.length);
    const tx = clamp(tailX, -w / 2 + 60, w / 2 - 60); C.beginPath(); C.moveTo(tx - 34, h / 2 - 6); C.lineTo(tailX, tailY); C.lineTo(tx + 34, h / 2 - 6); C.closePath(); fillPath(bg, NAVY, 7);
    rr(-w / 2, -h / 2, w, h, Math.min(h / 2, 46)); fillPath(bg, NAVY, 7); C.beginPath(); C.moveTo(tx - 30, h / 2 - 9); C.lineTo(tx + 30, h / 2 - 9); C.strokeStyle = bg; C.lineWidth = 13; C.stroke();
    L.forEach((l, i) => text(l, 0, 4 + (i - (L.length - 1) / 2) * size * 1.16, { font: f, fill: fg })); }, { x, y, s: k }); }
/* a quotation card: big quote marks, wrapped Roman text, speaker line */
function quoteCard(str, who, x, y, w, k, { size = 46, col = AMB, a = 1 } = {}) { if (k <= 0) return; const f = IF(800, size); const L = wrap(str, f, w - 150); const h = L.length * size * 1.3 + 150;
  withT(() => { rr(-w / 2, -h / 2, w, h, 26); fillPath('rgba(5,24,17,0.93)', col, 6); text('“', -w / 2 + 62, -h / 2 + 84, { font: AF(150), fill: col });
    L.forEach((l, i) => text(l, -w / 2 + 120, -h / 2 + 70 + i * size * 1.3, { font: f, fill: '#fff', align: 'left' }));
    C.font = IF(800, 28); const ww = C.measureText(who).width + 52; rr(w / 2 - ww - 34, h / 2 - 66, ww, 46, 23); fillPath(col); text(who, w / 2 - 34 - ww / 2, h / 2 - 42, { font: IF(800, 28), fill: NAVY, ls: 1 }); }, { x, y, s: k, a }); }
function tick(x, y, r, col = OKG) { C.save(); C.strokeStyle = col; C.lineWidth = r * 0.36; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x - r, y); C.lineTo(x - r * 0.3, y + r * 0.7); C.lineTo(x + r, y - r * 0.8); C.stroke(); C.restore(); }
function cross(x, y, r, col = BAD) { C.save(); C.strokeStyle = col; C.lineWidth = r * 0.36; C.lineCap = 'round'; C.beginPath(); C.moveTo(x - r, y - r); C.lineTo(x + r, y + r); C.moveTo(x + r, y - r); C.lineTo(x - r, y + r); C.stroke(); C.restore(); }
function bat(x, y, ang, s = 1, { blade = '#e8d2a0', wide = 0 } = {}) { withT(() => { rr(-6, -70, 12, 72, 5); fillPath('#2b2b2b'); rr(-17 - wide, 0, 34 + wide * 2, 150, 8); fillPath(blade, '#8a6a3a', 3); C.fillStyle = 'rgba(138,106,58,0.35)'; C.fillRect(-2, 8, 4, 134); }, { x, y, r: ang, s }); }
function stumpSet(x, gy, s = 1, { t = 0, hitT = 1e9, col = CR } = {}) { const u = t - hitT;
  for (let k = 0; k < 3; k++) { const tilt = u > 0 ? (k - 1) * 0.16 + (k === 1 ? Math.min(0.34, u * 1.6) : Math.min(0.12, u)) * (k === 0 ? -1 : 1) : 0; withT(() => { rr(-5 * s, -150 * s, 10 * s, 150 * s, 3); fillPath(col, '#8a7a55', 1.5); }, { x: x + (k - 1) * 20 * s, y: gy, r: tilt }); }
  if (u < 0) { rr(x - 24 * s, gy - 156 * s, 22 * s, 6 * s, 3); fillPath(RED); rr(x + 2 * s, gy - 156 * s, 22 * s, 6 * s, 3); fillPath(RED); }
  else for (const j of [0, 1]) { const dir = j ? 1 : -1; const bx = x + dir * (12 * s + 240 * u), by = gy - 154 * s - 620 * u + 1500 * u * u; if (by < gy + 30) withT(() => { rr(-12 * s, -3 * s, 24 * s, 6 * s, 3); fillPath(RED); }, { x: bx, y: by, r: u * 14 * dir }); } }
function wicketIcon(x, y, k, n, s = 1) { if (k <= 0) return; withT(() => { for (let j = -1; j <= 1; j++) withT(() => { rr(-5, -78, 10, 78, 3); fillPath(CR, '#8a7a55', 2); }, { x: j * 19, y: 0, r: j * 0.24 + (j === 0 ? 0.1 : 0) });
    withT(() => { rr(-15, -3.5, 30, 7, 3); fillPath(RED); }, { x: 30, y: -94, r: 0.7 }); withT(() => { rr(-15, -3.5, 30, 7, 3); fillPath(RED); }, { x: -26, y: -90, r: -0.5 });
    if (n) { circle(0, 28, 21); fillPath(RED, CR, 3); text(String(n), 0, 30, { font: IF(900, 23), fill: '#fff' }); } }, { x, y, s: k * s }); }
function trophy(x, y, s = 1, col = AMB) { withT(() => { C.beginPath(); C.moveTo(-70, -120); C.lineTo(70, -120); C.quadraticCurveTo(64, -10, 0, 6); C.quadraticCurveTo(-64, -10, -70, -120); C.closePath(); fillPath(col, shade(col, -0.35), 6);
  for (const d of [-1, 1]) { C.beginPath(); C.moveTo(d * 68, -100); C.quadraticCurveTo(d * 122, -92, d * 60, -34); C.strokeStyle = shade(col, -0.2); C.lineWidth = 12; C.stroke(); }
  rr(-12, 4, 24, 54, 4); fillPath(shade(col, -0.2)); rr(-58, 56, 116, 26, 8); fillPath(shade(col, -0.35)); C.fillStyle = 'rgba(255,255,255,0.35)'; C.beginPath(); C.ellipse(-30, -70, 10, 34, 0.2, 0, TAU); C.fill(); }, { x, y, s }); }
/* a film/TV camera; k 0..1 draws a red "no" sign over it */
function camIcon(x, y, s, k = 0, col = '#2b2d42') { withT(() => { rr(-70, -40, 120, 84, 12); fillPath(col, CR, 5); poly([[50, -14], [96, -40], [96, 44], [50, 18]]); fillPath(col, CR, 5);
    circle(-36, -62, 22); fillPath(col, CR, 5); circle(18, -66, 26); fillPath(col, CR, 5); circle(-10, 2, 22); fillPath('#111', CR, 4);
    C.strokeStyle = CR; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(-30, 44); C.lineTo(-64, 120); C.moveTo(-10, 44); C.lineTo(-10, 124); C.moveTo(10, 44); C.lineTo(44, 120); C.stroke();
    if (k > 0) { const e = clamp(k); C.strokeStyle = RED; C.lineWidth = 14; C.beginPath(); C.arc(8, 0, 128, -Math.PI * 0.75, -Math.PI * 0.75 + TAU * e); C.stroke(); C.beginPath(); C.moveTo(-82, -90); C.lineTo(-82 + 181 * e, -90 + 181 * e); C.stroke(); } }, { x, y, s }); }
/* a 1980s television: mode 'static' | 'air' (a simple ground picture) | 'off' */
function tvSet(x, y, s, t, mode = 'static', a = 1) { if (a <= 0) return; withT(() => { C.strokeStyle = '#9aa3a0'; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(-20, -170); C.lineTo(-105, -250); C.moveTo(20, -170); C.lineTo(96, -256); C.stroke();
    rr(-230, -170, 460, 340, 34); fillPath(WOOD, '#3d2a17', 8); rr(-204, -144, 308, 258, 28); fillPath('#0c0f0e', '#2a1c10', 6);
    C.save(); rr(-198, -138, 296, 246, 22); C.clip(); const f = Math.floor(t * 14);
    if (mode === 'static') { for (let i = 0; i < 260; i++) { const px = -198 + hash(i * 3.1 + f * 7.7) * 296, py = -138 + hash(i * 5.3 + f * 3.3) * 246, g = (90 + hash(i + f * 1.7) * 150) | 0; C.fillStyle = `rgba(${g},${g},${g},0.55)`; C.fillRect(px, py, 10 + hash(i * 9 + f) * 26, 4); } }
    else if (mode === 'air') { C.fillStyle = '#9fd0e6'; C.fillRect(-198, -138, 296, 110); C.fillStyle = '#5d6b63'; C.fillRect(-198, -60, 296, 34); C.fillStyle = GRASS; C.fillRect(-198, -28, 296, 140); poly([[-22, -20], [22, -20], [44, 108], [-44, 108]]); fillPath(PITCH);
      for (let i = 0; i < 16; i++) { circle(-190 + i * 19 + (i % 2) * 5, -44 + Math.sin(t * 5 + i) * 1.5, 5); fillPath(i % 3 ? '#e8e1d0' : '#c9a27a'); } circle(Math.sin(t * 2) * 30, 30 + Math.cos(t * 2) * 30, 5); fillPath(RED); }
    C.fillStyle = 'rgba(0,0,0,0.25)'; for (let yy = -138; yy < 108; yy += 8) C.fillRect(-198, yy, 296, 3); C.restore();
    circle(167, -92, 24); fillPath('#d8c9a3', '#3d2a17', 4); circle(167, -24, 24); fillPath('#d8c9a3', '#3d2a17', 4); for (let i = 0; i < 5; i++) { rr(137, 36 + i * 16, 60, 7, 3); fillPath('#3d2a17'); }
    C.strokeStyle = '#3d2a17'; C.lineWidth = 12; C.beginPath(); C.moveTo(-150, 170); C.lineTo(-178, 214); C.moveTo(150, 170); C.lineTo(178, 214); C.stroke(); }, { x, y, s, a }); }
function tree(x, y, s, c = LEAF) { C.fillStyle = '#5a4026'; C.fillRect(x - 7 * s, y - 60 * s, 14 * s, 64 * s); C.fillStyle = c; for (const [dx, dy, r] of [[0, -120, 62], [-48, -92, 46], [50, -90, 48], [-10, -150, 44], [24, -64, 40], [-30, -62, 38]]) { circle(x + dx * s, y + dy * s, r * s); C.fill(); } }
function treeLine(y, seed = 1, n = 17, x0 = -30, dx = 124) { for (let i = 0; i < n; i++) tree(x0 + i * dx + hash(i * 7 + seed) * 40, y, 0.9 + hash(i * 3 + seed) * 0.5, i % 2 ? LEAF : LEAF2); }
function tent(x, y, s, shakeK = 0) { withT(() => { poly([[-120, -70], [0, -130], [120, -70]]); fillPath('#fbf7ea', '#b9ad92', 4); rr(-110, -70, 220, 70, 4); fillPath('#f1ead6', '#b9ad92', 4); C.fillStyle = '#d9cfb4'; for (let i = -2; i <= 2; i++) C.fillRect(i * 40 - 3, -70, 6, 70);
  poly([[0, -130], [0, -166], [34, -154], [0, -144]]); fillPath(RED); }, { x, y, s, r: shakeK }); }
function house(x, y, s) { withT(() => { rr(-120, -150, 240, 150, 4); fillPath('#c98b6b', '#7a4a34', 4); poly([[-140, -150], [0, -250], [140, -150]]); fillPath('#7a3b2e', '#4f241b', 4); rr(-30, -80, 60, 80, 4); fillPath('#5a3a22'); for (const dx of [-80, 80]) { rr(dx - 26, -120, 52, 46, 4); fillPath('#cfe6f0', '#fff', 5); } rr(60, -250, 30, 60, 3); fillPath('#7a4a34'); }, { x, y, s }); }

/* draw fn() as a flat one-colour silhouette */
let _SIL = null; function silhouette(fn, col = '#06120d', a = 1) { if (!_SIL) _SIL = layer(W, H); const g = _SIL.getContext('2d'), keep = C; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); C = g; C.save(); fn(); C.restore(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; C = keep; C.save(); C.globalAlpha *= a; C.drawImage(_SIL, 0, 0); C.restore(); }
function dim(a, col = '4,14,10') { if (a > 0) tint(`rgba(${col},${a})`); }
/* ---------- backgrounds ---------- */
function bgDark(t, { speed = 0.1, cx = CX, cy = 470 } = {}) { C.fillStyle = grad(0, 0, 0, H, [[0, '#07130f'], [0.5, '#10382b'], [1, '#061712']]); C.fillRect(0, 0, W, H); if (speed) FX.speedLines(t, { cx, cy, n: 46, a: speed, inner: 520 }); }
function bgStripes(off = 0) { C.fillStyle = G; C.fillRect(0, 0, W, H); C.fillStyle = G2; for (let x = -480 + ((off % 480) + 480) % 480; x < W; x += 480) { poly([[x, 0], [x + 240, 0], [x + 120, H], [x - 120, H]]); C.fill(); } }
function daySky(top = '#9fd3ea', bot = '#eef0d2', h = 640) { C.fillStyle = grad(0, 0, 0, h, [[0, top], [1, bot]]); C.fillRect(0, 0, W, H); }
function cloud(x, y, s, a = 0.9) { C.save(); C.globalAlpha = a; C.fillStyle = '#fff'; for (const [dx, dy, r] of [[0, 0, 44], [50, 8, 34], [-52, 10, 32], [20, -22, 30]]) { circle(x + dx * s, y + dy * s, r * s); C.fill(); } C.restore(); }
function dayCrowd(y0, rows, t, seed = 1, fill = 1, { x0 = 0, x1 = W, P = ['#c9a27a', '#7a5a3a', '#e8e1d0', '#3b6b8a', '#9b3a3a', '#2e6b3f', '#d9c27a'], bg = '#5d6b63', cheer = 0 } = {}) {
  C.fillStyle = bg; C.fillRect(x0, y0 - 26, x1 - x0, rows * 34 + 34); const n = Math.ceil((x1 - x0) / 38);
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { if (hash(i * 13 + r * 5 + seed * 3) > fill) continue; const x = x0 + i * 38 + (r % 2) * 19 + hash(i + r * 31 + seed) * 8; const act = hash(i * 7 + r) > (cheer ? 0.25 : 0.6) ? 1 : 0; const bob = Math.sin(t * (cheer ? 11 : 6) + i * 1.7 + r) * (cheer ? 7 : 3) * act;
    circle(x, y0 + r * 34 + bob, 11); C.fillStyle = '#8a5a3a'; C.fill(); rr(x - 14, y0 + r * 34 + 9 + bob, 28, 24, 9); C.fillStyle = P[(hash(i * 3 + r * 11 + seed) * P.length) | 0]; C.fill(); } }
function grassBands(gy, n = 6, hgt = 0) { C.fillStyle = GRASS; C.fillRect(0, gy, W, H - gy); const bh = hgt || (H - gy) / n; for (let i = 0; i < n; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, gy + i * bh, W, bh); } }
/* a small English county ground seen from one end: trees and marquees instead of big stands. Returns the ground line. */
function countyWide(t, { gy = 520, cheer = 0, shakeTent = -1, shakeK = 0, clubhouse = false } = {}) { daySky(); cloud(300, 120, 1.2); cloud(1500, 170, 1); cloud(980, 90, 0.8, 0.7); treeLine(gy - 110, 3);
  if (clubhouse) { withT(() => { rr(-170, -150, 340, 150, 4); fillPath('#f1ead6', '#b9ad92', 4); poly([[-190, -150], [0, -230], [190, -150]]); fillPath('#8c3b30', '#5e241c', 4); for (let i = -2; i <= 2; i++) { rr(i * 60 - 18, -110, 36, 50, 3); fillPath('#33443c'); } rr(-170, -50, 340, 10, 2); fillPath('#b9ad92'); circle(0, -182, 20); fillPath('#f4ecd8', '#5e241c', 3); }, { x: 960, y: gy - 92, s: 0.9 }); }
  [[230, 0], [520, 1], [1400, 2], [1690, 3]].forEach(([x, i]) => tent(x, gy - 96, 0.86, shakeTent === i ? shakeK : 0)); dayCrowd(gy - 84, 3, t, 41, 0.85, { cheer });
  grassBands(gy, 7); C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH);
  C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); C.beginPath(); C.ellipse(CX, gy + 250, 900, 240, 0, Math.PI * 1.02, Math.PI * 1.98); C.strokeStyle = 'rgba(244,236,216,0.55)'; C.lineWidth = 5; C.stroke(); return gy; }
/* a big ground with two tiers of stands; pavilion = a plain Victorian-style pavilion in the middle (no crests, no signage) */
function bigGround(t, { gy = 520, pavilion = false, cheer = 0, sky = ['#8fc4e2', '#e9ecd0'], seed = 5 } = {}) { daySky(sky[0], sky[1]); cloud(360, 110, 1.1); cloud(1560, 150, 1.2);
  C.fillStyle = '#7d8a84'; C.fillRect(0, gy - 330, W, 60); C.fillStyle = '#d7d2c2'; C.fillRect(0, gy - 344, W, 16); dayCrowd(gy - 262, 4, t, seed, 0.95, { bg: '#4f5c55', cheer }); C.fillStyle = '#c9c2ad'; C.fillRect(0, gy - 132, W, 14); dayCrowd(gy - 96, 3, t, seed + 9, 0.95, { bg: '#56645c', cheer });
  if (pavilion) withT(() => { rr(-300, -330, 600, 330, 4); fillPath('#b4543c', '#6e2d1f', 5); rr(-300, -330, 600, 34, 2); fillPath('#e9dcc0'); for (const d of [-1, 1]) { rr(d * 300 - 50, -400, 100, 400, 4); fillPath('#a94a34', '#6e2d1f', 5); poly([[d * 300 - 60, -400], [d * 300, -452], [d * 300 + 60, -400]]); fillPath('#5a6b70', '#34444a', 4); }
      for (let r = 0; r < 2; r++) { rr(-240, -270 + r * 130, 480, 86, 4); fillPath('#2a2f33'); for (let i = 0; i < 12; i++) { circle(-218 + i * 40, -214 + r * 130 + Math.sin(t * 6 + i) * (cheer ? 4 : 1.5), 10); fillPath(i % 2 ? '#e8e1d0' : '#c9a27a'); } rr(-250, -186 + r * 130, 500, 12, 2); fillPath('#e9dcc0'); } }, { x: CX, y: gy - 6, s: 0.8 });
  C.fillStyle = '#e8e3d2'; C.fillRect(0, gy - 10, W, 12); grassBands(gy, 7); C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); return gy; }
/* side-on view: sky, tree line or stand, outfield, pitch strip at gy */
function sideOn(t, { gy = 800, stand = false, cheer = 0, seed = 9, tents = true } = {}) { daySky('#a7d4e6', '#eef0d2', 520); cloud(420, 110, 1.1); cloud(1380, 160, 1);
  if (stand) { C.fillStyle = '#7d8a84'; C.fillRect(0, 168, W, 40); dayCrowd(232, 7, t, seed, 0.95, { bg: '#4f5c55', cheer }); C.fillStyle = '#e8e3d2'; C.fillRect(0, 466, W, 14); }
  else { treeLine(370, seed); if (tents) { tent(300, 384, 0.8); tent(1640, 384, 0.8); } dayCrowd(392, 3, t, seed, 0.8, { cheer }); }
  C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = PITCH; C.fillRect(0, gy, W, 96); C.fillStyle = 'rgba(0,0,0,0.08)'; C.fillRect(0, gy + 96, W, 8); return gy; }
/* top-down ground: P(u, v) maps pitch coords to screen (u across, v along; ±1 at the creases) */
function topGround(cx, cy, rx, ry, { px = 0, py = 0, pl = 230, pw = 56, rope = CR } = {}) { C.beginPath(); C.ellipse(cx, cy, rx, ry, 0, 0, TAU); fillPath(GRASS, rope, 8);
  C.save(); C.beginPath(); C.ellipse(cx, cy, rx - 5, ry - 5, 0, 0, TAU); C.clip(); C.fillStyle = GRASS2; for (let i = -6; i <= 6; i++) if (i % 2) C.fillRect(cx - rx, cy + i * 90 - 45, rx * 2, 90); C.restore();
  C.beginPath(); C.ellipse(cx + px * 0.5, cy + py * 0.5, rx * 0.46, ry * 0.46, 0, 0, TAU); C.setLineDash([14, 14]); C.strokeStyle = 'rgba(244,236,216,0.45)'; C.lineWidth = 4; C.stroke(); C.setLineDash([]);
  const X = cx + px, Y = cy + py; rr(X - pw / 2, Y - pl / 2, pw, pl, 5); fillPath(PITCH); C.fillStyle = CR; C.fillRect(X - pw / 2 - 10, Y - pl / 2 + 26, pw + 20, 3); C.fillRect(X - pw / 2 - 10, Y + pl / 2 - 29, pw + 20, 3);
  for (const yy of [Y - pl / 2 + 10, Y + pl / 2 - 13]) for (let k = -1; k <= 1; k++) { circle(X + k * 7, yy, 3.2); fillPath('#fff'); } return [X, Y, pl]; }
function dot(x, y, col, { r = 16, label = '', lcol = CR, ring = '#fff', la = 1, below = false } = {}) { circle(x, y, r); fillPath(col, ring, 4); if (label) text(label, x, below ? y + r + 22 : y - r - 20, { font: IF(800, 24), fill: lcol, shadow: ['rgba(0,0,0,0.7)', 6, 0, 2], a: la }); }
function ballFly(t, t0, d, p0, p1, { arc = 0, r = 16, n = 5, e = 'linear', keep = false, col = RED } = {}) { const u = (t - t0) / d; if (u < 0 || (u > 1 && !keep)) return null; const k = ease(e, clamp(u));
  const pos = kk => [lerp(p0[0], p1[0], kk), lerp(p0[1], p1[1], kk) - Math.sin(kk * Math.PI) * arc];
  if (u <= 1) for (let j = n; j >= 1; j--) { const q = pos(Math.max(0, k - j * 0.035)); ball(q[0], q[1], r, { col, a: 0.12 }); } const p = pos(k); ball(p[0], p[1], r, { rot: t * 18, col }); return p; }
/* an indoor room: wall, floor, optional window showing the ground */
function room(t, { wall = '#cdbf9f', floor = '#7b5a3c', fy = 800, win = null } = {}) { C.fillStyle = wall; C.fillRect(0, 0, W, fy); C.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < W; x += 160) C.fillRect(x, 0, 6, fy); C.fillStyle = floor; C.fillRect(0, fy, W, H - fy); C.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -200; x < W; x += 240) { poly([[x, fy], [x + 8, fy], [x - 80, H], [x - 96, H]]); C.fill(); } C.fillStyle = '#5c4129'; C.fillRect(0, fy - 16, W, 16);
  if (win) { const [x, y, w, h] = win; rr(x - 14, y - 14, w + 28, h + 28, 6); fillPath('#f4ecd8', '#8a7a55', 4); C.save(); rr(x, y, w, h, 2); C.clip(); C.fillStyle = grad(0, y, 0, y + h, [[0, '#9fd3ea'], [0.6, '#eef0d2'], [0.61, GRASS], [1, GRASS2]]); C.fillRect(x, y, w, h); C.restore(); C.fillStyle = '#f4ecd8'; C.fillRect(x + w / 2 - 5, y, 10, h); C.fillRect(x, y + h / 2 - 5, w, 10); } }
function bench(x, y, w) { rr(x, y, w, 26, 6); fillPath('#8a6a48', '#5c4129', 4); for (const dx of [40, w - 60]) { rr(x + dx, y + 26, 20, 90, 3); fillPath('#5c4129'); } }

/* ---------- boards and papers ---------- */
/* big team score: "BHARAT 17/5" */
function scoreBig(team, runs, wk, x, y, k, { size = 230, wcol = BAD, w = 820, sub = '', subcol = TAN } = {}) { if (k <= 0) return; const h = size * 1.42 + 86 + (sub ? 50 : 0);
  withT(() => { rr(-w / 2, -h / 2, w, h, 28); fillPath(NAVY, '#2a3a33', 8); rr(-w / 2 + 16, -h / 2 + 16, w - 32, 64, 14); fillPath('#16241d'); text(team, 0, -h / 2 + 50, { font: IF(800, 32), fill: TAN, ls: 8 });
    const yy = -h / 2 + 90 + size * 0.66; if (wk === null) text(String(runs), 0, yy, { font: AF(size), fill: AMB }); else { C.font = AF(size); const wr = C.measureText(String(runs)).width, ws = C.measureText('/').width * 0.8, ww = C.measureText(String(wk)).width, x0 = -(wr + ws + ww) / 2;
      text(String(runs), x0, yy, { font: AF(size), fill: AMB, align: 'left' }); text('/', x0 + wr + ws / 2, yy - 4, { font: AF(size * 0.8), fill: 'rgba(244,236,216,0.5)' }); text(String(wk), x0 + wr + ws, yy, { font: AF(size), fill: wcol, align: 'left' }); }
    if (sub) text(sub, 0, h / 2 - 44, { font: IF(800, 28), fill: subcol, ls: 3 }); }, { x, y, s: k }); }
/* scoreboard list: rows = [[label, value, {col, t0, lcol}]] */
function board(title, rows, t, t0, { x = CX, y = 200, w = 900, rowH = 84, tcol = AMB, step = 0.3, vsize = 54, lsize = 32 } = {}) { const k = pop(t, t0, 0.5); if (k <= 0) return; const h = 92 + rows.length * rowH + 16;
  withT(() => { rr(-w / 2, 0, w, h, 24); fillPath(NAVY, '#2a3a33', 8); rr(-w / 2 + 14, 14, w - 28, 66, 14); fillPath('#16241d'); text(title, 0, 49, { font: IF(800, 30), fill: tcol, ls: 4 });
    rows.forEach(([lab, val, o = {}], i) => { const tt = o.t0 ?? t0 + 0.4 + i * step; const a = fade(t, tt, 0.25); if (a <= 0) return; const yy = 92 + i * rowH + rowH / 2;
      C.save(); C.globalAlpha *= a; if (i) { C.fillStyle = '#22322b'; C.fillRect(-w / 2 + 30, 92 + i * rowH, w - 60, 3); }
      if (o.hl) { rr(-w / 2 + 16, 92 + i * rowH + 5, w - 32, rowH - 8, 10); fillPath('rgba(255,183,3,0.14)'); }
      text(lab, -w / 2 + 44, yy + 2, { font: IF(800, o.lsize || lsize), fill: o.lcol || CR, align: 'left' }); text(String(val), w / 2 - 44, yy + 4, { font: AF(o.vsize || vsize), fill: o.col || AMB, align: 'right' }); C.restore(); }); }, { x, y, s: k }); }
/* newspaper-style card with our own masthead */
function paper(t, t0, { x = CX, y = 420, rot = -0.04, w = 900, mast = 'KAHANI TIMES', date = '', head = [], sub = '', hsize = 84, from = 1 } = {}) { if (t < t0) return; const k = ease('expoOut', (t - t0) / 0.55);
  const h = 150 + head.length * hsize * 1.08 + (sub ? 70 : 0) + 110;
  withT(() => { C.shadowColor = 'rgba(0,0,0,0.45)'; C.shadowBlur = 30; C.shadowOffsetY = 14; rr(-w / 2, -h / 2, w, h, 6); fillPath('#efe6cf'); C.shadowColor = 'transparent';
    text(mast, 0, -h / 2 + 52, { font: AF(50), fill: '#2a241a', ls: 6 }); C.fillStyle = '#2a241a'; C.fillRect(-w / 2 + 30, -h / 2 + 88, w - 60, 5); C.fillRect(-w / 2 + 30, -h / 2 + 98, w - 60, 2);
    if (date) text(date, 0, -h / 2 + 122, { font: IF(700, 22), fill: '#5b5140', ls: 3 });
    head.forEach((l, i) => text(l, 0, -h / 2 + 150 + hsize * 0.6 + i * hsize * 1.08, { font: AF(hsize), fill: '#1c1710' }));
    let yy = -h / 2 + 150 + head.length * hsize * 1.08 + 30; if (sub) { text(sub, 0, yy + 10, { font: IF(800, 30), fill: RED }); yy += 60; }
    C.fillStyle = '#b9ad92'; for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) C.fillRect(-w / 2 + 40 + c * (w / 2 - 20), yy + r * 22, (w / 2 - 70) * (r === 2 ? 0.6 : 1), 9); },
    { x: x + from * (1 - k) * 1200, y, r: rot + (1 - k) * 0.5 * from, s: 0.9 + 0.1 * k }); }
function hbar(lab, val, max, x, y, w, k, { h = 84, col = AMB, fg = G, star = false, vsize = 60 } = {}) { if (k <= 0) return; const e = ease('out', clamp(k)); rr(x, y, w, h, 16); fillPath('rgba(244,236,216,0.12)'); const bw = Math.max(h, w * (val / max) * e); rr(x, y, bw, h, 16); fillPath(col);
  text(lab, x + 24, y + h / 2 + 2, { font: IF(800, 30), fill: fg, align: 'left' }); text(Math.round(val * e) + (star && e >= 1 ? '*' : ''), x + bw - 20, y + h / 2 + 4, { font: AF(vsize), fill: fg, align: 'right' }); }
/* innings bar: runs along a track with wicket flags. marks = [[runs, 'label', t0]] */
function inningsBar(x, y, w, max, runs, marks, t, { col = AMB, h = 34, label = '' } = {}) { rr(x, y, w, h, h / 2); fillPath('rgba(5,24,17,0.85)', '#2a3a33', 4); const bw = Math.max(h, w * clamp(runs / max)); rr(x, y, bw, h, h / 2); fillPath(col);
  if (label) text(label, x, y - 30, { font: IF(800, 24), fill: CR, align: 'left', ls: 2, shadow: ['rgba(0,0,0,0.6)', 6, 0, 2] });
  marks.forEach(([r, lab, t0, c]) => { const a = fade(t, t0 ?? 0, 0.25); if (a <= 0) return; const mx = x + w * r / max; C.save(); C.globalAlpha *= a; C.fillStyle = c || CR; C.fillRect(mx - 2, y - 14, 4, h + 28); chip(lab, mx, y + h + 44, { bg: c === BAD ? RED : INK, fg: '#fff', font: IF(800, 24), h: 44, padX: 16 }); C.restore(); }); }
function coin(x, y, r, spin) { const sx = Math.abs(Math.cos(spin)); withT(() => { C.beginPath(); C.ellipse(0, 0, r * Math.max(0.08, sx), r, 0, 0, TAU); fillPath(Math.cos(spin) > 0 ? '#e9c46a' : '#d4a94a', '#8a6a1f', 5); if (sx > 0.4) text(Math.cos(spin) > 0 ? 'H' : 'T', 0, 3, { font: AF(r * 0.9), fill: '#8a6a1f' }); }, { x, y }); }
function phone(x, y, s, ring = 0, t = 0) { withT(() => { rr(-130, -40, 260, 120, 26); fillPath('#b3202a', '#6e1219', 6); circle(0, 26, 52); fillPath('#f1ead6', '#6e1219', 5); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; circle(Math.cos(a) * 34, 26 + Math.sin(a) * 34, 7); fillPath('#2b2b2b'); } circle(0, 26, 12); fillPath('#b3202a');
    withT(() => { C.beginPath(); C.moveTo(-150, -44); C.quadraticCurveTo(0, -120, 150, -44); C.lineTo(150, -14); C.quadraticCurveTo(110, -6, 96, -40); C.quadraticCurveTo(0, -74, -96, -40); C.quadraticCurveTo(-110, -6, -150, -14); C.closePath(); fillPath('#8f1a22', '#5a0f15', 6); }, { y: -14 - ring * 6, r: ring * Math.sin(t * 60) * 0.07 });
    if (ring) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { C.strokeStyle = `rgba(255,183,3,${0.9 - i * 0.25})`; C.lineWidth = 7; C.lineCap = 'round'; C.beginPath(); C.arc(d * 170, -90, 34 + i * 26 + (t * 60 % 12), d > 0 ? -1.0 : Math.PI - 0.4, d > 0 ? 0.4 : Math.PI + 1.0); C.stroke(); } }, { x, y, s }); }

/* ---------- people ---------- */
function person(o) { return Object.assign({ name: 'P', height: 430, age: 'adult', build: 'average', skin: '#b47b52', hair: { style: 'short', color: '#17100b' }, eyes: '#2a1a10', top: { type: 'shirt', color: WHITE, sleeve: 'short' }, bottom: { type: 'pants', color: WHITE }, shoes: '#f2f2f2', brows: 1.05 }, o); }
function kitOf(col, cap, o = {}) { return person(Object.assign({ top: { type: 'shirt', color: col, sleeve: o.sleeve || 'short' }, bottom: { type: 'pants', color: o.pants || col }, hat: cap ? { type: 'cap', color: cap } : undefined }, o)); }
function battingPose(t, swing = 0, yaw = 1.25, seed = 3) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.legL.kn = p.legR.kn = 0.35; p.handL = p.handR = 'fist';
  p.lean = 0.12 + 0.16 * swing; p.legR.sw = -0.45 * swing; p.armL.sw = p.armR.sw = 0.55 + 0.45 * swing; p.armL.el = p.armR.el = 0.9; return p; }
/* a batter with a bat: sw 0 = backlift, 1 = follow-through; dir 1 faces right, -1 faces left. Returns the hand position. */
function batter(spec, t, x, gy, sc, sw = 0, { expr = 'determined', dir = 1, batO = {} } = {}) { const p = battingPose(t, sw, 1.25 * dir); p.face.expr = expr; drawChar(spec, p, x, gy, sc, { t }); const [hx, hy] = jointPos(spec, p, x, gy, sc, dir > 0 ? 'wriR' : 'wriL'); bat(hx + 6 * dir, hy, dir * (2.4 - sw * 4.9), sc * 0.86, batO); return [hx, hy]; }
function bowlPose(t, k, yaw = 1.25) { const p = MOVES.run(t, { speed: 1.4, yaw }); const e = ease('inOut', clamp((k - 0.55) / 0.45)); if (e > 0) { p.armR.ab = lerp(p.armR.ab, 2.9, e); p.armR.sw = lerp(p.armR.sw, 0.3, e); p.armR.el = lerp(p.armR.el, 0.05, e); p.lean = lerp(p.lean, 0.3, e); p.handR = 'fist'; p.legL.sw = lerp(p.legL.sw, 0.7, e); p.legR.sw = lerp(p.legR.sw, -0.5, e); p.legL.kn = lerp(p.legL.kn, 0.1, e); } return p; }
function sitPose(t, yaw = 0, seed = 1, still = false) { const p = MOVES.idle(still ? 0 : t, { seed }); p.yaw = yaw; p.legL.sw = p.legR.sw = 1.45; p.legL.kn = p.legR.kn = 1.5; p.armL.sw = p.armR.sw = 0.5; p.armL.el = p.armR.el = 0.7; p.lean = 0.06; return p; }
function stand(spec, t, x, gy, sc, { yaw = 0, expr = 'neutral', seed = 1, move = 'idle', o = {} } = {}) { const p = MOVES[move](t, Object.assign({ seed, yaw }, o)); p.yaw = yaw; if (expr) p.face.expr = expr; drawChar(spec, p, x, gy, sc, { t }); return p; }
/* head-and-shoulders close-up inside a round frame */
function portrait(spec, x, y, r, t, { expr = 'neutral', yaw = 0.25, ring = AMB, bg = G3, talk = false } = {}) { C.save(); circle(x, y, r); fillPath(bg); C.clip(); const p = talk ? MOVES.talk(t, { yaw, expr, intensity: 0.5 }) : MOVES.idle(t, { seed: 2 }); p.yaw = yaw; p.face.expr = expr; const sc = r / 105; drawChar(spec, p, x, y + r + spec.height * sc * 0.60, sc, { t }); C.restore(); circle(x, y, r); C.lineWidth = Math.max(6, r * 0.06); C.strokeStyle = ring; C.stroke(); }

/* ---------- frame furniture: logo, chapter tag, captions ---------- */
function cornerLogo(a = 1) { if (a <= 0) return; C.save(); C.globalAlpha *= a; FX.glow(1832, 88, 80, '0,0,0', 0.0); circle(1832, 88, 56); fillPath('rgba(5,24,17,0.55)'); logo(1832, 88, 50); C.restore(); }
function chapterTag(n, title, a = 1) { if (a <= 0 || !title) return; C.save(); C.globalAlpha *= a; C.font = IF(800, 24); const w = C.measureText(title).width + title.length * 2 + 104; rr(40, 44, w, 50, 25); fillPath('rgba(5,24,17,0.78)'); circle(65, 69, 19); fillPath(AMB); text(String(n), 65, 71, { font: IF(900, 22), fill: NAVY }); text(title, 96, 71, { font: IF(800, 24), fill: CR, align: 'left', ls: 2 }); C.restore(); }
function captionText(r, e, a) { if (a <= 0) return; const fr = IF(800, 42), fe = IF(500, 27); const L1 = wrapBal(r, fr, 1500), L2 = wrapBal(e, fe, 1500); C.font = fr; let mw = Math.max(...L1.map(l => C.measureText(l).width)); C.font = fe; mw = Math.max(mw, ...L2.map(l => C.measureText(l).width));
  const h = L1.length * 52 + 8 + L2.length * 35 + 30, w = Math.min(1640, mw + 90), y0 = 1046 - h; C.save(); C.globalAlpha *= a; rr(CX - w / 2, y0, w, h, 20); fillPath('rgba(5,24,17,0.84)');
  L1.forEach((l, k) => text(l, CX, y0 + 15 + 26 + k * 52, { font: fr, fill: '#fff' })); L2.forEach((l, k) => text(l, CX, y0 + 15 + L1.length * 52 + 8 + 17 + k * 35, { font: fe, fill: TAN })); C.restore(); }
function captions(i, t) { const S = SHOT(i), cs = CAPS[i]; for (let k = 0; k < cs.length; k++) { const a0 = S.seg[k][0] - 0.12, a1 = k + 1 < cs.length ? S.seg[k + 1][0] - 0.12 : S.seg[k][1] + 0.5; if (t >= a0 && t < a1) { captionText(cs[k].r, cs[k].e, clamp((t - a0) * 7) * clamp((a1 - t) * 9)); return; } } }
function chapterOf(i) { let c = null; for (const k of Object.keys(CHAPTERS).map(Number).sort((a, b) => a - b)) if (i >= k) c = CHAPTERS[k]; return c; }
/* wrap a shot: draw it, then the corner logo, the chapter tag and the caption */
function shot(i, fn, { tag = true, logoA = 1, vig = 0.28 } = {}) { return t => { fn(t, SHOT(i)); if (vig) vignette(vig); cornerLogo(logoA); const ch = chapterOf(i); if (tag && ch) chapterTag(ch[0], ch[1]); captions(i, t); }; }
/* chapter title card */
function chapterCard(n, title, en) { return t => { bgStripes(t * 40); FX.glow(CX, 500, 700, '255,210,140', 0.16); const k = pop(t, 0.05, 0.5);
  withT(() => { circle(0, -190, 74); fillPath(AMB, NAVY, 8); text(String(n), 0, -184, { font: AF(96), fill: NAVY }); }, { x: CX, y: 520, s: k });
  text('KAHANI KA HISSA', CX, 240, { font: IF(800, 30), fill: TAN, ls: 10, a: fade(t, 0.15) });
  const tw_ = ease('expoOut', (t - 0.25) / 0.6); C.save(); C.beginPath(); C.rect(CX - 900 * tw_, 430, 1800 * tw_, 260); C.clip(); text(title, CX, 540, { font: AF(150), fill: CR, shadow: SH }); C.restore();
  C.fillStyle = RED; C.fillRect(CX - 240 * tw_, 648, 480 * tw_, 10); text(en, CX, 720, { font: IF(700, 40), fill: TAN, a: fade(t, 0.7), ls: 2 }); vignette(0.3); cornerLogo(fade(t, 0.3)); }; }
function endCard(t, u, { q = '', next = '', sub = 'Har gend ke peeche ek kahani' } = {}) { bgStripes(t * 30); FX.glow(520, 430, 520, '255,210,140', 0.2);
  const k = ease('back', u / 0.6); if (k > 0) withT(() => logo(0, 0, 250), { x: 520, y: 400, s: k, r: (1 - k) * 0.6 });
  text('CRICKET KAHANI', 520, 716, { font: AF(96), fill: CR, a: fade(u, 0.3), shadow: SH }); text(sub, 520, 792, { font: IF(700, 34), fill: TAN, a: fade(u, 0.5) });
  const kq = pop(u, 0.5, 0.5); if (kq > 0 && q) withT(() => { rr(-470, -145, 940, 290, 26); fillPath('rgba(5,24,17,0.9)', AMB, 6); text('AAPKI NAZAR MEIN', 0, -100, { font: IF(800, 28), fill: AMB, ls: 4 }); wrap(q, AF(58), 860).forEach((l, i, A) => text(l, 0, 2 + (i - (A.length - 1) / 2) * 66, { font: AF(58), fill: CR })); text('COMMENT MEIN BATAIYE', 0, 106, { font: IF(800, 26), fill: TAN, ls: 3 }); }, { x: 1330, y: 230, s: kq });
  const kn = pop(u, next ? SG(56, 1) : 1e9, 0.5); if (kn > 0) withT(() => { rr(-470, -115, 940, 230, 22); fillPath(RED); text('AGLA EPISODE', -430, -74, { font: IF(800, 28), fill: AMB, align: 'left', ls: 3 }); wrap(next, AF(56), 860).forEach((l, i, A) => text(l, -430, 28 + (i - (A.length - 1) / 2) * 62, { font: AF(56), fill: '#fff', align: 'left' })); }, { x: 1330, y: 530, s: kn });
  const f = pop(u, SG(56, 2), 0.5); if (f > 0) withT(() => { const pu = 1 + 0.04 * Math.sin(t * 7); withT(() => chip('SUBSCRIBE', 0, 0, { bg: CR, fg: RED, font: AF(64), h: 116, padX: 60 }), { s: pu }); }, { x: 1330, y: 770, s: f }); }
function filmBoot() { Promise.all([fetch('timeline.json?' + Date.now()).then(r => r.json()), LOGO.decode(), ...['400 40px Anton', '800 40px InterV', '700 40px InterV', '500 40px InterV', '900 40px InterV', '600 40px InterV'].map(f => document.fonts.load(f))]).then(([tl]) => {
  TL = tl; TL.shot = id => TL.shots.find(s => s.id === id); TL.shots.forEach(s => scene(s.id, s.dur, DRAW_FN[s.id] || (s.kind === 'card' ? chapterCard(...s.ch) : (t => { bgDark(t); text(s.id, CX, 500, { font: AF(200), fill: CR }); })))); window.PAGE_READY = true; }); }
