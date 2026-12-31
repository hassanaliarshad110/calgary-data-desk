/* CRICKET KAHANI — Origin Story: Ashes asal mein hai kya? (England v Australia, The Oval, 28–29 August 1882; the Sporting Times mock obituary; Ivo Bligh's 1882–83 tour; the urn). Vertical 1080x1920.
   Pictures: a terracotta urn on a table (hook), the old ground from the stand, a bowler side-on with a figures board and a chase strip, a front page, the death notice itself
   (the 1882 wording, set in our own type), a steamer on the way to Australia with a series board, the urn beside a ruler, and a museum case.
   Only what the sources give is shown (claims.md): no date for the obituary, nobody named as the giver of the urn, no place or day for the gift, no year for its arrival at Lord's;
   what is inside is told as belief. Plain whites and plain caps, no badges, no flags, no likenesses.
   Scene times follow the voice: VR(i, f) = f of the way through line i; NP(i, f) = the long pause of line i nearest to f (pz.js, written by build.py timeline). */
const VR = (i, f) => { const S = TL.shot('s' + i); return S.vo_at + S.vo * f; };
const NP = (i, f, tol = 0.13) => { let b = f, d = tol; for (const p of ((typeof PZ !== 'undefined' && PZ[i]) || [])) if (Math.abs(p - f) < d) { d = Math.abs(p - f); b = p; } return b; };
const SEP = '#1d140d', SEP2 = '#3a2819', WOOD = '#2a1a10', WOOD2 = '#6b4a34', PAPER = '#efe6cf', INKB = '#1c1710', TERR = '#b5562f', TERD = '#74301a', TERL = '#dc8a5c';
const NAVY = '#1b3566', SKYB = '#9fcdee', GOLD = '#e8b923', AUG = '#14503a', PANEL = 'rgba(24,16,10,0.94)', LINE = '#8a6a3a', OLDP = ['#2b2b2b', '#3a3329', '#5a4a3a', '#e8e1d0', '#6b5a48', '#1f2a3a'];
const PF = (w, s, it = false) => `${it ? 'italic ' : ''}${w} ${s}px Playfair`;
const BOWL = kitOf(WHITE, AUG, { name: 'Bowler', height: 452, skin: '#e3b99c', hair: { style: 'short', color: '#2a1c10' }, beard: 'mustache', beardColor: '#2a1c10', pants: WHITE });
const ENGB = kitOf(WHITE, NAVY, { name: 'Batter', height: 424, skin: '#e8c3a6', hair: { style: 'short', color: '#6b4a2a' }, pants: WHITE });

