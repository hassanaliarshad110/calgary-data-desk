
// ===== LONG (16:9) scenes — "Envy: Fire or Signal?"
const DRAW = {};
const SERV = (o = {}) => [{ x: W * 0.24, charm: true, k: o.c ?? 1, f: 1, ...(o.co || {}) }, { x: W * 0.76, charm: false, k: o.p ?? 1, f: -1, lean: o.pl ?? 0, ...(o.po || {}) }];
// ---- COLD OPEN
DRAW.L01 = (t, d) => { const m = onW('h1', 'job', 0.5), c = onW('h1', 'type', 1.6), b = onW('h1', 'burn', 0.6);
  aptNight(t, d, { ember: b, phone: 1, cam: camL(t, d, 1.0, 1.06, 10, 0, H * 0.6) });
  chatPhone(t, W * 0.74, H * 0.47, 0.95, m, c, b); };
DRAW.L02 = (t, d) => { const e = onW('n1', 'envy', 0.6), al = onW('n1', 'admit', 0.8);
  aptNight(t, d, { ember: 0.5 + 0.5 * e, phone: 0.4, sx: W * 0.5, cam: camL(t, d, 1.12, 1.22, 0, 0, H * 0.55) });
  if (e > 0) stampWord('ENVY', W / 2, H * 0.2, 150, J.env2, e, 0); if (al > 0) serifLabel('the feeling nobody admits to', W / 2, H * 0.33, 50, '#E8FFD8', al, true); };
DRAW.L03 = (t, d) => { const m = onW('n2', 'machiavelli', 0.6), wr = onW('n2', 'wreck', 0.6), co = onW('n2', 'coldly', 0.6);
  florenceNight(t, d, { cam: camL(t, d, 1.0, 1.08, 30, 0, H * 0.6), near: () => { robed(W * 0.24, H + 40, 1.1, { col: '#050307', rim: M.gold2, rimA: 0.7 * m, capCol: '#7A1414' }); } });
  chipAt('FLORENCE · EARLY 1500s', W / 2, 90, m, M.gold, 32); if (wr > 0) { glow(W * 0.62, H * 0.5, 300, J.env, 0.2 * wr); serifLabel('envy wrecks a decent man’s plans', W * 0.62, H * 0.42, 52, '#E8FFD8', wr, true); }
  if (co > 0) stampWord('COLDLY.', W * 0.62, H * 0.6, 90, '#BFE3FF', co); };
DRAW.L04 = (t, d) => { const r = onW('n3', 'rumi', 0.6), k = onW('n3', 'king', 0.6), tw = onW('n3', 'two', 0.6), tg = onW('n3', 'tongues', 0.6);
  palaceSet(t, d, { cam: camL(t, d, 1.0, 1.07, 18, 0, H * 0.6), servants: SERV({ c: tw, p: tw }) });
  chipAt('KONYA · RUMI’S MASNAVI', W / 2, 90, r, J.teal2, 32); if (tg > 0) stampWord('A TEST FOR TONGUES', W / 2, H * 0.24, 80, '#FFE2A0', tg); };
DRAW.L05 = (t, d) => { const f = onW('n4', 'fire', 0.5), sg = onW('n4', 'signal', 0.5), mv = onW('n4', 'mind', 0.5), hv = onW('n4', 'heart', 0.5);
  splitMV(t, d, { left: (mx, my) => { envyFlame(mx + 90, my - 40, 1.3, t, 0.3 + 0.7 * f); thinker(mx - 260, my + 20, 0.7, t, M.gold2, 0.7 * mv); }, right: (bx, by) => { signalCompass(bx, by - 330, 170, t, sg, { to: -0.7 }); whirler(bx + 220, by + 10, 0.5, t, t * 2.2, R.teal2, 0.85 * hv); } });
  stampWord('FIRE?', W * 0.25, H * 0.16, 100, '#FFB06A', f, -0.03); stampWord('SIGNAL?', W * 0.75, H * 0.16, 100, '#BFF0F0', sg, 0.03);
  if (mv > 0) { serifLabel('MIND', W * 0.25, H * 0.3, 56, M.gold2, mv); serifLabel('HEART', W * 0.75, H * 0.3, 56, R.teal2, hv); } };
// ---- CHAPTER 1: THE KING'S TEST
DRAW.L06 = (t, d) => { const m = onW('c1a', 'masnavi', 0.8);
  konyaNight(t, d, { cam: camL(t, d, 1.0, 1.08, 26, 0, H * 0.6), near: (hy) => { for (let i = 0; i < 5; i++) lantern(W * (0.1 + i * 0.2), hy - 60 + (i % 2) * 40, 0.55, t + i, 300); } });
  chipAt('KONYA · 13th CENTURY', W / 2, 90, on('c1a', 0, 0.5), J.teal2, 32);
  if (m > 0) withT(W / 2, H * 0.42, lerp(0.8, 1, back(m)), 0, () => alpha(m, () => { P(rr(-330, -60, 660, 120, 14), 'rgba(4,14,26,0.82)', '#C9962E', 3); txt('THE MASNAVI', 0, -12, 52, '#FFF3DC', 'CrimsonText', 700); txt('a long poem made of stories', 0, 34, 28, J.teal2, 'CrimsonText', 600); })); };
DRAW.L07 = (t, d) => { const tw = onW('c1b', 'two', 0.6), qw = onW('c1b', 'quick', 0.6), ch = onW('c1b', 'charmed', 0.6);
  palaceSet(t, d, { cam: camL(t, d, 1.02, 1.1, 20, 0, H * 0.6), hand: ch > 0 ? -0.9 - 0.3 * ch : null, servants: [{ x: W * 0.28, charm: true, k: tw, glow: 0.25 * qw, arm: -0.4 - 0.4 * Math.abs(Math.sin(t * 3)) * qw }, { x: W * 0.8, charm: false, k: tw * 0.6, f: -1 }] });
  chipAt('BOOK II · THE KING AND HIS TWO SLAVES', W / 2, 90, on('c1b', 0, 0.5), J.teal2, 30);
  if (qw > 0) for (let i = 0; i < 6; i++) { const u = ((t * 0.4 + i / 6) % 1) * qw; P(circ(W * 0.32 + u * 260, H * 0.42 - u * 120 + Math.sin(i * 2) * 30, 6 * (1 - u)), `rgba(246,210,122,${0.9 * (1 - u)})`, null); }
  if (ch > 0) stampWord('CHARMED', W * 0.5, H * 0.18, 72, M.gold2, ch); };
