// ======================= EPISODE 22 — "Sakina Ki Diary" (scenes) =======================
// A dust-storm afternoon in the dhalaan gali. A gust rips the page "QASIM = SUSUMAN!" out of Sakina's diary: it nearly lands in Mama's hands, sticks on
// Dada Abu's newspaper, is half read aloud by Zahra Miss and then catches on the chai dhaba's hanging signboard, whose rope is fraying above Basim.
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
const SH = (dx, g, dy = 0) => g && WIDE ? `<g transform="translate(${dx},${dy})">${g}</g>` : g;   // 16:9 only: move a text block to the side so it never covers the action
const flash = (t, a, d = .25, op = .5, col = '#fff') => t > a && t < a + d ? `<rect width="1080" height="1920" fill="${col}" opacity="${(op * (1 - (t - a) / d)).toFixed(2)}"/>` : '';
const puff = (t, a, d, x, y, r, col, txt, size, rot = -6) => t > a && t < a + d ? `<g transform="translate(${x},${y}) scale(${back(seg(t, a, a + .22))})">${burst(0, 0, r, col, txt, size, rot, 1 - seg(t, a + d - .3, a + d))}</g>` : '';

// ---------------- world timing ----------------
const RZ = { in0: 2.2, in1: 3.2, snap1: 5.2, slow0: 5.4, catch1: 7.45, foot: 9.75, loose: 11.8, cutP: 12.2, cutB: 14.95, snap2: 17.35, amIn: 18.3, baans: 22.5, free: 23.55, off: 24.5, mama: 25.4, pk: 29.35, flip0: 30.5, flip1: 31.0, throwB: 31.3, splash: 31.75, sorry: 38.0, give: 41.2, dh: 43.15 };
const R0 = () => S0('rescue');
const AL = id => L(id).abs, AE = id => L(id).abs + L(id).d;
// the signboard through the episode
function bState(abs) {
  const r = R0(), t = abs - r, sway = (k = 1) => k * (3.2 * Math.sin(abs * 1.9) + 1.6 * Math.sin(abs * 4.3));
  const warn = seg(abs, AE('b1'), AL('l1') + .5);
  if (t < RZ.snap1) return { x: SITE.dh + 8 * Math.sin(abs * 1.9), H: BH0, a: sway(1 + .8 * warn), rl: 1, rr: 1, fray: .35 + .65 * seg(abs, AL('l1') - .6, r + RZ.snap1) };
  if (t < RZ.catch1) { const u = seg(t, RZ.snap1, RZ.catch1), k = t < RZ.slow0 ? u * .6 : u * u * .9 + .1 * u; return { x: SITE.dh - 14 * k, H: BH0 - 185 * k, a: lerp(2, 27, clamp(k * 1.15)), rl: 1, rr: 0, fray: 1 }; }
  const tr = t > RZ.catch1 && t < RZ.free ? 3 * Math.sin(t * 31) : 0;
  if (t < RZ.snap2) { const k = ease(seg(t, RZ.catch1 + .1, RZ.catch1 + 1.2)), h = 1 - eout(seg(t, RZ.catch1, RZ.catch1 + .2)); return { x: SITE.dh - 14, H: lerp(BH0 - 185, BH0 - 120, k) - 14 * (1 - h) * (1 - k) + tr, a: lerp(27, 7, k) + .5 * Math.sin(t * 23), rl: 1, rr: 0, fray: 1 }; }
  if (t < RZ.baans) { const k = eout(seg(t, RZ.snap2, RZ.snap2 + .3)), s = ease(seg(t, RZ.snap2 + .4, RZ.baans)); return { x: SITE.dh - 14, H: BH0 - 120 - 85 * k - 50 * s + tr, a: lerp(7, 0, k) + 1.2 * Math.sin(t * 19), rl: 0, rr: 0, fray: 1 }; }
  const k = ease(seg(t, RZ.baans, RZ.free)); return { x: SITE.dh - 14, H: BH0 - 255 + 75 * k + tr * (1 - k), a: 0, rl: 0, rr: 0, fray: 1 };
}
// the page through the episode: { x, H (height above the feet line at x), rot, s, stuck }
function pKeys() {
  const r = R0(), w = S0('why');
  return [[0, 430, 330], [1.7, 560, 420], [3.7, 690, 470], [AE('a0') - .15, 735, 500], [AE('a0') + .3, 830, 900], [AE('k1') - .4, 1040, 700], [w + .5, SITE.dada + 6, 292, 1], [AE('da2') + .05, SITE.dada + 6, 292], [AE('da2') + .55, 1500, 780], [AL('z1') - .3, SITE.zahra + 64, 470, 1], [AE('z1') + .05, SITE.zahra + 64, 470], [AE('z1') + .55, 1850, 860], [AE('b1') + .55, SITE.dh - 170, BH0 - 190, 2], [r + RZ.loose, SITE.dh - 170, BH0 - 190], [r + RZ.loose + .7, 2000, 760], [r + RZ.cutP, 1850, 640], [r + RZ.cutB, 1640, 600], [r + RZ.mama, 1420, 640], [r + RZ.pk - .7, 1150, 560], [r + RZ.pk, 1058, 150, 1], [r + 99, 1058, 150]];
}
let _pk = null;
function pageAt(abs) {
  const K = _pk || (_pk = pKeys()); let i = 0; while (i < K.length - 2 && abs >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], u = seg(abs, a[0], b[0]), k = ease(u), stuck = a[3] || 0;
  if (stuck === 2) { const B = bState(abs), q = B.a * Math.PI / 180, lx = -170, ly = BHALF + 66; const wx = B.x + lx * Math.cos(q) - ly * Math.sin(q), wy = BDY(B.H) + lx * Math.sin(q) + ly * Math.cos(q); return { x: wx, y: wy, rot: B.a + 7 * Math.sin(abs * 9), s: .62, stuck: 2 }; }
  const x = lerp(a[1], b[1], k), H = lerp(a[2], b[2], k), mv = stuck ? 0 : 1, near = Math.min(seg(abs, a[0], a[0] + .3), 1 - seg(abs, b[0] - .25, b[0]));
  const fl = mv * (b[3] || a[3] ? near : 1);
  return { x, y: laneY(x, H) + 34 * Math.sin(abs * 4.1) * fl, rot: stuck ? 3 * Math.sin(abs * 13) : (26 * Math.sin(abs * 4.7) + 12 * Math.sin(abs * 7.9)) * (fl * .85 + .15), s: stuck ? .72 : .86, stuck };
}
const pagePt = cam => { const p = pageAt(ABS), q = proj(1, cam, p.x, p.y); return { x: q.x, y: q.y, s: p.s * q.s, rot: p.rot, stuck: p.stuck }; };
const drawPage = (cam, t, o = {}) => { const p = pagePt(cam); return page22(p.x, p.y, p.s * (o.k || 1), p.rot, t, Object.assign({ flat: p.stuck ? 1 : 0 }, o)); };
// small round inset that follows the flying page in the gali (with Mama near it)
function pageInset(t, k, cx, cy, r, label, id, o = {}) {
  if (k <= 0) return '';
  const p = pageAt(ABS), ic = camF(o.wx ?? p.x - 20, o.z || .46, cy + (o.dy ?? 130), cx), A = aandhi(t, ic);
  let sub = A.back; if (o.who) sub += o.who(ic); sub += drawPage(ic, t, { k: 1.35 });
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 1 COLD OPEN (0 s) — the page "QASIM = SUSUMAN!" already flying down the dusty gali straight at Mama (Ep 21 flash) — Sakina:
//   "Mera page! Pakdo!" — Qasim: "Baaji! Usmein to hamara raaz likha hai!" — Mama reaches for it: "Arre! Ye kaisa kaagaz hai?" — WHOOSH, a gust
//   throws it over her head — Sakina: "Mama ne padh liya to sab khatam!" ============
function E_cold(t) {
  const D = sdur('cold'), k0 = on('k0', t), q0 = on('q0', t, .1, .2), a0 = on('a0', t, .1, .2), k1 = on('k1', t, .1, .3), gust = LE('a0') - .15;
  const cam = camK(t, [[0, [560, 1.12, 1290, 560]], [.1, [590, 1.2, 1300, 540], 1.5], [LS('q0') - .2, [450, 1.12, 1300, 540], .7], [LS('a0') - .35, [740, 1.22, 1310, 560], .6], [gust, [800, .92, 1320, 520], .5], [LS('k1') - .2, [560, 1.3, 1330, 560], .6]]);
  const A = aandhi(t + 5.2, cam);
  let g = A.back;
  // Dada Abu far right with his newspaper (ready for the next beat)
  g += dadaSeat(cam, t, {});
  // Mama: shades her eyes from the dust, then reaches for the page, jumps
  const reach = seg(t, LS('a0') - .2, LS('a0') + .3), jump = t > gust && t < gust + .6 ? -70 * Math.sin(seg(t, gust, gust + .6) * Math.PI) : 0;
  g += mamaL(cam, SITE.mama + 20 * Math.sin(t * .8), { t, look: t < gust ? [-14, -8] : [14, -14], brow: a0 ? 1 : .6, amp: amp('MAMA'), blink: t < LS('a0') - .4 ? .6 + .3 * Math.sin(t * 9) : blink(t, 2.8), tilt: -5 * reach + (jump ? 8 : 0) }, jump);
  // Sakina running with the open diary, Qasim behind
  const run = t < LS('k1') - .3, sx = lerp(SITE.sak0, 470, ease(seg(t, 0, 4.2))), qx = lerp(-90, 270, ease(seg(t, 0, 3.8)));
  const dd = walkK(t, 28), mv = t < 3.9;
  g += Q(cam, qx, { t, look: q0 ? [12, -8] : [14, -8], mouth: q0 ? 'shout' : 'o', amp: amp('QASIM'), brow: 1, legL: mv ? dd : 0, legR: mv ? -dd : 0, armL: mv ? 60 + 20 * Math.sin(t * 14) : 150, armR: q0 ? 130 : (mv ? 60 - 20 * Math.sin(t * 14) : 150), tilt: 5, blink: 0 }, { w: 110 }, mv ? -12 * Math.abs(Math.sin(t * 14)) : 0);
  g += onLane(1, cam, sx, sakina, { s: SKR, t, move: k0 && t > .5 ? 'run' : (t < 4.2 ? 'run' : (k1 ? 'holdHead' : 'scared')), mt: t, yaw: t < 4.2 ? Math.PI / 2 * .75 : (k1 ? -.25 : .5), expr: k0 ? 'shout' : 'scared', amp: amp('SAKINA'), speed: 1.2 }, { w: 100 });
  if (t < 4.2) { const p = hp(cam, sx - 66, 250); g += diaryBook(p.x, p.y, .62 * p.s, -14 + 10 * Math.sin(t * 12)) + dust(footY(cam, sx - 60).x, footY(cam, sx).y, (t * 2.6) % 1, 5, 50); }
  g += drawPage(cam, t, { face: t > 4.4 && t < gust ? Math.cos((t - 4.4) * 5) : 1 });
  if (t < 2.2) { const p = pagePt(cam); g += marker(p.x, p.y, 200 * p.s / .86, t, C.red, ''); }
  g += A.front;
  if (t > gust) g += speed(540, 700, 1, .8 * (1 - seg(t, gust + .5, gust + .9)), 6);
  g += hook0('RAAZ', 'UDD GAYA!', t, 2.3);
  if (q0) g += hookBig('HAMARA', 'RAAZ!', t, LS('q0') + .9, LS('q0') + 1.2, HY());
  if (a0 && t < gust) g += hookBig('MAMA', 'PADH LEGI?!', t, LS('a0') + .5, LS('a0') + .8, HY());
  g += SH(-560, nearMiss(1, t, gust + .15, HY(60)));
  if (k1 && t > LS('k1') + 1.0) g += hookBig('TO SAB', 'KHATAM!', t, LS('k1') + 1.0, LS('k1') + 1.25, HY());
  g += flash(t, -.01, .2, .1) + flash(t, gust, .2, .3);
  g = shake(g, t < .3 ? .9 * (1 - t / .3) : (Math.abs(t - gust) < .2 ? .7 : .05), t);
  return g + capFor('cold', t);
}
// Dada Abu on his charpai with the newspaper; his glasses are pushed up on his forehead
function dadaSeat(cam, t, o = {}) {
  const y = G(SITE.dada) + 46, c = layer(1, cam, charpaiLane(SITE.dada));
  const p = proj(1, cam, SITE.dada, y - 126), s = p.s;
  let g = c + dadaNG(Object.assign({ x: p.x, y: p.y, s: 1.0 * s, t, move: 'sit', mt: 5, yaw: -.12, expr: 'neutral', amp: 0 }, o));
  const hx = p.x + (o.gx || 0) * s, hy = p.y - (o.gy || 462) * s;
  g += chashma(hx, hy, .62 * s, o.grot || 0, 0);
  if (!o.noPaper) g += akhbar(p.x - 8 * s + 4 * Math.sin(t * 9), p.y - 128 * s, .82 * s, 2 * Math.sin(t * 7), t);
  return g;
}

// ============ 2 WHY — the page slaps onto Dada Abu's newspaper: "Hain? Akhbar mein ye kaisi khabar hai?" … "Mera chashma kahan hai?" (they are on
//   his forehead) — gust → into Zahra Miss's hands: "Qasim… barabar… Su…" — gust! → it catches on the dhaba's board; Basim: "Main pakadta hoon!"
//   climbs the bench — the rope frays — Latifa: "Basim! Upar dekho! Board hil raha hai!" ============
function E_why(t) {
  const D = sdur('why'), da1 = on('da1', t, .1, .2), da2 = on('da2', t, .1, .2), z1 = on('z1', t, .1, .15), b1 = on('b1', t, .1, .2), l1 = on('l1', t, .1, .3);
  const gA = LE('da2') + .02, gB = LE('z1') + .02, cZ = gA + .5, cB = LS('b1') - .25;
  let cam;
  if (t < cZ) cam = camK(t, [[0, [SITE.dada - 40, 1.02, 1320, 560]], [.4, [SITE.dada - 10, 1.3, 1350, 560], .6], [LS('da2') - .2, [SITE.dada - 10, 1.5, 1380, 560], .7], [gA - .1, [SITE.dada + 90, 1.05, 1330, 560], .4]]);
  else if (t < cB) cam = camK(t, [[cZ, [SITE.zahra - 70, 1.02, 1320, 540]], [cZ + .05, [SITE.zahra - 30, 1.22, 1340, 540], 1.6], [gB - .05, [SITE.zahra + 60, .95, 1320, 540], .4]]);
  else cam = camK(t, [[cB, [SITE.dh - 60, .8, 1360, 540]], [cB + .05, [SITE.dh - 30, .86, 1380, 540], 2.2], [LS('l1') - .3, [SITE.dh + 70, .8, 1370, 560], .8], [LE('l1') - .9, [SITE.dh - 10, .95, 1440, 540], 1.6]]);
  const A = aandhi(t + 9.4, cam);
  let g = A.back;
  const B = bState(ABS);
  g += layer(1, cam, boardSvg(B, t) + (t > cB - .5 ? benchSvg() : benchSvg()));
  g += mamaL(cam, 740, { t, look: [14, -6], brow: .8, blink: blink(t, 2.8), tilt: 4 * Math.sin(t * 2) });
  // Dada Abu
  g += dadaSeat(cam, t, { move: da1 || da2 ? 'talk' : 'sit', mt: da1 || da2 ? t : 5, pose: q => { q.legL.sw = q.legR.sw = 1.5; q.legL.kn = q.legR.kn = 1.5; }, yaw: -.12, expr: da2 ? 'thinking' : (t < gA ? 'surprised' : 'shout'), amp: amp('DADA ABU') });
  // Qasim + Sakina chase the page from spot to spot
  const run1 = ease(seg(t, 0, 1.0)), run2 = ease(seg(t, gA, gA + 1.1)), run3 = ease(seg(t, gB, gB + 1.6)), moving = (t < 1.0) || (t > gA && t < gA + 1.1) || (t > gB && t < gB + 1.6);
  const sx = 820 + 290 * run1 + 370 * run2 + 400 * run3, qx = sx - 170, dd = walkK(t, 30);
  g += onLane(1, cam, sx, sakina, { s: SKR, t, move: moving ? 'run' : (z1 ? 'holdHead' : 'scared'), mt: t, yaw: moving ? Math.PI / 2 * .8 : .55, expr: 'scared', speed: 1.3 }, { w: 100 });
  g += Q(cam, qx, { t, look: [14, -8], mouth: 'o', brow: 1, legL: moving ? dd : 0, legR: moving ? -dd : 0, armL: moving ? 60 + 25 * Math.sin(t * 15) : 150 * (z1 ? 1 : .2), armR: moving ? 60 - 25 * Math.sin(t * 15) : 150 * (z1 ? 1 : .2), blink: blink(t), tilt: moving ? 6 : 0 }, { w: 110 }, moving ? -12 * Math.abs(Math.sin(t * 15)) : 0);
  // Zahra Miss: books under her arm, the page lands in her hand
  const zgot = t > LS('z1') - .35 && t < gB;
  g += onLane(1, cam, SITE.zahra, zahra, { s: SKR, t, move: zgot ? 'holdPhone' : (t > gB && t < gB + 1.5 ? 'holdHead' : 'scared'), mt: t, yaw: zgot ? .35 : .5, expr: z1 ? 'thinking' : (t > gB ? 'surprised' : 'scared'), amp: amp('ZAHRA MISS') }, { w: 100 });
  // Latifa at the dhaba
  g += onLane(1, cam, SITE.lat, latifa, { s: SKR, t, move: l1 ? 'point' : 'scared', mt: t, yaw: l1 ? -.7 : -.4, expr: l1 ? 'shout' : 'scared', amp: amp('LATIFA') }, { w: 100 });
  // Basim runs to the bench, hops on, stretches for the page
  if (t > cB - .4) g += basimBench(cam, t, { run: seg(t, cB - .2, LE('b1') + .35), hop: seg(t, LE('b1') + .35, LE('b1') + .8), talk: b1 });
  g += drawPage(cam, t, {});
  g += A.front;
  if (t < .9) g += puff(t, .45, 1.0, WIDE ? 1180 : 760, HY(300), 130, '#fff', 'CHAPAK!', 48);
  if (da1) g += hookBig('AKHBAR MEIN', 'RAAZ?!', t, LS('da1') + 1.0, LS('da1') + 1.3, HY());
  if (da2 && t > LS('da2') + .3) { const p = proj(1, cam, SITE.dada, G(SITE.dada) + 46 - 126 - 470); g += SH(-600, T(540, HY(60), 78, 'CHASHMA MAATHE PAR!', { fill: C.gold, shadow: C.red, op: seg(t, LS('da2') + .3, LS('da2') + .5) })) + `<path d="M${p.x + 190},${p.y - 70} Q${p.x + 130},${p.y - 90} ${p.x + 74},${p.y - 16}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M${p.x + 60},${p.y + 4} l4,-46 34,30z" fill="#fff"/>`; }
  g += SH(-560, nearMiss(2, t, gA + .05, HY(60)));
  if (z1) g += T(540, HY(60), 110, ['QASIM...', 'QASIM = ...', 'QASIM = SU...'][t < LS('z1') + .9 ? 0 : (t < LS('z1') + 1.9 ? 1 : 2)], { fill: '#fff', shadow: C.red, op: seg(t, LS('z1'), LS('z1') + .15) });
  g += SH(-560, nearMiss(3, t, gB + .05, HY(60)));
 
  if (t > LS('l1') - .8) {
    const k = seg(t, LS('l1') - .8, LS('l1') - .5), cx = WIDE ? 1380 : 850, cy = WIDE ? VY0 + 360 : 640, r = 170;
    const sub = `<rect x="${cx - 200}" y="${cy - 200}" width="400" height="400" fill="#4d7f8f"/>${windCurls(t, 3, .5, 9)}<g transform="translate(${cx},${cy}) rotate(${4 * Math.sin(t * 5)})"><path d="M0,-200 V-20 M0,24 V200" stroke="${C.ink}" stroke-width="64"/><path d="M0,-200 V-20 M0,24 V200" stroke="#e9cf98" stroke-width="50"/>${[-5, -3, -1, 1, 3, 5].map(i => `<path d="M${i * 7},-24 q${i * 8},${-14 + 5 * Math.sin(t * 18 + i)} ${i * 14},${-34} M${i * 7},26 q${i * 8},14 ${i * 13},${34 + 5 * Math.sin(t * 16 + i)}" stroke="#c9a25a" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}<path d="M-6,-26 V30 M8,-26 V30" stroke="#e9cf98" stroke-width="${(9 - 5 * seg(t, LS('l1'), D)).toFixed(1)}"/></g>`;
    g += inset(cx, cy, r * back(k), sub, 'insRope') + T(cx, cy + r + 52, 46, 'RASSI KAT RAHI!', { fill: '#fff', shadow: C.red, op: k });
  }
  if (l1) g += SH(-620, hookBig('BOARD', 'HIL RAHA!', t, LS('l1') + 1.3, LS('l1') + 1.6, HY()));
  g += flash(t, cZ, .15, .35) + flash(t, cB, .15, .35) + flash(t, gA, .15, .3) + flash(t, gB, .15, .3);
  g = shake(g, Math.abs(t - .5) < .15 ? .4 : (l1 ? .12 : .03), t);
  return g + capFor('why', t);
}
// Basim: running in from the left, hopping on the bench, stretching up on his toes
function basimBench(cam, t, o = {}) {
  const run = ease(o.run ?? 1), hop = o.hop ?? 1, bx = lerp(BENCH.x - 560, BENCH.x - 60, run), up = BENCH.h - 8, dy = -up * ease(hop) - 110 * Math.sin(clamp(hop) * Math.PI);
  const mv = run < 1 ? 'run' : (hop < 1 ? 'jump' : 'celebrate');
  return onLane(1, cam, bx, basim, { s: SKR, t, move: o.move || (o.talk && run < .9 ? 'run' : mv), mt: t, yaw: run < 1 ? Math.PI / 2 * .75 : .1, expr: o.expr || (hop < 1 ? 'happy' : 'determined'), amp: amp('BASIM'), speed: 1.3 }, { w: 90, h: -dy }, dy);
}

// ============ 3 GAG — Mama marches down the lane to look at the paper; "Mama! Suusuu aayi hai!" → "Phir se?! Abhi to gaye the!" (14 BAAR) → "Ruko!
//   Pehle main wo kaagaz dekhti hoon!" → Sakina: "Mamaaa… meri aankh mein mitti chali gayiii…" (fountain tears) → "Achha achha, ro mat! Idhar
//   dikhao!" — Mama blows in her eye, her back to the page → wink → "Jaa jaldi!" → Qasim zips off ============
function E_gag(t) {
  const D = sdur('gag'), qs = on('qs', t), pf = on('pf', t), a2 = on('a2', t, .1, .2), k2 = on('k2', t, .1, .3), a4 = on('a4', t), jj = on('jj', t);
  const k1s = LS('k2'), a4s = LS('a4');
  const cryK = seg(t, k1s - .1, k1s + .4) * (1 - seg(t, a4s + .6, a4s + 1.1)), near = seg(t, a4s + .1, a4s + .9), grin = t > LE('a4') + .05;
  const zip = seg(t, LE('jj') - .05, LE('jj') + .8);
  const MX0 = 900, QX = 730, SX = 1195;
  let cam = camF(QX + 70, 1.2, 1350, 540);
  cam = lerpCam(cam, camF(QX + 190, 1.34, 1370, 540), ease(seg(t, LS('a2') - .2, LS('a2') + .4)) * (1 - ease(seg(t, k1s - .3, k1s + .3))));
  cam = lerpCam(cam, camF(SX - 60, 1.42, 1380, 540), ease(seg(t, k1s - .3, k1s + .4)) * (1 - ease(seg(t, LE('jj') - .7, LE('jj') + .1))));
  cam = lerpCam(cam, camF(QX + 170, .98, 1340, 540), ease(seg(t, LE('jj') - .7, LE('jj') + .1)));
  const A = aandhi(t + 25.5, cam);
  let g = A.back + dadaSeat(cam, t, { expr: 'thinking' });
  // Mama: turns to Qasim, marches towards the dhaba, then bends to Sakina
  const mx = lerp(lerp(MX0, 1000, ease(seg(t, LS('a2') + .5, LE('a2')))), SX - 175, ease(near));
  g += mamaL(cam, mx, { t, look: pf ? [-14, 0] : (a2 ? [14, -8] : (cryK > .2 || near > 0 ? [16, 2] : [-14, -4])), brow: pf || a2 ? 1 : .6, amp: amp('MAMA'), tilt: pf ? -6 : (near > 0 ? 13 : 0), blink: blink(t, 2.7) });
  // Sakina
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: cryK > .1 && !grin ? 'cry' : (jj ? 'thumbsUp' : 'idle'), mt: t, yaw: jj ? -.1 : -.45, expr: cryK > .1 && !grin ? 'cry' : (grin ? 'wink' : 'neutral'), amp: amp('SAKINA') }, { w: 100 });
  g += cryFx(cam, SX, t, cryK);
  if (near > .9 && !grin) { const p = hp(cam, SX - 90, 400); for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; g += `<path d="M${p.x + u * 50 * p.s},${p.y + (i - 1) * 16} q16,-8 34,0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${(1 - u).toFixed(2)}"/>`; } }
  // Qasim
  const dd = Math.sin(t * 16);
  let qx = QX; if (zip > 0) qx = lerp(QX, -330, eout(zip) * .9 + zip * .1);
  if (zip < .97) g += `<g opacity="${(1 - seg(zip, .8, .97)).toFixed(2)}">` + Q(cam, qx, { t, flip: zip > 0 ? -1 : 1, look: qs ? [12, -6] : [12, -2], mouth: qs ? 'wobble' : (jj ? 'grin' : 'wobble'), amp: amp('QASIM'), brow: .9, tilt: zip === 0 ? 6 * dd : 0, legL: zip > 0 ? walkK(t, 32) : 16 + 6 * dd, legR: zip > 0 ? -walkK(t, 32) : -16 + 6 * dd, armL: zip > 0 ? 150 : 6, armR: zip > 0 ? 150 : 6, blink: blink(t) }) + '</g>';
  if (zip > 0 && zip < .9) { const p = footY(cam, qx); g += speed(p.x + 40, p.y - 150 * p.s, -1, .8, 5) + dust(p.x + 80, p.y, zip, 6, 70); }
  g += A.front;
  g += tally22(14, 'AAJ SUUSUU BREAK:', seg(t, LS('pf') + .2, LS('pf') + .5) * (1 - seg(t, LE('pf') + .2, LE('pf') + .4)));
  if (a2) g += hookBig('PEHLE', 'WO KAAGAZ!', t, LS('a2') + .7, LS('a2') + 1.0, HY());
  if (k2) g += SH(-560, `<g transform="translate(540,${HY(30)}) scale(${back(seg(t, k1s, k1s + .3))})">${burst(0, 0, 220, '#7fd0ff', 'BUAAAA!', 88, 6, 1)}</g>` + T(540, HY(250), 58, 'CRYING GIRL ON DUTY!', { fill: '#fff', shadow: '#2f7fd6', op: clamp((t - k1s - .4) * 4) }));
  if (cryK > .2 && !grin) g += violin(150, HY(380), t, cryK);
  if (a4) g += hookBig('AANKH MEIN', 'MITTI!', t, a4s + .4, a4s + .7, HY());
  if (grin && t < LE('jj') + .3) g += T(540, HY(60), 74, 'PLAN KAMYAAB!', { fill: C.gold, shadow: C.red, op: seg(t, LE('a4') + .1, LE('a4') + .35) });
  const ik = seg(t, .3, .7) * (1 - seg(t, k1s - .5, k1s - .1));
  g += dhabaInset(t, ik, WIDE ? 1380 : 850, WIDE ? VY0 + 400 : 660, 165, 'BASIM KHATRE MEIN!', 'insG');
  return g + capFor('gag', t);
}
// cut-away: Basim stretching on the bench under the swaying board
function dhabaInset(t, k, cx, cy, r, label, id) {
  if (k <= 0) return '';
  const ic = camF(SITE.dh - 30, .34, cy + 150, cx), A = aandhi(t, ic);
  const sub = A.back + layer(1, ic, benchSvg()) + basimBench(ic, t, {}) + layer(1, ic, boardSvg(bState(ABS), t)) + drawPage(ic, t, {});
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}

// ============ 4 POWER — the WC door in the aangan glows gold, FLUUSH, SUUSUU POWER bar, narrator line #1, SUUU-SUUU-MAN! ============
function E_power(t) {
  const nE = LE('n2'), q = LS('qp'), open = ease(seg(t, q - .45, q - .3)), glow = Math.max(seg(t, .15, nE), open);
  const cam = { x: 330, y: -40, z: lerp(.95, 1.32, ease(seg(t, 0, q - .4))) + .06 * open, px: 540, py: 900 };
  const S = aangan14(t, cam, { open, glow, win: 0, hive: null });
  let g = S.back + `<rect width="1080" height="1920" fill="url(#dustV)" opacity=".4"/>` + dustBand(t, cam, 1.1, 5, 900, 1200, .4, 3, 400, 500, 70);
  const dp = proj(1.3, cam, WC.x + WC.w / 2, 840);
  if (open > 0) g += shafts(dp.x, dp.y, -Math.PI / 2, 14, 1900, .5 * open, t * 3, '#fff6c8', .45, .05);
  if (open > 0) {
    const st = eout(seg(t, q - .3, q + .5)), hero = ease(seg(t, q, q + .3)), up = ease(seg(t, LE('qp') + .45, sdur('power')));
    const dd = lerp(1.3, .95, st);
    g += at(dd, cam, WC.x + WC.w / 2 - 40 * st, lerp(1080, 1240, st) - up * 1300, susu, { s: lerp(SQ, .78, st), t, power: open, cape: open, crown: seg(t, q, q + .3), shades: seg(t, LE('qp') + .1, LE('qp') + .4), armR: lerp(20, 165, hero), fistR: hero > .4, armL: lerp(20, 40, hero), amp: amp('QASIM'), mouth: 'smirk', blink: blink(t, 3), legL: up > 0 ? -20 : 0, legR: up > 0 ? 14 : 0 }, { w: 120, h: up * 1300, op: 1.2 });
    if (up > 0) { const p = proj(dd, cam, WC.x + WC.w / 2, 1240 - up * 1300); g += speed(p.x, p.y + 120, 0, .7, 3); }
  }
  g += S.front + windLeaves(t, 6, 5);
  g = shake(g, (open > 0 && open < 1) ? 1 : (glow > .8 && open === 0 ? .3 : 0), t);
  if (t > .5 && t < 2.2) { const k = back(seg(t, .5, .8)); g += `<g transform="translate(540,640) scale(${k})">${burst(0, 0, 230, C.gold, 'FLUUSH!', 104, -8, 1 - seg(t, 1.9, 2.2))}</g>`; }
  const p = ease(seg(t, .7, nE)), by = WIDE ? VY0 + 60 : 150;
  if (t > .6 && open < 1) g += powerBar(p, by, seg(t, .6, .8) * (1 - open));
  if (t > 1.4 && open === 0) g += dhabaInset(t, seg(t, 1.4, 1.7), WIDE ? 1380 : 830, WIDE ? VY0 + 600 : 1000, 170, 'BOARD GIRNE WALA!', 'insP');
  if (t > q) { const k = back(seg(t, q, q + .3)); g += `<g transform="translate(540,${HY(60)}) scale(${lerp(2.2, 1, clamp(k))}) rotate(-4)" opacity="${clamp(k * 2)}"><rect x="-460" y="40" width="920" height="40" rx="20" fill="${C.red}" transform="skewX(-20)"/>${T(0, 40, 138, 'SUUU-SUUU-MAN!', { shadow: C.red, sw: 12, ls: 2 })}</g>`; }
  return g + capFor('power', t);
}

// ============ 5 RESCUE ============
//  Basim on his toes: "Bas… page haath aane wala hai!" · Susuman swoops in: "Basim! Board ke neeche se hato!" · 5.2 TADAAK, the right rope snaps and the
//  board swings down at Basim — Latifa: "Rassi toot gayi!" (slow-mo) · 7.45 DHAPP, he catches it — "Pakad liya! Basim, bhaago!" — but: "Mera pair phans
//  gaya!" (his foot is between the bench slats) · 11.8 the wind TURNS and the page tears loose — Sakina: "Page Mama ke paas jaa raha hai!" — he looks at
//  the page, then at Basim: "Pehle Basim… raaz baad mein!" · ESCALATION 17.35: the second rope snaps, the whole board is on him, SUUSUU POWER drains ·
//  Ammar: "Main baans lagata hoon! Latifa, Basim ko nikalo!" · 23.55 the bamboos hold, Basim is free · up the lane Baba with a bucket: "Itni dhool?
//  Main paani chhidakta hoon!" — Mama catches the page: "Pakad liya! Dekhoon, kya likha hai…" — SPLAAASH: "Ye kya kiya? Sab kuch dhul gaya!" ·
//  Sakina: "Mama, wo meri diary ka page tha…" — "Achha? Maaf karna beta! Kisi ki diary bina pooche nahi padhte!" · Ammar's board lesson ============
const SS = .66, REACH = 468 * SS;
function underBoard(b, lx) { const q = b.a * Math.PI / 180; return { x: b.x + lx * Math.cos(q) - BHALF * Math.sin(q), H: b.H - (lx * Math.sin(q) + BHALF * Math.cos(q)) }; }
function susuPose(t) {   // lane x, feet height, pose of Susuman at the dhaba
  const b = bState(R0() + t), u = underBoard(b, 120), hold = { x: u.x, H: u.H - REACH };
  if (t < RZ.in1) { const k = eout(seg(t, RZ.in0, RZ.in1)); return { x: lerp(1250, 1850, k), H: lerp(1100, 330, k), rot: lerp(60, 8, k), arms: [160, 172], mouth: 'grin' }; }
  if (t < RZ.slow0) return { x: 1850, H: 330 + 16 * Math.sin(t * 4), rot: 0, arms: [30, 120 + 20 * Math.sin(t * 9)], mouth: 'talk' };
  if (t < RZ.catch1) { const k = ease(seg(t, RZ.slow0, RZ.catch1)); return { x: lerp(1850, hold.x, k), H: lerp(330, hold.H, k) - 130 * Math.sin(k * Math.PI), rot: 38 * Math.sin(k * Math.PI), arms: [150, 168], mouth: 'shout', dash: 1 }; }
  if (t < RZ.off) { const k = ease(seg(t, RZ.snap2, RZ.snap2 + .4)), c = underBoard(b, 30); return { x: lerp(hold.x, c.x, k), H: lerp(hold.H, c.H - REACH, k), rot: 0, arms: [172, 172], mouth: t > RZ.snap2 && t < RZ.baans ? 'wobble' : 'grin', hold: 1 }; }
  const k = ease(seg(t, RZ.off, RZ.off + .9)); return { x: lerp(hold.x - 90, 1500, k), H: lerp(hold.H, 1300, k), rot: -50 * k, arms: [170, 170], mouth: 'grin' };
}
function susuAtBoard(cam, t, amp1) {
  const s = susuPose(t), p = hp(cam, s.x, s.H), look = t > RZ.loose + .2 && t < LS('q3') + .35 ? [-14, -8] : [0, 0];
  const squash = (t > RZ.catch1 - .05 && t < RZ.catch1 + .5) ? .82 + .18 * seg(t, RZ.catch1, RZ.catch1 + .5) : (t > RZ.snap2 && t < RZ.snap2 + .6 ? .78 + .22 * seg(t, RZ.snap2, RZ.snap2 + .6) : 1);
  let g = susuLight(p.x, p.y - 230 * p.s, 330 * p.s, .7, t);
  g += susuFly(p.x, p.y, SS * p.s, t, { rot: s.rot, armL: s.arms[0], armR: s.arms[1], squash, look, shades: look[0] ? 0 : 1, brow: look[0] ? 1 : 0, mouth: amp1 ? 'talk' : s.mouth, amp: amp('QASIM'), legL: -26 + 6 * Math.sin(t * 6), legR: 26 - 6 * Math.sin(t * 6), power: .9 });
  if (s.dash) g += `<path d="M${p.x - 330 * p.s},${p.y + 60 * p.s} L${p.x - 60 * p.s},${p.y - 160 * p.s}" stroke="${C.gold}" stroke-width="${26 * p.s}" stroke-linecap="round" opacity=".5"/>`;
  if (t > RZ.snap2 && t < RZ.baans + .4) for (let i = 0; i < 4; i++) { const u = (t * 1.3 + i / 4) % 1; g += `<path d="M${p.x + (i - 1.5) * 70 * p.s},${p.y - 380 * p.s + u * 90} q10,20 0,30 q-10,-10 0,-30z" fill="#9adcff" stroke="#2f7fd6" stroke-width="2" opacity="${(1 - u).toFixed(2)}"/>`; }
  return g;
}
function E_rescue(t) {
  if ((t >= RZ.cutP && t < RZ.cutB)) return R_page(t);
  if (t >= RZ.mama && t < RZ.dh) return R_mama(t);
  return R_dhaba(t);
}
function R_dhaba(t) {
  const D = sdur('rescue'), after = t >= RZ.dh, b = bState(ABS), SLOW = t > RZ.slow0 && t < RZ.catch1, DX = SITE.dh;
  WDIR = t > RZ.loose ? -1 : 1;
  const cam = after ? camK(t, [[RZ.dh, [DX + 140, .8, 1360, 560]], [RZ.dh + .1, [DX + 190, .95, 1380, 560], 2.6]])
    : camK(t, [[0, [DX - 120, .86, 1390, 540]], [RZ.in0 - .2, [DX - 210, .76, 1370, 540], .8], [RZ.snap1 - .2, [DX - 20, .84, 1400, 540], .5], [RZ.slow0 + .3, [DX + 10, .98, 1440, 540], 1.6], [RZ.catch1 + .3, [DX - 20, .84, 1390, 540], .7],
      [LS('b3') - .35, [DX - 90, 1.1, WIDE ? 1330 : 1440, 540], .5], [RZ.loose - .2, [DX - 160, .78, 1360, 560], .5], [RZ.cutB, [DX + 110, 1.0, 1420, 540], .01], [LS('q3') + .7, [DX + 120, 1.08, 1430, 540], 1.2], [RZ.snap2 - .05, [DX, .84, 1380, 540], .3], [RZ.amIn + .3, [DX + 60, .76, 1360, 540], .9], [RZ.baans - .2, [DX - 60, .84, 1380, 540], .8], [RZ.off, [DX - 160, .74, 1340, 540], .7]]);
  const calm = after ? .75 : 0, A = aandhi(t * (after ? .5 : 1) + 47, cam, { calm });
  let g = A.back;
  // Latifa, Ammar
  const free = seg(t, RZ.free, RZ.free + .7), latGo = ease(seg(t, LE('am1') - 2.0, LE('am1') - .5)), lx = after ? DX + 480 : lerp(SITE.lat, 1905, latGo) - 130 * ease(free);
  const l2 = on('l2', t, .1, .3);
  g += onLane(1, cam, lx, latifa, { s: SKR, t, move: after ? 'listen' : (latGo > 0 && latGo < 1 ? 'run' : (latGo >= 1 && t < RZ.free ? 'present' : (l2 ? 'shout' : (t > RZ.free + .8 ? 'celebrate' : 'scared')))), mt: t, yaw: after ? -.4 : (latGo > 0 && latGo < 1 ? -Math.PI / 2 * .8 : (latGo >= 1 ? .8 : -.6)), expr: l2 ? 'shout' : (after || t > RZ.free + .4 ? 'happy' : 'scared'), amp: amp('LATIFA'), speed: 1.4 }, { w: 100 });
  // bamboo props under the board (planted by Ammar)
  const bk = ease(seg(t, RZ.baans - .5, RZ.free - .25));
  let props = '';
  if (t > RZ.baans - .6) for (const dx of [-190, 170]) { const bx = b.x + dx, gy = G(bx) + 46, top = BDY(b.H - BHALF) + 2; props += `<g transform="translate(0,${((1 - bk) * 760).toFixed(0)}) rotate(${(1 - bk) * (dx < 0 ? -18 : 18)} ${bx} ${gy})">${bamboo(bx, gy, top, 30)}</g>`; }
  g += layer(1, cam, benchSvg());
  if (props) g += layer(1, cam, props);
  // Basim
  const b2 = on('b2', t), b3 = on('b3', t), stuck = t > RZ.foot - .6;
  if (after) g += onLane(1, cam, DX + 120, basim, { s: SKR, t, move: t > LE('am2') ? 'thumbsUp' : 'listen', mt: t, yaw: .4, expr: 'happy' }, { w: 90 });
  else if (!stuck) g += basimBench(cam, t, { move: t > RZ.snap1 + .1 ? 'scared' : undefined, expr: t > RZ.snap1 ? 'scared' : undefined });
  else {
    const drop = ease(seg(t, RZ.foot - .6, RZ.foot - .25)), bx = lerp(BENCH.x - 60, BENCH.x - 40, drop) - 300 * ease(free), dy = lerp(-BENCH.h + 8, -26, drop) * (1 - free) - 120 * Math.sin(free * Math.PI), tug = b3 || (t > LE('am1') - .5 && t < RZ.free) ? 9 * Math.sin(t * 22) : 0;
    g += onLane(1, cam, bx + tug, basim, { s: SKR, t, move: free > 0 ? (free < 1 ? 'jump' : 'celebrate') : (b3 ? 'holdHead' : 'scared'), mt: t, yaw: -.3, expr: free > .5 ? 'happy' : 'scared', amp: amp('BASIM') }, { w: 90, h: -dy }, dy);
    if (free <= 0) g += layer(1, cam, benchSvg('front'));
    if (b3 || (t > RZ.foot && t < RZ.loose)) { const p = hp(cam, BENCH.x - 30, 60); g += marker(p.x, p.y, 88 * p.s, t, C.red, ''); }
  }
  g += layer(1, cam, boardSvg(b, t));
  // Ammar: runs in from the right with the bamboos on his shoulder
  if (t > RZ.amIn) {
    const aIn = ease(seg(t, RZ.amIn, RZ.amIn + 1.3)), am1 = on('am1', t), am2 = on('am2', t), ax = after ? DX + 330 : lerp(DX + 900, DX + 400, aIn) - 60 * bk;
    const carry = !after && t < RZ.baans - .5;
    if (carry) { const p = hp(cam, ax, 520); g += `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${4 + 2 * Math.sin(t * 12)}) scale(${p.s.toFixed(3)})"><rect x="-330" y="-34" width="660" height="26" rx="8" fill="#c9a25a" stroke="${C.ink}" stroke-width="5"/><rect x="-300" y="-6" width="640" height="26" rx="8" fill="#b98f48" stroke="${C.ink}" stroke-width="5"/>${[-200, -60, 80, 220].map(x => `<path d="M${x},-34 v26 M${x + 20},-6 v26" stroke="${C.ink}" stroke-width="4"/>`).join('')}</g>`; }
    g += onLane(1, cam, ax, ammar, { s: SKR * 1.02, t, move: aIn < 1 ? 'run' : (am2 ? 'present' : (after ? 'thumbsUp' : (bk > 0 && bk < 1 ? 'punch' : (am1 ? 'shout' : 'fightStance')))), mt: t, yaw: aIn < 1 ? -Math.PI / 2 * .8 : (after ? -.45 : -.75), expr: after ? 'happy' : 'determined', amp: amp('AMMAR'), speed: 1.4 }, { w: 110 });
  }
  // Susuman + the page
  if (t > RZ.in0 && t < RZ.off + 1 && !after) g += susuAtBoard(cam, t, ['q1', 'q2', 'q3'].some(i => on(i, t)));
  if (!after && t < RZ.mama) g += drawPage(cam, t, {});
  g += A.front;
  // FX + text
  if (b2) g += SH(-640, hookBig('PAGE', 'HAATH AAYA?', t, LS('b2') + .5, LS('b2') + .8, HY()), 0);
  if (on('q1', t)) g += SH(-640, hookBig('NEECHE SE', 'HATO!', t, LS('q1') + .8, LS('q1') + 1.1, HY()), 0);
  g += SH(560, puff(t, RZ.snap1 - .03, .55, 540, HY(130), 200, '#fff27a', 'TADAAK!', 78), 0);
  if (l2) g += SH(-600, hookBig('RASSI', 'TOOT GAYI!', t, LS('l2') + .1, LS('l2') + .3, HY()), 0);
  if (SLOW) { const k = seg(t, RZ.slow0, RZ.slow0 + .3) * (1 - seg(t, RZ.catch1 - .2, RZ.catch1)); g += `<rect width="1080" height="1920" fill="#1a1a2a" opacity="${(.18 * k).toFixed(2)}"/>` + vig(.8 * k) + SH(-600, T(540, HY(330), 74, 'SLOW-MO...', { fill: '#ffe7b0', shadow: '#000', op: k * (l2 ? .9 : 1) })); }
  g += puff(t, RZ.catch1 - .03, .8, WIDE ? 1330 : 800, HY(430), 140, C.gold, 'DHAPP!', 52, 6);
  if (on('q2', t)) g += SH(-600, hook2('PAKAD LIYA!', t, LS('q2'), HY(40), 118), 0);
  if (b3) g += SH(-600, hookBig('PAIR', 'PHANS GAYA!', t, LS('b3') + .2, LS('b3') + .5, HY()), 0);
  if (t > RZ.loose && t < RZ.cutP + .1) g += SH(580, T(540, HY(60), 110, 'HAWA PALTI!', { fill: '#fff', shadow: '#2f7fd6', op: seg(t, RZ.loose, RZ.loose + .15) }));
  if (t > RZ.cutB && t < RZ.snap2) {
    if (!WIDE) g += pageInset(t, seg(t, RZ.cutB, RZ.cutB + .3), 860, 640, 165, 'RAAZ?', 'insR', { dy: 330, z: .5 });
    if (on('q3', t, .1, .5)) g += SH(560, hookBig('PEHLE BASIM,', 'RAAZ BAAD MEIN!', t, LS('q3') + .15, LS('q3') + 1.0, HY()), 0);
  }
  g += SH(560, puff(t, RZ.snap2 - .03, .9, 540, HY(130), 210, '#ff6a4a', 'DOOSRI RASSI!', 62), 120);
  if (t > RZ.snap2 && t < RZ.free + .6) { const kb = seg(t, RZ.snap2 + .1, RZ.snap2 + .4) * (1 - seg(t, RZ.free + .3, RZ.free + .6)), pw = t < RZ.baans ? lerp(1, .18, seg(t, RZ.snap2, RZ.baans)) : lerp(.18, 1, ease(seg(t, RZ.baans, RZ.free))); g += WIDE ? `<g transform="translate(1010,${VY0 + 10}) scale(.62)">${powerBar(pw, 0, kb)}</g>` : powerBar(pw, 1470, kb); }
  if (on('am1', t)) g += SH(580, hookBig('AMMAR', 'AA GAYA!', t, LS('am1') + .1, LS('am1') + .4, HY()), 170);
  g += puff(t, RZ.free - .15, .9, WIDE ? 1250 : 760, HY(330), 130, '#fff', 'THAK! THAK!', 40, 6);
  if (t > RZ.free + .2 && t < RZ.mama) g += SH(580, hook2('BASIM AZAAD!', t, RZ.free + .2, HY(60), 116), 0) + confetti(t, 14);
  if (after && on('am2', t, .1, .6)) g += SH(540, hookBig('BOARD KE NEECHE', 'MAT KHADE HO!', t, LS('am2') + .4, LS('am2') + .8, HY()), 0);
  g += flash(t, -.01, .2, .4) + flash(t, RZ.cutB, .15, .4) + flash(t, RZ.dh, .2, .5) + flash(t, RZ.snap1, .12, .5) + flash(t, RZ.snap2, .12, .5);
  g = shake(g, Math.abs(t - RZ.snap1) < .25 ? .9 : (Math.abs(t - RZ.catch1) < .25 ? 1 : (Math.abs(t - RZ.snap2 - .1) < .3 ? 1.1 : (t > RZ.snap2 && t < RZ.baans ? .18 : .03))), t);
  WDIR = 1;
  return g + capFor('rescue', t);
}
// the page sails back up the lane towards Mama (who is wiping Sakina's eye)
function R_page(t) {
  WDIR = -1;
  const p = pageAt(ABS), cam = camK(t, [[RZ.cutP, [1560, .8, 1350, 540]], [RZ.cutP + .05, [1400, .92, 1360, 540], 2.6]]);
  const A = aandhi(t + 47, cam); let g = A.back + dadaSeat(cam, t, { expr: 'surprised' });
  g += mamaL(cam, 1055, { t, look: [14, -4], brow: .9, blink: blink(t, 2.8), tilt: 6 });
  g += onLane(1, cam, 1235, sakina, { s: SKR, t, move: 'shout', mt: t, yaw: .7, expr: 'scared', amp: amp('SAKINA') }, { w: 100 });
  g += onLane(1, cam, SITE.zahra, zahra, { s: SKR, t, move: 'scared', mt: t, yaw: -.5, expr: 'surprised' }, { w: 100 });
  g += drawPage(cam, t, {}) + A.front;
  { const q = pagePt(cam); g += marker(q.x, q.y, 190 * q.s / .86, t, C.red, ''); }
  g += hookBig('PAGE', 'MAMA KI TARAF!', t, LS('k3') + .3, LS('k3') + .6, HY());
  g += dhabaHold(t, seg(t, RZ.cutP + .2, RZ.cutP + .5), WIDE ? -300 : 215, WIDE ? VY0 + 420 : 640, 160, 'BOARD BHAARI!', 'insH');
  g += flash(t, RZ.cutP, .15, .4);
  WDIR = 1;
  return g + capFor('rescue', t);
}
function dhabaHold(t, k, cx, cy, r, label, id) {
  if (k <= 0) return '';
  const ic = camF(SITE.dh - 10, .36, cy + 150, cx), A = aandhi(t, ic);
  let sub = A.back + layer(1, ic, benchSvg()) + onLane(1, ic, BENCH.x - 40, basim, { s: SKR, t, move: 'scared', mt: t, yaw: -.3, expr: 'scared' }, { w: 80 }, -26) + layer(1, ic, benchSvg('front') + boardSvg(bState(ABS), t)) + susuAtBoard(ic, t, 0);
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}
// up the lane: Baba's bucket, Mama catches the page, SPLASH, the ink runs, Mama's lesson
function R_mama(t) {
  const MX = 1055, SX = 1250, calm = .75 * seg(t, RZ.splash + 2, RZ.sorry), bb1 = on('bb1', t), a6 = on('a6', t), a7 = on('a7', t), k4 = on('k4', t), a8 = on('a8', t);
  WDIR = -1;
  const cam = camK(t, [[RZ.mama, [820, .86, 1340, 540]], [RZ.mama + .05, [900, .94, 1350, 540], 3.0], [LS('a6') - .3, [MX + 20, 1.35, 1330, 540], .6], [RZ.flip0 - .1, [MX, 1.85, 1230, 540], .7], [RZ.throwB, [920, .95, 1340, 540], .35], [LS('a7') - .1, [MX - 30, 1.3, 1340, 540], .7], [LS('k4') - .2, [1150, 1.22, 1350, 540], .7], [LE('a8') - 1.2, [1130, 1.02, 1340, 540], 1.4]]);
  const A = aandhi(t * (calm > .5 ? .7 : 1) + 47, cam, { calm }), wet = seg(t, RZ.splash, RZ.splash + 1.7), wetM = t > RZ.splash;
  let g = A.back + dadaSeat(cam, t, { expr: wetM ? 'laugh' : 'surprised' });
  // Baba with the bucket
  const bIn = ease(seg(t, RZ.mama - .2, RZ.mama + 1.8)), bbx = lerp(420, 670, bIn), thr = seg(t, RZ.throwB - .25, RZ.throwB + .3);
  // Mama
  const jump = t > RZ.pk - .45 && t < RZ.pk + .1 ? -80 * Math.sin(seg(t, RZ.pk - .45, RZ.pk + .1) * Math.PI) : 0;
  g += onLane(1, cam, bbx, baba, { s: SKR, t, move: bIn < 1 ? 'walk' : (wetM ? (t > RZ.splash + .5 ? 'holdHead' : 'scared') : (thr > 0 ? 'punch' : (bb1 ? 'talk' : 'present'))), mt: thr > 0 && !wetM ? thr * .5 : t, yaw: bIn < 1 ? Math.PI / 2 * .75 : .7, expr: wetM ? 'surprised' : 'happy', amp: amp('BABA'), speed: 1 }, { w: 110 });
  { const dr = ease(seg(t, RZ.splash + .15, RZ.splash + .55)), p = hp(cam, bbx + 96 + 60 * thr - 20 * dr, lerp(210 + 130 * Math.sin(thr * Math.PI * .6), 56, dr)); g += balti(p.x, p.y, 1.0 * p.s, lerp(88 * thr + (wetM ? 0 : 4 * Math.sin(t * 8)), 96, dr), t > RZ.throwB + .1 ? 0 : 1); }
  if (bIn > .6 && t < LS('a6') - .2) for (let i = 0; i < 9; i++) { const u = (t * 1.5 + i / 9) % 1, p = hp(cam, bbx + 130 + 230 * u * (.6 + .5 * hs(i)), 260 + 190 * Math.sin(u * Math.PI) - 260 * u); g += `<circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="${(9 * p.s).toFixed(1)}" fill="#9adcff" stroke="#2f7fd6" stroke-width="3" opacity="${(1 - u * .6).toFixed(2)}"/>`; }
  const rub = t > RZ.flip0 - .3 && t < RZ.splash;
  g += mamaL(cam, MX, { t, look: a7 ? [-14, -2] : (t < RZ.pk ? [14, -12] : (k4 || a8 ? [14, 0] : [0, 14])), brow: a7 ? 0 : (a8 ? .5 : .9), amp: amp('MAMA'), blink: rub ? .75 + .2 * Math.sin(t * 16) : blink(t, 2.8), tilt: a7 ? -5 : (a8 ? 6 : (t < RZ.pk ? 4 : 0)) }, jump);
  // Sakina with the diary
  const sk = t > LS('k4') - .4, sx = lerp(SX, SX - 20, sk ? 1 : 0);
  g += onLane(1, cam, sx, sakina, { s: SKR, t, move: a6 || (t > RZ.pk && t < RZ.splash + .3) ? 'holdHead' : (k4 ? 'talk' : (t > RZ.give ? 'clap' : (wetM ? 'idle' : 'scared'))), mt: t, yaw: -.5, expr: t > RZ.give ? 'happy' : (k4 ? 'sad' : (wetM ? 'surprised' : 'scared')), amp: amp('SAKINA') }, { w: 100 });
  // the page: in Mama's hands (blank back first, then it turns), wet, then given to Sakina
  if (t < RZ.pk) g += drawPage(cam, t, {});
  else {
    const gv = ease(seg(t, RZ.give, RZ.give + .9)), p = hp(cam, lerp(1058, SX - 70, gv), lerp(150, 215, gv)), face = t < RZ.splash + .45 ? lerp(1, -1, ease(seg(t, RZ.flip0, RZ.flip1 + .15))) : lerp(-1, 1, ease(seg(t, RZ.splash + .45, RZ.splash + .9)));
    g += page22(p.x, p.y, .74 * p.s, 3 * Math.sin(t * 8) - 6 * gv, t, { flat: 1, face, wet });
    if (wet > .1) g += drips(p.x, p.y + 80 * p.s, 220 * p.s, t, 6, p.s);
  }
  if (sk) { const p = hp(cam, sx + 74, 235); g += diaryBook(p.x, p.y, .62 * p.s, 8); }
  if (wetM) { const p = hp(cam, MX, 320); g += drips(p.x, p.y, 190 * p.s, t + .4, 7, p.s * (1 - .6 * seg(t, 36, 43))) + (() => { const f = footY(cam, MX, 130); return puddle(f.x, f.y, f.s * .9, seg(t, RZ.splash, RZ.splash + .8)); })(); }
  // the water
  { const p0 = hp(cam, bbx + 190, 330), p1 = hp(cam, MX - 10, 260); g += waterArc(p0.x, p0.y, p1.x, p1.y, seg(t, RZ.throwB, RZ.splash + .45), t, 1.5 * p0.s) + splashBurst(p1.x, p1.y - 60 * p1.s, 1.7 * p1.s, seg(t, RZ.splash, RZ.splash + .9)); }
  g += A.front;
  if (bb1) g += hook2('BABA + BALTI!', t, LS('bb1'), HY(40), 100, '#fff');
  if (bb1 || (t > RZ.mama + .4 && t < LS('a6') - .5)) { const q = pagePt(cam); if (t < RZ.pk - .6) g += marker(q.x, q.y, 180 * q.s / .86, t, C.red, ''); }
  if (a6 && t < RZ.flip0) g += hookBig('ARRE!', 'ULTA PAKDA!', t, LS('a6') + .1, LS('a6') + .4, HY());
  if (t > RZ.flip0 && t < RZ.throwB) g += vig(.6) + T(540, HY(20), 120, 'PALTAA...', { fill: '#fff', shadow: C.red, op: seg(t, RZ.flip0, RZ.flip0 + .2) });
  g += puff(t, RZ.splash - .03, 1.15, 540, HY(150), 230, '#7fd0ff', 'CHHAPAAAK!', 82);
  if (a7) g += hookBig('SAB', 'DHUL GAYA!', t, LS('a7') + 1.1, LS('a7') + 1.4, HY());
  if (t > LE('a7') && t < LS('k4') + .6) g += T(540, HY(60), 92, 'RAAZ BACH GAYA!', { fill: C.gold, shadow: C.red, op: seg(t, LE('a7'), LE('a7') + .2) });
  if (a8) g += hookBig('BINA POOCHE', 'NAHI PADHTE!', t, LS('a8') + 2.3, LS('a8') + 2.8, HY());
  if (t > RZ.give + .7 && t < RZ.dh) { const p = hp(cam, 1150, 520); g += heart(p.x, p.y - 40 * Math.sin(t * 3), .8); }
  g += flash(t, RZ.mama, .2, .5) + flash(t, RZ.splash, .2, .6, '#dff4ff');
  g = shake(g, Math.abs(t - RZ.splash) < .25 ? .9 : .03, t);
  WDIR = 1;
  return g + capFor('rescue', t);
}

