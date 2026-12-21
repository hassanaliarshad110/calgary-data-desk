/* 2026-12-21 Calgary Right Now (kind 4, map reveal): "Going sledding? The City's 22 hills, and the catch".
 * The 22 hills of the City of Calgary list (calgary.ca/parks/activities/tobogganing.html), placed by build_data.py -> hills.js
 * (City toboggan hill feature layer centroids; Prairie Winds by address; Scarboro at its community centroid).
 * Lead identity Data Explainer + Civic real map (north up) + drawn winter slope. Full frame edge to edge, nothing boxed.
 * Every on-screen word and figure: packages/2026-12-21-RIGHTNOW-sledding-hills.md (audited).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param durs=a,b,c,d,e,f --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.2, 3.6, 5.6, 5.6, 3.4, 3.4];
const LINES = [
  'Going sledding, Calgary? Not every City hill is allowed.',
  'The City lists twenty-two hills for tobogganing in its parks.',
  "Here's the catch: its parks bylaw prohibits sledding downhill in any other City-maintained park.",
  'Eight are in the southwest, seven in the northeast, four in the northwest, and three in the southeast.',
  "The City's tips: wear a helmet, and don't sled at night.",
  'Is one near you? Yes or no? Drop your thoughts below.',
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .15, tail: 1.4 });
const sc = S.scenes, G = window.GEO;
const GOLD = '#ffc233', ICE = '#45d3ff', MINT = '#6ee7a8', CORAL = '#ff8a6b', INK = '#06101f';
const QC = { SW: GOLD, NE: ICE, NW: MINT, SE: CORAL };
const MAPSRC = 'Hills: City of Calgary (list and toboggan hill map) · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const CITYSRC = 'Source: City of Calgary, Tobogganing and sledding';
let P = null, HL = [];
window.PRELOAD = () => new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'hills.js'; s.onload = async () => { build(); for (const w of [500, 700, 800, 900]) await document.fonts.load(w + ' 40px "Fira Sans"'); res(); }; s.onerror = rej; document.head.appendChild(s); });
function build() {
  P = {}; const bd = new Path2D(); (G.boundary[0] || []).forEach(r => { r.forEach(([x, y], i) => i ? bd.lineTo(x, -y) : bd.moveTo(x, -y)); bd.closePath(); }); P.bd = bd;
  const rv = new Path2D(); G.rivers.filter(r => /Bow|Elbow/.test(r.name)).forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rv.lineTo(x, -y) : rv.moveTo(x, -y)))); P.rv = rv;
  const wt = new Path2D(); G.water.forEach(w => w.polys.forEach(p => p.forEach(r => { r.forEach(([x, y], i) => i ? wt.lineTo(x, -y) : wt.moveTo(x, -y)); wt.closePath(); }))); P.wt = wt;
  const rd = new Path2D(); G.roads.forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rd.lineTo(x, -y) : rd.moveTo(x, -y)))); P.rd = rd;
  const pk = new Path2D(); G.parks.forEach(p => (p.polys || []).forEach(q => q.forEach(r => { r.forEach(([x, y], i) => i ? pk.lineTo(x, -y) : pk.moveTo(x, -y)); pk.closePath(); }))); P.pk = pk;
  // order of appearance for the counter: sweep from the northwest, clockwise-ish by angle
  HL = window.HILLS.slice().sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
}
let CAM = { x: -900, y: -1500, z: .04, sy: 960 };
const sp = (x, y) => [(x - CAM.x) * CAM.z + CX + 20, (CAM.y - y) * CAM.z + CAM.sy];
const zoomTo = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)), sy: M.lerp(a.sy, b.sy, p) });
const CITY = { x: -1100, y: -1700, z: .0405, sy: 1010 }, CITY2 = { x: -1000, y: -1500, z: .0455, sy: 1000 };
/** o.shown: how many hills (in HL order) are lit; o.quad: {SW:a,...} quadrant highlight 0..1; o.dim: alpha for unlit hills */
function map(c, t, o = {}) {
  const z = CAM.z, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1a31'); g.addColorStop(1, '#0d2442'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX + 20, CAM.sy); c.scale(z, z); c.translate(-CAM.x, CAM.y); c.lineCap = 'round'; c.lineJoin = 'round';
  const px = n => n / z;
  c.fillStyle = '#132d52'; c.fill(P.bd, 'evenodd'); c.fillStyle = 'rgba(40,90,80,.35)'; c.fill(P.pk, 'evenodd');
  c.strokeStyle = 'rgba(160,195,235,.5)'; c.lineWidth = px(2.5); c.stroke(P.bd);
  c.fillStyle = '#0a3350'; c.fill(P.wt, 'evenodd'); c.strokeStyle = '#0e4468'; c.lineWidth = Math.max(px(5), 90); c.stroke(P.rv);
  c.strokeStyle = 'rgba(120,150,195,.45)'; c.lineWidth = px(2.2); c.stroke(P.rd);
  c.restore();
  const shown = o.shown ?? HL.length;
  HL.forEach((h, i) => { const [x, y] = sp(h.x, h.y); const on = i < shown; const q = o.quad ? (o.quad[h.q] || 0) : 0;
    const col = q > 0 ? QC[h.q] : GOLD, k = on ? 1 : (o.dim ?? 0); if (k <= 0) return;
    const pop = o.popT != null && on ? M.seg(o.popT - i * (o.popEvery || 0), 0, .25, 'outBack') : 1; if (pop <= 0) return;
    const pulse = 1 + .18 * Math.sin(t * 5 + i), r = (o.r || 15) * pop * (q > 0 ? 1.3 : 1);
    c.save(); c.globalAlpha = k * (o.quad && q <= 0 && Object.keys(o.quad).length ? .35 : 1);
    c.fillStyle = col; c.globalAlpha *= .28; c.beginPath(); c.arc(x, y, r * 2.4 * pulse, 0, 7); c.fill(); c.globalAlpha /= .28;
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r * .42, 0, 7); c.fill(); c.restore(); });
}
const shadeTop = (c, a = .85, h = 760) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(6,14,28,${a})`); g.addColorStop(.6, `rgba(6,14,28,${a * .72})`); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
const north = (c, y = 1180) => M.text(c, 'N ↑', 930, y, { size: 44, weight: 800, color: '#fff' });
const src = (c, a) => M.source(c, a, 40, 1500, { size: 22, maxW: 900 });
const chip = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .25, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y + (1 - k) * 24, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
const big = (c, s, t, t0, x, y, size, col) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; const q = M.lerp(1.5, 1, k); c.save(); c.translate(x, y); c.scale(q, q); M.text(c, s, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col || '#fff', alpha: Math.min(1, k * 2), stroke: 10, strokeColor: INK }); c.restore(); };

// ---------- drawn winter slope, full bleed; a sled runs down it ----------
function slope(c, t, o = {}) {
  const cam = o.cam || { x: 540, y: 960, z: 1 }; c.save(); c.translate(W / 2, H / 2); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y);
  const night = o.night || 0, sky = c.createLinearGradient(0, -300, 0, 1100);
  sky.addColorStop(0, night ? '#050b1c' : '#22325e'); sky.addColorStop(.6, night ? '#0e1a3a' : '#6a5f9c'); sky.addColorStop(1, night ? '#1b2b52' : '#f2a17a'); c.fillStyle = sky; c.fillRect(-700, -500, 2500, 1700);
  if (!night) { c.fillStyle = 'rgba(255,214,150,.9)'; c.beginPath(); c.arc(860, 860, 70, 0, 7); c.fill(); }
  // far hills + skyline silhouette
  c.fillStyle = night ? '#16264a' : '#4b5d93'; c.beginPath(); c.moveTo(-700, 950); for (let x = -700; x <= 1800; x += 60) c.lineTo(x, 900 - 60 * Math.sin(x * .004) - 30 * Math.sin(x * .011)); c.lineTo(1800, 1300); c.lineTo(-700, 1300); c.fill();
  c.fillStyle = night ? '#0f1c3a' : '#3a4a7c'; [[-80, 120], [-20, 190], [40, 150], [110, 260], [170, 210], [240, 140], [300, 175]].forEach(([x, h]) => c.fillRect(x + 380, 900 - h, 50, h + 40));
  // the slope (curve) in snow
  const sy = x => 760 + 720 / (1 + Math.exp(-(x - 560) / 260));
  c.fillStyle = '#e9f3ff'; c.beginPath(); c.moveTo(-700, sy(-700)); for (let x = -700; x <= 1800; x += 20) c.lineTo(x, sy(x)); c.lineTo(1800, 2600); c.lineTo(-700, 2600); c.fill();
  c.strokeStyle = 'rgba(160,190,230,.6)'; c.lineWidth = 6; c.beginPath(); for (let x = -700; x <= 1800; x += 20) { const y = sy(x) + 60; x === -700 ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
  // pine trees on the left ridge
  [[-420, 1.1], [-300, .9], [-190, 1.25], [1260, 1], [1380, .85]].forEach(([x, s]) => { const y = sy(x) + 8; c.fillStyle = night ? '#0b2a2a' : '#1f4b45'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - 260 * s + k * 70 * s); c.lineTo(x - (70 + k * 25) * s, y - 120 * s + k * 60 * s); c.lineTo(x + (70 + k * 25) * s, y - 120 * s + k * 60 * s); c.fill(); } c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 260 * s); c.lineTo(x - 30 * s, y - 210 * s); c.lineTo(x + 30 * s, y - 210 * s); c.fill(); });
  // sled
  if (o.sled != null) { const p = o.sled, x = M.lerp(-100, 1250, p), y = sy(x), a = Math.atan2(sy(x + 5) - y, 5);
    c.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 14; k++) { const r = M.rng(k * 7 + 3); c.beginPath(); c.arc(x - 40 - k * 16, y - 10 - r() * 40 * (1 - k / 14), 8 + r() * 10, 0, 7); c.fill(); }
    c.save(); c.translate(x, y - 8); c.rotate(a); c.scale(1.7, 1.7); c.fillStyle = '#e5484d'; M.rr(c, -95, -40, 190, 40, 18); c.fill(); c.fillStyle = '#b8353a'; c.fillRect(-95, -8, 190, 8);
    c.strokeStyle = '#2a3648'; c.lineWidth = 7; c.beginPath(); c.moveTo(95, -30); c.quadraticCurveTo(140, -40, 120, -70); c.stroke(); c.restore(); }
  c.restore();
  if (night) { c.fillStyle = '#fff'; for (let k = 0; k < 70; k++) { const r = M.rng(k + 40); c.globalAlpha = .4 + .5 * r(); c.beginPath(); c.arc(r() * W, r() * 700, 2 + r() * 2, 0, 7); c.fill(); } c.globalAlpha = 1; }
}
function helmet(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-.08 + .03 * Math.sin(t * 2));
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 150, 230, 30, 0, 0, 7); c.fill();
  c.fillStyle = '#ffc233'; c.beginPath(); c.moveTo(-220, 110); c.bezierCurveTo(-230, -150, 220, -170, 230, 100); c.lineTo(-220, 110); c.fill();
  c.fillStyle = '#e0a51f'; c.fillRect(-225, 80, 455, 40); c.fillStyle = '#1b2a44'; M.rr(c, 30, 20, 190, 70, 30); c.fill();
  c.strokeStyle = '#fff3c4'; c.lineWidth = 14; c.beginPath(); c.arc(0, 100, 170, Math.PI * 1.15, Math.PI * 1.45); c.stroke();
  c.fillStyle = '#1b2a44'; [-120, -50, 20].forEach(v => { M.rr(c, v, -95, 36, 70, 16); c.fill(); }); c.restore(); }
function moonNo(c, x, y, s, t, k) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#f4f1d8'; c.beginPath(); c.arc(0, 0, 120, 0, 7); c.fill(); c.fillStyle = '#0e1a3a'; c.beginPath(); c.arc(55, -35, 110, 0, 7); c.fill();
  if (k > 0) { c.strokeStyle = '#ff5a5f'; c.lineWidth = 26; c.globalAlpha = Math.min(1, k * 2); c.beginPath(); c.arc(0, 0, 175, 0, 7 * Math.min(1, k)); c.stroke(); if (k > .5) { c.beginPath(); c.moveTo(-124, -124); c.lineTo(124, 124); c.stroke(); } }
  c.restore(); }

const q0 = 2.0, q2a = 1.9;
const shots = [
  // S0a HOOK: the whole map with the 22 hills lit at frame 0, pushing in
  { dur: THUMB ? 5 : q0, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, THUMB ? 0 : M.seg(t, 0, q0, 'outCubic')); map(c, t, { r: 16 }); M.weather(c, 'snow', t, W, H, { count: 150, speed: 1.2, wind: 80, seed: 4 }); shadeTop(c, .92, 820);
      const ty = THUMB ? 140 : 0; M.kinetic(c, 'Going sledding?', THUMB ? 9 : t, CX, 200 + ty, { t0: -.5, size: 150, maxW: 900, every: .08, highlight: ['sledding'], accent: GOLD });
      big(c, '22', t, .22, CX, 690 + ty, 330, GOLD); chip(c, 'CITY HILLS FOR TOBOGGANING', t, .5, 880 + ty, { size: 56, bg: '#fff', color: INK });
      if (!THUMB) { north(c); src(c, MAPSRC); } } },
  // S0b drawn slope, a sled runs down: NOT EVERY CITY HILL (C2)
  { dur: sc[0].sceneEnd - q0, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { slope(c, t, { sled: M.lerp(.12, .78, M.seg(t, 0, 1.5, 'inQuad')), cam: { x: M.lerp(560, 640, M.seg(t, 0, 2)), y: 1100, z: 1.12 } }); M.weather(c, 'snow', t, W, H, { count: 120, speed: 1, wind: 50, seed: 8 }); shadeTop(c, .7, 600);
      chip(c, 'NOT EVERY CITY HILL', t, .1, 330, { size: 66, bg: GOLD, color: INK }); src(c, CITYSRC); } },
  // S1 the counter: hills pop in, 0 -> 22 (C1, C5)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { const d = sc[1].sceneDur, n = Math.round(22 * M.seg(t, .15, Math.min(d - .6, 2.6), 'inOutCubic'));
      CAM = zoomTo(CITY2, CITY, M.seg(t, 0, d)); map(c, t, { shown: n, popT: t, popEvery: 0, dim: .0 }); shadeTop(c, .9, 760);
      chip(c, "THE CITY'S LIST", t, .05, 220, { size: 56, bg: '#fff', color: INK }); big(c, String(n), t, .05, CX - 140, 520, 280, GOLD);
      M.text(c, 'HILLS', CX + 190, 520, { size: 120, weight: 900, base: 'middle', align: 'center', color: '#fff', stroke: 8, strokeColor: INK, alpha: M.seg(t, .2, .5) });
      north(c); src(c, MAPSRC); } },
  // S2a HERE'S THE CATCH over the slope at dusk
  { dur: q2a, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { slope(c, t, { cam: { x: 420, y: M.lerp(1150, 1080, M.seg(t, 0, q2a)), z: 1.3 } }); c.fillStyle = 'rgba(6,14,28,.45)'; c.fillRect(0, 0, W, H);
      M.kinetic(c, "Here's the catch", t, CX, 520, { t0: 0, size: 150, maxW: 860, every: .12, highlight: ['catch'], accent: GOLD }); } },
  // S2b the bylaw stamp (C2)
  { dur: sc[2].sceneDur - q2a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { slope(c, t + 3, { cam: { x: 600, y: 1050, z: 1.05 } }); c.fillStyle = 'rgba(6,14,28,.68)'; c.fillRect(0, 0, W, H);
      const k = M.seg(t, .05, .35, 'outBack'); if (k > 0) { c.save(); c.translate(CX, 470); c.rotate(-.05); c.scale(M.lerp(1.6, 1, k), M.lerp(1.6, 1, k)); c.globalAlpha = Math.min(1, k * 2);
        c.strokeStyle = '#ff5a5f'; c.lineWidth = 12; M.rr(c, -430, -120, 860, 240, 26); c.stroke(); M.text(c, 'PARKS AND PATHWAYS', 0, -40, { size: 74, weight: 900, align: 'center', base: 'middle', color: '#ff7a7e' }); M.text(c, 'BYLAW', 0, 52, { size: 92, weight: 900, align: 'center', base: 'middle', color: '#ff7a7e' }); c.restore(); }
      big(c, 'NO SLEDDING DOWNHILL', t, .7, CX, 760, 80, '#fff'); chip(c, 'IN OTHER CITY-MAINTAINED PARKS', t, 1.1, 860, { size: 54, bg: GOLD, color: INK }); src(c, CITYSRC); } },
  // S3 quadrant reveal (C3)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { const d = sc[3].sceneDur, step = Math.max(.9, (DURS[3] - .2) / 4);
      const on = ['SW', 'NE', 'NW', 'SE'].map((q, i) => [q, M.seg(t, .1 + i * step, .4 + i * step)]); const quad = {}; on.forEach(([q, k]) => { if (k > 0) quad[q] = k; });
      CAM = zoomTo(CITY, CITY2, M.seg(t, 0, d)); map(c, t, { quad: Object.keys(quad).length ? quad : { _: 1 }, r: 15 }); shadeTop(c, .55, 420);
      const lab = { SW: ['SW', 8, 290, 1010], NE: ['NE', 7, 770, 520], NW: ['NW', 4, 290, 520], SE: ['SE', 3, 770, 1010] };
      on.forEach(([q, k], i) => { if (k <= 0) return; const [s, n, x, y] = lab[q]; big(c, String(n), t, .1 + i * step, x, y, 210, QC[q]); M.text(c, s, x, y + 140, { size: 72, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: INK, alpha: k }); });
      north(c, 1430); src(c, MAPSRC); } },
  // S4 the City's tips (C4)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { const d = sc[4].sceneDur; slope(c, t, { night: 1, cam: { x: 560, y: 1000, z: 1.08 } }); c.fillStyle = 'rgba(6,14,28,.35)'; c.fillRect(0, 0, W, H);
      chip(c, "THE CITY'S TIPS", t, .02, 230, { size: 56, bg: '#fff', color: INK });
      const sw = d * .45; helmet(c, 310, 640, M.lerp(.7, .78, M.seg(t, 0, d)) * M.seg(t, .05, .35, 'outBack'), t); chip(c, 'WEAR A HELMET', t, .25, 960, { size: 60, bg: GOLD, color: INK });
      moonNo(c, 760, 620, .85 * M.seg(t, sw, sw + .3, 'outBack'), t, M.seg(t, sw + .2, sw + .8)); chip(c, "DON'T SLED AT NIGHT", t, sw + .3, 1080, { size: 60, bg: '#ff7a7e', color: INK }); src(c, CITYSRC); } },
  // S5 closer over the map; held 1.4 s after the voice, no end card
  { dur: sc[5].sceneDur, draw: (c, t) => { CAM = zoomTo(CITY2, CITY, M.seg(t, 0, 3.5)); map(c, t, { r: 16 }); c.fillStyle = 'rgba(6,14,28,.5)'; c.fillRect(0, 0, W, H);
      big(c, 'IS ONE', t, 0, CX, 470, 150, '#fff'); big(c, 'NEAR YOU?', t, .2, CX, 630, 150, GOLD); big(c, 'YES OR NO?', t, .9, CX, 830, 120, '#fff');
      M.text(c, 'Drop your thoughts below 👇', CX, 1000, { size: 58, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, 1.5, 1.9) }); M.text(c, 'calgaryinsight.ca', CX, 1100, { size: 44, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, 1.6, 2) }); src(c, MAPSRC); } },
];
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .12, grain: 0 }, scenes: shots, overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < shots.length - 1) M.header(c, window.LOGO, W, H);
  const st = window.FILM.starts[5]; M.followPill(c, (t - st - .2) / 2, W, H); // video over 25 s: follow pill about halfway, over the quadrant map's clear top
  if (info.index < shots.length - 1) M.caption(c, S.captionAt(t), W, H);
} });
window.CUES = (() => { const s = window.FILM.starts, q = [{ t: 0, sfx: 'whoosh_rev', gain: -10 }, { t: .22, sfx: 'impact', gain: -4 }, { t: .5, sfx: 'pop', gain: -9 }];
  s.slice(1).forEach(x => q.push({ t: x - .12, sfx: 'whoosh', gain: -11 }));
  q.push({ t: s[1] + .1, sfx: 'riser', dur: 1.2, gain: -16 }, { t: s[2] + .15, sfx: 'ticks', dur: 2.4, gain: -15 }, { t: s[2] + 2.7, sfx: 'ping', gain: -9 }, { t: s[3] + .05, sfx: 'thud', gain: -6 }, { t: s[4] + .1, sfx: 'stamp', gain: -5 });
  const step = Math.max(.9, (DURS[3] - .2) / 4); for (let i = 0; i < 4; i++) q.push({ t: s[5] + .1 + i * step, sfx: 'pop', gain: -8 });
  q.push({ t: s[6] + .3, sfx: 'pop', gain: -9 }, { t: s[6] + sc[4].sceneDur * .45 + .2, sfx: 'thud', gain: -9 }, { t: s[7] + .05, sfx: 'impact', gain: -8 }, { t: s[7] + .95, sfx: 'pop', gain: -9 });
  return q.filter(x => x.t >= 0).sort((a, b) => a.t - b.t); })();
