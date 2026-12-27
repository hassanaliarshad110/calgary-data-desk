// ======================= EPISODE 20 — "Dhund Mein Cycle": props + the FOGGY dhalaan / main road =======================
// Winter morning fog over the same 2.5D dhalaan gali (sky · far city · mid roofs · house row · street · foreground), with fog banks drifting
// at four depths, street lamps with big halos, the OPEN gutter (manhole) + its lid + a knocked-over cone on the main road, Dada Abu's cycle
// (doodh ki dolchi on the handlebar, pedalling, bell), a painted truck whose headlights come out of the fog, a bus stop, reflective jackets,
// Qasim's woolly topi, Sakina's chappal, Susuman's "SUUSUU LIGHT" (a gold lamp-glow that clears a hole in the fog), and the Ep 21 lift.
Object.assign(SPK, { LATIFA: '#e76f51', DADI: '#6b4f8f', 'DADA ABU': '#8a6d2f', BASIM: '#e07a2c' });
const dadaJ = skFn('dadaAbuJ');
const MH = 3350;                         // the open gutter on the main road (world x, feet line)
const BUSX = 4180;                       // bus stop on the far kerb
const LAMPS = [2380, 3560, 4760, 1150];  // street lamps on the back kerb
const FOGC = '#e4e9ec';

const fogDefs = `<defs><radialGradient id="fogB"><stop offset="0" stop-color="#f1f4f6" stop-opacity=".95"/><stop offset=".55" stop-color="#e9eef1" stop-opacity=".55"/><stop offset="1" stop-color="#e9eef1" stop-opacity="0"/></radialGradient>
<radialGradient id="lampG"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".25" stop-color="#ffefb0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
<radialGradient id="susG"><stop offset="0" stop-color="#fffbe0" stop-opacity="1"/><stop offset=".25" stop-color="#ffe066" stop-opacity=".6"/><stop offset=".6" stop-color="#ffc21a" stop-opacity=".22"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
<radialGradient id="holeG"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
<linearGradient id="beamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fffbe0" stop-opacity=".9"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></linearGradient>
<linearGradient id="fogV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${FOGC}" stop-opacity=".55"/><stop offset=".55" stop-color="${FOGC}" stop-opacity=".85"/><stop offset="1" stop-color="${FOGC}" stop-opacity=".6"/></linearGradient>
<linearGradient id="liftG" x1="0" x2="1"><stop offset="0" stop-color="#8d97a3"/><stop offset=".5" stop-color="#d9dfe6"/><stop offset="1" stop-color="#8d97a3"/></linearGradient></defs>`;

