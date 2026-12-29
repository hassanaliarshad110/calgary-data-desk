function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 26 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), the whistling pressure cooker big on the RIGHT
// (steam jets, bulging lid, blue flame) with Sakina scared beside it; 2 bold Roman words; bright yellow rays (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function dangerT(x, y, s, so = 470) {   // x, y = the cooker base
  let g = `<g transform="translate(${x},${y + 40 * s}) scale(${s})"><rect x="-330" y="-30" width="660" height="70" rx="12" fill="#333a40" stroke="${C.ink}" stroke-width="8"/>${[...Array(12)].map((_, i) => { const fx = -150 + i * 27, h = 46 + 18 * Math.sin(i * 2); return `<path d="M${fx - 10},-30 Q${fx},${-30 - h} ${fx + 10},-30Z" fill="${i % 2 ? '#3ea0ff' : '#7fd0ff'}"/>`; }).join('')}</g>`;
  g += cooker2(x, y, 1.25 * s, .2, { whistle: 1, bulge: .95 });
  g += steamJet2(x, y - 420 * s, 1.5 * s, .35, 1);
  g = `<circle cx="${x}" cy="${y - 200 * s}" r="${330 * s}" fill="#ff3b30" opacity=".35"/>` + g;
  g += sakina({ x: x + so * s, y: y + 120 * s, s: SKR * 1.15 * s, t: 0, move: 'scared', mt: .3, yaw: -.7, expr: 'scared' });
  g += `<g transform="translate(${x + 230 * s},${y - 640 * s}) scale(${s})">${burst(0, 0, 120, '#fff', 'SEETI!', 46, 8, 1)}</g>`;
  return g;
}
const TH26 = {
  ep26_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += dangerT(640, 1180, .9, 330);
    g += `<circle cx="270" cy="1450" r="460" fill="url(#susG)"/>` + susuT(270, 1770, 1.02);
    g += `<g transform="translate(540,270) rotate(-4)">${T(0, 0, 210, 'COOKER', { shadow: '#000', sw: 16 })}${T(0, 210, 230, 'ALERT!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 26');
    return g; }],
  ep26_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += dangerT(900, 600, .62);
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(600,120) rotate(-4)">${T(-10, 0, 130, 'COOKER', { shadow: '#000', sw: 13 })}${T(10, 135, 146, 'ALERT!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(560, 650, 'EP 26', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH26[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = DEFS() + depthDefsW() + f(); return [w, h]; };
