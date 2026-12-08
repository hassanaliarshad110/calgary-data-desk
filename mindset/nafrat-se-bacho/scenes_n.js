// ===== "Why Nobody Takes Your 'No' Seriously" — scene set for The Prince, Ch. 19 (That One Should Avoid Being Despised and Hated)
// New for this episode: a school sports hall at dawn (high windows, slanted light beams, wood floor with court lines,
// pennants, wall clock), a team captain + seated teammates, a rolling whiteboard whose practice time is struck out
// again and again (handwritten), rubbery signposts that bend over ("every rule bends"), groan bubbles that multiply,
// a night sea with a black rock and a ship veering away (q1), a wax seal pressed on a decision (q2), a fox circling a
// steady king on a dawn chessboard, a team circle (listen first, decide once), a sunrise hilltop where a gold flag
// pole is planted and holds in the wind, a "MY WORD" signpost bending for the question, end card.
const NB = { wood1: '#5E3C1E', wood2: '#160C06', wall: '#120D16', win0: '#1A1838', win1: '#C9784A', win2: '#F6C27A' };
function wx(id, w) { const ws = LINES[id].words; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '') === w) return k; return 0; }
function chip19(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
function inEss19(k) { chip19('in essence · The Prince, Ch. 19', k); }

// ---------- sports hall ----------
function gymSet(t, d, o = {}) {
  const warm = o.warm ?? 1, cam = o.cam || camAt(t, d, 1, 1.06, 18), fy = 1080;
  layers([
    { z: 0.03, draw: () => {
      fullFill(grad(0, H, '#0E0A14', '#050408'));
      for (let i = 0; i < 5; i++) { const x = 30 + i * 214, y = 170, w = 176, h = 300;
        const sk = ctx.createLinearGradient(0, y, 0, y + h); sk.addColorStop(0, lerpC('#0A0C1C', NB.win0, warm)); sk.addColorStop(0.6, lerpC('#141428', NB.win1, warm)); sk.addColorStop(1, lerpC('#1E1A28', NB.win2, warm));
        P(rr(x, y, w, h, 6), sk, null); glow(x + w / 2, y + h, 180, '#FFB070', 0.25 * warm);
        P(rr(x - 6, y - 6, w + 12, h + 12, 8), null, '#07060A', 12); line(x + w / 2, y, x + w / 2, y + h, '#07060A', 8); line(x, y + h / 2, x + w, y + h / 2, '#07060A', 8); }
      P(rr(-100, 500, W + 200, 600, 0), grad(500, 1100, '#16101A', '#0C0810'), null);
      alpha(0.35, () => { for (let i = 0; i < 18; i++) line(-40 + i * 66, 520, -40 + i * 66, 1080, '#05040A', 4); });
      P(rr(-100, 500, W + 200, 18, 0), lerpC('#3A1414', M.red, warm * 0.8), null);
      [[90, M.red], [200, M.gold], [880, M.red], [990, M.gold]].forEach(([x, c], i) => withT(x, 520, 1, Math.sin(t * 0.9 + i) * 0.03, () => P(poly([-34, 0, 34, 0, 0, 120]), c, null)));
      if (o.clock !== false) withT(940, 640, 1, 0, () => { P(circ(0, 0, 54), '#E9E2D2', '#07060A', 8); const m = o.mins ?? (t * 0.3); line(0, 0, 0, -38, '#111', 6); withT(0, 0, 1, m, () => line(0, 0, 0, -46, M.red, 4)); P(circ(0, 0, 5), '#111', null); });
    } },
    { z: 0.14, draw: () => {
      for (let i = 0; i < 5; i++) { const x = 30 + i * 214 + 88; beam(x, 470, 170, x - 330, 1300, 520, '255,190,130', 0.085 * warm); }
      o.back && o.back();
    } },
    { z: 0.32, draw: () => {
      P(rr(-500, fy, W + 1000, H, 0), grad(fy, H, NB.wood1, NB.wood2), null);
      alpha(0.22, () => { for (let i = -14; i < 28; i++) line(540 + i * 40, fy, 540 + i * 150, H + 200, '#0C0604', 3); });
      alpha(0.6, () => { ctx.strokeStyle = '#E8D8B0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(540, fy + 330, 420, 120, 0, 0, 6.283); ctx.stroke(); line(-500, fy + 90, W + 500, fy + 90, '#E8D8B0', 5); });
      alpha(0.5 * warm, () => { for (let i = 0; i < 5; i++) { const x = 30 + i * 214 + 88 - 330; P(ell(x, fy + 260, 180, 50), 'rgba(255,190,120,0.18)', null); } });
      line(-500, fy, W + 500, fy, 'rgba(255,210,160,0.25)', 3);
    } },
    ...(o.mid || []),
    { z: 1.05, blur: 6, draw: () => { if (o.fg) o.fg(); else gymFg(t); } },
  ], cam);
  dust(t, 45, [0, 500, W, 800], '255,215,170', 6);
}
function ball(x, y, r) { glow(x, y, r * 1.6, '#FF9A50', 0.18); P(circ(x, y, r), grad(y - r, y + r, '#C8642A', '#5A2A10'), null); ctx.save(); ctx.strokeStyle = 'rgba(20,8,2,0.8)'; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke(); ctx.beginPath(); ctx.arc(x - r * 1.3, y, r * 0.95, -0.8, 0.8); ctx.stroke(); ctx.beginPath(); ctx.arc(x + r * 1.3, y, r * 0.95, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke(); ctx.restore(); alpha(0.3, () => P(ell(x - r * 0.35, y - r * 0.45, r * 0.3, r * 0.16, -0.5), '#FFE0C0', null)); }
function gymFg(t) { // blurred ball rack bottom-left, a loose ball and a water bottle bottom-right
  P(rr(-60, 1660, 360, 26, 8), '#1A1410', null); P(rr(-60, 1820, 360, 26, 8), '#1A1410', null); [-40, 280].forEach(x => P(rr(x, 1640, 22, 320, 6), '#120C08', null));
  [[20, 1610], [130, 1605], [240, 1612], [60, 1770], [175, 1768]].forEach(([x, y]) => ball(x, y, 62));
  ball(930, 1830, 96); withT(1010, 1700, 1, 0.1, () => { P(rr(-28, -110, 56, 150, 14), 'rgba(120,170,220,0.55)', null); P(rr(-18, -130, 36, 26, 6), '#1A2A3A', null); });
}
function mate(x, y, s, o = {}) { person(x, y, s, { sit: true, f: o.f || 1, col: o.col || '#07060A', rim: o.rim ?? '#FFC890', rimA: o.rimA ?? 0.6, hair: o.hair }); }
function captain(x, y, s, o = {}) { person(x, y, s, { f: o.f || 1, col: '#06050A', rim: o.rim ?? M.gold2, rimA: o.rimA ?? 0.85, hair: true });
  if (o.whistle) withT(x + 10 * s * (o.f || 1), y - 330 * s, s, 0, () => { line(0, -50, 4, 0, '#C9A24A', 3); P(rr(-6, 0, 26, 14, 5), '#D8B860', null); }); }
function benchN(x, y, s) { withT(x, y, s, 0, () => { P(rr(-300, -14, 600, 26, 6), '#2A1A10', null); line(-300, -14, 300, -14, 'rgba(255,200,150,0.35)', 3); [-260, 260].forEach(xx => P(rr(xx - 10, 10, 20, 70, 3), '#0E0806', null)); }); }
// rolling whiteboard; entries [{s, k (write 0..1), strike 0..1, col}]
function whiteboard(x, y, s, entries, o = {}) {
  withT(x, y, s, o.rot || 0, () => {
    line(-200, 200, -200, 420, '#1A1A20', 12); line(200, 200, 200, 420, '#1A1A20', 12); line(-240, 420, 240, 420, '#1A1A20', 10);
    [-230, 230].forEach(xx => P(circ(xx, 432, 12), '#0A0A0C', null));
    glow(0, 0, 360, '#FFE0B0', 0.12);
    P(rr(-280, -210, 560, 420, 10), grad(-210, 210, '#F2EEE6', '#CFC8BA'), '#2A2A30', 10);
    alpha(0.25, () => P(poly([-270, -200, -60, -200, -260, 200, -270, 200]), '#FFFFFF', null));
    txt(o.title || 'PRACTICE', 0, -150, 56, '#1E3A6A', 'Kalam', 700);
    entries.forEach((e, i) => { if (e.k <= 0) return; const yy = e.y ?? (-50 + i * 100);
      ctx.save(); ctx.beginPath(); ctx.rect(-260, yy - 60, 520 * e.k, 120); ctx.clip(); txt(e.s, 0, yy, e.size || 92, e.col || '#1A1A1A', 'Kalam', 700); ctx.restore();
      if (e.strike > 0) { ctx.save(); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-130, yy + 8); ctx.lineTo(-130 + 260 * e.strike, yy - 6); ctx.stroke(); ctx.restore(); }
      if (e.under > 0) { ctx.save(); ctx.strokeStyle = M.gold; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = M.gold2; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(-150, yy + 50); ctx.lineTo(-150 + 300 * e.under, yy + 44); ctx.stroke(); ctx.restore(); }
    });
  });
}
// rubbery signpost: bend -1..1 (positive = over to the right)
function signpost(x, y, s, label, bend, o = {}) {
  withT(x, y, s, 0, () => {
    const Lp = o.len || 520, b = bend; const ex = b * Lp * 0.78, ey = -Lp * (1 - 0.42 * b * b);
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = o.pole || '#2A2A30'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(0, -Lp * 0.55, ex, ey); ctx.stroke();
    ctx.strokeStyle = o.poleHi || 'rgba(255,210,160,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(6, 0); ctx.quadraticCurveTo(6, -Lp * 0.55, ex + 6, ey); ctx.stroke(); ctx.restore();
    P(ell(0, 4, 50, 12), 'rgba(0,0,0,0.5)', null);
    withT(ex, ey, 1, b * 1.25, () => { const w = o.w || 270, h = 120; if (o.glowC) glow(0, -h / 2, 220, o.glowC, 0.35);
      P(rr(-w / 2, -h, w, h, 18), o.fill || '#B22A22', '#F2E8D8', 7); txt(label, 0, -h / 2 + 3, o.size || 62, '#FFFFFF', 'Oswald', 700); });
  });
}
function groan(x, y, k, s = 'UGH…', size = 46, col = '#FF8A70') { sayBubble(x, y, k, s, col, size, true); }

// ---------- night sea + rock ----------
function seaSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.07, 14), hy = 980;
  layers([
    { z: 0.02, draw: () => { const g = ctx.createLinearGradient(0, -200, 0, hy); g.addColorStop(0, '#05060E'); g.addColorStop(0.7, '#141A2E'); g.addColorStop(1, '#3A2A3A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, hy + 400);
      alpha(0.8, () => { for (let i = 0; i < 80; i++) { const x = rnd(i * 5 + 2) * W, y = rnd(i * 9 + 1) * 700; ctx.fillStyle = `rgba(230,230,255,${0.3 + 0.3 * Math.sin(t * 2 + i)})`; ctx.fillRect(x, y, 2.2, 2.2); } });
      glow(820, 330, 220, '#E8E4FF', 0.35); P(circ(820, 330, 54), '#EDE8F8', null); P(circ(800, 316, 50), 'rgba(20,26,46,0.55)', null);
      cloudBank(560, 'rgba(14,16,28,0.8)', 1, t * 0.5, 5); } },
    { z: 0.2, draw: () => { P(rr(-400, hy, W + 800, H, 0), grad(hy, H, '#18203A', '#04060C'), null);
      alpha(0.5, () => { for (let r = 0; r < 26; r++) { const y = hy + Math.pow(r / 26, 1.6) * 1000; for (let i = 0; i < 10; i++) { const x = ((i * 170 + r * 53 + t * (20 + r * 3)) % (W + 400)) - 200; line(x, y, x + 40 + r * 5, y, r % 3 ? 'rgba(160,180,230,0.35)' : 'rgba(255,220,180,0.3)', 2 + r * 0.15); } } });
      beam(820, 400, 60, 820, 1400, 280, '220,220,255', 0.09); } },
    { z: 0.45, draw: () => { // ship veering away (left), small
      const k = o.veer ?? 0; withT(lerp(330, 170, k), hy + 70, 0.8, lerp(0, -0.12, k), () => { P(poly([-120, 0, 120, 0, 90, 40, -100, 40]), '#07080E', null); line(0, 0, 0, -200, '#07080E', 7); P(poly([4, -190, 4, -30, 100, -40]), '#0C0E18', null); P(poly([-4, -180, -4, -40, -90, -46]), '#0A0C14', null); glow(-60, 10, 30, '#FFC870', 0.8); }); } },
    { z: 0.7, draw: () => { // the rock
      withT(700, hy + 380, 1.25, 0, () => { const p = poly([-300, 80, -250, -60, -170, -180, -90, -230, -10, -330, 60, -250, 140, -270, 220, -120, 300, 80]); P(p, '#040408', null);
        ctx.save(); ctx.clip(p); alpha(0.7, () => { ctx.strokeStyle = M.red2; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -330); ctx.lineTo(60, -250); ctx.lineTo(140, -270); ctx.lineTo(220, -120); ctx.stroke(); }); ctx.restore();
        alpha(0.6, () => { for (let i = 0; i < 6; i++) { const ph = (t * 0.8 + i / 6) % 1; P(ell(-200 + i * 80, 70, 60 + ph * 50, 10 + ph * 6), `rgba(230,236,255,${0.4 * (1 - ph)})`, null); } }); }); } },
  ], cam);
  alpha(0.5, () => mist(hy + 60, t, 0.16, '200,210,255'));
}

// ---------- wax seal ----------
function waxSeal(x, y, s, k, t) { // k 0..1 pressed
  withT(x, y, s, 0, () => { if (k <= 0) return; const sp = back(k);
    withT(0, 0, sp, 0, () => { glow(0, 0, 200, M.red2, 0.35); const p = new Path2D(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283; const r = 120 + Math.sin(i * 2.7) * 10; i ? p.lineTo(Math.cos(a) * r, Math.sin(a) * r) : p.moveTo(Math.cos(a) * r, Math.sin(a) * r); } p.closePath();
      P(p, grad(-120, 120, '#B0261E', '#5A0E0E'), null); P(circ(0, 0, 84), null, 'rgba(40,0,0,0.6)', 6); txt('✓', 0, 6, 110, '#E8B8A0', 'Montserrat', 900); alpha(0.4, () => P(ell(-40, -50, 30, 14, -0.6), '#FFD8C8', null)); }); });
}
function stamper(x, y, s, lift) { withT(x, y - lift, s, 0, () => { P(rr(-70, -40, 140, 40, 8), '#1A0E08', null); P(rr(-30, -260, 60, 230, 20), grad(-260, 0, '#5A3A20', '#24140A'), null); P(ell(0, -270, 60, 46), '#3A2414', null); line(-26, -250, -26, -40, 'rgba(255,200,140,0.35)', 3); }); }
function decisionPaper(x, y, s, t, k = 1) { withT(x, y, s, -0.05, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-300, -360, 600, 720, 8), grad(-360, 360, '#EEDDB8', '#CDB282'), null); ctx.restore();
  txt('DECIDED', 0, -280, 64, '#3A1A0A', 'CrimsonText', 700); alpha(0.5, () => { for (let i = 0; i < 7; i++) line(-230, -180 + i * 56, lerp(-230, 230 - (i % 3) * 60, k), -180 + i * 56, '#5A3A1A', 4); }); }); }

