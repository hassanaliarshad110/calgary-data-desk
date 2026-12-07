/* 2026-12-07 PM fun fact: "Calgary Expo started on half a floor." (2006: half the top floor of the Big Four Building; 2007: BMO Centre)
 * Lead identity Data Explainer (kinetic hook, stamps, counters, fast map camera), with a Storyteller crowd (gold fan dots
 * filling the space) and a Civic-style evidence counter. Continuity anchor: gold = wherever the Expo is (half a floor -> the BMO Centre).
 * Real geography from motion/geo/calgary_base.json (Big Four Building, BMO Centre, Saddledome, Elbow River); north up.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-07-PM-expo-half-a-floor.md, C1-C6, M1, M2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.3, 4.6, 5.6, 7.4, 4.6];
const S = M.script([
  { text: 'Calgary Expo started on half a floor.', dur: DURS[0] },
  { text: 'In two thousand six, it filled half the top floor of the Big Four Building.', dur: DURS[1] },
  { text: 'Only fifty advance tickets sold. Then about three thousand four hundred fans showed up.', dur: DURS[2] },
  { text: 'The next year, it expanded into the BMO Centre. By twenty nineteen, it regularly drew about a hundred thousand fans.', dur: DURS[3] },
  { text: 'Have you been to Calgary Expo? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes;
const MAPSRC = 'Present-day map · Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: CBC News (2019) · Wikipedia';
const GOLD = M.house.gold, WATER = '#4fc3f7', NAVY = '#0a1628';
const HOOK = 'Calgary Expo started on half a floor';

// ---------- helpers ----------
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.18, `rgba(7,13,24,${a})`); g.addColorStop(.82, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function stamp(c, lines, x, y, k, o = {}) {
  if (k <= 0) return; const s = M.lerp(1.8, 1, Math.min(1, k)); c.save(); c.translate(x, y); c.rotate(o.rot ?? -.04); c.scale(s, s); c.globalAlpha = Math.min(1, k * 1.5);
  const hh = lines.reduce((a, l) => a + l[1] * 1.12, 0) + 50; let ww = 0;
  lines.forEach(([t, sz]) => { c.font = M.font(sz, 800); ww = Math.max(ww, c.measureText(t).width); }); ww += 70;
  M.rr(c, -ww / 2, -hh / 2, ww, hh, 22); c.fillStyle = 'rgba(7,13,24,.92)'; c.fill(); c.lineWidth = 9; c.strokeStyle = o.color || GOLD; c.stroke();
  let yy = -hh / 2 + 25; lines.forEach(([t, sz, col]) => { M.text(c, t, 0, yy, { size: sz, weight: 800, align: 'center', color: col || o.color || GOLD, shadow: false }); yy += sz * 1.12; });
  c.restore();
}
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- map: geo metres (x east, y north) -> screen ----------
const G = window.GEO;
const BLD = G.buildings_downtown.items.filter(b => b.fp && b.fp.length > 2).map(b => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; b.fp.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { name: b.name, fp: b.fp, h: b.h || 10, x0, x1, y0, y1 }; });
const BF = BLD.find(b => b.name === 'Big Four Building'), BMO = BLD.find(b => b.name === 'BMO Centre');
const ctr = b => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2];
const BFC = ctr(BF), BMOC = ctr(BMO);
const CAMS = { wide: { x: 700, y: -500, z: .22 }, close: { x: BFC[0] + 20, y: BFC[1] - 10, z: 2.3 }, both: { x: 1090, y: -620, z: .95 } };
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
let CAM = CAMS.close; const Sx = (x, y) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 1000];
function polyPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
function baseMap(c, t) {
  c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
  const vx0 = CAM.x - 600 / CAM.z, vx1 = CAM.x + 600 / CAM.z, vy0 = CAM.y - 1050 / CAM.z, vy1 = CAM.y + 1050 / CAM.z;
  c.fillStyle = '#123a63'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  c.fillStyle = 'rgba(60,110,70,.35)'; (G.parks || []).forEach(p => (p.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  c.strokeStyle = 'rgba(150,180,220,.16)'; c.lineWidth = 2;
  G.communities.items.forEach(cm => (cm.polys || []).forEach(poly => poly.forEach(r => { c.beginPath(); polyPath(c, r); c.stroke(); })));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = WATER; c.globalAlpha = .75; c.lineWidth = Math.max(3, 40 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = 'rgba(200,210,230,.33)'; c.lineWidth = Math.max(2, 14 * CAM.z); c.lineCap = 'round';
  (G.roads || []).forEach(r => lines(c, r.lines || []));
  BLD.forEach(b => { if (b.x1 < vx0 || b.x0 > vx1 || b.y1 < vy0 || b.y0 > vy1) return; c.beginPath(); polyPath(c, b.fp); c.fillStyle = M.blend('#25446e', '#5d82b4', Math.min(1, b.h / 120)); c.fill(); });
}
// gold glow on a building: frac = share of its width (west to east) lit; outline = gold edge
function glow(c, b, t, frac, o = {}) {
  const [xa] = Sx(b.x0, 0), [xb] = Sx(b.x1, 0), cut = M.lerp(xa, xb, frac);
  c.save(); c.beginPath(); polyPath(c, b.fp); c.clip();
  if (frac > 0) { c.fillStyle = GOLD; c.globalAlpha = .85 + .15 * Math.sin(t * 6); c.fillRect(xa - 5, -10, cut - xa + 5, H + 20); }
  c.restore();
  if (o.outline !== false) { c.save(); c.beginPath(); polyPath(c, b.fp); c.lineWidth = o.lw || 6; c.strokeStyle = GOLD; c.globalAlpha = o.oa ?? 1; c.stroke();
    if (frac > 0 && frac < 1) { const [, ya] = Sx(0, b.y1), [, yb] = Sx(0, b.y0); c.setLineDash([14, 10]); c.lineWidth = 4; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(cut, ya); c.lineTo(cut, yb); c.stroke(); }
    c.restore(); }
}
function label(c, s, b, k, dy = 30, o = {}) { if (k <= 0) return; const [x] = Sx((b.x0 + b.x1) / 2, 0), [, y] = Sx(0, b.y0); c.save(); c.globalAlpha = Math.min(1, k); M.chip(c, s, Math.max(230, Math.min(W - 230, x + (o.dx || 0))), y + dy, { align: 'center', size: o.size || 46, bg: '#081428', bgAlpha: .9, color: o.color || '#fff' }); c.restore(); }
// fan dots inside a building footprint (deterministic)
const DOTS = (() => { const r = M.rng(2006), a = []; for (let i = 0; i < 1400; i++) a.push([r(), r(), r() * 6, r()]); return a; })();
function mapFans(c, t, b, n, ta = 0) { const cnt = Math.floor(DOTS.length * n); c.save(); c.beginPath(); polyPath(c, b.fp); c.clip();
  for (let i = 0; i < cnt; i++) { const [u, v, ph] = DOTS[i]; const [x, y] = Sx(M.lerp(b.x0, b.x1, u), M.lerp(b.y0, b.y1, v)); c.fillStyle = i % 7 ? '#fff4d6' : '#ffffff'; c.beginPath(); c.arc(x + Math.sin(t * 3 + ph) * 2, y + Math.cos(t * 4 + ph) * 2, 3.4, 0, 7); c.fill(); }
  c.restore(); }
function mapText(c) { M.text(c, 'N ↑', 960, 700, { size: 40, weight: 800, color: '#fff' }); M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 }); }

// ---------- cutaway (S1-S2): schematic stack of floors, top floor half lit ----------
const BX = 150, BW = 780, FH = 160, NF = 3, BASEY = 1060;   // building box
function cutaway(c, t, k, half, fans, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2b52'); g.addColorStop(1, '#081428'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, BASEY, W, 8);   // ground
  for (let i = 0; i < NF; i++) {      // floors rise in from the ground, bottom first
    const kk = M.seg(k, i * .18, i * .18 + .4, 'outBack'); if (kk <= 0) continue;
    const y = BASEY - (i + 1) * FH, top = i === NF - 1;
    c.save(); c.globalAlpha = Math.min(1, kk); c.translate(0, (1 - Math.min(1, kk)) * 80);
    c.fillStyle = top ? '#1d3a63' : '#22406a'; c.fillRect(BX, y, BW, FH - 10);
    c.strokeStyle = top ? GOLD : 'rgba(255,255,255,.35)'; c.lineWidth = top ? 6 : 3; c.strokeRect(BX, y, BW, FH - 10);
    if (!top) { c.fillStyle = 'rgba(160,190,230,.25)'; for (let w = 0; w < 7; w++) c.fillRect(BX + 40 + w * 106, y + 45, 60, 70); }
    c.restore();
  }
  const ty = BASEY - NF * FH;
  if (half > 0) { // left half of the top floor fills gold, sweeping west to east; dashed line marks the half
    c.save(); c.fillStyle = GOLD; c.globalAlpha = .9; c.fillRect(BX + 3, ty + 3, (BW / 2 - 3) * half, FH - 16); c.restore();
    c.save(); c.setLineDash([16, 12]); c.lineWidth = 5; c.strokeStyle = '#fff'; c.globalAlpha = Math.min(1, half * 2); c.beginPath(); c.moveTo(BX + BW / 2, ty - 20); c.lineTo(BX + BW / 2, ty + FH + 10); c.stroke(); c.restore();
  }
  if (fans > 0) { const n = Math.floor(380 * fans); for (let i = 0; i < n; i++) { const [u, v, ph] = DOTS[i]; c.fillStyle = '#0a1628'; c.beginPath(); c.arc(BX + 20 + u * (BW / 2 - 40) + Math.sin(t * 3 + ph) * 3, ty + 18 + v * (FH - 50) + Math.cos(t * 4 + ph) * 3, 6, 0, 7); c.fill(); } }
  // roof line + name
  if (k > .5) { c.save(); c.globalAlpha = M.seg(k, .5, .8); c.fillStyle = '#081428'; c.fillRect(BX - 20, ty - 34, BW + 40, 24);
    M.text(c, 'BIG FOUR BUILDING', CX, BASEY + 30, { size: 64, weight: 800, align: 'center', color: '#fff' });
    M.text(c, 'STAMPEDE PARK', CX, BASEY + 108, { size: 44, weight: 700, align: 'center', color: '#9fc4ff' }); c.restore(); }
  if (o.labels) { const a = o.labels; if (!o.noTop) M.chip(c, 'TOP FLOOR', BX + BW - 10, ty - 110, { align: 'right', size: 46, bg: '#ffffff', color: '#0b1f3a', alpha: a });
    if (half > .6) M.chip(c, 'HALF', BX + BW / 4, ty + FH / 2 - 37, { align: 'center', size: 50, bg: '#081428', color: GOLD, alpha: M.seg(half, .6, 1) }); }
  if (k > .5) M.text(c, 'SCHEMATIC · NOT TO SCALE', BX, ty - 76, { size: 26, weight: 600, color: '#9fb0c8', alpha: .9, shadow: false });
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 already moving: fast push-in onto Stampede Park, the Big Four Building half lit gold; hook words on screen from frame 0 (C2, M1)
  { dur: sc[0].sceneDur, draw: (c, t) => {
      const k = THUMB ? .9 : M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      CAM = camLerp(CAMS.wide, CAMS.close, k); baseMap(c, t);
      glow(c, BF, t, .5, { lw: 6 });
      label(c, 'BIG FOUR BUILDING', BF, THUMB ? 1 : M.seg(t, .35, .65), 34, { size: 46 });
      if (THUMB) return;
      dark(c, 130, 690, .74);
      M.kinetic(c, HOOK, t, CX, 230, { t0: -2, size: 128, maxW: 900, highlight: ['half', 'a', 'floor'], every: .08 });
      mapText(c);
  } },
  // S1 WHEN/WHERE: 2006; schematic cutaway; top floor lights; its left half fills gold (C1, C2, M2)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech;
      cutaway(c, t, M.seg(t, 0, sp * .45), M.seg(t, sp * .5, sp * .85, 'inOutSine'), 0, { labels: M.seg(t, sp * .4, sp * .55) });
      chipIn(c, '2006 · THE FIRST CALGARY EXPO', t, .05, 290, { size: 54, bg: GOLD, color: '#0b1f3a' });
      M.source(c, SRC, 40, 1500, { size: 22 });
  } },
  // S2 HOW MANY: 50 advance tickets stamp; then fans pour into the half floor and the counter rolls to about 3,400 (C3, C4)
  { dur: sc[2].sceneDur, draw: (c, t) => {
      const sp = sc[2].speech, split = sp * .42;
      cutaway(c, t, 1, 1, M.seg(t, split, sp * .9, 'inOutSine'), { labels: 1, noTop: true });
      stamp(c, [['50', 130, '#fff'], ['ADVANCE TICKETS', 64, GOLD]], CX, 410, M.seg(t, .1, .4, 'outBack') * (1 - M.seg(t, split - .15, split + .1)), { rot: -.05 });
      if (t > split - .1) { const p = M.seg(t, split, sp * .9, 'outCubic');
        chipIn(c, 'FIRST YEAR', t, split + .1, 270, { size: 48, bg: '#ffffff', color: '#0b1f3a' });
        M.counter(c, 3400, p, CX, 370, { size: 130, prefix: '≈ ', suffix: ' FANS', slam: false, color: '#fff' }); }
      M.source(c, SRC, 40, 1500, { size: 22 });
  } },
  // S3 WHAT CHANGED: whip to the map; arc from the Big Four Building to the BMO Centre (2007); then BY 2019 the BMO Centre fills and the counter rolls to about 100,000 (C5, C6, M1)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, mid = sp * .42;
      CAM = camLerp(CAMS.close, CAMS.both, M.seg(t, 0, .9, 'outCubic')); baseMap(c, t);
      glow(c, BF, t, .5, { oa: .8 });
      const arc = M.seg(t, .5, 1.4, 'inOutSine');
      if (arc > 0) { const [ax, ay] = Sx(BFC[0], BFC[1]), [bx, by] = Sx(BMOC[0], BMOC[1]); const mx = (ax + bx) / 2 - 220, my = (ay + by) / 2;
        c.save(); c.strokeStyle = GOLD; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); const N = 40; for (let i = 0; i <= N * arc; i++) { const u = i / N; const x = (1 - u) ** 2 * ax + 2 * (1 - u) * u * mx + u * u * bx, y = (1 - u) ** 2 * ay + 2 * (1 - u) * u * my + u * u * by; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
        if (arc >= 1) { c.fillStyle = GOLD; c.beginPath(); c.arc(bx, by, 16, 0, 7); c.fill(); } c.restore(); }
      const fill = M.seg(t, mid + .3, sp * .95, 'inOutSine');
      if (arc >= 1) glow(c, BMO, t, fill, { lw: 7 });
      if (fill > 0) mapFans(c, t, BMO, fill * .9);
      label(c, 'BIG FOUR', BF, 1, -(BF.y1 - BF.y0) * CAM.z - 70, { size: 38, dx: -150 });
      label(c, 'BMO CENTRE', BMO, M.seg(t, 1.2, 1.5), -250, { size: 48, color: GOLD, dx: 290 });
      dark(c, 150, 690, .7);
      chipIn(c, '2007 → BMO CENTRE', t, .45, 250, { size: 60, bg: GOLD, color: '#0b1f3a' });
      if (t > mid) { const p = M.seg(t, mid + .1, sp * .95, 'outCubic');
        chipIn(c, 'BY 2019, REGULARLY', t, mid, 365, { size: 48, bg: '#ffffff', color: '#0b1f3a' });
        M.counter(c, 100000, p, CX, 470, { size: 116, prefix: '≈ ', suffix: ' FANS', slam: false, color: '#fff' }); }
      M.source(c, SRC + ' · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = CAMS.both; baseMap(c, t); glow(c, BF, t, .5); glow(c, BMO, t, 1); mapFans(c, t, BMO, .9);
      c.fillStyle = 'rgba(8,20,40,.8)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Have you been to Calgary Expo? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 4) M.header(c, window.LOGO, W, H);
  if (info.index < 4) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart; const p1 = sc[1].speech, p2 = sc[2].speech, p3 = sc[3].speech, split = p2 * .42, mid = p3 * .42;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .4, sfx: 'pop', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -10 }, ...[0, 1, 2].map(i => ({ t: S1 + p1 * .45 * (i * .18 + .1), sfx: 'pop', gain: -12 })), { t: S1 + p1 * .5, sfx: 'ticks', dur: p1 * .35, gain: -15 },
  { t: S2 + .15, sfx: 'stamp', gain: -7 }, { t: S2 + split, sfx: 'ticks', dur: p2 * .45, gain: -15 }, { t: S2 + p2 * .9, sfx: 'impact', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .5, sfx: 'pop', gain: -11 }, { t: S3 + 1.4, sfx: 'pop', gain: -10 },
  { t: S3 + mid, sfx: 'pop', gain: -11 }, { t: S3 + mid + .1, sfx: 'ticks', dur: p3 * .5, gain: -15 }, { t: S3 + p3 * .95, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
