// ===== "The Habit That Saved Rome" — scene set for Discourses III.9 (Fabius the Delayer, Scipio, change with the times)
// New compositions for this episode: dawn ridges of Italy, legion columns, war elephants, campaign tent with a map of the
// Mediterranean, hourglass motif, season sky, split Fabius/Scipio frame, many-minds hillside, modern desk with a jumping calendar.
const RW = { steel: '#7F9CC8', steelRGB: '127,156,200', sun: '#FFC27A', red: '#C0392B', gold: '#F6D27A', cool: '#5C7AA8' };
function nameChip(s, x, y, k, col) { if (k <= 0) return; alpha(k, () => { ctx.font = '700 38px Oswald'; const w = ctx.measureText(s).width + 40; P(rr(x - w / 2, y - 26, w, 52, 26), 'rgba(8,5,8,0.8)', col, 2); txt(s, x, y + 1, 38, col, 'Oswald', 700); }); }

// ---------- sky + land ----------
function dawnSky(t, k = 1, o = {}) { // k: 0 night-blue .. 1 full dawn
  const sk = ctx.createLinearGradient(0, 0, 0, o.hy || 1000);
  sk.addColorStop(0, lerpC('#060912', '#1A1530', k)); sk.addColorStop(0.55, lerpC('#0E1626', '#6A2E3A', k)); sk.addColorStop(0.85, lerpC('#18243A', '#D2703E', k)); sk.addColorStop(1, lerpC('#22304A', '#F7B566', k));
  fullFill(sk);
  const sx = o.sx ?? 640, sy = (o.hy || 1000) - 30 + (o.sunY || 0);
  glow(sx, sy, 700, '#FFB66A', 0.45 * k); glow(sx, sy, 240, '#FFE2A8', 0.6 * k);
  if (k > 0.05) alpha(k, () => P(circ(sx, sy, 80), '#FFE9BC', null));
  // stars fading out
  alpha(1 - k, () => { for (let i = 0; i < 70; i++) { const x = rnd(i * 3.1) * W, y = rnd(i * 5.7) * 800; ctx.fillStyle = `rgba(230,235,255,${0.3 + 0.5 * rnd(i)})`; ctx.fillRect(x, y, 2.5, 2.5); } });
  // thin cloud streaks
  alpha(0.5, () => { for (let i = 0; i < 6; i++) { const y = 250 + i * 95, x = ((rnd(i * 9) * W + t * (6 + i * 2)) % (W + 600)) - 300; P(ell(x, y, 260 + rnd(i) * 160, 16 + rnd(i * 2) * 10), lerpC('#1A1A2E', '#E08A5A', k * (0.4 + i * 0.1)), null); } });
}
function ridge(y, col, seed, amp = 90, rough = 1, fn) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, H + 400); ctx.lineTo(-400, y);
  for (let i = 0; i <= 40; i++) { const x = -400 + i * ((W + 800) / 40); const yy = y - amp * (0.5 + 0.5 * Math.sin(i * 0.45 + seed)) - amp * 0.35 * rough * Math.sin(i * 1.7 + seed * 2) * rnd(i + seed); ctx.lineTo(x, yy); }
  ctx.lineTo(W + 400, H + 400); ctx.closePath(); ctx.fill(); }
function ridgeY(x, y, seed, amp = 90, rough = 1) { const i = (x + 400) / ((W + 800) / 40); const i0 = Math.floor(i), f = i - i0;
  const h = j => y - amp * (0.5 + 0.5 * Math.sin(j * 0.45 + seed)) - amp * 0.35 * rough * Math.sin(j * 1.7 + seed * 2) * rnd(j + seed); return lerp(h(i0), h(i0 + 1), f); }

