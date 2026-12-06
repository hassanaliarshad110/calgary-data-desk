/* 2026-12-06 PM fun fact: "Hockey fans gave this Calgary street a new name." (17 Avenue SW became the Red Mile in 2004)
 * Lead identity Data Explainer (kinetic hook, stamps, chips, fast map camera), borrowing a Civic evidence ladder (S3)
 * and Storyteller warmth in the crowd (S1-S2: small red figures flowing onto the street until it turns red).
 * Continuity anchor: the street line itself (grey, then red, then red again at "the name stuck"); north always up.
 * Real geography from motion/geo/calgary_base.json (buildings, rivers, Saddledome); the street line is schematic.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-06-PM-red-mile.md, C1-C7, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.6, 6.0, 5.0, 4.6, 4.6];
const S = M.script([
  { text: 'Hockey fans gave this Calgary street a new name.', dur: DURS[0] },
  { text: 'In two thousand four, the Flames knocked out Vancouver, and fans poured onto Seventeenth Avenue Southwest.', dur: DURS[1] },
  { text: 'A sea of red jerseys, tens of thousands strong. They called it the Red Mile.', dur: DURS[2] },
  { text: 'The Flames came one win short of the Stanley Cup. But the name stuck.', dur: DURS[3] },
  { text: 'Were you on the Red Mile? Yes or no? Drop your thoughts below.', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes;
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data · street line schematic';
const SRC = 'Sources: Global News · CBC News · Wikipedia';
const GOLD = M.house.gold, RED = '#e0322d', RGLOW = '#ff6b5e', WATER = '#4fc3f7';
const HOOK = 'Fans gave this street a new name';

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
function chipIn(c, s, t, t0, y = 300, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- map: geo metres (x east, y north) -> screen; camera = {x, y, z (px per metre)} ----------
const G = window.GEO;
const STREET_Y = -759, STREET_X0 = -2420, STREET_X1 = 690;   // schematic 17 Avenue SW (City community boundary line south of the Beltline)
const SADDLE = G.landmarks['Scotiabank Saddledome'].xy;
const CAMS = { wide: { x: -650, y: -250, z: .17 }, st: { x: -850, y: -640, z: .33 }, close: { x: -700, y: -720, z: .42 } };
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
let CAM = CAMS.st; const Sx = (x, y) => [(x - CAM.x) * CAM.z + 540, (CAM.y - y) * CAM.z + 980];
// buildings near the centre, kept once (cull by bbox)
const BLD = G.buildings_downtown.items.filter(b => b.fp && b.fp.length > 2).map(b => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; b.fp.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { fp: b.fp, h: b.h || 10, x0, x1, y0, y1, sd: b.name === 'Scotiabank Saddledome' }; });
function polyPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function baseMap(c, t, o = {}) {
  c.fillStyle = '#0a1628'; c.fillRect(0, 0, W, H);
  const vx0 = CAM.x - 560 / CAM.z, vx1 = CAM.x + 560 / CAM.z, vy0 = CAM.y - 1000 / CAM.z, vy1 = CAM.y + 1000 / CAM.z;
  // water areas
  c.fillStyle = '#123a63'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  // parks (faint)
  c.fillStyle = 'rgba(60,110,70,.35)'; (G.parks || []).forEach(p => (p.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  // community boundaries as a faint street grid
  c.strokeStyle = 'rgba(150,180,220,.18)'; c.lineWidth = 2;
  G.communities.items.forEach(cm => (cm.polys || []).forEach(poly => poly.forEach(r => { c.beginPath(); polyPath(c, r); c.stroke(); })));
  // rivers
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; (r.lines || []).forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.strokeStyle = WATER; c.globalAlpha = .75; c.lineWidth = Math.max(3, 40 * CAM.z); c.lineCap = 'round'; c.stroke(); c.globalAlpha = 1; }); });
  // major roads
  c.strokeStyle = 'rgba(200,210,230,.35)'; c.lineWidth = Math.max(2, 14 * CAM.z);
  (G.roads || []).forEach(r => (r.lines || []).forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }));
  // buildings: roofs, taller = lighter
  BLD.forEach(b => { if (b.x1 < vx0 || b.x0 > vx1 || b.y1 < vy0 || b.y0 > vy1) return; c.beginPath(); polyPath(c, b.fp);
    c.fillStyle = b.sd ? '#3b5f8f' : M.blend('#25446e', '#5d82b4', Math.min(1, b.h / 120)); c.fill(); });
  // Saddledome pin
  const [sx, sy] = Sx(SADDLE[0], SADDLE[1]); if (o.saddle !== false) { c.fillStyle = GOLD; c.beginPath(); c.arc(sx, sy, 12, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = '#081428'; c.stroke();
    if (sx < W - 230 && sx > 230) M.text(c, 'SADDLEDOME', sx, sy + 26, { size: 40, weight: 800, align: 'center', color: '#fff', alpha: o.saddleA ?? 1 }); }
}
// the street: grey line, then red band with glow (k 0..1)
function street(c, t, red, o = {}) {
  const [x0, y] = Sx(STREET_X0, STREET_Y), [x1] = Sx(STREET_X1, STREET_Y);
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(230,236,248,.9)'; c.lineWidth = 12; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
  if (red > 0) { const pulse = .75 + .25 * Math.sin(t * 7);
    c.save(); c.globalAlpha = red; c.strokeStyle = 'rgba(255,107,94,.35)'; c.lineWidth = 64 * pulse; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
    c.strokeStyle = RED; c.lineWidth = 26; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.restore(); }
  if (o.q) { const k = o.q; c.save(); c.globalAlpha = k; M.text(c, '?', x1 - 60, y - 140, { size: 120, weight: 900, align: 'center', color: GOLD }); c.restore(); }
}
function streetLabel(c, txt, k, col = '#fff', size = 60) { if (k <= 0) return; const [x0, y] = Sx(STREET_X0, STREET_Y), [x1] = Sx(STREET_X1, STREET_Y);
  const cx = Math.max(160, Math.min(W - 200, (x0 + x1) / 2)); c.save(); c.globalAlpha = Math.min(1, k); M.chip(c, txt, cx, y + 70, { align: 'center', size, bg: '#081428', bgAlpha: .9, color: col }); c.restore(); }
// fans: deterministic particles flowing from side streets onto the street, then spreading along it
const FANS = (() => { const r = M.rng(2004), a = []; for (let i = 0; i < 1100; i++) { const side = r() < .5 ? 1 : -1; const xs = STREET_X0 + 150 + Math.floor(r() * 16) * ((STREET_X1 - STREET_X0 - 300) / 15);
  a.push({ xs: xs + (r() - .5) * 30, y0: STREET_Y + side * (140 + r() * 420), ta: r(), dx: (r() - .5) * 260, dy: (r() - .5) * 46, ph: r() * 6 }); } return a; })();
function fans(c, t, flow, n, o = {}) { // flow 0..1 = how far the crowd has come; n = how many fans
  const cnt = Math.floor(FANS.length * n);
  for (let i = 0; i < cnt; i++) { const f = FANS[i]; const k = M.clamp((flow - f.ta * .7) / .3, 0, 1); if (k <= 0) continue; const e = M.ease.outCubic(k);
    const x = f.xs + f.dx * e + Math.sin(t * 3 + f.ph) * 8, y = M.lerp(f.y0, STREET_Y + f.dy, e) + Math.cos(t * 4 + f.ph) * 5; const [sx, sy] = Sx(x, y);
    if (sx < -20 || sx > W + 20) continue; c.fillStyle = (i % 9 === 0) ? '#ffffff' : RED; c.beginPath(); c.arc(sx, sy, o.r || 6.5, 0, 7); c.fill(); }
}
function mapText(c) { M.text(c, 'N ↑', 960, 640, { size: 40, weight: 800, color: '#fff' }); M.source(c, MAPSRC, 60, 1440, { size: 20 }); }

// ---------- playoff ladder (S3) ----------
const ROWS = [['ROUND 1', 'VANCOUVER', 'WON'], ['ROUND 2', 'DETROIT', 'WON'], ['CONFERENCE FINAL', 'SAN JOSE', 'WON'], ['STANLEY CUP FINAL', 'TAMPA BAY', 'LOST GAME 7, 2–1']];
function ladder(c, t, sp) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e2b52'); g.addColorStop(1, '#081428'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // faint red street echo behind
  c.save(); c.globalAlpha = .18; c.strokeStyle = RED; c.lineWidth = 40; c.beginPath(); c.moveTo(-50, 1500); c.lineTo(W + 50, 1380); c.stroke(); c.restore();
  M.chip(c, '2004 PLAYOFFS', CX, 310, { align: 'center', size: 56, bg: RED, color: '#fff' });
  ROWS.forEach(([rd, opp, res], i) => {
    const k = M.seg(t, .15 + i * sp * .14, .45 + i * sp * .14, 'outBack'); if (k <= 0) return; const y = 450 + i * 180, last = i === 3;
    c.save(); c.globalAlpha = Math.min(1, k); c.translate(M.lerp(-80, 0, Math.min(1, k)), 0);
    M.rr(c, 70, y, 900, 158, 22); c.fillStyle = last ? 'rgba(224,50,45,.18)' : 'rgba(255,255,255,.07)'; c.fill(); c.lineWidth = 5; c.strokeStyle = last ? RED : 'rgba(255,255,255,.25)'; c.stroke();
    M.text(c, rd, 110, y + 16, { size: 48, weight: 800, color: GOLD });
    M.text(c, opp, 110, y + 72, { size: 66, weight: 800, color: '#fff' });
    M.text(c, last ? res : '✓ ' + res, 935, y + (last ? 86 : 72), { size: last ? 48 : 60, weight: 800, align: 'right', color: last ? RGLOW : '#7ee08a' });
    c.restore(); });
  stamp(c, [['ONE WIN SHORT', 104, GOLD]], CX, 1240, M.seg(t, sp * .55, sp * .55 + .3, 'outBack'), { rot: -.04 });
  M.source(c, SRC, 60, 1510, { size: 20 });
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 already moving: dive onto central Calgary, one street pulsing red; hook words on screen from frame 0 (C1, M1)
  { dur: sc[0].sceneDur, draw: (c, t) => {
      const k = THUMB ? .85 : M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      CAM = camLerp(CAMS.wide, CAMS.st, k); baseMap(c, t, { saddleA: M.seg(t, .4, .8) });
      street(c, t, .55 + .45 * Math.sin(t * 5) ** 2, { q: THUMB ? 1 : M.seg(t, .6, .9) });
      streetLabel(c, '17 AVENUE SW', THUMB ? 1 : M.seg(t, .3, .6));
      if (THUMB) return;
      dark(c, 130, 660, .72);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: ['new', 'name'], every: .08 });
      if (!THUMB) mapText(c);
  } },
  // S1 WHEN/WHY: 2004, round 1 win over Vancouver; fans stream out of the side streets onto the street (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const sp = sc[1].speech, k = M.seg(t, 0, sc[1].sceneDur, 'linear');
      CAM = camLerp(CAMS.st, CAMS.close, k * .5); baseMap(c, t);
      street(c, t, M.seg(t, sp * .55, sp, 'linear') * .5);
      fans(c, t, M.seg(t, sp * .45, sp + .4, 'inOutSine'), .45);
      streetLabel(c, '17 AVENUE SW', 1);
      dark(c, 150, 560, .6);
      chipIn(c, '2004 PLAYOFFS', t, .05, 290, { size: 58, bg: RED, color: '#fff' });
      chipIn(c, 'ROUND 1: FLAMES KNOCK', t, sp * .25, 400, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      chipIn(c, 'OUT VANCOUVER', t, sp * .25 + .1, 490, { size: 54, bg: '#ffffff', color: '#0b1f3a' });
      mapText(c);
  } },
  // S2 WHAT IT BECAME: the street fills red; TENS OF THOUSANDS; label flips to THE RED MILE (C4, C5, C1)
  { dur: sc[2].sceneDur, draw: (c, t) => {
      const sp = sc[2].speech, k = M.seg(t, 0, sc[2].sceneDur, 'linear');
      CAM = camLerp(camLerp(CAMS.st, CAMS.close, .5), CAMS.close, k); baseMap(c, t);
      const fill = M.seg(t, 0, sp * .5, 'inOutSine');
      street(c, t, .5 + .5 * fill); fans(c, t, 1, .45 + .55 * fill, { r: 7 });
      const flip = M.seg(t, sp * .6, sp * .6 + .25);
      if (flip < 1) streetLabel(c, '17 AVENUE SW', 1 - flip); streetLabel(c, 'THE RED MILE', flip, RGLOW, 68);
      dark(c, 150, 620, .62);
      stamp(c, [['TENS OF', 80, '#fff'], ['THOUSANDS', 104, GOLD]], CX, 390, M.seg(t, sp * .2, sp * .2 + .3, 'outBack'), { rot: -.03 });
      M.source(c, SRC, 60, 1510, { size: 20 }); mapText(c);
  } },
  // S3 PAYOFF: playoff ladder lights round by round; lost Game 7; ONE WIN SHORT; whip back to the red street: THE NAME STUCK (C6, C7)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const sp = sc[3].speech, cut = sp * .66;
      if (t < cut) { ladder(c, t, cut); return; }
      const u = t - cut; CAM = camLerp(CAMS.close, CAMS.st, M.seg(u, 0, .6, 'outCubic')); baseMap(c, t);
      street(c, t, 1); fans(c, t, 1, 1, { r: 7 }); streetLabel(c, 'THE RED MILE', 1, RGLOW, 68);
      dark(c, 150, 620, .62);
      stamp(c, [['THE NAME STUCK', 100, GOLD]], CX, 330, M.seg(u, .05, .35, 'outBack'), { rot: -.03 });
      chipIn(c, 'FANS BACK IN 2006 AND 2022', u, .3, 520, { size: 52, bg: RED, color: '#fff' });
      M.source(c, SRC, 60, 1510, { size: 20 }); mapText(c);
  } },
  // S4 QUESTION: no end card (under 2:00)
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      CAM = CAMS.st; baseMap(c, t, { saddle: false }); street(c, t, 1); fans(c, t, 1, 1, { r: 7 });
      c.fillStyle = 'rgba(8,20,40,.78)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Were you on the Red Mile? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 5) M.header(c, window.LOGO, W, H);
  if (info.index < 5) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart; const p1 = sc[1].speech, p2 = sc[2].speech, p3 = sc[3].speech, cut = p3 * .66;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 }, { t: .65, sfx: 'pop', gain: -11 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -10 }, { t: S1 + p1 * .25, sfx: 'pop', gain: -10 }, { t: S1 + p1 * .45, sfx: 'ticks', dur: 2.2, gain: -15 },
  { t: S2 + p2 * .2, sfx: 'stamp', gain: -7 }, { t: S2 + p2 * .6, sfx: 'impact', gain: -6 }, { t: S2 + p2 * .6 + .05, sfx: 'stamp', gain: -8 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, ...[0, 1, 2, 3].map(i => ({ t: S3 + .2 + i * cut * .14, sfx: 'pop', gain: -11 })), { t: S3 + cut * .55, sfx: 'stamp', gain: -7 },
  { t: S3 + cut - .05, sfx: 'whoosh', gain: -9 }, { t: S3 + cut + .1, sfx: 'stamp', gain: -7 },
  { t: S4 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
