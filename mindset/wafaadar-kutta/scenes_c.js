// ===== "He Faked a Lost Camel... Then Found His Own" — Rumi's Voice (Masnavi Book II, the camel-seeker, tr. Nicholson 1926)
// Morning Short. New for this episode: a dawn desert of rose and amber dunes; stylised dromedaries (walking / grazing);
// robed travellers with staffs; clue-givers whose pointing arrows cross out; a doubled trail of footprints; an acacia
// oasis where the pretender finds his own camel; a city run club at dawn with frosty breath; a fork in the dunes where
// the two seekers part; a sun that fills like a 20-minute timer.
const CM = { ink: '#07040A', rose: '#E58A6E', amber: '#F6B55A', gold: '#F6D27A', gold2: '#C9962E', teal: '#3FA7A8', teal2: '#7FE0DC', parch: '#EADBB8', red: '#E2503A', sand1: '#5A2A2E', sand2: '#3A1820', sand3: '#1E0C14' };
function wk(id, s) { const ws = LINES[id].words; for (let k = 0; k < ws.length; k++) if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(s)) return k; return 0; }
function kw(id, s, pre = 0.1, d = 0.35) { return kin(id, wk(id, s), pre, d); }
function wts(id, s) { return wt(id, wk(id, s)); }
function kout(id, s) { return 1 - seg(lt(id), wts(id, s) - 0.32, wts(id, s) - 0.12); }

// ---------- dromedary, feet at (0,0), facing right; o.walk phase, o.graze 0..1 (head lowers to browse), o.rim, o.ghost (dashed outline only)
function camel(x, y, s, t, o = {}) {
  const ph = o.walk ?? 0, gz = o.graze || 0, col = o.col || CM.ink, gh = o.ghost;
  withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1);
    const bob = Math.abs(Math.sin(ph)) * 6; ctx.translate(0, -bob);
    const draw = (p) => { if (gh) { ctx.save(); ctx.setLineDash([16, 12]); P(p, null, gh, 5); ctx.restore(); } else P(p, col, null); };
    const body = new Path2D();
    body.moveTo(-178, -300); body.bezierCurveTo(-182, -340, -160, -372, -120, -380); body.bezierCurveTo(-80, -470, 10, -490, 60, -430);
    body.bezierCurveTo(90, -395, 130, -385, 160, -360); body.bezierCurveTo(185, -340, 182, -290, 160, -268); body.bezierCurveTo(80, -238, -60, -232, -140, -250); body.bezierCurveTo(-170, -258, -180, -276, -178, -300); body.closePath();
    // legs: tapered thigh polygon + slim lower leg + foot pad
    const leg = (hx, p, back, near) => { const sw = Math.sin(p) * 30, lift = Math.max(0, Math.sin(p + 1.4)) * 20;
      const kx = hx + sw * 0.45 + (back ? -14 : 6), ky = -128 - lift * 0.5, fx = hx + sw, fy = bob - lift;
      const a = gh ? 1 : (near ? 1 : 0.8);
      ctx.save(); ctx.globalAlpha *= a;
      if (gh) { ctx.setLineDash([16, 12]); ctx.strokeStyle = gh; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, -270); ctx.lineTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke(); }
      else { P(poly([hx - (back ? 34 : 24), -290, hx + (back ? 30 : 24), -290, kx + 10, ky, kx - 10, ky]), col, null);
        ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy - 6); ctx.stroke(); P(circ(kx, ky, 12), col, null); P(ell(fx + 8, fy - 4, 22, 9), col, null); }
      ctx.restore(); };
    leg(-118, ph + Math.PI, true, false); leg(118, ph, false, false);
    draw(body);
    // tail
    ctx.save(); ctx.strokeStyle = gh || col; ctx.lineWidth = gh ? 5 : 9; ctx.lineCap = 'round'; if (gh) ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(-176, -320); ctx.quadraticCurveTo(-196 + Math.sin(t * 2) * 6, -270, -186, -215); ctx.stroke(); ctx.restore();
    // neck + head: pivot at the chest (150,-330); graze lowers it towards leaves / ground
    const na = lerp(-0.12, 0.85, gz) + Math.sin(t * 1.3) * 0.025;
    withT(150, -330, 1, na, () => {
      const n = new Path2D(); n.moveTo(-10, -32); n.bezierCurveTo(60, -24, 100, -40, 128, -112); n.lineTo(150, -168); n.lineTo(186, -152); n.bezierCurveTo(168, -96, 140, -20, 100, 14); n.bezierCurveTo(70, 34, 30, 40, 0, 40); n.closePath();
      const h = new Path2D(); h.ellipse(176, -172, 52, 28, 0.18, 0, 6.283); const mz = new Path2D(); mz.ellipse(222, -158, 30, 20, 0.3, 0, 6.283);
      draw(n); draw(h); draw(mz); if (!gh) { P(poly([148, -190, 140, -214, 160, -194]), col, null); }
      if (o.rim && !gh) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(176, -172, 52, 28, 0.18, -2.4, -0.4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6, -32); ctx.bezierCurveTo(60, -24, 100, -40, 128, -112); ctx.stroke(); ctx.restore(); }
    });
    leg(-96, ph, true, true); leg(140, ph + Math.PI, false, true);
    if (o.rim && !gh) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.8; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-120, -382); ctx.bezierCurveTo(-80, -472, 10, -492, 60, -432); ctx.bezierCurveTo(90, -397, 130, -387, 160, -362); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- robed traveller with head-wrap and staff, feet at (0,0), facing right; o.walk phase, o.run, o.point (arm angle), o.rim