// ---------- figures (stylised silhouettes, rim-lit) ----------
function rimStroke(p, rim, a = 0.85, w = 5, off = [4, -2]) { if (!rim) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rim; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.translate(off[0], off[1]); ctx.stroke(p); ctx.restore(); }
function general(x, y, s, t, o = {}) { // cloaked commander with crested helmet; origin at feet; ~520 px tall at s=1
  const f = o.f || 1, rim = o.rim || M.gold2, col = o.col || '#050407', cape = Math.sin(t * 1.6) * 10 * (o.wind ?? 1), arm = o.arm || 0;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const c = new Path2D(); c.moveTo(-40, -410); c.bezierCurveTo(-120 - cape, -300, -150 - cape * 1.6, -120, -170 - cape * 2, 0); c.lineTo(70, 0); c.lineTo(50, -380); c.closePath(); P(c, '#140608', null); rimStroke(c, o.capeRim || '#8E1B1B', 0.7, 4, [-4, 0]);
    const b = new Path2D(); b.moveTo(-30, -420); b.lineTo(30, -420); b.bezierCurveTo(70, -410, 84, -380, 86, -340); b.lineTo(80, -200); b.lineTo(60, -190); b.lineTo(58, 0); b.lineTo(20, 0); b.lineTo(10, -150); b.lineTo(-10, -150); b.lineTo(-20, 0); b.lineTo(-58, 0); b.lineTo(-62, -190); b.lineTo(-80, -200); b.lineTo(-84, -340); b.bezierCurveTo(-82, -380, -68, -410, -30, -420); b.closePath();
    P(b, col, null); rimStroke(b, rim, o.rimA ?? 0.85);
    // skirt strips
    alpha(0.5, () => { for (let i = -3; i <= 3; i++) line(i * 14, -200, i * 15, -150, rim, 2); });
    // arm (raised for pointing / blocking)
    if (arm) withT(70, -380, 1, -arm * 1.25, () => { const a = new Path2D(); a.roundRect(-14, 0, 28, 170, 14); P(a, col, null); rimStroke(a, rim, 0.8, 4); P(circ(0, 178, 18), col, null); });
    // head + helmet + crest
    P(rr(-16, -456, 32, 44, 8), col, null);
    const hd = new Path2D(); hd.ellipse(4, -490, 40, 46, 0, 0, 6.283); P(hd, col, null);
    const hel = new Path2D(); hel.moveTo(-44, -488); hel.bezierCurveTo(-46, -548, 52, -552, 50, -490); hel.lineTo(56, -470); hel.lineTo(30, -476); hel.lineTo(-44, -476); hel.closePath(); P(hel, '#0A0708', null); rimStroke(hel, rim, 0.9, 4);
    const cr = new Path2D(); cr.moveTo(-60, -520); cr.bezierCurveTo(-40, -600 - cape * 0.3, 40, -606, 64, -530); cr.bezierCurveTo(30, -560, -20, -560, -60, -520); cr.closePath(); P(cr, o.crest || '#9E1E1E', null); rimStroke(cr, '#FF9A70', 0.6, 3);
    if (o.young) P(ell(30, -470, 10, 6), col, null);
  });
}
function legionary(x, y, s, t, o = {}) { // small marching soldier: shield + spear; origin feet
  const step = Math.sin(t * 6 + (o.ph || 0)) * (o.march ?? 1);
  withT(x, y + Math.abs(step) * -4, s, 0, () => { ctx.scale(o.f || 1, 1); const col = o.col || '#060508';
    line(-10, -60, -16 + step * 10, 0, col, 14); line(10, -60, 16 - step * 10, 0, col, 14);
    P(rr(-22, -150, 44, 96, 14), col, null); P(circ(0, -170, 22), col, null); P(poly([-24, -176, 0, -206, 24, -176]), col, null);
    line(30, -230, 30, 10, col, 5);
    P(rr(-54, -150, 34, 100, 10), o.shield || '#2A0A0A', null);
    if (o.rim) { alpha(0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(2, -170, 22, -1.2, 1.2); ctx.stroke(); line(22, -146, 22, -60, o.rim, 3); }); }
  });
}
function elephant(x, y, s, t, o = {}) { // war elephant silhouette facing left (f=-1 to face right); origin feet
  const st = Math.sin(t * 3 + (o.ph || 0)); const col = o.col || '#06050A';
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1);
    [[-110, st], [-50, -st], [60, -st], [120, st]].forEach(([lx, p]) => P(rr(lx - 22 + p * 6, -150, 44, 150, 12), col, null));
    P(ell(0, -210, 170, 105), col, null);
    P(ell(-170, -250, 70, 66), col, null); P(ell(-120, -250, 60, 80), col, null);
    const tr = new Path2D(); tr.moveTo(-220, -260); tr.bezierCurveTo(-270, -200, -250 + st * 10, -110, -230 + st * 14, -60); tr.lineTo(-206 + st * 14, -66); tr.bezierCurveTo(-222, -130, -226, -190, -186, -230); tr.closePath(); P(tr, col, null);
    alpha(0.85, () => P(poly([-230, -228, -290, -214, -232, -212]), '#D8CDB4', null));
    P(rr(-60, -360, 120, 60, 8), col, null); line(-40, -360, -50, -420, col, 5); P(poly([-50, -420, -10, -404, -50, -388]), o.flag || '#7A1414', null);
    if (o.rim) alpha(0.6, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -210, 170, 105, 0, -2.6, -0.6); ctx.stroke(); });
  });
}
function standard(x, y, s, rot, o = {}) { // Roman standard: pole, crossbar, banner, laurel ring (no lettering)
  withT(x, y, s, rot, () => { const col = o.col || '#0A0708'; line(0, 0, 0, -520, col, 12);
    line(-70, -400, 70, -400, M.gold, 7); const b = new Path2D(); b.moveTo(-60, -396); b.lineTo(60, -396); b.lineTo(60, -250); b.lineTo(0, -220); b.lineTo(-60, -250); b.closePath(); P(b, o.cloth || '#6A1212', null); rimStroke(b, M.gold, 0.6, 3, [0, 0]);
    ctx.save(); ctx.strokeStyle = M.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -470, 34, 0, 6.283); ctx.stroke(); ctx.restore(); P(poly([-26, -520, 0, -560, 26, -520]), M.gold, null);
  });
}
function hourglass(x, y, s, t, o = {}) { // flow 0..1 sand moved to bottom; spin rotates
  const fl = o.flow ?? ((t * 0.08) % 1);
  withT(x, y, s, o.rot || 0, () => {
    glow(0, 0, 260, o.glowCol || '#FFC27A', o.glow ?? 0.35);
    P(rr(-110, -200, 220, 26, 8), '#2A1A0E', null); P(rr(-110, 174, 220, 26, 8), '#2A1A0E', null);
    line(-92, -176, -92, 176, '#3A2414', 12); line(92, -176, 92, 176, '#3A2414', 12);
    const g = new Path2D(); g.moveTo(-74, -174); g.bezierCurveTo(-74, -60, -8, -30, -8, 0); g.bezierCurveTo(-8, 30, -74, 60, -74, 174); g.lineTo(74, 174); g.bezierCurveTo(74, 60, 8, 30, 8, 0); g.bezierCurveTo(8, -30, 74, -60, 74, -174); g.closePath();
    P(g, 'rgba(210,230,255,0.10)', 'rgba(230,240,255,0.45)', 3);
    ctx.save(); ctx.clip(g);
    const top = -10 - (1 - fl) * 150; P(rr(-80, top, 160, -10 - top + 20, 0), '#E8B864', null); // top sand (shrinks)
    const bh = 20 + fl * 130; const bm = new Path2D(); bm.moveTo(-80, 174); bm.lineTo(-80, 174 - bh * 0.55); bm.quadraticCurveTo(0, 174 - bh * 1.3, 80, 174 - bh * 0.55); bm.lineTo(80, 174); bm.closePath(); P(bm, '#E0AE58', null);
    if (fl < 0.995) line(0, -6, 0, 174 - bh * 0.9, '#F2C878', 3);
    ctx.restore();
    alpha(0.35, () => line(-50, -150, -20, -40, '#FFFFFF', 4));
  });
}
function campfire(x, y, s, t) { withT(x, y, s, 0, () => { glow(0, -10, 90 * flick(t), '#FF8A3A', 0.55); P(ell(0, -6, 10 * flick(t + 1), 16), '#FFC861', null); }); }

