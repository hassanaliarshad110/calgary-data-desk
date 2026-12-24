function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 24 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), Dada Abu asleep under his razai on the RIGHT with the coal
// angeethi glowing and grey smoke pouring round him; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function dangerT(x, y, s) {   // x = Dada Abu centre, y = the charpai seat line
  let g = `<g transform="translate(${x - 260 * s},${y}) scale(${s})"><rect x="0" y="0" width="520" height="44" rx="10" fill="#b07a46" stroke="${C.ink}" stroke-width="7"/><rect x="10" y="40" width="30" height="150" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/><rect x="480" y="40" width="30" height="150" fill="#8a5a32" stroke="${C.ink}" stroke-width="6"/></g>`;
  g += dadaAbu({ x, y: y + 12 * s, s: 1.3 * s, t: 0, move: 'sit', mt: 5, yaw: -.3, expr: 'sleepy', pose: q => { q.head.roll = .25; q.head.pitch = .3; } });
  g += razai(x + 10 * s, y - 20 * s, .8 * s, 0, {});
  g += angeethi(x + 330 * s, y + 200 * s, 1.15 * s, .3, { flare: .5 });
  g += `<g filter="url(#smk)">` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${x + (-300 + i * 95) * s}" cy="${y - (820 - 60 * Math.sin(i * 1.7)) * s}" r="${(110 + 30 * Math.sin(i * 2.1)) * s}" fill="#7d818e" opacity=".75"/>`).join('') + `</g>`;
  g += [0, 1, 2, 3, 4].map(i => `<circle cx="${x + (-220 + i * 120) * s}" cy="${y - (700 + 40 * Math.cos(i * 1.3)) * s}" r="${(70 + 20 * Math.sin(i)) * s}" fill="#9a9eaa" stroke="${C.ink}" stroke-width="${5 * s}" opacity=".9"/>`).join('');
  g += T(x + 130 * s, y - 520 * s, 70 * s, 'z z z', { fill: '#fff', sw: 8 * s });
  return g;
}
const TH24 = {
  ep24_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += dangerT(760, 1420, 1.0);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 190, 'ANGEETHI', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'DHUAN!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 24');
    return g; }],
  ep24_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += dangerT(960, 520, .6);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(600,130) rotate(-4)">${T(-10, 0, 120, 'ANGEETHI', { shadow: '#000', sw: 13 })}${T(10, 130, 136, 'DHUAN!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(575, 650, 'EP 24', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH24[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
