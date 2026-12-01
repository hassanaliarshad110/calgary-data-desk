// ======================= EPISODE 14 — "Mama Ko Shaq!" (scenes) =======================
// Set: the 2.5D evening AANGAN (Ep 9/10/13): WC door (wall d = 1.3), blue kamra door + a new kamra window on the right, stairs on the left,
// the charpai (floor d = 1) where Dada Abu naps under his red razai, a neem branch over the wall (d = 1.18) with a madhumakhi chhatta,
// and far away (d = 2.4) the big old peepal that becomes the bees' new home.
const mamaAt = (cam, d, x, y, o) => at(d, cam, x, y, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const dadaAt = (cam, t, o = {}) => at(1, cam, CPX, CPY + 10, dadaAbu, Object.assign({ s: 1.0, t, move: 'sit', mt: 5, yaw: -.4, expr: 'sleepy' }, o), { w: 0 });
function razaiOn(cam, t, o = {}) { const p = proj(1, cam, CPX + 10, CPY - 20); return razai(p.x, p.y, .62 * p.s, t, o); }
const MX0 = 690, MY0 = 1170, MD0 = 1.12;     // Mama in front of the WC door (cold open)
const SKX = 300, SKY0 = 1215, QKX = 470;       // Sakina + Qasim near the WC (floor)
const hookS = (txt, t, a, b, y = 300, size = 96, col = '#fff') => (t > a && t < b) ? hook2(txt, t, a, y, size, col) : '';
function mamaWin(t, cam, o = {}) {   // Mama (+ Sakina) inside the kamra window — svg in wall-layer coords
  const { x, y, w, h } = KWIN;
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2d7a6" opacity=".55"/>`;
  if (o.sakina) g += sakina({ x: x + w * .8, y: y + h + 200, s: .7, t, move: o.skMove || 'scared', mt: t, yaw: -.4, expr: o.skExpr || 'scared', amp: amp('SAKINA') });
  g += ammi({ x: x + w * .38, y: y + h + 300, s: 1.0, t, phone: 0, look: o.look || [-14, 4], brow: o.brow ?? 1, amp: amp('MAMA'), blink: o.blink ?? 0, flip: -1 });
  return g;
}

// ============ 1 COLD OPEN (0 s) — evening; the aangan WC door is GLOWING GOLD and Mama has stopped dead in front of it, hand on the latch:
//   "Ye sunehri roshni kaisi?! Andar kaun hai?" — Qasim (inside): "M-main hoon Mama! Suusuu kar raha hoon!" — "To ye roshni kaisi? Darwaza kholo!" (she rattles the door);
//   Sakina, behind, clutches her head: the secret is in danger. ============
function E_cold(t) {
  const D = sdur('cold'), m2 = on('m2', t, .1, .2), q1 = on('q1', t, .05, .1), a1 = on('a1', t, .1, .2);
  const tug = t > LS('a1') + .4 ? Math.sin(t * 26) * (1 - seg(t, LE('a1') - .2, LE('a1') + .2)) : 0;
  const glow = .75 + .2 * Math.sin(t * 9) + (q1 ? .15 * amp('QASIM') : 0);
  const cam = camKW(t, [[0, camA(1.3, 760, 880, 1.42, 520, 900)], [1.6, camA(1.3, 720, 900, 1.25, 540, 930), 1.4], [LS('q1') - .1, camA(1.3, 760, 820, 1.5, 540, 860), .5], [LS('a1') - .1, camA(1.3, 640, 930, 1.18, 540, 960), .7], [LE('a1') - .6, camA(1.3, 720, 880, 1.34, 540, 920), .5]]);
  const S = aangan14(t, cam, { glow, open: 0, hive: { thread: 60, s: .6, rot: 3 * Math.sin(t * 1.3) } });
  let g = S.back;
  // Sakina in the back-left: hands on her head (she knows!)
  g += at(1, cam, SKX - 40, SKY0, sakina, { s: SKR, t, move: 'holdHead', mt: t, yaw: .5, expr: 'scared' }, { w: 100 });
  // Mama at the door (her right side to us), leaning in; tugging the latch during a1
  g += mamaAt(cam, MD0, MX0 - 150 + 10 * tug, MY0, { t, look: [14, -6], brow: 1, amp: amp('MAMA'), tilt: m2 ? 5 + 2 * Math.sin(t * 3) : 3 * tug, blink: blink(t, 3.1) });
  // the door rattles (wall layer) + light flickers in the cracks
  if (Math.abs(tug) > .1) { const p = proj(1.3, cam, WC.x + WC.w - 26, 850); g += `<path d="M${p.x - 30},${p.y - 30} l-14,-14 M${p.x + 20},${p.y - 40} l10,-18 M${p.x - 40},${p.y + 30} l-18,8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`; }
  { const p = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 200); g += `<g opacity="${(.5 + .5 * Math.sin(t * 7)).toFixed(2)}">${[0, 1, 2, 3, 4, 5].map(k => { const a = k / 6 * Math.PI * 2 + t; return `<path d="M${p.x + Math.cos(a) * 170 * p.s},${p.y + Math.sin(a) * 260 * p.s} l${Math.cos(a) * 40},${Math.sin(a) * 40}" stroke="#ffe27a" stroke-width="6" stroke-linecap="round"/>`; }).join('')}</g>`; }
  { const a = proj(1.3, cam, WC.x - 8, WC.top - 8), b = proj(1.3, cam, WC.x + WC.w + 8, WC.base); g += `<rect x="${a.x}" y="${a.y}" width="${b.x - a.x}" height="${b.y - a.y}" fill="none" stroke="#ffd34a" stroke-width="${18 + 8 * Math.sin(t * 9)}" opacity=".75" filter="url(#glow)"/>` + lightPool((a.x + b.x) / 2, (a.y + b.y) / 2, (b.x - a.x) * .9, (b.y - a.y) * .7, .45 * glow); }
  g += S.front;
  if (q1) { const p = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 120); g += `<g transform="translate(${clamp(p.x, 200, 880)},${clamp(p.y - 80, 300, 900)}) scale(${back(seg(t, LS('q1'), LS('q1') + .25))})">${burst(0, 0, 120, '#fff', '?!', 80, 6, 1)}</g>`; }
  g += hookFrame0('MAMA KO', 'SHAQ!', t, 2.4);
  if (t > 2.4 && t < LE('q1') + .3) g += hook2('RAAZ KHATRE MEIN!', t, 2.5, 300, 96, '#fff');
  if (a1) g += hookBig('DARWAZA', 'KHOLO!', t, LS('a1') + .4, LS('a1') + .7, 270);
  g += shaqMeter(.35 + .15 * seg(t, LS('a1'), LE('a1')), seg(t, .6, 1.0), t);
  g = shake(g, t < .25 ? .9 * (1 - t / .25) : (Math.abs(tug) > .1 ? .35 : .06), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — Sakina skids in: "Mama! Wo… wo meri nayi chamakne wali torch hai!"; the latch clicks, the glow is gone, Qasim strolls out: "Kuch nahi Mama!";
//   Mama narrows her eyes: "Hmm… kuch to gadbad hai!" (SHAQ METER 60%). WHOOSH to the charpai: Dharmender is poking the madhumakhi chhatta with a long bamboo:
//   "Aaj to taaza shahad milega!" — Dada Abu wakes under his razai: "Dharmender! Chhatte ko mat chhedo!" — KRAAK, the chhatta tears, BZZZZ!
//   — "Bhaago sab! Madhumakhiyaan aa gayin!" (he runs off, half the swarm after him) — the rest swarm Dada Abu: "Arre! Main razai mein phans gaya!" ============
const POKE = () => LE('da1') + .15, ERUPT = () => LE('da1') + .45;
function hiveState(t) {   // the chhatta during why/gag/power (before the rescue): wobble, then torn, hanging by a thread
  const pk = POKE(), tear = seg(t, pk, pk + .3);
  return { thread: lerp(60, 150, tear), s: .6, rot: tear * 28 + (t > LS('h1') - .2 && t < pk ? 6 * Math.sin(t * 14) : 2 * Math.sin(t * 1.3)) + (t > pk ? 5 * Math.sin(t * 5) : 0), broken: tear };
}
function swarmDada(cam, t, n = 34, R = 150, seed = 4) {   // the swarm buzzing round Dada Abu's head
  const p = proj(1, cam, CPX - 10, CPY - 330);
  return swarm(tt => ({ x: p.x + 40 * Math.sin(tt * 1.3), y: p.y + 30 * Math.sin(tt * 1.7), s: p.s }), t, { n, R: R * p.s, s: 1.1, seed });
}
function E_why(t) {
  const D = sdur('why'), k1 = on('k1', t, .1, .2), kn = on('kn', t), a2 = on('a2', t, .1, .3), h1 = on('h1', t, .1, .2), da1 = on('da1', t, .1, .2), h2 = on('h2', t, .1, .3), da2 = on('da2', t, .1, .3);
  const pk = POKE(), er = ERUPT(), WH = LE('a2') + .2;
  const cam = camKW(t, [[0, camA(1.15, 560, 960, 1.12, 540, 960)], [LS('kn') - .4, camA(1.15, 600, 980, 1.2, 540, 960), .6], [LS('a2') - .1, camA(1.12, 620, 880, 1.55, 540, 900), .5],
    [WH, camA(1, 1040, 920, 1.12, 540, 980), .45], [LS('da1') - .2, camA(1, 1150, 930, 1.05, 540, 980), .6], [er + .2, camA(1, 1100, 860, .95, 540, 960), .6], [LE('h2') - .2, camA(1, 1250, 960, 1.18, 540, 990), .8]]);
  const hv = hiveState(t);
  const S = aangan14(t, cam, { hive: hv });
  let g = S.back;
  // --- left group: Sakina, Mama, Qasim at the WC
  const skIn = eout(seg(t, 0, .7)), skx = lerp(SKX - 300, SKX + 60, skIn);
  const dOpen = seg(t, LS('kn') - .9, LS('kn') - .6) * (1 - seg(t, LS('kn') + .3, LS('kn') + .6));
  const qOut = ease(seg(t, LS('kn') - .7, LS('kn') + .1));
  g += mamaAt(cam, MD0, MX0 - 150, MY0, { t, look: a2 ? [-6, -2] : (kn ? [10, 6] : [-12, 0]), brow: a2 ? 1 : .6, amp: amp('MAMA'), tilt: a2 ? -4 : 0, blink: a2 ? 0 : blink(t, 3) });
  g += at(1, cam, skx, SKY0, sakina, { s: SKR, t, move: skIn < 1 ? 'run' : (k1 ? 'talk' : 'idle'), mt: t, yaw: skIn < 1 ? Math.PI / 2 * .8 : .4, expr: k1 ? 'happy' : 'smug', amp: amp('SAKINA') }, { w: 100 });
  if (k1) { const p = proj(1, cam, skx + 70, SKY0 - 300); g += torchGlow(p.x, p.y, .7 * p.s, t, 0); }
  if (qOut > 0) { const qd = lerp(1.3, 1.1, qOut), qx = lerp(WC.x + WC.w / 2, MX0 + 40, qOut), qy = lerp(WC.base + 4, MY0 + 30, qOut); g += at(qd, cam, qx, qy, susu, { s: SQ, t, look: kn ? [-12, -4] : [-10, 0], mouth: kn ? 'talk' : 'smirk', amp: amp('QASIM'), wink: t > LE('kn') - .2 && t < LE('kn') + .4 ? 1 : 0, legL: qOut < 1 ? walkK(t, 24) : 0, legR: qOut < 1 ? -walkK(t, 24) : 0, armL: 20, armR: kn ? 120 : 20, blink: blink(t) }, { w: 110 }); }
  // --- right: Dharmender poking the hive with the bamboo; Dada Abu napping under the razai on the charpai
  const run = seg(t, LS('h2') - .1, LE('h2') + .2), dhx = lerp(DHX, DHX + 1300, ease(run));
  const jab = t > LS('h1') - .3 && t < pk + .1 ? Math.max(0, Math.sin(t * 9)) : 0;
  if (t < LS('h2') + .2) { const hb = proj(HIVE.d, cam, HIVE.x + 4 + Math.sin(hv.rot * Math.PI / 180) * -150, HIVE.y + (hv.thread + 240) * .6), hd = proj(1, cam, DHX + 40, DHY - 250); const tip = { x: lerp(hd.x, hb.x, .96 + .04 * jab), y: lerp(hd.y, hb.y, .96 + .04 * jab) + 26 * (1 - jab) };
    g += `<path d="M${hd.x - (tip.x - hd.x) * .25},${hd.y - (tip.y - hd.y) * .25 + 60} L${tip.x},${tip.y}" stroke="#c9a24a" stroke-width="${16 * hd.s}" stroke-linecap="round"/><path d="M${hd.x - (tip.x - hd.x) * .25},${hd.y - (tip.y - hd.y) * .25 + 60} L${tip.x},${tip.y}" stroke="${C.ink}" stroke-width="${3}" fill="none" opacity=".5"/>`; }
  else { const p = proj(1, cam, DHX + 30, DHY + 10); g += `<path d="M${p.x - 260 * p.s},${p.y} L${p.x + 380 * p.s},${p.y - 30 * p.s}" stroke="#c9a24a" stroke-width="${16 * p.s}" stroke-linecap="round"/>`; }
  g += at(1, cam, dhx, DHY, dharmK, { s: 1.0, t, move: run > 0 ? 'run' : (h1 ? 'talk' : (t > pk && t < LS('h2') ? 'scared' : 'idle')), mt: t, yaw: run > 0 ? Math.PI / 2 * .85 : .6, expr: run > 0 || t > pk ? 'scared' : 'happy', amp: amp('DHARMENDER'), speed: 1.2 }, { w: 100 });
  const awake = t > LS('da1') - .3;
  g += dadaAt(cam, t, { move: da2 || t > er ? 'scared' : (da1 ? 'shout' : 'sit'), mt: da1 || t > er ? t : 5, expr: t > er ? 'scared' : (awake ? 'angry' : 'sleepy'), amp: amp('DADA ABU') });
  g += razaiOn(cam, t, { wob: t > er ? 1 : 0, up: t > LS('da2') - .4 ? .5 + .2 * Math.sin(t * 7) : 0 });
  if (!awake) { const p = proj(1, cam, CPX + 90, CPY - 420); g += T(p.x + 10 * Math.sin(t * 2), p.y - 20 * ((t * .7) % 1), 50, 'z z z', { fill: '#fff', sw: 6 }); }
  // Mano under the charpai after the eruption
  if (t > er) { const p = proj(1, cam, CPX + 120, CPY + 120); g += cat({ x: p.x, y: p.y, s: .45 * p.s, pose: 'sit', flip: -1, t, wide: 1 }); }
  // bees: a few peek out while he pokes; the eruption; one cloud chases Dharmender, the other circles Dada Abu
  const hs0 = proj(HIVE.d, cam, HIVE.x + Math.sin(hv.rot * Math.PI / 180) * -180, HIVE.y + (hv.thread + 214) * .6);
  if (t < er) { const nb = t > LS('h1') ? 4 : 2; g += swarm(() => ({ x: hs0.x, y: hs0.y + 30, s: hs0.s }), t, { n: nb, R: 70, s: .7, seed: 9 }); }
  else {
    const k = seg(t, er, er + 1.2);
    const cA = tt => { const kk = seg(tt, er, er + 1.2), dp = proj(1, cam, CPX - 10, CPY - 330); return { x: lerp(hs0.x, dp.x, ease(kk)) + 40 * Math.sin(tt * 1.3), y: lerp(hs0.y, dp.y, ease(kk)) + 30 * Math.sin(tt * 1.7), s: dp.s }; };
    g += swarm(cA, t, { n: Math.round(10 + 26 * k), R: (90 + 70 * k) * proj(1, cam, 0, 0).s, s: .85, seed: 4 });
    if (t > LS('h2') - .2) { const cB = tt => { const pp = proj(1, cam, lerp(DHX, DHX + 1300, ease(seg(tt, LS('h2') - .1, LE('h2') + .2))) - 40, DHY - 420); return { x: pp.x, y: pp.y + 20 * Math.sin(tt * 6), s: pp.s }; }; g += swarm(cB, t, { n: 16, R: 90, s: .8, seed: 13, lag: .5 }); }
  }
  g += S.front;
  // FX + text
  if (k1) g += hookBig('TORCH', 'HAI... TORCH!', t, LS('k1') + 1.0, LS('k1') + 1.3, 270);
  if (kn) g += shhh(880, 560, back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (a2) g += hookBig('KUCH TO', 'GADBAD HAI!', t, LS('a2') + .4, LS('a2') + .7, 270);
  g += shaqMeter(.5 + .1 * seg(t, LS('a2') + .3, LE('a2')), (1 - seg(t, WH, WH + .3)) * seg(t, 0, .2) + seg(t, 0, .2) * 0, t);
  if (t > WH - .1 && t < WH + .35) g += `<rect width="1080" height="1920" fill="#fff" opacity="${(.5 * Math.sin(seg(t, WH - .1, WH + .35) * Math.PI)).toFixed(2)}"/>`;
  if (h1) g += hookBig('SHAHAD', 'CHAHIYE!', t, LS('h1') + .3, LS('h1') + .6, 270);
  if (da1) { const p = hiveScreen(cam, 0, 200); g += marker(clamp(p.x, 200, 900), p.y, 120 * p.s, t, C.red, 'CHHATTA!'); }
  if (t > pk - .02 && t < pk + 1.0) { const p = hiveScreen(cam, -60, 160); g += `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y - 120, 300, 1000)}) scale(${back(seg(t, pk, pk + .2))})">${burst(0, 0, 150, '#fff', 'KRAAAK!', 60, -6, 1 - seg(t, pk + .7, pk + 1.0))}</g>`; }
  if (t > er && t < LS('h2') + .4) g += `<g transform="translate(540,${WIDE ? 380 : 330}) scale(${back(seg(t, er, er + .25)) * 1.2})">${zzzBuzz(0, 0, t, 1)}</g>`;
  if (h2) g += hookBig('BHAAGO!', '', t, LS('h2') + .2, 99, 300);
  if (da2) { const p = proj(1, cam, CPX, CPY - 520); g += marker(clamp(p.x, 200, 880), p.y + 120, 150 * p.s, t, C.red, 'DADA ABU PHANS GAYE!'); }
  g = shake(g, Math.abs(t - pk) < .3 ? .8 : (t > er && t < er + .6 ? .5 : 0), t);
  return g + capFor('why', t);
}

// ============ 3 GAG — "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (8 BAAR) → Mama plants herself at the WC door: "Is baar main darwaze par khadi rahungi!"
//   (SHAQ 80%) → Sakina's crying act: "Mamaaa… madhumakhi… mujhe andar le chalooo…" → "Achha achha, rona band! Chalo andar!" — Mama hurries her into the kamra
//   (the right thing to do with bees about) → Sakina's wink over her shoulder: "Jaa jaldi!" → Qasim zips into the WC ============
function E_gag(t) {
  const D = sdur('gag'), k2s = LS('k2'), a4s = LS('a4');
  const qs = on('qs', t), pf = on('pf', t), a3 = on('a3', t, .1, .2), k2 = on('k2', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const cryK = seg(t, k2s - .1, k2s + .4) * (1 - seg(t, a4s + .4, a4s + .8)), grin = t > a4s + .5;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .9);
  let cam = camA(1.1, 520, 990, 1.16, 540, 990);
  cam = lerpCam(cam, camA(1.1, 640, 960, 1.35, 540, 960), ease(seg(t, LS('a3') - .2, LS('a3') + .4)) * (1 - ease(seg(t, k2s - .3, k2s + .3))));
  cam = lerpCam(cam, camA(1, 340, 990, 1.45, 540, 980), ease(seg(t, k2s - .3, k2s + .4)) * (1 - ease(seg(t, a4s + .3, a4s + 1.2))));
  cam = lerpCam(cam, camA(1.1, 560, 980, 1.02, 540, 990), ease(seg(t, a4s + .3, a4s + 1.3)));
  const S = aangan14(t, cam, { hive: { thread: 150, s: .6, rot: 28 + 5 * Math.sin(t * 5), broken: 1 } });
  let g = S.back;
  // Dada Abu in the background under the bees (danger stays on screen)
  g += dadaAt(cam, t, { move: 'scared', mt: t, expr: 'scared', amp: amp('DADA ABU') }) + razaiOn(cam, t, { wob: 1, up: .55 + .2 * Math.sin(t * 7) }) + swarmDada(cam, t, 26, 150);
  // Mama: in front of the WC door (a3), then hurries Sakina to the blue kamra door (x 1295, wall layer)
  const mGo = seg(t, a4s + .6, LE('jj') + .2), mz = ease(mGo);
  const mx = mGo > 0 ? lerp(MX0 - 60, -420, mz) : lerp(MX0 - 170, MX0 - 60, ease(seg(t, LS('a3') - .2, LS('a3') + .3))), md = MD0, my = MY0;
  if (mGo < .97) g += `<g opacity="${(1 - seg(mGo, .85, .97)).toFixed(2)}">` + mamaAt(cam, md, mx, my, { t, look: mGo > 0 ? [-14, -2] : (pf || a3 ? [-12, 2] : (cryK > .2 || a4 ? [-14, 4] : [-10, -6])), brow: pf || a3 ? 1 : (cryK > .2 ? .8 : .5), amp: amp('MAMA'), tilt: pf ? 6 : (mGo > 0 && mGo < 1 ? 4 * Math.sin(t * 12) : 0), blink: blink(t, 2.7), flip: mGo > 0 ? -1 : 1 }) + '</g>';
  // Sakina: crying act, then goes with Mama, winking back over her shoulder
  const skx = mGo > 0 ? lerp(SKX - 60, -560, mz) : SKX - 60, skd = 1, sky = SKY0;
  if (mGo < .97) {
    g += `<g opacity="${(1 - seg(mGo, .85, .97)).toFixed(2)}">` + at(skd, cam, skx, sky, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (mGo > 0 ? 'walk' : (jj ? 'thumbsUp' : 'idle')), mt: t, yaw: mGo > 0 ? (jj ? .4 : -Math.PI / 2 * .8) : .5, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 }) + '</g>';
    if (cryK > 0) { const f = proj(1, cam, skx + 6, SKY0 - 395 * SKR * 1.18); g += fountain(f.x, f.y, f.s * .9, t, cryK, proj(1, cam, skx, SKY0 + 20).y) + puddle(f.x, proj(1, cam, skx, SKY0 + 30).y, f.s, clamp(cryK * 1.3)); }
  }
  // Qasim (wobbling legs) → zips into the WC when Mama has gone
  const dd = Math.sin(t * 16);
  let qd = 1.08, qx = 800, qy = MY0 + 40;
  if (zip > 0) { const z = eout(zip); qd = lerp(1.08, 1.3, z); qx = lerp(800, WC.x + WC.w / 2, z); qy = lerp(MY0 + 40, WC.base + 4, z); }
  if (zip < .95) g += `<g opacity="${(1 - seg(zip, .8, .95)).toFixed(2)}">` + at(qd, cam, qx, qy, susu, { s: SQ, t, flip: zip > 0 ? 1 : -1, look: qs ? [10, -6] : [-12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }, { w: 110 }) + '</g>';
  if (zip > 0 && zip < .9) { const p = proj(qd, cam, qx, qy); g += speed(p.x - 40, p.y - 150 * p.s, 1, .8, 5); }
  g += S.front;
  g += tally(8, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a3) g += hookBig('MAMA', 'PEHRE PAR!', t, LS('a3') + .3, LS('a3') + .6, 270);
  g += shaqMeter(.6 + .2 * seg(t, LS('a3'), LE('a3')), seg(t, LS('a3') - .2, LS('a3') + .2) * (1 - seg(t, k2s, k2s + .3)), t);
  if (k2) g += `<g transform="translate(540,300) scale(${back(seg(t, k2s, k2s + .3))})">${burst(0, 0, 230, '#7fd0ff', 'BUAAAA!', 92, 6, 1)}</g>` + T(540, 520, 60, 'CRYING GIRL ON!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k2s - .4) * 4) });
  if (cryK > .2 && !grin) g += violin(150, 420, t, cryK);
  if (a4) g += hookBig('MAMA', 'PIGHAL GAYI!', t, a4s + .3, a4s + .6, 280);
  if (grin && t < LS('jj')) { const p = proj(skd, cam, skx + 60, sky - 420); g += burst(p.x, p.y, 70, '#fff', 'TING!', 34, 8, 1); }
  if (zip > .85) { const p = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 200); g += burst(p.x, p.y, 100, '#fff', 'DHAP!', 44, 6, 1 - seg(t, LE('jj') + 1.0, D)); }
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door glows gold (Sakina peeks out of the kamra window, winking), FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 330, y: -40, z: lerp(.95, 1.32, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = aangan14(t, cam, { open, glow, win: .25, winInner: (() => { const { x, y, w, h } = KWIN; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2d7a6" opacity=".5"/>` + sakina({ x: x + w * .5, y: y + h + 300, s: .72, t, move: open > 0 ? 'thumbsUp' : 'idle', mt: t - q + .4, yaw: -.3, expr: 'wink' }); })(), hive: { thread: 150, s: .6, rot: 28 + 5 * Math.sin(t * 5), broken: 1 } });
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
  const p = ease(seg(t, .7, nE));
  if (t > .6 && open < 1) g += `<g opacity="${seg(t, .6, .8) * (1 - open)}"><rect x="140" y="${WIDE ? 230 : 150}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, (WIDE ? 230 : 150) + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${(WIDE ? 230 : 150) + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${(WIDE ? 230 : 150) + 89}" width="${692 * p}" height="36" rx="18" fill="${p > .99 ? '#ff3b30' : C.gold}"/>${T(540, (WIDE ? 230 : 150) + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, (WIDE ? 230 : 150) + 107, .7)}</g>`;
  if (t > 1.4 && open === 0) { const ic = camA(1, CPX, CPY - 260, 1.1, 830, 1000); const sub = aangan14(t, ic, { hive: { thread: 150, s: .6, rot: 28, broken: 1 } }); g += inset(830, 1000, 170 * back(seg(t, 1.4, 1.7)), sub.back + dadaAt(ic, t, { move: 'scared', mt: t, expr: 'scared' }) + razaiOn(ic, t, { wob: 1, up: .6 }) + swarmDada(ic, t, 22, 140), 'insPw') + T(830, 1225, 44, 'DADA ABU KHATRE MEIN!', { fill: '#fff', shadow: C.red, op: seg(t, 1.5, 1.8) }); }
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${WIDE ? 380 : 330}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE — Susuman streaks to the charpai; the last thread SNAPS and the chhatta drops on Dada Abu's head — "Pakad liya!";
//   "Madhumakhiyon, idhar aao! Rani yahan hai!" — the swarm lifts off Dada Abu and follows the hive (the queen is inside). Officer Gill hurries in, PEEEP:
//   "Sab log andar jao! Khidkiyan band karo!" and helps Dada Abu to the kamra. IT GETS WORSE: Mama flings the kamra window open — "Wo sunehri roshni… phir se!" —
//   half the swarm streams at her face; Sakina: "Mama! Khidki band karo!" — Susuman zips past and slams the shutters (BHADAAK!) — the bees bonk off;
//   Mama (through the slats): "Ye… laal kapda?!" (SHAQ 99%). He whirls the swarm into one cloud, flies over the wall to the old peepal:
//   "Ye lo, tumhara naya ghar! Sab se door, sab se upar!" — the bees make a heart; he zips back down. ============
const RZ = { arrive: 1.5, snap: 1.8, catch: 2.9, lift: 6.8, gillIn: 7.6, whistle: 8.8, dadaGo: 12.6, winOpen: 13.6, split: 15.0, dash: 18.8, slam: 19.9, gather: 22.4, fly0: 23.4, place: 26.0, heart: 27.2, back0: 30.0 };
const HOV = { x: 640, y: 640 };   // where he hovers (screen) with the hive in the aangan part
function susRescuePos(t, cam) {   // Susuman's screen pos/scale/flip/arms for the aangan part (t < fly0)
  const pS = proj(1, cam, CPX - 40, CPY - 560), win = proj(1.3, cam, KWIN.x + KWIN.w / 2, KWIN.y + KWIN.h / 2);
  if (t < RZ.arrive) { const k = eout(seg(t, 0, RZ.arrive)); return { x: lerp(-100, pS.x, k), y: lerp(380, pS.y, k), s: lerp(.4, .5, k), flip: 1, rot: lerp(-30, 0, k), arms: [150, 150] }; }
  if (t < RZ.catch + .2) { const k = ease(seg(t, RZ.snap, RZ.catch)), c = proj(1, cam, CPX - 20, CPY - 470); return { x: lerp(pS.x, c.x - 40, k), y: lerp(pS.y, c.y, k) + 6 * Math.sin(t * 5), s: .5, flip: 1, rot: 0, arms: [170, 170] }; }
  const c = proj(1, cam, CPX - 20, CPY - 470);
  const hx = lerp(c.x - 40, HOV.x, ease(seg(t, RZ.lift - 1.2, RZ.lift + 1))), hy = lerp(c.y, HOV.y, ease(seg(t, RZ.lift - 1.2, RZ.lift + 1))) + 14 * Math.sin(t * 3);
  if (t < RZ.dash) return { x: hx + 10 * Math.sin(t * 2), y: hy, s: .5, flip: t > RZ.split ? 1 : -1, rot: 0, arms: [40, 175] };
  if (t < RZ.slam + .4) { const k = ease(seg(t, RZ.dash, RZ.slam)); return { x: lerp(hx, win.x - 40, k), y: lerp(hy, win.y + 40, k), s: .5, flip: 1, rot: 20 * Math.sin(k * Math.PI), arms: [175, 175] }; }
  if (t < RZ.fly0) { const k = ease(seg(t, RZ.slam + .5, RZ.gather + .6)); return { x: lerp(win.x - 40, HOV.x + 60, k), y: lerp(win.y + 40, HOV.y - 80, k) + 10 * Math.sin(t * 3), s: .5, flip: -1, rot: 0, arms: [40, 175] }; }
  return { x: HOV.x, y: HOV.y, s: .5, flip: -1, rot: 0, arms: [40, 175] };
}
function E_rescue(t) {
  const D = sdur('rescue'), sky = t > RZ.fly0;
  const SLOW = t > RZ.snap && t < RZ.catch;
  // camera: aangan wide → push to Dada Abu → wide with the window → whip to the window → tilt up into the sky to the far peepal → back down
  let cam = camKW(t, [[0, camA(1, 900, 900, 1.0, 540, 960)], [RZ.snap - .2, camA(1, CPX - 60, CPY - 320, 1.28, 540, 900), .5], [RZ.catch + .6, camA(1, 1000, 880, 1.02, 540, 960), 1.0],
    [RZ.gillIn, camA(1, 1150, 900, .95, 540, 960), 1.0], [RZ.winOpen - .5, camA(1.3, 330, 790, 1.8, 540, 820), .9], [RZ.split + .4, camA(1.3, 480, 820, 1.08, 540, 900), .8],
    [RZ.dash - .1, camA(1.3, 330, 790, 1.4, 540, 900), .5], [RZ.slam + 1.0, camA(1.3, 320, 780, 1.7, 540, 820), .5], [RZ.gather - .3, camA(1.1, 760, 820, .95, 540, 920), .8],
    [RZ.fly0, camA(2.4, TREE.x - 200, 300, .9, 540, 900), 2.2], [RZ.back0 + .6, camA(1.3, 760, 820, 1.0, 540, 940), 1.6]]);
  const S = aangan14(t, cam, { win: t < RZ.winOpen ? 0 : (t < RZ.slam - .15 ? ease(seg(t, RZ.winOpen, RZ.winOpen + .4)) : 1 - ease(seg(t, RZ.slam - .15, RZ.slam))),
    winInner: mamaWin(t, cam, { sakina: 1, look: [-14, 4], brow: 1, skMove: on('k3', t, .1, .3) ? 'point' : 'scared', skExpr: 'scared' }), glowGap: t > RZ.slam && t < RZ.gather ? .8 : 0, hive: t < RZ.snap ? { thread: 150, s: .6, rot: 28 + 8 * Math.sin(t * 9), broken: 1 } : null });
  let g = S.back;
  // Dada Abu: under the razai + bees until the lift, then Gill helps him to the kamra door
  const dGo = seg(t, RZ.dadaGo, RZ.dadaGo + 2.6), dz = ease(dGo);
  if (dGo <= 0) { g += dadaAt(cam, t, { move: t < RZ.lift ? 'scared' : 'sit', mt: t < RZ.lift ? t : 5, expr: t < RZ.catch ? 'scared' : (t < RZ.lift ? 'surprised' : 'happy'), amp: amp('DADA ABU') }); g += razaiOn(cam, t, { wob: t < RZ.lift ? 1 : 0, up: t < RZ.catch ? .6 + .2 * Math.sin(t * 7) : lerp(.6, 0, seg(t, RZ.catch, RZ.lift)) }); }
  else if (dGo < .97) g += `<g opacity="${(1 - seg(dGo, .85, .97)).toFixed(2)}">` + at(lerp(1, 1.3, dz), cam, lerp(CPX - 60, BDOOR + 40, dz), lerp(CPY + 110, 1082, dz), dadaAbu, { s: 1.0, t, move: 'walk', mt: t, yaw: -Math.PI / 2 * .7, expr: 'happy' }, { w: 100 }) + '</g>';
  // Officer Gill: walks in from the right, whistle, then walks Dada Abu to the door
  if (t > RZ.gillIn - .2) { const gin = ease(seg(t, RZ.gillIn - .2, RZ.whistle)), gx = dGo > 0 ? lerp(CPX + 120, BDOOR + 200, dz) : lerp(2000, CPX + 220, gin), gd = dGo > 0 ? lerp(1, 1.3, dz) : 1, gy = dGo > 0 ? lerp(CPY + 120, 1082, dz) : CPY + 130;
    if (dGo < .97) g += `<g opacity="${(1 - seg(dGo, .85, .97)).toFixed(2)}">` + at(gd, cam, gx, gy, officer, { s: 1.0, t, move: gin < 1 || (dGo > 0 && dGo < 1) ? 'walk' : (on('g1', t) ? 'talk' : 'point'), mt: t, yaw: -Math.PI / 2 * .75, expr: on('g1', t) ? 'shout' : 'determined', amp: amp('OFFICER GILL') }, { w: 110 }) + '</g>';
    if (t > RZ.whistle && t < RZ.whistle + .8) { const p = proj(1, cam, gx - 40, gy - 420); g += burst(p.x, p.y, 70, '#fff', 'PEEEP!', 34, 8, 1 - seg(t, RZ.whistle + .6, RZ.whistle + .8)); } }
  // Susuman + the hive
  const P = sky ? null : susRescuePos(t, cam);
  // the falling hive (snap .. catch): from the branch down to Dada Abu's head (slow-mo)
  const hb0 = hiveScreen(cam, -70, 120), hHead = proj(1, cam, CPX - 10, CPY - 470);
  let hiveXY = null;
  if (t >= RZ.snap && t < RZ.catch) { const k = seg(t, RZ.snap, RZ.catch), kk = k * k; hiveXY = { x: lerp(hb0.x, hHead.x, k), y: lerp(hb0.y, hHead.y, kk), r: 30 + 140 * k, s: .8 * hb0.s * .85 }; }
  // swarm centres
  const dadaC = tt => { const p = proj(1, cam, CPX - 10, CPY - 330); return { x: p.x + 40 * Math.sin(tt * 1.3), y: p.y + 30 * Math.sin(tt * 1.7), s: p.s }; };
  const susC = tt => { if (tt < RZ.fly0) { const q = susRescuePos(tt, cam); return { x: q.x + 60, y: q.y - 60, s: 1 }; } return { x: 540, y: 600, s: 1 }; };
  const winC = proj(1.3, cam, KWIN.x + KWIN.w / 2, KWIN.y + KWIN.h * .4);
  if (!sky) {
    // main swarm: Dada Abu → follows the hive after q2
    const fk = seg(t, LS('q2') + .5, RZ.lift);
    const mainC = tt => { const a = dadaC(tt), b = susC(tt), kk = ease(seg(tt, LS('q2') + .5, RZ.lift)); return { x: lerp(a.x, b.x, kk), y: lerp(a.y, b.y, kk), s: lerp(a.s, 1, kk) }; };
    const nMain = t > RZ.split && t < RZ.gather ? 20 : 34;
    g += swarm(mainC, t, { n: nMain, R: lerp(150, 170, fk), s: .85, seed: 4 });
    // the split: half the swarm streams at Mama's window, bounces off the shutters, then rejoins at the gather
    if (t > RZ.split && t < RZ.gather + .8) {
      const sC = tt => { const k1 = ease(seg(tt, RZ.split, RZ.slam - .1)), a = susC(tt), bnc = seg(tt, RZ.slam, RZ.slam + .6), back2 = ease(seg(tt, RZ.gather - .6, RZ.gather + .6));
        const x = lerp(a.x, winC.x + 60 * Math.sin(tt * 2), k1) - 160 * Math.sin(bnc * Math.PI) * (bnc > 0 ? 1 : 0), y = lerp(a.y, winC.y, k1) - 90 * Math.sin(bnc * Math.PI);
        return { x: lerp(x, a.x, back2), y: lerp(y, a.y, back2), s: 1 }; };
      g += swarm(sC, t, { n: 16, R: 120, s: .85, seed: 21, lag: .25 });
    }
  }
  if (hiveXY) g += chhatta(hiveXY.x, hiveXY.y, hiveXY.s, hiveXY.r, { thread: 0, broken: 1 });
  if (!sky) {
    g += susuFly(P.x, P.y, P.s, t, { flip: P.flip, rot: P.rot, armL: P.arms[0], armR: P.arms[1], mouth: on('q2', t) || on('q4', t) ? 'talk' : (t > RZ.split && t < RZ.slam ? 'shout' : 'grin'), amp: amp('QASIM') });
    if (t >= RZ.catch) { const hh = susHand(P.x, P.y, P.s, P.arms[1], 1, P.flip); g += chhatta(hh[0] - 10, hh[1] - 50, .5 * P.s / .5 * .7, 0, { thread: 20, broken: 1 }); if (t > RZ.lift - 1) g += `<circle cx="${hh[0] - 10}" cy="${hh[1] + 90}" r="${150 + 10 * Math.sin(t * 6)}" fill="${C.gold}" opacity=".16"/>`; }
    if (t < RZ.arrive) g += `<path d="M${P.x - 300},${P.y + 80} L${P.x},${P.y}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - seg(t, RZ.arrive - .5, RZ.arrive))).toFixed(2)}"/>`;
    if (t > RZ.dash && t < RZ.slam) g += speed(P.x - 120, P.y, -1, .9, 6);
  }
  // ---- SKY0 part: Susuman flies the hive + the whole swarm up to the old peepal and sets it on a high branch
  if (sky) {
    const tr = proj(TREE.d, cam, TREE.x - 120, TREE.y + 40), k = ease(seg(t, RZ.fly0, RZ.place)), off = ease(seg(t, RZ.back0, D));
    const sx = lerp(HOV.x, tr.x - 140, k) + 8 * Math.sin(t * 3) - off * 900, sy = lerp(1100, tr.y + 80, k) + 10 * Math.sin(t * 4) + off * 1300 * off;
    const placed = t > RZ.place;
    const hivePos = placed ? { x: tr.x, y: tr.y - 10 } : null;
    const cen = tt => { if (tt < RZ.place + .3) { const kk = ease(seg(tt, RZ.fly0, RZ.place)); return { x: lerp(HOV.x, tr.x - 140, kk) + 60, y: lerp(1100, tr.y + 80, kk) - 60, s: 1 }; } const hk = seg(tt, RZ.heart - .4, RZ.heart + .6); return { x: tr.x, y: tr.y + 120 - 40 * hk, s: 1 }; };
    if (placed) g += chhatta(hivePos.x, hivePos.y, .5, 0, { thread: 20 });
    // the heart: bees settle on a heart outline round the hive
    const hk = seg(t, RZ.heart, RZ.heart + .8);
    if (hk > 0) { let hb = ''; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); const c = cen(t); const bx = lerp(c.x + 120 * Math.cos(a * 3 + t * 4), tr.x + hx * 13, ease(hk)), by = lerp(c.y + 80 * Math.sin(a * 2 + t * 5), tr.y + 60 + hy * 13, ease(hk)); hb += bee(bx + 3 * Math.sin(t * 20 + i), by + 3 * Math.cos(t * 23 + i), .7, t, i, 8 * Math.sin(t * 8 + i)); } g += hb; }
    else g += swarm(cen, t, { n: 34, R: 170, s: .85, seed: 4 });
    g += susuFly(sx, sy, .5, t, { flip: 1, rot: off > 0 ? 25 : -10, armL: placed ? 150 : 40, armR: placed ? 150 : 175, mouth: on('q3', t) ? 'talk' : 'grin', amp: amp('QASIM'), wink: t > RZ.back0 - .6 && t < RZ.back0 ? 1 : 0 });
    if (!placed) { const hh = susHand(sx, sy, .5, 175, 1, 1); g += chhatta(hh[0] - 10, hh[1] - 50, .35, 0, { thread: 20, broken: 1 }); }
    if (off > 0) g += `<path d="M${sx},${sy} L${sx + 300},${sy - 420}" stroke="${C.gold}" stroke-width="26" stroke-linecap="round" opacity="${(.5 * (1 - off)).toFixed(2)}"/>`;
  }
  g += S.front;
  // ---- FX + text
  if (t > RZ.snap - .05 && t < RZ.snap + .8) { const p = hiveScreen(cam, -40, 40); g += `<g transform="translate(${clamp(p.x, 220, 860)},${clamp(p.y, 300, 1000)}) scale(${back(seg(t, RZ.snap, RZ.snap + .2))})">${burst(0, 0, 100, '#fff', 'TAK!', 52, 8, 1 - seg(t, RZ.snap + .5, RZ.snap + .8))}</g>`; }
  if (SLOW) { const k = seg(t, RZ.snap, RZ.snap + .2) * (1 - seg(t, RZ.catch - .1, RZ.catch + .1)); g += `<rect width="1080" height="1920" fill="#0a2a4a" opacity="${(.2 * k).toFixed(2)}"/>` + vig(.8 * k) + T(540, WIDE ? 470 : 560, 74, 'SLOW-MO...', { fill: '#bfe8ff', shadow: '#000', op: k }); }
  if (on('q4', t, .1, .5)) g += `<g transform="translate(830,${WIDE ? 380 : 300}) scale(${back(seg(t, LS('q4'), LS('q4') + .25))})">${burst(0, 0, 140, C.gold, 'PAKAD LIYA!', 48, 5, 1)}</g>`;
  if (on('q2', t, .1, .3)) g += hookBig('RANI', 'YAHAN HAI!', t, LS('q2') + .5, LS('q2') + .8, 270);
  if (on('g1', t, .1, .3)) g += hookBig('SAB ANDAR!', 'KHIDKIYAN BAND!', t, LS('g1') + .3, LS('g1') + .6, 270);
  if (t > RZ.winOpen && t < RZ.winOpen + .8) { const p = proj(1.3, cam, KWIN.x + KWIN.w / 2, KWIN.y - 30); g += burst(p.x, p.y, 70, '#fff', 'KHAT!', 34, 6, 1 - seg(t, RZ.winOpen + .5, RZ.winOpen + .8)); }
  if (t > RZ.split && t < RZ.slam) { g += hookBig('MADHUMAKHIYAAN', 'MAMA KI TARAF!', t, RZ.split + .2, RZ.split + .5, 260); g += marker(winC.x, winC.y, 150 * winC.s / .77, t, C.red, ''); }
  if (t > RZ.slam - .02 && t < RZ.slam + 1.0) g += `<g transform="translate(${clamp(winC.x, 260, 820)},${clamp(winC.y - 200, 300, 900)}) scale(${back(seg(t, RZ.slam, RZ.slam + .2))})">${burst(0, 0, 170, '#fff', 'BHADAAK!', 62, -6, 1 - seg(t, RZ.slam + .7, RZ.slam + 1.0))}</g>`;
  if (t > RZ.slam + .1 && t < RZ.slam + .9) for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * 6; g += T(winC.x - 120 + 50 * i, winC.y - 90 + 30 * Math.sin(a), 40, '*', { fill: '#ffd34a', sw: 4 }); }
  if (on('a6', t, .1, .4)) { // inset: Mama's eye at the shutter slat, a red cape flicks past
    const k = seg(t, LS('a6') - .1, LS('a6') + .3); let inner = `<rect x="600" y="440" width="440" height="440" fill="#3a8a5a"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(j => `<rect x="600" y="${450 + j * 56}" width="440" height="40" fill="#2f7a4c" stroke="${C.ink}" stroke-width="3"/>`).join('')}<rect x="600" y="610" width="440" height="60" fill="#1d1410"/>`;
    inner += `<g transform="translate(820,640)"><ellipse rx="70" ry="28" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="${-10 + 30 * Math.sin(t * 2)}" r="22" fill="#2a160c"/><circle cx="${-4 + 30 * Math.sin(t * 2)}" cy="-6" r="7" fill="#fff"/><path d="M-80,-34 Q0,-70 80,-34" stroke="${C.ink}" stroke-width="9" fill="none"/></g>`;
    const cx = lerp(560, 1100, seg(t, LS('a6'), LS('a6') + .6)); inner += `<path d="M${cx},560 q60,40 30,120 q-40,-10 -80,30 q-10,-90 50,-150Z" fill="#e5463b" stroke="${C.ink}" stroke-width="5" opacity="${(1 - seg(t, LS('a6') + .5, LS('a6') + .7)).toFixed(2)}"/>`;
    g += inset(820, 660, 210 * back(k), inner, 'insEye') + T(820, 920, 50, 'LAAL KAPDA?!', { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
  }
  g += shaqMeter(lerp(.8, .99, seg(t, LS('a5'), LE('a6'))), seg(t, LS('a5') - .2, LS('a5') + .2) * (1 - seg(t, LE('a6') + .8, LE('a6') + 1.2)), t);
  if (on('q3', t, .1, .3)) g += hookBig('NAYA', 'GHAR!', t, LS('q3') + .4, LS('q3') + .7, WIDE ? 330 : 280);
  if (t > RZ.heart + .5 && t < RZ.back0 + .5) g += T(540, WIDE ? 560 : 1180, 64, 'SAB SURAKSHIT!', { fill: '#fff', shadow: '#22a35a', op: seg(t, RZ.heart + .5, RZ.heart + .8) * (1 - seg(t, RZ.back0, RZ.back0 + .5)) });
  if (t < RZ.arrive - .2 && t > .2) g += hook2('SUUSUU-MAN AAYA!', t, .3, 330, 92, '#fff');
  g = shake(g, Math.abs(t - RZ.slam) < .35 ? 1 : (Math.abs(t - RZ.catch) < .25 ? .6 : (Math.abs(t - RZ.snap) < .2 ? .4 : 0)), t);
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — Mama storms out of the kamra to the WC door: "Qasim! Bahar niklo! Aaj main dekh ke rahungi!" — she yanks it open: KHAALI!
//   — a tap from behind: "Mama? Main to yahan hoon!" (BOING) — "Aur wo roshni?! Wo laal kapda?!" — Sakina holds up her torch + red dupatta: "Ye wali, Mama?" (wink)
//   — "Hmm… main nazar rakhungi!" (SHAQ stays at 90%) — Dada Abu (Gill beside him): "Koi SUPERHERO aaya tha… madhumakhiyon ko naya ghar de gaya!"
//   — "Achha? Mujhe to suusuu aayi thi!" — Dharmender, a little bump on his nose: "Sorry Dada Abu! Ab kabhi chhatta nahi chhedunga!" ============
function E_secret(t) {
  const D = sdur('secret'), a8 = on('a8', t, .1, .2), q7 = on('q7', t), a9 = on('a9', t), k4 = on('k4', t, .1, .3), a10 = on('a10', t, .1, .3), da3 = on('da3', t, .1, .3), q6 = on('q6', t), h3 = on('h3', t, .1, .3);
  const yank = LE('a8') - .25, jumpT = LS('q7') + .35;
  const cam = camKW(t, [[0, camA(1.15, 450, 980, 1.0, 540, 980)], [LS('a8') + 1.2, camA(1.2, 650, 950, 1.25, 540, 960), 1.0], [LS('q7') - .2, camA(1.1, 640, 980, 1.18, 540, 980), .6],
    [LS('k4') - .3, camA(1.05, 520, 990, 1.3, 540, 980), .6], [LS('a10') - .2, camA(1.1, 600, 930, 1.45, 540, 920), .6], [LS('da3') - .3, camA(1, CPX - 60, CPY - 260, 1.2, 540, 940), .8], [LS('q6') - .3, camA(1.08, 560, 990, 1.4, 540, 1000), .6], [LS('h3') - .4, camA(1, 1100, 980, 1.05, 540, 990), .8]]);
  const S = aangan14(t, cam, { open: ease(seg(t, yank, yank + .25)) * (1 - ease(seg(t, LE('a9') + .2, LE('a9') + .6))) * .92, glow: 0 });
  let g = S.back;
  // Dada Abu back on the charpai (razai round his shoulders), Gill beside him
  g += dadaAt(cam, t, { move: da3 ? 'talk' : 'sit', mt: da3 ? t : 5, expr: da3 ? 'happy' : 'happy', amp: amp('DADA ABU') }) + razaiOn(cam, t, { up: 0 });
  g += at(1, cam, CPX + 300, CPY + 140, officer, { s: 1.0, t, move: h3 ? 'listen' : 'idle', mt: t, yaw: -.5, expr: 'happy' }, { w: 110 });
  // Mama: out of the blue door → the WC door; jumps at the tap
  const mIn = ease(seg(t, 0, 1.4)), md = MD0, mx = lerp(-420, MX0 - 120, mIn), my = MY0;
  const jmp = t > jumpT ? 60 * Math.sin(seg(t, jumpT, jumpT + .45) * Math.PI) : 0;
  const tgt = t > LS('q7') + .2;
  g += mamaAt(cam, md, mx, my - jmp, { t, look: tgt ? [14, -2] : [-12, -4], brow: 1, amp: amp('MAMA'), tilt: mIn < 1 ? 4 * Math.sin(t * 12) : (a9 ? 4 : 0), blink: a10 ? 0 : blink(t, 2.8), flip: 1 });
  // Sakina follows Mama out, then shows the torch + dupatta
  const skIn = ease(seg(t, .3, 1.8)), skd = 1, skx = lerp(-560, 430, skIn), sky2 = SKY0;
  g += at(skd, cam, skx, sky2, sakina, { s: SKR, t, move: skIn < 1 ? 'walk' : (k4 ? 'present' : (t > LE('q6') - .2 && t < LS('h3') + .2 ? 'thumbsUp' : 'idle')), mt: t, yaw: skIn < 1 ? Math.PI / 2 * .7 : .4, expr: k4 || (t > LE('q6') - .2 && t < LS('h3') + .2) ? 'wink' : 'smug', amp: amp('SAKINA') }, { w: 100 });
  if (t > LS('k4') - .1 && t < LE('a10') + .3) { const p = proj(1, cam, 470, SKY0 - 330); g += torchGlow(p.x, p.y, .7 * p.s, t, 1) + dupattaRed(p.x - 100 * p.s, p.y - 40 * p.s, .7 * p.s, t); }
  // Qasim: walks up behind Mama from the right (normal form)
  const qIn = ease(seg(t, LS('q7') - 1.4, LS('q7') - .1)), qx = lerp(1100, MX0 + 60, qIn);
  if (t > LS('q7') - 1.5) g += at(1.06, cam, qx, MY0 + 40, susu, { s: SQ, t, flip: -1, look: q7 || a9 ? [-12, -6] : (q6 ? [12, -4] : [-10, -4]), mouth: q7 || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: t > LE('q6') - .2 && t < LE('q6') + .4 ? 1 : 0, legL: qIn < 1 ? walkK(t, 24) : 0, legR: qIn < 1 ? -walkK(t, 24) : 0, armL: 20, armR: q7 ? 120 : 20, blink: blink(t) }, { w: 110 });
  // Dharmender comes back in from the right with a bump on his nose
  if (t > LS('h3') - 1.3) { const din = ease(seg(t, LS('h3') - 1.3, LS('h3') + .1)), dx = lerp(1900, CPX - 300, din);
    g += at(1, cam, dx, DHY - 10, dharmK, { s: 1.0, t, move: din < 1 ? 'walk' : (h3 ? 'talk' : 'idle'), mt: t, yaw: din < 1 ? -Math.PI / 2 * .8 : -.3, expr: 'sad', amp: amp('DHARMENDER') }, { w: 100 });
    const hp = proj(1, cam, dx + 18, DHY - 10 - 330 * 1.08); g += bump(hp.x, hp.y, hp.s * 1.3); }
  g += S.front;
  if (a8) g += hookBig('AAJ TO', 'DEKH KE RAHUNGI!', t, LS('a8') + .3, LS('a8') + .6, 270);
  if (t > yank && t < LS('q7')) { const p = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 140); g += `<g transform="translate(${clamp(p.x, 240, 840)},${clamp(p.y, 300, 900)}) scale(${back(seg(t, yank, yank + .2))})">${burst(0, 0, 130, '#fff', 'KHAALI!', 56, 6, 1)}</g>`; }
  if (t > jumpT && t < jumpT + .9) { const p = proj(md, cam, mx, my - 480); g += burst(clamp(p.x, 200, 880), clamp(p.y, 300, 900), 80, '#fff', 'BOING!', 40, -6, 1 - seg(t, jumpT + .6, jumpT + .9)); }
  if (a9) g += hookBig('ROSHNI?!', 'LAAL KAPDA?!', t, LS('a9') + .3, LS('a9') + .6, 270);
  if (k4) g += hookBig('YE WALI', 'MAMA?', t, LS('k4') + .2, LS('k4') + .5, 270);
  g += shaqMeter(lerp(.99, .9, seg(t, LS('k4'), LE('k4'))), seg(t, LS('a9') - .2, LS('a9') + .2) * (1 - seg(t, LE('a10') + .5, LE('a10') + .9)), t);
  if (a10) g += hookBig('MAIN NAZAR', 'RAKHUNGI!', t, LS('a10') + .4, LS('a10') + .7, 270);
  if (da3) { g += hookBig('KOI', 'SUPERHERO?!', t, LS('da3') + .8, LS('da3') + 1.1, 260);
    const k = seg(t, LS('da3') + 1.8, LS('da3') + 2.2); if (k > 0) { const ic = camA(2.4, TREE.x - 100, TREE.y + 60, 1.4, 830, 640); const tp = proj(TREE.d, ic, TREE.x - 120, TREE.y + 30); let hb = chhatta(tp.x, tp.y - 10, .5, 0, { thread: 20 }); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); hb += bee(tp.x + hx * 9 + 2 * Math.sin(t * 20 + i), tp.y + 50 + hy * 9, .55, t, i, 0); }
      g += inset(830, 640, 190 * back(k), skyL(t, ic, { eve: 1 }) + layer(2.4, ic, bigTree(t)) + hb, 'insTree') + T(830, 880, 46, 'NAYA GHAR!', { fill: '#fff', shadow: '#22a35a', op: k }); } }
  if (t > LE('q6') - .2 && t < LS('h3') + .2) g += T(540, WIDE ? 380 : 400, 96, 'SHHH... RAAZ!', { fill: C.gold, shadow: '#000', op: clamp((t - LE('q6') + .2) * 3) * (1 - seg(t, LS('h3') - .2, LS('h3') + .2)) });
  if (h3) { g += hookBig('SORRY', 'DADA ABU!', t, LS('h3') + .3, LS('h3') + .6, 270); const p = proj(1, cam, CPX - 120, CPY - 480); g += heart(p.x - 40, p.y - 50 * seg(t, LS('h3'), LE('h3')), .8) + heart(p.x + 60, p.y - 20 - 60 * seg(t, LS('h3'), LE('h3')), .6); }
  g = shake(g, Math.abs(t - yank) < .25 ? .6 : (Math.abs(t - jumpT) < .2 ? .5 : 0), t);
  return g + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": dusk in the gali, Basim's kite is caught on the transformer, sparks fly; Basim points up from the ground:
//   "Arre! Meri patang transformer par phans gayi!" (Ep 15 "Rona Mana Hai!") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 40 * t, y: -60, z: 1.15 + .06 * t, px: 540, py: 900 };
  let g = skyL(t, cam, { eve: 1 }) + cityL(t, cam, { eve: 1, farKites: '' }) + veil(.3) + midRoofsL(t, cam, { eve: 1, midKites: '' });
  g += layer(1.1, cam, `<rect x="-1200" y="1180" width="3500" height="900" fill="#8f7f72"/><rect x="-1200" y="1170" width="3500" height="14" fill="#5a4c42"/>` + pole(420, { trafo: 1 }).replace(/translate\(([^,]+),330\)/g, 'translate($1,330)') + wires(-1200, 2300));
  // the kite on the transformer + sparks
  { const p = proj(1.1, cam, 520, 520); const sp = Math.sin(t * 23) > .3; g += `<g transform="translate(${p.x},${p.y}) scale(${p.s}) rotate(${10 * Math.sin(t * 6)})"><path d="M0,-80 L60,0 L0,90 L-60,0Z" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><path d="M0,-80 V90 M-60,0 H60" stroke="#ffd34a" stroke-width="5"/><path d="M0,90 q20,60 -10,120 q-20,40 10,90" stroke="#ffd34a" stroke-width="4" fill="none"/></g>`;
    if (sp) for (let i = 0; i < 6; i++) { const a = hs(i + Math.floor(t * 20)) * 6.3; g += `<path d="M${p.x},${p.y} l${Math.cos(a) * 60},${Math.sin(a) * 60} l${Math.cos(a + .6) * 30},${Math.sin(a + .6) * 30}" stroke="#fff27a" stroke-width="6" stroke-linecap="round"/>`; } }
  g += at(1, cam, 760, 1240, basim, { s: 1.0, t, move: 'point', mt: t, yaw: -.5, up: 1, expr: 'scared', amp: amp('BASIM') }, { w: 90 });
  g += `<rect width="1080" height="1920" fill="#000" opacity=".22"/>` + vig(.9);
  g += `<g transform="translate(540,${WIDE ? 310 : 300}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.2 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 130, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  if (t > .3) g += T(540, WIDE ? 610 : 560, 64, 'RONA MANA HAI!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, .3, .6) });
  g += `<g transform="translate(860,${WIDE ? 760 : 820}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, .25, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect width="1080" height="1920" fill="#fff" opacity="${f2}"/>`;
  return g + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving with Dada Abu + a happy hive ============
const NV = 5.05;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 84, 'CHHATTA MAT CHHEDO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 56, 'door raho, bado ko batao', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function happyHive(x, y, s, t) { let g = chhatta(x, y, s, 0, { thread: 30 }); for (let i = 0; i < 8; i++) { const a = t * 2 + i / 8 * Math.PI * 2; g += bee(x + Math.cos(a) * 150 * s, y + 160 * s + Math.sin(a) * 90 * s, .7 * s / .6, t, i, Math.cos(a) > 0 ? 180 : 0); } return g; }
function E_endcard(t) {
  const cam = { x: 30 * Math.sin(t * .4), y: 0, z: 1 + .05 * t / sdur('endcard') };
  let g = layer(4, cam, brushBg(t + 90), { f: '' });
  g += layer(1, cam, shadow(330, 1255, 200, .8) + lightPool(330, 1250, 380, 70, .8) + susu({ x: 330, y: 1250, s: .85, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(780, 1250, 120, .7) + dadaAbu({ x: 780, y: 1250, s: 1.05, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + happyHive(880, 470, .5, t), { f: '' });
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
  g += shadow(300, 1000, 220, .8) + lightPool(300, 995, 400, 70, .8) + susu({ x: 300, y: 995, s: .74, t, power: .8, cape: 1, crown: 1, shades: 0, armL: 30, armR: 150 + 18 * Math.sin(t * 7), mouth: 'grin', blink: blink(t, 2.6) }) + shadow(720, 1000, 110, .7) + dadaAbu({ x: 720, y: 1000, s: .9, t, move: 'wave', mt: t, yaw: -.3, expr: 'happy' }) + happyHive(600, 400, .4, t);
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 14 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += chhatta(260, 220, 1.1, 0, { thread: 40 }) + chhatta(700, 220, 1.1, 22, { thread: 120, broken: 1 }) + lab(480, 640, 'madhumakhi ka chhatta');
  for (let i = 0; i < 5; i++) g += bee(180 + i * 180, 760, 2.2, .3, i, i * 20);
  g += lab(540, 860, 'madhumakhiyaan') + razai(300, 1150, 1, 0) + torchGlow(700, 1050, 1.4, 0, 1) + dupattaRed(800, 1080, 1, 0) + lab(540, 1260, 'Dada Abu ki razai · Sakina ki torch + dupatta');
  g += shaqMeter(.8, 1, 0).replace(/translate\(40,(\d+)\)/, 'translate(330,1340)');
  return g;
}