// ---------- map of the central Mediterranean (stylised) ----------
const ITALY = [[-150, -330], [-80, -360], [-20, -330], [10, -260], [60, -200], [110, -150], [160, -110], [200, -60], [250, -40], [240, 0], [200, -10], [215, 40], [190, 80], [160, 40], [130, 10], [90, -30], [40, -80], [0, -130], [-40, -180], [-90, -230], [-130, -280]];
const SICILY = [[80, 90], [180, 70], [150, 140], [90, 140]];
const AFRICA = [[-420, 330], [-260, 260], [-80, 240], [40, 200], [70, 260], [150, 300], [420, 320], [420, 460], [-420, 460]];
function pts(arr, sx = 1) { const p = new Path2D(); arr.forEach(([x, y], i) => i ? p.lineTo(x * sx, y) : p.moveTo(x * sx, y)); p.closePath(); return p; }
function medMap(x, y, s, t, o = {}) { // parchment map; o.arrow 0..1 (Italy→Africa route), o.block 0..1 (Fabius bars it), o.elephant {k, stuck}
  withT(x, y, s, o.rot || 0, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
    const pw = 900, ph = 900; const g = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2); g.addColorStop(0, '#EBDDBB'); g.addColorStop(1, '#CDB487');
    P(rr(-pw / 2, -ph / 2, pw, ph, 14), g, null); ctx.restore();
    alpha(0.55, () => { const r = ctx.createRadialGradient(0, 0, 200, 0, 0, 640); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.6)'); ctx.fillStyle = r; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); });
    // sea hatching
    alpha(0.18, () => { for (let i = 0; i < 26; i++) { const yy = -420 + i * 34; ctx.strokeStyle = '#4A6A7A'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const xx = -440 + k * 30; const w = yy + Math.sin(k * 0.9 + i + t * 0.6) * 4; k ? ctx.lineTo(xx, w) : ctx.moveTo(xx, w); } ctx.stroke(); } });
    P(pts(ITALY), '#B89A66', '#5A3A1A', 4); P(pts(SICILY), '#B89A66', '#5A3A1A', 4); P(pts(AFRICA), '#B89A66', '#5A3A1A', 4);
    // north landmass strip
    P(poly([-450, -450, 450, -450, 450, -400, 60, -390, -20, -340, -80, -370, -160, -340, -450, -380]), '#B89A66', '#5A3A1A', 4);
    alpha(0.8, () => { txt('ITALIA', 20, -230, 40, '#4A2A10', 'CrimsonText', 700); txt('AFRICA', 0, 380, 44, '#4A2A10', 'CrimsonText', 700); });
    // compass rose
    withT(-330, -250, 0.9, 0, () => { alpha(0.6, () => { P(poly([0, -60, 10, 0, 0, 60, -10, 0]), '#5A3A1A', null); P(poly([-60, 0, 0, -10, 60, 0, 0, 10]), '#7A5A3A', null); txt('N', 0, -80, 30, '#5A3A1A', 'CrimsonText', 700); }); });
    // route arrow (dashed) from Italy's toe to Africa
    const a = o.arrow || 0; if (a > 0) { const p0 = [180, 30], p1 = [60, 120], p2 = [30, 230]; ctx.save(); ctx.strokeStyle = o.blockCol || '#8E1B1B'; ctx.globalAlpha = o.arrowA ?? 1; ctx.lineWidth = 9; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 40; ctx.beginPath();
      const N = 30; for (let i = 0; i <= N * a; i++) { const u = i / N; const xx = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], yy = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1]; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
      if (a >= 0.98) alpha(o.arrowA ?? 1, () => P(poly([30, 262, 6, 214, 56, 220]), o.blockCol || '#8E1B1B', null));
      // ship riding the route
      const u = Math.min(a, 0.92); const sx = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], sy = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1];
      alpha(o.arrowA ?? 1, () => withT(sx + 40, sy - 6, 0.55, 0, () => { P(new Path2D('M-60 0 Q0 26 60 0 L46 -14 L-46 -14 Z'), '#2A1A0E', null); line(0, -14, 0, -110, '#2A1A0E', 5); P(poly([4, -108, 4, -24, 62, -30]), '#F2E6C8', '#2A1A0E', 2); }));
    }
    const bk = o.block || 0; if (bk > 0) withT(110, 80, back(bk), 0, () => alpha(clamp(bk * 1.4), () => { ctx.save(); ctx.strokeStyle = '#1A0A0A'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -70); ctx.lineTo(70, 70); ctx.moveTo(70, -70); ctx.lineTo(-70, 70); ctx.stroke(); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 12; ctx.stroke(); ctx.restore(); }));
    if (o.ele) { const e = o.ele; withT(40 + Math.sin(t * 7) * 3 * (e.stuck || 0), -110, 0.32, 0, () => { glow(0, -200, 300, '#FF6A4A', 0.35 * e.k); alpha(e.k, () => elephant(0, 0, 1, t, { col: '#2A0808', flag: '#C0392B' })); }); }
    if (o.fab) alpha(o.fab, () => withT(-60, -170, 0.85, 0, () => { P(circ(0, 0, 34), '#123048', '#E8D8B4', 4); hourglass(0, 2, 0.13, t, { glow: 0, flow: 0.5 }); }));
  });
}

