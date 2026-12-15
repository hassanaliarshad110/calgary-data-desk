// ===== "I Did Everything Right. Why Him?" — scene set for The Prince, Ch. 15 (tr. Marriott): how one lives vs how one ought to live
// New for this episode: an open-plan office before dawn (one desk lamp, a hero at a desk stacked with finished folders, a glass-walled
// corner office glowing warm with two figures laughing); floating stat badges; a corridor with the boss's door ajar and a brass
// "PROMOTED" nameplate gliding onto the Friday chatter; Machiavelli's study at first light; an IMAGINED city of gold floating on
// clouds above the REAL Florence in morning haze (the gap between them opening, a cloud bridge crumbling); a dawn rooftop where the
// cloud city fades and the real streets light up; the boss's desk in cut-away (the hero's report shut in a drawer, the Friday slide
// glowing on top); a one-page "what changed" sheet slid into the light; a candlelit chessboard where a red "know how to do wrong"
// piece is pushed off the board; a dawn notebook with a "should" rule and three check boxes; comment bubbles; end card over the
// real city at sunrise.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
const RC = { night0: '#070A14', night1: '#141A2C', glass: 'rgba(120,160,220,0.10)', warm: '#FFB866', warm2: '#FFD9A0', desk: '#1C1612', desk2: '#0B0907', paper: '#EFE6D2', red: '#C0392B', blue: '#5A7AB8' };

// ---------- small props ----------
function deskLamp(x, y, s, t, on = 1) { withT(x, y, s, 0, () => {
  if (on > 0) { alpha(on, () => { beam(60, -250, 70, 40, 0, 520, '255,214,150', 0.32); glow(40, -10, 300, '#FFC27A', 0.35); }); }
  P(ell(0, 0, 70, 14), '#121012', null); line(0, -4, -30, -160, '#1E1A1E', 12); line(-30, -160, 50, -250, '#1E1A1E', 12);
  P(poly([20, -280, 110, -230, 80, -205, 10, -245]), '#262026', null); if (on > 0) glow(70, -228, 40, '#FFF0C8', 0.8 * on); }); }
function folders(x, y, s, n = 5) { withT(x, y, s, 0, () => { for (let i = 0; i < n; i++) { const c = ['#C89B5E', '#A8743E', '#D8B070', '#8E5A2E'][i % 4]; P(rr(-120 + (i % 2) * 8, -i * 22 - 20, 240, 20, 3), c, 'rgba(0,0,0,0.5)', 2); P(rr(-110 + (i % 2) * 8, -i * 22 - 24, 60, 6, 2), c, null); } }); }
function monitor(x, y, s, t, o = {}) { withT(x, y, s, 0, () => { glow(0, -150, 260, o.col || '#6A9AE0', 0.22); P(rr(-170, -290, 340, 210, 10), '#0A0C12', '#2A2E38', 4); P(rr(-158, -278, 316, 186, 4), o.scr || '#16243A', null);
  if (o.chart) { for (let i = 0; i < 6; i++) { const h = 30 + i * 22 * (o.chart); P(rr(-130 + i * 46, -110 - h, 30, h, 3), i === 5 ? M.gold2 : '#4A7AC0', null); } }
  P(rr(-14, -82, 28, 60, 4), '#16181E', null); P(rr(-80, -26, 160, 16, 6), '#16181E', null); }); }
function mug(x, y, s, t, steam = 1) { withT(x, y, s, 0, () => { P(rr(-34, -70, 68, 74, 10), '#E8E2D6', null); P(new Path2D('M34 -55 Q62 -50 58 -30 Q56 -14 34 -18'), null, '#E8E2D6', 8);
  alpha(0.5 * steam, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-12 + i * 12 + Math.sin(t + i) * 6, -90 - f * 100, 8 + f * 12), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); }); }
function badge(s, x, y, k, col = M.gold2, size = 64) { if (k <= 0) return; withT(x, y, back(k), 0, () => alpha(clamp(k * 1.4), () => { ctx.font = `900 ${size}px Montserrat`; const w = ctx.measureText(s).width + 70;
  glow(0, 0, w * 0.7, col, 0.18); P(rr(-w / 2, -size * 0.85, w, size * 1.7, size * 0.85), 'rgba(8,8,14,0.78)', col, 5); txt(s, 0, 4, size, '#FFFFFF', 'Montserrat', 900); })); }
function nameplate(x, y, s, k) { if (k <= 0) return; withT(x, y, s, 0, () => alpha(k, () => { glow(0, 0, 220, M.gold2, 0.3); P(rr(-170, -46, 340, 92, 10), grad(-46, 46, '#F2D27A', '#A8782E'), '#5A3A10', 4); txt('PROMOTED', 0, 4, 52, '#2A1A08', 'Oswald', 700); })); }
function chipXY(s, x, y, k, col = M.gold) { if (k <= 0) return; alpha(k, () => { ctx.font = '600 42px CrimsonText'; const w = ctx.measureText(s).width + 52; P(rr(x - w / 2, y - 35, w, 70, 35), 'rgba(10,6,8,0.78)', col, 2); txt(s, x, y + 2, 42, M.gold2, 'CrimsonText', 600); }); }

