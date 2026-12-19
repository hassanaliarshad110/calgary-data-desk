/* CRICKET KAHANI film — Kohli: Last Dance, Ep 1: the night an 18-year-old grew up. Widescreen 1920x1080.
   kld.js: this film's own cast, places (a Delhi lane by night and day, the academy nets, a winter first-class ground, a dressing room,
   a tropical ground, a floodlit arena) and widgets, on top of filmkit.js.
   Players are stylised figures in plain whites or plain coloured kits; no crests, sponsor marks, logos, flags, photos or footage.
   A quiet film: where the story is heavy the picture stays still and there are no stamps, flashes or confetti. */
const DRAW_FN = {};
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',') + ')'; };
const nocap = s => Object.assign({}, s, { hat: undefined });
const HK = '#120d09', WHT = '#f1efe6', DCAP = '#1a2a52', KCAP = '#7a1f2b';
const U19 = '#58a6e8', U19D = '#2c64b8', NZK = '#1f2226', SAK = '#1f7a4d', INDK = '#2f7fd6', INDD = '#1d4f9c', SLK = '#1c2f80', SLY = '#f2c230';

/* ---------- cast ---------- */
const whites = (o, cap) => person(Object.assign({ top: { type: 'shirt', color: WHT, sleeve: 'short' }, bottom: { type: 'pants', color: WHT }, shoes: '#f2f2f2', buttons: false, hat: cap ? { type: 'cap', color: cap } : undefined }, o));
const kit = (col, cap, collar, o) => kitOf(col, cap, Object.assign({ collar, shoes: '#f2f2f2', buttons: false }, o));
const VKS = { skin: '#c08a5e', hair: { style: 'spiky', color: HK } };
const VK9 = person(Object.assign({ name: 'Virat, nine', height: 285, age: 'kid', build: 'chubby', top: { type: 'shirt', color: '#e8643c', sleeve: 'short' }, bottom: { type: 'shorts', color: '#2b3a55' }, buttons: false }, VKS));
const VK9W = whites(Object.assign({ name: 'Virat, nine, whites', height: 285, age: 'kid', build: 'chubby' }, VKS));
const VK14 = whites(Object.assign({ name: 'Virat, teen', height: 360, age: 'teen' }, VKS));
const VK = whites(Object.assign({ name: 'Virat, 18', height: 425 }, VKS));
const VKC = whites(Object.assign({ name: 'Virat, 18, cap', height: 425 }, VKS), DCAP);
const VKH = person(Object.assign({ name: 'Virat at home', height: 425, top: { type: 'hoodie', color: '#5c6470' }, bottom: { type: 'pants', color: '#2a2d36' }, shoes: '#d9d9d9' }, VKS));
const VKU = kit(U19, U19D, '#f4f1e8', Object.assign({ name: 'Virat, U19', height: 430 }, VKS));
const VKI = kit(INDK, INDD, '#f28c28', Object.assign({ name: 'Virat, India', height: 435, beard: 'stubble' }, VKS));
const VK27 = kit(INDK, INDD, '#f28c28', Object.assign({ name: 'Virat today', height: 438, beard: 'stubble' }, VKS, { hat: undefined }));
const PREM = person({ name: 'Father', height: 445, skin: '#b9825a', hair: { style: 'side', color: '#1b140e' }, beard: 'mustache', beardColor: '#1b140e', top: { type: 'shirt', color: '#dfe4ea', sleeve: 'long' }, bottom: { type: 'pants', color: '#3a3f4a' }, shoes: '#2b2b2b' });
const SAROJ = person({ name: 'Mother', height: 395, skin: '#c99468', hair: { style: 'bun', color: '#1b140e' }, lashes: true, top: { type: 'kurta', color: '#8c3b5e' }, bottom: { type: 'shalwar', color: '#e9dcc0' }, shoes: '#6b3a2a' });
const BRO = person({ name: 'Brother', height: 372, age: 'teen', skin: '#c08a5e', hair: { style: 'short', color: HK }, top: { type: 'shirt', color: '#3f7a6a', sleeve: 'short' }, bottom: { type: 'pants', color: '#2b3a55' }, buttons: false });
const COACH = person({ name: 'Coach', height: 438, skin: '#b47b52', hair: { style: 'short', color: '#1b140e' }, beard: 'mustache', beardColor: '#1b140e', top: { type: 'shirt', color: '#2f6f4f', sleeve: 'short' }, bottom: { type: 'pants', color: '#22262b' }, shoes: '#f2f2f2', buttons: false, hat: { type: 'cap', color: '#f4f1e8' } });
const SHADOW = person({ name: 'Someone', height: 440, skin: '#222', hair: { style: 'short', color: '#111' }, top: { type: 'coat', color: '#222' }, bottom: { type: 'pants', color: '#222' }, shoes: '#111' });
const MANHAS = whites({ name: 'Captain', height: 445, skin: '#c99468', hair: { style: 'short', color: '#1b120c' } }, DCAP);
const CHAUHAN = person({ name: 'Team coach', height: 432, age: 'elder', skin: '#c99468', hair: { style: 'side', color: '#b9b4aa' }, glasses: '#2b2b2b', top: { type: 'shirt', color: '#e9eef2', sleeve: 'long' }, bottom: { type: 'pants', color: '#3d4452' }, shoes: '#2b2b2b' });
const BISHT = whites({ name: 'Bisht', height: 412, skin: '#b9825a', hair: { style: 'short', color: HK } });
const BISHTC = whites({ name: 'Bisht', height: 412, skin: '#b9825a', hair: { style: 'short', color: HK } }, DCAP);
const DEL = i => whites({ name: 'Delhi', height: 420 + (i % 3) * 14, skin: ['#b9825a', '#c99468', '#a8714c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: HK } }, i % 2 ? DCAP : undefined);
const KAR = i => whites({ name: 'Karnataka', height: 424 + (i % 3) * 13, skin: ['#9a6a47', '#b9825a', '#8f5f3f'][i % 3], hair: { style: ['short', 'curly', 'side'][i % 3], color: HK } }, KCAP);
const UMP = person({ name: 'Umpire', height: 440, skin: '#b9825a', hair: { style: 'short', color: '#3a2a1a' }, top: { type: 'coat', color: '#f6f6f2' }, shirt: '#dfe4ea', bottom: { type: 'pants', color: '#22262b' }, shoes: '#22262b', hat: { type: 'cap', color: '#f6f6f2' } });
const U19P = (i, o) => kit(U19, U19D, '#f4f1e8', Object.assign({ name: 'India U19', height: 418 + (i % 3) * 14, skin: ['#b9825a', '#c99468', '#a8714c'][i % 3], hair: { style: ['short', 'side', 'curly', 'spiky'][i % 4], color: HK } }, o));
const NZP = (i, o) => kit(NZK, NZK, '#c9ced2', Object.assign({ name: 'NZ U19', height: 430 + (i % 3) * 14, skin: ['#e3b68f', '#d9a57f', '#e8c09c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: ['#5a3a1a', '#3a2a1a', '#8a6a3a'][i % 3] } }, o));
const SAP = (i, o) => kit(SAK, '#145535', SLY, Object.assign({ name: 'SA U19', height: 432 + (i % 3) * 12, skin: ['#e3b68f', '#8f5f3f', '#d9a57f'][i % 3], hair: { style: ['short', 'curly', 'side'][i % 3], color: ['#3a2a1a', '#120c08', '#8a6a3a'][i % 3] } }, o));
const INDP = (i, o) => kit(INDK, INDD, '#f28c28', Object.assign({ name: 'India', height: 425 + (i % 3) * 14, skin: ['#b9825a', '#c08f66', '#a8714c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: HK } }, o));
const SLP = (i, o) => kit(SLK, '#14235e', SLY, Object.assign({ name: 'Sri Lanka', height: 428 + (i % 3) * 12, skin: ['#8f5f3f', '#9a6a47', '#7d5236'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: '#120c08' } }, o));
const GAMBHIR = INDP(1, { name: 'Gambhir', height: 420, brows: 1.3 });
const DHONI = INDP(0, { name: 'Dhoni', height: 455, build: 'muscular', hair: { style: 'long', color: HK } });
const KANE = NZP(0, { name: 'Williamson', height: 420, hair: { style: 'short', color: '#8a6a3a' } });

/* ---------- small parts ---------- */
function tag(str, x, y, a = 1, { bg = INK, fg = CR, size = 28 } = {}) { chip(str, x, y, { bg, fg, font: IF(800, size), h: size + 26, padX: 20, a }); }
function heading(str, y, a = 1, { size = 100, col = CR, line = RED } = {}) { if (a <= 0) return; text(str, CX, y, { font: AF(size), fill: col, shadow: SH, a }); if (line) { C.save(); C.globalAlpha = a; C.fillStyle = line; C.fillRect(CX - 260, y + size * 0.62, 520, 10); C.restore(); } }
function shadowAt(x, y, w, a = 0.28) { C.fillStyle = `rgba(0,0,0,${a})`; C.beginPath(); C.ellipse(x, y, w, w * 0.13, 0, 0, TAU); C.fill(); }
function tear(x, y, t, seed = 0) { const u = ((t * 0.6 + seed) % 1); C.save(); C.globalAlpha = 0.9 * (1 - u); C.fillStyle = '#9fd8ff'; C.beginPath(); C.ellipse(x, y + u * 50, 6, 9, 0, 0, TAU); C.fill(); C.restore(); }
function kitbag(x, y, s = 1, col = '#23406e') { withT(() => { rr(-70, -44, 140, 60, 22); fillPath(col, shade(col, -0.4), 4); C.strokeStyle = shade(col, -0.4); C.lineWidth = 6; C.beginPath(); C.moveTo(-36, -44); C.quadraticCurveTo(0, -84, 36, -44); C.stroke(); rr(-74, -30, 30, 10, 4); fillPath('#e8d2a0'); }, { x, y, s }); }
function capIcon(x, y, s, col = INDK) { withT(() => { C.beginPath(); C.moveTo(-80, 10); C.quadraticCurveTo(-80, -80, 0, -84); C.quadraticCurveTo(80, -80, 80, 10); C.closePath(); fillPath(col, shade(col, -0.4), 6); C.beginPath(); C.moveTo(-84, 8); C.quadraticCurveTo(0, 46, 150, 20); C.quadraticCurveTo(60, -6, -84, 8); C.closePath(); fillPath(shade(col, -0.2), shade(col, -0.45), 6); circle(0, -84, 9); fillPath(shade(col, -0.3)); }, { x, y, s }); }
function plaque(x, y, s) { withT(() => { rr(-60, -80, 120, 150, 10); fillPath('#5a3a22', '#2e1c10', 6); rr(-42, -62, 84, 80, 6); fillPath(AMB, '#8a6a1f', 4); text('PoM', 0, -22, { font: AF(34), fill: '#5a3a22' }); rr(-34, 34, 68, 16, 4); fillPath('#d9c27a'); }, { x, y, s }); }
function bubbleAt(str, x, y, k, o = {}) { bubble(str, x, y, k, Object.assign({ size: 46, maxW: 620, font: IF(800, 46), tailX: -120, tailY: 120 }, o)); }
function palm(x, y, s, sway = 0, col = '#2e6b3f') { C.strokeStyle = '#5a4026'; C.lineWidth = 16 * s; C.lineCap = 'round'; C.beginPath(); C.moveTo(x, y); C.quadraticCurveTo(x + 20 * s, y - 130 * s, x + 6 * s, y - 250 * s); C.stroke(); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.52 + sway * 0.05; C.strokeStyle = i % 2 ? col : shade(col, 0.15); C.lineWidth = 14 * s; C.beginPath(); C.moveTo(x + 6 * s, y - 250 * s); C.quadraticCurveTo(x + 6 * s + Math.cos(a) * 80 * s, y - 250 * s + Math.sin(a) * 80 * s - 30 * s, x + 6 * s + Math.cos(a) * 150 * s, y - 250 * s + Math.sin(a) * 110 * s + 40 * s); C.stroke(); } C.lineCap = 'butt'; }
function ballDots(x, y, arr, t, t0, step = 0.3, r = 44) { arr.forEach(([lab, col], i) => { const k = pop(t, t0 + i * step, 0.3); if (k <= 0) return; withT(() => { circle(0, 0, r); fillPath(col, CR, 5); text(lab, 0, 3, { font: AF(r * 1.05), fill: col === AMB || col === CR ? NAVY : '#fff' }); }, { x: x + i * (r * 2 + 26), y, s: k }); }); }

/* ---------- places ---------- */
/* a Delhi lane: ph 0 = night, 0.5 = dawn, 1 = day. lit = 0..1 for the one lit window of the third house. Returns the ground line. */
function lane(t, { ph = 0, lit = 1, gy = 800, moonA = 1 } = {}) { const top = ph < 0.5 ? mixc('#050a1a', '#3a4a7a', ph * 2) : mixc('#3a4a7a', '#8fc4e2', ph * 2 - 1), bot = ph < 0.5 ? mixc('#121c3c', '#f0a060', ph * 2) : mixc('#f0a060', '#eef0d2', ph * 2 - 1);
  C.fillStyle = grad(0, 0, 0, gy, [[0, top], [1, bot]]); C.fillRect(0, 0, W, H);
  if (ph < 0.6) { for (let i = 0; i < 70; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2.3 + i * 1.7); C.fillStyle = `rgba(255,255,255,${(0.2 + 0.5 * tw) * (1 - ph / 0.6)})`; C.fillRect(hash(i * 3 + 1) * W, hash(i * 7 + 2) * 520, 3, 3); }
    const ma = moonA * (1 - ph / 0.6); if (ma > 0) { C.save(); C.globalAlpha = ma; FX.glow(1560, 170, 230, '200,215,255', 0.25); circle(1560, 170, 62); fillPath('#e9edf7'); circle(1586, 158, 56); fillPath(top); C.restore(); } }
  const wall = k => mixc(['#141a2c', '#181f34', '#111727'][k % 3], ['#d9b99a', '#c9a98c', '#e3cdb0'][k % 3], ph), dark = mixc('#0b1020', '#7a5a44', ph);
  const HS = [[-40, 330, 360], [300, 420, 300], [730, 380, 420], [1120, 330, 330], [1460, 440, 300], [1770, 360, 250]];
  HS.forEach(([x, h, w], k) => { C.fillStyle = wall(k); C.fillRect(x, gy - h, w, h); C.fillStyle = dark; C.fillRect(x - 8, gy - h - 14, w + 16, 16); C.fillRect(x + w * 0.62, gy - h - 60, 46, 48);
    for (let r = 0; r < Math.floor(h / 150); r++) for (let c = 0; c < Math.floor(w / 150); c++) { const wx = x + 50 + c * 150, wy = gy - h + 50 + r * 150; const isLit = k === 2 && r === 0 && c === 1;
      rr(wx, wy, 70, 84, 4); fillPath(isLit && lit > 0 ? mixc('#1a2440', '#ffd68a', lit) : mixc('#0a0f1c', '#5f86a0', ph), dark, 4); if (isLit && lit > 0 && ph < 0.8) FX.glow(wx + 35, wy + 42, 190, '255,205,120', 0.4 * lit * (1 - ph)); C.fillStyle = dark; C.fillRect(wx + 33, wy, 4, 84); }
    rr(x + w * 0.2, gy - 120, 64, 120, 4); fillPath(mixc('#0d1322', '#5a3a22', ph)); });
  C.fillStyle = mixc('#0c111d', '#8d8a80', ph); C.fillRect(0, gy, W, H - gy); C.fillStyle = mixc('#131a2a', '#a19d92', ph); C.fillRect(0, gy, W, 14);
  for (const px of [240, 1020, 1700]) { C.fillStyle = mixc('#1a2233', '#4a4f55', ph); C.fillRect(px - 5, gy - 360, 10, 360); C.fillRect(px - 5, gy - 360, 70, 8); if (ph < 0.7) { FX.glow(px + 62, gy - 348, 150, '255,225,160', 0.45 * (1 - ph)); circle(px + 62, gy - 348, 9); fillPath('#ffe9b0'); } }
  return gy; }
/* the academy nets: three lanes with netting, trees, a low wall */
function nets(t, { gy = 700, warm = 0 } = {}) { daySky(warm ? '#e9b77a' : '#9fd3ea', warm ? '#f7e2b4' : '#eef0d2', 620); cloud(380, 130, 1.1, 0.8); cloud(1500, 180, 0.9, 0.7); treeLine(gy - 250, 4, 17);
  C.fillStyle = '#c9b79a'; C.fillRect(0, gy - 270, W, 60); C.fillStyle = '#a8957a'; C.fillRect(0, gy - 276, W, 10); grassBands(gy - 210, 5, 60);
  for (let i = 0; i < 3; i++) { const x = 330 + i * 470; C.fillStyle = '#c9a56a'; C.fillRect(x, gy - 200, 300, 200); C.strokeStyle = 'rgba(40,50,45,0.55)'; C.lineWidth = 2; C.beginPath(); for (let k = 0; k <= 12; k++) { C.moveTo(x - 30 + k * 30, gy - 330); C.lineTo(x - 30 + k * 30, gy); } for (let k = 0; k <= 11; k++) { C.moveTo(x - 30, gy - 330 + k * 30); C.lineTo(x + 330, gy - 330 + k * 30); } C.stroke();
    C.fillStyle = '#5c6a64'; C.fillRect(x - 36, gy - 340, 10, 340); C.fillRect(x + 326, gy - 340, 10, 340); C.fillRect(x - 36, gy - 340, 372, 10); for (let k = -1; k <= 1; k++) { rr(x + 150 + k * 14 - 4, gy - 150, 8, 70, 2); fillPath(CR, '#8a7a55', 1.5); } }
  C.fillStyle = GRASS; C.fillRect(0, gy, W, H - gy); C.fillStyle = GRASS2; C.fillRect(0, gy + 110, W, 100); return gy; }
/* a winter first-class ground: a long low stand, very few people, hazy sky. View from behind the bowler's arm. */
function kotla(t, { gy = 540, ph = 1, fill = 0.1, seed = 21 } = {}) { daySky(mixc('#f2b98a', '#b9d3df', ph), mixc('#f7dfc0', '#eeeadb', ph), 600); if (ph > 0.5) cloud(1500, 140, 1.2, 0.5); FX.glow(360, 250, 300, '255,240,210', 0.28);
  treeLine(gy - 300, 8, 17); C.fillStyle = '#8b9590'; C.fillRect(0, gy - 300, W, 26); C.fillStyle = '#b9b3a2'; C.fillRect(0, gy - 280, W, 16); dayCrowd(gy - 236, 5, t, seed, fill, { bg: '#6b756f' });
  for (let x = 110; x < W; x += 300) { C.fillStyle = '#9aa39e'; C.fillRect(x, gy - 300, 12, 250); } C.fillStyle = '#e8e3d2'; C.fillRect(0, gy - 62, W, 62); C.fillStyle = '#b9b3a2'; C.fillRect(0, gy - 62, W, 8);
  rr(CX - 150, gy - 250, 300, 190, 4); fillPath('#f4f1e8', '#b9b3a2', 5); grassBands(gy, 7); C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3);
  if (ph < 1) tint(`rgba(255,190,130,${0.16 * (1 - ph)})`); tint('rgba(230,225,210,0.10)'); return gy; }
/* the same ground side-on: the stand behind, the pitch strip at gy */
function kotlaSide(t, { gy = 810, fill = 0.1, ph = 1 } = {}) { daySky(mixc('#f2b98a', '#b9d3df', ph), mixc('#f7dfc0', '#eeeadb', ph), 520); treeLine(210, 6, 17); C.fillStyle = '#8b9590'; C.fillRect(0, 196, W, 24); dayCrowd(256, 6, t, 33, fill, { bg: '#6b756f' }); C.fillStyle = '#e8e3d2'; C.fillRect(0, 462, W, 18);
  C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = PITCH; C.fillRect(0, gy, W, 96); C.fillStyle = 'rgba(0,0,0,0.08)'; C.fillRect(0, gy + 96, W, 8); tint('rgba(230,225,210,0.10)'); return gy; }
/* a dressing room: lockers, pegs, benches, one window */
function dressing(t, { fy = 820, dimA = 0 } = {}) { room(t, { wall: '#c9c4b4', floor: '#6f5a44', fy, win: [1500, 150, 280, 220] }); for (let i = 0; i < 6; i++) { const x = 90 + i * 190; rr(x, 190, 160, 420, 6); fillPath('#8a8f86', '#5c6058', 5); rr(x + 12, 204, 136, 180, 4); fillPath('#7b8078'); C.fillStyle = '#5c6058'; C.fillRect(x + 20, 400, 120, 6); circle(x + 130, 300, 7); fillPath('#d9d4c4'); }
  bench(120, fy - 116, 760); bench(1010, fy - 116, 700); if (dimA) dim(dimA); return fy; }
/* a plain corridor with a bench (the pavilion passage) */
function corridor(t, { fy = 820 } = {}) { C.fillStyle = '#d2ccb9'; C.fillRect(0, 0, W, fy); C.fillStyle = '#b9b29c'; C.fillRect(0, fy - 300, W, 300); C.fillStyle = '#a69f89'; C.fillRect(0, fy - 306, W, 10); for (const x of [180, 1380]) { rr(x, 180, 250, fy - 180, 4); fillPath('#7a5a3c', '#4f3a26', 6); rr(x + 26, 210, 198, 230, 4); fillPath('#8f6c4a'); circle(x + 216, fy - 300, 10); fillPath('#d9c27a'); }
  rr(720, 150, 380, 240, 4); fillPath('#f4f1e8', '#8a7a55', 6); C.fillStyle = grad(0, 160, 0, 380, [[0, '#f2c79a'], [1, '#f7e6c8']]); C.fillRect(732, 162, 356, 216); C.fillStyle = '#8a7a55'; C.fillRect(906, 162, 8, 216);
  C.fillStyle = '#6f6a5c'; C.fillRect(0, fy, W, H - fy); C.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -200; x < W; x += 260) { poly([[x, fy], [x + 8, fy], [x - 90, H], [x - 106, H]]); C.fill(); } bench(560, fy - 116, 800); return fy; }
/* a tropical ground at dusk (day-night games): palms, two tiers, lights. ph 0 afternoon .. 1 night */
function tropic(t, { gy = 540, ph = 0.4, cheer = 0, rain = 0, seed = 12, pitch = true } = {}) { const top = ph < 0.5 ? mixc('#6fb4e0', '#5a5f9f', ph * 2) : mixc('#5a5f9f', '#0a1030', ph * 2 - 1), bot = ph < 0.5 ? mixc('#e9ecd0', '#f5b27a', ph * 2) : mixc('#f5b27a', '#1a2450', ph * 2 - 1);
  C.fillStyle = grad(0, 0, 0, 620, [[0, top], [1, bot]]); C.fillRect(0, 0, W, H); for (const [x, s] of [[90, 1.1], [330, 0.9], [1580, 1.0], [1820, 1.15], [700, 0.8], [1240, 0.85]]) palm(x, gy - 190, s, Math.sin(t * 1.3 + x), mixc('#2e6b3f', '#12301f', ph));
  for (const x of [240, 1680]) { C.fillStyle = mixc('#8b9590', '#1c2536', ph); C.fillRect(x - 6, gy - 520, 12, 330); rr(x - 60, gy - 560, 120, 60, 6); fillPath(mixc('#6f7a76', '#222c40', ph)); for (let c = 0; c < 4; c++) { circle(x - 42 + c * 28, gy - 530, 9); fillPath(ph > 0.3 ? '#fffbe0' : '#cfd6d2'); } if (ph > 0.3) FX.glow(x, gy - 530, 280, '255,246,200', 0.5 * clamp((ph - 0.3) * 2)); }
  C.fillStyle = mixc('#7d8a84', '#18233a', ph); C.fillRect(0, gy - 200, W, 40); dayCrowd(gy - 150, 4, t, seed, 0.6, { bg: mixc('#4f5c55', '#0f1930', ph), cheer }); C.fillStyle = mixc('#e8e3d2', '#3a4460', ph); C.fillRect(0, gy - 12, W, 14); grassBands(gy, 7);
  if (pitch) { C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); }
  if (ph > 0.2) tint(`rgba(8,14,40,${0.28 * ph})`); if (rain > 0) { tint(`rgba(20,30,50,${0.35 * rain})`); FX.rain(t, { a: 0.55 * rain, n: 420 }); } return gy; }
function tropicSide(t, { gy = 810, ph = 0.4, cheer = 0 } = {}) { const top = ph < 0.5 ? mixc('#6fb4e0', '#5a5f9f', ph * 2) : mixc('#5a5f9f', '#0a1030', ph * 2 - 1), bot = ph < 0.5 ? mixc('#e9ecd0', '#f5b27a', ph * 2) : mixc('#f5b27a', '#1a2450', ph * 2 - 1);
  C.fillStyle = grad(0, 0, 0, 520, [[0, top], [1, bot]]); C.fillRect(0, 0, W, H); for (const [x, s] of [[120, 1.0], [520, 0.8], [1380, 0.9], [1800, 1.05]]) palm(x, 330, s, Math.sin(t * 1.3 + x), mixc('#2e6b3f', '#12301f', ph));
  C.fillStyle = mixc('#7d8a84', '#18233a', ph); C.fillRect(0, 300, W, 30); dayCrowd(360, 3, t, 17, 0.6, { bg: mixc('#4f5c55', '#0f1930', ph), cheer }); C.fillStyle = mixc('#e8e3d2', '#3a4460', ph); C.fillRect(0, 462, W, 18);
  C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = PITCH; C.fillRect(0, gy, W, 96); if (ph > 0.2) tint(`rgba(8,14,40,${0.26 * ph})`); return gy; }
/* a big floodlit arena at night: three tiers, full house */
function arenaN(t, { gy = 540, cheer = 0, pitch = true, seed = 3 } = {}) { C.fillStyle = grad(0, 0, 0, 640, [[0, '#050b1f'], [1, '#14244a']]); C.fillRect(0, 0, W, H); C.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 40; i++) C.fillRect(hash(i * 7.1) * W, hash(i * 3.7) * 160, 3, 3);
  const P = [INDK, '#e8e1d0', INDK, '#f28c28', '#c9a27a', INDD, '#f4f1e8', '#3b6b8a']; for (const x of [150, 640, 1280, 1770]) { C.fillStyle = '#1c2536'; C.fillRect(x - 7, gy - 520, 14, 200); rr(x - 70, gy - 570, 140, 80, 8); fillPath('#222c40', '#0f1626', 4); for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { circle(x - 54 + c * 27, gy - 548 + r * 30, 9); fillPath('#fffbe0'); } FX.glow(x, gy - 530, 300, '255,246,200', 0.5); }
  for (let k = 0; k < 3; k++) { const y = gy - 360 + k * 122; C.fillStyle = '#2a3655'; C.fillRect(0, y - 26, W, 14); dayCrowd(y + 10, 3, t, seed + k * 7, 0.97, { bg: '#0f1930', cheer, P }); }
  C.fillStyle = '#3a4460'; C.fillRect(0, gy - 10, W, 12); grassBands(gy, 7); if (pitch) { C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); }
  C.fillStyle = 'rgba(6,12,34,0.22)'; C.fillRect(0, 0, W, gy); FX.glow(CX, gy + 240, 900, '200,220,255', 0.1); return gy; }
function arenaSide(t, { gy = 810, cheer = 0 } = {}) { C.fillStyle = grad(0, 0, 0, 520, [[0, '#050b1f'], [1, '#14244a']]); C.fillRect(0, 0, W, H); const P = [INDK, '#e8e1d0', INDK, '#f28c28', '#c9a27a', INDD, '#f4f1e8', '#3b6b8a']; C.fillStyle = '#2a3655'; C.fillRect(0, 150, W, 16); dayCrowd(200, 8, t, 9, 0.97, { bg: '#0f1930', cheer, P }); C.fillStyle = '#3a4460'; C.fillRect(0, 462, W, 18);
  C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); } C.fillStyle = PITCH; C.fillRect(0, gy, W, 96); C.fillStyle = 'rgba(6,12,34,0.2)'; C.fillRect(0, 0, W, 470); FX.glow(CX, 700, 900, '200,220,255', 0.1); return gy; }
function bgNightSoft(t, glow = 0.16) { C.fillStyle = grad(0, 0, 0, H, [[0, '#060c1e'], [0.55, '#101f42'], [1, '#080f24']]); C.fillRect(0, 0, W, H); for (let i = 0; i < 50; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); C.fillStyle = `rgba(255,255,255,${0.15 + 0.35 * tw})`; C.fillRect(hash(i * 7.1) * W, hash(i * 3.7) * 600, 3, 3); } FX.glow(CX, 420, 760, '90,140,255', glow); }
function bgWarm(t) { C.fillStyle = grad(0, 0, 0, H, [[0, '#2a1a10'], [0.5, '#5a3a1c'], [1, '#22140c']]); C.fillRect(0, 0, W, H); FX.glow(CX, 460, 800, '255,200,120', 0.2); }

/* ---------- people helpers ---------- */
function walker(spec, t, x, gy, sc, { dir = 1, speed = 1, expr = 'neutral' } = {}) { const p = MOVES.walk(t, { speed, yaw: dir * Math.PI / 2 }); p.face.expr = expr; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); return p; }
function seated(spec, t, x, gy, sc, { yaw = 0.3, expr = 'sad', head = 0.3, still = true } = {}) { const p = sitPose(t, yaw, 3, still); p.face.expr = expr; p.head.pitch = head; p.lean = 0.14; drawChar(spec, p, x, gy, sc, { t }); return p; }
function standing(spec, t, x, gy, sc, { yaw = 0, expr = 'neutral', seed = 1, head = 0 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; if (head) p.head.pitch = head; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); return p; }
function onPhone(spec, t, x, gy, sc, { yaw = 0.5, expr = 'sad' } = {}) { const p = MOVES.idle(t, { seed: 4 }); p.yaw = yaw; p.face.expr = expr; p.armR.sw = 0.5; p.armR.ab = 0.25; p.armR.el = 2.3; p.handR = 'fist'; p.head.pitch = 0.12; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); const [hx_, hy_] = jointPos(spec, p, x, gy, sc, 'wriR'); rr(hx_ - 9 * sc, hy_ - 40 * sc, 18 * sc, 46 * sc, 5); fillPath('#1b1b1b', '#555', 2); return p; }
/* a batter who has just raised the bat to the crowd */
function batUp(spec, t, x, gy, sc, { dir = 1 } = {}) { const p = MOVES.idle(t, { seed: 5 }); p.yaw = 0.2 * dir; p.armR.ab = 2.5; p.armR.sw = 0.15; p.armR.el = 0.2; p.handR = 'fist'; p.face.expr = 'happy'; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); const [hx_, hy_] = jointPos(spec, p, x, gy, sc, 'wriR'); bat(hx_, hy_, Math.PI + 0.2, sc * 0.86); }
function withTrophy(spec, t, x, gy, sc) { const p = MOVES.idle(t, { seed: 6 }); p.yaw = 0; p.armL.ab = p.armR.ab = 2.55; p.armL.el = p.armR.el = 0.35; p.face.expr = 'laugh'; p.dy = -Math.abs(Math.sin(t * 5)) * 10; shadowAt(x, gy + 4, 70 * sc); drawChar(spec, p, x, gy, sc, { t }); const a = jointPos(spec, p, x, gy, sc, 'wriR'), b = jointPos(spec, p, x, gy, sc, 'wriL'); trophy((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 30 * sc, sc * 0.6); }
/* the memory picture used twice: father and nine-year-old walking to the nets (warm, still) */
function fatherWalk(t, a = 1) { C.save(); C.globalAlpha = a; nets(t, { warm: 1 }); const x = 620 + t * 26; walker(PREM, t * 0.8, x, 840, 0.95, { dir: 1, speed: 0.7 }); walker(VK9, t * 0.8 + 0.3, x + 170, 840, 0.95, { dir: 1, speed: 0.8, expr: 'happy' }); kitbag(x + 250, 816, 0.55); tint('rgba(120,70,20,0.22)'); C.restore(); }
/* end card laid out for this film */
function endCardK(t, i, { q = '', next = [], sub = 'Har gend ke peeche ek kahani' } = {}) { bgStripes(t * 30); FX.glow(520, 430, 520, '255,210,140', 0.2);
  const k = ease('back', t / 0.6); if (k > 0) withT(() => logo(0, 0, 250), { x: 520, y: 400, s: k, r: (1 - k) * 0.6 });
  text('CRICKET KAHANI', 520, 716, { font: AF(96), fill: CR, a: fade(t, 0.3), shadow: SH }); text(sub, 520, 792, { font: IF(700, 34), fill: TAN, a: fade(t, 0.5) });
  const kq = pop(t, 0.5, 0.5); if (kq > 0 && q) withT(() => { rr(-470, -150, 940, 300, 26); fillPath('rgba(5,24,17,0.9)', AMB, 6); text('AAPKI NAZAR MEIN', 0, -106, { font: IF(800, 28), fill: AMB, ls: 4 }); wrap(q, AF(54), 860).forEach((l, j, A) => text(l, 0, 0 + (j - (A.length - 1) / 2) * 62, { font: AF(54), fill: CR })); text('COMMENT MEIN BATAIYE', 0, 112, { font: IF(800, 26), fill: TAN, ls: 3 }); }, { x: 1330, y: 230, s: kq });
  const kn = pop(t, SG(i, 1), 0.5); if (kn > 0) withT(() => { rr(-470, -135, 940, 270, 22); fillPath(RED); text('AGLA EPISODE', -430, -96, { font: IF(800, 28), fill: AMB, align: 'left', ls: 3 }); next.forEach((l, j) => text(l, -430, -30 + j * 62, { font: AF(j ? 40 : 60), fill: '#fff', align: 'left' })); }, { x: 1330, y: 545, s: kn });
  const f = pop(t, SG(i, 2), 0.5); if (f > 0) withT(() => { const pu = 1 + 0.04 * Math.sin(t * 7); withT(() => chip('SUBSCRIBE', 0, 0, { bg: CR, fg: RED, font: AF(64), h: 116, padX: 60 }), { s: pu }); }, { x: 1330, y: 800, s: f }); }
