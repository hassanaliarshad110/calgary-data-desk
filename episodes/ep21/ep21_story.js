// ======================= EPISODE 21 — "Lift Mein Phanse" (scenes) =======================
// The winter-sale mall. Dadi and Basim took the glass lift down with the shopping bags; it jolted to a stop between floors 3 and 2.
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
const S0 = id => TL.scenes.find(s => s.id === id).start;
const flick = t => (Math.sin(t * 37) > .3 || Math.sin(t * 11) > .6) ? 1 : .3;
function cryFxM(cam, x, t, k, s = 1) {
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, FL - 395 * SKR * 1.18 * s), fl = proj(1, cam, x, FL);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
function powerBar(p, y, k = 1, low = 0) {
  if (k <= 0) return '';
  return `<g opacity="${clamp(k).toFixed(2)}"><rect x="140" y="${y}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, y + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${y + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${y + 89}" width="${692 * clamp(p)}" height="36" rx="18" fill="${p < .45 ? (Math.sin(ABS * 18) > 0 ? '#ff3b30' : '#ff9a3a') : (p > .99 ? '#ff3b30' : C.gold)}"/>${T(540, y + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, y + 107, .7)}</g>`;
}
// world timing of the stuck cabin (atrium coords): stuck = FL + 520; the cutaway uses cy (cabin top) 380 = stuck, -980 = floor 3
const atCY = cy => FL + 520 * (cy + 980) / 1360;
const LIGHTS_OUT = () => S0('why') + LS('b2') - .5;
const fullDark = () => ABS > LIGHTS_OUT() ? 0 : flick(ABS);
// people inside the cabin for the atrium tower (world coords)
function cabinPeople(cy, t, o = {}) {
  return dadi({ x: LX - 120, y: cy, s: SKR * .86, t, move: o.dMove || 'scared', mt: t, yaw: .3, expr: o.dExpr || 'scared', amp: amp('DADI') }) + bag(LX - 40, cy - 110, .8, '#e76f51', -6)
    + basim({ x: LX + 120, y: cy, s: SKR * .86, t, move: o.bMove || 'scared', mt: t, yaw: -.3, expr: o.bExpr || 'scared', amp: amp('BASIM') });
}
// cutaway inset (Dadi + Basim in the dark cabin)
function liftInset(t, k, cx, cy, r, label, id, o = {}) {
  if (k <= 0) return '';
  const c = { x: 540, y: 1000, z: .9 }, cyc = 380 + 10 * Math.sin(t * 30) * (o.jolt || 0), fl = o.fl ?? 0;
  const CB = cutCabin(t, c, { cy: cyc, fl, alarm: o.alarm || 0, bellRing: o.bellRing });
  let sub = cutBack(t, c) + cutMid(t, c, { cy: cyc }) + CB.back + atC(c, 400, cyc + 1110, dadi, { s: SKR * .92, t, move: 'scared', mt: t, yaw: .2, expr: 'scared' }) + atC(c, 640, cyc + 1110, basim, { s: SKR * .92, t, move: o.bMove || 'scared', mt: t, yaw: -.2, expr: 'scared', amp: amp('BASIM') }) + CB.front + cutFront(t, c);
  if (fl < .5) sub += `<rect x="-2000" y="-2000" width="5000" height="5000" fill="#0b0d16" opacity=".25"/>`;
  const kk = back(k);
  return inset(cx, cy, r * kk, `<g transform="translate(${cx},${cy}) scale(${(r / 560).toFixed(3)}) translate(-540,-1000)">${sub}</g>`, id) + (label ? T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) }) : '');
}

