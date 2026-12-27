// ======================= EPISODE 25 — "Mama Ke Haath Mein Cape" (scenes) =======================
// A sunny morning on the dhalaan. Basim's cycle has no brakes and races down the lane towards the main road — and at the same moment the red cape
// blows off the roof clothesline and lands in Mama's hands. Mama keeps it (Sakina's tears backfire: into the soap balti it goes), so Qasim flies with
// Sakina's pink dupatta: it flies the wrong way. ESCALATION: the dupatta snags on the gali wire while a bus comes and Basim rolls onto the zebra —
// Officer Gill stops the bus, the dupatta slips free (slingshot, slow-mo) and Susuman stops the cycle a hand's width short. Ammar finds the snapped
// brake wire and fixes it; Gill's lesson. Secret: Mama looks from the wet red cape to Qasim… Sakina's tears get the cape back.
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const S0 = id => TL.scenes.find(s => s.id === id).start;
const SH = (dx, g, dy = 0) => g && WIDE ? `<g transform="translate(${dx},${dy})">${g}</g>` : g;
const flash = (t, a, d = .25, op = .5, col = '#fff') => t > a && t < a + d ? `<rect x="-1500" y="-300" width="4100" height="2600" fill="${col}" opacity="${(op * (1 - (t - a) / d)).toFixed(2)}"/>` : '';
const puff = (t, a, d, x, y, r, col, txt, size, rot = -6) => t > a && t < a + d ? `<g transform="translate(${x},${y}) scale(${back(seg(t, a, a + .22))})">${burst(0, 0, r, col, txt, size, rot, 1 - seg(t, a + d - .3, a + d))}</g>` : '';
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
const footY = (cam, x, dy = 0) => proj(1, cam, x, G(x) + 40 + dy);
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const kidL = (cam, x, fn, o, dy = 0, w = 100) => onLane(1, cam, x, fn, Object.assign({ s: SKR }, o), { w }, dy);
function cryFx(cam, x, t, k, dy = 0, s = 1) {
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, G(x) + 40 + dy - 395 * SKR * 1.18 * s), fl = footY(cam, x, dy);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
const MMX = HOMEX - 60, SX = HOMEX + 210, QX = HOMEX + 380;   // Mama, Sakina, Qasim at the blue door
const capeHand = (cam, mx, dy = 0) => footY(cam, mx + 80, -250 + dy);   // where Mama holds the cape (screen)
// Basim inset (still rolling down the lane) — cut-away used in the gag + power scenes
function basimInset(t, k, cx, cy, r, label = 'BASIM KI CYCLE!', id = 'insB') {
  if (k <= 0) return '';
  const bx = 2050 + 60 * ((t * .7) % 3), ic = camF(bx + 80, .55, cy + 150, cx);
  const S = dhalaan(t, ic, { motes: false });
  const sub = S.back + riderB(ic, bx, t, { expr: 'scared', drag: 1 }) + S.front;
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 1 COLD OPEN (0 s) — WHOOSH: Basim's cycle comes racing down the dhalaan past the blue door, bell clanging, legs flailing:
//   "Meri brake nahi lag rahi!" — at the same moment the red cape flutters down off the roof clothesline… the camera whips back to the door and it
//   lands right in Mama's hands: "Ye laal kapda kiska hai?!" — Qasim, eyes popping, to Sakina: "Baaji! Mera cape!" ============
function E_cold(t) {
  const D = sdur('cold'), bs1 = on('bs1', t, .1, .2), m6 = on('m6', t, .1, .2), q0 = on('q0', t, .1, .2);
  const LAND = 2.62, bx = -200 + 430 * t;
  const cam = camK(t, [[0, [HOMEX - 60, .9, 1170, 540]], [.1, [HOMEX + 480, .9, 1170, 540], 2.2], [2.32, [HOMEX + 120, 1.1, 1220, 540], .32], [LS('q0') - .3, [HOMEX + 200, 1.2, 1240, 540], .7]]);
  const S = dhalaan(t, cam, {});
  let g = S.back;
  // Mama at the door (looks up at the falling cape, catches it)
  const up = t > .9 && t < LAND + .3;
  g += mamaL(cam, MMX, { t, look: up ? [8, -18] : (m6 ? [14, -6] : [10, 2]), brow: m6 ? 1 : .6, amp: amp('MAMA'), tilt: m6 ? -5 : 0, blink: blink(t, 3.1) });
  g += kidL(cam, SX, sakina, { t, move: q0 ? 'listen' : (t < 2.4 ? 'scared' : 'idle'), mt: t, yaw: t < 2.4 ? .7 : -.4, expr: t < 2.4 ? 'scared' : (q0 ? 'surprised' : 'surprised'), amp: amp('SAKINA') });
  g += Q(cam, QX, { t, flip: t < 2.4 ? 1 : -1, look: t < 2.4 ? [14, 0] : [-12, -6], mouth: q0 ? 'wobble' : 'o', amp: amp('QASIM'), brow: 1, armL: q0 ? 150 : 20, armR: q0 ? 150 : 20, blink: 0, tilt: q0 ? 4 * Math.sin(t * 14) : 0 });
  // the cape: off the roof line, zig-zag down into Mama's hands
  const ck = seg(t, .15, LAND), hand = capeHand(cam, MMX);
  if (ck < 1) { const top = proj(1, cam, HOMEX + 520, G(HOMEX) - 700); const cx = lerp(top.x, hand.x, ease(ck)) + 120 * Math.sin(ck * 9) * (1 - ck), cy = lerp(top.y - 300, hand.y, ck); g += cape24(cx, cy, .5 * hand.s, 30 * Math.sin(ck * 8) * (1 - ck), t); }
  else g += cape24(hand.x, hand.y, .5 * hand.s, 4 * Math.sin(t * 3), t * .4);
  // Basim racing past (front, nearer the camera), bell + flailing
  if (t < 3.2) { g += riderB(cam, bx, t, { k: 1.32, dy: 70, ped: 0, expr: bs1 ? 'shout' : 'scared', amp: amp('BASIM'), wave: bs1 }); const p = footY(cam, bx, 70); g += speed(p.x - 160 * p.s, p.y - 160 * p.s, -1, .8, 5) + dust(p.x - 120 * p.s, p.y, .7, 5, 60 * p.s); }
  g += S.front;
  if (t > .2 && t < 2.2) { const p = footY(cam, bx + 60, 70 - 420); g += `<g transform="translate(${clamp(p.x, 200, 880)},${p.y})">${burst(0, 0, 70 + 6 * Math.sin(t * 30), '#fff', 'TRING TRING!', 26, 6, 1)}</g>`; }
  g += hook0('BRAKE', 'FAIL!', t, 2.2);
  if (t > LAND - .05 && t < LAND + .9) g += puff(t, LAND - .02, .8, WIDE ? 1250 : 820, HY(560), 110, '#fff27a', 'PHAP!', 44, 6);
  if (m6) g += SH(-560, hookBig('YE LAAL KAPDA', 'KISKA HAI?!', t, LS('m6') + .3, LS('m6') + .6, HY()));
  if (q0) g += SH(560, `<g transform="translate(540,${HY(60)}) scale(${back(seg(t, LS('q0'), LS('q0') + .3))}) rotate(-3)">${T(0, 0, 96, 'RAAZ KHATRE MEIN!', { fill: '#fff', shadow: C.red, sw: 11 })}</g>`);
  if (t > 2.3 && t < 2.62) { g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.25 * Math.sin(seg(t, 2.3, 2.62) * Math.PI)).toFixed(2)}"/>`; }
  g += flash(t, -.01, .14, .3);
  g = shake(g, t < .3 ? .9 * (1 - t / .3) : (Math.abs(t - LAND) < .15 ? .35 : .04), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — the door: Sakina, finger to her lips: "Shhh! Suno… Basim chilla raha hai!" — down the lane: Ammar at his sand pile: "Basim!
//   Neeche badi sadak hai!" — Basim drags his chappals, dust + sparks: "Chappal se rok raha hoon… ruk hi nahi rahi!" — at the main road: Officer
//   Gill blows his whistle, palm up at the traffic: "Ruko! Sab gaadiyaan ruko!" — the door: Baba with his chai: "Ye to Basim hai! Main jaata hoon!"
//   puts the cup down and runs down the lane ============
const AMX = 1520, GL5 = 3430;
function E_why(t) {
  const D = sdur('why'), k0 = on('k0', t, .1, .2), am1 = on('am1', t, .1, .2), bs2 = on('bs2', t, .1, .2), og1 = on('og1', t, .1, .3), bb1 = on('bb1', t, .1, .2);
  const cB = LE('k0') + .2, cC = LS('og1') - .35, cD = LS('bb1') - .4;
  let g = '';
  if (t < cB || t >= cD) {
    // ---- at the blue door
    const tt = t < cB ? t : t - cD;
    const cam = t < cB ? camK(t, [[0, [HOMEX + 180, 1.18, 1240, 540]], [.1, [HOMEX + 230, 1.1, 1230, 540], 2.4]]) : camK(tt, [[0, [HOMEX + 60, 1.12, 1230, 540]], [.1, [HOMEX + 260, 1.0, 1220, 540], 1.4], [LE('bb1') - cD - .2, [HOMEX + 700, .92, 1210, 540], 1.2]]);
    const S = dhalaan(t, cam, {});
    g += S.back;
    g += mamaL(cam, MMX, { t, look: k0 ? [10, 6] : (bb1 ? [16, -2] : [8, 8]), brow: .8, amp: amp('MAMA'), tilt: 6, blink: blink(t, 2.9) });
    { const h = capeHand(cam, MMX, 20); g += cape24(h.x, h.y, .5 * h.s, 8 + 4 * Math.sin(t * 2), t * .4); if (t < cB) g += `<g transform="translate(${h.x + 130 * h.s},${h.y - 160 * h.s})">${burst(0, 0, 60 * h.s / .9, '#fff', '?', 50, 0, 1)}</g>`; }
    g += kidL(cam, SX, sakina, { t, move: k0 ? 'point' : 'scared', mt: t, yaw: k0 ? 1.2 : .5, expr: k0 ? 'shout' : 'scared', amp: amp('SAKINA') });
    g += Q(cam, QX, { t, look: [14, 2], mouth: 'o', brow: .9, armL: 20, armR: 20, blink: blink(t), tilt: 3 * Math.sin(t * 2) });
    if (t >= cD) {
      const run = seg(t, LE('bb1') - .25, LE('bb1') + .8), bx = lerp(HOMEX + 140, HOMEX + 1100, ease(run)), outK = ease(seg(t, cD, cD + .5));
      g += kidL(cam, lerp(HOMEX, HOMEX + 140, outK) + (bx - HOMEX - 140), baba, { t, move: run > 0 ? 'run' : (bb1 ? 'shout' : 'walk'), mt: t, yaw: run > 0 ? Math.PI / 2 * .8 : .5, expr: bb1 ? 'determined' : 'surprised', amp: amp('BABA'), speed: 1.3 }, 0, 110);
      if (run < .05) { const p = footY(cam, HOMEX + 230, -260); g += chaiCup(p.x, p.y, .9 * p.s); } else { const p = footY(cam, HOMEX + 120, -6); g += chaiCup(p.x, p.y, .9 * p.s); }
    }
    g += S.front;
    if (k0) g += SH(560, `<g transform="translate(${WIDE ? 1500 : 820},${HY(420)})">${burst(0, 0, 120, '#fff', 'BACHAOOO!', 38, 6, seg(t, LS('k0') + 1.0, LS('k0') + 1.3))}</g>`, 0);
    if (k0) g += hookBig('BASIM', 'KHATRE MEIN!', t, LS('k0') + 1.0, LS('k0') + 1.3, HY());
    if (bb1) g += SH(-560, hookBig('BABA', 'BHAAGE!', t, LS('bb1') + .9, LS('bb1') + 1.3, HY()));
  } else if (t < cC) {
    // ---- down the lane: Ammar's sand pile, Basim rolls past dragging his chappals
    const tt = t - cB, bx = 1000 + 135 * tt, drag = t > LS('bs2') - .2;
    const cam = camK(tt, [[0, [bx + 40, 1.0, 1200, 540]], [.05, [1000 + 135 * (cC - cB) + 40, .96, 1200, 540], cC - cB]]);
    const S = dhalaan(t, cam, {});
    g += S.back + layer(1, cam, retPile(AMX - 240, t));
    g += kidL(cam, AMX, ammar, { t, move: am1 ? 'shout' : 'point', mt: t, yaw: .7, expr: am1 ? 'shout' : 'scared', amp: amp('AMMAR') }, -20, 110);
    g += riderB(cam, bx, t, { dy: 40, ped: 0, drag: drag ? 1 : 0, expr: bs2 ? 'shout' : 'scared', amp: amp('BASIM') });
    { const p = footY(cam, bx, 40); g += speed(p.x - 160 * p.s, p.y - 160 * p.s, -1, .7, 4); }
    g += S.front;
    if (am1) g += SH(-560, hookBig('NEECHE', 'BADI SADAK!', t, LS('am1') + .5, LS('am1') + .8, HY()));
    if (drag) { const p = footY(cam, bx, 40); g += `<g transform="translate(${clamp(p.x - 120, 200, 880)},${p.y - 60})">${burst(0, 0, 80, '#ffd34a', 'GHISSSS!', 30, -6, 1)}</g>`; }
    if (bs2) g += SH(560, hookBig('CHAPPAL', 'BRAKE FAIL!', t, LS('bs2') + .6, LS('bs2') + 1.0, HY()));
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.4 * (1 - tt / .2)).toFixed(2)}"/>`;
  } else {
    // ---- the main road: Officer Gill at the zebra crossing stops the traffic
    const tt = t - cC;
    const cam = camK(tt, [[0, [GL5 + 140, 1.0, 1200, 540]], [.05, [GL5 + 260, .9, 1190, 540], cD - cC]]);
    const S = dhalaan(t, cam, {});
    g += S.back;
    const stopK = seg(t, LS('og1') + .4, LS('og1') + 1.4);
    { const rx = lerp(GL5 + 1000, GL5 + 420, eout(stopK)) - 40 * (1 - stopK) * tt, p = footY(cam, rx, 20); g += rickshaw(p.x, p.y, .62 * p.s, -1, t * (1 - stopK)); }
    { const cx = lerp(GL5 + 1700, GL5 + 960, eout(stopK)), p = footY(cam, cx, 30); g += car(p.x, p.y, .5 * p.s, '#e5463b', { flip: -1, roll: cx / 50 }); }
    g += kidL(cam, GL5, officer, { t, move: og1 ? 'shout' : 'present', mt: t, yaw: .55, expr: 'determined', amp: amp('OFFICER GILL') });
    g += S.front;
    { const wk = seg(t, cC, cC + .3) * (1 - seg(t, LS('og1') + .3, LS('og1') + .5)); if (wk > 0) g += whistle(WIDE ? 1500 : 860, HY(380), 2.2 * wk, 1); }
    if (og1) g += SH(-560, hookBig('TRAFFIC', 'RUKO!', t, LS('og1') + .4, LS('og1') + .7, HY()));
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.4 * (1 - tt / .2)).toFixed(2)}"/>`;
  }
  return g + flash(t, -.01, .15, .3) + flash(t, cD, .15, .3) + capFor('why', t);
}

