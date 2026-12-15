// ======================= EPISODE 20 — "Dhund Mein Cycle" (scenes) =======================
// A thick winter-morning fog over the dhalaan gali and the main road at its foot. Dada Abu went for doodh on his cycle; the gutter (manhole)
// on the zebra crossing is open and nobody can see it.
Object.assign(SKS, { dadaAbuJ: 1.12 });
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
const fogOver = (cam, x, k, dy = -200, r = 360) => { if (k <= 0) return ''; const p = footY(cam, x, dy); return `<ellipse cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${(r * p.s).toFixed(1)}" ry="${(r * 1.15 * p.s).toFixed(1)}" fill="url(#fogB)" opacity="${clamp(k).toFixed(2)}"/>`; };

// ---- world timing (absolute seconds) ----
const BRK = 2.25, STOP = 2.6;                              // Dada Abu brakes a hand's width before the gutter
function dadaX(abs) {   // where Dada Abu's cycle is (world x) until the rescue
  if (abs < BRK) return 2800 + 150 * abs;
  if (abs < STOP) { const u = abs - BRK; return 2800 + 150 * BRK + 150 * u - 150 / (2 * (STOP - BRK)) * u * u; }
  const x0 = 2800 + 150 * BRK + 150 * (STOP - BRK) / 2;
  if (abs < 6.0) return x0;
  // lost in the fog: wheels back, then wanders left and right on the road, always drifting back towards the gutter
  return x0 - 260 * Math.sin(Math.min(1, (abs - 6) / 4) * Math.PI / 2) + 120 * Math.sin((abs - 6) * .55) * seg(abs, 8, 12);
}
const R0 = () => S0('rescue');
const RZ = { arrive: 1.4, flash: 5.45, ride: 5.5, drop: 8.0, grab: 8.3, back: 9.8, wobble: 12.6, fall: 12.9, slow: 13.1, catchT: 15.3, horn: 16.6, flare: 22.45, brake: 22.6, stop: 24.4, kerb: 24.6, set: 25.8, lid0: 26.1, lid1: 26.9, gillIn: 28.3, give: 33.9, jacket: 34.3, off: 40.1 };
const CX0 = 3000, CV = 110;                                // the cycle in the rescue: rolls from CX0 at CV
function rcX(t) {        // cycle x in the rescue (local t)
  if (t < RZ.ride) return CX0 - 60 + 60 * seg(t, 4, RZ.ride);
  if (t < RZ.drop) return CX0 + CV * (t - RZ.ride);
  if (t < RZ.back) return CX0 + CV * (RZ.drop - RZ.ride);
  if (t < RZ.wobble) return CX0 + CV * (RZ.drop - RZ.ride) - 120 * ease(seg(t, RZ.back, RZ.back + .5));
  if (t < RZ.kerb) return CX0 + CV * (RZ.drop - RZ.ride) - 120 + 120 * ease(seg(t, RZ.wobble, RZ.fall + .4));
  return lerp(CX0 + CV * (RZ.drop - RZ.ride), 2600, ease(seg(t, RZ.kerb + .3, RZ.set)));
}
const frontIn = t => (t > RZ.drop && t < RZ.back) || (t > RZ.fall + .3 && t < RZ.kerb + .5);   // front wheel in the gutter
const TK0 = 4700, TV = 120;                                // truck: from TK0 at RZ.horn, TV px/s, brakes at RZ.brake
function truckX(t) {
  if (t < RZ.brake) return TK0 - TV * (t - RZ.horn);
  const T0 = RZ.stop - RZ.brake, u = Math.min(t - RZ.brake, T0);
  return TK0 - TV * (RZ.brake - RZ.horn) - (TV * u - TV / (2 * T0) * u * u);
}
// inset: Dada Abu lost in the fog near the gutter (cut-away)
function dadaInset(t, k, cx, cy, r, label = 'DADA ABU AKELE!', id = 'insD') {
  if (k <= 0) return '';
  const x = dadaX(ABS), ic = camF(x + 120, .5, cy + 120, cx);
  const S = dhund(t, ic, { dens: .8, frontK: .6, holeId: id + 'h' });
  const sub = S.back + gutter(ic, MH, 0, t) + riderOn(ic, x, t, { expr: 'surprised' }) + S.front + tring(cx, cy - r * .55, .8, ((t * .5) % 1));
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 1 COLD OPEN (0 s) — thick fog on the main road; Dada Abu's cycle wobbles out of the fog straight at the open gutter —
//   Dharmender (under the lamp): "Dada Abu! Aage gaddha!" — SCREECH, he stops a hand's width short: "Kaun? Kuch dikhai nahi deta, beta!" —
//   and a fog bank rolls over him ============
function E_cold(t) {
  const D = sdur('cold'), x2 = on('x2', t, .1, .2), d1 = on('d1', t, .1, .2);
  const cx = dadaX(ABS);
  const mc = (cx + MH) / 2 - 60, cam = camK(t, [[0, [mc - 40, .98, 1190, 540]], [.9, [mc, .92, 1180, 540], 1.4], [LS('d1') - .3, [mc - 20, 1.05, 1200, 540], .8], [D - 1.2, [mc - 40, .96, 1180, 540], 1.2]]);
  const roll = 1 - seg(t, STOP, STOP + .1);
  const S = dhund(t, cam, { dens: 1, frontK: 1 });
  let g = S.back + gutter(cam, MH, 0, t);
  // Dharmender running in from the left, shouting
  const dx = lerp(cx - 330, cx - 230, ease(seg(t, 0, 1.6)));
  g += onLane(1, cam, dx, dharmK, { s: SKR, t, move: x2 ? 'shout' : (t < 1.6 ? 'run' : 'point'), mt: t, yaw: t < 1.6 ? Math.PI / 2 * .8 : .5, expr: 'scared', amp: amp('DHARMENDER'), speed: 1.2 }, { w: 100 });
  // Dada Abu on the cycle (wobbling)
  const w = (t < STOP ? 3 * Math.sin(t * 7) : (t < STOP + .5 ? -6 * Math.sin((t - STOP) * 18) * (1 - seg(t, STOP, STOP + .5)) : 0));
  g += riderOn(cam, cx, t, { rot: w, ped: roll, expr: d1 ? 'surprised' : (t > STOP ? 'scared' : 'happy'), amp: amp('DADA ABU') });
  g += fogOver(cam, cx, .55 * (1 - seg(t, 0, 1.2)) + .9 * seg(t, D - 1.0, D), -220, 420);
  g += S.front;
  // the gutter marker
  { const p = footY(cam, MH); g += marker(p.x, p.y, 150 * p.s, t, C.red, t > .6 && t < 2.4 ? 'KHULA GUTTER!' : ''); }
  if (t > BRK && t < BRK + 1.2) { const p = footY(cam, cx); g += `<g transform="translate(${clamp(p.x + 60, 240, 840)},${clamp(p.y - 420, 420, 1200)}) scale(${back(seg(t, BRK, BRK + .25))})">${burst(0, 0, 120, '#fff27a', 'CHEEEN!', 46, -6, 1 - seg(t, BRK + .9, BRK + 1.2))}</g>`; }
  g += hook0('DHUND MEIN', 'GADDHA!', t, 2.3);
  if (t < .25) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.3 * (1 - t / .25)).toFixed(2)}"/>`;
  if (d1) g += hookBig('KUCH', 'DIKHTA NAHI!', t, LS('d1') + .5, LS('d1') + .8, HY());
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : (Math.abs(t - BRK - .1) < .2 ? .5 : .05), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — at the top of the lane (the blue door): Sakina: "Dada Abu doodh lene nikle the… aur gutter ka dhakkan khula hai!" —
//   Mama (shawl): "Haaye! Is dhund mein to haath ko haath sujhai nahi deta!" — Dadi: "Maine kaha tha, dhund chhatne do!" —
//   Baba: "Main torch laata hoon!" (runs in, comes out with a torch: the beam only makes a white wall in the fog, DHADAM over a pot) —
//   down on the main road Dharmender, arms out: "Dada Abu kahan gaye? Kuch nahi dikh raha!" while Dada Abu's silhouette wobbles past behind him ============
function E_why(t) {
  const D = sdur('why'), k0 = on('k0', t, .1, .2), a1 = on('a1', t, .1, .2), dd1 = on('dd1', t, .1, .2), bb1 = on('bb1', t, .1, .3), dh2 = on('dh2', t, .1, .3);
  const cRoad = LS('dh2') - .8;
  let g = '';
  if (t < cRoad) {
    const c2 = LS('a1') - .3, c4 = LS('bb1') - .3;
    const cam = camK(t, [[0, [HOMEX + 320, 1.15, 1340, 520]], [.2, [HOMEX + 380, 1.08, 1340, 540], 3.0], [c2, [HOMEX + 120, 1.12, 1350, 520], .7], [c4, [HOMEX + 260, 1.0, 1340, 540], .8], [LE('bb1') + .4, [HOMEX + 640, .92, 1330, 520], 1.6]]);
    const S = dhund(t, cam, { dens: .62, frontK: .55 });
    g += S.back;
    g += mamaL(cam, HOMEX - 40, { t, look: a1 ? [14, -2] : [12, 4], brow: a1 ? 1 : .5, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a1 ? 5 * Math.sin(t * 4) : 0 });
    g += onLane(1, cam, HOMEX - 210, dadi, { s: SKR, t, move: dd1 ? 'talk' : 'idle', mt: t, yaw: .4, expr: dd1 ? 'angry' : 'sad', amp: amp('DADI') }, { w: 100 });
    // Baba: shout at the door, runs in, comes back with the torch and walks into the fog → DHADAM over a pot
    const out = LE('bb1') + .45, walk = seg(t, out, out + 1.45), bx = t < out ? HOMEX + 120 : lerp(HOMEX + 120, HOMEX + 700, ease(walk)), fall = out + 1.45;
    if (t < LE('bb1') + .2 || t > out) {
      if (t < fall) g += onLane(1, cam, bx, baba, { s: SKR, t, move: bb1 ? 'shout' : (t > out ? 'walk' : 'scared'), mt: t, yaw: t > out ? Math.PI / 2 * .7 : .5, expr: bb1 ? 'determined' : (t > out ? 'surprised' : 'scared'), amp: amp('BABA'), speed: .8 }, { w: 110 });
      else g += onLane(1, cam, HOMEX + 700, baba, { s: SKR, t, move: 'fall', mt: t - fall, yaw: .4, expr: 'surprised' }, { w: 130 });
      if (t > out && t < fall + .2) { const p = footY(cam, bx + 60, -330); g += `<path transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})" d="M0,-20 L620,-300 L620,300 L0,20Z" fill="#ffffff" opacity=".8"/><ellipse cx="${(p.x + 560 * p.s).toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${(260 * p.s).toFixed(1)}" ry="${(420 * p.s).toFixed(1)}" fill="#fff" opacity=".85"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(90 * p.s).toFixed(1)}" fill="url(#lampG)"/>`; g += fogOver(cam, bx + 500, .9, -330, 380); }
    }
    // Sakina + Qasim at the step, looking down the lane
    g += onLane(1, cam, HOMEX + 330, sakina, { s: SKR, t, move: k0 ? 'point' : (a1 ? 'scared' : 'idle'), mt: t, yaw: k0 ? .7 : .4, expr: 'scared', amp: amp('SAKINA') }, { w: 100 });
    g += Q(cam, HOMEX + 520, { t, look: [14, 2], mouth: 'o', brow: .9, armL: 20, armR: 20, blink: blink(t), tilt: 4 * Math.sin(t * 2) });
    g += S.front;
    if (k0) g += hookBig('GUTTER', 'KHULA HAI!', t, LS('k0') + 2.2, LS('k0') + 2.5, HY());
    if (a1) g += hookBig('HAATH KO HAATH', 'NAHI SUJHTA!', t, LS('a1') + .5, LS('a1') + .8, HY());
    if (t > out + .4 && t < fall) g += T(540, HY(40), 80, 'TORCH = SAFED DEEWAAR!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, out + .4, out + .7) });
    if (t > fall && t < fall + 1.1) { const p = footY(cam, HOMEX + 700); g += `<g transform="translate(${clamp(p.x, 220, 860)},${clamp(p.y - 260, 380, 1300)}) scale(${back(seg(t, fall, fall + .25))})">${burst(0, 0, 130, '#fff27a', 'DHADAM!', 50, -6, 1 - seg(t, fall + .8, fall + 1.1))}</g>`; }
    g += dadaInset(t, seg(t, .6, 1.0) * (1 - seg(t, c2 - .3, c2)) + seg(t, LS('dd1') + .2, LS('dd1') + .6) * (1 - seg(t, LE('bb1') + .3, LE('bb1') + .6)), WIDE ? 1320 : 830, WIDE ? VY0 + 360 : 640, 160);
  } else {
    // down on the main road: Dharmender searching, arms out; Dada Abu's faint silhouette wobbles past behind him
    const tt = t - cRoad, dx = 2700 + 60 * tt, cx = dadaX(ABS);
    const cam = camK(tt, [[0, [2900, 1.0, 1190, 540]], [.1, [3000, .95, 1180, 540], D - cRoad]]);
    const S = dhund(t, cam, { dens: 1, frontK: 1 });
    g += S.back + gutter(cam, MH, 0, t);
    g += riderOn(cam, cx, t, { rot: 4 * Math.sin(t * 3), expr: 'surprised' }) + fogOver(cam, cx, .78, -220, 440);
    g += onLane(1, cam, dx, dharmK, { s: SKR, t, move: dh2 ? 'talk' : 'walk', mt: t, yaw: dh2 ? .3 : Math.PI / 2 * .6, expr: 'scared', amp: amp('DHARMENDER'), speed: .5, pose: p => { p.armL.sw = p.armR.sw = 1.4; p.armL.el = p.armR.el = .2; } }, { w: 100 });
    g += S.front;
    g += tring(540, HY(420), 1, ((tt * .6) % 1));
    if (dh2) g += hookBig('DADA ABU', 'GUM!', t, LS('dh2') + .4, LS('dh2') + .7, HY());
    { const p = footY(cam, MH); g += marker(p.x, p.y, 140 * p.s, t, C.red, ''); }
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.5 * (1 - tt / .2)).toFixed(2)}"/>`;
  }
  g = shake(g, 0, t);
  return g + capFor('why', t);
}

