// ===== "I've Got It: The Donkey That Ate Promises" — Rumi's Voice (Mathnawi Book II, "The Sufi and the unfaithful
// servant", tr. R. A. Nicholson 1926). Evening Short, Dec 12 2026.
// New for this episode: an old DONKEY silhouette rig (walk / droop / kneel-fall / saddle / eat), a lantern-lit SUFI LODGE
// courtyard with pointed arches, a plank STABLE with moonbeams through the slats and a manger, a DAWN road, instruction
// ICONS (barley bowl, wobbling tooth, curry-comb) swatted away, a sleeper on a mat with a DREAM CLOUD (wolf vs donkey),
// a midnight DESK with an empty slide deck and a group chat, a phone "Can I see it?" exchange, a full manger at the end.
const SG = { ink: '#03050A', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', amber: '#FFB45A', red: '#E2503A',
  wall: '#0C1422', wall2: '#16223A', wood: '#1E140C', wood2: '#33231488', straw: '#C9A25A', parch: '#EADBB8' };
const STORY_CHIP = 'Rumi · Masnavi, Book II';

// ---------- rigs
function dleg(lx, top, bot, w0, w1) { return poly([lx - w0 / 2, top, lx + w0 / 2, top, lx + w1 / 2 + 3, bot - 16, lx + w1 / 2 + 9, bot, lx - w1 / 2, bot]); }
function donkey(x, y, s, t, o = {}) { // old donkey facing right, origin = ground under body, ~430 px tall incl. ears at s=1
  const kn = o.kneel || 0, hd = o.droop ?? 0.25, ph = o.walk;
  withT(x, y, s, 0, () => { if (o.f === -1) ctx.scale(-1, 1);
    const br = Math.sin(t * 1.4) * 2.5;
    const parts = [];
    // back legs (fixed)
    [[-118, 0], [-78, 1]].forEach(([lx, i]) => { const sw = ph != null ? Math.sin(ph + i * Math.PI) * 16 : 0; parts.push(dleg(lx + sw * 0.3, -170, 0, 34, 20)); });
    ctx.save();
    // body pivots forward around the back hip when kneeling
    const body = [];
    body.push(ell(-10, -205 + br, 160, 72, 0.02));                                   // barrel
    body.push(ell(-128, -218 + br, 56, 58));                                         // rump
    [[92, 0], [128, 1]].forEach(([lx, i]) => { const sw = ph != null ? Math.sin(ph + i * Math.PI + 0.6) * 18 : 0; const bot = lerp(0, -40, kn) + kn * 0; body.push(dleg(lx + sw * 0.3, -170, -170 + lerp(170, 70, kn), 34, 20)); });
    // neck + head (droop = head lowered)
    const na = lerp(-0.85, -0.15, hd);
    const hx = 120 + Math.cos(na) * 150, hy = -235 + br + Math.sin(na) * 150;
    const nk = new Path2D(); nk.moveTo(70, -250 + br); nk.lineTo(130, -270 + br); nk.lineTo(hx + 20, hy - 30); nk.lineTo(hx + 30, hy + 34); nk.lineTo(150, -170 + br); nk.closePath(); body.push(nk);
    const hr = lerp(0.55, 1.25, hd);
    const head = new Path2D(); head.ellipse(hx + Math.cos(hr) * 62, hy + Math.sin(hr) * 62, 84, 40, hr, 0, 6.2832); body.push(head);
    body.push(ell(hx + Math.cos(hr) * 120, hy + Math.sin(hr) * 120, 34, 32, hr));       // muzzle
    const ea = hr - 2.1 - (o.earsDown || 0) * 0.7 + Math.sin(t * 1.1) * 0.05;
    [[0, 0], [14, 0.25]].forEach(([dx, da]) => { const e = new Path2D(); const ex = hx - 6 + dx, ey = hy - 18; e.ellipse(ex + Math.cos(ea + da) * 62, ey + Math.sin(ea + da) * 62, 66, 15, ea + da, 0, 6.2832); body.push(e); });
    const tl = new Path2D(); tl.moveTo(-178, -236 + br); tl.quadraticCurveTo(-205, -170, -200 + Math.sin(t * 1.7) * 8, -105); body.push({ s: tl, w: 10 }); body.push(ell(-200 + Math.sin(t * 1.7) * 8, -98, 12, 24));
    rimDraw(parts, o.rim || 'rgba(127,224,220,0.8)', o.rimA ?? 0.85, o.off || [6, -5], o.col || '#04060B');
    withT(-118, -170, 1, kn * 0.3, () => { ctx.translate(118, 170);
      rimDraw(body, o.rim || 'rgba(127,224,220,0.8)', o.rimA ?? 0.85, o.off || [6, -5], o.col || '#04060B');
      if (o.saddle) { P(rr(-90, -300 + br, 150, 46, 14), '#2A1A0E', 'rgba(246,210,122,0.6)', 3); P(rr(-70, -262 + br, 110, 90, 10), '#5A2A1A', 'rgba(246,210,122,0.5)', 3); line(-15, -256 + br, -15, -150, '#1A0E06', 6); }
      if (o.eye) { const exx = hx + Math.cos(hr) * 40 - 6, eyy = hy + Math.sin(hr) * 40 - 14; glow(exx, eyy, 18, '#FFE2A0', 0.5 * o.eye); P(ell(exx, eyy, 6, o.tired ? 2 : 5), `rgba(255,226,160,${o.eye})`, null); }
    });
    ctx.restore();
  });
}
function archPath(x, y, w, h) { const p = new Path2D(); p.moveTo(x - w / 2, y); p.lineTo(x - w / 2, y - h * 0.62); p.quadraticCurveTo(x - w / 2, y - h * 0.92, x, y - h); p.quadraticCurveTo(x + w / 2, y - h * 0.92, x + w / 2, y - h * 0.62); p.lineTo(x + w / 2, y); p.closePath(); return p; }
function lodgeWall(t, y, o = {}) { // back wall with pointed arches, warm interiors, hanging lanterns
  P(rr(-400, y - 900, W + 800, 900, 0), grad(y - 900, y, '#0A1220', '#101A2C'), null);
  for (let i = 0; i < 12; i++) line(-400, y - 60 - i * 74, W + 400, y - 60 - i * 74, 'rgba(127,224,220,0.05)', 2);
  (o.arches || [180, 540, 900]).forEach((ax, i) => { const warm = (o.warm ? o.warm[i] : 1);
    const ap = archPath(ax, y, 250, 520); P(archPath(ax, y, 290, 560), '#060A12', null);
    P(ap, grad(y - 520, y, `rgba(255,170,80,${0.55 * warm})`, `rgba(120,60,20,${0.5 * warm})`), null);
    alpha(warm, () => glow(ax, y - 200, 260, '#FFB45A', 0.3 * flick(t + i)));
    ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.35)'; ctx.lineWidth = 4; ctx.stroke(archPath(ax, y, 290, 560)); ctx.restore(); });
  P(rr(-400, y - 940, W + 800, 60, 0), '#060A12', null); line(-400, y - 880, W + 400, y - 880, 'rgba(246,210,122,0.25)', 3);
}
function flagstones(y0, t, o = {}) {
  P(rr(-400, y0, W + 800, H - y0 + 600, 0), grad(y0, H + 200, o.c1 || '#1A2638', o.c2 || '#05080E'), null);
  ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.08)'; ctx.lineWidth = 3;
  for (let i = 1; i < 9; i++) { const yy = y0 + Math.pow(i / 9, 1.6) * (H - y0 + 100); ctx.beginPath(); ctx.moveTo(-400, yy); ctx.lineTo(W + 400, yy); ctx.stroke(); }
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 90, y0); ctx.lineTo(540 + i * 330, H + 100); ctx.stroke(); }
  ctx.restore();
  if (o.glowX != null) alpha(0.6, () => { ctx.save(); ctx.translate(o.glowX, y0 + 120); ctx.scale(1, 0.3); glow(0, 0, 520, '#FFB45A', 0.4); ctx.restore(); });
}
function stableSet(t, o = {}) { // plank wall, slats with moonbeams, straw floor
  fullFill(grad(0, H, '#060A12', '#0C1422'));
  for (let i = 0; i < 9; i++) { const x = -60 + i * 150; P(rr(x, 0, 142, 1500, 0), i % 2 ? '#0E1626' : '#0B1320', null); line(x + 142, 0, x + 142, 1500, 'rgba(0,0,0,0.6)', 8); }
  (o.slats || [260, 560, 860]).forEach((sx, i) => { P(rr(sx, o.sy ?? 470, 26, 480, 4), `rgba(200,225,255,${o.moon ?? 0.85})`, null);
    alpha(o.moon ?? 1, () => beam(sx + 13, (o.sy ?? 470) + 40, 26, sx + 13 + 260, 1500, 340, '190,215,255', 0.16 + 0.03 * Math.sin(t * 0.8 + i))); });
  P(rr(-400, 1380, W + 800, 900, 0), grad(1380, H, '#2A2014', '#07050A'), null);
  for (let i = 0; i < 90; i++) { const xx = rnd(i * 3 + 5) * (W + 100) - 50, yy = 1390 + Math.pow(rnd(i * 7 + 1), 1.3) * 520; const a = rnd(i) * 3; alpha(0.5, () => line(xx, yy, xx + Math.cos(a) * 34, yy + Math.sin(a) * 6, i % 4 ? '#4A3820' : 'rgba(246,210,122,0.5)', 3)); }
}
function manger(x, y, s, fill = 0, o = {}) { withT(x, y, s, 0, () => {
  P(poly([-190, -150, 190, -150, 150, 0, -150, 0]), '#2A1C10', 'rgba(246,210,122,0.45)', 4);
  line(-150, 0, -160, 110, '#1A1008', 16); line(150, 0, 160, 110, '#1A1008', 16);
  if (fill > 0) { glow(0, -170, 220, '#F6D27A', 0.3 * fill); const hp = new Path2D(); hp.moveTo(-180, -150); for (let i = 0; i <= 12; i++) hp.lineTo(-180 + i * 30, -150 - fill * (40 + 30 * Math.sin(i * 1.7))); hp.lineTo(180, -150); hp.closePath(); P(hp, '#C9A25A', null);
    for (let i = 0; i < 40; i++) { const px = -170 + rnd(i) * 340, py = -152 - rnd(i + 9) * 60 * fill; P(ell(px, py, 7, 4, rnd(i + 3) * 3), '#F6D27A', null); } }
  else { alpha(0.5, () => P(rr(-170, -150, 340, 14, 6), 'rgba(0,0,0,0.6)', null)); for (let i = 0; i < 5; i++) line(-120 + i * 60, -146, -100 + i * 60, -138, '#4A3820', 3); }
  if (o.inside) o.inside(); }); }
