// ===== "Same Mind, Win or Lose" — scene set for Discourses III.31 (strong republics and valiant men keep the same spirit)
// New for this episode: a stadium tunnel at dawn with a W/L scoreboard and a swelling/shrinking shadow (hook), the
// Cannae field at red dusk (broken spears, fallen shields) and a Roman gate pouring out a new column (old men with
// staffs among the spears), a night Venetian lagoon (gothic palazzo, mirrored lanterns, gondola) with a quill writing
// begging letters as a 4-day counter runs, a red/teal split, a cloaked general on a ridge (Camillus), a giant wheel of
// Fortune turning while the figure on top stays level, a lion shadow behind a small man with a trophy (the twist), a
// night stadium penalty that hits the post, a dawn running track where a storm rolls in and the runner keeps pace, a
// morning desk with a face-down phone (marks / sales / likes) and a notebook ticked first, end card on the wheel.
const EJ = { red: '#B8322A', teal: '#2E8C8C', night0: '#060A16', night1: '#0E1A2E', lag: '#0A1626' };
function chipE(s, k, y = 300, col = M.gold) { if (k > 0) alpha(k, () => chipTop(s, y, col)); }
function inEssE(k) { chipE('in essence · Discourses, Bk III, Ch. 31', k); }
function KW(id, pre, nth = 0) { return wt(id, wi(id, pre, nth)); } // local time of a word

// ---------- small props ----------
function fball(x, y, r, rot = 0) { withT(x, y, 1, rot, () => { glow(0, 0, r * 1.8, '#FFFFFF', 0.12); P(circ(0, 0, r), grad(-r, r, '#F4F2EA', '#9A988E'), '#111', 3);
  P(poly([0, -r * 0.35, r * 0.33, -r * 0.1, r * 0.2, r * 0.28, -r * 0.2, r * 0.28, -r * 0.33, -r * 0.1]), '#1A1A1A', null);
  [[0, -r * 0.85], [r * 0.8, -r * 0.25], [r * 0.5, r * 0.7], [-r * 0.5, r * 0.7], [-r * 0.8, -r * 0.25]].forEach(([a, b]) => P(circ(a, b, r * 0.16), '#1A1A1A', null)); }); }
function scoreboard(x, y, s, label, col, flip = 0, sub = '') { // flip 0..1: card flips (squash) mid-way
  withT(x, y, s, 0, () => { P(rr(-190, -150, 380, 300, 18), '#0B0A10', '#3A3240', 6); glow(0, 0, 260, col, 0.25);
    const sq = Math.abs(Math.cos(flip * Math.PI)); ctx.save(); ctx.scale(1, Math.max(0.04, sq)); P(rr(-150, -120, 300, 210, 10), '#14121A', null); txt(label, 0, -10, 190, col, 'Oswald', 700); ctx.restore();
    if (sub) txt(sub, 0, 118, 34, '#BBB', 'Oswald', 700); line(-150, -12, 150, -12, 'rgba(0,0,0,0.6)', 4); });
}
function soldier(x, y, s, t, o = {}) { // marching Roman silhouette; o.old: bent, staff instead of spear; o.rim
  const ph = t * 3.2 + (o.ph || 0), bob = Math.abs(Math.sin(ph)) * 8, col = o.col || '#07060A';
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); ctx.lineCap = 'round';
    const lean = o.old ? 0.18 : 0; ctx.save(); ctx.rotate(lean);
    const sw = Math.sin(ph) * 26; line(-14, -170, -14 + sw, 0, col, 30); line(14, -170, 14 - sw, 0, col, 30);
    P(rr(-48, -360 - bob, 96, 210, [30, 30, 12, 12]), col, null); P(poly([-56, -200 - bob, 56, -200 - bob, 64, -140 - bob, -64, -140 - bob]), col, null);
    P(circ(0, -400 - bob, 38), col, null);
    if (!o.old) { P(ell(0, -430 - bob, 44, 22), col, null); P(rr(-8, -480 - bob, 16, 50, 6), col, null); P(ell(0, -482 - bob, 40, 14), o.crest || '#6A1410', null); }
    if (o.rim) alpha(o.rimA ?? 0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -400 - bob, 40, -1.3, 0.9); ctx.stroke(); line(50, -350 - bob, 50, -160 - bob, o.rim, 4); });
    ctx.restore();
    if (o.old) { line(70, -300 - bob, 110, 0, '#2A1A10', 10); }
    else { line(66, -520 - bob, 66, 10, '#1A1410', 9); P(poly([60, -520 - bob, 66, -570 - bob, 72, -520 - bob]), '#C8C0B0', null);
      P(ell(-44, -260 - bob, 52, 92), col, null); if (o.rim) alpha(0.5, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(-44, -260 - bob, 52, 92, 0, -0.9, 0.9); ctx.stroke(); }); }
  });
}
function letterE(x, y, s, rot, o = {}) { withT(x, y, s, rot, () => { P(rr(-90, -60, 180, 120, 6), grad(-60, 60, '#EEDDB8', '#C8AE80'), null); alpha(0.5, () => { for (let i = 0; i < 4; i++) line(-66, -30 + i * 20, 50 - (i === 3 ? 50 : 0), -30 + i * 20, '#5A4A30', 3); });
  P(circ(56, 40, 16), '#8E1B1B', null); }); }
