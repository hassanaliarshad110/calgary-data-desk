// ===== "The Coffee Round" — scene set for The Prince, Ch. 16 (Concerning Liberality and Meanness)
// New for this episode: late-night coffee bar (pendant lamps, espresso machine with steam, chalk menu, cup shelves, bar counter),
// paper cups + tray, an endlessly unrolling receipt, a card terminal that flashes DECLINED, a candle that burns down as the
// quote is read, a spotlit stage where a giver throws coins to a crowd until his pile is gone, a roadside breakdown with
// blinking hazards, a stingy-vs-broke split verdict, a crown on a pedestal with a price tag torn off, a twelve-month ring.
const CB = { amber: '#FFB34A', amberRGB: '255,180,80', red: '#C0392B', redRGB: '200,50,40', cool: '#8FA6C8' };

// ---------- props ----------
function cup(x, y, s = 1, t = 0, o = {}) { withT(x, y, s, o.rot || 0, () => {
  const steam = o.steam ?? 1; if (steam > 0) alpha(0.35 * steam, () => { ctx.strokeStyle = 'rgba(255,240,220,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) { ctx.beginPath(); for (let i = 0; i <= 10; i++) { const yy = -96 - i * 9, xx = (k ? 10 : -10) + Math.sin(t * 2.4 + i * 0.7 + k * 2) * 8; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } });
  P(poly([-30, -80, 30, -80, 22, 0, -22, 0]), o.body || '#EDE4D2', null);
  P(poly([-28.5, -56, 28.5, -56, 25, -26, -25, -26]), o.sleeve || '#8E1B1B', null);
  P(rr(-34, -94, 68, 16, 6), o.lid || '#2A1E18', null);
  alpha(0.35, () => P(poly([-24, -78, -14, -78, -10, -2, -18, -2]), '#fff', null)); }); }
function tray(x, y, s, t, n = 6, o = {}) { withT(x, y, s, 0, () => {
  glow(0, -60, 220, CB.amber, 0.25 * (o.glow ?? 1));
  P(rr(-170, -6, 340, 22, 10), '#2A1A10', null); line(-168, -6, 168, -6, 'rgba(255,200,140,0.5)', 3);
  const POS = [[-55, -24, 0.82], [55, -24, 0.82], [0, -40, 0.76], [-110, -2, 0.95], [0, -2, 0.95], [110, -2, 0.95]].slice(6 - n);
  POS.forEach(([xx, yy, sc], i) => cup(xx, yy, sc, t + i, { steam: o.steam ?? 1 })); }); }
function coinPile(x, y, s, n, t = 0) { withT(x, y, s, 0, () => { if (n <= 0) return; glow(0, -n * 6, 120 + n * 6, '#FFC861', 0.35);
  for (let i = 0; i < n; i++) { const xx = (rnd(i * 3.3) - 0.5) * 70 * Math.min(1, i / 6), yy = -i * 11; P(ell(xx, yy + 6, 46, 14), '#6A4410', null); P(ell(xx, yy, 46, 14), grad(yy - 14, yy + 14, '#FFE59A', '#C88A22'), null); } }); }
function coin(x, y, s = 1, spin = 0) { withT(x, y, s, 0, () => { ctx.save(); ctx.scale(Math.max(0.15, Math.abs(Math.cos(spin))), 1); glow(0, 0, 50, '#FFD27A', 0.5); P(circ(0, 0, 24), grad(-24, 24, '#FFE59A', '#C88A22'), '#6A4410', 3); ctx.restore(); }); }
function pendant(x, y, t, a = 1, len = 300) { line(x, -40, x, y - 40, '#0A0708', 4); withT(x, y, 1, Math.sin(t * 0.7 + x) * 0.015, () => {
  P(poly([-70, 0, 70, 0, 34, -50, -34, -50]), '#140C0A', null); P(ell(0, 0, 70, 12), '#FFE2A8', null); glow(0, 10, 160 * flick(t * 0.3), '#FFC27A', 0.55 * a); }); }
function cone(x, y, w0, y1, w1, a = 0.12) { beam(x, y, w0, x, y1, w1, '255,200,130', a); }

// ---------- late-night coffee bar ----------
function coffeeBar(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.07, 22), dim = o.dim || 0, red = o.red || 0;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#160E0E', '#060406'));
      // window with rainy city lights (right)
      const wx = 640, wy = 300, ww = 420, wh = 560; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      fullFill(grad(wy, wy + wh, '#0C0C1C', '#24141A'));
      for (let i = 0; i < 26; i++) { const bx = wx + rnd(i) * ww, by = wy + 120 + rnd(i * 2.1) * (wh - 120); glow(bx, by, 26 + rnd(i * 5) * 30, i % 3 ? '#FFB060' : '#C0392B', 0.5); }
      ctx.fillStyle = '#08070C'; for (let i = 0; i < 6; i++) { const h = 150 + rnd(i + 9) * 260; ctx.fillRect(wx + i * 75, wy + wh - h, 66, h); }
      ctx.strokeStyle = 'rgba(200,210,240,0.18)'; ctx.lineWidth = 2; for (let i = 0; i < 30; i++) { const rx = wx + rnd(i * 7) * ww, ry = (wy + (rnd(i * 3) * wh + t * 160) % wh); ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 26); ctx.stroke(); }
      ctx.restore(); P(rr(wx - 14, wy - 14, ww + 28, wh + 28, 6), null, '#1E120C', 26); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#1E120C', 12);
      // chalk menu board (left)
      P(rr(60, 330, 420, 300, 10), '#121514', '#3A2414', 14);
      txt('COFFEE', 270, 392, 58, 'rgba(240,230,210,0.85)', 'Oswald', 700);
      alpha(0.55, () => { for (let i = 0; i < 4; i++) { P(rr(110, 450 + i * 40, 200 - (i % 2) * 50, 8, 4), 'rgba(240,230,210,0.7)', null); P(rr(370, 450 + i * 40, 60, 8, 4), 'rgba(240,210,140,0.8)', null); } });
      // cup shelves
      for (let r = 0; r < 2; r++) { P(rr(60, 720 + r * 120, 420, 12, 3), '#2A1A10', null); for (let i = 0; i < 6; i++) withT(100 + i * 64, 718 + r * 120, 0.55, 0, () => { P(rr(-30, -64, 60, 64, [4, 4, 14, 14]), r ? '#3A2A22' : '#D8CCB6', null); }); }
    } },
    { z: 0.16, draw: () => { // back counter + espresso machine + lamps
      P(rr(-200, 1000, W + 400, 70, 0), '#1E120A', null); line(-200, 1002, W + 200, 1002, 'rgba(255,190,120,0.3)', 3);
      withT(520, 1000, 1, 0, () => { P(rr(-170, -230, 340, 230, 18), grad(-230, 0, '#5A5A60', '#1A1A1E'), null); P(rr(-150, -210, 300, 60, 10), '#2A2A30', null);
        [-80, 0, 80].forEach((gx, i) => { P(circ(gx, -180, 20), '#0E0E12', '#B8B8C0', 3); line(gx, -180, gx + 12 * Math.cos(t + i), -180 - 12 * Math.sin(t + i), CB.red, 3); });
        P(rr(-110, -120, 60, 50, 6), '#111', null); P(rr(50, -120, 60, 50, 6), '#111', null);
        alpha(0.4, () => { ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const yy = -240 - i * 16, xx = -60 + k * 50 + Math.sin(t * 1.8 + i * 0.6 + k) * 14; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }); });
      [250, 540, 830].forEach((x, i) => pendant(x, 470 + i % 2 * 30, t + i, 1 - dim * 0.7));
      [250, 540, 830].forEach((x, i) => cone(x, 490, 120, 1700, 520, 0.09 * (1 - dim * 0.7)));
    } },
    ...(o.mid || []),
    { z: 0.72, draw: () => { // front bar counter
      const y0 = o.counterY ?? 1560; P(rr(-300, y0, W + 600, 600, 0), grad(y0, y0 + 400, '#4A2C16', '#0E0806'), null); line(-300, y0 + 2, W + 300, y0 + 2, 'rgba(255,200,140,0.5)', 4);
      [250, 540, 830].forEach(x => glow(x, y0 + 20, 220, '#FF9A40', 0.18 * (1 - dim * 0.7)));
      o.counter && o.counter();
    } },
    { z: 1.1, blur: 7, draw: () => { cup(60, 2050, 3.2, t, { steam: 0, body: '#1A120E', sleeve: '#3A0A0A', lid: '#0A0606' }); withT(1010, 2060, 2.6, 0, () => { P(rr(-60, -170, 120, 170, 14), '#0A0706', null); P(rr(-40, -200, 80, 34, 10), '#140C0A', null); }); } },
  ], cam);
  dust(t, 50, [0, 450, W, 1000], '255,220,170', o.seed || 4);
  if (dim) { ctx.fillStyle = `rgba(4,3,6,${0.45 * dim})`; ctx.fillRect(0, 0, W, H); }
  if (red) { ctx.fillStyle = `rgba(120,10,10,${0.3 * red})`; ctx.fillRect(0, 0, W, H); }
}
// giver = A (gold rim, tray); keeper = B (cool rim)
function giver(x, y, s, t, o = {}) { person(x, y, s, { f: o.f || 1, rim: o.rim || M.gold2, rimA: o.rimA ?? 0.9, hair: true }); }
function keeper(x, y, s, t, o = {}) { person(x, y, s, { f: o.f || -1, rim: o.rim || CB.cool, rimA: o.rimA ?? 0.7 }); }
function stamp(s, x, y, k, col = M.gold2, size = 50, rot = -0.06) { if (k <= 0) return; withT(x, y, lerp(1.5, 1, easeOut(k)), rot, () => alpha(k, () => { ctx.font = `700 ${size}px Oswald`; const w = ctx.measureText(s).width + 44;
  P(rr(-w / 2, -size * 0.75, w, size * 1.5, 10), 'rgba(10,6,6,0.7)', col, 4); txt(s, 0, 3, size, col, 'Oswald', 700); })); }
