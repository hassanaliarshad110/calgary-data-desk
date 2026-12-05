// ===== "Every Cure Made Her Sicker" — Rumi's Voice (Masnavi Book I, the king and the handmaiden, tr. Nicholson 1926)
// Morning Short, Dec 6 2026. New for this episode: a palace sickroom at dawn (pointed-arch window, hanging lanterns,
// drapes, tiled floor, low divan with the sleeping girl), robed doctors with glowing flasks, an oil lamp whose flame
// shrinks with every cure, a crowned king silhouette, a heart that glows inside a cool body outline, a close-up of the
// healer's fingers on her wrist with a gold pulse thread, a parchment route map whose town lights stay flat until
// SAMARCAND, a dawn Samarcand with domes and a bridge, a moonlit donkey with a thorn, a modern desk at dawn crowded
// by apps, planners and coffee cups, a magnifier that finds the thorn, a notebook question, and a thorn that turns into "?".
const KC = { ink: '#05070C', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', rose: '#E58A6E', amber: '#F6B55A', red: '#E2503A', blood: '#B3232E', parch: '#EADBB8', wall: '#0B1A2A', wall2: '#050A12', tile1: '#0E2A33', tile2: '#06141A' };
function wk(id, s) { const ws = LINES[id].words; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) return k; return 0; }
function kw(id, s, pre = 0.1, d = 0.35) { return kin(id, wk(id, s), pre, d); }
function wts(id, s) { return wt(id, wk(id, s)); }
function kout(id, s) { return 1 - seg(lt(id), wts(id, s) - 0.32, wts(id, s) - 0.12); }

// ---------- robed figure with head-wrap (feet at 0,0, facing right). o.walk, o.point, o.cup, o.flask (raised flask colour), o.crown, o.rim
function robed(x, y, s, t, o = {}) {
  const ph = o.walk ?? 0, col = o.col || KC.ink;
  withT(x, y, s, o.lean || 0, () => { ctx.scale(o.f || 1, 1);
    const bob = Math.abs(Math.sin(ph)) * 6; ctx.translate(0, -bob);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22;
    [[ph, -10], [ph + Math.PI, 12]].forEach(([p, ox]) => { const sw = Math.sin(p) * 26 * (o.walk != null ? 1 : 0); ctx.beginPath(); ctx.moveTo(ox, -150); ctx.lineTo(ox + sw, bob); ctx.stroke(); });
    ctx.restore();
    const hem = Math.sin(ph * 2) * 6;
    const robe = new Path2D(); robe.moveTo(-52, -400); robe.bezierCurveTo(-74, -300, -100, -180, -110 - hem, -60); robe.lineTo(106 + hem, -64); robe.bezierCurveTo(94, -200, 72, -300, 54, -400); robe.quadraticCurveTo(0, -426, -52, -400); robe.closePath();
    P(robe, col, null);
    P(rr(-14, -440, 28, 44, 8), col, null); P(ell(4, -468, 34, 40), col, null);
    if (o.crown) { withT(4, -520, 0.32, 0, () => { glow(0, -40, 160, KC.gold, 0.35); const p = new Path2D(); p.moveTo(-120, 30); p.lineTo(-135, -80); p.lineTo(-70, -20); p.lineTo(0, -110); p.lineTo(70, -20); p.lineTo(135, -80); p.lineTo(120, 30); p.closePath(); P(p, grad(-110, 40, '#FFE39A', '#B67A1E'), '#3A2208', 5); P(rr(-125, 20, 250, 40, 8), '#B67A1E', null); }); }
    else { P(ell(-2, -500, 48, 26, -0.08), col, null); P(ell(6, -514, 30, 18), col, null); }
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(-30, -380); ctx.lineTo(-56, -260); ctx.stroke();
    if (o.flask) { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(96, -470); ctx.stroke(); ctx.restore(); flask(104, -500, 0.8, o.flask, t, o.flaskGlow ?? 0.8); ctx.save(); }
    else if (o.point != null) { const a = o.point; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 150, -380 + Math.sin(a) * 150); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(52, -262); ctx.stroke(); }
    ctx.restore();
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(54, -400); ctx.bezierCurveTo(72, -300, 94, -200, 106 + hem, -64); ctx.stroke(); ctx.beginPath(); ctx.ellipse(4, -468, 34, 40, 0, -1.3, 1.2); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- glass flask with glowing liquid
function flask(x, y, s, col, t, g = 0.8) { withT(x, y, s, Math.sin(t * 2 + x) * 0.05, () => {
  glow(0, 10, 120, col, 0.45 * g);
  const b = new Path2D(); b.moveTo(-14, -70); b.lineTo(-14, -30); b.bezierCurveTo(-56, -20, -60, 50, 0, 56); b.bezierCurveTo(60, 50, 56, -20, 14, -30); b.lineTo(14, -70); b.closePath();
  P(b, 'rgba(200,230,240,0.18)', 'rgba(220,240,255,0.7)', 3);
  ctx.save(); ctx.clip(b); P(rr(-70, 0 + Math.sin(t * 3 + x) * 4, 140, 80, 0), col, null); ctx.restore();
  P(rr(-18, -82, 36, 14, 4), '#6A4A2A', null); alpha(0.5, () => line(-34, -6, -24, 30, '#FFFFFF', 3));
}); }
// ---------- small brass oil lamp with a flame of size k (0..1)
function oilLamp(x, y, s, t, k) { withT(x, y, s, 0, () => {
  glow(0, -50, 320 * k * flick(t), '#FFB45A', 0.55 * k); glow(0, -50, 110 * k, '#FFE2A0', 0.6 * k);
  P(new Path2D('M-70 0 Q-60 30 0 34 Q60 30 80 -6 L120 -24 L84 -16 Q40 -10 -70 0 Z'), grad(-24, 34, '#E2B04A', '#6A4A14'), '#2A1A08', 3);
  P(ell(0, 40, 40, 10), '#3A2A10', null);
  if (k > 0.02) { const h = 70 * k, fl = Math.sin(t * 9) * 3 * k; const f = new Path2D(); f.moveTo(104 + fl, -24 - h); f.bezierCurveTo(118, -24 - h * 0.5, 114, -24, 104, -22); f.bezierCurveTo(94, -24, 90, -24 - h * 0.5, 104 + fl, -24 - h); P(f, '#FFC861', null); P(ell(104, -30 - h * 0.25, 4 * k + 1, 10 * k + 1), '#FFF6D8', null); }
  else alpha(0.6, () => { for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; P(circ(104 + Math.sin(u * 6 + i) * 10, -30 - u * 120, 8 + u * 16), `rgba(180,190,200,${0.3 * (1 - u)})`, null); } });
}); }
// ---------- the sleeping girl on a low divan (head left), origin = bed centre top
function sleeper(x, y, s, t, o = {}) { withT(x, y, s, 0, () => {
  const br = Math.sin(t * 1.4) * 3;
  P(rr(-330, 0, 660, 90, 18), '#1A1420', null); P(rr(-350, 70, 700, 40, 10), '#0A080C', null);
  alpha(0.8, () => line(-330, 2, 330, 2, 'rgba(246,210,122,0.5)', 3));
  P(ell(-250, -14, 90, 36), o.pillow || '#C9B9A0', null);
  const bl = new Path2D(); bl.moveTo(-200, 4); bl.bezierCurveTo(-170, -70 - br, -40, -86 - br, 60, -60); bl.bezierCurveTo(160, -40, 260, -50, 310, -20); bl.lineTo(320, 6); bl.closePath();
  P(bl, o.blanket || '#2A3E5A', null);
  alpha(0.6, () => { ctx.save(); ctx.clip(bl); for (let i = 0; i < 6; i++) line(-180 + i * 90, -90, -150 + i * 90, 10, 'rgba(246,210,122,0.25)', 3); ctx.restore(); });
  P(ell(-238, -52, 38, 40), KC.ink, null); P(ell(-268, -40, 46, 30, 0.3), KC.ink, null); // head + hair
  if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(-238, -52, 38, 40, 0, -2.6, -0.3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-200, 4); ctx.bezierCurveTo(-170, -70 - br, -40, -86 - br, 60, -60); ctx.stroke(); ctx.restore(); }
  o.extra && o.extra();
}); }
// ---------- pointed arch path
function archPath(x, y, w, h) { const p = new Path2D(); p.moveTo(x - w / 2, y + h); p.lineTo(x - w / 2, y + w * 0.55); p.quadraticCurveTo(x - w / 2, y + 30, x, y); p.quadraticCurveTo(x + w / 2, y + 30, x + w / 2, y + w * 0.55); p.lineTo(x + w / 2, y + h); p.closePath(); return p; }
function domes(y, col, sc = 1, seed = 1) { ctx.fillStyle = col; ctx.fillRect(-300, y, W + 600, 600);
  for (let i = 0; i < 16; i++) { const x = -150 + i * 90 + rnd(i + seed) * 40, h = (40 + rnd(i * 3 + seed) * 80) * sc; ctx.fillRect(x, y - h, 80 * sc, h + 2); }
  [[0.12, 1.0], [0.38, 1.35], [0.66, 0.9], [0.88, 1.15]].forEach(([fx, k], i) => { const x = fx * W, w = 150 * sc * k, h = 150 * sc * k;
    ctx.fillRect(x - w * 0.4, y - h, w * 0.8, h + 2);
    const d = new Path2D(); d.moveTo(x - w * 0.42, y - h); d.bezierCurveTo(x - w * 0.62, y - h - w * 0.45, x - w * 0.12, y - h - w * 0.72, x, y - h - w * 0.95); d.bezierCurveTo(x + w * 0.12, y - h - w * 0.72, x + w * 0.62, y - h - w * 0.45, x + w * 0.42, y - h); d.closePath(); ctx.fill(d);
    alpha(0.25, () => { ctx.strokeStyle = '#FFC8A0'; ctx.lineWidth = 2; for (let r = -1; r <= 1; r++) { ctx.beginPath(); ctx.moveTo(x + r * w * 0.22, y - h); ctx.quadraticCurveTo(x + r * w * 0.3, y - h - w * 0.5, x, y - h - w * 0.92); ctx.stroke(); } }); }); }