function quill(x, y, s, t, k = 1) { withT(x + Math.sin(t * 14) * 8 * k, y + Math.cos(t * 11) * 4 * k, s, -0.5, () => { const q = new Path2D(); q.moveTo(0, 0); q.bezierCurveTo(30, -90, 70, -200, 50, -300); q.bezierCurveTo(10, -200, -10, -90, 0, 0); P(q, '#E9DCC0', null); line(0, 0, 44, -280, '#8A7A60', 3); }); }
function wheelF(x, y, r, a, t, o = {}) { // wheel of Fortune: rim, 8 spokes, crown/cloud tokens on the rim
  withT(x, y, 1, 0, () => { glow(0, 0, r * 1.5, o.glow || '#E2B04A', 0.18);
    ctx.save(); ctx.rotate(a);
    ctx.strokeStyle = '#2A1C10'; ctx.lineWidth = r * 0.09; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = 'rgba(246,210,122,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r + r * 0.045, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r - r * 0.045, 0, 6.283); ctx.stroke();
    for (let i = 0; i < 8; i++) { const b = i * Math.PI / 4; line(0, 0, Math.cos(b) * r, Math.sin(b) * r, '#24180C', r * 0.035); }
    for (let i = 0; i < 4; i++) { const b = i * Math.PI / 2 + Math.PI / 4; withT(Math.cos(b) * r, Math.sin(b) * r, 1, -a, () => { P(circ(0, 0, r * 0.13), i % 2 ? '#141A2A' : '#3A2208', i % 2 ? '#8FA6D0' : M.gold2, 4);
      if (i % 2) { cloudMini(0, 0, r * 0.0016); } else crown(0, r * 0.03, r * 0.0005 * 0.9 + 0.12, t); }); }
    ctx.restore();
    P(circ(0, 0, r * 0.12), grad(-r * 0.12, r * 0.12, '#F6D27A', '#8A5A18'), '#2A1C10', 5);
  });
}
function cloudMini(x, y, s) { withT(x, y, 1, 0, () => { P(ell(-14, 4, 26, 16), '#8FA6D0', null); P(ell(12, 0, 24, 18), '#A8BCE0', null); P(ell(0, -10, 20, 16), '#B8CAEA', null); line(0, 14, -8, 36, '#FFE680', 5); line(-8, 36, 4, 34, '#FFE680', 5); }); }
function trophy(x, y, s, glowK = 1) { withT(x, y, s, 0, () => { glow(0, -160, 260, M.gold2, 0.35 * glowK);
  const c = new Path2D(); c.moveTo(-110, -300); c.lineTo(110, -300); c.bezierCurveTo(110, -170, 60, -120, 20, -110); c.lineTo(20, -60); c.lineTo(-20, -60); c.lineTo(-20, -110); c.bezierCurveTo(-60, -120, -110, -170, -110, -300); c.closePath();
  P(c, grad(-300, -60, '#FFE59A', '#A8701A'), null); [-1, 1].forEach(f => { ctx.save(); ctx.strokeStyle = '#C89030'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(f * 120, -230, 50, f > 0 ? -1.6 : 1.6 - 3.2, f > 0 ? 1.6 : 4.7); ctx.stroke(); ctx.restore(); });
  P(rr(-70, -64, 140, 30, 6), '#8A5A18', null); P(rr(-100, -34, 200, 34, 6), '#2A1C10', null); alpha(0.5, () => P(ell(-40, -240, 16, 50, -0.2), '#FFF6D0', null)); }); }
function cone2(x, y, s) { withT(x, y, s, 0, () => { P(poly([-26, 0, 0, -60, 26, 0]), '#E0702A', null); P(rr(-34, -4, 68, 10, 3), '#B0501A', null); P(poly([-14, -32, 14, -32, 9, -42, -9, -42]), '#F2E6D8', null); }); }
function crossMark(x, y, s, k, col = '#FF5A48') { if (k <= 0) return; withT(x, y, s * back(k), 0, () => { ctx.lineCap = 'round'; line(-50, -50, 50, 50, col, 18); line(50, -50, -50, 50, col, 18); }); }
function tick(x, y, s, k, col = '#7EE2A0') { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 14 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const p = clamp(k);
  ctx.moveTo(x - 30 * s, y); if (p < 0.4) ctx.lineTo(x - 30 * s + 22 * s * p / 0.4, y + 24 * s * p / 0.4); else { ctx.lineTo(x - 8 * s, y + 24 * s); ctx.lineTo(x - 8 * s + 52 * s * (p - 0.4) / 0.6, y + 24 * s - 60 * s * (p - 0.4) / 0.6); } ctx.stroke(); ctx.restore(); }
function cloak(x, y, s, t, o = {}) { // standing cloaked general, cape flowing right
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); const fl = Math.sin(t * 2.2) * 20, col = o.col || '#06050A';
    const cape = new Path2D(); cape.moveTo(-40, -360); cape.bezierCurveTo(-120, -260, -150 - fl, -120, -190 - fl, 0); cape.lineTo(80, 0); cape.bezierCurveTo(70, -150, 60, -260, 40, -360); cape.closePath(); P(cape, col, null);
    P(rr(-56, -380, 112, 230, [36, 36, 10, 10]), col, null); line(-22, -160, -30, 0, col, 34); line(22, -160, 30, 0, col, 34);
    P(circ(0, -420, 40), col, null); P(rr(-14, -392, 28, 26, 6), col, null);
    line(60, -330, 84, 20, '#1A1410', 10); // staff
    if (o.rim) alpha(o.rimA ?? 0.85, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(2, -420, 42, -1.3, 1.1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(56, -370); ctx.lineTo(56, -160); ctx.stroke(); ctx.beginPath(); ctx.moveTo(40, -360); ctx.bezierCurveTo(60, -260, 70, -150, 80, 0); ctx.stroke(); });
  });
}