// ============ 3 GAG — at the blue door: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (12 BAAR) → Mama pulls a woolly topi over his
//   head: "Ruko! Pehle ye topi pehno, bahar bahut thand hai!" → Sakina's crying act: "Mamaaa… meri chappal dhund mein kho gayiii… nayi wali thiii…"
//   → "Achha achha, ro mat! Main dhoondti hoon!" (Mama bends down searching the foggy steps) → Sakina winks, the chappal was behind her back:
//   "Jaa jaldi!" → Qasim zips in through the door ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k1 = on('k1', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k1'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), grin = t > a4s + 1.2;
  const topK = ease(seg(t, LS('a2') + .3, LS('a2') + 1.1));     // topi pulled down over his eyes
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const MX = HOMEX - 40, QX = HOMEX + 150, SX = HOMEX + 330;
  let cam = camF(QX, 1.2, 1350, 540);
  cam = lerpCam(cam, camF(QX - 40, 1.45, 1380, 540), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camF(SX - 40, 1.42, 1380, 540), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, camF(QX + 40, 1.08, 1350, 540), ease(seg(t, a4s + .3, a4s + 1.3)));
  const S = dhund(t, cam, { dens: .5, frontK: .4 });
  let g = S.back;
  // Mama: topi → turns to Sakina → bends down on the steps searching for the chappal
  const search = seg(t, a4s + .9, a4s + 1.5), mx = lerp(MX, SX + 240, ease(seg(t, a4s + .2, a4s + 1.0)));
  g += mamaL(cam, mx, { t, look: pf || a2 ? [14, 2] : (cryK > .2 ? [16, 6] : (search > 0 ? [10, 12] : [14, -4])), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (search > 0 ? 18 + 4 * Math.sin(t * 5) : 0), blink: blink(t, 2.7) }, search * 30);
  // Sakina: crying act → grin + wink, pulls the chappal out from behind her back
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? .1 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFx(cam, SX, t, cryK);
  if (grin) { const p = footY(cam, SX + 70, -250); g += chappal(p.x, p.y + 20 * Math.sin(t * 6), .8 * p.s, -20 + 10 * Math.sin(t * 5)); }
  // Qasim (wobbling legs, topi over his eyes) → zips into the blue door
  const dd = Math.sin(t * 16);
  let qx = QX, qdy = 0;
  if (zip > 0) { const z = eout(zip); qx = lerp(QX, HOMEX, z); qdy = -90 * z; }
  if (zip < .95) {
    const qp = footY(cam, qx, qdy), qs_ = SQ * qp.s;
    g += `<g opacity="${(1 - seg(zip, .75, .95)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [10, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : (topK > 0 && topK < 1 ? 160 : 6), armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }, qdy);
    if (t > LS('a2') + .2) g += topi(qp.x + (zip === 0 ? 6 * dd * qs_ * 6 : 0), qp.y, qs_, topK * (1 - seg(t, LE('jj') - .6, LE('jj') - .2)), t);
    g += '</g>';
    if (t > LS('a2') + .1 && t < LS('a2') + 1.2) { const p = footY(cam, qx - 120, -560 * SQ); g += `<g transform="translate(${p.x.toFixed(1)},${(p.y - 80 * (1 - topK)).toFixed(1)})"></g>`; }
  }
  if (zip > 0 && zip < .9) { const p = footY(cam, qx, qdy); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5); }
  g += S.front;
  g += tally(12, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('PEHLE', 'TOPI!', t, LS('a2') + .4, LS('a2') + .7, HY());
  if (k1) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('MAMA', 'CHAPPAL DHOONDH RAHI!', t, a4s + .3, a4s + .6, HY());
  if (grin && t < LE('jj') + .3) g += T(540, HY(560), 64, 'CHAPPAL TO PEECHHE THI!', { fill: C.gold, shadow: C.red, op: seg(t, a4s + 1.3, a4s + 1.6) });
  if (zip > .8) { const p = proj(1.3, cam, HOMEX, HB(HOMEX) - 120); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += dadaInset(t, seg(t, .3, .7) * (1 - seg(t, k1s - .4, k1s)), WIDE ? 1320 : 840, WIDE ? VY0 + 340 : 640, 160, 'GUTTER KE PAAS!', 'insDg');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line, SUUU-SUUU-MAN! (inset: Dada Abu in the fog) ============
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
  g += S.front + fogVeil(.18 * (1 - open), FOGC);
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${by}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, by + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${by + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${by + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, by + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, by + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) g += dadaInset(t, seg(t, 1.4, 1.7), WIDE ? 1320 : 830, WIDE ? VY0 + 560 : 1000, 170, 'DADA ABU KHATRE MEIN!', 'insDp');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  0–1.4 Susuman streaks down the lane into the fog · "Arre! Dhund mein mujhe bhi kuch nahi dikh raha!" (his glow is tiny) · "Suusuu light… ON!" —
//  5.45 FLASH: his gold glow clears a big hole in the fog — there is Dada Abu, pedalling straight at the gutter · 8.0 KHATAK the front wheel drops in,
//  he grabs the carrier: "Pakad liya, Dada Abu!" · "Arre wah! Roshni wala hero!" (Dada Abu lets go to clap…) · ESCALATION 12.9: the cycle pitches
//  forward again and Dada Abu flies over the handlebar towards the open gutter — SLOW-MO dive — "Pakad liya!" · 16.6 PAAAM: two headlights in
//  the fog — Latifa: "Truck aa raha hai! Use bhi kuch nazar nahi aa raha!" · "Truck ji, ruko! Idhar dekho!" — 22.45 he flares like a lighthouse,
//  the driver sees him, SCREEEECH, the truck stops two steps away · Dada Abu to the kerb · the lid flicked back on: CLANG — "Dhakkan wapas!
//  Ab koi nahi girega!" · Officer Gill out of the fog with a torch + reflective jackets: "Dhund mein chamakne wali jacket pehno, aur dheere chalo!"
//  (cone up) · Dada Abu in his jacket: "Ab main bhi chamak raha hoon!" · "Dhund mein chamko, aur dheere chalo, Dada Abu!" · 40.1 off
function E_rescue(t) {
  const D = sdur('rescue');
  const SLOW = t > RZ.slow && t < RZ.catchT + .1;
  const cxw = rcX(t), tkx = truckX(t), truckOn = t > RZ.horn - .2;
  const light = t < RZ.flash ? .35 : (t < RZ.flare ? lerp(.35, 1, ease(seg(t, RZ.flash, RZ.flash + .6))) : (t < RZ.flare + 2.4 ? 1.35 - .35 * seg(t, RZ.flare + 1.2, RZ.flare + 2.4) : 1));
  const cam = camK(t, [[0, [2300, .86, 1120, 560]], [RZ.arrive - .6, [2700, 1.0, 1130, 540], 1.2], [RZ.flash + .3, [3020, .9, 1130, 540], 1.4],
    [RZ.drop - .3, [3250, 1.04, 1140, 520], .6], [RZ.back + .2, [3200, .96, 1130, 540], .8], [RZ.fall - .2, [3330, 1.1, 1150, 520], .6],
    [RZ.horn - .2, [3650, .76, 1120, 560], 1.6], [RZ.flare - .3, [3560, .8, 1120, 540], .8], [RZ.stop + .2, [3250, .88, 1130, 540], 1.4],
    [RZ.lid0 - .2, [3200, 1.0, 1140, 520], .8], [RZ.gillIn, [2900, .92, 1130, 540], 1.6], [LS('d3') - .3, [2820, 1.1, 1150, 520], .8], [LS('q8') - .3, [2920, 1.0, 1140, 540], .8], [RZ.off, [3000, .92, 1130, 540], 1.2]]);
  // ---- Susuman (world): position + pose
  let sx = 2900, sh = 300, sflip = 1, arms = [150, 150], rot = 0, carry = 0;
  const grabX = () => rcX(t) - 120;
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); sx = lerp(1200, 2650, k); sh = lerp(900, 300, k); rot = lerp(30, 8, k); arms = [170, 170]; }
  else if (t < RZ.flash) { sx = 2650 + 20 * Math.sin(t * 2); sh = 300 + 18 * Math.sin(t * 3); sflip = Math.sin(t * 1.3) > 0 ? 1 : -1; arms = on('q2', t) ? [150, 30] : [60, 60]; }
  else if (t < RZ.grab) { const k = ease(seg(t, RZ.flash + .5, RZ.grab)); sx = lerp(2650, grabX(), k); sh = lerp(300, 120, k); arms = t > RZ.drop - .3 ? [100, 100] : [170, 40]; rot = 15 * Math.sin(Math.PI * k); }
  else if (t < RZ.fall + .2) { sx = grabX(); sh = 120; arms = [100, 100]; if (t > RZ.back + .3 && t < RZ.fall) arms = [40, 150]; }
  else if (t < RZ.catchT) { const k = ease(seg(t, RZ.fall + .2, RZ.catchT)); sx = lerp(grabX(), MH - 60, k); sh = lerp(120, 200, k) + 60 * Math.sin(Math.PI * k); arms = [170, 170]; rot = 25 * Math.sin(Math.PI * k); carry = k > .98 ? 1 : 0; }
  else if (t < RZ.kerb) { sx = MH - 60; sh = 200 + 6 * Math.sin(t * 3); carry = 1; arms = t > RZ.flare - .4 && t < RZ.stop ? [100, 172] : [100, 100]; sflip = t > RZ.horn ? 1 : 1; }
  else if (t < RZ.set) { const k = ease(seg(t, RZ.kerb, RZ.set)); sx = lerp(MH - 60, 2620, k); sh = lerp(200, 40, k); carry = 1; sflip = -1; }
  else if (t < RZ.lid1) { const k = ease(seg(t, RZ.set, RZ.lid0)); sx = lerp(2620, MH + 260, k); sh = lerp(40, 60, k); arms = t > RZ.lid0 ? [60 + 100 * seg(t, RZ.lid0, RZ.lid1), 40] : [40, 40]; }
  else if (t < RZ.off) { const k = ease(seg(t, RZ.lid1 + .4, RZ.lid1 + 1.4)); sx = lerp(MH + 260, 3170, k); sh = 30 + 8 * Math.sin(t * 3); sflip = -1; arms = on('q7', t) ? [40, 150 + 15 * Math.sin(t * 8)] : (on('q8', t) ? [40, 160] : [40, 40]); }
  else { const k = ease(seg(t, RZ.off, D)); sx = 3170 + 300 * k; sh = 30 + 1500 * k; rot = 20 * k; arms = [170, 170]; }
  const fog = { hole: null };
  const sp = proj(1, cam, sx, G(sx) + 40 - sh), sS = .56 * sp.s;
  const lr = (t < RZ.flash ? 170 : lerp(170, 760, ease(seg(t, RZ.flash, RZ.flash + .7)))) * (t > RZ.flare && t < RZ.flare + 2.4 ? 1 + 1.2 * back(seg(t, RZ.flare, RZ.flare + .3)) * (1 - seg(t, RZ.flare + 1.2, RZ.flare + 2.4)) : 1) * (t > RZ.off ? 1 - seg(t, RZ.off, D) : 1);
  const S = dhund(t, cam, { dens: 1, frontK: 1, extra: t < RZ.flash ? .8 : lerp(.8, .3, seg(t, RZ.flash, RZ.flash + .8)) * (1 - .6 * seg(t, RZ.stop, RZ.stop + 3)), hole: { x: sp.x, y: sp.y - 300 * sS, r: lr * sp.s / .9 }, holeId: 'fhR' });
  let g = S.back;
  g += gutter(cam, MH, seg(t, RZ.lid0, RZ.lid1), t, { cone: t > RZ.give - .4 });
  // ---- bystanders on the left kerb (under the lamp): Dharmender + Latifa; Officer Gill later
  const kmode = t < RZ.catchT ? 'scared' : (t < RZ.stop ? 'scared' : 'cheer');
  g += onLane(1.25, cam, 3420, latifa, { s: SKR, t, move: on('l1', t) ? 'shout' : (kmode === 'cheer' ? 'clap' : 'scared'), mt: t, yaw: .5, expr: on('l1', t) ? 'shout' : (kmode === 'cheer' ? 'happy' : 'scared'), amp: amp('LATIFA') }, { w: 100 });
  g += onLane(1, cam, 2170, dharmK, { s: SKR, t, move: kmode === 'cheer' ? (t > LE('q8') ? 'celebrate' : 'clap') : 'scared', mt: t, yaw: .5, expr: kmode === 'cheer' ? 'happy' : 'scared' }, { w: 100 });
  const gIn = ease(seg(t, RZ.gillIn, RZ.gillIn + 1.8)), gix = lerp(1900, 2980, gIn);
  if (t > RZ.gillIn - .1) {
    g += onLane(1, cam, gix, officer, { s: SKR, t, move: gIn < 1 ? 'walk' : (on('og', t) ? 'talk' : (t < RZ.give + .6 ? 'present' : 'thumbsUp')), mt: t, yaw: gIn < 1 ? Math.PI / 2 * .7 : .4, expr: on('og', t) ? 'determined' : 'happy', amp: amp('OFFICER GILL') }, { w: 100 });
    if (t < RZ.give) { const p = footY(cam, gix + 60, -240); g += jacketProp(p.x, p.y, .8 * p.s, -6) + jacketProp(p.x + 6 * p.s, p.y - 40 * p.s, .8 * p.s, 4) + glints(p.x, p.y - 20 * p.s, p.s, t, 3, 2); }
    if (gIn < 1) { const p = footY(cam, gix + 80, -300); g += `<path transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})" d="M0,-12 L520,-140 L520,140 L0,12Z" fill="#fff" opacity=".35"/>`; }
  }
  // ---- the truck (headlights first, then the body)
  if (truckOn) g += fogTruck(cam, tkx, t, seg(t, RZ.flare - 1.0, RZ.stop) * .9 + .1 * seg(t, RZ.horn, RZ.flare), t > RZ.brake ? 1 : 0);
  // ---- Dada Abu + the cycle
  const dadaFly = t > RZ.fall && t < RZ.catchT, held = t >= RZ.catchT && t < RZ.set, jacket = t > RZ.jacket;
  const cyRot = frontIn(t) ? 24 : (t > RZ.back && t < RZ.back + .5 ? 24 * (1 - seg(t, RZ.back, RZ.back + .5)) : 0) + (t > RZ.wobble && t < RZ.fall + .3 ? 10 * Math.sin(t * 14) : 0);
  if (t < RZ.kerb + .3) {
    const ride = !dadaFly && !held;
    g += riderOn(cam, cxw, t, { rot: cyRot, ped: t < RZ.drop && t > RZ.ride ? 1 : 0, empty: !ride, expr: t > RZ.drop ? 'scared' : 'surprised', amp: amp('DADA ABU'), wave: on('d2', t), front: frontIn(t) ? 0 : 1, dy: frontIn(t) ? 10 : 0 });
  } else { const p = footY(cam, 2560); g += cycle20(p.x, p.y, .8 * p.s, t, 0, 0, {}); }
  if (t > RZ.drop && t < RZ.drop + 1.0) { const p = footY(cam, MH); g += `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y - 320, 400, 1200)}) scale(${back(seg(t, RZ.drop, RZ.drop + .2))})">${burst(0, 0, 120, '#fff27a', 'KHATAK!', 46, -6, 1 - seg(t, RZ.drop + .7, RZ.drop + 1.0))}</g>`; }
  // Dada Abu flying over the handlebar (slow-mo) → held by Susuman → set on the kerb
  if (dadaFly) {
    const k = seg(t, RZ.fall, RZ.catchT), x0 = cxw + 60, x1 = MH, bx = lerp(x0, x1, k), by = -260 * Math.sin(Math.PI * k * .7) + 40 * k;
    const p = proj(1, cam, bx, G(bx) + 40 + by);
    g += dadaAbu({ x: p.x, y: p.y, s: SKR * .92 * p.s, t, move: 'fall', mt: .3 + .5 * k, yaw: Math.PI / 2 * .6, expr: 'scared', dir: 1 });
  }
  if (held) { const k = seg(t, RZ.kerb, RZ.set), p = proj(1, cam, sx + 40 * (sflip), G(sx) + 40 - sh + 210); g += (jacket ? dadaJ : dadaAbu)({ x: p.x, y: p.y, s: SKR * .92 * p.s, t, move: 'scared', mt: t, yaw: .3, expr: t > RZ.stop ? 'happy' : 'scared' }); }
  if (t >= RZ.set) {
    const p = footY(cam, 2690), stand = t > RZ.give + .3;
    g += shadow(p.x, p.y + 4, 90 * p.s, .8) + (jacket ? dadaJ : dadaAbu)({ x: p.x, y: p.y, s: SKR * p.s, t, move: on('d3', t) ? 'celebrate' : (on('d2', t) ? 'talk' : (stand ? 'wave' : 'idle')), mt: t, yaw: .35, expr: 'happy', amp: amp('DADA ABU') });
    if (jacket) g += glints(p.x, p.y - 260 * p.s, p.s, t, 4, 7);
    if (t > RZ.jacket - .1 && t < RZ.jacket + .5) g += sparkleBurst(p.x, p.y - 260 * p.s, p.s, seg(t, RZ.jacket - .1, RZ.jacket + .5));
  }
  if (SLOW) { const p = footY(cam, MH); g += `<ellipse cx="${p.x}" cy="${p.y}" rx="${200 * p.s}" ry="${50 * p.s}" fill="none" stroke="${C.red}" stroke-width="8" opacity=".8"/>`; }
  // ---- Susuman (drawn last so his light sits on top), the light + the fog with its gold hole
  g += susuLight(sp.x, sp.y - 300 * sS, lr * sp.s, light, t);
  g += S.front;
  g += susuFly(sp.x, sp.y, sS, t, { flip: sflip, rot, armL: arms[0], armR: arms[1], mouth: ['q1', 'q2', 'q3', 'q4', 'q5', 'q7', 'q8'].some(i => on(i, t)) ? 'talk' : 'grin', amp: amp('QASIM'), wink: t > RZ.off - .5 && t < RZ.off ? 1 : 0, look: t < RZ.flash ? [10 * Math.sin(t * 2.6), -4] : [10, -2], power: .9 * light });
  if (t < RZ.arrive) g += `<path d="M${sp.x - 300},${sp.y - 260} L${sp.x},${sp.y - 120}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
  // ---- FX + text
  if (t < RZ.arrive - .1 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, HY(60), 92, '#fff');
  if (on('q1', t)) g += hookBig('HERO KO BHI', 'NAHI DIKHTA!', t, LS('q1') + .5, LS('q1') + .8, HY());
  if (t > RZ.flash - .05 && t < RZ.flash + 1.3) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff6c8" opacity="${(.6 * (1 - seg(t, RZ.flash, RZ.flash + .35))).toFixed(2)}"/><g transform="translate(540,${HY(60)}) scale(${back(seg(t, RZ.flash, RZ.flash + .25))})">${burst(0, 0, 220, C.gold, 'SUUSUU LIGHT!', 70, -5, 1 - seg(t, RZ.flash + 1.0, RZ.flash + 1.3))}</g>`;
  if (t > RZ.flash + .6 && t < RZ.drop) { const p = footY(cam, MH); g += marker(p.x, p.y, 150 * p.s, t, C.red, 'GADDHA!'); g += tring(540, HY(620), 1, seg(t, RZ.flash + .7, RZ.flash + 2.2)); }
  if (on('q3', t, .1, .3)) g += `<g transform="translate(${WIDE ? 1300 : 800},${HY(80)}) scale(${back(seg(t, LS('q3'), LS('q3') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (on('d2', t, .1, .3)) g += hookBig('ROSHNI WALA', 'HERO!', t, LS('d2') + .4, LS('d2') + .7, HY());
  if (t > RZ.fall - .05 && t < RZ.fall + 1.0) g += `<g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.fall, RZ.fall + .25))})">${burst(0, 0, 200, '#fff27a', 'ARRE ARRE!', 70, -5, 1 - seg(t, RZ.fall + .7, RZ.fall + 1.0))}</g>`;
  if (SLOW) { const k = seg(t, RZ.slow, RZ.slow + .3) * (1 - seg(t, RZ.catchT - .2, RZ.catchT + .1)); g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.16 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, HY(270), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k }); }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(${WIDE ? 1300 : 800},${HY(80)}) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (t > RZ.horn && t < RZ.horn + 1.2) g += `<g transform="translate(${WIDE ? 1450 : 820},${HY(380)}) scale(${back(seg(t, RZ.horn, RZ.horn + .2))})">${burst(0, 0, 130, '#fff', 'PAAAM!', 52, 6, 1 - seg(t, RZ.horn + .9, RZ.horn + 1.2))}</g>`;
  if (on('l1', t, .1, .3)) g += hookBig('TRUCK', 'AA RAHA HAI!', t, LS('l1') + .3, LS('l1') + .6, HY());
  if (on('q5', t, .1, .2)) g += hookBig('TRUCK JI,', 'IDHAR DEKHO!', t, LS('q5') + .2, LS('q5') + .5, HY());
  if (t > RZ.flare - .05 && t < RZ.flare + 1.6) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff8d8" opacity="${(.75 * (1 - seg(t, RZ.flare, RZ.flare + .5))).toFixed(2)}"/>` + shafts(sp.x, sp.y - 300 * sS, 0, 9, 1800, .5 * (1 - seg(t, RZ.flare + .8, RZ.flare + 1.6)), t * 2, '#fff3b0', .22, .05);
  if (t > RZ.brake && t < RZ.stop + .8) { const p = footY(cam, tkx); g += `<g transform="translate(${clamp(p.x, 260, 820)},${clamp(p.y - 520 * p.s, 380, 1100)}) scale(${back(seg(t, RZ.brake, RZ.brake + .25))})">${burst(0, 0, 150, '#fff27a', 'CHEEEEEN!', 52, -6, 1 - seg(t, RZ.stop + .5, RZ.stop + .8))}</g>` + dust(p.x - 320 * p.s, p.y, seg(t, RZ.brake, RZ.stop + .6), 8, 110 * p.s); }
  if (t > RZ.stop && t < RZ.kerb + 1.4) g += T(540, HY(40), 78, 'BAAL BAAL BACHE!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.stop, RZ.stop + .3) * (1 - seg(t, RZ.kerb + 1.0, RZ.kerb + 1.4)) });
  if (t > RZ.lid1 - .05 && t < RZ.lid1 + 1.0) { const p = footY(cam, MH); g += `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y - 260, 400, 1200)}) scale(${back(seg(t, RZ.lid1, RZ.lid1 + .2))})">${burst(0, 0, 120, '#fff', 'CLANG!', 48, 6, 1 - seg(t, RZ.lid1 + .7, RZ.lid1 + 1.0))}</g>`; }
  if (on('q7', t, .1, .3)) g += hookBig('DHAKKAN', 'WAPAS!', t, LS('q7') + .3, LS('q7') + .6, HY());
  if (on('og', t, .1, .3)) g += hookBig('CHAMKO', 'AUR DHEERE CHALO!', t, LS('og') + .6, LS('og') + .9, HY());
  if (on('d3', t, .1, .3)) g += hookBig('DADA ABU', 'CHAMAK GAYE!', t, LS('d3') + .3, LS('d3') + .6, HY());
  if (t > LE('q8')) g += confetti(t, 30);
  g = shake(g, Math.abs(t - RZ.drop) < .25 ? .8 : (Math.abs(t - RZ.flash) < .2 ? .6 : (t > RZ.brake && t < RZ.stop ? .35 : (Math.abs(t - RZ.lid1) < .2 ? .6 : 0))), t);
  return g + capFor('rescue', t);
}
function sparkleBurst(x, y, s, k) { let g = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = (60 + 200 * k) * s; g += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(10 * (1 - k) * s + 2).toFixed(1)}" fill="${C.gold}"/>`; } return g; }

