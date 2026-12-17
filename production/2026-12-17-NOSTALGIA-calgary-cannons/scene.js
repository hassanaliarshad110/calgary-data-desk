/* 2026-12-17 NOSTALGIA · Remember This, Calgary? Ep 3: "Calgary had its own Triple A baseball team." (Calgary Cannons, Burns Stadium)
 * Lead identity Data Explainer (kinetic hook, chips, calendar, counter, name cards), with a Storyteller map pin by McMahon Stadium (S1),
 * a map journey out of Calgary toward Albuquerque (S4) and a THEN -> NOW wipe (S5). Continuity anchor: the drawn dusk ballpark
 * (navy-roofed grandstand, four light towers, scoreboard), reused in every scene. Retro VHS finish on THEN scenes.
 * Every on-screen fact maps to the audited claims table (packages/2026-12-17-NOSTALGIA-calgary-cannons.md, C1-C12; audits/2026-12-17-NOSTALGIA.md).
 * No team logo, wordmark, uniform, mascot, cannon graphic or player likeness: names are plain text only.
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=... */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {}, THUMB = !!P.thumb;
const DURS = P.durs ? String(P.durs).split(',').map(Number) : [2.5, 4.4, 4.6, 4.6, 4.6, 4.8, 5.0];
const S = M.script([
  { text: 'Calgary had its own Triple A baseball team.', dur: DURS[0] },
  { text: 'The Calgary Cannons played at Burns Stadium, just north of McMahon Stadium.', dur: DURS[1] },
  { text: 'Their first season was nineteen eighty-five, and the home opener was snowed out.', dur: DURS[2] },
  { text: 'Future big-league stars played here, including Edgar Martinez and Alex Rodriguez.', dur: DURS[3] },
  { text: 'After two thousand two, the team moved to Albuquerque and became the Isotopes.', dur: DURS[4] },
  { text: 'In twenty twenty-five, the stadium came down, to make way for a planned fieldhouse.', dur: DURS[5] },
  { text: 'Did you ever catch a Cannons game? Yes or no? Drop your memories below.', dur: DURS[6] },
], { lead: .3, gap: .3, tail: 1.6 });
const sc = S.scenes;
const GOLD = M.house.gold, ORANGE = '#F7931E', SEAT = '#9a3a3f', SEAT2 = '#7c2e33', ROOF = '#1b2f52', CONC = '#9a958c', GRASS = '#2f7d3c', GRASS2 = '#2a7036', DIRT = '#a8743f';
const SRC = 'Sources: Calgary Herald · CTV News · Calgary Journal · Alberta Dugout Stories';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const MCM = () => M.geo.lm('McMahon Stadium') || [-2400, 3900, 0];
const PARK = () => { const m = MCM(); return [m[0] + 60, m[1] + 380, 0]; };   // just north of McMahon Stadium (C4)