// full-frame fog veil (big rect: works in the vertical frame and inside the 16:9 transform)
const fogVeil = (op, fill = 'url(#fogV)') => op > 0 ? `<rect x="-1500" y="-300" width="4100" height="2600" fill="${fill}" opacity="${clamp(op).toFixed(3)}"/>` : '';
// drifting fog banks at depth d (soft radial blobs, no filters)
function fogBank(t, cam, d, n, y0, y1, op, seed = 1, sp = 30, rx = 700, ry = 160) {
  const k = 1 / d, cx = (cam.x || 0) * k + 540, span = 4200; let g = '';
  for (let i = 0; i < n; i++) {
    const x = cx - span / 2 + ((((hs(i * 3.3 + seed) * span + t * sp * (i % 2 ? 1 : -.6)) % span) + span) % span), y = y0 + hs(i * 5.1 + seed) * (y1 - y0);
    g += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(rx * (.7 + .6 * hs(i + seed * 2))).toFixed(0)}" ry="${(ry * (.7 + .6 * hs(i * 1.7 + seed))).toFixed(0)}" fill="url(#fogB)" opacity="${op}"/>`;
  }
  return layer(d, cam, g, { f: '' });
}
// fine drifting mist droplets
function mist(t, n, op = .5, seed = 3) {
  let g = ''; for (let i = 0; i < n; i++) { const x = ((hs(i + seed) * 1400 + t * (20 + 30 * hs(i * 2 + seed))) % 1400) - 160, y = 200 + hs(i * 7 + seed) * 1500 + 30 * Math.sin(t * .7 + i); g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + 4 * hs(i * 3 + seed)).toFixed(1)}" fill="#fff" opacity="${(op * (.4 + .6 * hs(i * 5))).toFixed(2)}"/>`; }
  return `<g transform="translate(-400,0) scale(1.6,1)">${g}</g>`;
}
// street lamp on the back kerb (world coords, d=1 street layer). lit: halo strength
function lampPost(x, lit = 1, t = 0) {
  const b = G(x) - 140, top = b - 720;
  let g = `<rect x="${x - 10}" y="${top}" width="20" height="${b - top}" fill="#6d727a" stroke="${C.ink}" stroke-width="4"/><path d="M${x},${top + 10} q0,-50 70,-56 h40" stroke="#6d727a" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  g += `<path d="M${x + 80},${top - 60} h70 l-12,26 h-46z" fill="#3c4048" stroke="${C.ink}" stroke-width="4"/><ellipse cx="${x + 115}" cy="${top - 32}" rx="24" ry="9" fill="#fff6c8"/>`;
  if (lit > 0) g += `<circle cx="${x + 115}" cy="${top - 26}" r="${300 + 10 * Math.sin(t * 2 + x)}" fill="url(#lampG)" opacity="${(.85 * lit).toFixed(2)}" style="mix-blend-mode:screen"/><path d="M${x + 95},${top - 24} L${x - 120},${b + 60} L${x + 350},${b + 60} L${x + 135},${top - 24}Z" fill="#fff3c4" opacity="${(.16 * lit).toFixed(2)}"/>`;
  return g;
}
// bus stop shelter on the back kerb
function busStop(x) {
  const b = G(x) - 140;
  return `<rect x="${x - 230}" y="${b - 420}" width="16" height="420" fill="#555"/><rect x="${x + 214}" y="${b - 420}" width="16" height="420" fill="#555"/><path d="M${x - 260},${b - 420} h520 l-30,-50 h-460z" fill="#2f8f6f" stroke="${C.ink}" stroke-width="5"/><rect x="${x - 200}" y="${b - 160}" width="400" height="22" fill="#b07a46" stroke="${C.ink}" stroke-width="4"/><rect x="${x - 180}" y="${b - 380}" width="360" height="160" fill="#cfe5ec" opacity=".5" stroke="${C.ink}" stroke-width="4"/>`
    + `<rect x="${x + 300}" y="${b - 560}" width="14" height="560" fill="#555"/><circle cx="${x + 307}" cy="${b - 580}" r="58" fill="#2f6fd1" stroke="#fff" stroke-width="7"/>${T(x + 307, b - 564, 40, 'BUS', { fill: '#fff', sw: 0 })}`;
}
// the open gutter at world x on the road plane (screen space through the camera). lid: 0 = lid lying beside, 1 = lid back on
function gutter(cam, x, lid = 0, t = 0, o = {}) {
  const p = proj(1, cam, x, G(x) + 40), s = p.s, rx = 120 * s, ry = 32 * s;
  let g = '';
  if (lid < 1) g += `<ellipse cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" rx="${(rx + 12 * s).toFixed(1)}" ry="${(ry + 6 * s).toFixed(1)}" fill="#8d8f96" stroke="${C.ink}" stroke-width="${(5 * s).toFixed(1)}"/><ellipse cx="${p.x.toFixed(1)}" cy="${(p.y + 3 * s).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#0d0d10"/><ellipse cx="${p.x.toFixed(1)}" cy="${(p.y - 8 * s).toFixed(1)}" rx="${(rx * .9).toFixed(1)}" ry="${(ry * .5).toFixed(1)}" fill="#2a2a30" opacity=".7"/>`;
  // the lid: lying beside the hole (or moving onto it)
  const lx = lerp(x + 230, x, ease(lid)), ly = lid > 0 && lid < 1 ? -220 * Math.sin(Math.PI * lid) : 0, q = proj(1, cam, lx, G(lx) + 40 + ly);
  g += `<ellipse cx="${q.x.toFixed(1)}" cy="${(q.y + (lid >= 1 ? 0 : 10 * s)).toFixed(1)}" rx="${(118 * s).toFixed(1)}" ry="${(30 * s).toFixed(1)}" fill="#6f727a" stroke="${C.ink}" stroke-width="${(5 * s).toFixed(1)}"/><ellipse cx="${q.x.toFixed(1)}" cy="${(q.y + (lid >= 1 ? 0 : 10 * s)).toFixed(1)}" rx="${(80 * s).toFixed(1)}" ry="${(19 * s).toFixed(1)}" fill="none" stroke="#565960" stroke-width="${(4 * s).toFixed(1)}"/>`;
  // knocked-over cone (or standing, o.cone = 1)
  const c = proj(1, cam, x - 230, G(x) + 40);
  g += o.cone ? `<g transform="translate(${c.x.toFixed(1)},${c.y.toFixed(1)}) scale(${(s * .9).toFixed(3)})"><path d="M-40,0 L-12,-130 H12 L40,0Z" fill="#ff6a1a" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-40 H30 M-20,-85 H20" stroke="#fff" stroke-width="14"/><rect x="-55" y="-8" width="110" height="14" rx="4" fill="#333"/></g>`
    : `<g transform="translate(${c.x.toFixed(1)},${(c.y - 20 * s).toFixed(1)}) rotate(-78) scale(${(s * .9).toFixed(3)})"><path d="M-40,0 L-12,-130 H12 L40,0Z" fill="#ff6a1a" stroke="${C.ink}" stroke-width="5"/><path d="M-30,-40 H30 M-20,-85 H20" stroke="#fff" stroke-width="14"/><rect x="-55" y="-8" width="110" height="14" rx="4" fill="#333"/></g>`;
  return g;
}
// Dada Abu's cycle (faces right) with the doodh dolchi on the handlebar; rider drawn on top by riderOn()
function cycle20(x, y, s, t, rot = 0, roll = 0, o = {}) {
  const r = roll, w = cx => `<circle cx="${cx}" cy="-60" r="60" fill="none" stroke="${C.ink}" stroke-width="10"/><circle cx="${cx}" cy="-60" r="52" fill="none" stroke="#3a3a3a" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${cx},-60 l${(52 * Math.cos(r + k * 1.047)).toFixed(1)},${(52 * Math.sin(r + k * 1.047)).toFixed(1)}" stroke="#aaa" stroke-width="3"/>`).join('')}<circle cx="${cx}" cy="-60" r="7" fill="#555"/>`;
  const fr = o.front === undefined ? 1 : o.front;   // front wheel (0 = dropped into the gutter)
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})">${w(-110)}${fr ? w(110) : ''}`;
  g += `<path d="M-110,-60 L-30,-150 L80,-150 L110,-60 M-30,-150 L0,-60 L80,-150 M80,-150 L70,-205 h46" stroke="#1d1d22" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-55,-178 h56" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M-110,-112 h80" stroke="#1d1d22" stroke-width="8"/>`;
  // pedals (turning)
  const pa = roll * 1.4; g += `<path d="M${(40 * Math.cos(pa)).toFixed(1)},${(-60 + 40 * Math.sin(pa)).toFixed(1)} L${(-40 * Math.cos(pa)).toFixed(1)},${(-60 - 40 * Math.sin(pa)).toFixed(1)}" stroke="#333" stroke-width="8"/><circle cx="0" cy="-60" r="16" fill="#777" stroke="${C.ink}" stroke-width="4"/>`;
  // doodh dolchi hanging from the handlebar + the bell
  if (o.can !== 0) g += `<g transform="rotate(${(8 * Math.sin(t * 5)).toFixed(1)} 104 -200)"><path d="M104,-200 v26" stroke="#555" stroke-width="4"/><path d="M80,-176 h48 l-6,70 h-36z" fill="#cfd5dc" stroke="${C.ink}" stroke-width="5"/><ellipse cx="104" cy="-176" rx="24" ry="7" fill="#eef2f5" stroke="${C.ink}" stroke-width="4"/></g>`;
  g += `<circle cx="66" cy="-206" r="11" fill="#d9b13a" stroke="${C.ink}" stroke-width="3"/>`;
  if (o.light) g += `<circle cx="120" cy="-150" r="9" fill="#fff8d0"/>`;
  return g + '</g>';
}
// Dada Abu riding: cycle + seated sprite with arms to the handlebar and pedalling legs. jacket: reflective jacket
function riderOn(cam, x, t, o = {}) {
  const p = proj(1, cam, x, G(x) + 40 + (o.dy || 0)), s = p.s, ped = o.ped ?? 1, roll = x / 60;
  const fn = o.jacket ? dadaJ : dadaAbu;
  let g = shadow(p.x - 10 * s, p.y + 4, 220 * s, .8, { dx: -40 * s, skew: 35 });
  g += cycle20(p.x, p.y, .8 * s, t, o.rot || 0, roll, o);
  if (!o.empty) g += `<g transform="rotate(${(o.rot || 0).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})">` + fn({ x: p.x - 18 * s + (o.rdx || 0) * s, y: p.y - 70 * s + (o.rdy || 0) * s, s: SKR * .92 * s, t, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: o.expr || 'neutral', amp: o.amp || 0,
    pose: q => { q.armL.sw = q.armR.sw = 1.15 + (o.wave ? .9 * Math.sin(t * 9) : 0); q.armL.el = q.armR.el = .35; q.legL.sw = 1.2 + .35 * Math.sin(roll * 1.4) * ped; q.legR.sw = 1.2 - .35 * Math.sin(roll * 1.4) * ped; q.legL.kn = 1.2 - .3 * Math.sin(roll * 1.4) * ped; q.legR.kn = 1.2 + .3 * Math.sin(roll * 1.4) * ped; if (o.pose) o.pose(q); } }) + '</g>';
  return g;
}
// the painted truck coming out of the fog from the right (faces left). k = how visible (0 = only the headlights)
function fogTruck(cam, x, t, k = 1, brake = 0) {
  const p = proj(1, cam, x, G(x) + 40), s = .62 * p.s;
  let g = `<g opacity="${(.25 + .75 * k).toFixed(2)}">` + truck(p.x, p.y + 6 * p.s, s, { flip: -1, roll: x / 70 }) + '</g>';
  g += `<g opacity="${(.7 * (1 - k)).toFixed(2)}"><ellipse cx="${p.x.toFixed(1)}" cy="${(p.y - 220 * s).toFixed(1)}" rx="${(700 * s).toFixed(1)}" ry="${(330 * s).toFixed(1)}" fill="url(#fogB)"/></g>`;
  // headlights + beams to the left
  const hx = p.x - 500 * s, hy = p.y - 120 * s, fl = .85 + .15 * Math.sin(t * 30);
  g += `<path transform="translate(${hx.toFixed(1)},${hy.toFixed(1)}) scale(${s.toFixed(3)})" d="M0,-30 L-1300,-330 L-1300,280 L0,30Z" fill="url(#beamL)" opacity="${(.9 * fl).toFixed(2)}" style="mix-blend-mode:screen"/>`;
  g += `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="${(420 * s + 120).toFixed(1)}" fill="url(#lampG)" opacity="${(.7 * fl).toFixed(2)}" style="mix-blend-mode:screen"/><circle cx="${(hx - 60 * s).toFixed(1)}" cy="${(hy + 10 * s).toFixed(1)}" r="${(220 * s + 60).toFixed(1)}" fill="url(#lampG)" opacity="${fl.toFixed(2)}" style="mix-blend-mode:screen"/><circle cx="${(hx + 26 * s).toFixed(1)}" cy="${(hy - 6 * s).toFixed(1)}" r="${(30 * s).toFixed(1)}" fill="#fffbe6"/>`;
  if (brake > 0) g += `<circle cx="${(p.x + 520 * s).toFixed(1)}" cy="${(p.y - 120 * s).toFixed(1)}" r="${(26 * s).toFixed(1)}" fill="#ff3020" opacity="${brake.toFixed(2)}"/>`;
  return g;
}
// SUUSUU LIGHT: gold lamp-glow around Susuman (screen x, y = his chest), r = radius, k = strength
function susuLight(x, y, r, k, t) {
  if (k <= 0) return '';
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * (1 + .03 * Math.sin(t * 11))).toFixed(1)}" fill="url(#susG)" opacity="${clamp(k).toFixed(2)}" style="mix-blend-mode:screen"/>`
    + shafts(x, y, -Math.PI / 2, 12, r * 1.4, .22 * clamp(k), t * 2, '#fff1a8', .5, .04);
}
// fog drawn over the action with a soft gold HOLE where Susuman's light clears it (mask is screen-space)
function fogFront(t, cam, op, hole = null, id = 'fh', extra = 0) {
  let m = '', g = fogBank(t, cam, 1, 9, 1150, 1850, .8 * op, 11, 40, 620, 150) + fogBank(t, cam, .72, 7, 1300, 2050, .75 * op, 17, 60, 760, 190) + fogVeil(.32 * op) + fogVeil(extra, FOGC) + (extra > 0 ? fogBank(t, cam, .9, 8, 600, 1500, extra, 23, 50, 700, 260) : '');
  if (!hole || hole.r <= 0) return g;
  m = `<mask id="${id}" maskUnits="userSpaceOnUse" x="-1500" y="-300" width="4100" height="2600"><rect x="-1500" y="-300" width="4100" height="2600" fill="#fff"/><circle cx="${hole.x.toFixed(1)}" cy="${hole.y.toFixed(1)}" r="${hole.r.toFixed(1)}" fill="url(#holeG)"/></mask>`;
  return m + `<g mask="url(#${id})">${g}</g>`;
}
// woolly topi (pulled over Qasim's head): x, y = his feet on screen, s = his scale, down 0..1 (1 = over his eyes)
function topi(x, y, s, down = 0, t = 0) {
  const hy = y - 478 * s, top = hy - 150 * s + 70 * s * down;
  return `<g transform="translate(${x.toFixed(1)},${top.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-120,40 Q-120,-110 0,-112 Q120,-110 120,40Z" fill="#e5463b" stroke="${C.ink}" stroke-width="6"/><path d="M-118,-6 Q0,-30 118,-6 M-110,-48 Q0,-72 110,-48" stroke="#ffd34a" stroke-width="14" fill="none"/><rect x="-128" y="24" width="256" height="44" rx="18" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="${(8 * Math.sin(t * 6)).toFixed(1)}" cy="-124" r="30" fill="#fff" stroke="${C.ink}" stroke-width="5"/></g>`;
}
const chappal = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><path d="M-60,0 Q-70,-30 -40,-34 L50,-30 Q74,-16 60,4 Q0,14 -60,0Z" fill="#ff5fa2" stroke="${C.ink}" stroke-width="5"/><path d="M-20,-30 Q0,-60 20,-30" stroke="#ffd34a" stroke-width="9" fill="none"/><circle cx="0" cy="-50" r="9" fill="#ffd34a" stroke="${C.ink}" stroke-width="3"/></g>`;
// a folded reflective jacket (prop in Officer Gill's arms)
const jacketProp = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})"><rect x="-70" y="-46" width="140" height="92" rx="10" fill="#ff8a1f" stroke="${C.ink}" stroke-width="5"/><path d="M-70,-10 h140 M-70,18 h140" stroke="#d7ff3a" stroke-width="12"/><path d="M-70,-10 h140 M-70,18 h140" stroke="#fff" stroke-width="3" opacity=".8"/></g>`;
// glint stars on reflective stripes
function glints(x, y, s, t, n = 4, seed = 1) {
  let g = ''; for (let i = 0; i < n; i++) { const k = .5 + .5 * Math.sin(t * 7 + i * 2.1 + seed), gx = x + (hs(i + seed) - .5) * 160 * s, gy = y + (hs(i * 3 + seed) - .5) * 200 * s, r = (14 + 14 * k) * s; g += `<path d="M${gx},${gy - r} L${gx + r * .25},${gy} L${gx},${gy + r} L${gx - r * .25},${gy}Z M${gx - r},${gy} L${gx},${gy - r * .25} L${gx + r},${gy} L${gx},${gy + r * .25}Z" fill="#fffbe0" opacity="${(.5 + .5 * k).toFixed(2)}"/>`; }
  return g;
}
// fogged spectacles puff near a face (screen)
const fogPuff = (x, y, s, k) => k > 0 ? `<g opacity="${clamp(k).toFixed(2)}"><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(70 * s).toFixed(1)}" ry="${(30 * s).toFixed(1)}" fill="#f4f7f9" opacity=".85"/></g>` : '';
// "tring tring" bell bubble
const tring = (x, y, s, k) => k > 0 && k < 1 ? `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * back(seg(k, 0, .3))).toFixed(3)})" opacity="${(1 - seg(k, .7, 1)).toFixed(2)}">${T(0, 0, 54, 'TRING TRING!', { fill: '#ffd34a', shadow: '#000', sw: 8 })}</g>` : '';