// ---------- sets ----------
function tunnelSet(t, d, o = {}) { // stadium tunnel at dawn looking out to a bright pitch; floor reflects; o.mid layers
  const cam = o.cam || camAt(t, d, 1, 1.06, 14), warm = o.warm ?? 1;
  layers([
    { z: 0.02, draw: () => { fullFill('#050407');
      const g = ctx.createLinearGradient(0, 560, 0, 1300); g.addColorStop(0, lerpC('#2A3A5A', '#F2B070', warm)); g.addColorStop(0.5, lerpC('#20304A', '#FFE0A8', warm)); g.addColorStop(1, '#3A5A30');
      P(rr(250, 560, 580, 740, 0), g, null); P(rr(250, 1060, 580, 240, 0), grad(1060, 1300, '#4A6A3A', '#2A4220'), null);
      alpha(0.6, () => { for (let i = 0; i < 12; i++) P(rr(250 + i * 50, 980 - i * 2, 30, 80, 4), '#2A2030', null); });
      glow(540, 900, 520, '#FFE6B0', 0.45 * warm); } },
    { z: 0.15, draw: () => { // tunnel walls (perspective)
      P(poly([-300, -200, 250, 560, 250, 1300, -300, 2200]), grad(0, H, '#16121A', '#08070A'), null);
      P(poly([1380, -200, 830, 560, 830, 1300, 1380, 2200]), grad(0, H, '#16121A', '#08070A'), null);
      P(poly([-300, -200, 1380, -200, 830, 560, 250, 560]), '#0C0A0E', null);
      for (let i = 0; i < 6; i++) { const k = i / 6; const yy = lerp(-150, 560, Math.pow(k, 0.7)); alpha(0.5, () => P(rr(lerp(-200, 260, Math.pow(k, 0.7)), yy, lerp(1680, 560, Math.pow(k, 0.7)), 10, 3), '#FFD8A0', null)); glow(540, yy, 120 * (1 - k) + 40, '#FFD8A0', 0.12); }
      P(poly([-300, 2200, 250, 1300, 830, 1300, 1380, 2200]), grad(1300, H, '#2A2026', '#0A080C'), null);
      alpha(0.35 * warm, () => P(poly([250, 1300, 830, 1300, 1100, 2200, -20, 2200]), grad(1300, H, 'rgba(255,220,160,0.55)', 'rgba(255,220,160,0)'), null));
      o.wall && o.wall(); } },
    ...(o.mid || []),
    { z: 1.05, blur: 7, draw: () => { o.fg && o.fg(); } },
  ], cam);
  dust(t, 50, [200, 500, 680, 1000], '255,225,180', 3);
}
function fieldSet(t, d, o = {}) { // Cannae field at red dusk: broken spears, shields, smoke; o.gate: Roman gate fades in
  const cam = o.cam || camAt(t, d, 1, 1.07, 18), hy = 980;
  layers([
    { z: 0.02, draw: () => { const g = ctx.createLinearGradient(0, -200, 0, hy); g.addColorStop(0, '#12060A'); g.addColorStop(0.55, '#5A1410'); g.addColorStop(1, '#E07040'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, hy + 400);
      glow(700, hy - 30, 600, '#FF8A4A', 0.45); P(circ(700, hy - 40, 70), '#FFC080', null); glow(700, hy - 40, 140, '#FFE0B0', 0.5);
      alpha(0.55, () => cloudBank(380, 'rgba(40,10,10,0.8)', 1, t, 5)); } },
    { z: 0.1, draw: () => { // far hills + (optional) city wall and gate
      ctx.fillStyle = '#1A0808'; ctx.beginPath(); ctx.moveTo(-300, hy); for (let i = 0; i <= 16; i++) ctx.lineTo(-300 + i * 110, hy - 60 - rnd(i + 3) * 70); ctx.lineTo(1500, hy + 200); ctx.lineTo(-300, hy + 200); ctx.fill();
      if (o.gate) alpha(o.gate, () => { const gy = hy + 10; P(rr(-300, gy - 330, 1700, 330, 0), '#140808', null); for (let i = 0; i < 30; i++) P(rr(-300 + i * 60, gy - 360, 36, 36, 2), '#140808', null);
        const ar = new Path2D(); ar.moveTo(420, gy); ar.lineTo(420, gy - 200); ar.arc(540, gy - 200, 120, Math.PI, 0); ar.lineTo(660, gy); ar.closePath(); P(ar, '#FF9A50', null); glow(540, gy - 120, 260, '#FFB060', 0.5);
        [380, 700].forEach(x => P(rr(x - 40, gy - 420, 80, 420, 4), '#100606', null)); alpha(0.4, () => { for (let r = 0; r < 6; r++) line(-300, gy - 50 * r, 1400, gy - 50 * r, '#2A1010', 3); }); }); } },
    { z: 0.3, draw: () => { P(rr(-400, hy, W + 800, H, 0), grad(hy, H, '#3A1810', '#0A0404'), null);
      alpha(0.4, () => { for (let i = 0; i < 12; i++) line(-400, hy + 30 + i * i * 7, W + 400, hy + 30 + i * i * 7, '#5A2414', 2); });
      if (!o.clean) { [[120, 1150, -0.5], [300, 1080, 0.35], [820, 1120, -0.3], [960, 1060, 0.55], [640, 1040, 0.2]].forEach(([x, y, r], i) => { withT(x, y, 1, r, () => { line(0, 0, 0, -260 + i * 20, '#0C0606', 8); if (i % 2) line(0, -260 + i * 20, 20, -300 + i * 20, '#0C0606', 6); }); });
        [[200, 1200], [520, 1150], [760, 1220], [420, 1260]].forEach(([x, y], i) => { P(ell(x, y, 70, 22, 0.1 * i), '#140806', null); alpha(0.4, () => { ctx.strokeStyle = '#E07040'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 70, 22, 0.1 * i, 3.4, 5.9); ctx.stroke(); }); });
        withT(880, 1150, 1, 0.25, () => { line(0, 0, 0, -380, '#0C0606', 10); const fl = new Path2D(); fl.moveTo(0, -380); fl.lineTo(150, -370 + Math.sin(t * 2) * 10); fl.lineTo(110, -320); fl.lineTo(160, -260 + Math.sin(t * 2 + 1) * 10); fl.lineTo(0, -270); fl.closePath(); P(fl, '#4A0E0A', null); }); } } },
    ...(o.mid || []),
    { z: 1.0, blur: 6, draw: () => { o.fg && o.fg(); } },
  ], cam);
  for (let i = 0; i < 5; i++) alpha(0.25, () => P(ell(((i * 330 + t * 30) % (W + 600)) - 300, hy + 40 + i * 30, 380, 60), 'rgba(80,30,20,0.6)', null));
  dust(t, 50, [0, 500, W, 900], '255,170,120', 8);
}
function lagoonSet(t, d, o = {}) { // night Venetian lagoon: gothic palazzo with lit windows, mirrored in rippling water, gondola, poles
  const cam = o.cam || camAt(t, d, 1, 1.06, 16), wy = 1060, lit = o.lit ?? 1;
  const facade = () => { P(rr(60, 380, 960, wy - 380, 0), '#120E16', null); P(rr(40, 360, 1000, 30, 4), '#1C1622', null);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = 120 + c * 125, y = 460 + r * 200, w = 74, h = 130; const win = new Path2D(); win.moveTo(x, y + h); win.lineTo(x, y + 30); win.quadraticCurveTo(x, y, x + w / 2, y - 22); win.quadraticCurveTo(x + w, y, x + w, y + 30); win.lineTo(x + w, y + h); win.closePath();
      const on = rnd(r * 7 + c + 3) < 0.6 * lit + 0.1; P(win, on ? grad(y, y + h, '#FFCF7A', '#B8642A') : '#0A0810', '#241C28', 4); if (on) glow(x + w / 2, y + h / 2, 90, '#FFB45A', 0.18 * lit); }
    P(rr(60, wy - 90, 960, 90, 0), '#0C0A10', null); for (let c = 0; c < 9; c++) { const ar = new Path2D(); ar.moveTo(90 + c * 104, wy); ar.lineTo(90 + c * 104, wy - 50); ar.arc(130 + c * 104, wy - 50, 40, Math.PI, 0); ar.lineTo(170 + c * 104, wy); ar.closePath(); P(ar, '#050408', null); } };
  layers([
    { z: 0.02, draw: () => { const g = ctx.createLinearGradient(0, -200, 0, wy); g.addColorStop(0, '#03050C'); g.addColorStop(1, '#16243A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, wy + 400);
      alpha(0.8, () => { for (let i = 0; i < 70; i++) { const x = rnd(i * 5 + 1) * W, y = rnd(i * 9 + 2) * 380; ctx.fillStyle = `rgba(230,240,255,${0.3 + 0.4 * Math.sin(t * 2 + i) ** 2})`; ctx.fillRect(x, y, 2.4, 2.4); } });
      if (o.moon !== false) { P(circ(860, 200, 54), '#E8ECF4', null); glow(860, 200, 240, '#BFD0FF', 0.35); } } },
    { z: 0.12, draw: () => { facade(); o.back && o.back(); } },
    { z: 0.28, draw: () => { // water: mirrored facade, ripples
      ctx.save(); ctx.beginPath(); ctx.rect(-400, wy, W + 800, H); ctx.clip(); P(rr(-400, wy, W + 800, H, 0), grad(wy, H, '#0E1C30', '#03060C'), null);
      ctx.save(); ctx.translate(0, wy * 2); ctx.scale(1, -1); alpha(0.35, facade); ctx.restore();
      for (let i = 0; i < 40; i++) { const y = wy + 10 + i * i * 0.6, x = ((rnd(i) * W + t * (20 + i)) % (W + 200)) - 100; alpha(0.35, () => line(x, y, x + 60 + rnd(i * 3) * 120, y, i % 3 ? '#FFC870' : '#6A8AB0', 3)); }
      ctx.restore();
      [[150, 1.0], [930, 0.9], [990, 1.1]].forEach(([x, s], i) => { P(rr(x - 12, wy - 140 * s, 24, 420 * s, 6), '#0A0A12', null); alpha(0.5, () => { for (let k = 0; k < 4; k++) P(rr(x - 12, wy - 140 * s + k * 60, 24, 24, 0), '#2A3A6A', null); }); });
      withT(560 + Math.sin(t * 0.4) * 40, wy + 210, 1.1, Math.sin(t * 1.1) * 0.02, () => { const gd = new Path2D(); gd.moveTo(-330, -40); gd.quadraticCurveTo(0, 30, 300, -30); gd.lineTo(330, -90); gd.lineTo(320, -40); gd.quadraticCurveTo(0, 50, -320, -10); gd.closePath(); P(gd, '#050408', null); line(150, -40, 170, -260, '#050408', 8); P(circ(150, -300, 16), '#050408', null); P(rr(130, -280, 40, 120, 12), '#050408', null); alpha(0.5, () => line(-320, -36, 300, -26, '#FFC870', 2)); });
      o.water && o.water(); } },
    ...(o.mid || []),
    { z: 1.05, blur: 7, draw: () => { o.fg && o.fg(); } },
  ], cam);
  alpha(0.6, () => mist(wy - 20, t, 0.12, '160,190,230'));
}
function trackSet(t, d, o = {}) { // dawn running track, stadium rim far away; o.storm 0..1
  const cam = o.cam || camAt(t, d, 1, 1.06, 16), hy = 900, st = o.storm || 0;
  layers([
    { z: 0.02, draw: () => { dawnSkyM(t, { storm: st, sx: 300, sy: 860 }); if (st > 0.3) lightning(t, 0.6 + (st > 0.9 ? 0 : 99), 780, 140, 600, 5); } },
    { z: 0.12, draw: () => { P(poly([-300, hy, -300, hy - 120, 1400, hy - 170, 1400, hy]), '#120E18', null); alpha(0.4, () => { for (let i = 0; i < 40; i++) P(rr(-280 + i * 44, hy - 110 - i * 1.2, 30, 10, 3), '#2A2030', null); }); } },
    { z: 0.3, draw: () => { P(rr(-400, hy, W + 800, H, 0), grad(hy, H, '#7A3424', '#2A0E08'), null);
      for (let l = 0; l < 7; l++) { const k = l / 7; ctx.strokeStyle = 'rgba(240,230,220,0.55)'; ctx.lineWidth = 3 + l; ctx.beginPath(); ctx.ellipse(540, hy + 40 + l * l * 22, 900 + l * 260, 60 + l * l * 18, 0, Math.PI, 0, true); ctx.stroke(); }
      P(rr(-400, hy - 4, W + 800, 30, 0), '#3A6A30', null);
      alpha(0.35 * (1 - st), () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(300, hy + 80, 700, '#FFB070', 0.35); ctx.restore(); }); } },
    ...(o.mid || []),
  ], cam);
  if (st > 0) rainFx(t, st * 0.8, 3);
  dust(t, 40 * (1 - st), [0, 400, W, 900], '255,220,170', 4);
}
function deskSet(t, d, o = {}) { // morning desk: window light from the left, wood top in perspective
  const cam = o.cam || camAt(t, d, 1, 1.06, 12);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#1A1420', '#08060A'));
      const wx = 120, wy = 220, ww = 420, wh = 620; const g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#5A6A9A'); g.addColorStop(0.6, '#F2B07A'); g.addColorStop(1, '#FFE0A8'); P(rr(wx, wy, ww, wh, 10), g, null);
      glow(wx + ww * 0.5, wy + wh * 0.85, 360, '#FFD090', 0.5); P(rr(wx, wy, ww, wh, 10), null, '#1A1218', 18); line(wx + ww / 2, wy, wx + ww / 2, wy + wh, '#1A1218', 12); line(wx, wy + wh / 2, wx + ww, wy + wh / 2, '#1A1218', 12);
      alpha(0.5, () => { for (let i = 0; i < 5; i++) P(rr(wx + 10, wy + wh - 120 + i * 0, ww - 20, 0, 0), null, null); });
      withT(840, 730, 0.75, 0, () => { P(circ(0, 0, 110), '#E9E2D2', '#120E14', 10); line(0, 0, 0, -70, '#111', 8); line(0, 0, 50, 10, '#111', 6); P(circ(0, 0, 8), M.red, null); }); } },
    { z: 0.2, draw: () => { beam(330, 840, 420, 760, 1300, 900, '255,200,140', 0.16); } },
    { z: 0.4, draw: () => { const dg = ctx.createLinearGradient(0, 960, 0, H); dg.addColorStop(0, '#5A3A20'); dg.addColorStop(1, '#160C06'); P(poly([-300, 960, 1380, 960, 1800, H + 200, -720, H + 200]), dg, null); line(-300, 962, 1380, 962, 'rgba(255,210,150,0.45)', 4);
      alpha(0.15, () => { for (let i = 0; i < 12; i++) line(-300 + i * 150, 960, -900 + i * 260, H + 200, '#0C0604', 3); });
      glow(420, 1150, 520, '#FFC890', 0.18); o.desk && o.desk(); } },
    { z: 1.05, blur: 6, draw: () => { o.fg && o.fg(); } },
  ], cam);
  dust(t, 60, [150, 300, 700, 900], '255,225,180', 5);
}