// ============ 1 COLD OPEN (0 s) — the shaft cutaway (Ep 20 flash): the cabin JOLTS and stops between floors 3 and 2, the bulb flickers —
//   Basim: "Lift ruk gayi! Bachao!" — Dadi: "Haaye! Ye to do manzilon ke beech mein atak gayi!" — Basim runs to the door: "Main darwaza khol
//   deta hoon!" (prises it) — Dadi pulls him back: "Nahi Basim! Darwaze ko haath mat lagao!" — the camera pulls back: hanging in the dark shaft ============
function E_cold(t) {
  const D = sdur('cold');
  const jolt = t < .55 ? 1 : (Math.abs(t - 3.3) < .25 ? .6 : .08);
  const cy = 380 + 16 * Math.sin(t * 40) * jolt - (t < .55 ? 30 * (1 - t / .55) : 0);
  const fl = flick(t);
  const pry = seg(t, LS('b1') + .9, LE('b1') + .2) * (1 - seg(t, LS('dd2') + .4, LS('dd2') + 1.0));
  const bx = t < LS('b1') + .2 ? 650 : (t < LS('dd2') + .3 ? lerp(650, 740, ease(seg(t, LS('b1') + .2, LS('b1') + .8))) : lerp(740, 620, ease(seg(t, LS('dd2') + .3, LS('dd2') + 1.0))));
  const dx = t < LS('dd2') ? 400 : lerp(400, 500, ease(seg(t, LS('dd2'), LS('dd2') + .7)));
  const pull = seg(t, LE('dd2') - .9, D);
  let c = { x: 540, y: 960, z: 1 };
  c = lerpCam(c, { x: 540, y: 1000, z: 1.12 }, ease(seg(t, .2, 1.6)));
  c = lerpCam(c, { x: 470, y: 1060, z: 1.3 }, ease(seg(t, LS('dd1') - .2, LS('dd1') + .6)) * (1 - ease(seg(t, LS('b1') - .2, LS('b1') + .5))));
  c = lerpCam(c, { x: 690, y: 1080, z: 1.38 }, ease(seg(t, LS('b1') - .2, LS('b1') + .6)) * (1 - ease(seg(t, LS('dd2') + .2, LS('dd2') + 1.0))));
  c = lerpCam(c, { x: 540, y: 1180, z: .74 }, ease(pull));
  c = { x: c.x, y: c.y, z: c.z, px: 540, py: 960 };
  const CB = cutCabin(t, c, { cy, fl, doorGap: pry });
  let g = cutBack(t, c) + cutMid(t, c, { cy, fl });
  g += CB.back;
  // Dadi (bags) + Basim
  const dMove = on('dd2', t) ? 'shout' : (on('dd1', t) ? 'talk' : 'scared');
  g += atC(c, dx, cy + 1110, dadi, { s: SKR * .92, t, move: dMove, mt: t, yaw: on('dd2', t) ? -.4 : .2, expr: on('dd2', t) ? 'angry' : 'scared', amp: amp('DADI') });
  { const p = cP(c, dx + 70, cy + 1000); g += bag(p.x, p.y, .7 * p.s, '#e76f51', 8 * Math.sin(t * 6)) + bag(p.x + 50 * p.s, p.y + 10 * p.s, .6 * p.s, '#2a9d8f', -6); }
  const bMove = on('bs', t) ? 'shout' : (t > LS('b1') && t < LS('b1') + .6 ? 'run' : (pry > 0 ? 'present' : 'scared'));
  g += atC(c, bx, cy + 1110, basim, { s: SKR * .92, t, move: bMove, mt: t, yaw: pry > 0 ? -.9 : -.2, expr: on('bs', t) ? 'shout' : (pry > 0 ? 'determined' : 'scared'), amp: amp('BASIM') });
  g += CB.front + cutFront(t, c);
  if (fl < 1) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#0b0d16" opacity=".22"/>`;
  g += vig(.6);
  // jolt FX
  if (t < .3) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.15 * (1 - t / .3)).toFixed(2)}"/>`;
  if (t > .05 && t < 1.2) { const p = cP(c, 540, cy - 30); g += `<g transform="translate(${clamp(p.x + 220, 260, 820)},${clamp(p.y + 60, 420, 1200)}) scale(${back(seg(t, .05, .3))})">${burst(0, 0, 130, '#fff27a', 'DHADAK!', 48, -6, 1 - seg(t, .9, 1.2))}</g>`; }
  g += hook0('LIFT', 'RUK GAYI!', t, 2.3);
  if (on('dd1', t)) g += hookBig('DO MANZILON', 'KE BEECH!', t, LS('dd1') + .6, LS('dd1') + .9, HY());
  if (pry > .05 && t < LS('dd2')) { const p = cP(c, 808, cy + 600); g += marker(p.x, p.y, 120 * p.s, t, C.red, 'KHATRA!'); }
  if (on('dd2', t)) g += hookBig('DARWAZA', 'MAT CHHOO!', t, LS('dd2') + .2, LS('dd2') + .5, HY());
  if (pull > .4) { const a = seg(pull, .4, .8); const p3 = cP(c, 540, SL3), p2 = cP(c, 540, SL2); g += T(clamp(p3.x - 330, 200, 880), p3.y - 30, 58, 'MANZIL 3', { fill: '#fff', shadow: '#2f7fd6', op: a }) + T(clamp(p2.x - 330, 200, 880), p2.y - 30, 58, 'MANZIL 2', { fill: '#fff', shadow: '#2f7fd6', op: a }); }
  g = shake(g, t < .45 ? 1 * (1 - t / .45) : (Math.abs(t - 3.3) < .2 ? .4 : .03), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — the winter-sale mall atrium, floor 3. Wide reveal: the glass lift hangs between floors, the display blinks "2!" —
//   Sakina: "Mama! Dadi aur Basim lift mein phans gaye!" — Mama: "Haaye! Lift to beech mein ruk gayi hai!" — Baba at the call button:
//   "Main button dabata hoon!" TAK TAK TAK TAK… nothing: "Arre! Ye to chal hi nahi raha!" — Ammar mistri (hard hat, toolbox) runs in:
//   "Bijli ka jhatka laga hai! Main control room jaata hoon!" and runs off — inset: inside, the light dies: Basim: "Andar to andhera ho gaya!" ============
const FAM = { qasim: 360, sakina: 560, mama: 790, baba: 1010 };
function E_why(t) {
  const D = sdur('why'), k0 = on('k0', t, .1, .2), a1 = on('a1', t, .1, .2), bb1 = on('bb1', t, .1, .2), bb2 = on('bb2', t, .1, .2), am1 = on('am1', t, .1, .3), b2 = on('b2', t, .1, .3);
  const mash0 = LE('bb1') + .05, mash1 = LS('bb2') - .1, mashing = t > mash0 && t < mash1;
  const cam = camMLK(t, [[0, [1250, .55, 1080]], [.15, [1150, .6, 1100], 2.4], [LS('a1') - .3, [800, .98, 1260], .7], [LS('bb1') - .3, [1060, 1.12, 1280], .6], [LS('bb2') + .3, [1150, .72, 1150], .9], [LS('am1') - .5, [700, .92, 1250], .7], [LE('am1') - .6, [950, .7, 1140], 1.0]]);
  const lightsOut = ABS > LIGHTS_OUT(), fl = lightsOut ? 0 : flick(ABS);
  const cyW = FL + 520 + 8 * Math.sin(t * 3);
  const A = atrium(t, cam, { cy: cyW, fl, inner: cabinPeople(cyW, t, { bMove: on('b2', t) ? 'shout' : 'scared' }), disp: lightsOut ? '--' : '2!', dispOn: Math.sin(t * 8) > -.3 ? 1 : .2, lit: mashing ? (Math.sin(t * 30) > 0 ? 1 : 0) : 0 });
  let g = A.back + A.tower;
  // Ammar runs in from the left, stops, shouts, runs back out
  const aIn = seg(t, LS('am1') - 1.2, LS('am1') - .1), aOut = seg(t, LE('am1') - .2, LE('am1') + 1.4);
  if (t > LS('am1') - 1.3 && aOut < 1) {
    const ax = aOut > 0 ? lerp(640, -300, ease(aOut)) : lerp(-300, 640, ease(aIn));
    g += atM(cam, ax, ammar, { s: SKR * 1.02, t, move: aIn < 1 || aOut > 0 ? 'run' : 'shout', mt: t, yaw: aOut > 0 ? -Math.PI / 2 * .8 : (aIn < 1 ? Math.PI / 2 * .8 : .4), expr: 'determined', amp: amp('AMMAR'), speed: 1.3 }, { w: 110 });
    if (aIn < 1 || aOut > 0) { const p = pM(cam, ax); g += dust(p.x + (aOut > 0 ? 60 : -60), p.y, (t * 3) % 1, 5, 50 * p.s); }
    { const p = pM(cam, ax + (aOut > 0 ? -70 : 70), FL - 120); g += `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})"><rect x="-55" y="-40" width="110" height="70" rx="8" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-40 q30,-30 60,0" stroke="${C.ink}" stroke-width="6" fill="none"/></g>`; }
  }
  // family on floor 3
  g += QM(cam, FAM.qasim, { t, look: [14, -6], mouth: 'o', brow: .9, armL: 20, armR: 20, blink: blink(t), tilt: 3 * Math.sin(t * 2) });
  g += atM(cam, FAM.sakina, sakina, { s: SKR, t, move: k0 ? 'point' : 'scared', mt: t, yaw: k0 ? .7 : .4, expr: 'scared', amp: amp('SAKINA') });
  g += mamaM(cam, FAM.mama, { t, look: a1 ? [14, 2] : [16, -4], brow: a1 ? 1 : .6, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a1 ? 5 * Math.sin(t * 4) : 0 });
  const bbx = FAM.baba + (mashing ? 10 * Math.sin(t * 30) : 0);
  g += atM(cam, bbx, baba, { s: SKR, t, move: bb1 ? 'talk' : (mashing ? 'punch' : (bb2 ? 'holdHead' : 'scared')), mt: mashing ? t * 2.5 : t, yaw: mashing || bb1 ? .9 : .4, expr: bb2 ? 'surprised' : (mashing ? 'determined' : 'scared'), amp: amp('BABA') }, { w: 110 });
  g += A.front;
  // FX + text
  if (t < .25) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.5 * (1 - t / .25)).toFixed(2)}"/>`;
  if (t < LS('a1')) { const p = scr(cam, LX, FL + 140); g += marker(p.x, p.y, 380 * p.s, t, C.red, t > .5 ? 'LIFT ATKI!' : ''); }
  if (k0) g += hookBig('DADI + BASIM', 'LIFT MEIN!', t, LS('k0') + .3, LS('k0') + .6, HY());
  if (mashing) { const p = scr(cam, LX - LW - 90, FL - 520); const k = Math.floor((t - mash0) / .28); g += `<g transform="translate(${clamp(p.x, 200, 880)},${clamp(p.y - 80, 380, 1200)}) scale(${(.8 + .25 * ((t - mash0) % .28 < .1 ? 1 : 0)).toFixed(2)}) rotate(${(k % 2 ? 8 : -8)})">${burst(0, 0, 100, '#fff27a', 'TAK!', 50, 0, 1)}</g>`; }
  if (bb2) g += hookBig('BUTTON', 'BEKAAR!', t, LS('bb2') + .4, LS('bb2') + .7, HY());
  if (am1) g += hookBig('BIJLI KA', 'JHATKA!', t, LS('am1') + .2, LS('am1') + .5, HY());
  if (ABS > LIGHTS_OUT() && ABS < LIGHTS_OUT() + .3) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#000" opacity="${(.4 * (1 - (ABS - LIGHTS_OUT()) / .3)).toFixed(2)}"/>`;
  g += liftInset(t, seg(t, LS('b2') - .6, LS('b2') - .3) * (1 - seg(t, D - .3, D)), WIDE ? 1340 : 820, WIDE ? VY0 + 420 : 640, 170, 'ANDAR ANDHERA!', 'insW', { fl: ABS > LIGHTS_OUT() ? 0 : 1, bMove: b2 ? 'shout' : 'scared' });
  return g + capFor('why', t);
}

