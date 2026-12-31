function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 27 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), the bhaalu (roaring, wearing Basim's red cap) big on the RIGHT
// with Basim climbing over the green railing in front of it; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function dangerT(x, y, s, bo = 0) {   // x, y = the railing foot under Basim
  let g = `<circle cx="${x + 60 * s}" cy="${y - 520 * s}" r="${380 * s}" fill="#ff3b30" opacity=".3"/>`;
  g += bhaalu27(x + 260 * s, y - 330 * s, 1.55 * s, .3, { mode: 'peer', flip: -1, roar: 1, cap: 1 });
  g += `<g transform="translate(${x - 420 * s},${y - 250 * s}) scale(${s})"><rect x="0" y="0" width="900" height="30" rx="14" fill="#2f8a5a" stroke="${C.ink}" stroke-width="7"/><rect x="0" y="110" width="900" height="24" rx="12" fill="#2f8a5a" stroke="${C.ink}" stroke-width="6"/>${[...Array(8)].map((_, i) => `<rect x="${20 + i * 120}" y="0" width="22" height="230" fill="#2f8a5a" stroke="${C.ink}" stroke-width="5"/>`).join('')}</g>`;
  g += basim({ x: x - 250 * s, y: y + 60 * s, s: SKR * 1.2 * s, t: 0, move: 'scared', mt: .3, yaw: .45, expr: 'scared' });
  g += `<g transform="translate(${x + 330 * s},${y - 760 * s}) scale(${s})">${burst(0, 0, 120, '#fff', 'GRRR!', 50, 8, 1)}</g>`;
  return g;
}
const TH27 = {
  ep27_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += dangerT(700, 1260, .95);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 210, 'BHAALU', { shadow: '#000', sw: 16 })}${T(0, 210, 230, 'ALERT!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 27');
    return g; }],
  ep27_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += dangerT(930, 690, .66);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(600,120) rotate(-4)">${T(-10, 0, 130, 'BHAALU', { shadow: '#000', sw: 13 })}${T(10, 135, 146, 'ALERT!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(560, 650, 'EP 27', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH27[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
