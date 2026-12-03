// ===== "I Died as a Mineral" — Rumi's Voice (Masnavi Book III, Story XVII, the Vakil of Bokhara, tr. Whinfield 1898)
// Evening Short (moonlit night → dawn). New for this episode: a ladder of forms on a dune ridge (teal crystal that cracks,
// a sprout that becomes a sapling, a gazelle, a standing human) each dissolving into gold dust as the next rises; the
// younger selves (child, teen) walking behind an adult and turning to dust; a textbook "evolution chart" that is struck out
// and lifts into stars; a student's desk where an "I'M BAD AT MATHS" note crumbles and a bridge blueprint draws itself;
// the runaway steward crossing toward the Kuhistan mountains under ten turning moons, then walking back to the lantern-lit
// walls of Bokhara where the gate opens in gold; a dawn road with the next self waiting; a notebook label crossed out.
const MN = { teal: '#3FA7A8', teal2: '#7FE0DC', tealD: '#0E3C44', gold: '#F6D27A', gold2: '#C9962E', blue: '#0A1A34', night: '#030714', parch: '#EADBB8', red: '#C0392B' };

// ---------- helpers
function ndust(x, y, w, h, k, seed = 1, col = '246,210,122', n = 46) { // a shape dissolving upward into motes (k 0..1)
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const r1 = rnd(i + seed * 17), r2 = rnd(i * 3 + seed), r3 = rnd(i * 7 + seed * 5);
    const px = x + (r1 - 0.5) * w + (r3 - 0.4) * 220 * k, py = y - r2 * h - 380 * k * (0.35 + r2);
    ctx.fillStyle = `rgba(${col},${(1 - k) * (0.5 + 0.5 * r3)})`; ctx.beginPath(); ctx.arc(px, py, 2 + r3 * 4, 0, 6.283); ctx.fill(); } }
function crystal(x, y, s, t, o = {}) { // teal mineral cluster on the sand; o.crack 0..1, o.lit
  const lit = o.lit ?? 1;
  withT(x, y, s, 0, () => {
    glow(0, -60, 260, MN.teal, 0.35 * lit); glow(0, -60, 110, MN.teal2, 0.35 * lit * (0.8 + 0.2 * Math.sin(t * 3)));
    const shards = [[-70, 0, -100, -120, -40, -150, -20, 0], [-30, 0, -40, -210, 10, -250, 40, -190, 30, 0], [20, 0, 70, -150, 110, -130, 80, 0], [-110, 0, -130, -60, -90, -70, -70, 0]];
    shards.forEach((p, i) => { const g = ctx.createLinearGradient(-100, -250, 100, 0); g.addColorStop(0, lit > 0.5 ? '#BFFFF8' : '#5AA8A4'); g.addColorStop(0.5, '#2A8A90'); g.addColorStop(1, '#06262C'); P(poly(p), g, 'rgba(190,255,250,0.6)', 2); });
    alpha(0.5 * lit, () => { line(-20, -40, -2, -230, 'rgba(255,255,255,0.8)', 3); line(76, -20, 96, -128, 'rgba(255,255,255,0.6)', 2); });
    if (o.crack > 0) crack(0, -110, o.crack, 4, '#FFE6A0');
  });
}
function sprout(x, y, s, g, t, o = {}) { // grows g 0..1 (sprout → sapling); rim-lit leaves
  if (g <= 0) return;
  withT(x, y, s, Math.sin(t * 1.3) * 0.02, () => {
    const h = 40 + 320 * g; ctx.strokeStyle = o.col || '#0B2A22'; ctx.lineCap = 'round'; ctx.lineWidth = 6 + 12 * g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -h * 0.4, 20, -h * 0.7, 0, -h); ctx.stroke();
    const leaves = Math.floor(2 + g * 8);
    for (let i = 0; i < leaves; i++) { const ly = -h * (0.35 + 0.65 * i / Math.max(1, leaves - 1)), d = i % 2 ? 1 : -1, sz = (24 + 46 * g) * (1 - 0.3 * i / leaves) * clamp(g * 3 - i * 0.2);
      if (sz <= 0) continue; const lf = new Path2D(); lf.moveTo(0, ly); lf.quadraticCurveTo(d * sz * 0.9, ly - sz * 0.9, d * sz * 1.8, ly - sz * 0.25); lf.quadraticCurveTo(d * sz * 0.9, ly + sz * 0.2, 0, ly); P(lf, o.leaf || '#1E7A52', o.rim || 'rgba(170,255,210,0.7)', 2); }
    if (o.glowA) glow(0, -h * 0.6, 160, '#7FE0A0', o.glowA);
  });
}
function gazelle(x, y, s, t, o = {}) { // stylised silhouette facing right, feet at y
  withT(x, y, s, 0, () => { if (o.f === -1) ctx.scale(-1, 1);
    const run = o.run || 0, ph = t * 9; const col = o.col || '#03050B';
    const legs = [[-70, 0], [-45, 2.2], [60, 1.1], [85, 3.1]];
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 12;
    legs.forEach(([lx, p]) => { const a = run * Math.sin(ph + p) * 0.5; ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + Math.sin(a) * 70, -75); ctx.lineTo(lx + Math.sin(a * 1.4) * 80, 0); ctx.stroke(); });
    const b = new Path2D(); b.ellipse(0, -175, 120, 48, -0.05, 0, 6.283); P(b, col, null);
    const nk = new Path2D(); nk.moveTo(80, -200); nk.quadraticCurveTo(120, -260, 140, -320); nk.lineTo(170, -310); nk.quadraticCurveTo(150, -250, 115, -165); nk.closePath(); P(nk, col, null);
    P(ell(162, -322, 34, 20, 0.35), col, null);
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(150, -338); ctx.quadraticCurveTo(140, -400, 110, -440); ctx.stroke(); ctx.beginPath(); ctx.moveTo(165, -338); ctx.quadraticCurveTo(165, -400, 140, -446); ctx.stroke();
    P(ell(-122, -190, 16, 10, -0.6), col, null);
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(2, -178, 120, 48, -0.05, -1.6, 0.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(140, -320); ctx.quadraticCurveTo(122, -258, 84, -205); ctx.stroke(); ctx.restore(); }
  });
}
function self(x, y, s, o = {}) { person(x, y, s, { col: o.col || '#03050B', rim: o.rim ?? MN.teal2, rimA: o.rimA ?? 0.75, hair: o.hair, f: o.f }); }
function chestLight(x, y, r, k, t) { if (k <= 0) return; glow(x, y, r * 3, '#FFE2A0', 0.35 * k); glow(x, y, r, '#FFF6DA', 0.8 * k * (0.85 + 0.15 * Math.sin(t * 4))); }
function moonPhase(x, y, r, ph) { // ph 0..1 (0 new, 0.5 full)
  P(circ(x, y, r), 'rgba(20,30,50,0.9)', 'rgba(200,220,255,0.25)', 2);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.clip(); const off = Math.cos(ph * 6.283) * r * 2; P(circ(x + off, y, r), '#F4EBCB', null); ctx.restore(); }
