// ======================= EPISODE 26 — "Cooker Ki Seeti" (scenes) =======================
// A sunny afternoon. In the rasoi the pressure cooker whistles non-stop — steam jets, the lid bulges, the PRESSURE needle creeps into the red — while
// Mama chats with Latifa at the gate. Dadi reaches for the hot cooker with bare hands ("Dadi, ruko! Garam hai!"). Gag + Sakina's tears get Dadi OUT of
// the rasoi. Susuman turns the gas off — but the pressure keeps climbing; ESCALATION: the seeti blasts off and a steam jet roars at the doorway where
// Dadi and Sakina peek in: CAPE KI DHAAL (slow-mo), then a cool gust; the needle drops. Mama: "Gas kisne band ki?!"; Latifa's tip; Daniel + Amara's
// rasoi-safety report; Dadi saw "a golden child" — Mama: "Aapka chashma kahan hai?" (it is on her head).
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const S0 = id => TL.scenes.find(s => s.id === id).start;
const SH = (dx, g, dy = 0) => g && WIDE ? `<g transform="translate(${dx},${dy})">${g}</g>` : g;
const flash = (t, a, d = .25, op = .5, col = '#fff') => t > a && t < a + d ? `<rect x="-1500" y="-300" width="4100" height="2600" fill="${col}" opacity="${(op * (1 - (t - a) / d)).toFixed(2)}"/>` : '';
const puff = (t, a, d, x, y, r, col, txt, size, rot = -6) => t > a && t < a + d ? `<g transform="translate(${x},${y}) scale(${back(seg(t, a, a + .22))})">${burst(0, 0, r, col, txt, size, rot, 1 - seg(t, a + d - .3, a + d))}</g>` : '';
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
const mamaAt = (cam, d, x, y, o) => at(d, cam, x, y, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const qAt = (cam, d, x, y, o) => at(d, cam, x, y, susu, Object.assign({ s: SQ, t: 0, blink: 0 }, o), { w: 110 });
const chAt = (cam, x, y, fn, o, w = 100, d = 1) => at(d, cam, x, y, fn, Object.assign({ s: SKR }, o), { w });
function cryFx(cam, x, y, t, k, d = 1, s = 1) {
  if (k <= 0) return '';
  const f = proj(d, cam, x + 6, y - 395 * SKR * 1.18 * s), fl = proj(d, cam, x, y);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
// gali (gate) helpers, as in Ep 25
const footY = (cam, x, dy = 0) => proj(1, cam, x, G(x) + 40 + dy);
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const kidL = (cam, x, fn, o, dy = 0, w = 100) => onLane(1, cam, x, fn, Object.assign({ s: SKR }, o), { w }, dy);
const RFL = RS.FLOOR;
// the cooker state over the whole episode (absolute time): pressure p, whistle, bulge, rattle, flame, knob, seeti, frost
function ckState(abs) {
  const r0 = S0('rescue'), R = t => r0 + t;
  let p = abs < r0 ? lerp(.62, .9, clamp(abs / r0)) : abs < R(RZ.knob1) ? .9 : abs < R(RZ.esc) ? lerp(.9, .99, seg(abs, R(RZ.knob1), R(RZ.esc))) : abs < R(RZ.cool0) ? .99 : lerp(.99, .18, ease(seg(abs, R(RZ.cool0), R(RZ.cool1))));
  const flame = abs < R(RZ.knob0) ? 1 : 1 - seg(abs, R(RZ.knob0) + .4, R(RZ.knob1) + .2);
  const knobK = abs < R(RZ.knob0) ? 0 : ease(seg(abs, R(RZ.knob0), R(RZ.knob1)));
  const seeti = abs < R(RZ.esc);
  const hot = abs < R(RZ.cool0) ? 1 : 1 - ease(seg(abs, R(RZ.cool0), R(RZ.cool1)));
  const whistle = seeti ? (Math.sin(abs * 9) > -.2 ? 1 : .3) : 0;
  const bulge = lerp(.2, .95, clamp((p - .6) / .38)) * (abs < R(RZ.cool0) ? 1 : hot) + .05;
  const rattle = clamp((p - .7) * 3) * hot;
  const frost = abs < R(RZ.cool0) ? 0 : seg(abs, R(RZ.cool0) + .5, R(RZ.cool1)) * (1 - seg(abs, R(RZ.cool1) + 6, R(RZ.cool1) + 12));
  const jet = seeti ? .85 * hot : 0;     // steam from the seeti
  const side = abs < R(RZ.esc) ? 0 : (abs < R(RZ.cool0) ? 1 : 1 - seg(abs, R(RZ.cool0), R(RZ.cool0) + 2.2));   // the sideways blast after the seeti flies off
  return { p, flame, knob: knobK, seeti, whistle, bulge, rattle, frost, jet, side, hot };
}
// the rasoi with the cooker in its current state (+ steam jets drawn into counter)
function rasoiNow(t, cam, o = {}) {
  const st = ckState(ABS);
  const S = rasoi26(t, cam, Object.assign({ flame: st.flame, knob: st.knob, whistle: st.whistle, bulge: st.bulge, rattle: st.rattle, seeti: st.seeti, frost: st.frost, steam: .35 + .45 * st.hot }, o));
  const top = ckPt(cam, -(300 + 30 * st.bulge) * .82);
  let jets = steamJet2(top.x, top.y, top.s, t, st.jet) + steamJet2(top.x + 110 * top.s, top.y + 60 * top.s, .6 * top.s, t + .3, .5 * st.jet * st.rattle, -.4);
  if (st.side > 0 && !o.noSide) { const sp = ckPt(cam, -255 * .82, 40); jets += sideJet(sp.x, sp.y, sp.s, t, st.side, o.sideLen || 1); }
  return Object.assign(S, { st, jets, top });
}
// the sideways steam blast (after the seeti flies off): towards +x (the doorway), length factor L
function sideJet(x, y, s, t, k, L = 1) {
  if (k <= 0) return '';
  let g = `<path d="M${x},${y - 30 * s} L${x + 1300 * s * L},${y - 170 * s} L${x + 1300 * s * L},${y + 150 * s} L${x},${y + 30 * s}Z" fill="#dfe8ee" opacity="${(.45 * k).toFixed(2)}"/>`;
  for (let i = 0; i < 14; i++) { const u = (t * 3 + i / 14) % 1, d = 60 + 1250 * u * L, w = 26 + 110 * u; g += `<circle cx="${(x + d * s).toFixed(1)}" cy="${(y + 40 * Math.sin(i * 2.3 + t * 9) * u * s).toFixed(1)}" r="${(w * s).toFixed(1)}" fill="#fff" stroke="#a9bccb" stroke-width="${(4 * s).toFixed(1)}" opacity="${(.9 * (1 - .55 * u) * k).toFixed(2)}"/>`; }
  return g;
}
// cutaway inset of the rasoi (the cooker whistling) — used at the gate + in the power scene
function rasoiInset(t, k, cx, cy, r, label, id) {
  if (k <= 0) return '';
  const ic = camA(1.15, RS.CKX, CKY - 160, .95, cx, cy);
  const S = rasoiNow(t, ic, { noSide: 1 });
  return inset(cx, cy, r * back(k), S.back + S.counter + S.jets, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}
const gaugeAt = (t, k, dy = 0) => SH(600, gauge(WIDE ? 860 : 920, HY((WIDE ? 470 : 300) + dy), WIDE ? .72 : .62, ckState(ABS).p, t, k), WIDE ? -120 : 0);
const seetiT = (t, x, y, k = 1, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${burst(0, 0, 110 + 8 * Math.sin(t * 30), '#fff', 'SEETIII!', 40, -6, k)}</g>`;

// ============ 1 COLD OPEN (0 s) — frame 0: close on the cooker: SEETIII!, steam jets, the lid bulging, the needle in the red — the camera pulls back:
//   Sakina at the doorway: "Mama! Cooker phatne wala hai!" — Qasim, hands over his ears: "Baaji! Seeti ruk hi nahi rahi!" ============
function E_cold(t) {
  const D = sdur('cold'), ck = on('ck', t, .1, .2), q0 = on('q0', t, .1, .2);
  const cam = camKW(t, [[0, camA(1.15, RS.CKX + 40, CKY - 170, 1.75, 540, 860)], [.25, camA(1.15, RS.CKX + 60, CKY - 150, 1.55, 540, 880), 1.4], [LS('ck') + .9, camA(1, 860, 1000, 1.08, 540, 900), 1.0], [LS('q0') - .2, camA(1, 900, 990, 1.18, 540, 900), 1.2]]);
  const S = rasoiNow(t, cam);
  let g = S.back + S.counter + S.jets;
  g += chAt(cam, 1160, RFL, sakina, { t, move: ck ? 'shout' : 'scared', mt: t, yaw: -.6, expr: ck ? 'shout' : 'scared', amp: amp('SAKINA') });
  g += qAt(cam, 1, 1010, RFL + 10, { t, flip: -1, look: [-14, -4], mouth: q0 ? 'talk' : 'o', amp: amp('QASIM'), brow: 1, armL: q0 ? 168 : 160, armR: q0 ? 168 : 160, tilt: 5 * Math.sin(t * 13), blink: 0, legL: 10 * Math.sin(t * 14), legR: -10 * Math.sin(t * 14) });
  g += S.front;
  g += seetiT(t, WIDE ? 1250 : 300, HY(470), 1, .9 + .1 * Math.sin(t * 20));
  g += hook0('SEETI', 'RUKI NAHI!', t, LS('q0') - .05);
    if (q0) g += SH(560, `<g transform="translate(540,${HY(60)}) scale(${back(seg(t, LS('q0'), LS('q0') + .3))}) rotate(-3)">${T(0, 0, 96, 'KAAN BAND!', { fill: '#fff', shadow: C.red, sw: 11 })}</g>`);
  g += gaugeAt(t, seg(t, .5, .8));
  g += flash(t, -.01, .14, .35);
  g = shake(g, t < .3 ? .9 * (1 - t / .3) : .1 + .08 * Math.sin(t * 9), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — the gate: Mama chatting with Latifa (the rasoi inset whistling): Latifa: "Arre, ye seeti kab se baj rahi hai?" — Mama: "Haaye! Mera
//   cooker! Main to bhool hi gayi!" and runs in — the rasoi: Dadi shuffles in with her stick: "Main seeti utaar deti hoon…" reaching for the cooker with
//   a bare hand — Sakina: "Dadi, ruko! Garam hai!" — Dadi snatches her hand back ============
const MMX6 = HOMEX - 60, LTX6 = HOMEX - 300;
function E_why(t) {
  const D = sdur('why'), lf1 = on('lf1', t, .1, .2), a1 = on('a1', t, .1, .2), dd1 = on('dd1', t, .1, .2), k0 = on('k0', t, .1, .2);
  const cB = LE('a1') + .55;
  let g = '';
  if (t < cB) {
    const cam = camK(t, [[0, [HOMEX - 160, 1.16, 1240, 540]], [.1, [HOMEX - 120, 1.08, 1230, 540], 2.6], [LS('a1') + .4, [HOMEX + 40, 1.0, 1220, 540], 1.6]]);
    const S = dhalaan(t, cam, {});
    g += S.back;
    const run = seg(t, LE('a1') - .4, cB), mx = lerp(MMX6, HOMEX + 60, ease(run));
    g += kidL(cam, LTX6, latifa, { t, move: lf1 ? 'point' : (a1 ? 'idle' : 'talk'), mt: t, yaw: lf1 ? .9 : .5, expr: lf1 ? 'surprised' : 'happy', amp: amp('LATIFA') }, 0, 110);
    g += mamaL(cam, mx, { t, look: lf1 ? [-12, -2] : (a1 ? [12, -8] : [-14, 2]), brow: a1 ? 1 : .3, amp: amp('MAMA'), tilt: a1 ? -6 : 3 * Math.sin(t * 2), blink: blink(t, 3.1), flip: run > 0 ? 1 : -1 });
    g += S.front;
    g += rasoiInset(t, seg(t, .2, .6) * (1 - seg(t, cB - .4, cB)), WIDE ? 1380 : 820, WIDE ? VY0 + 360 : 640, 170, 'SEETI BAJ RAHI HAI!', 'insRw');
    if (lf1) g += SH(-560, hookBig('KAB SE', 'BAJ RAHI?', t, LS('lf1') + .9, LS('lf1') + 1.2, HY()));
    if (a1) g += SH(-560, hookBig('MAMA', 'BHOOL GAYI!', t, LS('a1') + 1.0, LS('a1') + 1.3, HY()));
    if (run > 0) { const p = footY(cam, mx); g += speed(p.x - 120 * p.s, p.y - 180 * p.s, -1, .7, 4); }
  } else {
    // ---- the rasoi: Dadi comes in from the doorway, reaches for the cooker; Sakina stops her
    const tt = t - cB;
    const cam = camKW(tt, [[0, camA(1, 980, 990, 1.0, 540, 900)], [.1, camA(1, 860, 990, 1.06, 540, 900), 1.6], [LS('dd1') - cB + .6, camA(1, 620, 970, 1.28, 540, 890), 1.0], [LS('k0') - cB - .2, camA(1, 860, 990, 1.1, 540, 900), .6]]);
    const S = rasoiNow(t, cam);
    g += S.back + S.counter + S.jets;
    const walkIn = ease(seg(t, cB, LS('dd1') + .9)), reach = seg(t, LS('dd1') + .7, LS('k0') + .1), back_ = seg(t, LS('k0') + .2, LS('k0') + .5);
    const dx = lerp(1320, 760, walkIn) + 40 * back_, dyy = lerp(1080, RFL - 20, walkIn), ddd = lerp(1.3, 1, walkIn);
    g += at(ddd, cam, dx, dyy, dadi, { s: SKR,  t, move: walkIn < 1 ? 'walk' : (back_ > 0 ? 'scared' : 'idle'), mt: t, yaw: walkIn < 1 ? -Math.PI / 2 * .7 : -.9, expr: back_ > 0 ? 'surprised' : 'neutral', amp: amp('DADI'), speed: .6,
      pose: walkIn >= 1 && back_ === 0 ? q => { q.armR.sw = 1.6 * reach; q.armR.el = .2; q.armR.ab = .15; } : undefined }, { w: 120 });
    g += chAt(cam, 1250, RFL, sakina, { t, move: k0 ? 'shout' : (t > LS('k0') + 1 ? 'idle' : 'scared'), mt: t, yaw: -.7, expr: k0 ? 'shout' : 'scared', amp: amp('SAKINA') });
    g += qAt(cam, 1, 1060, RFL + 10, { t, flip: -1, look: [-14, -2], mouth: 'o', brow: .9, armL: 160, armR: 160, blink: blink(t), tilt: 3 * Math.sin(t * 9) });
    g += S.front;
    if (dd1 && reach > .3) { const p = ckPt(cam, -240, 160); g += `<g transform="translate(${p.x},${p.y})">${burst(0, 0, 70, '#ff3b30', 'GARAM!', 28, 6, 1)}</g>`; }
    if (k0) g += SH(560, hookBig('DADI', 'RUKO!', t, LS('k0') + .3, LS('k0') + .6, HY()));
    if (dd1) g += SH(-560, T(540, HY(40), 74, 'NANGE HAATH?!', { fill: '#fff', shadow: C.red, op: seg(t, LS('dd1') + .8, LS('dd1') + 1.1) }));
    g += gaugeAt(t, seg(t, cB, cB + .3));
    g += seetiT(t, WIDE ? 1250 : 300, HY(470), .9 * (Math.sin(t * 9) > -.2 ? 1 : 0), .8);
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.4 * (1 - tt / .2)).toFixed(2)}"/>`;
  }
  return g + flash(t, -.01, .15, .3) + capFor('why', t);
}

// ============ 3 GAG — Mama runs in through the doorway. Qasim tugs her dupatta: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (18 BAAR) →
//   "Sab rasoi se bahar! Main kapda laati hoon!" (she runs out for a cloth) → Dadi reaches again; Sakina's crying act: "Dadiii… mujhe darr lag raha
//   haiii…" → "Aa ja meri bachchi, bahar chalte hain!" (Dadi leads her out — away from the cooker) → Sakina's grin + wink to camera → "Jaa jaldi!" ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k1 = on('k1', t, .1, .3), dd2 = on('dd2', t, .1, .2), jj = on('jj', t);
  const k1s = LS('k1');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, LS('dd2') + .4, LS('dd2') + .8)), grin = t > LS('dd2') + .6 && t < LS('jj') - .1;
  let cam = camA(1, 900, 990, 1.12, 540, 900);
  cam = lerpCam(cam, camA(1, 1000, 960, 1.3, 540, 890), ease(seg(t, LS('pf') - .2, LS('pf') + .4)) * (1 - ease(seg(t, LS('a2') + 1.2, LS('a2') + 1.8))));
  cam = lerpCam(cam, camA(1, 880, 970, 1.32, 540, 890), ease(seg(t, k1s - .4, k1s + .3)) * (1 - ease(seg(t, LS('dd2') + 1.0, LS('dd2') + 1.6))));
  cam = lerpCam(cam, camA(1, 1080, 990, 1.12, 540, 900), ease(seg(t, LS('dd2') + 1.0, LS('dd2') + 1.6)));
  const S = rasoiNow(t, cam);
  let g = S.back + S.counter + S.jets;
  // Mama: in through the doorway, scolds, waves them out, runs off for the kapda
  const mIn = eout(seg(t, 0, .7)), mOut = ease(seg(t, LE('a2') - .2, LE('a2') + .9));
  const mx = lerp(lerp(1320, 1120, mIn), 1330, mOut), md = lerp(lerp(1.3, 1, mIn), 1.3, mOut);
  if (mOut < 1) g += mamaAt(cam, md, mx, lerp(lerp(1080, RFL, mIn), 1080, mOut), { t, look: pf ? [-12, 6] : (a2 ? [-14, -4] : [-10, 2]), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? 6 : (a2 ? -4 : 0), blink: blink(t, 2.7), flip: mOut > 0 ? 1 : -1 });
  // Dadi near the counter (reaches again during a2) → led out by Sakina
  const out = ease(seg(t, LE('dd2') - .2, LE('jj') + .6)), dxD = lerp(800, 1290, out), dyD = lerp(RFL - 20, 1080, out), ddD = lerp(1, 1.3, out);
  const reach2 = seg(t, LS('a2') + .5, LS('a2') + 1.6) * (1 - seg(t, k1s, k1s + .3));
  g += at(ddD, cam, dxD, dyD, dadi, { s: SKR, t, move: out > 0 && out < 1 ? 'walk' : (cryK > .2 ? 'listen' : 'idle'), mt: t, yaw: out > 0 ? Math.PI / 2 * .7 : (cryK > .2 ? .8 : -.9), expr: cryK > .2 ? 'sad' : (dd2 ? 'happy' : 'neutral'), amp: amp('DADI'), speed: .6,
    pose: reach2 > 0 && out === 0 ? q => { q.armR.sw = 1.6 * reach2; q.armR.el = .2; } : undefined }, { w: 120 });
  // Sakina: crying act at Dadi's side → grin + wink to camera → leaves with Dadi
  const sx = lerp(1030, 1360, out), sy = lerp(RFL, 1080, out), sd = lerp(1, 1.3, out);
  g += at(sd, cam, sx, sy, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (grin ? 'thumbsUp' : (jj ? 'point' : (out > 0 ? 'walk' : 'idle'))), mt: t, yaw: grin ? .05 : (jj ? .6 : -.6), expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFx(cam, sx, sy, t, cryK, sd);
  // Qasim: wobbly legs → zips out through the doorway
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8), dd = Math.sin(t * 16);
  if (zip < .95) {
    const qx = lerp(1180, 1330, eout(zip)), qy = lerp(RFL + 10, 1080, eout(zip)), qd = lerp(1, 1.3, eout(zip));
    g += `<g opacity="${(1 - seg(zip, .75, .95)).toFixed(2)}">` + qAt(cam, qd, qx, qy, { t, flip: zip > 0 ? 1 : -1, look: qs ? [-10, -6] : [-12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : (qs ? 70 : 6), blink: blink(t) }) + '</g>';
    if (zip > 0 && zip < .9) { const p = proj(qd, cam, qx, qy); g += speed(p.x - 40, p.y - 150 * p.s, -1, .8, 5); }
  }
  g += S.front;
  g += tally22(18, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += SH(-560, hookBig('SAB', 'BAHAR!', t, LS('a2') + .3, LS('a2') + .6, HY()));
  if (k1) g += SH(560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (grin) g += SH(560, T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LS('dd2') + .6, LS('dd2') + .9) })) + puff(t, LE('dd2') + .3, .9, WIDE ? 1380 : 830, HY(420), 110, '#fff', 'WINK!', 46, 6);
  if (zip > .8) { const p = proj(1.3, cam, 1320, 820); g += burst(p.x, p.y, 90, '#fff', 'DHAP!', 40, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  g += gaugeAt(t, 1 - seg(t, LS('pf'), LS('pf') + .2) + seg(t, LE('pf') + .3, LE('pf') + .5));
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line, SUUU-SUUU-MAN! ============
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
  if (t > 1.4 && open === 0) g += rasoiInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 560 : 1000, 170, 'PRESSURE BADH RAHA!', 'insRp');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE — the rasoi ============
//  0–1 the window shutters bang open, Susuman zooms in · "Pehle gas band!" · 2.6 KLIK — he turns the knob, the blue flames die · 3.6 but the needle keeps
//  climbing: PHIR BHI?! · 5.5 he fans the cooker with his cape · ESCALATION 10.8: the seeti blasts off like a rocket (TOOOING!) into the ceiling beam and a
//  steam jet roars sideways at the doorway, where Dadi + Sakina peek in — Sakina: "Dadi, peeche hato!" — 12.6 SLOW-MO: he dives into the jet's path and
//  spreads his cape: "Cape ki dhaal!" · 17.4 a cool gust: frost on the cooker, the needle drops into the green · "Ab ise thanda hone do!" · 23.3 SHOOOM out
const RZ = { in1: 1.0, knob0: 2.6, knob1: 3.3, fan0: 5.5, fan1: 10.4, esc: 10.8, slow0: 12.6, slow1: 15.8, shield: 13.4, cool0: 17.4, cool1: 21.2, off0: 23.3, off1: 24.4 };
function susuK(t) {   // world (d=1) x, y (feet), pose
  const cx = RS.CKX + 120;
  if (t < RZ.in1) { const k = eout(seg(t, 0, RZ.in1)); return { d: lerp(1.3, 1, k), x: lerp(RS.winX + 200, 700, k), y: lerp(RS.winY + 380, 960, k), rot: lerp(70, 20, k), arms: [170, 170], dash: 1, flip: 1 }; }
  if (t < RZ.knob0) { const k = ease(seg(t, RZ.in1, RZ.knob0)); return { d: 1, x: lerp(700, 640, k), y: lerp(960, 930, k) + 14 * Math.sin(t * 5), rot: 8 * Math.sin(t * 3), arms: [150, 30], flip: 1 }; }
  if (t < RZ.knob1 + .3) { const k = ease(seg(t, RZ.knob0, RZ.knob0 + .4)); return { d: 1, x: lerp(640, 560, k), y: lerp(930, 1110, k), rot: 10, arms: [80, 40 + 40 * seg(t, RZ.knob0 + .3, RZ.knob1)], flip: -1, knob: 1 }; }
  if (t < RZ.fan0) { const k = ease(seg(t, RZ.knob1 + .3, RZ.fan0)); return { d: 1, x: lerp(560, 760, k), y: lerp(1110, 900, k), rot: 0, arms: [t > 4.2 ? 165 : 30, 30], flip: -1, scratch: t > 4.2, look: [-12, -6] }; }
  if (t < RZ.esc) { const k = seg(t, RZ.fan0, RZ.fan1); return { d: 1, x: 760 + 30 * Math.sin(t * 2), y: 880 + 20 * Math.sin(t * 4), rot: 12 * Math.sin(t * 9), arms: [150 + 20 * Math.sin(t * 14), 150 - 20 * Math.sin(t * 14)], flip: -1, fan: 1 }; }
  if (t < RZ.slow0) { const k = seg(t, RZ.esc, RZ.slow0); return { d: 1, x: 760 + 40 * k, y: 880 - 60 * Math.sin(k * Math.PI), rot: -10, arms: [170, 170], flip: 1, mouth: 'o' }; }
  if (t < RZ.shield) { const k = ease(seg(t, RZ.slow0, RZ.shield)); return { d: 1, x: lerp(800, 1180, k), y: lerp(820, 960, k), rot: lerp(-10, 30, k) * (1 - k), arms: [170, 170], flip: 1, dash: 1, mouth: 'shout' }; }
  if (t < RZ.cool0) return { d: 1, x: 1180 + 6 * Math.sin(t * 20), y: 960, rot: -6, arms: [175, 175], flip: -1, shield: 1, mouth: t > LS('q2') && t < LE('q2') ? 'talk' : 'shout', strain: 1 };
  if (t < RZ.off0) { const k = ease(seg(t, RZ.cool0, RZ.cool0 + .6)); return { d: 1, x: lerp(1180, 820, k), y: lerp(960, 900, k), rot: 0, arms: [lerp(175, 120, k), lerp(175, 120, k)], flip: -1, blow: t > RZ.cool0 + .4 && t < RZ.cool1, mouth: t > RZ.cool0 + .4 && t < RZ.cool1 ? 'o' : 'grin' }; }
  const k = ease(seg(t, RZ.off0, RZ.off1)); return { d: lerp(1, 1.3, k), x: lerp(820, RS.winX + 200, k), y: lerp(900, RS.winY + 300, k), rot: -60 * k, arms: [170, 170], flip: -1, dash: 1, wink: k < .3 ? 1 : 0, op: 1 - seg(t, RZ.off1 - .2, RZ.off1) };
}
function E_rescue(t) {
  const D = sdur('rescue'), SLOW = t > RZ.slow0 && t < RZ.slow1, s = susuK(t), tw = SLOW ? RZ.slow0 + (t - RZ.slow0) * .3 : t;   // world motion slows in the slow-mo
  const cam = camKW(t, [[0, camA(1, 640, 960, 1.0, 540, 900)], [RZ.in1 - .3, camA(1, 640, 960, 1.14, 540, 890), .8], [RZ.knob0 - .2, camA(1.15, 480, 930, 1.55, 540, 930), .6], [RZ.knob1 + .4, camA(1, 700, 960, 1.15, 540, 890), .8],
    [RZ.fan0, camA(1, 720, 930, 1.28, 540, 890), 1.2], [RZ.esc - .3, camA(1, 820, 900, .92, 540, 900), .6], [RZ.slow0 + .2, camA(1, 1060, 890, 1.05, 540, 890), 2.6], [RZ.cool0, camA(1, 760, 950, 1.25, 540, 890), .8], [LS('q3') - .3, camA(1, 800, 960, 1.12, 540, 900), .8], [RZ.off0, camA(1, 600, 960, 1.0, 540, 900), 1.0]]);
  const bang = seg(t, 0, .25) * (1 - seg(t, .4, .9));
  const peek = seg(t, RZ.esc - .4, RZ.esc + .2) * (1 - seg(t, RZ.cool1, RZ.cool1 + .8)), duck = seg(t, LS('k2') + .4, LS('k2') + 1.0);
  const doorInner = peek > 0 ? dadi({ x: RS.doorX + 110 + 60 * duck, y: RS.base + 30 + 30 * duck, s: 1.0, t: tw, move: duck > 0 ? 'scared' : 'idle', mt: tw, yaw: -.5, expr: duck > 0 ? 'scared' : 'surprised' }) + sakina({ x: RS.doorX + 220 + 40 * duck, y: RS.base + 40, s: .95, t: tw, move: on('k2', t) ? 'shout' : (duck > 0 ? 'scared' : 'point'), mt: tw, yaw: -.6, expr: on('k2', t) ? 'shout' : 'scared', amp: amp('SAKINA') }) : '';
  const S = rasoiNow(tw, cam, { bang, doorInner, sideLen: t > RZ.shield && t < RZ.cool0 ? .55 : 1 });
  let g = S.back + S.counter + S.jets;
  // the seeti rocket: from the lid up into the ceiling beam
  if (t > RZ.esc) { const k = eout(seg(t, RZ.esc, RZ.esc + .55)), a = S.top, b = proj(1.3, cam, RS.CKX - 40, 190); g += seetiP(lerp(a.x, b.x, k), lerp(a.y, b.y, k), .9 * a.s, 720 * k + (k >= 1 ? 6 * Math.sin(t * 30) * (1 - seg(t, RZ.esc + .55, RZ.esc + 1.5)) : 0)); if (k < 1) g += speed(lerp(a.x, b.x, k), lerp(a.y, b.y, k) + 60, 0, .7, 3); }
  // Susuman
  if (!(s.op <= 0)) {
    const sp = proj(s.d, cam, s.x, s.y), sS = .56 * sp.s;
    let su = susuLight(sp.x, sp.y - 260 * sS, 300 * sp.s, .5, t);
    su += susuFly(sp.x, sp.y, sS, t, { flip: s.flip || 1, rot: s.rot, armL: s.arms[0], armR: s.arms[1], mouth: ['q1', 'q2', 'q3'].some(i => on(i, t)) ? 'talk' : (s.mouth || 'grin'), amp: amp('QASIM'), wink: s.wink || 0, look: s.look || [10, -2], legL: s.knob ? 10 : -22 + 6 * Math.sin(t * 6), legR: s.knob ? -6 : 12 - 6 * Math.sin(t * 6), power: .9, cape: 1 });
    if (s.dash) su += speed(sp.x - 200 * sS * (s.flip || 1), sp.y - 300 * sS, -(s.flip || 1), .7, 4);
    if (s.shield) su += `<ellipse cx="${sp.x - 40 * sS}" cy="${sp.y - 300 * sS}" rx="${260 * sS}" ry="${380 * sS}" fill="#c4161f" opacity=".35"/><path d="M${sp.x - 300 * sS},${sp.y - 640 * sS} Q${sp.x - 380 * sS},${sp.y - 300 * sS} ${sp.x - 290 * sS},${sp.y + 40 * sS}" stroke="#fff" stroke-width="${10 * sS}" fill="none" opacity=".7"/>`;
    if (s.fan) su += [0, 1, 2].map(i => `<path d="M${sp.x - (200 + 60 * i) * sS},${sp.y - (420 - 120 * i) * sS} q${-80 * sS},${30 * sS} ${-160 * sS},0" stroke="#fff" stroke-width="${8 * sS}" fill="none" opacity="${(.4 + .4 * Math.sin(t * 14 + i)).toFixed(2)}"/>`).join('');
    g += `<g opacity="${(s.op ?? 1).toFixed(2)}">${su}</g>`;
    if (s.blow) { const m = proj(1, cam, s.x - 60, s.y - 320), c = ckPt(cam, -150); g += coolGust(m.x, m.y, c.x, c.y, t, seg(t, RZ.cool0 + .4, RZ.cool0 + .8) * (1 - seg(t, RZ.cool1 - .4, RZ.cool1))); }
  }
  g += S.front;
  // ---- FX + text
  g += puff(t, .02, .7, WIDE ? 300 : 260, HY(140), 110, '#fff', 'DHADAAK!', 40, -6);
  if (t > .2 && t < RZ.in1 + .5) g += SH(560, hook2('SUUSUU-MAN AAYA!', t, .25, HY(60), 92, '#fff'), 0);
  if (on('q1', t, .1, .4)) g += SH(-560, hookBig('PEHLE', 'GAS BAND!', t, LS('q1') + .3, LS('q1') + .6, HY()));
  g += puff(t, RZ.knob1 - .1, .8, WIDE ? 1300 : 300, HY(620), 90, '#fff', 'KLIK!', 40, 6);
  if (t > RZ.knob1 + .4 && t < RZ.fan0 + .5) g += SH(560, T(540, HY(60), 84, 'PHIR BHI PRESSURE?!', { fill: '#fff', shadow: C.red, op: seg(t, RZ.knob1 + .6, RZ.knob1 + .9) * (1 - seg(t, RZ.fan0 + .2, RZ.fan0 + .5)) }));
  if (t > RZ.fan0 + .3 && t < RZ.esc - .2) g += SH(-560, T(540, HY(40), 80, 'CAPE KA PANKHA!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.fan0 + .3, RZ.fan0 + .6) }));
  if (t > RZ.esc - .05 && t < RZ.esc + 1.1) g += `<g transform="translate(${WIDE ? 1300 : 540},${HY(200)}) scale(${back(seg(t, RZ.esc, RZ.esc + .25))})">${burst(0, 0, 200, '#fff27a', 'TOOOING!', 72, -6, 1 - seg(t, RZ.esc + .8, RZ.esc + 1.1))}</g>`;
  if (t > RZ.esc + .9 && t < LS('k2') + .15) g += SH(-560, T(540, HY(60), 80, 'BHAAP KA DHAMAKA!', { fill: '#fff', shadow: C.red, op: seg(t, RZ.esc + .9, RZ.esc + 1.1) * (1 - seg(t, LS('k2'), LS('k2') + .15)) }));
  if (on('k2', t, .1, .3)) g += SH(-560, hookBig('DADI', 'PEECHE!', t, LS('k2') + .2, LS('k2') + .5, HY()));
  if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.slow1 - .2, RZ.slow1)); g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.16 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k })); }
  if (on('q2', t, .1, .5)) g += `<g transform="translate(${WIDE ? 1350 : 540},${HY(60)}) scale(${back(seg(t, LS('q2'), LS('q2') + .25))}) rotate(-4)">${T(0, 0, 110, 'CAPE KI DHAAL!', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > RZ.cool0 + .4 && t < RZ.cool1 + .4) g += SH(-560, T(540, HY(40), 84, 'THANDI HAWA!', { fill: '#bff0ff', shadow: '#1f5fa8', op: seg(t, RZ.cool0 + .4, RZ.cool0 + .7) * (1 - seg(t, RZ.cool1, RZ.cool1 + .4)) }));
  if (t > RZ.cool1 - .3 && t < RZ.off0) g += SH(560, T(540, HY(400), 70, 'PRESSURE NORMAL!', { fill: '#7dff9a', shadow: '#000', op: seg(t, RZ.cool1 - .3, RZ.cool1) }), -200);
  g += puff(t, RZ.off0 + .2, .8, WIDE ? 1350 : 330, HY(420), 120, C.gold, 'SHOOOM!', 46, -6);
  g += gaugeAt(t, 1);
  g += flash(t, -.01, .2, .4) + flash(t, RZ.esc, .14, .5) + flash(t, RZ.shield, .1, .35, '#ffd6d6') + flash(t, RZ.cool0 + .4, .2, .3, '#e9fbff');
  g = shake(g, t < .3 ? .7 : (Math.abs(t - RZ.esc) < .35 ? 1 : (t > RZ.shield && t < RZ.cool0 ? .25 : (t > RZ.fan0 && t < RZ.esc ? .1 : .04))), t);
  return g + capFor('rescue', t);
}

// ============ 6 AFTER — Mama runs in with the kapda; the gas is off, the seeti sits in the ceiling beam: "Gas kisne band ki?!" — Latifa behind her:
//   "Cooker ko thanda hone do, phir kholna!" — the family TV in the bethak: Daniel: "Rasoi safety! Garam cooker ko kabhi haath mat lagao!" —
//   Amara: "Aur seeti na ruke, to bado ko bulao!" ============
function E_after(t) {
  const D = sdur('after'), a3 = on('a3', t, .1, .2), lf2 = on('lf2', t, .1, .2), dn = on('dn', t, .1, .2), am = on('am', t, .1, .2);
  const cT = LS('dn') - .5;
  let g = '';
  if (t < cT) {
    const cam = camKW(t, [[0, camA(1, 900, 980, 1.05, 540, 900)], [LS('a3') + .4, camA(1, 760, 960, 1.18, 540, 895), .8], [LS('lf2') - .2, camA(1, 980, 980, 1.1, 540, 900), .8]]);
    const S = rasoiNow(t, cam);
    g += S.back;
    { const p = proj(1.3, cam, RS.CKX - 40, 190); g += seetiP(p.x, p.y, .7 * p.s, 172); }
    g += S.counter + S.jets;
    const mIn = eout(seg(t, 0, .6)), lIn = eout(seg(t, LS('lf2') - 1.0, LS('lf2') - .1));
    g += mamaAt(cam, lerp(1.3, 1, mIn), lerp(1320, 820, mIn), lerp(1080, RFL, mIn), { t, look: a3 ? [-14, -4] : [-10, 6], brow: a3 ? 1 : .4, amp: amp('MAMA'), tilt: a3 ? 6 : 0, blink: blink(t, 2.9), flip: -1 });
    { const h = proj(lerp(1.3, 1, mIn), cam, lerp(1320, 820, mIn) - 110, lerp(1080, RFL, mIn) - 330); g += kapda(h.x, h.y, .6 * h.s, -10); }
    if (lIn > 0) g += at(lerp(1.3, 1, lIn), cam, lerp(1340, 1180, lIn), lerp(1080, RFL, lIn), latifa, { s: SKR, t, move: lIn < 1 ? 'walk' : (lf2 ? 'talk' : 'idle'), mt: t, yaw: lIn < 1 ? -Math.PI / 2 * .7 : -.6, expr: 'happy', amp: amp('LATIFA') }, { w: 110 });
    g += S.front;
    if (a3) g += SH(-560, hookBig('GAS KISNE', 'BAND KI?!', t, LS('a3') + .2, LS('a3') + .5, HY()));
    if (lf2) g += SH(560, hookBig('PEHLE', 'THANDA HONE DO!', t, LS('lf2') + .8, LS('lf2') + 1.2, HY()));
    if (t > LE('a3') + .1 && t < LS('lf2')) { const p = proj(1.3, cam, RS.CKX - 40, 260); g += `<g transform="translate(${p.x},${p.y})">${burst(0, 0, 60, '#fff', '?!', 40, 6, 1)}</g>`; }
  } else {
    // ---- the bethak: the family TV, Dadi + Sakina on the charpai in the near foreground
    const tt = t - cT;
    const cam = camKW(tt, [[0, camA(1, 720, 760, 1.0, 540, 900)], [.1, camA(1, 720, 760, 1.12, 540, 900), D - cT]]);
    g += layer(1.3, cam, bethakWall(t));
    const tvW = 720, tvH = 440, tx = 360, ty = 460;
    g += layer(1.1, cam, `<rect x="${tx - 30}" y="${ty - 30}" width="${tvW + 60}" height="${tvH + 60}" rx="24" fill="#1d1d22" stroke="${C.ink}" stroke-width="8"/><svg x="${tx}" y="${ty}" width="${tvW}" height="${tvH}" viewBox="0 0 ${tvW} ${tvH}">${tvNews26(t, tvW, tvH)}</svg><rect x="${tx + tvW / 2 - 90}" y="${ty + tvH + 30}" width="180" height="40" fill="#2b2b30"/><rect x="${tx}" y="${ty}" width="${tvW}" height="${tvH}" fill="url(#poolW)" opacity=".12"/>`, { f: '' });
    g += layer(1.1, cam, lightPool(tx + tvW / 2, ty + tvH + 140, 520, 90, .35, 'poolW'), { f: '' });
    // charpai + Dadi + Sakina from behind (near layer)
    g += layer(.75, cam, `<rect x="-300" y="1400" width="1700" height="60" rx="10" fill="#b07a46" stroke="${C.ink}" stroke-width="7"/>${[...Array(26)].map((_, k) => `<path d="M${-280 + k * 64},1404 l40,52" stroke="#f0e2c0" stroke-width="7"/>`).join('')}`, { f: '' });
    g += at(.75, cam, 340, 1520, dadi, { s: SKR, t, move: 'sit', mt: 5, yaw: Math.PI * .92, expr: 'happy' }, { w: 0 }) + at(.75, cam, 980, 1520, sakina, { s: SKR, t, move: 'sit', mt: 5, yaw: Math.PI * .95, expr: 'happy' }, { w: 0 });
    g += vig(.3);
    if (dn) g += SH(-560, hookBig('GARAM COOKER', 'MAT CHHUO!', t, LS('dn') + 1.4, LS('dn') + 1.8, HY()));
    if (am) g += SH(560, hookBig('BADO KO', 'BULAO!', t, LS('am') + .9, LS('am') + 1.3, HY()));
    if (tt < .2) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${(.4 * (1 - tt / .2)).toFixed(2)}"/>`;
  }
  return g + flash(t, -.01, .2, .35) + capFor('after', t);
}

