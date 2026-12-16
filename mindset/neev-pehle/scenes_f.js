// ===== "Rising Fast Is Easy. Staying Up Is the Hard Part." — scene set for The Prince, Ch. 7 (tr. Marriott): foundations
// New for this episode: a figure shot up a needle of rock on a gold wind trail at dawn; two chess kings (Sforza / Borgia) on the
// study desk; a cliff staircase whose steps light gold as a climber reaches a walled Milan; a cut-away of the castle's deep stone
// foundation shrugging off a storm; a stone platform hung on gold chains from a glowing cloud ("his father's power"), bricks
// stacked on it in a hurry, the cloud dims, chains snap, the platform drops; a flyer on a wind trail to a lonely summit; a tower
// floating over a chasm with a dashed outline where its foundation should be; a phone with a play counter rolling to ten million
// and an empty "song #2" slot; a coin of fortune falling into open hands while blocks slide under a hovering house; a house on
// jacks with a builder sliding stones under it (dust, creaks); a dawn desk where three labelled bricks slide under one fast win;
// comment bubbles; end card over a dawn castle on its foundation.
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); }
function chipXY(s, x, y, k, col = M.gold) { if (k <= 0) return; alpha(k, () => { ctx.font = '600 42px CrimsonText'; const w = ctx.measureText(s).width + 52; P(rr(x - w / 2, y - 35, w, 70, 35), 'rgba(10,6,8,0.78)', col, 2); txt(s, x, y + 2, 42, M.gold2, 'CrimsonText', 600); }); }
function mug(x, y, s, t, steam = 1) { withT(x, y, s, 0, () => { P(rr(-34, -70, 68, 74, 10), '#E8E2D6', null); P(new Path2D('M34 -55 Q62 -50 58 -30 Q56 -14 34 -18'), null, '#E8E2D6', 8);
  alpha(0.5 * steam, () => { for (let i = 0; i < 3; i++) { const f = (t * 0.4 + i / 3) % 1; P(circ(-12 + i * 12 + Math.sin(t + i) * 6, -90 - f * 100, 8 + f * 12), `rgba(255,255,255,${0.25 * (1 - f)})`, null); } }); }); }
function bubbleR(x, y, k, s, col = '#F6F2E8', ink = '#1A1410') { if (k <= 0) return; withT(x, y, back(k) * 0.9, 0, () => alpha(clamp(k * 1.5), () => { ctx.font = '700 44px Kalam'; const w = ctx.measureText(s).width + 64;
  const b = new Path2D(); b.roundRect(-w / 2, -46, w, 92, 30); b.moveTo(-w / 2 + 40, 42); b.lineTo(-w / 2 + 30, 78); b.lineTo(-w / 2 + 76, 44); P(b, col, null); txt(s, 0, 2, 44, ink, 'Kalam', 700); })); }
function hillsR(y, col, seed = 1, amp = 60) { const p = new Path2D(); p.moveTo(-400, y + 40); for (let x = -400; x <= W + 400; x += 60) p.lineTo(x, y - Math.sin(x * 0.004 + seed) * amp - rnd(x + seed) * 14); p.lineTo(W + 400, H + 400); p.lineTo(-400, H + 400); p.closePath(); P(p, col, null); }
const NP = { rock: '#0C0810', rock2: '#1A1220', stone: '#3A2E2A', stone2: '#221A18', seam: '#F6D27A' };

// ---------- props ----------
function windTrail(x0, y0, x1, y1, k, t, col = '255,214,140') { if (k <= 0) return; // gold rising wind streaks behind a flyer
  for (let i = 0; i < 9; i++) { const o = (i - 4) * 16, f = (t * 2.2 + i * 0.13) % 1; const xa = lerp(x0, x1, f * k) + o, ya = lerp(y0, y1, f * k); alpha(0.55 * (1 - f) * k, () => line(xa, ya, xa + (x1 - x0) * 0.08, ya + 140 + rnd(i) * 80, `rgba(${col},0.9)`, 4)); }
  ctx.save(); ctx.strokeStyle = `rgba(${col},${0.35 * k})`; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke(); ctx.restore(); }
