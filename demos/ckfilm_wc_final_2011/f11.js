/* CRICKET KAHANI film — 2011 World Cup final: that night at the Wankhede. Widescreen 1920x1080.
   f11.js: this film's own cast, grounds (a day-to-night arena) and widgets, on top of filmkit.js.
   Players are stylised figures in plain coloured kits (light blue v dark blue); no crests, sponsor marks, logos, flags, photos or footage. */
const DRAW_FN = {};
const IB = '#2f7fd6', IB2 = '#1d4f9c', IOR = '#f28c28', SB = '#1c2f80', SB2 = '#14235e', SY = '#f2c230';
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',') + ')'; };
const ind = o => kitOf(IB, IB2, Object.assign({ collar: IOR, shoes: '#f2f2f2', buttons: false }, o));
const sl = o => kitOf(SB, SB2, Object.assign({ collar: SY, shoes: '#f2f2f2', buttons: false }, o));
const nocap = s => Object.assign({}, s, { hat: undefined });
const DHONI = ind({ name: 'Dhoni', height: 455, build: 'muscular', skin: '#b9825a', hair: { style: 'short', color: '#17100b' }, beard: 'stubble', brows: 1.2 });
const SACHIN = ind({ name: 'Sachin', height: 400, skin: '#c08f66', hair: { style: 'curly', color: '#17100b' }, brows: 1.1 });
const SEHWAG = ind({ name: 'Sehwag', height: 425, build: 'chubby', skin: '#c99a72', hair: { style: 'balding', color: '#17100b' } });
const GAMBHIR = ind({ name: 'Gambhir', height: 420, skin: '#c08f66', hair: { style: 'short', color: '#17100b' }, brows: 1.3 });
const KOHLI = ind({ name: 'Kohli', height: 438, skin: '#c99a72', hair: { style: 'spiky', color: '#17100b' }, beard: 'stubble' });
const YUVRAJ = ind({ name: 'Yuvraj', height: 462, skin: '#d2a47c', hair: { style: 'side', color: '#17100b' } });
const ZAHEER = ind({ name: 'Zaheer', height: 468, skin: '#b9825a', hair: { style: 'short', color: '#17100b' }, beard: 'stubble' });
const BHAJJI = ind({ name: 'Harbhajan', height: 455, skin: '#b9825a', hat: { type: 'turban', color: IB2 }, beard: 'full', beardColor: '#17100b' });
const INDF = i => ind({ name: 'India', height: 425 + (i % 3) * 14, skin: ['#b9825a', '#c08f66', '#a8714c'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: '#17100b' } });
const SANGA = sl({ name: 'Sangakkara', height: 452, skin: '#9a6a47', hair: { style: 'short', color: '#120c08' } });
const MAHELA = sl({ name: 'Mahela', height: 428, skin: '#a8714c', hair: { style: 'short', color: '#120c08' }, brows: 1.1 });
const MALINGA = sl({ name: 'Malinga', height: 432, skin: '#8f5f3f', hair: { style: 'afro', color: '#8a6a2a' }, hat: undefined });
const MURALI = sl({ name: 'Murali', height: 428, skin: '#6b4530', hair: { style: 'short', color: '#120c08' }, beard: 'stubble', hat: undefined });
const DILSHAN = sl({ name: 'Dilshan', height: 432, skin: '#8f5f3f', hair: { style: 'spiky', color: '#120c08' }, beard: 'full', beardColor: '#120c08', hat: undefined });
const KULA = sl({ name: 'Kulasekara', height: 446, skin: '#7d5236', hair: { style: 'short', color: '#120c08' }, hat: undefined });
const PERERA = sl({ name: 'Perera', height: 458, build: 'muscular', skin: '#8f5f3f', hair: { style: 'short', color: '#120c08' } });
const SLF = i => sl({ name: 'Sri Lanka', height: 428 + (i % 3) * 12, skin: ['#8f5f3f', '#9a6a47', '#7d5236'][i % 3], hair: { style: ['short', 'side', 'curly'][i % 3], color: '#120c08' } });
const UMP = (skin, hair) => person({ name: 'Umpire', height: 440, skin, hair: { style: 'short', color: hair }, top: { type: 'shirt', color: '#d94f4f', sleeve: 'short' }, bottom: { type: 'pants', color: '#22262b' }, shoes: '#22262b', hat: { type: 'cap', color: '#f7f5ee' }, buttons: false });
const UMP_A = UMP('#c99a72', '#17100b'), UMP_B = UMP('#e3b68f', '#5a3a1a');
const REFEREE = person({ name: 'Referee', height: 445, skin: '#e3b68f', hair: { style: 'balding', color: '#8a7a6a' }, top: { type: 'suit', color: '#22304a' }, shirt: '#eef2f7', tie: '#7a8799', bottom: { type: 'pants', color: '#22304a' }, shoes: '#1b1b1b' });
const CROWD_P = [IB, '#e8e1d0', IB, IOR, '#c9a27a', IB2, '#f4f1e8', '#3b6b8a'];