// ============ 6 SECRET — the dust has settled: Qasim strolls in: "Qasim! Kahan the tum?" — "Kuch nahi Mama!" — Zahra Miss: "Us page par to Qasim ka naam
//   tha na?" — Mama turns to him… (MAMA KO SHAQ) — Sakina: "Haan! Likha tha… Qasim meri toffee kha gaya!" — "Achha? Mujhe to suusuu aayi thi!" —
//   KHATAK, a padlock on the diary, wink to camera ============
const toffee = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-60,0 L-110,-38 L-100,0 L-110,38Z M60,0 L110,-38 L100,0 L110,38Z" fill="#ff8fb8" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><ellipse rx="66" ry="46" fill="#ff4f7b" stroke="${C.ink}" stroke-width="7"/><path d="M-30,-38 q-16,38 0,76 M6,-45 q-16,45 0,90 M38,-36 q-14,36 0,72" stroke="#fff" stroke-width="9" fill="none" opacity=".85"/></g>`;
function E_secret(t) {
  const D = sdur('secret'), a5 = on('a5', t, .1, .2), kn = on('kn', t), z2 = on('z2', t, .1, .2), k5 = on('k5', t, .1, .2), q6 = on('q6', t), MX = 1000, SX = 1180, ZX6 = 1690;
  const shaq = t > LE('z2') - .1 && t < LS('k5') - .05, lockT = LE('q6') + .15;
  const cam = camK(t, [[0, [900, 1.05, 1340, 540]], [LS('kn') - .2, [880, 1.2, 1360, 540], .6], [LS('z2') - .35, [1430, 1.0, 1340, 540], .6], [LE('z2') - .15, [910, 1.32, 1370, 540], .5], [LS('k5') - .2, [1130, 1.2, 1360, 540], .5], [LS('q6') - .3, [890, 1.25, 1360, 540], .6], [LE('q6') - .2, [1080, 1.2, 1360, 540], .6]]);
  const A = aandhi(t * .5 + 94, cam, { calm: .92 });
  let g = A.back + dadaSeat(cam, t, { expr: 'happy', noPaper: 0 });
  g += onLane(1, cam, 560, baba, { s: SKR, t, move: 'laugh', mt: t, yaw: .5, expr: 'happy' }, { w: 110 });
  { const p = hp(cam, 640, 60); g += balti(p.x, p.y, .95 * p.s, 0, 0); }
  g += onLane(1, cam, ZX6, zahra, { s: SKR, t, move: z2 ? 'think' : (t > LE('k5') ? 'laugh' : 'listen'), mt: t, yaw: -.55, expr: z2 ? 'thinking' : (t > LE('k5') ? 'laugh' : 'neutral'), amp: amp('ZAHRA MISS') }, { w: 100 });
  g += mamaL(cam, MX, { t, look: a5 || shaq ? [-14, 2] : [14, -2], brow: a5 || shaq ? 1 : .4, amp: amp('MAMA'), blink: shaq ? 0 : blink(t, 2.8), tilt: shaq ? -9 : (a5 ? -4 : 3) });
  { const p = hp(cam, MX, 330); g += drips(p.x, p.y, 170 * p.s, t, 3, p.s * .7); }
  const end = t > LE('q6') - .1;
  g += onLane(1, cam, SX, sakina, { s: SKR, t, move: end ? 'present' : (k5 ? 'talk' : (shaq ? 'scared' : 'idle')), mt: t, yaw: end ? .05 : (k5 ? .1 : -.4), expr: end ? 'wink' : (k5 ? 'happy' : (shaq ? 'surprised' : 'smug')), amp: amp('SAKINA') }, { w: 100 });
  { const p = hp(cam, SX + 70, 235 + (end ? 60 * ease(seg(t, LE('q6') - .1, LE('q6') + .2)) : 0)); g += diaryBook(p.x, p.y, (.62 + (end ? .3 * ease(seg(t, LE('q6') - .1, LE('q6') + .2)) : 0)) * p.s, 8, { lock: seg(t, lockT, lockT + .25) }); }
  const qIn = ease(seg(t, .1, LS('kn') - .1)), qx = lerp(340, 770, qIn);
  g += Q(cam, qx, { t, flip: 1, look: kn ? [14, -4] : (shaq ? [14, -4] : (q6 ? [12, -4] : [10, -2])), mouth: kn || q6 ? 'talk' : (shaq ? 'wobble' : 'smirk'), amp: amp('QASIM'), wink: (t > LE('kn') - .2 && t < LE('kn') + .4) || (t > LE('q6') - .2 && t < LE('q6') + .5) ? 1 : 0, legL: qIn > 0 && qIn < 1 ? walkK(t, 24) : 0, legR: qIn > 0 && qIn < 1 ? -walkK(t, 24) : 0, armR: 20, armL: kn ? 120 : (q6 ? 70 + 20 * Math.sin(t * 7) : 20), blink: blink(t), brow: shaq ? 1 : 0 });
  g += A.front;
  if (a5) g += hookBig('KAHAN', 'THE TUM?', t, LS('a5') + .3, LS('a5') + .6, HY());
  if (kn) g += shhh(WIDE ? 1500 : 880, HY(300), back(seg(t, LS('kn'), LS('kn') + .3)) * .8);
  if (z2) g += hookBig('QASIM KA', 'NAAM THA?!', t, LS('z2') + .9, LS('z2') + 1.2, HY());
  if (shaq) g += T(540, HY(60), 92, 'MAMA KO SHAQ...', { fill: '#fff', shadow: C.red, op: seg(t, LE('z2') - .1, LE('z2') + .1) * (1 + .05 * Math.sin(t * 12)) });
  if (k5) { g += hookBig('TOFFEE', 'KHA GAYA!', t, LS('k5') + 1.1, LS('k5') + 1.5, HY()); if (t > LS('k5') + 1.2) g += toffee(WIDE ? 1380 : 840, HY(380), .9 * back(seg(t, LS('k5') + 1.2, LS('k5') + 1.5)), 14 * Math.sin(t * 6)); }
  if (t > lockT) g += puff(t, lockT, 1.2, WIDE ? 1380 : 830, HY(420), 120, '#fff', 'KHATAK!', 44, 6) + T(540, HY(80), 92, 'SHHH... RAAZ LOCK!', { fill: C.gold, shadow: '#000', op: clamp((t - lockT) * 4) });
  return g + flash(t, -.01, .2, .4) + capFor('secret', t);
}

