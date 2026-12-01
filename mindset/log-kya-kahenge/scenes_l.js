// ===== "What Will People Say?" — Mind vs Heart (Masnavi Book II "The Sufi's Beast" vs The Prince, Ch. 18)
// New for this episode: a night caravanserai courtyard (arcade of arches, hanging lanterns, a fire pit, a circle of robed
// travellers chanting and clapping), a worn-out donkey led away through the gate under the moon; a desert road with a
// lagging donkey and a coin pouch; dawn courtyard with an empty tether post; a modern red-lit crowd with whisper bubbles
// and one gold note drifting away; Machiavelli's study + card; a pedestal crown with a dagger shadow struck out and a trail
// of talk bubbles following the result; a night street stall that lights up ("HA" -> "HOW?"); a moonlit pool where a
// reflection steadies into gold (copy -> test -> yours); Mind/Heart split; a notebook action page; end card on the dunes.
const LC = { red: '#C0392B', redRGB: '210,70,50', blue: '#3FA7A8', fire: '#FF9A3C', gold: '#F6D27A' };

// ---------- robed traveller silhouette (hooded, no faces); feet at (x,y); o.arms 0 down .. 1 raised; o.clap phase
function robed(x, y, s, o = {}) {
  const col = o.col || '#05060A', f = o.f || 1, arms = o.arms || 0, rim = o.rim, sway = o.sway || 0;
  withT(x, y, s, sway * 0.04, () => { ctx.scale(f, 1);
    const r = new Path2D(); r.moveTo(-50, -380); r.bezierCurveTo(-80, -260, -120, -110, -128, 0); r.lineTo(124, 0); r.bezierCurveTo(112, -120, 78, -260, 52, -380); r.quadraticCurveTo(0, -404, -50, -380); r.closePath();
    P(r, col, null);
    // hood + head
    const hd = new Path2D(); hd.moveTo(-46, -384); hd.bezierCurveTo(-60, -470, 60, -490, 50, -384); hd.closePath(); P(hd, col, null);
    P(ell(4, -432, 40, 46), col, null);
    // arms: from shoulders, raised by `arms`, hands meeting when clapping
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 30;
    const cl = o.clap != null ? (0.5 + 0.5 * Math.sin(o.clap)) : 0;
    const hx = lerp(70, 34 - cl * 30, Math.max(arms, o.clap != null ? 0.6 : 0)), hy = lerp(-170, -560, arms) + (o.clap != null ? -60 : 0);
    const hx2 = lerp(-70, -34 + cl * 30, Math.max(arms, o.clap != null ? 0.6 : 0));
    ctx.beginPath(); ctx.moveTo(44, -350); ctx.quadraticCurveTo(lerp(90, 90, arms), lerp(-260, -470, arms), hx, hy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-44, -350); ctx.quadraticCurveTo(lerp(-90, -90, arms), lerp(-260, -470, arms), hx2, hy); ctx.stroke();
    P(circ(hx, hy, 17), col, null); P(circ(hx2, hy, 17), col, null);
    if (rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0);
      ctx.beginPath(); ctx.moveTo(52, -380); ctx.bezierCurveTo(78, -260, 112, -120, 124, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, -478); ctx.bezierCurveTo(50, -470, 58, -420, 50, -384); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- donkey silhouette; feet at (x,y) facing right; o.droop 0..1 head down; o.walk phase
function donkey(x, y, s, o = {}) {
  const col = o.col || '#05060A', f = o.f || 1, dr = o.droop || 0, wk = o.walk;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const sw = wk != null ? Math.sin(wk) : 0;
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22;
    [[-90, 1], [-60, -1], [70, -1], [100, 1]].forEach(([lx, ph]) => { ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + sw * ph * 18, -8); ctx.stroke(); P(rr(lx + sw * ph * 18 - 14, -12, 28, 12, 4), col, null); });
    P(ell(0, -190, 145, 72), col, null);
    // tail
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-140, -210); ctx.quadraticCurveTo(-175, -170, -168, -110); ctx.stroke(); P(ell(-168, -104, 10, 18), col, null);
    // neck + head (droops)
    withT(110, -220, 1, 0.25 + dr * 0.75, () => {
      const n = new Path2D(); n.moveTo(-30, 30); n.lineTo(20, -110); n.lineTo(70, -110); n.lineTo(40, 40); n.closePath(); P(n, col, null);
      withT(45, -110, 1, 0.9 - dr * 0.2, () => { P(ell(30, 0, 66, 30), col, null); P(ell(86, 6, 26, 24), col, null);
        P(ell(-14, -58, 13, 58, -0.25 - dr * 0.3), col, null); P(ell(12, -60, 13, 58, 0.05 - dr * 0.3), col, null); });
    });
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.7; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -190, 145, 72, 0, -2.6, -0.4); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- fire pit with flames
function firePit(x, y, s, t, k = 1) { withT(x, y, s, 0, () => {
  glow(0, -60, 520 * k * flick(t, 0.7), '#FF8A2A', 0.5 * k); glow(0, -40, 180, '#FFD27A', 0.6 * k);
  for (let i = 0; i < 7; i++) { const ph = t * (5 + i) + i * 1.7; const hgt = (120 + 70 * Math.sin(ph) + rnd(i) * 60) * k; const bx = -70 + i * 23;
    const fl = new Path2D(); fl.moveTo(bx - 28, 0); fl.quadraticCurveTo(bx - 30 + Math.sin(ph) * 10, -hgt * 0.5, bx + Math.sin(ph * 1.3) * 16, -hgt); fl.quadraticCurveTo(bx + 30, -hgt * 0.45, bx + 28, 0); fl.closePath();
    const g = ctx.createLinearGradient(0, -hgt, 0, 0); g.addColorStop(0, 'rgba(255,220,120,0)'); g.addColorStop(0.4, i % 2 ? '#FFB347' : '#FF7A2A'); g.addColorStop(1, '#FFE6A8'); P(fl, g, null); }
  P(ell(0, 6, 120, 26), '#1A0E08', null); for (let i = 0; i < 6; i++) P(rr(-110 + i * 38, -10, 44, 18, 6), i % 2 ? '#2A160A' : '#3A1C0C', null);
  for (let i = 0; i < 10; i++) { const u = ((t * 0.6 + rnd(i)) % 1); P(circ(Math.sin(i * 3 + t) * 60 * u, -80 - u * 420, 4 * (1 - u)), `rgba(255,190,90,${0.8 * (1 - u) * k})`, null); }
}); }
// ---------- music note
function note(x, y, s, col, a = 1) { if (a <= 0) return; alpha(a, () => withT(x, y, s, 0, () => { P(ell(0, 0, 22, 16, -0.4), col, null); line(18, -4, 18, -90, col, 6); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(18, -90); ctx.quadraticCurveTo(52, -70, 44, -36); ctx.quadraticCurveTo(46, -64, 18, -66); ctx.fill(); })); }
function notesRise(t, x, y, n, col, k = 1, seed = 1, spread = 260) { for (let i = 0; i < n; i++) { const u = ((t * 0.35 + rnd(i + seed)) % 1); note(x + (rnd(i * 3 + seed) - 0.5) * spread + Math.sin(t * 2 + i) * 20, y - u * 520, 0.7 + rnd(i) * 0.5, col, k * Math.sin(u * Math.PI)); } }

// ---------- caravanserai courtyard at night: o.dawn 0..1, o.mid layers, o.gate (fn drawn inside the gate opening)
function courtyard(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.02, 1.1, 18), dawn = o.dawn || 0, fire = o.fire ?? 1;
  layers([
    { z: 0.02, draw: () => { nightSky(t, { mx: 880, my: 250, mr: 70, seed: 5 }); if (dawn) { ctx.fillStyle = `rgba(230,140,90,${0.35 * dawn})`; ctx.fillRect(0, 600, W, 700); } } },
    { z: 0.12, draw: () => { // far arcade wall with arches + the gate opening on the right
      const wy = 720, col = lerpC('#0C0A10', '#2A1C22', dawn);
      ctx.fillStyle = col; ctx.fillRect(-300, wy, W + 600, 900);
      P(rr(-300, wy - 40, W + 600, 46, 4), lerpC('#120E14', '#3A2A2A', dawn), null);
      for (let i = 0; i < 6; i++) { const ax = -120 + i * 200; if (i === 5) continue; const a = new Path2D(); a.moveTo(ax, 1120); a.lineTo(ax, 900); a.arc(ax + 70, 900, 70, Math.PI, 0); a.lineTo(ax + 140, 1120); a.closePath();
        P(a, `rgba(255,${150 + 40 * dawn},80,${0.18 + 0.12 * flick(t + i, 0.4) * fire})`, null); }
      // gate (big arch, right) showing the moonlit desert
      const gx = 740, gw = 280; const g = new Path2D(); g.moveTo(gx, 1130); g.lineTo(gx, 880); g.arc(gx + gw / 2, 880, gw / 2, Math.PI, 0); g.lineTo(gx + gw, 1130); g.closePath();
      ctx.save(); ctx.clip(g); fullFill(grad(760, 1130, '#0D2C4C', '#1E3A5A')); dunes(1060, 20, '#071229', 3.3, 'rgba(190,220,255,0.4)'); o.gate && o.gate(); ctx.restore();
      P(g, null, lerpC('#2A2026', '#6A4A3A', dawn), 8);
    } },
    { z: 0.25, draw: () => { // courtyard floor
      ctx.fillStyle = grad(1110, H + 200, lerpC('#140C0A', '#3A2418', dawn), '#050304'); ctx.fillRect(-300, 1110, W + 600, H);
      alpha(0.25, () => { for (let r = 0; r < 8; r++) line(-300, 1130 + r * r * 14, W + 300, 1130 + r * r * 14, 'rgba(255,190,120,0.15)', 2); });
      if (fire) glow(W / 2, 1260, 700, '#FF8A2A', 0.22 * fire);
    } },
    { z: 0.3, draw: () => { lantern(150, 560, 0.7, t, 300); lantern(560, 470, 0.6, t + 1, 240); lantern(960, 600, 0.7, t + 2, 320); } },
    ...(o.mid || []),
    { z: 1.05, blur: 6, draw: () => { o.fg && o.fg(); } },
  ], cam);
  dust(t, 45, [0, 500, W, 1000], '255,200,140', 4);
}
// the circle of chanters around the fire; k = chant energy; me = our traveller {x,y,s,arms,rim}
function chanters(t, k, o = {}) {
  const ring = [[150, 1290, 0.62, 1], [300, 1250, 0.55, 1], [780, 1250, 0.55, -1], [930, 1290, 0.62, -1], [420, 1230, 0.5, 1], [660, 1230, 0.5, -1]];
  ring.forEach(([x, y, s, f], i) => robed(x, y + Math.sin(t * 5 + i) * 4 * k, s, { f, clap: k > 0 ? t * 9 + i : null, arms: 0.2 * k, sway: Math.sin(t * 4 + i) * k, rim: '#FF9A3C', rimA: 0.5 }));
  firePit(W / 2, 1300, 0.9, t, o.fire ?? 1);
}

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: he sings along with everyone; through the gate his donkey is led away
  const u = lt('h1'); const kd = seg(u, 0.6, d);
  courtyard(t, d, { cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(-10, 30, ease(t / d)), py: 0, cy: 1150 },
    gate: () => { const x = lerp(770, 960, kd); robed(x + 80, 1120, 0.26, { col: '#03050C', rim: '#9FC4FF', rimA: 0.5 }); donkey(x - 10, 1122, 0.32, { droop: 0.6, walk: t * 6, col: '#03050C', rim: '#9FC4FF', rimA: 0.6 }); },
    mid: [{ z: 0.55, draw: () => { chanters(t, 1); } },
      { z: 0.75, draw: () => { robed(330, 1700, 1.05, { arms: 0.75 + 0.15 * Math.sin(t * 6), rim: M.gold2, rimA: 0.95, sway: Math.sin(t * 5) }); notesRise(t, 360, 1040, 6, M.gold2, 1, 3, 300); } }] });
  const k1 = 1 - seg(u, wt('h1', 5) - 0.15, wt('h1', 5) + 0.05);
  bigText('HE SANG ALONG…', W / 2, 330, 84, '#FFFFFF', seg(u, 0, 0.15) * k1);
  bigText('…TO HIS OWN LOSS', W / 2, 360, 80, M.gold2, kin('h1', 6, 0.1, 0.2));
  // small pointer to the gate
  const kp = kin('h1', 9, 0.1, 0.3); if (kp > 0) alpha(kp, () => { ctx.save(); ctx.setLineDash([10, 12]); line(760, 560, 860, 860, 'rgba(246,210,122,0.8)', 4); ctx.restore(); });
};
DRAW.sc2 = (t, d) => { // the road: the weak donkey lags; companions sell it; coins -> feast
  const u = lt('n2'); const ks = kin('n2', 10, 0.1, 0.6); const kf = kin('n2', 17, 0.2, 0.4);
  desert(t, d, { mx: 820, my: 360, mr: 95, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 }, extra: [
    { z: 0.7, draw: () => { [600, 760, 920].forEach((x, i) => robed(x + t * 10, 1660, 0.62, { col: '#03060F', rim: R.teal2, rimA: 0.75, sway: Math.sin(t * 3 + i) * 0.5 }));
      donkey(lerp(330, 250, ks) + t * 4, 1670, 0.8, { droop: 0.95, walk: t * 2.2, col: '#03060F', rim: '#9FC4FF', rimA: 0.75 });
      alpha(ks, () => { robed(110, 1670, 0.62, { col: '#03060F', f: 1, rim: M.gold, rimA: 0.7 }); line(150, 1450, lerp(330, 250, ks) + 180, 1500, '#C8A060', 4); });
    } },
  ] });
  // coin pouch + coins
  if (ks > 0) withT(W / 2, 760, back(ks), 0, () => { glow(0, 0, 260, M.gold, 0.35); P(new Path2D('M-70 -30 Q-110 80 0 100 Q110 80 70 -30 Q40 -70 0 -66 Q-40 -70 -70 -30Z'), '#5A3A1A', M.gold, 5); line(-40, -50, 40, -50, M.gold2, 6);
    for (let i = 0; i < 5; i++) { const a = t * 2 + i * 1.25; P(ell(Math.cos(a) * 140, -40 + Math.sin(a) * 30 - i * 6, 26, 10), M.gold2, '#6A4A14', 3); } });
  chipAt("Rumi · Masnavi, Book II", 300, seg(u, 0.1, 0.4) * (1 - kf));
  bigText('SOLD', W / 2, 560, 120, '#FF6A5A', ks * (1 - kf));
  bigText('…FOR A FEAST', W / 2, 560, 96, M.gold2, kf);
};
DRAW.sc3 = (t, d) => { // the chant: "the donkey is gone!" — he joins in
  const u = lt('n3'); const kj = kin('n3', 6, 0.15, 0.5); const kq = kin('n3', 9, 0.1, 0.4);
  courtyard(t, d, { cam: { zoom: lerp(1.1, 1.22, ease(t / d)), px: lerp(30, -30, ease(t / d)), py: 0, cy: 1250 }, mid: [
    { z: 0.55, draw: () => chanters(t + 3, 1.3) },
    { z: 0.75, draw: () => { robed(560, 1760, 1.15, { arms: kj * (0.8 + 0.15 * Math.sin(t * 7)), rim: M.gold2, rimA: 0.95, sway: Math.sin(t * 6) * kj }); notesRise(t, 560, 1000, 9, '#FFB060', 1, 7, 700); notesRise(t, 560, 980, 4, M.gold2, kj, 11, 260); } }] });
  // chant text pulses on the beat (italic, not a quote card)
  const beat = 0.5 + 0.5 * Math.sin(t * 9); const kc = seg(u, wt('n3', 2) - 0.2, wt('n3', 2)) * (1 - kq * 0.7);
  if (kc > 0) alpha(kc, () => { withT(W / 2, 360, 1 + 0.05 * beat, -0.03, () => { ctx.font = 'italic 900 92px Montserrat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = 16; ctx.strokeText('the donkey is gone!', 0, 0); ctx.fillStyle = '#FFB060'; ctx.fillText('the donkey is gone!', 0, 0); });
    withT(W / 2, 480, 0.8 + 0.05 * (1 - beat), 0.03, () => alpha(0.6, () => { ctx.font = 'italic 900 70px Montserrat'; ctx.textAlign = 'center'; ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.lineWidth = 14; ctx.strokeText('the donkey is gone!', 0, 0); ctx.fillStyle = '#FFD9A0'; ctx.fillText('the donkey is gone!', 0, 0); })); });
  if (kq > 0) withT(860, 620, back(kq), 0, () => { glow(0, 0, 160, '#9FC4FF', 0.3); txt('WHOSE?', 0, 0, 72, '#CFE0FF', 'Oswald', 700); });
};
DRAW.sc4 = (t, d) => { // next morning: empty tether post, cold embers, his excuse on parchment
  const u = lt('q1');
  courtyard(t, d, { dawn: 0.8, fire: 0.1, cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 }, mid: [
    { z: 0.6, draw: () => { firePit(W / 2, 1300, 0.9, t, 0.08); // tether post with loose rope
      P(rr(820, 1180, 30, 380, 6), '#1A100A', null); ctx.strokeStyle = '#3A2A1A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(835, 1240); ctx.bezierCurveTo(900, 1330, 870, 1480, 960, 1560); ctx.stroke();
      robed(300, 1720, 1.0, { rim: '#F0B080', rimA: 0.7, f: 1, arms: 0.05 }); } }] });
  chipAt('NEXT MORNING', 300, seg(u, 0.1, 0.35) * (1 - seg(u, wordT('q1', 4) - 0.6, wordT('q1', 4) - 0.35)));
  quoteCard2('q1', 4, 'They were all singing the same words, so I felt impelled to sing them as well.', ['— Masnavi, Book II (tr. Whinfield)'], ['same', 'impelled', 'sing'], { size: 64, cy: 760 });
};
DRAW.sc5 = (t, d) => { // today: the crowd's whispers; his own gold note drifts away
  const u = lt('n4'); const kl = kin('n4', 13, 0.1, 1.2);
  const cam = { zoom: lerp(1.02, 1.12, ease(t / d)), px: 0, py: 0, cy: 1100 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#16070A', '#050204')); glow(W / 2, 600, 800, '#6A1010', 0.45); } },
    { z: 0.2, haze: 0.05, draw: () => { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) person(-40 + i * 145 + (r % 2) * 70, 980 + r * 120, 0.42 + r * 0.06, { col: '#0A0406', rim: LC.red, rimA: 0.35 }); } },
    { z: 0.45, draw: () => { const bs = ['what will they say?', 'people will talk…', 'who do you think you are?', 'everyone does it this way'];
      bs.forEach((s, i) => { const k = seg(u, 0.2 + i * 0.35, 0.6 + i * 0.35); sayBubble([270, 800, 300, 780][i], [620, 700, 820, 900][i] + Math.sin(t * 2 + i) * 8, k, s, '#FFB0A0', 38, true); }); } },
    { z: 0.7, draw: () => { person(W / 2, 1760, 1.15, { col: '#07060A', rim: M.gold2, rimA: 0.85 });
      const nx = W / 2 + 120 + kl * 260, ny = 1180 - kl * 520; glow(nx, ny, 160, M.gold, 0.5 * (1 - kl * 0.7)); note(nx, ny, 1.3, M.gold2, 1 - kl * 0.8);
      notesRise(t, W / 2, 1150, 8, LC.red, seg(u, wt('n4', 9) - 0.2, wt('n4', 9) + 0.3), 5, 500); } },
  ], cam);
  dust(t, 30, [0, 400, W, 1000], '255,150,130', 6);
  bigText('WHAT WILL PEOPLE SAY?', W / 2, 330, 78, '#FFFFFF', seg(u, 0, 0.2) * (1 - seg(u, wt('n4', 9) - 0.3, wt('n4', 9))));
  bigText("THE CROWD'S SONG", W / 2, 330, 84, '#FF8A7A', kin('n4', 10, 0.1, 0.2));
};
DRAW.sc6 = (t, d) => { // the Mind: Machiavelli's study, the result rule
  const u = lt('q2');
  study(t, d, { dawn: 0.15, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1150 }, extra: [{ z: 0.7, draw: () => thinker(800, 1230, 0.9, t, '#FF8A6A') }] });
  ctx.fillStyle = 'rgba(120,10,10,0.18)'; ctx.fillRect(0, 0, W, H);
  chipAt('THE MIND · MACHIAVELLI', 300, seg(u, 0.05, 0.3) * (1 - seg(u, wordT('q2', 5) - 0.6, wordT('q2', 5) - 0.35)), LC.red);
  quoteCard2('q2', 5, 'one judges by the result.', ['— The Prince, Ch. 18 (tr. Marriott)'], ['result'], { size: 76, cy: 760 });
};
DRAW.sc7 = (t, d) => { // cold half (in essence) struck out; talk follows the result
  const u = lt('n6'); const kx = kin('n6', 11, 0.1, 0.3); const kt = seg(u, wt('n6', 15) - 0.2, wt('n6', 19) + 0.4);
  const cam = { zoom: lerp(1.03, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#140809', '#040203')); glow(W / 2, 520, 900, '#5A1010', 0.45); beam(W / 2, 0, 120, W / 2, 1300, 700, '255,200,140', 0.12); } },
    { z: 0.35, draw: () => { // pedestal + crown (the win)
      P(rr(W / 2 - 170, 1000, 340, 360, 8), '#120A0C', 'rgba(246,210,122,0.4)', 3); P(rr(W / 2 - 210, 980, 420, 40, 6), '#1A1012', null); P(rr(W / 2 - 210, 1350, 420, 40, 6), '#1A1012', null);
      glow(W / 2, 880, 300, M.gold, 0.45); crown(W / 2, 900, 1.1, t);
      // the dagger shadow behind it (the means)
      alpha(0.85 * (1 - 0.6 * kx), () => { glow(W / 2, 1650, 320, '#8A1A10', 0.5); fox(W / 2 - 120, 1800, 0.95, t, { rim: '#FF6A4A', rimA: 0.8 }); });
      if (kx > 0) withT(W / 2, 1660, back(kx), 0, () => { line(-170, -150, 170, 150, '#FF4A3A', 22); line(170, -150, -170, 150, '#FF4A3A', 22); });
    } },
    { z: 0.6, draw: () => { // talk bubbles follow the result in a trail
      for (let i = 0; i < 7; i++) { const k = seg(kt * 1.6 - i * 0.12, 0, 0.6); if (k <= 0) continue; const a = 3.6 - i * 0.42; const x = W / 2 + Math.cos(a) * (520 - i * 30), y = 880 + Math.sin(a) * 300 + i * 40;
        withT(lerp(x, W / 2 + Math.cos(a) * 330, k), y, 0.8 + 0.2 * k, 0, () => alpha(k, () => { const b = new Path2D(); b.roundRect(-70, -44, 140, 88, 30); b.moveTo(-10, 40); b.lineTo(-30, 70); b.lineTo(14, 40); P(b, 'rgba(246,230,200,0.92)', '#2A1A10', 3); for (let j = -1; j <= 1; j++) P(circ(j * 30, -2, 8), '#3A2A1A', null); })); } } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '255,200,150', 8);
  chipAt('in essence · The Prince, Ch. 18', 300, seg(u, 0.05, 0.3) * (1 - seg(u, wt('n6', 10) - 0.35, wt('n6', 10) - 0.12)), M.gold);
  bigText("WE DON'T BUY THAT", W / 2, 330, 80, '#FF6A5A', kx * (1 - seg(u, wt('n6', 16) - 0.3, wt('n6', 16))));
  bigText('TALK FOLLOWS RESULTS', W / 2, 330, 78, M.gold2, kin('n6', 16, 0.1, 0.2));
};
// ---------- night street stall
DRAW.sc8 = (t, d) => { // side business: smirks -> it works -> "how?"
  const u = lt('n7'); const kw = kin('n7', 7, 0.1, 0.8);
  const cam = { zoom: lerp(1.0, 1.09, ease(t / d)), px: lerp(-15, 15, ease(t / d)), py: 0, cy: 1100 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, 1200, '#05070F', '#141A2A')); starsT(t, 60, 600, 9); } },
    { z: 0.15, haze: 0.06, draw: () => { for (let i = 0; i < 7; i++) { const bx = -60 + i * 170, bh = 400 + rnd(i) * 300; P(rr(bx, 1100 - bh, 150, bh + 40, 4), '#080A12', null); for (let w = 0; w < 6; w++) if (rnd(i * 7 + w) > 0.55) P(rr(bx + 20 + (w % 2) * 64, 1100 - bh + 40 + Math.floor(w / 2) * 90, 40, 50, 3), 'rgba(255,200,120,0.25)', null); } } },
    { z: 0.35, draw: () => { // the stall
      ctx.fillStyle = grad(1100, H, '#0E0C10', '#050406'); ctx.fillRect(-300, 1100, W + 600, H);
      const lit = lerp(0.25, 1, kw); glow(W / 2, 980, 520, '#FFB060', 0.45 * lit);
      P(rr(260, 760, 560, 400, 10), '#120C0A', null); P(rr(290, 800, 500, 300, 6), `rgba(255,${170 + 50 * lit},${90 + 40 * lit},${0.25 + 0.6 * lit})`, null);
      const aw = new Path2D(); aw.moveTo(220, 760); aw.lineTo(860, 760); aw.lineTo(820, 680); aw.lineTo(260, 680); aw.closePath(); P(aw, LC.red, null); for (let i = 0; i < 8; i++) P(rr(262 + i * 70, 680, 35, 80, 0), 'rgba(255,240,220,0.75)', null);
      for (let i = 0; i < 14; i++) P(circ(240 + i * 46, 670 + Math.sin(i) * 10, 8), `rgba(255,220,140,${kw * (0.5 + 0.5 * Math.sin(t * 4 + i))})`, null);
      txt('OPEN', W / 2, 960, 70, kw > 0.5 ? '#2A1206' : 'rgba(255,220,180,0.4)', 'Oswald', 700);
      person(W / 2 + 160, 1140, 0.55, { col: '#07060A', rim: M.gold2, rimA: 0.8, f: -1 });
    } },
    { z: 0.6, draw: () => { [[120, 1700, 1], [300, 1760, 1], [800, 1740, -1], [970, 1700, -1]].forEach(([x, y, f], i) => person(x + (kw ? (f > 0 ? 60 : -60) * kw : 0), y, 0.9, { col: '#05050A', rim: kw > 0.5 ? M.gold : LC.red, rimA: 0.6, f }));
      [[200, 1100], [880, 1080]].forEach(([x, y], i) => { sayBubble(x, y + Math.sin(t * 3 + i) * 6, seg(u, wt('n7', 5) - 0.1 + i * 0.15, wt('n7', 6) + i * 0.1) * (1 - kw), 'ha!', '#FF9A8A', 54, true); sayBubble(x, y - 40, kin('n7', 12, 0.05 + 0.1 * i, 0.35), 'how?!', M.gold2, 58); }); } },
  ], cam);
  dust(t, 30, [0, 500, W, 900], '255,210,150', 9);
  bigText('SIDE BUSINESS', W / 2, 330, 90, '#FFFFFF', seg(u, 0.05, 0.25) * (1 - seg(u, wt('n7', 7) - 0.35, wt('n7', 7) - 0.1)));
  bigText('IT WORKS', W / 2, 330, 110, M.gold2, kin('n7', 7, 0.05, 0.25));
};
DRAW.sc9 = (t, d) => { // the Heart: a reflection in a moonlit pool steadies, then turns gold
  const u = lt('n8'); const kt = seg(u, wt('n8', 12) - 0.2, wt('n8', 13) + 0.6); const ky = kin('n8', 16, 0.1, 0.8);
  desert(t, d, { mx: 540, my: 380, mr: 110, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1150 }, extra: [
    { z: 0.66, draw: () => { // pool: a figure at the edge and his reflection (ripples = copy; still = tested; gold = yours)
      const px = W / 2, py = 1520, fx = px - 60, fy = 1450, fs = 0.6; P(ell(px, py, 470, 120), '#06142A', 'rgba(160,200,240,0.35)', 3);
      ctx.save(); ctx.clip(ell(px, py, 470, 120)); glow(fx, py, 320, ky > 0 ? M.gold : '#9FC4FF', 0.3 + 0.35 * ky);
      const wob = (1 - kt); for (let i = 0; i < 26; i++) { const yy = fy + i * 10; const off = Math.sin(t * 7 + i * 1.1) * 30 * wob; ctx.save(); ctx.beginPath(); ctx.rect(px - 470, yy, 940, 10); ctx.clip(); ctx.translate(off, 0);
        withT(fx, fy, 1, 0, () => { ctx.scale(1, -1); robed(0, 0, fs, { col: lerpC('#0C1E3A', '#D8A848', ky), rim: ky > 0 ? M.gold2 : '#9FC4FF', rimA: 0.5 }); }); ctx.restore(); }
      for (let i = 0; i < 3; i++) { const r = ((t * 0.5 + i / 3) % 1); alpha((1 - r) * wob, () => { ctx.strokeStyle = 'rgba(200,225,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(fx, py + 20, 60 + r * 300, 14 + r * 60, 0, 0, 6.283); ctx.stroke(); }); }
      ctx.restore();
      robed(fx, fy, fs, { col: '#040813', rim: ky > 0 ? M.gold2 : R.teal2, rimA: 0.9 });
      lantern(px + 330, py - 200, 0.5, t, 40); } },
  ] });
  chipAt('THE HEART · RUMI', 300, seg(u, 0.05, 0.3) * (1 - seg(u, wt('n8', 5) - 0.35, wt('n8', 5) - 0.12)), LC.blue);
  chipAt('in essence · Masnavi, Book II', 300, seg(u, wt('n8', 5) - 0.1, wt('n8', 5) + 0.15), M.gold);
  bigText('COPY', 280, 560, 84, '#CFE0FF', kin('n8', 7, 0.1, 0.2) * (1 - seg(u, wt('n8', 16) - 0.4, wt('n8', 16) - 0.15)));
  bigText('TEST', 800, 660, 84, '#FFFFFF', kin('n8', 12, 0.1, 0.2) * (1 - seg(u, wt('n8', 16) - 0.4, wt('n8', 16) - 0.15)));
  bigText('THEN MAKE IT YOURS', W / 2, 640, 76, M.gold2, ky);
};
DRAW.sc10 = (t, d) => { // verdict: Mind | Heart split
  const u = lt('n9'); const km = kin('n9', 2, 0.1, 0.4), kh = kin('n9', 6, 0.1, 0.4);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  study(t, d, { dawn: 0.1, cam: { zoom: 1.0, px: 0, py: 0, cy: 1150, fx: -300 }, extra: [{ z: 0.7, draw: () => { thinker(760, 1230, 0.85, t, '#FF8A6A'); glow(560, 860, 260, M.gold, 0.4 * km); crown(560, 880, 0.7 * (0.6 + 0.4 * km), t); } }] });
  ctx.fillStyle = 'rgba(120,10,10,0.22)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  desert(t, d, { mx: 860, my: 380, mr: 80, cam: { zoom: 1.0, px: 0, py: 0, cy: 1150, fx: 300 }, mid: [{ z: 0.55, draw: () => { fluteFigure(470, 1520, 0.75, t); notesRise(t, 560, 1100, 6, M.gold2, kh, 13, 260); } }] });
  ctx.restore();
  line(W / 2, 0, W / 2, H, 'rgba(246,210,122,0.85)', 4); glow(W / 2, 800, 300, M.gold, 0.18);
  bigText('MIND', 270, 330, 110, '#FF6A5A', seg(u, 0, 0.2), 'Oswald', 700); bigText('HEART', 810, 330, 110, '#7FD6D6', seg(u, 0.1, 0.3), 'Oswald', 700);
  alpha(km, () => txt('results talk', 270, 450, 52, M.parch, 'CrimsonText', 700)); alpha(kh, () => txt('your own song', 810, 450, 52, M.parch, 'CrimsonText', 700));
};
DRAW.sc11 = (t, d) => { // action: notebook — the plan you dropped, one small step, tell no one yet
  const u = lt('n10'); const kw = seg(u, wt('n10', 3) - 0.1, wt('n10', 9) + 0.2); const ks = kin('n10', 11, 0.1, 0.4); const kz = kin('n10', 15, 0.1, 0.4);
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#120C0A', '#050304')); glow(820, 420, 700, '#FFB060', 0.35); } },
    { z: 0.2, draw: () => { // lamp
      line(900, 160, 820, 420, '#1A120A', 14); P(new Path2D('M760 380 L900 360 L940 470 L720 500Z'), '#2A1A10', null); glow(830, 520, 420, '#FFD58A', 0.35); beam(830, 490, 160, 560, 1500, 900, '255,220,150', 0.14); } },
    { z: 0.4, draw: () => { // desk + notebook
      P(rr(-200, 1350, W + 400, 700, 0), '#1E120A', null);
      withT(W / 2, 1000, 1, -0.03, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; P(rr(-380, -330, 760, 700, 10), '#EFE4CC', null); ctx.restore();
        for (let i = 0; i < 11; i++) line(-340, -240 + i * 58, 340, -240 + i * 58, 'rgba(90,120,170,0.35)', 2); line(-290, -330, -290, 370, 'rgba(190,60,50,0.5)', 3);
        const s1 = 'The plan I dropped:'; ctx.save(); ctx.beginPath(); ctx.rect(-270, -300, 600 * clamp(kw * 2), 80); ctx.clip(); txt(s1, -270, -262, 50, '#1A2A4A', 'Kalam', 700, 'left'); ctx.restore();
        alpha(clamp(kw * 2 - 1), () => { ctx.strokeStyle = '#1A2A4A'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = -260; x < -260 + 520 * clamp(kw * 2 - 1); x += 8) ctx.lineTo(x, -170 + Math.sin(x * 0.12) * 10); ctx.stroke(); });
        if (ks > 0) { txt('One small step:', -270, -40, 50, '#1A2A4A', 'Kalam', 700, 'left'); P(rr(-270, 30, 60, 60, 8), null, '#1A2A4A', 5); alpha(ks, () => { ctx.strokeStyle = '#1E7A3A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-262, 58); ctx.lineTo(-240, 84); ctx.lineTo(-196, 20); ctx.stroke(); }); txt('today', -170, 62, 50, '#1A2A4A', 'Kalam', 700, 'left'); }
        if (kz > 0) alpha(kz, () => { txt('(tell no one yet)', -270, 180, 46, '#8E1B1B', 'Kalam', 700, 'left'); });
      });
      withT(W / 2 + 260, 1460, 1, 0.6, () => { P(rr(-14, -150, 28, 260, 8), '#1A1A22', null); P(poly([-14, 110, 14, 110, 0, 150]), '#C8A060', null); });
    } },
  ], cam);
  dust(t, 30, [400, 400, 600, 900], '255,220,160', 10);
  bigText('TODAY', W / 2, 330, 110, '#FFFFFF', seg(u, 0, 0.2) * (1 - ks));
  bigText('ONE SMALL STEP', W / 2, 330, 96, M.gold2, ks);
};
DRAW.sc12 = (t, d) => { // comment question: whose voice?
  const u = lt('n11'); const kv = kin('n11', 6, 0.1, 0.5); const kc = kin('n11', 11, 0.05, 0.35);
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0E0610', '#040206')); glow(W / 2, 700, 800, '#3A0E2A', 0.5); } },
    { z: 0.3, draw: () => { alpha(0.35 + 0.4 * kv, () => bust(W / 2, 1180, 3.4, { col: '#12060C', rim: LC.red, rimA: 0.6 })); } },
    { z: 0.6, draw: () => { for (let i = 0; i < 7; i++) person(60 + i * 160, 1780 + (i % 2) * 40, 0.85, { col: '#050407', rim: i === 3 ? M.gold2 : LC.red, rimA: i === 3 ? 0.9 : 0.4 }); } },
  ], cam);
  bigText('WHOSE VOICE?', W / 2, 330, 110, '#FFFFFF', kv);
  if (kc > 0) withT(W / 2, 640, kc, 0, () => { const b = new Path2D(); b.roundRect(-120, -76, 240, 140, 32); b.moveTo(-30, 64); b.lineTo(-64, 112); b.lineTo(12, 64); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 52, -6, 14), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card on the dunes with lanterns
  desert(t + 5, d, { mx: 540, my: 380, mr: 100, cam: { zoom: 1.1, px: 0, py: 0, cy: 1150 } });
  ctx.fillStyle = 'rgba(2,4,10,0.6)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('sing your own song', W / 2, 1120, 52, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = LINES.h1.start + 1.2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  study(2, 4, { dawn: 0.1, cam: { zoom: 1.0, px: 0, py: 0, cy: 1150, fx: -300 }, extra: [{ z: 0.7, draw: () => thinker(760, 1330, 0.95, 2, '#FF8A6A') }] });
  ctx.fillStyle = 'rgba(120,10,10,0.25)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  desert(2, 4, { mx: 860, my: 560, mr: 90, cam: { zoom: 1.0, px: 0, py: 0, cy: 1150, fx: 300 }, mid: [{ z: 0.55, draw: () => fluteFigure(470, 1600, 0.85, 2) }] });
  ctx.restore();
  line(W / 2, 0, W / 2, H, 'rgba(246,210,122,0.85)', 5);
  // crowd at the bottom with whisper bubbles
  for (let i = 0; i < 8; i++) person(40 + i * 145, 1980 + (i % 2) * 30, 1.0, { col: '#040306', rim: i < 4 ? LC.red : LC.blue, rimA: 0.5 });
  glow(W / 2, 560, 720, '#000', 0.55);
  withT(270, 250, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'MACHIAVELLI'; const w = ctx.measureText(s).width + 60; P(rr(-w / 2, -40, w, 80, 40), 'rgba(110,14,14,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#FFF3D6', 'Oswald', 700); });
  withT(810, 250, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('PEOPLE', W / 2, 470, 190, '#FFFFFF', 1);
  bigText('WILL TALK', W / 2, 650, 160, M.gold2, 1);
  bigText('Mind vs Heart', W / 2, 800, 66, M.parch, 1, 'CrimsonText', 700);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, 1000, 70, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 72, 928, 144, 144); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