// ---------- hilltop at sunrise ----------
function hillSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.08, 20), wind = o.wind ?? 1;
  layers([
    { z: 0.02, draw: () => dawnSkyM(t, { sun: 1, sx: 760, sy: 900 }) },
    { z: 0.12, draw: () => { alps(820, '#3A2A48', 3, 200); ctx.fillStyle = '#1C1424'; ctx.beginPath(); ctx.moveTo(-300, 1000); for (let i = 0; i <= 24; i++) ctx.lineTo(-300 + i * 70, 960 - Math.sin(i * 0.9) * 40 - rnd(i) * 30); ctx.lineTo(W + 300, 1300); ctx.lineTo(-300, 1300); ctx.closePath(); ctx.fill();
      alpha(0.7, () => { for (let i = 0; i < 40; i++) { const x = rnd(i * 4) * W, y = 990 + rnd(i * 3) * 60; ctx.fillStyle = 'rgba(255,190,110,0.7)'; ctx.fillRect(x, y, 4, 4); } }); } },
    { z: 0.35, draw: () => { const p = new Path2D(); p.moveTo(-400, 1300); p.bezierCurveTo(100, 1100, 300, 1060, 420, 1060); p.bezierCurveTo(600, 1060, 900, 1150, 1500, 1330); p.lineTo(1500, H + 300); p.lineTo(-400, H + 300); p.closePath(); P(p, grad(1060, H, '#1A1410', '#050404'), null);
      ctx.save(); ctx.clip(p); alpha(0.5, () => { glow(760, 1080, 500, '#FFB070', 0.35); }); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(255,190,120,0.55)'; ctx.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = -100 + i * 18; const yb = x < 420 ? 1300 - (x + 400) / 820 * 240 + 6 : 1066 + (x - 420) / 1080 * 260; const sw = Math.sin(t * 3 + i * 0.7) * 10 * wind + 8 * wind; ctx.beginPath(); ctx.moveTo(x, yb + 4); ctx.quadraticCurveTo(x + sw * 0.4, yb - 20, x + sw, yb - 38 - rnd(i) * 20); ctx.stroke(); } ctx.restore();
      o.onHill && o.onHill(); } },
    ...(o.mid || []),
    { z: 1.05, blur: 6, draw: () => hillFg(t, wind) },
  ], cam);
  dust(t, 40, [0, 500, W, 900], '255,220,170', 9);
}
function hillFg(t, wind) { // blurred near rocks and tall grass along the bottom
  P(poly([-80, 1960, -40, 1700, 120, 1620, 300, 1680, 380, 1960]), '#0A0807', null); P(poly([760, 1960, 820, 1760, 960, 1700, 1140, 1760, 1160, 1960]), '#0A0807', null);
  ctx.save(); ctx.strokeStyle = 'rgba(255,180,110,0.5)'; ctx.lineWidth = 7; for (let i = 0; i < 40; i++) { const x = -40 + i * 30, yb = 1920; const sw = Math.sin(t * 3 + i) * 18 * wind + 12 * wind; ctx.beginPath(); ctx.moveTo(x, yb); ctx.quadraticCurveTo(x + sw * 0.4, yb - 120, x + sw, yb - 200 - rnd(i * 3) * 160); ctx.stroke(); } ctx.restore();
}
function flagPole(x, y, s, t, plant, o = {}) { // plant 0..1 (drops in), flag flutters in wind
  withT(x, y - (1 - easeOut(plant)) * 500, s, 0, () => { if (plant <= 0) return; const Lp = 560;
    if (o.glowK) glow(0, -Lp / 2, 320, M.gold2, 0.35 * o.glowK);
    P(rr(-9, -Lp, 18, Lp, 6), grad(-Lp, 0, '#FFE39A', '#9A6A1A'), null); P(circ(0, -Lp - 8, 16), '#FFE6A0', null);
    const f = new Path2D(); f.moveTo(9, -Lp + 10); const n = 12, fw = 300, fh = 170, ampl = o.steady ? 6 : 22;
    for (let i = 0; i <= n; i++) f.lineTo(9 + fw * i / n, -Lp + 10 + Math.sin(t * 7 - i * 0.7) * ampl * i / n);
    for (let i = n; i >= 0; i--) f.lineTo(9 + fw * i / n, -Lp + 10 + fh + Math.sin(t * 7 - i * 0.7 + 0.4) * ampl * i / n);
    f.closePath(); P(f, grad(-Lp, -Lp + fh, M.red2, M.blood), null);
    ctx.save(); ctx.clip(f); txt(o.label || 'HOLD', 9 + fw / 2, -Lp + 10 + fh / 2 + 4, 70, M.gold2, 'Oswald', 700); ctx.restore();
    if (plant >= 1 && o.ring) { alpha(1 - o.ring, () => { ctx.strokeStyle = M.gold2; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 60 + o.ring * 240, 14 + o.ring * 50, 0, 0, 6.283); ctx.stroke(); }); }
  });
}

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: a "NO" signpost in the empty hall wobbles and bends over like rubber
  const u = lt('h1'); const kNo = K('h1', 'no', 0.3, 0.1, 1); const wob = seg(u, 0.4, d);
  gymSet(t, d, { warm: 0.45, clock: true, cam: { zoom: lerp(1.08, 1.0, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.6, draw: () => { glow(540, 1150, 380, '#FFE0B0', 0.18); signpost(540, 1230, 1.15, 'NO', Math.sin(t * 5.5) * 0.35 * wob + 0.55 * easeIn(seg(u, 1.4, d)), { glowC: '#FF6A50' }); } }] });
  bigText('WHY DOES NOBODY TAKE', W / 2, 330, 72, '#FFFFFF', seg(u, -0.1, 0.15));
  bigText('YOUR “NO” SERIOUSLY?', W / 2, 440, 72, M.gold2, kNo);
};
DRAW.sc2 = (t, d) => { // the captain, the board, the groans: 6:00 → 7:00 → skip it
  const u = lt('n2'); const kCap = K('n2', 'captain', 0.4), k6 = K('n2', 'six', 0.45), kG = K('n2', 'groans', 0.3), k7 = K('n2', 'seven', 0.45), kC = K('n2', 'complains', 0.3), kSk = K('n2', 'skip', 0.4);
  const s6 = seg(u, wt('n2', wx('n2', 'so')) - 0.2, wt('n2', wx('n2', 'so')) + 0.25), s7 = seg(u, wt('n2', wi('n2', 'fine')) - 0.2, wt('n2', wi('n2', 'fine')) + 0.25);
  gymSet(t, d, { warm: 0.9, mins: 1.2 + u * 0.15, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-14, 14, ease(t / d)), py: 0, cy: 1000 },
    mid: [{ z: 0.5, draw: () => { whiteboard(560, 660, 0.82, [{ s: '6:00', k: k6, strike: s6, y: -60 }, { s: '7:00', k: k7, strike: s7, y: 50 }, { s: 'skip?', k: kSk, y: 150, col: '#C0392B', size: 78 }]); } },
      { z: 0.68, draw: () => { captain(210, 1230, 1.0, { f: 1, whistle: true, rimA: 0.6 + 0.3 * kCap });
        benchN(800, 1230, 0.75); [[650, 0], [770, 1], [890, 0], [1000, 1]].forEach(([x, h], i) => mate(x, 1222, 0.72, { f: -1, hair: h, rimA: 0.45 }));
        if (kCap > 0) alpha(kCap, () => { ctx.strokeStyle = M.gold2; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(210, 1236, 110, 22, 0, 0, 6.283); ctx.stroke(); }); } }] });
  chipAt2('NEW CAPTAIN', W / 2, 300, kCap * (1 - k6));
  groan(700, 940, kG * (1 - kC * 0.6), 'UGH…'); groan(960, 930, kC, 'NAH.', 46, '#FFB080');
};
DRAW.sc3 = (t, d) => { // week three: nobody listens; then every rule bends
  const u = lt('n3'); const kW = K('n3', 'week', 0.35), kL = K('n3', 'listens', 0.35), kNot = K('n3', 'not', 0.4), kH = K('n3', "harsh", 0.3), kB = seg(u, wt('n3', wi('n3', 'every')) - 0.3, wt('n3', wi('n3', 'bends')) + 0.6);
  const sw = seg(u, wt('n3', wi('n3', 'because', 1)) - 0.25, wt('n3', wi('n3', 'because', 1)) + 0.15);
  if (sw < 1) gymSet(t, d, { warm: 0.35, mins: 3, cam: { zoom: 1.08 + 0.03 * t / d, px: 0, py: 0, cy: 1050 },
    mid: [{ z: 0.62, draw: () => { captain(330, 1230, 1.0, { f: 1, rimA: 0.5 }); sayBubble(470, 760, seg(u, 0.1, 0.4) * (1 - kL * 0.4), '6:00!', '#BBBBBB', 44);
      [[620, 0], [740, 1], [860, 0], [980, 1]].forEach(([x, h], i) => { mate(x, 1222, 0.78, { f: 1, hair: h, rimA: 0.35 }); phoneM(x + 34, 1100, 0.45, t + i, 0); }); } }] });
  if (sw > 0) alpha(sw, () => gymSet(t + 5, d, { warm: 0.5, clock: false, cam: { zoom: 1.04, px: 0, py: 0, cy: 1000 },
    mid: [{ z: 0.6, draw: () => { const lab = ['6:00', 'ON TIME', 'NO PHONES']; [300, 560, 820].forEach((x, i) => signpost(x, 1240, 0.82, lab[i], easeOut(seg(kB, i * 0.15, 0.6 + i * 0.15)) * (i % 2 ? -0.95 : 0.95) + Math.sin(t * 4 + i) * 0.05, { size: 54, w: 250 })); } }] }));
  chipAt2('WEEK 3', W / 2, 300, kW * (1 - kNot));
  if (sw < 0.5) bigText('NOT HARSH…', W / 2, 440, 92, '#FFFFFF', kH);
  if (kB > 0) bigText('EVERY RULE BENDS', W / 2, 420, 92, M.gold2, seg(kB, 0.05, 0.35));
};
DRAW.sc4 = (t, d) => { // 500 years ago: the study, the thinker writes chapter XIX
  const u = lt('n4'); const k5 = K('n4', '500', 0.35), kTrap = K('n4', 'trap', 0.35), k19 = K('n4', '19', 0.4);
  study(t, d, { dawn: 0.35, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(16, -16, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.4, draw: () => thinker(440, 1150, 1.2, t, M.gold2, 0.85) }],
    desk: () => { withT(800, 1175, 0.85, -0.08, () => { P(rr(-150, -70, 300, 140, 6), grad(-70, 70, '#EEDDB8', '#CDB282'), null); alpha(k19, () => txt('XIX', 0, 4, 84, M.red, 'CrimsonText', 700)); }); if (k19 > 0) glow(800, 1175, 200, M.gold2, 0.3 * k19); } });
  bigText('500 YEARS AGO', W / 2, 430, 96, '#FFFFFF', k5 * (1 - kTrap));
  if (kTrap > 0) bigText('THE TRAP', W / 2, 430, 110, '#FF6A50', kTrap);
  chip19('The Prince · Ch. 19', seg(u, wt('n4', wi('n4', 'chapter')) - 0.3, wt('n4', wi('n4', 'chapter'))));
};
DRAW.sc5 = (t, d) => { // quote card 1 over a night sea: the rock every ship steers clear of
  seaSet(t, d, { veer: ease(seg(t, 0, d)), cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1100 } });
  quoteCard2('q1', 0, 'It makes him contemptible to be considered fickle, frivolous… irresolute…', ['— The Prince, Ch. 19 (tr. Marriott)'], ['contemptible', 'fickle', 'irresolute'], { cy: 640, size: 70, in: -0.35 });
};
DRAW.sc6 = (t, d) => { // contempt, not hate: her words turn grey and fall to the floor
  const u = lt('n5'); const kC = K('n5', 'contempt', 0.3, 0.12), kH = K('n5', 'not', 0.3), kStop = seg(u, wt('n5', wi('n5', 'stop')) - 0.2, d);
  gymSet(t + 3, d, { warm: 0.3, mins: 4, cam: { zoom: 1.1, px: lerp(-10, 10, t / d), py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => { captain(260, 1230, 1.0, { f: 1, rimA: 0.45 });
      ['6:00', 'ON TIME', 'NO PHONES'].forEach((s, i) => { const k0 = clamp((u + 0.6 - i * 0.35) / 1.4); if (k0 <= 0) return; const fall = easeIn(clamp((kStop - i * 0.12) * 1.6));
        const x = lerp(380, 600 + i * 150, k0), y = lerp(900, 980 - i * 70, k0) + fall * (1170 - (980 - i * 70)); alpha(1 - fall * 0.5, () => withT(x, y, 1, fall * (i % 2 ? 0.9 : -0.9), () => { ctx.font = '700 40px Montserrat'; const w = ctx.measureText(s).width + 40; P(rr(-w / 2, -32, w, 64, 32), fall > 0.05 ? 'rgba(60,60,64,0.9)' : 'rgba(20,14,8,0.85)', fall > 0.05 ? '#777' : M.gold2, 3); txt(s, 0, 2, 40, fall > 0.05 ? '#999' : M.gold2, 'Montserrat', 700); })); });
      [[760, 1], [880, 0], [1000, 1]].forEach(([x, h]) => mate(x, 1222, 0.74, { f: 1, hair: h, rimA: 0.3 })); } }] });
  bigText('CONTEMPT', W / 2, 360, 110, '#FF5A48', kC);
  bigText('NOT HATE', W / 2, 490, 70, '#FFFFFF', kH);
};
DRAW.sc7 = (t, d) => { // decisions that stick: wax seal; quote card 2
  const u = lt('n6'); const kStick = seg(u, wt('n6', wi('n6', 'stick')) - 0.25, wt('n6', wi('n6', 'stick')) + 0.05), kFix = K('n6', 'fix', 0.35);
  study(t, d, { dawn: 0.5, noCandle: false, candleX: 170, cam: { zoom: 1.16, px: 0, py: 40, cy: 1250 },
    desk: () => { decisionPaper(600, 1090, 0.5, t, seg(u, 0.2, 1.4)); waxSeal(630, 1150, 0.62, kStick > 0.95 ? 1 : 0, t); if (kStick < 1) stamper(630, 1150, 0.7, 300 * (1 - easeIn(kStick))); } });
  flash(u - wt('n6', wi('n6', 'stick')) - 0.05, '255,200,160', 0.2, 0.35);
  if (act('n6', 0.05)) { bigText('HIS FIX?', W / 2, 360, 92, '#FFFFFF', kFix); bigText('DECISIONS THAT STICK', W / 2, 480, 74, M.gold2, K('n6', 'decisions', 0.35)); }
  if (act('q2', 0.7)) quoteCard2('q2', 0, '…let him show that his judgments are irrevocable…', ['— The Prince, Ch. 19 (tr. Marriott)'], ['judgments', 'irrevocable'], { cy: 640, size: 74, in: -0.45 });
};
DRAW.sc8 = (t, d) => { // nobody can fool you or get round you: a fox circles a steady king; then the groans multiply
  const u = lt('n7'); const tIf = wt('n7', wi('n7', 'if')); const sw = seg(u, tIf - 0.3, tIf + 0.05);
  if (sw < 1) { const kF = K('n7', 'fool', 0.4), kR = K('n7', 'round', 0.4); const a = clamp(u / (tIf - 0.2));
    pitchBoard(t, d, a, kF, kR); inEss19(seg(u, 0, 0.3) * (1 - sw));
    bigText("CAN'T FOOL YOU", W / 2, 430, 86, '#FFFFFF', kF * (1 - kR)); if (kR > 0) bigText('NO WAY ROUND', W / 2, 430, 92, M.gold2, kR * (1 - sw)); }
  if (sw > 0) alpha(sw, () => { const kOne = K('n7', 'groan', 0.3), kAll = K('n7', 'everyone', 0.4), kMind = K('n7', 'mind', 0.3);
    gymSet(t + 8, d, { warm: 0.4, mins: 5, cam: { zoom: lerp(1.05, 1.1, t / d), px: 0, py: 0, cy: 1050 },
      mid: [{ z: 0.55, draw: () => whiteboard(560, 660, 0.7, [{ s: '6:00', k: 1, strike: 1, y: -60 }, { s: '7:00', k: 1, strike: 1, y: 50 }, { s: '8:00?', k: kMind, strike: 0, y: 150, col: '#C0392B', size: 78 }]) },
        { z: 0.68, draw: () => { benchN(560, 1230, 0.95); [180, 330, 480, 630, 780, 930].forEach((x, i) => mate(x, 1222, 0.72, { f: i < 3 ? 1 : -1, hair: i % 2, rimA: 0.4 })); } }] });
    groan(330, 960, kOne, 'UGH…');
    [[180, 870], [480, 900], [630, 860], [780, 930], [930, 880], [260, 760], [700, 760], [880, 740]].forEach(([x, y], i) => groan(x, y, seg(kAll, i * 0.08, i * 0.08 + 0.3), i % 3 === 0 ? 'NAH.' : 'UGH…', 40)); });
};
function pitchBoard(t, d, a, kF, kR) { // dawn chessboard: steady gold king, a fox circling it
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#140E1A', '#050408')); glow(540, 700, 700, '#FFB070', 0.18); } },
    { z: 0.3, draw: () => { board(540, 880, 2000, 8, t, null, 1150); } },
    { z: 0.55, draw: () => { const ang = -1.4 + a * 4.6; const fx = 540 + Math.cos(ang) * 400, fy = 1170 + Math.sin(ang) * 150; const behind = Math.sin(ang) < 0;
      const drawFox = () => fox(fx, fy, 1.05 + 0.2 * Math.sin(ang), t, { f: Math.cos(ang + 1.57) > 0 ? -1 : 1, rimA: 0.8, eye: 0.8 });
      if (behind) drawFox();
      glow(540, 980, 320, M.gold2, 0.3); chessPiece('king', 540, 1180, 2.1, '#0A0810', M.gold2, 0.95);
      if (!behind) drawFox(); } },
  ], { zoom: lerp(1.0, 1.06, t / d), px: 0, py: 0, cy: 1100 });
  dust(t, 40, [0, 600, W, 700], '255,220,170', 7);
}
DRAW.sc9 = (t, d) => { // careful: don't be hated. firm isn't harsh. listen first, then decide once
  const u = lt('n8'); const kCare = K('n8', 'careful', 0.3), kHated = K('n8', 'hated', 0.35), kFirm = K('n8', 'firm', 0.35), kList = K('n8', 'listen', 0.35), kDec = K('n8', 'decide', 0.35), kNew = K('n8', 'new', 0.35), kGr = K('n8', 'groans', 0.35);
  const stand = seg(u, wt('n8', wi('n8', 'decide')) - 0.4, wt('n8', wi('n8', 'decide')) + 0.4);
  gymSet(t + 12, d, { warm: lerp(0.6, 1.1, t / d), mins: 6, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1050 },
    mid: [{ z: 0.5, draw: () => whiteboard(800, 760, 0.6, [{ s: '6:30', k: kDec, under: seg(u, wt('n8', wi('n8', 'once')), wt('n8', wi('n8', 'once')) + 0.6), y: 0, size: 110 }], { title: 'PRACTICE' }) },
      { z: 0.68, draw: () => { // circle of teammates; captain seated (listening), then stands
        [[160, 1, 0], [330, 1, 1], [500, -1, 0]].forEach(([x, f, h]) => mate(x, 1236, 0.7, { f, hair: h, rimA: 0.55 }));
        if (stand < 0.5) { mate(640, 1236, 0.72, { f: -1, hair: 1, rim: M.gold2, rimA: 0.8 }); if (kList > 0) alpha(kList * (1 - stand * 2), () => { ctx.strokeStyle = M.gold2; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(600, 990, 30 + i * 22 + (t * 30) % 22, 2.4, 3.9); ctx.stroke(); } }); }
        else captain(640, 1236, 0.95, { f: 1, rimA: 0.9 }); } }] });
  chip19('The Prince, Ch. 19 · don’t be hated either', kCare * (1 - kFirm), 300, M.gold);
  if (kHated > 0 && kFirm <= 0) bigText('HATED? ALSO A TRAP', W / 2, 440, 72, '#FF6A50', kHated);
  if (kFirm > 0 && kList <= 0) bigText('FIRM ≠ HARSH', W / 2, 420, 104, M.gold2, kFirm);
  if (kList > 0 && kNew <= 0) { chipAt2('1 · LISTEN', W / 2, 360, kList); chipAt2('2 · DECIDE ONCE', W / 2, 470, kDec); }
  if (kNew > 0) { chipAt2('NEW FACTS ✓', W / 2, 360, kNew, '#7EE2A0'); chipAt2('GROANS ✕', W / 2, 470, kGr, '#FF7A64'); }
};
DRAW.sc10 = (t, d) => { // action: one small call; say it once, kindly; then hold it (a flag planted on a sunrise hill)
  const u = lt('n9'); const kT = K('n9', 'time', 0.35), kP = K('n9', 'price', 0.35), kPl = K('n9', 'plan', 0.35), kSay = K('n9', 'say', 0.35), kKind = K('n9', 'kindly', 0.35), kHold = K('n9', 'hold', 0.3, 0.15);
  const plant = seg(u, wt('n9', wi('n9', 'call')) - 0.3, wt('n9', wi('n9', 'call')) + 0.3);
  hillSet(t, d, { wind: 1, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 10, t / d), py: 0, cy: 1150 },
    mid: [{ z: 0.6, draw: () => { flagPole(420, 1068, 1.0, t, plant, { label: 'HOLD', glowK: kHold, steady: kHold > 0.5, ring: kHold > 0 ? seg(u, wt('n9', wi('n9', 'hold')), wt('n9', wi('n9', 'hold')) + 0.8) : 0 });
      person(250, 1110, 0.62, { f: 1, col: '#07060A', rim: '#FFC890', rimA: 0.7, hair: true }); } }] });
  bigText('TODAY', W / 2, 300, 96, M.gold2, K('n9', 'today', 0.3) * (1 - kT));
  const ks = 1 - kSay; chipAt2('A TIME', 240, 330, kT * ks); chipAt2('A PRICE', 540, 440, kP * ks); chipAt2('A PLAN', 840, 330, kPl * ks);
  if (kSay > 0 && kHold <= 0) { bigText('SAY IT ONCE', W / 2, 330, 92, '#FFFFFF', kSay); bigText('…KINDLY', W / 2, 450, 80, M.gold2, kKind); }
  if (kHold > 0) bigText('THEN HOLD IT', W / 2, 380, 104, M.gold2, kHold);
};
DRAW.sc11 = (t, d) => { // comment question: a "MY WORD" sign leaning in the wind at sunrise
  const u = lt('n10');
  hillSet(t + 6, d, { wind: 1.4, cam: { zoom: 1.1, px: 0, py: 0, cy: 1150 },
    mid: [{ z: 0.6, draw: () => signpost(720, 1140, 0.8, 'MY WORD', 0.25 + Math.sin(t * 3) * 0.18 * seg(u, 0.2, 1.4), { fill: '#2A1A10', size: 56, glowC: M.gold2 }) }] });
  bigText('WHERE DOES YOUR WORD', W / 2, 320, 70, '#FFFFFF', seg(u, -0.05, 0.2));
  bigText('BEND TOO EASILY?', W / 2, 430, 86, M.gold2, K('n10', 'bend', 0.3));
  const kc = back(seg(u, 0.5, 0.9)); if (kc > 0) withT(250, 700, kc * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc12 = (t, d) => { // end card
  hillSet(t + 12, d, { wind: 0.6, cam: { zoom: 1.12, px: 0, py: 0, cy: 1150 }, mid: [{ z: 0.6, draw: () => flagPole(420, 1068, 1.0, t, 1, { label: 'HOLD', steady: true, glowK: 0.6 }) }] });
  ctx.fillStyle = 'rgba(3,3,8,0.62)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 620, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 880, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1010, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('one rule, every morning', W / 2, 1100, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1520, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc12') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  gymSet(2.0, 4, { warm: 0.8, clock: false, cam: { zoom: 1.02, px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.6, draw: () => { glow(640, 1150, 380, '#FFE0B0', 0.2); signpost(650, 1300, 1.15, 'NO', 0.42, { glowC: '#FF6A50' }); captain(260, 1330, 1.25, { f: 1, rimA: 0.95 }); } }] });
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, W, 760);
  vign(0.55);
  bigText('MAKE YOUR', W / 2, 320, 120, '#FFFFFF', 1);
  bigText('“NO” COUNT', W / 2, 470, 132, M.gold2, 1);
  withT(W / 2, 630, 1, 0, () => { ctx.font = '700 48px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 60; P(rr(-w / 2, -38, w, 76, 38), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 48, '#FFFFFF', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
