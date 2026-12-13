function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 19 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), CHAMELI the bakri with the blue HOMEWORK copy in her mouth
// on top of a toppling matka pyramid big on the RIGHT, matkas flying; 2 bold Roman words; bright yellow rays + a simple lane band (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
const laneT = (x0, y0, w, h) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#e3cfa6"/><rect x="${x0}" y="${y0}" width="${w}" height="18" fill="#8d8d93"/>` + [...Array(8)].map((_, i) => `<path d="M${x0 + i * w / 8},${y0 + 20} l-60,${h}" stroke="#c6ad84" stroke-width="5"/>`).join('');
const pileT = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">` + matkaThela({ x: 0, y: 0, s: 1, ang: -10, t: .3, hide: [9, 8], wob: 1, goat: `<g transform="translate(-20,-400) rotate(-14)">${bakri({ x: 0, y: 0, s: 1.25, t: .3, pose: 'jump', copy: 1, mood: 'scared', bleat: .8 })}</g>` }) + matkaSvg(-260, -720, 1, -40, 1) + matkaSvg(260, -680, 1, 35, 2) + `</g>`;
const TH19 = {
  ep19_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += laneT(-20, 1480, 1120, 460);
    g += pileT(760, 1560, 1.0);
    g += liftShadow(280, 1840, 220, 160, { dx: -50, skew: 35 }) + lightPool(280, 1810, 420, 100, .9) + susuT(280, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 200, 'BAKRI', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'CHOR!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 19');
    return g; }],
  ep19_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += laneT(-20, 600, 1320, 140);
    g += pileT(960, 680, .72);
    g += lightPool(260, 712, 280, 50, .9) + susuT(260, 840, .72);
    g += `<g transform="translate(560,120) rotate(-4)">${T(-30, 0, 124, 'BAKRI', { shadow: '#000', sw: 13 })}${T(0, 124, 128, 'CHOR!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1190, 670, 'EP 19', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH19[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + depthDefsW() + f(); return [w, h]; };