/* ---------- the arena: ph 0 = afternoon, 0.5 = dusk, 1 = night under lights ---------- */
function skyPh(ph, h = 640) { const top = ph < 0.5 ? mixc('#6fb4e0', '#3a4f8f', ph * 2) : mixc('#3a4f8f', '#050b1f', ph * 2 - 1), bot = ph < 0.5 ? mixc('#e9ecd0', '#f3b27a', ph * 2) : mixc('#f3b27a', '#14244a', ph * 2 - 1);
  C.fillStyle = grad(0, 0, 0, h, [[0, top], [1, bot]]); C.fillRect(0, 0, W, H); if (ph > 0.7) { C.fillStyle = `rgba(255,255,255,${(ph - 0.7) * 2.2})`; for (let i = 0; i < 46; i++) C.fillRect(hash(i * 7.1) * W, hash(i * 3.7) * 200, 3, 3); } }
function tower(x, y, ph, s = 1) { C.fillStyle = mixc('#8b9590', '#1c2536', ph); C.fillRect(x - 7 * s, y - 250 * s, 14 * s, 260 * s); withT(() => { rr(-74, -46, 148, 92, 8); fillPath(mixc('#6f7a76', '#222c40', ph), mixc('#55605c', '#0f1626', ph), 4);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { circle(-56 + c * 28, -26 + r * 26, 9); fillPath(ph > 0.35 ? '#fffbe0' : '#cfd6d2'); } }, { x, y: y - 270 * s, s });
  if (ph > 0.35) { FX.glow(x, y - 270 * s, 260 * s, '255,246,200', 0.55 * clamp((ph - 0.35) * 2)); FX.glow(x, y - 270 * s, 620 * s, '200,220,255', 0.12 * clamp((ph - 0.35) * 2)); } }
function arena(t, { gy = 520, ph = 1, cheer = 0, seed = 5, pitch = true, hush = 0 } = {}) { skyPh(ph); const tt = hush ? 0.7 : t;
  for (const x of [210, 760, 1160, 1710]) tower(x, gy - 330, ph, 0.82);
  C.fillStyle = mixc('#7d8a84', '#18233a', ph); C.fillRect(0, gy - 330, W, 60); C.fillStyle = mixc('#d7d2c2', '#33415f', ph); C.fillRect(0, gy - 344, W, 16);
  dayCrowd(gy - 262, 4, tt, seed, 0.97, { bg: mixc('#4f5c55', '#0f1930', ph), cheer, P: CROWD_P }); C.fillStyle = mixc('#c9c2ad', '#2a3655', ph); C.fillRect(0, gy - 132, W, 14);
  dayCrowd(gy - 96, 3, tt, seed + 9, 0.97, { bg: mixc('#56645c', '#121d36', ph), cheer, P: CROWD_P });
  if (ph > 0.2) { C.fillStyle = `rgba(6,12,34,${0.3 * ph})`; C.fillRect(0, gy - 344, W, 344); } if (hush) { C.fillStyle = `rgba(10,16,30,${0.45 * hush})`; C.fillRect(0, gy - 344, W, 344); }
  C.fillStyle = mixc('#e8e3d2', '#aab3c8', ph); C.fillRect(0, gy - 10, W, 12); grassBands(gy, 7); if (ph > 0.2) { C.fillStyle = `rgba(3,22,40,${0.22 * ph})`; C.fillRect(0, gy, W, H - gy); }
  if (pitch) { C.beginPath(); C.moveTo(CX - 62, gy + 26); C.lineTo(CX + 62, gy + 26); C.lineTo(CX + 170, gy + 430); C.lineTo(CX - 170, gy + 430); C.closePath(); fillPath(PITCH); C.fillStyle = CR; C.fillRect(CX - 80, gy + 56, 160, 3); } return gy; }
