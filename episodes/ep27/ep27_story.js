// ======================= EPISODE 27 — "Chidiya Ghar Ka Jangla" (scenes) =======================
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
// The school trip at the chidiya ghar. Basim's red cap blows onto a bush in the bhaalu's khai; he swings a leg over the railing (frame 0). Baba pulls
// him back, Dharmender runs for the zoo staff, Mama video-calls Baba. Qasim's gag into the phone + Sakina's tears on Zahra Miss get him to the zoo
// washroom. While Baba is on the phone Basim climbs back onto the narrow ledge with a stick; Susuman calms the bhaalu, then the ledge crumbles and
// Basim falls into the khai — slow-mo cutaway catch; the bhaalu has put the cap on its own head — "Bhaalu bhai, topi wapas karo!".
const RY = 1300;                                   // where visitors stand (d = 1)
const PZ = { zahra: 170, pari: 50, sakina: 380, qasim: 500, basim: 660, baba: 1010, dharm: 1180, noor: 1300 };
const camP = (X, z, fs = 1330) => camA(1, X, RY - (fs - 960) / z, z, 540, 960);   // keeps the visitors' feet at screen y = fs
  // the standard view of the enclosure from the visitors' path
const bearAt = (cam, x, t, o = {}, dy = 0) => { const p = proj(1.6, cam, x, ZK.bearY + dy); return bhaalu27(p.x, p.y, 1.4 * p.s, t, o) + (o.glow ? calmGlow(p.x + 60 * p.s, p.y - 260 * p.s, 330 * p.s, o.glow, t) : ''); };
const kidAt = (cam, x, fn, o, w = 100, dy = 0) => at(1, cam, x, RY + dy, fn, Object.assign({ s: SKR }, o), { w });
const legOver = q => { q.legR.sw = 1.5; q.legR.kn = 1.3; q.armL.sw = 1.2; q.armL.el = .4; q.armR.sw = .9; q.lean = .2; };
const classmates = (cam, t, o = {}) => kidAt(cam, PZ.pari, pari, { t, move: o.scared ? 'scared' : 'idle', mt: t + 1, yaw: .5, expr: o.scared ? 'scared' : 'happy', s: .9 }, 80) + kidAt(cam, PZ.noor, noor, { t, move: o.scared ? 'scared' : 'idle', mt: t + 2, yaw: -.6, expr: o.scared ? 'surprised' : 'happy', s: .9 }, 80);
const phoneAt = (t, k, dy = 0, o = {}) => SH(WIDE ? 560 : 0, phoneCall(WIDE ? 1040 : 860, HY(470 + dy), WIDE ? .72 : .62, t, Object.assign({ k }, o)), WIDE ? -40 : 0);
const capFall = (t, x0, y0, x1, y1, k) => capP(lerp(x0, x1, k), lerp(y0, y1, k) - 120 * Math.sin(k * Math.PI), .8, 360 * k);

// ============ 1 COLD OPEN (0 s) — frame 0: Basim already has a leg over the green railing, his red cap caught on a bush in the bhaalu's khai, the
//   bhaalu lumbering over — Zahra Miss: "Basim! Jangla mat phaando!" — Basim: "Meri topi! Bhaalu le jayega!" ============
function E_cold(t) {
  const zm = on('zm', t, .1, .2), b1 = on('b1', t, .1, .2);
  const cam = camKW(t, [[0, camP(780, 1.45, 1560)], [.2, camP(740, 1.3, 1490), 1.6], [LS('b1') - .4, camP(640, .9, 1340), 1.4]]);
  const S = zoo27(t, cam, {});
  let g = S.back + bearAt(cam, lerp(1180, 1000, eout(seg(t, 0, D_('cold')))), t, { mode: 'walk', flip: -1, sniff: t > 2.5 });
  g += S.khai + S.ledge + S.rail;
  g += classmates(cam, t, { scared: 1 });
  g += kidAt(cam, PZ.zahra, zahra, { t, move: zm ? 'shout' : 'scared', mt: t, yaw: .7, expr: zm ? 'shout' : 'scared', amp: amp('ZAHRA MISS') }, 110);
  g += kidAt(cam, PZ.sakina, sakina, { t, move: 'scared', mt: t, yaw: .4, expr: 'scared' });
  g += qAt(cam, 1, PZ.qasim, RY + 10, { t, look: [10, -4], mouth: 'o', brow: 1, armL: 160, armR: 40, blink: blink(t), tilt: 3 * Math.sin(t * 6) });
  g += kidAt(cam, PZ.basim, basim, { t, move: b1 ? 'shout' : 'idle', mt: t, yaw: b1 ? Math.PI * .7 : Math.PI * .85, expr: b1 ? 'shout' : 'determined', amp: amp('BASIM'), pose: legOver }, 100, -20 + 8 * Math.sin(t * 5));
  g += S.front;
  g += hook0('BHAALU KA', 'JANGLA!', t, LS('b1') - .05);
  if (b1) g += SH(560, `<g transform="translate(540,${HY(70)}) scale(${back(seg(t, LS('b1'), LS('b1') + .3))}) rotate(-3)">${T(0, 0, 96, 'TOPI KHATRE MEIN!', { fill: '#fff', shadow: C.red, sw: 11 })}</g>`);
  { const p = proj(1.35, cam, ZK.bushX + 10, ZK.bushY - 110); g += `<g opacity="${(.6 + .4 * Math.sin(t * 8)).toFixed(2)}"><circle cx="${p.x}" cy="${p.y}" r="${90 * p.s}" fill="none" stroke="#ffd34a" stroke-width="8"/></g>`; }
  g += flash(t, -.01, .14, .35);
  g = shake(g, t < .3 ? .9 * (1 - t / .3) : .08, t);
  return g + capFor('cold', t);
}
const D_ = id => sdur(id);

