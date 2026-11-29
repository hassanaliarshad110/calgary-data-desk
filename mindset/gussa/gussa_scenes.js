// ===== LONG (16:9) scenes — "Anger: Weapon or Poison?"
const DRAW = {};
// ---- COLD OPEN
DRAW.L01 = (t, d) => { const w = onW('h1', 'weapon', 0.4), p = onW('h1', 'poison', 0.4);
  splitMV(t, d, { left: (mx, my) => { dagger(mx, my - 260, 1.25, -0.12 + Math.sin(t) * 0.03, w); }, right: (bx, by) => { vial(bx, by - 300, 1.2, 0.08, p, t); } });
  glow(W / 2, H * 0.45, 260, '#FF8A3A', 0.25 + 0.1 * Math.sin(t * 6)); stampWord('ANGER', W / 2, H * 0.18, 120, '#FFFFFF', on('h1', 0, 0.35), 0);
  stampWord('WEAPON?', W * 0.25, H * 0.74, 84, '#FF8A6A', w, -0.04); stampWord('POISON?', W * 0.75, H * 0.74, 84, '#8FE8C8', p, 0.04); };
DRAW.L02 = (t, d) => { const st = onW('n1', 'packing', 2.5), wa = onW('n2', 'walls', 0.8), mo = onW('n2', 'mouths', 0.6);
  amidaSet(t, d, { night: 0.15, tents: 1 - st * 0.7, jeer: mo, crowd: Math.round(lerp(4, 22, wa)), cam: camL(t, d, 1.0, 1.1, 30, 0, H * 0.6) });
  chipAt('AS MACHIAVELLI TELLS IT', W / 2, 90, on('n1', 0, 0.5), M.gold, 34); };
DRAW.L03 = (t, d) => { const f = onW('n3', 'fallen', 0.8), w = onW('n3', 'words', 0.5);
  amidaSet(t, d, { night: 0.5, tents: 1, jeer: 1 - f * 0.6, crack: f, burn: f * 0.8, cam: camL(t, d, 1.08, 1.16, 10, 0, H * 0.55) });
  ['COWARDS!', 'WEAKLINGS!', 'RUN HOME!'].forEach((s, i) => { const k = seg(t, 0.2 + i * 0.5, 1.0 + i * 0.5); shard(s, W * (0.3 + i * 0.2), H * (0.24 + (i % 2) * 0.08) + (1 - k) * 60, 44, k * (1 - f * 0.3), (i - 1) * 0.08); });
  if (w > 0) stampWord('WORDS.', W / 2, H * 0.70, 120, '#FF6A4A', w); };
DRAW.L04 = (t, d) => { const m = onW('n4', 'machiavelli', 0.6), r = onW('n4', 'rumi', 0.6), l = onW('n4', 'lantern', 0.6), mv = on('n5', 0, 0.5);
  splitMV(t, d, { left: (mx, my) => { alpha(0.3 + 0.7 * m, () => { thinker(mx - 40, my + 20, 0.95, t, M.gold2, 0.9); candleM(mx + 240, my + 10, t, 0.9, 90); }); },
    right: (bx, by) => { alpha(0.3 + 0.7 * r, () => monk(bx - 80, by + 10, 0.95, t, { lamp: 0.3 + 0.7 * l })); } });
  serifLabel('MACHIAVELLI', W * 0.25, H * 0.12, 60, M.gold2, m); serifLabel('RUMI', W * 0.75, H * 0.12, 60, '#8FE0E0', r);
  if (mv > 0) { stampWord('MIND', W * 0.25, H * 0.5, 120, '#FF8A6A', mv, -0.03); stampWord('HEART', W * 0.75, H * 0.5, 120, '#8FE0E0', onW('n5', 'heart', 0.5), 0.03); serifLabel('vs', W / 2, H * 0.5, 70, '#FFF3DC', mv, true); } };
// ---- CHAPTER 1
DRAW.L05 = (t, d) => { const k = onW('c1a', 'discourses', 0.8), g = onW('c1b', 'grandmother', 0.8);
  studyL(t, d, { cam: camL(t, d, 1.02, 1.1, 18) }); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
  openBook(W * 0.36, H * 0.70, 1.15, 'DISCOURSES', k, t); chipAt('DISCOURSES ON LIVY · BOOK II · CHAPTER 26', W * 0.36, H * 0.22, k, M.gold, 34);
  if (g > 0) withT(W * 0.36, H * 0.38, 1, 0, () => alpha(g, () => { P(rr(-300, -46, 600, 92, 46), 'rgba(8,6,10,0.75)', '#FFE2A0', 2); txt('“…sounds like your grandmother”', 0, 2, 34, '#FFF3DC', 'CrimsonText', 600); })); };
DRAW.L06 = (t, d) => { studyL(t, d, { cam: camL(t, d, 1.08, 1.12, 10) }); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H);
  qCard('q1', QT1, CITE26, ['taunts', 'abuse', 'hatred', 'advantage'], { cy: 460, pw: 1400 }); };
DRAW.L07 = (t, d) => { const lv = onW('c1d', 'strike', 2.0), kv = onW('c1c', 'kavadh', 0.6);
  amidaSet(t, d, { night: 0.75, tents: 1 - lv * 0.85, jeer: 0, crowd: 6, fires: 1 - lv * 0.6, cam: camL(t, d, 1.0, 1.07, 26, 0, H * 0.6) });
  chipAt('AMIDA · AS MACHIAVELLI TELLS IT', W / 2, 90, on('c1c', 0, 0.5), M.gold, 34);
  chipAt('“GABADE” · HISTORIANS: KING KAVADH', W / 2, 160, kv, '#FFB09A', 30);
  if (onW('c1d', 'leaving', 0.4) > 0) stampWord("THEY'RE LEAVING", W / 2, H * 0.36, 90, '#FFE2A0', onW('c1d', 'leaving', 0.4)); };
DRAW.L08 = (t, d) => { const mk = onW('c1e', 'mock', 0.6), c = onW('c1e', 'cowards', 0.3), wk = onW('c1e', 'weaklings', 0.3), ev = onW('c1e', 'every', 0.6);
  amidaSet(t, d, { night: 0.6, tents: 0.2, jeer: Math.max(0.2, mk), crowd: 26, fires: 0.4, cam: camL(t, d, 1.12, 1.2, 14, 0, H * 0.45) });
  shard('COWARDS!', W * 0.3, H * 0.22, 56, c, -0.08); shard('WEAKLINGS!', W * 0.68, H * 0.18, 56, wk, 0.07);
  ['GO HOME!', 'LOSERS!', 'RUN!'].forEach((s, i) => shard(s, W * (0.2 + i * 0.3), H * (0.34 + (i % 2) * 0.05), 40, seg(GT, at('c1e', kw('c1e', 'every')) + i * 0.25, at('c1e', kw('c1e', 'every')) + i * 0.25 + 0.4), (i - 1) * 0.1)); };
