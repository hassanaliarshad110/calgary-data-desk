/* 2026-12-09 Calgary Right Now (kind 2, sport milestone): "Backlund just passed Nieuwendyk."
 * Flames 6, Predators 5 at the Scotiabank Saddledome, Tue Dec 8, 2026: Mikael Backlund 1 goal + 2 assists, 618 Flames points,
 * two ahead of Joe Nieuwendyk (616), fourth on the Flames' all-time points list behind Iginla 1,095, Fleury 830, MacInnis 822.
 * Lead identity Data Explainer (counter slam, kinetic hook, ranked bars) + Civic map pin on the real Saddledome footprint.
 * No logos, no team marks, no player images: type, numbers, map and bars only.
 * Continuity: gold = Backlund / 618; white-grey = everyone else; red accent only for the "passed" moment.
 * Every on-screen figure maps to the audited claims table (packages/2026-12-09-RIGHTNOW-backlund-passes-nieuwendyk.md, C1-C8).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=a,b,c,d,e */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, THUMB = !!(window.PARAMS && window.PARAMS.thumb);
const DURS = (window.PARAMS && window.PARAMS.durs) ? window.PARAMS.durs.split(',').map(Number) : [1.6, 4.6, 4.0, 5.2, 2.6];
const S = M.script([
  { text: 'Backlund just passed Nieuwendyk.', dur: DURS[0] },
  { text: 'Last night at the Saddledome, he had a goal and two assists in a six to five win over Nashville.', dur: DURS[1] },
  { text: "That's six hundred and eighteen points as a Flame, two more than Nieuwendyk.", dur: DURS[2] },
  { text: 'Only three players in Flames history have more: Jarome Iginla, Theoren Fleury and Al MacInnis.', dur: DURS[3] },
  { text: 'Is Backlund a Flames legend? Yes or no?', dur: DURS[4] },
], { lead: .25, gap: .2, tail: .85 });
const sc = S.scenes;
const GOLD = M.house.gold, RED = '#e03a3e', NAVY = '#0a1628', GREY = '#c8d3e4';
const SRC = 'Sources: NHL.com · The Canadian Press · AP · Hockey-Reference · Dec 9, 2026';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';

// ---------- backgrounds ----------
function arenaBg(c, t, o = {}) {
  const g = c.createRadialGradient(CX, 820, 80, CX, 820, 1300); g.addColorStop(0, o.warm ? '#1d3b66' : '#16325a'); g.addColorStop(1, '#060e1c');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // scoreboard dot texture, drifting slowly
  c.fillStyle = 'rgba(255,255,255,.05)'; const off = (t * 12) % 28;
  for (let y = -28; y < H; y += 28) for (let x = (y / 28) % 2 ? 14 : 0; x < W; x += 28) { c.beginPath(); c.arc(x, y + off, 3, 0, 7); c.fill(); }
  // two sweeping spotlights
  for (let i = 0; i < 2; i++) { const a = Math.sin(t * .9 + i * 2.2) * .35 + (i ? .4 : -.4); c.save(); c.translate(i ? W - 60 : 60, -40); c.rotate(a);
    const sg = c.createLinearGradient(0, 0, 0, 1700); sg.addColorStop(0, 'rgba(255,240,200,.16)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
    c.fillStyle = sg; c.beginPath(); c.moveTo(-30, 0); c.lineTo(30, 0); c.lineTo(260, 1700); c.lineTo(-260, 1700); c.closePath(); c.fill(); c.restore(); }
}
function chipIn(c, s, t, t0, y, o = {}) { const k = THUMB ? 1 : M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 56, alpha: Math.min(1, k) }, o)); }

