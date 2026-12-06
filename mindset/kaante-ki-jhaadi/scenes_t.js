// ===== "Every 'Tomorrow' Waters the Thornbush" — Rumi's Voice (Masnavi Book II, the man who let his thornbush grow, tr. Nicholson 1926)
// Morning Short, Dec 7 2026. New for this episode: a dawn caravan road in perspective (layered hills, mud-brick village,
// palms, road dust), a procedural THORNBUSH that grows branch by branch (thorns, leaves, gold rim light), the smooth-talking
// planter with a spade, travellers with snagged cloaks, the Governor pointing, a time-lapse of tomorrows (sun arcs, falling
// calendar leaves), a split race (bush greener, digger bending), a phone whose email draft swells into an apology wrapped in
// thorn vines, habit tags on thorns, a watering can marked TOMORROW, a hand pulling up a seedling at sunrise with a ticking
// checklist, an unrolling "some day" scroll, and an end card on the cleared road.
const TC = { ink: '#05070C', teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', red: '#E2503A', blood: '#B3232E',
  leaf: '#123A2A', leaf2: '#2F8F5A', fresh: '#6FD08A', stem: '#2A1E14', stem2: '#4A3220', parch: '#EADBB8', soil: '#2A1A12' };
function wk(id, s) { const ws = LINES[id].words; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) return k; return 0; }
function wkn(id, s, n) { const ws = LINES[id].words; let c = 0; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) { if (c === n) return k; c++; } return wk(id, s); }
function kw(id, s, pre = 0.1, d = 0.35) { return kin(id, wk(id, s), pre, d); }
function wts(id, s) { return wt(id, wk(id, s)); }
function kout(id, s) { return 1 - seg(lt(id), wts(id, s) - 0.32, wts(id, s) - 0.12); }

