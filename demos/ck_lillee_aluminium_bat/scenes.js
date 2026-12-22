/* CRICKET KAHANI — Origin Story: Aluminium ka balla (Australia v England, 1st Test, WACA Ground, Perth, 15 December 1979). Vertical 1080x1920.
   The thread through the scenes is the bat itself: a silver blade among cream flannels and red leather. It arrives, is explained,
   is argued over, is thrown, and ends up signed. Only what the sources give is shown (claims.md); nothing says the Law changed because of it.
   Both sides wear plain whites (it is a Test): no badges, no logos, no likenesses.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const STEEL = '#cdd5db', STEEL2 = '#93a0ab', STEEL3 = '#58636d', GUN = '#20262b', BLUEP = '#103055', AUSG = '#1d5a3c', ENGN = '#1c3566', PANEL = 'rgba(7,14,22,0.95)', LINE = '#33465a', INKB = '#1c2f6b', SKY = ['#7fc5ee', '#f8e6b6'];
/* stylised figures in plain whites */
const LIL = person({ name: 'Batter', height: 442, skin: '#d9a57c', hair: { style: 'short', color: '#1c120c' }, beard: 'mustache' });
const CHAP = kitOf(WHITE, AUSG, { name: 'Captain', height: 436, skin: '#e0b08a', hair: { style: 'short', color: '#3b2a1a' }, pants: WHITE });
const BRE = kitOf(WHITE, ENGN, { name: 'Visiting captain', height: 432, skin: '#e2b896', hair: { style: 'short', color: '#2a2622' }, beard: 'full', pants: WHITE });
const BOWL = person({ name: 'Bowler', height: 448, skin: '#e2b490', hair: { style: 'short', color: '#6b4a2a' } });
const TWELFTH = person({ name: 'Twelfth man', height: 436, skin: '#e6bd9a', hair: { style: 'short', color: '#c9a45a' } });
const UMP = person({ name: 'Umpire', height: 430, skin: '#d8a680', hair: { style: 'short', color: '#77706a' }, top: { type: 'coat', color: '#f1eee4' }, bottom: { type: 'pants', color: '#1d1d1f' }, shoes: '#222', hat: { type: 'cap', color: '#f1eee4' } });

/* ---------- this episode's own drawing ---------- */
/* the aluminium bat: same outline as the kit's wooden bat, drawn as brushed metal; glint 0..1 runs a highlight down the blade */
function mbat(x, y, ang, s = 1, { glint = -1 } = {}) { withT(() => { rr(-6, -70, 12, 72, 5); fillPath(GUN); C.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 6; i++) C.fillRect(-6, -64 + i * 11, 12, 3);
  rr(-17, 0, 34, 150, 8); fillPath(grad(-17, 0, 17, 0, [[0, STEEL3], [0.2, STEEL], [0.48, '#f4f7f9'], [0.72, STEEL], [1, STEEL2]]), '#3b454d', 2.5); C.fillStyle = 'rgba(40,50,58,0.3)'; C.fillRect(-1, 10, 2, 130);
  if (glint >= 0 && glint <= 1) { C.save(); rr(-17, 0, 34, 150, 8); C.clip(); const gy = -20 + 190 * glint; C.fillStyle = 'rgba(255,255,255,0.9)'; poly([[-20, gy], [20, gy - 18], [20, gy - 7], [-20, gy + 11]]); C.fill(); C.restore(); } }, { x, y, r: ang, s }); }
