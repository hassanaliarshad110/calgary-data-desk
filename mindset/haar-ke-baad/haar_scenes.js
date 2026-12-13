// ===== LONG (16:9) scenes — "After a Defeat: Rebuild or Fly Home?"
const DRAW = {};
function qDim(id, a = 0.45) { if (!LINES[id]) return; const k = seg(GT, at(id, 0) - 0.6, at(id, 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${a * k})`; ctx.fillRect(0, 0, W, H); } }
const FAL_RUIN = (t, o = {}) => ({ x: W * 0.42 + (o.dx || 0), y: H * 0.8 - 170 + (o.dy || 0), s: o.s || 0.8, fly: o.fly ?? 0.15, rim: M.gold2, rimA: 0.8, torn: o.torn, glow: o.glow || 0 });
// ---- COLD OPEN
DRAW.L01 = (t, d) => { const mo = onW('h1', 'move', 0.5), fr = onW('h1', 'fresh', 0.5), nw = onW('h1', 'new', 0.6);
  fogDesk(t, d, { fog: 0.4, kind: 'exam', cam: camL(t, d, 1.0, 1.06, 10, 0, H * 0.6) });
  if (mo > 0) slip('MOVE ON.', W * 0.3, H * 0.2, mo, -0.05, '#FFFFFF', 'rgba(20,30,50,0.85)', 44);
  if (fr > 0) slip('START FRESH.', W * 0.52, H * 0.3, fr, 0.04, '#FFFFFF', 'rgba(20,30,50,0.85)', 44);
  if (nw > 0) slip('SOMEWHERE NEW.', W * 0.36, H * 0.42, nw, -0.03, '#FFE2A0', 'rgba(20,30,50,0.85)', 44); };
DRAW.L02 = (t, d) => { const pb = onW('n1', 'push', 0.6);
  splitMV(t, d, { left: (mx, my) => { thinker(mx - 80, my + 20, 0.9, t, M.gold2, 0.9); candleM(mx + 240, my + 10, t, 0.9, 90); }, right: (bx, by) => { falcon(bx + 40, by - 60, 1.0, t, { fly: 0.2, rim: R.teal2, rimA: 0.8 }); } });
  if (pb > 0) stampWord('…NOT SO FAST', W / 2, H * 0.16, 84, '#FFFFFF', pb); };
DRAW.L03 = (t, d) => { const j = onW('n2', 'job', 0.5), p = onW('n2', 'prison', 0.6), r = onW('n2', 'rome', 0.8);
  if (r <= 0) { cellSet(t, d, { cam: camL(t, d, 1.0, 1.08, 10, 0, H * 0.6) }); chipAt('MACHIAVELLI · FLORENCE, 1512–1513', W / 2, 90, on('n2', 0, 0.5), M.gold, 30);
    [['JOB', j, 0.2], ['REPUBLIC', onW('n2', 'republic', 0.5), 0.4], ['PRISON CELL', p, 0.62]].forEach(([s, k, x]) => { if (k > 0) slip(s, W * x, H * 0.62, k, -0.04, '#FFE8D8', 'rgba(120,20,12,0.85)', 38); }); }
  else { romeHills(t, d, { fire: 0.6 * r, capitol: 1, cam: camL(t, d, 1.04, 1.1, 20, 0, H * 0.6) }); stampWord('THE DAY ROME FELL', W / 2, H * 0.16, 76, '#FFB06A', r); } };
DRAW.L04 = (t, d) => { const f = onW('n3', 'falcon', 0.6), ow = onW('n3', 'owls', 0.8);
  ruinSet(t, d, { owls: ow, falcon: f > 0 ? FAL_RUIN(t, { fly: lerp(0.9, 0.2, ow), dy: lerp(-380, 0, ease(f)) }) : null, cam: camL(t, d, 1.0, 1.07, 16, 0, H * 0.6) });
  chipAt('RUMI · THE MASNAVI', W / 2, 90, on('n3', 0, 0.5), R.teal2, 30); };
DRAW.L05 = (t, d) => { const f = onW('n4', 'fall', 0.5), wh = onW('n4', 'where', 0.5), mv = onW('n4', 'mind', 0.5), hv = onW('n4', 'heart', 0.5);
  splitMV(t, d, { left: (mx, my) => { withT(mx, my - 220, 1, 0, () => { brickWall(-260, -200, 520, 200, 0.3 + 0.5 * wh, { bw: 70, bh: 32 }); }); thinker(mx - 300, my + 20, 0.7, t, M.gold2, 0.8 * mv); },
    right: (bx, by) => { kingArm(bx + 300, by - 420, 0.6, t, wh); const [px, py] = perch(bx + 300, by - 420, 0.6); falcon(lerp(bx - 300, px, ease(wh)), lerp(by - 60, py, ease(wh)), 0.7, t, { fly: lerp(0.95, 0.2, ease(wh)), rim: R.teal2, rimA: 0.8 }); } });
  stampWord('REBUILD?', W * 0.25, H * 0.14, 96, '#FFB06A', wh, -0.03); stampWord('FLY HOME?', W * 0.75, H * 0.14, 96, '#BFF0F0', wh, 0.03);
  if (mv > 0) { serifLabel('MIND', W * 0.25, H * 0.28, 56, M.gold2, mv); serifLabel('HEART', W * 0.75, H * 0.28, 56, R.teal2, hv); } };
// ---- CHAPTER 1: THE DAY ROME RAN
DRAW.L06 = (t, d) => { const g = onW('c1a', 'gauls', 1.4);
  alliaSet(t, d, { gauls: g, cam: camL(t, d, 1.0, 1.08, 26, 0, H * 0.6) }); chipAt('ROME · c. 390 BC (TRADITIONAL DATE)', W / 2, 90, on('c1a', 0, 0.5), M.gold, 30); };
DRAW.L07 = (t, d) => { const ds = onW('c1b', 'discourses', 0.6), wr = onW('c1b', 'wrong', 0.5);
  studyL(t, d, { cam: camL(t, d, 1.02, 1.1, 16) });
  if (ds > 0) withT(W * 0.34, H * 0.42, lerp(0.85, 1, back(ds)), -0.02, () => alpha(ds, () => { P(rr(-300, -80, 600, 160, 10), 'rgba(20,10,6,0.85)', M.gold, 3); txt('DISCOURSES ON LIVY', 0, -24, 44, '#FFF3DC', 'CrimsonText', 700); txt('Book II · Chapter 29', 0, 30, 32, M.gold2, 'CrimsonText', 600); }));
  if (wr > 0) stampWord('EVERYTHING WRONG', W * 0.5, H * 0.18, 80, '#FFB06A', wr); };
DRAW.L08 = (t, d) => { const di = onW('c1c', 'dictator', 0.5), we = onW('c1c', 'weak', 0.5), al = onW('c1c', 'allia', 0.8);
  alliaSet(t, d, { gauls: 1, label: al, thin: 0.2, cam: camL(t, d, 1.04, 1.1, 18, 0, H * 0.62) });
  [['NO DICTATOR', di, 0.25], ['A WEAK ARMY', we, 0.5]].forEach(([s, k, x]) => { if (k > 0) slip(s, W * x, H * 0.2, k, -0.04, '#FFE8D8', 'rgba(120,20,12,0.85)', 38); });
  if (al > 0) chipAt('~10 MILES FROM ROME', W * 0.75, H * 0.2, al, M.gold, 28); };
DRAW.L09 = (t, d) => { const tr = onW('c1d', 'trench', 0.6), th = onW('c1d', 'thin', 1.0);
  alliaSet(t, d, { gauls: 1, camp: true, noTrench: tr, thin: th, cam: camL(t, d, 1.0, 1.06, 12, 0, H * 0.62) }); };
DRAW.L10 = (t, d) => { const ra = onW('c1e', 'ran', 0.8), be = onW('c1e', 'before', 0.6);
  alliaSet(t, d, { gauls: 1, flee: ra, thin: 0.6, cam: camL(t, d, 1.06, 1.12, -20, 0, H * 0.62) }); if (ra > 0) flash(since('c1e', kw('c1e', 'ran')), '255,120,60', 0.3, 0.2);
  if (be > 0) stampWord('BEFORE THE ENEMY ATTACKED', W / 2, H * 0.16, 64, '#FFFFFF', be); chipAt('AS LIVY & MACHIAVELLI TELL IT', W / 2, H * 0.26, onW('c1e', 'livy', 0.5), M.gold, 26); };
DRAW.L11 = (t, d) => { const v = onW('c1f', 'veii', 0.5), ca = onW('c1f', 'capitol', 0.8), ga = onW('c1f', 'gates', 0.6);
  romeHills(t, d, { fire: 0, refugees: ca, label: ca, gate: ga, gateLabel: ga, cam: camL(t, d, 1.0, 1.07, -20, 0, H * 0.6) });
  if (v > 0) withT(W * 0.12, H * 0.24, 1, 0, () => alpha(v * (1 - ca * 0.6), () => { chipAt('MOST FLED → VEII', 0, 0, 1, '#BFD8F0', 28); })); };
DRAW.L12 = (t, d) => { romeHills(t, d, { fire: 0.4, capitol: 0.7, cam: camL(t, d, 1.1, 1.16, 10, 0, H * 0.6) }); fogFx(t, 0.6);
  chipAt("LIVY'S VERDICT", W / 2, 90, on('c1g', 0, 0.5), M.gold, 30); qDim('q1'); qCard('q1', QH1, CITE_LIVY, ['fortune', 'darken', 'minds'], { cy: 470 }); };
function fogFx(t, k) { for (let i = 0; i < 7; i++) { const fx = ((t * (26 + i * 9) + i * 330) % (W + 900)) - 450, fy = H * (0.15 + 0.12 * i); P(ell(fx, fy, 560, 120), `rgba(150,150,170,${0.14 * k})`, null); } }
DRAW.L13 = (t, d) => { const th = onW('c1h', 'thinking', 0.6);
  fogDesk(t, d, { fog: 0.3 + 0.7 * th, kind: 'exam', cam: camL(t, d, 1.04, 1.1, 8, 0, H * 0.6) }); if (th > 0) stampWord('THEY STOP THINKING CLEARLY', W / 2, H * 0.16, 62, '#DCE6FF', th); };
DRAW.L14 = (t, d) => { const ex = onW('c1i', 'exam', 0.5), st = onW('c1i', 'studies', 0.5), cl = onW('c1i', 'client', 0.5), fi = onW('c1i', 'finished', 0.5);
  fogDesk(t, d, { fog: 0.8, kind: cl > 0 ? 'client' : 'exam', cam: camL(t, d, 1.0, 1.06, -10, 0, H * 0.6) });
  if (st > 0 && cl <= 0) slip('“NOT A STUDIES PERSON”', W * 0.4, H * 0.22, st, -0.04, '#DCE6FF', 'rgba(30,36,50,0.85)', 40);
  if (fi > 0) slip('“THE BUSINESS IS FINISHED”', W * 0.4, H * 0.22, fi, 0.03, '#DCE6FF', 'rgba(30,36,50,0.85)', 40); };
DRAW.L15 = (t, d) => { const re = onW('c1j', 'real', 0.5), fo = onW('c1j', 'fog', 0.8);
  fogDesk(t, d, { fog: 0.4 + 0.6 * fo, kind: 'exam', cam: camL(t, d, 1.08, 1.14, 0, 0, H * 0.6) });
  if (re > 0) chipAt('THE DEFEAT: REAL', W * 0.3, H * 0.18, re, '#FFB06A', 32); if (fo > 0) chipAt('THE STORY AFTER IT: FOG', W * 0.68, H * 0.28, fo, '#DCE6FF', 32); };
// ---- CHAPTER 2: NOT THE CAPITOL
DRAW.L16 = (t, d) => { const bu = onW('c2a', 'burned', 0.8), ca = onW('c2a', 'capitol', 0.8);
  romeHills(t, d, { fire: 0.3 + 0.7 * bu, capitol: 0.4 + 0.6 * ca, label: ca, cam: camL(t, d, 1.0, 1.08, 20, 0, H * 0.6) });
  if (ca > 0) stampWord('ONE PLACE HELD', W * 0.3, H * 0.2, 72, M.gold2, ca); chipAt("IN LIVY'S ACCOUNT", W * 0.3, H * 0.3, onW('c2a', 'livy', 0.5) * (1 - ca), M.gold, 26); };
DRAW.L17 = (t, d) => { const hu = onW('c2b', 'humble', 0.6), de = onW('c2b', 'destroy', 0.6);
  romeHills(t, d, { fire: 0.7, capitol: 1, cam: camL(t, d, 1.08, 1.14, -10, 0, H * 0.6) });
  if (!act('q2', 0.6)) { stampWord('HUMBLE', W * 0.3, H * 0.2, 80, '#FFB06A', hu); stampWord('NOT DESTROY', W * 0.66, H * 0.3, 80, M.gold2, de); }
  qDim('q2'); qCard('q2', QH2, CITE_D229, ['banished', 'death', 'taken', 'capitol'], { cy: 470 }); };
DRAW.L18 = (t, d) => { const ex = onW('c2c', 'exile', 0.6), al = onW('c2c', 'alive', 0.6);
  crossroads(t, d, { dawn: 0.15, cam: camL(t, d, 1.0, 1.06, 14, 0, H * 0.6), near: () => { robed(W * 0.74, H + 40, 1.15, { col: '#050305', rim: M.gold2, rimA: 0.4 + 0.5 * al, capCol: '#5A1010' }); } });
  chipAt('CAMILLUS · IN EXILE AT ARDEA', W / 2, 90, ex, M.gold, 30); if (al > 0) stampWord('…BUT ALIVE', W * 0.32, H * 0.3, 90, M.gold2, al); };
DRAW.L19 = (t, d) => { const ar = onW('c2d', 'army', 0.8), ne = onW('c2d', 'never', 0.6);
  veiiCamp(t, d, { label: on('c2d', 0, 0.5), gather: ar, camillus: ne * 0.6, cam: camL(t, d, 1.0, 1.06, 16, 0, H * 0.6) }); if (ar > 0) stampWord('AN ARMY IN WAITING', W / 2, H * 0.16, 72, '#FFE2A0', ar); };
DRAW.L20 = (t, d) => { const ga = onW('c2e', 'gathers', 0.6), po = onW('c2e', 'polished', 0.6), su = onW('c2e', 'survive', 0.6);
  veiiCamp(t, d, { gather: 0.6 + 0.4 * ga, camillus: 1, cam: camL(t, d, 1.04, 1.1, -12, 0, H * 0.6) });
  chipAt("LIVY'S TELLING", W * 0.3, 90, on('c2e', 0, 0.5), M.gold, 28); if (po > 0) chipAt('HISTORIANS: THE ENDING WAS POLISHED', W * 0.5, H * 0.2, po, '#DCE6FF', 28); if (su > 0) stampWord('ROME SURVIVED', W / 2, H * 0.32, 80, M.gold2, su); };
DRAW.L21 = (t, d) => { const ve = onW('c2f', 'veii', 0.6), cl = onW('c2f', 'clean', 0.6);
  rebuildSet(t, d, { build: 0, sign: ve, crowd: 0.6, cam: camL(t, d, 1.0, 1.07, 14, 0, H * 0.6) }); chipAt('LIVY: THE REAL TEST', W / 2, 90, on('c2f', 0, 0.5), M.gold, 28);
  if (cl > 0) { slip('FRESH WALLS', W * 0.62, H * 0.24, ve, -0.04, '#2A1A0A', 'rgba(246,210,122,0.9)', 36); slip('A CLEAN START', W * 0.62, H * 0.34, cl, 0.03, '#2A1A0A', 'rgba(246,210,122,0.9)', 36); } };
DRAW.L22 = (t, d) => { const no = onW('c2g', 'no', 0.4), re = onW('c2g', 'rebuild', 1.6), sf = onW('c2g', 'second', 0.6);
  rebuildSet(t, d, { build: re, sign: 1 - no * 0.8, camillus: 1, crowd: 1, cam: camL(t, d, 1.02, 1.08, -12, 0, H * 0.6) });
  if (no > 0 && sf <= 0) stampWord('“REBUILD HERE.”', W * 0.56, H * 0.18, 84, '#FFFFFF', no); if (sf > 0) { stampWord('THE SECOND FOUNDER', W * 0.56, H * 0.18, 76, M.gold2, sf); laurel(W * 0.24, H * 0.28, 1.4, sf); } };
DRAW.L23 = (t, d) => { const ca = onW('c2h', 'capitol', 0.6), ga = onW('c2h', 'gather', 0.6);
  romeHills(t, d, { fire: 0.1, capitol: 1, label: ca, refugees: ga, cam: camL(t, d, 1.06, 1.12, 0, 0, H * 0.6) });
  chipAt('LESSON ONE', W / 2, 90, on('c2h', 0, 0.5), M.gold, 30); if (ca > 0) stampWord('FIND YOUR CAPITOL', W * 0.3, H * 0.22, 72, M.gold2, ca); if (ga > 0) stampWord('GATHER WHAT SCATTERED', W * 0.3, H * 0.34, 60, '#FFE2A0', ga); };
DRAW.L24 = (t, d) => { const co = onW('c2j', 'command', 0.6); crossroads(t, d, { dawn: 0.2, cam: camL(t, d, 1.0, 1.06, 10, 0, H * 0.6) });
  if (!act('q4', 0.6) && co > 0) stampWord('A COMMAND', W / 2, H * 0.2, 80, M.gold2, co); qDim('q4'); qCard('q4', QH4, CITE_D229, ['never', 'heart', 'hope', 'abandon'], { cy: 470 }); };
DRAW.L25 = (t, d) => { const st = onW('c2k', 'strategy', 0.5), un = onW('c2k', 'untravelled', 0.8), op = onW('c2k', 'opens', 0.8);
  crossroads(t, d, { dawn: 0.3 + 0.7 * op, cam: camL(t, d, 1.02, 1.1, -10, 0, H * 0.6) });
  if (st > 0) stampWord('NOT WISHFUL THINKING. STRATEGY.', W / 2, H * 0.14, 58, '#FFFFFF', st); if (un > 0) serifLabel('crossroads and untravelled paths', W / 2, H * 0.28, 50, '#FFE2A0', un, true); };
// ---- CHAPTER 3: THE VIEW FROM THE PLAIN
DRAW.L26 = (t, d) => { const yr = onW('c3b', '1512', 0.5), of = onW('c3b', 'office', 0.6);
  florenceNight(t, d, { cam: camL(t, d, 1.0, 1.08, 30, 0, H * 0.6), near: () => { robed(W * 0.26, H + 40, 1.1, { col: '#050307', rim: M.gold2, rimA: 0.7, capCol: '#7A1414' }); } });
  chipAt('FLORENCE · 1512', W / 2, 90, yr, M.gold, 32); if (of > 0) stampWord('OUT OF OFFICE', W * 0.6, H * 0.3, 80, '#FFB06A', of); };
DRAW.L27 = (t, d) => { const li = onW('c3c', 'list', 0.5), fa = onW('c3c', 'falsely', 0.5), de = onW('c3c', 'denied', 0.5), am = onW('c3c', 'amnesty', 0.8);
  cellSet(t, d, { cam: camL(t, d, 1.02, 1.1, 8, 0, H * 0.6) });
  if (li > 0) withT(W * 0.72, H * 0.6, lerp(0.8, 1, back(li)), 0.05, () => alpha(li * (1 - am), () => { P(rr(-160, -120, 320, 240, 4), '#E8DCC0', null); for (let i = 0; i < 6; i++) { line(-120, -80 + i * 34, 100, -80 + i * 34, 'rgba(60,40,20,0.4)', 4); } P(rr(-130, -20, 240, 30, 3), 'rgba(192,57,43,0.25)', null); txt('N. MACHIAVELLI', -10, -5, 22, '#5A1A12', 'CrimsonText', 700); }));
  if (fa > 0) chipAt('FALSELY IMPLICATED', W * 0.72, H * 0.3, fa * (1 - am), '#FFB09A', 28); if (de > 0) chipAt('HE DENIED EVERYTHING', W * 0.72, H * 0.38, de * (1 - am), '#FFE2A0', 28);
  if (am > 0) stampWord('~3 WEEKS LATER: FREE', W * 0.66, H * 0.3, 64, M.gold2, am); };
DRAW.L28 = (t, d) => { const no = onW('c3d', 'office', 0.4), ni = onW('c3d', 'influence', 0.4), ti = onW('c3d', 'time', 0.6);
  studyL(t, d, { dawn: 1, cam: camL(t, d, 1.0, 1.07, 18) }); chipAt('A SMALL FARM OUTSIDE FLORENCE', W / 2, 90, on('c3d', 0, 0.5), M.gold, 30);
  [['NO OFFICE', no, 0.2], ['NO INFLUENCE', ni, 0.32]].forEach(([s, k, y]) => { if (k > 0) slip(s, W * 0.3, H * y + 40, k, -0.03, '#FFE8D8', 'rgba(60,30,20,0.85)', 36); }); if (ti > 0) stampWord('JUST TIME', W * 0.3, H * 0.5, 80, M.gold2, ti); };
DRAW.L29 = (t, d) => { const pr = onW('c3e', 'prince', 0.6), me = onW('c3e', 'medici', 0.6), be = onW('c3e', 'beaten', 0.6);
  studyL(t, d, { cam: camL(t, d, 1.04, 1.1, -10) });
  if (pr > 0) withT(W * 0.32, H * 0.44, lerp(0.85, 1, back(pr)), -0.03, () => alpha(pr, () => { P(rr(-220, -150, 440, 300, 8), grad(-150, 150, '#E6D4AA', '#BFA270'), '#5A3A12', 4); txt('THE PRINCE', 0, -60, 56, '#3A1A0A', 'CrimsonText', 700); txt('to a Medici', 0, 10, 34, '#5A3A12', 'CrimsonText', 600); crown(0, 100, 0.35, t); }));
  if (be > 0) stampWord('…THE FAMILY THAT BEAT HIM', W * 0.62, H * 0.18, 60, '#FFB06A', be); };
DRAW.L30 = (t, d) => { const lo = onW('c3f', 'look', 0.6);
  plainView(t, d, { view: 0, cam: camL(t, d, 1.0, 1.06, 10, 0, H * 0.62) }); if (!act('q5a', 0.6) && lo > 0) stampWord('“LOOK DOWN…”', W / 2, H * 0.2, 80, '#FFFFFF', lo);
  qDim('q5a'); qCard('q5a', QH5A, CITE_DED, ['unmeritedly', 'malignity', 'fortune'], { cy: 440 }); };
DRAW.L31 = (t, d) => { const pa = onW('c3g', 'painting', 0.6); plainView(t, d, { view: act('q5', 0) ? 0.3 : 0, cam: camL(t, d, 1.02, 1.08, -10, 0, H * 0.62) });
  if (!act('q5', 0.6) && pa > 0) chipAt('AN IMAGE FROM PAINTING', W / 2, H * 0.2, pa, M.gold, 32); qDim('q5', 0.35); qCard('q5', QH5, CITE_DED, ['landscapes', 'below', 'plain', 'mountains'], { cy: 400 }); };
DRAW.L32 = (t, d) => { const wh = onW('c3h', 'whole', 1.2), tp = onW('c3h', 'top', 0.6);
  plainView(t, d, { view: wh, summit: tp > 0, cam: camL(t, d, 1.0, 1.05, 8, 0, H * 0.62) });
  if (wh > 0) serifLabel('from the plain: the whole shape', W * 0.5, H * 0.74, 46, '#FFE2A0', wh, true); if (tp > 0) serifLabel('from the top: clouds', W * 0.5, H * 0.08, 46, '#DCE6FF', tp, true); };
DRAW.L33 = (t, d) => { const vi = onW('c3i', 'view', 0.6), fi = onW('c3i', 'five', 0.6);
  studyL(t, d, { dawn: 1, cam: camL(t, d, 1.04, 1.1, 14) }); if (vi > 0) stampWord('HE USED THE VIEW', W * 0.32, H * 0.2, 72, M.gold2, vi);
  if (fi > 0) chipAt('STILL READ 500 YEARS LATER', W * 0.32, H * 0.32, fi, M.gold, 30); };
DRAW.L34 = (t, d) => { const yr = onW('c3j', '1520', 0.5), hi = onW('c3j', 'history', 0.6), ba = onW('c3j', 'back', 0.6);
  florenceNight(t, d, { cam: camL(t, d, 1.04, 1.1, -20, 0, H * 0.6), near: () => { robed(W * 0.7, H + 40, 1.0, { col: '#050307', rim: M.gold2, rimA: 0.5 + 0.4 * ba, capCol: '#7A1414' }); } });
  chipAt('1520', W / 2, 90, yr, M.gold, 34); if (hi > 0) withT(W * 0.34, H * 0.4, 1, -0.03, () => alpha(hi, () => { P(rr(-230, -70, 460, 140, 8), 'rgba(20,10,6,0.85)', M.gold, 3); txt('A HISTORY OF FLORENCE', 0, -12, 40, '#FFF3DC', 'CrimsonText', 700); txt('commissioned by the Medici', 0, 34, 28, M.gold2, 'CrimsonText', 600); }));
  if (ba > 0) stampWord('SMALL. BUT BACK.', W * 0.34, H * 0.62, 70, '#FFFFFF', ba); };
DRAW.L35 = (t, d) => { const fa = onW('c3k', 'failure', 0.5), pl = onW('c3k', 'plain', 0.6), re = onW('c3k', 'rent', 2.4);
  cafeClosed(t, d, { notes: re, cam: camL(t, d, 1.0, 1.06, 12, 0, H * 0.6) }); if (fa > 0 && pl <= 0) stampWord('FAILURE?', W * 0.5, H * 0.42, 90, '#FFB06A', fa); if (pl > 0 && re <= 0) chipAt('…OR THE VIEW FROM THE PLAIN', W / 2, H * 0.42, pl, M.gold, 32); };
// ---- CHAPTER 4: THE FALCON AND THE OWLS
DRAW.L36 = (t, d) => { konyaNight(t, d, { cam: camL(t, d, 1.0, 1.08, 26, 0, H * 0.6), near: (hy) => { for (let i = 0; i < 5; i++) lantern(W * (0.1 + i * 0.2), hy - 60 + (i % 2) * 40, 0.55, t + i, 300); } });
  chipAt('KONYA · 13th CENTURY · THE MASNAVI', W / 2, 90, on('c4a', 0, 0.5), R.teal2, 30); };
DRAW.L37 = (t, d) => { const ar = onW('c4b', 'arm', 0.8), lo = onW('c4b', 'loses', 1.0);
  ruinSet(t, d, { owls: 0, armK: 1 - lo * 0.7, cam: camL(t, d, 1.0, 1.06, 12, 0, H * 0.6), mid: () => { const x = lerp(W * 0.66, W * 0.3, ease(lo)), y = lerp(H * 0.3, H * 0.4, ease(lo)); falcon(x, y, 0.7, t, { fly: lo > 0 ? 1 : 0.1, rim: M.gold2, rimA: 0.8, f: lo > 0 ? -1 : 1, speed: 9 }); } });
  chipAt('MASNAVI · BOOK II', W / 2, 90, on('c4b', 0, 0.5), R.teal2, 30); if (lo > 0) stampWord('…IT LOSES THE WAY', W * 0.5, H * 0.18, 72, '#DCE6FF', lo); };
DRAW.L38 = (t, d) => { const du = onW('c4c', 'dust', 0.6), ru = onW('c4c', 'ruin', 0.8), ow = onW('c4c', 'owls', 1.2);
  ruinSet(t, d, { owls: ow, falcon: FAL_RUIN(t, { fly: lerp(1, 0.15, ru), dy: lerp(-420, 0, ease(ru)) }), cam: camL(t, d, 1.0, 1.08, 14, 0, H * 0.6) });
  if (du > 0) { for (let i = 0; i < 40; i++) P(circ(W * 0.42 + (rnd(i) - 0.5) * 500 * du, H * 0.4 + (rnd(i * 3) - 0.5) * 300 * du, 3 + rnd(i) * 4), `rgba(200,180,140,${0.5 * (1 - ru)})`, null); chipAt('“FATE THREW DUST IN ITS EYES”', W / 2, H * 0.14, du * (1 - ow), '#DCE6FF', 28); } };
DRAW.L39 = (t, d) => { const pa = onW('c4d', 'panic', 0.4), atk = onW('c4d', 'attack', 0.5), se = onW('c4d', 'seize', 0.6);
  ruinSet(t, d, { owls: 1, attack: atk, falcon: FAL_RUIN(t, { fly: 0.5 * atk, torn: atk > 0.5 }), cam: camL(t, d, 1.06, 1.14, 0, 0, H * 0.6) });
  if (se > 0) withT(W * 0.62, H * 0.18, lerp(0.8, 1, back(se)), 0, () => alpha(se, () => { P(rr(-430, -50, 860, 100, 24), 'rgba(242,236,224,0.94)', null); txt('“…the falcon has come to seize our dwelling-place!”', 0, 2, 32, '#24170C', 'CrimsonText', 700); }));
  chipAt('IN RUMI’S WORDS · tr. NICHOLSON', W * 0.62, H * 0.28, se, R.teal2, 24); };
DRAW.L40 = (t, d) => { ruinSet(t, d, { owls: 1, attack: 0.2, falcon: FAL_RUIN(t, { fly: 0.3, glow: 0.6 }), cam: camL(t, d, 1.1, 1.16, 6, 0, H * 0.6) });
  qDim('q6', 0.4); qCard('q6', QH6, CITE_FAL, ['settling', 'home'], { cy: 420, ...TEALQ }); };
DRAW.L41 = (t, d) => { const li = onW('c4g', 'line', 0.6); ruinSet(t, d, { owls: 1, armK: 0.6 + 0.4 * li, falcon: FAL_RUIN(t, { fly: 0.4, glow: 0.8 }), cam: camL(t, d, 1.04, 1.1, -10, 0, H * 0.6) });
  qDim('q7', 0.4); qCard('q7', QH7, CITE_M2, ['ruin', 'thriving', "king's", 'returns'], { cy: 450, ...TEALQ }); };
DRAW.L42 = (t, d) => { const ar = onW('c4h', 'arm', 0.6), so = onW('c4h', 'source', 0.6), us = onW('c4h', 'us', 0.5);
  fullFill(grad(0, H, R.sky0, '#14100A')); starsT(t, 120, H, 31); dust(t, 40, [0, 0, W, H], '246,210,122', 32);
  kingArm(W * 0.56, H * 0.66, 1.2, t, 1); const [pkx, pky] = perch(W * 0.56, H * 0.66, 1.2); falcon(lerp(W * 0.15, pkx, ease(ar)), lerp(H * 0.25, pky, ease(ar)), 1.0, t, { fly: lerp(1, 0.1, ar), rim: M.gold2, rimA: 0.9, speed: 8 });
  if (so > 0) serifLabel('the king = the source the soul came from', W / 2, H * 0.14, 46, '#FFE2A0', so, true); if (us > 0) stampWord('THE FALCON IS US', W / 2, H * 0.26, 70, '#FFFFFF', us); };
DRAW.L43 = (t, d) => { const vo = onW('c4i', 'voices', 0.6), wh = onW('c4j', 'now', 0.5), kb = onW('c4j', "king's", 0.5), id = onW('c4j', 'ideas', 0.5);
  ruinSet(t, d, { owls: 1, attack: 0.15, falcon: FAL_RUIN(t, { fly: 0.1, dx: 40 }), cam: camL(t, d, 1.02, 1.08, 10, 0, H * 0.6) });
  if (vo > 0 && wh <= 0) chipAt('…AND A FEW VOICES IN YOUR OWN HEAD', W / 2, H * 0.12, vo, '#DCE6FF', 28);
  [['“THIS IS WHO YOU ARE NOW.”', wh, 0.2, 0.12], ['“YOU’RE NO KING’S BIRD.”', kb, 0.55, 0.22], ['“DON’T GET IDEAS.”', id, 0.3, 0.32]].forEach(([s, k, x, y]) => { if (k > 0) slip(s, W * (x + 0.15), H * y, k, (x - 0.4) * 0.1, '#E8F0FF', 'rgba(10,26,52,0.9)', 34); }); };
DRAW.L44 = (t, d) => { const fi = onW('c4k', 'fight', 0.5), be = onW('c4k', 'belongs', 0.8), ho = onW('c4k', 'home', 0.6);
  ruinSet(t, d, { owls: 1, armK: be, falcon: FAL_RUIN(t, { fly: 0.2 + 0.7 * ho, dy: -200 * ho, glow: be }), cam: camL(t, d, 1.0, 1.06, -8, 0, H * 0.6) });
  if (fi > 0 && be <= 0) stampWord('NO FIGHT FOR THE RUIN', W / 2, H * 0.16, 66, '#DCE6FF', fi); if (ho > 0) stampWord('“I AM GOING HOME.”', W / 2, H * 0.16, 76, M.gold2, ho); };
DRAW.L45 = (t, d) => { twoRoads(t, d, { suns: 0.4, labels: 0, cam: camL(t, d, 1.0, 1.05, 10, 0, H * 0.6) }); chipAt('MASNAVI · BOOK I', W / 2, 90, on('c4l', 0, 0.5), R.teal2, 28);
  qDim('q8', 0.4); qCard('q8', QH8, CITE_M1, ['despair', 'hopes', 'darkness', 'suns'], { cy: 430, ...TEALQ }); };
DRAW.L46 = (t, d) => { const ne = onW('c4m', 'neighbourhood', 0.6), mi = onW('c4m', 'move', 0.5), wa = onW('c4m', 'walk', 1.2);
  twoRoads(t, d, { suns: 0.4 + 0.6 * wa, labels: ne, walk: wa, cam: camL(t, d, 1.02, 1.08, -10, 0, H * 0.6) }); if (mi > 0 && wa <= 0) chipAt('MOVE IN?', W * 0.24, H * 0.16, mi, '#8AA0C0', 32); if (wa > 0) chipAt('OR WALK OUT', W * 0.72, H * 0.16, wa, M.gold, 32); };
// ---- CHAPTER 5: MIND VS HEART
const MVH = (t, o = {}) => ({ left: (mx, my) => { romeHillMini(mx, my, t, o.cap ?? 1, o.brick ?? 0.4); if (o.thinkerA) thinker(mx - 300, my + 20, 0.6, t, M.gold2, o.thinkerA); },
  right: (bx, by) => { owlRow(bx, by, t, o.owls ?? 0.6); kingArm(bx + 260, by - 470, 0.5, t, o.arm ?? 0.6); const [px, py] = perch(bx + 260, by - 470, 0.5); const fl = o.fl ?? 0; falcon(lerp(bx - 140, px, ease(fl)), lerp(by - 200, py, ease(fl)), 0.6, t, { fly: fl > 0.95 ? 0.2 : 0.4 + 0.5 * Math.sin(fl * 3.14), rim: R.teal2, rimA: 0.85 }); } });
function romeHillMini(mx, my, t, cap, brick) { const hp = new Path2D(); hp.moveTo(mx - 400, my); hp.quadraticCurveTo(mx - 120, my - 330, mx + 40, my - 340); hp.quadraticCurveTo(mx + 220, my - 320, mx + 420, my); hp.closePath(); P(hp, '#140606', null);
  glow(mx + 40, my - 380, 220, M.gold2, 0.35 * cap); for (let i = -2; i <= 2; i++) P(rr(mx + 40 + i * 40 - 14, my - 420 - (i % 2 ? 0 : 20), 28, 80 + (i % 2 ? 0 : 20), 2), '#1A0A06', `rgba(246,210,122,${0.6 * cap})`, 2);
  withT(mx - 40, my - 40, 1, 0, () => brickWall(-200, -150, 400, 150, brick, { bw: 60, bh: 28 })); }
function owlRow(bx, by, t, k) { for (let i = 0; i < 4; i++) owl(bx - 320 + i * 120, by + 10 - (i % 2) * 20, 0.36, t, { rim: R.teal2, rimA: 0.4, eye: k }); P(rr(bx - 400, by + 6, 520, 30, 3), '#081226', null); }
DRAW.L47 = (t, d) => { const bl = onW('c5a', 'blindness', 0.6), fo = onW('c5a', 'fortune', 0.5), fa = onW('c5a', 'fate', 0.5);
  splitMV(t, d, MVH(t, { brick: 0.1, fl: 0 })); fogFx(t, bl * 0.8); if (bl > 0) stampWord('BOTH BEGIN WITH BLINDNESS', W / 2, H * 0.12, 62, '#FFFFFF', bl);
  if (fo > 0) serifLabel('Fortune darkens minds', W * 0.25, H * 0.24, 44, '#FFB06A', fo, true); if (fa > 0) serifLabel('Fate throws dust in the eyes', W * 0.75, H * 0.24, 44, '#BFF0F0', fa, true); };
DRAW.L48 = (t, d) => { const ks = ['fog', 'stands', 'gather', 'heart', 'rebuild'].map(w => onW('c5b', w, 0.5));
  splitMV(t, d, { ...MVH(t, { brick: 0.2 + 0.6 * ks[4], fl: 0, thinkerA: 0.9 }), sx: 0.62 }); chipAt('MACHIAVELLI · MIND', W * 0.31, 70, on('c5b', 0, 0.5), M.gold, 28);
  ['EXPECT FOG', 'FIND WHAT STANDS', 'GATHER WHAT SCATTERED', 'NEVER LOSE HEART', 'REBUILD ON YOUR GROUND'].forEach((s, i) => { if (ks[i] > 0) slip(s, W * 0.31, H * (0.16 + i * 0.085), ks[i], -0.02, '#FFE8D8', 'rgba(110,20,12,0.85)', 30); }); };
DRAW.L49 = (t, d) => { const re = onW('c5c', 'remember', 0.6), ow = onW('c5c', 'owls', 0.5), be = onW('c5c', 'belong', 0.8);
  splitMV(t, d, { ...MVH(t, { brick: 0.8, fl: be, owls: ow, arm: 0.4 + 0.6 * be }), sx: 0.38 }); chipAt('RUMI · HEART', W * 0.69, 70, on('c5c', 0, 0.5), R.teal2, 28);
  if (re > 0) stampWord('REMEMBER WHO YOU ARE', W * 0.69, H * 0.16, 56, '#BFF0F0', re); if (be > 0) serifLabel('not the owls, not the ruin, decide where you belong', W * 0.69, H * 0.27, 36, '#FFF3DC', be, true); };
DRAW.L50 = (t, d) => { const sh = onW('c5d', 'shelter', 0.6), ve = onW('c5e', 'veii', 0.6), ru = onW('c5e', 'ruin', 0.6), ow = onW('c5e', 'owls', 0.6);
  if (ve <= 0) { splitMV(t, d, MVH(t, { brick: 0.8, fl: 0.6 })); if (sh > 0) stampWord('BOTH REFUSE THE EASY SHELTER', W / 2, H * 0.14, 60, '#FFFFFF', sh); }
  else if (ru <= 0) { rebuildSet(t, d, { build: 0.6, sign: 1, camillus: 1, crowd: 0.4, cam: camL(t, d, 1.04, 1.1, 0, 0, H * 0.6) }); stampWord('SHELTER #1: VEII', W * 0.5, H * 0.16, 70, M.gold2, ve); }
  else { ruinSet(t, d, { owls: 1, falcon: FAL_RUIN(t, { fly: 0.5, dy: -120 }), cam: camL(t, d, 1.04, 1.1, 0, 0, H * 0.6) }); stampWord('SHELTER #2: THE RUIN', W * 0.5, H * 0.16, 70, '#BFF0F0', ru); if (ow > 0) serifLabel('a home that only fits owls', W / 2, H * 0.27, 46, '#FFF3DC', ow, true); } };
DRAW.L51 = (t, d) => { const hf = onW('c5f', 'first', 0.6), se = onW('c5f', 'settling', 0.6), fl = onW('c5g', 'flies', 0.6), br = onW('c5g', 'brick', 0.8);
  splitMV(t, d, MVH(t, { brick: 0.3 + 0.7 * br, fl: 0.3 + 0.7 * fl, arm: 1 }));
  if (hf > 0 && fl <= 0) stampWord('THE HEART GOES FIRST', W * 0.75, H * 0.14, 56, '#BFF0F0', hf); if (se > 0 && fl <= 0) serifLabel('“I’m not settling here.”', W * 0.75, H * 0.26, 46, '#FFF3DC', se, true);
  if (br > 0) stampWord('THE MIND PLACES THE FIRST BRICK', W * 0.25, H * 0.14, 46, M.gold2, br); };
// ---- CHAPTER 6: ONE MOVE FOR TONIGHT
DRAW.L52 = (t, d) => { const pa = onW('c6b', 'paper', 0.6), tw = onW('c6b', 'two', 0.6);
  paperDesk(t, d, { cam: camL(t, d, 1.0, 1.05, 10), paper: (pw, ph) => { handwriteL('My last defeat:', -pw / 2 + 70, -ph / 2 + 110, 40, pa, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('[ only you need to know ]', -pw / 2 + 120, -ph / 2 + 180, 34, pa, '#8A94A6', 'left', 'Kalam', 400); } });
  chipAt('ONE MOVE · TONIGHT', W / 2, 60, on('c6a', 0, 0.5), M.gold, 30); if (tw > 0) stampWord('TWO LINES', W / 2, H * 0.86, 64, M.gold2, tw); };
const LINE1 = (pw, ph, k1, k2) => { handwriteL('My last defeat:', -pw / 2 + 70, -ph / 2 + 110, 40, 1, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('1. What still stands:', -pw / 2 + 70, -ph / 2 + 260, 42, k1, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('…I still know how to study. My sister has my back.', -pw / 2 + 110, -ph / 2 + 340, 36, k2, '#8E1B1B', 'left', 'Kalam', 700); };
DRAW.L53 = (t, d) => { const st = onW('c6c', 'stands', 0.6), sk = onW('c6c', 'skill', 1.6), ca = onW('c6c', 'capitol', 0.6);
  paperDesk(t, d, { cam: camL(t, d, 1.0, 1.05, 8), paper: (pw, ph) => { LINE1(pw, ph, st, sk); if (ca > 0) { ctx.save(); ctx.strokeStyle = `rgba(201,150,46,${ca})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-pw / 2 + 470, -ph / 2 + 338, 420, 46, -0.02, 0, 6.283 * ca); ctx.stroke(); ctx.restore(); handwriteL('= my Capitol', -pw / 2 + 600, -ph / 2 + 430, 48, ca, '#9A6A10', 'left', 'Kalam', 700); } } }); };
