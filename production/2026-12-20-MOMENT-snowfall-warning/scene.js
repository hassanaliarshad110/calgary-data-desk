/* Calgary Insight same-day moment, Dec 20, 2026: snowfall warning, 20 to 30 cm.
 * Lead: Data Explainer. Figures map to the claims table in packages/2026-12-20-MOMENT-snowfall-warning.md (C1-C5).
 * Render: python3 motion/engine/render.py scene.js out.mp4 --geo motion/geo/calgary_base.json --workers 2 --param durs=[...]  (--param thumb=1 for the cover) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DURS = P.durs ? JSON.parse(P.durs) : [4.6, 6.2, 5.2, 11.0, 2.8];
const LINES = [
  'Twenty to thirty centimetres of snow. Calgary is under a snowfall warning.',
  'Environment Canada expects it to start this evening, intensify overnight, and add up by Tuesday morning.',
  "So far this December, the airport hasn't recorded any measurable snowfall. Zero, through Saturday.",
  "And twenty centimetres in three straight December days is rare. Since nineteen twenty-six, it's on record in only three years.",
  'Tomorrow morning: driving, or staying home?',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .3, tail: 1.4 }), sc = S.scenes;
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!:]+[.?!:]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · illustration';
const SRCW = ['Environment Canada snowfall warning, City of Calgary,', 'updated 10:34 a.m., Dec 20, 2026'];
const GOLD = M.house.gold, ICE = '#9fd3ff', INK = '#06101f', NAVY = M.house.navy;
// C5: largest snowfall over 3 consecutive December days, 1926..2025 (cm)
const B = [11.5, 27.7, 4.8, 11.4, 12.8, 14.5, 5.5, 15.2, 2.5, 9.6, 3.6, 6.9, 7.6, 1.8, 5.1, 5.0, 3.0, 1.8, 2.8, 8.3, 8.4, 4.1, 9.7, 14.2, 2.5, 15.5, 0.5, 14.0, 1.0, 19.0, 10.5, 3.8, 3.3, 9.9, 14.7, 9.6, 6.9, 11.9, 11.4, 9.7, 5.6, 9.1, 12.7, 3.3, 11.5, 14.0, 19.9, 7.1, 5.1, 22.3, 5.1, 6.3, 4.1, 11.2, 12.5, 2.6, 5.8, 7.0, 6.2, 15.6, 1.8, 3.8, 5.1, 8.2, 5.4, 1.6, 9.0, 3.6, 4.4, 11.0, 12.2, 9.2, 11.4, 3.0, 8.0, 7.0, 12.8, 1.0, 8.2, 2.8, 8.2, 2.4, 13.2, 14.6, 10.0, 6.6, 8.4, 15.6, 6.4, 7.3, 14.0, 16.8, 11.3, 10.1, 27.2, 8.2, 10.5, 17.2, 4.2, 6.6];
const HIT = { 1927: 27.7, 1975: 22.3, 2020: 27.2 };
const src = (c, a, y = 1600) => a.forEach((s, i) => M.source(c, s, 60, y + i * 32, { size: 22 }));
function shade(c, y0, y1, a) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function sky(c, a, b) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
const snow = (c, t, n, seed) => M.weather(c, 'snow', t, W, H, { count: n, wind: 45, seed });
function city(c, u) { const w = M.world({ sky: 'winter', fog: { near: 3500, far: 20000, max: .6 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower'); w.render(c, M.camera({ pos: [tw[0] - 2500 + 1500 * u, tw[1] - 3000 + 1500 * u, M.lerp(1300, 620, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H)); c.fillStyle = 'rgba(16,30,54,.42)'; c.fillRect(0, 0, W, H); }
function slam(c, s, t0, t, y, color, size) { const k = M.seg(t, t0, t0 + .3, 'outBack'), z = M.lerp(1.3, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(z, z); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color, shadow: 18 }); c.restore(); }

window.PRELOAD = () => Promise.all([500, 800, 900].map(w => document.fonts.load(w + ' 20px "Fira Sans"')));
window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: P.thumb ? [{ dur: 1, draw: c => {
      city(c, .7); snow(c, 3, 800, 5); shade(c, 330, 1260, .62);
      M.text(c, 'CALGARY', W / 2, 440, { size: 120, weight: 900, align: 'center', color: '#fff', shadow: 14 });
      M.text(c, '20–30', W / 2, 570, { size: 330, weight: 900, align: 'center', color: '#fff', shadow: 20 });
      M.text(c, 'cm', W / 2, 850, { size: 130, weight: 900, align: 'center', color: ICE, shadow: 14 });
      M.text(c, 'SNOWFALL WARNING', W / 2, 1030, { size: 104, weight: 900, align: 'center', color: GOLD, shadow: 14 }); M.chip(c, 'FORECAST', W / 2, 1170, { align: 'center', size: 56, bg: '#fff', color: INK }); M.header(c, window.LOGO, W, H); } }] : [
  // 0 HOOK: drone through falling snow, 20-30 cm on screen at frame 0, SNOWFALL WARNING slams in
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => { city(c, M.seg(t, 0, 4.6, 'outCubic')); snow(c, t + 3, 800, 5); shade(c, 330, 1200, .55);
      slam(c, '20–30', -.12, t, 600, '#fff', 310);                                                                       // C1
      M.text(c, 'cm of snow', CX, 760, { size: 120, weight: 900, align: 'center', color: ICE, shadow: 14 });
      if (t > 1.5) { slam(c, 'SNOWFALL', 1.5, t, 990, GOLD, 150); slam(c, 'WARNING', 1.65, t, 1130, GOLD, 150); }         // C2
      M.chip(c, 'CALGARY · FORECAST', CX, 340, { align: 'center', size: 50, bg: '#fff', color: INK });
      src(c, SRCW); M.source(c, MAPC, 60, 1664, { size: 20 }); } },
  // 1 TIMING: night sky, snowbank rises against a ruler into the 20-30 band
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => { const sp = sc[1].speech; sky(c, '#0a1730', '#27436e'); snow(c, t + 8, 300 + 500 * M.seg(t, sp * .3, sp * .6), 9);
      const y0 = 1330, Y = v => y0 - v * 25, k = .4 * M.seg(t, sp * .3, sp * .7, 'inOutSine') + .6 * M.seg(t, sp * .7, sp * .95, 'inOutCubic'), lv = 20 * k;
      c.fillStyle = 'rgba(159,211,255,.26)'; c.fillRect(0, Y(30), W, Y(20) - Y(30));
      // snowbank, full width down to the bottom edge
      c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, Y(lv) + 9 * Math.sin(x * .011 + 1) * k + 6 * Math.sin(x * .027) * k); c.lineTo(W, H); c.closePath(); const g = c.createLinearGradient(0, Y(lv), 0, H); g.addColorStop(0, '#f4f9ff'); g.addColorStop(.5, '#b9cfe8'); g.addColorStop(1, '#3d5880'); c.fillStyle = g; c.fill();
      M.rr(c, 70, Y(31), 120, y0 - Y(31) + 60, 14); c.fillStyle = GOLD; c.fill();
      for (let v = 0; v <= 30; v += 5) { c.fillStyle = INK; c.fillRect(150, Y(v) - 3, 40, 6); M.text(c, String(v), 140, Y(v), { size: 42, weight: 800, align: 'right', base: 'middle', color: INK, shadow: false }); }
      M.text(c, 'cm', 130, Y(31) - 50, { size: 44, weight: 800, align: 'center', color: GOLD });
      const on = [sp * .22, sp * .5, sp * .72], L = [['THIS EVENING', 'starts'], ['OVERNIGHT', 'intensifies'], ['BY TUESDAY MORNING', '20–30 cm']], n = on.filter(q => t >= q).length;   // C3, C1
      L.forEach(([a, b], i) => { if (i !== Math.max(0, n - 1)) return; const p = M.seg(t, i ? on[i] : 0, (i ? on[i] : 0) + .3, 'outBack');
        M.chip(c, a, CX + 40, 275, { align: 'center', size: 58, bg: '#fff', color: INK, alpha: Math.min(1, p) }); M.text(c, b, CX + 40, 372, { size: i === 2 ? 150 : 130, weight: 900, align: 'center', color: i === 2 ? GOLD : '#fff', shadow: 16, alpha: Math.min(1, p) }); });
      M.chip(c, 'FORECAST, NOT A MEASUREMENT', CX + 60, 1225, { align: 'center', size: 42, bg: INK, color: '#fff' });
      src(c, SRCW); } },
  // 2 ZERO: 19 December days, each 0
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => { sky(c, '#16345f', NAVY); const sp = sc[2].speech;
      M.text(c, 'NEW SNOWFALL', CX, 302, { size: 84, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'THIS DECEMBER', CX, 386, { size: 84, weight: 900, align: 'center', color: GOLD });
      const cols = 5, tw = 160, th = 136, gap = 14, x0 = CX - (cols * tw + (cols - 1) * gap) / 2, y0 = 490;
      for (let i = 0; i < 19; i++) { const a = Math.min(1, Math.max(0, M.seg(t, .1 + i * .09, .35 + i * .09, 'outBack'))), x = x0 + (i % cols) * (tw + gap), y = y0 + Math.floor(i / cols) * (th + gap);
        c.save(); c.globalAlpha = a; M.rr(c, x, y, tw, th, 16); c.fillStyle = 'rgba(159,211,255,.16)'; c.fill(); M.text(c, 'Dec ' + (i + 1), x + tw / 2, y + 30, { size: 30, weight: 700, align: 'center', base: 'middle', color: '#c9d4e3' }); M.text(c, '0', x + tw / 2, y + 88, { size: 72, weight: 900, align: 'center', base: 'middle', color: '#fff' }); c.restore(); }
      const z = sp * .6; if (t > z) slam(c, '0 cm', z, t, 1195, ICE, 190);                                                 // C4
      M.text(c, 'Dec 1 to 19 · Calgary airport · preliminary', CX, 1315, { size: 38, weight: 700, align: 'center', color: '#fff', alpha: M.seg(t, z, z + .3) });
      src(c, ['Environment Canada daily climate data, Calgary airport, December 2026', 'Trace amounts on 5 days not counted']); } },
  // 3 HISTORY: one bar per December, 20 cm line, three light up
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => { sky(c, '#132c50', NAVY); snow(c, t + 20, 90, 13);
      const sp = sc[3].speech, x0 = 130, x1 = 940, yB = 1210, yT = 560, bw = (x1 - x0) / 100, X = y => x0 + (y - 1926) * bw, Y = v => yB - v / 30 * (yB - yT), at = { 1927: sp * .58, 1975: sp * .69, 2020: sp * .8 };
      M.text(c, 'MOST SNOW IN 3 DAYS,', CX, 285, { size: 74, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'EVERY DECEMBER', CX, 362, { size: 74, weight: 900, align: 'center', color: GOLD });
      M.text(c, 'Calgary airport · 1926 to 2025 · one bar = one year', CX, 450, { size: 34, weight: 600, align: 'center', color: '#c9d4e3' });
      [0, 10, 20, 30].forEach(v => { c.fillStyle = `rgba(255,255,255,${v ? .14 : .5})`; c.fillRect(x0 - 12, Y(v), x1 - x0 + 24, v ? 2 : 4); M.text(c, String(v), x0 - 24, Y(v), { size: 34, weight: 700, align: 'right', base: 'middle', color: '#c9d4e3' }); });
      M.text(c, 'cm', x0 - 24, Y(30) - 56, { size: 32, weight: 700, align: 'right', color: '#c9d4e3' });
      [1926, 1950, 1975, 2000, 2025].forEach(y => M.text(c, String(y), X(y) + bw / 2, yB + 16, { size: 32, weight: 700, align: 'center', color: '#c9d4e3' }));
      B.forEach((v, i) => { const yr = 1926 + i, a = Math.min(1, Math.max(0, M.seg(t, .25 + i * .03, .6 + i * .03, 'outCubic'))); if (!a) return; const hot = at[yr] && t >= at[yr]; c.fillStyle = hot ? GOLD : 'rgba(159,211,255,.72)'; const w = hot ? bw + 5 : bw - 2; c.fillRect(X(yr) + bw / 2 - w / 2, Y(v * a), w, yB - Y(v * a)); });
      const q = M.seg(t, .5, 1.3, 'outCubic'); c.strokeStyle = '#fff'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x0, Y(20)); c.lineTo(M.lerp(x0, x1, q), Y(20)); c.stroke(); c.setLineDash([]);
      M.text(c, '20 cm', X(1950), Y(20) - 58, { size: 48, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, 1, 1.3), shadow: 8 });
      [[1927, 'left', 0], [1975, 'center', 0], [2020, 'right', 34]].forEach(([y, al, dx]) => { const p = M.seg(t, at[y], at[y] + .3, 'outBack'); if (p > 0) M.text(c, `${y}: ${HIT[y]}`, X(y) + dx, Y(HIT[y]) - 62, { size: 50, weight: 900, align: al, color: GOLD, alpha: Math.min(1, p), shadow: 10 }); });   // C5
      const e = at[1927] - 1.2; if (t > e) { const p = Math.min(1, M.seg(t, e, e + .3)); M.text(c, '3 of 100 Decembers: 20 cm+ in 3 days', CX, 1290, { size: 52, weight: 900, align: 'center', color: '#fff', alpha: p }); }
      src(c, ['Environment Canada daily climate data, Calgary airport, 1926–2025', 'Days missing: 11 in 1992, 8 in 2020, 1 to 3 in 1993, 2012, 2013, 2015, 2016']); } },
  // 4 CLOSER
  { dur: sc[4].sceneDur, draw: (c, t) => { city(c, .5 + t * .06); c.fillStyle = 'rgba(8,18,36,.6)'; c.fillRect(0, 0, W, H); snow(c, t + 30, 600, 11);
      M.closer(c, 'Tomorrow morning: driving, or staying home?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['driving', 'staying', 'home'] }); } },
], overlay: P.thumb ? () => {} : (c, t, info) => {
  if (t > 3 && info.index < 4) M.header(c, window.LOGO, W, H);
  if (info.index < 4) M.caption(c, capAt(t), W, H, { bottom: 1575 });
  if (S.total > 25) { const mid = S.total / 2; c.save(); c.translate(0, -32); M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); c.restore(); }
} });
window.CUES = [
  { t: 0, sfx: 'impact', gain: -4 }, { t: 1.5, sfx: 'impact', gain: -6 }, { t: 0, sfx: 'wind', dur: sc[2].sceneStart, gain: -19 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[1].sceneStart + sc[1].speech * .72, sfx: 'pop', gain: -8 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[2].sceneStart + .1, sfx: 'ticks', dur: 1.7, gain: -15 }, { t: sc[2].sceneStart + sc[2].speech * .6, sfx: 'impact', gain: -8 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[3].sceneStart + .3, sfx: 'ticks', dur: 3, gain: -15 },
  ...[.58, .69, .8].map(f => ({ t: sc[3].sceneStart + sc[3].speech * f, sfx: 'pop', gain: -7 })),
  { t: sc[4].sceneStart, sfx: 'impact', gain: -6 },
];