function slamIn(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.3 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.55)', 18, 0, 8] }, o)), { x, y, s, a: clamp(k / 0.1) }); }
function minutes(x, y, r, k, n = 10) { withT(() => { circle(0, 0, r); fillPath(CR, GUN, 5); C.beginPath(); C.moveTo(0, 0); C.arc(0, 0, r - 7, -Math.PI / 2, -Math.PI / 2 + TAU * (n / 60) * clamp(k)); C.closePath(); fillPath(RED);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; C.beginPath(); C.moveTo(Math.cos(a) * (r - 7), Math.sin(a) * (r - 7)); C.lineTo(Math.cos(a) * (r - 1), Math.sin(a) * (r - 1)); C.strokeStyle = GUN; C.lineWidth = 3; C.stroke(); } circle(0, 0, 4); fillPath(GUN); }, { x, y }); }
function sunny(x = 900, y = 262) { FX.glow(x, y, 300, '255,236,170', 0.5); circle(x, y, 54); fillPath('#fff4c8'); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.28)'; C.beginPath(); C.ellipse(x, gy + 6, w, w * 0.12, 0, 0, TAU); C.fill(); }
function face(spec, x, y, r, t, { expr = 'neutral', yaw = 0.3, ring = CR, bg = '#2b5d7c', sc = 1.2, seed = 5 } = {}) { C.save(); circle(x, y, r); C.clip(); C.fillStyle = bg; C.fillRect(x - r, y - r, 2 * r, 2 * r);
  const p = MOVES.idle(t, { seed }); p.yaw = yaw; p.face.expr = expr; drawChar(spec, p, x, groundForHead(spec, y - r * 0.05, sc), sc, { t }); C.restore(); circle(x, y, r); fillPath(null, ring, 7); }
function blueprint(t) { C.fillStyle = grad(0, 0, 0, 1920, [[0, BLUEP], [1, '#091c33']]); C.fillRect(0, 0, 1080, 1920); C.strokeStyle = 'rgba(190,220,255,0.10)'; C.lineWidth = 2; C.beginPath();
  for (let x = 30; x < 1080; x += 60) { C.moveTo(x, 0); C.lineTo(x, 1920); } for (let y = 30; y < 1920; y += 60) { C.moveTo(0, y); C.lineTo(1080, y); } C.stroke(); }
function dim(x0, x1, y, lab, a) { if (a <= 0) return; C.save(); C.globalAlpha = a; C.strokeStyle = 'rgba(200,225,255,0.8)'; C.lineWidth = 3; C.beginPath(); C.moveTo(x0, y); C.lineTo(x1, y); C.moveTo(x0, y - 14); C.lineTo(x0, y + 14); C.moveTo(x1, y - 14); C.lineTo(x1, y + 14); C.stroke(); text(lab, (x0 + x1) / 2, y + 30, { font: IF(800, 24), fill: 'rgba(200,225,255,0.9)', ls: 4 }); C.restore(); }
function lawCard(k, y, tag, line, { hot = false } = {}) { card(k, 540, y, 950, 172, () => { C.font = IF(900, 25); const w = C.measureText(tag).width + 36; chip(tag, -449 + w / 2, -46, { bg: hot ? AMB : '#23384c', fg: hot ? G : TAN, font: IF(900, 25), h: 46, padX: 18 }); text(line, 0, 32, { font: AF(46), fill: hot ? AMB : CR }); }, { bg: PANEL, stroke: hot ? AMB : LINE, lw: 6 }); }
function scribble(x, y, w, seed, col = INKB) { C.save(); C.strokeStyle = col; C.lineWidth = 3.2; C.lineCap = 'round'; C.beginPath(); for (let i = 0; i <= 14; i++) { const px = x + (i / 14) * w, py = y + (hash(seed * 7 + i) - 0.5) * 26 * (i % 2 ? 1 : -1); i ? C.lineTo(px, py) : C.moveTo(px, py); } C.stroke(); C.restore(); }

