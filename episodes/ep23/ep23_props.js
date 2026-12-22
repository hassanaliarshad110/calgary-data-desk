// =================== EPISODE 23 "Baba Ka Tiffin": a sunny winter morning in the dhalaan gali next to AMMAR'S BUILDING SITE (the half-built brick
// house with bamboo scaffold from the Ep 22 flash). New: the motor GHIRNI (pulley) on its bamboo arm with a jammed winch, a front scaffold section
// (two bamboos + a plank loaded with bricks) in the action plane, brick pile + cement bags, the bus stop and the city bus on the main road,
// Baba's tiffin (tiers can come apart) and the dal box, dal on Officer Gill's cap, the night-time angeethi smoke for the Ep 24 flash. ===================
const PUX = 1960, HP = 1090;            // pulley wheel: lane x, height above the feet line
const WX = 1600;                       // the winch (motor) on the ground
const PL = { x0: 2040, x1: 2300, H: 610 };   // the front scaffold plank (action plane)
const GX = 2470, BABX = 2600, STOP = 3150;    // Officer Gill, Baba, bus stop (lane x)
const YW = (x, H) => G(x) + 40 - H;          // world y of height H above the feet line at lane x
// ---------- the set (calm, sunny; dust only as light motes) ----------
function siteSet(t, cam, o = {}) {
  const O = { dogZ: false, farKites: '', midKites: o.kites ?? '' };
  let back = skyL(t, cam, O) + cityL(t, cam, O) + veil(.3) + midRoofsL(t, cam, O) + veil(.12) + houseRowL(t, cam, { rowInner: siteRow(t) + siteRowExtra(t) }) + streetL(t, cam, O);
  back += layer(1.02, cam, busStop(STOP) + (o.bus ? '' : ''));
  if (o.bus) back += layer(1.04, cam, o.bus);
  back += layer(1, cam, brickPile(1420) + cementBags(1520) + saavdhan(1260));
  const front = galiFG(t, cam, { noBoug: 1 }) + motes(t, 10, 0, 300, 1080, 1100, .3, 5);
  return { back, front };
}
function siteRowExtra(t) {   // a green safety net on the top floor + a hanging bulb, in the house-row layer (d = 1.3)
  const x0 = 1500, w = 900, y = HB(1900) + 60;
  let g = `<rect x="${x0 + 40}" y="${y - 1240}" width="${w - 80}" height="300" fill="#2f9e5a" opacity=".45" stroke="${C.ink}" stroke-width="4"/>`;
  for (let k = 0; k < 12; k++) g += `<path d="M${x0 + 40 + k * 70},${y - 1240} v300" stroke="#1f6e3e" stroke-width="3" opacity=".6"/>`;
  return g;
}
function brickPile(x) {
  const y = G(x) + 10; let g = `<ellipse cx="${x}" cy="${y + 26}" rx="170" ry="24" fill="#000" opacity=".15"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5 - r; c++) g += `<rect x="${x - 150 + c * 62 + r * 31}" y="${y - r * 34}" width="60" height="32" rx="3" fill="${(r + c) % 2 ? '#c8693f' : '#b85a33'}" stroke="${C.ink}" stroke-width="4"/>`;
  return g;
}
function cementBags(x) {
  const y = G(x) + 20; let g = '';
  for (let k = 0; k < 3; k++) g += `<rect x="${x - 60 + k * 18}" y="${y - 60 - k * 38}" width="140" height="56" rx="20" fill="#d9d2c4" stroke="${C.ink}" stroke-width="5"/><path d="M${x - 30 + k * 18},${y - 34 - k * 38} h80" stroke="#8d8778" stroke-width="5"/>`;
  return g;
}
function saavdhan(x) {   // a yellow-black "SAAVDHAAN" board on two legs
  const y = G(x) + 30;
  return `<path d="M${x - 70},${y} l20,-190 M${x + 70},${y} l-20,-190" stroke="#6b4a2a" stroke-width="12"/><rect x="${x - 120}" y="${y - 300}" width="240" height="120" rx="10" fill="#ffd34a" stroke="${C.ink}" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${x - 120 + k * 46},${y - 300} l-26,0 l60,120 l26,0z" fill="#222" opacity=".85"/>`).join('').slice(0, 0)}<rect x="${x - 120}" y="${y - 300}" width="240" height="26" fill="#222"/>${T(x, y - 214, 40, 'SAAVDHAAN!', { fill: C.red, sw: 0 })}`;
}
// ---------- the winch (motor + drum + red switch) ----------
function winch(t, o = {}) {
  const y = G(WX) + 30, spin = o.spin ?? 1, sw = o.sw || 0, spark = o.spark ?? 0;
  let g = `<ellipse cx="${WX}" cy="${y + 4}" rx="150" ry="22" fill="#000" opacity=".18"/><rect x="${WX - 130}" y="${y - 30}" width="260" height="30" fill="#6b4a2a" stroke="${C.ink}" stroke-width="5"/>`;
  g += `<rect x="${WX - 120}" y="${y - 140}" width="130" height="110" rx="14" fill="#3f8f6a" stroke="${C.ink}" stroke-width="6"/>${[0, 1, 2, 3].map(k => `<path d="M${WX - 108 + k * 30},${y - 125} v80" stroke="#2c6a4c" stroke-width="7"/>`).join('')}`;
  const ang = t * 900 * spin;
  g += `<g transform="translate(${WX + 62},${y - 82}) rotate(${ang.toFixed(0)})"><circle r="56" fill="#9aa3ad" stroke="${C.ink}" stroke-width="6"/><circle r="40" fill="#e9cf98" stroke="${C.ink}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M0,0 L${(40 * Math.cos(k)).toFixed(0)},${(40 * Math.sin(k)).toFixed(0)}" stroke="#c9a25a" stroke-width="5"/>`).join('')}<circle r="10" fill="${C.ink}"/></g>`;
  // the red switch box on a post
  g += `<rect x="${WX - 200}" y="${y - 260}" width="14" height="230" fill="#555"/><rect x="${WX - 236}" y="${y - 300}" width="86" height="100" rx="10" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><g transform="translate(${WX - 193},${y - 250}) rotate(${lerp(-35, 35, sw).toFixed(0)})"><rect x="-7" y="-46" width="14" height="46" rx="6" fill="#222"/><circle cy="-46" r="11" fill="${sw > .5 ? '#3fbf5a' : '#ffd34a'}" stroke="${C.ink}" stroke-width="3"/></g>`;
  if (spark > 0) g += zSparks(WX - 120, y - 140, 1.2, t, spark, 3, 6);
  return g;
}
const drumPt = () => ({ x: WX + 62, y: G(WX) + 30 - 82 });
const wheelPt = () => ({ x: PUX, y: YW(PUX, HP) });
// the pulley arm + wheel + the rope to the winch (world coords, action plane)
function pulleyRig(t, o = {}) {
  const w = wheelPt(), d = drumPt(), spin = o.spin ?? 1, a0 = { x: PUX - 380, y: YW(PUX - 380, HP + 40) };
  let g = `<path d="M${a0.x},${a0.y} L${w.x + 70},${w.y - 46}" stroke="${C.ink}" stroke-width="36" stroke-linecap="round"/><path d="M${a0.x},${a0.y} L${w.x + 70},${w.y - 46}" stroke="#c9a25a" stroke-width="24" stroke-linecap="round"/>`;
  g += `<path d="M${a0.x + 40},${a0.y - 10} L${a0.x + 30},${a0.y + 700}" stroke="${C.ink}" stroke-width="30"/><path d="M${a0.x + 40},${a0.y - 10} L${a0.x + 30},${a0.y + 700}" stroke="#c9a25a" stroke-width="18"/>`;
  g += `<path d="M${w.x - 44},${w.y} L${d.x - 40},${d.y}" stroke="#e9cf98" stroke-width="10" stroke-dasharray="${spin ? '26 8' : '0'}" stroke-dashoffset="${(-t * 400 * spin).toFixed(0)}"/>`;
  g += `<g transform="translate(${w.x},${w.y}) rotate(${(t * 520 * spin).toFixed(0)})"><circle r="50" fill="#777f88" stroke="${C.ink}" stroke-width="7"/><path d="M-42,0 H42 M0,-42 V42" stroke="${C.ink}" stroke-width="7"/><circle r="12" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/></g>`;
  if (o.spark) g += zSparks(w.x + 20, w.y + 10, 1.3, t, o.spark, 11, 7);
  return g;
}
// a hanging rope from the wheel to the hook at (x, y) + the hook
function hookRope(x, y, slipK = 0) {
  const w = wheelPt();
  return `<path d="M${w.x + 46},${w.y + 6} L${x},${y - 40}" stroke="#e9cf98" stroke-width="10"/><path d="M${x},${y - 46} v26 q0,34 -26,34 q-26,0 -26,-24" stroke="#555" stroke-width="10" fill="none" stroke-linecap="round" transform="rotate(${(40 * slipK).toFixed(0)} ${x} ${y - 30})"/>`;
}
// ---------- Baba's tiffin (o.tiers = how many boxes are still on, from the top; o.open = lid flapping) and the loose dal box ----------
function tiffin23(x, y, s, rot = 0, t = 0, o = {}) {
  const n = o.tiers ?? 3, open = o.open || 0;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-66,10 V-40 Q0,-96 66,-40 V10" stroke="#777f88" stroke-width="10" fill="none"/>`;
  for (let k = 0; k < n; k++) g += `<rect x="-74" y="${6 + k * 62}" width="148" height="58" rx="12" fill="${['#dfe6ea', '#c9d3d9', '#dfe6ea'][k]}" stroke="${C.ink}" stroke-width="6"/><path d="M-60,${22 + k * 62} h70" stroke="#fff" stroke-width="7" opacity=".8"/>`;
  g += `<path d="M-80,8 v${n * 62 - 10} M80,8 v${n * 62 - 10}" stroke="#8d99a2" stroke-width="8"/>`;
  g += `<g transform="rotate(${(-34 * open + 8 * open * Math.sin(t * 22)).toFixed(1)} -70 4)"><path d="M-78,8 Q0,-30 78,8Z" fill="#b8c4cc" stroke="${C.ink}" stroke-width="6"/></g>`;
  if (n >= 2) g += T(0, 50, 40, 'BABA', { fill: '#2050c0', sw: 0 });
  if (o.drip) for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; g += `<path transform="translate(${60 + 30 * u},${10 + 360 * u * u})" d="M0,-20 q13,20 0,32 q-13,-12 0,-32Z" fill="#f0b429" stroke="#a86b00" stroke-width="4" opacity="${(1 - u * .6).toFixed(2)}"/>`; }
  return g + '</g>';
}
function dalBox(x, y, s, rot = 0, spill = 0) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-74" y="-29" width="148" height="58" rx="12" fill="#dfe6ea" stroke="${C.ink}" stroke-width="6"/><ellipse cy="-29" rx="70" ry="12" fill="#f0b429" stroke="#a86b00" stroke-width="4"/><path d="M-60,-12 h70" stroke="#fff" stroke-width="7" opacity=".8"/>${spill ? `<path d="M50,-30 q30,10 24,40 q-10,-8 -20,-20z" fill="#f0b429" stroke="#a86b00" stroke-width="3"/>` : ''}</g>`;
}
function dalCap(x, y, s, k = 1, t = 0) {   // yellow dal splat on Gill's cap with two slow drips
  if (k <= 0) return '';
  const d1 = (t * .7) % 1, d2 = (t * .7 + .5) % 1;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * k).toFixed(3)})"><path d="M-60,0 q10,-30 60,-30 q50,0 60,30 q-8,50 -22,12 q-10,60 -30,6 q-14,40 -30,-4 q-20,40 -38,-44z" fill="#f0b429" stroke="#a86b00" stroke-width="5"/><path transform="translate(-30,${(30 + 90 * d1).toFixed(0)})" d="M0,-12 q9,12 0,20 q-9,-8 0,-20z" fill="#f0b429" opacity="${(1 - d1).toFixed(2)}"/><path transform="translate(34,${(20 + 90 * d2).toFixed(0)})" d="M0,-12 q9,12 0,20 q-9,-8 0,-20z" fill="#f0b429" opacity="${(1 - d2).toFixed(2)}"/></g>`;
}
// ---------- the front scaffold section: two bamboos, the plank (tilts about its left end) and its bricks ----------
const brick23 = (x, y, s, rot = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-38" y="-19" width="76" height="38" rx="4" fill="#c8693f" stroke="${C.ink}" stroke-width="5"/><path d="M-26,-6 h30" stroke="#e8946a" stroke-width="5"/></g>`;
function scaffoldFront(t, tilt = 0) {
  const y0 = YW(PL.x0, 0), yp = YW(PL.x0, PL.H);
  let g = bamboo(PL.x0, y0 + 10, yp - 560, 22) + bamboo(PL.x1, YW(PL.x1, 0) + 10, yp - 560, 22);
  g += `<path d="M${PL.x0 - 20},${yp - 300} L${PL.x1 + 20},${yp - 300}" stroke="#c9a25a" stroke-width="16" stroke-linecap="round"/>`;
  const yp1 = yp; g += `<g transform="rotate(${(-tilt * 24).toFixed(1)} ${PL.x1} ${yp1})"><rect x="${PL.x0 - 30}" y="${yp - 12}" width="${PL.x1 - PL.x0 + 80}" height="34" rx="6" fill="#e0b46a" stroke="${C.ink}" stroke-width="6"/><path d="M${PL.x0 - 20},${yp + 3} h${PL.x1 - PL.x0 + 60}" stroke="#7a5233" stroke-width="4"/></g>`;
  g += `<path d="M${PL.x0 - 34},${yp + 6} l20,-12 M${PL.x1 + 20},${yp + 6} l20,-12" stroke="#222" stroke-width="8"/>`;   // rope lashings
  return g;
}
// bricks on the plank: world positions; fall k (0..1) carries them down to the ground with a tumble
const BRK = [[2075, 0], [2135, 0], [2195, 0], [2105, 1], [2165, 1], [2135, 2]];
function bricksAt(t, fallK = 0, wob = 0) {
  let g = '';
  BRK.forEach(([bx, row], i) => {
    const y0 = YW(PL.x0, PL.H) - 28 - row * 40, k = clamp(fallK * (1.15 + .1 * i) - .05 * i), gx = bx - (60 + 50 * hs(i + 3)) * k, gy = lerp(y0, YW(gx, 0) - 20 + 14 * (i % 3), k * k);
    g += brick23(gx + wob * 4 * Math.sin(t * 30 + i), gy, 1, k * (180 + 120 * hs(i)) + wob * 5 * Math.sin(t * 27 + i));
  });
  return g;
}
// the city bus at the bus stop (world coords; drawn behind the feet line)
function cityBus(t, x, k = 1) { return bus(x, G(x) - 70, 1.25, '#f2b631', { roll: x / 60, board: 'OFFICE BUS', seed: 3, flip: -1 }); }
// ---------- Ep 24 flash: winter night, smoke pouring out under Dada Abu's door ----------
function smokePuffs(x, y, t, n, s = 1, op = .8, dir = -1) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const u = (t * .45 + i / n) % 1, px = x + dir * (40 + 520 * u) * s + 40 * Math.sin(t * 2 + i), py = y - 380 * u * u * s - 20 * i % 60, r = (50 + 170 * u) * s;
    g += `<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${r.toFixed(0)}" fill="#9a9eaa" opacity="${(op * (1 - u) * .85).toFixed(2)}"/><circle cx="${(px - r * .3).toFixed(0)}" cy="${(py - r * .3).toFixed(0)}" r="${(r * .6).toFixed(0)}" fill="#c4c7d0" opacity="${(op * (1 - u) * .7).toFixed(2)}"/>`;
  }
  return g;
}
// ---------- inset that cuts to the site (Basim under the plank, the tiffin swinging) ----------
function siteInset(t, k, cx, cy, r, label, id, o = {}) {
  if (k <= 0) return '';
  const ic = camF(o.wx ?? 1990, o.z ?? .4, cy + (o.dy ?? 200), cx), S = siteSet(t, ic);
  const T0 = tiffinAt(ABS), tp = proj(1, ic, T0.x, T0.y);
  let sub = S.back + layer(1, ic, pulleyRig(t, { spin: 1, spark: .6 }) + hookRope(T0.hx, T0.hy) + scaffoldFront(t, 0) + bricksAt(t, 0, o.wob ?? .6));
  if (o.basim !== false) sub += onLane(1, ic, 2040, basim, { s: SKR, t, move: 'celebrate', mt: t, yaw: .2, expr: 'happy' }, { w: 80 });
  sub += tiffin23(tp.x, tp.y, .9 * tp.s, T0.rot, t, { open: T0.open, drip: 1 });
  return inset(cx, cy, r * back(k), sub, id) + T(cx, cy + r + 52, 42, label, { fill: '#fff', shadow: C.red, op: clamp(k * 1.5) });
}
// ---------- the tiffin through the episode: hook point (hx, hy) and the tiffin's own centre (x, y) in world coords ----------
// cold 0..why end: the stuck motor winds it up (rope shortens), it swings; rescue: latch opens, dal box drops, the hook slips, the tiffin hits the
// plank, bounces out and is caught by Officer Gill, who hands it to Baba (then it rides in Baba's hand).
function hookPend(abs, L, amp, ph = 2.6) {
  const a = amp * Math.sin(abs * ph) * Math.PI / 180, w = wheelPt();
  return { hx: w.x + 46 + L * Math.sin(a), hy: w.y + L * Math.cos(a), rot: -amp * Math.sin(abs * ph) * .9 };
}
