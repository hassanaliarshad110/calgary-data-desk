/* 2026-12-10 NOSTALGIA · Remember This, Calgary? Ep 2: "This art gallery used to be Calgary's science centre." (Centennial Planetarium)
 * Lead identity Data Explainer (kinetic hook, chips, sign swap, year counter), with a Storyteller map journey (old site -> Telus Spark, S4)
 * and a THEN -> NOW wipe (S5). Continuity anchor: the drawn raw-concrete building with a cut-away dome full of turning stars, reused in
 * every scene. Retro VHS finish on THEN scenes. Every on-screen fact maps to the audited claims table
 * (packages/2026-12-10-NOSTALGIA-planetarium-science-centre.md, C1-C11; audits/2026-12-10-NOSTALGIA.md).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 --param durs=... */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30, P = window.PARAMS || {}, THUMB = !!P.thumb;
const DURS = P.durs ? String(P.durs).split(',').map(Number) : [2.5, 5.6, 3.2, 3.6, 4.6, 4.8, 5.2];
const S = M.script([
  { text: "This art gallery used to be Calgary's science centre.", dur: DURS[0] },
  { text: "It opened in nineteen sixty-seven as the Centennial Planetarium, for Canada's hundredth birthday.", dur: DURS[1] },
  { text: 'In nineteen eighty-four, the Calgary Science Centre moved in.', dur: DURS[2] },
  { text: 'It stayed for twenty-seven years, with a giant dome theatre.', dur: DURS[3] },
  { text: 'In twenty eleven, the science centre moved to the northeast, as Telus Spark.', dur: DURS[4] },
  { text: "Today it's Contemporary Calgary, an art gallery, and the dome is still there.", dur: DURS[5] },
  { text: 'Did you see a show under the dome? Yes or no? Drop your memories below.', dur: DURS[6] },
], { lead: .3, gap: .3, tail: 1.6 });
const sc = S.scenes;
const GOLD = M.house.gold, ORANGE = '#F7931E', RED = '#ff6b5e', CON = '#8d8a84', CON2 = '#6f6c67', CON3 = '#a9a59e', SKYD = '#0a1a3a';
const SRC = 'Sources: Government of Canada (July 2026) · Contemporary Calgary · City of Calgary';
const MAPC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const OLD = () => { const m = M.geo.lm('Mewata Armoury'); return m ? [m[0], m[1] + 90, 0] : [-1221, 266, 0]; };   // 701 11 St SW, beside Mewata Armoury (C7)
const SPARK = () => M.geo.lm('TELUS Spark Science Centre') || [3311, 1008, 0];