function bg(c, top = '#13284a', bot = '#070f1f') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 50, alpha: Math.min(1, k) }, o)); }
function dusk(c, t, night = 0) {   // dusk sky: deep blue to orange horizon (night: darker)
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, night ? '#050c1e' : '#0f2550'); g.addColorStop(.42, night ? '#0d1d42' : '#3a3f78'); g.addColorStop(.58, night ? '#1d2a55' : '#d9774a'); g.addColorStop(1, '#0b1a14');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rnd = M.rng(9); for (let i = 0; i < 90; i++) { const x = rnd() * W, y = rnd() * 700, tw = .5 + .5 * Math.sin(t * 2.5 + i); c.fillStyle = `rgba(255,255,255,${(.15 + .5 * tw) * (night ? 1 : .6)})`; c.fillRect(x, y, 2.5, 2.5); }
}
/** the ballpark, seen from centre field toward home plate. hy = horizon (top of field). o: {lights 0..1 per tower, board, grey, gone 0..1, snow, ghost} */
function park(c, hy, t, o = {}) {
  c.save(); if (o.grey) c.filter = `sepia(${o.grey * .55}) saturate(${1 - .15 * o.grey})`;
  // field: fills from the horizon to the bottom edge (full bleed)
  const fg = c.createLinearGradient(0, hy, 0, H); fg.addColorStop(0, GRASS2); fg.addColorStop(1, '#174a22'); c.fillStyle = fg; c.fillRect(0, hy, W, H - hy);
  for (let k = 0; k < 9; k++) { c.fillStyle = k % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; const y0 = hy + (k * k) * 9, y1 = hy + ((k + 1) * (k + 1)) * 9; c.fillRect(0, y0, W, y1 - y0); }
  // infield diamond in perspective (home plate near the stands)
  const hx = W / 2, hp = hy + 40, d = 330;
  c.fillStyle = DIRT; c.beginPath(); c.moveTo(hx, hp - 10); c.lineTo(hx + d * 1.15, hp + 150); c.lineTo(hx, hp + 330); c.lineTo(hx - d * 1.15, hp + 150); c.closePath(); c.fill();
  c.fillStyle = GRASS; c.beginPath(); c.moveTo(hx, hp + 35); c.lineTo(hx + d * .82, hp + 150); c.lineTo(hx, hp + 270); c.lineTo(hx - d * .82, hp + 150); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(hx, hp); c.lineTo(-200, hp + 520); c.moveTo(hx, hp); c.lineTo(W + 200, hp + 520); c.stroke();
  c.fillStyle = '#fff'; [[hx, hp], [hx + d * .95, hp + 150], [hx, hp + 300], [hx - d * .95, hp + 150]].forEach(([x, y]) => { c.fillRect(x - 10, y - 6, 20, 12); });
  c.fillStyle = DIRT; c.beginPath(); c.ellipse(hx, hp + 150, 34, 16, 0, 0, 7); c.fill();
  // grandstand behind home plate (fades out when gone)
  const ga = 1 - (o.gone || 0);
  if (o.ghost) { c.save(); c.setLineDash([16, 12]); c.strokeStyle = `rgba(255,255,255,${.55 * o.ghost})`; c.lineWidth = 4; c.beginPath(); c.moveTo(130, hy); c.lineTo(190, hy - 200); c.lineTo(890, hy - 200); c.lineTo(950, hy); c.stroke(); c.restore(); }
  if (ga > 0) { c.save(); c.globalAlpha = ga;
    c.fillStyle = CONC; c.beginPath(); c.moveTo(110, hy); c.lineTo(150, hy - 60); c.lineTo(930, hy - 60); c.lineTo(970, hy); c.closePath(); c.fill();
    for (let r = 0; r < 6; r++) { const y = hy - 60 - r * 22, inset = 150 + r * 8; c.fillStyle = r % 2 ? SEAT : SEAT2; c.fillRect(inset, y - 20, W - inset * 2, 20);
      c.fillStyle = 'rgba(0,0,0,.25)'; for (let s = inset + 20; s < W - inset; s += 46) c.fillRect(s, y - 20, 3, 20); }
    c.fillStyle = ROOF; c.beginPath(); c.moveTo(170, hy - 190); c.lineTo(230, hy - 235); c.lineTo(850, hy - 235); c.lineTo(910, hy - 190); c.closePath(); c.fill();
    c.fillStyle = '#0e1c36'; for (let k = 0; k < 7; k++) c.fillRect(215 + k * 108, hy - 192, 10, 60);
    c.restore(); }
  // light towers (four): poles + lamp banks; lights[k] 0..1
  const towers = [[46, 560], [250, 420], [830, 420], [1034, 560]];
  towers.forEach(([x, hgt], k) => { const top = hy - hgt, on = o.lights ? o.lights[k] ?? o.lights : 0;
    c.fillStyle = '#2b3445'; c.fillRect(x - 6, top, 12, hgt + 30);
    c.fillStyle = '#1a2233'; M.rr(c, x - 60, top - 48, 120, 56, 6); c.fill();
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { c.fillStyle = on > .05 ? `rgba(255,244,205,${.35 + .65 * on})` : '#3c4558'; c.beginPath(); c.arc(x - 42 + i * 28, top - 34 + j * 26, 10, 0, 7); c.fill(); }
    if (on > .05) { c.save(); c.globalAlpha = .28 * on * ga + .05 * on; const g = c.createRadialGradient(x, top - 20, 10, x, top - 20, 420); g.addColorStop(0, 'rgba(255,240,200,.9)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(x - 420, top - 440, 840, 880); c.restore(); } });
  // scoreboard on the left-field side (plain text only)
  if (o.board !== false && ga > 0) { c.save(); c.globalAlpha = ga; const bx = 330, by = hy - 345, bw = 420, bh = 110;
    c.fillStyle = '#2b3445'; c.fillRect(bx + 40, by + bh, 12, 120); c.fillRect(bx + bw - 52, by + bh, 12, 120);
    M.rr(c, bx, by, bw, bh, 10); c.fillStyle = '#0d1424'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke();
    M.text(c, o.board || 'CALGARY', bx + bw / 2, by + 26, { size: (o.board || 'CALGARY').length > 10 ? 50 : 64, weight: 800, align: 'center', color: o.boardColor || '#ffd36a', shadow: false }); c.restore(); }
  c.restore();
}
function ball(c, x, y, r = 22, spin = 0) { c.save(); c.translate(x, y); c.rotate(spin); c.fillStyle = '#fbfaf5'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.strokeStyle = '#d6453c'; c.lineWidth = r * .12; c.beginPath(); c.arc(-r * 1.25, 0, r * .95, -.9, .9); c.stroke(); c.beginPath(); c.arc(r * 1.25, 0, r * .95, Math.PI - .9, Math.PI + .9); c.stroke(); c.restore(); }
function arcBall(c, t, t0, dur, x0, y0, x1, y1, peak) {   // a ball flying with a trail
  const u = (t - t0) / dur; if (u < 0 || u > 1.05) return; const p = Math.min(1, u);
  const pos = s => [M.lerp(x0, x1, s), M.lerp(y0, y1, s) - Math.sin(s * Math.PI) * peak];
  c.save(); for (let k = 1; k <= 14; k++) { const s = Math.max(0, p - k * .018), [x, y] = pos(s); c.fillStyle = `rgba(255,255,255,${.4 * (1 - k / 14)})`; c.beginPath(); c.arc(x, y, 16 * (1 - k / 18), 0, 7); c.fill(); } c.restore();
  const [x, y] = pos(p); ball(c, x, y, 24, t * 9);
}
function vhs(c, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha = .16 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  const by = ((t * 210) % (H + 300)) - 150; c.save(); c.globalAlpha = .18 * k; const g = c.createLinearGradient(0, by - 40, 0, by + 40); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, by - 40, W, 80); c.restore();
  c.save(); c.globalAlpha = .07 * k; c.globalCompositeOperation = 'screen'; c.fillStyle = '#ff2a2a'; c.fillRect(0, 0, 4, H); c.fillStyle = '#2affff'; c.fillRect(W - 4, 0, 4, H); c.restore();
  c.save(); c.globalAlpha = .1 * k; c.fillStyle = '#ffb060'; c.fillRect(0, 0, W, H); c.restore();
  if (o.play !== false) { const on = Math.floor(t * 2) % 2 === 0; M.text(c, 'PLAY ▶', 60, 70, { size: 44, weight: 700, color: '#ffffff', alpha: (on ? .95 : .7) * k, shadow: 6 }); }
}
const HOOK = 'We had Triple-A baseball';
const HY = 1150;

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: series tag + first hook word at frame 0; the ballpark rises, towers light one by one, a ball arcs over (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      dusk(c, t);
      const rise = THUMB ? 1 : M.seg(t, 0, .9, 'outCubic'), hy = M.lerp(1500, HY, rise), z = 1 + .05 * M.seg(t, 0, sc[0].sceneDur, 'linear');
      const L = THUMB ? [1, 1, 1, 1] : [0, 1, 2, 3].map(k => M.seg(t, .15 + k * .22, .3 + k * .22));
      c.save(); c.translate(W / 2, hy); c.scale(z, z); c.translate(-W / 2, -hy); park(c, hy, t, { lights: L }); c.restore();
      if (!THUMB) arcBall(c, t, .2, 1.8, 980, 760, 120, 820, 260);
      dark(c, 160, 660, .66);
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 220, { size: 64, weight: 800, align: 'center', color: GOLD, tracking: .02 });
      M.kinetic(c, HOOK, t, CX, 320, { t0: -.3, size: 122, maxW: 900, highlight: ['triple-a', 'baseball'], every: .08 });
      vhs(c, t, 1);
  } },
  // S1 the team: scoreboard flips to CALGARY CANNONS, chip BURNS STADIUM, then a map pin just north of McMahon Stadium (C2, C3, C4)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      const split = sc[1].speech * .5;
      if (t < split) { dusk(c, t); const fl = M.seg(t, .1, .5, 'inOutCubic');
        park(c, HY, t, { lights: 1, board: fl < .5 ? 'CALGARY' : 'CALGARY CANNONS', boardColor: fl < .5 ? '#ffd36a' : '#ffffff' });
        chipIn(c, 'CALGARY CANNONS', t, .35, 300, { size: 76 });
        chipIn(c, 'BURNS STADIUM', t, sc[1].speech * .22, 420, { size: 58, bg: '#ffffff' });
        M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .6);
      } else { const u = t - split;
        const w = M.world({ sky: 'dusk', fog: { near: 12000, far: 60000, max: .35 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
        const a = PARK(), m = MCM();
        M.pin(w, m, 'McMAHON STADIUM', { p: M.seg(u, 0, .3, 'linear'), size: 34, scale: 1.0 });
        M.pin(w, a, 'BURNS STADIUM', { p: M.seg(u, .25, .6, 'linear'), size: 44, scale: 1.25 }); M.ping(w, a, t, { r: 110 });
        w.render(c, M.camera(M.moves.dive(a, M.seg(u, 0, sc[1].sceneDur - split, 'outCubic'), { h0: 9000, h1: 6500, back0: 2600, back1: 3200, ahead: 0 }), W, H));
        M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
        M.chip(c, 'BURNS STADIUM', CX, 300, { align: 'center', size: 58, bg: '#ffffff' });
        chipIn(c, 'NORTHWEST CALGARY', u, .3, 410, { size: 48 });
      }
  } },
  // S2 1985: calendar 1985, snow falls on the field, HOME OPENER SNOWED OUT (C5, C6)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      dusk(c, t, 1); const sn = M.seg(t, sc[2].speech * .45, sc[2].speech * .65);
      park(c, HY, t, { lights: .7, board: sn > .3 ? 'SNOW' : 'HOME OPENER', boardColor: sn > .3 ? '#bfe6ff' : '#ffd36a' });
      if (sn > 0) { c.save(); c.globalAlpha = .8 * sn; c.fillStyle = 'rgba(235,242,250,.9)'; c.fillRect(0, HY + 60 - 40 * sn, W, H); c.restore(); c.save(); c.globalAlpha = sn; M.weather(c, 'snow', t, W, H, { count: 420, wind: 30 }); c.restore(); }
      const k = M.seg(t, 0, .35, 'outBack');
      c.save(); c.translate(CX, 360); c.scale(k, k); M.rr(c, -190, -130, 380, 250, 24); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = '#d6453c'; M.rr(c, -190, -130, 380, 70, 24); c.fill(); c.fillRect(-190, -90, 380, 30);
      M.text(c, '1985', 0, -50, { size: 130, weight: 800, align: 'center', color: '#0b1f3a', shadow: false }); c.restore();
      chipIn(c, 'FIRST SEASON', t, sc[2].speech * .2, 560, { size: 52, bg: '#ffffff' });
      chipIn(c, 'HOME OPENER SNOWED OUT', t, sc[2].speech * .6, 660, { size: 56 });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .8);
  } },
  // S3 stars: night game, a ball leaves the park, FUTURE BIG-LEAGUE STARS + two text-only name cards (C7)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      dusk(c, t, 1); const z = 1 + .04 * M.seg(t, 0, sc[3].sceneDur);
      c.save(); c.translate(W / 2, HY); c.scale(z, z); c.translate(-W / 2, -HY); park(c, HY, t, { lights: 1 }); c.restore();
      arcBall(c, t, .15, 1.6, W / 2, HY + 60, 1150, 520, 380);
      chipIn(c, 'FUTURE BIG-LEAGUE STARS', t, .2, 350, { size: 60 });
      const card = (name, t0, y) => { const k = M.seg(t, t0, t0 + .4, 'outCubic'); if (k <= 0) return; c.save(); c.translate(M.lerp(-700, 0, k), 0);
        M.rr(c, 110, y, W - 220, 120, 18); c.fillStyle = 'rgba(11,31,58,.92)'; c.fill(); c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
        M.text(c, name, W / 2, y + 22, { size: 70, weight: 800, align: 'center', color: '#fff', shadow: false }); c.restore(); };
      card('EDGAR MARTINEZ', sc[3].speech * .55, 470); card('ALEX RODRIGUEZ', sc[3].speech * .78, 620);
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .6);
  } },
  // S4 the move: counter 1985 -> 2002, map pulls back from the pin, an orange arc leaves Calgary to the south; ALBUQUERQUE, NOW: THE ISOTOPES (C8, C9)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 20000, far: 90000, max: .3 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
      const a = PARK(), b = [a[0] + 9000, a[1] - 60000, 0];
      const arc = []; for (let i = 0; i <= 40; i++) { const u = i / 40; arc.push([M.lerp(a[0], b[0], u), M.lerp(a[1], b[1], u), Math.sin(u * Math.PI) * 9000]); }
      const fly = M.seg(t, sc[4].speech * .3, sc[4].speech * .75, 'inOutCubic');
      if (fly > 0) w.line(arc, { wpx: 10, color: ORANGE, p: fly, glow: true, order: 9 });
      M.pin(w, a, 'CALGARY', { p: 1, size: 44, scale: 1.3 }); M.ping(w, a, t, { r: 160 });
      w.render(c, M.camera(M.moves.dive([a[0], a[1] - 9000, 0], M.seg(t, 0, sc[4].sceneDur, 'outCubic'), { h0: 30000, h1: 42000, back0: 9000, back1: 14000, ahead: 0 }), W, H));
      M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
      const p = M.seg(t, .05, sc[4].speech * .28, 'inOutCubic');
      M.text(c, `${Math.round(M.lerp(1985, 2002, p))}`, CX, 240, { size: 140, weight: 800, align: 'center', color: '#fff' });
      chipIn(c, '1985–2002 IN CALGARY', t, sc[4].speech * .2, 960, { size: 50, bg: '#ffffff' });
      chipIn(c, '→ ALBUQUERQUE', t, sc[4].speech * .55, 1060, { size: 62 });
      chipIn(c, 'NOW: THE ISOTOPES', t, sc[4].speech * .8, 1170, { size: 56, bg: '#ffffff' });
  } },
  // S5 THEN -> NOW: left VHS 1990s ballpark, right 2025: stands fade out, chip STADIUM COMES DOWN, dashed PLANNED FIELDHOUSE (C10, C11)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      const wipe = M.seg(t, .2, 1.2, 'inOutCubic'), X = M.lerp(W, W / 2, wipe), gone = M.seg(t, sc[5].speech * .3, sc[5].speech * .55, 'inOutCubic');
      c.save(); c.beginPath(); c.rect(0, 0, X, H); c.clip(); dusk(c, t); park(c, HY, t, { lights: 1, grey: 1 }); vhs(c, t, 1, { play: false }); c.restore();
      c.save(); c.beginPath(); c.rect(X, 0, W - X, H); c.clip(); bg(c, '#5d8fc9', '#cfe3f2'); park(c, HY, t, { lights: 0, gone, ghost: M.seg(t, sc[5].speech * .65, sc[5].speech * .85) });
      if (gone > 0 && gone < 1) { const rnd = M.rng(4); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(200,190,170,${.5 * (1 - gone) + .1})`; c.beginPath(); c.arc(X + rnd() * (W - X), HY - rnd() * 260 * gone, 8 + rnd() * 30, 0, 7); c.fill(); } }
      c.restore();
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(X, 540); c.lineTo(X, 1300); c.stroke(); c.restore();
      M.chip(c, 'THEN · 1990s', W / 4 + 10, 560, { align: 'center', size: 46, bg: '#ffffff' });
      if (wipe > .5) M.chip(c, 'NOW', W * .75 - 30, 560, { align: 'center', size: 46, alpha: M.seg(wipe, .5, 1) });
      dark(c, 200, 520, .55);
      chipIn(c, '2025: STADIUM COMES DOWN', t, sc[5].speech * .2, 300, { size: 56 });
      chipIn(c, 'PLANNED FIELDHOUSE', t, sc[5].speech * .68, 410, { size: 54, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 });
  } },
  // S6 CLOSE: memory question, no end card (under 2:00)
  { dur: sc[6].sceneDur, draw: (c, t) => {
      bg(c, '#0b1f3a', '#070f1f'); c.save(); c.globalAlpha = .35; park(c, 1480, t, { lights: .8, board: false }); c.restore();
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 470, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 0, .3) });
      M.kinetic(c, 'Did you ever catch a Cannons game? Yes or no?', t, CX, 600, { size: 92, maxW: W - 240, every: .07, highlight: ['yes', 'no?', 'cannons'] });
      M.text(c, 'Drop your memories below 👇', CX, 1080, { size: 56, weight: 700, align: 'center', color: GOLD, alpha: M.seg(t, sc[6].speech * .55, sc[6].speech * .55 + .3) });
      M.text(c, 'calgaryinsight.ca', CX, 1200, { size: 40, weight: 600, align: 'center', color: '#fff', alpha: M.seg(t, sc[6].speech * .6, sc[6].speech * .6 + .3) * .9 });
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
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -6 }, { t: .2, sfx: 'whoosh', gain: -12 }, { t: .4, sfx: 'pop', gain: -13 }, { t: .62, sfx: 'pop', gain: -13 }, { t: .84, sfx: 'pop', gain: -13 },
  { t: T(1) - .15, sfx: 'whoosh', gain: -10 }, { t: T(1) + .35, sfx: 'pop', gain: -10 }, { t: T(1) + sc[1].speech * .22, sfx: 'pop', gain: -11 }, { t: T(1) + sc[1].speech * .5, sfx: 'whoosh', gain: -12 }, { t: T(1) + sc[1].speech * .5 + .4, sfx: 'pop', gain: -10 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -11 }, { t: T(2) + .05, sfx: 'impact', gain: -10 }, { t: T(2) + sc[2].speech * .2, sfx: 'pop', gain: -11 }, { t: T(2) + sc[2].speech * .6, sfx: 'pop', gain: -10 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -10 }, { t: T(3) + .15, sfx: 'impact', gain: -9 }, { t: T(3) + .3, sfx: 'whoosh', gain: -12 }, { t: T(3) + sc[3].speech * .55, sfx: 'whoosh', gain: -13 }, { t: T(3) + sc[3].speech * .78, sfx: 'whoosh', gain: -13 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -12 }, { t: T(4) + .05, sfx: 'ticks', dur: sc[4].speech * .25, gain: -15 }, { t: T(4) + sc[4].speech * .3, sfx: 'whoosh', gain: -11 }, { t: T(4) + sc[4].speech * .55, sfx: 'pop', gain: -10 }, { t: T(4) + sc[4].speech * .8, sfx: 'pop', gain: -11 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -12 }, { t: T(5) + .2, sfx: 'whoosh', gain: -13 }, { t: T(5) + sc[5].speech * .2, sfx: 'pop', gain: -10 }, { t: T(5) + sc[5].speech * .32, sfx: 'impact', gain: -9 }, { t: T(5) + sc[5].speech * .68, sfx: 'pop', gain: -11 },
  { t: T(6) - .15, sfx: 'whoosh', gain: -12 },
];

// Designed thumbnail (PARAMS.card): same look as the opening frame; all text inside the centre 1080x1350 (y 285-1635)
if (P.card) window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  { dur: 1, draw: (c) => {
      dusk(c, 1.3);
      park(c, 1120, 1.3, { lights: 1 });
      ball(c, 820, 860, 44, .6);
      dark(c, 280, 860, .7);
      M.text(c, 'REMEMBER THIS, CALGARY?', W / 2, 330, { size: 70, weight: 800, align: 'center', color: GOLD });
      M.text(c, 'WE HAD TRIPLE-A', W / 2, 450, { size: 124, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'BASEBALL', W / 2, 600, { size: 130, weight: 800, align: 'center', color: GOLD });
      vhs(c, 0, 1);
      M.chip(c, 'CALGARY CANNONS', W / 2, 1500, { align: 'center', size: 56 });
      if (window.LOGO) c.drawImage(window.LOGO, 950, 1530, 90, 90);
  } }] });
