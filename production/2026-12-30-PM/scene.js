/* 2026-12-30 PM fun fact: "These Calgary towers are wearing cowboy hats." (Bankers Hall)
 * Lead identity Data Explainer (kinetic hook, stamps, fast cuts) + Civic real map (Bankers Hall's real OpenStreetMap footprint downtown)
 *   + Storyteller drawn plate (the twin towers at dusk, stylised illustration).
 * Continuity anchor: ONE pair of drawn towers with the same crowns (west = gold, east = silver) in S0a, S1, S3, S4; the same hat silhouette.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-30-PM-bankers-hall-cowboy-hats.md, C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.4, 4.6, 3.0, 4.2, 2.6];
const S = M.script([
  { text: 'These Calgary towers are wearing cowboy hats.', dur: DURS[0] },
  { text: 'From far away, the angled tops of Bankers Hall look like a pair of cowboy hats.', dur: DURS[1] },
  { text: "And a white cowboy hat is right on Calgary's flag.", dur: DURS[2] },
  { text: 'The west top is gold and the east top is silver, metals long tied to banking.', dur: DURS[3] },
  { text: 'Did you ever spot the hats? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.3 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Wikipedia · Skyrise Calgary · Everyday Tourist';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, SILVER = '#cfd6df', RED = '#c8102e';
const HOOK = 'Wearing cowboy hats', HL = ['hats'];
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

// ---------- drawn plate: the twin towers at dusk (stylised; labelled illustration) ----------
const GY = 1500;
const TW = [{ x: 210, w: 250, top: 560, col: GOLD, name: 'WEST' }, { x: 560, w: 250, top: 560, col: SILVER, name: 'EAST' }]; // equal height (C6)
function sky(c) { const s = c.createLinearGradient(0, 0, 0, GY); ['#121a3d', '#5d4479', '#e9975a'].forEach((x, i) => s.addColorStop(i / 2, x)); c.fillStyle = s; c.fillRect(-400, -400, W + 800, GY + 420); }
function others(c) { const q = M.rng(11); for (let i = 0; i < 13; i++) { const x = -60 + i * 92 + q() * 26, w = 64 + q() * 46, h = 260 + q() * 420; if (x > 150 && x < 830) { if (q() > .5) continue; }
  c.fillStyle = i % 2 ? '#262b4c' : '#2f355a'; c.fillRect(x, GY - h, w, h);
  const r = M.rng(50 + i); for (let yy = GY - h + 20; yy < GY - 20; yy += 34) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (r() > .5) { c.fillStyle = `rgba(255,214,140,${.3 + .4 * r()})`; c.fillRect(xx, yy, 9, 14); } } }
// a crown: a wide brim-like setback, then an angled peak with a crease (reads as a cowboy hat from far away)
function crownPath(c, x, w, top) { const m = x + w / 2; c.beginPath(); c.moveTo(x - 30, top + 150); c.lineTo(x + w + 30, top + 150);
  c.quadraticCurveTo(x + w + 40, top + 112, x + w + 8, top + 118); c.lineTo(x + w - 30, top + 118);
  c.quadraticCurveTo(x + w - 18, top + 40, x + w - 50, top + 18); c.quadraticCurveTo(x + w * .66, top - 6, m, top + 34); c.quadraticCurveTo(x + w * .34, top - 6, x + 50, top + 18);
  c.quadraticCurveTo(x + 18, top + 40, x + 30, top + 118); c.lineTo(x - 8, top + 118); c.quadraticCurveTo(x - 40, top + 112, x - 30, top + 150); c.closePath(); }
function tower(c, T, t, fill) {
  const { x, w, top } = T; const body = top + 150;
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#24345a'); g.addColorStop(.45, '#5d7aa8'); g.addColorStop(.6, '#8aa6cc'); g.addColorStop(1, '#1d2b4b'); c.fillStyle = g; c.fillRect(x, body, w, GY - body);
  c.strokeStyle = 'rgba(10,20,40,.35)'; c.lineWidth = 2; for (let yy = body + 18; yy < GY; yy += 18) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
  c.strokeStyle = 'rgba(230,240,255,.35)'; c.lineWidth = 4; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(x + k * w / 5, body); c.lineTo(x + k * w / 5, GY); c.stroke(); }
  const r = M.rng(x); for (let yy = body + 30; yy < GY - 20; yy += 36) for (let xx = x + 14; xx < x + w - 14; xx += 26) if (r() > .62) { c.fillStyle = 'rgba(255,220,150,.55)'; c.fillRect(xx, yy, 10, 14); }
  crownPath(c, x, w, top); const cf = fill == null ? 0 : clamp(fill);
  const base = c.createLinearGradient(x, top, x + w, top + 150); base.addColorStop(0, '#596a88'); base.addColorStop(1, '#2d3a57'); c.fillStyle = base; c.fill();
  if (cf > 0) { c.save(); c.globalAlpha = cf; const mg = c.createLinearGradient(x, top, x + w, top + 150); if (T.col === GOLD) { mg.addColorStop(0, '#ffe08a'); mg.addColorStop(.5, GOLD); mg.addColorStop(1, '#a8761c'); } else { mg.addColorStop(0, '#ffffff'); mg.addColorStop(.5, SILVER); mg.addColorStop(1, '#7d8794'); } c.fillStyle = mg; crownPath(c, x, w, top); c.fill();
    const sx = M.lerp(x - 80, x + w + 80, (t * .5) % 1); const sh = c.createLinearGradient(sx - 50, 0, sx + 50, 0); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(.5, 'rgba(255,255,255,.55)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sh; crownPath(c, x, w, top); c.fill(); c.restore(); }
  c.lineWidth = 3; c.strokeStyle = 'rgba(6,16,31,.6)'; crownPath(c, x, w, top); c.stroke();
}
// hat silhouette (same shape every time): brim ellipse + crown with a crease
function hat(c, cx, cy, s, o = {}) { c.save(); c.translate(cx, cy); c.scale(s, s); c.rotate(o.rot || 0);
  c.beginPath(); c.moveTo(-170, 10); c.quadraticCurveTo(-200, -30, -150, -20); c.quadraticCurveTo(0, 30, 150, -20); c.quadraticCurveTo(200, -30, 170, 10); c.quadraticCurveTo(0, 70, -170, 10); c.closePath();
  c.moveTo(-90, -5); c.quadraticCurveTo(-100, -120, -60, -140); c.quadraticCurveTo(-30, -120, 0, -150); c.quadraticCurveTo(30, -120, 60, -140); c.quadraticCurveTo(100, -120, 90, -5); c.quadraticCurveTo(0, 15, -90, -5); c.closePath();
  if (o.fill) { c.fillStyle = o.fill; c.fill(); } if (o.stroke) { c.lineWidth = o.lw || 8; c.strokeStyle = o.stroke; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
  c.restore(); }
function plate(c, t, o = {}) {
  const z = o.zoom || 1, zy = o.zy || 900; c.save(); c.translate(540, zy); c.scale(z, z); c.translate(-540, -zy);
  sky(c); others(c); TW.forEach((T, i) => tower(c, T, t, o.fill ? o.fill[i] : null));
  const g = c.createLinearGradient(0, GY, 0, H); ['#3e3d55', '#1f1e2a'].forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.fillRect(-400, GY, W + 800, H - GY + 400);
  if (o.hats > 0) TW.forEach((T, i) => { const k = clamp(o.hats * 1.4 - i * .3); if (k > 0) hat(c, T.x + T.w / 2, T.top + 100, .95, { stroke: i ? '#ffffff' : GOLD, lw: 9, dash: [26, 16], off: -t * 60, fill: `rgba(255,255,255,${.0 + .12 * k})` }); });
  c.restore();
}

// ---------- real geography (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const BLD = ((G.buildings_downtown || {}).items || []);
const BH = (BLD.find(b => b.name === 'Bankers Hall') || { fp: [[138, 51], [141, 104], [242, 101], [250, 18], [140, 23], [138, 51]] }).fp;
let CAM = { x: 0, y: 400, z: .1 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1060];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { start: { x: 300, y: 900, z: .16 }, site: { x: 195, y: -160, z: .5 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
function baseMap(c, t, glow) {
  c.fillStyle = '#b9c3b4'; c.fillRect(0, 0, W, H);
  ((G.communities || {}).items || []).forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.2)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: '#3d78ad', w: Math.max(6, 70 * CAM.z) })));
  (G.roads || []).forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(255,255,255,.8)', w: Math.max(3, 18 * CAM.z) })));
  BLD.forEach(b => { if (!b.fp || b.name === 'Bankers Hall') return; c.beginPath(); path(c, b.fp, true); c.fillStyle = 'rgba(70,80,100,.5)'; c.fill(); });
  c.save(); c.beginPath(); path(c, BH, true); c.fillStyle = GOLD; c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 40 * glow; c.fill(); c.lineWidth = 5; c.strokeStyle = '#06101f'; c.stroke(); c.restore();
  if (glow > 0) { const [px, py] = P([195, 60]); c.save(); c.globalAlpha = clamp(glow); c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.arc(px, py, 90 + 30 * Math.sin(t * 5), 0, 7); c.stroke(); c.restore(); }
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); }
function north(c, y = 1380) { M.text(c, 'N ↑', 985, y, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); }
function mapCred(c) { c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 70); M.source(c, SRC, 60, 1446, { size: 21 }); M.source(c, MAPC, 60, 1474, { size: 21 }); }

// ---------- S2: waving red-and-white banner with a white hat (illustration, not the official flag) ----------
function banner(c, t, k, hatK, fly) {
  const amp = 26; c.save();
  for (let x = -20; x < W + 20; x += 12) { const y0 = Math.sin(x / 140 + t * 4) * amp; c.fillStyle = '#ffffff'; c.fillRect(x, 0 + y0, 13, 520); c.fillStyle = RED; c.fillRect(x, 520 + y0, 13, 880); c.fillStyle = '#ffffff'; c.fillRect(x, 1400 + y0, 13, 600);
    const sh = .12 * Math.sin(x / 140 + t * 4 + 1.2); c.fillStyle = sh > 0 ? `rgba(255,255,255,${sh})` : `rgba(0,0,0,${-sh})`; c.fillRect(x, 0, 13, H); }
  if (hatK > 0) { const dy = (1 - M.ease.outCubic(clamp(hatK))) * -500; const fx = M.lerp(CX, 1020, fly), fyy = M.lerp(980, 260, fly), fs = M.lerp(1.6, .5, fly);
    hat(c, fx, fyy + dy, fs, { fill: '#ffffff', stroke: '#06101f', lw: 4, rot: fly * .4 }); }
  c.restore();
}
// ---------- S3: gold and silver coins drop into stacks ----------
function coins(c, t, k) { const n = 7; for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const kk = M.seg(k, i / n * .8, i / n * .8 + .2, 'outBounce'); if (kk <= 0) continue;
  const x = s ? 700 : 380, y = 1360 - i * 26 - (1 - kk) * 500; c.save(); c.fillStyle = s ? SILVER : GOLD; c.strokeStyle = s ? '#7d8794' : '#a8761c'; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, 110, 30, 0, 0, 7); c.fill(); c.stroke(); c.restore(); } }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1, C2, C6): frame 0, the drawn twin towers already pushing in; hat outlines pulse on the crowns; hook + chip from frame 0
  { dur: SPLIT, draw: (c, t) => {
      plate(c, t, { zoom: THUMB ? 1.25 : M.lerp(1.5, 1.22, M.seg(t, -.15, SPLIT + .1, 'inOutSine')), zy: THUMB ? -480 : 240, hats: THUMB ? 1 : .6 + .4 * Math.sin(t * 6), fill: [1, 1] });
      if (THUMB) return;
      dark(c, 130, 560, .74);
      M.kinetic(c, HOOK, t, CX, 190, { t0: -2, size: 132, maxW: 920, highlight: HL });
      M.chip(c, 'BANKERS HALL · DOWNTOWN CALGARY', CX, 440, { align: 'center', size: 50, bg: '#ffffff', color: '#0b1f3a' });
      cred(c, 'illustration');
  } },
  // S0b WHERE (C2, C7): whip to the real map diving onto Bankers Hall's real footprint
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = camLerp(CAMS.start, CAMS.site, M.seg(t, -.2, 1.0, 'outCubic'));
      baseMap(c, t, M.seg(t, .2, .7));
      lbl(c, [195, 60], 'BANKERS HALL', { size: 66, color: GOLD, dy: -110, alpha: M.seg(t, .3, .6) });
      lbl(c, [-300, 1010], 'BOW RIVER', { size: 50, dy: 45, alpha: M.seg(t, .4, .7) });
      dark(c, 130, 470, .74);
      M.kinetic(c, HOOK, t + 5, CX, 190, { size: 132, maxW: 920, highlight: HL });
      north(c); mapCred(c);
  } },
  // S1 FROM FAR AWAY (C1): camera pulls back from the towers; crowns traced; hat silhouettes draw over them
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, pb = M.seg(t, 0, sp * .7, 'inOutCubic');
      plate(c, t, { zoom: M.lerp(1.6, .92, pb), zy: 650, hats: M.seg(t, sp * .45, sp * .8), fill: [1, 1] });
      dark(c, 130, 600, .7);
      chipIn(c, 'FROM FAR AWAY', t, .1, CX, 220, { size: 58, bg: GOLD, color: '#06101f' });
      stamp(c, [['A PAIR OF', 84, '#fff'], ['COWBOY HATS', 108, GOLD]], CX, 440, M.seg(t, sp * .75, sp * .75 + .3, 'outBack'));
      cred(c, 'illustration, not to scale');
  } },
  // S2 THE FLAG (C3): a waving red-and-white banner, a white hat drops in, then flies toward the east (silver) crown
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech; banner(c, t, 1, M.seg(t, .15, .65), M.seg(t, sp * .82, sc[2].sceneDur, 'inCubic'));
      dark(c, 130, 600, .55);
      chipIn(c, "CALGARY'S FLAG", t, .05, CX, 220, { size: 58, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['THE WHITE HAT', 104, '#ffffff']], CX, 420, M.seg(t, sp * .45, sp * .45 + .3, 'outBack'), { color: '#ffffff' });
      cred(c, 'illustration, not the official flag');
  } },
  // S3 GOLD AND SILVER (C4, C5): close on the crowns; west fills gold, east silver; coins stack
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech; const fW = M.seg(t, .1, sp * .3), fE = M.seg(t, sp * .3, sp * .55);
      plate(c, t, { zoom: 1.55, zy: 620, fill: [fW, fE], hats: 0 });
      c.fillStyle = 'rgba(7,13,24,.35)'; c.fillRect(0, 1150, W, 400);
      coins(c, t, M.seg(t, sp * .55, sp * .95, 'linear'));
      M.text(c, 'WEST · GOLD', 300, 1060, { size: 54, weight: 800, align: 'center', color: GOLD, alpha: fW, stroke: 9, strokeColor: '#06101f' });
      M.text(c, 'EAST · SILVER', 760, 1060, { size: 54, weight: 800, align: 'center', color: '#ffffff', alpha: fE, stroke: 9, strokeColor: '#06101f' });
      dark(c, 130, 560, .7);
      stamp(c, [['BANKING METALS', 104, GOLD]], CX, 330, M.seg(t, sp * .7, sp * .7 + .3, 'outBack'));
      cred(c, 'illustration, not to scale');
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, { zoom: 1.05, zy: 900, fill: [1, 1], hats: .6 });
      c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Did you ever spot the hats? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['hats?', 'Yes', 'no?'] });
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
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + p(1) * .45, sfx: 'riser', dur: p(1) * .3, gain: -16 }, { t: s(1) + p(1) * .75, sfx: 'stamp', gain: -8 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .4, sfx: 'pop', gain: -11 }, { t: s(2) + p(2) * .45, sfx: 'stamp', gain: -8 }, { t: s(2) + p(2) * .85, sfx: 'whoosh', gain: -12 },
  { t: s(3) + .1, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .32, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .6, sfx: 'pop', gain: -13 }, { t: s(3) + p(3) * .75, sfx: 'pop', gain: -13 }, { t: s(3) + p(3) * .7, sfx: 'stamp', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
