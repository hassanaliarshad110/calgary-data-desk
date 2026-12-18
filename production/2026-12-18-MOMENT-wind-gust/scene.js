/* Calgary Insight same-day moment, Dec 18, 2026: 88.6 km/h gust at the Calgary airport.
 * Lead: Data Explainer. Figures map to the claims table in packages/2026-12-18-MOMENT-wind-gust.md (C1-C6).
 * Render: python3 motion/engine/render.py scene.js out.mp4 --geo motion/geo/calgary_base.json --workers 2 --param durs=[...]  (--param thumb=1 for the cover) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DURS = P.durs ? JSON.parse(P.durs) : [6.4, 6.6, 9.6, 2.4];
const LINES = [
  'Eighty-eight point six kilometres an hour. That gust hit the Calgary airport just before four this afternoon.',
  'In that same hour, the temperature fell from seven degrees to one point three, with light snow and blowing dust.',
  "In daily gust records back to nineteen fifty-five, only one December eighteenth was stronger: ninety-two, in nineteen sixty-five. Today's reading is preliminary.",
  'Were you inside or outside when it hit?',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .35, tail: 1.6 }), sc = S.scenes;
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!:]+[.?!:]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const SRC = ['Environment Canada hourly observations (data: NAV CANADA),', 'Calgary Intl A, Dec 18, 2026 · preliminary'];
const SRC2 = ['Environment Canada daily climate data, Calgary Intl A, 1955–2025;', 'today: hourly observation, preliminary'];
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · illustration';
const BL = (a, b, k) => M.css(M.blend(a, b, k));
const GOLD = M.house.gold, ICE = '#9fd3ff', WARM = '#ff7a3d', INK = '#06101f';
// C5: Dec 18 daily peak gust, 1955..2025 (0 = listed as under 31 km/h)
const G = [0,61,64,66,63,0,0,0,0,0,92,85,56,51,0,0,39,69,0,55,56,53,0,37,67,59,0,0,0,57,33,46,72,37,0,87,39,32,61,54,39,0,48,70,74,56,37,0,33,46,0,83,44,0,61,0,32,46,57,0,37,74,37,48,59,42,42,48,45,49,39];
const src = (c, a) => a.forEach((s, i) => M.source(c, s, 60, 1600 + i * 32, { size: 22 }));
function shade(c, y0, y1, a) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
// wind: long near-horizontal streaks + snow flecks + dust, moving left to right
function wind(c, t, k = 1, dust = 0) { const r = M.rng(5); c.save(); c.lineCap = 'round';
  for (let i = 0; i < 150 * k; i++) { const d = .25 + r() * .75, L = 90 + 330 * d * r(), sp = 1500 + 1900 * d, x = (r() * (W + 900) + t * sp) % (W + 900) - 450, y = r() * H + Math.sin(t * 3 + i) * 10;
    c.strokeStyle = `rgba(255,255,255,${.10 + .28 * d})`; c.lineWidth = 1 + 3.2 * d; c.beginPath(); c.moveTo(x, y); c.lineTo(x - L, y - L * .09); c.stroke(); }
  for (let i = 0; i < 170 * k; i++) { const d = .3 + r() * .7, x = (r() * (W + 100) + t * (900 + 900 * d)) % (W + 100) - 50, y = (r() * H + t * 150 * d) % H; c.fillStyle = `rgba(255,255,255,${.35 + .5 * d})`; c.beginPath(); c.ellipse(x, y, 3 + 6 * d, 2 + 2.4 * d, .1, 0, 7); c.fill(); }
  if (dust > 0) for (let i = 0; i < 26; i++) { const x = (r() * (W + 800) + t * (500 + 500 * r())) % (W + 800) - 400, y = 1150 + r() * 800, R = 130 + 200 * r(), g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(176,146,106,${.30 * dust})`); g.addColorStop(1, 'rgba(176,146,106,0)'); c.fillStyle = g; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
  c.restore(); }
function city(c, u, sky = 'overcast') { const w = M.world({ sky, fog: { near: 3500, far: 20000, max: .6 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower'); w.render(c, M.camera({ pos: [tw[0] - 2500 + 1500 * u, tw[1] - 3000 + 1500 * u, M.lerp(1300, 620, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H)); c.fillStyle = 'rgba(16,30,54,.38)'; c.fillRect(0, 0, W, H); }
function slam(c, s, t0, t, y, color, size) { const k = M.seg(t, t0, t0 + .3, 'outBack'), z = M.lerp(1.35, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(z, z); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color, shadow: 18 }); c.restore(); }

window.PRELOAD = () => Promise.all([500, 800, 900].map(w => document.fonts.load(w + ' 20px "Fira Sans"')));
window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: P.thumb ? [{ dur: 1, draw: c => {
      city(c, .75); wind(c, .4, 1.2, .5); shade(c, 360, 1150, .62);
      M.text(c, 'CALGARY, TODAY', W / 2, 440, { size: 92, weight: 900, align: 'center', color: '#fff', shadow: 14 });
      M.text(c, '88.6', W / 2, 560, { size: 410, weight: 900, align: 'center', color: '#fff', shadow: 20 });
      M.text(c, 'KM/H GUST', W / 2, 965, { size: 136, weight: 900, align: 'center', color: GOLD, shadow: 14 }); M.header(c, window.LOGO, W, H); } }] : [
  // 0 HOOK: drone in streaking wind, 88.6 on screen at frame 0; at ~2.75 s cut to a full-frame gauge whose needle whips to 88.6
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => { const CUT = 2.75;
      if (t < CUT) { city(c, M.seg(t, 0, 4, 'outCubic')); wind(c, t, 1.1); shade(c, 360, 1060, .55);
        slam(c, '88.6', -.12, t, 590, '#fff', 400);                                                                    // C1
        M.text(c, 'KM/H', CX, 790, { size: 150, weight: 900, align: 'center', color: GOLD, shadow: 14 });
        M.source(c, MAPC, 60, 1664, { size: 20 }); }
      else { const u = t - CUT, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#22385c'); g.addColorStop(1, M.house.navy); c.fillStyle = g; c.fillRect(0, 0, W, H); wind(c, t, .8);
        const gx = CX, gy = 850, R = 430, A = v => Math.PI * (1 + v / 120), val = 88.6 * M.seg(u, .05, .8, 'outExpo'), v = u > .8 ? 88.6 : val;
        c.lineWidth = 46; c.strokeStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.arc(gx, gy, R, Math.PI, 2 * Math.PI); c.stroke();
        c.strokeStyle = GOLD; c.beginPath(); c.arc(gx, gy, R, Math.PI, A(Math.max(.1, Math.min(v, 120)))); c.stroke();
        for (let q = 0; q <= 120; q += 20) { const a = A(q); M.text(c, String(q), gx + Math.cos(a) * (R - 82), gy + Math.sin(a) * (R - 82), { size: 44, weight: 700, align: 'center', base: 'middle', color: '#dbe5f1' }); }
        const jit = u > .8 ? Math.sin(u * 40) * .35 : 0, a = A(v + jit); c.strokeStyle = '#fff'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(a) * (R - 130), gy + Math.sin(a) * (R - 130)); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(gx, gy, 30, 0, 7); c.fill();
        M.text(c, u > .8 ? '88.6' : Math.max(0, Math.min(v, 88.6)).toFixed(1), gx, 925, { size: 230, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'km/h gust', gx, 1155, { size: 64, weight: 800, align: 'center', color: GOLD });
        M.chip(c, 'CALGARY AIRPORT', CX, 275, { align: 'center', size: 50, bg: '#fff', color: INK, alpha: M.seg(u, .5, .8) });
        M.chip(c, 'JUST BEFORE 4 P.M.', CX, 1270, { align: 'center', size: 56, bg: GOLD, color: INK, alpha: M.seg(u, 1.7, 2.0) }); }                     // C2
      src(c, SRC); } },
  // 1 TEMPERATURE: mild sky turns grey, thermometer falls 7.0 -> 1.3, then snow and dust arrive
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => { const T0 = 2.0, k = M.seg(t, T0, T0 + 1.9, 'inOutCubic'), v = k >= 1 ? 1.3 : M.lerp(7, 1.3, k);
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, BL('#3f76b5', '#3a4757', k)); g.addColorStop(.6, BL('#b9875c', '#6b7683', k)); g.addColorStop(1, BL('#3a2d2a', '#4d4438', k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
      wind(c, t, .35 + .85 * k, M.seg(t, 4.6, 5.4)); shade(c, 200, 1440, .42);
      const x = 250, y0 = 430, y1 = 1190, Y = q => y1 - 70 - (q / 10) * (y1 - y0 - 110), col = BL(WARM, ICE, k);
      M.rr(c, x - 48, y0, 96, y1 - y0, 48); c.fillStyle = 'rgba(255,255,255,.22)'; c.fill(); c.fillStyle = col; M.rr(c, x - 28, Y(v), 56, y1 - Y(v), 28); c.fill(); c.beginPath(); c.arc(x, y1 + 20, 92, 0, 7); c.fill();
      [0, 5, 10].forEach(q => { c.fillStyle = '#fff'; c.fillRect(x + 54, Y(q) - 2, 34, 5); M.text(c, q + '°', x + 100, Y(q), { size: 42, weight: 700, base: 'middle', color: '#fff', shadow: 6 }); });
      M.chip(c, 'SAME HOUR: 3 TO 4 P.M.', CX, 285, { align: 'center', size: 50, bg: '#fff', color: INK });
      M.text(c, v.toFixed(1) + '°C', 690, 560, { size: 190, weight: 900, align: 'center', color: '#fff', shadow: 14 });                                                // C3
      if (k >= 1) M.text(c, 'from 7.0°C', 690, 775, { size: 64, weight: 800, align: 'center', color: WARM, shadow: 10 });
      M.chip(c, 'LIGHT SNOW', 690, 930, { align: 'center', size: 56, bg: ICE, color: INK, alpha: M.seg(t, sc[1].speech * .74, sc[1].speech * .74 + .25) });
      M.chip(c, 'BLOWING DUST', 690, 1060, { align: 'center', size: 56, bg: '#d8b98a', color: INK, alpha: M.seg(t, sc[1].speech * .87, sc[1].speech * .87 + .25) });       // C4
      src(c, [...SRC]); M.source(c, 'Weather: airport METAR report, 3:49 p.m.', 60, 1664, { size: 22 }); } },
  // 2 HISTORY: one dot per Dec 18, 1955-2025, then today
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#132c50'); g.addColorStop(1, M.house.navy); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const sp = sc[2].speech, x0 = 130, x1 = 935, yB = 1230, yT = 520, X = y => x0 + (y - 1955) / 71 * (x1 - x0), Y = v => yB - v / 100 * (yB - yT), t65 = sp * .55, tT = sp * .82;
      M.text(c, 'STRONGEST GUST,', CX, 292, { size: 76, weight: 900, align: 'center', color: '#fff' }); M.text(c, 'EVERY DEC 18', CX, 370, { size: 76, weight: 900, align: 'center', color: GOLD });
      M.text(c, 'Calgary airport · 1955 to 2026 · one dot = one year', CX, 456, { size: 34, weight: 600, align: 'center', color: '#c9d4e3' });
      for (let v = 0; v <= 100; v += 20) { c.fillStyle = `rgba(255,255,255,${v ? .13 : .5})`; c.fillRect(x0 - 12, Y(v), x1 - x0 + 24, v ? 2 : 4); M.text(c, String(v), x0 - 24, Y(v), { size: 32, weight: 700, align: 'right', base: 'middle', color: '#c9d4e3' }); }
      M.text(c, 'km/h', x0 - 24, Y(100) - 50, { size: 30, weight: 700, align: 'right', color: '#c9d4e3' });
      [1955, 1975, 1995, 2015].forEach(y => M.text(c, String(y), X(y), yB + 18, { size: 32, weight: 700, align: 'center', color: '#c9d4e3' }));
      G.forEach((v, i) => { const a = M.seg(t, .25 + i * .035, .5 + i * .035, 'outBack'); if (a <= 0) return; const hot = i === 10, p = hot ? M.seg(t, t65, t65 + .3, 'outBack') : 0; c.beginPath();
        if (!v) { c.arc(X(1955 + i), Y(0) - 14, 8 * Math.min(1, a), 0, 7); c.strokeStyle = 'rgba(201,212,227,.75)'; c.lineWidth = 3; c.stroke(); } else { c.arc(X(1955 + i), M.lerp(Y(0), Y(v), Math.min(1, a)), (11 + 9 * p) * Math.min(1, a), 0, 7); c.fillStyle = p > 0 ? WARM : ICE; c.fill(); } });
      if (t > t65) M.text(c, '1965: 92', X(1965) + 32, Y(92) - 30, { size: 54, weight: 900, color: WARM, alpha: M.seg(t, t65, t65 + .2) });
      const q = M.seg(t, 3.0, 3.4, 'outBack'); if (q > 0) { const pul = 1 + .12 * Math.sin(t * 6); c.strokeStyle = 'rgba(247,181,0,.55)'; c.setLineDash([12, 12]); c.lineWidth = 4; c.beginPath(); c.moveTo(X(2026), Y(88.6)); c.lineTo(M.lerp(X(2026), x0, M.seg(t, 3.3, 4.2, 'outCubic')), Y(88.6)); c.stroke(); c.setLineDash([]);
        c.fillStyle = GOLD; c.beginPath(); c.arc(X(2026), Y(88.6), 22 * Math.min(1, q) * pul, 0, 7); c.fill(); M.text(c, 'TODAY SO FAR: 88.6', X(2026) + 30, Y(88.6) - 76, { size: 46, weight: 900, align: 'right', color: GOLD, alpha: Math.min(1, q), shadow: 10 }); }
      M.text(c, '○ listed as under 31 km/h (no exact value)', CX, 1300, { size: 32, weight: 600, align: 'center', color: '#c9d4e3', alpha: M.seg(t, 2.0, 2.4) });
      M.chip(c, 'PRELIMINARY', CX, 1350, { align: 'center', size: 48, bg: '#fff', color: INK, alpha: M.seg(t, tT, tT + .3) });                                        // C6
      src(c, SRC2); } },
  // 3 CLOSER
  { dur: sc[3].sceneDur, draw: (c, t) => { city(c, .5 + t * .06); c.fillStyle = 'rgba(8,18,36,.62)'; c.fillRect(0, 0, W, H); wind(c, t, .7);
      M.closer(c, 'Were you inside or outside when it hit?', M.seg(t, 0, sc[3].sceneDur, 'linear'), W, H, { highlight: ['inside', 'outside'] }); } },
], overlay: P.thumb ? () => {} : (c, t, info) => {
  if (t > 3 && info.index < 3) M.header(c, window.LOGO, W, H);
  if (info.index < 3) M.caption(c, capAt(t), W, H, { bottom: 1575 });
  if (S.total > 25) { const mid = S.total / 2; c.save(); c.translate(0, -32); M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); c.restore(); }
} });
window.CUES = [
  { t: 0, sfx: 'impact', gain: -4 }, { t: 0, sfx: 'wind', dur: sc[2].sceneStart, gain: -15 }, { t: 2.65, sfx: 'whoosh', gain: -7 }, { t: 3.5, sfx: 'pop', gain: -8 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[1].sceneStart + 2, sfx: 'ticks', dur: 1.9, gain: -14 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[2].sceneStart + .3, sfx: 'ticks', dur: 2.5, gain: -15 }, { t: sc[2].sceneStart + 3, sfx: 'pop', gain: -7 }, { t: sc[2].sceneStart + sc[2].speech * .55, sfx: 'impact', gain: -9 },
  { t: sc[3].sceneStart, sfx: 'impact', gain: -6 },
];
