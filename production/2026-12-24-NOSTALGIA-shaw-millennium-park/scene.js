/* 2026-12-24 NOSTALGIA · Remember This, Calgary? Ep 4: "This Calgary skatepark used to be a football stadium." (Shaw Millennium Park, Mewata Stadium)
 * Lead identity Data Explainer (kinetic hook, before/after flash, calendar, line-draw callouts, chips), with a Storyteller map pin beside the
 * Mewata Armoury (S3), a map journey to McMahon Stadium (S4) and a three-step THEN -> NOW wipe (S5). Continuity anchor: the same patch of
 * ground drawn in two eras: the football field with wooden stands and goalposts (THEN), and the concrete skate plaza with bowl, rail and full
 * pipe (2000s / NOW), downtown towers on the horizon. Retro VHS finish on THEN scenes, lighter on 2000s, clean on NOW.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-24-NOSTALGIA-shaw-millennium-park.md, C1-C8; audits/2026-12-24-NOSTALGIA.md).
 * No Shaw, park-sponsor or Stampeders logo, wordmark or artwork; names are plain text. No people (a board only).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=... */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {}, THUMB = !!P.thumb;
const DURS = P.durs ? String(P.durs).split(',').map(Number) : [2.6, 4.3, 4.2, 4.3, 5.6, 4.0, 4.6];
const S = M.script([
  { text: 'This Calgary skatepark used to be a football stadium.', dur: DURS[0] },
  { text: 'In two thousand, Shaw Millennium Park opened in the west end of downtown.', dur: DURS[1] },
  { text: 'Its concrete skatepark was free, with bowls, rails and a full pipe.', dur: DURS[2] },
  { text: 'Before that, this was Mewata Stadium, right beside the Mewata Armoury.', dur: DURS[3] },
  { text: 'The Stampeders played their home games here, until the move to McMahon Stadium in nineteen sixty.', dur: DURS[4] },
  { text: 'Today the park has a new name, and the skatepark is still there.', dur: DURS[5] },
  { text: 'Did you skate here? Yes or no? Drop your memories below.', dur: DURS[6] },
], { lead: .3, gap: .3, tail: 1.6 });
const sc = S.scenes;
const GOLD = M.house.gold, ORANGE = '#F7931E', CONC = '#c9c4b8', CONC2 = '#b3ad9f', BOWL = '#6f7f93', BOWL2 = '#3f4b5c', GRASS = '#2f7d3c', GRASS2 = '#2a7036', WOOD = '#8a5a3c', WOOD2 = '#6e4630', POST = '#f2c230';
const SRC = 'Sources: City of Calgary · Canadian Architect · Global News · Calgary Stampeders';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const ARM = () => M.geo.lm('Mewata Armoury') || [-1221, 176, 0];
const SITE = () => { const a = ARM(); return [a[0] - 190, a[1] - 20, 0]; };   // the park, immediately west of the Mewata Armoury (C6)
const MCM = () => M.geo.lm('McMahon Stadium') || [-3466, 2847, 0];
const HY = 1060;