DRAW.L54 = (t, d) => { const br = onW('c6d', 'brick', 0.6), st = onW('c6d', 'step', 1.6), cl = onW('c6e', 'close', 0.6), ru = onW('c6e', 'ruin', 0.6);
  if (cl <= 0) paperDesk(t, d, { cam: camL(t, d, 1.04, 1.08, -8), paper: (pw, ph) => { LINE1(pw, ph, 1, 1); handwriteL('2. One brick (next 24 hours):', -pw / 2 + 70, -ph / 2 + 520, 42, br, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('…book the retake. Tomorrow, 9 a.m.', -pw / 2 + 110, -ph / 2 + 600, 38, st, '#1E6F78', 'left', 'Kalam', 700); } });
  else { ruinSet(t, d, { owls: 0.6, armK: 1, falcon: FAL_RUIN(t, { fly: 1, dy: -260 - 80 * ru, dx: 200 * ru, glow: 1 }), cam: camL(t, d, 1.0, 1.06, 0, 0, H * 0.6) }); if (ru > 0) stampWord('NOT SETTLING IN THE RUIN', W / 2, H * 0.16, 66, M.gold2, ru); } };
DRAW.L55 = (t, d) => { const q = on('c6f', 0, 0.5), wd = onW('c6f', 'word', 0.5), fo = on('c6g', 0, 0.5);
  romeHills(t, d, { fire: 0, capitol: 1, cam: camL(t, d, 1.0, 1.05, 10, 0, H * 0.6) }); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H);
  withT(W / 2, H * 0.38, lerp(0.8, 1, back(q)), 0, () => alpha(q, () => { P(rr(-600, -130, 1200, 260, 30), grad(-130, 130, '#F2E4C4', '#D8C090'), null); txt('After your last defeat…', 0, -48, 56, '#24170C', 'Montserrat', 800); txt('what was still standing?', 0, 22, 56, '#8E1B1B', 'Montserrat', 800); alpha(wd, () => txt('one word, in the comments', 0, 86, 30, '#5A3A1A', 'CrimsonText', 600)); }));
  if (fo > 0) stampWord('FOLLOW AWAZZZZ', W / 2, H * 0.72, 84, M.gold2, fo); };
