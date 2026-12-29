/* CRICKET KAHANI — Origin Story: Afghanistan, from refugee camps to the World Cup. Vertical 1080x1920.
   The story is told as a climb: a dusty camp near Peshawar where children play with a tennis ball and a plank; a federation (1995);
   the road home; a ladder of divisions (2008-2009); two front pages (2015, 2017); then one night in Delhi (15 October 2023).
   Only what the sources give is shown (claims.md). No map, no flags, no badges, no logos, no likenesses: plain coloured kits.
   The other three wins of 2023 are not named (claims.md, "Left out on purpose"); the screen says only "9 MATCH · 4 JEET".
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const AFB = '#1f5fbf', AFB2 = '#123a7a', AFR = '#c8232c', ENB = '#9fcdf2', ENN = '#15284f', DUSTA = '#e0b574', DUSTB = '#c9995a', TENT = '#efe3c8', MNT = '#a57c63', MNT2 = '#86604d',
  NIGHT = '#0a1330', DUSK2 = '#33264a', PANEL = 'rgba(8,13,32,0.94)', LINE = '#3a4f86', TURF = '#1f6a44', TURF2 = '#1b5f3d', TB = '#d3e23c', SH = ['rgba(0,0,0,0.55)', 20, 0, 9];
/* stylised figures: children and a family in plain kurta-shalwar; players in plain kits */
const KIDA = person({ name: 'Child batting', height: 250, age: 'kid', skin: '#c08a60', hair: { style: 'short', color: '#17100b' }, top: { type: 'kurta', color: '#7fa7c9' }, bottom: { type: 'shalwar', color: '#6c93b5' }, shoes: '#6b4a2a' });
const KIDB = person({ name: 'Child bowling', height: 258, age: 'kid', skin: '#b98258', hair: { style: 'short', color: '#1d130c' }, top: { type: 'kurta', color: '#d7c59d' }, bottom: { type: 'shalwar', color: '#c2af86' }, shoes: '#5a3a1a' });
const KIDC = person({ name: 'Child', height: 236, age: 'kid', skin: '#c59068', hair: { style: 'short', color: '#17100b' }, top: { type: 'kurta', color: '#8fb58a' }, bottom: { type: 'shalwar', color: '#7aa076' }, shoes: '#5a3a1a' });
const MAN = person({ name: 'Father', height: 430, skin: '#b98258', beard: 'full', beardColor: '#17100b', top: { type: 'kurta', color: '#e3dccb' }, bottom: { type: 'shalwar', color: '#d2cab6' }, shoes: '#5a3a1a' });
const WOMAN = person({ name: 'Mother', height: 392, build: 'slim', skin: '#c59068', hijab: '#7a4f6a', lashes: true, top: { type: 'kurta', color: '#5d7f8f' }, bottom: { type: 'shalwar', color: '#46626f' }, shoes: '#3a2a1a' });
const AFP = kitOf(AFB, AFR, { name: 'Afghanistan player', height: 432, skin: '#c08a60', hair: { style: 'short', color: '#17100b' }, beard: 'stubble', pants: AFB });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.25 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: SH }, o)), { x, y, s, a: clamp(k / 0.1) * (o.a ?? 1) }); }
function shadowAt(x, gy, w = 90) { C.fillStyle = 'rgba(0,0,0,0.26)'; C.beginPath(); C.ellipse(x, gy + 5, w, w * 0.13, 0, 0, TAU); C.fill(); }
function tball(x, y, r, rot = 0, a = 1) { withT(() => { circle(0, 0, r); fillPath(TB, '#8c9a1e', Math.max(2, r * 0.12)); C.save(); circle(0, 0, r); C.clip(); C.strokeStyle = '#fbfbef'; C.lineWidth = Math.max(2, r * 0.16);
  C.beginPath(); C.arc(-r * 1.05, 0, r, -1, 1); C.stroke(); C.beginPath(); C.arc(r * 1.05, 0, r, Math.PI - 1, Math.PI + 1); C.stroke(); C.restore(); }, { x, y, r: rot, a }); }
function tent(x, gy, s, col = TENT) { const dk = shade(col, -0.38); withT(() => { C.strokeStyle = dk; C.lineWidth = 3; for (const d of [-1, 1]) { C.beginPath(); C.moveTo(d * 128, -40); C.lineTo(d * 196, 6); C.stroke(); }
  poly([[58, -172], [150, 0], [214, -16], [112, -182]]); fillPath(shade(col, -0.16), dk, 4); poly([[-150, 0], [-58, -172], [58, -172], [150, 0]]); fillPath(col, dk, 5);
  poly([[-36, 0], [0, -118], [36, 0]]); fillPath(shade(col, -0.55)); C.strokeStyle = dk; C.lineWidth = 3; C.beginPath(); C.moveTo(0, -172); C.lineTo(0, -118); C.stroke(); }, { x, y: gy, s }); }
