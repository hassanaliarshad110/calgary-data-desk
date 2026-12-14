/* 2026-12-14 Calgary Right Now (kind 1, weather people feel): "Calgary's airport warmed up more than fifteen degrees today."
 * CYYC (NAV CANADA observation via ECCC SWOB-ML): low -7.3 C (min past hour, 07:00-08:00 ABT), +7.9 C at 4:00 PM ABT -> 15.2 C rise.
 * ECCC Calgary normal high -1 C. ECCC Calgary forecast for Tuesday Dec 15: north 40 km/h gusting to 70, 60% chance of flurries, Tuesday night low -10 (4:00 PM ABT forecast).
 * Lead identity Data Explainer (counter slams, kinetic hook, line chart, comparison bars) + Civic map (real city limits, airport pin).
 * Continuity: the rise is gold; cold readings and Tuesday are ice blue. Full frame edge to edge, no boxed pictures (0d rule 7).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-14-RIGHTNOW-temperature-swing.md, C1-C11).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 2.6, 2.9, 2.4, 5.2, 2.9, 2.4];
const S = M.script([
  { text: "Calgary's airport warmed up more than fifteen degrees today.", dur: DURS[0] },
  { text: 'Its low was minus seven point three this morning.', dur: DURS[1] },
  { text: 'By four this afternoon, it was plus seven point nine.', dur: DURS[2] },
  { text: 'The normal high for today is minus one.', dur: DURS[3] },
  { text: "Tuesday's forecast turns it around: north winds gusting to seventy kilometres an hour, and a chance of flurries.", dur: DURS[4] },
  { text: 'Then a forecast low of minus ten Tuesday night.', dur: DURS[5] },
  { text: 'Mild days or real winter? Which one?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, ICE = '#9fdcff', NAVY = '#0a1628', STEEL = '#2b3a4f', AMBER = '#ff9a3c', PURP = '#b58cff';
const OBS = "Observation: NAV CANADA via Environment Canada · Calgary Int'l Airport · Dec 14, 2026";
const FC = 'Environment Canada forecast for Calgary · issued Dec 14, 2026';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
// hourly air_temp at CYYC, 00:00-16:00 ABT (06Z-22Z records), exactly as in evidence/cyyc_today_so_far.txt (C9)
const HOURLY = [-4.0, -5.5, -4.2, -4.6, -5.2, -5.1, -4.8, -5.9, -5.2, -4.5, -3.8, -2.6, -1.0, 0.8, 4.6, 6.6, 7.9];

// ---------- skies (full frame) ----------
function swingSky(c, t, warm) { // warm 0 = frosty dawn, 1 = gold afternoon
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgb(' + M.blend('#16243a', '#3a6fb0', warm) + ')'); g.addColorStop(.55, 'rgb(' + M.blend('#2b4a6e', '#f2a65a', warm) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#7fa6c8', '#ffcf7a', warm) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { const sx = 760 + Math.sin(t * .4) * 20, sy = M.lerp(1500, 520, warm), rg = c.createRadialGradient(sx, sy, 20, sx, sy, 700);
    rg.addColorStop(0, `rgba(255,248,220,${.95 * warm})`); rg.addColorStop(.18, `rgba(255,220,140,${.55 * warm})`); rg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H); }
  c.fillStyle = 'rgba(20,24,36,.6)'; c.beginPath(); c.moveTo(0, H);
  const sk = [[0, 1660], [120, 1640], [180, 1560], [230, 1560], [240, 1500], [300, 1500], [310, 1600], [380, 1590], [400, 1430], [430, 1400], [460, 1430], [470, 1580], [560, 1570], [575, 1470], [640, 1470], [650, 1560], [720, 1550], [740, 1350], [760, 1350], [770, 1550], [860, 1560], [880, 1500], [960, 1500], [980, 1620], [W, 1640]];
  sk.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, H); c.closePath(); c.fill();
}
function stormSky(c, t, k = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(' + M.blend('#5b6b80', '#1b2636', k) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#9aa7b8', NAVY, k) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
function frost(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = k;
  const g = c.createRadialGradient(CX, H / 2, 300, CX, H / 2, 1200); g.addColorStop(0, 'rgba(200,235,255,0)'); g.addColorStop(1, 'rgba(210,240,255,.55)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
function windStreaks(c, t, o = {}) { const rnd = M.rng(5); c.save(); c.lineCap = 'round';
  for (let i = 0; i < (o.n || 70); i++) { const x = rnd() * W + (o.dx || 0) * t, sp = 900 + 900 * rnd(), y = (rnd() * H + t * sp) % (H + 400) - 200, l = 80 + 200 * rnd();
    c.strokeStyle = `rgba(220,240,255,${.12 + .3 * rnd()})`; c.lineWidth = 2 + 3 * rnd(); c.beginPath(); c.moveTo(x % W, y); c.lineTo((x + (o.slant || -40)) % W, y + l); c.stroke(); }
  c.restore(); }
function rise(c, t, k) { // big gold arrow rising behind the hook number
  c.save(); c.globalAlpha = .28 * k; c.fillStyle = GOLD; const y0 = M.lerp(1500, 1150, k);
  c.beginPath(); c.moveTo(CX - 120, y0); c.lineTo(CX + 120, y0); c.lineTo(CX + 120, y0 - 420); c.lineTo(CX + 260, y0 - 420); c.lineTo(CX, y0 - 720); c.lineTo(CX - 260, y0 - 420); c.lineTo(CX - 120, y0 - 420); c.closePath(); c.fill(); c.restore();
}

// ---------- map: real city limits, rivers, roads; north up; full bleed ----------
const G = window.GEO;
let CAM = { x: -1000, y: -1500, z: .046 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
const AIR = M.geo.xy(51.1215, -114.0076);
function baseMap(c, t, o = {}) {
  c.fillStyle = o.cold ? '#0d1a2c' : '#12223a'; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); (G.boundary[0] || []).forEach(r => ringPath(c, r)); c.fillStyle = o.cold ? '#1b2b42' : '#1e3354'; c.fill('evenodd');
  c.lineWidth = 4; c.strokeStyle = o.cold ? 'rgba(159,220,255,.55)' : 'rgba(242,182,50,.7)'; c.stroke(); c.restore();
  c.fillStyle = '#2a5a86'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => ringPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#4fc3f7'; c.globalAlpha = .75; c.lineWidth = Math.max(3, 60 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = o.cold ? 'rgba(220,235,250,.45)' : 'rgba(220,226,240,.4)'; c.lineWidth = Math.max(2.5, 40 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || []));
  M.text(c, 'N ↑', 960, 480, { size: 40, weight: 800, color: '#fff' });
}
function airportPin(c, t, k) {
  const [px, py] = Sx(AIR[0], AIR[1]); if (k <= 0) return;
  const r = (t * .9) % 1; c.save(); c.globalAlpha = (1 - r) * .7; c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.arc(px, py, 30 + r * 200, 0, 7); c.stroke(); c.restore();
  c.save(); c.globalAlpha = Math.min(1, k); const dy = (1 - Math.min(1, k)) * -90;
  c.fillStyle = GOLD; c.beginPath(); c.arc(px, py - 110 + dy, 30, 0, 7); c.fill(); c.fillRect(px - 5, py - 100 + dy, 10, 100); c.restore();
}

// ---------- S3 chart: today's hourly readings, drawn left to right ----------
function hourly(c, t, p) {
  const x0 = 110, x1 = 950, y0 = 520, y1 = 1120, lo = -9, hi = 9, N = HOURLY.length - 1, X = i => x0 + i / N * (x1 - x0), Y = v => y1 - (v - lo) / (hi - lo) * (y1 - y0);
  c.save();
  c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; [-8, -4, 4, 8].forEach(v => { c.beginPath(); c.moveTo(x0, Y(v)); c.lineTo(x1, Y(v)); c.stroke(); });
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(x0 - 20, Y(0)); c.lineTo(x1 + 30, Y(0)); c.stroke(); c.setLineDash([]);
  M.text(c, '0°', x0 - 30, Y(0) - 50, { size: 40, weight: 800, color: '#fff' });
  [[0, 'MIDNIGHT'], [12, 'NOON'], [N, '4 PM']].forEach(([i, l]) => M.text(c, l, X(i), y1 + 70, { size: 36, weight: 800, align: i === N ? 'right' : i ? 'center' : 'left', color: '#c9d6e8' }));
  // the -7.3 low (07:00-08:00, minute unknown): its own ice-blue marker between 7 and 8, not on the hourly line (C1)
  const ka = M.seg(p, .35, .55, 'outBack');
  if (ka > 0) { const mx = (X(7) + X(8)) / 2, my = Y(-7.3); c.globalAlpha = Math.min(1, ka); c.fillStyle = ICE; c.beginPath(); c.moveTo(mx, my + 26); c.lineTo(mx - 22, my - 10); c.lineTo(mx + 22, my - 10); c.closePath(); c.fill();
    M.text(c, 'LOW −7.3°C (7–8 AM)', mx, my + 44, { size: 42, weight: 900, align: 'center', color: ICE }); c.globalAlpha = 1; }
  // hourly line, gold where above zero
  const q = M.clamp ? M.clamp(p) : Math.max(0, Math.min(1, p)), f = q * N; let lx = X(0), ly = Y(HOURLY[0]);
  c.lineWidth = 10; c.lineJoin = c.lineCap = 'round';
  for (let i = 1; i <= Math.ceil(f) && i <= N; i++) { const u = Math.min(1, f - (i - 1)), nx = M.lerp(X(i - 1), X(i), u), ny = M.lerp(Y(HOURLY[i - 1]), Y(HOURLY[i]), u);
    c.strokeStyle = HOURLY[i] > 0 ? GOLD : '#e6f2ff'; c.beginPath(); c.moveTo(lx, ly); c.lineTo(nx, ny); c.stroke(); lx = nx; ly = ny; }
  c.fillStyle = q >= 1 ? GOLD : '#fff'; c.beginPath(); c.arc(lx, ly, 18, 0, 7); c.fill();
  if (q >= 1) { const k = M.seg(t, sc[2].sceneDur * .62, sc[2].sceneDur * .62 + .3, 'outBack'); if (k > 0) M.text(c, '+7.9°C', X(N) - 10, Y(7.9) - 150, { size: 120 * Math.min(1.1, k), weight: 900, align: 'right', color: GOLD, stroke: 8, strokeColor: '#06101f' }); }
  c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): cold-to-warm sky, rising arrow, ↑15.2°C already slamming in, hook words punching, chip (C3, C11)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const w = THUMB ? .85 : M.lerp(.35, 1, M.seg(t, 0, sc[0].sceneDur, 'inOutSine')); swingSky(c, t, w); rise(c, t, THUMB ? 1 : M.seg(t, 0, .6, 'outCubic'));
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.12, 1, k);
      c.save(); c.translate(CX, THUMB ? 860 : 860); c.scale(s, s); M.text(c, '↑15.2°C', 0, 0, { size: THUMB ? 230 : 210, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: '#7a3b00' }); c.restore();
      M.kinetic(c, 'You felt this today', THUMB ? 9 : t, CX, 300, { t0: -.12, size: 128, maxW: 900, every: .09, highlight: ['today'], accent: GOLD });
      chipIn(c, 'WARMER BY 4 PM · YYC AIRPORT', t, .45, 1060, { size: 52, bg: NAVY, color: '#fff' });
      if (THUMB) chipIn(c, 'MON DEC 14', t, 0, 1190, { size: 50, bg: GOLD, color: '#0b1f3a' });
      else if (t > .6) M.source(c, OBS, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S1 WHERE: push-in on the real Calgary map to the airport, pin drops, date chip (C8)
  { dur: sc[1].sceneDur * .45, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .45, p = M.seg(t, 0, d, 'outCubic'); CAM = { x: M.lerp(-1000, AIR[0], p), y: M.lerp(-1500, AIR[1] - 1500, p), z: Math.exp(M.lerp(Math.log(.046), Math.log(.11), p)) };
      baseMap(c, t, { cold: true }); airportPin(c, t, M.seg(t, .12, .42, 'outBack'));
      chipIn(c, "CALGARY INT'L AIRPORT", t, .25, 1130, { size: 52, bg: '#081428', color: '#fff' });
      chipIn(c, 'MON DEC 14', t, .05, 300, { size: 60, bg: ICE, color: '#06101f' });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2 THE LOW: frosty dawn, counter to −7.3°C (C1)
  { dur: sc[1].sceneDur * .55, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .55; swingSky(c, t, 0); frost(c, .4 + .5 * M.seg(t, 0, d)); M.weather(c, 'snow', t, W, H, { count: 120, speed: .5, wind: 10, seed: 6 });
      M.counter(c, 7.3, M.seg(t, .05, d * .6), CX, 640, { size: 230, weight: 900, color: ICE, decimals: 1, prefix: '−', suffix: '°C', slam: true, accent: '#fff', stroke: 8, strokeColor: '#06101f' });
      chipIn(c, "THIS MORNING'S LOW · 7–8 AM", t, .2, 1010, { size: 54, bg: '#fff', color: '#06101f' });
      chipIn(c, 'OBSERVATION', t, .35, 300, { size: 40, bg: GOLD, color: '#06101f' });
      M.source(c, OBS, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S3 THE CLIMB: today's hourly readings draw left to right, through zero, to +7.9 at 4 PM (C2, C9)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      swingSky(c, t, M.seg(t, 0, sc[2].sceneDur, 'inOutSine') * .8); c.fillStyle = 'rgba(8,16,30,.62)'; c.fillRect(0, 0, W, H);
      hourly(c, t, M.seg(t, .1, sc[2].sceneDur * .6, 'inOutSine'));
      chipIn(c, "TODAY · HOURLY · YYC", t, .05, 300, { size: 52, bg: GOLD, color: '#0b1f3a' });
      M.source(c, OBS, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4 VS NORMAL: two bars, normal high −1 vs today at 4 PM +7.9 (C4, C2)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      swingSky(c, t, .9); c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      const p = M.seg(t, .05, sc[3].sceneDur * .55, 'outCubic'), base = 880, u = 50; // 50 px per degree from the zero line
      c.save(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(0, base); c.lineTo(W, base); c.stroke(); c.setLineDash([]);
      M.text(c, '0°', 40, base - 50, { size: 40, weight: 800, color: '#fff' });
      c.fillStyle = '#c9d6e8'; c.fillRect(220, base, 240, 1 * u * p); // normal high −1 (below zero)
      c.fillStyle = GOLD; c.fillRect(620, base - 7.9 * u * p, 240, 7.9 * u * p); c.restore();
      const a = M.seg(t, .3, .6);
      M.text(c, '−1°C', 340, base + 1 * u + 30, { size: 110, weight: 900, align: 'center', color: '#fff', alpha: a });
      M.text(c, 'NORMAL HIGH', 340, base + 1 * u + 160, { size: 48, weight: 900, align: 'center', color: '#c9d6e8', alpha: a });
      M.text(c, '+7.9°C', 740, base - 7.9 * u - 150, { size: 110, weight: 900, align: 'center', color: GOLD, alpha: a, stroke: 6, strokeColor: '#06101f' });
      M.text(c, 'TODAY 4 PM', 740, base + 30, { size: 48, weight: 900, align: 'center', color: '#fff', alpha: a });
      chipIn(c, 'DEC 14', t, .05, 300, { size: 54, bg: '#fff', color: '#0b1f3a', x: 340 });
      M.source(c, OBS + ' · Normal: Environment Canada', 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5 TUESDAY WIND: streaks rush down from the north, counter rolls to 70 km/h gusts (C5)
  { dur: sc[4].sceneDur * .58, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[4].sceneDur * .58; stormSky(c, t, 1); windStreaks(c, t, { n: 80, slant: -30 });
      chipIn(c, 'TUESDAY · NORTH WIND', t, .05, 300, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .25, 420, { size: 40, bg: PURP, color: '#06101f' });
      M.counter(c, 70, M.seg(t, .1, d * .6), CX, 660, { size: 330, weight: 900, color: '#fff', slam: true, accent: ICE });
      M.text(c, 'KM/H GUSTS', CX, 1040, { size: 84, weight: 900, align: 'center', color: ICE, alpha: M.seg(t, .3, .6) });
      const a = M.seg(t, .2, .5); M.text(c, '↓', 140, 600 + Math.sin(t * 8) * 12, { size: 160, weight: 900, align: 'center', color: '#fff', alpha: a * .8 }); M.text(c, 'N', 140, 510, { size: 50, weight: 800, align: 'center', color: '#fff', alpha: a * .8 });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S6 FLURRIES: 60% chance of flurries Tuesday (C6)
  { dur: sc[4].sceneDur * .42, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, .75); M.weather(c, 'snow', t, W, H, { count: 380, speed: 1.2, wind: 120, seed: 9 });
      const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.3, 1, k); c.save(); c.translate(CX, 700); c.scale(s, s);
      M.text(c, '60%', 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' }); c.restore();
      M.text(c, 'CHANCE OF FLURRIES', CX, 920, { size: 76, weight: 900, align: 'center', color: ICE, alpha: M.seg(t, .2, .5), maxW: 980 });
      chipIn(c, 'TUESDAY', t, .05, 300, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .25, 420, { size: 40, bg: PURP, color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S7 TUESDAY NIGHT: −10°C drops in, frost creeps from the edges (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, 1); M.weather(c, 'snow', t, W, H, { count: 160, speed: .8, wind: 40, seed: 12 }); frost(c, M.seg(t, 0, sc[5].sceneDur));
      const k = M.seg(t, 0, .4, 'outBack'); M.text(c, '−10°C', CX, M.lerp(420, 620, Math.min(1, k)), { size: 320, weight: 900, align: 'center', color: ICE, alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' });
      chipIn(c, 'TUESDAY NIGHT · LOW', t, .3, 1010, { size: 56, bg: '#fff', color: '#06101f' });
      chipIn(c, 'FORECAST', t, .45, 300, { size: 40, bg: PURP, color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S8 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = { x: -1000, y: -1500, z: .046 }; baseMap(c, t, { cold: true }); M.weather(c, 'snow', t, W, H, { count: 220, wind: 60, seed: 3 });
      c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Mild days or real winter? Which one?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['mild', 'winter'], accent: GOLD });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 8) M.header(c, window.LOGO, W, H);
  if (info.index < 8) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .5, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .3, sfx: 'ping', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .1, sfx: 'ticks', dur: .8, gain: -15 }, { t: st[2] + .9, sfx: 'thud', gain: -8 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -9 }, { t: st[3] + .2, sfx: 'ticks', dur: 1.4, gain: -16 }, { t: st[3] + sc[2].sceneDur * .62, sfx: 'pop', gain: -8 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .1, sfx: 'ticks', dur: .9, gain: -15 }, { t: st[4] + 1.0, sfx: 'pop', gain: -9 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -9 }, { t: st[5], sfx: 'wind', dur: window.FILM.total - st[5], gain: -20 }, { t: st[5] + .1, sfx: 'ticks', dur: 1.0, gain: -15 }, { t: st[5] + 1.2, sfx: 'impact', gain: -8 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .05, sfx: 'impact', gain: -7 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .3, sfx: 'thud', gain: -7 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
