function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 13 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), DADI on the broken top step of the stairs big on the RIGHT,
// the snapped jangla, her blue sandook tipping and old photos flying; 2 bold Roman words; bright yellow rays.
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function stairT(x, y, s) {   // a chunky staircase going up to the left, top step at (x, y)
  let p = `M${x},${y}`, g = '';
  const n = 6, sw = 90, sh = 70;
  for (let i = 0; i < n; i++) p += ` v${sh} h${sw}`;
  p += ` V${y + 900} H${x - 60} V${y}Z`;
  g += `<path d="${p}" fill="#e2d2bd" stroke="${C.ink}" stroke-width="7"/>`;
  for (let i = 0; i < n; i++) g += `<rect x="${x + i * sw}" y="${y + i * sh}" width="${sw}" height="10" fill="#b9a68e"/>`;
  g += `<g transform="translate(${x + 70},${y - 110}) rotate(28)"><path d="M0,0 h260" stroke="#a87a3e" stroke-width="18" stroke-linecap="round"/><rect x="40" y="0" width="16" height="120" fill="#8a5a32" stroke="${C.ink}" stroke-width="4"/></g>`;
  g += `<path d="M${x + 340},${y + 160} l-30,-40 l20,10 l-10,-36" stroke="#a87a3e" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  return `<g transform="scale(${s}) translate(${x * (1 / s - 1)},${y * (1 / s - 1)})">${g}</g>`;
}
const TH13 = {
  ep13_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += stairT(610, 1270, 1.2);
    g += dadi({ x: 800, y: 1280, s: 1.0, t: .3, move: 'scared', mt: .3, yaw: -.3, expr: 'scared' });
    g += sandook(970, 1470, 1.2, 24, .5) + photo(980, 760, 1.7, -18, 0) + photo(990, 1000, 1.4, 14, 4) + photo(640, 700, 1.3, 8, 1);
    g += liftShadow(300, 1840, 220, 160, { dx: -50, skew: 35 }) + lightPool(300, 1810, 420, 100, .9) + susuT(300, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 200, 'DADI', { shadow: '#000', sw: 16 })}${T(0, 200, 200, 'BACHAO!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1560, 'EP 13');
    return g; }],
  ep13_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += stairT(800, 520, .9);
    g += dadi({ x: 960, y: 528, s: .62, t: .3, move: 'scared', mt: .3, yaw: -.3, expr: 'scared' });
    g += sandook(1130, 660, .8, 24, .5) + photo(1170, 230, 1.2, -18, 0) + photo(1220, 400, 1.0, 14, 4) + photo(760, 230, .95, 8, 1);
    g += lightPool(270, 712, 280, 50, .9) + susuT(270, 840, .72);
    g += `<g transform="translate(430,110) rotate(-4)">${T(-80, 0, 120, 'DADI', { shadow: '#000', sw: 13 })}${T(0, 120, 120, 'BACHAO!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1180, 660, 'EP 13', .75);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH13[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + depthDefsW() + f(); return [w, h]; };