function mountainsK(y, col, seed, h = 380, rim = null) { const p = new Path2D(); p.moveTo(-300, H + 400); p.lineTo(-300, y);
  for (let i = 0; i <= 14; i++) { const x = -300 + i * 120; p.lineTo(x + 60, y - h * (0.4 + rnd(i + seed) * 0.6)); p.lineTo(x + 120, y - h * 0.15 * rnd(i * 3 + seed)); }
  p.lineTo(W + 400, H + 400); p.closePath(); P(p, col, null); if (rim) { ctx.save(); ctx.clip(p); ctx.strokeStyle = rim; ctx.lineWidth = 6; ctx.stroke(p); ctx.restore(); } }
function bokhara(x, y, s, warm = 1, gate = 0) { // walled town: flat roofs, crenellated wall, a gate (no religious buildings)
  withT(x, y, s, 0, () => {
    glow(0, -120, 700, '#FFB45A', 0.28 * warm);
    ctx.fillStyle = '#050810'; for (let i = 0; i < 11; i++) { const bx = -520 + i * 95, bh = 120 + rnd(i + 31) * 170; ctx.fillRect(bx, -bh - 90, 88, bh + 90);
      for (let k = 0; k < 3; k++) if (rnd(i * 4 + k) > 0.4) P(rr(bx + 14 + k * 24, -bh - 50 + rnd(i + k) * 60, 12, 18, 4), `rgba(255,190,100,${0.85 * warm})`, null); }
    P(rr(-560, -110, 1120, 110, 0), '#070A14', null); for (let i = 0; i < 28; i++) P(rr(-560 + i * 40, -132, 24, 26, 2), '#070A14', null);
    // gate
    P(rr(-90, -190, 180, 190, [90, 90, 0, 0]), '#070A14', null);
    const go = gate; const gw = 110; P(rr(-gw / 2, -150, gw, 150, [55, 55, 0, 0]), `rgba(255,${180 + 50 * go},${90 + 80 * go},${0.35 + 0.65 * Math.max(warm * 0.4, go)})`, null);
    if (go > 0) { glow(0, -70, 420 * go, '#FFD890', 0.6 * go); beam(0, -80, 60, 0, 600, 600 * go, '255,220,150', 0.35 * go); }
    [[-300, -140], [300, -140]].forEach(([lx, ly]) => lantern(lx, ly, 0.45, GT, 30));
  });
}
function roadP(t, o = {}) { // perspective road to the horizon at hy
  const hy = o.hy ?? 1000, top = 30, bot = 900; const p = new Path2D(); p.moveTo(W / 2 - top / 2, hy); p.lineTo(W / 2 + top / 2, hy); p.lineTo(W / 2 + bot / 2 + 200, H + 50); p.lineTo(W / 2 - bot / 2 - 200, H + 50); p.closePath();
  P(p, grad(hy, H, '#5A4A5A', '#140C14'), null);
  for (let i = 0; i < 14; i++) { const k = ((i + t * 0.9) % 14) / 14; const yy = hy + Math.pow(k, 2.2) * (H - hy + 60); const w = lerp(2, 16, k); P(rr(W / 2 - w / 2, yy, w, lerp(6, 70, k), 2), `rgba(255,220,160,${0.2 + 0.5 * k})`, null); }
}
function notePage(x, y, s, rot, fn) { withT(x, y, s, rot, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 36; ctx.shadowOffsetY = 16; P(rr(-400, -330, 800, 660, 10), '#EFE3C6', null); ctx.restore();
  for (let i = 0; i < 9; i++) line(-360, -230 + i * 66, 360, -230 + i * 66, 'rgba(60,90,140,0.25)', 2); line(-300, -320, -300, 320, 'rgba(190,60,60,0.35)', 3); fn(); }); }
