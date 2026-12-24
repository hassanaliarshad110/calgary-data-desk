// ======================= EPISODE 24 — "Angeethi Ka Dhuan": winter-night aangan + Dada Abu's kamra (interior) + props =======================
Object.assign(SPK, { MAMA: '#1f7a78', BABA: '#3d5a80', SAKINA: '#17917f', 'DADA ABU': '#8a6d2f', 'OFFICER GILL': '#1f2d4a', LATIFA: '#e76f51' });
const nightDefs = `<defs><linearGradient id="nSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d24"/><stop offset=".55" stop-color="#16244e"/><stop offset="1" stop-color="#34497e"/></linearGradient>
<radialGradient id="moonG"><stop offset="0" stop-color="#fffbe6" stop-opacity=".9"/><stop offset=".3" stop-color="#dfe8ff" stop-opacity=".35"/><stop offset="1" stop-color="#9fb4ff" stop-opacity="0"/></radialGradient>
<radialGradient id="emberG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff7a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a10" stop-opacity="0"/></radialGradient>
<radialGradient id="lantG"><stop offset="0" stop-color="#fff1c0" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc25a" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>
<filter id="smk" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter><linearGradient id="smokeTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d7180" stop-opacity=".95"/><stop offset=".7" stop-color="#868a98" stop-opacity=".7"/><stop offset="1" stop-color="#9a9eaa" stop-opacity="0"/></linearGradient></defs>`;
const NT = '#1d2a58';                                    // night tint colour (multiply)
const nightTint = (op, y0 = -300) => `<rect x="-1500" y="${y0}" width="4100" height="${2900 - y0}" fill="${NT}" opacity="${op}" style="mix-blend-mode:multiply"/>`;
const glowAt = (x, y, r, op, g = 'lantG') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#${g})" opacity="${clamp(op).toFixed(2)}" style="mix-blend-mode:screen"/>`;

