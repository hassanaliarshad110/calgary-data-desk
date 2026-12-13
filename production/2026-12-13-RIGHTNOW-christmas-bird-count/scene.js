/* 2026-12-13 Calgary Right Now (kind 3, happening this week): "Calgary's bird count topped North America in magpies."
 * Calgary Christmas Bird Count, Dec 14, 2025: 3,716 Black-billed Magpies (Calgary count record, prior 3,129; highest North American
 * total of the 126th CBC, Audubon / Birds Canada); first Northern Mockingbird for the count (Rotary Park, NE Calgary);
 * the 75th Calgary count is Sun Dec 20, 2026; register with Birds Calgary to count in the field or from your yard.
 * Lead identity Data Explainer (counter slam, kinetic hook, bars to scale, stamps, calendar flip) + drawn cutaways (birds, feeder).
 * Birds are stylised drawings (no photos, no photoreal AI). No map: the count uses its own count circle, not the city limits.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-13-RIGHTNOW-christmas-bird-count.md, C1-C11).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.2, 3.4, 4.2, 3.6, 2.6, 2.6, 2.3];
const S = M.script([
  { text: "Calgary's bird count topped North America in magpies.", dur: DURS[0] },
  { text: 'Last December, it found three thousand, seven hundred and sixteen.', dur: DURS[1] },
  { text: 'A record for the Calgary count, and the most of any count in North America.', dur: DURS[2] },
  { text: 'Plus a first for the count: a mockingbird, in Rotary Park.', dur: DURS[3] },
  { text: 'The next count is Sunday, December twentieth.', dur: DURS[4] },
  { text: 'Register, and you can count from your own yard.', dur: DURS[5] },
  { text: 'Would you count? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.4 });
const sc = S.scenes;
const GOLD = M.house.gold, NAVY = '#0b1f3a', TEAL = '#2fb8a8', TAIL = '#1f6f8b';
const SRC = 'Sources: Birds Calgary (CBC results, Jan 18, 2026; CBC 2026, Nov 5, 2026) · Audubon / Birds Canada (126th CBC) · Birds Canada NatureCounts';

// ---------- background: winter dusk sky, snow, skyline silhouette with the Calgary Tower (full bleed) ----------
function sky(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, o.dark ? '#050d1c' : '#0b1f3a'); g.addColorStop(.55, o.dark ? '#0d2a3a' : '#16405a'); g.addColorStop(.8, o.warm === false ? '#1d4a60' : '#a8693a'); g.addColorStop(1, '#2a1c28');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(7); c.fillStyle = 'rgba(255,255,255,.55)';
  for (let i = 0; i < 70; i++) { const x0 = r() * W, y0 = r() * H, sp = 40 + r() * 70, sz = 2 + r() * 4;
    const y = (y0 + t * sp) % (H + 20), x = (x0 + Math.sin(t * .8 + i) * 18 + W) % W; c.globalAlpha = .35 + r() * .5; c.beginPath(); c.arc(x, y, sz, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  if (o.skyline !== false) skyline(c, t, o.lift || 0);
}
function skyline(c, t, lift) {
  const base = 1920 - lift; c.fillStyle = '#081322';
  const r = M.rng(23); let x = -20;
  c.beginPath(); c.moveTo(-20, base);
  while (x < W + 40) { const w = 50 + r() * 80, h = 120 + r() * 260 * (Math.abs(x - 560) < 300 ? 1.4 : .7); c.lineTo(x, base - h); c.lineTo(x + w, base - h); x += w + 4; }
  c.lineTo(W + 40, base); c.closePath(); c.fill();
  // Calgary Tower silhouette (shaft + pod + mast)
  const tx = 300, top = base - 640; c.fillRect(tx - 14, top + 70, 28, 600);
  M.rr(c, tx - 62, top + 20, 124, 70, 22); c.fill(); c.fillRect(tx - 4, top - 60, 8, 90);
  // lit windows
  c.fillStyle = 'rgba(255,210,120,.55)'; const r2 = M.rng(5);
  for (let i = 0; i < 90; i++) { const wx = r2() * W, wy = base - 40 - r2() * 300; if (Math.abs(wx - tx) < 70) continue; c.globalAlpha = (Math.sin(t * 1.3 + i) * .3 + .6) * .8; c.fillRect(wx, wy, 8, 12); }
  c.globalAlpha = 1;
  // snow on the ground
  c.fillStyle = '#d9e4ef'; c.beginPath(); c.moveTo(0, base - 10); for (let xx = 0; xx <= W; xx += 60) c.lineTo(xx, base - 14 - Math.sin(xx * .02) * 8); c.lineTo(W, 1920); c.lineTo(0, 1920); c.closePath(); c.fill();
}

// ---------- drawn birds ----------
/** black-billed magpie, side view. flap: -1..1 wing phase; fly: flying pose */
function magpie(c, x, y, s, o = {}) {
  c.save(); c.translate(x, y); c.scale(o.dir === -1 ? -s : s, s); if (o.rot) c.rotate(o.rot);
  // long tail with blue-green sheen
  const tg = c.createLinearGradient(-40, 0, -190, 0); tg.addColorStop(0, '#0e1a24'); tg.addColorStop(.5, TAIL); tg.addColorStop(1, '#2b9a8c');
  c.fillStyle = tg; c.beginPath(); c.moveTo(-30, -6); c.quadraticCurveTo(-120, -14, -200, -4); c.lineTo(-196, 10); c.quadraticCurveTo(-110, 14, -28, 10); c.closePath(); c.fill();
  // body
  c.fillStyle = '#0c1118'; c.beginPath(); c.ellipse(0, 0, 54, 30, -.08, 0, 7); c.fill();
  // white belly
  c.fillStyle = '#f4f6f8'; c.beginPath(); c.ellipse(4, 12, 32, 15, -.1, 0, 7); c.fill();
  // head + beak + eye
  c.fillStyle = '#0c1118'; c.beginPath(); c.arc(50, -18, 22, 0, 7); c.fill();
  c.beginPath(); c.moveTo(68, -22); c.lineTo(96, -16); c.lineTo(68, -10); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(56, -22, 3.5, 0, 7); c.fill();
  // wing: black with white shoulder / primaries
  const f = o.fly ? (o.flap || 0) : 0, wy = o.fly ? -10 - f * 60 : -6;
  c.fillStyle = '#121a24'; c.beginPath(); c.moveTo(-18, -8); c.quadraticCurveTo(10, wy - 30, 40, -8); c.quadraticCurveTo(10, wy + 10, -18, -8); c.fill();
  c.fillStyle = '#eef2f5'; c.beginPath(); c.ellipse(12, o.fly ? wy * .55 - 6 : -8, 20, 8, o.fly ? -.2 - f * .5 : -.15, 0, 7); c.fill();
  if (o.fly) { c.fillStyle = '#121a24'; c.beginPath(); c.moveTo(-10, -6); c.quadraticCurveTo(14, wy * .6 - 50 * f, 46, -4); c.quadraticCurveTo(18, -2, -10, -6); c.fill(); }
  // legs when perched
  if (!o.fly) { c.strokeStyle = '#0c1118'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 26); c.lineTo(-4, 52); c.moveTo(14, 26); c.lineTo(16, 52); c.stroke(); }
  c.restore();
}
function flock(c, t, n, o = {}) {
  const r = M.rng(o.seed || 3);
  for (let i = 0; i < n; i++) {
    const sp = 140 + r() * 120, y0 = (o.y0 ?? 300) + r() * (o.spread ?? 900), x0 = -260 - r() * 900, s = (o.s || .9) * (.55 + r() * .6);
    const x = x0 + (t + (o.t0 || 0)) * sp + (THUMB ? 900 : 0), y = y0 + Math.sin(t * 1.6 + i) * 20;
    if (x < -260 || x > W + 260) continue;
    magpie(c, x, y, s, { fly: true, flap: Math.sin(t * 9 + i * 1.7), rot: -.05 });
  }
}
function mockingbird(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.32);
  c.fillStyle = '#7d858c'; c.beginPath(); c.moveTo(-40, -4); c.quadraticCurveTo(-120, 0, -170, 30); c.lineTo(-160, 44); c.quadraticCurveTo(-110, 18, -36, 12); c.closePath(); c.fill(); // long tail
  c.fillStyle = '#eef0f2'; c.beginPath(); c.moveTo(-150, 34); c.lineTo(-170, 30); c.lineTo(-160, 44); c.closePath(); c.fill();
  c.fillStyle = '#9aa2a9'; c.beginPath(); c.ellipse(0, 0, 50, 28, -.12, 0, 7); c.fill();
  c.fillStyle = '#e6e8ea'; c.beginPath(); c.ellipse(6, 12, 34, 16, -.1, 0, 7); c.fill();
  c.fillStyle = '#9aa2a9'; c.beginPath(); c.arc(46, -20, 20, 0, 7); c.fill();
  c.fillStyle = '#222'; c.beginPath(); c.moveTo(62, -24); c.lineTo(86, -20); c.lineTo(62, -15); c.closePath(); c.fill();
  c.fillStyle = '#d8b24a'; c.beginPath(); c.arc(52, -23, 3.5, 0, 7); c.fill();
  c.fillStyle = '#4a5157'; c.beginPath(); c.ellipse(-6, -6, 36, 14, -.18, 0, 7); c.fill(); // wing
  c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-2, -4, 12, 6, -.18, 0, 7); c.fill(); // white wing patch
  c.strokeStyle = '#333'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 26); c.lineTo(-4, 48); c.moveTo(12, 26); c.lineTo(14, 48); c.stroke();
  c.restore();
}
function chipIn(c, s, t, t0, y, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function stamp(c, t, t0, lines, y, o = {}) {
  const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; const sh = !THUMB && t > t0 + .25 && t < t0 + .55 ? Math.sin(t * 90) * 8 : 0;
  c.save(); c.translate(CX + sh, y); c.rotate(o.rot ?? -.06); const z = M.lerp(1.6, 1, Math.min(1, k)); c.scale(z, z); c.globalAlpha = Math.min(1, k);
  const hgt = lines.length * (o.size || 110) * 1.1 + 80; M.rr(c, -440, -hgt / 2, 880, hgt, 30); c.fillStyle = 'rgba(8,20,40,.55)'; c.fill(); c.lineWidth = 12; c.strokeStyle = o.color || GOLD; c.stroke();
  lines.forEach((l, i) => M.text(c, l, 0, -hgt / 2 + 40 + i * (o.size || 110) * 1.1, { size: o.size || 110, weight: 900, align: 'center', color: i % 2 ? '#fff' : (o.color || GOLD) }));
  c.restore();
}
const darken = (c, a) => { c.fillStyle = `rgba(6,14,28,${a})`; c.fillRect(0, 0, W, H); };

// line splits: line 1 → S1 + S2; line 2 → S3 + S4
const L1 = sc[1].sceneDur, L2 = sc[2].sceneDur;
const D1 = [L1 * .42, L1 * .58], D2 = [L2 * .5, L2 * .5];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): flock mid-flight, 3,716 slamming in, hook words punching from frame 0 (C1, C2)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      sky(c, t); flock(c, t, 9, { seed: 4, y0: 260, spread: 1100, t0: 2.2 });
      if (THUMB) { darken(c, .25); }
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.12, 1, k);
      if (THUMB) magpie(c, 800, 1560, 1.9, { fly: true, flap: .6, rot: -.08 }); else magpie(c, M.lerp(-120, 1250, (t + .15) / 3.2), 1230 - t * 40, 1.9, { fly: true, flap: Math.sin(t * 8), rot: -.08 });
      c.save(); c.translate(CX, THUMB ? 980 : 860); c.scale(s, s); M.text(c, '3,716', 0, 0, { size: 290, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      if (THUMB) {
        M.text(c, 'MAGPIES', CX, 1130, { size: 150, weight: 900, align: 'center', base: 'middle', color: '#fff' });
        M.chip(c, 'TOP COUNT IN NORTH AMERICA', CX, 470, { align: 'center', size: 62, bg: '#fff', color: NAVY });
        M.chip(c, 'NEXT COUNT: SUN DEC 20', CX, 1250, { align: 'center', size: 62, bg: GOLD, color: NAVY });
        return;
      }
      M.kinetic(c, 'Top magpie count in North America', t, CX, 300, { t0: -.12, size: 112, maxW: 900, every: .08, highlight: ['magpie'], accent: GOLD });
      chipIn(c, 'CALGARY · CHRISTMAS BIRD COUNT', t, .4, 1050, { size: 54, bg: '#fff', color: NAVY });
  } },
  // S1 WHEN: drawn dusk skyline, flock crossing (C2, C9)
  { dur: D1[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      c.save(); const z = 1 + .06 * M.seg(t, 0, D1[0], 'linear'); c.translate(W / 2, H); c.scale(z, z); c.translate(-W / 2, -H);
      sky(c, t + 3, { lift: 0 }); c.restore(); flock(c, t, 14, { seed: 9, y0: 380, spread: 800, s: 1.1, t0: 1.5 });
      chipIn(c, 'CALGARY CHRISTMAS BIRD COUNT', t, .05, 360, { size: 58, bg: '#fff', color: NAVY });
      chipIn(c, 'LAST DECEMBER', t, .3, 470, { size: 80, bg: GOLD, color: NAVY });
  } },
  // S2 HOW MANY: counter 0 → 3,716 (C2)
  { dur: D1[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      sky(c, t + 5, { dark: true }); darken(c, .3); flock(c, t, 5, { seed: 12, y0: 1100, spread: 200, s: .7, t0: 1 });
      M.counter(c, 3716, M.seg(t, .1, D1[1] * .75), CX, 560, { size: 300, weight: 900, color: GOLD, slam: true, decimals: 0 });
      M.text(c, 'BLACK-BILLED MAGPIES', CX, 880, { size: 84, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, 'IN ONE DAY', t, D1[1] * .6, 1010, { size: 70, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 RECORD: bars to scale from zero, 3,129 vs 3,716 (C3)
  { dur: D2[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      sky(c, t + 7, { dark: true, skyline: false }); darken(c, .2);
      const x0 = 110, maxW = 760, base = 3716, rows = [['PREVIOUS CALGARY COUNT HIGH', 3129, 'rgba(255,255,255,.55)', .05], ['2025 COUNT', 3716, GOLD, .35]];
      rows.forEach(([lab, v, col, d], i) => { const y = 480 + i * 260, p = M.seg(t, d, d + .7, 'outCubic');
        M.text(c, lab, x0, y - 80, { size: 52, weight: 800, color: '#fff', alpha: M.seg(t, d, d + .2) });
        M.rr(c, x0, y, Math.max(4, maxW * v / base * p), 120, 16); c.fillStyle = col; c.fill();
        if (p > .05) M.counter(c, v, p, x0 + maxW * v / base * p + 20, y + 22, { size: 72, weight: 900, color: '#fff', decimals: 0, align: 'left' }); });
      stamp(c, t, .9, ['NEW CALGARY', 'COUNT RECORD'], 1110, { size: 88 });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4 #1 IN NORTH AMERICA (C1, C4)
  { dur: D2[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      sky(c, t + 9); flock(c, t, 8, { seed: 21, y0: 300, spread: 1000, t0: 2 }); darken(c, .25);
      stamp(c, t, .1, ['#1 IN', 'NORTH AMERICA'], 720, { size: 100 });
      chipIn(c, 'HIGHEST MAGPIE TOTAL OF ANY COUNT', t, .45, 1010, { size: 52, bg: '#fff', color: NAVY });
      chipIn(c, '126TH CHRISTMAS BIRD COUNT · AUDUBON / BIRDS CANADA', t, .6, 1110, { size: 34, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 A FIRST: mockingbird hops onto a branch (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      sky(c, t + 11, { warm: false }); darken(c, .15);
      c.strokeStyle = '#3a2a22'; c.lineCap = 'round'; c.lineWidth = 34; c.beginPath(); c.moveTo(-40, 880); c.quadraticCurveTo(400, 820, 1120, 930); c.stroke();
      c.lineWidth = 14; c.beginPath(); c.moveTo(620, 860); c.lineTo(760, 740); c.moveTo(300, 850); c.lineTo(220, 740); c.stroke();
      c.fillStyle = '#e8eef4'; c.beginPath(); c.ellipse(500, 845, 300, 14, .05, 0, 7); c.fill();
      const hp = M.seg(t, .05, .5, 'outBack'), hx = M.lerp(820, 520, Math.min(1, hp)), hy = 800 - Math.sin(Math.min(1, hp) * Math.PI) * 120;
      mockingbird(c, hx, hy, 2.4, t);
      stamp(c, t, .6, ['FIRST EVER ON', 'THE CALGARY COUNT'], 450, { size: 76, rot: -.04 });
      chipIn(c, 'NORTHERN MOCKINGBIRD', t, .9, 1040, { size: 64, bg: '#fff', color: NAVY });
      chipIn(c, 'ROTARY PARK · NE CALGARY', t, 1.1, 1150, { size: 54, bg: GOLD, color: NAVY });
  } },
  // S6 NEXT COUNT: calendar flips to SUN DEC 20 (C6, C7)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      sky(c, t + 13); darken(c, .35);
      const days = ['13', '14', '15', '16', '17', '18', '19', '20'], fp = THUMB ? 1 : M.seg(t, .05, .9, 'inOutCubic'), idx = Math.min(7, Math.floor(fp * 7.999));
      const px = 190, py = 430, pw = 700, ph = 620;
      M.rr(c, px, py, pw, ph, 30); c.fillStyle = '#f7f4ec'; c.fill(); M.rr(c, px, py, pw, 150, 30); c.fillStyle = '#c83b3b'; c.fill(); c.fillRect(px, py + 100, pw, 50);
      M.text(c, 'DECEMBER', px + pw / 2, py + 75, { size: 70, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false });
      const flip = (fp * 7.999) % 1, sy = idx < 7 ? Math.abs(Math.cos(flip * Math.PI)) : 1;
      c.save(); c.translate(px + pw / 2, py + 380); c.scale(1, Math.max(.05, sy));
      M.text(c, idx >= 7 ? '20' : days[idx], 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: idx >= 7 ? '#c83b3b' : '#1b2533', shadow: false }); c.restore();
      if (idx >= 7) M.text(c, 'SUNDAY', px + pw / 2, py + 560, { size: 64, weight: 900, align: 'center', base: 'middle', color: '#1b2533', shadow: false });
      chipIn(c, 'NEXT SUNDAY', t, .95, 330, { size: 62, bg: GOLD, color: NAVY });
      chipIn(c, '75TH CALGARY COUNT', t, 1.1, 1110, { size: 66, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S7 YOU CAN COUNT: backyard feeder, tally marks drawing (C8)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      sky(c, t + 15, { warm: false, skyline: false });
      c.fillStyle = '#dfe8f1'; c.beginPath(); c.moveTo(0, 1150); c.quadraticCurveTo(540, 1080, 1080, 1160); c.lineTo(1080, 1920); c.lineTo(0, 1920); c.closePath(); c.fill();
      c.fillStyle = '#5a3d2b'; c.fillRect(250, 760, 22, 440); // post
      c.fillStyle = '#7a5236'; c.beginPath(); c.moveTo(150, 760); c.lineTo(372, 760); c.lineTo(332, 690); c.lineTo(190, 690); c.closePath(); c.fill();
      c.fillStyle = '#c8d3dc'; c.fillRect(190, 700, 142, 70); c.fillStyle = '#e6c27a'; c.fillRect(200, 730, 122, 40);
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(261, 690, 120, 18, 0, 0, 7); c.fill();
      magpie(c, 430, 1130, 1.4, {}); magpie(c, 230, 640 - Math.abs(Math.sin(t * 3)) * 10, .9, {});
      // notepad with tally marks drawing themselves
      const nx = 560, ny = 640; M.rr(c, nx, ny, 400, 420, 18); c.fillStyle = '#f7f4ec'; c.fill();
      M.text(c, 'MY YARD', nx + 200, ny + 30, { size: 44, weight: 900, align: 'center', color: '#1b2533', shadow: false });
      const n = Math.floor((THUMB ? 1 : M.seg(t, .2, sc[5].speech, 'linear')) * 12); c.strokeStyle = '#1b2533'; c.lineWidth = 7; c.lineCap = 'round';
      for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), j = i % 5, gx = nx + 50 + (grp % 2) * 170, gy = ny + 130 + Math.floor(grp / 2) * 140;
        c.beginPath(); if (j < 4) { c.moveTo(gx + j * 26, gy); c.lineTo(gx + j * 26, gy + 90); } else { c.moveTo(gx - 14, gy + 80); c.lineTo(gx + 96, gy + 10); } c.stroke(); }
      chipIn(c, 'IN THE FIELD OR FROM YOUR YARD', t, .1, 360, { size: 48, bg: '#fff', color: NAVY });
      chipIn(c, 'REGISTER: BIRDS CALGARY', t, .4, 460, { size: 56, bg: GOLD, color: NAVY });
  } },
  // S8 QUESTION: no end card (under 2:00); hold ~1.4 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      sky(c, t + 17); flock(c, t, 7, { seed: 30, y0: 1350, spread: 200, s: .8, t0: 1.5 }); darken(c, .45);
      M.closer(c, 'Would you count? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 8) M.header(c, window.LOGO, W, H);
  if (S.total > 25) { const mid = window.FILM.starts[5] + .3; M.followPill(c, (t - mid) / 2, W, H); }
  if (info.index < 8) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .1, sfx: 'pop', gain: -11 }, { t: st[1] + .35, sfx: 'pop', gain: -10 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .15, sfx: 'ticks', dur: D1[1] * .6, gain: -15 }, { t: st[2] + D1[1] * .75, sfx: 'impact', gain: -7 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + 1.15, sfx: 'stamp', gain: -8 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .35, sfx: 'stamp', gain: -6 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .3, sfx: 'pop', gain: -10 }, { t: st[5] + .85, sfx: 'stamp', gain: -8 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .2, sfx: 'ticks', dur: .7, gain: -14 }, { t: st[6] + 1.0, sfx: 'pop', gain: -10 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .2, sfx: 'pop', gain: -10 }, { t: st[7] + .5, sfx: 'pop', gain: -10 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