// ============ 3 GAG — floor 3, by the balustrade: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (13 BAAR) → "Abhi nahi Qasim! Sab
//   yahin ruko!" → Sakina's crying act: "Mamaaa… mujhe bahut dar lag raha haiii… gale lagaooo…" (fountain tears) → Mama: "Achha achha, ro mat!
//   Idhar aao!" — she hugs Sakina, her back to Qasim → over Mama's shoulder Sakina winks: "Jaa jaldi!" → Qasim zips off towards the WC sign ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k1 = on('k1', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k1'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), hug = seg(t, a4s + .3, a4s + 1.1);
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const MX = 640, QX = 380, SX = 900;
  let cam = camML(QX + 160, 1.18, 1330);
  cam = lerpCam(cam, camML(QX + 160, 1.4, 1360), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camML(SX - 60, 1.38, 1360), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, camML(QX + 260, 1.02, 1310), ease(seg(t, a4s + .3, a4s + 1.3)));
  const fl = 0, cyW = FL + 520;
  const A = atrium(t, cam, { cy: cyW, fl, inner: cabinPeople(cyW, t), disp: '--', dispOn: 1, wall: `<g transform="translate(-260,${FL - 700})"><rect x="-120" y="-50" width="240" height="100" rx="16" fill="#3a86ff" stroke="${C.ink}" stroke-width="6"/>${T(-20, 22, 60, 'WC', { sw: 0, ls: 4 })}<path d="M50,-20 l50,20 l-50,20" stroke="#fff" stroke-width="10" fill="none" transform="scale(-1,1) translate(-120,0)"/></g>` });
  let g = A.back + A.tower;
  // Baba in the background at the call panel (still trying)
  g += atM(cam, 1170, baba, { s: SKR, t, move: 'holdHead', mt: t, yaw: .9, expr: 'surprised' }, { w: 110 });
  // Mama: talks to Qasim → turns to Sakina → hugs her (back to Qasim)
  const mx = lerp(MX, SX - 160, ease(seg(t, a4s + .2, a4s + 1.0)));
  g += mamaM(cam, mx, { t, look: pf || a2 ? [-14, 2] : (cryK > .2 || hug > 0 ? [16, 6] : [-14, -4]), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? -6 : (hug > 0 ? 12 : 0), blink: blink(t, 2.7) });
  // Sakina: crying act → in the hug, grin + wink over Mama's shoulder
  const grin = t > a4s + 1.2;
  g += atM(cam, SX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? -.1 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') });
  if (hug > 0) { const p = pM(cam, SX - 70, FL - 300); g += `<path d="M${p.x - 60 * p.s},${p.y} q${50 * p.s},${-40 * p.s} ${120 * p.s},0" stroke="#1f7a78" stroke-width="${26 * p.s}" fill="none" stroke-linecap="round" opacity="${hug.toFixed(2)}"/>`; }
  g += cryFxM(cam, SX, t, cryK);
  // Qasim (wobbling legs) → zips off to the left (towards the WC sign)
  const dd = Math.sin(t * 16);
  let qx = QX; if (zip > 0) qx = lerp(QX, -420, eout(zip));
  if (zip < .97) g += `<g opacity="${(1 - seg(zip, .8, .97)).toFixed(2)}">` + QM(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [12, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }) + '</g>';
  if (zip > 0 && zip < .9) { const p = pM(cam, qx, FL - 150); g += speed(p.x + 40, p.y, -1, .8, 5); }
  g += A.front;
  g += tally(13, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('ABHI', 'NAHI!', t, LS('a2') + .4, LS('a2') + .7, HY());
  if (k1) g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('MAMA KI', 'JHAPPI!', t, a4s + .4, a4s + .7, HY());
  if (grin && t > LE('a4') + .2 && t < LE('jj') + .3) g += T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LE('a4') + .2, LE('a4') + .5) });
  if (zip > .7) g += burst(WIDE ? 300 : 200, 900, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D));
  g += liftInset(t, seg(t, .3, .7) * (1 - seg(t, k1s - .4, k1s)), WIDE ? 1340 : 830, WIDE ? VY0 + 400 : 650, 160, 'ANDHERE MEIN ATKE!', 'insG', { fl: 0 });
  return g + capFor('gag', t);
}