// ============ 3 GAG — at the door: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (17 BAAR) → Mama holds up the cape: "Pehle batao, ye
//   laal kapda kiska hai?" → Sakina's crying act: "Mamaaa… wo mera school project ka kapda haiii…" → "Achha achha, mat ro! Pehle ise dho deti hoon!"
//   → SPLOOSH, the cape goes into the soap balti (BACKFIRE!) → Sakina: "Uff! Ye le, mera dupatta!" (throws her pink dupatta to Qasim) → "Jaa jaldi!"
//   → Qasim zips in through the blue door ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k1 = on('k1', t, .1, .3), a3 = on('a3', t), k2 = on('k2', t), jj = on('jj', t);
  const k1s = LS('k1'), a3s = LS('a3'), dunk = LE('a3') + .15;
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a3s + .3, a3s + .7)), grin = t > a3s + .4 && t < dunk + .1, shock = t > dunk + .2 && t < LS('k2') + .3;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const BX = MMX - 230;   // the soap balti on the step, left of Mama
  let cam = camF(QX - 120, 1.2, 1240, 540);
  cam = lerpCam(cam, camF(MMX + 80, 1.42, 1260, 540), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camF(SX - 20, 1.42, 1260, 540), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, a3s + .4, a3s + 1.0))));
  cam = lerpCam(cam, camF(MMX - 100, 1.3, 1250, 540), ease(seg(t, a3s + .4, a3s + 1.0)) * (1 - ease(seg(t, LS('k2') - .3, LS('k2') + .3))));
  cam = lerpCam(cam, camF(SX + 60, 1.16, 1240, 540), ease(seg(t, LS('k2') - .3, LS('k2') + .3)));
  const S = dhalaan(t, cam, {});
  let g = S.back;
  // the soap balti
  { const p = footY(cam, BX, 10); g += soapBalti(p.x, p.y, .75 * p.s, t, { cape: t > dunk + .15 ? 1 : 0 }); }
  // Mama: cape in hand; lifts it at a2; dunks it in the balti at the end of a3
  const dk = seg(t, dunk - .2, dunk + .25), mt = dk > 0 && dk < 1;
  g += mamaL(cam, MMX, { t, look: pf || a2 ? [14, 2] : (cryK > .2 ? [16, 6] : (dk > 0 && t < dunk + 1.2 ? [-14, 10] : [14, -4])), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (mt ? -14 : 0), blink: blink(t, 2.7) });
  if (t < dunk + .1) { const h = capeHand(cam, MMX, a2 ? -60 * ease(seg(t, LS('a2'), LS('a2') + .3)) : 0), b = footY(cam, BX, -110); const x = lerp(h.x, b.x, ease(dk)), y = lerp(h.y, b.y, ease(dk)) - 60 * Math.sin(dk * Math.PI); g += cape24(x, y, .5 * h.s * (1 - .3 * dk), (a2 ? -6 : 6) + 40 * dk + 3 * Math.sin(t * 3), t * .4); }
  // Sakina: crying act → grin → SHOCK (backfire) → pulls off her pink dupatta and throws it to Qasim
  const throwK = seg(t, LS('k2') + .5, LS('k2') + 1.1);
  g += kidL(cam, SX, sakina, { t, move: cryK > .1 && !grin ? 'cry' : (shock ? 'facepalm' : (k2 ? 'point' : (jj ? 'thumbsUp' : 'idle'))), mt: t, yaw: k2 || jj ? .5 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'smug' : (shock ? 'surprised' : (jj ? 'wink' : 'neutral'))), amp: amp('SAKINA') });
  g += cryFx(cam, SX, t, cryK);
  if (t < LS('k2') + .5) { const p = footY(cam, SX + 30, -330); g += dupProp(p.x, p.y, .55 * p.s, t, { len: .8, rot: -10 }); }
  else if (throwK < 1) { const a = footY(cam, SX + 60, -330), b = footY(cam, QX, -300); g += dupProp(lerp(a.x, b.x, throwK), lerp(a.y, b.y, throwK) - 160 * Math.sin(throwK * Math.PI) * a.s, .55 * a.s, t, { len: .8, rot: -30 + 400 * throwK }); }
  // Qasim (wobbling legs) → dupatta lands on his shoulders → zips into the blue door
  const dd = Math.sin(t * 16);
  let qx = QX, qdy = 0;
  if (zip > 0) { const z = eout(zip); qx = lerp(QX, HOMEX, z); qdy = -90 * z; }
  if (zip < .95) {
    const qp = footY(cam, qx, qdy), qs_ = SQ * qp.s;
    g += `<g opacity="${(1 - seg(zip, .75, .95)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [-10, -6] : (k1 || a3 ? [-14, -2] : [-12, -2]), mouth: qs ? 'wobble' : (jj ? 'grin' : (shock ? 'o' : 'wobble')), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : (qs ? 70 : 6), blink: blink(t) }, { w: 110 }, qdy);
    if (throwK >= 1) g += dupProp(qp.x + 10 * qs_, qp.y - 330 * qs_, .55 * qs_ / SQ * .8, t, { len: .7, rot: zip > 0 ? 30 : 8 });
    g += '</g>';
  }
  if (zip > 0 && zip < .9) { const p = footY(cam, qx, qdy); g += speed(p.x + 40, p.y - 150 * p.s, 1, .8, 5); }
  g += S.front;
  g += tally22(17, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += SH(-560, hookBig('PEHLE', 'BATAO!', t, LS('a2') + .4, LS('a2') + .7, HY()));
  if (k1) g += SH(560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (grin) g += SH(560, T(540, HY(60), 74, 'PLAN KAMYAAB...?', { fill: C.gold, shadow: C.red, op: seg(t, a3s + .4, a3s + .7) }));
  if (t > dunk && t < dunk + 1.0) { const p = footY(cam, BX, -140); g += `<g transform="translate(${clamp(p.x, 220, 860)},${p.y})">${splashBurst(0, 0, 1.1 * p.s, seg(t, dunk, dunk + .6))}${burst(0, -120, 120, '#7fd0ff', 'SPLOOSH!', 46, -6, 1 - seg(t, dunk + .7, dunk + 1.0))}</g>`; }
  if (shock) g += SH(-560, hookBig('ULTA', 'PAD GAYA!', t, dunk + .3, dunk + .6, HY()));
  if (k2) g += SH(560, T(540, HY(60), 80, 'PLAN B: DUPATTA!', { fill: '#ff4f9a', shadow: '#000', op: seg(t, LS('k2') + .3, LS('k2') + .6) }));
  if (zip > .8) { const p = proj(1.3, cam, HOMEX, HB(HOMEX) - 120); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += basimInset(t, seg(t, .3, .7) * (1 - seg(t, LS('a2') - .4, LS('a2'))), WIDE ? 1380 : 840, WIDE ? VY0 + 360 : 650, 160, 'BASIM ABHI BHI BHAAG RAHA!', 'insBg');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line, SUUU-SUUU-MAN! — with a PINK dupatta cape ============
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
    g += at(dd, cam, WC.x + WC.w / 2 - 40 * st, lerp(1080, 1240, st) - up * 1300, susuD, { s: lerp(SQ, .78, st), t, power: open, cape: open, crown: seg(t, q, q + .3), shades: seg(t, LE('qp') + .1, LE('qp') + .4), armR: lerp(20, 165, hero), fistR: hero > .4, armL: lerp(20, 40, hero), amp: amp('QASIM'), mouth: 'smirk', blink: blink(t, 3), legL: up > 0 ? -20 : 0, legR: up > 0 ? 14 : 0 }, { w: 120, h: up * 1300, op: 1.2 });
    if (up > 0) { const p = proj(dd, cam, WC.x + WC.w / 2, 1240 - up * 1300); g += speed(p.x, p.y + 120, 0, .7, 3); }
  }
  g += S.front;
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${by}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, by + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${by + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${by + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, by + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, by + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) g += basimInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 560 : 1000, 170, 'BASIM KHATRE MEIN!', 'insBp');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  if (t > LE('qp') + .5) g += SH(560, `<g transform="translate(540,${HY(650)}) scale(${back(seg(t, LE('qp') + .5, LE('qp') + .8))}) rotate(4)">${T(0, 0, 70, 'PINK DUPATTA CAPE?!', { fill: '#ff4f9a', shadow: '#000', sw: 9 })}</g>`);
  return g + capFor('power', t);
}

// ============ 5 RESCUE — the dhalaan + the main road ============
//  0–1 Susuman shoots over the roofs after Basim · "Basim! Main aa raha hoon!" · the dupatta flaps the wrong way: he wobbles, then flies BACKWARDS —
//  "Ye dupatta to ulta udta hai!" — loop-de-loop · 7.2 he gets the hang of it, dives at the cycle · 10.2 OOPS: the dupatta flaps over his face and he
//  overshoots · ESCALATION 12.5: the dupatta snags on the gali wire, BOING — he hangs there, straining · a bus turns onto the main road — Basim:
//  "Aage bus hai!" — Officer Gill steps onto the zebra, palm up: "Bus roko! Roko!" — CHEEEN the bus brakes, still sliding · 17.2 the knot slips off the
//  wire: SLINGSHOT — SLOW-MO — he grabs the carrier, plants his feet, sparks — the cycle stops a hand's width short; the bus stops on the other side
//  · "Pakad liya!" · Baba runs up and hugs Basim · SHOOOM, Susuman is gone ============
const RZ = { arrive: 1.0, wob0: 2.6, back0: 4.4, back1: 6.6, loop1: 7.2, dive1: 10.2, oops1: 11.0, snag: 12.5, bus0: 12.6, brake: 16.9, rel: 17.4, slow0: 17.5, slow1: 20.4, grab: 20.6, stop: 21.3, babaIn: 18.0, hug: 22.6, off0: 23.5, off1: 24.6 };
const BV = 70, BSX0 = 1760, SLOWR = .32;
function warp(t) {   // effective time with the slow-mo stretch (everything else in the world slows down too)
  if (t < RZ.slow0) return t;
  if (t < RZ.slow1) return RZ.slow0 + (t - RZ.slow0) * SLOWR;
  return RZ.slow0 + (RZ.slow1 - RZ.slow0) * SLOWR + (t - RZ.slow1);
}
const GRABX = BSX0 + BV * warp(RZ.grab), STOPX = GRABX + 45;
function rbX(t) {   // Basim's cycle (world x) in the rescue
  if (t < RZ.grab) return BSX0 + BV * warp(t);
  const u = Math.min(t - RZ.grab, RZ.stop - RZ.grab), T0 = RZ.stop - RZ.grab;
  return GRABX + (BV * u - BV / (2 * T0) * u * u) * (45 / (BV * T0 / 2));
}
const BUSV = 190, BUSSTOP = STOPX + 300;
function busX(t) {   // the bus front (world x), moving left; brakes at RZ.brake and stops at BUSSTOP by RZ.grab + .4
  const we = warp(t), wb = warp(RZ.brake), ws = warp(RZ.grab + .4);
  const xb = BUSSTOP + BUSV * (ws - wb) / 2;   // where it is when the brakes go on
  if (we < wb) return xb + BUSV * (wb - we);
  if (we < ws) { const u = we - wb, T0 = ws - wb; return xb - (BUSV * u - BUSV / (2 * T0) * u * u); }
  return BUSSTOP;
}
const hookPt = () => wirePt(.55);
function susuR(t) {   // world x, height above the feet line, + pose
  const bx = rbX(t), hp = hookPt();
  const feet = x => G(x) + 40;
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); return { x: lerp(1000, 1500, k), h: lerp(900, 380, k), rot: lerp(30, 8, k), arms: [170, 170], mouth: 'grin', dash: 1 }; }
  if (t < RZ.wob0) { const k = seg(t, RZ.arrive, RZ.wob0); return { x: lerp(1500, 1800, k), h: 380 + 20 * Math.sin(t * 5), rot: 6 * Math.sin(t * 6), arms: [160, 160], mouth: 'talk' }; }
  if (t < RZ.back0) { const k = seg(t, RZ.wob0, RZ.back0); return { x: 1800 + 30 * Math.sin(t * 9), h: 380 + 40 * Math.sin(t * 7), rot: 28 * k * Math.sin(t * 10), arms: [120 + 40 * Math.sin(t * 12), 120 - 40 * Math.sin(t * 12)], mouth: 'o' }; }
  if (t < RZ.back1) { const k = ease(seg(t, RZ.back0, RZ.back1)); return { x: lerp(1800, 1460, k), h: 400 + 50 * Math.sin(k * 6), rot: -22, arms: [60 + 30 * Math.sin(t * 14), 60 - 30 * Math.sin(t * 14)], mouth: 'talk', back: 1 }; }
  if (t < RZ.loop1) { const k = seg(t, RZ.back1, RZ.loop1); return { x: 1460 + 60 * Math.sin(k * Math.PI * 2), h: 420 + 160 * Math.sin(k * Math.PI), rot: 360 * ease(k), arms: [170, 170], mouth: 'o' }; }
  if (t < RZ.dive1) { const k = ease(seg(t, RZ.loop1, RZ.dive1)); return { x: lerp(1460, rbX(RZ.dive1) - 40, k), h: lerp(420, 170, k), rot: 18 * Math.sin(Math.PI * k), arms: [170, 120], mouth: 'grin', dash: 1 }; }
  if (t < RZ.oops1) { const k = eout(seg(t, RZ.dive1, RZ.oops1)); return { x: lerp(rbX(RZ.dive1) - 40, rbX(RZ.dive1) + 260, k), h: lerp(170, 430, k), rot: -30 * Math.sin(Math.PI * k), arms: [170, 170], mouth: 'o', face: 1 }; }
  // turn back and get snagged on the wire (hp = hook point in world coords; height relative to the feet below it)
  const hh = feet(hp[0]) - hp[1] - 60;
  if (t < RZ.snag) { const k = ease(seg(t, RZ.oops1, RZ.snag)); return { x: lerp(rbX(RZ.dive1) + 260, hp[0] + 40, k), h: lerp(430, hh, k), rot: 0, arms: [150, 150], mouth: 'grin', flip: -1 }; }
  if (t < RZ.rel) { const k = seg(t, RZ.snag, RZ.snag + .5), strain = seg(t, RZ.snag + .6, RZ.rel); const px = hp[0] + 40 + 210 * ease(k) + 60 * strain + 18 * Math.sin(t * 13), ph = hh - 40 - 160 * ease(k) - 60 * strain; return { x: px, h: ph, rot: 28 + 6 * Math.sin(t * 11), arms: [170 + 6 * Math.sin(t * 20), 170 - 6 * Math.sin(t * 20)], mouth: t > RZ.brake ? 'shout' : 'o', snag: 1, legs: 1 }; }
  // slingshot to the carrier (slow-mo), then the stop
  const relX = hp[0] + 40 + 210 + 60, relH = hh - 40 - 160 - 60;
  if (t < RZ.grab) { const k = ease(seg(t, RZ.rel, RZ.grab)); return { x: lerp(relX, rbX(t) - 95, k), h: lerp(relH, 150, k) + 40 * Math.sin(Math.PI * k), rot: lerp(30, 10, k), arms: [170, 150], mouth: 'shout', dash: 1 }; }
  if (t < RZ.off0) { const k = seg(t, RZ.grab, RZ.stop); return { x: rbX(t) - 95, h: lerp(150, 0, ease(k)), rot: -8 * (1 - k), arms: [110, 110], mouth: t > LS('q3') && t < LE('q3') ? 'talk' : 'grin', stand: k > .9 ? 1 : 0, legsDown: 1 }; }
  const k = ease(seg(t, RZ.off0, RZ.off1)); return { x: STOPX - 95 - 200 * k, h: 0 + 1400 * k, rot: -20 * k, arms: [170, 170], mouth: 'grin', wink: k < .3 ? 1 : 0, op: 1 - seg(t, RZ.off1 - .2, RZ.off1) };
}
function E_rescue(t) {
  const D = sdur('rescue'), SLOW = t > RZ.slow0 && t < RZ.slow1;
  const bx = rbX(t), bux = busX(t), s = susuR(t);
  const cam = camK(t, [[0, [1450, .82, 1150, 540]], [RZ.arrive - .5, [1700, .92, 1190, 540], 1.0], [RZ.back0 - .2, [1640, 1.0, 1220, 540], .8], [RZ.loop1, [2000, .9, 1200, 540], 1.4],
    [RZ.dive1 - .3, [2420, 1.0, 1230, 540], .7], [RZ.snag - .5, [2420, .86, 1180, 560], .7], [RZ.bus0 + .4, [3120, .68, 1140, 540], 1.3], [RZ.brake, [3230, .7, 1150, 540], .9],
    [RZ.slow0 + .2, [GRABX - 60, .95, 1200, 540], 2.4], [RZ.grab, [STOPX + 80, 1.1, 1240, 540], .6], [LS('q3') + .4, [STOPX - 40, .98, 1220, 540], .9], [RZ.off0, [STOPX - 120, .9, 1200, 540], 1.0]]);
  const S = dhalaan(t, cam, {});
  let g = S.back;
  // two bamboo poles + the wire across the lane (action plane), pulled into a V while the dupatta is snagged
  { let w = ''; for (const x of [W25.x0, W25.x1]) { const y0 = G(x) + 10, [, wy] = wirePt(x === W25.x0 ? 0 : 1); w += `<rect x="${x - 12}" y="${wy - 20}" width="24" height="${y0 - wy + 20}" fill="#9a7a4a" stroke="${C.ink}" stroke-width="5"/><rect x="${x - 40}" y="${wy - 22}" width="80" height="14" fill="#6b5232"/>`; }
    const sn = t > RZ.snag && t < RZ.rel + .15; let hook = null;
    if (sn) { const ss = susuR(Math.min(t, RZ.rel)); const nx = ss.x - 60 * (ss.flip || 1), ny = G(ss.x) + 40 - ss.h - 300; hook = { x: lerp(hookPt()[0], nx, seg(t, RZ.snag, RZ.snag + .1)), y: lerp(hookPt()[1], ny, seg(t, RZ.snag, RZ.snag + .1)) }; }
    w += gali25wire(t, hook); if (t > RZ.rel && t < RZ.rel + .6) { /* the wire twangs */ const k = seg(t, RZ.rel, RZ.rel + .6); w = w.replace(/<polyline points="[^"]*" fill="none" stroke="#1d1d22" stroke-width="8"\/>$/, ''); const pts = [...Array(21)].map((_, i) => { const [x, y] = wirePt(i / 20); return `${x.toFixed(1)},${(y + 70 * Math.sin(i / 20 * Math.PI) * Math.cos(k * 30) * (1 - k)).toFixed(1)}`; }).join(' '); w += `<polyline points="${pts}" fill="none" stroke="#1d1d22" stroke-width="8"/>`; }
    g += layer(1, cam, w); }
  // Officer Gill at the zebra: steps out, palm up at the bus
  const gstep = ease(seg(t, LS('og2') - .3, LS('og2') + .4));
  g += kidL(cam, GL5 + 60 * gstep, officer, { t, move: on('og2', t) ? 'shout' : (t > RZ.stop + .5 ? 'thumbsUp' : (t > RZ.bus0 ? 'present' : 'idle')), mt: t, yaw: .55, expr: t > RZ.stop + .5 ? 'happy' : 'determined', amp: amp('OFFICER GILL') });
  // the bus (from the right), braking
  if (t > RZ.bus0) { const p = footY(cam, bux + 360, 30); g += bus(p.x, p.y, .62 * p.s, '#f2b631', { flip: 1, roll: bux / 60, board: 'CITY BUS' }); if (t > RZ.brake && t < RZ.grab + .6) g += dust(p.x - 300 * p.s, p.y, .5 + .5 * Math.sin(t * 7), 7, 90 * p.s); }
  // Baba runs down the lane
  if (t > RZ.babaIn) { const k = ease(seg(t, RZ.babaIn, RZ.hug - .2)), x = lerp(2200, STOPX - 230, k); g += kidL(cam, x, baba, { t, move: k < 1 ? 'run' : 'celebrate', mt: t, yaw: k < 1 ? Math.PI / 2 * .8 : .5, expr: k < 1 ? 'scared' : 'happy', speed: 1.3 }, 0, 110); }
  // Basim + the cycle
  const ped = 0, wob = t < RZ.grab ? 4 * Math.sin(t * 8) : (t < RZ.stop ? -10 * Math.sin((t - RZ.grab) * 20) * (1 - seg(t, RZ.grab, RZ.stop + .2)) : 0);
  if (t < RZ.hug) g += riderB(cam, bx, t, { rot: wob, ped, drag: t > 2 && t < RZ.grab ? 1 : 0, expr: t > RZ.stop + .3 ? 'surprised' : (on('bs3', t) ? 'shout' : 'scared'), amp: amp('BASIM'), wave: on('bs3', t), roll: warp(t) * BV });
  else { const p = footY(cam, STOPX + 30); g += cycle20(p.x, p.y, .8 * p.s, t, 0, 0, { can: 0 }); g += kidL(cam, STOPX - 120, basim, { t, move: 'celebrate', mt: t, yaw: .3, expr: 'happy' }); }
  // Susuman (pink dupatta), drawn last
  if (!(s.op <= 0)) {
    const sp = footY(cam, s.x, -s.h), sS = .56 * sp.s;
    let su = susuLight(sp.x, sp.y - 260 * sS, 300 * sp.s, .45, t);
    su += susuFlyD(sp.x, sp.y, sS, t, { flip: s.flip || 1, rot: s.rot, armL: s.arms[0], armR: s.arms[1], mouth: ['q1', 'q2', 'q3'].some(i => on(i, t)) ? 'talk' : s.mouth, amp: amp('QASIM'), wink: s.wink || 0, shades: s.face ? 0 : 1, look: s.back ? [-10, -4] : [10, -2], legL: s.legsDown ? 0 : -22 + 6 * Math.sin(t * 6), legR: s.legsDown ? 0 : 12 - 6 * Math.sin(t * 6), power: .9 });
    if (s.face) su += dupProp(sp.x + 10 * sS, sp.y - 520 * sS, .6 * sS / .56, t, { len: .6, rot: 160 + 20 * Math.sin(t * 9) });
    if (s.snag) { const ny = sp.y - 300 * sS * 1.8; su += `<path d="M${sp.x - 40 * sS},${sp.y - 330 * sS} L${sp.x - 120 * sS},${ny}" stroke="#ff4f9a" stroke-width="${30 * sS}" stroke-linecap="round"/>`; }
    if (s.dash) su += `<path d="M${sp.x - 330 * sS},${sp.y - 420 * sS} L${sp.x - 60 * sS},${sp.y - 200 * sS}" stroke="#ff4f9a" stroke-width="${26 * sS}" stroke-linecap="round" opacity=".5"/>`;
    if (t > RZ.grab && t < RZ.stop + .2) su += dust(sp.x, sp.y, seg(t, RZ.grab, RZ.stop + .2), 8, 100 * sp.s) + (Math.sin(t * 40) > 0 ? `<path d="M${sp.x},${sp.y} l${-90 * sp.s},${-30 * sp.s} M${sp.x + 20 * sp.s},${sp.y} l${-80 * sp.s},${10 * sp.s}" stroke="#ffd34a" stroke-width="${7 * sp.s}"/>` : '');
    g += `<g opacity="${(s.op ?? 1).toFixed(2)}">${su}</g>`;
  }
  g += S.front;
  // ---- FX + text
  if (t > .2 && t < RZ.arrive + .4) g += SH(560, hook2('SUUSUU-MAN AAYA!', t, .25, HY(60), 92, '#fff'), 0);
  if (t > RZ.wob0 && t < RZ.back0 + .3) g += SH(-600, T(540, HY(330), 72, 'DOL GAYA...', { fill: '#ff4f9a', shadow: '#000', op: seg(t, RZ.wob0, RZ.wob0 + .3) }));
  if (on('q2', t, .1, .4)) g += SH(560, hookBig('ULTI', 'UDAAN!', t, LS('q2') + .3, LS('q2') + .6, HY()));
  if (t > RZ.loop1 && t < RZ.dive1 - .5) g += SH(-600, T(540, HY(40), 80, 'AB SAMJHA!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.loop1, RZ.loop1 + .3) }));
  g += puff(t, RZ.dive1, .9, WIDE ? 1300 : 780, HY(520), 120, '#fff', 'OOPS!', 50, 6);
  g += puff(t, RZ.snag - .02, .9, WIDE ? 1250 : 760, HY(560), 140, '#fff27a', 'BOINGG!', 54, -6);
  if (t > RZ.snag + .2 && t < RZ.rel) { const ss = susuR(t), p = footY(cam, ss.x, -ss.h); g += `<g transform="translate(${clamp(p.x + 40, 260, 820)},${clamp(p.y - 330 * p.s - 40, 380, 1200)}) scale(${back(seg(t, RZ.snag + .2, RZ.snag + .5))}) rotate(-4)">${T(0, 0, 58, 'DUPATTA PHANS GAYA!', { fill: '#ff4f9a', shadow: '#000', sw: 8 })}</g>`; }
  if (on('bs3', t, .1, .3)) g += SH(560, T(540, HY(60), 100, 'AAGE BUS!', { fill: '#fff', shadow: C.red, op: seg(t, LS('bs3'), LS('bs3') + .2) }));
  if (t > RZ.bus0 && t < RZ.brake + .4) { const p = footY(cam, bux + 360, 30); g += `<g transform="translate(${clamp(p.x - 200, 260, 880)},${clamp(p.y - 420 * p.s, 380, 1150)})">${burst(0, 0, 100, '#fff', 'PAAAM!', 40, 6, seg(t, RZ.bus0, RZ.bus0 + .3) * (1 - seg(t, RZ.bus0 + 1.4, RZ.bus0 + 1.7)))}</g>`; }
  if (on('og2', t, .1, .3)) g += SH(-560, hookBig('BUS', 'ROKO!', t, LS('og2') + .3, LS('og2') + .6, HY())) + (() => { const wk = seg(t, LS('og2') - .3, LS('og2')) * (1 - seg(t, LS('og2') + .4, LS('og2') + .6)); return wk > 0 ? whistle(WIDE ? 1500 : 860, HY(380), 2.2 * wk, 1) : ''; })();
  if (t > RZ.brake && t < RZ.grab + .8) { const p = footY(cam, bux, 30); g += `<g transform="translate(${clamp(p.x, 260, 860)},${clamp(p.y - 470 * p.s, 380, 1150)}) scale(${back(seg(t, RZ.brake, RZ.brake + .25))})">${burst(0, 0, 150, '#fff27a', 'CHEEEEN!', 52, -6, 1 - seg(t, RZ.grab + .5, RZ.grab + .8))}</g>`; }
  g += puff(t, RZ.rel - .02, .7, WIDE ? 1300 : 760, HY(520), 120, '#ff4f9a', 'TOINGG!', 46, 6);
  if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.slow1 - .2, RZ.slow1)); g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.16 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k })); { const p = footY(cam, STOPX + 200); g += `<ellipse cx="${p.x}" cy="${p.y}" rx="${170 * p.s}" ry="${44 * p.s}" fill="none" stroke="${C.red}" stroke-width="8" opacity=".8"/>`; } }
  if (t > RZ.stop && t < RZ.hug + .6) g += SH(560, T(540, HY(40), 78, 'BAAL BAAL BACHE!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.stop, RZ.stop + .3) * (1 - seg(t, RZ.hug + .2, RZ.hug + .6)) }));
  if (on('q3', t, .1, .3)) g += `<g transform="translate(${WIDE ? 1350 : 800},${HY(260)}) scale(${back(seg(t, LS('q3'), LS('q3') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  g += puff(t, RZ.off0 + .2, .8, WIDE ? 1350 : 800, HY(300), 120, C.gold, 'SHOOOM!', 46, -6);
  if (t > RZ.hug) g += (() => { const p = footY(cam, STOPX - 200, -620); return heart(p.x, p.y - 30 * Math.sin(t * 3), .8 * p.s); })();
  g += flash(t, -.01, .2, .4) + flash(t, RZ.snag, .1, .3) + flash(t, RZ.rel, .12, .4, '#ffd6ea') + flash(t, RZ.stop, .1, .3);
  g = shake(g, Math.abs(t - RZ.snag) < .25 ? .8 : (Math.abs(t - RZ.stop) < .3 ? .7 : (t > RZ.brake && t < RZ.grab ? .15 : (Math.abs(t - RZ.rel) < .2 ? .5 : .03))), t);
  return g + capFor('rescue', t);
}

