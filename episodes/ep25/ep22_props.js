// =================== EPISODE 22 "Sakina Ki Diary": the 2.5D AANDHI (dust-storm) gali, the CHAI DHABA with its big hanging signboard (two ropes on a
// bamboo crossbar), Sakina's diary + the flying page (two-sided, ink can run), Dada Abu's newspaper, Baba's bucket, Ammar's bamboo props,
// Baba's tiffin on the site pulley (Ep 23 flash). ===================
const dadaNG = skFn('dadaAbuNG');
const SITE = { sak0: 120, mama: 800, dada: 1430, zahra: 1750, dh: 2250, lat: 2620 };     // lane x of everybody
const BAR = 1150, BH0 = 925, BHALF = 98, BW = 250;          // crossbar height, board centre height at rest, half height, half width (above the feet line)
const BDY = H => G(SITE.dh) + 40 - H;                        // world y of height H at the dhaba
const laneY = (x, H) => G(x) + 40 - H;
const aandhiDefs = `<defs><radialGradient id="dustG"><stop offset="0" stop-color="#e9c48a" stop-opacity=".85"/><stop offset=".55" stop-color="#e2b673" stop-opacity=".42"/><stop offset="1" stop-color="#e2b673" stop-opacity="0"/></radialGradient><linearGradient id="dustV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b56a" stop-opacity=".75"/><stop offset=".6" stop-color="#f2cf94" stop-opacity=".5"/><stop offset="1" stop-color="#f2cf94" stop-opacity=".1"/></linearGradient><linearGradient id="boardG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8483c"/><stop offset="1" stop-color="#b92a26"/></linearGradient></defs>`;
let WDIR = 1;   // wind direction: 1 = down the lane (to the right), -1 = back up
function dustBand(t, cam, d, n, y0, y1, op, seed, sp, rx = 620, ry = 120) {
  let g = ''; const W2 = 5200;
  for (let i = 0; i < n; i++) { const u = ((hs(i + seed) * W2 + WDIR * t * sp) % W2 + W2) % W2, x = -1100 + u, y = lerp(y0, y1, hs(i + seed + 20)) + 30 * Math.sin(t * 1.3 + i); g += `<ellipse cx="${x.toFixed(0)}" cy="${(y + SL * x * .9).toFixed(0)}" rx="${(rx * (.6 + .7 * hs(i + seed + 9))).toFixed(0)}" ry="${(ry * (.6 + .8 * hs(i + seed + 5))).toFixed(0)}" fill="url(#dustG)"/>`; }
  return layer(d, cam, `<g opacity="${op}">${g}</g>`, { f: '' });
}
function windCurls(t, n, op = .7, seed = 1, s = 1) {   // white wind swirls streaming across the screen
  let g = '';
  for (let i = 0; i < n; i++) {
    const per = 1.3 + .7 * hs(i + seed), u = ((t / per + hs(i + seed + 4)) % 1), x = WDIR > 0 ? lerp(-900, 1900, u) : lerp(1900, -900, u), y = 260 + 1250 * hs(i + seed + 8 + Math.floor(t / per + hs(i + seed + 4))), a = Math.sin(u * Math.PI) * op;
    g += `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${(WDIR * s).toFixed(2)},${s})" opacity="${a.toFixed(2)}"><path d="M-260,20 q130,-26 260,-6 q96,14 92,-40 q-6,-42 -46,-36 q-30,6 -22,34" fill="none" stroke="#fffaf0" stroke-width="11" stroke-linecap="round"/><path d="M-210,56 q120,-16 220,0" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" opacity=".7"/></g>`;
  }
  return g;
}
function windLeaves(t, n, seed = 3, s = 1) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const per = 1.1 + 1.1 * hs(i + seed), k = t / per + hs(i + seed + 2), u = k % 1, x = WDIR > 0 ? lerp(-800, 1850, u) : lerp(1850, -800, u), y = 250 + 1300 * hs(i * 3 + Math.floor(k) + seed) + 70 * Math.sin(t * 6 + i), r = (t * 420 + i * 60) % 360, sx = .35 + .65 * Math.abs(Math.cos(t * 7 + i));
    g += i % 5 === 4 ? `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${(s * sx).toFixed(2)},${s})"><rect x="-20" y="-14" width="40" height="28" fill="#fff6e0" stroke="${C.ink}" stroke-width="3"/></g>`
      : `<g transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${r.toFixed(0)}) scale(${(s * sx).toFixed(2)},${s})"><path d="M-22,0 Q0,-17 24,0 Q0,17 -22,0Z" fill="${['#4a9a3a', '#c98a2a', '#7cb342', '#a8622a'][i % 4]}" stroke="${C.ink}" stroke-width="3"/><path d="M-22,0 H18" stroke="${C.ink}" stroke-width="2"/></g>`;
  }
  return g;
}
// ---- the stall behind (d 1.1): tin roof, striped awning flapping, shelves with jars, the stove + the steaming kettle ----
function stallBack(t) {
  const X = SITE.dh * 1, Y = G(SITE.dh) - 110, fl = k => 16 * Math.sin(t * 11 + k * .9);
  let g = castShadow(X, Y, 560, 170, .22) + `<rect x="${X - 270}" y="${Y - 470}" width="540" height="470" fill="#8a5a36" stroke="${C.ink}" stroke-width="6"/><rect x="${X - 250}" y="${Y - 450}" width="500" height="270" fill="#5c3a22"/>`;
  for (let r = 0; r < 2; r++) { g += `<rect x="${X - 250}" y="${Y - 345 + r * 110}" width="500" height="14" fill="#c98b5c" stroke="${C.ink}" stroke-width="3"/>`; for (let k = 0; k < 7; k++) { const jx = X - 215 + k * 70, jy = Y - 345 + r * 110; g += `<rect x="${jx - 22}" y="${jy - 62}" width="44" height="62" rx="8" fill="${['#ffd9a0', '#f2a65a', '#e5c07b', '#d7e8f0'][(k + r) % 4]}" stroke="${C.ink}" stroke-width="4"/><rect x="${jx - 24}" y="${jy - 74}" width="48" height="16" rx="5" fill="${MCOL[(k + r * 3) % 8]}" stroke="${C.ink}" stroke-width="3"/>`; } }
  // awning
  g += `<path d="M${X - 300},${Y - 520} L${X + 300},${Y - 520} L${X + 340},${Y - 440} L${X - 340},${Y - 440}Z" fill="#fff6e0" stroke="${C.ink}" stroke-width="5"/>`;
  for (let k = 0; k < 9; k++) { const a = X - 340 + k * 75.5; g += `<path d="M${a},${Y - 440} h75 L${a + 72},${(Y - 396 + fl(k)).toFixed(0)} Q${a + 38},${(Y - 372 + fl(k + .5)).toFixed(0)} ${a + 3},${(Y - 396 + fl(k)).toFixed(0)}Z" fill="${k % 2 ? '#fff6e0' : '#1f9d8a'}" stroke="${C.ink}" stroke-width="4"/>`; }
  // counter + stove + kettle + cups
  g += `<rect x="${X - 300}" y="${Y - 170}" width="600" height="170" fill="#d9a25a" stroke="${C.ink}" stroke-width="6"/><rect x="${X - 316}" y="${Y - 186}" width="632" height="28" rx="6" fill="#efd3a0" stroke="${C.ink}" stroke-width="5"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${X - 240 + k * 120},${Y - 156} l40,70 40,-70" fill="${MCOL[k]}" stroke="${C.ink}" stroke-width="4"/>`).join('')}`;
  g += `<g transform="translate(${X - 170},${Y - 186})"><rect x="-60" y="-34" width="120" height="34" rx="6" fill="#4a4a52" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-34 q8,-26 16,-4 q10,-24 18,0 q8,-18 14,4z" fill="#ff8a1f"/><g transform="translate(0,-38) rotate(${2 * Math.sin(t * 17)})"><path d="M-52,0 Q-60,-70 0,-76 Q60,-70 52,0Z" fill="#c9d0d6" stroke="${C.ink}" stroke-width="5"/><path d="M50,-30 L92,-62" stroke="#c9d0d6" stroke-width="16"/><path d="M-30,-74 q30,-40 60,0" stroke="${C.ink}" stroke-width="7" fill="none"/></g></g>`;
  for (let k = 0; k < 4; k++) g += chaiCup(X + 40 + k * 62, Y - 190, .8, 3 * Math.sin(t * 12 + k), 1, t + k);
  return g;
}
// ---- the two poles + crossbar (action plane) ----
function dhabaPoles(t) {
  const x0 = SITE.dh - 330, x1 = SITE.dh + 330, yb = BDY(BAR), w = 5 * Math.sin(t * 2.1);
  return `<g transform="translate(${w.toFixed(1)},0)">${bamboo(x0, G(x0) + 10, yb - 40, 24)}${bamboo(x1, G(x1) + 10, yb - 40, 24)}<rect x="${x0 - 60}" y="${yb - 14}" width="${x1 - x0 + 120}" height="26" rx="10" fill="#c9a25a" stroke="${C.ink}" stroke-width="5"/>${[x0, x1].map(x => `<path d="M${x - 22},${yb - 22} l44,36 M${x + 22},${yb - 22} l-44,36" stroke="#e9d9b0" stroke-width="9"/>`).join('')}</g>`;
}
// board state b: { x, H (centre height), a (deg), rl, rr (rope intact 1/0), fray 0..1 }
function boardSvg(b, t) {
  const cx = b.x, cy = BDY(b.H), yb = BDY(BAR), r = b.a * Math.PI / 180, corner = sx => [cx + sx * (BW - 40) * Math.cos(r) + BHALF * Math.sin(r), cy + sx * (BW - 40) * Math.sin(r) - BHALF * Math.cos(r)];
  let g = '';
  [-1, 1].forEach(sx => {
    const ok = sx < 0 ? b.rl : b.rr, [kx, ky] = corner(sx), ax = SITE.dh + sx * (BW - 40);
    if (ok) {
      g += `<path d="M${ax},${yb} L${kx.toFixed(1)},${ky.toFixed(1)}" stroke="${C.ink}" stroke-width="17" stroke-linecap="round"/><path d="M${ax},${yb} L${kx.toFixed(1)},${ky.toFixed(1)}" stroke="#e9cf98" stroke-width="10" stroke-linecap="round"/>`;
      if (b.fray > 0 && sx > 0) { const mx = lerp(ax, kx, .45), my = lerp(yb, ky, .45); g += `<rect x="${mx - 12}" y="${my - 18}" width="24" height="36" fill="url(#boardG)" opacity="0"/>` + [-3, -1.5, 0, 1.5, 3].map((q, i) => `<path d="M${mx},${my} q${q * 14},${-8 + 5 * Math.sin(t * 20 + i)} ${q * 20 * b.fray},${-22 + i * 11}" stroke="#e9cf98" stroke-width="5" fill="none" stroke-linecap="round"/>`).join(''); }
    } else {
      const sw = 24 * Math.sin(t * 6 + sx);
      g += `<path d="M${ax},${yb} q${sw * .5},46 ${sw},92" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${ax},${yb} q${sw * .5},46 ${sw},92" stroke="#e9cf98" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${kx.toFixed(1)},${ky.toFixed(1)} q${-sw},-30 ${-sw * 1.2},-54" stroke="#e9cf98" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    }
  });
  g += `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${b.a.toFixed(2)})"><rect x="${-BW}" y="${-BHALF}" width="${BW * 2}" height="${BHALF * 2}" rx="14" fill="#7a4a2a" stroke="${C.ink}" stroke-width="8"/><rect x="${-BW + 18}" y="${-BHALF + 18}" width="${BW * 2 - 36}" height="${BHALF * 2 - 36}" rx="8" fill="url(#boardG)" stroke="#ffd34a" stroke-width="6"/>${T(26, 30, 88, 'CHAI DHABA', { fill: '#ffd34a', shadow: '#5a0f0c', sw: 9, ls: 3 })}<g transform="translate(${-BW + 58},22) scale(1.1)"><path d="M-20,-26 h40 l-6,40 h-28Z" fill="#fff" stroke="${C.ink}" stroke-width="4"/><path d="M-6,-34 q-6,-12 0,-22 M8,-34 q-6,-12 0,-22" stroke="#fff" stroke-width="4" fill="none"/></g><circle cx="${-BW + 40}" cy="${-BHALF}" r="9" fill="#c9d0d6" stroke="${C.ink}" stroke-width="4"/><circle cx="${BW - 40}" cy="${-BHALF}" r="9" fill="#c9d0d6" stroke="${C.ink}" stroke-width="4"/></g>`;
  return g;
}
const BENCH = { x: SITE.dh - 70, w: 400, h: 112 };
function benchSvg(part = 'all') {   // wooden bench; 'front' = only the front slat + legs (drawn over a stuck foot)
  const { x, w, h } = BENCH, y = G(x) + 52;
  let g = `<g transform="rotate(${(SLA * .3).toFixed(2)} ${x} ${y})">`;
  if (part !== 'front') g += shadow(x - 20, y, w * .55, .8) + `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="22" rx="5" fill="#a86b3c" stroke="${C.ink}" stroke-width="5"/>`;
  g += `<rect x="${x - w / 2 + 24}" y="${y - h + 30}" width="26" height="${h - 30}" fill="#8a5530" stroke="${C.ink}" stroke-width="5"/><rect x="${x + w / 2 - 50}" y="${y - h + 30}" width="26" height="${h - 30}" fill="#8a5530" stroke="${C.ink}" stroke-width="5"/><rect x="${x - w / 2}" y="${y - h + 18}" width="${w}" height="26" rx="6" fill="#c98b5c" stroke="${C.ink}" stroke-width="5"/><path d="M${x - w / 2 + 20},${y - h + 31} h${w - 40}" stroke="#a86b3c" stroke-width="3"/>`;
  return g + '</g>';
}
// ---- the aandhi gali: dhalaan layers + dust between every depth + the dhaba ----
function aandhi(t, cam, o = {}) {
  const O = { dogZ: false, farKites: '', midKites: '' }, calm = o.calm || 0, w = 1 - calm;
  let back = skyL(t * 2.5, cam, O) + `<rect x="-1500" y="-300" width="4100" height="2600" fill="url(#dustV)" opacity="${(.9 * w).toFixed(2)}"/>` + cityL(t, cam, O) + dustBand(t, cam, 4, 7, 500, 900, .9 * w, 3, 120, 800, 150) + veil(.25)
    + midRoofsL(t * 2, cam, O) + dustBand(t, cam, 2.2, 6, 560, 1050, .75 * w, 11, 260, 640, 120) + veil(.12)
    + houseRowL(t * (1 + 2.4 * w), cam, O) + dustBand(t, cam, 1.22, 6, 900, 1220, .5 * w, 23, 520, 520, 70) + streetL(t, cam, O);
  back += layer(1.08, cam, stallBack(t)) + layer(1, cam, dhabaPoles(t));
  back += `<rect x="-1500" y="-300" width="4100" height="2600" fill="#f0b35a" opacity="${(.16 * w).toFixed(2)}" style="mix-blend-mode:multiply"/>`;
  const front = dustBand(t, cam, .85, 4, 1180, 1420, .42 * w, 31, 900, 560, 60) + (w > .2 ? windCurls(t, 5, .6 * w, 1) + windLeaves(t, 11) : windLeaves(t * .4, 3)) + galiFG(t, cam, { noBoug: 1 }) + (w > .2 ? layer(.62, cam, '') + `<g filter="url(#dofNear2)">${windLeaves(t * 1.2, 3, 60, 3)}</g>` : '');
  return { back, front };
}
// ---- the diary page: flip 1 = the written side, -1 = blank back; wet 0..1 = the ink runs ----
function page22(x, y, s, rot, t, o = {}) {
  const wet = o.wet || 0, fl = o.flat ? 1 : 1 - .28 * Math.abs(Math.sin(t * 5.2)), face = o.face ?? 1, sx = Math.max(.06, Math.abs(face));
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * sx).toFixed(3)},${(s * fl).toFixed(3)})"><rect x="-170" y="-120" width="340" height="240" rx="6" fill="${wet > .2 ? '#e9eef2' : '#fffdf4'}" stroke="${C.ink}" stroke-width="6"/><path d="M-170,-120 l0,240" stroke="${C.ink}" stroke-width="6" stroke-dasharray="12 8"/>`;
  g += [0, 1, 2, 3, 4].map(i => `<path d="M-150,${-80 + i * 44} H150" stroke="#9ec9ff" stroke-width="3"/>`).join('') + `<path d="M-120,-120 V120" stroke="#ff8a8a" stroke-width="3"/>`;
  if (face > 0) {
    const ink = clamp(1 - wet * 1.25);
    if (ink > 0) g += `<g opacity="${ink.toFixed(2)}">${T(16, -18, 50, 'QASIM =', { fill: '#2050c0', sw: 0, ls: 0, font: 'Baloo2', weight: 800 })}${T(16, 52, 55, 'SUSUMAN!', { fill: C.red, sw: 0, ls: 0, font: 'Baloo2', weight: 800 })}</g>`;
    if (wet > 0) for (let i = 0; i < 9; i++) { const ix = -100 + i * 29, L = wet * (60 + 70 * hs(i + 2)), c = i % 2 ? '#e0222c' : '#2050c0'; g += `<path d="M${ix - 13},${-46 + (i % 3) * 30} q13,-16 28,0 q8,${(L * .5).toFixed(0)} -6,${L.toFixed(0)} q-8,12 -14,0 q-12,${(-L * .5).toFixed(0)} -8,${(-L).toFixed(0)}z" fill="${c}" opacity="${(.5 * clamp(wet * 2)).toFixed(2)}"/>`; g += `<ellipse cx="${ix}" cy="${-10 + (i % 2) * 40}" rx="${(34 * wet).toFixed(0)}" ry="${(22 * wet).toFixed(0)}" fill="${c}" opacity="${(.3 * wet).toFixed(2)}"/>`; }
  }
  return g + '</g>';
}
// Sakina's purple diary (o.lock = brass padlock, o.open = flapping open)
function diaryBook(x, y, s, rot = 0, o = {}) {
  const k = o.lock || 0;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-72" y="-92" width="150" height="190" rx="10" fill="#fffdf4" stroke="${C.ink}" stroke-width="5"/><rect x="-80" y="-96" width="150" height="190" rx="12" fill="#8e44c9" stroke="${C.ink}" stroke-width="6"/><rect x="-80" y="-96" width="26" height="190" rx="10" fill="#6a2fa0" stroke="${C.ink}" stroke-width="4"/>${T(8, -42, 38, 'MERI', { fill: '#ffd34a', sw: 0 })}${T(8, -4, 38, 'DIARY', { fill: '#ffd34a', sw: 0 })}<path transform="translate(8,62) scale(.42)" d="M0,30 C-50,-5 -30,-50 0,-25 C30,-50 50,-5 0,30Z" fill="#ff4f9a"/>${k > 0 ? `<path d="M-80,26 H70" stroke="#ffd34a" stroke-width="20"/><g transform="translate(52,30) scale(${back(k).toFixed(2)})"><path d="M-18,-10 v-18 q18,-26 36,0 v18" stroke="#9aa3ad" stroke-width="10" fill="none"/><rect x="-28" y="-12" width="56" height="46" rx="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="5"/><circle cy="8" r="7" fill="${C.ink}"/></g>` : ''}</g>`;
}
// newspaper (held open in front of the chest)
function akhbar(x, y, s, rot = 0, t = 0) {
  const w = 5 * Math.sin(t * 15);
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-190,${-120 + w} L0,-104 L190,${-120 - w} L190,${110 + w} L0,124 L-190,${110 - w}Z" fill="#f3efe2" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-104 V124" stroke="${C.ink}" stroke-width="4"/>`;
  g += T(-94, -66, 40, 'AKHBAR', { fill: '#222', sw: 0 }) + T(94, -66, 40, 'KHABREIN', { fill: '#222', sw: 0 });
  for (const sx of [-170, 20]) { g += `<rect x="${sx}" y="-46" width="70" height="56" fill="#bdb6a4" stroke="${C.ink}" stroke-width="3"/>`; for (let k = 0; k < 7; k++) g += `<path d="M${sx + (k < 3 ? 82 : 0)},${-38 + k * 21} h${k < 3 ? 66 : 148}" stroke="#8d8778" stroke-width="5"/>`; }
  return g + '</g>';
}
function balti(x, y, s, rot = 0, water = 1) {   // steel bucket (handle up)
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-56,-70 Q0,-150 56,-70" stroke="#777f88" stroke-width="8" fill="none"/><path d="M-62,-70 H62 L46,50 H-46Z" fill="#b8c4cc" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-58,-40 H58" stroke="#8d99a2" stroke-width="5"/>${water ? `<ellipse cy="-70" rx="62" ry="15" fill="#7fd0ff" stroke="${C.ink}" stroke-width="5"/>` : `<ellipse cy="-70" rx="62" ry="15" fill="#6b757d" stroke="${C.ink}" stroke-width="5"/>`}</g>`;
}
// a big arc of water from (x0,y0) to (x1,y1); k 0..1 progress, then it bursts
function waterArc(x0, y0, x1, y1, k, t, s = 1) {
  if (k <= 0 || k >= 1) return '';
  const pt = u => [lerp(x0, x1, u), lerp(y0, y1, u) - 70 * s * Math.sin(Math.PI * u)], a = clamp(k * 1.9 - .9), b = clamp(k * 1.9);
  let up = '', dn = ''; for (let i = 0; i <= 14; i++) { const u = lerp(a, b, i / 14), [x, y] = pt(u), w = 92 * s * Math.sin(Math.PI * (.12 + .88 * i / 14)) * (1 + .15 * Math.sin(t * 30 + i * 2)); up += `${i ? 'L' : 'M'}${x.toFixed(1)},${(y - w).toFixed(1)} `; dn = `L${x.toFixed(1)},${(y + w).toFixed(1)} ` + dn; }
  let g = `<path d="${up}${dn}Z" fill="#7fd0ff" stroke="#2f7fd6" stroke-width="6" stroke-linejoin="round" opacity=".92"/><path d="${up}" fill="none" stroke="#fff" stroke-width="10" opacity=".7" transform="translate(0,${22 * s})"/>`;
  for (let i = 0; i < 16; i++) { const u = clamp(lerp(a, b, hs(i + 3))), [x, y] = pt(u); g += `<circle cx="${(x + (hs(i) - .5) * 220 * s).toFixed(0)}" cy="${(y + (hs(i + 7) - .5) * 260 * s).toFixed(0)}" r="${(7 + 10 * hs(i + 1)) * s}" fill="#bfe9ff" stroke="#2f7fd6" stroke-width="3"/>`; }
  return g;
}
function splashBurst(x, y, s, k) {   // crown splash at the hit point
  if (k <= 0 || k >= 1) return '';
  let g = '';
  for (let i = 0; i < 18; i++) { const a = -Math.PI * (i + .5) / 18, r = (90 + 330 * eout(k)) * (.6 + .5 * hs(i + 2)) * s, x1 = x + Math.cos(a) * r, y1 = y + Math.sin(a) * r * .85 + 420 * k * k * s; g += `<path transform="translate(${x1.toFixed(0)},${y1.toFixed(0)}) rotate(${(a * 180 / Math.PI + 90).toFixed(0)}) scale(${(s * (1 - k * .5)).toFixed(2)})" d="M0,-30 q18,30 0,48 q-18,-18 0,-48Z" fill="#9adcff" stroke="#2f7fd6" stroke-width="4"/>`; }
  return g;
}
const drips = (x, y, w, t, n = 6, s = 1) => { let g = ''; for (let i = 0; i < n; i++) { const u = (t * 1.2 + hs(i)) % 1; g += `<path transform="translate(${(x + (hs(i + 4) - .5) * w).toFixed(0)},${(y + 260 * s * u * u).toFixed(0)}) scale(${s})" d="M0,-18 q11,18 0,28 q-11,-10 0,-28Z" fill="#9adcff" stroke="#2f7fd6" stroke-width="3" opacity="${(1 - u * .7).toFixed(2)}"/>`; } return g; };
function nearMiss(n, t, a, y) {   // stamped "BAAL BAAL BACHE!" with the count
  const k = seg(t, a, a + .25), o = 1 - seg(t, a + 1.1, a + 1.35); if (k <= 0 || o <= 0) return '';
  return `<g transform="translate(540,${y}) scale(${lerp(2, 1, eout(k)).toFixed(3)}) rotate(-5)" opacity="${o.toFixed(2)}"><rect x="-330" y="-92" width="660" height="132" rx="24" fill="#fff" stroke="${C.red}" stroke-width="12"/>${T(-30, 10, 76, 'BAAL BAAL BACHE!', { fill: C.red, sw: 0, ls: 1 })}<circle cx="322" cy="-70" r="58" fill="${C.gold}" stroke="${C.ink}" stroke-width="7"/>${T(322, -46, 70, String(n), { fill: '#fff', shadow: '#000', sw: 8 })}</g>`;
}
// ---------- Ep 23 flash: Ammar's half-built site; the ghirni (pulley) has hooked Baba's tiffin ----------
function bigTiffin(x, y, s, rot = 0, t = 0, open = 0) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-66,10 V-40 Q0,-96 66,-40 V10" stroke="#777f88" stroke-width="10" fill="none"/>${[0, 1, 2].map(k => `<rect x="-74" y="${6 + k * 62}" width="148" height="58" rx="12" fill="${['#dfe6ea', '#c9d3d9', '#dfe6ea'][k]}" stroke="${C.ink}" stroke-width="6"/><path d="M-60,${22 + k * 62} h70" stroke="#fff" stroke-width="7" opacity=".8"/>`).join('')}<g transform="rotate(${-34 * open} -70 4)"><path d="M-78,8 Q0,-30 78,8Z" fill="#b8c4cc" stroke="${C.ink}" stroke-width="6"/></g>${T(0, 112, 40, 'BABA', { fill: '#2050c0', sw: 0 })}${open ? [0, 1, 2].map(i => { const u = (t * 1.6 + i / 3) % 1; return `<path transform="translate(${60 + 30 * u},${10 + 360 * u * u})" d="M0,-20 q13,20 0,32 q-13,-12 0,-32Z" fill="#f0b429" stroke="#a86b00" stroke-width="4" opacity="${(1 - u * .6).toFixed(2)}"/>`; }).join('') : ''}</g>`;
}
function siteRow(t) {   // d = 1.3: a half-built brick house with bamboo scaffold
  const x0 = 1500, w = 900, y = HB(1900) + 60;
  let g = `<rect x="${x0}" y="${y - 1250}" width="${w}" height="1300" fill="#c8693f" stroke="${C.ink}" stroke-width="7"/>`;
  for (let r = 0; r < 24; r++) g += `<path d="M${x0},${y - 1250 + r * 54} h${w}" stroke="#a04e2a" stroke-width="4"/>`;
  for (let f = 0; f < 3; f++) { g += `<rect x="${x0 - 30}" y="${y - 430 - f * 400}" width="${w + 60}" height="34" fill="#b9b2a5" stroke="${C.ink}" stroke-width="6"/>`; for (let k = 0; k < 3; k++) g += `<rect x="${x0 + 70 + k * 290}" y="${y - 330 - f * 400}" width="170" height="220" fill="#3a2a22" stroke="${C.ink}" stroke-width="6"/>`; }
  for (let k = 0; k < 5; k++) g += bamboo(x0 + 20 + k * 215, y + 20, y - 1320, 20);
  for (let f = 0; f < 4; f++) g += `<rect x="${x0 - 40}" y="${y - 240 - f * 300}" width="${w + 80}" height="18" rx="8" fill="#c9a25a" stroke="${C.ink}" stroke-width="4"/>`;
  return g;
}
Object.assign(SKS, { dadaAbuNG: 1.12 });

// tally for big counts (10+): small bundles of five + the count on its own line
function tally22(n, label, k) {
  if (k <= 0) return '';
  let g = `<g transform="translate(540,${WIDE ? VY0 + 180 : 330}) scale(${back(k)})"><rect x="-350" y="-120" width="700" height="250" rx="34" fill="#fff" stroke="${C.ink}" stroke-width="8"/>${T(0, -52, 56, label, { fill: C.ink, sw: 0 })}`;
  for (let i = 0; i < n; i++) { const b = Math.floor(i / 5), m = i % 5, x = -310 + b * 122; g += m < 4 ? `<path d="M${x + m * 24},-14 v56" stroke="${C.red}" stroke-width="11" stroke-linecap="round"/>` : `<path d="M${x - 14},36 L${x + 86},-8" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/>`; }
  return g + T(195, 46, 84, n + ' BAAR!', { fill: C.red, sw: 0 }) + T(0, 108, 40, 'phir se?!', { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 }) + '</g>';
}
