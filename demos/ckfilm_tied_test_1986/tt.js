/* CRICKET KAHANI film — Tied Test 1986 (Rivalry Files): India v Australia, Madras, 18–22 September 1986. Widescreen 1920x1080.
   tt.js: this film's own cast, places (Chepauk in the heat from behind the arm and side-on, a sepia 1960 ground, a hospital room,
   a team room, a pavilion balcony) and widgets, on top of filmkit.js.
   Players are stylised figures in plain whites with plain caps; no crests, sponsor marks, logos, flags, photos or footage. */
const DRAW_FN = {};
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',') + ')'; };
const nocap = s => Object.assign({}, s, { hat: undefined });
const HK = '#120d09', WHT = '#f3f0e6', ACAP = '#14432c', ICAP = '#1c2f6b', GYC = 840;

/* ---------- timing inside a shot ---------- */
function SEGI(i, t, lead = 0.12) { const S = SHOT(i); let k = 0; for (let j = 1; j < S.seg.length; j++) if (t >= S.seg[j][0] - lead) k = j; const a = k ? S.seg[k][0] - lead : 0, b = k + 1 < S.seg.length ? S.seg[k + 1][0] - lead : S.dur; return [k, t - a, b - a]; }
/* one drawing function per caption segment: f(u, d, k) with u = seconds into the segment, d = its length */
function segs(i, t, fns) { const [k, u, d] = SEGI(i, t); const f = fns[Math.min(k, fns.length - 1)]; f(u, d, k); if (k > 0 && k < fns.length) dim((1 - fade(u, 0, 0.2)) * 0.9, '4,10,8'); }