function bg(c, top = '#13284a', bot = '#070f1f') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function dark(c, y0, y1, a = .62) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
function chipIn(c, s, t, t0, y, o = {}) { const k = M.seg(t, t0, t0 + .3, 'outBack'); if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: 50, alpha: Math.min(1, k) }, o)); }
function stars(c, cx, cy, r, t, o = {}) {   // a turning star field clipped to a circle/dome
  const rnd = M.rng(o.seed || 11), n = o.n || 140, rot = t * (o.spin ?? .12);
  for (let i = 0; i < n; i++) { const a = rnd() * 7 + rot, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, tw = .5 + .5 * Math.sin(t * 3 + i);
    c.fillStyle = `rgba(255,255,255,${.35 + .6 * tw})`; c.beginPath(); c.arc(x, y, rnd() < .1 ? 3.2 : 1.6, 0, 7); c.fill(); }
}
/** the building: raw-concrete block with angled walls; west wing dome cut away (stars inside). o: {sign, dome:1, grey, art, draw (0..1 line-draw), glow} */
function building(c, x, y, w, h, t, o = {}) {
  c.save(); if (o.grey) c.filter = `sepia(${o.grey * .6}) saturate(${1 - .2 * o.grey})`;
  const dr = w * .23, dcx = x + w * .28, dcy = y - h * .05;     // dome centre (west wing)
  const body = [[x, y + h], [x + w * .04, y], [x + w * .52, y - h * .12], [x + w, y + h * .06], [x + w, y + h]];
  const dw = o.draw ?? 1;
  // dome: dark sky with stars, rim
  c.save(); c.beginPath(); c.arc(dcx, dcy, dr, Math.PI, 0); c.closePath(); c.clip();
  const g = c.createRadialGradient(dcx, dcy, 10, dcx, dcy, dr); g.addColorStop(0, '#1e3f7a'); g.addColorStop(1, SKYD); c.fillStyle = g; c.fillRect(dcx - dr, dcy - dr, dr * 2, dr);
  if (o.dome !== 0) { stars(c, dcx, dcy, dr, t, { n: 90 }); const pa = t * .4; c.fillStyle = ORANGE; c.beginPath(); c.arc(dcx + Math.cos(pa) * dr * .6, dcy - Math.abs(Math.sin(pa)) * dr * .55, 9, 0, 7); c.fill();
    c.fillStyle = '#7fc8ff'; c.beginPath(); c.arc(dcx - Math.cos(pa * .7) * dr * .45, dcy - Math.abs(Math.sin(pa * .7 + 1)) * dr * .4, 6, 0, 7); c.fill(); }
  if (o.led) { c.globalAlpha = o.led; const hue = (t * 40) % 360; const lg = c.createLinearGradient(dcx - dr, 0, dcx + dr, 0); lg.addColorStop(0, `hsla(${hue},80%,60%,.55)`); lg.addColorStop(1, `hsla(${(hue + 120) % 360},80%,60%,.55)`); c.fillStyle = lg; c.fillRect(dcx - dr, dcy - dr, dr * 2, dr); c.globalAlpha = 1; }
  c.restore();
  c.save(); c.globalAlpha = Math.min(1, dw * 1.2); c.strokeStyle = CON3; c.lineWidth = 14; c.beginPath(); c.arc(dcx, dcy, dr, Math.PI, 0); c.stroke(); c.restore();
  if (o.glow) { c.save(); c.globalAlpha = o.glow * (.6 + .3 * Math.sin(t * 3)); c.strokeStyle = GOLD; c.lineWidth = 10; c.shadowColor = GOLD; c.shadowBlur = 40; c.beginPath(); c.arc(dcx, dcy, dr + 12, Math.PI, 0); c.stroke(); c.restore(); }
  // body
  if (dw >= 1) { c.beginPath(); body.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fillStyle = CON; c.fill();
    c.save(); c.clip(); c.strokeStyle = CON2; c.lineWidth = 3; for (let k = 0; k < 14; k++) { const yy = y - h * .15 + k * h * .09; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy + h * .02); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + w * .52, y - h * .2, w * .48, h * 1.3); c.restore();
    // windows / entrance band
    c.fillStyle = o.art ? '#f4e6c4' : 'rgba(255,214,140,.75)'; for (let k = 0; k < 6; k++) c.fillRect(x + w * .58 + k * w * .065, y + h * .42, w * .045, h * .16);
    if (o.art) { const cols = ['#e2483d', '#2bb3a3', GOLD, '#4a6fd8', ORANGE, '#e2483d']; for (let k = 0; k < 6; k++) { c.fillStyle = cols[k]; const s = M.seg(o.art, k * .1, k * .1 + .3); c.fillRect(x + w * .58 + k * w * .065 + 8, y + h * .45, (w * .045 - 16) * s, h * .1); } }
    c.fillStyle = '#2a2a2a'; c.fillRect(x + w * .14, y + h * .72, w * .18, h * .28);
  } else { c.save(); c.strokeStyle = GOLD; c.lineWidth = 6; c.setLineDash([2000]); const per = body.reduce((s, p, i) => i ? s + Math.hypot(p[0] - body[i - 1][0], p[1] - body[i - 1][1]) : 0, 0) + w; c.lineDashOffset = 2000 - per * dw;
    c.beginPath(); body.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.stroke(); c.restore(); }
  // sign (plain text)
  if (o.sign && dw >= 1) { const sy = y + h * .2, sx = x + w * .73; c.save(); if (o.signX) c.translate(o.signX, 0); c.globalAlpha = o.signA ?? 1;
    c.font = M.font(o.signSize || 38, 800); const tw = c.measureText(o.sign).width + 40; M.rr(c, sx - tw / 2, sy - 30, tw, 64, 10); c.fillStyle = 'rgba(7,13,24,.85)'; c.fill();
    M.text(c, o.sign, sx, sy - 24, { size: o.signSize || 38, weight: 800, align: 'center', color: o.signColor || '#fff', shadow: false }); c.restore(); }
  c.restore();
}
function vhs(c, t, k = 1, o = {}) {
  if (k <= 0) return; c.save(); c.globalAlpha = .16 * k; c.fillStyle = '#000'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  const by = ((t * 210) % (H + 300)) - 150; c.save(); c.globalAlpha = .18 * k; const g = c.createLinearGradient(0, by - 40, 0, by + 40); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, by - 40, W, 80); c.restore();
  c.save(); c.globalAlpha = .07 * k; c.globalCompositeOperation = 'screen'; c.fillStyle = '#ff2a2a'; c.fillRect(0, 0, 4, H); c.fillStyle = '#2affff'; c.fillRect(W - 4, 0, 4, H); c.restore();
  c.save(); c.globalAlpha = .1 * k; c.fillStyle = '#ffb060'; c.fillRect(0, 0, W, H); c.restore();
  if (o.play !== false) { const on = Math.floor(t * 2) % 2 === 0; M.text(c, 'PLAY ▶', 60, 70, { size: 44, weight: 700, color: '#ffffff', alpha: (on ? .95 : .7) * k, shadow: 6 }); }
}
function nightSky(c, t) { bg(c, '#0f2550', '#070f1f'); stars(c, W / 2, 500, 900, t, { n: 160, spin: .02, seed: 5 }); }
const HOOK = 'This was the science centre';

