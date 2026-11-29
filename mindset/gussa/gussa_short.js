// ===== SHORT (9:16) — native portrait recompositions — "The City Won, Then Lost It With Words"
const DRAW = {};
const QT2S = '…in truth, they [insults] are weapons which wound those who use them.';
DRAW.S1 = (t, d) => { const mo = onW('sH', 'mouth', 0.4);
  amidaSet(t, d, { night: 0.25, tents: 0.3, jeer: mo, crowd: 14, cam: camL(t, d, 1.12, 1.04, 0, 0, H * 0.5) });
  const hk = 1 - seg(t, 2.2, 2.6); if (hk > 0) alpha(hk, () => { stampWord('THE CITY THOUGHT IT WON…', W / 2, 330, 66, '#FFFFFF', easeOut(seg(t, 0.05, 0.35)), 0); stampWord('THEN IT TALKED.', W / 2, 450, 92, '#FF6A4A', mo > 0 ? mo : easeOut(seg(t, 0.6, 0.9)), 0); }); };
DRAW.S2 = (t, d) => { const pk = onW('sA', 'packing', 2.0), mk = onW('sA', 'mocked', 0.5), cw = onW('sA', 'cowards', 0.3);
  amidaSet(t, d, { night: 0.4, tents: 1 - pk * 0.8, jeer: mk, crowd: 14, fires: 1 - pk * 0.5, cam: camL(t, d, 1.0, 1.1, 10, 0, H * 0.5) });
  chipAt('AS MACHIAVELLI TELLS IT', W / 2, 250, on('sA', 0, 0.5), M.gold, 32); shard('COWARDS!', W * 0.45, 560, 64, cw, -0.06); shard('GO HOME!', W * 0.55, 720, 48, cw * seg(since('sA', kw('sA', 'cowards')), 0.3, 0.7), 0.07); };
DRAW.S3 = (t, d) => { const st = onW('sB', 'stung', 0.4), ch = onW('sB', 'changed', 1.0), fe = onW('sB', 'fell', 0.8), lv = onW('c1i', 'leaving', 0.5), sy = onW('c1i', 'stayed', 0.5);
  amidaSet(t, d, { night: 0.7, tents: 0.2 + ch * 0.8, jeer: 1 - ch, crowd: 14, fires: 0.5 + ch * 0.5, crack: fe, burn: fe * 0.6, cam: camL(t, d, 1.0, 1.08, 10, 0, H * 0.5) });
  if (st > 0 && st < 1) flash(since('sB', kw('sB', 'stung')), '255,80,50', 0.3, 0.35);
  if (fe > 0 && lv <= 0) stampWord('THE CITY FELL', W / 2, 400, 90, '#FF6A4A', fe);
  const sign = (s, y, k, col) => { if (k <= 0) return; withT(W / 2, y, lerp(0.6, 1, back(k)), 0, () => { P(rr(-230, -55, 460, 110, 14), 'rgba(8,6,10,0.82)', col, 3); txt(s, 0, 2, 60, col, 'Oswald', 700); }); };
  sign('LEAVING', 330, lv, '#FFE2A0'); if (sy > 0) { line(W / 2 - 210, 330, W / 2 + 210, 330, '#C0392B', 10 * sy); sign('STAYING', 480, sy, '#FF6A4A'); } };
