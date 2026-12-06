// ======================= EPISODE 16 — "Kinaare Ki Kashti" (scenes) =======================
// Winter Itwaar picnic on the river bank. Basim's little kashti has slipped its rope and drifts towards the old stone JHARNA (weir).
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const RC = (X, z, sx = 540, sy = 1000) => camA(RD, X, WY, z, sx, sy);           // river camera: boat-plane point X at (sx, sy)
const BC = (X, z, sx = 540, sy = 1420) => camA(1, X, FYB, z, sx, sy);            // bank camera: feet of bank x X at (sx, sy)
function cryFxB(cam, x, t, k, s = 1) {   // Sakina's fountain tears + puddle on the bank
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, FYB - 395 * SKR * 1.18 * s), fl = feetB(cam, x);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
const boatSvg = (bx, by, t, rot = 0, o = {}) => kashti16(bx, by, 1, rot, t, Object.assign({ who: basimInBoat(t, o.b || {}) }, o));

// ============ 1 COLD OPEN (0 s) — the kashti with Basim already drifting off the bank, rope trailing:
//   Latifa: "Arre! Kashti beh rahi hai!" — Basim: "Bachao! Rassi khul gayi!" — Baba runs in: "Basim, baithe raho! Hilna mat!" ============
function E_cold(t) {
  const D = sdur('cold'), x1 = on('x1', t, .1, .2), b1 = on('b1', t, .1, .2), bb1 = on('bb1', t, .1, .3);
  const bx = driftX(ABS);
  const cam = camKW(t, [[0, RC(bx + 40, 1.22, 640, 980)], [.6, RC(bx + 20, 1.08, 640, 990), 1.6], [LS('b1') - .3, RC(bx + 10, 1.3, 600, 1000), .7], [LS('bb1') - .4, RC(bx + 260, .86, 660, 1000), 1.2]]);
  const bp = bowPt(bx, WY, 1, 0, t);
  const S = river16(t, cam, { boat: boatSvg(bx, WY, t, 0, { b: { move: b1 ? 'shout' : 'scared', expr: b1 ? 'shout' : 'scared' } }) + trailRope(bp.x, bp.y, t) });
  let g = S.back;
  // Latifa at the edge by the khoonta, pointing
  g += onBank(1, cam, 250, latifa, { s: SKR, t, move: x1 ? 'shout' : 'point', mt: t, yaw: .5, expr: 'scared', amp: amp('LATIFA') }, { w: 100 });
  // Baba runs in from the left to the edge, arms out
  const bIn = eout(seg(t, LS('bb1') - 1.4, LS('bb1') + .1)), bbx = lerp(-700, 520, bIn);
  if (t > LS('bb1') - 1.5) g += onBank(1, cam, bbx, baba, { s: SKR, t, move: bIn < 1 ? 'run' : (bb1 ? 'shout' : 'point'), mt: t, yaw: bIn < 1 ? Math.PI / 2 * .8 : .6, expr: 'scared', amp: amp('BABA'), speed: 1.2 }, { w: 110 });
  g += S.front;
  g += hook0('KASHTI', 'BEH GAYI!', t, 2.4);
  if (t < .25) g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.22 * (1 - t / .25)).toFixed(2)}"/>`;
  if (b1) g += hookBig('RASSI', 'KHUL GAYI!', t, LS('b1') + .3, LS('b1') + .6, HY());
  if (bb1) g += hookBig('HILNA', 'MAT!', t, LS('bb1') + .5, LS('bb1') + .8, HY());
  { const p = proj(RD, cam, bx, WY - 120); if (t > .3) g += marker(p.x, p.y, 230 * p.s, t, C.red, ''); }
  if (t > 1.2) { const p = proj(RD, cam, bx + 300, WY - 40); g += `<g opacity="${seg(t, 1.2, 1.5).toFixed(2)}">${[0, 1, 2].map(k => `<path d="M${p.x + k * 50},${p.y - 20} l30,20 l-30,20" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(.5 + .5 * Math.sin(t * 6 - k)).toFixed(2)}"/>`).join('')}</g>`; }
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : 0, t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — pan down the river: the old stone JHARNA, Ammar at the KHATRA board: "Aage jharna hai! Wahan paani neeche girta hai!"
//   — Baba starts to wade in, Dada Abu pulls him back: "Koi paani mein nahi utrega! Bahut gehra hai!"
//   — Mama (Qasim, Sakina): "Haaye! Basim ne life jacket bhi nahi pehni!" — Ammar: "Main lambi rassi laata hoon!" (runs off) ============
const AMB = 2380;   // Ammar at the KHATRA board (bank x)
function E_why(t) {
  const D = sdur('why'), m1 = on('m1', t, .1, .2), d1 = on('d1', t, .1, .2), a1 = on('a1', t, .1, .2), m2 = on('m2', t, .1, .3);
  const bx = driftX(ABS), c2 = LS('d1') - .25, c3 = LS('a1') - .25, c4 = LS('m2') - .25;
  let cam;
  if (t < c2) cam = camKW(t, [[0, RC(bx + 200, .78, 540, 980)], [.2, RC(WX - 120, .8, 540, 980), 2.0]]);
  else if (t < c3) cam = camKW(t, [[c2, BC(560, 1.05, 520, 1430)], [c2 + .1, BC(520, 1.15, 520, 1430), 3.2]]);
  else if (t < c4) cam = camKW(t, [[c3, BC(40, 1.2, 540, 1440)], [c3 + .1, BC(20, 1.3, 540, 1440), 2.8]]);
  else cam = camKW(t, [[c4, BC(AMB - 200, .95, 540, 1420)], [c4 + .1, BC(AMB - 300, .9, 540, 1420), 2.0]]);
  const bp = bowPt(bx, WY, 1, 0, t);
  const S = river16(t, cam, { boat: boatSvg(bx, WY, t) + trailRope(bp.x, bp.y, t) });
  let g = S.back;
  // Ammar at the board (m1), then turning and running off right (m2)
  const aRun = seg(t, LE('m2') - .3, D), ax = AMB + 900 * ease(aRun);
  g += onBank(1, cam, ax, ammarK, { s: SKR, t, move: aRun > 0 ? 'run' : (m1 ? 'shout' : (m2 ? 'talk' : 'point')), mt: t, yaw: aRun > 0 ? -Math.PI / 2 * .8 : -.5, expr: m1 || m2 ? 'shout' : 'scared', amp: amp('AMMAR'), speed: 1.2 }, { w: 120 });
  // Latifa (pointing down the river)
  g += onBank(1, cam, t < c2 ? 250 : 980, latifa, { s: SKR, t, move: 'point', mt: t + 3, yaw: .5, expr: 'scared' }, { w: 100 });
  // Baba wading in → Dada Abu grabs his arm
  const wade = t > c2 - 2 ? seg(t, c2 - .2, c2 + .6) : 0, pull = seg(t, LS('d1') + .6, LS('d1') + 1.4), bbx = 560 + 90 * wade * (1 - pull) - 40 * pull;
  g += onBank(1, cam, bbx, baba, { s: SKR, t, move: pull > 0 && pull < 1 ? 'walk' : (wade > .5 && pull === 0 ? 'scared' : 'point'), mt: t, yaw: pull > 0 && pull < 1 ? -Math.PI / 2 * .6 : .5, expr: 'scared', amp: amp('BABA') }, { w: 110 }, 40 * wade * (1 - pull));
  g += onBank(1, cam, bbx - 190, dadaK, { s: SKR, t, move: d1 ? 'shout' : 'idle', mt: t, yaw: .6, expr: d1 ? 'shout' : 'surprised', amp: amp('DADA ABU') }, { w: 110 });
  // Mama + Qasim + Sakina by the dari
  g += mamaB(cam, MXR, { t, look: a1 ? [12, -4] : [14, -6], brow: a1 ? 1 : .7, amp: amp('MAMA'), blink: blink(t, 2.9), tilt: a1 ? 5 * Math.sin(t * 4) : 0 });
  g += QB(cam, QXR, { t, look: [14, -6], mouth: 'o', brow: .9, blink: blink(t) });
  g += onBank(1, cam, SKXR, sakina, { s: SKR, t, move: 'scared', mt: t, yaw: .5, expr: 'scared' }, { w: 100 });
  g += S.front;
  // FX + text
  if (m1) { g += hookBig('AAGE', 'JHARNA HAI!', t, LS('m1') + .4, LS('m1') + .7, HY()); if (t < c2) { const p = proj(RD, cam, ledgeX(1100), 1080); g += marker(p.x, p.y, 200 * p.s, t, C.red, ''); } }
  if (d1) g += hookBig('PAANI MEIN', 'MAT UTRO!', t, LS('d1') + .5, LS('d1') + .8, HY());
  if (a1) g += hookBig('LIFE JACKET', 'NAHI PEHNI!', t, LS('a1') + .5, LS('a1') + .8, HY());
  if (m2) g += hookBig('LAMBI', 'RASSI LAAO!', t, LS('m2') + .3, LS('m2') + .6, HY());
  if (t > c2) g += boatInset(t, bx, seg(t, c2, c2 + .3), WIDE ? 1320 : 830, WIDE ? VY0 + 330 : 640, 165);
  g = shake(g, Math.abs(t - LS('d1') - .6) < .2 ? .4 : 0, t);
  return g + capFor('why', t);
}

