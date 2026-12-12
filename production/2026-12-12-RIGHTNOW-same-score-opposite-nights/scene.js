/* 2026-12-12 Calgary Right Now (kind 2, last night's sport): "Same score, two Calgary teams, last night."
 * Fri Dec 11, 2026: Flyers 4, Flames 0 in Philadelphia (Flyers goalie stopped all 33 Calgary shots);
 * Hitmen 4, Americans 0 in Kennewick, Washington (Aidan Hesse 18 saves, first career WHL shutout). Flames next: at Buffalo, Tue Dec 15.
 * Lead identity Data Explainer (counter slams, kinetic hook, flip score cards, stamp) + schematic pin drops (no map, no route).
 * No logos, no team marks, no player images: type, numbers and drawn shapes only.
 * Continuity: red = the Flames' night (loss); gold = the Hitmen's night (win / shutout).
 * Every on-screen figure maps to the audited claims table (packages/2026-12-12-RIGHTNOW-same-score-opposite-nights.md, C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [2.0, 3.0, 2.3, 3.2, 5.0, 1.9, 2.2];
const S = M.script([
  { text: 'Same score, two Calgary teams, last night.', dur: DURS[0] },
  { text: 'In Philadelphia, the Flames were shut out, four to nothing.', dur: DURS[1] },
  { text: "The Flyers' goalie stopped all thirty-three Calgary shots.", dur: DURS[2] },
  { text: 'In Kennewick, Washington, the Calgary Hitmen won four to nothing.', dur: DURS[3] },
  { text: 'Goalie Aidan Hesse stopped all eighteen shots, his first career shutout in the Western Hockey League.', dur: DURS[4] },
  { text: 'The Flames play in Buffalo on Tuesday.', dur: DURS[5] },
  { text: 'Will they bounce back? Yes or no?', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.3 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a';
const SRC = 'Sources: NHL.com · AP · Calgary Hitmen · Tri-City Americans · Dec 12, 2026';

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

// ---------- schematic pin (not a map): a pin drops on a faint grid with ripples; no travel route implied ----------
function route(c, t, dur, from, to, label, col) {
  c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y <= H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const [x1, y1] = to, z = 1 + .08 * M.seg(t, 0, dur, 'linear');
  c.save(); c.translate(x1, y1); c.scale(z, z); c.translate(-x1, -y1);
  for (let i = 0; i < 3; i++) { const r = ((t * .9) + i / 3) % 1; c.save(); c.globalAlpha = (1 - r) * .6; c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(x1, y1, 50 + r * 260, 0, 7); c.stroke(); c.restore(); }
  const pk = THUMB ? 1 : M.seg(t, .05, .4, 'outBack');
  if (pk > 0) { const dy = (1 - Math.min(1, pk)) * -160; c.save(); c.globalAlpha = Math.min(1, pk);
    c.fillStyle = col; c.beginPath(); c.arc(x1, y1 - 150 + dy, 52, 0, 7); c.fill(); c.beginPath(); c.moveTo(x1 - 40, y1 - 120 + dy); c.lineTo(x1 + 40, y1 - 120 + dy); c.lineTo(x1, y1 + dy); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x1, y1 - 150 + dy, 20, 0, 7); c.fill(); c.restore(); }
  c.restore();
}

// ---------- flip score card ----------
function scoreCards(c, t, rows) {
  rows.forEach(([n, v, col], i) => {
    const k = M.seg(t, .05 + i * .18, .4 + i * .18, 'outBack'); if (k <= 0) return; const y = 560 + i * 270;
    c.save(); c.translate(CX, y + 115); c.scale(1, Math.max(.02, Math.min(1, k))); c.translate(-CX, -(y + 115));
    M.rr(c, 90, y, 840, 230, 26); c.fillStyle = col ? (col === GOLD ? 'rgba(242,182,50,.18)' : 'rgba(224,58,62,.18)') : 'rgba(255,255,255,.08)'; c.fill();
    c.lineWidth = col ? 7 : 3; c.strokeStyle = col || 'rgba(255,255,255,.35)'; c.stroke();
    M.text(c, n, 140, y + 115, { size: 92, weight: 900, base: 'middle', color: '#fff' });
    M.text(c, v, 880, y + 115, { size: 160, weight: 900, base: 'middle', align: 'right', color: col || '#fff' }); c.restore(); });
}

// line splits: line 1 → route + score (S1, S2); line 3 → route + score (S4, S5); line 4 → saves + stamp (S6, S7)
const L1 = sc[1].sceneDur, L3 = sc[3].sceneDur, L4 = sc[4].sceneDur;
const D1 = [L1 * .5, L1 * .5], D3 = [L3 * .5, L3 * .5], D4 = [L4 * .5, L4 * .5];
const ORIGIN = [250, 1150];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 4–0 already slamming in, hook words punching, two result chips (C1, C2, C4)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t); if (THUMB) c.translate(0, 110);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 830); c.scale(s, s); M.text(c, '4–0', 0, 0, { size: 380, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, 'Same score. Opposite nights.', THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 900, every: .09, highlight: ['opposite'], accent: RED });
      chipIn(c, 'FLAMES: LOST 4–0', t, .35, 1035, { size: 66, bg: RED, color: '#fff' });
      chipIn(c, 'HITMEN: WON 4–0', t, .55, 1135, { size: 66, bg: GOLD, color: NAVY });
      chipIn(c, 'LAST NIGHT · FRI DEC 11', t, .75, 1228, { size: 50, bg: '#fff', color: NAVY });
  } },
  // S1 WHERE: schematic route Calgary → Philadelphia (C2)
  { dur: D1[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' }); route(c, t, D1[0], null, [CX, 900], 'PHILADELPHIA', RED);
      chipIn(c, 'PHILADELPHIA', t, .3, 1080, { size: 80, bg: RED, color: '#fff' });
      chipIn(c, 'FLAMES · FRI DEC 11', t, .05, 330, { size: 60, bg: '#fff', color: NAVY });
  } },
  // S2 RESULT: FLYERS 4 · FLAMES 0 (C2)
  { dur: D1[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      M.text(c, 'SHUT OUT', CX, 380, { size: 110, weight: 900, align: 'center', color: RED, alpha: M.seg(t, .3, .5) });
      scoreCards(c, t, [['FLYERS', '4', null], ['FLAMES', '0', RED]]);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 THE WALL: Flyers goalie, 0 → 33 saves on 33 Flames shots (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      chipIn(c, 'FLYERS GOALIE', t, .0, 380, { size: 70, bg: '#fff', color: NAVY });
      M.counter(c, 33, M.seg(t, .1, sc[2].speech * .8), CX, 700, { size: 340, weight: 900, color: '#fff', slam: true, decimals: 0 });
      M.text(c, 'SAVES', CX, 1000, { size: 96, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, '33 FLAMES SHOTS · 0 GOALS', t, sc[2].speech * .8, 1150, { size: 60, bg: RED, color: '#fff' });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4 WHERE: schematic route Calgary → Kennewick, Wash. (C4)
  { dur: D3[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); route(c, t, D3[0], null, [CX, 900], 'KENNEWICK', GOLD);
      chipIn(c, 'KENNEWICK, WASH.', t, .3, 1080, { size: 80, bg: GOLD, color: NAVY });
      chipIn(c, 'HITMEN · FRI DEC 11', t, .05, 330, { size: 60, bg: '#fff', color: NAVY });
  } },
  // S5 RESULT: HITMEN 4 · AMERICANS 0 (C4)
  { dur: D3[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.text(c, 'SHUTOUT WIN', CX, 380, { size: 110, weight: 900, align: 'center', color: GOLD, alpha: M.seg(t, .3, .5) });
      scoreCards(c, t, [['HITMEN', '4', GOLD], ['AMERICANS', '0', null]]);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S6 HIS NIGHT: Aidan Hesse, 0 → 18 saves (C5)
  { dur: D4[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Aidan Hesse', t, CX, 380, { t0: -.2, size: 116, maxW: 900, every: .08 });
      M.counter(c, 18, M.seg(t, .15, D4[0] * .75), CX, 760, { size: 340, weight: 900, color: GOLD, slam: true, decimals: 0 });
      M.text(c, 'SAVES', CX, 1060, { size: 96, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      chipIn(c, '18 SHOTS · 0 GOALS', t, D4[0] * .75, 1200, { size: 60, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S7 THE MILESTONE: FIRST CAREER WHL SHUTOUT stamp (C6)
  { dur: D4[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.text(c, 'AIDAN HESSE · HITMEN', CX, 460, { size: 76, weight: 900, align: 'center', color: '#fff' });
      const k = M.seg(t, .15, .45, 'outBack'), sh = t > .4 && t < .7 ? Math.sin(t * 90) * 8 : 0;
      if (k > 0) { c.save(); c.translate(CX + sh, 860); c.rotate(-.06); c.scale(M.lerp(1.6, 1, Math.min(1, k)), M.lerp(1.6, 1, Math.min(1, k))); c.globalAlpha = Math.min(1, k);
        M.rr(c, -440, -230, 880, 460, 30); c.lineWidth = 12; c.strokeStyle = GOLD; c.stroke();
        M.text(c, 'FIRST CAREER', 0, -100, { size: 100, weight: 900, align: 'center', base: 'middle', color: GOLD });
        M.text(c, 'WHL', 0, 20, { size: 140, weight: 900, align: 'center', base: 'middle', color: '#fff' });
        M.text(c, 'SHUTOUT', 0, 150, { size: 110, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore(); }
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S8 NEXT: Flames at Buffalo, Tue Dec 15 (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' });
      M.kinetic(c, 'Next for the Flames', t, CX, 520, { t0: -.15, size: 116, maxW: 900, every: .08 });
      chipIn(c, 'AT BUFFALO', t, .3, 900, { size: 96, bg: RED, color: '#fff' });
      chipIn(c, 'TUE DEC 15', t, .5, 1080, { size: 96, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S9 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'red' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Will they bounce back? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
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
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .3, sfx: 'pop', gain: -10 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .2, sfx: 'stamp', gain: -8 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .15, sfx: 'ticks', dur: sc[2].speech * .7, gain: -15 }, { t: st[3] + sc[2].speech * .8, sfx: 'impact', gain: -7 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .3, sfx: 'pop', gain: -10 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .2, sfx: 'stamp', gain: -8 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .2, sfx: 'ticks', dur: D4[0] * .6, gain: -15 }, { t: st[6] + D4[0] * .75, sfx: 'impact', gain: -7 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -10 }, { t: st[7] + .35, sfx: 'stamp', gain: -5 },
  { t: st[8] - .1, sfx: 'whoosh', gain: -10 }, { t: st[8] + .35, sfx: 'pop', gain: -10 }, { t: st[8] + .55, sfx: 'pop', gain: -10 },
  { t: st[9] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
