// ======================= EPISODE 21 — "Lift Mein Phanse": props + the 2.5D MALL ATRIUM + the LIFT-SHAFT CUTAWAY =======================
// MALL ATRIUM (camera world, flat floors): skylight roof (d 6) · far side of the atrium with 4 levels of shops, an escalator and tiny shoppers (d 3) ·
// festoon lanterns + jhandiyan across the void (d 1.6) · the left building wall with shopfronts on floors 2/3/4 (d 1.12) · the walkways (d 1) ·
// the GLASS LIFT TOWER (d 1: steel frame, cables, counterweight, the cabin with Dadi + Basim, glass landing doors, floor display, call button) ·
// glass balustrades (d .92) · near lantern bokeh (d .62).
// SHAFT CUTAWAY (Ep 20 flash look, its own camera): back wall (d 1.4) · rails, cables, slabs "4/3/2/1", the cabin interior (flickering bulb, mirror,
// handrail, button panel + big YELLOW ALARM BELL, side door) (d 1) · front girders (d .75), concrete section on both sides for the 16:9 frame.
// MALL WASHROOM CORRIDOR for the power scene (same WC door geometry as the aangan). Control-room inset (Ammar + the emergency-brake lever).
// The mall's big screen (Daniel + Amara). Ep 22 flash: Sakina's diary page flying down the gali at Mama.
Object.assign(SPK, { DADI: '#6b4f8f', BASIM: '#e07a2c', AMMAR: '#d08a00', DANIEL: '#c8102e', AMARA: '#7a1f3d' });
const FL = 1240, FH = 1000, LX = 1500, LW = 330, CH = 760;     // floor-3 feet line, floor height, lift tower centre / half width, cabin height
const camML = (wx, z = 1, sy = 1200, sx = 540, wy = FL) => ({ x: wx - sx, y: wy - sy, z, px: sx, py: sy });
function camMLK(t, K) { let c = camML(...K[0][1]); for (let i = 1; i < K.length; i++) { const [t0, a0, dur = .8] = K[i]; c = lerpCam(c, camML(...a0), ease(seg(t, t0, t0 + dur))); } return c; }
const atM = (cam, x, fn, o, sh = { w: 100 }, y = FL, d = 1) => at(d, cam, x, y, fn, o, sh);
const mamaM = (cam, x, o = {}, y = FL) => at(1, cam, x, y, ammi, Object.assign({ s: SAM, t: 0, phone: 0, blink: 0 }, o), { w: 140 });
const QM = (cam, x, o, y = FL) => at(1, cam, x, y, susu, Object.assign({ s: SQ, t: 0, blink: 0 }, o), { w: 110 });
const pM = (cam, x, y = FL) => proj(1, cam, x, y);
const SHOPC = ['#e76f51', '#2a9d8f', '#f4a261', '#8e6bbf', '#e9c46a', '#3a86ff', '#d1495b', '#06a77d'];
const SHOPW = ['KAPDE', 'JOOTE', 'KHILONE', 'MITHAI', 'KITABEIN', 'CHURIYAN', 'SWEATER', 'CHASHME'];
const mallDefs = `<defs><linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6fbff" stop-opacity=".45"/><stop offset=".5" stop-color="#bfe6f5" stop-opacity=".12"/><stop offset="1" stop-color="#e6fbff" stop-opacity=".35"/></linearGradient>
<linearGradient id="marbleG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3eee6"/><stop offset="1" stop-color="#d9d0c2"/></linearGradient>
<linearGradient id="skyLt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f5"/><stop offset="1" stop-color="#e7f6ff"/></linearGradient>
<linearGradient id="cabG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9b77c"/><stop offset=".5" stop-color="#f6e7c6"/><stop offset="1" stop-color="#d9b77c"/></linearGradient>
<linearGradient id="liftG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9aa3ad"/><stop offset=".5" stop-color="#dfe5ea"/><stop offset="1" stop-color="#9aa3ad"/></linearGradient>
<linearGradient id="steelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6f7882"/><stop offset=".45" stop-color="#c9d1d8"/><stop offset="1" stop-color="#5d6670"/></linearGradient>
<radialGradient id="lampG"><stop offset="0" stop-color="#fff8d0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe28a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd34a" stop-opacity="0"/></radialGradient>
<radialGradient id="redG"><stop offset="0" stop-color="#ff4a3a" stop-opacity=".8"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient>
<pattern id="hatch" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="40" height="40" fill="#7d7468"/><path d="M0,0 V40" stroke="#6a6157" stroke-width="10"/></pattern></defs>`;