DRAW.L56 = (t, d) => { endCard(t, d); };
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  const u = T - s.start; ctx.save(); DRAW[s.id](u, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  if (u < 0.15 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.15})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.08) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.08})`; ctx.fillRect(0, 0, W, H); }
  vign(0.5); grain(T);
  if (s.id !== 'L56') { chapterCard(s, u); watermark(T); captions(); }
}
function drawThumb() {
  GT = 30; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  splitMV(3, 8, { left: (mx, my) => { romeHillMini(mx + 60, my, 3, 1, 0.55); thinker(mx - 300, my + 20, 0.8, 3, M.gold2, 0.95); }, right: (bx, by) => { owlRow(bx - 40, by, 3, 1); kingArm(bx + 260, by - 470, 0.55, 3, 1); falcon(bx + 40, by - 380, 0.9, 3, { fly: 0.95, rim: R.teal2, rimA: 0.9 }); } });
  vign(0.45);
  bigText('AFTER THE FALL', W / 2, 250, 170, '#FFFFFF', 1); bigText('REBUILD', W * 0.25, 560, 120, '#FFB06A', 1); bigText('FLY HOME', W * 0.75, 560, 120, '#BFF0F0', 1); bigText('OR', W / 2, 560, 80, M.gold2, 1);
  withT(W * 0.25, 90, 1, 0, () => { P(rr(-190, -40, 380, 80, 40), 'rgba(90,14,14,0.95)', M.gold2, 4); txt('MACHIAVELLI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  withT(W * 0.75, 90, 1, 0, () => { P(rr(-110, -40, 220, 80, 40), 'rgba(14,70,80,0.95)', M.gold2, 4); txt('RUMI', 0, 3, 46, '#FFF3D6', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H - 110, 62, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 62, H - 172, 124, 124); ctx.restore();
}
function grabThumb() { drawThumb(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