/* ---------- cast ---------- */
const whites = (o, cap, sleeve = 'short') => person(Object.assign({ top: { type: 'shirt', color: WHT, sleeve }, bottom: { type: 'pants', color: WHT }, shoes: '#f2f2f2', buttons: false, hat: cap ? { type: 'cap', color: cap } : undefined }, o));
const AUSP = (i, o) => whites(Object.assign({ name: 'Australia', height: 432 + (i % 3) * 12, skin: ['#e3b68f', '#d9a57f', '#e8c09c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: ['#5a3a1a', '#3a2a1a', '#8a6a3a'][i % 3] } }, o), ACAP);
const INDP = (i, o) => whites(Object.assign({ name: 'India', height: 424 + (i % 3) * 12, skin: ['#b9825a', '#c08f66', '#a8714c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: HK } }, o), ICAP);
const JONES = AUSP(0, { name: 'Jones', height: 438, hair: { style: 'short', color: '#6b4a26' } });
const BORDER = AUSP(1, { name: 'Border', height: 418, build: 'muscular', beard: 'mustache', beardColor: '#3a2a1a', hair: { style: 'short', color: '#3a2a1a' } });
const BOON = AUSP(2, { name: 'Boon', height: 402, build: 'chubby', beard: 'mustache', beardColor: '#2a1c10', hair: { style: 'short', color: '#2a1c10' } });
const RITCHIE = AUSP(1, { name: 'Ritchie', height: 440, build: 'chubby', hair: { style: 'curly', color: '#7a5a2a' } });
const MATT = AUSP(0, { name: 'Matthews', height: 432, hair: { style: 'long', color: '#b08a4a' } });
const MATTS = person({ name: 'Matthews, sweater', height: 432, skin: '#e3b68f', hair: { style: 'long', color: '#b08a4a' }, top: { type: 'hoodie', color: '#efe7cf' }, hood: false, collar: ACAP, bottom: { type: 'pants', color: WHT }, shoes: '#f2f2f2', hat: { type: 'cap', color: ACAP } });
const BRIGHT = AUSP(1, { name: 'Bright', height: 428, beard: 'full', beardColor: '#4a321a', hair: { style: 'short', color: '#4a321a' } });
const WAUGH = AUSP(2, { name: 'Fielder', height: 430, hair: { style: 'short', color: '#3a2a1a' } });
const SIMP60 = whites({ name: 'Simpson, 1960', height: 428, skin: '#e3b68f', hair: { style: 'side', color: '#3a2a1a' } }, ACAP);
const SIMP86 = person({ name: 'Simpson, 1986', height: 425, age: 'elder', skin: '#e0b089', hair: { style: 'side', color: '#c9c4ba' }, top: { type: 'shirt', color: '#1f5a3c', sleeve: 'short' }, collar: '#e9c46a', buttons: false, bottom: { type: 'pants', color: '#e9e4d4' }, shoes: '#f2f2f2' });
const KAPIL = INDP(0, { name: 'Kapil Dev', height: 452, build: 'muscular', beard: 'mustache', beardColor: HK, hair: { style: 'curly', color: HK } });
const GAVASKAR = INDP(1, { name: 'Gavaskar', height: 392, hair: { style: 'curly', color: HK } });
const SRIK = INDP(2, { name: 'Srikkanth', height: 428, beard: 'mustache', beardColor: HK });
const AMAR = INDP(0, { name: 'Amarnath', height: 436, hair: { style: 'side', color: HK } });
const AZHAR = INDP(1, { name: 'Azharuddin', height: 446, build: 'slim', hair: { style: 'short', color: HK } });
const SHASTRI = INDP(2, { name: 'Shastri', height: 462, beard: 'mustache', beardColor: HK, hair: { style: 'side', color: HK } });
const PANDIT = INDP(0, { name: 'Pandit', height: 414 });
const CHETAN = INDP(1, { name: 'Chetan Sharma', height: 410, hair: { style: 'curly', color: HK } });
const MORE = INDP(2, { name: 'More', height: 398 });
const YADAV = INDP(0, { name: 'Yadav', height: 432, beard: 'mustache', beardColor: HK });
const MANI = whites({ name: 'Maninder Singh', height: 440, build: 'slim', skin: '#c08f66', beard: 'stubble', hair: { style: 'short', color: HK }, hat: { type: 'turban', color: ICAP } });
const UMPV = person({ name: 'Umpire', height: 428, skin: '#b47b52', hair: { style: 'short', color: '#2a1c10' }, glasses: '#2b2b2b', top: { type: 'coat', color: '#f6f6f2' }, shirt: '#dfe4ea', bottom: { type: 'pants', color: '#22262b' }, shoes: '#22262b', hat: { type: 'cap', color: '#f6f6f2' } });
const UMPD = person({ name: 'Umpire 2', height: 440, skin: '#c08f66', hair: { style: 'short', color: '#3a2a1a' }, beard: 'mustache', beardColor: '#3a2a1a', top: { type: 'coat', color: '#f6f6f2' }, shirt: '#dfe4ea', bottom: { type: 'pants', color: '#22262b' }, shoes: '#22262b', hat: { type: 'cap', color: '#f6f6f2' } });
const WIP = (i, o) => whites(Object.assign({ name: 'West Indies', height: 440 + (i % 3) * 14, skin: ['#6b4630', '#7d5236', '#5c3a26'][i % 3], hair: { style: ['short', 'curly', 'short'][i % 3], color: '#120c08' } }, o), '#6d1f2b');
const HALL = WIP(0, { name: 'Hall', height: 470, build: 'muscular' });
const A60 = i => whites({ name: 'Australia 1960', height: 430 + (i % 3) * 10, skin: ['#e3b68f', '#d9a57f', '#e8c09c'][i % 3], hair: { style: ['side', 'short', 'side'][i % 3], color: ['#3a2a1a', '#5a3a1a', '#2a1c10'][i % 3] } }, ACAP);

/* ---------- small parts ---------- */
function tag(str, x, y, a = 1, { bg = INK, fg = CR, size = 28 } = {}) { chip(str, x, y, { bg, fg, font: IF(800, size), h: size + 26, padX: 20, a }); }
function heading(str, y, a = 1, { size = 100, col = CR, line = RED } = {}) { if (a <= 0) return; text(str, CX, y, { font: AF(size), fill: col, shadow: SH, a }); if (line) { C.save(); C.globalAlpha = a; C.fillStyle = line; C.fillRect(CX - 260, y + size * 0.62, 520, 10); C.restore(); } }
function shadowAt(x, y, w, a = 0.28) { C.fillStyle = `rgba(0,0,0,${a})`; C.beginPath(); C.ellipse(x, y, w, w * 0.13, 0, 0, TAU); C.fill(); }
function standing(spec, t, x, gy, sc, { yaw = 0, expr = 'neutral', seed = 1, head = 0, lean = null } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; if (head) p.head.pitch = head; if (lean !== null) p.lean = lean; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); return p; }
function walker(spec, t, x, gy, sc, { dir = 1, speed = 1, expr = 'neutral' } = {}) { const p = MOVES.walk(t, { speed, yaw: dir * Math.PI / 2 }); p.face.expr = expr; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); return p; }
function batUp(spec, t, x, gy, sc, { dir = 1 } = {}) { const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.2 * dir; p.armR.ab = 2.5; p.armR.sw = 0.15; p.armR.el = 0.2; p.handR = 'fist'; p.face.expr = 'happy'; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); const [hx_, hy_] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(hx_, hy_, Math.PI + 0.2, sc * 0.86); }
function bubbleAt(str, x, y, k, o = {}) { bubble(str, x, y, k, Object.assign({ size: 46, maxW: 640, font: IF(800, 46), tailX: -120, tailY: 120 }, o)); }
/* the balls of an over as round counters: arr = [[label, colour]] */
function ballDots(x, y, arr, t, t0, step = 0.3, r = 40) { arr.forEach(([lab, col], i) => { const k = pop(t, t0 + i * step, 0.3); if (k <= 0) return; withT(() => { circle(0, 0, r); fillPath(col, CR, 5); text(lab, 0, 3, { font: AF(r * 1.05), fill: col === AMB || col === CR ? NAVY : '#fff' }); }, { x: x + i * (r * 2 + 22), y, s: k }); }); }
/* "X RUN · Y GEND" equation card */
function needCard(runs, balls, x, y, k, { extra = '', w = 760 } = {}) { card(k, x, y, w, extra ? 250 : 200, () => { text('JEET KE LIYE', 0, extra ? -88 : -62, { font: IF(800, 28), fill: TAN, ls: 6 }); text(runs + ' RUN', -w / 4, extra ? -8 : 22, { font: AF(108), fill: AMB }); text('·', 0, extra ? -14 : 16, { font: AF(100), fill: CR }); text(balls + ' GEND', w / 4, extra ? -8 : 22, { font: AF(108), fill: CR }); if (extra) text(extra, 0, 86, { font: IF(800, 30), fill: BAD, ls: 4 }); }, { stroke: AMB }); }
/* persistent strip for the last over: the six balls and what is needed */
function overHud(done, runs, balls, a = 1) { if (a <= 0) return; C.save(); C.globalAlpha *= a; rr(560, 112, 800, 108, 22); fillPath('rgba(5,24,17,0.88)', '#2a3a33', 5); text('AAKHRI OVER', 600, 142, { font: IF(800, 22), fill: TAN, align: 'left', ls: 4 });
  for (let i = 0; i < 6; i++) { const d = done[i]; circle(626 + i * 62, 186, 23); fillPath(d ? d[1] : 'rgba(244,236,216,0.12)', d ? CR : 'rgba(244,236,216,0.35)', 3); if (d) text(d[0], 626 + i * 62, 188, { font: AF(26), fill: d[1] === AMB || d[1] === CR ? NAVY : '#fff' }); }
  text(runs + ' RUN', 1120, 152, { font: AF(46), fill: AMB }); text(balls + ' GEND', 1120, 196, { font: IF(800, 26), fill: CR, ls: 2 }); text('MATTHEWS', 1320, 142, { font: IF(800, 20), fill: TAN, align: 'right', ls: 2 }); C.restore(); }
const DOT = ['•', '#5c6a64'], TWO = ['2', AMB], ONE = ['1', AMB], WKT = ['W', RED];
function outCard(k, x, y, name, sub, col = BAD, w = 620) { card(k, x, y, w, 150, () => { text(name, -w / 2 + 40, -16, { font: AF(56), fill: CR, align: 'left' }); text(sub, -w / 2 + 40, 40, { font: IF(800, 26), fill: col, align: 'left', ls: 3 }); if (col === BAD) cross(w / 2 - 70, 0, 26); else tick(w / 2 - 70, 2, 26); }, { stroke: col === BAD ? '#7a2a30' : col }); }
function thermo(x, y, s, k, label) { withT(() => { rr(-22, -230, 44, 300, 22); fillPath('#f4f1e8', '#2b2d42', 6); circle(0, 96, 52); fillPath('#f4f1e8', '#2b2d42', 6); const hh = 250 * clamp(k); rr(-11, 70 - hh, 22, hh + 10, 11); fillPath(RED); circle(0, 96, 38); fillPath(RED); for (let i = 0; i < 6; i++) { C.fillStyle = '#2b2d42'; C.fillRect(26, -200 + i * 46, 18, 4); } if (label) text(label, 110, -150, { font: AF(120), fill: AMB, align: 'left', shadow: SH }); }, { x, y, s }); }
function sun(x, y, r, t) { FX.glow(x, y, r * 4.2, '255,220,140', 0.5); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.25; C.strokeStyle = 'rgba(255,214,120,0.75)'; C.lineWidth = 10; C.lineCap = 'round'; C.beginPath(); C.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); C.lineTo(x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75); C.stroke(); } circle(x, y, r); fillPath('#ffe08a', '#f4a52a', 6); }
function heatHaze(t, y0, y1, a = 0.16) { C.save(); C.strokeStyle = `rgba(255,240,200,${a})`; C.lineWidth = 5; for (let i = 0; i < 9; i++) { const y = lerp(y0, y1, i / 8); C.beginPath(); for (let x = 0; x <= W; x += 60) { const yy = y + Math.sin(x * 0.012 + t * 2.2 + i * 1.3) * 9; x ? C.lineTo(x, yy) : C.moveTo(x, yy); } C.stroke(); } C.restore(); }
function sweat(x, y, t, n = 3) { for (let i = 0; i < n; i++) { const k = (t * 0.9 + i / n) % 1; C.save(); C.globalAlpha = 0.95 * (1 - k); C.fillStyle = '#9fd8ff'; C.beginPath(); C.ellipse(x + (i - (n - 1) / 2) * 46 + Math.sin(i * 3) * 8, y + k * 90, 8, 12, 0, 0, TAU); C.fill(); C.restore(); } }
function arrowR(x0, y, x1, col = AMB, a = 1) { C.save(); C.globalAlpha *= a; C.strokeStyle = col; C.lineWidth = 14; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x0, y); C.lineTo(x1, y); C.moveTo(x1 - 36, y - 36); C.lineTo(x1, y); C.lineTo(x1 - 36, y + 36); C.stroke(); C.restore(); }
function palm(x, y, s, sway = 0, col = '#2e6b3f') { C.strokeStyle = '#5a4026'; C.lineWidth = 16 * s; C.lineCap = 'round'; C.beginPath(); C.moveTo(x, y); C.quadraticCurveTo(x + 20 * s, y - 130 * s, x + 6 * s, y - 250 * s); C.stroke(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.52 + sway * 0.05; C.strokeStyle = i % 2 ? col : shade(col, 0.15); C.lineWidth = 14 * s; C.beginPath(); C.moveTo(x + 6 * s, y - 250 * s); C.quadraticCurveTo(x + 6 * s + Math.cos(a) * 80 * s, y - 250 * s + Math.sin(a) * 80 * s - 30 * s, x + 6 * s + Math.cos(a) * 150 * s, y - 250 * s + Math.sin(a) * 150 * s + 40 * s); C.stroke(); } }
/* an old manual scoreboard: black board, white painted figures. rows = [[label, value, t0]] */
function manualBoard(title, rows, t, t0, { x = CX, y = 150, w = 860, rowH = 110, vsize = 84 } = {}) { const k = pop(t, t0, 0.5); if (k <= 0) return; const h = 96 + rows.length * rowH + 20;
  withT(() => { rr(-w / 2 - 14, -14, w + 28, h + 28, 10); fillPath('#5a4026', '#2e1c10', 6); rr(-w / 2, 0, w, h, 4); fillPath('#16181a'); text(title, 0, 50, { font: AF(48), fill: '#f4f1e8', ls: 4 }); C.fillStyle = '#f4f1e8'; C.fillRect(-w / 2 + 30, 88, w - 60, 4);
    rows.forEach(([lab, val, tt, col], i) => { const a = fade(t, tt ?? t0 + 0.4 + i * 0.35, 0.25); if (a <= 0) return; const yy = 96 + i * rowH + rowH / 2 + 6; C.save(); C.globalAlpha *= a; text(lab, -w / 2 + 40, yy, { font: AF(46), fill: '#d9d4c4', align: 'left', ls: 2 }); rr(w / 2 - 300, yy - vsize * 0.6, 262, vsize * 1.2, 6); fillPath('#0c0d0e', '#3a3d40', 3); text(String(val), w / 2 - 169, yy + 3, { font: AF(vsize), fill: col || '#f4f1e8' }); C.restore(); }); }, { x, y, s: k }); }

/* ---------- places ---------- */
/* Chepauk in the heat, from behind the bowler's arm: hazy sky, a low sun, big open concrete stands, palms. ph 0 = midday glare, 1 = late-afternoon gold. Returns the ground line. */
function chepauk(t, { gy = 540, ph = 0, cheer = 0, fill = 0.9, seed = 6, pitch = true, sunA = 1 } = {}) { C.fillStyle = grad(0, 0, 0, 620, [[0, mixc('#7fb6d8', '#e9a060', ph)], [1, mixc('#f6ecc8', '#f8d79a', ph)]]); C.fillRect(0, 0, W, H);
  if (sunA) sun(lerp(1480, 1640, ph), lerp(150, 250, ph), 58, t); for (const [x, s] of [[70, 1.0], [300, 0.85], [1640, 0.9], [1850, 1.05]]) palm(x, gy - 300, s, Math.sin(t * 1.1 + x), mixc('#3a7a48', '#4a6a34', ph));
  C.fillStyle = mixc('#b9b3a2', '#c9a880', ph); C.fillRect(0, gy - 330, W, 30); C.fillStyle = mixc('#8f9a94', '#a8906c', ph); C.fillRect(0, gy - 304, W, 14); dayCrowd(gy - 262, 4, t, seed, fill, { bg: mixc('#5f6b64', '#6f5f4a', ph), cheer, P: ['#f4f1e8', '#e8e1d0', '#d9c27a', '#c9a27a', '#9b3a3a', '#3b6b8a', '#f4f1e8'] });
  C.fillStyle = mixc('#d7d2c2', '#e3c9a0', ph); C.fillRect(0, gy - 132, W, 16); dayCrowd(gy - 96, 3, t, seed + 9, fill, { bg: mixc('#66736b', '#75654e', ph), cheer, P: ['#f4f1e8', '#e8e1d0', '#d9c27a', '#c9a27a', '#9b3a3a', '#3b6b8a', '#f4f1e8'] });
  for (let x = 160; x < W; x += 320) { C.fillStyle = mixc('#a7ada8', '#b89a72', ph); C.fillRect(x, gy - 330, 14, 320); }
  C.fillStyle = '#efe9d6'; C.fillRect(0, gy - 12, W, 14); grassBands(gy, 7); if (pitch) { C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath('#dcc890'); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); }
  tint(`rgba(255,${Math.round(lerp(236, 196, ph))},${Math.round(lerp(190, 120, ph))},${lerp(0.10, 0.18, ph)})`); heatHaze(t, gy + 8, gy + 90, 0.14); return gy; }
/* Chepauk side-on: the stand behind, the pitch strip at gy */
function chepaukSide(t, { gy = 810, ph = 0, cheer = 0, fill = 0.9, seed = 14 } = {}) { C.fillStyle = grad(0, 0, 0, 520, [[0, mixc('#7fb6d8', '#e9a060', ph)], [1, mixc('#f6ecc8', '#f8d79a', ph)]]); C.fillRect(0, 0, W, H);
  for (const [x, s] of [[110, 0.95], [1810, 1.0]]) palm(x, 250, s, Math.sin(t * 1.1 + x), mixc('#3a7a48', '#4a6a34', ph));
  C.fillStyle = mixc('#b9b3a2', '#c9a880', ph); C.fillRect(0, 176, W, 30); dayCrowd(244, 6, t, seed, fill, { bg: mixc('#5f6b64', '#6f5f4a', ph), cheer, P: ['#f4f1e8', '#e8e1d0', '#d9c27a', '#c9a27a', '#9b3a3a', '#3b6b8a', '#f4f1e8'] }); C.fillStyle = '#efe9d6'; C.fillRect(0, 462, W, 18);
  C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = '#dcc890'; C.fillRect(0, gy, W, 96); C.fillStyle = 'rgba(0,0,0,0.08)'; C.fillRect(0, gy + 96, W, 8);
  tint(`rgba(255,${Math.round(lerp(236, 196, ph))},${Math.round(lerp(190, 120, ph))},${lerp(0.10, 0.18, ph)})`); return gy; }
/* a 1960 ground drawn like an old photograph: a low timber stand, a picket fence, everything in sepia */
function oldGround(t, { gy = 540, cheer = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 620, [[0, '#cdb98f'], [1, '#efe2bd']]); C.fillRect(0, 0, W, H); treeLine(gy - 150, 9, 17);
  rr(520, gy - 330, 880, 240, 4); fillPath('#8a7352', '#4f3f2a', 5); poly([[500, gy - 330], [960, gy - 410], [1420, gy - 330]]); fillPath('#6b5638', '#4f3f2a', 5); dayCrowd(gy - 286, 4, t, 51, 0.92, { x0: 540, x1: 1380, bg: '#5c4b34', cheer, P: ['#efe6cf', '#d9c9a0', '#b9a57a', '#8a7352', '#efe6cf'] });
  dayCrowd(gy - 84, 2, t, 61, 0.8, { bg: '#6b5a40', cheer, P: ['#efe6cf', '#d9c9a0', '#b9a57a', '#8a7352', '#efe6cf'] }); C.fillStyle = '#efe6cf'; for (let x = 0; x < W; x += 28) C.fillRect(x, gy - 34, 12, 36);
  C.fillStyle = '#9a8a5c'; C.fillRect(0, gy, W, H - gy); for (let i = 0; i < 7; i++) if (i % 2) { C.fillStyle = '#8f7f52'; C.fillRect(0, gy + i * 77, W, 77); } C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath('#d9c79a'); return gy; }
function oldSide(t, { gy = 810, cheer = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 520, [[0, '#cdb98f'], [1, '#efe2bd']]); C.fillRect(0, 0, W, H); treeLine(330, 7, 17); dayCrowd(386, 3, t, 71, 0.85, { bg: '#6b5a40', cheer, P: ['#efe6cf', '#d9c9a0', '#b9a57a', '#8a7352', '#efe6cf'] }); C.fillStyle = '#efe6cf'; for (let x = 0; x < W; x += 28) C.fillRect(x, 452, 12, 30);
  C.fillStyle = '#9a8a5c'; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = '#8f7f52'; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = '#d9c79a'; C.fillRect(0, gy, W, 96); return gy; }
/* sepia wash + frame for the 1960 scenes */
function sepia(a = 0.3) { tint(`rgba(112,78,36,${a})`); C.strokeStyle = 'rgba(40,26,10,0.55)'; C.lineWidth = 26; C.strokeRect(13, 13, W - 26, H - 26); }
/* a hospital room at night: bed, drip stand, window with a moon */
function ward(t, { fy = 800 } = {}) { C.fillStyle = '#c5d2d0'; C.fillRect(0, 0, W, fy); C.fillStyle = '#aebdbb'; C.fillRect(0, fy - 240, W, 240); C.fillStyle = '#7f8f8c'; C.fillRect(0, fy, W, H - fy); C.fillStyle = '#93a3a0'; C.fillRect(0, fy, W, 14);
  rr(1340, 130, 330, 280, 6); fillPath('#f4f1e8', '#7f8f8c', 6); C.fillStyle = '#0f1a36'; C.fillRect(1356, 146, 298, 248); circle(1560, 220, 40); fillPath('#e9edf7'); C.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 12; i++) C.fillRect(1366 + hash(i * 3.1) * 280, 152 + hash(i * 7.7) * 230, 3, 3); C.fillStyle = '#f4f1e8'; C.fillRect(1500, 146, 8, 248);
  dim(0.18, '8,16,40'); return fy; }
