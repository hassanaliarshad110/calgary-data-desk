/* 2026-12-31 Calgary Right Now (kind 3, something people run into this week): "Backyard fireworks tonight? It could cost you $1,000."
 * Calgary Fire Department (City newsroom, Dec 29, 2026): personal fireworks not permitted, incl. bought outside Calgary; fines start at $1,000;
 * small birthday cake sparklers permitted when used responsibly; free City show at midnight Dec 31 at Eau Claire Plaza and Prince's Island Park.
 * City newsroom Sept 22, 2026: Fire Operations and Fees Bylaw amendments in effect Sept 22, 2026 raised the fine for discharging without a permit to $1,000.
 * Lead identity Data Explainer. Continuity: New Year's night sky, generic drawn bursts (no real show, no logos); gold = the fine / the answer.
 * Every on-screen figure maps to packages/2026-12-31-RIGHTNOW-fireworks-fine.md (claims C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = 510, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.62, 4.316, 4.785, 2.688, 3.375, 5.034, 3.743];
const S = M.script([
  { text: 'Fireworks in your backyard tonight? It could cost you a thousand dollars.', dur: DURS[0] },
  { text: "Personal fireworks aren't allowed in Calgary, even if you bought them outside the city.", dur: DURS[1] },
  { text: 'In September, the City raised the fine for setting them off without a permit to a thousand dollars.', dur: DURS[2] },
  { text: "So tonight is the first New Year's Eve with the bigger fine.", dur: DURS[3] },
  { text: 'Small birthday cake sparklers are allowed, if used responsibly.', dur: DURS[4] },
  { text: "Or catch the City's free fireworks show at midnight, at Prince's Island Park and Eau Claire Plaza.", dur: DURS[5] },
  { text: 'A thousand dollars: fair, or too much? Drop your thoughts below.', dur: DURS[6] },
], { lead: .2, gap: .1, tail: 1.4 });
const sc = S.scenes, GOLD = M.house.gold, RED = '#e2483d', GREEN = '#2fa866', NAVY = '#0b1f3a', INK = '#06101f';
const SRC = 'Sources: City of Calgary newsroom · Calgary Fire Department · Sept 22 & Dec 29, 2026';
const MAPSRC = 'Map: OpenStreetMap contributors, City of Calgary';
{ const T0 = M.text; M.text = (c, ...a) => { c.lineJoin = 'round'; return T0(c, ...a); }; }
const BCOL = ['#ff5a4d', '#ffd24a', '#4fd07a', '#58b4ff', '#ff8ad0', '#ffffff', '#b58cff'];

// ---------- geometry (built once) ----------
let BND, RIV, WAT, ROADS, PIP;
function build() {
  const G = window.GEO, P = rs => { const p = new Path2D(); rs.forEach(r => { r.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); }); return p; };
  BND = new Path2D(); G.boundary.forEach(poly => BND.addPath(P(poly)));
  RIV = new Path2D(); G.rivers.forEach(r => r.lines.forEach(l => l.forEach((q, i) => i ? RIV.lineTo(q[0], q[1]) : RIV.moveTo(q[0], q[1]))));
  WAT = new Path2D(); G.water.forEach(w => w.polys.forEach(poly => WAT.addPath(P(poly))));
  ROADS = new Path2D(); G.roads.filter(r => ['motorway', 'trunk', 'primary'].includes(r.class)).forEach(r => r.lines.forEach(l => l.forEach((q, i) => i ? ROADS.lineTo(q[0], q[1]) : ROADS.moveTo(q[0], q[1]))));
  PIP = new Path2D(); const pk = G.parks.find(p => p.name === "Prince's Island Park"); if (pk) pk.polys.forEach(poly => PIP.addPath(P(poly)));
}
window.PRELOAD = async () => { await Promise.all([500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa$·©'))); build(); };
const ISLAND = [58.6, 1155.2];
const V = (x, y, m) => ({ x, y, m }), lp = (a, b, t) => a + (b - a) * t;
const mv = (a, b, p) => ({ x: lp(a.x, b.x, p), y: lp(a.y, b.y, p), m: Math.exp(lp(Math.log(a.m), Math.log(b.m), p)) });
const CITY = V(-1100, -1900, 42), CITY2 = V(-1100, -1900, 38), DT = V(60, 1100, 2.6), DT2 = V(60, 1120, 2.2);
const PX = (v, x, y) => ({ x: W / 2 + (x - v.x) / v.m, y: H / 2 - 120 - (y - v.y) / v.m });
function map(c, v, o = {}) {
  c.setTransform(1, 0, 0, 1, 0, 0); const g0 = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75); g0.addColorStop(0, '#152a4a'); g0.addColorStop(1, INK); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  c.setTransform(1 / v.m, 0, 0, -1 / v.m, W / 2 - v.x / v.m, H / 2 - 120 + v.y / v.m); const lw = px => px * v.m; c.lineJoin = c.lineCap = 'round';
  if (o.fill) { c.fillStyle = M.css(o.fillCol || RED, o.fill * .35); c.fill(BND, 'evenodd'); }
  c.fillStyle = 'rgba(40,100,170,.6)'; c.fill(WAT, 'evenodd'); c.strokeStyle = 'rgba(100,170,240,.9)'; c.lineWidth = lw(v.m > 10 ? 2.5 : 7); c.stroke(RIV);
  c.strokeStyle = 'rgba(160,170,190,.35)'; c.lineWidth = lw(v.m > 10 ? 1.5 : 5); c.stroke(ROADS);
  if (o.park) { c.fillStyle = M.css(GREEN, .55 * o.park); c.fill(PIP); c.save(); c.shadowColor = GOLD; c.shadowBlur = 18; c.strokeStyle = GOLD; c.lineWidth = lw(5); c.stroke(PIP); c.restore(); }
  c.save(); if (o.glow) { c.shadowColor = o.edge || '#ffffff'; c.shadowBlur = 20 * o.glow; } c.strokeStyle = M.css(o.edge || '#ffffff', .85); c.lineWidth = lw(o.edgeW || 4); c.stroke(BND); c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- drawn pieces ----------
function sky(c, t, top = '#070b24', mid = '#1d1650', bot = '#3a2266') {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(.6, mid); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(11); for (let i = 0; i < 90; i++) { const tw = .5 + .5 * Math.sin(t * 3 + i); c.fillStyle = `rgba(255,255,255,${(.15 + r() * .5) * tw})`; c.beginPath(); c.arc(r() * W, r() * 1300, .8 + r() * 2, 0, 7); c.fill(); }
}
/** a generic firework burst: p 0..1 (rise done, explode, fade) */
function burst(c, x, y, R, p, col, n = 36, seed = 1) {
  if (p <= 0 || p >= 1) return; if (p < .1) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, 40); g.addColorStop(0, M.css('#ffffff', .9)); g.addColorStop(1, M.css(col, 0)); c.fillStyle = g; c.fillRect(x - 40, y - 40, 80, 80); c.restore(); return; } const r = M.rng(seed), e = M.ease.outCubic(Math.min(1, p / .7)), a = p < .6 ? 1 : 1 - (p - .6) / .4;
  c.save(); c.globalCompositeOperation = 'lighter';
  const gl = c.createRadialGradient(x, y, 0, x, y, R * 1.2); gl.addColorStop(0, M.css(col, .35 * a)); gl.addColorStop(1, M.css(col, 0)); c.fillStyle = gl; c.fillRect(x - R * 1.3, y - R * 1.3, R * 2.6, R * 2.6);
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2 + r() * .1, rr = R * e * (.85 + r() * .25), px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr + p * p * 60;
    c.strokeStyle = M.css(col, a * .8); c.lineWidth = 3; c.beginPath(); c.moveTo(x + Math.cos(ang) * rr * .78, y + Math.sin(ang) * rr * .78 + p * p * 50); c.lineTo(px, py); c.stroke();
    c.fillStyle = M.css(i % 3 ? col : '#ffffff', a); c.beginPath(); c.arc(px, py, 4, 0, 7); c.fill(); }
  c.restore();
}
/** a sequence of bursts looping through time t */
function show(c, t, spots, period = 1.6) { spots.forEach((s, i) => { const lt = (t + s[3]) % period / period; burst(c, s[0], s[1], s[2], lt, BCOL[(i + Math.floor((t + s[3]) / period)) % BCOL.length], 34, i * 7 + Math.floor((t + s[3]) / period)); }); }
function fence(c, y, t) {
  c.fillStyle = '#0d0a1c'; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y + 120); for (let x = 0; x <= W; x += 90) { c.lineTo(x, y + 120); c.lineTo(x + 8, y); c.lineTo(x + 70, y); c.lineTo(x + 78, y + 120); } c.lineTo(W, H); c.closePath(); c.fill();
  c.fillStyle = '#16122b'; c.fillRect(0, y + 60, W, 18);
  const g = c.createLinearGradient(0, y + 200, 0, H); g.addColorStop(0, '#d9e3f2'); g.addColorStop(1, '#7f93b5'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y + 230); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + 226 + Math.sin(x * .013) * 10); c.lineTo(W, H); c.closePath(); c.fill();
}
/** a plain rocket-style firework on a stick (generic, unbranded) */
function rocket(c, x, base, s) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = '#6b4b2a'; c.fillRect(-6, -40, 12, 420); // stick into the snow
  c.fillStyle = '#c8323a'; M.rr(c, -46, -330, 92, 300, 14); c.fill(); c.fillStyle = '#f4f0e6'; c.fillRect(-46, -250, 92, 40); c.fillRect(-46, -150, 92, 40);
  c.fillStyle = '#ffd24a'; c.beginPath(); c.moveTo(-54, -330); c.lineTo(0, -430); c.lineTo(54, -330); c.closePath(); c.fill();
  c.strokeStyle = '#2b1d10'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(40, 10, 20, 50); c.stroke();
  c.restore();
}
function chipIn(c, s, t, t0, y, o = {}) { const p = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (p <= 0) return; c.save(); c.translate(CX, y + 40); c.scale(Math.max(.01, p), Math.max(.01, p)); M.chip(c, s, 0, -40, Object.assign({ align: 'center' }, o)); c.restore(); }
function stamp(c, txt, x, y, size, p, rot = -.08, col = GOLD) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const k = M.lerp(1.9, 1, M.ease.outBack(M.clamp(p))); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2.5);
  M.text(c, txt, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col, stroke: size * .07, strokeColor: INK }); c.restore(); }
