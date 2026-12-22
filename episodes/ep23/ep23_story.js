// ======================= EPISODE 23 — "Baba Ka Tiffin" (scenes) =======================
// A sunny winter morning at Ammar's building site in the dhalaan gali. The motor ghirni jams ON: its hook has caught Baba's tiffin and yanks it up the
// half-built house; it swings over the gali dripping dal on Officer Gill's cap. Baba's office bus comes in 2 minutes. Basim runs UNDER the scaffold
// to catch it. Susuman: the dal box falls (catch) - ESCALATION: the hook slips, the tiffin hits the scaffold plank, the bricks slide off over Basim -
// "Pehle Basim... tiffin baad mein!"; Officer Gill catches the tiffin, Ammar switches the motor off; the bus comes; Ammar's lesson.
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const S0 = id => TL.scenes.find(s => s.id === id).start;
const mamaL = (cam, x, o = {}, dy = 0) => at(1, cam, x, G(x) + 40 + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const footY = (cam, x, dy = 0) => proj(1, cam, x, G(x) + 40 + dy);
const hp = (cam, x, H) => proj(1, cam, x, laneY(x, H));       // screen point at height H above the feet line
function cryFx(cam, x, t, k, dy = 0, s = 1) {
  if (k <= 0) return '';
  const f = proj(1, cam, x + 6, G(x) + 40 + dy - 395 * SKR * 1.18 * s), fl = footY(cam, x, dy);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
function powerBar(p, y, k = 1) {
  if (k <= 0) return '';
  return `<g opacity="${clamp(k).toFixed(2)}"><rect x="140" y="${y}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, y + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${y + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${y + 89}" width="${692 * clamp(p)}" height="36" rx="18" fill="${p < .45 ? (Math.sin(ABS * 18) > 0 ? '#ff3b30' : '#ff9a3a') : (p > .99 ? '#ff3b30' : C.gold)}"/>${T(540, y + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, y + 107, .7)}</g>`;
}
const SH = (dx, g, dy = 0) => g && WIDE ? `<g transform="translate(${dx},${dy})">${g}</g>` : g;
const flash = (t, a, d = .25, op = .5, col = '#fff') => t > a && t < a + d ? `<rect width="1080" height="1920" fill="${col}" opacity="${(op * (1 - (t - a) / d)).toFixed(2)}"/>` : '';
const puff = (t, a, d, x, y, r, col, txt, size, rot = -6) => t > a && t < a + d ? `<g transform="translate(${x},${y}) scale(${back(seg(t, a, a + .22))})">${burst(0, 0, r, col, txt, size, rot, 1 - seg(t, a + d - .3, a + d))}</g>` : '';
const AL = id => L(id).abs, AE = id => L(id).abs + L(id).d;
const R0 = () => S0('rescue');
const TS = 1.1;   // tiffin scale in the world

// ---------------- world timing (rescue-local seconds) ----------------
const RZ = { in0: 0, in1: 1.3, latch: 4.6, drop0: 4.75, catch1: 5.6, slip: 7.9, hitP: 8.3, slow0: 8.5, slow1: 12.5, save: 12.35, scoop: 12.8, land: 13.35, thud: 12.95, catchG: 13.55, give: 13.6, sw: 17.0, off: 17.3, busIn: 17.9, busStop: 19.8, hand: 25.0, run0: 26.2, run1: 27.5, amW: 27.0 };
const rz = k => R0() + RZ[k];
// the hook (and the tiffin hanging on it) while it is still on the rope
function hookAt(abs) {
  const w = S0('why');
  let L, amp;
  if (abs < 1.3) { const k = eout(seg(abs, 0, 1.3)); L = lerp(900, 330, k); amp = 6 + 16 * k; }
  else if (abs < w + 6) { const k = ease(seg(abs, 1.3, w + 6)); L = lerp(330, 150, k); amp = lerp(22, 13, k); }
  else { L = 150 + 6 * Math.sin(abs * 7) * (abs < R0() ? 1 : 0); amp = 13; }
  if (abs > rz('slip') - .7) amp = lerp(13, 30, seg(abs, rz('slip') - .7, rz('slip')));
  return hookPend(abs, L, amp);
}
function tiffinAt(abs) {
  const r = R0(), open = seg(abs, rz('latch') - .35, rz('latch')), tiers = abs < rz('latch') ? 3 : 2;
  if (abs < rz('slip')) { const h = hookAt(abs); return { hx: h.hx, hy: h.hy, x: h.hx, y: h.hy + 68 * TS, rot: h.rot, open, tiers, on: 1 }; }
  const h0 = hookAt(rz('slip')), plank = { x: 2160, y: laneY(2160, PL.H + 40) };
  if (abs < rz('hitP')) { const u = seg(abs, rz('slip'), rz('hitP')); return { hx: h0.hx, hy: h0.hy, x: lerp(h0.hx, plank.x, u), y: lerp(h0.hy + 68 * TS, plank.y - 150, u * u), rot: lerp(h0.rot, 40, u), open: 1, tiers: 2, on: 0 }; }
  const gl = { x: GX - 50, y: laneY(GX - 50, 330) };
  if (abs < rz('catchG')) {
    const u = seg(abs, rz('hitP'), rz('catchG')), w = u < .1 ? u * 2 : .2 + (u - .1) / .9 * .8;   // most of the arc is in slow-mo
    return { hx: h0.hx, hy: h0.hy, x: lerp(plank.x, gl.x, w), y: lerp(plank.y - 150, gl.y - 120, w) - 420 * Math.sin(w * Math.PI), rot: 40 + 520 * w, open: 1, tiers: 2, on: 0 };
  }
  const gx = gillX(abs - r), bx = babaX(abs - r);
  if (abs < rz('hand')) return { x: gx - 50, y: laneY(gx - 50, 330) - 120 + 6 * Math.sin(abs * 9), rot: 4 * Math.sin(abs * 5), open: 0, tiers: 2, on: 0, held: 'gill' };
  const k = ease(seg(abs, rz('hand'), rz('hand') + .5));
  return { x: lerp(gx - 50, bx + 60, k), y: laneY(lerp(gx - 50, bx + 60, k), lerp(330, 300, k)) - 120, rot: 0, open: 0, tiers: 2, on: 0, held: 'baba' };
}
function gillX(t) { return t < RZ.save ? GX : (t < RZ.catchG ? lerp(GX, GX - 60, ease(seg(t, RZ.save + .3, RZ.catchG))) : (t < 22.3 ? GX - 60 : lerp(GX - 60, BABX - 150, ease(seg(t, 22.3, 24.6))))); }
function babaX(t) { return t < RZ.run0 ? BABX : lerp(BABX, 2930, ease(seg(t, RZ.run0, RZ.run1))); }
function drawTiffin(cam, t, o = {}) {
  const T0 = tiffinAt(ABS); if (T0.hide) return '';
  let g = '';
  if (T0.on) { const h = proj(1, cam, T0.hx, T0.hy); g += '' }
  const p = proj(1, cam, T0.x, T0.y);
  return g + tiffin23(p.x, p.y - 68 * TS * p.s, TS * p.s, T0.rot, t, { open: T0.open, tiers: T0.tiers, drip: T0.open > .3 || ABS < S0('why') + 2 });
}
const rigW = (t, o = {}) => { const T0 = tiffinAt(ABS); return pulleyRig(t, o) + (T0.on ? hookRope(T0.hx, T0.hy) : hookRope(hookAt(ABS).hx, Math.min(hookAt(ABS).hy, wheelPt().y + 200))); };
// the dal box: in the tiffin, falling, in Susuman's hand, then Basim holds it
function dalAt(abs, cam) {
  const r = R0(); if (abs < rz('latch') || abs > rz('off') + 30) return null;
  if (abs < rz('catch1')) { const T0 = tiffinAt(rz('latch')), u = seg(abs, rz('drop0'), rz('catch1')), y0 = T0.y + (2 * 62 + 35) * TS, hand = susuHand(rz('catch1') - r); return { x: lerp(T0.x, hand.x, u), y: lerp(y0, hand.y, u * u), rot: 30 * u }; }
  if (abs < rz('land') + .2) { const h = susuHand(abs - r); return { x: h.x, y: h.y, rot: 0 }; }
  const k = ease(seg(abs, rz('land') + .2, rz('land') + .6)), h = susuHand(RZ.land + .2), bx = basimX(abs - r), b = { x: bx + 34, y: laneY(bx + 34, 250) };
  return { x: lerp(h.x, b.x, k), y: lerp(h.y, b.y, k), rot: 0 };
}

// ---------------- Susuman at the site ----------------
const SS = .66, REACH = 468 * SS;
function susuPose(t) {
  if (t < RZ.in1) { const k = eout(seg(t, RZ.in0, RZ.in1)); return { x: lerp(1450, 1880, k), H: lerp(1350, 300, k), rot: lerp(55, 6, k), arms: [160, 172], mouth: 'grin' }; }
  if (t < RZ.latch) return { x: 1880 + 14 * Math.sin(t * 2), H: 300 + 16 * Math.sin(t * 4), rot: 0, arms: [30, 120 + 20 * Math.sin(t * 9)], mouth: 'talk' };
  if (t < RZ.catch1) { const k = ease(seg(t, RZ.latch, RZ.catch1)); return { x: lerp(1880, 1990, k), H: lerp(300, 70, k) + 60 * Math.sin(k * Math.PI), rot: 30 * Math.sin(k * Math.PI), arms: [165, 172], mouth: 'shout', dash: 1 }; }
  if (t < RZ.save) { const k = ease(seg(t, RZ.catch1, RZ.catch1 + .8)); return { x: lerp(1990, 1900, k), H: lerp(70, 260, k) + 10 * Math.sin(t * 4), rot: 0, arms: [172, t > RZ.slip ? 40 : 172], mouth: 'grin', look: t > RZ.slip }; }
  if (t < RZ.scoop) { const k = ease(seg(t, RZ.save, RZ.scoop)); return { x: lerp(1900, 2100, k), H: lerp(260, 40, k), rot: 35 * k, arms: [172, 60], mouth: 'shout', dash: 1 }; }
  if (t < RZ.land) { const k = ease(seg(t, RZ.scoop, RZ.land)); return { x: lerp(2100, 1880, k), H: lerp(40, 110, k) - 40 * Math.sin(k * Math.PI), rot: lerp(35, -10, k), arms: [172, 60], mouth: 'grin', carry: 1 }; }
  if (t < RZ.off) return { x: lerp(1880, 1960, ease(seg(t, RZ.land, RZ.land + .8))), H: lerp(110, 280, ease(seg(t, RZ.land, RZ.land + .8))) + 10 * Math.sin(t * 4), rot: 0, arms: [t < RZ.land + .5 ? 120 : 40, 150], mouth: 'grin' };
  const k = ease(seg(t, RZ.off, RZ.off + .8)); return { x: lerp(1960, 1300, k), H: lerp(280, 1500, k), rot: -40 * k, arms: [170, 170], mouth: 'grin' };
}
function susuHand(t) { const s = susuPose(t); return { x: s.x - 10, y: laneY(s.x, s.H + REACH + 105) }; }
function basimX(t) { return t < RZ.scoop ? 2110 : (t < RZ.land ? lerp(2180, 1950, ease(seg(t, RZ.scoop, RZ.land))) : 1730 + 220 * (1 - ease(seg(t, RZ.land, RZ.land + .5)))); }
function susuAtSite(cam, t, talk) {
  if (t > RZ.off + .8) return '';
  const s = susuPose(t), p = hp(cam, s.x, s.H);
  let g = susuLight(p.x, p.y - 230 * p.s, 330 * p.s, .7, t);
  g += susuFly(p.x, p.y, SS * p.s, t, { rot: s.rot, armL: s.arms[0], armR: s.arms[1], look: s.look ? [8, -14] : [0, 0], shades: s.look ? 0 : 1, brow: s.look ? 1 : 0, mouth: talk ? 'talk' : s.mouth, amp: amp('QASIM'), legL: -26 + 6 * Math.sin(t * 6), legR: 26 - 6 * Math.sin(t * 6), power: .9 });
  if (s.dash) g += `<path d="M${p.x - 330 * p.s},${p.y - 300 * p.s} L${p.x - 60 * p.s},${p.y - 120 * p.s}" stroke="${C.gold}" stroke-width="${26 * p.s}" stroke-linecap="round" opacity=".5"/>`;
  return g;
}

// ============ 1 COLD OPEN (0 s) — WHOOSH: the hook yanks Baba's tiffin off the brick pile and up the half-built house; it swings over the gali and
//   dal splashes on Officer Gill's cap — Basim: "Baba ka tiffin upar udd gaya!" — Gill: "Arre! Meri topi par ye dal kahan se aayi?" — Baba jumps for
//   it: "Mera tiffin! Meri bus do minute mein aa jayegi!" ============
function E_cold(t) {
  const D = sdur('cold'), b4 = on('b4', t), og1 = on('og1', t, .1, .2), bb1 = on('bb1', t, .1, .2);
  const cam = camK(t, [[0, [2000, .8, 1370, 540]], [.05, [1990, .88, 1380, 540], 2.2], [LS('og1') - .25, [2060, 1.22, 1420, 540], .6], [LS('bb1') - .3, [2250, 1.05, 1390, 540], .6], [LS('bb1') + 1.9, [2080, .8, 1370, 540], 1.3]]);
  const S = siteSet(t, cam);
  let g = S.back + layer(1, cam, winch(t, { spin: 1, spark: .5 }) + rigW(t, { spin: 1, spark: t > 1.3 ? .5 : 0 }) + scaffoldFront(t, 0) + bricksAt(t, 0, .2));
  // Ammar at the winch, banging the switch
  g += onLane(1, cam, WX - 300, ammar, { s: SKR * 1.02, t, move: 'punch', mt: t * .8, yaw: .7, expr: 'surprised' }, { w: 110 });
  // Basim pointing
  g += onLane(1, cam, 1790, basim, { s: SKR, t, move: 'point', mt: t, yaw: .5, expr: b4 ? 'shout' : 'surprised', amp: amp('BASIM'), pose: q => { q.armR.sw = -2.4; q.armL.sw = -2.2 + .2 * Math.sin(t * 8); } }, { w: 90 });
  // Officer Gill right under the tiffin: the dal lands on his cap
  const splat = seg(t, .75, .95);
  g += onLane(1, cam, 2030, officer, { s: SKR, t, move: og1 ? 'holdHead' : (t < .8 ? 'idle' : 'scared'), mt: t, yaw: og1 ? .3 : -.2, expr: og1 ? 'surprised' : (t < .8 ? 'neutral' : 'surprised'), amp: amp('OFFICER GILL') }, { w: 100 });
  { const p = hp(cam, 2030, 640); g += dalCap(p.x, p.y, p.s, splat, t); }
  // Baba: jumps for it, then shouts
  const jump = t > 3.6 && t < 4.5 ? -120 * Math.sin(seg(t, 3.6, 4.5) * Math.PI) : 0;
  g += onLane(1, cam, 2260, baba, { s: SKR, t, move: jump ? 'jump' : (bb1 ? 'shout' : 'scared'), mt: jump ? seg(t, 3.5, 4.6) * 1.2 : t, yaw: bb1 ? .2 : -.5, expr: bb1 ? 'shout' : 'surprised', amp: amp('BABA') }, { w: 110, h: -jump }, jump);
  { const p = hp(cam, 2300, 200); g += `<g transform="translate(${p.x},${p.y}) scale(${p.s})"><rect x="-10" y="-10" width="96" height="70" rx="10" fill="#6b4a2a" stroke="${C.ink}" stroke-width="5"/><path d="M14,-10 q24,-26 48,0" stroke="${C.ink}" stroke-width="6" fill="none"/></g>`; }
  g += drawTiffin(cam, t);
  if (t < 1.4) { const T0 = tiffinAt(ABS), p = proj(1, cam, T0.x, T0.y); g += speed(p.x + 20, p.y + 260 * p.s, 0, .8 * (1 - seg(t, 1.0, 1.4)), 4) + `<path d="M${p.x},${p.y + 120 * p.s} v${(300 * p.s * (1 - seg(t, .8, 1.4))).toFixed(0)}" stroke="#fff" stroke-width="${18 * p.s}" stroke-linecap="round" opacity=".6"/>`; }
  if (t > .7 && t < 1.6) { const p = hp(cam, 2030, 700); g += splashBurst(p.x, p.y, .8 * p.s, seg(t, .75, 1.6)); }
  g += S.front;
  g += hook0('TIFFIN', 'UDD GAYA!', t, 2.3);
  if (og1) g += hookBig('DAL', 'TOPI PAR!', t, LS('og1') + 1.4, LS('og1') + 1.7, HY());
  if (bb1) g += SH(-560, hookBig('BUS AANE', 'WALI HAI!', t, LS('bb1') + .9, LS('bb1') + 1.2, HY()));
  g += busClock(t > LS('bb1') + 1.6 ? seg(t, LS('bb1') + 1.6, LS('bb1') + 1.9) : 0);
  g += puff(t, .72, .9, WIDE ? 1150 : 760, HY(430), 120, '#f0b429', 'CHHAPP!', 46, 6);
  g += flash(t, -.01, .12, .15);
  g = shake(g, t < .35 ? .9 * (1 - t / .35) : (Math.abs(t - .8) < .15 ? .5 : .04), t);
  return g + capFor('cold', t);
}
// ticking "BUS IN m:ss" badge (counts down twice as fast as real time; 0:00 when the bus pulls in)
function busClock(k) {
  if (k <= 0) return '';
  const left = Math.min(120, Math.max(0, Math.round(120 - (ABS - AE('bb1')) * (120 / (rz('busStop') - AE('bb1')))))), mm = Math.floor(left / 60), ss = String(left % 60).padStart(2, '0');
  const x = WIDE ? 1460 : 900, y = WIDE ? VY0 + 150 : 130, s = 1, red = left < 30 && Math.sin(ABS * 14) > 0;
  return `<g transform="translate(${x},${y}) scale(${(s * back(k)).toFixed(3)})"><rect x="-150" y="-62" width="300" height="124" rx="28" fill="${red ? '#e0222c' : '#fff'}" stroke="${C.ink}" stroke-width="7"/>${busIcon(-92, 0, .9)}${T(40, 24, 64, `${mm}:${ss}`, { fill: red ? '#fff' : C.ink, sw: 0, ls: 1 })}</g>`;
}
const busIcon = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-36" width="80" height="62" rx="10" fill="#f2b631" stroke="${C.ink}" stroke-width="5"/><rect x="-32" y="-28" width="64" height="22" rx="4" fill="#bfe6f2"/><circle cx="-22" cy="28" r="10" fill="#333"/><circle cx="22" cy="28" r="10" fill="#333"/></g>`;

// ============ 2 WHY — Ammar bangs the jammed switch: "Ghirni ki motor atak gayi! Rassi rukti hi nahi!" — Sakina + Qasim run up: "Usmein to Mama ki
//   biryani hai!" — Basim runs UNDER the scaffold: "Main neeche se pakad lunga!" — Ammar: "Basim! Banti imaarat ke neeche nahi!" — Gill blows his
//   whistle, arms out: "Sab peeche hato! Eent gir sakti hai!" (the bricks on the plank wobble) ============
function E_why(t) {
  const D = sdur('why'), am1 = on('am1', t, .1, .2), k1 = on('k1', t, .1, .2), b1 = on('b1', t, .1, .2), am2 = on('am2', t, .1, .2), og2 = on('og2', t, .1, .3);
  const cam = camK(t, [[0, [1420, 1.2, 1390, 540]], [.05, [1440, 1.3, 1410, 540], 2.6], [LS('k1') - .35, [1300, 1.15, 1390, 540], .6], [LS('b1') - .4, [1900, .9, 1380, 540], .9], [LS('am2') - .3, [1600, 1.0, 1380, 540], .7], [LS('og2') - .3, [2000, .95, 1380, 540], .7], [LE('og2') - 1.2, [2020, 1.05, 1390, 540], 1.4]]);
  const S = siteSet(t, cam), wob = seg(t, LS('og2') - .5, LS('og2') + .3);
  let g = S.back + layer(1, cam, winch(t, { spin: 1, spark: am1 ? 1 : .5, sw: am1 ? (Math.sin(t * 9) > 0 ? 1 : 0) : 0 }) + rigW(t, { spin: 1, spark: .8 }) + scaffoldFront(t, 0) + bricksAt(t, 0, .3 + .9 * wob));
  g += onLane(1, cam, WX - 300, ammar, { s: SKR * 1.02, t, move: am1 ? 'punch' : (am2 ? 'shout' : 'fightStance'), mt: t, yaw: am2 ? .6 : .8, expr: am1 ? 'angry' : (am2 ? 'shout' : 'determined'), amp: amp('AMMAR') }, { w: 110 });
  // Sakina + Qasim run in from up the lane
  const sk = ease(seg(t, LS('k1') - 1.4, LS('k1') + .1)), sx = lerp(600, 1180, sk), qx = sx - 160, mv = sk > 0 && sk < 1;
  g += onLane(1, cam, sx, sakina, { s: SKR, t, move: mv ? 'run' : (k1 ? 'shout' : (og2 ? 'scared' : 'holdHead')), mt: t, yaw: mv ? Math.PI / 2 * .8 : .5, expr: k1 ? 'shout' : 'scared', amp: amp('SAKINA'), speed: 1.3 }, { w: 100 });
  const dd = walkK(t, 30);
  g += Q(cam, qx, { t, look: [14, -10], mouth: 'o', brow: 1, legL: mv ? dd : 0, legR: mv ? -dd : 0, armL: mv ? 60 + 25 * Math.sin(t * 15) : 40, armR: mv ? 60 - 25 * Math.sin(t * 15) : 40, blink: blink(t), tilt: mv ? 6 : 0 }, { w: 110 }, mv ? -12 * Math.abs(Math.sin(t * 15)) : 0);
  // Basim: runs from beside Ammar under the plank, arms up
  const br = ease(seg(t, LS('b1') + .2, LS('b1') + 1.6)), bx = lerp(1790, 2110, br);
  g += onLane(1, cam, bx, basim, { s: SKR, t, move: br > 0 && br < 1 ? 'run' : (br >= 1 ? 'celebrate' : (b1 ? 'talk' : 'point')), mt: t, yaw: br > 0 && br < 1 ? Math.PI / 2 * .8 : .2, expr: br >= 1 ? 'happy' : 'determined', amp: amp('BASIM'), speed: 1.3 }, { w: 90 });
  // Officer Gill + Baba
  g += onLane(1, cam, 2320, officer, { s: SKR, t, move: og2 ? 'present' : 'scared', mt: t, yaw: og2 ? -.5 : -.3, expr: og2 ? 'shout' : 'surprised', amp: amp('OFFICER GILL') }, { w: 100 });
  { const p = hp(cam, 2320, 640); g += dalCap(p.x, p.y, p.s, 1, t); }
  g += onLane(1, cam, 2560, baba, { s: SKR, t, move: 'holdHead', mt: t, yaw: -.4, expr: 'scared' }, { w: 110 });
  g += drawTiffin(cam, t);
  g += S.front;
  if (am1) g += hookBig('MOTOR', 'ATAK GAYI!', t, LS('am1') + .9, LS('am1') + 1.2, HY());
  if (k1) { g += SH(-560, hookBig('MAMA KI', 'BIRYANI!', t, LS('k1') + .6, LS('k1') + .9, HY())); }
  if (b1 || (t > LE('b1') && t < LS('am2'))) g += SH(560, T(540, HY(60), 96, 'NEECHE SE?!', { fill: '#fff', shadow: C.red, op: seg(t, LS('b1') + .7, LS('b1') + .9) }));
  if (am2) g += hookBig('BANTI IMAARAT', 'KE NEECHE NAHI!', t, LS('am2') + .4, LS('am2') + 1.3, HY());
  if (og2) { g += SH(-600, hookBig('EENT GIR', 'SAKTI HAI!', t, LS('og2') + 1.0, LS('og2') + 1.3, HY())); g += (seg(t, LS('og2') - .3, LS('og2')) * (1 - seg(t, LS('og2') + .7, LS('og2') + .9)) > 0 ? whistle(WIDE ? 1500 : 860, HY(380), 2.2 * seg(t, LS('og2') - .3, LS('og2')), 1) : ''); }
  if (t > LS('og2') + 1.6) { const p = hp(cam, 2140, PL.H + 60); g += marker(p.x, p.y, 120 * p.s, t, C.red, ''); }
  g += busClock(1);
  g += flash(t, -.01, .2, .4) + flash(t, LS('b1') - .4, .15, .35) + flash(t, LS('og2') - .3, .15, .3);
  g = shake(g, am1 ? .1 : (og2 ? .08 : .03), t);
  return g + capFor('why', t);
}

// ============ 3 GAG — at the edge of the site Mama has Qasim by the hand: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (15 BAAR) → "Abhi
//   nahi! Pehle Baba ka tiffin!" → Sakina: "Mamaaa… mere pair mein kaanta chubh gayaaa…" (fountain tears) → "Haay! Ro mat, ro mat! Dikhao jaldi!" — Mama
//   kneels to her foot and lets go of Qasim → wink → "Jaa jaldi!" → Qasim zips off home ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k2 = on('k2', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k2'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .6, a4s + 1.1)), near = seg(t, a4s + .1, a4s + .9), grin = t > LE('a4') + .05;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const MX0 = 1080, QX = 930, SX = 1330;
  let cam = camF(QX + 90, 1.2, 1350, 540);
  cam = lerpCam(cam, camF(QX + 170, 1.3, 1370, 540), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camF(SX - 60, 1.42, 1380, 540), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, LE('jj') - .7, LE('jj') + .1))));
  cam = lerpCam(cam, camF(QX + 120, .98, 1340, 540), ease(seg(t, LE('jj') - .7, LE('jj') + .1)));
  const S = siteSet(t, cam);
  let g = S.back + layer(1, cam, winch(t, { spin: 1, spark: .5 }) + rigW(t, { spin: 1, spark: .8 }) + scaffoldFront(t, 0) + bricksAt(t, 0, .5));
  // Mama: holds Qasim's hand, then kneels to Sakina's foot
  const mx = lerp(MX0, SX - 165, ease(near));
  g += mamaL(cam, mx, { t, look: pf ? [-14, 0] : (a2 ? [14, -10] : (cryK > .2 || near > 0 ? [16, 4] : [-14, -4])), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? -6 : (near > 0 ? 14 : 0), blink: blink(t, 2.7) }, near > 0 ? 18 * ease(near) : 0);
  // Sakina: lifts one foot and wails
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? -.1 : -.45, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA'), pose: cryK > .1 && !grin ? (q => { q.legR.sw = -.6; q.legR.kn = 1.6; }) : undefined }, { w: 100 });
  g += cryFx(cam, SX, t, cryK);
  // Qasim
  const dd = Math.sin(t * 16), held = t < a4s + .3;
  let qx = QX; if (zip > 0) qx = lerp(QX, -330, eout(zip) * .9 + zip * .1);
  if (held) { const a = hp(cam, QX + 40, 300), b = hp(cam, mx - 40, 330); g += `<path d="M${a.x},${a.y} Q${(a.x + b.x) / 2},${(a.y + b.y) / 2 + 20} ${b.x},${b.y}" stroke="#c98b5c" stroke-width="${16 * a.s}" stroke-linecap="round" fill="none"/>`; }
  if (zip < .97) g += `<g opacity="${(1 - seg(zip, .8, .97)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [12, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : (held ? 70 : 6), blink: blink(t) }) + '</g>';
  if (zip > 0 && zip < .9) { const p = footY(cam, qx); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5) + dust(p.x + 80, p.y, zip, 6, 70); }
  g += drawTiffin(cam, t);
  g += S.front;
  g += tally22(15, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('PEHLE', 'BABA KA TIFFIN!', t, LS('a2') + .6, LS('a2') + .9, HY());
  if (k2) g += SH(-560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('KAANTA', 'NIKALO!', t, a4s + .4, a4s + .7, HY());
  if (grin && t < LE('jj') + .3) g += T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LE('a4') + .1, LE('a4') + .35) });
  const ik = seg(t, .3, .7) * (1 - seg(t, k1s - .5, k1s - .1));
  g += siteInset(t, ik, WIDE ? 1380 : 850, WIDE ? VY0 + 420 : 700, 165, 'BASIM KHATRE MEIN!', 'insG');
  g += busClock(1);
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! ============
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
  if (t > .6 && open < 1) g += powerBar(p, by, seg(t, .6, .8) * (1 - open));
  if (t > 1.4 && open === 0) g += siteInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 600 : 1000, 170, 'TIFFIN LATKA HAI!', 'insP');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  Susuman swoops in: "Basim! Wahan se hato!" — Basim, arms up under the plank: "Bas ek second… aa gaya, aa gaya!" · 4.6 KHATAK, the latch opens and the
//  dal box drops at Basim — Susuman dives, catches it: "Dal bach gayi!" · ESCALATION 7.9: the hook slips, the tiffin hits the plank — DHAKK — the plank
//  tips and the bricks slide off over Basim (slow-mo) — Sakina: "Eentein gir rahi hain! Basim!" — "Pehle Basim… tiffin baad mein!" — he scoops Basim
//  out, the bricks THUD where he stood; the tiffin flies… Officer Gill dives: "Tiffin mera! Pakad liya!" · Ammar: "Main motor band karta hoon!" (the
//  wheel stops) · Susuman is gone · the bus pulls in (0:00) — Baba: "Mera tiffin? Bus aa gayi!" — Gill: "Haazir hai, Baba ji! Thodi dal meri topi mein
//  hai!" — Baba runs for the bus · Ammar's lesson · Basim: "Sorry, Ammar Chacha!" ============
const BUSAT = 3520;
function busX(t) { return t < RZ.busIn ? 5200 : lerp(5200, BUSAT, eout(seg(t, RZ.busIn, RZ.busStop))); }
function E_rescue(t) {
  const D = sdur('rescue'), SLOW = t > RZ.slow0 && t < RZ.slow1, DX = 2080;
  const cam = camK(t, [[0, [DX - 60, .78, 1380, 540]], [RZ.in1 - .2, [DX - 120, .86, 1400, 540], .8], [LS('b2') - .3, [DX + 10, 1.0, 1420, 540], .6], [RZ.latch - .1, [DX - 60, .86, 1390, 540], .4],
    [LS('q2') - .2, [DX - 130, 1.05, 1420, 540], .6], [RZ.slip - .1, [DX, .8, 1380, 540], .4], [RZ.slow0 + .2, [DX + 20, .92, 1410, 540], 2.5], [LS('q3') - .3, [DX - 40, 1.1, 1430, 540], .8], [RZ.save - .05, [DX + 40, .8, 1380, 540], .3],
    [LS('og4') - .2, [GX - 120, 1.15, 1410, 540], .6], [LS('am3') - .3, [1500, 1.1, 1400, 540], .6], [RZ.busIn - .2, [2500, .78, 1370, 540], 1.0], [LS('bb2') - .2, [BABX - 50, 1.05, 1390, 540], .7], [LS('og5') - .1, [2420, 1.0, 1390, 540], .8],
    [RZ.run0 - .1, [2650, .82, 1380, 540], .9], [LS('am4') - .5, [1800, 1.08, 1400, 540], 1.0], [LS('b3') - .2, [1780, 1.2, 1410, 540], .6]]);
  const tilt = ease(seg(t, RZ.hitP, RZ.hitP + .5)), bf = t < RZ.hitP + .2 ? 0 : (t < RZ.slow1 ? .82 * seg(t, RZ.hitP + .2, RZ.slow1) : lerp(.82, 1, seg(t, RZ.slow1, RZ.thud + .1)));
  const spin = 1 - seg(t, RZ.sw, RZ.sw + .6);
  const S = siteSet(t, cam, { bus: cityBus(t, busX(t)) });
  let g = S.back + layer(1, cam, winch(t, { spin, spark: spin * .9, sw: seg(t, RZ.sw - .1, RZ.sw + .1) }) + rigW(t, { spin, spark: spin * (t > RZ.slip ? 1 : .6) }) + scaffoldFront(t, tilt));
  // Ammar
  const amw = ease(seg(t, RZ.amW, RZ.amW + 1.4)), ax = lerp(WX - 300, 1640, amw), am3 = on('am3', t), am4 = on('am4', t);
  g += onLane(1, cam, ax, ammar, { s: SKR * 1.02, t, move: amw > 0 && amw < 1 ? 'walk' : (t > RZ.sw - .5 && t < RZ.sw + .4 ? 'punch' : (am4 ? 'talk' : (am3 ? 'shout' : (t > LE('am4') ? (t > LE('b3') ? 'thumbsUp' : 'listen') : (t > RZ.sw + .4 && t < RZ.amW ? 'thumbsUp' : 'fightStance'))))), mt: t, yaw: amw > 0 && amw < 1 ? Math.PI / 2 * .7 : .7, expr: am4 ? 'neutral' : (t > RZ.sw ? 'happy' : 'determined'), amp: amp('AMMAR') }, { w: 110 });
  // Sakina by the SAAVDHAAN board
  const k3 = on('k3', t, .1, .3);
  g += onLane(1, cam, 1150, sakina, { s: SKR, t, move: k3 ? 'point' : (t > RZ.land + .3 && t < RZ.busIn ? 'celebrate' : (t > RZ.slip ? 'holdHead' : 'scared')), mt: t, yaw: .6, expr: k3 ? 'shout' : (t > RZ.land + .3 ? 'happy' : 'scared'), amp: amp('SAKINA'), pose: k3 ? (q => { q.armR.sw = -2.0; }) : undefined }, { w: 100 });
  // Basim
  const b2 = on('b2', t), bx = basimX(t), carried = t > RZ.scoop && t < RZ.land;
  if (!carried) {
    const st = t < RZ.slip ? (b2 ? 'jump' : 'celebrate') : (t < RZ.scoop ? 'scared' : (on('b3', t) ? 'talk' : (t > RZ.land + 1.2 ? 'listen' : 'scared')));
    g += onLane(1, cam, bx, basim, { s: SKR, t, move: st, mt: st === 'jump' ? (t * .9) % 1.2 : t, yaw: t < RZ.slip ? .2 : (t > RZ.land ? .4 : -.2), expr: t < RZ.slip ? 'happy' : (t > RZ.land + 3 ? 'neutral' : 'scared'), amp: amp('BASIM') }, { w: 90 });
  }
  // Officer Gill + Baba
  const gx = gillX(t), og4 = on('og4', t), og5 = on('og5', t), dive = t > RZ.save + .3 && t < RZ.catchG + .2;
  g += onLane(1, cam, gx, officer, { s: SKR, t, move: dive ? 'present' : (og4 ? 'celebrate' : (og5 ? 'laugh' : (t > RZ.catchG ? 'present' : 'scared'))), mt: t, yaw: t > 22.3 && t < 24.6 ? Math.PI / 2 * .6 : -.3, expr: og4 || og5 ? 'happy' : 'surprised', amp: amp('OFFICER GILL') }, { w: 100 });
  { const p = hp(cam, gx, 640); g += dalCap(p.x, p.y, p.s, 1, t); }
  const bbx = babaX(t), bb2 = on('bb2', t), runB = t > RZ.run0 && t < RZ.run1;
  if (t < RZ.run1 + .1) g += `<g opacity="${(1 - seg(t, RZ.run1 - .3, RZ.run1)).toFixed(2)}">` + onLane(1, cam, bbx, baba, { s: SKR, t, move: runB ? 'run' : (bb2 ? 'shout' : (t > RZ.hand && t < RZ.run0 ? 'celebrate' : 'scared')), mt: t, yaw: runB ? -Math.PI / 2 * .8 : (bb2 ? .4 : -.4), expr: t > RZ.hand ? 'happy' : (bb2 ? 'shout' : 'surprised'), amp: amp('BABA'), speed: 1.3 }, { w: 110 }) + '</g>';
  // bricks (behind Susuman), the tiffin, the dal box
  g += layer(1, cam, bricksAt(t, bf, t < RZ.slip ? .3 : (t < RZ.hitP + .2 ? 1 : 0)));
  if (t > RZ.thud && t < RZ.thud + 1.2) { const p = footY(cam, 2060); g += dust(p.x, p.y, seg(t, RZ.thud, RZ.thud + 1.2), 8, 90 * p.s); }
  if (t < RZ.run1 || tiffinAt(ABS).held !== 'baba') g += drawTiffin(cam, t);
  if (t < RZ.slip) { const T0 = tiffinAt(ABS); if (t > LS('q1') && t < RZ.latch + .4) { const p = proj(1, cam, T0.x, T0.y + 170); g += marker(p.x, p.y, 150 * p.s, t, C.red, ''); } }
  g += susuAtSite(cam, t, ['q1', 'q2', 'q3'].some(i => on(i, t)));
  { const d = dalAt(ABS); if (d) { const p = proj(1, cam, d.x, d.y); g += dalBox(p.x, p.y, TS * p.s, d.rot, t > RZ.latch && t < RZ.catch1 ? 1 : 0); } }
  if (carried) { const s = susuPose(t), p = hp(cam, s.x + 70, s.H - 60); g += basim({ x: p.x, y: p.y, s: SKR * p.s, t, move: 'scared', mt: t, yaw: -.3, expr: 'scared' }); }
  g += S.front;
  // FX + text
  if (on('q1', t)) g += SH(-640, hookBig('BASIM,', 'WAHAN SE HATO!', t, LS('q1') + .1, LS('q1') + .5, HY()), 0);
  if (b2) g += SH(560, hook2('AA GAYA...', t, LS('b2') + 1.0, HY(40), 110, '#fff'), 0);
  g += SH(560, puff(t, RZ.latch - .03, .7, 540, HY(130), 170, '#fff27a', 'KHATAK!', 64), 0);
  if (t > RZ.drop0 && t < RZ.catch1) g += SH(-600, T(540, HY(60), 100, 'DAL GIRI!', { fill: '#fff', shadow: C.red, op: seg(t, RZ.drop0, RZ.drop0 + .15) }));
  g += puff(t, RZ.catch1 - .03, .8, WIDE ? 1330 : 800, HY(430), 130, C.gold, 'LAPAK!', 52, 6);
  if (on('q2', t)) g += SH(-600, hook2('DAL BACH GAYI!', t, LS('q2'), HY(40), 104), 0);
  g += SH(560, puff(t, RZ.slip - .03, .6, 540, HY(130), 190, '#ff6a4a', 'HOOK FISLA!', 56), 0);
  g += SH(-560, puff(t, RZ.hitP - .02, .8, 540, HY(320), 180, '#fff', 'DHAKK!', 70), 0);
  if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.slow1 - .2, RZ.slow1)); g += `<rect width="1080" height="1920" fill="#1a1a2a" opacity="${(.18 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k })); }
  if (k3) g += SH(-600, hookBig('EENTEIN', 'GIR RAHI HAIN!', t, LS('k3') + .1, LS('k3') + .4, HY()), 0);
  if (on('q3', t, .1, .5)) g += SH(560, hookBig('PEHLE BASIM,', 'TIFFIN BAAD MEIN!', t, LS('q3') + .15, LS('q3') + 1.0, HY()), 0);
  g += puff(t, RZ.thud - .02, 1.0, WIDE ? 1250 : 760, HY(470), 150, '#ff9a3a', 'DHAD-DHAD!', 44, 6);
  if (t > RZ.land && t < LS('og4') - .2) g += SH(580, hook2('BASIM SAFE!', t, RZ.land, HY(60), 116), 0) + confetti(t, 12);
  if (og4) g += SH(-600, hookBig('TIFFIN', 'PAKAD LIYA!', t, LS('og4') + .2, LS('og4') + .5, HY()), 0);
  if (am3 || (t > RZ.sw && t < RZ.sw + 1)) g += SH(580, hook2('MOTOR BAND!', t, RZ.sw, HY(60), 110), 0);
  g += puff(t, RZ.off + .05, .8, WIDE ? 1300 : 760, HY(300), 120, C.gold, 'SHOOOM!', 46, -6);
  if (t > RZ.busIn - .3 && t < LS('og5')) g += busClock(seg(t, RZ.busIn - .3, RZ.busIn) * (1 - seg(t, LE('bb2') + .2, LE('bb2') + .5)));
  g += puff(t, RZ.busStop - .1, 1.0, WIDE ? 1450 : 820, HY(430), 130, '#fff', 'PAAAM!', 54, 6);
  if (og5) g += SH(-560, hookBig('DAL', 'TOPI MEIN!', t, LS('og5') + 2.2, LS('og5') + 2.5, HY()));
  if (t > RZ.hand && t < RZ.run1 + .4) { const p = hp(cam, babaX(t), 560); g += heart(p.x, p.y - 30 * Math.sin(t * 3), .8 * p.s); }
  if (am4) g += SH(540, hookBig('BANTI IMAARAT KE', 'NEECHE MAT JAAO!', t, LS('am4') + .4, LS('am4') + 2.0, HY()), 0);
  g += flash(t, -.01, .2, .4) + flash(t, RZ.latch, .12, .4) + flash(t, RZ.slip, .12, .5) + flash(t, RZ.hitP, .12, .4) + flash(t, RZ.busIn - .2, .15, .3);
  g = shake(g, Math.abs(t - RZ.hitP) < .25 ? 1.0 : (Math.abs(t - RZ.thud) < .25 ? 1.1 : (Math.abs(t - RZ.catch1) < .15 ? .5 : (Math.abs(t - RZ.busStop) < .3 ? .3 : .03))), t);
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — at the bus stop: Qasim strolls in: Mama: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Baba on the bus step, waving the
//   tiffin: "Koi sunehra superhero mera tiffin bacha gaya!" — Basim (with the dal box): "Qasim, tumne superhero dekha?" — "Achha? Mujhe to suusuu
//   aayi thi!" — Sakina's wink: RAAZ SAFE! ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), bb3 = on('bb3', t, .1, .2), b5 = on('b5', t, .1, .2), q6 = on('q6', t);
  const MX = 2480, SX = 2640, BX6 = 2790, GX6 = 2150;
  const cam = camK(t, [[0, [2520, 1.0, 1380, 540]], [LS('kn') - .2, [2400, 1.18, 1390, 540], .6], [LS('bb3') - .35, [2880, 1.05, 1380, 540], .6], [LS('b5') - .3, [2700, 1.15, 1390, 540], .5], [LS('q6') - .3, [2440, 1.2, 1390, 540], .5], [LE('q6') - .1, [2560, 1.1, 1390, 540], .6]]);
  const S = siteSet(t * .6 + 40, cam, { bus: cityBus(t, BUSAT) });
  let g = S.back;
  // Baba on the bus step with the tiffin
  { const bxs = 2950, p = hp(cam, bxs, 70); g += onLane(1, cam, bxs, baba, { s: SKR, t, move: bb3 ? 'wave' : (t > LE('bb3') ? 'wave' : 'idle'), mt: t, yaw: -.3, expr: 'happy', amp: amp('BABA') }, { w: 0 }, -70); const q = hp(cam, bxs + 70, 360); g += tiffin23(q.x, q.y, .9 * q.s, 6 * Math.sin(t * 4), t, { tiers: 3 }); }
  g += onLane(1, cam, GX6, officer, { s: SKR, t, move: t > LE('q6') - .3 ? 'laugh' : 'listen', mt: t, yaw: .4, expr: 'happy' }, { w: 100 });
  { const p = hp(cam, GX6, 640); g += dalCap(p.x, p.y, p.s, 1, t); }
  g += mamaL(cam, MX, { t, look: a5 ? [-14, 2] : [14, -2], brow: a5 ? 1 : .4, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a5 ? -4 : 3 });
  const end = t > LE('q6') - .1;
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: end ? 'present' : (b5 ? 'scared' : 'idle'), mt: t, yaw: end ? .05 : -.4, expr: end ? 'wink' : (b5 ? 'surprised' : 'smug'), amp: amp('SAKINA') }, { w: 100 });
  g += onLane(1, cam, BX6, basim, { s: SKR, t, move: b5 ? 'talk' : 'idle', mt: t, yaw: -.5, expr: b5 ? 'happy' : 'neutral', amp: amp('BASIM') }, { w: 90 });
  { const p = hp(cam, BX6 - 34, 250); g += dalBox(p.x, p.y, TS * .9 * p.s, 0, 0); }
  const qIn = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(1950, 2330, qIn);
  g += Q(cam, qx, { t, flip: 1, look: kn ? [14, -4] : (q6 ? [12, -4] : [10, -2]), mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armR: 20, armL: kn ? 120 : (q6 ? 70 + 20 * Math.sin(t * 7) : 20), blink: blink(t) });
  g += S.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (bb3) g += hookBig('SUNEHRA', 'SUPERHERO!', t, LS('bb3') + .8, LS('bb3') + 1.1, HY());
  if (b5) g += T(540, HY(60), 92, 'TUMNE DEKHA?', { fill: '#fff', shadow: C.red, op: seg(t, LS('b5') + .3, LS('b5') + .5) });
  if (q6 && t > LS('q6') + .5) g += hookBig('SUUSUU', 'BREAK!', t, LS('q6') + .5, LS('q6') + .8, HY());
  const wk = LE('q6') + .2;
  if (t > wk) g += puff(t, wk, 1.2, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'WINK!', 50, 6) + T(540, HY(80), 92, 'SHHH... RAAZ SAFE!', { fill: C.gold, shadow: '#000', op: clamp((t - wk) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": winter night in the aangan, smoke pours out under Dada Abu's shut door and from the window —
//   Sakina, coughing: "Dada Abu ka kamra dhuein se bhar gaya!" (Ep 24 "Angeethi Ka Dhuan") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 900 + 40 * t, y: -40, z: 1.05 + .06 * t, px: 540, py: 900 };
  const S = aangan14(t, cam, { open: 0, glow: 0, win: 0, hive: null });
  let g = S.back + `<rect x="-1500" y="-300" width="4100" height="2600" fill="#0d1840" opacity=".55" style="mix-blend-mode:multiply"/>`;
  const dp = proj(1.3, cam, BDOOR, 1030), wp = proj(1.3, cam, KWIN.x + KWIN.w / 2, KWIN.y + KWIN.h / 2);
  g += `<ellipse cx="${dp.x}" cy="${dp.y + 20}" rx="${160 * dp.s}" ry="${18 * dp.s}" fill="#ff8a3a" opacity="${(.5 + .2 * Math.sin(t * 9)).toFixed(2)}" style="mix-blend-mode:screen"/>`;
  g += smokePuffs(dp.x, dp.y, t, 7, 1.0 * dp.s, .9, 1) + smokePuffs(wp.x, wp.y, t + .4, 5, .8 * wp.s, .7, -1);
  g += layer(1, cam, '') + at(1, cam, 1420, 1240, sakina, { s: SKR * 1.1, t, move: 'holdHead', mt: t, yaw: -.4, expr: 'scared', amp: amp('SAKINA') }, { w: 100 });
  g += smokePuffs(540, 1500, t + .9, 5, 1.6, .55, 1) + S.front + vig(.55) + puff(t, LE('ks') - .1, 1.0, WIDE ? 1250 : 800, HY(760), 110, '#c4c7d0', 'KHON KHON!', 40, 6);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += `<g transform="translate(${WIDE ? 1450 : 900},${HY(470)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, t < .3 ? .6 : .05, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina + Basim (with Baba's tiffin) ============
const NV = 3.75;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 84, 'BANTI IMAARAT KE', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 84, 'NEECHE MAT KHADE HO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 176, 56, 'bado ko bulao', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 100 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + basim({ x: x + 130 * s, y, s: SKR * .95 * s, t, move: 'celebrate', mt: t, yaw: -.2, expr: 'happy' }) + `<circle cx="${x + 10 * s}" cy="${y - 700 * s}" r="${130 * s}" fill="url(#lampG)" opacity=".6"/>` + tiffin23(x + 10 * s, y - 760 * s + 10 * Math.sin(t * 3), .95 * s, 8 * Math.sin(t * 2), t, { tiers: 3 });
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 23 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += tiffin23(250, 300, 1.2, 0, 0, { tiers: 3 }) + tiffin23(560, 300, 1.2, 0, .3, { tiers: 2, open: 1 }) + dalBox(850, 380, 1.2) + lab(250, 600, 'tiffin') + lab(560, 600, 'latch open') + lab(850, 600, 'dal box');
  g += `<g transform="translate(300,1000) scale(.8) translate(${-WX},${-G(WX)})">${winch(0, { spark: 1 })}</g>` + lab(300, 1120, 'motor winch') + brick23(700, 900, 1.6) + brick23(800, 960, 1.6, 20) + lab(760, 1120, 'eent');
  g += `<g transform="translate(540,1500) scale(.55)">${busIcon(-500, 0, 3)}${dalCap(300, 0, 3, 1, 0)}</g>` + lab(540, 1880, 'bus clock + dal on the cap');
  return g;
}
