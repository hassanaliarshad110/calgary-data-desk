/* 2026-12-27 Calgary Right Now (kind 2, last night's sport): "Flames won. Here's the catch."
 * Sat Dec 26, 2026: Flames 2, Canucks 1 at the Scotiabank Saddledome. Both Calgary goals by defencemen:
 * Simon Nemec (power play, 16:22 of the 2nd, 1-1) and Jake Middleton (13:35 of the 3rd, 6:25 left, winner).
 * Ended a five-game losing streak (0-3-2). Wolf 23 saves. Next: Sharks, Tue Dec 29, 7 p.m. ABT, Saddledome.
 * Lead identity Data Explainer (score slam, kinetic hook, flip score cards, drawn rink with puck paths, stamp, game card).
 * No logos, no team marks, no jerseys, no player images: type, numbers and drawn shapes only.
 * Continuity: gold = Calgary / the win; red = the losing streak; ice-blue = drawn rink lines.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-27-RIGHTNOW-flames-defence-goals.md, C1-C9).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g,h */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.2, 2.4, 2.0, 3.0, 2.6, 2.0, 2.6, 3.3];
const S = M.script([
  { text: "The Flames won last night. Here's the catch.", dur: DURS[0] },
  { text: 'They beat Vancouver two to one at the Saddledome.', dur: DURS[1] },
  { text: 'Both Calgary goals came from defencemen.', dur: DURS[2] },
  { text: 'Simon Nemec tied it on the power play in the second period.', dur: DURS[3] },
  { text: 'Then Jake Middleton scored the winner, late in the third.', dur: DURS[4] },
  { text: 'It ended a five-game losing streak.', dur: DURS[5] },
  { text: 'Next up, the Sharks, Tuesday at seven in the evening.', dur: DURS[6] },
  { text: 'Player of the game: Nemec or Middleton? Drop your thoughts below.', dur: DURS[7] },
], { lead: .25, gap: .2, tail: 1.3 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a', ICEB = '#2f7fd6';
const SRC = 'Sources: NHL.com · CalgaryFlames.com · The Hockey News · Dec 27, 2026';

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
const NET = [CX, 600], SPOTS = [[250, 1117], [CX + 250, 1117]];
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
    M.text(c, 'D', from[0], from[1] + 2, { size: 64, weight: 900, align: 'center', base: 'middle', color: NAVY }); c.restore();
    M.text(c, lbl, from[0], from[1] - 92, { size: 44, weight: 800, align: 'center', base: 'middle', color: NAVY, alpha: Math.min(1, D) }); }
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

const L3 = sc[3].sceneDur, L4 = sc[4].sceneDur;
const D3 = [L3 * .45, L3 * .55], D4 = [L4 * .45, L4 * .55];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 2–1 already slamming in, hook words punching, two chips (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); if (THUMB) c.translate(0, 110);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 830); c.scale(s, s); M.text(c, '2–1', 0, 0, { size: 380, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, "Flames won. Here's the catch.", THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 900, every: .08, highlight: ['catch.'], accent: GOLD });
      chipIn(c, 'FLAMES 2 · CANUCKS 1', t, .35, 1060, { size: 66, bg: GOLD, color: NAVY });
      chipIn(c, 'LAST NIGHT · SAT DEC 26', t, .55, 1165, { size: 54, bg: '#fff', color: NAVY });
  } },
  // S1 RESULT: flip score cards, venue + saves (C1, C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      chipIn(c, 'BOXING DAY · SADDLEDOME', t, .05, 380, { size: 62, bg: '#fff', color: NAVY });
      scoreCards(c, t, [['FLAMES', '2', GOLD], ['CANUCKS', '1', null]]);
      chipIn(c, 'WOLF: 23 SAVES', t, .7, 1180, { size: 60, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 THE CATCH: drawn rink, two pucks from the blue line into the net (C4, C6)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      rink(c, t, sc[2].sceneDur);
      const d = sc[2].sceneDur; puckShot(c, t, .35, .35 + d * .25, SPOTS[0], 'NEMEC'); puckShot(c, t, .35 + d * .32, .35 + d * .57, SPOTS[1], 'MIDDLETON');
      c.save(); c.fillStyle = 'rgba(11,31,58,.88)'; M.rr(c, 70, 215, W - 260, 230, 30); c.fill(); c.restore();
      M.kinetic(c, 'Both goals: defencemen', t, CX, 265, { t0: -.1, size: 92, maxW: 820, every: .08, highlight: ['defencemen'], accent: GOLD });
      M.source(c, 'Drawn rink, illustrative · ' + SRC, 40, 1560, { size: 22, maxW: 1000, color: NAVY });
  } },
  // S3a NEMEC: name + DEFENCEMAN (C4, C5)
  { dur: D3[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Simon Nemec', t, CX, 520, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, 'DEFENCEMAN', t, .25, 880, { size: 80, bg: GOLD, color: NAVY });
      chipIn(c, 'TIES IT', t, .45, 1030, { size: 70, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3b NEMEC: 0–1 flips to 1–1, power play chip (C5)
  { dur: D3[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.text(c, 'FLAMES – CANUCKS', CX, 470, { size: 70, weight: 900, align: 'center', color: '#fff' });
      flipScore(c, t, '0–1', '1–1', .25, 780, GOLD);
      chipIn(c, 'POWER PLAY · 2ND PERIOD · 16:22', t, .55, 1080, { size: 54, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4a MIDDLETON: name + DEFENCEMAN (C4, C7)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Jake Middleton', t, CX, 520, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, 'DEFENCEMAN', t, .25, 880, { size: 80, bg: GOLD, color: NAVY });
      chipIn(c, 'THE WINNER', t, .45, 1030, { size: 70, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4b MIDDLETON: 1–1 flips to 2–1, time chip (C7)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.text(c, 'FLAMES – CANUCKS', CX, 470, { size: 70, weight: 900, align: 'center', color: '#fff' });
      flipScore(c, t, '1–1', '2–1', .2, 780, GOLD);
      chipIn(c, '3RD PERIOD · 13:35 · 6:25 LEFT', t, .5, 1080, { size: 54, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 THE STREAK: 5-GAME SKID: OVER stamp (C8)
  { dur: sc[5].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      for (let i = 0; i < 5; i++) { const a = THUMB ? 1 : M.seg(t, i * .06, i * .06 + .2); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(224,58,62,.85)';
        c.beginPath(); c.arc(CX - 320 + i * 160, 470, 58, 0, 7); c.fill(); c.restore(); }
      const k = THUMB ? 1 : M.seg(t, .3, .6, 'outBack'), sh = t > .55 && t < .85 ? Math.sin(t * 90) * 8 : 0;
      if (k > 0) { c.save(); c.translate(CX + sh, 860); c.rotate(-.06); c.scale(M.lerp(1.6, 1, Math.min(1, k)), M.lerp(1.6, 1, Math.min(1, k))); c.globalAlpha = Math.min(1, k);
        M.rr(c, -440, -200, 880, 400, 30); c.lineWidth = 12; c.strokeStyle = GOLD; c.stroke();
        M.text(c, '5-GAME SKID:', 0, -70, { size: 104, weight: 900, align: 'center', base: 'middle', color: '#fff' });
        M.text(c, 'OVER', 0, 80, { size: 170, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
      chipIn(c, '0-3-2 IN THOSE FIVE', t, .8, 1170, { size: 56, bg: RED, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S6 NEXT: Sharks, Tue Dec 29, 7 PM, Saddledome (C9)
  { dur: sc[6].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      M.kinetic(c, 'Next: Sharks', t, CX, 470, { t0: -.15, size: 140, maxW: 900, every: .1, highlight: ['sharks'], accent: GOLD });
      chipIn(c, 'TUE DEC 29 · 7 PM', t, .3, 860, { size: 92, bg: GOLD, color: NAVY });
      chipIn(c, 'SADDLEDOME', t, .5, 1040, { size: 80, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S7 QUESTION: no end card (under 2:00); hold ~1.3 s after the voice
  { dur: sc[7].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Player of the game: Nemec or Middleton?', M.seg(t, 0, sc[7].sceneDur, 'linear'), W, H, { highlight: ['nemec', 'middleton?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 9) M.header(c, window.LOGO, W, H);
  if (info.index < 9) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 }, { t: .6, sfx: 'pop', gain: -11 },
  { t: 0.4, sfx: 'crowd_murmur', dur: st[1], gain: -24 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .2, sfx: 'pop', gain: -10 }, { t: st[1] + .75, sfx: 'stamp', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .4, sfx: 'whoosh', gain: -14 }, { t: st[2] + .4 + sc[2].sceneDur * .32, sfx: 'whoosh', gain: -14 }, { t: st[2] + .35 + sc[2].sceneDur * .57, sfx: 'impact', gain: -8 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .3, sfx: 'pop', gain: -10 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .05, sfx: 'ticks', dur: .2, gain: -15 }, { t: st[4] + .4, sfx: 'impact', gain: -7 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .3, sfx: 'pop', gain: -10 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .05, sfx: 'ticks', dur: .15, gain: -15 }, { t: st[6] + .35, sfx: 'impact', gain: -7 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .6, sfx: 'stamp', gain: -5 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -10 }, { t: st[8] + .35, sfx: 'pop', gain: -10 }, { t: st[8] + .55, sfx: 'pop', gain: -10 },
  { t: st[9] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