/* side-on: one long stand behind, the pitch strip at gy */
function sideArena(t, { gy = 800, ph = 1, cheer = 0, seed = 9, hush = 0 } = {}) { skyPh(ph, 520); const tt = hush ? 0.7 : t; for (const x of [330, 1590]) tower(x, 190, ph, 0.7);
  C.fillStyle = mixc('#7d8a84', '#18233a', ph); C.fillRect(0, 168, W, 40); dayCrowd(232, 7, tt, seed, 0.97, { bg: mixc('#4f5c55', '#0f1930', ph), cheer, P: CROWD_P });
  if (ph > 0.2) { C.fillStyle = `rgba(6,12,34,${0.3 * ph})`; C.fillRect(0, 168, W, 300); } if (hush) { C.fillStyle = `rgba(10,16,30,${0.45 * hush})`; C.fillRect(0, 168, W, 300); }
  C.fillStyle = mixc('#e8e3d2', '#aab3c8', ph); C.fillRect(0, 466, W, 14); C.fillStyle = GRASS; C.fillRect(0, 480, W, H - 480); for (let i = 0; i < 6; i++) if (i % 2) { C.fillStyle = GRASS2; C.fillRect(0, 480 + i * 56, W, 56); }
  if (ph > 0.2) { C.fillStyle = `rgba(3,22,40,${0.22 * ph})`; C.fillRect(0, 480, W, H - 480); } C.fillStyle = PITCH; C.fillRect(0, gy, W, 96); C.fillStyle = 'rgba(0,0,0,0.08)'; C.fillRect(0, gy + 96, W, 8); return gy; }
function bgNight(t, { glow = 0.18 } = {}) { C.fillStyle = grad(0, 0, 0, H, [[0, '#050b1f'], [0.55, '#0f2247'], [1, '#07122a']]); C.fillRect(0, 0, W, H); C.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 60; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); C.globalAlpha = 0.25 + 0.5 * tw; C.fillRect(hash(i * 7.1) * W, hash(i * 3.7) * 620, 3, 3); } C.globalAlpha = 1; FX.glow(CX, 420, 760, '90,140,255', glow); }

/* ---------- widgets ---------- */
/* "needs N runs from M balls" */
function need(runs, balls, x, y, k, { title = 'BHARAT KO CHAHIYE', s = 1 } = {}) { if (k <= 0) return; withT(() => { rr(-430, -170, 860, 340, 28); fillPath(NAVY, '#2a3a33', 8); rr(-414, -154, 828, 60, 14); fillPath('#16241d'); text(title, 0, -122, { font: IF(800, 30), fill: TAN, ls: 6 });
    text(String(runs), -200, 20, { font: AF(190), fill: AMB }); text('RUN', -200, 128, { font: IF(800, 30), fill: CR, ls: 6 }); C.fillStyle = '#2a3a33'; C.fillRect(-3, -70, 6, 210);
    text(String(balls), 200, 20, { font: AF(190), fill: CR }); text('GEND', 200, 128, { font: IF(800, 30), fill: CR, ls: 6 }); }, { x, y, s: k * s }); }
/* partnership bar: two names, runs and balls counting up with u (0..1) */
function pship(a, b, runs, balls, x, y, w, k, u, { col = AMB, title = 'SAAJHEDARI' } = {}) { if (k <= 0) return; const e = ease('out', clamp(u)); withT(() => { rr(-w / 2, -120, w, 240, 24); fillPath(NAVY, '#2a3a33', 8);
    text(a, -w / 2 + 40, -72, { font: AF(46), fill: CR, align: 'left' }); text(b, w / 2 - 40, -72, { font: AF(46), fill: CR, align: 'right' }); text(title, 0, -74, { font: IF(800, 24), fill: TAN, ls: 5 });
    rr(-w / 2 + 40, -30, w - 80, 46, 23); fillPath('rgba(244,236,216,0.12)'); rr(-w / 2 + 40, -30, Math.max(46, (w - 80) * e), 46, 23); fillPath(col);
    text(Math.round(runs * e) + ' RUN', -w / 2 + 40, 68, { font: AF(64), fill: AMB, align: 'left' }); if (balls) text(Math.round(balls * e) + ' GEND', w / 2 - 40, 68, { font: AF(64), fill: CR, align: 'right' }); }, { x, y, s: k }); }
