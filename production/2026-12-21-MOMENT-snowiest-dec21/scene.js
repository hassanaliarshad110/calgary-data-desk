/* Calgary Insight same-day moment, Dec 21, 2026: snowiest December 21 on record (preliminary, so far).
 * Lead: Data Explainer. Figures map to the claims table in packages/2026-12-21-MOMENT-snowiest-dec21.md (C1-C6).
 * Render: python3 motion/engine/render.py scene.js out.mp4 --geo motion/geo/calgary_base.json --workers 2 --param durs=[...]  (--param thumb=1 for the cover) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DURS = P.durs ? JSON.parse(P.durs) : [4.4, 7.6, 6.8, 2.6];
const TODAY = 30, TODAY_TXT = '30+', AS_OF = 'midnight to 6 p.m.', AS_OF_SRC = 'midnight to 6 p.m. (06Z to 00Z)';
const AX = Math.max(25, Math.ceil((TODAY + 4) / 5) * 5);   // C1 (set from the latest synoptic reports)
const LINES = [
  "More than thirty centimetres of snow at the Calgary airport today. And it's still coming down.",
  "That's already the most snow on any December twenty-first in records back to nineteen twenty-six. The old record was twelve centimetres, in twenty twenty.",
  "It's even more than any single December day in those records. The biggest was twenty-one point six, in nineteen twenty-seven.",
  'Did you shovel today? Yes or no?',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .3, tail: 1.4 }), sc = S.scenes;
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!:]+[.?!:]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · illustration';
const SRC0 = ['Environment Canada observations, Calgary Intl Airport (CYYC), Dec 21, 2026,', 'snowfall reported ' + AS_OF_SRC + ' · preliminary'];
const SRCH = ['Environment Canada daily climate data, Calgary airport, 1926–2025', 'Dec 21: 99 of 100 years with data (1992 missing)'];
const GOLD = M.house.gold, ICE = '#9fd3ff', INK = '#06101f', NAVY = M.house.navy;
// C3: Dec 21 total snow, 1926..2025 (cm); null = no data
const B = [0.8, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 2.0, 2.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 2.3, 2.5, 0.0, 0.0, 0.3, 0.0, 0.5, 0.0, 0.0, 0.0, 8.4, 1.3, 0.0, 0.0, 0.0, 5.1, 0.0, 1.8, 0.3, 1.0, 0.0, 5.6, 0.0, 0.8, 3.3, 0.5, 1.5, 0.0, 0.0, 0.3, 0.0, 0.0, 0.0, 0.2, 0.0, 0.4, 0.0, 2.6, 0.2, 0.0, 0.0, 0.0, 0.0, 0.3, 0.0, 0.0, 0.0, null, 0.0, 0.0, 0.0, 1.4, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.8, 2.0, 0.0, 2.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 12.0, 0.0, 0.2, 0.0, 0.0, 0.0];
// C5: biggest December days, 1926..2025 (cm)
const TOPD = [['Dec 5, 1927', 21.6], ['Dec 1, 1972', 19.1], ['Dec 9, 1975', 17.0], ['Dec 30, 1975', 16.3]];
const src = (c, a, y = 1600) => a.forEach((s, i) => M.source(c, s, 60, y + i * 32, { size: 22 }));
function shade(c, y0, y1, a) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function sky(c, a, b) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
const snow = (c, t, n, seed) => M.weather(c, 'snow', t, W, H, { count: n, wind: 45, seed });
function city(c, u) { const w = M.world({ sky: 'winter', fog: { near: 2500, far: 14000, max: .7 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower'); w.render(c, M.camera({ pos: [tw[0] - 2500 + 1500 * u, tw[1] - 3000 + 1500 * u, M.lerp(1300, 620, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H)); c.fillStyle = 'rgba(16,30,54,.45)'; c.fillRect(0, 0, W, H); }
function slam(c, s, t0, t, y, color, size) { const k = M.seg(t, t0, t0 + .3, 'outBack'), z = M.lerp(1.3, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(z, z); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color, shadow: 18 }); c.restore(); }

window.PRELOAD = () => Promise.all([500, 700, 800, 900].map(w => document.fonts.load(w + ' 20px "Fira Sans"')));
window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: P.thumb ? [{ dur: 1, draw: c => {
      city(c, .7); snow(c, 3, 900, 5); shade(c, 330, 1260, .62);
      M.text(c, 'SNOWIEST', W / 2, 400, { size: 130, weight: 900, align: 'center', color: '#fff', shadow: 14 });
      M.text(c, 'DEC 21', W / 2, 540, { size: 230, weight: 900, align: 'center', color: GOLD, shadow: 20 });
      M.text(c, 'ON RECORD', W / 2, 790, { size: 130, weight: 900, align: 'center', color: '#fff', shadow: 14 });
      M.text(c, TODAY_TXT + ' cm', W / 2, 950, { size: 150, weight: 900, align: 'center', color: ICE, shadow: 14 });
      M.chip(c, 'SO FAR · CALGARY', W / 2, 1150, { align: 'center', size: 56, bg: '#fff', color: INK }); M.header(c, window.LOGO, W, H); } }] : [
  // 0 HOOK: drone through heavy snow, today's number on screen at frame 0, RECORD slams in
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => { city(c, M.seg(t, 0, 4.6, 'outCubic')); snow(c, t + 3, 1000, 5); shade(c, 330, 1250, .55);
      slam(c, TODAY_TXT, -.12, t, 610, '#fff', 330);                                                                       // C1
      M.text(c, 'cm of snow today', CX, 790, { size: 100, weight: 900, align: 'center', color: ICE, shadow: 14 });
      if (t > 1.5) { slam(c, 'AND STILL', 1.5, t, 1010, GOLD, 130); slam(c, 'FALLING', 1.65, t, 1140, GOLD, 130); }         // C2
      M.chip(c, 'CALGARY AIRPORT · SO FAR', CX, 340, { align: 'center', size: 50, bg: '#fff', color: INK });
      src(c, SRC0); M.source(c, MAPC, 60, 1664, { size: 20 }); } },
  // 1 HISTORY: one bar per Dec 21 since 1926, record 2020 lights up, then today's bar shoots past the top
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => { sky(c, '#132c50', NAVY); snow(c, t + 20, 120, 13);
      const sp = sc[1].speech, x0 = 140, x1 = 900, yB = 1210, yT = 600, n = 101, bw = (x1 - x0) / n, X = i => x0 + i * bw, Y = v => yB - v / AX * (yB - yT);
      const tRec = sp * .62, tNow = sp * .25;
      M.text(c, 'SNOW ON DECEMBER 21', CX, 290, { size: 76, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'EACH YEAR SINCE 1926', CX, 372, { size: 76, weight: 900, align: 'center', color: GOLD });
      M.text(c, 'Calgary airport · one bar = one year', CX, 455, { size: 34, weight: 600, align: 'center', color: '#c9d4e3' });
      [...Array(AX / 5 + 1).keys()].map(i => i * 5).forEach(v => { c.fillStyle = `rgba(255,255,255,${v ? .14 : .5})`; c.fillRect(x0 - 12, Y(v), x1 - x0 + 24, v ? 2 : 4); M.text(c, String(v), x0 - 24, Y(v), { size: 32, weight: 700, align: 'right', base: 'middle', color: '#c9d4e3' }); });
      M.text(c, 'cm', x0 - 24, Y(AX) - 54, { size: 30, weight: 700, align: 'right', color: '#c9d4e3' });
      [[0, '1926'], [50, '1976'], [99, '2025']].forEach(([i, s]) => M.text(c, s, X(i) + bw / 2, yB + 16, { size: 30, weight: 700, align: 'center', color: '#c9d4e3' }));
      B.forEach((v, i) => { if (v === null) return; const a = Math.min(1, Math.max(0, M.seg(t, .1 + i * .02, .4 + i * .02, 'outCubic'))); if (!a) return; const hot = i === 94 && t >= tRec; c.fillStyle = hot ? GOLD : 'rgba(159,211,255,.75)'; const w = hot ? bw + 6 : Math.max(3, bw - 2); c.fillRect(X(i) + bw / 2 - w / 2, Y(Math.max(v, .15) * a), w, yB - Y(Math.max(v, .15) * a)); });
      const pr = M.seg(t, tRec, tRec + .3, 'outBack'); if (pr > 0) M.text(c, '2020: 12.0 cm', X(94) - 10, Y(12) - 60, { size: 48, weight: 900, align: 'right', color: GOLD, alpha: Math.min(1, pr), shadow: 10 });   // C4
      const k = M.seg(t, tNow, tNow + .9, 'outCubic'); if (k > 0) { const xn = X(100) + bw / 2, yn = Y(TODAY * k); c.fillStyle = '#fff'; c.fillRect(xn - 10, yn, 20, yB - yn);       // C1
        M.text(c, 'TODAY', xn - 14, yn - 108, { size: 52, weight: 900, align: 'right', color: '#fff', alpha: k, shadow: 10 }); M.text(c, TODAY_TXT + ' cm', xn - 14, yn - 56, { size: 52, weight: 900, align: 'right', color: ICE, alpha: k, shadow: 10 }); }
      const e = tRec + .6; if (t > e) M.text(c, 'NEW RECORD FOR THE DATE', CX, 1285, { size: 64, weight: 900, align: 'center', color: '#fff', alpha: Math.min(1, M.seg(t, e, e + .3)) });   // C3
      M.chip(c, 'PRELIMINARY', CX, 525, { align: 'center', size: 40, bg: INK, color: '#fff' });
      src(c, SRCH); } },
  // 2 RANKED BARS: biggest December days on record vs today (so far)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => { sky(c, '#16345f', NAVY); snow(c, t + 40, 90, 17);
      const sp = sc[2].speech, rows = [['TODAY (so far)', TODAY, true], ...TOPD.map(([a, v]) => [a, v, false])], x0 = 90, xm = 930, V = v => (xm - x0) * v / AX, y0 = 545, rh = 140;
      M.text(c, 'BIGGEST DECEMBER', CX, 300, { size: 80, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'SNOW DAYS', CX, 388, { size: 80, weight: 900, align: 'center', color: GOLD });
      M.text(c, 'Calgary airport · December days, 1926–2025', CX, 470, { size: 34, weight: 600, align: 'center', color: '#c9d4e3' });
      rows.forEach(([lab, v, me], i) => { const st = me ? sp * .05 : .25 + i * .18, a = Math.min(1, Math.max(0, M.seg(t, st, st + .5, 'outCubic'))), y = y0 + i * rh; if (!a) return;
        M.text(c, lab, x0, y, { size: 44, weight: 800, color: me ? '#fff' : '#c9d4e3', alpha: a });
        M.rr(c, x0, y + 58, Math.max(8, V(v) * a), 62, 12); c.fillStyle = me ? GOLD : 'rgba(159,211,255,.8)'; c.fill();
        M.text(c, (me ? TODAY_TXT : v.toFixed(1)) + ' cm', Math.min(x0 + V(v) * a - 18, xm - 18), y + 89, { size: 42, weight: 900, align: 'right', base: 'middle', color: INK, shadow: false, alpha: a }); });   // C5
      const e = sp * .45; if (t > e) slam(c, '#1 SO FAR', e, t, 1290, GOLD, 110);                                            // C6
      M.chip(c, 'PRELIMINARY · DAY NOT OVER', CX, 1345, { align: 'center', size: 40, bg: INK, color: '#fff' });
      src(c, ['Environment Canada daily climate data, Calgary airport, December 1926–2025', '3,073 December days with data; today: ' + AS_OF + ', preliminary']); } },
  // 3 CLOSER
  { dur: sc[3].sceneDur, draw: (c, t) => { city(c, .5 + t * .06); c.fillStyle = 'rgba(8,18,36,.6)'; c.fillRect(0, 0, W, H); snow(c, t + 30, 700, 11);
      M.closer(c, 'Did you shovel today? Yes or no?', M.seg(t, 0, sc[3].sceneDur, 'linear'), W, H, { highlight: ['shovel', 'Yes', 'no?'] }); } },
], overlay: P.thumb ? () => {} : (c, t, info) => {
  const mid = S.total / 2, pillOn = S.total > 25 && Math.abs(t - mid) < 1.1;
  if (t > 3 && info.index < 3 && !pillOn) M.header(c, window.LOGO, W, H);
  if (info.index < 3) M.caption(c, capAt(t), W, H, { bottom: 1575 });
  if (S.total > 25) { c.save(); c.translate(0, -80); M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); c.restore(); }
} });
window.CUES = [
  { t: 0, sfx: 'impact', gain: -4 }, { t: 1.5, sfx: 'impact', gain: -6 }, { t: 0, sfx: 'wind', dur: sc[1].sceneStart, gain: -18 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[1].sceneStart + .1, sfx: 'ticks', dur: 2, gain: -15 },
  { t: sc[1].sceneStart + sc[1].speech * .25, sfx: 'riser', dur: .9, gain: -10 }, { t: sc[1].sceneStart + sc[1].speech * .62, sfx: 'pop', gain: -7 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[2].sceneStart + sc[2].speech * .45, sfx: 'impact', gain: -7 },
  { t: sc[3].sceneStart, sfx: 'impact', gain: -6 },
];