// ============ 4 POWER — the mall washroom corridor: the WC door glows gold, FLUUSH, SUUSUU POWER bar, narrator line, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 330, y: -40, z: lerp(.95, 1.32, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = corridorWC(t, cam, { open, glow });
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
  if (t > .6 && open < 1) g += powerBar(p, by, seg(t, .6, .8) * (1 - open));
  if (t > 1.4 && open === 0) g += liftInset(t, seg(t, 1.4, 1.7), WIDE ? 1340 : 830, WIDE ? VY0 + 600 : 1000, 170, 'DADI KHATRE MEIN!', 'insP', { fl: 0, jolt: .3 });
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  0–2.9 atrium: Susuman streaks across the void and dives down past the tower — "Dadi, Basim! Main aa raha hoon!" · 2.9 cutaway: he flies up
//  the dark shaft under the cabin · "Ek… do… teen… UTHAO!" — 5.3 the cabin rises · "Lift upar ja rahi hai!" · ESCALATION 9.0 TWANG: the brake
//  slips, the cabin DROPS onto him (slow-mo) — "Haaye! Neeche gir rahi hai!" · 11.6 THUD, caught, but sinking — "Uff! Bahut bhaari hai!" (power
//  bar drains) · "Basim! Wo peeli ghanti dabao!" — 16.5 Basim presses the yellow ALARM bell: TRRRING · control room: Ammar — "Ghanti baji! Emergency
//  brake lagata hoon!" — 21.7 KLANK, the clamps bite · "Ab upar chalo!" — 23.4 WHOOSH up to floor 3, DING · Susuman slips away · atrium: Ammar
//  with the key — "Darwaza main kholta hoon! Aaram se bahar aao." — doors open, Dadi + Basim out, hugs — Ammar: the lesson · the mall's big
//  screen: Daniel + Amara ============
const RZ = { dive: 1.2, cut: 2.9, under: 3.7, lift0: 5.3, lift1: 8.7, twang: 9.0, slow0: 9.2, catchT: 11.6, bell: 16.55, ctl0: 16.9, lever: 21.6, klank: 21.7, ctl1: 22.1, up0: 23.4, up1: 26.2, ding: 26.35, away: 26.6, atr: 27.0, key: 29.4, open0: 30.75, open1: 31.6, out0: 31.4, out1: 33.0, tv: 38.9 };
function cabCY(t) {   // cutaway cabin top through the rescue
  if (t < RZ.lift0) return 380;
  if (t < RZ.lift1) return 380 - 170 * ease(seg(t, RZ.lift0, RZ.lift1)) * (RZ.lift1 - RZ.lift0);
  const top = 380 - 170 * (RZ.lift1 - RZ.lift0);
  if (t < RZ.twang) return top + 6 * Math.sin(t * 50);
  if (t < RZ.catchT) { const u = seg(t, RZ.twang, RZ.catchT); return top + 560 * u * u; }
  const caught = top + 560;
  if (t < RZ.lever) return caught + 70 * ease(seg(t, RZ.catchT + .3, RZ.lever));
  if (t < RZ.up0) return caught + 70;
  return lerp(caught + 70, -980, ease(seg(t, RZ.up0, RZ.up1)));
}
function E_rescue(t) {
  const D = sdur('rescue');
  const SLOW = t > RZ.slow0 && t < RZ.catchT;
  let g = '';
  const fl = 0, cyc = cabCY(t);
  // SUUSUU power level (drains under the falling cabin, refills once the brake holds)
  const pw = t < RZ.catchT ? 1 : (t < RZ.lever ? lerp(1, .32, seg(t, RZ.catchT, RZ.catchT + 3.5)) : lerp(.32, 1, ease(seg(t, RZ.klank, RZ.klank + 1.0))));
  if (t < RZ.cut) {
    // ---- atrium: the streak + dive
    const cam = camMLK(t, [[0, [900, .55, 1050]], [.5, [1250, .55, 1100], 2.2]]);
    const A = atrium(t, cam, { cy: FL + 520, fl, inner: cabinPeople(FL + 520, t), disp: '--' });
    g += A.back + A.tower;
    g += mamaM(cam, 470, { t, look: [14, 0], brow: .6, blink: blink(t, 2.8), tilt: -10 }) + atM(cam, 380, sakina, { s: SKR, t, move: 'idle', mt: t, yaw: .5, expr: 'smug' }) + atM(cam, 1060, baba, { s: SKR, t, move: 'scared', mt: t, yaw: .9, expr: 'scared' }, { w: 110 });
    const k = eout(seg(t, 0, RZ.dive)), k2 = ease(seg(t, RZ.dive, RZ.cut));
    const sx = t < RZ.dive ? lerp(-300, LX - 520, k) : lerp(LX - 520, LX - 60, k2), sy = t < RZ.dive ? lerp(FL - 900, FL - 420, k) : lerp(FL - 420, FL + FH + 600, k2);
    const p = scr(cam, sx, sy);
    g += `<path d="M${p.x - (t < RZ.dive ? 420 : 60)},${p.y - (t < RZ.dive ? 200 : 420)} L${p.x},${p.y - 120}" stroke="${C.gold}" stroke-width="28" stroke-linecap="round" opacity=".55"/>`;
    g += susuFly(p.x, p.y, .5 * p.s / .55 * .9, t, { rot: t < RZ.dive ? 70 : 160, flip: 1, armL: 170, armR: 170, mouth: on('q1', t) ? 'talk' : 'grin', amp: amp('QASIM') });
    g += A.front;
    if (t > .15 && t < RZ.dive) g += hook2('SUUSUU-MAN AAYA!', t, .2, HY(60), 92, '#fff');
    if (on('q1', t)) g += hookBig('MAIN AA', 'RAHA HOON!', t, LS('q1') + .3, LS('q1') + .6, HY());
    return g + capFor('rescue', t);
  }
  if (t < RZ.atr) {
    // ---- cutaway: under the cabin
    const camY = cyc + 1100 + (t < RZ.under ? 400 * (1 - ease(seg(t, RZ.cut, RZ.under))) : 0);
    let c = { x: 540, y: camY, z: .78 };
    c = lerpCam(c, { x: 560, y: cyc + 1000, z: 1.05 }, ease(seg(t, LS('dd4') - .3, LS('dd4') + .5)) * (1 - ease(seg(t, RZ.bell + .3, RZ.bell + .9))));
    c = lerpCam(c, { x: 540, y: cyc + 1000, z: .7 }, ease(seg(t, RZ.up0 - .2, RZ.up0 + .6)));
    c = { x: c.x, y: c.y, z: c.z };
    const alarm = t > RZ.bell ? 1 : 0, bellRing = t > RZ.bell && t < RZ.ctl1;
    const glowIn = t > RZ.under ? .35 : 0;     // his gold glow seeps into the dark cabin
    const CB = cutCabin(t, c, { cy: cyc, fl: glowIn, alarm, bellRing, emergency: t > RZ.lever, btn: t > RZ.up1 ? 1 : -1 });
    g += cutBack(t, c) + cutMid(t, c, { cy: cyc, brake: ease(seg(t, RZ.lever, RZ.klank + .1)), brakeSnap: t > RZ.twang && t < RZ.lever });
    g += CB.back;
    // inside: Dadi + Basim (Basim jumps to the bell)
    const bxi = t < RZ.bell - .8 ? 640 : lerp(640, 690, ease(seg(t, RZ.bell - .8, RZ.bell - .2)));
    const fallK = t > RZ.twang && t < RZ.catchT + .2;
    g += atC(c, 400, cyc + 1110 - (fallK ? 40 * Math.sin(seg(t, RZ.twang, RZ.catchT) * Math.PI) : 0), dadi, { s: SKR * .92, t, move: on('dd4', t) ? 'point' : (on('dd3', t) ? 'shout' : (on('b3', t) ? 'idle' : 'scared')), mt: t, yaw: on('dd4', t) ? -.6 : .2, expr: on('b3', t) ? 'happy' : (t > RZ.up1 ? 'happy' : 'scared'), amp: amp('DADI') });
    g += atC(c, bxi, cyc + 1110 - (t > RZ.bell - .4 && t < RZ.bell + .3 ? 60 * Math.sin(seg(t, RZ.bell - .4, RZ.bell + .3) * Math.PI) : 0) - (fallK ? 50 * Math.sin(seg(t, RZ.twang, RZ.catchT) * Math.PI) : 0), basim, { s: SKR * .92, t, move: t > RZ.bell - .4 && t < RZ.bell + .5 ? 'jump' : (on('b3', t) ? 'celebrate' : (t > RZ.up1 ? 'celebrate' : 'scared')), mt: t, yaw: t > RZ.bell - .9 && t < RZ.bell + .6 ? -.9 : -.2, expr: on('b3', t) || t > RZ.up1 ? 'happy' : 'scared', amp: amp('BASIM') });
    g += CB.front;
    // Susuman under the cabin
    if (t < RZ.away) {
      const squash = t > RZ.catchT - .1 && t < RZ.catchT + .6 ? .8 + .2 * seg(t, RZ.catchT, RZ.catchT + .6) : 1;
      const rise = t < RZ.under ? 1 - eout(seg(t, RZ.cut, RZ.under)) : 0;
      const sy = cyc + 1190 + 262 / .56 * .56 * squash + rise * 900, sxw = 540 + 8 * Math.sin(t * 20) * (t > RZ.catchT && t < RZ.lever ? 1 : 0);
      const p = cP(c, sxw, sy);
      g += susuLight(p.x, p.y - 260 * p.s, 300 * p.s, .8, t);
      g += susuFly(p.x, p.y, .56 * p.s, t, { rot: t < RZ.under ? 180 * (1 - eout(seg(t, RZ.cut, RZ.under))) : 0, flip: 1, armL: t < RZ.under ? 170 : 172, armR: t < RZ.under ? 170 : 172, squash, legL: -30, legR: 30, mouth: ['q2', 'q3', 'q4'].some(i => on(i, t)) ? 'talk' : (t > RZ.twang && t < RZ.lever ? 'wobble' : 'grin'), amp: amp('QASIM'), shades: 1, power: .9 });
      if (t > RZ.catchT && t < RZ.lever) for (let i = 0; i < 3; i++) { const u = ((t * 1.3 + i / 3) % 1); g += `<path d="M${p.x + (i - 1) * 60 * p.s},${p.y - 380 * p.s + u * 80} q10,20 0,30 q-10,-10 0,-30z" fill="#9adcff" stroke="#2f7fd6" stroke-width="2" opacity="${(1 - u).toFixed(2)}"/>`; }
    } else if (t < RZ.atr) { const u = seg(t, RZ.away, RZ.atr), p = cP(c, 540 + 900 * u, cyc + 1500 + 800 * u); g += `<path d="M${p.x - 200},${p.y - 200} L${p.x},${p.y}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.6 * (1 - u)).toFixed(2)}"/>`; }
    if (t > RZ.lift0 && t < RZ.lift1) { const p = cP(c, 540, cyc + 1300); g += speed(p.x - 200, p.y, 0, .5, 3) + speed(p.x + 260, p.y, 0, .5, 3); }
    if (t > RZ.up0 && t < RZ.up1) g += speed(300, 900, 0, .8, 5) + speed(800, 1000, 0, .8, 5);
    g += cutFront(t, c);
    g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#0b0d16" opacity=".12"/>` + vig(.55);
    // FX
    if (t > RZ.lift0 && t < RZ.lift0 + 1.2) g += T(540, HY(560), 80, 'UTHAO!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.lift0, RZ.lift0 + .2) * (1 - seg(t, RZ.lift0 + .9, RZ.lift0 + 1.2)) });
    if (on('b3', t, .1, .3)) g += hookBig('LIFT', 'UPAR JA RAHI!', t, LS('b3') + .2, LS('b3') + .5, HY());
    if (t > RZ.twang - .05 && t < RZ.twang + 1.0) g += `<g transform="translate(540,${HY(140)}) scale(${back(seg(t, RZ.twang, RZ.twang + .2))})">${burst(0, 0, 200, '#fff27a', 'TWANGGG!', 70, -5, 1 - seg(t, RZ.twang + .7, RZ.twang + 1.0))}</g>`;
    if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.catchT - .2, RZ.catchT + .1)); g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.2 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k }); }
    if (on('dd3', t, .1, .2)) g += hookBig('NEECHE', 'GIR RAHI HAI!', t, LS('dd3') + .2, LS('dd3') + .5, HY());
    if (t > RZ.catchT - .05 && t < RZ.catchT + .9) g += `<g transform="translate(${WIDE ? 1350 : 820},${HY(520)}) scale(${back(seg(t, RZ.catchT, RZ.catchT + .2))})">${burst(0, 0, 140, C.gold, 'DHAPP!', 50, 6, 1 - seg(t, RZ.catchT + .6, RZ.catchT + .9))}</g>`;
    if (t > RZ.catchT && t < RZ.klank + 1.6) { const kb = seg(t, RZ.catchT, RZ.catchT + .3) * (1 - seg(t, RZ.klank + 1.2, RZ.klank + 1.6)); g += WIDE ? `<g transform="translate(1010,${VY0 + 10}) scale(.62)">${powerBar(pw, 0, kb)}</g>` : powerBar(pw, 1470, kb); }
    if (on('q3', t, .1, .3)) g += hookBig('BAHUT', 'BHAARI!', t, LS('q3') + .2, LS('q3') + .5, HY());
    if (on('dd4', t, .1, .3)) { g += hookBig('PEELI', 'GHANTI DABAO!', t, LS('dd4') + .5, LS('dd4') + .8, HY()); const p = cP(c, 735, cyc + 590); g += marker(p.x, p.y, 70 * p.s, t, '#ffd200', ''); }
    if (t > RZ.bell && t < RZ.ctl0 + .6) g += `<g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.bell, RZ.bell + .2))})">${burst(0, 0, 200, '#ffd200', 'TRRRRING!', 70, -5, 1 - seg(t, RZ.ctl0 + .3, RZ.ctl0 + .6))}</g>`;
    // control room (big inset) while Ammar talks + pulls the lever
    const ck = seg(t, RZ.ctl0, RZ.ctl0 + .35) * (1 - seg(t, RZ.ctl1 + .2, RZ.ctl1 + .5));
    if (ck > 0) { const cx = WIDE ? 1380 : 540, cyy = WIDE ? VY0 + 520 : 700, r = WIDE ? 300 : 330; const lev = ease(seg(t, RZ.lever - .3, RZ.lever + .1)); g += inset(cx, cyy, r * back(ck), `<g transform="translate(${cx},${cyy}) scale(${(r / 400).toFixed(3)})">${controlRoom(t, lev, t < RZ.lever ? 1 : 0, on('am2', t) ? 1 : 0)}</g>`, 'insCR') + T(cx, cyy + r + 56, 46, 'CONTROL ROOM: AMMAR', { fill: '#fff', shadow: '#d08a00', op: ck }); }
    if (t > RZ.klank - .05 && t < RZ.klank + 1.1) g += `<g transform="translate(540,${HY(120)}) scale(${back(seg(t, RZ.klank, RZ.klank + .2))})">${burst(0, 0, 200, '#ff6a4a', 'KLANK! BRAKE ON!', 56, -4, 1 - seg(t, RZ.klank + .8, RZ.klank + 1.1))}</g>`;
    if (on('q4', t, .1, .3)) g += hookBig('AB UPAR', 'CHALO!', t, LS('q4') + .2, LS('q4') + .5, HY());
    if (t > RZ.ding - .05 && t < RZ.atr) g += `<g transform="translate(${WIDE ? 1350 : 800},${HY(80)}) scale(${back(seg(t, RZ.ding, RZ.ding + .2))})">${burst(0, 0, 150, '#7dff9a', 'DING! 3', 56, 5, 1)}</g>`;
    g = shake(g, Math.abs(t - RZ.twang) < .3 ? .9 : (Math.abs(t - RZ.catchT) < .3 ? 1 : (Math.abs(t - RZ.klank) < .2 ? .6 : (t > RZ.up0 && t < RZ.up1 ? .15 : 0))), t);
    return g + capFor('rescue', t);
  }
  if (t < RZ.tv) {
    // ---- atrium floor 3: Ammar opens the doors with the key, Dadi + Basim come out, hugs, the lesson
    const tt = t - RZ.atr;
    const cam = camMLK(tt, [[0, [1150, .78, 1180]], [.1, [1180, .86, 1200], 2.0], [LS('am4') - RZ.atr - .3, [900, .92, 1230], 1.0], [LE('am4') - RZ.atr - .8, [980, .85, 1200], 1.0]]);
    const op3 = ease(seg(t, RZ.open0, RZ.open1));
    const out = ease(seg(t, RZ.out0 + .3, RZ.out1));
    const A = atrium(t, cam, { cy: FL, fl: 1, open3: op3, disp: '3', dispCol: '#5dff7a', inner: out < .02 ? cabinPeople(FL, t, { dMove: 'idle', dExpr: 'happy', bMove: 'celebrate', bExpr: 'happy' }) : '' });
    g += A.back + A.tower;
    // Dadi + Basim walk out once the doors are open
    if (out > 0) {
      const dx = lerp(LX - 120, 960, out), bx = lerp(LX + 120, 1130, out);
      g += atM(cam, dx, dadi, { s: SKR, t, move: out < 1 ? 'walk' : (on('am4', t) ? 'listen' : 'laugh'), mt: t, yaw: out < 1 ? -Math.PI / 2 * .7 : .3, expr: 'happy', amp: amp('DADI'), speed: .6 });
      g += atM(cam, bx, basim, { s: SKR, t, move: out < 1 ? 'walk' : (t > LE('am4') ? 'celebrate' : 'listen'), mt: t, yaw: out < 1 ? -Math.PI / 2 * .7 : .2, expr: 'happy', amp: amp('BASIM'), speed: .8 });
    }
    // family
    const hugK = seg(t, RZ.out1 - .3, RZ.out1 + .6);
    g += mamaM(cam, lerp(780, 860, hugK), { t, look: [14, 0], brow: .3, blink: blink(t, 2.8), tilt: hugK > 0 ? 10 : 0 });
    g += atM(cam, lerp(620, 700, hugK), sakina, { s: SKR, t, move: hugK > .5 ? 'clap' : 'scared', mt: t, yaw: .5, expr: hugK > .5 ? 'happy' : 'scared' });
    g += atM(cam, 470, baba, { s: SKR, t, move: hugK > .5 ? 'celebrate' : 'scared', mt: t, yaw: .5, expr: hugK > .5 ? 'happy' : 'scared' }, { w: 110 });
    // Ammar: runs in with the key, opens the doors, then gives the lesson
    const aIn = ease(seg(t, RZ.atr - .2, RZ.atr + 1.2)), ax = lerp(200, LX - 360, aIn) + 190 * ease(seg(t, RZ.open1 - .4, RZ.open1 + .4));
    g += atM(cam, ax, ammar, { s: SKR * 1.02, t, move: aIn < 1 ? 'run' : (on('am3', t) ? 'talk' : (on('am4', t) ? 'present' : (t > RZ.key - .5 && t < RZ.key + .8 ? 'point' : 'thumbsUp'))), mt: t, yaw: aIn < 1 ? Math.PI / 2 * .8 : (on('am4', t) ? -.4 : .9), expr: on('am4', t) ? 'happy' : 'determined', amp: amp('AMMAR'), speed: 1.3 }, { w: 110 });
    if (t > RZ.key - .6 && t < RZ.open1) { const p = scr(cam, LX - 270, FL - 470); g += keyP(p.x, p.y, .8 * p.s, t > RZ.key ? 90 * seg(t, RZ.key, RZ.key + .3) : 0); }
    g += A.front;
    if (t > RZ.out1 - .2) g += confetti(t, 26);
    if (t > RZ.open0 && t < RZ.open0 + 1.0) g += T(540, HY(40), 80, 'DARWAZA KHULA!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.open0, RZ.open0 + .2) * (1 - seg(t, RZ.open0 + .7, RZ.open0 + 1.0)) });
    if (t > RZ.out1 - .2 && t < LS('am4') + .1) g += T(540, HY(40), 84, 'SAB SAHI SALAMAT!', { fill: '#fff', shadow: '#06a77d', op: seg(t, RZ.out1 - .2, RZ.out1) });
    if (on('am4', t, .1, .4)) { g += hookBig('GHANTI DABAO,', 'GHABRAO MAT!', t, LS('am4') + .3, LS('am4') + .6, HY()); if (t > LS('am4') + 3.2) g += T(540, HY(300), 64, 'DARWAZA KHUD MAT KHOLO!', { fill: '#fff', shadow: C.red, op: seg(t, LS('am4') + 3.2, LS('am4') + 3.5) }); }
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.5 * (1 - tt / .2)).toFixed(2)}"/>`;
    return g + capFor('rescue', t);
  }
  // ---- the mall's big screen: Daniel + Amara
  {
    const tt = t - RZ.tv, z = 1 + .04 * tt;
    const W = WIDE ? 1500 : 980, H = WIDE ? 860 : 560, cx = 540, cy = WIDE ? VY0 + 600 : 820;
    g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#e8dcc8"/>` + `<g transform="translate(${40 * Math.sin(tt * .5)},0)">` + `<g transform="translate(540,960) scale(.9) translate(-540,-960)">${farAtrium(t)}</g>` + festoon(t, 120, 1) + '</g>' + veil(.3);
    g += `<g transform="translate(${cx},${cy}) scale(${z.toFixed(3)})"><rect x="${-W / 2 - 26}" y="${-H / 2 - 26}" width="${W + 52}" height="${H + 52}" rx="20" fill="#1a1c20" stroke="${C.ink}" stroke-width="8"/><g transform="translate(${-W / 2},${-H / 2})">${mallNews(t, W, H)}</g><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" fill="url(#poolW)" opacity=".15"/></g>`;
    g += layer(.62, { x: 0, y: 0, z: 1 }, bokeh(t));
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.5 * (1 - tt / .2)).toFixed(2)}"/>`;
    if (on('ar', t, .1, .3)) g += T(540, WIDE ? VY0 + 1080 : 1180, 86, 'KAUN HAI YE HERO?', { fill: C.gold, shadow: C.red, op: seg(t, LS('ar') + .3, LS('ar') + .6) });
    return g + capFor('rescue', t);
  }
}