function barleyBowl(x, y, s) { withT(x, y, s, 0, () => { P(new Path2D('M-70 -10 Q0 70 70 -10 Z'), '#7A5A30', SG.gold, 4); P(ell(0, -12, 70, 18), '#C9A25A', null); for (let i = 0; i < 14; i++) P(ell(-50 + rnd(i) * 100, -16 - rnd(i + 2) * 22, 6, 10, rnd(i + 5) * 3), '#F6D27A', null); }); }
function toothIcon(x, y, s, t, k) { withT(x, y, s, Math.sin(t * 22) * 0.22 * k, () => { P(new Path2D('M-40 -50 Q-48 -80 -20 -80 Q0 -70 20 -80 Q48 -80 40 -50 L32 10 Q26 36 14 10 L0 -16 L-14 10 Q-26 36 -32 10 Z'), '#F4EDE0', SG.gold, 3); }); }
function combIcon(x, y, s) { withT(x, y, s, -0.2, () => { P(rr(-80, -40, 160, 34, 10), '#8A6A3A', SG.gold, 3); for (let i = 0; i < 9; i++) P(rr(-72 + i * 17, -8, 9, 46, 3), '#8A6A3A', null); P(rr(-24, -96, 48, 60, 10), '#5A3A1A', SG.gold, 3); }); }
function iconPlate(x, y, k, fn) { if (k <= 0) return; withT(x, y, back(Math.min(1, k)), 0, () => alpha(clamp(k), () => { P(circ(0, 0, 96), 'rgba(8,12,20,0.82)', SG.gold, 4); glow(0, 0, 140, SG.gold, 0.15); fn(); })); }
function sleeper(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { // robed figure lying on a mat, head to the left
  P(rr(-300, -14, 600, 30, 12), '#3A2414', 'rgba(246,210,122,0.4)', 3);
  P(rr(-270, -60, 90, 46, 20), '#1E2A3A', null);
  const br = Math.sin(t * 1.2) * 4;
  const b = new Path2D(); b.moveTo(-190, -40); b.bezierCurveTo(-120, -110 - br, 120, -120 - br, 240, -60); b.quadraticCurveTo(270, -30, 240, -14); b.lineTo(-190, -14); b.closePath(); P(b, '#04060B', null);
  P(ell(-220, -78, 46, 40), '#04060B', null); P(ell(-236, -104, 52, 26, -0.2), '#04060B', null);
  alpha(0.85, () => { ctx.save(); ctx.strokeStyle = o.rim || SG.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-190, -42); ctx.bezierCurveTo(-120, -112 - br, 120, -122 - br, 240, -62); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-220, -78, 46, 40, 0, -2.6, -0.6); ctx.stroke(); ctx.restore(); });
  for (let i = 0; i < 3; i++) { const zt = (t * 0.6 + i / 3) % 1; alpha(Math.sin(zt * Math.PI) * 0.7, () => txt('z', -200 + zt * 60 + i * 10, -120 - zt * 60, 34 + zt * 24, SG.teal2, 'Montserrat', 900)); }
}); }
function cloud(cx, cy, w, h, k) { const p = new Path2D(); const n = 9; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; const r = 1 + 0.12 * Math.sin(i * 2.3); p.ellipse(cx + Math.cos(a) * w * 0.42 * r, cy + Math.sin(a) * h * 0.38 * r, w * 0.2, h * 0.24, 0, 0, 6.2832); } p.ellipse(cx, cy, w * 0.44, h * 0.4, 0, 0, 6.2832); return p; }
function chatBubble(x, y, w, h, s, mine, k, col) { if (k <= 0) return; withT(x + (mine ? w : 0), y, lerp(0.85, 1, easeOut(k)), 0, () => alpha(clamp(k * 1.6), () => {
  ctx.translate(mine ? -w : 0, 0); P(rr(0, 0, w, h, 26), mine ? (col || '#1F6F6E') : '#24324A', null); txt(s, 26, h / 2 + 2, 34, '#EEF4F8', 'Montserrat', 700, 'left'); })); }