DRAW.L08 = (t, d) => { const br = onW('c1c', 'breath', 0.6), fa = onW('c1c', 'farther', 1.2);
  palaceSet(t, d, { cam: camL(t, d, 1.04, 1.1, -16, 0, H * 0.6), hand: -0.2 - 0.4 * fa, servants: [{ x: W * 0.24, charm: true, k: 0.5 }, { x: lerp(W * 0.64, W * 0.84, ease(fa)), charm: false, k: 1, f: -1, lean: 0.06 }] });
  chipAt('THE SECOND SERVANT', W * 0.72, 90, on('c1c', 0, 0.5), J.teal2, 30); if (fa > 0) serifLabel('“sit at a distance…”', W * 0.56, H * 0.3, 50, '#FFF3DC', fa, true); };
DRAW.L09 = (t, d) => { const ba = onW('c1d', 'bath', 0.6), te = onW('c1d', 'test', 0.6);
  bathSet(t, d, { walker: lerp(W * 0.35, W * 0.62, ease(clamp(t / d))), wf: 1, cam: camL(t, d, 1.04, 1.12, 10, 0, H * 0.5) });
  chipAt('THE BATH HOUSE', W / 2, 90, ba, J.teal2, 30); if (te > 0) stampWord('…AND SETS A TEST', W / 2, H * 0.26, 80, '#FFE2A0', te); };
DRAW.L10 = (t, d) => { const th = onW('c1e', 'thief', 0.4), di = onW('c1e', 'dishonest', 0.4), bb = onW('c1e', 'badly', 0.4);
  palaceSet(t, d, { kx: W * 0.42, ks: 0.9, cam: camL(t, d, 1.08, 1.16, 10, 0, H * 0.6), hand: -0.25, servants: [{ x: W * 0.72, charm: false, k: 1, f: -1, lean: 0.03 }] });
  slip('THIEF', W * 0.6, H * 0.30, th, -0.08, '#FFE8D8', 'rgba(120,20,12,0.85)', 40); slip('DISHONEST', W * 0.78, H * 0.22, di, 0.06, '#FFE8D8', 'rgba(120,20,12,0.85)', 40); slip('BADLY BEHAVED', W * 0.66, H * 0.42, bb, -0.04, '#FFE8D8', 'rgba(120,20,12,0.85)', 36);
  chipAt('“YOUR FRIEND SAYS…”', W * 0.42, 90, on('c1e', 0, 0.5), '#FFB09A', 30); };