// ============ 3 GAG — "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (10 BAAR) → "Abhi?! Chalo, main saath chalti hoon!"
//   → Sakina's crying act: "Mamaaa… mujhe dar lag raha haiii… mera haath pakdooo…" → "Achha achha, ro mat! Idhar aao meri jaan!" (hug)
//   → Sakina's wink: "Jaa jaldi!" → Qasim zips off to the picnic WC hut ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a3 = on('a3', t, .1, .2), k1 = on('k1', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k1'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), hug = seg(t, a4s + .2, a4s + .8), grin = t > a4s + 1.2;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .9);
  let cam = BC(40, 1.15, 540, 1420);
  cam = lerpCam(cam, BC(-40, 1.4, 540, 1440), ease(seg(t, LS('a3') - .2, LS('a3') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, BC(110, 1.42, 540, 1450), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, BC(-80, 1.0, 560, 1400), ease(seg(t, a4s + .3, a4s + 1.3)));
  cam = lerpCam(cam, BC(-420, .95, 560, 1400), ease(zip));
  const bx = driftX(ABS), bp = bowPt(bx, WY, 1, 0, t);
  const S = river16(t, cam, { boat: boatSvg(bx, WY, t) + trailRope(bp.x, bp.y, t) });
  let g = S.back;
  // Dada Abu + Baba at the edge (background right), watching the river
  g += onBank(1, cam, 470, dadaK, { s: SKR, t, move: 'idle', mt: t, yaw: -.9, expr: 'scared' }, { w: 110 });
  g += onBank(1, cam, 640, baba, { s: SKR, t, move: 'scared', mt: t, yaw: -.9, expr: 'scared' }, { w: 110 });
  // Mama: hugs Sakina (moves to her) after a4
  const mx = lerp(MXR, SKXR - 110, ease(hug));
  g += mamaB(cam, mx, { t, look: pf || a3 ? [14, 2] : (cryK > .2 ? [16, 6] : [14, -4]), brow: pf || a3 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (hug > 0 ? 8 : 0), blink: blink(t, 2.7) });
  // Sakina: crying act → hugged → wink over Mama's shoulder
  g += onBank(1, cam, SKXR, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? .1 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFxB(cam, SKXR, t, cryK);
  if (hug > .5 && !grin) { const p = feetB(cam, SKXR - 50); g += heart(p.x, p.y - 520 * p.s - 40 * Math.sin(t * 3), .6); }
  // Qasim (wobbling legs) → zips off left to the WC hut
  const dd = Math.sin(t * 16);
  let qx = QXR - 60, qdy = 0;
  if (zip > 0) { const z = eout(zip); qx = lerp(QXR - 60, HUT.x + HUT.w / 2, z); qdy = -120 * z; }
  if (zip < .95) g += `<g opacity="${(1 - seg(zip, .8, .95)).toFixed(2)}">` + QB(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [10, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }, qdy) + '</g>';
  if (zip > 0 && zip < .9) { const p = feetB(cam, qx, qdy); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5); }
  g += S.front;
  g += tally(10, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a3) g += hookBig('MAMA', 'SAATH CHALEGI?!', t, LS('a3') + .3, LS('a3') + .6, HY());
  if (k1) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('MAMA', 'PIGHAL GAYI!', t, a4s + .3, a4s + .6, HY());
  if (zip > .85) { const p = proj(1.3, cam, HUT.x + HUT.w / 2, HUT.base - 160); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += boatInset(t, bx, seg(t, .2, .6) * (1 - seg(t, k1s - .4, k1s)) + seg(t, a4s + .8, a4s + 1.2), WIDE ? 1320 : 840, WIDE ? VY0 + 330 : 640, 160, 'KASHTI AUR AAGE!');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC hut door glows gold, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! (inset: the kashti near the jharna) ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const DXH = HUT.x + HUT.w / 2;
  const cam = camA(1.3, DXH + 40, 960, lerp(1.0, 1.36, ease(seg(t, 0, q - .4))) + .06 * open, 540, 1000);
  const bx = driftX(ABS), bp = bowPt(bx, WY, 1, 0, t);
  const S = river16(t, cam, { hut: { open, glow }, hutGlow: glow, boat: boatSvg(bx, WY, t) + trailRope(bp.x, bp.y, t) });
  let g = S.back;
  const dp = proj(1.3, cam, DXH, HUT.top + 220);
  if (open > 0) g += shafts(dp.x, dp.y, -Math.PI / 2, 14, 1900, .5 * open, t * 3, '#fff6c8', .45, .05);
  if (open > 0) {
    const st = eout(seg(t, q - .3, q + .5)), hero = ease(seg(t, q, q + .3)), up = ease(seg(t, LE('qp') + .45, sdur('power')));
    const dd = lerp(1.3, 1.0, st);
    g += at(dd, cam, DXH - 30 * st, lerp(HUT.base, FYB - 10, st) - up * 1400, susu, { s: lerp(SQ, .8, st), t, power: open, cape: open, crown: seg(t, q, q + .3), shades: seg(t, LE('qp') + .1, LE('qp') + .4), armR: lerp(20, 165, hero), fistR: hero > .4, armL: lerp(20, 40, hero), amp: amp('QASIM'), mouth: 'smirk', blink: blink(t, 3), legL: up > 0 ? -20 : 0, legR: up > 0 ? 14 : 0 }, { w: 120, h: up * 1400, op: 1.2 });
    if (up > 0) { const p = proj(dd, cam, DXH, FYB - up * 1400); g += speed(p.x, p.y + 120, 0, .7, 3); }
  }
  g += S.front;
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${by}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, by + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${by + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${by + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, by + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, by + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) g += boatInset(t, bx, seg(t, 1.4, 1.7), WIDE ? 1320 : 830, WIDE ? VY0 + 560 : 1000, 170, 'BASIM KHATRE MEIN!', 'insBw');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  0–1.4 Susuman streaks in over the river · b2 "Jharna aa raha hai! Bachaooo!" · 2.8 he grabs the trailing rope: "Rassi pakad li! Ghabrao mat, Basim!"
//  · 5.4–11.4 he pulls upstream, the rope taut, the boat creeps back · 10.6 the old rope frays · 11.5 KRAAK! it SNAPS (ESCALATION) — "Rassi toot gayi!"
//  · the boat spins into the current to the jharna — Latifa: "Kashti jharne se gir rahi hai!" · 14.6 it tips on the ledge, Basim is flung out
//  · SLOW-MO dive · 18.2 caught: "Pakad liya!" · the empty boat goes over (SPLASH) · he sets Basim on the bank · lifts the boat out of the foam:
//  "Aur ye rahi tumhari kashti!" · Ammar runs in with life jackets + a thick new rope: "Aaj se sab life jacket pehnenge!…" (Basim's jacket on)
//  · "Paani ke paas hamesha bado ke saath raho, dost!" · "Shukriya, superhero!" · 38.3 he zips off
const RZ = { arrive: 1.4, grab: 2.8, pull0: 5.4, fray: 10.6, snap: 11.5, edge: 14.6, fling: 15.0, over: 15.4, catch: 18.2, land: 21.0, lift0: 21.5, lift1: 25.0, setDown: 27.4, amIn: 26.6, jacket: 31.0, off: 38.3 };
const SF = .5;
const BASX = 1500;     // where Basim is set down (bank x)
const BOATF = { x: 1790, y: WY + 120 };   // where the rescued kashti is set down (river coords, close to the bank)
function boatPath(t) {   // river coords + rotation + drop of the boat during the rescue
  const x0 = driftX(RESCUE0);
  if (t < RZ.grab) return { x: x0 + 60 * t, y: WY, r: 0, low: 0 };
  const xg = x0 + 60 * RZ.grab;
  if (t < RZ.snap) { const k = ease(seg(t, RZ.pull0, RZ.snap)); return { x: xg + 20 * Math.sin(t * 3) * (1 - k) - 300 * k + 10 * Math.sin(t * 7) * k, y: WY, r: -4 * Math.sin(t * 4) * k, low: 0 }; }
  const xs = xg - 300;
  if (t < RZ.edge) { const k = ease(seg(t, RZ.snap, RZ.edge)); return { x: lerp(xs, WX - 120, k), y: WY + 20 * Math.sin(k * 3), r: 40 * Math.sin(k * Math.PI * 1.5), low: 0 }; }
  if (t < RZ.over + 1.0) { const k = seg(t, RZ.edge, RZ.over + 1.0); return { x: lerp(WX - 120, WX + 170, k), y: WY + 260 * k * k, r: lerp(-10, 55, ease(k)), low: k }; }
  if (t < RZ.lift0 + .3) { const k = seg(t, RZ.over + 1.0, RZ.lift0); return { x: WX + 170 + 260 * k, y: WY + 300 - 40 * Math.sin(k * 4) * (1 - k), r: 8 * Math.sin(t * 2), low: 1, flip: k < .4 }; }
  return null;   // carried by Susuman (screen coords)
}
let RESCUE0 = 0;
function latifaInset(t, k, cx, cy, r) {   // cut-away: Latifa on the bank shouting
  if (k <= 0) return '';
  const ic = BC(BASX - 330, .55, cx, cy + 150);
  const S = river16(t, ic, {});
  const sub = S.back + onBank(1, ic, BASX - 330, latifa, { s: SKR, t, move: 'shout', mt: t, yaw: .5, expr: 'scared', amp: amp('LATIFA') }, { w: 100 });
  return inset(cx, cy, r * back(k), sub, 'insL');
}
function E_rescue(t) {
  const D = sdur('rescue'); RESCUE0 = TL.scenes.find(s => s.id === 'rescue').start;
  const SLOW = t > RZ.fling && t < RZ.catch;
  const cam = camKW(t, [[0, RC(1980, .95, 740, 1150)], [RZ.grab - .2, RC(2000, 1.05, 760, 1150), .7], [RZ.pull0, RC(1900, .95, 760, 1150), 2.5],
    [RZ.snap - .3, RC(2050, 1.0, 640, 1150), .5], [RZ.edge - .8, RC(WX - 80, 1.05, 480, 1150), 1.0], [RZ.fling + .3, RC(WX - 40, .9, 520, 1200), 1.2], [RZ.catch - .3, RC(WX - 80, .85, 540, 1250), .8],
    [RZ.land - 1.6, BC(BASX, .9, 540, 1480), 1.4], [RZ.lift0 + .3, RC(WX + 150, .8, 540, 1150), 1.2], [RZ.lift1 - 1.2, BC(BASX + 150, .9, 540, 1480), 1.4],
    [LS('m3') - .3, BC(BASX + 120, .95, 540, 1440), 1.0], [LS('q3') - .3, BC(BASX + 60, 1.12, 540, 1440), .8], [RZ.off, BC(BASX + 60, .95, 540, 1420), 1.2]]);
  const bpth = boatPath(t);
  // ---- Susuman position (screen)
  const bb = bpth ? proj(RD, cam, bpth.x, bpth.y) : null;
  let sx = 0, sy = 0, sflip = -1, arms = [150, 150], rot = 0, holdRope = false, carryB = null, carryBoat = null;
  const pB = feetB(cam, BASX);
  const bow = bpth ? bowPt(bpth.x, bpth.y, 1, bpth.r, t) : null, pBow = bow ? proj(RD, cam, bow.x, bow.y) : null;
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); sx = lerp(-200, bb.x - 420 * bb.s, k); sy = lerp(180, bb.y - 220 * bb.s, k); rot = lerp(-25, 0, k); sflip = 1; }
  else if (t < RZ.grab) { const k = ease(seg(t, RZ.arrive, RZ.grab)); sx = lerp(bb.x - 420 * bb.s, pBow.x - 330 * bb.s, k); sy = lerp(bb.y - 220 * bb.s, pBow.y + 40 * bb.s, k); arms = [40, 170]; sflip = 1; }
  else if (t < RZ.snap) { const strain = 6 * Math.sin(t * 25) * seg(t, RZ.pull0, RZ.pull0 + .3); sx = pBow.x - 360 * bb.s + strain; sy = pBow.y - 60 * bb.s + 8 * Math.sin(t * 3); arms = [120, 120]; holdRope = true; sflip = -1; rot = -18 * seg(t, RZ.pull0, RZ.pull0 + .5); }
  else if (t < RZ.fling) { const k = eout(seg(t, RZ.snap, RZ.snap + .6)); const p0 = { x: pBow.x - 360 * bb.s, y: pBow.y - 60 * bb.s }; sx = lerp(p0.x, p0.x - 220, k); sy = lerp(p0.y, p0.y - 160, k); rot = lerp(-18, -320, k); arms = [170, 170]; sflip = -1;
    if (t > RZ.snap + .7) { const u = ease(seg(t, RZ.snap + .7, RZ.fling)); rot = lerp(-320, -360, u); sx = lerp(p0.x - 220, p0.x - 120, u); } }
  // Basim's fling arc (river coords → screen), slow-mo
  const fl = seg(t, RZ.fling, RZ.catch), flx = lerp(WX - 40, WX + 120, fl), fly = WY - 120 - 220 * Math.sin(Math.min(fl, 1) * Math.PI * .62) + 60 * fl, pFl = proj(RD, cam, flx, fly);
  if (t >= RZ.fling && t < RZ.catch) { const k = ease(seg(t, RZ.fling, RZ.catch)); const st0 = proj(RD, cam, WX - 420, WY - 260); sx = lerp(st0.x, pFl.x - 160 * pFl.s, k); sy = lerp(st0.y, pFl.y - 300 * pFl.s, k); arms = [170, 170]; sflip = 1; rot = lerp(20, 0, k); }
  else if (t >= RZ.catch && t < RZ.land) { const k = ease(seg(t, RZ.catch, RZ.land)), bx2 = lerp(pFl.x, pB.x, k), by2 = lerp(pFl.y, pB.y, k) - 260 * Math.sin(k * Math.PI) * pB.s, bs = lerp(pFl.s, pB.s, k);
    sx = bx2 - 150 * bs; sy = by2 - 330 * bs; arms = [170, 170]; sflip = 1; carryB = { x: bx2, y: by2, s: SKR * bs }; }
  else if (t >= RZ.land && t < RZ.lift0) { sx = pB.x - 200 * pB.s; sy = pB.y - 520 * pB.s + 10 * Math.sin(t * 3); arms = [40, 40]; sflip = 1; }
  else if (t >= RZ.lift0 && t < RZ.setDown + .2) {
    const bl = proj(RD, cam, WX + 430, WY + 300), bd = proj(RD, cam, BOATF.x, BOATF.y);
    const k1 = ease(seg(t, RZ.lift0, RZ.lift0 + 1.2)), k2 = ease(seg(t, RZ.lift0 + 1.5, RZ.lift1)), k3 = ease(seg(t, RZ.lift1 + 2.2, RZ.setDown));
    if (t < RZ.lift0 + 1.5) { sx = lerp(pB.x - 200 * pB.s, bl.x, k1); sy = lerp(pB.y - 520 * pB.s, bl.y - 120, k1); arms = [175, 175]; sflip = -1; }
    else { const hx = lerp(bl.x, bd.x + 60, k2), hy = lerp(bl.y + 80, bd.y + 40, k2) - 260 * Math.sin(k2 * Math.PI) - 60 * k3; sx = hx; sy = hy; arms = [178, 178]; sflip = 1; carryBoat = { x: lerp(hx, bd.x, k3), y: lerp(hy - 400, bd.y, k3), s: lerp(.7, bd.s, k3), r: lerp(180, 0, ease(seg(t, RZ.lift0 + 1.5, RZ.lift0 + 2.6))) }; }
  }
  else if (t < RZ.off) { sx = pB.x + 200 * pB.s + 6 * Math.sin(t * 2); sy = pB.y - 420 * pB.s + 8 * Math.sin(t * 3); arms = on('q3', t) ? [40, 150 + 18 * Math.sin(t * 8)] : [40, 40]; sflip = -1; }
  else { const k = ease(seg(t, RZ.off, D)); sx = pB.x + 200 * pB.s + 500 * k; sy = pB.y - 420 * pB.s - 1500 * k; sflip = -1; rot = 20 * k; }
  // ---- river extras: the boat (+ Basim before the fling), the rope
  let rx = '';
  const boatAfterSet = t >= RZ.setDown + .2;
  if (bpth) {
    const inBoat = t < RZ.fling;
    rx += kashti16(bpth.x, bpth.y, 1, bpth.r + (bpth.flip ? 180 : 0), t, { who: inBoat ? basimInBoat(t, { move: on('b2', t) || on('b3', t) ? 'shout' : 'scared', expr: on('b2', t) || on('b3', t) ? 'shout' : 'scared' }) : '', bob: bpth.low ? 0 : 1, wake: bpth.low ? 0 : 1, ripples: bpth.low > 0 && bpth.low < 1 ? 0 : 1 });
    if (t < RZ.grab) rx += trailRope(bow.x, bow.y, t, 340 - 60 * seg(t, RZ.arrive, RZ.grab));
  }
  if (boatAfterSet) rx += kashti16(BOATF.x, BOATF.y, 1, 0, t, { who: '' });
  // new thick rope from Ammar's hands to the boat bow (after m3 starts)
  let bankX = '';
  const amIn = ease(seg(t, RZ.amIn, RZ.amIn + 1.6)), amx = lerp(BASX + 1300, BASX + 470, amIn);
  const S = river16(t, cam, { boat: rx, frayed: 1, lj: amIn > .99 ? [BASX + 330, FYB + 20] : null });
  let g = S.back;
  // ---- the rope Susuman holds (screen): from the bow to his hands; frays then snaps
  if (holdRope && pBow) {
    const hh = susHand(sx, sy, SF, arms[1], 1, sflip), fray = seg(t, RZ.fray, RZ.snap);
    g += rope(pBow.x, pBow.y, hh[0], hh[1], 30, 7 * pBow.s + 2, '#e9d9b0', seg(t, RZ.pull0, RZ.pull0 + .3));
    if (fray > 0) { const mx = (pBow.x + hh[0]) / 2, my = (pBow.y + hh[1]) / 2; for (let i = 0; i < 5; i++) g += `<path d="M${mx},${my} l${(12 + 10 * i) * Math.cos(i * 1.3)},${(12 + 10 * i) * Math.sin(i * 1.3)}" stroke="#e9d9b0" stroke-width="4" opacity="${fray.toFixed(2)}"/>`;
      g += T(mx, my - 50, 40, 'KRRR...', { fill: '#fff', shadow: '#000', op: fray }); }
  }
  if (t > RZ.snap && t < RZ.snap + 1.2 && pBow) {   // snapped ends whip
    const k = seg(t, RZ.snap, RZ.snap + 1.2); g += rope(pBow.x, pBow.y, pBow.x - 160 * (1 - k * .5), pBow.y + 80 + 40 * Math.sin(t * 20), 40, 6, '#e9d9b0');
    const hh = susHand(sx, sy, SF, arms[1], 1, sflip); g += rope(hh[0], hh[1], hh[0] + 120 * Math.cos(t * 18), hh[1] + 90, 20, 6, '#e9d9b0');
  }
  // ---- bank people: Latifa, Baba, Dada Abu (left), Ammar running in later; Basim after the landing
  const crowdX = BASX - 330;
  g += onBank(1, cam, crowdX, latifa, { s: SKR, t, move: on('l1', t) ? 'shout' : (t > RZ.catch + .5 ? 'clap' : 'point'), mt: t, yaw: .5, expr: t > RZ.catch + .5 ? 'happy' : 'scared', amp: amp('LATIFA') }, { w: 100 });
  g += onBank(1, cam, crowdX - 240, baba, { s: SKR, t, move: t > RZ.catch + .5 && t < RZ.land + 2 ? 'celebrate' : 'scared', mt: t, yaw: .5, expr: t > RZ.catch + .5 ? 'happy' : 'scared' }, { w: 110 });
  if (t > RZ.land - 1) g += onBank(1, cam, crowdX - 470, dadaK, { s: SKR, t, move: t > RZ.catch + .5 ? 'clap' : 'idle', mt: t, yaw: .5, expr: t > RZ.catch + .5 ? 'happy' : 'surprised' }, { w: 110 });
  if (t > RZ.amIn - .1) {
    const tying = t > LS('m3') + 2.2;
    g += onBank(1, cam, amx, ammarK, { s: SKR, t, move: amIn < 1 ? 'run' : (on('m3', t) ? 'talk' : (t > LE('m3') ? 'thumbsUp' : 'point')), mt: t, yaw: amIn < 1 ? -Math.PI / 2 * .8 : -.4, expr: on('m3', t) ? 'determined' : 'happy', amp: amp('AMMAR'), speed: 1.2 }, { w: 120 });
    const pa = feetB(cam, amx);
    if (amIn < 1) g += ljStack(pa.x + 40 * pa.s, pa.y - 260 * pa.s, .7 * pa.s, 3);
    // the thick new rope: Ammar's hands → the boat bow (after he stops)
    if (amIn >= 1) { const bw = proj(RD, cam, BOATF.x - 226, BOATF.y - 30); g += rope(pa.x - 60 * pa.s, pa.y - 230 * pa.s, bw.x, bw.y, 50 * pa.s, 11 * pa.s, '#f4a261', tying ? .7 : 0); }
  }
  if (t > RZ.land) {
    const jk = t > RZ.jacket, bfn = jk ? basimJ : basim;
    g += onBank(1, cam, BASX, bfn, { s: SKR, t, move: on('b4', t) ? 'talk' : (jk ? (t > LE('b4') ? 'wave' : 'idle') : (t < RZ.land + .8 ? 'scared' : 'idle')), mt: t, yaw: .2, expr: jk ? 'happy' : 'scared', amp: amp('BASIM') }, { w: 90 });
    if (Math.abs(t - RZ.jacket) < .35) { const p = feetB(cam, BASX); g += burst(p.x, p.y - 260 * p.s, 90, '#ff7a1a', 'PUFF!', 40, 6, 1 - seg(t, RZ.jacket + .1, RZ.jacket + .35)); }
    if (t > RZ.land && t < RZ.jacket) { const p = feetB(cam, BASX); for (let i = 0; i < 3; i++) { const u = (t * 1.4 + i / 3) % 1; g += `<path d="M${p.x + (i - 1) * 40 * p.s},${p.y - (300 - 200 * u) * p.s} q-6,12 0,18 q6,-6 0,-18Z" fill="#bfe0ff" opacity="${(1 - u).toFixed(2)}"/>`; } }
  }
  g += S.front;
  // ---- Susuman (+ carried Basim / boat)
  if (carryBoat) g += `<g transform="translate(${carryBoat.x.toFixed(1)},${carryBoat.y.toFixed(1)}) rotate(${carryBoat.r.toFixed(1)}) scale(${carryBoat.s.toFixed(3)})">` + kashti16(0, 0, 1, 0, t, { who: '', bob: 0, wake: 0, ripples: 0 }) + `</g>` + (t < RZ.lift0 + 2.6 ? [0, 1, 2, 3].map(i => { const u = (t * 2 + i / 4) % 1; return `<path d="M${carryBoat.x + (i - 1.5) * 70 * carryBoat.s},${carryBoat.y + 40 + 140 * u} q-8,14 0,22 q8,-8 0,-22Z" fill="#bfe0ff" opacity="${(1 - u).toFixed(2)}"/>`; }).join('') : '');
  if (carryB) g += basim({ x: carryB.x, y: carryB.y, s: carryB.s, t, move: 'scared', mt: t, yaw: .2, expr: 'scared' });
  if (t >= RZ.fling && t < RZ.catch) g += basim({ x: pFl.x, y: pFl.y, s: SKR * pFl.s, t, move: 'scared', mt: t, yaw: .3, expr: 'scared', pose: p2 => { p2.armL.ab = p2.armR.ab = 2.6; p2.legL.sw = .5 * Math.sin(t * 5); p2.legR.sw = -.5 * Math.sin(t * 5); p2.rot = .4 * Math.sin(fl * 3); } });
  g += susuFly(sx, sy, SF, t, { flip: sflip, rot, armL: arms[0], armR: arms[1], mouth: on('q1', t) || on('q4', t) || on('q2', t) || on('q3', t) ? 'talk' : 'grin', amp: amp('QASIM'), wink: t > RZ.off - .5 && t < RZ.off ? 1 : 0 });
  if (t < RZ.arrive) g += `<path d="M${sx - 300},${sy - 160} L${sx},${sy}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
  // ---- FX + text
  if (t < RZ.arrive - .1 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, HY(60), 92, '#fff');
  if (on('b2', t)) g += hookBig('JHARNA', 'AA RAHA HAI!', t, LS('b2') + .3, LS('b2') + .6, HY());
  if (t > RZ.grab - .1 && t < RZ.grab + .7) { const hh = susHand(sx, sy, SF, arms[1], 1, sflip); g += burst(hh[0], hh[1] - 40, 80, C.gold, 'PAKDA!', 36, 6, 1 - seg(t, RZ.grab + .4, RZ.grab + .7)); }
  if (on('q1', t)) g += hookBig('RASSI', 'PAKAD LI!', t, LS('q1') + .4, LS('q1') + .7, HY());
  if (t > RZ.pull0 + .2 && t < RZ.snap) g += T(540, HY(40), 92, 'KHEENCHO!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.pull0 + .2, RZ.pull0 + .5) * (1 - seg(t, RZ.fray, RZ.fray + .3)) * (1 + .06 * Math.sin(t * 9)) }) + (t < RZ.fray ? T(540, HY(170), 58, 'KASHTI WAPAS AA RAHI HAI...', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, RZ.pull0 + 1.2, RZ.pull0 + 1.5) * (1 - seg(t, RZ.fray - .3, RZ.fray)) }) : '');
  if (t > RZ.snap - .05 && t < RZ.snap + 1.2) g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.5 * (1 - seg(t, RZ.snap, RZ.snap + .25))).toFixed(2)}"/><g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.snap, RZ.snap + .25)) * 1.1})">${burst(0, 0, 220, '#fff27a', 'KRAAAK!', 84, -5, 1 - seg(t, RZ.snap + .9, RZ.snap + 1.2))}</g>`;
  if (on('b3', t, .1, .3)) g += hookBig('RASSI', 'TOOT GAYI!', t, LS('b3') + .2, LS('b3') + .5, HY());
  if (t > LS('l1') - .3 && t < LE('l1') + .4) g += latifaInset(t, seg(t, LS('l1') - .3, LS('l1')) * (1 - seg(t, LE('l1') + .1, LE('l1') + .4)), WIDE ? 1320 : 830, WIDE ? VY0 + 360 : 700, 170);
  if (on('l1', t, .1, .3)) { g += hookBig('KASHTI', 'GIR RAHI HAI!', t, LS('l1') + .3, LS('l1') + .6, HY()); const p = proj(RD, cam, WX, WY); g += marker(p.x, p.y, 180 * p.s, t, C.red, ''); }
  if (SLOW) { const k = seg(t, RZ.fling, RZ.fling + .3) * (1 - seg(t, RZ.catch - .1, RZ.catch + .1)); g += `<rect width="1080" height="1920" fill="#0a2a4a" opacity="${(.2 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, HY(280), 74, 'SLOW-MO...', { fill: '#bfe8ff', shadow: '#000', op: k }); }
  { const sk = seg(t, RZ.over + .6, RZ.over + 1.8); if (sk > 0 && sk < 1) { const p = proj(RD, cam, WX + 200, WY + 280); g += splashFx(p.x, p.y, p.s, sk) + (sk < .7 ? `<g transform="translate(${clamp(p.x, 220, 860)},${clamp(p.y - 220, 300, 1300)}) scale(${back(clamp(sk * 4))})">${burst(0, 0, 130, '#bfe8ff', 'DHADAAM!', 50, 6, 1 - seg(sk, .5, .7))}</g>` : ''); } }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(800,${HY(80)}) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (t > RZ.lift0 + 1.6 && t < RZ.lift1) g += T(540, HY(40), 80, 'KASHTI BHI BACHA LI!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.lift0 + 1.6, RZ.lift0 + 1.9) * (1 - seg(t, RZ.lift1 - .3, RZ.lift1)) });
  if (on('q2', t, .1, .3)) g += hookBig('YE RAHI', 'KASHTI!', t, LS('q2') + .3, LS('q2') + .6, HY());
  if (on('m3', t, .1, .3)) g += hookBig('LIFE JACKET', 'ZAROORI!', t, LS('m3') + .6, LS('m3') + .9, HY());
  if (on('q3', t, .1, .3)) g += hookBig('BADON KE', 'SAATH RAHO!', t, LS('q3') + .4, LS('q3') + .7, HY());
  if (t > LE('b4')) g += confetti(t, 30);
  g = shake(g, Math.abs(t - RZ.snap) < .3 ? 1 : (Math.abs(t - RZ.over - 1.2) < .3 ? .6 : (Math.abs(t - RZ.grab) < .15 ? .4 : 0)), t);
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — back at the dari: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Baba: "Maine dekha… ek superhero paani ke upar udd raha tha!"
//   — "Achha? Mujhe to suusuu aayi thi!" — Sakina's tears for a boat ride: "Babaaa… mujhe bhi kashti mein baithna haiii…"
//   — BACKFIRE: "Bilkul nahi! Pehle life jacket, phir Baba ke saath!" (tears stop mid-air; she grabs a life jacket, grins + winks) ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), bb2 = on('bb2', t, .1, .2), q6 = on('q6', t), k2 = on('k2', t, .1, .2), bb3 = on('bb3', t, .1, .3);
  const cam = camKW(t, [[0, BC(60, 1.1, 540, 1420)], [LS('bb2') - .3, BC(320, 1.25, 520, 1440), .7], [LS('q6') - .3, BC(120, 1.25, 540, 1420), .6],
    [LS('k2') - .2, BC(230, 1.3, 540, 1440), .6], [LS('bb3') + 1.6, BC(220, 1.0, 540, 1400), .9]]);
  const S = river16(t, cam, { boat: kashti16(1100, WY + 60, 1, 0, t, { who: basim({ x: 10, y: 20, s: .9, t, move: 'wave', mt: t, yaw: -.2, expr: 'happy', key: 'basimJ' }) }) + rope(1100 - 226, WY + 30, 1100 - 420, WY + 230, 30, 9, '#f4a261') });
  let g = S.back;
  // Dada Abu sitting by the dari (background left)
  g += onBank(1, cam, -470, dadaK, { s: SKR, t, move: t > LS('bb3') + 1 ? 'clap' : 'idle', mt: t, yaw: .4, expr: t > LS('bb3') + 1 ? 'happy' : 'neutral' }, { w: 110 });
  // Mama
  g += mamaB(cam, -230, { t, look: a5 ? [14, -4] : (k2 || bb3 ? [16, 4] : [14, -2]), brow: a5 ? 1 : .6, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a5 ? -4 : 0 });
  // Qasim strolls in from the left
  const qIn = ease(seg(t, LS('a5') + .2, LS('kn') - .1)), qx = lerp(-800, 50, qIn);
  g += QB(cam, qx, { t, flip: qIn < 1 ? 1 : -1, look: kn ? [-12, -4] : (q6 ? [12, -4] : [-10, -2]), mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .4) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t) }, { w: 110 });
  // Baba
  g += onBank(1, cam, 560, baba, { s: SKR, t, move: bb2 ? (t < LS('bb2') + 2.2 ? 'point' : 'think') : (bb3 ? (t < LS('bb3') + 1.2 ? 'shout' : 'talk') : 'idle'), mt: t, yaw: -.5, expr: bb2 ? (t < LS('bb2') + 2.2 ? 'surprised' : 'thinking') : (bb3 ? 'determined' : 'neutral'), amp: amp('BABA'), up: bb2 ? 1 : 0 }, { w: 110 });
  // Sakina: tears for the boat ride → freeze → grabs a life jacket, wink
  const cryK = seg(t, LS('k2') - .1, LS('k2') + .3), freeze = t > LS('bb3') + .4, done = t > LS('bb3') + 2.2;
  g += onBank(1, cam, 300, sakina, { s: SKR, t, move: freeze ? (done ? 'thumbsUp' : 'shrug') : (cryK > .1 ? 'cry' : (q6 ? 'laugh' : 'idle')), mt: freeze ? t - LS('bb3') - .4 : t, yaw: done ? .1 : -.4, expr: freeze ? (done ? 'wink' : 'surprised') : (cryK > .1 ? 'cry' : 'smug'), amp: amp('SAKINA') }, { w: 100 });
  if (cryK > 0) g += cryFxB(cam, 300, freeze ? LS('bb3') + .4 : t, cryK * (freeze ? 1 - seg(t, LS('bb3') + 1.0, LS('bb3') + 1.6) : 1));
  if (done) { const p = feetB(cam, 300); g += lifeJacket(p.x + 90 * p.s, p.y - 260 * p.s, .55 * p.s, -8); }
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (bb2) g += hookBig('PAANI PAR', 'SUPERHERO?!', t, LS('bb2') + .6, LS('bb2') + .9, HY());
  if (t > LE('q6') - .2 && t < LS('k2')) g += T(540, HY(130), 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) * (1 - seg(t, LS('k2') - .3, LS('k2'))) });
  if (k2 && !freeze) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, LS('k2'), LS('k2') + .3))})">${burst(0, 0, 190, '#7fd0ff', 'BUAAAA!', 80, 6, 1)}</g>` + violin(150, HY(380), t, cryK);
  if (bb3) g += hookBig('PEHLE', 'LIFE JACKET!', t, LS('bb3') + .5, LS('bb3') + .8, HY());
  if (t > LS('bb3') + .4 && t < LS('bb3') + 2.2) g += T(540, HY(330), 64, 'RONA FAIL!', { fill: '#bfe8ff', shadow: '#2f7fd6', op: seg(t, LS('bb3') + .4, LS('bb3') + .7) * (1 - seg(t, LS('bb3') + 1.9, LS('bb3') + 2.2)) });
  if (done) g += T(540, HY(330), 60, 'SAFETY PEHLE!', { fill: '#ffd23f', shadow: '#000', op: seg(t, LS('bb3') + 2.2, LS('bb3') + 2.5) });
  return g + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": the Sunday haat, little Munni with a giant balloon bunch, her feet lifting off;
//   Basim: "Arre! Munni udd rahi hai!" (Ep 17 "Gubbare Wali Udaan") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 20 * t, y: -40 - 40 * t, z: 1.1 + .06 * t, px: 540, py: 900 };
  let g = skyL(t, cam, {}) + cityL(t, cam, { farKites: '' }) + veil(.25);
  // haat stalls (d = 1.6): striped awnings
  let st = '';
  for (let i = 0; i < 8; i++) { const x = -900 + i * 380, c = ['#e5463b', '#2f7fd6', '#22a35a', '#ffb703'][i % 4]; st += `<rect x="${x}" y="1040" width="320" height="300" fill="#f3e3c3" stroke="${C.ink}" stroke-width="5"/><path d="M${x - 20},1040 L${x + 340},1040 L${x + 310},960 L${x + 10},960Z" fill="${c}" stroke="${C.ink}" stroke-width="5"/>` + [0, 1, 2, 3].map(k => `<path d="M${x + 10 + k * 80},960 l-10,80 h40 l10,-80z" fill="#fff" opacity=".6"/>`).join('') + `<circle cx="${x + 80}" cy="1180" r="34" fill="${['#ff6b6b', '#ffd23f', '#9adcff'][i % 3]}" stroke="${C.ink}" stroke-width="4"/><circle cx="${x + 160}" cy="1190" r="30" fill="#f4a261" stroke="${C.ink}" stroke-width="4"/>`; }
  g += layer(1.6, cam, st + `<rect x="-1500" y="1330" width="4200" height="900" fill="#d9b98a"/>`);
  // Munni rising with the balloon bunch
  const rise = 40 + 230 * ease(seg(t, 0, D)), mx = 560 + 30 * Math.sin(t * 2), my = 1360 - rise;
  let bl = '';
  const cols = ['#e5463b', '#2f7fd6', '#22a35a', '#ffd23f', '#ff6fae', '#b04ad6', '#ff7a1a'];
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 40 + 90 * hs(i + 2), bx = mx + 60 + Math.cos(a) * r + 8 * Math.sin(t * 2 + i), by = my - 600 + Math.sin(a) * r * .8 + 6 * Math.cos(t * 2.4 + i);
    bl += `<path d="M${mx + 40},${my - 330} Q${(mx + 40 + bx) / 2 + 20},${(my - 330 + by) / 2} ${bx},${by + 64}" stroke="#555" stroke-width="2" fill="none"/>`;
    bl += `<ellipse cx="${bx}" cy="${by}" rx="52" ry="62" fill="${cols[i % 7]}" stroke="${C.ink}" stroke-width="4"/><ellipse cx="${bx - 16}" cy="${by - 22}" rx="12" ry="18" fill="#fff" opacity=".45"/>`; }
  g += layer(1, cam, bl + `<ellipse cx="${mx}" cy="1372" rx="${90 - rise * .2}" ry="16" fill="#000" opacity=".25"/>`);
  { const p = proj(1, cam, mx, my); g += munni({ x: p.x, y: p.y, s: 1.0 * p.s, t, move: 'scared', mt: t, yaw: 0, expr: 'scared', pose: p2 => { p2.armR.ab = 2.7; p2.armR.el = .1; p2.legL.sw = .4 * Math.sin(t * 9); p2.legR.sw = -.4 * Math.sin(t * 9); } }); }
  { const q = proj(1, cam, 270, 1400); g += basim({ x: q.x, y: q.y, s: SKR * q.s, t, move: on('x2', t) ? 'shout' : 'point', mt: t, yaw: .6, expr: 'scared', amp: amp('BASIM'), up: 1 }); }
  g += `<rect width="1080" height="1920" fill="#000" opacity=".15"/>` + vig(.9);
  g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, HY(300), 64, 'GUBBARE WALI UDAAN!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(860,${HY(520)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, .15, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect width="1080" height="1920" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving with Basim in his life jacket ============
const NV = 4.18;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'PAANI KE PAAS', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 92, 80, 'BADON KE SAATH!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'aur life jacket pehno', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
const miniBoat = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260,40 q130,-30 260,0 t260,0" stroke="#7fc8f0" stroke-width="10" fill="none"/>` + kashti16(0, 0, 1, 0, t, { who: '', wake: 0 }) + `</g>`;
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, miniBoat(560, 1330, .7, t) + shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(780, 1250, 120, .7) + basimJ({ x: 780, y: 1250, s: 1.05, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }), { f: '' });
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
  g += miniBoat(520, 1050, .55, t) + shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(720, 1000, 110, .7) + basimJ({ x: 720, y: 1000, s: .9, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' });
  const lk = LS('n3') + NV;
  g += lessonCard(t, 960, 130, .9);
  if (t > lk) g += `<g transform="translate(470,140) scale(${back(seg(t, lk, lk + .3))}) rotate(-3)">${T(0, 0, 76, 'LIKE aur SUBSCRIBE', { shadow: '#000' })}${T(0, 86, 70, 'KARO!', { fill: C.gold, shadow: C.red })}</g>`;
  const bk = back(seg(t, lk - .2, lk + .3));
  g += `<g opacity="${clamp(bk).toFixed(2)}"><rect x="1010" y="230" width="800" height="450" rx="26" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/><circle cx="1410" cy="870" r="140" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/></g>`;
  let sp = ''; for (let i = 0; i < 7; i++) { const x = ((i * 257 + t * 60) % 2100) - 90, y = 120 + (i * 151) % 850; sp += `<path d="M${x},${y - 30} L${x + 8},${y} L${x},${y + 30} L${x - 8},${y}Z M${x - 30},${y} L${x},${y - 8} L${x + 30},${y} L${x},${y + 8}Z" fill="${C.gold}" opacity=".7"/>`; }
  return g + sp;
}
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 16 — NEW SET + PROPS', { fill: C.ink, sw: 0 });
  g += kashti16(540, 420, 1, 0, 0, { who: basimInBoat(0) }) + lab(540, 560, 'kashti (Basim andar)');
  g += lifeJacket(250, 760, 1.2) + lab(250, 900, 'life jacket') + khoonta(540, 860, 1.4) + lab(540, 900, 'khoonta') + warnBoard(830, 900, .9, 0);
  g += basimJ({ x: 300, y: 1450, s: 1.1, t: 0, move: 'idle', mt: 0, expr: 'happy' }) + lab(300, 1500, 'Basim (life jacket)');
  g += munni({ x: 760, y: 1450, s: 1.2, t: 0, move: 'idle', mt: 0, expr: 'happy' }) + lab(760, 1500, 'Munni (Ep 17)');
  return g;
}