/* ---------- this episode's own drawing ---------- */
function slam(str, x, y, t, t0, size, col, o = {}) { const k = t - t0; if (k <= 0) return; const s = 1 + 1.2 * (1 - ease('expoOut', k / 0.28)); withT(() => text(str, 0, 0, Object.assign({ font: AF(size), fill: col, shadow: ['rgba(0,0,0,0.6)', 22, 0, 10] }, o)), { x, y, s, a: clamp(k / 0.1) * (o.a ?? 1) }); }
function fig(k, x, y, w, h, top, big, sub, { bg = PANEL, stroke = LINE, cb = AMB, ct = TAN, cs = CR, size = 104 } = {}) { card(k, x, y, w, h, () => { if (top) text(top, 0, -h / 2 + 36, { font: IF(900, 25), fill: ct, ls: 3 }); text(big, 0, top ? 12 : -6, { font: AF(size), fill: cb }); if (sub) text(sub, 0, h / 2 - 32, { font: IF(900, 23), fill: cs, ls: 2 }); }, { bg, stroke, lw: 6 }); }
/* the urn: foot, stem, body, neck, lid and a paper label. Local units: base at y = 0, top of the knob at y = -392, so s = 1 is 392 px tall */
function urn(x, y, s = 1, { a = 1, label = true, rot = 0 } = {}) { withT(() => {
  C.fillStyle = 'rgba(0,0,0,0.32)'; C.beginPath(); C.ellipse(0, 5, 118, 15, 0, 0, TAU); C.fill();
  const g = grad(-118, 0, 118, 0, [[0, TERD], [0.32, TERL], [0.6, TERR], [1, TERD]]);
  C.beginPath(); C.moveTo(-78, 0); C.lineTo(78, 0); C.quadraticCurveTo(70, -26, 30, -34); C.lineTo(-30, -34); C.quadraticCurveTo(-70, -26, -78, 0); C.closePath(); fillPath(g, TERD, 4);
  C.beginPath(); C.moveTo(-30, -34); C.quadraticCurveTo(-14, -60, -24, -88); C.lineTo(24, -88); C.quadraticCurveTo(14, -60, 30, -34); C.closePath(); fillPath(g, TERD, 4);
  C.beginPath(); C.moveTo(-24, -88); C.bezierCurveTo(-134, -122, -130, -252, -58, -292); C.lineTo(58, -292); C.bezierCurveTo(130, -252, 134, -122, 24, -88); C.closePath(); fillPath(g, TERD, 4);
  C.beginPath(); C.moveTo(-58, -292); C.quadraticCurveTo(-36, -306, -44, -326); C.lineTo(44, -326); C.quadraticCurveTo(36, -306, 58, -292); C.closePath(); fillPath(g, TERD, 4);
  rr(-62, -342, 124, 18, 8); fillPath(TERR, TERD, 4);
  C.beginPath(); C.moveTo(-50, -342); C.quadraticCurveTo(0, -388, 50, -342); C.closePath(); fillPath(g, TERD, 4); circle(0, -378, 14); fillPath(TERL, TERD, 4);
  C.fillStyle = 'rgba(255,255,255,0.2)'; C.beginPath(); C.ellipse(-56, -206, 13, 54, 0.22, 0, TAU); C.fill();
  if (label) withT(() => { rr(-54, -32, 108, 64, 4); fillPath(PAPER, '#8a7a5a', 2); text('THE', 0, -12, { font: PF(700, 17), fill: INKB, ls: 2 }); text('ASHES', 0, 11, { font: PF(900, 23), fill: INKB, ls: 1 }); }, { x: 6, y: -186, r: -0.03 });
}, { x, y, s, a, r: rot }); }
function ashes(t, x, y, a = 1) { C.save(); C.globalAlpha *= a; FX.smoke(t, { x, y, spread: 50, rise: 300, n: 16, seed: 8, col: '205,195,178', wind: 26 }); C.restore(); }
/* the old ground from the far stand: a pale sky, three pavilion roofs with plain pennants, a dark-coated crowd, the outfield. Returns the y of the boundary edge */
function oldGround(t, { y0 = 760, rows = 5, seed = 5 } = {}) { C.fillStyle = grad(0, 0, 0, y0, [[0, '#c7b487'], [1, '#f1e2bf']]); C.fillRect(0, 0, 1080, 1920);
  for (const [x, w, h] of [[30, 310, 110], [385, 310, 150], [740, 310, 110]]) { C.fillStyle = '#6b4a34'; poly([[x, y0 - 30], [x + w / 2, y0 - 30 - h], [x + w, y0 - 30]]); C.fill(); C.fillStyle = PAPER; C.fillRect(x + 18, y0 - 36, w - 36, 9);
    const fx = x + w / 2, fy = y0 - 30 - h; C.fillStyle = '#4a3324'; C.fillRect(fx - 3, fy - 62, 6, 62); const fl = Math.sin(t * 5 + x) * 6; C.fillStyle = RED; poly([[fx + 3, fy - 62], [fx + 62, fy - 50 + fl], [fx + 3, fy - 38]]); C.fill(); }
  dayCrowd(y0, rows, t, seed, 1, OLDP);
  const gy = y0 + rows * 40 + 20; for (let i = 0; i < 12; i++) { C.fillStyle = i % 2 ? '#3f7d46' : '#39733f'; C.fillRect(0, gy + i * 90, 1080, 90); } C.fillStyle = 'rgba(244,236,216,0.85)'; C.fillRect(0, gy - 3, 1080, 6); return gy; }
/* England's chase: a strip from 0 to the target of 85, filled to val */
const CHX = v => 124 + 800 * (v / 85);
function chase(val, y, a = 1) { if (a <= 0) return; C.save(); C.globalAlpha *= a; rr(112, y - 34, 856, 68, 34); fillPath('rgba(12,8,5,0.95)', LINE, 4);
  if (val > 0) { const bw = Math.max(56, CHX(val) - 124); rr(124, y - 24, bw, 48, 24); fillPath(grad(124, 0, 924, 0, [[0, NAVY], [1, SKYB]])); text(String(Math.round(val)), 124 + bw - 16, y + 3, { font: AF(38), fill: '#fff', align: 'right' }); }
  C.fillStyle = RED; C.fillRect(CHX(85) - 3, y - 62, 6, 124); chip('LAKSHYA 85', CHX(85) - 82, y - 84, { bg: RED, fg: '#fff', font: IF(900, 26), h: 46, padX: 16 });
  text('ENGLAND KI DOOSRI PAARI', 124, y - 80, { font: IF(900, 24), fill: TAN, align: 'left', ls: 2 }); C.restore(); }