function hookLine(s, k) { if (k <= 0) return; alpha(k, () => { ctx.font = '900 64px Montserrat'; const w = ctx.measureText(s).width; bigText(s, W / 2, 330, Math.min(78, 78 * 900 / Math.max(900, w)), '#FFFFFF', 1); }); }

DRAW.sc1 = (t, d) => { // hook: coffee for everyone vs never
  const u = lt('h1');
  coffeeBar(t, d, { cam: { zoom: lerp(1.02, 1.12, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1300 }, mid: [
    { z: 0.5, draw: () => { giver(300, 1760, 1.5, t); tray(370, 1330, 1.15, t, 6);
      keeper(800, 1760, 1.45, t, { rimA: 0.35 + 0.5 * kin('h1', 10, 0.1, 0.4) }); } }] });
  const kh = 1 - seg(T0(), 1.9, 2.2); if (kh > 0) { ctx.fillStyle = grad(0, 520, `rgba(0,0,0,${0.7 * kh})`, 'rgba(0,0,0,0)'); ctx.fillRect(0, 0, W, 520); } bigText('COFFEE FOR EVERYONE…', W / 2, 250, 76, '#FFFFFF', kh); bigText('OR FOR NOBODY?', W / 2, 345, 76, M.gold2, kh);
  stamp('EVERY DAY', 300, 930, kin('h1', 8, 0.1, 0.3), M.gold2, 54);
  stamp('NEVER', 800, 930, kin('h1', 11, 0.1, 0.3), CB.cool, 54, 0.06);
  const kq = kin('h1', 13, 0.1, 0.4); if (kq > 0) { glow(560, 1150, 260, M.gold, 0.4 * kq); bigText('?', 560, 1150, 220, M.gold2, kq, 'CrimsonText', 700); }
};
function T0() { return GT; }
DRAW.sc2 = (t, d) => { // Machiavelli, Ch. 16 — study, thinker, two piles on the desk
  study(t, d, { dawn: 0.15, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1000 },
    pre: [{ z: 0.42, draw: () => thinker(330, 1250, 1.05, t) }],
    desk: () => { coinPile(720, 1300, 0.9, 9, t); cup(860, 1310, 0.8, t, { steam: 0.5 }); } });
  alpha(kin('n2', 0, 0.1, 0.4), () => chipTop("MACHIAVELLI · THE PRINCE, CH. 16", 300));
  alpha(kin('n2', 7, 0.1, 0.4), () => txt('Concerning Liberality and Meanness', W / 2, 390, 40, M.parch2, 'CrimsonText', 600));
};
// endless receipt
function receipt(x, y, w, len, t, scroll, o = {}) { withT(x, y, 1, o.rot || 0.03, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-w / 2, 0, w, len, 4), '#F2ECDF', null); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, 0, w, len); ctx.clip();
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'MON', 'TUE', 'WED', 'THU', 'FRI'];
  for (let i = 0; i < 60; i++) { const yy = 40 + i * 58 - scroll; if (yy < -60 || yy > len + 60) continue;
    txt(days[i % 10], -w / 2 + 26, yy, 30, '#3A2A1A', 'Oswald', 600, 'left'); txt('6 × coffee', -w / 2 + 100, yy, 28, '#3A2A1A', 'CrimsonText', 600, 'left'); txt('$27.00', w / 2 - 24, yy, 30, '#8E1B1B', 'Oswald', 600, 'right');
    alpha(0.4, () => line(-w / 2 + 20, yy + 26, w / 2 - 20, yy + 26, '#9A8A70', 2)); }
  ctx.restore();
  ctx.fillStyle = '#F2ECDF'; ctx.beginPath(); ctx.moveTo(-w / 2, len); for (let i = 0; i <= 12; i++) ctx.lineTo(-w / 2 + w * i / 12, len + (i % 2 ? 14 : 0)); ctx.lineTo(w / 2, len); ctx.fill();
}); }
DRAW.sc3 = (t, d) => { // everyone's favourite → the bill never stops
  const u = lt('n3'); const kb = kin('n3', 7, 0.15, 0.6), sp = seg(u, wt('n3', 7), LINES.n3.dur + 0.3);
  coffeeBar(t + 6, d, { cam: { zoom: lerp(1.06, 1.12, ease(t / d)), px: 0, py: 0, cy: 1350 }, mid: [
    { z: 0.45, draw: () => { [[150, 1.0, -1], [930, 1.0, 1]].forEach(([x, s, f]) => person(x, 1560, s * 0.92, { f: -f, rim: M.gold, rimA: 0.45 }));
      giver(470, 1760, 1.45, t); tray(540, 1340, 1.1, t, 6);
      const kh = seg(u, 0.1, 1.2) * (1 - kb * 0.8); for (let i = 0; i < 5; i++) { const ph = (u * 0.5 + i / 5) % 1; alpha(kh * (1 - ph) * 0.9, () => heart(200 + i * 170 + Math.sin(i + u) * 20, 1050 - ph * 300, 0.32, '#E2B04A', 0.25)); } } }] });
  if (kb > 0) { const len = lerp(80, 1050, easeOut(kb)); receipt(800, 170, 400, len, t, sp * 900 * (1 + sp * 2.5));
    alpha(kb, () => { const tot = Math.floor(27 * (1 + sp * sp * 40)); stamp('TOTAL $' + tot + '.00', 800, 170 + len + 70, 1, CB.red, 46, 0.03); }); }
};
function terminal(x, y, s, t, decl = 0) { withT(x, y, s, -0.08, () => { glow(0, -40, 260, decl ? CB.red : '#7AA0FF', 0.35 + 0.3 * decl);
  P(rr(-120, -200, 240, 380, 30), '#16161C', null); P(rr(-96, -170, 192, 130, 12), decl ? '#3A0808' : '#0E1A2A', null);
  if (decl) alpha(decl, () => { txt('DECLINED', 0, -105, 40, '#FF5A4A', 'Oswald', 700); });
  else { txt('$27.00', 0, -120, 40, '#BFD4F0', 'Oswald', 600); txt('tap card', 0, -78, 24, '#7A90B0', 'Montserrat', 600); }
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) P(rr(-80 + c * 58, -10 + r * 44, 46, 32, 6), '#262630', null); }); }
DRAW.sc4 = (t, d) => { // declined → borrows from the people he was treating
  const u = lt('n4'), kd = kin('n4', 3, 0.05, 0.15), kb = kin('n4', 5, 0.1, 0.5);
  coffeeBar(t + 11, d, { dim: 0.4, red: 0.5 * kd, cam: { zoom: lerp(1.1, 1.04, ease(t / d)), px: 0, py: 0, cy: 1300 }, mid: [
    { z: 0.45, draw: () => { [[170, -1], [900, 1]].forEach(([x, f], i) => person(x + (1 - kb) * f * 60, 1570, 0.95, { f: -f, rim: lerpC('#E2B04A', '#C0392B', kb), rimA: 0.4 + 0.4 * kb }));
      giver(540, 1760, 1.42, t, { rim: lerpC('#F6D27A', '#C0392B', kd * 0.6) });
      if (kb > 0) for (let i = 0; i < 4; i++) { const ph = clamp((u - wt('n4', 5)) * 0.9 - i * 0.18); if (ph <= 0 || ph >= 1) continue; const sx = i % 2 ? 900 : 170; coin(lerp(sx, 540, ph), 1180 - Math.sin(ph * Math.PI) * 160, 1, u * 6 + i); } } }],
    counter: () => { tray(540, 1560, 0.9, t, 0, { glow: 0.2, steam: 0 }); } });
  terminal(760, 720, 1.05, t, kd); if (kd > 0 && kd < 1) flash((u - wt('n4', 3)), '200,40,30', 0.3, 0.5);
};
DRAW.sc5 = (t, d) => { // liberality = generosity; the candle burns down while the quote is read
  const u5 = lt('n5'), uq = lt('q1'); const inQ = uq > -0.3;
  study(t, d, { dawn: 0.05, noCandle: true, cam: { zoom: lerp(1.08, 1.16, ease(t / d)), px: 0, py: 0, cy: 1100 }, red: inQ ? 0.25 * seg(uq, 0, LINES.q1.dur) : 0 });
  ctx.fillStyle = 'rgba(4,3,6,0.35)'; ctx.fillRect(0, 0, W, H);
  // candle burning fast
  const burn = clamp(seg(uq, 0, LINES.q1.dur + 0.6)); const h = lerp(360, 40, Math.pow(burn, 0.8));
  withT(540, 1620, 1.6, 0, () => { candleM(0, 0, t, 1, h); for (let i = 0; i < 3; i++) { const dl = clamp(burn * 3 - i); alpha(dl, () => P(ell(-10 + i * 12, -h + 8 + dl * (h * 0.6), 5, 10), '#E8DCC0', null)); } P(ell(0, 4, 70 + burn * 30, 14), '#E8DCC0', null); });
  if (!inQ || uq < 0.1) { const k1 = kin('n5', 3, 0.15, 0.35), k2 = kin('n5', 5, 0.15, 0.45), out = seg(u5, LINES.n5.dur - 0.1, LINES.n5.dur + 0.25);
    alpha(1 - out, () => { bigText('GENEROSITY', W / 2, 620, 96, '#FFFFFF', k1 * (1 - k2 * 0.65));
      if (k2 > 0) { line(250, 620, lerp(250, 830, easeOut(k2)), 620, CB.red, 10); bigText('LIBERALITY', W / 2, 800, 110, M.gold2, k2, 'CrimsonText', 700); alpha(k2, () => txt("Marriott's 1908 English", W / 2, 900, 40, M.parch2, 'CrimsonText', 600)); } }); }
  if (inQ) quoteCard2('q1', 0, 'There is nothing wastes so rapidly as liberality, for even whilst you exercise it you lose the power to do so…', ['— The Prince, Ch. 16 (tr. Marriott)'], ['wastes', 'rapidly', 'lose', 'power'], { cy: 720, size: 64, in: -0.25 });
};
// stage of thrown coins
function stageSet(t, d, o = {}) { const cam = o.cam || camAt(t, d, 1, 1.07, 16), lit = o.lit ?? 1;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#12080A', '#040305')); for (let i = 0; i < 9; i++) P(rr(-40 + i * 130, 0, 90, 1300, 0), i % 2 ? 'rgba(90,14,14,0.55)' : 'rgba(60,8,10,0.55)', null); // curtains
      glow(W / 2, 380, 500, '#FFD08A', 0.18 * lit); } },
    { z: 0.2, draw: () => { beam(W / 2, -40, 140, W / 2, 1300, 760, '255,220,160', 0.2 * lit); P(ell(W / 2, 1300, 380, 70), `rgba(255,220,160,${0.22 * lit})`, null);
      P(rr(-200, 1300, W + 400, 80, 0), '#2A160C', null); line(-200, 1302, W + 200, 1302, 'rgba(255,200,140,0.5)', 4); P(rr(-200, 1380, W + 400, 700, 0), '#0C0605', null); } },
    ...(o.mid || []),
    { z: 0.85, draw: () => { o.crowd && o.crowd(); } },
  ], cam);
  dust(t, 50, [300, 200, 480, 1100], '255,230,190', 6);
}
function crowdRow(t, k, redK = 0, keep = -1) { for (let i = 0; i < 7; i++) { const x = 40 + i * 168 + (i % 2) * 20, y = 1930 + (i % 2) * 50;
  const rim = i === keep ? M.gold2 : lerpC('#C8A060', '#C0392B', redK); bust(x, y, 1.45 + (i % 3) * 0.1, { rim, rimA: (0.35 + 0.45 * Math.max(redK, i === keep ? 1 : 0)) * k, f: i < 3 ? 1 : -1, nod: Math.sin(t * 2 + i) * 0.03 }); } }
