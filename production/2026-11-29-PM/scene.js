/* 2026-11-29 PM fun fact: "This Calgary hotel is named after a man who said part of the prairies was too dry to farm."
 * (Fairmont Palliser / Captain John Palliser / Palliser's Triangle)
 * Lead identity Data Explainer (kinetic hook, year counter, chips, stamp), borrowing a Storyteller map dive over real
 * downtown geography onto the OSM footprint of the Fairmont Palliser Hotel (S0) and a Civic-style schematic map with a
 * cumulative reveal (S3). One stylised brick hotel drawing is the continuity anchor. Every on-screen fact maps to the
 * audited claims table (packages/2026-11-29-PM-palliser-too-dry.md, C1-C10; audits/2026-11-29-PM.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [4.6, 2.2, 4.8, 5.6, 3.4];
const S = M.script([
  { text: 'This Calgary hotel is named after a man who said part of the prairies was too dry to farm.', dur: DURS[0] },
  { text: 'The Palliser opened in nineteen fourteen.', dur: DURS[1] },
  { text: "It's named after Captain John Palliser, who explored the region in the eighteen fifties.", dur: DURS[2] },
  { text: "He reported a dry stretch of the prairies as unsuitable for crops. We still call it Palliser's Triangle.", dur: DURS[3] },
  { text: 'Did you know? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .22 });
const sc = S.scenes, SPLIT = 1.6;
const SRC = 'Sources: Wikipedia (Fairmont Palliser Hotel, John Palliser) · Historic Hotels of America · The Canadian Encyclopedia';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold, WHEAT = '#d9b45a', BRICK = '#9b4a3a', RED = '#ff6b5e', TEAL = '#3fb5a3';
// C7: centre of the OSM footprint "Fairmont Palliser Hotel" in the geo pack (metres from the pack origin)
const HP = [487, -40, 0];

function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, txt, x, y, k, o = {}) {
  if (k <= 0) return; const sz = o.size || 96, s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.05); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  c.font = M.font(sz, 800); const w = c.measureText(txt).width + 70, h = sz * 1.45;
  M.rr(c, -w / 2, -h / 2, w, h, 20); c.fillStyle = o.bg || 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  M.text(c, txt, 0, -sz * .56, { size: sz, weight: 800, align: 'center', color: o.color || GOLD, shadow: false });
  c.restore();
}
// dry prairie ground with cracks that draw in (k 0..1); horizon at y0
function prairie(c, y0, k = 1, seed = 3) {
  const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#c9a253'); g.addColorStop(1, '#7d5c2a'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
  if (k <= 0) return; const r = M.rng(seed); c.save(); c.strokeStyle = 'rgba(60,38,14,.75)'; c.lineCap = 'round';
  for (let i = 0; i < 16; i++) { let x = r() * W, y = y0 + 40 + r() * (H - y0 - 60); const n = 6, p = Math.min(1, k * 1.3 - i * .02); if (p <= 0) continue;
    c.lineWidth = 3 + r() * 4; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < n * p; j++) { x += (r() - .5) * 120; y += (r() - .3) * 50; c.lineTo(x, y); } c.stroke(); }
  c.restore();
}
// stylised brick railway hotel, front view. (x, y) = ground centre; o.lit 0..1 windows lighting floor by floor; o.k rise
function hotel(c, x, y, s, o = {}) {
  const k = o.k == null ? 1 : o.k; if (k <= 0) return; c.save(); c.translate(x, y + (1 - Math.min(1, k)) * 500); c.scale(s, s);
  const floors = 12, fh = 46, wBody = 520, lit = o.lit == null ? 1 : o.lit;
  c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-wBody / 2 - 140, -8, wBody + 280, 16);
  // two wings (the E-plan seen from the street) and the main block
  [[-wBody / 2 - 120, 120, 8], [wBody / 2, 120, 8]].forEach(([wx, ww, nf]) => { c.fillStyle = '#86402f'; c.fillRect(wx, -nf * fh - 70, ww, nf * fh + 70);
    for (let f = 0; f < nf; f++) for (let i = 0; i < 2; i++) { const on = M.seg(lit * floors, f, f + 1) ; c.fillStyle = on > .5 ? '#ffd88a' : '#2a1f22'; c.fillRect(wx + 20 + i * 55, -70 - (f + 1) * fh + 10, 30, 26); } });
  c.fillStyle = BRICK; c.fillRect(-wBody / 2, -floors * fh - 70, wBody, floors * fh + 70);
  c.fillStyle = '#d8c8a8'; c.fillRect(-wBody / 2, -70, wBody, 70); c.fillRect(-wBody / 2 - 10, -floors * fh - 90, wBody + 20, 24);  // stone base and cornice
  for (let f = 0; f < floors; f++) for (let i = 0; i < 7; i++) { const on = M.seg(lit * floors, f, f + 1); c.fillStyle = on > .5 ? '#ffd88a' : '#2a1f22'; c.fillRect(-wBody / 2 + 28 + i * 70, -70 - (f + 1) * fh + 10, 36, 26); }
  c.fillStyle = '#3a2a22'; M.rr(c, -50, -70, 100, 70, 10); c.fill();                                                       // entrance
  c.fillStyle = '#0b1f3a'; M.rr(c, -230, -floors * fh - 200, 460, 92, 12); c.fill(); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke();
  M.text(c, 'PALLISER', 0, -floors * fh - 190, { size: 66, weight: 800, align: 'center', color: '#fff', shadow: false });
  c.restore();
}
// brass compass that spins and settles north
function compass(c, x, y, r, t) {
  c.save(); c.translate(x, y); c.fillStyle = '#b8893a'; c.beginPath(); c.arc(0, 0, r + 18, 0, 7); c.fill(); c.fillStyle = '#f3e7c8'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = '#6b4b1f'; c.lineWidth = 4; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, l = i % 4 ? 14 : 30; c.beginPath(); c.moveTo(Math.sin(a) * (r - l), -Math.cos(a) * (r - l)); c.lineTo(Math.sin(a) * r, -Math.cos(a) * r); c.stroke(); }
  M.text(c, 'N', 0, -r + 36, { size: 44, weight: 800, align: 'center', color: '#6b4b1f', shadow: false });
  const ang = THUMB ? 0 : (1 - M.ease.outCubic(Math.min(1, t / 1.6))) * 5.5 + Math.sin(t * 6) * .06 * (1 - Math.min(1, t / 2));
  c.rotate(ang); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(0, -r + 50); c.lineTo(16, 0); c.lineTo(-16, 0); c.closePath(); c.fill();
  c.fillStyle = '#2b3446'; c.beginPath(); c.moveTo(0, r - 50); c.lineTo(16, 0); c.lineTo(-16, 0); c.closePath(); c.fill();
  c.fillStyle = '#b8893a'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.restore();
}
// schematic prairie map (not to scale): lon/lat -> screen
const MX = lon => 90 + (lon + 116.5) / 18.5 * 900, MY = lat => 1150 - (lat - 48.3) / 6.2 * 640;
// label offsets [dx, dy, align] keep names clear of the province labels and the right-hand 120 px
const TOWNS = [['Calgary', 51.05, -114.07, [22, -72, 'left']], ['Lloydminster', 53.28, -110.0, [22, 14, 'left']], ['Cartwright', 49.1, -99.33, [-22, -58, 'right']], ['Cardston', 49.2, -113.3, [-22, -50, 'right']]];
function prairieMap(c, t, o = {}) {
  const bk = o.borders ?? 1; c.save();
  M.rr(c, 50, 470, 900, 700, 26); c.fillStyle = '#102a4c'; c.fill();
  c.save(); M.rr(c, 50, 470, 900, 700, 26); c.clip();
  c.strokeStyle = 'rgba(223,231,242,.7)'; c.lineWidth = 5; c.setLineDash([16, 12]);
  const line = (pts, p) => { if (p <= 0) return; c.beginPath(); const n = Math.max(2, Math.ceil(pts.length * p)); pts.slice(0, n).forEach(([lo, la], i) => i ? c.lineTo(MX(lo), MY(la)) : c.moveTo(MX(lo), MY(la))); c.stroke(); };
  line([[-117, 49], [-98, 49]], bk);                                        // US border (49th parallel)
  line([[-110, 49], [-110, 54.5]], bk);                                     // Alberta / Saskatchewan
  line([[-101.5, 49], [-101.5, 54.5]], bk);                                 // Saskatchewan / Manitoba
  line([[-114.06, 49], [-115.2, 50.4], [-116.6, 51.6]], bk);                // Alberta / BC (schematic)
  c.setLineDash([]); c.restore();
  M.text(c, 'AB', MX(-113.3), MY(54.3), { size: 54, weight: 800, align: 'center', color: '#9fb6d6' });
  M.text(c, 'SK', MX(-105.5), MY(54.3), { size: 54, weight: 800, align: 'center', color: '#9fb6d6' });
  M.text(c, 'MB', MX(-99.8), MY(54.3), { size: 54, weight: 800, align: 'center', color: '#9fb6d6' });
  M.text(c, 'USA', MX(-106), MY(48.6), { size: 40, weight: 700, align: 'center', color: '#7f93b0' });
  // the dry region: rounded triangle through the four boundary towns (C9), fills in after the towns pop
  const fill = o.fill ?? 1;
  if (fill > 0) { c.save(); c.globalAlpha = .75 * Math.min(1, fill); c.fillStyle = WHEAT; c.beginPath();
    const P = TOWNS.map(([, la, lo]) => [MX(lo), MY(la)]); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= P.length; i++) c.lineTo(P[i % P.length][0], P[i % P.length][1]); c.closePath(); c.fill();
    c.globalAlpha = Math.min(1, fill); c.lineWidth = 6; c.strokeStyle = GOLD; c.stroke(); c.restore();
    if (fill > .4) { c.save(); const r = M.rng(11); c.strokeStyle = 'rgba(80,52,20,.7)'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { let x = MX(-110 + r() * 7), y = MY(49.6 + r() * 2.2); c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 4 * Math.min(1, (fill - .4) * 2); j++) { x += (r() - .5) * 60; y += (r() - .5) * 30; c.lineTo(x, y); } c.stroke(); } c.restore(); } }
  TOWNS.forEach(([n, la, lo, [dx, dy, al]], i) => { const k = o.towns == null ? 1 : M.seg(o.towns, i, i + 1, 'outBack'); if (k <= 0) return;
    const x = MX(lo), y = MY(la), isC = n === 'Calgary', pr = isC ? 1 + .25 * Math.sin(t * 7) * (o.pulse || 0) : 1;
    c.save(); c.fillStyle = isC ? GOLD : '#fff'; c.beginPath(); c.arc(x, y, (isC ? 18 : 12) * Math.min(1, k) * pr, 0, 7); c.fill(); c.restore();
    M.text(c, n, x + dx, y + dy, { size: isC ? 50 : 38, weight: 800, align: al, color: isC ? GOLD : '#fff', alpha: Math.min(1, k) }); });
  if (fill > .5) M.text(c, "PALLISER'S TRIANGLE", MX(-106), MY(50.55), { size: 48, weight: 800, align: 'center', color: '#fff', alpha: M.seg(fill, .5, 1) });
  M.text(c, 'Schematic, not to scale · boundary towns: The Canadian Encyclopedia', 500, 1182, { size: 22, weight: 600, align: 'center', color: '#c9d4e4' });
  c.restore();
}
function yearSlam(c, y0, y1, k, x, y, size = 160) { if (k <= 0) return; const v = k >= 1 ? y1 : Math.round(M.lerp(y0, y1, 1 - Math.pow(1 - k, 3)));
  M.text(c, String(v), x, y, { size, weight: 800, align: 'center', color: '#fff' });
  const s = M.seg(k, .85, 1, 'outBack'); if (s > 0 && s < 1) { c.save(); c.globalAlpha = (1 - s) * .5; M.text(c, String(y1), x, y, { size: size * (1 + .25 * (1 - s)), weight: 800, align: 'center', color: GOLD }); c.restore(); } }
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }
const HOOK = 'Its namesake said part of the prairies was too dry to farm';

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (0-1.6 s): frame 0 already diving over real downtown Calgary onto the Fairmont Palliser footprint; hook from frame 0 (C1, C6, C7)
  { dur: SPLIT, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 9000, far: 52000, max: .4 } }); M.geo.addBase(w, { buildings: true, roads: true });
      M.pin(w, HP, 'FAIRMONT PALLISER', { p: THUMB ? 1 : M.seg(t, .2, .7, 'linear'), size: 50, scale: 1.3 }); M.ping(w, HP, t, { r: 90 });
      const cam = M.camera(M.moves.dive(HP, THUMB ? .78 : M.seg(t, 0, SPLIT + .9, 'outCubic'), { h0: 9000, h1: 1100, back0: 1, back1: 1900, ahead: 120 }), W, H); w.render(c, cam);
      M.source(c, MAPC, 60, 1460, { size: 20 }); M.text(c, 'N ↑', 60, 1400, { size: 32, weight: 700, color: '#fff' });
      if (THUMB) return;
      dark(c, 120, 900, .7);
      M.kinetic(c, HOOK, t, CX, 190, { t0: -.45, size: 120, maxW: 900, highlight: ['too', 'dry'], every: .07 });
  } },
  // S0b the twist picture: the hotel rises in front of a cracking dry prairie; hook text stays (C1, C6)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'push', dur: .35 }, draw: (c, t) => {
      navyBg(c, '#2a3f66', '#c98b4a'); prairie(c, 1250, M.seg(t, .1, 1.6, 'linear'));
      hotel(c, CX, 1420, .55, { k: M.seg(t, 0, .45, 'outCubic'), lit: 1 });
      dark(c, 120, 900, .55);
      M.kinetic(c, HOOK, t + 5, CX, 190, { size: 120, maxW: 900, highlight: ['too', 'dry'] });
      M.chip(c, 'DOWNTOWN CALGARY', CX, 830, { align: 'center', size: 48, alpha: M.seg(t, .6, .9) });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S1 1914: year counter lands; windows light floor by floor; CPR chip (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0e2b52', '#081428');
      chipIn(c, 'OPENED', t, .05);
      yearSlam(c, 1880, 1914, M.seg(t, .1, 1.0, 'linear'), CX, 400);
      hotel(c, CX, 1330, .72, { lit: M.seg(t, .2, 1.8, 'linear') });
      chipIn(c, 'BUILT BY CANADIAN PACIFIC RAILWAY', t, .9, 620, { size: 48, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S2 the name: CAPTAIN JOHN PALLISER, compass settles north, explorer chips (C1, C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#13284a', '#0a1428');
      c.save(); c.globalAlpha = .22; hotel(c, CX, 1700, .45); c.restore();
      compass(c, CX, 1000, 170, t);
      const nk = M.seg(t, .15, .5, 'outBack'); if (nk > 0) { c.save(); c.translate(CX, 360); const z = M.lerp(1.4, 1, Math.min(1, nk)); c.scale(z, z);
        M.text(c, 'CAPTAIN JOHN', 0, -60, { size: 110, weight: 800, align: 'center', color: '#fff', alpha: Math.min(1, nk) });
        M.text(c, 'PALLISER', 0, 60, { size: 110, weight: 800, align: 'center', color: GOLD, alpha: Math.min(1, nk) }); c.restore(); }
      chipIn(c, 'EXPLORER · 1850s', t, sc[2].speech * .6, 620);
      chipIn(c, 'PALLISER EXPEDITION 1857–60', t, sc[2].speech * .6 + .35, 740, { size: 48, bg: '#ffffff' });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S3 the triangle: borders draw, towns pop (Calgary first), dry region fills, stamp (C6, C8, C9)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      const stampAt = sc[3].speech * .42;
      prairieMap(c, t, { borders: M.seg(t, 0, .6, 'outCubic'), towns: M.seg(t, .3, 1.7, 'linear') * 4, fill: M.seg(t, 1.6, stampAt, 'inOutCubic'), pulse: M.seg(t, stampAt, stampAt + .3) });
      stamp(c, 'UNSUITABLE FOR CROPS', CX, 400, M.seg(t, stampAt, stampAt + .3, 'outBack'), { size: 76, rot: -.06, color: RED });
      M.source(c, SRC, 60, 1450, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, draw: (c, t) => {
      navyBg(c, '#0b1f3a', '#081428');
      c.save(); c.globalAlpha = .25; hotel(c, CX, 1780, .38); c.restore();
      M.closer(c, 'Did you know? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, ST = S3 + sc[3].speech * .42;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: SPLIT - .15, sfx: 'whoosh', gain: -11 }, { t: SPLIT + .2, sfx: 'impact', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'ticks', dur: .9, gain: -14 }, { t: S1 + 1.0, sfx: 'impact', gain: -8 }, { t: S1 + .95, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .2, sfx: 'pop', gain: -9 }, { t: S2 + sc[2].speech * .6, sfx: 'pop', gain: -11 }, { t: S2 + sc[2].speech * .6 + .35, sfx: 'pop', gain: -13 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .3, sfx: 'pop', gain: -12 }, { t: S3 + .65, sfx: 'pop', gain: -13 }, { t: S3 + 1.0, sfx: 'pop', gain: -13 }, { t: S3 + 1.35, sfx: 'pop', gain: -13 }, { t: ST, sfx: 'stamp', gain: -7 },
  { t: S4 - .15, sfx: 'whoosh', gain: -12 },
];