/* the death notice, as printed in 1882 (public domain), set in our own type. marks = [tHead, tDied, tLament, tNB, tAshes] */
function notice(t, m, x, y, k = 1, rot = -0.012) { const W = 880, H = 760, F = (t0, d = 0.3) => fade(t, t0, d);
  withT(() => { C.shadowColor = 'rgba(0,0,0,0.5)'; C.shadowBlur = 34; C.shadowOffsetY = 16; rr(-W / 2, -H / 2, W, H, 6); fillPath(PAPER); C.shadowColor = 'transparent';
    rr(-W / 2 + 20, -H / 2 + 20, W - 40, H - 40, 2); fillPath(null, INKB, 9); rr(-W / 2 + 38, -H / 2 + 38, W - 76, H - 76, 2); fillPath(null, INKB, 2);
    text('In Affectionate Remembrance', 0, -288, { font: PF(600, 50, true), fill: INKB, a: F(m[0]), maxW: 760 }); text('OF', 0, -232, { font: PF(700, 24), fill: INKB, ls: 5, a: F(m[0]) });
    text('ENGLISH CRICKET,', 0, -166, { font: PF(900, 66), fill: INKB, a: F(m[0] + 0.25), maxW: 760 });
    text('WHICH DIED AT THE OVAL', 0, -92, { font: PF(700, 38), fill: INKB, ls: 2, a: F(m[1]), maxW: 760 }); text('ON', 0, -50, { font: PF(700, 22), fill: INKB, ls: 5, a: F(m[1]) });
    text('29th AUGUST, 1882,', 0, -2, { font: PF(800, 50), fill: INKB, a: F(m[1] + 0.2), maxW: 760 });
    text('Deeply lamented by a large circle of', 0, 68, { font: PF(500, 31, true), fill: INKB, a: F(m[2]), maxW: 760 }); text('sorrowing friends and acquaintances.', 0, 108, { font: PF(500, 31, true), fill: INKB, a: F(m[2]), maxW: 760 });
    text('R. I. P.', 0, 172, { font: PF(900, 44), fill: INKB, ls: 6, a: F(m[2] + 0.3) });
    C.globalAlpha = F(m[2] + 0.3); C.fillStyle = INKB; C.fillRect(-330, 212, 660, 3); C.globalAlpha = 1;
    const ka = F(m[4], 0.35); if (ka > 0) { C.fillStyle = 'rgba(255,183,3,0.6)'; C.fillRect(-206, 284, 412 * ka, 44); }
    text('N.B.—The body will be cremated and the', 0, 262, { font: PF(700, 33), fill: INKB, a: F(m[3]), maxW: 760 }); text('ashes taken to Australia.', 0, 306, { font: PF(700, 33), fill: INKB, a: F(m[3]), maxW: 760 });
    const kb = F(m[3], 0.25); if (kb > 0) { C.globalAlpha = kb; rr(-392, 234, 784, 100, 10); fillPath(null, RED, 5); C.globalAlpha = 1; }
  }, { x, y, s: k, r: rot }); }
/* a steamer with two masts: hull, deck house, funnel, sails; bobbing on the swell */
function ship(x, y, t, s = 1) { withT(() => { const b = Math.sin(t * 2.2) * 6;
  C.save(); C.translate(0, b); C.rotate(Math.sin(t * 2.2 + 1) * 0.02);
  for (const mx of [-96, 104]) { C.fillStyle = '#3a2819'; C.fillRect(mx - 4, -250, 8, 190); C.beginPath(); C.moveTo(mx + 6, -240); C.quadraticCurveTo(mx + 96, -196, mx + 6, -150); C.closePath(); fillPath(PAPER, '#b9ad92', 3); C.beginPath(); C.moveTo(mx + 6, -140); C.quadraticCurveTo(mx + 82, -110, mx + 6, -78); C.closePath(); fillPath(PAPER, '#b9ad92', 3); }
  rr(-22, -150, 44, 96, 6); fillPath('#2b2b2b'); C.fillStyle = RED; C.fillRect(-22, -128, 44, 16);
  rr(-120, -86, 240, 40, 6); fillPath(PAPER, '#8a7a5a', 3); for (let i = 0; i < 6; i++) { circle(-92 + i * 37, -66, 7); fillPath('#3b5a6b'); }
  poly([[-226, -50], [236, -50], [196, 26], [-180, 26]]); fillPath('#2a1a10', '#120b06', 4); C.fillStyle = RED; C.fillRect(-190, 4, 392, 10); C.restore();
  C.save(); C.globalAlpha = 0.75; FX.smoke(t, { x: 0, y: -160, spread: 20, rise: 190, n: 12, seed: 4, col: '90,84,78', wind: -150 }); C.restore(); }, { x, y, s }); }
function sea(t, y0) { for (let i = 0; i < 9; i++) { const y = y0 + i * 46; C.fillStyle = i % 2 ? '#2f6f8f' : '#27627f'; C.beginPath(); C.moveTo(0, 1920); C.lineTo(0, y); for (let x = 0; x <= 1080; x += 40) C.lineTo(x, y + Math.sin(x * 0.02 + t * 2 + i * 1.3) * 9); C.lineTo(1080, 1920); C.closePath(); C.fill(); } }
/* a caption shown in two halves, split where the second half begins */
function cap2(i, t, d, ts, mr, me) { const [ra, rb] = splitAt(CAP_R[i], mr), [ea, eb] = splitAt(CAP_E[i], me); if (t < ts - 0.05) captionText(ra, ea, t - 0.1, ts - 0.15); else captionText(rb, eb, t - ts + 0.05, d - ts - 0.05); }