// ============ 7 CLIFFHANGER — "AGLE EPISODE MEIN…": at Ammar's building site the ghirni has hooked Baba's tiffin and yanks it up into the air, the lid
//   flapping, dal dripping on Officer Gill's cap — Basim: "Baba ka tiffin upar udd gaya!" (Ep 23 "Baba Ka Tiffin") ============
function E_cliff(t) {
  const D = sdur('cliff'), O = { dogZ: false };
  const cam = camF(1900 + 20 * t, .84 + .03 * t, 1370);
  let g = skyL(t, cam, O) + cityL(t, cam, O) + veil(.3) + midRoofsL(t, cam, O) + veil(.12) + houseRowL(t, cam, { rowInner: siteRow(t) }) + streetL(t, cam, O);
  const px = 1960, HP = 960, u = ease(clamp(t / D)), sw = 15 * Math.sin(t * 2.6), L = lerp(520, 230, u), a = sw * Math.PI / 180, tx = px + L * Math.sin(a), tH = HP - L * Math.cos(a);
  const P = hp(cam, px, HP), Q0 = hp(cam, tx, tH), Pl = hp(cam, px - 330, HP + 40);
  g += `<path d="M${Pl.x},${Pl.y} L${P.x + 60 * P.s},${P.y - 40 * P.s}" stroke="${C.ink}" stroke-width="${34 * P.s}" stroke-linecap="round"/><path d="M${Pl.x},${Pl.y} L${P.x + 60 * P.s},${P.y - 40 * P.s}" stroke="#c9a25a" stroke-width="${22 * P.s}" stroke-linecap="round"/>`;
  g += `<path d="M${P.x},${P.y} L${Q0.x},${Q0.y} M${P.x - 30 * P.s},${P.y} L${P.x - 260 * P.s},${P.y + 900 * P.s}" stroke="#e9cf98" stroke-width="${12 * P.s}" fill="none"/><g transform="translate(${P.x},${P.y}) rotate(${t * 400}) scale(${P.s})"><circle r="46" fill="#777f88" stroke="${C.ink}" stroke-width="7"/><path d="M-40,0 H40 M0,-40 V40" stroke="${C.ink}" stroke-width="7"/></g>`;
  g += onLane(1, cam, 2330, baba, { s: SKR, t, move: 'shout', mt: t, yaw: -.6, expr: 'surprised' }, { w: 110 });
  g += onLane(1, cam, 1990, officer, { s: SKR, t, move: 'scared', mt: t, yaw: -.2, expr: 'surprised' }, { w: 100 });
  { const p = hp(cam, 1990, 630); g += `<path transform="translate(${p.x},${p.y}) scale(${p.s})" d="M-60,0 q10,-30 60,-30 q50,0 60,30 q-8,50 -22,12 q-10,60 -30,6 q-14,40 -30,-4 q-20,40 -38,-44z" fill="#f0b429" stroke="#a86b00" stroke-width="5" opacity="${seg(t, .6, .9)}"/>`; }
  g += onLane(1, cam, 1600, basim, { s: SKR, t, move: 'point', mt: t, yaw: .5, expr: 'shout', amp: amp('BASIM'), pose: q => { q.armR.sw = -2.4; q.armL.sw = -2.2 + .2 * Math.sin(t * 8); } }, { w: 90 });
  g += bigTiffin(Q0.x, Q0.y + 30 * Q0.s, 1.15 * Q0.s, -sw * .9, t, 1);
  g += galiFG(t, cam, { noBoug: 1 }) + vig(.4);
  g += `<g transform="translate(${WIDE ? 0 : 540},${HY(30)}) scale(${back(seg(t, 0, .3)) * (WIDE ? 1.1 : 1)}) rotate(-3)">${T(0, 0, 100, 'AGLE EPISODE', { shadow: '#000', sw: 11 })}${T(0, 120, 120, 'MEIN...', { fill: C.gold, shadow: C.red, sw: 12 })}</g>`;
  g += `<g transform="translate(${WIDE ? 1450 : 900},${HY(470)}) scale(${back(seg(t, .8, 1.1))})">${T(0, 0, 160, '?!', { fill: C.gold, shadow: C.red })}</g>`;
  g = shake(g, t < .3 ? .6 : .06, t);
  const f2 = seg(t, D - .25, D); if (f2 > 0) g += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#fff" opacity="${f2}"/>`;
  return g + flash(t, -.01, .2, .6) + capFor('cliff', t);
}