// ============ 7 SECRET — the rasoi: Qasim strolls in from the doorway: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Dadi (glasses pushed up on her
//   head): "Ek sunehra bachcha khidki se uda tha!" — Mama: "Sunehra bachcha? Aapka chashma kahan hai?" — Dadi pats her head and finds it — Qasim: "Achha?
//   Mujhe to suusuu aayi thi!" — Sakina's wink: RAAZ SAFE! ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), dd3 = on('dd3', t, .1, .2), a6 = on('a6', t, .1, .2), q6 = on('q6', t);
  const cam = camKW(t, [[0, camA(1, 980, 980, 1.08, 540, 900)], [LS('kn') - .2, camA(1, 1120, 970, 1.22, 540, 895), .6], [LS('dd3') - .3, camA(1, 760, 970, 1.25, 540, 895), .7], [LS('a6') + .6, camA(1, 860, 975, 1.3, 540, 895), .6], [LS('q6') - .2, camA(1, 1160, 970, 1.24, 540, 895), .5], [LE('q6') + .2, camA(1, 980, 980, 1.08, 540, 900), .8]]);
  const S = rasoiNow(t, cam);
  let g = S.back;
  { const p = proj(1.3, cam, RS.CKX - 40, 190); g += seetiP(p.x, p.y, .7 * p.s, 172); }
  g += S.counter + S.jets;
  const pat = seg(t, LE('a6') - .4, LE('a6') + .3), found = t > LE('a6') + .2;
  g += chAt(cam, 640, RFL - 20, dadiNoG, { t, move: dd3 ? 'talk' : (pat > 0 && pat < 1 ? 'think' : (found ? 'laugh' : 'idle')), mt: t, yaw: -.4, expr: dd3 ? 'surprised' : (found ? 'happy' : 'neutral'), amp: amp('DADI') }, 120);
  { const h = proj(1, cam, 630, RFL - 20 - (found ? 468 : 530)); g += chashma(h.x, h.y, .5 * h.s, found ? 0 : -8, found ? 1 : 0); }
  g += mamaAt(cam, 1, 900, RFL, { t, look: a5 ? [14, 0] : (a6 ? [-14, -2] : (dd3 ? [-12, -4] : [12, -6])), brow: a5 ? 1 : (a6 ? .8 : .4), amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a6 ? -6 : 3, flip: a6 || dd3 ? -1 : 1 });
  const end = t > LE('q6') + .2;
  g += chAt(cam, 1300, RFL, sakina, { t, move: end ? 'thumbsUp' : (dd3 ? 'scared' : 'idle'), mt: t, yaw: end ? .05 : -.4, expr: end ? 'wink' : (dd3 ? 'surprised' : 'smug'), amp: amp('SAKINA') });
  const qIn = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(1320, 1110, qIn), qy = lerp(1080, RFL + 10, qIn), qd = lerp(1.3, 1, qIn);
  g += qAt(cam, qd, qx, qy, { t, flip: -1, look: kn ? [-14, -4] : (q6 ? [-12, -4] : (dd3 ? [-10, 2] : [-10, -2])), mouth: kn || q6 ? 'talk' : (dd3 ? 'o' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armR: 20, armL: kn ? 120 : (q6 ? 70 + 20 * Math.sin(t * 7) : 20), blink: dd3 ? 0 : blink(t) });
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (dd3) g += SH(560, hookBig('SUNEHRA', 'BACHCHA?!', t, LS('dd3') + 1.2, LS('dd3') + 1.5, HY())) + `<g transform="translate(${WIDE ? 1000 : 560},${WIDE ? -200 : 40})">${shaqMeter(lerp(.5, .9, seg(t, LS('dd3'), LE('dd3'))), seg(t, LS('dd3') + .2, LS('dd3') + .4) * (1 - seg(t, LS('a6') + .8, LS('a6') + 1.1)), t)}</g>`;
  if (a6 && t > LS('a6') + 1.0) g += SH(-560, T(540, HY(60), 84, 'CHASHMA SIR PAR!', { fill: '#fff', shadow: C.red, op: seg(t, LS('a6') + 1.0, LS('a6') + 1.3) }));
  if (found && t < LS('q6')) g += puff(t, LE('a6') + .2, .9, WIDE ? 1300 : 760, HY(560), 100, '#fff27a', 'HAHAHA!', 40, -6);
  if (q6 && t > LS('q6') + .5) g += hookBig('SUUSUU', 'BREAK!', t, LS('q6') + .5, LS('q6') + .8, HY());
  const wk = LE('q6') + .4;
  if (t > wk) g += puff(t, wk, 1.0, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'WINK!', 50, 6) + T(540, HY(80), 92, 'SHHH... RAAZ SAFE!', { fill: C.gold, shadow: '#000', op: clamp((t - wk) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN…": the chidiya ghar: Basim's red cap lies in the bhaalu enclosure, Basim already has a leg over the railing,
//   the bhaalu lumbers over — Zahra Miss: "Basim! Jangla mat phaando!" (Ep 27 "Chidiya Ghar Ka Jangla") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = camKW(t, [[0, camA(1, 600, 960, 1.0, 540, 900)], [.05, camA(1, 660, 940, 1.12, 540, 890), D]]);
  let g = zooSet(t, cam);
  { const bx = lerp(1020, 830, ease(seg(t, .1, D))), p = proj(1.6, cam, bx, 985); g += bhaalu(p.x, p.y, .8 * p.s, t, { flip: -1, roar: t > 1.6 }); }
  { const p = proj(1.6, cam, 700, 995); g += capP(p.x, p.y, .7 * p.s, 10); }
  g += zooRail(cam);
  g += chAt(cam, 560, 1300, basim, { t, move: 'idle', mt: t, yaw: Math.PI * .85, expr: 'determined', pose: q => { q.legR.sw = 1.5; q.legR.kn = 1.3; q.armL.sw = 1.2; q.armL.el = .4; q.armR.sw = .9; q.lean = .2; } }, 100);
  g += chAt(cam, 290, 1300, zahra, { t, move: on('zm', t) ? 'shout' : 'scared', mt: t, yaw: .7, expr: on('zm', t) ? 'shout' : 'scared', amp: amp('ZAHRA MISS') }, 110);
  g += vig(.35);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += SH(560, `<g transform="translate(540,${HY(250)}) scale(${back(seg(t, 1.0, 1.3))}) rotate(3)">${T(0, 0, 96, 'BHAALU KA JANGLA!', { fill: '#fff', shadow: C.red, sw: 10 })}</g>`);
  g = shake(g, t < .3 ? .6 : .1, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina + Dadi ============
const NV = 3.37;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'GARAM CHEEZON SE', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 100, 92, 'DOOR RAHO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'bado ko bulao', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 110 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + dadi({ x: x + 150 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t + 1, yaw: -.2, expr: 'happy' });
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