const DRAW_FN = {
  /* hook: the urn on a table, a wisp of ash, and what the word means; then a front page slides in behind it */
  s0: t => { const S = TL.shot('s0'), d = S.dur, tA = VR(0, NP(0, 0.36)) + 0.03, tM = VR(0, 0.7);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, SEP], [0.6, SEP2], [1, '#5a3a22']]); C.fillRect(0, 0, 1080, 1920); FX.glow(540, 1050, 640, '255,190,120', 0.24);
    C.fillStyle = WOOD; C.fillRect(0, 1226, 1080, 700); C.fillStyle = WOOD2; C.fillRect(0, 1226, 1080, 14);
    if (t >= tA) paper(t, tA, { x: 540, y: 700, mast: 'AKHBAAR · LONDON · 1882', head: ['“ENGLISH CRICKET', 'KI MAUT”'], hsize: 92, rot: -0.04, w: 800, from: 1 });
    ashes(t + 3, 540, 850, 0.8); urn(540, 1234, 0.98);
    if (t < tA) { slam('ASHES', 540, 340, t, 0.05, 260, CR); shake(t, 0.42, 0.3, 12, () => slam('= RAAKH', 540, 580, t, 0.42, 200, AMB)); }
    else { slam('YEH NAAM NIKLA', 540, 262, t, tA, 96, CR); shake(t, tM, 0.3, 12, () => slam('AKHBAAR KE MAZAAQ SE!', 540, 384, t, tM, 104, AMB)); }
    flash(t, 0.05, 0.16, '255,240,210', 0.5); flash(t, 0.42, 0.14, '255,220,150', 0.3); flash(t, tA, 0.14, '255,240,210', 0.35); caption(0, t - 0.5, d - 0.5); },
  /* stadium wide: the date and the ground, the two sides, the scores so far, and the small target */
  s1: t => { const S = TL.shot('s1'), d = S.dur, tP = VR(1, 0.3), tV = VR(1, NP(1, 0.45)) + 0.05, t85 = VR(1, 0.84);
    oldGround(t, { y0: 800, rows: 5, seed: 17 }); tint('rgba(36,26,18,0.2)');
    dateCard('29 AUGUST 1882', 'THE OVAL · LONDON', 'TEST MATCH · DOOSRA DIN', t, { y: 336, t0: 0.08, t1: tP, size: 124 });
    vsChips('ENGLAND', NAVY, 'AUSTRALIA', AUG, 654, pop(t, tV, 0.4), { fb: GOLD, mid: INKB });
    const ks = pop(t, tV + 0.35, 0.4); if (ks > 0) withT(() => chip('AUSTRALIA 63 & 122 · ENGLAND 101', 0, 0, { bg: PANEL, fg: CR, font: IF(900, 30), h: 58, padX: 24 }), { x: 540, y: 750, s: ks });
    const kc = pop(t, t85 - 0.45, 0.4); if (kc > 0) shake(t, t85, 0.3, 10, () => card(kc, 540, 1030, 780, 270, () => { text('ENGLAND KO JEET KE LIYE', 0, -98, { font: IF(900, 28), fill: TAN, ls: 5 }); text(t >= t85 ? 'SIRF 85 RUN' : 'SIRF …', 0, 4, { font: AF(128), fill: AMB }); text('CHAUTHI PAARI KA LAKSHYA', 0, 100, { font: IF(900, 26), fill: CR, ls: 4 }); }, { bg: PANEL, stroke: LINE, lw: 6 }));
    flash(t, 0.08, 0.16); flash(t, t85, 0.14, '255,220,150', 0.3); header(); caption(1, t - 0.1, d - 0.1); },
  /* side-on: the bowler runs in and breaks the stumps; his figures; then the chase strip stopping short of the line */
  s2: t => { const S = TL.shot('s2'), d = S.dur, tN = VR(2, NP(2, 0.26)) + 0.03, t14 = VR(2, NP(2, 0.36)) + 0.05, tH = Math.max(1.5, VR(2, 0.3)), t77 = VR(2, NP(2, 0.52)) + 0.05, tAO = VR(2, 0.68), tW = VR(2, NP(2, 0.77)) + 0.05, gy = 800;
    C.fillStyle = grad(0, 0, 0, 470, [[0, '#c7b487'], [1, '#f1e2bf']]); C.fillRect(0, 0, 1080, 1920); dayCrowd(470, 4, t, 9, 1, OLDP); field(gy, 640);
    C.fillStyle = SEP; C.fillRect(0, 916, 1080, 1010); C.fillStyle = WOOD2; C.fillRect(0, 916, 1080, 8);
    stumps(t, tH, 826, gy + 14, 0.72);
    { const k = clamp((t - (tH - 1.4)) / 1.1), x = lerp(-40, 330, ease('out', k)), p = t < tH - 0.25 ? bowlPose(t, k) : Object.assign(MOVES.idle(t, { seed: 4 }), { yaw: 1.25 }); if (t >= tH + 0.1) p.face.expr = 'determined';
      C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(x, gy + 18, 70, 9, 0, 0, TAU); C.fill(); drawChar(BOWL, p, x, gy + 14, 0.7, { t });
      ballFly(t, tH - 0.3, 0.3, [x + 40, gy - 300], [850, gy - 120], { r: 13 }); }
    FX.sparks(t, { x: 852, y: gy - 130, t0: tH, n: 18, seed: 6 });
    plate('FRED SPOFFORTH', 'AUSTRALIA · GENDBAAZ', GOLD, 318, pop(t, 0.1, 0.45));
    const kn = pop(t, tN, 0.4); if (kn > 0) withT(() => chip('“THE DEMON”', 0, 0, { bg: RED, fg: '#fff', font: AF(50), h: 78, padX: 26 }), { x: 836, y: 424, s: kn, r: -0.06 });
    const off = 1 - fade(t, t77 - 0.12, 0.15);
    if (off > 0) { C.save(); C.globalAlpha = off; fig(pop(t, t14, 0.4), 200, 1050, 296, 200, 'PEHLI PAARI', '7/46', 'WICKET / RUN');
      fig(pop(t, t14 + 0.22, 0.4), 540, 1050, 296, 200, 'DOOSRI PAARI', '7/44', 'WICKET / RUN'); fig(pop(t, t14 + 0.44, 0.4), 880, 1050, 296, 200, 'MATCH MEIN', '14/90', '14 WICKET', { bg: AMB, stroke: '#fff', cb: G, ct: G, cs: G }); C.restore(); }
    if (t >= t77 - 0.1) { chase(77 * ease('out', clamp((t - t77) / Math.max(0.5, tAO - t77 + 0.2))), 1040, fade(t, t77 - 0.05, 0.2));
      const ka = pop(t, tAO, 0.4); if (ka > 0) shake(t, tAO, 0.3, 10, () => withT(() => chip('ENGLAND 77 ALL OUT', 0, 0, { bg: RED, fg: '#fff', font: AF(54), h: 80, padX: 28 }), { x: 540, y: 1150, s: ka }));
      const kw = pop(t, tW, 0.4); if (kw > 0) withT(() => chip('AUSTRALIA 7 RUN SE JEETA', 0, 0, { bg: AMB, fg: G, font: AF(50), h: 78, padX: 26 }), { x: 540, y: 1244, s: kw }); }
    flash(t, tH, 0.18, '255,240,210', 0.55); flash(t, tAO, 0.14, '255,200,200', 0.25); header(); cap2(2, t, d, t77, 'England 77', 'England all out'); },
  /* a beaten batter walks off under the first-defeat card; then the front page lands and is stamped */
  s3: t => { const S = TL.shot('s3'), d = S.dur, tK = VR(3, NP(3, 0.46)) + 0.05, tN = VR(3, NP(3, 0.82)) + 0.08;
    oldGround(t, { y0: 640, rows: 5, seed: 31 }); tint('rgba(36,26,18,0.42)');
    { const p = MOVES.walk(t, { speed: 0.55, yaw: -1.15 }); p.lean = 0.14; p.face.expr = 'sad'; const x = 800 - t * 46; C.fillStyle = 'rgba(0,0,0,0.25)'; C.beginPath(); C.ellipse(x, 1176, 76, 10, 0, 0, TAU); C.fill(); drawChar(ENGB, p, x, 1170, 0.86, { t });
      const [wx, wy] = jointPos(ENGB, p, x, 1170, 0.86, 'wriL'); withT(() => bat(0, 0, 0, 0.7), { x: wx, y: wy, r: 0.25 }); }
    const a0 = 1 - fade(t, tK - 0.1, 0.2); if (a0 > 0) { C.save(); C.globalAlpha = a0; fig(pop(t, 0.08, 0.4), 540, 430, 880, 270, 'ENGLAND · APNE GHAR MEIN', 'PEHLI HAAR', 'AUSTRALIA SE · THE OVAL, 1882', { bg: RED, stroke: CR, cb: '#fff', ct: '#fff', size: 128 }); C.restore(); }
    if (t >= tK - 0.1) { tint(`rgba(20,14,8,${0.66 * fade(t, tK - 0.1, 0.3)})`);
      const k0 = pop(t, tK, 0.4); if (k0 > 0) withT(() => chip('KUCH DIN BAAD · LONDON', 0, 0, { bg: CR, fg: G, font: AF(48), h: 76, padX: 28 }), { x: 540, y: 290, s: k0 });
      paper(t, tK + 0.15, { x: 540, y: 690, mast: 'THE SPORTING TIMES', date: 'LONDON · 1882', head: ['“ENGLISH CRICKET', 'KI MAUT”'], hsize: 100, rot: -0.03, w: 860, from: -1 });
      shake(t, tN, 0.3, 12, () => stamp('NAKLI SHOK KHABAR', 540, 1030, t, tN, { col: RED, size: 86, r: -0.05, bg: CR }));
      chip('MOCK OBITUARY · EK MAZAAQ', 540, 1154, { bg: AMB, fg: G, font: IF(900, 30), h: 56, padX: 22, a: fade(t, tN + 0.45, 0.25) }); }
    flash(t, 0.08, 0.14, '255,200,200', 0.3); flash(t, tK + 0.15, 0.14, '255,240,210', 0.35); flash(t, tN, 0.14, '255,220,150', 0.3); header(); cap2(3, t, d, tK, 'Kuch din baad', 'A few days later'); },
  /* the notice itself, line by line as the voice translates it; the N.B. boxed, and the last words marked */
  s4: t => { const S = TL.shot('s4'), d = S.dur, tA = 0.12, tD = VR(4, NP(4, 0.36)) + 0.03, tL = VR(4, 0.47), tNB = VR(4, NP(4, 0.55)) + 0.03, tR = VR(4, NP(4, 0.76)) + 0.2;
    stripes(t * 10, true); tint('rgba(24,16,10,0.9)'); FX.glow(540, 660, 700, '255,210,150', 0.12);
    notice(t, [tA, tD, tL, tNB, tR], 540, 664 + (1 - ease('expoOut', (t - 0.04) / 0.5)) * 1000);
    chip('THE SPORTING TIMES, 1882 · LIKHNE WALE: REGINALD SHIRLEY BROOKS', 540, 1160, { bg: PANEL, fg: TAN, font: IF(800, 24), h: 50, padX: 20, a: fade(t, tD, 0.3) });
    const ks = pop(t, tR + 0.25, 0.4); if (ks > 0) shake(t, tR + 0.25, 0.3, 10, () => withT(() => chip('ASHES = RAAKH', 0, 0, { bg: AMB, fg: G, font: AF(56), h: 84, padX: 28 }), { x: 800, y: 1076, s: ks, r: -0.06 }));
    flash(t, 0.06, 0.14); flash(t, tNB, 0.12, '255,220,150', 0.25); header(); cap2(4, t, d, tNB, 'Aur neeche', 'And below'); },
  /* the voyage: a steamer from England to Australia, the captain's plate, his purpose; then the three Tests and the result */
  s5: t => { const S = TL.shot('s5'), d = S.dur, tB = VR(5, 0.16), tGo = VR(5, 0.36), tR = VR(5, NP(5, 0.56)) + 0.05, tS = VR(5, NP(5, 0.72)) + 0.05, t21 = VR(5, 0.87);
    C.fillStyle = grad(0, 0, 0, 760, [[0, '#e3bf80'], [1, '#f6e7c4']]); C.fillRect(0, 0, 1080, 1920); circle(850, 560, 64); fillPath('#fff3d0'); FX.glow(850, 560, 260, '255,230,170', 0.4);
    sea(t, 790); ship(lerp(200, 850, ease('inOut', clamp((t - tGo) / Math.max(2, d - tGo - 0.6)))), 858, t, 0.66); sea(t + 4, 868);
    C.fillStyle = SEP; C.fillRect(0, 940, 1080, 980); C.fillStyle = WOOD2; C.fillRect(0, 940, 1080, 8);
    const k0 = pop(t, 0.06, 0.4); if (k0 > 0) withT(() => chip('KUCH HAFTE BAAD', 0, 0, { bg: CR, fg: G, font: AF(46), h: 72, padX: 26 }), { x: 540, y: 272, s: k0 });
    plate('IVO BLIGH', 'ENGLAND KE NAYE KAPTAAN', GOLD, 406, pop(t, tB, 0.45));
    const kr = pop(t, tGo, 0.4); if (kr > 0) withT(() => { chip('ENGLAND', -330, 0, { bg: NAVY, fg: '#fff', font: AF(40), h: 64, padX: 22 }); chip('AUSTRALIA', 316, 0, { bg: AUG, fg: GOLD, font: AF(40), h: 64, padX: 22 });
      C.strokeStyle = INKB; C.lineWidth = 6; C.setLineDash([16, 12]); C.beginPath(); C.moveTo(-236, 0); C.lineTo(196, 0); C.stroke(); C.setLineDash([]); poly([[196, -16], [228, 0], [196, 16]]); fillPath(INKB); text('1882–83', -20, -34, { font: IF(900, 28), fill: INKB, ls: 3 }); }, { x: 540, y: 548, s: kr });
    const kp = pop(t, tR, 0.4); if (kp > 0) withT(() => chip('MAQSAD: “RAAKH” WAPAS LAANA', 0, 0, { bg: AMB, fg: G, font: AF(44), h: 70, padX: 26 }), { x: 540, y: 636, s: kp, r: -0.012 });
    fig(pop(t, tS, 0.4), 200, 1040, 296, 170, 'PEHLA TEST', 'AUSTRALIA', '', { cb: GOLD, size: 56 }); fig(pop(t, tS + 0.25, 0.4), 540, 1040, 296, 170, 'DOOSRA TEST', 'ENGLAND', '', { cb: SKYB, size: 56 }); fig(pop(t, tS + 0.5, 0.4), 880, 1040, 296, 170, 'TEESRA TEST', 'ENGLAND', '', { cb: SKYB, size: 56 });
    const kw = pop(t, t21, 0.4); if (kw > 0) shake(t, t21, 0.3, 10, () => withT(() => chip('3 MATCH KI SERIES · ENGLAND 2–1', 0, 0, { bg: NAVY, fg: '#fff', font: AF(50), h: 78, padX: 28 }), { x: 540, y: 1178, s: kw }));
    text('BAAD MEIN EK AUR MATCH HUA: AUSTRALIA JEETA', 540, 1252, { font: IF(800, 24), fill: TAN, ls: 1, a: fade(t, t21 + 0.15, 0.2) });
    flash(t, 0.06, 0.14); flash(t, t21, 0.14, '255,220,150', 0.3); header(); cap2(5, t, d, tS, '3 matchon', 'He won'); },
  /* the urn close up beside a ruler; then the question of what is inside */
  s6: t => { const S = TL.shot('s6'), d = S.dur, tK = VR(6, 0.2), tH = VR(6, 0.4), tQ = VR(6, NP(6, 0.52)) + 0.03, tG = VR(6, NP(6, 0.62)) + 0.05, tP = VR(6, NP(6, 0.83)) + 0.05, UX = 350, UY = 1040, US = 1.56, top = UY - 392 * US;
    C.fillStyle = rgrad(400, 760, 80, 1200, [[0, '#6a4426'], [1, '#150e08']]); C.fillRect(0, 0, 1080, 1920); C.fillStyle = WOOD; C.fillRect(0, UY, 1080, 900); C.fillStyle = WOOD2; C.fillRect(0, UY, 1080, 12);
    FX.glow(UX, 760, 420, '255,200,140', 0.2); urn(UX, UY, US);
    const k0 = pop(t, 0.08, 0.4); if (k0 > 0) withT(() => chip('AUSTRALIA MEIN MILA · TOHFA', 0, 0, { bg: CR, fg: G, font: AF(44), h: 70, padX: 26 }), { x: 540, y: 270, s: k0 });
    const k1 = pop(t, tK, 0.4); if (k1 > 0) withT(() => chip('MITTI KA NANHA KALASH (URN)', 0, 0, { bg: TERR, fg: '#fff', font: IF(900, 30), h: 56, padX: 22 }), { x: 540, y: 352, s: k1 });
    const first = 1 - fade(t, tQ - 0.15, 0.15);
    if (first > 0) { C.save(); C.globalAlpha = first; const g = ease('out', clamp((t - tH + 0.45) / 0.45)); if (g > 0) { const y1 = lerp(UY, top, g); C.fillStyle = CR; C.fillRect(612, y1, 6, UY - y1); C.fillRect(596, UY - 3, 38, 6); C.fillRect(596, y1 - 3, 38, 6);
        for (let c = 1; c <= 10; c++) { const yy = UY - c * (UY - top) / 10.5; if (yy > y1) C.fillRect(618, yy - 2, c % 5 ? 14 : 26, 4); } }
      const kh = pop(t, tH, 0.4); if (kh > 0) withT(() => { text('10.5', 0, 0, { font: AF(200), fill: AMB, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }); text('CENTIMETRE', 0, 122, { font: IF(900, 40), fill: CR, ls: 4 }); chip('BAS ITNA OONCHA', 0, 200, { bg: PANEL, fg: TAN, font: IF(900, 28), h: 54, padX: 20 }); }, { x: 856, y: 620, s: kh }); C.restore(); }
    if (t >= tQ) { const q = 0.6 + 0.4 * Math.sin(t * 6); FX.glow(UX + 8, UY - 190 * US, 150, '255,230,170', 0.35 * q);
      slam('ANDAR', 846, 500, t, tQ, 120, CR); slam('KYA HAI?', 846, 630, t, tQ + 0.12, 120, AMB);
      card(pop(t, tG, 0.4), 846, 812, 420, 180, () => { text('MAANA JAATA HAI', 0, -52, { font: IF(900, 26), fill: TAN, ls: 3 }); text('EK GILLI KI RAAKH', 0, 6, { font: AF(54), fill: '#fff' }); text('GILLI = BAIL', 0, 58, { font: IF(900, 24), fill: AMB, ls: 3 }); }, { bg: PANEL, stroke: LINE, lw: 6 });
      const kp = pop(t, tP, 0.4); if (kp > 0) shake(t, tP, 0.3, 10, () => withT(() => chip('PAKKA KOI NAHIN JAANTA', 0, 0, { bg: RED, fg: '#fff', font: IF(900, 28), h: 60, padX: 20 }), { x: 846, y: 962, s: kp, r: -0.03 })); }
    flash(t, 0.08, 0.14); flash(t, tH, 0.12, '255,220,150', 0.25); flash(t, tQ, 0.12, '255,240,210', 0.3); header(); cap2(6, t, d, tQ, 'Andar kya hai?', 'What is inside?'); },
  /* the museum case: not a trophy, a personal gift, and where it lives; the question; then the end card */
  s7: t => { const S = TL.shot('s7'), cutK = S.cut ?? 0.68, tEnd = S.vo_at + S.vo * cutK; const [ra, rb] = splitAt(CAP_R[7], 'Agli kahani'), [ea, eb] = splitAt(CAP_E[7], 'Next:');
    if (t >= tEnd) { endCard(t, t - tEnd, { q: 'SABSE YAADGAAR ASHES SERIES?', next: 'HAWK-EYE KAISE KAAM KARTA HAI?' }); captionText(rb, eb, t - tEnd, S.vo_at + S.vo + 0.6 - tEnd); return; }
    const tT = 0.14, tG = Math.min(VR(7, 0.17), tEnd - 5), tM = Math.min(VR(7, NP(7, 0.245)) + 0.03, tEnd - 4.2), tQ = Math.min(VR(7, NP(7, 0.405)) + 0.03, tEnd - 1.8);
    C.fillStyle = grad(0, 0, 0, 1920, [[0, '#262a36'], [0.55, '#171a22'], [1, '#0d0f14']]); C.fillRect(0, 0, 1080, 1920); C.fillStyle = '#10131a'; C.fillRect(0, 1210, 1080, 710); C.fillStyle = '#3a3f4c'; C.fillRect(0, 1210, 1080, 8);
    C.save(); C.globalCompositeOperation = 'lighter'; C.fillStyle = grad(0, 420, 0, 1000, [[0, 'rgba(255,235,190,0.16)'], [1, 'rgba(255,235,190,0)']]); poly([[470, 400], [610, 400], [800, 1010], [280, 1010]]); C.fill(); C.restore();
    rr(380, 1000, 320, 214, 6); fillPath('#3a3f4c', '#1e2129', 5); C.fillStyle = '#4a5060'; C.fillRect(366, 988, 348, 20);
    urn(540, 986, 0.92); FX.glow(540, 800, 300, '255,220,160', 0.16);
    rr(360, 540, 360, 448, 10); fillPath('rgba(200,225,255,0.07)', 'rgba(220,235,255,0.75)', 5); C.strokeStyle = 'rgba(255,255,255,0.35)'; C.lineWidth = 6; C.lineCap = 'round'; C.beginPath(); C.moveTo(392, 700); C.lineTo(392, 580); C.moveTo(410, 610); C.lineTo(410, 572); C.stroke();
    shake(t, tT, 0.3, 12, () => stamp('TROPHY NAHIN', 540, 322, t, tT, { col: RED, size: 100, r: -0.05, bg: CR }));
    const kg = pop(t, tG, 0.4); if (kg > 0) withT(() => chip('EK NIJI TOHFA · MCC KE MUTABIQ', 0, 0, { bg: AMB, fg: G, font: IF(900, 32), h: 62, padX: 24 }), { x: 540, y: 462, s: kg });
    card(pop(t, tM, 0.4), 540, 1104, 560, 130, () => { text('IS KALASH KA GHAR', 0, -32, { font: IF(900, 24), fill: TAN, ls: 4 }); text('MCC MUSEUM · LORD’S', 0, 22, { font: AF(56), fill: CR }); }, { bg: PANEL, stroke: GOLD, lw: 5 });
    if (t >= tQ) { tint(`rgba(10,12,18,${0.8 * fade(t, tQ, 0.25)})`); const kq = pop(t, tQ, 0.4); if (kq > 0) withT(() => { text('AAPKI SABSE YAADGAAR', 0, -84, { font: AF(92), fill: CR }); text('ASHES SERIES?', 0, 50, { font: AF(160), fill: AMB, shadow: ['rgba(0,0,0,0.5)', 18, 0, 8] }); }, { x: 540, y: 660, s: kq });
      chip('COMMENT MEIN BATAIYE', 540, 880, { bg: CR, fg: G, font: IF(900, 32), h: 60, padX: 24, a: fade(t, tQ + 0.7, 0.25) }); }
    flash(t, tT, 0.16, '255,220,150', 0.35); header(); if (t < tQ - 0.05) { const [r1] = splitAt(ra, 'Aapki'), [e1] = splitAt(ea, 'Which'); captionText(r1, e1, t - 0.1, tQ - 0.15); } else { const [, r2] = splitAt(ra, 'Aapki'), [, e2] = splitAt(ea, 'Which'); captionText(r2, e2, t - tQ + 0.05, tEnd - tQ + 0.05); } },
};
window.drawCover = () => { C.fillStyle = grad(0, 0, 0, 1920, [[0, SEP], [0.55, SEP2], [1, '#5a3a22']]); C.fillRect(0, 0, 1080, 1920); FX.glow(600, 1300, 800, '255,190,120', 0.3);
  C.fillStyle = WOOD; C.fillRect(0, 1600, 1080, 320); C.fillStyle = WOOD2; C.fillRect(0, 1600, 1080, 14);
  text('ASHES', 540, 300, { font: AF(330), fill: '#fff', shadow: ['rgba(0,0,0,0.6)', 28, 0, 12] }); text('ASAL MEIN KYA HAI?', 540, 548, { font: AF(128), fill: AMB, shadow: ['rgba(0,0,0,0.6)', 24, 0, 10], maxW: 980 });
  rr(60, 660, 960, 140, 26); fillPath(RED); text('EK AKHBAAR KA MAZAAQ · 1882', 540, 734, { font: AF(76), fill: '#fff', maxW: 900 });
  withT(() => { C.shadowColor = 'rgba(0,0,0,0.5)'; C.shadowBlur = 30; C.shadowOffsetY = 12; rr(-220, -200, 440, 400, 6); fillPath(PAPER); C.shadowColor = 'transparent'; rr(-204, -184, 408, 368, 2); fillPath(null, INKB, 7);
    text('In Affectionate', 0, -128, { font: PF(600, 38, true), fill: INKB }); text('Remembrance of', 0, -84, { font: PF(600, 38, true), fill: INKB }); text('ENGLISH', 0, -14, { font: PF(900, 62), fill: INKB }); text('CRICKET', 0, 50, { font: PF(900, 62), fill: INKB }); text('R. I. P.', 0, 126, { font: PF(900, 40), fill: INKB, ls: 5 }); }, { x: 280, y: 1120, r: -0.09 });
  urn(690, 1606, 1.8);
  withT(() => { rr(-150, -84, 300, 168, 24); fillPath(AMB, '#fff', 7); text('10.5 cm', 0, -24, { font: AF(84), fill: G }); text('BAS ITNA OONCHA', 0, 44, { font: IF(900, 28), fill: G, ls: 1 }); }, { x: 250, y: 1470, r: -0.04 });
  rr(180, 1668, 720, 150, 24); fillPath('rgba(5,24,17,0.9)'); coverFoot(); };
document.fonts.load('700 40px Playfair').then(() => document.fonts.load('italic 600 40px Playfair')).then(() => document.fonts.load('900 40px Playfair')).then(ckBoot, ckBoot);
