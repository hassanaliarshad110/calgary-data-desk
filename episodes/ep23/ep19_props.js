// ======================= EPISODE 19 — "Bakri Le Gayi Copy": props =======================
// CHAMELI the gali bakri (new), Qasim's blue homework copy + loose pages, single matkas, the matka-wala's thela with a 10-matka pyramid,
// a wooden wedge (patthar), the gali kids' crowd at the chowk, a simple cycle for the Ep 20 flash.
Object.assign(SPK, { '': '#888' });

// ---------- CHAMELI, the bakri (side view, faces right; flip -1 = faces left). Feet at (x, y). ----------
// o: s, flip, t, pose 'stand'|'run'|'jump'|'sit', chew (0/1), copy (0/1 holds the copy in her mouth), pg (0/1 holds one page), mood ''|'happy'|'scared'|'proud',
//    bleat 0..1 (mouth open), rot, look [dx,dy], blink
function bakri(o) {
  o = Object.assign({ x: 0, y: 0, s: 1, flip: 1, t: 0, pose: 'stand', chew: 0, copy: 0, pg: 0, mood: '', bleat: 0, rot: 0, look: [0, 0], blink: 0, tied: 0 }, o);
  const I = C.ink, W = '#f4efe6', B = '#7a4a2e', t = o.t, run = o.pose === 'run', jump = o.pose === 'jump', sit = o.pose === 'sit';
  const ph = t * 13, bob = run ? -10 * Math.abs(Math.sin(ph)) : (jump ? -6 : 0);
  let g = `<g transform="translate(${o.x.toFixed(1)},${o.y.toFixed(1)}) rotate(${o.rot.toFixed(1)}) scale(${(o.s * o.flip).toFixed(3)},${o.s.toFixed(3)})">`;
  const by = (sit ? -92 : -190) + bob;
  const leg = (lx, a, far) => {
    if (sit) return `<ellipse cx="${lx + 20}" cy="-16" rx="46" ry="18" fill="${far ? '#d8d0c2' : W}" stroke="${I}" stroke-width="5"/>`;
    const L1 = 70, L2 = 72, a2 = jump ? a * .3 + (lx > 0 ? -40 : 40) : a;
    return `<g transform="translate(${lx},${by + 40}) rotate(${a2.toFixed(1)})"><path d="M-11,0 L-9,${L1} L-7,${L1 + L2} M9,0 L9,${L1} L7,${L1 + L2}" stroke="${I}" stroke-width="0"/><rect x="-11" y="-6" width="22" height="${L1 + L2 - 8}" rx="9" fill="${far ? '#d8d0c2' : W}" stroke="${I}" stroke-width="5"/><path d="M-13,${L1 + L2 - 18} h26 l-3,16 h-20z" fill="#3a2a22" stroke="${I}" stroke-width="4"/></g>`;
  };
  const sw = run ? 34 * Math.sin(ph) : (jump ? 0 : 4 * Math.sin(t * 2));
  // tail (short, flicking up)
  const tf = 20 * Math.sin(t * (run ? 18 : 6));
  g += `<path d="M-128,${by - 34} q-26,${-30 + tf * .4} -14,${-58 + tf * .3}" stroke="${I}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-128,${by - 34} q-26,${-30 + tf * .4} -14,${-58 + tf * .3}" stroke="${W}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  g += leg(-92, -sw, 1) + leg(84, sw, 1);
  // body: white with brown patches, rope collar
  g += `<ellipse cx="0" cy="${by}" rx="142" ry="${sit ? 70 : 78}" fill="${W}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M-100,${by - 46} q40,-22 70,8 q6,42 -34,46 q-44,0 -36,-54z" fill="${B}" opacity=".92"/><path d="M30,${by + 6} q30,-20 56,4 q-2,30 -30,32 q-28,-4 -26,-36z" fill="${B}" opacity=".85"/>`;
  g += `<ellipse cx="-30" cy="${by - 52}" rx="70" ry="14" fill="#fff" opacity=".5"/>`;
  g += leg(-64, sw, 0) + leg(110, -sw, 0);
  // neck
  const hx = 150, hy = by - 108 + (o.chew ? 3 * Math.sin(t * 15) : 0) + (run ? 4 * Math.sin(ph * 2) : 0);
  g += `<path d="M84,${by - 52} Q120,${by - 110} ${hx - 6},${hy + 18} L${hx + 34},${hy + 46} Q140,${by + 10} 100,${by + 30}Z" fill="${W}" stroke="${I}" stroke-width="6" stroke-linejoin="round"/>`;
  g += `<path d="M98,${by - 40} Q126,${by - 70} 150,${by - 62}" stroke="#e5463b" stroke-width="12" fill="none"/>` + (o.tied ? `<path d="M130,${by - 60} q-60,120 -220,150" stroke="#c8a46a" stroke-width="8" fill="none"/>` : `<circle cx="140" cy="${by - 52}" r="11" fill="${C.gold}" stroke="${I}" stroke-width="4"/>`);
  // head
  g += `<g transform="translate(${hx},${hy}) rotate(${run ? 14 : (jump ? 8 : 2)})">`;
  // horns (curving back)
  g += `<path d="M-14,-46 Q-30,-96 -66,-104 Q-42,-86 -34,-44Z M10,-48 Q2,-100 -30,-116 Q-12,-92 -8,-46Z" fill="#d9c7a0" stroke="${I}" stroke-width="5" stroke-linejoin="round"/>`;
  // far ear
  const ew = 10 * Math.sin(t * (run ? 14 : 3));
  g += `<g transform="rotate(${30 + ew} -20 -26)"><ellipse cx="-20" cy="22" rx="18" ry="46" fill="${B}" stroke="${I}" stroke-width="5"/></g>`;
  // skull + muzzle
  g += `<path d="M-40,-30 Q-40,-62 6,-62 Q56,-60 78,-12 Q96,22 82,40 Q64,58 34,50 Q-6,44 -30,20 Q-46,4 -40,-30Z" fill="${W}" stroke="${I}" stroke-width="6"/>`;
  g += `<path d="M-6,-58 q26,-6 40,14 q-20,6 -40,-14z" fill="${B}" opacity=".8"/>`;
  // beard
  g += `<path d="M44,50 q-6,34 6,52 q10,-26 18,-50z" fill="#e8e0d0" stroke="${I}" stroke-width="4"/>`;
  // nostril + mouth
  const bl = o.bleat, cw = o.chew ? 4 * Math.sin(t * 15) : 0;
  g += `<ellipse cx="80" cy="6" rx="5" ry="7" fill="#7a3b3b"/>`;
  if (bl > .1) g += `<path d="M58,30 Q84,${30 + 30 * bl} 92,${30 + 6 * bl} Q80,${34 + 40 * bl} 58,${36 + 10 * bl}Z" fill="#7a2b2b" stroke="${I}" stroke-width="4"/><path d="M66,${36 + 20 * bl} q10,6 18,0" stroke="#f27a8a" stroke-width="6" fill="none"/>`;
  else g += `<path d="M56,${32 + cw} Q72,${42 + cw} 88,${30}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // the copy / page in her mouth
  if (o.copy) g += `<g transform="translate(104,${26 + cw}) rotate(${12 + 6 * Math.sin(t * (run ? 13 : 4))})">${copyBook(0, 0, .55, 0, 0, t)}</g>`;
  if (o.pg) g += `<g transform="translate(92,${38 + cw}) rotate(${18 + 8 * Math.sin(t * 4)})">${page(0, 0, .9, 0)}</g>`;
  // eye
  const happy = o.mood === 'happy' || o.mood === 'proud', scared = o.mood === 'scared';
  if (happy) g += `<path d="M4,-30 Q18,-46 32,-30" stroke="${I}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else { const r = scared ? 21 : 18; g += `<ellipse cx="18" cy="-26" rx="${r}" ry="${r * (1 - .9 * o.blink)}" fill="#fff" stroke="${I}" stroke-width="4"/>`; if (o.blink < .6) g += `<rect x="${12 + o.look[0]}" y="${-30 + o.look[1]}" width="16" height="9" rx="4" fill="#3a2410"/><circle cx="${16 + o.look[0]}" cy="${-33 + o.look[1]}" r="3.5" fill="#fff"/>`; }
  if (o.mood === 'proud') g += `<path d="M-2,-50 L36,-44" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`;
  if (scared) g += `<path d="M-4,-56 L36,-46" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M-30,-10 q8,14 0,22 q-8,-8 0,-22z" fill="#7fd0ff" stroke="#2f7fd6" stroke-width="3"/>`;
  // near ear
  g += `<g transform="rotate(${-24 - ew} 0 -24)"><ellipse cx="-8" cy="22" rx="18" ry="48" fill="${W}" stroke="${I}" stroke-width="5"/><ellipse cx="-8" cy="26" rx="9" ry="32" fill="#f2b8b0"/></g>`;
  g += '</g>';
  return g + '</g>';
}
// bakri on the lane at world x (+ shadow); o.lift = jump height
function bakriAt(cam, x, o = {}, d = 1) {
  const lift = o.lift || 0, p = proj(d, cam, x, G(x) + 40 - lift), f = proj(d, cam, x, G(x) + 40);
  return shadow(f.x - 10 * f.s, f.y + 4, 170 * f.s * clamp(1 - lift / 900, .3, 1), .85, { dx: -30 * f.s, skew: 35 }) + bakri(Object.assign({}, o, { x: p.x, y: p.y, s: (o.s || 1.15) * p.s, rot: (o.rot || 0) + (o.flatRot ? 0 : slopeAng(x) * (o.flip === -1 ? -1 : 1)) }));
}