DRAW.L09 = (t, d) => { const st = onW('c1f', 'stung', 0.5), ch = onW('c1f', 'changed', 1.2), fu = onW('c1f', 'fury', 1.0), fe = onW('c1f', 'fell', 0.8);
  amidaSet(t, d, { night: 0.7, tents: 0.15 + ch * 0.85, jeer: 1 - ch, crowd: 26, fires: 0.4 + fu, crack: fe, burn: fe * 0.6, cam: camL(t, d, 1.0, 1.1, 20, 0, H * 0.6),
    camp: (cy) => { for (let i = 0; i < 9; i++) { const tk = clamp(fu * 1.6 - i * 0.08); if (tk <= 0) continue; const tx = W * (0.06 + i * 0.11); glow(tx, cy - 60, 70, '#FF8A3A', 0.5 * tk); line(tx, cy + 20, tx, cy - 70, '#1A0A04', 6); P(ell(tx, cy - 80, 10, 18 * flick(t + i)), '#FFC46A', null); } } });
  if (st > 0 && st < 1) flash(since('c1f', kw('c1f', 'stung')), '255,80,50', 0.3, 0.35);
  if (fe > 0) stampWord('THE CITY FELL', W / 2, H * 0.2, 96, '#FF6A4A', fe); };
DRAW.L10 = (t, d) => { const bg = onW('c1g', 'bargaining', 0.6), ins = onW('c1g', 'insults', 0.6), fl = onW('c1g', 'fell', 0.8);
  fullFill(grad(0, H, '#140808', '#050203')); glow(W / 2, H * 0.45, W * 0.5, '#8E1B1B', 0.25);
  withT(W / 2, H * 0.5, 1 + 0.03 * ease(t / d), 0, () => { P(rr(-760, -330, 1520, 620, 12), grad(-330, 290, '#E8D6AE', '#C9B080'), null); txt('THE HISTORICAL RECORD', 0, -270, 44, '#5A1A12', 'Oswald', 700);
    line(-640, 40, 640, 40, '#5A1A12', 6); [['OCT 502', -560, 'siege begins'], ['', 0, ''], ['JAN 503', 560, 'Amida falls']].forEach(([a, x, b], i) => { if (!a) return; const k = i === 0 ? on('c1g', 0, 0.6) : fl; alpha(k, () => { P(circ(x, 40, 18), '#8E1B1B', null); txt(a, x, -20, 44, '#24170C', 'Oswald', 700); txt(b, x, 100, 34, '#5A3A1A', 'CrimsonText', 600); }); });
    alpha(on('c1g', 0, 0.8), () => { P(rr(-170, 140, 340, 64, 32), 'rgba(90,26,18,0.12)', '#5A1A12', 2); txt('≈ 3 MONTHS', 0, 172, 34, '#5A1A12', 'Oswald', 700); });
    alpha(bg, () => { txt('Kavadh: not leaving — bargaining', -300, -150, 40, '#24170C', 'CrimsonText', 700); }); alpha(ins, () => { txt('Defenders: insults from the walls', 300, -80, 40, '#8E1B1B', 'CrimsonText', 700); }); });
  chipAt('Wikipedia: Siege of Amida (502–503)', W / 2, 90, on('c1g', 0, 0.6), M.gold, 28); };
DRAW.L11 = (t, d) => { const sh = onW('c1h', 'shield', 0.6), hr = onW('c1h', 'hour', 0.6), lv = onW('c1i', 'leaving', 0.6), sy = onW('c1i', 'stayed', 0.6);
  chessScene(t, d, { bg1: '#140808', bg2: '#030102', spotCol: '#FF8A4A', by: H * 0.6, cam: camL(t, d, 1.0, 1.08, 20, 0, H * 0.6), pieces: [{ k: 'king', x: W * 0.68, y: H * 0.62, s: 1.5, fill: '#0A0A10', rim: '#FF6A4A', rimA: 0.9 }],
    mid: () => { withT(W * 0.68, H * 0.5, 1, 0, () => { P(ell(0, 0, 150, 190), 'rgba(122,20,20,0.35)', 'rgba(226,176,74,0.8)', 5); }); for (let i = 0; i < 4; i++) { const k = clamp(sh * 2 - i * 0.3); arrowPath(W * 0.05, H * (0.3 + i * 0.08), W * 0.4, H * 0.2, W * 0.6, H * (0.42 + i * 0.04), k * 0.95, '255,106,58', 5); } } });
  if (sh > 0) shard('NOT ONE SHIELD BROKEN', W * 0.3, H * 0.12, 38, sh, -0.03, '#FFB09A');
  const sign = (s, x, k, col) => { if (k <= 0) return; withT(x, H * 0.72, lerp(0.6, 1, back(k)), 0, () => { P(rr(-210, -50, 420, 100, 14), 'rgba(8,6,10,0.8)', col, 3); txt(s, 0, 2, 52, col, 'Oswald', 700); }); };
  sign('LEAVING', W * 0.32, lv * (1 - sy * 0.6), '#FFE2A0'); if (sy > 0) { line(W * 0.32 - 190, H * 0.72, W * 0.32 + 190, H * 0.72, '#C0392B', 10 * sy); sign('STAYING', W * 0.68, sy, '#FF6A4A'); } };
