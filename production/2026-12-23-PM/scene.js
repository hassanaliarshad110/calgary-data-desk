/* 2026-12-23 PM fun fact: "This wild cat lives in Calgary's neighbourhoods." (bobcats)
 * Lead identity Data Explainer (kinetic hook, size comparison, stamps, icon cutaway) + Civic real map (city boundary,
 *   Fish Creek and Nose Hill Park from OpenStreetMap, cumulative reveal, north up) + Storyteller drawn plate (bobcat on a fence at dusk).
 * Continuity anchor: ONE drawn bobcat (tawny, dark spots, short black-tipped tail, black ear tufts, facing right) in every scene it appears.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-23-PM-bobcats-in-calgary.md, C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 5.2, 5.8, 4.0, 2.4];
const S = M.script([
  { text: "This wild cat lives in Calgary's neighbourhoods.", dur: DURS[0] },
  { text: "It's a bobcat, about twice the size of a house cat, with a bobbed tail and tufted ears.", dur: DURS[1] },
  { text: "Sightings shot up several years ago and stayed high. They're seen from Fish Creek Park to Nose Hill.", dur: DURS[2] },
  { text: 'They hunt hares, rabbits and squirrels, so keep your cat indoors.', dur: DURS[3] },
  { text: 'Have you seen one? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Government of Alberta · City of Calgary · CBC News · CTV News';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, TAWNY = '#c08a55', TAWNY_D = '#8f5f33', CREAM = '#efdcc0', GREY = '#8d96a3';
const HOOK = 'This wild cat lives in Calgary', HL = ['wild', 'cat'];
const clamp = v => Math.max(0, Math.min(1, v));

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.035); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function cred(c, first) { c.fillStyle = 'rgba(7,13,24,.62)'; c.fillRect(0, 1440, W, 70); M.source(c, first, 60, 1448, { size: 23 }); M.source(c, SRC, 60, 1478, { size: 21 }); }

// ---------- the drawn bobcat (stylised side view, facing right; origin at the feet, body length ~360 px at s=1) ----------
function leg(c, x, y0, len, ang, w, col) { c.save(); c.translate(x, y0); c.rotate(ang); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, len); c.stroke(); c.restore(); }
function bobcat(c, x, y, s, t, o = {}) {
  const walk = o.walk ?? 1, ph = t * 7.5;
  c.save(); c.translate(x, y); c.scale(s, s); const bob = walk * Math.abs(Math.sin(ph)) * -4;
  // far legs (darker)
  leg(c, -88, -105 + bob, 102, Math.sin(ph + Math.PI) * .32 * walk, 26, TAWNY_D); leg(c, 92, -105 + bob, 102, Math.sin(ph) * .32 * walk, 26, TAWNY_D);
  c.translate(0, bob);
  // tail: a short stub with a black tip (the "bobbed" tail)
  c.save(); c.lineCap = 'round'; c.strokeStyle = TAWNY; c.lineWidth = 26; c.beginPath(); c.moveTo(-118, -150); c.lineTo(-150, -168); c.stroke();
  c.strokeStyle = '#151515'; c.lineWidth = 24; c.beginPath(); c.moveTo(-150, -168); c.lineTo(-162, -175); c.stroke(); c.restore();
  // body
  const g = c.createLinearGradient(0, -180, 0, -70); g.addColorStop(0, '#b07a46'); g.addColorStop(.6, TAWNY); g.addColorStop(1, CREAM);
  c.fillStyle = g; c.beginPath(); c.ellipse(0, -128, 132, 52, 0, 0, Math.PI * 2); c.fill();
  // spots (dark markings)
  const r = M.rng(11); c.fillStyle = 'rgba(70,40,20,.55)'; for (let i = 0; i < 22; i++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()); const sx = Math.cos(a) * 110 * rr, sy = -132 + Math.sin(a) * 36 * rr; c.beginPath(); c.ellipse(sx, sy, 7 + r() * 4, 5, 0, 0, 7); c.fill(); }
  // near legs
  leg(c, -70, -110, 104, Math.sin(ph) * .32 * walk, 28, TAWNY); leg(c, 110, -110, 104, Math.sin(ph + Math.PI) * .32 * walk, 28, TAWNY);
  c.fillStyle = 'rgba(70,40,20,.5)'; [-70, 110].forEach(lx => { c.beginPath(); c.ellipse(lx + 4, -60, 6, 4, 0, 0, 7); c.fill(); });
  // neck + head
  c.fillStyle = TAWNY; c.beginPath(); c.moveTo(85, -165); c.quadraticCurveTo(135, -205, 165, -190); c.lineTo(160, -125); c.lineTo(100, -95); c.closePath(); c.fill();
  const hx = 168, hy = -200;
  // ears with black tufts
  [[-22, 0], [16, 4]].forEach(([dx, rot]) => { c.save(); c.translate(hx + dx, hy - 36); c.fillStyle = '#9a6a3c'; c.beginPath(); c.moveTo(-15, 8); c.lineTo(0, -34); c.lineTo(15, 8); c.closePath(); c.fill();
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.moveTo(-15, 8); c.lineTo(0, -34); c.lineTo(-4, 6); c.closePath(); c.fill();
    c.strokeStyle = '#111'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -32); c.lineTo(2, -56); c.stroke(); c.restore(); });
  c.fillStyle = TAWNY; c.beginPath(); c.arc(hx, hy, 44, 0, Math.PI * 2); c.fill();
  // cheek ruff
  c.fillStyle = CREAM; c.beginPath(); c.moveTo(hx - 30, hy + 20); c.lineTo(hx - 12, hy + 58); c.lineTo(hx + 4, hy + 34); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,25,10,.6)'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(hx - 26, hy + 4 + i * 10); c.lineTo(hx - 8, hy + 10 + i * 10); c.stroke(); }
  // muzzle, nose, eye
  c.fillStyle = CREAM; c.beginPath(); c.ellipse(hx + 34, hy + 14, 20, 15, 0, 0, 7); c.fill();
  c.fillStyle = '#3a2416'; c.beginPath(); c.ellipse(hx + 50, hy + 6, 6, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#e8c547'; c.beginPath(); c.ellipse(hx + 18, hy - 10, 9, 6, -.2, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.ellipse(hx + 19, hy - 10, 3, 5, 0, 0, 7); c.fill();
  c.restore();
}
// house cat: same pose and style, grey, long tail, no tufts (for the size comparison)
function houseCat(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s); const col = GREY, d = '#6f7884';
  leg(c, -88, -105, 102, 0, 24, d); leg(c, 92, -105, 102, 0, 24, d);
  c.strokeStyle = col; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(-120, -145); c.bezierCurveTo(-230, -150, -250, -260, -200, -320 + Math.sin(t * 2) * 8); c.stroke();
  c.fillStyle = col; c.beginPath(); c.ellipse(0, -128, 132, 48, 0, 0, Math.PI * 2); c.fill();
  leg(c, -70, -110, 104, 0, 26, col); leg(c, 110, -110, 104, 0, 26, col);
  c.beginPath(); c.moveTo(85, -160); c.quadraticCurveTo(135, -200, 165, -190); c.lineTo(160, -125); c.lineTo(100, -95); c.closePath(); c.fill();
  const hx = 168, hy = -200; [[-22], [16]].forEach(([dx]) => { c.beginPath(); c.moveTo(hx + dx - 14, hy - 28); c.lineTo(hx + dx, hy - 62); c.lineTo(hx + dx + 14, hy - 28); c.closePath(); c.fill(); });
  c.beginPath(); c.arc(hx, hy, 42, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#9be37a'; c.beginPath(); c.ellipse(hx + 18, hy - 10, 8, 6, -.2, 0, 7); c.fill();
  c.restore();
}

// ---------- drawn plate: a backyard fence at dusk with snow (stylised; labelled illustration) ----------
const GY = 1250;
function plate(c, t, o = {}) {
  const z = o.zoom || 1, zy = o.zy || 1000; c.save(); c.translate(540, zy); c.scale(z, z); c.translate(-540, -zy);
  const s = c.createLinearGradient(0, 0, 0, GY); ['#0e1838', '#4b3a6e', '#e3925a'].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-300, -300, W + 600, GY + 320);
  // houses with snowy roofs and lit windows
  const q = M.rng(5); for (let i = 0; i < 7; i++) { const x = -120 + i * 200 + q() * 30, w = 170 + q() * 30, h = 170 + q() * 70, y0 = 1050;
    c.fillStyle = i % 2 ? '#2b2c4c' : '#34355a'; c.fillRect(x, y0 - h, w, h); c.beginPath(); c.moveTo(x - 14, y0 - h); c.lineTo(x + w / 2, y0 - h - 90); c.lineTo(x + w + 14, y0 - h); c.closePath(); c.fill();
    c.fillStyle = '#eef3fb'; c.beginPath(); c.moveTo(x - 14, y0 - h); c.lineTo(x + w / 2, y0 - h - 90); c.lineTo(x + w + 14, y0 - h); c.lineTo(x + w + 4, y0 - h + 10); c.lineTo(x + w / 2, y0 - h - 76); c.lineTo(x - 4, y0 - h + 10); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,205,120,.9)'; c.fillRect(x + 26, y0 - h + 40, 44, 50); c.fillRect(x + w - 70, y0 - h + 40, 44, 50); }
  // snowy yard
  const gg = c.createLinearGradient(0, 1050, 0, H); gg.addColorStop(0, '#c9d3e6'); gg.addColorStop(1, '#8e9bb8'); c.fillStyle = gg; c.fillRect(-300, 1050, W + 600, H);
  // fence (boards + top rail); the bobcat walks the rail
  for (let x = -200; x < W + 200; x += 62) { c.fillStyle = '#6b4b33'; c.fillRect(x, 1130, 54, 300); c.fillStyle = '#eef3fb'; c.fillRect(x, 1124, 54, 10); }
  c.fillStyle = '#5a3d29'; c.fillRect(-300, 1120, W + 600, 22); c.fillStyle = '#eef3fb'; c.fillRect(-300, 1114, W + 600, 8);
  bobcat(c, o.catX ?? M.lerp(360, 560, clamp(t / 4)), 1118, o.catS || 1.15, t, { walk: 1 });
  // light falling snow
  const r = M.rng(3); c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 70; i++) { const fx = (r() * W * 1.4 + t * 30) % (W * 1.4) - 100, fy = (r() * H + t * 90) % H; c.beginPath(); c.arc(fx, fy, 2 + r() * 3, 0, 7); c.fill(); }
  c.restore();
}

// ---------- real geography (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { boundary: [], rivers: [], water: [], parks: [], roads: [], communities: { items: [] }, landmarks: {} };
let CAM = { x: -1100, y: -1900, z: .026 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 860];
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const FISH = (G.rivers || []).filter(r => r.name === 'Fish Creek');
const NOSE = (G.parks || []).find(p => p.name === 'Nose Hill Park');
const LM = n => (((G.landmarks || {})[n]) || {}).xy || [0, 0];
function cityMap(c, t, o = {}) {
  c.fillStyle = '#7d8a84'; c.fillRect(0, 0, W, H);
  const B = (G.boundary || []).flatMap(pl => ringsOf(pl));
  c.save(); c.beginPath(); B.forEach(r => path(c, r, true)); c.fillStyle = '#b9c3b4'; c.fill('evenodd'); c.clip('evenodd');
  ((G.communities || {}).items || []).forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 1.2; c.strokeStyle = 'rgba(11,31,58,.28)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: '#3d78ad', w: 5 })));
  c.restore();
  // boundary glow, drawn on progressively (o.edge 0..1)
  const e = o.edge ?? 1; if (e > 0) B.forEach(r => { const n = Math.max(2, Math.round(r.length * clamp(e))); c.save(); c.beginPath(); path(c, r.slice(0, n)); c.lineWidth = 7; c.lineJoin = 'round'; c.strokeStyle = GOLD; c.shadowColor = 'rgba(242,182,50,.9)'; c.shadowBlur = 18; c.stroke(); c.restore(); });
  // Fish Creek (south) and Nose Hill Park (north), cumulative
  if (o.fish > 0) { const pu = 1 + .3 * Math.sin(t * 6); c.save(); c.globalAlpha = clamp(o.fish * 2); c.shadowColor = 'rgba(242,182,50,1)'; c.shadowBlur = 26 * pu; FISH.forEach(r => r.lines.forEach(l => line(c, l, { color: GOLD, w: 12 }))); c.restore(); pin(c, LM('Fish Creek Provincial Park'), o.fish, t); }
  if (o.nose > 0 && NOSE) { const pu = 1 + .3 * Math.sin(t * 6 + 1); c.save(); c.globalAlpha = clamp(o.nose * 2); NOSE.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = GOLD; c.shadowColor = 'rgba(242,182,50,1)'; c.shadowBlur = 26 * pu; c.fill('evenodd'); }); c.restore(); pin(c, LM('Nose Hill Park'), o.nose, t); }
}
function pin(c, xy, k, t) { const [x, y] = P(xy); const s = M.seg(k, 0, .5, 'outBack'); if (s <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = `rgba(242,182,50,${.6 * (1 - ((t * 1.2) % 1))})`; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 20 + 50 * ((t * 1.2) % 1), 0, 7); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill(); c.restore(); }
function lbl(c, xy, s, o = {}) { const [x, y] = P(xy); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 52, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 10, strokeColor: '#06101f' }); }
function north(c, y = 1330) { M.text(c, 'N ↑', 975, y, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); }
function mapCred(c) { c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 70); M.source(c, SRC, 60, 1446, { size: 21 }); M.source(c, MAPC, 60, 1474, { size: 21 }); }

// navy grid background for the diagrams
function gridBg(c) { c.fillStyle = '#0b1f3a'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
function callout(c, x0, y0, x1, y1, s, k, o = {}) { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 2); c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(M.lerp(x0, x1, clamp(k * 1.5)), M.lerp(y0, y1, clamp(k * 1.5))); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.arc(x0, y0, 9, 0, 7); c.fill(); c.restore(); if (k > .5) M.chip(c, s, x1, y1 - 30, { align: o.align || 'center', size: 50, bg: GOLD, color: '#06101f', alpha: clamp((k - .5) * 3) }); }

// prey icons (stylised)
function hare(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e9e4dc'; c.beginPath(); c.ellipse(0, 0, 58, 34, 0, 0, 7); c.fill(); c.beginPath(); c.arc(48, -22, 22, 0, 7); c.fill(); c.beginPath(); c.ellipse(44, -70, 7, 34, -.15, 0, 7); c.fill(); c.beginPath(); c.ellipse(58, -68, 7, 32, .2, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(56, -26, 3.5, 0, 7); c.fill(); c.restore(); }
function rabbit(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#9b7a5a'; c.beginPath(); c.ellipse(0, 0, 46, 32, 0, 0, 7); c.fill(); c.beginPath(); c.arc(40, -16, 22, 0, 7); c.fill(); c.beginPath(); c.ellipse(36, -46, 7, 20, -.2, 0, 7); c.fill(); c.beginPath(); c.ellipse(48, -44, 7, 19, .2, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-46, -6, 10, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(48, -20, 3.5, 0, 7); c.fill(); c.restore(); }
function squirrel(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#b5652e'; c.beginPath(); c.moveTo(-20, 10); c.bezierCurveTo(-90, 0, -90, -90, -40, -80); c.bezierCurveTo(-60, -50, -40, -20, -10, -10); c.closePath(); c.fill(); c.beginPath(); c.ellipse(10, -4, 32, 24, -.4, 0, 7); c.fill(); c.beginPath(); c.arc(34, -28, 16, 0, 7); c.fill(); c.beginPath(); c.moveTo(30, -42); c.lineTo(36, -58); c.lineTo(42, -40); c.closePath(); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(40, -30, 3, 0, 7); c.fill(); c.restore(); }
function preyIcon(c, fn, x, y, label, k) { if (k <= 0) return; const s = M.seg(k, 0, 1, 'outBack'); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.arc(0, 0, 105, 0, 7); c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke(); fn(c, -8, 22, 1.05); c.restore();
  M.text(c, label, x, y + 120, { size: 50, weight: 800, align: 'center', color: '#fff', alpha: clamp(k * 2), stroke: 8, strokeColor: '#06101f' }); }
// warm indoor room with a house cat curled up safe inside (official advice: keep cats indoors); full-bleed, no frame
function indoorScene(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#4a3326'); g.addColorStop(.62, '#7a5236'); g.addColorStop(.62, '#5b3b28'); g.addColorStop(1, '#3a261a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const lg = c.createRadialGradient(300, 700, 60, 300, 700, 900); lg.addColorStop(0, 'rgba(255,205,130,.55)'); lg.addColorStop(1, 'rgba(255,205,130,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; for (let x = 0; x < W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H * .62); c.stroke(); }
  c.fillStyle = '#a8443a'; c.beginPath(); c.ellipse(480, 1210, 420, 90, 0, 0, 7); c.fill(); c.strokeStyle = '#e0b04a'; c.lineWidth = 8; c.beginPath(); c.ellipse(480, 1210, 380, 72, 0, 0, 7); c.stroke();
  // lamp glow
  houseCat(c, 470, 1215, 1.1, t);
}
window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1): frame 0, the bobcat already walking the fence, camera pushing in; hook + chip from frame 0
  { dur: SPLIT, draw: (c, t) => {
      plate(c, t, { zoom: THUMB ? 1.0 : M.lerp(1.3, 1.05, M.seg(t, -.15, SPLIT + .1, 'inOutSine')), zy: THUMB ? 1000 : 1060, catX: THUMB ? 480 : undefined });
      if (THUMB) return;
      dark(c, 130, 720, .72);
      M.kinetic(c, HOOK, t, CX, 220, { t0: -2, size: 124, maxW: 900, highlight: HL });
      M.chip(c, "IN CALGARY'S NEIGHBOURHOODS", CX, 600, { align: 'center', size: 52, bg: '#ffffff', color: '#0b1f3a' });
      cred(c, 'illustration');
  } },
  // S0b WHERE (C1): whip to the real city map; the boundary glows gold over the communities
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = { x: -1100, y: -1900, z: M.lerp(.034, .026, M.seg(t, -.2, 1.0, 'outCubic')) };
      cityMap(c, t, { edge: M.seg(t, .05, .9, 'inOutSine') });
      dark(c, 130, 620, .74);
      M.kinetic(c, HOOK, t + 5, CX, 220, { size: 124, maxW: 900, highlight: HL });
      north(c); mapCred(c);
  } },
  // S1 WHAT IT IS (C2, C3): size comparison; callouts on the bobbed tail and the black ear tufts
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech; gridBg(c);
      c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(60, 1132, 840, 6);
      houseCat(c, 215, 1130, .55, t);
      const g = M.seg(t, .15, sp * .45, 'outBack'); if (g > 0) bobcat(c, 600, 1130, .05 + .95 * g, t, { walk: .25 });
      M.text(c, 'HOUSE CAT', 215, 1160, { size: 48, weight: 800, align: 'center', color: '#dfe6f0', alpha: M.seg(t, .1, .4) });
      M.text(c, 'BOBCAT', 630, 1160, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, sp * .25, sp * .45) });
      callout(c, 445, 970, 300, 820, 'BOBBED TAIL', M.seg(t, sp * .6, sp * .8));
      callout(c, 770, 900, 700, 760, 'BLACK-TUFTED EARS', M.seg(t, sp * .75, sp * .95));
      dark(c, 130, 640, .7);
      chipIn(c, "IT'S A BOBCAT", t, .05, CX, 220, { size: 58, bg: GOLD, color: '#06101f' });
      stamp(c, [['ABOUT TWICE', 96, GOLD], ['A HOUSE CAT', 80, '#fff']], CX, 450, M.seg(t, sp * .35, sp * .35 + .3, 'outBack'));
      cred(c, 'diagram, approximate');
  } },
  // S2 WHERE THEY'RE SEEN (C4, C5): real map, north up; Fish Creek (south) lights, then Nose Hill Park (north); both stay lit
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech; CAM = { x: -1100, y: -1900, z: M.lerp(.026, .0275, M.seg(t, 0, sc[2].sceneDur, 'linear')) };
      const kf = M.seg(t, sp * .5, sp * .68), kn = M.seg(t, sp * .78, sp * .95);
      cityMap(c, t, { edge: 1, fish: kf, nose: kn });
      if (kf > 0) lbl(c, LM('Fish Creek Provincial Park'), 'FISH CREEK PARK', { dy: -96, alpha: clamp(kf * 2) });
      if (kn > 0) lbl(c, LM('Nose Hill Park'), 'NOSE HILL', { dy: -120, alpha: clamp(kn * 2) });
      dark(c, 130, 330, .78);
      chipIn(c, 'SIGHTINGS SHOT UP · STAYED HIGH', t, .1, CX, 220, { size: 50, bg: '#ffffff', color: '#0b1f3a' });
      north(c); mapCred(c);
  } },
  // S3 WHAT THEY HUNT + WHAT TO DO (C6, C7): prey icons pop around the bobcat, then a lit window with a cat inside
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech, cut = sp * .55;
      if (t < cut) {
        gridBg(c); bobcat(c, 470, 1220, .95, t, { walk: .6 });
        preyIcon(c, hare, 200, 800, 'HARES', M.seg(t, sp * .05, sp * .2));
        preyIcon(c, rabbit, 480, 640, 'RABBITS', M.seg(t, sp * .15, sp * .3));
        preyIcon(c, squirrel, 760, 800, 'SQUIRRELS', M.seg(t, sp * .27, sp * .42));
        dark(c, 130, 420, .6);
        cred(c, 'illustration');
      } else {
        indoorScene(c, t);
        dark(c, 130, 640, .65);
        stamp(c, [['KEEP YOUR CAT', 92, GOLD], ['INDOORS', 104, '#fff']], CX, 400, M.seg(t, cut + .1, cut + .4, 'outBack'));
        cred(c, 'illustration · official advice from the Government of Alberta and City of Calgary');
      }
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, { zoom: 1.05, zy: 1060, catX: 520 });
      c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you seen one? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['seen', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .4, sfx: 'pop', gain: -11 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + p(1) * .35, sfx: 'stamp', gain: -8 }, { t: s(1) + p(1) * .62, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .77, sfx: 'pop', gain: -11 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + p(2) * .5, sfx: 'pop', gain: -10 }, { t: s(2) + p(2) * .78, sfx: 'pop', gain: -10 },
  { t: s(3) + p(3) * .07, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .17, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .29, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .55 - .1, sfx: 'whoosh', gain: -11 }, { t: s(3) + p(3) * .55 + .12, sfx: 'stamp', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
