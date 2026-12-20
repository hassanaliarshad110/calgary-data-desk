function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 22 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), the flying diary page "QASIM = SUSUMAN!" about to land
// in front of a surprised Mama big on the RIGHT; 2 bold Roman words; bright yellow rays, wind swirls (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function diaryT(x, y, s) {   // x = Mama centre, y = her feet origin
  let g = ammi({ x: x + 30 * s, y, s: 1.35 * s, look: [-13, -12], brow: 1, mouth: 'open', phone: 0, tilt: -7, t: 0 });


  return g + page22(x - 30 * s, y - 800 * s, 1.42 * s, -9, 0, { flat: 1 });
}
const TH22 = {
  ep22_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += diaryT(740, 1560, 1.0);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 210, 'RAAZ', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'UDDA!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 22');
    return g; }],
  ep22_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += diaryT(985, 745, .76);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(545,130) rotate(-4)">${T(-10, 0, 130, 'RAAZ', { shadow: '#000', sw: 13 })}${T(10, 130, 136, 'UDDA!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(575, 650, 'EP 22', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH22[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
