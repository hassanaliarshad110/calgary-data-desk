// ===== "Waiting to Be Called Back" — scene set for The Prince, Ch. 24 (Why the Princes of Italy Have Lost Their States)
// New for this episode: Milan at dawn on the Lombard plain (Alps, walled city, square-towered castle, winding road, mist),
// an army's pike tips and pennants cresting a ridge, a cloaked duke who walks out of the gate, hired Swiss pikemen who
// march in through snow and later ground their pikes and turn away, a hooded figure caught in a spotlight, prison bars,
// calm-to-storm sky, a crown held up on three pikes that pull away, a dawn football pitch with floodlights, bench,
// coach and a player who gets up and runs drills between cones.
const MI = { sky0: '#140F2A', sky1: '#3A2348', sky2: '#B4574A', sky3: '#F2A35E', alps: '#4A3A5E', city: '#120C16', cityLit: '#FFB45A', road: '#2A1C18' };

function wi(id, pre, nth = 0) { const ws = LINES[id].words; let c = 0; for (let k = 0; k < ws.length; k++) { if (ws[k][2].toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(pre)) { if (c === nth) return k; c++; } } return 0; }
function K(id, pre, d = 0.35, p = 0.1, nth = 0) { return easeOut(seg(lt(id), wt(id, wi(id, pre, nth)) - p, wt(id, wi(id, pre, nth)) - p + d)); }

// ---------- sky + land ----------
function dawnSkyM(t, o = {}) {
  const st = o.storm || 0, sun = o.sun ?? 1, sx = o.sx ?? 700, sy = o.sy ?? 880;
  const g = ctx.createLinearGradient(0, -200, 0, 1000);
  g.addColorStop(0, lerpC(MI.sky0, '#07080E', st)); g.addColorStop(0.45, lerpC(MI.sky1, '#12141E', st)); g.addColorStop(0.8, lerpC(MI.sky2, '#262634', st)); g.addColorStop(1, lerpC(MI.sky3, '#3A3A46', st));
  ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  alpha((1 - st) * 0.8, () => { for (let i = 0; i < 60; i++) { const x = rnd(i * 3 + 9) * W, y = rnd(i * 7 + 4) * 420; const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,240,220,${0.45 * tw * (1 - y / 460)})`; ctx.fillRect(x, y, 2.4, 2.4); } });
  alpha(sun * (1 - st), () => { glow(sx, sy, 820, '#FF9A5A', 0.4); glow(sx, sy, 360, '#FFD48A', 0.6); P(circ(sx, sy, 80), '#FFE6B0', null); glow(sx, sy, 140, '#FFF4D0', 0.6);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 0.02); for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = `rgba(255,215,150,${0.045 + 0.025 * Math.sin(t * 0.7 + i)})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -50); ctx.lineTo(1400, 50); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  alpha(0.5 * (1 - st), () => { for (let i = 0; i < 6; i++) { const y = 420 + i * 70 + rnd(i) * 30, x = ((i * 260 + t * (10 + i * 3)) % (W + 700)) - 350; P(ell(x, y, 240 + rnd(i + 4) * 160, 12 + rnd(i) * 8), i % 2 ? 'rgba(255,170,130,0.5)' : 'rgba(150,110,170,0.5)', null); } });
  if (st > 0) { cloudBank(140, `rgba(18,18,28,${0.95 * st})`, 1, t, 3); cloudBank(330, `rgba(28,28,40,${0.9 * st})`, 1, t * 1.3, 7); cloudBank(520, `rgba(40,40,54,${0.7 * st})`, 1, t * 0.8, 11); }
}
function alps(y, col, seed = 1, amp = 260) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, y + 200); let x = -300; let i = 0;
  while (x < W + 300) { const h = amp * (0.45 + rnd(seed + i) * 0.55); ctx.lineTo(x + 70, y - h); ctx.lineTo(x + 100, y - h + 30); ctx.lineTo(x + 170, y - h * 0.4); x += 170; i++; } ctx.lineTo(W + 300, y + 200); ctx.closePath(); ctx.fill();
  alpha(0.35, () => { x = -300; i = 0; ctx.fillStyle = '#F4E6F0'; while (x < W + 300) { const h = amp * (0.45 + rnd(seed + i) * 0.55); if (h > amp * 0.7) { ctx.beginPath(); ctx.moveTo(x + 40, y - h + 50); ctx.lineTo(x + 70, y - h); ctx.lineTo(x + 100, y - h + 30); ctx.lineTo(x + 86, y - h + 46); ctx.closePath(); ctx.fill(); } x += 170; i++; } }); }