// ---------- THORNBUSH: deterministic branching, revealed by growth g (0..1), scale s, freshness fr (0 dull .. 1 young/green)
function thornBush(x, y, s, t, g = 1, o = {}) {
  const fr = o.fr ?? 0.5, rim = o.rim ?? TC.gold, rimA = o.rimA ?? 0.8, sway = o.sway ?? 1;
  withT(x, y, s, 0, () => {
    glow(0, -260, 420, fr > 0.6 ? '#2FB35E' : '#C96A3A', 0.12 + 0.12 * fr);
    P(ell(0, 6, 260 * clamp(g * 1.5), 34 * clamp(g * 1.5)), 'rgba(0,0,0,0.55)', null);
    const leaves = [], thorns = [];
    function br(bx, by, ang, len, d, seed) {
      const reveal = clamp(g * 4.2 - d * 0.9); if (reveal <= 0) return;
      const L_ = len * reveal; const sw = Math.sin(t * 1.3 + seed) * 0.03 * sway * (d + 1);
      const a = ang + sw; const ex = bx + Math.cos(a) * L_, ey = by + Math.sin(a) * L_;
      const mx = (bx + ex) / 2 + Math.cos(a + 1.57) * L_ * 0.12 * (rnd(seed) - 0.5) * 2, my = (by + ey) / 2 + Math.sin(a + 1.57) * L_ * 0.12 * (rnd(seed + 1) - 0.5) * 2;
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = lerpC('#2A160E', '#3A3A1A', fr * 0.4); ctx.lineWidth = Math.max(3, 30 - d * 6.5);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      if (rimA > 0) { ctx.globalAlpha = rimA * 0.55; ctx.strokeStyle = rim; ctx.lineWidth = Math.max(1.5, 5 - d); ctx.beginPath(); ctx.moveTo(bx + 3, by - 2); ctx.quadraticCurveTo(mx + 3, my - 2, ex + 3, ey - 2); ctx.stroke(); }
      ctx.restore();
      const nT = Math.floor(L_ / 22);
      for (let i = 1; i <= nT; i++) { const u = i / (nT + 1); const px = lerp(lerp(bx, mx, u), lerp(mx, ex, u), u), py = lerp(lerp(by, my, u), lerp(my, ey, u), u); thorns.push([px, py, a + (i % 2 ? 0.95 : -0.95), Math.max(16, 36 - d * 5)]); }
      if (d >= 3 && rnd(seed + 5) < 0.35 + 0.5 * fr) leaves.push([lerp(bx, ex, 0.7), lerp(by, ey, 0.7), a + (seed % 2 ? 0.9 : -0.9), seed, reveal]);
      if (d < 4) { const n = d === 0 ? 3 : 2;
        for (let j = 0; j < n; j++) { const da = (j - (n - 1) / 2) * (0.62 + rnd(seed + j * 3) * 0.3) + (rnd(seed + j * 7) - 0.5) * 0.3;
          br(ex, ey, a + da, len * (0.64 + rnd(seed + j) * 0.2), d + 1, seed * 3 + j * 17 + 1); } }
    }
    for (let k = 0; k < 5; k++) br((k - 2) * 26, 0, -Math.PI / 2 + (k - 2) * 0.36, 230 + rnd(k + 40) * 70, 0, 11 + k * 13);
    thorns.forEach(([px, py, a, l]) => { const p = new Path2D(); p.moveTo(px + Math.cos(a + 1.57) * 5, py + Math.sin(a + 1.57) * 5); p.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); p.lineTo(px - Math.cos(a + 1.57) * 5, py - Math.sin(a + 1.57) * 5); P(p, o.thornCol || '#D8BE8A', '#1A0E06', 1.5);
      if (o.hot) alpha(o.hot, () => P(circ(px + Math.cos(a) * l, py + Math.sin(a) * l, 3), TC.red, null)); });
    leaves.forEach(([lx, ly, a, sd, rv]) => withT(lx, ly, clamp(rv * 1.3), a + Math.sin(t * 2 + sd) * 0.12, () => {
      P(ell(14, 0, 16, 7), lerpC(TC.leaf, TC.leaf2, fr), null); alpha(0.35 + 0.5 * fr, () => P(ell(16, -2, 10, 3), lerpC('#2A5A3A', TC.fresh, fr), null)); }));
    if (o.buds) for (let i = 0; i < 14; i++) { const bx = (rnd(i + 70) - 0.5) * 520 * g, by = -120 - rnd(i + 90) * 560 * g; alpha(o.buds * (0.5 + 0.5 * Math.sin(t * 3 + i)), () => { glow(bx, by, 26, '#B8E05A', 0.4); P(circ(bx, by, 6), '#C8F07A', null); }); }
  });
}
// ---------- robed figure (from the handmaiden episode, + spade, staff, sash, age)
function robed(x, y, s, t, o = {}) {
  const ph = o.walk ?? 0, col = o.col || TC.ink, age = o.age || 0;
  withT(x, y, s, (o.lean || 0) + age * 0.22 * (o.f || 1), () => { ctx.scale(o.f || 1, 1 - age * 0.08);
    const bob = Math.abs(Math.sin(ph)) * 6 * (o.walk != null ? 1 : 0); ctx.translate(0, -bob);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22;
    [[ph, -10], [ph + Math.PI, 12]].forEach(([p, ox]) => { const sw = Math.sin(p) * 26 * (o.walk != null ? 1 : 0); ctx.beginPath(); ctx.moveTo(ox, -150); ctx.lineTo(ox + sw, bob); ctx.stroke(); });
    ctx.restore();
    const hem = Math.sin(ph * 2) * 6;
    const robe = new Path2D(); robe.moveTo(-52, -400); robe.bezierCurveTo(-74, -300, -100, -180, -110 - hem, -60); robe.lineTo(106 + hem, -64); robe.bezierCurveTo(94, -200, 72, -300, 54, -400); robe.quadraticCurveTo(0, -426, -52, -400); robe.closePath();
    P(robe, col, null);
    if (o.tear) { const f = Math.sin(t * 14) * 8; P(poly([96, -140, 150 + f, -120, 128, -96 + f, 104, -100]), col, null); alpha(0.8, () => line(98, -138, 104, -100, TC.gold, 2)); }
    if (o.sash) P(poly([-56, -380, 54, -380, 70, -330, -70, -330]), o.sash, null);
    const hx = 4 + age * 26, hy = -468 + age * 34;
    P(rr(-14, -440, 28, 44, 8), col, null); P(ell(hx, hy, 34, 40), col, null);
    P(ell(hx - 2, hy - 32, 48 + (o.tall ? 6 : 0), 26 + (o.tall ? 8 : 0), -0.08), col, null); P(ell(hx + 6, hy - 46 - (o.tall ? 14 : 0), 30, 18 + (o.tall ? 6 : 0)), col, null);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24;
    ctx.beginPath(); ctx.moveTo(-30, -380); ctx.lineTo(-56, -260); ctx.stroke();
    if (o.spade != null) { const a = o.spade; const hx2 = 30 + Math.cos(a) * 130, hy2 = -380 + Math.sin(a) * 130; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(hx2, hy2); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#3A2614'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx2, hy2 - 70); ctx.lineTo(hx2 + 6, hy2 + 300 - age * 40); ctx.stroke(); ctx.restore();
      withT(hx2 + 8, hy2 + 300 - age * 40, 1, 0.04, () => { P(new Path2D('M-34 0 L34 0 L28 70 Q0 96 -28 70 Z'), grad(0, 90, '#B8B0A0', '#5A5246'), '#1A140E', 3); alpha(0.5, () => line(-20, 10, -14, 60, '#fff', 3)); }); ctx.save(); }
    else if (o.wave != null) { const a = -1.2 + Math.sin(t * 4) * 0.25 * o.wave; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 140, -380 + Math.sin(a) * 140); ctx.stroke(); }
    else if (o.point != null) { const a = o.point; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 160, -380 + Math.sin(a) * 160); ctx.stroke(); }
    else if (o.staff) { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(70, -300); ctx.stroke(); ctx.restore(); line(78, -560, 70, 0, '#2A1A0A', 10); P(circ(78, -566, 12), TC.gold, null); ctx.save(); }
    else { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(52, -262); ctx.stroke(); }
    ctx.restore();
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(54, -400); ctx.bezierCurveTo(72, -300, 94, -200, 106 + hem, -64); ctx.stroke(); ctx.beginPath(); ctx.ellipse(hx, hy, 34, 40, 0, -1.3, 1.2); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- the dawn road set: sky, hills, mud-brick village, palms, road in perspective; o.mid(), o.near() callbacks
const RY = 1060; // horizon
function palm(x, y, s, t, col = '#06090F') { withT(x, y, s, Math.sin(t * 0.7 + x) * 0.02, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(20, -160, 6, -320); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6 + Math.sin(t + i) * 0.05; withT(6, -320, 1, a, () => P(new Path2D('M0 0 Q70 -36 150 10 Q80 -12 0 8 Z'), col, null)); } }); }
function village(y, k, col) { for (let i = 0; i < 9; i++) { const x = 40 + i * 120 + rnd(i + 3) * 40, w = 80 + rnd(i) * 60, h = 50 + rnd(i + 8) * 70; if (Math.abs(x + w / 2 - W / 2) < 120) continue;
  P(rr(x, y - h, w, h, 4), col, null); if (rnd(i + 20) > 0.5) P(new Path2D(`M${x + w * 0.2} ${y - h} Q${x + w / 2} ${y - h - 50} ${x + w * 0.8} ${y - h} Z`), col, null);
  if (rnd(i + 30) > 0.4) P(rr(x + w * 0.4, y - h * 0.6, 14, 18, 3), `rgba(255,190,110,${0.7 * k})`, null); } }
function roadSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.07, 22), dawn = o.dawn ?? 0.7, sx = o.sx ?? 540, sy = o.sy ?? (RY - 40 * dawn);
  layers([
    { z: 0.02, draw: () => { o.sky ? o.sky() : dawnSky(t, { sx, sy, k: 0.6 + 0.6 * dawn, sr: 0.9 }); } },
    { z: 0.12, haze: 0.05, draw: () => { dunes(RY - 30, 40, lerpC('#1A1530', '#3A2A3A', dawn), 1.3, 'rgba(255,190,140,0.35)', 3); } },
    { z: 0.26, draw: () => { dunes(RY + 30, 26, lerpC('#0E0C1C', '#24182A', dawn), 2.8, 'rgba(255,200,140,0.3)', 3); village(RY + 40, 1 - dawn * 0.5, '#0A0812'); palm(150, RY + 60, 0.9, t); palm(960, RY + 70, 1.05, t); palm(880, RY + 60, 0.7, t); } },
    { z: 0.5, draw: () => {
      P(rr(-300, RY + 40, W + 600, H, 0), grad(RY + 40, H, '#1A1018', '#07050A'), null);
      const rd = new Path2D(); rd.moveTo(W / 2 - 40, RY + 40); rd.lineTo(W / 2 + 40, RY + 40); rd.lineTo(W / 2 + 760, H + 200); rd.lineTo(W / 2 - 760, H + 200); rd.closePath();
      P(rd, grad(RY + 40, H, '#4A3428', '#1E140F'), null);
      ctx.save(); ctx.clip(rd); beam(sx, sy, 80, sx, H + 200, 900, '255,190,120', 0.18 * dawn);
      ctx.globalAlpha = 0.22; ctx.strokeStyle = '#E0A070'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = RY + 60 + i * i * 13; ctx.beginPath(); ctx.moveTo(W / 2 - 50 - i * i * 9, yy); ctx.lineTo(W / 2 + 50 + i * i * 9, yy + 4); ctx.stroke(); }
      ctx.globalAlpha = 0.3; for (let i = 0; i < 26; i++) { const yy = RY + 80 + rnd(i) * 900; P(ell(W / 2 + (rnd(i + 5) - 0.5) * (yy - RY) * 1.4, yy, 6 + rnd(i + 2) * 10, 3), '#0A0604', null); }
      ctx.restore();
      o.mid && o.mid();
    } },
    { z: 0.75, draw: () => { o.near && o.near(); } },
    ...(o.extra || []),
    { z: 1.1, draw: () => { if (o.noFg) return; drawFgLayer(t); } },
  ], cam);
  dust(t, 50, [0, 500, W, 1200], '255,214,170', o.seed || 4);
}
// foreground bush is cached to a bitmap: canvas blur filters apply per draw call, so never blur the live bush
let FGB = null;
function drawImageBush(x, y) { if (!FGB) { FGB = document.createElement('canvas'); FGB.width = 700; FGB.height = 760; const c0 = ctx; ctx = FGB.getContext('2d'); thornBush(350, 740, 0.55, 0, 1, { fr: 0.2, rimA: 0.3, sway: 0 }); ctx = c0; }
  ctx.drawImage(FGB, x - 350, y - 740); }
// whole foreground (reeds + bush) pre-blurred once into a bitmap; drawn each frame with a gentle sway
let FGL = null;
function drawFgLayer(t) { if (!FGL) { const raw = document.createElement('canvas'); raw.width = W; raw.height = 900; const c0 = ctx; ctx = raw.getContext('2d'); ctx.translate(0, -1200);
    for (let i = 0; i < 4; i++) reedStalk(40 + i * 40, 2000, 380 + rnd(i) * 180, 0, i, '#020306', 'rgba(246,210,122,0.25)'); drawImageBush(1010, 2010); ctx = c0;
    FGL = document.createElement('canvas'); FGL.width = W; FGL.height = 900; const g = FGL.getContext('2d'); g.filter = 'blur(7px)'; g.drawImage(raw, 0, 0); }
  withT(0, 1200, 1, 0, () => { ctx.translate(Math.sin(t * 0.8) * 6, 0); ctx.drawImage(FGL, 0, 0); }); }
// ---------- helpers for this episode
function drops(x, y, k, t, n = 5) { if (k <= 0) return; for (let i = 0; i < n; i++) { const u = (t * 0.9 + i / n) % 1; alpha(k * (1 - u), () => P(ell(x + (rnd(i) - 0.5) * 60, y + u * 40, 5, 7), TC.blood, null)); } }
function calLeaf(x, y, s, rot, label, a = 1) { alpha(a, () => withT(x, y, s, rot, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; P(rr(-170, -120, 340, 240, 14), '#F2E8D4', null); ctx.restore();
  P(rr(-170, -120, 340, 64, [14, 14, 0, 0]), '#8E1B1B', null); for (let i = -2; i <= 2; i++) P(circ(i * 60, -120, 9), '#2A1A10', null);
  txt(label, 0, -88, 36, '#FFF1D8', 'Oswald', 700); txt('?', 0, 30, 110, '#24170C', 'CrimsonText', 700); })); }
function phoneBig(x, y, s, t, fn) { withT(x, y, s, 0, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-290, -560, 580, 1120, 70), '#0A0A10', null); ctx.restore();
  P(rr(-290, -560, 580, 1120, 70), null, 'rgba(246,210,122,0.45)', 4); P(rr(-262, -530, 524, 1060, 52), '#F4F1EA', null);
  P(rr(-60, -518, 120, 26, 13), '#0A0A10', null);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-262, -530, 524, 1060, 52); ctx.clip(); fn && fn(); ctx.restore(); }); }