function bed(x, fy, s = 1) { withT(() => { rr(-330, -150, 660, 26, 8); fillPath('#e9eef2', '#7f8f8c', 4); rr(-330, -124, 660, 60, 6); fillPath('#f8fafb', '#9aa8a6', 4); rr(-350, -260, 30, 260, 8); fillPath('#d9e0e2', '#7f8f8c', 4); rr(320, -190, 30, 190, 8); fillPath('#d9e0e2', '#7f8f8c', 4); rr(-300, -196, 150, 56, 22); fillPath('#ffffff', '#9aa8a6', 4); rr(-130, -178, 440, 70, 26); fillPath('#8fb6c9', '#5f8496', 4); for (const dx of [-310, 300]) { rr(dx, -64, 16, 64, 3); fillPath('#7f8f8c'); } }, { x, y: fy, s }); }
function dripStand(x, fy, s, t) { withT(() => { C.fillStyle = '#9aa3a0'; C.fillRect(-5, -520, 10, 520); C.fillRect(-70, -8, 140, 10); C.fillRect(-60, -520, 120, 8); rr(-100, -510, 70, 110, 14); fillPath('rgba(210,235,250,0.92)', '#7f8f8c', 4); C.fillStyle = 'rgba(120,190,235,0.85)'; C.fillRect(-94, -470, 58, 64); C.strokeStyle = '#b9d9ee'; C.lineWidth = 5; C.beginPath(); C.moveTo(-65, -400); C.quadraticCurveTo(-70, -260, -190, -168); C.stroke(); const k = (t * 0.8) % 1; C.fillStyle = `rgba(120,190,235,${1 - k})`; C.beginPath(); C.ellipse(-65, -396 + k * 60, 6, 9, 0, 0, TAU); C.fill(); }, { x, y: fy, s }); }
/* a plain team room: wall, floor, a window, a table */
function teamRoom(t, { fy = 770 } = {}) { room(t, { wall: '#d4c8a8', floor: '#6f5a44', fy, win: [1420, 150, 300, 220] }); for (let i = 0; i < 4; i++) { const x = 120 + i * 200; rr(x, 210, 170, 400, 6); fillPath('#8f8672', '#5f5848', 5); circle(x + 140, 400, 7); fillPath('#d9d4c4'); } bench(150, fy - 116, 640); return fy; }
/* a pavilion balcony seen from the ground: rail, awning, dressing-room door */
function balcony(t, { ph = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 500, [[0, mixc('#7fb6d8', '#e9a060', ph)], [1, mixc('#f6ecc8', '#f8d79a', ph)]]); C.fillRect(0, 0, W, H); C.fillStyle = '#d9cdb0'; C.fillRect(0, 230, W, 600); C.fillStyle = '#b9ad90'; for (let x = 0; x < W; x += 240) C.fillRect(x, 230, 8, 600);
  poly([[0, 150], [W, 150], [W, 250], [0, 250]]); fillPath('#8c3b30'); for (let x = 0; x < W; x += 120) { C.fillStyle = x / 120 % 2 ? '#f1ead6' : '#8c3b30'; C.fillRect(x, 150, 120, 100); } C.fillStyle = 'rgba(0,0,0,0.18)'; C.fillRect(0, 250, W, 22);
  rr(820, 330, 280, 400, 4); fillPath('#5a4026', '#2e1c10', 6); rr(846, 356, 228, 180, 4); fillPath('#2a2f33'); C.fillStyle = '#c9c0a4'; C.fillRect(0, 730, W, 22); for (let x = 20; x < W; x += 64) { C.fillStyle = '#efe6cf'; C.fillRect(x, 752, 14, 120); } C.fillStyle = '#efe6cf'; C.fillRect(0, 740, W, 18); C.fillRect(0, 860, W, 16); C.fillStyle = '#6f6a5c'; C.fillRect(0, 876, W, H - 876); return 742; }