function bg(c, top = '#13284a', bot = '#070f1f') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 50, alpha: Math.min(1, k) }, o)); }
function sky(c, t, mode = 'gold') {   // gold: golden hour; day: clean daylight; old: faded warm
  const g = c.createLinearGradient(0, 0, 0, HY);
  if (mode === 'day') { g.addColorStop(0, '#4f86c6'); g.addColorStop(1, '#cfe3f2'); }
  else if (mode === 'old') { g.addColorStop(0, '#2c3d66'); g.addColorStop(.7, '#b58a63'); g.addColorStop(1, '#e0b483'); }
  else { g.addColorStop(0, '#13285a'); g.addColorStop(.55, '#5a4a86'); g.addColorStop(1, '#f09a58'); }
  c.fillStyle = g; c.fillRect(0, 0, W, HY + 2);
  if (mode !== 'day') { const rnd = M.rng(7); for (let i = 0; i < 60; i++) { const x = rnd() * W, y = rnd() * 520, tw = .5 + .5 * Math.sin(t * 2.3 + i); c.fillStyle = `rgba(255,255,255,${.12 + .35 * tw})`; c.fillRect(x, y, 2.5, 2.5); } }
}
function skyline(c, mode = 'gold', o = {}) {   // soft downtown silhouettes on the horizon (east of the park)
  const rnd = M.rng(3); c.fillStyle = mode === 'day' ? 'rgba(40,62,98,.55)' : 'rgba(14,26,52,.85)';
  const n = o.old ? 6 : 16;
  for (let i = 0; i < n; i++) { const w = 50 + rnd() * 60, x = 380 + i * (o.old ? 110 : 44) + rnd() * 20, h = o.old ? 40 + rnd() * 60 : 120 + rnd() * 320; c.fillRect(x, HY - h, w, h + 2); }
  if (!o.old) { c.fillRect(330, HY - 470, 18, 470); c.beginPath(); c.ellipse(339, HY - 470, 34, 22, 0, 0, 7); c.fill(); c.fillRect(336, HY - 540, 6, 60); }   // a slim tower with a pod
  if (mode !== 'day' && !o.old) { c.fillStyle = 'rgba(255,214,140,.5)'; const r2 = M.rng(11); for (let i = 0; i < 70; i++) c.fillRect(390 + r2() * 650, HY - 30 - r2() * 380, 5, 7); }
}
/** THEN: the football field, stands and goalposts (o.grey sepia) */
function field(c, t, o = {}) {
  c.save(); if (o.grey) c.filter = `sepia(${o.grey * .6}) saturate(${1 - .2 * o.grey})`;
  const fg = c.createLinearGradient(0, HY, 0, H); fg.addColorStop(0, GRASS2); fg.addColorStop(1, '#174a22'); c.fillStyle = fg; c.fillRect(0, HY, W, H - HY);
  for (let k = 0; k < 9; k++) { const y = HY + 20 + k * k * 11; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(0, y, W, 3 + k * .9); }
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(200, HY + 10); c.lineTo(-300, H); c.moveTo(880, HY + 10); c.lineTo(1380, H); c.stroke();
  // wooden stands behind the field
  for (let r = 0; r < 7; r++) { const y = HY - 10 - r * 26, inset = 40 + r * 14; c.fillStyle = r % 2 ? WOOD : WOOD2; c.fillRect(inset, y - 24, W - inset * 2, 24);
    c.fillStyle = 'rgba(0,0,0,.25)'; for (let s = inset + 18; s < W - inset; s += 40) c.fillRect(s, y - 24, 3, 24); }
  c.fillStyle = '#3a2a22'; c.fillRect(120, HY - 230, W - 240, 18); for (let k = 0; k < 8; k++) c.fillRect(130 + k * 115, HY - 230, 10, 50);
  // goalposts (two, in perspective)
  const gp = (x, y, s) => { c.strokeStyle = POST; c.lineWidth = 12 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 90 * s); c.moveTo(x - 110 * s, y - 90 * s); c.lineTo(x + 110 * s, y - 90 * s); c.moveTo(x - 110 * s, y - 90 * s); c.lineTo(x - 110 * s, y - 330 * s); c.moveTo(x + 110 * s, y - 90 * s); c.lineTo(x + 110 * s, y - 330 * s); c.stroke(); };
  gp(W / 2, HY + 60, .8); gp(W / 2, H - 120, 1.7);
  c.restore();
}
/** 2000s / NOW: the concrete skate plaza. o.draw 0..1 line-draw reveal, o.labels */
function plaza(c, t, o = {}) {
  c.save();
  // grass strip and young trees at the back
  c.fillStyle = GRASS; c.fillRect(0, HY, W, 70);
  const rnd = M.rng(5); for (let i = 0; i < 9; i++) { const x = 30 + i * 125 + rnd() * 30, h = 70 + rnd() * 50; c.fillStyle = '#4a3a2a'; c.fillRect(x - 4, HY + 10 - h * .4, 8, h * .4); c.fillStyle = i % 2 ? '#2f6b39' : '#3a7d43'; c.beginPath(); c.arc(x, HY - h * .45, 30 + rnd() * 14, 0, 7); c.fill(); }
  // concrete to the bottom edge
  const cg = c.createLinearGradient(0, HY + 60, 0, H); cg.addColorStop(0, CONC2); cg.addColorStop(1, CONC); c.fillStyle = cg; c.fillRect(0, HY + 60, W, H - HY - 60);
  c.strokeStyle = 'rgba(80,80,80,.18)'; c.lineWidth = 3; for (let k = 0; k < 7; k++) { const y = HY + 90 + k * k * 16; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const d = o.draw ?? 1, fill = M.seg(d, .5, 1);
  // kidney bowl (centre-left)
  c.save(); c.translate(400, 1540);
  if (fill > 0) { c.globalAlpha = fill; const bgd = c.createRadialGradient(-20, 30, 20, 0, 0, 330); bgd.addColorStop(0, BOWL2); bgd.addColorStop(1, BOWL); c.fillStyle = bgd;
    c.beginPath(); c.ellipse(-60, 0, 250, 120, -.1, 0, 7); c.fill(); c.beginPath(); c.ellipse(170, 30, 170, 95, .2, 0, 7); c.fill(); c.globalAlpha = 1; }
  c.strokeStyle = '#f4f1ea'; c.lineWidth = 9; const p = Math.min(1, d * 2);
  c.beginPath(); c.ellipse(-60, 0, 250, 120, -.1, Math.PI * .55, Math.PI * .55 + Math.PI * 2 * p * .82); c.stroke();
  c.beginPath(); c.ellipse(170, 30, 170, 95, .2, -Math.PI * .7, -Math.PI * .7 + Math.PI * 2 * p * .75); c.stroke();
  c.restore();
  // handrail (front)
  c.strokeStyle = '#8b97a8'; c.lineWidth = 10; c.lineCap = 'round'; const rp = Math.min(1, d * 2.2);
  c.beginPath(); c.moveTo(120, 1820); c.lineTo(M.lerp(120, 760, rp), M.lerp(1820, 1730, rp)); c.stroke();
  if (rp > .99) { c.lineWidth = 7; [180, 460, 720].forEach(x => { const y = M.lerp(1820, 1730, (x - 120) / 640); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 60); c.stroke(); }); }
  // quarter pipe (left back) and full pipe (right)
  c.save(); c.globalAlpha = Math.max(fill, .001);
  c.fillStyle = '#d8d3c7'; c.beginPath(); c.moveTo(20, HY + 230); c.quadraticCurveTo(20, HY + 90, 180, HY + 90); c.lineTo(260, HY + 90); c.lineTo(260, HY + 230); c.closePath(); c.fill();
  c.restore();
  c.save(); c.translate(860, HY + 330); const fp = Math.min(1, d * 1.6);
  if (fill > 0) { c.globalAlpha = fill; c.fillStyle = '#9da7b4'; c.fillRect(-150, -150, 300, 300); c.fillStyle = '#5c6876'; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill(); c.fillStyle = '#34404e'; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.globalAlpha = 1; }
  c.strokeStyle = '#f4f1ea'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fp); c.stroke();
  c.restore();
  c.restore();
}
function board(c, x, y, rot = 0, s = 1) {   // a plain skateboard deck, no graphics
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = '#f7931e'; M.rr(c, -110, -16, 220, 32, 16); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#e9e4d8'; [[-70, 22], [70, 22]].forEach(([wx, wy]) => { c.beginPath(); c.arc(wx - 16, wy, 13, 0, 7); c.fill(); c.beginPath(); c.arc(wx + 16, wy, 13, 0, 7); c.fill(); });
  c.restore();
}
function boardRun(c, t, t0, dur, x0, y0, x1, y1, peak, spin = 6.2) {   // a board rolling and popping, with a trail
  const u = (t - t0) / dur; if (u < 0 || u > 1.05) return; const p = Math.min(1, u);
  const pos = s => [M.lerp(x0, x1, s), M.lerp(y0, y1, s) - Math.sin(s * Math.PI) * peak];
  c.save(); for (let k = 1; k <= 12; k++) { const s = Math.max(0, p - k * .02), [x, y] = pos(s); c.fillStyle = `rgba(255,255,255,${.35 * (1 - k / 12)})`; c.beginPath(); c.arc(x, y, 14 * (1 - k / 16), 0, 7); c.fill(); } c.restore();
  const [x, y] = pos(p); board(c, x, y, Math.sin(p * Math.PI) * spin * .12 + p * spin * (peak > 0 ? 1 : 0) * 0);
}
function vhs(c, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha = .16 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  const by = ((t * 210) % (H + 300)) - 150; c.save(); c.globalAlpha = .18 * k; const g = c.createLinearGradient(0, by - 40, 0, by + 40); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, by - 40, W, 80); c.restore();
  c.save(); c.globalAlpha = .07 * k; c.globalCompositeOperation = 'screen'; c.fillStyle = '#ff2a2a'; c.fillRect(0, 0, 4, H); c.fillStyle = '#2affff'; c.fillRect(W - 4, 0, 4, H); c.restore();
  c.save(); c.globalAlpha = .1 * k; c.fillStyle = '#ffb060'; c.fillRect(0, 0, W, H); c.restore();
  if (o.play !== false) { const on = Math.floor(t * 2) % 2 === 0; M.text(c, 'PLAY ▶', 60, 70, { size: 44, weight: 700, color: '#ffffff', alpha: (on ? .95 : .7) * k, shadow: 6 }); }
}
const HOOK = 'This skatepark was a football stadium';

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 = series tag + first hook word over the old football field; 0.3-1.1 s wipe to the skate plaza on the same ground; a board pops (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      const wipe = THUMB ? .55 : M.seg(t, .3, 1.1, 'inOutCubic'), X = W * wipe, z = 1 + .05 * M.seg(t, 0, sc[0].sceneDur, 'linear');
      c.save(); c.translate(W / 2, HY); c.scale(z, z); c.translate(-W / 2, -HY);
      c.save(); c.beginPath(); c.rect(X, 0, W - X + 2, H); c.clip(); sky(c, t, 'old'); skyline(c, 'gold', { old: true }); field(c, t, { grey: 1 }); c.restore();
      c.save(); c.beginPath(); c.rect(0, 0, X, H); c.clip(); sky(c, t, 'gold'); skyline(c, 'gold'); plaza(c, t); c.restore();
      c.restore();
      if (wipe > 0 && wipe < 1) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(X, 0); c.lineTo(X, H); c.stroke(); c.restore(); }
      if (!THUMB) boardRun(c, t, .9, 1.4, 120, 1640, 760, 1480, 330);
      dark(c, 150, 700, .66);
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 210, { size: 64, weight: 800, align: 'center', color: GOLD, tracking: .02 });
      M.kinetic(c, HOOK, t, CX, 310, { t0: -.3, size: 120, maxW: 920, highlight: ['skatepark', 'football', 'stadium'], every: .08 });
      vhs(c, t, M.lerp(1, .55, wipe));
  } },
  // S1 2000: calendar page "2000", chips SHAW MILLENNIUM PARK + WEST END OF DOWNTOWN over the plaza at golden hour (C2)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const z = 1 + .05 * M.seg(t, 0, sc[1].sceneDur);
      c.save(); c.translate(W / 2, HY); c.scale(z, z); c.translate(-W / 2, -HY); sky(c, t, 'gold'); skyline(c, 'gold'); plaza(c, t); c.restore();
      boardRun(c, t, .4, 1.6, 900, 1560, 200, 1480, 120);
      const k = M.seg(t, 0, .35, 'outBack');
      c.save(); c.translate(CX, 380); c.scale(k, k); M.rr(c, -190, -130, 380, 250, 24); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = ORANGE; M.rr(c, -190, -130, 380, 70, 24); c.fill(); c.fillRect(-190, -90, 380, 30);
      M.text(c, '2000', 0, -50, { size: 130, weight: 800, align: 'center', color: '#0b1f3a', shadow: false }); c.restore();
      chipIn(c, 'SHAW MILLENNIUM PARK', t, sc[1].speech * .3, 580, { size: 62 });
      chipIn(c, 'WEST END OF DOWNTOWN', t, sc[1].speech * .7, 690, { size: 50, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .45);
  } },
  // S2 the skatepark: bowl, rail and full pipe draw on as line art then fill; FREE + BOWLS · RAILS · FULL PIPE; the board grinds the rail (C3, C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      sky(c, t, 'gold'); skyline(c, 'gold'); plaza(c, t, { draw: M.seg(t, 0, sc[2].speech * .7, 'inOutCubic') });
      const g = M.seg(t, sc[2].speech * .62, sc[2].speech * .62 + 1.0, 'linear'); if (g > 0 && g < 1) board(c, M.lerp(140, 740, g), M.lerp(1800, 1708, g), -.14);
      dark(c, 230, 760, .5);
      chipIn(c, 'FREE', t, sc[2].speech * .25, 330, { size: 96 });
      chipIn(c, 'CONCRETE SKATEPARK', t, sc[2].speech * .1, 470, { size: 50, bg: '#ffffff' });
      chipIn(c, 'BOWLS · RAILS · FULL PIPE', t, sc[2].speech * .55, 580, { size: 54 });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .4);
  } },
  // S3 the stadium site: city map dives to the west end of downtown; pins MEWATA ARMOURY + MEWATA STADIUM SITE side by side (C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 12000, far: 60000, max: .35 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
      const a = ARM(), s = SITE();
      M.pin(w, a, 'ARMOURY', { p: M.seg(t, sc[3].speech * .55, sc[3].speech * .8, 'linear'), size: 34, scale: 1.0 });
      M.pin(w, s, 'STADIUM SITE', { p: M.seg(t, .2, .6, 'linear'), size: 38, scale: 1.15 }); M.ping(w, s, t, { r: 90 });
      w.render(c, M.camera(M.moves.dive(s, M.seg(t, 0, sc[3].sceneDur, 'outCubic'), { h0: 9000, h1: 850, back0: 2600, back1: 500, ahead: 0 }), W, H));
      M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
      chipIn(c, 'BEFORE THAT: MEWATA STADIUM', t, .2, 300, { size: 54 });
      chipIn(c, 'RIGHT BESIDE THE ARMOURY', t, sc[3].speech * .6, 410, { size: 48, bg: '#ffffff' });
  } },
  // S4 Stampeders: THEN field with stands and goalposts (VHS heavy), STAMPEDERS' HOME FIELD; then a map arc from the site to McMahon Stadium, 1960 (C7)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const split = sc[4].speech * .5;
      if (t < split) { const z = 1 + .05 * M.seg(t, 0, split);
        c.save(); c.translate(W / 2, HY); c.scale(z, z); c.translate(-W / 2, -HY); sky(c, t, 'old'); skyline(c, 'gold', { old: true }); field(c, t, { grey: .8 }); c.restore();
        dark(c, 200, 620, .55);
        chipIn(c, 'THEN: MEWATA STADIUM', t, .1, 300, { size: 52, bg: '#ffffff' });
        chipIn(c, "STAMPEDERS' HOME FIELD", t, sc[4].speech * .15, 410, { size: 62 });
        M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, 1);
      } else { const u = t - split;
        const w = M.world({ sky: 'dusk', fog: { near: 14000, far: 70000, max: .3 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
        const a = SITE(), b = MCM();
        const arc = []; for (let i = 0; i <= 40; i++) { const v = i / 40; arc.push([M.lerp(a[0], b[0], v), M.lerp(a[1], b[1], v), Math.sin(v * Math.PI) * 900]); }
        const fly = M.seg(u, .1, Math.max(.6, (sc[4].speech - split) * .6), 'inOutCubic');
        if (fly > 0) w.line(arc, { wpx: 10, color: ORANGE, p: fly, glow: true, order: 9 });
        M.pin(w, a, 'MEWATA', { p: 1, size: 34, scale: 1.0 });
        M.pin(w, b, 'McMAHON STADIUM', { p: M.seg(u, .5, .9, 'linear'), size: 40, scale: 1.2 }); if (fly > .9) M.ping(w, b, t, { r: 120 });
        const mid = [a[0] * .4 + b[0] * .6, a[1] * .4 + b[1] * .6, 0];   // framed so the McMahon pin sits clear of the chips
        w.render(c, M.camera(M.moves.dive(mid, M.seg(u, 0, sc[4].sceneDur - split, 'outCubic'), { h0: 9500, h1: 11500, back0: 4600, back1: 5800, ahead: 0 }), W, H));
        M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
        M.chip(c, "STAMPEDERS' HOME FIELD", CX, 300, { align: 'center', size: 50, bg: '#ffffff' });
        chipIn(c, '1960 → McMAHON STADIUM', u, .4, 410, { size: 60 });
      }
  } },
  // S5 THEN -> NOW: three eras on the same ground: THEN · STADIUM (VHS) -> 2000 · SKATEPARK -> NOW (clean daylight); NEW NAME TODAY, SKATEPARK STILL THERE (C8)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      const w1 = M.seg(t, .1, .8, 'inOutCubic'), w2 = M.seg(t, .9, 1.6, 'inOutCubic');
      const X1 = M.lerp(W, W / 3, w1), X2 = M.lerp(W, W * 2 / 3, w2);
      c.save(); c.beginPath(); c.rect(0, 0, X1, H); c.clip(); sky(c, t, 'old'); skyline(c, 'gold', { old: true }); field(c, t, { grey: 1 }); vhs(c, t, 1, { play: false }); c.restore();
      c.save(); c.beginPath(); c.rect(X1, 0, X2 - X1, H); c.clip(); sky(c, t, 'gold'); skyline(c, 'gold'); plaza(c, t); vhs(c, t, .45, { play: false }); c.restore();
      c.save(); c.beginPath(); c.rect(X2, 0, W - X2, H); c.clip(); sky(c, t, 'day'); skyline(c, 'day'); plaza(c, t); c.restore();
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; [X1, X2].forEach(x => { if (x < W - 2) { c.beginPath(); c.moveTo(x, 760); c.lineTo(x, 1480); c.stroke(); } }); c.restore();
      M.chip(c, 'THEN', W / 6, 800, { align: 'center', size: 44, bg: '#ffffff' });
      if (w1 > .5) M.chip(c, '2000', W / 2, 800, { align: 'center', size: 44, alpha: M.seg(w1, .5, 1) });
      if (w2 > .5) M.chip(c, 'NOW', W * 5 / 6, 800, { align: 'center', size: 44, bg: '#ffffff', alpha: M.seg(w2, .5, 1) });
      dark(c, 200, 560, .55);
      chipIn(c, 'NEW NAME TODAY', t, sc[5].speech * .2, 300, { size: 60 });
      chipIn(c, 'SKATEPARK STILL THERE', t, sc[5].speech * .6, 410, { size: 54, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 });
  } },
  // S6 CLOSE: memory question, no end card (under 2:00)
  { dur: sc[6].sceneDur, draw: (c, t) => {
      bg(c, '#0b1f3a', '#070f1f'); c.save(); c.globalAlpha = .3; c.translate(0, 360); plaza(c, t); c.restore();
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 470, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 0, .3) });
      M.kinetic(c, 'Did you skate here? Yes or no?', t, CX, 600, { size: 100, maxW: W - 240, every: .07, highlight: ['skate', 'yes', 'no?'] });
      M.text(c, 'Drop your memories below 👇', CX, 1000, { size: 56, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, sc[6].speech * .55, sc[6].speech * .55 + .3) });
      M.text(c, 'calgaryinsight.ca', CX, 1120, { size: 40, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, sc[6].speech * .6, sc[6].speech * .6 + .3) * .9 });
      vhs(c, t, .35, { play: false });
  } },
], overlay: (c, t, info) => {
  if (THUMB) return;
  if (t > 3 && info.index < 6) M.header(c, window.LOGO, W, H);
  const mid = S.total / 2; M.followPill(c, (t - (mid - 1)) / 2, W, H);
  if (info.index < 6) M.caption(c, S.captionAt(t), W, H);
} });