// ---------- palace sickroom at dawn
function chamber(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.07, 22), dawn = o.dawn ?? 0.7;
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, KC.wall, KC.wall2));
      const win = archPath(540, 250, 440, 860);
      ctx.save(); ctx.clip(win); dawnSky(t, { sx: 600, sy: 1000, k: 0.6 + 0.5 * dawn, sr: 0.7 }); domes(960, lerpC('#120A18', '#3A1E2E', dawn), 0.7, 3); ctx.restore();
      P(win, null, '#1A2A36', 26); line(540, 280, 540, 1110, '#14222E', 10); line(320, 700, 760, 700, '#14222E', 10);
      [[130, 520], [950, 520]].forEach(([ax, ay]) => { const a = archPath(ax, ay, 170, 520); P(a, '#08131C', null); P(a, null, 'rgba(63,167,168,0.25)', 4);
        alpha(0.18, () => { ctx.save(); ctx.clip(a); for (let i = 0; i < 12; i++) for (let j = 0; j < 20; j++) P(rr(ax - 85 + i * 16, ay + j * 28, 12, 22, 3), (i + j) % 2 ? KC.teal : '#0A2230', null); ctx.restore(); }); });
      alpha(0.2, () => { for (let i = 0; i < 30; i++) P(rr(rnd(i) * W, 1100 + rnd(i + 4) * 200, 60 + rnd(i + 2) * 70, 26, 4), null, '#20323E', 2); });
    } },
    { z: 0.18, draw: () => { beam(560, 760, 360, 520, 1560, 900, '255,196,140', 0.12 + 0.08 * dawn); lantern(170, 640, 0.9, t, 640); lantern(910, 600, 0.9, t + 2, 600); } },
    { z: 0.32, draw: () => { // drapes
      [-1, 1].forEach(sd => { const x0 = sd < 0 ? -40 : W + 40; const p = new Path2D(); p.moveTo(x0, 0); p.lineTo(x0 - sd * 230, 0); p.bezierCurveTo(x0 - sd * 180, 500, x0 - sd * 260, 900, x0 - sd * 150, 1450); p.lineTo(x0, 1450); p.closePath();
        P(p, '#3A0E18', null); alpha(0.55, () => { ctx.save(); ctx.clip(p); for (let i = 0; i < 6; i++) line(x0 - sd * (40 + i * 34), 0, x0 - sd * (20 + i * 24 + Math.sin(t * 0.7 + i) * 6), 1450, i % 2 ? 'rgba(0,0,0,0.5)' : 'rgba(246,180,120,0.18)', 10); ctx.restore(); });
        P(rr(sd < 0 ? -40 : W - 200, 780, 240, 22, 10), KC.gold2, null); });
    } },
    { z: 0.5, draw: () => { // floor tiles
      const fy = 1420; P(rr(-400, fy, W + 800, H, 0), '#04090C', null);
      for (let r = 0; r < 9; r++) { const y0 = fy + 520 * Math.pow(r / 9, 1.3), y1 = fy + 520 * Math.pow((r + 1) / 9, 1.3);
        for (let c = -8; c < 9; c++) { const sp0 = lerp(90, 200, r / 9), sp1 = lerp(90, 200, (r + 1) / 9);
          P(poly([540 + c * sp0, y0, 540 + (c + 1) * sp0, y0, 540 + (c + 1) * sp1, y1, 540 + c * sp1, y1]), (r + c) % 2 ? KC.tile1 : KC.tile2, 'rgba(246,210,122,0.12)', 2); } }
      alpha(0.4, () => P(ell(540, fy + 160, 380, 70), 'rgba(255,190,130,0.18)', null));
      o.floor && o.floor();
    } },
    ...(o.mid || []),
    { z: 0.62, draw: () => { o.bed !== false && sleeper(560, 1170, 1.0, t, { rim: o.rimGirl || KC.teal2, rimA: 0.7, extra: o.bedExtra }); o.near && o.near(); } },
    ...(o.extra || []),
    { z: 1.1, blur: 7, draw: () => { // foreground: jar + flasks blurred
      withT(70, 1960, 2.2, 0, () => { P(new Path2D('M-60 0 Q-90 -120 -40 -170 L-30 -210 L30 -210 L40 -170 Q90 -120 60 0 Z'), '#03060A', null); });
      withT(1010, 1980, 2.0, 0, () => { P(ell(0, -60, 60, 70), '#03060A', null); P(rr(-14, -170, 28, 60, 4), '#03060A', null); });
    } },
  ], cam);
  dust(t, 55, [180, 500, 720, 1000], '255,220,180', o.seed || 4);
}
// ---------- forearm + healer's two fingers on the wrist (close-up); origin at wrist
function wristClose(x, y, s, t, k) { withT(x, y, s, -0.12, () => {
  P(rr(-640, -40, 680, 92, 46), '#1C1626', null); alpha(0.6, () => line(-620, -36, 30, -36, 'rgba(127,224,220,0.6)', 4));
  P(ell(70, 6, 86, 52), '#1C1626', null); for (let i = 0; i < 4; i++) P(rr(130, -26 + i * 18, 80 - i * 8, 16, 8), '#1C1626', null);
  P(rr(-1000, -40, 380, 120, 20), '#2A3E5A', null); // sleeve
  withT(-60, -70, 1, 0.3, () => { P(rr(-30, -180, 70, 170, 30), KC.ink, null); P(rr(-6, -40, 140, 40, 20), KC.ink, null); P(rr(-10, -6, 150, 38, 19), KC.ink, null);
    ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = KC.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, -180); ctx.lineTo(-30, -40); ctx.stroke(); ctx.restore(); });
  const p = 0.5 + 0.5 * Math.sin(t * 7); glow(-40, 10, 70 + 30 * p * k, KC.gold, 0.5 * k);
}); }
// ---------- gold pulse thread across the screen; spike 0..1 adds a big jump at centre
function pulseLine(y, t, amp, spike = 0, col = KC.gold, x0 = 60, x1 = 1020) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath();
  for (let x = x0; x <= x1; x += 4) { const u = (x - x0) / 160 - t * 1.6; const ph = ((u % 1) + 1) % 1; let v = 0;
    if (ph > 0.42 && ph < 0.5) v = -Math.sin((ph - 0.42) / 0.08 * Math.PI) * amp; else if (ph > 0.5 && ph < 0.56) v = Math.sin((ph - 0.5) / 0.06 * Math.PI) * amp * 0.5;
    const c = Math.exp(-Math.pow((x - 540) / 70, 2)); const sv = Math.sin((x - 470) / 140 * Math.PI * 2 + 0.3); v -= spike * 300 * c * (sv > 0 ? sv : 0.25 * sv);
    x === x0 ? ctx.moveTo(x, y + v) : ctx.lineTo(x, y + v); }
  ctx.stroke(); ctx.restore(); }
