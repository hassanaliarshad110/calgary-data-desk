function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 16 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), BASIM in the tipping kashti at the jharna big on the RIGHT;
// 2 bold Roman words; bright yellow rays + a simple blue water band (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function waterT(x0, y0, w, h, t) {
  let g = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#3f8fc8"/><rect x="${x0}" y="${y0}" width="${w}" height="40" fill="#7cc0ea" opacity=".7"/>`;
  for (let i = 0; i < 14; i++) { const y = y0 + 60 + (i % 5) * (h - 80) / 5, x = x0 + ((i * 197) % w); g += `<path d="M${x},${y} q30,-12 60,0 q30,12 60,0" stroke="#d6efff" stroke-width="7" fill="none" opacity=".8"/>`; }
  return g;
}
function fallT(x, y0, h, s) { let g = ''; for (let k = 0; k < 16; k++) { const y = y0 + k * h / 16; g += `<path d="M${x},${y} q${40 * s},${10 * s} ${90 * s},${60 * s}" stroke="#fff" stroke-width="${12 * s}" fill="none" stroke-linecap="round"/>`; } for (let k = 0; k < 10; k++) g += `<circle cx="${x + (60 + 60 * hs(k)) * s}" cy="${y0 + hs(k + 3) * h}" r="${(14 + 20 * hs(k + 5)) * s}" fill="#fff" opacity=".8"/>`; return g; }
const boatT = (x, y, s, rot) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">` + kashti16(0, 0, 1, 0, .3, { who: basim({ x: 10, y: 20, s: .95, t: .3, move: 'scared', mt: .3, yaw: -.2, expr: 'scared' }), bob: 0 }) + '</g>';
const TH16 = {
  ep16_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += waterT(-20, 1180, 1120, 760, .3) + fallT(860, 1180, 760, 1.4);
    g += boatT(720, 1260, 1.35, 22);
    g += liftShadow(300, 1840, 220, 160, { dx: -50, skew: 35 }) + lightPool(300, 1810, 420, 100, .9) + susuT(300, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 190, 'KASHTI', { shadow: '#000', sw: 16 })}${T(0, 190, 200, 'BACHAO!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1560, 'EP 16');
    return g; }],
  ep16_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += waterT(-20, 500, 1320, 240, .3) + fallT(1160, 500, 230, .9);
    g += boatT(920, 520, .95, 20);
    g += lightPool(270, 712, 280, 50, .9) + susuT(270, 840, .72);
    g += `<g transform="translate(470,110) rotate(-4)">${T(-40, 0, 116, 'KASHTI', { shadow: '#000', sw: 13 })}${T(0, 118, 120, 'BACHAO!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1180, 660, 'EP 16', .75);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH16[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + riverDefs + depthDefsW() + f(); return [w, h]; };
