/* CRICKET KAHANI film — 175*: the innings no TV camera saw, and the full 1983 story. Widescreen 1920x1080.
   scenes_1.js: the cast, the cold open (s00–s01) and chapter 1 "Kisi ko ummeed nahi thi" (s02–s09).
   Players are stylised figures in plain whites; cap colours only tell the sides apart. No footage, photos, crests or logos. */
const DRAW_FN = {};
const SKIN = ['#b9825a', '#a8714c', '#c08f66', '#9c6a45', '#b47b52'];
const KAPIL = kitOf(WHITE, INB, { name: 'Kapil', height: 470, skin: '#b9825a', hair: { style: 'short', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b', brows: 1.2 });
const KAPIL_NC = Object.assign({}, KAPIL, { hat: undefined, hair: { style: 'curly', color: '#17100b' } });
const GAVASKAR = kitOf(WHITE, INB, { name: 'Gavaskar', height: 410, skin: '#b07a52', hair: { style: 'curly', color: '#17100b' } });
const KIRMANI = kitOf(WHITE, null, { name: 'Kirmani', height: 420, skin: '#a8714c', hair: { style: 'bald', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b' });
const MADAN = kitOf(WHITE, INB, { name: 'Madan Lal', height: 430, skin: '#b9825a', hair: { style: 'side', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b' });
const BINNY = kitOf(WHITE, INB, { name: 'Binny', height: 450, skin: '#c99a72', hair: { style: 'short', color: '#2b1a10' } });
const SRIK = kitOf(WHITE, INB, { name: 'Srikkanth', height: 435, skin: '#9c6a45', hair: { style: 'short', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b' });
const AMARNATH = kitOf(WHITE, INB, { name: 'Amarnath', height: 440, skin: '#b9825a', hair: { style: 'side', color: '#17100b' } });
const YASHPAL = kitOf(WHITE, INB, { name: 'Yashpal', height: 425, skin: '#a8714c', hair: { style: 'short', color: '#17100b' }, beard: 'mustache', beardColor: '#17100b' });
const SANDHU = kitOf(WHITE, null, { name: 'Sandhu', height: 455, skin: '#b9825a', hat: { type: 'turban', color: INB }, beard: 'full', beardColor: '#17100b' });
const INDP = [GAVASKAR, SRIK, AMARNATH, YASHPAL, MADAN, BINNY];
const ZBOWL = kitOf(WHITE, ZIM, { name: 'Zimbabwe', height: 450, skin: '#e3b68f', hair: { style: 'short', color: '#7a5a2a' } });
const ZBOWL2 = kitOf(WHITE, ZIM, { name: 'Zimbabwe', height: 440, skin: '#dcae88', hair: { style: 'side', color: '#5a3a1a' }, beard: 'mustache', beardColor: '#5a3a1a' });
const ZBAT = kitOf(WHITE, ZIM, { name: 'Zimbabwe', height: 445, skin: '#e3b68f', hair: { style: 'short', color: '#6b4a22' } });
const ZOFF = person({ name: 'Official', height: 430, skin: '#e3b68f', hair: { style: 'balding', color: '#8a7a6a' }, top: { type: 'suit', color: '#2f3e55' }, bottom: { type: 'pants', color: '#2f3e55' }, shoes: '#2b2b2b' });
const WIB = i => kitOf(WHITE, WIM, { name: 'West Indies', height: 470 + (i % 2) * 20, build: 'muscular', skin: ['#6b4530', '#5c3a28', '#74503a', '#604030'][i % 4], hair: { style: 'short', color: '#120c08' }, beard: i % 2 ? 'mustache' : undefined, beardColor: '#120c08' });
const RICHARDS = kitOf(WHITE, WIM, { name: 'Richards', height: 450, build: 'muscular', skin: '#6b4530', hair: { style: 'short', color: '#120c08' }, beard: 'full', beardColor: '#120c08' });
const LLOYD = kitOf(WHITE, WIM, { name: 'Lloyd', height: 490, skin: '#5c3a28', hair: { style: 'short', color: '#120c08' }, beard: 'mustache', beardColor: '#120c08' });
const UMPIRE = person({ name: 'Umpire', height: 440, skin: '#e3b68f', hair: { style: 'balding', color: '#b9b0a0' }, top: { type: 'coat', color: '#f7f5ee' }, bottom: { type: 'pants', color: '#22262b' }, shoes: '#22262b', hat: { type: 'cap', color: '#f7f5ee' } });
const FAN = i => person({ name: 'Fan', height: 400 + (i % 3) * 18, skin: SKIN[i % 5], hair: { style: ['short', 'side', 'curly'][i % 3], color: '#17100b' }, top: { type: 'shirt', color: ['#d9822b', '#3b6b8a', '#8a3b5a'][i % 3], sleeve: 'long' }, bottom: { type: 'pants', color: ['#3a3f4a', '#5a4632', '#2f3e55'][i % 3] }, shoes: '#2b2b2b' });
const MANAGER = person({ name: 'Manager', height: 420, build: 'chubby', skin: '#a8714c', hair: { style: 'balding', color: '#3a2a20' }, top: { type: 'suit', color: '#1f3b6e' }, bottom: { type: 'pants', color: '#6b6f78' }, shoes: '#2b2b2b', beard: 'mustache', beardColor: '#3a2a20' });

/* ---------- cold open ---------- */
/* s00 hook: the scoreboard, the trophy at stake, and a batter no camera filmed */
DRAW_FN.s00 = shot(0, (t) => { const t1 = SG(0, 1), t2 = SG(0, 2); bgDark(t, { speed: 0.12 });
  if (t < t2) { shake(t, 0.12, 0.5, 26, () => scoreBig('BHARAT', 17, 5, CX, 360, pop(t, 0.05, 0.35), { size: 300, w: 900 })); flash(t, 0.12, 0.22);
    for (let i = 0; i < 5; i++) wicketIcon(560 + i * 200, 770, pop(t, 0.45 + i * 0.13, 0.3), i + 1, 1.15);
    const k = pop(t, t1, 0.45); if (k > 0) { dim(0.94 * clamp(k)); FX.glow(CX, 400, 460, '255,183,3', 0.4 * clamp(k)); withT(() => trophy(0, 0, 2.5), { x: CX, y: 500, s: k, r: Math.sin(t * 5) * 0.05 }); banner('WORLD CUP DAANV PAR', CX, 760, pop(t, t1 + 0.2, 0.4), { size: 88 }); } }
  else { const u = t - t2; FX.glow(560, 470, 430, '255,183,3', 0.5 * fade(u, 0, 0.5)); circle(560, 470, 330 * ease('expoOut', u / 0.6)); fillPath('rgba(255,183,3,0.9)');
    silhouette(() => batter(KAPIL, t, 560, 800, 1.45, 0.5 + 0.5 * Math.sin(Math.min(u, 1.2) * 1.3)), '#06120d', fade(u, 0.1, 0.3));
    const kc = pop(u, 0.9, 0.45); card(kc, 1330, 430, 700, 560, () => { camIcon(0, -90, 1.25, (u - 1.5) / 0.45); text('IS PARI KA', 0, 130, { font: IF(800, 34), fill: CR, ls: 4 }); text('KOI VIDEO NAHI', 0, 205, { font: AF(92), fill: AMB }); }, { bg: 'rgba(5,24,17,0.96)', stroke: AMB, lw: 6 }); flash(t, t2, 0.25); }
}, { tag: false, logoA: 0 });
/* s01 title: 175 not out, seven days, and the channel name */
DRAW_FN.s01 = shot(1, (t) => { const t1 = SG(1, 1), t2 = SG(1, 2); bgStripes(t * 30); FX.glow(CX, 330, 620, '255,210,140', 0.2);
  const up = ease('inOut', (t - t1 + 0.2) / 0.5); bigNum(count(175, t / 1.1) + '*', CX, lerp(400, 250, up), pop(t, 0.05, 0.4) * lerp(1, 0.62, up), { size: 380, label: 'NAABAAD', lsize: 44 });
  if (t > t1 - 0.2) { const d1 = SE(1, 1) - t1; for (let i = 0; i < 8; i++) { const k = pop(t, t1 + i * 0.09, 0.35); if (k <= 0) continue; const on = (t - t1) / d1 * 8 >= i + 0.4 || i === 0; const last = i === 7;
      withT(() => { rr(-92, -100, 184, 200, 18); fillPath(on ? (last ? AMB : CR) : 'rgba(5,24,17,0.85)', last ? '#fff' : G3, 5); text(String(18 + i), 0, -14, { font: AF(104), fill: on ? G : 'rgba(244,236,216,0.5)' }); text('JUNE', 0, 62, { font: IF(800, 26), fill: on ? G : 'rgba(244,236,216,0.5)', ls: 4 }); }, { x: 190 + i * 220, y: 640, s: k });
      if (last && on) { withT(() => trophy(0, 0, 0.62), { x: 190 + i * 220, y: 500, s: pop(t, t1 + d1 * 0.92, 0.4) }); } }
    text('7 DIN', CX, 815, { font: AF(64), fill: AMB, a: fade(t, t1 + 0.6) * (1 - fade(t, t2 - 0.2, 0.2)), ls: 6 }); }
  if (t > t2 - 0.15) { const u = t - t2 + 0.15; dim(0.9 * fade(u, 0, 0.3)); FX.glow(CX, 400, 520, '255,210,140', 0.22 * fade(u, 0, 0.4)); const k = ease('back', u / 0.6); withT(() => logo(0, 0, 210), { x: CX, y: 380, s: k, r: (1 - k) * 0.5 });
    text('CRICKET KAHANI', CX, 680, { font: AF(120), fill: CR, a: fade(u, 0.3), shadow: SH }); text('Har gend ke peeche ek kahani', CX, 772, { font: IF(700, 40), fill: TAN, a: fade(u, 0.55) }); }
}, { tag: false, logoA: 0 });

/* ---------- chapter 1: nobody gave India a chance ---------- */
/* s02 stadium wide: England, 1983, 60 overs; then the Indian side nobody fancied */
DRAW_FN.s02 = shot(2, (t) => { const t1 = SG(2, 1); bigGround(t, { gy: 540 }); dim(0.25);
  const o0 = 1 - fade(t, t1 - 0.25, 0.2); bigNum('1983', CX, 250, pop(t, 0.15, 0.45) * o0, { size: 260, col: CR }); plate('ENGLAND · WORLD CUP', '60-60 OVER KE MATCH', RED, CX, 470, pop(t, SF(2, 0, 0.45), 0.45) * o0, { size: 64 });
  if (t > t1 - 0.1) { const u = t - t1 + 0.1; dim(0.55 * fade(u, 0, 0.3)); INDP.slice(0, 5).forEach((p, i) => { const k = fade(u, 0.1 + i * 0.08, 0.25); C.save(); C.globalAlpha = k; stand(p, t + i, 560 + i * 200, 840 + (1 - k) * 30, 0.78, { yaw: (i - 2) * -0.12, expr: i % 2 ? 'neutral' : 'sad', seed: i + 2 }); C.restore(); });
    card(pop(u, 0.5, 0.45), CX, 300, 980, 220, () => { text('BHARAT SE UMMEED?', -40, -30, { font: AF(84), fill: CR }); text('KISI KO NAHI', -40, 56, { font: IF(800, 36), fill: AMB, ls: 6 }); cross(400, 0, 44); }, { stroke: RED }); }
});
/* s03 stats: six matches at the first two World Cups, one win */
DRAW_FN.s03 = shot(3, (t) => { const t1 = SG(3, 1); bgDark(t, { speed: 0.05 });
  card(pop(t, 0.1, 0.45), CX, 190, 1100, 150, () => { text('WORLD CUP 1975 + 1979', 0, -22, { font: AF(72), fill: CR }); text('BHARAT KA RECORD', 0, 40, { font: IF(800, 28), fill: AMB, ls: 6 }); }, { stroke: G3 });
  for (let i = 0; i < 6; i++) { const k = pop(t, SF(3, 0, 0.35) + i * 0.16, 0.35); if (k <= 0) continue; const win = i === 0 && t > t1 + 0.5, lost = i > 0 && t > t1 + 0.1;
    withT(() => { circle(0, 0, 96); fillPath(win ? '#14532d' : lost ? '#3a1216' : '#16241d', win ? OKG : lost ? '#7a2a30' : '#2a3a33', 8); if (win) tick(0, 4, 44); else if (lost) cross(0, 0, 34, '#b85a60'); else text('?', 0, 6, { font: AF(96), fill: 'rgba(244,236,216,0.35)' }); text('MATCH ' + (i + 1), 0, 132, { font: IF(800, 24), fill: TAN, ls: 3 }); }, { x: 335 + i * 250, y: 470, s: k * (win ? 1 + 0.06 * Math.sin(t * 6) : 1) }); }
  bigNum('6 MATCH', 560, 760, pop(t, SF(3, 0, 0.7), 0.4), { size: 110, col: CR }); bigNum('1 JEET', 1160, 760, pop(t, t1 + 0.3, 0.4), { size: 110, col: OKG });
  chip('v EAST AFRICA', 1560, 762, { bg: CR, fg: G, font: AF(44), h: 76, a: fade(t, SF(3, 1, 0.5)) });
});
/* s04 the bookmaker's chalkboard: 66 to 1 */
DRAW_FN.s04 = shot(4, (t) => { const t1 = SG(4, 1); room(t, { wall: '#3d4a44', floor: '#2a2420', fy: 880 });
  withT(() => { rr(-640, -330, 1280, 660, 14); fillPath('#6b4a2b', '#3d2a17', 8); rr(-606, -296, 1212, 592, 6); fillPath('#1f3a2e'); C.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < 40; i++) C.fillRect(-600 + hash(i) * 1150, -290 + hash(i * 3) * 560, 80 + hash(i * 7) * 200, 3);
    text('WORLD CUP 1983', 0, -220, { font: AF(70), fill: 'rgba(244,236,216,0.9)', ls: 6 }); text('JEET KA BHAAV', 0, -150, { font: IF(700, 32), fill: 'rgba(244,236,216,0.7)', ls: 8 }); C.fillStyle = 'rgba(244,236,216,0.6)'; C.fillRect(-480, -112, 960, 4);
    const a = fade(t, SF(4, 0, 0.35), 0.3); text('BHARAT', -470, 30, { font: AF(120), fill: `rgba(244,236,216,${a})`, align: 'left' });
    const k = pop(t, SF(4, 0, 0.55), 0.4); withT(() => { text('66', -150, 0, { font: AF(250), fill: AMB }); text('/', 0, -6, { font: AF(200), fill: 'rgba(244,236,216,0.7)' }); text('1', 110, 0, { font: AF(250), fill: AMB }); }, { x: 300, y: 30, s: k });
    text('66 PAR 1', 300, 190, { font: IF(800, 34), fill: 'rgba(244,236,216,0.8)', ls: 6, a: fade(t, SF(4, 0, 0.8)) }); rr(-300, 296, 600, 26, 4); fillPath('#3d2a17'); rr(180, 280, 70, 18, 4); fillPath('#f4ecd8'); }, { x: CX, y: 420, s: 0.98 });
  stamp('UMMEED BAHUT KAM', 620, 620, t, t1 + 0.25, { size: 84, r: -0.07 });
});
/* s05 the giants: West Indies, champions twice, unbeaten at the first two World Cups */
DRAW_FN.s05 = shot(5, (t) => { const t1 = SG(5, 1); C.fillStyle = grad(0, 0, 0, H, [[0, '#1a0a0e'], [0.55, '#4a1520'], [1, '#12070a']]); C.fillRect(0, 0, W, H); FX.speedLines(t, { cx: CX, cy: 520, n: 40, a: 0.06, inner: 560 }); FX.glow(CX, 560, 700, '255,183,3', 0.12);
  for (let i = 0; i < 4; i++) { const k = fade(t, 0.15 + i * 0.1, 0.3); C.save(); C.globalAlpha = k; stand(WIB(i), t + i * 0.7, 360 + i * 400, 880 + (1 - k) * 40, 0.92, { yaw: (i - 1.5) * -0.14, expr: 'determined', seed: i + 4 }); C.restore(); }
  banner('WEST INDIES', CX, 130, pop(t, 0.1, 0.4), { bg: WIM, size: 92 });
  [[330, '1975'], [1590, '1979']].forEach(([x, y], i) => { const k = pop(t, SF(5, 0, 0.5) + i * 0.25, 0.45); withT(() => { trophy(0, 0, 0.95); chip(y + ' · CHAMPION', 0, 130, { bg: AMB, fg: NAVY, font: AF(38), h: 60 }); }, { x, y: 330, s: k }); });
  card(pop(t, t1 + 0.3, 0.45), CX, 330, 560, 250, () => { text('1975 + 1979 MEIN HAAR', 0, -78, { font: IF(800, 28), fill: TAN, ls: 3 }); text('0', 0, 30, { font: AF(190), fill: AMB }); }, { bg: 'rgba(18,7,10,0.94)', stroke: AMB });
});
/* s06 character close-up: the captain, 24 years old */
DRAW_FN.s06 = shot(6, (t) => { bgStripes(t * 24); FX.glow(620, 470, 560, '255,210,140', 0.22); portrait(KAPIL_NC, 620, 450, 300, t, { expr: 'determined', yaw: 0.3 });
  const k = pop(t, SF(6, 0, 0.3), 0.45); withT(() => { text('KAPIL DEV', 0, -150, { font: AF(150), fill: CR, align: 'left', shadow: SH }); chip('CAPTAIN · BHARAT', 0, -30, { bg: RED, font: AF(46), h: 76, align: 'left' }); }, { x: 1040, y: 430, s: k });
  const k2 = pop(t, SF(6, 0, 0.62), 0.45); withT(() => { text('24', 0, 0, { font: AF(230), fill: AMB, align: 'left', shadow: SH }); text('SAAL', 250, 40, { font: AF(80), fill: CR, align: 'left' }); text('UMR', 252, -52, { font: IF(800, 32), fill: TAN, align: 'left', ls: 6 }); }, { x: 1040, y: 640, s: k2 });
});
/* s07 match one: beating West Indies at Old Trafford */
DRAW_FN.s07 = shot(7, (t) => { const t1 = SG(7, 1), t2 = SG(7, 2), t3 = SG(7, 3); bigGround(t, { gy: 540, seed: 12, cheer: t > t2 + 1 ? 1 : 0 }); dim(0.35 + 0.3 * fade(t, t1 - 0.2));
  const out = 1 - fade(t, t1 - 0.3, 0.25); if (out > 0) { C.save(); C.globalAlpha = out; plate('PEHLA MATCH · OLD TRAFFORD', '9–10 JUNE 1983 · BHARAT v WEST INDIES', RED, CX, 330, pop(t, 0.12, 0.45), { size: 76 }); C.restore(); }
  board('BHARAT v WEST INDIES · OLD TRAFFORD', [['YASHPAL SHARMA', '89', { t0: t1 + 0.1, col: CR }], ['BHARAT', '262/8', { t0: SF(7, 1, 0.55) }], ['WEST INDIES', '228 ALL OUT', { t0: t2 + 0.1, col: BAD }]], t, t1 - 0.15, { y: 150, w: 1000, rowH: 104, vsize: 70, lsize: 38 });
  if (t < t3) stamp('34 RUN SE JEET!', CX, 690, t, SF(7, 2, 0.6), { size: 110, col: G });
  if (t > t3 - 0.1) { dim(0.5 * fade(t, t3 - 0.1, 0.3)); paper(t, t3, { y: 400, head: ['WEST INDIES KI PEHLI', 'WORLD CUP HAAR'], sub: 'BHARAT 34 RUN SE JEETA', date: 'OLD TRAFFORD · JUNE 1983', hsize: 92, w: 1040 }); }
});
/* s08 results ladder: W, W, L, L */
DRAW_FN.s08 = shot(8, (t) => { bgDark(t, { speed: 0.05 }); text('BHARAT · GROUP KE PEHLE 4 MATCH', CX, 150, { font: AF(64), fill: CR, a: fade(t, 0.1), ls: 3 });
  const R = [['v WEST INDIES', 'JEET', '34 RUN SE', 1, 0.05], ['v ZIMBABWE', 'JEET', '5 WICKET SE', 1, SG(8, 0) + 0.15], ['v AUSTRALIA', 'HAAR', '162 RUN SE', 0, SF(8, 1, 0.35)], ['v WEST INDIES', 'HAAR', '66 RUN SE', 0, SF(8, 2, 0.3)]];
  R.forEach(([opp, res, mar, win, t0], i) => { const k = pop(t, t0, 0.45); card(k, 300 + i * 440, 500, 400, 520, () => { rr(-184, -244, 368, 64, 14); fillPath('#16241d'); text('MATCH ' + (i + 1), 0, -210, { font: IF(800, 28), fill: TAN, ls: 5 }); text(opp, 0, -128, { font: AF(50), fill: CR });
      circle(0, -6, 78); fillPath(win ? '#14532d' : '#3a1216', win ? OKG : BAD, 7); if (win) tick(0, -2, 36); else cross(0, -6, 28); text(res, 0, 126, { font: AF(84), fill: win ? OKG : BAD }); text(mar, 0, 200, { font: IF(800, 32), fill: CR, ls: 2 }); }, { bg: NAVY, stroke: win ? '#1f6b43' : '#7a2a30', lw: 7, r: 26 }); });
});
/* s09 the equation: two wins, two defeats, and the road to the semi-finals */
DRAW_FN.s09 = shot(9, (t) => { const t1 = SG(9, 1); bgDark(t, { speed: 0.04 });
  [['4', 'MATCH', CR, 0.1], ['2', 'JEET', OKG, SF(9, 0, 0.4)], ['2', 'HAAR', BAD, SF(9, 0, 0.72)]].forEach(([n, l, c, t0], i) => bigNum(n, 500 + i * 460, 250, pop(t, t0, 0.4), { size: 250, col: c, label: l, lsize: 44 }));
  if (t > t1 - 0.1) { const u = t - t1 + 0.1, a = fade(u, 0, 0.3); C.save(); C.globalAlpha = a; C.beginPath(); C.moveTo(200, 820); C.bezierCurveTo(600, 700, 900, 820, 1250, 640); C.lineWidth = 86; C.strokeStyle = '#2b2f33'; C.lineCap = 'round'; C.stroke(); C.setLineDash([36, 30]); C.lineWidth = 6; C.strokeStyle = 'rgba(244,236,216,0.7)'; C.stroke(); C.setLineDash([]); C.restore();
    withT(() => { C.fillStyle = '#5c4129'; C.fillRect(-8, 0, 16, 190); rr(-190, -70, 380, 110, 14); fillPath(G3, CR, 6); text('SEMI-FINAL', 0, -12, { font: AF(64), fill: CR }); }, { x: 1500, y: 540, s: pop(u, 0.25, 0.45) });
    const kb = ease('bounce', (u - 0.9) / 0.6); withT(() => { rr(-150, -17, 300, 34, 6); fillPath('#f4ecd8', NAVY, 4); for (let i = 0; i < 5; i++) { C.fillStyle = RED; C.fillRect(-150 + i * 64, -17, 32, 34); } C.fillStyle = '#5c4129'; C.fillRect(132, -17, 18, 150); }, { x: 1120, y: 700, r: -1.25 * (1 - kb), a: fade(u, 0.7, 0.2) });
    card(pop(u, 1.3, 0.45), 620, 540, 900, 150, () => { text('AGLA MATCH HAARE TO…', 0, -30, { font: IF(800, 34), fill: TAN, ls: 4 }); text('RAAH BEHAD MUSHKIL', 0, 30, { font: AF(64), fill: AMB }); }, { stroke: RED }); }
});
