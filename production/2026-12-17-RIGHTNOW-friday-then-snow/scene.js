/* 2026-12-17 Calgary Right Now (kind 1, weather people feel): "Enjoy Friday. Snow's in the forecast."
 * Environment Canada (ECCC) Calgary forecast (citypage s0000047, issued 4:00 PM ABT Dec 17): Friday high 6, Saturday high zero, Sunday high minus 3,
 * snow Sunday night and Monday, Monday high minus 8.
 * Lead identity Data Explainer (counter slams, kinetic hook, cumulative bars) + Civic map (real city limits, rivers, roads).
 * Continuity: Friday's warmth is gold; the cold days and the snow are ice blue on steel. Full frame edge to edge, no boxed pictures (0d rule 7).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-17-RIGHTNOW-friday-then-snow.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [1.9, 3.6, 3.0, 2.2, 2.3, 2.2];
const S = M.script([
  { text: "Enjoy Friday. Snow's in the forecast.", dur: DURS[0] },
  { text: "Environment Canada's Calgary forecast has a high of plus six on Friday.", dur: DURS[1] },
  { text: "Saturday's high drops to zero. Sunday, minus three.", dur: DURS[2] },
  { text: 'Then snow, Sunday night and Monday.', dur: DURS[3] },
  { text: "Monday's high is just minus eight.", dur: DURS[4] },
  { text: 'Ready for the snow? Yes or no?', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, ICE = '#9fdcff', NAVY = '#0a1628', STEEL = '#2b3a4f', PURP = '#b58cff';
const FC = 'Environment Canada forecast for Calgary · issued Dec 17, 2026';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };

// ---------- skies (full frame) ----------
function sunSky(c, t, warm) { // warm 1 = bright gold Friday, 0 = cold steel
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgb(' + M.blend('#1b2636', '#2f6db5', warm) + ')'); g.addColorStop(.55, 'rgb(' + M.blend('#3b4a5e', '#f2a65a', warm) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#8a97a8', '#ffd58a', warm) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { const sx = 780 + Math.sin(t * .5) * 16, sy = 560, rg = c.createRadialGradient(sx, sy, 20, sx, sy, 720);
    rg.addColorStop(0, `rgba(255,250,225,${.95 * warm})`); rg.addColorStop(.2, `rgba(255,220,140,${.55 * warm})`); rg.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H); }
  skyline(c, .6);
}
function skyline(c, a) {
  c.fillStyle = `rgba(16,22,34,${a})`; c.beginPath(); c.moveTo(0, H);
  const sk = [[0, 1660], [120, 1640], [180, 1560], [230, 1560], [240, 1500], [300, 1500], [310, 1600], [380, 1590], [400, 1430], [430, 1400], [460, 1430], [470, 1580], [560, 1570], [575, 1470], [640, 1470], [650, 1560], [720, 1550], [740, 1350], [760, 1350], [770, 1550], [860, 1560], [880, 1500], [960, 1500], [980, 1620], [W, 1640]];
  sk.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(W, H); c.closePath(); c.fill();
}
function stormSky(c, t, k = 1) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgb(' + M.blend('#5b6b80', '#1b2636', k) + ')'); g.addColorStop(1, 'rgb(' + M.blend('#9aa7b8', NAVY, k) + ')');
  c.fillStyle = g; c.fillRect(0, 0, W, H); skyline(c, .55);
}
function frost(c, k) { if (k <= 0) return; c.save(); c.globalAlpha = k;
  const g = c.createRadialGradient(CX, H / 2, 300, CX, H / 2, 1200); g.addColorStop(0, 'rgba(200,235,255,0)'); g.addColorStop(1, 'rgba(210,240,255,.55)');
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); }
function coldBand(c, k) { // steel-blue cold air rising from the bottom of the frame (the colder days coming); no snow drawn on Friday
  if (k <= 0) return; const y = M.lerp(H + 40, 1380, k), g = c.createLinearGradient(0, y - 220, 0, H);
  g.addColorStop(0, 'rgba(43,58,79,0)'); g.addColorStop(.35, 'rgba(43,58,79,.85)'); g.addColorStop(1, 'rgba(14,26,44,.98)'); c.fillStyle = g; c.fillRect(0, y - 220, W, H - y + 220); }
function snowBank(c, k) { // snow rising from the bottom of the frame (hook: snow is on the way)
  if (k <= 0) return; const y = M.lerp(H + 40, 1560, k); c.save(); c.fillStyle = 'rgba(235,246,255,.92)'; c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 60) c.lineTo(x, y + Math.sin(x * .013) * 26 + Math.sin(x * .031) * 12); c.lineTo(W, H); c.closePath(); c.fill(); c.restore(); }

// ---------- map: real city limits, rivers, roads; north up; full bleed ----------
const G = window.GEO;
let CAM = { x: -1000, y: -1500, z: .046 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
function baseMap(c, t, o = {}) {
  c.fillStyle = o.cold ? '#0d1a2c' : '#12223a'; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); (G.boundary[0] || []).forEach(r => ringPath(c, r)); c.fillStyle = o.cold ? '#1b2b42' : '#1e3354'; c.fill('evenodd');
  c.lineWidth = 5; c.strokeStyle = o.cold ? 'rgba(159,220,255,.6)' : 'rgba(242,182,50,.8)'; c.stroke(); c.restore();
  c.fillStyle = '#2a5a86'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => ringPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#4fc3f7'; c.globalAlpha = .75; c.lineWidth = Math.max(3, 60 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = o.cold ? 'rgba(220,235,250,.45)' : 'rgba(220,226,240,.4)'; c.lineWidth = Math.max(2.5, 40 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || []));
  M.text(c, 'N ↑', 960, 480, { size: 40, weight: 800, color: '#fff' });
}

// ---------- S3: forecast highs Fri / Sat / Sun, revealed one by one (cumulative) ----------
function highs(c, t, d) {
  const base = 900, u = 46, cols = [['FRI', 6, GOLD], ['SAT', 0, '#e6f2ff'], ['SUN', -3, ICE]], xs = [230, CX, 820];
  c.save(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(0, base); c.lineTo(W, base); c.stroke(); c.setLineDash([]); c.restore();
  M.text(c, '0°', 40, base - 52, { size: 42, weight: 800, color: '#fff' });
  cols.forEach(([lab, v, col], i) => {
    const t0 = i === 0 ? 0 : i === 1 ? d * .12 : d * .55, p = THUMB ? 1 : M.seg(t, t0, t0 + .45, 'outCubic'); if (p <= 0) return;
    const x = xs[i], bw = 200; c.fillStyle = col;
    if (v > 0) c.fillRect(x - bw / 2, base - v * u * p, bw, v * u * p);
    else if (v < 0) c.fillRect(x - bw / 2, base, bw, -v * u * p);
    else c.fillRect(x - bw / 2, base - 7, bw, 14);
    const a = Math.min(1, p * 1.6), lbl = v > 0 ? '+' + v + '°' : v < 0 ? '−' + (-v) + '°' : '0°';
    M.text(c, lbl, x, v > 0 ? base - v * u - 150 : v < 0 ? base - 150 : base - 150, { size: 104, weight: 900, align: 'center', color: v > 0 ? GOLD : '#fff', alpha: a, stroke: 6, strokeColor: '#06101f' });
    M.text(c, lab, x, (v < 0 ? base - v * u : base) + 40, { size: 60, weight: 900, align: 'center', color: '#fff', alpha: a });
  });
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): gold Friday sky, +6°C slamming in, hook words punching, a cold band rising from the bottom; no snow on Friday (C1, C4, C8)
  { dur: THUMB ? sc[0].sceneDur : 1.65, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      sunSky(c, t, 1); coldBand(c, THUMB ? .8 : M.seg(t, .15, 1.65, 'outCubic') * .6);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.14, 1, k);
      c.save(); c.translate(CX, 860); c.scale(s, s); M.text(c, '+6°C', 0, 0, { size: THUMB ? 300 : 280, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 12, strokeColor: '#7a3b00' }); c.restore();
      M.kinetic(c, 'Enjoy Friday. Then snow.', THUMB ? 9 : t, CX, 300, { t0: -.12, size: 128, maxW: 920, every: .09, highlight: ['friday.', 'snow.'], accent: GOLD });
      chipIn(c, "FRIDAY'S HIGH · FORECAST", t, .4, 1080, { size: 54, bg: NAVY, color: '#fff' });
      if (THUMB) chipIn(c, 'CALGARY · FRI DEC 18', t, 0, 1210, { size: 50, bg: GOLD, color: '#0b1f3a' });
      else if (t > .6) M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S0b SPLIT (second shot of the hook): Friday stays gold on top, the cold steel half rises from the bottom with snow labelled Sunday night (C1, C4, C6)
  { dur: Math.max(.6, sc[0].sceneDur - 1.65), trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = Math.max(.6, sc[0].sceneDur - 1.65), y = M.lerp(1500, 960, M.seg(t, 0, d * .7, 'outCubic'));
      sunSky(c, t, 1); M.text(c, '+6°C', CX, 690, { size: 200, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: '#7a3b00' });
      chipIn(c, 'FRI DEC 18 · HIGH', t, 0, 835, { size: 54, bg: GOLD, color: '#0b1f3a' });
      c.save(); c.beginPath(); c.rect(0, y, W, H - y); c.clip(); stormSky(c, t, 1); M.weather(c, 'snow', t, W, H, { count: 260, speed: 1, wind: 70, seed: 21 }); c.restore();
      c.fillStyle = ICE; c.fillRect(0, y - 4, W, 8);
      M.text(c, 'SNOW', CX, y + 140, { size: 170, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: M.seg(t, .15, .4) });
      chipIn(c, 'SUN NIGHT, DEC 20', t, .3, y + 275, { size: 54, bg: ICE, color: '#06101f' });
      M.kinetic(c, 'Enjoy Friday. Then snow.', 9, CX, 300, { t0: -.12, size: 128, maxW: 920, every: .09, highlight: ['friday.', 'snow.'], accent: GOLD });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S1 WHERE: push-in on the real Calgary map, city limits glow, forecast chips (C6, C7)
  { dur: sc[1].sceneDur * .45, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .45, p = M.seg(t, 0, d, 'outCubic'); CAM = { x: -1000, y: -1500, z: Math.exp(M.lerp(Math.log(.03), Math.log(.047), p)) };
      baseMap(c, t, {});
      chipIn(c, 'ENVIRONMENT CANADA', t, .05, 300, { size: 56, bg: '#fff', color: '#0b1f3a' });
      chipIn(c, 'CALGARY FORECAST · ISSUED THU DEC 17', t, .25, 1160, { size: 48, bg: '#081428', color: '#fff' });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2 FRIDAY: bright sky, counter rolls to +6°C (C1, C6)
  { dur: sc[1].sceneDur * .55, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur * .55; sunSky(c, t, M.lerp(.7, 1, M.seg(t, 0, d)));
      M.counter(c, 6, M.seg(t, .05, d * .55), CX, 660, { size: 300, weight: 900, color: '#fff', decimals: 0, prefix: '+', suffix: '°C', slam: true, accent: GOLD, stroke: 10, strokeColor: '#7a3b00' });
      chipIn(c, 'FRI DEC 18 · HIGH', t, .2, 1060, { size: 58, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, 'FORECAST', t, .35, 300, { size: 42, bg: PURP, color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S3 THE DROP: forecast highs Fri +6, Sat 0, Sun −3 as bars from a zero line (C1, C2, C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[2].sceneDur; sunSky(c, t, M.lerp(.6, 0, M.seg(t, 0, d))); c.fillStyle = 'rgba(8,16,30,.6)'; c.fillRect(0, 0, W, H);
      highs(c, t, d);
      chipIn(c, 'FORECAST HIGHS', t, .05, 300, { size: 56, bg: '#fff', color: '#0b1f3a' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4 SNOW: heavy snow, "SNOW" slams, day chips Sun night + Mon (C4, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[3].sceneDur; stormSky(c, t, 1); M.weather(c, 'snow', t, W, H, { count: 420, speed: 1.1, wind: 90, seed: 9 }); snowBank(c, M.seg(t, 0, d, 'outCubic') * .9);
      const k = M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.3, 1, k); c.save(); c.translate(CX, 700); c.scale(s, s);
      M.text(c, 'SNOW', 0, 0, { size: 280, weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' }); c.restore();
      chipIn(c, 'SUN NIGHT, DEC 20', t, .15, 960, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'MON DEC 21', t, d * .5, 1080, { size: 58, bg: ICE, color: '#06101f' });
      chipIn(c, 'FORECAST', t, .3, 300, { size: 42, bg: PURP, color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5 MONDAY: −8°C drops in with light snow, frost creeps from the edges (C5, C6)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[4].sceneDur; stormSky(c, t, 1); M.weather(c, 'snow', t, W, H, { count: 140, speed: .7, wind: 40, seed: 12 }); frost(c, M.seg(t, 0, d)); // Monday: "Snow. High minus 8."
      const k = M.seg(t, .05, .45, 'outBack'); M.text(c, '−8°C', CX, M.lerp(440, 620, Math.min(1, k)), { size: 320, weight: 900, align: 'center', color: ICE, alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#06101f' });
      chipIn(c, 'MON DEC 21 · HIGH', t, .3, 1010, { size: 58, bg: '#fff', color: '#06101f' });
      chipIn(c, 'FORECAST', t, .45, 300, { size: 42, bg: PURP, color: '#06101f' });
      M.source(c, FC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = { x: -1000, y: -1500, z: .046 }; baseMap(c, t, { cold: true }); M.weather(c, 'snow', t, W, H, { count: 220, wind: 60, seed: 3 });
      c.fillStyle = 'rgba(8,16,30,.55)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Ready for the snow? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'], accent: GOLD });
      M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 }, { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .2, sfx: 'thud', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .3, sfx: 'ping', gain: -9 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .1, sfx: 'ticks', dur: .8, gain: -15 }, { t: st[3] + .9, sfx: 'pop', gain: -8 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -9 }, { t: st[4] + .2, sfx: 'pop', gain: -10 }, { t: st[4] + sc[2].sceneDur * .12 + .2, sfx: 'pop', gain: -10 }, { t: st[4] + sc[2].sceneDur * .55 + .2, sfx: 'thud', gain: -8 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5], sfx: 'wind', dur: window.FILM.total - st[5], gain: -20 }, { t: st[5] + .05, sfx: 'impact', gain: -7 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -9 }, { t: st[6] + .3, sfx: 'thud', gain: -7 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