// ============ 2 WHY — Baba dives in and pulls Basim back off the railing: "Basim! Topi se zyada zaroori tum ho!" — Dharmender (weekend helper at the
//   chidiya ghar): "Main chidiya ghar wale chacha ko bulata hoon!" and runs off — Baba's phone rings: Mama on a video call: "Sab theek hai na? Bachche
//   kahan hain?" — the bhaalu sits down and sniffs at the cap ============
function E_why(t) {
  const bb1 = on('bb1', t, .1, .2), dh1 = on('dh1', t, .1, .2), a1 = on('a1', t, .1, .2);
  const cam = camKW(t, [[0, camP(760, 1.1, 1400)], [.1, camP(740, 1.0, 1370), 1.8], [LS('dh1') - .3, camP(860, 1.02, 1370), 1.0], [LS('a1') - .4, camP(760, 1.06, 1380), 1.0]]);
  const S = zoo27(t, cam, {});
  let g = S.back + bearAt(cam, lerp(1060, 980, eout(seg(t, 0, 1.6))), t, { mode: t < 1.6 ? 'walk' : 'sit', flip: -1, sniff: 1 });
  g += S.khai + S.ledge + S.rail + classmates(cam, t);
  const pull = ease(seg(t, .05, .6));
  g += kidAt(cam, PZ.zahra, zahra, { t, move: 'idle', mt: t, yaw: .6, expr: 'surprised' }, 110);
  g += kidAt(cam, PZ.sakina, sakina, { t, move: 'idle', mt: t, yaw: .4, expr: 'neutral' });
  g += qAt(cam, 1, PZ.qasim, RY + 10, { t, look: [12, -2], mouth: 'o', brow: .6, blink: blink(t), armL: 20, armR: 20 });
  // Basim: pulled back off the railing, sulking
  g += kidAt(cam, lerp(PZ.basim, PZ.basim + 60, pull), basim, { t, move: pull < 1 ? 'scared' : 'idle', mt: t, yaw: pull < 1 ? Math.PI * .6 : .3, expr: pull < 1 ? 'surprised' : 'sad', pose: pull < .5 ? legOver : undefined }, 100, lerp(-20, 0, pull));
  // Baba: rushes in from the right, grabs Basim, scolds; then answers the phone
  const bx = lerp(1250, PZ.baba - 40, eout(seg(t, 0, .45))), ph = t > LS('a1') - .9;
  g += kidAt(cam, bx, baba, { t, move: t < .45 ? 'run' : (ph ? 'holdPhone' : (bb1 ? 'point' : 'idle')), mt: t, yaw: t < .45 ? -Math.PI / 2 * .8 : (ph ? -.2 : -.6), expr: bb1 ? 'angry' : 'neutral', amp: amp('BABA') }, 120);
  // Dharmender: runs in, then off to the left for the staff
  const dIn = eout(seg(t, LS('dh1') - 1.0, LS('dh1') - .2)), dOut = ease(seg(t, LE('dh1') - .1, LE('dh1') + 1.2));
  if (dOut < 1) g += kidAt(cam, lerp(lerp(1400, PZ.dharm, dIn), -400, dOut), dharmender, { t, move: dIn < 1 || dOut > 0 ? 'run' : 'talk', mt: t, yaw: dOut > 0 ? Math.PI / 2 * .8 : (dIn < 1 ? -Math.PI / 2 * .8 : -.4), expr: 'determined', amp: amp('DHARMENDER') }, 110);
  g += S.front;
  if (t < .5) g += SH(-560, `<g transform="translate(540,${HY(80)}) scale(${back(seg(t, 0, .3))})">${burst(0, 0, 130, '#fff', 'KHEENCH!', 44, -6, 1 - seg(t, .3, .5))}</g>`);
  if (bb1) g += SH(-560, hookBig('TOPI SE ZYADA', 'TUM ZAROORI!', t, LS('bb1') + .3, LS('bb1') + 1.3, HY()));
  if (dh1) g += SH(560, T(540, HY(60), 80, 'MADAD BULAO!', { fill: '#fff', shadow: C.red, op: seg(t, LS('dh1') + .4, LS('dh1') + .7) }));
  if (ph) { g += phoneAt(t, seg(t, LS('a1') - .8, LS('a1') - .4), 0, { id: 'w', look: [2, 0], brow: .3 }); g += puff(t, LS('a1') - .85, .7, WIDE ? 1500 : 860, HY(170), 90, '#fff', 'TRING!', 40, 6); }
  return g + flash(t, -.01, .15, .3) + capFor('why', t);
}