window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  // S0 HOOK: frame 0 shows the series tag, the first hook word and the building with its star dome rising (C1)
  { dur: sc[0].sceneDur, trans: { kind: 'zoom', dur: .35 }, draw: (c, t) => {
      nightSky(c, t);
      const rise = THUMB ? 1 : M.seg(t, 0, 1.0, 'outCubic'), gy = M.lerp(1500, 900, rise), z = 1 + .05 * M.seg(t, 0, sc[0].sceneDur, 'linear');
      c.save(); c.translate(W / 2, gy); c.scale(z, z); c.translate(-W / 2, -gy); building(c, 160, gy, 760, 280, t, {}); c.restore();
      const cm = ((t * .9) % 2.4); if (cm < 1) { c.strokeStyle = `rgba(255,255,255,${1 - cm})`; c.lineWidth = 4; c.beginPath(); c.moveTo(900 - cm * 500, 700 + cm * 160); c.lineTo(980 - cm * 500, 680 + cm * 160); c.stroke(); }
      dark(c, 160, 660, .7);
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 220, { size: 64, weight: 800, align: 'center', color: GOLD, tracking: .02 });
      M.kinetic(c, HOOK, t, CX, 320, { t0: -.3, size: 122, maxW: 900, highlight: ['science', 'centre'], every: .08 });
      vhs(c, t, 1);
  } },
  // S1 1967: the building draws itself, sign CENTENNIAL PLANETARIUM, OPENED 1967, FOR CANADA'S 100TH (C2, C3)
  { dur: sc[1].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      nightSky(c, t); const d = M.seg(t, 0, sc[1].speech * .35, 'inOutCubic'), dw = d < 1 ? d * .999 : 1;
      building(c, 160, 900, 760, 280, t, { draw: dw, sign: 'CENTENNIAL PLANETARIUM', signSize: 34 });
      chipIn(c, 'OPENED 1967', t, sc[1].speech * .15, 300, { size: 72 });
      chipIn(c, 'CENTENNIAL PLANETARIUM', t, sc[1].speech * .4, 420, { size: 52, bg: '#ffffff' });
      const kb = M.seg(t, sc[1].speech * .68, sc[1].speech * .68 + .4, 'outBack');
      if (kb > 0) { c.save(); c.translate(880, 680); c.scale(kb * .82, kb * .82); c.fillStyle = '#e2483d'; c.beginPath(); c.arc(0, 0, 96, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke();
        M.text(c, '100', 0, -48, { size: 84, weight: 800, align: 'center', color: '#fff', shadow: false }); c.restore();
        for (let f = 0; f < 3; f++) { const ph = ((t - sc[1].speech * .68) * .9 + f * .33) % 1, fx = 200 + f * 230, fy = 640 - f * 40; c.strokeStyle = [GOLD, '#fff', ORANGE][f]; c.globalAlpha = 1 - ph; c.lineWidth = 4;
          for (let r = 0; r < 10; r++) { const a = r / 10 * 6.283; c.beginPath(); c.moveTo(fx + Math.cos(a) * ph * 30, fy + Math.sin(a) * ph * 30); c.lineTo(fx + Math.cos(a) * ph * 90, fy + Math.sin(a) * ph * 90); c.stroke(); } c.globalAlpha = 1; }
        chipIn(c, "FOR CANADA'S 100TH", t, sc[1].speech * .7, 520, { size: 56 }); }
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .6);
  } },
  // S2 1984: calendar flips 1967 -> 1984, sign swaps to CALGARY SCIENCE CENTRE (C4)
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      nightSky(c, t); const sw = M.seg(t, sc[2].speech * .45, sc[2].speech * .45 + .5, 'inOutCubic');
      building(c, 160, 900, 760, 280, t, { sign: sw < .5 ? 'CENTENNIAL PLANETARIUM' : 'CALGARY SCIENCE CENTRE', signSize: 34, signX: (sw < .5 ? sw : 1 - sw) * 2 * 700, signColor: sw < .5 ? '#fff' : GOLD });
      const yr = Math.round(M.lerp(1967, 1984, M.seg(t, .05, sc[2].speech * .4, 'inOutCubic')));
      c.save(); M.rr(c, CX - 190, 230, 380, 250, 24); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = '#e2483d'; M.rr(c, CX - 190, 230, 380, 70, 24); c.fill(); c.fillRect(CX - 190, 270, 380, 30);
      M.text(c, String(yr), CX, 310, { size: 130, weight: 800, align: 'center', color: '#0b1f3a', shadow: false }); c.restore();
      chipIn(c, 'SCIENCE CENTRE MOVES IN', t, sc[2].speech * .5, 560, { size: 56 });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .8);
  } },
  // S3 27 years: inside the dome theatre, seats + moving sky, counter 1984 -> 2011 (C5, C6)
  { dur: sc[3].sceneDur, trans: { kind: 'whip', dur: .3 }, draw: (c, t) => {
      bg(c, '#06102a', '#03060f'); const dcx = W / 2, dcy = 1000, dr = 560;
      c.save(); c.beginPath(); c.arc(dcx, dcy, dr, Math.PI, 0); c.closePath(); c.clip(); const g = c.createRadialGradient(dcx, dcy - 200, 50, dcx, dcy, dr); g.addColorStop(0, '#1d3d78'); g.addColorStop(1, '#050b1c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      stars(c, dcx, dcy, dr, t, { n: 260, spin: .15, seed: 3 }); const pa = t * .5; c.fillStyle = ORANGE; c.beginPath(); c.arc(dcx + Math.cos(pa) * 380, dcy - 300 - Math.sin(pa) * 120, 30, 0, 7); c.fill();
      c.fillStyle = '#c9a36a'; c.beginPath(); c.arc(dcx - Math.cos(pa * .6) * 300, dcy - 420, 20, 0, 7); c.fill(); c.restore();
      c.strokeStyle = CON3; c.lineWidth = 12; c.beginPath(); c.arc(dcx, dcy, dr, Math.PI, 0); c.stroke();
      for (let r = 0; r < 5; r++) { const yy = 1010 + r * 52, ww = 760 + r * 70; c.fillStyle = r % 2 ? '#7a2630' : '#8c2c37'; for (let s = 0; s < 12 + r; s++) { const sx = W / 2 - ww / 2 + s * ww / (12 + r); M.rr(c, sx + 4, yy, ww / (12 + r) - 8, 44, 10); c.fill(); } }
      const p = M.seg(t, .1, sc[3].speech * .55, 'inOutCubic');
      M.text(c, `${Math.round(M.lerp(1984, 2011, p))}`, CX, 230, { size: 150, weight: 800, align: 'center', color: '#fff' });
      chipIn(c, '27 YEARS', t, sc[3].speech * .5, 430, { size: 72 });
      chipIn(c, 'GIANT DOME THEATRE', t, sc[3].speech * .65, 545, { size: 54, bg: '#ffffff' });
      M.source(c, SRC, 60, 1490, { size: 20 }); vhs(c, t, .7);
  } },
  // S4 the move: city map, pin 11 ST SW -> arc -> TELUS SPARK · NE, 2011 (C7, C8)
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .3 }, draw: (c, t) => {
      const w = M.world({ sky: 'dusk', fog: { near: 12000, far: 60000, max: .35 } }); M.geo.addBase(w, { buildings: true, roads: true, windows: '#ffd98a' });
      const a = OLD(), b = SPARK(), mid = [a[0] * .48 + b[0] * .52, a[1] * .5 + b[1] * .5, 0];
      const arc = []; for (let i = 0; i <= 40; i++) { const u = i / 40; arc.push([M.lerp(a[0], b[0], u), M.lerp(a[1], b[1], u), Math.sin(u * Math.PI) * 1100]); }
      const fly = M.seg(t, sc[4].speech * .35, sc[4].speech * .8, 'inOutCubic');
      if (fly > 0) w.line(arc, { wpx: 9, color: ORANGE, p: fly, glow: true, order: 9 });
      M.pin(w, a, '11 ST SW', { p: M.seg(t, .1, .5, 'linear'), size: 42, scale: 1.2 });
      if (fly > .95) { M.pin(w, b, 'TELUS SPARK · NE', { p: M.seg(fly, .95, 1, 'linear'), size: 42, scale: 1.2 }); M.ping(w, b, t, { r: 140 }); } else M.ping(w, a, t, { r: 110 });
      w.render(c, M.camera(M.moves.dive(mid, M.seg(t, 0, sc[4].sceneDur, 'outCubic'), { h0: 17500, h1: 15500, back0: 4200, back1: 5400, ahead: 300 }), W, H));
      M.text(c, 'N ↑', 60, 1440, { size: 32, weight: 700, color: '#fff' }); M.source(c, MAPC, 60, 1490, { size: 20 });
      chipIn(c, '2011', t, .15, 300, { size: 84 }); chipIn(c, 'SCIENCE CENTRE MOVES', t, sc[4].speech * .3, 430, { size: 52, bg: '#ffffff' });
  } },
  // S5 THEN -> NOW: left VHS 1984 science centre, right today's art gallery; the dome is still there (C1, C9, C10)
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      nightSky(c, t); const wipe = M.seg(t, .2, 1.3, 'inOutCubic'), X = M.lerp(W, W / 2, wipe);
      c.save(); c.beginPath(); c.rect(0, 0, X, H); c.clip(); building(c, 160, 900, 760, 280, t, { grey: 1, sign: 'CALGARY SCIENCE CENTRE', signSize: 34, signColor: GOLD }); vhs(c, t, 1, { play: false }); c.restore();
      c.save(); c.beginPath(); c.rect(X, 0, W - X, H); c.clip(); building(c, 160, 900, 760, 280, t, { art: M.seg(t, .6, 2.2), sign: 'CONTEMPORARY CALGARY', signSize: 34, glow: M.seg(t, sc[5].speech * .7, sc[5].speech * .7 + .4), led: .0 }); c.restore();
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 8; c.beginPath(); c.moveTo(X, 600); c.lineTo(X, 1200); c.stroke(); c.restore();
      M.chip(c, 'THEN · 1984', W / 4 + 10, 610, { align: 'center', size: 48, bg: '#ffffff' });
      if (wipe > .5) M.chip(c, 'NOW', W * .75 - 30, 610, { align: 'center', size: 48, alpha: M.seg(wipe, .5, 1) });
      chipIn(c, 'TODAY: CONTEMPORARY CALGARY', t, sc[5].speech * .15, 280, { size: 54 });
      chipIn(c, 'ART GALLERY', t, sc[5].speech * .35, 385, { size: 52, bg: '#ffffff' });
      chipIn(c, 'THE DOME IS STILL THERE', t, sc[5].speech * .7, 490, { size: 52 });
      M.source(c, SRC, 60, 1490, { size: 20 });
  } },
  // S6 CLOSE: memory question, no end card (under 2:00)
  { dur: sc[6].sceneDur, draw: (c, t) => {
      bg(c, '#0b1f3a', '#070f1f'); c.save(); c.globalAlpha = .3; building(c, 190, 1560, 700, 260, t, { glow: .6 }); c.restore();
      M.text(c, 'REMEMBER THIS, CALGARY?', CX, 470, { size: 56, weight: 800, align: 'center', color: GOLD, alpha: M.seg(t, 0, .3) });
      M.kinetic(c, 'Did you see a show under the dome? Yes or no?', t, CX, 600, { size: 92, maxW: W - 240, every: .07, highlight: ['yes', 'no?', 'dome?'] });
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
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.02, sfx: 'impact', gain: -6 }, { t: .3, sfx: 'pop', gain: -11 }, { t: .9, sfx: 'pop', gain: -13 },
  { t: T(1) - .15, sfx: 'whoosh', gain: -10 }, { t: T(1) + sc[1].speech * .15, sfx: 'pop', gain: -10 }, { t: T(1) + sc[1].speech * .4, sfx: 'pop', gain: -11 }, { t: T(1) + sc[1].speech * .68, sfx: 'impact', gain: -10 },
  { t: T(2) - .1, sfx: 'whoosh', gain: -11 }, { t: T(2) + .05, sfx: 'ticks', dur: sc[2].speech * .35, gain: -15 }, { t: T(2) + sc[2].speech * .45, sfx: 'whoosh', gain: -12 }, { t: T(2) + sc[2].speech * .5, sfx: 'pop', gain: -11 },
  { t: T(3) - .1, sfx: 'whoosh', gain: -10 }, { t: T(3) + .1, sfx: 'ticks', dur: sc[3].speech * .45, gain: -15 }, { t: T(3) + sc[3].speech * .5, sfx: 'impact', gain: -9 }, { t: T(3) + sc[3].speech * .65, sfx: 'pop', gain: -12 },
  { t: T(4) - .1, sfx: 'whoosh', gain: -12 }, { t: T(4) + .15, sfx: 'pop', gain: -10 }, { t: T(4) + sc[4].speech * .35, sfx: 'whoosh', gain: -11 }, { t: T(4) + sc[4].speech * .8, sfx: 'pop', gain: -10 },
  { t: T(5) - .2, sfx: 'whoosh', gain: -12 }, { t: T(5) + .2, sfx: 'whoosh', gain: -13 }, { t: T(5) + sc[5].speech * .15, sfx: 'pop', gain: -10 }, { t: T(5) + sc[5].speech * .35, sfx: 'pop', gain: -11 }, { t: T(5) + sc[5].speech * .7, sfx: 'impact', gain: -10 },
  { t: T(6) - .15, sfx: 'whoosh', gain: -12 },
];

// Designed thumbnail (PARAMS.card): same look as the opening frame; all text inside the centre 1080x1350 (y 285-1635)
if (P.card) window.BUILD = () => M.film({ W, H, identity: 'explainer', scenes: [
  { dur: 1, draw: (c) => {
      nightSky(c, 1.3);
      building(c, 160, 1000, 760, 280, 1.3, {});
      dark(c, 280, 860, .7);
      M.text(c, 'REMEMBER THIS, CALGARY?', W / 2, 330, { size: 70, weight: 800, align: 'center', color: GOLD });
      M.text(c, 'THIS WAS THE', W / 2, 450, { size: 130, weight: 800, align: 'center', color: '#fff' });
      M.text(c, 'SCIENCE CENTRE', W / 2, 600, { size: 130, weight: 800, align: 'center', color: GOLD });
      vhs(c, 0, 1);
      M.chip(c, 'CENTENNIAL PLANETARIUM', W / 2, 1500, { align: 'center', size: 52 });
      if (window.LOGO) c.drawImage(window.LOGO, 950, 1530, 90, 90);
  } }] });