DRAW.sc6 = (t, d) => { // give to be seen → runs dry → offended many, rewarded few
  const u = lt('n6'), uq = lt('q2'); const dry = seg(u, wt('n6', 4), wt('n6', 9) + 0.2); const n = Math.round(lerp(16, 0, dry));
  const red = seg(uq, -0.4, 0.8), inQ = uq > -0.35;
  stageSet(t, d, { lit: lerp(1, 0.35, seg(u, wt('n6', 9), wt('n6', 10) + 0.6)), cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1200 }, mid: [
    { z: 0.5, draw: () => { coinPile(760, 1330, 1.1, n, t); giver(470, 1340, 0.95, t, { rim: '#FFE2A0' });
      if (dry < 1 && u < LINES.n6.dur) for (let i = 0; i < 8; i++) { const ph = ((u * 1.3 + i / 8) % 1); if (rnd(i + Math.floor(u * 1.3 + i / 8) * 9) > 0.85) continue; const tx = 60 + rnd(i * 7 + Math.floor(u * 1.3 + i / 8)) * 960;
        coin(lerp(560, tx, ph), 1020 - Math.sin(ph * Math.PI) * 520 + ph * 700, 1.1, u * 8 + i); } } }],
    crowd: () => crowdRow(t, 1, red, inQ ? 4 : -1) });
  if (u > 0 && u < wt('n6', 10)) stamp('LOOK AT ME', 470, 600, kin('n6', 1, 0.1, 0.3) * (1 - seg(u, wt('n6', 9), wt('n6', 10))), M.gold2, 52);
  if (inQ) quoteCard2('q2', 0, '…having offended many and rewarded few…', ['— The Prince, Ch. 16 (tr. Marriott)'], ['offended', 'many', 'rewarded', 'few'], { cy: 560, size: 70, in: -0.3 });
};
// roadside breakdown
function car(x, y, s, t, haz = 1) { withT(x, y, s, 0, () => {
  P(ell(0, 6, 300, 26), 'rgba(0,0,0,0.6)', null);
  const b = new Path2D(); b.moveTo(-290, -40); b.lineTo(-280, -110); b.quadraticCurveTo(-230, -130, -170, -134); b.lineTo(-110, -210); b.lineTo(110, -214); b.lineTo(180, -134); b.quadraticCurveTo(270, -126, 292, -100); b.lineTo(296, -40); b.closePath();
  P(b, '#0A090C', null); ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = '#FFB34A'; ctx.lineWidth = 4; ctx.stroke(b); ctx.restore(); P(poly([-96, -196, -10, -198, -10, -140, -150, -140]), '#1A2030', null); P(poly([10, -198, 100, -198, 158, -140, 10, -140]), '#1A2030', null);
  P(circ(-180, -30, 54), '#050506', null); P(circ(180, -30, 54), '#050506', null); P(circ(-180, -30, 22), '#2A2A30', null); P(circ(180, -30, 22), '#2A2A30', null);
  // hood up (front = right)
  P(poly([190, -132, 292, -104, 330, -250, 240, -280]), '#0E0D12', null); line(240, -280, 330, -250, 'rgba(255,180,80,0.4)', 3);
  const on = (Math.floor(t * 2.2) % 2 === 0) ? haz : 0;
  [[-290, -88], [292, -86]].forEach(([hx, hy]) => { P(rr(hx - 12, hy - 12, 24, 24, 6), on ? '#FFB34A' : '#3A2A10', null); if (on) glow(hx, hy, 160, '#FFB34A', 0.7); });
  alpha(0.5, () => line(-250, -134, 170, -138, 'rgba(255,200,140,0.5)', 3)); }); }
