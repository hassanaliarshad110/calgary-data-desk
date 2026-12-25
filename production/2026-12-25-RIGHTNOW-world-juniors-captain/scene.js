/* 2026-12-25 Calgary Right Now (kind 2, Calgary sport milestone): "Canada's captain: a Flames pick."
 * Cole Reschny (Flames, 18th overall 2025) captains Canada at the 2027 World Junior Championship; Flames pick Carson Carels (6th overall 2026)
 * and 17-year-old Calgary defenceman Landon DuPont are on the roster; camp in Calgary Dec 13-20; Canada opens Sat Dec 26 vs Switzerland, 5 p.m. MT, Rogers Place.
 * Lead identity Data Explainer (letter slam, kinetic hook, counters, stamp) + schematic Alberta pins + game card.
 * No logos, no maple leaf, no jerseys, no player images: type, numbers and drawn shapes only. The "C" is a plain stitched letter (no flames).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-25-RIGHTNOW-world-juniors-captain.md, C1-C11).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 3.6, 3.9, 3.2, 4.4, 3.0];
const S = M.script([
  { text: "Team Canada's world junior captain is a Calgary Flames pick.", dur: DURS[0] },
  { text: "Cole Reschny, the Flames' eighteenth overall pick, is the captain.", dur: DURS[1] },
  { text: "Flames pick Carson Carels made the team too.", dur: DURS[2] },
  { text: 'And seventeen-year-old defenceman Landon DuPont is from Calgary.', dur: DURS[3] },
  { text: "Canada opens tomorrow against Switzerland, at five in the afternoon.", dur: DURS[4] },
  { text: 'Gold for Canada? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a';
const SRC = 'Sources: Hockey Canada · NHL.com · Calgary Flames · TSN · Dec 2026';

// ---------- background: night arena, dot texture, sweeping spotlights (full bleed) ----------
function arenaBg(c, t, o = {}) {
  const g = c.createRadialGradient(CX, 860, 80, CX, 860, 1350);
  g.addColorStop(0, o.tint === 'red' ? '#3a1f33' : o.tint === 'gold' ? '#2a3a55' : '#16325a'); g.addColorStop(1, '#060e1c');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.05)'; const off = (t * 12) % 28;
  for (let y = -28; y < H; y += 28) for (let x = (y / 28) % 2 ? 14 : 0; x < W; x += 28) { c.beginPath(); c.arc(x, y + off, 3, 0, 7); c.fill(); }
  for (let i = 0; i < 2; i++) { const a = Math.sin(t * .9 + i * 2.2) * .35 + (i ? .4 : -.4); c.save(); c.translate(i ? W - 60 : 60, -40); c.rotate(a);
    const sg = c.createLinearGradient(0, 0, 0, 1700); sg.addColorStop(0, 'rgba(255,240,200,.16)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
    c.fillStyle = sg; c.beginPath(); c.moveTo(-30, 0); c.lineTo(30, 0); c.lineTo(260, 1700); c.lineTo(-260, 1700); c.closePath(); c.fill(); c.restore(); }
}
function chipIn(c, s, t, t0, y, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- the captain's letter: plain stitched "C" (red fill, white edge, dashed stitch line) ----------
function bigC(c, x, y, size, k) {
  c.save(); c.translate(x, y); const s = M.lerp(1.3, 1, Math.min(1, k)); c.scale(s, s); c.globalAlpha = Math.min(1, Math.max(0, k * 1.5));
  c.font = M.font(size, 900); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineJoin = 'round'; c.lineWidth = size * .16; c.strokeStyle = '#ffffff'; c.strokeText('C', 0, 0);
  c.fillStyle = RED; c.fillText('C', 0, 0);
  c.setLineDash([size * .03, size * .025]); c.lineWidth = size * .012; c.strokeStyle = 'rgba(255,255,255,.85)'; c.strokeText('C', 0, 0); c.setLineDash([]);
  c.restore();
}

// ---------- schematic Alberta (simplified outline, real coordinates of the three cities) ----------
const LON0 = -115, LAT0 = 52.3, KX = 180 * Math.cos(52.3 * Math.PI / 180), KY = 180, MY = 860;
const P = (lat, lon) => [CX + (lon - LON0) * KX, MY - (lat - LAT0) * KY];
const AB = [[49, -110], [60, -110], [60, -120], [53.8, -120], [53.4, -119.2], [52.85, -118.4], [52.3, -117.6], [51.8, -116.8], [51.3, -116.2], [50.7, -115.4], [50.2, -114.8], [49.6, -114.6], [49, -114.06]];
const CITIES = { CALGARY: [51.05, -114.07], 'RED DEER': [52.27, -113.81], EDMONTON: [53.55, -113.49] };
function alberta(c, t, dur) {
  const z = 1 + .06 * M.seg(t, 0, dur, 'linear'); c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  c.beginPath(); AB.forEach(([la, lo], i) => { const [x, y] = P(la, lo); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = 'rgba(69,120,190,.20)'; c.fill(); c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.55)'; c.stroke();
  const pin = (name, col, t0, labelDx) => { const [x, y] = P(...CITIES[name]); const k = THUMB ? 1 : M.seg(t, t0, t0 + .35, 'outBack'); if (k <= 0) return;
    const dy = (1 - Math.min(1, k)) * -120; c.save(); c.globalAlpha = Math.min(1, k);
    for (let i = 0; i < 2; i++) { const r = ((t * .9) + i / 2) % 1; c.save(); c.globalAlpha = (1 - r) * .5 * Math.min(1, k); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 20 + r * 120, 0, 7); c.stroke(); c.restore(); }
    c.fillStyle = col; c.beginPath(); c.arc(x, y - 70 + dy, 30, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 24, y - 52 + dy); c.lineTo(x + 24, y - 52 + dy); c.lineTo(x, y + dy); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y - 70 + dy, 11, 0, 7); c.fill();
    M.text(c, name, x + labelDx, y - 60, { size: 46, weight: 900, align: labelDx < 0 ? 'right' : 'left', base: 'middle', color: '#fff', stroke: 8, strokeColor: '#06101f' });
    c.restore(); };
  pin('CALGARY', GOLD, .05, -56); pin('RED DEER', RED, .35, -56); pin('EDMONTON', RED, .55, -56);
  c.restore();
}

const L1 = sc[1].sceneDur, L4 = sc[4].sceneDur;
const D1 = [L1 * .5, L1 * .5], D4 = [L4 * .5, L4 * .5];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): giant stitched C slamming in, hook words punching, chip (C1, C7)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' }); if (THUMB) c.translate(0, 60);
      bigC(c, CX, 870, 430, THUMB ? 1 : .6 + .4 * M.seg(t, 0, .3, 'outBack'));
      M.kinetic(c, "Canada's captain: a Flames pick", THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 900, every: .08, highlight: ['flames', 'pick'], accent: GOLD });
      chipIn(c, 'WORLD JUNIORS START DEC 26', t, .4, 1175, { size: 62, bg: '#fff', color: NAVY });
  } },
  // S1a COLE RESCHNY: 0 -> 18 overall pick (C2)
  { dur: D1[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Cole Reschny', t, CX, 380, { t0: -.2, size: 124, maxW: 900, every: .08 });
      M.counter(c, 18, M.seg(t, .1, D1[0] * .7), CX, 720, { size: 340, weight: 900, color: GOLD, slam: true, decimals: 0 });
      M.text(c, 'OVERALL PICK', CX, 990, { size: 92, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, 'FLAMES · 2025 DRAFT', t, D1[0] * .55, 1140, { size: 64, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S1b CAPTAIN: the C stamps on (C1)
  { dur: D1[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      M.text(c, 'COLE RESCHNY', CX, 330, { size: 92, weight: 900, align: 'center', color: '#fff' });
      const k = M.seg(t, .1, .4, 'outBack'), sh = t > .35 && t < .6 ? Math.sin(t * 90) * 8 : 0;
      c.save(); c.translate(sh, 0); bigC(c, CX, 700, 400, k); c.restore();
      M.text(c, 'CAPTAIN', CX, 990, { size: 130, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .35, .55) });
      chipIn(c, 'TEAM CANADA · 2027 WORLD JUNIORS', t, .55, 1150, { size: 54, bg: RED, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 CARSON CARELS: 0 -> 6 overall pick, defence (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Carson Carels', t, CX, 380, { t0: -.2, size: 124, maxW: 900, every: .08 });
      M.counter(c, 6, M.seg(t, .1, sc[2].speech * .45), CX, 700, { size: 340, weight: 900, color: GOLD, slam: true, decimals: 0 });
      M.text(c, 'OVERALL PICK', CX, 960, { size: 92, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, 'FLAMES · 2026 DRAFT', t, sc[2].speech * .4, 1090, { size: 64, bg: GOLD, color: NAVY });
      chipIn(c, 'DEFENCE', t, sc[2].speech * .7, 1190, { size: 56, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 LANDON DUPONT: 17, defence, hometown Calgary (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      M.kinetic(c, 'Landon DuPont', t, CX, 380, { t0: -.2, size: 124, maxW: 900, every: .08 });
      M.counter(c, 17, M.seg(t, .1, sc[3].speech * .5), CX, 680, { size: 300, weight: 900, color: '#fff', slam: true, decimals: 0 });
      M.text(c, 'YEARS OLD', CX, 920, { size: 84, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, 'DEFENCE', t, sc[3].speech * .35, 1040, { size: 56, bg: '#fff', color: NAVY });
      chipIn(c, 'HOMETOWN: CALGARY', t, sc[3].speech * .65, 1160, { size: 72, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4a WHERE: schematic Alberta, camp in Calgary, tournament in Edmonton + Red Deer (C6, C7, C9)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t); alberta(c, t, D4[0]);
      chipIn(c, "CANADA'S CAMP: CALGARY · DEC 13–20", t, .1, 300, { size: 50, bg: GOLD, color: NAVY });
      chipIn(c, 'TOURNAMENT: EDMONTON + RED DEER · DEC 26 – JAN 5', t, .45, 390, { size: 40, bg: RED, color: '#fff' });
      M.source(c, 'Simplified outline, not to scale · ' + SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4b GAME CARD: Canada vs Switzerland, Sat Dec 26, 5 PM MT, Rogers Place (C8)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      M.text(c, 'TOMORROW', CX, 320, { size: 96, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .05, .3) });
      const k = M.seg(t, .1, .45, 'outBack');
      c.save(); c.translate(CX, 720); c.scale(1, Math.max(.02, Math.min(1, k))); c.translate(-CX, -720);
      M.text(c, 'CANADA', CX, 500, { size: 150, weight: 900, align: 'center', base: 'middle', color: '#fff' });
      M.text(c, 'vs', CX, 630, { size: 80, weight: 800, align: 'center', base: 'middle', color: GOLD });
      M.text(c, 'SWITZERLAND', CX, 760, { size: 128, weight: 900, align: 'center', base: 'middle', color: '#fff', maxW: 940 });
      c.restore();
      chipIn(c, 'SAT DEC 26 · 5 PM MT', t, .45, 960, { size: 72, bg: RED, color: '#fff' });
      chipIn(c, 'ROGERS PLACE, EDMONTON', t, .65, 1080, { size: 60, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Gold for Canada? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.05, sfx: 'impact', gain: -4 }, { t: .45, sfx: 'pop', gain: -11 },
  { t: 0.4, sfx: 'crowd_murmur', dur: st[1], gain: -24 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .15, sfx: 'ticks', dur: D1[0] * .55, gain: -15 }, { t: st[1] + D1[0] * .7, sfx: 'impact', gain: -7 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .38, sfx: 'stamp', gain: -6 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .15, sfx: 'ticks', dur: sc[2].speech * .3, gain: -15 }, { t: st[3] + sc[2].speech * .45, sfx: 'impact', gain: -7 }, { t: st[3] + sc[2].speech * .7, sfx: 'pop', gain: -10 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + sc[3].speech * .5, sfx: 'impact', gain: -8 }, { t: st[4] + sc[3].speech * .65, sfx: 'pop', gain: -10 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .2, sfx: 'pop', gain: -11 }, { t: st[5] + .5, sfx: 'pop', gain: -11 }, { t: st[5] + .7, sfx: 'pop', gain: -11 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .4, sfx: 'stamp', gain: -6 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
