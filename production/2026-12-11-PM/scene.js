/* 2026-12-11 PM fun fact: "This Calgary stadium was built in just one hundred and three days." (McMahon Stadium, 1960)
 * Lead identity Data Explainer (kinetic hook, map dive, stamp, DAY counter, chips) + Storyteller drawn plate (the stadium from a
 * high three-quarter aerial: empty field -> stands rising -> full) + Civic-style evidence map on real City of Calgary geography.
 * Continuity anchor: the same stadium plate (field left-right, stands top and bottom) wherever the stadium appears; north up on the map.
 * Full frame on every scene (PLAYBOOK 0d rule 7): nothing boxed or framed.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-11-PM-mcmahon-stadium-103-days.md, C1-C6, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.6, 3.7, 3.6, 4.2, 5.0];
const S = M.script([
  { text: 'This Calgary stadium was built in just one hundred and three days.', dur: DURS[0] },
  { text: 'A contractor even bet fifteen hundred dollars that it couldn\'t be done.', dur: DURS[1] },
  { text: 'Crews built it in nineteen sixty, and still took Sundays off.', dur: DURS[2] },
  { text: 'That August, the Stampeders played their first game at McMahon Stadium.', dur: DURS[3] },
  { text: 'Could Calgary build a stadium that fast today? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Source: University of Calgary · Calgary Stampeders';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const GOLD = M.house.gold;
const HOOK = 'Built in 103 days';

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

// ---------- the stadium plate (stylised, high three-quarter aerial; u along the field -1..1, v across, h = height) ----------
const PC = { x: 540, y: 1040 };
let PCAM = { s: 1, x: 0, y: 0 };
function proj(u, v, h = 0) { const k = 1 + .2 * v; const x = PC.x + u * 470 * k, y = PC.y + v * 300 - h * 140; return [(x - 540 - PCAM.x) * PCAM.s + 540, (y - 1040 - PCAM.y) * PCAM.s + 1040]; }
function poly(c, pts, fill, stroke, lw = 2) { c.beginPath(); pts.forEach(([u, v, h], i) => { const [x, y] = proj(u, v, h); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw * PCAM.s; c.strokeStyle = stroke; c.stroke(); } }
const NSEC = 9, STAND = [[-.66, -1.3], [.66, 1.3]];   // inner/outer v of the far (north) and near (south) stands
function stadium(c, t, o = {}) {
  // o.build 0..1 (stands rising), o.crowd 0..1, o.crane 0..1, o.light 'day'|'late', o.dim
  c.save();
  // ground to every edge: prairie grass, roads, parking
  const late = o.light === 'late';
  c.fillStyle = late ? '#6f7a45' : '#7d8c4c'; c.fillRect(0, 0, W, H);
  const r = M.rng(5); c.fillStyle = late ? 'rgba(60,66,32,.35)' : 'rgba(70,80,36,.3)';
  for (let i = 0; i < 260; i++) { const u = r() * 6 - 3, v = r() * 8 - 4; const [x, y] = proj(u, v); c.fillRect(x, y, 26 * PCAM.s, 5 * PCAM.s); }
  poly(c, [[-4, 1.65], [4, 1.65], [4, 1.85], [-4, 1.85]], '#8d8f8f');                                   // road south
  poly(c, [[-2.05, -4], [-1.9, -4], [-1.9, 4], [-2.05, 4]], '#8d8f8f');                                  // road west
  poly(c, [[1.55, -2.2], [3.5, -2.2], [3.5, -1.45], [1.55, -1.45]], '#9a9c9a');                          // lot
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2 * PCAM.s; for (let i = 0; i < 9; i++) { const u = 1.6 + i * .21; const a = proj(u, -2.15), b = proj(u, -1.5); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }
  // field
  poly(c, [[-1.02, -.58], [1.02, -.58], [1.02, .58], [-1.02, .58]], late ? '#3a7d43' : '#3f8f4a', '#ffffff', 4);
  for (let i = 0; i <= 10; i++) { const u = -.82 + i * .164; poly(c, [[u - .003, -.58], [u + .003, -.58], [u + .003, .58], [u - .003, .58]], 'rgba(255,255,255,.85)'); }
  poly(c, [[-1.02, -.58], [-.82, -.58], [-.82, .58], [-1.02, .58]], 'rgba(11,31,58,.55)');
  poly(c, [[.82, -.58], [1.02, -.58], [1.02, .58], [.82, .58]], 'rgba(198,40,40,.55)');
  // stands: sections rise in order (far stand first, then near), concrete with navy seat rows
  const bk = o.build ?? 1, ck = o.crowd || 0;
  const SEC = (side, i) => { const k = Math.min(1, Math.max(0, bk * (NSEC * 2) - (side * NSEC + i))); return k; };
  [0, 1].forEach(side => {
    const [vi, vo] = STAND[side], sg = side ? 1 : -1;
    for (let i = 0; i < NSEC; i++) {
      const k = M.ease.outCubic(SEC(side, i)); if (k <= 0) { // stakes on the empty site
        const u0 = -1.1 + i * (2.2 / NSEC); const [x, y] = proj(u0 + .12, (vi + vo) / 2); c.fillStyle = 'rgba(240,230,200,.7)'; c.fillRect(x, y, 6 * PCAM.s, 6 * PCAM.s); continue; }
      const u0 = -1.1 + i * (2.2 / NSEC), u1 = u0 + 2.2 / NSEC - .012, hh = .9 * k;
      // back wall (for the far stand it faces away, draw the top as the outer lip)
      poly(c, [[u0, vo, 0], [u1, vo, 0], [u1, vo, hh], [u0, vo, hh]], side ? '#9fa3aa' : '#b8bcc2');
      poly(c, [[u0, vi, 0], [u1, vi, 0], [u1, vo, hh], [u0, vo, hh]], '#c9ccd1', 'rgba(60,64,72,.6)', 1.5);
      const rows = 9; for (let j = 1; j < rows; j++) { const f = j / rows; if (f > k + .001) break; const v = vi + (vo - vi) * f, h = hh * f;
        poly(c, [[u0 + .01, v, h], [u1 - .01, v, h], [u1 - .01, v + sg * .03, h + .02], [u0 + .01, v + sg * .03, h + .02]], '#1d3f73'); }
      if (ck > 0 && k >= 1) { const rr = M.rng(100 + side * 20 + i); for (let j = 0; j < 46; j++) { const f = .08 + rr() * .86, uu = u0 + .02 + rr() * (u1 - u0 - .04); if (rr() > ck) continue;
        const [x, y] = proj(uu, vi + (vo - vi) * f, hh * f + .03); c.fillStyle = ['#c62828', '#ffffff', '#f2b632', '#e8e1d0'][j % 4]; c.beginPath(); c.arc(x, y, 6 * PCAM.s, 0, 7); c.fill(); } }
    }
  });
  // crane (construction only)
  const cr = o.crane || 0; if (cr > 0) { c.save(); c.globalAlpha = Math.min(1, cr * 2); const base = proj(.7, .9, 0), top = proj(.7, .9, 3.0);
    c.strokeStyle = '#f2b632'; c.lineWidth = 16 * PCAM.s; c.beginPath(); c.moveTo(...base); c.lineTo(...top); c.stroke();
    const ang = Math.PI + .15 + Math.sin(t * .8) * .3, L = 520 * PCAM.s; const jx = top[0] + Math.cos(ang) * L, jy = top[1] + Math.sin(ang) * L * .35;
    c.lineWidth = 11 * PCAM.s; c.beginPath(); c.moveTo(top[0] - Math.cos(ang) * 140 * PCAM.s, top[1] - Math.sin(ang) * 50 * PCAM.s); c.lineTo(jx, jy); c.stroke();
    c.strokeStyle = '#2a2a2a'; c.lineWidth = 3 * PCAM.s; c.beginPath(); c.moveTo(jx * .7 + top[0] * .3, jy * .7 + top[1] * .3); c.lineTo(jx * .7 + top[0] * .3, jy * .7 + top[1] * .3 + 160 * PCAM.s); c.stroke();
    c.fillStyle = '#c9ccd1'; c.fillRect(jx * .7 + top[0] * .3 - 26 * PCAM.s, jy * .7 + top[1] * .3 + 160 * PCAM.s, 52 * PCAM.s, 26 * PCAM.s); c.restore(); }
  c.restore();
  if (late) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,190,110,.22)'); g.addColorStop(1, 'rgba(40,30,80,.12)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  if (o.dim) { c.fillStyle = `rgba(8,20,40,${o.dim})`; c.fillRect(0, 0, W, H); }
}

// ---------- real-geography map (metres, x east, y north) ----------
const G = window.GEO || { boundary: [], communities: { items: [] } };
const OUTER = (G.boundary || []).map(p => p[0]);
const COMMS = ((G.communities || {}).items || []);
const MS = ((G.landmarks || {})['McMahon Stadium'] || { xy: [-3466.0, 2847.2] }).xy;       // M1
let CAM = { x: 0, y: 0, z: .02 };
const P = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 960];
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
function path(c, p) { p.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); }
function lines(c, arr, col, lw) { c.strokeStyle = col; c.lineWidth = lw; (arr || []).forEach(it => (it.lines || it.paths || []).forEach(l => { c.beginPath(); l.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); })); }
function mapScene(c, t, pinK) {
  c.fillStyle = '#4b5a49'; c.fillRect(0, 0, W, H);
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.fillStyle = 'rgba(207,213,204,.95)'; c.fill(); });
  c.strokeStyle = 'rgba(11,31,58,.22)'; c.lineWidth = 1.5; COMMS.forEach(cm => cm.polys.forEach(p => { c.beginPath(); path(c, p[0]); c.stroke(); }));
  OUTER.forEach(r => { c.beginPath(); path(c, r); c.lineWidth = 5; c.strokeStyle = '#0b1f3a'; c.stroke(); });
  if (pinK > 0) { const [x, y] = P(MS); const s = M.lerp(.3, 1.3, Math.min(1, pinK)); c.save(); c.globalAlpha = Math.min(1, pinK * 2);
    c.fillStyle = '#c62828'; c.beginPath(); c.arc(x, y - 40 * s, 26 * s, Math.PI * .85, Math.PI * .15); c.lineTo(x, y); c.closePath(); c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 42 * s, 9 * s, 0, 7); c.fill(); c.restore(); }
  M.text(c, 'N ↑', 860, 1180, { size: 40, weight: 800, color: '#fff', stroke: 6, strokeColor: '#06101f' });
}
const CITY = { x: 0, y: 1500, z: .0175 }, NW = { x: -3466, y: 2600, z: .07 };

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, push-in on the finished stadium; hook words on screen from frame 0 (C1)
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? .4 : M.seg(t, 0, SPLIT, 'outCubic');
      PCAM = { s: M.lerp(1.15, 1.4, k), x: 0, y: 60 }; stadium(c, t, { build: 1, crowd: .6 });
      if (THUMB) return;
      dark(c, 130, 640, .6);
      M.kinetic(c, HOOK, t, CX, 220, { t0: -2, size: 150, maxW: 900, highlight: ['103'], every: .08 });
      M.source(c, 'illustration', 60, 1480, { size: 20 });
  } },
  // S0b WHERE: real map, dive to the northwest, pin McMahon Stadium (C2, M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const d = sc[0].sceneDur - SPLIT;
      CAM = camLerp(CITY, NW, M.seg(t, 0, d * .8, 'inOutCubic'));
      mapScene(c, t, M.seg(t, d * .45, d * .45 + .35, 'outBack'));
      const [px, py] = P(MS); const a = M.seg(t, d * .55, d * .7);
      if (a > 0) M.text(c, 'McMAHON STADIUM', Math.min(W - 330, Math.max(330, px)), py + 40, { size: 64, weight: 800, align: 'center', color: '#fff', stroke: 8, strokeColor: '#06101f', alpha: a });
      dark(c, 130, 640, .6);
      M.kinetic(c, HOOK, t + 5, CX, 220, { size: 150, maxW: 900, highlight: ['103'] });
      chipIn(c, 'NW CALGARY', t, d * .6, CX, 1120, { size: 56, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, MAPC, 60, 1480, { size: 20 });
  } },
  // S1 THE BET: the empty site, crane swinging, stamp (C3)
  { dur: sc[1].sceneDur, trans: { kind: 'zoom', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, k = M.seg(t, 0, sp + .4, 'inOutSine');
      PCAM = { s: M.lerp(1.0, 1.08, k), x: M.lerp(-40, 20, k), y: 40 }; stadium(c, t, { build: 0, crane: 1 });
      dark(c, 130, 760, .62);
      chipIn(c, 'A CONTRACTOR\'S BET', t, .1, CX, 270, { size: 60, bg: '#ffffff', color: '#0b1f3a' });
      stamp(c, [['$1,500 BET', 120, GOLD]], CX, 500, M.seg(t, sp * .35, sp * .35 + .3, 'outBack'));
      chipIn(c, 'THAT IT COULDN\'T BE DONE', t, sp * .6, CX, 640, { size: 56, bg: GOLD, color: '#0b1f3a' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S2 HOW FAST: stands rise while the DAY counter rolls to exactly 103; the Sunday is struck out (C1, C4, C5)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[2].speech, d = sc[2].sceneDur, bk = M.seg(t, .1, d - .15, 'inOutSine');
      PCAM = { s: M.lerp(1.08, 1.0, M.seg(t, 0, d)), x: 0, y: 40 }; stadium(c, t, { build: bk, crane: 1 - bk });
      dark(c, 130, 800, .66);
      M.counter(c, 103, M.seg(t, .1, d - .15, 'linear'), CX, 240, { size: 170, prefix: 'DAY ', ease: 'linear' });
      const lk = M.seg(t, d - .15, d + .2, 'outCubic'); if (lk > 0 && lk < 1) { c.save(); c.globalAlpha = (1 - lk) * .6; c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); c.ellipse(CX, 325, 300 + 120 * lk, 110 + 50 * lk, 0, 0, 7); c.stroke(); c.restore(); }
      const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'], k = M.seg(t, .2, .6);
      days.forEach((dd, i) => { const x = CX - 330 + i * 110, y = 470; c.save(); c.globalAlpha = k * (i === 0 ? .85 : 1);
        M.rr(c, x - 44, y, 88, 88, 14); c.fillStyle = i === 0 ? '#3a4658' : '#ffffff'; c.fill(); M.text(c, dd, x, y + 14, { size: 58, weight: 800, align: 'center', color: i === 0 ? '#c3cad6' : '#0b1f3a', shadow: false }); c.restore(); });
      const sk = M.seg(t, sp * .55, sp * .55 + .25, 'outCubic'); if (sk > 0) { c.save(); c.strokeStyle = '#e53935'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(CX - 330 - 48, 474); c.lineTo(CX - 330 - 48 + 96 * sk, 474 + 80 * sk); c.stroke(); c.restore(); }
      chipIn(c, 'SUNDAYS OFF', t, sp * .55, CX - 120, 600, { size: 54, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, '1960', t, .15, CX + 250, 600, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S3 FIRST GAME: the finished stadium fills with a crowd in late-afternoon light (C6)
  { dur: sc[3].sceneDur, trans: { kind: 'dissolve', dur: .35 }, draw: (c, t) => {
      const sp = sc[3].speech, k = M.seg(t, 0, sc[3].sceneDur, 'inOutSine');
      PCAM = { s: M.lerp(1.0, 1.22, k), x: 0, y: 50 }; stadium(c, t, { build: 1, crowd: M.seg(t, .1, sp * .8), light: 'late' });
      dark(c, 130, 720, .62);
      chipIn(c, 'FIRST GAME', t, .1, CX, 270, { size: 72, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, 'AUG. 15, 1960', t, sp * .25, CX, 420, { size: 64, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'STAMPEDERS', t, sp * .55, CX, 560, { size: 60, bg: '#c62828', color: '#ffffff' });
      M.source(c, 'illustration · ' + SRC, 60, 1480, { size: 20 });
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .3 }, draw: (c, t) => {
      PCAM = { s: 1.22, x: 0, y: 50 }; stadium(c, t, { build: 1, crowd: 1, light: 'late', dim: .8 });
      M.closer(c, 'Could Calgary build a stadium that fast today? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + (sc[0].sceneDur - SPLIT) * .45, sfx: 'pop', gain: -9 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .15, sfx: 'pop', gain: -11 }, { t: S1 + sc[1].speech * .35, sfx: 'stamp', gain: -6 }, { t: S1 + sc[1].speech * .6, sfx: 'pop', gain: -11 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .2, sfx: 'ticks', dur: sc[2].sceneDur - .5, gain: -16 }, { t: S2 + sc[2].speech * .55, sfx: 'pop', gain: -10 }, { t: S2 + sc[2].sceneDur - .15, sfx: 'impact', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -12 }, { t: S3 + .15, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .25, sfx: 'pop', gain: -11 }, { t: S3 + sc[3].speech * .55, sfx: 'pop', gain: -10 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