const DRAW_FN = {
  /* hook: the bat itself, in metal, and what it did to the Test */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = 0.3, tM = VR(0, 0.7), kb = pop(t, 0.1, 0.45);
    C.fillStyle = rgrad(540, 640, 80, 1150, [[0, '#2c3743'], [1, '#080c11']]); C.fillRect(0, 0, 1080, 1920); FX.speedLines(t, { cx: 540, cy: 640, n: 40, a: 0.05, inner: 470 }); FX.glow(540, 620, 640, '200,225,255', 0.18);
    chip('TEST MATCH MEIN…', 540, 280, { bg: CR, fg: G, font: AF(60), h: 96, padX: 38, a: fade(t, 0.04, 0.12) });
    if (kb > 0) shake(t, 0.12, 0.3, 16, () => mbat(650, 545, 0.62 + 0.035 * Math.sin(t * 1.7) + (1 - kb) * 1.3, 3.2 * kb, { glint: ((t - 0.45) % 2.4) / 0.9 }));
    FX.sparks(t, { x: 500, y: 740, t0: tA, n: 46 });
    shake(t, tA, 0.3, 14, () => slamIn('ALUMINIUM KA BALLA!', 540, 1010, t, tA, 112, '#fff'));
    const km = pop(t, tM, 0.4); if (km > 0) withT(() => { chip('10 MINUTE KHEL RUKA', 48, 0, { bg: RED, fg: '#fff', font: AF(58), h: 96, padX: 34 }); minutes(-232, 0, 40, (t - tM) / 0.8); }, { x: 540, y: 1132, s: km, r: -0.015 });
    flash(t, 0.12, 0.2); flash(t, tA, 0.2, '220,235,255', 0.5); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide, a bright Perth morning: the date, the ground, the two sides; then the batter walks out, and something glints */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tG = VR(1, 0.3), tV = VR(1, NP(1, 0.38)) + 0.05, tL = VR(1, NP(1, 0.63)) + 0.05;
    wideGround(t, { night: false, rows: 5, y0: 800, seed: 4, sky: SKY }); sunny();
    dateCard('15 DECEMBER 1979', 'WACA GROUND, PERTH', '', t, { y: 345, t0: 0.12, t1: tG, size: 112 });
    vsChips('AUSTRALIA', AUSG, 'ENGLAND', ENGN, 668, pop(t, tV, 0.45), { mid: G });
    chip('PEHLA TEST · DOOSRA DIN', 540, 748, { bg: 'rgba(5,24,17,0.92)', fg: TAN, font: IF(900, 27), h: 50, a: fade(t, tV + 0.4, 0.25) });
    if (t >= tL - 0.1) { const u = clamp((t - tL + 0.1) / 1.5), x = lerp(1180, 640, ease('out', u)), gy = 1150, sc = 0.8, walking = u < 1, p = walking ? MOVES.walk(t, { yaw: -Math.PI / 2, speed: 1.1 }) : MOVES.idle(t, { seed: 3 }); if (!walking) p.yaw = -0.7; p.handR = 'fist';
      shadowAt(x, gy, 80); drawChar(LIL, p, x, gy, sc, { t }); const [wx, wy] = jointPos(LIL, p, x, gy, sc, 'wriR'); mbat(wx, wy, walking ? 0.2 : 0.12, 0.8, { glint: ((t - tL) % 1.6) / 0.7 });
      if (!walking) FX.glow(wx - 8, wy + 60, 130, '220,235,255', 0.35 + 0.15 * Math.sin(t * 6));
      const kn = pop(t, tL + 1.35, 0.4); if (kn > 0) { C.strokeStyle = AMB; C.lineWidth = 5; C.beginPath(); C.moveTo(wx + 26, wy + 60); C.lineTo(770, 1052); C.stroke(); withT(() => chip('NAYA BALLA', 0, 0, { bg: AMB, fg: G, font: AF(52), h: 86, padX: 30 }), { x: 880, y: 1040, s: kn, r: 0.02 }); }
      const kl = pop(t, tL + 0.5, 0.4); if (kl > 0) withT(() => { box(0, 0, 400, 150, { bg: PANEL, stroke: LINE, lw: 6 }); text('DENNIS LILLEE', 0, -34, { font: AF(50), fill: CR }); text('11*', -96, 32, { font: AF(60), fill: AMB }); text('KAL SE NOT OUT', 60, 34, { font: IF(900, 23), fill: TAN, ls: 1 }); }, { x: 270, y: 1030, s: kl }); }
    flash(t, 0.12, 0.16); header(); caption(1, t - 0.1, d - 0.1); },
  /* the bat as a drawing: its name, what it was made of and for; then the rule book of the day */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tC = VR(2, 0.1), tS = VR(2, 0.26), tN = VR(2, NP(2, 0.49)) + 0.05, tX = VR(2, 0.88);
    blueprint(t); FX.glow(560, 470, 520, '150,200,255', 0.16);
    slamIn('COMBAT', 540, 306, t, tC, 132, AMB, { ls: 6 });
    const kb = fade(t, 0.05, 0.4); C.save(); C.globalAlpha = kb; mbat(408, 500, -Math.PI / 2, 3.3, { glint: 1 - ((t - 0.3) % 2.2) / 0.9 }); C.restore();
    dim(177, 408, 590, 'HANDLE', fade(t, 0.5, 0.25)); dim(408, 903, 590, 'BLADE', fade(t, 0.65, 0.25));
    const ka = pop(t, tC + 0.35, 0.4); if (ka > 0) { C.strokeStyle = 'rgba(200,225,255,0.85)'; C.lineWidth = 3; C.beginPath(); C.moveTo(700, 452); C.lineTo(770, 404); C.stroke(); withT(() => chip('ALUMINIUM', 0, 0, { bg: STEEL, fg: GUN, font: AF(44), h: 70, padX: 26 }), { x: 870, y: 396, s: ka }); }
    const ks = pop(t, tS, 0.4); if (ks > 0) withT(() => chip('SCHOOLON KE LIYE SASTA BALLA', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 84, padX: 30 }), { x: 540, y: 706, s: ks, r: -0.012 });
    chip('LILLEE KE DOST AUR BUSINESS PARTNER KA IDEA', 540, 790, { bg: 'rgba(5,16,30,0.92)', fg: CR, font: IF(900, 27), h: 52, padX: 22, a: fade(t, tS + 0.4, 0.25) });
    chip('PICHHLE TEST MEIN BHI · BRISBANE v WEST INDIES', 540, 856, { bg: 'rgba(5,16,30,0.92)', fg: TAN, font: IF(900, 27), h: 52, padX: 22, a: fade(t, tS + 0.75, 0.25) });
    shake(t, tX, 0.3, 12, () => card(pop(t, tN, 0.4), 540, 1040, 950, 250, () => { rr(-440, -84, 120, 168, 10); fillPath('#7a1d24', '#4d1016', 5); C.fillStyle = AMB; C.fillRect(-424, -62, 88, 6); C.fillRect(-424, 52, 88, 6); text('LAWS', -380, -4, { font: AF(30), fill: AMB, ls: 2 });
      text('1979 KE NIYAM', -288, -72, { font: IF(900, 25), fill: TAN, align: 'left', ls: 3 }); text('BALLA LAKDI KA HI HO?', -288, -14, { font: AF(58), fill: CR, align: 'left' });
      const kx = pop(t, tX, 0.35); if (kx > 0) withT(() => { rr(-250, -42, 500, 84, 14); fillPath(RED); text('AISI KOI SHART NAHIN', 0, 4, { font: AF(48), fill: '#fff' }); }, { x: 10, y: 68, s: kx, r: -0.02 }); }, { bg: PANEL, stroke: t >= tX ? AMB : LINE, lw: 6 }));
    flash(t, tC, 0.16, '255,220,150', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* side-on: the drive off the metal blade, three runs; the captain's thought; the twelfth man sent out with wood */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tH = VR(3, 0.19), tR = VR(3, NP(3, 0.35)) - 0.3, tC = VR(3, 0.43), tW = VR(3, NP(3, 0.75)) + 0.05, gy = 1040, bx = 810;
    daySky(...SKY); sunny(930, 250); dayCrowd(560, 5, t, 9); field(gy, 770);
    stumps(t, 1e9, bx + 112, gy, 0.8);
    const kb = clamp((t - (tH - 1.1)) / 0.7), bowled = t > tH - 0.3, bp = bowled ? MOVES.idle(t, { seed: 3 }) : bowlPose(t, kb, 1.25); if (bowled) bp.yaw = 0.9; shadowAt(150 + 70 * kb, gy, 70); drawChar(BOWL, bp, 150 + 70 * kb, gy, 0.8, { t });
    const sw = clamp((t - (tH - 0.14)) / 0.3), p = battingPose(t, ease('out', sw) * 0.5, 0, -1.25); shadowAt(bx, gy); drawChar(LIL, p, bx, gy, 0.95, { t }); { const [wx, wy] = jointPos(LIL, p, bx, gy, 0.95, 'wriR'); mbat(wx, wy, lerp(2.6, 1.15, ease('out', sw)), 0.95, { glint: (t - tH) / 0.5 }); }
    if (t < tH) ballFly(t, tH - 0.44, 0.44, [236, 770], [bx - 76, 968], { arc: -36, r: 15 }); else ballFly(t, tH, 1.5, [bx - 76, 968], [-60, gy - 10], { arc: 30, r: 15, e: 'out' });
    FX.impactStar(t, { x: bx - 250, y: 930, t0: tH, size: 0.95, word: 'TANNN!', col: STEEL, ink: GUN }); FX.sparks(t, { x: bx - 80, y: 968, t0: tH, n: 26 });
    chip('IAN BOTHAM → DENNIS LILLEE', 540, 288, { bg: CR, fg: G, font: AF(44), h: 74, padX: 28, a: fade(t, 0.06, 0.2) });
    if (t < tW - 0.1) stamp('3 RUN', 330, 640, t, tR, { col: G, size: 112, r: -0.05, bg: AMB });
    const kc = pop(t, tC, 0.4); if (kc > 0) withT(() => { rr(-395, -70, 880, 140, 30); fillPath(CR, G, 6); text('CHAPPELL KO LAGA:', -250, -30, { font: IF(900, 26), fill: AUSG, align: 'left', ls: 2 }); text('CHAUKA HONA CHAHIYE THA', -250, 22, { font: AF(58), fill: RED, align: 'left' }); }, { x: 510, y: 428, s: kc });
    if (kc > 0) face(CHAP, 150, 428, 84 * kc, t, { expr: 'thinking', yaw: 0.45, bg: '#28556f' });
    if (t >= tW) { const u = clamp((t - tW) / 1.2), x = lerp(-90, 470, ease('out', u)), running = u < 1, q = running ? MOVES.run(t, { speed: 1.2, yaw: Math.PI / 2 }) : MOVES.idle(t, { seed: 8 }); if (!running) q.yaw = 0.9; q.handR = 'fist'; shadowAt(x, gy, 70); const [wx, wy] = jointPos(TWELFTH, q, x, gy, 0.8, 'wriR'); bat(wx + 6, wy, 0.42, 0.72); drawChar(TWELFTH, q, x, gy, 0.8, { t }); bat(wx, wy, 0.2, 0.72);
      const kw = pop(t, tW + 0.35, 0.4); if (kw > 0) withT(() => { rr(-300, -62, 600, 124, 20); fillPath(PANEL, AMB, 5); text('12TH MAN RODNEY HOGG', 0, -24, { font: AF(44), fill: CR }); text('LAKDI KE BALLE LEKAR', 0, 28, { font: IF(900, 27), fill: AMB, ls: 2 }); }, { x: 340, y: 612, s: kw }); }
    flash(t, tH, 0.14, '235,245,255', 0.4); header(); caption(3, t - 0.1, d - 0.1); },
  /* close-up: the visiting captain shows the umpires the ball; the stand-off; the clock */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tU = VR(4, 0.27), tB = VR(4, NP(4, 0.42)) + 0.05, tA = VR(4, NP(4, 0.66)) + 0.05, tT = VR(4, NP(4, 0.78)) + 0.05;
    daySky(...SKY); dayCrowd(470, 6, t * 0.6, 13); C.fillStyle = GRASS; C.fillRect(0, 700, 1080, 1220); C.fillStyle = GRASS2; C.fillRect(0, 820, 1080, 120);
    for (const [ux, sd] of [[770, 2], [930, 6]]) { const q = MOVES.listen ? MOVES.listen(t, { seed: sd }) : MOVES.idle(t, { seed: sd }); q.yaw = -0.6; shadowAt(ux, 1050, 70); drawChar(UMP, q, ux, 1050, 0.92, { t }); }
    const sc = 1.5, x = 250, gy = groundForHead(BRE, 560, sc), p = MOVES.talk(t, { yaw: 0.65, seed: 4 }); p.armR.sw = 0.95; p.armR.ab = 1.05; p.armR.el = 0.35; p.handR = 'open'; p.face.expr = 'determined'; drawChar(BRE, p, x, gy, sc, { t });
    { const [wx, wy] = jointPos(BRE, p, x, gy, sc, 'wriR'); ball(wx + 8, wy - 26, 36, { rot: 0.4 }); C.strokeStyle = '#f2d9c0'; C.lineWidth = 4; C.lineCap = 'round'; C.beginPath(); C.moveTo(wx - 6, wy - 36); C.lineTo(wx + 12, wy - 18); C.moveTo(wx + 4, wy - 40); C.lineTo(wx + 22, wy - 24); C.stroke(); }
    chip('MIKE BREARLEY · ENGLAND KE CAPTAIN', 540, 288, { bg: CR, fg: G, font: AF(42), h: 74, padX: 28, a: fade(t, 0.06, 0.2) });
    if (t < tT) bubble('', 640, 448, pop(t, tB, 0.4) * (1 - fade(t, tT - 0.2, 0.2)), { size: 68, lines: ['GEND KHARAB', 'HO RAHI HAI!'], tailX: -250, tailY: 150 });
    const ku = pop(t, tU, 0.4); if (ku > 0) withT(() => { rr(-215, -52, 430, 104, 18); fillPath(PANEL, LINE, 5); text('UMPIRE', 0, -24, { font: IF(900, 23), fill: TAN, ls: 5 }); text("MAX O'CONNELL · DON WESER", 0, 18, { font: IF(900, 26), fill: CR }); }, { x: 850, y: 618, s: ku });
    const kl = pop(t, tA, 0.4); if (kl > 0) withT(() => { rr(-330, -62, 660, 124, 22); fillPath(RED, CR, 5); text('LILLEE ADEY RAHE', 60, 4, { font: AF(66), fill: '#fff' }); mbat(-268, -40, -0.5, 0.58); }, { x: 560, y: 1004, s: kl, r: -0.015 });
    const kt = pop(t, tT, 0.4); if (kt > 0) shake(t, tT, 0.3, 10, () => withT(() => { rr(-330, -80, 660, 160, 22); fillPath(PANEL, AMB, 6); minutes(-236, 0, 54, (t - tT) / 0.9); text('KAREEB 10 MINUTE', 56, -24, { font: AF(62), fill: AMB }); text('KHEL RUKA RAHA', 56, 36, { font: IF(900, 30), fill: CR, ls: 4 }); }, { x: 690, y: 440, s: kt }));
    flash(t, tB, 0.14, '255,240,220', 0.25); header(); caption(4, t - 0.1, d - 0.1); },
  /* pitch map from above: the captain walks out with a wooden bat; the metal one flies over his head onto the outfield */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tT = VR(5, 0.8), cy = 700, L = [574, cy + 96], P0 = [150, 1004], P1 = [392, 874];
    stripes(t * 16); tint('rgba(4,20,14,0.55)'); groundTop(540, cy, 450, 440, { pl: 270, pw: 68 });
    rr(52, 1040, 200, 70, 10); fillPath('#7b5a3a', '#4c3621', 5); text('PAVILION', 152, 1077, { font: IF(900, 24), fill: CR, ls: 3 });
    const u = ease('inOut', clamp((t - 0.2) / Math.max(1.2, tT - 0.9))), cx = lerp(P0[0], P1[0], u), cyy = lerp(P0[1], P1[1], u);
    C.setLineDash([10, 12]); C.strokeStyle = 'rgba(244,236,216,0.55)'; C.lineWidth = 4; C.beginPath(); C.moveTo(P0[0], P0[1]); C.lineTo(cx, cyy); C.stroke(); C.setLineDash([]);
    dot(540, cy - 100, '#d8d2c2', { r: 15, ring: '#fff' }); dot(L[0], L[1], WHITE, { r: 22, ring: STEEL3 }); chip('LILLEE', L[0] + 96, L[1], { bg: 'rgba(5,24,17,0.9)', fg: CR, font: IF(900, 24), h: 40, padX: 14 });
    bat(cx + 4, cyy - 92, 0.12, 0.5); dot(cx, cyy, AUSG, { r: 22 }); chip('CHAPPELL', cx - 112, cyy, { bg: 'rgba(5,24,17,0.9)', fg: AMB, font: IF(900, 24), h: 40, padX: 14 });
    const k = (t - tT) / 0.95; if (k < 0) mbat(L[0] - 34, L[1] - 50, -0.35, 0.42);
    else { const e = ease('out', clamp(k)), B = [lerp(L[0] - 34, 262, e), lerp(L[1] - 20, 952, e) - Math.sin(clamp(k) * Math.PI) * 190];
      C.setLineDash([6, 12]); C.strokeStyle = 'rgba(205,213,219,0.8)'; C.lineWidth = 4; C.beginPath(); for (let i = 0; i <= 24; i++) { const kk = clamp(k) * i / 24, ee = ease('out', kk), px = lerp(L[0] - 34, 262, ee), py = lerp(L[1] - 20, 952, ee) - Math.sin(kk * Math.PI) * 190; i ? C.lineTo(px, py) : C.moveTo(px, py); } C.stroke(); C.setLineDash([]);
      withT(() => mbat(0, -18, 0, 0.46), { x: B[0], y: B[1], r: k < 1 ? k * TAU * 3 : 1.9 }); if (k >= 1) FX.dust(t, { x: 262, y: 962, t0: tT + 0.95, n: 14, col: '190,200,170', size: 0.7 }); }
    chip('GREG CHAPPELL KHUD AAYE · LAKDI KA BALLA', 540, 288, { bg: CR, fg: G, font: AF(40), h: 72, padX: 26, a: fade(t, 0.08, 0.2) });
    if (t >= tT - 0.7) { const kf = pop(t, tT - 0.7, 0.4); face(LIL, 880, 1030, 108 * kf, t, { expr: 'angry', yaw: -0.4, bg: '#7a2a25', ring: t >= tT ? AMB : CR, sc: 1.35 }); }
    if (t >= tT) shake(t, tT, 0.35, 14, () => stamp('PHENK DIYA!', 760, 430, t, tT + 0.1, { col: '#fff', size: 92, r: 0.05, bg: RED }));
    flash(t, tT, 0.16, '235,245,255', 0.35); header(); caption(5, t - 0.1, d - 0.1); },
  /* front page for the result, then the two lines of Law: the 1980 Code and today's */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tM = VR(6, NP(6, 0.27)) + 0.05, tL1 = VR(6, 0.56), tL2 = VR(6, 0.8);
    stripes(t * 20); tint('rgba(8,16,26,0.74)'); FX.glow(540, 1000, 620, '255,183,3', 0.14 * fade(t, tL2, 0.3));
    C.save(); C.translate(540, 470); C.scale(0.72, 0.72); C.translate(-540, -470); paper(t, 0.06, { y: 470, mast: 'KAHANI TIMES', date: 'PERTH · DECEMBER 1979', head: ['AUSTRALIA', '138 RUN SE JEETA'], sub: 'LILLEE: 18 RUN (c TAYLOR b BOTHAM)', hsize: 92, rot: -0.02, w: 900 }); C.restore();
    chip('BOARD KI SAZA: SIRF FATKAAR', 540, 716, { bg: 'rgba(244,236,216,0.14)', fg: TAN, font: IF(900, 27), h: 52, padX: 22, a: fade(t, 0.9, 0.25) });
    text('PHIR NIYAM MEIN LIKHA GAYA', 540, 782, { font: IF(900, 26), fill: CR, ls: 5, a: fade(t, tM, 0.25) });
    lawCard(pop(t, tL1 - 0.25, 0.4), 890, '1980 KA CODE · LAW 6', 'THE BLADE OF THE BAT SHALL BE MADE OF WOOD');
    shake(t, tL2, 0.3, 10, () => lawCard(pop(t, tL2, 0.4), 1084, 'AAJ · LAW 5.3.2', 'THE BLADE SHALL CONSIST SOLELY OF WOOD', { hot: true }));
    flash(t, 0.1, 0.14); flash(t, tL2, 0.18, '255,220,150', 0.35); header(); caption(6, t - 0.1, d - 0.1); },
  /* the signed bat and the visiting captain's line on it; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tW = VR(7, 0.14), tQ = Math.min(VR(7, NP(7, 0.32)) + 0.05, tEnd - 1.3);
    C.fillStyle = rgrad(540, 620, 80, 1150, [[0, '#33404c'], [1, '#0a0f14']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 560, 600, '200,225,255', 0.14);
    chip('TEST KE BAAD: DONO TEAMON KE SIGN', 540, 288, { bg: CR, fg: G, font: AF(42), h: 74, padX: 28, a: fade(t, 0.05, 0.2) });
    const kb = pop(t, 0.08, 0.45); if (kb > 0) { withT(() => mbat(-184, 0, -Math.PI / 2, 4.6, { glint: 1 - ((t - 0.3) % 2.6) / 1.0 }), { x: 540, y: 520, s: kb, r: -0.03 });
      C.save(); C.translate(540, 520); C.rotate(-0.03); C.globalAlpha = kb; for (let i = 0; i < 9; i++) { const a = fade(t, 0.35 + i * 0.09, 0.15); if (a <= 0) continue; C.globalAlpha = a; scribble(-160 + (i % 5) * 132 + (i > 4 ? 60 : 0), i > 4 ? 34 : -34, 100, i + 3); } C.restore(); }
    const kq = pop(t, tW, 0.4); if (kq > 0) withT(() => { C.shadowColor = 'rgba(0,0,0,0.45)'; C.shadowBlur = 26; C.shadowOffsetY = 12; rr(-450, -120, 900, 240, 10); fillPath('#f3ecd9'); C.shadowColor = 'transparent';
      const str = 'Good luck with the sales', n = Math.ceil(str.length * clamp((t - tW - 0.15) / 0.9)); C.save(); C.transform(1, 0, -0.22, 1, 0, 0); text(str.slice(0, n), -390, -26, { font: IF(700, 66), fill: INKB, align: 'left' }); C.restore();
      C.fillStyle = INKB; C.fillRect(-400, 22, 800 * clamp((t - tW - 0.2) / 0.9), 4); text('— MIKE BREARLEY, BALLE PAR', 404, 72, { font: IF(900, 27), fill: '#5b5140', align: 'right', ls: 2 }); }, { x: 540, y: 800, s: kq, r: 0.015 });
    const kk = pop(t, tQ, 0.4); if (kk > 0) shake(t, tQ, 0.3, 12, () => withT(() => { chip('SAHI', -222, 0, { bg: '#1f8a55', fg: '#fff', font: AF(92), h: 140, padX: 46 }); text('YA', 0, 4, { font: AF(60), fill: CR }); chip('GALAT?', 250, 0, { bg: RED, fg: '#fff', font: AF(92), h: 140, padX: 46 }); }, { x: 520, y: 1070, s: kk, r: -0.015 })); },
    { q: 'LILLEE: SAHI YA GALAT?', next: 'SACHIN KE 200 NOT OUT' }),
};
window.drawCover = () => { coverBase('ALUMINIUM KA BALLA!', 'JAB TEST 10 MINUTE RUK GAYA', 'PERTH · 15 DECEMBER 1979', { s1: 104, s2: 78, band: RED, c1: '#fff', c2: AMB }); tint('rgba(8,14,20,0.5)');
  rr(60, 210, 960, 160, 26); fillPath(RED); text('ALUMINIUM KA BALLA!', 540, 296, { font: AF(104), fill: '#fff' }); text('JAB TEST 10 MINUTE RUK GAYA', 540, 460, { font: AF(78), fill: AMB }); chip('PERTH · 15 DECEMBER 1979', 540, 570, { bg: CR, fg: G, font: IF(900, 36), h: 74 });
  FX.glow(640, 1080, 720, '200,225,255', 0.32); FX.speedLines(0.4, { cx: 640, cy: 1080, n: 40, a: 0.06, inner: 420 });
  C.save(); C.beginPath(); C.rect(0, 0, 1080, 1500); C.clip(); const p = MOVES.idle(0.4, { seed: 4 }); p.yaw = 0.35; p.face.expr = 'angry'; p.armR.sw = 0.5; p.armR.el = 0.6; p.handR = 'fist'; const gy = groundForHead(LIL, 900, 1.7); drawChar(LIL, p, 290, gy, 1.7, { t: 0.4 }); C.restore();
  mbat(880, 760, 0.42, 4.0, { glint: 0.42 }); FX.sparks(0.2, { x: 700, y: 1130, t0: 0, n: 40 });
  withT(() => bat(0, 0, -0.5, 1.5), { x: 500, y: 1150 });
  withT(() => chip('LAKDI NAHIN, DHAATU!', 0, 0, { bg: AMB, fg: G, font: AF(62), h: 100, padX: 30 }), { x: 380, y: 1420, r: -0.03 });
  withT(() => chip('SAHI YA GALAT?', 0, 0, { bg: RED, font: AF(78), h: 120, padX: 34 }), { x: 540, y: 1570, r: -0.03 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
