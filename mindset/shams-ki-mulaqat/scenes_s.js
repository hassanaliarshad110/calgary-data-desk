// ===== "The Stranger Who Made Rumi a Poet" — Rumi's Voice scene set (Konya, late November 1244; Nicholson 1898)
// New this time: a flat-roofed dawn town with a caravan gate, a lecture hall of 400 tiny student silhouettes under
// arched light beams, the wanderer in coarse black felt (staff, hood, ragged hem), two figures on a rooftop by a
// lantern, the dawn road (leaving / coming back / gone, footprints fading), the lone candle with LOVE·LONGING·LOSS,
// the book "DIVAN OF SHAMS" with a sun seal, an alchemist's copper cup turning gold, the still pool whose reflection
// is the wanderer, a modern classroom chalkboard, a phone message at a dawn window, a lantern street question beat,
// and an end card with a whirling silhouette at sunrise.
const S2 = { gold: '#F6D27A', teal: '#3FA7A8', dawn: '#FFB56A', rose: '#E8806A', ink: '#04060C', copper: '#B8673A', felt: '#0B0A0D' };
function easeIO(x) { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
function tagS(s, x, y, k, col = S2.gold, size = 42) { if (k <= 0) return; withT(x, y, lerp(0.85, 1, back(k)), 0, () => alpha(clamp(k * 1.6), () => { ctx.font = `700 ${size}px Oswald`; const w = ctx.measureText(s).width + 46; P(rr(-w / 2, -size * 0.76, w, size * 1.52, size * 0.76), 'rgba(8,6,10,0.8)', col, 3); txt(s, 0, 2, size, col, 'Oswald', 700); })); }

// ---- dawn sky: k 0 (pre-dawn blue) .. 1 (sunrise gold)
function dawnSkyS(t, k = 0.6, o = {}) {
  const hy = o.hy || 1180, sx = o.sx ?? 560;
  const g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, lerpC('#02050F', '#0A1C3E', k)); g.addColorStop(0.55, lerpC('#081C36', '#2B5876', k)); g.addColorStop(0.85, lerpC('#0E2A40', '#C77A5A', k)); g.addColorStop(1, lerpC('#14384A', '#FFB46A', k));
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  starsT(t, Math.round(160 * (1 - k)), 800, o.seed || 5);
  const sy = lerp(hy + 140, hy - 90, k) + (o.sun ?? 0);
  glow(sx, sy, 900, '#FF9A50', 0.22 + 0.3 * k); glow(sx, sy, 260, '#FFE2A8', 0.25 + 0.45 * k);
  P(circ(sx, sy, 96), `rgba(255,228,170,${0.35 + 0.6 * k})`, null);
  alpha(0.18 + 0.2 * k, () => { for (let i = 0; i < 4; i++) P(ell(160 + i * 260 + Math.sin(t * 0.2 + i) * 30, 520 + i * 70, 220, 18), '#FFD9A0', null); });
}
// ---- flat-roofed town row (secular, stylised): blocks, arched doors, small lit windows, cypresses
function cypress(x, y, h, col) { const p = new Path2D(); p.moveTo(x, y - h); p.bezierCurveTo(x + h * 0.16, y - h * 0.6, x + h * 0.14, y - h * 0.15, x + 6, y); p.lineTo(x - 6, y); p.bezierCurveTo(x - h * 0.14, y - h * 0.15, x - h * 0.16, y - h * 0.6, x, y - h); P(p, col, null); }
function townRow(y, s, col, seed, lit = 0.6, o = {}) {
  let x = -160; let i = 0;
  while (x < W + 160) { const w = (120 + rnd(seed + i) * 150) * s, h = (110 + rnd(seed + i * 3) * 190) * s;
    P(rr(x, y - h, w, h + 400, 3), col, null); P(rr(x - 6 * s, y - h - 10 * s, w + 12 * s, 14 * s, 3), col, null);
    if (lit > 0) { const nw = Math.floor(w / (44 * s)); for (let j = 0; j < nw; j++) { if (rnd(seed + i * 7 + j) < 0.55) continue; const wx = x + 14 * s + j * 44 * s, wy = y - h + 34 * s + rnd(i + j) * (h * 0.4);
      P(rr(wx, wy, 18 * s, 24 * s, [9 * s, 9 * s, 0, 0]), `rgba(255,190,110,${lit * (0.5 + 0.5 * rnd(i * 5 + j))})`, null); glow(wx + 9 * s, wy + 12 * s, 40 * s, '#FFB45A', 0.25 * lit); } }
    if (rnd(seed + i * 11) > 0.6) P(rr(x + w * 0.4, y - 70 * s, 34 * s, 70 * s, [17 * s, 17 * s, 0, 0]), `rgba(255,170,90,${0.6 * lit})`, null);
    if (rnd(seed + i * 13) > 0.72) cypress(x + w + 14 * s, y, 260 * s, col);
    x += w + (8 + rnd(seed + i * 5) * 30) * s; i++; }
  if (o.gate) { const gx = o.gate, gw = 260 * s, gh = 380 * s; // caravan gate with pointed arch
    P(rr(gx - gw / 2 - 40 * s, y - gh - 60 * s, gw + 80 * s, gh + 460 * s, 4), col, null);
    const a = new Path2D(); a.moveTo(gx - gw / 2 + 30 * s, y); a.lineTo(gx - gw / 2 + 30 * s, y - gh * 0.62); a.quadraticCurveTo(gx - gw / 2 + 30 * s, y - gh * 0.95, gx, y - gh); a.quadraticCurveTo(gx + gw / 2 - 30 * s, y - gh * 0.95, gx + gw / 2 - 30 * s, y - gh * 0.62); a.lineTo(gx + gw / 2 - 30 * s, y); a.closePath();
    P(a, o.gateFill || 'rgba(255,190,120,0.55)', null); if (o.gateIn) { ctx.save(); ctx.clip(a); o.gateIn(); ctx.restore(); } P(a, null, 'rgba(255,214,150,0.5)', 4 * s); }
}
// ---- the wanderer in coarse black felt: hood, cloak with ragged hem, staff; feet at (x,y); f facing; walk phase
function wanderer(x, y, s, t, o = {}) {
  const f = o.f || 1, ph = o.walk ?? 0, rim = o.rim || S2.gold, rimA = o.rimA ?? 0.85;
  withT(x, y - Math.abs(Math.sin(ph * Math.PI)) * 8 * (o.walk != null ? 1 : 0), s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(t * 1.6) * 6 + Math.sin(ph * 6.283) * 10;
    const cl = new Path2D(); cl.moveTo(-40, -470); cl.bezierCurveTo(-96, -380, -126, -200, -150 - sw * 0.5, 0);
    for (let xx = -150; xx <= 140; xx += 18) cl.lineTo(xx + sw * 0.3, (rnd(xx + 7) * 26) - 6);
    cl.bezierCurveTo(120, -200, 96, -380, 52, -470); cl.closePath(); P(cl, S2.felt, null);
    ctx.save(); ctx.clip(cl); alpha(0.16, () => { for (let i = 0; i < 160; i++) { const px = -150 + rnd(i) * 300, py = -470 + rnd(i + 3) * 480; ctx.fillStyle = i % 2 ? '#3A3440' : '#000'; ctx.fillRect(px, py, 3, 3); } }); ctx.restore(); // felt texture
    P(ell(4, -452, 74, 30), S2.felt, null); // cowl of felt round the shoulders
    P(rr(-14, -486, 30, 40, 8), S2.felt, null); P(ell(8, -522, 34, 40), S2.felt, null); P(poly([38, -536, 56, -514, 40, -506]), S2.felt, null); // head + nose
    const bd = new Path2D(); bd.moveTo(-14, -506); bd.quadraticCurveTo(0, -452, 26, -458); bd.quadraticCurveTo(46, -470, 42, -498); bd.closePath(); P(bd, S2.felt, null); // beard
    P(rr(-26, -604, 64, 62, [30, 30, 6, 6]), S2.felt, null); // tall felt cap
    line(98, -560, 120 + Math.sin(ph * 6.283) * 8, 10, '#1A1208', 12); P(ell(98, -470, 22, 16), S2.felt, null); // staff + hand
    ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, -2);
    ctx.beginPath(); ctx.moveTo(38, -600); ctx.lineTo(38, -548); ctx.lineTo(56, -514); ctx.lineTo(42, -500); ctx.quadraticCurveTo(46, -470, 26, -458); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60, -440); ctx.bezierCurveTo(96, -380, 120, -200, 140, 0); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(104, -560); ctx.lineTo(126, 10); ctx.stroke(); ctx.restore();
  });
}
// ---- the scholar (Rumi as a stylised silhouette): long robe, rounded tall cap; feet at (x,y)
function scholar(x, y, s, t, o = {}) {
  const f = o.f || 1, rim = o.rim || S2.teal, rimA = o.rimA ?? 0.85, sit = o.sit;
  withT(x, y, s, 0, () => { ctx.scale(f, 1); const br = Math.sin(t * 1.3) * 3;
    const robe = new Path2D();
    if (sit) { robe.moveTo(-60, -300); robe.bezierCurveTo(-110, -220, -170, -80, -190, 0); robe.lineTo(170, 0); robe.bezierCurveTo(150, -80, 100, -220, 60, -300); robe.closePath(); }
    else { robe.moveTo(-58, -440); robe.bezierCurveTo(-90, -300, -140, -120, -150, 0); robe.lineTo(140, 0); robe.bezierCurveTo(124, -140, 80, -300, 62, -440); robe.quadraticCurveTo(0, -466, -58, -440); robe.closePath(); }
    P(robe, R.body, null);
    const hy = sit ? -350 : -500;
    P(rr(-15, hy + 6, 30, 44, 8), R.body, null); P(ell(6, hy - 20 + br * 0.3, 36, 42), R.body, null); P(poly([36, hy - 32, 52, hy - 12, 38, hy - 4]), R.body, null);
    P(rr(-30, hy - 108, 64, 76, [30, 30, 6, 6]), R.body, null);
    if (o.arm) { ctx.strokeStyle = R.body; ctx.lineCap = 'round'; ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(40, hy + 70); ctx.quadraticCurveTo(110, hy + 90, 150 + o.arm * 20, hy + 40 - o.arm * 60); ctx.stroke(); }
    ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(6, hy - 20, 36, 42, 0, -1.3, 0.9); ctx.stroke();
    ctx.beginPath(); if (sit) { ctx.moveTo(62, -300); ctx.bezierCurveTo(104, -220, 152, -80, 172, 0); } else { ctx.moveTo(64, -440); ctx.bezierCurveTo(82, -300, 126, -140, 142, 0); } ctx.stroke();
    ctx.beginPath(); ctx.moveTo(36, hy - 100); ctx.lineTo(36, hy - 40); ctx.stroke(); ctx.restore();
  });
}
// ---- quote card (parchment) — '—' tokens drawn but not timed; trailing '…' allowed
function quoteCardS(id, from, text, cites, gold, o = {}) {
  const u = lt(id); const k0 = o.in ?? (wordT(id, from) - 0.45); const k = easeOut(seg(u, k0, k0 + 0.5)); if (k <= 0) return;
  const words = text.split(' '); const size = o.size || 66; const font = `600 ${size}px CrimsonText`;
  const lines = wrapWords(words, font, 800); const lh = size * 1.22; const lab = o.label ? 64 : 0; const ch = cites.length * 48; const hh = lines.length * lh + 170 + ch + lab; const cy = o.cy || 700;
  withT(W / 2, cy + (1 - k) * 60, 1, (1 - k) * 0.02, () => alpha(k, () => {
    glow(0, 0, 640, '#000', 0.6); const pw = 920, ph = hh; const g = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2); g.addColorStop(0, '#F0E2C2'); g.addColorStop(1, '#D9C292');
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    const pp = new Path2D(); pp.moveTo(-pw / 2, -ph / 2 + 10); for (let i = 0; i <= 20; i++) pp.lineTo(-pw / 2 + pw * i / 20, -ph / 2 + Math.sin(i * 2.1) * 5); pp.lineTo(pw / 2, ph / 2); for (let i = 20; i >= 0; i--) pp.lineTo(-pw / 2 + pw * i / 20, ph / 2 + Math.sin(i * 1.7) * 5); pp.closePath();
    P(pp, g, null); ctx.restore();
    alpha(0.5, () => { const r = ctx.createRadialGradient(0, 0, 200, 0, 0, 640); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(90,50,10,0.55)'); ctx.fillStyle = r; ctx.fill(pp); });
    txt('“', -pw / 2 + 70, -ph / 2 + 70 + lab, 150, '#1E5A60', 'CrimsonText', 700);
    if (o.label) txt(o.label, 0, -ph / 2 + 62, 44, '#1E5A60', 'Oswald', 700);
    let wi = 0, lastSaid = false; const y0 = -ph / 2 + 110 + lab + lh / 2;
    lines.forEach((ln, li) => { ctx.font = font; const lw = ctx.measureText(ln.join(' ')).width; let x = -lw / 2;
      ln.forEach(w => { const dash = w === '—'; let said; if (dash) said = lastSaid; else { const gi = from + wi; said = u >= wordT(id, Math.min(gi, LINES[id].words.length - 1)) - 0.03; wi++; } lastSaid = said;
        const isG = !dash && gold.some(g => w.toLowerCase().replace(/[^a-z]/g, '') === g);
        const fw = `${isG && said ? 700 : 600} ${size}px CrimsonText`; ctx.font = fw; const ww = ctx.measureText(w + ' ').width;
        txt(w, x, y0 + li * lh, size, said ? (isG ? '#8A5A10' : '#24170C') : 'rgba(60,40,20,0.28)', 'CrimsonText', isG && said ? 700 : 600, 'left');
        if (isG && said) { ctx.font = fw; ctx.fillStyle = 'rgba(200,140,30,0.6)'; ctx.fillRect(x, y0 + li * lh + size * 0.42, ctx.measureText(w.replace(/[^A-Za-z]/g, '')).width, 4); }
        x += ww; }); });
    cites.forEach((c, i) => txt(c, 0, ph / 2 - 50 - (cites.length - 1 - i) * 48, 38, '#5A3A1A', 'CrimsonText', 600));
  }));
}
// ---- copper/gold cup (alchemy): g 0 copper .. 1 gold, from the touch point upward
function cupS(x, y, s, g, t) { withT(x, y, s, 0, () => {
  const body = new Path2D(); body.moveTo(-150, -300); body.bezierCurveTo(-150, -120, -80, -40, -30, -20); body.lineTo(-30, 60); body.lineTo(-110, 90); body.lineTo(110, 90); body.lineTo(30, 60); body.lineTo(30, -20); body.bezierCurveTo(80, -40, 150, -120, 150, -300); body.closePath();
  const cg = ctx.createLinearGradient(-150, 0, 150, 0); cg.addColorStop(0, '#4A2210'); cg.addColorStop(0.35, '#B8673A'); cg.addColorStop(0.55, '#E09A68'); cg.addColorStop(1, '#3A1A0A'); P(body, cg, null);
  if (g > 0) { ctx.save(); ctx.clip(body); const yy = lerp(100, -320, easeIO(g)); const gg = ctx.createLinearGradient(-150, 0, 150, 0); gg.addColorStop(0, '#6A4A10'); gg.addColorStop(0.35, '#E2B04A'); gg.addColorStop(0.55, '#FFF0B0'); gg.addColorStop(1, '#5A3A08');
    ctx.fillStyle = gg; ctx.fillRect(-200, yy, 400, 500); glow(0, yy, 140, '#FFE7A0', 0.7 * (1 - Math.abs(g - 0.5) * 1.4)); ctx.restore(); glow(0, -140, 420, '#F6D27A', 0.35 * g); }
  P(ell(0, -300, 150, 26), '#1A0C06', g > 0.95 ? 'rgba(255,230,160,0.9)' : 'rgba(255,180,120,0.6)', 4);
  alpha(0.55, () => line(-110, -260, -96, -90, 'rgba(255,240,210,0.7)', 6));
}); }
function pageFly(t, n, seed, k, col = '#E8D6AE') { for (let i = 0; i < n; i++) { const ph = (t * 0.18 + rnd(i + seed)) % 1; if (k <= 0) continue; const x = 200 + rnd(i * 3 + seed) * 680 + Math.sin(t + i) * 60, y = 1150 - ph * 900;
  withT(x, y, 0.8 + rnd(i) * 0.5, Math.sin(t * 1.5 + i) * 0.6, () => alpha(k * (1 - ph) * 0.9, () => { P(rr(-40, -28, 80, 56, 4), col, null); for (let l = 0; l < 4; l++) line(-28, -14 + l * 10, 22, -14 + l * 10, 'rgba(60,40,20,0.5)', 2); })); } }
function footprints(x0, y0, n, k, fade = 0) { for (let i = 0; i < n; i++) { if (i / n > k) break; const p = i / n; const x = x0 + Math.sin(i * 1.3) * 10 + (i % 2 ? 18 : -18) * (1 - p * 0.7), y = y0 - p * 380; const s = 1 - p * 0.75;
  alpha((1 - fade) * (0.7 - p * 0.4), () => P(ell(x, y, 12 * s, 22 * s), 'rgba(20,10,8,0.8)', null)); } }

// ================= SCENES =================
// ---- hook: dawn over the town; the wanderer far down the road toward the gate
function townScene(t, d, o = {}) {
  const k = o.k ?? 0.5;
  layers([
    { z: 0.02, draw: () => dawnSkyS(t, k, { sx: o.sx ?? 600, hy: 1080, seed: o.seed || 4 }) },
    { z: 0.12, haze: 0.06, draw: () => townRow(1020, 0.55, lerpC('#0A1426', '#2A1A26', k), 3, 0.5) },
    { z: 0.3, haze: 0.03, draw: () => townRow(1110, 0.85, lerpC('#060C1A', '#1A1018', k), 11, 0.7, { gate: o.gate ?? 560, gateIn: o.gateIn }) },
    { z: 0.55, draw: () => { // road
      const rd = new Path2D(); rd.moveTo((o.gate ?? 560) - 90, 1110); rd.lineTo((o.gate ?? 560) + 90, 1110); rd.lineTo(W + 260, H + 200); rd.lineTo(-260, H + 200); rd.closePath();
      P(rr(-300, 1100, W + 600, 1000, 0), grad(1100, H, '#140C10', '#05040A'), null); P(rd, grad(1110, H, 'rgba(120,80,60,0.55)', 'rgba(40,24,18,0.9)'), null);
      glow(o.sx ?? 600, 1150, 600, '#FFB46A', 0.12 + 0.1 * k); o.road && o.road(); } },
    ...(o.mid || []),
    { z: 1.1, blur: 7, draw: () => { cypress(40, 2000, 900, '#010204'); cypress(1060, 2040, 820, '#010204'); } },
  ], o.cam || camAt(t, d, 1, 1.08, 20));
  dust(t, 60, [0, 700, W, 900], '255,214,160', 3);
}
DRAW.sc1 = (t, d) => { const u = lt('h1'); const wk = seg(u, wt('h1', 7) - 0.1, d);
  townScene(t, d, { k: lerp(0.3, 0.5, t / d), cam: { zoom: lerp(1.0, 1.14, ease(t / d)), px: 0, py: 0, cy: 1150 },
    mid: [{ z: 0.6, draw: () => { const p = lerp(0.12, 0.42, wk); const y = lerp(1110, 1900, Math.pow(p, 1.4)); wanderer(560 + p * 120, y, 0.12 + p * 0.9, t, { walk: t * 1.1, rim: S2.gold, rimA: 0.9 }); } }] });
  bigText('AT 37,', W / 2, 360, 120, '#FFFFFF', seg(u, 0, 0.25));
  bigText('NOT A POET.', W / 2, 500, 110, S2.gold, kin('h1', 4, 0.1, 0.3));
  tagS('A STRANGER IS COMING', W / 2, 660, kin('h1', 9, 0.1, 0.35), S2.teal, 42);
};
// ---- Konya lecture hall: 400 tiny listeners, the teacher at the far end under arched light
function hall(t, d, o = {}) {
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0E0A12', '#050307'));
      for (let i = 0; i < 4; i++) { const ax = 120 + i * 250, ay = 300; const a = new Path2D(); a.moveTo(ax, ay + 520); a.lineTo(ax, ay + 120); a.quadraticCurveTo(ax, ay, ax + 85, ay - 30); a.quadraticCurveTo(ax + 170, ay, ax + 170, ay + 120); a.lineTo(ax + 170, ay + 520); a.closePath();
        P(a, grad(ay, ay + 520, lerpC('#2A2440', '#E58A4E', o.dawn ?? 0.6), '#3A2030'), null); P(a, null, '#1A1016', 14); }
      alpha(0.25, () => { for (let i = 0; i < 30; i++) P(rr(rnd(i) * W, 880 + rnd(i + 5) * 180, 90 + rnd(i + 2) * 70, 34, 4), null, '#2A1A1A', 2); }); } },
    { z: 0.2, draw: () => { for (let i = 0; i < 4; i++) beam(205 + i * 250, 560, 160, 120 + i * 300, 1500, 360, '255,190,120', 0.1); } },
    { z: 0.35, draw: () => { P(rr(-200, 1000, W + 400, 1100, 0), grad(1000, H, '#2A1A12', '#080505'), null);
      P(rr(460, 880, 160, 140, 8), '#1E120A', 'rgba(255,200,140,0.4)', 3); book(540, 880, 0.5, t);
      scholar(540, 880, 0.55, t, { rim: S2.gold, rimA: 0.95, arm: Math.sin(t * 2) * 0.5 + 0.5 }); candleM(470, 870, t, 0.5); candleM(610, 870, t + 1, 0.5); } },
    { z: 0.6, draw: () => { // rows of listeners, perspective (≈400 heads)
      let n = 0; for (let r = 0; r < 13; r++) { const y = 1060 + r * r * 5.4 + r * 34, s = 0.07 + r * 0.03, cols = Math.max(9, Math.round(44 - r * 2.6)); const sp = (W + 200) / cols;
        for (let c = 0; c < cols; c++) { if (n >= 400) break; const x = -100 + sp * (c + 0.5) + (r % 2) * sp * 0.5; const k = o.react ? o.react(r, c) : 0;
          bust(x, y + Math.sin(t * 2 + c + r) * 2, s, { col: '#060408', rim: k > 0 ? `rgba(232,96,80,${0.9 * k})` : 'rgba(246,210,122,0.35)', rimA: 0.9, nod: k * Math.sin(t * 7 + c) * 0.2 }); n++; } } } },
  ], o.cam || camAt(t, d, 1.0, 1.06, 20));
  dust(t, 60, [100, 500, 880, 900], '255,220,170', 6);
}
DRAW.sc2 = (t, d) => { const u = lt('n2');
  hall(t, d, { cam: { zoom: lerp(1.12, 1.0, ease(t / d)), px: 0, py: lerp(-60, 0, ease(t / d)), cy: 900 } });
  tagS('782 YEARS AGO THIS WEEK', W / 2, 300, seg(u, 0.05, 0.4), S2.gold, 44);
  bigText('KONYA', W / 2, 430, 118, '#FFFFFF', kin('n2', 7, 0.1, 0.35));
  alpha(kin('n2', 7, 0.0, 0.4), () => txt('late November, 1244', W / 2, 530, 50, M.parch, 'CrimsonText', 600));
  const kc = kin('n2', 14, 0.1, 0.4); if (kc > 0) { const n = Math.round(400 * clamp(seg(u, wt('n2', 14) - 0.1, wt('n2', 16) + 0.3))); withT(W / 2, 680, lerp(0.8, 1, back(kc)), 0, () => alpha(kc, () => { P(rr(-250, -64, 500, 128, 64), 'rgba(8,6,10,0.82)', S2.gold, 3); txt(`${n} STUDENTS`, 0, 4, 64, S2.gold, 'Oswald', 700); })); }
};
// ---- the stranger: close on the wanderer at the gate, coarse felt, wind-blown dust
DRAW.sc3 = (t, d) => { const u = lt('n3');
  townScene(t + 2, d, { k: 0.55, gate: 760, sx: 760, cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(30, -10, ease(t / d)), py: 0, cy: 1100 },
    mid: [{ z: 0.7, draw: () => { glow(470, 1250, 520, '#FFB46A', 0.16); wanderer(430, 1560, 1.6, t, { rim: S2.gold, rimA: 0.95 }); } }] });
  for (let i = 0; i < 40; i++) { const ph = (t * 0.35 + rnd(i)) % 1; alpha((1 - ph) * 0.5, () => P(circ(-40 + ph * 1200, 1300 + rnd(i + 4) * 500 - ph * 120, 3 + rnd(i) * 4), 'rgba(230,190,140,0.7)', null)); }
  bigText('SHAMS', W / 2, 360, 140, S2.gold, kin('n3', 3, 0.1, 0.35));
  alpha(kin('n3', 4, 0.1, 0.4), () => txt('of Tabriz', W / 2, 480, 64, M.parch, 'CrimsonText', 700));
  tagS('COARSE BLACK FELT', 760, 720, kin('n3', 9, 0.1, 0.35), S2.rose, 40);
};
// ---- inseparable: two figures on a rooftop by a lantern; the books closed; students below are scandalized
DRAW.sc4 = (t, d) => { const u = lt('n4'); const kS = kin('n4', 12, 0.1, 0.4);
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 820, my: 330, mr: 80, seed: 9 }) },
    { z: 0.15, haze: 0.05, draw: () => townRow(1100, 0.7, '#06101E', 21, 0.45) },
    { z: 0.4, draw: () => { P(rr(-200, 1180, W + 400, 140, 4), '#0A0A14', 'rgba(160,200,240,0.25)', 3); P(rr(-200, 1320, W + 400, 900, 0), '#05050C', null);
      lantern(540, 1110, 0.95, t, 60); scholar(300, 1180, 0.95, t, { sit: true, rim: S2.teal, rimA: 0.9 }); wanderer(790, 1180, 0.88, t, { f: -1, rim: S2.gold, rimA: 0.9 });
      const kb = kin('n4', 5, 0.1, 0.5); withT(120, 1180, 0.5, 0, () => alpha(1, () => { for (let b = 0; b < 4; b++) P(rr(-90, -40 - b * 36, 180, 32, 4), ['#3A0E0E', '#2A1A0E', '#1E2A2A', '#4A2A10'][b], 'rgba(0,0,0,0.6)', 2); }));
      if (kb > 0) tagS('TEACHING · STOPPED', W / 2, 500, kb, S2.teal, 40); } },
    { z: 0.75, draw: () => { // students below, red-rimmed, whispering
      for (let i = 0; i < 7; i++) { const x = 80 + i * 155, y = 1800 + (i % 2) * 50; bust(x, y, 0.75, { col: '#040306', rim: kS > 0 ? `rgba(232,96,80,${0.95 * kS})` : 'rgba(160,200,240,0.3)', rimA: 0.9, f: i < 4 ? 1 : -1, nod: kS * Math.sin(t * 6 + i) * 0.15 }); } } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-20, 20, t / d), py: 0, cy: 1150 });
  dust(t, 40, [100, 500, 880, 600], '190,215,255', 8);
  bigText('INSEPARABLE', W / 2, 360, 104, '#FFFFFF', kin('n4', 3, 0.1, 0.35));
  sayBubble(300, 1560, kS, 'SCANDAL!', S2.rose, 52, true); sayBubble(820, 1540, kin('n4', 13, -0.1, 0.4), '?!', S2.rose, 60, true);
};
// ---- the road: driven out (walks away), brought back (returns with the son), then gone — footprints fade
DRAW.sc5 = (t, d) => { const u = lt('n5'); const t1 = wt('n5', 7), t2 = wt('n5', 12), t3 = wt('n5', 16); // Rumi's / Then / vanishes
  const away = easeIO(seg(u, 0, t1)), back2 = easeIO(seg(u, t1, t2 - 0.1)), gone = seg(u, t3 - 0.15, t3 + 0.5);
  townScene(t + 6, d, { k: lerp(0.4, 0.15, seg(u, t2, d)), gate: 540, sx: 540, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1200 },
    road: () => { footprints(540, 1780, 22, u < t1 ? away : 1, gone); },
    mid: [{ z: 0.6, draw: () => {
      if (u < t1) { const p = 1 - away; wanderer(540, lerp(1150, 1780, Math.pow(p, 1.2)), lerp(0.15, 0.95, p), t, { walk: t * 1.2, f: -1, rim: S2.gold }); }
      else if (u < t2) { const p = back2; wanderer(560, lerp(1150, 1700, p), lerp(0.15, 0.85, p), t, { walk: t * 1.2, rim: S2.gold }); scholar(420, lerp(1150, 1720, p), lerp(0.1, 0.55, p), t, { rim: S2.teal }); }
      else { const a = 1 - gone; if (a > 0) alpha(a, () => wanderer(540, 1600, 0.75, t, { rim: S2.gold, rimA: 0.9 * a })); }
    } }] });
  tagS(u < t1 ? 'DRIVEN OUT · 1246' : (u < t2 ? 'BROUGHT BACK' : 'ONE NIGHT · 1247'), W / 2, 330, seg(u, 0.05, 0.35), u < t1 ? S2.rose : S2.gold, 44);
  bigText('GONE.', W / 2, 520, 150, '#FFFFFF', gone);
  if (gone > 0) { ctx.fillStyle = `rgba(2,4,10,${0.35 * gone})`; ctx.fillRect(0, 0, W, H); }
};
// ---- love, longing, loss: the scholar alone at a candle at night; pages begin to rise
DRAW.sc6 = (t, d) => { const u = lt('n6'); const kw = [kin('n6', 0, 0.1, 0.35), kin('n6', 1, 0.1, 0.35), kin('n6', 3, 0.1, 0.35)]; const kp = seg(u, wt('n6', 7) - 0.2, wt('n6', 7) + 0.6);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#060A16', '#020306')); const wx = 600, wy = 360; const a = new Path2D(); a.moveTo(wx, wy + 520); a.lineTo(wx, wy + 140); a.quadraticCurveTo(wx, wy, wx + 140, wy - 40); a.quadraticCurveTo(wx + 280, wy, wx + 280, wy + 140); a.lineTo(wx + 280, wy + 520); a.closePath();
      ctx.save(); ctx.clip(a); fullFill(grad(wy, wy + 520, '#061230', '#0D2C4C')); starsT(t, 60, 900, 13); moon(wx + 180, wy + 120, 40, t); ctx.restore(); P(a, null, '#120C10', 16); } },
    { z: 0.4, draw: () => { P(rr(-200, 1120, W + 400, 900, 0), grad(1120, H, '#24160E', '#050304'), null); line(-200, 1122, W + 200, 1122, 'rgba(255,200,140,0.35)', 3);
      glow(560, 1060, 520, '#FF9A40', 0.22 * flick(t)); candleM(560, 1110, t, 1.0); scholar(330, 1180, 0.85, t, { sit: true, f: 1, rim: S2.gold, rimA: 0.9 });
      withT(700, 1180, 0.7, 0, () => { P(rr(-140, -20, 280, 26, 4), '#E8D6AE', null); for (let l = 0; l < 3; l++) line(-110, -10 + l * 0, 100, -10, 'rgba(60,40,20,0.4)', 2); }); } },
    { z: 0.8, draw: () => pageFly(t, 10, 3, kp) },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 });
  bigText('LOVE', W / 2, 330, 96, S2.gold, kw[0]); bigText('LONGING', W / 2, 450, 96, '#FFFFFF', kw[1]); bigText('LOSS', W / 2, 570, 96, S2.rose, kw[2]);
  tagS('SCHOLAR → POET', W / 2, 720, kin('n6', 9, 0.1, 0.4), S2.teal, 44);
};
// ---- the book: "DIVAN OF SHAMS" with a sun seal on a desk, pages fluttering
DRAW.sc7 = (t, d) => { const u = lt('n7'); const kT = kin('n7', 8, 0.2, 0.6);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0C0810', '#030205')); glow(540, 800, 700, '#FF9A40', 0.12); } },
    { z: 0.4, draw: () => { P(rr(-200, 1080, W + 400, 900, 0), grad(1080, H, '#3E2614', '#0A0604'), null);
      withT(540, 1060, 1, -0.04, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 26; P(rr(-300, -400, 600, 420, 18), '#4A1410', null); ctx.restore();
        P(rr(-280, -384, 560, 388, 12), null, 'rgba(246,210,122,0.75)', 4); P(rr(-300, -20, 600, 34, 6), '#E8D6AE', null);
        const ks = clamp(kT * 1.3); glow(0, -230, 160, '#F6D27A', 0.5 * ks); P(circ(0, -230, 62), `rgba(246,210,122,${0.4 + 0.6 * ks})`, null);
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.2; line(Math.cos(a) * 76, -230 + Math.sin(a) * 76, Math.cos(a) * 104, -230 + Math.sin(a) * 104, `rgba(246,210,122,${0.4 + 0.6 * ks})`, 7); }
        alpha(kT, () => { txt('DIVAN', 0, -110, 64, S2.gold, 'Oswald', 700); txt('OF SHAMS', 0, -50, 54, S2.gold, 'Oswald', 700); }); });
      candleM(160, 1040, t, 0.8); candleM(930, 1050, t + 2, 0.7); } },
    { z: 0.85, draw: () => pageFly(t + 4, 8, 9, 0.8) },
  ], { zoom: lerp(1.02, 1.12, ease(t / d)), px: 0, py: 0, cy: 950 });
  bigText("HIS FRIEND'S NAME", W / 2, 330, 84, '#FFFFFF', kin('n7', 4, 0.1, 0.35));
};
// ---- quote card over the alchemist's cup
function alchemy(t, d, g, o = {}) {
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#0A0A12', '#030204')); glow(540, 1150, 700, '#FF9A40', 0.1 + 0.2 * g); } },
    { z: 0.3, draw: () => { alpha(0.35, () => { for (let i = 0; i < 6; i++) P(rr(60 + i * 170, 380 + (i % 2) * 40, 70, 160, [30, 30, 8, 8]), null, 'rgba(160,200,240,0.4)', 3); }); } }, // shelf of flasks
    { z: 0.5, draw: () => { P(rr(-200, 1320, W + 400, 800, 0), grad(1320, H, '#2A1A10', '#050304'), null); line(-200, 1322, W + 200, 1322, 'rgba(255,200,140,0.35)', 3);
      cupS(o.cx ?? 540, o.cy ?? 1300, o.cs ?? 1.15, g, t); o.extra && o.extra(); } },
  ], o.cam || camAt(t, d, 1.0, 1.06, 10));
  dust(t, 50, [200, 700, 680, 700], '255,220,150', 11);
}
DRAW.sc8 = (t, d) => { const u = lt('q1'); const g = seg(u, wt('q1', 14) - 0.1, wt('q1', 16) + 0.5);
  alchemy(t, d, g, { cy: 1720, cs: 0.95 });
  tagS("THE ALCHEMIST'S IMAGE", W / 2, 300, kin('q1', 6, 0.1, 0.4), S2.teal, 40);
  quoteCardS('q1', 8, 'Copper, as soon as it is touched, becomes gold…', ['— Divan of Shams of Tabriz, Ode XXXIX', '(tr. Nicholson, 1898)'], ['gold', 'copper', 'touched'], { size: 74, cy: 720, in: wt('q1', 7) - 0.4 });
};
// ---- my take: the gold was already inside; a fingertip touch turns the cup
DRAW.sc9 = (t, d) => { const u = lt('n8'); const g = easeIO(seg(u, wt('n8', 15) - 0.25, d - 0.05)); const kh = easeIO(seg(u, wt('n8', 11), wt('n8', 15)));
  alchemy(t + 3, d, g, { cy: 1150, cs: 1.15, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 },
    extra: () => { // hand silhouette reaching from the right
      withT(lerp(1300, 760, kh), lerp(700, 860, kh), 1, -0.5, () => { P(rr(0, -40, 520, 90, 40), '#050407', null); P(rr(-90, -30, 140, 34, 17), '#050407', null); alpha(0.8, () => line(-80, -30, 120, -42, 'rgba(246,210,122,0.8)', 3)); if (kh > 0.95) glow(-90, -14, 90, '#FFE7A0', 0.8); }); } });
  tagS('MY TAKE', W / 2, 300, seg(u, 0.05, 0.4), S2.gold, 44);
  bigText('THE GOLD WAS', W / 2, 440, 96, '#FFFFFF', kin('n8', 6, 0.1, 0.35)); bigText('ALREADY THERE', W / 2, 560, 96, S2.gold, kin('n8', 8, 0.1, 0.35));
};
// ---- in essence: the still pool at dawn; the scholar's reflection is the wanderer
DRAW.sc10 = (t, d) => { const u = lt('n9'); const kr = easeIO(seg(u, wt('n9', 7) - 0.2, wt('n9', 10) + 0.4));
  layers([
    { z: 0.02, draw: () => dawnSkyS(t, 0.55, { sx: 760, hy: 1040, seed: 12 }) },
    { z: 0.2, haze: 0.04, draw: () => { townRow(1040, 0.45, '#140E1A', 31, 0.35); } },
    { z: 0.45, draw: () => { P(rr(-200, 1040, W + 400, 1000, 0), '#05060C', null);
      const pool = ell(540, 1360, 620, 230); ctx.save(); ctx.clip(pool); fullFill(grad(1140, 1600, '#2B5876', '#0A1830')); glow(760, 1200, 300, '#FFB46A', 0.35);
      ctx.save(); ctx.translate(0, 2 * 1150); ctx.scale(1, -1); alpha(1 - kr, () => scholar(540, 1150, 0.62, t, { rim: S2.teal })); alpha(kr, () => wanderer(540, 1150, 0.6, t, { rim: S2.gold, rimA: 0.9 })); ctx.restore();
      ripples(1200, 12, 'rgba(255,230,190,0.12)', t * 0.5); ctx.restore(); P(pool, null, 'rgba(255,210,160,0.35)', 3);
      scholar(540, 1150, 0.62, t, { rim: S2.gold, rimA: 0.9 }); glow(540, 900, 260 * kr, '#F6D27A', 0.3 * kr); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1150 });
  chipAt('in essence · as his son wrote', 300, seg(u, -0.05, 0.25), S2.teal);
  bigText('SHAMS', W / 2, 470, 104, S2.gold, kin('n9', 9, 0.1, 0.35)); alpha(kin('n9', 10, 0.1, 0.35), () => txt('in himself', W / 2, 580, 66, '#FFFFFF', 'CrimsonText', 700));
};
// ---- one person: a modern classroom at dawn, a teacher at the chalkboard
DRAW.sc11 = (t, d) => { const u = lt('n10'); const kc = seg(u, wt('n10', 17) - 0.1, wt('n10', 20) + 0.3);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#1A1420', '#07060A')); const wg = ctx.createLinearGradient(0, 260, 0, 900); wg.addColorStop(0, '#2B5876'); wg.addColorStop(1, '#FFB46A'); P(rr(760, 260, 260, 640, 8), wg, '#120C10', 14); line(890, 260, 890, 900, '#120C10', 10); } },
    { z: 0.2, draw: () => { beam(890, 400, 200, 600, 1400, 600, '255,190,120', 0.12);
      P(rr(60, 380, 640, 420, 10), '#14261E', '#3A2614', 16);
      const words = ['YOU', 'CAN', 'DO', 'THIS.']; let x = 120; ctx.font = '700 84px Oswald'; words.forEach((w, i) => { const k = clamp(kc * 4 - i); if (k > 0) alpha(k, () => txt(w, x, 600, 84, '#EDEDE0', 'Oswald', 700, 'left')); x += ctx.measureText(w + ' ').width; });
      alpha(0.25, () => { line(120, 480, 520, 480, '#EDEDE0', 3); line(120, 700, 420, 700, '#EDEDE0', 3); }); } },
    { z: 0.5, draw: () => { P(rr(-200, 1180, W + 400, 900, 0), grad(1180, H, '#20160E', '#050304'), null);
      person(560, 1200, 1.05, { f: -1, rim: S2.gold, rimA: 0.9 }); person(240, 1600, 1.0, { sit: true, f: 1, rim: S2.teal, rimA: 0.85 }); P(rr(80, 1560, 340, 30, 6), '#2A1A10', null); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-10, 20, t / d), py: 0, cy: 1000 });
  bigText('ONE PERSON', W / 2, 300, 100, S2.gold, kin('n10', 11, 0.1, 0.35));
  tagS('NOT A BOOK', W / 2, 420, kin('n10', 6, 0.1, 0.35), S2.rose, 40);
};
// ---- the action: a phone message at a dawn window
DRAW.sc12 = (t, d) => { const u = lt('n11'); const ty = seg(u, wt('n11', 5) - 0.1, wt('n11', 9) + 0.3), sent = kin('n11', 10, 0.0, 0.3);
  layers([
    { z: 0.02, draw: () => dawnSkyS(t, 0.75, { sx: 300, hy: 1300, seed: 21 }) },
    { z: 0.2, draw: () => townRow(1300, 0.7, '#120C16', 41, 0.3) },
    { z: 0.6, draw: () => { withT(560, 860, 0.82, -0.06, () => { // hand + phone
      P(rr(-60, 300, 260, 300, 120), '#050407', null); P(rr(170, -40, 70, 200, 35), '#050407', null);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 40; P(rr(-210, -380, 420, 780, 50), '#0B0B10', '#2A2A33', 6); ctx.restore();
      P(rr(-186, -352, 372, 724, 36), '#141A22', null); glow(0, 0, 360, '#9FC4FF', 0.12);
      txt('message', -140, -300, 34, '#9AA4B4', 'Oswald', 500, 'left');
      const msg = 'You woke something up in me. Thank you.'; const n = Math.floor(msg.length * ty); const shown = msg.slice(0, n);
      if (n > 0) { ctx.font = '600 38px Montserrat'; const lines = wrapWords(shown.split(' '), '600 38px Montserrat', 260); const bh = lines.length * 50 + 40;
        P(rr(-20 - 30, 120 - bh, 230 + 30, bh, 26), sent > 0 ? '#2E8C8C' : '#2A3444', null); lines.forEach((ln, i) => txt(ln.join(' '), -30, 120 - bh + 45 + i * 50, 38, '#FFFFFF', 'Montserrat', 600, 'left')); }
      if (sent > 0) alpha(sent, () => txt('SENT ✓✓', 150, 170, 32, S2.gold, 'Oswald', 700, 'right')); }); } },
  ], { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1000 });
  tagS('THIS MORNING', W / 2, 300, seg(u, 0.05, 0.4), S2.gold, 46);
  bigText('ONE LINE.', W / 2, 430, 96, '#FFFFFF', kin('n11', 8, 0.1, 0.35));
};
// ---- the question: lantern street at blue hour
DRAW.sc13 = (t, d) => { const u = lt('n12');
  layers([
    { z: 0.02, draw: () => dawnSkyS(t, 0.3, { sx: 540, hy: 1200, seed: 25 }) },
    { z: 0.25, draw: () => { townRow(1560, 1.0, '#0A0A16', 51, 0.8); } },
    { z: 0.5, draw: () => { P(rr(-200, 1560, W + 400, 900, 0), grad(1560, H, '#120C10', '#05040A'), null); glow(540, 1560, 600, '#FFB45A', 0.15); for (let i = 0; i < 5; i++) lantern(90 + i * 225, 1000 + (i % 2) * 70, 0.7, t + i, 400); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 });
  bigText('WHO IS', W / 2, 360, 110, '#FFFFFF', kin('n12', 0, 0.1, 0.3)); bigText('YOUR SHAMS?', W / 2, 500, 110, S2.gold, kin('n12', 2, 0.1, 0.3));
  const kc = back(seg(u, wt('n12', 6) - 0.05, wt('n12', 6) + 0.35)); if (kc > 0) withT(W / 2, 700, kc, 0, () => { const b = new Path2D(); b.roundRect(-230, -70, 460, 130, 30); b.moveTo(-40, 60); b.lineTo(-70, 105); b.lineTo(0, 60); P(b, '#F6F2E8', '#111', 4); txt('FIRST NAME ↓', 0, -4, 50, '#1A1A1A', 'Oswald', 700); });
};
// ---- end card: sunrise dunes, a small whirling silhouette, logo, Follow Awazzzz · Mindset
DRAW.sc14 = (t, d) => {
  layers([{ z: 0.02, draw: () => dawnSkyS(t, 0.95, { sx: 540, hy: 1500, seed: 29 }) },
    { z: 0.4, draw: () => { dunes(1560, 40, '#0A0610', 4.1, 'rgba(255,200,140,0.4)'); whirler(830, 1600, 0.42, t, t * 3, S2.gold, 0.8); } }], { zoom: lerp(1, 1.05, t / d), px: 0, py: 0, cy: 1000 });
  ctx.fillStyle = 'rgba(3,3,8,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('pass the gold on', W / 2, 1120, 54, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1250, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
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
  GT = 2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  townScene(2, 4, { k: 0.7, gate: 560, sx: 560, cam: { zoom: 1.0, px: 0, py: 0, cy: 1150 }, mid: [{ z: 0.6, draw: () => { glow(560, 1350, 500, '#FFB46A', 0.25); wanderer(560, 1720, 1.15, 2, { rim: S2.gold, rimA: 1 }); } }] });
  vign(0.5);
  withT(W / 2, 250, 1, 0, () => { ctx.font = '700 54px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 100; P(rr(-w / 2, -44, w, 88, 44), 'rgba(10,6,10,0.88)', S2.teal, 4); txt(s, 0, 3, 54, '#E6FFFF', 'Oswald', 700); });
  bigText('ONE', W / 2, 450, 170, '#FFFFFF', 1);
  bigText('STRANGER', W / 2, 620, 150, S2.gold, 1);
  bigText('made Rumi a poet', W / 2, 780, 84, '#F0E2C2', 1, 'CrimsonText', 700);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(980, 110, 60, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 918, 48, 124, 124); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