function handArm(x, y, s, rot, col = '#06050A', rim = TC.gold) { withT(x, y, s, rot, () => { const a = new Path2D(); a.moveTo(0, -34); a.bezierCurveTo(140, -44, 300, -40, 420, -46); a.lineTo(420, 46); a.bezierCurveTo(300, 42, 140, 46, 0, 38); a.closePath(); P(a, col, null);
  P(ell(-20, 0, 62, 50), col, null); for (let i = 0; i < 4; i++) P(rr(-104 + i * 6, -46 + i * 28, 84, 24, 12), col, null); P(rr(-56, -80, 64, 28, 14), col, null);
  const sl = new Path2D(); sl.moveTo(380, -70); sl.lineTo(900, -90); sl.lineTo(900, 90); sl.lineTo(380, 70); sl.closePath(); P(sl, '#123A44', null); P(rr(372, -74, 40, 148, 10), '#0A2A32', null);
  alpha(0.8, () => { ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(10, -38); ctx.bezierCurveTo(140, -48, 300, -44, 380, -48); ctx.stroke(); ctx.beginPath(); ctx.moveTo(412, -74); ctx.lineTo(900, -92); ctx.stroke(); ctx.beginPath(); ctx.arc(-20, 0, 64, -2.6, -1.2); ctx.stroke(); }); }); }