function boxStamp(c, txt, x, y, size, p, rot, col) { if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const k = M.lerp(1.9, 1, M.ease.outBack(M.clamp(p))); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2.5);
  c.font = M.font(size, 900); const w = c.measureText(txt).width + size * .9, h = size * 1.35; c.strokeStyle = col; c.lineWidth = size * .12; M.rr(c, -w / 2, -h / 2, w, h, size * .2); c.stroke();
  M.text(c, txt, 0, 0, { size, weight: 900, align: 'center', base: 'middle', color: col, shadow: false }); c.restore(); }
function tick(c, x, y, r, p) { if (p <= 0) return; c.save(); c.translate(x, y); const k = M.ease.outBack(M.clamp(p)); c.scale(k, k); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = GREEN; c.lineWidth = r * .28; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .38); c.lineTo(r * .5, -r * .36); c.stroke(); c.restore(); }
/** generic paper fine ticket with the amount (counter) */
function ticket(c, x, y, s, val, p) {
  c.save(); c.translate(x, y); c.rotate(-.05); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.35)'; M.rr(c, -330 + 14, -420 + 18, 660, 840, 22); c.fill();
  c.fillStyle = '#f7f4ec'; M.rr(c, -330, -420, 660, 840, 22); c.fill();
  c.fillStyle = RED; M.rr(c, -330, -420, 660, 130, 22); c.fill(); c.fillRect(-330, -330, 660, 40);
  M.text(c, 'FINE', 0, -352, { size: 78, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false });
  c.fillStyle = '#cfc8b8'; for (let k = 0; k < 5; k++) c.fillRect(-270, -230 + k * 46, k % 2 ? 360 : 520, 14);
  c.strokeStyle = '#2b313b'; c.lineWidth = 4; c.setLineDash([14, 10]); c.beginPath(); c.moveTo(-290, 40); c.lineTo(290, 40); c.stroke(); c.setLineDash([]);
  M.counter(c, val, p, 0, 110, { prefix: '$', size: 190, weight: 900, color: '#13213a', shadow: false, slam: true, accent: GOLD });
  c.fillStyle = '#cfc8b8'; c.fillRect(-270, 340, 300, 14);
  c.restore();
}
/** calendar page DEC 31 */
function calendar(c, t, flip) {
  c.save(); c.translate(CX, 640); const k = M.ease.outBack(M.clamp(flip)); c.scale(1, Math.max(.02, k));
  c.fillStyle = 'rgba(0,0,0,.35)'; M.rr(c, -330 + 12, -360 + 16, 660, 700, 30); c.fill();
  c.fillStyle = '#f7f4ec'; M.rr(c, -330, -360, 660, 700, 30); c.fill(); c.fillStyle = RED; M.rr(c, -330, -360, 660, 190, 30); c.fill(); c.fillRect(-330, -230, 660, 60);
  for (let x = -240; x <= 240; x += 120) { c.fillStyle = '#7c1f1b'; c.beginPath(); c.arc(x, -330, 18, 0, 7); c.fill(); }
  M.text(c, 'DEC', 0, -255, { size: 110, weight: 900, align: 'center', base: 'middle', color: '#fff', shadow: false });
  M.text(c, '31', 0, 90, { size: 330, weight: 900, align: 'center', base: 'middle', color: '#13213a', shadow: false });
  c.restore();
}
/** flat birthday cake with two small sparklers */
function cake(c, x, base, s, t) {
  c.save(); c.translate(x, base); c.scale(s, s);
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 10, 360, 34, 0, 0, 7); c.fill();
  c.fillStyle = '#e8e2ef'; c.beginPath(); c.ellipse(0, 0, 340, 40, 0, 0, 7); c.fill(); // plate
  c.fillStyle = '#7a4a2e'; c.fillRect(-260, -260, 520, 250); c.beginPath(); c.ellipse(0, -10, 260, 40, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#f2c9da'; c.fillRect(-260, -200, 520, 40); c.fillRect(-260, -100, 520, 30);
  c.fillStyle = '#fbe7f0'; c.beginPath(); c.ellipse(0, -260, 260, 44, 0, 0, 7); c.fill();
  for (let i = 0; i < 9; i++) { c.fillStyle = '#fbe7f0'; c.beginPath(); c.arc(-230 + i * 57, -238, 24, 0, Math.PI); c.fill(); }
  [-90, 90].forEach((sx, k) => {
    c.strokeStyle = '#9aa4b2'; c.lineWidth = 6; c.beginPath(); c.moveTo(sx, -270); c.lineTo(sx, -470); c.stroke();
    const tipY = -470, r = M.rng(5 + k + Math.floor(t * 20)); c.save(); c.globalCompositeOperation = 'lighter';
    const gl = c.createRadialGradient(sx, tipY, 0, sx, tipY, 90); gl.addColorStop(0, 'rgba(255,235,170,.9)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = gl; c.fillRect(sx - 90, tipY - 90, 180, 180);
    for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, l = 20 + r() * 70; c.strokeStyle = `rgba(255,${200 + Math.floor(r() * 55)},120,${.5 + r() * .5})`; c.lineWidth = 2.5; c.beginPath(); c.moveTo(sx + Math.cos(a) * l * .3, tipY + Math.sin(a) * l * .3); c.lineTo(sx + Math.cos(a) * l, tipY + Math.sin(a) * l); c.stroke(); }
    c.restore(); });
  c.restore();
}

