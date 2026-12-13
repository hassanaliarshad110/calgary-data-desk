// ======================= EPISODE 19 — "Bakri Le Gayi Copy" (scenes) =======================
// Morning in the dhalaan gali. Chameli the bakri runs off with Qasim's homework copy, leaps onto the matka-wala's thela at the top of the slope,
// the stone wedge pops out and the thela rolls down towards the gali kids at the chowk.
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const footY = (cam, x, dy = 0) => proj(1, cam, x, G(x) + 40 + dy);
function cryFx(cam, x, t, k, dy = 0, s = 1) {
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, G(x) + 40 + dy - 395 * SKR * 1.18 * s), fl = footY(cam, x, dy);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
const S0 = id => TL.scenes.find(s => s.id === id).start;

// ---- world timing (absolute seconds) ----
const GJ0 = 6.55, GJ1 = 7.35;              // the goat's leap onto the thela
const WEDGE = 10.3, ROLL0 = 10.5;            // the stone wedge pops out, the thela starts to roll
const THX0 = 950;                          // where the thela is parked
const gx = abs => -560 + 220 * abs;        // the goat running down the lane (before the leap)
const thRoll = abs => { const u = Math.max(0, abs - ROLL0); return THX0 + 6 * u + .5 * u * u; };
const RZ = { arrive: 1.4, land: 3.9, hit: 4.6, stop: 6.4, wob: 9.4, hop: 11.6, launch: 11.9, slow: 12.3, c0: 14.9, cdt: .42, lift: 24.2, restack: 25.0, restack1: 27.4, goatK: 28.0, grass: 31.0, gillIn: 33.4, tie: 36.4, wedgeIn: 38.55, off: 43.2 };
const R0 = () => S0('rescue');
const THSTOP = () => thRoll(R0() + RZ.hit) + 40;   // final resting x of the thela
function thX(abs) {   // thela x over the whole episode
  const r = R0();
  if (abs < r + RZ.hit) return thRoll(abs);
  const a = thRoll(r + RZ.hit), k = eout(seg(abs, r + RZ.hit, r + RZ.stop));
  return a + 40 * k;
}
// thela svg on the lane with the goat on top (before the hop)
function goatOnTop(t, o = {}) {
  return `<g transform="translate(${GOATTOP[0]},${GOATTOP[1]})">` + bakri(Object.assign({ x: 0, y: 0, s: .85 / THS * .62 * 1.4, t, pose: 'stand', copy: 1, chew: 1, mood: 'proud', blink: blink(t, 2.3) }, o)) + '</g>';
}
// cut-away inset of the rolling thela and the kids (screen cx, cy, r)
function thelaInset(t, k, cx, cy, r, label = 'THELA BACHCHON KI TARAF!', id = 'insT') {
  if (k <= 0) return '';
  const x = thX(ABS), ic = camF(x + 330, .36, cy + 90, cx);
  const S = dhalaan(t, ic, { motes: false, dogZ: false });
  const sub = S.back + kidsCrowd(ic, t, 'play') + thelaM(ic, x, { t, goat: goatOnTop(t), wob: .4 }) + (x > THX0 + 5 ? (() => { const p = proj(1, ic, x - 200, G(x)); return speed(p.x, p.y - 80, -1, .7, 4); })() : '');
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 1 COLD OPEN (0 s) — Chameli the bakri already galloping down the dhalaan with the blue HOMEWORK copy in her mouth, pages flying;
//   Qasim chasing: "Meri copy! Bakri le gayi!" — Sakina behind him: "Arre! Usmein to tera homework hai!" — the goat: "MEHHH!" ============
function E_cold(t) {
  const D = sdur('cold'), q0 = on('q0', t, .1, .2), k0 = on('k0', t, .1, .2), g1 = on('g1', t, .05, .1);
  const bx = gx(ABS), qx = bx - 420 + 40 * Math.sin(t * 2), sx = qx - 280;
  const cam = camK(t, [[0, [bx - 110, 1.2, 1300, 580]], [.8, [bx - 170, 1.1, 1300, 580], 1.6], [LS('k0') - .3, [bx - 380, 1.0, 1310, 560], 1.0], [LS('g1') - .3, [bx - 120, 1.2, 1300, 540], .6]]);
  const S = dhalaan(t, cam, { motes: true });
  let g = S.back + thelaM(cam, THX0, { t, wedge: 1 });
  // Dharmender at the thela (far right), arranging matkas
  g += onLane(1, cam, THX0 + 330, dharmK, { s: SKR, t, move: 'idle', mt: t, yaw: -.5, expr: 'neutral' }, { w: 100 });
  // the goat
  const gp = footY(cam, bx);
  g += bakriAt(cam, bx, { t, pose: 'run', copy: 1, mood: g1 ? 'happy' : '', bleat: g1 ? amp('') : 0, blink: blink(t, 2.2) });
  g += pageTrail(gp.x - 60 * gp.s, gp.y - 160 * gp.s, gp.s, t, -1, 6, 1);
  g += dust(gp.x - 120 * gp.s, gp.y, .6 + .4 * Math.sin(t * 9), 5, 50 * gp.s);
  // Qasim running after it (arms out), Sakina behind
  const dd = walkK(t, 30);
  g += Q(cam, qx, { t, look: [14, -4], mouth: q0 ? 'shout' : 'o', amp: amp('QASIM'), brow: 1, legL: dd, legR: -dd, armL: 150 + 10 * Math.sin(t * 15), armR: 120 - 10 * Math.sin(t * 15), tilt: 8, blink: 0 }, { w: 110 }, -14 * Math.abs(Math.sin(t * 15)));
  g += onLane(1, cam, sx, sakina, { s: SKR, t, move: k0 ? 'shout' : 'run', mt: t, yaw: k0 ? .5 : Math.PI / 2 * .8, expr: k0 ? 'shout' : 'surprised', amp: amp('SAKINA'), speed: 1.2 }, { w: 100 });
  g += S.front;
  { const p = proj(1, cam, bx + 60, G(bx) - 240); g += marker(p.x, p.y, 170 * p.s, t, C.red, ''); }
  g += hook0('BAKRI LE', 'GAYI COPY!', t, 2.4);
  if (t < .25) g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.22 * (1 - t / .25)).toFixed(2)}"/>`;
  if (k0) g += hookBig('HOMEWORK', 'GAYA!', t, LS('k0') + .4, LS('k0') + .7, HY());
  if (g1) { const p = proj(1, cam, bx + 140, G(bx) - 300); g += `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y, 420, 1200)}) scale(${back(seg(t, LS('g1'), LS('g1') + .25))})">${burst(0, 0, 120, '#fff', 'MEHHH!', 50, 6, 1)}</g>`; }
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : .08, t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — Qasim (puffing): "Kal Zahra Miss ko homework dikhana hai!" — the goat LEAPS onto the matka pyramid —
//   Dharmender: "Arre! Bakri matkon ke thele par chadh gayi!" — TAK! the stone wedge pops, the thela creeps down the slope —
//   Mama at the blue door: "Haaye! Thela neeche bachchon ki taraf ludhak raha hai!" — at the chowk Basim: "Thela neeche aa raha hai! Bhaago!"
//   — Baba runs out: "Main thela pakadta hoon!" … and slips on a flying page (DHADAM) ============
function E_why(t) {
  const D = sdur('why'), q1 = on('q1', t, .1, .2), d1 = on('d1', t, .1, .2), a1 = on('a1', t, .1, .2), b1 = on('b1', t, .1, .2), bb1 = on('bb1', t, .1, .3);
  const c2 = LS('d1') - .3, c3 = LS('a1') - .25, c4 = LS('b1') - .25, c5 = LS('bb1') - .3;
  const tx = thX(ABS), gj = seg(ABS, GJ0, GJ1), onTop = ABS >= GJ1;
  let cam;
  if (t < c2) cam = camK(t, [[0, [gx(GJ0) - 360, 1.05, 1290, 560]], [1.0, [THX0 - 80, .92, 1300, 540], 1.2]]);
  else if (t < c3) cam = camK(t, [[c2, [tx + 40, .86, 1330, 540]], [c2 + .1, [tx + 120, .8, 1330, 540], 3.0]]);
  else if (t < c4) cam = camK(t, [[c3, [470, 1.05, 1320, 500]], [c3 + .1, [520, .95, 1320, 500], 3.0]]);
  else if (t < c5) cam = camK(t, [[c4, [2480, .82, 1300, 600]], [c4 + .1, [2380, .76, 1300, 640], 2.4]]);
  else cam = camK(t, [[c5, [620, 1.0, 1320, 520]], [c5 + .1, [760, 1.05, 1320, 520], 2.2]]);
  const S = dhalaan(t, cam, { motes: true });
  let g = S.back;
  // Mama at the blue door (her house, top of the lane), Sakina + Qasim puffing in the lane
  g += mamaL(cam, HOMEX + 20, { t, look: a1 ? [14, -2] : [10, 0], brow: a1 ? 1 : .5, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a1 ? 5 * Math.sin(t * 4) : 0 });
  // Baba: out of the door after a1, runs down at bb1, slips at bbSlip
  const bbRun = seg(t, LS('bb1') - .6, LS('bb1') + 1.4), slip = LE('bb1') + .3, bbx = lerp(HOMEX + 160, 790, ease(bbRun));
  if (t > c3 + .4) {
    if (t < slip) g += onLane(1, cam, bbx, baba, { s: SKR, t, move: bbRun > 0 && bbRun < 1 ? 'run' : (bb1 ? 'shout' : 'scared'), mt: t, yaw: bbRun > 0 ? Math.PI / 2 * .8 : .5, expr: bb1 ? 'determined' : 'scared', amp: amp('BABA'), speed: 1.2 }, { w: 110 });
    else g += onLane(1, cam, 790, baba, { s: SKR, t, move: 'fall', mt: t - slip, yaw: .4, expr: 'surprised' }, { w: 130 });
  }
  const qx = lerp(gx(5.1) - 420, 700, ease(seg(t, 0, 1.6)));
  g += Q(cam, qx, { t, look: q1 ? [-6, -4] : [14, -6], mouth: q1 ? 'talk' : 'o', amp: amp('QASIM'), brow: .9, legL: t < 1.6 ? walkK(t, 26) : 0, legR: t < 1.6 ? -walkK(t, 26) : 0, armL: q1 ? 40 + 20 * Math.sin(t * 6) : 20, armR: 20, tilt: q1 ? -6 : 0, blink: blink(t) });
  g += onLane(1, cam, qx - 230, sakina, { s: SKR, t, move: a1 ? 'scared' : 'point', mt: t, yaw: .5, expr: 'scared' }, { w: 100 });
  // Dharmender at the thela: shouts d1, then chases it a little and gives up
  const dch = seg(t, LE('d1'), LE('d1') + 2.5), dhx = THX0 + 330 + 260 * ease(dch);
  g += onLane(1, cam, dhx, dharmK, { s: SKR, t, move: d1 ? 'shout' : (dch > 0 && dch < 1 ? 'run' : (t > LE('d1') + 2.5 ? 'holdHead' : 'scared')), mt: t, yaw: dch > 0 && dch < 1 ? Math.PI / 2 * .8 : -.5, expr: 'scared', amp: amp('DHARMENDER'), speed: 1.1 }, { w: 100 });
  // the thela (+ the goat on top after the leap)
  g += thelaM(cam, tx, { t, goat: onTop ? goatOnTop(t, { bleat: 0 }) : '', wob: onTop ? .5 : 0, wedge: ABS < WEDGE ? 1 : 0 });
  if (ABS >= WEDGE && ABS < WEDGE + 1.2) { const k = seg(ABS, WEDGE, WEDGE + 1.2), p = proj(1, cam, THX0 + 130 + 240 * k, G(THX0 + 130) + 30 - 260 * Math.sin(k * Math.PI) * .6); g += `<path transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${k * 500}) scale(${p.s * .62})" d="M-35,20 l70,0 l-10,-40 z" fill="#9a9488" stroke="${C.ink}" stroke-width="5"/>` + (k < .5 ? burst(p.x, p.y - 60, 70, '#fff', 'TAK!', 34, 6, 1 - k * 2) : ''); }
  // the leap (goat in the air)
  if (!onTop) {
    const x0 = gx(GJ0 - .0), lx = gj > 0 ? lerp(Math.min(gx(ABS), x0), THX0, gj) : gx(ABS);
    const top = slotPt(cam, THX0, 9), base = footY(cam, lx);
    if (gj > 0) { const sy = lerp(base.y, top.y - 122 * top.s, ease(gj)) - 220 * Math.sin(gj * Math.PI) * base.s; g += bakri({ x: lerp(base.x, top.x, gj), y: sy, s: .95 * base.s, t, pose: 'jump', copy: 1, mood: 'happy', rot: -20 * Math.sin(gj * Math.PI) }); }
    else { g += bakriAt(cam, lx, { t, pose: 'run', copy: 1 }); const p = footY(cam, lx); g += pageTrail(p.x - 60 * p.s, p.y - 160 * p.s, p.s, t, -1, 5, 1); }
  }
  // the kids at the chowk (playing gilli-danda, then scared) + Basim shouting up the lane
  const kmode = t > LS('b1') + .6 ? 'scared' : 'play';
  g += kidsCrowd(cam, t, kmode);
  { const p = footY(cam, 2700); g += gilli(p.x, p.y + 4, .7 * p.s, -8); }
  g += onLane(1, cam, 2420, basim, { s: SKR, t, move: b1 ? 'shout' : (t > LE('b1') ? 'scared' : 'idle'), mt: t, yaw: -.5, expr: b1 ? 'shout' : (t > LS('b1') ? 'scared' : 'happy'), amp: amp('BASIM') }, { w: 90 });
  // flying pages drifting down the lane (Baba slips on one)
  for (let i = 0; i < 5; i++) { const px = 520 + i * 160 + 40 * Math.sin(t + i), py = G(px) - 120 - 260 * (.5 + .5 * Math.sin(t * .9 + i * 1.3)); const p = proj(1, cam, px, py); g += flyPage(p.x, p.y, .55 * p.s, t, i + 3); }
  g += S.front;
  // FX + text
  if (gj > 0 && gj < 1) g += hook2('UCHHAAL!', t, LS('q1') + 1.4, HY(40), 96, '#fff');
  if (d1) g += hookBig('BAKRI', 'THELE PAR!', t, LS('d1') + .4, LS('d1') + .7, HY());
  if (a1) g += hookBig('THELA', 'LUDHAK RAHA!', t, LS('a1') + .5, LS('a1') + .8, HY());
  if (b1) g += hookBig('BHAAGO!', 'THELA AAYA!', t, LS('b1') + .4, LS('b1') + .7, HY());
  if (t > slip && t < slip + 1.3) { const p = footY(cam, 790); g += `<g transform="translate(${clamp(p.x, 220, 860)},${clamp(p.y - 260, 380, 1300)}) scale(${back(seg(t, slip, slip + .25))})">${burst(0, 0, 130, '#fff27a', 'DHADAM!', 50, -6, 1 - seg(t, slip + 1.0, slip + 1.3))}</g>`; }
  if (t > c3 && t < c4) g += thelaInset(t, seg(t, c3 + .4, c3 + .8), WIDE ? 1320 : 830, WIDE ? VY0 + 360 : 640, 160);
  if (t > slip + .8) g += thelaInset(t, seg(t, slip + .8, slip + 1.1), WIDE ? 1320 : 830, WIDE ? VY0 + 360 : 640, 160, 'THELA AUR TEZ!', 'insT2');
  g = shake(g, Math.abs(t - slip - .15) < .2 ? .7 : (Math.abs(ABS - WEDGE) < .15 ? .4 : 0), t);
  return g + capFor('why', t);
}