DRAW.L12 = (t, d) => { const k = clamp(since('q2', 0) / 3.2);
  amidaSet(t, d, { night: 0.8, tents: 1, jeer: 0.6, crowd: 18, cam: { zoom: 1.04, px: 0, py: 0, cy: H * 0.6 } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  arrowPath(W * 0.42, H * 0.46, W * 1.05, H * -0.2, W * 0.46, H * 0.5, k, '255,106,58', 8);
  qCard('q2', QT2, CITE26, ['weapons', 'wound', 'use'], { cy: 520, pw: 1300, size: 64 }); };
DRAW.L13 = (t, d) => { const th = onW('c1j', 'threats', 0.6), ca = onW('c1j', 'careful', 0.6), ha = onW('c1j', 'hate', 0.6), hu = onW('c1j', 'hurt', 0.6), st = onW('c1k', 'strike', 0.8), la = onW('c1k', 'land', 0.8);
  fullFill(grad(0, H, '#100606', '#030102')); glow(W * 0.3, H * 0.5, 600, '#8E1B1B', 0.22); glow(W * 0.72, H * 0.5, 600, '#3A0E0A', 0.3);
  person(W * 0.28, H * 0.9, 1.05, { col: '#050304', rim: '#FF8A6A', rimA: 0.7 }); person(W * 0.74, H * 0.9, 1.05, { col: '#050304', rim: M.gold2, rimA: 0.6 + 0.4 * ha, f: -1 });
  if (th > 0) slip('THREAT', W * 0.45, H * 0.3, th, -0.05); if (ca > 0) withT(W * 0.66, H * 0.55, 1, 0, () => alpha(ca, () => { P(ell(0, 0, 70, 100), 'rgba(80,90,110,0.6)', '#BFD8FF', 5); txt('MORE CAREFUL', 0, -150, 32, '#BFD8FF', 'Oswald', 700); }));
  if (ha > 0) { slip('INSULT', W * 0.45, H * 0.42, ha, 0.05); glow(W * 0.735, H * 0.42, 70, '#FF3A2A', 0.8 * ha); txt('HATES YOU', W * 0.74, H * 0.16, 40, `rgba(255,106,74,${ha})`, 'Oswald', 700); }
  if (hu > 0) chipAt('…AND PLANS HOW TO HURT YOU', W * 0.74, H * 0.24, hu, '#FF6A4A', 28);
  if (st > 0) { const k = clamp(since('c1k', kw('c1k', 'strike')) / 2.0); arrowPath(W * 0.33, H * 0.5, W * 0.9, H * 0.1, W * 0.30, H * 0.56, k, '255,106,58', 8); if (la > 0) { glow(W * 0.29, H * 0.55, 200, '#FF4A2A', 0.5 * la); stampWord('IT LANDS ON YOU', W / 2, H * 0.74, 80, '#FF6A4A', la); } } };
DRAW.L14 = (t, d) => { const lo = onW('c1l', 'losing', 0.8), cl = onW('c1l', 'closing', 0.6), jk = onW('c1m', 'joke', 0.6);
  bakeryStreet(t, d, { rosa: lerp(0.5, 0.15, lo), rival: 1, crowd: 0 });
  if (cl > 0) withT(W * 0.3, H * 0.47, 1, -0.05, () => alpha(cl, () => { P(rr(-120, -36, 240, 72, 6), '#E8E0D8', '#3A2410', 3); txt('CLOSING?', 0, 2, 36, '#5A1A12', 'Oswald', 700); }));
  chipAt('PICTURE THIS', W / 2, 80, on('c1l', 0, 0.5), M.gold, 30);
  if (jk > 0) phoneN(W * 0.5, H * 0.42, 0.75, { tilt: 0.06, screen: () => { postCard(0, -120, 240, 150, jk, '@crustandco', 'Another quiet day', '#3A4050'); alpha(jk, () => txt("at Rosa's? ;)", -100, -70, 22, '#111', 'Montserrat', 700, 'left')); } }); };
DRAW.L15 = (t, d) => { const sp = onW('c1n', 'spreads', 0.8), su = onW('c1n', 'support', 2.5), dc = onW('c1n', 'close', 0.5), ca = onW('c1o', 'cause', 0.6);
  bakeryStreet(t, d, { rosa: lerp(0.15, 1, su), rival: lerp(1, 0.6, su), crowd: lerp(0, 12, su) });
  for (let i = 0; i < 6; i++) { const k = clamp(sp * 3 - i * 0.4); if (k > 0) { const x = W * (0.14 + (i % 3) * 0.36), y = H * (0.12 + Math.floor(i / 3) * 0.12) + (i % 2) * 20; withT(x, y, 1.0, 0, () => alpha(k, () => { P(rr(-120, -34, 240, 68, 20), 'rgba(242,242,246,0.92)', null); txt(['#StandWithRosa', 'going tomorrow!', 'best bread in town', 'shame on you', 'see you at 7am', 'sharing this'][i], 0, 2, 22, '#222', 'Montserrat', 800); })); } }
  if (dc > 0) withT(W * 0.3, H * 0.47, 1, 0.04, () => alpha(dc, () => { P(rr(-120, -36, 240, 72, 6), '#FFE2A0', '#3A2410', 3); txt('OPEN', 0, 2, 40, '#1E5A2A', 'Oswald', 700); }));
  if (ca > 0) stampWord('A RIVAL WITH A CAUSE', W / 2, H * 0.72, 76, M.gold2, ca); };
DRAW.L16 = (t, d) => { const sm = onW('c1p', 'smart', 0.6), wk = onW('c1p', 'walk', 1.5);
  roadsSet(t, d, { l1: '', l2: '', r1: 0.35, r2: 0, cam: camL(t, d, 1.0, 1.06, 10, 0, H * 0.55), walker: (hy) => { const k = clamp(since('c1p', 0) / 6); const y = lerp(H * 0.95, hy + 60, ease(k)), s = lerp(0.9, 0.25, ease(k)); person(W / 2 - 60 * k, y, s, { col: '#02040A', rim: '#FF8A6A', rimA: 0.6 }); } });
  fullFill('rgba(40,8,6,0.25)'); stampWord('NOT NICE.', W * 0.3, H * 0.18, 80, '#FFFFFF', onW('c1p', 'nice', 0.4), -0.03); stampWord('SMART.', W * 0.7, H * 0.18, 80, M.gold2, sm, 0.03); stampWord('LET THEM WALK.', W / 2, H * 0.72, 92, '#FFE2A0', wk); };
// ---- CHAPTER 2
DRAW.L17 = (t, d) => { const ru = onW('c2a', 'rules', 0.6), ca = onW('c2b', 'capua', 0.6), ta = onW('c2b', 'taunted', 0.6), sv = onW('c2b', 'severest', 0.6);
  shieldLine(t, d, { cam: camL(t, d, 1.0, 1.07, 26, 0, H * 0.6) });
  if (ru > 0) withT(W / 2, H * 0.28, lerp(0.8, 1, back(ru)), 0, () => alpha(ru, () => { P(rr(-330, -80, 660, 160, 10), grad(-80, 80, '#E8D6AE', '#C9B080'), null); txt('RULE', 0, -36, 30, '#5A1A12', 'Oswald', 700); txt('NO TAUNTS', 0, 24, 66, '#24170C', 'CrimsonText', 700); if (sv > 0) { P(circ(250, 30, 46 * back(sv)), 'rgba(142,27,27,0.9)', null); txt('!', 250, 32, 50, '#FFE2A0', 'Oswald', 700); } }));
  chipAt('CAPUA · MUTINOUS LEGIONS BROUGHT BACK', W / 2, 90, ca, M.gold, 32); if (ta > 0) slip('“…you mutineers!”', W * 0.2, H * 0.48, ta, -0.06); };
DRAW.L18 = (t, d) => { const tg = on('c2c', 0, 0.6), sl = onW('c2c', 'slaves', 0.8), dt = onW('c2c', 'death', 0.6);
  shieldLine(t, d, { cam: camL(t, d, 1.05, 1.12, 20, 0, H * 0.6), cols: (i) => ({ c1: '#5A3A1A', c2: '#2A1A0A' }), mid: (gy) => { for (let i = 0; i < 6; i++) { const x = W * (0.1 + i * 0.16); alpha(sl, () => { ctx.save(); ctx.strokeStyle = '#8A7A6A'; ctx.lineWidth = 6; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(x + k * 26, gy + 70 + (k % 2) * 6, 14, 9, k * 0.6, 0, 6.283); ctx.stroke(); } ctx.restore(); }); } } });
  chipAt('TIBERIUS GRACCHUS · THE WAR WITH HANNIBAL', W / 2, 90, tg, M.gold, 32);
  if (dt > 0) withT(W / 2, H * 0.3, 1, 0, () => alpha(dt, () => { P(rr(-420, -60, 840, 120, 10), 'rgba(8,6,10,0.8)', '#C0392B', 3); txt('MOCK THEIR PAST = DEATH', 0, 2, 54, '#FF8A6A', 'Oswald', 700); })); };
DRAW.L19 = (t, d) => { const sd = onW('c2d', 'side', 0.8), jk = onW('c2d', 'joke', 0.6), cr = onW('c2d', 'cracks', 1.2);
  shieldLine(t, d, { cam: camL(t, d, 1.0, 1.1, 12, 0, H * 0.6), crack: cr, gap: cr, sway: 1 - sd });
  if (jk > 0) slip('“remember when you…”', W / 2, H * 0.22, jk, 0.04); if (cr > 0) stampWord('THE LINE CRACKS', W / 2, H * 0.24, 80, '#FF6A4A', cr); };
DRAW.L20 = (t, d) => { const tc = onW('c2e', 'tacitus', 0.6);
  fullFill(grad(0, H, '#120A0C', '#030204')); bokeh(t, 12, '#FFB45A', 4, [0, 0, W, H], 40, 120, 0.06); withT(W * 0.5, H * 0.52, 1.2, Math.sin(t * 0.6) * 0.04, () => mask(0, 0, 1.6, t));
  chipAt('TACITUS · ROMAN HISTORIAN', W / 2, 120, tc * (1 - seg(GT, at('q3', 0) - 0.6, at('q3', 0))), M.gold, 34); ctx.fillStyle = `rgba(0,0,0,${0.5 * seg(GT, at('q3', 0) - 0.6, at('q3', 0))})`; ctx.fillRect(0, 0, W, H);
  qCard('q3', QT3, CITET, ['biting', 'jest', 'truth', 'rankling', 'memory'], { cy: 480, pw: 1450 }); };
DRAW.L21 = (t, d) => { const al = onW('c2f', 'almost', 0.6), pe = onW('c2g', 'penalty', 0.6), la = onW('c2g', 'laughs', 0.6), ex = onW('c2g', 'except', 0.6), re = onW('c2g', 'remembers', 0.8);
  const isLock = GT >= at('c2g', 0) - 0.3;
  if (!isLock) { fullFill(grad(0, H, '#120A0C', '#030204')); glow(W / 2, H / 2, 700, '#8E1B1B', 0.2);
    withT(W / 2, H * 0.5, 1, 0, () => { const tw = 1100; P(rr(-tw / 2, -30, tw, 60, 30), 'rgba(255,255,255,0.08)', null); P(rr(-tw / 2, -30, tw * lerp(0.4, 0.92, al), 60, 30), grad(-30, 30, '#C0392B', '#FF8A4A'), null); txt('TRUE', tw / 2 + 80, 2, 40, '#FFE2A0', 'Oswald', 700); txt('FALSE', -tw / 2 - 90, 2, 40, '#8A7A6A', 'Oswald', 700); });
    stampWord('ALMOST TRUE = HURTS MOST', W / 2, H * 0.28, 76, '#FF8A6A', al); return; }
  lockerRoom(t, d, { laugh: la * (1 - re * 0.7), lone: ex, slump: ex, board: 'PENALTIES  4 – 5' });
  if (pe > 0) slip('“Hey, Mr. Missed Penalty!”', W * 0.3, H * 0.3, pe, -0.05); if (la > 0) ['HA', 'HA HA', 'HA'].forEach((s, i) => txt(s, W * (0.16 + i * 0.1), H * 0.42 - Math.abs(Math.sin(t * 6 + i)) * 20, 40, `rgba(255,255,255,${0.6 * la * (1 - re)})`, 'Oswald', 700));
  if (re > 0) serifLabel('…and he remembers.', W * 0.8, H * 0.28, 52, '#FFB09A', re, true); };
DRAW.L22 = (t, d) => { const rs = onW('c2h', 'reason', 0.6), ow = onW('c2h', 'own', 0.6), sp = onW('c2i', 'spoken', 0.6), tr = onW('c2i', 'trade', 0.8);
  fullFill(grad(0, H, '#140808', '#040203')); glow(W * 0.3, H * 0.45, 500, '#8E1B1B', 0.25); glow(W * 0.7, H * 0.45, 500, '#5A3A12', 0.25);
  alpha(0.3 + 0.7 * rs, () => { withT(W * 0.3, H * 0.62, 1.05, 0, () => scutum(0, 0, 1)); txt("DON'T ARM YOUR RIVAL", W * 0.3, H * 0.16, 44, M.gold2, 'Oswald', 700); });
  alpha(0.3 + 0.7 * ow, () => { for (let i = 0; i < 6; i++) { const a = i * 1.047 + t * 0.2; person(W * 0.7 + Math.cos(a) * 170, H * 0.66 + Math.sin(a) * 50, 0.4, { col: '#050304', rim: '#FFB45A', rimA: 0.5 }); } txt("DON'T SPLIT YOUR TEAM", W * 0.7, H * 0.16, 44, M.gold2, 'Oswald', 700); });
  if (sp > 0) { ctx.fillStyle = `rgba(0,0,0,${0.55 * sp})`; ctx.fillRect(0, 0, W, H); withT(W / 2, H * 0.5, 1, 0, () => alpha(sp, () => scale(0, 0, 1.2, 0.35 * tr, t, () => { slip('ANGRY WORDS', 0, 0, 1, 0, '#FFE8D8', 'rgba(120,20,12,0.9)', 28); }, () => { slip('WHAT IT COSTS', 0, 0, 1, 0, '#FFE8D8', 'rgba(40,30,20,0.9)', 28); }))); if (tr > 0) stampWord('A BAD TRADE', W / 2, H * 0.76, 90, '#FF6A4A', tr); } };
// ---- CHAPTER 3
DRAW.L23 = (t, d) => { const ko = onW('c3a', 'konya', 0.6), ma = onW('c3a', 'masnavi', 0.8);
  konyaNight(t, d, { cam: camL(t, d, 1.0, 1.08, 26, 0, H * 0.6), near: (hy) => { if (ma > 0) withT(W * 0.5, H * 0.42, 1, 0, () => alpha(ma, () => { P(rr(-280, -60, 560, 120, 12), grad(-60, 60, '#E8D6AE', '#C9B080'), null); txt('MASNAVI', 0, 4, 64, '#0D2C4C', 'CrimsonText', 700); })); } });
  chipAt('KONYA · 13TH CENTURY', W / 2, 90, ko, '#8FE0E0', 34); };
DRAW.L24 = (t, d) => { const mxk = clamp(t / d), di = onW('c3b', 'diogenes', 0.6), ma = onW('c3c', 'man', 0.5), fu = onW('c3c', 'full', 0.6);
  bazaarSet(t, d, { mx: lerp(-W * 0.05, W * 0.55, ease(mxk)), cam: camL(t, d, 1.0, 1.08, 30, 0, H * 0.62) });
  chipAt('WHINFIELD: THE MONK IS DIOGENES', W / 2, 90, di, '#8FE0E0', 30);
  if (ma > 0) withT(W * 0.62, H * 0.3, lerp(0.7, 1, back(ma)), 0, () => alpha(ma, () => { P(rr(-170, -50, 340, 100, 40), 'rgba(242,232,210,0.95)', null); txt('“A man.”', 0, 2, 46, '#0D2C4C', 'CrimsonText', 700); }));
  if (fu > 0) withT(W * 0.25, H * 0.24, lerp(0.7, 1, back(fu)), 0, () => alpha(fu, () => { P(rr(-280, -50, 560, 100, 40), 'rgba(242,232,210,0.95)', null); txt('“The bazaar is full of men!”', 0, 2, 40, '#24170C', 'CrimsonText', 700); })); };
DRAW.L25 = (t, d) => { bazaarSet(t, d, { mx: W * 0.6, crowd: 10, cam: { zoom: 1.08 + 0.03 * ease(t / d), px: 0, py: 0, cy: H * 0.6 } }); ctx.fillStyle = 'rgba(0,4,10,0.5)'; ctx.fillRect(0, 0, W, H);
  qCard('q4', QT4, CITE5, ['walks', 'straight', 'anger', 'man'], Object.assign({ cy: 470, pw: 1500, size: 54 }, TEAL)); };
DRAW.L26 = (t, d) => { const nv = onW('c3e', 'never', 0.6), rd = onW('c3f', 'road', 0.8), de = onW('c3f', 'desire', 0.8), ev = onW('c3f', 'everyone', 0.6), st = onW('c3g', 'straight', 0.8), wy = onW('c3g', 'walks', 1.2);
  const wk = GT >= at('c3g', kw('c3g', 'walks')) - 0.1 && kw('c3g', 'walks') > 3;
  roadsSet(t, d, { r1: rd, r2: de, twist: wy * Math.sin(t * 2.5) * 0.8, walker: (hy) => { const k = clamp(since('c3f', 0) / 9); const y = lerp(H * 0.98, hy + 120, ease(k)), s = lerp(0.85, 0.35, ease(k)); const x = W / 2 - lerp(60, 330, ease(k)) + (wy > 0 ? Math.sin(t * 3) * 120 * wy : 0); monk(x, y, s, t, { lamp: 0.8 }); } });
  if (nv > 0 && rd < 1) withT(W / 2, H * 0.25, 1, 0, () => alpha(nv * (1 - rd), () => { txt('“never gets angry”', 0, 0, 60, '#FFF3DC', 'CrimsonText', 700); line(-260, 0, 260 * (2 * nv - 1), 0, '#C0392B', 8); }));
  if (ev > 0) chipAt('EVERYONE WALKS IT', W / 2, 90, ev * (1 - st), '#8FE0E0', 34);
  if (st > 0) stampWord('WALK IT STRAIGHT…', W * 0.3, H * 0.16, 70, '#FFE2A0', st, -0.03); if (wy > 0) stampWord('…OR IT WALKS YOU', W * 0.7, H * 0.26, 70, '#FF8A6A', wy, 0.03); };
DRAW.L27 = (t, d) => { const te = onW('c3h', 'temple', 0.5), mk = onW('c3h', 'market', 0.6), tf = onW('c3h', 'traffic', 0.4), gc = onW('c3h', 'chat', 0.4), dn = onW('c3h', 'dinner', 0.4), stg = onW('c3h', 'stings', 0.5);
  if (GT < at('c3h', kw('c3h', 'traffic')) - 0.15) { bazaarSet(t, d, { mx: W * 0.3 + t * 40, cam: camL(t, d, 1.05, 1.1, 14, 0, H * 0.6) }); if (te > 0) withT(W * 0.3, H * 0.22, 1, 0, () => alpha(te * (1 - mk), () => { txt('NOT IN A TEMPLE', 0, 0, 56, '#FFF3DC', 'Oswald', 700); line(-240, 0, 240, 0, '#C0392B', 8); })); if (mk > 0) stampWord('IN THE MARKET', W * 0.66, H * 0.2, 80, '#FFE2A0', mk); return; }
  fullFill(grad(0, H, R.sky0, '#0A2440')); const panels = [['IN TRAFFIC', tf], ['IN THE GROUP CHAT', gc], ['AT THE DINNER TABLE', dn]];
  panels.forEach(([s, k], i) => { if (k <= 0) return; const x = W * (0.2 + i * 0.3); withT(x, H * 0.5 + (1 - k) * 60, 1, 0, () => alpha(k, () => { P(rr(-260, -300, 520, 600, 22), 'rgba(6,18,34,0.92)', '#3FA7A8', 3); txt(s, 0, -250, 34, '#8FE0E0', 'Oswald', 700);
    if (i === 0) { P(rr(-200, 60, 400, 120, 30), '#0A0A10', '#FF6A4A', 3); P(circ(-130, 190, 34), '#050505', null); P(circ(130, 190, 34), '#050505', null); glow(0, -60, 120, '#FF3A2A', 0.5); P(rr(-40, -150, 80, 180, 14), '#0A0A10', null); P(circ(0, -110, 24), '#FF3A2A', null); P(circ(0, -40, 24), '#3A2A0A', null); }
    if (i === 1) { thornBubble(-40, -120, 300, 80, 1, 'lol nice try'); P(rr(-90, -10, 260, 70, 18), 'rgba(63,167,168,0.9)', null); txt('…typing', 40, 25, 26, '#FFF', 'Montserrat', 700); thornBubble(20, 120, 320, 80, stg, 'that was low'); }
    if (i === 2) { P(ell(0, 120, 220, 50), '#2A1A10', null); for (let k2 = 0; k2 < 4; k2++) person(-180 + k2 * 120, 90, 0.35, { sit: true, col: '#030508', rim: k2 === 2 ? '#FF8A6A' : '#8FE0E0', rimA: 0.6 }); P(ell(0, 110, 60, 16), '#B8892E', null); } })); });
  if (stg > 0) serifLabel('…when someone says the thing that stings.', W / 2, H * 0.9, 50, '#FFB09A', stg, true); };
DRAW.L28 = (t, d) => { const hu = onW('c3i', 'human', 0.8), fu = onW('c3i', 'furious', 0.6), ms = onW('c3i', 'measure', 0.6);
  bazaarSet(t, d, { mx: W * 0.08, lamp: 1, crowd: 0, cam: camL(t, d, 1.0, 1.06, 12, 0, H * 0.6), mid: (gy) => { for (let i = 0; i < 9; i++) { const x = W * (0.25 + i * 0.08), lit = i === 4 ? hu : 0; walker(x, gy + 50 + (i % 2) * 20, 0.95, t * 0.2, i, { col: '#02040A', rim: lit > 0 ? '#FFE2A0' : 'rgba(255,90,60,0.8)', rimA: 0.4 + 0.5 * (i === 4 ? hu : fu * 0.6) }); if (lit > 0) glow(x, gy - 60, 220, '#FFE2A0', 0.4 * lit); if (i !== 4 && fu > 0) glow(x, gy - 90, 80, '#FF4A2A', 0.25 * fu); } } });
  if (ms > 0) chipAt('NOT A TACTIC · A MEASURE OF WHO YOU ARE', W / 2, 90, ms, '#8FE0E0', 30); if (hu > 0) stampWord('STAY HUMAN', W * 0.57, H * 0.24, 86, '#FFE2A0', hu); };
// ---- CHAPTER 4
DRAW.L29 = (t, d) => { const se = onW('c4b', 'secrets', 0.8), hi = onW('c4b', 'hidden', 0.8), wa = onW('c4b', 'way', 1.0);
  fullFill(grad(0, H, R.sky0, R.sky2)); starsT(t, 140, H, 21); glow(W / 2, H * 0.55, 700, R.teal, 0.2); heartLantern(W / 2, H * 0.55 + Math.sin(t) * 8, 1.4, t, 0.15 + 0.85 * wa);
  if (se > 0) serifLabel('secrets of the heart', W / 2, H * 0.16, 64, '#FFF3DC', se, true); if (hi > 0) chipAt('EVEN HIDDEN WRONGS', W * 0.5, H * 0.8, hi, '#8FE0E0', 32); };
DRAW.L30 = (t, d) => { fullFill(grad(0, H, R.sky0, R.sky2)); starsT(t, 120, H, 21); heartLantern(W / 2, H * 0.6, 1.3, t, 1); ctx.fillStyle = 'rgba(0,4,10,0.5)'; ctx.fillRect(0, 0, W, H);
  qCard('q5', QT5, CITE3, ['passion', 'angry', 'betrays', 'secrets'], Object.assign({ cy: 470, pw: 1450, size: 60 }, TEAL)); };
DRAW.L31 = (t, d) => { const es = onW('c4c', 'essence', 0.6), tk = onW('c4c', 'talk', 0.6), hd = onW('c4c', 'hide', 0.6), bo = onW('c4d', 'boss', 0.6), fe = onW('c4d', 'fear', 0.6), mi = onW('c4d', 'minute', 0.8);
  fullFill(grad(0, H, '#0A0608', '#020104')); glow(W * 0.3, H * 0.5, 600, '#5A1410', 0.3 * (0.4 + tk)); const [mx, my] = headProfile(W * 0.24, H * 0.55, 1.4, { col: '#050304', rim: '#FF8A6A', rimA: 0.7, heat: tk });
  chipAt('IN ESSENCE', W * 0.24, 90, es, '#8FE0E0', 32);
  const items = [['WHAT YOU REALLY THINK OF YOUR BOSS', bo], ['THE FEAR YOU NEVER ADMITTED', fe], ['THE THING YOU MEANT TO HIDE', hd]];
  items.forEach(([s, k], i) => { if (k <= 0) return; const u = clamp(k); const x = lerp(mx, W * (0.68 + (i % 2) * 0.06), easeOut(u)), y = lerp(my, H * (0.26 + i * 0.2), easeOut(u)); slip(s, x, y, u, (i - 1) * 0.05, '#FFE8D8', 'rgba(120,20,12,0.88)', 30); });
  if (mi > 0) withT(W * 0.86, H * 0.86, 1, 0, () => alpha(mi, () => { P(circ(0, 0, 70), '#0A0608', '#FF6A4A', 6); const a = -1.57 + 6.283 * clamp(since('c4d', kw('c4d', 'minute')) / 2); line(0, 0, Math.cos(a) * 50, Math.sin(a) * 50, '#FF6A4A', 6); txt('1 MIN', 0, 100, 30, '#FF8A6A', 'Oswald', 700); })); };
DRAW.L32 = (t, d) => { const ca = onW('c4e', 'careful', 0.6), hd = onW('c4e', 'hidden', 0.6), me = onW('c4f', 'meet', 0.8), to = onW('c4f', 'tongue', 0.6);
  splitMV(t, d, { left: (mx, my) => { thinker(mx - 40, my + 20, 0.9, t, M.gold2, 0.9); candleM(mx + 240, my + 10, t, 0.9, 90); if (ca > 0) chipAt('THREATS → MORE CAREFUL', mx, H * 0.2, ca, M.gold, 30); },
    right: (bx, by) => { heartLantern(bx, by - 330, 0.8, t, hd); if (hd > 0) chipAt('ANGRY TALK → GIVES YOU AWAY', bx, H * 0.2, hd, '#8FE0E0', 30); } });
  if (me > 0) { ctx.fillStyle = `rgba(0,0,0,${0.55 * me})`; ctx.fillRect(0, 0, W, H); withT(W / 2, H * 0.48, lerp(0.7, 1, back(me)), 0, () => alpha(me, () => { glow(0, 0, 300, '#FF6A4A', 0.3); const m = new Path2D('M-160 0 Q0 -90 160 0 Q0 110 -160 0 Z'); P(m, '#3A0A08', '#FFB09A', 6); P(new Path2D('M-90 10 Q0 70 90 10 Q0 40 -90 10 Z'), '#C0392B', null); })); }
  if (me > 0) { stampWord('NOT THE FEELING…', W / 2, H * 0.18, 72, '#FFFFFF', onW('c4f', 'feeling', 0.5)); stampWord('…THE TONGUE.', W / 2, H * 0.74, 96, '#FF6A4A', to); } };
// ---- CHAPTER 5
DRAW.L33 = (t, d) => { const df = onW('c5a', 'different', 0.6), hp = onW('c5b', 'help', 0.6), co = onW('c5b', 'cost', 0.8), no = onW('c5b', 'nothing', 0.8);
  splitMV(t, d, { sx: lerp(0.5, 0.62, hp), left: (mx, my) => { thinker(mx - 140, my + 20, 0.85, t, M.gold2, 0.9); if (co > 0) withT(mx + 120, my - 380, 0.9, 0, () => alpha(co, () => scale(0, 0, 1, 0.45 * co - 0.6 * no, t, () => slip('INSULT', 0, 0, 1, 0, '#FFE8D8', 'rgba(120,20,12,0.9)', 26), () => slip('SILENCE', 0, 0, 1, 0, '#24170C', 'rgba(232,214,174,0.95)', 26)))); },
    right: (bx, by) => { alpha(1 - hp * 0.6, () => whirler(bx, by + 10, 0.62, t, t * 2.2, R.teal2, 0.85)); } });
  serifLabel('they want different things', W / 2, H * 0.1, 56, '#FFF3DC', df * (1 - hp), true);
  if (hp > 0) chipAt("MACHIAVELLI'S QUESTION: DOES THIS HELP ME?", W * 0.31, 150, hp, M.gold, 30); if (no > 0) { chipAt('INSULTS COST YOU', W * 0.31, H * 0.68, co, '#FF8A6A', 30); chipAt('SILENCE COSTS NOTHING', W * 0.31, H * 0.76, no, M.gold, 30); } };
DRAW.L34 = (t, d) => { const en = onW('c5c', 'energy', 0.6), ws = onW('c5c', 'wasted', 0.8), pr = onW('c5c', 'practice', 0.6), mv = onW('c5c', 'moves', 0.8);
  fullFill(grad(0, H, '#140808', '#030102')); glow(W / 2, H * 0.5, 600, '#8E1B1B', 0.25); const fx = W * 0.5, fy = H * 0.5;
  withT(fx, fy, 1 + 0.05 * Math.sin(t * 5), 0, () => { glow(0, 0, 260 * (0.5 + en), '#FF6A2A', 0.6); for (let i = 0; i < 5; i++) { const h = 120 + 40 * Math.sin(t * 7 + i); P(new Path2D(`M${-60 + i * 30} 60 Q${-80 + i * 30} ${-h * 0.4} ${-40 + i * 30} ${-h} Q${-10 + i * 30} ${-h * 0.4} ${-20 + i * 30} 60 Z`), i % 2 ? '#FFD27A' : '#FF7A2A', null); } });
  if (ws > 0) { for (let i = 0; i < 7; i++) { const k = clamp(ws * 2 - i * 0.15); const x = lerp(fx - 60, W * 0.12 + i * 30, k), y = lerp(fy, H * 0.2 - i * 10, k); alpha(1 - k * 0.8, () => P(circ(x, y, 30 + k * 40), 'rgba(90,80,80,0.5)', null)); } chipAt('INSULTS → SMOKE', W * 0.18, H * 0.7, ws, '#A09090', 30); }
  if (pr > 0) { const rot = since('c5c', kw('c5c', 'practice')) * 1.2 * (0.3 + mv); withT(W * 0.8, H * 0.45, 1, 0, () => alpha(pr, () => { wheel(0, 0, 140, rot, '#E2B04A'); wheel(150, 120, 80, -rot * 1.75, '#C9962E'); })); arrowPath(fx + 80, fy, W * 0.68, H * 0.25, W * 0.74, H * 0.42, pr, '246,210,122', 6);
    chipAt('PRACTICE · PREPARATION · YOUR WORK', W * 0.78, H * 0.72, pr, M.gold, 30); }
  if (mv > 0) stampWord('IT MOVES THINGS', W / 2, H * 0.14, 84, M.gold2, mv); chipAt('ANGER = ENERGY', W / 2, H * 0.74, en * (1 - pr), '#FF8A6A', 32); };
DRAW.L35 = (t, d) => { const be = onW('c5d', 'become', 0.6), sw = onW('c5d', 'swallowing', 0.6), st = onW('c5d', 'straight', 0.8);
  roadsSet(t, d, { l1: 'ANGER', l2: '', r1: 1, r2: 0, walker: (hy) => { const k = clamp(t / d); const y = lerp(H * 0.98, hy + 140, ease(k)), s = lerp(0.85, 0.4, ease(k)); monk(W / 2 - lerp(60, 280, ease(k)), y, s, t, { lamp: 1 }); } });
  chipAt("RUMI'S QUESTION: WHO DO YOU BECOME?", W / 2, 90, be, '#8FE0E0', 32); if (sw > 0) slip('a cruel word… swallowed', W * 0.72, H * 0.3, sw * (1 - st * 0.5), 0.04, '#E8F8FF', 'rgba(13,44,76,0.9)', 30);
  if (st > 0) stampWord('WALKING STRAIGHT', W * 0.7, H * 0.68, 84, '#FFE2A0', st); };
DRAW.L36 = (t, d) => { const bo = onW('c5e', 'both', 0.6), mi = onW('c5e', 'mind', 0.6), he = onW('c5e', 'heart', 0.6), fi = onW('c5f', 'fight', 0.6), ys = onW('c5f', 'yourself', 0.6);
  splitMV(t, d, { left: (mx, my) => { thinker(mx - 40, my + 20, 0.9, t, M.gold2, 0.9); if (mi > 0) chipAt('MIND: SEE TOMORROW\'S COST', mx, H * 0.2, mi, M.gold, 30); if (fi > 0) serifLabel("won't lose the fight", mx, H * 0.38, 50, '#FFE2A0', fi, true); },
    right: (bx, by) => { monk(bx - 80, by + 10, 0.9, t, { lamp: 1 }); if (he > 0) chipAt('HEART: SEE THE PERSON', bx, H * 0.2, he, '#8FE0E0', 30); if (ys > 0) serifLabel("won't lose yourself", bx, H * 0.38, 50, '#BFF0F0', ys, true); } });
  if (bo > 0) stampWord('YOU NEED BOTH', W / 2, H * 0.72, 80, '#FFFFFF', bo * (1 - mi)); };
DRAW.L37 = (t, d) => { const sp = onW('c5g', 'spoken', 0.6), ca = onW('c5g', 'carried', 0.8), stn = onW('c5g', 'strength', 0.8);
  fullFill(grad(0, H, lerpC('#140808', '#061230', ca), '#020104')); glow(W / 2, H * 0.5, 700, ca > 0.5 ? R.teal : '#8E1B1B', 0.3);
  serifLabel('neither weapon nor poison — on its own', W / 2, H * 0.12, 54, '#FFF3DC', on('c5g', 0, 0.6) * (1 - sp), true);
  if (sp > 0) { const k = clamp(since('c5g', kw('c5g', 'spoken')) / 2.2); alpha(1 - ca, () => { arrowPath(W * 0.3, H * 0.6, W * 0.85, H * 0.05, W * 0.33, H * 0.62, k, '255,106,58', 9); person(W * 0.3, H * 0.95, 0.75, { col: '#050304', rim: '#FF8A6A' }); }); chipAt('SPOKEN IN THE HEAT: POINTED BACK AT YOU', W / 2, H * 0.12, sp * (1 - ca), '#FF8A6A', 30); }
  if (ca > 0) { alpha(ca, () => { monk(W * 0.45, H * 0.95, 1.0, t, { lamp: 0.5 + 0.5 * stn }); glow(W * 0.53, H * 0.6, 500 * (0.5 + stn), '#FFE2A0', 0.3 * ca); }); if (stn > 0) stampWord('STRENGTH', W / 2, H * 0.22, 120, '#FFE2A0', stn); } };
// ---- CHAPTER 6
DRAW.L38 = (t, d) => { const ng = onW('c6a', 'tonight', 0.5), an = onW('c6b', 'anger', 0.6), wr = onW('c6b', 'write', 0.8), dn = onW('c6b', 'send', 0.5), mo = onW('c6b', 'morning', 0.8);
  bedroomSet(t, d, { morning: 0, clock: '23:47', px: W * 0.42, ps: 1.1, screen: () => { draft(['If you think I will', 'just sit here and', 'take that, you…'], wr, -200); sendBtn(160, an, 1); if (dn > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${dn})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-80, 150); ctx.lineTo(80, 222); ctx.moveTo(80, 150); ctx.lineTo(-80, 222); ctx.stroke(); ctx.restore(); } } });
  chipAt('ONE MOVE · TONIGHT', W * 0.42, 90, ng, M.gold, 34); if (mo > 0) stampWord('WAIT UNTIL MORNING', W * 0.72, H * 0.7, 72, '#FFE2A0', mo); };