// ---------- scenes ----------
DRAW.sc1 = (t, d) => { // hook: W on the scoreboard, the shadow swells; flips to L, he sinks
  const u = lt('h1'); const kC = K('h1', 'cocky', 0.35), kL = K('h1', 'loss', 0.3), kQ = K('h1', 'quit', 0.35);
  const flip = seg(u, KW('h1', 'then') - 0.2, KW('h1', 'loss') + 0.1), isL = flip > 0.5, sink = easeOut(seg(u, KW('h1', 'loss'), KW('h1', 'quit') + 0.4));
  tunnelSet(t, d, { warm: lerp(1, 0.35, flip), cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 },
    wall: () => scoreboard(540, 360, 0.9, isL ? 'L' : 'W', isL ? '#FF5A48' : M.gold2, flip, 'FINAL'),
    mid: [{ z: 0.6, draw: () => { // long shadow toward camera + the figure
      const sh = lerp(1, 1.0 + 0.9 * kC, 1) * (1 - 0.55 * sink); alpha(0.75, () => withT(540, 1290, 1, 0, () => { ctx.scale(1, -1.6 * sh); person(0, 0, 0.9, { col: 'rgba(0,0,0,0.9)' }); }));
      if (sink < 0.5) person(540, 1290, 0.9, { col: '#060508', rim: isL ? '#8FA6D0' : M.gold2, rimA: 0.9 });
      else person(540, 1290, 0.9 * lerp(1, 0.78, sink), { sit: true, col: '#060508', rim: '#8FA6D0', rimA: 0.7 });
      if (kC > 0 && !isL) glow(540, 1000, 320, M.gold2, 0.25 * kC); } }] });
  bigText('ONE WIN?', W / 2, 650, 92, '#FFFFFF', seg(u, -0.1, 0.15) * (1 - kL)); bigText('COCKY.', W / 2, 770, 110, M.gold2, kC * (1 - kL));
  if (kL > 0) { bigText('ONE LOSS?', W / 2, 650, 92, '#FFFFFF', kL); bigText('QUIT.', W / 2, 770, 120, '#FF5A48', kQ); }
};
DRAW.sc2 = (t, d) => { // the study: the thinker unrolls two scrolls, ROME and VENICE
  const u = lt('n2'); const kT = K('n2', 'traced', 0.4), kTwo = K('n2', 'two', 0.4);
  study(t, d, { dawn: 0.3, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(-14, 14, ease(t / d)), py: 0, cy: 1250 },
    pre: [{ z: 0.4, draw: () => thinker(360, 1150, 1.15, t, M.gold2, 0.85) }],
    desk: () => { [[640, -0.06, 'ROME', EJ.red, 0], [900, 0.07, 'VENICE', EJ.teal, 0.15]].forEach(([x, r, s, c, dl]) => { const k = easeOut(seg(kTwo, dl, dl + 0.7)); if (k <= 0) return;
      withT(x, 1150, 0.62, r, () => { P(rr(-170, -90 * k, 340, 180 * k, 6), grad(-90, 90, '#EEDDB8', '#CDB282'), null); P(rr(-182, -100 * k - 10, 364, 24, 10), '#8A6A40', null); P(rr(-182, 90 * k - 14, 364, 24, 10), '#8A6A40', null); alpha(k, () => txt(s, 0, 4, 76, c, 'CrimsonText', 700)); }); glow(x, 1150, 200, c, 0.25 * k); }); } });
  bigText('MACHIAVELLI TRACED IT', W / 2, 360, 66, '#FFFFFF', seg(u, -0.05, 0.25));
  bigText('IN TWO POWERS', W / 2, 460, 84, M.gold2, kTwo);
  chipE('Discourses on Livy · Book III, Ch. 31', K('n2', 'traced', 0.4), 600);
};
DRAW.sc3 = (t, d) => { // Rome after Cannae: red field of broken spears → the gate pours out a new column (old men too)
  const u = lt('n3'); const kCan = K('n3', 'cannae', 0.4), kCr = K('n3', 'crushed', 0.3, 0.05), kBeg = K('n3', 'beg', 0.35), kArms = K('n3', 'arms', 0.4), kOld = K('n3', 'old', 0.4), kF = K('n3', 'fights', 0.35);
  const gate = seg(u, KW('n3', 'rome', 1) - 0.4, KW('n3', 'rome', 1) + 0.3), march = seg(u, KW('n3', 'arms') - 0.3, d + 0.5);
  fieldSet(t, d, { gate, clean: gate > 0.5, cam: { zoom: lerp(1.02, 1.1, ease(t / d)), px: lerp(16, -16, ease(t / d)), py: 0, cy: 1050 },
    mid: [{ z: 0.62, draw: () => {
      if (gate > 0) { // column marching out of the arch toward camera
        const rows = 6; for (let i = rows - 1; i >= 0; i--) { const p = clamp(march * 1.4 - i * 0.18); if (p <= 0) continue; const s = lerp(0.22, 0.95, p), y = lerp(990, 1300, Math.pow(p, 1.3));
          [-1, 1].forEach((side, j) => { const old = (i === 2 && j === 0) || (i === 4 && j === 1); alpha(gate * clamp(p * 4), () => soldier(540 + side * lerp(40, 230, p), y, s, t + i * 0.3 + j, { old, rim: old ? M.gold2 : '#FF9A50', rimA: old ? 0.9 * kOld + 0.3 : 0.55, ph: i + j })); }); }
      } else { // a lone legionary kneels among the wreck
        withT(360, 1260, 0.9, 0, () => person(0, 0, 1, { sit: true, col: '#070406', rim: '#FF8A50', rimA: 0.55 })); }
      if (kBeg > 0) { const k = kBeg * (1 - kArms); if (k > 0) withT(800, 1120, 0.9, 0, () => alpha(k, () => { soldier(0, 0, 0.6, 0, { col: '#0A0608', rim: '#FFFFFF', rimA: 0.5 }); line(40, -330, 40, -520, '#DDD', 6); P(rr(40, -520, 110, 70, 4), '#E8E4DA', null); crossMark(100, -480, 0.7, seg(kBeg, 0.3, 0.8)); })); } } }] });
  chipE('CANNAE · 216 BC', kCan * (1 - kCr * 0.0), 300, '#FF8A60');
  if (kCr > 0 && kBeg <= 0) { bigText('CRUSHED', W / 2, 440, 110, '#FF5A48', kCr); flash(u - KW('n3', 'crushed') + 0.05, '255,120,80', 0.3, 0.35); }
  if (kBeg > 0 && kArms <= 0) bigText('NO BEGGING', W / 2, 440, 104, '#FFFFFF', kBeg);
  if (kArms > 0 && kF <= 0) bigText('EVEN OLD MEN', W / 2, 440, 92, M.gold2, kOld);
  if (kF > 0) bigText('FIGHTS ON', W / 2, 440, 120, M.gold2, kF);
};
DRAW.sc4 = (t, d) => { // Venice 1509: lit palazzo + coins "luck = talent?" → half-defeat → quill writing begging letters, day counter
  const u = lt('n4'); const kV = K('n4', 'venice', 0.4), kLuck = K('n4', 'luck', 0.35), kTal = K('n4', 'talent', 0.35), kHalf = K('n4', 'half', 0.35), kFour = K('n4', 'four', 0.35), kBeg = K('n4', 'begging', 0.35);
  const dim = seg(u, KW('n4', 'half') - 0.2, KW('n4', 'half') + 0.8), sw = seg(u, KW('n4', 'and') - 0.15, KW('n4', 'and') + 0.25);
  if (sw < 1) lagoonSet(t, d, { lit: 1 - 0.75 * dim, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1000 },
    back: () => { if (kLuck > 0) { for (let i = 0; i < 9; i++) withT(380 + (i % 5) * 70, 360 - Math.floor(i / 5) * 40 - (1 - kLuck) * 300, 1, 0, () => alpha(kLuck * (1 - dim), () => { glow(0, 0, 50, '#FFD27A', 0.4); P(ell(0, 0, 30, 12), grad(-12, 12, '#FFE59A', '#B07A20'), '#6A4410', 2); })); } } });
  if (sw > 0) alpha(sw, () => study(t + 4, d, { dawn: 0.05, candleX: 210, cam: { zoom: lerp(1.12, 1.18, t / d), px: 0, py: 40, cy: 1250 },
    desk: () => { const n = Math.floor(lerp(0, 9, seg(u, KW('n4', 'four') - 0.2, d))); for (let i = 0; i < n; i++) letterE(560 + (i % 3) * 30, 1120 - i * 14, 0.9, -0.08 + (i % 2) * 0.1);
      for (let i = 0; i < 3; i++) { const p = ((u * 0.9 + i * 0.33) % 1); if (kBeg > 0) alpha(kBeg * (1 - p), () => letterE(700 + p * 380, 1060 - p * 520, 0.7, p * 1.4)); }
      quill(760, 1130, 0.8, t, 1); } }));
  chipE('VENICE · 1509', kV * (1 - kLuck), 300, '#7EC8C8');
  if (kLuck > 0 && kHalf <= 0) { bigText('LUCK = TALENT?', W / 2, 640, 88, M.gold2, kLuck); }
  if (kHalf > 0 && sw < 0.5) { chipE('VAILÀ · 1509 · “only a half-defeat”', kHalf, 300, '#7EC8C8'); bigText('HALF-DEFEAT', W / 2, 640, 96, '#FFFFFF', kHalf); }
  if (sw >= 0.5) { const day = Math.max(1, Math.min(4, 1 + Math.floor(seg(u, KW('n4', 'four') - 0.3, KW('n4', 'begging')) * 3.99)));
    alpha(kFour, () => { withT(W / 2, 360, 1, 0, () => { P(rr(-170, -90, 340, 180, 14), 'rgba(10,8,12,0.85)', '#7EC8C8', 3); txt('DAY ' + day, 0, 4, 96, '#FFFFFF', 'Oswald', 700); }); });
    bigText('BEGGING LETTERS', W / 2, 560, 84, '#FF8A70', kBeg); }
};
DRAW.sc5 = (t, d) => { // split: Rome stands (red) vs Venice sinks (teal) → Camillus on the ridge
  const u = lt('n5'); const kH = K('n5', 'harder', 0.35), kS = K('n5', 'stood', 0.35), kLivy = K('n5', 'livy', 0.4), kCam = K('n5', 'camillus', 0.4);
  const sw = seg(u, KW('n5', 'livy') - 0.3, KW('n5', 'livy') + 0.2);
  if (sw < 1) { const split = easeOut(seg(u, 0, 0.5));
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip();
    fieldSet(t + 6, d, { gate: 1, clean: true, cam: { zoom: 1.08, px: 200, py: 0, cy: 1050 }, mid: [{ z: 0.62, draw: () => { [[380, 1300, 0.95], [560, 1260, 0.8], [200, 1250, 0.75]].forEach(([x, y, s], i) => soldier(x + 180, y, s, t * (kS > 0 ? 1 : 0.2) + i, { rim: '#FF9A50', rimA: 0.6 + 0.3 * kS, ph: i })); } }] });
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip();
    lagoonSet(t + 6, d, { lit: 0.2, moon: false, cam: { zoom: 1.1, px: -260, py: 0, cy: 1000 }, mid: [{ z: 0.62, draw: () => person(840, 1300, 0.9, { sit: true, col: '#05060A', rim: '#7EC8C8', rimA: 0.6 }) }] });
    ctx.restore();
    line(W / 2, 0, W / 2, H * split, M.gold2, 6); glow(W / 2, 700, 300, M.gold2, 0.15);
    txt('ROME', W / 4, 260, 70, '#FF8A60', 'Oswald', 700); txt('VENICE', W * 3 / 4, 260, 70, '#7EC8C8', 'Oswald', 700);
    if (kH > 0) bigText('HARDER BLOW', W / 4, 520, 60, '#FFFFFF', kH); if (kS > 0) bigText('…AND STOOD', W / 4, 610, 60, M.gold2, kS);
    if (sw > 0) { ctx.fillStyle = `rgba(0,0,0,${sw})`; ctx.fillRect(0, 0, W, H); } }
  if (sw > 0) alpha(sw, () => { trackRidge(t, d, kCam); chipE('as Livy tells it', kLivy, 300); bigText('CAMILLUS', W / 2, 450, 120, M.gold2, kCam); });
};
function trackRidge(t, d, k) { // dawn ridge with a cloaked general (Camillus), cape in the wind
  layers([
    { z: 0.02, draw: () => dawnSkyM(t, { sx: 560, sy: 1000 }) },
    { z: 0.2, draw: () => { alps(1000, '#2A1A30', 3, 200); } },
    { z: 0.45, draw: () => { ctx.fillStyle = '#0A0608'; ctx.beginPath(); ctx.moveTo(-300, 1300); ctx.bezierCurveTo(200, 1170, 600, 1150, 1400, 1250); ctx.lineTo(1400, H + 200); ctx.lineTo(-300, H + 200); ctx.fill();
      cloak(560, 1190, 1.15, t, { rim: M.gold2, rimA: 0.6 + 0.35 * k }); } },
  ], { zoom: lerp(1.02, 1.08, t / d), px: 0, py: 0, cy: 1150 });
  alpha(0.5, () => mist(1150, t, 0.2)); dust(t, 30, [0, 600, W, 700], '255,220,170', 9);
}
DRAW.sc6 = (t, d) => { // quote card 1 over a night road: a cloaked figure walking, the same stride in exile
  const u = lt('q1');
  layers([
    { z: 0.02, draw: () => { const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#05070F'); g.addColorStop(1, '#2A2238'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1600);
      alpha(0.8, () => { for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(240,240,255,${0.3 + 0.4 * Math.sin(t * 2 + i) ** 2})`; ctx.fillRect(rnd(i * 4) * W, rnd(i * 6) * 900, 2.2, 2.2); } }); glow(540, 1080, 600, '#C9784A', 0.25); } },
    { z: 0.2, draw: () => alps(1100, '#120E1A', 7, 180) },
    { z: 0.45, draw: () => { P(rr(-400, 1100, W + 800, H, 0), grad(1100, H, '#1A1420', '#060408'), null); const rd = new Path2D(); rd.moveTo(500, 1100); rd.lineTo(580, 1100); rd.lineTo(1100, H + 200); rd.lineTo(-40, H + 200); rd.closePath(); P(rd, grad(1100, H, '#3A2A2A', '#140C0C'), null);
      const walk = (t * 0.6) % 1; cloak(lerp(560, 520, walk), lerp(1150, 1150, walk) + 220, 0.75, t * 1.6, { rim: '#FFC890', rimA: 0.7 }); } },
  ], { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1200 });
  quoteCard2('q1', 0, 'My courage came not with my dictatorship nor went with my exile.', ['— Camillus, in Discourses, Bk III, Ch. 31 (tr. Thomson)'], ['courage', 'dictatorship', 'exile'], { cy: 640, size: 72, in: -0.35 });
};
DRAW.sc7 = (t, d) => { // the wheel of Fortune turns; the figure on top stays level; quote card 2
  const u = lt('n6'); const kL = K('n6', 'lesson', 0.35); const a = t * 0.55;
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#140C18', '#050307')); glow(540, 1000, 800, '#E2B04A', 0.12); } },
    { z: 0.3, draw: () => { wheelF(540, 1560, 560, a, t); } },
    { z: 0.55, draw: () => { P(rr(450, 968, 180, 28, 8), '#2A1C10', M.gold2, 3); line(540, 996, 540, 1010, '#2A1C10', 10); person(540, 970, 0.5, { col: '#060508', rim: M.gold2, rimA: 0.95 }); glow(540, 870, 200, M.gold2, 0.22); } },
  ], { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1100 });
  dust(t, 40, [0, 300, W, 1000], '255,220,170', 12);
  if (act('n6', 0.1)) bigText("MACHIAVELLI'S LESSON", W / 2, 360, 70, M.gold2, kL);
  if (act('q2', 0.7)) quoteCard2('q2', 0, '…a great man is constantly the same through all vicissitudes of Fortune…', ['— Discourses, Bk III, Ch. 31 (tr. Thomson)'], ['constantly', 'same', 'fortune'], { cy: 480, size: 70, in: -0.45 });
};
DRAW.sc8 = (t, d) => { // twist: a small man, a big trophy, a lion-sized shadow on the wall that cracks and fades
  const u = lt('n7'); const kTw = K('n7', 'twist', 0.3), kWin = K('n7', 'win', 0.35), kCr = K('n7', 'credit', 0.35), kNev = K('n7', 'never', 0.35);
  const swell = easeOut(seg(u, KW('n7', 'win') - 0.4, KW('n7', 'credit'))), crk = seg(u, KW('n7', 'never') - 0.1, d);
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#1A1016', '#060407')); alpha(0.2, () => { for (let i = 0; i < 30; i++) P(rr(rnd(i) * W, 200 + rnd(i + 5) * 900, 100 + rnd(i + 2) * 60, 44, 6), null, '#3A2A24', 2); });
      beam(240, -100, 120, 300, 1200, 600, '255,220,160', 0.12);
      glow(600, 900, 620, '#E8A860', 0.42); glow(600, 950, 320, '#FFD8A0', 0.25);
      // the shadow on the wall: a lion that grows with the win, cracks at "never built"
      alpha(0.92 * (1 - 0.8 * crk), () => withT(470, 1180, lerp(0.75, 1.45, swell), 0, () => { lion(-60, 0, 1, t, { rim: '#4A2A1A', rimA: 0.2, f: 1 }); }));
      if (crk > 0) crack(560, 860, crk, 4, M.gold2); } },
    { z: 0.5, draw: () => { P(rr(-300, 1180, W + 600, H, 0), grad(1180, H, '#2A1A14', '#080506'), null); line(-300, 1180, W + 300, 1180, 'rgba(255,210,160,0.3)', 3);
      P(rr(700, 1000, 220, 180, 6), '#1A120E', null); trophy(810, 1000, 0.62, 1 - 0.6 * crk);
      person(420, 1250, 0.75, { col: '#060407', rim: M.gold2, rimA: 0.7 }); glow(240, 1000, 400, '#FFC890', 0.15); } },
  ], { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(10, -10, t / d), py: 0, cy: 1100 });
  dust(t, 40, [0, 300, W, 900], '255,225,180', 13);
  inEssE(kTw * (1 - kWin * 0));
  if (kTw > 0 && kWin <= 0) bigText('THE TWIST', W / 2, 450, 100, '#FFFFFF', kTw);
  if (kWin > 0 && kCr <= 0) { bigText('THE FALL STARTS', W / 2, 430, 80, '#FFFFFF', kWin); bigText('IN THE WIN', W / 2, 530, 96, M.gold2, kWin); }
  if (kCr > 0) { bigText('STRENGTHS', W / 2, 430, 92, M.gold2, kCr); bigText('YOU NEVER BUILT', W / 2, 530, 80, '#FF6A50', kNev); }
};
DRAW.sc9 = (t, d) => { // striker: 2-0 celebration → empty practice cones → penalty off the post → kneels: quit?
  const u = lt('n8'); const kSc = K('n8', 'scores', 0.35), kSk = K('n8', 'skips', 0.35), kMis = K('n8', 'misses', 0.35), kQ = K('n8', 'quit', 0.35);
  const ph = u < KW('n8', 'skips') - 0.2 ? 0 : u < KW('n8', 'then') - 0.15 ? 1 : 2;
  const kick = seg(u, KW('n8', 'penalty') - 0.3, KW('n8', 'penalty') + 0.5);
  pitchSet(t, d, { sun: ph === 1 ? 1 : 0, sunX: 320, lights: ph === 1 ? 0 : 1, clock: ph === 0 ? '2 - 0' : ph === 1 ? '07:00' : 'PEN', cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => {
      if (ph === 0) { person(500, 1270, 1.0, { col: '#060508', rim: M.gold2, rimA: 0.9 }); const up = back(kSc); withT(500, 1270, 1, 0, () => { line(-70, -360, -150, -360 - 160 * up, '#060508', 26); line(70, -360, 150, -360 - 160 * up, '#060508', 26); }); confettiE(t, kSc); }
      else if (ph === 1) { [[260, 1180], [420, 1160], [580, 1170], [740, 1150], [900, 1170]].forEach(([x, y]) => cone2(x, y, 1.3)); crossMark(540, 1000, 1.2, seg(u, KW('n8', 'practice') - 0.1, KW('n8', 'practice') + 0.3)); }
      else { withT(890, 920, 0.5, 0, () => {}); const bx = lerp(560, 760, easeOut(kick)), by = lerp(1240, 900, easeOut(kick)) + (kick > 0.85 ? (kick - 0.85) * 600 : 0); fball(kick > 0.85 ? bx - (kick - 0.85) * 900 : bx, by, 34, u * 6);
        if (kick > 0.82) flash(u - KW('n8', 'penalty') - 0.25, '255,255,255', 0.2, 0.3);
        if (kQ > 0.05 || u > KW('n8', 'wants') - 0.2) person(420, 1280, 0.85, { sit: true, col: '#060508', rim: '#8FA6D0', rimA: 0.7 }); else person(420, 1280, 0.95, { col: '#060508', rim: '#FFFFFF', rimA: 0.6 }); } } }] });
  chipE('A STRIKER', K('n8', 'striker', 0.3) * (1 - kSc), 300);
  if (ph === 0) bigText('SCORES TWICE', W / 2, 430, 96, M.gold2, kSc);
  if (ph === 1) bigText('SKIPS PRACTICE', W / 2, 430, 96, '#FFFFFF', kSk);
  if (ph === 2) { bigText('MISSES ONE', W / 2, 430, 96, '#FFFFFF', kMis * (1 - kQ)); if (kQ > 0) bigText('QUIT?', W / 2, 430, 140, '#FF5A48', kQ); }
};
function confettiE(t, k) { if (k <= 0) return; for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = (rnd(i * 3) * 600 + t * (120 + rnd(i * 5) * 160)) % 1200; alpha(k * 0.85, () => withT(x, y, 1, t * 3 + i, () => P(rr(-8, -4, 16, 8, 2), i % 3 ? M.gold2 : '#FFFFFF', null))); } }
DRAW.sc10 = (t, d) => { // the fix: train on calm days; the storm rolls in and the runner keeps the same stride
  const u = lt('n9'); const kFix = K('n9', 'fix', 0.35), kCalm = K('n9', 'calm', 0.35), kHard = K('n9', 'hard', 0.35), kR = K('n9', 'ready', 0.35);
  const st = seg(u, KW('n9', 'so') - 0.3, KW('n9', 'hard') + 0.4);
  trackSet(t, d, { storm: st, cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => { runner(lerp(330, 650, ease(t / d)), 1290, 0.95, t, { rim: st > 0.5 ? M.gold2 : '#FFC890', speed: 1.6 }); if (kR > 0) glow(500, 1050, 300, M.gold2, 0.3 * kR); } }] });
  inEssE(kFix * (1 - kHard));
  if (kCalm > 0 && kHard <= 0) { bigText('TRAIN ON', W / 2, 420, 80, '#FFFFFF', kCalm); bigText('THE CALM DAYS', W / 2, 520, 92, M.gold2, kCalm); }
  if (kHard > 0) { bigText('THE HARD DAY', W / 2, 420, 84, '#FFFFFF', kHard); bigText('FINDS YOU READY', W / 2, 530, 80, M.gold2, kR); }
};
DRAW.sc11 = (t, d) => { // action: phone face-down (marks / sales / likes buzz); notebook: usual work, ticked first
  const u = lt('n10'); const kT = K('n10', 'today', 0.3), kSc = K('n10', 'score', 0.35), kM = K('n10', 'marks', 0.3), kS = K('n10', 'sales', 0.3), kLk = K('n10', 'likes', 0.3), kU = K('n10', 'usual', 0.35), kF = K('n10', 'first', 0.35);
  const flipDown = seg(u, KW('n10', 'do') - 0.3, KW('n10', 'do') + 0.2), tk = seg(u, KW('n10', 'work') - 0.1, KW('n10', 'first') + 0.5);
  deskSet(t, d, { cam: { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1150 },
    desk: () => { // notebook left, phone right
      withT(360, 1090, 0.9, -0.06, () => { P(rr(-230, -150, 460, 300, 10), '#EDE4D0', '#2A1C10', 4); for (let i = 0; i < 6; i++) line(-200, -100 + i * 44, 200, -100 + i * 44, 'rgba(90,110,160,0.35)', 2);
        alpha(kU, () => { P(rr(-190, -78, 44, 44, 6), null, '#2A1C10', 4); txt('USUAL WORK', -130, -54, 44, '#24170C', 'Kalam', 700, 'left'); }); tick(-168, -66, 0.9, tk, '#1E8A50'); });
      withT(800, 1080, 0.85, 0.08, () => { const s = Math.abs(Math.cos(flipDown * Math.PI)); ctx.save(); ctx.scale(1, Math.max(0.05, s)); const down = flipDown > 0.5;
        P(rr(-90, -170, 180, 340, 26), down ? '#0A0A0E' : '#141822', '#3A3A44', 4); if (!down) { P(rr(-76, -150, 152, 300, 16), '#1A2A3A', null); glow(0, 0, 200, '#8FB4FF', 0.3 + 0.15 * Math.sin(t * 8) * kSc); } ctx.restore(); }); } });
  [[600, 860, 'MARKS', kM], [800, 760, 'SALES', kS], [980, 880, 'LIKES', kLk]].forEach(([x, y, s, k]) => chipAt2(s, x - 60, y, k * (1 - flipDown), '#8FB4FF'));
  bigText('TODAY', W / 2, 330, 104, M.gold2, kT * (1 - kU));
  if (kSc > 0 && kU <= 0) bigText('BEFORE ANY SCORE…', W / 2, 460, 70, '#FFFFFF', kSc);
  if (kU > 0) { bigText('USUAL WORK', W / 2, 360, 96, '#FFFFFF', kU); bigText('FIRST', W / 2, 480, 120, M.gold2, kF); }
};
DRAW.sc12 = (t, d) => { // comment question: scoreboard showing MOOD, flipping W/L
  const u = lt('n11'); const f = (t * 0.9) % 1;
  tunnelSet(t + 3, d, { warm: 0.7, cam: { zoom: 1.06, px: 0, py: 0, cy: 1100 }, wall: () => scoreboard(540, 360, 0.9, Math.floor(t * 0.9) % 2 ? 'L' : 'W', Math.floor(t * 0.9) % 2 ? '#FF5A48' : M.gold2, seg(f, 0.8, 1), 'MOOD'),
    mid: [{ z: 0.6, draw: () => person(540, 1290, 0.9, { col: '#060508', rim: M.gold2, rimA: 0.8 }) }] });
  bigText('WHICH SCORE DECIDES', W / 2, 660, 70, '#FFFFFF', seg(u, -0.05, 0.2));
  bigText('YOUR MOOD?', W / 2, 770, 100, M.gold2, K('n11', 'mood', 0.3));
  const kc = back(seg(u, KW('n11', 'tell') - 0.2, KW('n11', 'tell') + 0.3)); if (kc > 0) withT(230, 960, kc * 0.8, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card over the wheel at dawn
  layers([{ z: 0.02, draw: () => { fullFill(grad(0, H, '#1A1020', '#050307')); glow(540, 1200, 800, '#F2A35E', 0.2); } }, { z: 0.3, draw: () => wheelF(540, 1400, 560, t * 0.5 + 3, t) }], { zoom: 1.05, px: 0, py: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(3,3,8,0.55)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 620, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 880, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1010, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('same mind, every morning', W / 2, 1100, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1520, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#1A0E18', '#050307')); glow(540, 1150, 800, '#F2A35E', 0.22); } },
    { z: 0.3, draw: () => { wheelF(540, 1430, 600, 0.6, 1); } },
    { z: 0.55, draw: () => { P(rr(420, 800, 240, 34, 8), '#2A1C10', M.gold2, 3); line(540, 834, 540, 870, '#2A1C10', 12); person(540, 802, 0.8, { col: '#060508', rim: M.gold2, rimA: 0.95 }); glow(540, 650, 260, M.gold2, 0.25); } },
  ], { zoom: 1.0, px: 0, py: 0, cy: 1100 });
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, W, 420);
  vign(0.5);
  bigText('SAME MIND', W / 2, 220, 136, '#FFFFFF', 1);
  bigText('WIN OR LOSE', W / 2, 360, 112, M.gold2, 1);
  withT(W / 2, 1720, 1, 0, () => { ctx.font = '700 52px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 64; P(rr(-w / 2, -40, w, 80, 40), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 52, '#FFFFFF', 'Oswald', 700); });
  const Lg = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