// ============ 6 AFTER — the kerb at the zebra crossing: Baba hugs Basim: "Basim! Tum theek ho?" — "Haan… ek sunehra hero aaya aur cycle rok di!" —
//   Ammar arrives with his toolbox, squeezes the brake lever: nothing — inset: "Brake ka taar toota hua hai! Abhi theek karta hoon." (spanner, TING) —
//   Officer Gill: "Cycle chalane se pehle brake check karo!" — Basim squeezes the lever, CHEEN, it works: "Ab roz check karunga!" ============
function E_after(t) {
  const D = sdur('after'), bb2 = on('bb2', t, .1, .2), bs4 = on('bs4', t, .1, .2), am2 = on('am2', t, .1, .2), og3 = on('og3', t, .1, .2), bs5 = on('bs5', t, .1, .2);
  const CX = STOPX - 40, BSX = STOPX - 250, BBX = STOPX - 430, GA = GL5 + 200;
  const cam = camK(t, [[0, [CX - 120, .95, 1170, 540]], [LS('bb2') - .2, [BSX - 60, 1.2, 1200, 540], .7], [LS('am2') - .5, [CX - 20, 1.08, 1190, 540], .8], [LS('og3') - .3, [CX + 160, 1.0, 1180, 540], .8], [LS('bs5') - .3, [CX - 60, 1.15, 1200, 540], .7]]);
  const S = dhalaan(t, cam, {});
  let g = S.back;
  // the bus pulls away (right), the traffic moves again
  { const k = ease(seg(t, .3, 4.0)), p = footY(cam, BUSSTOP + 360 + 1600 * k, 30); if (k < 1) g += bus(p.x, p.y, .62 * p.s, '#f2b631', { flip: 1, roll: k * 30, board: 'CITY BUS' }); }
  // Officer Gill on the zebra
  g += kidL(cam, lerp(GL5 + 60, GA, ease(seg(t, 0, 2.5))), officer, { t, move: t < 2.5 ? 'walk' : og3 ? 'talk' : (t > LE('og3') ? 'thumbsUp' : 'idle'), mt: t, yaw: -.4, expr: og3 ? 'determined' : 'happy', amp: amp('OFFICER GILL') });
  // the cycle + Ammar fixing it
  const aIn = eout(seg(t, LS('am2') - 1.6, LS('am2') - .1)), ax = lerp(BBX - 700, CX + 170, aIn), fix = seg(t, LE('am2') - .2, LE('og3') + .2);
  { const p = footY(cam, CX); g += cycle20(p.x, p.y, .8 * p.s, t, 0, 0, { can: 0 }); }
  if (aIn > 0) { g += kidL(cam, ax, ammar, { t, move: aIn < 1 ? 'walk' : (am2 ? 'talk' : (fix > 0 && fix < 1 ? 'point' : 'thumbsUp')), mt: t, yaw: aIn < 1 ? Math.PI / 2 * .7 : .5, expr: am2 ? 'neutral' : 'happy', amp: amp('AMMAR') }, 0, 110);
    const tb = footY(cam, ax + 90, 0); g += toolbox(tb.x, tb.y, .55 * tb.s, aIn >= 1 ? 1 : 0);
    if (fix > 0 && fix < 1) { const p = footY(cam, CX + 70, -170); g += spanner(p.x, p.y, .7 * p.s, 40 * Math.sin(t * 12)); } }
  // Basim + Baba
  g += kidL(cam, BBX, baba, { t, move: bb2 ? 'talk' : (t < LS('bb2') ? 'celebrate' : 'listen'), mt: t, yaw: .5, expr: 'happy', amp: amp('BABA') }, 0, 110);
  g += kidL(cam, BSX, basim, { t, move: bs4 ? 'talk' : (bs5 ? 'thumbsUp' : (t > LS('bs5') - .4 ? 'point' : 'idle')), mt: t, yaw: bs4 ? -.5 : .4, expr: bs4 ? 'happy' : (bs5 ? 'happy' : 'neutral'), amp: amp('BASIM') });
  g += S.front;
  if (bb2) g += SH(-560, hookBig('BASIM', 'SAFE HAI!', t, LS('bb2') + .4, LS('bb2') + .7, HY()));
  if (bs4) g += SH(560, hookBig('SUNEHRA', 'HERO!', t, LS('bs4') + 1.2, LS('bs4') + 1.5, HY()));
  // the brake close-up inset
  const ik = seg(t, LS('am2') - .1, LS('am2') + .3) * (1 - seg(t, LE('og3') + .9, LE('og3') + 1.3));
  if (ik > 0) { const cx = WIDE ? 1420 : 800, cy = WIDE ? VY0 + 420 : 720, r = 170; g += inset(cx, cy, r * back(ik), brakeCloseup(cx, cy, r, t, fix >= 1 ? 1 : 0), 'insBr') + T(cx, cy + r + 52, 42, fix >= 1 ? 'TAAR THEEK!' : 'TAAR TOOTA!', { fill: '#fff', shadow: fix >= 1 ? '#22a35a' : C.red, op: clamp(ik * 1.5) }); }
  g += puff(t, LE('og3') + .25, .7, WIDE ? 1420 : 800, HY(420), 80, '#fff', 'TING!', 40, 6);
  if (og3) g += SH(-560, hookBig('PEHLE', 'BRAKE CHECK!', t, LS('og3') + .6, LS('og3') + 1.0, HY()));
  if (t > LE('bs5')) g += puff(t, LE('bs5') + .05, .9, WIDE ? 1300 : 760, HY(560), 100, '#fff27a', 'CHEEN!', 40, -6);
  return g + flash(t, -.01, .2, .35) + capFor('after', t);
}