// ---------- sets ----------
function openOffice(t, d, o = {}) { // open-plan office before dawn; glass corner office at right
  const dawn = o.dawn ?? 0.25, cam = o.cam || camAt(t, d, 1, 1.07, 24);
  layers([
    { z: 0.03, draw: () => {
      fullFill(grad(-200, H, RC.night0, '#05060A'));
      const sk = ctx.createLinearGradient(0, 160, 0, 900); sk.addColorStop(0, lerpC('#0A1020', '#22213E', dawn)); sk.addColorStop(1, lerpC('#141A30', '#C8704A', dawn));
      ctx.fillStyle = sk; ctx.fillRect(-100, 160, W + 200, 760);
      glow(300, 900, 380, '#FFB070', 0.35 * dawn);
      for (let i = 0; i < 18; i++) { const x = -80 + i * 72, h = 120 + rnd(i + 11) * 360; ctx.fillStyle = '#0A0D18'; ctx.fillRect(x, 920 - h, 64, h);
        for (let k = 0; k < 12; k++) if (rnd(i * 12 + k + 3) > 0.62) { ctx.fillStyle = 'rgba(255,205,130,0.55)'; ctx.fillRect(x + 8 + (k % 3) * 18, 920 - h + 16 + Math.floor(k / 3) * 34, 8, 12); } }
      ctx.fillStyle = '#06070C'; for (let i = 0; i < 5; i++) ctx.fillRect(-20 + i * 280, 150, 22, 780); ctx.fillRect(-100, 140, W + 200, 30); ctx.fillRect(-100, 920, W + 200, 30);
      P(rr(-100, 950, W + 200, 1100, 0), grad(950, 1500, '#10131E', '#07080C'), null);
    } },
    { z: 0.25, draw: () => { // glass corner office (right), warm light, figures
      const x0 = 600, y0 = 640, w = 440, h = 640;
      P(rr(x0, y0, w, h, 4), grad(y0, y0 + h, '#3A2A1E', '#1A120C'), null);
      glow(x0 + w / 2, y0 + h * 0.5, 380, RC.warm, 0.55 * (o.warm ?? 1));
      P(rr(x0 + 40, y0 + 120, w - 80, 220, 6), 'rgba(255,220,170,0.14)', null);
      o.inside && o.inside(x0, y0, w, h);
      P(rr(x0, y0, w, h, 4), RC.glass, '#2A3040', 6); line(x0 + w * 0.5, y0, x0 + w * 0.5, y0 + h, '#2A3040', 5);
      alpha(0.25, () => P(poly([x0 + 30, y0 + 20, x0 + 120, y0 + 20, x0 + 40, y0 + h - 20, x0 - 50 + 30, y0 + h - 20]), 'rgba(255,255,255,0.18)', null));
      P(rr(-60, 1150, W + 120, 16, 2), '#1A1E2A', null);
    } },
    ...(o.mid || []),
    { z: 0.6, draw: () => { // hero desk
      P(poly([-120, 1330, 760, 1330, 900, 1560, -260, 1560]), grad(1330, 1560, '#2A2018', '#0C0A08'), null); line(-120, 1332, 760, 1332, 'rgba(255,210,150,0.35)', 3);
      P(rr(-60, 1560, 820, 420, 0), '#08070A', null);
      monitor(470, 1330, 1.0, t, { chart: o.chart ?? 0.8 });
      folders(140, 1330, 0.95, o.nFold ?? 6);
      if (!o.noHero) person(250, 1330, 0.95, { sit: true, f: 1, col: '#050508', rim: '#FFD2A0', rimA: 0.7 });
      deskLamp(20, 1330, 1.0, t, o.lamp ?? 1);
      mug(640, 1350, 0.9, t, 0.6);
      o.desk && o.desk();
    } },
  ], cam);
  dust(t, 40, [0, 700, W, 900], '255,220,170', 7);
}
function cloudBlob(x, y, s, a = 1, col = '255,236,210') { withT(x, y, s, 0, () => alpha(a, () => { [[-160, 10, 140, 50], [-40, -20, 160, 70], [100, 0, 150, 55], [200, 20, 110, 40], [-240, 24, 100, 34]].forEach(([cx, cy, rx, ry]) => P(ell(cx, cy, rx, ry), `rgba(${col},0.85)`, null)); })); }
function cloudCity(cx, y, s, t, a = 1, crumble = 0) { // idealised city of gold on clouds: symmetric domes, spires, colonnades
  if (a <= 0) return;
  withT(cx, y + Math.sin(t * 0.8) * 8, s, 0, () => alpha(a, () => {
    glow(0, -200, 520, '#FFE2A0', 0.35);
    const g = grad(-560, 0, '#FFF2C8', '#D8A84E');
    const bld = (bx, w, h, dome) => { P(rr(bx - w / 2, -h, w, h, 4), g, null); for (let c = 0; c < 4; c++) P(rr(bx - w / 2 + 12 + c * (w - 24) / 4, -h + 30, 10, h - 40, 2), 'rgba(160,110,40,0.35)', null);
      if (dome) { P(new Path2D(`M${bx - w / 2 + 10} ${-h} Q${bx} ${-h - w * 0.9} ${bx + w / 2 - 10} ${-h} Z`), g, null); line(bx, -h - w * 0.45, bx, -h - w * 0.45 - 60, '#F6E2A0', 5); } };
    [[-300, 120, 260, 0], [-170, 100, 340, 1], [0, 200, 420, 1], [170, 100, 340, 1], [300, 120, 260, 0]].forEach(([bx, w, h, dm], i) => { if (crumble > 0) { withT(bx, 0, 1, (i - 2) * 0.12 * crumble, () => { ctx.translate(-bx, 160 * crumble * (0.5 + rnd(i))); bld(bx, w, h, dm); }); } else bld(bx, w, h, dm); });
    line(-360, -200, 360, -200, 'rgba(255,240,200,0.6)', 3);
    cloudBlob(0, 20, 1.6, 1); cloudBlob(-260, 40, 1.1, 0.9); cloudBlob(260, 36, 1.2, 0.9);
  }));
}
function realCity(y, t, dawn = 0.7, lit = 0.6) { // Florence-like real city: dome, tower, tiled roofs, smoke, lit windows
  ctx.save(); florenceSkyline(y, lerpC('#0A0608', '#3A2024', dawn * 0.6)); ctx.restore();
  for (let i = 0; i < 30; i++) { const x = rnd(i * 3 + 7) * W, yy = y - 10 - rnd(i * 5 + 2) * 50; ctx.fillStyle = `rgba(255,190,110,${lit * (0.4 + 0.4 * Math.sin(t * 1.5 + i))})`; ctx.fillRect(x, yy, 7, 10); }
  alpha(0.3, () => { for (let i = 0; i < 4; i++) { const x = 120 + i * 260, f = (t * 0.15 + i * 0.3) % 1; P(ell(x + f * 40, y - 140 - f * 160, 30 + f * 50, 18 + f * 20), 'rgba(200,180,170,0.4)', null); } });
}
function morningSky(t, o = {}) { const hz = o.hz ?? 1150; const g = ctx.createLinearGradient(0, -200, 0, hz);
  g.addColorStop(0, '#141833'); g.addColorStop(0.45, '#3A2A55'); g.addColorStop(0.8, '#C86A4E'); g.addColorStop(1, '#F6B870'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  glow(o.sx ?? 560, hz - 20, 800, '#FF9A50', 0.35); glow(o.sx ?? 560, hz - 20, 260, '#FFE0A0', 0.55); P(circ(o.sx ?? 560, hz, 70), 'rgba(255,232,180,0.95)', null);
  for (let i = 0; i < 40; i++) { const y = rnd(i * 7 + 4) * hz * 0.4; ctx.fillStyle = `rgba(255,240,230,${0.3 * (1 - y / (hz * 0.4)) * (0.5 + 0.5 * Math.sin(t * 2 + i))})`; ctx.fillRect(rnd(i * 3 + 9) * W, y, 2, 2); } }
function hillsR(y, col, seed = 1, amp = 60) { const p = new Path2D(); p.moveTo(-400, y + 40); for (let x = -400; x <= W + 400; x += 60) p.lineTo(x, y - Math.sin(x * 0.004 + seed) * amp - rnd(x + seed) * 14); p.lineTo(W + 400, H + 400); p.lineTo(-400, H + 400); p.closePath(); P(p, col, null); }
function bossDesk(t, o = {}) { // front view of the boss's desk with a cut-away drawer
  const dy = 1120;
  P(rr(60, dy, 960, 40, 6), '#2A1C12', null); line(60, dy + 2, 1020, dy + 2, 'rgba(255,210,150,0.4)', 3);
  P(rr(90, dy + 40, 900, 560, 0), grad(dy + 40, dy + 600, '#1E140C', '#0A0706'), null);
  // drawer (cut-away)
  const op = o.open || 0; const dx0 = 560, dw = 380, dh = 150, dyy = dy + 340;
  P(rr(dx0, dyy, dw, dh, 6), '#120C08', '#3A2A1A', 4);
  alpha(0.85 * (1 - op), () => { P(rr(dx0 + 10, dyy + 10, dw - 20, dh - 20, 4), 'rgba(40,30,20,0.6)', null); });
  // report inside drawer (seen through cut-away glass)
  withT(dx0 + dw / 2, dyy + dh / 2 - op * 380, 1, -op * 0.06, () => { P(rr(-130, -60, 260, 120, 6), RC.paper, '#5A4A30', 3); txt('Q3 RESULTS', 0, -20, 30, '#3A2A1A', 'Oswald', 700); line(-100, 18, 100, 18, '#8A7A60', 3); line(-100, 38, 60, 38, '#8A7A60', 3); });
  P(rr(dx0 + dw / 2 - 40, dyy + dh - 30, 80, 14, 6), '#C8A050', null);
  if (o.lock) alpha(o.lock, () => { withT(dx0 + dw / 2, dyy + dh / 2 + 6, 0.55, 0, () => { ctx.save(); ctx.strokeStyle = '#B8BCC4'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -40, 40, Math.PI, 0); ctx.stroke(); ctx.restore(); P(rr(-60, -40, 120, 96, 12), '#8A8E96', null); }); });
}
function slideTablet(x, y, s, t, k = 1) { withT(x, y, s, -0.04, () => { glow(0, 0, 300, '#9AC0FF', 0.3 * k); P(rr(-170, -110, 340, 220, 16), '#0A0C12', '#3A3E48', 4); P(rr(-156, -96, 312, 192, 8), '#1E2E4A', null);
  txt('FRIDAY UPDATE', 0, -54, 34, '#E8EEF8', 'Montserrat', 800); P(rr(-120, -20, 240, 16, 8), '#4A6A9A', null); P(rr(-120, 14, 170, 16, 8), '#4A6A9A', null); P(rr(-120, 48, 200, 16, 8), '#4A6A9A', null); }); }