function inkLine(s, x, y, size, k, col = '#1A2A4A', font = 'Kalam') { if (k <= 0) return; ctx.save(); ctx.font = `700 ${size}px ${font}`; const w = ctx.measureText(s).width; ctx.beginPath(); ctx.rect(x - 4, y - size, w * clamp(k) + 8, size * 2); ctx.clip(); txt(s, x, y, size, col, font, 700, 'left'); ctx.restore(); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK — child, teen and adult walk the moonlit ridge; the younger selves turn to gold dust
  const u = lt('h1'); const kL = seg(u, wt('h1', 8) - 0.35, wt('h1', 8) + 0.9);
  const cam = { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(-20, 20, t / d), py: 0, cy: 1150 };
  const walk = t * 60;
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 860, my: 720, mr: 95 }) },
    { z: 0.16, draw: () => dunes(1220, 50, '#0A1A34', 1.2, 'rgba(160,200,240,0.28)') },
    { z: 0.4, draw: () => { dunes(1460, 60, '#050C1C', 2.6, 'rgba(200,225,255,0.4)');
      const yR = 1430; const xs = [250 + walk, 470 + walk, 720 + walk];
      alpha(1 - kL, () => self(xs[0], yR, 0.42, { hair: 1 })); ndust(xs[0], yR - 90, 70, 180, kL, 1);
      alpha(1 - seg(kL, 0.15, 1), () => self(xs[1], yR, 0.62, {})); ndust(xs[1], yR - 140, 90, 260, seg(kL, 0.15, 1), 2);
      self(xs[2], yR, 0.82, { rim: '#F6D27A', rimA: 0.85 }); } },
    { z: 0.75, draw: () => dunes(1720, 90, '#02050C', 4.4) },
  ], cam);
  dust(t, 50, [0, 300, W, 1300], '190,215,255', 2);
  const k1 = seg(u, 0, 0.12);
  bigText('GROWING UP', W / 2, 300, 120, '#FFFFFF', k1);
  bigText('= LOSING?', W / 2, 440, 130, MN.gold, kin('h1', 8, 0.15, 0.25));
};
DRAW.sc2 = (t, d) => { // Rumi's Masnavi: an open book by a lantern on the dune, a whirling silhouette far off under the moon
  const u = lt('n2');
  desert(t, d, { mx: 300, my: 430, mr: 90,
    mid: [{ z: 0.45, draw: () => whirler(820, 1330, 0.42, t, t * 2.4, MN.teal2, 0.8) }],
    near: () => { book(470, 1610, 1.25, t); for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); alpha(1 - k, () => P(ell(470 + (i - 1) * 60, 1540 - k * 300, 6, 9), 'rgba(246,210,122,0.8)', null)); }
      lantern(250, 1560, 0.75, t, 10); } });
  chipAt('Rumi · Masnavi, Book III', 300, seg(u, 0.05, 0.35), MN.teal);
};
DRAW.sc3 = (t, d) => { // QUOTE CARD 1 — the crystal cracks and a sprout rises from it
  const u = lt('q1'); const kc = seg(u, wt('q1', 1) - 0.05, wt('q1', 4) + 0.2); const kg = ease(seg(u, wt('q1', 7) - 0.1, d + 0.2));
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1500 };
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 860, my: 1120, mr: 70 }) },
    { z: 0.2, draw: () => dunes(1450, 50, '#081630', 3.1, 'rgba(160,200,240,0.3)') },
    { z: 0.45, draw: () => { dunes(1640, 70, '#040A18', 5.2, 'rgba(230,200,140,0.35)'); crystal(540, 1690, 1.0, t, { crack: kc, lit: 1 - kg * 0.5 }); sprout(540, 1600, 1.0, kg * 0.6, t, { glowA: 0.3 * kg });
      ndust(540, 1650, 180, 200, seg(u, wt('q1', 7), wt('q1', 7) + 1.4), 5, '127,224,220'); } },
  ], cam);
  dust(t, 40, [100, 1100, 880, 700], '190,215,255', 3);
  quoteCard2('q1', 0, 'I died as a mineral and arose a plant…', ['— Masnavi, Book III (tr. Whinfield)'], ['died', 'mineral', 'arose', 'plant…'], { size: 74, cy: 640, in: -0.2 });
};
DRAW.sc4 = (t, d) => { // the ladder of forms: crystal → sapling → gazelle → human, each step lit as the last dissolves
  const u = lt('n3'), ub = lt('n3b');
  const tp = wt('n3', 1), ta = wt('n3', 3), tA = wt('n3', 4), th = wt('n3', 6);
  const on = (a) => easeOut(seg(u, a - 0.1, a + 0.35));
  const P0 = [170, 1180], P1 = [400, 1090], P2 = [650, 1000], P3 = [890, 900];
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-30, 30, ease(t / d)), py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 900, my: 360, mr: 80 }) },
    { z: 0.18, draw: () => { dunes(1160, 60, '#0A1A34', 6.1, 'rgba(160,200,240,0.26)'); } },
    { z: 0.42, draw: () => { // the rising ridge
      const p = new Path2D(); p.moveTo(-200, H + 200); p.lineTo(-200, 1230); p.bezierCurveTo(300, 1160, 700, 1010, 1300, 880); p.lineTo(1300, H + 200); p.closePath(); P(p, '#040A18', null);
      ctx.save(); ctx.strokeStyle = 'rgba(230,200,140,0.45)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-200, 1230); ctx.bezierCurveTo(300, 1160, 700, 1010, 1300, 880); ctx.stroke(); ctx.restore();
      const k0 = 1 - on(tp) * 0.75; alpha(k0, () => crystal(P0[0], P0[1] + 20, 0.55, t, { crack: on(tp), lit: k0 })); ndust(P0[0], P0[1] - 40, 80, 100, seg(u, tp, tp + 1.2), 11, '127,224,220');
      const k1 = on(tp) * (1 - on(ta) * 0.75); alpha(k1, () => sprout(P1[0], P1[1] + 10, 0.8, 0.3 + 0.7 * on(tp), t, { glowA: 0.25 })); ndust(P1[0], P1[1] - 120, 120, 200, seg(u, ta, ta + 1.2), 12, '127,224,160');
      const k2 = on(ta) * (1 - on(th) * 0.75); alpha(k2, () => { glow(P2[0], P2[1] - 120, 200, MN.teal, 0.3); gazelle(P2[0] - 40, P2[1] + 10, 0.62, t, { rim: MN.teal2, rimA: 1, col: '#0A1830' }); }); ndust(P2[0], P2[1] - 120, 160, 200, seg(u, th, th + 1.2), 13);
      const k3 = on(th); alpha(k3, () => { self(P3[0], P3[1] + 10, 0.75, { rim: MN.gold, rimA: 0.9 }); chestLight(P3[0], P3[1] - 230, 18, k3 * (0.5 + 0.5 * seg(ub, 0, 1)), t); });
      // a thread of gold joining the steps
      ctx.save(); ctx.strokeStyle = 'rgba(246,210,122,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([2, 14]); ctx.lineCap = 'round'; ctx.beginPath(); const pr = clamp((u - tp + 0.3) / (th - tp + 0.4));
      const pts = [P0, P1, P2, P3]; ctx.moveTo(P0[0], P0[1] - 120); for (let i = 1; i < 4; i++) { const kk = clamp(pr * 3 - (i - 1)); if (kk <= 0) break; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], kk), lerp(pts[i - 1][1], pts[i][1], kk) - 120); } ctx.stroke(); ctx.restore(); } },
    { z: 0.8, blur: 5, draw: () => { for (let i = 0; i < 5; i++) reedStalk(30 + i * 34, 2000, 380 + rnd(i) * 180, t, i, '#020408', 'rgba(63,167,168,0.25)'); } },
  ], cam);
  dust(t, 50, [0, 400, W, 1200], '246,210,122', 4);
  chipAt('in essence', 300, seg(u, 0.05, 0.3) * (1 - seg(ub, -0.3, 0)), MN.gold);
  bigText('EVERY RISE', W / 2, 290, 116, '#FFFFFF', kin('n3b', 0, 0.15, 0.25));
  bigText('BEGAN WITH AN ENDING', W / 2, 410, 70, MN.gold, kin('n3b', 3, 0.1, 0.25));
};
DRAW.sc5 = (t, d) => { // QUOTE CARD 2 — a figure on the dune under the moon; an old husk of him crumbles behind
  const u = lt('q2'); const kh = seg(u, 0.3, d);
  const cam = { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1500 };
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 760, my: 1180, mr: 120 }) },
    { z: 0.25, draw: () => dunes(1500, 50, '#081630', 2.2, 'rgba(160,200,240,0.3)') },
    { z: 0.5, draw: () => { dunes(1660, 60, '#030812', 7.3, 'rgba(230,200,140,0.4)');
      alpha(0.55 * (1 - kh), () => self(420, 1660, 0.62, { col: '#0A1428', rim: 'rgba(160,200,240,0.6)', rimA: 0.5 })); ndust(420, 1560, 110, 260, kh, 21, '160,200,240');
      self(600, 1665, 0.7, { rim: MN.gold, rimA: 0.9 }); chestLight(600, 1470, 14, 0.6, t); } },
  ], cam);
  dust(t, 40, [100, 1000, 880, 700], '190,215,255', 5);
  quoteCard2('q2', 0, 'Why then should I fear to become less by dying?', ['— Masnavi, Book III (tr. Whinfield)'], ['fear', 'less'], { size: 74, cy: 640, in: -0.2 });
};
DRAW.sc6 = (t, d) => { // not biology: a textbook chart is struck out, lifts into stars; a figure with a light inside rises
  const u = lt('n4'); const kx = seg(u, wt('n4', 3) - 0.05, wt('n4', 3) + 0.3); const kf = seg(u, wt('n4', 4) - 0.1, wt('n4', 4) + 0.9); const ks = easeOut(seg(u, wt('n4', 7), d));
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: lerp(0, -40, ease(t / d)), cy: 950 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#030714', '#0A1E3A')); starsT(t, 200, 1900, 9); glow(W / 2, 1150, 800, MN.teal, 0.18 + 0.2 * ks); } },
    { z: 0.35, draw: () => { if (kf < 1) alpha(1 - kf, () => withT(W / 2, 930 - kf * 140, 1 - kf * 0.1, -0.03, () => {
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; P(rr(-430, -300, 860, 600, 10), '#E9E1CC', null); ctx.restore();
      txt('UNIT 4 · LIFE FORMS', -380, -240, 40, '#2A3A5A', 'Oswald', 700, 'left'); line(-390, -205, 390, -205, '#8AA0C0', 3);
      [[-300, 'rock'], [-100, 'plant'], [100, 'animal'], [300, 'human']].forEach(([ix, lab], i) => { P(circ(ix, -30, 62), '#D4DCE8', '#2A3A5A', 4);
        if (i === 0) P(poly([ix - 30, -10, ix - 10, -60, ix + 20, -50, ix + 32, -8]), '#6A7A8A', null);
        if (i === 1) { line(ix, 10, ix, -60, '#2A6A3A', 7); P(ell(ix - 18, -40, 18, 9, -0.6), '#3A8A4A', null); P(ell(ix + 18, -52, 18, 9, 0.6), '#3A8A4A', null); }
        if (i === 2) withT(ix - 10, 10, 0.24, 0, () => gazelle(0, 0, 1, 0, { col: '#2A3A5A' }));
        if (i === 3) withT(ix, 22, 0.18, 0, () => person(0, 0, 1, { col: '#2A3A5A' }));
        txt(lab, ix, 70, 34, '#2A3A5A', 'Kalam', 700); if (i < 3) txt('→', ix + 100, -30, 50, '#2A3A5A', 'Oswald', 700); });
      txt('Fig. 4.2', 0, 200, 32, '#6A7A8A', 'Kalam', 700);
      if (kx > 0) { ctx.save(); ctx.strokeStyle = MN.red; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.shadowColor = MN.red; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(-380, -160); ctx.lineTo(lerp(-380, 380, kx), lerp(-160, 180, kx)); ctx.stroke(); ctx.restore(); }
    })); ndust(W / 2, 1050, 860, 500, kf, 31, '220,230,250', 90); } },
    { z: 0.55, draw: () => { if (ks > 0) { const y = lerp(1500, 1200, ks); alpha(ks, () => { self(W / 2, y, 0.85, { rim: MN.teal2, rimA: 0.85 }); chestLight(W / 2, y - 255, 24, ks, t); }); } } },
  ], cam);
  dust(t, 60, [0, 300, W, 1400], '246,210,122', 6);
  bigText('NOT BIOLOGY', W / 2, 300, 120, '#FFFFFF', seg(u, 0.1, 0.35) * (1 - kin('n4', 4, 0.15, 0.2)));
  bigText('THE SOUL, GROWING', W / 2, 300, 84, MN.gold, kin('n4', 7, 0.1, 0.25));
};
DRAW.sc7 = (t, d) => { // the maths label: a desk at night; the note crumbles; a bridge blueprint draws itself; the engineer stands
  const u = lt('n6'); const kn = seg(u, wt('n6', 8) - 0.1, wt('n6', 10) + 0.6); const kb = ease(seg(u, wt('n6', 11) - 0.2, d - 0.2)); const ke = easeOut(seg(u, wt('n6', 13) - 0.2, wt('n6', 13) + 0.3));
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(20, -20, ease(t / d)), py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#060A16', '#0C1626')); // window with the moon
      P(rr(600, 300, 380, 520, 8), grad(300, 820, '#0A1A3A', '#16305A'), '#1A2236', 16); moon(840, 430, 46, t); starsT(t, 30, 700, 13); line(790, 300, 790, 820, '#1A2236', 12); line(600, 560, 980, 560, '#1A2236', 12); } },
    { z: 0.2, draw: () => { // wall + note + blueprint board
      alpha(1 - kn, () => withT(300, 600, 1, -0.06, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; P(rr(-190, -120, 380, 240, 6), '#FFD84A', null); ctx.restore(); P(circ(0, -100, 10), MN.red, null);
        txt("I'M BAD", 0, -30, 64, '#2A2010', 'Kalam', 700); txt('AT MATHS', 0, 40, 64, '#2A2010', 'Kalam', 700); }));
      ndust(300, 680, 360, 220, kn, 41, '255,216,74', 70);
      if (kb > 0) withT(330, 760, 1, 0, () => alpha(clamp(kb * 2), () => { P(rr(-280, -220, 560, 360, 8), '#0F3A6A', '#C9D8EA', 4);
        ctx.save(); ctx.strokeStyle = '#DDEBFF'; ctx.lineWidth = 4; ctx.setLineDash([600]); ctx.lineDashOffset = 600 * (1 - kb);
        ctx.beginPath(); ctx.moveTo(-240, 60); ctx.lineTo(240, 60); ctx.moveTo(-240, 60); ctx.quadraticCurveTo(0, -200, 240, 60); for (let i = -4; i <= 4; i++) { const x = i * 52, yy = 60 - 260 * (1 - (x / 240) ** 2) / 2; ctx.moveTo(x, 60); ctx.lineTo(x, yy); } ctx.moveTo(-150, 60); ctx.lineTo(-150, 120); ctx.moveTo(150, 60); ctx.lineTo(150, 120); ctx.stroke(); ctx.restore();
        txt('SPAN 120 m', 170, -180, 30, '#DDEBFF', 'Oswald', 700); })); } },
    { z: 0.45, draw: () => { // desk, lamp, the figure
      P(rr(-200, 1240, W + 400, 60, 6), '#24160C', null); P(rr(-200, 1300, W + 400, 700, 0), grad(1300, H, '#140C08', '#050302'), null);
      withT(820, 1240, 1, 0, () => { line(0, 0, -60, -260, '#1A1A1A', 12); line(-60, -260, 60, -340, '#1A1A1A', 10); P(poly([30, -380, 120, -330, 90, -290, 10, -330]), '#2A2A2A', null); glow(80, -300, 380, '#FFD48A', 0.45); beam(80, -300, 30, 0, 0, 380, '255,220,150', 0.18); });
      P(rr(600, 1205, 160, 36, 4), '#EFE3C6', null); P(rr(610, 1180, 150, 30, 4), '#D9C9A6', null);
      const sx = 540; if (ke <= 0) person(sx, 1240, 0.95, { col: '#04050A', rim: '#FFD48A', rimA: 0.6, sit: true });
      else alpha(ke, () => self(sx, 1260, 0.9, { rim: '#FFD48A', rimA: 0.9 })); } },
  ], cam);
  dust(t, 40, [200, 400, 800, 900], '255,220,170', 7);
  bigText('ENGINEER', W / 2, 300, 120, MN.gold, ke);
};
DRAW.sc8 = (t, d) => { // TWIST — the steward runs from the lit town toward the Kuhistan mountains; ten moons turn
  const u = lt('n7'); const kr = seg(u, wt('n7', 11), wt('n7', 16)); const km = seg(u, wt('n7', 17) - 0.1, d - 0.1);
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-40, 40, ease(t / d)), py: 0, cy: 1200 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, 1400, '#02040C', '#0D2C4C')); starsT(t, 150, 1100, 17); } },
    { z: 0.12, draw: () => { mountainsK(1250, '#071026', 3, 460, 'rgba(160,200,240,0.25)'); } },
    { z: 0.22, draw: () => { alpha(0.9, () => bokhara(150, 1290, 0.42, 1)); } },
    { z: 0.42, draw: () => { dunes(1420, 40, '#040A18', 8.2, 'rgba(230,200,140,0.35)');
      const fx = lerp(300, 820, ease(kr)) + km * 40; const fy = 1420 - 10;
      for (let i = 0; i < 8; i++) { const px = fx - 40 - i * 60; if (px < 300) break; P(ell(px, fy + 8 + (i % 2) * 8, 12, 5), 'rgba(230,200,140,0.25)', null); }
      self(fx, fy, 0.5, { rim: 'rgba(160,200,240,0.8)', rimA: 0.6 }); } },
    { z: 0.7, draw: () => { mountainsK(1820, '#02050C', 9, 300); } },
  ], cam);
  dust(t, 40, [0, 400, W, 1100], '190,215,255', 8);
  if (km > 0) { const n = Math.min(10, Math.floor(km * 12)); for (let i = 0; i < 10; i++) { const k = i < n ? 1 : 0; if (!k) continue; moonPhase(130 + i * 92, 560, 30, (i * 0.37 + 0.1) % 1); }
    bigText('10 YEARS', W / 2, 700, 110, MN.gold, km); }
  bigText('WHO SAYS THESE LINES?', W / 2, 300, 78, '#FFFFFF', seg(u, 0.05, 0.3) * (1 - kin('n7', 8, 0.15, 0.2)));
  bigText('A RUNAWAY STEWARD', W / 2, 300, 84, MN.gold, kin('n7', 8, 0.1, 0.25));
};
DRAW.sc9 = (t, d) => { // he walks back at first light; friends warn him; he kneels at the gate; the gate opens in gold
  const u = lt('n8'); const kw = seg(u, 0, wt('n8', 7) + 0.3); const kb = ease(seg(u, wt('n8', 8), wt('n8', 12))); const kk = easeOut(seg(u, wt('n8', 12) - 0.1, wt('n8', 12) + 0.5)); const kg = easeOut(seg(u, wt('n8', 18) - 0.2, wt('n8', 18) + 0.6));
  const cam = { zoom: lerp(1.0, 1.12, ease(t / d)), px: 0, py: 0, cy: 1150 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 1150, k: 0.5 + 0.7 * kb, sr: 0.6 }); } },
    { z: 0.15, draw: () => { mountainsK(1040, '#1A1020', 5, 300, 'rgba(255,190,130,0.3)'); } },
    { z: 0.3, draw: () => { bokhara(540, 1150, 0.9, 0.6 + 0.4 * kg, kg); } },
    { z: 0.5, draw: () => { P(rr(-300, 1145, W + 600, 1000, 0), grad(1145, H, '#1A0E12', '#060306'), null); line(-300, 1148, W + 300, 1148, 'rgba(255,200,140,0.5)', 4);
      // friends warning
      const fa = 1 - kb * 0.8; alpha(fa, () => { self(150, 1235, 0.5, { rim: '#FFB070', rimA: 0.6 }); self(260, 1245, 0.54, { rim: '#FFB070', rimA: 0.6, f: -1 }); });
      // the steward
      const sx = lerp(900, 560, kb), sy = lerp(1240, 1200, kb); const ss = lerp(0.6, 0.36, kb);
      if (kk <= 0) self(sx, sy, ss, { rim: '#FFD8A0', rimA: 0.85, f: -1 });
      else person(sx, sy, ss, { col: '#03050B', rim: '#FFD8A0', rimA: 0.85, sit: true });
      if (kg > 0) { glow(560, 1150, 500, '#FFD890', 0.35 * kg); ndust(560, 1220, 300, 300, seg(u, wt('n8', 18), wt('n8', 18) + 1.6), 51, '255,230,170', 60); } } },
  ], cam);
  dust(t, 40, [0, 500, W, 1000], '255,215,170', 9);
  sayBubble(250, 900, kin('n8', 6, 0.1, 0.3) * (1 - kb), 'STILL FURIOUS!', '#FFB070', 44, true);
  bigText('HE WENT BACK', W / 2, 300, 110, '#FFFFFF', kin('n8', 8, 0.1, 0.25) * (1 - kin('n8', 16, 0.15, 0.2)));
  bigText('FORGIVEN', W / 2, 300, 140, MN.gold, kin('n8', 18, 0.1, 0.25));
};
DRAW.sc10 = (t, d) => { // a dawn road; at its far end the next you is already standing in the light
  const u = lt('n9'); const kn = easeOut(seg(u, wt('n9', 2) - 0.1, wt('n9', 5) + 0.3));
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(0, -30, ease(t / d)), cy: 1050 };
  layers([
    { z: 0.02, draw: () => dawnSky(t, { sx: 540, sy: 980, k: 1.0, sr: 0.9 }) },
    { z: 0.15, draw: () => { dunes(1010, 30, '#2A1424', 4.6, 'rgba(255,190,130,0.5)'); } },
    { z: 0.3, draw: () => { roadP(t, { hy: 1000 }); if (kn > 0) alpha(kn, () => { glow(540, 930, 220, '#FFE6B0', 0.5 * kn); self(540, 1010, 0.22, { col: '#1A0E14', rim: '#FFF0C8', rimA: 0.9 }); chestLight(540, 945, 5, kn, t); }); } },
    { z: 0.6, draw: () => { self(400, 2060, 1.5, { col: '#050307', rim: '#FFB070', rimA: 0.7 }); } },
  ], cam);
  dust(t, 50, [0, 600, W, 1100], '255,215,170', 10);
  bigText('THE NEXT YOU', W / 2, 300, 110, MN.gold, kin('n9', 2, 0.1, 0.25));
};
DRAW.sc11 = (t, d) => { // ACTION — the notebook: an old label written, crossed out in gold, a new line written beneath
  const u = lt('n10'); const kw1 = seg(u, wt('n10', 1) - 0.1, wt('n10', 7) + 0.2); const kx = ease(seg(u, wt('n10', 8) - 0.05, wt('n10', 10) + 0.2)); const kw2 = seg(u, wt('n10', 12) - 0.1, d - 0.3);
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 800 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#0A0A14', '#1A1208')); glow(900, 300, 700, '#FFB45A', 0.25); lantern(985, 330, 0.6, t, 300); } },
    { z: 0.3, draw: () => { P(rr(-200, 1180, W + 400, 1000, 0), grad(1180, H, '#2A1A10', '#0A0604'), null);
      notePage(520, 790, 1, -0.04, () => {
        txt('Old label:', -270, -200, 44, '#6A5A4A', 'Kalam', 700, 'left');
        inkLine("I'm just not a", -270, -110, 66, kw1 * 2);
        inkLine('morning person.', -270, -30, 66, kw1 * 2 - 1);
        if (kx > 0) { ctx.save(); ctx.strokeStyle = '#D9A52E'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = '#F6D27A'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(-280, -70); ctx.lineTo(lerp(-280, 300, kx), lerp(-70, -60, kx)); ctx.stroke(); ctx.restore(); }
        txt("I'm becoming:", -270, 90, 44, '#6A5A4A', 'Kalam', 700, 'left');
        inkLine('someone who', -270, 170, 66, kw2 * 2, '#8E1B1B');
        inkLine('shows up.', -270, 250, 66, kw2 * 2 - 1, '#8E1B1B');
      });
      const px = kw2 > 0 ? lerp(-240, 120, (kw2 * 2) % 1) : (kx > 0 ? lerp(-280, 300, kx) : lerp(-240, 160, (kw1 * 2) % 1)); const py = kw2 > 0 ? (kw2 < 0.5 ? 170 : 250) : (kx > 0 ? -70 : (kw1 < 0.5 ? -110 : -30));
      withT(520 + px + 30, 790 + py - 20, 1, -0.7, () => { P(rr(0, -12, 260, 24, 10), '#1A1A22', null); P(poly([0, -12, -40, 0, 0, 12]), '#C9962E', null); glow(-36, 0, 30, '#F6D27A', 0.4); }); } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '255,220,170', 11);
  bigText('TODAY', W / 2, 300, 120, '#FFFFFF', seg(u, 0, 0.2) * (1 - kin('n10', 8, 0.15, 0.2)));
  bigText('CROSS IT OUT', W / 2, 300, 100, MN.gold, kin('n10', 8, 0.1, 0.25) * (1 - kin('n10', 12, 0.15, 0.2)));
  bigText('WRITE THE NEW YOU', W / 2, 300, 80, MN.gold, kin('n10', 12, 0.1, 0.25));
};
DRAW.sc12 = (t, d) => { // QUESTION — the old selves stand in a row under the moon; one of them glows with a question
  const u = lt('n11'); const kc = kin('n11', 10, 0.1, 0.35);
  const cam = { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1100 };
  const hl = Math.floor(seg(u, 0.2, 1.6) * 3.99) % 3;
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 300, my: 560, mr: 90 }) },
    { z: 0.25, draw: () => dunes(1020, 40, '#0A1A34', 3.7, 'rgba(160,200,240,0.3)') },
    { z: 0.45, draw: () => { dunes(1190, 40, '#040A18', 6.6, 'rgba(230,200,140,0.35)');
      [[260, 0.45, 1], [520, 0.65, 0], [800, 0.85, 0]].forEach(([x, s, hair], i) => { const on = i === hl; if (on) glow(x, 1190 - 200 * s, 260, MN.gold, 0.35);
        self(x, 1190, s, { hair, rim: on ? MN.gold : 'rgba(160,200,240,0.5)', rimA: on ? 0.95 : 0.5 }); if (on) txt('?', x, 1190 - 560 * s, 120 * s + 40, MN.gold, 'Montserrat', 900); }); } },
  ], cam);
  dust(t, 40, [100, 700, 880, 800], '190,215,255', 12);
  bigText('HARDEST TO LET GO?', W / 2, 300, 84, MN.gold, seg(u, 0.1, 0.35));
  if (kc > 0) withT(860, 560, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 104); b.lineTo(12, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -6, 13), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card: a figure on the dune at sunrise, the light inside him rising
  dawnSky(t, { sx: 540, sy: 1300, k: 1.2, sr: 1.1 }); dunes(1560, 80, '#12080E', 3, 'rgba(255,190,130,0.5)');
  self(540, 1560, 0.8, { rim: '#FFE0A0', rimA: 0.9 }); chestLight(540, 1320, 16, 1, t);
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('keep rising', W / 2, 1080, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1200, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 190, my: 880, mr: 80 }) },
    { z: 0.3, draw: () => { const p = new Path2D(); p.moveTo(-200, H + 200); p.lineTo(-200, 1560); p.bezierCurveTo(300, 1490, 700, 1340, 1300, 1210); p.lineTo(1300, H + 200); p.closePath(); P(p, '#040A18', null);
      ctx.save(); ctx.strokeStyle = 'rgba(230,200,140,0.45)'; ctx.lineWidth = 6; ctx.stroke(p); ctx.restore();
      crystal(170, 1540, 0.55, t, { crack: 1, lit: 0.6 }); sprout(400, 1450, 0.8, 0.9, t, { glowA: 0.25 }); gazelle(610, 1370, 0.62, t, { rim: MN.teal2 });
      self(890, 1270, 0.8, { rim: MN.gold, rimA: 0.95 }); chestLight(890, 1030, 20, 1, t); } },
  ], { zoom: 1, px: 0, py: 0, cy: 1000 });
  dust(t, 60, [0, 900, W, 700], '246,210,122', 4);
  glow(W / 2, 480, 720, '#000', 0.6);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('OUTGROW', W / 2, 390, 160, '#FFFFFF', 1);
  bigText('YOURSELF', W / 2, 580, 170, MN.gold, 1);
  bigText('"I died as a mineral and arose a plant…"', W / 2, 730, 44, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
