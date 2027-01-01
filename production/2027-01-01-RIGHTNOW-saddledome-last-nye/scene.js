/* 2027-01-01 Calgary Right Now (kind 2, Calgary sport result): "The Saddledome just hosted what's set to be its last New Year's Eve game."
 * Thu Dec 31, 2026: Flames 5, Jets 2 at the Scotiabank Saddledome; Backlund two goals; third straight win, all at home.
 * Reported (Calgary Herald, CP, FlamesNation) as the final New Year's Eve game at the Saddledome; Scotia Place opening fall 2027 (City).
 * Lead identity Data Explainer (score slam, kinetic hook, flip score cards, name card, W dots, drawn arena move).
 * No logos, no team marks, no jerseys, no player images: type, numbers and generic drawn outlines only.
 * Continuity: gold = the Flames; white = opponents / the old arena; teal = the new arena.
 * Every on-screen figure maps to the audited claims table (packages/2027-01-01-RIGHTNOW-saddledome-last-nye.md, C1-C7).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --workers 3 --param durs=a,b,c,d,e,f */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [3.4, 2.6, 1.7, 2.6, 3.8, 4.3];
const S = M.script([
  { text: "The Saddledome just hosted what's set to be its last New Year's Eve game.", dur: DURS[0] },
  { text: 'The Flames beat the Winnipeg Jets five to two.', dur: DURS[1] },
  { text: 'Mikael Backlund scored twice.', dur: DURS[2] },
  { text: 'It was their third straight win, all at home.', dur: DURS[3] },
  { text: 'This fall, the Flames are set to move into their new arena, Scotia Place.', dur: DURS[4] },
  { text: 'Will you miss the Saddledome? Yes or no? Drop your thoughts below.', dur: DURS[5] },
], { lead: .25, gap: .2, tail: 1.5 });
const sc = S.scenes;
const GOLD = M.house.gold, NAVY = '#0b1f3a', TEAL = '#1f9aa6';
const SRC = 'Sources: NHL.com · Calgary Herald · The Canadian Press · City of Calgary · Dec 31, 2026–Jan 1, 2027';

