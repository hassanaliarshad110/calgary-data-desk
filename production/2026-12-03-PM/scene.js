/* 2026-12-03 PM fun fact: "This Calgary lake used to be prairie." (Lake Bonavista)
 * Lead identity Data Explainer (kinetic hook, year counter, stamps, chips), borrowing a Storyteller 3D map dive over real
 * south-Calgary geography onto the City's Lake Bonavista community boundary (S0), a Civic before/after wipe prairie -> lake
 * (S0b) and a top-down real map with Fish Creek for the "story goes" beat (S3). One drawn lake with a row of houses on its
 * shore is the continuity anchor (S0b, S1, S2, S4). Every on-screen fact maps to the audited claims table
 * (packages/2026-12-03-PM-lake-bonavista-man-made.md, C1-C7; audits/2026-12-03-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.4, 4.4, 5.0, 5.3, 3.2];
const S = M.script([
  { text: 'This Calgary lake used to be prairie.', dur: DURS[0] },
  { text: 'Lake Bonavista is human-made. It was finished in nineteen sixty-eight.', dur: DURS[1] },
  { text: "It was Calgary's first lake community, and Canada's first built around a man-made lake.", dur: DURS[2] },
  { text: 'The story goes it was dug without all the permits, and filled with water from nearby Fish Creek.', dur: DURS[3] },
  { text: 'Did you know? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.1;
const SRC = 'Sources: CREB (2017, 2020) · Avenue Calgary (2022)';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, TEAL = '#2bb3a3', LAKE = '#3d78ad', STRAW = '#c9b26a', ICE = '#7cc4ff';

// C6: the City's community boundary LAKE BONAVISTA (geo pack, data.calgary.ca/d/surr-xmvs); centre of its bounding box
function commCentre() { const g = window.GEO; const it = g && g.communities.items.find(x => x.name === 'LAKE BONAVISTA'); if (!it) return [1414, -11621, 0];
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; it.polys.forEach(p => p.forEach(r => r.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })));
  return [(x0 + x1) / 2, (y0 + y1) / 2, 0]; }
// nearest Fish Creek point to the community centre (geo pack, OSM)
function creekNear(cc) { const r = M.geo.river('Fish Creek'); let best = [cc[0], cc[1] - 1200, 0], bd = 1e18; if (!r) return best;
  r.lines.forEach(l => l.forEach(([x, y]) => { const d = (x - cc[0]) ** 2 + (y - cc[1]) ** 2; if (d < bd) { bd = d; best = [x, y, 0]; } })); return best; }

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.2, `rgba(7,13,24,${a})`); g.addColorStop(.8, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function fitSize(c, s, max, maxW) { c.save(); c.font = M.font(max, 800); const w = c.measureText(s).width; c.restore(); return Math.min(max, Math.floor(max * maxW / w)); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const sizes = lines.map(l => l[1]); const hh = sizes.reduce((a, b) => a + b * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.9)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
// --- drawn scenes (stylised illustration) ---
function skyBand(c, y0, y1, top, bot) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function prairie(c, t) {
  skyBand(c, 0, 1000, '#2c5d93', '#e9c98f'); c.fillStyle = 'rgba(255,240,200,.85)'; c.beginPath(); c.arc(760, 820, 70, 0, 7); c.fill();
  const g = c.createLinearGradient(0, 960, 0, H); g.addColorStop(0, '#b89b52'); g.addColorStop(1, '#6e5a2a'); c.fillStyle = g; c.fillRect(0, 960, W, H - 960);
  const r = M.rng(5); c.lineCap = 'round';
  for (let i = 0; i < 420; i++) { const x = r() * W, y = 980 + Math.pow(r(), .8) * 900, h = 18 + (y - 960) * .07, sway = M.noise(t * 1.3 + x * .01) * h * .5;
    c.strokeStyle = M.css(M.blend('#8a7434', STRAW, r()), .9); c.lineWidth = 2 + (y - 960) * .004; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sway * .4, y - h * .6, x + sway, y - h); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, 958, W, 4);
}
function house(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-40, -34, 80, 34); c.fillStyle = '#3a2f2a';
  c.beginPath(); c.moveTo(-48, -32); c.lineTo(0, -62); c.lineTo(48, -32); c.closePath(); c.fill(); c.fillStyle = '#ffe3a1'; c.fillRect(-26, -24, 14, 12); c.fillRect(12, -24, 14, 12); c.restore(); }
const HC = ['#d8d2c4', '#c9b8a0', '#a9b9c9', '#e0cfa8', '#b7c7b0', '#d4b6a6'];
function lakeScene(c, t, o = {}) {
  skyBand(c, 0, 1000, '#3a78b8', '#cfe2f1');
  const g = c.createLinearGradient(0, 960, 0, H); g.addColorStop(0, '#6f9a62'); g.addColorStop(1, '#3f6a3c'); c.fillStyle = g; c.fillRect(0, 960, W, H - 960);
  for (let i = 0; i < 12; i++) house(c, 50 + i * 90, 990, .95, HC[i % HC.length]);           // far shore row
  const fill = o.fill == null ? 1 : o.fill, ry = 330 * fill;
  c.save(); c.beginPath(); c.ellipse(W / 2, 1290, 520, Math.max(1, ry), 0, 0, 7); const lg = c.createLinearGradient(0, 1000, 0, 1600); lg.addColorStop(0, '#5f9fd6'); lg.addColorStop(1, '#2c5f93'); c.fillStyle = lg; c.fill();
  c.clip(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const yy = 1060 + i * 55 + Math.sin(t * 2 + i) * 6; c.beginPath(); c.moveTo(W / 2 - 300 + (i % 3) * 120, yy); c.lineTo(W / 2 - 160 + (i % 3) * 120 + Math.sin(t + i) * 20, yy); c.stroke(); }
  c.restore();
  if (o.near !== false) for (let i = 0; i < 7; i++) house(c, 110 + i * 145, 1700, 1.5, HC[(i + 3) % HC.length]);       // near shore row
}
// year counter that lands exactly on y1
function yearSlam(c, y0, y1, k, x, y, size = 150) { if (k <= 0) return; const v = k >= 1 ? y1 : Math.round(M.lerp(y0, y1, 1 - Math.pow(1 - k, 3)));
  M.text(c, String(v), x, y, { size, weight: 800, align: 'center', color: '#fff' });
  const s = M.seg(k, .85, 1, 'outBack'); if (s > 0 && s < 1) { c.save(); c.globalAlpha = (1 - s) * .5; M.text(c, String(y1), x, y, { size: size * (1 + .25 * (1 - s)), weight: 800, align: 'center', color: GOLD }); c.restore(); } }
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
function illus(c) { M.source(c, 'illustration', 60, 1460, { size: 20 }); }

window.BUILD = () => { const CC = commCentre(), CR = creekNear(CC);
 return M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.1 s): frame 0 already diving over real south Calgary onto the City's Lake Bonavista boundary (gold); hook from frame 0 (C1, C6)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } });
      M.geo.addBase(w, { buildings: true, roads: true, communities: true, highlightCommunity: 'LAKE BONAVISTA', lineAlpha: .12, hiAlpha: .6 });
      M.pin(w, CC, 'LAKE BONAVISTA', { p: THUMB ? 1 : M.seg(t, .2, .7, 'linear'), size: 50, scale: 1.3 }); M.ping(w, CC, t, { r: 140 });
      const cam = M.camera(M.moves.dive(CC, THUMB ? .8 : M.seg(t, 0, SPLIT + .9, 'outCubic'), { h0: 14000, h1: 2600, back0: 1, back1: 3200, ahead: 250 }), W, H); w.render(c, cam);
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 150, 760, .66);
      M.kinetic(c, 'This lake used to be prairie', t, CX, 270, { t0: -.45, size: 128, maxW: 900, highlight: ['prairie'], every: .09 });
  } },
  // S0b the twist picture: prairie grass swaying, wiped into the lake ringed by houses (C1, C2)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      const p = M.seg(t, .15, .85, 'inOutCubic');
      M.beforeAfter(c, 1 - p, cc => prairie(cc, t), cc => lakeScene(cc, t, { fill: M.seg(t, .3, 1.0, 'outCubic') }), W, H, { accent: GOLD });
      dark(c, 150, 760, .55);
      M.kinetic(c, 'This lake used to be prairie', t + 5, CX, 270, { size: 128, maxW: 900, highlight: ['prairie'] });
      illus(c);
  } },
  // S1 human-made, finished 1968 (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      lakeScene(c, t + 2); dark(c, 220, 900, .72);
      chipIn(c, 'HUMAN-MADE', t, .05, 290, { bg: TEAL, color: '#06101f' });
      const fk = sc[1].speech * .45;
      yearSlam(c, 1900, 1968, M.seg(t, fk, fk + .9, 'linear'), CX, 470);
      chipIn(c, 'FINISHED', t, fk + .7, 680);
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 the firsts (C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      lakeScene(c, t + 5); c.fillStyle = 'rgba(7,13,24,.45)'; c.fillRect(0, 0, W, H);
      const s1 = fitSize(c, "CALGARY'S FIRST", 110, 860), s2 = fitSize(c, 'LAKE COMMUNITY', 110, 860);
      stamp(c, [["CALGARY'S FIRST", s1, GOLD], ['LAKE COMMUNITY', s2, '#fff']], CX, 470, M.seg(t, .1, .4, 'outBack'), { color: GOLD, rot: -.04 });
      const k2 = sc[2].speech * .42, s3 = fitSize(c, "CANADA'S FIRST", 110, 860);
      stamp(c, [["CANADA'S FIRST", s3, TEAL], ['built around', 64, '#fff'], ['a man-made lake', 64, '#fff']], CX, 960, M.seg(t, k2, k2 + .3, 'outBack'), { color: TEAL, rot: .03 });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 the story: top-down real map, Fish Creek glows, water dots flow to the lake community; NOT ALL PERMITS? (C7, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'night', fog: false });
      M.geo.addBase(w, { buildings: false, roads: true, communities: true, highlightCommunity: 'LAKE BONAVISTA', lineAlpha: .1, hiAlpha: .55, colors: { land: '#1d3350', park: '#2f5d3a', water: '#3d78ad', road: '#7d8ba0', motorway: '#a68a4a' } });
      const fc = M.geo.river('Fish Creek'), gk = M.seg(t, .3, 1.6);
      if (fc) fc.lines.forEach(l => w.line(l, { wm: 70, color: ICE, glow: true, p: gk, order: 6, minPx: 4 }));
      const fk = sc[3].speech * .6, flow = M.seg(t, fk - .3, fk + 1.0, 'linear');
      if (flow > 0) { w.line([[CR[0], CR[1]], [CC[0], CC[1]]], { wm: 45, color: ICE, glow: true, p: flow, order: 7, minPx: 5 });
        for (let i = 0; i < 8; i++) { const u = ((t * .6 + i / 8) % 1) * flow; const P = [M.lerp(CR[0], CC[0], u), M.lerp(CR[1], CC[1], u), 0];
          w.at(P, (ctx, sp) => { ctx.fillStyle = M.css('#ffffff', .95); ctx.beginPath(); ctx.arc(sp.x, sp.y, 12, 0, 7); ctx.fill(); }); } }
      M.label(w, CC, 'LAKE BONAVISTA', { size: 44, dy: -60, alpha: 1 });
      M.label(w, CR, 'FISH CREEK', { size: 44, dy: 30, alpha: gk, color: ICE });
      const TG = [CC[0], CC[1] - 1100, 0]; const cam = M.camera(M.moves.dive(TG, M.seg(t, 0, sc[3].sceneDur, 'inOutSine'), { h0: 10500, h1: 9000, back0: 300, back1: 600, ahead: 0 }), W, H); w.render(c, cam);
      dark(c, 200, 700, .6);
      chipIn(c, 'THE STORY GOES…', t, .05, 250, { bg: '#ffffff', color: '#0b1f3a' });
      const pk = sc[3].speech * .25; stamp(c, [['NOT ALL PERMITS?', 84, '#ff6b5e']], CX, 470, M.seg(t, pk, pk + .3, 'outBack'), { color: '#ff6b5e', rot: -.06 });
      M.source(c, MAPC + ' · ' + SRC.replace('Sources: ', ''), 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .28; c.translate(0, 330); lakeScene(c, t, { near: false }); c.restore(); navyBg2(c);
      M.closer(c, 'Did you know? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} }); };
// darkens the top of the closer so the question reads over the faded lake
function navyBg2(c) { const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, 'rgba(11,31,58,1)'); g.addColorStop(.55, 'rgba(11,31,58,.92)'); g.addColorStop(1, 'rgba(11,31,58,.2)'); c.fillStyle = g; c.fillRect(0, 0, W, 1500); }

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, FK = S1 + sc[1].speech * .45, K2 = S2 + sc[2].speech * .42, PK = S3 + sc[3].speech * .25, FL = S3 + sc[3].speech * .6;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .3, sfx: 'whoosh', gain: -13 }, { t: SPLIT + .7, sfx: 'pop', gain: -12 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -11 }, { t: FK, sfx: 'ticks', dur: .9, gain: -14 }, { t: FK + .9, sfx: 'impact', gain: -8 }, { t: FK + .75, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .15, sfx: 'stamp', gain: -7 }, { t: K2, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .1, sfx: 'pop', gain: -11 }, { t: PK, sfx: 'stamp', gain: -7 }, { t: FL - .3, sfx: 'whoosh', gain: -13 }, { t: FL, sfx: 'pop', gain: -12 }, { t: FL + .5, sfx: 'pop', gain: -13 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
 ]; })();