DRAW.L39 = (t, d) => { const rd = onW('c6c', 'read', 0.6), q1 = onW('c6c', 'help', 0.6), q2 = onW('c6c', 'straight', 0.6), de = onW('c6d', 'delete', 0.8), ca = onW('c6d', 'calmer', 0.6), sr = onW('c6d', 'stronger', 0.6);
  bedroomSet(t, d, { morning: 0.3 + 0.7 * clamp(t / 2.5), clock: '07:10', px: W * 0.42, ps: 1.1, screen: () => { alpha(1 - de, () => draft(['If you think I will', 'just sit here and', 'take that, you…'], 1, -200)); if (de > 0) alpha(de * (1 - ca), () => { P(rr(-100, -150, 200, 60, 14), 'rgba(255,255,255,0.12)', null); txt('DELETED', 0, -120, 28, '#FFB09A', 'Oswald', 700); }); draft(['Can we talk about', 'what happened today?'], ca, 40, '#0D2C4C', false); } });
  chipAt('DOES THIS HELP ME… OR JUST FEEL GOOD?', W * 0.74, H * 0.3, q1, '#FF8A6A', 30); chipAt('IS THIS ME, WALKING STRAIGHT?', W * 0.74, H * 0.42, q2, '#8FE0E0', 30);
  if (sr > 0) stampWord('CALMER · SHARPER · STRONGER', W * 0.72, H * 0.72, 54, '#FFE2A0', sr); };