// ---------- the foggy dhalaan stack (returns { back, front } like dhalaan()) ----------
// o.dens: fog density 0..1 · o.lamps · o.inner (extra world svg in the street layer) · o.hole {x,y,r} screen-space clear spot
function dhund(t, cam, o = {}) {
  const dn = o.dens ?? 1;
  const inner = LAMPS.map(x => lampPost(x, o.lamps ?? 1, t)).join('') + busStop(BUSX) + (o.inner || '');
  const back = skyL(t, cam, {}) + layer(50, cam, `<rect x="-1500" y="-2600" width="4100" height="5200" fill="#dfe4e8" opacity="${(.55 + .3 * dn).toFixed(2)}"/><circle cx="${SUN[0]}" cy="${SUN[1] + 120}" r="80" fill="#fffdf2" opacity=".55"/>`, { f: '' })
    + cityL(t, cam, {}) + fogVeil(.75 * dn) + fogBank(t, cam, 6, 6, 700, 1050, .7 * dn, 2, 12, 900, 200)
    + midRoofsL(t, cam, {}) + fogVeil(.55 * dn) + fogBank(t, cam, 3, 7, 850, 1250, .7 * dn, 5, 18, 800, 180)
    + houseRowL(t, cam, o) + fogVeil(.5 * dn) + fogBank(t, cam, 1.3, 8, 900, 1500, .75 * dn, 7, 26, 700, 170)
    + streetL(t, cam, Object.assign({}, o, { inner, dogZ: false }));
  const front = fogFront(t, cam, dn * (o.frontK ?? 1), o.hole, o.holeId || 'fh', o.extra || 0) + galiFG(t, cam, { noBoug: 1 }) + mist(t, 26, .45);
  return { back, front };
}

