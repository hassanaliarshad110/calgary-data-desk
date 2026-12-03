// ======================= EPISODE 15 — "Rona Mana Hai!" (scenes) =======================
// Dusk gali (dhalaan) with the transformer pole. Sakina's crying act fails on Baba (cold: blocked nose + ears), Qasim's fake tears fail,
// it works on Mama (Qasim slips away) and on Officer Gill (he clears the street and gets the bijli switched off).
let VY0 = 0;                                       // top of the visible band in the 16:9 crop (set by drawFrameW)
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;   // hook text y that is on screen in both formats
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const footY = (cam, x, dy = 0) => proj(1, cam, x, G(x) + 40 + dy);
const POLEDY = -(G(PX - 10) + 40 - PGY);           // lane dy that puts a character's feet on the pole foot
function cryFx(cam, x, t, k, dy = 0, s = 1) {     // Sakina's fountain tears + puddle (lane x)
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, G(x) + 40 + dy - 395 * SKR * 1.18 * s), fl = footY(cam, x, dy);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
// Basim on the pole as a cut-away inset (screen cx, cy, r): hands at height h
function poleInset(t, h, k, cx = 830, cy = 600, r = 175, label = 'BASIM KHAMBE PAR!', id = 'insP') {
  if (k <= 0) return '';
  const ic = camA(1, PX + 30, PGY - h - 60, .85, cx, cy);
  const sub = gali15(t, ic, { pole: { kite: 'on', spark: .5 + .3 * Math.sin(t * 9), str: [PX - 60, PGY - h - 30], basim: basimOnPole(t, h, 'climb', { amp: amp('BASIM') }) } });
  return inset(cx, cy, r * back(k), sub.back, id) + T(cx, cy + r + 52, 44, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}
const climbH = abs => lerp(400, 880, ease(clamp((abs - 5.0) / 43)));   // Basim's hand height on the pole over the first 48 s (absolute time)

// ============ 1 COLD OPEN (0 s) — dusk: Basim's red kite is caught on the transformer bushings, SPARKING; the manjha runs down to Basim, who yanks it:
//   "Arre! Meri patang transformer par phans gayi!" — "Main khambe par chadh ke utaar leta hoon!" (he grabs the pole and starts to climb)
//   — Dharmender runs in: "Basim, ruk! Usmein bijli hai!" ============
function E_cold(t) {
  const D = sdur('cold'), x1 = on('x1', t, .1, .2), b1 = on('b1', t, .1, .2), h1 = on('h1', t, .1, .3);
  const jumpT = LS('b1') + 1.3, climbing = t > jumpT;
  const cam = camKW(t, [[0, camA(1, PX + 70, ARMY + 200, 1.25, 540, 780)], [.9, camA(1, PX + 40, ARMY + 330, 1.05, 540, 760), 1.6], [LS('b1') - .4, camA(1, PX - 60, PGY - 420, .78, 540, 1010), 1.1], [LS('h1') - .2, camA(1, PX + 60, PGY - 460, .74, 540, 1000), .8]]);
  const yank = t < jumpT ? Math.max(0, Math.sin(t * 8)) : 0;
  const hand = [PX - 110 + 10 * yank, PGY - 330 + 20 * yank];
  const bh = climbing ? climbH(ABS) : 400;
  const S = gali15(t, cam, { pole: { kite: 'on', spark: .55 + .45 * Math.max(0, Math.sin(t * 11)) * (yank > .5 ? 1 : .6), strHot: yank > .7, str: climbing ? [PX - 30, PGY - bh - 20] : hand,
    basim: climbing ? basimOnPole(t, bh, 'climb', { amp: amp('BASIM'), expr: 'determined' }) : '' } });
  let g = S.back;
  // Basim at the foot (yanking the manjha), then he walks to the pole and jumps on
  if (!climbing) { const k = ease(seg(t, LS('b1') + .2, jumpT)), bx = lerp(BX0, PX - 10, k); g += onLane(1, cam, bx, basim, { s: SKR, t, move: k > 0 && k < 1 ? 'walk' : (x1 || b1 ? 'talk' : 'point'), mt: t, yaw: k > 0 ? -.2 : .6, up: 1, expr: b1 ? 'determined' : 'scared', amp: amp('BASIM') }, { w: 90 }, POLEDY * k); }
  // Dharmender runs in from the right, arm out
  const dIn = eout(seg(t, LS('h1') - 1.0, LS('h1') + .2)), dhx = lerp(2500, DHX5 - 60, dIn);
  if (t > LS('h1') - 1.1) g += onLane(1, cam, dhx, dharmK, { s: SKR, t, move: dIn < 1 ? 'run' : (h1 ? 'shout' : 'point'), mt: t, yaw: dIn < 1 ? -Math.PI / 2 * .8 : -.5, expr: 'scared', amp: amp('DHARMENDER'), speed: 1.2 }, { w: 100 });
  g += S.front;
  g += hookFrame0('PATANG', 'BIJLI PAR!', t, 2.4);
  if (t > .4 && t < 2.6) { const p = proj(1, cam, KITE0.x + 80, KITE0.y - 60); g += `<g transform="translate(${clamp(p.x, 220, 860)},${clamp(p.y, 300, 1300)}) scale(${back(seg(t, .4, .65))})">${burst(0, 0, 110, '#fff27a', 'ZZZT!', 50, 8, 1 - seg(t, 2.3, 2.6))}</g>`; }
  if (b1) g += hookBig('MAIN CHADH', 'JAATA HOON!', t, LS('b1') + .4, LS('b1') + .7, HY());
  if (h1) g += hookBig('RUK!', 'BIJLI HAI!', t, LS('h1') + .3, LS('h1') + .6, HY());
  if (t > LS('h1') - .2) { const p = proj(1, cam, PX, ARMY + 470); g += marker(p.x, p.y, 90 * p.s, t, C.red, ''); }
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : (yank > .8 ? .2 : .05), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — Sakina runs to Baba on the charpai (wrapped in a razai, cold, tissues) and switches on the tears: "Babaaa… Basim khambe par chadh raha haiii…"
//   — Baba, cupping his ear: "Haan? Kya? Zor se bolo beta… meri naak aur kaan dono band hain!" — AAACHHOO! the sneeze blows her tears away (RONA FAIL!)
//   — "Mera rona… kaam hi nahi kar raha!" — Qasim: "Main rota hoon! Oon… oon… buaaa!" — ONE tiny drop — Mama: "Qasim, aansu kahan hain? Ye kya natak hai!"
//   Basim keeps climbing in an inset the whole time. ============
function E_why(t) {
  const D = sdur('why'), k1 = on('k1', t, .1, .2), bb1 = on('bb1', t, .1, .2), k2 = on('k2', t, .1, .2), q1 = on('q1', t, .1, .3), a2 = on('a2', t, .1, .3);
  const sn = LE('bb1') + .15, snK = seg(t, sn, sn + 1.0);
  const cam = camKW(t, [[0, camA(1, 420, G(420) + 40, .95, 540, 1400)], [LS('bb1') - .2, camA(1, 600, G(600) + 40, 1.15, 540, 1420), .7], [sn - .1, camA(1, 560, G(560) + 40, 1.02, 540, 1400), .3],
    [LS('q1') - .4, camA(1, 270, G(270) + 40, 1.2, 540, 1430), .6], [LS('a2') - .2, camA(1, 200, G(200) + 40, 1.1, 560, 1420), .6]]);
  const S = gali15(t, cam, { inner: charpaiLane(BBX), pole: { kite: 'on', spark: .5 } });
  let g = S.back;
  // Baba on the charpai
  g += babaOn(cam, t, { move: bb1 ? 'talk' : (t > sn - .4 && t < sn + .4 ? 'shout' : 'sit'), mt: bb1 ? t : 5, expr: bb1 ? 'surprised' : (snK > 0 && snK < .6 ? 'shout' : 'sleepy'), amp: amp('BABA'), sneeze: t > sn - .1 && t < sn + .5 ? Math.sin(seg(t, sn - .1, sn + .5) * Math.PI) : 0 });
  // Mama (arms crossed later) + Qasim
  g += mamaL(cam, MX5, { t, look: a2 ? [12, 2] : (q1 ? [12, 4] : [16, -4]), brow: a2 ? 1 : .6, amp: amp('MAMA'), blink: blink(t, 2.9), tilt: a2 ? -5 : 0 });
  const qStep = ease(seg(t, LS('q1') - .5, LS('q1') + .1)), qx = lerp(QX0 - 40, QX0 + 40, qStep);
  const squeeze = q1 ? .5 + .5 * Math.sin(t * 14) : 0;
  g += Q(cam, qx, { t, look: q1 ? [0, 8] : [14, -6], mouth: q1 ? 'wobble' : (a2 ? 'frown' : 'o'), amp: amp('QASIM'), brow: q1 ? 1 : .7, blink: q1 ? .8 + .2 * squeeze : blink(t), tilt: q1 ? 6 * Math.sin(t * 9) : 0, armL: q1 ? 150 : 20, armR: q1 ? 150 : 20 });
  if (q1 || (t > LE('q1') && t < LE('q1') + 1.2)) { const p = proj(1, cam, qx - 40, G(qx) + 40 - 300); g += tear1(p.x, p.y, p.s, seg(t, LE('q1') - .5, LE('q1') + .7)); }
  // Sakina: runs to Baba crying, the sneeze blows the tears away, stunned
  const skIn = eout(seg(t, 0, .8)), skx = lerp(SKX - 250, BBX - 210, skIn);
  const cryK = seg(t, LS('k1') - .1, LS('k1') + .3) * (1 - seg(t, sn, sn + .25));
  g += onLane(1, cam, skx, sakina, { s: SKR, t, move: skIn < 1 ? 'run' : (cryK > .1 ? 'cry' : (k2 ? 'shrug' : (q1 || a2 ? 'idle' : 'scared'))), mt: t, yaw: skIn < 1 ? Math.PI / 2 * .8 : .6, expr: cryK > .1 ? 'cry' : (k2 ? 'surprised' : 'smug'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFx(cam, skx, t, cryK);
  if (cryK > .2) g += violin(150, HY(220), t, cryK);
  g += S.front;
  // the sneeze spray (from Baba's face to the left)
  if (snK > 0 && snK < 1) { const p = proj(1, cam, BBX - 50, G(BBX) - 330); g += sneezeFx(p.x, p.y, p.s, snK); for (let i = 0; i < 8; i++) { const a = -2.6 + hs(i) * .8, r = 500 * snK * p.s; g += `<path transform="translate(${(p.x + Math.cos(a) * r).toFixed(1)},${(p.y + Math.sin(a) * r * .5).toFixed(1)})" d="M0,-12 q8,12 0,20 q-8,-8 0,-20Z" fill="#7fd0ff" stroke="#2f7fd6" stroke-width="2" opacity="${(1 - snK).toFixed(2)}"/>`; } }
  // FX + text
  if (k1) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, LS('k1'), LS('k1') + .3))})">${burst(0, 0, 200, '#7fd0ff', 'BUAAAA!', 84, 6, 1)}</g>`;
  if (bb1) { g += hookBig('NAAK BAND!', 'KAAN BAND!', t, LS('bb1') + .6, LS('bb1') + 2.4, HY()); const p = proj(1, cam, BBX - 70, G(BBX) - 380); g += marker(p.x, p.y, 70 * p.s, t, '#2f7fd6', ''); }
  if (t > sn + .6 && t < LE('k2') + .2) g += hookBig('RONA', 'FAIL!', t, sn + .6, sn + .85, HY());
  if (q1) g += hookBig('QASIM BHI', 'ROYEGA?!', t, LS('q1') + .1, LS('q1') + .4, HY());
  if (t > LE('q1') - .3 && t < LS('a2') + .3) g += T(540, HY(330), 62, 'SIRF EK BOOND!', { fill: '#bfe8ff', shadow: '#2f7fd6', op: seg(t, LE('q1') - .3, LE('q1')) });
  if (a2) g += hookBig('YE KYA', 'NATAK HAI!', t, LS('a2') + .5, LS('a2') + .8, HY());
  g += poleInset(t, climbH(ABS), seg(t, 1.0, 1.4), WIDE ? 1320 : 840, WIDE ? VY0 + 330 : 640, 165);
  g = shake(g, Math.abs(t - sn) < .3 ? .7 : 0, t);
  return g + capFor('why', t);
}

// ============ 3 GAG — "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (9 BAAR) → "Abhi?! Chalo, main saath chalti hoon!"
//   → Sakina's crying act (on Mama this time): "Mamaaa… Baba ko kaadha chahiyeee… unki naak band haiii…" → "Achha achha, rona band! Main kaadha banati hoon!"
//   → Mama hurries in through the blue door → Sakina's wink: "Jaa jaldi!" → Qasim zips in after her ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a3 = on('a3', t, .1, .2), k3 = on('k3', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k3s = LS('k3'), a4s = LS('a4');
  const cryK = seg(t, k3s - .1, k3s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), grin = t > a4s + .5;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .9);
  let cam = camA(1, 300, G(300) + 40, 1.15, 540, 1420);
  cam = lerpCam(cam, camA(1, 250, G(250) + 40, 1.4, 540, 1440), ease(seg(t, LS('a3') - .2, LS('a3') + .4)) * (1 - ease(seg(t, k3s - .3, k3s + .3))));
  cam = lerpCam(cam, camA(1, 430, G(430) + 40, 1.45, 540, 1450), ease(seg(t, k3s - .3, k3s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, camA(1, 330, G(330) + 40, 1.05, 540, 1400), ease(seg(t, a4s + .3, a4s + 1.3)));
  const S = gali15(t, cam, { inner: charpaiLane(BBX), pole: { kite: 'on', spark: .5 } });
  let g = S.back;
  g += babaOn(cam, t, { move: 'sit', mt: 5, expr: 'sleepy' });
  // Mama: goes in through the blue door (HOMEX, row layer d=1.3) after a4
  const mGo = seg(t, a4s + .7, LE('jj') + .1), mz = ease(mGo);
  if (mGo < .95) g += `<g opacity="${(1 - seg(mGo, .8, .95)).toFixed(2)}">` + mamaL(cam, lerp(MX5, HOMEX - 40, mz), { t, look: pf || a3 ? [14, 2] : (cryK > .2 ? [16, 6] : [14, -4]), brow: pf || a3 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (mGo > 0 ? 4 * Math.sin(t * 12) : 0), blink: blink(t, 2.7), flip: mGo > 0 ? -1 : 1 }, -150 * mz) + '</g>';
  // Sakina: crying act, then the wink
  g += onLane(1, cam, SKX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? .1 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFx(cam, SKX, t, cryK);
  // Qasim (wobbling legs) → zips in through the blue door
  const dd = Math.sin(t * 16);
  let qx = QX0 + 20, qdy = 0;
  if (zip > 0) { const z = eout(zip); qx = lerp(QX0 + 20, HOMEX, z); qdy = -150 * z; }
  if (zip < .95) g += `<g opacity="${(1 - seg(zip, .8, .95)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [-10, -6] : [-12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }, qdy) + '</g>';
  if (zip > 0 && zip < .9) { const p = footY(cam, qx, qdy); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5); }
  g += S.front;
  g += tally(9, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a3) g += hookBig('MAMA', 'SAATH CHALEGI?!', t, LS('a3') + .3, LS('a3') + .6, HY());
  if (k3) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k3s, k3s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL: TRY NO. 2', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k3s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('IS BAAR', 'KAAM KAR GAYA!', t, a4s + .3, a4s + .6, HY());
  if (zip > .85) { const p = proj(1.3, cam, HOMEX, HB(HOMEX) - 120); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += poleInset(t, climbH(ABS), seg(t, .2, .6) * (1 - seg(t, k3s - .4, k3s)) + seg(t, a4s + .8, a4s + 1.2), WIDE ? 1320 : 840, WIDE ? VY0 + 330 : 640, 160, 'BASIM AUR UPAR!');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the aangan WC door glows gold, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! (inset: Basim near the top of the pole) ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 330, y: -40, z: lerp(.95, 1.32, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = aangan14(t, cam, { open, glow, win: 0, hive: null });
  let g = S.back;
  const dp = proj(1.3, cam, WC.x + WC.w / 2, 840);
  if (open > 0) g += shafts(dp.x, dp.y, -Math.PI / 2, 14, 1900, .5 * open, t * 3, '#fff6c8', .45, .05);
  if (open > 0) {
    const st = eout(seg(t, q - .3, q + .5)), hero = ease(seg(t, q, q + .3)), up = ease(seg(t, LE('qp') + .45, sdur('power')));
    const dd = lerp(1.3, .95, st);
    g += at(dd, cam, WC.x + WC.w / 2 - 40 * st, lerp(1080, 1240, st) - up * 1300, susu, { s: lerp(SQ, .78, st), t, power: open, cape: open, crown: seg(t, q, q + .3), shades: seg(t, LE('qp') + .1, LE('qp') + .4), armR: lerp(20, 165, hero), fistR: hero > .4, armL: lerp(20, 40, hero), amp: amp('QASIM'), mouth: 'smirk', blink: blink(t, 3), legL: up > 0 ? -20 : 0, legR: up > 0 ? 14 : 0 }, { w: 120, h: up * 1300, op: 1.2 });
    if (up > 0) { const p = proj(dd, cam, WC.x + WC.w / 2, 1240 - up * 1300); g += speed(p.x, p.y + 120, 0, .7, 3); }
  }
  g += S.front;
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${by}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, by + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${by + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${by + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, by + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, by + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) g += poleInset(t, climbH(ABS), seg(t, 1.4, 1.7), WIDE ? 1320 : 830, WIDE ? VY0 + 560 : 1000, 170, 'BASIM KHATRE MEIN!', 'insPw');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  0–1.5 Susuman streaks in · b2 "Bas… thoda sa aur…" (Basim reaches for the kite) · 2.4 ZZZAP! he lets go — slow-mo fall — 3.7 caught: "Pakad liya!"
//  · sets him down: "Bijli ke khambe par kabhi nahi chadhte, dost!" · "Par meri patang…" · 9.8 ESCALATION: the transformer BOOMs, the outer wire SNAPS and
//  whips down into the lane, its end sparking · Zahra Miss: "Taar toot gaya! Sab peeche hato!" — Dharmender + Latifa edge closer (phone out)
//  · Officer Gill comes out; Sakina's tears on Gill: "Gill Uncleee…" → "Arre beti, ro mat! Sab log peeche!…" PEEEP — the crowd backs off
//  · "Hello, bijli daftar? Gali ki bijli abhi band karo!" → 30.0 CLICK: the whole gali goes dark · Susuman (glowing) lifts the dead wire back up:
//  "Bijli band! Ab taar wapas apni jagah!" · unhooks the kite: "Ye lo, tumhari patang!" — "Shukriya, superhero!" · 41.0 lights back on, he zips off
const RZ = { arrive: 1.5, zap: 2.4, catch: 3.7, land: 5.0, boom: 9.8, wireDown: 10.8, gillOut: 14.6, whistle: 24.95, dark: 30.0, lift0: 30.6, hook: 33.0, kite0: 35.7, kite1: 37.8, lightsOn: 41.0, off: 41.6 };
const SF = .5;   // Susuman's flying scale (screen)
function E_rescue(t) {
  const D = sdur('rescue');
  const boomK = seg(t, RZ.boom, RZ.boom + .7), snapped = t > RZ.boom + .1, lights = t < RZ.dark ? 1 : (t < RZ.lightsOn ? 1 - seg(t, RZ.dark, RZ.dark + .15) : seg(t, RZ.lightsOn, RZ.lightsOn + .2));
  const SLOW = t > RZ.zap + .1 && t < RZ.catch;
  // camera: pole top (Basim reaching) → follow the fall → lane wide → wire in the lane → Gill → wide dark → crossarm close → down to Basim → wide
  const cam = camKW(t, [[0, camA(1, PX - 40, PGY - 820, 1.0, 540, 880)], [RZ.zap, camA(1, PX - 60, PGY - 700, 1.15, 540, 900), .4], [RZ.zap + .5, camA(1, PX - 100, PGY - 420, .95, 540, 1000), 1.2],
    [RZ.land, camA(1, PX - 160, G(PX - 160) + 40, 1.05, 540, 1420), .8], [RZ.boom - .4, camA(1, PX + 200, PGY - 520, .7, 540, 980), .5], [RZ.wireDown + .6, camA(1, PX + 360, G(PX + 360) + 40, .82, 520, 1400), 1.0],
    [RZ.gillOut, camA(1, 1250, G(1250) + 40, .8, 540, 1390), 1.0], [LS('k4') + .2, camA(1, 900, G(900) + 40, 1.15, 540, 1420), .8], [LS('g2') - .3, camA(1, GLX + 60, G(GLX) + 40, 1.3, 540, 1440), .7],
    [RZ.dark - .2, camA(1, PX + 150, PGY - 500, .72, 540, 1000), 1.0], [RZ.hook - .6, camA(1, PX + 120, ARMY + 60, 1.2, 540, 760), .8], [RZ.kite0 + .8, camA(1, PX - 120, G(PX - 120) + 40 - 300, .95, 540, 1100), 1.4], [RZ.lightsOn - .3, camA(1, PX - 60, PGY - 380, .78, 540, 1000), .8]]);
  // the wire end (lane coords)
  const wDown = { x: PX + 420, y: G(PX + 420) + 30 }, top = { x: INS[3].x + 8, y: INS[3].y + 6 };
  let wEnd = null, endSpark = 0;
  if (snapped) {
    const k = eout(seg(t, RZ.boom + .1, RZ.wireDown));
    wEnd = { x: lerp(top.x, wDown.x, k) + 30 * Math.sin(t * 13) * (t < RZ.dark ? 1 : 0), y: lerp(top.y, wDown.y, k * k) };
    if (t > RZ.lift0) { const u = ease(seg(t, RZ.lift0, RZ.hook)); wEnd = { x: lerp(wDown.x, top.x, u), y: lerp(wDown.y, top.y, u) - 120 * Math.sin(u * Math.PI) }; }
    endSpark = t < RZ.dark ? .5 + .5 * Math.max(0, Math.sin(t * 17)) : 0;
  }
  const rehung = t > RZ.hook + .2;
  const kiteOn = t < RZ.kite0;
  // Basim: on the pole until the zap, then falling, carried, standing
  const bh = 900;
  let poleBasim = '';
  if (t < RZ.zap + .1) poleBasim = basimOnPole(t, bh, t < RZ.zap - .1 ? 'reach' : 'cling', { amp: amp('BASIM'), expr: t < RZ.zap ? 'determined' : 'scared' });
  const S = gali15(t, cam, { lights, inner: charpaiLane(BBX), gill: { doorOpen: seg(t, RZ.gillOut - .6, RZ.gillOut) * (1 - seg(t, RZ.gillOut + 1.2, RZ.gillOut + 1.6)) },
    pole: { kite: kiteOn ? 'on' : 'off', spark: t < RZ.dark ? (t < RZ.zap ? .6 + .4 * Math.max(0, Math.sin(t * 13)) : (t < RZ.zap + .5 ? 1 : .45)) * (boomK > 0 && boomK < 1 ? 0 : 1) : 0,
      str: t < RZ.zap ? [PX + 30, PGY - bh - 40] : null, basim: poleBasim, snap: snapped && !rehung ? 1 : 0, wEnd, endSpark, wig: t < RZ.dark ? 1 : .2,
      boom: boomK > 0 && boomK < 1 ? boomK : 0, smoke: t > RZ.boom && t < RZ.dark + 2 ? 1 - seg(t, RZ.dark, RZ.dark + 2) : 0 } });
  let g = S.back;
  // ---- the crowd (right): Dharmender, Zahra Miss, Latifa
  const crowdIn = ease(seg(t, RZ.wireDown, RZ.wireDown + 2.2)), backOff = ease(seg(t, LE('g1') - 1.6, LE('g1') + .4));
  const edge = t > LE('z1') && t < LE('g1') - 1.6 ? ease(seg(t, LE('z1'), LS('g1'))) * 120 : 0;
  const cx = (x0, x1, x2) => lerp(lerp(x0, x1, crowdIn) - edge, x2, backOff);
  if (t > RZ.wireDown - .2) {
    const zx = cx(2700, ZX5 + 60, ZX5 + 380), dx = cx(2900, DHX5 + 260, DHX5 + 620), lx = cx(3100, LTX + 60, LTX + 380), mv = (crowdIn > 0 && crowdIn < 1) || (backOff > 0 && backOff < 1) ? 'walk' : null;
    g += onLane(1, cam, lx, latifa, { s: SKR, t, move: mv || (t > RZ.lightsOn ? 'clap' : 'scared'), mt: t, yaw: -.5, expr: t > RZ.lightsOn ? 'happy' : 'scared' }, { w: 100 });
    g += onLane(1, cam, dx, dharmK, { s: SKR, t, move: mv || (t > RZ.lightsOn ? 'celebrate' : (t < LS('g1') ? 'holdPhone' : 'scared')), mt: t, yaw: -.5, expr: t > RZ.lightsOn ? 'happy' : 'surprised' }, { w: 100 });
    g += onLane(1, cam, zx, zahra, { s: SKR, t, move: mv || (on('z1', t) ? 'shout' : (t > RZ.lightsOn ? 'clap' : 'point')), mt: t, yaw: -.6, expr: on('z1', t) ? 'shout' : (t > RZ.lightsOn ? 'happy' : 'scared'), amp: amp('ZAHRA MISS') }, { w: 100 });
  }
  // ---- Officer Gill: out of his door, to the lane, arms out; phone
  if (t > RZ.gillOut - .3) {
    const gk = ease(seg(t, RZ.gillOut - .3, LS('k4') + 1.5)), gx = lerp(GLX - 80, GLX + 260, gk), gdy = lerp(-130, 0, gk);
    const mv = gk > 0 && gk < 1 ? 'walk' : (on('g2', t, .3, .3) ? 'holdPhone' : (on('g1', t) ? 'shout' : (t > RZ.lightsOn ? 'thumbsUp' : 'point')));
    g += onLane(1, cam, gx, officer, { s: SKR, t, move: mv, mt: t, yaw: gk < 1 ? .9 : .5, expr: on('g1', t) || on('g2', t) ? 'determined' : (t > RZ.lightsOn ? 'happy' : 'surprised'), amp: amp('OFFICER GILL'), lookUp: 1 }, { w: 110 }, gdy);
    if (t > RZ.whistle - .1 && t < RZ.whistle + .7) { const p = footY(cam, gx); g += burst(p.x + 60 * p.s, p.y - 470 * p.s, 70, '#fff', 'PEEEP!', 34, 8, 1 - seg(t, RZ.whistle + .5, RZ.whistle + .7)); }
  }
  // ---- Sakina: runs to Gill at k4 (crying), then stays
  if (t > LS('k4') - 1.4) {
    const sk = eout(seg(t, LS('k4') - 1.4, LS('k4') - .1)), sx = lerp(300, GLX + 70, sk), cryK = seg(t, LS('k4') - .1, LS('k4') + .3) * (1 - seg(t, LS('g1') + .4, LS('g1') + .8));
    g += onLane(1, cam, sx, sakina, { s: SKR, t, move: sk < 1 ? 'run' : (cryK > .1 ? 'cry' : (t > RZ.lightsOn ? 'celebrate' : (t > LS('g1') + .8 && t < LS('g1') + 2.6 ? 'thumbsUp' : 'idle'))), mt: t, yaw: sk < 1 ? Math.PI / 2 * .8 : .5, expr: cryK > .1 ? 'cry' : (t > LS('g1') + .8 && t < LS('g1') + 2.6 ? 'wink' : 'scared'), amp: amp('SAKINA') }, { w: 100 });
    g += cryFx(cam, sx, t, cryK);
  }
  // ---- Basim on the lane (after the landing)
  let basimX = PX - 260;
  if (t > RZ.land) {
    const kiteIn = t > RZ.kite1 + .1;
    g += onLane(1, cam, basimX, basim, { s: SKR, t, move: on('b3', t) ? 'point' : (kiteIn ? (on('b4', t) ? 'talk' : 'celebrate') : (t > RZ.boom && t < RZ.lightsOn ? 'scared' : 'idle')), mt: t, yaw: .3, up: on('b3', t) ? 1 : 0, expr: kiteIn ? 'happy' : (t > RZ.boom ? 'scared' : 'sad'), amp: amp('BASIM') }, { w: 90 });
    if (kiteIn) { const p = footY(cam, basimX); g += kite15(p.x - 70 * p.s, p.y - 600 * p.s, .5 * p.s, -15 + 6 * Math.sin(t * 3)); }
  }
  // darkness over everyone (the hero glows through it)
  g += S.front;
  // ---- Susuman
  const pZ = proj(1, cam, PX - 60, PGY - bh + 70), pTop = proj(1, cam, top.x - 40, top.y + 150), pDown = proj(1, cam, wDown.x - 60, wDown.y - 120), pKite = proj(1, cam, KITE0.x - 80, KITE0.y + 120), pB = footY(cam, basimX);
  let sx, sy, sflip = 1, arms = [150, 150], rot = 0, carryB = null, show = true;
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); sx = lerp(-150, pZ.x - 260, k); sy = lerp(200, pZ.y + 40, k); rot = lerp(-30, 0, k); }
  else if (t < RZ.zap + .1) { sx = pZ.x - 260 + 6 * Math.sin(t * 4); sy = pZ.y + 40 + 10 * Math.sin(t * 3); arms = [40, 170]; }
  else if (t < RZ.land) { const fall = seg(t, RZ.zap + .1, RZ.catch), fy = lerp(PGY - 500, PGY - 230, Math.min(fall, 1) ** 2), pf = proj(1, cam, PX - 14, fy);
    if (t < RZ.catch) { sx = lerp(pZ.x - 260, pf.x - 150 * pf.s, ease(fall)); sy = lerp(pZ.y + 40, pf.y - 330 * pf.s, ease(fall)); arms = [170, 170];
      g += basim({ x: pf.x, y: pf.y, s: SKR * pf.s, t, move: 'scared', mt: t, yaw: .3, expr: 'scared', pose: p2 => { p2.armL.ab = p2.armR.ab = 2.6; p2.legL.sw = .5 * Math.sin(t * 9); p2.legR.sw = -.5 * Math.sin(t * 9); } }); }
    else { const k = ease(seg(t, RZ.catch, RZ.land)), bx = lerp(pf.x, pB.x, k), by = lerp(pf.y, pB.y, k), bs = lerp(pf.s, pB.s, k);
      sx = bx - 150 * bs; sy = by - 330 * bs; arms = [170, 170]; carryB = { x: bx, y: by - 40 * bs * Math.sin(k * Math.PI), s: SKR * bs }; } }
  else if (t < RZ.boom) { sx = pB.x - 230 * pB.s + 8 * Math.sin(t * 2); sy = pB.y - 340 * pB.s + 10 * Math.sin(t * 3); sflip = 1; arms = on('q2', t) ? [40, 150 + 20 * Math.sin(t * 9)] : [40, 40]; }
  else if (t < RZ.dark) { sx = pB.x - 230 * pB.s + 8 * Math.sin(t * 2); sy = pB.y - 380 * pB.s + 10 * Math.sin(t * 3); arms = [40, 160]; sflip = 1; }
  else if (t < RZ.lift0) { const k = ease(seg(t, RZ.dark, RZ.lift0)); sx = lerp(pB.x - 230 * pB.s, pDown.x, k); sy = lerp(pB.y - 380 * pB.s, pDown.y, k); arms = [170, 170]; }
  else if (t < RZ.hook + .4) { const u = ease(seg(t, RZ.lift0, RZ.hook)); const pw = proj(1, cam, wEnd.x - 60, wEnd.y + 120); sx = pw.x; sy = pw.y; arms = [175, 175]; }
  else if (t < RZ.kite0) { sx = pTop.x + 6 * Math.sin(t * 5); sy = pTop.y + 8 * Math.sin(t * 3); arms = [175, 160 + 15 * Math.sin(t * 10)]; }
  else if (t < RZ.kite1) { const k = ease(seg(t, RZ.kite0, RZ.kite1)); sx = lerp(pKite.x, pB.x + 160 * pB.s, k); sy = lerp(pKite.y, pB.y - 430 * pB.s, k); arms = [40, 170]; sflip = -1; }
  else if (t < RZ.off) { sx = pB.x + 180 * pB.s + 6 * Math.sin(t * 2); sy = pB.y - 430 * pB.s + 8 * Math.sin(t * 3); arms = [40, on('q5', t) ? 120 : 40]; sflip = -1; }
  else { const k = ease(seg(t, RZ.off, D)); sx = pB.x + 180 * pB.s + 400 * k; sy = pB.y - 430 * pB.s - 1500 * k; sflip = -1; rot = 20 * k; }
  if (show) {
    if (lights < 1) g += lightPool(sx, sy - 120, 420, 420, .85 * (1 - lights), 'pool');
    if (carryB) g += basim({ x: carryB.x, y: carryB.y, s: carryB.s, t, move: 'scared', mt: t, yaw: .2, expr: 'scared' });
    g += susuFly(sx, sy, SF, t, { flip: sflip, rot, armL: arms[0], armR: arms[1], mouth: on('q4', t) || on('q2', t) || on('q3', t) || on('q5', t) ? 'talk' : 'grin', amp: amp('QASIM'), wink: t > RZ.off - .5 && t < RZ.off ? 1 : 0 });
    if (t > RZ.kite0 + .2 && t < RZ.kite1 + .1) { const hh = susHand(sx, sy, SF, arms[1], 1, sflip); g += kite15(hh[0], hh[1] - 40, .45, 10); }
    if (t < RZ.arrive) g += `<path d="M${sx - 300},${sy - 160} L${sx},${sy}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
    if (t > RZ.lift0 && t < RZ.hook + .3) g += sparkle2(sx + 40, sy - 80, t);
  }
  // ---- FX + text
  if (t < RZ.arrive - .1 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, HY(60), 92, '#fff');
  if (t > RZ.zap - .05 && t < RZ.zap + .8) { const p = proj(1, cam, KITE0.x, KITE0.y); g += `<rect width="1080" height="1920" fill="#e8f6ff" opacity="${(.55 * (1 - seg(t, RZ.zap, RZ.zap + .25))).toFixed(2)}"/><g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y, 300, 1300)}) scale(${back(seg(t, RZ.zap, RZ.zap + .2))})">${burst(0, 0, 150, '#fff27a', 'ZZZAP!', 64, -6, 1 - seg(t, RZ.zap + .5, RZ.zap + .8))}</g>`; }
  if (SLOW) { const k = seg(t, RZ.zap + .1, RZ.zap + .3) * (1 - seg(t, RZ.catch - .1, RZ.catch + .1)); g += `<rect width="1080" height="1920" fill="#0a2a4a" opacity="${(.2 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, HY(280), 74, 'SLOW-MO...', { fill: '#bfe8ff', shadow: '#000', op: k }); }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(800,${HY(80)}) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (on('q2', t, .1, .3)) g += hookBig('KHAMBE PAR', 'KABHI NAHI!', t, LS('q2') + .5, LS('q2') + .8, HY());
  if (boomK > 0 && boomK < 1) g += `<rect width="1080" height="1920" fill="#fff6d0" opacity="${(.7 * (1 - boomK)).toFixed(2)}"/>`;
  if (t > RZ.boom && t < RZ.boom + 1.2) g += `<g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.boom, RZ.boom + .25)) * 1.1})">${burst(0, 0, 220, '#fff27a', 'DHAMAAKA!', 80, -5, 1 - seg(t, RZ.boom + .9, RZ.boom + 1.2))}</g>`;
  if (t > RZ.wireDown && t < LS('z1') + 1.2) { g += hookBig('TAAR', 'TOOT GAYA!', t, RZ.wireDown + .1, RZ.wireDown + .4, HY()); const p = proj(1, cam, wDown.x, wDown.y); g += marker(p.x, p.y, 110 * p.s, t, C.red, ''); }
  if (on('k4', t, .1, .2)) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, LS('k4'), LS('k4') + .3))})">${burst(0, 0, 200, '#7fd0ff', 'BUAAAA!', 84, 6, 1)}</g>` + violin(150, HY(380), t, seg(t, LS('k4'), LS('k4') + .3));
  if (on('g1', t, .1, .3)) g += hookBig('SAB LOG', 'PEECHE!', t, LS('g1') + 1.0, LS('g1') + 1.3, HY());
  if (t > LS('g1') + 2.2 && t < LE('g1') + .5) g += T(540, HY(330), 60, 'IS BAAR ROna KAAM AAYA!'.replace('ROna', 'RONA'), { fill: '#bfe8ff', shadow: '#2f7fd6', op: seg(t, LS('g1') + 2.2, LS('g1') + 2.5) * (1 - seg(t, LE('g1') + .2, LE('g1') + .5)) });
  if (on('g2', t, .1, .3)) g += hookBig('BIJLI', 'BAND KARO!', t, LS('g2') + 1.4, LS('g2') + 1.7, HY());
  if (t > RZ.dark - .05 && t < RZ.dark + 1.6) g += `<g transform="translate(540,${HY(60)}) scale(${back(seg(t, RZ.dark, RZ.dark + .25))})">${burst(0, 0, 170, '#fff', 'KHATAK!', 60, 6, 1 - seg(t, RZ.dark + 1.2, RZ.dark + 1.6))}</g>` + T(540, HY(300), 66, 'BIJLI BAND!', { fill: '#ffe27a', shadow: '#000', op: seg(t, RZ.dark + .2, RZ.dark + .4) * (1 - seg(t, RZ.dark + 1.3, RZ.dark + 1.6)) });
  g += darkStars(t, (1 - lights) * .8);
  if (on('q3', t, .1, .3)) g += hookBig('TAAR WAPAS', 'APNI JAGAH!', t, LS('q3') + .4, LS('q3') + .7, HY());
  if (t > RZ.hook - .05 && t < RZ.hook + .7) { const p = proj(1, cam, top.x, top.y); g += burst(p.x + 40, p.y - 60, 70, '#fff', 'TIK!', 34, 6, 1 - seg(t, RZ.hook + .4, RZ.hook + .7)); }
  if (on('q5', t, .1, .2)) g += hookBig('YE LO', 'PATANG!', t, LS('q5') + .2, LS('q5') + .5, HY());
  if (t > RZ.lightsOn && t < D) g += T(540, HY(40), 80, 'BIJLI WAPAS!', { fill: '#ffe27a', shadow: '#000', op: seg(t, RZ.lightsOn, RZ.lightsOn + .2) * (1 - seg(t, D - .4, D)) }) + confetti(t, 30);
  g = shake(g, Math.abs(t - RZ.zap) < .25 ? .8 : (Math.abs(t - RZ.boom) < .5 ? 1 : (Math.abs(t - RZ.wireDown) < .2 ? .5 : 0)), t);
  return g + capFor('rescue', t);
}
function sparkle2(x, y, t) { let g = ''; for (let i = 0; i < 5; i++) { const a = t * 5 + i * 1.26, r = 60 + 20 * Math.sin(t * 7 + i); g += T(x + Math.cos(a) * r, y + Math.sin(a) * r, 36, '*', { fill: C.gold, sw: 4 }); } return g; }