const T = i => sc[i].sceneStart;
window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -6 }, { t: .3, sfx: 'whoosh', gain: -11 }, { t: 1.0, sfx: 'whoosh', gain: -12 }, { t: 1.6, sfx: 'pop', gain: -12 },
  { t: T(1) - .15, sfx: 'whoosh', gain: -10 }, { t: T(1) + .05, sfx: 'impact', gain: -10 }, { t: T(1) + sc[1].speech * .3, sfx: 'pop', gain: -10 }, { t: T(1) + sc[1].speech * .7, sfx: 'pop', gain: -11 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -11 }, { t: T(2) + sc[2].speech * .1, sfx: 'pop', gain: -11 }, { t: T(2) + sc[2].speech * .25, sfx: 'impact', gain: -10 }, { t: T(2) + sc[2].speech * .55, sfx: 'pop', gain: -10 }, { t: T(2) + sc[2].speech * .62, sfx: 'whoosh', gain: -14 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -10 }, { t: T(3) + .2, sfx: 'pop', gain: -11 }, { t: T(3) + sc[3].speech * .6, sfx: 'pop', gain: -11 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -12 }, { t: T(4) + .1, sfx: 'pop', gain: -11 }, { t: T(4) + sc[4].speech * .15, sfx: 'pop', gain: -10 }, { t: T(4) + sc[4].speech * .5, sfx: 'whoosh', gain: -11 }, { t: T(4) + sc[4].speech * .5 + .4, sfx: 'pop', gain: -10 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -12 }, { t: T(5) + .15, sfx: 'impact', gain: -10 }, { t: T(5) + .95, sfx: 'impact', gain: -11 }, { t: T(5) + sc[5].speech * .2, sfx: 'pop', gain: -10 }, { t: T(5) + sc[5].speech * .6, sfx: 'pop', gain: -11 },
  { t: T(6) - .15, sfx: 'whoosh', gain: -12 },
];

