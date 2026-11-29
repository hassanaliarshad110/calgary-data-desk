// ======================= EPISODE 13 — "Dadi Ki Kahani" (scenes) =======================
// Set: the 2.5D AANGAN of Qasim's house (Ep 9/10) dressed for Dadi's birthday: bunting, banner, balloons, the cake table (floor, d = 1),
// the stairs to the roof on the left wall (d = 1.3) with an old wooden jangla at the top, Dadi's blue tin sandook, the charpai, the WC door.
const babaAt = (cam, x, y, o, d = 1) => at(d, cam, x, y, babaK, Object.assign({ s: 1.0, t: 0, move: 'idle', mt: 0, yaw: -.4, expr: 'neutral' }, o), { w: 120 });
let HY = 455, HX = 0;   // sprite head centre above the ground point (sprite px)
function headOf(cam, d, x, y, s, key) { const p = proj(d, cam, x, y), sc = (s || 1) * p.s * (SKS[key] || 1); return { x: p.x + HX * sc, y: p.y - HY * sc, s: sc }; }
// Dadi on the stairs / floor path (shared by why + gag + power inset): returns {d, x, y}
const WALK0 = () => LS('d2') + 1.4, STAIR0 = () => LS('d2') + 2.8, TOP1 = () => LS('d3') - .5;
function dadiPath(t) {
  const w0 = WALK0(), s0 = STAIR0(), top = TOP1();
  if (t < w0) return { d: 1, x: DX0, y: DY0, mode: 'stand' };
  if (t < s0) { const z = ease(seg(t, w0, s0)); return { d: lerp(1, 1.3, z), x: lerp(DX0, STAIR.x1 + 20, z), y: lerp(DY0, STAIR.y0 + 4, z), mode: 'walk' }; }
  const z = seg(t, s0, top), x = lerp(STAIR.x1 - 20, DTOP.x, z);
  return { d: 1.3, x, y: stairY(x) + 4, mode: z < 1 ? 'climb' : 'stuck' };
}
function stairDadi(t, cam, o = {}) {   // Dadi (+ trunk) on the stairs, in wall-layer coords via at(1.3)
  const P = o.P || { d: 1.3, x: DTOP.x, y: DTOP.y + 4, mode: 'stuck' };
  const stuck = P.mode === 'stuck';
  return at(P.d, cam, P.x, P.y, dadi, { s: .95, t, move: stuck ? 'scared' : (P.mode === 'stand' ? 'idle' : 'walk'), mt: t, yaw: stuck ? .5 : -Math.PI / 2 * .8, expr: stuck ? 'scared' : (o.expr || 'sad'), amp: amp('DADI') }, { w: 90 });
}
function trunkOnStair(t, cam, o = {}) {
  const tip = o.tip || 0, w = (o.wob || 0) * 4 * Math.sin(t * 22);
  const p = proj(1.3, cam, TRK0.x + 30 * tip, TRK0.y);
  return sandook(p.x, p.y, .62 * p.s, 18 * tip + w);
}

