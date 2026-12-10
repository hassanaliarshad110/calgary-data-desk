// ===== "Notice the Talent" — scene set for The Prince, Ch. 21 (a prince should be a patron of ability)
// New for this episode: a dawn workshop of bench workers where a sweeping spotlight finds one (hook), the study with the
// thinker writing under a chapter chip, a sculptor's workshop with a half-carved block and a laurel (quote card), a hall
// of three plinths (friends / flatterers / ability) where the laurel lands on the tools, a dawn café with an espresso
// machine, steam, the barista and the owner lost in his phone, a dawn street of two facing cafés that the barista walks
// across, a Renaissance square of workshops, scaffold and a trade cart with coins of reward, a candlelit court where two
// masked flatterers bow to a throne, a sunrise kitchen window with a hand typing one specific sentence, a backlit line-up
// where the light finds the person at the edge, end card on the laurel.
const HQ = { amber: '#FFB45A', cream: '#F3E6CC', steam: '235,225,210', blue: '#8FB4FF' };
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipH(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }

// ---------- props ----------
function leaf(x, y, s, r, col) { withT(x, y, s, r, () => { const p = new Path2D(); p.moveTo(0, 0); p.quadraticCurveTo(14, -22, 0, -46); p.quadraticCurveTo(-14, -22, 0, 0); P(p, col, null); }); }
function laurel(x, y, s, k = 1, t = 0) { // gold laurel wreath, two branches meeting at the bottom
  if (k <= 0) return;
  withT(x, y, s, 0, () => alpha(clamp(k), () => {
    glow(0, 0, 230, M.gold2, 0.35 + 0.08 * Math.sin(t * 3));
    [-1, 1].forEach(f => { ctx.save(); ctx.scale(f, 1);
      ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -10, 120, Math.PI * 0.55, Math.PI * 1.32); ctx.stroke();
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.6 + i * 0.085); const px = Math.cos(a) * 120, py = -10 + Math.sin(a) * 120;
        const g = grad(-40, 0, '#FFE39A', '#C08A26'); leaf(px, py, 1, a + Math.PI * 0.15, g); leaf(px, py, 0.8, a - Math.PI * 0.95, g); }
      ctx.restore(); });
    P(circ(0, 108, 12), M.red2, '#3A1404', 3);
  }));
}
function toolsH(x, y, s, glowK = 0) { // crossed chisel + mallet + brush
  withT(x, y, s, 0, () => {
    if (glowK > 0) glow(0, -40, 220, M.gold2, 0.4 * glowK);
    withT(0, 0, 1, -0.6, () => { P(rr(-9, -150, 18, 120, 4), '#5A3A1E', null); P(poly([-11, -30, 11, -30, 6, 30, -6, 30]), '#B8BCC4', null); line(-6, -28, -3, 26, 'rgba(255,255,255,0.5)', 2); });
    withT(0, 0, 1, 0.6, () => { P(rr(-8, -120, 16, 150, 4), '#6A4424', null); P(rr(-40, -170, 80, 56, 10), '#8A5A30', '#3A2410', 3); });
    withT(0, 10, 1, 0, () => { P(rr(-7, -160, 14, 150, 4), '#3A1A12', null); P(rr(-10, -10, 20, 18, 3), '#C0C0C8', null); P(new Path2D('M-12 8 Q-14 40 0 56 Q14 40 12 8 Z'), M.red2, null); });
  });
}
function cupH(x, y, s, k = 0, t = 0) { // coffee cup on saucer; k = gold glow + steam
  withT(x, y, s, 0, () => {
    if (k > 0) glow(0, -40, 170, M.gold2, 0.45 * k);
    P(ell(0, 6, 70, 14), '#D8CFC0', '#2A1C12', 3);
    P(new Path2D('M-46 -70 L46 -70 L36 0 L-36 0 Z'), grad(-70, 0, '#F6EFE2', '#BDB3A2'), '#2A1C12', 3);
    P(new Path2D('M46 -58 Q78 -54 72 -30 Q66 -12 40 -16'), null, '#E8E0D0', 9);
    P(ell(0, -70, 46, 9), '#3A2010', null);
    if (k > 0) alpha(k, () => { for (let i = 0; i < 3; i++) { const ph = t * 0.8 + i * 0.33, f = ph % 1; ctx.strokeStyle = `rgba(${HQ.steam},${0.5 * (1 - f)})`; ctx.lineWidth = 6; ctx.beginPath();
      const x0 = -20 + i * 20; ctx.moveTo(x0, -80 - f * 30); ctx.bezierCurveTo(x0 + 16, -110 - f * 40, x0 - 16, -140 - f * 50, x0 + 4, -170 - f * 60); ctx.stroke(); } });
  });
}
function steamH(x, y, t, a = 0.4, n = 4, sp = 1) { for (let i = 0; i < n; i++) { const f = (t * 0.35 * sp + i / n) % 1; const r = 30 + f * 90; ctx.fillStyle = `rgba(${HQ.steam},${a * (1 - f) * 0.5})`; ctx.beginPath(); ctx.arc(x + Math.sin(t + i * 2) * 26 * f, y - f * 320, r, 0, 6.283); ctx.fill(); } }
function espresso(x, y, s, t, k = 1) { // chrome espresso machine silhouette
  withT(x, y, s, 0, () => {
    P(rr(-170, -260, 340, 260, 24), grad(-260, 0, '#5A5E68', '#1A1C22'), '#0A0A0E', 4);
    P(rr(-150, -240, 300, 60, 12), '#2A2C34', null); line(-150, -238, 150, -238, 'rgba(255,255,255,0.35)', 3);
    [-80, 80].forEach(gx => { P(rr(gx - 34, -150, 68, 40, 10), '#0E0E12', null); P(rr(gx - 50, -112, 100, 22, 8), '#3A3C44', null); });
    P(circ(0, -205, 20), '#14161C', '#8A8E98', 3); line(0, -205, 10 * Math.cos(t), -205 + 10 * Math.sin(t), '#E04A3A', 3);
    P(rr(-170, -20, 340, 20, 6), '#0E0E12', null);
    glow(-40, -250, 140, '#FFFFFF', 0.08);
  });
  steamH(x + 40 * s, y - 280 * s, t, 0.5 * k, 4, 1.2);
}
function pendant(x, y, len, t, a = 1) { line(x, -40, x, y - 30, '#0A0806', 4); withT(x, y, 1, Math.sin(t * 0.7 + x) * 0.02, () => { P(new Path2D('M-60 0 Q-50 -44 0 -48 Q50 -44 60 0 Z'), '#1A1210', null); P(ell(0, 0, 60, 10), '#FFE6B0', null); }); beam(x, y + 6, 110, x, y + len, 520, '255,200,140', 0.12 * a); glow(x, y + 6, 160, HQ.amber, 0.45 * a); }
function bench2(x, y, s, col = '#0E0A08') { withT(x, y, s, 0, () => { P(rr(-170, -110, 340, 22, 5), col, null); [-150, 150].forEach(lx => P(rr(lx - 7, -90, 14, 90, 3), col, null)); }); }
function hand(x, y, s, r = 0) { withT(x, y, s, r, () => { // hand silhouette holding a phone from below
  const p = new Path2D(); p.moveTo(-90, 260); p.lineTo(-70, 40); p.bezierCurveTo(-120, 30, -140, -40, -110, -60); p.lineTo(-60, -30); p.lineTo(-40, -90); p.lineTo(60, -90); p.lineTo(90, 10); p.bezierCurveTo(140, 0, 150, -60, 125, -90); p.lineTo(110, 60); p.lineTo(90, 260); p.closePath(); P(p, '#0A0708', null); }); }