// ============ 6 SECRET — Mama comes out with the kaadha: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Baba: "Maine dekha… ek sunehra superhero!
//   Ya shayad… zukaam mein sapna tha!" — "Achha? Mujhe to suusuu aayi thi!" — Sakina switches on the tears again: "Mamaaa… mujhe bhi kulfi chahiyeee…"
//   — Mama's hand goes up: "Bas! Aaj se is ghar mein… RONA MANA HAI!" (the tears freeze in mid-air, Sakina grins + winks) — Basim with his kite:
//   "Sorry sab! Agli baar seedha badon ko bolunga!" ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), bb2 = on('bb2', t, .1, .2), q6 = on('q6', t), k5 = on('k5', t, .1, .2), a6 = on('a6', t, .1, .3), b5 = on('b5', t, .1, .3);
  const cam = camKW(t, [[0, camA(1, 330, G(330) + 40, 1.1, 540, 1420)], [LS('bb2') - .3, camA(1, 500, G(500) + 40, 1.3, 520, 1440), .7], [LS('q6') - .3, camA(1, 380, G(380) + 40, 1.25, 540, 1420), .6],
    [LS('k5') - .2, camA(1, 330, G(330) + 40, 1.35, 540, 1440), .6], [LS('b5') - .5, camA(1, 480, G(480) + 40, 1.0, 540, 1400), .8]]);
  const S = gali15(t, cam, { inner: charpaiLane(BBX), pole: { kite: 'off', spark: 0 } });
  let g = S.back;
  g += babaOn(cam, t, { move: bb2 ? (LS('bb2') + 2.6 > t ? 'point' : 'think') : 'sit', mt: t, expr: bb2 ? (t < LS('bb2') + 2.6 ? 'surprised' : 'thinking') : 'sleepy', amp: amp('BABA'), lookUp: 1 });
  // Mama: out of the door with a kaadha cup
  const mIn = ease(seg(t, 0, 1.0)), mx = lerp(HOMEX - 40, MX5 + 20, mIn), mdy = lerp(-150, 0, mIn);
  g += mamaL(cam, mx, { t, look: a5 ? [14, -4] : (k5 || a6 ? [16, 4] : [14, -2]), brow: a6 ? 1 : .6, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a6 ? -6 : 0 }, mdy);
  { const p = footY(cam, mx, mdy); if (t < LS('bb2') + 4) g += `<g transform="translate(${(p.x + 70 * p.s).toFixed(1)},${(p.y - 300 * p.s).toFixed(1)}) scale(${p.s.toFixed(3)})"><path d="M-26,-40 h52 l-6,46 h-40z" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M-14,-52 q6,-16 0,-30 M8,-52 q6,-16 0,-30" stroke="#ddd" stroke-width="4" fill="none" opacity="${(.5 + .5 * Math.sin(t * 4)).toFixed(2)}"/></g>`; }
  // Qasim strolls in from the right
  const qIn = ease(seg(t, LS('a5') + .2, LS('kn') - .1)), qx = lerp(900, QX0 + 60, qIn);
  g += Q(cam, qx, { t, flip: -1, look: kn ? [-12, -4] : (q6 ? [12, -4] : [-10, -2]), mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .4) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t) }, { w: 110 });
  // Sakina
  const cryK = seg(t, LS('k5') - .1, LS('k5') + .3), freeze = t > LS('a6') + .3;
  g += onLane(1, cam, SKX + 20, sakina, { s: SKR, t, move: freeze ? (t > LE('a6') - .4 ? 'thumbsUp' : 'idle') : (cryK > .1 ? 'cry' : (q6 ? 'laugh' : 'idle')), mt: t, yaw: freeze && t > LE('a6') - .4 ? .1 : -.4, expr: freeze ? (t > LE('a6') - .4 ? 'wink' : 'surprised') : (cryK > .1 ? 'cry' : 'smug'), amp: amp('SAKINA') }, { w: 100 });
  if (cryK > 0) g += cryFx(cam, SKX + 20, freeze ? LS('a6') + .3 : t, cryK * (freeze ? 1 - seg(t, LE('a6') - .6, LE('a6')) : 1));
  // Basim walks in with his kite
  if (t > LS('b5') - 1.4) { const bIn = ease(seg(t, LS('b5') - 1.4, LS('b5') - .1)), bx = lerp(1300, 820, bIn);
    g += onLane(1, cam, bx, basim, { s: SKR, t, move: bIn < 1 ? 'walk' : (b5 ? 'talk' : 'wave'), mt: t, yaw: bIn < 1 ? -Math.PI / 2 * .8 : -.4, expr: b5 ? 'sad' : 'happy', amp: amp('BASIM') }, { w: 90 });
    const p = footY(cam, bx); g += kite15(p.x - 120 * p.s, p.y - 480 * p.s, .45 * p.s, 15 + 5 * Math.sin(t * 3)); }
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (bb2) { g += hookBig('SUNEHRA', 'SUPERHERO?!', t, LS('bb2') + .6, LS('bb2') + .9, HY()); if (t > LS('bb2') + 3) g += T(540, HY(330), 60, '...YA SAPNA?', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, LS('bb2') + 3, LS('bb2') + 3.3) }); }
  if (t > LE('q6') - .2 && t < LS('k5')) g += T(540, HY(130), 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) * (1 - seg(t, LS('k5') - .3, LS('k5'))) });
  if (k5 && !freeze) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, LS('k5'), LS('k5') + .3))})">${burst(0, 0, 190, '#7fd0ff', 'BUAAAA!', 80, 6, 1)}</g>` + violin(150, HY(380), t, cryK);
  if (a6) g += hookBig('RONA', 'MANA HAI!', t, LS('a6') + 1.4, LS('a6') + 1.7, HY());
  if (t > LS('a6') + .3 && t < LS('a6') + 1.4) g += T(540, HY(60), 90, 'STOP!', { fill: '#fff', shadow: C.red, op: 1 - seg(t, LS('a6') + 1.1, LS('a6') + 1.4) });
  if (b5) { g += hookBig('AGLI BAAR', 'BADON KO BOLO!', t, LS('b5') + .4, LS('b5') + .7, HY()); const p = footY(cam, 820); g += heart(p.x - 30, p.y - 560 * p.s - 50 * seg(t, LS('b5'), LE('b5')), .8) + heart(p.x + 60, p.y - 520 * p.s - 70 * seg(t, LS('b5'), LE('b5')), .6); }
  return g + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": the river picnic, a little boat with Basim drifts away from the bank, the rope trailing;
