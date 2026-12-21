/* 2026-12-21 PM fun fact: "This Calgary dome was modelled on an emperor's temple." (Calgary Chinese Cultural Centre)
 * Lead identity Data Explainer (kinetic hook, counter slam, stamps, fast cuts) + Civic real map (the CHINATOWN community from the
 *   City's boundaries, pin on the centre) + Storyteller drawn plates: ONE round blue tiled roof with a gold finial, drawn with the
 *   same silhouette in Calgary and at Beijing's Temple of Heaven (match wipe); the ceiling is the same circle seen from underneath.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-21-PM-chinese-cultural-centre-dome.md, C1-C6).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 6.6, 5.0, 4.6, 2.4];
const S = M.script([
  { text: "This Calgary dome was modelled on an emperor's temple.", dur: DURS[0] },
  { text: "The Chinese Cultural Centre in Chinatown is modelled on Beijing's Temple of Heaven, where emperors prayed for good harvests.", dur: DURS[1] },
  { text: "Its ceiling rises twenty-one metres, and it's painted with five hundred and sixty-one dragons.", dur: DURS[2] },
  { text: "Even its blue roof tiles were made by the company that made the temple's originals.", dur: DURS[3] },
  { text: 'Have you been inside? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: 1.2 });
const sc = S.scenes, SPLIT = 1.4;
const SRC = 'Source: Calgary Chinese Cultural Centre (Cultural Hall) · Wikipedia · Lonely Planet';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, TILE = '#2f6fd0', TILE2 = '#1f4fa0', RED = '#b8322a';
const HOOK = "Modelled on an emperor's temple", HL = ["emperor's", 'temple'];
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
function plateCred(c) { c.fillStyle = 'rgba(7,13,24,.55)'; c.fillRect(0, 1440, W, 70); M.source(c, 'illustration', 60, 1448, { size: 24 }); M.source(c, SRC, 60, 1478, { size: 21 }); }

// ---------- drawn plates ----------
const GY = 1330; // ground line
function sky(c, kind) {
  const s = c.createLinearGradient(0, 0, 0, GY);
  (kind === 'beijing' ? ['#5d8fc9', '#a8cbe8', '#f1e6c8'] : ['#1d2448', '#7a4c78', '#f0a35e']).forEach((x, i) => s.addColorStop(i / 2, x));
  c.fillStyle = s; c.fillRect(-300, -300, W + 600, GY + 320);
}
function towers(c, t) { // generic downtown silhouettes behind the hall (no real building shapes claimed)
  const q = M.rng(5); for (let i = 0; i < 12; i++) { const x = -40 + i * 98 + q() * 30, w = 70 + q() * 50, h = 260 + q() * 420; c.fillStyle = i % 2 ? '#2a2f52' : '#33395f'; c.fillRect(x, GY - 300 - h, w, h + 300);
    const r = M.rng(30 + i); for (let yy = GY - 280 - h; yy < GY - 320; yy += 34) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (r() > .45) { c.fillStyle = `rgba(255,214,140,${.35 + .4 * r()})`; c.fillRect(xx, yy, 9, 14); } }
}
// a tiered round roof; tiers = [[halfWidth, height, eave y], ...] from the bottom up
function roofTier(c, cx, eave, hw, h, tileK = 1) {
  c.save(); c.beginPath(); c.moveTo(cx - hw - 26, eave); c.quadraticCurveTo(cx - hw * .55, eave - h * .35, cx - hw * .28, eave - h); c.lineTo(cx + hw * .28, eave - h); c.quadraticCurveTo(cx + hw * .55, eave - h * .35, cx + hw + 26, eave); c.closePath();
  const g = c.createLinearGradient(cx - hw, 0, cx + hw, 0); g.addColorStop(0, TILE2); g.addColorStop(.45, '#4f8ff0'); g.addColorStop(1, TILE2); c.fillStyle = g; c.fill(); c.clip();
  // tile ribs: vertical curved lines converging upward
  c.strokeStyle = 'rgba(10,30,80,.45)'; c.lineWidth = 3; const n = Math.round(hw / 16);
  for (let i = -n; i <= n; i++) { const xb = cx + (i / n) * (hw + 26), xt = cx + (i / n) * hw * .28; if (Math.abs(i) / n > tileK) continue; c.beginPath(); c.moveTo(xb, eave + 4); c.quadraticCurveTo(M.lerp(xb, xt, .55), eave - h * .4, xt, eave - h); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(cx - hw * .25, eave - h * .55, hw * .12, h * .3, -.4, 0, 7); c.fill();
  c.restore();
  c.fillStyle = GOLD; c.fillRect(cx - hw - 26, eave - 6, (hw + 26) * 2, 10); // gold eave trim
}
function finial(c, cx, top, s = 1) { c.fillStyle = GOLD; c.beginPath(); c.arc(cx, top - 26 * s, 24 * s, 0, 7); c.fill(); c.fillRect(cx - 8 * s, top - 10 * s, 16 * s, 14 * s); c.beginPath(); c.moveTo(cx, top - 92 * s); c.lineTo(cx - 12 * s, top - 46 * s); c.lineTo(cx + 12 * s, top - 46 * s); c.fill(); }
function drum(c, cx, top, bot, hw) { c.fillStyle = '#f3ede0'; c.fillRect(cx - hw, top, hw * 2, bot - top); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(cx + hw * .4, top, hw * .6, bot - top);
  for (let i = -4; i <= 4; i++) { const x = cx + i * hw / 4.6; c.fillStyle = RED; c.fillRect(x - 10, top + 8, 20, bot - top - 8); } c.fillStyle = GOLD; c.fillRect(cx - hw, top, hw * 2, 8); }
function calgaryHall(c, t, o = {}) { // square base + round hall + one big blue roof + gold finial (stylised; labelled illustration)
  const cx = 540; c.fillStyle = '#e9e1cf'; c.fillRect(110, 1140, 860, GY - 1140); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(110, 1140, 860, 18);
  for (let i = 0; i < 11; i++) { c.fillStyle = RED; c.fillRect(140 + i * 78, 1170, 22, GY - 1180); } c.fillStyle = TILE2; c.fillRect(96, 1124, 888, 22); c.fillStyle = GOLD; c.fillRect(96, 1144, 888, 6);
  drum(c, cx, 960, 1124, 250);
  roofTier(c, cx, 966, 300, 330, o.tileK ?? 1);
  finial(c, cx, 636);
}
function temple(c, t) { // the same silhouette as three tiers on a white stone terrace (Temple of Heaven, stylised)
  const cx = 540; c.fillStyle = '#f4f2ec'; [[60, 1250, 960], [130, 1180, 820], [200, 1110, 680]].forEach(([x, y, w]) => { c.fillRect(x, y, w, 70); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x, y + 58, w, 12); c.fillStyle = '#f4f2ec'; });
  c.fillStyle = '#ddd6c8'; c.fillRect(0, GY, W, 10);
  drum(c, cx, 1010, 1110, 210); roofTier(c, cx, 1016, 260, 120);
  drum(c, cx, 860, 900, 170); roofTier(c, cx, 866, 210, 110);
  drum(c, cx, 720, 760, 125); roofTier(c, cx, 726, 160, 190);
  finial(c, cx, 536, .9);
}
function wheat(c, k, t) { if (k <= 0) return; for (let i = 0; i < 22; i++) { const x = 20 + i * 49, h = (150 + (i * 37) % 90) * M.ease.outBack(clamp(k * 1.5 - i * .02)), sw = Math.sin(t * 2 + i) * 6; if (h <= 0) continue;
  c.strokeStyle = '#c99a3c'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, GY + 60); c.quadraticCurveTo(x + sw, GY + 60 - h * .5, x + sw * 2, GY + 60 - h); c.stroke();
  c.fillStyle = '#e8bf5a'; for (let j = 0; j < 6; j++) { c.beginPath(); c.ellipse(x + sw * 2 + (j % 2 ? 9 : -9), GY + 60 - h + 14 + j * 13, 7, 13, j % 2 ? .5 : -.5, 0, 7); c.fill(); } } }
function plate(c, t, kind, o = {}) {
  const z = o.zoom || 1; c.save(); c.translate(540, o.zy || 1000); c.scale(z, z); c.translate(-540, -(o.zy || 1000));
  sky(c, kind);
  if (kind === 'beijing') { c.fillStyle = '#7f9f6a'; c.fillRect(-300, GY - 40, W + 600, 50); }
  else towers(c, t);
  const g = c.createLinearGradient(0, GY, 0, H); (kind === 'beijing' ? ['#d9cfbd', '#a89b84'] : ['#5d5a6e', '#2c2b3a']).forEach((x, i) => g.addColorStop(i, x)); c.fillStyle = g; c.fillRect(-300, GY, W + 600, H - GY + 300);
  if (kind === 'beijing') temple(c, t); else calgaryHall(c, t, o);
  if (o.wheat) wheat(c, o.wheat, t);
  c.restore();
}
function ceiling(c, t, o) { // looking straight up into the round painted ceiling; dragons fill the rings; four central columns
  c.fillStyle = '#0b1530'; c.fillRect(0, 0, W, H); const cx = 540, cy = 1040, rot = t * .06;
  c.save(); c.translate(cx, cy); c.rotate(rot);
  const R = [760, 640, 520, 400, 290, 190, 100]; const COL = ['#1f4fa0', '#2c7a5a', '#b8322a', '#1f4fa0', '#2c7a5a', '#b8322a', '#1f4fa0'];
  R.forEach((r, i) => { c.fillStyle = COL[i]; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 6; c.stroke(); });
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; c.strokeStyle = 'rgba(242,182,50,.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(Math.cos(a) * 100, Math.sin(a) * 100); c.lineTo(Math.cos(a) * 760, Math.sin(a) * 760); c.stroke(); }
  // dragon glyphs (illustration; not a count): gold serpentine curls placed ring by ring
  const n = Math.floor(clamp(o.dragons) * 140); const q = M.rng(9);
  for (let i = 0; i < n; i++) { const ring = i % 5, r = [700, 580, 460, 345, 240][ring], a = (Math.floor(i / 5) / 28) * Math.PI * 2 + ring * .3 + q() * .04;
    c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.rotate(a + Math.PI / 2); const s = [1.1, 1, .85, .7, .55][ring];
    c.strokeStyle = GOLD; c.lineWidth = 6 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(-26 * s, 6 * s); c.bezierCurveTo(-14 * s, -14 * s, -2 * s, 16 * s, 10 * s, -4 * s); c.bezierCurveTo(16 * s, -12 * s, 22 * s, -8 * s, 26 * s, -2 * s); c.stroke();
    c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(28 * s, -2 * s, 6 * s, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.fillStyle = '#ffe08a'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill();
  c.restore();
  // the four central columns supporting the dome, seen from below (foreshortened, rising toward the centre)
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2 + rot; const x0 = cx + Math.cos(a) * 470, y0 = cy + Math.sin(a) * 470, x1 = cx + Math.cos(a) * 330, y1 = cy + Math.sin(a) * 330;
    c.strokeStyle = '#8f1f1a'; c.lineWidth = 62; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 40; c.stroke(); c.strokeStyle = 'rgba(255,240,180,.6)'; c.lineWidth = 10; c.stroke(); }
}
function tilesClose(c, t, k) { // roof edge close-up: rows of blue tiles slide in from the top, one row at a time (cumulative)
  sky(c, 'calgary'); towers(c, t);
  c.save(); c.translate(540, 1200); c.rotate(-.12);
  const rows = 9; for (let r = 0; r < rows; r++) { const kk = M.ease.outCubic(clamp(k * 1.6 - r * .1)); if (kk <= 0) continue; const y = -560 + r * 96 - (1 - kk) * 420;
    c.globalAlpha = clamp(kk * 1.5); for (let i = -9; i <= 9; i++) { const x = i * 64; const g = c.createLinearGradient(x - 28, 0, x + 28, 0); g.addColorStop(0, TILE2); g.addColorStop(.5, '#6aa6ff'); g.addColorStop(1, TILE2); c.fillStyle = g; M.rr(c, x - 28, y, 56, 110, 26); c.fill(); c.fillStyle = 'rgba(8,24,70,.55)'; c.fillRect(x - 30, y + 98, 60, 10); }
    c.globalAlpha = 1; }
  c.fillStyle = GOLD; c.fillRect(-700, 330, 1400, 26); c.fillStyle = RED; c.fillRect(-700, 356, 1400, 400);
  c.restore();
}

// ---------- real map (metres from downtown origin, x east, y north) ----------
const G = window.GEO || { rivers: [], water: [], parks: [], roads: [], communities: { items: [] } };
const COMM = (G.communities || {}).items || [];
const CT = COMM.find(cm => cm.name === 'CHINATOWN');
const CCC = [444, 771]; // the centre (51.0517, -114.0656 → local metres), C2
let CAM = { x: 0, y: 500, z: .1 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1060];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
const CAMS = { start: { x: 0, y: 300, z: .12 }, site: { x: 430, y: 680, z: .62 } };
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.stroke(); }
const ringsOf = pl => (Array.isArray(pl[0][0]) ? pl : [pl]);
function baseMap(c, t, glow) {
  c.fillStyle = '#b9c3b4'; c.fillRect(0, 0, W, H);
  COMM.forEach(cm => (cm.polys || []).forEach(pl => { c.beginPath(); pl.forEach(r => path(c, r, true)); c.fillStyle = cm === CT ? '#f3d27a' : '#ccd4c6'; c.fill('evenodd'); c.lineWidth = 2; c.strokeStyle = 'rgba(11,31,58,.2)'; c.stroke(); }));
  (G.parks || []).forEach(pk => pk.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#9dbb93'; c.fill('evenodd'); }));
  (G.water || []).forEach(wa => wa.polys.forEach(pl => { c.beginPath(); ringsOf(pl).forEach(r => path(c, r, true)); c.fillStyle = '#3d78ad'; c.fill('evenodd'); }));
  (G.rivers || []).filter(r => /Bow River|Elbow River/.test(r.name)).forEach(r => r.lines.forEach(l => line(c, l, { color: '#3d78ad', w: Math.max(6, 70 * CAM.z) })));
  (G.roads || []).forEach(r => r.lines.forEach(l => line(c, l, { color: 'rgba(255,255,255,.8)', w: Math.max(3, 20 * CAM.z) })));
  ((G.buildings_downtown || {}).items || []).forEach(b => { const fp = b.fp || b.footprint || b.poly; if (!fp || !fp.length) return; c.beginPath(); path(c, fp, true); c.fillStyle = 'rgba(70,80,100,.55)'; c.fill(); });
  if (CT) CT.polys.forEach(pl => { c.save(); c.beginPath(); pl.forEach(r => path(c, r, true)); c.shadowColor = 'rgba(242,182,50,.95)'; c.shadowBlur = 30 * glow; c.lineWidth = 9; c.strokeStyle = GOLD; c.stroke(); c.restore(); });
}
function lbl(c, p, s, o = {}) { const [x, y] = P(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 48, weight: 800, align: 'center', color: o.color || '#fff', alpha: o.alpha ?? 1, stroke: 9, strokeColor: '#06101f' }); }
function mapCred(c) { M.text(c, 'N ↑', 985, 790, { size: 42, weight: 800, color: '#fff', stroke: 8, strokeColor: '#06101f' }); c.fillStyle = 'rgba(7,13,24,.72)'; c.fillRect(0, 1436, W, 70); M.source(c, SRC, 60, 1446, { size: 21 }); M.source(c, MAPC, 60, 1474, { size: 21 }); }
function domePin(c, t, k) { if (k <= 0) return; const [x, y] = P(CCC); const yy = y - 120 * (1 - M.ease.outBack(clamp(k)));
  c.save(); c.globalAlpha = clamp(k * 2); const r = 40 + 30 * ((t * 1.3) % 1); c.strokeStyle = `rgba(242,182,50,${.8 * (1 - (t * 1.3) % 1)})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.fillStyle = TILE; c.strokeStyle = '#06101f'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, yy); c.lineTo(x - 30, yy - 50); c.arc(x, yy - 66, 34, Math.PI * .8, Math.PI * .2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.moveTo(x - 20, yy - 62); c.quadraticCurveTo(x, yy - 92, x + 20, yy - 62); c.fill(); c.fillRect(x - 3, yy - 100, 6, 14); c.restore(); }

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK (C1): frame 0, the drawn dome already on screen and pushing in fast; hook + "THIS CALGARY DOME" from frame 0
  { dur: SPLIT, draw: (c, t) => {
      plate(c, t, 'calgary', { zoom: THUMB ? 1.02 : M.lerp(1.3, 1.0, M.seg(t, -.15, SPLIT + .1, 'inOutSine')), zy: THUMB ? 900 : M.lerp(760, 900, M.seg(t, 0, SPLIT, 'linear')) });
      if (THUMB) return;
      dark(c, 130, 720, .72);
      M.kinetic(c, HOOK, t, CX, 220, { t0: -2, size: 124, maxW: 920, highlight: HL });
      M.chip(c, 'THIS CALGARY DOME', CX, 640, { align: 'center', size: 60, bg: '#ffffff', color: '#0b1f3a' });
      plateCred(c);
  } },
  // S0b WHERE (C2): whip to the real map diving onto Chinatown; outline glows; pin on the centre
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      CAM = camLerp(CAMS.start, CAMS.site, M.seg(t, -.2, 1.1, 'outCubic'));
      baseMap(c, t, M.seg(t, 0, .5));
      domePin(c, t, M.seg(t, .25, .7));
      lbl(c, [430, 560], 'CHINATOWN', { size: 64, color: GOLD, alpha: M.seg(t, .3, .6) });
      lbl(c, [-200, 1050], 'BOW RIVER', { size: 40, alpha: M.seg(t, .4, .7) });
      dark(c, 130, 720, .74);
      M.kinetic(c, HOOK, t + 5, CX, 220, { size: 124, maxW: 920, highlight: HL });
      mapCred(c);
  } },
  // S1 WHAT IT'S MODELLED ON (C1, C2, C3): match wipe Calgary dome → Temple of Heaven, wheat rises on "good harvests"
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, wx = M.lerp(-40, W + 60, M.seg(t, sp * .3, sp * .55, 'inOutCubic'));
      plate(c, t, 'beijing', { zoom: M.lerp(1.0, 1.05, M.seg(t, 0, sc[1].sceneDur, 'linear')), wheat: M.seg(t, sp * .68, sp * .95, 'linear') });
      if (wx < W) { c.save(); c.beginPath(); c.rect(wx, 0, W - wx, H); c.clip(); plate(c, t, 'calgary', {}); c.restore(); c.fillStyle = GOLD; c.fillRect(wx - 5, 0, 10, H); }
      dark(c, 130, 640, .74);
      const kc = 1 - M.seg(t, sp * .3, sp * .4);
      if (kc > 0) chipIn(c, 'CALGARY · CHINESE CULTURAL CENTRE', t, .05, CX, 240, { size: 52, bg: '#ffffff', color: '#0b1f3a', alpha: kc });
      chipIn(c, 'BEIJING · TEMPLE OF HEAVEN', t, sp * .45, CX, 240, { size: 58, bg: GOLD, color: '#06101f' });
      stamp(c, [['EMPERORS PRAYED', 92, '#fff'], ['FOR GOOD HARVESTS', 92, GOLD]], CX, 470, M.seg(t, sp * .7, sp * .7 + .3, 'outBack'));
      plateCred(c);
  } },
  // S2 HOW BIG, HOW MANY (C4, C5): look up into the ceiling; height bar to 21 m; dragon counter to 561
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const sp = sc[2].speech;
      ceiling(c, t, { dragons: M.seg(t, sp * .4, sp * .95, 'linear') });
      dark(c, 120, 700, .8);
      // height bar (left), 0 → 21 m
      const hk = M.seg(t, .1, sp * .4, 'outCubic'), top = M.lerp(1240, 760, hk);
      c.fillStyle = 'rgba(7,13,24,.8)'; M.rr(c, 40, 700, 140, 590, 20); c.fill();
      c.fillStyle = GOLD; c.fillRect(96, top, 28, 1240 - top); c.fillStyle = '#fff'; c.fillRect(70, 1240, 80, 8); c.fillRect(70, top - 4, 80, 8);
      if (hk >= 1) M.text(c, '21 m', 110, 712, { size: 48, weight: 800, align: 'center', color: '#fff', stroke: 8, strokeColor: '#06101f' });
      if (t < sp * .42) { M.text(c, 'CEILING HEIGHT', CX, 300, { size: 84, weight: 800, align: 'center', color: '#fff', alpha: M.seg(t, .05, .3) }); M.counter(c, 21, hk, CX, 400, { ease: 'linear', size: 200, slam: true, color: GOLD, accent: GOLD, suffix: ' m', decimals: 0 }); }
      else { M.counter(c, 561, M.seg(t, sp * .42, sp * .88), CX, 230, { size: 220, slam: true, color: '#fff', accent: GOLD });
        M.text(c, 'DRAGONS', CX, 480, { size: 110, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, sp * .42, sp * .5) });
        chipIn(c, '+ 40 PHOENIXES', t, sp * .9, CX, 640, { size: 52, bg: '#ffffff', color: '#0b1f3a' }); }
      plateCred(c);
  } },
  // S3 THE TILES (C6): roof close-up, blue tiles laid row by row; stamp SAME TILE MAKER
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .2 }, draw: (c, t) => {
      const sp = sc[3].speech;
      tilesClose(c, t, M.seg(t, .05, sp * .8, 'linear'));
      dark(c, 130, 720, .7);
      chipIn(c, 'BLUE ROOF TILES · FROM CHINA', t, .1, CX, 230, { size: 54, bg: TILE, color: '#fff' });
      stamp(c, [['SAME TILE MAKER', 104, GOLD], ['AS THE TEMPLE', 84, '#fff']], CX, 470, M.seg(t, sp * .55, sp * .55 + .3, 'outBack'));
      plateCred(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      plate(c, t + 4, 'calgary', { zoom: 1.04, zy: 900 });
      c.fillStyle = 'rgba(8,20,40,.74)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you been inside? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['inside?', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H, { alpha: 1 });
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = i => sc[i].sceneStart, p = i => sc[i].speech;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT - .1, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .3, sfx: 'pop', gain: -11 },
  { t: s(1) - .1, sfx: 'whoosh', gain: -10 }, { t: s(1) + p(1) * .32, sfx: 'whoosh', gain: -12 }, { t: s(1) + p(1) * .45, sfx: 'pop', gain: -11 }, { t: s(1) + p(1) * .7, sfx: 'stamp', gain: -8 },
  { t: s(2) - .1, sfx: 'whoosh', gain: -10 }, { t: s(2) + .1, sfx: 'ticks', dur: p(2) * .3, gain: -15 }, { t: s(2) + p(2) * .4, sfx: 'impact', gain: -8 },
  { t: s(2) + p(2) * .45, sfx: 'ticks', dur: p(2) * .4, gain: -15 }, { t: s(2) + p(2) * .9, sfx: 'impact', gain: -6 }, { t: s(2) + p(2) * .92, sfx: 'pop', gain: -11 },
  { t: s(3) + .05, sfx: 'whoosh', gain: -11 }, { t: s(3) + .15, sfx: 'pop', gain: -11 }, { t: s(3) + p(3) * .3, sfx: 'pop', gain: -13 }, { t: s(3) + p(3) * .55, sfx: 'stamp', gain: -8 },
  { t: s(4) - .1, sfx: 'whoosh', gain: -13 },
 ]; })();
