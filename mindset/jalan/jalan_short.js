
// ===== SHORT (9:16) — native portrait recompositions — "A King Tested Two Servants With the Same Trick"
const DRAW = {};
DRAW.S1 = (t, d) => { const tr = onW('sH', 'trick', 0.4);
  palaceSet(t, d, { kx: W * 0.5, ks: 0.95, cam: camL(t, d, 1.14, 1.04, 0, 0, H * 0.6), servants: [{ x: W * 0.2, charm: true, k: 1, s: 0.9 }, { x: W * 0.8, charm: false, k: 1, f: -1, s: 0.9 }] });
  const hk = 1 - seg(t, 2.6, 3.0); if (hk > 0) alpha(hk, () => { stampWord('A KING TESTED TWO SERVANTS', W / 2, 300, 54, '#FFFFFF', easeOut(seg(t, 0.05, 0.35)), 0); stampWord('…WITH THE SAME TRICK', W / 2, 400, 68, '#FFE2A0', tr > 0 ? tr : easeOut(seg(t, 0.8, 1.1)), 0); }); };
DRAW.S2 = (t, d) => { const th = onW('sA', 'thief', 0.4);
  palaceSet(t, d, { kx: W * 0.32, ks: 0.85, hand: -0.25, cam: camL(t, d, 1.04, 1.1, 10, 0, H * 0.6), servants: [{ x: W * 0.76, charm: false, k: 1, f: -1, s: 0.95, lean: 0.03 }] });
  chipAt("RUMI'S MASNAVI · BOOK II", W / 2, 250, on('sA', 0, 0.5), J.teal2, 30);
  slip('YOUR FRIEND SAYS…', W * 0.5, 520, on('sA', kw('sA', 'friend'), 0.4), -0.04, '#FFE8D8', 'rgba(120,20,12,0.85)', 40); slip('THIEF!', W * 0.62, 650, th, 0.06, '#FFE8D8', 'rgba(120,20,12,0.85)', 56); };