function onePager(x, y, s, rot, k, t) { if (k <= 0) return; withT(x, y, s, rot, () => { glow(0, 0, 360, '#FFE2A0', 0.35 * k); P(rr(-200, -260, 400, 520, 8), RC.paper, '#5A4A30', 4);
  txt('WHAT CHANGED', 0, -200, 40, '#2A1A0A', 'Oswald', 700); line(-160, -170, 160, -170, '#8E1B1B', 4);
  txt('Delivery time', -160, -110, 32, '#3A2A1A', 'Montserrat', 700, 'left'); txt('9 days → 6', -160, -66, 44, '#8E1B1B', 'Montserrat', 900, 'left');
  txt('Complaints', -160, 0, 32, '#3A2A1A', 'Montserrat', 700, 'left'); txt('down by half', -160, 44, 40, '#8E1B1B', 'Montserrat', 900, 'left');
  for (let i = 0; i < 3; i++) line(-160, 110 + i * 34, 140 - i * 40, 110 + i * 34, '#B8A888', 4); }); }
function notebook(x, y, s, t, o = {}) { withT(x, y, s, -0.05, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; P(rr(-330, -400, 660, 800, 14), '#F2ECDC', null); ctx.restore();
  for (let i = 0; i < 16; i++) line(-300, -300 + i * 46, 300, -300 + i * 46, 'rgba(90,120,170,0.25)', 2); line(-240, -390, -240, 390, 'rgba(200,60,60,0.35)', 3);
  for (let i = 0; i < 9; i++) P(circ(-310, -340 + i * 85, 10), '#1A1410', null);
  const k1 = o.k1 || 0; if (k1 > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-230, -330, 520 * k1, 200); ctx.clip(); txt('"Good work speaks', -220, -282, 50, '#1A2A4A', 'Kalam', 700, 'left'); txt('for itself."', -220, -222, 50, '#1A2A4A', 'Kalam', 700, 'left'); ctx.restore(); }
  const marks = o.marks || [0, 0, 0];
  marks.forEach((m, i) => { const yy = -110 + i * 120; if ((o.kb || 0) > 0) alpha(o.kb, () => { P(rr(-220, yy - 36, 72, 72, 8), null, '#1A2A4A', 4); txt(['Review', 'Launch', 'Promotion'][i], -120, yy, 44, '#1A2A4A', 'Kalam', 700, 'left'); });
    if (m > 0) alpha(m, () => withT(-184, yy, lerp(1.6, 1, easeOut(m)), 0, () => { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 12; if (i === 1) { ctx.strokeStyle = '#2A8A4A'; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-6, 22); ctx.lineTo(30, -26); ctx.stroke(); } else { ctx.strokeStyle = '#C0392B'; ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(24, 24); ctx.moveTo(24, -24); ctx.lineTo(-24, 24); ctx.stroke(); } ctx.restore(); })); });
  if ((o.kq || 0) > 0) alpha(o.kq, () => txt('Did it hold?', -220, 300, 56, '#8E1B1B', 'Kalam', 700, 'left'));
}); }
function pen(x, y, s, rot) { withT(x, y, s, rot, () => { P(rr(-10, -200, 20, 200, 8), '#14161C', null); P(poly([-10, 0, 10, 0, 0, 34]), '#C8A050', null); P(rr(-10, -200, 20, 30, 6), '#C8A050', null); }); }
function bubbleR(x, y, k, s, col = '#F6F2E8', ink = '#1A1410') { if (k <= 0) return; withT(x, y, back(k) * 0.9, 0, () => alpha(clamp(k * 1.5), () => { ctx.font = '700 40px Kalam'; const w = ctx.measureText(s).width + 60;
  const b = new Path2D(); b.roundRect(-w / 2, -44, w, 88, 30); b.moveTo(-w / 2 + 40, 40); b.lineTo(-w / 2 + 30, 76); b.lineTo(-w / 2 + 76, 42); P(b, col, null); txt(s, 0, 2, 40, ink, 'Kalam', 700); })); }

