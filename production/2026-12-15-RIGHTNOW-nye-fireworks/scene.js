/* 2026-12-15 Calgary Right Now (kind 3, happening that people will run into): the City's free New Year's Eve, Thu Dec 31, 2026.
 * City of Calgary newsroom (Dec 14, 2026) + calgary.ca/NYE: Eau Claire Plaza and Prince's Island Park, free, from 7 p.m.; food trucks, skating
 * (weather dependent), dance party with a live DJ; new kids' countdown at 8 p.m.; midnight fireworks from Prince's Island Park timed to music on
 * CJSW 90.9 FM; CTrain until 4 a.m. Jan 1, 2027, regular fare; free shuttles 9 p.m. Dec 31 to 1:30 a.m. Jan 1.
 * Shareable "plan your night" reel: frame 0 = fireworks over the skyline + DEC 31 + FREE. Engine-drawn fireworks, map, lights; no logos or photos.
 * Full frame edge to edge (0d rule 7). Every on-screen figure maps to the claims table (packages/2026-12-15-RIGHTNOW-nye-fireworks.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 3.6, 3.9, 2.8, 2.9, 2.4];
const S = M.script([
  { text: "Free fireworks over Prince's Island Park this New Year's Eve.", dur: DURS[0] },
  { text: "The party starts at seven, at Eau Claire Plaza and Prince's Island Park.", dur: DURS[1] },
  { text: "Food trucks, skating and a live DJ, plus a kids' countdown at eight.", dur: DURS[2] },
  { text: 'Fireworks at midnight, timed to music on CJSW.', dur: DURS[3] },
  { text: 'Getting home? The CTrain runs until four in the morning.', dur: DURS[4] },
  { text: 'Who are you bringing? Tag them below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.4 });
const sc = S.scenes;
const GOLD = M.house.gold, NAVY = '#0a1628', NIGHT = '#070d1c', PINK = '#ff4f8b', TEAL = '#3ee6c4', ICE = '#9fdcff', RED = '#ff5a5a';
const SRC = 'City of Calgary · New Year\'s Eve 2026 (newsroom, Dec 14, 2026; calgary.ca/NYE)';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const chipIn = (c, s, t, t0, y, o = {}) => { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 54, alpha: Math.min(1, k) }, o)); };

// ---------- night sky, skyline, fireworks (full frame) ----------
function nightSky(c, t, glow = .5) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04081a'); g.addColorStop(.6, '#101b3d'); g.addColorStop(1, '#2a1f45');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rnd = M.rng(21); for (let i = 0; i < 140; i++) { const x = rnd() * W, y = rnd() * H * .7, a = .25 + .5 * Math.abs(Math.sin(t * 1.5 + i)); c.fillStyle = `rgba(255,255,255,${a * .6})`; c.fillRect(x, y, 2, 2); }
  if (glow > 0) { const rg = c.createRadialGradient(CX, 1500, 50, CX, 1500, 900); rg.addColorStop(0, `rgba(255,120,180,${.25 * glow})`); rg.addColorStop(1, 'rgba(255,120,180,0)'); c.fillStyle = rg; c.fillRect(0, 0, W, H); }
}
function skyline(c, t, y0 = 1520) { // downtown silhouette with lit windows, bleeding off both sides
  const B = [[-20, 160, 260], [120, 110, 360], [220, 90, 520], [300, 120, 430], [410, 70, 640], [470, 130, 470], [590, 80, 560], [660, 120, 380], [770, 90, 700], [850, 140, 450], [980, 120, 330]];
  B.forEach(([x, w, h], i) => { c.fillStyle = '#0b1226'; c.fillRect(x, y0 - h, w, h + H); const rnd = M.rng(30 + i);
    for (let yy = y0 - h + 20; yy < y0; yy += 34) for (let xx = x + 12; xx < x + w - 12; xx += 26) if (rnd() > .45) { c.fillStyle = `rgba(255,214,120,${.35 + .4 * rnd()})`; c.fillRect(xx, yy, 10, 14); } });
  // the Bow in front of the towers, reflecting the lights and bursts (no dark band: 0d rule 7)
  const g = c.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#1b2a5c'); g.addColorStop(1, '#2c1d55'); c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
  const rr = M.rng(77); for (let i = 0; i < 60; i++) { const x = rr() * W, y = y0 + 20 + rr() * (H - y0 - 20), w = 30 + rr() * 120, a = .15 + .35 * Math.abs(Math.sin(t * 2 + i));
    c.fillStyle = [`rgba(255,214,120,${a})`, `rgba(255,79,139,${a})`, `rgba(62,230,196,${a})`][i % 3]; c.fillRect(x, y, w, 4); }
}
function burst(c, t, x, y, t0, o = {}) { // one firework: rising trail, then a ring of sparks that fall and fade
  const dt = t - t0; if (dt < 0) return; const rise = o.rise ?? .45, life = o.life ?? 1.8, col = o.color || GOLD, n = o.n || 46, R = o.r || 260;
  c.save(); c.lineCap = 'round';
  if (dt < rise) { const k = dt / rise, yy = M.lerp(o.from ?? 1600, y, 1 - Math.pow(1 - k, 2)); c.strokeStyle = 'rgba(255,230,180,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, yy + 60); c.lineTo(x, yy); c.stroke(); c.restore(); return; }
  const k = (dt - rise) / life; if (k > 1) { c.restore(); return; }
  const r = R * (1 - Math.pow(1 - Math.min(1, k * 1.6), 3)), fall = 160 * k * k, a = 1 - k;
  const flash = Math.max(0, 1 - k * 6); if (flash > 0) { const fg = c.createRadialGradient(x, y, 0, x, y, R * 1.6); fg.addColorStop(0, `rgba(255,255,255,${.5 * flash})`); fg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = fg; c.fillRect(0, 0, W, H); }
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2, px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r + fall, tx = x + Math.cos(ang) * r * .72, ty = y + Math.sin(ang) * r * .72 + fall * .8;
    c.strokeStyle = col; c.globalAlpha = a; c.lineWidth = 4; c.beginPath(); c.moveTo(tx, ty); c.lineTo(px, py); c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 3.5, 0, 7); c.fill(); }
  c.restore();
}
function show(c, t, scale = 1, seed = 0) { // a looping set of bursts across the sky
  const P = [[300, 620, 0, GOLD], [760, 520, .35, PINK], [520, 800, .7, TEAL], [200, 900, 1.05, RED], [880, 860, 1.4, GOLD], [600, 480, 1.75, '#b58cff']];
  const per = 2.2; P.forEach(([x, y, d, col], i) => { const tt = (t + seed) % per; burst(c, tt + (Math.floor((t + seed) / per) > 0 ? 0 : 0), x, y, d * .9, { color: col, r: 230 * scale, life: 1.5 }); burst(c, (t + seed + per / 2) % per, W - x, y + 120, d * .9, { color: col, r: 180 * scale, life: 1.4, n: 36 }); });
}
function stringLights(c, t, y, sag = 90, n = 22) {
  c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath();
  for (let i = 0; i <= 40; i++) { const x = -40 + i * (W + 80) / 40, yy = y + Math.sin(i / 40 * Math.PI) * sag; i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke();
  const cols = [GOLD, PINK, TEAL, '#fff'];
  for (let i = 0; i < n; i++) { const f = (i + .5) / n, x = -40 + f * (W + 80), yy = y + Math.sin(f * Math.PI) * sag + 14, a = .55 + .45 * Math.sin(t * 4 + i * 1.7);
    const g = c.createRadialGradient(x, yy, 0, x, yy, 34); g.addColorStop(0, cols[i % 4]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = g; c.beginPath(); c.arc(x, yy, 34, 0, 7); c.fill(); }
  c.restore();
}

// ---------- map: real city geography; north up; full bleed ----------
const G = window.GEO;
let CAM = { x: 0, y: 0, z: .05 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function ringPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
const PIP = (G.parks || []).find(p => /Prince/.test(p.name)), EAU = M.geo.xy(51.0531, -114.0698);
function baseMap(c, t, o = {}) {
  c.fillStyle = NIGHT; c.fillRect(0, 0, W, H);
  c.save(); c.beginPath(); (G.boundary[0] || []).forEach(r => ringPath(c, r)); c.fillStyle = '#121d38'; c.fill('evenodd'); c.lineWidth = 4; c.strokeStyle = 'rgba(159,220,255,.35)'; c.stroke(); c.restore();
  c.fillStyle = '#1f3d66'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => ringPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#3f8fd6'; c.globalAlpha = .85; c.lineWidth = Math.max(3, 60 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = 'rgba(220,230,250,.28)'; c.lineWidth = Math.max(2, 30 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || []));
  if (o.park && PIP) { c.save(); c.globalAlpha = o.park; c.fillStyle = GOLD; (PIP.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => ringPath(c, r)); c.fill('evenodd'); }); c.restore(); }
  M.text(c, 'N ↑', 960, 480, { size: 40, weight: 800, color: '#fff' });
}
function pin(c, t, xy, k, col = GOLD) { if (k <= 0) return; const [px, py] = Sx(xy[0], xy[1]); const r = (t * .9) % 1;
  c.save(); c.globalAlpha = (1 - r) * .7; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(px, py, 26 + r * 160, 0, 7); c.stroke(); c.restore();
  c.save(); c.globalAlpha = Math.min(1, k); const dy = (1 - Math.min(1, k)) * -90; c.fillStyle = col; c.beginPath(); c.arc(px, py - 100 + dy, 28, 0, 7); c.fill(); c.fillRect(px - 5, py - 92 + dy, 10, 92); c.restore(); }
function ctrain(c, t, k) { // every CTrain line lit, with trains running
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  (G.lrt || []).forEach((l, li) => { c.strokeStyle = li % 2 ? RED : '#4fc3f7'; c.globalAlpha = .9 * k; c.lineWidth = 9; c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke();
    if (l.length > 2) for (let q = 0; q < 2; q++) { const f = (((t * .08 + q * .5 + li * .17) % 1) + 1) % 1 * (l.length - 1), i = Math.floor(f), A = l[i], B = l[Math.min(l.length - 1, i + 1)], u = f - i; const [x, y] = Sx(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u);
      c.globalAlpha = k; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); } });
  c.restore();
}

const L2 = sc[2].sceneDur, D2 = [L2 * .55, L2 * .45];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): fireworks already bursting over the skyline; DEC 31 slams in; FREE stamp; hook words punch (C1, C2, C5)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightSky(c, t); show(c, THUMB ? 1.15 : t + .8, 1.05); skyline(c, t);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.12, 1, k);
      c.save(); c.translate(CX, THUMB ? 900 : 880); c.scale(s, s); M.text(c, 'DEC 31', 0, 0, { size: 230, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 10, strokeColor: '#3a0f2a' }); c.restore();
      const st = THUMB ? 1 : M.seg(t, .25, .5, 'outBack'); if (st > 0) { c.save(); c.translate(CX + 300, THUMB ? 1060 : 1040); c.rotate(-.12); c.scale(M.lerp(1.6, 1, Math.min(1, st)), M.lerp(1.6, 1, Math.min(1, st))); M.chip(c, 'FREE', 0, 0, { align: 'center', size: 76, bg: PINK, color: '#fff' }); c.restore(); }
      M.kinetic(c, 'Send this to your NYE crew', THUMB ? 9 : t, CX, 300, { t0: -.12, size: 120, maxW: 920, every: .09, highlight: ['nye', 'crew'], accent: GOLD });
      if (!THUMB) chipIn(c, "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK", t, .45, 1160, { size: 44, bg: NAVY, color: '#fff' });
      if (!THUMB && t > .6) M.source(c, SRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S1 WHERE + WHEN: push-in to Prince's Island Park (lit gold) and Eau Claire Plaza; 7 PM (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const d = sc[1].sceneDur, p = M.seg(t, 0, d * .8, 'outCubic'); CAM = { x: M.lerp(0, 250, p), y: M.lerp(0, 1100, p), z: Math.exp(M.lerp(Math.log(.05), Math.log(.62), p)) };
      baseMap(c, t, { park: .25 + .55 * M.seg(t, .4, 1.2) }); pin(c, t, EAU, M.seg(t, .9, 1.25, 'outBack'), PINK);
      chipIn(c, 'THU DEC 31 · 7 PM', t, .05, 300, { size: 64, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, "PRINCE'S ISLAND PARK", t, .8, 520, { size: 50, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, 'EAU CLAIRE PLAZA', t, 1.1, 1120, { size: 50, bg: PINK, color: '#fff' });
      chipIn(c, 'FREE', t, .3, 420, { size: 44, bg: '#fff', color: '#0b1f3a' });
      M.source(c, SRC + ' · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2 WHAT'S ON: string lights; FOOD TRUCKS / SKATING / LIVE DJ punch in (C4)
  { dur: D2[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightSky(c, t, .8); stringLights(c, t, 420); stringLights(c, t + 1, 1240, 70, 18);
      [['FOOD TRUCKS', GOLD, .05], ['SKATING', ICE, .4], ['LIVE DJ', PINK, .75]].forEach(([w, col, t0], i) => { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k <= 0) return;
        c.save(); c.translate(CX, 720 + i * 190); c.scale(M.lerp(1.3, 1, Math.min(1, k)), M.lerp(1.3, 1, Math.min(1, k))); M.text(c, w, 0, 0, { size: 124, weight: 900, align: 'center', base: 'middle', color: col, alpha: Math.min(1, k * 2), stroke: 6, strokeColor: '#05081a' }); c.restore(); });
      chipIn(c, 'SKATING: WEATHER PERMITTING', t, .7, 300, { size: 40, bg: '#fff', color: '#0b1f3a' });
      M.source(c, SRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S3 KIDS: 8 PM kids' countdown; 3-2-1 ticks behind (C5)
  { dur: D2[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      nightSky(c, t, 1); stringLights(c, t, 360, 60, 16);
      const n = 3 - Math.min(2, Math.floor(t / Math.max(.4, D2[1] / 3.2))); c.save(); c.globalAlpha = .16; M.text(c, String(n), CX, 980, { size: 900, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false }); c.restore();
      const k = M.seg(t, 0, .35, 'outBack'); c.save(); c.translate(CX, 800); c.scale(M.lerp(1.25, 1, k), M.lerp(1.25, 1, k)); M.text(c, '8 PM', 0, 0, { size: 280, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 8, strokeColor: '#05081a' }); c.restore();
      M.text(c, "KIDS' COUNTDOWN", CX, 1010, { size: 92, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, 'NEW THIS YEAR', t, .35, 300, { size: 50, bg: PINK, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S4 MIDNIGHT: the big show over the skyline; 12:00; CJSW 90.9 FM with radio waves (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightSky(c, t, 1); show(c, t + .3, 1.25, .5); skyline(c, t);
      const k = M.seg(t, 0, .3, 'outBack'); c.save(); c.translate(CX, 1060); c.scale(M.lerp(1.2, 1, k), M.lerp(1.2, 1, k)); M.text(c, 'MIDNIGHT', 0, 0, { size: 150, weight: 900, align: 'center', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#3a0f2a' }); c.restore();
      const a = M.seg(t, .4, .7); c.save(); c.globalAlpha = a; for (let i = 0; i < 3; i++) { const r = 40 + ((t * 120 + i * 50) % 150); c.strokeStyle = `rgba(62,230,196,${1 - r / 190})`; c.lineWidth = 6; c.beginPath(); c.arc(CX - 250, 1220, r, -0.9, 0.9); c.stroke(); } c.restore();
      chipIn(c, 'MUSIC ON CJSW 90.9 FM', t, .45, 1200, { size: 52, bg: TEAL, color: '#05081a' });
      chipIn(c, "LAUNCHED FROM PRINCE'S ISLAND PARK", t, .15, 300, { size: 44, bg: NAVY, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S5 GETTING HOME: every CTrain line lit, trains running; 4 AM; regular fare; free shuttles (C7, C8)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      CAM = { x: 0, y: 500, z: .05 }; baseMap(c, t, { park: .8 }); ctrain(c, t, M.seg(t, 0, .6));
      c.fillStyle = 'rgba(5,8,26,.35)'; c.fillRect(0, 0, W, H);
      const k = M.seg(t, .15, .45, 'outBack'); c.save(); c.translate(CX, 760); c.scale(M.lerp(1.25, 1, k), M.lerp(1.25, 1, k)); M.text(c, '4 AM', 0, 0, { size: 270, weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: Math.min(1, k * 2), stroke: 8, strokeColor: '#05081a' }); c.restore();
      chipIn(c, 'CTRAIN · JAN 1 · REGULAR FARE', t, .3, 960, { size: 50, bg: '#4fc3f7', color: '#05081a' });
      chipIn(c, 'FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM', t, .55, 1080, { size: 42, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, 'GETTING HOME', t, .05, 300, { size: 54, bg: '#fff', color: '#0b1f3a' });
      M.source(c, SRC + ' · ' + MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S6 QUESTION / SHARE: fireworks keep going; no end card (under 2:00); hold ~1.6 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      nightSky(c, t, .6); show(c, t + 1.1, .9, 1.1); skyline(c, t, 1640); c.fillStyle = 'rgba(5,8,26,.5)'; c.fillRect(0, 0, W, H);
      const p = M.seg(t, 0, sc[5].sceneDur, 'linear'); M.kinetic(c, 'Who are you bringing?', p * 3, CX, 560, { size: 110, maxW: 900, every: .06, highlight: ['bringing?', 'bringing'], accent: GOLD });
      M.text(c, 'Tag them below 👇', CX, 900, { size: 80, weight: 900, align: 'center', color: PINK, alpha: M.seg(p, .15, .4) });
      M.text(c, 'Drop your thoughts below 👇', CX, 1180, { size: 48, weight: 700, align: 'center', color: GOLD, alpha: M.seg(p, .25, .5) });
      M.text(c, 'calgaryinsight.ca', CX, 1290, { size: 36, weight: 600, align: 'center', color: '#fff', alpha: M.seg(p, .3, .55) * .9 });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'boom', gain: -6 }, { t: .3, sfx: 'stamp', gain: -9 }, { t: .9, sfx: 'boom', gain: -13 }, { t: 1.8, sfx: 'boom', gain: -14 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + 1.0, sfx: 'ping', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .1, sfx: 'pop', gain: -10 }, { t: st[2] + .45, sfx: 'pop', gain: -10 }, { t: st[2] + .8, sfx: 'pop', gain: -10 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .05, sfx: 'impact', gain: -7 }, { t: st[3] + .2, sfx: 'ticks', dur: .9, gain: -15 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -9 }, { t: st[4] + .05, sfx: 'boom', gain: -5 }, { t: st[4] + .8, sfx: 'boom', gain: -10 }, { t: st[4] + 1.6, sfx: 'boom', gain: -11 }, { t: st[4], sfx: 'crowd_murmur', dur: sc[3].sceneDur, gain: -22 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .2, sfx: 'impact', gain: -8 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -12 }, { t: st[6] + .4, sfx: 'boom', gain: -14 },
 ]; })();