// ---------- map (S1): real Stampede Park / Beltline geometry, Saddledome footprint glowing ----------
const G = window.GEO;
const BLD = G.buildings_downtown.items.filter(b => b.fp && b.fp.length > 2).map(b => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; b.fp.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return { name: b.name, fp: b.fp, h: b.h || 10, x0, x1, y0, y1 }; });
const SD = BLD.find(b => b.name === 'Scotiabank Saddledome');
const SDX = (SD.x0 + SD.x1) / 2, SDY = (SD.y0 + SD.y1) / 2;
let CAM = { x: SDX, y: SDY, z: 1 }; const Sx = (x, y) => [(x - CAM.x) * CAM.z + CX, (CAM.y - y) * CAM.z + 900];
function polyPath(c, ring) { ring.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.closePath(); }
function lines(c, ls) { ls.forEach(l => { c.beginPath(); l.forEach(([x, y], i) => { const [a, b] = Sx(x, y); i ? c.lineTo(a, b) : c.moveTo(a, b); }); c.stroke(); }); }
function baseMap(c, t) {
  c.fillStyle = NAVY; c.fillRect(0, 0, W, H);
  c.fillStyle = '#123a63'; (G.water || []).forEach(wt => (wt.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  c.fillStyle = 'rgba(60,110,70,.35)'; (G.parks || []).forEach(p => (p.polys || []).forEach(poly => { c.beginPath(); poly.forEach(r => polyPath(c, r)); c.fill('evenodd'); }));
  (G.rivers || []).forEach(r => { if (!/Bow|Elbow/.test(r.name)) return; c.strokeStyle = '#4fc3f7'; c.globalAlpha = .7; c.lineWidth = Math.max(3, 40 * CAM.z); c.lineCap = 'round'; lines(c, r.lines || []); c.globalAlpha = 1; });
  c.strokeStyle = 'rgba(200,210,230,.33)'; c.lineWidth = Math.max(2, 14 * CAM.z); c.lineCap = 'round'; (G.roads || []).forEach(r => lines(c, r.lines || []));
  (G.lrt || []).forEach(r => { c.strokeStyle = 'rgba(230,80,80,.5)'; c.lineWidth = Math.max(2, 8 * CAM.z); lines(c, r.lines || []); });
  BLD.forEach(b => { c.beginPath(); polyPath(c, b.fp); c.fillStyle = M.blend('#25446e', '#5d82b4', Math.min(1, b.h / 120)); c.fill(); });
}
function glowSD(c, t) {
  c.save(); c.beginPath(); polyPath(c, SD.fp); c.fillStyle = GOLD; c.globalAlpha = .85 + .15 * Math.sin(t * 6); c.fill(); c.restore();
  c.save(); c.beginPath(); polyPath(c, SD.fp); c.lineWidth = 6; c.strokeStyle = '#fff6dc'; c.stroke(); c.restore();
  const [x, y] = Sx(SDX, SDY), r = (t * .9) % 1; c.save(); c.globalAlpha = (1 - r) * .7; c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 60 + r * 240, 0, 7); c.stroke(); c.restore();
}

// ---------- rank cards (S5): #4 / #5 swap ----------
function rankCard(c, y, rank, name, val, gold, a = 1, valA = 1) {
  c.save(); c.globalAlpha = a; M.rr(c, 90, y, 840, 200, 26); c.fillStyle = gold ? 'rgba(242,182,50,.18)' : 'rgba(255,255,255,.08)'; c.fill();
  c.lineWidth = gold ? 6 : 3; c.strokeStyle = gold ? GOLD : 'rgba(255,255,255,.35)'; c.stroke();
  M.text(c, '#' + rank, 130, y + 100, { size: 88, weight: 900, base: 'middle', color: gold ? GOLD : '#fff' });
  M.text(c, name, 300, y + 100, { size: 72, weight: 800, base: 'middle', color: '#fff' });
  if (valA > 0) M.text(c, val, 900, y + 100, { size: 80, weight: 900, base: 'middle', align: 'right', color: gold ? GOLD : '#fff', alpha: valA });
  c.restore();
}

// ---------- ranked bars (S6) ----------
const TOP = [['1', 'IGINLA', 1095], ['2', 'FLEURY', 830], ['3', 'MACINNIS', 822], ['4', 'BACKLUND', 618]];
function rankBars(c, t, reveal, o = {}) {
  const x0 = 110, wMax = 640, y0 = 480, step = 188, bh = 88;
  TOP.forEach(([r, n, v], i) => {
    const k = THUMB ? 1 : M.seg(reveal, i * .22, i * .22 + .3, 'outCubic'); if (k <= 0) return;
    const y = y0 + i * step, gold = i === 3, w = wMax * (v / 1095) * k;
    c.save(); c.globalAlpha = Math.min(1, k * 1.6) * (o.dim ? .35 : 1);
    M.text(c, r + '  ' + n, x0, y - 74, { size: 64, weight: 800, color: gold ? GOLD : '#fff' });
    c.fillStyle = gold ? GOLD : '#8fa6c6'; M.rr(c, x0, y, Math.max(4, w), bh, 12); c.fill();
    const va = THUMB ? 1 : M.seg(reveal, i * .22 + .3, i * .22 + .36); if (va > 0) M.text(c, M.fmt(v), x0 + w + 20, y + bh / 2, { size: 64, weight: 900, base: 'middle', color: gold ? GOLD : '#fff', alpha: va });
    c.restore();
  });
}

// line 1 splits into three cuts (S1 arena pin, S2 score, S3 his line); line 2 into two (S4 counter, S5 swap)
const L1 = sc[1].sceneDur, L2 = sc[2].sceneDur;
const D1 = [L1 * .36, L1 * .30, L1 * .34], D2 = [L2 * .45, L2 * .55];

window.FILM = M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK (frame 0): 618 already slamming in, hook words punching, red PASSED underline (C1, C5)
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { warm: true }); if (THUMB) c.translate(0, 120);
      const k = THUMB ? 1 : M.seg(t, 0, .35, 'outBack'), s = M.lerp(1.25, 1, k);
      c.save(); c.translate(CX, 900); c.scale(s, s); M.text(c, '618', 0, 0, { size: 380, weight: 900, align: 'center', base: 'middle', color: GOLD }); c.restore();
      M.kinetic(c, 'Backlund just passed Nieuwendyk', THUMB ? 9 : t, CX, 250, { t0: -.12, size: 124, maxW: 900, every: .09, highlight: ['passed'], accent: RED });
      chipIn(c, '#4 ALL-TIME · FLAMES POINTS', t, .45, 1130, { size: 58, bg: GOLD, color: '#0b1f3a' });
  } },
  // S1 WHERE / WHEN: push-in on the real Saddledome footprint, pin, LAST NIGHT chip (C2)
  { dur: D1[0], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      CAM = { x: SDX, y: SDY, z: Math.exp(M.lerp(Math.log(.55), Math.log(1.6), M.seg(t, 0, D1[0], 'outCubic'))) };
      baseMap(c, t); glowSD(c, t);
      const [px, py] = Sx(SDX, SD.y1); const pk = M.seg(t, .15, .45, 'outBack');
      if (pk > 0) { c.save(); c.globalAlpha = Math.min(1, pk); c.fillStyle = RED; c.beginPath(); c.arc(px, py - 120 + (1 - pk) * -80, 26, 0, 7); c.fill(); c.fillRect(px - 4, py - 110 + (1 - pk) * -80, 8, 90); c.restore(); }
      M.chip(c, 'SCOTIABANK SADDLEDOME', CX, 1040, { align: 'center', size: 54, bg: '#081428', bgAlpha: .92, color: '#fff', alpha: M.seg(t, .3, .6) });
      chipIn(c, 'LAST NIGHT · TUE DEC 8', t, .05, 300, { size: 60, bg: GOLD, color: '#0b1f3a' });
      M.text(c, 'N ↑', 960, 420, { size: 40, weight: 800, color: '#fff' }); M.source(c, MAPSRC, 40, 1500, { size: 20, maxW: 1000 });
  } },
  // S2 THE RESULT: score card flips in, text only (C4)
  { dur: D1[1], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      [['FLAMES', '6', true], ['PREDATORS', '5', false]].forEach(([n, v, win], i) => {
        const k = M.seg(t, .05 + i * .18, .4 + i * .18, 'outBack'); if (k <= 0) return; const y = 560 + i * 260;
        c.save(); c.translate(CX, y + 110); c.scale(1, Math.max(.02, Math.min(1, k))); c.translate(-CX, -(y + 110));
        M.rr(c, 90, y, 840, 220, 26); c.fillStyle = win ? 'rgba(242,182,50,.18)' : 'rgba(255,255,255,.08)'; c.fill(); c.lineWidth = win ? 6 : 3; c.strokeStyle = win ? GOLD : 'rgba(255,255,255,.35)'; c.stroke();
        M.text(c, n, 140, y + 110, { size: 92, weight: 900, base: 'middle', color: '#fff' });
        M.text(c, v, 880, y + 110, { size: 150, weight: 900, base: 'middle', align: 'right', color: win ? GOLD : '#fff' }); c.restore(); });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S3 HIS NIGHT: name + 1 GOAL / + 2 ASSISTS chips (C3)
  { dur: D1[2], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { warm: true });
      M.kinetic(c, 'Mikael Backlund', t, CX, 430, { t0: -.2, size: 116, maxW: 900, every: .08 });
      chipIn(c, '1 GOAL', t, .2, 780, { size: 96, bg: GOLD, color: '#0b1f3a' });
      chipIn(c, '+ 2 ASSISTS', t, .45, 980, { size: 96, bg: '#fff', color: '#0b1f3a' });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S4 THE TOTAL: counter rolls up from 0 to 618, no start value shown (C5)
  { dur: D2[0], trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t, { warm: true });
      M.counter(c, 618, M.seg(t, 0, D2[0] * .8), CX, 620, { size: 330, weight: 900, color: GOLD, slam: true });
      M.text(c, 'POINTS AS A FLAME', CX, 1040, { size: 84, weight: 900, align: 'center', color: '#fff', alpha: M.seg(t, .2, .5) });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S5 THE PASS: #5 BACKLUND card rises above #4 NIEUWENDYK 616; 618 and +2 appear (C1, C5, C6)
  { dur: D2[1], trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t);
      M.text(c, 'FLAMES ALL-TIME POINTS', CX, 330, { size: 64, weight: 900, align: 'center', color: '#fff' });
      const k = M.seg(t, .25, .75, 'inOutCubic'), yTop = 600, yBot = 860;
      rankCard(c, M.lerp(yTop, yBot, k), k > .5 ? 5 : 4, 'NIEUWENDYK', '616', false);
      rankCard(c, M.lerp(yBot, yTop, k), k > .5 ? 4 : 5, 'BACKLUND', '618', true, 1, M.seg(t, .7, .9));
      const pk = M.seg(t, .8, 1.05, 'outBack'); if (pk > 0) M.chip(c, '+2', 860, 520, { align: 'center', size: 70, bg: RED, color: '#fff', alpha: Math.min(1, pk) });
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S6 WHO IS AHEAD: ranked bars build down the list; Backlund lit gold at #4 (C8, C5)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      arenaBg(c, t); const sp = sc[3].speech;
      M.text(c, 'FLAMES ALL-TIME POINTS', CX, 262, { size: 76, weight: 900, align: 'center', color: '#fff' });
      rankBars(c, t, M.seg(t, .1, sp * .95, 'linear'));
      M.source(c, SRC, 40, 1500, { size: 22, maxW: 1000 });
  } },
  // S7 QUESTION: no end card (under 2:00); hold ~1.5 s after the voice
  { dur: sc[4].sceneDur, trans: { kind: 'dissolve', dur: .25 }, draw: (c, t) => {
      arenaBg(c, t, { warm: true }); c.fillStyle = 'rgba(8,20,40,.45)'; c.fillRect(0, 0, W, H);
      M.closer(c, 'Is Backlund a Flames legend? Yes or no?', M.seg(t, 0, sc[4].sceneDur, 'linear'), W, H, { highlight: ['yes', 'no?'] });
  } },
], overlay: (c, t, info) => {
  if (THUMB) { M.header(c, window.LOGO, W, H); return; }
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
} });