// ============ 6 SECRET — floor 3 by the open lift: Qasim strolls back in: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" (wink) — Dadi: "Ek chhota sa
//   sunehra hero tha… bilkul hamare Qasim jitna!" — Mama turns to look at Qasim… (MAMA KO SHAQ) — Sakina: "Dadi, lift mein andhera tha na… sab
//   sapna laga hoga!" — Qasim: "Achha? Mujhe to suusuu aayi thi!" (Sakina winks to camera) ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), dd5 = on('dd5', t, .1, .2), k2 = on('k2', t, .1, .2), q6 = on('q6', t);
  const cam = camMLK(t, [[0, [620, 1.05, 1300]], [LS('dd5') - .3, [880, 1.05, 1290], .8], [LS('dd5') + 2.6, [600, 1.28, 1320], .8], [LS('k2') - .3, [900, 1.12, 1310], .6], [LS('q6') - .3, [560, 1.22, 1320], .6], [D - 1.2, [720, 1.02, 1300], 1.0]]);
  const A = atrium(t, cam, { cy: FL, fl: 1, open3: 1, disp: '3', dispCol: '#5dff7a' });
  let g = A.back + A.tower;
  const shaq = t > LS('dd5') + 2.6 && t < LS('k2');
  g += atM(cam, 1190, basim, { s: SKR, t, move: shaq ? 'idle' : 'laugh', mt: t, yaw: -.4, expr: 'happy' });
  g += atM(cam, 1010, dadi, { s: SKR, t, move: dd5 ? 'talk' : 'idle', mt: t, yaw: -.4, expr: dd5 ? 'happy' : (k2 ? 'surprised' : 'happy'), amp: amp('DADI') });
  { const p = pM(cam, 1070, FL - 60); g += bag(p.x, p.y, .7 * p.s, '#e76f51', 0); }
  g += atM(cam, 240, baba, { s: SKR, t, move: 'laugh', mt: t, yaw: .4, expr: 'happy' }, { w: 110 });
  g += mamaM(cam, 700, { t, look: a5 || shaq ? [-14, -2] : [14, -2], brow: a5 || shaq ? 1 : .4, amp: amp('MAMA'), blink: shaq ? 0 : blink(t, 2.8), tilt: shaq ? -8 : 0 });
  const sIn = ease(seg(t, LS('k2') - .6, LS('k2') + .2)), skx = lerp(380, 860, sIn);
  g += atM(cam, skx, sakina, { s: SKR, t, move: t > LE('q6') - .2 ? 'thumbsUp' : (k2 ? 'talk' : (sIn > 0 && sIn < 1 ? 'walk' : 'idle')), mt: t, yaw: t > LE('q6') - .2 ? .05 : (sIn > 0 && sIn < 1 ? Math.PI / 2 * .7 : .5), expr: t > LE('q6') - .2 ? 'wink' : (k2 ? 'happy' : 'smug'), amp: amp('SAKINA') });
  // Qasim strolls in from the left
  const qIn = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(-250, 520, qIn);
  g += QM(cam, qx, { t, flip: 1, look: kn ? [14, -4] : (shaq ? [14, 0] : (q6 ? [12, -4] : [10, -2])), mouth: kn || q6 ? 'talk' : (shaq ? 'o' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .4) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t), brow: shaq ? 1 : 0 });
  g += A.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (dd5) g += hookBig('SUNEHRA', 'HERO?!', t, LS('dd5') + 1.6, LS('dd5') + 1.9, HY());
  if (shaq) g += T(540, HY(300), 70, 'MAMA KO SHAQ...', { fill: '#fff', shadow: C.red, op: seg(t, LS('dd5') + 2.6, LS('dd5') + 2.9) * (1 + .05 * Math.sin(t * 12)) });
  if (k2) g += hookBig('SAB', 'SAPNA THA!', t, LS('k2') + 1.4, LS('k2') + 1.7, HY());
  if (t > LE('q6') - .2) g += T(540, HY(130), 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) });
  return g + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": a gust rips a page out of Sakina's diary — "QASIM = SUSUMAN!" — and it flutters down the