// ---------- Ep 21 flash: the mall lift stuck between floors (screen-space set) ----------
function liftScene(t, jolt = 0) {
  const fl = Math.sin(t * 37) > .3 || t < .2 ? 1 : .35;   // flickering bulb
  let g = `<rect x="-1500" y="-300" width="4100" height="2600" fill="#2a2d33"/>`;
  // shaft walls + cables
  g += `<rect x="160" y="-300" width="760" height="2600" fill="#3b3f47"/><path d="M420,-300 V380 M660,-300 V380" stroke="#888" stroke-width="10"/><path d="M160,-300 V2300 M920,-300 V2300" stroke="#1a1c20" stroke-width="20"/>`;
  // floor slab "2" above, "3" below
  g += `<rect x="160" y="140" width="760" height="70" fill="#5a5e66"/>${T(870, 120, 60, '3', { fill: '#ffd34a', sw: 6 })}<rect x="160" y="1610" width="760" height="70" fill="#5a5e66"/>${T(870, 1590, 60, '2', { fill: '#ffd34a', sw: 6 })}`;
  // cabin
  const cy = 380 + 14 * Math.sin(t * 40) * jolt;
  g += `<g transform="translate(0,${cy.toFixed(1)})"><rect x="200" y="0" width="680" height="1180" rx="14" fill="url(#liftG)" stroke="${C.ink}" stroke-width="8"/><rect x="240" y="60" width="600" height="1060" fill="#f1e6cf" opacity="${(.55 + .45 * fl).toFixed(2)}"/>`;
  g += `<circle cx="540" cy="90" r="30" fill="#fffbe0" opacity="${fl}"/><circle cx="540" cy="90" r="160" fill="url(#lampG)" opacity="${(.6 * fl).toFixed(2)}"/>`;
  g += `<rect x="760" y="420" width="60" height="180" rx="8" fill="#666" stroke="${C.ink}" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<circle cx="790" cy="${450 + k * 40}" r="12" fill="${k === 3 ? '#ffd34a' : '#ddd'}"/>`).join('')}</g>`;
  return { g, cy };
}