// ---------- Qasim's homework copy (blue, "HOMEWORK" label); chewed 0..1 bites the corner ----------
function copyBook(x, y, s, rot = 0, chewed = 0, t = 0) {
  const bite = chewed > 0 ? `<path d="M70,-50 q-20,10 -14,26 q-16,4 -10,22 q-14,6 -6,22 L80,20 L80,-50Z" fill="#000" opacity="0"/>` : '';
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})">`;
  g += `<rect x="-80" y="-56" width="160" height="112" rx="8" fill="#2f6fd1" stroke="${C.ink}" stroke-width="6"/><rect x="-80" y="-56" width="20" height="112" fill="#1f4fa0" stroke="${C.ink}" stroke-width="4"/>`;
  g += `<rect x="-46" y="-30" width="110" height="42" rx="6" fill="#fff" stroke="${C.ink}" stroke-width="3"/>${T(9, -1, 22, 'HOMEWORK', { fill: '#1f4fa0', sw: 0, font: 'Baloo2', weight: 800, ls: 0 })}`;
  g += `<path d="M-40,28 h90 M-40,40 h70" stroke="#cfe0ff" stroke-width="4"/>`;
  if (chewed > 0) g += `<path d="M80,-56 L80,${-56 + 70 * chewed} q-16,-8 -20,-24 q-14,2 -14,-16 q-14,-4 -10,-22 q-6,-10 0,-14Z" fill="#c9a77a" stroke="${C.ink}" stroke-width="4"/>`;
  return g + bite + '</g>';
}
// a flying loose page (wobbling, with handwriting)
const flyPage = (x, y, s, t, i) => { const r = 40 * Math.sin(t * 5 + i * 1.7), sx = .6 + .4 * Math.cos(t * 6 + i); return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(s * sx).toFixed(3)},${s.toFixed(3)})"><rect x="-40" y="-52" width="80" height="104" rx="4" fill="#fffdf4" stroke="${C.ink}" stroke-width="4"/>${[0, 1, 2, 3, 4].map(k => `<path d="M-28,${-34 + k * 16} h${40 + 14 * hs(i * 5 + k)}" stroke="#4a6fd1" stroke-width="4"/>`).join('')}<path d="M-40,-30 h80" stroke="#f28b8b" stroke-width="2"/></g>`; };
// pages fluttering behind a moving point (world/screen independent: call with screen coords)
function pageTrail(x, y, s, t, dir = -1, n = 5, k = 1) {
  if (k <= 0) return '';
  let g = '';
  for (let i = 0; i < n; i++) { const u = (t * .9 + i / n) % 1; g += `<g opacity="${(k * (1 - u * .8)).toFixed(2)}">` + flyPage(x + dir * (60 + 520 * u) * s, y - 140 * s - 260 * s * Math.sin(u * 2.6) + 120 * s * u * u + 40 * s * hs(i), .7 * s, t, i) + '</g>'; }
  return g;
}