// ---------- parchment route map with town lights; lit = number of towns lit (float), sam = 0..1 SAMARCAND flare
const TOWNS = [[220, 1020], [330, 880], [470, 940], [560, 790], [700, 720], [820, 560]];
function routeMap(cx, cy, t, lit, sam) {
  withT(cx, cy, 1, -0.02, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16; P(rr(-430, -380, 860, 760, 10), grad(-380, 380, '#EEDFBC', '#CDB68A'), null); ctx.restore();
    alpha(0.25, () => { for (let i = 0; i < 7; i++) { ctx.strokeStyle = '#7A5A30'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -420; x <= 420; x += 20) { const yy = -300 + i * 100 + 14 * Math.sin(x * 0.02 + i); x === -420 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } });
    for (let i = 0; i < 5; i++) withT(-330 + i * 160, -250 + (i % 2) * 40, 0.6, 0, () => P(poly([-60, 0, 0, -50, 60, 0]), 'rgba(90,60,30,0.35)', null)); // hills
    const pts = TOWNS.map(([x, y]) => [x - 540, y - 790]);
    ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = '#7A3A1A'; ctx.lineWidth = 5; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
    pts.forEach(([x, y], i) => { const last = i === pts.length - 1; const k = last ? sam : clamp(lit - i);
      withT(x, y, 1, 0, () => { P(rr(-22, -34, 44, 34, 3), 'rgba(60,40,20,0.8)', null); P(new Path2D('M-22 -34 Q0 -70 22 -34 Z'), 'rgba(60,40,20,0.8)', null);
        if (k > 0) { glow(0, -20, last ? 200 : 70, last ? KC.red : KC.gold, (last ? 0.8 : 0.45) * k); alpha(k, () => P(circ(0, -18, last ? 16 : 10), last ? '#FFE0C0' : '#FFF2C0', null)); } });
      if (last) alpha(0.35 + 0.65 * sam, () => txt('SAMARCAND', x - 20, y + 46, 46, sam > 0.5 ? '#8E1B1B' : '#4A3418', 'CrimsonText', 700));
      else if (k > 0.5) alpha(0.7, () => { line(x - 14, y + 26, x + 14, y + 26, '#5A3A1A', 4); }); });
  });
}
// ---------- donkey silhouette facing right, feet at (0,0); kick 0..1 (bucking), o.thorn depth 0..1
function donkey(x, y, s, t, o = {}) {
  const kick = o.kick || 0, col = o.col || KC.ink;
  withT(x, y, s, 0, () => {
    const buck = kick * (0.5 + 0.5 * Math.sin(t * 9)); ctx.translate(120, -40); ctx.rotate(-buck * 0.35); ctx.translate(-120, 40);
    const leg = (hx, a, back) => { ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22; const kx = hx + Math.sin(a) * 40, ky = -110, fx = hx + Math.sin(a) * 70 + (back ? -buck * 120 : 0), fy = back ? -buck * 120 : 0; ctx.beginPath(); ctx.moveTo(hx, -190); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke(); P(ell(fx, fy + 2, 18, 9), col, null); ctx.restore(); };
    leg(-130, 0.3, true); leg(120, -0.2, false);
    const body = new Path2D(); body.ellipse(0, -230, 175, 72, 0, 0, 6.283); P(body, col, null);
    const nk = new Path2D(); nk.moveTo(120, -270); nk.bezierCurveTo(170, -320, 200, -370, 230, -380); nk.lineTo(270, -350); nk.bezierCurveTo(240, -300, 210, -240, 150, -190); nk.closePath(); P(nk, col, null);
    withT(255, -365, 1, 0.5 + Math.sin(t * 2) * 0.05 + buck * 0.3, () => { P(ell(30, 0, 70, 34), col, null); P(ell(86, 8, 30, 26), col, null);
      [-0.5, -0.2].forEach((a, i) => withT(-14 + i * 14, -20, 1, a - buck * 0.4, () => P(ell(0, -52, 14, 52), col, null))); });
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-170, -250); ctx.quadraticCurveTo(-215 - buck * 40, -230 + Math.sin(t * 8) * 20 * kick, -210 - buck * 60, -160 - buck * 60); ctx.stroke(); ctx.restore();
    leg(-100, -0.3, true); leg(150, 0.25, false);
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -230, 175, 72, 0, 3.4, 6.1); ctx.stroke(); if (o.full) { ctx.stroke(nk); ctx.beginPath(); ctx.ellipse(255 + 30, -365, 70, 34, 0.5, 3.3, 6.0); ctx.stroke(); } ctx.restore(); }
    if (o.thorn != null) { const dpt = o.thorn; withT(-150, -265, 1.6, -0.6, () => { glow(0, 0, 60 + 120 * dpt, KC.red, 0.5 + 0.4 * dpt); const L = lerp(70, 22, dpt); P(poly([0, -9, L, 0, 0, 9]), '#FF5A4A', '#300', 2); }); }
  });
}
function puff(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; alpha(0.45 * (1 - k), () => P(circ(x + Math.cos(a) * 80 * k * s, y - Math.abs(Math.sin(a)) * 50 * k * s, (18 + 30 * k) * s), 'rgba(200,190,170,0.6)', null)); } }
// ---------- modern room at dawn: window with city, desk, seated person (back three-quarter)
function deskRoom(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.06, 22);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#141020', '#06050A'));
      const wx = 160, wy = 230, ww = 760, wh = 820; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); dawnSky(t, { sx: 640, sy: 1000, k: 0.8, sr: 0.7 });
      ctx.fillStyle = '#20142A'; for (let i = 0; i < 12; i++) { const x = wx - 40 + i * 72, h = 120 + rnd(i + 21) * 300; ctx.fillRect(x, wy + wh - h, 62, h); for (let w = 0; w < 5; w++) if (rnd(i * 7 + w) > 0.55) { ctx.fillStyle = 'rgba(255,200,130,0.55)'; ctx.fillRect(x + 10 + (w % 2) * 26, wy + wh - h + 24 + Math.floor(w / 2) * 44, 12, 18); ctx.fillStyle = '#20142A'; } } ctx.restore();
      P(rr(wx - 20, wy - 20, ww + 40, wh + 40, 6), null, '#0A0810', 26); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#0A0810', 14); } },
    { z: 0.2, draw: () => { beam(560, 900, 600, 540, 1500, 1100, '255,190,140', 0.1); o.wall && o.wall(); } },
    { z: 0.55, draw: () => { // desk
      P(poly([-200, 1240, W + 200, 1240, W + 400, H + 100, -400, H + 100]), grad(1240, H, '#2A1C16', '#0A0606'), null); line(-200, 1242, W + 200, 1242, 'rgba(255,190,140,0.4)', 3);
      if (o.person !== false) { withT(o.px ?? 300, 1250 + (o.jit ? Math.sin(t * 22) * 6 * o.jit : 0), 1.3, 0, () => { P(ell(0, -260, 62, 72), KC.ink, null); P(new Path2D('M-130 0 Q-130 -150 -50 -190 L50 -190 Q130 -150 130 0 Z'), KC.ink, null); P(rr(-24, -200, 48, 40, 8), KC.ink, null);
        ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = o.rim || KC.rose; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -260, 62, 72, 0, -1.3, 0.6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(50, -190); ctx.quadraticCurveTo(130, -150, 130, 0); ctx.stroke(); ctx.restore(); }); }
      o.desk && o.desk(); } },
    ...(o.extra || []),
    { z: 1.1, blur: 8, draw: () => { P(ell(40, H + 40, 240, 200), '#040306', null); P(ell(W - 20, H + 60, 260, 210), '#040306', null); } },
  ], cam);
  dust(t, 40, [200, 400, 700, 900], '255,220,190', 6);
}
function mug(x, y, s, t, steam = 1) { withT(x, y, s, 0, () => { P(rr(-40, -86, 80, 90, 12), '#E8E2D6', null); P(new Path2D('M40 -70 Q76 -64 72 -38 Q70 -18 40 -22'), null, '#E8E2D6', 10); P(ell(0, -86, 40, 9), '#3A2414', null);
  for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; alpha(0.35 * (1 - u) * steam, () => P(circ(-10 + Math.sin(u * 6 + i) * 14, -100 - u * 110, 10 + u * 14), '#FFFFFF', null)); } }); }
