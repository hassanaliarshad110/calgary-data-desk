// ======================= EPISODE 13 — "Dadi Ki Kahani": props + the birthday aangan =======================
Object.assign(SPK, { DADI: '#6b4f8f', BABA: '#3d5a80', MAMA: '#1f7a78', BASIM: '#e07a2c', SAKINA: '#17917f', DANIEL: '#c8102e', AMARA: '#7a1f3d' });
const camA = (d, X, Y, z = 1, sx = 540, sy = 960) => ({ x: (X - sx) * d, y: (Y - sy) * d, z, px: sx, py: sy });   // world point (X,Y) at depth d -> screen (sx,sy)
function camKW(t, K) { let c = K[0][1]; for (let i = 1; i < K.length; i++) { const [t0, c1, dur = .8] = K[i]; c = lerpCam(c, c1, ease(seg(t, t0, t0 + dur))); } return c; }
const hookFrame0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? 370 : 260}) scale(${(hk * (WIDE ? 1.4 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };

// ---- world layout (floor d = 1, wall/stairs d = 1.3) ----
const TX = 560, TY = 1195;                 // cake table (floor)
const DX0 = 330, DY0 = 1215;               // Dadi by the table
const BBX = 860, BBY = 1230;               // Baba
const SBX = 1010, SBY = 1240;              // Basim
const MAX = 120, QX = 215, KX = 1250;      // Mama, Qasim, Sakina
const CPX = 1280, CPY = 1112;              // a seat on the charpai
const DTOP = { x: -790, y: 560 };          // Dadi stuck on the top step (wall layer)
const TRK0 = { x: -712, y: stairY(-712) }; // the trunk on the step below her
const RAIL = [-805, -700, -595];           // old wooden jangla posts at the top of the stairs

// ---- props ----
function cakeTable(cam, t, o = {}) {        // table on the floor + its shadow (cake drawn separately)
  const p = proj(1, cam, TX, TY), s = p.s;
  return castShadow(p.x, p.y + 6, 300 * s, 80 * s, .2) + `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${(o.wob || 0).toFixed(2)} 0 0)"><rect x="-190" y="-170" width="380" height="24" fill="#fff" stroke="${C.ink}" stroke-width="5"/><path d="M-190,-146 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 70,0" fill="#ffd34a" stroke="${C.ink}" stroke-width="4"/><rect x="-170" y="-146" width="18" height="146" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/><rect x="152" y="-146" width="18" height="146" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/>${o.plates ? `<ellipse cx="-110" cy="-176" rx="44" ry="10" fill="#fff" stroke="${C.ink}" stroke-width="3"/><ellipse cx="-60" cy="-180" rx="30" ry="8" fill="#e9f3ff" stroke="${C.ink}" stroke-width="3"/>` : ''}</g>`;
}
function gift(x, y, s, col = '#3b8de5', rib = '#ffd34a') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-60" width="80" height="60" fill="${col}" stroke="${C.ink}" stroke-width="4"/><rect x="-8" y="-60" width="16" height="60" fill="${rib}"/><path d="M0,-60 q-30,-30 -30,-6 q14,4 30,6 q16,-2 30,-6 q0,-24 -30,6Z" fill="${rib}" stroke="${C.ink}" stroke-width="3"/></g>`; }
function balloon(x, y, s, col, t, k = 0) { const sw = 8 * Math.sin(t * 1.7 + k); return `<path d="M${x},${y} q${sw},60 ${-sw * .5},140" stroke="#555" stroke-width="2" fill="none"/><g transform="translate(${x + sw * .4},${y}) scale(${s})"><ellipse cx="0" cy="-50" rx="40" ry="50" fill="${col}" stroke="${C.ink}" stroke-width="4"/><path d="M-6,0 l6,-6 l6,6Z" fill="${col}" stroke="${C.ink}" stroke-width="3"/><ellipse cx="-14" cy="-70" rx="9" ry="15" fill="#fff" opacity=".5"/></g>`; }
// party decorations on the courtyard wall (d = 1.3): bunting + banner + balloon bunches
function partyDecor(t) {
  let g = '', p = 'M-300,560';
  for (let x = -300; x <= 1700; x += 100) p += ` Q${x + 50},${600 + 6 * Math.sin(t * 2 + x)} ${x + 100},560`;
  g += `<path d="${p}" stroke="#555" stroke-width="3" fill="none"/>`;
  const cols = ['#e5463b', '#ffd34a', '#22a35a', '#3b8de5', '#c86bff', '#ff8a1e'];
  for (let i = 0; i < 40; i++) { const x = -290 + i * 50, y = 566 + 26 * Math.sin(((x + 300) % 100) / 100 * Math.PI) + 3 * Math.sin(t * 2 + i); g += `<path d="M${x - 16},${y} L${x + 16},${y} L${x},${y + 38}Z" fill="${cols[i % 6]}" stroke="${C.ink}" stroke-width="2.5" transform="rotate(${4 * Math.sin(t * 2.4 + i)} ${x} ${y})"/>`; }
  g += `<g transform="translate(905,628) rotate(${1.5 * Math.sin(t * 1.3)})"><path d="M-250,-30 h500 l-20,30 l20,30 h-500 l20,-30Z" fill="#ff5a8a" stroke="${C.ink}" stroke-width="5"/>${T(0, 16, 40, 'HAPPY BIRTHDAY DADI!', { fill: '#fff', sw: 5, ls: 2 })}</g>`;
  [[470, 900], [1470, 880], [-60, 860]].forEach(([bx, by], j) => { for (let k = 0; k < 4; k++) g += balloon(bx + (k - 1.5) * 34, by - 110 - 40 * (k % 2), .8, cols[(k + j * 2) % 6], t, k + j * 5); });
  return g;
}
// blue tin trunk with brass corners (sandook). ground point = bottom centre; lid 0..1 opens
function sandook(x, y, s, rot = 0, lid = 0) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-90" y="-80" width="180" height="80" rx="6" fill="#2f6fb0" stroke="${C.ink}" stroke-width="5"/><path d="M-90,-42 h180" stroke="#1f4f86" stroke-width="5"/>${[-90, 74].map(cx => `<rect x="${cx}" y="-80" width="16" height="80" fill="#d8a93a" stroke="${C.ink}" stroke-width="3"/>`).join('')}<rect x="-12" y="-56" width="24" height="26" rx="3" fill="#d8a93a" stroke="${C.ink}" stroke-width="3"/>
  <g transform="translate(-90,-80) rotate(${(-110 * lid).toFixed(1)})"><rect x="0" y="-34" width="180" height="34" rx="8" fill="#3b82c8" stroke="${C.ink}" stroke-width="5"/><rect x="0" y="-34" width="16" height="34" fill="#d8a93a" stroke="${C.ink}" stroke-width="3"/><rect x="164" y="-34" width="16" height="34" fill="#d8a93a" stroke="${C.ink}" stroke-width="3"/></g></g>`;
}
// an old photo (white border, sepia picture). kind picks the little picture
function photo(x, y, s, rot, kind = 0, op = 1) {
  const pics = [
    `<circle cx="0" cy="-6" r="9" fill="#5a3d24"/><path d="M-12,16 q12,-20 24,0Z" fill="#5a3d24"/><path d="M-7,-14 l-6,-10 M7,-14 l6,-10" stroke="#5a3d24" stroke-width="3"/>`,   // girl with two braids
    `<path d="M-24,16 L-8,-6 L4,8 L12,-2 L24,16Z" fill="#6b4c30"/><circle cx="14" cy="-12" r="6" fill="#f3e2b8"/>`,   // village hills + sun
    `<rect x="-18" y="-14" width="36" height="30" fill="#6b4c30"/><path d="M-22,-14 L0,-28 L22,-14Z" fill="#4a3220"/>`,   // the old house
    `<circle cx="-9" cy="-4" r="8" fill="#5a3d24"/><circle cx="9" cy="-4" r="8" fill="#5a3d24"/><path d="M-20,16 q11,-18 22,0 q11,-18 22,0Z" fill="#5a3d24"/>`,   // two friends
    `<ellipse cx="0" cy="6" rx="18" ry="10" fill="#6b4c30"/><circle cx="16" cy="-4" r="7" fill="#6b4c30"/><path d="M-12,14 v8 M8,14 v8" stroke="#6b4c30" stroke-width="3"/>`,   // a calf
  ];
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})" opacity="${op}"><rect x="-38" y="-34" width="76" height="72" rx="3" fill="#fbf6ea" stroke="${C.ink}" stroke-width="3"/><rect x="-31" y="-28" width="62" height="50" fill="#d9b98a"/>${pics[kind % pics.length]}</g>`;
}
// the old wooden jangla on the open side of the top stairs. crack 0..1 (creak/wobble), snap 0..1 (the top section breaks off and falls)
function jangla(t, o = {}) {
  const cr = o.crack || 0, sn = o.snap || 0, H = 130;
  let g = '';
  RAIL.forEach((x, i) => {
    const y = stairY(x), broken = i < 2 && sn > 0;
    if (broken) return;
    g += `<rect x="${x - 7}" y="${y - H}" width="14" height="${H}" fill="#8a5a32" stroke="${C.ink}" stroke-width="3"/>`;
  });
  const a = { x: RAIL[0], y: stairY(RAIL[0]) - H }, b = { x: RAIL[2], y: stairY(RAIL[2]) - H }, mid = { x: RAIL[1], y: stairY(RAIL[1]) - H };
  if (sn <= 0) {
    const wob = cr * 5 * Math.sin(t * 34);
    g += `<g transform="rotate(${wob.toFixed(2)} ${b.x} ${b.y})"><path d="M${b.x},${b.y} L${a.x},${a.y}" stroke="#a87a3e" stroke-width="16" stroke-linecap="round"/><path d="M${b.x},${b.y} L${a.x},${a.y}" stroke="${C.ink}" stroke-width="22" stroke-linecap="round" opacity=".25"/>${[RAIL[0], RAIL[1]].map(x => `<rect x="${x - 7}" y="${stairY(x) - H}" width="14" height="${H}" fill="#8a5a32" stroke="${C.ink}" stroke-width="3"/>`).join('')}</g>`;
    if (cr > 0) g += `<path d="M${mid.x - 10},${mid.y + 4} l10,-10 l6,12 l8,-8" stroke="${C.ink}" stroke-width="3" fill="none"/>`;
  } else {   // broken piece falls and spins
    const k = sn, fx = lerp(a.x + 50, a.x - 30, k), fy = lerp(a.y + 20, 1060, k * k);
    if (k < 1) g += `<g transform="translate(${fx},${fy}) rotate(${(k * 300).toFixed(1)})"><path d="M-110,0 h220" stroke="#a87a3e" stroke-width="16" stroke-linecap="round"/><rect x="-60" y="0" width="14" height="110" fill="#8a5a32" stroke="${C.ink}" stroke-width="3"/></g>`;
    else g += `<g transform="translate(${a.x + 120},1072) rotate(4)"><path d="M-110,0 h220" stroke="#a87a3e" stroke-width="16" stroke-linecap="round"/></g>`;
    g += `<path d="M${b.x},${b.y} l-40,-6 l10,8 l-24,4" stroke="#a87a3e" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  }
  return g;
}
// sepia filter (for the young-Dadi photo inset)
const sepiaDef = `<filter id="sepia"><feColorMatrix type="matrix" values=".39 .77 .19 0 0 .35 .69 .17 0 0 .27 .53 .13 0 0 0 0 0 1 0"/></filter>`;
// Baba's cream-covered face (drawn over his head)
function creamFace(x, y, s, k) { if (k <= 0) return ''; return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * clamp(k * 2)).toFixed(3)})"><path d="M-62,-20 q-10,-50 30,-56 q20,-30 50,-6 q40,-6 40,40 q20,30 -10,56 q-10,30 -40,20 q-30,24 -54,0 q-30,-4 -16,-54Z" fill="#fff3d6" stroke="${C.ink}" stroke-width="4"/><path d="M-40,-30 q20,-20 40,0 q20,-20 40,0" stroke="#ff5a8a" stroke-width="9" fill="none"/><circle cx="-20" cy="10" r="9" fill="${C.ink}"/><circle cx="22" cy="10" r="9" fill="${C.ink}"/><circle cx="-20" cy="7" r="3" fill="#fff"/><circle cx="22" cy="7" r="3" fill="#fff"/><path d="M-12,-60 l-2,-26 h8Z" fill="#e5463b" stroke="${C.ink}" stroke-width="2"/></g>`; }
// birthday aangan: the standard aangan + party decor + whatever is on the stairs (o.stair: wall-layer svg)
function aangan13(t, cam, o = {}) {
  const S = aangan(t, cam, Object.assign({ noMano: o.noMano ?? 0, manoSleep: 0 }, o));
  return { back: S.back + layer(1.3, cam, `<rect x="-3400" y="520" width="2110" height="570" fill="url(#wallG)"/><rect x="-3400" y="500" width="2110" height="30" fill="#f4e4cc" stroke="${C.ink}" stroke-width="5"/><rect x="-3400" y="1080" width="2110" height="900" fill="#c98e62"/>` + partyDecor(t) + jangla(t, o.rail || {}) + (o.stair || '')), front: S.front };
}