function bgWarm(t) { C.fillStyle = grad(0, 0, 0, H, [[0, '#2a1a10'], [0.5, '#5a3a1c'], [1, '#22140c']]); C.fillRect(0, 0, W, H); FX.glow(CX, 460, 800, '255,200,120', 0.2); }

/* ---------- reusable action: one ball seen side-on (bowler from the left, batter on the right) ----------
   out: 'block' | 'hit' | 'pad' | 'bowled' | 'catch'. Returns {hit: time of contact, bx, gy}. Times are seconds into the segment. */
function delivery(u, t, gy, bowler, striker, { out = 'block', t0 = 0.3, run = 1.0, fl = 0.5, to = [1800, 120], arc = 150, exprOut = 'sad', ump = null, sepiaBall = false, spin = true, bcol = RED, x0 = 160, x1 = 560, bx = 1340, sc = 1.0 } = {}) {
  const rel = t0 + run, hit = rel + fl, kk = clamp((u - t0) / run), px = lerp(x0, x1, ease('out', kk));
  stumpSet(x1 + 170, gy + 30, 0.9 * sc, { t }); if (ump) { const p = MOVES.idle(t, { seed: 9 }); p.yaw = 0.2; if (ump.up !== undefined && u > ump.up) { const e = ease('out', clamp((u - ump.up) / 0.35)); p.armR.ab = 2.75 * e; p.armR.el = 0.1; p.handR = 'point'; } shadowAt(x1 + 300, gy + 24, 60); drawChar(ump.spec || UMPV, p, x1 + 300, gy + 20, 0.95 * sc, { t }); }
  { const p = u < t0 ? MOVES.idle(t, { seed: 2 }) : spin ? (() => { const q = MOVES.walk(t * 1.2, { speed: 1.1, yaw: 1.25 }); const e = ease('inOut', clamp((kk - 0.55) / 0.45)); q.armR.ab = lerp(q.armR.ab, 2.7, e); q.armR.el = lerp(q.armR.el, 0.1, e); q.handR = 'fist'; return q; })() : bowlPose(t, kk, 1.25); p.yaw = 1.25; if (out === 'pad' && u > hit + 0.25) { p.armL.ab = p.armR.ab = 2.6; p.armL.el = p.armR.el = 0.2; p.face.expr = 'shout'; } shadowAt(px, gy + 34, 60); drawChar(bowler, p, px, gy + 30, 0.95 * sc, { t }); }
  const sw = out === 'hit' || out === 'catch' ? (u > hit - 0.12 ? clamp((u - hit + 0.12) / 0.25) : 0) : out === 'block' ? (u > hit - 0.15 ? 0.32 * clamp((u - hit + 0.15) / 0.2) : 0) : out === 'pad' ? (u > hit - 0.1 ? 0.18 * clamp((u - hit + 0.1) / 0.2) : 0) : (u > hit - 0.1 ? 0.7 * clamp((u - hit + 0.1) / 0.3) : 0);
  stumpSet(bx + 120, gy + 30, 0.9 * sc, { t: u, hitT: out === 'bowled' ? hit + 0.02 : 1e9 }); shadowAt(bx, gy + 34, 60); batter(striker, t, bx, gy + 30, 1.0 * sc, sw, { dir: -1, expr: u > hit + 0.1 && (out === 'pad' || out === 'bowled' || out === 'catch') ? exprOut : 'determined' });
  const pb = [px + 44, gy - 350 * sc], pc = out === 'bowled' ? [bx + 112, gy - 40] : out === 'pad' ? [bx - 34, gy - 70] : [bx - 70, gy - 96];
  if (u >= rel && u < hit) ballFly(u, rel, fl, pb, pc, { arc: spin ? 70 : -30, r: 12, col: bcol });
  else if (u >= hit) { if (out === 'hit' || out === 'catch') ballFly(u, hit, out === 'catch' ? 1.0 : 0.9, pc, to, { arc, r: 13, col: bcol, keep: out === 'catch' }); else if (out === 'block') ballFly(u, hit, 0.6, pc, [bx - 230, gy + 60], { arc: 20, r: 12, col: bcol, keep: true }); else if (out === 'pad') ballFly(u, hit, 0.5, pc, [bx - 150, gy + 60], { arc: 30, r: 12, col: bcol, keep: true }); }
  return { hit, px, bx }; }