const A = 1.6, L2a = sc[2].sceneDur * .5, L5a = sc[5].sceneDur * .42;
window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .16 }, scenes: [
  // S0a HOOK (frame 0): night sky, bursts, backyard fence, $1,000 slam, kinetic hook (C1)
  { dur: THUMB ? sc[0].sceneDur : A, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      const shake = THUMB ? 0 : Math.sin(t * 70) * 12 * Math.exp(-Math.max(0, t - .05) * 9) * (t > .05 ? 1 : 0), z = THUMB ? 1.02 : 1 + M.seg(t, 0, A, 'outCubic') * .06;
      c.save(); c.translate(shake, 0); c.translate(W / 2, 900); c.scale(z, z); c.translate(-W / 2, -900);
      sky(c, t); if (THUMB) { burst(c, 220, 560, 200, .45, BCOL[0], 36, 3); burst(c, 860, 470, 230, .5, BCOL[3], 36, 4); burst(c, 560, 1080, 170, .4, BCOL[1], 30, 5); }
      else show(c, t + .5, [[220, 560, 200, 0], [860, 470, 230, .55], [560, 1080, 170, 1.05]]);
      fence(c, 1180, t); c.restore();
      c.fillStyle = 'rgba(6,8,24,.35)'; c.fillRect(0, 0, W, THUMB ? 1000 : 760);
      M.kinetic(c, 'Backyard fireworks tonight?', THUMB ? 9 : t, CX, THUMB ? 360 : 200, { t0: -.12, size: 128, maxW: 980, every: .07, highlight: ['backyard'], accent: GOLD });
      const k = THUMB ? 1 : M.seg(t, -.15, .18, 'linear'); if (k > 0) { c.save(); c.translate(CX, THUMB ? 900 : 720); const s = M.lerp(1.8, 1, M.ease.outBack(M.clamp(k))); c.scale(s, s); c.globalAlpha = Math.min(1, k * 2.5);
        M.text(c, '$1,000', 0, 0, { size: 330, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 18, strokeColor: INK }); c.restore(); }
      chipIn(c, "CALGARY · NEW YEAR'S EVE", t, .3, THUMB ? 1110 : 930, { size: 58, bg: NAVY, color: '#fff' });
  } },
  // S0b: a generic rocket stuck in the snow, the $1,000 tag (C1)
  { dur: Math.max(.6, sc[0].sceneDur - A), trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      sky(c, t, '#0a0f2e', '#24185a', '#43286f'); show(c, t, [[250, 420, 170, .2], [840, 620, 190, .9]]);
      fence(c, 1080, t); const z = 1 + t * .05; c.save(); c.translate(CX, 1500); c.scale(z, z); rocket(c, 0, 0, 1.25); c.restore();
      const p = M.seg(t, .05, .4, 'outBack'); if (p > 0) { c.save(); c.translate(CX, 560); c.rotate(.04); c.scale(p, p);
        c.fillStyle = GOLD; M.rr(c, -330, -120, 660, 240, 40); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(-270, 0, 18, 0, 7); c.fill();
        M.text(c, '$1,000', 20, 0, { size: 190, weight: 900, align: 'center', base: 'middle', color: INK, shadow: false }); c.restore(); }
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S1: Calgary city limits, NOT ALLOWED stamp (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const d = sc[1].sceneDur; map(c, mv(CITY, CITY2, M.seg(t, 0, d, 'outCubic')), { fill: M.seg(t, .7, 1.1, 'linear'), fillCol: RED, edge: '#ffffff', glow: .6, edgeW: 4 });
      chipIn(c, 'PERSONAL FIREWORKS', t, .05, 240, { size: 64, bg: NAVY, color: '#fff' });
      boxStamp(c, 'NOT ALLOWED', CX, 760, 120, M.seg(t, .7, 1.0, 'linear'), -.1, RED);
      chipIn(c, 'EVEN IF BOUGHT OUTSIDE CALGARY', t, d * .55, 1080, { size: 50, bg: GOLD, color: NAVY });
      M.source(c, MAPSRC, 40, 1450, { size: 22, maxW: 960 }); M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S2a: fine ticket slides in, counter to $1,000 (C3)
  { dur: L2a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      sky(c, t, '#090d26', '#1a1446', '#2c1d55');
      const x = M.lerp(1500, CX, M.seg(t, 0, .45, 'outCubic')); ticket(c, x, 790, .86, 1000, M.seg(t, .25, 1.4, 'linear'));
      chipIn(c, 'SETTING OFF FIREWORKS WITHOUT A PERMIT', t, .05, 230, { size: 44, bg: NAVY, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S2b: FINE RAISED stamp + SINCE SEPT 22, 2026 (C3)
  { dur: sc[2].sceneDur - L2a, trans: { kind: 'push', dur: .25 }, draw: (c, t) => {
      sky(c, t, '#090d26', '#1a1446', '#2c1d55'); const z = 1.05 + t * .03;
      c.save(); c.translate(CX, 820); c.scale(z, z); c.translate(-CX, -820); ticket(c, CX, 790, .86, 1000, 1); c.restore();
      chipIn(c, 'SETTING OFF FIREWORKS WITHOUT A PERMIT', t, -1, 230, { size: 44, bg: NAVY, color: '#fff' });
      stamp(c, 'FINE RAISED', CX, 700, 150, M.seg(t, .05, .35, 'linear'), -.12, GOLD);
      chipIn(c, 'SINCE SEPT 22, 2026', t, .4, 1130, { size: 60, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S3: calendar DEC 31, FIRST NEW YEAR'S EVE WITH THE NEW FINE (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      sky(c, t); show(c, t, [[180, 260, 140, .3], [900, 300, 150, 1.0]], 1.8);
      calendar(c, t, M.seg(t, 0, .35, 'linear'));
      const p = M.seg(t, .5, .8, 'linear'); if (p > 0) { c.save(); c.translate(CX, 1090); c.rotate(-.06); const k = M.lerp(1.8, 1, M.ease.outBack(M.clamp(p))); c.scale(k, k); c.globalAlpha = Math.min(1, p * 2.5);
        M.text(c, "FIRST NEW YEAR'S EVE", 0, -40, { size: 88, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 7, strokeColor: INK });
        M.text(c, 'WITH THE NEW FINE', 0, 50, { size: 88, weight: 900, align: 'center', base: 'middle', color: GOLD, stroke: 7, strokeColor: INK }); c.restore(); }
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S4: birthday cake with small sparklers, ALLOWED (C5)
  { dur: sc[4].sceneDur, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c1230'); g.addColorStop(1, '#4a2a4f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const gl = c.createRadialGradient(CX, 760, 0, CX, 760, 700); gl.addColorStop(0, 'rgba(255,210,140,.25)'); gl.addColorStop(1, 'rgba(255,210,140,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
      c.fillStyle = '#2a1a2e'; c.fillRect(0, 1060, W, H); const z = 1 + t * .03; c.save(); c.translate(CX, 1060); c.scale(z, z); cake(c, 0, 0, 1.15, t); c.restore();
      chipIn(c, 'SMALL BIRTHDAY CAKE SPARKLERS', t, .05, 210, { size: 52, bg: NAVY, color: '#fff' });
      tick(c, 330, 1180, 62, M.seg(t, .45, .75, 'linear'));
      const a = M.seg(t, .5, .8, 'linear'); if (a > 0) { c.save(); c.globalAlpha = a; M.text(c, 'ALLOWED', 420, 1180, { size: 110, weight: 900, base: 'middle', color: '#fff', stroke: 8, strokeColor: INK }); c.restore(); }
      const b = M.seg(t, .8, 1.1, 'linear'); if (b > 0) { c.save(); c.globalAlpha = b; M.text(c, 'if used responsibly', CX, 380, { size: 54, weight: 700, align: 'center', color: GOLD }); c.restore(); }
      M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S5a: map dive from the city to downtown (C6)
  { dur: L5a, trans: { kind: 'cut', dur: 0 }, draw: (c, t) => {
      const v = mv(CITY2, DT, M.seg(t, 0, L5a, 'inOutCubic')); map(c, v, { park: M.seg(t, L5a * .6, L5a, 'linear'), edge: '#ffffff', glow: .3, edgeW: 4 });
      chipIn(c, 'FREE CITY SHOW · MIDNIGHT', t, .05, 230, { size: 58, bg: GOLD, color: NAVY });
      M.source(c, MAPSRC, 40, 1450, { size: 22, maxW: 960 }); M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S5b: pin on Prince's Island Park + Eau Claire Plaza, bursts above (C6)
  { dur: sc[5].sceneDur - L5a, trans: { kind: 'whip', dur: .25 }, draw: (c, t) => {
      const v = mv(DT, DT2, M.seg(t, 0, 3, 'outCubic')); map(c, v, { park: 1, edge: '#ffffff', glow: .3, edgeW: 4 });
      const sp = PX(v, ISLAND[0], ISLAND[1]); show(c, t, [[sp.x - 290, sp.y - 230, 150, 0], [sp.x + 270, sp.y - 300, 170, .6], [sp.x + 20, sp.y - 400, 130, 1.1]], 1.7);
      const pp = M.seg(t, 0, .35, 'outBack'); if (pp > 0) { c.save(); c.translate(sp.x, sp.y - (1 - pp) * 120); c.fillStyle = GOLD; c.beginPath(); c.arc(0, -70, 42, 0, 7); c.fill(); c.beginPath(); c.moveTo(-34, -48); c.lineTo(0, 0); c.lineTo(34, -48); c.closePath(); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(0, -70, 16, 0, 7); c.fill(); c.restore(); }
      const lb = M.seg(t, .25, .55, 'linear'); if (lb > 0) { c.save(); c.globalAlpha = lb;
        M.text(c, "PRINCE'S ISLAND PARK", CX, sp.y + 70, { size: 66, weight: 900, align: 'center', color: '#fff', stroke: 7, strokeColor: INK });
        M.text(c, '+ EAU CLAIRE PLAZA', CX, sp.y + 150, { size: 58, weight: 800, align: 'center', color: GOLD, stroke: 6, strokeColor: INK }); c.restore(); }
      chipIn(c, 'FREE CITY SHOW · MIDNIGHT', t, -1, 230, { size: 58, bg: GOLD, color: NAVY });
      M.source(c, MAPSRC, 40, 1450, { size: 22, maxW: 960 }); M.source(c, SRC, 40, 1500, { size: 24, maxW: 960 });
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      sky(c, t); show(c, t, [[200, 300, 150, 0], [880, 380, 170, .7], [540, 1600, 160, 1.2]], 1.9);
      c.fillStyle = 'rgba(6,8,24,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, '$1,000: fair, or too much?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['fair,', 'fair', 'much?'], accent: GOLD });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 9) M.header(c, window.LOGO, W, H);
  if (info.index < 9) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const s = window.FILM.starts; return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .4, gain: -11 }, { t: .04, sfx: 'impact', gain: -5 }, { t: .35, sfx: 'pop', gain: -11 }, { t: .55, sfx: 'pop', gain: -12 }, { t: 1.1, sfx: 'pop', gain: -12 },
  { t: s[1] - .1, sfx: 'whoosh', gain: -10 }, { t: s[1] + .15, sfx: 'pop', gain: -10 },
  { t: s[2] - .1, sfx: 'whoosh', gain: -10 }, { t: s[2] + .75, sfx: 'stamp', gain: -7 },
  { t: s[3] - .1, sfx: 'whoosh', gain: -11 }, { t: s[3] + .25, sfx: 'ticks', dur: 1.1, gain: -13 }, { t: s[3] + 1.4, sfx: 'impact', gain: -7 },
  { t: s[4] - .1, sfx: 'whoosh', gain: -11 }, { t: s[4] + .1, sfx: 'stamp', gain: -7 },
  { t: s[5] - .1, sfx: 'whoosh', gain: -10 }, { t: s[5] + .2, sfx: 'thud', gain: -8 }, { t: s[5] + .6, sfx: 'stamp', gain: -7 },
  { t: s[6] - .1, sfx: 'whoosh', gain: -10 }, { t: s[6] + .5, sfx: 'pop', gain: -10 }, { t: s[6] + .8, sfx: 'swell', dur: 1.2, gain: -18 },
  { t: s[7] - .1, sfx: 'whoosh', gain: -10 }, { t: s[7] + .3, sfx: 'riser', dur: 1.6, gain: -16 },
  { t: s[8] - .1, sfx: 'whoosh', gain: -10 }, { t: s[8] + .15, sfx: 'pop', gain: -9 }, { t: s[8] + .7, sfx: 'pop', gain: -11 }, { t: s[8] + 1.2, sfx: 'pop', gain: -11 },
  { t: s[9] - .1, sfx: 'whoosh', gain: -12 },
]; })();