function appPhone(x, y, s, t, n = 9) { withT(x, y, s, 0, () => { glow(0, 0, 220, '#7FB4FF', 0.3); P(rr(-110, -200, 220, 400, 30), '#10141C', '#3A4250', 5); P(rr(-96, -180, 192, 360, 20), '#1A2A4A', null);
  const cols = ['#E2503A', '#3FA7A8', '#F6D27A', '#7A6AE0', '#5AC86A', '#E58A6E']; for (let i = 0; i < n; i++) { const c = i % 3, r = Math.floor(i / 3); const k = clamp((t * 3 - i * 0.15)); withT(-56 + c * 56, -120 + r * 70, k, 0, () => P(rr(-22, -22, 44, 44, 12), cols[i % 6], null)); } }); }
function planner(x, y, s, r = 0) { withT(x, y, s, r, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 20; P(rr(-130, -170, 260, 340, 10), '#3A5A7A', null); ctx.restore(); P(rr(-110, -150, 220, 300, 6), '#F2EADA', null);
  txt('PLANNER', 0, -118, 30, '#24170C', 'Oswald', 700); for (let i = 0; i < 7; i++) { P(rr(-90, -80 + i * 34, 22, 22, 3), null, '#5A4A3A', 2); P(rr(-56, -74 + i * 34, 130 - (i % 3) * 30, 10, 5), 'rgba(40,30,20,0.35)', null); }
  for (let i = 0; i < 6; i++) P(circ(-130, -140 + i * 56, 8), '#8A8A8A', null); }); }