DRAW.L40 = (t, d) => { const sv = onW('c6e', 'angry', 0.6), nm = onW('c6e', 'names', 0.5), sp = onW('c6e', 'stopped', 0.6), fo = on('c6f', 0, 0.5);
  splitMV(t, d, { left: (mx, my) => { thinker(mx - 40, my + 20, 0.9, t, M.gold2, 0.9); }, right: (bx, by) => { monk(bx - 80, by + 10, 0.9, t, { lamp: 1 }); } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  withT(W / 2, H * 0.4, lerp(0.8, 1, back(sv)), 0, () => alpha(sv, () => { P(rr(-560, -130, 1120, 260, 40), 'rgba(242,236,224,0.95)', null); P(poly([-40, 128, 40, 128, 0, 190]), 'rgba(242,236,224,0.95)', null); txt('What angry message are you', 0, -50, 52, '#24170C', 'Montserrat', 800); txt('glad you never sent?', 0, 20, 52, '#24170C', 'Montserrat', 800);
    alpha(sp, () => txt('No names. Just: what stopped you?', 0, 90, 34, '#8E1B1B', 'CrimsonText', 700)); }));
  if (fo > 0) stampWord('FOLLOW AWAZZZZ', W / 2, H * 0.74, 84, M.gold2, fo); };
DRAW.L41 = (t, d) => { endCard(t, d); };
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  const u = T - s.start; ctx.save(); DRAW[s.id](u, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  if (u < 0.15 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.15})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.08) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.08})`; ctx.fillRect(0, 0, W, H); }
  vign(0.5); grain(T);
  if (s.id !== 'L41') { chapterCard(s, u); watermark(T); captions(); }
}
function drawThumb() {
  GT = 30; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  splitMV(3, 8, { left: (mx, my) => { thinker(mx - 120, my + 20, 0.95, 3, M.gold2, 0.95); dagger(mx + 230, my - 330, 1.0, -0.15, 1); }, right: (bx, by) => { monk(bx - 160, by + 10, 0.95, 3, { lamp: 1 }); vial(bx + 230, by - 300, 0.95, 0.1, 1, 3); } });
  vign(0.45);
  bigText('ANGER', W / 2, 250, 220, '#FFFFFF', 1); bigText('WEAPON', W * 0.25, 560, 120, '#FF8A6A', 1); bigText('POISON', W * 0.75, 560, 120, '#8FE8C8', 1); bigText('OR', W / 2, 560, 80, M.gold2, 1);
  withT(W * 0.25, 90, 1, 0, () => { P(rr(-190, -40, 380, 80, 40), 'rgba(90,14,14,0.95)', M.gold2, 4); txt('MACHIAVELLI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  withT(W * 0.75, 90, 1, 0, () => { P(rr(-110, -40, 220, 80, 40), 'rgba(14,70,80,0.95)', M.gold2, 4); txt('RUMI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H - 110, 62, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 62, H - 172, 124, 124); ctx.restore();
}
function grabThumb() { drawThumb(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