function flyer(x, y, s, t, o = {}) { // arms-up silhouette with flowing cloak, rising
  withT(x, y, s, o.rot || 0, () => {
    const fl = Math.sin(t * 9) * 10;
    const cl = new Path2D(); cl.moveTo(-40, -300); cl.bezierCurveTo(-90 + fl, -150, -110 - fl, 40, -60, 140 + fl); cl.lineTo(60, 130 - fl); cl.bezierCurveTo(100, 0, 80, -160, 40, -300); cl.closePath(); P(cl, o.cloak || '#3A0A0A', null);
    const b = new Path2D(); b.moveTo(-30, -310); b.lineTo(30, -310); b.lineTo(46, -120); b.lineTo(28, 120); b.lineTo(-28, 120); b.lineTo(-46, -120); b.closePath(); P(b, '#050407', null);
    line(-30, -290, -80, -470 + fl * 0.3, '#050407', 26); line(30, -290, 80, -470 - fl * 0.3, '#050407', 26);
    P(ell(0, -360, 40, 48), '#050407', null);
    if (o.rim) { ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.stroke(b); ctx.beginPath(); ctx.ellipse(0, -360, 40, 48, 0, -1.4, 1.4); ctx.stroke(); ctx.restore(); }
  });
}
function needle(x, y, s, t, o = {}) { // tall thin rock spire with a tiny summit; y = summit top
  withT(x, y, s, 0, () => {
    const p = new Path2D(); p.moveTo(-34, 0); p.lineTo(34, 0); p.bezierCurveTo(60, 300, 90, 700, 220, 1400); p.lineTo(-240, 1400); p.bezierCurveTo(-110, 700, -60, 300, -34, 0); p.closePath();
    P(p, grad(0, 1400, '#2A1A24', '#07050A'), null);
    ctx.save(); ctx.clip(p); alpha(0.5, () => { for (let i = 0; i < 14; i++) line(-200 + rnd(i) * 400, rnd(i + 3) * 1300, -200 + rnd(i) * 400 + 40, rnd(i + 3) * 1300 + 90, 'rgba(0,0,0,0.6)', 4); }); ctx.restore();
    line(34, 0, 80, 500, 'rgba(255,190,130,0.55)', 5);
    if (o.crumble > 0) for (let i = 0; i < 6; i++) { const f = (o.crumble * 1.2 + i * 0.17) % 1; P(rr(-30 + rnd(i) * 60, 10 + f * 900, 12 + rnd(i + 2) * 12, 12, 3), `rgba(40,28,30,${1 - f})`, null); }
  });
}
function keep(x, y, s, t, o = {}) { // stone castle on ground y (local 0), optional foundation cut-away below (o.found 0..1)
  withT(x, y, s, 0, () => {
    const col = o.col || '#120C14';
    if (o.found > 0) { // deep foundation courses
      const depth = 520 * o.found;
      ctx.save(); ctx.beginPath(); ctx.rect(-420, 0, 840, depth); ctx.clip();
      P(rr(-420, 0, 840, 560, 0), '#0C0808', null);
      for (let r = 0; r < 9; r++) for (let c = -5; c < 6; c++) { const w = 150 - r * 6, xx = c * w + (r % 2) * w / 2 - w / 2, yy = r * 62; if (Math.abs(xx) > 360 - r * 10) continue;
        P(rr(xx + 3, yy + 3, w - 6, 56, 6), grad(yy, yy + 60, '#5A4636', '#2A1E18'), null); alpha(0.6 * (o.seam ?? 1), () => P(rr(xx + 3, yy + 3, w - 6, 56, 6), null, 'rgba(246,210,122,0.75)', 2)); }
      ctx.restore(); glow(0, depth * 0.5, 420, '#F6D27A', 0.16 * (o.seam ?? 1));
    }
    ctx.fillStyle = col;
    const tw = (tx, w, h) => { ctx.fillRect(tx - w / 2, -h, w, h); for (let k = 0; k < 4; k++) ctx.fillRect(tx - w / 2 + k * (w / 3.4), -h - 26, w / 6, 26); ctx.fillRect(tx - w / 2 - 10, -h - 4, w + 20, 14); };
    ctx.fillRect(-330, -170, 660, 170); for (let i = 0; i < 19; i++) ctx.fillRect(-330 + i * 36, -192, 20, 22);
    tw(-300, 120, 300); tw(300, 120, 300); tw(0, 170, 460);
    ctx.beginPath(); ctx.moveTo(-100, -460); ctx.lineTo(0, -560); ctx.lineTo(100, -460); ctx.fill();
    P(new Path2D('M-50 2 L-50 -80 Q0 -130 50 -80 L50 2 Z'), 'rgba(0,0,0,0.92)', null);
    if (o.rim) alpha(0.7, () => { line(85, -455, 85, -170, o.rim, 4); line(360, -296, 360, -4, o.rim, 4); line(0, -560, 100, -460, o.rim, 4); });
    alpha(o.lit ?? 0.8, () => [[-300, -230], [300, -230], [0, -380], [0, -300], [-150, -110], [150, -110]].forEach(([wx, wy], i) => { const f = 0.7 + 0.3 * Math.sin(t * 3 + i); P(rr(wx - 9, wy, 18, 28, 3), `rgba(255,200,110,${f})`, null); glow(wx, wy + 14, 50, '#FFB45A', 0.4 * f); }));
    if (o.banner > 0) { const wv = Math.sin(t * 4); line(0, -560, 0, -690, col, 7); P(new Path2D(`M3 -690 Q60 ${-680 + wv * 8} 120 ${-686 + wv * 4} L112 ${-640} Q60 ${-646 - wv * 6} 3 -640 Z`), M.gold2, null); }
  });
}
function chain(x0, y0, x1, y1, t, glowK = 1, cut = 0) { // gold chain links; cut 0..1 removes from the bottom (snapped)
  const n = 16; const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 0; i < n; i++) { const f = i / n; if (cut > 0 && f > 1 - cut) break; const x = lerp(x0, x1, f), y = lerp(y0, y1, f) + Math.sin(f * 3.14) * 18;
    withT(x, y, 1, ang + (i % 2 ? 1.57 : 0), () => { P(ell(0, 0, L / n * 0.62, 9), null, lerpC('#7A5A20', '#F6D27A', glowK), 6); }); }
}
function platform(x, y, s, rot, t, o = {}) { // floating stone slab with ragged underside + a hurried brick wall + standing figure
  withT(x, y, s, rot, () => {
    const p = new Path2D(); p.moveTo(-300, 0); p.lineTo(300, 0); p.lineTo(260, 50); for (let i = 10; i >= 0; i--) p.lineTo(-260 + i * 52, 60 + (i % 2) * 50 + rnd(i) * 40); p.lineTo(-260, 50); p.closePath();
    P(p, grad(0, 140, '#3A2E2A', '#0E0A0A'), null); line(-300, 0, 300, 0, 'rgba(255,200,140,0.5)', 4);
    if (o.wall > 0) brickWall(-250, -160, 260, 160, o.wall, { bw: 64, bh: 32 });
    person(170, 0, 0.62, { col: '#050407', f: -1, rim: o.rim || '#FFC890', rimA: 0.8 });
  });
}
function powerCloud(x, y, s, t, k) { // glowing gold cloud = his father's power (no symbols)
  withT(x, y, s, 0, () => { alpha(Math.max(0.25, k), () => { glow(0, 0, 520, '#FFD27A', 0.45 * k); cloudBlob(0, 0, 1.5, 1, k > 0.3 ? '255,226,160' : '120,110,120'); cloudBlob(-180, 30, 1.0, 0.9, k > 0.3 ? '255,210,140' : '90,84,96'); cloudBlob(200, 26, 1.1, 0.9, k > 0.3 ? '255,210,140' : '90,84,96'); }); });
}
function cloudBlob(x, y, s, a = 1, col = '255,236,210') { withT(x, y, s, 0, () => alpha(a, () => { [[-160, 10, 140, 50], [-40, -20, 160, 70], [100, 0, 150, 55], [200, 20, 110, 40], [-240, 24, 100, 34]].forEach(([cx, cy, rx, ry]) => P(ell(cx, cy, rx, ry), `rgba(${col},0.85)`, null)); })); }
function stoneBlock(x, y, w, h, k, label, o = {}) { if (k <= 0) return; alpha(clamp(k * 2), () => { glow(x, y, w * 0.9, '#F6D27A', 0.2 * k); P(rr(x - w / 2, y - h / 2, w, h, 8), grad(y - h / 2, y + h / 2, o.c1 || '#7A6048', o.c2 || '#3A2A1E'), 'rgba(246,210,122,0.8)', 3);
  if (label) txt(label, x, y + 3, o.size || 44, o.ink || '#FFF2D0', 'Montserrat', 900); }); }
