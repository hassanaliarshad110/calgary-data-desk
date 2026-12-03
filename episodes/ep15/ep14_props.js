// ======================= EPISODE 14 — "Mama Ko Shaq!": props + the evening aangan with the neem, the madhumakhi chhatta and the kamra window =======================
Object.assign(SPK, { MAMA: '#1f7a78', BABA: '#3d5a80', BASIM: '#e07a2c', SAKINA: '#17917f', 'DADA ABU': '#8a6d2f', DHARMENDER: '#d98200', 'OFFICER GILL': '#1f2d4a' });
const camA = (d, X, Y, z = 1, sx = 540, sy = 960) => ({ x: (X - sx) * d, y: (Y - sy) * d, z, px: sx, py: sy });
function camKW(t, K) { let c = K[0][1]; for (let i = 1; i < K.length; i++) { const [t0, c1, dur = .8] = K[i]; c = lerpCam(c, c1, ease(seg(t, t0, t0 + dur))); } return c; }
const hookFrame0 = (l1, l2, t, out = 2.4) => { const hk = t < out + .2 ? (t < .12 ? .85 + t : back(seg(t, -.1, .2))) * (1 - seg(t, out - .1, out + .2)) : 0; return hk > 0 ? `<g transform="translate(540,${WIDE ? 370 : 270}) scale(${(hk * (WIDE ? 1.4 : 1)).toFixed(3)}) rotate(-3)">${T(0, 0, 130, l1, { shadow: '#000', sw: 13 })}${T(0, 140, 150, l2, { fill: C.gold, shadow: C.red, sw: 14 })}</g>` : ''; };

// ---- world layout (floor d = 1, wall d = 1.3, neem branch + hive d = 1.18) ----
const CPX = 1280, CPY = 1112;              // Dada Abu's seat on the charpai
const HIVE = { x: 1360, y: 560, d: 1.18 }; // the madhumakhi chhatta hanging from the neem branch (thread top)
const DHX = 990, DHY = 1250;               // Dharmender with the bamboo
const KWIN = { x: 190, y: 660, w: 200, h: 210 };   // the kamra window left of the WC (wall layer; replaces the old static window)
const BDOOR = 1295;                         // blue kamra door centre (wall layer)
const TREE = { x: 2350, y: -40, d: 2.4 };  // the big old peepal far beyond the houses (the bees' new home)
const SHAQ = { a: 0 };