//   Latifa on the bank: "Arre! Kashti beh rahi hai!" (Ep 16 "Kinaare Ki Kashti") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 30 * t, y: -40, z: 1.1 + .05 * t, px: 540, py: 900 };
  let g = skyL(t, cam, {}) + cityL(t, cam, { farKites: '' }) + veil(.3);
  // far bank with trees (d = 2)
  let fb = `<rect x="-1500" y="900" width="4200" height="140" fill="#7cb76a"/>`;
  for (let i = 0; i < 16; i++) { const x = -1400 + i * 280 + 60 * hs(i), r = 90 + 50 * hs(i + 3); fb += `<rect x="${x - 12}" y="${930 - r}" width="24" height="${r}" fill="#6b4a2a"/><circle cx="${x}" cy="${900 - r}" r="${r}" fill="${i % 2 ? '#2e7d32' : '#3c9a4a'}" stroke="${C.ink}" stroke-width="4"/>`; }
  g += layer(2, cam, fb);
  // the river (d = 1.2): water band with moving ripple lines, the current flowing right
  let rv = `<rect x="-1500" y="1000" width="4200" height="560" fill="#3f8fc8"/><rect x="-1500" y="1000" width="4200" height="60" fill="#7cc0ea" opacity=".6"/>`;
  for (let i = 0; i < 26; i++) { const y = 1060 + (i % 9) * 55, x = ((i * 377 + t * 260) % 4200) - 1500; rv += `<path d="M${x},${y} q40,-14 80,0 q40,14 80,0" stroke="#d6efff" stroke-width="6" fill="none" opacity=".7"/>`; }
  g += layer(1.2, cam, rv);
  // the boat with Basim (drifting right) + the trailing rope
  const bx = 640 + 120 * t, by = 1300 + 12 * Math.sin(t * 3), p = proj(1.2, cam, bx, by);
  g += `<g transform="translate(${p.x},${p.y}) rotate(${4 * Math.sin(t * 2.4)}) scale(${p.s})">` + basim({ x: 10, y: 40, s: .8, t, move: 'scared', mt: t, yaw: -.3, expr: 'scared' }) + `<path d="M-230,-40 L230,-40 L170,60 L-170,60Z" fill="#b5703a" stroke="${C.ink}" stroke-width="7"/><path d="M-220,-20 H220" stroke="#7a4a22" stroke-width="6"/><path d="M-230,-40 q-120,40 -260,20 q-120,-10 -220,40" stroke="#e9d9b0" stroke-width="7" fill="none"/></g>`;
  // the near bank (d = .9) + Latifa pointing
  g += layer(.9, cam, `<path d="M-1500,1500 Q300,1440 2700,1520 L2700,2600 L-1500,2600Z" fill="#9c7a4f"/><path d="M-1500,1500 Q300,1440 2700,1520" stroke="#6f5434" stroke-width="10" fill="none"/>`);
  { const q = proj(.9, cam, 300, 1560); g += latifa({ x: q.x, y: q.y, s: SKR * q.s, t, move: 'point', mt: t, yaw: .5, expr: 'scared', amp: amp('LATIFA') }); }
  g += `<rect width="1080" height="1920" fill="#000" opacity=".18"/>` + vig(.9);
  g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, HY(300), 64, 'KINAARE KI KASHTI!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(860,${HY(520)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, .2, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect width="1080" height="1920" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving with Basim (+ his kite) ============