DRAW.L11 = (t, d) => { const ex = onW('c1f', 'explode', 0.5), tr = onW('c1f', 'truthful', 0.6);
  palaceSet(t, d, { kx: W * 0.3, ks: 0.85, cam: camL(t, d, 1.06, 1.1, 8, 0, H * 0.6), servants: [{ x: W * 0.72, charm: false, k: 1, f: -1, glow: 0.3 * tr, glowCol: J.teal2 }] });
  if (!act('q1', 0.6) && ex > 0) stampWord('NO EXPLOSION', W * 0.62, H * 0.2, 70, J.teal2, ex * (1 - tr * 0.6));
  if (LINES.q1) { const k = seg(GT, at('q1', 0) - 0.6, at('q1', 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${0.45 * k})`; ctx.fillRect(0, 0, W, H); } }
  qCard('q1', QJ1, CITE_K, ['faults', 'myself'], { cy: 430, pw: 1340, ...TEAL }); };
DRAW.L12 = (t, d) => { const fa = onW('c1g', 'faults', 0.5), af = onW('c1g', 'affection', 0.5), lo = onW('c1g', 'loyalty', 0.5), ge = onW('c1g', 'generosity', 0.5);
  palaceSet(t, d, { kx: W * 0.3, ks: 0.85, hand: -0.6, cam: camL(t, d, 1.0, 1.06, 14, 0, H * 0.6), servants: [{ x: W * 0.74, charm: false, k: 1, f: -1, glow: 0.2 + 0.3 * ge, glowCol: J.teal2 }] });
  if (fa > 0) serifLabel('“Now tell his faults.”', W * 0.3, H * 0.14, 50, '#FFF3DC', fa * (1 - af), true);
  [['AFFECTION', af, 0.16], ['LOYALTY', lo, 0.28], ['GENEROSITY', ge, 0.40]].forEach(([s, k, y]) => { if (k > 0) withT(W * 0.56, H * y, lerp(0.7, 1, back(k)), 0, () => alpha(k, () => { P(rr(-170, -34, 340, 68, 34), 'rgba(6,30,40,0.85)', J.teal2, 2); txt(s, 0, 2, 36, '#FFF3DC', 'Oswald', 700); })); });
  if (ge > 0) chipAt('HIS “FAULTS”', W * 0.56, H * 0.06 + 30, ge, M.gold, 26); };
DRAW.L13 = (t, d) => { const ha = onW('c1h', 'handsome', 0.6), si = onW('c1h', 'sighs', 0.6), fr = onW('c1h', 'friend', 0.6);
  palaceSet(t, d, { kx: W * 0.62, ks: 0.85, hand: -0.5 * ha, cam: camL(t, d, 1.0, 1.06, -14, 0, H * 0.6), servants: [{ x: lerp(-100, W * 0.3, ease(clamp(t / 2.5))), charm: true, k: 1, glow: 0.3 * ha }] });
  for (let i = 0; i < 6; i++) glow(W * 0.3 + Math.sin(t + i) * 60, H * 0.5 - ((t * 60 + i * 50) % 300), 80, '#CFE8EC', 0.08 * (1 - ha * 0.5));
  if (fr > 0) withT(W * 0.62, H * 0.18, 1, 0, () => alpha(fr, () => { P(rr(-420, -50, 840, 100, 24), 'rgba(242,236,224,0.94)', null); txt('“If only it weren’t for what your friend says…”', 0, 2, 32, '#24170C', 'CrimsonText', 700); })); };
DRAW.L14 = (t, d) => { const df = onW('c1i', 'double', 0.4), bo = onW('c1i', 'boils', 0.6), ins = onW('c1i', 'insult', 0.6), en = onW('c1i', 'enough', 0.4);
  palaceSet(t, d, { kx: W * 0.58, ks: 0.85, hand: en > 0 ? lerp(-0.2, -2.6, en) : -0.3, cam: camL(t, d, 1.06, 1.14, 0, 0, H * 0.6), servants: [{ x: W * 0.34, charm: true, k: 1, rimA: 0.9, mouth: bo * (1 - en * 0.7), mouthCol: '#FF4A2A', glow: 0.3 * bo, glowCol: '#FF4A2A' }] });
  if (df > 0 && bo <= 0) stampWord('“DOUBLE-FACED”', W * 0.58, H * 0.2, 70, '#FFB09A', df);
  if (bo > 0) { flash(since('c1i', kw('c1i', 'boils')), '255,80,40', 0.3, 0.25); const words = ['LIAR!', 'SNAKE!', 'FILTHY!', 'GREEDY!', 'DOG!', 'NOTHING!']; words.forEach((s, i) => { const k = clamp(ins * 3 - i * 0.35) * (1 - en); slip(s, W * (0.2 + (i % 3) * 0.13) + Math.sin(t * 8 + i) * 4, H * (0.16 + Math.floor(i / 3) * 0.12 + (i % 2) * 0.04), k, (i % 2 ? 1 : -1) * 0.08, '#FFE8D8', 'rgba(120,20,12,0.85)', 34); }); }
  if (en > 0) stampWord('ENOUGH.', W * 0.58, H * 0.32, 110, '#FFFFFF', en); };
DRAW.L15 = (t, d) => { palaceSet(t, d, { kx: W * 0.5, cam: { zoom: 1.04, px: 0, py: 0, cy: H * 0.6 }, hand: -1.2, servants: [{ x: W * 0.2, charm: true, k: 1, rimA: 0.4, mouth: 0.5, glow: 0.2, glowCol: '#5A1A0A' }, { x: W * 0.8, charm: false, k: 1, f: -1, glow: 0.35, glowCol: J.teal2 }] }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  qCard('q2', QJ2, CITE_K, ['spirit', 'foul', 'mouth'], { cy: 470, pw: 1300, size: 62 }); };
DRAW.L16 = (t, d) => { const sb = onW('c1j', 'same', 0.6), on1 = onW('c1j', 'only', 0.6);
  splitMV(t, d, { left: (mx, my) => { turbanMan(mx, my + 10, 0.85, { rim: M.gold2, turban: '#6A4A14', sash: '#8E6A1E', mouth: on1, mouthCol: '#FF4A2A' }); if (on1 > 0) slip('BAIT TAKEN', mx, H * 0.3, on1, -0.05, '#FFE8D8', 'rgba(120,20,12,0.85)', 34); },
    right: (bx, by) => { turbanMan(bx, by + 10, 0.85, { f: -1, rim: J.teal2, turban: '#0E2A3A' }); if (on1 > 0) slip('BAIT REFUSED', bx, H * 0.3, on1, 0.05, '#E8FFF8', 'rgba(14,70,80,0.9)', 34); } });
  if (sb > 0) withT(W / 2, H * 0.14, lerp(0.7, 1, back(sb)), 0, () => alpha(sb, () => { P(rr(-260, -44, 520, 88, 44), 'rgba(8,6,10,0.8)', M.gold, 3); txt('SAME BAIT: “YOUR RIVAL SAYS…”', 0, 2, 30, M.gold2, 'Oswald', 700); })); };
DRAW.L17 = (t, d) => { const ln = onW('c1k', 'line', 0.6); const op = LINES.q3 ? clamp(since('q3', kw('q3', 'curtain')) / 2.5) : 0;
  curtainGate(t, d, { open: op * 0.5, inside: 'pearls', cam: camL(t, d, 1.0, 1.05, 6, 0, H * 0.5) });
  if (ln > 0 && !act('q3', 0.6)) chipAt('ONE LINE FOR THE WHOLE TEST', W / 2, 90, ln, J.teal2, 30);
  if (LINES.q3) { const k = seg(GT, at('q3', 0) - 0.6, at('q3', 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${0.4 * k})`; ctx.fillRect(0, 0, W, H); } }
  qCard('q3', QJ3, CITE_K, ['concealed', 'tongue', 'curtain', 'soul'], { cy: 430, pw: 1400, size: 56, ...TEAL }); };
DRAW.L18 = (t, d) => { const rv = onW('c1l', 'rival', 0.6), cu = onW('c1l', 'curtain', 1.4);
  curtainGate(t, d, { open: cu, inside: 'both', cam: camL(t, d, 1.04, 1.12, 0, 0, H * 0.5) });
  if (rv > 0) chipAt('WHAT YOU SAY ABOUT A RIVAL…', W / 2, 90, rv, M.gold, 32);
  if (cu > 0.6) { serifLabel('pearls', W * 0.34, H * 0.62, 52, '#FFF3DC', seg(cu, 0.6, 1), true); serifLabel('…or snakes', W * 0.68, H * 0.62, 52, '#FFB09A', seg(cu, 0.6, 1), true); } };