// Designed thumbnail (PARAMS.card): same look as the opening frame; all text inside the centre 1080x1350 (y 285-1635)
if (P.card) window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  { dur: 1, draw: (c) => {
      const X = W * .5;
      c.save(); c.beginPath(); c.rect(X, 0, W - X, H); c.clip(); sky(c, 1.3, 'old'); skyline(c, 'gold', { old: true }); field(c, 1.3, { grey: 1 }); c.restore();
      c.save(); c.beginPath(); c.rect(0, 0, X, H); c.clip(); sky(c, 1.3, 'gold'); skyline(c, 'gold'); plaza(c, 1.3); c.restore();
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(X, 0); c.lineTo(X, H); c.stroke(); c.restore();
      board(c, 560, 1250, -.35, 1.6);
      dark(c, 270, 900, .72);
      M.text(c, 'REMEMBER THIS, CALGARY?', W / 2, 330, { size: 70, weight: 800, align: 'center', color: GOLD });
      M.text(c, 'THIS SKATEPARK', W / 2, 450, { size: 124, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'WAS A FOOTBALL', W / 2, 600, { size: 124, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'STADIUM', W / 2, 750, { size: 130, weight: 800, align: 'center', color: GOLD });
      vhs(c, 0, .8);
      M.chip(c, 'SHAW MILLENNIUM PARK', W / 2, 1500, { align: 'center', size: 56 });
      if (window.LOGO) c.drawImage(window.LOGO, 950, 1530, 90, 90);
  } }] });