DRAW.sc7 = (t, d) => { // the one who never bought can help
  const u = lt('n7'), kw = kin('n7', 9, 0.3, 1.6), kh = kin('n7', 16, 0.15, 0.6);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(20, -20, ease(t / d)), py: 0, cy: 1200 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, 1100, '#070712', '#1A1020')); for (let i = 0; i < 70; i++) P(circ(rnd(i * 3.1) * W, rnd(i * 7.7) * 800, 1 + rnd(i) * 2), `rgba(255,240,215,${0.25 + 0.4 * Math.abs(Math.sin(t + i))})`, null);
      ctx.fillStyle = '#0A0910'; for (let i = 0; i < 14; i++) { const h = 120 + rnd(i + 2) * 320; ctx.fillRect(-100 + i * 90, 1060 - h, 80, h); for (let k = 0; k < 6; k++) if (rnd(i * 6 + k) > 0.55) { ctx.fillStyle = 'rgba(255,190,110,0.55)'; ctx.fillRect(-90 + i * 90 + (k % 2) * 34, 1080 - h + Math.floor(k / 2) * 36, 12, 16); ctx.fillStyle = '#0A0910'; } } } },
    { z: 0.25, draw: () => { P(poly([-300, 1060, W + 300, 1060, W + 300, H + 200, -300, H + 200]), grad(1060, H, '#141218', '#050406'), null);
      for (let i = 0; i < 8; i++) { const p = ((i / 8) + t * 0.05) % 1; const y = 1080 + Math.pow(p, 1.5) * 900; P(rr(W / 2 - 6 - p * 14, y, 12 + p * 28, 20 + p * 60, 4), `rgba(240,220,170,${0.15 + 0.4 * p})`, null); }
      [200, 900].forEach(x => { line(x, 1060, x, 640, '#0A0910', 10); P(rr(x - 40, 630, 80, 16, 6), '#0A0910', null); glow(x, 650, 300, '#FFB060', 0.3); beam(x, 650, 60, x, 1250, 400, '255,190,110', 0.1); }); } },
    { z: 0.55, draw: () => { car(260, 1520, 1.2, t, 1); const hz = (Math.floor(t * 2.2) % 2 === 0) ? 1 : 0; if (hz) { ctx.fillStyle = 'rgba(255,170,60,0.06)'; ctx.fillRect(0, 0, W, H); }
      person(640, 1600, 1.05, { f: 1, rim: '#FFB34A', rimA: 0.7, hair: true });   // stranded teammate
      const kx = lerp(1200, 900, kw); keeper(kx, 1620, 1.1, t, { f: -1, rim: lerpC('#8FA6C8', '#F6D27A', kh), rimA: 0.55 + 0.4 * kw });
      if (kh > 0) { glow(770, 1330, 340, M.gold, 0.45 * kh); withT(770, 1340, back(kh), 0, () => { P(rr(-60, -36, 120, 72, 12), '#2A1A0E', M.gold2, 4); P(rr(-26, -54, 52, 22, 8), null, M.gold2, 5); line(-60, -2, 60, -2, M.gold2, 3); }); } } },
    { z: 1.05, blur: 6, draw: () => { P(poly([-200, H + 100, -200, 1720, 140, 1800, 260, H + 100]), '#030305', null); P(poly([W + 200, H + 100, W + 200, 1700, 900, 1820, 820, H + 100]), '#030305', null); } },
  ], cam);
  dust(t, 30, [0, 500, W, 900], '255,220,170', 11);
  stamp('NEVER BOUGHT', kx_(kw), 900, kin('n7', 0, 0.05, 0.3) * (1 - seg(u, wt('n7', 8), wt('n7', 9))), CB.cool, 44, 0.05);
};
function kx_(kw) { return Math.min(940, lerp(1000, 900, kw)); }
DRAW.sc8 = (t, d) => { // in essence: called stingy (complaints) vs broke + grabbing (hatred)
  const u = lt('n8'); const kL = kin('n8', 8, 0.2, 0.5), kc = kin('n8', 11, 0.1, 0.4), kR = kin('n8', 12, 0.2, 0.5), kg = kin('n8', 15, 0.1, 0.5), kh = kin('n8', 21, 0.1, 0.35);
  const split = W / 2 + Math.sin(t * 0.8) * 6;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, split, H); ctx.clip();
  coffeeBar(t + 20, d, { dim: 0.5 - 0.3 * kL, cam: { zoom: 1.1, px: 130, py: 0, cy: 1300 }, mid: [{ z: 0.5, draw: () => { keeper(260, 1600, 1.05, t, { f: 1, rimA: 0.4 + 0.5 * kL }); } }] });
  ctx.fillStyle = `rgba(30,50,90,${0.25 * kL})`; ctx.fillRect(0, 0, W, H);
  ['cheap…', 'stingy', 'tight!'].forEach((s, i) => sayBubble(130 + i * 140, 640 + i * 120, clamp(kc * 3 - i), s, '#C8D4E8', 36));
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(split, 0, W - split, H); ctx.clip();
  coffeeBar(t + 20, d, { dim: 0.5, red: 0.3 + 0.7 * kg, cam: { zoom: 1.1, px: -150, py: 0, cy: 1300 }, mid: [{ z: 0.5, draw: () => { giver(830, 1600, 1.05, t, { f: -1, rim: lerpC('#F6D27A', '#FF4A3A', kg) });
    if (kR > 0) alpha(kR * (1 - kg), () => { P(rr(690, 1350, 50, 70, 10), '#E8DCC0', null); P(rr(920, 1350, 50, 70, 10), '#E8DCC0', null); }); // empty pockets
    if (kg > 0) { withT(lerp(1040, 960, kg), 1300, 1, 0, () => { P(rr(-40, -110, 120, 140, 18), 'rgba(220,230,255,0.25)', '#C8D4E8', 4); coinPile(20, 10, 0.5, 5, t); }); line(880, 1300, lerp(880, 960, kg), 1300, '#06050A', 26); } } }] });
  if (kh > 0) crack(820, 820, kh, 3);
  ctx.restore();
  line(split, 0, split, H, 'rgba(246,210,122,0.8)', 4);
  alpha(kin('n8', 0, 0.1, 0.4), () => chipTop('in essence · The Prince, Ch. 16', 300));
  bigText('STINGY', W * 0.25, 470, 72, '#C8D4E8', kL); bigText('COMPLAINTS', W * 0.25, 1050, 58, '#FFFFFF', kc, 'Oswald', 700);
  bigText('BROKE', W * 0.75, 470, 72, '#FFB0A0', kR); bigText('HATRED', W * 0.75, 1050, 84, '#FF4A3A', kh, 'Oswald', 700);
};
DRAW.sc9 = (t, d) => { // our take: keep giving, stop buying a reputation
  const u = lt('n9'), kg = kin('n9', 2, 0.1, 0.4), ks = kin('n9', 4, 0.05, 0.5);
  stageSet(t + 30, d, { lit: 0.8, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1200 }, mid: [
    { z: 0.5, draw: () => { P(rr(380, 1000, 320, 310, 10), grad(1000, 1310, '#3A2414', '#120A06'), null); P(rr(350, 980, 380, 40, 8), '#4A2E18', null);
      crown(540, 880, 1.15, t);
      // price tag on a string
      const ty = 760 + ks * 900, rot = 0.2 + ks * 2.4;
      if (ks < 1) { if (ks < 0.05) line(640, 820, 760, 720, '#C8B080', 3);
        withT(lerp(800, 900, ks), ty - 40, 1, rot, () => alpha(1 - seg(ks, 0.6, 1), () => { P(poly([-30, -60, 150, -60, 150, 60, -30, 60, -70, 0]), '#EADBB8', '#5A3A1A', 3); P(circ(-36, 0, 9), '#120A06', null); txt('$$$', 60, -14, 46, '#8E1B1B', 'Oswald', 700); txt('REPUTATION', 60, 30, 22, '#3A2A1A', 'Oswald', 700); })); }
      if (kg > 0) { glow(200, 1200, 220, M.gold, 0.5 * kg); withT(200, 1290, back(kg), 0, () => { cup(-40, 0, 1.0, t); heart(60, -140, 0.4, '#E2B04A', 0.4); }); } } }] });
  alpha(kin('n9', 0, 0.1, 0.3), () => chipTop('OUR TAKE', 300, M.gold));
  if (ks > 0.15) stamp('NOT FOR SALE', 540, 640, seg(ks, 0.15, 0.5), CB.red, 56, -0.08);
};
DRAW.sc10 = (t, d) => { // action: the one-year test
  const u = lt('n10'), k0 = kin('n10', 0, 0.1, 0.4), kr = seg(u, wt('n10', 10) - 0.1, wt('n10', 17) + 0.2), kno = kin('n10', 18, 0.05, 0.3), ksw = kin('n10', 20, 0.1, 0.6);
  coffeeBar(t + 40, d, { dim: 0.75, cam: { zoom: 1.12, px: 0, py: 0, cy: 1300 } });
  alpha(k0, () => chipTop('TODAY', 300, M.gold));
  const cx = W / 2, cy = 820, R = 300;
  alpha(k0, () => { glow(cx, cy, 460, '#000', 0.6); P(circ(cx, cy, R + 40), 'rgba(10,6,6,0.6)', null);
    const months = 'JFMAMJJASOND';
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + i * Math.PI / 6; const on = kr * 12 > i; const col = on ? (kno > 0 ? lerpC('#F6D27A', '#C0392B', kno * (1 - ksw)) : M.gold2) : 'rgba(230,220,200,0.35)';
      const lx = cx + Math.cos(a) * (R + 2), ly = cy + Math.sin(a) * (R + 2); P(circ(lx, ly, on ? 24 : 18), on ? col : 'rgba(20,14,10,0.8)', col, 3); txt(months[i], lx, ly + 2, 24, on ? '#140C08' : 'rgba(230,220,200,0.6)', 'Oswald', 700); }
    ctx.save(); ctx.strokeStyle = kno > 0 && ksw < 1 ? lerpC('#F6D27A', '#C0392B', kno * (1 - ksw)) : M.gold2; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R - 46, -Math.PI / 2, -Math.PI / 2 + kr * Math.PI * 2); ctx.stroke(); ctx.restore();
    // centre: show-off spend (coins + tray) flips to something you can keep giving (hand + heart + clock)
    const fl = Math.cos(ksw * Math.PI); withT(cx, cy, 1, 0, () => { ctx.save(); ctx.scale(Math.max(0.05, Math.abs(fl)), 1);
      if (ksw < 0.5) { tray(0, 90, 0.75, t, 6); coinPile(0, -10, 0.6, 6, t); }
      else { heart(0, -40, 0.75, '#E2B04A', 0.5); ctx.save(); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 120, 46, 0, 6.283); ctx.moveTo(0, 120); ctx.lineTo(0, 90); ctx.moveTo(0, 120); ctx.lineTo(24, 132); ctx.stroke(); ctx.restore(); }
      ctx.restore(); }); });
  if (kno > 0 && ksw < 0.5) crack(cx + 120, cy - 120, kno, 7);
  bigText('STILL DOING IT IN A YEAR?', W / 2, 1180 - 0, 58, '#FFFFFF', kin('n10', 11, 0.1, 0.4) * (1 - seg(u, wt('n10', 18), wt('n10', 18) + 0.2)));
};
DRAW.sc11 = (t, d) => { // comment question
  const u = lt('n11');
  coffeeBar(t + 50, d, { dim: 0.85, cam: { zoom: 1.15, px: 0, py: 0, cy: 1300 }, counter: () => tray(540, 1560, 0.9, t, 1, { glow: 0.3, steam: 0.3 }) });
  bigText('WHAT DO YOU GIVE', W / 2, 520, 92, '#FFFFFF', seg(u, 0, 0.2));
  bigText("THAT YOU CAN'T KEEP UP?", W / 2, 640, 66, M.gold2, kin('n11', 4, 0.1, 0.25));
  const kc = back(seg(u, 0.3, 0.7)); if (kc > 0) withT(W / 2, 860, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc12 = (t, d) => { // end card
  coffeeBar(t + 60, d, { dim: 0.6, cam: { zoom: 1.12, px: 0, py: 0, cy: 1300 } });
  ctx.fillStyle = 'rgba(3,3,8,0.6)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('give what lasts', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc12') { watermark(T); captions(); }
}
function drawCover() {
  GT = 1.0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  coffeeBar(2.0, 4, { cam: { zoom: 1.08, px: 0, py: 0, cy: 1300 }, mid: [{ z: 0.5, draw: () => { giver(300, 1760, 1.5, 1); tray(370, 1330, 1.15, 1, 6); keeper(800, 1760, 1.45, 1, { rimA: 0.75 }); } }] });
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, 760);
  vign(0.55);
  bigText('GENEROUS', W / 2, 330, 150, '#FFFFFF', 1);
  bigText('OR BROKE?', W / 2, 500, 150, M.gold2, 1);
  withT(W / 2, 650, 1, 0, () => { ctx.font = '700 48px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 60; P(rr(-w / 2, -38, w, 76, 38), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 48, '#FFFFFF', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