DRAW.S4 = (t, d) => { const k = clamp(t / 3.2);
  amidaSet(t, d, { night: 0.8, tents: 1, jeer: 0.6, crowd: 14, cam: { zoom: 1.04, px: 0, py: 0, cy: H * 0.5 } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  arrowPath(W * 0.3, 1180, W * 1.2, 300, W * 0.36, 1210, k, '255,106,58', 9);
  qCard('q2', QT2S, '— Discourses on Livy, Book II, Ch. 26 (tr. Thomson)', ['weapons', 'wound', 'use'], { cy: 700, size: 64, pw: 960 }); };
DRAW.S5 = (t, d) => { const st = onW('c1k', 'strike', 0.6), la = onW('c1k', 'land', 0.6);
  fullFill(grad(0, H, '#100606', '#030102')); glow(W / 2, H * 0.45, 700, '#8E1B1B', 0.25);
  person(W * 0.5, 1240, 1.25, { col: '#050304', rim: '#FF8A6A', rimA: 0.75 });
  const k = clamp(since('c1k', 0) / 2.6); arrowPath(W * 0.62, 700, W * 1.3, 120, W * 0.52, 760, k, '255,106,58', 10);
  if (la > 0) { glow(W * 0.5, 760, 240, '#FF4A2A', 0.6 * la); stampWord('IT LANDS ON YOU', W / 2, 330, 88, '#FF6A4A', la); } else if (st > 0) stampWord('FEELS LIKE A STRIKE…', W / 2, 330, 72, '#FFFFFF', st); };
DRAW.S6 = (t, d) => { const st = onW('sR', 'straight', 0.6), an = onW('sR', 'anger', 0.6);
  bazaarSet(t, d, { mx: lerp(-80, W * 0.42, ease(clamp(t / d))), crowd: 7, cam: camL(t, d, 1.0, 1.08, 10, 0, H * 0.6) });
  chipAt('RUMI · MASNAVI, BOOK V (tr. WHINFIELD)', W / 2, 250, on('sR', 0, 0.5), '#8FE0E0', 30);
  if (st > 0) stampWord('WALKS STRAIGHT', W / 2, 480, 86, '#FFE2A0', st); if (an > 0) stampWord('…ON THE ROAD OF ANGER', W / 2, 590, 60, '#FF8A6A', an); };
DRAW.S7 = (t, d) => { const ng = onW('sT', 'tonight', 0.4), mo = onW('sT', 'morning', 0.8);
  bedroomSet(t, d, { morning: mo, clock: mo > 0.5 ? '07:10' : '23:47', py: H * 0.5, ps: 1.4, screen: () => { draft(['If you think I will', 'just sit here and', 'take that, you…'], 1, -200); sendBtn(160, 1 - mo, 1); if (mo > 0) { P(rr(-120, 140, 240, 92, 20), `rgba(30,111,120,${mo})`, null); txt('SAVED AS DRAFT', 0, 186, 24, `rgba(255,255,255,${mo})`, 'Oswald', 700); } } });
  if (mo > 0) stampWord('LET IT WAIT TILL MORNING', W / 2, 1120, 60, '#FFE2A0', mo); };
DRAW.S8 = (t, d) => { const q = on('sC', 0, 0.5), fo = on('sF', 0, 0.4);
  splitMV(t, d, { left: (mx, my) => { thinker(mx - 40, my + 20, 0.8, t, M.gold2, 0.9); }, right: (bx, by) => { monk(bx - 70, by + 10, 0.8, t, { lamp: 1 }); } }); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H);
  withT(W / 2, 560, lerp(0.8, 1, back(q)), 0, () => alpha(q, () => { P(rr(-440, -150, 880, 300, 40), 'rgba(242,236,224,0.95)', null); P(poly([-40, 148, 40, 148, 0, 210]), 'rgba(242,236,224,0.95)', null); txt('The angriest message', 0, -60, 56, '#24170C', 'Montserrat', 800); txt('you\'re glad you', 0, 10, 56, '#24170C', 'Montserrat', 800); txt('never sent?', 0, 80, 56, '#8E1B1B', 'Montserrat', 800); }));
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
  amidaSet(3, 8, { night: 0.55, tents: 1, jeer: 1, crowd: 14, crack: 0.6, burn: 0.5, cam: { zoom: 1.0, px: 0, py: 0, cy: H * 0.5 } });
  shard('COWARDS!', W * 0.5, 860, 70, 1, -0.06); arrowPath(W * 0.3, 1150, W * 1.2, 300, W * 0.36, 1180, 0.85, '255,106,58', 12);
  vign(0.4);
  withT(W / 2, 250, 1, 0, () => { P(rr(-200, -46, 400, 92, 46), 'rgba(90,14,14,0.95)', M.gold2, 4); txt('MACHIAVELLI', 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('INSULTS', W / 2, 460, 170, '#FFFFFF', 1); bigText('BACKFIRE', W / 2, 640, 150, '#FF6A4A', 1);
  serifLabel('Discourses on Livy · Book II, Ch. 26', W / 2, 1560, 46, M.parch, 1, true);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W - 110, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W - 170, 50, 120, 120); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