function msgPhone(x, y, s, t, typed, txtS, kSend = 0) { // big phone with a message being typed
  withT(x, y, s, 0, () => {
    glow(0, 0, 420, HQ.blue, 0.18);
    P(rr(-230, -420, 460, 840, 52), '#0A0A0E', '#4A4A56', 6);
    P(rr(-206, -390, 412, 780, 34), grad(-390, 390, '#18202E', '#0E1420'), null);
    P(rr(-206, -390, 412, 90, [34, 34, 0, 0]), '#141A26', null); P(circ(-150, -345, 26), '#3A4A66', null); txt('Sam', -105, -345, 38, '#DDE6F6', 'Montserrat', 700, 'left');
    // typed bubble (right aligned, wraps)
    const n = Math.floor(txtS.length * clamp(typed)); const shown = txtS.slice(0, n);
    if (n > 0) { ctx.font = '600 40px Montserrat'; const words = shown.split(' '); const lines = []; let cur = '';
      words.forEach(w => { const tst = cur ? cur + ' ' + w : w; if (ctx.measureText(tst).width > 300 && cur) { lines.push(cur); cur = w; } else cur = tst; }); if (cur) lines.push(cur);
      const bh = lines.length * 52 + 40, by = kSend > 0 ? lerp(240, -40, easeOut(kSend)) : 240;
      P(rr(-186 + (kSend > 0 ? 40 : 0), by - bh, 372 - (kSend > 0 ? 40 : 0), bh, 26), kSend > 0 ? '#2E7CF6' : '#24324A', null);
      lines.forEach((l, i) => txt(l, -160 + (kSend > 0 ? 40 : 0), by - bh + 46 + i * 52, 40, '#FFFFFF', 'Montserrat', 600, 'left'));
      if (kSend <= 0 && Math.floor(t * 3) % 2) { ctx.font = '600 40px Montserrat'; const lw = ctx.measureText(lines[lines.length - 1]).width; P(rr(-160 + lw + 6, by - 46, 4, 40, 2), '#FFFFFF', null); } }
    P(rr(-186, 300, 372, 64, 32), '#1C2434', '#3A4660', 2); P(circ(150, 332, 24), kSend > 0 ? '#2E7CF6' : '#3A4660', null); P(poly([140, 320, 164, 332, 140, 344]), '#fff', null);
  });
}
function plinth(x, y, w, h, lit, label) { // stone plinth; lit 0..1
  P(rr(x - w / 2, y, w, h, 6), grad(y, y + h, lerpC('#1A1418', '#5A4A3A', lit), '#08060A'), null);
  P(rr(x - w / 2 - 18, y - 22, w + 36, 26, 6), lerpC('#221A1C', '#7A6248', lit), null);
  line(x - w / 2 - 18, y - 21, x + w / 2 + 18, y - 21, `rgba(255,220,160,${0.15 + 0.5 * lit})`, 3);
  txt(label, x, y + 70, 40, lerpC('#5A5058', '#F6D27A', lit), 'Oswald', 700);
}