const NV = 4.52;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'BIJLI KE TAAR SE DOOR!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 56, 'patang phanse to badon ko batao', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(780, 1250, 120, .7) + basim({ x: 780, y: 1250, s: 1.05, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + kite15(900, 560 + 20 * Math.sin(t * 2), .9, -10 + 8 * Math.sin(t * 1.5)) + `<path d="M900,650 Q860,900 820,1000" stroke="#f3f1e8" stroke-width="3" fill="none"/>`, { f: '' });
  let sp = ''; for (let i = 0; i < 9; i++) { const x = ((i * 157 + t * 60) % 1300) - 110, y = 200 + (i * 211) % 1500; sp += `<path d="M${x},${y - 40} L${x + 10},${y} L${x},${y + 40} L${x - 10},${y}Z M${x - 40},${y} L${x},${y - 10} L${x + 40},${y} L${x},${y + 10}Z" fill="${C.gold}" opacity=".8"/>`; }
  g += layer(.6, cam, sp);
  g += lessonCard(t, 540, 300, 1);
  const lk = LS('n3') + NV, k = back(seg(t, lk, lk + .3)), clicked = t > lk + 3.0;
  if (k > 0) g += `<g transform="translate(540,290) scale(${k})">${T(0, 0, 100, 'LIKE aur SUBSCRIBE', { shadow: '#000' })}${T(0, 110, 90, 'KARO!', { fill: C.gold, shadow: C.red })}</g>`;
  g += `<g transform="translate(540,1560) scale(${back(seg(t, lk + .3, lk + .6)) * (Math.abs(t - lk - 2.9) < .1 ? .92 : 1)})"><rect x="-300" y="-70" width="600" height="140" rx="70" fill="${clicked ? '#555' : '#ff0000'}" stroke="#fff" stroke-width="6"/>${T(0, 28, 76, clicked ? 'SUBSCRIBED' : 'SUBSCRIBE', { sw: 0, ls: 4 })}</g>`;
  const cx = lerp(900, 640, ease(seg(t, lk + 2.0, lk + 2.8))), cy = lerp(1800, 1590, ease(seg(t, lk + 2.0, lk + 2.8)));
  if (t > lk + 2.0 && t < lk + 4.0) g += `<path d="M${cx},${cy} l0,80 l20,-18 l14,32 l14,-6 l-14,-30 l28,-2z" fill="#fff" stroke="#000" stroke-width="5"/>`;
  if (clicked) g += `<g transform="translate(540,1700) scale(${back(seg(t, lk + 3.1, lk + 3.4))})"><rect x="-260" y="-38" width="520" height="76" rx="38" fill="${C.gold}" stroke="#000" stroke-width="5"/>${T(0, 18, 46, 'AGLI KAHANI JALD!', { fill: '#000', sw: 0, ls: 1 })}</g>`;
  return g + capFor('endcard', t);
}
function E_endcardW(t) {
  let g = `<g transform="translate(${-30 + 20 * Math.sin(t * .4)},0)">${brushBg(t + 90).replace(/<rect width="1080" height="1920"/g, '<rect x="-200" y="-200" width="2400" height="1500"')}</g>`;
  g += `<rect width="1920" height="1080" fill="#000" opacity=".18"/>`;
  g += shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(720, 1000, 110, .7) + basim({ x: 720, y: 1000, s: .9, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + kite15(640, 420 + 15 * Math.sin(t * 2), .7, -10 + 8 * Math.sin(t * 1.5)) + `<path d="M640,490 Q680,660 740,760" stroke="#f3f1e8" stroke-width="3" fill="none"/>`;
  const lk = LS('n3') + NV;
  g += lessonCard(t, 960, 140, .95);
  if (t > lk) g += `<g transform="translate(470,140) scale(${back(seg(t, lk, lk + .3))}) rotate(-3)">${T(0, 0, 76, 'LIKE aur SUBSCRIBE', { shadow: '#000' })}${T(0, 86, 70, 'KARO!', { fill: C.gold, shadow: C.red })}</g>`;
  const bk = back(seg(t, lk - .2, lk + .3));
  g += `<g opacity="${clamp(bk).toFixed(2)}"><rect x="1010" y="230" width="800" height="450" rx="26" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/><circle cx="1410" cy="870" r="140" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/></g>`;
  let sp = ''; for (let i = 0; i < 7; i++) { const x = ((i * 257 + t * 60) % 2100) - 90, y = 120 + (i * 151) % 850; sp += `<path d="M${x},${y - 30} L${x + 8},${y} L${x},${y + 30} L${x - 8},${y}Z M${x - 30},${y} L${x},${y - 8} L${x + 30},${y} L${x},${y + 8}Z" fill="${C.gold}" opacity=".7"/>`; }
  return g + sp;
}
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 15 — NEW SET + PROPS', { fill: C.ink, sw: 0 });
  g += `<g transform="translate(-1050,140) scale(.95)">${tPole(.3, { kite: 'on', spark: 1, lamp: 1 })}</g>` + lab(540, 1300, 'bijli ka khamba + transformer + street lamp');
  g += kite15(300, 1450, 1, 10, 1) + lab(300, 1700, 'Basim ki patang') + zSparks(700, 1450, 1.4, .3, 1, 2);
  return g;
}
