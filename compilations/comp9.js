// "Saare Episodes" compilation graphics on the Ep 9 kit (has bandar, gaay, cat, pilla, kabootar, chidiya):
// drawComp9('thumb', {n}) -> 1280x720 thumbnail (STRATEGY.md: Susuman big left, animals in danger right, 2 words, count badge)
// drawComp9('hook', {txt}) -> 1920x1080 transparent overlay with a 2-4 word Roman hook (top centre)
// drawComp9('badge') -> small corner badge "SUSUMAN - SAARE EPISODES"; drawComp9('ep', {ep}) -> small "EPISODE N" pill
function dangerRing(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.red}" stroke-width="10" opacity=".95"/>`; }

// weekly-comp thumbnail cells (o.cells = ['bandar','pilla','cat','bees', ...]); bees/hive copied from episodes/ep14/ep14_props.js
function compHive(x, y, s) { let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C70,0 110,60 104,130 C98,210 50,250 0,256 C-50,250 -98,210 -104,130 C-110,60 -70,0 0,0Z" fill="#d99a2b" stroke="${C.ink}" stroke-width="6"/>`;
  for (let r = 0; r < 6; r++) g += `<path d="M${-96 + r * 4},${50 + r * 36} Q0,${70 + r * 36} ${96 - r * 4},${50 + r * 36}" stroke="#a8691a" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < 9; i++) { const hx = -50 + (i % 3) * 50 + (Math.floor(i / 3) % 2) * 25, hy = 90 + Math.floor(i / 3) * 44; g += `<path d="M${hx - 12},${hy} l6,-10 h12 l6,10 l-6,10 h-12Z" fill="#ffd34a" stroke="#a8691a" stroke-width="3"/>`; }
  return g + `<ellipse cx="0" cy="214" rx="20" ry="13" fill="#3a2410"/><path d="M-104,130 l30,-14 l14,24 l26,-20 l20,26 l24,-18 l18,22" stroke="${C.ink}" stroke-width="6" fill="none"/></g>`; }
function compBee(x, y, s, i, ang) { const fl = Math.sin(i * 1.7);
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang}) scale(${s})"><ellipse cx="-4" cy="-16" rx="13" ry="${(18 + 6 * fl).toFixed(1)}" fill="#e8f6ff" stroke="${C.ink}" stroke-width="2.5" opacity=".85" transform="rotate(-25)"/><ellipse cx="8" cy="-16" rx="11" ry="${(16 - 5 * fl).toFixed(1)}" fill="#e8f6ff" stroke="${C.ink}" stroke-width="2.5" opacity=".85" transform="rotate(20)"/><ellipse cx="0" cy="0" rx="22" ry="15" fill="#ffc81e" stroke="${C.ink}" stroke-width="3"/><path d="M-6,-14 v28 M6,-14 v28" stroke="${C.ink}" stroke-width="6"/><path d="M-22,0 l-9,3 l9,3" fill="${C.ink}"/><circle cx="17" cy="-3" r="5" fill="${C.ink}"/><circle cx="18.5" cy="-4.5" r="1.6" fill="#fff"/></g>`; }
const CELL = {
  bandar: (x, y) => bandar({ x, y: y + 105, s: .95, pose: 'sit', angry: 1, flip: -1, item: 'glasses', t: .2 }),
  gaay: (x, y) => gaay({ x: x + 5, y: y + 80, s: .29, pose: 'sit', flip: -1, moo: 1, t: .2 }),
  cat: (x, y) => cat({ x, y: y + 100, s: 1.25, pose: 'sit', flip: -1, meow: 1, wide: 1, t: .3 }),
  chidiya: (x, y) => chidiya({ x, y: y + 75, s: 2.0, pose: 'stand', pant: 1, t: .05, rot: -10 }),
  pilla: (x, y) => pilla({ x: x - 8, y: y + 80, s: .88, t: .2, shiver: 0, flip: -1, wag: 1 }),
  bakri: (x, y) => bakri({ x: x - 22, y: y + 92, s: .5, flip: 1, t: .12, pose: 'run', copy: 1 }), // Chameli (ep19_props.js)
  bees: (x, y) => { let g = compHive(x - 10, y - 95, .62); for (let i = 0; i < 9; i++) { const a = hs(i + 3) * 6.28, r = 70 + 40 * hs(i * 3 + 4); g += compBee(x + Math.cos(a) * r * 1.2, y + 10 + Math.sin(a) * r * .9, 1.15, i, hs(i + 4) > .5 ? 10 : 170); } return g; },
};
// image cell (Dec 27, 2026): {img: data-URI of an episode's own 1280x720 thumb_16x9.jpg, cx, cy, r: the source circle} -> clipped into the cell circle, red ring on top
function imgCell(k, x, y, r, i) { const sc = r / k.r, W = 1280 * sc, H = 720 * sc;
  return `<clipPath id="imc${i}"><circle cx="${x}" cy="${y}" r="${r - 4}"/></clipPath><image href="${k.img}" x="${(x - k.cx * sc).toFixed(1)}" y="${(y - k.cy * sc).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" preserveAspectRatio="none" clip-path="url(#imc${i})"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.red}" stroke-width="10" opacity=".95"/>`; }