// ---------- matka (clay pot), centred on its base; crack 0..1 ----------
function matkaSvg(x, y, s, rot = 0, i = 0) {
  const c = ['#b5532d', '#c0632f', '#a94a28'][i % 3];
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-36,0 Q-70,-12 -66,-58 Q-62,-102 -26,-112 L-24,-122 L24,-122 L26,-112 Q62,-102 66,-58 Q70,-12 36,0Z" fill="${c}" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-128 h60 v10 h-60z" fill="${c}" stroke="${C.ink}" stroke-width="4"/><path d="M-62,-62 h124" stroke="#e6a35a" stroke-width="6" opacity=".8"/><path d="M-58,-46 ${[...Array(7)].map(() => 'l9,-8 l9,8').join(' ')}" stroke="#f2d0a0" stroke-width="4" fill="none" opacity=".8"/><ellipse cx="-34" cy="-74" rx="10" ry="22" fill="#fff" opacity=".25"/></g>`;
}
// pyramid slots on the thela deck (cart-local coords; deck top at y = -150)
const MSLOT = [[-195, -150], [-65, -150], [65, -150], [195, -150], [-130, -272], [0, -272], [130, -272], [-65, -394], [65, -394], [0, -516]];
// ---------- the matka-wala's thela: flat wooden cart, 2 big wheels, handles left, 10-matka pyramid, rope. ----------
// o: s, ang, roll, t, hide: set of slot indices not drawn (they are falling/caught), wob 0..1 (stack wobble), wedge 0..1 (stone under the wheel), goat: svg drawn on top
function matkaThela(o) {
  o = Object.assign({ x: 0, y: 0, s: 1, ang: 0, roll: 0, t: 0, hide: [], wob: 0, wedge: 0, goat: '', flip: 1, rope: 1 }, o);
  const I = C.ink;
  const wheel = cx => { let sp = ''; for (let k = 0; k < 8; k++) { const a = o.roll + k * Math.PI / 4; sp += `<path d="M${cx},-70 L${(cx + 58 * Math.cos(a)).toFixed(1)},${(-70 + 58 * Math.sin(a)).toFixed(1)}" stroke="#6b4a2a" stroke-width="7"/>`; } return `<circle cx="${cx}" cy="-70" r="70" fill="#3a2a1a" stroke="${I}" stroke-width="6"/><circle cx="${cx}" cy="-70" r="58" fill="#c9a06a" stroke="${I}" stroke-width="4"/>${sp}<circle cx="${cx}" cy="-70" r="14" fill="#6b4a2a" stroke="${I}" stroke-width="4"/>`; };
  let g = `<g transform="translate(${o.x.toFixed(1)},${o.y.toFixed(1)}) rotate(${o.ang.toFixed(2)}) scale(${(o.s * o.flip).toFixed(3)},${o.s.toFixed(3)})">`;
  // handles + front leg
  g += `<path d="M-250,-120 L-300,-4" stroke="#6b4a2a" stroke-width="16" stroke-linecap="round"/><path d="M-240,-150 L-420,-200 M-240,-118 L-420,-168" stroke="#8a5a2e" stroke-width="14" stroke-linecap="round"/>`;
  // deck
  g += `<rect x="-270" y="-160" width="540" height="40" rx="8" fill="#b07a46" stroke="${I}" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${-240 + k * 90},-160 v40" stroke="#7a5233" stroke-width="4"/>`).join('')}<rect x="-270" y="-124" width="540" height="12" fill="#7a5233"/>`;
  // straw padding
  g += `<path d="M-262,-158 ${[...Array(18)].map((_, k) => `l15,${-8 - 6 * hs(k)} l15,${8 + 6 * hs(k)}`).join(' ')}" stroke="#e8c76a" stroke-width="6" fill="none"/>`;
  // matkas (back to front: top first so the lower rows overlap)
  const hide = new Set(o.hide);
  for (let i = MSLOT.length - 1; i >= 0; i--) { if (hide.has(i)) continue; const [mx, my] = MSLOT[i], lv = my < -400 ? 3 : my < -300 ? 2 : my < -200 ? 1 : 0, w = o.wob * lv * (6 + 3 * lv) * Math.sin(o.t * 9 + i); g += matkaSvg(mx + w * 1.6, my, 1.0, w, i); }
  if (o.rope) g += `<path d="M-262,-150 Q-180,-320 -70,-440 M262,-150 Q180,-320 70,-440 M-250,-210 Q0,-180 250,-210" stroke="#c8a46a" stroke-width="7" fill="none" opacity="${hide.size ? .35 : .9}"/>`;
  if (o.goat) g += o.goat;
  g += wheel(-130) + wheel(150);
  if (o.wedge > 0) g += `<path d="M${200 + 40 * (1 - o.wedge)},0 l70,0 l-10,-40 z" fill="#9a9488" stroke="${I}" stroke-width="5" opacity="${clamp(o.wedge * 3).toFixed(2)}"/>`;
  return g + '</g>';
}
const THS = .62;   // thela scale on the lane
// thela on the lane at world x (screen svg), + shadow
function thelaM(cam, x, o = {}) {
  const p = proj(1, cam, x, G(x) + 30), a = slopeAng(x);
  return castShadow(p.x, p.y, 560 * THS * p.s, 120 * p.s, .25) + shadow(p.x - 30 * p.s, p.y + 4, 300 * p.s, .9, { dx: -40 * p.s, skew: 35 }) + matkaThela(Object.assign({ x: p.x, y: p.y, s: THS * p.s, ang: a, roll: x / 43 }, o));
}
// screen position of a matka slot on the lane thela
function slotPt(cam, x, i) {
  const p = proj(1, cam, x, G(x) + 30), a = slopeAng(x) * Math.PI / 180, s = THS * p.s, [mx, my] = MSLOT[i];
  return { x: p.x + s * (mx * Math.cos(a) - my * Math.sin(a)), y: p.y + s * (mx * Math.sin(a) + my * Math.cos(a)), s };
}
// the goat's standing point on top of the pyramid (cart-local)
const GOATTOP = [0, -640];

