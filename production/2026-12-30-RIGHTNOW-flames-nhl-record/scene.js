/* 2026-12-30 Calgary Right Now (kind 2, Calgary sport milestone): "Sixty-six in a row. The Flames just set an NHL record."
 * Tue Dec 29, 2026: Flames 5, Sharks 1 at the Scotiabank Saddledome. Calgary's 66th consecutive win when scoring four or more goals
 * (NHL.com: excluding shootout-deciding goals), an NHL record, passing the New York Rangers' 65 (Oct 31, 2011 - Nov 5, 2014).
 * Coronato two goals, Wolf 20 saves; ended San Jose's seven-game winning streak.
 * Lead identity Data Explainer (number slam, kinetic hook, flip score cards, 66-dot unit grid with counter, head-to-head bars, name cards, stamps).
 * No logos, no team marks, no jerseys, no player images: type, numbers and drawn shapes only.
 * Continuity: gold = the Flames / the record; white = the Rangers / opponents; teal = the Sharks' streak.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-30-RIGHTNOW-flames-nhl-record.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f,g */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.0, 2.2, 3.4, 2.8, 3.4, 2.6, 4.3];
const S = M.script([
  { text: 'Sixty-six in a row. The Flames just set an NHL record.', dur: DURS[0] },
  { text: 'Tuesday night, they beat San Jose five to one.', dur: DURS[1] },
  { text: 'It was their sixty-sixth straight win when scoring four or more goals.', dur: DURS[2] },
  { text: "That broke the New York Rangers' record of sixty-five.", dur: DURS[3] },
  { text: 'Matt Coronato scored twice, and Dustin Wolf made twenty saves.', dur: DURS[4] },
  { text: "It also ended the Sharks' seven-game winning streak.", dur: DURS[5] },
  { text: 'Can they make it sixty-seven? Yes or no? Drop your thoughts below.', dur: DURS[6] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0b1f3a', TEAL = '#1f9aa6';
const SRC = 'Sources: NHL.com · The Canadian Press · The Associated Press · Dec 29–30, 2026';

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

// ---------- 66-dot unit grid with running counter ----------
function dotGrid(c, t, dur) {
  const N = 66, COLS = 11, SP = 76, x0 = CX - (COLS - 1) * SP / 2, y0 = 560, tA = .15, tB = Math.max(.9, dur * .62);
  const n = THUMB ? N : Math.floor(N * M.seg(t, tA, tB, 'inOutCubic'));
  for (let i = 0; i < N; i++) { const x = x0 + (i % COLS) * SP, y = y0 + Math.floor(i / COLS) * SP;
    c.beginPath(); c.arc(x, y, 27, 0, 7); c.fillStyle = i < n ? GOLD : 'rgba(255,255,255,.12)'; c.fill(); }
  M.text(c, String(Math.max(n, 0)), CX, 1110, { size: 250, weight: 900, align: 'center', base: 'middle', color: GOLD });
  if (n >= N && !THUMB) { const g = M.seg(t, tB, tB + .4, 'outCubic'); c.save(); c.globalAlpha = (1 - g) * .7; c.strokeStyle = GOLD; c.lineWidth = 10; c.beginPath(); c.arc(CX, 1110, 150 + g * 200, 0, 7); c.stroke(); c.restore(); }
}
// ---------- head-to-head bars ----------
function bars(c, t, dur) {
  const k = THUMB ? 1 : M.seg(t, .1, .1 + dur * .45, 'outCubic'), L = 820, X = 70;
  [['FLAMES', 66, GOLD, 520], ['RANGERS', 65, '#ffffff', 760]].forEach(([n, v, col, y]) => {
    M.text(c, n, X, y - 70, { size: 64, weight: 900, color: col });
    c.fillStyle = 'rgba(255,255,255,.10)'; M.rr(c, X, y, L, 110, 20); c.fill();
    const w = L * (v / 66) * k; if (w > 4) { c.fillStyle = col; M.rr(c, X, y, w, 110, 20); c.fill(); }
    M.text(c, String(Math.round(v * k)), X + Math.max(w, 120) - 24, y + 57, { size: 84, weight: 900, align: 'right', base: 'middle', color: NAVY });
  });
}
// ---------- stamp ----------
function stamp(c, t, t0, lines, y, col) {
  const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'), sh = !THUMB && t > t0 + .25 && t < t0 + .55 ? Math.sin(t * 90) * 8 : 0; if (k <= 0) return;
  c.save(); c.translate(CX + sh, y); c.rotate(-.06); const s = M.lerp(1.6, 1, Math.min(1, k)); c.scale(s, s); c.globalAlpha = Math.min(1, k);
  const h = 130 + 120 * (lines.length - 1); M.rr(c, -450, -h / 2 - 30, 900, h + 60, 30); c.lineWidth = 12; c.strokeStyle = col; c.stroke();
  lines.forEach(([s1, sz, cl], i) => M.text(c, s1, 0, -((lines.length - 1) * 60) + i * 120, { size: sz, weight: 900, align: 'center', base: 'middle', color: cl }));
  c.restore();
}

const L4 = sc[4].sceneDur, D4 = [L4 * .5, L4 * .5];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 66 already slamming in, hook words punching, scope chip + two chips (C1, C2, C3)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); if (THUMB) c.translate(0, 60);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 755); c.scale(s, s); M.text(c, '66', 0, 0, { size: 390, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, 'Flames just set an NHL record', THUMB ? 9 : t, CX, 245, { t0: -.12, size: 116, maxW: 900, every: .08, highlight: ['nhl', 'record'], accent: GOLD });
      chipIn(c, 'WHEN SCORING 4+ GOALS', t, .25, 945, { size: 54, bg: '#ffffff', color: NAVY });
      chipIn(c, 'FLAMES 5 · SHARKS 1', t, .45, 1045, { size: 62, bg: GOLD, color: NAVY });
      chipIn(c, 'TUE DEC 29 · SADDLEDOME', t, .65, 1160, { size: 48, bg: '#dfe7f2', color: NAVY });
  } },
  // S1 RESULT: flip score cards (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      chipIn(c, 'TUESDAY NIGHT · SADDLEDOME', t, .05, 380, { size: 60, bg: '#fff', color: NAVY });
      scoreCards(c, t, [['FLAMES', '5', GOLD], ['SHARKS', '1', null]]);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 THE STREAK: 66 dots fill with a counter (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Straight wins when scoring 4+ goals', t, CX, 255, { t0: -.1, size: 84, maxW: 900, every: .07, highlight: ['4+'], accent: GOLD });
      dotGrid(c, t, sc[2].sceneDur);
      M.text(c, 'Excludes shootout-deciding goals (NHL.com)', CX, 1225, { size: 34, weight: 600, align: 'center', color: '#dfe7f2', alpha: THUMB ? 1 : M.seg(t, .6, .9) });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 THE RECORD: bars 66 vs 65, Rangers years, stamp (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      bars(c, t, sc[3].sceneDur);
      chipIn(c, 'RANGERS: 2011–2014', t, .5, 930, { size: 56, bg: '#fff', color: NAVY });
      stamp(c, t, sc[3].sceneDur * .5, [['NEW NHL RECORD', 100, GOLD]], 1130, GOLD);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4a CORONATO (C5)
  { dur: D4[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Matt Coronato', t, CX, 540, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, '2 GOALS', t, .25, 900, { size: 92, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4b WOLF (C6)
  { dur: D4[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Dustin Wolf', t, CX, 540, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, '20 SAVES', t, .25, 900, { size: 92, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 SHARKS' STREAK OVER (C7)
  { dur: sc[5].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      for (let i = 0; i < 7; i++) { const a = THUMB ? 1 : M.seg(t, i * .05, i * .05 + .2); c.save(); c.globalAlpha = a; c.fillStyle = TEAL;
        c.beginPath(); c.arc(CX - 360 + i * 120, 470, 46, 0, 7); c.fill(); c.restore(); }
      stamp(c, t, .35, [["SHARKS' 7-GAME", 92, '#fff'], ['WIN STREAK: OVER', 92, GOLD]], 860, GOLD);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S6 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[6].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Can they make it 67? Yes or no?', M.seg(t, 0, sc[6].sceneDur, 'linear'), W, H, { highlight: ['67?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3) M.header(c, window.LOGO, W, H);
  if (S.total > 25) M.followPill(c, M.seg(t, S.total / 2 - 1, S.total / 2 + 1, 'linear'), W, H);
  M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .3, sfx: 'pop', gain: -11 }, { t: .5, sfx: 'pop', gain: -11 }, { t: .7, sfx: 'pop', gain: -11 },
  { t: 0.4, sfx: 'crowd_murmur', dur: st[1], gain: -24 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .2, sfx: 'pop', gain: -10 }, { t: st[1] + .5, sfx: 'stamp', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .2, sfx: 'ticks', dur: Math.max(.6, sc[2].sceneDur * .6), gain: -16 }, { t: st[2] + Math.max(.9, sc[2].sceneDur * .62), sfx: 'impact', gain: -7 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + sc[3].sceneDur * .5, sfx: 'stamp', gain: -5 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .3, sfx: 'pop', gain: -10 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + .3, sfx: 'pop', gain: -10 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, { t: st[6] + .4, sfx: 'stamp', gain: -5 },
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