// ---- CHAPTER 2: ENVY LOOKS SIDEWAYS
DRAW.L19 = (t, d) => { const ex = onW('c2a', 'excuse', 0.6);
  studyL(t, d, { figure: false, candleX: W * 0.18, cam: camL(t, d, 1.0, 1.05, 12), mid: (dy) => { whirler(W * 0.32, dy + 20, 0.6, t, t * 1.5, R.teal2, 0.7); } }); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H);
  if (!act('q4', 0.5) && ex > 0) withT(W * 0.62, H * 0.36, 1, -0.02, () => alpha(ex, () => { P(rr(-380, -60, 760, 120, 14), 'rgba(242,236,224,0.94)', null); handwriteL('“I am inferior to so-and-so…”', 0, 4, 40, ex, '#3A1A1A', 'center', 'CrimsonText', 700); }));
  if (LINES.q4) { const k = seg(GT, at('q4', 0) - 0.6, at('q4', 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${0.4 * k})`; ctx.fillRect(0, 0, W, H); } }
  qCard('q4', QJ4, CITE_B2, ['envious', 'inferior', 'envy', 'worse'], { cy: 450, pw: 1420, size: 52, ...TEAL }); };
DRAW.L20 = (t, d) => { const be = onW('c2b', 'behind', 0.6), en = onW('c2b', 'envy', 0.6);
  sidewaysSet(t, d, { look: 0.6 * Math.sin(t * 0.8), envy: en, tower: 0.4, cam: camL(t, d, 1.08, 1.14, 10, 0, H * 0.6) });
  if (be > 0) withT(W / 2, H * 0.16, 1, 0, () => { alpha(be * (1 - en * 0.4), () => { txt('BEING BEHIND', 0, 0, 64, '#BFD0FF', 'Oswald', 700); }); if (en > 0) { strike(-220, 0, 440, en, '#C0392B'); stampWord('THE ENVY IS THE PROBLEM', 0, 100, 60, J.env2, en); } }); };
DRAW.L21 = (t, d) => { const es = onW('c2c', 'essence', 0.6), ab = onW('c2c', 'above', 0.6), li = onW('c2c', 'like', 0.6), bi = onW('c2d', 'billionaire', 0.6), co = onW('c2d', 'cousin', 0.4), cl = onW('c2d', 'classmate', 0.4), cg = onW('c2d', 'colleague', 0.4);
  sidewaysSet(t, d, { look: li > 0 ? (cg > 0 ? 1 : (cl > 0 ? -1 : 0.8)) : -0.2, envy: li, tower: 1, towerLabel: ab * (1 - li) + bi, hi: [cg > 0 ? 1 : null, cl > 0 ? -1 : null, co > 0 ? -2 : null].filter(x => x !== null), hiK: 1,
    labels: { '-2': ['COUSIN', co], '-1': ['CLASSMATE', cl], '1': ['SAME-WEEK COLLEAGUE', cg] }, cam: camL(t, d, 1.0, 1.06, 30, 0, H * 0.6) });
  chipAt('RUMI, IN ESSENCE', W * 0.3, 90, es, J.teal2, 30); if (li > 0 && bi <= 0) serifLabel('we envy the one we think is just like us', W * 0.42, H * 0.2, 50, '#E8FFD8', li, true); };
DRAW.L22 = (t, d) => { const sw = onW('c2e', 'sideways', 0.6), lk = onW('c2e', 'leaks', 0.8);
  sidewaysSet(t, d, { look: Math.sin(t * 1.4), envy: 1, leak: lk, tower: 0.3, cam: camL(t, d, 1.1, 1.2, 0, 0, H * 0.55) });
  if (sw > 0) stampWord('ENVY LOOKS SIDEWAYS', W / 2, H * 0.16, 80, J.env2, sw); if (lk > 0) serifLabel('…and it leaks out', W / 2, H * 0.28, 52, '#E8FFD8', lk, true); };
DRAW.L23 = (t, d) => { const st = LINES.q5 ? clamp(since('q5', kw('q5', 'black')) / 3) : 0;
  fullFill(grad(0, H, '#050C18', '#010306')); starsT(t, 80, H, 33); glassHeart(W / 2, H * 0.7 + Math.sin(t) * 6, 1.0, t, st);
  if (!act('q5', 0.5)) chipAt('MASNAVI · BOOK I', W / 2, 90, on('c2f', 0, 0.5), J.teal2, 30);
  if (LINES.q5) { const k = seg(GT, at('q5', 0) - 0.6, at('q5', 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${0.3 * k})`; ctx.fillRect(0, 0, W, H); } }
  qCard('q5', QJ5, CITE_B1, ['envy', 'black', 'stains', 'heart'], { cy: 300, pw: 1400, size: 50, ...TEAL }); };
DRAW.L24 = (t, d) => { const sn = onW('c2g', 'stain', 0.6), be = onW('c2g', 'beating', 0.6), gr = onW('c2g', 'grows', 1.2);
  fullFill(grad(0, H, '#050C18', '#010306')); starsT(t, 80, H, 33); glassHeart(W * 0.62, H * 0.6, 1.0, t, 1 - 0.85 * gr);
  person(W * 0.28, H * 1.02, 1.0, { col: '#04050A', rim: be > 0 ? '#FF8A6A' : '#5A6478', rimA: 0.6 * (1 - gr) });
  if (sn > 0) chipAt('A STAIN ON THE INSIDE', W * 0.62, 90, sn, J.teal2, 30); if (be > 0) { strike(W * 0.28 - 140, H * 0.28, 280, be, '#C0392B'); txt('BEAT THEM?', W * 0.28, H * 0.28, 50, `rgba(255,176,154,${be})`, 'Oswald', 700); }
  if (gr > 0) stampWord('CURE IT WHERE IT GROWS', W * 0.62, H * 0.18, 62, '#BFF0F0', gr); };
// ---- CHAPTER 3: THE MAN WHO TRIED TO BE NICE
DRAW.L25 = (t, d) => { const so = onW('c3a', 'soderini', 0.6);
  florenceNight(t, d, { cam: camL(t, d, 1.0, 1.1, 40, 0, H * 0.55), near: () => { robed(W * 0.7, H + 60, 1.05, { col: '#050307', rim: M.gold2, rimA: 0.8 * so, capCol: '#7A1414', glow: 0.15 * so }); robed(W * 0.22, H + 60, 0.9, { col: '#050307', rim: '#BFD0FF', rimA: 0.5 }); } });
  chipAt('FLORENCE · EARLY 1500s', W / 2, 90, on('c3a', 0, 0.5), M.gold, 32);
  if (so > 0) withT(W * 0.7, H * 0.3, 1, 0, () => alpha(so, () => { serifLabel('Piero Soderini', 0, 0, 58, '#FFF3DC', 1); txt('HEAD OF THE REPUBLIC · 1502–1512', 0, 58, 26, M.gold2, 'Oswald', 700); }));
  alpha(on('c3a', kw('c3a', 'machiavelli'), 0.5), () => serifLabel('Machiavelli', W * 0.22, H * 0.4, 44, '#BFD0FF', 1, true)); };