// walled Milan with a square-towered castle (stylised); baseline y; lit windows 0..1
function milanCity(cx, y, s, col, lit = 1, t = 0, banner = 0) {
  withT(cx, y, s, 0, () => {
    ctx.fillStyle = col;
    // houses + church roofs behind the wall
    for (let i = 0; i < 22; i++) { const x = -620 + i * 58, h = 60 + rnd(i + 21) * 90; ctx.fillRect(x, -h - 40, 50, h + 40); ctx.beginPath(); ctx.moveTo(x - 4, -h - 40); ctx.lineTo(x + 25, -h - 70); ctx.lineTo(x + 54, -h - 40); ctx.fill(); }
    ctx.fillRect(-420, -260, 30, 220); ctx.beginPath(); ctx.moveTo(-424, -260); ctx.lineTo(-405, -310); ctx.lineTo(-386, -260); ctx.fill();
    ctx.fillRect(330, -230, 34, 200); ctx.beginPath(); ctx.moveTo(326, -230); ctx.lineTo(347, -285); ctx.lineTo(368, -230); ctx.fill();
    // city wall with crenellations
    ctx.fillRect(-640, -60, 1280, 80); for (let i = 0; i < 40; i++) ctx.fillRect(-640 + i * 32, -78, 18, 20);
    // castle: two square corner towers + tall central gate tower
    const tower = (x, w, h) => { ctx.fillRect(x - w / 2, -h, w, h); for (let k = 0; k < 4; k++) ctx.fillRect(x - w / 2 + k * (w / 3.5), -h - 22, w / 6, 22); ctx.fillRect(x - w / 2 - 8, -h - 4, w + 16, 10); };
    tower(-150, 110, 230); tower(150, 110, 230); ctx.fillRect(-150, -170, 300, 170); for (let i = 0; i < 9; i++) ctx.fillRect(-150 + i * 34, -188, 18, 20);
    ctx.fillRect(-34, -360, 68, 360); ctx.beginPath(); ctx.moveTo(-46, -360); ctx.lineTo(0, -430); ctx.lineTo(46, -360); ctx.fill();
    // gate
    P(new Path2D('M-34 20 L-34 -50 Q0 -90 34 -50 L34 20 Z'), 'rgba(0,0,0,0.9)', null);
    // windows
    alpha(lit, () => { for (let i = 0; i < 26; i++) { const x = -600 + rnd(i * 4 + 3) * 1200, yy = -40 - rnd(i * 6 + 1) * 110; const f = 0.6 + 0.4 * Math.sin(t * 3 + i * 2); P(rr(x, yy, 8, 12, 2), `rgba(255,190,100,${f})`, null); }
      [[-150, -160], [150, -160], [0, -300], [0, -250]].forEach(([x, yy]) => { P(rr(x - 6, yy, 12, 18, 2), '#FFC870', null); glow(x, yy + 9, 30, '#FFB45A', 0.5); }); });
    if (banner > 0) { const bh = 90 * banner, wv = Math.sin(t * 4); line(0, -430, 0, -540, col, 6); P(new Path2D(`M2 -540 Q50 ${-530 + wv * 6} 96 ${-536 + wv * 3} L90 ${-540 + bh * 0.6} Q46 ${-500 + bh * 0.6 + wv * 5} 2 ${-540 + bh * 0.62} Z`), M.gold, '#5A3A10', 3); glow(40, -520, 120, M.gold2, 0.4 * banner); }
  });
}
function roadPath(y0, x0, x1) { const p = new Path2D(); p.moveTo(x0 - 20, y0); p.bezierCurveTo(x0 + 140, y0 + 300, x1 - 500, y0 + 500, x1 - 380, H + 200); p.lineTo(x1 + 380, H + 200); p.bezierCurveTo(x1 - 120, y0 + 520, x0 + 220, y0 + 280, x0 + 20, y0); p.closePath(); return p; }
function mist(y, t, a = 0.35, col = '255,200,170') { for (let i = 0; i < 7; i++) { const x = ((i * 300 + t * (14 + i * 4)) % (W + 900)) - 450; const g = ctx.createRadialGradient(x, y + rnd(i) * 60, 10, x, y + rnd(i) * 60, 360); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - 380, y - 300, 760, 640); } }
function snowFx(t, k = 1, n = 90) { if (k <= 0) return; for (let i = 0; i < n; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30 + t * 20) % W, y = (rnd(i * 3) * H + t * (60 + rnd(i * 5) * 80)) % H; ctx.fillStyle = `rgba(240,240,255,${0.55 * k})`; ctx.beginPath(); ctx.arc(x, y, 2 + rnd(i * 7) * 3, 0, 6.283); ctx.fill(); } }