function phoneBig(x, y, s, t, o = {}) { // big phone with a song card and play counter; o.count, o.slot2 (0..1)
  withT(x, y, s, 0, () => {
    glow(0, 0, 520, '#B07AFF', 0.25); P(rr(-230, -440, 460, 880, 50), '#0A0A10', '#3A3A48', 6); P(rr(-206, -400, 412, 800, 30), grad(-400, 400, '#2A1840', '#120A1C'), null);
    // song 1 card
    P(rr(-176, -360, 352, 330, 22), 'rgba(255,255,255,0.07)', 'rgba(246,210,122,0.6)', 3);
    P(rr(-140, -330, 120, 120, 14), grad(-330, -210, '#F6D27A', '#C0392B'), null); txt('♪', -80, -268, 80, '#1A0A10', 'Montserrat', 900);
    txt('SONG #1', 70, -300, 44, '#FFFFFF', 'Oswald', 700); txt('▶ PLAYS', 70, -240, 30, '#C8B8E0', 'Oswald', 700);
    const n = Math.round(o.count || 0); txt(n.toLocaleString('en-US'), 0, -130, 64, M.gold2, 'Montserrat', 900);
    if ((o.count || 0) > 9.9e6) { for (let i = 0; i < 18; i++) { const f = (t * 0.6 + rnd(i)) % 1; P(rr(-180 + rnd(i * 3) * 360, -380 + f * 360, 10, 16, 2), ['#F6D27A', '#FF6A50', '#9AC0FF', '#FFFFFF'][i % 4], null); } }
    // song 2 slot
    if (o.slot2 > 0) alpha(o.slot2, () => { ctx.save(); ctx.setLineDash([16, 12]); P(rr(-176, 20, 352, 330, 22), null, 'rgba(255,255,255,0.55)', 4); ctx.restore(); txt('SONG #2', 0, 110, 48, 'rgba(255,255,255,0.7)', 'Oswald', 700);
      const pq = 1 + 0.08 * Math.sin(t * 6); withT(0, 230, pq, 0, () => txt('?', 0, 0, 150, '#FF7A68', 'Montserrat', 900)); });
  });
}
function coinF(x, y, r, spin, t) { const sx = Math.max(0.12, Math.abs(Math.cos(spin))); withT(x, y, 1, 0, () => { glow(0, 0, r * 3, '#FFD27A', 0.5); ctx.save(); ctx.scale(sx, 1); P(circ(0, 0, r), grad(-r, r, '#FFE59A', '#C88A22'), '#6A4410', 4); P(circ(0, 0, r * 0.7), null, 'rgba(106,68,16,0.6)', 3); ctx.restore(); }); }
function hands(x, y, s, open = 1) { withT(x, y, s, 0, () => { [-1, 1].forEach(f => { ctx.save(); ctx.scale(f, 1); const p = new Path2D(); p.moveTo(10, 0); p.bezierCurveTo(60, 10, 120, -10, 150, -50 - 20 * open); p.lineTo(170, -40 - 20 * open); p.bezierCurveTo(150, 20, 90, 60, 20, 60); p.lineTo(-10, 300); p.lineTo(-60, 300); p.closePath(); P(p, '#050407', null); line(150, -50 - 20 * open, 120, -8, 'rgba(255,200,140,0.6)', 4); ctx.restore(); }); }); }
function house(x, y, s, t, o = {}) { // stone house, ground at local 0; o.shake rotation
  withT(x, y, s, o.shake || 0, () => {
    P(rr(-230, -300, 460, 300, 4), grad(-300, 0, '#2A1E1C', '#140E0E'), null);
    P(poly([-270, -296, 0, -470, 270, -296]), '#3A0E0E', null); line(-270, -296, 0, -470, 'rgba(255,190,130,0.5)', 4);
    P(rr(-50, -150, 100, 150, [50, 50, 0, 0]), '#060406', null);
    [[-150, -220], [150, -220]].forEach(([wx, wy]) => { P(rr(wx - 40, wy - 40, 80, 80, 6), 'rgba(255,200,110,0.85)', '#060406', 6); glow(wx, wy, 90, '#FFB45A', 0.35); });
    if (o.crack > 0) crack(120, -260, o.crack, 4, '#FFB070');
  });
}
function jack(x, y, s, h = 60) { withT(x, y, s, 0, () => { P(rr(-40, -10, 80, 14, 3), '#2A2A30', null); P(poly([-26, -10, 26, -10, 10, -h, -10, -h]), '#4A4A54', null); P(rr(-30, -h - 10, 60, 12, 3), '#2A2A30', null); }); }
function crack(x, y, k, seed = 1, col = '#FF4A3A') { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(x, y); let cx = x, cy = y; const n = Math.ceil(7 * k); for (let i = 0; i < n; i++) { cx += (rnd(seed + i) - 0.5) * 50; cy += 24; ctx.lineTo(cx, cy); } ctx.stroke(); ctx.restore(); }
function mason(x, y, s, t, push = 0) { // crouching builder silhouette pushing a stone
  withT(x, y, s, 0, () => { const b = Math.sin(t * 4) * 4;
    const p = new Path2D(); p.moveTo(-90, 0); p.lineTo(-60, -120); p.bezierCurveTo(-40, -200, 40, -230, 90, -190 + b); p.lineTo(140, -150 + b); p.lineTo(150, -120 + b); p.lineTo(70, -130); p.lineTo(30, -80); p.lineTo(40, 0); p.closePath(); P(p, '#050407', null);
    P(ell(110, -230 + b, 34, 40), '#050407', null); line(-60, -120, -110, 0, '#050407', 26);
    alpha(0.8, () => line(90, -190 + b, 140, -150 + b, 'rgba(255,200,140,0.6)', 4)); });
}