DRAW.L26 = (t, d) => { const k = onW('c3b', 'discourses', 0.8), ac = onW('c3c', 'authority', 0.6), im = onW('c3c', 'important', 0.6);
  studyL(t, d, { cam: camL(t, d, 1.02, 1.1, 18) }); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(0, 0, W, H);
  openBook(W * 0.36, H * 0.70, 1.15, 'DISCOURSES', k, t); chipAt('DISCOURSES ON LIVY · BOOK III · CHAPTER 30', W * 0.36, H * 0.22, k, M.gold, 32);
  if (ac > 0) withT(W * 0.72, H * 0.3, 1, 0, () => { glow(0, 0, 220, J.env, 0.2 * ac); alpha(ac, () => { P(rr(-240, -46, 480, 92, 46), 'rgba(8,6,10,0.8)', J.env2, 2); txt('ENVY BLOCKS AUTHORITY', 0, 2, 32, J.env2, 'Oswald', 700); }); });
  if (im > 0) serifLabel('…for anything important', W * 0.72, H * 0.42, 44, '#FFF3DC', im, true); };
DRAW.L27 = (t, d) => { const ki = onW('c3d', 'kindness', 0.6), fv = onW('c3d', 'favours', 1.6), wi = onW('c3d', 'win', 0.6);
  giftsSet(t, d, { gifts: fv, cold: 0.3 + 0.7 * wi, cam: camL(t, d, 1.0, 1.06, 18, 0, H * 0.6) });
  chipAt("SODERINI'S PLAN", W * 0.3, 90, on('c3d', 0, 0.5), M.gold, 30);
  [['KINDNESS', ki, 0.18], ['FAVOURS', fv, 0.27], ['TIME', onW('c3d', 'time', 0.5), 0.36]].forEach(([s, k, y]) => { if (k > 0) withT(W * 0.3, H * y, lerp(0.7, 1, back(k)), 0, () => alpha(k, () => { P(rr(-140, -30, 280, 60, 30), 'rgba(8,6,10,0.8)', M.gold, 2); txt(s, 0, 2, 30, M.gold2, 'Oswald', 700); })); }); };
DRAW.L28 = (t, d) => { const fo = onW('c3e', 'four', 0.6);
  giftsSet(t, d, { gifts: 1, cold: 1, cam: { zoom: 1.05, px: 0, py: 0, cy: H * 0.6 } }); ctx.fillStyle = `rgba(0,0,0,${0.3 + 0.25 * clamp(since('q6', 0) + 0.6)})`; ctx.fillRect(0, 0, W, H);
  if (fo > 0 && !act('q6', 0.5)) stampWord('FOUR THINGS HE DID NOT KNOW', W / 2, H * 0.3, 70, '#FFE2A0', fo);
  qCard('q6', QJ6, CITE_D, ['time', 'worth', 'fortune', 'malice', 'benefit'], { cy: 440, pw: 1400, size: 58 }); };
DRAW.L29 = (t, d) => { const ex = onW('c3f', 'exile', 0.6), me = onW('c3f', 'medici', 0.6), jb = onW('c3f', 'job', 0.6);
  florenceNight(t, d, { cam: camL(t, d, 1.04, 1.1, 10, 0, H * 0.5) }); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H);
  decree(t, on('c3f', 0, 0.6), [['Soderini forced into exile', ex], ['The Medici return to power', me], ['Machiavelli loses his post', jb, '#5A1A12']], { seal: jb }); };
DRAW.L30 = (t, d) => { const bl = onW('c3g', 'blunt', 0.5), de = onW('c3g', 'death', 0.6), re = onW('c3g', 'reject', 0.4), wa = onW('c3h', 'warning', 0.6), sh = onW('c3h', 'shield', 0.6), nv = onW('c3h', 'never', 0.6);
  studyL(t, d, { cam: camL(t, d, 1.0, 1.06, -12) }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  const sk = bl * (1 - wa); if (sk > 0) withT(W / 2, H * 0.42, 1, -0.01, () => alpha(sk, () => { P(rr(-520, -170, 1040, 340, 10), grad(-170, 170, '#E2D0A6', '#B89A68'), null); txt('THE DARKER CURE', 0, -100, 52, '#3A0A0A', 'CrimsonText', 700);
    alpha(de, () => { txt('“no cure save by the death…”', 0, -10, 44, '#24170C', 'CrimsonText', 600); txt('— III.30, of envious rivals', 0, 50, 30, '#5A3A1A', 'CrimsonText', 600); }); if (re > 0) { strike(-440, -10, 880, re, '#C0392B'); stampWord('STUDY IT · REJECT IT', 0, 120, 64, '#C0392B', re, -0.05); } }));
  if (wa > 0) { withT(W / 2, H * 0.4, 1, 0, () => { const p = new Path2D('M0 -200 L170 -140 L150 60 Q120 160 0 220 Q-120 160 -150 60 L-170 -140 Z'); alpha(wa, () => { P(p, 'rgba(40,30,20,0.85)', '#C9962E', 6); if (sh > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,90,50,${sh})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-20, -190); ctx.lineTo(20, -80); ctx.lineTo(-30, 20); ctx.lineTo(10, 140); ctx.stroke(); ctx.restore(); } txt('GOOD', 0, -10, 54, '#FFF3DC', 'Oswald', 700); }); });
    if (sh > 0) chipAt('BEING GOOD IS NOT A SHIELD', W / 2, 90, sh, '#FFB09A', 32); if (nv > 0) serifLabel('some envy is never won over', W / 2, H * 0.76, 48, '#FFF3DC', nv, true); } };
