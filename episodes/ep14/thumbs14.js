function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 14 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), DADA ABU trapped in his red razai with a swarm of
// madhumakhiyaan and the torn chhatta big on the RIGHT; 2 bold Roman words; bright yellow rays.
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
function beeCloud(cx, cy, R, n, s, seed) { let g = ''; for (let i = 0; i < n; i++) { const a = hs(i + seed) * 6.28, r = R * (.62 + .38 * hs(i * 3 + seed + 1)); g += bee(cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * .8, s * (.8 + .5 * hs(i + 9)), .1 * i, i, hs(i + 4) > .5 ? 10 : 170); } return g; }
const TH14 = {
  ep14_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += chhatta(860, 520, 1.15, 26, { thread: 90, broken: 1 });
    g += dadaAbu({ x: 800, y: 1420, s: 1.25, t: .3, move: 'scared', mt: .3, yaw: -.3, expr: 'scared' }) + razai(800, 1300, 1.05, .2, { wob: 1, up: .5 });
    g += beeCloud(800, 860, 330, 30, 1.7, 3);
    g += liftShadow(300, 1840, 220, 160, { dx: -50, skew: 35 }) + lightPool(300, 1810, 420, 100, .9) + susuT(300, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 190, 'CHHATTA', { shadow: '#000', sw: 16 })}${T(0, 190, 200, 'TOOTA!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1560, 'EP 14');
    return g; }],
  ep14_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += chhatta(1150, 40, .75, 26, { thread: 40, broken: 1 });
    g += dadaAbu({ x: 990, y: 790, s: .8, t: .3, move: 'scared', mt: .3, yaw: -.3, expr: 'scared' }) + razai(990, 700, .68, .2, { wob: 1, up: .5 });
    g += beeCloud(990, 300, 230, 24, 1.1, 3);
    g += lightPool(270, 712, 280, 50, .9) + susuT(270, 840, .72);
    g += `<g transform="translate(470,110) rotate(-4)">${T(-40, 0, 116, 'CHHATTA', { shadow: '#000', sw: 13 })}${T(0, 118, 120, 'TOOTA!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1180, 660, 'EP 14', .75);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH14[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + depthDefsW() + f(); return [w, h]; };