// ---------- shared dawn land ----------
function dawnLand(t, o = {}) { dawnSkyM(t, { sx: o.sx ?? 760, sy: o.sy ?? 1000, storm: o.storm || 0, sun: o.sun ?? 1 }); }

// ---------- scenes ----------
DRAW.sc1 = (t, d) => { // hook: a figure shot up a rock needle on a gold wind trail; then the wind at the top
  const u = lt('h1'), kE = K('h1', 'easy', 0.35), kS = K('h1', 'staying', 0.4), kH = K('h1', 'hard', 0.35);
  const up = easeOut(seg(u, 0.05, KW('h1', 'easy') + 0.2)); const top = 1020; const fy = lerp(1950, top - 8, up);
  const wob = kS * Math.sin(t * 5) * 0.18;
  layers([
    { z: 0.03, draw: () => dawnLand(t, { sx: 300, sy: 1350 }) },
    { z: 0.15, haze: 0.05, draw: () => { alps(1500, '#2A1E3A', 3, 300); } },
    { z: 0.35, draw: () => { cloudBank(1560, 'rgba(255,190,150,0.25)', 1, t, 5); hillsR(1700, '#0E0A12', 2, 60); } },
    { z: 0.55, draw: () => { needle(640, top, 1, t, { crumble: kS }); windTrail(640, 1950, 640, fy + 60, up * (1 - kS * 0.7), t);
      flyer(640 + Math.sin(t * 5) * 30 * kS, fy, 0.5, t, { rot: wob, rim: '#FFD8A0' });
      if (kS > 0) for (let i = 0; i < 10; i++) { const f = (t * 1.3 + i * 0.1) % 1; alpha(0.5 * kS * (1 - f), () => line(1100 - f * 900, 780 + i * 40, 1100 - f * 900 - 140, 780 + i * 40 + 10, 'rgba(230,230,255,0.8)', 3)); } } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: lerp(40, -20, ease(t / d)), cy: 1000 });
  const out1 = 1 - seg(u, KW('h1', 'staying') - 0.3, KW('h1', 'staying') - 0.08), kS2 = seg(u, KW('h1', 'staying') - 0.05, KW('h1', 'staying') + 0.3);
  bigText('RISING FAST', W / 2, 300, 112, '#FFFFFF', seg(u, -0.1, 0.25) * out1);
  bigText('= EASY', W / 2, 430, 104, M.gold2, kE * out1);
  bigText('STAYING UP', W / 2, 300, 112, '#FFFFFF', kS2);
  bigText('= HARD', W / 2, 430, 110, '#FF7A68', kH);
};
DRAW.sc2 = (t, d) => { // the study at dawn: two kings on the desk — Sforza / Borgia
  const u = lt('n2'), kC = K('n2', 'chapter', 0.5), kT = K('n2', 'two', 0.4), kS = K('n2', 'side', 0.5);
  study(t, d, { dawn: 0.85, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(20, -10, ease(t / d)), py: 0, cy: 1200 }, noCandle: false, candleX: 540,
    extra: [{ z: 0.7, draw: () => { const sp = lerp(0, 110, kS);
      glow(330 - sp, 1100, 260, '#F6D27A', 0.25 * kT); glow(750 + sp, 1100, 260, '#FF6A50', 0.25 * kT);
      chessPiece('king', 330 - sp, 1250, 1.9, '#0B0A0E', M.gold2, 0.3 + 0.7 * kT); chessPiece('king', 750 + sp, 1250, 1.9, '#1A0606', '#FF6A50', 0.3 + 0.7 * kT); } }] });
  if (kT > 0) alpha(kT, () => { const sp = lerp(0, 60, kS); chipXY('SFORZA', 300 - sp, 560, 1, M.gold2); chipXY('BORGIA', 780 + sp, 560, 1, '#FF6A50'); });
  chipXY('The Prince · Chapter 7', W / 2, 300, kC);
  bigText('TWO MEN', W / 2, 440, 112, '#FFFFFF', kT);
};
DRAW.sc3 = (t, d) => { // Sforza climbs a cliff staircase to Milan; steps light gold
  const u = lt('n3'), dur = LINES.n3.dur, p = ease(seg(u, 0.2, KW('n3', 'own') + 0.2)), kD = K('n3', 'duke', 0.5), kA = K('n3', 'ability', 0.4);
  const steps = []; for (let i = 0; i < 16; i++) { const f = i / 15; const zig = Math.floor(i / 4) % 2; steps.push([lerp(180, 620, f) + (zig ? 60 : -20), lerp(1760, 1020, f)]); }
  const ci = p * 15, i0 = Math.floor(ci), fr = ci - i0; const a = steps[Math.min(i0, 15)], b = steps[Math.min(i0 + 1, 15)];
  const cx = lerp(a[0], b[0], fr), cy = lerp(a[1], b[1], fr) - Math.abs(Math.sin(fr * Math.PI)) * 16;
  layers([
    { z: 0.03, draw: () => dawnLand(t, { sx: 800, sy: 760 }) },
    { z: 0.12, haze: 0.04, draw: () => alps(1100, '#3A2A4E', 7, 260) },
    { z: 0.3, draw: () => { // cliff
      const c = new Path2D(); c.moveTo(60, 2000); c.lineTo(140, 1600); c.lineTo(260, 1300); c.lineTo(420, 1120); c.lineTo(560, 1010); c.lineTo(1300, 1010); c.lineTo(1300, 2000); c.closePath(); P(c, grad(1000, 2000, '#2A1C22', '#07050A'), null);
      line(560, 1010, 1300, 1010, 'rgba(255,200,140,0.5)', 4);
      milanCity(820, 1012, 0.42, '#120C14', 0.6 + 0.4 * kD, t, kD);
      steps.forEach(([sx, sy], i) => { const lit = clamp(ci - i + 1); P(rr(sx - 60, sy - 14, 120, 28, 4), lerpC('#3A2A26', '#F6D27A', lit * 0.9), null); if (lit > 0.5) glow(sx, sy, 80, '#F6D27A', 0.25 * lit); });
    } },
    { z: 0.34, draw: () => person(cx, cy - 12, 0.5, { col: '#050407', f: 1, rim: '#FFD8A0', rimA: 0.9 }) },
  ], { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: lerp(60, -60, ease(t / d)), cy: 1300 });
  bigText('FRANCESCO SFORZA', W / 2, 270, 82, '#FFFFFF', seg(u, 0, 0.3));
  chipXY('private citizen', W / 2, 390, seg(u, 0.4, 0.8) * (1 - kD));
  bigText('DUKE OF MILAN', W / 2, 400, 96, M.gold2, kD);
  chipXY('by his own ability', W / 2, 520, kA);
};
DRAW.sc4 = (t, d) => { // cut-away: the castle's deep foundation; a storm hits, the castle stands
  const u = lt('n4'), kC = K('n4', 'cost', 0.5), kK = K('n4', 'kept', 0.4), kL = K('n4', 'little', 0.5);
  const st = easeOut(seg(u, 0.4, KW('n4', 'once'))) * (1 - 0.6 * kL), found = easeOut(seg(u, 0.1, 1.4));
  layers([
    { z: 0.03, draw: () => { dawnLand(t, { sx: 760, sy: 900, storm: st }); } },
    { z: 0.2, draw: () => { rainFx(t, st, 3, [0, 0, W, 1000], 120); } },
    { z: 0.4, draw: () => { P(rr(-200, 1000, W + 400, 1000, 0), grad(1000, 1900, '#1A1214', '#060406'), null); line(-200, 1000, W + 200, 1000, 'rgba(255,200,140,0.4)', 4);
      keep(540, 1000, 0.95, t, { found, seam: 0.4 + 0.6 * kK, lit: 0.6 + 0.4 * kL, rim: '#FFD8A0', banner: kK });
      if (found > 0.1) alpha(found, () => txt('FOUNDATION', 540, 1560, 44, M.gold2, 'Oswald', 700)); } },
  ], { zoom: lerp(1.06, 1.0, ease(t / d)), px: 0, py: 0, cy: 1100 });
  lightning(u, KW('n4', 'cost') + 0.1, 820, 0, 820, 5);
  chipXY('in essence · The Prince, Ch. 7', W / 2, 260, seg(u, 0, 0.4));
  bigText('HARD TO WIN', W / 2, 390, 100, '#FFFFFF', kC * (1 - kK));
  bigText('EASY TO KEEP', W / 2, 390, 104, M.gold2, kK);
};
function borgiaSet(t, d, o) { // shared by sc5 / sc6
  const pk = o.power, cut = o.cut || 0, fall = o.fall || 0;
  const py = o.py, rot = fall * 0.35;
  layers([
    { z: 0.03, draw: () => { dawnLand(t, { sx: 260, sy: 1500, storm: 0.35 * (1 - pk) + 0.2 }); } },
    { z: 0.12, haze: 0.05, draw: () => { alps(1700, '#24182E', 9, 220); hillsR(1820, '#0A070C', 4, 40); } },
    { z: 0.3, draw: () => { powerCloud(540, lerp(470, 380, 1 - pk), 1.05, t, pk);
      [[-200, -1], [-70, -0.3], [70, 0.3], [200, 1]].forEach(([dx, sgn], i) => { const x1 = 540 + dx * 1.2, y1 = py - 10; if (cut < 1) chain(540 + dx * 0.6, 500, x1 + (fall ? sgn * 60 * fall : 0), y1 + fall * 200, t, pk, Math.max(0, cut * (1 + rnd(i) * 0.3))); });
      platform(540 + fall * 120, py + fall * 900, 1.0, rot, t, { wall: o.wall });
      if (fall > 0) alpha(seg(fall, 0, 0.3) * (1 - seg(fall, 0.7, 1)), () => { for (let i = 0; i < 12; i++) P(rr(300 + rnd(i) * 480, py + fall * 900 - 120 + rnd(i + 4) * 300 - fall * 200 * rnd(i * 2), 40, 20, 3), '#6A4A34', null); });
    } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: o.camY || 0, cy: 1100 });
}
DRAW.sc5 = (t, d) => { // Borgia on a slab hung from a glowing cloud: his father's power
  const u = lt('n5'), kF = K('n5', 'father', 0.5), kP = K('n5', 'pope', 0.5);
  const lift = easeOut(seg(u, 0.1, LINES.n5.dur));
  borgiaSet(t, d, { power: 0.6 + 0.4 * kF, py: lerp(1250, 1050, lift), wall: 0.15 + 0.15 * lift });
  bigText('CESARE BORGIA', W / 2, 250, 90, '#FFFFFF', seg(u, 0, 0.3));
  if (kF > 0) alpha(kF * (1 - kP * 0.0), () => txt("HIS FATHER'S POWER", 540, 470, 46, '#3A1A08', 'Oswald', 700));
  chipXY('his father: Pope Alexander VI', W / 2, 640, kP);
};
DRAW.sc6 = (t, d) => { // the power ends: cloud dims, chains snap, the slab falls; built hard, built late
  const u = lt('n6'), kE = K('n6', 'ended', 0.6), kL = K('n6', 'lost', 0.3), kH = K('n6', 'hard', 0.4), kLa = K('n6', 'late', 0.4);
  const cut = easeIn(seg(u, KW('n6', 'lost') - 0.2, KW('n6', 'lost') + 0.3)), fall = easeIn(seg(u, KW('n6', 'lost'), KW('n6', 'lost') + 1.0));
  const wall = lerp(0.3, 0.75, ease(seg(u, 0, KW('n6', 'lost'))));
  borgiaSet(t, d, { power: 1 - kE, py: 1050, cut, fall, wall, camY: 0 });
  if (fall > 0.6 && fall < 0.75) { ctx.fillStyle = `rgba(255,255,255,${0.25 * (1 - (fall - 0.6) / 0.15)})`; ctx.fillRect(0, 0, W, H); }
  bigText('POWER ENDED', W / 2, 270, 96, '#C8C0D0', kE * (1 - kL));
  bigText('STATE LOST', W / 2, 270, 110, '#FF7A68', kL * (1 - kH));
  bigText('BUILT HARD...', W / 2, 270, 100, '#FFFFFF', kH);
  bigText('BUILT LATE', W / 2, 400, 112, M.gold2, kLa);
};
DRAW.sc7 = (t, d) => { // n7 + q1: a flyer rides a wind trail to a lonely summit; quote card
  const u7 = lt('n7'), uq = lt('q1'), kL = K('n7', 'luck', 0.4);
  const up = easeOut(seg(GT, LINES.n7.start, LINES.q1.start + KW('q1', 'fly') + 0.3)), top = 1180, fy = lerp(2000, top - 20, up);
  const arr = seg(uq, KW('q1', 'summit') - 0.3, KW('q1', 'summit') + 0.4); const wobble = arr * Math.sin(t * 6) * 0.15;
  layers([
    { z: 0.03, draw: () => { dawnLand(t + 4, { sx: 860, sy: 1500, storm: 0.25 * arr }); } },
    { z: 0.15, haze: 0.04, draw: () => { cloudBank(1500, 'rgba(255,200,170,0.25)', 1, t, 9); } },
    { z: 0.45, draw: () => { // lonely summit, right of centre
      const p = new Path2D(); p.moveTo(700, top); p.lineTo(760, top); p.lineTo(1100, 2000); p.lineTo(360, 2000); p.closePath(); P(p, grad(top, 2000, '#2A1A24', '#07050A'), null); line(760, top, 960, 1700, 'rgba(255,190,130,0.5)', 5);
      windTrail(420, 2000, 730, fy + 60, up, t); flyer(lerp(420, 730, up), fy, 0.42, t, { rot: wobble + (1 - up) * 0.2, rim: '#FFD8A0' }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('THOSE WHO RISE', W / 2, 300, 92, '#FFFFFF', seg(u7, 0, 0.3) * (1 - seg(uq, -0.25, 0.0)));
  bigText('BY LUCK', W / 2, 420, 110, M.gold2, kL * (1 - seg(uq, -0.25, 0.0)));
  quoteCard2('q1', 0, '…they have not any difficulties on the way up, because they fly, but they have many when they reach the summit.', ['— The Prince, Ch. 7 (tr. Marriott)'], ['difficulties', 'fly', 'many', 'summit'], { cy: 640, size: 62, in: -0.05 });
};
DRAW.sc8 = (t, d) => { // a tower floating over a chasm: dashed outline where the foundation should be; storm
  const u = lt('n8'), kU = K('n8', 'underneath', 0.6), kF = K('n8', 'fly', 0.4);
  const bob = Math.sin(t * 1.6) * 14;
  layers([
    { z: 0.03, draw: () => { dawnLand(t + 8, { sx: 200, sy: 1300, storm: 0.55 }); } },
    { z: 0.15, draw: () => { cloudBank(300, 'rgba(20,18,30,0.8)', 1, t, 4); } },
    { z: 0.4, draw: () => { // chasm walls
      P(poly([-100, 1450, 230, 1430, 300, 2000, -100, 2000]), '#08060A', null); P(poly([1180, 1450, 850, 1430, 780, 2000, 1180, 2000]), '#08060A', null);
      line(-100, 1450, 230, 1430, 'rgba(255,190,130,0.4)', 4); line(850, 1430, 1180, 1450, 'rgba(255,190,130,0.4)', 4);
      keep(540, 1200 + bob, 0.62, t, { lit: 0.7, rim: '#FFD8A0' });
      // ragged underside + dangling rubble
      P(poly([330, 1200 + bob, 750, 1200 + bob, 700, 1250 + bob, 620, 1230 + bob, 560, 1280 + bob, 480, 1235 + bob, 380, 1260 + bob]), '#120C14', null);
      for (let i = 0; i < 6; i++) { const f = (t * 0.7 + i * 0.17) % 1; P(rr(380 + rnd(i) * 320, 1260 + bob + f * 500, 16, 14, 3), `rgba(60,44,40,${1 - f})`, null); }
      if (kU > 0) alpha(kU, () => { ctx.save(); ctx.setLineDash([18, 14]); P(rr(330, 1250 + bob, 420, 300, 10), null, 'rgba(246,210,122,0.9)', 5); ctx.restore(); txt('?', 540, 1400 + bob, 120, M.gold2, 'Montserrat', 900); }); } },
    { z: 0.7, draw: () => rainFx(t, 0.7, 7, [0, 0, W, H], 110) },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1200 });
  lightning(u, 0.5, 300, 0, 1000, 9);
  bigText('THEY FLY UP...', W / 2, 290, 100, '#FFFFFF', kF * (1 - kU * 0.0));
  bigText('NOTHING BUILT UNDER', W / 2, 420, 76, M.gold2, kU);
};
DRAW.sc9 = (t, d) => { // viral song with no second song
  const u = lt('n9'), kV = K('n9', 'viral', 0.4), kN = K('n9', 'second', 0.5);
  const cnt = 1e7 * Math.pow(easeOut(seg(u, KW('n9', 'goes') - 0.2, KW('n9', 'overnight') + 0.5)), 2);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#180C26', '#05030A')); glow(540, 900, 800, '#7A3AB0', 0.3); for (let i = 0; i < 40; i++) { const f = (t * 0.1 + rnd(i)) % 1; alpha(0.3, () => txt('♪', rnd(i * 5) * W, H - f * H, 30 + rnd(i) * 30, '#CBB0FF', 'Montserrat', 900)); } } },
    { z: 0.4, draw: () => phoneBig(540, 960, 0.95, t, { count: cnt, slot2: kN }) },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('VIRAL OVERNIGHT', W / 2, 300, 96, '#FFFFFF', kV * (1 - kN));
  bigText('NO SECOND SONG', W / 2, 300, 100, '#FF7A68', kN);
};
DRAW.sc10 = (t, d) => { // the lucky break lands in open hands; blocks slide under a hovering house
  const u = lt('n10'), kR = K('n10', 'refuse', 0.4), kH = K('n10', 'he', 0.4, 0.1, 1), kB = K('n10', 'ready', 0.4), kF = K('n10', 'foundations', 0.5);
  const drop = easeOut(seg(u, 0.1, KW('n10', 'break') + 0.3));
  const slides = [0, 1, 2, 3].map(i => easeOut(seg(u, KW('n10', 'lay') - 0.2 + i * 0.3, KW('n10', 'lay') + 0.3 + i * 0.3)));
  layers([
    { z: 0.03, draw: () => dawnLand(t + 2, { sx: 760, sy: 1150 }) },
    { z: 0.15, haze: 0.04, draw: () => { alps(1300, '#3A2A4E', 11, 200); } },
    { z: 0.4, draw: () => { P(rr(-200, 1500, W + 400, 500, 0), grad(1500, 1900, '#1E1612', '#070506'), null); line(-200, 1500, W + 200, 1500, 'rgba(255,200,140,0.45)', 4);
      const pos = [[600, 1465], [820, 1465], [600, 1395], [820, 1395]];
      slides.forEach((k, i) => { if (k > 0) stoneBlock(lerp(1350, pos[i][0], k), pos[i][1], 210, 68, k, null); });
      const done = slides[3]; const hy = 1360 - Math.sin(t * 1.6) * 10 * (1 - done);
      alpha(1 - done, () => { ctx.save(); ctx.setLineDash([14, 12]); P(rr(495, 1362, 430, 136, 8), null, 'rgba(246,210,122,0.6)', 4); ctx.restore(); });
      house(710, hy, 0.95, t);
    } },
    { z: 0.6, draw: () => { person(210, 1500, 0.95, { col: '#050407', f: 1, rim: '#FFD8A0', rimA: 0.9 }); coinF(300, lerp(-100, 1150, drop), 44, t * 6, t); if (drop >= 1) glow(300, 1150, 160, '#FFD27A', 0.3 + 0.2 * Math.sin(t * 4)); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 });
  bigText('REFUSE THE LUCKY BREAK?', W / 2, 280, 64, '#FFFFFF', kR * (1 - kH));
  if (kR > 0.6 && kH <= 0) alpha(seg(u, KW('n10', 'break'), KW('n10', 'break') + 0.3), () => bigText('NO', W / 2, 400, 120, '#FF7A68', 1));
  chipXY('in essence · The Prince, Ch. 7', W / 2, 270, kH);
  bigText('BE READY AT ONCE', W / 2, 400, 90, '#FFFFFF', kB);
  bigText('LAY THE FOUNDATIONS', W / 2, 520, 76, M.gold2, kF);
};
DRAW.sc11 = (t, d) => { // n11 + q2: a house on jacks, a mason slides stones under it; dust, creaks
  const u = lt('n11'), uq = lt('q2'), kH = K('n11', 'hold', 0.4), kC = K('n11', 'cost', 0.4);
  const tt = GT - LINES.n11.start, sh = Math.sin(tt * 3.1) * 0.006 + (seg(uq, KW('q2', 'danger') - 0.1, KW('q2', 'danger') + 0.2) > 0 ? Math.sin(tt * 30) * 0.008 * (1 - seg(uq, KW('q2', 'danger') + 0.2, KW('q2', 'danger') + 0.9)) : 0);
  const push = (tt * 0.35) % 1;
  layers([
    { z: 0.03, draw: () => dawnLand(tt, { sx: 300, sy: 1250 }) },
    { z: 0.15, haze: 0.05, draw: () => { alps(1350, '#33243F', 13, 180); } },
    { z: 0.4, draw: () => { P(rr(-200, 1560, W + 400, 500, 0), grad(1560, 1900, '#1E1612', '#070506'), null); line(-200, 1560, W + 200, 1560, 'rgba(255,200,140,0.45)', 4);
      jack(420, 1560, 1.1, 90); jack(940, 1560, 1.1, 90);
      [0, 1].forEach(i => stoneBlock(560 + i * 220, 1525, 200, 70, 1, null));
      stoneBlock(lerp(1150, 920, easeOut(push)), 1525, 200, 70, 1, null);
      house(680, 1460, 1.05, tt, { shake: sh, crack: seg(uq, KW('q2', 'danger') - 0.1, KW('q2', 'building') + 0.3) });
      for (let i = 0; i < 14; i++) { const f = (tt * 0.8 + rnd(i)) % 1; P(circ(470 + rnd(i * 3) * 420, 1470 + f * 90, 3), `rgba(200,170,140,${0.6 * (1 - f)})`, null); }
      mason(890, 1560, 0.8, tt, push); } },
  ], { zoom: lerp(1.0, 1.06, ease(tt / (LINES.n11.dur + LINES.q2.dur + 0.4))), px: 0, py: 0, cy: 1350 });
  bigText('LATE FOUNDATIONS HOLD...', W / 2, 300, 70, '#FFFFFF', kH * (1 - seg(uq, -0.25, 0.0)));
  bigText('BUT THEY COST YOU', W / 2, 420, 84, '#FF7A68', kC * (1 - seg(uq, -0.25, 0.0)));
  quoteCard2('q2', 0, '…they will be laid with trouble to the architect and danger to the building.', ['— The Prince, Ch. 7 (tr. Marriott)'], ['trouble', 'architect', 'danger', 'building'], { cy: 640, size: 70, in: -0.05 });
};
DRAW.sc12 = (t, d) => { // action: dawn desk, three labelled bricks slide under one fast win
  const u = lt('n12'), kT = K('n12', 'today', 0.4);
  const lab = 'YOUR FAST WIN';
  const kTop = seg(u, KW('n12', 'fast') - 0.3, KW('n12', 'fast'));
  const b1 = K('n12', 'skill', 0.45), b2 = K('n12', 'habit', 0.45), b3 = K('n12', 'someone', 0.45);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#2A1A14', '#0C0806')); beam(1000, -100, 300, 600, 1800, 1100, '255,200,140', 0.2); glow(860, 300, 500, '#FFC27A', 0.3); } },
    { z: 0.45, draw: () => { P(rr(-100, 1250, W + 200, 900, 0), grad(1250, 1900, '#3A2618', '#140C08'), null); line(-100, 1250, W + 100, 1250, 'rgba(255,200,140,0.4)', 3);
      const e = [b1, b2, b3].map(easeOut), by = 1213;
      [[0, 'SKILL'], [1, 'HABIT'], [2, 'TRUST']].forEach(([i, lb]) => { if (e[i] <= 0) return; let above = 0; for (let j = i + 1; j < 3; j++) above += e[j];
        stoneBlock(lerp(1450, 540, e[i]), by - 74 * above, 300, 70, 1, lb, { size: 40 }); });
      stoneBlock(540, 1250 - 47 - 74 * (e[0] + e[1] + e[2]), 480, 92, kTop, lab, { c1: '#E8C070', c2: '#A8782E', ink: '#2A1A08', size: 44 });
      mug(900, 1500, 1.3, t, 1); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('TODAY', W / 2, 300, 120, M.gold2, kT);
  chipXY('one brick under it', W / 2, 430, K('n12', 'brick', 0.4));
};
DRAW.sc13 = (t, d) => { // comment question: things people got too early rise as bubbles
  const u = lt('n13'), kW = K('n13', 'what', 0.4);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(-200, H, '#1A1020', '#06040A')); glow(540, 1000, 700, '#6A3A8A', 0.25); } },
    { z: 0.5, draw: () => { const S = ['A promotion', 'A big client', '10k followers', 'A team to lead', 'A first salary'];
      S.forEach((s, i) => { const f = seg(u, 0.2 + i * 0.3, 0.9 + i * 0.3); bubbleR(i % 2 ? 640 : 430, 1180 - i * 125 - easeOut(f) * 60, f, s, i % 2 ? M.gold2 : '#F6F2E8'); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('WHAT DID YOU GET', W / 2, 300, 88, '#FFFFFF', kW); bigText('BEFORE YOU WERE READY?', W / 2, 420, 60, M.gold2, kW);
};
DRAW.sc14 = (t, d) => { // end card: dawn castle on its foundation
  layers([
    { z: 0.03, draw: () => dawnLand(t, { sx: 540, sy: 1450 }) },
    { z: 0.3, draw: () => { P(rr(-200, 1640, W + 400, 400, 0), '#0A070A', null); keep(540, 1700, 0.62, t, { found: 1, seam: 0.8, lit: 0.9, rim: '#FFD8A0', banner: 0 }); } },
  ], { zoom: lerp(1.02, 1.07, ease(t / d)), px: 0, py: 0, cy: 1400 });
  ctx.fillStyle = 'rgba(3,3,8,0.38)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 520, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 260, M.gold2, 0.35); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -125, -125, 250, 250); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 760, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 890, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.4, 0.8), () => txt('build under it', W / 2, 990, 50, M.parch, 'CrimsonText', 600));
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
    { z: 0.03, draw: () => dawnLand(t, { sx: 760, sy: 1100, storm: 0.15 }) },
    { z: 0.12, haze: 0.04, draw: () => alps(1250, '#3A2A4E', 7, 240) },
    { z: 0.4, draw: () => { P(rr(-200, 1240, W + 400, 800, 0), grad(1240, 1900, '#1A1214', '#060406'), null); line(-200, 1240, W + 200, 1240, 'rgba(255,200,140,0.45)', 4);
      keep(540, 1240, 0.85, t, { found: 1, seam: 1, lit: 0.9, rim: '#FFD8A0', banner: 1 }); } },
  ], { zoom: 1.0, px: 0, py: 0, cy: 1200 });
  { const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(0,0,0,0.7)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 800); }
  vign(0.5);
  bigText('BUILD', W / 2, 230, 170, '#FFFFFF', 1);
  bigText('UNDER', W / 2, 410, 170, M.gold2, 1);
  bigText('IT', W / 2, 580, 170, '#FFFFFF', 1);
  withT(W / 2, 1830, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
