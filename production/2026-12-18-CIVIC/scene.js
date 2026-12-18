/* 2026-12-18 CIVIC · "Why your tap water could look cloudy soon" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real map push-in, underground cutaways, step line, City document card);
 * borrows a Data Explainer one-object hook (the glass) and a Storyteller map push-in.
 * Motif: the glass of water (S0 cloudy, S3 cloudy, S4 clears evenly, S7 clear). All drawings are illustrations (labelled).
 * Facts: claims C1-C9 of packages/2026-12-18-CIVIC-cloudy-tap-water.md.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 2 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [2.988, 4.331, 4.203, 5.931, 8.343, 4.608, 7.169, 4.533];
const TEXT = [
  "Your tap water could look cloudy soon. Here's why.",
  'On Wednesday, the City said crews are filling its new Bearspaw South feeder main.',
  "After testing and approvals, it's expected in service in late December.",
  'During the switch, the City says you may notice cloudy cold water, or a chlorine smell for a short time.',
  "The City says cloudiness is common after repairs, and should pass after a couple of days of regular use. If it doesn't, contact three one one.",
  'The City says the chlorine is within the normal range, and your water stays safe to drink.',
  "Until the switch, the old pipe is in use. The City said last week it's still at risk of a break, which would bring back water restrictions.",
  'Ever had cloudy tap water? Yes or no? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 1.1;
const GAP = (window.PARAMS && window.PARAMS.gap) ? Number(window.PARAMS.gap) : 0.22;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .2, gap: GAP, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', AMBER = '#ff9f1c', NAVY = '#0b1f3a', PAPER = '#f7f4ec';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC16 = 'Source: City of Calgary newsroom, Dec 16, 2026', SRC10 = 'Source: City of Calgary, Dec 10, 2026';
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const illus = (c, y = 1428) => M.source(c, 'illustration', 60, y, { size: 22 });

// ---- the glass: fills the frame. o: fill 0..1, cloud 0..1 (even), tap (bool), zoom, t
const GL = { x0: 130, x1: 950, b0: 235, b1: 845, top: 800, bot: 2060 };
const glassScene = (c, t, o) => {
  // full-bleed kitchen wall: cool gradient with slow light shafts
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#16395f'); g.addColorStop(.5, '#0f2b4c'); g.addColorStop(1, '#081a30'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .10; c.fillStyle = '#bfe0ff'; for (let i = 0; i < 3; i++) { const x = -300 + i * 480 + 30 * Math.sin(t * .5 + i); c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 180, 0); c.lineTo(x + 620, H); c.lineTo(x + 300, H); c.closePath(); c.fill(); } c.restore();
  c.save(); const z = o.zoom || 1; c.translate(540, 1150); c.scale(z, z); c.translate(-540, -1150);
  const edge = (y, side) => { const u = (y - GL.top) / (GL.bot - GL.top); return side < 0 ? M.lerp(GL.x0, GL.b0, u) : M.lerp(GL.x1, GL.b1, u); };
  const lvl = M.lerp(GL.bot, GL.top + 90, o.fill), wave = x => lvl + 9 * Math.sin(x / 70 + t * 7) + 5 * Math.sin(x / 33 - t * 9);
  // tap and stream
  if (o.tap !== false) {
    c.fillStyle = '#c6d0dc'; M.rr(c, 455, -60, 170, 330, 34); c.fill(); c.fillStyle = '#8f9caa'; c.fillRect(455, 225, 170, 26); c.fillStyle = '#eef3f8'; c.fillRect(482, -40, 22, 250);
    c.beginPath(); const y1 = lvl + 20; c.moveTo(492, 250); for (let y = 250; y <= y1; y += 30) c.lineTo(500 + 7 * Math.sin(y / 60 - t * 16), y); for (let y = y1; y >= 250; y -= 30) c.lineTo(580 + 7 * Math.sin(y / 55 - t * 15 + 1), y); c.closePath();
    const s = c.createLinearGradient(490, 0, 590, 0); s.addColorStop(0, 'rgba(150,210,255,.75)'); s.addColorStop(.45, 'rgba(240,250,255,.95)'); s.addColorStop(1, 'rgba(120,190,245,.75)'); c.fillStyle = s; c.fill();
  }
  // water body
  c.save(); c.beginPath(); c.moveTo(edge(lvl, -1) + 16, wave(GL.x0)); for (let x = edge(lvl, -1) + 16; x <= edge(lvl, 1) - 16; x += 12) c.lineTo(x, wave(x)); c.lineTo(GL.b1 - 16, GL.bot); c.lineTo(GL.b0 + 16, GL.bot); c.closePath(); c.clip();
  const wg = c.createLinearGradient(0, lvl, 0, H); wg.addColorStop(0, '#5cb6ff'); wg.addColorStop(1, '#1c6fb8'); c.fillStyle = wg; c.fillRect(0, lvl - 40, W, GL.bot);
  // even milky veil + drifting puffs
  c.globalAlpha = .62 * o.cloud; c.fillStyle = '#e9f0f5'; c.fillRect(0, lvl - 40, W, GL.bot);
  const r = M.rng(19);
  for (let i = 0; i < 34; i++) { const ax = r(), ay = r(), rad = 90 + 150 * r(), ph = r() * 6.28, x = 180 + ax * 720 + 60 * Math.sin(t * 1.1 + ph), y = GL.top + 120 + ((ay * 1100 + t * (30 + 50 * r())) % 1100) + 30 * Math.cos(t * .9 + ph);
    const pg = c.createRadialGradient(x, y, 0, x, y, rad); pg.addColorStop(0, 'rgba(250,252,255,.55)'); pg.addColorStop(1, 'rgba(250,252,255,0)'); c.globalAlpha = o.cloud; c.fillStyle = pg; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); }
  // light caustic when clear
  c.globalAlpha = .25 * (1 - o.cloud); c.strokeStyle = '#dff2ff'; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); for (let x = 150; x <= 930; x += 20) c.lineTo(x, lvl + 180 + i * 190 + 22 * Math.sin(x / 90 + t * 1.4 + i)); c.stroke(); }
  c.restore();
  // glass walls
  c.strokeStyle = 'rgba(226,241,255,.85)'; c.lineWidth = 14; c.beginPath(); c.moveTo(GL.x0, GL.top); c.lineTo(GL.b0, GL.bot); c.moveTo(GL.x1, GL.top); c.lineTo(GL.b1, GL.bot); c.stroke();
  c.strokeStyle = 'rgba(226,241,255,.9)'; c.lineWidth = 8; c.beginPath(); c.ellipse(540, GL.top, 410, 34, 0, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 26; c.beginPath(); c.moveTo(GL.x0 + 70, GL.top + 90); c.lineTo(GL.b0 + 35, 1800); c.stroke();
  c.restore();
};

// ---- underground cutaway with a pipe. fill 0..1 (blue water)
const pipeScene = (c, t, o) => {
  const w = M.world({ sky: 'night', fog: false, ground: '#33413a' }), p = .55 + .45 * M.seg(t, 0, .9);
  M.cutaway(w, [-34, 0, 34, 25], p, { labels: false, layers: [{ d: 1, c: '#4a3b2b' }, { d: 2.5, c: '#6b553c' }, { d: 5.5, c: '#83704f' }] });
  w.tube([[-34, -.8, -3.8], [34, -.8, -3.8]], 1.05, { color: o.color });
  if (o.fill > 0) w.tube([[-34, -1.15, -3.8], [M.lerp(-34, 34, o.fill), -1.15, -3.8]], .74, { color: o.water || BLUE });
  const cam = M.camera({ pos: [M.lerp(-13, -4, M.seg(t, 0, o.len || 6, 'linear')), M.lerp(-34, -25, M.seg(t, 0, o.len || 6, 'outCubic')), 5], look: [0, 0, -2.6], fov: 50 }, W, H); w.render(c, cam);
};

// ---- real map of the northwest: three project communities light up
const NW = [-7300, 3200, 0], COMM = [['BOWNESS', 'Bowness', [-9000, 4350, 0]], ['MONTGOMERY', 'Montgomery', [-6500, 2950, 0]], ['PARKDALE', 'Parkdale', [-4650, 1650, 0]]];
const mapScene = (c, t, len) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' }, lineAlpha: .5 });
  const G = window.GEO; COMM.forEach(([n], i) => { const a = M.seg(t, .15 + i * .2, .45 + i * .2); const it = G && G.communities.items.find(x => x.name === n); if (it && a > 0) it.polys.forEach(poly => w.area(poly, { fill: GOLD, alpha: .5 * a, stroke: GOLD, strokeAlpha: a, sw: 6, order: 3 })); });
  COMM.forEach(([n, lab, p], i) => { const a = M.seg(t, .25 + i * .2, .5 + i * .2); M.label(w, p, lab, { size: 58, weight: 800, alpha: a, dy: i === 1 ? 10 : -60, stroke: 9 }); });
  const u = M.seg(t, 0, len, 'outCubic'), h = M.lerp(24000, 13500, u), cam = M.camera({ pos: [NW[0] + 500, NW[1] - 800 - h * .2, h], look: [NW[0] + 500, NW[1] - 800, 0], fov: 50 }, W, H); w.render(c, cam);
};
const north = c => { c.save(); c.translate(880, 520); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(0, -46); c.lineTo(20, 14); c.lineTo(0, 2); c.lineTo(-20, 14); c.closePath(); c.fill(); c.restore(); M.text(c, 'N', 880, 540, { size: 40, weight: 800, align: 'center' }); };

const MAPLEN = Math.min(2.1, sc[1].sceneDur * .45), L = (a, b, t) => M.seg(t, a, b, 'linear');

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 the tap is already pouring, the cloudy glass fills the frame
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      glassScene(c, t, { fill: M.lerp(.45, .97, M.seg(t, 0, 2.4, 'outCubic')), cloud: M.lerp(.75, 1, M.seg(t, 0, 1)), zoom: M.lerp(1, 1.12, M.seg(t, 0, sc[0].sceneDur, 'linear')) });
      band(c, 230, 830, .62);
      M.kinetic(c, 'CLOUDY', t, CX, 300, { t0: -.3, size: 200, maxW: 940 });
      M.kinetic(c, 'TAP WATER SOON?', t, CX, 520, { t0: .12, every: .1, size: 122, maxW: 700, color: GOLD });
      const k = pop(t, 1.0); if (k > 0) M.chip(c, "Calgary · here's why", CX, 1090, { align: 'center', size: 60, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c);
  } },
  // S1a WHERE: map push-in, the three project communities light up
  { dur: MAPLEN, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      mapScene(c, t, MAPLEN + .3); band(c, 225, 420, .6);
      M.text(c, 'Project communities', CX, 262, { size: 90, weight: 800, align: 'center' });
      north(c); M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1b WHAT: the new steel pipe fills
  { dur: sc[1].sceneDur - MAPLEN, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      pipeScene(c, t, { color: '#c3ced9', fill: M.lerp(.32, .85, M.seg(t, 0, sc[1].sceneDur - MAPLEN, 'linear')), len: 5 });
      band(c, 220, 800, .7);
      M.kinetic(c, 'NEW PIPE: FILLING', t, CX, 275, { size: 132, every: .08, maxW: 800, highlight: ['filling'] });
      const k = pop(t, .7); if (k > 0) M.chip(c, 'City of Calgary · Wed Dec 16', CX, 630, { align: 'center', size: 52, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k) });
      illus(c, 1500); M.source(c, SRC16, 60, 1460, { size: 22 });
  } },
  // S2 WHAT'S LEFT: step line, only the first step lit
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S LEFT", t, CX, 245, { size: 130, every: .07, maxW: 940 });
      M.chip(c, 'City, as of Dec 16', CX, 400, { align: 'center', size: 48, bg: '#1d3d69', color: '#ffffff', alpha: M.seg(t, .2, .5) });
      const X = 130, Y0 = 570, ST = 140; c.save(); c.lineWidth = 10; c.strokeStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(X, Y0); c.lineTo(X, Y0 + ST * 3 * M.seg(t, .1, 1.3)); c.stroke(); c.restore();
      ['FILL THE PIPE', 'TEST THE WATER', 'APPROVALS', 'OPEN THE VALVES'].forEach((n, i) => { const a = M.seg(t, .15 + i * .3, .45 + i * .3), cy = Y0 + ST * i; if (a <= 0) return;
        c.save(); c.globalAlpha = a; c.beginPath(); c.arc(X, cy, 40, 0, 7); c.fillStyle = '#0e1726'; c.fill();
        if (i === 0) { c.save(); c.clip(); const lv = cy + 40 - 80 * (.35 + .25 * M.seg(t, .2, sc[2].sceneDur, 'linear')); c.fillStyle = BLUE; c.beginPath(); c.moveTo(X - 45, cy + 45); for (let x = X - 45; x <= X + 45; x += 6) c.lineTo(x, lv + 5 * Math.sin(x / 12 + t * 7)); c.lineTo(X + 45, cy + 45); c.fill(); c.restore(); }
        c.lineWidth = 7; c.strokeStyle = i === 0 ? BLUE : 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(X, cy, 40, 0, 7); c.stroke(); c.restore();
        M.text(c, n, X + 75, cy - 42, { size: 82, weight: 800, color: i === 0 ? '#9fd2ff' : '#ffffff', alpha: a }); });
      const k = pop(t, 1.7); if (k > 0) { M.chip(c, 'Expected in service: late December', CX, 1080, { align: 'center', size: 50, bg: GOLD, color: NAVY, alpha: Math.min(1, k) });
        M.evidence(c, 'projection', CX, 1178, { align: 'center', size: 40, alpha: M.seg(t, 2.0, 2.3) }); }
      M.source(c, 'Source: City of Calgary, checked Dec 18, 2026', 60, 1460, { size: 22 });
  } },
  // S3 YOU MAY NOTICE: cloudy glass across the frame, then chlorine scent waves rising off it
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      glassScene(c, t + 3, { tap: false, fill: .97, cloud: 1, zoom: 1.12 + .03 * M.seg(t, 0, 6, 'linear') });
      const D = sc[3].sceneDur, b = D * .6; band(c, 200, 1260, .66);
      M.kinetic(c, 'YOU MAY NOTICE', t, CX, 345, { size: 112, every: .07, maxW: 940 });
      const k1 = pop(t, D * .33); if (k1 > 0) { c.save(); c.globalAlpha = Math.min(1, k1); const z = .85 + .15 * k1; c.translate(CX, 600); c.scale(z, z); M.text(c, '1  CLOUDY COLD WATER', 0, -60, { size: 112, weight: 900, align: 'center', color: '#e9f4ff', maxW: 720, lh: 1.02 }); c.restore(); }
      const k2 = pop(t, b); if (k2 > 0) { const a = Math.min(1, k2);
        c.save(); c.globalAlpha = .7 * a; c.lineCap = 'round'; c.lineWidth = 16; c.strokeStyle = '#b9f0d8'; for (let i = 0; i < 6; i++) { c.beginPath(); for (let y = 0; y <= 330; y += 14) c.lineTo(150 + i * 150 + 24 * Math.sin(y / 46 + t * 4 + i), 1215 - y); c.stroke(); } c.restore();
        band(c, 800, 1130, .62 * a);
        M.text(c, '2  CHLORINE SMELL', CX, 850, { size: 100, weight: 900, align: 'center', color: '#c9f7e2', maxW: 940, alpha: a });
        M.text(c, 'for a short time', CX, 985, { size: 72, weight: 800, align: 'center', alpha: a }); }
      illus(c, 1500); M.source(c, SRC16, 60, 1460, { size: 22 });
  } },
  // S4 SHOULD PASS: the whole glass clears evenly while the tap runs
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const D = sc[4].sceneDur; glassScene(c, t + 9, { fill: .97, cloud: 1 - .97 * M.seg(t, D * .2, D * .72, 'linear'), zoom: 1.12 });
      const s2 = M.seg(t, D * .3, D * .34), k = pop(t, D * .72); band(c, 225, 880, .66);
      if (s2 < 1) M.kinetic(c, 'COMMON AFTER REPAIRS', t, CX, 300, { size: 126, every: .07, maxW: 880, color: s2 > 0 ? `rgba(255,255,255,${1 - s2})` : '#ffffff' });
      if (s2 > 0) { M.kinetic(c, 'SHOULD PASS', t - D * .32, CX, 300, { size: 140, every: .08, maxW: 940, highlight: ['pass'] });
        M.text(c, 'after a couple of days of regular use', CX, 470, { size: 74, weight: 800, align: 'center', maxW: 860, alpha: M.seg(t, D * .32, D * .36) }); }
      if (k > 0) M.chip(c, 'Still cloudy? Contact 311', CX, 690, { align: 'center', size: 64, bg: GOLD, color: NAVY, alpha: Math.min(1, k) });
      illus(c, 1500); M.source(c, SRC16, 60, 1460, { size: 22 });
  } },
  // S5 THE CITY'S WORDS: paper fills the frame edge to edge
  { dur: sc[5].sceneDur, trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      const D = sc[5].sceneDur; const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbf8f0'); g.addColorStop(1, '#e9e2d2'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); const z = 1 + .035 * M.seg(t, 0, D, 'linear'); c.translate(CX, 800); c.scale(z, z); c.translate(-CX, -800);
      c.fillStyle = 'rgba(90,80,60,.10)'; for (let i = 0; i < 24; i++) if (i < 4 || i > 16) c.fillRect(70, 60 + i * 78, i % 4 === 3 ? 560 : 900, 14);
      c.fillStyle = NAVY; c.fillRect(-40, 236, W + 80, 110); M.text(c, 'CITY OF CALGARY · Dec 16, 2026', 70, 262, { size: 54, weight: 800, color: '#ffffff', shadow: false });
      M.text(c, 'On chlorine levels:', 70, 400, { size: 60, weight: 800, color: '#5b6573', shadow: false });
      c.font = M.font(78, 800); const words = '“These levels are within the normal operational range for treating drinking water and your water remains safe to consume.”'.split(' '); let x = 70, y = 505; const p = L(.4, D * .92, t);
      words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (x + ww > 960) { x = 70; y += 96; } const on = M.seg(p, i / words.length, (i + 1) / words.length, 'linear');
        c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(x - 4, y - 4, (ww - 10) * on, 88); c.fillStyle = '#111a26'; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(wd, x, y); x += ww; });
      c.restore(); M.source(c, SRC16, 60, 1460, { size: 22 });
  } },
  // S6 THE OLD PIPE: in use; amber risk rings; no break shown
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      const D = sc[6].sceneDur, kr = M.seg(t, D * .42, D * .5); pipeScene(c, t, { color: '#59636f', fill: 1, water: '#3577b5', len: D });
      c.save(); for (let k = 0; k < 3; k++) { const ph = (t * .7 + k / 3) % 1; c.globalAlpha = kr * (1 - ph) * .9; c.strokeStyle = AMBER; c.lineWidth = 12; c.beginPath(); c.ellipse(540, 1085, 60 + 340 * ph, 26 + 130 * ph, 0, 0, 7); c.stroke(); } c.restore();
      band(c, 220, 900, .7);
      M.kinetic(c, 'THE OLD PIPE', t, CX, 275, { size: 136, every: .07, maxW: 940 });
      M.text(c, 'STILL IN USE', CX, 430, { size: 110, weight: 900, align: 'center', color: '#9fd2ff', alpha: M.seg(t, .5, .8) });
      const k1 = pop(t, D * .42); if (k1 > 0) M.chip(c, 'At risk of another break', CX, 590, { align: 'center', size: 62, bg: AMBER, color: NAVY, alpha: Math.min(1, k1) });
      const k2 = pop(t, D * .72); if (k2 > 0) M.chip(c, 'A break = restrictions return', CX, 725, { align: 'center', size: 56, bg: '#ffffff', color: NAVY, alpha: Math.min(1, k2) });
      illus(c, 1500); M.source(c, SRC10, 60, 1460, { size: 22 });
  } },
  // S7 CLOSER: the clear glass behind the question
  { dur: sc[7].sceneDur, draw: (c, t) => { glassScene(c, t + 20, { fill: .97, cloud: .03, zoom: 1.12 + .04 * M.seg(t, 0, 5, 'linear') }); c.fillStyle = 'rgba(6,14,28,.62)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Ever had cloudy tap water? Yes or no?', M.seg(t, 0, sc[7].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'] }); } },
], overlay: (c, t, info) => {
  if (t > 3.6 && t < sc[7].sceneStart && !(t > sc[4].sceneStart - .2 && t < sc[6].sceneStart)) M.header(c, window.LOGO, W, H);
  if (t < sc[7].sceneStart) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .15; M.followPill(c, (t - mid) / 2, W, H);
} });

// Thumbnail: --param thumb=1 --stills 0.5 (same picture as the opening frame, all key text inside the centre 1080x1350)
if (window.PARAMS && window.PARAMS.thumb) window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [{ dur: 1, draw: (c, t) => {
  glassScene(c, 2.2, { fill: .9, cloud: 1, zoom: 1.08 }); band(c, 240, 900, .66);
  M.text(c, 'CLOUDY', 540, 320, { size: 230, weight: 900, align: 'center' });
  M.text(c, 'TAP WATER', 540, 560, { size: 160, weight: 900, align: 'center', color: GOLD });
  M.text(c, 'SOON?', 540, 725, { size: 160, weight: 900, align: 'center', color: GOLD });
  M.rr(c, 300, 1480, 480, 110, 55); c.fillStyle = 'rgba(11,31,58,.92)'; c.fill();
  if (window.LOGO) c.drawImage(window.LOGO, 335, 1498, 74, 74); M.text(c, 'Calgary Insight', 428, 1535, { size: 44, weight: 700, base: 'middle' });
} }] });

const s = i => sc[i].sceneStart, d = i => sc[i].sceneDur;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.15, sfx: 'ping', gain: -14 }, { t: 1.0, sfx: 'pop', gain: -12 },
  { t: s(1) - .2, sfx: 'whoosh', gain: -13 }, { t: s(1) + .2, sfx: 'ping', gain: -15 }, { t: s(1) + .4, sfx: 'ping', gain: -15 }, { t: s(1) + .6, sfx: 'ping', gain: -15 }, { t: s(1) + MAPLEN, sfx: 'whoosh', dur: 1.4, gain: -16 }, { t: s(1) + MAPLEN + .7, sfx: 'pop', gain: -13 },
  { t: s(2) - .2, sfx: 'whoosh', gain: -13 }, { t: s(2) + .15, sfx: 'click', gain: -13 }, { t: s(2) + .45, sfx: 'click', gain: -14 }, { t: s(2) + .75, sfx: 'click', gain: -14 }, { t: s(2) + 1.05, sfx: 'click', gain: -14 }, { t: s(2) + 1.7, sfx: 'pop', gain: -12 },
  { t: s(3) - .2, sfx: 'whoosh', gain: -14 }, { t: s(3) + d(3) * .33, sfx: 'pop', gain: -12 }, { t: s(3) + d(3) * .6, sfx: 'pop', gain: -12 },
  { t: s(4) - .2, sfx: 'whoosh', gain: -13 }, { t: s(4) + d(4) * .3, sfx: 'riser', dur: 1.2, gain: -20 }, { t: s(4) + d(4) * .72, sfx: 'pop', gain: -11 },
  { t: s(5) - .1, sfx: 'shutter', gain: -14 }, { t: s(5) + .4, sfx: 'ticks', dur: 2.4, gain: -21 },
  { t: s(6) - .2, sfx: 'whoosh', gain: -14 }, { t: s(6) + d(6) * .42, sfx: 'stamp', gain: -15 }, { t: s(6) + d(6) * .72, sfx: 'stamp', gain: -15 },
  { t: s(7) - .1, sfx: 'whoosh', gain: -14 },
];
