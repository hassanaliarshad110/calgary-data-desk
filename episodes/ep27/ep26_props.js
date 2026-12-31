// ======================= EPISODE 26 — "Cooker Ki Seeti" (props + sets) =======================
// The family RASOI as a 2.5D interior (back wall + window to the aangan + doorway at d=1.3, the platform/counter at d=1.15 with the gas stove and the
// pressure cooker, the floor at d=1, near foreground at d=.62), the pressure gauge HUD, the gas knob, the flying seeti, the cool gust, the family TV
// (Daniel + Amara's rasoi-safety report) and the chidiya ghar (Ep 27 flash: Basim's cap in the bhaalu enclosure).
Object.assign(SPK, { MAMA: '#1f7a78', SAKINA: '#17917f', DADI: '#6b4f8f', LATIFA: '#e76f51', DANIEL: '#c8102e', AMARA: '#7a1f3d', 'ZAHRA MISS': '#457b9d' });
const rasDefs = `<defs><radialGradient id="steamR"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#f4f8fb" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gasG"><stop offset="0" stop-color="#7fd0ff" stop-opacity=".8"/><stop offset="1" stop-color="#3ea0ff" stop-opacity="0"/></radialGradient>
<radialGradient id="frostG"><stop offset="0" stop-color="#e9fbff" stop-opacity=".9"/><stop offset=".5" stop-color="#9fe3ff" stop-opacity=".45"/><stop offset="1" stop-color="#9fe3ff" stop-opacity="0"/></radialGradient>
<linearGradient id="winSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#e6f5fb"/></linearGradient>
<linearGradient id="doorL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#f3d9a0"/></linearGradient></defs>`;
// world layout (wall layer d=1.3 coords): window on the left, shelf in the middle, the doorway to the aangan on the right
const RS = { winX: 40, winY: 300, winW: 380, winH: 330, doorX: 1180, doorW: 280, doorTop: 300, base: 1080,
  CT: 1010, CB: 1190,          // counter top / bottom (counter layer d=1.15)
  STX: 560, CKX: 410,          // stove centre, cooker (left burner) x (counter layer)
  FLOOR: 1270 };               // where people stand (d=1)
