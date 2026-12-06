/* Calgary Insight same-day moment, Dec 6, 2026: "Minus seven point six after midnight. Plus eight by nine this morning."
 * Lead identity: Data Explainer. Borrowed: Storyteller drone over the real downtown (hook), cutaway diagram (chinook).
 * Every figure maps to the claims table in packages/2026-12-06-MOMENT-chinook-jump.md (C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=[...] */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DURS = (window.PARAMS && window.PARAMS.durs) ? JSON.parse(window.PARAMS.durs) : [4.0, 8.0, 8.0, 5.6, 2.6];
const LINES = [
  'Minus seven point six after midnight. Plus eight by nine this morning.',
  "That's a jump of fifteen point six degrees within eight hours at the Calgary airport. These are preliminary readings, published by Environment Canada.",
  'As it warmed, the wind swung from the south to the west, and the air dried out. Humidity fell from sixty-six percent to thirteen.',
  "That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies.",
  'Did you feel it this morning? Yes or no?',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .3, gap: .35, tail: 1.6 });
const sc = S.scenes;
// captions one sentence at a time (time split by word count inside each spoken line), so the box never covers the charts
function capAt(t) { const l = S.lineAt(t); if (!l) return ''; const parts = l.caption.match(/[^.?!]+[.?!]+/g) || [l.caption];
  const n = parts.map(p => p.trim().split(/\s+/).length), tot = n.reduce((a, b) => a + b, 0); let acc = 0; const f = (t - l.start) / l.speech;
  for (let i = 0; i < parts.length; i++) { acc += n[i] / tot; if (f < acc || i === parts.length - 1) return parts[i].trim(); } }
const SRC = 'ECCC MSC Datamart hourly observations (data: NAV CANADA), Calgary Intl A (CYYC), Dec 6, 2026 · preliminary';
const SRC_CE = "The Canadian Encyclopedia, 'Chinook' · illustration, not today's sky";
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const WARM = '#ff7a3d', ICE = '#9fd3ff';
// C3: hourly min/max (°C), hours 00-01 ... 08-09 MST, files 08Z-16Z
const HRS = ['12', '1', '2', '3', '4', '5', '6', '7', '8'];
const LO = [-5.6, -7.6, -7.6, -7.4, -4.7, -0.7, 4.0, 4.5, 6.0];
const HI = [-4.0, -5.0, -5.0, -3.6, 1.8, 4.0, 4.9, 5.8, 8.0];