// ============ 3 GAG — Qasim pulls Baba's sleeve and shouts into the phone: "Mama! Suusuu aayi hai!" → Mama on the screen: "Phir se?! Abhi to gaye the!"
//   (19 BAAR) → Zahra Miss: "Line mein raho! Koi akela nahi jayega!" → Sakina's crying act on Zahra Miss → "Achha achha! Washroom saamne hai, jaldi!" →
//   grin + wink → "Jaa jaldi!" — Qasim zips off. Behind them Basim edges back to the railing with a stick ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), zm2 = on('zm2', t, .1, .2), k1 = on('k1', t, .1, .3), zm3 = on('zm3', t, .1, .2), jj = on('jj', t);
  const k1s = LS('k1'), cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, LS('zm3') + .5, LS('zm3') + .9)), grin = t > LS('zm3') + .7 && t < LS('jj') - .1;
  let cam = camP(640, 1.0, 1370);
  cam = lerpCam(cam, camP(780, 1.25, 1450), ease(seg(t, -.1, .5)) * (1 - ease(seg(t, LE('pf') + .2, LE('pf') + .8))));
  cam = lerpCam(cam, camP(400, 1.2, 1430), ease(seg(t, LS('zm2') - .3, LS('zm2') + .3)) * (1 - ease(seg(t, LE('zm3') + .3, LE('zm3') + .9))));
  cam = lerpCam(cam, camP(620, .98, 1360), ease(seg(t, LE('zm3') + .3, LE('zm3') + .9)));
  const S = zoo27(t, cam, {});
  let g = S.back + bearAt(cam, 980, t, { mode: 'sit', flip: -1, sniff: 1 });
  g += S.khai + S.ledge + S.rail + classmates(cam, t);
  // Basim sneaking back towards the railing with a stick (background beat at the end)
  const sneak = seg(t, LE('zm3'), D);
  g += kidAt(cam, lerp(PZ.basim + 60, PZ.basim + 20, sneak), basim, { t, move: sneak > 0 ? 'walk' : 'idle', mt: t, yaw: sneak > 0 ? Math.PI * .8 : .3, expr: sneak > 0 ? 'determined' : 'sad', speed: .5 }, 100);
  if (sneak > 0) { const h = proj(1, cam, PZ.basim + 70, RY - 420); g += stick(h.x, h.y + 60 * h.s, h.x + 140 * h.s, h.y - 160 * h.s, 10 * h.s); }
  g += kidAt(cam, PZ.baba - 40, baba, { t, move: 'holdPhone', mt: t, yaw: -.3, expr: pf ? 'surprised' : 'neutral' }, 120);
  g += kidAt(cam, PZ.zahra + 40, zahra, { t, move: zm2 ? 'point' : (cryK > .2 ? 'listen' : (zm3 ? 'talk' : 'idle')), mt: t, yaw: .6, expr: zm2 ? 'angry' : (cryK > .2 ? 'sad' : 'happy'), amp: amp('ZAHRA MISS') }, 110);
  const sx = PZ.sakina - 60 + 40 * seg(t, LS('zm2'), k1s);
  g += kidAt(cam, sx, sakina, { t, move: cryK > .1 && !grin ? 'cry' : (grin ? 'thumbsUp' : (jj ? 'point' : 'idle')), mt: t, yaw: grin ? .05 : (jj ? .6 : -.5), expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') });
  g += cryFx(cam, sx, RY, t, cryK, 1);
  // Qasim: tugs Baba's sleeve + shouts into the phone, wobbly legs, zips off to the left (the washroom)
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8), dd = Math.sin(t * 16);
  if (zip < .95) {
    const qx = lerp(PZ.baba - 170, -300, eout(zip));
    g += `<g opacity="${(1 - seg(zip, .8, .95)).toFixed(2)}">` + qAt(cam, 1, qx, RY + 10, { t, flip: zip > 0 ? -1 : 1, look: qs ? [12, -8] : [-10, -2], mouth: qs ? 'talk' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 - 6 * dd, armL: qs ? 150 : 30, armR: qs ? 40 : 30, blink: blink(t) }) + '</g>';
    if (zip > 0 && zip < .9) { const p = proj(1, cam, qx, RY + 10); g += speed(p.x + 60, p.y - 150 * p.s, 1, .8, 5); }
  }
  g += S.front;
  g += phoneAt(t, 1 - seg(t, LE('pf') + .6, LE('pf') + 1.0), 0, { id: 'g', look: pf ? [-2, 4] : [0, 2], brow: pf ? 1 : .2, tilt: pf ? 6 : 0 });
  g += tally22(19, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .3, LE('pf') + .6)));
  if (zm2) g += SH(-560, hookBig('LINE MEIN', 'RAHO!', t, LS('zm2') + .3, LS('zm2') + .7, HY()));
  if (k1) g += SH(560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (grin) g += SH(560, T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LS('zm3') + .7, LS('zm3') + 1.0) })) + puff(t, LE('zm3') + .2, .9, WIDE ? 1380 : 830, HY(420), 110, '#fff', 'WINK!', 46, 6);
  if (sneak > .3) g += SH(-560, T(540, HY(60), 70, 'BASIM PHIR SE?!', { fill: '#fff', shadow: C.red, op: seg(sneak, .3, .5) }));
  return g + capFor('gag', t);
}