/* the review screen: three lamps, then the verdict */
function review(x, y, k, u, { reds = true, verdict = 'OUT', vcol = RED, title = 'REVIEW' } = {}) { if (k <= 0) return; withT(() => { rr(-330, -190, 660, 380, 24); fillPath('rgba(5,12,28,0.96)', '#6f86b8', 6); text(title, 0, -140, { font: AF(60), fill: CR, ls: 6 });
    if (reds) ['PITCHING', 'IMPACT', 'WICKETS'].forEach((l, i) => { const on = u > 0.5 + i * 0.45; text(l, -270, -60 + i * 66, { font: IF(800, 30), fill: CR, align: 'left', ls: 3 }); rr(90, -84 + i * 66, 180, 48, 10); fillPath(on ? RED : '#1b2740', on ? '#fff' : '#33415f', 3); });
    else { const sp = u < 1.2; C.save(); C.translate(0, -30); C.rotate(sp ? u * 5 : 0); C.strokeStyle = sp ? AMB : 'rgba(255,183,3,0.25)'; C.lineWidth = 12; C.lineCap = 'round'; C.beginPath(); C.arc(0, 0, 52, 0, 4.4); C.stroke(); C.restore(); text('TEESRA UMPIRE', 0, 58, { font: IF(800, 28), fill: TAN, ls: 5 }); }
    const kv = pop(u, reds ? 2.0 : 1.3, 0.35); if (kv > 0) withT(() => { rr(-150, -38, 300, 76, 14); fillPath(vcol, '#fff', 4); text(verdict, 0, 4, { font: AF(56), fill: '#fff' }); }, { y: 138, s: kv }); }, { x, y, s: k }); }
/* a four popping at the rope */
function fourPop(x, y, t, t0, str = '4', col = AMB) { const u = t - t0; if (u < 0 || u > 1.3) return; const k = ease('back', u / 0.3) * (1 - fade(u, 1.0, 0.3)); withT(() => { circle(0, 0, 58); fillPath(col, NAVY, 7); text(str, 0, 5, { font: AF(76), fill: NAVY }); }, { x, y: y - u * 40, s: k }); }
/* a name tag under a figure */
function tag(str, x, y, a = 1, { bg = INK, fg = CR, size = 28 } = {}) { chip(str, x, y, { bg, fg, font: IF(800, size), h: size + 26, padX: 20, a }); }
/* a dismissal / scorecard line */
function scoreLine(str, x, y, k, { col = RED, size = 46, w0 = 0 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(size); const w = Math.max(w0, C.measureText(str).width + 80), h = size * 1.7; rr(-w / 2, -h / 2, w, h, 14); fillPath(INK, col, 5); text(str, 0, 4, { font: AF(size), fill: CR }); }, { x, y, s: k }); }
/* mini scoreboard strip, top centre */
function miniScore(team, score, sub, k, { x = CX, y = 150 } = {}) { if (k <= 0) return; withT(() => { C.font = AF(64); const w = Math.max(560, C.measureText(team + '  ' + score).width + 120), h = sub ? 138 : 100; rr(-w / 2, -h / 2, w, h, 18); fillPath(NAVY, '#2a3a33', 6);
    C.font = AF(64); const tw = C.measureText(team + '  ').width, sw = C.measureText(score).width, x0 = -(tw + sw) / 2; text(team, x0, sub ? -16 : 4, { font: AF(64), fill: CR, align: 'left' }); text(score, x0 + tw, sub ? -16 : 4, { font: AF(64), fill: AMB, align: 'left' }); if (sub) text(sub, 0, 40, { font: IF(800, 24), fill: TAN, ls: 4 }); }, { x, y, s: k }); }
