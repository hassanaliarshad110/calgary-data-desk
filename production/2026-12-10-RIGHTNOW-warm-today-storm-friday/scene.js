/* 2026-12-10 Calgary Right Now (kind 1, weather people feel): "Today was the warm one, Calgary."
 * YYC 11.5 °C so far today (preliminary, NAV CANADA observation via ECCC); ECCC special weather statement for the City of Calgary:
 * a winter storm moves through Alberta on Friday, snow heaviest in the morning commute, likely under 5 cm; Calgary forecast Friday:
 * north 50 km/h gusting to 70 (diminishing in the afternoon), temperature falling to minus 2 in the afternoon, wind chill minus 10 in the afternoon
 * (ECCC 4:00 PM ABT forecast, re-checked before posting; the 11:00 AM forecast said steady near minus 1, wind chill minus 11).
 * Lead identity Data Explainer (counter slams, kinetic hook, thermometer fill) + Civic map (real city limits, roads, rivers, airport pin).
 * Continuity: today = gold/amber; Friday = ice blue on steel/navy. Full frame edge to edge, no boxed pictures (0d rule 7).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-10-RIGHTNOW-warm-today-storm-friday.md, C1-C14).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [1.7, 2.9, 3.6, 4.6, 3.6, 3.9, 2.2];
const S = M.script([
  { text: 'Today was the warm one, Calgary.', dur: DURS[0] },
  { text: 'Eleven and a half degrees at the airport so far.', dur: DURS[1] },
  { text: 'Tomorrow, Environment Canada says a winter storm moves through Alberta.', dur: DURS[2] },
  { text: 'Snow is expected to be heaviest in the morning commute, likely under five centimetres.', dur: DURS[3] },
  { text: "Calgary's forecast: north winds gusting to seventy kilometres an hour.", dur: DURS[4] },
  { text: 'And falling to minus two, with a wind chill of minus ten by afternoon.', dur: DURS[5] },
  { text: 'Ready for it? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, ICE = '#9fdcff', NAVY = '#0a1628', STEEL = '#2b3a4f', AMBER = '#ff9a3c';
const OBS = 'Observation: NAV CANADA via Environment Canada · Dec 10, 2026 · preliminary';
const FC = 'Environment Canada forecast and special weather statement · Dec 10, 2026';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };

// ---------- skies (full frame) ----------
function warmSky(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a6fb0'); g.addColorStop(.55, '#f2a65a'); g.addColorStop(1, '#ffcf7a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sx = 760 + Math.sin(t * .4) * 20, sy = 520 + Math.cos(t * .3) * 10, rg = c.createRadialGradient(sx, sy, 20, sx, sy, 700);
  rg.addColorStop(0, 'rgba(255,248,220,.95)'); rg.addColorStop(.18, 'rgba(255,220,140,.55)'); rg.addColorStop(1, 'rgba(255,200,120,0)');
  c.fillStyle = rg; c.fillRect(0, 0, W, H);
  // prairie horizon + skyline silhouette at the bottom edge (bleeds off both sides)
  c.fillStyle = 'rgba(40,30,40,.55)'; c.beginPath(); c.moveTo(0, H);
  const sk = [[0, 1660], [120, 1640], [180, 1560], [230, 1560], [240, 1500], [300, 1500], [310, 1600], [380, 1590], [400, 1430], [430, 1400], [460, 1430], [470, 1580], [560, 1570], [575, 1470], [640, 1470], [650, 1560], [720, 1550], [740, 1350], [760, 1350], [770, 1550], [860, 1560], [880, 1500], [960, 1500], [980, 1620], [W, 1640]];
  sk.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, H); c.closePath(); c.fill();
}
function stormSky(c, t, k = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(' + M.blend('#5b6b80', '#1b2636', k) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#9aa7b8', NAVY, k) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
// soft cloud band moving from the northwest (top-left) across the frame
function clouds(c, t, p, o = {}) {
  const rnd = M.rng(o.seed || 11); c.save();
  for (let i = 0; i < 46; i++) {
    const bx = rnd() * 1.6 - .6, by = rnd() * 1.4 - .5, r = 120 + rnd() * 220, sh = .25 + rnd() * .35;
    const x = (bx + p * 1.1 + t * .02) * W, y = (by + p * .9) * H;
    const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${o.light ? '200,210,222' : '150,162,180'},${sh * (o.alpha ?? 1)})`); g.addColorStop(1, 'rgba(60,70,90,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.restore();
}
function frost(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = k;
  [[0, 0, W, 0], [0, H, W, H]].forEach(() => {});
  const g = c.createRadialGradient(CX, H / 2, 300, CX, H / 2, 1200); g.addColorStop(0, 'rgba(200,235,255,0)'); g.addColorStop(1, 'rgba(210,240,255,.55)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- map: real city limits, rivers, roads; north up; full bleed ----------
const G = window.GEO;
let CAM = { x: -1000, y: -1500, z: .046 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
const AIR = M.geo.xy(51.1215, -114.0076), DG = M.geo.xy(51.000, -114.024);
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
// commute traffic: dots crawling along the main trails near Deerfoot / Glenmore
const COMMUTE = (G.roads || []).filter(r => /Deerfoot|Glenmore|Crowchild|Macleod|Memorial/.test(r.name)).flatMap(r => r.lines || []).filter(l => l.length > 1);
function traffic(c, t) {
  COMMUTE.forEach((l, li) => { const n = Math.min(6, Math.max(1, l.length / 3 | 0));
    for (let k = 0; k < n; k++) { const f = ((((t * .05 + k / n + li * .13) % 1) + 1) % 1) * (l.length - 1), i = Math.floor(f), a = l[i], b = l[Math.min(l.length - 1, i + 1)], u = f - i;
      const [x, y] = Sx(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); c.fillStyle = k % 2 ? '#ffe9a8' : '#ff5a5a'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } });
}
function windStreaks(c, t, o = {}) { const rnd = M.rng(5); c.save(); c.lineCap = 'round';
  for (let i = 0; i < (o.n || 70); i++) { const x = rnd() * W + (o.dx || 0) * t, sp = 900 + 900 * rnd(), y = (rnd() * H + t * sp) % (H + 400) - 200, l = 80 + 200 * rnd();
    c.strokeStyle = `rgba(220,240,255,${.12 + .3 * rnd()})`; c.lineWidth = 2 + 3 * rnd(); c.beginPath(); c.moveTo(x % W, y); c.lineTo((x + (o.slant || -40)) % W, y + l); c.stroke(); }
  c.restore(); }
function thermo(c, t, val, p) {
  const x = CX + 190, top = 470, bot = 1150, lo = -20, hi = 20, Y = v => bot - (v - lo) / (hi - lo) * (bot - top);
  c.save(); M.rr(c, x - 46, top - 30, 92, bot - top + 60, 46); c.fillStyle = 'rgba(255,255,255,.25)'; c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke();
  c.beginPath(); c.arc(x, bot + 70, 90, 0, 7); c.fillStyle = AMBER; c.fill(); c.stroke();
  const v = lo + (val - lo) * p; c.fillStyle = AMBER; M.rr(c, x - 28, Y(v), 56, bot + 40 - Y(v), 28); c.fill();
  for (let d = -20; d <= 20; d += 10) { c.fillStyle = '#fff'; c.fillRect(x + 52, Y(d) - 2, 30, 4); M.text(c, (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + '°', x + 96, Y(d), { size: 36, weight: 700, base: 'middle', color: '#fff' }); }
  c.restore();
}

// splits: line 1 -> S1 map + S2 thermometer; line 3 -> S4 snow map + S5 "< 5 CM"; line 5 -> S7 "-2" + S8 "-10"
const L1 = sc[1].sceneDur, L3 = sc[3].sceneDur, L5 = sc[5].sceneDur;
const D1 = [L1 * .45, L1 * .55], D3 = [L3 * .5, L3 * .5], D5 = [L5 * .42, L5 * .58];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): warm sky, 11.5°C already slamming in, hook words punching, chip (C1, C12)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      warmSky(c, t);
      if (THUMB) { // designed cover: full-bleed warm-to-storm sky, today's number, Friday's forecast
        c.save(); const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(.35, 'rgba(20,30,48,0)'); g.addColorStop(.75, 'rgba(20,30,48,.85)'); g.addColorStop(1, 'rgba(10,22,40,.95)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
        M.weather(c, 'snow', 3, W, H, { count: 140, seed: 4 });
      }
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, THUMB ? 840 : 860); c.scale(s, s); M.text(c, '11.5°C', 0, 0, { size: THUMB ? 280 : 250, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: '#7a3b00' }); c.restore();
      M.kinetic(c, 'Warm today. Storm tomorrow.', THUMB ? 9 : t, CX, THUMB ? 300 : 300, { t0: -.12, size: 128, maxW: 900, every: .09, highlight: ['storm'], accent: ICE });
      chipIn(c, 'SO FAR TODAY · YYC AIRPORT', t, .45, THUMB ? 1000 : 1050, { size: 52, bg: NAVY, color: '#fff' });
      if (THUMB) {
        M.text(c, '→ −2°C', CX, 1160, { size: 170, weight: 900, align: 'center', color: ICE, stroke: 8, strokeColor: '#06101f' });
        M.chip(c, 'FRIDAY · FORECAST', CX, 1370, { align: 'center', size: 50, bg: ICE, color: '#06101f' });
      }
  } },
  // S1 WHERE: push-in on the real Calgary map to the airport, pin drops, date chip (C1)
  { dur: D1[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const p = M.seg(t, 0, D1[0], 'outCubic'); CAM = { x: M.lerp(-1000, AIR[0], p), y: M.lerp(-1500, AIR[1] - 1500, p), z: Math.exp(M.lerp(Math.log(.046), Math.log(.11), p)) };
      baseMap(c, t); airportPin(c, t, M.seg(t, .15, .45, 'outBack'));
      chipIn(c, "CALGARY INT'L AIRPORT", t, .3, 1130, { size: 52, bg: '#081428', color: '#fff' });
      chipIn(c, 'THU DEC 10', t, .05, 300, { size: 60, bg: GOLD, color: '#0b1f3a' });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2 HOW WARM: thermometer fills to 11.5 with a counter; preliminary observation chip (C1, C14)
  { dur: D1[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      warmSky(c, t); c.fillStyle = 'rgba(10,22,40,.25)'; c.fillRect(0, 0, W, H);
      const p = M.seg(t, .05, D1[1] * .7, 'outCubic'); thermo(c, t, 11.5, p);
      c.save(); c.translate(-230, 0); M.counter(c, 11.5, p, CX, 600, { size: 140, weight: 900, color: '#fff', decimals: 1, suffix: '°C', slam: true }); c.restore();
      chipIn(c, 'SO FAR · PRELIMINARY', t, .25, 300, { size: 50, bg: GOLD, color: '#0b1f3a' });
      M.evidence(c, 'OBSERVATION', CX - 230, 790, { align: 'center', size: 30 });
      M.source(c, OBS, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S3 THE TURN: sky darkens, storm band rolls in from the northwest over the map (C2, C13)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      CAM = { x: -1000, y: -1500, z: .046 }; baseMap(c, t, { cold: true });
      const p = M.seg(t, 0, sc[2].sceneDur, 'inOutSine'); c.fillStyle = `rgba(10,16,28,${.15 + .35 * p})`; c.fillRect(0, 0, W, H);
      clouds(c, t, M.lerp(-.55, .15, p), { light: true, alpha: 1.2 });
      chipIn(c, 'FRIDAY · WINTER STORM', t, .1, 300, { size: 64, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .3, 420, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.text(c, 'Special weather statement in effect for the City of Calgary', CX, 1080, { size: 46, weight: 700, align: 'center', maxW: 900, color: '#fff', alpha: M.seg(t, .5, .8) });
      M.source(c, FC + ' · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4 WHEN: snow over the Deerfoot / Glenmore commute, traffic crawling (C3)
  { dur: D3[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const p = M.seg(t, 0, D3[0], 'outCubic'); CAM = { x: M.lerp(DG[0] - 3000, DG[0], p), y: DG[1] + 1500, z: M.lerp(.09, .12, p) };
      baseMap(c, t, { cold: true }); traffic(c, t); c.fillStyle = 'rgba(200,215,235,.12)'; c.fillRect(0, 0, W, H);
      M.weather(c, 'snow', t, W, H, { count: 420, speed: 1.6, wind: 40, seed: 7 });
      chipIn(c, 'HEAVIEST IN THE MORNING COMMUTE', t, .1, 300, { size: 50, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .3, 410, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.source(c, FC + ' · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5 HOW MUCH: "< 5 CM" slams in over falling snow (C4)
  { dur: D3[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, .8); M.weather(c, 'snow', t, W, H, { count: 500, speed: 1.4, wind: 30, seed: 9 });
      const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.3, 1, k); c.save(); c.translate(CX, 760); c.scale(s, s);
      M.text(c, '< 5 CM', 0, 0, { size: 250, weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: Math.min(1, k * 2) }); c.restore();
      chipIn(c, 'LIKELY · CALGARY', t, .3, 950, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .45, 300, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S6 WIND: streaks rush down from the north, counter rolls to 70 km/h gusts (C5, C13)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, 1); clouds(c, t * 3, .1, { light: true, alpha: .35, seed: 21 }); windStreaks(c, t, { n: 80, slant: -30 });
      chipIn(c, 'NORTH WIND · FRIDAY', t, .05, 300, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .25, 420, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.counter(c, 70, M.seg(t, .1, sc[4].sceneDur * .6), CX, 660, { size: 330, weight: 900, color: '#fff', slam: true, accent: ICE });
      M.text(c, 'KM/H GUSTS', CX, 1040, { size: 84, weight: 900, align: 'center', color: ICE, alpha: M.seg(t, .3, .6) });
      const a = M.seg(t, .2, .5); M.text(c, '↓', 160, 560 + Math.sin(t * 8) * 12, { size: 160, weight: 900, align: 'center', color: '#fff', alpha: a * .8 }); M.text(c, 'N', 160, 470, { size: 50, weight: 800, align: 'center', color: '#fff', alpha: a * .8 });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S7 FRIDAY TEMPERATURE: −2°C drops in, frost creeps from the edges (C6)
  { dur: D5[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, .9); M.weather(c, 'snow', t, W, H, { count: 260, speed: 1, wind: 80, seed: 12 }); frost(c, M.seg(t, 0, D5[0]));
      const k = M.seg(t, 0, .4, 'outBack'); M.text(c, '−2°C', CX, M.lerp(420, 640, Math.min(1, k)), { size: 300, weight: 900, align: 'center', color: ICE, alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' });
      chipIn(c, 'FRIDAY AFTERNOON · FALLING TO', t, .3, 1010, { size: 52, bg: '#fff', color: '#06101f' });
      chipIn(c, 'FORECAST', t, .45, 300, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S8 WIND CHILL: −10 slams in, snow blowing sideways (C7)
  { dur: D5[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      stormSky(c, t, 1); windStreaks(c, t, { n: 40, slant: 120, dx: 400 }); M.weather(c, 'snow', t, W, H, { count: 420, speed: 1.2, wind: 260, seed: 14 }); frost(c, .8);
      const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.3, 1, k); c.save(); c.translate(CX, 760); c.scale(s, s);
      M.text(c, '−10', 0, 0, { size: 340, weight: 900, align: 'center', base: 'middle', color: ICE, stroke: 10, strokeColor: '#06101f', alpha: Math.min(1, k * 2) }); c.restore();
      chipIn(c, 'WIND CHILL · FRIDAY AFTERNOON', t, .3, 990, { size: 52, bg: '#fff', color: '#06101f' });
      chipIn(c, 'FORECAST', t, .45, 300, { size: 40, bg: '#b58cff', color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S9 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = { x: -1000, y: -1500, z: .046 }; baseMap(c, t, { cold: true }); M.weather(c, 'snow', t, W, H, { count: 300, wind: 60, seed: 3 });
      c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Ready for it? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'], accent: ICE });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 9) M.header(c, window.LOGO, W, H);
  if (info.index < 9) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .5, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .3, sfx: 'ping', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .1, sfx: 'ticks', dur: D1[1] * .6, gain: -15 }, { t: st[2] + D1[1] * .7, sfx: 'pop', gain: -9 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -9 }, { t: st[3], sfx: 'wind', dur: window.FILM.total - st[3], gain: -20 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .05, sfx: 'impact', gain: -7 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -9 }, { t: st[6] + .1, sfx: 'ticks', dur: sc[4].sceneDur * .5, gain: -15 }, { t: st[6] + sc[4].sceneDur * .6, sfx: 'impact', gain: -8 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .3, sfx: 'thud', gain: -7 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -10 }, { t: st[8] + .05, sfx: 'impact', gain: -6 },
  { t: st[9] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
