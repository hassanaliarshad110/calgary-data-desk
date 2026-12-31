// ======================= EPISODE 27 — "Chidiya Ghar Ka Jangla" (props + sets) =======================
// The CHIDIYA GHAR bhaalu enclosure as a 2.5D set: sky + far trees (d 3.2), the enclosure's rock wall + cave + trees (d 2.2), the enclosure ground with
// a pool and a log (d 1.6, the bhaalu walks here), the KHAI (dry moat) far wall with a bush where Basim's cap is caught (d 1.35), the narrow concrete
// LEDGE on the visitors' side of the khai (d 1.15, it crumbles), the green RAILING + visitors' path (d 1, people stand here), near foreground (d .62).
// Also: the walking/sitting/standing bhaalu (bhaalu27), Baba's phone with Mama on a video call, the zoo washroom block (power scene), the khai
// cutaway for the slow-mo, a branch, and the Ep 28 flash props (the mela at evening + the runaway camera drone).
Object.assign(SPK, { MAMA: '#1f7a78', SAKINA: '#17917f', BASIM: '#e07a1f', BABA: '#2f5d8a', DHARMENDER: '#c9a400', 'ZAHRA MISS': '#457b9d' });
const zooDefs = `<defs><linearGradient id="zSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3f0"/><stop offset="1" stop-color="#dff3fb"/></linearGradient>
<linearGradient id="khaiW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a99a86"/><stop offset=".55" stop-color="#7d6f5f"/><stop offset="1" stop-color="#3b3129"/></linearGradient>
<linearGradient id="khaiF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2620"/><stop offset="1" stop-color="#4a3d31"/></linearGradient>
<linearGradient id="ledgeF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9c2b6"/><stop offset="1" stop-color="#6e665c"/></linearGradient>
<radialGradient id="calmG"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset=".5" stop-color="#ffd34a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd34a" stop-opacity="0"/></radialGradient>
<linearGradient id="phScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dfb0"/><stop offset="1" stop-color="#e9c98e"/></linearGradient></defs>`;
const ZK = { gTop: 614, gLip: 900, bearY: 868, lip: 895, ledgeY: 1038, railTop: 1080, path: 1300, bushX: 820, bushY: 925 };
const tree27 = (x, y, s, c1, c2, t, i) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-40" width="44" height="260" fill="#6b4a2c" stroke="${C.ink}" stroke-width="6"/><g transform="rotate(${(2 * Math.sin(t * .7 + i)).toFixed(2)})"><circle cx="0" cy="-120" r="150" fill="${c1}" stroke="${C.ink}" stroke-width="6"/><circle cx="-110" cy="-40" r="100" fill="${c2}" stroke="${C.ink}" stroke-width="6"/><circle cx="110" cy="-50" r="110" fill="${c2}" stroke="${C.ink}" stroke-width="6"/><circle cx="20" cy="-200" r="90" fill="${c2}" opacity=".7"/></g></g>`;
function zooSky(t) {
  let g = `<rect x="-1600" y="-900" width="4300" height="1900" fill="url(#zSky)"/><circle cx="1500" cy="120" r="90" fill="#fff8d6"/><circle cx="1500" cy="120" r="170" fill="#fff8d6" opacity=".25"/>`;
  for (let i = 0; i < 5; i++) { const x = ((i * 700 + t * 12) % 4200) - 1500, y = 60 + 70 * (i % 3); g += `<g transform="translate(${x},${y})" opacity=".9"><ellipse rx="140" ry="44" fill="#fff"/><ellipse cx="70" cy="-26" rx="80" ry="40" fill="#fff"/><ellipse cx="-60" cy="-18" rx="70" ry="34" fill="#fff"/></g>`; }
  for (let i = 0; i < 4; i++) { const x = ((i * 380 + t * 70) % 3400) - 1200, y = 260 + 40 * i + 10 * Math.sin(t * 3 + i); g += `<path d="M${x - 16},${y} q8,${-8 - 4 * Math.sin(t * 12 + i)} 16,0 q8,${-8 - 4 * Math.sin(t * 12 + i)} 16,0" stroke="#333" stroke-width="4" fill="none"/>`; }
  for (let i = 0; i < 10; i++) g += tree27(-1400 + i * 440, 760 + 30 * Math.sin(i * 2), .8 + .2 * hs(i + 3), i % 2 ? '#5a9a48' : '#4c8a3c', '#6aae55', t, i);
  return g;
}
function zooEnclBack(t) {   // d 2.2: rock wall with a cave, a wooden machaan, trees inside the enclosure
  let g = `<g transform="translate(0,-150)"><path d="M-1600,860 L-1200,520 L-900,600 L-620,430 L-300,560 L40,470 L320,600 L620,440 L980,560 L1300,420 L1700,580 L2100,470 L2700,620 V1000 H-1600Z" fill="#a8977f" stroke="${C.ink}" stroke-width="7"/>`;
  g += `<path d="M-1200,520 L-1050,760 M-620,430 L-560,700 M320,600 L380,800 M1300,420 L1240,720 M2100,470 L2000,760" stroke="#8a7a65" stroke-width="10" fill="none"/>`;
  g += `<g transform="translate(-260,860)"><path d="M-220,0 Q-200,-260 0,-280 Q210,-260 230,0Z" fill="#3a2e26" stroke="${C.ink}" stroke-width="7"/><path d="M-150,0 Q-130,-180 0,-200 Q140,-180 160,0Z" fill="#211a15"/></g>`;
  g += `<g transform="translate(1500,860)"><rect x="-160" y="-260" width="18" height="260" fill="#7a5530"/><rect x="142" y="-260" width="18" height="260" fill="#7a5530"/><rect x="-190" y="-280" width="380" height="30" fill="#9a6b3c" stroke="${C.ink}" stroke-width="5"/><path d="M-150,-250 L150,-10 M150,-250 L-150,-10" stroke="#7a5530" stroke-width="10"/></g>`;
  g += tree27(400, 720, .9, '#4c8a3c', '#5a9a48', t, 9) + tree27(2200, 700, 1, '#5a9a48', '#6aae55', t, 11) + tree27(-900, 700, .95, '#4c8a3c', '#6aae55', t, 13);
  return g + '</g>';
}
function zooEnclGround(t) {   // d 1.6: the enclosure floor down to the khai lip
  let g = `<rect x="-1600" y="${ZK.gTop}" width="4300" height="600" fill="#c9a96c"/><path d="M-1600,${ZK.gTop + 10} Q-600,${ZK.gTop - 40} 400,${ZK.gTop + 20} T2700,${ZK.gTop} V${ZK.gTop + 60} H-1600Z" fill="#b39257"/>`;
  for (let i = 0; i < 40; i++) g += `<path d="M${-1500 + hs(i + 40) * 4100},${650 + hs(i + 41) * 200} l8,-22 l8,22 M${-1490 + hs(i + 40) * 4100},${654 + hs(i + 41) * 200} l14,-16" stroke="#7d9a42" stroke-width="5" fill="none"/>`;
  g += `<ellipse cx="1180" cy="720" rx="300" ry="40" fill="#6fb3d6" stroke="${C.ink}" stroke-width="6"/><ellipse cx="1140" cy="714" rx="190" ry="18" fill="#bfe6f5" opacity=".6"/>`;
  g += `<g transform="translate(-520,730) rotate(-4)"><rect x="-200" y="-34" width="400" height="68" rx="34" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/><circle cx="200" cy="0" r="34" fill="#c08a52" stroke="${C.ink}" stroke-width="6"/><circle cx="200" cy="0" r="14" fill="none" stroke="#8a5a32" stroke-width="4"/></g>`;
  g += `<path d="M-1600,${ZK.gLip} H2700" stroke="#8c7a5c" stroke-width="14"/>`;
  return g;
}
function zooKhai(t, o = {}) {   // d 1.35: the khai's far wall (lit stone) dropping into the dark pit; a bush on the wall holds Basim's cap
  let g = `<rect x="-1600" y="${ZK.lip}" width="4300" height="420" fill="url(#khaiW)"/>`;
  for (let r = 0; r < 3; r++) for (let c = -14; c < 26; c++) g += `<rect x="${c * 120 + (r % 2) * 60}" y="${ZK.lip + 8 + r * 48}" width="114" height="42" rx="8" fill="none" stroke="#6b5e50" stroke-width="4" opacity="${(.7 - r * .12).toFixed(2)}"/>`;
  g += `<rect x="-1600" y="${ZK.lip + 150}" width="4300" height="400" fill="url(#khaiF)"/>`;
  // the bush with the cap
  const bx = ZK.bushX, by = ZK.bushY + 30, sw = 3 * Math.sin(t * 2.2);
  g += `<g transform="translate(${bx},${by}) rotate(${sw.toFixed(2)})"><path d="M0,40 q-30,-40 -10,-90 M0,40 q30,-50 20,-100 M0,40 q-60,-20 -90,-60" stroke="#4f6b2a" stroke-width="8" fill="none"/>${[[-80, -60, 46], [-20, -100, 50], [30, -90, 44], [-50, -20, 40], [20, -30, 40]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5f8f38" stroke="${C.ink}" stroke-width="5"/>`).join('')}</g>`;
  if (o.capOnBush !== false) g += capP(bx + 10 + sw, by - 120, .8, -12 + 3 * sw);
  return g;
}
function zooLedge(t, o = {}) {   // d 1.15: the narrow concrete ledge between the railing and the khai; crumble 0..1 breaks a chunk at x = o.cx
  const cr = clamp(o.crumble || 0), cx = o.cx ?? 640, y = ZK.ledgeY;
  let g = `<rect x="-1600" y="${y - 12}" width="4300" height="40" fill="#d8d1c4" stroke="${C.ink}" stroke-width="5"/><rect x="-1600" y="${y + 28}" width="4300" height="240" fill="url(#ledgeF)"/>`;
  for (let i = -14; i < 24; i++) g += `<path d="M${i * 160},${y - 10} v38" stroke="#a9a196" stroke-width="4"/>`;
  if (cr > 0) {
    g += `<rect x="${cx - 120}" y="${y - 14}" width="240" height="${Math.min(1, cr * 3) * 300}" fill="#2e2620"/>`;
    g += `<path d="M${cx - 150},${y - 12} l40,26 l-26,30 l50,40 M${cx + 160},${y - 12} l-30,30 l40,24" stroke="${C.ink}" stroke-width="5" fill="none" opacity="${Math.min(1, cr * 4).toFixed(2)}"/>`;
    for (let i = 0; i < 5; i++) { const k = clamp(cr * 1.3 - i * .06), fx = cx - 100 + i * 50 + 20 * Math.sin(i * 3), fy = y + 10 + 900 * k * k, rot = 200 * k * (i % 2 ? 1 : -1); if (k < 1) g += `<g transform="translate(${fx.toFixed(1)},${fy.toFixed(1)}) rotate(${rot.toFixed(1)})"><path d="M-36,-20 L30,-26 L40,18 L-30,24Z" fill="#c9c2b6" stroke="${C.ink}" stroke-width="5"/></g>`; }
  }
  return g;
}
function zooRail27(t, o = {}) {   // d 1: the railing + visitors' path + the BHAALU sign
  let g = `<rect x="-1600" y="1250" width="4300" height="900" fill="#d9c49a"/><path d="M-1600,1262 H2700" stroke="#a88b5c" stroke-width="10"/>`;
  for (let i = 0; i < 24; i++) g += `<ellipse cx="${-1500 + hs(i + 60) * 4100}" cy="${1330 + hs(i + 61) * 500}" rx="${16 + 30 * hs(i + 62)}" ry="5" fill="#b9a273" opacity=".6"/>`;
  g += `<rect x="-1600" y="1080" width="4300" height="26" rx="12" fill="#2f8a5a" stroke="${C.ink}" stroke-width="6"/><rect x="-1600" y="1170" width="4300" height="20" rx="10" fill="#2f8a5a" stroke="${C.ink}" stroke-width="5"/>`;
  for (let x = -1600; x < 2700; x += 120) g += `<rect x="${x}" y="1080" width="18" height="190" fill="#2f8a5a" stroke="${C.ink}" stroke-width="4"/>`;
  g += `<g transform="translate(1240,1000)"><rect x="-8" y="0" width="16" height="90" fill="#555"/><rect x="-190" y="-110" width="380" height="120" rx="12" fill="#ffd34a" stroke="${C.ink}" stroke-width="6"/>${T(0, -50, 48, 'BHAALU', { fill: C.ink, sw: 0, ls: 3 })}${T(0, -6, 30, 'JANGLE SE DOOR RAHO', { fill: '#c8302a', sw: 0, ls: 1, font: 'Baloo2', weight: 800 })}</g>`;
  return g;
}
function zooFG(t, cam) {   // d .62: a big tree trunk on the left + a hanging branch top-right + a dustbin
  const g = `<g transform="translate(-330,0)"><rect x="-90" y="-600" width="180" height="2800" fill="#5a3d24" stroke="${C.ink}" stroke-width="10"/><path d="M-40,200 q30,80 0,180 M30,800 q-30,90 0,200" stroke="#3e2a18" stroke-width="10" fill="none"/></g>`
    + `<g transform="translate(1450,-80) rotate(${(3 * Math.sin(t * .9)).toFixed(2)})"><path d="M0,0 Q-300,120 -560,140" stroke="#4e3420" stroke-width="30" fill="none"/>${[[-160, 110], [-300, 150], [-430, 160], [-540, 150]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 30}" rx="${80 + 10 * i}" ry="50" fill="${i % 2 ? '#4c8a3c' : '#5a9a48'}" stroke="${C.ink}" stroke-width="7"/>`).join('')}</g>`
    + `<rect x="-1600" y="1700" width="4300" height="900" fill="#5a8f3a"/><path d="M-1600,1700 ${[...Array(30)].map((_, i) => `q60,-70 140,0`).join(' ')}" fill="#4c8a3c" stroke="${C.ink}" stroke-width="8"/>${[...Array(26)].map((_, i) => `<circle cx="${-1500 + i * 160 + 40 * hs(i + 80)}" cy="${1700 + 40 * hs(i + 81)}" r="${16 + 6 * hs(i + 82)}" fill="${['#ff5d8f', '#ffd34a', '#ff8a1e', '#fff'][i % 4]}" stroke="${C.ink}" stroke-width="4"/>`).join('')}`
    + `<g transform="translate(1420,2060)"><path d="M-110,-260 h220 l-20,260 h-180z" fill="#2f8a5a" stroke="${C.ink}" stroke-width="9"/><rect x="-125" y="-285" width="250" height="34" rx="10" fill="#246b45" stroke="${C.ink}" stroke-width="8"/></g>`;
  return layer(.62, cam, g);
}
// the whole set. Draw: S.back → bhaalu (d 1.6) → S.khai → (Basim on the ledge, d 1.15) → S.ledge → S.rail → people (d 1) → S.front
function zoo27(t, cam, o = {}) {
  const back = layer(3.2, cam, zooSky(t)) + veil(.22) + layer(2.2, cam, zooEnclBack(t)) + veil(.12) + layer(1.6, cam, zooEnclGround(t) + lightPool(900, 760, 700, 80, .35, 'poolW'));
  const khai = layer(1.35, cam, zooKhai(t, o));
  const ledge = layer(1.15, cam, zooLedge(t, o));
  const rail = layer(1, cam, zooRail27(t, o) + lightPool(600, 1330, 800, 90, .4, 'poolW'));
  const front = o.noFG ? '' : zooFG(t, cam) + motes(t, 12, 0, 300, 1080, 900, .3, 4);
  return { back, khai, ledge, rail, front };
}
// ---------- the bhaalu (side view; head towards +x when flip = 1). o.mode: walk | idle | sit | stand | peer; o.cap: Basim's cap on its head; o.wave
function bhaalu27(x, y, s, t, o = {}) {
  const f = o.flip || 1, m = o.mode || 'idle', w = m === 'walk' ? t * 7 : 0;
  const lg = (lx, ph, h = 130) => { const a = m === 'walk' ? 22 * Math.sin(w + ph) : 0; return `<g transform="translate(${lx},-120) rotate(${a.toFixed(1)})"><rect x="-30" y="0" width="60" height="${h}" rx="26" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/><ellipse cx="6" cy="${h - 6}" rx="38" ry="16" fill="#3b2416" stroke="${C.ink}" stroke-width="5"/></g>`; };
  const bob = m === 'walk' ? 6 * Math.abs(Math.sin(w)) : 3 * Math.sin(t * 2);
  const head = (hx, hy, rot = 0) => {
    const roar = o.roar ? 1 : 0, sn = o.sniff ? 4 * Math.sin(t * 22) : 0;
    let h = `<g transform="translate(${hx},${hy}) rotate(${rot})"><circle cx="-40" cy="-70" r="30" fill="#5b3a24" stroke="${C.ink}" stroke-width="6"/><circle cx="40" cy="-70" r="30" fill="#5b3a24" stroke="${C.ink}" stroke-width="6"/><circle cx="-40" cy="-70" r="14" fill="#c9a07a"/><circle cx="40" cy="-70" r="14" fill="#c9a07a"/><circle r="85" fill="#5b3a24" stroke="${C.ink}" stroke-width="7"/>`
      + `<ellipse cx="34" cy="${26 + sn * .3}" rx="46" ry="34" fill="#c9a07a" stroke="${C.ink}" stroke-width="5"/><ellipse cx="${50 + sn}" cy="12" rx="16" ry="11" fill="${C.ink}"/>`
      + (o.blink ? `<path d="M-24,-20 h20 M20,-24 h20" stroke="${C.ink}" stroke-width="6"/>` : `<circle cx="-14" cy="-20" r="10" fill="${C.ink}"/><circle cx="30" cy="-24" r="10" fill="${C.ink}"/><circle cx="-11" cy="-23" r="3" fill="#fff"/><circle cx="33" cy="-27" r="3" fill="#fff"/>`)
      + (roar ? `<path d="M10,40 q26,44 56,0 z" fill="#a0303a" stroke="${C.ink}" stroke-width="5"/><path d="M16,42 l6,10 l6,-10 M48,42 l6,10 l6,-10" fill="#fff"/>` : `<path d="M14,46 q20,${o.smile ? 18 : 10} 40,0" stroke="${C.ink}" stroke-width="5" fill="none"/>`);
    if (o.cap) h += `<g transform="translate(6,-78) rotate(-8)">${capP(0, 0, .9, 0)}</g>`;
    return h + '</g>';
  };
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * f).toFixed(3)},${s.toFixed(3)})"><ellipse cx="0" cy="6" rx="190" ry="26" fill="#000" opacity=".2"/>`;
  if (m === 'stand' || m === 'sit') {   // upright: big round body, front paws up (o.wave waves the near paw)
    const up = m === 'stand' ? 1 : 0, wv = o.wave ? 40 * Math.sin(t * 9) : 0;
    g += `<ellipse cx="-40" cy="-20" rx="70" ry="34" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/><ellipse cx="60" cy="-20" rx="70" ry="34" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/>`;
    g += `<g transform="translate(0,${-bob})"><ellipse cx="10" cy="${-190 - 70 * up}" rx="130" ry="${170 + 40 * up}" fill="#5b3a24" stroke="${C.ink}" stroke-width="7"/><ellipse cx="24" cy="${-170 - 70 * up}" rx="72" ry="${110 + 30 * up}" fill="#6e4a30"/>`;
    g += `<g transform="translate(-70,${-270 - 70 * up}) rotate(${(30 + (o.wave ? 0 : 10 * Math.sin(t * 2))).toFixed(1)})"><rect x="-28" y="0" width="56" height="140" rx="26" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/></g>`;
    g += head(20, -400 - 90 * up, 0);
    g += `<g transform="translate(90,${-270 - 70 * up}) rotate(${(o.wave ? -120 + .6 * wv : -30 - 10 * Math.sin(t * 2)).toFixed(1)})"><rect x="-28" y="0" width="56" height="150" rx="26" fill="#4a2f1e" stroke="${C.ink}" stroke-width="6"/><ellipse cx="0" cy="150" rx="34" ry="26" fill="#3b2416" stroke="${C.ink}" stroke-width="5"/></g></g>`;
  } else {   // on all fours
    const peer = m === 'peer' ? 1 : 0;
    g += lg(-110, 0) + lg(80, Math.PI);
    g += `<g transform="translate(0,${-bob}) rotate(${(peer * 10).toFixed(1)} 100 -170)"><ellipse cx="-10" cy="-170" rx="170" ry="110" fill="#5b3a24" stroke="${C.ink}" stroke-width="7"/><ellipse cx="-20" cy="-140" rx="90" ry="50" fill="#6e4a30"/>${head(150 + 30 * peer, -230 + 60 * peer, peer * 22)}</g>`;
    g += lg(-70, Math.PI, 120) + lg(120, 0, 120);
  }
  return g + '</g>';
}
// a calming gold glow (Susuman's "shant" light) on the bhaalu
const calmGlow = (x, y, r, k, t) => k > 0 ? `<circle cx="${x}" cy="${y}" r="${(r * (1 + .05 * Math.sin(t * 6))).toFixed(1)}" fill="url(#calmG)" opacity="${clamp(k).toFixed(2)}" style="mix-blend-mode:screen"/>` + [0, 1, 2].map(i => { const u = (t * .7 + i / 3) % 1; return `<circle cx="${x}" cy="${y}" r="${(r * (.4 + .8 * u)).toFixed(1)}" fill="none" stroke="#ffe27a" stroke-width="6" opacity="${(k * (1 - u) * .8).toFixed(2)}"/>`; }).join('') : '';
// ---------- Baba's phone with Mama on a video call. (x, y) = phone centre, s = scale
function phoneCall(x, y, s, t, o = {}) {
  const k = clamp(o.k ?? 1); if (k <= 0) return '';
  const W = 300, H = 520;
  let g = `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(s * back(k)).toFixed(3)}) rotate(${o.rot || 0})"><rect x="${-W / 2 - 16}" y="${-H / 2 - 30}" width="${W + 32}" height="${H + 60}" rx="40" fill="#1d1d22" stroke="#fff" stroke-width="6"/>`;
  g += `<clipPath id="phc${o.id || ''}"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="14"/></clipPath><g clip-path="url(#phc${o.id || ''})"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" fill="url(#phScr)"/>`;
  g += `<rect x="${-W / 2}" y="${-H / 2 + 40}" width="${W}" height="200" fill="#d9b87e"/><rect x="${W / 2 - 110}" y="${-H / 2 + 70}" width="80" height="120" fill="#2f6fd1" stroke="${C.ink}" stroke-width="4"/>`;
  g += ammi({ x: 0, y: H / 2 + 170, s: 1.35, t, look: o.look || [0, 2], brow: o.brow || 0, amp: amp('MAMA'), tilt: o.tilt || 0, blink: blink(t, 2.9), phone: 0 });
  g += `</g><rect x="${-W / 2 + 14}" y="${-H / 2 + 12}" width="150" height="40" rx="12" fill="#000" opacity=".5"/>${T(-W / 2 + 89, -H / 2 + 42, 30, 'MAMA', { fill: '#fff', sw: 0, ls: 2 })}<circle cx="${W / 2 - 30}" cy="${-H / 2 + 32}" r="10" fill="#ff3b30" opacity="${(.5 + .5 * Math.sin(t * 6)).toFixed(2)}"/>`;
  g += `<circle cx="-60" cy="${H / 2 + 2}" r="0"/><rect x="-40" y="${H / 2 + 6}" width="80" height="10" rx="5" fill="#555"/></g>`;
  return g;
}
// a light-coloured branch (reads against the brown bhaalu)
const stickL = (x0, y0, x1, y1, w = 12) => `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)}" stroke="${C.ink}" stroke-width="${(w + 8).toFixed(1)}" stroke-linecap="round"/><path d="M${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)}" stroke="#d9a65e" stroke-width="${w.toFixed(1)}" stroke-linecap="round"/><path d="M${x1.toFixed(1)},${y1.toFixed(1)} q${(-w * 1.5).toFixed(1)},${(-w * 2).toFixed(1)} ${(-w * .5).toFixed(1)},${(-w * 3.5).toFixed(1)}" stroke="${C.ink}" stroke-width="${(w * .7).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
// a long stick / branch held from one point to another (screen)
const stick = (x0, y0, x1, y1, w = 12) => `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)}" stroke="#7a5530" stroke-width="${w}" stroke-linecap="round"/><path d="M${lerp(x0, x1, .7).toFixed(1)},${lerp(y0, y1, .7).toFixed(1)} l${(w * 2.5).toFixed(1)},${(-w * 2).toFixed(1)}" stroke="#7a5530" stroke-width="${(w * .6).toFixed(1)}" stroke-linecap="round"/><ellipse cx="${(x1 + w * 2.5).toFixed(1)}" cy="${(y1 - w * 2).toFixed(1)}" rx="${w * 1.6}" ry="${w}" fill="#5f8f38" stroke="${C.ink}" stroke-width="3"/>`;
// ---------- the zoo path with the washroom block (gag + power scenes). WC door glows/opens like the mela booth (MWC shifted here)
function zooPathBack(t, cam, o = {}) {
  let g = layer(3.2, cam, zooSky(t)) + veil(.2);
  // d 1.6: hedges + a far kiosk "CHIDIYA GHAR"
  g += layer(1.6, cam, `<rect x="-1600" y="880" width="4300" height="400" fill="#7fb35a"/>${[...Array(18)].map((_, i) => `<ellipse cx="${-1500 + i * 250}" cy="900" rx="150" ry="80" fill="${i % 2 ? '#5a9a48' : '#4c8a3c'}" stroke="${C.ink}" stroke-width="5"/>`).join('')}<g transform="translate(-700,880)"><rect x="-200" y="-260" width="400" height="260" fill="#f2c14e" stroke="${C.ink}" stroke-width="6"/><path d="M-240,-260 L0,-360 L240,-260Z" fill="#c8302a" stroke="${C.ink}" stroke-width="6"/>${T(0, -150, 46, 'CHIDIYA', { fill: C.ink, sw: 0, ls: 2 })}${T(0, -100, 46, 'GHAR', { fill: C.ink, sw: 0, ls: 2 })}</g>`) + veil(.1);
  // d 1.3: the washroom block (blue), shifted mela booth + a signboard
  g += layer(1.3, cam, `<g transform="translate(-1940,0)"><rect x="520" y="620" width="440" height="460" fill="#cfe3f2" stroke="${C.ink}" stroke-width="7"/><path d="M500,620 h480 l-30,-60 h-420z" fill="#2f6fd1" stroke="${C.ink}" stroke-width="6"/>${wcBooth(t, o)}</g>`
    + `<g transform="translate(900,700)"><rect x="-8" y="0" width="16" height="380" fill="#555"/><rect x="-150" y="-60" width="300" height="80" rx="12" fill="#2f6fd1" stroke="#fff" stroke-width="5"/>${T(0, -6, 40, 'WASHROOM', { fill: '#fff', sw: 0, ls: 2 })}<path d="M-130,40 h-20 l20,-16 v32z" fill="#fff"/></g>`
    + `<rect x="-1600" y="1080" width="4300" height="900" fill="#d9c49a"/>`);
  g += layer(1, cam, `<rect x="-1600" y="1200" width="4300" height="900" fill="#d9c49a"/>${[...Array(20)].map((_, i) => `<ellipse cx="${-1500 + hs(i + 70) * 4100}" cy="${1260 + hs(i + 71) * 600}" rx="${20 + 30 * hs(i + 72)}" ry="6" fill="#b9a273" opacity=".6"/>`).join('')}` + lightPool(500, 1300, 800, 100, .4, 'poolW'));
  return g;
}
const WCX = MWC.x - 1940 + MWC.w / 2;   // the zoo WC door centre (d 1.3 world x)
// ---------- the khai CUTAWAY (side section) for the slow-mo: railing, ledge, the pit, the enclosure lip with the bhaalu peering down
function khaiCut(t, cam, o = {}) {
  let g = layer(3, cam, `<rect x="-1600" y="-900" width="4300" height="2200" fill="url(#zSky)"/>${[...Array(8)].map((_, i) => tree27(-1300 + i * 520, 700, .9, '#4c8a3c', '#6aae55', t, i)).join('')}`) + veil(.25);
  // section: visitors' side on the left (path + railing + ledge), the pit in the middle, the enclosure on the right
  const P = `<rect x="-1600" y="1000" width="1900" height="1400" fill="#bba27a" stroke="${C.ink}" stroke-width="7"/>` +   // visitors' ground block
    `<rect x="300" y="1060" width="140" height="1340" fill="#cfc8bb" stroke="${C.ink}" stroke-width="7"/>` +                      // the ledge wall
    `<rect x="440" y="1060" width="460" height="1340" fill="#2e2620"/><rect x="440" y="1800" width="460" height="600" fill="#4a3d31"/>` +   // the pit
    `<rect x="900" y="960" width="1800" height="1440" fill="#b39257" stroke="${C.ink}" stroke-width="7"/><rect x="900" y="960" width="1800" height="40" fill="#7d9a42"/>` +       // enclosure block
    [...Array(8)].map((_, r) => `<path d="M440,${1100 + r * 90} h460" stroke="#3b3129" stroke-width="4"/>`).join('') +
    `<rect x="-200" y="800" width="20" height="200" fill="#2f8a5a" stroke="${C.ink}" stroke-width="4"/><rect x="-1600" y="800" width="1440" height="22" rx="10" fill="#2f8a5a" stroke="${C.ink}" stroke-width="5"/><rect x="-1600" y="890" width="1440" height="18" fill="#2f8a5a"/>` +
    T(670, 1740, 60, 'KHAI', { fill: '#fff', op: .5, sw: 0, ls: 6 });
  g += layer(1, cam, P);
  return g;
}
// ---------- Ep 28 flash: the runaway camera drone (screen), tilt + blinking lights
function drone(x, y, s, t, rot = 0) {
  const pr = (px) => `<g transform="translate(${px},-34)"><ellipse rx="${(70 * Math.abs(Math.cos(t * 60))).toFixed(1)}" ry="8" fill="#ddd" opacity=".85"/><rect x="-6" y="-4" width="12" height="20" fill="#333"/></g>`;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M-110,-20 L110,-20" stroke="#2b2b30" stroke-width="16" stroke-linecap="round"/>${pr(-110)}${pr(110)}<rect x="-56" y="-40" width="112" height="56" rx="18" fill="#e9eef4" stroke="${C.ink}" stroke-width="6"/><circle cx="0" cy="22" r="22" fill="#1d1d22" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="22" r="9" fill="#3ea0ff"/><circle cx="-40" cy="-12" r="7" fill="${Math.sin(t * 14) > 0 ? '#ff3b30' : '#661111'}"/><circle cx="40" cy="-12" r="7" fill="${Math.sin(t * 14) > 0 ? '#3cff6b' : '#114411'}"/></g>`;
}
function drawCastG() {
  const lab = (x, y, s) => T(x, y, 34, s, { fill: '#555', sw: 0, font: 'Baloo2', weight: 800 });
  let g = `<rect width="1080" height="1920" fill="#f3ead9"/>` + T(540, 100, 70, 'SUSUMAN EP 27 — NEW PROPS', { fill: C.ink, sw: 0 });
  g += bhaalu27(300, 600, .8, .3, { mode: 'walk' }) + lab(300, 660, 'walk') + bhaalu27(780, 600, .8, .3, { mode: 'stand', cap: 1, wave: 1 }) + lab(780, 660, 'stand + cap');
  g += bhaalu27(300, 1050, .8, .3, { mode: 'peer', roar: 1 }) + lab(300, 1110, 'peer / roar') + bhaalu27(780, 1050, .8, .3, { mode: 'sit', smile: 1 }) + lab(780, 1110, 'sit');
  g += phoneCall(300, 1500, .8, .3) + lab(300, 1760, 'video call') + drone(780, 1400, 1.2, .3, -12) + lab(780, 1500, 'drone') + capP(780, 1650, 1.2) + lab(780, 1720, "Basim's cap");
  return g;
}
