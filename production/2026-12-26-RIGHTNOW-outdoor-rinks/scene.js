/* 2026-12-26 Calgary Right Now (kind 3, with a map): "Skating outside this week? Six of eight City rinks are still closed."
 * The City's eight outdoor rink sites and their statuses (calgary.ca/parks/activities/outdoor-skating-rinks.html, read Dec 26, 2026), placed by build_data.py -> rinks.js.
 * Lead identity Data Explainer + Civic real map (north up) + drawn rink, hose, sun, thermometer. Full frame edge to edge, nothing boxed.
 * Every on-screen word and figure: packages/2026-12-26-RIGHTNOW-outdoor-rinks.md (audited).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=$(cat durs_param.txt) */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.9, 2.4, 2.4, 2.3, 4.1, 2.1, 3.2];
const LINES = [
  'Skating outside this week? Six of eight City rinks are still closed.',
  'Water restrictions ended more than two weeks ago.',
  'But mild weather has made it hard to build the ice.',
  'Right now, Bowness Park is open for skating.',
  "Prince's Island is partly open, and the North Glenmore ice trail is open too.",
  "Check the City's rink page before you go.",
  "Bowness or Prince's Island? Drop your thoughts below.",
];
const S = M.script(LINES.map((text, i) => ({ text, dur: DURS[i] })), { lead: .2, gap: .15, tail: 1.4 });
const sc = S.scenes, G = window.GEO;
const GOLD = '#ffc233', MINT = '#6ee7a8', AMBER = '#ffb020', CORAL = '#ff5a5f', INK = '#06101f', ICEC = '#dff4ff';
const MAPSRC = 'Rink status: City of Calgary, Outdoor skating rinks page, read Dec 26, 2026 · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC1 = 'Sources: CTV News, Calgary Herald (Dec 10, 2026); City of Calgary';
const SRC2 = 'Sources: City of Calgary; Calgary Herald (Dec 21, 2026)';
const COL = { open: MINT, part: AMBER, closed: CORAL };
let P = null, RK = [], NG = null;
window.PRELOAD = () => new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'rinks.js'; s.onload = async () => { build(); for (const w of [500, 600, 700, 800, 900]) await document.fonts.load(w + ' 40px "Fira Sans"'); res(); }; s.onerror = rej; document.head.appendChild(s); });
function build() {
  P = {}; const bd = new Path2D(); (G.boundary[0] || []).forEach(r => { r.forEach(([x, y], i) => i ? bd.lineTo(x, -y) : bd.moveTo(x, -y)); bd.closePath(); }); P.bd = bd;
  const rv = new Path2D(); G.rivers.filter(r => /Bow|Elbow/.test(r.name)).forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rv.lineTo(x, -y) : rv.moveTo(x, -y)))); P.rv = rv;
  const wt = new Path2D(); G.water.forEach(w => w.polys.forEach(p => p.forEach(r => { r.forEach(([x, y], i) => i ? wt.lineTo(x, -y) : wt.moveTo(x, -y)); wt.closePath(); }))); P.wt = wt;
  const rd = new Path2D(); G.roads.forEach(r => r.lines.forEach(l => l.forEach(([x, y], i) => i ? rd.lineTo(x, -y) : rd.moveTo(x, -y)))); P.rd = rd;
  const pk = new Path2D(); G.parks.forEach(p => (p.polys || []).forEach(q => q.forEach(r => { r.forEach(([x, y], i) => i ? pk.lineTo(x, -y) : pk.moveTo(x, -y)); pk.closePath(); }))); P.pk = pk;
  RK = window.RINKS.slice(); const g = RK.find(r => r.n === 'North Glenmore'); NG = { x: g.x + 1300, y: g.y + 700 }; // ice trail marker, offset so the rink pin stays visible
}
const by = n => RK.find(r => r.n === n);
let CAM = { x: 0, y: -900, z: .03, sy: 1040 };
const sp = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + CAM.sy];
const zoomTo = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)), sy: M.lerp(a.sy, b.sy, p) });
const CITY = { x: -600, y: -900, z: .0305, sy: 1040 }, CITY2 = { x: -500, y: -800, z: .0335, sy: 1040 };
const FOCUS = n => { const r = n === 'NG' ? NG : by(n); return { x: r.x, y: r.y, z: .12, sy: 1000 }; };
/** o.focus: name to emphasise; o.trail 0..1 show the North Glenmore ice-trail ring; o.dim */
function map(c, t, o = {}) {
  const z = CAM.z, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1a31'); g.addColorStop(1, '#0d2442'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX, CAM.sy); c.scale(z, z); c.translate(-CAM.x, CAM.y); c.lineCap = 'round'; c.lineJoin = 'round';
  const px = n => n / z;
  c.fillStyle = '#132d52'; c.fill(P.bd, 'evenodd'); c.fillStyle = 'rgba(40,90,80,.35)'; c.fill(P.pk, 'evenodd');
  c.strokeStyle = 'rgba(160,195,235,.5)'; c.lineWidth = px(2.5); c.stroke(P.bd);
  c.fillStyle = '#0a3350'; c.fill(P.wt, 'evenodd'); c.strokeStyle = '#0e4468'; c.lineWidth = Math.max(px(5), 90); c.stroke(P.rv);
  c.strokeStyle = 'rgba(120,150,195,.45)'; c.lineWidth = px(2.2); c.stroke(P.rd);
  c.restore();
  const R0 = (o.r || 22) * Math.min(2.2, Math.max(1, Math.pow(z / .03, .35)));
  RK.forEach((h, i) => { const [x, y] = sp(h.x, h.y); const col = COL[h.s];
    const foc = o.focus ? (o.focus === h.n ? 1 : .45) : 1; const pulse = 1 + .16 * Math.sin(t * 5 + i), r = R0 * (o.focus === h.n ? 1.25 : 1);
    c.save(); c.globalAlpha = (o.dim ?? 1) * foc;
    c.fillStyle = col; c.globalAlpha *= .3; c.beginPath(); c.arc(x, y, r * 2.3 * pulse, 0, 7); c.fill(); c.globalAlpha /= .3;
    c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = r * .22; c.lineCap = 'round';
    if (h.s === 'closed') { const k = r * .42; c.beginPath(); c.moveTo(x - k, y - k); c.lineTo(x + k, y + k); c.moveTo(x + k, y - k); c.lineTo(x - k, y + k); c.stroke(); }
    else if (h.s === 'open') { c.beginPath(); c.moveTo(x - r * .45, y + r * .02); c.lineTo(x - r * .1, y + r * .38); c.lineTo(x + r * .48, y - r * .36); c.stroke(); }
    else { c.fillStyle = INK; c.beginPath(); c.arc(x, y, r * .55, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.beginPath(); c.arc(x, y, r * .55, 0, 7); c.stroke(); }
    c.restore(); });
  const tr = o.trail || 0; if (tr > 0) { const [x, y] = sp(NG.x, NG.y), r = R0 * 1.1 * M.lerp(.3, 1, tr);
    c.save(); c.globalAlpha = Math.min(1, tr * 2) * (o.focus && o.focus !== 'NG' ? .45 : 1); c.strokeStyle = MINT; c.lineWidth = r * .35; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
    c.fillStyle = MINT; c.globalAlpha *= .25; c.beginPath(); c.arc(x, y, r * 2.2 * (1 + .15 * Math.sin(t * 5)), 0, 7); c.fill(); c.restore(); }
}
const shadeTop = (c, a = .85, h = 760) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(6,14,28,${a})`); g.addColorStop(.6, `rgba(6,14,28,${a * .72})`); g.addColorStop(1, 'rgba(6,14,28,0)'); c.fillStyle = g; c.fillRect(0, 0, W, h); };
const north = (c, y = 1180) => M.text(c, 'N ↑', 930, y, { size: 44, weight: 800, color: '#fff' });
const src = (c, a) => M.source(c, a, 40, 1500, { size: 22, maxW: 900 });
const chip = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .25, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y + (1 - k) * 24, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };
const big = (c, s, t, t0, x, y, size, col) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return; const q = M.lerp(1.5, 1, k); c.save(); c.translate(x, y); c.scale(q, q); M.text(c, s, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col || '#fff', alpha: Math.min(1, k * 2), stroke: 10, strokeColor: INK }); c.restore(); };

// ---------- drawn park scene: dusk sky, snowy ground, an outdoor rink with boards (full bleed) ----------
function park(c, t, o = {}) {
  const warm = o.warm || 0;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, M.mix ? '#1b2f55' : '#1b2f55'); g.addColorStop(.48, warm ? '#6a6f8a' : '#3b4f7a'); g.addColorStop(.5, '#cfdbe8'); g.addColorStop(1, '#a9bccf'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (warm > 0) { const r = c.createRadialGradient(840, 740, 20, 840, 740, 900); r.addColorStop(0, `rgba(255,200,90,${.45 * warm})`); r.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H); }
  // distant trees on the horizon (silhouettes running off both edges)
  c.fillStyle = '#20324f'; const R = M.rng(7); for (let x = -40; x < W + 60; x += 46) { const h = 70 + R() * 90; c.beginPath(); c.moveTo(x - 26, 962); c.lineTo(x, 962 - h); c.lineTo(x + 26, 962); c.fill(); }
  // hockey rink in perspective, wider than the frame (boards run off both edges; it is the subject, not a frame)
  const ice = o.ice ?? 1, slush = o.slush || 0, T = 1040, B = 1760, tl = 120, tr = 960, bl = -260, br = 1340;
  const L = (u, v) => [M.lerp(M.lerp(tl, bl, v), M.lerp(tr, br, v), u), M.lerp(T, B, v)];
  const rink = () => { c.beginPath(); const n = 24; for (let k = 0; k <= n; k++) { const [x, y] = L(k / n, 0); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.lineTo(...L(1, 1)); c.lineTo(...L(0, 1)); c.closePath(); };
  c.save(); rink(); c.fillStyle = '#e9eef4'; c.fill(); c.clip();
  if (ice > 0) { const gi = c.createLinearGradient(0, T, 0, B); gi.addColorStop(0, '#c6ebff'); gi.addColorStop(1, '#93d3f7'); c.globalAlpha = ice; c.fillStyle = gi; c.fillRect(0, T - 20, W, B - T + 40);
    c.globalAlpha = ice * .55; c.strokeStyle = '#fff'; c.lineWidth = 7; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(120 + k * 190, 1120 + k * 95); c.lineTo(330 + k * 190, 1095 + k * 95); c.stroke(); } c.globalAlpha = 1; }
  // rink lines: blue, red centre, blue (perspective)
  [[.3, '#2e6fd8'], [.5, '#d83a3a'], [.7, '#2e6fd8']].forEach(([u, col]) => { const [x0, y0] = L(u, 0), [x1, y1] = L(u, 1); c.strokeStyle = col; c.globalAlpha = .75; c.lineWidth = 16; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.globalAlpha = 1; });
  { const [cx0, cy0] = L(.5, .45); c.strokeStyle = '#2e6fd8'; c.globalAlpha = .7; c.lineWidth = 9; c.beginPath(); c.ellipse(cx0, cy0, 150, 70, 0, 0, 7); c.stroke(); c.globalAlpha = 1; }
  if (slush > 0) { c.globalAlpha = slush; c.fillStyle = '#98a5b1'; c.fillRect(0, T - 20, W, B - T + 40); const Q = M.rng(3);
    for (let j = 0; j < 16; j++) { const x = 60 + Q() * 960, y = 1110 + Q() * 520, rx = 50 + Q() * 100; c.fillStyle = 'rgba(90,140,190,.75)'; c.beginPath(); c.ellipse(x, y, rx * (.8 + .2 * Math.sin(t * 2 + j)), rx * .3, 0, 0, 7); c.fill(); } c.globalAlpha = 1; }
  c.restore();
  // boards: white wall with a red cap along the far side
  c.fillStyle = '#f7f9fc'; c.beginPath(); c.moveTo(tl, T); c.lineTo(tr, T); c.lineTo(tr, T - 46); c.lineTo(tl, T - 46); c.closePath(); c.fill(); c.fillStyle = '#d83a3a'; c.fillRect(tl, T - 56, tr - tl, 14);
  c.strokeStyle = '#f7f9fc'; c.lineWidth = 26; c.beginPath(); c.moveTo(tl, T - 10); c.lineTo(bl, B); c.moveTo(tr, T - 10); c.lineTo(br, B); c.stroke();
  c.strokeStyle = '#d83a3a'; c.lineWidth = 9; c.beginPath(); c.moveTo(tl, T - 50); c.lineTo(bl - 20, B - 40); c.moveTo(tr, T - 50); c.lineTo(br + 20, B - 40); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.9)'; for (let x = 0; x < W; x += 1) { if ((x * 37) % 97 < 3) c.fillRect(x, 1770 + ((x * 13) % 140), 6, 6); }
}
function hose(c, t, k) { // green hose from the bottom-left edge to the rink, water spray
  c.save(); c.strokeStyle = '#2f8f4e'; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, 1900); c.bezierCurveTo(180, 1800, 60, 1300, 260, 1180); c.stroke();
  c.fillStyle = '#d4a017'; c.save(); c.translate(260, 1180); c.rotate(-.6); M.rr(c, -10, -18, 70, 36, 8); c.fill(); c.restore();
  if (k > 0) { const Q = M.rng(11); for (let j = 0; j < 60; j++) { const u = ((t * 1.4 + Q()) % 1), a = -.9 + Q() * .5, sp2 = 600 * u; const x = 300 + Math.cos(a + .9) * sp2, y = 1160 + Math.sin(a + .9) * sp2 * .5 + 500 * u * u; c.globalAlpha = k * (1 - u) * .9; c.fillStyle = '#bfe9ff'; c.beginPath(); c.arc(x, y, 7 + 5 * Q(), 0, 7); c.fill(); } }
  c.restore();
}
function sun(c, t, k) { if (k <= 0) return; c.save(); c.translate(840, 740); c.scale(k, k); c.rotate(t * .3); c.fillStyle = '#ffd34d'; for (let j = 0; j < 12; j++) { c.rotate(Math.PI / 6); c.fillRect(120, -12, 70, 24); } c.beginPath(); c.arc(0, 0, 105, 0, 7); c.fill(); c.restore(); }
function thermo(c, t, x, y, lvl) { c.save(); c.translate(x, y); c.fillStyle = '#fff'; M.rr(c, -38, -420, 76, 440, 38); c.fill(); c.beginPath(); c.arc(0, 40, 70, 0, 7); c.fill();
  c.fillStyle = '#e74c3c'; c.beginPath(); c.arc(0, 40, 50, 0, 7); c.fill(); const h = M.lerp(60, 380, lvl); M.rr(c, -18, 20 - h, 36, h, 18); c.fill();
  c.strokeStyle = 'rgba(6,16,31,.5)'; c.lineWidth = 6; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(38, -360 + k * 55); c.lineTo(62, -360 + k * 55); c.stroke(); } c.restore(); }

const q0 = 2.0, q4a = Math.min(2.1, sc[4].sceneDur * .48);
const zoomShot = (c, t, d, from, to) => { CAM = zoomTo(from, to, M.seg(t, 0, Math.min(1.1, d * .6), 'inOutCubic')); };
const shots = [
  // S0a HOOK: the whole map with the eight status pins at frame 0, pushing in (C1, C8)
  { dur: THUMB ? 5 : q0, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, THUMB ? 0 : M.seg(t, 0, q0, 'outCubic')); if (THUMB) CAM.sy += 130; map(c, t, {}); M.weather(c, 'snow', t, W, H, { count: 110, speed: 1.1, wind: 60, seed: 4 }); shadeTop(c, .93, 820);
      const ty = THUMB ? 120 : 0; M.kinetic(c, 'Skating outside this week?', THUMB ? 9 : t, CX, 200 + ty, { t0: -.5, size: 112, maxW: 960, every: .07, highlight: ['Skating'], accent: MINT });
      big(c, '6 OF 8', t, -.2, CX, 530 + ty, 230, CORAL); chip(c, 'CITY RINKS STILL CLOSED', t, .15, 690 + ty, { size: 58, bg: '#fff', color: INK });
      if (!THUMB) { north(c); src(c, MAPSRC); } } },
  // S0b legend over the map (C1)
  { dur: sc[0].sceneEnd - q0, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { const d = sc[0].sceneEnd - q0; CAM = zoomTo(CITY2, CITY, M.seg(t, 0, d)); map(c, t, {}); shadeTop(c, .9, 700);
      chip(c, 'CITY OUTDOOR RINKS · STATUS DEC 26', t, .05, 290, { size: 48, bg: '#fff', color: INK });
      chip(c, '✓ OPEN', t, .3, 420, { size: 56, bg: MINT, color: INK, x: CX - 270 }); chip(c, '◐ PARTLY OPEN', t, .45, 420, { size: 56, bg: AMBER, color: INK, x: CX + 160 }); chip(c, '✕ CLOSED', t, .6, 530, { size: 56, bg: CORAL, color: INK });
      north(c); src(c, MAPSRC); } },
  // S1 hose floods the rink: water restrictions lifted Dec 10 (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .25 }, draw: (c, t) => { const d = sc[1].sceneDur; park(c, t, { ice: M.seg(t, .2, d * .9) }); hose(c, t, 1);
      big(c, 'WATER RESTRICTIONS', t, .05, CX, 330, 96, '#fff'); big(c, 'LIFTED', t, .35, CX, 480, 160, MINT); chip(c, 'DEC 10', t, .6, 640, { size: 64, bg: GOLD, color: INK }); src(c, SRC1); } },
  // S2 mild weather: rink turns to slush, sun, thermometer rises (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { const d = sc[2].sceneDur; const w = M.seg(t, 0, d * .7); park(c, t, { ice: 1 - w * .6, slush: w * .85, warm: w }); sun(c, t, M.seg(t, .1, .5, 'outBack') * .9); thermo(c, t, 150, 960, w);
      big(c, 'MILD WEATHER', t, .05, CX, 330, 116, CORAL); chip(c, 'ICE IS HARD TO BUILD', t, .45, 470, { size: 58, bg: '#fff', color: INK }); src(c, SRC2); } },
  // S3 zoom to Bowness: open (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { zoomShot(c, t, sc[3].sceneDur, CITY, FOCUS('Bowness')); map(c, t, { focus: 'Bowness' }); shadeTop(c, .9, 760);
      big(c, 'BOWNESS PARK', t, .1, CX, 360, 120, '#fff'); chip(c, '✓ OPEN', t, .45, 520, { size: 72, bg: MINT, color: INK }); north(c); src(c, MAPSRC); } },
  // S4a Prince's Island: partly open (C5)
  { dur: q4a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { zoomShot(c, t, q4a, FOCUS('Bowness'), FOCUS("Prince's Island")); map(c, t, { focus: "Prince's Island" }); shadeTop(c, .9, 760);
      big(c, "PRINCE'S ISLAND", t, .1, CX, 360, 116, '#fff'); chip(c, '◐ PARTLY OPEN', t, .45, 520, { size: 72, bg: AMBER, color: INK }); north(c); src(c, MAPSRC); } },
  // S4b North Glenmore: ice trail open (its shinny rink stays coral) (C6)
  { dur: sc[4].sceneDur - q4a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => { zoomShot(c, t, sc[4].sceneDur - q4a, FOCUS("Prince's Island"), FOCUS('NG')); map(c, t, { focus: 'NG', trail: M.seg(t, .3, .7, 'outBack') }); shadeTop(c, .9, 760);
      big(c, 'NORTH GLENMORE', t, .1, CX, 360, 116, '#fff'); chip(c, '✓ ICE TRAIL OPEN', t, .45, 520, { size: 72, bg: MINT, color: INK }); north(c); src(c, MAPSRC); } },
  // S5 whole map again: check before you go (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => { zoomShot(c, t, sc[5].sceneDur, FOCUS('NG'), CITY); map(c, t, { trail: 1 }); shadeTop(c, .92, 820);
      big(c, 'CHECK BEFORE', t, .05, CX, 330, 124, '#fff'); big(c, 'YOU GO', t, .25, CX, 470, 140, GOLD); chip(c, 'CITY OF CALGARY RINK PAGE', t, .5, 620, { size: 54, bg: '#fff', color: INK }); north(c); src(c, MAPSRC); } },
  // S6 closer over the map; held 1.4 s after the voice, no end card
  { dur: sc[6].sceneDur, draw: (c, t) => { CAM = zoomTo(CITY, CITY2, M.seg(t, 0, 3.5)); map(c, t, { trail: 1 }); c.fillStyle = 'rgba(6,14,28,.58)'; c.fillRect(0, 0, W, H);
      big(c, 'BOWNESS', t, 0, CX, 480, 150, MINT); big(c, "OR PRINCE'S ISLAND?", t, .35, CX, 650, 96, AMBER);
      M.text(c, 'Drop your thoughts below 👇', CX, 830, { size: 58, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, 1.2, 1.6) }); M.text(c, 'calgaryinsight.ca', CX, 930, { size: 44, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, 1.3, 1.7) }); src(c, MAPSRC); } },
];
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .12, grain: 0 }, scenes: shots, overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < shots.length - 1) M.header(c, window.LOGO, W, H);
  if (info.index < shots.length - 1) M.caption(c, S.captionAt(t), W, H);
} });
window.CUES = (() => { const s = window.FILM.starts, q = [{ t: 0, sfx: 'whoosh_rev', gain: -10 }, { t: .02, sfx: 'impact', gain: -4 }, { t: .2, sfx: 'pop', gain: -9 }];
  s.slice(1).forEach(x => q.push({ t: x - .12, sfx: 'whoosh', gain: -11 }));
  q.push({ t: s[1] + .35, sfx: 'pop', gain: -9 }, { t: s[1] + .5, sfx: 'pop', gain: -9 }, { t: s[1] + .65, sfx: 'pop', gain: -9 }, { t: s[2] + .4, sfx: 'stamp', gain: -7 },
    { t: s[3] + .05, sfx: 'riser', dur: 1.4, gain: -16 }, { t: s[4] + .5, sfx: 'ping', gain: -9 }, { t: s[5] + .5, sfx: 'pop', gain: -8 }, { t: s[6] + .5, sfx: 'ping', gain: -9 },
    { t: s[7] + .1, sfx: 'impact', gain: -9 }, { t: s[8] + .05, sfx: 'impact', gain: -8 });
  return q.filter(x => x.t >= 0).sort((a, b) => a.t - b.t); })();