// ---------- crowd of gali kids at the chowk (screen, via the lane camera) ----------
const KIDX = [2540, 2670, 2800, 2940];
function kidsCrowd(cam, t, mode = 'play', k = 0) {   // mode: play | scared | run | cheer
  let g = '';
  const kc = [{ shirt: '#e5463b', hair: 'spiky' }, { shirt: '#22a35a', hair: 'side', glasses: 1 }, { shirt: '#ffb703', hair: 'spiky' }, { shirt: '#7b4fd6', hair: 'side' }];
  KIDX.forEach((x0, i) => {
    const run = mode === 'run' ? 260 * ease(k) * (i % 2 ? 1 : .7) : 0, x = x0 + run, ph = t * 6 + i;
    const arms = mode === 'cheer' ? [160 + 20 * Math.sin(ph * 2), 160 - 20 * Math.sin(ph * 2)] : (mode === 'scared' ? [140, 140] : [20 + 30 * Math.sin(ph), 20 - 30 * Math.sin(ph)]);
    const hop = mode === 'cheer' ? 24 * Math.abs(Math.sin(ph * 1.5)) : (mode === 'play' ? 8 * Math.abs(Math.sin(ph)) : 0);
    g += onLane(1, cam, x, kid, Object.assign({ s: .5, t, armL: arms[0], armR: arms[1], legL: mode === 'run' ? walkK(t + i, 30) : 0, legR: mode === 'run' ? -walkK(t + i, 30) : 0, mouth: mode === 'play' || mode === 'cheer' ? 'grin' : 'o', brow: mode === 'scared' ? 1 : 0, flip: mode === 'run' ? 1 : (i % 2 ? -1 : 1), look: mode === 'scared' ? [-8, -6] : [0, 0], blink: blink(t, 2.5, i) }, kc[i]), { w: 70 }, -hop);
  });
  return g;
}
// gilli-danda on the ground near the kids
const gilli = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s})"><rect x="-90" y="-8" width="180" height="16" rx="8" fill="#c98b5c" stroke="${C.ink}" stroke-width="4"/><path d="M120,-6 l50,0 l10,6 l-10,6 l-50,0 l-10,-6z" fill="#e0b47a" stroke="${C.ink}" stroke-width="4"/></g>`;

// ---------- simple cycle (Ep 20 flash) ----------
function cycle(x, y, s, t, rot = 0) {
  const r = t * 8, w = cx => `<circle cx="${cx}" cy="-60" r="60" fill="none" stroke="${C.ink}" stroke-width="9"/>${[0, 1, 2, 3].map(k => `<path d="M${cx},-60 l${(54 * Math.cos(r + k * .785)).toFixed(1)},${(54 * Math.sin(r + k * .785)).toFixed(1)}" stroke="#888" stroke-width="3"/>`).join('')}`;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})">${w(-110)}${w(110)}<path d="M-110,-60 L-30,-150 L80,-150 L110,-60 M-30,-150 L0,-60 L80,-150 M-50,-175 h44 M80,-150 L70,-200 h40" stroke="#1f5fa8" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-60" r="12" fill="#555"/></g>`;
}
function rope(x0, y0, x1, y1, sag = 60, w = 6, col = '#e9d9b0', taut = 0) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag * (1 - taut);
  return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="#6e5a3a" stroke-width="${w + 4}" fill="none" stroke-linecap="round"/><path d="M${x0.toFixed(1)},${y0.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${w * 2} ${w}"/>`;
}