/* ---------- top-down plan of the ground for the pitch maps ---------- */
function planGround(cx = CX, a = 1) { C.save(); C.globalAlpha *= a; bgDark(0, { speed: 0 }); const g = topGround(cx, 480, 600, 350, { pl: 150, pw: 40 }); C.restore(); return g; }

/* ---------- the end card ---------- */
function endCardK(t, i, { q = '', next = [], sub = 'Har gend ke peeche ek kahani' } = {}) { bgStripes(t * 30); FX.glow(520, 430, 520, '255,210,140', 0.2);
  const k = ease('back', t / 0.6); if (k > 0) withT(() => logo(0, 0, 250), { x: 520, y: 400, s: k, r: (1 - k) * 0.6 });
  text('CRICKET KAHANI', 520, 716, { font: AF(96), fill: CR, a: fade(t, 0.3), shadow: SH }); text(sub, 520, 792, { font: IF(700, 34), fill: TAN, a: fade(t, 0.5) });
  const kq = pop(t, 0.5, 0.5); if (kq > 0 && q) withT(() => { rr(-470, -150, 940, 300, 26); fillPath('rgba(5,24,17,0.9)', AMB, 6); text('AAPKA JAWAAB', 0, -106, { font: IF(800, 28), fill: AMB, ls: 4 }); wrap(q, AF(54), 860).forEach((l, j, A) => text(l, 0, 0 + (j - (A.length - 1) / 2) * 62, { font: AF(54), fill: CR })); text('COMMENT MEIN BATAIYE', 0, 112, { font: IF(800, 26), fill: TAN, ls: 3 }); }, { x: 1330, y: 230, s: kq });
  const kn = pop(t, SG(i, 1), 0.5); if (kn > 0) withT(() => { rr(-470, -135, 940, 270, 22); fillPath(RED); text('AGLA EPISODE', -430, -96, { font: IF(800, 28), fill: AMB, align: 'left', ls: 3 }); next.forEach((l, j) => text(l, -430, -30 + j * 62, { font: AF(j ? 40 : 60), fill: '#fff', align: 'left' })); }, { x: 1330, y: 545, s: kn });
  const f = pop(t, SG(i, 2), 0.5); if (f > 0) withT(() => { const pu = 1 + 0.04 * Math.sin(t * 7); withT(() => chip('SUBSCRIBE', 0, 0, { bg: CR, fg: RED, font: AF(64), h: 116, padX: 60 }), { s: pu }); }, { x: 1330, y: 800, s: f }); }
