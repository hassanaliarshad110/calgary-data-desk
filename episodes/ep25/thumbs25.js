function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 25 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), Basim on his runaway cycle (brakes gone) big on the
// RIGHT, tilted down a slope with speed lines + dust; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function dangerT(x, y, s) {   // x, y = the cycle's ground point
  const a = 14;
  let g = `<g transform="translate(${x},${y}) rotate(${a})"><path d="M-700,40 L700,40 L700,120 L-700,120Z" fill="#dcc7a2" stroke="${C.ink}" stroke-width="6"/></g>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${x - (480 + i * 30) * s},${y - (90 + i * 70) * s} l${-260 * s},${-60 * s}" stroke="#fff" stroke-width="${16 * s}" stroke-linecap="round" opacity=".9"/>`;
  g += `<g transform="rotate(${a} ${x} ${y})">` + cycle20(x, y, 1.45 * s, 0, 0, 1.2, { can: 0 }) + basim({ x: x - 26 * s, y: y - 120 * s, s: SKR * 1.62 * s, t: 0, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: 'scared', pose: q => { q.armL.sw = 1.15; q.armL.el = .35; q.armR.sw = 2.7; q.armR.el = .25; q.legL.sw = 1.45; q.legR.sw = .95; q.legL.kn = 1.0; q.legR.kn = 1.4; } }) + '</g>';
  g += dust(x - 160 * s, y + 20 * s, .8, 7, 130 * s);
  g += `<g transform="translate(${x + 330 * s},${y - 760 * s}) scale(${s})">${burst(0, 0, 110, '#fff', '!!', 90, 8, 1)}</g>`;
  return g;
}
const TH25 = {
  ep25_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += dangerT(730, 1330, .95);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 210, 'BRAKE', { shadow: '#000', sw: 16 })}${T(0, 210, 230, 'FAIL!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 25');
    return g; }],
  ep25_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += dangerT(960, 560, .58);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(610,120) rotate(-4)">${T(-10, 0, 130, 'BRAKE', { shadow: '#000', sw: 13 })}${T(10, 135, 146, 'FAIL!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(575, 650, 'EP 25', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH25[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