// ---- props ----
function chhatta(x, y, s, rot = 0, o = {}) {   // honeycomb hive, hanging point at (x, y)
  const k = o.broken || 0, th = o.thread ?? 60;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})">`;
  if (th > 0) g += `<path d="M0,0 v${th}" stroke="#5a3d24" stroke-width="5"/>`;
  g += `<g transform="translate(0,${th})"><path d="M0,0 C70,0 110,60 104,130 C98,210 50,250 0,256 C-50,250 -98,210 -104,130 C-110,60 -70,0 0,0Z" fill="#d99a2b" stroke="${C.ink}" stroke-width="6"/>`;
  for (let r = 0; r < 6; r++) g += `<path d="M${-96 + r * 4},${50 + r * 36} Q0,${70 + r * 36} ${96 - r * 4},${50 + r * 36}" stroke="#a8691a" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < 9; i++) { const hx = -50 + (i % 3) * 50 + (Math.floor(i / 3) % 2) * 25, hy = 90 + Math.floor(i / 3) * 44; g += `<path d="M${hx - 12},${hy} l6,-10 h12 l6,10 l-6,10 h-12Z" fill="#ffd34a" stroke="#a8691a" stroke-width="3"/>`; }
  g += `<ellipse cx="0" cy="214" rx="20" ry="13" fill="#3a2410"/>`;   // the entrance hole
  if (k > 0) g += `<path d="M-104,130 l30,-14 l14,24 l26,-20 l20,26 l24,-18 l18,22" stroke="${C.ink}" stroke-width="6" fill="none" opacity="${clamp(k * 2)}"/>`;
  g += `<ellipse cx="-40" cy="60" rx="18" ry="40" fill="#fff" opacity=".25"/></g></g>`;
  return g;
}
function bee(x, y, s, t, i, ang = 0) {   // a cartoon madhumakhi: round yellow body, black stripes, flapping wings
  const fl = Math.sin(t * 90 + i * 1.7);
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(0)}) scale(${s.toFixed(3)})"><ellipse cx="-4" cy="-16" rx="13" ry="${(18 + 6 * fl).toFixed(1)}" fill="#e8f6ff" stroke="${C.ink}" stroke-width="2.5" opacity=".85" transform="rotate(-25)"/><ellipse cx="8" cy="-16" rx="11" ry="${(16 - 5 * fl).toFixed(1)}" fill="#e8f6ff" stroke="${C.ink}" stroke-width="2.5" opacity=".85" transform="rotate(20)"/>`
    + `<ellipse cx="0" cy="0" rx="22" ry="15" fill="#ffc81e" stroke="${C.ink}" stroke-width="3"/><path d="M-6,-14 v28 M6,-14 v28" stroke="${C.ink}" stroke-width="6"/><path d="M-22,0 l-9,3 l9,3" fill="${C.ink}"/><circle cx="17" cy="-3" r="5" fill="${C.ink}"/><circle cx="18.5" cy="-4.5" r="1.6" fill="#fff"/></g>`;
}
// a swarm: cen(t) gives the cloud centre (screen) for a time; each bee trails it with its own lag + orbit. o.R radius, o.n bees
function swarm(cen, t, o = {}) {
  const n = o.n || 40, R = o.R || 110, s = o.s || .9, seed = o.seed || 1, lagK = o.lag ?? .35;
  let g = '', lines = '';
  for (let i = 0; i < n; i++) {
    const h1 = hs(i * 3 + seed), h2 = hs(i * 7 + seed + 2), h3 = hs(i * 11 + seed + 5);
    const lag = lagK * h1, c = cen(t - lag), w = 3 + 4 * h2, a = t * w * (i % 2 ? 1 : -1) + h3 * 6.3;
    const rr = R * (.35 + .65 * h2), x = c.x + rr * Math.cos(a) + 14 * Math.sin(t * 9 + i), y = c.y + rr * .62 * Math.sin(a * 1.3) + 10 * Math.cos(t * 11 + i * 2);
    const dir = Math.cos(a) * (i % 2 ? 1 : -1) > 0 ? 1 : -1;
    g += bee(x, y, s * (c.s || 1) * (.8 + .4 * h3), t, i, dir > 0 ? 8 * Math.sin(t * 6 + i) : 180 + 8 * Math.sin(t * 6 + i));
    if (i % 4 === 0) lines += `<path d="M${(x - 30 * dir).toFixed(1)},${y.toFixed(1)} q${-20 * dir},${-10} ${-40 * dir},0 t${-40 * dir},0" stroke="#fff" stroke-width="3" fill="none" opacity=".55"/>`;
  }
  return lines + g;
}
const zzzBuzz = (x, y, t, k = 1) => k > 0 ? `<g opacity="${clamp(k).toFixed(2)}">${T(x + 6 * Math.sin(t * 30), y, 54, 'BZZZZ', { fill: '#ffd34a', shadow: '#000', sw: 8 })}</g>` : '';
function razai(x, y, s, t, o = {}) {   // a big red patchwork quilt over Dada Abu sitting on the charpai (x, y = seat point)
  const wob = (o.wob || 0) * Math.sin(t * 17), up = o.up || 0;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${(3 * wob).toFixed(1)})">`;
  g += `<path d="M-210,10 C-230,-120 -150,${-250 - 160 * up} -40,${-270 - 200 * up} C70,${-280 - 220 * up} 190,-160 170,-20 C175,40 100,70 0,66 C-100,70 -200,60 -210,10Z" fill="#c7313a" stroke="${C.ink}" stroke-width="6"/>`;
  const pats = [[-120, -60], [-30, -150 - 120 * up], [70, -60], [-60, 20], [90, 10], [-140, -150 - 60 * up]];
  pats.forEach(([px, py], k) => g += `<rect x="${px - 34}" y="${py - 28}" width="68" height="56" rx="8" fill="${['#ffd34a', '#3b8de5', '#22a35a', '#ff8ac4', '#fff3d6', '#ff9a00'][k]}" stroke="${C.ink}" stroke-width="3" transform="rotate(${8 * Math.sin(k + wob)} ${px} ${py})"/><circle cx="${px}" cy="${py}" r="8" fill="#c7313a"/>`);
  g += `<path d="M-200,0 q20,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0 q30,30 60,0" stroke="#fff3d6" stroke-width="7" fill="none"/></g>`;
  return g;
}
function torchGlow(x, y, s, t, on = 1) {   // Sakina's "chamakne wali torch": a little yellow torch with a gold beam
  return `<g transform="translate(${x},${y}) scale(${s}) rotate(-30)">${on ? `<path d="M30,-10 L260,-90 L260,90 L30,10Z" fill="#ffe27a" opacity="${(.35 + .1 * Math.sin(t * 12)).toFixed(2)}" style="mix-blend-mode:screen"/>` : ''}<rect x="-60" y="-16" width="80" height="32" rx="8" fill="#ffd34a" stroke="${C.ink}" stroke-width="5"/><path d="M20,-22 h16 v44 h-16Z" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><circle cx="-30" cy="0" r="7" fill="#e5463b"/></g>`;
}
function dupattaRed(x, y, s, t) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C40,${30 + 10 * Math.sin(t * 5)} 30,120 60,${190 + 12 * Math.sin(t * 4)} L10,200 C-10,120 -30,40 0,0Z" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><path d="M14,180 l-6,22 M30,184 l-2,22 M46,186 l4,20" stroke="#ffd34a" stroke-width="5"/></g>`; }
function bump(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><circle r="13" fill="#ff6b6b" stroke="${C.ink}" stroke-width="3"/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".7"/></g>`; }
// SHAQ METER (Mama's suspicion) — top-left pill with an eye
function shaqMeter(v, k, t) {
  if (k <= 0) return '';
  const x = 40, y = 455, w = 420, col = v > .85 ? '#ff3b30' : (v > .6 ? '#ff9a00' : '#ffd34a');
  const shake = v > .85 ? 4 * Math.sin(t * 40) : 0;
  return `<g opacity="${clamp(k).toFixed(2)}" transform="translate(${x + shake},${y})"><rect x="0" y="0" width="${w}" height="96" rx="26" fill="#000" opacity=".72"/>`
    + `<g transform="translate(52,48)"><path d="M-36,0 Q0,-30 36,0 Q0,30 -36,0Z" fill="#fff" stroke="${C.ink}" stroke-width="4"/><circle r="${12 + 3 * Math.sin(t * 3)}" fill="#1f7a78"/><circle r="6" fill="#000"/></g>`
    + `${T(250, 36, 30, 'MAMA KA SHAQ', { fill: '#fff', sw: 0, ls: 3 })}<rect x="100" y="52" width="300" height="28" rx="14" fill="#333" stroke="#fff" stroke-width="3"/><rect x="103" y="55" width="${(294 * clamp(v)).toFixed(1)}" height="22" rx="11" fill="${col}"/>${T(250, 75, 24, Math.round(v * 100) + '%', { sw: 4 })}</g>`;
}
// ---- set pieces ----
function neemBranch(t, o = {}) {   // neem branch reaching in over the wall from the right (d = 1.18 world coords)
  const sw = 4 * Math.sin(t * 1.3);
  let g = `<path d="M2300,250 C1900,330 1600,420 ${HIVE.x + sw},${HIVE.y - 6}" stroke="#5a3d24" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M1700,390 C1600,330 1500,300 1380,300" stroke="#5a3d24" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M1900,330 C1850,440 1760,500 1660,520" stroke="#5a3d24" stroke-width="18" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 26; i++) { const x = 1250 + hs(i + 3) * 1050, y = 250 + hs(i + 8) * 300 + 8 * Math.sin(t * 1.7 + i); g += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${70 + 40 * hs(i)}" ry="${40 + 20 * hs(i + 1)}" fill="${['#2e7d32', '#3c9a4a', '#43a047', '#2a6f2e'][i % 4]}" stroke="${C.ink}" stroke-width="3" opacity=".97"/>`; }
  for (let i = 0; i < 18; i++) { const x = 1300 + hs(i + 40) * 900, y = 330 + hs(i + 50) * 260; g += `<path d="M${x},${y} q16,-24 34,-6 q-18,22 -34,6Z" fill="#7bc96f" stroke="${C.ink}" stroke-width="2"/>`; }
  return g;
}
function kamraWindow(t, o = {}) {   // wall layer: window right of the blue kamra door, shutters open by o.open (0..1); o.inner = svg drawn inside (clipped)
  const { x, y, w, h } = KWIN, op = clamp(o.open || 0), sx = Math.max(.06, 1 - op);
  let g = `<rect x="${x - 70}" y="${y - 20}" width="${w + 140}" height="${h + 40}" fill="url(#wallG)"/><rect x="${x - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" fill="#8a6a4a" stroke="${C.ink}" stroke-width="5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3b2a22"/>`;
  g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffe7a8" opacity=".35"/>`;   // warm lamp light inside
  if (o.inner) g += `<clipPath id="kwc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#kwc)">${o.inner}</g>`;
  g += `<path d="M${x},${y + h} h${w}" stroke="${C.ink}" stroke-width="10"/>`;
  // shutters: left one hinges at x, right one at x + w
  const sh = (hx, dir) => `<g transform="translate(${hx},${y}) scale(${(dir * sx).toFixed(3)},1)"><rect x="0" y="0" width="${w / 2}" height="${h}" fill="#3a8a5a" stroke="${C.ink}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M8,${22 + k * 30} h${w / 2 - 16}" stroke="#256b42" stroke-width="7"/>`).join('')}</g>`;
  g += sh(x, 1) + sh(x + w, -1);
  if (op > .05) g += `<rect x="${x - 4}" y="${y}" width="${w * .5 * sx + 4}" height="${h}" fill="#000" opacity="0"/>`;
  if (o.glowGap) g += `<rect x="${x + w / 2 - 5}" y="${y + 6}" width="10" height="${h - 12}" fill="#ffd34a" opacity="${o.glowGap}" filter="url(#glow)"/>`;
  return g;
}
function bigTree(t) {   // far old peepal (d = 2.4): trunk from below the roofs, huge crown
  const { x, y } = TREE;
  let g = `<path d="M${x - 90},1100 C${x - 70},700 ${x - 40},400 ${x - 20},${y + 260} L${x + 40},${y + 260} C${x + 60},400 ${x + 90},700 ${x + 120},1100Z" fill="#6b4a2c" stroke="${C.ink}" stroke-width="7"/>`;
  g += `<path d="M${x},${y + 330} C${x - 120},${y + 250} ${x - 240},${y + 200} ${x - 330},${y + 120}" stroke="#6b4a2c" stroke-width="30" fill="none"/><path d="M${x + 20},${y + 300} C${x + 140},${y + 230} ${x + 240},${y + 160} ${x + 300},${y + 60}" stroke="#6b4a2c" stroke-width="26" fill="none"/>`;
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = 260 + 90 * hs(i + 70); g += `<circle cx="${(x + Math.cos(a) * r * 1.35).toFixed(0)}" cy="${(y + Math.sin(a) * r * .75 + 6 * Math.sin(t + i)).toFixed(0)}" r="${150 + 60 * hs(i + 80)}" fill="${['#2a6f2e', '#2e7d32', '#3c9a4a'][i % 3]}" stroke="${C.ink}" stroke-width="4"/>`; }
  g += `<circle cx="${x}" cy="${y}" r="330" fill="#2e7d32"/>`;
  return g;
}
// the evening aangan + neem branch + window + far tree; o.hive = {x,y,rot,broken,thread} (null = no hive on the branch)
function aangan14(t, cam, o = {}) {
  const O = Object.assign({ eve: 1, noMano: 1 }, o);
  const O2 = Object.assign({}, O, { farKites: '', midKites: kiteField(t, cam, 3, 3, -600, 250, .45, 17, -900, 2000, 1) });
  let back = skyL(t, cam, O) + cityL(t, cam, O2) + veil(.35) + layer(2.4, cam, bigTree(t)) + midRoofsL(t, cam, O2) + veil(.12)
    + layer(1.3, cam, aanganWall(t, O) + kamraWindow(t, { open: o.win || 0, inner: o.winInner || '', glowGap: o.glowGap || 0 })) + layer(1, cam, aanganFloor(t, O))
    + (O.glow > 0 ? layer(1.3, cam, lightPool(WC.x + WC.w / 2, WC.base + 40, 330 + 90 * O.glow + 260 * (O.open || 0), 70 + 40 * (O.open || 0), O.glow) + `<path d="M${WC.x},${WC.base} L${WC.x + WC.w},${WC.base} L${WC.x + WC.w + 260},${WC.base + 400} L${WC.x - 260},${WC.base + 400}Z" fill="#ffd34a" opacity="${.22 * O.glow + .3 * (O.open || 0)}" style="mix-blend-mode:screen"/>`, { f: '' }) : '')
    + layer(1, cam, shafts(1500, -200, 2.2, 5, 1900, .2, t), { f: '' });
  back += layer(HIVE.d, cam, neemBranch(t) + (o.hive ? chhatta(o.hive.x ?? HIVE.x, o.hive.y ?? HIVE.y, o.hive.s ?? .8, o.hive.rot || 0, o.hive) : ''));
  return { back, front: aanganFG(t, cam, O) + motes(t, 18, 0, 400, 1080, 900, .4, 4) };
}
const hiveScreen = (cam, dx = 0, dy = 0) => proj(HIVE.d, cam, HIVE.x + dx, HIVE.y + dy);