DRAW.L31 = (t, d) => { const pr = onW('c3i', 'promotion', 0.6), co = onW('c3i', 'cold', 0.6), cf = onW('c3i', 'coffee', 0.6), pz = onW('c3i', 'praise', 0.6), wo = onW('c3i', 'worse', 0.6), dc = onW('c3j', 'decent', 0.6), ap = onW('c3j', 'approval', 0.6), wk = onW('c3j', 'work', 0.6);
  officeN(t, d, { cam: camL(t, d, 1.0, 1.06, 20, 0, H * 0.6), mid: (ty) => { table(W * 0.5, ty + 10, 1200); const mx = W * 0.34, cx2 = W * 0.68;
    person(mx, ty + 60, 0.9, { col: '#04050A', rim: M.gold2, rimA: 0.8 }); glow(mx, ty - 300, 220, M.gold2, 0.25 * pr);
    person(cx2, ty + 60, 0.9, { col: '#04050A', rim: lerpC('#7F8CA8', '#8FD8FF', co), rimA: 0.4 + 0.5 * co, f: co > 0.5 ? 1 : -1 }); if (co > 0) { glow(cx2, ty - 220, 240, '#8FD8FF', 0.25 * co); for (let i = 0; i < 8; i++) P(circ(cx2 + Math.sin(i * 2.3) * 160, ty - 380 + (i * 47 % 300), 3 + (i % 3)), `rgba(220,240,255,${0.6 * co})`, null); }
    for (let i = 0; i < 4; i++) { const k = clamp(cf * 2 - i * 0.3); if (k > 0) cup(cx2 - 120 + i * 50, ty - 6 - (1 - k) * 60, 0.7); }
    if (pz > 0) for (let i = 0; i < 3; i++) { const u = clamp(pz * 1.5 - i * 0.3); if (u <= 0) continue; const x = lerp(mx + 80, cx2 - 60, Math.min(u / 0.7, 1)), b = u > 0.7 ? (u - 0.7) / 0.3 : 0; alpha(1 - b, () => slip(['GREAT IDEA!', 'WELL DONE!', 'THANKS!'][i], x, ty - 420 - i * 60 - b * b * -200, 1, (i - 1) * 0.06, '#24170C', 'rgba(242,236,224,0.92)', 26)); } } });
  if (pr > 0) chipAt('PROMOTED', W * 0.34, 90, pr * (1 - dc), M.gold, 32); if (wo > 0 && dc <= 0) stampWord('…IT GETS WORSE', W * 0.68, H * 0.18, 64, '#8FD8FF', wo);
  if (dc > 0) withT(W / 2, H * 0.17, 1, 0, () => { [['STAY DECENT', dc, -480], ['STOP PAYING FOR APPROVAL', ap, 0], ['PROTECT YOUR WORK', wk, 480]].forEach(([s, k, x]) => { if (k > 0) withT(x, 0, lerp(0.7, 1, back(k)), 0, () => alpha(k, () => { ctx.font = '700 30px Oswald'; const w = ctx.measureText(s).width + 50; P(rr(-w / 2, -32, w, 64, 32), 'rgba(8,6,10,0.85)', M.gold, 2); txt(s, 0, 2, 30, M.gold2, 'Oswald', 700); })); }); }); };
// ---- CHAPTER 4: HOW CAMILLUS DID IT
DRAW.L32 = (t, d) => { const da = onW('c4a', 'danger', 0.6), sv = onW('c4a', 'several', 1.2);
  romeMap(t, d, { foes: sv, armies: 0, rome: 1, cam: camL(t, d, 1.0, 1.08, 10, 0, H * 0.5) }); chipAt('ROME IN DANGER · AS LIVY TELLS IT', W / 2, 70, da, '#FFB09A', 30); };
DRAW.L33 = (t, d) => { const ca = onW('c4b', 'camillus', 0.6), ag = onW('c4b', 'agree', 0.8), no = onW('c4b', 'nothing', 0.8);
  councilSet(t, d, { nod: ag, warm: no, laurel: ca, cam: camL(t, d, 1.0, 1.07, 20, 0, H * 0.62) });
  if (ca > 0) serifLabel('Camillus', W / 2, H * 0.16, 64, '#FFF3DC', ca); if (no > 0) withT(W / 2, H * 0.28, 1, 0, () => alpha(no, () => { P(rr(-460, -40, 920, 80, 40), 'rgba(8,6,10,0.8)', M.gold, 2); txt('nothing taken from them by what was added to him', 0, 2, 32, '#FFF3DC', 'CrimsonText', 700); })); };