/* the camp at dusk: warm sky, two ranges of hills, rows of tents, dusty ground. gy = where the figures stand */
function camp(t, gy = 1040, { a = 1 } = {}) { C.fillStyle = grad(0, 0, 0, gy, [[0, '#e9975b'], [0.6, '#f6cf93'], [1, '#fbe6bd']]); C.fillRect(0, 0, 1080, 1920); FX.glow(830, gy - 430, 420, '255,226,160', 0.55);
  circle(830, gy - 430, 62); fillPath('#fff1c9');
  poly([[0, gy - 250], [130, gy - 420], [260, gy - 330], [400, gy - 470], [560, gy - 350], [700, gy - 440], [860, gy - 330], [980, gy - 400], [1080, gy - 320], [1080, gy], [0, gy]]); fillPath(MNT);
  poly([[0, gy - 190], [180, gy - 290], [330, gy - 220], [520, gy - 300], [690, gy - 230], [880, gy - 290], [1080, gy - 210], [1080, gy], [0, gy]]); fillPath(MNT2);
  C.fillStyle = DUSTA; C.fillRect(0, gy - 170, 1080, 1920 - gy + 170); for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? DUSTA : DUSTB; C.globalAlpha = 0.5; C.fillRect(0, gy - 170 + i * 110, 1080, 55); C.globalAlpha = 1; }
  [[70, 0.42], [250, 0.46], [440, 0.42], [640, 0.46], [830, 0.42], [1010, 0.46]].forEach(([x, s], i) => tent(x, gy - 150, s, i % 2 ? '#e6d8b8' : TENT));
  [[170, 0.62], [560, 0.6], [930, 0.64]].forEach(([x, s], i) => tent(x, gy - 78, s, i === 1 ? '#e9dcc0' : '#f2e7cf'));
  for (let i = 0; i < 26; i++) { const x = ((hash(i * 3.3) * 1300 + t * (30 + hash(i) * 50)) % 1300) - 100, y = gy - 150 + hash(i * 7.1) * 320; C.fillStyle = `rgba(255,240,205,${0.25 + 0.3 * hash(i * 5)})`; circle(x, y, 2 + hash(i * 9) * 3); C.fill(); }
  if (a < 1) tint(`rgba(8,13,32,${1 - a})`); return gy; }
/* a child with a plank for a bat: sw 0..1 through the swing; yaw < 0 faces left */
function kidBat(t, spec, x, gy, sc, sw, yaw = -1.25) { const p = battingPose(t, ease('out', clamp(sw)), 0, yaw); p.face.expr = 'happy'; shadowAt(x, gy, 64 * sc); drawChar(spec, p, x, gy, sc, { t });
  const [wx, wy] = jointPos(spec, p, x, gy, sc, yaw > 0 ? 'wriL' : 'wriR'); withT(() => { rr(-10, -16, 20, 150, 5); fillPath('#b98a52', '#6b4a2a', 3); C.fillStyle = 'rgba(107,74,42,0.5)'; C.fillRect(-10, 30, 20, 4); C.fillRect(-10, 78, 20, 4); }, { x: wx, y: wy, s: sc, r: (yaw > 0 ? 1 : -1) * lerp(-2.5, -0.85, ease('out', clamp(sw))) }); }
/* tennis-ball cricket in the dust: one child runs in and bowls, the other swings the plank, the ball sails off. Loops every 1.8 s from t0 */
function kidsCricket(t, t0, gy, { bx = 230, tx = 800, sc = 1 } = {}) { const L = 1.8, c = (((t - t0) % L) + L) % L, n = Math.floor((t - t0) / L), kb = clamp(c / 0.6), sw = clamp((c - 0.82) / 0.16), px = bx + 96 * ease('out', kb) * sc;
  const pb = c < 0.62 ? bowlPose(t, kb, 1.25) : Object.assign(MOVES.idle(t, { seed: 5 }), { yaw: 0.9 }); if (c >= 0.62) pb.face.expr = 'happy';
  shadowAt(px, gy, 60 * sc); drawChar(KIDB, pb, px, gy, sc, { t }); kidBat(t, KIDA, tx, gy, sc, c > 0.82 ? sw : 0);
  const hand = [px + 44 * sc, gy - 262 * sc], hit = [tx - 78 * sc, gy - 104 * sc];
  if (c >= 0.55 && c < 0.94) { const k = (c - 0.55) / 0.39; tball(lerp(hand[0], hit[0], k), lerp(hand[1], hit[1], ease('in', k)) - Math.sin(k * Math.PI) * 18, 16 * sc, t * 20); }
  else if (c >= 0.94) { const k = (c - 0.94) / (L - 0.94), ex = [150, 330, 60][((n % 3) + 3) % 3], ey = [gy - 640, gy - 720, gy - 580][((n % 3) + 3) % 3]; for (let j = 3; j >= 0; j--) { const kk = Math.max(0, k - j * 0.04); tball(lerp(hit[0], ex, kk), lerp(hit[1], ey, ease('out', kk)), lerp(16, 10, kk) * sc, t * 20, j ? 0.16 : 1); }
    FX.dust(t, { x: tx - 20, y: gy, t0: t - (c - 0.94), n: 10, seed: 40 + n, col: '214,176,120', size: 0.8 }); } }
