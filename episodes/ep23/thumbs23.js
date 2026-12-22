function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 23 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), Basim in danger big on the RIGHT: Baba's tiffin swinging on the
// pulley rope above him and bricks tumbling off a plank; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function dangerT(x, y, s) {   // x = Basim centre, y = his feet
  let g = `<path d="M${x + 120 * s},${y - 1700 * s} L${x + 170 * s},${y - 1330 * s}" stroke="#e9cf98" stroke-width="${14 * s}"/>`;
  g += tiffin23(x + 170 * s, y - 1290 * s, 1.75 * s, 12, .3, { tiers: 3, open: .7, drip: 1 });
  g += brick23(x - 170 * s, y - 900 * s, 1.6 * s, 40) + brick23(x - 40 * s, y - 1010 * s, 1.6 * s, -25) + brick23(x - 260 * s, y - 1060 * s, 1.6 * s, 70);
  g += [0, 1, 2].map(i => `<path d="M${x + (-210 + i * 90) * s},${y - (1160 - i * 40) * s} v${-70 * s}" stroke="#fff" stroke-width="${10 * s}" stroke-linecap="round" opacity=".8"/>`).join('');
  g += basim({ x, y, s: 1.55 * s, t: 0, move: 'scared', mt: .4, yaw: -.15, expr: 'scared' });
  return g;
}
const TH23 = {
  ep23_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += dangerT(790, 1640, 1.0);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 210, 'TIFFIN', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'UDA!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 23');
    return g; }],
  ep23_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += dangerT(980, 790, .62);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(560,130) rotate(-4)">${T(-10, 0, 130, 'TIFFIN', { shadow: '#000', sw: 13 })}${T(10, 130, 136, 'UDA!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(575, 650, 'EP 23', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH23[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