// ============ 3 GAG — at the blue door: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (11 BAAR) → Mama grabs his hand:
//   "Abhi?! Haath pakdo, bahar bilkul nahi jaana!" → Sakina's crying act: "Mamaaa… mujhe bakri se dar lag raha haiii… godi mein uthaooo…"
//   → "Achha achha, ro mat! Aao, godi mein aao!" (Mama lets go of Qasim's hand to hug her) → wink: "Jaa jaldi!" → Qasim zips in through the door ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k1 = on('k1', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k1'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), hug = seg(t, a4s + .2, a4s + .8), grin = t > a4s + 1.2;
  const hold = t > LS('a2') + .3 && t < a4s + .3;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const MX = HOMEX - 40, QX = HOMEX + 150, SX = HOMEX + 330;
  let cam = camF(QX, 1.2, 1350, 540);
  cam = lerpCam(cam, camF(QX - 60, 1.45, 1380, 540), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camF(SX - 40, 1.42, 1380, 540), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, camF(QX - 20, 1.1, 1350, 540), ease(seg(t, a4s + .3, a4s + 1.3)));
  const S = dhalaan(t, cam, { motes: true });
  let g = S.back;
  // Mama: holds Qasim's hand, then moves to Sakina for the hug
  const mx = lerp(MX, SX + 130, ease(hug));
  g += mamaL(cam, mx, { t, look: pf || a2 ? [14, 2] : (cryK > .2 ? [16, 6] : [14, -4]), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (hug > 0 ? 8 : 0), blink: blink(t, 2.7) });
  // Sakina: crying act → hugged (lifted a little) → wink
  const lift = 60 * ease(seg(t, a4s + .4, a4s + .9)) * (1 - ease(seg(t, LE('jj') + .2, D)));
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? .1 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 }, -lift);
  g += cryFx(cam, SX, t, cryK);
  if (hug > .5 && !grin) { const p = footY(cam, SX - 50); g += heart(p.x, p.y - 520 * p.s - 40 * Math.sin(t * 3), .6); }
  // Qasim (wobbling legs, hand held) → zips into the blue door
  const dd = Math.sin(t * 16);
  let qx = QX, qdy = 0;
  if (zip > 0) { const z = eout(zip); qx = lerp(QX, HOMEX, z); qdy = -90 * z; }
  if (zip < .95) g += `<g opacity="${(1 - seg(zip, .75, .95)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [10, -6] : (hold ? [-12, -4] : [12, -2]), mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : (hold ? 70 : 6), armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }, qdy) + '</g>';
  if (zip > 0 && zip < .9) { const p = footY(cam, qx, qdy); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5); }
  g += S.front;
  g += tally(11, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('HAATH', 'PAKDA!', t, LS('a2') + .3, LS('a2') + .6, HY());
  if (k1) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('MAMA', 'PIGHAL GAYI!', t, a4s + .3, a4s + .6, HY());
  if (zip > .8) { const p = proj(1.3, cam, HOMEX, HB(HOMEX) - 120); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += thelaInset(t, seg(t, .3, .7) * (1 - seg(t, k1s - .4, k1s)) + seg(t, a4s + .9, a4s + 1.3), WIDE ? 1320 : 840, WIDE ? VY0 + 340 : 640, 160, 'THELA AUR NEECHE!', 'insTg');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! (inset: the thela near the kids) ============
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
  if (t > 1.4 && open === 0) g += thelaInset(t, seg(t, 1.4, 1.7), WIDE ? 1320 : 830, WIDE ? VY0 + 560 : 1000, 170, 'BACHCHE KHATRE MEIN!', 'insTp');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  0–1.4 Susuman streaks down the lane · b2 "Thela ruk nahi raha! Bachaooo!" · 3.9 he lands in front of the thela · 4.6 BHAAM! he stops it (skid, dust)
//  · "Ruk ja, thele! Bas!" · the goat stomps on the pyramid, "MEHHH!" · 11.6 she hops off — the kick LAUNCHES all 10 matkas over the kids (ESCALATION)
//  · Dharmender: "Matke gir rahe hain! Bachchon ke upar!" · SLOW-MO: he catches them one by one into a wobbling tower · "Pakad liya!" ·
//  "Ek, do, teen… saare matke pakad liye!" · restacks them on the thela · offers the goat grass: "Lo bakri rani, ghaas khao… copy nahi!" —
//  she takes the grass AND keeps the copy ("MEHHH!") · Officer Gill: "Bakri ko rassi se baandho, aur thele ke pahiye ke neeche patthar lagao!"
//  (ties her; Dharmender kicks a stone under the wheel) · "Janwaron ko pyaar se sambhalo, dost!" · "Shukriya, superhero!" · 43.2 off
const SF = .5;
const CT = i => RZ.c0 + RZ.cdt * i;                       // catch time of matka i (local)
const LAND = i => [2440 + 58 * i, 0];                      // where matka i would land (lane x; y on the ground)
function matkaWorld(i, t) {   // world (lane plane) position of flying matka i at local time t (before its catch)
  const xs = THSTOP(), a = slopeAng(xs) * Math.PI / 180, s = THS, [mx, my] = MSLOT[i];
  const Lx = xs + s * (mx * Math.cos(a) - my * Math.sin(a)), Ly = G(xs) + 30 + s * (mx * Math.sin(a) + my * Math.cos(a));
  const tx = LAND(i)[0], ty = G(tx) + 30, u = t < RZ.slow ? .45 * eout(seg(t, RZ.launch, RZ.slow)) : .45 + .35 * seg(t, RZ.slow, CT(i)) + .2 * seg(t, CT(i), CT(i) + .6);
  return { x: lerp(Lx, tx, u), y: lerp(Ly, ty, u) - (520 + 40 * (i % 4)) * Math.sin(Math.PI * u), r: 260 * u * (i % 2 ? 1 : -1), u };
}
const GOATX = () => THSTOP() - 800;
function E_rescue(t) {
  const D = sdur('rescue'), ABSr = R0() + t;
  const SLOW = t > RZ.slow && t < CT(9) + .2;
  const xs = THSTOP(), tx = thX(ABSr), SX0 = xs + 320;
  const cam = camK(t, [[0, [tx + 200, .78, 1330, 540]], [RZ.land - .6, [SX0 - 80, 1.0, 1340, 600], .8], [RZ.stop + .4, [xs + 60, .9, 1360, 520], 1.2],
    [RZ.launch - .2, [xs + 480, .8, 1420, 520], .5], [RZ.slow + .5, [xs + 620, .88, 1420, 540], 2.0], [CT(9) + .4, [xs + 620, .86, 1400, 540], 1.0],
    [RZ.restack, [xs + 100, .9, 1380, 540], 1.2], [RZ.goatK - .3, [GOATX() - 120, 1.12, 1380, 540], 1.0], [LS('og') - .2, [GOATX() + 80, .95, 1370, 540], 1.0],
    [LS('q3') - .3, [GOATX() - 80, 1.08, 1380, 540], .8], [LS('b4') - .3, [GOATX() + 120, .98, 1370, 540], .8], [RZ.off, [GOATX() + 60, .92, 1360, 540], 1.2]]);
  const S = dhalaan(t, cam, { motes: false });
  let g = S.back;
  // ---- which matkas are on the thela
  const nCaught = [...Array(10)].filter((_, i) => t >= CT(i)).length;
  const restackN = Math.floor(10 * seg(t, RZ.restack, RZ.restack1));
  const hide = t < RZ.launch ? [] : [...Array(10)].map((_, i) => i).filter(i => i >= restackN);
  // ---- the goat
  const hopK = seg(t, RZ.hop, RZ.hop + .8), onTop = t < RZ.hop;
  const gtx = GOATX() + (t > RZ.goatK ? 0 : 0);
  const goatMood = t > RZ.grass ? 'happy' : (t > RZ.hop ? '' : 'proud');
  // ---- bank (lane) people: kids + Basim at the chowk, Dharmender up the slope, Officer Gill later
  const kmode = t < RZ.hit ? 'scared' : (t < RZ.launch ? (t > RZ.stop + 1.6 ? 'cheer' : 'scared') : (t < CT(9) + .5 ? 'scared' : (t > LS('b4') - .2 ? 'cheer' : 'cheer')));
  g += kidsCrowd(cam, t, kmode);
  const bsx = lerp(2440, GOATX() + 470, ease(seg(t, LS('og') + 1.0, LS('q3') + 1.0))); g += onLane(1, cam, bsx, basim, { s: SKR, t, move: t > LS('og') + 1.0 && t < LS('q3') + 1.0 ? 'run' : on('b2', t) ? 'shout' : (on('b4', t) ? 'talk' : (kmode === 'cheer' ? 'celebrate' : 'scared')), mt: t, yaw: -.4, expr: kmode === 'cheer' ? 'happy' : (on('b2', t) ? 'shout' : 'scared'), amp: amp('BASIM') }, { w: 90 });
  const dhIn = seg(t, 9.0, 12.0), dhx = lerp(xs - 1700, xs - 1350, ease(dhIn));
  const dWedge = seg(t, RZ.wedgeIn - 1.2, RZ.wedgeIn), dhx2 = t > RZ.wedgeIn - 1.2 ? lerp(dhx, xs + 120, ease(dWedge)) : dhx;
  g += onLane(1, cam, dhx2, dharmK, { s: SKR, t, move: on('d2', t) ? 'shout' : ((dhIn > 0 && dhIn < 1) || (dWedge > 0 && dWedge < 1) ? 'run' : (t > RZ.wedgeIn ? 'kick' : (t > CT(9) + .5 ? 'clap' : 'scared'))), mt: t, yaw: Math.PI / 2 * .6, expr: on('d2', t) ? 'shout' : (t > CT(9) + .5 ? 'happy' : 'scared'), amp: amp('DHARMENDER'), speed: 1.1 }, { w: 100 });
  // Officer Gill walks up from the chowk with a rope
  const gIn = ease(seg(t, RZ.gillIn, RZ.gillIn + 1.6)), gix = lerp(xs + 1500, gtx + 300, gIn);
  if (t > RZ.gillIn - .1) g += onLane(1, cam, gix, officer, { s: SKR, t, move: gIn < 1 ? 'walk' : (on('og', t) ? 'talk' : 'thumbsUp'), mt: t, yaw: gIn < 1 ? -Math.PI / 2 * .7 : -.4, expr: on('og', t) ? 'determined' : 'happy', amp: amp('OFFICER GILL') }, { w: 100 });
  // ---- the thela (+ goat on top before the hop)
  const wob = t < RZ.hit ? .3 : (t < RZ.hop ? .3 + .7 * seg(t, RZ.wob, RZ.hop) : 0);
  g += thelaM(cam, tx, { t, hide, wob, goat: onTop ? goatOnTop(t, { bleat: on('g2', t, .05, .1) ? amp('') : 0, mood: 'proud' }) : '', wedge: t > RZ.wedgeIn ? 1 : 0, roll: tx / 43 });
  // goat hop off the pyramid → on the ground, chewing the copy
  if (!onTop) {
    const top = slotPt(cam, xs, 9), base = footY(cam, gtx);
    if (hopK < 1) { const hx = lerp(top.x, base.x, hopK), hy = lerp(top.y - 122 * top.s, base.y, hopK) - 260 * Math.sin(hopK * Math.PI) * base.s; g += bakri({ x: hx, y: hy, s: .95 * base.s, t, flip: -1, pose: 'jump', copy: 1, mood: 'happy', rot: 15 * Math.sin(hopK * Math.PI) }); }
    else g += bakriAt(cam, gtx, { t, flip: -1, pose: t > RZ.grass ? 'stand' : 'stand', copy: 1, chew: 1, mood: goatMood, bleat: on('g3', t, .05, .1) ? amp('') : 0, blink: blink(t, 2.4), tied: t > RZ.tie });
  }
  // the grass bunch Susuman offers (q8) → in the goat's mouth
  if (t > RZ.goatK + .4 && t < RZ.grass + .3) { const p = proj(1, cam, gtx - 250 + 60 * seg(t, RZ.grass - .6, RZ.grass), G(gtx) - 170); g += chaara(p.x, p.y, .7 * p.s, 20); }
  if (t > RZ.grass + .3) { const p = proj(1, cam, gtx - 200, G(gtx) - 150); g += chaara(p.x, p.y, .38 * p.s, -60); }
  // Gill's rope (tied)
  if (t > RZ.tie) { const a = proj(1, cam, gtx - 100, G(gtx) - 120), b = proj(1, cam, gix - 30, G(gix) - 160); g += rope(a.x, a.y, b.x, b.y, 40, 6, '#c8a46a'); }
  // ---- flying matkas (world), slow-mo
  for (let i = 0; i < 10; i++) {
    if (t < RZ.launch || t >= CT(i)) continue;
    const m = matkaWorld(i, t), p = proj(1, cam, m.x, m.y);
    g += matkaSvg(p.x, p.y, THS * p.s, m.r, i);
    if (m.u > .3) { const tg = footY(cam, LAND(i)[0]); g += `<ellipse cx="${tg.x.toFixed(1)}" cy="${(tg.y + 6).toFixed(1)}" rx="${(40 * tg.s * m.u).toFixed(1)}" ry="${(10 * tg.s * m.u).toFixed(1)}" fill="#000" opacity="${(.3 * m.u).toFixed(2)}"/>`; }
  }
  // ---- Susuman position (screen)
  let sx = 0, sy = 0, sflip = 1, arms = [150, 150], rot = 0, tower = 0;
  const pT = footY(cam, SX0), pTh = footY(cam, tx);
  const catchPt = i => { const m = matkaWorld(i, CT(i)), p = proj(1, cam, m.x, m.y); return { x: p.x + 40 * p.s, y: p.y + 330 * SF }; };
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); sx = lerp(-200, pTh.x - 200, k); sy = lerp(200, pTh.y - 520, k); rot = lerp(30, 10, k); }
  else if (t < RZ.land) { const k = ease(seg(t, RZ.arrive, RZ.land)); sx = lerp(pTh.x - 200, pT.x, k); sy = lerp(pTh.y - 520, pT.y - 8, k) - 120 * Math.sin(k * Math.PI); rot = lerp(10, 0, k); }
  else if (t < RZ.launch) { const push = t > RZ.hit ? 6 * Math.sin(t * 30) * (1 - seg(t, RZ.hit, RZ.stop)) : 0; const p = footY(cam, SX0 + 40 * eout(seg(t, RZ.hit, RZ.stop))); sx = p.x + push; sy = p.y; sflip = -1; arms = t > RZ.hit - .3 ? [100, 100] : [40, 160]; }
  else if (t < CT(9)) {
    const i = Math.min(9, [...Array(10)].findIndex((_, j) => t < CT(j)));
    const from = i === 0 ? (() => { const p = footY(cam, SX0 + 40); return { x: p.x, y: p.y }; })() : catchPt(i - 1);
    const t0 = i === 0 ? RZ.launch + .3 : CT(i - 1), k = ease(seg(t, t0, CT(i))), to = catchPt(i);
    sx = lerp(from.x, to.x, k); sy = lerp(from.y, to.y, k) - 60 * Math.sin(k * Math.PI); sflip = to.x > from.x ? 1 : -1; arms = [175, 60]; tower = nCaught; rot = 8 * sflip;
  } else if (t < RZ.lift) { const c = catchPt(9), p = footY(cam, xs + 650); const k = ease(seg(t, CT(9) + .2, CT(9) + 1.2)); sx = lerp(c.x, p.x, k); sy = lerp(c.y, p.y, k) + 4 * Math.sin(t * 3); arms = [175, 40 + 20 * Math.sin(t * 4)]; tower = 10; sflip = -1; }
  else if (t < RZ.restack1 + .3) { const p0 = footY(cam, xs + 650), p1 = footY(cam, xs + 300); const k = ease(seg(t, RZ.lift, RZ.restack)); sx = lerp(p0.x, p1.x, k); sy = lerp(p0.y, p1.y - 160, k); arms = [175, 60]; tower = 10 - restackN; sflip = -1; }
  else if (t < RZ.off) { const k = ease(seg(t, RZ.restack1 + .3, RZ.goatK + .4)), p0 = footY(cam, xs + 300), p1 = footY(cam, gtx - 330); sx = lerp(p0.x, p1.x, k); sy = lerp(p0.y - 160, p1.y, k); sflip = 1; arms = t < RZ.grass + .3 ? [40, 110] : (on('q3', t) ? [40, 150 + 18 * Math.sin(t * 8)] : [40, 40]); }
  else { const k = ease(seg(t, RZ.off, D)), p = footY(cam, gtx - 330); sx = p.x + 400 * k; sy = p.y - 1600 * k; rot = 20 * k; }
  // the matka tower on his raised left hand
  if (tower > 0) {
    const h = susHand(sx, sy, SF, arms[0], -1, sflip); let tw = '';
    for (let j = 0; j < tower; j++) { const w = (j * j) * .35 * Math.sin(t * 5 + j * .4) * (t > CT(9) ? 1 : .5); tw += matkaSvg(h[0] + w, h[1] - 10 - j * 70 * (SF / .5) * .62, THS * .82, w * .4, j); }
    g += tw;
  }
  g += S.front;
  // ---- Susuman
  g += susuFly(sx, sy, SF, t, { flip: sflip, rot, armL: arms[0], armR: arms[1], mouth: on('q2', t) || on('q4', t) || on('q5', t) || on('q8', t) || on('q3', t) ? 'talk' : 'grin', amp: amp('QASIM'), wink: t > RZ.off - .5 && t < RZ.off ? 1 : 0, legL: t > RZ.land && t < RZ.launch ? -30 : -22, legR: t > RZ.land && t < RZ.launch ? 30 : 12 });
  if (t < RZ.arrive) g += `<path d="M${sx - 300},${sy - 260} L${sx},${sy - 120}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
  // ---- FX + text
  if (t < RZ.arrive - .1 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, HY(60), 92, '#fff');
  if (on('b2', t)) g += hookBig('RUK NAHI', 'RAHA!', t, LS('b2') + .3, LS('b2') + .6, HY());
  if (t > RZ.hit - .05 && t < RZ.hit + 1.0) { const p = footY(cam, SX0); g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.4 * (1 - seg(t, RZ.hit, RZ.hit + .2))).toFixed(2)}"/>` + `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y - 460, 400, 1200)}) scale(${back(seg(t, RZ.hit, RZ.hit + .2))})">${burst(0, 0, 150, '#fff27a', 'BHAAM!', 60, -6, 1 - seg(t, RZ.hit + .7, RZ.hit + 1.0))}</g>`; }
  if (t > RZ.hit && t < RZ.stop + .4) { const p = footY(cam, SX0); g += dust(p.x, p.y, 1 - seg(t, RZ.stop, RZ.stop + .4), 8, 90 * p.s); }
  if (on('q2', t, .1, .3)) g += hookBig('RUK JA,', 'THELE!', t, LS('q2') + .3, LS('q2') + .6, HY());
  if (t > RZ.wob && t < RZ.hop) g += T(540, HY(40), 78, 'DHAK... DHAK...', { fill: '#fff', shadow: '#000', op: seg(t, RZ.wob, RZ.wob + .3) * (1 + .05 * Math.sin(t * 12)) });
  if (on('g2', t, .05, .2)) { const p = slotPt(cam, xs, 9); g += `<g transform="translate(${clamp(p.x + 120, 240, 840)},${clamp(p.y - 260, 360, 1200)}) scale(${back(seg(t, LS('g2'), LS('g2') + .25))})">${burst(0, 0, 110, '#fff', 'MEHHH!', 46, 6, 1)}</g>`; }
  if (t > RZ.launch - .05 && t < RZ.launch + 1.2) g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.45 * (1 - seg(t, RZ.launch, RZ.launch + .25))).toFixed(2)}"/><g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.launch, RZ.launch + .25)) * 1.05})">${burst(0, 0, 220, '#fff27a', 'DHISHOOM!', 78, -5, 1 - seg(t, RZ.launch + .9, RZ.launch + 1.2))}</g>`;
  if (on('d2', t, .1, .3)) g += hookBig('MATKE', 'GIR RAHE HAIN!', t, LS('d2') + .3, LS('d2') + .6, HY());
  if (SLOW) { const k = seg(t, RZ.slow, RZ.slow + .3) * (1 - seg(t, CT(9) - .1, CT(9) + .2)); g += `<rect width="1080" height="1920" fill="#2a1a0a" opacity="${(.16 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, HY(270), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k * (on('d2', t) ? 0 : 1) }); }
  if (t > RZ.c0 - .1 && t < CT(9) + 1.4) { const n = Math.max(1, nCaught); g += `<g transform="translate(${WIDE ? 1500 : 880},${HY(420)}) scale(${(1 + .25 * (1 - seg(t, CT(n - 1), CT(n - 1) + .2))).toFixed(3)})"><circle r="78" fill="${C.gold}" stroke="${C.ink}" stroke-width="7"/>${T(0, 26, 76, String(nCaught), { fill: '#fff', shadow: C.red, sw: 9 })}${T(0, 120, 36, 'MATKE', { fill: '#fff', shadow: '#000' })}</g>`; }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(${WIDE ? 1300 : 800},${HY(80)}) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (on('q5', t, .1, .3)) g += hookBig('SAARE', 'MATKE SAFE!', t, LS('q5') + .6, LS('q5') + .9, HY());
  if (t > RZ.restack && t < RZ.restack1 + .4) g += T(540, HY(40), 76, 'WAPAS THELE PAR!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.restack, RZ.restack + .3) * (1 - seg(t, RZ.restack1 + .1, RZ.restack1 + .4)) });
  if (on('q8', t, .1, .3)) g += hookBig('GHAAS KHAO,', 'COPY NAHI!', t, LS('q8') + .4, LS('q8') + .7, HY());
  if (t > LS('g3') - .1 && t < LS('og')) g += T(540, HY(60), 74, 'COPY PHIR BHI NAHI CHHODI!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, LS('g3'), LS('g3') + .3) }) + (() => { const p = footY(cam, gtx); return `<g transform="translate(${clamp(p.x + 120, 240, 840)},${clamp(p.y - 280, 380, 1200)}) scale(${back(seg(t, LS('g3'), LS('g3') + .25))})">${burst(0, 0, 100, '#fff', 'MEHHH!', 42, 6, 1)}</g>`; })();
  if (on('og', t, .1, .3)) g += hookBig('RASSI', 'AUR PATTHAR!', t, LS('og') + .6, LS('og') + .9, HY());
  if (t > RZ.wedgeIn && t < RZ.wedgeIn + .6) { const p = footY(cam, xs + 150); g += burst(p.x + 60, p.y - 80, 70, '#fff', 'TAK!', 34, 6, 1 - seg(t, RZ.wedgeIn + .3, RZ.wedgeIn + .6)); }
  if (on('q3', t, .1, .3)) g += hookBig('JANWARON SE', 'PYAAR!', t, LS('q3') + .4, LS('q3') + .7, HY());
  if (t > LE('b4')) g += confetti(t, 30);
  g = shake(g, Math.abs(t - RZ.hit) < .3 ? 1 : (Math.abs(t - RZ.launch) < .3 ? .9 : 0), t);
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — back at the blue door: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" (wink) — Baba limps up, a page stuck on his face:
//   "Maine dekha… ek superhero hawa mein matke pakad raha tha!" — "Achha? Mujhe to suusuu aayi thi!" (Sakina winks to camera) ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), bb2 = on('bb2', t, .1, .2), q6 = on('q6', t);
  const cam = camK(t, [[0, [HOMEX + 200, 1.12, 1360, 540]], [LS('bb2') - .3, [HOMEX + 420, 1.2, 1370, 520], .7], [LS('q6') - .3, [HOMEX + 260, 1.25, 1370, 540], .6], [D - 1.2, [HOMEX + 240, 1.1, 1360, 540], 1.0]]);
  const S = dhalaan(t, cam, { motes: true });
  let g = S.back;
  g += mamaL(cam, HOMEX - 20, { t, look: a5 ? [14, -4] : [14, -2], brow: a5 ? 1 : .6, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a5 ? -4 : 0 });
  g += onLane(1, cam, HOMEX + 120, sakina, { s: SKR, t, move: t > LE('q6') - .2 ? 'thumbsUp' : (q6 ? 'laugh' : 'idle'), mt: t, yaw: t > LE('q6') - .2 ? .05 : .4, expr: t > LE('q6') - .2 ? 'wink' : 'smug', amp: amp('SAKINA') }, { w: 100 });
  // Qasim strolls up the lane from the right
  const qIn = ease(seg(t, LS('a5') + .2, LS('kn') - .1)), qx = lerp(HOMEX + 900, HOMEX + 290, qIn);
  g += Q(cam, qx, { t, flip: qIn < 1 ? -1 : -1, look: kn ? [-12, -4] : (q6 ? [12, -4] : [-10, -2]), mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .4) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t) });
  // Baba limping in (a homework page stuck on his face until he peels it off)
  const bIn = ease(seg(t, LS('kn'), LS('bb2') + .2)), bx = lerp(HOMEX + 1200, HOMEX + 520, bIn);
  g += onLane(1, cam, bx, baba, { s: SKR, t, move: bIn < 1 ? 'walk' : (bb2 ? (t < LS('bb2') + 2.2 ? 'point' : 'think') : 'holdHead'), mt: t, yaw: bIn < 1 ? -Math.PI / 2 * .6 : -.5, expr: bb2 ? (t < LS('bb2') + 2.2 ? 'surprised' : 'thinking') : 'sad', amp: amp('BABA'), up: bb2 ? 1 : 0, speed: .7 }, { w: 110 });
  if (t < LS('bb2') + .3) { const p = proj(1, cam, bx + 10, G(bx) + 40 - 560); g += flyPage(p.x, p.y, .7 * p.s, t * .2, 2); }
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (bb2) g += hookBig('HAWA MEIN', 'MATKE?!', t, LS('bb2') + .6, LS('bb2') + .9, HY());
  if (t > LE('q6') - .2) g += T(540, HY(130), 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) });
  return g + capFor('secret', t);
}

// ============ 7 SCHOOL (next morning) — at the school gate: Zahra Miss: "Qasim, homework kahan hai?" — "Miss… bakri kha gayi!" —
//   "Bahane mat banao, Qasim!" — Chameli trots in (rope trailing) and drops the chewed copy at her feet: "MEHHH!" — "Achha… sach mein bakri!" ============
function E_school(t) {
  const D = sdur('school'), z1 = on('z1', t, .1, .2), q7 = on('q7', t), z2 = on('z2', t, .1, .2), g4 = on('g4', t, .05, .2), z3 = on('z3', t, .1, .3);
  const ZX = SCH.x + 290, QX = SCH.x - 50;
  const cam = camK(t, [[0, [SCH.x - 120, 1.0, 1360, 540]], [LS('q7') - .2, [QX + 40, 1.25, 1380, 540], .6], [LS('z2') - .2, [ZX - 60, 1.2, 1380, 560], .6], [LS('g4') - 1.4, [ZX - 260, .95, 1360, 540], 1.0], [LS('z3') - .2, [ZX - 120, 1.15, 1380, 540], .7]]);
  const S = dhalaan(t, cam, { motes: true, rowInner: schoolRow(t) });
  let g = S.back;
  // kids in uniform at the gate (giggling on z2/z3)
  const laugh = (t > LS('q7') + .3 && t < LS('z2')) || t > LS('z3') + .4;
  [[SCH.x + 530, '#2f6fd1'], [SCH.x + 670, '#2f6fd1'], [SCH.x + 810, '#2f6fd1']].forEach(([x, sh], i) => g += onLane(1, cam, x, kid, { s: .5, t, shirt: sh, stripe: '#fff', hair: i % 2 ? 'side' : 'spiky', armL: laugh ? 150 : 10, armR: laugh ? 30 : 10, mouth: laugh ? 'grin' : 'flat', look: [-8, 0], flip: -1, blink: blink(t, 2.4, i) }, { w: 70 }, laugh ? -10 * Math.abs(Math.sin(t * 9 + i)) : 0));
  g += onLane(1, cam, ZX, zahra, { s: SKR, t, move: z1 ? 'talk' : (z2 ? 'shout' : (z3 ? 'shrug' : (t > LS('g4') - .6 ? 'scared' : 'idle'))), mt: t, yaw: -.5, expr: z2 ? 'angry' : (z3 || g4 ? 'surprised' : 'neutral'), amp: amp('ZAHRA MISS') }, { w: 100 });
  g += onLane(1, cam, QX - 260, sakina, { s: SKR, t, move: t > LS('z3') + .6 ? 'thumbsUp' : 'idle', mt: t, yaw: t > LS('z3') + .6 ? .05 : .5, expr: t > LS('z3') + .6 ? 'wink' : 'smug' }, { w: 100 });
  g += Q(cam, QX, { t, look: q7 ? [12, -4] : [12, -2], mouth: q7 ? 'talk' : (t > LS('z3') ? 'grin' : 'flat'), amp: amp('QASIM'), brow: z2 ? 1 : .4, armL: q7 ? 120 : 20, armR: q7 ? 120 : 20, blink: blink(t) });
  // the goat trots in from the left (rope trailing) and drops the chewed copy
  const gIn = ease(seg(t, LS('g4') - 1.8, LS('g4') - .1)), gxx = lerp(QX - 900, ZX - 210, gIn), drop = t > LS('g4') + .5;
  g += bakriAt(cam, gxx, { t, pose: gIn > 0 && gIn < 1 ? 'run' : 'stand', copy: drop ? 0 : 1, chew: 1, mood: g4 ? 'happy' : '', bleat: g4 ? amp('') : 0, blink: blink(t, 2.4) });
  if (gIn > 0) { const a = footY(cam, gxx - 120), b = footY(cam, gxx - 420); g += `<path d="M${a.x},${a.y - 120 * a.s} q-100,${100 * a.s} -${(a.x - b.x).toFixed(1)},${(b.y - a.y + 80 * a.s).toFixed(1)}" stroke="#c8a46a" stroke-width="6" fill="none"/>`; }
  if (drop) { const p = footY(cam, ZX - 70), k = seg(t, LS('g4') + .5, LS('g4') + .8); g += copyBook(p.x, lerp(p.y - 120 * p.s, p.y - 14 * p.s, ease(k)), .55 * p.s, -12, 1); }
  g += S.front;
  if (t < 1.6) g += `<g opacity="${(1 - seg(t, 1.2, 1.6)).toFixed(2)}"><rect x="${WIDE ? 1460 : 690}" y="${HY(-120)}" width="340" height="80" rx="20" fill="#000" opacity=".6"/>${T(WIDE ? 1630 : 860, HY(-68), 44, 'AGLE DIN, SCHOOL', { fill: '#fff', sw: 0 })}</g>`;
  if (z1) g += hookBig('HOMEWORK', 'KAHAN HAI?', t, LS('z1') + .3, LS('z1') + .6, HY());
  if (q7) g += hookBig('BAKRI', 'KHA GAYI!', t, LS('q7') + .2, LS('q7') + .5, HY());
  if (z2) g += hookBig('BAHANE', 'MAT BANAO!', t, LS('z2') + .3, LS('z2') + .6, HY());
  if (g4) { const p = footY(cam, gxx); g += `<g transform="translate(${clamp(p.x + 120, 240, 840)},${clamp(p.y - 300, 380, 1200)}) scale(${back(seg(t, LS('g4'), LS('g4') + .25))})">${burst(0, 0, 110, '#fff', 'MEHHH!', 46, 6, 1)}</g>`; }
  if (t > LS('z3')) g += hookBig('SACH MEIN', 'BAKRI!', t, LS('z3') + .3, LS('z3') + .6, HY());
  return g + capFor('school', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN…": thick winter fog on the main road, Dada Abu's cycle wobbling towards an open manhole —
//   Dharmender: "Dada Abu! Aage gaddha!" (Ep 20 "Dhund Mein Cycle") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = camF(2900 + 30 * t, 1.0 + .05 * t, 1380, 540);
  const S = dhalaan(t, cam, { motes: false, dogZ: false });
  let g = S.back;
  // open manhole on the road + its red cone (knocked over)
  { const p = footY(cam, 3350); g += `<ellipse cx="${p.x}" cy="${p.y + 10}" rx="${130 * p.s}" ry="${34 * p.s}" fill="#111" stroke="#555" stroke-width="6"/><ellipse cx="${p.x + 170 * p.s}" cy="${p.y + 20}" rx="${70 * p.s}" ry="${16 * p.s}" fill="#666" stroke="${C.ink}" stroke-width="4"/>`; }
  // Dada Abu on the cycle, wobbling right
  const cx = 2600 + 160 * t, w = 6 * Math.sin(t * 5), p = footY(cam, cx);
  g += cycle(p.x, p.y, .9 * p.s, t, w) + dadaAbu({ x: p.x - 10 * p.s, y: p.y - 70 * p.s, s: SKR * p.s, t, move: 'sit', mt: 5, yaw: .4, expr: 'happy' });
  { const q = footY(cam, 2500); g += dharmK({ x: q.x, y: q.y, s: SKR * q.s, t, move: 'shout', mt: t, yaw: .6, expr: 'scared', amp: amp('DHARMENDER') }); }
  // fog
  for (let i = 0; i < 6; i++) { const y = 700 + i * 170, x = -300 + ((t * 40 * (i % 2 ? 1 : -1) + i * 211) % 600); g += `<ellipse cx="${x + 700}" cy="${y}" rx="900" ry="140" fill="#eef3f6" opacity="${(.2 + .05 * (i % 3)).toFixed(2)}"/>`; }
  g += `<rect width="1080" height="1920" fill="#dfe7ec" opacity=".16"/>`;
  { const q = footY(cam, 3350); g += marker(q.x, q.y, 140 * q.s, t, C.red, ''); }
  g += S.front + `<rect width="1080" height="1920" fill="#000" opacity=".12"/>` + vig(.9);
  g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, HY(300), 64, 'DHUND MEIN CYCLE!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(${WIDE ? 1450 : 860},${HY(520)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, .15, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect width="1080" height="1920" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Chameli (rope collar, grass in her mouth) ============
const NV = 4.13;   // "Video achhi lagi…" starts this far into n3 (set from silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'JANWARON KO', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 92, 80, 'PYAAR SE SAMBHALO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'aur apni cheezein sambhal ke rakho', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
const miniStack = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s})">` + [[-70, 0], [70, 0], [0, -118]].map(([mx, my], i) => matkaSvg(mx, my + 3 * Math.sin(t * 3 + i), 1, 2 * Math.sin(t * 2 + i), i)).join('') + `</g>`;
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, miniStack(560, 1360, .7, t) + shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(800, 1250, 120, .7) + bakri({ x: 800, y: 1250, s: .9, t, flip: -1, pose: 'stand', chew: 1, mood: 'happy', copy: 1 }), { f: '' });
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
  g += miniStack(540, 1050, .55, t) + shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(760, 1000, 110, .7) + bakri({ x: 760, y: 1000, s: .78, t, flip: -1, pose: 'stand', chew: 1, mood: 'happy', copy: 1 });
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 19 — NEW CAST + PROPS', { fill: C.ink, sw: 0 });
  g += bakri({ x: 330, y: 560, s: 1.1, t: 0, copy: 1 }) + lab(330, 620, 'Chameli (bakri)') + bakri({ x: 800, y: 560, s: 1.1, t: .3, pose: 'run', mood: 'happy' }) + lab(800, 620, 'run');
  g += matkaThela({ x: 560, y: 1200, s: 1.0, t: 0, goat: goatOnTop(0), wedge: 1 }) + lab(560, 1250, 'matka thela (10 matke)');
  g += copyBook(250, 1500, 1.4, -8, 0) + lab(250, 1620, 'homework copy') + copyBook(560, 1500, 1.4, 6, 1) + lab(560, 1620, 'chewed') + matkaSvg(840, 1560, 1.2, 0, 0) + lab(840, 1620, 'matka');
  return g;
}