// ============ 6 SECRET — back at the blue door, the fog thinning, sun breaking through: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" (wink) —
//   Dada Abu pushes his cycle up the lane in his shiny jacket with the doodh: "Ek chamakta hua hero tha… bilkul hamare Qasim jitna chhota!" —
//   Mama turns to look at Qasim… — Sakina wipes Dada Abu's fogged glasses with her dupatta: "Dada Abu, aapka chashma to dhund se bhara hai!" —
//   "Achha? Mujhe to suusuu aayi thi!" (Sakina winks to camera) ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), d4 = on('d4', t, .1, .2), k2 = on('k2', t, .1, .2), q6 = on('q6', t);
  const cam = camK(t, [[0, [HOMEX + 200, 1.12, 1360, 540]], [LS('d4') - .3, [HOMEX + 420, 1.08, 1360, 520], .8], [LS('d4') + 3.0, [HOMEX + 80, 1.25, 1370, 520], .8], [LS('k2') - .3, [HOMEX + 520, 1.2, 1370, 540], .6], [LS('q6') - .3, [HOMEX + 300, 1.22, 1370, 540], .6], [D - 1.2, [HOMEX + 260, 1.1, 1360, 540], 1.0]]);
  const S = dhund(t, cam, { dens: .38 - .15 * seg(t, 0, D), frontK: .3, lamps: .3 });
  let g = S.back + layer(1, cam, shafts(SUN[0] + 260, -500, 2.08, 6, 2600, .16 * seg(t, 0, D), t), { f: '' });
  const shaq = t > LS('d4') + 3.0 && t < LS('k2');
  g += mamaL(cam, HOMEX - 20, { t, look: a5 ? [14, -4] : (shaq ? [16, 2] : [14, -2]), brow: a5 || shaq ? 1 : .6, amp: amp('MAMA'), blink: shaq ? 0 : blink(t, 2.8), tilt: a5 ? -4 : (shaq ? 8 : 0) });
  // Dada Abu pushing the cycle up the lane, then stands with it
  const dIn = ease(seg(t, LS('kn') - .4, LS('d4') + .4)), dx = lerp(HOMEX + 1300, HOMEX + 620, dIn);
  { const p = footY(cam, dx + 150); g += cycle20(p.x, p.y, .8 * p.s, t, 0, dx / 60, {}); }
  g += onLane(1, cam, dx, dadaJ, { s: SKR, t, move: dIn < 1 ? 'walk' : (d4 ? 'talk' : (k2 ? 'idle' : 'laugh')), mt: t, yaw: dIn < 1 ? -Math.PI / 2 * .6 : -.4, expr: d4 ? 'happy' : (k2 ? 'surprised' : 'happy'), amp: amp('DADA ABU'), speed: .7 }, { w: 110 });
  { const p = footY(cam, dx, -300); g += glints(p.x, p.y, p.s, t, 3, 4); }
  // fogged glasses until Sakina wipes them
  const wipe = seg(t, LS('k2') + .4, LS('k2') + 1.6);
  { const p = footY(cam, dx - 8, -432); g += fogPuff(p.x, p.y, p.s, 1 - wipe); }
  // Sakina: walks over to Dada Abu and wipes the glasses with her dupatta
  const sIn = ease(seg(t, LS('k2') - .6, LS('k2') + .2)), skx = lerp(HOMEX + 160, dx - 190, sIn);
  g += onLane(1, cam, skx, sakina, { s: SKR, t, move: t > LE('q6') - .2 ? 'thumbsUp' : (k2 ? 'talk' : (q6 ? 'laugh' : 'idle')), mt: t, yaw: t > LE('q6') - .2 ? .05 : .5, expr: t > LE('q6') - .2 ? 'wink' : (k2 ? 'happy' : 'smug'), amp: amp('SAKINA') }, { w: 100 });
  if (wipe > 0 && wipe < 1) { const p = footY(cam, dx - 30, -440); g += `<path transform="translate(${(p.x + 30 * Math.sin(t * 14) * p.s).toFixed(1)},${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})" d="M-60,-20 q60,-30 120,0 q-10,40 -60,46 q-50,-6 -60,-46z" fill="#e4568a" stroke="${C.ink}" stroke-width="4"/>`; }
  // Qasim strolls up from the right
  const qIn = ease(seg(t, LS('a5') + .2, LS('kn') - .1)), qx = lerp(HOMEX + 900, HOMEX + 260, qIn);
  g += Q(cam, qx, { t, flip: -1, look: kn ? [-12, -4] : (shaq ? [-14, 0] : (q6 ? [12, -4] : [-10, -2])), mouth: kn || q6 ? 'talk' : (shaq ? 'o' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .4) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t), brow: shaq ? 1 : 0 });
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (d4) g += hookBig('CHHOTA SA', 'HERO?!', t, LS('d4') + 2.8, LS('d4') + 3.1, HY());
  if (shaq) g += T(540, HY(300), 70, 'MAMA KO SHAQ...', { fill: '#fff', shadow: C.red, op: seg(t, LS('d4') + 3.0, LS('d4') + 3.3) * (1 + .05 * Math.sin(t * 12)) });
  if (k2) g += hookBig('CHASHMA', 'DHUNDLA!', t, LS('k2') + 1.2, LS('k2') + 1.5, HY());
  if (t > LE('q6') - .2) g += T(540, HY(130), 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) });
  return g + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": the mall lift jolts and stops between floors, the bulb flickers, Dadi and Basim inside —