// ============ 4 POWER — the zoo washroom door glows gold, FLUUSH, SUUSUU POWER bar, narrator line, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: (WCX - 540) * 1.3 - 60, y: -20, z: lerp(1.55, 1.9, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 860 };
  let g = zooPathBack(t, cam, { open, glow });
  const dp = proj(1.3, cam, WCX, 840);
  if (open > 0) g += shafts(dp.x, dp.y, -Math.PI / 2, 14, 1900, .5 * open, t * 3, '#fff6c8', .45, .05);
  if (open > 0) {
    const st = eout(seg(t, q - .3, q + .5)), hero = ease(seg(t, q, q + .3)), up = ease(seg(t, LE('qp') + .45, sdur('power')));
    const dd = lerp(1.3, .95, st);
    g += at(dd, cam, WCX - 40 * st, lerp(1080, 1240, st) - up * 1300, susu, { s: lerp(SQ, .78, st), t, power: open, cape: open, crown: seg(t, q, q + .3), shades: seg(t, LE('qp') + .1, LE('qp') + .4), armR: lerp(20, 165, hero), fistR: hero > .4, armL: lerp(20, 40, hero), amp: amp('QASIM'), mouth: 'smirk', blink: blink(t, 3), legL: up > 0 ? -20 : 0, legR: up > 0 ? 14 : 0 }, { w: 120, h: up * 1300, op: 1.2 });
    if (up > 0) { const p = proj(dd, cam, WCX, 1240 - up * 1300); g += speed(p.x, p.y + 120, 0, .7, 3); }
  }
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${by}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, by + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${by + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${by + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, by + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, by + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) g += zooInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 560 : 1000, 170, 'BASIM JANGLE KE PAAR!', 'insZp');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}
// inset: Basim on the ledge with his stick (the danger keeps going while Qasim powers up)
function zooInset(t, k, cx, cy, r, label, id) {
  if (k <= 0) return '';
  const ic = camA(1.15, 700, 820, 1.2, cx, cy);
  const S = zoo27(t, ic, { noFG: 1 });
  let c = S.back + bearAt(ic, 980, t, { mode: 'idle', flip: -1, sniff: 1 }) + S.khai;
  c += at(1.15, ic, 660, ZK.ledgeY + 4, basim, { s: SKR, t, move: 'idle', mt: t, yaw: Math.PI * .85, expr: 'determined', pose: q => { q.armR.sw = 1.6; q.armR.el = .2; } }, { w: 80 });
  const h = proj(1.15, ic, 720, ZK.ledgeY - 430); c += stick(h.x, h.y, h.x + 160 * h.s, h.y - 60 * h.s, 10 * h.s);
  c += S.ledge + S.rail;
  return inset(cx, cy, r * back(k), c, id) + T(cx, cy + r + 52, 40, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 5 RESCUE — the enclosure ============
//  0 Basim is on the narrow ledge beyond the railing, poking at the cap with a stick; Sakina: "Baba, dekho! Basim phir jangle ke paar!" — Baba turns,
//  phone in hand · 2.4 Susuman zooms in · "Basim, ruko! Hilna mat!" · 5.0 the bhaalu gets up and comes to the khai lip — Susuman hovers between them, a
//  calm gold glow — the bhaalu sits (SHANT!) · ESCALATION 9.8: KRRAKK — the ledge crumbles under Basim: "Bachao! Kinara toot raha hai!" · 12.2 SLOW-MO
//  cutaway: Basim falls into the khai, the bhaalu peers down, Susuman dives — "Pakad liya!" · 16.2 he flies Basim up over the railing into Baba's arms ·
//  18.6 the bhaalu stands up wearing the cap — "Bhaalu bhai, topi wapas karo!" — he hooks it off with a branch, the bhaalu waves · 23.6 SHOOOM out
const RZ = { in0: 2.4, in1: 3.2, calm0: 5.0, calm1: 9.4, esc: 9.8, slow0: 12.2, slow1: 15.2, lift0: 16.2, lift1: 18.4, cap0: 18.6, hook: 21.6, off0: 23.6, off1: 24.8 };
function susuR(t) {   // Susuman in the main view: depth, world x, y (feet), pose
  if (t < RZ.in0) return null;
  if (t < RZ.in1) { const k = eout(seg(t, RZ.in0, RZ.in1)); return { d: lerp(.8, 1.2, k), x: lerp(-300, 760, k), y: lerp(700, 980, k), rot: lerp(70, 10, k), arms: [170, 170], dash: 1, flip: 1 }; }
  if (t < RZ.calm0) return { d: 1.2, x: 760 + 10 * Math.sin(t * 3), y: 980 + 12 * Math.sin(t * 5), rot: 6 * Math.sin(t * 2), arms: [160, 40], flip: -1 };
  if (t < RZ.esc) { const k = ease(seg(t, RZ.calm0, RZ.calm0 + .8)); return { d: lerp(1.2, 1.45, k), x: lerp(760, 1000, k), y: lerp(980, 900, k) + 10 * Math.sin(t * 4), rot: 0, arms: [lerp(160, 120, k), lerp(40, 120, k)], flip: -1, calm: t > RZ.calm0 + .6 }; }
  if (t < RZ.slow0) { const k = ease(seg(t, RZ.esc + 1.4, RZ.slow0)); return { d: 1.45, x: lerp(1000, 820, k), y: lerp(900, 980, k), rot: -30 * k, arms: [170, 170], flip: -1, dash: k > 0 ? 1 : 0, mouth: 'o' }; }
  if (t < RZ.lift0) return null;                                   // the slow-mo happens in the cutaway
  if (t < RZ.lift1) { const k = ease(seg(t, RZ.lift0, RZ.lift1)); return { d: lerp(1.3, 1, k), x: lerp(700, PZ.baba - 150, k), y: lerp(1250, RY - 120, k) - 260 * Math.sin(k * Math.PI), rot: 0, arms: [170, 170], flip: 1, carry: 1 }; }
  if (t < RZ.off0) { const k = ease(seg(t, RZ.lift1, RZ.cap0 + .6)); return { d: lerp(1, 1.4, k), x: lerp(PZ.baba - 150, 1000, k), y: lerp(RY - 120, 720, k) + 10 * Math.sin(t * 4), rot: 0, arms: [t > RZ.hook - .5 && t < RZ.hook + .3 ? 175 : 150, 40], flip: -1, branch: t > RZ.cap0 + .4 && t < RZ.hook + .6 }; }
  const k = ease(seg(t, RZ.off0, RZ.off1)); return { d: lerp(1.4, .8, k), x: lerp(1000, 1500, k), y: lerp(720, 300, k), rot: -60 * k, arms: [170, 170], flip: 1, dash: 1, wink: k < .3 ? 1 : 0, op: 1 - seg(t, RZ.off1 - .2, RZ.off1) };
}
function E_rescue(t) {
  const D = sdur('rescue'), SLOW = t > RZ.slow0 && t < RZ.slow1;
  let g = '';
  if (SLOW) return E_rescueCut(t) + capFor('rescue', t);
  const cam = camKW(t, [[0, camP(700, 1.0, 1380)], [RZ.in0 - .2, camP(720, .92, 1350), .8], [RZ.calm0, camA(1.6, 860, 760, 1.3, 540, 820), 1.0], [RZ.esc - .3, camA(1.15, 680, 860, 1.35, 540, 900), .4],
    [RZ.lift0, camP(700, .95, 1360), .01], [RZ.lift1, camP(820, 1.0, 1380), .8], [RZ.cap0 + .2, camA(1.6, 900, 640, 1.3, 540, 820), 1.0], [RZ.off0, camP(760, .92, 1350), 1.0]]);
  const crumble = seg(t, RZ.esc, RZ.esc + 2.2), fallen = t > RZ.slow0;
  const capGone = t > RZ.esc + .6;           // the cap drops off the bush when the ledge cracks (the bhaalu snatches it)
  const S = zoo27(t, cam, { crumble: t > RZ.lift0 ? 1 : crumble, cx: 640, capOnBush: !capGone });
  g += S.back;
  // the bhaalu: sitting → gets up, walks to the lip → calmed, sits → startled by the crack, grabs the cap → peers → stands with the cap, waves
  let bx = 980, bo = { mode: 'sit', flip: -1, sniff: 1 };
  if (t > RZ.calm0 - 1.0 && t < RZ.calm0 + 1.2) { bx = lerp(980, 820, ease(seg(t, RZ.calm0 - 1.0, RZ.calm0 + 1.0))); bo = { mode: 'walk', flip: -1 }; }
  else if (t >= RZ.calm0 + 1.2 && t < RZ.esc) { bx = 820; bo = { mode: 'sit', flip: -1, smile: t > RZ.calm0 + 2.5, blink: Math.sin(t * 2) > .95, glow: .5 * seg(t, RZ.calm0 + .6, RZ.calm0 + 1.2) }; }
  else if (t >= RZ.esc && t < RZ.lift1) { bx = 820; bo = { mode: 'peer', flip: -1, roar: t < RZ.esc + 1.2, cap: capGone }; }
  else if (t >= RZ.lift1) { bx = 820; bo = { mode: 'stand', flip: -1, cap: t < RZ.hook, wave: t > RZ.hook + .3, smile: 1 }; }
  g += bearAt(cam, bx, t, bo);
  g += S.khai;
  // Basim on the ledge (until he falls), poking with the stick; frozen when Susuman says "hilna mat"; slipping at the crack
  if (!fallen) {
    const slip = seg(t, RZ.esc + .3, RZ.slow0), bdy = 140 * slip * slip, frozen = t > LS('q1');
    g += at(1.15, cam, 650 - 30 * slip, ZK.ledgeY + 4 + bdy, basim, { s: SKR, t, move: t > RZ.esc ? 'scared' : (frozen ? 'scared' : 'idle'), mt: t, yaw: t > RZ.esc ? Math.PI * .6 : Math.PI * .85, expr: t > RZ.esc ? 'scared' : (frozen ? 'surprised' : 'determined'), amp: amp('BASIM'),
      pose: !frozen ? q => { q.armR.sw = 1.6 + .2 * Math.sin(t * 6); q.armR.el = .2; } : undefined }, { w: 80 });
    if (!frozen) { const h = proj(1.15, cam, 720, ZK.ledgeY - 430); g += stick(h.x, h.y, h.x + (160 + 30 * Math.sin(t * 6)) * h.s, h.y - 60 * h.s, 10 * h.s); }
    else if (t < RZ.esc + .4) { const k = seg(t, LS('q1'), LS('q1') + 1.2), h = proj(1.15, cam, 720, ZK.ledgeY - 430); g += `<g transform="translate(0,${(600 * k * k).toFixed(1)}) rotate(${(80 * k).toFixed(1)} ${h.x} ${h.y})">${stick(h.x, h.y, h.x + 160 * h.s, h.y - 60 * h.s, 10 * h.s)}</g>`; }
  }
  // the cap falling from the bush into the bhaalu's reach
  if (capGone && t < RZ.esc + 1.3) { const a = proj(1.35, cam, ZK.bushX + 10, ZK.bushY - 90), b = proj(1.6, cam, 860, ZK.bearY - 220); g += capFall(t, a.x, a.y, b.x, b.y, eout(seg(t, RZ.esc + .6, RZ.esc + 1.3))); }
  g += S.ledge + S.rail;
  // visitors: Sakina pointing, Baba (phone) turning, Zahra Miss, classmates
  const babaGet = t > RZ.lift1 - .3;
  g += classmates(cam, t, { scared: t > RZ.esc && t < RZ.lift1 });
  g += kidAt(cam, PZ.zahra, zahra, { t, move: t > RZ.esc && t < RZ.lift1 ? 'scared' : 'idle', mt: t, yaw: .6, expr: t > RZ.esc && t < RZ.lift1 ? 'scared' : 'surprised' }, 110);
  g += kidAt(cam, PZ.sakina, sakina, { t, move: on('k2', t) ? 'point' : (t > RZ.esc && t < RZ.lift1 ? 'scared' : 'idle'), mt: t, yaw: on('k2', t) ? .9 : .4, expr: on('k2', t) ? 'shout' : (t > RZ.lift1 ? 'happy' : 'scared'), amp: amp('SAKINA') });
  g += kidAt(cam, PZ.baba - 40, baba, { t, move: t < 1.4 ? 'holdPhone' : (babaGet ? 'celebrate' : (t > RZ.esc ? 'scared' : 'point')), mt: t, yaw: t < 1.4 ? -.2 : (babaGet ? .2 : -.8), expr: t > RZ.esc && !babaGet ? 'scared' : (babaGet ? 'happy' : 'surprised') }, 120);
  if (t > RZ.lift1) g += kidAt(cam, PZ.baba - 170, basim, { t, move: 'idle', mt: t, yaw: .4, expr: t > RZ.hook ? 'happy' : 'surprised' }, 100);
  // Susuman
  const s = susuR(t);
  if (s && !(s.op <= 0)) {
    const sp = proj(s.d, cam, s.x, s.y), sS = .56 * sp.s;
    let su = susuLight(sp.x, sp.y - 260 * sS, 300 * sp.s, .5, t);
    su += susuFly(sp.x, sp.y, sS, t, { flip: s.flip || 1, rot: s.rot, armL: s.arms[0], armR: s.arms[1], mouth: ['q1', 'q3'].some(i => on(i, t)) ? 'talk' : (s.mouth || 'grin'), amp: amp('QASIM'), wink: s.wink || 0, look: [10, -2], legL: -22 + 6 * Math.sin(t * 6), legR: 12 - 6 * Math.sin(t * 6) });
    if (s.carry) su += basim({ x: sp.x + 40 * sS, y: sp.y + 260 * sS, s: SKR * .85 * sp.s, t, move: 'fly', mt: t, yaw: .3, expr: 'surprised' });
    if (s.dash) su += speed(sp.x - 200 * sS * (s.flip || 1), sp.y - 300 * sS, -(s.flip || 1), .7, 4);
    if (s.branch) { const bp = proj(1.6, cam, 820, ZK.bearY), bsc = 1.4 * bp.s, hx = sp.x - 250 * sS, hy = sp.y - 560 * sS, tx = bp.x - 26 * bsc, ty = bp.y - 600 * bsc, kk = t > RZ.hook - .6 ? ease(seg(t, RZ.hook - .6, RZ.hook)) : 0, ex = lerp(lerp(hx, tx, .55), tx, ease(seg(t, RZ.cap0 + .4, RZ.cap0 + 1.2))), ey = lerp(hy, ty, ease(seg(t, RZ.cap0 + .4, RZ.cap0 + 1.2))) - 140 * bsc * kk + (t > RZ.hook ? -60 * bsc * seg(t, RZ.hook, RZ.hook + .4) : 0); su += stickL(hx, hy, ex, ey, 22 * sS); if (t > RZ.hook) su += capP(ex, ey + 20 * bsc, .9 * bsc, -20); }
    if (s.calm) su += calmGlow(sp.x - 260 * sS, sp.y - 300 * sS, 220 * sp.s, .45, t);
    g += `<g opacity="${(s.op ?? 1).toFixed(2)}">${su}</g>`;
  }
  // the cap lands on Basim's head as Susuman leaves
  if (t > RZ.off0 - .2) { const k = eout(seg(t, RZ.off0 - .2, RZ.off0 + .9)), hd = proj(1, cam, PZ.baba - 170, RY - 445), a = proj(1.4, cam, 760, 760); g += capP(lerp(a.x, hd.x, k), lerp(a.y, hd.y, k) - 150 * Math.sin(k * Math.PI), .9 * hd.s, (1 - k) * 360); }
  g += S.front;
  // ---- FX + text
  if (t > RZ.in0 && t < LS('q1')) g += SH(560, hook2('SUUSUU-MAN AAYA!', t, RZ.in0 + .1, HY(60), 92, '#fff'), 0);
  g += puff(t, RZ.in0 + .1, .7, WIDE ? 300 : 260, HY(140), 110, '#fff', 'DHADAAK!', 40, -6);
  if (on('k2', t, .1, .3) && t < RZ.in0) g += SH(-560, hookBig('BASIM', 'PHIR SE!', t, LS('k2') + .3, LS('k2') + .8, HY()));
  if (on('q1', t, .1, .3)) g += SH(-560, hookBig('HILNA', 'MAT!', t, LS('q1') + .2, LS('q1') + .5, HY()));
  if (t > RZ.calm0 + .8 && t < RZ.esc - .1) g += SH(560, T(540, HY(60), 80, 'SHANT, BHAALU BHAI!', { fill: C.gold, shadow: C.red, op: seg(t, RZ.calm0 + .8, RZ.calm0 + 1.1) * (1 - seg(t, RZ.esc - .4, RZ.esc - .1)) }));
  if (t > RZ.calm0 + 2.6 && t < RZ.esc - .1) g += SH(-560, T(540, HY(400), 66, 'PHEW...', { fill: '#fff', shadow: '#000', op: seg(t, RZ.calm0 + 2.6, RZ.calm0 + 2.9) * (1 - seg(t, RZ.esc - .4, RZ.esc - .1)) }), -200);
  if (t > RZ.esc - .05 && t < RZ.esc + 1.2) g += `<g transform="translate(${WIDE ? 1300 : 540},${HY(200)}) scale(${back(seg(t, RZ.esc, RZ.esc + .25))})">${burst(0, 0, 200, '#fff27a', 'KRRAKK!', 72, -6, 1 - seg(t, RZ.esc + .9, RZ.esc + 1.2))}</g>`;
  if (on('b2', t, .1, .3)) g += SH(-560, hookBig('KINARA', 'TOOT GAYA!', t, LS('b2') + .2, LS('b2') + .5, HY()));
  if (t > RZ.lift0 && t < RZ.lift1 + .3) g += SH(560, T(540, HY(60), 84, 'BASIM SAFE!', { fill: '#7dff9a', shadow: '#000', op: seg(t, RZ.lift0 + .8, RZ.lift0 + 1.1) }));
  if (t > RZ.cap0 + .3 && t < RZ.hook) g += SH(-560, T(540, HY(60), 80, 'TOPI BHAALU PAR!', { fill: '#fff', shadow: C.red, op: seg(t, RZ.cap0 + .3, RZ.cap0 + .6) }));
  if (t > RZ.hook && t < RZ.off0) g += puff(t, RZ.hook, 1.0, WIDE ? 1300 : 760, HY(560), 100, '#fff27a', 'BYE BYE!', 40, -6);
  g += puff(t, RZ.off0 + .2, .8, WIDE ? 1350 : 330, HY(420), 120, C.gold, 'SHOOOM!', 46, -6);
  g += flash(t, -.01, .2, .4) + flash(t, RZ.esc, .14, .5) + flash(t, RZ.lift0, .2, .5) + flash(t, RZ.hook, .12, .3, '#fff6c8');
  g = shake(g, t < .3 ? .5 : (Math.abs(t - RZ.esc - .1) < .4 ? 1 : (t > RZ.esc && t < RZ.slow0 ? .25 : .04)), t);
  return g + capFor('rescue', t);
}
// SLOW-MO cutaway: a side section of the khai — Basim tumbling down the pit, the bhaalu peering over the far lip, Susuman diving down: "Pakad liya!"
function E_rescueCut(t) {
  const u = seg(t, RZ.slow0, RZ.slow1), tw = RZ.slow0 + (t - RZ.slow0) * .3;
  const cam = camKW(t, [[RZ.slow0, camA(1, 620, 1200, .9, 540, 960)], [RZ.slow0 + .1, camA(1, 640, 1320, 1.05, 540, 980), RZ.slow1 - RZ.slow0]]);
  let g = khaiCut(tw, cam);
  // the bhaalu on the enclosure lip (right), peering down
  { const p = proj(1, cam, 1080, 960); g += bhaalu27(p.x, p.y, 1.0 * p.s, tw, { mode: 'peer', flip: -1, roar: u < .5, cap: 1 }); }
  // falling chunks
  for (let i = 0; i < 4; i++) { const p = proj(1, cam, 470 + i * 90, lerp(1060, 1900, clamp(u * 1.4 - i * .08))); g += `<g transform="translate(${p.x},${p.y}) rotate(${(u * 200 * (i % 2 ? 1 : -1)).toFixed(1)})"><path d="M-30,-16 L26,-22 L34,14 L-26,20Z" fill="#c9c2b6" stroke="${C.ink}" stroke-width="5"/></g>`; }
  // Basim tumbles down the pit (slow); Susuman dives from the upper left and catches him at u≈.7 (Basim drawn in front, in his arms)
  const catchK = seg(u, .64, .74), fallK = Math.min(u, .7) / .7, bx = 600 + 40 * u, by = lerp(1120, 1640, fallK * fallK) - 120 * catchK;
  { const k = eout(seg(u, .15, .7)), sx = lerp(180, bx - 30, k), sy = lerp(560, by + 60, k), p = proj(1, cam, sx, sy), sS = .6 * p.s;
    g += susuLight(p.x, p.y - 260 * sS, 320 * p.s, .6, t) + `<g transform="rotate(${(lerp(-55, 0, catchK)).toFixed(1)} ${p.x} ${p.y})">` + susuFly(p.x, p.y, sS, t, { flip: 1, rot: 0, armL: 175, armR: 175, mouth: on('q2', t) ? 'talk' : 'shout', amp: amp('QASIM') }) + '</g>' + (catchK < 1 ? speed(p.x - 60, p.y - 460 * sS, 1, .7, 3) : ''); }
  { const p = proj(1, cam, bx, by); g += `<g transform="rotate(${(-28 * Math.sin(u * 7) * (1 - catchK)).toFixed(1)} ${p.x} ${p.y - 280 * p.s})">` + basim({ x: p.x, y: p.y, s: SKR * .85 * p.s, t: tw, move: 'scared', mt: tw, yaw: .3, expr: catchK > .5 ? 'surprised' : 'scared', amp: amp('BASIM') }) + '</g>'; }
  const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.slow1 - .2, RZ.slow1));
  g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.16 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k }));
  if (u > .7) g += `<g transform="translate(${WIDE ? 1350 : 540},${HY(60)}) scale(${back(seg(u, .7, .8))}) rotate(-4)">${T(0, 0, 110, 'PAKAD LIYA!', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += flash(t, RZ.slow0, .15, .5);
  return g;
}

// ============ 6 AFTER — Baba hugs Basim: "Basim! Tum theek ho? Ye sunehra hero kaun tha?!" — Zahra Miss: "Jangla jaanwaron ke ghar ki hadd hai, uske
//   paar kabhi mat jaana!" — Basim: "Sorry Miss! Ab kabhi nahi!" — Dharmender runs back: "Kuch gir jaaye to chidiya ghar walon ko bolo, khud mat jao!" ============
function E_after(t) {
  const bb2 = on('bb2', t, .1, .2), zm4 = on('zm4', t, .1, .2), b4 = on('b4', t, .1, .2), dh2 = on('dh2', t, .1, .2);
  const cam = camKW(t, [[0, camP(760, 1.2, 1450)], [LS('zm4') - .3, camP(520, 1.15, 1440), .8], [LS('b4') - .2, camP(640, 1.22, 1460), .7], [LS('dh2') - .5, camP(820, 1.08, 1410), .8]]);
  const S = zoo27(t, cam, { crumble: 1, cx: 640, capOnBush: false });
  let g = S.back + bearAt(cam, 900, t, { mode: 'sit', flip: -1, smile: 1, blink: Math.sin(t * 1.7) > .97 }) + S.khai + S.ledge + S.rail + classmates(cam, t);
  g += kidAt(cam, PZ.zahra + 80, zahra, { t, move: zm4 ? 'talk' : (b4 ? 'happy' : 'idle'), mt: t, yaw: .6, expr: zm4 ? 'determined' : 'happy', amp: amp('ZAHRA MISS') }, 110);
  g += kidAt(cam, PZ.sakina, sakina, { t, move: 'idle', mt: t, yaw: .3, expr: 'happy' });
  g += kidAt(cam, PZ.baba - 40, baba, { t, move: bb2 ? 'talk' : 'idle', mt: t, yaw: -.5, expr: bb2 ? 'surprised' : 'happy', amp: amp('BABA') }, 120);
  g += kidAt(cam, PZ.baba - 180, basim, { t, move: b4 ? 'talk' : (zm4 ? 'listen' : 'idle'), mt: t, yaw: b4 ? .8 : .5, expr: b4 ? 'sad' : (zm4 ? 'sad' : 'happy'), amp: amp('BASIM') }, 100);
  { const h = proj(1, cam, PZ.baba - 180, RY - 445); g += capP(h.x, h.y, .9 * h.s, -6); }
  const dIn = eout(seg(t, LS('dh2') - 1.2, LS('dh2') - .2));
  if (dIn > 0) g += kidAt(cam, lerp(1450, PZ.dharm, dIn), dharmender, { t, move: dIn < 1 ? 'run' : 'talk', mt: t, yaw: dIn < 1 ? -Math.PI / 2 * .8 : -.5, expr: 'happy', amp: amp('DHARMENDER') }, 110);
  g += S.front;
  if (bb2) g += SH(560, hookBig('SUNEHRA', 'HERO?!', t, LS('bb2') + 1.6, LS('bb2') + 1.9, HY()));
  if (zm4) g += SH(-560, hookBig('JANGLE KE PAAR', 'KABHI NAHI!', t, LS('zm4') + .6, LS('zm4') + 1.6, HY()));
  if (b4) g += SH(560, T(540, HY(60), 84, 'SORRY MISS!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, LS('b4') + .2, LS('b4') + .5) }));
  if (dh2) g += SH(-560, hookBig('BADO KO', 'BOLO!', t, LS('dh2') + 1.0, LS('dh2') + 1.4, HY()));
  return g + flash(t, -.01, .2, .35) + capFor('after', t);
}

// ============ 7 SECRET — Qasim strolls back; Baba's phone, Mama: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Basim: "Ek sunehre superhero ne mujhe
//   bachaya!" — Baba: "Sunehra superhero? Tumhe dhoop lag gayi hai!" — Qasim: "Achha? Mujhe to suusuu aayi thi!" — Sakina's wink: RAAZ SAFE! ============
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), b3 = on('b3', t, .1, .2), bb3 = on('bb3', t, .1, .2), q6 = on('q6', t);
  const cam = camKW(t, [[0, camP(640, 1.08, 1400)], [LS('kn') - .2, camP(560, 1.22, 1450), .6], [LS('b3') - .3, camP(760, 1.2, 1450), .7], [LS('bb3') - .2, camP(820, 1.22, 1450), .6], [LS('q6') - .2, camP(560, 1.2, 1450), .5], [LE('q6') + .2, camP(560, 1.05, 1400), .8]]);
  const S = zoo27(t, cam, { crumble: 1, cx: 640, capOnBush: false });
  let g = S.back + bearAt(cam, 900, t, { mode: t > LE('q6') ? 'stand' : 'sit', flip: -1, smile: 1, wave: t > LE('q6') }) + S.khai + S.ledge + S.rail + classmates(cam, t);
  g += kidAt(cam, PZ.zahra, zahra, { t, move: 'idle', mt: t, yaw: .6, expr: 'happy' }, 110);
  const end = t > LE('q6') + .2;
  g += kidAt(cam, PZ.sakina - 60, sakina, { t, move: end ? 'thumbsUp' : (b3 ? 'scared' : 'idle'), mt: t, yaw: end ? .05 : .4, expr: end ? 'wink' : (b3 ? 'surprised' : 'smug'), amp: amp('SAKINA') });
  g += kidAt(cam, PZ.baba - 20, baba, { t, move: bb3 ? 'laugh' : 'holdPhone', mt: t, yaw: bb3 ? -.6 : -.3, expr: bb3 ? 'laugh' : 'neutral', amp: amp('BABA') }, 120);
  g += kidAt(cam, PZ.baba - 170, basim, { t, move: b3 ? 'talk' : 'idle', mt: t, yaw: b3 ? -.7 : .3, expr: b3 ? 'surprised' : 'happy', amp: amp('BASIM') }, 100);
  { const h = proj(1, cam, PZ.baba - 170, RY - 445); g += capP(h.x, h.y, .9 * h.s, -6); }
  const qIn = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(-200, PZ.qasim - 40, qIn);
  g += qAt(cam, 1, qx, RY + 10, { t, flip: 1, look: kn ? [12, -6] : (q6 ? [12, -4] : (b3 ? [12, 2] : [10, -2])), mouth: kn || q6 ? 'talk' : (b3 ? 'o' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: 20, blink: blink(t) });
  g += S.front;
  g += phoneAt(t, seg(t, 0, .3) * (1 - seg(t, LS('b3') + .2, LS('b3') + .5)), 0, { id: 's', look: a5 ? [-4, 2] : [0, 2], brow: a5 ? 1 : .3 });
  if (a5) g += SH(-560, hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY()));
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (b3) g += SH(560, hookBig('SUNEHRA', 'SUPERHERO!', t, LS('b3') + .6, LS('b3') + 1.2, HY()));
  if (bb3) g += SH(-560, T(540, HY(60), 84, 'DHOOP LAG GAYI?!', { fill: '#fff', shadow: C.red, op: seg(t, LS('bb3') + 1.4, LS('bb3') + 1.7) })) + puff(t, LS('bb3') + 1.9, .9, WIDE ? 1300 : 760, HY(560), 100, '#fff27a', 'HAHAHA!', 40, -6);
  if (q6 && t > LS('q6') + .5) g += hookBig('SUUSUU', 'BREAK!', t, LS('q6') + .5, LS('q6') + .8, HY());
  const wk = LE('q6') + .4;
  if (t > wk) g += puff(t, wk, 1.0, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'WINK!', 50, 6) + T(540, HY(80), 92, 'SHHH... RAAZ SAFE!', { fill: C.gold, shadow: '#000', op: clamp((t - wk) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN… MAMA KO PATA CHAL JAYEGA!": the gali mela at evening, a camera drone out of control dives at Mama —
//   Sakina: "Mama! Upar dekho!" (Ep 28, the Season 1 finale) ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = camKW(t, [[0, camM(700, 1.0)], [.05, camM(760, 1.14), D]]);
  const M = mela(t, cam, {});
  let g = M.back;
  g += at(1, cam, 640, 1260, ammi, { s: SAM, t, look: t > LS('sk1') + .4 ? [6, -14] : [-8, 0], mouth: t > LS('sk1') + .4 ? 'o' : undefined, brow: t > LE('sk1') - .3 ? 1 : .2, blink: blink(t), phone: 0 }, { w: 140 });
  g += at(1, cam, 900, 1260, sakina, { s: SKR, t, move: 'shout', mt: t, yaw: -.6, expr: 'shout', amp: amp('SAKINA') }, { w: 100 });
  { const k = ease(seg(t, 0, D - .3)), dp = proj(1, cam, lerp(1250, 700, k), lerp(420, 760, k)); g += drone(dp.x, dp.y, 1.7 * dp.s, t, -28 + 10 * Math.sin(t * 9)) + speed(dp.x + 200 * dp.s, dp.y, 1, .7, 4); if (t > .4) g += `<circle cx="${dp.x}" cy="${dp.y}" r="${(160 * dp.s).toFixed(1)}" fill="none" stroke="#ff3b30" stroke-width="8" opacity="${(.5 + .5 * Math.sin(t * 14)).toFixed(2)}"/>`; }
  g += M.front + vig(.35);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += `<g transform="translate(${WIDE ? 1180 : 540},${WIDE ? VY0 + 900 : 1560}) scale(${back(seg(t, 1.2, 1.5)) * (WIDE ? 1.1 : 1.15)}) rotate(-3)">${T(0, 0, 90, 'MAMA KO PATA', { fill: '#fff', shadow: C.red, sw: 11 })}${T(0, 104, 100, 'CHAL JAYEGA!', { fill: C.gold, shadow: C.red, sw: 11 })}</g>`;
  g = shake(g, t < .3 ? .6 : .12, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina + Basim ============
const NV = 3.0;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'JANGLE KE PAAR', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 100, 92, 'KABHI MAT JAO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 180, 56, 'chidiya ghar ka niyam', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 110 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + basim({ x: x + 150 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t + 1, yaw: -.2, expr: 'happy' }) + capP(x + 150 * s, y - 470 * s * SKR * .95, .85 * s, -6);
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
