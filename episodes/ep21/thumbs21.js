function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 21 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), the stuck glass lift with Dadi + Basim scared big on
// the RIGHT, hanging between two floor slabs with a dark gap below; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function liftT(x, y, s) {   // x, y = cabin floor centre
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<rect x="-330" y="-1400" width="660" height="2000" fill="#3b3f47" stroke="${C.ink}" stroke-width="10"/><path d="M-300,-1400 V600 M300,-1400 V600" stroke="#1a1c20" stroke-width="22"/><path d="M-90,-1400 V-760 M90,-1400 V-760" stroke="#999" stroke-width="12"/>`;
  g += `<rect x="-420" y="-1100" width="840" height="70" fill="#8d99a6" stroke="${C.ink}" stroke-width="8"/><rect x="-420" y="300" width="840" height="70" fill="#8d99a6" stroke="${C.ink}" stroke-width="8"/>`;
  g += `<rect x="-290" y="-780" width="580" height="820" rx="22" fill="url(#steelG)" stroke="${C.ink}" stroke-width="10"/><rect x="-255" y="-745" width="510" height="760" rx="10" fill="#f6e7c6"/>`;
  g += `<circle cx="0" cy="-700" r="34" fill="#fffbe0"/><circle cx="0" cy="-700" r="200" fill="url(#lampG)" opacity=".7"/>`;
  g += dadi({ x: -110, y: 10, s: SKR * 1.05, t: .3, move: 'scared', mt: .3, yaw: .2, expr: 'scared' }) + basim({ x: 130, y: 10, s: SKR * 1.05, t: .3, move: 'shout', mt: .3, yaw: -.2, expr: 'shout' });
  g += `<rect x="-255" y="-745" width="510" height="760" fill="url(#glassG)"/><rect x="-300" y="20" width="600" height="40" fill="#4a525b" stroke="${C.ink}" stroke-width="8"/>`;
  g += `<g transform="translate(240,-560)"><circle r="40" fill="#ffd200" stroke="${C.ink}" stroke-width="7"/><path d="M-14,10 q14,-44 28,0 z" fill="#333"/></g>`;
  return g + '</g>';
}
const TH21 = {
  ep21_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += liftT(760, 1520, .78);
    g += `<circle cx="280" cy="1450" r="460" fill="url(#susG)"/>` + susuT(280, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 210, 'LIFT', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'RUKI!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 21');
    return g; }],
  ep21_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += liftT(990, 600, .56);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(560,130) rotate(-4)">${T(-40, 0, 130, 'LIFT', { shadow: '#000', sw: 13 })}${T(0, 130, 136, 'RUKI!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1190, 650, 'EP 21', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH21[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + fogDefs + mallDefs + depthDefsW() + f(); return [w, h]; };