// ---------- scenes ----------
DRAW.sc1 = (t, d) => { // hook: lone worker under one lamp; corner office glows, two figures laugh
  const u = lt('h1'), kR = K('h1', 'everything', 0.35), kW = K('h1', 'why', 0.35);
  openOffice(t, d, { dawn: 0.15, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(10, -20, ease(t / d)), py: 0, cy: 1250 },
    inside: (x0, y0, w, h) => { const b = Math.sin(t * 5) * 4; person(x0 + 140, y0 + h - 10 + b, 0.62, { col: '#140C08', rim: '#FFE2B0', rimA: 0.8, f: 1 }); person(x0 + 300, y0 + h - 10 - b, 0.62, { col: '#140C08', rim: '#FFE2B0', rimA: 0.8, f: -1, hair: true });
      if (kW > 0) alpha(kW, () => { txt('ha', x0 + 120, y0 + 200 - kW * 30, 40, '#FFE2B0', 'Kalam', 700); txt('ha!', x0 + 330, y0 + 170 - kW * 40, 46, '#FFE2B0', 'Kalam', 700); }); } });
  bigText('I DID EVERYTHING', W / 2, 270, 92, '#FFFFFF', seg(u, -0.1, 0.25));
  bigText('RIGHT.', W / 2, 385, 120, '#FFFFFF', kR);
  bigText('SO WHY HIM?', W / 2, 520, 110, M.gold2, kW);
};
DRAW.sc2 = (t, d) => { // the record: badges float up over the desk, chart rises on the monitor
  const u = lt('n2'), k1 = K('n2', 'three', 0.4), k2 = K('n2', 'never', 0.4), k3 = K('n2', 'best', 0.4);
  openOffice(t, d, { dawn: 0.2, chart: lerp(0.3, 1, k3), nFold: 4 + Math.round(4 * k1), cam: { zoom: lerp(1.12, 1.2, ease(t / d)), px: lerp(-30, 10, ease(t / d)), py: 40, cy: 1300 } });
  badge('3 YEARS', W / 2, 360, k1, M.gold2, 76);
  badge('NEVER LATE', W / 2, 520, k2, '#9AC0FF', 66);
  badge('#1 NUMBERS', W / 2, 680, k3, M.gold2, 72);
};
DRAW.sc3 = (t, d) => { // corridor: boss's door ajar, the Friday chatter leaning in; PROMOTED nameplate glides onto him
  const u = lt('n3'), kP = K('n3', 'promotion', 0.6), kF = K('n3', 'friday', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#0C0E18', '#040508')); for (let i = 0; i < 7; i++) { const x = 540 + (i - 3) * 340; P(rr(x - 6, 200, 12, 1300, 2), 'rgba(40,50,70,0.5)', null); } } },
    { z: 0.2, draw: () => { // far door
      const dx = 520, dy = 560, dw = 380, dh = 760; glow(dx + dw / 2, dy + dh / 2, 520, RC.warm, 0.5); P(rr(dx, dy, dw, dh, 4), grad(dy, dy + dh, '#FFD9A0', '#E09040'), null);
      P(poly([dx + dw, dy, dx + dw + 120, dy - 40, dx + dw + 120, dy + dh + 40, dx + dw, dy + dh]), '#2A1C12', null);
      beam(dx + dw / 2, dy + dh, dw, dx + dw / 2 - 100, 1900, 900, '255,200,130', 0.25);
      person(dx + 150, dy + dh - 4, 0.9, { col: '#160E08', f: 1, sit: true, hair: true });
      person(dx + 330, dy + dh + 20, 1.05, { col: '#0A0604', f: -1, rim: '#FFF0C8', rimA: 0.9 });
      if (kF > 0) alpha(kF, () => { P(rr(dx + 40, dy + 60, 150, 110, 6), '#F2ECDC', '#5A4A30', 3); txt('FRI', dx + 115, dy + 100, 40, '#C0392B', 'Oswald', 700); mug(dx + 115, dy + 160, 0.4, t, 0); });
    } },
    { z: 0.7, draw: () => { // hero in the dark foreground, holding folders
      P(rr(-100, 1600, W + 200, 400, 0), '#030304', null);
      person(170, 1900, 1.5, { col: '#030305', f: 1, rim: '#FFC890', rimA: 0.5 });
      folders(300, 1620, 0.8, 4);
    } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1200 });
  nameplate(lerp(540, 850, easeOut(kP)), lerp(380, 1180, easeOut(seg(u, KW('n3', 'promotion') + 0.2, KW('n3', 'guy') + 0.4))), lerp(1.4, 0.7, kP), kP);
  bigText('THE PROMOTION', W / 2, 270, 90, '#FFFFFF', K('n3', 'promotion', 0.4) * (1 - kF));
  bigText('THE FRIDAY CHATS', W / 2, 270, 86, M.gold2, kF);
};
DRAW.sc4 = (t, d) => { // Machiavelli's study at first light; chip with chapter
  const u = lt('n4'), kC = K('n4', 'centuries', 0.5), kP = K('n4', 'chapter', 0.5);
  study(t, d, { dawn: 0.75, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(30, -10, ease(t / d)), py: 0, cy: 1100 },
    extra: [{ z: 0.62, draw: () => thinker(520, 1150, 1.0, t, M.gold2, 0.9) }] });
  bigText('c. 1513', W / 2, 300, 120, M.gold2, kC);
  chipXY('The Prince · Chapter 15', W / 2, 450, kP);
};
DRAW.sc5 = (t, d) => { // imagined city of gold on clouds above the real Florence
  const u = lt('n5'), kI = K('n5', 'pictured', 0.8), kR = K('n5', 'real', 0.5);
  layers([
    { z: 0.03, draw: () => morningSky(t, { hz: 1350, sx: 760 }) },
    { z: 0.15, draw: () => cloudCity(540, 860, 0.95, t, kI * (1 - 0.6 * kR)) },
    { z: 0.35, haze: 0.04, draw: () => { hillsR(1360, '#2A1A28', 2, 50); } },
    { z: 0.55, draw: () => { realCity(1470, t, 0.6 + 0.4 * kR, 0.4 + 0.6 * kR); hillsR(1560, '#0A0608', 5, 30); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: lerp(-30, 30, ease(t / d)), cy: 1100 });
  chipXY('in essence · The Prince, Ch. 15', W / 2, 270, seg(u, 0, 0.4));
  if (kI > 0) alpha(kI * (1 - kR), () => bigText('IMAGINED', W / 2, 1000, 70, '#FFF2C8', 1, 'Oswald', 700));
  bigText('REAL', W / 2, 1160, 110, '#FFFFFF', kR);
};
DRAW.sc6 = (t, d) => { // q1: the gap opens between the cloud city and the real one
  const u = lt('q1'), gap = easeOut(seg(u, 0.3, LINES.q1.dur));
  layers([
    { z: 0.03, draw: () => morningSky(t + 3, { hz: 1450, sx: 360 }) },
    { z: 0.12, draw: () => cloudCity(540, lerp(980, 640, gap), 0.8, t, 0.75) },
    { z: 0.5, draw: () => { realCity(1600, t, 0.8, 0.8); hillsR(1680, '#0A0608', 5, 30); } },
  ], { zoom: lerp(1.04, 1.0, ease(t / d)), px: 0, py: 0, cy: 1100 });
  if (gap > 0.2) alpha(seg(gap, 0.2, 0.6), () => { ctx.save(); ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(246,210,122,0.8)'; ctx.lineWidth = 5; line(960, lerp(980, 640, gap) + 40, 960, 1450, 'rgba(246,210,122,0.8)', 5); ctx.restore(); txt('THE GAP', 900, lerp(1210, 1050, gap), 44, M.gold2, 'Oswald', 700, 'right'); });
  quoteCard2('q1', 0, '…how one lives is so far distant from how one ought to live…', ['— The Prince, Ch. 15 (tr. Marriott)'], ['lives', 'distant', 'ought'], { cy: 640, size: 74, in: -0.35 });
};
DRAW.sc7 = (t, d) => { // n6 + q2: a cloud bridge to the imagined city crumbles; the price
  const u6 = lt('n6'), uq = lt('q2'), kP = K('n6', 'price', 0.4), cr = easeOut(seg(uq, wt('q2', 12) - 0.2, wt('q2', 15) + 0.4));
  layers([
    { z: 0.03, draw: () => { morningSky(t + 6, { hz: 1500, sx: 820 }); ctx.fillStyle = 'rgba(20,6,10,0.35)'; ctx.fillRect(0, 0, W, H); } },
    { z: 0.14, draw: () => cloudCity(700, 640, 0.6, t, 0.8, cr) },
    { z: 0.35, draw: () => { // bridge of cloud planks from the cliff to the city
      for (let i = 0; i < 12; i++) { const x = 120 + i * 50, y = 1420 - i * 52; const fall = seg(cr, i * 0.05, 0.4 + i * 0.05); withT(x, y + fall * 600, 1, fall * (i % 2 ? 0.6 : -0.5), () => alpha(1 - fall, () => P(rr(-30, -10, 60, 20, 6), '#E8D8B8', null))); } } },
    { z: 0.6, draw: () => { hillsR(1500, '#0A0608', 3, 20); P(poly([-100, 1480, 220, 1440, 260, 1520, 300, 2000, -100, 2000]), '#06040A', null); person(150, 1470, 0.7, { col: '#030204', f: 1, rim: '#FF9A6A', rimA: 0.8 }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 });
  bigText('THE PRICE', W / 2, 330, 110, '#FF7A68', kP * (1 - seg(uq, -0.5, -0.1)));
  quoteCard2('q2', 0, '…he who neglects what is done for what ought to be done, sooner effects his ruin than his preservation…', ['— The Prince, Ch. 15 (tr. Marriott)'], ['neglects', 'done', 'ruin'], { cy: 660, size: 62, in: -0.3 });
};
DRAW.sc8 = (t, d) => { // rooftop at dawn: the cloud city fades, the real streets light up
  const u = lt('n7'), kW = K('n7', 'wish', 0.6), kR = K('n7', 'real', 0.5);
  layers([
    { z: 0.03, draw: () => morningSky(t + 2, { hz: 1250, sx: 540 }) },
    { z: 0.1, draw: () => cloudCity(540, 620, 0.7, t, 0.7 * (1 - kR)) },
    { z: 0.3, draw: () => { realCity(1300, t, 0.9, 0.3 + 0.7 * kR); } },
    { z: 0.5, draw: () => { P(rr(-100, 1500, W + 200, 600, 0), '#07050A', null); line(-100, 1500, W + 100, 1500, 'rgba(255,190,130,0.45)', 3); for (let i = 0; i < 7; i++) P(rr(i * 170, 1460, 14, 40, 2), '#07050A', null); } },
    { z: 0.75, draw: () => person(760, 1640, 1.1, { col: '#030205', f: -1, rim: '#FFC890', rimA: 0.9, hair: true }) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(20, -20, ease(t / d)), py: 0, cy: 1300 });
  chipXY('in plain words', W / 2, 270, seg(u, 0, 0.4));
  bigText('THE REAL ONE', W / 2, 420, 104, '#FFFFFF', kR);
  bigText('DECIDES', W / 2, 540, 120, M.gold2, K('n7', 'decides', 0.4));
};
DRAW.sc9 = (t, d) => { // boss's desk: Friday slide glowing on top, the hero's report locked in a drawer
  const u = lt('n8'), kS = K('n8', 'boss', 0.5), kN = K('n8', 'never', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1210', '#060405')); glow(540, 800, 700, RC.warm, 0.25); P(rr(140, 260, 800, 600, 8), grad(260, 860, '#2A2030', '#1A1420'), null); glow(540, 520, 300, '#FFB070', 0.25); } },
    { z: 0.3, draw: () => person(540, 1130, 1.15, { sit: true, col: '#0A0606', rim: '#FFD2A0', rimA: 0.6, hair: true }) },
    { z: 0.55, draw: () => { bossDesk(t, { lock: kN }); slideTablet(330, 1040, 1.0, t, kS); mug(860, 1120, 0.9, t, 0.4); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1200 });
  bigText("SHE CAN'T FIGHT", W / 2, 300, 92, '#FFFFFF', kS);
  bigText('FOR WHAT SHE CAN\'T SEE', W / 2, 420, 58, M.gold2, kN);
};
DRAW.sc10 = (t, d) => { // the report leaves the drawer: a one-page "what changed" sheet slides into the light
  const u = lt('n9'), kV = K('n9', 'visible', 0.6), kC = K('n9', 'changed', 0.5), op = easeOut(seg(u, KW('n9', 'visible') - 0.4, KW('n9', 'visible') + 0.4));
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1210', '#060405')); glow(540, 800, 700, RC.warm, 0.25 + 0.2 * op); P(rr(140, 260, 800, 600, 8), grad(260, 860, '#2A2030', '#1A1420'), null); } },
    { z: 0.3, draw: () => person(540, 1130, 1.15, { sit: true, col: '#0A0606', rim: '#FFD2A0', rimA: 0.6 + 0.3 * op, hair: true }) },
    { z: 0.55, draw: () => { bossDesk(t, { open: op }); slideTablet(250, 1060, 0.8, t, 0.3); } },
    { z: 0.7, draw: () => { onePager(lerp(760, 560, op), lerp(1500, 1000, op), lerp(0.6, 0.95, op), lerp(0.2, -0.04, op), seg(u, KW('n9', 'visible') - 0.5, KW('n9', 'visible')), t); if (kC > 0) spotlight(560, 1260, kC); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('NOT THE FRIDAY GUY', W / 2, 300, 78, '#FFFFFF', K('n9', 'friday', 0.4) * (1 - kV));
  bigText('MAKE IT VISIBLE', W / 2, 300, 96, M.gold2, kV);
};
DRAW.sc11 = (t, d) => { // twist: candlelit chessboard; a red "do wrong" piece is pushed off; see clearly, play clean
  const u = lt('n10'), kN = K('n10', 'next', 0.5), kW = K('n10', 'wrong', 0.4), kS = K('n10', 'stop', 0.5), kG = K('n10', 'see', 0.5), kC = K('n10', 'clean', 0.4);
  const push = easeOut(seg(u, KW('n10', 'stop') - 0.1, KW('n10', 'stop') + 0.6));
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#140A0C', '#040305')); glow(540, 1100, 700, '#FF9A40', 0.18 * flick(t)); } },
    { z: 0.25, draw: () => { fox(200, 1060, 0.55, t, { f: 1 }); alpha(0.6, () => lion(980, 1080, 0.5, t, { f: -1 })); } },
    { z: 0.5, draw: () => { board(540, 1180, 1000, 8, t, kG > 0 ? [5, 3] : null, 520);
      chessPiece('king', 360, 1560, 1.0, '#0B0A0E', M.gold, 0.8); chessPiece('pawn', 480, 1460, 0.9, '#0B0A0E', M.gold, 0.7); chessPiece('queen', 700, 1600, 1.05, '#0B0A0E', M.gold2, 0.9 * (0.5 + kC));
      const rx = lerp(620, 1200, push), ry = lerp(1420, 1700, push); withT(rx, ry, 1, push * 1.4, () => { chessPiece('pawn', 0, 0, 0.95, '#5A0E0E', '#FF6A50', 0.9 * kW); }); } },
    { z: 0.8, draw: () => { candleM(120, 1900, t, 1.5, 120); candleM(980, 1940, t + 1, 1.3, 100); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1300 });
  chipXY('next sentence · Ch. 15 (tr. Marriott)', W / 2, 270, kN * (1 - kG));
  if (kW > 0) alpha(kW * (1 - kS), () => { ctx.font = '700 66px CrimsonText'; const s = '“…to know how to do wrong…”'; const w = ctx.measureText(s).width + 60; P(rr(W / 2 - w / 2, 350, w, 100, 14), 'rgba(90,14,14,0.85)', '#FF6A50', 3); txt(s, W / 2, 402, 66, '#FFE2D8', 'CrimsonText', 700); });
  bigText('I STOP THERE.', W / 2, 410, 100, '#FF7A68', kS * (1 - kG));
  bigText('SEE IT CLEARLY', W / 2, 330, 92, '#FFFFFF', kG);
  bigText('PLAY IT CLEAN', W / 2, 450, 100, M.gold2, kC);
};
DRAW.sc12 = (t, d) => { // action: dawn notebook, the "should" rule, three checks
  const u = lt('n11'), kT = K('n11', 'today', 0.4), k1 = seg(u, KW('n11', 'good') - 0.2, KW('n11', 'itself') + 0.3), kb = K('n11', 'check', 0.5);
  const m = [K('n11', 'last', 0.3), K('n11', 'three', 0.3), K('n11', 'times', 0.3)], kq = K('n11', 'did', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1A14', '#0C0806')); beam(1000, -100, 300, 600, 1800, 1100, '255,200,140', 0.2); glow(860, 300, 500, '#FFC27A', 0.3); } },
    { z: 0.45, draw: () => { P(rr(-100, 500, W + 200, 1500, 0), grad(500, 1900, '#3A2618', '#140C08'), null); notebook(520, 900, 0.95, t, { k1, kb, marks: m, kq }); mug(930, 1560, 1.3, t, 1); } },
    { z: 0.7, draw: () => pen(lerp(700, 830, k1) + Math.sin(t * 10) * 4 * (k1 > 0 && k1 < 1), lerp(760, 830, k1), 1.2, 0.6) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('TODAY', W / 2, 300, 120, M.gold2, kT);
};
DRAW.sc13 = (t, d) => { // comment question: "should" rules rise as bubbles
  const u = lt('n12'), kW = K('n12', 'which', 0.4), kC = K('n12', 'comments', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1020', '#06040A')); glow(540, 1000, 700, '#6A3A8A', 0.25); } },
    { z: 0.5, draw: () => { const S = ['"Loyalty gets noticed"', '"Grades are enough"', '"Just be patient"', '"Talent wins"', '"Keep your head down"'];
      S.forEach((s, i) => { const f = seg(u, 0.2 + i * 0.25, 0.9 + i * 0.25); bubbleR(i % 2 ? 640 : 430, 1180 - i * 125 - easeOut(f) * 60, f, s, i % 2 ? M.gold2 : '#F6F2E8'); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('WHICH "SHOULD" RULE', W / 2, 330, 84, '#FFFFFF', kW); bigText('COST YOU THE MOST?', W / 2, 450, 78, M.gold2, kW);
  
};
DRAW.sc14 = (t, d) => { // end card over the real city at sunrise
  layers([
    { z: 0.03, draw: () => morningSky(t, { hz: 1500, sx: 540 }) },
    { z: 0.4, draw: () => { realCity(1640, t, 1, 0.8); hillsR(1700, '#0A0608', 4, 20); } },
  ], { zoom: lerp(1.02, 1.07, ease(t / d)), px: 0, py: 0, cy: 1400 });
  ctx.fillStyle = 'rgba(3,3,8,0.38)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 520, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 760, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 890, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.4, 0.8), () => txt('see it straight', W / 2, 990, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1130, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  const endCard = s.id === 'sc14';
  if (!endCard) { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; const t = 1.2;
  layers([
    { z: 0.03, draw: () => morningSky(t, { hz: 1350, sx: 780 }) },
    { z: 0.12, draw: () => cloudCity(560, 980, 0.75, t, 0.8) },
    { z: 0.4, draw: () => { realCity(1500, t, 0.9, 0.8); hillsR(1560, '#0A0608', 5, 30); } },
    { z: 0.8, draw: () => { P(rr(-100, 1640, W + 200, 400, 0), '#050306', null); person(300, 1900, 1.2, { col: '#030205', f: 1, rim: '#FFC890', rimA: 0.9 }); } },
  ], { zoom: 1.02, px: 0, py: 0, cy: 1200 });
  { const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(0,0,0,0.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 800); }
  vign(0.5);
  bigText('SEE THE', W / 2, 250, 150, '#FFFFFF', 1);
  bigText('REAL', W / 2, 420, 190, M.gold2, 1);
  bigText('GAME', W / 2, 590, 170, '#FFFFFF', 1);
  withT(W / 2, 1790, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