// Milan set: o.city {x,y,s}, o.storm, o.sun, o.lit, o.banner, o.mid [], o.fg (draw), o.snow, o.army (0..1)
function milanSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.06, 18), st = o.storm || 0;
  const cy = o.cityY ?? 1010;
  layers([
    { z: 0.02, draw: () => dawnSkyM(t, { storm: st, sun: o.sun ?? 1, sy: o.sunY ?? 860, sx: o.sunX ?? 700 }) },
    { z: 0.1, draw: () => { alps(cy - 120, lerpC(MI.alps, '#1A1A26', st), 3, 300); alpha(0.5, () => mist(cy - 140, t, 0.25)); } },
    { z: 0.18, draw: () => { alps(cy - 30, lerpC('#2E2238', '#101018', st), 9, 150);
      if (o.army > 0) armyRidge(t, o.army, cy - 70); } },
    { z: 0.3, draw: () => { milanCity(o.cityX ?? 540, cy, o.cityS ?? 0.78, lerpC(MI.city, '#08080C', st), o.lit ?? 1, t, o.banner || 0); alpha(0.6, () => mist(cy + 10, t * 1.2, 0.22)); } },
    { z: 0.45, draw: () => { // plain + road
      P(rr(-300, cy + 8, W + 600, H, 0), grad(cy, H, lerpC('#2A1A20', '#101014', st), '#07050A'), null);
      const rp = roadPath(cy + 14, o.cityX ?? 540, 600); P(rp, grad(cy, H, lerpC('#6A4A3A', '#22222A', st), '#1A120E'), null);
      alpha(0.35 * (1 - st), () => { ctx.save(); ctx.clip(rp); glow(o.sunX ?? 700, cy + 120, 520, '#FFB070', 0.5); ctx.restore(); });
      for (let i = 0; i < 30; i++) { const x = rnd(i * 3 + 2) * W, y = cy + 60 + rnd(i * 5) * 700; withT(x, y, 0.4 + (y - cy) / 900, 0, () => P(poly([-30, 0, -20, -40 - rnd(i) * 30, -8, -10, 0, -60 - rnd(i * 2) * 30, 8, -8, 18, -36, 30, 0]), 'rgba(8,6,10,0.85)', null)); }
    } },
    ...(o.mid || []),
    { z: 0.95, blur: o.fgBlur ?? 0, draw: () => { o.fg ? o.fg() : null; } },
  ], cam);
  if (o.snow) snowFx(t, o.snow);
  if (st > 0.2) rainFx(t, st, 5);
}
function armyRidge(t, k, y) { // pike tips + pennants cresting the ridge, left side, glinting
  const n = Math.floor(40 * k);
  for (let i = 0; i < n; i++) { const x = -40 + i * 16 + Math.sin(i * 1.7) * 6, yy = y - 10 + rnd(i * 3) * 30, h = 70 + rnd(i * 5) * 40, lean = Math.sin(t * 2 + i) * 2;
    line(x, yy, x + lean, yy - h, 'rgba(10,8,12,0.95)', 3); P(poly([x + lean - 4, yy - h, x + lean, yy - h - 14, x + lean + 4, yy - h]), '#D8D0C8', null);
    if (i % 6 === 0) { const wv = Math.sin(t * 5 + i); P(poly([x + lean, yy - h + 6, x + lean + 34, yy - h + 12 + wv * 3, x + lean, yy - h + 22]), i % 12 ? '#1E2A5A' : '#6A1A1A', null); }
    if (rnd(i * 9 + Math.floor(t * 3)) > 0.92) glow(x + lean, yy - h - 8, 16, '#FFF2C0', 0.9); }
  alpha(0.35, () => { for (let i = 0; i < 6; i++) glow(40 + i * 90 * k, y + 20, 120, '#C8A080', 0.35); }); // dust
}

// ---------- figures ----------
// cloaked duke: feet at (0,0), facing f; o.hood (disguise), o.walk 0..1 stride phase, o.rim
function duke(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#06050A', rim = o.rim, rimA = o.rimA ?? 0.85, w = o.walk || 0;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(w * 6.283) * 26;
    const legs = new Path2D(); legs.moveTo(-26, -150); legs.lineTo(-30 + sw, 0); legs.lineTo(-10 + sw, 0); legs.lineTo(0, -140); legs.lineTo(10 - sw, 0); legs.lineTo(30 - sw, 0); legs.lineTo(26, -150); legs.closePath(); P(legs, col, null);
    const cloak = new Path2D(); cloak.moveTo(-34, -380); cloak.bezierCurveTo(-90, -330, -110, -200, -120 - sw * 0.6, -90); cloak.lineTo(100 - sw * 0.3, -110); cloak.bezierCurveTo(96, -220, 80, -330, 34, -380); cloak.closePath(); P(cloak, col, null);
    P(rr(-16, -410, 32, 40, 6), col, null);
    if (o.hood) { P(new Path2D('M-58 -400 Q-60 -500 0 -510 Q62 -500 56 -400 Q40 -380 0 -384 Q-40 -380 -58 -400 Z'), col, null); }
    else { P(ell(4, -446, 38, 46), col, null); P(new Path2D('M-46 -470 Q-40 -512 10 -510 Q60 -506 58 -470 Q20 -480 -46 -470 Z'), '#3A0A0A', null); } // ducal beret
    if (rim) { ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.translate(4, 0); ctx.beginPath(); ctx.moveTo(34, -380); ctx.bezierCurveTo(80, -330, 96, -220, 100, -110); ctx.stroke();
      ctx.beginPath(); if (o.hood) { ctx.moveTo(10, -508); ctx.quadraticCurveTo(62, -500, 56, -400); } else ctx.ellipse(4, -446, 38, 46, 0, -1.3, 1.3); ctx.stroke(); ctx.restore(); }
  });
}
// pikeman: kettle hat + long pike; o.ang pike angle from vertical (rad), o.turn (back to us), o.march phase
function pikeman(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#07060A', ang = o.ang ?? 0.12, m = o.march ?? 0;
  withT(x, y + Math.abs(Math.sin(m * 6.283)) * -6, s, 0, () => { ctx.scale(f, 1);
    const sw = Math.sin(m * 6.283) * 20;
    P(new Path2D(`M-24 -170 L${-26 + sw} 0 L${-8 + sw} 0 L0 -150 L${8 - sw} 0 L${26 - sw} 0 L24 -170 Z`), col, null);
    P(new Path2D('M-46 -330 Q-50 -360 -20 -372 L20 -372 Q50 -360 46 -330 L54 -170 L-54 -170 Z'), col, null);
    P(rr(-14, -392, 28, 26, 6), col, null); P(ell(0, -420, 34, 40), col, null);
    P(new Path2D('M-62 -430 Q-40 -478 0 -480 Q40 -478 62 -430 Q0 -440 -62 -430 Z'), col, null); // kettle hat brim
    if (o.rim) alpha(o.rimA ?? 0.7, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(62, -430); ctx.quadraticCurveTo(40, -478, 0, -480); ctx.stroke(); ctx.beginPath(); ctx.moveTo(46, -330); ctx.lineTo(54, -170); ctx.stroke(); });
    withT(40, -250, 1, ang, () => { line(0, 200, 0, -560, '#1A120C', 8); P(poly([-9, -560, 0, -610, 9, -560]), '#C8C4C0', null); glow(0, -585, 30, '#FFF0D0', 0.25); });
    P(circ(40, -250, 14), col, null);
  });
}
function runner(x, y, s, t, o = {}) { // sprinting athlete silhouette, phase from t
  const ph = t * (o.speed ?? 2.4) * 6.283, f = o.f || 1, col = o.col || '#07060A';
  withT(x, y, s, 0, () => { ctx.scale(f, 1); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const hip = [0, -190 + Math.abs(Math.sin(ph)) * -10], sh = [22, -330 + Math.abs(Math.sin(ph)) * -10];
    const leg = (a) => { const th = Math.sin(ph + a) * 0.9; const kn = [hip[0] + Math.sin(th) * 95, hip[1] + Math.cos(th) * 95]; const sh2 = Math.max(0, -Math.sin(ph + a - 0.9)) * 1.4; const ft = [kn[0] + Math.sin(th - 0.2 - sh2) * 95, kn[1] + Math.cos(th - 0.2 - sh2) * 95];
      ctx.strokeStyle = col; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...kn); ctx.lineTo(...ft); ctx.stroke(); };
    const arm = (a) => { const th = -Math.sin(ph + a) * 1.0; const el = [sh[0] + Math.sin(th) * 70, sh[1] + Math.cos(th) * 70]; const hd = [el[0] + Math.sin(th + 1.4) * 60, el[1] + Math.cos(th + 1.4) * 60 - 20];
      ctx.strokeStyle = col; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke(); };
    leg(Math.PI); arm(0);
    ctx.strokeStyle = col; ctx.lineWidth = 62; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...sh); ctx.stroke();
    P(circ(sh[0] + 22, sh[1] - 56, 36), col, null);
    leg(0); arm(Math.PI);
    if (o.rim) alpha(0.75, () => { ctx.strokeStyle = o.rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sh[0] + 22, sh[1] - 56, 38, -1.2, 1.0); ctx.stroke(); });
  });
}
function bars(k, t) { if (k <= 0) return; const y0 = lerp(-H, 0, easeOut(k)); ctx.save(); ctx.translate(0, y0);
  for (let i = 0; i < 7; i++) { const x = 70 + i * 160; const g = ctx.createLinearGradient(x - 22, 0, x + 22, 0); g.addColorStop(0, '#0A0A0C'); g.addColorStop(0.45, '#4A4A50'); g.addColorStop(1, '#0A0A0C'); ctx.fillStyle = g; ctx.fillRect(x - 22, -40, 44, H + 80); }
  [380, 1180].forEach(yy => { ctx.fillStyle = '#16161A'; ctx.fillRect(-20, yy, W + 40, 40); line(-20, yy + 4, W + 20, yy + 4, 'rgba(200,200,210,0.3)', 3); }); ctx.restore(); }