// ---------- sets ----------
function workshopSet(t, d, o = {}) { // long dawn workshop: arched windows far, rows of benches with seated silhouettes
  const cam = o.cam || camAt(t, d, 1.0, 1.08, 20);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#120C14', '#050306'));
      for (let i = 0; i < 3; i++) { const wx = 140 + i * 300, wy = 300, ww = 200, wh = 520; const win = new Path2D(); win.moveTo(wx, wy + wh); win.lineTo(wx, wy + ww / 2); win.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); win.lineTo(wx + ww, wy + wh); win.closePath();
        P(win, grad(wy, wy + wh, '#2A1E3A', '#E58A4E'), '#1A100C', 14); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#1A100C', 8); glow(wx + ww / 2, wy + wh, 200, '#FFB070', 0.35); }
      mist(780, t, 0.12); } },
    { z: 0.2, haze: 0.18, draw: () => { beam(540, 650, 500, 540, 1500, 1300, '255,180,110', 0.1); for (let i = 0; i < 5; i++) { const x = 140 + i * 200; bench2(x, 1000, 0.55); person(x, 990, 0.42, { sit: true, f: i % 2 ? 1 : -1, col: '#0A070A', hair: i % 3 === 1 }); } } },
    ...(o.mid || []),
    { z: 0.62, draw: () => { [190, 540, 890].forEach((x, i) => { bench2(x, 1300, 0.95, '#120C0A'); }); o.front && o.front(); } },
    { z: 1.1, blur: 7, draw: () => { toolsH(110, 1880, 1.6); cupH(990, 1900, 1.8); } },
  ], cam);
  dust(t, 70, [60, 380, 960, 1000]);
}
function cafeSet(t, d, o = {}) { // dawn café: brick wall + shelf of cups, pendant lights, counter, window right
  const cam = o.cam || camAt(t, d, 1.0, 1.07, 22);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A100C', '#060404'));
      alpha(0.35, () => { for (let r = 0; r < 26; r++) for (let c = 0; c < 9; c++) P(rr(c * 130 - (r % 2) * 65 - 40, 140 + r * 44, 120, 36, 4), r % 3 ? '#2A1610' : '#301A12', null); });
      // window right with dawn street
      P(rr(760, 380, 300, 640, 8), grad(380, 1020, '#2A2040', '#F2A35E'), '#120A08', 16); line(910, 380, 910, 1020, '#120A08', 10); glow(910, 980, 220, '#FFC27A', 0.5);
      // menu board
      P(rr(140, 330, 440, 300, 10), '#14120F', '#3A2A1A', 8); for (let i = 0; i < 4; i++) { alpha(0.6, () => line(180, 420 + i * 48, 180 + 150 + rnd(i) * 120, 390 + i * 48, '#E8E0D0', 5)); alpha(0.6, () => line(480, 420 + i * 48, 540, 420 + i * 48, '#E8E0D0', 5)); }
      txt('MENU', 360, 365, 34, '#E2B04A', 'Oswald', 700); } },
    { z: 0.18, draw: () => { P(rr(80, 720, 620, 16, 3), '#2A1A10', null); for (let i = 0; i < 7; i++) cupH(130 + i * 85, 716, 0.42); pendant(300, 260, 900, t, o.lamp ?? 1); pendant(640, 300, 900, t + 1, o.lamp ?? 1); } },
    ...(o.mid || []),
    { z: 0.55, draw: () => { // counter
      P(rr(-200, 1140, W + 400, 700, 0), grad(1140, 1700, '#3A2414', '#0E0806'), null); line(-200, 1142, W + 200, 1142, 'rgba(255,200,140,0.45)', 4);
      alpha(0.15, () => { for (let i = 0; i < 12; i++) line(-200, 1190 + i * 38, W + 200, 1196 + i * 38, '#E0A060', 2); });
      o.counter && o.counter(); } },
    { z: 1.1, blur: 6, draw: () => { cupH(120, 1900, 2.2); P(rr(820, 1720, 300, 260, 30), '#0A0606', null); } },
  ], cam);
  dust(t, 50, [80, 400, 900, 800], '255,220,180', 3);
}
function streetSet(t, d, o = {}) { // dawn street seen down its length: two cafés facing each other
  const cam = o.cam || camAt(t, d, 1.0, 1.06, 18); const L = o.left ?? 0.5, R = o.right ?? 1;
  layers([
    { z: 0.02, draw: () => { const sk = ctx.createLinearGradient(0, 0, 0, 1000); sk.addColorStop(0, '#1C1430'); sk.addColorStop(0.6, '#B4574A'); sk.addColorStop(1, '#F2A35E'); fullFill('#07050A'); ctx.fillStyle = sk; ctx.fillRect(-200, -200, W + 400, 1200);
      glow(540, 960, 380, '#FFD08A', 0.7); ctx.save(); ctx.translate(-60, 0); ctx.scale(1.1, 1); florenceSkyline(1000, '#1A1020'); ctx.restore(); mist(940, t, 0.25); } },
    { z: 0.25, draw: () => { // facades in perspective
      P(poly([-200, 120, 330, 640, 330, 1080, -200, 1700]), '#120C10', null); P(poly([W + 200, 120, 750, 640, 750, 1080, W + 200, 1700]), '#140E12', null);
      // street
      P(poly([330, 1080, 750, 1080, W + 400, H + 100, -400, H + 100]), grad(1080, H, '#2A1C18', '#0A0706'), null);
      alpha(0.25, () => { for (let i = 0; i < 10; i++) { const y = 1100 + i * i * 9; line(330 - i * 70, y, 750 + i * 70, y, '#E0A070', 2); } });
      // left café front (dimming)
      P(poly([40, 640, 250, 800, 250, 1110, 40, 1240]), lerpC('#1A100C', '#C88A4A', L), '#0A0606', 6); glow(150, 960, 260, HQ.amber, 0.45 * L);
      P(poly([20, 560, 270, 740, 270, 790, 20, 620]), '#3A1A14', null); txt('CAFÉ', 150, 650, 34, lerpC('#3A2A24', '#F6D27A', L), 'Oswald', 700);
      // right café front (warm)
      P(poly([W - 40, 640, 830, 800, 830, 1110, W - 40, 1240]), lerpC('#1A100C', '#E8A050', R), '#0A0606', 6); glow(930, 960, 300, HQ.amber, 0.6 * R);
      P(poly([W - 20, 560, 810, 740, 810, 790, W - 20, 620]), '#2A1A30', null); txt('CAFÉ', 930, 650, 34, lerpC('#3A2A24', '#F6D27A', R), 'Oswald', 700);
      for (let i = 0; i < 3; i++) person(870 + i * 50, 1200 + i * 30, 0.33, { f: -1, col: '#07050A' });
    } },
    ...(o.mid || []),
    { z: 1.05, blur: 6, draw: () => { P(rr(-40, 900, 60, 1100, 6), '#060406', null); glow(-10, 880, 140, HQ.amber, 0.5); P(rr(W - 30, 1000, 60, 1000, 6), '#060406', null); } },
  ], cam);
  dust(t, 40, [100, 500, 880, 900], '255,220,170', 7);
}
function squareSet(t, d, o = {}) { // Renaissance square at dawn: arcade workshops, scaffold, trade cart
  const cam = o.cam || camAt(t, d, 1.0, 1.07, 24);
  layers([
    { z: 0.02, draw: () => { const sk = ctx.createLinearGradient(0, 0, 0, 900); sk.addColorStop(0, '#1A1430'); sk.addColorStop(0.7, '#C0644A'); sk.addColorStop(1, '#F6B46A'); fullFill('#07050A'); ctx.fillStyle = sk; ctx.fillRect(-200, -200, W + 400, 1100);
      glow(620, 860, 340, '#FFD08A', 0.6); ctx.save(); ctx.translate(-120, -40); florenceSkyline(900, '#24142A'); ctx.restore(); mist(860, t, 0.22); } },
    { z: 0.2, draw: () => { // arcade of workshops
      P(rr(-200, 720, W + 400, 520, 0), '#140C10', null);
      for (let i = 0; i < 5; i++) { const x = -40 + i * 250, lit = (o.lit || [1, 1, 1, 1, 1])[i];
        const a = new Path2D(); a.moveTo(x, 1180); a.lineTo(x, 900); a.arc(x + 90, 900, 90, Math.PI, 0); a.lineTo(x + 180, 1180); a.closePath(); P(a, lerpC('#1A100C', '#E09A50', lit), null); glow(x + 90, 1060, 150, HQ.amber, 0.45 * lit);
        person(x + 90, 1180, 0.36, { col: '#0A0608', f: i % 2 ? 1 : -1 }); }
      line(-200, 722, W + 200, 722, 'rgba(255,200,140,0.35)', 3);
      // scaffold on the right with a builder
      ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 10; [[760, 420, 760, 720], [940, 420, 940, 720], [740, 520, 960, 520], [740, 620, 960, 620], [760, 620, 940, 520]].forEach(([a, b, c, e]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, e); ctx.stroke(); });
      const hm = o.hammer || 0; person(850, 520, 0.28, { col: '#0A0608', rim: hm > 0 ? M.gold2 : null, rimA: hm });
      withT(890, 430, 0.5, -0.6 + Math.abs(Math.sin(t * 5)) * 0.9 * (hm > 0 ? 1 : 0.2), () => { P(rr(-6, -70, 12, 80, 3), '#3A2414', null); P(rr(-24, -86, 48, 24, 5), '#6A6A72', null); });
      if (hm > 0) for (let i = 0; i < 4; i++) { const f = (t * 2 + i / 4) % 1; alpha(hm * (1 - f), () => P(circ(880 + i * 8 + f * 30, 470 - f * 40, 4), M.gold2, null)); }
    } },
    ...(o.mid || []),
    { z: 0.55, draw: () => { // paving + trade cart
      P(rr(-200, 1230, W + 400, 800, 0), grad(1230, H, '#3A2418', '#0A0606'), null);
      alpha(0.2, () => { for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) P(rr(c * 120 - (r % 2) * 60 - 30, 1250 + r * r * 5 + r * 30, 110, 20 + r * 2, 4), null, '#E0A070', 2); });
      const cx = lerp(260, 440, o.cart || 0); withT(cx, 1560, 1.1, 0, () => { P(rr(-200, -150, 400, 120, 8), '#3A2414', '#120A06', 4); for (let i = 0; i < 3; i++) P(rr(-180 + i * 125, -260, 110, 110, 6), ['#6A4424', '#5A3A1E', '#7A5028'][i], '#1A0E06', 3);
        P(rr(-280, -110, 90, 14, 5), '#2A1A10', null); [-110, 110].forEach(wx => withT(wx, 0, 1, (o.cart || 0) * 9, () => { P(circ(0, 0, 60), null, '#1A0E06', 12); line(-56, 0, 56, 0, '#1A0E06', 6); line(0, -56, 0, 56, '#1A0E06', 6); })); });
      o.front && o.front(); } },
  ], cam);
  dust(t, 60, [100, 450, 880, 900]);
}
function courtSet(t, d, o = {}) { // candlelit court: throne on a dais, columns, red banners
  const cam = o.cam || camAt(t, d, 1.0, 1.06, 16);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#180A0C', '#050304')); [[120, '#3A0A0E'], [960, '#3A0A0E']].forEach(([x, c]) => { P(rr(x - 70, 160, 140, 700, 0), c, null); P(poly([x - 70, 860, x, 820, x + 70, 860]), c, null); crownIcon(x, 380, 0.5); });
      for (let i = 0; i < 4; i++) { const x = 260 + i * 187; P(rr(x - 34, 200, 68, 1000, 4), grad(0, 1, '#1E1214', '#120A0C'), null); line(x + 28, 200, x + 28, 1200, 'rgba(255,190,120,0.18)', 3); }
      glow(540, 760, 420, HQ.amber, 0.22 * flick(t)); } },
    { z: 0.3, draw: () => { // dais + throne + ruler
      P(rr(240, 1080, 600, 50, 6), '#2A1612', null); P(rr(300, 1040, 480, 44, 6), '#341C16', null); line(240, 1082, 840, 1082, 'rgba(255,200,140,0.35)', 3);
      P(new Path2D('M420 1040 L420 720 Q540 640 660 720 L660 1040 Z'), '#1A0A0C', '#8A6A30', 4);
      person(540, 1040, 0.62, { sit: true, col: '#050304', rim: M.gold2, rimA: 0.6 }); crownIcon(540, 840, 0.36);
      candleM(330, 1040, t, 0.8); candleM(750, 1040, t + 2, 0.8); } },
    ...(o.mid || []),
    { z: 1.08, blur: 6, draw: () => { P(rr(-60, 200, 150, 1800, 0), '#050304', null); P(rr(W - 90, 200, 150, 1800, 0), '#050304', null); } },
  ], cam);
  dust(t, 50, [200, 500, 680, 800]);
}
function crownIcon(x, y, s) { withT(x, y, s, 0, () => { const p = new Path2D(); p.moveTo(-60, 20); p.lineTo(-70, -40); p.lineTo(-30, -10); p.lineTo(0, -60); p.lineTo(30, -10); p.lineTo(70, -40); p.lineTo(60, 20); p.closePath(); P(p, grad(-60, 20, '#FFE39A', '#B67A1E'), '#3A2208', 3); }); }
function flatterer(x, y, s, f, t, k = 1) { // bowing courtier with a smiling mask held up
  withT(x, y, s, 0, () => { ctx.scale(f, 1); const bow = 0.25 + 0.08 * Math.sin(t * 2);
    P(rr(-40, -10, 80, 10, 4), '#050304', null);
    withT(0, -230, 1, bow, () => { P(rr(-50, 0, 100, 230, [30, 30, 8, 8]), '#060405', null); P(circ(30, -20, 42), '#060405', null); });
    line(-30, -10, -40, -240, '#060405', 34); line(30, -10, 20, -240, '#060405', 34);
    alpha(k, () => mask(110, -300, 0.55, t));
  });
}
function kitchenSet(t, d, o = {}) { // sunrise kitchen window, mug steaming on the sill
  const cam = o.cam || camAt(t, d, 1.0, 1.06, 14);
  layers([
    { z: 0.02, draw: () => { fullFill('#0A0708'); const sk = ctx.createLinearGradient(0, 260, 0, 1200); sk.addColorStop(0, '#2A2448'); sk.addColorStop(0.55, '#D06A48'); sk.addColorStop(1, '#FFC47A'); ctx.fillStyle = sk; ctx.fillRect(120, 260, 840, 940);
      glow(540, 1160, 420, '#FFD08A', 0.8); P(circ(540, 1150, 110), '#FFE2A8', null);
      ctx.fillStyle = '#1A1020'; for (let i = 0; i < 12; i++) { const x = 100 + i * 75, h = 80 + rnd(i * 3 + 2) * 260; ctx.fillRect(x, 1200 - h, 64, h); } } },
    { z: 0.15, draw: () => { P(rr(80, 230, 920, 1010, 10), null, '#120A0A', 40); line(540, 240, 540, 1220, '#120A0A', 18); line(100, 730, 980, 730, '#120A0A', 16);
      P(rr(-200, 1220, W + 400, 60, 0), '#2A1A14', null); line(-200, 1222, W + 200, 1222, 'rgba(255,210,150,0.5)', 3);
      withT(860, 1220, 0.75, 0, () => { P(rr(-60, -120, 120, 120, 18), '#C8462E', null); P(new Path2D('M60 -95 Q100 -90 96 -60 Q92 -30 60 -35'), null, '#C8462E', 14); }); steamH(860, 1110, t, 0.55, 4, 0.8);
      P(poly([140, 1220, 220, 1100, 300, 1220]), '#14301C', null); } },
    { z: 0.4, haze: 0.0, draw: () => { beam(540, 1100, 600, 540, H + 200, 1600, '255,200,140', 0.12); } },
    ...(o.mid || []),
  ], cam);
  dust(t, 50, [100, 300, 880, 1100], '255,225,180', 9);
}