DRAW.L34 = (t, d) => { const dg = onW('c4c', 'danger', 0.6), rc = onW('c4c', 'record', 0.6), pg = onW('c4c', 'public', 0.6), pv = onW('c4c', 'private', 0.6);
  if (!act('q7', 0.4)) { romeMap(t, d, { foes: 1, armies: rc, rome: 1, cam: camL(t, d, 1.05, 1.1, 0, 0, H * 0.5) }); if (dg > 0) chipAt('PARTLY: THE DANGER ITSELF', W / 2, 70, dg * (1 - rc), '#FFB09A', 30); if (pg > 0) chipAt('FOR THE PUBLIC GOOD', W * 0.3, 150, pg, M.gold, 30); if (pv > 0) chipAt('NOT PRIVATE ADVANTAGE', W * 0.7, 150, pv, '#FFB09A', 30); }
  else { councilSet(t, d, { nod: 1, warm: 1, laurel: 1, cam: { zoom: 1.04, px: 0, py: 0, cy: H * 0.62 } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H); }
  qCard('q7', QJ7, CITE_D, ['fear', 'nothing', 'advancement'], { cy: 470, pw: 1300, size: 64 }); };
DRAW.L35 = (t, d) => { const dbt = onW('c4d', 'doubt', 0.6), so = onW('c4d', 'solid', 0.6), th = onW('c4d', 'threaten', 0.6), dm = onW('c4e', 'danger', 0.6), qu = onW('c4e', 'quiet', 0.6), cr = onW('c4e', 'crisis', 0.6);
  councilSet(t, d, { nod: 0.5, warm: 1, laurel: 1, cam: camL(t, d, 1.08, 1.0, 10, 0, H * 0.62) }); ctx.fillStyle = `rgba(0,0,0,${0.3 * dbt})`; ctx.fillRect(0, 0, W, H);
  if (dbt > 0) chipAt('MODERN HISTORIANS DOUBT MANY CAMILLUS STORIES', W / 2, 70, dbt * (1 - dm), '#BFD0FF', 28);
  if (th > 0 && dm <= 0) stampWord('A RISE THAT THREATENS NO ONE', W / 2, H * 0.22, 64, M.gold2, th);
  if (qu > 0) serifLabel('in danger, private ambition goes quiet', W / 2, H * 0.2, 50, '#FFF3DC', qu * (1 - cr * 0.3), true); if (cr > 0) stampWord("DON'T WAIT FOR A CRISIS", W / 2, H * 0.32, 60, '#FFB09A', cr); };
DRAW.L36 = (t, d) => { const cr = onW('c4f', 'credit', 0.6), us = onW('c4f', 'useful', 0.6), li = onW('c4f', 'lifts', 0.8);
  officeN(t, d, { cam: camL(t, d, 1.0, 1.06, -16, 0, H * 0.6), mid: (ty) => { const xs = [0.2, 0.35, 0.5, 0.65, 0.8]; xs.forEach((fx, i) => { const me = i === 2; const up = me ? 0 : li * 30 * Math.abs(Math.sin(t * 2 + i));
      withT(0, -up, 1, 0, () => person(W * fx, ty + 60, me ? 0.95 : 0.85, { col: '#04050A', rim: me ? M.gold2 : lerpC('#5A6478', '#FFD27A', us), rimA: me ? 0.9 : 0.4 + 0.5 * us, f: i < 2 ? 1 : -1 })); });
    if (cr > 0) { const k = clamp(cr * 1.5); glow(W * 0.5, ty - 470, 120, M.gold2, 0.5); for (let i = 0; i < 4; i++) { const tx = W * [0.2, 0.35, 0.65, 0.8][i]; const x = lerp(W * 0.5, tx, k), y = ty - 470 - Math.sin(k * 3.14) * 120; P(circ(x, y, 14), M.gold2, null); glow(x, y, 50, M.gold2, 0.5); } } } });
  if (cr > 0) chipAt('SHARE THE CREDIT OUT LOUD', W / 2, 90, cr, M.gold, 32); if (li > 0) stampWord('A RISE THAT LIFTS OTHERS', W / 2, H * 0.2, 70, '#FFE2A0', li); };
// ---- CHAPTER 5: MIND VS HEART
DRAW.L37 = (t, d) => { const ou = onW('c5b', 'outward', 0.6), pl = onW('c5b', 'plan', 0.6), ex = onW('c5b', 'expect', 0.5), fv = onW('c5b', 'favours', 0.5), fe = onW('c5b', 'fear', 0.5);
  splitMV(t, d, { sx: 0.62, left: (mx, my) => { thinker(mx - 260, my + 20, 0.85, t, M.gold2, 0.9); for (let i = 0; i < 7; i++) { const a = -2.9 + i * 0.45; const x = mx + 150 + Math.cos(a) * 340, y = my - 120 + Math.sin(a) * 220; person(x, y + 150, 0.32, { col: '#07030A', rim: '#FF5A3A', rimA: 0.5 * ou }); glow(x, y - 10, 30, '#FF3A2A', 0.35 * ou); } },
    right: (bx, by) => { alpha(0.4, () => whirler(bx, by + 10, 0.55, t, t * 2, R.teal2, 0.6)); } });
  serifLabel('MACHIAVELLI · OUTWARD', W * 0.31, 150, 46, M.gold2, on('c5b', 0, 0.5));
  [['EXPECT IT', ex, 0.2], ["DON'T COUNT ON FAVOURS", fv, 0.3], ['RISE WITHOUT THREAT', fe, 0.4]].forEach(([s, k, y]) => { if (k > 0) chipAt(s, W * 0.31, H * y + 40, k, M.gold, 28); });
  if (pl > 0 && ex <= 0) serifLabel('you plan around it', W * 0.31, H * 0.3, 46, '#FFF3DC', pl, true); };
DRAW.L38 = (t, d) => { const iw = onW('c5c', 'inward', 0.6), stn = onW('c5c', 'stains', 0.8), sp = onW('c5c', 'speaks', 0.6), tg = onW('c5c', 'tongue', 0.6);
  splitMV(t, d, { sx: 0.38, left: (mx, my) => { alpha(0.4, () => thinker(mx - 40, my + 20, 0.7, t, M.gold2, 0.6)); },
    right: (bx, by) => { whirler(bx - 260, by + 10, 0.7, t, t * 2.2, R.teal2, 0.9); glassHeart(bx + 160, by - 330, 0.7, t, stn * 0.8); if (sp > 0) slip('…', bx + 160, by - 560, sp, 0, '#E8FFD8', 'rgba(20,60,20,0.85)', 40); } });
  serifLabel('RUMI · INWARD', W * 0.69, 150, 46, R.teal2, iw); if (tg > 0) stampWord('THROUGH YOUR TONGUE', W * 0.69, H * 0.2, 60, J.env2, tg); };
DRAW.L39 = (t, d) => { const fi = onW('c5d', 'fire', 0.6), bo = onW('c5d', 'both', 0.6), bu = onW('c5d', 'burns', 0.8), sg = onW('c5e', 'signal', 0.6), on1 = onW('c5e', 'one', 0.8), mi = onW('c5f', 'mind', 0.5), he = onW('c5f', 'heart', 0.5);
  splitMV(t, d, { left: (mx, my) => { envyFlame(mx, my - 20, 1.6, t, 0.3 + 0.7 * fi); if (bu > 0) ['WORDS', 'FRIENDSHIPS', 'PEACE'].forEach((s, i) => { const k = clamp(bu * 2 - i * 0.4); if (k > 0) alpha(k * (1 - 0.5 * clamp(k * 2 - 1.2)), () => txt(s, mx + (i - 1) * 200, my - 420 - i * 40 - k * 40, 34, '#FFB06A', 'Oswald', 700)); }); },
    right: (bx, by) => { signalCompass(bx, by - 320, 190, t, sg, { to: -0.55 }); if (on1 > 0) { const sx2 = bx + 230, sy2 = by - 640; glow(sx2, sy2, 120, J.env2, 0.6 * on1); P(circ(sx2, sy2, 16), J.env2, null); chipAt('ONE THING YOU WANT', sx2 - 90, sy2 + 70, on1, J.env2, 26); } } });
  if (bo > 0 && mi <= 0) stampWord('BOTH', W / 2, H * 0.14, 90, '#FFFFFF', bo);
  if (mi > 0) { chipAt('MIND READS THE SIGNAL', W * 0.75, 70, mi, R.teal2, 28); chipAt('HEART KEEPS THE FIRE QUIET', W * 0.25, 70, he, '#FFB06A', 28); } };
// ---- CHAPTER 6: ONE MOVE FOR TODAY
DRAW.L40 = (t, d) => { const pe = onW('c6b', 'envy', 0.6), pa = onW('c6b', 'paper', 1.0), on1 = onW('c6b', 'one', 1.6), sg = onW('c6c', 'signal', 0.6), go = onW('c6c', 'goal', 0.6), dg = onW('c6c', 'disguise', 0.6);
  paperDesk(t, d, { cam: camL(t, d, 1.0, 1.05, 10), paper: (pw, ph) => { handwriteL('The person I envy most:', -pw / 2 + 70, -ph / 2 + 110, 40, pe, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('[ no names here ]', -pw / 2 + 120, -ph / 2 + 180, 34, pe, '#8A94A6', 'left', 'Kalam', 400);
    handwriteL('The ONE thing they have that I want:', -pw / 2 + 70, -ph / 2 + 300, 40, pa, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('…to speak up in meetings like they do', -pw / 2 + 120, -ph / 2 + 380, 40, on1, '#8E1B1B', 'left', 'Kalam', 700);
    if (sg > 0) { ctx.save(); ctx.strokeStyle = `rgba(30,111,120,${sg})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-pw / 2 + 470, -ph / 2 + 378, 400, 50, -0.02, 0, 6.283 * sg); ctx.stroke(); ctx.restore(); }
    handwriteL('= my next goal', -pw / 2 + 520, -ph / 2 + 500, 52, go, '#1E6F78', 'left', 'Kalam', 700); } });
  chipAt('ONE MOVE · TODAY', W / 2, 60, on('c6a', 0, 0.5), M.gold, 30); if (dg > 0) stampWord('A GOAL IN DISGUISE', W * 0.5, H * 0.86, 60, J.env2, dg); };
DRAW.L41 = (t, d) => { const sv = onW('c6d', 'second', 0.6), tg = onW('c6d', 'true', 0.6), lo = onW('c6d', 'loud', 0.6), st = onW('c6e', 'strange', 0.6), cu = onW('c6e', 'curtain', 1.2);
  if (cu <= 0) { officeN(t, d, { cam: camL(t, d, 1.0, 1.06, 12, 0, H * 0.6), mid: (ty) => { person(W * 0.36, ty + 60, 0.95, { col: '#04050A', rim: J.teal2, rimA: 0.85 }); person(W * 0.62, ty + 60, 0.9, { col: '#04050A', rim: '#7F8CA8', rimA: 0.5, f: -1 }); glow(W * 0.36, ty - 300, 220, J.teal2, 0.25 * tg); } });
    if (sv > 0) chipAt('DO WHAT THE SECOND SERVANT DID', W / 2, 90, sv, J.teal2, 30);
    if (tg > 0) withT(W * 0.48, H * 0.3, lerp(0.8, 1, back(tg)), 0, () => alpha(tg, () => { P(rr(-380, -60, 760, 120, 36), 'rgba(242,236,224,0.95)', null); P(poly([-140, 58, -90, 58, -170, 110]), 'rgba(242,236,224,0.95)', null); txt('“Honestly? They’re brilliant with clients.”', 0, 2, 34, '#24170C', 'CrimsonText', 700); }));
    if (lo > 0) stampWord('OUT LOUD', W * 0.78, H * 0.56, 64, '#FFE2A0', lo); if (st > 0) serifLabel('it will feel strange', W * 0.48, H * 0.46, 44, '#FFF3DC', st, true); }
  else { curtainGate(t, d, { open: cu * 0.8, inside: 'pearls', cam: camL(t, d, 1.0, 1.08, 0, 0, H * 0.5) }); stampWord("THAT'S THE CURTAIN MOVING", W / 2, H * 0.14, 64, '#FFE2A0', cu); } };
DRAW.L42 = (t, d) => { const q = on('c6f', 0, 0.5), nm = onW('c6f', 'names', 0.5), fo = on('c6g', 0, 0.5);
  palaceSet(t, d, { cam: camL(t, d, 1.0, 1.05, 10, 0, H * 0.6), servants: SERV() }); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H);
  withT(W / 2, H * 0.38, lerp(0.8, 1, back(q)), 0, () => alpha(q, () => { P(rr(-560, -130, 1120, 260, 30), grad(-130, 130, '#F2E4C4', '#D8C090'), null); txt('What did envy once', 0, -48, 56, '#24170C', 'Montserrat', 800); txt('point you toward?', 0, 22, 56, '#1E6F78', 'Montserrat', 800); alpha(nm, () => txt('One line below · no names', 0, 88, 32, '#5A3A1A', 'CrimsonText', 700)); }));
  if (fo > 0) stampWord('FOLLOW AWAZZZZ', W / 2, H * 0.72, 84, M.gold2, fo); };
DRAW.L43 = (t, d) => { endCard(t, d); };
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  const u = T - s.start; ctx.save(); DRAW[s.id](u, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  if (u < 0.15 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.15})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.08) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.08})`; ctx.fillRect(0, 0, W, H); }
  vign(0.5); grain(T);
  if (s.id !== 'L43') { chapterCard(s, u); watermark(T); captions(); }
}
function drawThumb() {
  GT = 30; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  splitMV(3, 8, { left: (mx, my) => { thinker(mx - 170, my + 20, 0.95, 3, M.gold2, 0.95); envyFlame(mx + 200, my - 60, 1.5, 3.3, 1); }, right: (bx, by) => { signalCompass(bx + 170, by - 330, 170, 3, 1, { to: -0.6 }); whirler(bx - 200, by + 10, 0.66, 3, 6, R.teal2, 0.9); } });
  vign(0.45);
  bigText('ENVY', W / 2, 250, 230, J.env2, 1); bigText('FIRE', W * 0.25, 560, 130, '#FFB06A', 1); bigText('SIGNAL', W * 0.75, 560, 120, '#BFF0F0', 1); bigText('OR', W / 2, 560, 80, M.gold2, 1);
  withT(W * 0.25, 90, 1, 0, () => { P(rr(-190, -40, 380, 80, 40), 'rgba(90,14,14,0.95)', M.gold2, 4); txt('MACHIAVELLI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  withT(W * 0.75, 90, 1, 0, () => { P(rr(-110, -40, 220, 80, 40), 'rgba(14,70,80,0.95)', M.gold2, 4); txt('RUMI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H - 110, 62, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 62, H - 172, 124, 124); ctx.restore();
}
function grabThumb() { drawThumb(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