const CKY = RS.CT - 66;        // cooker base y on the burner (counter layer)
function rasoiWall(t, o = {}) {
  const { winX, winY, winW, winH, doorX, doorW, doorTop, base } = RS;
  let g = `<rect x="-1300" y="-900" width="3800" height="1100" fill="#6b4a2c"/>${[...Array(8)].map((_, i) => `<path d="M-1300,${-860 + i * 130} H2500" stroke="#4e341d" stroke-width="10"/>`).join('')}`;
  g += `<rect x="-1300" y="200" width="3800" height="460" fill="#f6dfb0"/><rect x="-1300" y="200" width="3800" height="46" fill="#8a6a4a"/>`;
  for (let i = 0; i < 24; i++) g += `<ellipse cx="${-1200 + hs(i + 5) * 3500}" cy="${300 + hs(i + 9) * 320}" rx="${18 + hs(i + 13) * 40}" ry="${7 + hs(i + 15) * 9}" fill="#e3c48d" opacity=".35"/>`;
  // tiles from 660 down (backsplash) — a band of blue + white tiles
  for (let r = 0; r < 5; r++) for (let c = -12; c < 22; c++) g += `<rect x="${c * 104 + (r % 2) * 52}" y="${660 + r * 84}" width="100" height="80" fill="${(r + c) % 4 === 0 ? '#bfe0e6' : '#eef6f4'}" stroke="#a9cbc6" stroke-width="3"/>`;
  g += `<rect x="-1300" y="652" width="3800" height="14" fill="#2f7f8a"/>`;
  // window (open wooden shutters) — the aangan outside: sky, the neem, a clothesline
  g += `<rect x="${winX - 20}" y="${winY - 20}" width="${winW + 40}" height="${winH + 40}" fill="#7a4e2c" stroke="${C.ink}" stroke-width="6"/><clipPath id="rsw"><rect x="${winX}" y="${winY}" width="${winW}" height="${winH}"/></clipPath>`;
  g += `<g clip-path="url(#rsw)"><rect x="${winX}" y="${winY}" width="${winW}" height="${winH}" fill="url(#winSky)"/><circle cx="${winX + 300}" cy="${winY + 70}" r="40" fill="#fff6c8"/>`
    + `<rect x="${winX - 10}" y="${winY + 210}" width="${winW + 20}" height="140" fill="#e0b98a"/><rect x="${winX + 30}" y="${winY + 160}" width="120" height="70" fill="#c98e62" stroke="${C.ink}" stroke-width="3"/>`
    + `<g transform="translate(${winX + 80 + 6 * Math.sin(t * .8)},${winY + 60})"><circle r="70" fill="#5a9a48"/><circle cx="60" cy="20" r="56" fill="#4c8a3c"/><circle cx="-40" cy="40" r="50" fill="#6aae55"/></g>`
    + `<path d="M${winX},${winY + 130} Q${winX + winW / 2},${winY + 160} ${winX + winW},${winY + 120}" stroke="#555" stroke-width="3" fill="none"/>`
    + `<rect x="${winX + 210}" y="${winY + 142}" width="50" height="70" fill="#ffd34a" transform="rotate(${4 * Math.sin(t * 2)} ${winX + 235} ${winY + 142})"/>${o.winInner || ''}</g>`;
  const op = clamp(o.win ?? 1), sx = Math.max(.08, op);   // shutters open (1) / banging (o.bang)
  const bang = o.bang ? 14 * Math.sin(t * 40) * o.bang : 0;
  const sh = (hx, dir) => `<g transform="translate(${hx},${winY}) skewY(${(dir * (8 + bang)).toFixed(1)}) scale(${(dir * .32 * sx).toFixed(3)},1)"><rect x="0" y="0" width="${winW / 2}" height="${winH}" fill="#3a8a5a" stroke="${C.ink}" stroke-width="6"/>${[...Array(8)].map((_, k) => `<path d="M10,${24 + k * 38} h${winW / 2 - 20}" stroke="#256b42" stroke-width="8"/>`).join('')}</g>`;
  g += sh(winX, -1) + sh(winX + winW, 1);
  g += `<rect x="${winX - 30}" y="${winY + winH + 16}" width="${winW + 60}" height="22" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/>`;
  // a shelf with steel dabbe + masala jars, a wall clock, a calendar, a ladle rack
  g += `<rect x="560" y="470" width="500" height="24" fill="#8a5a32" stroke="${C.ink}" stroke-width="5"/>`;
  ['#c9d1d8', '#e5463b', '#ffd34a', '#3c9a4a', '#c9d1d8'].forEach((c, i) => { const x = 590 + i * 104, h = c === '#c9d1d8' ? 110 : 80; g += c === '#c9d1d8' ? `<rect x="${x}" y="${470 - h}" width="80" height="${h}" rx="10" fill="#d3dade" stroke="${C.ink}" stroke-width="5"/><rect x="${x - 4}" y="${470 - h - 12}" width="88" height="18" rx="6" fill="#aeb8bf" stroke="${C.ink}" stroke-width="4"/><path d="M${x + 14},${480 - h} v${h - 30}" stroke="#fff" stroke-width="7" opacity=".6"/>` : `<rect x="${x + 6}" y="${470 - h}" width="68" height="${h}" rx="12" fill="#f4f1ea" stroke="${C.ink}" stroke-width="4" opacity=".95"/><rect x="${x + 12}" y="${470 - h + 30}" width="56" height="${h - 36}" rx="8" fill="${c}"/><rect x="${x + 4}" y="${470 - h - 10}" width="72" height="16" rx="5" fill="#8a5a32"/>`; });
  g += `<g transform="translate(-130,380)"><circle r="50" fill="#fff8e8" stroke="#8a5a32" stroke-width="10"/><path d="M0,0 v-30 M0,0 l${22 * Math.cos(t * .5)},${22 * Math.sin(t * .5)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="${C.ink}"/></g>`;
  g += `<g transform="translate(470,250)"><rect x="-56" y="0" width="112" height="150" fill="#fff" stroke="${C.ink}" stroke-width="4"/><rect x="-56" y="0" width="112" height="44" fill="#e5463b"/>${[...Array(4)].map((_, r) => [...Array(4)].map((_, c) => `<rect x="${-46 + c * 24}" y="${56 + r * 22}" width="16" height="14" fill="#cfcfcf"/>`).join('')).join('')}</g>`;
  g += `<rect x="-300" y="520" width="260" height="14" fill="#9aa3ab" stroke="${C.ink}" stroke-width="4"/>${[-270, -210, -150, -90].map((x, i) => `<path d="M${x},534 v${90 + 20 * (i % 2)}" stroke="#aab3ba" stroke-width="8"/><ellipse cx="${x}" cy="${634 + 20 * (i % 2)}" rx="20" ry="14" fill="#b9c2ca" stroke="${C.ink}" stroke-width="4"/>`).join('')}`;
  // the doorway to the aangan (bright daylight beyond) + an optional inner drawing (people peeking)
  g += `<rect x="${doorX - 18}" y="${doorTop - 18}" width="${doorW + 36}" height="${base - doorTop + 18}" fill="#7a4e2c" stroke="${C.ink}" stroke-width="6"/><rect x="${doorX}" y="${doorTop}" width="${doorW}" height="${base - doorTop}" fill="url(#doorL)"/>`;
  g += `<clipPath id="rsd"><rect x="${doorX}" y="${doorTop}" width="${doorW}" height="${base - doorTop}"/></clipPath><g clip-path="url(#rsd)"><rect x="${doorX - 20}" y="${base - 150}" width="${doorW + 40}" height="160" fill="#e8cfa0"/><rect x="${doorX + 180}" y="${doorTop + 120}" width="80" height="210" fill="#2f6fd1" stroke="${C.ink}" stroke-width="4"/><path d="M${doorX + 20},${doorTop + 80} q60,40 120,0" stroke="#8a6d2f" stroke-width="3" fill="none"/>${o.doorInner || ''}</g>`;
  g += `<rect x="${doorX - 30}" y="${doorTop - 50}" width="${doorW + 60}" height="34" fill="#e5463b" opacity=".9"/>${[...Array(9)].map((_, i) => `<path d="M${doorX - 20 + i * 40},${doorTop - 16} l20,30 l20,-30z" fill="${i % 2 ? '#ffd34a' : '#3c9a4a'}"/>`).join('')}`;
  g += `<rect x="-1300" y="1080" width="3800" height="400" fill="#9c7a5a"/>`;
  return g;
}
function rasoiFloor(t) {
  let g = `<rect x="-1500" y="1080" width="4200" height="1500" fill="#c9a77e"/>`;
  for (let i = 0; i < 10; i++) { const y = 1080 + 24 * (Math.pow(1.38, i) - 1); g += `<path d="M-1500,${y.toFixed(1)} H2700" stroke="#b08e66" stroke-width="${2 + i * .7}"/>`; }
  for (let i = -8; i < 16; i++) g += `<path d="M${540 + i * 140},1080 L${540 + i * 260},1900" stroke="#b08e66" stroke-width="3"/>`;
  g += `<path d="M900,1300 L1500,1300 L1580,1440 L820,1440Z" fill="#3c7a8a" opacity=".55"/>${[0, 1, 2].map(k => `<path d="M${880 - k * 20},${1330 + k * 40} H${1520 + k * 20}" stroke="#f2c14e" stroke-width="6" opacity=".7"/>`).join('')}`;
  return g;
}
// the gas knob on the stove front (ang 0 = on, 90 = off)
const knob = (x, y, s, ang, col = '#1d1d22') => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})"><circle r="26" fill="#c9d1d8" stroke="${C.ink}" stroke-width="5"/><g transform="rotate(${ang.toFixed(1)})"><rect x="-8" y="-24" width="16" height="48" rx="6" fill="${col}"/></g></g>`;
// the counter (platform) with the stove, the cooker, a gas cylinder underneath. o: knob (0 on → 1 off), flame 0..1, whistle, bulge, rattle, seeti(false = gone)
function rasoiCounter(t, o = {}) {
  const { CT, CB, STX, CKX } = RS;
  let g = `<rect x="-1400" y="${CT}" width="2500" height="${CB - CT}" fill="#8f9aa0" stroke="${C.ink}" stroke-width="6"/><rect x="-1400" y="${CT - 14}" width="2520" height="28" rx="6" fill="#4b5459" stroke="${C.ink}" stroke-width="6"/>`;
  g += `<path d="M-1400,${CT + 14} H1100" stroke="#6b767c" stroke-width="5"/>`;
  for (let i = 0; i < 5; i++) g += `<rect x="${-1300 + i * 470}" y="${CT + 40}" width="380" height="${CB - CT - 50}" rx="8" fill="#a6b0b5" stroke="#6b767c" stroke-width="4"/>`;
  // gas cylinder under the stove (cabinet opening)
  g += `<rect x="${STX - 210}" y="${CT + 34}" width="420" height="${CB - CT - 34}" fill="#3a3330"/><rect x="${STX - 150}" y="${CT + 80}" width="150" height="${CB - CT - 80}" rx="30" fill="#c8302a" stroke="${C.ink}" stroke-width="5"/><rect x="${STX - 110}" y="${CT + 60}" width="70" height="30" rx="6" fill="#8a8f96" stroke="${C.ink}" stroke-width="4"/><path d="M${STX - 75},${CT + 60} q40,-30 120,-30" stroke="#ff8a1e" stroke-width="8" fill="none"/>`;
  // things on the counter: a steel thali with chopped onions, the atta dabba, a chakla-belan
  g += `<ellipse cx="${STX + 330}" cy="${CT - 10}" rx="120" ry="20" fill="#c9d1d8" stroke="${C.ink}" stroke-width="5"/>${[...Array(7)].map((_, i) => `<ellipse cx="${STX + 260 + i * 22}" cy="${CT - 18}" rx="10" ry="6" fill="#d9a4c8"/>`).join('')}`;
  g += `<rect x="${STX - 830}" y="${CT - 150}" width="130" height="150" rx="14" fill="#d3dade" stroke="${C.ink}" stroke-width="5"/><rect x="${STX - 838}" y="${CT - 166}" width="146" height="22" rx="8" fill="#aeb8bf" stroke="${C.ink}" stroke-width="4"/>`;
  g += `<ellipse cx="${STX - 520}" cy="${CT - 14}" rx="110" ry="22" fill="#c98e62" stroke="${C.ink}" stroke-width="5"/><rect x="${STX - 620}" y="${CT - 40}" width="200" height="16" rx="8" fill="#a8743f" stroke="${C.ink}" stroke-width="4" transform="rotate(-8 ${STX - 520} ${CT - 32})"/>`;
  // the stove + knobs
  g += stove(STX, CT - 22, .9, t, clamp(o.flame ?? 1));
  g += knob(STX - 135, CT + 4, .9, lerp(0, 90, clamp(o.knob || 0))) + knob(STX + 135, CT + 4, .9, 90);
  // blue gas glow
  if ((o.flame ?? 1) > 0) g += `<ellipse cx="${CKX}" cy="${CT - 64}" rx="150" ry="40" fill="url(#gasG)" opacity="${(.7 * (o.flame ?? 1)).toFixed(2)}" style="mix-blend-mode:screen"/>`;
  // the cooker on the left burner (rattling)
  const r = o.rattle || 0, rx = r * 5 * Math.sin(t * 47), rr = r * 2.5 * Math.sin(t * 53);
  g += `<g transform="rotate(${rr.toFixed(2)} ${CKX} ${CKY})">` + cooker2(CKX + rx + (o.dx || 0), CKY, .82, t, { whistle: o.whistle || 0, bulge: o.bulge || 0, seeti: o.seeti ?? true, frost: o.frost || 0 }) + '</g>';
  return g;
}
// the cooker with a pressure ring on the lid and an optional frost glaze; seeti false = whistle weight gone
function cooker2(x, y, s, t, o = {}) {
  let g = cooker(x, y, s, t, { whistle: o.whistle, bulge: o.bulge });
  if (o.seeti === false) g = g.replace(/<g transform="translate\(0,-[\d.]+\)"><rect x="-14" y="-40"[^]*?<\/g><\/g>/, '</g>');
  if (o.bulge > .5) g += `<path d="M${x - 120 * s},${y - 236 * s} Q${x},${y - (280 + 46 * o.bulge) * s} ${x + 120 * s},${y - 236 * s}" stroke="#ff3b30" stroke-width="${6 * s}" fill="none" opacity="${(o.bulge - .5) * 2 * (.6 + .4 * Math.sin(t * 20))}"/>`;
  if (o.frost > 0) g += `<g opacity="${clamp(o.frost).toFixed(2)}"><path d="M${x - 150 * s},${y - 12 * s} Q${x - 160 * s},${y - 220 * s} ${x - 140 * s},${y - 230 * s} H${x + 140 * s} Q${x + 160 * s},${y - 220 * s} ${x + 150 * s},${y - 12 * s}Z" fill="#bfefff" opacity=".45"/>${[...Array(6)].map((_, i) => { const a = x - 110 * s + i * 44 * s, b = y - (60 + 30 * (i % 3)) * s; return `<path d="M${a},${b - 16 * s} v${32 * s} M${a - 14 * s},${b - 8 * s} l${28 * s},${16 * s} M${a - 14 * s},${b + 8 * s} l${28 * s},${-16 * s}" stroke="#fff" stroke-width="${4 * s}"/>`; }).join('')}</g>`;
  return g;
}
function rasoiFG(t, cam, o = {}) {   // near foreground d = .62: hanging ladles top-left, a steel patila + onion tokri bottom-right
  const g = `<g transform="translate(-260,-120)"><path d="M0,0 v380 M120,0 v300 M230,0 v420" stroke="#8a939b" stroke-width="16"/><ellipse cx="0" cy="430" rx="70" ry="50" fill="#b9c2ca" stroke="${C.ink}" stroke-width="7"/><path d="M90,300 h60 l-10,60 h-40z" fill="#b9c2ca" stroke="${C.ink}" stroke-width="7"/><ellipse cx="230" cy="470" rx="56" ry="40" fill="#b9c2ca" stroke="${C.ink}" stroke-width="7"/></g>`
    + `<g transform="translate(1500,1960)"><path d="M-260,-260 h520 l-30,260 q-230,50 -460,0z" fill="#c9d1d8" stroke="${C.ink}" stroke-width="9"/><path d="M-290,-260 h580" stroke="#8a939b" stroke-width="22"/><path d="M-200,-200 v170" stroke="#fff" stroke-width="16" opacity=".5"/></g>`
    + `<g transform="translate(-200,1990)"><path d="M-220,-200 Q0,-260 220,-200 L180,0 H-180Z" fill="#b5843f" stroke="${C.ink}" stroke-width="8"/>${[...Array(5)].map((_, i) => `<circle cx="${-140 + i * 70}" cy="-220" r="46" fill="#b0476b" stroke="${C.ink}" stroke-width="6"/>`).join('')}</g>`;
  return layer(.62, cam, g);
}
// steam cloud filling the top of the rasoi (density k), drifting puffs
function rasoiSteam(t, k, x0 = -600, x1 = 2200) {
  if (k <= 0) return '';
  let g = `<rect x="-1500" y="-300" width="4200" height="${(900 + 300 * k).toFixed(0)}" fill="#fff" opacity="${(.18 * k).toFixed(2)}"/>`;
  for (let i = 0; i < 16; i++) { const x = x0 + ((i * 197 + t * (20 + 10 * hs(i))) % (x1 - x0)), y = 260 + (i * 131) % 520 + 20 * Math.sin(t + i); g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(120 + 80 * hs(i + 3)).toFixed(0)}" fill="url(#steamR)" opacity="${(.5 * k).toFixed(2)}"/>`; }
  return g;
}
// the whole set. returns { back, counter, front }: draw people at d = 1 between counter and front.
function rasoi26(t, cam, o = {}) {
  let back = layer(1.3, cam, rasoiWall(t, o)) + layer(1.3, cam, shafts(RS.winX + RS.winW / 2, RS.winY + 40, .55, 6, 1500, .32, t, '#fff3c8', .09, .05), { f: '' })
    + layer(1.3, cam, rasoiSteam(t, o.steam ?? .6), { f: '' }) + layer(1, cam, rasoiFloor(t) + lightPool(RS.winX + 900, 1330, 520, 80, .45, 'poolW'));
  const counter = layer(1.15, cam, rasoiCounter(t, o) + shadow(RS.STX, RS.CB + 20, 1200, .5, { flat: .05 }));
  const front = layer(1.05, cam, rasoiSteam(t * 1.3, .45 * (o.steam ?? .6), -400, 1800), { f: '' }) + rasoiFG(t, cam, o) + motes(t, 14, 0, 380, 1080, 900, .35, 7);
  return { back, counter, front };
}
// screen point of the cooker lid / seeti (for steam jets) and the knob
const ckPt = (cam, dy = 0, dx = 0) => proj(1.15, cam, RS.CKX + dx, CKY + dy);
// pressure gauge HUD (screen): p 0..1, label
function gauge(x, y, s, p, t, k = 1) {
  if (k <= 0) return '';
  const a = lerp(-120, 120, clamp(p)) + (p > .8 ? 4 * Math.sin(t * 50) : 0);
  let g = `<g transform="translate(${x},${y}) scale(${(s * k).toFixed(3)})"><circle r="130" fill="#20252b" stroke="#fff" stroke-width="10"/><circle r="112" fill="#f4f1ea"/>`;
  const arc = (a0, a1, c) => { const r = 92, p0 = [r * Math.sin(a0 * Math.PI / 180), -r * Math.cos(a0 * Math.PI / 180)], p1 = [r * Math.sin(a1 * Math.PI / 180), -r * Math.cos(a1 * Math.PI / 180)]; return `<path d="M${p0[0].toFixed(1)},${p0[1].toFixed(1)} A${r},${r} 0 0 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}" stroke="${c}" stroke-width="26" fill="none"/>`; };
  g += arc(-120, -30, '#3cb050') + arc(-30, 50, '#ffcc33') + arc(50, 120, '#ff3b30');
  g += `<g transform="rotate(${a.toFixed(1)})"><path d="M-8,0 L0,-98 L8,0Z" fill="${C.ink}"/></g><circle r="16" fill="${C.ink}"/>`;
  g += T(0, 70, 34, 'PRESSURE', { fill: '#20252b', sw: 0, ls: 2, font: 'Baloo2', weight: 800 }) + '</g>';
  if (p > .8) g += `<circle cx="${x}" cy="${y}" r="${150 * s * k}" fill="none" stroke="#ff3b30" stroke-width="${8 * s}" opacity="${(.5 + .5 * Math.sin(t * 18)).toFixed(2)}"/>`;
  return g;
}
// the whistle weight flying (screen), rot
const seetiP = (x, y, s, rot) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-16" y="-44" width="32" height="50" rx="7" fill="#2b2b30" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="-54" r="16" fill="#2b2b30" stroke="${C.ink}" stroke-width="4"/><path d="M-30,10 l-30,30 M30,10 l30,30 M0,14 v40" stroke="#fff" stroke-width="6" opacity=".7"/></g>`;
// a cool gust (screen): from (x0,y0) to (x1,y1), k strength — swirling lines + frost sparkles
function coolGust(x0, y0, x1, y1, t, k) {
  if (k <= 0) return '';
  let g = '';
  for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1, w = 40 + 30 * Math.sin(i * 2.1); const px = lerp(x0, x1, u), py = lerp(y0, y1, u) + w * Math.sin(u * 9 + i); g += `<path d="M${(px - 90).toFixed(1)},${py.toFixed(1)} q45,${-30 - i * 3} 90,0 t90,0" stroke="#bff0ff" stroke-width="${8 - i * .5}" fill="none" stroke-linecap="round" opacity="${(k * (1 - u) * .9).toFixed(2)}"/>`; }
  for (let i = 0; i < 10; i++) { const u = (t * 1.1 + i / 10) % 1, px = lerp(x0, x1, u) + 40 * Math.sin(i * 3 + t * 4), py = lerp(y0, y1, u) + 60 * Math.cos(i * 2 + t * 3); g += `<path d="M${px},${py - 14} L${px + 4},${py} L${px},${py + 14} L${px - 4},${py}Z M${px - 14},${py} L${px},${py - 4} L${px + 14},${py} L${px},${py + 4}Z" fill="#fff" opacity="${(k * (1 - u)).toFixed(2)}"/>`; }
  return `<ellipse cx="${x1}" cy="${y1}" rx="220" ry="160" fill="url(#frostG)" opacity="${(.8 * k).toFixed(2)}" style="mix-blend-mode:screen"/>` + g;
}
// Mama's kitchen kapda (folded cloth) held up, (x, y) = top centre
const kapda = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-60,0 h120 l-6,140 q-54,16 -108,0z" fill="#f2f2f2" stroke="${C.ink}" stroke-width="5"/>${[20, 50, 80, 110].map(y => `<path d="M-58,${y} h116" stroke="#e5463b" stroke-width="7"/>`).join('')}</g>`;
// ---------- the family TV in the bethak (Daniel + Amara's rasoi-safety report) ----------
function tvNews26(t, w, h, tl) {
  let g = `<rect width="${w}" height="${h}" fill="#123a6b"/><rect y="${h * .55}" width="${w}" height="${h * .45}" fill="#0b2a52"/>`;
  for (let i = 0; i < 6; i++) g += `<circle cx="${w * (.1 + i * .17)}" cy="${h * .22}" r="${h * .05}" fill="#fff" opacity=".1"/>`;
  // a picture box: a cooker icon with a red cross over a hand
  g += `<rect x="${w * .6}" y="${h * .08}" width="${w * .34}" height="${h * .44}" fill="#f6dfb0" stroke="#fff" stroke-width="4"/><g transform="translate(${w * .74},${h * .44}) scale(${h / 1100})">${cooker(0, 0, 1, t, { whistle: 1, bulge: .3 })}${steamJet(0, -300, 1, t, 1)}</g>`;
  g += `<g transform="translate(${w * .86},${h * .2})"><circle r="${h * .07}" fill="#fff" stroke="#ff3b30" stroke-width="${h * .018}"/><path d="M${-h * .05},${-h * .05} L${h * .05},${h * .05}" stroke="#ff3b30" stroke-width="${h * .018}"/><g transform="scale(${h / 900})"><rect x="-22" y="-10" width="44" height="50" rx="14" fill="#c98b5c"/>${[-18, -6, 6, 18].map(x => `<rect x="${x - 5}" y="-42" width="10" height="40" rx="5" fill="#c98b5c"/>`).join('')}</g></g>`;
  g += daniel({ x: w * .18, y: h * 1.02, s: h / 600, t, move: amp('DANIEL') > .05 ? 'present' : 'listen', mt: t, yaw: .2, expr: 'happy', amp: amp('DANIEL') }) + amara({ x: w * .42, y: h * 1.02, s: h / 600, t, move: amp('AMARA') > .05 ? 'talk' : 'listen', mt: t, yaw: -.2, expr: amp('AMARA') > .05 ? 'determined' : 'happy', amp: amp('AMARA') });
  g += `<rect y="${h * .78}" width="${w}" height="${h * .12}" fill="#1f8a4c"/>${T(w * .03, h * .87, h * .085, tl || 'RASOI SAFETY', { anchor: 'start', sw: 0, ls: 1 })}`;
  const msg = 'GARAM COOKER KO HAATH MAT LAGAO  ·  SEETI NA RUKE TO BADO KO BULAO  ·  ';
  g += `<rect y="${h * .9}" width="${w}" height="${h * .1}" fill="#fff"/><clipPath id="tk26"><rect y="${h * .9}" width="${w}" height="${h * .1}"/></clipPath><g clip-path="url(#tk26)">${T(w - ((t * 90) % (w * 2.6)), h * .975, h * .07, msg + msg, { anchor: 'start', fill: '#111', sw: 0, ls: 1, font: 'Baloo2', weight: 800 })}</g>`;
  return g;
}
function bethakWall(t) {   // d = 1.3: the bethak wall, a window with a curtain, a framed photo, the TV table (TV drawn separately at d = 1.1)
  let g = `<rect x="-1300" y="-900" width="3800" height="2000" fill="#e9d3b4"/><rect x="-1300" y="-900" width="3800" height="1120" fill="#d9bf9a"/>${[...Array(30)].map((_, i) => `<path d="M${-1300 + i * 130},220 V1080" stroke="#dcc5a3" stroke-width="40" opacity=".5"/>`).join('')}`;
  g += `<rect x="-1300" y="200" width="3800" height="30" fill="#8a5a32"/><rect x="-1300" y="1080" width="3800" height="900" fill="#a8835e"/>`;
  g += `<rect x="-260" y="340" width="320" height="380" fill="#9fd6f2" stroke="#7a4e2c" stroke-width="14"/><path d="M-280,330 q80,200 30,420 h-40 v-420z M80,330 q-80,200 -30,420 h40 v-420z" fill="#c83a5a" stroke="${C.ink}" stroke-width="4"/>`;
  g += `<g transform="translate(1500,460)"><rect x="-110" y="-80" width="220" height="160" fill="#f2e2c0" stroke="#8a5a32" stroke-width="12"/><circle cx="-40" cy="-6" r="26" fill="#c98b5c"/><circle cx="36" cy="-6" r="24" fill="#c98b5c"/><path d="M-70,64 q30,-46 60,0 M8,64 q28,-46 56,0" fill="#6b4f8f"/></g>`;
  g += `<rect x="300" y="930" width="840" height="40" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/><rect x="340" y="970" width="760" height="110" fill="#6b4a2c" stroke="${C.ink}" stroke-width="6"/><rect x="380" y="990" width="320" height="70" fill="#5a3d24"/><rect x="740" y="990" width="320" height="70" fill="#5a3d24"/>`;
  return g;
}
// ---------- the chidiya ghar (Ep 27 flash): railing, the bhaalu enclosure with rocks, Basim's cap inside ----------
function bhaalu(x, y, s, t, o = {}) {
  const st = Math.sin(t * 5), f = o.flip || 1;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * f).toFixed(3)},${s.toFixed(3)})"><ellipse cx="0" cy="6" rx="190" ry="26" fill="#000" opacity=".2"/>`
    + `<rect x="-130" y="-120" width="60" height="${120 + 10 * st}" rx="26" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/><rect x="60" y="-120" width="60" height="${120 - 10 * st}" rx="26" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/>`
    + `<ellipse cx="-10" cy="-170" rx="170" ry="110" fill="#5b3a24" stroke="${C.ink}" stroke-width="7"/><ellipse cx="-20" cy="-140" rx="90" ry="50" fill="#6e4a30"/>`
    + `<g transform="translate(150,${-230 + 6 * st})"><circle cx="-40" cy="-70" r="30" fill="#5b3a24" stroke="${C.ink}" stroke-width="6"/><circle cx="40" cy="-70" r="30" fill="#5b3a24" stroke="${C.ink}" stroke-width="6"/><circle r="85" fill="#5b3a24" stroke="${C.ink}" stroke-width="7"/><ellipse cx="34" cy="26" rx="46" ry="34" fill="#c9a07a" stroke="${C.ink}" stroke-width="5"/><ellipse cx="50" cy="12" rx="16" ry="11" fill="${C.ink}"/><circle cx="-14" cy="-20" r="10" fill="${C.ink}"/><circle cx="30" cy="-24" r="10" fill="${C.ink}"/><circle cx="-11" cy="-23" r="3" fill="#fff"/><circle cx="33" cy="-27" r="3" fill="#fff"/><path d="M14,46 q20,${12 + 6 * st} 40,0" stroke="${C.ink}" stroke-width="5" fill="${o.roar ? '#a0303a' : 'none'}"/></g></g>`;
}
const capP = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><path d="M-60,0 Q-60,-70 0,-74 Q60,-70 60,0Z" fill="#e5463b" stroke="${C.ink}" stroke-width="6"/><path d="M40,-6 Q100,-10 120,6 Q80,14 40,6Z" fill="#c8302a" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="-74" r="8" fill="#ffd34a"/></g>`;
function zooSet(t, cam) {
  let back = layer(3, cam, `<rect x="-1500" y="-600" width="4200" height="1500" fill="#9fd8f2"/><circle cx="1400" cy="150" r="80" fill="#fff4c8"/>${[...Array(8)].map((_, i) => `<g transform="translate(${-800 + i * 420},${700 + 40 * Math.sin(i)})"><circle r="${200 + 40 * hs(i)}" fill="${i % 2 ? '#5a9a48' : '#4c8a3c'}"/><circle cx="160" cy="40" r="150" fill="#6aae55"/></g>`).join('')}`) + veil(.25);
  back += layer(1.6, cam, `<rect x="-1500" y="820" width="4200" height="900" fill="#cfa86a"/><path d="M-1500,820 Q0,760 2700,830 V900 H-1500Z" fill="#b5925a"/><g transform="translate(-200,900)"><path d="M-300,0 Q-200,-360 0,-380 Q240,-370 360,0Z" fill="#9a8a78" stroke="${C.ink}" stroke-width="7"/><path d="M-120,-200 q60,-40 120,0" stroke="#7d6e5e" stroke-width="8" fill="none"/></g><g transform="translate(1500,920)"><path d="M-260,0 Q-150,-300 40,-310 Q240,-280 300,0Z" fill="#8a7b6a" stroke="${C.ink}" stroke-width="7"/></g><ellipse cx="700" cy="1060" rx="360" ry="60" fill="#7fb8d6" stroke="${C.ink}" stroke-width="6"/>`);
  back += layer(1, cam, `<rect x="-1500" y="1250" width="4200" height="900" fill="#d9c49a"/><path d="M-1500,1260 H2700" stroke="#a88b5c" stroke-width="10"/>`);
  return back;
}
function zooRail(cam) {   // the railing in front (d = 1)
  let g = `<rect x="-1500" y="1080" width="4200" height="26" rx="12" fill="#2f8a5a" stroke="${C.ink}" stroke-width="6"/><rect x="-1500" y="1170" width="4200" height="20" rx="10" fill="#2f8a5a" stroke="${C.ink}" stroke-width="5"/>`;
  for (let x = -1500; x < 2700; x += 120) g += `<rect x="${x}" y="1080" width="18" height="190" fill="#2f8a5a" stroke="${C.ink}" stroke-width="4"/>`;
  g += `<g transform="translate(1200,1000)"><rect x="-150" y="-70" width="300" height="80" rx="10" fill="#ffd34a" stroke="${C.ink}" stroke-width="5"/>${T(0, -16, 40, 'BHAALU', { fill: C.ink, sw: 0, ls: 2 })}</g>`;
  return layer(1, cam, g);
}
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 26 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += cooker2(300, 600, 1, .3, { whistle: 1, bulge: .8 }) + steamJet(300, 300, 1, .3, 1) + lab(300, 680, 'cooker') + cooker2(780, 600, 1, .3, { seeti: false, frost: 1 }) + lab(780, 680, 'frost / no seeti');
  g += gauge(260, 950, 1, .9, .3) + lab(260, 1130, 'gauge') + knob(560, 900, 2, 45) + seetiP(800, 920, 1.6, 30) + kapda(560, 1050, 1) + lab(800, 1130, 'seeti / kapda');
  g += bhaalu(380, 1650, .9, .3) + capP(800, 1600, 1.2) + lab(380, 1700, 'bhaalu') + lab(800, 1700, "Basim's cap");
  return g;
}

// steam jet with a soft blue-grey rim so it reads against the light rasoi wall
function steamJet2(x, y, s, t, k, ang = -Math.PI / 2) {
  if (k <= 0) return '';
  let g = '';
  for (let i = 0; i < 10; i++) { const u = (t * 2.2 + i / 10) % 1, d = 40 + 460 * u, w = 30 + 130 * u; const px = x + Math.cos(ang) * d * s + 30 * Math.sin(i * 3 + t * 5) * u * s, py = y + Math.sin(ang) * d * s; g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(w * s).toFixed(1)}" fill="#fff" stroke="#a9bccb" stroke-width="${(4 * s).toFixed(1)}" opacity="${(.85 * (1 - u) * k).toFixed(2)}"/>`; }
  return g;
}
