// ===== "Bad News: All at Once, or Bit by Bit?" — scene set for The Prince, Ch. 8 (injuries at once, benefits little by little)
// New for this episode: a dawn training pitch with floodlight towers and a stadium bowl (Coach A cold/red, Coach B warm/gold);
// a dugout bench that empties one seat per week; a cold locker room with a ticking wall clock ("who's next?");
// Coach B facing the whole squad on day one; gold steps of small wins; Machiavelli's candlelit study + parchment card;
// a wall calendar turning red day after day with a hand on a dagger hilt (the knife never put down); the chapter title page
// under red light; crown (empire) vs an empty laurel (glory); stopwatch kept / dagger struck out; a dawn home desk with a
// day ribbon (hardest task first, phone away) and three small rewards; split-screen A vs B; end card on the sunrise pitch.
const CC = { red: '#C0392B', redRGB: '210,70,50', gold: '#F6D27A', goldRGB: '246,200,110', cold: '#7F9CC8' };

// ---------- the pitch ----------
const HZP = 880;
function py_(p) { return HZP + Math.pow(p, 1.55) * (H + 220 - HZP); }
function pitchSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.08, 20), dawn = o.dawn ?? 0.5, cold = o.cold ?? 0, lights = o.lights ?? 0.6;
  layers([
    { z: 0.03, draw: () => {
      const sk = ctx.createLinearGradient(0, 0, 0, HZP + 40);
      sk.addColorStop(0, lerpC(lerpC('#0E0A1C', '#1C2244', dawn), '#0A0E18', cold)); sk.addColorStop(0.55, lerpC(lerpC('#2A1830', '#6A4A6A', dawn), '#1A2232', cold));
      sk.addColorStop(0.85, lerpC(lerpC('#6A2A2A', '#E08A58', dawn), '#2A3446', cold)); sk.addColorStop(1, lerpC(lerpC('#8A3A2A', '#F6C080', dawn), '#3A4456', cold));
      fullFill(sk);
      alpha((1 - dawn) * 0.8, () => { for (let i = 0; i < 70; i++) P(circ(rnd(i * 2.3) * W, rnd(i * 5.1) * 600, 1 + rnd(i) * 2), `rgba(255,243,214,${0.3 + 0.4 * Math.abs(Math.sin(t * 0.7 + i))})`, null); });
      if (!cold) { glow(W / 2 + 140, HZP - 30, 620, '#FFB060', 0.55 * dawn); alpha(dawn, () => { glow(W / 2 + 140, HZP - 20, 120, '#FFF0C0', 0.9); P(circ(W / 2 + 140, HZP - 10, 70 + 20 * dawn), '#FFE2A0', null); }); }
      else alpha(0.5, () => { for (let i = 0; i < 5; i++) P(ell(rnd(i) * W, 200 + i * 120, 500, 60), 'rgba(40,50,70,0.5)', null); });
    } },
    { z: 0.12, draw: () => { // stadium bowl + floodlight towers
      const sc = lerpC('#0A070C', '#0A0C12', cold);
      ctx.fillStyle = sc; ctx.beginPath(); ctx.moveTo(-200, HZP + 10); ctx.lineTo(-200, HZP - 230); ctx.bezierCurveTo(200, HZP - 150, 880, HZP - 150, W + 200, HZP - 230); ctx.lineTo(W + 200, HZP + 10); ctx.closePath(); ctx.fill();
      alpha(0.35, () => { for (let r = 0; r < 4; r++) line(-200, HZP - 190 + r * 45 + r * r * 3, W + 200, HZP - 190 + r * 45 + r * r * 3, 'rgba(255,200,140,0.12)', 2); });
      [[90, 250], [990, 250]].forEach(([x, top], i) => {
        line(x, top, x + (i ? -30 : 30), HZP - 120, sc, 14);
        P(rr(x - 70, top - 70, 140, 80, 6), sc, null);
        for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) { const on = lights * (0.85 + 0.15 * Math.sin(t * 3 + a + b)); P(circ(x - 48 + b * 32, top - 50 + a * 22, 9), `rgba(255,250,230,${0.25 + 0.7 * on})`, null); }
        glow(x, top - 30, 240, lerpC('#FFF2D0', '#CFE0FF', cold), 0.5 * lights);
        beam(x, top - 10, 120, x + (i ? -260 : 260), H, 900, cold ? '190,210,255' : '255,240,210', 0.08 * lights);
      });
      if (!cold) { glow(W / 2 + 140, HZP - 210, 560, '#FFB060', 0.32 * dawn); alpha(0.6 * dawn, () => line(-200, HZP - 228, W + 200, HZP - 228, 'rgba(255,200,140,0.5)', 3)); }
    } },
    { z: 0.3, draw: () => { // pitch stripes in perspective
      const N = 16;
      for (let i = 0; i < N; i++) { const y0 = py_(i / N), y1 = py_((i + 1) / N) + 1;
        const c0 = i % 2 ? lerpC('#14301C', '#16262A', cold) : lerpC('#0F2416', '#101C22', cold);
        ctx.fillStyle = lerpC(c0, '#05080A', 0.45 * (1 - i / N)); ctx.fillRect(-300, y0, W + 600, y1 - y0); }
      ctx.save(); ctx.strokeStyle = 'rgba(235,240,230,0.32)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(W / 2 - 330, HZP + 4); ctx.lineTo(-700, H + 220); ctx.moveTo(W / 2 + 330, HZP + 4); ctx.lineTo(W + 700, H + 220); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-300, py_(0.42)); ctx.lineTo(W + 300, py_(0.42)); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(W / 2, py_(0.42), 340, 70, 0, 0, 6.283); ctx.stroke(); ctx.restore();
      alpha(0.5, () => P(rr(-300, HZP - 30, W + 600, 90, 40), cold ? 'rgba(120,140,170,0.25)' : 'rgba(255,190,140,0.22)', null));
      if (!cold) glow(W / 2 + 140, HZP + 60, 500, '#FFB060', 0.2 * dawn);
    } },
    ...(o.mid || []),
    { z: 0.8, draw: () => { o.fg && o.fg(); } },
  ], cam);
  dust(t, 40, [0, 300, W, 1100], cold ? '190,205,235' : '255,220,170', 3);
  if (cold) { ctx.fillStyle = `rgba(20,30,50,${0.25 * cold})`; ctx.fillRect(0, 0, W, H); }
}
// coach: standing silhouette + cap + clipboard
function coach(x, y, s, o = {}) {
  person(x, y, s, { col: o.col || '#06060A', rim: o.rim, rimA: o.rimA ?? 0.85, f: o.f || 1 });
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1);
    const c = o.col || '#06060A';
    P(new Path2D('M-46 -458 Q-44 -498 0 -500 Q44 -498 46 -458 Z'), c, null); P(rr(-8, -466, 92, 16, 8), c, null);
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(4, -499); ctx.quadraticCurveTo(44, -498, 47, -458); ctx.lineTo(86, -458); ctx.stroke(); ctx.restore(); }
    if (o.board !== false) withT(88, -230, 1, -0.2, () => { P(rr(-30, -46, 60, 84, 6), '#1A1410', o.rim || '#333', 2); P(rr(-22, -36, 44, 62, 3), 'rgba(235,225,200,0.55)', null); });
  });
}
function player(x, y, s, o = {}) { person(x, y, s, { col: o.col || '#07070B', rim: o.rim, rimA: o.rimA ?? 0.7, f: o.f || 1, sit: o.sit, hair: o.hair }); }
function bench(x, y, w, s = 1, col = '#0B0A0C', roof = true) { withT(x, y, s, 0, () => {
  if (roof) { const r = new Path2D(); r.moveTo(-w / 2 - 60, -420); r.quadraticCurveTo(0, -520, w / 2 + 60, -420); r.lineTo(w / 2 + 60, -400); r.quadraticCurveTo(0, -496, -w / 2 - 60, -400); r.closePath(); P(r, 'rgba(150,170,200,0.18)', 'rgba(200,220,255,0.35)', 3);
    line(-w / 2 - 40, -414, -w / 2 - 40, 30, col, 12); line(w / 2 + 40, -414, w / 2 + 40, 30, col, 12); }
  P(rr(-w / 2, -40, w, 26, 6), col, null); P(rr(-w / 2, -150, w, 22, 6), col, null);
  for (let i = 0; i <= 4; i++) line(-w / 2 + 20 + i * (w - 40) / 4, -16, -w / 2 + 20 + i * (w - 40) / 4, 30, col, 8); }); }