function tickBox(x, y, label, k, done, col = '#FFFFFF') { if (k <= 0) return; withT(x, y, lerp(0.85, 1, easeOut(k)), 0, () => alpha(k, () => {
  ctx.font = '900 54px Montserrat'; const w = ctx.measureText(label).width + 150; P(rr(-w / 2, -48, w, 96, 48), 'rgba(8,6,10,0.78)', TC.gold, 3);
  P(rr(-w / 2 + 26, -24, 48, 48, 10), null, TC.gold, 4); if (done > 0) { ctx.save(); ctx.strokeStyle = '#7FE08A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2 + 34, 0); ctx.lineTo(-w / 2 + 48, 16); ctx.lineTo(-w / 2 + 48 + 30 * done, -20 * done + 16 * (1 - done)); ctx.stroke(); ctx.restore(); }
  txt(label, 40, 2, 54, col, 'Montserrat', 900); })); }
function wateringCan(x, y, s, tilt, label) { withT(x, y, s, tilt, () => { const b = new Path2D(); b.moveTo(-130, -90); b.lineTo(110, -90); b.lineTo(130, 90); b.lineTo(-150, 90); b.closePath();
  P(b, grad(-90, 90, '#9AA6AE', '#3E474E'), '#14181C', 4); P(poly([110, -40, 300, -150, 316, -130, 128, 10]), '#6E7A82', '#14181C', 3); P(rr(296, -170, 50, 34, 8), '#5A646B', '#14181C', 3);
  ctx.save(); ctx.strokeStyle = '#2A3036'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(-170, 0, 80, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#2A3036'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-100, -90); ctx.quadraticCurveTo(0, -200, 90, -90); ctx.stroke(); ctx.restore();
  P(rr(-120, -36, 230, 70, 10), '#F2E8D4', '#8E1B1B', 3); txt(label, -5, 0, 40, '#8E1B1B', 'Oswald', 700); alpha(0.4, () => line(-120, -80, -110, 80, '#fff', 4)); }); }
function seedling(x, y, s, t, up = 0) { withT(x, y - up * 140, s, Math.sin(t * 2) * 0.05, () => {
  if (up > 0) { ctx.save(); ctx.strokeStyle = '#C9A878'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo((i - 2.5) * 16, 40 * up, (i - 2.5) * 26, 90 * up + rnd(i) * 30); ctx.stroke(); } ctx.restore(); P(ell(0, 18, 40 * up, 22 * up), '#3A2618', null); }
  thornBush(0, 0, 0.32, t, 0.42, { fr: 0.9, rimA: 0.9 }); }); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK: dawn road; a seedling in the middle; each "tomorrow" makes it jump bigger
  const u = lt('h1'); const k1 = kw('h1', 'tomorrow', 0.05, 0.5), k2 = kw('h1', 'grows', 0.1, 0.9);
  const g = 0.3 + 0.3 * k1 + 0.4 * k2, sc = 0.55 + 0.35 * k1 + 0.6 * k2;
  roadSet(t, d, { cam: { zoom: lerp(1.12, 1.0, ease(t / d)), px: 0, py: 0, cy: 1500 }, dawn: 0.35,
    mid: () => { thornBush(W / 2, 1640, sc, t, g, { fr: 0.4 + 0.5 * k2, buds: k2 }); } });
  flash(u - (wts('h1', 'tomorrow') - 0.02), '255,210,150', 0.25, 0.35);
  bigText('SAY “TOMORROW”...', W / 2, 330, 92, '#FFFFFF', seg(u, 0.0, 0.2));
  bigText('IT GROWS', W / 2, 470, 150, TC.gold, k2);
};
DRAW.sc2 = (t, d) => { // the smooth-talking man plants a thornbush in the middle of the road
  const u = lt('n2'); const kb = kw('n2', 'thornbush', 0.2, 0.9), km = kw('n2', 'middle', 0.1, 0.4);
  roadSet(t, d, { cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(30, -20, ease(t / d)), py: 0, cy: 1400 }, dawn: 0.45,
    mid: () => { thornBush(W / 2 - 40, 1620, 0.42, t, 0.15 + 0.4 * kb, { fr: 0.8 });
      robed(W / 2 + 230, 1640, 1.0, t, { f: -1, spade: 1.45, rim: TC.gold, rimA: 0.9, lean: -0.04 });
      alpha(km, () => { ctx.save(); ctx.setLineDash([18, 16]); ctx.strokeStyle = 'rgba(246,210,122,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(W / 2 - 40, 1630, 210 * km, 52 * km, 0, 0, 6.283); ctx.stroke(); ctx.restore(); }); } });
  chipAt("MASNAVI · BOOK II", 240, seg(u, 0.05, 0.4) * (1 - seg(u, wts('n2', 'thornbush') - 0.3, wts('n2', 'thornbush'))));
  bigText('A SMOOTH TALKER', W / 2, 320, 90, '#FFFFFF', kw('n2', 'smooth', 0.1, 0.3) * kout('n2', 'thornbush'));
  bigText('PLANTS A THORNBUSH', W / 2, 320, 84, TC.gold, kb * kout('n2', 'middle'));
  bigText('IN THE MIDDLE OF THE ROAD', W / 2, 320, 62, TC.gold, km);
};
DRAW.sc3 = (t, d) => { // feet bleed, clothes tear; the Governor points: dig it up
  const u = lt('n3'); const kbl = kw('n3', 'feet', 0.1, 0.3), kt = kw('n3', 'clothes', 0.1, 0.3), kg = kw('n3', 'governor', 0.2, 0.6), kd = kw('n3', 'dig', 0.1, 0.3), ka = kw('n3', 'answers', 0.1, 0.4);
  const walkX = lerp(1150, 280, clamp(u / (wts('n3', 'governor') + 0.6)));
  roadSet(t, d, { cam: { zoom: lerp(1.02, 1.08, ease(t / d)), px: 0, py: 0, cy: 1400 }, dawn: 0.55,
    mid: () => { thornBush(W / 2, 1600, 0.62, t, 0.62, { fr: 0.75, hot: kbl * 0.8 });
      if (kg < 1) alpha(1 - kg, () => { robed(walkX, 1660, 0.95, t, { f: -1, walk: t * 7, tear: kt, rim: '#FFC890', rimA: 0.6 }); robed(walkX + 230, 1680, 0.88, t, { f: -1, walk: t * 7 + 1.5, tear: kt, rim: '#FFC890', rimA: 0.5 }); drops(walkX - 40, 1640, kbl, t); drops(walkX + 190, 1660, kbl, t + 0.3); });
      if (kg > 0) { robed(lerp(-120, 170, easeOut(kg)), 1680, 1.05, t, { tall: 1, sash: '#8E1B1B', point: kd > 0 ? -0.15 : 0.5, rim: TC.gold, rimA: 0.95, col: '#0A0608' }); }
      if (ka > 0) robed(880, 1660, 1.0, t, { f: -1, wave: 1, rim: TC.gold, rimA: 0.85 * ka }); } });
  bigText('FEET BLEED', W / 2, 320, 112, TC.red, kbl * kout('n3', 'clothes'));
  bigText('CLOTHES TEAR', W / 2, 320, 112, '#FFFFFF', kt * kout('n3', 'governor'));
  bigText('THE GOVERNOR:', W / 2, 300, 88, TC.gold, kg * kout('n3', 'answers'));
  bigText('“DIG IT UP.”', W / 2, 430, 124, '#FFFFFF', kd * kout('n3', 'answers'));
};
DRAW.sc4 = (t, d) => { // q1 — the planter waves it away; quote card "Yes, I will dig it up some day."
  const u = lt('q1');
  roadSet(t, d, { cam: { zoom: lerp(1.15, 1.22, ease(t / d)), px: -60, py: 0, cy: 1500 }, dawn: 0.6, noFg: false,
    mid: () => { thornBush(W / 2 - 160, 1600, 0.66, t, 0.66, { fr: 0.8 }); robed(W / 2 + 200, 1660, 1.12, t, { f: -1, wave: 1, rim: TC.gold, rimA: 0.95 }); } });
  quoteCard2('q1', 0, 'Yes, I will dig it up some day.', ['— Masnavi, Book II (tr. Nicholson)'], ['some', 'day.'], { cy: 640, size: 78, in: -0.35 });
};
DRAW.sc5 = (t, d) => { // time-lapse of tomorrows: sun arcs, calendar leaves fall, the bush gets stronger
  const u = lt('n5'); const kM = kw('n5', 'meanwhile', 0.1, 0.4); const cyc = t * 0.9;
  const sunA = (cyc % 1); const sx = lerp(-80, 1160, sunA), sy = RY - Math.sin(sunA * Math.PI) * 620;
  const g = lerp(0.66, 1.0, ease(seg(t, 0, d))), sc = lerp(0.66, 1.0, ease(seg(t, 0, d)));
  roadSet(t, d, { cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1450 }, dawn: 0.45 + 0.35 * Math.sin(sunA * Math.PI), sx, sy,
    mid: () => { thornBush(W / 2, 1640, sc, t, g, { fr: 0.85, buds: kM }); } });
  ctx.fillStyle = `rgba(4,6,16,${0.35 * (1 - Math.sin(sunA * Math.PI))})`; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const t0 = i * 0.55 + 0.1; const k = seg(t, t0, t0 + 1.2); if (k <= 0 || k >= 1) continue; calLeaf(W / 2 + (i % 2 ? 180 : -180) + k * (i % 2 ? 120 : -120), 360 + easeIn(k) * 1300, 0.62, (i % 2 ? 1 : -1) * k * 1.2, 'TOMORROW', 1 - k * 0.5); }
  calLeaf(W / 2, 420, 0.8, 0, 'TOMORROW', seg(u, 0, 0.2) * (1 - kM));
  bigText('...AND STRONGER', W / 2, 330, 104, '#7FE08A', kw('n5', 'stronger', 0.1, 0.3));
};
DRAW.sc6 = (t, d) => { // the race: bush younger (left), digger older (right)
  const u = lt('n6'); const kr = kw('n6', 'race', 0.1, 0.4), ky = seg(u, wts('n6', 'younger') - 0.6, wts('n6', 'younger') + 1.4), ko = seg(u, wts('n6', 'older') - 0.8, wts('n6', 'older') + 1.0);
  roadSet(t, d, { cam: { zoom: 1.04, px: 0, py: 0, cy: 1450 }, dawn: 0.75, sx: 540,
    mid: () => { thornBush(300, 1650, lerp(0.55, 0.72, ky), t, 1, { fr: lerp(0.5, 1, ky), buds: ky, rimA: 0.9 });
      robed(820, 1690, 1.05, t, { f: -1, spade: lerp(1.3, 1.6, ko), age: ko, rim: lerpC('#F6D27A', '#8A8A8A', ko), rimA: 0.9, col: lerpC('#05070C', '#16161A', ko) }); } });
  // race lanes
  alpha(kr, () => { line(W / 2, 560, W / 2, 1180, 'rgba(246,210,122,0.35)', 4);
    [[310, '#7FE08A', ky, '▲ YOUNGER'], [800, '#B8B8B8', ko, '▼ OLDER']].forEach(([x, c, k, s], i) => { P(rr(x - 26, 600, 52, 440, 26), 'rgba(8,6,10,0.6)', c, 3); const h = 420 * (i === 0 ? lerp(0.25, 1, k) : lerp(1, 0.2, k)); P(rr(x - 18, 1030 - h, 36, h, 18), c, null); if (k > 0.05) bigText(s, x, 520, 64, c, clamp(k * 3)); }); });
  bigText('A RACE', W / 2, 330, 130, '#FFFFFF', kr * (1 - seg(u, wts('n6', 'younger') - 0.6, wts('n6', 'younger') - 0.3)));
};
DRAW.sc7 = (t, d) => { // q2 — quote card over the huge young bush, sun up behind it
  const u = lt('q2');
  roadSet(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1450 }, dawn: 0.9, sx: 540, sy: 860,
    mid: () => { thornBush(W / 2, 1700, 1.25, t, 1, { fr: 1, buds: 1, rimA: 1 }); } });
  quoteCard2('q2', 0, 'It is growing younger, you older: be quick and do not waste your time!', ['— Masnavi, Book II (tr. Nicholson)'], ['younger,', 'older:', 'quick'], { cy: 660, size: 70, in: -0.35 });
};
DRAW.sc8 = (t, d) => { // the email: day one two lines; week three an apology wrapped in thorn vines; a knot
  const u = lt('n7'); const kW = seg(u, wts('n7', 'week') - 0.2, wts('n7', 'stomach') + 0.3), kk = kw('n7', 'knot', 0.1, 0.5);
  fullFill(grad(0, H, '#1A1420', '#05040A')); glow(860, 380, 700, '#FF9A5A', 0.28); glow(860, 380, 240, '#FFD48A', 0.35);
  alpha(0.6, () => { for (let i = 0; i < 12; i++) P(circ(rnd(i) * W, 200 + rnd(i + 5) * 600, 30 + rnd(i + 9) * 60), `rgba(255,${160 + rnd(i) * 60 | 0},110,${0.06 + rnd(i + 2) * 0.08})`, null); });
  withT(0, 0, 1, 0, () => { const z = lerp(1.0, 1.06, ease(t / d)); ctx.translate(W / 2, 960); ctx.scale(z, z); ctx.translate(-W / 2, -960);
    if (kW > 0) { withT(250, 1500, 1, -0.35, () => thornBush(0, 0, 1.0, t, kW, { fr: 0.5, rimA: 0.7 })); withT(860, 330, 1, 2.75, () => thornBush(0, 0, 0.9, t, kW, { fr: 0.5, rimA: 0.7 })); }
    handArm(830, 1420, 1.0, 0.25);
    phoneBig(W / 2, 900, 0.95, t, () => {
      P(rr(-262, -530, 524, 150, 0), '#E9E3D6', null); txt('New message', -40, -440, 34, '#24170C', 'Montserrat', 800, 'left'); txt('Draft', -230, -440, 30, '#8E1B1B', 'Montserrat', 700, 'left');
      txt('To: Team lead', -230, -340, 32, '#3A3026', 'Montserrat', 600, 'left'); line(-240, -310, 240, -310, 'rgba(0,0,0,0.12)', 2);
      txt('Re: the report', -230, -270, 32, '#3A3026', 'Montserrat', 700, 'left'); line(-240, -240, 240, -240, 'rgba(0,0,0,0.12)', 2);
      const L1 = ['Quick update:', 'done by Friday.'];
      const L2 = ['So sorry for the delay...', 'I know I said Friday.', 'Things got busy, and', 'then it felt awkward', 'to reply this late.', 'I completely understand', 'if this caused problems...', 'Let me explain what', 'happened, and why...', '...'];
      const lines_ = kW > 0 ? L2.slice(0, Math.max(1, Math.ceil(kW * L2.length))) : L1;
      lines_.forEach((s, i) => txt(s, -230, -180 + i * 52, 34, '#24170C', 'Kalam', 700, 'left'));
      if (kW <= 0) { const bl = Math.floor(t * 2) % 2; if (bl) line(-230 + 250, -150 + 2 * 52 - 70, -230 + 250, -150 + 2 * 52 - 30, '#24170C', 3); }
    });
    if (kW > 0.3) alpha(seg(kW, 0.3, 0.7), () => { for (let i = 0; i < 4; i++) { const x0 = [-300, 300, -300, 300][i] + W / 2, y0 = [380, 520, 1180, 1300][i]; withT(x0, y0, 0.5, i % 2 ? 2.2 : -0.9, () => thornBush(0, 0, 1, t, 0.55, { fr: 0.4, rimA: 0.6 })); } });
  });
  if (kk > 0) withT(W / 2, 720, back(kk), 0, () => { glow(0, 0, 220, TC.red, 0.35); ctx.save(); ctx.strokeStyle = TC.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 120 * kk; i++) { const a = i * 0.21; const r = 60 + 40 * Math.sin(i * 0.37); i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); } ctx.stroke(); ctx.restore(); });
  const dW = wts('n7', 'week');
  bigText('THE EMAIL YOU’RE AVOIDING', W / 2, 240, 60, '#FFFFFF', seg(u, 0.0, 0.25) * kout('n7', 'day'));
  bigText('DAY 1: TWO LINES', W / 2, 240, 84, '#7FE08A', kw('n7', 'day', 0.1, 0.3) * (1 - seg(u, dW - 0.3, dW - 0.1)));
  bigText('WEEK 3: AN APOLOGY', W / 2, 240, 80, TC.red, kw('n7', 'week', 0.1, 0.3));
};
DRAW.sc9 = (t, d) => { // every bad habit is a thornbush: habit tags on the thorns; your own foot gets pricked
  const u = lt('n8'); const kh = kw('n8', 'habit', 0.1, 0.4), kf = kw('n8', 'foot', 0.25, 0.4);
  roadSet(t, d, { cam: { zoom: lerp(1.25, 1.32, ease(t / d)), px: 0, py: 0, cy: 1200 }, dawn: 0.85, sx: 760, noFg: true,
    mid: () => { thornBush(W / 2, 1620, 1.05, t, 1, { fr: 0.7, rimA: 0.9, hot: kf }); } });
  const tags = [['SNOOZE', 250, 760, -0.12], ['“LATER”', 800, 700, 0.1], ['ONE MORE SCROLL', 330, 1040, 0.06], ['SKIP IT TODAY', 760, 1000, -0.08]];
  tags.forEach(([s, x, y, r], i) => { const k = clamp((kh * 1.6) - i * 0.18); if (k <= 0) return; withT(x, y, back(k), r + Math.sin(t * 2 + i) * 0.04, () => { line(0, -50, 0, -90, 'rgba(246,210,122,0.6)', 3); ctx.font = '900 42px Montserrat'; const w = ctx.measureText(s).width + 50; P(rr(-w / 2, -40, w, 80, 12), '#F2E8D4', '#8E1B1B', 3); txt(s, 0, 2, 42, '#8E1B1B', 'Montserrat', 900); }); });
  if (kf > 0) { const fy = lerp(2100, 1660, easeOut(kf)); withT(W / 2 + 160, fy, 1.2, -0.3, () => { P(new Path2D('M-60 0 Q-70 -160 -20 -260 L40 -260 Q50 -140 120 -40 Q140 0 100 20 L-50 20 Z'), '#07060A', null); alpha(0.8, () => { ctx.strokeStyle = TC.gold; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, -260); ctx.quadraticCurveTo(50, -140, 120, -40); ctx.stroke(); }); });
    if (kf > 0.8) { flash(u - wts('n8', 'foot') - 0.1, '226,80,58', 0.25, 0.45); glow(W / 2 + 90, 1600, 140, TC.red, 0.6); crack(W / 2 + 90, 1600, seg(u, wts('n8', 'foot') + 0.1, wts('n8', 'foot') + 0.4) * 0.4, 3, TC.red); } }
  chipAt('RUMI, IN ESSENCE', 190, seg(u, 0.05, 0.3) * kout('n8', 'foot'));
  bigText('EVERY BAD HABIT', W / 2, 310, 96, '#FFFFFF', kh * kout('n8', 'foot'));
  bigText('= A THORNBUSH', W / 2, 430, 96, TC.gold, kw('n8', 'thornbush', 0.1, 0.3) * kout('n8', 'foot'));
  bigText('YOUR OWN FOOT', W / 2, 300, 110, TC.red, kf);
};
DRAW.sc10 = (t, d) => { // MY READ: waiting isn't nothing — a watering can marked TOMORROW pours, the bush surges
  const u = lt('n9'); const kn = kw('n9', 'waiting', 0.1, 0.4), kc = kw('n9', 'every', 0.2, 0.6), kp = seg(u, wts('n9', 'waters') - 0.3, wts('n9', 'waters') + 1.0);
  roadSet(t, d, { cam: { zoom: lerp(1.04, 1.1, ease(t / d)), px: 0, py: 0, cy: 1450 }, dawn: 0.9, sx: 300, sy: 900, noFg: true,
    mid: () => { thornBush(W / 2 - 120, 1660, lerp(0.8, 1.05, kp), t, lerp(0.85, 1, kp), { fr: lerp(0.6, 1, kp), buds: kp, rimA: 0.95 }); } });
  if (kc > 0) { const tilt = lerp(-0.1, 0.55, kc); const cx = lerp(1300, 760, easeOut(kc)), cy = 780;
    if (kp > 0) for (let i = 0; i < 40; i++) { const v = ((t * 1.4 + i / 40) % 1); const px = cx + 250 - v * 260 + Math.sin(i) * 20, py = cy + 30 + v * v * 520; alpha(kp * (1 - v * 0.5), () => P(ell(px, py, 5, 11), 'rgba(150,210,255,0.85)', null)); }
    wateringCan(cx, cy, 1.1, tilt, 'TOMORROW'); }
  chipAt('MY READ', 240, seg(u, 0.0, 0.3) * (1 - kn));
  bigText('WAITING ISN’T NOTHING', W / 2, 330, 74, '#FFFFFF', kn * (1 - seg(u, wts('n9', 'every') - 0.3, wts('n9', 'every') - 0.1)));
  bigText('IT WATERS THE BUSH', W / 2, 330, 84, TC.gold, kw('n9', 'waters', 0.1, 0.3));
};
DRAW.sc11 = (t, d) => { // ACTION: before lunch, a hand pulls up one small thornbush; checklist ticks
  const u = lt('n10'); const kpull = seg(u, wts('n10', 'pull') - 0.1, wts('n10', 'thornbush') + 0.5);
  const kR = kw('n10', 'reply', 0.15, 0.35), kF = kw('n10', 'form', 0.15, 0.35), kC = kw('n10', 'call', 0.15, 0.35);
  roadSet(t, d, { cam: { zoom: lerp(1.3, 1.36, ease(t / d)), px: 0, py: 0, cy: 1400 }, dawn: 1.0, sx: 540, sy: 820, noFg: true,
    mid: () => { thornBush(170, 1500, 0.5, t, 0.8, { fr: 0.4, rimA: 0.5 }); seedling(W / 2, 1560, 1.5, t, easeOut(clamp(kpull * 1.6 - 0.4)));
      handArm(W / 2 + 40, lerp(1050, 1460 - 210 * clamp(kpull * 1.6 - 0.4), easeOut(clamp(kpull * 2))) , 0.9, -1.2); } });
  bigText('BEFORE LUNCH', W / 2, 200, 96, TC.gold, seg(u, 0.0, 0.25));
  tickBox(W / 2, 330, 'ONE REPLY', kR, kF); tickBox(W / 2, 450, 'ONE FORM', kF, kC); tickBox(W / 2, 570, 'ONE CALL', kC, seg(u, wts('n10', 'call') + 0.3, wts('n10', 'call') + 0.6));
};
DRAW.sc12 = (t, d) => { // QUESTION: the "some day" list unrolls; the oldest item glows; comment bubble = first tug
  const u = lt('n11'); const ko = kw('n11', 'oldest', 0.1, 0.8), ktp = kw('n11', 'type', 0.1, 0.4), ktg = kw('n11', 'tug', 0.1, 0.4);
  roadSet(t, d, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1400 }, dawn: 1.0, sx: 540, sy: 860, noFg: true, mid: () => thornBush(W / 2, 1700, 0.8, t, 1, { fr: 0.5, rimA: 0.8 }) });
  ctx.fillStyle = 'rgba(4,4,8,0.45)'; ctx.fillRect(0, 0, W, H);
  const items = ['fix the bike', 'call grandma', 'start the course', 'clear the garage', 'apply for the job', 'the talk with Dad'];
  withT(W / 2, 330, 1, -0.03, () => { const h = 120 + 92 * items.length * ease(clamp(u / 1.6));
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; P(rr(-330, 0, 660, h, 8), '#EFE4C8', null); ctx.restore();
    P(rr(-350, -30, 700, 60, 30), '#B89A62', '#5A4020', 3); txt('SOME DAY...', 0, 72, 60, '#8E1B1B', 'Oswald', 700);
    items.forEach((s, i) => { const y = 160 + i * 92; if (y > h - 20) return; const old = i === items.length - 1;
      if (old && ko > 0) P(rr(-300, y - 40, 600, 80, 10), `rgba(246,190,80,${0.45 * ko})`, null);
      txt('·  ' + s, -270, y, 50, old ? lerpC('#24170C', '#8E1B1B', ko) : '#3A3026', 'Kalam', 700, 'left'); if (old && ko > 0) txt('OLDEST', 250, y, 30, '#8E1B1B', 'Oswald', 700); }); });
  if (ktp > 0) withT(W / 2 + 150, 1100, back(ktp), 0, () => { const b = new Path2D(); b.roundRect(-200, -80, 400, 150, 34); b.moveTo(-60, 70); b.lineTo(-100, 120); b.lineTo(-10, 70); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 60, -6, 15), i - 1 <= Math.floor(t * 3) % 3 - 1 ? '#222' : '#999', null); });
  bigText('YOUR FIRST TUG', W / 2, 1000, 90, TC.gold, ktg);
};
DRAW.sc13 = (t, d) => { // end card: the cleared road at full sunrise, the spade left in the ground
  roadSet(t, d, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1300 }, dawn: 1.0, sx: 540, sy: 840, noFg: true,
    mid: () => { P(ell(W / 2, 1640, 90, 24), '#140C08', null); withT(W / 2 + 70, 1640, 1, 0.25, () => { line(0, -380, 0, -40, '#3A2614', 12); P(new Path2D('M-34 -40 L34 -40 L28 30 Q0 56 -28 30 Z'), grad(-40, 50, '#B8B0A0', '#5A5246'), '#1A140E', 3); }); } });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 560, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 820, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 950, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('and dig it up today', W / 2, 1040, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1170, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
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
  roadSet(t, 10, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1300 }, dawn: 0.8, sx: 540, sy: 980,
    mid: () => { thornBush(W / 2 - 120, 1700, 1.15, t, 1, { fr: 0.95, buds: 0.8, rimA: 1 }); robed(860, 1720, 1.05, t, { f: -1, spade: 1.55, age: 0.7, rim: '#C8C0B0', rimA: 0.9 }); } });
  glow(W / 2, 480, 720, '#000', 0.6);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('“TOMORROW”', W / 2, 420, 118, '#FFFFFF', 1);
  bigText('FEEDS IT', W / 2, 600, 170, TC.gold, 1);
  bigText('Rumi · Masnavi, Book II', W / 2, 800, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