// ---------- scenes ----------
DRAW.sc1 = (t, d) => { // hook: a dawn workshop; the light sweeps the benches and finds one person
  const u = lt('h1'); const kK = K('h1', 'know', 0.3), kN = K('h1', 'noticed', 0.3);
  const sx = lerp(120, 540, easeOut(seg(u, 0.2, 2.0)));
  workshopSet(t, d, { cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1150 },
    front: () => { [170, 910].forEach((x, i) => person(x, 1290, 0.7, { sit: true, f: i ? -1 : 1, col: '#070508' }));
      spotlight(sx, 1100, 0.9);
      person(540, 1300, 0.86, { sit: true, col: '#060406', rim: M.gold2, rimA: lerp(0.2, 1, seg(u, 1.4, 2.2)) });
      withT(640, 1060, 0.6, -0.4, () => toolsH(0, 0, 1, seg(u, 1.4, 2.2))); } });
  bigText("WHO'S THE MOST", W / 2, 360, 84, '#FFFFFF', seg(u, -0.2, 0.0) * (1 - kK));
  bigText('SKILFUL PERSON', W / 2, 475, 100, M.gold2, seg(u, -0.2, 0.0) * (1 - kK));
  bigText('AROUND YOU?', W / 2, 590, 84, '#FFFFFF', seg(u, -0.2, 0.0) * (1 - kK));
  if (kK > 0) { bigText('DO THEY KNOW', W / 2, 400, 96, '#FFFFFF', kK); bigText('YOU NOTICED?', W / 2, 520, 110, M.gold2, kN); }
};
DRAW.sc2 = (t, d) => { // the study: the thinker writes; chapter chip
  const kR = K('n2', 'rule', 0.4), kC = K('n2', 'chapter', 0.4);
  study(t, d, { dawn: 0.55, cam: { zoom: lerp(1.03, 1.12, ease(t / d)), px: lerp(10, -10, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.4, draw: () => thinker(380, 1150, 1.1, t, M.gold2, 0.9) }],
    desk: () => { withT(720, 1170, 0.7, 0.05, () => { P(rr(-190, -110, 380, 220, 6), grad(-110, 110, '#EEDDB8', '#CDB282'), null); alpha(0.6, () => { for (let i = 0; i < 5; i++) line(-150, -70 + i * 34, -150 + 300 * clamp(kR * 5 - i), -70 + i * 34, '#3A2A1A', 4); }); }); } });
  bigText('A RULE FOR RULERS', W / 2, 380, 76, '#FFFFFF', kR * (1 - kC * 0.0));
  chipH('The Prince · Chapter 21', kC, 500, M.gold2);
};
DRAW.sc3 = (t, d) => { // quote card over a sculptor's workshop: a half-carved block, tools, laurel above
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#140C10', '#050306')); const wx = 340, wy = 220, ww = 400, wh = 760; const win = new Path2D(); win.moveTo(wx, wy + wh); win.lineTo(wx, wy + ww / 2); win.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); win.lineTo(wx + ww, wy + wh); win.closePath();
      P(win, grad(wy, wy + wh, '#2A1E3A', '#E58A4E'), '#1A100C', 18); glow(540, 900, 300, '#FFB070', 0.4); } },
    { z: 0.3, draw: () => { beam(540, 700, 380, 540, 1700, 900, '255,190,120', 0.12);
      withT(540, 1560, 1, 0, () => { P(rr(-220, -40, 440, 80, 8), '#2A1A12', null); P(new Path2D('M-170 -40 L-160 -420 Q-120 -520 -40 -540 Q0 -620 60 -560 Q140 -520 150 -400 L170 -40 Z'), grad(-560, -40, '#D8D2C6', '#7A746A'), '#2A2420', 3);
        alpha(0.5, () => { P(ell(10, -470, 56, 70), '#F0ECE2', null); line(-60, -300, 80, -260, '#5A544C', 3); line(-90, -180, 60, -150, '#5A544C', 3); }); });
      toolsH(820, 1520, 0.9, 0.6); laurel(540, 560 - 240, 0.9, seg(t, 0.2, 1.2), t); } },
  ], camAt(t, d, 1.02, 1.1, 0));
  dust(t, 60, [200, 400, 680, 1100]);
  quoteCard2('q1', 0, 'A prince ought also to show himself a patron of ability, and to honour the proficient in every art.', ['— The Prince, Ch. 21 (tr. Marriott)'], ['patron', 'ability', 'honour', 'proficient'], { cy: 980, size: 64, in: -0.25 });
};
DRAW.sc4 = (t, d) => { // three plinths: friends / flatterers / ability; the laurel lands on the tools
  const u = lt('n3'); const kNo = K('n3', 'notice', 0.3), kF = K('n3', 'friends', 0.3), kFl = K('n3', 'flatterers', 0.3), kP = K('n3', 'people', 0.4);
  const dimF = kF, dimFl = kFl, litA = kP;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#120A0E', '#040305')); for (let i = 0; i < 3; i++) beam(200 + i * 340, -100, 80, 200 + i * 340, 1150, 360, '255,220,170', 0.12 * [1 - dimF, 1 - dimFl, 0.6 + litA][i]); } },
    { z: 0.35, draw: () => { ctx.translate(0, -190);
      plinth(200, 1180, 220, 360, 0.6 * (1 - dimF), 'FRIENDS'); alpha(1 - 0.6 * dimF, () => { person(165, 1158, 0.42, { col: '#0A0708' }); person(240, 1158, 0.4, { col: '#0A0708', hair: true, f: -1 }); });
      plinth(540, 1180, 220, 360, 0.6 * (1 - dimFl), 'FLATTERERS'); alpha(1 - 0.6 * dimFl, () => mask(540, 1020, 0.9, t));
      plinth(880, 1180, 220, 360, 0.3 + 0.7 * litA, 'ABILITY'); toolsH(880, 1150, 0.95, litA);
      [[200, dimF], [540, dimFl]].forEach(([x, k]) => { if (k > 0) { ctx.save(); ctx.strokeStyle = 'rgba(200,50,40,0.85)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 110, 1130); ctx.lineTo(x - 110 + 220 * k, 1270 - 40); ctx.stroke(); ctx.restore(); } });
      laurel(880, lerp(500, 900, easeOut(litA)), 0.75, kNo * 0.3 + litA * 0.7, t);
      if (litA > 0) for (let i = 0; i < 10; i++) { const a = i * 0.63, r = 120 + 200 * litA; alpha(1 - litA * 0.7, () => P(circ(880 + Math.cos(a) * r, 960 + Math.sin(a) * r * 0.6, 5), M.gold2, null)); } } },
    { z: 1.0, blur: 5, draw: () => { P(rr(-100, 1700, W + 200, 300, 0), '#030203', null); } },
  ], camAt(t, d, 1.0, 1.06, 20));
  dust(t, 50, [60, 500, 960, 700]);
  bigText('NOTICE WHAT', W / 2, 360, 80, '#FFFFFF', kNo * (1 - clamp(kP * 2))); bigText("HE DIDN'T SAY", W / 2, 470, 88, M.gold2, kNo * (1 - clamp(kP * 2)));
  bigText('PEOPLE WHO ARE', W / 2, 360, 80, '#FFFFFF', clamp(kP * 2 - 1)); bigText('GOOD AT IT', W / 2, 475, 104, M.gold2, K('n3', 'good', 0.3));
};
DRAW.sc5 = (t, d) => { // café: barista fixes the coffee; owner stares at his phone
  const kPic = K('n4', 'picture', 0.3), kFx = K('n4', 'fixes', 0.4), kCo = K('n4', 'complained', 0.3), kOw = K('n4', 'owner', 0.35), kNo = K('n4', 'nothing', 0.35);
  cafeSet(t, d, { cam: { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1150 },
    mid: [{ z: 0.42, draw: () => { espresso(330, 1140, 0.95, t, 0.6 + kFx);
      person(560, 1150, 0.78, { col: '#070506', hair: true, f: -1, rim: M.gold2, rimA: 0.4 + 0.5 * kFx });
      person(900, 1150, 0.7, { col: '#070506', f: -1, rim: '#8FA6D0', rimA: 0.5 * kOw }); if (kOw > 0) withT(845, 870, 0.55, 0, () => phoneM(0, 0, 1, t)); } }],
    counter: () => { cupH(560, 1250, 1.05, kFx, t); } });
  sayBubble(300, 760, kCo * (1 - kFx * 0.0) * (1 - kOw), 'TOO BITTER', '#FF7A6A', 46, true);
  if (kCo > 0 && kOw <= 0) { ctx.save(); ctx.strokeStyle = '#7EE2A0'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(170, 760); ctx.lineTo(170 + 260 * seg(lt('n4'), KW('n4', 'complained') + 0.3, KW('n4', 'about') + 0.4), 760); ctx.stroke(); ctx.restore(); }
  sayBubble(860, 690, kNo, '…', '#B8C0D0', 60);
  chipH('a small café', kPic * (1 - kFx), 225);
};
DRAW.sc6 = (t, d) => { // six months later: she walks across the street to the other café
  const u = lt('n5'); const kS = K('n5', 'six', 0.3), kM = K('n5', 'making', 0.3), kSt = K('n5', 'street', 0.3), kNo = K('n5', 'noticed', 0.35), kFor = K('n5', 'for', 0.3);
  const walk = easeOut(seg(u, KW('n5', 'making') - 0.3, KW('n5', 'street') + 0.5));
  streetSet(t, d, { left: lerp(0.7, 0.15, walk), right: 0.6 + 0.4 * walk, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1150 },
    mid: [{ z: 0.6, draw: () => { const x = lerp(230, 800, walk), y = lerp(1560, 1300, walk), s = lerp(1.0, 0.62, walk); const st = Math.sin(t * 7) * 0.03 * (walk > 0 && walk < 1 ? 1 : 0);
      withT(x, y, 1, st, () => person(0, 0, s, { col: '#060406', hair: true, f: walk < 1 ? 1 : -1, rim: M.gold2, rimA: 0.5 + 0.5 * kNo }));
      if (kFor > 0) person(930, 1240, 0.52, { col: '#060406', f: -1, rim: M.gold2, rimA: 0.8 * kFor });
      laurel(lerp(250, 790, walk), 820, 0.45, kNo, t); } }] });
  chipH('six months later', kS * (1 - kNo), 300);
  bigText('SOMEONE', W / 2, 400, 92, '#FFFFFF', kFor); bigText('NOTICED.', W / 2, 515, 116, M.gold2, kNo);
};
DRAW.sc7 = (t, d) => { // Renaissance square: build, trade, reward
  const u = lt('n6'); const kEs = K('n6', 'essence', 0.4), kB = K('n6', 'build', 0.3), kT = K('n6', 'trade', 0.3), kR = K('n6', 'reward', 0.3), kH = K('n6', 'honour', 0.35);
  squareSet(t, d, { hammer: kB, cart: seg(u, KW('n6', 'trade') - 0.2, KW('n6', 'trade') + 2.0), lit: [0.4 + 0.6 * kB, 0.5 + 0.5 * kT, 0.5 + 0.5 * kR, 0.4 + 0.6 * kH, 0.6],
    cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1100 },
    front: () => { if (kR > 0) for (let i = 0; i < 7; i++) { const f = seg(u, KW('n6', 'reward') + i * 0.1, KW('n6', 'reward') + i * 0.1 + 0.7); if (f > 0) coin(700 + (i % 3) * 40, lerp(900, 1500 - i * 8, easeIn(f)), 1.2, t * 6 + i); }
      if (kR > 0) person(740, 1640, 0.7, { col: '#060406', f: -1, rim: M.gold2, rimA: 0.9 * kR }); } });
  laurel(W / 2, 640, 0.8, kH, t);
  chipH('in essence · The Prince, Ch. 21', kEs, 300);
  bigText('BUILD', 300, 470, 90, '#FFFFFF', kB * (1 - kH)); bigText('TRADE', 760, 470, 90, '#FFFFFF', kT * (1 - kH));
  bigText('REWARD', W / 2, 1000 - 400, 100, M.gold2, kR * (1 - kH));
};
DRAW.sc8 = (t, d) => { // court of flatterers (Ch. 23) → empty "good job" vs the exact skill
  const u = lt('n7'); const kCh = K('n7', 'chapters', 0.4), kFl = K('n7', 'flatterers', 0.35), kSo = K('n7', 'so', 0.3), kG = K('n7', 'good', 0.3), kN = K('n7', 'name', 0.3), kSk = K('n7', 'skill', 0.3);
  courtSet(t, d, { cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 },
    mid: [{ z: 0.5, draw: () => { flatterer(250, 1240, 0.8, 1, t, kFl); flatterer(830, 1240, 0.8, -1, t + 1, kFl); } }] });
  if (kSo > 0) { ctx.fillStyle = `rgba(4,2,3,${0.72 * kSo})`; ctx.fillRect(0, 0, W, H); }
  chipH('The Prince, Ch. 23 · flatterers', kCh * (1 - kSo), 300);
  bigText('COURTS ARE FULL', W / 2, 430, 80, '#FFFFFF', kFl * (1 - kSo)); bigText('OF FLATTERERS', W / 2, 540, 90, '#FF6A58', kFl * (1 - kSo));
  // the empty praise, greyed and cracking
  if (kG > 0) { alpha(1 - 0.55 * kN, () => sayBubble(540, 560, kG, '"GOOD JOB!"', '#9A9AA6', 64)); crack(540, 560, kN * 0.8, 5, '#9A9AA6'); }
  if (kN > 0) { withT(W / 2, 900, back(kN), 0, () => { ctx.font = '900 52px Montserrat'; const l1 = 'YOUR COFFEE FIX', l2 = 'BROUGHT THEM BACK'; const w = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width) + 80;
      const b = new Path2D(); b.roundRect(-w / 2, -90, w, 180, 60); b.moveTo(-20, 88); b.lineTo(-50, 140); b.lineTo(20, 88); P(b, 'rgba(20,14,6,0.92)', M.gold2, 5); glow(0, 0, 360, M.gold2, 0.22);
      txt(l1, 0, -36, 52, '#FFFFFF', 'Montserrat', 900); txt(l2, 0, 34, 52, M.gold2, 'Montserrat', 900); });
    bigText('NAME THE EXACT SKILL', W / 2, 330, 70, M.gold2, kSk); }
};
DRAW.sc9 = (t, d) => { // action: sunrise kitchen; a hand types one specific sentence
  const u = lt('n8'); const kTd = K('n8', 'today', 0.3), kTm = K('n8', 'teammate', 0.3), kCl = K('n8', 'classmate', 0.3), kSi = K('n8', 'sister', 0.3), kTe = K('n8', 'tell', 0.3), kOne = K('n8', 'one', 0.3, 0.1, 1);
  const typed = seg(u, KW('n8', 'tell') - 0.1, KW('n8', 'sentence') + 0.2), send = seg(u, KW('n8', 'sentence') + 0.25, KW('n8', 'sentence') + 0.8);
  kitchenSet(t, d, { cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.75, draw: () => { const k = easeOut(seg(u, KW('n8', 'tell') - 0.6, KW('n8', 'tell'))); if (k <= 0) return; const y = lerp(2300, 1180, k); msgPhone(540, y, 0.95, t, typed, 'Your notes saved our project. Thank you.', send); hand(540, y + 460, 1.25); } }] });
  bigText('TODAY', W / 2, 330, 110, M.gold2, kTd * (1 - kTe));
  bigText('PICK ONE PERSON', W / 2, 460, 76, '#FFFFFF', K('n8', 'pick', 0.3) * (1 - kTe));
  [[260, 640, 'TEAMMATE', kTm], [800, 700, 'CLASSMATE', kCl], [540, 720, 'SISTER', kSi]].forEach(([x, y, s, k]) => chipAt2(s, x, y, k * (1 - kTe), M.gold2));
  bigText('ONE SENTENCE.', W / 2, 330, 96, M.gold2, kOne);
};
DRAW.sc10 = (t, d) => { // comment question: a backlit line-up; the light finds the one at the edge
  const u = lt('n9'); const kU = K('n9', 'underrated', 0.3), kG = K('n9', 'great', 0.3);
  layers([
    { z: 0.02, draw: () => { fullFill(grad(-200, H, '#1A1020', '#050306')); glow(540, 1100, 700, '#F2A35E', 0.35); mist(1050, t, 0.2); } },
    { z: 0.4, draw: () => { for (let i = 0; i < 6; i++) { const x = 120 + i * 168; const edge = i === 5; person(x, 1300, edge ? 0.62 : 0.66, { col: '#060406', hair: i % 2 === 0, f: edge ? -1 : 1, rim: edge ? M.gold2 : '#7A5A4A', rimA: edge ? 0.3 + 0.7 * kU : 0.35 }); }
      spotlight(960, 1100, kU); laurel(960, 620, 0.5, kG, t); } },
    { z: 0.8, draw: () => { P(rr(-200, 1300, W + 400, 700, 0), grad(1300, H, '#1A100C', '#050304'), null); line(-200, 1302, W + 200, 1302, 'rgba(255,190,130,0.35)', 3); } },
  ], camAt(t, d, 1.0, 1.07, 12));
  bigText("WHO'S UNDERRATED?", W / 2, 400, 82, M.gold2, seg(u, -0.1, 0.2));
  const kc = back(seg(u, KW('n9', 'great') - 0.2, KW('n9', 'great') + 0.3)); if (kc > 0) withT(230, 760, kc * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc11 = (t, d) => { // end card over the dawn café, laurel
  cafeSet(t + 6, d, { cam: { zoom: 1.08, px: 0, py: 0, cy: 1100 }, counter: () => cupH(540, 1250, 1.05, 1, t) });
  ctx.fillStyle = 'rgba(3,3,8,0.6)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  laurel(W / 2, 640, 1.25, k, t);
  withT(W / 2, 620, lerp(0.8, 1, k), 0, () => alpha(k, () => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('go notice someone today', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1540, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc11') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  cafeSet(2, 4, { cam: { zoom: 1.04, px: 0, py: 0, cy: 1150 }, lamp: 1,
    mid: [{ z: 0.42, draw: () => { espresso(300, 1140, 0.95, 2, 1); person(600, 1150, 0.86, { col: '#060406', hair: true, f: -1, rim: M.gold2, rimA: 1 }); glow(600, 820, 300, M.gold2, 0.25); } }],
    counter: () => cupH(600, 1250, 1.1, 1, 2) });
  laurel(600, 560, 0.5, 1, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, 520);
  vign(0.5);
  bigText('NOTICE', W / 2, 220, 150, '#FFFFFF', 1);
  bigText('THE TALENT', W / 2, 380, 124, M.gold2, 1);
  withT(W / 2, 1720, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