function traveller(x, y, s, t, o = {}) {
  const ph = o.walk ?? 0, col = o.col || CM.ink, run = o.run || 0;
  withT(x, y, s, (o.lean || 0) + run * 0.12, () => { ctx.scale(o.f || 1, 1);
    const bob = Math.abs(Math.sin(ph)) * (6 + run * 10); ctx.translate(0, -bob);
    // legs under the robe
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 22;
    [[ph, -10], [ph + Math.PI, 12]].forEach(([p, ox]) => { const sw = Math.sin(p) * (30 + run * 40); ctx.beginPath(); ctx.moveTo(ox, -150); ctx.lineTo(ox + sw, bob - Math.max(0, Math.cos(p)) * 14 * run); ctx.stroke(); });
    ctx.restore();
    const hem = Math.sin(ph * 2) * 8;
    const robe = new Path2D(); robe.moveTo(-50, -400); robe.bezierCurveTo(-70, -300, -96, -190, -104 - hem, -110); robe.lineTo(100 + hem, -116); robe.bezierCurveTo(90, -200, 70, -300, 52, -400); robe.quadraticCurveTo(0, -425, -50, -400); robe.closePath();
    P(robe, col, null);
    P(rr(-14, -440, 28, 44, 8), col, null); P(ell(4, -468, 34, 40), col, null);
    P(ell(-4, -496, 42, 22, -0.1), col, null); P(poly([-40, -490, -70, -440, -52, -436, -26, -482]), col, null); // head-wrap + tail
    // arms: back arm holds staff, front arm points if o.point
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 24;
    const sa = Math.sin(ph) * 0.3;
    ctx.beginPath(); ctx.moveTo(-30, -380); ctx.lineTo(-58 + sa * 40, -270); ctx.stroke();
    if (o.staff !== false) { ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-70 + sa * 40, -470); ctx.lineTo(-40 + sa * 40, -10); ctx.stroke(); ctx.lineWidth = 24; }
    if (o.point != null) { const a = o.point; ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(30 + Math.cos(a) * 150, -380 + Math.sin(a) * 150); ctx.stroke(); }
    else if (o.cup) { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(80, -300); ctx.lineTo(70, -430); ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(30, -380); ctx.lineTo(50 - sa * 40, -270); ctx.stroke(); }
    ctx.restore();
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(52, -400); ctx.bezierCurveTo(70, -300, 90, -200, 100 + hem, -116); ctx.stroke(); ctx.beginPath(); ctx.ellipse(4, -468, 34, 40, 0, -1.3, 1.2); ctx.stroke(); ctx.restore(); }
  });
}
// ---------- modern runner silhouette, feet at (0,0), facing right; ph phase, o.breath frosty puff, o.rim
function runner(x, y, s, t, ph, o = {}) {
  const col = o.col || CM.ink;
  withT(x, y, s, 0.12, () => { ctx.scale(o.f || 1, 1);
    const bob = Math.abs(Math.sin(ph)) * 16; ctx.translate(0, -bob);
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const limb = (ax, ay, a1, l1, a2, l2, w) => { const kx = ax + Math.sin(a1) * l1, ky = ay + Math.cos(a1) * l1; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(kx, ky); ctx.lineTo(kx + Math.sin(a1 + a2) * l2, ky + Math.cos(a1 + a2) * l2); ctx.stroke(); };
    limb(0, -230, Math.sin(ph + Math.PI) * 0.7, 120, -0.2 - Math.max(0, Math.sin(ph)) * 1.2, 120, 26);
    limb(0, -400, Math.sin(ph) * 0.9, 85, 1.4, 80, 20);
    P(new Path2D('M-34 -410 Q0 -430 34 -410 L30 -232 L-30 -232 Z'), col, null);
    limb(0, -230, Math.sin(ph) * 0.7, 120, -0.2 - Math.max(0, Math.sin(ph + Math.PI)) * 1.2, 120, 28);
    limb(0, -400, Math.sin(ph + Math.PI) * 0.9, 85, 1.4, 80, 22);
    ctx.restore();
    P(rr(-13, -450, 26, 40, 8), col, null); P(ell(6, -476, 32, 38), col, null);
    if (o.cap) P(new Path2D('M-26 -496 Q6 -526 38 -500 L62 -494 L36 -486 Z'), col, null);
    if (o.rim) { ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = o.rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(6, -476, 32, 38, 0, -1.4, 1.3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(34, -410); ctx.lineTo(30, -232); ctx.stroke(); ctx.restore(); }
    if (o.breath) { for (let i = 0; i < 3; i++) { const k = (t * 1.2 + i / 3) % 1; alpha((1 - k) * 0.35 * o.breath, () => P(circ(50 + k * 90, -470 - k * 30, 14 + k * 30), '#F4F0FF', null)); } }
  });
}
function footprints(pts, k, col = 'rgba(20,8,12,0.55)', s = 1, off = 0) { const n = Math.floor(pts.length * clamp(k)); for (let i = 0; i < n; i++) { const [x, y, a] = pts[i]; withT(x, y + ((i % 2) ? 10 : -10) * s + off, s, a, () => P(ell(0, 0, 16, 7), col, null)); } }
function trail(x0, y0, x1, y1, n, bend = 0) { const pts = []; for (let i = 0; i < n; i++) { const u = i / (n - 1); const x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * bend; const s = lerp(0.5, 1.2, u); pts.push([x, y, Math.atan2(y1 - y0, x1 - x0) * 0.2, s]); } return pts; }
function acacia2(x, y, s, col = CM.ink, rim = null) { withT(x, y, s, 0, () => {
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, -160, 20, -300); ctx.stroke(); ctx.lineWidth = 14;
  [[20, -300, -160, -380], [20, -300, 180, -390], [10, -220, -120, -300], [14, -240, 150, -320]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 40, c, d); ctx.stroke(); }); ctx.restore();
  const cr = new Path2D(); cr.ellipse(10, -400, 300, 60, 0, 0, 6.283); P(cr, col, null); P(ell(-120, -380, 120, 40), col, null); P(ell(150, -385, 130, 42), col, null);
  if (rim) { ctx.save(); ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.ellipse(10, -400, 300, 60, 0, 3.4, 6.1); ctx.stroke(); ctx.restore(); } }); }
