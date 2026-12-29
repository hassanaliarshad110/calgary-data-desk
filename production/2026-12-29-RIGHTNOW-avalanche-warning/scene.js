/* 2026-12-29 Calgary Right Now (kind 3, this week): "Mountains this week? Read this."
 * Avalanche Canada's Special Public Avalanche Warning (with Parks Canada, Alberta Parks and the Province of B.C.),
 * in effect since Dec 23, extended on Dec 28 through Monday, January 4, 2027. B.C. Interior and western Alberta
 * backcountry, including Kananaskis Country (CKPG). Slab up to ~100 cm over buried weak layers; remote triggering;
 * stay out from under big slopes; slopes under 30 degrees; rescue gear and the training to use it.
 * Data Explainer lead with drawn mountains (parallax), snowpack cross-section, propagation crack, slope diagram, rope line.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-29-RIGHTNOW-avalanche-warning.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g,h */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [1.9, 3.6, 3.8, 4.4, 6.2, 3.8];
const S = M.script([
  { text: 'Mountains this week? Read this first.', dur: DURS[0] },
  { text: "Avalanche Canada's special warning now runs through Monday, January fourth.", dur: DURS[1] },
  { text: 'It covers the backcountry, including Kananaskis Country and the national mountain parks.', dur: DURS[2] },
  { text: 'A thick slab of snow sits on buried weak layers, and it can be set off from a distance.', dur: DURS[3] },
  { text: "Stay out from under big slopes, keep to slopes under thirty degrees, and carry rescue gear you're trained to use.", dur: DURS[4] },
  { text: 'Heading out this week? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .15, tail: 1.15 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a', GREEN = '#2bb3a3';
const SRC = 'Source: Avalanche Canada · Dec 28, 2026';

function chipIn(c, s, t, t0, y, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- night mountains: sky gradient, three ridge layers with parallax, snow particles (full bleed) ----------
function ridge(c, seed, base, amp, col, shift, snowcap) {
  c.beginPath(); c.moveTo(-100, H + 50); let pts = [];
  for (let x = -100; x <= W + 100; x += 60) { const i = (x + 100) / 60;
    const y = base - amp * (0.55 + 0.45 * Math.sin(i * 1.7 + seed) * Math.cos(i * .63 + seed * 2)) - (i % 3 === 0 ? amp * .25 : 0);
    pts.push([x + shift, y]); }
  pts.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W + 100 + shift, H + 50); c.closePath(); c.fillStyle = col; c.fill();
  if (snowcap) { c.save(); c.clip(); c.fillStyle = 'rgba(235,242,250,.85)';
    pts.forEach(([x, y], i) => { if (i && pts[i - 1][1] > y && (pts[i + 1] || [0, 1e9])[1] > y) { c.beginPath(); c.moveTo(x - 70, y + 80); c.lineTo(x, y - 2); c.lineTo(x + 70, y + 80); c.lineTo(x + 25, y + 60); c.lineTo(x, y + 85); c.lineTo(x - 30, y + 58); c.closePath(); c.fill(); } });
    c.restore(); }
}
function mountains(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#071428'); g.addColorStop(.55, '#1d3a63'); g.addColorStop(1, '#3a5f8c');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const z = o.zoom ? 1 + o.zoom * t : 1; c.save(); c.translate(CX, 1200); c.scale(z, z); c.translate(-CX, -1200);
  ridge(c, 1.3, 1050, 380, '#2b4a74', -t * 8, true);
  ridge(c, 4.1, 1330, 330, '#1b3456', -t * 18, true);
  ridge(c, 7.7, 1650, 260, '#0e2140', -t * 32, true);
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 90; i++) { const x = (i * 137 + Math.sin(i + t) * 30) % W, y = ((i * 263) + t * (60 + (i % 5) * 25)) % H; c.beginPath(); c.arc(x, y, 2 + (i % 3), 0, 7); c.fill(); }
}
// ---------- snowpack cross-section (full frame) ----------
function snowpack(c, t, dur) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#16325a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const kG = THUMB ? 1 : M.seg(t, 0, .3), kW = THUMB ? 1 : M.seg(t, .25, .6), kS = THUMB ? 1 : M.seg(t, .55, 1.0, 'outCubic');
  // ground
  c.fillStyle = '#4a3a2c'; c.fillRect(-20, 1090 + (1 - kG) * 400, W + 40, 900);
  // weak layers (thin red band with texture)
  if (kW > 0) { c.save(); c.globalAlpha = kW; c.fillStyle = 'rgba(224,58,62,.9)'; c.fillRect(-20, 1020, W + 40, 70);
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 0; x < W; x += 34) { c.beginPath(); c.arc(x + 10, 1040 + (x % 3) * 12, 5, 0, 7); c.fill(); } c.restore();
  }
  // slab (thick white block dropping in from above)
  if (kS > 0) { const top = 470, y = top - (1 - kS) * 700; c.fillStyle = '#eef4fa'; c.fillRect(-20, y, W + 40, 1020 - top);
    c.strokeStyle = 'rgba(120,150,185,.5)'; c.lineWidth = 3; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(-20, y + i * 105); c.lineTo(W + 20, y + i * 105 + (i % 2 ? 8 : -8)); c.stroke(); }
    // ~1 m bracket
    c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(940, y + 20); c.lineTo(970, y + 20); c.lineTo(970, y + 530); c.lineTo(940, y + 530); c.stroke();
    M.chip(c, 'SLAB · UP TO ~1 M', CX - 20, y + 220, { align: 'center', size: 60, bg: GOLD, color: NAVY }); }
  if (kW > 0) M.chip(c, 'WEAK LAYERS', CX, 1105, { align: 'center', size: 48, bg: RED, color: '#fff', alpha: kW });
}
// ---------- slope with remote trigger: figure on flat ground, crack runs uphill, slab slides ----------
function remote(c, t, dur, o = {}) {
  mountains(c, t * .3);
  c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H);
  c.save(); c.translate(0, -250);
  // big slope: from (0,640) down to (760,1240), then flat to the right
  const P = [[-40, 600], [760, 1240], [W + 40, 1240]];
  c.fillStyle = '#e9f0f7'; c.beginPath(); c.moveTo(-40, 600); c.lineTo(760, 1240); c.lineTo(W + 40, 1240); c.lineTo(W + 40, H + 300); c.lineTo(-40, H + 300); c.closePath(); c.fill();
  // weak layer line under the surface
  c.strokeStyle = 'rgba(224,58,62,.85)'; c.lineWidth = 6; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(-40, 660); c.lineTo(740, 1300); c.lineTo(W + 40, 1300); c.stroke(); c.setLineDash([]);
  // person (simple drawn figure) on the flat
  const fx = 900, fy = 1240; c.fillStyle = '#ff9f43'; c.beginPath(); c.arc(fx, fy - 120, 22, 0, 7); c.fill(); c.lineWidth = 14; c.strokeStyle = '#ff9f43'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(fx, fy - 98); c.lineTo(fx, fy - 40); c.moveTo(fx, fy - 40); c.lineTo(fx - 20, fy - 4); c.moveTo(fx, fy - 40); c.lineTo(fx + 20, fy - 4); c.moveTo(fx, fy - 85); c.lineTo(fx - 28, fy - 55); c.moveTo(fx, fy - 85); c.lineTo(fx + 30, fy - 60); c.stroke();
  if (o.runout) { const k = THUMB ? 1 : M.seg(t, .1, .5); c.save(); c.globalAlpha = .55 * k; c.fillStyle = RED; c.beginPath(); c.moveTo(420, 960); c.lineTo(760, 1240); c.lineTo(1000, 1240); c.lineTo(1000, 1330); c.lineTo(380, 1330); c.closePath(); c.fill(); c.restore();
    M.chip(c, 'RUNOUT ZONE', 760, 1060, { align: 'center', size: 52, bg: RED, color: '#fff', alpha: k }); c.restore(); return; }
  // crack propagates from the figure along the weak layer, up the slope
  const p = THUMB ? 1 : M.seg(t, .25, Math.min(dur - .4, 1.3), 'inOutCubic');
  if (p > 0) { const pts = [[fx - 20, 1300], [740, 1300], [-40, 660]]; const L1 = fx - 20 - 740, L2 = Math.hypot(780, 640), d = p * (L1 + L2);
    c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    if (d <= L1) c.lineTo(pts[0][0] - d, 1300); else { c.lineTo(740, 1300); const u = (d - L1) / L2; c.lineTo(740 - 780 * u, 1300 - 640 * u); } c.stroke(); }
  // slab slides once the crack reaches the top
  const s = THUMB ? 0 : M.seg(t, 1.3, dur, 'inCubic');
  if (s > 0) { c.save(); c.translate(160 * s, 130 * s); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.moveTo(-40, 600); c.lineTo(560, 1080); c.lineTo(540, 1140); c.lineTo(-40, 660); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,150,185,.8)'; c.lineWidth = 4; c.stroke(); c.restore(); }
  c.restore();
}
// ---------- slope-angle diagram ----------
function slopes(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#1d3a63'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const k1 = THUMB ? 1 : M.seg(t, .05, .45, 'outCubic'), k2 = THUMB ? 1 : M.seg(t, .25, .65, 'outCubic');
  // steep slope (greyed), left
  c.save(); c.globalAlpha = .45 * k1; c.fillStyle = '#9fb0c8'; c.beginPath(); c.moveTo(-40, 1000); c.lineTo(420, 1000); c.lineTo(420, 1000 - 300 * k1); c.closePath(); c.fill(); c.restore();
  // gentle slope (green), right: angle under 30 degrees (drawn at about 22)
  c.save(); c.globalAlpha = k2; c.fillStyle = 'rgba(43,179,163,.9)'; c.beginPath(); c.moveTo(440, 1000); c.lineTo(W + 40, 1000); c.lineTo(W + 40, 1000 - 260 * k2); c.closePath(); c.fill();
  c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(440, 1000, 170, -Math.atan2(260, 640) , 0); c.stroke(); c.restore();
  if (k2 > .6) M.text(c, 'UNDER 30°', 820, 850, { size: 76, weight: 900, align: 'center', base: 'middle', color: '#fff' });
  if (k1 > .6) M.text(c, 'STEEPER', 230, 1040, { size: 44, weight: 800, align: 'center', color: '#c9d4e3', alpha: .8 });
  chipIn(c, 'TRANSCEIVER', t, .9, 290, { size: 60, bg: '#fff', color: NAVY });
  chipIn(c, 'PROBE', t, 1.15, 400, { size: 60, bg: '#fff', color: NAVY });
  chipIn(c, 'SHOVEL', t, 1.4, 510, { size: 60, bg: '#fff', color: NAVY });
  chipIn(c, '+ THE TRAINING TO USE THEM', t, 1.9, 620, { size: 50, bg: GOLD, color: NAVY });
}
const L3 = sc[3].sceneDur, D3 = [L3 * .5, L3 * .5], L4 = sc[4].sceneDur, D4 = [L4 * .33, L4 * .67];
window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): mountains + JAN 4 slam + kinetic hook + chips (C1, C2, C11)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      mountains(c, t); c.fillStyle = 'rgba(6,14,28,.25)'; c.fillRect(0, 0, W, H); if (THUMB) c.translate(0, 110);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 830); c.scale(s, s); M.text(c, 'JAN 4', 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, 'Mountains this week? Read this.', THUMB ? 9 : t, CX, 250, { t0: -.12, size: 120, maxW: 900, every: .08, highlight: ['this.'], accent: GOLD });
      chipIn(c, 'SPECIAL AVALANCHE WARNING', t, .35, 1030, { size: 58, bg: GOLD, color: NAVY });
      chipIn(c, 'EXTENDED · THROUGH MON JAN 4', t, .55, 1140, { size: 52, bg: '#fff', color: NAVY });
  } },
  // S1 EXTENDED: date card + partners (C1, C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      mountains(c, t + 3); c.fillStyle = 'rgba(6,14,28,.55)'; c.fillRect(0, 0, W, H);
      M.kinetic(c, 'Extended', t, CX, 340, { t0: -.1, size: 130, maxW: 900, every: .1 });
      chipIn(c, 'IN EFFECT SINCE DEC 23', t, .2, 540, { size: 56, bg: '#fff', color: NAVY });
      const k = THUMB ? 1 : M.seg(t, .45, .8, 'outBack');
      if (k > 0) { c.save(); c.translate(CX, 800); c.scale(1, Math.max(.03, Math.min(1, k))); M.rr(c, -420, -120, 840, 240, 28); c.fillStyle = 'rgba(242,182,50,.18)'; c.fill(); c.lineWidth = 8; c.strokeStyle = GOLD; c.stroke();
        M.text(c, 'THROUGH MON JAN 4, 2027', 0, 4, { size: 66, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
      chipIn(c, 'AVALANCHE CANADA', t, 1.0, 1000, { size: 56, bg: GOLD, color: NAVY });
      chipIn(c, 'WITH PARKS CANADA · ALBERTA PARKS · B.C.', t, 1.2, 1110, { size: 40, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 WHERE: mountain push-in + region chips (C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      mountains(c, t + 6, { zoom: .03 }); c.fillStyle = 'rgba(6,14,28,.3)'; c.fillRect(0, 0, W, H);
      M.kinetic(c, 'Backcountry', t, CX, 330, { t0: -.1, size: 120, maxW: 900, every: .1, highlight: ['backcountry'], accent: GOLD });
      chipIn(c, 'B.C. INTERIOR', t, .3, 580, { size: 62, bg: '#fff', color: NAVY });
      chipIn(c, 'WESTERN ALBERTA', t, .6, 700, { size: 62, bg: '#fff', color: NAVY });
      chipIn(c, 'INCLUDES KANANASKIS COUNTRY', t, 1.2, 840, { size: 58, bg: GOLD, color: NAVY });
      chipIn(c, '+ NATIONAL MOUNTAIN PARKS', t, 2.2, 960, { size: 54, bg: GOLD, color: NAVY });
      M.source(c, SRC + ' · CKPG Today', 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3a WHY: snowpack cross-section (C6)
  { dur: D3[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      snowpack(c, t, D3[0]);
      c.save(); c.fillStyle = 'rgba(11,31,58,.88)'; M.rr(c, 70, 250, W - 260, 150, 30); c.fill(); c.restore();
      M.kinetic(c, 'Slab on weak layers', t, CX, 278, { t0: -.1, size: 88, maxW: 820, every: .07, highlight: ['weak', 'layers'], accent: RED });
      M.source(c, SRC + ' · Drawn, illustrative', 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3b REMOTE TRIGGER (C7)
  { dur: D3[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      remote(c, t, D3[1]);
      c.save(); c.fillStyle = 'rgba(11,31,58,.88)'; M.rr(c, 70, 250, W - 260, 250, 30); c.fill(); c.restore();
      M.kinetic(c, 'Triggered from a distance', t, CX, 280, { t0: -.1, size: 88, maxW: 800, every: .07, highlight: ['distance'], accent: GOLD });
      M.source(c, SRC + ' · Drawn, illustrative', 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4a RUNOUT: stay out from under big slopes (C8)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      remote(c, t, D4[0], { runout: true });
      c.save(); c.fillStyle = 'rgba(11,31,58,.88)'; M.rr(c, 70, 250, W - 260, 250, 30); c.fill(); c.restore();
      M.kinetic(c, 'Stay out from under big slopes', t, CX, 280, { t0: -.1, size: 84, maxW: 800, every: .06, highlight: ['under'], accent: RED });
      M.source(c, SRC + ' · Drawn, illustrative', 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4b WHAT TO DO: slopes under 30 degrees + rescue gear + training (C8, C9)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      slopes(c, t);
      M.source(c, SRC + ' · Drawn, illustrative', 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 QUESTION: no end card (under 2:00); hold ~1.3 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      mountains(c, t + 9); c.fillStyle = 'rgba(8,20,40,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Heading out this week? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
  else M.caption(c, S.captionAt(t), W, H, { bottom: 1580 });
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 }, { t: .6, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .25, sfx: 'pop', gain: -10 }, { t: st[1] + .75, sfx: 'stamp', gain: -8 }, { t: st[1] + 1.05, sfx: 'pop', gain: -11 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .35, sfx: 'pop', gain: -11 }, { t: st[2] + .65, sfx: 'pop', gain: -11 }, { t: st[2] + 1.25, sfx: 'pop', gain: -9 }, { t: st[2] + 2.25, sfx: 'pop', gain: -10 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .6, sfx: 'impact', gain: -9 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .3, sfx: 'ticks', dur: .9, gain: -14 }, { t: st[4] + 1.3, sfx: 'impact', gain: -6 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .2, sfx: 'pop', gain: -10 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .95, sfx: 'pop', gain: -10 }, { t: st[6] + 1.2, sfx: 'pop', gain: -10 }, { t: st[6] + 1.45, sfx: 'pop', gain: -10 }, { t: st[6] + 1.95, sfx: 'pop', gain: -9 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
