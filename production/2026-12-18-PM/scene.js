/* 2026-12-18 PM fun fact: "A million trout a year grow up in this Calgary park."
 * Lead identity Data Explainer (kinetic hook, stamps, life-stage sequence) + Civic real map (Bow River, Pearce Estate Park outline)
 * + Storyteller drawn plates (indoor hatchery hall, lake at golden hour). Continuity anchor: the same trout swims through every scene.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-18-PM-trout-nursery-pearce-estate.md, C1-C9, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.2, 2.0, 5.0, 4.2, 3.8, 4.3];
const S = M.script([
  { text: 'About a million trout a year grow up in this Calgary park.', dur: DURS[0] },
  { text: 'Not in the river. Indoors.', dur: DURS[1] },
  { text: 'Pearce Estate Park is home to one of the largest indoor fish hatcheries in North America.', dur: DURS[2] },
  { text: 'Eggs become young trout, then head to lakes and ponds across Alberta.', dur: DURS[3] },
  { text: 'So the trout you caught at the lake may have grown up in Calgary.', dur: DURS[4] },
  { text: 'Did you know this? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes;
const SRC = 'Source: Government of Alberta (Bow Habitat Station, My Wild Alberta)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, INK = '#06101f';
const clamp = v => Math.max(0, Math.min(1, v));
const SPLIT1 = sc[1].speech * .55, SPLIT3 = sc[3].speech * .47;

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, x, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, x, y, Object.assign({ align: 'center', size: 52, alpha: Math.min(1, k) }, o)); }

// ---------- the trout (side view, faces right; L = body length in px; tail beats with t) ----------
function trout(c, x, y, L, t, o = {}) {
  const N = 44, sw = (o.sway ?? 1) * L * .035, ph = t * (o.beat || 9) + (o.seed || 0) * 2.3;
  const mid = u => sw * Math.sin(ph - u * 3.4) * Math.pow(u, 1.5) * 2;             // u: 0 nose .. 1 tail root
  const half = u => L * .128 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u * .93 + .004, .6))), .9) + L * (.006 + .022 * u);
  const px = u => L * (.5 - u * .86);
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.flip) c.scale(-1, 1); c.globalAlpha *= (o.alpha ?? 1);
  if (o.shadow) { c.save(); c.translate(L * .03, L * .11); c.fillStyle = 'rgba(4,14,28,.28)'; c.beginPath(); c.ellipse(0, 0, L * .46, L * .12, 0, 0, 7); c.fill(); c.restore(); }
  const ty = mid(1), tx = px(1), tb = sw * 1.5 * Math.sin(ph - 4.2);
  // fins behind the body
  c.fillStyle = '#7f8a52'; c.strokeStyle = '#3c4a2c'; c.lineWidth = Math.max(1, L * .006);
  c.beginPath(); c.moveTo(tx + L * .03, ty - L * .035); c.quadraticCurveTo(tx - L * .08, ty - L * .07 + tb, tx - L * .17, ty - L * .15 + tb * 1.6); c.quadraticCurveTo(tx - L * .12, ty + tb, tx - L * .17, ty + L * .15 + tb * 1.6); c.quadraticCurveTo(tx - L * .08, ty + L * .07 + tb, tx + L * .03, ty + L * .035); c.closePath(); c.fill(); c.stroke();
  const fin = (u0, u1, dir, h, back) => { c.beginPath(); c.moveTo(px(u0), mid(u0) + dir * half(u0) * .9); c.lineTo(px(u0) - L * back, mid(u0) + dir * (half(u0) + L * h)); c.lineTo(px(u1), mid(u1) + dir * half(u1) * .9); c.closePath(); c.fill(); c.stroke(); };
  fin(.42, .6, -1, .1, .07); fin(.82, .88, -1, .045, .05); fin(.55, .63, 1, .075, .08); fin(.74, .85, 1, .08, .08);
  // body
  c.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(px(u), mid(u) - half(u)); } for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(px(u), mid(u) + half(u)); } c.closePath();
  const g = c.createLinearGradient(0, -L * .14, 0, L * .14); g.addColorStop(0, '#4f5f33'); g.addColorStop(.32, '#8d9a5c'); g.addColorStop(.55, '#d9d6b4'); g.addColorStop(1, '#f7f3e4'); c.fillStyle = g; c.fill(); c.save(); c.clip();
  // pink side stripe
  c.beginPath(); for (let i = 9; i <= N; i++) { const u = i / N; c.lineTo(px(u), mid(u)); } c.strokeStyle = 'rgba(226,104,120,.78)'; c.lineWidth = L * .05; c.lineCap = 'round'; c.stroke();
  // spots
  const r = M.rng(41 + (o.seed || 0)); c.fillStyle = 'rgba(34,40,22,.85)'; for (let i = 0; i < 46; i++) { const u = .2 + r() * .78, v = -.95 + r() * 1.0; c.beginPath(); c.arc(px(u), mid(u) + v * half(u), L * (.0045 + r() * .005), 0, 7); c.fill(); }
  c.restore(); c.lineWidth = Math.max(1.2, L * .007); c.strokeStyle = '#2f3a22'; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(px(u), mid(u) - half(u)); } for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(px(u), mid(u) + half(u)); } c.closePath(); c.stroke();
  // gill, mouth, eye, pectoral fin
  c.beginPath(); c.moveTo(px(.17), -L * .065); c.quadraticCurveTo(px(.245), 0, px(.165), L * .075); c.strokeStyle = 'rgba(60,40,30,.55)'; c.lineWidth = L * .007; c.stroke();
  c.beginPath(); c.moveTo(px(.006), L * .012); c.quadraticCurveTo(px(.05), L * .03, px(.085), L * .04); c.stroke();
  c.fillStyle = '#f4d36a'; c.beginPath(); c.arc(px(.085), -L * .032, L * .019, 0, 7); c.fill(); c.fillStyle = '#10160c'; c.beginPath(); c.arc(px(.085), -L * .032, L * .0115, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px(.085) + L * .004, -L * .037, L * .004, 0, 7); c.fill();
  c.save(); c.translate(px(.25), L * .06); c.rotate(.5 + .25 * Math.sin(ph * .6)); c.fillStyle = '#a8ab74'; c.strokeStyle = '#3c4a2c'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-L * .07, L * .01, -L * .12, L * .055); c.quadraticCurveTo(-L * .05, L * .06, 0, 0); c.fill(); c.stroke(); c.restore();
  c.restore();
}
function bubbles(c, t, seed, x0, x1, y0, y1, n = 14) { const r = M.rng(seed); for (let i = 0; i < n; i++) { const x = M.lerp(x0, x1, r()), sp = .12 + r() * .25, u = (r() + t * sp) % 1, rad = 4 + r() * 11; c.beginPath(); c.arc(x + 12 * Math.sin(t * 2 + i), M.lerp(y1, y0, u), rad, 0, 7); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.stroke(); } }

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const COMM = ((G.communities || {}).items || []);
const BOW = ((G.rivers || []).find(r => r.name === 'Bow River') || { lines: [] }).lines, ELBOW = ((G.rivers || []).find(r => r.name === 'Elbow River') || { lines: [] }).lines;
const PARK = (G.parks || []).find(p => p.name === 'Pearce Estate Park'), PKS = (G.parks || []).filter(p => p !== PARK);
const ROADS = (G.roads || []).filter(r => /Deerfoot|Memorial|Macleod|17 Avenue|Blackfoot|9 Avenue/.test(r.name));
const PC = [3960, -370];
let CAM = { x: 0, y: 0, z: .1 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
const camLerp = (a, b, k) => ({ x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) });
const CAMS = { wide: { x: 3000, y: -300, z: .2 }, park: { x: 3840, y: -360, z: .78 }, in: { x: 3900, y: -420, z: .92 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; if (o.dash) { c.setLineDash(o.dash); c.lineDashOffset = o.off || 0; } c.stroke(); c.setLineDash([]); }
function shape(c, polys, fill, stroke, w) { polys.forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); if (fill) { c.fillStyle = fill; c.fill('evenodd'); } if (stroke) { c.lineWidth = w; c.strokeStyle = stroke; c.lineJoin = 'round'; c.stroke(); } }); }
function baseMap(c, t, glow) {
  c.fillStyle = '#16304f'; c.fillRect(0, 0, W, H);
  COMM.forEach(cm => shape(c, cm.polys || [], '#1d3b5f', 'rgba(255,255,255,.16)', 2.5));
  PKS.forEach(p => shape(c, p.polys, 'rgba(88,140,104,.55)'));
  ROADS.forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(214,224,236,.34)', w: Math.max(4, Math.min(18, CAM.z * 22)) })));
  const rw = Math.max(16, 95 * CAM.z);
  ELBOW.forEach(l => line(c, l, { color: '#3f8fc9', w: rw * .5 }));
  BOW.forEach(l => { line(c, l, { color: '#2f78b0', w: rw + 8 }); line(c, l, { color: '#4ba3df', w: rw }); line(c, l, { color: 'rgba(255,255,255,.35)', w: 4, dash: [26, 60], off: -t * 70 }); });
  if (PARK) { const pulse = .5 + .5 * Math.sin(t * 5); c.save(); c.shadowColor = GOLD; c.shadowBlur = 50 + 40 * pulse; shape(c, PARK.polys, `rgba(242,182,50,${.55 + .3 * glow})`, '#ffe6a0', 9); c.restore(); }
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 8, strokeColor: INK }); }
function mapText(c) { M.text(c, 'N ↑', 975, 800, { size: 42, weight: 800, color: '#fff' }); M.source(c, MAPC, 60, 1452, { size: 20 }); M.source(c, SRC, 60, 1480, { size: 20 }); }
function plateText(c, s = 'illustration') { M.source(c, s, 60, 1452, { size: 22 }); M.source(c, SRC, 60, 1480, { size: 20 }); }
function hook(c, t) { dark(c, 130, 800, .74); M.kinetic(c, 'A million trout a year grow up here', t, CX, 215, { t0: -2, size: 132, maxW: 900, highlight: ['million', 'trout', 'here'] }); }

// ---------- drawn plate: indoor hatchery hall, long tanks in perspective ----------
function hall(c, t, dolly) {
  const VX = 540, VY = 760, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1b33'); g.addColorStop(.4, '#1b3d63'); g.addColorStop(.42, '#24476c'); g.addColorStop(1, '#10253f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const pt = (x, y, z) => { const k = 1 / z; return [VX + x * k, VY + y * k]; };
  const quad = (a, b, d, e, col) => { c.beginPath(); [a, b, d, e].forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fillStyle = col; c.fill(); };
  // end wall with a door glow
  const ez = 5.2 - dolly * .5; quad(pt(-1500, -900, ez), pt(1500, -900, ez), pt(1500, 700, ez), pt(-1500, 700, ez), '#2b527b'); quad(pt(-170, 120, ez), pt(170, 120, ez), pt(170, 700, ez), pt(-170, 700, ez), '#ffe2a1');
  // ceiling beams + lamps coming toward the viewer
  for (let i = 9; i >= 0; i--) { const z = .5 + ((i + 1 - (dolly * 1.6) % 1) * .5); if (z > ez || z < .45) continue; quad(pt(-1500, -900, z), pt(1500, -900, z), pt(1500, -840, z), pt(-1500, -840, z), 'rgba(140,175,210,.35)');
    [-560, 560].forEach(x => { const a = pt(x - 190, -800, z), b = pt(x + 190, -770, z); c.save(); c.shadowColor = '#fff3cf'; c.shadowBlur = 40; c.fillStyle = '#fff6dc'; c.fillRect(a[0], a[1], b[0] - a[0], Math.max(3, b[1] - a[1])); c.restore(); }); }
  // floor walkway
  quad(pt(-150, 700, ez), pt(150, 700, ez), pt(150, 700, .42), pt(-150, 700, .42), '#3a5674');
  // tanks: far to near, both sides
  const tank = (x0, x1, z0, z1, side, idx) => { const top = 330, wt = 372;
    quad(pt(x0, top, z1), pt(x1, top, z1), pt(x1, top, z0), pt(x0, top, z0), '#dfe9f2');
    const m = 26; quad(pt(x0 + m, wt, z1 - .03), pt(x1 - m, wt, z1 - .03), pt(x1 - m, wt, z0 + .03), pt(x0 + m, wt, z0 + .03), '#2f93c4');
    const iq = [pt(x0 + m, wt, z1 - .03), pt(x1 - m, wt, z1 - .03), pt(x1 - m, wt, z0 + .03), pt(x0 + m, wt, z0 + .03)];
    c.save(); c.beginPath(); iq.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip();
    const r = M.rng(100 + idx * 7 + (side > 0 ? 3 : 0)), n = 15; for (let i = 0; i < n; i++) { const u0 = r(), v = .12 + .76 * r(), dir = i % 3 ? 1 : -1, u = ((u0 + dir * t * (.05 + .05 * r())) % 1 + 1) % 1, z = M.lerp(z0, z1, v), p = pt(M.lerp(x0 - 40, x1 + 40, u), wt + 4, z); trout(c, p[0], p[1], 190 / z * (.8 + .4 * r()), t, { seed: i, flip: dir < 0, shadow: true, beat: 10 }); }
    c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const v = ((i / 4 + t * .12) % 1), z = M.lerp(z0, z1, v), a = pt(x0, wt, z), b = pt(x1, wt, z); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 14 * Math.sin(t * 3 + i), b[0], b[1]); c.stroke(); }
    c.restore();
    quad(pt(x0, top, z0), pt(x1, top, z0), pt(x1, 700, z0), pt(x0, 700, z0), '#b9c9d8');                              // near face
    const ix = side < 0 ? x1 : x0; quad(pt(ix, top, z1), pt(ix, top, z0), pt(ix, 700, z0), pt(ix, 700, z1), '#8ea5bc'); };   // aisle face
  const L = 1.0, gp = .16, off = dolly * .55; for (let i = 5; i >= 0; i--) { const z0 = .55 + i * (L + gp) - off, z1 = z0 + L; if (z1 > ez) continue; const zz = Math.max(.36, z0); if (z1 < .5) continue; tank(-1250, -170, zz, z1, -1, i); tank(170, 1250, zz, z1, 1, i); }
}

// ---------- life stages ----------
function water(c, t, a = '#0b3a5e', b = '#1f7fae') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, b); g.addColorStop(1, a); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .12; c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const x = -200 + i * 260 + 40 * Math.sin(t * .8 + i); c.beginPath(); c.moveTo(x, -20); c.lineTo(x + 110, -20); c.lineTo(x - 180, H + 20); c.lineTo(x - 420, H + 20); c.closePath(); c.fill(); } c.restore(); }
function egg(c, x, y, r, t, i) { const g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#ffe3b5'); g.addColorStop(.5, '#ff9c4a'); g.addColorStop(1, '#d85f1e'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = 'rgba(30,18,12,.85)'; const e = .25 * Math.sin(t * 5 + i); [-.22, .12].forEach(d => { c.beginPath(); c.arc(x + r * (d + e * .3), y + r * .1, r * .12, 0, 7); c.fill(); }); }

// ---------- schematic Alberta (hand-simplified outline, lon/lat) ----------
const AB = [[-120, 60], [-110, 60], [-110, 49], [-114.07, 49], [-114.7, 49.6], [-114.75, 50.4], [-115.4, 50.75], [-116.2, 51.35], [-117.1, 52.05], [-117.8, 52.45], [-118.7, 53.05], [-120, 53.85]];
const abP = ([lo, la]) => [CX + (lo + 115) * 45, 1255 - (la - 49) * 76];
const LAKES = [[-114.3, 49.5], [-112.9, 49.7], [-111.2, 50.2], [-113.3, 50.5], [-115.1, 51.0], [-112.4, 51.4], [-114.2, 52.2], [-115.8, 52.4], [-112.6, 52.6], [-110.8, 52.9], [-114.9, 53.4], [-117.4, 53.5], [-113.0, 53.8], [-111.0, 54.2], [-115.6, 54.6], [-118.6, 54.9], [-113.4, 55.3], [-116.5, 55.8], [-111.8, 56.3], [-118.2, 56.7]];
const YYC = [-114.07, 51.05];

// ---------- drawn lake at golden hour ----------
function lake(c, t) {
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#24466f'); g.addColorStop(.6, '#d98b5f'); g.addColorStop(1, '#ffd08a'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
  const ridge = (pts, col) => { c.beginPath(); c.moveTo(-20, 900); pts.forEach(p => c.lineTo(...p)); c.lineTo(W + 20, 900); c.closePath(); c.fillStyle = col; c.fill(); };
  ridge([[-20, 640], [120, 520], [230, 610], [380, 430], [520, 600], [640, 500], [800, 640], [930, 470], [1100, 620]], '#5b5f86'); ridge([[-20, 760], [160, 680], [360, 770], [560, 700], [780, 780], [960, 690], [1100, 750]], '#37496b');
  c.fillStyle = '#1b3148'; for (let i = 0; i < 30; i++) { const x = -20 + i * 39, h = 70 + 46 * Math.abs(Math.sin(i * 2.1)); c.beginPath(); c.moveTo(x - 22, 902); c.lineTo(x, 902 - h); c.lineTo(x + 22, 902); c.fill(); }
  const w = c.createLinearGradient(0, 900, 0, H); w.addColorStop(0, '#e0a06d'); w.addColorStop(.25, '#4f8fb0'); w.addColorStop(1, '#0d3551'); c.fillStyle = w; c.fillRect(0, 900, W, H - 900);
  c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 4; const r = M.rng(9); for (let i = 0; i < 42; i++) { const y = 915 + Math.pow(r(), 1.3) * 980, x = r() * W + 24 * Math.sin(t * 1.4 + i), l = 30 + r() * 110 * (y - 850) / 600; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); }
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: map already diving onto the river bend at frame 0, park glows, trout crosses (C1, M1)
  { dur: sc[0].sceneDur, draw: (c, t) => {
      const D = sc[0].sceneDur; CAM = THUMB ? CAMS.park : t < 1.4 ? camLerp(CAMS.wide, CAMS.park, M.seg(t, -.25, 1.4, 'outCubic')) : camLerp(CAMS.park, CAMS.in, M.seg(t, 1.4, D, 'inOutSine'));
      baseMap(c, t, 1);
      if (!THUMB || THUMB) lbl(c, [PC[0], PC[1]], 'PEARCE ESTATE', { size: 60, dy: -108, alpha: THUMB ? 0 : M.seg(t, .9, 1.2) }), lbl(c, [PC[0], PC[1]], 'PARK', { size: 60, dy: -44, alpha: THUMB ? 0 : M.seg(t, .9, 1.2) });
      const x = THUMB ? 500 : M.lerp(330, 820, clamp(t / D)), y = 1160 + 18 * Math.sin(t * 2.2);
      [[-330, 470, 290, 3], [-60, 590, 250, 5], [250, 500, 300, 7], [330, -190, 190, 11]].forEach(([dx, dy, L, s]) => trout(c, x + dx * 1.15 + 40 * t, y + dy, L, t, { seed: s, shadow: true }));
      trout(c, x, y - (THUMB ? 20 : 0), THUMB ? 900 : 620, t, { shadow: true, rot: -.05 + .04 * Math.sin(t * 2) });
      if (THUMB) return;
      hook(c, t); mapText(c);
  } },
  // S1a NOT IN THE RIVER: the words are struck out (C2)
  { dur: SPLIT1, trans: { kind: 'cut', dur: .01 }, draw: (c, t) => {
      CAM = camLerp(CAMS.in, { x: 3960, y: -520, z: 1.15 }, M.seg(t, 0, 1.2, 'outCubic')); baseMap(c, t + 3, .4);
      dark(c, 330, 860, .72);
      M.kinetic(c, 'In the river?', t, CX, 500, { t0: -.12, every: .06, size: 150, maxW: 940 });
      const k = M.seg(t, .38, .62, 'outCubic'); if (k > 0) { c.strokeStyle = '#ff5a4d'; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(70, 600); c.lineTo(M.lerp(70, 950, k), M.lerp(600, 560, k)); c.stroke(); }
      mapText(c);
  } },
  // S1b INDOORS: whip into the hatchery hall (C2)
  { dur: sc[1].sceneDur - SPLIT1, trans: { kind: 'whip', dur: .22 }, draw: (c, t) => {
      hall(c, t, t * .22); stamp(c, [['INDOORS', 190, GOLD]], CX, 480, M.seg(t, .12, .4, 'outBack')); plateText(c);
  } },
  // S2 WHAT: the hall, names and rank as they are spoken (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'cut', dur: .01 }, draw: (c, t) => {
      const sp = sc[2].speech, t0 = sc[1].sceneDur - SPLIT1; hall(c, t + t0, (t + t0) * .22);
      dark(c, 190, 900, .5);
      chipIn(c, 'PEARCE ESTATE PARK', t, 0, CX, 285, { size: 68, bg: GOLD, color: INK });
      chipIn(c, 'SAM LIVINGSTON FISH HATCHERY', t, sp * .2, CX, 415, { size: 50, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [["ONE OF NORTH", 92, '#fff'], ["AMERICA'S LARGEST", 92, GOLD], ['INDOOR FISH', 92, '#fff'], ['HATCHERIES', 92, '#fff']], CX, 790, M.seg(t, sp * .4, sp * .4 + .3, 'outBack'), { rot: -.025 });
      chipIn(c, 'SINCE 1973', t, sp * .72, CX, 1085, { size: 64, bg: GOLD, color: INK });
      plateText(c);
  } },
  // S3a HOW: egg -> fry -> young trout (C5)
  { dur: SPLIT3, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      water(c, t); bubbles(c, t, 5, 60, 1000, 200, 1500, 18);
      const d = SPLIT3, a = M.seg(t, -.1, .25, 'outBack'), b = M.seg(t, d * .28, d * .28 + .3, 'outBack'), e = M.seg(t, d * .52, d * .52 + .35, 'outBack');
      const big = (s, x, y, k, col) => { if (k > 0) M.text(c, s, x, y, { size: 96, weight: 800, align: 'center', color: col, alpha: clamp(k), stroke: 10, strokeColor: INK }); };
      c.save(); c.translate(250, 420); c.scale(clamp(a) || .01, clamp(a) || .01); [[-70, 20], [0, -34], [66, 24], [-30, 72], [42, 88], [-100, -50], [104, -56]].forEach(([x, y], i) => egg(c, x, y + 5 * Math.sin(t * 3 + i), 46, t, i)); c.restore(); big('EGG', 690, 385, a, '#ffc27d');
      if (b > 0) { c.save(); c.globalAlpha = clamp(b); [[-90, -30, 150], [50, 20, 170], [-40, 80, 140]].forEach(([x, y, L], i) => trout(c, 270 + x + 14 * Math.sin(t * 3 + i), 730 + y, L, t, { seed: i + 2, beat: 14 })); c.restore(); } big('FRY', 690, 700, b, '#fff');
      if (e > 0) trout(c, M.lerp(-200, 480, clamp(e)) + 60 * (t - d * .52), 1000, 540, t, { seed: 0 }); big('YOUNG TROUT', 520, 1125, e, GOLD);
      [[560, b], [845, e]].forEach(([y, k]) => { if (k > 0) { c.save(); c.globalAlpha = clamp(k); c.fillStyle = GOLD; c.beginPath(); c.moveTo(240, y); c.lineTo(310, y); c.lineTo(275, y + 48); c.closePath(); c.fill(); c.restore(); } });
      plateText(c);
  } },
  // S3b WHERE: lines run from Calgary to lakes and ponds, schematic Alberta (C6)
  { dur: sc[3].sceneDur - SPLIT3, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      const d = sc[3].sceneDur - SPLIT3; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#14436a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save(); c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore();
      const z = M.lerp(1.0, 1.03, t / d); c.save(); c.translate(CX, 860); c.scale(z, z); c.translate(-CX, -860);
      c.beginPath(); AB.forEach((p, i) => i ? c.lineTo(...abP(p)) : c.moveTo(...abP(p))); c.closePath(); c.fillStyle = '#2d6a57'; c.fill(); c.lineWidth = 7; c.strokeStyle = '#d6efe2'; c.lineJoin = 'round'; c.stroke();
      const o = abP(YYC); LAKES.forEach((l, i) => { const q = abP(l), k = M.seg(t, .12 + i * .035, .5 + i * .035, 'outCubic'); if (k <= 0) return; const mx = (o[0] + q[0]) / 2 + (q[1] - o[1]) * .14, my = (o[1] + q[1]) / 2 - (q[0] - o[0]) * .14, bz = u => [(1 - u) * (1 - u) * o[0] + 2 * u * (1 - u) * mx + u * u * q[0], (1 - u) * (1 - u) * o[1] + 2 * u * (1 - u) * my + u * u * q[1]];
        c.strokeStyle = 'rgba(242,182,50,.8)'; c.lineWidth = 5; c.beginPath(); for (let u = 0; u <= k + .001; u += .04) c.lineTo(...bz(Math.min(u, k))); c.stroke();
        if (k < 1) { const b = bz(k); trout(c, b[0], b[1], 74, t, { seed: i, flip: q[0] < o[0] }); } else { const s = 1 + .12 * Math.sin(t * 5 + i); c.fillStyle = '#4fb6ee'; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.ellipse(q[0], q[1], 24 * s, 16 * s, .3, 0, 7); c.fill(); c.stroke(); } });
      c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(o[0], o[1], 22, 0, 7); c.fill(); c.stroke(); M.text(c, 'CALGARY', o[0] + 36, o[1] - 2, { size: 56, weight: 800, color: GOLD, stroke: 9, strokeColor: INK }); c.restore();
      chipIn(c, 'OVER 200 LAKES + PONDS', t, .1, CX, 262, { size: 64, bg: GOLD, color: INK });
      M.text(c, 'ALBERTA', CX, 470, { size: 84, weight: 800, align: 'center', color: '#fff', stroke: 9, strokeColor: INK });
      plateText(c, 'map and lake dots schematic');
  } },
  // S4 SO WHAT: the trout on your line (C7)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[4].speech; lake(c, t);
      const up = M.seg(t, .05, .8, 'outBack'), fx = 520 + 16 * Math.sin(t * 3), fy = M.lerp(1500, 1010, up);
      for (let i = 0; i < 3; i++) { const u = ((t * .7 + i / 3) % 1); c.strokeStyle = `rgba(255,255,255,${.6 * (1 - u)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(520, 1330, 90 + 330 * u, 22 + 70 * u, 0, 0, 7); c.stroke(); }
      const rot = -.95 + .07 * Math.sin(t * 6), L = 560, nx = fx + Math.cos(rot) * L * .49, ny = fy + Math.sin(rot) * L * .49;
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(1000, -20); c.quadraticCurveTo(930, 420, nx, ny); c.stroke();
      trout(c, fx, fy, L, t, { rot, beat: 13 });
      const r = M.rng(3), sk = M.seg(t, .1, 1.1, 'outCubic'); if (sk < 1) for (let i = 0; i < 16; i++) { const a = -Math.PI * (.1 + .8 * r()), v = 160 + 260 * r(); c.fillStyle = `rgba(230,246,255,${1 - sk})`; c.beginPath(); c.arc(520 + Math.cos(a) * v * sk, 1330 + Math.sin(a) * v * sk * 1.2 + 200 * sk * sk, 9, 0, 7); c.fill(); }
      const k = M.seg(t, sp * .52, sp * .52 + .3, 'outBack'); if (k > 0) dark(c, 200, 760, .4 * clamp(k));
      stamp(c, [['GREW UP IN', 112, '#fff'], ['CALGARY?', 160, GOLD]], CX, 480, k);
      plateText(c);
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      hall(c, t + 9, .9 + t * .05); c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      trout(c, M.lerp(-250, 820, clamp(t / sc[5].sceneDur)), 480, 420, t, {});
      M.closer(c, 'Did you know this? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3.2 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .95, sfx: 'pop', gain: -9 },
  { t: s(1) + .4, sfx: 'stamp', gain: -9 }, { t: s(1) + SPLIT1 - .1, sfx: 'whoosh', gain: -9 }, { t: s(1) + SPLIT1 + .15, sfx: 'impact', gain: -6 },
  { t: s(2) + .02, sfx: 'pop', gain: -10 }, { t: s(2) + sc[2].speech * .2, sfx: 'pop', gain: -10 }, { t: s(2) + sc[2].speech * .4, sfx: 'stamp', gain: -8 }, { t: s(2) + sc[2].speech * .72, sfx: 'pop', gain: -10 },
  { t: s(3) - .1, sfx: 'whoosh', gain: -11 }, { t: s(3) + SPLIT3 * .28, sfx: 'pop', gain: -10 }, { t: s(3) + SPLIT3 * .52, sfx: 'pop', gain: -9 },
  { t: s(3) + SPLIT3 - .1, sfx: 'whoosh', gain: -11 }, { t: s(3) + SPLIT3 + .15, sfx: 'ticks', dur: 1.1, gain: -15 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -10 }, { t: s(4) + .25, sfx: 'pop', gain: -9 }, { t: s(4) + sc[4].speech * .52, sfx: 'stamp', gain: -7 },
  { t: s(5) - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