function thornIcon(x, y, s, t, g = 1) { withT(x, y, s, 0, () => { glow(0, 0, 160, KC.red, 0.55 * g); P(poly([-70, 18, 70, 0, -70, -18]), KC.blood, '#300', 3); alpha(0.5, () => line(-60, -8, 50, -2, '#FF9A8A', 3)); }); }

// ================= SCENES =================
const FL = ['#5AC86A', '#E2B04A', '#C0392B'];
DRAW.sc1 = (t, d) => { // HOOK — the sickroom: flasks pile up, the lamp flame shrinks; "EVERY CURE MADE HER SICKER"
  const u = lt('h1'); const ke = kw('h1', 'every', 0.1, 0.4); const kw2 = kw('h1', 'why', 0.1, 0.4);
  const lamp = lerp(1, 0.25, ease(seg(u, 0.4, wts('h1', 'why'))));
  chamber(t, d, { cam: { zoom: lerp(1.1, 1.0, ease(t / d)), px: 0, py: 0, cy: 1200 }, dawn: 0.35,
    near: () => { [[170, 0], [880, 1], [760, 2]].forEach(([x, i]) => robed(x, 1520 + (i === 2 ? 40 : 0), 0.8, t, { f: x > 540 ? -1 : 1, flask: FL[i], rim: KC.teal2, rimA: 0.55 })); oilLamp(420, 1480, 1.1, t, lamp);
      for (let i = 0; i < 5; i++) { const k = clamp(ke * 5 - i); if (k > 0) alpha(k, () => flask(560 + i * 50 - 100, 1500 - (i % 2) * 20, 0.55, FL[i % 3], t, 0.5)); } } });
  bigText("THE KING'S DOCTORS", W / 2, 300, 84, '#FFFFFF', seg(u, 0.0, 0.25) * (1 - ke));
  bigText('EVERY CURE...', W / 2, 300, 104, '#FFFFFF', ke * (1 - seg(u, wts('h1', 'sicker') - 0.3, wts('h1', 'sicker') - 0.1)));
  bigText('MADE HER SICKER', W / 2, 300, 100, KC.red, kw('h1', 'sicker', 0.1, 0.3));
  bigText('WHY?', W / 2, 450, 120, KC.gold, kw2);
  flash(t, '255,230,200', 0.2, 0.3);
};
DRAW.sc2 = (t, d) => { // the first story: the king at the bedside; doctors raise flasks: "A CURE FOR EVERY PAIN!"
  const u = lt('n2'); const kd = kw('n2', 'doctors', 0.15, 0.4); const kf = kw('n2', 'falls', 0.1, 0.4);
  chamber(t, d, { cam: camAt(t, d, 1.0, 1.08, 20), dawn: 0.45,
    near: () => { robed(130, 1560, 0.95, t, { crown: 1, rim: KC.gold, rimA: 0.85 }); [[700, 0], [820, 1], [940, 2]].forEach(([x, i]) => robed(x, 1560 - i * 10, 0.85, t, { f: -1, flask: kd > 0 ? FL[i] : null, flaskGlow: kd, point: kd > 0 ? null : 1.2, rim: KC.teal2, rimA: 0.55 })); oilLamp(420, 1480, 1.1, t, 0.8 - 0.2 * kf); } });
  chipAt('Rumi · Masnavi, Book I', 300, seg(u, 0.05, 0.35) * (1 - seg(u, wts('n2', 'a') - 0.3, wts('n2', 'a') - 0.05)), KC.teal);
  bigText('THE FIRST STORY', W / 2, 420, 74, '#FFFFFF', seg(u, 0.1, 0.4) * (1 - seg(u, wts('n2', 'a') - 0.3, wts('n2', 'a') - 0.05)));
  bigText('SHE FALLS ILL', W / 2, 330, 96, '#CFE2FF', kf * (1 - kd));
  sayBubble(540, 600, kd, 'A CURE FOR EVERY PAIN!', KC.gold, 50);
};
DRAW.sc3 = (t, d) => { // QUOTE CARD 1 — flasks keep coming, the lamp gutters
  const u = lt('q1');
  chamber(t, d, { cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 10, py: 0, cy: 1300 }, dawn: 0.3, rimGirl: '#6A8AA8',
    near: () => { oilLamp(420, 1480, 1.1, t, lerp(0.6, 0.1, ease(seg(u, 0, LINES.q1.dur)))); for (let i = 0; i < 8; i++) { const k = clamp(u * 2.2 - i * 0.5); if (k > 0) alpha(k, () => flask(300 + (i % 4) * 140, 1560 + Math.floor(i / 4) * 70 - (1 - easeOut(k)) * 80, 0.6, FL[i % 3], t, 0.4)); } } });
  quoteCard2('q1', 0, 'The more cures and remedies they applied, the more did the illness increase.', ['— Masnavi, Book I', '(tr. Nicholson)'], ['more', 'cures', 'increase.'], { size: 68, cy: 640, in: -0.3 });
};
DRAW.sc4 = (t, d) => { // a stranger in the sunrise doorway walks in; he examines her
  const u = lt('n3'); const kin_ = ease(seg(u, 0.1, wts('n3', 'he') + 0.2)); const ke = kw('n3', 'examines', 0.1, 0.5);
  chamber(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1250 }, dawn: lerp(0.5, 1.0, kin_),
    mid: [{ z: 0.45, draw: () => { const x = lerp(540, 820, kin_), y = lerp(1120, 1560, kin_), s = lerp(0.45, 0.95, kin_); glow(x, y - 250 * s, 300 * s, '#FFD08A', 0.35 * (1 - kin_ * 0.5)); robed(x, y, s, t, { walk: t * 4 * (1 - ke), f: -1, point: ke > 0 ? 2.2 : null, rim: KC.gold, rimA: 0.95 }); } }],
    near: () => { oilLamp(420, 1480, 1.1, t, 0.25 + 0.3 * ke); } });
  bigText('A STRANGER', W / 2, 300, 104, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n3', 'a'));
  bigText('A HEALER', W / 2, 300, 110, KC.gold, kw('n3', 'healer', 0.1, 0.3) * kout('n3', 'he'));
  bigText('HE SEES WHAT THEY MISSED', W / 2, 300, 64, KC.gold, kw('n3', 'sees', 0.1, 0.3));
};
DRAW.sc5 = (t, d) => { // QUOTE CARD 2 — her outline cool teal, the heart glowing inside
  const u = lt('q2'); const kh = ease(seg(u, wts('q2', 'stricken') - 0.3, wts('q2', 'stricken') + 0.4));
  fullFill(grad(0, H, '#04101A', '#020508')); starsT(t, 90, 1900, 8);
  withT(520, 1300, 1.12, 0, () => { // body outline lying, close
    ctx.save(); ctx.strokeStyle = 'rgba(127,224,220,0.75)'; ctx.lineWidth = 5; ctx.shadowColor = KC.teal2; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.ellipse(-370, -40, 70, 76, 0, 0, 6.283); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-300, 0); ctx.bezierCurveTo(-200, -120, 100, -130, 300, -80); ctx.bezierCurveTo(420, -50, 470, 0, 480, 40); ctx.lineTo(-300, 40); ctx.closePath(); ctx.stroke(); ctx.restore();
    alpha(0.2, () => { for (let i = 0; i < 10; i++) line(-300 + i * 76, 40, -280 + i * 76, -60, KC.teal2, 2); });
    const beat = 1 + 0.12 * Math.max(0, Math.sin(t * 7)) * (0.3 + kh);
    withT(-120, -40, 0.7 * beat, 0, () => heart(0, 0, 1, lerpC('#5A2A3A', '#E0405A', 0.3 + 0.7 * kh), 0.3 + 0.5 * kh));
  });
  pulseLine(1560, t, 26 + 30 * kh, 0, lerpC('#3FA7A8', '#F6D27A', kh)); alpha(0.5, () => { lantern(150, 380, 0.8, t, 380); lantern(940, 300, 0.7, t + 1, 300); });
  quoteCard2('q2', 0, 'well in body, but stricken in heart.', ['— Masnavi, Book I', '(tr. Nicholson)'], ['body,', 'heart.'], { size: 80, cy: 640, in: -0.35 });
};
DRAW.sc6 = (t, d) => { // close-up: the healer's fingers on her wrist; the room empties; "BUT FOR WHOM?"
  const u = lt('n4'); const ke = kw('n4', 'sends', 0.1, 0.6); const kp = kw('n4', 'takes', 0.1, 0.5); const kh = kw('n4', 'asks', 0.1, 0.4);
  if (kp <= 0.02) {
    chamber(t, d, { cam: camAt(t, d, 1.0, 1.05, 16), dawn: 0.8,
      near: () => { [[180, 0], [930, 1]].forEach(([x, i]) => alpha(1 - ke, () => robed(x - (1 - ke) * 0 + (i ? ke * 200 : -ke * 200), 1560, 0.85, t, { walk: t * 4 * ke, f: i ? 1 : -1, rim: KC.teal2, rimA: 0.5 }))); robed(780, 1560, 0.95, t, { f: -1, rim: KC.gold, rimA: 0.95 }); oilLamp(420, 1480, 1.1, t, 0.6); } });
    bigText('BUT FOR WHOM?', W / 2, 320, 104, KC.gold, seg(u, 0.05, 0.3));
    bigText('EVERYONE OUT', W / 2, 460, 72, '#FFFFFF', ke);
  } else {
    chamber(t, d, { cam: { zoom: lerp(1.35, 1.6, ease(kp)), px: 0, py: 0, cy: 1150, fx: 0 }, dawn: 0.9, rimGirl: KC.gold,
      bedExtra: () => { P(rr(-200, -40, 150, 26, 13), '#1C1626', null); const p = 0.5 + 0.5 * Math.sin(t * 7); glow(-60, -28, 50 + 40 * p, KC.gold, 0.7 * kp); P(circ(-60, -28, 8 + 4 * p), '#FFE7B0', null); },
      near: () => { robed(420, 1300, 0.62, t, { point: 0.9, rim: KC.gold, rimA: 0.95, f: 1 }); } });
    pulseLine(600, t, 30, 0, KC.gold);
    bigText('HER PULSE', W / 2, 320, 104, '#FFFFFF', kp * (1 - kh));
    bigText('...AND HOME?', W / 2, 320, 100, KC.gold, kh);
  }
};
DRAW.sc7 = (t, d) => { // the route map: town lights stay flat, SAMARCAND flares; the pulse jumps
  const u = lt('n5'); const ts = wts('n5', 'town'), tn = wts('n5', 'nothing'); const lit = 5 * seg(u, ts - 0.1, tn + 0.3);
  const ks = kw('n5', 'samarcand', 0.15, 0.4); const kj = kw('n5', 'jumps', 0.2, 0.25);
  fullFill(grad(0, H, '#0A1220', '#04060A')); starsT(t, 60, 500, 11);
  withT(0, 0, lerp(1, 1.05, ease(t / d)), 0, () => routeMap(540, 760, t, lit, ks));
  const spike = kj * (1 - seg(u, wts('n5', 'jumps') + 0.9, wts('n5', 'jumps') + 1.6) * 0.6);
  pulseLine(1190, t, 18, spike, kj > 0 ? lerpC('#F6D27A', '#FF6A5A', kj) : KC.gold);
  flash(u - wts('n5', 'jumps'), '255,120,100', 0.3, 0.35);
  bigText('TOWN AFTER TOWN...', W / 2, 250, 82, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n5', 'then'));
  bigText('NOTHING', W / 2, 250, 96, '#9FB4CC', kw('n5', 'nothing', 0.1, 0.3) * kout('n5', 'then'));
  bigText('HER PULSE JUMPS', W / 2, 250, 92, KC.red, kj);
};
DRAW.sc8 = (t, d) => { // dawn Samarcand: domes and a bridge; a gold thread from her window to a figure on the bridge
  const u = lt('n6'); const kp = kw('n6', 'parted', 0.1, 0.6); const kg = kw('n6', 'goldsmith', 0.1, 0.6);
  layers([
    { z: 0.03, draw: () => dawnSky(t, { sx: 720, sy: 980, k: 1.0, sr: 0.8 }) },
    { z: 0.2, haze: 0.05, draw: () => domes(1000, '#2A1630', 1.1, 5) },
    { z: 0.4, draw: () => { P(rr(-200, 1180, W + 400, 300, 0), grad(1180, 1480, '#C07A5A', '#2A1830'), null); for (let i = 0; i < 6; i++) alpha(0.4, () => line(100 + i * 160 + Math.sin(t + i) * 20, 1230 + i * 30, 220 + i * 160, 1230 + i * 30, '#FFD8B0', 3));
      const b = new Path2D(); b.moveTo(-100, 1180); b.lineTo(1180, 1180); b.lineTo(1180, 1210); for (let i = 4; i >= 0; i--) { const cx = -40 + i * 260; b.lineTo(cx + 110, 1210); b.quadraticCurveTo(cx, 1060, cx - 110, 1210); } b.lineTo(-100, 1210); b.closePath(); P(b, '#1A0E18', null); P(rr(-100, 1150, 1300, 34, 0), '#1A0E18', null);
      robed(700, 1150, 0.45, t, { rim: KC.gold, rimA: 0.4 + 0.6 * kg }); if (kg > 0) glow(700, 1040, 160, KC.gold, 0.4 * kg); } },
    { z: 0.7, draw: () => { P(rr(-200, 1480, W + 400, 600, 0), '#0C0610', null); const a = archPath(170, 1250, 300, 900); P(a, null, '#0C0610', 60);
      sleeper(190, 1640, 0.42, t, { rim: KC.teal2, rimA: 0.8, pillow: '#8A7A6A' }); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0, cy: 1200 });
  if (kp > 0) { ctx.save(); ctx.strokeStyle = KC.gold; ctx.lineWidth = 5; ctx.shadowColor = KC.gold; ctx.shadowBlur = 20; ctx.setLineDash([2, 0]); ctx.beginPath(); const n = 40 * kp; for (let i = 0; i <= n; i++) { const v = i / 40; const x = lerp(120, 700, v), y = lerp(1600, 1060, v) - Math.sin(v * Math.PI) * 220 + Math.sin(v * 20 + t * 3) * 6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
  dust(t, 40, [0, 500, W, 900], '255,214,170', 12);
  bigText('NOT HER BODY', W / 2, 300, 104, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n6', 'parted'));
  bigText('PARTED FROM A GOLDSMITH', W / 2, 300, 66, KC.gold, kp * kout('n6', 'samarcand'));
  bigText('SAMARCAND', W / 2, 300, 110, KC.gold, kw('n6', 'samarcand', 0.1, 0.3));
};
DRAW.sc9 = (t, d) => { // Rumi's picture: a moonlit donkey with a thorn bucks; the thorn goes deeper
  const u = lt('n7'); const kd = kw('n7', 'donkey', 0.15, 0.4); const kj = kw('n7', 'jumps', 0.1, 0.3); const kdp = ease(seg(u, wts('n7', 'thorn') + 0.5, wts('n7', 'deeper') + 0.3));
  desert(t, d, { mx: 640, my: 760, mr: 150, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1350 },
    near: () => { glow(520, 1350, 520, '#9FC4F0', 0.25); donkey(440, 1640, 1.35 * (0.9 + 0.1 * kd), t, { kick: kj, thorn: kdp, rim: '#DCEBFF', rimA: 0.95, full: 1 }); const ph = (t * 1.5) % 1; if (kj > 0) { puff(300, 1630, ph, 1.2); puff(720, 1630, (ph + 0.5) % 1, 1); } } });
  bigText('RUMI ADDS A PICTURE', W / 2, 300, 78, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n7', 'a'));
  bigText('A THORN', W / 2, 300, 110, KC.red, kw('n7', 'thorn', 0.1, 0.3) * kout('n7', 'jumps'));
  bigText('HE JUMPS...', W / 2, 300, 104, '#FFFFFF', kj * kout('n7', 'goes'));
  bigText('IT GOES DEEPER', W / 2, 300, 100, KC.red, kw('n7', 'goes', 0.1, 0.3));
};
DRAW.sc10 = (t, d) => { // us: the desk at dawn fills with fixes, everything bounces
  const u = lt('n8'); const ka = kw('n8', 'app', 0.15, 0.4), kp = kw('n8', 'planner', 0.15, 0.4), kc = kw('n8', 'coffee', 0.15, 0.4), kj = kw('n8', 'jumping', 0.1, 0.4);
  const bb = (i) => kj * Math.abs(Math.sin(t * 9 + i)) * 40;
  deskRoom(t, d, { jit: kj, cam: camAt(t, d, 1.0, 1.06, 18),
    desk: () => { if (ka > 0) withT(760, 1100 - bb(0), back(ka), 0.1, () => appPhone(0, 0, 0.9, u - wts('n8', 'app'))); if (kp > 0) planner(560, 1480 - bb(1), back(kp) * 0.9, -0.15);
      for (let i = 0; i < 3; i++) { const k = clamp(kc * 3 - i); if (k > 0) mug(780 + i * 90 - 40, 1520 - bb(i + 2) - i * 30, back(k) * 1.0, t); } } });
  bigText('WORK. HABITS.', W / 2, 300, 96, '#FFFFFF', seg(u, 0.05, 0.3) * (1 - ka));
  bigText('NEW APP', W / 2, 300, 104, '#FFFFFF', ka * (1 - kp));
  bigText('NEW PLANNER', W / 2, 300, 104, '#FFFFFF', kp * (1 - kc));
  bigText('MORE COFFEE', W / 2, 300, 104, '#FFFFFF', kc * (1 - kj));
  bigText('MORE JUMPING', W / 2, 300, 104, KC.red, kj);
};
DRAW.sc11 = (t, d) => { // stop stacking: the fixes slide away, a magnifier finds the thorn under them
  const u = lt('n9'); const ks = kw('n9', 'stop', 0.1, 0.8); const kl = kw('n9', 'look', 0.1, 0.6); const kt = kw('n9', 'thorn', 0.1, 0.4);
  deskRoom(t, d, { cam: { zoom: lerp(1.0, 1.1, ease(kl)), px: 0, py: 0, cy: 1450 },
    desk: () => { alpha(1 - ks, () => { withT(760 + ks * 500, 1100, 1, 0.1, () => appPhone(0, 0, 0.9, 5)); planner(560 - ks * 700, 1480, 0.9, -0.15); for (let i = 0; i < 3; i++) mug(740 + i * 90 + ks * 600, 1520 - i * 30, 1, t); });
      if (kl > 0) { thornIcon(620, 1500, 0.9, t, kl); magnifier(lerp(900, 620, ease(kl)), lerp(1250, 1500, ease(kl)), 1, 120); } } });
  bigText('EVERY FIX FAILS?', W / 2, 300, 96, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n9', 'stop'));
  bigText('STOP STACKING', W / 2, 300, 104, KC.gold, ks * kout('n9', 'look'));
  bigText('LOOK FOR THE THORN', W / 2, 300, 74, KC.red, kl);
};
DRAW.sc12 = (t, d) => { // ACTION — notebook at dawn: one problem, one question, written by hand
  const u = lt('n10'); const kq = seg(u, wts('n10', 'ask') - 0.1, wts('n10', 'started') + 0.4);
  fullFill(grad(0, H, '#2A1C16', '#0A0606')); beam(980, 0, 400, 560, 1500, 1200, '255,200,150', 0.16); glow(800, 300, 600, '#FFB46A', 0.2);
  withT(540, 860, lerp(1.0, 1.05, ease(t / d)), -0.04, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18; P(rr(-420, -520, 840, 1040, 14), '#F4ECDA', null); ctx.restore();
    for (let i = 0; i < 16; i++) line(-380, -400 + i * 58, 380, -400 + i * 58, 'rgba(90,120,170,0.3)', 2); line(-320, -520, -320, 520, 'rgba(200,80,80,0.4)', 3);
    const k1 = kw('n10', 'pick', 0.1, 0.9); if (k1 > 0) handwrite('1 problem I keep patching:', 0, -360, 52, seg(u, wts('n10', 'pick') - 0.1, wts('n10', 'patching') + 0.2), '#24170C', 1, 'Kalam');
    if (kq > 0) { handwrite('What changed...', 0, -170, 72, kq * 2, '#8E1B1B', 1, 'Kalam'); handwrite('right before it started?', 0, -70, 66, kq * 2 - 1, '#8E1B1B', 1, 'Kalam'); }
    const kc = seg(u, wts('n10', 'started') + 0.1, wts('n10', 'started') + 0.6); if (kc > 0) { ctx.save(); ctx.strokeStyle = 'rgba(200,60,40,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(40, -120, 400, 130, -0.03, -1.5, -1.5 + 6.283 * kc); ctx.stroke(); ctx.restore(); }
    withT(260, 240, 1, -0.6, () => { P(rr(-12, -200, 24, 220, 6), '#1A2A4A', null); P(poly([-12, 20, 12, 20, 0, 52]), '#E2B04A', null); });
  });
  bigText('PICK ONE PROBLEM', W / 2, 220, 84, '#FFFFFF', seg(u, 0.05, 0.3) * (1 - seg(u, wts('n10', 'ask') - 0.3, wts('n10', 'ask') - 0.1)));
  bigText('ASK ONE QUESTION', W / 2, 220, 84, KC.gold, kw('n10', 'ask', 0.1, 0.3));
};
DRAW.sc13 = (t, d) => { // QUESTION — back in the sickroom at full sunrise; the thorn turns into "?"; comment bubble
  const u = lt('n11'); const km = ease(seg(u, wts('n11', 'hiding') - 0.1, wts('n11', 'hiding') + 0.6)); const kc = kw('n11', 'drop', 0.1, 0.35);
  chamber(t, d, { cam: { zoom: lerp(1.04, 1.0, ease(t / d)), px: 0, py: 0, cy: 1250 }, dawn: 1.0, bed: true, near: () => oilLamp(420, 1480, 1.1, t, 0.9) });
  withT(540, 760, 1, 0, () => { glow(0, 0, 260, KC.red, 0.35 * (1 - km)); alpha(1 - km, () => thornIcon(0, 0, 1.6, t, 1)); if (km > 0) bigText('?', 0, 0, 260, KC.gold, km); });
  bigText('YOUR THORN?', W / 2, 300, 110, '#FFFFFF', seg(u, 0.1, 0.35));
  if (kc > 0) withT(800, 520, back(kc), 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 104); b.lineTo(12, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -6, 13), '#222', null); });
};
DRAW.sc14 = (t, d) => { // end card: the arched window at sunrise, lanterns
  chamber(t, d, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1100 }, dawn: 1.0, bed: false });
  ctx.fillStyle = 'rgba(2,4,10,0.5)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('and find the thorn', W / 2, 1080, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1200, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc14') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  chamber(t, 10, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1200 }, dawn: 0.6,
    near: () => { robed(860, 1600, 1.0, t, { f: -1, flask: FL[2], rim: KC.gold, rimA: 0.95 }); robed(180, 1600, 0.95, t, { flask: FL[0], rim: KC.teal2, rimA: 0.7 }); oilLamp(420, 1480, 1.2, t, 0.3); for (let i = 0; i < 4; i++) flask(500 + i * 60, 1520, 0.55, FL[i % 3], t, 0.5); } });
  glow(W / 2, 480, 720, '#000', 0.6);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('EVERY CURE', W / 2, 420, 132, '#FFFFFF', 1);
  bigText('FAILED', W / 2, 600, 170, KC.red, 1);
  bigText('Rumi · Masnavi, Book I', W / 2, 820, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