//   gali straight at Mama — Sakina: "Mera page! Pakdo!" (Ep 22 "Sakina Ki Diary") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = camF(700 + 60 * t, 1.0 + .05 * t, 1180);
  const O = {};
  let g = skyL(t, cam, O) + cityL(t, cam, O) + veil(.3) + midRoofsL(t, cam, O) + veil(.12) + houseRowL(t, cam, O) + streetL(t, cam, Object.assign({}, O, { dogZ: false }));
  g += mamaL(cam, 1080, { t, look: [-14, -6], flip: -1, brow: .6, blink: blink(t, 2.8) });
  g += onLane(1, cam, 420 + 140 * t, sakina, { s: SKR, t, move: 'run', mt: t, yaw: Math.PI / 2 * .8, expr: 'scared', amp: amp('SAKINA'), speed: 1.2 }, { w: 100 });
  const u = clamp(t / D), px = lerp(560, 1000, u), py = G(px) - 210 + 90 * Math.sin(t * 4) - 40 * u;
  const p = proj(1, cam, px, py);
  g += diaryPage(p.x, p.y, .95 * p.s, 30 * Math.sin(t * 5), t);
  for (let i = 0; i < 4; i++) { const k = ((t * .9 + i / 4) % 1); g += `<path d="M${-100 + k * 1300},${600 + i * 160} q120,-40 240,0" stroke="#fff" stroke-width="10" fill="none" opacity="${(.6 * (1 - k)).toFixed(2)}" stroke-linecap="round"/>`; }
  g += galiFG(t, cam, { noBoug: 1 });
  g += vig(.8);
  g += `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, HY(300), 64, 'SAKINA KI DIARY!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(${WIDE ? 1450 : 860},${HY(520)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, t < .3 ? .6 : .06, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Dadi + Basim with the yellow bell ============
const NV = 3.3;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 88, 'LIFT MEIN PHANSO?', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 88, 'GHANTI DABAO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'ghabrao mat, darwaza khud mat kholo', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function bellIcon(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(${10 * Math.sin(t * 14)})"><circle r="70" fill="#ffd200" stroke="${C.ink}" stroke-width="7"/><path d="M-26,18 q26,-80 52,0 z" fill="#333"/><circle cy="26" r="8" fill="#333"/></g><circle cx="${x}" cy="${y}" r="${120 * s}" fill="url(#lampG)" opacity=".6"/>`; }
function friendsCard(x, y, s, t) {
  return dadi({ x: x - 90 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .2, expr: 'happy' }) + basim({ x: x + 110 * s, y, s: SKR * .95 * s, t, move: 'celebrate', mt: t, yaw: -.2, expr: 'happy' }) + bellIcon(x + 20 * s, y - 640 * s, .9 * s, t);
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
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 21 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += `<g transform="translate(540,640) scale(.5) translate(-${LX},-${FL})">${towerBack(0) + cabinBack(FL + 300, 0) + cabinPeople(FL + 300, 0) + cabinFront(FL + 300, 0) + landing(FL, 0, {})}</g>` + lab(540, 1000, 'glass lift');
  g += `<g transform="translate(540,1400) scale(.9)">${controlRoom(0, .5, 1, 0)}</g>` + lab(540, 1800, 'control room');
  return g;
}