function calChip(s, y, k, col) { if (k <= 0) return; withT(W / 2, y, back(k), 0, () => { ctx.font = '700 64px Oswald'; const w = ctx.measureText(s).width + 70;
  P(rr(-w / 2, -50, w, 100, 14), 'rgba(12,8,10,0.85)', col, 4); P(rr(-w / 2, -50, w, 22, [14, 14, 0, 0]), col, null); txt(s, 0, 10, 64, '#FFF3E0', 'Oswald', 700); }); }

DRAW.sc1 = (t, d) => { // hook: two coaches, same bad news; one team walks off, one gathers in
  const u = lt('h1');
  const kl = seg(u, wt('h1', 6) - 0.1, wt('h1', 8) + 0.5), kk = seg(u, wt('h1', 9) - 0.1, wt('h1', 11) + 0.4);
  pitchSet(t, d, { dawn: 0.45, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1100 }, mid: [
    { z: 0.5, draw: () => {
      [140, 250, 360, 470].forEach((x, i) => alpha(1 - 0.85 * kl, () => player(x - kl * (220 - i * 30), 1020 + kl * 30, 0.42, { rim: CC.red, rimA: 0.5, f: -1 })));
      [610, 720, 830, 940].forEach((x, i) => player(lerp(x, 600 + i * 70 + 60, kk), 1020, 0.42, { rim: CC.gold, rimA: 0.5 + 0.4 * kk }));
      glow(780, 900, 380, '#FFC870', 0.35 * kk); glow(300, 900, 300, CC.red, 0.25 * kl);
    } },
    { z: 0.7, draw: () => { coach(300, 1520, 1.1, { rim: CC.red }); coach(790, 1520, 1.1, { rim: CC.gold, f: -1 }); } },
  ] });
  const k1 = 1 - seg(u, wt('h1', 5) - 0.15, wt('h1', 5));
  bigText('TWO COACHES.', W / 2, 330, 104, '#FFFFFF', seg(u, 0, 0.15) * k1);
  bigText('SAME BAD NEWS.', W / 2, 460, 96, M.gold2, kin('h1', 2, 0.1, 0.2) * k1);
  bigText('ONE LOSES THE TEAM', W / 2, 330, 84, '#FF6A5A', kin('h1', 5, 0.08, 0.2));
  bigText('ONE KEEPS IT.', W / 2, 460, 104, M.gold2, kin('h1', 9, 0.08, 0.2));
  alpha(seg(u, 0.3, 0.6), () => { txt('A', 300, 1640, 70, '#FF8A7A', 'Oswald', 700); txt('B', 790, 1640, 70, M.gold2, 'Oswald', 700); });
};
DRAW.sc2 = (t, d) => { // Coach A: one cut per week, the bench empties seat by seat
  const u = lt('n2');
  const out = [0, 1, 2].map(i => seg(u, wt('n2', 6 + 3 * i) + 0.15, wt('n2', 6 + 3 * i) + 0.9));
  pitchSet(t, d, { dawn: 0.12, cold: 1, lights: 0.8, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1150 }, mid: [
    { z: 0.55, draw: () => {
      bench(560, 1180, 760, 1, '#0B0C10');
      [330, 560, 790].forEach((x, i) => { const k = out[i];
        if (k > 0) glow(x, 1060, 160, CC.red, 0.45 * Math.sin(Math.PI * Math.min(1, k * 1.4)));
        alpha(1 - k, () => player(x + 140 * easeOut(k), 1150 - 60 * easeOut(k), 0.82, { sit: k < 0.25, rim: CC.cold, rimA: 0.45 }));
      });
    } },
    { z: 0.85, draw: () => coach(150, 1700, 1.35, { rim: CC.red, rimA: 0.9 }) },
  ] });
  chipAt('COACH A', 250, seg(u, 0, 0.2), CC.red);
  bigText('CUT 3', W / 2, 420, 120, '#FF6A5A', kin('n2', 3, 0.1, 0.2) * (1 - seg(u, wt('n2', 6) - 0.2, wt('n2', 6))));
  ['WEEK 1', 'WEEK 2', 'WEEK 3'].forEach((s, i) => { const k0 = seg(u, wt('n2', 6 + 3 * i) - 0.1, wt('n2', 6 + 3 * i) + 0.15);
    const k1 = i < 2 ? 1 - seg(u, wt('n2', 9 + 3 * i) - 0.15, wt('n2', 9 + 3 * i) - 0.05) : 1; calChip(s, 430, k0 * k1, CC.red); });
};
// ---------- cold locker room ----------
function lockerSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.09, 14);
  layers([
    { z: 0.05, draw: () => { fullFill(grad(0, H, '#0C1018', '#04050A'));
      for (let i = 0; i < 9; i++) { const x = -60 + i * 140; P(rr(x, 560, 128, 640, 6), i % 2 ? '#141A26' : '#111622', '#05070C', 4);
        for (let v = 0; v < 4; v++) line(x + 30, 600 + v * 16, x + 98, 600 + v * 16, '#05070C', 4); P(circ(x + 108, 880, 6), '#3A4456', null); }
      line(-100, 1200, W + 100, 1200, '#05070C', 10);
      P(rr(-100, 1200, W + 200, 800, 0), grad(1200, H, '#0E121A', '#05060A'), null);
      glow(W / 2, 260, 520, '#CFE0FF', 0.25 * (0.9 + 0.1 * Math.sin(t * 17) * Math.sin(t * 5)));
      line(W / 2, 0, W / 2, 230, '#0A0C10', 4); P(ell(W / 2, 240, 30, 18), '#EAF2FF', null);
      beam(W / 2, 250, 60, W / 2, 1500, 1100, '200,220,255', 0.1);
    } },
    ...(o.mid || []),
  ], cam);
  dust(t, 30, [150, 400, 800, 900], '190,205,235', 9);
}
function wallClock(x, y, r, t, pulse = 0) { glow(x, y, r * 1.8, CC.red, 0.3 * pulse);
  P(circ(x, y, r + 14), '#0A0C10', null); P(circ(x, y, r), '#E6E8EC', '#30343C', 6);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, x + Math.cos(a) * r * 0.94, y + Math.sin(a) * r * 0.94, '#1A1C22', i % 3 ? 4 : 8); }
  const sec = Math.floor(t * 1.3) / 1.3; const as = -Math.PI / 2 + sec * Math.PI * 2 / 8;
  line(x, y, x + Math.cos(-Math.PI / 2 + 0.6) * r * 0.5, y + Math.sin(-Math.PI / 2 + 0.6) * r * 0.5, '#111', 10);
  line(x, y, x + Math.cos(-Math.PI / 2 + 2.4) * r * 0.72, y + Math.sin(-Math.PI / 2 + 2.4) * r * 0.72, '#111', 7);
  line(x, y, x + Math.cos(as) * r * 0.86, y + Math.sin(as) * r * 0.86, CC.red, 4); P(circ(x, y, 10), CC.red, null); }
