// ======================= EPISODE 24 — "Angeethi Ka Dhuan" (scenes) =======================
// A winter night. Dada Abu fell asleep in his shut kamra with the coal angeethi burning; smoke pours out under the blue door and from the roshandan.
// The kundi is bolted from inside. Officer Gill on his night round: "Band kamre ka dhuan zehreela hota hai!". Susuman comes in through the back window,
// SUUSUU TORNADO spins the smoke out — ESCALATION: the wind fans the coals, a spark sets the razai alight: "Pehle Dada Abu... razai baad mein!" — he lifts
// Dada Abu out and opens the kundi; Officer Gill smothers the fire with sand; Latifa brings warm kambals instead of the angeethi; Gill's lesson.
let VY0 = 0;
const HY = (dy = 0) => (WIDE ? VY0 + 120 : 270) + dy;
const S0 = id => TL.scenes.find(s => s.id === id).start;
const AL = id => L(id).abs, AE = id => L(id).abs + L(id).d;
const SH = (dx, g, dy = 0) => g && WIDE ? `<g transform="translate(${dx},${dy})">${g}</g>` : g;
const flash = (t, a, d = .25, op = .5, col = '#fff') => t > a && t < a + d ? `<rect x="-1500" y="-300" width="4100" height="2600" fill="${col}" opacity="${(op * (1 - (t - a) / d)).toFixed(2)}"/>` : '';
const puff = (t, a, d, x, y, r, col, txt, size, rot = -6) => t > a && t < a + d ? `<g transform="translate(${x},${y}) scale(${back(seg(t, a, a + .22))})">${burst(0, 0, r, col, txt, size, rot, 1 - seg(t, a + d - .3, a + d))}</g>` : '';
const hook0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? VY0 + 150 : 270}) scale(${(hk * (WIDE ? 1.25 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };
function powerBar(p, y, k = 1) {
  if (k <= 0) return '';
  return `<g opacity="${clamp(k).toFixed(2)}"><rect x="140" y="${y}" width="800" height="150" rx="30" fill="#000" opacity=".75"/>${T(540, y + 62, 62, 'SUUSUU POWER', { fill: C.gold, sw: 0, ls: 6 })}<rect x="190" y="${y + 85}" width="700" height="44" rx="22" fill="#333" stroke="#fff" stroke-width="5"/><rect x="194" y="${y + 89}" width="${692 * clamp(p)}" height="36" rx="18" fill="${p < .45 ? (Math.sin(ABS * 18) > 0 ? '#ff3b30' : '#ff9a3a') : (p > .99 ? '#ff3b30' : C.gold)}"/>${T(540, y + 122, 40, Math.round(p * 100) + '%', { sw: 6 })}${emblem(180, y + 107, .7)}</g>`;
}
const mamaAt = (cam, d, x, y, o) => at(d, cam, x, y, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const qAt = (cam, d, x, y, o) => at(d, cam, x, y, susu, Object.assign({ s: SQ, t: 0, blink: 0 }, o), { w: 110 });
const chAt = (cam, x, y, fn, o, w = 100, d = 1) => at(d, cam, x, y, fn, Object.assign({ s: SKR }, o), { w });
const cough = (t, a, x, y, s = 1) => puff(t, a, .9, x, y, 95 * s, '#c4c7d0', 'KHON KHON!', 34 * s, 6);
function cryFx(cam, x, y, t, k, d = 1, s = 1) {
  if (k <= 0) return '';
  const f = proj(d, cam, x + 6, y - 395 * SKR * 1.18 * s), fl = proj(d, cam, x, y);
  return fountain(f.x, f.y, f.s * .9, t, k, fl.y - 10) + puddle(f.x, fl.y + 6, f.s, clamp(k * 1.3));
}
// a ground smoke haze in the aangan (screen space), drifting
const aanganHaze = (t, k) => k > 0 ? smokeBand(t, -400, 1500, 820, 1250, 12, .55 * k, 21, 150, 40) : '';
// the kamra inset (Dada Abu dozing under his razai, the angeethi glowing, smoke)
const KCX = KM.CX, KCY = KM.CY;
const dadaK = (cam, t, o = {}) => at(1, cam, KCX, KCY + 10, dadaAbu, Object.assign({ s: 1.0, t, move: 'sit', mt: 5, yaw: -.4, expr: 'sleepy', pose: q => { q.head.roll = .25; q.head.pitch = .3; } }, o), { w: 0 });
function razaiK(cam, t, o = {}) { const p = proj(1, cam, (o.x ?? KCX + 10), (o.y ?? KCY - 20)); return razai(p.x, p.y, .62 * p.s, t, o); }
function kamraInset(t, k, cx, cy, r, label, id, o = {}) {
  if (k <= 0) return '';
  const ic = camA(1, KCX + 180, KCY - 200, .62, cx, cy), S = kamra24(t, ic, { smoke: o.smoke ?? 1 });
  let sub = S.back + layer(1, ic, angeethi(KM.AX, KM.AY, 1, t)) + dadaK(ic, t) + razaiK(ic, t) + S.mid + S.front;
  { const p = proj(1, ic, KCX + 60, KCY - 470); sub += T(p.x + 6 * Math.sin(t * 2), p.y - 16 * ((t * .7) % 1), 40, 'z z z', { fill: '#fff', sw: 6 }); }
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 1 COLD OPEN (0 s) — WHOOSH: winter night, thick smoke pours out under Dada Abu's blue door and from the roshandan; Sakina coughs and
//   bangs on the door: "Dada Abu ka kamra dhuein se bhar gaya!" — Baba runs in with the laaltain: "Abbu! Darwaza kholiye!" — Mama, peeping through the
//   crack (inset: Dada Abu asleep, the angeethi glowing): "Haaye! Angeethi jala kar so gaye!" ============
const SK4X = 1640, SK4Y = 1228, BB4X = 1830, MA4X = 920;
function E_cold(t) {
  const ks = on('ks', t, .1, .2), bb1 = on('bb1', t, .1, .2), a1 = on('a1', t, .1, .2);
  const cam = camKW(t, [[0, camA(1.3, 1400, 900, 1.42, 540, 940)], [.05, camA(1.3, 1380, 910, 1.3, 540, 950), 2.6], [LS('bb1') - .5, camA(1.3, 1500, 920, 1.12, 540, 960), .8], [LS('a1') - .4, camA(1.3, 1240, 920, 1.18, 540, 960), .8], [LE('a1') - .3, camA(1.3, 1320, 900, 1.05, 540, 960), .8]]);
  const S = aangan24(t, cam, { smoke: 1, doorShake: t < LS('bb1') ? (Math.sin(t * 7) > .3 ? .8 : 0) : (bb1 ? .6 : 0) });
  let g = S.back;
  // Sakina at the door: bangs on it, coughing
  const bang = t < LS('bb1') - .2 && Math.sin(t * 7) > .3;
  g += chAt(cam, SK4X, SK4Y, sakina, { t, move: ks ? 'shout' : (bang ? 'punch' : 'holdHead'), mt: t * 1.4, yaw: ks ? .3 : -.7, expr: ks ? 'shout' : 'scared', amp: amp('SAKINA') });
  // Baba runs in from the right with the laaltain
  const bin = eout(seg(t, LS('bb1') - 1.4, LS('bb1') - .1)), bx = lerp(BB4X + 700, BB4X, bin), bmv = bin > 0 && bin < 1;
  if (bin > 0) { g += chAt(cam, bx, SK4Y + 10, baba, { t, move: bmv ? 'run' : (bb1 ? 'shout' : 'scared'), mt: t, yaw: bmv ? -Math.PI / 2 * .8 : -.6, expr: bb1 ? 'shout' : 'scared', amp: amp('BABA'), speed: 1.3 }, 110);
    const h = proj(1, cam, bx + 70, SK4Y - 300); g += laaltain(h.x, h.y, .55 * h.s, t, 1); }
  // Mama comes from the left (kitchen), dupatta over her head
  const min = ease(seg(t, LS('a1') - 1.6, LS('a1') - .2));
  if (min > 0) g += mamaAt(cam, 1.08, lerp(MA4X - 500, MA4X + 260, min), 1196, { t, look: a1 ? [14, -4] : [12, 0], brow: 1, amp: amp('MAMA'), tilt: a1 ? 6 : 0, blink: blink(t, 3.1) });
  g += aanganHaze(t, .8) + S.front + nightTint(.18);
  g += cough(t, .05, WIDE ? 1250 : 820, HY(560)) + cough(t, LE('ks') + .1, WIDE ? 1300 : 840, HY(620), .9);
  g += SH(-600, hook0('KAMRE MEIN', 'DHUAN!', t, 2.4));
  if (bb1) g += SH(-560, hookBig('DARWAZA', 'KHOLIYE!', t, LS('bb1') + .5, LS('bb1') + .8, HY()));
  if (t > LS('a1') - .2) g += kamraInset(t, seg(t, LS('a1') - .2, LS('a1') + .2), WIDE ? 1420 : 820, WIDE ? VY0 + 480 : 760, 175, 'DADA ABU SO RAHE HAIN!', 'insC');
  if (a1) g += SH(-560, hookBig('ANGEETHI', 'JAL RAHI HAI!', t, LS('a1') + .8, LS('a1') + 1.1, HY()));
  g += flash(t, -.01, .12, .2);
  g = shake(g, t < .3 ? .9 * (1 - t / .3) : (bang ? .12 : .03), t);
  return g + capFor('cold', t);
}

// ============ 2 WHY — Baba shoves the door: "Andar se kundi lagi hai!" — Sakina at the kamra window, nose to the glass: "Dada Abu jaag hi nahi rahe!"
//   — Officer Gill, on his night round, runs in through the gate blowing his whistle: "Band kamre ka dhuan zehreela hota hai!" — arms out: "Bachche peeche!
//   Khidkiyan kholo!" — Baba: "Main peeche ki khidki dekhta hoon!" and runs round the back ============
function E_why(t) {
  const bb2 = on('bb2', t, .1, .2), k1 = on('k1', t, .1, .2), og1 = on('og1', t, .1, .2), og2 = on('og2', t, .1, .3), bb3 = on('bb3', t, .1, .2);
  const cam = camKW(t, [[0, camA(1.3, 1480, 910, 1.2, 540, 950)], [LS('k1') - .4, camA(1.3, 520, 860, 1.25, 540, 950), .7], [LS('og1') - .4, camA(1.3, 1300, 900, 1.0, 540, 960), .8], [LS('og2') - .2, camA(1.3, 1500, 900, 1.12, 540, 960), .7], [LS('bb3') - .3, camA(1.3, 1600, 920, 1.05, 540, 960), .7]]);
  const shove = bb2 ? (Math.sin(t * 9) > 0 ? 1 : 0) : 0;
  const S = aangan24(t, cam, { smoke: 1, doorShake: shove });
  let g = S.back;
  // Baba shoving the door, then running off right (round the back)
  const brun = ease(seg(t, LE('bb3') - .3, LE('bb3') + .7)), bx = lerp(1560, 2700, brun);
  if (brun < 1) { g += chAt(cam, bx, SK4Y + 10, baba, { t, move: brun > 0 ? 'run' : (bb2 ? 'punch' : (bb3 ? 'point' : 'scared')), mt: t * 1.3, yaw: brun > 0 ? Math.PI / 2 * .8 : (bb3 ? .5 : -.6), expr: bb2 || bb3 ? 'shout' : 'scared', amp: amp('BABA'), speed: 1.3 }, 110);
    const h = proj(1, cam, bx + 70, SK4Y - 300); g += laaltain(h.x, h.y, .55 * h.s, t, 1); }
  // Sakina at the kamra window (KWIN, left of the WC), nose to the glass
  const skIn = ease(seg(t, LS('k1') - 1.2, LS('k1') - .2)), skx = lerp(SK4X, 300, skIn), skmv = skIn > 0 && skIn < 1;
  g += chAt(cam, skx, SK4Y - 30, sakina, { t, move: skmv ? 'run' : (k1 ? 'shout' : (og2 ? 'scared' : 'holdHead')), mt: t, yaw: skmv ? -Math.PI / 2 * .8 : (k1 ? .4 : -.3), expr: k1 ? 'shout' : 'scared', amp: amp('SAKINA'), speed: 1.3 });
  // Officer Gill in from the gate (right) with torch + whistle; arms out
  const gin = eout(seg(t, LS('og1') - 1.3, LS('og1') + .1)), gx = lerp(2600, 1880, gin), gmv = gin > 0 && gin < 1;
  if (gin > 0) { g += chAt(cam, gx, SK4Y + 30, officer, { t, move: gmv ? 'run' : (og2 ? 'present' : (og1 ? 'shout' : 'idle')), mt: t, yaw: gmv ? -Math.PI / 2 * .8 : -.4, expr: og1 || og2 ? 'shout' : 'determined', amp: amp('OFFICER GILL'), speed: 1.2 });
    const h = proj(1, cam, gx - 60, SK4Y - 260); g += `<g transform="translate(${h.x},${h.y}) scale(${.5 * h.s}) rotate(200)"><path d="M30,-10 L380,-120 L380,120 L30,10Z" fill="#fff6c0" opacity=".35" style="mix-blend-mode:screen"/><rect x="-60" y="-16" width="90" height="32" rx="8" fill="#333" stroke="${C.ink}" stroke-width="5"/></g>`; }
  g += aanganHaze(t, .8) + S.front + nightTint(.18);
  g += cough(t, LE('k1') + .1, WIDE ? 1300 : 300, HY(600), .9);
  if (bb2) g += hookBig('KUNDI', 'BAND HAI!', t, LS('bb2') + .3, LS('bb2') + .6, HY());
  if (k1) g += SH(560, hookBig('DADA ABU', 'JAAG NAHI RAHE!', t, LS('k1') + .4, LS('k1') + .8, HY()));
  if (og1) { g += SH(-600, hookBig('DHUAN', 'ZEHREELA HAI!', t, LS('og1') + .8, LS('og1') + 1.1, HY())); const wk = seg(t, LS('og1') - .4, LS('og1')) * (1 - seg(t, LS('og1') + .4, LS('og1') + .6)); if (wk > 0) g += whistle(WIDE ? 1500 : 860, HY(380), 2.2 * wk, 1); }
  if (og2) g += SH(560, hookBig('KHIDKIYAN', 'KHOLO!', t, LS('og2') + .9, LS('og2') + 1.2, HY()));
  if (bb3) g += SH(-560, hook2('PEECHE KI KHIDKI!', t, LS('bb3') + .3, HY(40), 96, '#fff'));
  g += flash(t, -.01, .2, .35) + flash(t, LS('og1') - .4, .15, .25);
  g = shake(g, shove ? .15 : .03, t);
  return g + capFor('why', t);
}

// ============ 3 GAG — Qasim tugs Mama's dupatta: "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (16 BAAR) → "Abhi nahi! Dada Abu andar hain!"
//   → Sakina rubs her eyes and switches on the fountain: "Mamaaa… dhuein se meri aankhen jal rahi haiin…" → "Haaye! Chalo, thanda paani daalo!" — Mama
//   hurries her away from the smoke to the nalka → wink over her shoulder → "Jaa jaldi!" → Qasim zips into the WC ============
function E_gag(t) {
  const qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k2 = on('k2', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k2s = LS('k2'), a4s = LS('a4');
  const cryK = seg(t, k2s - .1, k2s + .4) * (1 - seg(t, a4s + .6, a4s + 1.1)), grin = t > LE('a4') + .05, away = ease(seg(t, a4s + .3, LE('jj') + .5));
  const zip = seg(t, LE('jj') - .05, LE('jj') + .7);
  const MX = 980, QX = 800, SX = 1130, MY = 1196, FY = 1226;
  let cam = camA(1.12, 920, 900, 1.3, 540, 940);
  cam = lerpCam(cam, camA(1.12, 960, 880, 1.45, 540, 930), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k2s - .3, k2s + .3))));
  cam = lerpCam(cam, camA(1, SX - 40, 900, 1.42, 540, 930), ease(seg(t, k2s - .3, k2s + .4)) * (1 - ease(seg(t, LE('jj') - .6, LE('jj') + .1))));
  cam = lerpCam(cam, camA(1.3, 760, 860, 1.25, 540, 940), ease(seg(t, LE('jj') - .6, LE('jj') + .1)));
  const S = aangan24(t, cam, { smoke: .8 });
  let g = S.back;
  // Mama: first holding Qasim's hand looking at the kamra, then leads Sakina off left to the nalka
  const mx = lerp(MX, MX - 900, away), sx = lerp(SX, SX - 820, away);
  g += mamaAt(cam, 1.08, mx, MY, { t, look: pf ? [-14, 2] : (a2 ? [14, -10] : (cryK > .2 ? [16, 4] : [-14, -4])), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? -6 : (cryK > .2 ? 10 : 0), blink: blink(t, 2.7) });
  g += chAt(cam, sx, FY, sakina, { t, move: away > 0 && away < 1 ? 'walk' : (cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle')), mt: t, yaw: away > 0 && away < 1 ? -Math.PI / 2 * .7 : (jj ? .3 : -.45), expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'scared'), amp: amp('SAKINA') });
  g += cryFx(cam, sx, FY, t, cryK);
  // Qasim (kid): dances on the spot, then zips into the WC door
  const dd = Math.sin(t * 16), held = t < a4s + .3;
  if (zip < .98) {
    const qd = lerp(1.08, 1.3, eout(zip)), qx = lerp(QX, WC.x + WC.w / 2, eout(zip)), qy = lerp(FY, WC.base + 4, eout(zip));
    if (held && zip === 0) { const a = proj(1.08, cam, QX + 40, FY - 300), b = proj(1.08, cam, mx - 50, MY - 330); g += `<path d="M${a.x},${a.y} Q${(a.x + b.x) / 2},${(a.y + b.y) / 2 + 20} ${b.x},${b.y}" stroke="#c98b5c" stroke-width="${16 * a.s}" stroke-linecap="round" fill="none"/>`; }
    g += `<g opacity="${(1 - seg(zip, .8, .98)).toFixed(2)}">` + qAt(cam, qd, qx, qy, { t, flip: zip > 0 ? -1 : 1, look: qs ? [12, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : (held ? 70 : 6), blink: blink(t) }) + '</g>';
    if (zip > 0 && zip < .9) { const p = proj(qd, cam, qx, qy); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5) + dust(p.x + 80, p.y, zip, 6, 70); }
  }
  g += aanganHaze(t, .6) + S.front + nightTint(.15);
  g += tally22(16, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('DADA ABU', 'ANDAR HAIN!', t, LS('a2') + .5, LS('a2') + .8, HY());
  if (k2) g += SH(-560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k2s, k2s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k2s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('THANDA', 'PAANI!', t, a4s + .4, a4s + .7, HY());
  if (grin && t < LE('jj') + .3) g += T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LE('a4') + .1, LE('a4') + .35) });
  const ik = seg(t, .3, .7) * (1 - seg(t, k2s - .5, k2s - .1));
  g += kamraInset(t, ik, WIDE ? 1400 : 850, WIDE ? VY0 + 460 : 700, 165, 'DHUAN BADH RAHA HAI!', 'insG');
  return g + capFor('gag', t);
}

// ============ 4 POWER — the WC door glows gold in the dark aangan, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 330, y: -40, z: lerp(.95, 1.32, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = aangan24(t, cam, { smoke: .7 });
  let g = S.back;
  // the WC glow (on top of the night tint)
  const wb = proj(1.3, cam, WC.x + WC.w / 2, WC.base), wt = proj(1.3, cam, WC.x + WC.w / 2, WC.top + 240);
  g += glowAt(wb.x, wb.y, (330 + 260 * open) * wb.s, .5 * glow + .4 * open, 'pool') + glowAt(wt.x, wt.y, 300 * wt.s, .45 * glow, 'lantG');
  { const a = proj(1.3, cam, WC.x - 8, WC.top - 8), b = proj(1.3, cam, WC.x + WC.w + 8, WC.base); g += `<rect x="${a.x}" y="${a.y}" width="${b.x - a.x}" height="${b.y - a.y}" fill="${open > 0 ? '#ffe08a' : 'none'}" fill-opacity="${(.8 * open).toFixed(2)}" stroke="#ffd34a" stroke-width="${10 + 8 * Math.sin(t * 9)}" opacity="${(.85 * glow).toFixed(2)}" filter="url(#glow)"/>`; }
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
  if (t > 1.4 && open === 0) g += kamraInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 600 : 1000, 170, 'DADA ABU KHATRE MEIN!', 'insP');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE — inside Dada Abu's kamra ============
//  0.25 the back-window shutters burst open, smoke gushes out, Susuman zooms in: "Dada Abu! Main aa gaya!" · he shakes Dada Abu: no answer (JAAG NAHI RAHE)
//  · "Dhuan, bahar niklo!" — SUUSUU TORNADO: he spins, the smoke funnels up and streams out of the window · ESCALATION 9.7: the wind fans the coals, FWOOSH,
//  sparks fly onto the razai, it catches — Sakina at the window: "Chingaari! Razai jal rahi hai!" — slow-mo — "Pehle Dada Abu... razai baad mein!" — he
//  lifts Dada Abu out (the burning razai slides off), flies to the door, KHATAK the kundi, the door opens — Baba + Officer Gill burst in with the sand
//  balti, Susuman carries Dada Abu out past them — Gill: "Ret daalo! Jaldi!" — PHUSSS, the fire is out ============
const RZ = { win: .25, in0: .3, in1: 1.25, shake0: 2.8, shake1: 3.7, torn0: 5.0, torn1: 9.6, flare: 9.7, spark0: 9.8, spark1: 10.35, slow0: 10.5, slow1: 13.6, lift0: 13.6, lift1: 14.4, door0: 14.4, bolt: 15.25, open: 15.55, exit0: 16.0, exit1: 16.9, enter0: 15.8, enter1: 16.8, pour0: 17.7, pour1: 19.0, outK: 18.7 };
const SSK = .62;   // Susuman's scale in the kamra
function susuK(t) {   // world point (x, H above floor y 1240) + pose
  const FL = 1240, DX = KCX + 330;
  if (t < RZ.in1) { const k = eout(seg(t, RZ.in0, RZ.in1)); return { x: lerp(KM.winX + 150, DX, k), y: lerp(900, FL - 260, k), rot: lerp(60, 8, k), arms: [160, 172], mouth: 'grin', dash: 1 }; }
  if (t < RZ.torn0) { const sh = t > RZ.shake0 && t < RZ.shake1; return { x: DX - (sh ? 40 : 0) + 12 * Math.sin(t * 2), y: FL - 260 + 14 * Math.sin(t * 4), rot: sh ? -12 : 0, arms: sh ? [120 + 25 * Math.sin(t * 30), 60] : [30, 120 + 20 * Math.sin(t * 9)], mouth: 'talk' }; }
  if (t < RZ.torn1 + .3) { const k = ease(seg(t, RZ.torn0, RZ.torn0 + .5)); return { x: lerp(DX, KCX + 120, k), y: FL - 260 - 220 * k, rot: 0, spin: 1, arms: [170, 170], mouth: 'grin' }; }
  if (t < RZ.lift0) { const k = ease(seg(t, RZ.torn1 + .3, RZ.torn1 + 1)); return { x: lerp(KCX + 120, DX - 30, k), y: FL - 480 + 200 * k, rot: 0, arms: [40, t > RZ.spark0 ? 150 : 40], mouth: t > RZ.flare ? 'shout' : 'grin', look: 1 }; }
  if (t < RZ.lift1) { const k = ease(seg(t, RZ.lift0, RZ.lift1)); return { x: lerp(DX - 30, KCX + 40, k), y: FL - 280 + 80 * Math.sin(k * Math.PI) - 60 * k, rot: 0, arms: [172, 172], mouth: 'shout', carry: k }; }
  if (t < RZ.exit0) { const k = ease(seg(t, RZ.door0, RZ.bolt)); return { x: lerp(KCX + 40, KM.doorX - 120, k), y: FL - 340 - 40 * Math.sin(k * Math.PI), rot: 0, arms: [172, t > RZ.bolt - .3 && t < RZ.open ? 120 : 172], mouth: 'grin', carry: 1 }; }
  const k = ease(seg(t, RZ.exit0, RZ.exit1)); return { x: lerp(KM.doorX - 120, KM.doorX + 300, k), y: FL - 340 - 60 * k, rot: -10 * k, arms: [172, 172], mouth: 'grin', carry: 1, op: 1 - seg(t, RZ.exit1 - .3, RZ.exit1) };
}
function E_rescue(t) {
  const SLOW = t > RZ.slow0 && t < RZ.slow1;
  const cam = camKW(t, [[0, camA(1, 420, 920, 1.05, 540, 960)], [RZ.in1 - .3, camA(1, 700, 940, 1.15, 540, 960), .8], [RZ.shake0 - .2, camA(1, 760, 900, 1.35, 540, 940), .6], [RZ.torn0 - .2, camA(1, 560, 880, .95, 540, 960), .8],
    [RZ.flare - .2, camA(1, 900, 960, 1.25, 540, 960), .5], [LS('k3') - .1, camA(1, 400, 860, 1.12, 540, 940), .5], [RZ.slow0 + .3, camA(1, 760, 920, 1.3, 540, 950), 2.5], [RZ.lift0 - .1, camA(1, 900, 900, 1.0, 540, 960), .6],
    [RZ.door0 + .2, camA(1, 1350, 900, 1.1, 540, 960), .8], [RZ.enter0, camA(1, 1250, 920, .98, 540, 960), .8], [RZ.pour0 - .3, camA(1, 1080, 960, 1.2, 540, 960), .7]]);
  const tornK = seg(t, RZ.torn0, RZ.torn0 + .6) * (1 - seg(t, RZ.torn1 - .4, RZ.torn1 + .2));
  const sm = t < RZ.win ? 1 : (t < RZ.torn0 ? lerp(1, .85, seg(t, RZ.win, RZ.torn0)) : (t < RZ.torn1 ? lerp(.85, .18, ease(seg(t, RZ.torn0 + .5, RZ.torn1))) : (t < RZ.outK ? lerp(.18, .32, seg(t, RZ.flare, RZ.flare + 3)) : lerp(.32, .1, seg(t, RZ.outK, RZ.outK + 1.2)))));
  const win = ease(seg(t, RZ.win, RZ.win + .25)), door = ease(seg(t, RZ.open, RZ.open + .4)), bolt = ease(seg(t, RZ.bolt - .2, RZ.bolt + .1));
  // faces at the window (from the back gali): Baba from 6.5, Sakina from 9.9
  const winInner = (() => { const { winX, winY, winW, winH } = KM; let s = '';
    if (t > 6.5) s += baba({ x: winX + winW * .3, y: winY + winH + 470, s: .9, t, move: t > 8 && t < 9.6 ? 'celebrate' : 'scared', mt: t, yaw: .3, expr: t > 8 && t < 9.6 ? 'happy' : 'surprised' });
    if (t > 9.9) s += sakina({ x: winX + winW * .72, y: winY + winH + 420, s: .85, t, move: on('k3', t) ? 'point' : 'scared', mt: t, yaw: .3, expr: on('k3', t) ? 'shout' : 'scared', amp: amp('SAKINA') });
    return s; })();
  const S = kamra24(t, cam, { smoke: sm, win, door, bolt, winInner, doorInner: '' });
  let g = S.back;
  // the angeethi (flares at the escalation; smothered with sand)
  const flare = seg(t, RZ.flare, RZ.flare + .25) * (1 - seg(t, RZ.flare + 1.2, RZ.flare + 2.4)) + .25 * tornK, out = seg(t, RZ.pour0 + .2, RZ.outK);
  g += layer(1, cam, angeethi(KM.AX, KM.AY, 1, t, { flare, out }));
  // Dada Abu: dozing under the razai, then lifted by Susuman
  const s = susuK(t), sp = proj(1, cam, s.x, s.y);
  const fireK = t < RZ.spark1 ? 0 : (t < RZ.outK ? seg(t, RZ.spark1, RZ.spark1 + .6) * (1 + .3 * seg(t, RZ.slow1, RZ.slow1 + 2)) : 1 - seg(t, RZ.outK - .2, RZ.outK + .3));
  const razOff = ease(seg(t, RZ.lift0, RZ.lift0 + .6));
  if (!s.carry) g += dadaK(cam, t, { move: t > RZ.shake0 && t < RZ.shake1 ? 'sit' : 'sit', pose: q => { q.head.roll = .25 + (t > RZ.shake0 && t < RZ.shake1 ? .08 * Math.sin(t * 30) : 0); q.head.pitch = .3; } });
  g += razaiK(cam, t, { x: lerp(KCX + 10, KCX + 60, razOff), y: lerp(KCY - 20, KCY + 90, razOff), wob: s.carry ? .5 : 0, up: -.3 * razOff });
  { const f = proj(1, cam, lerp(KCX + 120, KCX + 150, razOff), lerp(KCY + 40, KCY + 120, razOff)); g += flame24(f.x, f.y, f.s, t, fireK) + flame24(f.x - 70 * f.s, f.y + 10 * f.s, .7 * f.s, t + .3, fireK * seg(t, RZ.slow0, RZ.slow0 + 1.5)); }
  if (t < RZ.shake0 || (t > RZ.shake1 && t < RZ.torn0)) { const p = proj(1, cam, KCX + 60, KCY - 470); g += T(p.x + 6 * Math.sin(t * 2), p.y - 16 * ((t * .7) % 1), 46, 'z z z', { fill: '#fff', sw: 6, op: .8 }); }
  // sparks from the coals to the razai hem
  { const a = proj(1, cam, KM.AX, KM.AY - 200), b = proj(1, cam, KCX + 130, KCY + 40); g += sparks24(a.x, a.y, b.x, b.y, seg(t, RZ.spark0, RZ.spark1 + .2), t, 10); }
  g += S.mid;
  // Baba + Officer Gill burst in through the door; Gill tips the sand balti over the razai and the angeethi
  const ent = eout(seg(t, RZ.enter0, RZ.enter1));
  if (t > RZ.enter0) {
    const gx = lerp(KM.doorX + 160, KM.AX + 230, ent), bx = lerp(KM.doorX + 300, KM.doorX - 40, ent), pour = seg(t, RZ.pour0, RZ.pour0 + .4) * (1 - seg(t, RZ.pour1, RZ.pour1 + .3));
    g += chAt(cam, bx, 1260, baba, { t, move: ent < 1 ? 'run' : (t > RZ.outK ? 'celebrate' : 'point'), mt: t, yaw: ent < 1 ? -Math.PI / 2 * .8 : -.5, expr: t > RZ.outK ? 'happy' : 'scared', speed: 1.3 }, 110);
    g += chAt(cam, gx, 1270, officer, { t, move: ent < 1 ? 'run' : (on('og3', t) ? 'shout' : 'present'), mt: t, yaw: ent < 1 ? -Math.PI / 2 * .8 : -.6, expr: on('og3', t) ? 'shout' : 'determined', amp: amp('OFFICER GILL'), speed: 1.2 });
    const bp = proj(1, cam, gx - 120, 1270 - 300 + 40 * pour); g += balti24(bp.x, bp.y, .7 * bp.s, -110 * pour, 1 - seg(t, RZ.pour1 - .2, RZ.pour1));
    if (pour > 0) { const tgt = proj(1, cam, KCX + 150, KCY + 110), tg2 = proj(1, cam, KM.AX, KM.AY - 200); const lip = proj(1, cam, gx - 190, 1270 - 360); const tt = t < (RZ.pour0 + RZ.pour1) / 2 ? tgt : tg2; g += sandPour(lip.x, lip.y, tt.x, tt.y, pour, t); }
  }
  // Susuman (with Dada Abu held overhead when carrying)
  if (!(s.op <= 0)) {
    let su = susuLight(sp.x, sp.y - 230 * sp.s, 330 * sp.s, .7, t);
    if (s.spin) { const p = proj(1, cam, s.x, s.y); su += tornado24(p.x, p.y - 160 * p.s, p.s * 1.1, t, tornK, proj(1.3, cam, KM.winX + KM.winW / 2, KM.winY + KM.winH / 2).x, proj(1.3, cam, KM.winX + KM.winW / 2, KM.winY + KM.winH / 2).y, tornK); }
    const flip = s.spin ? (Math.sin(t * 22) > 0 ? 1 : -1) : 1;
    su += susuFly(sp.x, sp.y, SSK * sp.s, t, { rot: s.rot, flip, armL: s.arms[0], armR: s.arms[1], look: s.look ? [8, -10] : [0, 0], shades: s.look ? 0 : 1, brow: s.look ? 1 : 0, mouth: ['q1', 'q2', 'q3'].some(i => on(i, t)) ? 'talk' : s.mouth, amp: amp('QASIM'), legL: -26 + 6 * Math.sin(t * 6), legR: 26 - 6 * Math.sin(t * 6), power: .9 });
    if (s.carry) { const lift = ease(clamp(s.carry)); const dp = proj(1, cam, lerp(KCX, s.x - 10, lift), lerp(KCY + 10, s.y - 470 * SSK + 40, lift)); const dg = dadaAbu({ x: dp.x, y: dp.y, s: lerp(1, .78, lift) * dp.s, t, move: 'sit', mt: 5, yaw: -.2, expr: t > RZ.exit0 ? 'surprised' : 'sleepy' }); su = lift < .7 ? dg + su : su + dg; }
    if (s.dash) su += `<path d="M${sp.x - 330 * sp.s},${sp.y - 420 * sp.s} L${sp.x - 60 * sp.s},${sp.y - 200 * sp.s}" stroke="${C.gold}" stroke-width="${26 * sp.s}" stroke-linecap="round" opacity=".5"/>`;
    g += `<g opacity="${(s.op ?? 1).toFixed(2)}">${su}</g>`;
  }
  // smoke gushing out of the window when it bursts open
  if (t > RZ.win && t < RZ.torn0) { const w = proj(1.3, cam, KM.winX + KM.winW / 2, KM.winY + KM.winH / 2); g += smokePuffs(w.x, w.y, t, 6, .9 * w.s, .8 * (1 - seg(t, 2, RZ.torn0)), -1); }
  if (t > RZ.outK - .3 && t < RZ.outK + 1.5) { const f = proj(1, cam, KCX + 150, KCY + 80); g += smokePuffs(f.x, f.y, t, 4, .5 * f.s, .7 * (1 - seg(t, RZ.outK + .5, RZ.outK + 1.5)), 1); }
  g += S.front + nightTint(.12);
  // FX + text
  g += puff(t, RZ.win - .03, .7, WIDE ? 1250 : 300, HY(380), 140, '#fff27a', 'DHADAAM!', 52);
  if (on('q1', t)) g += SH(560, hook2('MAIN AA GAYA!', t, LS('q1') + .1, HY(40), 104), 0);
  if (t > RZ.shake0 && t < RZ.shake1 + .5) g += SH(-600, hookBig('DADA ABU', 'UTHIYE!', t, RZ.shake0, RZ.shake0 + .3, HY()));
  if (t > RZ.torn0 && t < RZ.torn1) g += SH(560, hookBig('SUUSUU', 'TORNADO!', t, RZ.torn0 + .1, RZ.torn0 + .4, HY()), 0);
  if (t > RZ.torn0 + 1.8 && t < RZ.torn1) g += SH(-600, T(540, HY(330), 70, 'DHUAN BAHAR!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, RZ.torn0 + 1.8, RZ.torn0 + 2.1) }), 0);
  g += puff(t, RZ.flare - .02, .8, WIDE ? 1300 : 760, HY(560), 160, '#ff9a3a', 'FWOOSH!', 58, 6);
  if (on('k3', t, .1, .3)) g += SH(560, hookBig('RAZAI MEIN', 'AAG!', t, LS('k3') + .1, LS('k3') + .4, HY()), 0);
  if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.slow1 - .2, RZ.slow1)); g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#1a1a2a" opacity="${(.18 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k })); }
  if (on('q3', t, .1, .5)) g += SH(-560, hookBig('PEHLE DADA ABU,', 'RAZAI BAAD MEIN!', t, LS('q3') + .15, LS('q3') + 1.0, HY()), 0);
  g += puff(t, RZ.bolt - .02, .7, WIDE ? 1350 : 800, HY(420), 120, '#fff27a', 'KHATAK!', 48, 6);
  g += puff(t, RZ.exit0 + .2, .8, WIDE ? 1350 : 800, HY(300), 120, C.gold, 'SHOOOM!', 46, -6);
  if (on('og3', t, .1, .3)) g += SH(-560, hookBig('RET', 'DAALO!', t, LS('og3') + .2, LS('og3') + .5, HY()), 0);
  g += puff(t, RZ.outK - .05, 1.0, WIDE ? 1300 : 760, HY(560), 130, '#d9b779', 'PHUSSS!', 50, 6);
  if (t > RZ.outK + .4) g += SH(560, hook2('AAG BUJH GAYI!', t, RZ.outK + .4, HY(60), 104), 0);
  g += flash(t, -.01, .2, .4) + flash(t, RZ.win, .12, .4) + flash(t, RZ.flare, .12, .5, '#ffb04a') + flash(t, RZ.bolt, .1, .3);
  g = shake(g, Math.abs(t - RZ.win) < .25 ? .9 : (Math.abs(t - RZ.flare) < .3 ? .8 : (tornK > .5 ? .12 : (Math.abs(t - RZ.open) < .2 ? .4 : .03))), t);
  return g + capFor('rescue', t);
}

// ============ 6 AFTER — the aangan, fresh air: Dada Abu on the charpai (Susuman set him there — SHOOOM, gone), coughing awake: "Hain? Main to bas thodi
//   der aankh band kar raha tha!" — Baba: "Abbu, band kamre mein angeethi bahut khatarnaak hai!" — Latifa from next door with an armful of kambals: "Ye
//   lijiye, garam kambal! Angeethi ki zaroorat nahi!" — Officer Gill (the empty balti): "Band kamre mein angeethi kabhi mat jalao! Khidki khuli rakho!" —
//   "Main baaki gharon mein bhi dekhta hoon!" and off he goes with his torch ============
const CPX0 = 1280, CPY0 = 1112;
function E_after(t) {
  const da1 = on('da1', t, .1, .2), bb4 = on('bb4', t, .1, .2), lt1 = on('lt1', t, .1, .2), og4 = on('og4', t, .1, .2), og5 = on('og5', t, .1, .2);
  const cam = camKW(t, [[0, camA(1, 1280, 900, 1.0, 540, 960)], [LS('da1') - .2, camA(1, 1300, 880, 1.25, 540, 950), .7], [LS('bb4') - .3, camA(1, 1420, 900, 1.12, 540, 960), .7], [LS('lt1') - .5, camA(1, 1500, 910, 1.0, 540, 960), .9], [LS('og4') - .3, camA(1, 1250, 900, 1.08, 540, 960), .8], [LS('og5') - .2, camA(1, 1500, 920, .98, 540, 960), .8]]);
  const S = aangan24(t, cam, { smoke: .25 * (1 - seg(t, 0, 6)), doorOpen: 1, win: 1 });
  let g = S.back;
  // Dada Abu on the charpai, kambal arrives during lt1
  const blanket = ease(seg(t, LS('lt1') + 1.0, LS('lt1') + 1.8));
  g += at(1, cam, CPX0, CPY0 + 10, dadaAbu, { s: 1.0, t, move: 'sit', mt: 5, yaw: da1 ? .3 : -.2, expr: t < LS('da1') ? 'sleepy' : (da1 ? 'surprised' : 'happy'), amp: amp('DADA ABU'), pose: q => { if (da1) { q.armR.sw = -1.2 + .3 * Math.sin(t * 6); q.armR.el = .8; } else if (t > LE('og4')) { q.armR.sw = -2.2; q.armR.el = .4; } else if (t < LS('da1')) { q.head.pitch = .25 + .1 * Math.sin(t * 14); } } }, { w: 0 });
  if (blanket > 0) { const p = proj(1, cam, CPX0 + 10, CPY0 - 40 + 200 * (1 - blanket)); g += `<g opacity="${clamp(blanket * 1.5).toFixed(2)}">${kambal(p.x, p.y, .58 * p.s, t)}</g>`; }
  if (t < LS('da1') + .2) g += cough(t, .25, WIDE ? 1250 : 760, HY(560));
  // Baba kneeling-close, Mama + Sakina come back from the nalka
  g += chAt(cam, CPX0 + 330, 1250, baba, { t, move: bb4 ? 'talk' : (t < LS('bb4') ? 'scared' : 'listen'), mt: t, yaw: -.5, expr: bb4 ? 'neutral' : (t < LS('bb4') ? 'scared' : 'happy'), amp: amp('BABA') }, 110);
  const mIn = ease(seg(t, 1.0, 3.0));
  g += mamaAt(cam, 1.08, lerp(300, 820, mIn), 1196, { t, look: [14, -2], brow: .4, tilt: 3, blink: blink(t, 2.9) });
  g += chAt(cam, lerp(150, 980, mIn), 1236, sakina, { t, move: mIn > 0 && mIn < 1 ? 'walk' : 'idle', mt: t, yaw: mIn < 1 ? Math.PI / 2 * .7 : .2, expr: 'happy' });
  // Latifa from the gate with the kambals
  const lIn = eout(seg(t, LS('lt1') - 1.4, LS('lt1') + .1)), lx = lerp(2500, CPX0 + 560, lIn);
  if (lIn > 0) { g += chAt(cam, lx, 1236, latifa, { t, move: lIn < 1 ? 'walk' : (lt1 ? 'present' : 'idle'), mt: t, yaw: lIn < 1 ? -Math.PI / 2 * .7 : -.4, expr: 'happy', amp: amp('LATIFA') });
    if (blanket < .3) { const p = proj(1, cam, lx - 50, 1236 - 330); g += kambal(p.x, p.y, .45 * p.s, t, { fold: 1 }); } }
  // Officer Gill: out of the kamra with the empty balti, the lesson, then off to check the other houses
  const gOut = ease(seg(t, LE('og5') - .2, LE('og5') + 1.0)), gx = lerp(830, 2700, gOut);
  if (gOut < 1) { g += chAt(cam, gx, 1270, officer, { t, move: gOut > 0 ? 'walk' : (og4 ? 'talk' : (og5 ? 'point' : 'idle')), mt: t, yaw: gOut > 0 ? Math.PI / 2 * .7 : .4, expr: og4 ? 'determined' : 'happy', amp: amp('OFFICER GILL') });
    const bp = proj(1, cam, gx + 80, 1270 - 220); g += balti24(bp.x, bp.y, .55 * bp.s, 10, 0); }
  // a last gold sparkle trail where Susuman left (start of the scene)
  if (t < 1.2) { const p = proj(1, cam, CPX0 + 200, 700); for (let i = 0; i < 8; i++) { const u = seg(t, 0, 1.2), x = p.x + (i * 60 + 500 * u) * p.s, y = p.y - (i * 40 + 600 * u) * p.s; g += `<circle cx="${x}" cy="${y}" r="${10 * (1 - u)}" fill="${C.gold}" filter="url(#glow)"/>`; } }
  g += aanganHaze(t, .25 * (1 - seg(t, 0, 6))) + S.front + nightTint(.14);
  g += puff(t, .05, .8, WIDE ? 1350 : 820, HY(300), 120, C.gold, 'SHOOOM!', 46, -6);
  if (da1) g += SH(-560, hookBig('DADA ABU', 'THEEK HAIN!', t, LS('da1') + .6, LS('da1') + .9, HY()));
  if (bb4) g += SH(560, hookBig('BAND KAMRA +', 'ANGEETHI = KHATRA!', t, LS('bb4') + .5, LS('bb4') + 1.2, HY()));
  if (lt1) g += SH(-560, hookBig('GARAM', 'KAMBAL!', t, LS('lt1') + .6, LS('lt1') + .9, HY()));
  if (og4) g += SH(560, hookBig('KHIDKI', 'KHULI RAKHO!', t, LS('og4') + 2.0, LS('og4') + 2.4, HY()));
  if (t > LE('lt1') && t < LS('og4')) { const p = proj(1, cam, CPX0, 650); g += heart(p.x, p.y - 30 * Math.sin(t * 3), .8 * p.s); }
  return g + flash(t, -.01, .2, .35) + capFor('after', t);
}

// ============ 7 SECRET — Qasim strolls out of the WC: Mama: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Dada Abu (in the kambal): "Ek chhota sa
//   sunehra hero dhuan uda le gaya!" — Baba: "Qasim, tumne kuch dekha?" — "Achha? Mujhe to suusuu aayi thi!" — Sakina's wink: RAAZ SAFE! ============
function E_secret(t) {
  const a5 = on('a5', t, .1, .2), kn = on('kn', t), da2 = on('da2', t, .1, .2), bb5 = on('bb5', t, .1, .2), q6 = on('q6', t);
  const cam = camKW(t, [[0, camA(1.1, 1000, 900, 1.05, 540, 960)], [LS('kn') - .2, camA(1.1, 900, 900, 1.22, 540, 950), .6], [LS('da2') - .35, camA(1, 1300, 890, 1.18, 540, 950), .6], [LS('bb5') - .3, camA(1, 1350, 900, 1.12, 540, 955), .5], [LS('q6') - .3, camA(1.1, 950, 900, 1.25, 540, 950), .5], [LE('q6') - .1, camA(1.1, 1080, 900, 1.12, 540, 955), .6]]);
  const S = aangan24(t, cam, { doorOpen: 1, win: 1 });
  let g = S.back;
  g += at(1, cam, CPX0, CPY0 + 10, dadaAbu, { s: 1.0, t, move: 'sit', mt: 5, yaw: da2 ? -.3 : -.4, expr: 'happy', amp: amp('DADA ABU'), pose: q => { if (da2) { q.armL.sw = -1.6 + .4 * Math.sin(t * 5); q.armL.el = .6; } } }, { w: 0 });
  { const p = proj(1, cam, CPX0 + 10, CPY0 - 40); g += kambal(p.x, p.y, .58 * p.s, t); }
  g += chAt(cam, CPX0 + 330, 1250, baba, { t, move: bb5 ? 'talk' : 'listen', mt: t, yaw: -.5, expr: 'happy', amp: amp('BABA') }, 110);
  g += mamaAt(cam, 1.08, 820, 1196, { t, look: a5 ? [-14, 2] : [14, -2], brow: a5 ? 1 : .4, amp: amp('MAMA'), blink: blink(t, 2.8), tilt: a5 ? -4 : 3 });
  const end = t > LE('q6') - .1;
  g += chAt(cam, 990, 1236, sakina, { t, move: end ? 'present' : (bb5 ? 'scared' : 'idle'), mt: t, yaw: end ? .05 : -.4, expr: end ? 'wink' : (bb5 ? 'surprised' : 'smug'), amp: amp('SAKINA') });
  // Qasim out of the WC door, across to Mama
  const qOut = ease(seg(t, .1, LS('kn') - .1)), qd = lerp(1.3, 1.1, qOut), qx = lerp(WC.x + WC.w / 2, 600, qOut), qy = lerp(WC.base + 4, 1210, qOut);
  g += qAt(cam, qd, qx, qy, { t, flip: 1, look: kn ? [14, -4] : (q6 ? [12, -4] : [10, -2]), mouth: kn || q6 ? 'talk' : 'smirk', amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qOut > 0 && qOut < 1 ? walkK(t, 24) : 0, legR: qOut > 0 && qOut < 1 ? -walkK(t, 24) : 0, armR: 20, armL: kn ? 120 : (q6 ? 70 + 20 * Math.sin(t * 7) : 20), blink: blink(t) });
  g += S.front + nightTint(.14);
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (da2) g += hookBig('SUNEHRA', 'HERO!', t, LS('da2') + .9, LS('da2') + 1.2, HY());
  if (bb5) g += T(540, HY(60), 92, 'TUMNE DEKHA?', { fill: '#fff', shadow: C.red, op: seg(t, LS('bb5') + .3, LS('bb5') + .5) });
  if (q6 && t > LS('q6') + .5) g += hookBig('SUUSUU', 'BREAK!', t, LS('q6') + .5, LS('q6') + .8, HY());
  const wk = LE('q6') + .2;
  if (t > wk) g += puff(t, wk, 1.2, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'WINK!', 50, 6) + T(540, HY(80), 92, 'SHHH... RAAZ SAFE!', { fill: C.gold, shadow: '#000', op: clamp((t - wk) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 8 CLIFFHANGER — "AGLE EPISODE MEIN…": a sunny morning, the red cape blows off the roof clothesline and lands right in Mama's hands:
//   "Ye laal kapda kiska hai?!" (Ep 25 "Mama Ke Haath Mein Cape") ============
function E_cliff(t) {
  const D = sdur('cliff');
  const cam = { x: 120 + 30 * t, y: -40, z: 1.12 + .08 * t, px: 540, py: 900 };
  const S = aangan14(t, cam, { open: 0, glow: 0, win: 0, hive: null });
  let g = S.back;
  const land = .9, k = seg(t, 0, land);
  const mp = proj(1.08, cam, 720, 1196);
  g += mamaAt(cam, 1.08, 720, 1196, { t, look: t > land ? [6, -12] : [10, -16], brow: 1, amp: amp('MAMA'), tilt: t > land ? -6 : 0, blink: 0 });
  const cx = lerp(1400, mp.x + 60, ease(k)), cy = lerp(-100, mp.y - 220 * mp.s, k) + 80 * Math.sin(k * Math.PI);
  g += cape24(cx, cy, .5 * mp.s, lerp(40, 0, k) + (t > land ? 6 * Math.sin(t * 6) : 0), t);
  if (t > land) g += `<g transform="translate(${mp.x + 200 * mp.s},${mp.y - 640 * mp.s})">${burst(0, 0, 90 * back(seg(t, land, land + .25)), '#fff', '?!', 70, 6, 1)}</g>`;
  g += S.front + vig(.35);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += SH(560, `<g transform="translate(540,${HY(330)}) scale(${back(seg(t, 1.3, 1.6))}) rotate(3)">${T(0, 0, 96, 'RAAZ KHATRE MEIN!', { fill: '#fff', shadow: C.red, sw: 10 })}</g>`);
  g = shake(g, t < .3 ? .6 : (Math.abs(t - land) < .15 ? .4 : .05), t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 9 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina + Dada Abu in his kambal ============
const NV = 4.1;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 80, 'BAND KAMRE MEIN ANGEETHI', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 84, 'MAT JALAO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 176, 56, 'khidki khuli rakho', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 110 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + dadaAbu({ x: x + 140 * s, y, s: .95 * s, t, move: 'wave', mt: t + 1, yaw: -.2, expr: 'happy' });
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 24 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += angeethi(250, 520, 1.1, .3) + angeethi(560, 520, 1.1, .3, { flare: 1 }) + angeethi(860, 520, 1.1, .3, { out: 1 }) + lab(250, 600, 'angeethi') + lab(560, 600, 'flare') + lab(860, 600, 'sand');
  g += laaltain(200, 700, 1, .2) + lab(200, 1000, 'laaltain') + balti24(480, 980, 1.2) + lab(480, 1040, 'ret ki balti') + kambal(820, 900, 1, 0, { fold: 1 }) + lab(820, 1040, 'kambal');
  g += kambal(260, 1500, .9, 0) + flame24(560, 1500, 1.2, .3, 1) + cape24(840, 1250, .9, 0, .3) + lab(560, 1600, 'flame') + lab(840, 1600, 'cape');
  return g;
}
