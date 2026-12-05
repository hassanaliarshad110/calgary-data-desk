/* 2026-12-05 PM fun fact: "The river through Calgary ends up in Hudson Bay." (where the Bow's water goes)
 * Lead identity Data Explainer (kinetic hook, stamps, chips, fast map camera), borrowing a Storyteller drawn landscape (S1: glacier and lake)
 * and a Civic-style evidence route map with a cumulative reveal (S0, S2-S4: each step lights more of the route and stays lit).
 * Continuity anchor: one glowing water drop riding the lit route; north always up. Map labelled schematic.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-05-PM-bow-ends-in-hudson-bay.md, C1-C6, M1).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.9, 3.6, 4.4, 3.9, 3.1, 4.9];
const S = M.script([
  { text: 'The river through Calgary ends up in Hudson Bay.', dur: DURS[0] },
  { text: 'The Bow begins in Banff National Park, fed by a glacier.', dur: DURS[1] },
  { text: 'Past Calgary, it joins the Oldman River to form the South Saskatchewan.', dur: DURS[2] },
  { text: 'The water crosses Saskatchewan and Manitoba to Lake Winnipeg.', dur: DURS[3] },
  { text: 'Then the Nelson River carries it to Hudson Bay.', dur: DURS[4] },
  { text: 'Did you know where the Bow goes? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: .7 });
const sc = S.scenes, SPLIT = 1.3;
const SRC = 'Sources: The Canadian Encyclopedia · Britannica';
const SCHEM = 'Schematic map · rivers simplified';
const GOLD = M.house.gold, WATER = '#4fc3f7', GLOW = '#9be7ff', ICE = '#cfe9ff', LAKEC = '#3cc6c0';
const HOOK = 'The Bow ends up in Hudson Bay';

// ---------- helpers ----------
function navyBg(c, top = '#0e2b52', bot = '#081428') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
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

// ---------- schematic map: base px (zoom 1) from lat/lon, north up; camera = {x, y, z} in base px ----------
const B = ([lat, lon]) => [540 + (lon + 101) * .588 * 46, 950 + (54.6 - lat) * 46];
const pts = a => a.map(B);
const BOW = pts([[51.67, -116.45], [51.43, -116.18], [51.18, -115.57], [51.09, -115.35], [51.19, -114.47], [51.05, -114.07], [50.88, -113.55], [50.78, -112.47], [49.93, -111.70]]);
const OLD = pts([[49.45, -114.1], [49.6, -113.3], [49.69, -112.84], [49.8, -112.2], [49.93, -111.70]]);
const SSR = pts([[49.93, -111.70], [50.04, -110.68], [50.55, -109.6], [50.9, -107.9], [51.3, -107.2], [52.13, -106.67], [52.8, -105.9], [53.23, -105.08]]);
const NSR = pts([[53.55, -113.5], [53.0, -112.0], [52.8, -109.0], [52.75, -108.3], [53.2, -106.0], [53.23, -105.08]]);
const SASK = pts([[53.23, -105.08], [53.5, -104.2], [53.65, -102.6], [53.82, -101.25], [53.45, -100.5], [53.25, -99.6], [53.15, -99.0]]);
const LAKEX = pts([[53.15, -99.0], [53.5, -98.5], [53.98, -97.84]]);
const NEL = pts([[53.98, -97.84], [54.9, -97.6], [55.7, -96.9], [56.2, -96.1], [56.35, -94.7], [56.8, -93.4], [57.05, -92.5]]);
const LWPG = pts([[53.85, -98.05], [53.95, -97.75], [53.6, -97.6], [52.9, -97.3], [52.2, -96.95], [51.6, -96.75], [50.9, -96.6], [50.45, -96.85], [50.6, -97.05], [51.3, -97.25], [51.9, -97.6], [52.5, -98.4], [53.0, -99.0], [53.3, -99.0], [53.6, -98.6]]);
const HB = pts([[62, -96.5], [60, -94.8], [59.3, -94.7], [58.77, -94.2], [58.2, -93.0], [57.4, -92.6], [57.05, -92.5], [56.9, -91.5], [56.5, -89.5], [56.0, -87.6], [55.6, -86.0], [55.3, -84.5], [55.0, -80], [62, -80]]);
const FRONT = pts([[54.2, -119.5], [53.4, -118.5], [52.2, -116.9], [51.2, -115.1], [49.0, -114.0], [47.5, -113.5]]);
const CAL = B([51.05, -114.07]), SRCPT = BOW[0], CONF = B([49.93, -111.70]), MOUTH = NEL[NEL.length - 1], HBL = B([58.3, -90.5]), LWL = B([52.0, -96.9]);
const AB_SK = pts([[49, -110], [60.5, -110]]), SK_MB = pts([[49, -101.4], [60.5, -102]]);
const CAMS = { cal: { x: CAL[0] + 20, y: CAL[1] - 10, z: 4.2 }, full: { x: 548, y: 1010, z: 1.22 }, ab: { x: 200, y: 1140, z: 2.5 }, east: { x: 470, y: 1070, z: 1.55 } };
function camLerp(a, b, k) { return { x: M.lerp(a.x, b.x, k), y: M.lerp(a.y, b.y, k), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), k)) }; }
let CAM = CAMS.full; const Sx = ([x, y]) => [(x - CAM.x) * CAM.z + 540, (y - CAM.y) * CAM.z + 960];
function polyLen(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; }
function along(p, u) { let d = polyLen(p) * Math.max(0, Math.min(1, u)); for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= s) { const k = s ? d / s : 0; return [M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]; } d -= s; } return p[p.length - 1]; }
function partial(p, u) { if (u <= 0) return []; const out = [p[0]], L = polyLen(p) * Math.min(1, u); let d = 0;
  for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d + s >= L) { const k = s ? (L - d) / s : 0; out.push([M.lerp(p[i - 1][0], p[i][0], k), M.lerp(p[i - 1][1], p[i][1], k)]); return out; } out.push(p[i]); d += s; } return out; }
function path(c, p, close) { p.forEach((q, i) => { const [x, y] = Sx(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if (close) c.closePath(); }
function line(c, p, o) { if (p.length < 2) return; c.beginPath(); path(c, p); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color; c.lineWidth = o.w; c.setLineDash(o.dash || []); c.lineDashOffset = o.off || 0; c.stroke(); c.setLineDash([]); }
function river(c, p, u, t, o = {}) { // dim course always; lit part glows with flowing dashes
  const w = Math.max(4, Math.min(16, (o.w || 3.2) * Math.sqrt(CAM.z)));
  line(c, p, { color: 'rgba(120,170,210,.45)', w: w * .7 });
  const q = partial(p, u); if (q.length < 2) return;
  line(c, q, { color: 'rgba(155,231,255,.28)', w: w * 3.2 }); line(c, q, { color: WATER, w });
  line(c, q, { color: 'rgba(255,255,255,.85)', w: w * .45, dash: [w * 1.2, w * 3.5], off: -t * 60 });
}
function drop(c, p, a = 1) { const [x, y] = Sx(p); c.save(); c.globalAlpha = a; c.translate(x, y);
  const g = c.createRadialGradient(0, 0, 2, 0, 0, 46); g.addColorStop(0, 'rgba(155,231,255,.9)'); g.addColorStop(1, 'rgba(155,231,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill();
  c.fillStyle = '#e9fbff'; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(14, -12, 20, 0, 18, 9); c.arc(0, 9, 18, 0, Math.PI); c.bezierCurveTo(-20, 0, -14, -12, 0, -30); c.fill();
  c.strokeStyle = '#1b6fa8'; c.lineWidth = 4; c.stroke(); c.restore(); }
function pinAt(c, p, label, k, o = {}) { if (k <= 0) return; const [x, y] = Sx(p); c.save(); c.globalAlpha = Math.min(1, k * 2); const s = M.lerp(.4, 1, Math.min(1, k));
  c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(x, y, 15 * s, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = '#081428'; c.stroke();
  if (label) M.text(c, label, x + (o.dx ?? 0), y + (o.dy ?? -76), { size: o.size || 50, weight: 800, align: o.align || 'center', color: o.tc || '#fff' }); c.restore(); }
function lbl(c, p, s, o = {}) { const [x, y] = Sx(p); M.text(c, s, x + (o.dx || 0), y + (o.dy || 0), { size: o.size || 46, weight: 800, align: o.align || 'center', color: o.color || '#fff', alpha: o.alpha ?? 1 }); }
function baseMap(c, t) {
  c.fillStyle = '#0a1a30'; c.fillRect(0, 0, W, H);
  // land: prairie east of the mountain front, forest/shield shade to the north
  c.fillStyle = '#4f5a46'; c.beginPath(); path(c, [[-4000, -4000], [6000, -4000], [6000, 6000], [-4000, 6000]], true); c.fill();
  const g = c.createLinearGradient(0, Sx([0, 650])[1], 0, Sx([0, 1000])[1]); g.addColorStop(0, 'rgba(36,70,58,.85)'); g.addColorStop(1, 'rgba(36,70,58,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // mountain band west of the front
  c.fillStyle = '#3d4e66'; c.beginPath(); path(c, FRONT.concat([[-4000, 6000], [-4000, -4000]]), true); c.fill();
  const r = M.rng(21);
  for (let i = 0; i < 90; i++) { const u = r(), off = 4 + r() * 60, a = along(FRONT, u), p = [a[0] - off * .9, a[1] - off * .35]; const [x, y] = Sx(p); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
    const s = Math.max(10, 7 * Math.sqrt(CAM.z) * (1 + r() * .6)); c.fillStyle = M.css(M.blend('#5a6f8c', '#8496ae', r()), .95); c.beginPath(); c.moveTo(x - s, y + s * .6); c.lineTo(x, y - s * .9); c.lineTo(x + s, y + s * .6); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(x - s * .3, y - s * .45); c.lineTo(x, y - s * .9); c.lineTo(x + s * .3, y - s * .45); c.closePath(); c.fill(); }
  // water bodies
  c.fillStyle = '#123a63'; c.beginPath(); path(c, HB, true); c.fill(); c.strokeStyle = 'rgba(155,231,255,.35)'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#1f5f8f'; c.beginPath(); path(c, LWPG, true); c.fill();
  // provincial borders (dashed)
  [AB_SK, SK_MB].forEach(b => line(c, b, { color: 'rgba(255,255,255,.35)', w: 3, dash: [14, 12] }));
  line(c, NSR, { color: 'rgba(120,170,210,.35)', w: Math.max(3, 2.2 * Math.sqrt(CAM.z)) });
}
function frameText(c) { M.text(c, 'N ↑', 960, 640, { size: 40, weight: 800, color: '#fff' }); M.source(c, SCHEM, 60, 1418, { size: 22 }); M.source(c, SRC, 60, 1450, { size: 20 }); }
// the shared map state for every map scene: progress of each river piece (0..1)
function mapScene(c, t, st) {
  CAM = st.cam; baseMap(c, t);
  const hb = st.hb ?? 0; if (hb > 0) { c.save(); c.globalAlpha = hb * (.55 + .45 * Math.sin(t * 6)); c.fillStyle = 'rgba(155,231,255,.35)'; c.beginPath(); path(c, HB, true); c.fill(); c.restore(); }
  if (st.lake > 0) { c.save(); c.globalAlpha = st.lake; c.fillStyle = WATER; c.beginPath(); path(c, LWPG, true); c.fill(); c.restore(); }
  river(c, OLD, st.old ?? 0, t, { w: 2.6 }); river(c, BOW, st.bow ?? 0, t); river(c, SSR, st.ssr ?? 0, t, { w: 3.6 }); river(c, SASK, st.sask ?? 0, t, { w: 3.8 }); river(c, LAKEX, st.lx ?? 0, t, { w: 3.8 }); river(c, NEL, st.nel ?? 0, t, { w: 4 });
  if (st.guess) line(c, [CAL, B([56.5, -100]), MOUTH], { color: GOLD, w: 7, dash: [3, 20], off: -t * 40 }); // hook only: "where does it go?" arc
  (st.labels || []).forEach(f => f(c));
  if (st.drop) drop(c, st.drop, st.dropA ?? 1);
}
// glacier + lake + stream (Storyteller plate, illustration)
function glacierScene(c, t, k) {
  const s = M.lerp(1, 1.12, k); c.save(); c.translate(W / 2, 980); c.scale(s, s); c.translate(-W / 2, -980);
  const sky = c.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#3e6fa8'); sky.addColorStop(1, '#bcd6ee'); c.fillStyle = sky; c.fillRect(-100, -100, W + 200, 1200);
  c.fillStyle = '#5b6b82'; c.beginPath(); c.moveTo(-100, 980); [[0, 620], [150, 470], [300, 560], [420, 380], [560, 300], [700, 420], [820, 350], [980, 520], [1180, 600], [1180, 980]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
  c.fillStyle = '#4a586c'; c.beginPath(); c.moveTo(-100, 1100); c.lineTo(-100, 760); c.lineTo(200, 820); c.lineTo(330, 1000); c.lineTo(380, 1100); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(1180, 1100); c.lineTo(1180, 780); c.lineTo(880, 830); c.lineTo(740, 1000); c.lineTo(700, 1100); c.closePath(); c.fill();
  // glacier tongue
  const gl = c.createLinearGradient(0, 330, 0, 900); gl.addColorStop(0, '#ffffff'); gl.addColorStop(1, ICE); c.fillStyle = gl;
  c.beginPath(); c.moveTo(380, 470); c.quadraticCurveTo(560, 300, 760, 450); c.lineTo(690, 760); c.quadraticCurveTo(560, 860, 440, 770); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(80,140,190,.45)'; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(430 + i * 10, 520 + i * 55); c.quadraticCurveTo(560, 560 + i * 55, 700 - i * 8, 510 + i * 55); c.stroke(); }
  // lake below the glacier
  const lk = c.createLinearGradient(0, 900, 0, 1100); lk.addColorStop(0, '#47d0c6'); lk.addColorStop(1, '#1f8f9a'); c.fillStyle = lk; c.beginPath(); c.ellipse(540, 1000, 330, 95, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const x = 380 + ((t * 40 + i * 90) % 320); c.beginPath(); c.moveTo(x, 990 + i * 12); c.lineTo(x + 60, 990 + i * 12); c.stroke(); }
  // meltwater streams into the lake, and the river leaving it
  c.strokeStyle = '#9be7ff'; c.lineWidth = 8; c.setLineDash([18, 14]); c.lineDashOffset = -t * 70; [[500, 830, 470, 920], [610, 840, 640, 920]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
  c.setLineDash([]); c.restore();
  const g2 = c.createLinearGradient(0, 1090, 0, H); g2.addColorStop(0, '#3f5b3c'); g2.addColorStop(1, '#2a3d2a'); c.fillStyle = g2; c.fillRect(0, 1080, W, H - 1080);
  const out = M.seg(t, .4, 2.2, 'inOutSine'); const rv = [[540, 1085], [600, 1180], [500, 1290], [620, 1400], [560, 1520], [640, 1700], [600, H + 20]].map(([x, y]) => [x, y]);
  CAM = { x: 540, y: 960, z: 1 }; const q = partial(rv, out); if (q.length > 1) { line(c, q, { color: 'rgba(155,231,255,.3)', w: 44 }); line(c, q, { color: WATER, w: 20 }); line(c, q, { color: '#fff', w: 7, dash: [20, 40], off: -t * 90 }); }
  if (out > .02) drop(c, along(rv, out));
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0a HOOK: frame 0, map zoomed on Calgary, the Bow glowing and flowing through it; hook words from frame 0 (C1, C2)
  { dur: SPLIT, draw: (c, t) => {
      const k = THUMB ? 0 : M.seg(t, 0, SPLIT, 'outCubic');
      mapScene(c, t, { cam: camLerp({ ...CAMS.cal, z: 5.2 }, CAMS.cal, k), bow: 1, drop: CAL,
        labels: [cc => pinAt(cc, CAL, 'CALGARY', 1, { dy: 70, size: 64 }), cc => lbl(cc, B([51.25, -114.9]), 'BOW RIVER', { size: 48, color: GLOW, dy: -50 })] });
      if (THUMB) return;
      dark(c, 130, 640, .7);
      M.kinetic(c, HOOK, t, CX, 250, { t0: -2, size: 128, maxW: 900, highlight: ['hudson', 'bay'], every: .08 });
      frameText(c);
  } },
  // S0b TWIST: fast pull-back to the whole map; Hudson Bay pulses far to the north-east; dotted "where?" arc (C1, M1)
  { dur: sc[0].sceneDur - SPLIT, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const k = M.seg(t, 0, .9, 'inOutCubic');
      mapScene(c, t, { cam: camLerp(CAMS.cal, CAMS.full, k), bow: 1, hb: M.seg(t, .5, .9), guess: t > .6, drop: CAL,
        labels: [cc => pinAt(cc, CAL, 'CALGARY', 1, { dy: 62, size: 48 }), cc => lbl(cc, HBL, 'HUDSON BAY', { size: 54, color: GOLD, dx: -60, alpha: M.seg(t, .5, .8) })] });
      dark(c, 130, 640, .7);
      M.kinetic(c, HOOK, t + 5, CX, 250, { size: 128, maxW: 900, highlight: ['hudson', 'bay'] });
      frameText(c);
  } },
  // S1 WHERE IT STARTS: glacier above a lake in Banff National Park; the Bow leaves the lake (C3)
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      glacierScene(c, t, M.seg(t, 0, sc[1].sceneDur, 'linear'));
      dark(c, 150, 470, .55);
      chipIn(c, 'BANFF NATIONAL PARK', t, .05, 300, { size: 58, bg: '#ffffff', color: '#0b1f3a' });
      M.text(c, 'GLACIER', 790, 600, { size: 64, weight: 800, color: '#ffffff', alpha: M.seg(t, sc[1].speech * .6, sc[1].speech * .6 + .3) });
      stamp(c, [['THE BOW BEGINS', 84, GOLD]], CX, 1150, M.seg(t, .5, .8, 'outBack'), { rot: -.03 });
      M.source(c, 'illustration', 60, 1450, { size: 20 });
  } },
  // S2 WHAT IT BECOMES: Bow lit from its source through Calgary to the Oldman; they form the South Saskatchewan (C2, C4)
  { dur: sc[2].sceneDur, draw: (c, t) => {
      const sp = sc[2].speech, k = M.seg(t, 0, .8, 'outCubic'), bu = M.seg(t, .1, sp * .45, 'inOutSine'), ou = M.seg(t, sp * .3, sp * .55, 'inOutSine'), su = M.seg(t, sp * .55, sp + .3, 'inOutSine');
      const head = su > 0 ? along(SSR, su * .35) : along(BOW, bu);
      mapScene(c, t, { cam: camLerp(CAMS.full, CAMS.ab, k), bow: bu, old: ou, ssr: su * .35, drop: head,
        labels: [cc => pinAt(cc, CAL, 'CALGARY', 1, { dy: -66, size: 50 }), cc => lbl(cc, B([51.85, -116.0]), 'BOW RIVER', { size: 48, color: GLOW, dy: -40 }),
                 cc => lbl(cc, B([49.45, -113.2]), 'OLDMAN RIVER', { size: 46, color: GLOW, dx: -40, dy: 20, alpha: M.seg(t, sp * .3, sp * .45) }), cc => lbl(cc, B([53, -116]), 'ALBERTA', { size: 44, color: '#e6eefa', alpha: .8 })] });
      dark(c, 160, 560, .62);
      stamp(c, [['SOUTH', 70, GOLD], ['SASKATCHEWAN', 86, GOLD]], CX, 360, M.seg(t, sp * .62, sp * .62 + .3, 'outBack'), { rot: -.03 });
      frameText(c);
  } },
  // S3 WHERE NEXT: camera pans east; the water crosses Saskatchewan and Manitoba and fills Lake Winnipeg (C5, M1)
  { dur: sc[3].sceneDur, draw: (c, t) => {
      const sp = sc[3].speech, k = M.seg(t, 0, 1.2, 'inOutCubic'), su = M.seg(t, 0, sp * .4, 'inOutSine'), ku = M.seg(t, sp * .4, sp * .8, 'inOutSine'), lk = M.seg(t, sp * .75, sp + .1, 'outCubic');
      const head = ku > 0 ? along(SASK, ku) : along(SSR, .35 + .65 * su);
      mapScene(c, t, { cam: camLerp(CAMS.ab, CAMS.east, k), bow: 1, old: 1, ssr: .35 + .65 * su, sask: ku, lake: lk * .9, drop: head,
        labels: [cc => pinAt(cc, CAL, 'CALGARY', 1, { dy: -60, size: 44 }),
                 cc => lbl(cc, B([56.3, -106]), 'SASKATCHEWAN', { size: 50, color: '#fff', alpha: M.seg(t, .2, .5) }),
                 cc => lbl(cc, B([50.0, -99.6]), 'MANITOBA', { size: 50, color: '#fff', alpha: M.seg(t, sp * .4, sp * .55) }),
                 cc => lbl(cc, LWL, 'LAKE WINNIPEG', { size: 52, color: GOLD, dx: 170, dy: 10, alpha: lk })] });
      dark(c, 160, 560, .5);
      frameText(c);
  } },
  // S4 PAYOFF: back to the full map; the Nelson carries it to Hudson Bay; stamp (C6, C1)
  { dur: sc[4].sceneDur, trans: { kind: 'flash', dur: .25 }, draw: (c, t) => {
      const sp = sc[4].speech, k = M.seg(t, 0, .8, 'inOutCubic'), lx = M.seg(t, .1, .5), nu = M.seg(t, .4, sp * .8, 'inOutSine');
      const head = nu > 0 ? along(NEL, nu) : along(LAKEX, lx);
      mapScene(c, t, { cam: camLerp(CAMS.east, CAMS.full, k), bow: 1, old: 1, ssr: 1, sask: 1, lake: .9, lx, nel: nu, hb: M.seg(t, sp * .75, sp * .9), drop: head,
        labels: [cc => pinAt(cc, CAL, 'CALGARY', 1, { dy: 62, size: 44 }), cc => lbl(cc, B([55.4, -99.2]), 'NELSON RIVER', { size: 48, color: GLOW, alpha: M.seg(t, .3, .6) }),
                 cc => lbl(cc, LWL, 'LAKE WINNIPEG', { size: 40, color: GOLD, dx: 60, dy: 40 }), cc => lbl(cc, HBL, 'HUDSON BAY', { size: 54, color: GOLD, dx: -60, alpha: M.seg(t, .2, .5) })] });
      dark(c, 160, 600, .55);
      stamp(c, [['HUDSON BAY', 120, GOLD]], CX, 380, M.seg(t, sp * .78, sp * .78 + .3, 'outBack'), { rot: -.04 });
      frameText(c);
  } },
  // S5 QUESTION: no end card (under 2:00)
  { dur: sc[5].sceneDur, draw: (c, t) => {
      CAM = { x: 540, y: 960, z: 1 }; c.save(); mapScene(c, t, { cam: CAM, bow: 1, old: 1, ssr: 1, sask: 1, lake: .9, lx: 1, nel: 1, drop: MOUTH });
      c.fillStyle = 'rgba(8,20,40,.78)'; c.fillRect(0, 0, W, H); c.restore();
      M.closer(c, 'Did you know where the Bow goes? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const S1 = sc[1].sceneStart, S2 = sc[2].sceneStart, S3 = sc[3].sceneStart, S4 = sc[4].sceneStart, S5 = sc[5].sceneStart;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -5 },
  { t: SPLIT, sfx: 'whoosh', gain: -10 }, { t: SPLIT + .55, sfx: 'pop', gain: -10 },
  { t: S1 - .1, sfx: 'whoosh', gain: -10 }, { t: S1 + .1, sfx: 'pop', gain: -11 }, { t: S1 + .55, sfx: 'stamp', gain: -8 },
  { t: S2 - .1, sfx: 'whoosh', gain: -10 }, { t: S2 + .2, sfx: 'ticks', dur: 1.4, gain: -15 }, { t: S2 + sc[2].speech * .62, sfx: 'stamp', gain: -7 },
  { t: S3 - .1, sfx: 'whoosh', gain: -10 }, { t: S3 + .2, sfx: 'ticks', dur: 1.6, gain: -15 },
  { t: S4 - .1, sfx: 'whoosh', gain: -10 }, { t: S4 + .4, sfx: 'ticks', dur: 1.2, gain: -15 }, { t: S4 + sc[4].speech * .78, sfx: 'impact', gain: -6 }, { t: S4 + sc[4].speech * .78 + .05, sfx: 'stamp', gain: -7 },
  { t: S5 - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