// ============ 8 END SCREEN — the narrator's lesson (big), then LIKE + SUBSCRIBE; Susuman waving next to Sakina (locked diary) + Basim ============
const NV = 2.4;   // "Video achhi lagi…" starts this far into n3 (silencedetect)
function lessonCard(t, x, y, s) {
  const k = back(seg(t, .3, .6)), out = 1 - seg(t, LS('n3') + NV - .2, LS('n3') + NV + .2);
  return k > 0 && out > 0 ? `<g transform="translate(${x},${y}) scale(${(k * s).toFixed(3)}) rotate(-2)" opacity="${out.toFixed(2)}">${T(0, 0, 88, 'KISI KI DIARY', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 96, 80, 'BINA POOCHE MAT PADHO!', { fill: C.gold, shadow: C.red, sw: 11 })}${T(0, 176, 50, 'aandhi mein board ke neeche mat khade ho', { fill: '#fff', shadow: '#000', sw: 8 })}</g>` : '';
}
function friendsCard(x, y, s, t) {
  return sakina({ x: x - 100 * s, y, s: SKR * .95 * s, t, move: 'wave', mt: t, yaw: .15, expr: t % 4 > 3 ? 'wink' : 'happy' }) + basim({ x: x + 130 * s, y, s: SKR * .95 * s, t, move: 'celebrate', mt: t, yaw: -.2, expr: 'happy' }) + `<circle cx="${x + 10 * s}" cy="${y - 700 * s}" r="${130 * s}" fill="url(#lampG)" opacity=".6"/>` + diaryBook(x + 10 * s, y - 700 * s + 10 * Math.sin(t * 3), .95 * s, 8 * Math.sin(t * 2), { lock: 1 });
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
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 22 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += page22(300, 360, .9, -6, 0, { flat: 1 }) + page22(780, 360, .9, 5, 0, { flat: 1, wet: .9 }) + lab(300, 560, 'page') + lab(780, 560, 'ink ran');
  g += diaryBook(200, 760, 1) + diaryBook(440, 760, 1, 0, { lock: 1 }) + akhbar(800, 760, .9) + lab(320, 920, 'diary + lock') + lab(800, 920, 'akhbar');
  g += balti(200, 1120, 1.2) + bigTiffin(480, 1040, .9, 0, 0, 1) + toffee(800, 1100, 1) + `<g transform="translate(540,1600) scale(.8) translate(${-SITE.dh},${-BDY(700)})">${dhabaPoles(0)}${boardSvg({ x: SITE.dh, H: BH0, a: 0, rl: 1, rr: 1, fray: 1 }, 0)}${benchSvg()}</g>` + lab(540, 1880, 'chai dhaba board');
  return g;
}