function pool(x, y, w, t) { const g = ctx.createLinearGradient(0, y - 30, 0, y + 30); g.addColorStop(0, 'rgba(255,200,140,0.75)'); g.addColorStop(1, 'rgba(90,60,90,0.8)'); P(ell(x, y, w, 34), g, null); alpha(0.5, () => { for (let i = 0; i < 4; i++) line(x - w * 0.6 + i * 40 + Math.sin(t + i) * 10, y - 6 + i * 6, x - w * 0.3 + i * 50, y - 6 + i * 6, '#FFE6C0', 3); }); }
// ---------- dawn desert set: rose/amber dunes, low sun, haze, sand drift
function dawnDesert(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.08, 24);
  layers([
    { z: 0.02, draw: () => dawnSky(t, { sx: o.sx ?? 760, sy: o.sy ?? 1120, k: o.k ?? 0.9, sr: o.sr ?? 0.9 }) },
    { z: 0.15, haze: 0.05, draw: () => { dunes(1150, 50, '#6A3040', 1.3, 'rgba(255,190,150,0.45)'); o.far && o.far(); } },
    { z: 0.3, draw: () => { dunes(1290, 80, CM.sand1, 2.6, 'rgba(255,170,120,0.5)'); o.mid0 && o.mid0(); } },
    ...(o.mid || []),
    { z: 0.6, draw: () => { dunes(1520, 70, CM.sand2, 4.4, 'rgba(255,200,140,0.45)'); ctx.save(); ctx.clip(dunePath(1520, 70, 4.4)); ripples(1560, 12, 'rgba(255,190,150,0.10)'); ctx.restore(); o.near && o.near(); } },
    ...(o.extra || []),
    { z: 1.1, blur: 7, draw: () => { P(dunePath(1880, 60, 7.7), CM.sand3, null); for (let i = 0; i < 4; i++) reedStalk(40 + i * 40, 2000, 300 + rnd(i) * 160, t, i, '#0A0406', 'rgba(246,180,120,0.25)', 0); } },
  ], cam);
  // drifting sand
  alpha(0.5, () => { for (let i = 0; i < 40; i++) { const x = ((rnd(i) * W + t * (60 + rnd(i * 3) * 80)) % (W + 200)) - 100, y = 1250 + rnd(i * 5) * 600; ctx.fillStyle = 'rgba(255,210,170,0.35)'; ctx.fillRect(x, y, 3 + rnd(i) * 4, 1.6); } });
  dust(t, 45, [0, 400, W, 1100], '255,214,170', o.seed || 5);
}
function arrowSign(x, y, a, k, wrong = 0, s = 1) { if (k <= 0) return; withT(x, y, s * easeOut(k), a, () => { P(poly([0, -14, 90, -14, 90, -34, 140, 0, 90, 34, 90, 14, 0, 14]), CM.gold, 'rgba(0,0,0,0.6)', 3);
  if (wrong > 0) alpha(wrong, () => { ctx.save(); ctx.strokeStyle = CM.red; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(40, -40); ctx.lineTo(110, 40); ctx.moveTo(110, -40); ctx.lineTo(40, 40); ctx.stroke(); ctx.restore(); }); }); }