function band(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function sunny(c, a = 1) { const g = c.createRadialGradient(W * .82, 260, 10, W * .82, 260, 520); g.addColorStop(0, `rgba(255,214,120,${.55 * a})`); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900); }
function drone(c, sky, u) {
  const w = M.world({ sky, fog: { near: 4000, far: 22000, max: sky === 'day' ? .45 : .6 } }); M.geo.addBase(w, { buildings: true });
  const tw = M.geo.lm('Calgary Tower');
  const cam = M.camera({ pos: [tw[0] - 2600 + 1400 * u, tw[1] - 3200 + 1500 * u, M.lerp(1600, 700, u)], look: [tw[0], tw[1], 120], fov: 55 }, W, H); w.render(c, cam);
}
function slam(c, s, t0, t, y, color, size = 250) { const k = M.seg(t, t0, t0 + .3, 'outBack'), s0 = M.lerp(1.5, 1, Math.min(1, k)); c.save(); c.translate(CX, y); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color }); c.restore(); }

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // 0 HOOK: frame 0 night drone, "−7.6°" slams in; at the word "Plus" (~2.2 s) flash and whip to the sunlit view, "+8.0°"
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const FLIP = 2.15, u = M.seg(t, 0, sc[0].sceneDur, 'outCubic'), warm = t >= FLIP;
      drone(c, warm ? 'day' : 'night', u);
      if (!warm) { band(c, 300, 900, .55);
        slam(c, '−7.6°', 0, t, 500, ICE);                                                                                  // C1
        M.chip(c, 'AFTER MIDNIGHT · CALGARY AIRPORT', CX, 690, { align: 'center', size: 44, bg: '#ffffff', color: '#06101f' });
      } else { sunny(c); band(c, 300, 900, .5);
        const fl = 1 - M.seg(t, FLIP, FLIP + .14); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${.75 * fl})`; c.fillRect(0, 0, W, H); }
        slam(c, '+8.0°', FLIP, t, 500, WARM);                                                                              // C2
        M.chip(c, 'BY 9 A.M.', CX, 690, { align: 'center', size: 52, bg: M.house.gold, color: '#06101f' }); }
      M.source(c, SRC, 60, 1585, { size: 17 }); M.source(c, MAPC, 60, 1615, { size: 17 });
  } },
  // 1 THE JUMP: nine hourly min-max bars draw left to right; bracket from -7.6 to 8.0, "+15.6°"
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      c.fillStyle = M.house.navy; c.fillRect(0, 0, W, H);
      M.text(c, 'CALGARY AIRPORT · DEC 6', CX, 300, { size: 44, weight: 800, align: 'center', color: M.house.gold, tracking: .08 });
      M.text(c, '12 A.M. – 9 A.M. · each bar = one hour', CX, 360, { size: 32, weight: 600, align: 'center', color: '#c9d4e3' });
      const x0 = 150, x1 = 830, yTop = 440, yBot = 1100, vmin = -10, vmax = 10, Y = v => yBot - (v - vmin) / (vmax - vmin) * (yBot - yTop), step = (x1 - x0) / 9, bw = step * .56;
      for (let v = -10; v <= 10; v += 5) { c.fillStyle = v === 0 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.14)'; c.fillRect(x0 - 10, Y(v) - (v === 0 ? 2 : 1), x1 - x0 + 20, v === 0 ? 4 : 2);
        M.text(c, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '°', x0 - 22, Y(v), { size: 28, weight: 700, align: 'right', base: 'middle', color: '#c9d4e3' }); }
      HRS.forEach((h, i) => { const k = M.seg(t, .3 + i * .28, .7 + i * .28, 'outCubic'); const cx = x0 + step * (i + .5);
        M.text(c, h, cx, yBot + 24, { size: 28, weight: 700, align: 'center', color: '#c9d4e3' });
        if (k <= 0) return; const mid = (LO[i] + HI[i]) / 2, lo = M.lerp(mid, LO[i], k), hi = M.lerp(mid, HI[i], k);
        const g = c.createLinearGradient(0, Y(hi), 0, Y(lo)); g.addColorStop(0, HI[i] > 0 ? WARM : '#7fb6e6'); g.addColorStop(1, LO[i] > 0 ? '#ffb27a' : ICE);
        c.fillStyle = g; M.rr(c, cx - bw / 2, Y(hi), bw, Math.max(8, Y(lo) - Y(hi)), 12); c.fill(); });
      M.text(c, 'hour starting (a.m.)', CX, yBot + 66, { size: 24, weight: 500, align: 'center', color: '#9fb0c8' });
      const bk = M.seg(t, 3.1, 3.9, 'outCubic');
      if (bk > 0) { const bx = x1 + 40, yl = Y(-7.6), yh = Y(8.0); c.strokeStyle = M.house.gold; c.lineWidth = 6; c.lineCap = 'round';
        c.setLineDash([10, 12]); c.beginPath(); c.moveTo(x0 + step * 1.5, yl); c.lineTo(bx, yl); c.moveTo(x0 + step * 8.5, yh); c.lineTo(bx, yh); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.moveTo(bx, yl); c.lineTo(bx, M.lerp(yl, yh, bk)); c.stroke();
        M.text(c, '−7.6°', x0 + step * 1.5, yl + 28, { size: 36, weight: 800, align: 'center', color: ICE });
        M.text(c, '+8.0°', x0 + step * 8.5 - 40, yh - 62, { size: 36, weight: 800, align: 'center', color: WARM }); }
      if (t > 3.9) { slam(c, '+15.6°', 3.9, t, 1255, '#ffffff', 130); }                                                   // C3
      M.chip(c, 'WITHIN 8 HOURS', CX - 150, 1330, { align: 'center', size: 40, bg: M.house.gold, color: '#06101f', alpha: M.seg(t, 4.4, 4.7) });
      M.chip(c, 'PRELIMINARY', CX + 210, 1330, { align: 'center', size: 40, bg: '#ffffff', color: '#06101f', alpha: M.seg(t, 4.7, 5.0) });   // C4
      M.source(c, SRC, 60, 1585, { size: 17 });
  } },
  // 2 WHY: compass arrow swings south -> west; humidity gauge drains 66% -> 13%
  { dur: sc[2].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      c.fillStyle = M.house.navy; c.fillRect(0, 0, W, H);
      const ccx = CX, ccy = 640, R = 220, k = M.seg(t, .6, 2.6, 'inOutCubic'), deg = M.lerp(190, 280, k);
      M.text(c, 'WIND', ccx, 255, { size: 48, weight: 800, align: 'center', color: M.house.gold, tracking: .1 });
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 4; c.beginPath(); c.arc(ccx, ccy, R, 0, 7); c.stroke();
      [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([l, d]) => { const a = (d - 90) * Math.PI / 180; M.text(c, l, ccx + Math.cos(a) * (R + 40), ccy + Math.sin(a) * (R + 40), { size: 40, weight: 800, align: 'center', base: 'middle', color: (l === 'W' && k > .9) || (l === 'S' && k < .1) ? M.house.gold : '#c9d4e3' }); });
      // arrow points where the wind comes FROM (meteorological direction), drawn as air flowing across the dial
      const a = (deg - 90) * Math.PI / 180, fx = ccx + Math.cos(a) * R * .85, fy = ccy + Math.sin(a) * R * .85, tx = ccx - Math.cos(a) * R * .85, ty = ccy - Math.sin(a) * R * .85;
      c.strokeStyle = k > .5 ? WARM : ICE; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(fx, fy); c.lineTo(tx, ty); c.stroke();
      const ha = Math.atan2(ty - fy, tx - fx); c.fillStyle = c.strokeStyle; c.beginPath(); c.moveTo(tx + Math.cos(ha) * 30, ty + Math.sin(ha) * 30); c.lineTo(tx + Math.cos(ha + 2.5) * 50, ty + Math.sin(ha + 2.5) * 50); c.lineTo(tx + Math.cos(ha - 2.5) * 50, ty + Math.sin(ha - 2.5) * 50); c.fill();
      M.chip(c, k < .95 ? 'FROM THE SOUTH →' : 'FROM THE WEST ✓', ccx, 915, { align: 'center', size: 42, bg: k < .95 ? '#ffffff' : WARM, color: '#06101f' });   // C5
      // humidity gauge
      const hk = M.seg(t, 3.6, 6.2, 'inOutCubic'), hv = M.lerp(66, 13, hk), gx = 170, gy = 1120, gw = 700, gh = 70;
      M.text(c, 'HUMIDITY', CX, 1035, { size: 48, weight: 800, align: 'center', color: M.house.gold, tracking: .1, alpha: M.seg(t, 3.2, 3.5) });
      if (t > 3.2) { M.rr(c, gx, gy, gw, gh, 35); c.fillStyle = 'rgba(255,255,255,.12)'; c.fill(); M.rr(c, gx, gy, gw * hv / 100, gh, 35); c.fillStyle = '#7fb6e6'; c.fill();
        M.text(c, (hk >= 1 ? 13 : Math.round(hv)) + '%', CX, 1240, { size: 120, weight: 900, align: 'center', color: '#fff' });
        M.text(c, 'from 66% at 4 a.m. → 13% at 9 a.m.', CX, 1385, { size: 34, weight: 700, align: 'center', color: '#c9d4e3', alpha: M.seg(t, 6.2, 6.6) }); }   // C6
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
  { dur: sc[4].sceneDur, draw: (c, t) => { c.fillStyle = M.house.navy; c.fillRect(0, 0, W, H); sunny(c, .5);
      M.closer(c, 'Did you feel it this morning? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 4) M.header(c, window.LOGO, W, H);
  if (info.index < 4) M.caption(c, capAt(t), W, H, { bottom: 1565 });
  if (S.total > 25) { const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); }
} });

window.CUES = [
  { t: 0.00, sfx: 'impact', gain: -4 }, { t: 2.12, sfx: 'whoosh', gain: -6 }, { t: 2.15, sfx: 'impact', gain: -7 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -8 }, { t: sc[1].sceneStart + .3, sfx: 'ticks', dur: 2.6, gain: -13 }, { t: sc[1].sceneStart + 3.9, sfx: 'pop', gain: -6 },
  { t: sc[2].sceneStart - .18, sfx: 'whoosh', gain: -9 }, { t: sc[2].sceneStart + 3.6, sfx: 'ticks', dur: 2.4, gain: -14 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -7 },
  { t: sc[4].sceneStart, sfx: 'impact', gain: -6 },
];
