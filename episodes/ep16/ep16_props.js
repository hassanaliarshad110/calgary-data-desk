// ======================= EPISODE 16 — "Kinaare Ki Kashti": the RIVER PICNIC set (2.5D) =======================
// Layers: sky/sun (50) · clouds (12) · far blue hills (6) · green hills + far village (4) · far bank with trees, reeds, a grazing bhains (2)
// · RIVER (d = 1.25: flowing water, the little wooden kashti, the old stone JHARNA/weir at WX where the river drops)
// · picnic WC hut + kikar trees (1.3, drawn behind the near bank) · NEAR BANK (1, action plane: dari, tiffin, khoonta, life jackets)
// · foreground reeds + a tree branch (.65, blurred).
Object.assign(SPK, { MAMA: '#1f7a78', BABA: '#3d5a80', BASIM: '#e07a2c', SAKINA: '#17917f', 'DADA ABU': '#8a6d2f', AMMAR: '#d08a00', LATIFA: '#e76f51' });
const RD = 1.25;                 // river layer depth
const WY = 1010;                 // boat waterline (river coords)
const FYB = 1330;                 // feet line on the near bank (action plane, flat)
const EDGE = 1195;               // where the bank meets the water (action plane)
const WX = 2380;                 // the jharna (weir) line in river coords
const KX = 430;                  // the khoonta (stake) on the bank edge
const MXR = -120, QXR = 30, SKXR = 170, BBXR = 560, DAX = -330, LTXR = 760, AMX = 1150;   // Mama, Qasim, Sakina, Baba, Dada Abu, Latifa, Ammar (bank x)
const HUT = { x: -900, w: 300, top: 760, base: 1120 };   // the picnic-spot WC hut (d = 1.3)
const basimJ = skFn('basimJ'), munni = skFn('munni'), ammarK = skFn('ammar'), dadaK = skFn('dadaAbu');
const onBank = (d, cam, x, fn, o, sh = { w: 90 }, dy = 0) => at(d, cam, x, FYB + dy, fn, o, sh);
const QB = (cam, x, o, sh = { w: 110 }, dy = 0) => onBank(1, cam, x, susu, Object.assign({ s: SQ, t: 0, blink: 0 }, o), sh, dy);
const mamaB = (cam, x, o = {}, dy = 0) => at(1, cam, x, FYB + dy, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const feetB = (cam, x, dy = 0) => proj(1, cam, x, FYB + dy);
const riverDefs = `<defs><linearGradient id="rivG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb0de"/><stop offset=".35" stop-color="#3f8fc8"/><stop offset="1" stop-color="#2a6fa6"/></linearGradient>
 <linearGradient id="rivLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d9fd2"/><stop offset="1" stop-color="#235f92"/></linearGradient>
 <linearGradient id="bankG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc565"/><stop offset=".25" stop-color="#7ab656"/><stop offset="1" stop-color="#5f9a43"/></linearGradient>
 <linearGradient id="hillG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb36a"/><stop offset="1" stop-color="#5e9450"/></linearGradient></defs>`;

// ---------- far layers ----------
function farHills(t, cam) {
  let g = '';
  let p = 'M-2600,820'; for (let x = -2600; x <= 3800; x += 200) p += ` Q${x + 100},${720 + 60 * Math.sin(x * .004)} ${x + 200},${790 + 40 * Math.sin(x * .007 + 1)}`;
  g += layer(6, cam, `<path d="${p} L3800,1400 L-2600,1400Z" fill="#9db8c9"/>` + haze(760, 1000, .5, '#e6f1f6'));
  let q = 'M-2600,880'; for (let x = -2600; x <= 3800; x += 160) q += ` Q${x + 80},${810 + 50 * Math.sin(x * .006 + 2)} ${x + 160},${860 + 30 * Math.sin(x * .009)}`;
  let v = '';
  for (let i = 0; i < 9; i++) { const x = -1800 + i * 560 + 120 * hs(i + 4), y = 870 + 20 * hs(i); v += `<rect x="${x}" y="${y - 50}" width="70" height="50" fill="#e9d8c4" stroke="#7a6a5a" stroke-width="3"/><path d="M${x - 8},${y - 50} L${x + 35},${y - 82} L${x + 78},${y - 50}Z" fill="#b5654a" stroke="#7a6a5a" stroke-width="3"/>`; }
  for (let i = 0; i < 26; i++) { const x = -2400 + i * 240 + 60 * hs(i), r = 40 + 30 * hs(i + 9); v += `<circle cx="${x}" cy="${885 - r * .6}" r="${r}" fill="${i % 2 ? '#4f8a45' : '#5f9a52'}"/>`; }
  g += layer(4, cam, `<path d="${q} L3800,1400 L-2600,1400Z" fill="url(#hillG)"/>` + v) + veil(.22);
  return g;
}
function farBank(t, cam) {   // d = 2: grass strip, trees, reeds, a grazing buffalo, egrets; water below it (so no seam)
  let g = `<rect x="-2600" y="905" width="6400" height="600" fill="#4f9bd0"/><path d="M-2600,912 Q600,898 3800,914 L3800,935 L-2600,935Z" fill="#6c9b4c"/>`;
  g += `<rect x="-2600" y="860" width="6400" height="56" fill="#7cb76a"/>`;
  for (let i = 0; i < 22; i++) { const x = -2400 + i * 290 + 80 * hs(i + 1), r = 80 + 55 * hs(i + 3), sway = 4 * Math.sin(t * .8 + i);
    g += `<path d="M${x - 10},${880} L${x - 6},${880 - r * 1.2} L${x + 6},${880 - r * 1.2} L${x + 12},${880}Z" fill="#6b4a2a"/><g transform="rotate(${sway * .3} ${x} ${880 - r * 1.2})"><circle cx="${x}" cy="${880 - r * 1.5}" r="${r}" fill="${i % 3 ? '#3c9a4a' : '#2e7d32'}" stroke="${C.ink}" stroke-width="4"/><circle cx="${x - r * .4}" cy="${880 - r * 1.75}" r="${r * .5}" fill="#58b062" opacity=".7"/></g>`; }
  for (let i = 0; i < 60; i++) { const x = -2500 + i * 105 + 30 * hs(i + 7), h = 30 + 30 * hs(i); g += `<path d="M${x},912 q${4 + 3 * Math.sin(t * 2 + i)},-${h / 2} ${8 + 6 * Math.sin(t * 2 + i)},-${h}" stroke="#4e7d36" stroke-width="5" fill="none"/>`; }
  // a buffalo grazing on the far bank (head bobbing)
  const bx = 300, by = 880, nod = 8 * Math.sin(t * 1.3);
  g += `<g transform="translate(${bx},${by})"><ellipse cx="0" cy="-44" rx="70" ry="34" fill="#3b3b44" stroke="${C.ink}" stroke-width="4"/><rect x="-55" y="-24" width="14" height="30" fill="#3b3b44"/><rect x="35" y="-24" width="14" height="30" fill="#3b3b44"/><g transform="translate(-70,${-40 + nod})"><ellipse rx="26" ry="18" fill="#3b3b44" stroke="${C.ink}" stroke-width="4"/><path d="M-10,-12 q-18,-14 -30,0 M10,-12 q18,-14 30,0" stroke="#d9d2c3" stroke-width="6" fill="none"/></g></g>`;
  // egrets (bagla) flying slowly
  for (let i = 0; i < 4; i++) { const x = ((i * 700 + t * 60) % 4200) - 1500, y = 560 + 60 * i + 10 * Math.sin(t * 2 + i), f = Math.sin(t * 6 + i) * 14; g += `<path d="M${x - 30},${y + f} Q${x - 12},${y - 6} ${x},${y} Q${x + 12},${y - 6} ${x + 30},${y + f}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  return layer(2, cam, g);
}
// ---------- the river (d = RD): returns svg in river coords ----------
const ledgeX = y => WX + (y - 880) * .12;          // the weir line leans a little into depth
function riverBody(t, o = {}) {
  const flow = o.flow ?? 1;
  let g = `<rect x="-2600" y="880" width="${WX + 2600}" height="900" fill="url(#rivG)"/>`;
  g += `<path d="M${ledgeX(880)},880 L4200,880 L4200,1780 L${ledgeX(1780)},1780Z" fill="url(#rivLow)"/>`;
  // ripples: faster towards the jharna
  for (let i = 0; i < 46; i++) { const y = 905 + (i % 12) * 52 + 10 * hs(i), sp = 90 + 60 * hs(i + 2), x0 = -2400 + ((i * 431 + t * sp * flow) % (WX + 2300)), w = 60 + 50 * hs(i + 5);
    if (x0 + w > ledgeX(y) - 10) continue;
    g += `<path d="M${x0.toFixed(1)},${y.toFixed(1)} q${w / 4},-10 ${w / 2},0 q${w / 4},10 ${w / 2},0" stroke="#d6efff" stroke-width="${4 + 2 * (i % 3)}" fill="none" opacity="${(.45 + .3 * hs(i + 9)).toFixed(2)}"/>`; }
  // sparkles on the water (sun glints)
  for (let i = 0; i < 18; i++) { const x = -1800 + i * 230 + 50 * Math.sin(t + i), y = 930 + 40 * hs(i + 1) + (i % 4) * 70, k = .5 + .5 * Math.sin(t * 5 + i * 1.7); if (x > ledgeX(y) - 20) continue; g += `<path d="M${x},${y - 10 * k} L${x + 4},${y} L${x},${y + 10 * k} L${x - 4},${y}Z" fill="#fff" opacity="${(.8 * k).toFixed(2)}"/>`; }
  // current arrows (faint chevrons) near the weir
  for (let i = 0; i < 6; i++) { const u = (t * .9 + i / 6) % 1, x = WX - 650 + u * 600, y = 960 + (i % 3) * 120; g += `<path d="M${x},${y - 14} l18,14 l-18,14" stroke="#e8f6ff" stroke-width="6" fill="none" opacity="${(.5 * Math.sin(u * Math.PI)).toFixed(2)}"/>`; }
  // the jharna: stone ledge + falling foam curtain + spray (animated)
  let st = ''; for (let k = 0; k < 14; k++) { const y = 885 + k * 62, x = ledgeX(y); st += `<rect x="${(x - 26).toFixed(1)}" y="${y}" width="44" height="56" rx="12" fill="${k % 2 ? '#9a978f' : '#aaa69c'}" stroke="${C.ink}" stroke-width="3"/>`; }
  g += st;
  let fo = ''; for (let k = 0; k < 40; k++) { const y = 885 + (k % 20) * 44, x = ledgeX(y) + 18, u = (t * 1.6 + hs(k)) % 1; fo += `<path d="M${x.toFixed(1)},${y} q${(30 + 60 * u).toFixed(1)},${(6 + 30 * u).toFixed(1)} ${(70 + 90 * u).toFixed(1)},${(50 + 40 * u).toFixed(1)}" stroke="#fff" stroke-width="${(10 - 6 * u).toFixed(1)}" fill="none" stroke-linecap="round" opacity="${(.9 - .6 * u).toFixed(2)}"/>`; }
  for (let k = 0; k < 16; k++) { const u = (t * .8 + hs(k + 3)) % 1, y = 900 + hs(k) * 820, x = ledgeX(y) + 90 + 160 * u; fo += `<circle cx="${x.toFixed(1)}" cy="${(y - 30 * u).toFixed(1)}" r="${(10 + 26 * u).toFixed(1)}" fill="#fff" opacity="${(.55 * (1 - u)).toFixed(2)}"/>`; }
  g += fo;
  if (o.extra) g += o.extra;
  return g;
}
// ---------- the picnic WC hut (d = 1.3) ----------
function wcHut(t, o = {}) {
  const W0 = HUT, open = o.open || 0, glow = o.glow || 0;
  let g = castShadow(W0.x + W0.w / 2, W0.base + 4, W0.w + 60, 200, .2);
  g += `<rect x="${W0.x - 30}" y="${W0.top - 10}" width="${W0.w + 60}" height="${W0.base - W0.top + 10}" fill="#d98c63" stroke="${C.ink}" stroke-width="6"/>`;
  for (let r = 0; r < 9; r++) for (let c = 0; c < 5; c++) g += `<rect x="${W0.x - 30 + c * 76 + (r % 2) * 38}" y="${W0.top + r * 40}" width="70" height="34" fill="none" stroke="#b56a45" stroke-width="2" opacity=".6"/>`;
  g += `<path d="M${W0.x - 60},${W0.top - 10} L${W0.x + W0.w / 2},${W0.top - 120} L${W0.x + W0.w + 60},${W0.top - 10}Z" fill="#8a5a3a" stroke="${C.ink}" stroke-width="6"/>`;
  // the door (opens outward to the left)
  const dx = W0.x + 50, dw = W0.w - 100, dt = W0.top + 60;
  if (glow > 0) g += `<rect x="${dx}" y="${dt}" width="${dw}" height="${W0.base - dt}" fill="#fff6c8"/>`;
  const sx = 1 - .95 * open;
  g += `<g transform="translate(${dx},${dt}) scale(${sx},1)"><rect width="${dw}" height="${W0.base - dt}" fill="#3a8dde" stroke="${C.ink}" stroke-width="6"/><rect x="18" y="30" width="${dw - 36}" height="110" rx="8" fill="none" stroke="#2a6fb0" stroke-width="6"/><rect x="18" y="170" width="${dw - 36}" height="110" rx="8" fill="none" stroke="#2a6fb0" stroke-width="6"/><circle cx="${dw - 20}" cy="160" r="10" fill="#c9a24a" stroke="${C.ink}" stroke-width="3"/></g>`;
  if (glow > 0) { g += `<rect x="${dx}" y="${W0.base - 10}" width="${dw}" height="12" fill="#ffd34a" opacity="${glow}"/>`; g += `<rect x="${dx - 6}" y="${dt - 6}" width="${dw + 12}" height="${W0.base - dt + 12}" fill="none" stroke="#ffd34a" stroke-width="${8 + 6 * glow}" opacity="${(.6 * glow).toFixed(2)}" style="mix-blend-mode:screen"/>`; }
  g += `<g transform="translate(${W0.x + W0.w / 2},${W0.top + 20})"><rect x="-60" y="-34" width="120" height="58" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="5"/>${T(0, 12, 42, 'WC', { fill: '#2a6fb0', sw: 0, ls: 4 })}</g>`;
  return g;
}
function kikar(x, y, s, t, seed = 0) {   // a flat-topped kikar tree
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 C-10,-120 -30,-220 -60,-300 M14,0 C12,-120 30,-220 70,-290 M0,0 V-260" stroke="#6b4a2a" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 6; i++) { const cx = -150 + i * 60, cy = -320 - 30 * Math.sin(i * 1.3 + seed); g += `<ellipse cx="${cx}" cy="${cy + 3 * Math.sin(t + i)}" rx="110" ry="46" fill="${i % 2 ? '#4f8f3f' : '#5fa34a'}" stroke="${C.ink}" stroke-width="4"/>`; }
  return g + '</g>';
}
// ---------- near bank (action plane) ----------
function dari(x, y, w = 520) {
  let g = `<g transform="translate(${x},${y})"><path d="M${-w / 2},0 L${w / 2},0 L${w / 2 + 60},120 L${-w / 2 - 60},120Z" fill="#c0392b" stroke="${C.ink}" stroke-width="5"/>`;
  for (let k = 0; k < 6; k++) g += `<path d="M${-w / 2 - k * 10 + 20},${10 + k * 20} H${w / 2 + k * 10 - 20}" stroke="${k % 2 ? '#f4d35e' : '#1d3557'}" stroke-width="8"/>`;
  return g + '</g>';
}
const tiffinStack = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-34" y="-110" width="68" height="110" rx="10" fill="#c9cfd6" stroke="${C.ink}" stroke-width="4"/><path d="M-34,-74 h68 M-34,-38 h68" stroke="${C.ink}" stroke-width="3"/><path d="M-26,-110 q26,-40 52,0" stroke="${C.ink}" stroke-width="5" fill="none"/></g>`;
const thermos = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-100" width="44" height="100" rx="12" fill="#e63946" stroke="${C.ink}" stroke-width="4"/><rect x="-18" y="-120" width="36" height="24" rx="6" fill="#ddd" stroke="${C.ink}" stroke-width="4"/></g>`;
function khoonta(x, y, s = 1, frayed = 1) {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 L-12,-110 L12,-110 L14,0Z" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/><ellipse cx="0" cy="-110" rx="13" ry="5" fill="#b07a46" stroke="${C.ink}" stroke-width="3"/>`;
  g += `<path d="M-14,-70 q14,10 28,0" stroke="#d9c38f" stroke-width="7" fill="none"/>`;
  if (frayed) g += `<path d="M14,-70 l26,8 M14,-70 l22,-8 M14,-70 l28,0" stroke="#d9c38f" stroke-width="4"/>`;
  return g + '</g>';
}
function lifeJacket(x, y, s, rot = 0) {   // an orange life jacket (flat, as on the stack or held)
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><path d="M-60,-70 L-24,-80 Q0,-50 24,-80 L60,-70 L66,60 L-66,60Z" fill="#ff7a1a" stroke="${C.ink}" stroke-width="5"/><path d="M0,-50 V60" stroke="${C.ink}" stroke-width="4"/><rect x="-62" y="0" width="124" height="14" fill="#e9ecef" stroke="${C.ink}" stroke-width="3"/><rect x="-10" y="-10" width="20" height="40" rx="4" fill="#222"/></g>`;
}
function ljStack(x, y, s, n = 4) { let g = ''; for (let i = 0; i < n; i++) g += lifeJacket(x + (i % 2 ? 6 : -6), y - i * 26, s, (i % 2 ? 4 : -3)); return g; }
function warnBoard(x, y, s, t) {   // KHATRA! AAGE JHARNA board on the bank near the weir
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(${2 * Math.sin(t * .7)})"><rect x="-8" y="-200" width="16" height="200" fill="#6b4a2a" stroke="${C.ink}" stroke-width="3"/><rect x="-120" y="-300" width="240" height="120" rx="10" fill="#ffd23f" stroke="${C.ink}" stroke-width="6"/>${T(0, -252, 46, 'KHATRA!', { fill: '#e0222c', sw: 0, ls: 2 })}${T(0, -200, 34, 'AAGE JHARNA', { fill: '#111', sw: 0, ls: 1 })}</g>`;
}
function nearBank(t, o = {}) {   // d = 1
  let g = `<path d="M-2600,${EDGE} Q0,${EDGE - 14} 1400,${EDGE + 6} T4200,${EDGE} L4200,2400 L-2600,2400Z" fill="url(#bankG)"/>`;
  g += `<path d="M-2600,${EDGE} Q0,${EDGE - 14} 1400,${EDGE + 6} T4200,${EDGE}" stroke="#7a5a3a" stroke-width="16" fill="none"/><path d="M-2600,${EDGE + 12} Q0,${EDGE - 2} 1400,${EDGE + 18} T4200,${EDGE + 12}" stroke="#a98a5a" stroke-width="8" fill="none" opacity=".7"/>`;
  // lapping water at the edge
  for (let i = 0; i < 24; i++) { const x = -2400 + i * 280 + 40 * Math.sin(t * 1.5 + i); g += `<path d="M${x},${EDGE - 6} q30,-8 60,0" stroke="#d6efff" stroke-width="5" fill="none" opacity="${(.5 + .3 * Math.sin(t * 3 + i)).toFixed(2)}"/>`; }
  // grass tufts + little flowers
  for (let i = 0; i < 70; i++) { const x = -2500 + i * 95 + 30 * hs(i + 2), y = EDGE + 60 + (i % 5) * 70 + 20 * hs(i); g += `<path d="M${x},${y} l-8,-24 M${x},${y} l0,-30 M${x},${y} l9,-24" stroke="#4e8a36" stroke-width="4"/>`; if (i % 4 === 0) g += `<circle cx="${x + 14}" cy="${y - 20}" r="6" fill="${i % 8 ? '#ffd23f' : '#ff6fae'}"/>`; }
  // picnic: dari, tiffin, thermos, plates, basket
  g += dari(-250, FYB - 120, 560) + tiffinStack(-120, FYB - 40, .9) + thermos(-20, FYB - 30, .8);
  g += `<ellipse cx="-350" cy="${FYB - 50}" rx="46" ry="14" fill="#f1f1f1" stroke="${C.ink}" stroke-width="4"/><circle cx="-360" cy="${FYB - 58}" r="10" fill="#e9a23b"/><circle cx="-340" cy="${FYB - 56}" r="9" fill="#e9a23b"/>`;
  g += `<g transform="translate(-480,${FYB - 30})"><path d="M-50,-60 h100 l-10,60 h-80z" fill="#d9a35a" stroke="${C.ink}" stroke-width="4"/><path d="M-40,-60 q40,-50 80,0" stroke="${C.ink}" stroke-width="5" fill="none"/><circle cx="-12" cy="-66" r="14" fill="#e63946"/><circle cx="14" cy="-68" r="13" fill="#f4a261"/></g>`;
  // the khoonta at the edge (rope loop slipped off)
  g += castShadow(KX, EDGE + 30, 30, 80, .2) + khoonta(KX, EDGE + 34, 1, o.frayed ?? 1);
  if (o.newRope) g += o.newRope;
  // the life-jacket stack (only after Ammar brings them)
  if (o.lj) g += ljStack(o.lj[0], o.lj[1], .9, 4);
  g += warnBoard(1900, EDGE + 40, .9, t);
  return g;
}
function bankFG(t, cam) {   // foreground reeds (d = .65) + a kikar branch top-left
  let g = '';
  for (let i = 0; i < 26; i++) { const x = -1800 + i * 190 + 60 * hs(i + 11), h = 160 + 120 * hs(i), sw = 10 * Math.sin(t * 1.2 + i); if (i % 3 === 1) continue;
    g += `<path d="M${x},2000 q${sw},-${h / 2} ${sw * 2 + 10},-${h}" stroke="#3f7a2a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M${x + 30},2000 q${sw},-${h / 2.4} ${sw * 2 - 20},-${h * .8}" stroke="#5f9a43" stroke-width="11" fill="none" stroke-linecap="round"/>`;
    if (i % 4 === 0) g += `<ellipse cx="${x + sw * 2 + 10}" cy="${2000 - h - 30}" rx="12" ry="40" fill="#8a6a3a" transform="rotate(${sw} ${x + sw * 2 + 10} ${2000 - h - 30})"/>`; }
  return layer(.65, cam, g);
}
// whole set: {back (up to the river incl. boat), mid (hut + bank), front}. o.boat = svg in river coords; o.riverExtra; o.hut {open, glow}
function river16(t, cam, o = {}) {
  let back = skyL(t, cam, {}) + farHills(t, cam) + farBank(t, cam) + veil(.12);
  back += layer(RD, cam, riverBody(t, o) + (o.boat || ''));
  back += layer(1.3, cam, kikar(HUT.x - 360, 1150, 1.1, t, 1) + kikar(HUT.x + 620, 1140, .9, t, 2) + wcHut(t, o.hut || {}) + (o.hutGlow ? lightPool(HUT.x + HUT.w / 2, HUT.base + 30, 300 + 280 * (o.hut.open || 0), 70, o.hutGlow) : ''));
  back += layer(1, cam, nearBank(t, o) + (o.bankExtra || ''));
  const front = bankFG(t, cam) + motes(t, 16, 0, 300, 1080, 900, .35, 6);
  return { back, front };
}
// ---------- the kashti (river coords group). (x, y) = waterline centre; rot in degrees; o.who = svg inside (local coords) ----------
function kashti16(x, y, s, rot, t, o = {}) {
  const bob = o.bob ?? 1;
  let g = `<g transform="translate(${x.toFixed(1)},${(y + 6 * bob * Math.sin(t * 2.6)).toFixed(1)}) rotate(${(rot + 3 * bob * Math.sin(t * 2.1)).toFixed(2)}) scale(${s})">`;
  if (o.wake !== 0) g += `<ellipse cx="0" cy="42" rx="270" ry="26" fill="#1f5f8f" opacity=".35"/>`;
  g += `<path d="M-240,-46 L240,-46 L200,-30 L-200,-30Z" fill="#6f4520" stroke="${C.ink}" stroke-width="6"/>`;   // inner far gunwale
  g += o.who || '';
  g += `<path d="M-250,-50 Q-230,30 -150,52 L150,52 Q230,30 250,-50 Z" fill="#b5703a" stroke="${C.ink}" stroke-width="7"/>`;
  g += `<path d="M-236,-18 Q-200,34 -140,40 L140,40 Q200,34 236,-18" stroke="#8a5228" stroke-width="7" fill="none"/><path d="M-246,-44 H246" stroke="#7a4a22" stroke-width="8"/>`;
  g += `<circle cx="-226" cy="-30" r="9" fill="none" stroke="#555" stroke-width="5"/>`;   // bow ring (rope)
  if (o.ripples !== 0) for (let i = 0; i < 3; i++) { const u = (t * .9 + i / 3) % 1; g += `<ellipse cx="0" cy="48" rx="${(260 + 160 * u).toFixed(1)}" ry="${(22 + 14 * u).toFixed(1)}" fill="none" stroke="#e8f6ff" stroke-width="4" opacity="${(.6 * (1 - u)).toFixed(2)}"/>`; }
  return g + '</g>';
}
// local bow point -> river coords (same transforms as kashti16 without bob)
function bowPt(x, y, s, rot, t, bob = 1) { const r = (rot + 3 * bob * Math.sin(t * 2.1)) * Math.PI / 180, lx = -226 * s, ly = -30 * s; return { x: x + lx * Math.cos(r) - ly * Math.sin(r), y: y + 6 * bob * Math.sin(t * 2.6) + lx * Math.sin(r) + ly * Math.cos(r) }; }
// rope from (x0,y0) to (x1,y1) with sag (screen or layer coords)
function rope(x0, y0, x1, y1, sag = 60, w = 6, col = '#e9d9b0', taut = 0) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag * (1 - taut);
  return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="#6e5a3a" stroke-width="${w + 4}" fill="none" stroke-linecap="round"/><path d="M${x0.toFixed(1)},${y0.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${w * 2} ${w}"/>`;
}
// trailing rope in the water from the bow (river coords)
function trailRope(bx, by, t, len = 320) { let p = `M${bx.toFixed(1)},${by.toFixed(1)}`; for (let k = 1; k <= 12; k++) { const u = k / 12; p += ` L${(bx - len * u).toFixed(1)},${(by + 40 * u + 12 * Math.sin(t * 4 - u * 8) * u).toFixed(1)}`; } return `<path d="${p}" stroke="#e9d9b0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/>`; }
// Basim sitting in the boat (local boat coords)
const basimInBoat = (t, o = {}) => basim(Object.assign({ x: 10, y: 20, s: .92, t, move: 'scared', mt: t, yaw: -.3, expr: 'scared', amp: amp('BASIM') }, o));
// a splash burst (screen coords)
function splashFx(x, y, s, k) { if (k <= 0 || k >= 1) return ''; let g = ''; for (let i = 0; i < 12; i++) { const a = -Math.PI * (.1 + .8 * i / 11), r = (60 + 260 * k) * s; g += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r * 1.2 + 300 * k * k * s).toFixed(1)}" r="${(16 * s * (1 - k * .6)).toFixed(1)}" fill="#e8f6ff" stroke="#2f7fd6" stroke-width="3" opacity="${(1 - k).toFixed(2)}"/>`; } return g + `<ellipse cx="${x}" cy="${y}" rx="${(140 + 200 * k) * s}" ry="${(30 + 30 * k) * s}" fill="none" stroke="#fff" stroke-width="8" opacity="${(1 - k).toFixed(2)}"/>`; }
// the boat as a cut-away inset (drifting towards the jharna). bx = boat x in river coords
function boatInset(t, bx, k, cx = 830, cy = 600, r = 175, label = 'KASHTI JHARNE KI TARAF!', id = 'insB') {
  if (k <= 0) return '';
  const ic = camA(RD, bx + 160, WY - 60, .62, cx, cy);
  const S = river16(t, ic, { boat: kashti16(bx, WY, 1, 0, t, { who: basimInBoat(t) }) + trailRope(bx - 226, WY - 30, t) });
  return inset(cx, cy, r * back(k), S.back, id) + T(cx, cy + r + 52, 44, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}
// boat drift before the rescue: river x of the boat at absolute time a (cold → gag)
const driftX = a => 640 + 1250 * (1 - Math.exp(-a / 26)) + 6 * a;