/* a family on foot; dir 1 = walking right. The child can carry the plank on a shoulder (bat = true) */
function family(t, x, gy, sc, dir = 1, bat = false) { const yaw = dir * Math.PI / 2;
  [[WOMAN, -150, 0.92, 0.4], [MAN, 0, 0.95, 0], [KIDC, 150, 1.25, 0.8]].forEach(([sp, dx, spd, ph]) => { const p = MOVES.walk(t + ph, { speed: spd, yaw }); const xx = x + dir * dx * sc; shadowAt(xx, gy, (sp === KIDC ? 46 : 70) * sc); drawChar(sp, p, xx, gy, sc, { t });
    if (bat && sp === KIDC) { const [hx, hy] = jointPos(sp, p, xx, gy, sc, 'head'); withT(() => { rr(-8, -70, 16, 120, 4); fillPath('#b98a52', '#6b4a2a', 3); }, { x: hx - dir * 30 * sc, y: hy + 44 * sc, s: sc, r: dir * 0.9 }); tball(xx + dir * 70 * sc, gy - 30 * sc - Math.abs(Math.sin(t * 5.2)) * 110 * sc, 13 * sc, t * 8); } }); }
/* the ground at night under lights: sky, towers, a dark crowd with small lights in it, the outfield. Returns the y of the boundary edge */
function nightBowl(t, { y0 = 760, rows = 5, seed = 5 } = {}) { C.fillStyle = grad(0, 0, 0, y0, [[0, NIGHT], [1, DUSK2]]); C.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 22; i++) { C.fillStyle = `rgba(255,244,214,${(0.25 + 0.4 * hash(i * 3.1)) * (0.6 + 0.4 * Math.sin(t * 2 + i))})`; C.fillRect(hash(i) * 1080, hash(i * 7) * (y0 - 330), 3, 3); }
  floodlight(140, y0 - 470, 1.0, t, 1); floodlight(940, y0 - 470, 1.0, t, 1); crowd(y0, rows, t, seed);
  for (let i = 0; i < 34; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 5 + i * 2.3); C.fillStyle = `rgba(190,220,255,${0.5 * tw})`; C.fillRect(hash(i * 2.7 + seed) * 1080, y0 - 6 + hash(i * 5.3) * rows * 40, 4, 4); }
  const gy = y0 + rows * 40 + 20; C.fillStyle = TURF; C.fillRect(0, gy, 1080, 1920 - gy); for (let i = 0; i < 9; i++) { C.fillStyle = i % 2 ? TURF : TURF2; C.fillRect(0, gy + i * 90, 1080, 90); }
  C.fillStyle = 'rgba(244,236,216,0.75)'; C.fillRect(0, gy - 3, 1080, 6); return gy; }
function darkBack(t, hz = false, glow = '31,95,191') { stripes(t * 15, hz); tint('rgba(8,12,34,0.87)'); FX.glow(540, 520, 640, glow, 0.13); }
/* one rung of the ladder: i = 0 (bottom) .. 4 (top) */
function rung(i, k, main, sub, { hot = false, lead = false, t = 0 } = {}) { if (k <= 0) return; const y = 1082 - i * 130, x0 = 80 + i * 30, w = 800, h = 108;
  withT(() => { rr(-w / 2, -h / 2, w, h, 20); fillPath(hot ? AMB : PANEL, hot ? '#fff' : LINE, 5);
    if (lead) ball(-w / 2 + 56, 0, 30, { rot: t * 4 }); else { circle(-w / 2 + 56, 0, 28); fillPath(hot ? G : '#1d2a52', hot ? '#fff' : LINE, 4); text(String(i + 1), -w / 2 + 56, 3, { font: AF(34), fill: hot ? AMB : TAN }); }
    text(main, -w / 2 + 104, 4, { font: AF(main.length > 12 ? 41 : 48), fill: hot ? G : '#fff', align: 'left' }); text(sub, w / 2 - 28, 4, { font: IF(900, 24), fill: hot ? G : TAN, align: 'right', ls: 1 }); }, { x: x0 + w / 2, y, s: k }); }