// ============ 1 COLD OPEN (0 s) — Dadi's birthday in the aangan: the big cake is ALREADY tipping off the table (Basim's ball just hit the leg).
//   Dadi: "Arre arre! Mera cake gir raha hai!" — Baba: "Main pakadta hoon!" — he dives, catches the tray... and the top tier lands on his face: SPLAT! ============
const CATCH = () => LE('bb1') - .25, SPLAT = () => LE('bb1') + .3;
function cakeFall(t, cam) {   // the cake's screen pos/rot during the cold open
  const pT = proj(1, cam, TX, TY), s = pT.s, c = CATCH();
  const tip = .1 + .25 * seg(t, 0, 1.8) + 3 * Math.sin(t * 9) * (1 - seg(t, 1.6, 1.9)) / 100;
  if (t < 1.9) return { x: pT.x + (120 + 60 * tip) * s, y: pT.y - (170 - 20 * tip) * s, r: 22 + 60 * tip * tip + 4 * Math.sin(t * 9), s: .9 * s };
  const k = seg(t, 1.9, c), hb = proj(1, cam, BBX - 150, BBY - 330);
  if (t < c) return { x: lerp(pT.x + 170 * s, hb.x, k), y: lerp(pT.y - 150 * s, hb.y, k) + 80 * s * Math.sin(k * Math.PI) * 0, r: lerp(30, 8, k) + 30 * Math.sin(k * 6), s: .9 * s };
  return { x: hb.x, y: hb.y + 6 * Math.sin((t - c) * 20) * Math.exp(-(t - c) * 6), r: 6 * Math.sin((t - c) * 14) * Math.exp(-(t - c) * 3), s: .9 * s };
}
function E_cold(t) {
  const D = sdur('cold'), c = CATCH(), sp = SPLAT(), x2 = on('x2', t, .1, .2), bb1 = on('bb1', t, .1, .2);
  const cam = camKW(t, [[0, camA(1, TX + 120, TY - 260, 1.32, 560, 900)], [1.2, camA(1, TX + 160, TY - 220, 1.2, 540, 920), 1.0], [c - .2, camA(1, BBX - 160, BBY - 300, 1.45, 540, 900), .5], [sp + .3, camA(1, BBX - 200, BBY - 280, 1.2, 540, 940), .5]]);
  const S = aangan13(t, cam);
  let g = S.back;
  g += cakeTable(cam, t, { wob: 2.5 * Math.sin(t * 18) * (1 - seg(t, 0, 1.2)) });
  { const p = proj(1, cam, TX - 120, TY - 172); g += gift(p.x, p.y, .7 * p.s); }
  // Dadi left of the table, Mama + Qasim far left, Sakina right, Basim with the guilty ball
  g += at(1, cam, DX0, DY0, dadi, { s: 1.0, t, move: x2 ? 'shout' : 'scared', mt: t, yaw: .5, expr: t > sp ? 'surprised' : 'scared', amp: amp('DADI') }, { w: 110 });
  g += at(1, cam, MAX, DY0 + 30, ammi, { s: SAM, t, phone: 0, look: [12, -6], brow: 1, blink: blink(t, 2.7) }, { w: 140 });
  g += at(1, cam, QX, DY0 + 45, susu, { s: SQ, t, look: [12, -8], mouth: t > sp ? 'grin' : 'o', brow: 1, armL: t > sp ? 150 : 30, armR: t > sp ? 150 : 30, blink: blink(t) }, { w: 110 });
  g += at(1, cam, KX, DY0 + 20, sakina, { s: SKR, t, move: t > sp ? 'laugh' : 'scared', mt: t, yaw: -.5, expr: t > sp ? 'laugh' : 'scared' }, { w: 100 });
  const bx = SBX + 40 * seg(t, 0, .6);
  g += at(1, cam, bx, SBY, basim, { s: SKR, t, move: t > sp ? 'laugh' : 'holdHead', mt: t, yaw: -.4, expr: t > sp ? 'laugh' : 'scared' }, { w: 90 });
  { const k = seg(t, 0, 1.6), p = proj(1, cam, lerp(TX + 160, TX + 470, k), TY - 20 - 140 * Math.abs(Math.sin(k * Math.PI * 2.2)) * (1 - k)); g += `<g transform="translate(${p.x},${p.y}) rotate(${t * 400})"><circle r="${26 * p.s}" fill="#e5463b" stroke="${C.ink}" stroke-width="${4 * p.s}"/><path d="M${-26 * p.s},0 h${52 * p.s}" stroke="#fff" stroke-width="${5 * p.s}"/></g>`; }
  // Baba: lunges from the right, catches the cake low
  const run = seg(t, LS('bb1') - .1, c), bxx = lerp(BBX + 120, BBX, ease(run));
  g += babaAt(cam, bxx, BBY, { t, move: t < LS('bb1') - .1 ? 'scared' : (t < c ? 'run' : 'present'), mt: t, yaw: t < c && t > LS('bb1') ? -Math.PI / 2 * .7 : -.25, expr: t > sp ? 'surprised' : 'determined', amp: amp('BABA') });
  if (run > 0 && run < 1) { const p = proj(1, cam, bxx + 60, BBY); g += dust(p.x, p.y, (t * 3) % 1, 5, 40) + speed(p.x + 80, p.y - 260 * p.s, -1, .6, 4); }
  // the cake (top tier flies at Baba's face at the splat)
  const cf = cakeFall(t, cam);
  if (t < sp) g += cake(cf.x, cf.y, cf.s, cf.r, t);
  else { g += `<g transform="translate(${cf.x},${cf.y}) scale(${cf.s})"><ellipse cx="0" cy="6" rx="150" ry="22" fill="#e9e4da" stroke="${C.ink}" stroke-width="5"/><rect x="-120" y="-110" width="240" height="112" rx="20" fill="#ff9ccd" stroke="${C.ink}" stroke-width="6"/><path d="M-120,-80 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0" stroke="#fff" stroke-width="12" fill="none"/></g>`; }
  const hd = headOf(cam, 1, bxx, BBY, 1.0, 'babaKurta');
  if (t > sp - .25 && t < sp) { const k = seg(t, sp - .25, sp); g += `<g transform="translate(${lerp(cf.x, hd.x, k)},${lerp(cf.y - 150 * cf.s, hd.y, k)}) rotate(${-200 * k}) scale(${cf.s})"><rect x="-76" y="-90" width="152" height="90" rx="16" fill="#fff3d6" stroke="${C.ink}" stroke-width="6"/></g>`; }
  g += creamFace(hd.x, hd.y, hd.s * 1.0, seg(t, sp, sp + .12));
  g += S.front;
  if (t > sp - .02 && t < sp + 1.2) { const k = back(seg(t, sp, sp + .25)); g += `<g transform="translate(${clamp(hd.x + 160, 260, 820)},${clamp(hd.y - 160, 300, 900)}) scale(${k})">${burst(0, 0, 160, '#fff', 'SPLAT!', 70, -8, 1 - seg(t, sp + .9, sp + 1.2))}</g>`; }
  g += hookFrame0('DADI KA', 'CAKE!', t, 2.3);
  if (bb1) g += hook2('BABA PAKDO!', t, LS('bb1') + .1, 300, 100, '#fff');
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : (Math.abs(t - sp) < .35 ? .8 : .08), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — Baba, cream on his face: "Bach gaya! Par mera munh cake ban gaya… munh dho ke aata hoon!" (he goes out to the gali nal);
//   Dadi: "Basim! Maine kaha tha, aangan mein ball mat khelo!" — Basim, rude: "Uff Dadi! Aap to bas purani baatein karti ho!" — Mama: "Basim! Badon se aise baat nahi karte!"
//   Dadi, hurt: "Koi baat nahi… main chhat se apna purana sandook laati hoon." — she climbs the stairs alone, drags her blue tin trunk to the top step,
//   leans on the old jangla — KRRRK! — "Haaye! Jangla toot gaya! Mere ghutne… main hil nahi sakti!"; Qasim: "Dadi upar phans gayi… aur sandook bhi gir raha hai!" ============
function E_why(t) {
  const D = sdur('why'), bb2 = on('bb2', t, .1, .2), d1 = on('d1', t, .1, .2), s1 = on('s1', t, .1, .2), m1 = on('m1', t, .1, .2), d2 = on('d2', t, .1, .2), d3 = on('d3', t, .1, .3), q1 = on('q1', t);
  const P = dadiPath(t), crk = LS('d3') - .45;
  const cam = camKW(t, [[0, camA(1, BBX - 120, BBY - 300, 1.3, 560, 920)], [LS('d1') - .3, camA(1, 560, 1000, 1.05, 540, 960), .8], [LS('s1') - .2, camA(1, SBX - 60, SBY - 280, 1.35, 560, 900), .6], [LS('m1') - .2, camA(1, 330, 1000, 1.15, 540, 960), .7],
    [LS('d2') - .1, camA(1, DX0 + 30, DY0 - 300, 1.3, 540, 900), .6], [WALK0(), camA(1.3, -380, 900, 1.0, 560, 1050), 1.6], [STAIR0() + .6, camA(1.3, -600, 760, 1.15, 540, 1100), 1.6],
    [crk - .2, camA(1.3, -730, 560, 1.32, 560, 1150), .5], [LS('q1') - .3, camA(1, 180, 1000, 1.08, 540, 980), .7]]);
  const tipK = seg(t, crk, crk + 1.2);
  let stair = '';
  const S = aangan13(t, cam, { rail: { crack: t > crk ? 1 : 0 } });
  let g = S.back;
  // trunk on the stairs (Dadi drags it to the edge as she arrives at the top), then teetering
  g += trunkOnStair(t, cam, { tip: .25 * tipK, wob: t > crk ? 1 : 0 });
  g += stairDadi(t, cam, { P, expr: d2 ? 'sad' : 'sad' });
  if (P.mode === 'stuck') { const p = proj(1.3, cam, DTOP.x + 20, DTOP.y - 210); g += sweatK(p.x, p.y, p.s, t); }
  g += cakeTable(cam, t, { plates: 1 });
  { const p = proj(1, cam, TX + 40, TY - 172); g += `<g transform="translate(${p.x},${p.y}) scale(${.9 * p.s})"><ellipse cx="0" cy="6" rx="150" ry="22" fill="#e9e4da" stroke="${C.ink}" stroke-width="5"/><rect x="-120" y="-110" width="240" height="112" rx="20" fill="#ff9ccd" stroke="${C.ink}" stroke-width="6"/><path d="M-120,-80 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0" stroke="#fff" stroke-width="12" fill="none"/></g>` + gift(p.x - 170 * p.s, p.y, .7 * p.s); }
  // Baba walks off to wash his face (right, out of frame) during bb2
  const bGo = seg(t, LE('bb2') - 1.4, LE('bb2') + .8), bx = lerp(BBX, BBX + 1100, ease(bGo));
  if (bGo < 1) { g += babaAt(cam, bx, BBY, { t, move: bGo > 0 ? 'walk' : (bb2 ? 'talk' : 'idle'), mt: t, yaw: bGo > 0 ? Math.PI / 2 * .8 : -.3, expr: 'happy', amp: amp('BABA') }); const hd = headOf(cam, 1, bx, BBY, 1.0, 'babaKurta'); g += creamFace(hd.x, hd.y, hd.s, 1); }
  g += at(1, cam, MAX + 60, DY0 + 30, ammi, { s: SAM, t, phone: 0, look: m1 ? [14, 0] : (P.mode === 'stuck' ? [-10, -12] : [10, -2]), brow: m1 ? 1 : .4, amp: amp('MAMA'), blink: blink(t, 2.7) }, { w: 140 });
  g += at(1, cam, QX + 330, DY0 + 45, susu, { s: SQ, t, look: q1 ? [-12, -10] : (P.mode === 'stuck' ? [-12, -12] : [10, -4]), mouth: q1 ? 'talk' : (s1 ? 'o' : 'frown'), amp: amp('QASIM'), brow: P.mode === 'stuck' ? 1 : .3, armL: q1 ? 150 : 20, armR: 20, blink: blink(t) }, { w: 110 });
  g += at(1, cam, KX - 30, DY0 + 20, sakina, { s: SKR, t, move: P.mode === 'stuck' ? 'holdHead' : (s1 ? 'facepalm' : 'idle'), mt: t, yaw: -.5, expr: P.mode === 'stuck' ? 'scared' : (s1 ? 'sad' : 'neutral') }, { w: 100 });
  g += at(1, cam, SBX, SBY, basim, { s: SKR, t, move: s1 ? 'shrug' : (m1 ? 'idle' : (P.mode === 'stuck' ? 'scared' : 'laugh')), mt: t, yaw: -.4, expr: s1 ? 'smug' : (m1 ? 'sad' : (P.mode === 'stuck' ? 'scared' : 'laugh')), amp: amp('BASIM') }, { w: 90 });
  g += S.front;
  if (bb2) g += hookBig('BABA KA MUNH', 'CAKE BAN GAYA!', t, LS('bb2') + .6, LS('bb2') + 1.0, 260);
  if (d1) g += hook2('BALL MAT KHELO!', t, LS('d1') + 1.2, 300, 96, '#fff');
  if (s1) g += hookBig('BADTAMEEZI!', '', t, LS('s1') + 1.4, 99, 300);
  if (m1) g += hookBig('BADON KI', 'IZZAT KARO!', t, LS('m1') + .3, LS('m1') + .6, 270);
  if (t > LE('d2') - .2 && t < crk) g += hook2('DADI AKELI UPAR...', t, LE('d2') - .1, 300, 80, '#fff');
  if (t > crk - .05 && t < crk + 1.1) { const p = proj(1.3, cam, RAIL[1], stairY(RAIL[1]) - 130); g += `<g transform="translate(${clamp(p.x + 60, 200, 880)},${clamp(p.y - 80, 260, 1100)}) scale(${back(seg(t, crk, crk + .2))})">${burst(0, 0, 120, '#fff', 'KRRRK!', 52, 8, 1 - seg(t, crk + .8, crk + 1.1))}</g>`; }
  if (d3) { const p = proj(1.3, cam, DTOP.x + 20, DTOP.y - 150); g += marker(p.x, p.y, 170 * p.s, t, C.red, 'DADI PHANS GAYI!'); }
  if (q1) g += dadiInset(t, seg(t, LS('q1') + .2, LS('q1') + .6), 790, 560, 190, 'insQ');
  g = shake(g, Math.abs(t - crk) < .3 ? .7 : 0, t);
  return g + capFor('why', t);
}
function sweatK(x, y, s, t) { let g = ''; for (let i = 0; i < 2; i++) { const p = (t * 1.5 + i * .5) % 1; g += `<path d="M${x + (i ? 60 : -40) * s},${y + p * 60 * s} q${-8 * s},${14 * s} 0,${22 * s} q${8 * s},${-8 * s} 0,${-22 * s}Z" fill="#9adcff" stroke="#2f7fd6" stroke-width="2" opacity="${1 - p}"/>`; } return g; }
// Dadi stuck at the top of the stairs, in a circle inset (cut-aways)
function dadiInset(t, k, cx = 800, cy = 600, r = 180, id = 'insD') {
  if (k <= 0) return '';
  const ic = camA(1.3, DTOP.x + 40, DTOP.y - 120, 1.15, cx, cy);
  const sub = aangan13(t, ic, { rail: { crack: 1 }, motes: false });
  const inner = sub.back + trunkOnStair(t, ic, { tip: .25, wob: 1 }) + stairDadi(t, ic);
  return inset(cx, cy, r * back(k), inner, id) + T(cx, cy + r + 56, 46, 'JANGLA HIL RAHA HAI!', { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 3 GAG — "Mama! Suusuu aayi hai!" → "Phir se?!" (6 BAAR) → "Abhi?! main saath chalti hoon" → Sakina's crying act "Mamaaa… Baba ko bulaooo… Dadi ko bachaooo…"
//   → Mama gives in and runs out of the blue door to fetch Baba → wink, "Jaa jaldi!" → Qasim zips into the WC ============
function E_gag(t) {
  const D = sdur('gag'), k2s = LS('k2'), a3s = LS('a3'), jjs = LS('jj');
  const cryK = seg(t, k2s - .1, k2s + .4) * (1 - seg(t, a3s + .5, a3s + .9)), grin = t > a3s + .6;
  const zip = seg(t, LE('jj') - .05, LE('jj') + 1.0);
  let cam = camA(1, 420, 1000, 1.2, 540, 990);
  cam = lerpCam(cam, camA(1, 640, 960, 1.45, 540, 980), ease(seg(t, k2s - .3, k2s + .5)) * (1 - ease(seg(t, a3s, a3s + 1))));
  cam = lerpCam(cam, camA(1, 650, 1000, 1.1, 540, 990), ease(seg(t, LE('jj') - .4, LE('jj') + .4)));
  const S = aangan13(t, cam, { rail: { crack: 1 } });
  let g = S.back;
  g += trunkOnStair(t, cam, { tip: .25, wob: 1 }) + stairDadi(t, cam);
  g += cakeTable(cam, t, { plates: 1 });
  const qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t), k2 = on('k2', t, .1, .3), a3 = on('a3', t), jj = on('jj', t), danger = t > LS('a2') && t < k2s + .3;
  // Mama: grabs Qasim's hand (a2), then runs to the blue main door (wall layer x ~1295) to call Baba
  const mGo = seg(t, LE('a3') - .2, LE('a3') + 1.8), mz = ease(mGo), md = lerp(1, 1.3, mz), mx = lerp(170, 1295, mz), my = lerp(DY0 + 30, 1082, mz);
  if (mGo < .97) g += `<g opacity="${(1 - seg(mGo, .85, .97)).toFixed(2)}">` + at(md, cam, mx, my, ammi, { s: SAM, t, phone: 0, look: mGo > 0 ? [14, -2] : (pf || a2 ? [-12, 2] : (cryK > .2 || a3 ? [14, 0] : [-10, -10])), brow: pf ? 1 : (cryK > .2 ? .8 : .5), amp: amp('MAMA'), tilt: pf ? 6 : (mGo > 0 && mGo < 1 ? 4 * Math.sin(t * 12) : 0), blink: blink(t, 2.7) }, { w: 140 }) + '</g>';
  if (mGo > 0 && mGo < .9) { const p = proj(md, cam, mx, my); g += dust(p.x - 60, p.y, (t * 2.5) % 1, 5, 40); }
  g += at(1, cam, 650, DY0 + 25, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: jj ? t - jjs : t, yaw: grin ? 0 : -.5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : (danger ? 'scared' : 'neutral')), amp: amp('SAKINA') }, { w: 100 });
  if (cryK > 0) { const f = proj(1, cam, 656, DY0 + 25 - 395 * SKR * 1.18); g += fountain(f.x, f.y, f.s * .9, t, cryK, proj(1, cam, 650, DY0 + 45).y) + puddle(f.x, proj(1, cam, 650, DY0 + 55).y, f.s, clamp(cryK * 1.3)); }
  g += at(1, cam, SBX - 120, SBY, basim, { s: SKR, t, move: 'scared', mt: t, yaw: -.5, expr: 'scared' }, { w: 90 });
  const dd = Math.sin(t * 16);
  let qd = 1, qx = 430, qy = DY0 + 45;
  if (zip > 0) { const z = eout(zip); qd = lerp(1, 1.3, z); qx = lerp(430, WC.x + WC.w / 2, z); qy = lerp(DY0 + 45, WC.base + 4, z); }
  if (zip < .95) g += `<g opacity="${(1 - seg(zip, .8, .95)).toFixed(2)}">` + at(qd, cam, qx, qy, susu, { s: SQ, t, flip: zip > 0 ? 1 : -1, look: qs ? [10, -6] : [12, 0], mouth: qs ? 'wobble' : (danger ? 'o' : (jj ? 'grin' : 'wobble')), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }) + '</g>';
  if (zip > 0 && zip < .9) { const p = proj(qd, cam, qx, qy); g += speed(p.x - 40, p.y - 150 * p.s, 1, .8, 5); }
  g += S.front;
  g += tally(6, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (danger) g += hookBig('RAAZ', 'KHATRE MEIN!', t, LS('a2') + .3, LS('a2') + .6, 260) + dadiInset(t, seg(t, LS('a2') + .5, LS('a2') + .9) * (1 - seg(t, k2s + .1, k2s + .4)), 810, 660, 170, 'insG');
  if (k2) g += `<g transform="translate(540,300) scale(${back(seg(t, k2s, k2s + .3))})">${burst(0, 0, 230, '#7fd0ff', 'BUAAAA!', 92, 6, 1)}</g>` + T(540, 520, 60, 'CRYING GIRL ON!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k2s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, 420, t, cryK);
  if (a3) g += hookBig('MAMA', 'PIGHAL GAYI!', t, a3s + .3, a3s + .6, 280);
  if (mGo > .2 && mGo < 1 && !jj) g += hook2('BABA KO BULANE!', t, LE('a3') + .3, 560, 64, '#fff');
  if (grin && t < jjs) { const f = proj(1, cam, 710, DY0 - 420); g += burst(f.x, f.y, 70, '#fff', 'TING!', 34, 8, 1); }
  if (zip > .85) { const p = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 200); g += burst(p.x, p.y, 100, '#fff', 'DHAP!', 44, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  return g + capFor('gag', t);
}

// ============ 4 POWER — the aangan WC door glows gold (Sakina outside, winking), FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 270, y: -40, z: lerp(1.0, 1.42, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = aangan13(t, cam, { open, glow, rail: { crack: 1 } });
  let g = S.back;
  const dp = proj(1.3, cam, WC.x + WC.w / 2, 840);
  g += at(1.22, cam, WC.x - 120, 1120, sakina, { s: .95, t, move: open > 0 ? 'thumbsUp' : 'idle', mt: t - q + .4, yaw: .5, expr: open > 0 ? 'wink' : 'smug' }, { w: 100 });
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
  const p = ease(seg(t, .7, nE));
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="150" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, 212, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="235" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="239" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, 272, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, 257, .7)}</g>`;
  if (t > 1.4 && open === 0) g += dadiInset(t, seg(t, 1.4, 1.7), 820, 640, 180, 'insPw');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,330) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE — Susuman streaks up the stairs ("Daro mat Dadi! Main aa gaya!"); just as he reaches out, KRAAK! the whole jangla snaps and Dadi topples off
//   the open side of the stairs (IT GETS WORSE): Basim: "Dadi gir rahi hain!" — SLOW-MO — "Pakad liya!"; he flies her gently down to the charpai…
//   but the sandook tumbles down the stairs, bursts open and Dadi's old photos fly up into the wind: "Sandook khul gaya! Dadi ki tasveerein ud rahi hain!"
//   — "Ek bhi tasveer nahi khoyegi!" — a golden whirl collects every photo; he hands the stack back to Dadi (her glasses are on the table: all blurry), wink, whoosh ============
const RZ = { arrive: 2.7, snap: 4.4, slow: 5.3, grab: 7.7, land: 10.0, tr0: 8.2, tr1: 10.2, burst: 10.5, whirl0: 15.9, whirl1: 19.2, give: 20.0, off: 21.4 };
const NPH = 9;
function trunkPath(t, cam) {   // trunk tumbling down the stairs then onto the floor (screen)
  if (t < RZ.tr0) { const p = proj(1.3, cam, TRK0.x + 8, TRK0.y); return { x: p.x, y: p.y, r: 4.5 + 4 * Math.sin(t * 20) * seg(t, RZ.snap, RZ.tr0), s: .62 * p.s }; }
  if (t < RZ.tr1) {
    const k = seg(t, RZ.tr0, RZ.tr1), x = lerp(TRK0.x, STAIR.x1 + 60, k), bump = 40 * Math.abs(Math.sin(k * Math.PI * 5)) * (1 - k * .4);
    const d = lerp(1.3, 1.15, seg(k, .8, 1)), p = proj(d, cam, x, stairY(x) - bump + (k > .85 ? 30 : 0));
    return { x: p.x, y: p.y, r: k * 720, s: .62 * p.s };
  }
  const k = seg(t, RZ.tr1, RZ.burst), p = proj(1, cam, lerp(-60, 60, k), DY0 + 10 - 60 * Math.sin(k * Math.PI));
  return { x: p.x, y: p.y, r: lerp(0, 8, k), s: .62 * p.s / .85 };
}
function photoPos(i, t, cam) {   // where photo i is (screen) after the burst: up + drifting in the wind, then pulled into Susuman's whirl
  const tb = t - RZ.burst, a = -Math.PI / 2 + (hs(i + 3) - .5) * 1.8;
  const v = 700 + 300 * hs(i + 9), b0 = proj(1, cam, 0, DY0 - 60);
  let x = b0.x + Math.cos(a) * v * Math.min(tb, 1.2) * b0.s + 70 * tb * b0.s + 30 * Math.sin(tb * 3 + i), y = b0.y + Math.sin(a) * v * (1 - Math.exp(-tb * 1.6)) / 1.6 * b0.s * .9 + 20 * Math.sin(tb * 2.3 + i * 2);
  return { x, y, r: tb * (120 + 80 * hs(i)) * (i % 2 ? 1 : -1), s: b0.s * 1.35 };
}
function E_rescue(t) {
  const D = sdur('rescue'), SLOW = t > RZ.slow && t < RZ.grab + .2;
  const camTop = camA(1.3, DTOP.x + 90, DTOP.y, 1.3, 540, 1150);
  const cam = camKW(t, [[0, camA(1.3, -520, 700, 1.0, 540, 1150)], [RZ.arrive - .8, camTop, 1.0], [RZ.snap + .1, camA(1.3, -690, 660, 1.12, 540, 1120), .5], [RZ.slow, camA(1.3, -660, 800, 1.08, 540, 1150), 1.0],
    [RZ.grab + .3, camA(1.3, -480, 820, 1.0, 540, 1150), .8], [RZ.tr0 + .9, camA(1.3, -260, 930, 1.05, 540, 1150), 1.0], [RZ.burst - .4, camA(1, 30, DY0 - 120, 1.05, 540, 1150), .5], [RZ.burst + .9, camA(1, 380, 760, .86, 540, 1000), 1.2],
    [RZ.whirl1, camA(1, CPX - 60, CPY - 120, 1.18, 540, 1100), 1.0]]);
  const snapK = seg(t, RZ.snap, RZ.snap + 1.1);
  const S = aangan13(t, cam, { noMano: 1, rail: t < RZ.snap ? { crack: 1 } : { snap: snapK } });
  let g = S.back;
  if (t < RZ.burst) { const tp = trunkPath(t, cam); g += sandook(tp.x, tp.y, tp.s, tp.r); }
  else { const p = proj(1, cam, 60, DY0 + 10), lid = eout(seg(t, RZ.burst, RZ.burst + .3)); g += sandook(p.x, p.y, .62 * p.s / .85, 8, lid); }
  g += cakeTable(cam, t, { plates: 1 });
  { const p = proj(1, cam, TX + 40, TY - 172); g += chashma(p.x - 120 * p.s, p.y - 10 * p.s, .8 * p.s, 0, 0); }
  // Dadi: stuck at the top (until the snap), toppling (snap..grab), carried (grab..land), sitting on the charpai (land..)
  const happyAll = t > RZ.give;
  if (t < RZ.snap + .35) g += stairDadi(t, cam);
  g += at(1, cam, SBX - 80, SBY, basim, { s: SKR, t, move: on('b4', t, .1, .3) ? 'point' : (happyAll ? 'celebrate' : 'scared'), mt: t, yaw: -.5, expr: happyAll ? 'happy' : 'scared', amp: amp('BASIM') }, { w: 90 });
  g += at(1, cam, 520, DY0 + 25, sakina, { s: SKR, t, move: on('k3', t, .1, .3) ? 'point' : (happyAll ? 'clap' : 'holdHead'), mt: t, yaw: -.6, expr: happyAll ? 'happy' : 'scared', amp: amp('SAKINA') }, { w: 100 });
  if (t > RZ.land) g += at(1, cam, CPX, CPY + 10, dadi, { s: 1.0, t, move: 'sit', mt: 5, yaw: -.4, expr: t > RZ.give ? 'love' : 'surprised', amp: amp('DADI') }, { w: 0 });
  // Susuman
  const pTop = proj(1.3, cam, DTOP.x + 150, DTOP.y - 140), pSeat = proj(1, cam, CPX + 120, CPY - 260);
  let sx, sy, sc, rot = 0, arms = [150, 150], mouth = 'grin', flip = -1, carry = 0, SF = .62;
  const fallP = k => { const a = proj(1.3, cam, DTOP.x + 40, DTOP.y + 20), b = proj(1.3, cam, DTOP.x + 160, 900); return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k * k), s: lerp(a.s, b.s, k) }; };
  const fk = t < RZ.slow ? .12 * seg(t, RZ.snap + .35, RZ.slow) : .12 + .88 * seg(t, RZ.slow, RZ.grab);
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); sx = lerp(1200, pTop.x, k); sy = lerp(120, pTop.y, k); sc = lerp(.3, SF * pTop.s, k); rot = lerp(-35, 0, k); flip = -1; mouth = on('q3', t) ? 'talk' : 'shout'; }
  else if (t < RZ.slow) { sx = pTop.x + 8 * Math.sin(t * 4); sy = pTop.y + 12 * Math.sin(t * 3); sc = SF * pTop.s; arms = [150, 172]; mouth = t > RZ.snap ? 'shout' : 'grin'; if (t > RZ.snap) sx += 30 * Math.sin(seg(t, RZ.snap, RZ.snap + .4) * Math.PI); }
  else if (t < RZ.grab) { const k = ease(seg(t, RZ.slow, RZ.grab)), fp = fallP(fk); sx = lerp(pTop.x, fp.x + 70 * fp.s, k); sy = lerp(pTop.y, fp.y + 80 * fp.s, k); sc = lerp(SF * pTop.s, SF * fp.s, k); rot = 30 * Math.sin(k * Math.PI); arms = [175, 175]; mouth = 'shout'; }
  else if (t < RZ.land) { const k = ease(seg(t, RZ.grab + .3, RZ.land)), fp = fallP(1); sx = lerp(fp.x + 70 * fp.s, pSeat.x, k); sy = lerp(fp.y + 80 * fp.s, pSeat.y, k) - 120 * Math.sin(k * Math.PI) + 8 * Math.sin(t * 4); sc = lerp(SF * fp.s, SF * pSeat.s, k); arms = [120, 178]; carry = 1; mouth = on('q4', t) ? 'talk' : 'grin'; flip = 1; }
  else if (t < RZ.whirl0) { // hovers by the charpai, then darts towards the photos
    const k = ease(seg(t, LE('q5') - .1, RZ.whirl0)); const c0 = { x: 540, y: 560 };
    sx = lerp(pSeat.x + 6 * Math.sin(t * 3), c0.x + 280, k); sy = lerp(pSeat.y + 12 * Math.sin(t * 4), c0.y, k); sc = lerp(SF * pSeat.s, .62, k); arms = on('q5', t) ? [40, 160] : [40, 140]; mouth = on('q5', t) ? 'talk' : (on('k3', t) ? 'o' : 'grin'); flip = k > 0 ? -1 : -1;
  } else if (t < RZ.whirl1) { const w = seg(t, RZ.whirl0, RZ.whirl1), a = w * Math.PI * 4.2; sx = 540 + 280 * Math.cos(a); sy = 560 + 170 * Math.sin(a) + 60 * w; sc = .62; rot = 18 * Math.sin(a); arms = [150, 170]; flip = Math.sin(a) > 0 ? 1 : -1; mouth = 'grin'; }
  else if (t < RZ.off) { const k = ease(seg(t, RZ.whirl1, RZ.give)), c1 = proj(1, cam, CPX - 220, CPY - 240); sx = lerp(540 + 280 * Math.cos(Math.PI * 4.2), c1.x, k) + 6 * Math.sin(t * 3); sy = lerp(620, c1.y, k) + 10 * Math.sin(t * 4); sc = lerp(.62, SF * c1.s, k); arms = t > RZ.give - .3 ? [40, 120] : [40, 150]; flip = 1; mouth = 'grin'; }
  else { const k = seg(t, RZ.off, D), c1 = proj(1, cam, CPX - 220, CPY - 240); sx = c1.x - 500 * k * k; sy = c1.y - 1500 * k * k; sc = SF * c1.s; rot = -25 * k; arms = [150, 150]; flip = -1; }
  // falling Dadi (screen space)
  if (t >= RZ.snap + .35 && t < RZ.grab) { const fp = fallP(fk); g += dadi({ x: fp.x, y: fp.y + 330 * fp.s, s: .95 * fp.s, t, move: 'fall', mt: (t - RZ.snap) * (SLOW ? .3 : 1), yaw: .3, expr: 'scared', dir: 1, dur: 1.4 }); }
  if (t < RZ.arrive) g += `<path d="M${sx + 260 * sc},${sy - 60} L${sx},${sy}" stroke="${C.gold}" stroke-width="${30 * sc / .6}" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
  if (t > RZ.whirl0 - .2 && t < RZ.whirl1 + .3) { const w = seg(t, RZ.whirl0, RZ.whirl1); let sp = ''; for (let k = 0; k < 3; k++) sp += `<ellipse cx="540" cy="${600 + k * 30}" rx="${300 - k * 40}" ry="${190 - k * 25}" fill="none" stroke="${C.gold}" stroke-width="${14 - k * 3}" stroke-dasharray="80 50" stroke-dashoffset="${-t * 900 - k * 60}" opacity="${(.55 * Math.sin(w * Math.PI)).toFixed(2)}"/>`; g += sp; }
  g += susuFly(sx, sy, sc, t, { flip, rot, armL: arms[0], armR: arms[1], mouth, amp: amp('QASIM'), wink: t > RZ.off - .5 && t < RZ.off ? 1 : 0 });
  if (carry) { const bs = sc / SF; g += dadi({ x: sx + 10 * bs * flip, y: sy + 120 * bs, s: .72 * bs, t, move: 'sit', mt: 5, yaw: .3 * flip, expr: t > LE('q4') ? 'surprised' : 'scared', amp: amp('DADI') }); }
  // photos
  if (t > RZ.burst) for (let i = 0; i < NPH; i++) {
    const tc = RZ.whirl0 + .2 + i * (RZ.whirl1 - RZ.whirl0 - .5) / NPH;
    let P = photoPos(i, Math.min(t, tc), cam);
    if (t > tc) { const k = seg(t, tc, tc + .35); const hh = susHand(sx, sy, sc, arms[1], 1, flip); if (k >= 1) continue; P = { x: lerp(P.x, hh[0], ease(k)), y: lerp(P.y, hh[1], ease(k)), r: P.r * (1 - k), s: P.s * (1 - .5 * k) }; }
    g += photo(P.x, P.y, P.s, P.r, i);
  }
  if (t > RZ.whirl0 + .4 && t < RZ.give + .4) { const hh = susHand(sx, sy, sc, arms[1], 1, flip), n = Math.min(NPH, Math.floor((t - RZ.whirl0) / ((RZ.whirl1 - RZ.whirl0 - .5) / NPH))); for (let k = 0; k < n; k++) g += photo(hh[0] + k * 1.5, hh[1] - k * 2, .9 * sc / .62 * .8, -8 + k * 2, k); }
  if (t > RZ.give) { const p = proj(1, cam, CPX + 70, CPY - 220); g += photo(p.x, p.y, .9 * p.s, -6, 0) + photo(p.x + 8, p.y - 4, .9 * p.s, 4, 1); }
  g += S.front;
  // FX + text
  if (t > RZ.snap - .05 && t < RZ.snap + 1.2) { const k = back(seg(t, RZ.snap, RZ.snap + .25)), p = proj(1.3, cam, RAIL[1], stairY(RAIL[1]) - 130); g += `<g transform="translate(${clamp(p.x + 80, 220, 860)},${clamp(p.y - 120, 260, 1100)}) scale(${k})">${burst(0, 0, 170, '#fff', 'KRAAAK!', 66, -8, 1 - seg(t, RZ.snap + .9, RZ.snap + 1.2))}</g>`; }
  if (on('b4', t, .1, .3)) g += hookBig('DADI', 'GIR RAHI HAIN!', t, LS('b4') + .1, LS('b4') + .4, 260);
  if (SLOW) { const k = seg(t, RZ.slow, RZ.slow + .3) * (1 - seg(t, RZ.grab, RZ.grab + .2)); g += `<rect width="1080" height="1920" fill="#0a2a4a" opacity="${(.22 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, 560, 74, 'SLOW-MO...', { fill: '#bfe8ff', shadow: '#000', op: k }); }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(830,300) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (t > RZ.tr0 && t < RZ.tr1) { const tp = trunkPath(t, cam); g += marker(tp.x, tp.y - 30 * tp.s / .62, 90, t, C.red, 'SANDOOK!'); if (Math.sin(seg(t, RZ.tr0, RZ.tr1) * Math.PI * 5) > .9) g += burst(tp.x + 70, tp.y - 90, 60, '#fff', 'DHAD!', 30, 8, 1); }
  if (t > RZ.burst - .02 && t < RZ.burst + 1.0) { const p = proj(1, cam, 60, DY0 - 60), k = back(seg(t, RZ.burst, RZ.burst + .2)); g += `<g transform="translate(${clamp(p.x + 100, 220, 860)},${clamp(p.y - 160, 300, 1100)}) scale(${k})">${burst(0, 0, 150, '#fff', 'DHADAAM!', 56, -6, 1 - seg(t, RZ.burst + .7, RZ.burst + 1.0))}</g>`; }
  if (on('k3', t, .1, .3)) g += hookBig('TASVEEREIN', 'UD RAHI HAIN!', t, LS('k3') + .3, LS('k3') + .6, 250);
  if (on('q5', t, .1, .4)) g += hook2('EK BHI NAHI KHOYEGI!', t, LS('q5') + .3, 300, 84, C.gold);
  if (t > RZ.whirl0 && t < RZ.whirl1) { const n = Math.min(NPH, Math.floor((t - RZ.whirl0) / ((RZ.whirl1 - RZ.whirl0 - .5) / NPH))); g += T(540, 1120, 80, n + ' / ' + NPH, { fill: '#fff', shadow: C.red }); }
  if (t > RZ.whirl1 && t < RZ.give + .8) g += `<g transform="translate(540,340) scale(${back(seg(t, RZ.whirl1, RZ.whirl1 + .3))})">${burst(0, 0, 150, C.gold, 'SAB MIL GAYIN!', 46, -5, 1 - seg(t, RZ.give + .4, RZ.give + .8))}</g>`;
  if (t < RZ.arrive - .2 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, 330, 92, '#fff');
  g = shake(g, Math.abs(t - RZ.snap) < .4 ? 1 : (Math.abs(t - RZ.burst) < .35 ? .8 : (Math.abs(t - RZ.grab) < .25 ? .5 : 0)), t);
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — Baba back from the nal (towel, wet face) with Mama: "Arre! Ye sab kaise hua?!"; Dadi (no glasses, all blurry):
//   "Koi SUPERHERO aaya tha… mujhe hawa mein thaam liya!"; Mama: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — "Achha? Mujhe to suusuu aayi thi!" — Sakina's wink;
//   Basim, ashamed, sits by Dadi: "Sorry Dadi! Ab aapki kahani sunao na!" ============
function E_secret(t) {
  const D = sdur('secret'), bb3 = on('bb3', t, .1, .3), d5 = on('d5', t, .1, .3), kt = on('kt', t), kn = on('kn', t), q6 = on('q6', t), s2 = on('s2', t, .1, .3);
  const wk = t > LE('q6') - .2 && t < LS('s2') + .2;
  const cam = camKW(t, [[0, camA(1, 1080, 1000, 1.05, 540, 1000)], [LS('d5') - .2, camA(1, CPX - 60, CPY - 230, 1.35, 540, 920), .7], [LS('kt') - .4, camA(1, 900, 1000, 1.12, 540, 1000), .8], [LS('q6') - .3, camA(1, 760, 1000, 1.38, 540, 1020), .6], [LS('s2') - .5, camA(1, CPX - 140, CPY - 220, 1.25, 540, 940), .8]]);
  const S = aangan13(t, cam, { noMano: 1 });
  let g = S.back;
  { const p = proj(1, cam, 60, DY0 + 10); g += sandook(p.x, p.y, .62 * p.s / .85, 8, 1); }
  g += cakeTable(cam, t, { plates: 1 });
  g += at(1, cam, CPX, CPY + 10, dadi, { s: 1.0, t, move: 'sit', mt: 5, yaw: -.4, expr: d5 ? 'happy' : (s2 ? 'love' : 'happy'), amp: amp('DADI') }, { w: 0 });
  { const p = proj(1, cam, CPX + 70, CPY - 200); g += photo(p.x, p.y, .9 * p.s, -6, 0) + photo(p.x + 8, p.y - 4, .9 * p.s, 4, 1); }
  if (d5) { const p = proj(1, cam, CPX - 10, CPY - 330); g += `<g opacity=".85">${[0, 1, 2].map(k => `<circle cx="${p.x + (k - 1) * 40}" cy="${p.y - 90 - 10 * Math.sin(t * 3 + k)}" r="${16 + 6 * k}" fill="#fff" opacity=".5"/>`).join('')}</g>` + T(p.x, p.y - 170, 44, 'SAB DHUNDHLA...', { fill: '#fff', shadow: '#6b4f8f', op: seg(t, LS('d5'), LS('d5') + .3) }); }
  // Baba (towel on his shoulder) + Mama come back in from the right
  const bIn = ease(seg(t, 0, .9)), bx = lerp(1900, 1580, bIn);
  g += babaAt(cam, bx, BBY + 10, { t, move: bIn < 1 ? 'walk' : (bb3 ? 'shout' : 'idle'), mt: t, yaw: bIn < 1 ? -Math.PI / 2 * .8 : -.5, expr: bb3 ? 'surprised' : 'happy', amp: amp('BABA') });
  { const hd = headOf(cam, 1, bx, BBY + 10, 1.0, 'babaKurta'); g += `<path d="M${hd.x - 60 * hd.s},${hd.y + 90 * hd.s} q${60 * hd.s},${40 * hd.s} ${120 * hd.s},0 l${-10 * hd.s},${120 * hd.s} h${-20 * hd.s}Z" fill="#fff" stroke="${C.ink}" stroke-width="3" opacity=".95"/>` + [0, 1].map(k => { const p2 = (t * 1.2 + k * .5) % 1; return `<path d="M${hd.x + (k ? 40 : -30) * hd.s},${hd.y + p2 * 70 * hd.s} q${-6 * hd.s},${10 * hd.s} 0,${18 * hd.s} q${6 * hd.s},${-6 * hd.s} 0,${-18 * hd.s}Z" fill="#9adcff" stroke="#2f7fd6" stroke-width="2" opacity="${1 - p2}"/>`; }).join(''); }
  const mIn = ease(seg(t, .2, 1.4)), mx = lerp(2000, 1170, mIn);
  g += at(1, cam, mx, BBY + 20, ammi, { s: SAM, t, phone: 0, look: kt ? [-14, 0] : [-10, -2], brow: kt ? .8 : .2, amp: amp('MAMA'), flip: -1, blink: blink(t, 2.6) }, { w: 140 });
  // Qasim walks out of the WC to the group
  const qIn = ease(seg(t, LS('kt') - .2, LS('kn') + .1));
  if (t > LS('kt') - .3) { const z = qIn, qd = lerp(1.3, 1, z), qx = lerp(WC.x + WC.w / 2, 820, z), qy = lerp(WC.base + 4, DY0 + 45, z); g += at(qd, cam, qx, qy, susu, { s: SQ, t, look: kn || q6 ? [14, -4] : [12, -4], mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: t > LE('kn') - .2 && t < LE('kn') + .4 ? 1 : 0, legL: qIn < 1 ? walkK(t, 24) : 0, legR: qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: q6 ? 120 : 20, blink: blink(t) }, { w: 110 }); }
  g += at(1, cam, 640, DY0 + 25, sakina, { s: SKR, t, move: wk ? 'thumbsUp' : 'idle', mt: t - LE('q6') + .2, yaw: wk ? 0 : .4, expr: wk ? 'wink' : 'happy' }, { w: 100 });
  const bk = ease(seg(t, LS('s2') - .6, LS('s2') + .3)), sbx = lerp(SBX + 40, CPX - 200, bk);
  g += at(1, cam, sbx, SBY - 10 * bk, basim, { s: SKR, t, move: s2 ? 'talk' : (bk > 0 && bk < 1 ? 'walk' : (t > LE('s2') ? 'sit' : 'sad' === 'x' ? 'idle' : 'idle')), mt: t, yaw: bk > 0 && bk < 1 ? Math.PI / 2 * .7 : .4, expr: s2 ? 'sad' : (t > LE('s2') ? 'happy' : 'sad'), amp: amp('BASIM') }, { w: 90 });
  g += S.front;
  if (bb3) g += hook2('KAISE HUA?!', t, LS('bb3') + .3, 300, 110, '#fff');
  if (d5) g += hookBig('KOI', 'SUPERHERO?!', t, LS('d5') + .6, LS('d5') + .9, 250);
  if (kn) g += shhh(900, 560, back(seg(t, LS('kn'), LS('kn') + .3)) * .9);
  if (wk) g += T(540, 400, 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) * (1 - seg(t, LS('s2') - .2, LS('s2') + .2)) });
  if (s2) { g += hookBig('SORRY', 'DADI!', t, LS('s2') + .3, LS('s2') + .6, 270); const p = proj(1, cam, CPX - 100, CPY - 420); g += heart(p.x - 40, p.y - 50 * seg(t, LS('s2'), LE('s2')), .8) + heart(p.x + 60, p.y - 20 - 60 * seg(t, LS('s2'), LE('s2')), .6); }
  return g + capFor('secret', t);
}

// ============ 7 KAHANI + TV — everyone sits round Dadi on the charpai; she holds up an old photo of herself as a little girl ("Aao bachcho, baitho! Jab main tumhare jitni thi…")
//   — the photo looks just like Sakina; then the TV (Daniel + Amara): "Breaking news! Mystery hero ne Dadi ko seedhiyon par bachaya!" "Aur unki saari purani tasveerein bhi!"; Sakina's wink ============
const TVP = { x: 330, y: 1250, w: 330, h: 230 };
function tvNews(t, w, h) {
  let g = `<rect width="${w}" height="${h}" fill="#123a6b"/><rect y="${h * .55}" width="${w}" height="${h * .45}" fill="#0b2a52"/>`;
  for (let i = 0; i < 6; i++) g += `<circle cx="${w * (.1 + i * .17)}" cy="${h * .25}" r="${h * .05}" fill="#fff" opacity=".12"/>`;
  // inset footage: stairs + a gold streak + a flying photo
  g += `<rect x="${w * .58}" y="${h * .1}" width="${w * .36}" height="${h * .36}" fill="#f3d9b0" stroke="#fff" stroke-width="3"/>`;
  let st = ''; for (let k = 0; k < 5; k++) st += `<rect x="${w * .6 + k * w * .05}" y="${h * .42 - k * h * .05}" width="${w * .05}" height="${h * .05 * (k + 1)}" fill="#c9a57e"/>`;
  g += st + `<path d="M${w * .62},${h * .2} q${w * .12},${-h * .08} ${w * .3},${h * .04}" stroke="${C.gold}" stroke-width="5" fill="none" opacity="${.6 + .4 * Math.sin(t * 8)}"/>` + photo(w * .86, h * .2, .25, t * 60, 0);
  g += daniel({ x: w * .2, y: h * .99, s: .24, t, move: on('v1', t) ? 'present' : 'idle', mt: t, yaw: .2, expr: 'happy', amp: amp('DANIEL') }) + amara({ x: w * .43, y: h * .99, s: .24, t, move: on('v2', t) ? 'talk' : 'listen', mt: t, yaw: -.2, expr: 'happy', amp: amp('AMARA') });
  g += `<rect y="${h * .78}" width="${w}" height="${h * .12}" fill="#c8102e"/>${T(w * .03, h * .87, h * .085, 'BREAKING NEWS', { anchor: 'start', sw: 0, ls: 1 })}`;
  const msg = 'MYSTERY HERO NE DADI KO BACHAYA!  ·  SAARI TASVEEREIN BHI!  ·  ';
  g += `<rect y="${h * .9}" width="${w}" height="${h * .1}" fill="#fff"/><clipPath id="tk"><rect y="${h * .9}" width="${w}" height="${h * .1}"/></clipPath><g clip-path="url(#tk)">${T(w - ((t * 60) % (w * 2.6)), h * .975, h * .07, msg + msg, { anchor: 'start', fill: '#111', sw: 0, ls: 1, font: 'Baloo2', weight: 800 })}</g>`;
  return g;
}
function tvSet(t) {
  const { x, y, w, h } = TVP;
  return castShadow(x, y + 8, 220, 110, .25) + `<rect x="${x - 100}" y="${y - 120}" width="200" height="120" fill="#8a5a32" stroke="${C.ink}" stroke-width="5"/><rect x="${x - w / 2 - 14}" y="${y - 134 - h - 14}" width="${w + 28}" height="${h + 28}" rx="16" fill="#222" stroke="${C.ink}" stroke-width="6"/>
    <g transform="translate(${x - w / 2},${y - 134 - h})">${tvNews(t, w, h)}</g><rect x="${x - w / 2}" y="${y - 134 - h}" width="${w}" height="${h}" fill="url(#poolW)" opacity=".18"/>`;
}
function E_tv(t) {
  const D = sdur('tv'), d6 = on('d6', t, .1, .3), v1 = on('v1', t), v2 = on('v2', t), wk = t > LE('v2') - .4;
  const sc = { x: TVP.x, y: TVP.y - 134 - TVP.h / 2 };
  let cam = camA(1, CPX - 160, CPY - 200, 1.3, 540, 900);
  cam = lerpCam(cam, { x: sc.x - 540, y: sc.y - 760, z: 2.9, px: 540, py: 760 }, ease(seg(t, LE('d6') - .2, LS('v1') + .3)));
  cam = lerpCam(cam, camA(1, 1000, 1000, .95, 540, 980), ease(seg(t, LS('v2') - .2, LS('v2') + 1.4)));
  const S = aangan13(t, cam, { noMano: 1, eve: 1 });
  let g = S.back;
  g += layer(1, cam, tvSet(t) + lightPool(TVP.x, TVP.y + 20, 360, 90, .55, 'poolW'), { f: '' });
  g += at(1, cam, CPX, CPY + 10, dadi, { s: 1.0, t, move: 'sit', mt: 5, yaw: -.4, expr: wk ? 'love' : 'happy', amp: amp('DADI') }, { w: 0 });
  g += at(1, cam, CPX + 260, CPY + 10, basim, { s: SKR * .95, t, move: 'sit', mt: 5, yaw: -.5, expr: 'happy' }, { w: 0 });
  g += at(1.02, cam, 1660, CPY + 120, babaK, { s: 1.0, t, move: 'listen', mt: t, yaw: -.6, expr: 'happy' }, { w: 120 });
  g += at(1.02, cam, 1820, CPY + 140, ammi, { s: SAM * .95, t, phone: 0, look: [-14, 0], brow: .2, flip: -1, blink: blink(t, 2.8) }, { w: 0 });
  g += at(1.06, cam, 940, CPY + 140, sakina, { s: .95, t, move: wk ? 'thumbsUp' : 'idle', mt: t - LE('v2') + .4, yaw: wk ? -.5 : .6, expr: wk ? 'wink' : 'happy' }, { w: 100 });
  g += at(1, cam, 1090, CPY + 160, susu, { s: SQ, t, flip: 1, armL: 25, armR: 25, mouth: wk ? 'smirk' : 'o', wink: t > LE('v2') - .2 && t < LE('v2') + .3 ? 1 : 0, look: v1 || v2 ? [-14, -4] : [12, -8], blink: blink(t, 2.8) }, { w: 110 });
  // Dadi's old photo, held up big: little Dadi (sepia) — she looks just like Sakina
  const ph = seg(t, LS('d6') + .4, LS('d6') + .9) * (1 - seg(t, LE('d6') + .1, LE('d6') + .5));
  if (ph > 0) { const p = proj(1, cam, CPX - 40, CPY - 360); const k = back(ph); g += `<g transform="translate(${p.x},${p.y}) scale(${(k * p.s * 1.15).toFixed(3)}) rotate(-5)"><rect x="-150" y="-190" width="300" height="300" rx="6" fill="#fbf6ea" stroke="${C.ink}" stroke-width="6"/><rect x="-128" y="-168" width="256" height="220" fill="#d9b98a"/><g filter="url(#sepia)">${sakina({ x: 0, y: 60, s: .32, t: 0, move: 'wave', mt: .4, yaw: .1, expr: 'happy' })}</g>${T(0, 92, 30, 'DADI, 1958', { fill: '#5a3d24', sw: 0, font: 'Baloo2', weight: 800 })}</g>` + T(540, 1190, 60, 'DADI = SAKINA JAISI!', { fill: '#fff', shadow: C.red, op: seg(t, LS('d6') + 1.6, LS('d6') + 1.9) }); }
  g += S.front;
  if (t < LE('d6')) g += hookBig('DADI KI', 'KAHANI!', t, .4, .7, 260);
  if (v1 && t > LS('v1') + .4) g += hookBig('MYSTERY', 'HERO KAUN?', t, LS('v1') + 1.4, LS('v1') + 1.7, 250);
  if (wk) g += T(540, 330, 90, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('v2') + .4) * 3) });
  return g + capFor('tv', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN…": evening; the WC door glows gold; Mama stops, narrows her eyes: "Ye sunehri roshni kaisi?! Andar kaun hai?" ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 260 - 40 * t, y: -40, z: 1.25 + .1 * t, px: 540, py: 900 };
  const S = aangan(t, cam, { eve: 1, glow: .9 + .1 * Math.sin(t * 9), open: 0, noMano: 1 });
  let g = S.back;
  g += at(1.08, cam, WC.x - 60, 1150, ammi, { s: SAM, t, phone: 0, look: [14, -4], brow: 1, amp: amp('MAMA'), blink: 0 }, { w: 140 });
  g += S.front;
  g += `<rect width="1080" height="1920" fill="#000" opacity=".22"/>` + vig(.9);
  g += `<g transform="translate(540,${WIDE ? 310 : 300}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.2 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 130, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, WIDE ? 610 : 560, 64, 'MAMA KO SHAQ!', { fill: '#fff', shadow: '#c2185b', op: seg(t, .3, .6) });
  g += `<g transform="translate(860,${WIDE ? 760 : 820}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, .25, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect width="1080" height="1920" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving with Dadi (+ the cake) ============
const NV = 3.65;   // "Video achhi lagi…" starts this far into n3 (set from silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'BADON KI IZZAT KARO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 56, 'unki baat suno, madad karo', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(770, 1250, 120, .7) + dadi({ x: 770, y: 1250, s: 1.1, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + cake(600, 1240, .45, 0, t), { f: '' });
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
  g += shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(710, 1000, 110, .7) + dadi({ x: 710, y: 1000, s: .95, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + cake(540, 990, .4, 0, t);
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 13 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += sandook(250, 420, 1.3, 0, 0) + sandook(700, 420, 1.3, 0, .8) + lab(480, 500, 'Dadi ka sandook (tin trunk)');
  for (let i = 0; i < 5; i++) g += photo(160 + i * 190, 700, 1.8, -6 + i * 3, i);
  g += lab(540, 820, 'purani tasveerein'); g += gift(200, 1050, 1.3) + balloon(420, 1050, 1, '#ff5a8a', 0) + balloon(520, 1050, 1, '#ffd34a', 0, 2) + creamFace(800, 960, 1, 1) + lab(540, 1120, 'gift · balloons · Baba ka cake-munh');
  return g;
}