//   Basim: "Lift ruk gayi! Bachao!" (Ep 21 "Lift Mein Phanse") ============
function E_cliff(t) {
  const D = sdur('cliff'), jolt = t < .5 ? 1 : (on('bs', t) ? .5 : .15);
  const z = 1 + .06 * t;
  const L = liftScene(t, jolt);
  let g = `<g transform="translate(540,960) scale(${z.toFixed(3)}) translate(-540,-960)">` + L.g;
  g += `<g transform="translate(0,${L.cy.toFixed(1)})">` + dadi({ x: 400, y: 1110, s: SKR * .92, t, move: 'scared', mt: t, yaw: .2, expr: 'scared' }) + basim({ x: 650, y: 1110, s: SKR * .92, t, move: on('bs', t) ? 'shout' : 'scared', mt: t, yaw: -.2, expr: 'shout', amp: amp('BASIM') }) + '</g></g>';
  g += vig(.9) + `<rect x="-1500" y="-300" width="4100" height="2600" fill="#000" opacity=".1"/>`;
  g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, HY(300), 64, 'LIFT MEIN PHANSE!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(${WIDE ? 1450 : 860},${HY(520)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, t < .5 ? .8 : .12, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Dada Abu on his cycle in the shiny jacket ============
const NV = 3.38;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 88, 'DHUND MEIN', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 88, 'CHAMKO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'chamakne wale kapde, dheere chalo', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function dadaCycleCard(x, y, s, t) {
  return cycle20(x, y, .8 * s, t, 0, t * 3, {}) + dadaJ({ x: x - 18 * s, y: y - 70 * s, s: SKR * .92 * s, t, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: 'happy',
    pose: q => { q.armL.sw = 1.15; q.armR.sw = 1.15 + .8 * Math.sin(t * 6); q.armL.el = q.armR.el = .35; q.legL.sw = q.legR.sw = 1.2; q.legL.kn = q.legR.kn = 1.2; } }) + glints(x, y - 260 * s, s, t, 3, 9);
}
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(790, 1250, 160, .7) + dadaCycleCard(790, 1250, .95, t), { f: '' });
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
  g += shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(720, 1000, 150, .7) + dadaCycleCard(720, 1000, .8, t);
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 20 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += cycle20(300, 600, 1.4, 0, 0, 0, {}) + dadaAbu({ x: 275, y: 500, s: SKR * 1.3, t: 0, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: 'happy', pose: q => { q.armL.sw = q.armR.sw = 1.15; q.armL.el = q.armR.el = .35; q.legL.sw = q.legR.sw = 1.2; q.legL.kn = q.legR.kn = 1.2; } }) + lab(300, 660, 'Dada Abu ki cycle');
  g += dadaJ({ x: 800, y: 620, s: SKR * 1.3, t: 0, move: 'idle', mt: 0, yaw: .3, expr: 'happy' }) + lab(800, 660, 'reflective jacket');
  g += truck(540, 1150, .7, { flip: -1 }) + lab(540, 1200, 'truck');
  g += chappal(200, 1450, 1.4, -10) + lab(200, 1520, 'chappal') + topi(540, 1700, 1.0, 0, 0) + lab(540, 1520, 'topi') + jacketProp(860, 1450, 1.2, 0) + lab(860, 1520, 'jackets');
  return g;
}