// ---------- small props ----------
function shopIcon(k, x, y, s) {
  const g = `<g transform="translate(${x},${y}) scale(${s})">`;
  switch (k % 8) {
    case 0: return g + `<path d="M-40,-60 L-12,-70 Q0,-58 12,-70 L40,-60 L52,-24 L34,-18 L34,60 L-34,60 L-34,-18 L-52,-24Z" fill="#d1495b" stroke="${C.ink}" stroke-width="5"/><path d="M0,-58 V60" stroke="#f4d35e" stroke-width="6"/></g>`;
    case 1: return g + `<path d="M-50,20 L-50,-30 L-14,-30 L-6,0 L50,8 Q60,30 40,32 L-50,32Z" fill="#3a86ff" stroke="${C.ink}" stroke-width="5"/><path d="M-50,32 H50" stroke="#fff" stroke-width="8"/></g>`;
    case 2: return g + `<circle cx="-24" cy="-40" r="16" fill="#b5835a" stroke="${C.ink}" stroke-width="4"/><circle cx="24" cy="-40" r="16" fill="#b5835a" stroke="${C.ink}" stroke-width="4"/><circle cy="-10" r="34" fill="#c99366" stroke="${C.ink}" stroke-width="5"/><ellipse cy="40" rx="40" ry="30" fill="#c99366" stroke="${C.ink}" stroke-width="5"/><circle cx="-11" cy="-14" r="5"/><circle cx="11" cy="-14" r="5"/></g>`;
    case 3: return g + `<rect x="-50" y="-30" width="100" height="70" rx="6" fill="#f4a261" stroke="${C.ink}" stroke-width="5"/><path d="M-50,-30 L0,-58 L50,-30" fill="#e76f51" stroke="${C.ink}" stroke-width="5"/>${[-25, 0, 25].map(i => `<circle cx="${i}" cy="5" r="10" fill="#ffe08a" stroke="${C.ink}" stroke-width="3"/>`).join('')}</g>`;
    case 4: return g + `<rect x="-48" y="-50" width="40" height="100" fill="#2a9d8f" stroke="${C.ink}" stroke-width="5"/><rect x="-4" y="-40" width="34" height="90" fill="#e9c46a" stroke="${C.ink}" stroke-width="5"/><rect x="30" y="-56" width="24" height="106" fill="#8e6bbf" stroke="${C.ink}" stroke-width="5"/></g>`;
    case 5: return g + [0, 1, 2, 3].map(i => `<ellipse cx="0" cy="${-30 + i * 22}" rx="46" ry="14" fill="none" stroke="${SHOPC[i + 2]}" stroke-width="9"/>`).join('') + '</g>';
    case 6: return g + `<path d="M-44,-50 L44,-50 L54,50 L-54,50Z" fill="#06a77d" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-50 Q0,-20 30,-50" fill="none" stroke="${C.ink}" stroke-width="5"/>${[-30, 0, 30].map(i => `<path d="M${i - 10},0 l10,10 l10,-10" stroke="#fff" stroke-width="5" fill="none"/>`).join('')}</g>`;
    default: return g + `<circle cx="-26" cy="0" r="22" fill="#bfe6f5" stroke="${C.ink}" stroke-width="6"/><circle cx="26" cy="0" r="22" fill="#bfe6f5" stroke="${C.ink}" stroke-width="6"/><path d="M-4,0 h8 M-48,-4 l-14,-12 M48,-4 l14,-12" stroke="${C.ink}" stroke-width="6"/></g>`;
  }
}
// a row of shopfronts on one floor (yF = floor line, h = shop height); det = detail level
function shopRow(x0, x1, yF, h, seed = 0, det = 1) {
  let g = `<rect x="${x0}" y="${yF - h - 140}" width="${x1 - x0}" height="${h + 160}" fill="#efe4d2"/>`;
  let x = x0, i = seed;
  while (x < x1) {
    const w = 420 + 120 * hs(i + 3), c = SHOPC[i % 8], k = i % 8;
    g += `<rect x="${x + 16}" y="${yF - h}" width="${w - 32}" height="${h}" fill="#3d4652"/><rect x="${x + 30}" y="${yF - h + 90}" width="${w - 60}" height="${h - 100}" fill="#cfe9f2"/>`;
    g += `<rect x="${x + 30}" y="${yF - h + 90}" width="${w - 60}" height="${h - 100}" fill="#fff4d6" opacity=".55"/>`;
    if (det) {
      g += shopIcon(k, x + w * .3, yF - h * .38, .95) + shopIcon(k, x + w * .62, yF - h * .34, .8);
      g += `<path d="M${x + 40},${yF - h + 100} l${(w - 80) * .35},${h - 120}" stroke="#fff" stroke-width="22" opacity=".35"/>`;
    }
    g += `<rect x="${x + 10}" y="${yF - h - 6}" width="${w - 20}" height="96" rx="10" fill="${c}" stroke="${C.ink}" stroke-width="6"/>`;
    if (det) g += T(x + w / 2, yF - h + 66, 54, SHOPW[k], { fill: '#fff', sw: 7, ls: 2 });
    g += `<rect x="${x}" y="${yF - h - 140}" width="16" height="${h + 140}" fill="#d7c9b2"/>`;
    x += w; i++;
  }
  return g;
}
// far side of the atrium: 4 floors of tiny shops, slab bands, railings, a zig-zag escalator and little shoppers
function farAtrium(t) {
  let g = `<rect x="-3000" y="-2600" width="9000" height="6500" fill="#e8dcc8"/>`;
  for (let f = -2; f <= 1; f++) {
    const yF = FL + f * FH * .62;
    g += shopRow(-3000, 6000, yF, 340, f * 3 + 11, 0);
    g += `<rect x="-3000" y="${yF}" width="9000" height="60" fill="#f6f1e8" stroke="#b9ad9a" stroke-width="4"/><rect x="-3000" y="${yF - 110}" width="9000" height="12" fill="#a9b6bf"/>`;
    for (let k = 0; k < 14; k++) { const px = ((k * 523 + f * 211 + t * (40 + 15 * (k % 3)) * (k % 2 ? 1 : -1)) % 8000 + 8000) % 8000 - 2500, c = SHOPC[(k + f + 8) % 8]; g += `<g transform="translate(${px},${yF})"><rect x="-14" y="-96" width="28" height="60" rx="12" fill="${c}"/><circle cy="-112" r="15" fill="#c68a5a"/><rect x="-12" y="-40" width="10" height="40" fill="#333"/><rect x="2" y="-40" width="10" height="40" fill="#333"/></g>`; }
  }
  // escalators (zig-zag) between floors
  for (let f = -2; f < 1; f++) { const y0 = FL + (f + 1) * FH * .62, y1 = FL + f * FH * .62, x0 = 2600 + f * 150; g += `<path d="M${x0},${y0} L${x0 + 520},${y1}" stroke="#8d99a6" stroke-width="46"/><path d="M${x0},${y0 - 40} L${x0 + 520},${y1 - 40}" stroke="#2c3440" stroke-width="10"/>`; }
  return g;
}
function skylight(t) {
  let g = `<rect x="-3000" y="-3200" width="9000" height="2400" fill="url(#skyLt)"/>`;
  for (let i = -6; i < 16; i++) g += `<path d="M${i * 380},-3200 V-800" stroke="#7f8f9c" stroke-width="18"/>`;
  g += `<path d="M-3000,-1700 H6000 M-3000,-2400 H6000" stroke="#7f8f9c" stroke-width="18"/><rect x="-3000" y="-830" width="9000" height="70" fill="#c9bfae"/>`;
  return g;
}
// festoon strings with paper lanterns + jhandiyan (triangle flags) across the void
function festoon(t, y0 = -420, n = 3) {
  let g = '';
  for (let r = 0; r < n; r++) {
    const ya = y0 + r * 260, x0 = -1800 + r * 400, x1 = 4800 - r * 300, sag = 120;
    let d = `M${x0},${ya}`; for (let k = 1; k <= 24; k++) { const u = k / 24; d += ` L${lerp(x0, x1, u)},${ya + 4 * sag * u * (1 - u)}`; }
    g += `<path d="${d}" stroke="#5a4a3a" stroke-width="5" fill="none"/>`;
    for (let k = 1; k < 24; k++) {
      const u = k / 24, x = lerp(x0, x1, u), y = ya + 4 * sag * u * (1 - u), sw = 6 * Math.sin(t * 1.8 + k + r);
      if ((k + r) % 3 === 0) g += `<g transform="translate(${x},${y}) rotate(${sw})"><path d="M0,0 v16" stroke="#5a4a3a" stroke-width="4"/><ellipse cy="52" rx="30" ry="40" fill="${SHOPC[(k + r) % 8]}" stroke="${C.ink}" stroke-width="5"/><path d="M-30,52 H30 M-22,26 H22 M-22,78 H22" stroke="${C.ink}" stroke-width="3" opacity=".5"/><circle cy="52" r="70" fill="url(#lampG)" opacity=".45"/></g>`;
      else g += `<path transform="translate(${x},${y}) rotate(${sw})" d="M-26,0 L26,0 L0,52Z" fill="${SHOPC[(k * 3 + r) % 8]}" stroke="${C.ink}" stroke-width="4"/>`;
    }
  }
  return g;
}
// walkway slab for a floor (left of the tower): marble floor band + slab front edge with an LED strip
function walkway(yF, x0 = -4200, x1 = LX - LW - 10) {
  return `<rect x="${x0}" y="${yF - 46}" width="${x1 - x0}" height="66" fill="url(#marbleG)"/><path d="M${x0},${yF - 46} H${x1}" stroke="#c9bca8" stroke-width="4"/>`
    + `<rect x="${x0}" y="${yF + 20}" width="${x1 - x0}" height="96" fill="#f8f4ee" stroke="${C.ink}" stroke-width="6"/><rect x="${x0}" y="${yF + 30}" width="${x1 - x0}" height="12" fill="#ffe9a8"/><rect x="${x0}" y="${yF + 116}" width="${x1 - x0}" height="30" fill="#000" opacity=".12"/>`;
}
function balustrade(yF, x0 = -4200, x1 = LX - LW - 20) {
  let g = `<rect x="${x0}" y="${yF - 120}" width="${x1 - x0}" height="140" fill="url(#glassG)" opacity=".7"/><rect x="${x0}" y="${yF - 130}" width="${x1 - x0}" height="14" rx="7" fill="url(#steelG)" stroke="${C.ink}" stroke-width="3"/>`;
  for (let x = x0 + 130; x < x1; x += 300) g += `<rect x="${x}" y="${yF - 118}" width="10" height="128" fill="#8d99a6"/><path d="M${x + 40},${yF - 105} l40,100" stroke="#fff" stroke-width="8" opacity=".3"/>`;
  return g;
}
// floor display above the landing doors
function floorDisp(x, y, s, txt, col = '#ff5a3a', blinkOn = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-50" width="180" height="96" rx="14" fill="#14171c" stroke="${C.ink}" stroke-width="5"/>${T(0, 26, 70, txt, { fill: col, sw: 0, ls: 4, op: blinkOn })}</g>`;
}
function callPanel(x, y, s, lit = 0) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-34" y="-70" width="68" height="140" rx="10" fill="#c9d1d8" stroke="${C.ink}" stroke-width="5"/><circle cy="-26" r="20" fill="${lit ? '#ffe08a' : '#eee'}" stroke="${C.ink}" stroke-width="4"/><path d="M-10,-20 l10,-14 l10,14Z" fill="#333"/><circle cy="28" r="20" fill="#eee" stroke="${C.ink}" stroke-width="4"/><path d="M-10,22 l10,14 l10,-14Z" fill="#333"/>${lit ? `<circle cy="-26" r="40" fill="url(#lampG)"/>` : ''}</g>`;
}
// ---------- the GLASS LIFT TOWER (atrium view, d = 1) ----------
const YTOP = FL - 2 * FH - 300;
function towerBack(t, o = {}) {
  let g = `<rect x="${LX - LW}" y="${YTOP}" width="${2 * LW}" height="${FL + 2 * FH - YTOP}" fill="#a8d8ea" opacity=".16"/>`;
  g += `<path d="M${LX - 220},${YTOP} V${FL + 2 * FH} M${LX + 220},${YTOP} V${FL + 2 * FH}" stroke="#7b8691" stroke-width="16"/>`;
  // machine room on top + pulley
  g += `<rect x="${LX - LW - 20}" y="${YTOP - 220}" width="${2 * LW + 40}" height="220" rx="16" fill="url(#steelG)" stroke="${C.ink}" stroke-width="6"/><circle cx="${LX}" cy="${YTOP - 60}" r="70" fill="#4a525b" stroke="${C.ink}" stroke-width="6"/><path transform="rotate(${(o.spin || 0) * 57} ${LX} ${YTOP - 60})" d="M${LX - 60},${YTOP - 60} H${LX + 60} M${LX},${YTOP - 120} V${YTOP}" stroke="#c9d1d8" stroke-width="10"/>`;
  // counterweight (moves opposite to the cabin)
  const cw = (o.cy ?? FL) ;
  const cwy = YTOP + 400 + (FL + 520 - cw) * .9;
  g += `<path d="M${LX + 250},${YTOP} V${cwy}" stroke="#333" stroke-width="5"/><rect x="${LX + 226}" y="${cwy}" width="48" height="300" fill="#545c66" stroke="${C.ink}" stroke-width="4"/>`;
  return g;
}
function cabinBack(cy, t, o = {}) {
  const top = cy - CH, fl = o.fl ?? 1;
  let g = `<path d="M${LX - 30},${YTOP} V${top} M${LX + 30},${YTOP} V${top}" stroke="#333" stroke-width="6"/>`;
  g += `<rect x="${LX - 290}" y="${top - 26}" width="580" height="${CH + 60}" rx="26" fill="url(#steelG)" stroke="${C.ink}" stroke-width="7"/>`;
  g += `<rect x="${LX - 262}" y="${top + 8}" width="524" height="${CH - 20}" rx="10" fill="url(#cabG)"/>`;
  g += `<rect x="${LX - 262}" y="${top + 8}" width="524" height="${CH - 20}" fill="#1a1a22" opacity="${(.55 * (1 - fl)).toFixed(2)}"/>`;
  g += `<rect x="${LX - 160}" y="${top + 120}" width="320" height="300" rx="8" fill="#dff3fb" opacity=".55" stroke="#b8a27a" stroke-width="5"/><path d="M${LX - 250},${cy - 300} H${LX + 250}" stroke="#b8a27a" stroke-width="12" stroke-linecap="round"/>`;
  g += `<rect x="${LX + 196}" y="${top + 230}" width="44" height="130" rx="8" fill="#9aa3ad" stroke="${C.ink}" stroke-width="4"/><circle cx="${LX + 218}" cy="${top + 330}" r="15" fill="#ffd34a" stroke="${C.ink}" stroke-width="3"/>`;
  g += `<rect x="${LX - 120}" y="${top + 16}" width="240" height="18" rx="9" fill="#fffbe0" opacity="${(.3 + .7 * fl).toFixed(2)}"/>`;
  return g;
}
function cabinFront(cy, t, o = {}) {
  const top = cy - CH, fl = o.fl ?? 1;
  let g = `<rect x="${LX - 270}" y="${top}" width="540" height="${CH}" rx="12" fill="url(#glassG)"/><path d="M${LX - 220},${top + 30} l150,${CH - 60} M${LX - 140},${top + 30} l70,${CH * .45}" stroke="#fff" stroke-width="16" opacity=".3"/>`;
  g += `<rect x="${LX - 290}" y="${cy - 10}" width="580" height="44" rx="10" fill="#5d6670" stroke="${C.ink}" stroke-width="6"/>`;
  if (fl > .5) g += `<circle cx="${LX}" cy="${top + 25}" r="${160 * fl}" fill="url(#lampG)" opacity="${(.5 * fl).toFixed(2)}"/>`;
  return g;
}
// glass landing doors at a floor (open 0..1) + display + call panel on the walkway side
function landing(yF, t, o = {}) {
  const op = o.open || 0, w = 250 * (1 - op * .92);
  let g = `<rect x="${LX - 280}" y="${yF - 840}" width="560" height="850" rx="8" fill="none" stroke="#7b8691" stroke-width="22"/>`;
  g += `<rect x="${LX - 260}" y="${yF - 820}" width="${w}" height="820" fill="url(#glassG)" stroke="#8d99a6" stroke-width="6"/><rect x="${LX + 260 - w}" y="${yF - 820}" width="${w}" height="820" fill="url(#glassG)" stroke="#8d99a6" stroke-width="6"/>`;
  g += `<path d="M${LX - 240},${yF - 790} l${w * .5},300" stroke="#fff" stroke-width="12" opacity=".35"/>`;
  g += floorDisp(LX, yF - 920, 1, o.disp ?? '3', o.dispCol, o.dispOn ?? 1);
  return g;
}
// whole tower for the atrium shot. o.cy = cabin floor y; o.inner = svg string drawn inside the cabin (people); o.fl = cabin light
function towerLayer(t, cam, o = {}) {
  const cy = o.cy ?? FL;
  return layer(1, cam, towerBack(t, o) + cabinBack(cy, t, o) + (o.inner || '') + cabinFront(cy, t, o) + (o.under || '')
    + `<rect x="${LX - LW - 24}" y="${YTOP}" width="48" height="${FL + 2 * FH - YTOP}" fill="url(#steelG)" stroke="${C.ink}" stroke-width="5"/><rect x="${LX + LW - 24}" y="${YTOP}" width="48" height="${FL + 2 * FH - YTOP}" fill="url(#steelG)" stroke="${C.ink}" stroke-width="5"/>`
    + [FL - FH, FL, FL + FH].map(y => `<rect x="${LX - LW - 30}" y="${y + 20}" width="${2 * LW + 60}" height="40" fill="#8d99a6" stroke="${C.ink}" stroke-width="5"/>`).join('')
    + landing(FL, t, { open: o.open3 || 0, disp: o.disp, dispCol: o.dispCol, dispOn: o.dispOn }) + landing(FL + FH, t, { open: 0, disp: '2' }) + landing(FL - FH, t, { open: 0, disp: '4' })
    + callPanel(LX - LW - 90, FL - 470, 1, o.lit || 0), { f: '' });
}
// the full atrium. o: {cy, inner, under, fl, open3, disp, lit, chars:(cam)=>svg (floor-3 people), front:extra}
function atrium(t, cam, o = {}) {
  let back = layer(6, cam, skylight(t)) + layer(6, cam, shafts(900, -1400, 2.0, 6, 3200, .16, t), { f: '' }) + layer(3, cam, farAtrium(t)) + veil(.32)
    + layer(1.6, cam, festoon(t)) + veil(.06)
    + layer(1.12, cam, shopRow(-4200, LX - LW - 120, FL - FH, 560, 2) + shopRow(-4200, LX - LW - 120, FL, 600, 5) + shopRow(-4200, LX - LW - 120, FL + FH, 560, 9)
      + `<rect x="${LX - LW - 130}" y="${FL - 2 * FH}" width="40" height="${3 * FH + 200}" fill="#d7c9b2"/>` + (o.wall || ''))
    + layer(1, cam, walkway(FL - FH) + walkway(FL) + walkway(FL + FH) + lightPool(600, FL - 20, 600, 60, .35, 'poolW'), { f: '' });
  const front = layer(.92, cam, balustrade(FL - FH) + balustrade(FL) + balustrade(FL + FH), { f: '' })
    + layer(.62, cam, bokeh(t));
  return { back, tower: towerLayer(t, cam, o), front };
}
function bokeh(t) { let g = ''; for (let i = 0; i < 7; i++) { const x = -900 + i * 640 + 60 * Math.sin(t * .5 + i), y = -300 + (i % 3) * 180; g += `<circle cx="${x}" cy="${y}" r="${50 + 20 * (i % 2)}" fill="${SHOPC[i]}" opacity=".5"/><circle cx="${x}" cy="${y}" r="110" fill="url(#lampG)" opacity=".5"/>`; } return g; }
// helper: where something at world (x, y) on the action plane is on screen
const scr = (cam, x, y) => proj(1, cam, x, y);