window.CUES = (() => { const st = window.FILM.starts;
 return [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.03, sfx: 'impact', gain: -4 }, { t: .5, sfx: 'pop', gain: -11 },
  { t: st[1] - .1, sfx: 'whoosh', gain: -10 }, { t: st[1] + .3, sfx: 'pop', gain: -10 }, { t: 0.4, sfx: 'crowd_murmur', dur: st[2], gain: -24 },
  { t: st[2] - .1, sfx: 'whoosh', gain: -10 }, { t: st[2] + .15, sfx: 'pop', gain: -10 }, { t: st[2] + .33, sfx: 'pop', gain: -10 },
  { t: st[3] - .1, sfx: 'whoosh', gain: -11 }, { t: st[3] + .25, sfx: 'pop', gain: -9 }, { t: st[3] + .5, sfx: 'pop', gain: -9 },
  { t: st[4] - .1, sfx: 'whoosh', gain: -10 }, { t: st[4] + .1, sfx: 'ticks', dur: D2[0] * .8, gain: -15 }, { t: st[4] + D2[0] * .8, sfx: 'impact', gain: -7 },
  { t: st[5] - .1, sfx: 'whoosh', gain: -10 }, { t: st[5] + D2[1] * .5, sfx: 'whoosh_rev', dur: .4, gain: -12 }, { t: st[5] + D2[1] * .82, sfx: 'stamp', gain: -6 },
  { t: st[6] - .1, sfx: 'whoosh', gain: -10 }, ...[0, 1, 2, 3].map(i => ({ t: st[6] + .1 + sc[3].speech * .95 * i * .22, sfx: 'pop', gain: i === 3 ? -6 : -11 })),
  { t: st[7] - .1, sfx: 'whoosh', gain: -12 },
 ]; })();
