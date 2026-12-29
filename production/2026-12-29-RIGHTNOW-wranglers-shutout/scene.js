/* 2026-12-29 Calgary Right Now (kind 2, last night's sport): "Shutout last night. Not the Flames."
 * Mon Dec 28, 2026: Calgary Wranglers 4, Henderson Silver Knights 0 at the Scotiabank Saddledome.
 * Goals: Nylander 1:02, Benning 10:29, Pavlychev 16:29 (all 1st), Morton 12:12 3rd (his 100th AHL point).
 * Owen Say stopped all 24 shots. Next: Henderson again Wed Dec 30 at the Saddledome (no start time shown).
 * Lead identity Data Explainer. No logos, no team marks, no jerseys, no player images: type, numbers and drawn shapes only.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-29-RIGHTNOW-wranglers-shutout.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.4, 4.4, 1.6, 2.4, 4.2, 2.6, 3.6];
const S = M.script([
  { text: "Four to nothing last night at the Saddledome. And it wasn't the Flames.", dur: DURS[0] },
  { text: "It was the Calgary Wranglers, the Flames' farm team, against the Henderson Silver Knights.", dur: DURS[1] },
  { text: 'Three goals in the first period.', dur: DURS[2] },
  { text: 'Their goalie stopped all twenty-four shots.', dur: DURS[3] },
  { text: "And Sam Morton's goal in the third was his hundredth point in the American Hockey League.", dur: DURS[4] },
  { text: 'They play Henderson again tomorrow, at the Saddledome.', dur: DURS[5] },
  { text: 'Have you been to a Wranglers game? Yes or no? Drop your thoughts below.', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.3 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a', ICEB = '#2f7fd6';
const SRC = 'Sources: CalgaryWranglers.com · Hockey.com · FlamesNation · Dec 29, 2026';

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

// ---------- drawn rink (plain ice, no logos), pushed in past every edge; slow push-in ----------
const NET = [CX, 600], SPOTS = [[215, 1010], [CX, 830], [CX + 285, 1010]];
function rink(c, t, dur) {
  const z = 1.04 + .06 * M.seg(t, 0, dur, 'linear');
  c.save(); c.translate(CX, 900); c.scale(z, z); c.translate(-CX, -900);
  c.fillStyle = '#e8f0f6'; c.fillRect(-200, -200, W + 400, H + 400);
  c.fillStyle = 'rgba(150,180,205,.18)'; for (let i = 0; i < 40; i++) { const x = (i * 197) % (W + 200) - 100, y = (i * 331) % (H + 200) - 100; c.fillRect(x, y, 140, 3); }
  // boards (rounded corners at the top), goal line, crease, net, blue line, red centre line, faceoff circles
  c.strokeStyle = '#9fb0c8'; c.lineWidth = 14; M.rr(c, 20, 140, W - 40, H + 400, 260); c.stroke();
  c.strokeStyle = RED; c.lineWidth = 8; c.beginPath(); c.moveTo(60, 600); c.lineTo(W - 60, 600); c.stroke();
  c.fillStyle = 'rgba(90,160,230,.35)'; c.beginPath(); c.moveTo(NET[0] - 110, 600); c.arc(NET[0], 600, 110, 0, Math.PI); c.closePath(); c.fill();
  c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.arc(NET[0], 600, 110, 0, Math.PI); c.stroke();
  c.fillStyle = '#ffffff'; c.strokeStyle = RED; c.lineWidth = 8; M.rr(c, NET[0] - 70, 540, 140, 60, 18); c.fill(); c.stroke();
  [[260, 880], [W - 260 - 60, 880]].forEach(([x, y]) => { c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 170, 0, 7); c.stroke(); c.fillStyle = RED; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); });
  c.fillStyle = ICEB; c.fillRect(-200, 1100, W + 400, 34);
  c.fillStyle = RED; c.fillRect(-200, 1760, W + 400, 34);
  c.restore();
}
// a puck flies from a shooting spot into the net, with a trail; goal light when it lands
function puckShot(c, t, t0, t1, from, lbl) {
  const p = M.seg(t, t0, t1, 'inOutCubic');
  const D = THUMB ? 1 : M.seg(t, t0 - .35, t0 - .05, 'outBack');
  if (D > 0) { c.save(); c.globalAlpha = Math.min(1, D); c.fillStyle = GOLD; c.beginPath(); c.arc(from[0], from[1], 54 * Math.min(1.1, D), 0, 7); c.fill();
    M.text(c, String(lbl[1]), from[0], from[1] + 2, { size: 64, weight: 900, align: 'center', base: 'middle', color: NAVY }); c.restore();
    M.text(c, lbl[0], from[0], from[1] - 92, { size: 44, weight: 800, align: 'center', base: 'middle', color: NAVY, alpha: Math.min(1, D) }); }
  if (p <= 0) return;
  const cx = (from[0] + NET[0]) / 2 + (from[0] < NET[0] ? -80 : 80), cy = (from[1] + NET[1]) / 2;
  const at = u => [(1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * cx + u * u * NET[0], (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * cy + u * u * (NET[1] + 20)];
  c.save(); c.strokeStyle = 'rgba(11,31,58,.55)'; c.lineWidth = 10; c.setLineDash([22, 16]); c.beginPath();
  for (let i = 0; i <= 30; i++) { const q = at(p * i / 30); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); c.restore();
  const q = at(p); c.fillStyle = '#111'; c.beginPath(); c.ellipse(q[0], q[1], 26, 18, 0, 0, 7); c.fill();
  if (p >= 1) { const g = M.seg(t, t1, t1 + .35, 'linear'); c.save(); c.globalAlpha = (1 - g) * .8 + .2; c.fillStyle = RED;
    c.beginPath(); c.arc(NET[0], 470, 46 + 20 * g, 0, 7); c.fill(); c.restore(); }
}

// ---------- flip score card ----------
function scoreCards(c, t, rows) {
  rows.forEach(([n, v, col], i) => {
    const k = THUMB ? 1 : M.seg(t, .05 + i * .18, .4 + i * .18, 'outBack'); if (k <= 0) return; const y = 560 + i * 270;
    c.save(); c.translate(CX, y + 115); c.scale(1, Math.max(.02, Math.min(1, k))); c.translate(-CX, -(y + 115));
    M.rr(c, 90, y, 840, 230, 26); c.fillStyle = col ? 'rgba(242,182,50,.18)' : 'rgba(255,255,255,.08)'; c.fill();
    c.lineWidth = col ? 7 : 3; c.strokeStyle = col || 'rgba(255,255,255,.35)'; c.stroke();
    M.text(c, n, 140, y + 115, { size: 92, weight: 900, base: 'middle', color: '#fff' });
    M.text(c, v, 880, y + 115, { size: 160, weight: 900, base: 'middle', align: 'right', color: col || '#fff' }); c.restore(); });
}
// a score that flips from one value to the next at time tf (vertical flip)
function flipScore(c, t, a, b, tf, y, col) {
  const k = THUMB ? 1 : M.seg(t, tf, tf + .3, 'inOutCubic'), s = k < .5 ? a : b, sy = Math.abs(Math.cos(k * Math.PI));
  c.save(); c.translate(CX, y); c.scale(1, Math.max(.03, sy)); M.text(c, s, 0, 0, { size: 300, weight: 900, align: 'center', base: 'middle', color: k < .5 ? '#fff' : col }); c.restore();
  if (k >= 1) { const g = M.seg(t, tf + .3, tf + .7, 'outCubic'); c.save(); c.globalAlpha = (1 - g) * .7; c.strokeStyle = col; c.lineWidth = 10; c.beginPath(); c.arc(CX, y, 200 + g * 220, 0, 7); c.stroke(); c.restore(); }
}


const L4 = sc[4].sceneDur, D4 = [L4 * .45, L4 * .55];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 4–0 slamming in, hook words punching, two chips (C1, C2)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); if (THUMB) c.translate(0, 110);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 830); c.scale(s, s); M.text(c, '4–0', 0, 0, { size: 380, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, 'Shutout last night. Not the Flames.', THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 900, every: .08, highlight: ['flames.'], accent: GOLD });
      chipIn(c, 'WRANGLERS 4 · SILVER KNIGHTS 0', t, .35, 1060, { size: 58, bg: GOLD, color: NAVY });
      chipIn(c, 'LAST NIGHT · MON DEC 28', t, .55, 1165, { size: 54, bg: '#fff', color: NAVY });
  } },
  // S1 RESULT: flip score cards, venue + farm-team chips (C1, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      chipIn(c, 'SADDLEDOME', t, .05, 380, { size: 66, bg: '#fff', color: NAVY });
      scoreCards(c, t, [['WRANGLERS', '4', GOLD], ['HENDERSON', '0', null]]);
      chipIn(c, "THE FLAMES' AHL FARM TEAM", t, 1.2, 1110, { size: 58, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 FIRST PERIOD: drawn rink, three numbered pucks into the net (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      rink(c, t, sc[2].sceneDur);
      const d = Math.max(1.2, sc[2].sceneDur - .5), q = d / 3;
      puckShot(c, t, .2, .2 + q * .8, SPOTS[0], ['NYLANDER 1:02', 1]);
      puckShot(c, t, .2 + q, .2 + q * 1.8, SPOTS[1], ['BENNING 10:29', 2]);
      puckShot(c, t, .2 + q * 2, .2 + q * 2.8, SPOTS[2], ['PAVLYCHEV 16:29', 3]);
      c.save(); c.fillStyle = 'rgba(11,31,58,.88)'; M.rr(c, 70, 215, W - 260, 230, 30); c.fill(); c.restore();
      M.kinetic(c, '3 goals in the 1st period', t, CX, 265, { t0: -.1, size: 92, maxW: 820, every: .06, highlight: ['1st'], accent: GOLD });
      M.source(c, 'Drawn rink, illustrative · ' + SRC, 40, 1560, { size: 22, maxW: 1000, color: NAVY });
  } },
  // S3 THE GOALIE: Owen Say, save counter to 24, SHUTOUT stamp (C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Owen Say', t, CX, 330, { t0: -.15, size: 130, maxW: 900, every: .1 });
      M.counter(c, 24, THUMB ? 1 : M.seg(t, .15, 1.2, 'linear'), CX, 700, { size: 300, weight: 900, base: 'middle', color: '#fff', ease: 'linear', slam: true });
      M.text(c, 'SAVES', CX, 880, { size: 64, weight: 900, align: 'center', color: GOLD });
      const k = THUMB ? 1 : M.seg(t, 1.25, 1.5, 'outBack'), sh = t > 1.45 && t < 1.7 ? Math.sin(t * 90) * 8 : 0;
      if (k > 0) { c.save(); c.translate(CX + sh, 1060); c.rotate(-.06); const z = M.lerp(1.6, 1, Math.min(1, k)); c.scale(z, z); c.globalAlpha = Math.min(1, k);
        M.rr(c, -330, -85, 660, 170, 24); c.lineWidth = 10; c.strokeStyle = GOLD; c.stroke();
        M.text(c, 'SHUTOUT', 0, 4, { size: 112, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4a MORTON: name + goal chip (C6)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Sam Morton', t, CX, 560, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, 'GOAL · 3RD PERIOD · 12:12', t, .3, 900, { size: 62, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4b MILESTONE: 99 flips to 100 AHL career points (C7)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.text(c, 'AHL CAREER POINTS', CX, 470, { size: 76, weight: 900, align: 'center', color: '#fff' });
      flipScore(c, t, '99', '100', .35, 800, GOLD);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 NEXT: again tomorrow, Wed Dec 30, Saddledome (C8)
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      M.kinetic(c, 'Again tomorrow', t, CX, 470, { t0: -.15, size: 140, maxW: 900, every: .1, highlight: ['tomorrow'], accent: GOLD });
      chipIn(c, 'VS HENDERSON', t, .3, 860, { size: 84, bg: GOLD, color: NAVY });
      chipIn(c, 'WED DEC 30 · SADDLEDOME', t, .5, 1030, { size: 66, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.3 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Been to a Wranglers game? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['wranglers', 'yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 8) M.header(c, window.LOGO, W, H);
  if (info.index < 8) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 }, { t: .6, sfx: 'pop', gain: -11 },
  { t: 0.4, sfx: 'crowd_murmur', dur: st[1], gain: -24 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .2, sfx: 'pop', gain: -10 }, { t: st[1] + 1.25, sfx: 'stamp', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .25, sfx: 'whoosh', gain: -15 }, { t: st[2] + .6, sfx: 'whoosh', gain: -15 }, { t: st[2] + 1.0, sfx: 'impact', gain: -9 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .15, sfx: 'ticks', dur: 1.0, gain: -16 }, { t: st[3] + 1.3, sfx: 'stamp', gain: -6 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .35, sfx: 'pop', gain: -10 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .15, sfx: 'ticks', dur: .2, gain: -15 }, { t: st[5] + .5, sfx: 'impact', gain: -6 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .35, sfx: 'pop', gain: -10 }, { t: st[6] + .55, sfx: 'pop', gain: -10 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