DRAW.S3 = (t, d) => { const tr = onW('c1f', 'truthful', 0.6);
  palaceSet(t, d, { kx: W * 0.3, ks: 0.8, cam: camL(t, d, 1.08, 1.12, 6, 0, H * 0.6), servants: [{ x: W * 0.72, charm: false, k: 1, f: -1, s: 1.0, glow: 0.3 * tr, glowCol: J.teal2 }] });
  if (!act('q1', 0.6) && tr > 0) stampWord('NO EXPLOSION', W / 2, 400, 70, J.teal2, tr);
  if (LINES.q1) { const k = seg(GT, at('q1', 0) - 0.6, at('q1', 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${0.45 * k})`; ctx.fillRect(0, 0, W, H); } }
  qCard('q1', QJ1, '— Masnavi, Book II (tr. R. A. Nicholson)', ['faults', 'myself'], { cy: 720, size: 62, pw: 940, ...TEAL }); };
DRAW.S4 = (t, d) => { const ch = onW('sB', 'charming', 0.5), df = onW('sB', 'double', 0.4), bo = onW('sB', 'boils', 0.5), ins = onW('sB', 'insult', 0.6), en = onW('sB', 'enough', 0.4);
  if (bo <= 0) bathSet(t, d, { walker: lerp(W * 0.3, W * 0.55, ease(clamp(t / 3))), cam: camL(t, d, 1.04, 1.1, 8, 0, H * 0.55) });
  else palaceSet(t, d, { kx: W * 0.62, ks: 0.8, hand: en > 0 ? lerp(-0.2, -2.6, en) : -0.3, cam: camL(t, d, 1.08, 1.14, 0, 0, H * 0.6), servants: [{ x: W * 0.3, charm: true, k: 1, s: 1.0, mouth: 1 - en * 0.7, mouthCol: '#FF4A2A', glow: 0.3, glowCol: '#FF4A2A' }] });
  if (ch > 0 && bo <= 0) chipAt('THE CHARMING ONE', W / 2, 250, ch, M.gold, 30); if (df > 0 && bo <= 0) stampWord('“DOUBLE-FACED”', W / 2, 420, 72, '#FFB09A', df);
  if (bo > 0) { flash(since('sB', kw('sB', 'boils')), '255,80,40', 0.3, 0.25); ['LIAR!', 'SNAKE!', 'FILTHY!', 'DOG!', 'GREEDY!'].forEach((s, i) => slip(s, W * (0.22 + (i % 2) * 0.36) + Math.sin(t * 8 + i) * 4, 330 + i * 95, clamp(ins * 3 - i * 0.35) * (1 - en), (i % 2 ? 1 : -1) * 0.08, '#FFE8D8', 'rgba(120,20,12,0.85)', 44)); }
  if (en > 0) stampWord('ENOUGH.', W / 2, 620, 120, '#FFFFFF', en); };
DRAW.S5 = (t, d) => { palaceSet(t, d, { kx: W * 0.5, ks: 0.8, cam: { zoom: 1.04, px: 0, py: 0, cy: H * 0.6 }, hand: -1.2, servants: [{ x: W * 0.18, charm: true, k: 1, s: 0.85, rimA: 0.4, mouth: 0.5 }, { x: W * 0.82, charm: false, k: 1, f: -1, s: 0.85, glow: 0.35, glowCol: J.teal2 }] }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  qCard('q2', QJ2, '— Masnavi, Book II (tr. R. A. Nicholson)', ['spirit', 'foul', 'mouth'], { cy: 700, size: 64, pw: 960 }); };
DRAW.S6 = (t, d) => { const sm = onW('sT', 'same', 0.5), tw = onW('sT', 'two', 0.5), rv = onW('sT', 'rival', 0.6), ins = onW('sT', 'inside', 1.2);
  curtainGate(t, d, { open: ins, inside: 'both', gw: 760, gh: 1000, cam: camL(t, d, 1.0, 1.08, 0, 0, H * 0.5) });
  if (sm > 0) stampWord('SAME BAIT.', W / 2, 270, 80, '#FFFFFF', sm); if (tw > 0) stampWord('TWO ANSWERS.', W / 2, 380, 80, '#FFE2A0', tw);
  if (ins > 0.6) { serifLabel('pearls', W * 0.3, 1120, 56, '#FFF3DC', seg(ins, 0.6, 1), true); serifLabel('or snakes', W * 0.7, 1120, 56, '#FFB09A', seg(ins, 0.6, 1), true); } };
DRAW.S7 = (t, d) => { const td = onW('sD', 'today', 0.4), gd = onW('sD', 'good', 0.6), lo = onW('sD', 'loud', 0.5);
  officeN(t, d, { cam: camL(t, d, 1.0, 1.06, 8, 0, H * 0.6), mid: (ty) => { person(W * 0.3, ty + 60, 1.1, { col: '#04050A', rim: J.teal2, rimA: 0.85 }); person(W * 0.72, ty + 60, 1.05, { col: '#04050A', rim: '#7F8CA8', rimA: 0.5, f: -1 }); glow(W * 0.3, ty - 330, 240, J.teal2, 0.3 * gd); } });
  chipAt('TODAY', W / 2, 250, td, M.gold, 34);
  if (gd > 0) withT(W * 0.5, 520, lerp(0.8, 1, back(gd)), 0, () => alpha(gd, () => { P(rr(-420, -90, 840, 180, 36), 'rgba(242,236,224,0.95)', null); P(poly([-200, 88, -140, 88, -240, 150]), 'rgba(242,236,224,0.95)', null); txt('“Honestly? They’re', 0, -30, 50, '#24170C', 'CrimsonText', 700); txt('brilliant with clients.”', 0, 34, 50, '#24170C', 'CrimsonText', 700); }));
  if (lo > 0) stampWord('ONE TRUE, GOOD THING. OUT LOUD.', W / 2, 760, 52, '#FFE2A0', lo); };
DRAW.S8 = (t, d) => { const q = on('sC', 0, 0.5), fo = on('sF', 0, 0.4);
  splitMV(t, d, { left: (mx, my) => { turbanMan(mx, my + 10, 0.8, { rim: M.gold2, turban: '#6A4A14', sash: '#8E6A1E' }); }, right: (bx, by) => { turbanMan(bx, by + 10, 0.8, { f: -1, rim: J.teal2, turban: '#0E2A3A' }); } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  withT(W / 2, 560, lerp(0.8, 1, back(q)), 0, () => alpha(q, () => { P(rr(-440, -150, 880, 300, 40), grad(-150, 150, '#F2E4C4', '#D8C090'), null); txt("Who's the hardest", 0, -70, 58, '#24170C', 'Montserrat', 800); txt('person for you', 0, 0, 58, '#24170C', 'Montserrat', 800); txt('to praise?', 0, 70, 58, '#1E6F78', 'Montserrat', 800); }));
  if (q > 0) serifLabel('no names', W / 2, 770, 46, '#FFF3DC', q, true);
  if (fo > 0) stampWord('FOLLOW AWAZZZZ', W / 2, 1080, 84, M.gold2, fo); };
DRAW.S9 = (t, d) => { endCard(t, d); };
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  const u = T - s.start; ctx.save(); DRAW[s.id](u, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  if (u < 0.12 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.12})`; ctx.fillRect(0, 0, W, H); }
  vign(0.5); grain(T);
  if (s.id !== 'S9') { watermark(T); captions(); }
}
function drawCover() {
  GT = 20; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  curtainGate(3, 8, { open: 0.9, inside: 'both', gw: 760, gh: 1000, cam: { zoom: 1.0, px: 0, py: 0, cy: H * 0.5 } });
  vign(0.4);
  withT(W / 2, 250, 1, 0, () => { P(rr(-110, -46, 220, 92, 46), 'rgba(14,70,80,0.95)', M.gold2, 4); txt('RUMI', 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('ONE LIE.', W / 2, 440, 150, '#FFFFFF', 1); bigText('TWO TONGUES.', W / 2, 600, 120, '#FFE2A0', 1);
  serifLabel('pearls', W * 0.3, 1120, 60, '#FFF3DC', 1, true); serifLabel('or snakes', W * 0.7, 1120, 60, '#FFB09A', 1, true);
  glow(W * 0.2, 1500, 260, M.gold2, 0.2); glow(W * 0.8, 1500, 260, J.teal2, 0.2);
  turbanMan(W * 0.16, 1700, 1.05, { rim: M.gold2, turban: '#6A4A14', sash: '#8E6A1E', mouth: 0.8, mouthCol: '#FF4A2A' }); turbanMan(W * 0.84, 1700, 1.05, { f: -1, rim: J.teal2, turban: '#0E2A3A' });
  serifLabel('Masnavi · Book II · tr. Nicholson', W / 2, 1780, 40, M.parch, 1, true);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W - 110, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W - 170, 50, 120, 120); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