DRAW.sc3 = (t, d) => { // waiting room: who's next?
  const u = lt('n3'); const kw = kin('n3', 5, 0.1, 0.25);
  lockerSet(t, d, { cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 }, mid: [
    { z: 0.45, draw: () => wallClock(W / 2, 470, 120, t, kw) },
    { z: 0.6, draw: () => { P(rr(80, 1110, 920, 26, 6), '#06070A', null); for (let i = 0; i < 4; i++) line(140 + i * 270, 1136, 140 + i * 270, 1200, '#06070A', 9);
      [200, 420, 640, 860].forEach((x, i) => withT(x, 1130, 1, 0.03 * Math.sin(t * 2.2 + i * 1.7), () => player(0, 0, 0.82, { sit: true, f: i % 2 ? -1 : 1, rim: CC.cold, rimA: 0.35 + 0.3 * kw }))); } },
  ] });
  ctx.fillStyle = `rgba(120,10,10,${0.18 * kw})`; ctx.fillRect(0, 0, W, H);
  bigText('WAITING ROOM', W / 2, 250, 84, '#D8E2F0', kin('n3', 3, 0.1, 0.2) * (1 - kw));
  bigText("WHO'S NEXT?", W / 2, 760, 124, '#FF6A5A', kw);
};
DRAW.sc4 = (t, d) => { // Coach B: every hard call on day one, face to face
  const u = lt('n4'); const kf = kin('n4', 9, 0.1, 0.3);
  pitchSet(t, d, { dawn: 0.62, lights: 0.4, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1150 }, mid: [
    { z: 0.5, draw: () => { const pr = seg(u, wt('n4', 3) - 0.1, wt('n4', 5) + 0.3);
      if (pr > 0) { ctx.save(); ctx.strokeStyle = `rgba(246,210,122,${0.8 * Math.sin(Math.PI * pr)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(W / 2, 1110, 200 + 380 * pr, 60 + 90 * pr, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }
      [[200, 1080], [330, 1060], [460, 1050], [600, 1050], [730, 1060], [860, 1080]].forEach(([x, y], i) => player(x, y + 40 * kf, 0.6 + 0.08 * kf, { rim: CC.gold, rimA: 0.45 + 0.3 * kf, f: x < W / 2 ? 1 : -1 })); } },
    { z: 0.85, draw: () => coach(W / 2, 1880 - 40 * kf, 1.55, { rim: CC.gold, rimA: 0.9, board: false }) },
  ] });
  chipAt('COACH B', 250, seg(u, 0, 0.2), M.gold);
  calChip('DAY ONE', 430, kin('n4', 7, 0.1, 0.25), M.gold);
  bigText('FACE TO FACE', W / 2, 590, 92, '#FFFFFF', kf);
};
DRAW.sc5 = (t, d) => { // rebuild: small win, praise, every week — gold steps
  const u = lt('n5'); const ks = [kin('n5', 4, 0.1, 0.4), kin('n5', 7, 0.1, 0.4), kin('n5', 8, 0.1, 0.4)];
  pitchSet(t, d, { dawn: 0.9, lights: 0.15, cam: { zoom: lerp(1.03, 1.1, ease(t / d)), px: lerp(-15, 15, ease(t / d)), py: 0, cy: 1100 }, mid: [
    { z: 0.55, draw: () => {
      const st = [[250, 1150, 'SMALL WIN'], [540, 1040, 'PRAISE'], [830, 930, 'EVERY WEEK']];
      st.forEach(([x, y, s], i) => { const k = ks[i]; if (k <= 0) return; const hh = (H - y) * easeOut(k);
        glow(x, y, 260, '#FFC870', 0.35 * k); const g = ctx.createLinearGradient(0, y, 0, y + 300); g.addColorStop(0, '#F6D27A'); g.addColorStop(1, '#6A4A14');
        P(rr(x - 135, H - hh, 270, hh + 20, 8), g, '#3A2608', 4); line(x - 135, H - hh + 2, x + 135, H - hh + 2, '#FFF0C0', 4);
        alpha(clamp(k * 2 - 0.6), () => txt(s, x, H - hh + 60, 46, '#2A1A06', 'Oswald', 700)); });
      const lvl = ks.filter(k => k > 0.6).length; const tx = [250, 540, 830][Math.max(0, lvl - 1)], ty = [1150, 1040, 930][Math.max(0, lvl - 1)];
      if (lvl > 0) player(tx, ty, 0.62, { rim: CC.gold, rimA: 0.9 });
      for (let i = 0; i < 26 * (ks[2] > 0 ? 1 : ks[1] > 0 ? 0.6 : 0.3); i++) { const r = rnd(i * 4.1), yy = 1200 - ((t * 120 + r * 900) % 900); P(circ(120 + r * 840, yy, 3 + 3 * rnd(i)), `rgba(255,220,140,${0.6 * (yy / 1200)})`, null); }
    } },
  ] });
  bigText('THEN HE REBUILDS', W / 2, 360, 88, M.gold2, seg(u, 0, 0.25));
};
DRAW.sc6 = (t, d) => { // Machiavelli's study, 1513 → the rule on parchment
  const u = lt('q1');
  study(t, d, { dawn: 0.3, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1150 }, extra: [{ z: 0.7, draw: () => thinker(820, 1220, 0.9, t) }] });
  chipAt('The Prince · 1513', 300, seg(u, 0.2, 0.5) * (1 - seg(u, wordT('q1', 7) - 0.5, wordT('q1', 7) - 0.2)));
  quoteCard2('q1', 7, 'injuries ought to be done all at one time… benefits ought to be given little by little, so that the flavour of them may last longer.', ['— The Prince, Ch. 8 (tr. Marriott)'], ['all', 'one', 'little', 'flavour', 'longer'], { size: 62, cy: 800 });
};
// ---------- the knife held day after day ----------
function daggerHand(x, y, s, t, k = 1) { if (k <= 0) return; withT(x, y + (1 - k) * 200, s, -0.08 + 0.01 * Math.sin(t * 9), () => alpha(k, () => {
  const bl = new Path2D(); bl.moveTo(-20, -40); bl.lineTo(0, -470); bl.lineTo(20, -40); bl.closePath();
  const g = ctx.createLinearGradient(-20, 0, 20, 0); g.addColorStop(0, '#5A6070'); g.addColorStop(0.5, '#D8DCE4'); g.addColorStop(1, '#3A4050'); P(bl, g, '#0A0A10', 3);
  const sw = ((t * 0.6) % 1.4); alpha(0.7, () => { ctx.save(); ctx.clip(bl); beam(0, -470 + sw * 500, 60, 0, -420 + sw * 500, 60, '255,255,255', 0.8); ctx.restore(); });
  P(rr(-110, -56, 220, 30, 12), '#2A1A10', '#E2B04A', 3); P(circ(-110, -41, 16), '#E2B04A', null); P(circ(110, -41, 16), '#E2B04A', null);
  P(rr(-26, -30, 52, 170, 10), '#3A1A10', null);
  const f = new Path2D(); f.moveTo(-80, -20); f.bezierCurveTo(-110, 20, -100, 120, -70, 150); f.lineTo(90, 150); f.bezierCurveTo(110, 110, 110, 20, 80, -20); f.closePath(); P(f, '#07060A', null);
  for (let i = 0; i < 3; i++) line(-60 + i * 50, -10, -60 + i * 50, 40, 'rgba(255,90,60,0.35)', 3);
  P(rr(-90, 150, 180, 600, 30), '#07060A', null);
  ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = CC.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(82, -16); ctx.bezierCurveTo(110, 20, 110, 110, 92, 150); ctx.lineTo(92, 750); ctx.stroke(); ctx.restore(); })); }
DRAW.sc7 = (t, d) => {
  const u = lt('n6'); const kd = seg(u, wt('n6', 2) - 0.1, wt('n6', 5) + 0.6); const kh = kin('n6', 7, 0.2, 0.5);
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.05, draw: () => { fullFill(grad(0, H, '#14080A', '#050304')); glow(W / 2, 700, 700, '#5A1010', 0.5);
      const cols = 5, rows = 6, cw = 140, ch = 108, x0 = W / 2 - cols * cw / 2, y0 = 400;
      P(rr(x0 - 30, y0 - 90, cols * cw + 60, rows * ch + 130, 12), '#E8DCC4', '#2A1A12', 6); P(rr(x0 - 30, y0 - 90, cols * cw + 60, 70, [12, 12, 0, 0]), '#7A1A14', null);
      txt('EVERY DAY', W / 2, y0 - 55, 40, '#FFF0DA', 'Oswald', 700);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const n = r * cols + c; const on = kd * 30 > n;
        P(rr(x0 + c * cw + 6, y0 + r * ch + 6, cw - 12, ch - 12, 6), on ? 'rgba(170,30,24,0.85)' : 'rgba(60,40,30,0.12)', 'rgba(60,40,30,0.4)', 2);
        txt(String(n + 1), x0 + c * cw + 26, y0 + r * ch + 28, 26, on ? '#FFE0D0' : '#5A4030', 'Oswald', 700, 'left'); }
    } },
    { z: 0.6, draw: () => daggerHand(560, 1560, 1.05, t, kh) },
  ], cam);
  dust(t, 30, [100, 300, 880, 1000], '255,150,120', 4);
  chipAt('in essence · The Prince, Ch. 8', 200, seg(u, 0, 0.2), M.gold);
};
DRAW.sc8 = (t, d) => { // the twist: the chapter title under red light
  const u = lt('n7'); const kr = seg(u, 0, 0.4); const kw = kin('n7', 9, 0.1, 0.4);
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 900 };
  layers([
    { z: 0.05, draw: () => { fullFill(grad(0, H, '#0C0608', '#030203')); glow(W / 2, 520, 600, '#8A1010', 0.45 * kr);
      withT(W / 2, 640, 1, 0, () => { // throne silhouette
        P(new Path2D('M-170 520 L-170 -40 Q-170 -220 0 -300 Q170 -220 170 -40 L170 520 Z'), '#0A0507', null);
        ctx.save(); ctx.globalAlpha = 0.6 * kr; ctx.strokeStyle = CC.red; ctx.lineWidth = 5; ctx.stroke(new Path2D('M-170 520 L-170 -40 Q-170 -220 0 -300 Q170 -220 170 -40 L170 520')); ctx.restore(); });
      crown(W / 2, 330, 0.8, t, seg(u, wt('n7', 10), wt('n7', 12) + 0.3));
    } },
    { z: 0.5, draw: () => { withT(W / 2, 1000, 1, -0.03, () => { // the book page
      const pw = 760, ph = 420; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; P(rr(-pw / 2, -ph / 2, pw, ph, 8), grad(-ph / 2, ph / 2, '#EADBB8', '#C9B080'), null); ctx.restore();
      line(0, -ph / 2 + 10, 0, ph / 2 - 10, 'rgba(90,60,30,0.25)', 3);
      txt('CHAPTER VIII', 0, -150, 50, '#5A1A12', 'CrimsonText', 700);
      ['Concerning Those Who Have', 'Obtained a Principality', 'by Wickedness'].forEach((s, i) => txt(s, 0, -70 + i * 62, i == 2 ? 58 : 46, i == 2 ? (kw > 0 ? '#8E1B1B' : '#2A1A0E') : '#2A1A0E', 'CrimsonText', i == 2 ? 700 : 600));
      if (kw > 0) { ctx.font = '700 58px CrimsonText'; const w = ctx.measureText('by Wickedness').width; ctx.fillStyle = 'rgba(160,30,20,0.8)'; ctx.fillRect(-w / 2, 82 + 34, w * kw, 6); }
    }); } },
  ], cam);
  ctx.fillStyle = `rgba(90,8,8,${0.2 * kr})`; ctx.fillRect(0, 0, W, H);
  bigText('THE UNCOMFORTABLE PART', W / 2, 200, 66, '#FFB0A0', seg(u, 0, 0.2) * (1 - seg(u, wt('n7', 3) - 0.1, wt('n7', 3) + 0.1)));
  chipAt('The Prince, Ch. 8', 200, seg(u, wt('n7', 3), wt('n7', 3) + 0.3), M.gold);
};
function laurel(x, y, s, k, strike = 0) { withT(x, y, s, 0, () => {
  glow(0, 0, 200, M.gold, 0.1 + 0.15 * k); ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = `rgba(246,210,122,${0.55 + 0.4 * k})`; ctx.lineWidth = 5;
  [[Math.PI * 0.62, Math.PI * 1.38, -1], [Math.PI * 0.38, -Math.PI * 0.38, 1]].forEach(([a0, a1, sd]) => {
    ctx.beginPath(); ctx.arc(0, 0, 115, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
    for (let i = 0; i < 7; i++) { const a = lerp(a0, a1, i / 6); const lx = Math.cos(a) * 115, ly = Math.sin(a) * 115;
      ctx.beginPath(); ctx.ellipse(lx + Math.cos(a) * 18, ly + Math.sin(a) * 18, 28, 11, a + sd * 0.7, 0, 6.283); ctx.stroke(); } });
  ctx.restore();
  if (strike > 0) { line(-150 * strike, 150 * strike, 150 * strike, -150 * strike, CC.red, 12); glow(0, 0, 160, CC.red, 0.35 * strike); } }); }
DRAW.sc9 = (t, d) => { // empire (crown) yes — glory (laurel) no
  const u = lt('q2'); const ke = kin('q2', 7, 0.1, 0.3), kg = kin('q2', 10, 0.1, 0.4);
  fullFill(grad(0, H, '#0E0809', '#040304')); glow(W / 2, 450, 700, '#4A2010', 0.5); dust(t, 40, [0, 200, W, 1200], '255,200,140', 7);
  withT(W / 2, 0, 1 + 0.03 * ease(t / d), 0, () => { ctx.translate(-W / 2, 0);
    P(ell(320, 560, 170, 40), '#3A0A10', null); crown(320, 470, 0.95 + 0.08 * ke, t, 0); glow(320, 430, 260, M.gold, 0.4 * ke);
    laurel(770, 450, 1, kg, seg(u, wt('q2', 9), wt('q2', 10) + 0.3));
    bigText('EMPIRE', 320, 690, 66, M.gold2, ke, 'Oswald', 700); bigText('GLORY', 770, 690, 66, '#FF8A7A', kg, 'Oswald', 700); });
  P(rr(-100, 1560, W + 200, 400, 0), grad(1560, H, '#1A0E0A', '#050304'), null); line(-100, 1562, W + 200, 1562, 'rgba(255,190,120,0.3)', 3); candleM(170, 1640, t, 1.2); candleM(910, 1640, t + 2, 1.0);
  bigText('EVEN HE JUDGED', W / 2, 220, 70, '#FFFFFF', seg(u, 0, 0.2));
  quoteCard2('q2', 3, 'such methods may gain empire, but not glory.', ['— The Prince, Ch. 8 (tr. Marriott)'], ['empire', 'glory'], { size: 66, cy: 1010 });
};
function stopwatch(x, y, r, t, k = 1) { if (k <= 0) return; withT(x, y, back(k), 0, () => { glow(0, 0, r * 1.9, M.gold, 0.35);
  P(rr(-26, -r - 60, 52, 44, 8), '#B67A1E', '#3A2208', 4); P(rr(-10, -r - 20, 20, 26, 4), '#B67A1E', null);
  P(circ(0, 0, r + 16), '#D79B2E', '#3A2208', 5); P(circ(0, 0, r), '#F4ECDC', '#3A2208', 4);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.93, Math.sin(a) * r * 0.93, '#2A1A0E', i % 3 ? 3 : 7); }
  const a = -Math.PI / 2 + t * 1.6; line(0, 0, Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, CC.red, 6); P(circ(0, 0, 10), '#2A1A0E', null); }); }
function smallDagger(x, y, s, k, strike) { if (k <= 0) return; withT(x, y, s, 0.6, () => alpha(k * (1 - 0.55 * strike), () => {
  P(new Path2D('M-12 0 L0 -200 L12 0 Z'), '#B8BCC6', '#0A0A10', 3); P(rr(-60, -4, 120, 20, 8), '#2A1A10', '#E2B04A', 3); P(rr(-14, 16, 28, 90, 8), '#3A1A10', null); }));
  if (strike > 0) withT(x, y - 60 * s, s, 0, () => { line(-110 * strike, -110 * strike, 110 * strike, 110 * strike, CC.red, 14); line(110 * strike, -110 * strike, -110 * strike, 110 * strike, CC.red, 14); }); }
DRAW.sc10 = (t, d) => { // take the timing, never the cruelty; hard news once, good things often
  const u = lt('n8');
  pitchSet(t + 5, d, { dawn: 0.95, lights: 0, cam: { zoom: 1.16, px: 0, py: 0, cy: 1100 } });
  ctx.fillStyle = 'rgba(6,4,8,0.62)'; ctx.fillRect(0, 0, W, H);
  stopwatch(370, 560, 150, t, kin('n8', 1, 0.15, 0.4));
  smallDagger(790, 640, 1.1, kin('n8', 4, 0.15, 0.3), seg(u, wt('n8', 5), wt('n8', 6) + 0.25));
  bigText('TIMING', 370, 800, 70, M.gold2, kin('n8', 3, 0.1, 0.2), 'Oswald', 700);
  bigText('CRUELTY', 790, 800, 70, '#FF8A7A', kin('n8', 6, 0.1, 0.2), 'Oswald', 700);
  const kh = kin('n8', 7, 0.1, 0.35), kgd = seg(u, wt('n8', 10) - 0.1, wt('n8', 12) + 0.5);
  if (kh > 0) withT(300, 1060, back(kh), 0, () => { P(rr(-120, -80, 240, 150, 12), '#6A1410', '#1A0606', 5); txt('×1', 0, 0, 72, '#FFE0D0', 'Oswald', 700); });
  bigText('HARD NEWS', 300, 940, 52, '#FFB0A0', kh, 'Oswald', 700);
  for (let i = 0; i < 14; i++) { const k = seg(kgd, i / 18, i / 18 + 0.3); if (k <= 0) continue; const x = 650 + (i % 5) * 60 + (Math.floor(i / 5) % 2) * 30, y = 1110 - Math.floor(i / 5) * 56;
    withT(x, lerp(y - 140, y, easeOut(k)), 1, 0, () => alpha(k, () => { glow(0, 0, 40, M.gold, 0.4); P(circ(0, 0, 24), '#F6D27A', '#6A4A14', 3); txt('★', 0, 2, 26, '#8A5A10', 'Montserrat', 900); })); }
  bigText('GOOD THINGS', 760, 940, 52, M.gold2, kin('n8', 10, 0.1, 0.25), 'Oswald', 700);
};
// ---------- dawn home desk with a day ribbon ----------
function roomSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.07, 16), dawn = o.dawn ?? 0.7;
  layers([
    { z: 0.04, draw: () => { fullFill('#08070C');
      const wx = 520, wy = 520, ww = 520, wh = 680; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      const sk = ctx.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, lerpC('#1C2244', '#4A6A9A', dawn)); sk.addColorStop(0.6, lerpC('#6A4A6A', '#F2A868', dawn)); sk.addColorStop(1, lerpC('#E08A58', '#FFE0A0', dawn)); ctx.fillStyle = sk; ctx.fillRect(wx, wy, ww, wh);
      glow(wx + 330, wy + wh - 80, 260, '#FFF0C0', 0.8 * dawn); P(circ(wx + 330, wy + wh - 60, 60), '#FFE6B0', null);
      ctx.fillStyle = '#120E18'; for (let i = 0; i < 9; i++) { const h = 80 + rnd(i + 11) * 260; ctx.fillRect(wx - 20 + i * 64, wy + wh - h, 56, h); }
      ctx.restore(); P(rr(wx - 14, wy - 14, ww + 28, wh + 28, 6), null, '#1A1420', 28); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#1A1420', 14);
      beam(wx + ww / 2, wy + wh, ww, 380, 1600, 1100, '255,200,140', 0.12 * dawn); glow(780, 1100, 600, '#FFB060', 0.2 * dawn);
      P(rr(60, 760, 300, 440, 10), '#0E0C12', null); for (let r = 0; r < 3; r++) for (let b = 0; b < 6; b++) P(rr(80 + b * 44, 800 + r * 140, 36, 100, 4), ['#2A1A20', '#1A2230', '#2A2414'][(r + b) % 3], null);
    } },
    { z: 0.45, draw: () => { o.mid && o.mid(); } },
    { z: 0.6, draw: () => { P(rr(-200, 1220, W + 400, 60, 6), '#1E140E', null); line(-200, 1222, W + 200, 1222, 'rgba(255,200,140,0.5)', 3); P(rr(-200, 1280, W + 400, 700, 0), grad(1280, H, '#0E0A08', '#040303'), null);
      o.desk && o.desk(); } },
  ], cam);
  dust(t, 40, [450, 500, 600, 800], '255,225,180', 6);
}
function dayRibbon(t, k, fill, marks = []) { if (k <= 0) return; alpha(k, () => { const x0 = 150, x1 = 930, y = 300;
  P(rr(x0 - 20, y - 70, x1 - x0 + 40, 140, 20), 'rgba(10,8,12,0.72)', 'rgba(246,210,122,0.5)', 2);
  P(rr(x0, y - 18, x1 - x0, 36, 18), 'rgba(255,255,255,0.12)', null);
  if (fill > 0) { const fw = (x1 - x0) * 0.34 * fill; P(rr(x0, y - 18, fw, 36, 18), '#E2B04A', null); }
  ['6 AM', '12', '6 PM'].forEach((s, i) => txt(s, x0 + i * (x1 - x0) / 2, y + 45, 28, '#CDB68A', 'Oswald', 600));
  marks.forEach(([p, kk, ic]) => { if (kk <= 0) return; withT(x0 + p * (x1 - x0), y, back(kk), 0, () => { P(circ(0, 0, 30), '#F6D27A', '#6A4A14', 3); ic(0, 0, 0.32); }); }); }); }
function phoneObj(x, y, s, on = 1, rot = 0) { withT(x, y, s, rot, () => { P(rr(-50, -95, 100, 190, 16), '#0A0A0E', '#2A2A34', 4); P(rr(-42, -82, 84, 160, 8), `rgba(120,170,255,${0.15 + 0.6 * on})`, null); glow(0, 0, 140, '#7AA8FF', 0.35 * on); }); }
function icWalk(x, y, s) { withT(x, y, s, 0, () => { [[-40, 30, -0.3], [40, -40, 0.3]].forEach(([dx, dy, r]) => withT(dx, dy, 1, r, () => { P(ell(0, 0, 36, 60), '#2A1A06', null); P(circ(0, -78, 20), '#2A1A06', null); })); }); }
function icCup(x, y, s, t = 0) { withT(x, y, s, 0, () => { P(rr(-60, -50, 120, 120, [8, 8, 40, 40]), '#2A1A06', null); P(new Path2D('M60 -30 Q110 -25 105 15 Q100 50 60 45'), null, '#2A1A06', 16);
  for (let i = -1; i <= 1; i++) { ctx.save(); ctx.strokeStyle = '#2A1A06'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(i * 32, -70); ctx.bezierCurveTo(i * 32 + 18, -95, i * 32 - 18, -115, i * 32 + 4 * Math.sin(t * 3 + i), -140); ctx.stroke(); ctx.restore(); } }); }
function icCall(x, y, s) { withT(x, y, s, -0.6, () => { P(new Path2D('M-90 -30 Q-90 -70 -50 -70 L-30 -70 L-20 -20 L-50 -10 Q-40 20 -10 40 L10 10 L60 20 L60 40 Q60 80 20 80 Q-90 70 -90 -30 Z'), '#2A1A06', null); }); }
DRAW.sc11 = (t, d) => { // today: hardest task first, one block, phone away
  const u = lt('n9'); const kf = seg(u, wt('n9', 5), wt('n9', 9) + 0.4); const kp = seg(u, wt('n9', 10) - 0.1, wt('n9', 11) + 0.3);
  roomSet(t, d, { dawn: 0.55, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1150 },
    mid: () => { player(380, 1240, 0.98, { sit: true, rim: '#FFC27A', rimA: 0.8, f: 1 }); },
    desk: () => { withT(560, 1215, 1, 0, () => { P(rr(-170, -150, 340, 160, 10), '#14161C', null); P(rr(-158, -140, 316, 140, 6), `rgba(255,220,150,${0.25 + 0.35 * kf})`, null); glow(0, -70, 260, '#FFD08A', 0.25 + 0.3 * kf);
        if (kf > 0) alpha(clamp(kf * 3), () => { txt('HARDEST TASK', 0, -100, 34, '#2A1A06', 'Oswald', 700); P(rr(-120, -60, 240 * kf, 18, 9), '#8A5A10', null); }); P(rr(-200, 0, 400, 16, 4), '#1A1C22', null); });
      phoneObj(lerp(850, 1260, easeIn(kp)), 1180, 0.8, 1 - kp, lerp(-0.2, 0.8, kp)); } });
  dayRibbon(t, seg(u, 0.1, 0.5), kf);
  bigText('TODAY', W / 2, 470, 96, M.gold2, kin('n9', 4, 0.1, 0.25));
  bigText('PHONE AWAY', 760, 1000, 64, '#FFFFFF', kin('n9', 10, 0.1, 0.25), 'Oswald', 700);
};
DRAW.sc12 = (t, d) => { // then spread the rewards: a walk, a coffee, a call
  const u = lt('n10'); const kw = kin('n10', 6, 0.1, 0.35), kc = kin('n10', 8, 0.1, 0.35), kl = kin('n10', 10, 0.1, 0.35);
  roomSet(t + 4, d, { dawn: 0.95, cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, py: 0, cy: 1150 },
    mid: () => { player(380, 1240, 0.98, { sit: true, rim: '#FFC27A', rimA: 0.8 }); }, desk: () => { withT(560, 1215, 1, 0, () => { P(rr(-170, -150, 340, 160, 10), '#14161C', null); P(rr(-158, -140, 316, 140, 6), 'rgba(255,220,150,0.5)', null); P(rr(-200, 0, 400, 16, 4), '#1A1C22', null); }); } });
  ctx.fillStyle = 'rgba(6,4,8,0.35)'; ctx.fillRect(0, 0, W, H);
  dayRibbon(t, 1, 1, [[0.5, kw, icWalk], [0.7, kc, (x, y, s) => icCup(x, y, s, t)], [0.9, kl, icCall]]);
  [[230, kw, 'WALK', icWalk], [540, kc, 'COFFEE', (x, y, s) => icCup(x, y, s, t)], [850, kl, 'CALL', icCall]].forEach(([x, k, s, ic]) => { if (k <= 0) return;
    withT(x, 740, back(k), 0, () => { glow(0, 0, 200, M.gold, 0.4); P(circ(0, 0, 120), '#F6D27A', '#6A4A14', 5); ic(0, 10, 0.8); }); bigText(s, x, 920, 54, M.gold2, k, 'Oswald', 700); });
  bigText('SPREAD THE REWARDS', W / 2, 500, 70, '#FFFFFF', kin('n10', 1, 0.1, 0.2) * (1 - seg(u, wt('n10', 5) - 0.2, wt('n10', 5))));
};
DRAW.sc13 = (t, d) => { // comment question: Coach A or Coach B?
  const u = lt('n11');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
  pitchSet(t, d, { dawn: 0.1, cold: 1, lights: 0.8, cam: { zoom: 1.05, px: 0, py: 0, cy: 1150, fx: -270 }, mid: [{ z: 0.6, draw: () => { bench(560, 1240, 600, 0.9, '#0B0C10'); coach(560, 1560, 1.1, { rim: CC.red }); } }] });
  ctx.fillStyle = 'rgba(90,10,10,0.18)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
  pitchSet(t, d, { dawn: 0.95, lights: 0.2, cam: { zoom: 1.05, px: 0, py: 0, cy: 1150, fx: 270 }, mid: [{ z: 0.6, draw: () => { [400, 500, 620, 720].forEach((x, i) => player(x, 1250, 0.6, { rim: CC.gold, rimA: 0.8, f: i < 2 ? 1 : -1 })); coach(560, 1560, 1.1, { rim: CC.gold, f: -1 }); } }] });
  ctx.restore();
  line(W / 2, 0, W / 2, H, 'rgba(246,210,122,0.8)', 4); glow(W / 2, 800, 300, M.gold, 0.2);
  bigText('A', 270, 330, 150, '#FF6A5A', seg(u, 0, 0.2), 'Oswald', 700); bigText('B', 810, 330, 150, M.gold2, kin('n11', 4, 0.1, 0.2), 'Oswald', 700);
  bigText('WHICH ONE?', W / 2, 560, 104, '#FFFFFF', kin('n11', 5, 0.1, 0.25));
  const kc = back(seg(u, wt('n11', 11) - 0.05, wt('n11', 11) + 0.35)); if (kc > 0) withT(W / 2, 760, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc14 = (t, d) => { // end card on the sunrise pitch
  pitchSet(t + 8, d, { dawn: 1, lights: 0, cam: { zoom: 1.12, px: 0, py: 0, cy: 1100 } });
  ctx.fillStyle = 'rgba(3,3,8,0.62)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('one hard thing, done once', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc14') { watermark(T); captions(); }
}
function drawCover() {
  GT = LINES.h1.start + 1.0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  pitchSet(2.0, 4, { dawn: 0.55, cam: { zoom: 1.1, px: 0, py: 0, cy: 1100 }, mid: [
    { z: 0.5, draw: () => { [140, 250, 360].forEach((x, i) => alpha(0.5, () => player(x - 80, 1040, 0.42, { rim: CC.red, rimA: 0.5, f: -1 }))); [650, 760, 870].forEach(x => player(x, 1020, 0.42, { rim: CC.gold, rimA: 0.8 })); glow(780, 900, 380, '#FFC870', 0.35); } },
    { z: 0.7, draw: () => { coach(300, 1560, 1.15, { rim: CC.red }); coach(790, 1560, 1.15, { rim: CC.gold, f: -1 }); } }] }); ctx.filter = 'none';
  vign(0.5); glow(W / 2, 560, 700, '#000', 0.5);
  withT(W / 2, 300, 1, 0, () => { ctx.font = '700 54px Oswald'; const s = 'MACHIAVELLI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -44, w, 88, 44), 'rgba(110,14,14,0.92)', M.gold2, 4); txt(s, 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('BAD NEWS?', W / 2, 460, 150, '#FFFFFF', 1);
  bigText('ALL AT ONCE', W / 2, 620, 140, M.gold2, 1);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(980, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 918, 48, 124, 124); ctx.restore();
  bigText('The Prince · Ch. 8', W / 2, 760, 64, M.parch, 1, 'CrimsonText', 700);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
