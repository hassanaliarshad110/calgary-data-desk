/* Calgary Right Now, Mon Dec 28, 2026: "Snow on New Year's Eve? It's in the forecast."
 * Lead identity: Data Explainer; Storyteller drone over the drawn 3D downtown for S0, S2, S3.
 * Every figure maps to the claims table in packages/2026-12-28-RIGHTNOW-nye-snow-forecast.md (C1-C11), audited APPROVED (round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=[...]  (--param thumb=1 for the cover) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DURS = P.durs ? JSON.parse(P.durs) : [2.6, 4.6, 3.2, 2.9, 3.0, 4.2];
const LINES = [
  "Snow on New Year's Eve? It's in the forecast.",
  'Environment Canada now calls for periods of snow Thursday, with a high of minus three.',
  'More snow Thursday night, with a low of minus five.',
  "New Year's Day looks sunny, with a high of zero.",
  'Forecasts can change, so check before you head out.',
  "Snow for New Year's: love it or hate it? Drop your thoughts below.",
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .3, gap: .35, tail: 1.6 });
const sc = S.scenes;
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!:]+[.?!:]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const SRC = 'Environment and Climate Change Canada, Calgary forecast issued Mon Dec 28, 2026, 4:00 p.m.';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · 3D illustration';
const ICE = '#9fd3ff', SUN = '#ffd36e';

function band(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function drone(c, sky, u, o = {}) {
  const w = M.world({ sky, fog: { near: 4000, far: 22000, max: sky === 'night' ? .6 : .5 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower'), a = (o.a0 || 0) + (o.turn || 0) * u, r = M.lerp(o.r0 || 4200, o.r1 || 2600, u), ang = a * Math.PI / 180;
  const cam = M.camera({ pos: [tw[0] - Math.sin(ang) * r, tw[1] - Math.cos(ang) * r, M.lerp(o.h0 || 1500, o.h1 || 800, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H); w.render(c, cam);
}
function snow(c, t, o = {}) { M.weather(c, 'snow', t, W, H, { seed: 7, count: o.count || 260, speed: o.speed || .8, wind: o.wind || 18 }); }
function slam(c, s, t0, t, y, color, size = 230) { const k = M.seg(t, t0, t0 + .3, 'outBack'), s0 = M.lerp(1.5, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color, shadow: 18 }); c.restore(); }
function card(c, x, y, w, h, day, label, cond, temp, hi, k, t) {
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.4); c.translate(x + w / 2, y + h / 2 + (1 - k) * 80); const s = hi ? M.lerp(1, 1.08, M.seg(t, 2.2, 2.6, 'outBack')) : 1; c.scale(s, s); c.translate(-w / 2, -h / 2);
  M.rr(c, 0, 0, w, h, 26); c.fillStyle = hi ? 'rgba(18,46,86,.94)' : 'rgba(10,24,46,.86)'; c.fill(); if (hi) { c.strokeStyle = M.house.gold; c.lineWidth = 6; c.stroke(); }
  M.text(c, day, w / 2, 26, { size: 52, weight: 900, align: 'center', color: hi ? M.house.gold : '#fff' });
  if (label) M.text(c, label, w / 2, 96, { size: 30, weight: 800, align: 'center', color: '#fff', maxW: w - 20 });
  // icon
  const iy = 250; if (cond === 'snow') { c.fillStyle = '#c9d4e3'; [[-40, 0, 46], [10, -20, 56], [50, 4, 40]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(w / 2 + dx, iy + dy, r, 0, 7); c.fill(); });
      c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const fx = w / 2 - 60 + i * 24, fy = iy + 70 + ((t * 60 + i * 23) % 70); c.beginPath(); c.arc(fx, fy, 6, 0, 7); c.fill(); } }
  else { const g = c.createRadialGradient(w / 2, iy, 5, w / 2, iy, 95); g.addColorStop(0, SUN); g.addColorStop(.6, 'rgba(255,211,110,.9)'); g.addColorStop(1, 'rgba(255,211,110,0)'); c.fillStyle = g; c.beginPath(); c.arc(w / 2, iy, 95, 0, 7); c.fill(); }
  M.text(c, cond === 'snow' ? 'PERIODS' : 'SUNNY', w / 2, 380, { size: 36, weight: 800, align: 'center', color: '#fff' });
  if (cond === 'snow') M.text(c, 'OF SNOW', w / 2, 422, { size: 36, weight: 800, align: 'center', color: '#fff' });
  M.text(c, 'HIGH', w / 2, 486, { size: 30, weight: 800, align: 'center', color: '#c9d4e3' });
  M.text(c, temp, w / 2, 524, { size: 92, weight: 900, align: 'center', color: hi ? ICE : '#fff' });
  c.restore();
}
function thumb(c) {
  drone(c, 'overcast', .8); c.fillStyle = 'rgba(8,18,36,.42)'; c.fillRect(0, 0, W, H); snow(c, 3.3, { count: 300 }); band(c, 300, 1340, .6);
  M.text(c, 'SNOW ON', W / 2, 360, { size: 150, weight: 900, align: 'center', color: '#fff', shadow: 18 });
  M.text(c, "NEW YEAR'S EVE?", W / 2, 520, { size: 118, weight: 900, align: 'center', color: M.house.gold, shadow: 18 });
  M.text(c, 'HIGH −3°', W / 2, 760, { size: 210, weight: 900, align: 'center', color: ICE, shadow: 20 });
  M.chip(c, 'THU DEC 31 · FORECAST', W / 2, 1090, { align: 'center', size: 56, bg: '#ffffff', color: '#06101f' });
  M.header(c, window.LOGO, W, H);
}
window.PRELOAD = () => Promise.all([500, 600, 700, 800, 900].map(w => document.fonts.load(w + ' 20px "Fira Sans"')));
window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: P.thumb ? [{ dur: 1, draw: c => thumb(c) }] : [
  // S0 HOOK: grey snowy day, drone push; "HIGH −3°" slam at frame 0 with the hook text; chip from frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      drone(c, 'overcast', u, { a0: -35, turn: 45, r0: 5200, r1: 2400, h0: 1900, h1: 700 }); c.fillStyle = 'rgba(8,18,36,.40)'; c.fillRect(0, 0, W, H); snow(c, t + 3, { count: t > 1.6 ? 380 : 260 });
      const fl = 1 - M.seg(t, 1.6, 1.78); if (t > 1.6 && fl > 0) { c.fillStyle = `rgba(255,255,255,${.45 * fl})`; c.fillRect(0, 0, W, H); }
      band(c, 290, 1180, .58);
      M.kinetic(c, "SNOW ON NEW YEAR'S EVE?", t, CX, 360, { t0: -.2, size: 120, maxW: 860, every: .05, color: '#ffffff', highlight: ["NEW", "YEAR'S", 'EVE?'] });   // hook
      slam(c, 'HIGH −3°', -.12, t, 800, ICE, 200);                                                                             // C2
      if (t < 1.6) M.chip(c, 'THU DEC 31 · CALGARY FORECAST', CX, 1010, { align: 'center', size: 48, bg: M.house.gold, color: '#06101f' });   // C3
      else { const k = M.seg(t, 1.6, 1.9, 'outBack'); c.save(); c.translate(CX, 1010); c.scale(M.lerp(1.3, 1, Math.min(1, k)), M.lerp(1.3, 1, Math.min(1, k)));
        M.chip(c, 'PERIODS OF SNOW · THU DEC 31', 0, 0, { align: 'center', size: 52, bg: '#ffffff', color: '#06101f' }); c.restore(); }   // C1 C3
      M.source(c, SRC, 60, 1585, { size: 17 }); M.source(c, MAPC, 60, 1615, { size: 17 });
  } },
  // S1 THREE DAYS: cards slide in; THU (New Year's Eve) highlighted with light snow
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#5f7590'); g0.addColorStop(.55, '#20344f'); g0.addColorStop(1, M.house.navy); c.fillStyle = g0; c.fillRect(0, 0, W, H);
      snow(c, t + 9, { count: 160 });
      M.text(c, 'CALGARY FORECAST', CX, 300, { size: 56, weight: 900, align: 'center', color: M.house.gold, tracking: .06 });
      M.text(c, 'Environment Canada', CX, 372, { size: 38, weight: 700, align: 'center', color: '#e4ebf3' });
      const cw = 288, ch = 640, gap = 22, x0 = CX - (cw * 3 + gap * 2) / 2, y = 470;
      card(c, x0, y, cw, ch, 'WED', '', 'sun', '−1°', false, M.seg(t, .2, .6, 'outCubic'), t);                                // C4
      card(c, x0 + cw + gap, y, cw, ch, 'THU', "NEW YEAR'S EVE", 'snow', '−3°', true, M.seg(t, .5, .9, 'outCubic'), t);            // C1 C2 C3
      card(c, x0 + 2 * (cw + gap), y, cw, ch, 'FRI', "NEW YEAR'S DAY", 'sun', '0°', false, M.seg(t, .8, 1.2, 'outCubic'), t);       // C6
      M.chip(c, 'PERIODS OF SNOW THURSDAY', CX, 1220, { align: 'center', size: 48, bg: '#ffffff', color: '#06101f', alpha: M.seg(t, 2.4, 2.7) });
      M.source(c, SRC, 60, 1585, { size: 17 });
  } },
  // S2 THURSDAY NIGHT: night drone orbit in snow; LOW −5° counter rolls down
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[2].sceneDur, 'inOutCubic');
      drone(c, 'night', u, { a0: 40, turn: 25, r0: 3600, r1: 3000, h0: 1100, h1: 900 }); c.fillStyle = 'rgba(3,8,22,.45)'; c.fillRect(0, 0, W, H); snow(c, t + 5, { count: 300 });
      band(c, 300, 1200, .55);
      M.text(c, 'THU NIGHT', CX, 330, { size: 120, weight: 900, align: 'center', color: '#fff', shadow: 16 });                      // C5
      M.text(c, 'PERIODS OF SNOW', CX, 480, { size: 72, weight: 900, align: 'center', color: M.house.gold, shadow: 14, alpha: M.seg(t, .2, .5) });
      const k = M.seg(t, .5, 1.4, 'outExpo'), v = Math.round(M.lerp(0, -5, k));
      if (t > .45) { M.text(c, 'LOW', CX, 640, { size: 64, weight: 900, align: 'center', color: '#c9d4e3' });
        M.text(c, (v < 0 ? '−' : '') + Math.abs(v) + '°', CX, 720, { size: 260, weight: 900, align: 'center', color: ICE, shadow: 18 }); }   // C5
      M.source(c, SRC, 60, 1585, { size: 17 }); M.source(c, MAPC, 60, 1615, { size: 17 });
  } },
  // S3 NEW YEAR'S DAY: sunny day drone; HIGH 0°
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[3].sceneDur, 'outCubic');
      drone(c, 'winter', u, { a0: 120, turn: -15, r0: 4400, r1: 3200, h0: 1600, h1: 1100 });
      const sg = c.createRadialGradient(W * .8, 240, 10, W * .8, 240, 560); sg.addColorStop(0, `rgba(255,214,120,${.7 * M.seg(t, 0, .8)})`); sg.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = sg; c.fillRect(0, 0, W, 1000);
      band(c, 290, 1150, .5);
      M.text(c, 'FRI · JAN 1, 2027', CX, 330, { size: 78, weight: 900, align: 'center', color: '#fff', shadow: 14 });               // C6
      M.text(c, "NEW YEAR'S DAY", CX, 440, { size: 64, weight: 900, align: 'center', color: M.house.gold, shadow: 12 });
      M.text(c, 'SUNNY', CX, 560, { size: 120, weight: 900, align: 'center', color: SUN, shadow: 14, alpha: M.seg(t, .25, .5) });
      if (t > .6) slam(c, 'HIGH 0°', .6, t, 880, '#ffffff', 190);                                                                // C6
      M.source(c, SRC, 60, 1585, { size: 17 }); M.source(c, MAPC, 60, 1615, { size: 17 });
  } },
  // S4 FORECASTS CAN CHANGE
  { dur: sc[4].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#1b3558'); g0.addColorStop(1, M.house.navy); c.fillStyle = g0; c.fillRect(0, 0, W, H); snow(c, t + 13, { count: 180 });
      M.kinetic(c, 'FORECASTS CAN CHANGE', t, CX, 420, { t0: .05, size: 132, maxW: 860, every: .12, color: '#ffffff', highlight: ['CHANGE'] });   // C9
      M.text(c, 'Check before you head out', CX, 860, { size: 60, weight: 800, align: 'center', color: M.house.gold, alpha: M.seg(t, 1.0, 1.4) });
      M.chip(c, 'ISSUED MON DEC 28, 4:00 P.M.', CX, 1010, { align: 'center', size: 48, bg: '#ffffff', color: '#06101f', alpha: M.seg(t, 1.3, 1.6) });   // C7
      M.source(c, SRC, 60, 1585, { size: 17 });
  } },
  // S5 CLOSER (no end card)
  { dur: sc[5].sceneDur, draw: (c, t) => { const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#13294a'); g0.addColorStop(1, M.house.navy); c.fillStyle = g0; c.fillRect(0, 0, W, H); snow(c, t + 17, { count: 120 });
      M.closer(c, "Snow for New Year's: love it or hate it?", M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['love', 'hate'] }); } },
], overlay: P.thumb ? () => {} : (c, t, info) => {
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, capAt(t), W, H, { bottom: 1565 });
  if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
} });

window.CUES = P.thumb ? [] : [
  { t: 0.00, sfx: 'impact', gain: -4 }, { t: 1.58, sfx: 'whoosh', gain: -9 }, { t: 1.6, sfx: 'pop', gain: -7 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -7 }, { t: sc[1].sceneStart + .2, sfx: 'ticks', dur: 1.1, gain: -13 }, { t: sc[1].sceneStart + 2.2, sfx: 'pop', gain: -6 },
  { t: sc[2].sceneStart - .18, sfx: 'whoosh', gain: -8 }, { t: sc[2].sceneStart + .5, sfx: 'ticks', dur: .9, gain: -14 },
  { t: sc[3].sceneStart - .18, sfx: 'whoosh', gain: -8 }, { t: sc[3].sceneStart + .6, sfx: 'pop', gain: -6 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -8 },
  { t: sc[5].sceneStart, sfx: 'impact', gain: -6 },
];