function phoneBig(x, y, s, t, o = {}) { // hand-held phone, screen content by o.screen(w,h)
  withT(x, y, s, o.rot || 0, () => {
    // hand
    const hd = new Path2D(); hd.moveTo(-250, 520); hd.quadraticCurveTo(-260, 260, -210, 120); hd.lineTo(-170, 60); hd.lineTo(-150, 300); hd.lineTo(200, 330); hd.quadraticCurveTo(260, 420, 240, 620); hd.closePath();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 60; P(rr(-230, -470, 460, 920, 56), '#0A0B10', null); ctx.restore();
    P(rr(-230, -470, 460, 920, 56), '#0A0B10', 'rgba(127,224,220,0.45)', 3);
    const sw = 420, sh = 860; ctx.save(); ctx.beginPath(); ctx.roundRect(-sw / 2, -sh / 2, sw, sh, 40); ctx.clip(); ctx.fillStyle = '#0E1420'; ctx.fillRect(-sw / 2, -sh / 2, sw, sh); if (o.screen) withT(-sw / 2, -sh / 2, 1, 0, () => o.screen(sw, sh)); ctx.restore();
    if (!o.noHand) P(hd, '#06070B', null); if (!o.noHand) alpha(0.6, () => { ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.5)'; ctx.lineWidth = 4; ctx.stroke(hd); ctx.restore(); });
    if (o.thumb != null) { const ty = o.thumb; P(ell(110, ty, 52, 74, -0.5), '#06070B', 'rgba(246,210,122,0.5)', 3); }
  });
}
// ---------- scenes
const DRAW = {};
DRAW.sc1 = (t, d) => { // "I've got it." Maybe the most expensive words you'll hear.
  const kg = kw('h1', 'got', 0.25, 0.4), ke = kw('h1', 'expensive', 0.2, 0.5);
  layers([
    { z: 0.02, draw: () => { nightSky(t, { mx: 860, my: 260, mr: 80, seed: 11 }); } },
    { z: 0.2, haze: 0.05, draw: () => { lodgeWall(t, 1480, { arches: [540], warm: [1] }); lantern(250, 620, 0.8, t, 260); lantern(830, 640, 0.75, t + 2, 280); } },
    { z: 0.42, draw: () => { flagstones(1480, t, { glowX: 540 }); robed(540, 1500, 1.05, t, { wave: 1, rim: SG.gold, rimA: 0.9 }); } },
    { z: 0.9, blur: 5, draw: () => { P(rr(-400, 1820, W + 800, 400, 0), '#020408', null); lantern(110, 260, 1.4, t + 4, 360); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, cy: 1000 });
  dust(t, 50, [100, 700, 880, 900], '255,210,150', 2);
  sayBubble(700, 760, Math.max(seg(t, 0.05, 0.35), kg), "I'VE GOT IT.", SG.gold, 70);
  bigText('THE MOST EXPENSIVE', W / 2, 260, 86, '#FFFFFF', ke); bigText('WORDS YOU HEAR', W / 2, 370, 96, SG.gold, ke);
};
DRAW.sc2 = (t, d) => { // In Rumi's Masnavi, a wandering Sufi asks a servant to feed his old donkey.
  const kc = kw('n2', 'masnavi', 0.3, 0.5), ks = kw('n2', 'servant', 0.15, 0.4), kd = kw('n2', 'donkey', 0.2, 0.5);
  const walkX = lerp(-80, 330, ease(seg(t, 0, d * 0.75)));
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 300, my: 300, mr: 90, seed: 21 }) },
    { z: 0.18, haze: 0.06, draw: () => { lodgeWall(t, 1300, {}); lantern(360, 560, 0.6, t, 220); lantern(720, 560, 0.6, t + 1, 220); } },
    { z: 0.4, draw: () => { flagstones(1300, t, { glowX: 760 });
      robed(800, 1440, 0.95, t, { rim: SG.gold, rimA: 0.85 * (0.4 + 0.6 * ks), f: -1 });
      donkey(walkX - 200, 1500, 0.95, t, { walk: t * 5.5, droop: 0.35, rim: 'rgba(127,224,220,0.8)', eye: kd });
      robed(walkX + 40, 1500, 1.0, t, { walk: t * 5.5, staff: 1, rim: 'rgba(127,224,220,0.9)' }); } },
    { z: 0.9, blur: 6, draw: () => { P(rr(-400, 1840, W + 800, 400, 0), '#020408', null); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-20, 20, ease(t / d)), cy: 1100 });
  dust(t, 40, [0, 700, W, 900], '200,220,255', 6);
  chipAt(STORY_CHIP, 300, kc);
};
DRAW.sc3 = (t, d) => { // Wet his barley... his teeth are shaky. Comb his back. / Every time, the servant cuts him off.
  const kb = kw('n3', 'barley', 0.25, 0.4), kt = kw('n3', 'teeth', 0.2, 0.4), kc = kw('n3', 'comb', 0.2, 0.4);
  const kx = act('n4', 0.3) || GT > LINES.n4.start ? kw('n4', 'cuts', 0.1, 0.6) : 0; const kev = kw('n4', 'every', 0.2, 0.5);
  const fly = (k0, i) => [lerp(0, 700 + i * 80, easeIn(kx)), lerp(0, -260 + i * 140, easeIn(kx)), 1 - kx];
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060B16', '#122036')); } },
    { z: 0.15, haze: 0.05, draw: () => { lodgeWall(t, 1360, { arches: [270, 810], warm: [0.5, 1] }); } },
    { z: 0.38, draw: () => { flagstones(1360, t, { glowX: 540 }); donkey(560, 1430, 0.7, t, { droop: 0.45, rim: 'rgba(127,224,220,0.6)', rimA: 0.6, eye: 0.7, tired: 1 }); } },
    { z: 0.6, draw: () => { robed(220, 1700, 1.2, t, { point: lerp(-0.9, -0.5, 0.5 + 0.5 * Math.sin(t * 2.4)), rim: 'rgba(127,224,220,0.9)' });
      robed(880, 1700, 1.2, t, { f: -1, wave: kev > 0 ? 1 : 0.2, rim: SG.gold, rimA: 0.9 }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1100 });
  [[kb, 250, 620, () => barleyBowl(0, 10, 0.9)], [kt, 540, 520, () => toothIcon(0, 20, 0.9, t, 1)], [kc, 830, 620, () => combIcon(0, 20, 0.85)]].forEach(([k, x, y, fn], i) => { const f = fly(k, i); if (f[2] > 0) alpha(f[2], () => iconPlate(x + f[0], y + f[1], k, fn)); if (kx > 0.05 && kx < 0.9) alpha(1 - kx, () => { ctx.save(); ctx.strokeStyle = SG.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 70 + f[0], y - 70 + f[1]); ctx.lineTo(x + 70 + f[0], y + 70 + f[1]); ctx.stroke(); ctx.restore(); }); });
  if (kev > 0) sayBubble(760, 930, kev, 'GOOD GRACIOUS!', SG.gold, 54, true);
};
DRAW.sc4 = (t, d) => { // q1 quote card: the servant's brush-off
  const u = lt('q1');
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#080C16', '#1A1420')); } },
    { z: 0.2, draw: () => { lodgeWall(t, 1900, { arches: [540], warm: [1] }); } },
    { z: 0.45, draw: () => { robed(540, 1880, 1.5, t, { wave: 1, rim: SG.gold, rimA: 0.9, f: -1 }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(2,4,10,0.35)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q1', 0, 'Good gracious! Why this saying overmuch? These things have been my care since long ago.', ["— the servant, in Rumi's Masnavi, Book II", '(tr. Nicholson)'], ['overmuch', 'care', 'long'], { cy: 1060, size: 64, in: -0.4 });
};
DRAW.sc5 = (t, d) => { // Then he walks off... and never gives the stable a thought.
  const kw1 = kw('n5', 'walks', 0.2, 0.5), kn = kw('n5', 'never', 0.1, 0.5); const sx = lerp(460, 860, ease(seg(t, 0.2, d)));
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 560, my: 230, mr: 70, seed: 31 }) },
    { z: 0.2, haze: 0.05, draw: () => { // stable left (dark), lit doorway right with laughing figures
      P(rr(-120, 820, 500, 640, 0), '#0A0E16', null); P(poly([-160, 830, 130, 640, 420, 830]), '#060A12', null); for (let i = 0; i < 5; i++) line(-100 + i * 100, 840, -100 + i * 100, 1460, 'rgba(0,0,0,0.6)', 6);
      P(rr(40, 1060, 200, 400, 6), '#05070C', 'rgba(127,224,220,0.3)', 3); line(40, 1060, 240, 1460, '#0E141E', 8); line(240, 1060, 40, 1460, '#0E141E', 8);
      lantern(300, 1000, 0.5, t, 120); alpha(lerp(0, 0.85, kn), () => { ctx.fillStyle = '#05070C'; ctx.fillRect(220, 950, 160, 160); });
      lodgeWall(t, 1460, { arches: [860], warm: [1] });
      for (let i = 0; i < 3; i++) { const bob = Math.abs(Math.sin(t * 7 + i * 1.3)) * 14; bust(780 + i * 85, 1430 - bob, 0.62, { col: '#160C06', f: i % 2 ? -1 : 1, nod: Math.sin(t * 7 + i) * 0.12 }); } } },
    { z: 0.42, draw: () => { flagstones(1460, t, { glowX: 860 }); robed(sx, 1640, 1.05, t, { walk: t * 6, rim: SG.gold, rimA: 0.85 }); } },
    { z: 0.9, blur: 6, draw: () => P(rr(-400, 1840, W + 800, 400, 0), '#020408', null) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-30, 30, ease(t / d)), cy: 1100 });
  if (kn > 0) { sayBubble(230, 760, kn, 'STABLE?', SG.teal2, 50); }
};
DRAW.sc6 = (t, d) => { // All night, the old donkey goes hungry.
  const kh = kw('n6', 'hungry', 0.2, 0.6);
  layers([
    { z: 0.02, draw: () => stableSet(t, { slats: [200, 520, 840] }) },
    { z: 0.4, draw: () => { manger(800, 1520, 1.0, 0); donkey(420, 1600, 1.15, t, { droop: lerp(0.5, 0.95, kh), earsDown: kh, rim: 'rgba(190,215,255,0.8)', eye: 0.8, tired: 1 }); } },
    { z: 0.9, blur: 6, draw: () => { P(rr(-400, 1860, W + 800, 400, 0), '#020408', null); } },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(10, -10, ease(t / d)), cy: 1300 });
  dust(t, 70, [0, 300, W, 1200], '200,220,255', 9);
  bigText('ALL NIGHT', W / 2, 270, 92, '#FFFFFF', seg(t, 0.1, 0.4)); bigText('NOTHING', W / 2, 385, 110, SG.gold, kh);
};
DRAW.sc7 = (t, d) => { // At dawn, saddled... he falls on his face, again and again.
  const kf = kw('n7', 'falls', 0.1, 0.3), ka = kw('n7', 'again', 0.0, 0.3), ka2 = kin('n7', wkn('n7', 'again', 1), 0.0, 0.3);
  const fall = kf * (1 - 0.65 * seg(lt('n7'), wts('n7', 'falls') + 0.35, wts('n7', 'falls') + 0.6)) ;
  const kneel = Math.max(fall, ka * (1 - ka2) * 0.9, ka2 * 0.95);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1350, '#1A1530', '#E58A4E')); glow(540, 1250, 700, '#F7C47A', 0.55); P(circ(540, 1250, 110), '#FFE2A8', null); } },
    { z: 0.18, haze: 0.04, draw: () => { dunes(1240, 50, '#2A1A2A', 1.4, 'rgba(255,200,140,0.35)'); } },
    { z: 0.4, draw: () => { P(rr(-400, 1330, W + 800, 900, 0), grad(1330, H, '#3A2418', '#0A0608'), null);
      robed(160, 1690, 1.0, t, { point: -0.3, rim: 'rgba(255,200,140,0.8)' });
      donkey(560, 1700, 1.1, t, { saddle: 1, kneel, droop: 0.6 + 0.3 * kneel, rim: 'rgba(255,200,140,0.85)', eye: 0.9, tired: 1, off: [-6, -5] });
      robed(930, 1720, 1.0, t, { f: -1, point: lerp(-0.4, 0.4, kneel), rim: 'rgba(255,200,140,0.8)' }); } },
    { z: 0.9, blur: 6, draw: () => P(rr(-400, 1860, W + 800, 400, 0), '#0A0406', null) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1300 });
  const sh = kf > 0 && kf < 1 ? Math.sin(t * 50) * 6 : 0; if (sh) { /* small dust puff on impact */ }
  [kf, ka, ka2].forEach((k, i) => { if (k > 0 && k < 1) alpha(1 - k, () => { for (let j = 0; j < 10; j++) glow(700 + Math.cos(j) * 140 * k, 1690 - Math.abs(Math.sin(j * 2)) * 60 * k, 50, '#C9A27A', 0.25); }); });
  bigText('AT DAWN', W / 2, 270, 92, '#FFFFFF', seg(t, 0.1, 0.4));
};
DRAW.sc8 = (t, d) => { // Everyone thinks he's ill. His dinner was... "I've got it."
  const ki = kw('n8', 'ill', 0.1, 0.4), kd = kw('n8', 'dinner', 0.1, 0.5), kg = kw('n8', "got", 0.25, 0.5);
  const push = ease(seg(lt('n8'), wts('n8', 'dinner') - 0.3, wts('n8', 'dinner') + 0.8));
  layers([
    { z: 0.02, draw: () => stableSet(t, { slats: [160, 480, 800], moon: 0.6 }) },
    { z: 0.35, draw: () => { manger(540, 1500, lerp(1.25, 1.6, push), 0, { inside: () => { for (let i = 0; i < 5; i++) { const k = seg(lt('n8'), wts('n8', 'got') - 0.3 + i * 0.08, wts('n8', 'got') + i * 0.08); if (k > 0) withT(-130 + i * 65, -175 - (i % 2) * 26, 0.38, -0.2 + i * 0.1, () => sayBubble(0, 0, k, "I'VE GOT IT", SG.gold, 44)); } } }); } },
    { z: 0.6, draw: () => { alpha(clamp(1 - push * 2.5), () => { [[170, 1], [910, -1]].forEach(([x, f], i) => { bust(x, 1920, 2.0, { col: '#05070C', f, rim: 'rgba(190,215,255,0.7)', rimA: 0.8, nod: Math.sin(t * 2 + i) * 0.1 }); }); [[260, 1250], [820, 1250]].forEach(([x, y], i) => alpha(ki, () => txt('?', x, y - Math.sin(t * 4 + i) * 10, 120, SG.teal2, 'Montserrat', 900))); }); } },
  ], { zoom: lerp(1.0, 1.12, push), px: 0, cy: 1400 });
  bigText('NOT ILL.', W / 2, 270, 92, '#FFFFFF', kd); bigText('UNFED.', W / 2, 385, 110, SG.gold, kg);
};
DRAW.sc9 = (t, d) => { // The owner dreamed of a wolf at his donkey. Worry never fed a donkey.
  const kwf = kw('n9', 'wolf', 0.3, 0.6), kwr = kw('n9', 'worry', 0.15, 0.5);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#05070E', '#141C2C')); } },
    { z: 0.2, draw: () => { lodgeWall(t, 1560, { arches: [180, 900], warm: [0.35, 0.35] }); lantern(540, 1080, 0.7, t, 200); } },
    { z: 0.45, draw: () => { flagstones(1560, t, { glowX: 540 }); sleeper(540, 1700, 1.3, t); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, cy: 1300 });
  // dream cloud
  const kc = seg(t, 0.15, 0.6); if (kc > 0) { const cp = cloud(540, 640, 900, 640, kc);
    withT(540, 640, lerp(0.6, 1, easeOut(kc)), 0, () => { ctx.translate(-540, -640); alpha(kc, () => { P(cp, 'rgba(20,30,52,0.92)', 'rgba(127,224,220,0.55)', 5);
      ctx.save(); ctx.clip(cp); fullFill(grad(320, 960, 'rgba(60,10,16,0.5)', 'rgba(10,14,26,0.4)')); glow(540, 720, 360, '#E2503A', 0.25 * kwf);
      donkey(380, 860, 0.62, t, { droop: 0.2, earsDown: kwf, rim: 'rgba(127,224,220,0.8)', eye: 1, kneel: 0.3 * kwf });
      fox(lerp(1000, 640, easeOut(kwf)), 870, 0.62, t, { wolf: 1, f: -1, rim: '#E2503A', rimA: 0.9, eye: 1 }); ctx.restore(); });
      for (let i = 0; i < 3; i++) alpha(kc, () => P(circ(560 + i * 30, 1000 + i * 70, 22 - i * 5), 'rgba(20,30,52,0.92)', 'rgba(127,224,220,0.55)', 3)); }); }
  if (kwr > 0) { ctx.fillStyle = `rgba(40,8,10,${0.25 * kwr})`; ctx.fillRect(0, 0, W, H); }
};
DRAW.sc10 = (t, d) => { // Rumi's advice, right after: + q2 card "Like a lion, hunt your prey yourself."
  const kq = seg(GT, LINES.q2.start - 0.5, LINES.q2.start);
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 820, my: 280, mr: 100, seed: 41 }) },
    { z: 0.18, haze: 0.05, draw: () => { dunes(1000, 60, '#0A1A34', 2.2, 'rgba(160,200,240,0.3)'); } },
    { z: 0.42, draw: () => { dunes(1180, 70, '#08142A', 3.3, 'rgba(230,200,140,0.45)'); lion(lerp(160, 330, ease(t / d)), 1160, 0.85, t, { eye: 1, rim: SG.gold, rimA: 0.9 }); } },
    { z: 0.8, draw: () => { dunes(1700, 60, '#050A16', 5.1, 'rgba(230,200,140,0.3)'); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1000 });
  dust(t, 40, [0, 600, W, 700], '255,230,180', 12);
  if (kq > 0) { ctx.fillStyle = `rgba(2,4,10,${0.3 * kq})`; ctx.fillRect(0, 0, W, H); }
  quoteCard2('q2', 0, 'Like a lion, hunt your prey yourself…', ['— Masnavi, Book II (tr. Nicholson)'], ['lion', 'yourself'], { cy: 1450, size: 70 });
};
DRAW.sc11 = (t, d) => { // My take? Not "trust nobody". Hand it off... just keep checking.
  const km = kw('n11', 'my', 0.1, 0.4), kh = kw('n11', 'hand', 0.1, 0.8), kc = kw('n11', 'checking', 0.15, 0.5);
  const lx = lerp(330, 720, ease(kh));
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060A14', '#14203A')); starsT(t, 60, 700, 51); } },
    { z: 0.2, haze: 0.05, draw: () => { lodgeWall(t, 1420, { arches: [540], warm: [0.6] }); } },
    { z: 0.45, draw: () => { flagstones(1420, t, { glowX: lx });
      robed(260, 1700, 1.15, t, { point: lerp(-0.2, -0.6, kh), rim: 'rgba(127,224,220,0.9)', lean: -0.05 * kc });
      robed(820, 1700, 1.15, t, { f: -1, point: lerp(-0.6, -0.2, kh), rim: SG.gold, rimA: 0.85 });
      withT(lx, 1250, 1, 0, () => { P(rr(-40, -70, 80, 100, 14), '#2A1A0A', SG.gold, 4); glow(0, -20, 160, '#FFB45A', 0.5 * flick(t)); P(ell(0, -20, 20, 30), '#FFE2A0', null); });
      if (kc > 0) alpha(kc, () => { beam(300, 1240, 30, 700, 1250, 260, '127,224,220', 0.25); P(circ(300, 1238, 10), SG.teal2, null); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, cy: 1200 });
  chipAt('MY TAKE', 300, km * (1 - kh), SG.teal2);
  bigText('HAND IT OFF...', W / 2, 270, 88, '#FFFFFF', kh); bigText('KEEP CHECKING', W / 2, 385, 104, SG.gold, kc);
};
DRAW.sc12 = (t, d) => { // Group project. "Chill, I'll do the slides." Midnight... no slides.
  const kc = kw('n12', 'chill', 0.2, 0.4), km = kw('n12', 'midnight', 0.1, 0.6), kn = kw('n12', 'no', 0.1, 0.4);
  const clock = lerp(-1.2, 0, ease(km)); // minute hand angle offset to 12:00
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#05070D', '#101827')); P(rr(680, 480, 300, 290, 8), '#0A1222', 'rgba(127,224,220,0.3)', 3); starsT(t, 30, 3000, 9);
      withT(830, 625, 1, 0, () => { ctx.save(); ctx.beginPath(); ctx.rect(-150, -145, 300, 290); ctx.clip(); moon(50, -40, 45, t); ctx.restore(); }); } },
    { z: 0.2, draw: () => { withT(250, 640, 0.9, 0, () => { P(circ(0, 0, 130), '#0E1626', SG.gold, 6); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; line(Math.cos(a) * 110, Math.sin(a) * 110, Math.cos(a) * 122, Math.sin(a) * 122, SG.parch, 5); }
      const ma = -Math.PI / 2 + clock * 2; const ha = -Math.PI / 2 + clock / 6; line(0, 0, Math.cos(ha) * 70, Math.sin(ha) * 70, SG.parch, 10); line(0, 0, Math.cos(ma) * 105, Math.sin(ma) * 105, km > 0.95 ? SG.red : SG.gold, 6); P(circ(0, 0, 10), SG.gold, null); }); } },
    { z: 0.4, draw: () => { P(rr(-400, 1300, W + 800, 900, 0), grad(1300, H, '#2A1C12', '#0A0605'), null); line(-400, 1302, W + 400, 1302, 'rgba(255,190,120,0.4)', 4);
      // laptop with empty slide
      withT(540, 1290, 1, 0, () => { P(rr(-380, -500, 760, 470, 22), '#0A0B10', 'rgba(127,224,220,0.5)', 3); P(rr(-350, -472, 700, 414, 10), '#F2F2F2', null);
        glow(0, -260, 420, '#DDE8FF', 0.25); txt('Click to add title', 0, -300, 42, 'rgba(60,60,60,0.55)', 'Montserrat', 700); P(rr(-260, -240, 520, 120, 8), null, 'rgba(120,120,120,0.5)', 3);
        txt('Slide 1 of 1', -300, -84, 24, 'rgba(80,80,80,0.6)', 'Montserrat', 600, 'left'); P(poly([-420, 0, 420, 0, 380, -30, -380, -30]), '#15161C', 'rgba(127,224,220,0.4)', 3); });
      // phone with group chat
      withT(230, 1660, 0.9, -0.12, () => { P(rr(-150, -260, 300, 520, 34), '#0A0B10', 'rgba(127,224,220,0.5)', 3); P(rr(-136, -246, 272, 492, 26), '#0E1420', null);
        txt('GROUP PROJECT', 0, -205, 24, '#9FB3C8', 'Montserrat', 800); chatBubble(-120, -150, 230, 70, 'deadline 9am', false, 1);
        chatBubble(-110, -60, 230, 70, "chill, I'll", true, kc, '#1F6F6E'); chatBubble(-110, 20, 230, 70, 'do the slides', true, kc, '#1F6F6E'); }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1100 });
  bigText('MIDNIGHT', W / 2, 860, 96, '#FFFFFF', 0); bigText('MIDNIGHT...', W / 2, 270, 96, '#FFFFFF', km); bigText('NO SLIDES.', W / 2, 385, 112, SG.red, kn);
};
DRAW.sc13 = (t, d) => { // Today, pick one thing you've handed off. Don't ask if it's done... ask to see it.
  const kd = kw('n13', "don't", 0.1, 0.4), ks = kin('n13', wkn('n13', 'ask', 1), 0.1, 0.4), kp = kw('n13', 'pick', 0.1, 0.4);
  const kr = seg(lt('n13'), wt('n13', LINES.n13.words.length - 1) + 0.1, wt('n13', LINES.n13.words.length - 1) + 0.5);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060912', '#101C2E')); for (let i = 0; i < 20; i++) glow(rnd(i) * W, 300 + rnd(i + 4) * 1100, 60 + rnd(i) * 90, i % 3 ? '#FFB45A' : SG.teal2, 0.12); } },
    { z: 0.3, draw: () => phoneBig(540, 900, 1.0, t, { noHand: 1, rot: -0.03, screen: (sw, sh) => { ctx.fillStyle = '#121A28'; ctx.fillRect(0, 0, sw, 90); txt('Sam', sw / 2, 52, 36, '#DDE6F0', 'Montserrat', 700);
      chatBubble(20, 120, 300, 70, "I've got it, relax", false, kp);
      if (kd > 0) { alpha(1 - ks, () => { chatBubble(sw - 20 - 230, 230, 230, 70, 'Is it done?', true, kd, '#3A4456'); alpha(kd, () => line(sw - 240, 266, sw - 30, 266, SG.red, 6)); }); }
      chatBubble(sw - 20 - 270, 320, 270, 70, 'Can I see it?', true, ks);
      if (kr > 0) alpha(kr, () => { P(rr(20, 420, 280, 180, 18), '#24324A', null); P(rr(36, 436, 248, 148, 8), '#F2F2F2', null); P(rr(56, 460, 150, 16, 4), '#2E8C8C', null); P(rr(56, 490, 200, 10, 4), '#BBB', null); P(rr(56, 510, 180, 10, 4), '#BBB', null); P(rr(56, 530, 120, 10, 4), '#BBB', null); txt('draft_v1.pdf', 36, 628, 26, '#9FB3C8', 'Montserrat', 600, 'left'); }); } }) },
  ], { zoom: lerp(1.0, 1.04, ease(t / d)), px: 0, cy: 900 });
  bigText('ASK TO', W / 2, 250, 96, '#FFFFFF', ks); bigText('SEE IT', W / 2, 365, 118, SG.gold, ks);
};
DRAW.sc14 = (t, d) => { // What's the costliest "I've got it" you've heard? Drop it in the comments.
  const k1 = kw('n14', 'costliest', 0.15, 0.4), kc = kw('n14', 'comments', 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 880, my: 300, mr: 80, seed: 61 }) },
    { z: 0.2, haze: 0.05, draw: () => { lodgeWall(t, 1450, { arches: [300, 780], warm: [1, 0.6] }); lantern(540, 700, 0.8, t, 300); } },
    { z: 0.45, draw: () => { flagstones(1450, t, { glowX: 300 }); donkey(760, 1680, 1.0, t, { f: -1, droop: 0.3, eye: 1, rim: SG.gold, rimA: 0.8 }); } },
    { z: 0.9, blur: 6, draw: () => P(rr(-400, 1860, W + 800, 400, 0), '#020408', null) },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-15, 15, ease(t / d)), cy: 1100 });
  bigText('YOUR COSTLIEST', W / 2, 260, 88, '#FFFFFF', k1); bigText("“I'VE GOT IT”?", W / 2, 375, 104, SG.gold, k1);
  if (kc > 0) withT(300, 1100, back(kc), 0, () => alpha(kc, () => { const b = new Path2D(); b.roundRect(-90, -60, 180, 110, 30); b.moveTo(-40, 48); b.lineTo(-60, 90); b.lineTo(-4, 48); P(b, 'rgba(10,14,24,0.88)', SG.gold, 4); [-40, 0, 40].forEach(dx => P(circ(dx, -5, 11), SG.gold, null)); }));
};
DRAW.sc15 = (t, d) => { // Check on your donkey. Follow Awazzzz. + end card
  const kc = kw('n15', 'check', 0.1, 0.5); const endK = easeOut(seg(GT, TOTAL - 1.95, TOTAL - 1.55));
  layers([
    { z: 0.02, draw: () => stableSet(t, { slats: [200, 520, 840], moon: 0.5 }) },
    { z: 0.4, draw: () => { lantern(540, 820, 0.8, t, 300); glow(560, 1300, 500, '#FFB45A', 0.3); manger(780, 1530, 1.0, kc); donkey(440, 1620, 1.05, t, { droop: lerp(0.4, 0.85, kc), rim: SG.gold, rimA: 0.9, eye: 1 });
      robed(180, 1650, 1.05, t, { point: -0.2, rim: 'rgba(127,224,220,0.9)' }); } },
    { z: 0.9, blur: 6, draw: () => P(rr(-400, 1860, W + 800, 400, 0), '#020408', null) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, cy: 1300 });
  dust(t, 50, [0, 300, W, 1200], '255,220,160', 14);
  if (endK < 1) { bigText('CHECK ON', W / 2, 260, 96, '#FFFFFF', kc * (1 - endK)); bigText('YOUR DONKEY', W / 2, 375, 110, SG.gold, kc * (1 - endK)); }
  if (endK > 0) { ctx.fillStyle = `rgba(2,3,8,${0.66 * endK})`; ctx.fillRect(0, 0, W, H);
    const k = endK, tt = GT - (TOTAL - 1.95); const Lg = document.getElementById('logo');
    withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
    bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(tt, 0.05, 0.35));
    bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(tt, 0.2, 0.5), 'Oswald', 700);
    alpha(seg(tt, 0.35, 0.65), () => txt('Rumi · Machiavelli · one idea a day', W / 2, 1080, 46, M.parch, 'CrimsonText', 600));
    const pulse = 1 + 0.04 * Math.sin(tt * 6); withT(W / 2, 1210, back(seg(tt, 0.45, 0.75)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); }); }
};

function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1 && s.id !== 'sc1') { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (T < TOTAL - 1.95) { watermark(T); captions(); } else watermark(T);
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 2;
  layers([
    { z: 0.02, draw: () => stableSet(t, { slats: [200, 520, 840] }) },
    { z: 0.4, draw: () => { manger(790, 1560, 1.05, 0); donkey(400, 1660, 1.25, t, { droop: 0.85, earsDown: 1, rim: 'rgba(190,215,255,0.9)', eye: 1, tired: 1 }); } },
  ], { zoom: 1, px: 0, cy: 1300 });
  glow(W / 2, 400, 620, '#000', 0.6);
  withT(W / 2, 140, 1, 0, () => { ctx.font = '700 46px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -36, w, 72, 36), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 46, '#E8FFFF', 'Oswald', 700); });
  bigText("“I'VE", W / 2, 330, 150, '#FFFFFF', 1);
  bigText("GOT IT”", W / 2, 500, 170, SG.gold, 1);
  sayBubble(820, 1150, 1, "I'VE GOT IT", SG.gold, 48);
  bigText('Rumi · Masnavi, Book II', W / 2, 1780, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.45);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
