// ===== SHORT (9:16) — native portrait recompositions — "A Falcon Fell Among Owls" (Rumi, Masnavi Book II)
const DRAW = {};
function qDim(id, a = 0.45) { if (!LINES[id]) return; const k = seg(GT, at(id, 0) - 0.6, at(id, 0)); if (k > 0) { ctx.fillStyle = `rgba(0,0,0,${a * k})`; ctx.fillRect(0, 0, W, H); } }
const FAL_P = (o = {}) => ({ x: W * 0.5 + (o.dx || 0), y: H * 0.75 - 230 + (o.dy || 0), s: o.s || 1.1, fly: o.fly ?? 0.15, rim: M.gold2, rimA: 0.85, torn: o.torn, glow: o.glow || 0 });
DRAW.S1 = (t, d) => { const fa = easeOut(seg(t, 0, 1.2)), at1 = onW('sH', 'attacked', 0.5);
  ruinSet(t, d, { owls: 0.4 + 0.6 * fa, attack: at1, falcon: FAL_P({ fly: lerp(1, 0.3, fa), dy: lerp(-700, 0, fa), torn: at1 > 0.5 }), cam: camL(t, d, 1.14, 1.06, 0, 0, H * 0.6) });
  const hk = 1 - seg(t, 2.0, 2.4); if (hk > 0) alpha(hk, () => { stampWord('A FALCON FELL', W / 2 - 50, 330, 76, '#FFFFFF', easeOut(seg(t, 0.05, 0.35)), 0); stampWord('AMONG OWLS', W / 2 - 50, 420, 76, '#FFE2A0', easeOut(seg(t, 0.15, 0.45)), 0); }); };
DRAW.S2 = (t, d) => { const lo = onW('sA', 'loses', 0.9);
  ruinSet(t, d, { owls: 0, armK: 1 - 0.6 * lo, cam: camL(t, d, 1.0, 1.06, 8, 0, H * 0.5), mid: () => { const [px, py] = perch(W * 0.72, H * 0.3, 0.6); const x = lerp(px, W * 0.32, ease(lo)), y = lerp(py, H * 0.46, ease(lo)); falcon(x, y, 0.8, t, { fly: lo > 0 ? 1 : 0.1, rim: M.gold2, rimA: 0.85, f: lo > 0 ? -1 : 1, speed: 9 }); } });
  chipAt("RUMI'S MASNAVI · BOOK II", W / 2 - 40, 250, on('sA', 0, 0.5), R.teal2, 30); if (lo > 0) stampWord('…IT LOSES THE WAY', W / 2 - 40, 560, 66, '#DCE6FF', lo); };
DRAW.S3 = (t, d) => { const atk = onW('sC', 'attack', 0.4), st = onW('sC', 'steal', 0.5);
  ruinSet(t, d, { owls: 1, attack: atk, falcon: FAL_P({ fly: 0.5 * atk, torn: atk > 0.5 }), cam: camL(t, d, 1.06, 1.14, 0, 0, H * 0.6) });
  if (st > 0) withT(W / 2 - 40, 520, lerp(0.8, 1, back(st)), 0, () => alpha(st, () => { P(rr(-400, -60, 800, 120, 26), 'rgba(242,236,224,0.94)', null); txt('the owls: “It came to steal our home!”', 0, 2, 38, '#24170C', 'CrimsonText', 700); })); };
DRAW.S4 = (t, d) => { ruinSet(t, d, { owls: 1, attack: 0.25, falcon: FAL_P({ fly: 0.3, glow: 0.6 }), cam: camL(t, d, 1.1, 1.16, 4, 0, H * 0.6) });
  qDim('q6', 0.4); qCard('q6', QH6, '— the falcon, Masnavi, Book II (tr. Nicholson)', ['settling', 'home'], { cy: 640, size: 60, pw: 820, cx: W / 2 - 40, ...TEALQ }); };
DRAW.S5 = (t, d) => { const re = onW('sB', 'reason', 0.5);
  ruinSet(t, d, { owls: 1, armK: 0.5 + 0.5 * re, falcon: FAL_P({ fly: 0.4, glow: 0.8 }), cam: camL(t, d, 1.04, 1.1, -6, 0, H * 0.6) });
  qDim('q7', 0.42); qCard('q7', QH7, CITE_M2, ['ruin', 'thriving', "king's", 'returns'], { cy: 700, size: 54, pw: 820, cx: W / 2 - 40, ...TEALQ }); };
