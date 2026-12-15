function rays(cx, cy, n, c1, c2, R = 2600) { let g = ''; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + .5) / n * Math.PI * 2; g += `<path d="M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z" fill="${i % 2 ? c1 : c2}"/>`; } return g; }
function logo(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-330" y="20" width="660" height="34" rx="17" fill="${C.red}" transform="skewX(-20)"/>${T(0, 30, 120, 'SUSUMAN', { shadow: C.red, sw: 12, ls: 4 })}${crown(-250, -70, .6)}</g>`; }
function badge(x, y, txt, s = 1) { return `<g transform="translate(${x},${y}) scale(${s}) rotate(-6)"><rect x="-110" y="-46" width="220" height="92" rx="20" fill="${C.gold}" stroke="#000" stroke-width="7"/>${T(0, 22, 64, txt, { fill: '#000', sw: 0, ls: 2 })}</g>`; }
// Episode 20 thumbnails (rule 6): Susuman big on the LEFT (same pose + crown every time), Dada Abu on his cycle tipping over the OPEN GUTTER big on
// the RIGHT, gold glow through a fog band; 2 bold Roman words; bright yellow rays + a simple road band (no small text).
const susuT = (x, y, s) => susu({ x, y, s, t: .4, power: 1, cape: 1, crown: 1, shades: 1, armL: 150, armR: 150, mouth: 'grin', tilt: -3 });
const roadT = (x0, y0, w, h) => `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#6b6d74"/><rect x="${x0}" y="${y0}" width="${w}" height="18" fill="#8d8d93"/>` + [...Array(7)].map((_, i) => `<path d="M${x0 + 80 + i * w / 7},${y0 + 24} l-70,${h}" stroke="#f4f1e6" stroke-width="34" opacity=".85"/>`).join('');
function dadaT(x, y, s) {
  let g = `<ellipse cx="${x + 120 * s}" cy="${y + 8 * s}" rx="${170 * s}" ry="${44 * s}" fill="#8d8f96" stroke="${C.ink}" stroke-width="${6 * s}"/><ellipse cx="${x + 120 * s}" cy="${y + 12 * s}" rx="${150 * s}" ry="${36 * s}" fill="#0d0d10"/>`;
  g += `<g transform="rotate(22 ${x} ${y})">` + cycle20(x, y, 1.1 * s, .3, 0, .4, { front: 1 }) + dadaAbu({ x: x - 25 * s, y: y - 96 * s, s: SKR * 1.26 * s, t: .3, move: 'sit', mt: 5, yaw: Math.PI / 2 * .62, expr: 'scared',
    pose: q => { q.armL.sw = q.armR.sw = 2.3; q.armL.el = q.armR.el = .2; q.legL.sw = q.legR.sw = 1.2; q.legL.kn = q.legR.kn = 1.2; } }) + '</g>';
  return g;
}
const fogT = (w, y, h) => [...Array(6)].map((_, i) => `<ellipse cx="${(i + .5) * w / 6}" cy="${y + (i % 2) * h * .3}" rx="${w / 4}" ry="${h}" fill="url(#fogB)" opacity=".75"/>`).join('');
const TH20 = {
  ep20_v: [1080, 1920, () => {
    let g = `<rect width="1080" height="1920" fill="#ffcf3a"/>` + rays(540, 900, 24, '#ffb02e', '#ffd75e');
    g += fogT(1080, 1180, 220) + roadT(-20, 1480, 1120, 460);
    g += dadaT(700, 1560, 1.0) + `<circle cx="830" cy="1590" r="200" fill="none" stroke="${C.red}" stroke-width="14"/>`;
    g += liftShadow(280, 1840, 220, 160, { dx: -50, skew: 35 }) + `<circle cx="280" cy="1450" r="460" fill="url(#susG)"/>` + susuT(280, 1770, 1.05);
    g += `<g transform="translate(540,300) rotate(-4)">${T(0, 0, 200, 'DHUND', { shadow: '#000', sw: 16 })}${T(0, 200, 210, 'GADDHA!', { fill: C.red, stroke: '#fff', sw: 18, shadow: '#000' })}</g>`;
    g += logo(540, 1855, .9) + badge(930, 1700, 'EP 20');
    return g; }],
  ep20_h: [1280, 720, () => {
    let g = `<rect width="1280" height="720" fill="#ffcf3a"/>` + rays(640, 330, 24, '#ffb02e', '#ffd75e');
    g += fogT(1280, 470, 110) + roadT(-20, 600, 1320, 140);
    g += dadaT(930, 650, .66) + `<circle cx="1010" cy="668" r="130" fill="none" stroke="${C.red}" stroke-width="10"/>`;
    g += `<circle cx="260" cy="520" r="330" fill="url(#susG)"/>` + susuT(260, 840, .72);
    g += `<g transform="translate(600,120) rotate(-4)">${T(-30, 0, 124, 'DHUND', { shadow: '#000', sw: 13 })}${T(0, 124, 128, 'GADDHA!', { fill: C.red, stroke: '#fff', sw: 15, shadow: '#000' })}</g>`;
    g += badge(1190, 90, 'EP 20', .7);
    return g; }],
};
window.drawThumb = id => { const [w, h, f] = TH20[id]; const s = document.getElementById('s'); s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.innerHTML = defs() + skyDefs + skyDefs2 + melaDefs + fogDefs + depthDefsW() + f(); return [w, h]; };