function scaled(x, y, s, fn) { C.save(); C.translate(x, y); C.scale(s, s); C.translate(-x, -y); fn(); C.restore(); }
function bowlCard(k, y, name, fig, tag, { hot = false } = {}) { card(k, 770, y, 560, 138, () => { text(name, -258, -24, { font: AF(40), fill: '#fff', align: 'left' }); text(tag, -258, 32, { font: IF(900, 20), fill: hot ? AMB : TAN, align: 'left', ls: 1 }); text(fig, 258, 4, { font: AF(86), fill: AMB, align: 'right' }); }, { bg: hot ? AFB2 : PANEL, stroke: hot ? AMB : LINE, lw: 6 }); }

const DRAW_FN = {
  /* hook: the dusty camp, a plank and a tennis ball; then the lights of a World Cup night */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, NP(0, 0.46)) + 0.02, tC = VR(0, 0.74);
    if (t < tA) { const gy = camp(t, 1130); kidsCricket(t, -0.35, gy, { bx: 210, tx: 800, sc: 1.12 });
      C.fillStyle = grad(0, 0, 0, 620, [[0, 'rgba(40,20,10,0.5)'], [1, 'rgba(40,20,10,0)']]); C.fillRect(0, 0, 1080, 620);
      chip('IS TEAM NE CRICKET SEEKHA…', 540, 214, { bg: 'rgba(5,24,17,0.86)', fg: CR, font: IF(900, 32), h: 60, padX: 24, a: fade(t, 0.02, 0.15) }); slam('REFUGEE CAMP', 540, 356, t, 0.05, 164, '#fff'); slam('MEIN', 540, 500, t, 0.3, 110, AMB); }
    else { const gy = nightBowl(t, { y0: 890, rows: 5, seed: 3 }); const p = MOVES.celebrate(t - tA + 0.3, { yaw: 0 }); shadowAt(540, gy + 96, 90); drawChar(AFP, p, 540, gy + 96, 0.8, { t });
      FX.speedLines(t, { cx: 540, cy: 1000, n: 36, a: 0.05, inner: 430 }); slam('…AUR EK DIN', 540, 232, t, tA, 80, CR); slam('WORLD CUP MEIN', 540, 338, t, tA + 0.12, 124, '#fff');
      if (t >= tC) { shake(t, tC, 0.3, 14, () => stamp('CHAMPION KO HARAYA!', 540, 650, t, tC, { col: '#fff', size: 86, r: -0.025, bg: AFR })); FX.confetti(t, { t0: tC, n: 90, seed: 6 }); } }
    flash(t, 0.05, 0.18, '255,236,200', 0.55); flash(t, tA, 0.2, '255,255,255', 0.8); flash(t, tC, 0.14, '255,220,150', 0.35); caption(0, t - 0.5, d - 0.5); },
  /* the camp: families arrive in the 1980s; then the children's game near Peshawar */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tL = VR(1, 0.3), tP = VR(1, NP(1, 0.53)) + 0.04, tT = VR(1, 0.76), gy = camp(t, 1040);
    if (t < tP + 0.25) family(t, lerp(-60, 520, clamp(t / (tP + 0.25))), gy - 6, 0.6, 1); else kidsCricket(t, tP + 0.2, gy, { bx: 200, tx: 820, sc: 1 });
    C.fillStyle = grad(0, 0, 0, 640, [[0, 'rgba(40,20,10,0.55)'], [1, 'rgba(40,20,10,0)']]); C.fillRect(0, 0, 1080, 640);
    const aA = 1 - fade(t, tP - 0.1, 0.2);
    if (aA > 0) { C.save(); C.globalAlpha = aA; const k1 = pop(t, 0.08, 0.45); if (k1 > 0) withT(() => { rr(-390, -92, 780, 184, 24); fillPath(CR, G, 6); text('1980 KA DASHAK', 0, 8, { font: AF(118), fill: G }); }, { x: 540, y: 330, s: k1 });
      const k2 = pop(t, tL, 0.4); if (k2 > 0) withT(() => { rr(-420, -44, 840, 88, 18); fillPath('rgba(5,24,17,0.9)'); text('JANG SE BACHKAR · LAKHON AFGHAN PAKISTAN PAHUNCHE', 0, 2, { font: IF(900, 26), fill: CR, ls: 1 }); }, { x: 540, y: 492, s: k2 }); C.restore(); }
    const kp = pop(t, tP, 0.45); if (kp > 0) withT(() => { rr(-440, -70, 880, 140, 24); fillPath(PANEL, AMB, 6); text('PESHAWAR KE PAAS', 0, -22, { font: AF(70), fill: '#fff' }); text('REFUGEE CAMP', 0, 40, { font: IF(900, 30), fill: AMB, ls: 8 }); }, { x: 540, y: 316, s: kp });
    const kt = pop(t, tT, 0.4); if (kt > 0) shake(t, tT, 0.25, 8, () => withT(() => { rr(-330, -62, 660, 124, 62); fillPath(CR, G, 6); tball(-262, 0, 40, t * 3); text('TENNIS BALL CRICKET', 40, 4, { font: AF(56), fill: G }); }, { x: 540, y: 486, s: kt, r: -0.012 }));
    flash(t, 0.08, 0.16); flash(t, tP, 0.14, '255,240,210', 0.35); header(); caption(1, t - 0.1, d - 0.1); },
  /* 1995: a federation; 2001: the ICC; and the road home, the plank on a small shoulder */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tI = VR(2, 0.34), tH = VR(2, NP(2, 0.57)) + 0.04, tC = VR(2, NP(2, 0.78)) + 0.03;
    darkBack(t, false, '200,35,44');
    const k1 = pop(t, 0.08, 0.45); card(k1, 540, 372, 900, 226, () => { text('1995', -416, 8, { font: AF(170), fill: AMB, align: 'left', shadow: SH }); text('AFGHANISTAN', 420, -50, { font: AF(62), fill: '#fff', align: 'right' }); text('CRICKET FEDERATION', 420, 14, { font: AF(62), fill: '#fff', align: 'right' }); text('BANA', 420, 72, { font: IF(900, 30), fill: TAN, align: 'right', ls: 6 }); }, { bg: PANEL, stroke: AMB, lw: 6 });
    const k2 = pop(t, tI, 0.4); if (k2 > 0) withT(() => chip('2001 · ICC AFFILIATE MEMBER', 0, 0, { bg: CR, fg: G, font: IF(900, 34), h: 66, padX: 26 }), { x: 540, y: 540, s: k2 });
    { const kc = fade(t, 0.3, 0.3) * (1 - fade(t, tH - 0.05, 0.3)); if (kc > 0) { C.save(); C.globalAlpha = kc; rr(84, 606, 912, 572, 30); fillPath('#000', CR, 8); C.save(); rr(90, 612, 900, 560, 26); C.clip(); camp(t, 1110); kidsCricket(t, 0.2, 1110, { bx: 250, tx: 800, sc: 0.84 }); C.restore(); C.restore(); } }
    const kw = fade(t, tH - 0.05, 0.3); if (kw > 0) { C.save(); C.globalAlpha = kw; rr(84, 606, 912, 572, 30); fillPath('#000', CR, 8); C.save(); rr(90, 612, 900, 560, 26); C.clip();
        C.fillStyle = grad(0, 612, 0, 1000, [[0, '#8ec3e6'], [1, '#f6e3b9']]); C.fillRect(90, 612, 900, 560); FX.glow(250, 800, 300, '255,236,180', 0.5);
        const px = -((t - tH) * 26) % 400; poly([[90, 1000], [90 + 160 + px, 850], [400 + px, 960], [620 + px, 830], [880 + px, 950], [1100 + px, 840], [1400 + px, 960], [1400, 1172], [90, 1172]]); fillPath('#8fa98b');
        C.fillStyle = '#b9c38f'; C.fillRect(90, 1010, 900, 162); C.fillStyle = DUSTA; C.fillRect(90, 1070, 900, 60); for (let i = 0; i < 8; i++) { C.fillStyle = 'rgba(255,255,255,0.5)'; C.fillRect(90 + ((i * 150 - (t - tH) * 120) % 1200 + 1200) % 1200 - 100, 1096, 70, 6); }
        family(t, lerp(330, 560, clamp((t - tH) / 3)), 1100, 0.62, 1, true); C.restore(); C.restore();
      chip('GHAR KI ORE', 250, 656, { bg: 'rgba(5,24,17,0.86)', fg: CR, font: IF(900, 26), h: 46, padX: 18, a: fade(t, tH + 0.2, 0.2) });
      if (t >= tC) shake(t, tC, 0.3, 10, () => stamp('CRICKET BHI SAATH GAYA', 600, 740, t, tC, { col: '#fff', size: 62, r: -0.02, bg: AFR })); }
    flash(t, 0.08, 0.16); flash(t, tC, 0.14, '255,220,150', 0.3); header(); caption(2, t - 0.1, d - 0.1); },
  /* the ladder: Division Five in 2008, then rung by rung to ODI status in April 2009 */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tF = VR(3, 0.27), tU = VR(3, NP(3, 0.61)) + 0.03, tO = VR(3, 0.85), ts = [0.1, tU, tU + 0.24, tU + 0.48, tO];
    darkBack(t, true, '255,183,3'); const top = ts.reduce((m, x, i) => t >= x ? i : m, -1);
    text('WORLD CRICKET LEAGUE', 540, 290, { font: AF(88), fill: CR, a: fade(t, 0.04, 0.2), shadow: SH });
    const kf = pop(t, tF, 0.4); if (kf > 0) withT(() => chip('FINAL: JERSEY PAR 2 WICKET SE JEET', 0, 0, { bg: AFR, fg: '#fff', font: IF(900, 32), h: 64, padX: 24 }), { x: 540, y: 410, s: kf, r: -0.01 });
    [['DIVISION 5', 'JERSEY · 2008'], ['DIVISION 4', 'TANZANIA · 2008'], ['DIVISION 3', 'ARGENTINA · 2009'], ['WORLD CUP QUALIFIER', 'SOUTH AFRICA · 2009'], ['ODI STATUS', 'APRIL 2009']].forEach(([m, s], i) => rung(i, pop(t, ts[i], 0.4), m, s, { hot: i === 4, lead: i === top && i < 4, t }));
    { const a5 = fade(t, 0.3, 0.25) * (1 - fade(t, tU - 0.2, 0.2)); if (a5 > 0) { C.save(); C.globalAlpha = a5; const k = pop(t, 0.3, 0.45); card(Math.max(k, 0.01), 540, 730, 820, 380, () => { trophy(-262, 40, 1.15); text('2008', 110, -66, { font: AF(190), fill: AMB, shadow: SH }); text('DIVISION FIVE', 110, 70, { font: AF(70), fill: '#fff' }); text('CHAMPION · JERSEY', 110, 136, { font: IF(900, 30), fill: TAN, ls: 5 }); }, { bg: PANEL, stroke: AMB, lw: 6 }); C.restore(); } }
    if (t >= tO) { FX.confetti(t, { t0: tO, n: 70, seed: 9 }); flash(t, tO, 0.16, '255,220,150', 0.4); }
    flash(t, 0.08, 0.14); header(); caption(3, t - 0.1, d - 0.1); },
  /* two front pages: Dunedin 2015 and the day of Test status */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tS = VR(4, 0.3), tW = VR(4, 0.47), tD = VR(4, NP(4, 0.66)) + 0.04, tT = VR(4, 0.8);
    darkBack(t, true, '31,95,191');
    const km = ease('inOut', clamp((t - tD + 0.3) / 0.4)), ps = lerp(1.06, 0.8, km), pcx = lerp(540, 470, km), pcy = lerp(640, 480, km);
    scaled(pcx, pcy, ps, () => paper(t, 0.06, { x: pcx, y: pcy, mast: 'KAHANI TIMES', date: 'DUNEDIN · 26 FEB 2015', head: ['PEHLA WORLD CUP,', t >= tS ? 'PEHLI JEET' : ''], sub: t >= tS ? 'SCOTLAND 210 · AFGHANISTAN 211/9' : '', hsize: 84, rot: -0.04, w: 820, from: -1 }));
    if (t >= tD) scaled(610, 902, 0.8, () => paper(t, tD, { x: 610, y: 902, mast: 'KAHANI TIMES', date: '22 JUNE 2017', head: ['TEST TEAM', t >= tT ? 'KA DARJA' : ''], sub: t >= tT ? 'ICC FULL MEMBER' : '', hsize: 96, rot: 0.035, w: 820, from: 1 }));
    if (t >= tW) shake(t, tW, 0.3, 10, () => stamp('1 WICKET SE!', lerp(840, 812, km), pcy + 200 * ps, t, tW, { col: '#fff', size: 60, r: -0.06, bg: AFB }));
    const k5 = pop(t, 0.5, 0.35); if (k5 > 0) withT(() => chip('2015', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 84, padX: 26 }), { x: pcx - 377 * ps, y: pcy - 242 * ps, s: k5, r: -0.05 });
    const k7 = pop(t, tD + 0.3, 0.35); if (k7 > 0) withT(() => chip('2017', 0, 0, { bg: AMB, fg: G, font: AF(60), h: 84, padX: 26 }), { x: 912, y: 716, s: k7, r: 0.05 });
    flash(t, 0.06, 0.14); flash(t, tD, 0.14, '255,240,210', 0.35); if (t >= tT) flash(t, tT, 0.12, '255,220,150', 0.25); header(); caption(4, t - 0.1, d - 0.1); },
  /* Delhi under lights: the date, the streak, the opponent; then the board with Afghanistan's innings */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tP = VR(5, 0.2), t14 = VR(5, NP(5, 0.28)) + 0.05, tV = VR(5, NP(5, 0.56)) + 0.04, tB = VR(5, NP(5, 0.73)) + 0.04, tSc = VR(5, 0.9);
    nightBowl(t, { y0: 1010, rows: 5, seed: 13 }); tint('rgba(8,13,32,0.3)');
    dateCard('15 OCTOBER 2023', 'DELHI · WORLD CUP', '', t, { y: 306, t0: 0.08, t1: tP, size: 116 });
    const k14 = pop(t, t14, 0.4); if (k14 > 0) shake(t, t14, 0.25, 8, () => withT(() => chip('LAGATAAR 14 HAAR KE BAAD', 0, 0, { bg: AFR, fg: '#fff', font: AF(48), h: 78, padX: 30 }), { x: 540, y: 582, s: k14, r: -0.012 }));
    vsChips('AFGHANISTAN', AFB, 'ENGLAND', ENB, 680, pop(t, tV, 0.4), { fb: ENN, mid: CR });
    chip('2019 KE CHAMPION', 709, 744, { bg: AMB, fg: G, font: IF(900, 24), h: 42, padX: 16, a: fade(t, tV + 0.25, 0.2) });
    board('AFGHANISTAN · 49.5 OVER', [['SCORE', '284', { t0: tSc, vsize: 76 }], ['RAHMANULLAH GURBAZ · 57 GEND', '80', { t0: tSc + 0.4, lsize: 29 }], ['IKRAM ALIKHIL · 66 GEND', '58', { t0: tSc + 0.65, lsize: 29 }]], t, tB, { y: 792, w: 900, rowH: 80, tcol: '#8fc0ff', vsize: 58 });
    flash(t, 0.08, 0.16); flash(t, tSc, 0.12, '255,220,150', 0.25); header(); caption(5, t - 0.1, d - 0.1); },
  /* England all out; three bowlers, one of them a boy of the Peshawar camps; the margin */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tM = VR(6, NP(6, 0.24)) + 0.04, tR = VR(6, NP(6, 0.38)) + 0.03, tN = VR(6, NP(6, 0.51)) + 0.03, tNn = VR(6, 0.72), tW = VR(6, NP(6, 0.86)) + 0.04, gy = 1084;
    C.fillStyle = grad(0, 0, 0, 900, [[0, NIGHT], [1, DUSK2]]); C.fillRect(0, 0, 1080, 1920); floodlight(112, 420, 0.9, t, 1); crowd(640, 6, t, 23); C.fillStyle = TURF; C.fillRect(0, 880, 1080, 1040); C.fillStyle = TURF2; C.fillRect(0, 960, 1080, 90); C.fillStyle = TAN; C.fillRect(0, gy - 16, 1080, 130);
    FX.glow(250, 760, 460, '255,220,150', 0.16);
    if (t < tM) { const k = clamp(t / Math.max(0.5, tM - 0.1)), x = lerp(90, 250, ease('out', k)); shadowAt(x, gy, 84); drawChar(AFP, bowlPose(t, k, 1.25), x, gy, 0.9, { t }); if (k > 0.86) ballFly(t, (tM - 0.1) * 0.86, 0.3, [x + 60, gy - 380], [1120, gy - 150], { r: 16, col: '#f4f1e8' }); }
    else { const p = MOVES.celebrate(t - tM, { yaw: 0.25 }); shadowAt(250, gy, 84); drawChar(AFP, p, 250, gy, 0.9, { t }); }
    const k0 = pop(t, 0.08, 0.45); if (k0 > 0) shake(t, 0.08, 0.3, 10, () => withT(() => { rr(-450, -74, 900, 148, 24); fillPath(CR, ENN, 7); text('ENGLAND', -416, -14, { font: AF(64), fill: ENN, align: 'left' }); text('40.3 OVER', -416, 42, { font: IF(900, 26), fill: '#5a6a8a', align: 'left', ls: 3 }); text('215', 150, 6, { font: AF(118), fill: AFR, align: 'right' }); text('ALL OUT', 420, 6, { font: AF(60), fill: ENN, align: 'right' }); }, { x: 540, y: 312, s: k0 }));
    bowlCard(pop(t, tM, 0.4), 478, 'MUJEEB UR RAHMAN', '3/51', 'PLAYER OF THE MATCH');
    bowlCard(pop(t, tR, 0.4), 630, 'RASHID KHAN', '3/37', '9.3 OVER');
    if (t >= tN) { const hot = t >= tNn; bowlCard(pop(t, tN, 0.4), 782, 'MOHAMMAD NABI', hot ? '2/16' : '', hot ? '6 OVER' : '', { hot: true }); const kc = pop(t, tN + 0.25, 0.35); if (kc > 0) withT(() => chip('PESHAWAR KE CAMPON MEIN KHELE', 0, 0, { bg: AMB, fg: G, font: IF(900, 26), h: 48, padX: 18 }), { x: 770, y: 876, s: kc }); if (hot) flash(t, tNn, 0.12, '255,220,150', 0.25); }
    if (t >= tW) { shake(t, tW, 0.35, 14, () => stamp('69 RUN SE JEET!', 690, 1004, t, tW, { col: '#fff', size: 86, r: -0.03, bg: AFB })); FX.confetti(t, { t0: tW, n: 110, seed: 4 }); }
    flash(t, 0.08, 0.16, '255,255,255', 0.6); flash(t, tW, 0.16, '190,220,255', 0.4); header(); caption(6, t - 0.1, d - 0.1); },
  /* four wins in all; the question; then the end card */
  s7: t => lastShot(t, (t, S, tEnd) => { const tQ = Math.min(VR(7, NP(7, 0.19)) + 0.03, tEnd - 1.6);
    darkBack(t, false, '255,183,3');
    const k4 = pop(t, 0.1, 0.45); card(k4, 540, 362, 880, 230, () => { text('WORLD CUP 2023', 0, -70, { font: IF(900, 30), fill: TAN, ls: 8 }); text('9 MATCH · 4 JEET', 0, 28, { font: AF(116), fill: AMB, shadow: SH }); }, { bg: PANEL, stroke: AMB, lw: 6 });
    const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('AAPKA PASANDEEDA', 0, -44, { font: AF(84), fill: CR }); text('KHILADI?', 0, 56, { font: AF(108), fill: '#fff', shadow: SH }); }, { x: 540, y: 620, s: kq });
    [['RASHID KHAN', AFB], ['MOHAMMAD NABI', AFR], ['RAHMANULLAH GURBAZ', AFB2]].forEach(([n, bg], i) => { const k = pop(t, tQ + 0.3 + i * 0.2, 0.35); if (k > 0) withT(() => { rr(-330, -44, 660, 88, 44); fillPath(bg, CR, 5); text(n, 0, 4, { font: AF(52), fill: '#fff' }); }, { x: 540, y: 808 + i * 104, s: k }); });
    chip('…YA KOI AUR? COMMENT MEIN BATAIYE', 540, 1120, { bg: CR, fg: G, font: IF(900, 30), h: 56, padX: 22, a: fade(t, tQ + 1.0, 0.25) }); flash(t, 0.1, 0.16, '255,220,150', 0.35); },
    { q: 'AAPKA PASANDEEDA KHILADI?', next: 'WASIM AKRAM' }),
};
window.drawCover = () => { const gy = camp(0.6, 1560); C.fillStyle = grad(0, 0, 0, 900, [[0, 'rgba(30,14,8,0.82)'], [1, 'rgba(30,14,8,0)']]); C.fillRect(0, 0, 1080, 900);
  text('REFUGEE CAMP SE', 540, 292, { font: AF(142), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] }); text('WORLD CUP TAK', 540, 470, { font: AF(166), fill: '#fff', shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] });
  rr(60, 596, 960, 150, 26); fillPath(RED); text('AFGHANISTAN KI KAHANI', 540, 676, { font: AF(96), fill: '#fff' });
  chip('ORIGIN STORY', 540, 814, { bg: CR, fg: G, font: IF(900, 44), h: 84 });
  kidBat(0.4, KIDA, 640, gy, 2.1, 1); for (let j = 4; j >= 0; j--) tball(360 - j * 46, 1010 + j * 40, 44 - j * 4, 0.5, j ? 0.16 : 1);
  withT(() => { rr(-190, -100, 380, 200, 24); fillPath(AMB, '#fff', 7); text('2023', 0, -30, { font: AF(104), fill: G }); text('CHAMPION ENGLAND', 0, 40, { font: IF(900, 28), fill: G, ls: 1 }); text('PAR JEET', 0, 76, { font: IF(900, 28), fill: G, ls: 3 }); }, { x: 236, y: 1296, r: -0.04 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
ckBoot();