DRAW.S6 = (t, d) => { const no = onW('sT', 'normal', 0.6), ow = onW('sT', 'owls', 0.6), mo = onW('sT', 'more', 0.6);
  ruinSet(t, d, { owls: 1, attack: 0.15, falcon: FAL_P({ fly: 0.1 }), cam: camL(t, d, 1.0, 1.06, 6, 0, H * 0.6) });
  if (no > 0 && ow <= 0) stampWord('THE RUIN FEELS NORMAL', W / 2 - 40, 420, 64, '#DCE6FF', no);
  if (ow > 0) { headProfile(W * 0.46, 600, 0.75, { col: 'rgba(3,6,14,0.85)', rim: R.teal2, rimA: 0.6 }); for (let i = 0; i < 3; i++) owl(W * 0.36 + i * 80, 560 + (i % 2) * 20, 0.26, t, { rim: R.teal2, rimA: 0.4, eye: ow }); }
  if (mo > 0) slip('“YOU WERE NEVER MEANT FOR MORE.”', W / 2 - 40, 880, mo, -0.03, '#E8F0FF', 'rgba(10,26,52,0.9)', 38); };
DRAW.S7 = (t, d) => { const td = onW('sD', 'today', 0.4), wh = onW('sD', 'where', 1.4), st = onW('sD', 'step', 0.8);
  paperDesk(t, d, { cam: camL(t, d, 1.0, 1.05, 6), paper: (pw, ph) => { handwriteL('Where do I actually belong?', -pw / 2 + 60, -ph / 2 + 140, 46, wh, '#1A2A4A', 'left', 'Kalam', 700);
    handwriteL('…in the final-year class, not the dropout pile.', -pw / 2 + 80, -ph / 2 + 240, 36, seg(wh, 0.6, 1), '#1E6F78', 'left', 'Kalam', 700);
    handwriteL('One step today:', -pw / 2 + 60, -ph / 2 + 400, 46, st, '#1A2A4A', 'left', 'Kalam', 700); handwriteL('…email the teacher about the retake.', -pw / 2 + 80, -ph / 2 + 490, 38, st, '#8E1B1B', 'left', 'Kalam', 700); } });
  chipAt('TODAY', W / 2 - 40, 150, td, M.gold, 34); };
DRAW.S8 = (t, d) => { const q = on('sF', 0, 0.5), fo = onW('sF', 'follow', 0.4);
  ruinSet(t, d, { owls: 0.6, armK: 1, cam: camL(t, d, 1.0, 1.05, 0, 0, H * 0.6), mid: () => { const [px, py] = perch(W * 0.72, H * 0.3, 0.6); const u = ease(seg(t, 0, 2.2)); falcon(lerp(W * 0.4, px, u), lerp(H * 0.55, py, u), 0.8, t, { fly: u > 0.97 ? 0.15 : 1, rim: M.gold2, rimA: 0.85, glow: 1 }); } });
  withT(W / 2 - 40, 780, lerp(0.8, 1, back(q)), 0, () => alpha(q, () => { P(rr(-420, -110, 840, 220, 30), grad(-110, 110, '#F2E4C4', '#D8C090'), null); txt('What ruin are you', 0, -38, 56, '#24170C', 'Montserrat', 800); txt('leaving behind?', 0, 32, 56, '#1E6F78', 'Montserrat', 800); }));
  if (fo > 0) stampWord('FOLLOW AWAZZZZ', W / 2 - 40, 1060, 76, M.gold2, fo); };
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
  ruinSet(3, 8, { owls: 1, attack: 0.4, armK: 1, falcon: FAL_P({ fly: 0.95, dy: -260, glow: 1 }), cam: { zoom: 1.0, px: 0, py: 0, cy: H * 0.6 } });
  vign(0.4);
  withT(W / 2, 250, 1, 0, () => { P(rr(-110, -46, 220, 92, 46), 'rgba(14,70,80,0.95)', M.gold2, 4); txt('RUMI', 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('LEAVE', W / 2, 420, 170, '#FFFFFF', 1); bigText('THE RUIN.', W / 2, 590, 140, '#FFE2A0', 1);
  serifLabel('a falcon among owls', W / 2, 1480, 60, '#DCE6FF', 1, true);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H - 230, 70, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 70, H - 300, 140, 140); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