// ---------- SHAFT CUTAWAY (Ep 20 flash coordinates; cam = {x, y, z}: world point (x, y) at screen (540, 960)) ----------
const SL3 = 140, SL2 = 1610, SL4 = 140 - 1470, SL1 = 1610 + 1470;   // slab tops (floor levels)
const CUT = (d, c, inner) => { const k = 1 / d, s = 1 + (c.z - 1) * k; return `<g transform="translate(540,960) scale(${s.toFixed(4)}) translate(${(-(540 + (c.x - 540) * k)).toFixed(1)},${(-(960 + (c.y - 960) * k)).toFixed(1)})">${inner}</g>`; };
const cP = (c, x, y) => ({ x: (x - c.x) * c.z + 540, y: (y - c.y) * c.z + 960, s: c.z });
const cabFloor = cy => cy + 1120;      // feet line inside the cabin (cy = cabin top)
function cutBack(t, c, o = {}) {
  let g = `<rect x="-2600" y="-4200" width="6300" height="9600" fill="#2a2d33"/>`;
  // concrete section either side of the shaft (for the 16:9 frame) with floor slabs and pipes
  const side = (x0, x1) => `<rect x="${x0}" y="-4200" width="${x1 - x0}" height="9600" fill="url(#hatch)"/>` + [SL4, SL3, SL2, SL1].map(y => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="70" fill="#5a5e66"/>`).join('');
  g += side(-2600, 140) + side(940, 3700);
  for (const y of [SL4, SL3, SL2, SL1]) {   // landing lobbies seen in section: lit doorway on the left wall
    g += `<rect x="-560" y="${y - 760}" width="560" height="760" fill="#f1e6cf"/><rect x="-560" y="${y - 760}" width="560" height="760" fill="#000" opacity=".25"/><rect x="-520" y="${y - 260}" width="120" height="260" fill="${SHOPC[(y / 7 | 0) % 8]}" opacity=".7"/><rect x="1080" y="${y - 760}" width="560" height="760" fill="#e9dcc4"/><rect x="1080" y="${y - 760}" width="560" height="760" fill="#000" opacity=".3"/>`;
  }
  g += `<path d="M-200,-4200 V5400 M-160,-4200 V5400" stroke="#8a6a4a" stroke-width="18"/><path d="M1300,-4200 V5400" stroke="#3a6ea5" stroke-width="22"/>`;
  return CUT(1.4, c, g + `<rect x="160" y="-4200" width="760" height="9600" fill="#3b3f47"/>` + [...Array(30)].map((_, i) => `<path d="M160,${-4200 + i * 330} H920" stroke="#33363d" stroke-width="6"/>`).join(''));
}
function cutMid(t, c, o = {}) {   // rails, cables, slabs + numbers (d 1)
  const cy = o.cy ?? 380, fl = o.fl ?? 1;
  let g = `<path d="M180,-4200 V5400 M900,-4200 V5400" stroke="#1a1c20" stroke-width="20"/><path d="M200,-4200 V5400 M880,-4200 V5400" stroke="#6b737c" stroke-width="10"/>`;
  g += `<path d="M420,-4200 V${cy} M660,-4200 V${cy}" stroke="#888" stroke-width="10"/><path d="M540,-4200 V${cy}" stroke="#aaa" stroke-width="5" stroke-dasharray="${o.brakeSnap ? '30 18' : '0'}"/>`;
  for (const [y, n] of [[SL4, '4'], [SL3, '3'], [SL2, '2'], [SL1, '1']]) {
    g += `<rect x="160" y="${y}" width="760" height="70" fill="#5a5e66" opacity=".0"/><rect x="100" y="${y}" width="80" height="70" fill="#5a5e66"/><rect x="900" y="${y}" width="80" height="70" fill="#5a5e66"/>${T(870, y - 20, 60, n, { fill: '#ffd34a', sw: 6 })}`;
    g += `<rect x="910" y="${y - 820}" width="30" height="820" fill="#9aa3ad" stroke="${C.ink}" stroke-width="4"/>`;   // landing door (edge-on) on the right wall
  }
  // brake clamps on the rails above the cabin
  const bk = o.brake ?? 0;
  g += `<rect x="${178 - 30 * bk}" y="${cy - 40}" width="${44 + 30 * bk}" height="60" fill="${bk > .5 ? '#e5463b' : '#777'}" stroke="${C.ink}" stroke-width="4"/><rect x="${858}" y="${cy - 40}" width="${44 + 30 * bk}" height="60" fill="${bk > .5 ? '#e5463b' : '#777'}" stroke="${C.ink}" stroke-width="4"/>`;
  return CUT(1, c, g);
}
// the cabin (cutaway): back first (interior), people via o.inner (cabin-world coords), then the frame
function cutCabin(t, c, o = {}) {
  const cy = o.cy ?? 380, fl = o.fl ?? 1, dg = o.doorGap || 0;
  let g = `<rect x="200" y="${cy}" width="680" height="1180" rx="14" fill="url(#liftG)" stroke="${C.ink}" stroke-width="8"/>`;
  g += `<rect x="240" y="${cy + 60}" width="600" height="1060" fill="#f1e6cf"/>`;
  g += `<path d="M240,${cy + 60} L300,${cy + 120} L300,${cy + 1040} L240,${cy + 1120}Z" fill="#e2d2b2"/><path d="M840,${cy + 60} L780,${cy + 120} L780,${cy + 1040} L840,${cy + 1120}Z" fill="#e2d2b2"/>`;
  g += `<path d="M240,${cy + 1120} L300,${cy + 1040} L780,${cy + 1040} L840,${cy + 1120}Z" fill="#cdb48a"/>` + [...Array(6)].map((_, i) => `<path d="M${300 + i * 96},${cy + 1040} L${270 + i * 114},${cy + 1120}" stroke="#b89c70" stroke-width="4"/>`).join('');
  g += `<rect x="390" y="${cy + 200}" width="300" height="360" rx="10" fill="#dff3fb" stroke="#b8a27a" stroke-width="6"/><path d="M410,${cy + 230} l90,300" stroke="#fff" stroke-width="16" opacity=".6"/>`;
  g += `<path d="M300,${cy + 700} H780" stroke="#b8a27a" stroke-width="14" stroke-linecap="round"/>`;
  // side door on the right wall (perspective), pried open by dg (0..1)
  g += `<path d="M780,${cy + 140} L835,${cy + 90} L835,${cy + 1110} L780,${cy + 1040}Z" fill="#a9b2bb" stroke="${C.ink}" stroke-width="4"/>`;
  if (dg > 0) g += `<path d="M${806 - 12 * dg},${cy + 115 - 8 * dg} L${809 + 12 * dg},${cy + 112 + 8 * dg} L${809 + 12 * dg},${cy + 1075} L${806 - 12 * dg},${cy + 1075}Z" fill="#0a0a0c"/>`;
  else g += `<path d="M807,${cy + 116} V${cy + 1075}" stroke="${C.ink}" stroke-width="4"/>`;
  // button panel + the big yellow ALARM BELL
  const al = o.alarm || 0;
  g += `<rect x="700" y="${cy + 380}" width="70" height="250" rx="8" fill="#9aa3ad" stroke="${C.ink}" stroke-width="5"/>` + [0, 1, 2, 3].map(k => `<circle cx="735" cy="${cy + 420 + k * 42}" r="13" fill="${k === (o.btn ?? -1) ? '#ffd34a' : '#e6e6e6'}" stroke="${C.ink}" stroke-width="3"/>`).join('');
  g += `<circle cx="735" cy="${cy + 590}" r="${24 + 5 * al}" fill="#ffd200" stroke="${C.ink}" stroke-width="5"/><path d="M723,${cy + 598} q12,-30 24,0 z M733,${cy + 600} h4" fill="#333" stroke="#333" stroke-width="3"/>`;
  if (al > 0) g += `<circle cx="735" cy="${cy + 590}" r="${60 + 30 * Math.sin(t * 30)}" fill="url(#lampG)" opacity=".9"/>`;
  if (o.bellRing) g += `<circle cx="735" cy="${cy + 590}" r="${36 + ((t * 120) % 70)}" fill="none" stroke="#ffd200" stroke-width="6" opacity="${(1 - ((t * 120) % 70) / 70).toFixed(2)}"/>`;
  // ceiling light (flicker) + dark when the power is out
  g += `<circle cx="540" cy="${cy + 90}" r="30" fill="#fffbe0" opacity="${(.15 + .85 * fl).toFixed(2)}"/><circle cx="540" cy="${cy + 90}" r="190" fill="url(#lampG)" opacity="${(.6 * fl).toFixed(2)}"/>`;
  return { back: CUT(1, c, g + `<rect x="240" y="${cy + 60}" width="600" height="1060" fill="#0d0f18" opacity="${(.62 * (1 - fl)).toFixed(2)}"/>`), front: CUT(1, c, `<rect x="200" y="${cy + 1150}" width="680" height="40" fill="#4a525b" stroke="${C.ink}" stroke-width="6"/><rect x="200" y="${cy - 30}" width="680" height="40" fill="#4a525b" stroke="${C.ink}" stroke-width="6"/>` + (o.emergency ? `<rect x="230" y="${cy + 68}" width="80" height="34" rx="6" fill="#e5463b"/>${T(270, cy + 95, 26, 'SOS', { sw: 0 })}` : '')) };
}
function cutFront(t, c, o = {}) {   // front girders (d .75) + a faint dust in the shaft
  let g = '';
  for (const y of [SL4 + 600, SL3 + 600, SL2 + 600, SL1 + 600]) g += `<rect x="-2600" y="${y}" width="6300" height="46" fill="#22252b"/><path d="M-2600,${y + 23} H3700" stroke="#3b3f47" stroke-width="6" stroke-dasharray="60 40"/>`;
  g += `<rect x="40" y="-4200" width="60" height="9600" fill="#22252b"/><rect x="980" y="-4200" width="60" height="9600" fill="#22252b"/>`;
  let du = ''; for (let i = 0; i < 26; i++) { const x = 180 + hs(i) * 720, y = ((hs(i + 5) * 2400 + t * 40 * (1 + hs(i + 2))) % 2400) - 400 + c.y - 960; du += `<circle cx="${x}" cy="${y}" r="${3 + 3 * hs(i + 9)}" fill="#fff" opacity=".25"/>`; }
  return CUT(.75, c, g) + CUT(1, c, du);
}
// cutaway character helper (cabin world coords → screen)
const atC = (c, x, y, fn, o, sc = 1) => { const p = cP(c, x, y); return shadow(p.x, p.y + 4, 90 * p.s * sc, .6) + fn(Object.assign({}, o, { x: p.x, y: p.y, s: (o.s || 1) * p.s })); };

// ---------- MALL WASHROOM CORRIDOR (power scene; WC door geometry = the aangan's WC in the d 1.3 layer) ----------
function corridorWC(t, cam, o = {}) {
  const open = o.open || 0, glow = o.glow || 0, W0 = WC;
  let far = `<rect x="-1500" y="-600" width="4200" height="3000" fill="#e8dcc8"/>` + shopRow(-1500, 2700, 1000, 380, 4, 0) + festoon(t, 250, 1);
  let wall = `<rect x="-1500" y="-200" width="4200" height="1300" fill="#d7ece8"/>`;
  for (let x = -1500; x < 2700; x += 120) wall += `<path d="M${x},-200 V1080" stroke="#bcd9d3" stroke-width="4"/>`;
  for (let y = -200; y < 1080; y += 120) wall += `<path d="M-1500,${y} H2700" stroke="#bcd9d3" stroke-width="4"/>`;
  wall += `<rect x="-1500" y="1040" width="4200" height="40" fill="#8fbcb3"/>`;
  // arch to the atrium on the left (cut out with the far layer showing through) — drawn as a frame
  wall += `<rect x="-760" y="200" width="620" height="880" fill="#e8dcc8"/>`;
  wall += `<rect x="1080" y="560" width="120" height="150" rx="10" fill="#f6f6f6" stroke="${C.ink}" stroke-width="5"/><rect x="1100" y="690" width="80" height="14" rx="7" fill="#333"/>`;   // hand dryer
  wall += `<path d="M1320,860 q30,-140 0,-240 M1320,860 q-60,-120 -90,-200 M1320,860 q70,-110 110,-170" stroke="#3a8a4a" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M1270,860 h100 l-14,120 h-72z" fill="#c2703d" stroke="${C.ink}" stroke-width="5"/>`;
  wall += `<rect x="${W0.x - 12}" y="${W0.top - 12}" width="${W0.w + 24}" height="${W0.base - W0.top + 12}" fill="#5d6670" stroke="${C.ink}" stroke-width="5"/><rect x="${W0.x}" y="${W0.top}" width="${W0.w}" height="${W0.base - W0.top}" fill="#2b2117"/>`;
  if (glow > 0) wall += `<rect x="${W0.x}" y="${W0.top}" width="${W0.w}" height="${W0.base - W0.top}" fill="#ffe08a" opacity="${clamp(glow * open * 1.3)}"/>`;
  const sx = Math.max(.03, 1 - open);
  wall += `<g transform="translate(${W0.x},${W0.top}) scale(${sx},1)"><rect width="${W0.w}" height="${W0.base - W0.top}" fill="#3a86ff" stroke="${C.ink}" stroke-width="6"/><rect x="30" y="34" width="${W0.w - 60}" height="400" rx="10" fill="none" stroke="#2a66cc" stroke-width="7"/><circle cx="${W0.w - 26}" cy="250" r="13" fill="#e6e6e6" stroke="${C.ink}" stroke-width="3"/><g transform="translate(${W0.w / 2},120)"><circle r="52" fill="#fff" stroke="${C.ink}" stroke-width="5"/>${T(0, 18, 50, 'WC', { fill: '#3a86ff', sw: 0, ls: 3 })}</g></g>`;
  if (glow > 0) wall += `<rect x="${W0.x - 4}" y="${W0.base - 14}" width="${W0.w + 8}" height="${16 + 8 * Math.sin(t * 20)}" fill="#ffd34a" opacity="${glow}" filter="url(#glow)"/><rect x="${W0.x + W0.w * sx - 4}" y="${W0.top}" width="${8 + 6 * glow}" height="${W0.base - W0.top}" fill="#ffd34a" opacity="${glow * .8}" filter="url(#glow)"/>`;
  wall += `<rect x="${W0.x - 60}" y="${W0.top - 90}" width="${W0.w + 120}" height="26" rx="13" fill="#fffbe0"/><ellipse cx="${W0.x + W0.w / 2}" cy="${W0.top - 40}" rx="260" ry="90" fill="url(#poolW)" style="mix-blend-mode:screen"/>`;
  let floor = `<rect x="-1500" y="1080" width="4200" height="1400" fill="url(#marbleG)"/>`;
  for (let i = -12; i < 22; i++) floor += `<path d="M${i * 160},1080 L${540 + (i * 160 - 540) * 2.4},2400" stroke="#cbbfa9" stroke-width="5"/>`;
  for (const y of [1160, 1290, 1470, 1720, 2050]) floor += `<path d="M-1500,${y} H2700" stroke="#cbbfa9" stroke-width="5"/>`;
  floor += `<rect x="${W0.x - 30}" y="1090" width="${W0.w + 60}" height="160" fill="#fff" opacity=".25"/>`;
  let back = layer(3, cam, far) + veil(.25) + layer(1.3, cam, wall) + layer(1, cam, floor, { f: '' });
  if (glow > 0) back += layer(1.3, cam, lightPool(W0.x + W0.w / 2, W0.base + 40, 330 + 90 * glow + 260 * open, 70 + 40 * open, glow) + `<path d="M${W0.x},${W0.base} L${W0.x + W0.w},${W0.base} L${W0.x + W0.w + 260},${W0.base + 400} L${W0.x - 260},${W0.base + 400}Z" fill="#ffd34a" opacity="${.22 * glow + .3 * open}" style="mix-blend-mode:screen"/>`, { f: '' });
  const front = layer(.7, cam, `<g transform="translate(1180,1560)"><path d="M-90,0 L-40,-330 L40,-330 L90,0" fill="#ffd200" stroke="${C.ink}" stroke-width="8"/><path d="M-20,-250 l-30,60 l40,20 l-10,60 M-10,-180 l40,-30" stroke="${C.ink}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="0" cy="-275" r="16" fill="${C.ink}"/></g>`);
  return { back, front };
}

// ---------- control-room inset (Ammar + emergency-brake lever) ----------
function controlRoom(t, lever = 0, bell = 0, speakK = 0) {
  let g = `<rect x="-400" y="-400" width="800" height="800" fill="#2b3a4a"/>`;
  for (let i = 0; i < 3; i++) g += `<rect x="${-330 + i * 230}" y="-300" width="200" height="140" rx="8" fill="#0e1a26" stroke="#8d99a6" stroke-width="5"/><path d="M${-310 + i * 230},${-220 + 20 * Math.sin(t * 3 + i)} l40,-30 l40,40 l40,-50 l40,20" stroke="#4fd1a5" stroke-width="5" fill="none"/>`;
  g += `<rect x="-360" y="60" width="720" height="300" fill="#56616d" stroke="${C.ink}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) g += `<circle cx="${-300 + i * 50}" cy="110" r="14" fill="${i === 2 && bell ? (Math.sin(t * 30) > 0 ? '#ffd200' : '#fff') : ['#e5463b', '#4fd1a5', '#ffd200'][i % 3]}" stroke="${C.ink}" stroke-width="3"/>`;
  if (bell) g += `<g transform="translate(-170,40)">${burst(0, 0, 70, '#ffd200', 'TRRING!', 30, -6, 1)}</g>`;
  g += `<g transform="translate(220,90) rotate(${lerp(-40, 40, lever)})"><rect x="-12" y="-190" width="24" height="190" fill="#c9d1d8" stroke="${C.ink}" stroke-width="4"/><circle cy="-190" r="34" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/></g>`;
  g += T(220, 200, 34, 'EMERGENCY BRAKE', { fill: '#ffd200', sw: 5 });
  g += ammar({ x: -40, y: 400, s: .62, t, move: speakK ? 'shout' : (lever > 0 && lever < 1 ? 'punch' : 'scared'), mt: t, yaw: .5, expr: speakK ? 'determined' : 'surprised', amp: amp('AMMAR') });
  return g;
}
// the mall's big screen: Daniel + Amara, footage of a gold streak under the lift
function mallNews(t, w, h) {
  let g = `<rect width="${w}" height="${h}" fill="#123a6b"/><rect y="${h * .55}" width="${w}" height="${h * .45}" fill="#0b2a52"/>`;
  for (let i = 0; i < 6; i++) g += `<circle cx="${w * (.1 + i * .17)}" cy="${h * .25}" r="${h * .05}" fill="#fff" opacity=".12"/>`;
  g += `<rect x="${w * .58}" y="${h * .08}" width="${w * .36}" height="${h * .42}" fill="#3b3f47" stroke="#fff" stroke-width="4"/><rect x="${w * .69}" y="${h * .12}" width="${w * .14}" height="${h * .2}" fill="#d9b77c" stroke="#111" stroke-width="3"/><path d="M${w * .76},${h * .08} V${h * .12}" stroke="#aaa" stroke-width="3"/>`;
  g += `<circle cx="${w * .76}" cy="${h * .38}" r="${h * .045}" fill="${C.gold}" opacity="${.7 + .3 * Math.sin(t * 9)}"/><path d="M${w * .76},${h * .43} v${h * .05}" stroke="${C.red}" stroke-width="6"/>${T(w * .76, h * .47, h * .05, '?', { fill: '#fff', sw: 3 })}`;
  g += daniel({ x: w * .18, y: h * 1.02, s: h / 600, t, move: on('dn', t + LS('dn')) ? 'present' : 'idle', mt: t, yaw: .2, expr: 'happy', amp: amp('DANIEL') }) + amara({ x: w * .42, y: h * 1.02, s: h / 600, t, move: amp('AMARA') > .05 ? 'talk' : 'listen', mt: t, yaw: -.2, expr: 'surprised', amp: amp('AMARA') });
  g += `<rect y="${h * .78}" width="${w}" height="${h * .12}" fill="#c8102e"/>${T(w * .03, h * .87, h * .085, 'BREAKING NEWS', { anchor: 'start', sw: 0, ls: 1 })}`;
  const msg = 'MALL KI LIFT: CHHOTA SUNEHRA HERO PHIR AAYA!  ·  LIFT MEIN PHANSO TO GHANTI DABAO!  ·  ';
  g += `<rect y="${h * .9}" width="${w}" height="${h * .1}" fill="#fff"/><clipPath id="tk21"><rect y="${h * .9}" width="${w}" height="${h * .1}"/></clipPath><g clip-path="url(#tk21)">${T(w - ((t * 90) % (w * 2.6)), h * .975, h * .07, msg + msg, { anchor: 'start', fill: '#111', sw: 0, ls: 1, font: 'Baloo2', weight: 800 })}</g>`;
  return g;
}
// shopping bags (Dadi's)
const bag = (x, y, s, c = '#e76f51', rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><path d="M-40,-20 Q0,-90 40,-20" fill="none" stroke="${C.ink}" stroke-width="7"/><rect x="-55" y="-20" width="110" height="120" rx="8" fill="${c}" stroke="${C.ink}" stroke-width="6"/><circle cy="35" r="20" fill="#fff" opacity=".7"/></g>`;
// a key (Ammar's emergency key)
const keyP = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><circle r="22" fill="none" stroke="#c9a24a" stroke-width="12"/><path d="M22,0 H90 M70,0 v18 M84,0 v14" stroke="#c9a24a" stroke-width="12"/></g>`;
// ---------- Ep 22 flash: Sakina's diary page flying down the gali ----------
function diaryPage(x, y, s, rot, t) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)}, ${(s * (1 - .25 * Math.abs(Math.sin(t * 5)))).toFixed(3)})"><rect x="-170" y="-120" width="340" height="240" rx="6" fill="#fffdf4" stroke="${C.ink}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-150,${-80 + i * 44} H150" stroke="#9ec9ff" stroke-width="3"/>`).join('')}<path d="M-120,-120 V120" stroke="#ff8a8a" stroke-width="3"/>${T(10, -18, 50, 'QASIM =', { fill: '#2050c0', sw: 0, font: 'Baloo2', weight: 800 })}${T(10, 52, 58, 'SUSUMAN!', { fill: C.red, sw: 0, font: 'Baloo2', weight: 800 })}<circle cx="120" cy="-80" r="14" fill="none" stroke="${C.red}" stroke-width="4"/></g>`;
}