const COMP9 = {
  thumb: (o) => { const w = 1280, h = 720;
    let g = `<rect width="${w}" height="${h}" fill="#ffcf3a"/>` + rays(330, 420, 24, '#ffb02e', '#ffd75e');
    g += `<g filter="url(#dof6)" opacity=".9">${roofsT(640, 640, .62)}</g><rect width="${w}" height="${h}" fill="#fff1d6" opacity=".2"/>`;
    // four animals in danger, right half, 2x2
    const cells = [[790, 300, 128], [1100, 300, 128], [790, 590, 128], [1100, 590, 128]];
    if (o.cells) { o.cells.forEach((k, i) => { const [cx, cy, r] = cells[i]; g += dangerRing(...cells[i]) + (typeof k === 'string' ? CELL[k](cx, cy) : imgCell(k, cx, cy, r, i)); }); }
    else {
    g += dangerRing(...cells[0]) + bandar({ x: 790, y: 405, s: .95, pose: 'sit', angry: 1, flip: -1, item: 'glasses', t: .2 });
    g += dangerRing(...cells[1]) + gaay({ x: 1105, y: 380, s: .29, pose: 'sit', flip: -1, moo: 1, t: .2 });
    g += dangerRing(...cells[2]) + cat({ x: 790, y: 690, s: 1.25, pose: 'sit', flip: -1, meow: 1, wide: 1, t: .3 });
    g += dangerRing(...cells[3]) + chidiya({ x: 1100, y: 665, s: 2.0, pose: 'stand', pant: 1, t: .05, rot: -10 }); }
    g += lightPool(290, 712, 300, 50, .9) + susuT(290, 905, .86);
    g += `<g transform="translate(940,92) rotate(-3)">${T(0, 0, 92, 'SAARE EPISODES', { fill: C.red, stroke: '#fff', sw: 13, shadow: '#000' })}</g>`;
    g += `<g transform="translate(160,92) rotate(-6)"><rect x="-140" y="-52" width="280" height="104" rx="22" fill="${C.gold}" stroke="#000" stroke-width="8"/>${T(0, 22, 62, `${o.n} EPISODES`, { fill: '#000', sw: 0, ls: 2 })}</g>`;
    return [w, h, g]; },
  hook: (o) => { const w = 1920, h = 1080; return [w, h, `<g transform="translate(960,150) rotate(-3)">${T(0, 0, 150, o.txt, { fill: C.gold, stroke: '#000', sw: 16, shadow: C.red, ls: 3 })}</g>`]; },
  badge: () => { const w = 560, h = 120; return [w, h, `<g transform="translate(280,60)"><rect x="-268" y="-46" width="536" height="92" rx="46" fill="${C.red}" stroke="#fff" stroke-width="6" opacity=".92"/>${crown(-232, -44, .32)}${T(18, 16, 46, 'SUSUMAN • SAARE EPISODES', { fill: '#fff', stroke: '#000', sw: 6, ls: 1 })}</g>`]; },
  ep: (o) => { const w = 300, h = 100; return [w, h, `<g transform="translate(150,50) rotate(-4)"><rect x="-130" y="-38" width="260" height="76" rx="18" fill="${C.gold}" stroke="#000" stroke-width="6"/>${T(0, 16, 48, `EPISODE ${o.ep}`, { fill: '#000', sw: 0, ls: 2 })}</g>`]; },
};
window.drawComp9 = (id, o = {}) => { const [w, h, g] = COMP9[id](o); const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.innerHTML = defs() + skyDefs + skyDefsHot + melaDefs + gapDefs + depthDefsW() + g; const bgc = id === 'thumb' ? '#000' : 'transparent'; document.body.style.background = bgc; document.documentElement.style.background = bgc; return [w, h]; };