// ============ 7 SECRET — at the door: Mama holds up the dripping cape. Qasim strolls out of the blue door (dupatta back to Sakina behind his back):
//   "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Baba back up the lane: "Basim keh raha hai, laal kapde wala hero aaya tha!" — Mama looks from the
//   wet cape to Qasim: "Laal kapde wala? Ye wala laal kapda?" — "Achha? Mujhe to suusuu aayi thi!" — Sakina: "Mamaaa… mera project geela ho gayaaa…"
//   → Mama sighs and hands her the cape → wink: RAAZ SAFE! ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), bb3 = on('bb3', t, .1, .2), a6 = on('a6', t, .1, .2), q6 = on('q6', t), k3 = on('k3', t, .1, .3);
  const cam = camK(t, [[0, [HOMEX + 120, 1.1, 1240, 540]], [LS('kn') - .2, [HOMEX + 260, 1.22, 1250, 540], .6], [LS('bb3') - .3, [HOMEX + 380, 1.0, 1230, 540], .7], [LS('a6') - .2, [MMX + 120, 1.38, 1260, 540], .6], [LS('q6') - .2, [QX - 40, 1.3, 1255, 540], .5], [LS('k3') - .2, [SX, 1.2, 1245, 540], .6], [LE('k3') + .2, [HOMEX + 220, 1.08, 1240, 540], .8]]);
  const S = dhalaan(t, cam, {});
  let g = S.back;
  const give = seg(t, LE('k3') + .1, LE('k3') + .8), cryK = seg(t, LS('k3') - .1, LS('k3') + .3) * (1 - seg(t, LE('k3'), LE('k3') + .4)), end = t > LE('k3') + .5;
  // the balti (empty-ish now)
  { const p = footY(cam, MMX - 230, 10); g += soapBalti(p.x, p.y, .75 * p.s, t * .5); }
  const shaq = a6 || (t > LE('a6') && t < LS('q6') + .4);
  g += mamaL(cam, MMX, { t, look: a5 ? [14, 0] : (shaq ? [14, -2] : (cryK > .2 ? [16, 6] : [12, -6])), brow: a5 || shaq ? 1 : .4, amp: amp('MAMA'), blink: shaq ? 0 : blink(t, 2.8), tilt: shaq ? -8 : 3 });
  g += kidL(cam, SX, sakina, { t, move: cryK > .1 && !end ? 'cry' : (end ? 'present' : (bb3 || a6 ? 'scared' : 'idle')), mt: t, yaw: end ? .05 : -.4, expr: cryK > .1 && !end ? 'cry' : (end ? 'wink' : (a6 ? 'surprised' : 'smug')), amp: amp('SAKINA') });
  { const h = capeHand(cam, MMX, -40); if (give < 1) { const sp = footY(cam, SX + 40, -280); g += wetCape(lerp(h.x, sp.x, ease(give)), lerp(h.y, sp.y, ease(give)), .45 * h.s, t, 6 * Math.sin(t * 2)); } else { const sp = footY(cam, SX + 40, -280); g += wetCape(sp.x, sp.y, .45 * sp.s, t, 10 * Math.sin(t * 3)); } }
  g += cryFx(cam, SX, t, cryK);
  // Baba walks back up the lane
  const bIn = eout(seg(t, LS('bb3') - 1.4, LS('bb3') + .1)); if (bIn > 0) g += kidL(cam, lerp(HOMEX + 1100, QX + 230, bIn), baba, { t, move: bIn < 1 ? 'walk' : (bb3 ? 'talk' : 'listen'), mt: t, yaw: bIn < 1 ? -Math.PI / 2 * .7 : -.5, expr: 'happy', amp: amp('BABA') }, 0, 110);
  // Qasim out of the blue door
  const qOut = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(HOMEX, QX, qOut), qdy = lerp(-90, 0, qOut);
  g += Q(cam, qx, { t, flip: 1, look: kn ? [-14, -4] : (q6 ? [-12, -4] : (shaq ? [-10, 2] : [-10, -2])), mouth: kn || q6 ? 'talk' : (shaq ? 'o' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qOut > 0 && qOut < 1 ? walkK(t, 24) : 0, legR: qOut > 0 && qOut < 1 ? -walkK(t, 24) : 0, armR: 20, armL: kn ? 120 : (q6 ? 70 + 20 * Math.sin(t * 7) : 20), blink: shaq ? 0 : blink(t) }, { w: 110 }, qdy);
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (bb3) g += SH(560, hookBig('LAAL KAPDE', 'WALA HERO!', t, LS('bb3') + 1.4, LS('bb3') + 1.7, HY()));
  if (shaq) g += shaqMeter(lerp(.5, .95, seg(t, LS('a6'), LE('a6'))), seg(t, LS('a6') - .1, LS('a6') + .2) * (1 - seg(t, LS('q6') + .2, LS('q6') + .5)), t) + SH(560, T(540, HY(60), 92, 'MAMA KO SHAQ!', { fill: '#fff', shadow: C.red, op: seg(t, LS('a6') + .5, LS('a6') + .8) }));
  if (q6 && t > LS('q6') + .5) g += hookBig('SUUSUU', 'BREAK!', t, LS('q6') + .5, LS('q6') + .8, HY());
  if (k3) g += SH(560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, LS('k3'), LS('k3') + .3))})">${burst(0, 0, 200, '#7fd0ff', 'BUAAAA!', 80, 6, 1)}</g>`);
  if (cryK > .2 && !end) g += violin(150, HY(380), t, cryK);
  const wk = LE('k3') + .7;
  if (t > wk) g += puff(t, wk, 1.0, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'WINK!', 50, 6) + T(540, HY(80), 92, 'SHHH... RAAZ SAFE!', { fill: C.gold, shadow: '#000', op: clamp((t - wk) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN…": the rasoi: the pressure cooker on the stove whistles non-stop, steam jets out, the lid bulges —
//   Sakina at the door: "Mama! Cooker phatne wala hai!" (Ep 26 "Cooker Ki Seeti") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 20 * t, z: 1.05 + .07 * t };
  let g = rasoi(t, cam);
  const z = cam.z, ox = cam.x, X = v => 540 + (v - 540) * z - ox, Y = v => 960 + (v - 960) * z;
  g += stove(X(470), Y(1180), z, t, 1);
  const wh = Math.sin(t * 9) > 0 ? 1 : .3, bulge = .4 + .4 * seg(t, .5, D);
  g += cooker(X(320), Y(1132), .95 * z, t, { whistle: wh, bulge });
  g += steamJet(X(320), Y(1132) - (300 + 30 * bulge) * z, z, t, 1) + steamJet(X(500), Y(1132) - 230 * z, .7 * z, t + .3, .8, -.3);
  g += sakina({ x: X(880), y: Y(1240), s: SKR * z * .95, t, move: on('ck', t) ? 'shout' : 'scared', mt: t, yaw: -.6, expr: 'scared', amp: amp('SAKINA') });
  g += `<g transform="translate(${X(250)},${Y(740)}) scale(${back(seg(t, .1, .35))})">${burst(0, 0, 130 + 10 * Math.sin(t * 30), '#fff', 'SEETIII!', 46, -6, 1)}</g>`;
  // near foreground (fast parallax, blurred): a steel patila + a hanging ladle
  { const fx = -1.7 * ox; g += `<g filter="url(#dof4)" opacity=".95"><g transform="translate(${-80 + fx},${1560 + 30 * (z - 1)}) scale(${1.6 * z})"><path d="M-160,-150 h320 l-20,170 q-140,40 -280,0z" fill="#c9d1d8" stroke="${C.ink}" stroke-width="8"/><path d="M-180,-150 h360" stroke="#8a939b" stroke-width="16"/></g><g transform="translate(${1080 + fx},${-40})"><path d="M0,0 v420" stroke="#8a939b" stroke-width="18"/><ellipse cx="0" cy="470" rx="70" ry="50" fill="#b9c2ca" stroke="${C.ink}" stroke-width="6"/></g></g>`; }
  g += vig(.35);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += SH(560, `<g transform="translate(540,${HY(250)}) scale(${back(seg(t, 1.0, 1.3))}) rotate(3)">${T(0, 0, 96, 'COOKER KI SEETI!', { fill: '#fff', shadow: C.red, sw: 10 })}</g>`);
  g = shake(g, t < .3 ? .6 : .12, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina + Basim ============
const NV = 3.29;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 84, 'CYCLE SE PEHLE', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 100, 88, 'BRAKE CHECK KARO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'dhalaan par dheere chalo', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 110 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + basim({ x: x + 140 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t + 1, yaw: -.2, expr: 'happy' });
}
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(780, 1250, 200, .7) + friendsCard(780, 1250, .95, t), { f: '' });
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
  g += shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(720, 1000, 170, .7) + friendsCard(720, 1000, .78, t);
  const lk = LS('n3') + NV;
  g += lessonCard(t, 960, 130, .9);
  if (t > lk) g += `<g transform="translate(470,140) scale(${back(seg(t, lk, lk + .3))}) rotate(-3)">${T(0, 0, 76, 'LIKE aur SUBSCRIBE', { shadow: '#000' })}${T(0, 86, 70, 'KARO!', { fill: C.gold, shadow: C.red })}</g>`;
  const bk = back(seg(t, lk - .2, lk + .3));
  g += `<g opacity="${clamp(bk).toFixed(2)}"><rect x="1010" y="230" width="800" height="450" rx="26" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/><circle cx="1410" cy="870" r="140" fill="#000" opacity=".28" stroke="#fff" stroke-width="6" stroke-dasharray="26 14"/></g>`;
  let sp = ''; for (let i = 0; i < 7; i++) { const x = ((i * 257 + t * 60) % 2100) - 90, y = 120 + (i * 151) % 850; sp += `<path d="M${x},${y - 30} L${x + 8},${y} L${x},${y + 30} L${x - 8},${y}Z M${x - 30},${y} L${x},${y - 8} L${x + 30},${y} L${x},${y + 8}Z" fill="${C.gold}" opacity=".7"/>`; }
  return g + sp;
}