// ---------- settings ----------
function italyRidges(t, d, o = {}) { // dawn hills of Italy, 4 layers
  const k = o.dawn ?? 0.8, cam = o.cam || camAt(t, d, 1, 1.07, 24);
  layers([
    { z: 0.02, draw: () => dawnSky(t, k, { hy: 1060, sx: o.sx ?? 700 }) },
    { z: 0.15, haze: 0.0, draw: () => { ridge(1000, lerpC('#141A2A', '#5A2E3A', k * 0.8), 1.3, 110); o.far && o.far(); } },
    { z: 0.35, draw: () => { ridge(1150, lerpC('#0E121E', '#3A1C26', k * 0.8), 4.1, 140); o.mid1 && o.mid1(); } },
    ...(o.mid || []),
    { z: 0.75, draw: () => { ridge(1500, '#07060A', 7.7, 170, 0.6); nearGround(t, k, o); o.near && o.near(); } },
    ...(o.front || []),
    { z: 1.15, blur: 5, draw: () => frontGrass(t, k) },
  ], cam);
  dust(t, 45, [0, 500, W, 1100], '255,214,160', o.seed || 21);
}
function nearGround(t, k, o = {}) { // lit rim on the near ridge, a worn path climbing to the crest, stones, grass tufts, mist
  ctx.save(); ctx.strokeStyle = lerpC('#3A3A5A', '#FFB070', k); ctx.globalAlpha = 0.55; ctx.lineWidth = 4; ctx.beginPath();
  for (let x = -300; x <= W + 300; x += 20) { const y = ridgeY(x, 1500, 7.7, 170, 0.6); x > -300 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  const px = o.pathX ?? 560, top = ridgeY(px, 1500, 7.7, 170, 0.6) + 20;
  const pg = ctx.createLinearGradient(0, top, 0, H + 100); pg.addColorStop(0, lerpC('#1A1824', '#5A3424', k)); pg.addColorStop(1, lerpC('#0C0B12', '#2A1810', k));
  const p = new Path2D(); p.moveTo(px - 30, top); p.quadraticCurveTo(px - 120, top + 200, px - 380, H + 120); p.lineTo(px + 260, H + 120); p.quadraticCurveTo(px + 60, top + 220, px + 30, top); p.closePath(); P(p, pg, null);
  alpha(0.35 * k, () => { const lg = ctx.createRadialGradient(px, top + 260, 20, px, top + 260, 520); lg.addColorStop(0, 'rgba(255,190,120,0.5)'); lg.addColorStop(1, 'rgba(255,190,120,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, top, W + 400, H); });
  for (let i = 0; i < 22; i++) { const x = rnd(i * 7.3) * (W + 200) - 100, y = top + 120 + rnd(i * 2.9) * 560; const sc = 0.4 + (y - top) / 700;
    withT(x, y, sc, 0, () => { P(ell(0, 0, 34, 16), '#050408', null); alpha(0.5 * k, () => line(-20, -12, 18, -14, '#C08A5A', 3)); }); }
  for (let i = 0; i < 60; i++) { const x = -100 + i * 22, y = ridgeY(x, 1500, 7.7, 170, 0.6) + 6; const sw = Math.sin(t * 1.4 + i * 0.7) * 6;
    ctx.save(); ctx.strokeStyle = '#07060A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * 0.5, y - 14, x + sw, y - 22 - rnd(i) * 16); ctx.stroke(); ctx.restore(); }
  const mg = ctx.createLinearGradient(0, 1560, 0, 1760); mg.addColorStop(0, 'rgba(160,140,170,0)'); mg.addColorStop(0.5, `rgba(${k > 0.5 ? '200,150,130' : '120,130,170'},0.12)`); mg.addColorStop(1, 'rgba(160,140,170,0)'); ctx.fillStyle = mg; ctx.fillRect(-300, 1560, W + 600, 200);
}
function frontGrass(t, k) { for (let i = 0; i < 26; i++) { const left = i < 13; const x = left ? -40 + i * 18 : W - 220 + (i - 13) * 18; const h = 160 + rnd(i * 5) * 220; const sw = Math.sin(t * 1.2 + i) * 14;
  ctx.save(); ctx.strokeStyle = '#030305'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, H + 30); ctx.quadraticCurveTo(x + sw * 0.5, H - h * 0.5, x + sw, H - h); ctx.stroke(); ctx.restore(); }
  P(ell(60, H + 20, 240, 90), '#030305', null); P(ell(W - 40, H + 30, 260, 100), '#030305', null); }
function tentInterior(t, d, o = {}) { // command tent at night: lamp, canvas walls, table edge
  const cam = o.cam || camAt(t, d, 1.0, 1.06, 18);
  layers([
    { z: 0.03, draw: () => { fullFill('#0A0706'); const g = ctx.createRadialGradient(540, 600, 100, 540, 700, 1300); g.addColorStop(0, '#5A3A22'); g.addColorStop(0.6, '#24160E'); g.addColorStop(1, '#0A0605'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
      alpha(0.35, () => { for (let i = -6; i <= 6; i++) { ctx.strokeStyle = '#120A06'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, -200); ctx.lineTo(540 + i * 220, 1400); ctx.stroke(); } });
      // tent opening showing dawn sky
      if (o.door) alpha(o.door, () => { const dp = new Path2D(); dp.moveTo(820, 1180); dp.lineTo(900, 520); dp.lineTo(980, 1180); dp.closePath(); P(dp, grad(520, 1180, '#3A2244', '#F2A862'), null); glow(900, 1150, 160, '#FFC27A', 0.5); });
    } },
    { z: 0.2, draw: () => { // hanging lamp
      line(260, -50, 260, 360, '#120A06', 4); glow(260, 420, 380 * flick(t), '#FFB45A', 0.55); P(rr(226, 380, 68, 80, 14), '#3A2414', null); P(rr(238, 392, 44, 56, 10), '#FFD27A', null);
      standard(980, 1260, 1.0, 0.06, { cloth: '#5A1010' });
    } },
    ...(o.mid || []),
    { z: 0.7, draw: () => { P(rr(-300, 1240, W + 600, 900, 0), grad(1240, 1900, '#2A1A10', '#0A0604'), null); line(-300, 1242, W + 300, 1242, 'rgba(255,190,120,0.35)', 3); o.table && o.table(); } },
    ...(o.front || []),
  ], cam);
  dust(t, 35, [0, 300, W, 1100], '255,210,150', 7);
}

// ---------- modern desk ----------
function checkMark(x, y, s, k, col = '#2BD47A') { if (k <= 0) return; withT(x, y, s, 0, () => alpha(clamp(k * 1.5), () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-30 + 20 * clamp(k * 2), 22 * clamp(k * 2)); if (k > 0.5) ctx.lineTo(-10 + 46 * clamp((k - 0.5) * 2), 22 - 56 * clamp((k - 0.5) * 2)); ctx.stroke(); ctx.restore(); })); }
function calendarPad(x, y, s, t, o = {}) { // o.flip: progress of rapid page flips; o.red: deadline highlight
  withT(x, y, s, 0, () => {
    P(rr(-120, -150, 240, 300, 16), '#E8E2D6', '#111', 4); P(rr(-120, -150, 240, 70, [16, 16, 0, 0]), o.red ? '#C0392B' : '#3A4A6A', null);
    txt('DEADLINE', 0, -114, 34, '#FFF', 'Oswald', 700);
    const fl = o.flip || 0; const n = Math.floor(fl * 6); const days = [14, 12, 10, 8, 6, 4, 3]; txt(String(days[Math.min(n, 6)]), 0, 30, 130, o.red ? '#C0392B' : '#1A1A22', 'Oswald', 700); txt('DAYS LEFT', 0, 118, 28, '#5A5A66', 'Oswald', 700);
    if (fl > 0 && fl < 1) { const pf = (fl * 6) % 1; withT(0, -80, 1, 0, () => { ctx.save(); ctx.scale(1, Math.cos(pf * Math.PI)); P(rr(-118, 0, 236, 220, 6), '#F4EFE4', 'rgba(0,0,0,0.3)', 2); ctx.restore(); }); }
  });
}
function wallClock(x, y, s, t, sp = 1, red = 0) { withT(x, y, s, 0, () => { P(circ(0, 0, 90), '#E8E2D6', red ? '#C0392B' : '#111', 8); for (let i = 0; i < 12; i++) { const a = i * 0.5236; line(Math.cos(a) * 70, Math.sin(a) * 70, Math.cos(a) * 80, Math.sin(a) * 80, '#222', 4); }
  const a1 = t * 0.8 * sp, a2 = t * 9 * sp; line(0, 0, Math.sin(a1) * 44, -Math.cos(a1) * 44, '#111', 8); line(0, 0, Math.sin(a2) * 66, -Math.cos(a2) * 66, red ? '#C0392B' : '#333', 5); P(circ(0, 0, 8), '#111', null); }); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: commander on the dawn ridge, a giant hourglass in the foreground
  const u = lt('h1'); const k2 = kin('h1', 5, 0.12, 0.25);
  italyRidges(t, d, { dawn: 0.75, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-20, 20, t / d), py: 0, cy: 1100 },
    near: () => general(640, ridgeY(640, 1500, 7.7, 170, 0.6) + 8, 0.9, t, { f: -1, rim: '#FFD08A' }),
    front: [{ z: 1.05, blur: 5, draw: () => hourglass(190, 1640, 1.7, t, { flow: 0.35 + t * 0.05, glow: 0.25 }) }] });
  bigText('YOUR BEST HABIT…', W / 2, 300, 84, '#FFFFFF', seg(u, 0.0, 0.25));
  bigText('YOUR NEXT MISTAKE?', W / 2, 410, 80, M.gold2, k2);
};
DRAW.sc2 = (t, d) => { // Hannibal's army on the far ridge, red dawn; fallen Roman standards in the foreground; two hits
  const u = lt('n2'); const h1 = wt('n2', 3), h2 = wt('n2', 6);
  italyRidges(t, d, { dawn: 0.95, sx: 380, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(30, -30, t / d), py: 0, cy: 1000 },
    mid1: () => { for (let i = 0; i < 5; i++) { const x = 160 + i * 190 + ((t * 26) % 190); elephant(x, ridgeY(x, 1150, 4.1, 140) + 4, 0.34, t, { ph: i, col: '#120608', flag: '#9E1E1E' }); }
      for (let i = 0; i < 14; i++) { const x = 60 + i * 72 + ((t * 26) % 72); legionary(x, ridgeY(x, 1150, 4.1, 140) + 2, 0.3, t, { ph: i, col: '#120608', shield: '#3A0A0A' }); } },
    near: () => { standard(300, ridgeY(300, 1500, 7.7, 170, 0.6) + 40, 1.0, -0.5 * easeOut(seg(u, h1 - 0.1, h1 + 0.3))); standard(820, ridgeY(820, 1500, 7.7, 170, 0.6) + 40, 0.95, 0.55 * easeOut(seg(u, h2 - 0.1, h2 + 0.3))); } });
  flash(u - h1, '255,120,90', 0.3, 0.45); flash(u - h2, '255,120,90', 0.3, 0.55);
  chipAt('Second Punic War · Italy', 300, seg(u, 0.1, 0.4));
};
DRAW.sc3 = (t, d) => { // Fabius on the high ground; enemy camp fires far below; hourglass appears at "patience"
  const u = lt('n3'); const kn = kin('n3', 6, 0.1, 0.3), kb = kin('n3', 8, 0.1, 0.3), kh = kin('n3', 12, 0.1, 0.4);
  italyRidges(t, d, { dawn: 0.45, sx: 820, cam: { zoom: lerp(1.0, 1.09, ease(t / d)), px: lerp(-30, 10, t / d), py: 0, cy: 1150 },
    mid1: () => { for (let i = 0; i < 16; i++) { const x = 40 + i * 64; campfire(x, ridgeY(x, 1150, 4.1, 140) + 40 + rnd(i) * 60, 0.6 + rnd(i * 3) * 0.5, t + i); } },
    near: () => { general(420, ridgeY(420, 1500, 7.7, 170, 0.6) + 10, 1.05, t, { rim: '#FFD08A', crest: '#9E1E1E' });
      if (kh > 0) alpha(kh, () => hourglass(760, ridgeY(760, 1500, 7.7, 170, 0.6) - 130, 0.62 * back(kh), t, { flow: 0.2 + seg(u, wt('n3', 12), d) * 0.5, glow: 0.45 })); } });
  nameChip('FABIUS MAXIMUS', 460, 640, kn, M.gold2);
  if (kb > 0) withT(W / 2, 470, back(kb), 0, () => alpha(clamp(kb * 1.4) * (1 - seg(u, wt('n3', 11) - 0.1, wt('n3', 11) + 0.2)), () => { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#E8DCC0'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-70, 70); ctx.lineTo(70, -70); ctx.moveTo(70, 70); ctx.lineTo(-70, -70); ctx.stroke(); ctx.restore(); P(circ(0, 0, 120), null, '#C0392B', 12); line(-85, 85, 85, -85, '#C0392B', 12); }));
};
DRAW.sc4 = (t, d) => { // shadowing march: Roman column on the high ridge keeps pace with the enemy below → "THE DELAYER"
  const u = lt('n4'); const kd = kin('n4', 8, 0.1, 0.35);
  italyRidges(t, d, { dawn: 0.65, sx: 560, cam: { zoom: lerp(1.08, 1.0, ease(t / d)), px: lerp(0, 0, t / d), py: 0, cy: 1100 },
    mid1: () => { for (let i = 0; i < 4; i++) { const x = ((i * 260 + t * 60) % 1300) - 120; elephant(x, ridgeY(x, 1150, 4.1, 140) + 6, 0.3, t, { ph: i, f: -1, col: '#160708' }); } },
    near: () => { for (let i = 0; i < 9; i++) { const x = ((i * 140 + t * 60) % 1300) - 120; legionary(x, ridgeY(x, 1500, 7.7, 170, 0.6) + 6, 0.85, t, { ph: i * 0.7, f: -1, rim: '#FFD08A', shield: '#5A1010' }); } } });
  if (kd > 0) { glow(W / 2, 470, 420, '#FFC27A', 0.25 * kd); bigText('THE DELAYER', W / 2, 460, 124, M.gold2, kd); alpha(kd, () => txt('“Cunctator”', W / 2, 570, 56, M.parch, 'CrimsonText', 700)); }
  chipAt('Rome survives', 300, kin('n4', 2, 0.1, 0.3) * (1 - kd));
};
DRAW.sc5 = (t, d) => { // tent: young Scipio draws the route to Africa; Fabius blocks it
  const u = lt('n5'); const ka = clamp(seg(u, wt('n5', 9) - 0.6, wt('n5', 13) + 0.2)), kf = kin('n5', 14, 0.1, 0.35), kb = kin('n5', 15, 0.1, 0.4);
  tentInterior(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 },
    mid: [{ z: 0.45, draw: () => { medMap(540, 760, 0.88, t, { arrow: ka, block: kb, rot: -0.03 }); } }],
    front: [{ z: 0.85, draw: () => { general(130, 1760, 1.05, t, { f: 1, rim: '#FFC27A', crest: '#C9A040', young: true, arm: kin('n5', 3, 0.2, 0.5) * 0.9, wind: 0.3 });
      alpha(0.3 + 0.7 * kf, () => general(960, 1760, 1.05, t, { f: -1, rim: RW.steel, crest: '#5A1212', arm: kf * 1.0, wind: 0.3 })); } }] });
  nameChip('SCIPIO', 200, 260, kin('n5', 3, 0.1, 0.3), '#FFC27A');
  nameChip('FABIUS', 860, 260, kf, RW.steel);
};
DRAW.sc6 = (t, d) => { // quote card over the dim tent; hourglass on the table
  tentInterior(t, d, { cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, py: 0, cy: 1000 }, table: () => hourglass(540, 1480, 0.9, t, { flow: 0.6 + t * 0.03, glow: 0.5 }) });
  ctx.fillStyle = 'rgba(4,3,6,0.35)'; ctx.fillRect(0, 0, W, H);
  quoteCard('q1', 2, 'he perceived not that the times had changed.', '— Discourses, Book III, Ch. 9 (tr. Thomson)', ['times', 'changed'], { cy: 700, size: 70 });
  if (lt('q1') < wt('q1', 2) - 0.4) bigText("MACHIAVELLI'S VERDICT", W / 2, 700, 70, M.gold2, seg(lt('q1'), 0, 0.3), 'Oswald', 700);
};
DRAW.sc7 = (t, d) => { // in essence: on the map, Hannibal's elephant stays in Italy, the Africa route greys out
  const u = lt('n6'); const ke = kin('n6', 7, 0.2, 0.5);
  tentInterior(t, d, { cam: { zoom: lerp(1.12, 1.2, ease(t / d)), px: 0, py: 0, cy: 800 },
    mid: [{ z: 0.45, draw: () => medMap(540, 760, 0.88, t, { arrow: 1, arrowA: 0.25 + 0.75 * (1 - seg(u, wt('n6', 3), wt('n6', 6))), block: 1, blockCol: '#6A5A4A', ele: { k: ke, stuck: ke }, fab: kin('n6', 6, 0.1, 0.3) }) }] });
  chipAt('in essence · Discourses III.9', 300, seg(u, 0.05, 0.35));
};
DRAW.sc8 = (t, d) => { // modern desk at dawn: double checks earn trust → the deadline jumps, careful turns slow
  const u = lt('n7'); const c1 = kin('n7', 6, 0.05, 0.3), c2 = kin('n7', 7, 0.05, 0.3), c3 = kin('n7', 9, 0.05, 0.3); const fl = seg(u, wt('n7', 12) - 0.1, wt('n7', 13) + 0.2); const slow = kin('n7', 15, 0.1, 0.4);
  office(t, d, { dawn: lerp(0.7, 0.3, slow), cold: slow * 0.7, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 10, t / d), py: 0, cy: 1100 }, mid: [
    { z: 0.38, draw: () => { wallClock(820, 560, 1.1, t, 1 + fl * 30, slow > 0.3); calendarPad(270, 600, 1.15, t, { flip: fl, red: fl > 0.5 }); } },
    { z: 0.62, draw: () => { glow(540, 1050, 230, slow > 0.3 ? '#6A8AC0' : '#FFD08A', 0.22); person(540, 1300, 1.45, { sit: true, f: 1, col: '#050508', rim: slow > 0.3 ? '#9AB4E0' : '#FFD08A', rimA: 0.7 });
      withT(540, 1000, 1, 0, () => { P(rr(-190, -110, 380, 220, 12), 'rgba(236,228,210,0.95)', '#111', 3); for (let i = 0; i < 3; i++) { line(-150, -60 + i * 60, 60, -60 + i * 60, '#6A6A72', 6); }
        [c1, c2, c3].forEach((k, i) => checkMark(120, -50 + i * 60, 0.85, k, slow > 0.3 ? '#8A96A8' : '#2BD47A')); }); } }] });
  if (slow > 0) { withT(W / 2, 470, 1, 0, () => { bigText('CAREFUL', 0, 0, 104, '#FFFFFF', slow); alpha(slow, () => { line(-260, 8, 260, 8, '#C0392B', 12); }); bigText('→ SLOW', 0, 120, 96, '#9AB4E0', seg(u, wt('n7', 16) - 0.05, wt('n7', 16) + 0.25)); }); }
  else chipAt('Double-checked. Trusted.', 300, c1);
};
DRAW.sc9 = (t, d) => { // quote card over a sky that runs through the times of day; hourglass turns over
  const sp = t / d; const k = 0.5 + 0.5 * Math.sin(sp * 6.283 * 0.9 - 1.2);
  layers([{ z: 0.02, draw: () => dawnSky(t * 3, k, { hy: 1200, sx: 540 + Math.cos(sp * 3.4) * 380, sunY: -Math.sin(sp * 3.1) * 420 }) },
    { z: 0.3, draw: () => ridge(1300, lerpC('#0C1220', '#3A1C26', k), 2.2, 120) },
    { z: 0.7, draw: () => { ridge(1650, '#060509', 5.1, 140, 0.5); hourglass(540, 1530, 0.75, t, { rot: Math.PI * easeOut(seg(t, 0.2, 1.1)), flow: 0.1 + sp * 0.4, glow: 0.4 }); } }],
    { zoom: lerp(1.0, 1.05, ease(sp)), px: 0, py: 0, cy: 1000 });
  ctx.fillStyle = 'rgba(4,3,6,0.25)'; ctx.fillRect(0, 0, W, H);
  quoteCard('q2', 4, "a man's fortunes vary, because times change and he does not change with them.", '— Discourses, Book III, Ch. 9 (tr. Thomson)', ['times', 'change'], { cy: 690, size: 64 });
};
DRAW.sc10 = (t, d) => { // split frame: Fabius in the cool waiting years | Scipio in the gold finish
  const u = lt('n8'); const kL = kin('n8', 5, 0.1, 0.4), kR = kin('n8', 13, 0.1, 0.4); const sx = lerp(W + 200, 560, easeOut(seg(u, wt('n8', 11) - 0.5, wt('n8', 13) + 0.2)));
  const split = (x0, x1, fn) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x1, 0); ctx.lineTo(x1 - 160, H); ctx.lineTo(x0 - (x0 > 0 ? 160 : 0), H); ctx.closePath(); ctx.clip(); fn(); ctx.restore(); };
  const cam = { zoom: lerp(1.02, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 };
  split(-400, sx + 80, () => italyRidges(t, d, { dawn: 0.15, sx: 200, cam, near: () => { general(300, ridgeY(300, 1500, 7.7, 170, 0.6) + 10, 0.95, t, { f: 1, rim: RW.steel, crest: '#5A1212' }); hourglass(130, ridgeY(130, 1500, 7.7, 170, 0.6) - 90, 0.42, t, { glow: 0.3, glowCol: '#9AB4E0', flow: 0.8 }); } }));
  split(sx + 80, W + 400, () => italyRidges(t + 4, d, { dawn: 1, sx: 900, cam, near: () => { general(760, ridgeY(760, 1500, 7.7, 170, 0.6) + 10, 0.95, t, { f: 1, rim: '#FFD08A', crest: '#C9A040', young: true, arm: 1.0 }); }, mid1: () => { for (let i = 0; i < 3; i++) withT(700 + i * 120, 1090 + i * 10, 0.5, 0, () => boat(0, 0, 1, 0, t + i, { sail: '#F2E6C8', glow: 0.25 })); } }));
  if (sx < W) { ctx.save(); ctx.strokeStyle = M.gold2; ctx.lineWidth = 6; ctx.shadowColor = M.gold; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(sx + 80, 0); ctx.lineTo(sx - 80, H); ctx.stroke(); ctx.restore(); }
  nameChip('FABIUS · THE WAITING YEARS', 330, 300, kL, RW.steel);
  nameChip('SCIPIO · THE FINISH', 760, 400, kR, '#FFC27A');
};
DRAW.sc11 = (t, d) => { // in essence: many temperaments on one hillside adapt better than one ruler on a pedestal
  const u = lt('n9'); const km = kin('n9', 6, 0.2, 0.6), kr = kin('n9', 11, 0.1, 0.4);
  const rims = ['#FFD08A', '#9AB4E0', '#E87A5A', '#7AD0B0', '#F6D27A', '#C8A0E8', '#FFB070', '#8AC8F0', '#F09090'];
  italyRidges(t, d, { dawn: 0.85, sx: 540, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(10, -10, t / d), py: 0, cy: 1150 },
    near: () => { for (let i = 0; i < 9; i++) { const x = 150 + i * 100, y = ridgeY(x, 1500, 7.7, 170, 0.6) + 14; const ki = clamp(km * 9 - i * 0.6); if (ki <= 0) continue;
        alpha(ki, () => person(x, y + (1 - ki) * 40, 0.55 + 0.18 * rnd(i * 4), { f: i % 2 ? 1 : -1, col: '#06050A', rim: rims[i], rimA: 0.9, hair: i % 3 === 1 })); } } });
  // the lone ruler on a pedestal, dimming as the crowd glows
  withT(860, 760, 0.75, 0, () => alpha(1 - 0.65 * kr, () => { P(rr(-46, 60, 92, 900, 4), '#0A080C', null); alpha(0.5, () => line(40, 70, 40, 950, '#FFB070', 3)); P(rr(-90, 0, 180, 70, 6), '#1A1418', null); bust(0, 0, 1.0, { rim: M.gold, rimA: 0.6 }); crown(0, -222, 0.5, t); }));
  chipAt('in essence · Discourses III.9', 300, seg(u, 0.05, 0.35));
  if (km > 0.3) bigText('MANY MINDS', 330, 520, 84, M.gold2, seg(km, 0.3, 0.8));
};
DRAW.sc12 = (t, d) => { // a friend at your shoulder points to the change in the sky you can't see
  const u = lt('n10'); const kp = kin('n10', 5, 0.2, 0.5); const ks = kin('n10', 8, 0.1, 0.6);
  italyRidges(t, d, { dawn: lerp(0.25, 0.95, ks), sx: 860, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-20, 20, t / d), py: 0, cy: 1200 },
    front: [{ z: 0.95, draw: () => { person(330, 1880, 1.6, { f: 1, col: '#040307', rim: '#FFD08A', rimA: 0.8 });
      withT(620, 1880, 1.6, 0, () => { person(0, 0, 1, { f: -1, col: '#040307', rim: '#9AB4E0', rimA: 0.85, hair: true }); withT(60, -340, 1, -2.2 * kp, () => { const a = new Path2D(); a.roundRect(-14, 0, 28, 160, 14); P(a, '#040307', null); rimStroke(a, '#9AB4E0', 0.85, 4); }); }); } }] });
  // leaves turning in the wind = a new season
  for (let i = 0; i < 16; i++) { const p = (t * 0.25 + rnd(i)) % 1; const x = lerp(W + 50, -50, p), y = 500 + rnd(i * 3) * 700 + Math.sin(t * 2 + i) * 40; alpha(ks * 0.9, () => withT(x, y, 1, t * 3 + i, () => P(ell(0, 0, 14, 7), ['#E8A040', '#C0392B', '#F6D27A'][i % 3], null))); }
};
DRAW.sc13 = (t, d) => { // today: carry the problem across the table to your opposite
  const u = lt('n11'); const kc = clamp(seg(u, wt('n11', 7) - 0.2, wt('n11', 12))); const ka = kin('n11', 13, 0.1, 0.4);
  tentInterior(t + 10, d, { door: 1, cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => { person(190, 1300, 1.4, { f: 1, sit: true, col: '#06050A', rim: '#9AB4E0', rimA: 0.85 }); person(890, 1300, 1.4, { f: -1, sit: true, col: '#06050A', rim: '#FFC27A', rimA: 0.85, hair: true }); } }],
    table: () => { hourglass(150, 1400, 0.35, t, { glow: 0.2, glowCol: '#9AB4E0' });
      withT(930, 1390, 0.9, 0.1, () => { alpha(0.8, () => { for (let i = 0; i < 4; i++) line(-60 + i * 10, -40 + i * 26, 60 - i * 6, -50 + i * 24, '#E8C070', 4); }); });
      withT(lerp(320, 720, ease(kc)), 1540 - Math.sin(kc * Math.PI) * 60, 0.85, lerp(-0.15, 0.12, kc), () => { glow(0, 0, 160, '#FFC27A', 0.3); P(rr(-120, -78, 240, 156, 10), '#EADBB8', '#2A1A10', 3); txt('?', 0, 4, 120, '#8E1B1B', 'CrimsonText', 700); }); } });
  chipAt('TODAY · ask your opposite', 300, seg(u, 0.05, 0.35));
  if (ka > 0) sayBubble(780, 860, ka, 'How would you move?', '#FFC27A', 46);
};
DRAW.sc14 = (t, d) => { // comment question: two shields — the hourglass (wait) and the sword (strike)
  const u = lt('n12'); const kL = kin('n12', 0, 0.2, 0.4), kR = kin('n12', 2, 0.1, 0.4);
  italyRidges(t, d, { dawn: 0.6, sx: 540, cam: { zoom: 1.12, px: 0, py: 0, cy: 1100 } });
  ctx.fillStyle = 'rgba(4,3,8,0.45)'; ctx.fillRect(0, 0, W, H);
  const shield = (x, k, col, rim, emblem, label) => { if (k <= 0) return; withT(x, 760, back(k), 0, () => { glow(0, 0, 320, rim, 0.3); const s = new Path2D(); s.moveTo(-170, -220); s.lineTo(170, -220); s.lineTo(170, 20); s.quadraticCurveTo(160, 180, 0, 260); s.quadraticCurveTo(-160, 180, -170, 20); s.closePath(); P(s, col, rim, 8); emblem(); txt(label, 0, 340, 64, rim, 'Oswald', 700); }); };
  shield(290, kL, '#122438', '#9AB4E0', () => hourglass(0, 0, 0.62, t, { glow: 0.2, glowCol: '#9AB4E0', flow: 0.5 }), 'FABIUS · WAIT');
  shield(790, kR, '#3A0E0E', '#FFC27A', () => { withT(0, 0, 1.1, 0.0, () => { P(poly([-14, -170, 14, -170, 14, 90, -14, 90]), '#E8E2D6', null); P(poly([-14, -170, 0, -200, 14, -170]), '#E8E2D6', null); P(rr(-70, 90, 140, 22, 8), M.gold, null); P(rr(-12, 112, 24, 70, 6), '#3A2414', null); }); }, 'SCIPIO · STRIKE');
  if (kR > 0) bigText('WHICH ARE YOU?', W / 2, 330, 96, '#FFFFFF', kin('n12', 3, 0.1, 0.3));
};
DRAW.sc15 = (t, d) => { // end card
  italyRidges(t + 20, d, { dawn: 1, sx: 540, cam: { zoom: 1.15, px: 0, py: 0, cy: 1100 }, near: () => general(540, ridgeY(540, 1500, 7.7, 170, 0.6) + 8, 0.7, t, { rim: '#FFD08A' }) });
  ctx.fillStyle = 'rgba(3,3,8,0.64)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('read the season', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc15') { watermark(T); captions(); }
}
function drawCover() {
  GT = LINES.h1.start + 1.0; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  italyRidges(2.0, 4, { dawn: 0.8, sx: 700, cam: { zoom: 1.12, px: 0, py: 0, cy: 1100 }, near: () => general(640, ridgeY(640, 1500, 7.7, 170, 0.6) + 8, 0.95, 2.0, { f: -1, rim: '#FFD08A' }),
    front: [{ z: 1.05, draw: () => hourglass(200, 1600, 1.5, 2.0, { flow: 0.45, glow: 0.3 }) }] }); ctx.filter = 'none';
  vign(0.5); glow(W / 2, 520, 700, '#000', 0.5);
  withT(W / 2, 230, 1, 0, () => { ctx.font = '700 54px Oswald'; const s = 'MACHIAVELLI'; const w = ctx.measureText(s).width + 80; P(rr(-w / 2, -44, w, 88, 44), 'rgba(110,14,14,0.92)', M.gold2, 4); txt(s, 0, 3, 54, '#FFF3D6', 'Oswald', 700); });
  bigText('CHANGE', W / 2, 400, 170, '#FFFFFF', 1);
  bigText('WITH THE TIMES', W / 2, 545, 104, M.gold2, 1);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(980, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 918, 48, 124, 124); ctx.restore();
  bigText('Discourses III.9 · Fabius the Delayer', W / 2, 660, 50, M.parch, 1, 'CrimsonText', 700);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
