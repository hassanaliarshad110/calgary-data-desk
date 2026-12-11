/* 2026-12-11 Calgary Right Now (kind 3, something happening this week): "Missed the Holiday Train tonight?"
 * CPKC Holiday Train: Calgary Fri Dec 11 7:00-7:30 PM at Anderson CTrain Station; Airdrie Mon Dec 14 5:30 PM, Nose Creek Park;
 * Tue Dec 15: Cochrane 3:00 PM, Stoney Nakoda 4:25 PM (Morley Trading Post Station), Canmore 6:00 PM, Banff 7:15 PM.
 * Free shows; bring food or cash for the local food bank; the train's 28th year (Calgary Transit).
 * Lead identity Data Explainer (kinetic hook, word slams, counter) + Civic map (real Calgary limits, Red Line, Anderson station;
 * region map schematic and labelled so). Continuity: winter night navy, festive light trail (red/green/gold), stops stay lit.
 * Full frame edge to edge, no boxed pictures (0d rule 7). Every on-screen figure maps to the audited claims table
 * (packages/2026-12-11-RIGHTNOW-holiday-train-next-stops.md, C1-C15).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [1.5, 1.3, 2.9, 4.0, 3.6, 3.6, 1.4];
const S = M.script([
  { text: 'Missed the Holiday Train tonight?', dur: DURS[0] },
  { text: "It's not done with us yet.", dur: DURS[1] },
  { text: 'On Monday, it stops in Airdrie, at Nose Creek Park.', dur: DURS[2] },
  { text: 'On Tuesday, it rolls west to Cochrane, Stoney Nakoda, Canmore and Banff.', dur: DURS[3] },
  { text: 'The shows are free. Bring food or cash for the local food bank.', dur: DURS[4] },
  { text: "It's the train's twenty-eighth year raising food and money for food banks.", dur: DURS[5] },
  { text: 'Going? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, NAVY = '#0a1628', RED = '#ff4d4d', GREEN = '#3ddc84', ICE = '#9fdcff';
const SCHED = 'Schedule: Calgary Transit, Tourism Calgary, Narcity, CFWE Radio, Daily Hive, Banff & Lake Louise Tourism · read Dec 11, 2026';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · region schematic';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); };

// ---------- geography ----------
const G = window.GEO;
const st = (G.lrt_stations || []).find(s => s.name === 'Anderson');
const AND = st ? st.xy : M.geo.xy(50.9537, -114.0731);
const P = {
  Calgary: M.geo.xy(51.045, -114.07), Airdrie: M.geo.xy(51.29, -114.01), Cochrane: M.geo.xy(51.19, -114.47),
  'Stoney Nakoda': M.geo.xy(51.16, -114.85), Canmore: M.geo.xy(51.09, -115.35), Banff: M.geo.xy(51.18, -115.57),
};
const REG = { x: -50000, y: 12000, z: .0075 }, CITY = { x: AND[0], y: AND[1] + 2500, z: .075 };
let CAM = Object.assign({}, REG); const MAPY = 660;
const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + MAPY];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
const camLerp = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)) });

function nightBg(c) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#06101f'); g.addColorStop(.5, '#0d1d35'); g.addColorStop(1, '#091526'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
// schematic mountains to the west (only drawn when zoomed out), full width
function mountains(c, a) { if (a <= 0) return; const rnd = M.rng(3); c.save(); c.globalAlpha = a;
  for (let i = 0; i < 26; i++) { const lon = -115.75 + i * .045 + rnd() * .02, lat = 51.05 + rnd() * .3, [x, y] = Sx(...M.geo.xy(lat, lon)); const h = 60 + rnd() * 70, w = 70 + rnd() * 50;
    c.fillStyle = 'rgba(70,95,130,.32)'; c.beginPath(); c.moveTo(x - w, y + 40); c.lineTo(x, y + 40 - h); c.lineTo(x + w, y + 40); c.closePath(); c.fill();
    c.fillStyle = 'rgba(230,240,255,.3)'; c.beginPath(); c.moveTo(x - w * .25, y + 40 - h * .75); c.lineTo(x, y + 40 - h); c.lineTo(x + w * .25, y + 40 - h * .75); c.closePath(); c.fill(); }
  c.restore(); }
function baseMap(c, t, o = {}) {
  nightBg(c); mountains(c, o.mtn || 0);
  c.save(); c.beginPath(); (G.boundary[0] || []).forEach(r => ringPath(c, r)); c.fillStyle = '#1e3354'; c.fill('evenodd');
  c.lineWidth = 4; c.strokeStyle = 'rgba(242,182,50,.75)'; c.stroke(); c.restore();
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#4fc3f7'; c.globalAlpha = .7; c.lineWidth = Math.max(2, 60 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  if (CAM.z > .02) { c.strokeStyle = 'rgba(220,226,240,.3)'; c.lineWidth = Math.max(2, 30 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || [])); }
  if (o.lrt) { c.strokeStyle = 'rgba(255,77,77,.85)'; c.lineWidth = Math.max(3, 45 * CAM.z); (G.lrt || []).forEach(l => lines(c, [l])); }
  M.text(c, 'N ↑', 960, 300, { size: 40, weight: 800, color: '#fff' });
}
function snow(c, t, n = 160) { M.weather(c, 'snow', t, W, H, { count: n, speed: .8, wind: 30, seed: 5 }); }
function pin(c, x, y, k, t, col = GOLD) { if (k <= 0) return; const r = (t * .9) % 1;
  c.save(); c.globalAlpha = (1 - r) * .6 * Math.min(1, k); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 20 + r * 120, 0, 7); c.stroke(); c.restore();
  c.save(); c.globalAlpha = Math.min(1, k); const dy = (1 - Math.min(1, k)) * -80; c.fillStyle = col; c.beginPath(); c.arc(x, y - 80 + dy, 24, 0, 7); c.fill(); c.fillRect(x - 4, y - 72 + dy, 8, 72); c.restore(); }
function dot(c, name, k, lit, o = {}) { const [x, y] = Sx(P[name][0], P[name][1]); if (k <= 0) return;
  c.save(); c.globalAlpha = Math.min(1, k);
  if (lit) { const g = c.createRadialGradient(x, y, 2, x, y, 46); g.addColorStop(0, 'rgba(255,220,120,.9)'); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); }
  c.fillStyle = lit ? GOLD : 'rgba(200,210,225,.55)'; c.beginPath(); c.arc(x, y, lit ? 14 : 10, 0, 7); c.fill(); c.restore();
  if (o.label !== false) M.text(c, o.label || name, x + (o.dx || 0), y + (o.dy ?? 26), { size: o.size || 34, weight: 800, align: 'center', color: lit ? '#fff' : '#c8d0dc', alpha: Math.min(1, k), stroke: 7, strokeColor: '#06101f' }); }
// festive light trail along a polyline of places, drawn to fraction p (0..1 of total length)
function trail(c, names, p, t) {
  const pts = names.map(n => Sx(P[n][0], P[n][1])); const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let rem = L * Math.max(0, Math.min(1, p)); c.save(); c.lineCap = 'round';
  c.strokeStyle = 'rgba(242,182,50,.35)'; c.lineWidth = 16; c.beginPath(); c.moveTo(...pts[0]); let end = pts[0];
  for (let i = 1; i < pts.length && rem > 0; i++) { const u = Math.min(1, rem / seg[i - 1]); end = [M.lerp(pts[i - 1][0], pts[i][0], u), M.lerp(pts[i - 1][1], pts[i][1], u)]; c.lineTo(...end); rem -= seg[i - 1]; }
  c.stroke(); c.restore();
  // bulbs along the drawn part
  const n = Math.floor(L * Math.min(1, p) / 22); const cols = [RED, GREEN, GOLD];
  for (let k = 0; k <= n; k++) { let d = k * 22, i = 0; while (i < seg.length && d > seg[i]) { d -= seg[i]; i++; } if (i >= seg.length) break; const u = d / seg[i];
    const x = M.lerp(pts[i][0], pts[i + 1][0], u), y = M.lerp(pts[i][1], pts[i + 1][1], u), tw = .6 + .4 * Math.sin(t * 6 + k);
    c.save(); c.globalAlpha = tw; c.fillStyle = cols[k % 3]; c.shadowColor = cols[k % 3]; c.shadowBlur = 14; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.restore(); }
  return end;
}
// stylised train silhouette outlined in holiday lights (no logos), sliding left to right
function train(c, x, y, t, s = 1) {
  c.save(); c.translate(x, y); c.scale(s, s); const cars = 7, cw = 230, ch = 96, gap = 14;
  for (let i = 0; i < cars; i++) { const X = -i * (cw + gap) - cw;
    c.fillStyle = i === 0 ? '#2a3d5c' : '#1d2c45'; M.rr(c, X, -ch, cw, ch, 12); c.fill();
    if (i === 0) { c.beginPath(); c.moveTo(X + cw, -ch); c.lineTo(X + cw + 50, -ch * .4); c.lineTo(X + cw + 50, 0); c.lineTo(X + cw, 0); c.closePath(); c.fill(); }
    const cols = [RED, GREEN, GOLD, ICE];
    for (let k = 0; k < 11; k++) { const bx = X + 12 + k * (cw - 24) / 10, tw = .55 + .45 * Math.sin(t * 7 + k + i * 2); c.save(); c.globalAlpha = tw; c.fillStyle = cols[(k + i) % 4]; c.shadowColor = cols[(k + i) % 4]; c.shadowBlur = 16; c.beginPath(); c.arc(bx, -ch - 6, 6, 0, 7); c.fill(); c.beginPath(); c.arc(bx, 4, 5, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = 'rgba(255,214,120,.85)'; for (let k = 0; k < 4; k++) { M.rr(c, X + 22 + k * 52, -ch + 22, 34, 30, 5); c.fill(); }
    c.fillStyle = '#0a1220'; [X + 40, X + cw - 40].forEach(wx => { c.beginPath(); c.arc(wx, 8, 16, 0, 7); c.fill(); });
  }
  c.restore(); c.fillStyle = 'rgba(160,175,200,.5)'; c.fillRect(0, y + 22, W, 6);
}
function stopList(c, t, items, y0) { items.forEach((it, i) => { const k = THUMB ? 1 : M.seg(t, it.t0, it.t0 + .3, 'outBack'); if (k <= 0) return;
  M.chip(c, it.s, CX, y0 + i * 92, { align: 'center', size: 50, bg: i % 2 ? '#ffffff' : GOLD, color: '#06101f', alpha: Math.min(1, k) }); }); }

// split lines into cuts (cut every 1.4-2.2 s)
const L2 = sc[2].sceneDur, L3 = sc[3].sceneDur, L4 = sc[4].sceneDur, L5 = sc[5].sceneDur;
const D2 = [L2 * .48, L2 * .52], D3 = [L3 * .5, L3 * .5], D4 = [L4 * .42, L4 * .58], D5 = [L5 * .5, L5 * .5];
const TUE = ['Calgary', 'Cochrane', 'Stoney Nakoda', 'Canmore', 'Banff'];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): south Calgary map with the Red Line, Anderson pin pulsing, lit train sliding in, hook punching (C1, C10)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      CAM = Object.assign({}, CITY, { z: CITY.z * (1 + .04 * t) }); baseMap(c, t, { lrt: true });
      const [ax, ay] = Sx(AND[0], AND[1]); pin(c, ax, ay, 1, t);
      c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H); snow(c, t);
      M.kinetic(c, 'Missed the Holiday Train?', THUMB ? 9 : t, CX, 300, { t0: -.12, size: 124, maxW: 880, every: .08, highlight: ['holiday', 'train?'], accent: GOLD });
      if (THUMB) {
        M.text(c, 'DEC 14 & 15', CX, 820, { size: 170, weight: 900, align: 'center', color: GOLD, stroke: 8, strokeColor: '#06101f' });
        M.chip(c, 'AIRDRIE · COCHRANE · CANMORE · BANFF', CX, 1030, { align: 'center', size: 46, bg: '#fff', color: '#06101f' });
        train(c, 980, 1280, 1.3, .9);
      } else {
        chipIn(c, 'CALGARY · ANDERSON STN · FRI DEC 11 · 7 PM', t, .35, ay + 40, { size: 42, bg: '#081428', color: '#fff' });
        train(c, M.lerp(420, 1250, M.seg(t, 0, sc[0].sceneDur + .6, 'linear')), 1150, t, .8);
        M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 }); M.source(c, MAPSRC, 40, 1560, { size: 20, maxW: 1000 });
      }
  } },
  // S1 PULL BACK: Calgary to the region; dim stops appear west and north (C10, C11)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const p = M.seg(t, 0, sc[1].sceneDur, 'inOutCubic'); CAM = camLerp(CITY, REG, p);
      baseMap(c, t, { lrt: p < .5, mtn: M.seg(p, .5, 1) }); snow(c, t, 90);
      const a = M.seg(p, .55, 1); ['Airdrie', 'Cochrane', 'Stoney Nakoda', 'Canmore', 'Banff'].forEach((n, i) => dot(c, n, a, false, { label: false }));
      dot(c, 'Calgary', a, true, { dy: 30 });
      M.kinetic(c, 'Not done yet.', t, CX, 980, { t0: .05, size: 130, every: .12, highlight: ['yet.'], accent: GOLD });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2a MONDAY: trail draws north to Airdrie, pin drops (C2)
  { dur: D2[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      CAM = Object.assign({}, REG); baseMap(c, t, { mtn: 1 }); snow(c, t, 90);
      ['Cochrane', 'Stoney Nakoda', 'Canmore', 'Banff'].forEach(n => dot(c, n, 1, false, { label: false }));
      dot(c, 'Calgary', 1, true, { dy: 30 });
      const p = M.seg(t, .05, D2[0] * .7, 'outCubic'); trail(c, ['Calgary', 'Airdrie'], p, t);
      const [x, y] = Sx(P.Airdrie[0], P.Airdrie[1]); pin(c, x, y, M.seg(t, D2[0] * .6, D2[0] * .85, 'outBack'), t); dot(c, 'Airdrie', M.seg(t, D2[0] * .6, D2[0] * .8), true, { dy: 26 });
      chipIn(c, 'MON DEC 14', t, .05, 950, { size: 96, bg: GOLD, color: '#06101f' });
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 }); M.source(c, MAPSRC, 40, 1560, { size: 20, maxW: 1000 });
  } },
  // S2b AIRDRIE: push-in, place + time (C2)
  { dur: D2[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const p = M.seg(t, 0, D2[1], 'outCubic'); CAM = camLerp(REG, { x: P.Airdrie[0], y: P.Airdrie[1], z: .02 }, p * .9 + .1);
      baseMap(c, t, { mtn: 0 }); snow(c, t, 110); trail(c, ['Calgary', 'Airdrie'], 1, t);
      const [x, y] = Sx(P.Airdrie[0], P.Airdrie[1]); pin(c, x, y, 1, t); dot(c, 'Airdrie', 1, true, { label: false });
      { const [qx, qy] = Sx(...M.geo.xy(51.16, -114.13)); M.text(c, 'CALGARY', qx, qy, { size: 44, weight: 800, align: 'center', color: '#c8d0dc', stroke: 7, strokeColor: '#06101f' }); } M.text(c, 'AIRDRIE', CX, 400, { size: 130, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, 0, .25) });
      chipIn(c, 'NOSE CREEK PARK', t, .15, 1010, { size: 56, bg: '#fff', color: '#06101f' });
      chipIn(c, 'MON DEC 14 · 5:30 PM', t, .35, 1110, { size: 56, bg: GOLD, color: '#06101f' });
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 }); M.source(c, MAPSRC, 40, 1560, { size: 20, maxW: 1000 });
  } },
  // S3a TUESDAY: trail draws west to Cochrane and Stoney Nakoda (C3, C4, C12)
  { dur: D3[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      CAM = Object.assign({}, REG); baseMap(c, t, { mtn: 1 }); snow(c, t, 90);
      dot(c, 'Airdrie', 1, true, { size: 30 }); dot(c, 'Calgary', 1, true, { dy: 30 });
      const p = M.seg(t, .05, D3[0], 'inOutSine') * .5; trail(c, TUE, p, t);
      dot(c, 'Cochrane', 1, p > .2, { dy: -66 }); dot(c, 'Stoney Nakoda', 1, p > .44, { dy: 26, label: 'Stoney Nakoda' }); dot(c, 'Canmore', 1, false, { dy: -66 }); dot(c, 'Banff', 1, false, { dy: 26 });
      chipIn(c, 'TUE DEC 15', t, .05, 300, { size: 84, bg: GOLD, color: '#06101f', x: CX - 60 });
      stopList(c, t, [{ s: 'COCHRANE · 3:00 PM', t0: D3[0] * .3 }, { s: 'STONEY NAKODA · 4:25 PM', t0: D3[0] * .7 }], 900);
      M.text(c, 'Morley Trading Post Station', CX, 1095, { size: 34, weight: 600, align: 'center', color: '#dfe7f2', alpha: M.seg(t, D3[0] * .75, D3[0] * .95) });
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 }); M.source(c, MAPSRC, 40, 1560, { size: 20, maxW: 1000 });
  } },
  // S3b ...to Canmore and Banff; whole route glows, stops stay lit (C5, C6)
  { dur: D3[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      CAM = Object.assign({}, REG); baseMap(c, t, { mtn: 1 }); snow(c, t, 90);
      dot(c, 'Airdrie', 1, true, { size: 30 }); dot(c, 'Calgary', 1, true, { dy: 30 });
      const p = .5 + M.seg(t, 0, D3[1] * .8, 'inOutSine') * .5; trail(c, TUE, p, t);
      dot(c, 'Cochrane', 1, true, { dy: -66 }); dot(c, 'Stoney Nakoda', 1, true, { dy: 26 }); dot(c, 'Canmore', 1, p > .78, { dy: -66 }); dot(c, 'Banff', 1, p > .98, { dy: 26 });
      chipIn(c, 'TUE DEC 15', t, -1, 300, { size: 84, bg: GOLD, color: '#06101f', x: CX - 60 });
      stopList(c, t, [{ s: 'COCHRANE · 3:00 PM', t0: -1 }, { s: 'STONEY NAKODA · 4:25 PM', t0: -1 }, { s: 'CANMORE · 6:00 PM', t0: D3[1] * .35 }, { s: 'BANFF · 7:15 PM', t0: D3[1] * .7 }], 880);
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 }); M.source(c, MAPSRC, 40, 1560, { size: 20, maxW: 1000 });
  } },
  // S4a FREE: word slam over a snowy night with festive bokeh (C7)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightBg(c); const rnd = M.rng(9), cols = [RED, GREEN, GOLD, ICE];
      for (let i = 0; i < 40; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 90, col = cols[i % 4]; c.save(); c.globalAlpha = .18 + .12 * Math.sin(t * 2 + i); c.fillStyle = col; c.beginPath(); c.arc(x + Math.sin(t + i) * 10, y, r, 0, 7); c.fill(); c.restore(); }
      snow(c, t, 220);
      const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.4, 1, k); c.save(); c.translate(CX, 760); c.scale(s, s);
      M.text(c, 'FREE', 0, 0, { size: 330, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 10, strokeColor: '#06101f', alpha: Math.min(1, k * 2) }); c.restore();
      chipIn(c, 'EVERY SHOW', t, .3, 980, { size: 64, bg: '#fff', color: '#06101f' });
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4b DONATE: a food can and a coin drop into a box (C8)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      nightBg(c); snow(c, t, 160);
      const bx = CX, by = 900; // box
      const can = M.seg(t, .05, .6, 'inCubic'), coin = M.seg(t, .35, .9, 'inCubic');
      c.save(); c.translate(bx - 120, M.lerp(380, by - 40, can)); c.rotate((1 - can) * .4); // can
      c.fillStyle = '#c94b3a'; M.rr(c, -60, -90, 120, 180, 16); c.fill(); c.fillStyle = '#e8e2d4'; c.fillRect(-60, -40, 120, 70); c.fillStyle = '#9aa3ad'; c.fillRect(-60, -98, 120, 14); c.fillRect(-60, 84, 120, 14);
      M.text(c, 'FOOD', 0, -8, { size: 40, weight: 900, align: 'center', base: 'middle', color: '#c94b3a', shadow: false }); c.restore();
      c.save(); c.translate(bx + 130, M.lerp(360, by - 40, coin)); c.scale(Math.abs(Math.cos(t * 5)) * .8 + .2, 1);
      c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.strokeStyle = '#a77b10'; c.lineWidth = 8; c.stroke(); M.text(c, '$', 0, 2, { size: 70, weight: 900, align: 'center', base: 'middle', color: '#7a5600', shadow: false }); c.restore();
      c.fillStyle = '#3d5a80'; c.beginPath(); c.moveTo(bx - 300, by); c.lineTo(bx + 300, by); c.lineTo(bx + 260, by + 260); c.lineTo(bx - 260, by + 260); c.closePath(); c.fill();
      c.fillStyle = '#2b4566'; c.fillRect(bx - 300, by - 20, 600, 40); c.fillStyle = '#081428'; c.fillRect(bx - 200, by - 8, 400, 16);
      M.text(c, 'FOOD BANK', bx, by + 120, { size: 64, weight: 900, align: 'center', base: 'middle', color: '#fff' });
      chipIn(c, 'BRING FOOD OR CASH', t, .1, 300, { size: 66, bg: GOLD, color: '#06101f' });
      chipIn(c, 'FOR THE LOCAL FOOD BANK', t, .3, 1200, { size: 50, bg: '#fff', color: '#06101f' });
      M.source(c, SCHED, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5a 28TH: counter slam (C9)
  { dur: D5[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightBg(c); snow(c, t, 200); train(c, M.lerp(-300, 1400, M.seg(t, 0, D5[0] + 1, 'linear')), 1260, t, .7);
      M.counter(c, 28, M.seg(t, .05, D5[0] * .7), CX, 560, { size: 330, weight: 900, color: '#fff', suffix: 'TH', slam: true, accent: GOLD, decimals: 0 });
      M.text(c, 'YEAR', CX, 930, { size: 120, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .3, .6) });
      M.source(c, 'Source: Calgary Transit, Dec 4, 2026', 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5b FOR FOOD BANKS: the whole route lit, every stop glowing (C9, C2-C6)
  { dur: D5[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      CAM = Object.assign({}, REG, { z: REG.z * (1 + .03 * t) }); baseMap(c, t, { mtn: 1 }); snow(c, t, 90);
      trail(c, ['Calgary', 'Airdrie'], 1, t); trail(c, TUE, 1, t);
      ['Calgary', 'Airdrie', 'Cochrane', 'Stoney Nakoda', 'Canmore', 'Banff'].forEach(n => dot(c, n, 1, true, { label: false }));
      chipIn(c, 'RAISING FOOD + MONEY', t, .05, 920, { size: 62, bg: GOLD, color: '#06101f' });
      chipIn(c, 'FOR FOOD BANKS', t, .25, 1030, { size: 62, bg: '#fff', color: '#06101f' });
      chipIn(c, 'SOURCE: CALGARY TRANSIT', t, .4, 300, { size: 40, bg: '#081428', color: '#fff' });
      M.source(c, 'Source: Calgary Transit, Dec 4, 2026 · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = Object.assign({}, REG); baseMap(c, t, { mtn: 1 }); trail(c, ['Calgary', 'Airdrie'], 1, t); trail(c, TUE, 1, t); snow(c, t, 120);
      c.fillStyle = 'rgba(6,14,28,.6)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Going? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 10) M.header(c, window.LOGO, W, H);
  if (info.index < 10) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -5 }, { t: .4, sfx: 'ping', gain: -12 },
  { t: s[1] - .1, sfx: 'whoosh', gain: -10 },
  { t: s[2] - .1, sfx: 'whoosh', gain: -10 }, { t: s[2] + D2[0] * .7, sfx: 'ping', gain: -9 },
  { t: s[3] - .1, sfx: 'whoosh', gain: -10 }, { t: s[3] + .4, sfx: 'pop', gain: -9 },
  { t: s[4] - .1, sfx: 'whoosh', gain: -10 }, { t: s[4] + D3[0] * .3, sfx: 'ping', gain: -10 }, { t: s[4] + D3[0] * .7, sfx: 'ping', gain: -10 },
  { t: s[5] - .1, sfx: 'whoosh', gain: -10 }, { t: s[5] + D3[1] * .35, sfx: 'ping', gain: -10 }, { t: s[5] + D3[1] * .7, sfx: 'ping', gain: -9 },
  { t: s[6] - .1, sfx: 'whoosh', gain: -9 }, { t: s[6] + .05, sfx: 'impact', gain: -6 },
  { t: s[7] - .1, sfx: 'whoosh', gain: -10 }, { t: s[7] + .6, sfx: 'thud', gain: -8 }, { t: s[7] + .9, sfx: 'pop', gain: -9 },
  { t: s[8] - .1, sfx: 'whoosh', gain: -10 }, { t: s[8] + .1, sfx: 'ticks', dur: D5[0] * .6, gain: -15 }, { t: s[8] + D5[0] * .7, sfx: 'impact', gain: -7 },
  { t: s[9] - .1, sfx: 'whoosh', gain: -10 },
  { t: s[10] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