function tear(x, y, t, seed = 0) { const u = ((t * 0.7 + seed) % 1); C.save(); C.globalAlpha = 1 - u; C.fillStyle = '#9fd8ff'; C.beginPath(); C.ellipse(x, y + u * 46, 6, 9, 0, 0, TAU); C.fill(); C.restore(); }
/* an end card laid out for this film (question, next episode, subscribe timed to the last shot's captions) */
function endCard2(t, i, { q = '', next = [], sub = 'Har gend ke peeche ek kahani' } = {}) { bgStripes(t * 30); FX.glow(520, 430, 520, '255,210,140', 0.2);
  const k = ease('back', t / 0.6); if (k > 0) withT(() => logo(0, 0, 250), { x: 520, y: 400, s: k, r: (1 - k) * 0.6 });
  text('CRICKET KAHANI', 520, 716, { font: AF(96), fill: CR, a: fade(t, 0.3), shadow: SH }); text(sub, 520, 792, { font: IF(700, 34), fill: TAN, a: fade(t, 0.5) });
  const kq = pop(t, 0.5, 0.5); if (kq > 0 && q) withT(() => { rr(-470, -145, 940, 290, 26); fillPath('rgba(5,24,17,0.9)', AMB, 6); text('AAPKI NAZAR MEIN', 0, -100, { font: IF(800, 28), fill: AMB, ls: 4 }); wrap(q, AF(58), 860).forEach((l, j, A) => text(l, 0, 2 + (j - (A.length - 1) / 2) * 66, { font: AF(58), fill: CR })); text('COMMENT MEIN BATAIYE', 0, 106, { font: IF(800, 26), fill: TAN, ls: 3 }); }, { x: 1330, y: 230, s: kq });
  const kn = pop(t, SG(i, 1), 0.5); if (kn > 0) withT(() => { rr(-470, -115, 940, 230, 22); fillPath(RED); text('AGLA EPISODE', -430, -74, { font: IF(800, 28), fill: AMB, align: 'left', ls: 3 }); next.forEach((l, j, A) => text(l, -430, 28 + (j - (A.length - 1) / 2) * 62, { font: AF(j ? 44 : 60), fill: '#fff', align: 'left' })); }, { x: 1330, y: 530, s: kn });
  const f = pop(t, SG(i, 2), 0.5); if (f > 0) withT(() => { const pu = 1 + 0.04 * Math.sin(t * 7); withT(() => chip('SUBSCRIBE', 0, 0, { bg: CR, fg: RED, font: AF(64), h: 116, padX: 60 }), { s: pu }); }, { x: 1330, y: 770, s: f }); }
/* side-on delivery: the bowler runs x0 -> x1 over `run` seconds from t0, lets go, and the ball reaches `to` after `fl` seconds. Returns the release and arrival times. */
function bowlSide(spec, t, t0, { x0 = 240, x1 = 700, gy = 870, run = 1.2, fl = 0.5, to = [1340, 830], sc = 0.95, sling = false, col = '#f1efe6' } = {}) { const k = clamp((t - t0) / run), x = lerp(x0, x1, ease('out', k));
  let p; if (t < t0) { p = MOVES.idle(t, { seed: 2 }); p.yaw = 1.25; } else { p = bowlPose(t, k, 1.25); if (sling) { const e = ease('inOut', clamp((k - 0.55) / 0.45)); p.armR.ab = lerp(p.armR.ab, 1.55, e); p.armR.sw = lerp(p.armR.sw, 0.9, e); } }
  drawChar(spec, p, x, gy, sc, { t }); const rel = t0 + run; if (t >= rel && t < rel + fl) ballFly(t, rel, fl, [x1 + 46 * sc, gy - (sling ? 300 : 400) * sc], to, { arc: -50, r: 13, col }); return { rel, hit: rel + fl }; }
const WB = '#f1efe6';
/* a crouching catcher (slip or wicketkeeper), facing left; `caught` brings the hands together */
function crouch(spec, t, x, gy, sc, caught, { yaw = -1.0, seed = 6 } = {}) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.legL.kn = p.legR.kn = 0.8; p.legL.sw = p.legR.sw = 0.55; p.lean = 0.28; p.armL.sw = p.armR.sw = caught ? 1.3 : 0.75; p.armL.el = p.armR.el = caught ? 0.3 : 0.9; if (caught) p.face.expr = 'happy'; drawChar(spec, p, x, gy, sc, { t }); }
function idleAt(spec, t, x, gy, sc, yaw = 1.25, expr = 'neutral', seed = 2) { const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; drawChar(spec, p, x, gy, sc, { t }); return p; }