function sunTimer(x, y, r, k, t) { glow(x, y, r * 3, '#FFB45A', 0.35); P(circ(x, y, r), 'rgba(40,16,24,0.85)', CM.gold, 6);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 10, -Math.PI / 2, -Math.PI / 2 + 6.283 * k); ctx.closePath(); ctx.fillStyle = grad(y - r, y + r, '#FFE3A0', '#F08A4E'); ctx.fill(); ctx.restore();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.cos(a) * (r + 16), y + Math.sin(a) * (r + 16), x + Math.cos(a) * (r + 34), y + Math.sin(a) * (r + 34), CM.gold, 5); }
  txt(Math.round(20 * k) + ' MIN', x, y + 6, r * 0.36, '#FFFFFF', 'Oswald', 700); }
function cityDawn(t, d, o = {}) { // run club: river path, low skyline, lamp posts, frosty dawn
  const cam = o.cam || camAt(t, d, 1, 1.06, 30);
  layers([
    { z: 0.02, draw: () => dawnSky(t, { sx: 300, sy: 1000, k: 0.8, sr: 0.8 }) },
    { z: 0.2, haze: 0.06, draw: () => { ctx.fillStyle = '#2A1830'; for (let i = 0; i < 14; i++) { const x = -150 + i * 100, h = 150 + rnd(i + 7) * 330; ctx.fillRect(x, 1080 - h, 86, h + 30); for (let w = 0; w < 6; w++) if (rnd(i * 9 + w) > 0.55) { ctx.fillStyle = 'rgba(255,200,130,0.55)'; ctx.fillRect(x + 14 + (w % 2) * 34, 1080 - h + 30 + Math.floor(w / 2) * 50, 16, 22); ctx.fillStyle = '#2A1830'; } } P(rr(-200, 1080, W + 400, 120, 0), '#20122A', null); } },
    { z: 0.35, draw: () => { const g = ctx.createLinearGradient(0, 1160, 0, 1330); g.addColorStop(0, 'rgba(240,150,110,0.55)'); g.addColorStop(1, 'rgba(40,20,50,0.9)'); ctx.fillStyle = g; ctx.fillRect(-200, 1160, W + 400, 170); for (let i = 0; i < 5; i++) alpha(0.4, () => line(100 + i * 200 + Math.sin(t + i) * 20, 1200 + i * 22, 220 + i * 200, 1200 + i * 22, '#FFD8B0', 3)); } },
    { z: 0.6, draw: () => { P(rr(-300, 1330, W + 600, 900, 0), grad(1330, H, '#2A1620', '#0A0408'), null); alpha(0.35, () => line(-300, 1335, W + 300, 1335, '#FFC8A0', 3));
      for (let i = 0; i < 4; i++) { const x = 80 + i * 330; ctx.save(); ctx.strokeStyle = '#0A0408'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, 1340); ctx.lineTo(x, 900); ctx.lineTo(x + 50, 890); ctx.stroke(); ctx.restore(); glow(x + 50, 905, 120, '#FFD08A', 0.45); P(ell(x + 50, 905, 18, 10), '#FFE2B0', null); }
      o.near && o.near(); } },
    { z: 1.1, blur: 8, draw: () => { P(ell(60, H + 60, 260, 200), '#050204', null); P(ell(W - 30, H + 80, 280, 200), '#050204', null); } },
  ], cam);
  dust(t, 40, [0, 500, W, 900], '230,230,255', 9);
}

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK — dawn dunes; a robed man shades his eyes; a dotted ghost camel hovers; "HE 'LOST' A CAMEL?"
  const u = lt('h1'); const kq = kw('h1', 'so', 0.1, 0.4);
  dawnDesert(t, d, { sx: 820, sy: 1150, cam: { zoom: lerp(1.08, 1.0, ease(t / d)), px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.45, draw: () => { const k = easeOut(seg(u, 0.2, 1.0)); camel(700, 1330, 0.9, t, { ghost: `rgba(255,226,160,${0.85 * k})`, walk: 0 }); if (kq > 0) txt('?', 700, 820, 150 * back(kq), CM.gold, 'Montserrat', 900); } }],
    near: () => traveller(300, 1620, 1.25, t, { walk: 0, cup: 1, rim: CM.amber, rimA: 0.9 }) });
  bigText("HE 'LOST' A CAMEL?", W / 2, 330, 96, '#FFFFFF', seg(u, 0.0, 0.25));
  bigText('SO WHY DID HE FIND ONE?', W / 2, 460, 64, CM.gold, kq);
  flash(t, '255,230,200', 0.2, 0.35);
};
DRAW.sc2 = (t, d) => { // the real seeker asks around; three clue-givers point three ways; each arrow gets crossed out
  const u = lt('n2'); const kc = seg(u, wts('n2', 'clues') - 0.2, wts('n2', 'wrong') + 0.2); const kx = kw('n2', 'wrong', 0.1, 0.3);
  dawnDesert(t, d, { sx: 540, sy: 1050, cam: camAt(t, d, 1.0, 1.07, 20),
    mid: [{ z: 0.45, draw: () => { [[180, -1.2], [540, -0.2], [880, -2.4]].forEach(([x, a], i) => { const k = clamp(kc * 3 - i); traveller(x, 1300, 0.62, t, { point: a, staff: false, f: i === 2 ? -1 : 1, rim: CM.rose, rimA: 0.6 }); arrowSign(x + (i === 2 ? -60 : 60), 940, i === 0 ? -0.5 : (i === 1 ? 0.2 : Math.PI + 0.5), k, kx); }); } }],
    near: () => { traveller(560, 1700, 1.3, t, { walk: t * 2, rim: CM.gold, rimA: 0.9 }); } });
  chipAt('Rumi · Masnavi, Book II', 300, seg(u, 0.05, 0.35) * (1 - seg(u, wts('n2', 'one') - 0.2, wts('n2', 'one'))), CM.teal);
  bigText('HE REALLY LOST IT', W / 2, 300, 84, '#FFFFFF', kw('n2', 'one', 0.1, 0.3) * kout('n2', 'wrong'));
  bigText('WRONG CLUES', W / 2, 300, 104, CM.red, kx);
};
DRAW.sc3 = (t, d) => { // a second man runs up: "ME TOO!"; his thought: half a camel and a coin
  const u = lt('n3'); const kb = kw('n3', "i've", 0.15, 0.35); const kl = kw('n3', 'lie', 0.1, 0.3); const ks = kw('n3', 'share', 0.1, 0.4);
  const arr = easeOut(seg(u, 0, 1.2));
  dawnDesert(t, d, { sx: 300, sy: 1100, cam: { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1400 },
    near: () => { traveller(330, 1660, 1.2, t, { walk: 0, rim: CM.gold, rimA: 0.85 }); traveller(lerp(1200, 760, arr), 1670, 1.2, t, { walk: t * 9 * (1 - arr), run: 1 - arr, f: -1, rim: CM.teal2, rimA: 0.85 }); } });
  sayBubble(760, 860, kb * kout('n3', 'it'), 'ME TOO!', CM.gold, 64);
  if (ks > 0) withT(760, 860, back(ks), 0, () => { const b = new Path2D(); b.ellipse(0, 0, 230, 150, 0, 0, 6.283); P(b, 'rgba(14,10,8,0.85)', CM.teal2, 4); [[-60, 190], [-30, 220]].forEach(([dy, dx], i) => P(circ(120 + i * 30, 160 + i * 34, 16 - i * 5), 'rgba(14,10,8,0.85)', CM.teal2, 3));
    ctx.save(); ctx.beginPath(); ctx.rect(-170, -140, 140, 260); ctx.clip(); camel(-20, 90, 0.42, t, { col: CM.gold }); ctx.restore(); ctx.save(); ctx.setLineDash([10, 8]); line(-30, -110, -30, 100, CM.gold, 4); ctx.restore(); withT(110, 0, Math.max(0.1, Math.abs(Math.cos(t * 2))), 0, () => { glow(0, 0, 90, '#E2B04A', 0.4); P(circ(0, 0, 52), grad(-52, 52, '#FBE19A', '#B07A20'), '#5A3A10', 5); }); });
  bigText("IT'S A LIE...", W / 2, 300, 90, '#FFFFFF', kl * kout('n3', 'or'));
  bigText('...OR SO HE THINKS', W / 2, 300, 80, CM.gold, kw('n3', 'or', 0.1, 0.3) * kout('n3', 'share'));
  bigText('A SHARE OF THIS ONE', W / 2, 300, 80, CM.gold, ks);
};
DRAW.sc4 = (t, d) => { // tracking shot: both run across the dunes; the copier's echo bubbles; doubled footprints
  const u = lt('n4'); const kr = seg(u, wts('n4', 'wherever') - 0.3, d);
  const cam = { zoom: 1.04, px: lerp(-60, 60, t / d), py: 0, cy: 1300 };
  dawnDesert(t, d, { sx: 900, sy: 1000, cam,
    mid: [{ z: 0.62, draw: () => { const pts = trail(-100, 1700, 1200, 1700, 26, 0).map(p => [p[0] - (t * 120) % 90, p[1], 0]); footprints(pts, 1, 'rgba(25,8,14,0.5)', 1); footprints(pts.map(p => [p[0] + 30, p[1] + 26, 0]), 1, 'rgba(25,8,14,0.4)', 0.9); } }],
    near: () => { const run = 0.3 + 0.7 * ease(kr); traveller(640, 1660, 1.15, t, { walk: t * (5 + 6 * run), run, rim: CM.gold, rimA: 0.85 }); traveller(330, 1690, 1.15, t, { walk: t * (5 + 6 * run) + 0.6, run, rim: CM.teal2, rimA: 0.85 }); } });
  const k1 = kw('n4', 'copies', 0.15, 0.3); const k2 = kw('n4', 'every', 0.1, 0.3);
  sayBubble(700, 780, k1 * kout('n4', 'wherever'), 'THAT CLUE IS WRONG!', CM.gold, 44); sayBubble(380, 900, k2 * kout('n4', 'wherever'), '...WRONG!', CM.teal2, 44);
  bigText('HE COPIES EVERY WORD', W / 2, 300, 76, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n4', 'wherever'));
  bigText('WHEREVER HE RUNS...', W / 2, 300, 84, CM.gold, kw('n4', 'wherever', 0.1, 0.3));
};
DRAW.sc5 = (t, d) => { // the pretender stops: an acacia oasis at sunrise — a camel grazing; HIS OWN
  const u = lt('n5'); const ko = kw('n5', 'his', 0.1, 0.5); const kf = kw('n5', 'forgotten', 0.1, 0.4);
  dawnDesert(t, d, { sx: 700, sy: 1050, k: 0.9 + ko * 0.4, cam: { zoom: lerp(1.0, 1.12, ease(t / d)), px: lerp(0, 40, ease(t / d)), py: 0, cy: 1250 },
    mid: [{ z: 0.45, draw: () => { acacia2(760, 1360, 1.0, '#140810', 'rgba(255,200,140,0.8)'); pool(620, 1400, 200, t); glow(700, 1200, 400, '#FFD08A', 0.3 * ko);
      camel(660, 1395, 0.78, t, { graze: 1 - kf * 0.6, rim: CM.gold, rimA: 0.4 + 0.5 * ko }); } }],
    near: () => { traveller(240, 1700, 1.2, t, { walk: 0, point: -0.25, staff: false, rim: CM.teal2, rimA: 0.9 }); } });
  bigText('A CAMEL...', W / 2, 300, 92, '#FFFFFF', kw('n5', 'sees', 0.1, 0.3) * kout('n5', 'his'));
  bigText('HIS OWN', W / 2, 300, 130, CM.gold, ko * kout('n5', 'forgotten'));
  bigText('FORGOTTEN', W / 2, 300, 110, CM.gold, kf);
};
DRAW.sc6 = (t, d) => { // QUOTE CARD 1 — at the oasis, the camel raises its head
  const u = lt('q1');
  dawnDesert(t, d, { sx: 700, sy: 1050, k: 1.25, cam: { zoom: lerp(1.12, 1.16, ease(t / d)), px: 40, py: 0, cy: 1250 },
    mid: [{ z: 0.45, draw: () => { acacia2(760, 1360, 1.0, '#140810', 'rgba(255,200,140,0.8)'); pool(620, 1400, 200, t); glow(700, 1200, 400, '#FFD08A', 0.35); camel(660, 1395, 0.78, t, { graze: lerp(0.4, 0, ease(seg(u, 0, 1.5))), rim: CM.gold, rimA: 0.9 }); } }],
    near: () => traveller(240, 1700, 1.2, t, { walk: 0, staff: false, rim: CM.teal2, rimA: 0.9 }) });
  quoteCard2('q1', 0, 'Till I found it, I was not seeking it.', ['— Masnavi, Book II', '(tr. Nicholson)'], ['found', 'seeking'], { size: 76, cy: 640, in: -0.3 });
};
DRAW.sc7 = (t, d) => { // our take: not praising the trick (a mask fades); the footprints lead from far away to the camel
  const u = lt('n6'); const kp = seg(u, wts('n6', 'but') - 0.2, wts('n6', 'already') + 0.3);
  dawnDesert(t, d, { sx: 540, sy: 1000, k: 1.0, cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.45, draw: () => { camel(820, 1380, 0.55, t, { graze: 0.6, rim: CM.gold, rimA: 0.7 }); glow(820, 1250, 260, '#FFD08A', 0.35 * kp); } }],
    near: () => { const pts = [[140, 1840], [210, 1790], [290, 1745], [360, 1700], [440, 1660], [520, 1620], [600, 1585], [670, 1555], [740, 1530]].map(([x, y], i) => [x, y, -0.4, 1]); footprints(pts, kp, 'rgba(255,214,150,0.65)', 1); } });
  const km = 1 - kw('n6', 'but', 0.1, 0.3); if (km > 0) alpha(km, () => { mask(540, 820, 1.1, t); ctx.save(); ctx.strokeStyle = CM.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; const k = kw('n6', 'praising', 0.1, 0.3); ctx.beginPath(); ctx.moveTo(400, 680); ctx.lineTo(400 + 280 * k, 680 + 280 * k); ctx.stroke(); ctx.restore(); });
  bigText('NOT PRAISING THE TRICK', W / 2, 300, 70, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n6', 'but'));
  bigText('THE RUNNING TOOK HIM', W / 2, 300, 74, CM.gold, kw('n6', 'running', 0.1, 0.3) * kout('n6', 'already'));
  bigText('TO WHAT WAS HIS', W / 2, 300, 90, CM.gold, kw('n6', 'already', 0.1, 0.3));
};
DRAW.sc8 = (t, d) => { // modern: dawn run club by the river; one runner lags, then gets a rim of gold — the run is yours
  const u = lt('n7'); const kf = kw('n7', 'friend', 0.1, 0.3); const ky = kw('n7', 'yours', 0.1, 0.5); const kc = kw('n7', 'cold', 0.1, 0.4);
  cityDawn(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(-30, 30, ease(t / d)), py: 0, cy: 1350 },
    near: () => { const ph = t * 9; runner(780, 1600, 0.95, t, ph, { rim: '#FFD8B0', rimA: 0.5, breath: kc, cap: 1 }); runner(600, 1640, 0.95, t, ph + 1.3, { rim: '#FFD8B0', rimA: 0.5, breath: kc });
      const me = lerp(200, 430, ky); runner(me, 1690, 1.05, t, ph + 2.2 + ky, { rim: ky > 0 ? CM.gold : CM.teal2, rimA: 0.5 + 0.5 * ky, breath: kc }); if (ky > 0) glow(me, 1450, 240, CM.gold, 0.3 * ky);
    } });
  bigText('EARLY RUN CLUB', W / 2, 300, 92, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n7', 'cold'));
  bigText('ONE COLD MORNING...', W / 2, 300, 80, '#CFE2FF', kc * kout('n7', 'yours'));
  bigText('THE RUN IS YOURS', W / 2, 300, 96, CM.gold, ky);
};
DRAW.sc9 = (t, d) => { // n8 + QUOTE CARD 2 — a fork in the dunes: the real seeker goes one way, the former pretender leads his own camel the other
  const u = lt('n8'); const kp = ease(seg(u, 0, 2.2 + (LINES.q2 ? 0 : 0)));
  dawnDesert(t, d, { sx: 540, sy: 1050, k: 1.1, cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1400 },
    mid: [{ z: 0.62, draw: () => { ctx.save(); ctx.strokeStyle = 'rgba(255,214,150,0.35)'; ctx.lineWidth = 18; ctx.setLineDash([24, 22]); ctx.beginPath(); ctx.moveTo(540, 1900); ctx.quadraticCurveTo(540, 1650, 260, 1500); ctx.moveTo(540, 1900); ctx.quadraticCurveTo(540, 1650, 840, 1500); ctx.stroke(); ctx.restore(); } }],
    near: () => { const sp = lerp(0, 1, kp); traveller(lerp(480, 300, sp), lerp(1760, 1660, sp), 1.0, t, { walk: t * 4, f: -1, rim: CM.gold, rimA: 0.8 }); traveller(lerp(600, 760, sp), lerp(1760, 1660, sp), 1.0, t, { walk: t * 4 + 1, rim: CM.teal2, rimA: 0.8 }); camel(lerp(720, 920, sp), lerp(1770, 1680, sp), 0.62, t, { walk: t * 4, rim: CM.teal2, rimA: 0.6 }); } });
  bigText('LATER...', W / 2, 330, 96, '#FFFFFF', seg(u, 0.05, 0.3) * (1 - seg(GT - (LINES.q2 ? LINES.q2.start : 1e9), -0.6, -0.3)));
  if (LINES.q2 && GT >= LINES.q2.start - 0.6) quoteCard2('q2', 0, 'Thy sincerity led thee to seek; my seeking led me to a feeling of sincerity.', ['— Masnavi, Book II', '(tr. Nicholson)'], ['sincerity', 'seek;', 'seeking', 'sincerity.'], { size: 66, cy: 660, in: -0.4 });
};
DRAW.sc10 = (t, d) => { // our reading: two cards swap — FEEL READY → START becomes START → FEELING
  const u = lt('n9'); const ks = ease(seg(u, wts('n9', 'in') - 0.1, wts('n9', 'start') + 0.4)); const kf = kw('n9', 'feeling', 0.1, 0.5);
  dawnDesert(t, d, { sx: 540, sy: 1150, k: 0.8 + 0.5 * kf, cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1100 },
    near: () => { traveller(540, 1700, 1.1, t, { walk: t * 4 * ks, rim: lerpC(CM.teal2, CM.gold, kf), rimA: 0.9 }); } });
  const card = (x, y, s, col, a) => withT(x, y, 1, 0, () => alpha(a, () => { ctx.font = '900 62px Montserrat'; const w = ctx.measureText(s).width + 70; P(rr(-w / 2, -60, w, 120, 30), 'rgba(14,8,10,0.85)', col, 4); txt(s, 0, 4, 62, col, 'Montserrat', 900); }));
  const k0 = seg(u, 0.05, 0.35); const yA = lerp(720, 1000, ks), yB = lerp(1000, 720, ks), xs = Math.sin(ks * Math.PI) * 200;
  card(540 - xs, yA, 'FEEL READY', '#CFE2FF', k0); card(540 + xs, yB, 'START', CM.gold, k0);
  alpha(k0, () => { txt('↓', 540, 860, 80, '#FFFFFF', 'Montserrat', 900); });
  if (kf > 0) { glow(540, 1000, 300, CM.gold, 0.35 * kf); }
  bigText('WE WAIT...', W / 2, 330, 96, '#FFFFFF', k0 * (1 - seg(u, wts('n9', 'in') - 0.4, wts('n9', 'in') - 0.15)));
  bigText('START FIRST', W / 2, 330, 104, CM.gold, ks * kout('n9', 'feeling'));
  bigText('THE FEELING FOLLOWED', W / 2, 330, 76, CM.gold, kf);
};
DRAW.sc11 = (t, d) => { // ACTION — the sun fills like a 20-minute timer; two silhouettes at a desk by the dawn window: one all in
  const u = lt('n10'); const k20 = ease(seg(u, wts('n10', 'twenty') - 0.2, d)); const kn = kw('n10', 'next', 0.1, 0.4);
  dawnDesert(t, d, { sx: 540, sy: 760, k: 0.6, sr: 0.01, cam: { zoom: lerp(1.0, 1.04, ease(t / d)), px: 0, py: 0, cy: 1000 },
    near: () => { traveller(380, 1700, 1.05, t, { walk: 0, rim: CM.teal2, rimA: 0.8 }); traveller(700, 1700, 1.05, t, { walk: 0, f: -1, rim: CM.gold, rimA: 0.5 + 0.5 * kn }); if (kn > 0) glow(700, 1450, 220, CM.gold, 0.35 * kn); } });
  sunTimer(540, 760, 170, k20, t);
  bigText('THIS MORNING', W / 2, 330, 96, '#FFFFFF', seg(u, 0.05, 0.3) * kout('n10', 'twenty'));
  bigText('20 MINUTES', W / 2, 330, 112, CM.gold, kw('n10', 'twenty', 0.1, 0.3) * kout('n10', 'next'));
  bigText('BESIDE SOMEONE ALL IN', W / 2, 330, 70, CM.gold, kn);
};
DRAW.sc12 = (t, d) => { // QUESTION — two camels at the oasis at full sunrise; a comment bubble
  const u = lt('n11'); const kc = kw('n11', 'became', 0.1, 0.35);
  dawnDesert(t, d, { sx: 540, sy: 1000, k: 1.3, cam: { zoom: lerp(1.04, 1.0, ease(t / d)), px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.45, draw: () => { acacia2(820, 1360, 0.8, '#140810', 'rgba(255,200,140,0.8)'); camel(360, 1400, 0.7, t, { graze: 0.3, rim: CM.gold, rimA: 0.8 }); camel(700, 1420, 0.62, t, { graze: 0.8, f: -1, rim: CM.teal2, rimA: 0.6 }); } }] });
  bigText('WRONG REASON?', W / 2, 330, 100, '#FFFFFF', seg(u, 0.1, 0.35) * kout('n11', 'became'));
  bigText('...BECAME YOURS?', W / 2, 330, 96, CM.gold, kc);
  if (kc > 0) withT(800, 640, back(kc), 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 104); b.lineTo(12, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -6, 13), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card: sunrise over the dunes, a camel and rider silhouette walking on
  dawnSky(t, { sx: 540, sy: 1300, k: 1.2, sr: 1.1 }); dunes(1560, 80, '#12080E', 3, 'rgba(255,190,130,0.5)');
  camel(540 + t * 30, 1600, 0.4, t, { walk: t * 4, rim: '#FFE0A0', rimA: 0.9 }); traveller(420 + t * 30, 1600, 0.4, t, { walk: t * 4, rim: '#FFE0A0', rimA: 0.9 });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('and keep moving', W / 2, 1080, 56, M.parch, 'CrimsonText', 600));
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
    { z: 0.02, draw: () => dawnSky(t, { sx: 700, sy: 1150, k: 1.2, sr: 1.0 }) },
    { z: 0.3, draw: () => { dunes(1290, 80, CM.sand1, 2.6, 'rgba(255,170,120,0.5)'); acacia2(800, 1360, 0.9, '#140810', 'rgba(255,200,140,0.8)'); } },
    { z: 0.5, draw: () => { dunes(1520, 70, CM.sand2, 4.4, 'rgba(255,200,140,0.45)'); camel(640, 1560, 1.05, t, { graze: 0.2, rim: CM.gold, rimA: 0.95 }); traveller(250, 1720, 1.3, t, { walk: 0, point: -0.3, staff: false, rim: CM.teal2, rimA: 0.95 }); } },
  ], { zoom: 1, px: 0, py: 0, cy: 1000 });
  dust(t, 60, [0, 900, W, 700], '255,214,170', 4);
  glow(W / 2, 480, 720, '#000', 0.55);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('HE FAKED IT', W / 2, 390, 128, '#FFFFFF', 1);
  bigText('THEN FOUND', W / 2, 545, 112, CM.gold, 1);
  bigText('HIS OWN', W / 2, 680, 112, CM.gold, 1);
  bigText('Rumi · Masnavi, Book II', W / 2, 800, 46, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