function spotlight(x, y, k, col = '255,236,200') { if (k <= 0) return; alpha(k, () => { beam(x, -100, 80, x, y + 40, 420, col, 0.35); glow(x, y, 240, '#FFF0C8', 0.35); }); }

// ---------- dawn football pitch ----------
function pitchSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1, 1.06, 16), hy = 880;
  layers([
    { z: 0.02, draw: () => { dawnSkyM(t, { sun: o.sun ?? 1, sy: 840, sx: o.sunX ?? 300 }); } },
    { z: 0.12, draw: () => { // stand + floodlights + scoreboard
      P(poly([-300, hy, -300, hy - 160, 1400, hy - 220, 1400, hy]), '#120E18', null);
      alpha(0.4, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 40; i++) P(rr(-280 + i * 44, hy - 150 + r * 34 - i * 1.2, 30, 10, 3), '#2A2030', null); });
      [[110, 260], [970, 230]].forEach(([x, yy], j) => { line(x, hy - 40, x, yy, '#0A080C', 14); P(rr(x - 70, yy - 70, 140, 70, 6), '#0A080C', null);
        for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { P(rr(x - 60 + a * 42, yy - 62 + b * 32, 34, 26, 4), o.lights ? '#FFF6DC' : '#3A3440', null); }
        if (o.lights) { glow(x, yy - 35, 260, '#FFF0C8', 0.35 * o.lights); beam(x, yy - 30, 140, x + (j ? -260 : 260), hy + 500, 700, '255,240,210', 0.08 * o.lights); } });
      P(rr(560, hy - 230, 220, 110, 8), '#0C0A10', '#2A2230', 4); txt(o.clock || '06:41', 670, hy - 175, 56, '#FFB45A', 'Oswald', 700); glow(670, hy - 175, 110, '#FF9A40', 0.18);
    } },
    { z: 0.3, draw: () => { // pitch with stripes + lines + goal
      P(rr(-400, hy, W + 800, H, 0), grad(hy, H, '#2E4A2A', '#0C140C'), null);
      for (let i = 0; i < 9; i++) { const y0 = hy + Math.pow(i / 9, 1.6) * 1100, y1 = hy + Math.pow((i + 0.5) / 9, 1.6) * 1100; alpha(0.18, () => P(rr(-400, y0, W + 800, y1 - y0, 0), '#4A6A40', null)); }
      alpha(0.55, () => { line(-400, hy + 40, W + 400, hy + 40, '#E8E8D8', 4); ctx.strokeStyle = '#E8E8D8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(540, hy + 260, 320, 70, 0, 0, 6.283); ctx.stroke(); line(540, hy + 40, 540, hy + 600, '#E8E8D8', 4); });
      withT(890, hy + 40, 0.5, 0, () => { ctx.strokeStyle = '#EDEDE0'; ctx.lineWidth = 10; ctx.strokeRect(-180, -150, 360, 150); alpha(0.25, () => { for (let i = 0; i < 10; i++) line(-180 + i * 40, -150, -180 + i * 40, 0, '#fff', 2); }); });
      alpha(0.35, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(o.sunX ?? 300, hy + 60, 700, '#FFB070', 0.35); ctx.restore(); });
      o.pitch && o.pitch();
    } },
    ...(o.mid || []),
    { z: 0.9, draw: () => { o.fg && o.fg(); } },
  ], cam);
  alpha(0.5, () => mist(hy + 40, t, 0.18));
  dust(t, 40, [0, 400, W, 900], '255,220,170', 4);
}
function bench(x, y, s) { withT(x, y, s, 0, () => { P(rr(-240, -120, 480, 26, 6), '#2A1C14', null); P(rr(-240, -220, 480, 22, 6), '#24180F', null); [-200, 200].forEach(xx => { P(rr(xx - 10, -120, 20, 120, 3), '#0E0A08', null); P(rr(xx - 8, -230, 16, 120, 3), '#0E0A08', null); }); line(-240, -122, 240, -122, 'rgba(255,200,150,0.35)', 3); }); }
function coneM(x, y, s) { withT(x, y, s, 0, () => { P(poly([-26, 0, 0, -60, 26, 0]), '#E0702A', null); P(rr(-34, -4, 68, 10, 3), '#B0501A', null); P(poly([-14, -32, 14, -32, 9, -42, -9, -42]), '#F2E6D8', null); }); }
function phoneM(x, y, s, t, k = 0) { withT(x, y, s, 0, () => { P(rr(-40, -72, 80, 144, 14), '#0A0A0E', '#3A3A44', 3); P(rr(-32, -60, 64, 118, 8), k > 0 ? '#1A2A3A' : '#10141C', null); glow(0, 0, 120, '#8FB4FF', 0.25 + 0.1 * Math.sin(t * 3)); alpha(0.8, () => { for (let i = 0; i < 3; i++) P(circ(-14 + i * 14, 0, 4 + 2 * Math.max(0, Math.sin(t * 5 - i))), '#CFE0FF', null); }); }); }
function chipAt2(s, x, y, k, col = M.gold2) { if (k <= 0) return; withT(x, y, back(k), 0, () => { ctx.font = '700 46px Montserrat'; const w = ctx.measureText(s).width + 60; P(rr(-w / 2, -40, w, 80, 40), 'rgba(12,8,6,0.8)', col, 3); txt(s, 0, 2, 46, col, 'Montserrat', 700); }); }
function coin(x, y, s = 1, spin = 0) { withT(x, y, s, 0, () => { ctx.save(); ctx.scale(Math.max(0.15, Math.abs(Math.cos(spin))), 1); glow(0, 0, 50, '#FFD27A', 0.5); P(circ(0, 0, 24), grad(-24, 24, '#FFE59A', '#C88A22'), '#6A4410', 3); ctx.restore(); }); }
function inEssence(k) { if (k > 0) alpha(k, () => chipTop('in essence · The Prince, Ch. 24', 300)); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: crown raised over Milan at dawn, then cracks and falls
  const u = lt('h1'); const kLost = K('h1', 'lost', 0.3, 0.05);
  const rise = easeOut(seg(u, 0, 0.9)), fall = easeIn(seg(u, wt('h1', wi('h1', 'lost')) + 0.25, wt('h1', wi('h1', 'lost')) + 1.1));
  milanSet(t, d, { cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 }, banner: 1 - kLost, sun: 0.8,
    mid: [{ z: 0.6, draw: () => { crown(540, lerp(1150, 760, rise) + fall * 700, 1.3, t, kLost); if (kLost > 0) alpha(kLost * (1 - fall), () => glow(540, 760, 300, M.red2, 0.25)); } }],
    fg: () => { P(rr(-300, 1640, W + 600, 400, 0), '#050307', null); } });
  bigText('WON IT BACK…', W / 2, 400, 104, '#FFFFFF', seg(u, 0, 0.25));
  bigText('LOST IT FOR GOOD', W / 2, 530, 96, '#FF5A48', kLost);
  if (kLost > 0 && kLost < 1) flash(u - wt('h1', wi('h1', 'lost')) + 0.1, '255,80,60', 0.25, 0.35);
};
DRAW.sc2 = (t, d) => { // Milan 1499: army on the ridge, duke walks out of the gate and away
  const u = lt('n2'); const kArmy = seg(u, wt('n2', wi('n2', 'french')) - 0.3, wt('n2', wi('n2', 'coming')) + 0.8);
  const kFlee = seg(u, wt('n2', wi('n2', 'flees')) - 0.6, d - 0.1);
  milanSet(t, d, { army: kArmy, lit: 0.8, sun: 0.6, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: lerp(10, -20, ease(t / d)), py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => { const kd = seg(u, wt('n2', wi('n2', 'duke')) - 0.3, wt('n2', wi('n2', 'duke')) + 0.3);
      alpha(kd, () => duke(lerp(620, 900, kFlee), lerp(1180, 1700, kFlee * kFlee), lerp(0.75, 1.5, kFlee * kFlee), t, { f: kFlee > 0 ? 1 : -1, walk: kFlee > 0 ? t * 0.9 : 0, rim: M.gold2, rimA: 0.8 })); } }] });
  chipTop('MILAN · 1499', 300, M.gold);
  if (kArmy > 0.1) alpha(seg(kArmy, 0.1, 0.4) * (1 - kFlee), () => txt('FRENCH ARMY', 230, 760, 40, '#E8D8C8', 'Oswald', 700));
};
DRAW.sc3 = (t, d) => { // months later: coins → Swiss pikemen march in through snow, banner rises over the castle
  const u = lt('n3'); const kHire = K('n3', 'hires', 0.4), kSwiss = seg(u, wt('n3', wi('n3', 'swiss')) - 0.2, d), kBack = K('n3', 'back', 0.5, 0.2);
  milanSet(t, d, { snow: 0.9, sun: 0.35, banner: kBack, lit: 1, cam: { zoom: lerp(1.08, 1.0, ease(t / d)), px: 0, py: 0, cy: 1000 },
    mid: [{ z: 0.7, draw: () => { for (let i = 0; i < 5; i++) { const x = lerp(-200, 980, kSwiss) - i * 150, y = 1720 - i * 6; if (x > -260) pikeman(x, y, 1.05 - i * 0.03, t, { march: t * 1.4 + i * 0.3, ang: 0.08, rim: '#FFD8A0', rimA: 0.5 }); } } }] });
  chipTop('MONTHS LATER', 300, M.gold);
  if (kHire > 0) { const kc = kHire * (1 - seg(u, wt('n3', wi('n3', 'swiss')) + 0.5, wt('n3', wi('n3', 'swiss')) + 0.9)); for (let i = 0; i < 9; i++) { const ph = seg(u - i * 0.06, wt('n3', wi('n3', 'hires')), wt('n3', wi('n3', 'hires')) + 0.8); if (ph > 0) alpha(kc, () => coin(380 + i * 40 + Math.sin(i) * 30, lerp(420, 1100, easeIn(ph)), 1.6, t * 6 + i)); }
    alpha(kc, () => txt('HIRED', 540, 560, 84, M.gold2, 'Oswald', 700)); }
};
DRAW.sc4 = (t, d) => { // the Swiss won't fight; hooded duke caught in a spotlight; prison bars
  const u = lt('n4'); const kTurn = K('n4', 'fight', 0.6), kCaught = K('n4', 'caught', 0.3), kPris = K('n4', 'prisoner', 0.45, 0.25);
  milanSet(t, d, { storm: 0.55, sun: 0, lit: 0.4, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1200 },
    mid: [{ z: 0.7, draw: () => {
      for (let i = 0; i < 6; i++) { const x = 140 + i * 170 + (i > 2 ? 60 : 0); if (i === 3) continue; pikeman(x, 1700 - (i % 2) * 30, 1.0, t, { f: kTurn > 0.5 ? -1 : 1, ang: lerp(0.08, 1.35 * (i % 2 ? -1 : 1), kTurn), col: '#08070B' }); }
      spotlight(650, 1200, kCaught);
      duke(650, 1700, 1.0, t, { hood: true, rim: kCaught > 0 ? '#FFE8C0' : null, rimA: kCaught });
      if (kCaught > 0) alpha(kCaught * (1 - kPris), () => { ctx.strokeStyle = M.red2; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(650, 1450, 150 * (2 - kCaught), 300 * (2 - kCaught), 0, 0, 6.283); ctx.stroke(); }); } }] });
  if (kTurn > 0) alpha(kTurn * (1 - kCaught), () => txt("WON'T FIGHT", 540, 560, 84, '#FFFFFF', 'Oswald', 700));
  bars(kPris, t); if (kPris > 0) { alpha(kPris, () => { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H); }); flash(u - wt('n4', wi('n4', 'prisoner')) + 0.05, '200,200,220', 0.2, 0.3); }
};
DRAW.sc5 = (t, d) => { // Machiavelli names the Duke of Milan; fortune coin splits; quote card 1
  const u = lt('n5'), kLuck = K('n5', 'luck', 0.5, 0.15);
  study(t, d, { dawn: 0.6, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 20, ease(t / d)), py: 0 },
    pre: [{ z: 0.4, draw: () => thinker(470, 1150, 1.25, t, M.gold2, 0.85) }],
    desk: () => { fortuneCoin(780, 1240, 70, t * 3 * (1 - kLuck), kLuck, t); } });
  if (act('n5')) chipTop('The Prince · Ch. 24', 300, M.gold);
  if (act('n5')) { bigText('NOT BAD LUCK', W / 2, 520, 92, '#FFFFFF', kLuck); }
  if (act('q1', 0.6)) quoteCard2('q1', 0, '…do not let our princes accuse fortune… but rather their own sloth…', ['— The Prince, Ch. 24 (tr. Marriott)'], ['fortune', 'sloth'], { cy: 720, size: 72 });
};
DRAW.sc6 = (t, d) => { // calm years → storm; the duke runs, looks back to be called back
  const u = lt('n6'); const kStorm = seg(u, wt('n6', wi('n6', 'trouble')) - 0.4, wt('n6', wi('n6', 'trouble')) + 0.6), kRan = seg(u, wt('n6', wi('n6', 'ran')) - 0.2, d), kBack = K('n6', 'called', 0.5);
  milanSet(t, d, { storm: kStorm, sun: 1, lit: 1, cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.66, draw: () => duke(lerp(560, 860, kRan), lerp(1240, 1690, kRan * kRan), lerp(0.85, 1.45, kRan * kRan), t, { f: kBack > 0.5 ? -1 : 1, walk: kRan > 0 && kBack < 0.5 ? t * 1.5 : 0, rim: kStorm > 0.5 ? '#9FC4FF' : M.gold2, rimA: 0.8 }) }] });
  lightning(u, wt('n6', wi('n6', 'trouble')) + 0.2, 760, 120, 700, 3);
  inEssence(1);
  if (kStorm < 0.6) bigText('CALM YEARS', W / 2, 520, 96, '#FFFFFF', K('n6', 'calm', 0.3) * (1 - kStorm * 1.6));
  if (kBack > 0) { const kb = kBack; alpha(kb, () => { glow(540, 870, 120, '#FFC870', 0.8); }); bigText('…COME BACK?', W / 2, 520, 92, M.gold2, kb); }
};
DRAW.sc7 = (t, d) => { // quote card 2 over the storm; a lone figure waiting on the road
  milanSet(t + 20, d, { storm: 1, sun: 0, lit: 0.3, cam: { zoom: 1.12 + 0.03 * t / d, px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.66, draw: () => duke(700, 1700, 1.3, t, { f: -1, rim: '#9FC4FF', rimA: 0.6 }) }] });
  quoteCard2('q2', 0, '…you would never wish to fall because you trusted to be able to find someone later on to restore you.', ['— The Prince, Ch. 24 (tr. Marriott)'], ['fall', 'restore'], { cy: 700, size: 62 });
};
DRAW.sc8 = (t, d) => { // dawn pitch: player on the bench, waiting; coach far away, back turned; phone dots
  const u = lt('n7'); const kSpot = K('n7', 'spot', 0.4), kCall = K('n7', 'call', 0.4);
  pitchSet(t, d, { lights: 0.6, cam: { zoom: lerp(1.0, 1.1, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1300 }, clock: '06:4' + Math.min(9, 1 + Math.floor(u)),
    mid: [{ z: 0.55, draw: () => { person(880, 1130, 0.6, { f: -1, col: '#08070B', rim: '#FFC890', rimA: 0.6 }); // coach, facing away
        withT(830, 990, 0.6, 0, () => { P(rr(0, 0, 70, 90, 6), '#E8E0D0', null); }); } },
      { z: 0.7, draw: () => { bench(360, 1210, 1.0); person(330, 1125, 1.05, { sit: true, f: 1, col: '#07060A', rim: '#FFC890', rimA: 0.75 }); alpha(0.9, () => txt('7', 330, 1010, 46, 'rgba(230,200,140,0.6)', 'Oswald', 700)); phoneM(480, 1065, 0.7, t, kCall); } }] });
  if (kSpot > 0) chipAt2('STARTING SPOT: GONE', W / 2, 400, kSpot * (1 - kCall), '#FF8A70');
  if (kCall > 0) bigText('WAITING…', W / 2, 400, 100, '#FFFFFF', kCall);
};
DRAW.sc9 = (t, d) => { // last resort; crown held up on three pikes that pull away; hired soldiers walk off
  const u = lt('n8'); const kLast = K('n8', 'last', 0.4), kRests = K('n8', 'rests', 0.4), kHold = seg(u, wt('n8', wi('n8', 'hold')) - 0.1, wt('n8', wi('n8', 'hold')) + 0.9), kLud = seg(u, wt('n8', wi('n8', "ludovico")) - 0.3, d);
  milanSet(t + 30, d, { storm: 0.35, sun: 0.5, lit: 0.6, cam: { zoom: 1.06 + 0.04 * t / d, px: 0, py: 0, cy: 1200 },
    mid: [{ z: 0.68, draw: () => {
      const pull = easeIn(kHold); const cyc = lerp(980, 1500, easeIn(seg(kHold, 0.35, 1)));
      [-1, 0, 1].forEach(i => { const bx = 540 + i * 110 + i * pull * 260, by = 1740 + Math.abs(i) * 20; withT(bx, by, 1, i * (0.12 + pull * 0.4), () => { line(0, 0, 0, -680, '#7A5A40', 14); line(3, 0, 3, -680, 'rgba(255,210,160,0.5)', 3); P(poly([-13, -680, 0, -750, 13, -680]), '#E8E4E0', null); glow(0, -715, 40, '#FFF0D0', 0.4); }); });
      crown(540, cyc, 0.9, t, seg(kHold, 0.6, 1));
      if (kLud > 0) for (let i = 0; i < 4; i++) pikeman(lerp(700, 1300, kLud) + i * 120, 1760 - i * 8, 0.9, t, { f: 1, march: t * 1.4 + i * 0.4, ang: 0.1, col: '#08070B' });
    } }] });
  inEssence(1 - seg(u, wt('n8', wi('n8', 'ludovico')) - 0.5, wt('n8', wi('n8', 'ludovico')) - 0.1));
  if (kLast > 0) chipAt2('LAST RESORT', W / 2, 520, kLast * (1 - kRests), M.gold2);
  if (kRests > 0) bigText("WON'T HOLD", W / 2, 520, 100, '#FF5A48', kHold * (1 - kLud));
  if (kLud > 0) bigText('HIRED SOLDIERS', W / 2, 520, 92, '#FFFFFF', kLud);
};
DRAW.sc10 = (t, d) => { // hope = backup, not plan A; lone runner crosses the dawn pitch
  const u = lt('n9'); const kB = K('n9', 'backup', 0.35), kA = K('n9', 'terrible', 0.35);
  pitchSet(t + 10, d, { lights: 0.3, sun: 1.1, clock: '06:52', cam: { zoom: 1.1, px: 0, py: 0, cy: 1200 },
    mid: [{ z: 0.62, draw: () => runner(lerp(-100, 1180, t / d), 1200, 0.9, t, { rim: '#FFD8A0' }) }] });
  bigText('HOPE = BACKUP', W / 2, 360, 98, M.gold2, kB);
  if (kA > 0) { bigText('NOT PLAN A', W / 2, 490, 110, '#FFFFFF', kA); alpha(kA, () => line(W / 2 - 290, 490, W / 2 - 290 + 580 * seg(kA, 0.3, 1), 490, '#FF4A3A', 12)); }
};
DRAW.sc11 = (t, d) => { // action: get up and do the part nobody has to approve
  const u = lt('n10'); const kS = K('n10', 'spot', 0.35), kC = K('n10', 'client', 0.35), kCh = K('n10', 'chance', 0.35), kDo = K('n10', 'part', 0.4), kToday = K('n10', 'today', 0.35);
  pitchSet(t + 20, d, { lights: 0.2, sun: 1.2, clock: '07:05', cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1300 },
    pitch: () => { for (let i = 0; i < 5; i++) coneM(160 + i * 200, 1170 + (i % 2) * 30, 0.9); },
    mid: [{ z: 0.66, draw: () => { bench(360, 1210, 1.0); if (kDo <= 0) person(330, 1125, 1.05, { sit: true, col: '#07060A', rim: '#FFC890', rimA: 0.75 });
      else { const x = lerp(330, 980, seg(u, wt('n10', wi('n10', 'part')) - 0.3, d)); runner(x, 1200, 0.9, t, { rim: '#FFD8A0', speed: 2.6 }); } } }] });
  const ks = 1 - kDo; chipAt2('A SPOT', 260, 360, kS * ks); chipAt2('A CLIENT', 540, 470, kC * ks); chipAt2('A CHANCE', 810, 360, kCh * ks);
  if (kDo > 0) { alpha(kDo * (1 - kToday), () => { ['EXTRA DRILL', 'SHARPER PITCH', 'FIRST CALL'].forEach((s, i) => { const k = seg(u, wt('n10', wi('n10', 'part')) + i * 0.25, wt('n10', wi('n10', 'part')) + i * 0.25 + 0.3); if (k > 0) withT(W / 2, 300 + i * 110, back(k), 0, () => { ctx.font = '800 54px Montserrat'; const w = ctx.measureText(s).width + 120; P(rr(-w / 2, -44, w, 88, 20), 'rgba(10,8,6,0.78)', M.gold, 3); P(circ(-w / 2 + 46, 0, 20), null, M.gold2, 5); line(-w / 2 + 36, 0, -w / 2 + 44, 10, M.gold2, 6); line(-w / 2 + 44, 10, -w / 2 + 60, -12, M.gold2, 6); txt(s, 26, 2, 54, '#FFFFFF', 'Montserrat', 800); }); }); }); }
  bigText('TODAY', W / 2, 380, 150, M.gold2, kToday);
};
DRAW.sc12 = (t, d) => { // comment question: the bench is empty now
  const u = lt('n11');
  pitchSet(t + 30, d, { lights: 0, sun: 1.3, clock: '07:10', cam: { zoom: 1.14, px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.66, draw: () => { bench(360, 1210, 1.0); runner(lerp(650, 1000, t / d), 1200, 0.85, t, { rim: '#FFD8A0' }); } }] });
  bigText("WHAT'S THE SPOT", W / 2, 360, 96, '#FFFFFF', seg(u, 0, 0.2));
  bigText("YOU'RE DONE WAITING FOR?", W / 2, 470, 66, M.gold2, K('n11', 'done', 0.25));
  const kc = back(seg(u, 0.4, 0.8)); if (kc > 0) withT(300, 700, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 105); b.lineTo(10, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -5, 13), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card
  milanSet(t + 40, d, { sun: 1, banner: 1, lit: 0.7, cam: { zoom: 1.1, px: 0, py: 0, cy: 1100 } });
  ctx.fillStyle = 'rgba(3,3,8,0.6)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('win it back yourself', W / 2, 1120, 50, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.6); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  milanSet(2.0, 4, { sun: 1, banner: 0, lit: 0.9, army: 0.8, cam: { zoom: 1.05, px: 0, py: 0, cy: 1100 },
    mid: [{ z: 0.62, draw: () => { duke(760, 1720, 1.6, 0, { f: 1, walk: 0.2, rim: M.gold2, rimA: 0.9 }); crown(330, 1600, 0.9, 0.5, 0.8); } }] });
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, 760);
  vign(0.55);
  bigText("DON'T WAIT", W / 2, 330, 150, '#FFFFFF', 1);
  bigText('TO BE SAVED', W / 2, 500, 136, M.gold2, 1);
  withT(W / 2, 650, 1, 0, () => { ctx.font = '700 48px Oswald'; const w = ctx.measureText('MACHIAVELLI').width + 60; P(rr(-w / 2, -38, w, 76, 38), 'rgba(142,27,27,0.92)', M.gold2, 3); txt('MACHIAVELLI', 0, 3, 48, '#FFFFFF', 'Oswald', 700); });
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(78, 118, 40, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, 36, 76, 84, 84); ctx.restore();
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
