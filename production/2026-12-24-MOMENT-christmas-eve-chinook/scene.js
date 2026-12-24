/* Calgary Insight same-day moment, Dec 24, 2026 (Christmas Eve): "Minus sixteen point seven yesterday morning. Plus five point four this morning."
 * Lead identity: Data Explainer. Borrowed: Storyteller drone-style camera over the drawn 3D downtown (hook), cutaway diagram (chinook).
 * Every figure maps to the claims table in packages/2026-12-24-MOMENT-christmas-eve-chinook.md (C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=[...]  (--param thumb=1 for the cover) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {};
const DURS = P.durs ? JSON.parse(P.durs) : [4.6, 8.4, 4.8, 5.4, 2.8];
const LINES = [
  'Minus sixteen point seven yesterday morning. Plus five point four this morning.',
  "That's a rise of twenty-two point one degrees within twenty-four hours at the Calgary airport. These are preliminary readings, published by Environment Canada.",
  'As it warmed, the wind swung to the west and gusted past sixty kilometres an hour.',
  "That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies.",
  'Did you feel it this Christmas Eve? Yes or no?',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .3, gap: .35, tail: 1.6 });
const sc = S.scenes;
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!]+[.?!]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const SRC = 'ECCC MSC Datamart hourly observations (data: NAV CANADA), Calgary Intl A (CYYC), Dec 23–24, 2026 · preliminary';
const SRC_CE = "The Canadian Encyclopedia, 'Chinook' · illustration, not today's sky";
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · 3D illustration';
const WARM = '#ff7a3d', ICE = '#9fd3ff';
// C3: hourly min/max (°C), hours starting 7 a.m. Dec 23 ... 6 a.m. Dec 24 (files 15Z Dec 23 ... 14Z Dec 24)
const LO = [-16.7, -16.5, -16.0, -12.1, -10.1, -8.4, -7.7, -7.5, -9.6, -9.2, -10.4, -10.7, -11.8, -9.4, -9.5, -9.2, -9.0, -6.1, -4.4, -4.4, 1.1, -1.7, -1.3, 1.0];
const HI = [-13.7, -13.9, -12.2, -10.2, -7.7, -6.7, -5.9, -6.0, -6.3, -7.5, -8.5, -9.0, -8.8, -6.8, -7.3, -7.6, -5.8, -4.3, -0.8, 2.1, 2.2, 1.3, 4.3, 5.4];
const XL = { 0: '7 a.m.', 5: 'noon', 11: '6 p.m.', 17: 'midnight', 23: '6 a.m.' };

function band(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function sunny(c, a = 1) { const g = c.createRadialGradient(W * .82, 260, 10, W * .82, 260, 520); g.addColorStop(0, `rgba(255,214,120,${.55 * a})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900); }
function drone(c, sky, u) { sky = 'night';
  const w = M.world({ sky, fog: { near: 4000, far: 22000, max: sky === 'day' ? .45 : .6 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower');
  const cam = M.camera({ pos: [tw[0] - 2600 + 1400 * u, tw[1] - 3200 + 1500 * u, M.lerp(1600, 700, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H); w.render(c, cam);
}
function slam(c, s, t0, t, y, color, size = 250) { const k = M.seg(t, t0, t0 + .3, 'outBack'), s0 = M.lerp(1.5, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color, shadow: 18 }); c.restore(); }

const FLIP = .3 + DURS[0] * .53;
// city lights over the darkened 3D downtown (deterministic)
function lights(c) { const r = M.rng(11); for (let i = 0; i < 520; i++) { const x = r() * W, y = 700 + Math.pow(r(), .8) * 1250, s = 1 + 2.2 * r() * (y / H);
  c.fillStyle = r() < .7 ? `rgba(255,214,150,${.35 + .5 * r()})` : `rgba(200,225,255,${.3 + .4 * r()})`; c.fillRect(x, y, s, s); } }
function thumb(c) {
  drone(c, 'night', .8); c.fillStyle = 'rgba(3,8,22,.62)'; c.fillRect(0, 0, W, H); lights(c); band(c, 330, 1330, .62);
  M.text(c, '−16.7°', W / 2, 360, { size: 230, weight: 900, align: 'center', color: ICE, shadow: 20 });
  M.text(c, '↓', W / 2, 600, { size: 110, weight: 900, align: 'center', color: '#fff', shadow: 14 });
  M.text(c, '+5.4°', W / 2, 700, { size: 280, weight: 900, align: 'center', color: WARM, shadow: 20 });
  M.text(c, 'CHINOOK', W / 2, 1010, { size: 170, weight: 900, align: 'center', color: '#fff', shadow: 16 });
  M.text(c, 'ON CHRISTMAS EVE', W / 2, 1190, { size: 84, weight: 900, align: 'center', color: M.house.gold, shadow: 14 });
  M.header(c, window.LOGO, W, H);
}
window.PRELOAD = () => Promise.all([500, 700, 800, 900].map(w => document.fonts.load(w + ' 20px "Fira Sans"')));
window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: P.thumb ? [{ dur: 1, draw: c => thumb(c) }] : [
  // 0 HOOK: frame 0 night drone, "−16.7°" slams in; at the word "Plus" a flash, same dark night, "+5.4°" in warm orange
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic'), warm = t >= FLIP;
      drone(c, 'night', warm ? .35 + .65 * u : u);
      c.fillStyle = 'rgba(3,8,22,.62)'; c.fillRect(0, 0, W, H); c.fillStyle = warm ? 'rgba(60,28,10,.14)' : 'rgba(30,70,130,.18)'; c.fillRect(0, 0, W, H); lights(c);
      band(c, 300, 900, .55);
      if (!warm) { slam(c, '−16.7°', -.12, t, 500, ICE);                                                                        // C1
        M.chip(c, '7 A.M. YESTERDAY · CALGARY AIRPORT', CX, 690, { align: 'center', size: 44, bg: '#ffffff', color: '#06101f' });
      } else { const fl = 1 - M.seg(t, FLIP, FLIP + .14); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${.7 * fl})`; c.fillRect(0, 0, W, H); }
        slam(c, '+5.4°', FLIP, t, 500, WARM);                                                                                   // C2
        M.chip(c, '6–7 A.M. TODAY', CX, 690, { align: 'center', size: 52, bg: M.house.gold, color: '#06101f' }); }
      M.source(c, SRC, 60, 1585, { size: 17 }); M.source(c, MAPC, 60, 1615, { size: 17 });
  } },
  // 1 THE RISE: 24 hourly min-max bars draw left to right; bracket -16.7 -> +5.4, "+22.1°"
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#0f2442'); g0.addColorStop(1, M.house.navy); c.fillStyle = g0; c.fillRect(0, 0, W, H);
      M.text(c, 'CALGARY AIRPORT · DEC 23 → 24', CX, 290, { size: 46, weight: 800, align: 'center', color: M.house.gold, tracking: .06 });
      M.text(c, '7 a.m. yesterday → 7 a.m. today · each bar = one hour', CX, 352, { size: 30, weight: 600, align: 'center', color: '#c9d4e3' });
      const x0 = 150, x1 = 860, yTop = 430, yBot = 1110, vmin = -20, vmax = 10, Y = v => yBot - (v - vmin) / (vmax - vmin) * (yBot - yTop), step = (x1 - x0) / 24, bw = step * .64;
      for (let v = -20; v <= 10; v += 5) { c.fillStyle = v === 0 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.13)'; c.fillRect(x0 - 10, Y(v) - (v === 0 ? 2 : 1), x1 - x0 + 20, v === 0 ? 4 : 2);
        if (v % 10 === 0 || v === -15 || v === 5) M.text(c, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '°', x0 - 22, Y(v), { size: 28, weight: 700, align: 'right', base: 'middle', color: '#c9d4e3' }); }
      for (let i = 0; i < 24; i++) { const k = M.seg(t, .3 + i * .1, .6 + i * .1, 'outCubic'), cx = x0 + step * (i + .5);
        if (XL[i]) { c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(cx - 1, yBot + 6, 2, 14); M.text(c, XL[i], cx, yBot + 26, { size: 26, weight: 700, align: 'center', color: '#c9d4e3' }); }
        if (k <= 0) continue; const mid = (LO[i] + HI[i]) / 2, lo = M.lerp(mid, LO[i], k), hi = M.lerp(mid, HI[i], k);
        const g = c.createLinearGradient(0, Y(hi), 0, Y(lo)); g.addColorStop(0, HI[i] > 0 ? WARM : '#7fb6e6'); g.addColorStop(1, LO[i] > 0 ? '#ffb27a' : ICE);
        c.fillStyle = g; M.rr(c, cx - bw / 2, Y(hi), bw, Math.max(8, Y(lo) - Y(hi)), 6); c.fill(); }
      M.text(c, 'hour starting', CX, yBot + 66, { size: 24, weight: 500, align: 'center', color: '#9fb0c8' });
      const bk = M.seg(t, 3.0, 3.8, 'outCubic');
      if (bk > 0) { const bx = x1 + 40, yl = Y(-16.7), yh = Y(5.4); c.strokeStyle = M.house.gold; c.lineWidth = 6; c.lineCap = 'round';
        c.setLineDash([10, 12]); c.beginPath(); c.moveTo(x0 + step * .5, yl); c.lineTo(bx, yl); c.moveTo(x0 + step * 23.5, yh); c.lineTo(bx, yh); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.moveTo(bx, yl); c.lineTo(bx, M.lerp(yl, yh, bk)); c.stroke();
        M.text(c, '−16.7°', x0 + step * 2.5, yl + 24, { size: 36, weight: 800, align: 'center', color: ICE });
        M.text(c, '+5.4°', x0 + step * 21.5, yh - 60, { size: 36, weight: 800, align: 'center', color: WARM }); }
      if (t > 3.8) slam(c, '+22.1°', 3.8, t, 1260, '#ffffff', 130);                                                            // C3
      M.chip(c, 'WITHIN 24 HOURS', CX - 160, 1340, { align: 'center', size: 40, bg: M.house.gold, color: '#06101f', alpha: M.seg(t, 4.3, 4.6) });
      M.chip(c, 'PRELIMINARY', CX + 215, 1340, { align: 'center', size: 40, bg: '#ffffff', color: '#06101f', alpha: M.seg(t, 4.6, 4.9) });   // C4
      M.source(c, SRC, 60, 1585, { size: 17 });
  } },
  // 2 WIND: compass arrow swings south -> west; gust counter rolls to 60.8 km/h
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#132a4c'); g0.addColorStop(1, M.house.navy); c.fillStyle = g0; c.fillRect(0, 0, W, H);
      const ccx = CX, ccy = 640, R = 220, k = M.seg(t, .4, 2.0, 'inOutCubic'), deg = M.lerp(190, 270, k);
      M.text(c, 'WIND', ccx, 255, { size: 52, weight: 800, align: 'center', color: M.house.gold, tracking: .1 });
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 4; c.beginPath(); c.arc(ccx, ccy, R, 0, 7); c.stroke();
      [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([l, d]) => { const a = (d - 90) * Math.PI / 180; M.text(c, l, ccx + Math.cos(a) * (R + 40), ccy + Math.sin(a) * (R + 40), { size: 40, weight: 800, align: 'center', base: 'middle', color: (l === 'W' && k > .9) || (l === 'S' && k < .1) ? M.house.gold : '#c9d4e3' }); });
      const a = (deg - 90) * Math.PI / 180, fx = ccx + Math.cos(a) * R * .85, fy = ccy + Math.sin(a) * R * .85, tx = ccx - Math.cos(a) * R * .85, ty = ccy - Math.sin(a) * R * .85;
      c.strokeStyle = k > .5 ? WARM : ICE; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(fx, fy); c.lineTo(tx, ty); c.stroke();
      const ha = Math.atan2(ty - fy, tx - fx); c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(tx + Math.cos(ha) * 30, ty + Math.sin(ha) * 30); c.lineTo(tx + Math.cos(ha + 2.5) * 50, ty + Math.sin(ha + 2.5) * 50); c.lineTo(tx + Math.cos(ha - 2.5) * 50, ty + Math.sin(ha - 2.5) * 50); c.fill();
      M.chip(c, k < .95 ? 'FROM THE SOUTH →' : 'FROM THE WEST ✓', ccx, 915, { align: 'center', size: 44, bg: k < .95 ? '#ffffff' : WARM, color: '#06101f' });   // C5
      const gk = M.seg(t, 2.2, 3.4, 'outExpo'), gv = gk >= 1 ? '60.8' : (60.8 * gk).toFixed(1);
      if (t > 2.1) { M.text(c, gv, CX, 1030, { size: 200, weight: 900, align: 'center', color: '#fff', shadow: 14 });                     // C6
        M.text(c, 'KM/H', CX, 1245, { size: 70, weight: 900, align: 'center', color: M.house.gold });
        M.chip(c, 'GUST · EARLY THIS MORNING', CX, 1360, { align: 'center', size: 42, bg: '#ffffff', color: '#06101f', alpha: M.seg(t, 3.3, 3.6) }); }
      M.source(c, SRC, 60, 1585, { size: 17 });
  } },
  // 3 WHAT IT IS: cross-section, Rockies left, Calgary right, warm air pours down the eastern slope; arch cloud; "CHINOOK"
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a4a78'); g.addColorStop(.5, '#7fa6cf'); g.addColorStop(1, '#0b1f3a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      M.weather(c, 'chinook', t, W, H, { y: .2 });
      c.save(); c.translate(0, -120); const base = 1330; c.fillStyle = '#1d2c44'; c.beginPath(); c.moveTo(0, base); [[0, 760], [90, 700], [170, 820], [260, 650], [340, 780], [430, 900], [560, 1150], [700, 1300], [W, 1320], [W, base]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
      c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(225, 712); c.lineTo(260, 650); c.lineTo(300, 718); c.closePath(); c.fill(); c.beginPath(); c.moveTo(60, 730); c.lineTo(90, 700); c.lineTo(125, 744); c.closePath(); c.fill();
      // skyline
      c.fillStyle = '#0e1a2c'; [[760, 60, 120], [830, 40, 190], [880, 50, 150], [935, 22, 260], [965, 45, 170], [1015, 50, 110]].forEach(([x, w, h]) => c.fillRect(x, 1318 - h, w, h)); c.fillRect(944, 1318 - 300, 4, 40);
      M.text(c, 'ROCKIES', 210, 1360, { size: 34, weight: 800, align: 'center', color: '#c9d4e3' }); M.text(c, 'CALGARY', 900, 1360, { size: 34, weight: 800, align: 'center', color: '#c9d4e3' });
      // warm air streams down the eastern slope
      for (let j = 0; j < 4; j++) { const pts = [[40, 560 + j * 40], [300, 600 + j * 40], [520, 900 + j * 50], [760, 1180 + j * 25], [1060, 1230 + j * 20]];
        const k = (t * .45 + j * .22) % 1; c.strokeStyle = `rgba(255,140,80,${.35 + .12 * j})`; c.lineWidth = 8; c.lineCap = 'round'; c.setLineDash([60, 40]); c.lineDashOffset = -t * 220; c.beginPath(); c.moveTo(...pts[0]); for (let q = 1; q < pts.length; q++) c.lineTo(...pts[q]); c.stroke(); c.setLineDash([]);
        void k; }
      c.restore(); band(c, 320, 700, .45);
      M.kinetic(c, 'CHINOOK', t, CX, 380, { t0: .1, size: 170, color: '#ffffff' });                                         // C7
      M.text(c, 'warm · dry · gusty · westerly', CX, 590, { size: 50, weight: 800, align: 'center', color: WARM, alpha: M.seg(t, .9, 1.3) });
      M.text(c, 'down off the Rockies', CX, 660, { size: 44, weight: 700, align: 'center', color: '#fff', alpha: M.seg(t, 2.6, 3.0) });
      M.source(c, SRC_CE, 60, 1585, { size: 17 });
  } },
  // 4 CLOSER: one-word question, held ~1.6 s after the voice; no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => { c.fillStyle = M.house.navy; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you feel it this Christmas Eve? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] }); } },
], overlay: P.thumb ? () => {} : (c, t, info) => {
  if (t > 3 && info.index < 4) M.header(c, window.LOGO, W, H);
  if (info.index < 4) M.caption(c, capAt(t), W, H, { bottom: 1565 });
  if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
} });

window.CUES = P.thumb ? [] : [
  { t: 0.00, sfx: 'impact', gain: -4 }, { t: FLIP - .03, sfx: 'whoosh', gain: -6 }, { t: FLIP, sfx: 'impact', gain: -7 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[1].sceneStart + .3, sfx: 'ticks', dur: 2.6, gain: -13 }, { t: sc[1].sceneStart + 3.8, sfx: 'pop', gain: -6 },
  { t: sc[2].sceneStart - .18, sfx: 'whoosh', gain: -9 }, { t: sc[2].sceneStart + 2.2, sfx: 'ticks', dur: 1.2, gain: -14 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -7 },
  { t: sc[4].sceneStart, sfx: 'impact', gain: -6 },
];
