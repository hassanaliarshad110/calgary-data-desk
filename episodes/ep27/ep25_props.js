// ======================= EPISODE 25 — "Mama Ke Haath Mein Cape" (props) =======================
// Basim on his cycle (brakes gone), Sakina's pink dupatta as a stand-in cape, the soapy balti, the wet cape, the gali wire the dupatta snags on,
// Ammar's sand pile + toolbox, the brake-wire close-up, the rasoi with the whistling pressure cooker (Ep 26 flash).
Object.assign(SPK, { MAMA: '#1f7a78', BABA: '#3d5a80', BASIM: '#e07a2c', SAKINA: '#17917f', AMMAR: '#d08a00', 'OFFICER GILL': '#1f2d4a' });
const dupDefs = `<defs><pattern id="dupP" patternUnits="userSpaceOnUse" width="46" height="46"><rect width="46" height="46" fill="#ff4f9a"/><circle cx="12" cy="12" r="5" fill="#ffd34a"/><circle cx="35" cy="35" r="5" fill="#ffd34a"/><path d="M0,46 L46,0" stroke="#e2337f" stroke-width="5" opacity=".5"/></pattern>
<linearGradient id="steamG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="soapG"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e8f6ff"/><stop offset="1" stop-color="#bfe3f7"/></radialGradient></defs>`;
// Susuman with Sakina's pink dupatta knotted on as his cape (no emblem, a big knot at the collar)
function susuD(o) {
  const g = susu(Object.assign({}, o, { cape: o.cape ?? 1 })).replace('fill="url(#cape)"', 'fill="url(#dupP)"');
  const s = o.s || 1, x = o.x, y = o.y, f = o.flip || 1;
  // knot at the neck (drawn in his local frame: collar at ~ y - 330 s)
  return g + `<g transform="translate(${x.toFixed(1)},${(y - 340 * s).toFixed(1)}) rotate(${(o.rot || 0).toFixed(1)}) scale(${(s * f).toFixed(3)},${s.toFixed(3)})"><circle cx="0" cy="0" r="26" fill="#ff4f9a" stroke="${C.ink}" stroke-width="5"/><path d="M10,10 q30,30 10,70 M-10,10 q-26,34 -6,66" stroke="#ff4f9a" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M10,10 q30,30 10,70 M-10,10 q-26,34 -6,66" stroke="${C.ink}" stroke-width="3" fill="none" opacity=".5"/></g>`;
}
const susuFlyD = (x, y, sc, t, o = {}) => susuD(Object.assign({ x, y, s: sc, t, power: .9, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, legL: -22, legR: 12, mouth: 'grin', blink: blink(t, 3) }, o));
// the pink dupatta as a loose prop (folded over an arm / held out), (x, y) = top centre
function dupProp(x, y, s, t, o = {}) {
  const w = Math.sin(t * 6), L = o.len ?? 1;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(o.rot || 0).toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-40,0 Q0,-14 40,0 L${60 + 14 * w},${300 * L} Q0,${320 * L + 10 * w} ${-60 - 14 * w},${300 * L}Z" fill="url(#dupP)" stroke="${C.ink}" stroke-width="5"/>${[-40, -20, 0, 20, 40].map(dx => `<path d="M${dx * 1.4},${300 * L + 6} l${dx * .1},24" stroke="#ffd34a" stroke-width="5"/>`).join('')}</g>`;
}
// Basim riding (cycle without the doodh can). o: rot, ped, drag (feet down, scraping), expr, amp, dy, wave
function riderB(cam, x, t, o = {}) {
  const p = proj(1, cam, x, G(x) + 40 + (o.dy || 0)), s = p.s * (o.k || 1), ped = o.ped ?? 1, roll = (o.roll ?? x) / 60, a = (o.rot || 0) + (o.slope === false ? 0 : slopeAng(x));
  let g = shadow(p.x - 10 * s, p.y + 4, 220 * s, .8, { dx: -40 * s, skew: 35 });
  g += cycle20(p.x, p.y, .8 * s, t, a, roll, { can: 0 });
  if (!o.empty) g += `<g transform="rotate(${a.toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})">` + basim({ x: p.x - 14 * s, y: p.y - 66 * s, s: SKR * .92 * s, t, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: o.expr || 'scared', amp: o.amp || 0,
    pose: q => { q.armL.sw = q.armR.sw = 1.15 + (o.wave ? .9 * Math.sin(t * 9) : 0); q.armL.el = q.armR.el = .35; q.head.roll = o.drag ? -.15 : 0;
      if (o.drag) { q.legL.sw = .15 + .1 * Math.sin(t * 20); q.legR.sw = -.1; q.legL.kn = .2; q.legR.kn = .3; }
      else { q.legL.sw = 1.2 + .35 * Math.sin(roll * 1.4) * ped; q.legR.sw = 1.2 - .35 * Math.sin(roll * 1.4) * ped; q.legL.kn = 1.2 - .3 * Math.sin(roll * 1.4) * ped; q.legR.kn = 1.2 + .3 * Math.sin(roll * 1.4) * ped; } } }) + '</g>';
  if (o.drag) g += dust(p.x - 30 * s, p.y, .5 + .5 * Math.sin(t * 9), 5, 70 * s) + (Math.sin(t * 23) > 0 ? `<path d="M${p.x - 20 * s},${p.y - 4} l${-60 * s},${-20 * s} M${p.x - 10 * s},${p.y} l${-70 * s},${4 * s}" stroke="#ffd34a" stroke-width="${5 * s}"/>` : '');
  return g;
}
// steel balti full of soap foam (Mama's washing), (x, y) = base centre; dunk = cape going in 0..1
function soapBalti(x, y, s, t, o = {}) {
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})"><ellipse cx="0" cy="6" rx="90" ry="16" fill="#000" opacity=".2"/><path d="M-70,-120 Q0,-210 70,-120" stroke="#777f88" stroke-width="8" fill="none"/><path d="M-78,-120 H78 L60,0 H-60Z" fill="#b8c4cc" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-72,-80 H72" stroke="#98a4ac" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) { const bx = -66 + i * 16.5, by = -128 - 12 * Math.abs(Math.sin(i * 1.7 + t * 2)); g += `<circle cx="${bx}" cy="${by}" r="${16 + 6 * Math.sin(i * 2.3)}" fill="url(#soapG)" stroke="#9cc8e0" stroke-width="2"/>`; }
  if (o.cape > 0) g += `<path d="M-30,-130 Q-10,-${150 + 60 * (1 - o.cape)} 30,-130" fill="#c4161f" stroke="${C.ink}" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) { const u = (t * .6 + i * .27) % 1; g += `<circle cx="${-40 + i * 26 + 10 * Math.sin(u * 7)}" cy="${-150 - 160 * u}" r="${8 + 6 * u}" fill="none" stroke="#bfe3f7" stroke-width="3" opacity="${(1 - u).toFixed(2)}"/>`; }
  return g + '</g>';
}
// the wet red cape dripping (held up by a corner), (x, y) = top corner
function wetCape(x, y, s, t, rot = 0) {
  let g = cape24(x, y, s, rot, t * .2);
  for (let i = 0; i < 4; i++) { const u = (t * 1.6 + i * .25) % 1; g += `<path d="M${x + (-80 + i * 50) * s},${y + (290 + 160 * u) * s} q${-6 * s},${12 * s} 0,${18 * s} q${6 * s},${-6 * s} 0,${-18 * s}Z" fill="#7fc6ee" opacity="${(1 - u).toFixed(2)}"/>`; }
  return g + soapFoamDots(x, y + 140 * s, s, t);
}
const soapFoamDots = (x, y, s, t) => [0, 1, 2, 3, 4].map(i => `<circle cx="${(x + (-60 + i * 30) * s).toFixed(1)}" cy="${(y + 20 * Math.sin(i * 2 + t) * s).toFixed(1)}" r="${(10 * s).toFixed(1)}" fill="#fff" opacity=".85"/>`).join('');
// Ammar's sand pile + spade on the kerb (world, action plane), x = centre
function retPile(x, t) {
  const y = G(x) + 30;
  return `<g transform="translate(${x},${y}) rotate(${slopeAng(x).toFixed(1)})"><ellipse cx="0" cy="8" rx="260" ry="30" fill="#000" opacity=".18"/><path d="M-250,0 Q-140,-170 0,-190 Q150,-170 250,0Z" fill="#e3c27e" stroke="${C.ink}" stroke-width="6"/><path d="M-160,-60 q60,-30 120,-10 M20,-120 q60,-20 120,20" stroke="#c9a35e" stroke-width="6" fill="none"/>${[...Array(14)].map((_, k) => `<circle cx="${-200 + k * 30}" cy="${-20 - 60 * Math.sin(k / 13 * Math.PI) * hs(k + 3)}" r="4" fill="#b88d48"/>`).join('')}<g transform="translate(120,-150) rotate(25)"><rect x="-6" y="-170" width="12" height="190" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/><path d="M-36,20 h72 l-10,80 q-26,20 -52,0z" fill="#9aa3ab" stroke="${C.ink}" stroke-width="5"/></g></g>`;
}
// Ammar's toolbox + spanner (screen space)
function toolbox(x, y, s, open = 0) {
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-90" y="-80" width="180" height="80" rx="8" fill="#e5463b" stroke="${C.ink}" stroke-width="6"/><path d="M-40,-80 v-24 h80 v24" stroke="${C.ink}" stroke-width="8" fill="none"/>${open ? `<path d="M-86,-80 L-110,-130 H110 L86,-80" fill="#c83a30" stroke="${C.ink}" stroke-width="5"/><path d="M-50,-96 l30,-50 M10,-100 l40,-40" stroke="#aab" stroke-width="10" stroke-linecap="round"/>` : ''}<rect x="-90" y="-50" width="180" height="10" fill="#ffd34a"/></g>`;
}
const spanner = (x, y, s, rot) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-8" y="-10" width="16" height="130" rx="6" fill="#b9c2ca" stroke="${C.ink}" stroke-width="4"/><path d="M-26,-10 a26,26 0 1 1 52,0 l-14,0 l0,-18 l-24,0 l0,18z" fill="#b9c2ca" stroke="${C.ink}" stroke-width="4"/></g>`;
// close-up of the brake: the snapped wire (inset content, screen space centred on cx, cy)
function brakeCloseup(cx, cy, r, t, fixed = 0) {
  let g = `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#cfe7f3"/><circle cx="${cx - 40}" cy="${cy + 80}" r="${r * .9}" fill="none" stroke="${C.ink}" stroke-width="18"/><circle cx="${cx - 40}" cy="${cy + 80}" r="${r * .82}" fill="none" stroke="#444" stroke-width="6"/>`;
  g += `<path d="M${cx - 160},${cy - 110} L${cx + 150},${cy - 70}" stroke="#1d1d22" stroke-width="22" stroke-linecap="round"/><path d="M${cx + 40},${cy - 84} q20,-70 80,-100" stroke="#1d1d22" stroke-width="14" fill="none"/>`;
  g += `<rect x="${cx - 60}" y="${cy - 60}" width="70" height="40" rx="8" fill="#8a8f96" stroke="${C.ink}" stroke-width="5"/><rect x="${cx - 70}" y="${cy - 26}" width="30" height="60" rx="6" fill="#333"/><rect x="${cx + 10}" y="${cy - 26}" width="30" height="60" rx="6" fill="#333"/>`;
  if (fixed > 0) g += `<path d="M${cx - 25},${cy - 70} Q${cx + 40},${cy - 170} ${cx + 120},${cy - 184}" stroke="#d7dde2" stroke-width="6" fill="none" opacity="${fixed}"/>`;
  else g += `<path d="M${cx - 25},${cy - 70} q10,-40 40,-60" stroke="#d7dde2" stroke-width="6" fill="none"/><path d="M${cx + 120},${cy - 184} q-30,10 -40,${40 + 8 * Math.sin(t * 6)}" stroke="#d7dde2" stroke-width="6" fill="none"/><path d="M${cx + 10},${cy - 130} l12,-6 M${cx + 78},${cy - 144} l-10,8" stroke="#ff3b30" stroke-width="6"/>`;
  return g;
}
// a gali wire across the lane in the action layer (world): from (x0, y0) to (x1, y1) with a sag; returns the path + a point helper
const W25 = { x0: 1700, x1: 2700, y0: G(1700) + 40 - 600, y1: G(2700) + 40 - 600, sag: 90 };
const wirePt = (u, pull = 0, px = 0, py = 0) => { const x = lerp(W25.x0, W25.x1, u), y = lerp(W25.y0, W25.y1, u) + W25.sag * 4 * u * (1 - u); return [x + px * pull, y + py * pull]; };
function gali25wire(t, hook = null) {
  if (!hook) { const pts = [...Array(21)].map((_, i) => wirePt(i / 20).map(v => v.toFixed(1)).join(',')).join(' '); return `<polyline points="${pts}" fill="none" stroke="#141418" stroke-width="11"/>`; }
  // pulled into a V at u = hook.u towards (hook.x, hook.y)
  const a = wirePt(0), b = wirePt(1);
  return `<polyline points="${a[0]},${a[1]} ${hook.x.toFixed(1)},${hook.y.toFixed(1)} ${b[0]},${b[1]}" fill="none" stroke="#141418" stroke-width="11"/>`;
}
// the pressure cooker (x, y = base centre), whistle 0..1 lifts the seeti, bulge 0..1
function cooker(x, y, s, t, o = {}) {
  const wh = o.whistle || 0, bg = o.bulge || 0, jig = wh > 0 ? 6 * Math.sin(t * 60) : 0;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">`;
  g += `<path d="M-150,-10 Q-160,-220 -140,-230 H140 Q160,-220 150,-10 Q0,20 -150,-10Z" fill="#c9d1d8" stroke="${C.ink}" stroke-width="8"/><path d="M-130,-200 h260" stroke="#e8eef2" stroke-width="10" opacity=".7"/>`;
  g += `<path d="M150,-170 h170 q20,0 20,20 v14 q0,20 -20,20 h-170" fill="#2b2b30" stroke="${C.ink}" stroke-width="6"/>`;
  g += `<g transform="translate(${jig},0)"><path d="M-160,-230 Q0,${-290 - 40 * bg} 160,-230 Z" fill="#b5bec6" stroke="${C.ink}" stroke-width="8"/><path d="M-170,-236 h120" stroke="#2b2b30" stroke-width="16" stroke-linecap="round"/>`;
  g += `<g transform="translate(0,${-270 - 30 * bg - 26 * wh})"><rect x="-14" y="-40" width="28" height="44" rx="6" fill="#2b2b30" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="-48" r="14" fill="#2b2b30"/></g></g>`;
  return g + '</g>';
}
function steamJet(x, y, s, t, k, ang = -Math.PI / 2) {
  if (k <= 0) return '';
  let g = '';
  for (let i = 0; i < 9; i++) { const u = (t * 2.2 + i / 9) % 1, d = 40 + 420 * u, w = 30 + 120 * u; const px = x + Math.cos(ang) * d * s + 30 * Math.sin(i * 3 + t * 5) * u * s, py = y + Math.sin(ang) * d * s; g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(w * s).toFixed(1)}" fill="#fff" opacity="${(.75 * (1 - u) * k).toFixed(2)}"/>`; }
  return g;
}
function stove(x, y, s, t, k = 1) {
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})"><rect x="-300" y="-40" width="600" height="60" rx="10" fill="#333a40" stroke="${C.ink}" stroke-width="6"/><rect x="-280" y="20" width="560" height="20" fill="#22272b"/>`;
  for (const bx of [-150, 150]) { g += `<ellipse cx="${bx}" cy="-44" rx="90" ry="16" fill="#1d1d22"/>`; if (bx === -150 && k > 0) for (let i = 0; i < 10; i++) { const fx = bx - 80 + i * 18, h = (30 + 20 * Math.sin(t * 20 + i * 2)) * k; g += `<path d="M${fx - 8},-46 Q${fx},${-46 - h} ${fx + 8},-46Z" fill="${i % 2 ? '#3ea0ff' : '#7fd0ff'}" opacity=".9"/>`; } }
  return g + '</g>';
}
function rasoi(t, cam) {   // screen-space kitchen (the cooker scene), slight push
  const z = cam.z || 1, ox = cam.x || 0;
  let g = `<rect x="-1500" y="-300" width="4100" height="2600" fill="#f4e3c2"/>`;
  g += `<g transform="translate(${540 - 540 * z - ox},${960 - 960 * z}) scale(${z})">`;
  g += `</g><g transform="translate(${540 - 540 * z - ox * .5},${960 - 960 * z}) scale(${z})">`;   // back wall moves at half speed (parallax)
  for (let r = 0; r < 9; r++) for (let c = -6; c < 14; c++) g += `<rect x="${c * 120 + (r % 2) * 60}" y="${520 + r * 90}" width="116" height="86" fill="${(r + c) % 3 ? '#e9f2f0' : '#cfe6e1'}" stroke="#b9d2cc" stroke-width="3"/>`;
  g += `<rect x="-900" y="0" width="3000" height="520" fill="#f6d9a6"/><rect x="-900" y="500" width="3000" height="24" fill="#c98e62"/>`;
  g += `<rect x="-100" y="140" width="1280" height="40" fill="#8a5a32" stroke="${C.ink}" stroke-width="5"/>` + ['#e5463b', '#ffd34a', '#3c9a4a', '#e07a2c', '#8a5a32'].map((c, i) => `<rect x="${40 + i * 220}" y="40" width="110" height="100" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="5"/><rect x="${48 + i * 220}" y="80" width="94" height="56" rx="8" fill="${c}"/><rect x="${40 + i * 220}" y="30" width="110" height="20" rx="6" fill="#555"/>`).join('');
  g += `</g><g transform="translate(${540 - 540 * z - ox},${960 - 960 * z}) scale(${z})">`;
  g += `<rect x="-900" y="1180" width="3000" height="80" fill="#b07a46" stroke="${C.ink}" stroke-width="6"/><rect x="-900" y="1260" width="3000" height="900" fill="#8a5a32"/>`;
  g += `</g>`;
  return g;
}
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 25 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += soapBalti(220, 520, 1.1, .3) + soapBalti(520, 520, 1.1, .3, { cape: .5 }) + wetCape(820, 260, .7, .4) + lab(220, 600, 'balti') + lab(820, 600, 'wet cape');
  g += dupProp(200, 700, 1, .2) + lab(200, 1060, 'dupatta') + toolbox(500, 900, 1, 1) + spanner(700, 820, 1, 30) + lab(560, 1000, 'toolbox');
  g += cooker(300, 1600, 1, .3, { whistle: 1, bulge: .6 }) + steamJet(300, 1300, 1, .3, 1) + lab(300, 1680, 'cooker') + susuD({ x: 780, y: 1650, s: .8, t: .3, power: .9, crown: 1, shades: 1, armL: 150, armR: 40, mouth: 'grin' }) + lab(780, 1700, 'dupatta cape');
  return g;
}