// ---------- background: night arena, dot texture, sweeping spotlights (full bleed) ----------
function arenaBg(c, t, o = {}) {
  const g = c.createRadialGradient(CX, 860, 80, CX, 860, 1350);
  g.addColorStop(0, o.tint === 'teal' ? '#15404a' : o.tint === 'gold' ? '#2a3a55' : '#16325a'); g.addColorStop(1, '#060e1c');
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
// ---------- stamp ----------
function stamp(c, t, t0, lines, y, col) {
  const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'), sh = !THUMB && t > t0 + .25 && t < t0 + .55 ? Math.sin(t * 90) * 8 : 0; if (k <= 0) return;
  c.save(); c.translate(CX + sh, y); c.rotate(-.05); const s = M.lerp(1.6, 1, Math.min(1, k)); c.scale(s, s); c.globalAlpha = Math.min(1, k);
  const h = 130 + 120 * (lines.length - 1); M.rr(c, -450, -h / 2 - 30, 900, h + 60, 30); c.lineWidth = 12; c.strokeStyle = col; c.stroke();
  lines.forEach(([s1, sz, cl], i) => M.text(c, s1, 0, -((lines.length - 1) * 60) + i * 120, { size: sz, weight: 900, align: 'center', base: 'middle', color: cl }));
  c.restore();
}
// ---------- generic drawn arena outlines (no real design detail, no marks) ----------
function saddleRoof(c, x, y, w, col, a) {   // a low bowl with a saddle-shaped roof line: high ends, dipped middle
  c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 9; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - w / 2, y - 60); c.quadraticCurveTo(x, y + 40, x + w / 2, y - 60);      // roof curve
  c.lineTo(x + w / 2 - 20, y + 110); c.lineTo(x - w / 2 + 20, y + 110); c.closePath(); c.stroke();
  c.fillStyle = col === GOLD ? 'rgba(242,182,50,.12)' : 'rgba(255,255,255,.08)'; c.fill(); c.restore();
}
function newArena(c, x, y, w, k) {          // a generic angular box that rises from the ground line
  const h = 240 * k; if (h < 2) return; c.save(); c.strokeStyle = TEAL; c.lineWidth = 9; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - w / 2, y + 110); c.lineTo(x - w / 2, y + 110 - h * .8); c.lineTo(x - w / 2 + w * .2, y + 110 - h);
  c.lineTo(x + w / 2 - w * .2, y + 110 - h); c.lineTo(x + w / 2, y + 110 - h * .8); c.lineTo(x + w / 2, y + 110); c.closePath();
  c.fillStyle = 'rgba(31,154,166,.22)'; c.fill(); c.stroke(); c.restore();
}

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 5–2 already slamming in, hook words punching, two chips (C1, C2)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); if (THUMB) c.translate(0, 60);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 800); c.scale(s, s); M.text(c, '5–2', 0, 0, { size: 390, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, "Saddledome's expected last NYE game", THUMB ? 9 : t, CX, 250, { t0: -.12, size: 112, maxW: 920, every: .08, highlight: ['last', 'nye'], accent: GOLD });
      chipIn(c, 'FLAMES 5 · JETS 2', t, .4, 1050, { size: 62, bg: GOLD, color: NAVY });
      chipIn(c, 'DEC 31, 2026 · SADDLEDOME', t, .6, 1165, { size: 48, bg: '#dfe7f2', color: NAVY });
  } },
  // S1 RESULT: flip score cards (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      chipIn(c, "NEW YEAR'S EVE · SADDLEDOME", t, .05, 380, { size: 58, bg: '#fff', color: NAVY });
      scoreCards(c, t, [['FLAMES', '5', GOLD], ['JETS', '2', null]]);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S2 BACKLUND (C3)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, 'Mikael Backlund', t, CX, 560, { t0: -.15, size: 140, maxW: 900, every: .1 });
      chipIn(c, '2 GOALS', t, .25, 920, { size: 92, bg: GOLD, color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 THREE STRAIGHT, ALL AT HOME (C4)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' });
      M.kinetic(c, '3 straight wins', t, CX, 330, { t0: -.1, size: 124, maxW: 900, every: .09, highlight: ['3'], accent: GOLD });
      for (let i = 0; i < 3; i++) { const k = THUMB ? 1 : M.seg(t, .2 + i * .22, .45 + i * .22, 'outBack'); if (k <= 0) continue;
        const x = CX - 280 + i * 280, r = 105 * Math.min(1.1, k); c.beginPath(); c.arc(x, 760, r, 0, 7); c.fillStyle = GOLD; c.fill();
        M.text(c, 'W', x, 762, { size: 120 * Math.min(1, k), weight: 900, align: 'center', base: 'middle', color: NAVY }); }
      chipIn(c, 'ALL AT HOME', t, .95, 1010, { size: 84, bg: '#fff', color: NAVY });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4 THE MOVE: old saddle roof slides left and dims, arrow draws, new arena rises, chips (C5)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const D = sc[4].sceneDur; arenaBg(c, t, { tint: 'teal' });
      const mv = THUMB ? 1 : M.seg(t, .2, .9, 'inOutCubic'), ox = M.lerp(CX, 250, mv);
      saddleRoof(c, ox, 560, M.lerp(560, 380, mv), mv > .5 ? '#ffffff' : GOLD, M.lerp(1, .55, mv));
      M.text(c, 'SADDLEDOME', ox, 740, { size: M.lerp(70, 50, mv), weight: 900, align: 'center', base: 'middle', color: '#fff', alpha: M.lerp(1, .7, mv) });
      const ar = THUMB ? 1 : M.seg(t, .85, 1.3, 'outCubic');
      if (ar > 0) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 12; c.lineCap = 'round'; const x1 = 470, x2 = 470 + 140 * ar;
        c.beginPath(); c.moveTo(x1, 610); c.lineTo(x2, 610); c.stroke();
        if (ar > .9) { c.beginPath(); c.moveTo(x2 - 30, 580); c.lineTo(x2 + 4, 610); c.lineTo(x2 - 30, 640); c.stroke(); } c.restore(); }
      const nk = THUMB ? 1 : M.seg(t, 1.2, 1.9, 'outBack'); newArena(c, 790, 560, 400, Math.min(1, nk));
      if (nk > .3) M.text(c, 'SCOTIA PLACE', 790, 740, { size: 64, weight: 900, align: 'center', base: 'middle', color: TEAL, alpha: Math.min(1, nk) });
      chipIn(c, "THE FLAMES' NEW ARENA", t, Math.min(1.9, D * .5), 850, { size: 62, bg: '#fff', color: NAVY });
      stamp(c, t, Math.min(2.4, D * .62), [['OPENING FALL 2027', 96, GOLD]], 1095, GOLD);
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { tint: 'gold' }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Will you miss the Saddledome? Yes or no?', M.seg(t, 0, sc[5].sceneDur, 'linear'), W, H, { highlight: ['miss'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3) M.header(c, window.LOGO, W, H);
  if (S.total > 25) M.followPill(c, M.seg(t, S.total / 2 - 1, S.total / 2 + 1, 'linear'), W, H);
  M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .4, sfx: 'pop', gain: -11 }, { t: .6, sfx: 'pop', gain: -11 },
  { t: 0.4, sfx: 'crowd_murmur', dur: st[1], gain: -24 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .2, sfx: 'pop', gain: -10 }, { t: st[1] + .45, sfx: 'stamp', gain: -9 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .3, sfx: 'pop', gain: -10 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -10 }, { t: st[3] + .25, sfx: 'pop', gain: -10 }, { t: st[3] + .47, sfx: 'pop', gain: -10 }, { t: st[3] + .69, sfx: 'pop', gain: -10 }, { t: st[3] + 1.0, sfx: 'impact', gain: -9 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .9, sfx: 'whoosh', gain: -13 }, { t: st[4] + Math.min(2.4, sc[4].sceneDur * .62), sfx: 'stamp', gain: -5 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