// ---------------- props ----------------
function laaltain(x, y, s, t, lit = 1) {   // hurricane lantern, (x, y) = handle top
  const fl = .85 + .15 * Math.sin(t * 23) * Math.sin(t * 7);
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">${lit ? glowAt(0, 120, 260, .75 * fl) : ''}<path d="M-30,20 Q0,-30 30,20" stroke="#555" stroke-width="7" fill="none"/>`
    + `<rect x="-38" y="20" width="76" height="22" rx="6" fill="#c0392b" stroke="${C.ink}" stroke-width="5"/><path d="M-34,42 Q-50,110 -34,170 H34 Q50,110 34,42Z" fill="#fff6d0" opacity=".85" stroke="${C.ink}" stroke-width="5"/>`
    + (lit ? `<path d="M0,${150 - 40 * fl} q-14,26 0,${40 * fl} q14,-26 0,${-40 * fl}Z" fill="#ffb02e"/>` : '') + `<rect x="-44" y="168" width="88" height="34" rx="8" fill="#c0392b" stroke="${C.ink}" stroke-width="5"/></g>`;
}
// coal angeethi (bucket stove): (x, y) = bottom centre; o.flare 0..1 = the coals flare up; o.out 0..1 = smothered with sand
function angeethi(x, y, s, t, o = {}) {
  const fl = o.flare || 0, out = o.out || 0, f = .8 + .2 * Math.sin(t * 17) * Math.sin(t * 5.3);
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">`;
  g += `<ellipse cx="0" cy="4" rx="120" ry="22" fill="#1a0f0a" opacity=".35"/>`;
  g += `<path d="M-90,-170 L-74,0 H74 L90,-170Z" fill="#4a4a52" stroke="${C.ink}" stroke-width="6"/><path d="M-90,-170 L-74,0 H-40 L-52,-170Z" fill="#5d5d66"/><rect x="-100" y="-186" width="200" height="22" rx="8" fill="#3a3a40" stroke="${C.ink}" stroke-width="5"/>`;
  g += `<path d="M-26,-70 h52 v50 h-52Z" fill="${out > .5 ? '#2a2420' : '#ff7a2a'}" stroke="${C.ink}" stroke-width="5"/>`;
  g += `<path d="M-90,-150 C-150,-160 -150,-100 -90,-100" stroke="#3a3a40" stroke-width="10" fill="none"/>`;
  // coals
  for (let i = 0; i < 9; i++) { const cx = -70 + i * 17.5, cy = -196 - 10 * Math.sin(i * 1.9) - (i % 2) * 10; const hot = (1 - out) * (.6 + .4 * Math.sin(t * 9 + i * 2)); g += `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="15" fill="${out > .5 ? '#c9b48a' : (hot > .7 ? '#ffb02e' : '#e0461e')}" stroke="${C.ink}" stroke-width="3"/>`; }
  if (out < 1) {
    g += glowAt(0, -200, 240 + 160 * fl, (.55 + .35 * fl) * f * (1 - out), 'emberG');
    const fh = (30 + 150 * fl) * (1 - out);
    for (let k = -1; k <= 1; k++) g += `<path d="M${k * 40 - 22},-200 Q${k * 40 - 30 + 10 * Math.sin(t * 13 + k)},${-200 - fh * .6} ${k * 40 + 6 * Math.sin(t * 19 + k)},${-200 - fh * (k ? .8 : 1.1)} Q${k * 40 + 30},${-200 - fh * .5} ${k * 40 + 22},-200Z" fill="${k ? '#ff7a2a' : '#ffc23a'}" stroke="${C.ink}" stroke-width="3" opacity="${(.9 * (1 - out)).toFixed(2)}"/>`;
  }
  if (out > 0) g += `<ellipse cx="0" cy="-205" rx="${100 * clamp(out * 1.4)}" ry="${30 * clamp(out * 1.4)}" fill="#d9c49a" stroke="${C.ink}" stroke-width="3"/>`;
  return g + '</g>';
}
// a little cartoon flame (x, y = base), k = size 0..1
function flame24(x, y, s, t, k) {
  if (k <= 0) return '';
  const h = 120 * k, w = 60 * k;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">` + glowAt(0, -h * .4, 140 * k + 40, .8, 'emberG');
  for (let i = 0; i < 3; i++) { const dx = (i - 1) * w * .55, hh = h * (i === 1 ? 1 : .7) * (.85 + .15 * Math.sin(t * 21 + i * 2)); g += `<path d="M${dx - w * .5},0 Q${dx - w * .6},${-hh * .5} ${dx + 8 * Math.sin(t * 17 + i)},${-hh} Q${dx + w * .6},${-hh * .5} ${dx + w * .5},0Z" fill="${i === 1 ? '#ffc23a' : '#ff6a2a'}" stroke="${C.ink}" stroke-width="3.5"/>`; }
  return g + `<path d="M${-w * .2},0 Q0,${-h * .45} ${w * .2},0Z" fill="#fff3b0"/></g>`;
}
// sparks flying from (x, y) along an arc to (x1, y1); u = 0..1 progress
function sparks24(x, y, x1, y1, u, t, n = 9) {
  if (u <= 0 || u >= 1.2) return '';
  let g = '';
  for (let i = 0; i < n; i++) { const p = clamp(u - i * .05), q = clamp(p + .1); if (p <= 0) continue;
    const px = lerp(x, x1, p) + 40 * Math.sin(i * 2.3) * p, py = lerp(y, y1, p) - 260 * Math.sin(p * Math.PI) - 30 * hs(i), qx = lerp(x, x1, q), qy = lerp(y, y1, q) - 260 * Math.sin(q * Math.PI);
    g += `<path d="M${px.toFixed(1)},${py.toFixed(1)} L${(px + (px - qx) * .8).toFixed(1)},${(py + (py - qy) * .8).toFixed(1)}" stroke="#ffcf3a" stroke-width="7" stroke-linecap="round" opacity="${(1 - p * .4).toFixed(2)}"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="#fff6c0"/>`; }
  return g;
}
// thick smoke puffs drifting in a band (screen-space, used inside world layers too)
function smokeBand(t, x0, x1, y0, y1, n, op, seed = 1, rr = 120, drift = 30) {
  if (op <= 0) return '';
  let g = '<g filter="url(#smk)">';
  for (let i = 0; i < n; i++) { const h1 = hs(i * 5 + seed), h2 = hs(i * 9 + seed + 3), x = x0 + (x1 - x0) * ((h1 + t * drift / (x1 - x0)) % 1), y = y0 + (y1 - y0) * h2 + 14 * Math.sin(t * .8 + i), r = rr * (.6 + .7 * hs(i * 13 + seed));
    g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#8e929f" opacity="${(op * .55).toFixed(2)}"/><circle cx="${(x - r * .3).toFixed(0)}" cy="${(y - r * .3).toFixed(0)}" r="${(r * .55).toFixed(0)}" fill="#b9bcc6" opacity="${(op * .45).toFixed(2)}"/>`; }
  return g + '</g>';
}
// SUUSUU TORNADO: a spinning funnel of smoke around (cx, cy) (screen), k = strength; out = smoke stream to (tx, ty)
function tornado24(cx, cy, s, t, k, tx, ty, out = 0) {
  if (k <= 0) return '';
  let g = '';
  for (let i = 0; i < 34; i++) { const h = i / 34, a = t * 11 + i * 1.7, rr = (60 + 300 * h) * s * k, y = cy + (300 - 760 * h) * s, x = cx + Math.cos(a) * rr, z = Math.sin(a);
    g += `<ellipse cx="${x.toFixed(0)}" cy="${(y + z * 30 * s).toFixed(0)}" rx="${((50 + 60 * h) * s).toFixed(0)}" ry="${((34 + 40 * h) * s).toFixed(0)}" fill="${z > 0 ? '#c5c8d2' : '#8a8e9b'}" opacity="${(.75 * k).toFixed(2)}"/>`; }
  for (let i = 0; i < 5; i++) { const a = t * 11 + i * 1.26; g += `<path d="M${cx + Math.cos(a) * 80 * s},${cy + 200 * s} Q${cx + Math.cos(a + 1) * 330 * s},${cy - 160 * s} ${cx + Math.cos(a + 2) * 360 * s},${cy - 460 * s}" stroke="#fff" stroke-width="${8 * s}" fill="none" opacity="${(.5 * k).toFixed(2)}" stroke-linecap="round"/>`; }
  if (out > 0) for (let i = 0; i < 16; i++) { const u = (t * 1.3 + i / 16) % 1, x = lerp(cx, tx, u) + 40 * Math.sin(t * 5 + i), y = lerp(cy - 420 * s, ty, u) - 120 * Math.sin(u * Math.PI) * s, r = (90 - 40 * u) * s;
    g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="#a9acb8" opacity="${(.7 * out * (1 - u * .5)).toFixed(2)}"/>`; }
  return g;
}
function balti24(x, y, s, rot = 0, sand = 1) {   // metal bucket of sand, (x, y) = bottom centre
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-62,-120 L-48,0 H48 L62,-120Z" fill="#b7bcc4" stroke="${C.ink}" stroke-width="6"/><path d="M-62,-120 L-48,0 H-26 L-38,-120Z" fill="#d6dade"/>${sand ? `<ellipse cx="0" cy="-120" rx="60" ry="14" fill="#d9b779" stroke="${C.ink}" stroke-width="4"/>` : `<ellipse cx="0" cy="-120" rx="60" ry="14" fill="#555" stroke="${C.ink}" stroke-width="4"/>`}<path d="M-60,-118 Q0,-200 60,-118" stroke="#555" stroke-width="6" fill="none"/>${T(0, -42, 38, 'RET', { fill: '#e0222c', sw: 0, ls: 1 })}</g>`;
}
function sandPour(x0, y0, x1, y1, k, t) {   // stream of sand from the tipped bucket lip to the target
  if (k <= 0) return '';
  let g = `<path d="M${x0},${y0} Q${(x0 + x1) / 2 + 30},${y0} ${x1},${y1}" stroke="#d9b779" stroke-width="${(26 * k).toFixed(0)}" fill="none" stroke-linecap="round" opacity=".95"/>`;
  for (let i = 0; i < 12; i++) { const u = (t * 2 + i / 12) % 1; g += `<circle cx="${(lerp(x0, x1, u) + 18 * Math.sin(i * 3)).toFixed(0)}" cy="${(lerp(y0, y1, u * u) + 10 * Math.sin(i)).toFixed(0)}" r="5" fill="#b8955a"/>`; }
  return g;
}
function kambal(x, y, s, t, o = {}) {   // warm checked blanket: folded stack (o.fold = 1) or draped over shoulders (o.fold = 0), (x, y) = centre
  const col = o.col || '#2f6fb3', col2 = o.col2 || '#ffd34a';
  if (o.fold) return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">${[0, 1, 2].map(i => `<rect x="-110" y="${-40 - i * 44}" width="220" height="48" rx="16" fill="${['#c0392b', col, '#2e8b57'][i]}" stroke="${C.ink}" stroke-width="5"/><path d="M-110,${-16 - i * 44} h220" stroke="${col2}" stroke-width="5" stroke-dasharray="18 12"/>`).join('')}</g>`;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-170,-210 C-120,-300 120,-300 170,-210 L200,60 C80,90 -80,90 -200,60Z" fill="${col}" stroke="${C.ink}" stroke-width="6"/>${[-120, -40, 40, 120].map(px => `<path d="M${px},-260 L${px * 1.2},70" stroke="${col2}" stroke-width="6" opacity=".7"/>`).join('')}${[-150, -50, 50].map(py => `<path d="M-200,${py + 100} H200" stroke="${col2}" stroke-width="6" opacity=".6"/>`).join('')}<path d="M-200,60 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0 q20,24 40,0" stroke="#fff" stroke-width="5" fill="none"/></g>`;
}
function cape24(x, y, s, rot, t) {   // Susuman's red cape blowing free (cliffhanger), (x, y) = collar centre
  const w = Math.sin(t * 9);
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-70,0 Q0,-24 70,0 L${150 + 20 * w},${260 + 30 * w} Q${60},${300 - 20 * w} 0,${280 + 20 * w} Q-60,${300 + 20 * w} ${-150 - 20 * w},${260 - 30 * w}Z" fill="url(#cape)" stroke="${C.ink}" stroke-width="6"/>${emblem(0, 120, 1.1)}<rect x="-74" y="-10" width="148" height="20" rx="10" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/></g>`;
}

// ---------------- the winter-night aangan (Ep 9/10/13/14 aangan, now at night) ----------------
function nightSky(t, cam) {
  let st = ''; for (let i = 0; i < 70; i++) { const x = -1500 + hs(i + 11) * 4100, y = -2400 + hs(i + 23) * 2800, tw = .4 + .6 * Math.abs(Math.sin(t * (1 + hs(i)) + i)); st += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + 4 * hs(i + 5)).toFixed(1)}" fill="#fff" opacity="${tw.toFixed(2)}"/>`; }
  let g = layer(50, cam, `<rect x="-1500" y="-2600" width="4100" height="5200" fill="url(#nSky)"/>` + st + `<circle cx="820" cy="-180" r="320" fill="url(#moonG)"/><circle cx="820" cy="-180" r="70" fill="#fdf8e4"/><circle cx="796" cy="-196" r="14" fill="#e6dfc6"/><circle cx="846" cy="-160" r="10" fill="#e6dfc6"/>`, { f: '' });
  let c = ''; for (let i = 0; i < 6; i++) { const cx = ((i * 700 + t * 7) % 4200) - 1500, cy = -1200 + i * 300 % 1500; c += `<g fill="#2b3a66" opacity=".7"><ellipse cx="${cx}" cy="${cy}" rx="170" ry="40"/><ellipse cx="${cx + 80}" cy="${cy - 24}" rx="90" ry="44"/></g>`; }
  return g + layer(12, cam, c, { f: 'dof4' });
}
function nightCity(t, cam) {
  let g = '';
  for (let i = 0; i < 70; i++) { const x = -2600 + i * 120, h = 110 + hs(i) * 210 + (i % 9 === 4 ? 230 : 0), w = 96 + hs(i + 5) * 50;
    g += `<rect x="${x}" y="${1010 - h}" width="${w}" height="${h + 500}" fill="${['#1c2546', '#222c52', '#19213f'][i % 3]}"/>`;
    for (let k = 0; k < 4; k++) if (hs(i * 4 + k) > .55) g += `<rect x="${x + 16 + (k % 2) * 40}" y="${1010 - h + 30 + Math.floor(k / 2) * 60}" width="22" height="28" fill="#ffd98a" opacity="${(.6 + .3 * Math.sin(t * .5 + i + k)).toFixed(2)}"/>`; }
  return layer(6, cam, g + `<rect x="-2600" y="860" width="8400" height="300" fill="#34497e" opacity=".35"/>`);
}
function nightRoofs(t, cam) {
  let g = '';
  for (let i = 0; i < 26; i++) { const x = -3000 + i * 330, w = 290 + hs(i + 20) * 40, top = 720 + hs(i + 30) * 110;
    g += `<rect x="${x}" y="${top}" width="${w}" height="${1400 - top}" fill="${['#2a3358', '#303a62', '#262e50'][i % 3]}" stroke="#0d1226" stroke-width="5"/><rect x="${x - 8}" y="${top - 30}" width="${w + 16}" height="34" fill="#3a4470" stroke="#0d1226" stroke-width="4"/>`;
    for (let f = 0; f < 2; f++) for (const wx of [x + 40, x + w - 120]) { const lit = hs(i * 7 + f * 3 + wx) > .4; g += `<rect x="${wx}" y="${top + 60 + f * 170}" width="80" height="100" fill="${lit ? '#ffcf6a' : '#1a2140'}" stroke="#0d1226" stroke-width="4"/>` + (lit ? `<circle cx="${wx + 40}" cy="${top + 110 + f * 170}" r="110" fill="url(#lantG)" opacity=".35" style="mix-blend-mode:screen"/>` : ''); }
    if (i % 2 === 0) g += `<rect x="${x + w - 110}" y="${top - 120}" width="80" height="90" rx="12" fill="#12162a" stroke="#0d1226" stroke-width="4"/>`;
    if (i % 4 === 1) g += `<path d="M${x + 60},${top - 30} v-140 M${x + 30},${top - 150} h60" stroke="#12162a" stroke-width="5"/>`;
  }
  return layer(3, cam, g);
}
const ROSH = { x: 1295, y: 655 };   // little roshandan (vent) above the blue kamra door (wall layer)
function aangan24(t, cam, o = {}) {
  const O = Object.assign({ eve: 1, noMano: 1 }, o);
  let back = nightSky(t, cam) + nightCity(t, cam) + nightRoofs(t, cam);
  let wall = aanganWall(t, O) + kamraWindow(t, { open: o.win || 0, inner: o.winInner || '' })
    + `<rect x="${ROSH.x - 60}" y="${ROSH.y - 22}" width="120" height="44" fill="#3b2a22" stroke="${C.ink}" stroke-width="5"/>${[0, 1, 2, 3].map(k => `<path d="M${ROSH.x - 50 + k * 33},${ROSH.y - 20} v40" stroke="#8a6a4a" stroke-width="6"/>`).join('')}`;
  if (o.doorOpen) { const k = clamp(o.doorOpen); wall += `<rect x="1180" y="700" width="230" height="380" fill="#3a2c26"/>${glowAt(1295, 900, 220, .5 * k, 'emberG')}<g transform="translate(1180,700) scale(${Math.max(.06, 1 - k)},1)"><rect width="230" height="380" fill="#2f6fd1" stroke="${C.ink}" stroke-width="6"/></g>`; }
  if (o.doorShake) { const dx = 6 * Math.sin(t * 60) * o.doorShake; wall += `<g transform="translate(${dx},0)"><rect x="1180" y="700" width="230" height="380" fill="#2f6fd1" stroke="${C.ink}" stroke-width="6"/><rect x="1204" y="726" width="80" height="330" fill="none" stroke="#1f4f9a" stroke-width="6"/><rect x="1306" y="726" width="80" height="330" fill="none" stroke="#1f4f9a" stroke-width="6"/></g>`; }
  wall += nightTint(.6, 480);
  back += layer(1.3, cam, wall) + layer(1, cam, aanganFloor(t, O) + nightTint(.6, 1060));
  // night lights: the bulb over the WC, the warm window, the moonlight
  { const b = proj(1.3, cam, WC.x + WC.w / 2, WC.top - 30); back += glowAt(b.x, b.y, 420 * b.s, .55); }
  { const w = proj(1.3, cam, KWIN.x + KWIN.w / 2, KWIN.y + KWIN.h / 2); back += glowAt(w.x, w.y, 260 * w.s, .45); }
  if (o.smoke) { const d = proj(1.3, cam, 1295, 1076), r = proj(1.3, cam, ROSH.x, ROSH.y); back += glowAt(d.x, d.y, 200 * d.s, .55 * o.smoke, 'emberG') + layer(1.3, cam, smokePuffs(1295, 1076, t, 7, 1.0, .9 * o.smoke, 1) + smokePuffs(1240, 1076, t + .5, 5, .8, .8 * o.smoke, -1) + smokePuffs(ROSH.x, ROSH.y, t + .3, 5, .7, .75 * o.smoke, 1), { f: '' }); }
  const front = layer(.6, cam, `<path d="M-500,160 Q540,300 1600,140" stroke="#222" stroke-width="6" fill="none"/>` + [['#5a2a40', -260, 220, 240], ['#5a5030', 90, 230, 170], ['#23406a', 380, 250, 200], ['#4a4a5a', 700, 240, 150]].map(([c, x, y, h], k) => `<g transform="rotate(${3 * Math.sin(t * 1.5 + k)} ${x + 60} ${y})"><path d="M${x},${y} h130 l10,${h} q-75,20 -150,0Z" fill="${c}" stroke="#0d1226" stroke-width="5"/></g>`).join(''))
    + motes(t, 14, 0, 300, 1080, 1000, .25, 7);
  return { back, front };
}

// ---------------- Dada Abu's KAMRA (interior, night): back wall d = 1.3 (window left, door + kundi right), floor d = 1 (charpai, angeethi), foreground d = .62 ----------------
const KM = { winX: -40, winY: 560, winW: 300, winH: 300, doorX: 1430, doorW: 240, doorTop: 640, base: 1080, CX: 560, CY: 1112, AX: 1010, AY: 1236 };
function kamraWall(t, o = {}) {
  const { winX, winY, winW, winH, doorX, doorW, doorTop, base } = KM;
  let g = `<rect x="-1300" y="-900" width="3600" height="1120" fill="#5a3d24"/>${[...Array(9)].map((_, i) => `<path d="M-1300,${-860 + i * 120} H2300" stroke="#3e2915" stroke-width="10"/>`).join('')}<rect x="-1300" y="200" width="3600" height="900" fill="#c9a27c" stroke="${C.ink}" stroke-width="6"/><rect x="-1300" y="200" width="3600" height="60" fill="#8a6a4a"/>`;
  for (let i = 0; i < 30; i++) g += `<ellipse cx="${-1200 + hs(i + 40) * 3300}" cy="${300 + hs(i + 43) * 700}" rx="${20 + hs(i + 47) * 40}" ry="${8 + hs(i + 49) * 10}" fill="#a67f5c" opacity=".3"/>`;
  for (let i = 0; i < 7; i++) g += `<rect x="${-1300 + i * 520}" y="200" width="40" height="60" fill="#5a3d24"/>`;   // ceiling beams
  // window (shutters open by o.win); outside = the back gali at night, o.winInner drawn inside
  const op = clamp(o.win || 0), sx = Math.max(.06, 1 - op);
  g += `<rect x="${winX - 18}" y="${winY - 18}" width="${winW + 36}" height="${winH + 36}" fill="#6b4a2c" stroke="${C.ink}" stroke-width="5"/><rect x="${winX}" y="${winY}" width="${winW}" height="${winH}" fill="#16244e"/>`;
  g += `<clipPath id="kmw"><rect x="${winX}" y="${winY}" width="${winW}" height="${winH}"/></clipPath><g clip-path="url(#kmw)"><circle cx="${winX + 220}" cy="${winY + 70}" r="30" fill="#fdf8e4"/><rect x="${winX - 20}" y="${winY + 190}" width="${winW + 40}" height="200" fill="#232c52"/><rect x="${winX + 40}" y="${winY + 220}" width="40" height="50" fill="#ffcf6a"/>${o.winInner || ''}</g>`;
  g += `<path d="M${winX + winW / 2},${winY} v${winH}" stroke="#4a3220" stroke-width="${op > .5 ? 0 : 8}"/>`;
  const sh = (hx, dir) => `<g transform="translate(${hx},${winY}) scale(${(dir * sx).toFixed(3)},1)"><rect x="0" y="0" width="${winW / 2}" height="${winH}" fill="#3a8a5a" stroke="${C.ink}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<path d="M10,${24 + k * 31} h${winW / 2 - 20}" stroke="#256b42" stroke-width="7"/>`).join('')}</g>`;
  g += sh(winX, 1) + sh(winX + winW, -1);
  if (op === 0) g += `<rect x="${winX + winW / 2 - 18}" y="${winY + winH / 2 - 8}" width="36" height="16" rx="4" fill="#c9a24a" stroke="${C.ink}" stroke-width="3"/>`;
  // wall things: clock, Dada Abu's photo with Dadi, a shelf with his topi + chashma case, a peg with his shawl, the almirah
  g += `<g transform="translate(860,470)"><circle r="54" fill="#fff8e8" stroke="#6b4a2c" stroke-width="10"/><path d="M0,0 v-34 M0,0 l${24 * Math.cos(t * .4)},${24 * Math.sin(t * .4)}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><circle r="6" fill="${C.ink}"/></g>`;
  g += `<g transform="translate(560,500)"><rect x="-90" y="-70" width="180" height="140" fill="#f2e2c0" stroke="#6b4a2c" stroke-width="12"/><circle cx="-34" cy="-10" r="26" fill="#c98b5c"/><path d="M-60,50 q26,-40 52,0" fill="#8a6d2f"/><circle cx="34" cy="-10" r="24" fill="#c98b5c"/><path d="M10,50 q24,-44 48,0" fill="#6b4f8f"/><path d="M12,-28 q22,-22 44,0" fill="#6b4f8f"/></g>`;
  g += `<rect x="1080" y="600" width="260" height="18" fill="#6b4a2c" stroke="${C.ink}" stroke-width="4"/><path d="M1110,600 q30,-50 60,0Z" fill="#f4f1ea" stroke="${C.ink}" stroke-width="4"/><rect x="1220" y="574" width="70" height="26" rx="10" fill="#3a2a20" stroke="${C.ink}" stroke-width="3"/>`;
  g += `<path d="M330,700 l0,20" stroke="#555" stroke-width="6"/><path d="M300,720 q30,-20 60,0 l20,200 q-50,24 -100,0Z" fill="#7a5a8a" stroke="${C.ink}" stroke-width="5"/>`;
  g += `<rect x="1780" y="560" width="300" height="520" fill="#7a4e2c" stroke="${C.ink}" stroke-width="6"/><path d="M1930,560 v520" stroke="${C.ink}" stroke-width="5"/><circle cx="1915" cy="820" r="8" fill="#c9a24a"/><circle cx="1945" cy="820" r="8" fill="#c9a24a"/>`;
  // the door + its kundi (bolt) on the inside; o.door opens it (aangan beyond), o.bolt slides the kundi open, o.doorShake = Baba pushing
  const dop = clamp(o.door || 0), dsx = Math.max(.05, 1 - dop), dx = o.doorShake ? 5 * Math.sin(t * 60) * o.doorShake : 0;
  g += `<rect x="${doorX - 14}" y="${doorTop - 14}" width="${doorW + 28}" height="${base - doorTop + 14}" fill="#6b4a2c" stroke="${C.ink}" stroke-width="5"/><rect x="${doorX}" y="${doorTop}" width="${doorW}" height="${base - doorTop}" fill="#1c2546"/>`;
  if (dop > 0) g += `<circle cx="${doorX + doorW / 2}" cy="${doorTop + 120}" r="120" fill="url(#lantG)" opacity="${(.6 * dop).toFixed(2)}" style="mix-blend-mode:screen"/>` + (o.doorInner || '');
  g += `<g transform="translate(${doorX + dx},${doorTop}) scale(${dsx},1)"><rect width="${doorW}" height="${base - doorTop}" fill="#2f6fd1" stroke="${C.ink}" stroke-width="6"/><rect x="22" y="26" width="${doorW / 2 - 34}" height="${base - doorTop - 56}" fill="none" stroke="#1f4f9a" stroke-width="6"/><rect x="${doorW / 2 + 12}" y="26" width="${doorW / 2 - 34}" height="${base - doorTop - 56}" fill="none" stroke="#1f4f9a" stroke-width="6"/></g>`;
  if (dop < .3) { const b = clamp(o.bolt || 0), ky = doorTop + 210; g += `<rect x="${doorX - 46 + dx}" y="${ky - 14}" width="40" height="28" fill="#8a8f99" stroke="${C.ink}" stroke-width="4"/><rect x="${doorX - 40 + 70 * b + dx}" y="${ky - 8}" width="90" height="16" rx="6" fill="#c9cdd4" stroke="${C.ink}" stroke-width="4"/><circle cx="${doorX + 20 + 70 * b + dx}" cy="${ky - 16}" r="9" fill="#c9cdd4" stroke="${C.ink}" stroke-width="3"/>`; }
  g += `<rect x="-1300" y="1080" width="3600" height="500" fill="#8a6a50"/>`;
  return g;
}
function kamraFloor(t, o = {}) {
  let g = `<rect x="-1400" y="1080" width="4000" height="1500" fill="#9c7454"/>`;
  for (let i = 0; i < 10; i++) { const y = 1080 + 22 * (Math.pow(1.4, i) - 1); g += `<path d="M-1400,${y.toFixed(1)} H2600" stroke="#7d5a40" stroke-width="${2 + i * .6}"/>`; }
  // a durrie (striped rug) under the charpai
  g += `<path d="M150,1150 L1000,1150 L1080,1330 L70,1330Z" fill="#b8434a" stroke="${C.ink}" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<path d="M${140 - k * 18},${1180 + k * 40} L${1010 + k * 18},${1180 + k * 40}" stroke="#f2c14e" stroke-width="8"/>`).join('')}`;
  // charpai
  const cx = KM.CX - 220;
  g += `<path d="M${cx - 40},1236 L${cx + 470},1236 L${cx + 380},1290 L${cx - 130},1290Z" fill="#1a0f0a" opacity=".25"/>${[cx, cx + 430].map(x => `<rect x="${x}" y="1110" width="26" height="130" fill="#8a5a32" stroke="${C.ink}" stroke-width="5"/>`).join('')}<rect x="${cx - 10}" y="1100" width="470" height="40" rx="8" fill="#b07a46" stroke="${C.ink}" stroke-width="6"/>${[...Array(15)].map((_, k) => `<path d="M${cx + 10 + k * 30},1104 l20,32" stroke="#f0e2c0" stroke-width="5"/>`).join('')}`;
  return g;
}
function kamraFG(t, cam, o = {}) {   // foreground d = .62: the old sandook bottom-right, a stool with Dada Abu's chashma + glass of water bottom-left
  const g = `<g transform="translate(1520,1880)"><rect x="-260" y="-260" width="520" height="300" rx="16" fill="#6b3f22" stroke="${C.ink}" stroke-width="7"/><rect x="-260" y="-260" width="520" height="60" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/>${[-180, 0, 180].map(x => `<rect x="${x - 16}" y="-260" width="32" height="300" fill="#c9a24a" stroke="${C.ink}" stroke-width="4"/>`).join('')}</g>`
    + `<g transform="translate(-120,1900)"><rect x="-150" y="-150" width="300" height="40" rx="10" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/><rect x="-130" y="-110" width="30" height="160" fill="#6b4a2c"/><rect x="100" y="-110" width="30" height="160" fill="#6b4a2c"/><rect x="-60" y="-260" width="70" height="110" rx="8" fill="#dff3ff" opacity=".8" stroke="${C.ink}" stroke-width="4"/></g>`;
  return layer(.62, cam, g);
}
// smoke inside the room: sm = density 0..1 (a heavy grey layer from the ceiling down + drifting puffs at two depths)
function kamraSmoke(t, cam, sm, where = 'back') {
  if (sm <= 0) return '';
  if (where === 'back') return layer(1.3, cam, `<rect x="-1300" y="200" width="3600" height="${(300 + 700 * sm).toFixed(0)}" fill="url(#smokeTop)" opacity="${clamp(sm * 1.1).toFixed(2)}"/>` + smokeBand(t, -800, 2300, 260, 300 + 500 * sm, 26, sm, 3, 150, 40), { f: '' });
  if (where === 'mid') return layer(1.05, cam, smokeBand(t, -700, 2200, 380, 380 + 600 * sm, 18, .8 * sm, 7, 130, -30), { f: '' });
  return layer(.75, cam, smokeBand(t, -600, 2100, 300, 300 + 700 * sm, 10, .55 * sm, 13, 170, 50));
}
function kamra24(t, cam, o = {}) {
  const sm = o.smoke ?? 1;
  let back = layer(1.3, cam, kamraWall(t, o) + nightTint(.42, 150)) + kamraSmoke(t, cam, sm, 'back') + layer(1, cam, kamraFloor(t, o) + nightTint(.42, 1060));
  // lights: the angeethi's red glow + Dada Abu's lantern on the shelf (dim through the smoke)
  { const a = proj(1, cam, KM.AX, KM.AY - 200); back += glowAt(a.x, a.y, 700 * a.s, .55 + .1 * Math.sin(t * 9), 'emberG'); }
  { const l = proj(1.3, cam, 1330, 560); back += layer(1.3, cam, laaltain(1330, 470, .6, t, 1), { f: '' }) + glowAt(l.x, l.y, 380 * l.s, .35 * (1 - .5 * sm)); }
  return { back, mid: kamraSmoke(t, cam, sm, 'mid'), front: kamraSmoke(t, cam, sm, 'front') + kamraFG(t, cam, o) + motes(t, 10, 0, 400, 1080, 1000, .2, 9) };
}
