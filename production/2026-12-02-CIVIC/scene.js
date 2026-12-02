/* 2026-12-02 CIVIC · "Calgary's police and fire chiefs make their case for more money" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (document + quote cards, evidence chips, stage row, site map from City community boundaries);
 * borrows a Storyteller map push-in (S0) and Data Explainer counter slams (S2, S4) and clock sweep (S1).
 * Facts: claims 1-9 of packages/2026-12-02-CIVIC-police-fire-make-their-case.md (fact audit APPROVED before narration).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [3.4, 4.4, 6.6, 4.4, 5.6, 4.0, 5.4, 3.2];
const TEXT = [
  "Calgary's police and fire chiefs just made their case for more money.",
  'On Tuesday, councillors questioned them for hours, as they build the four-year budget.',
  'Police are asking for more than three hundred new officers. The chief says without them, there would be less proactive policing.',
  "The police commission says most of the request is to keep today's level of service.",
  'The fire chief says the plan is more than twenty-five million dollars short of what his department asked for.',
  'He says that money could have funded new stations in Keystone and Rangeview.',
  'After the questions, councillors work through more than two hundred amendments, then vote on the final budget.',
  'Fund the full asks? Yes or no? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.9;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: .4, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', BLUE = '#4aa8ff', AMBER = '#ff9f1c', RED = '#ff4d5e';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: Global News, LiveWire Calgary, Calgary Herald (Nov 30-Dec 2, 2026)';
const TOWER = M.geo.lm('Calgary Tower') || [0, 0, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff', community: '#9fc3e8' };
const centroid = it => { const r = it.polys[0][0]; return [r.reduce((a, p) => a + p[0], 0) / r.length, r.reduce((a, p) => a + p[1], 0) / r.length, 0]; };
let COMM = {};
window.PRELOAD = async () => { const g = M.geo.get(); if (g) for (const n of ['KEYSTONE HILLS', 'RANGEVIEW', 'GLACIER RIDGE']) COMM[n] = g.communities.items.find(x => x.name === n); };

// S0: real Calgary map, push-in toward downtown, two pulsing dots (police red-blue / fire amber)
const hookMap = (c, t, u) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: MAPC, lineAlpha: .5 });
  const ph = (t * 1.6) % 1;
  w.at(TOWER, (ctx, sp) => { [[-26, RED], [26, AMBER]].forEach(([dx, col], i) => { const q = (ph + i * .5) % 1;
    ctx.globalAlpha = 1 - q; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sp.x + dx, sp.y, 16 + 60 * q, 0, 7); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sp.x + dx, sp.y, 16, 0, 7); ctx.fill(); }); });
  const cam = M.camera({ pos: [TOWER[0], TOWER[1] - M.lerp(9000, 4200, u), M.lerp(60000, 22000, u)], look: TOWER, fov: 50 }, W, H); w.render(c, cam);
};

// S5: whole city, north up; three communities on their real polygons
const siteMap = (c, t) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: false, boundaryStroke: true, colors: MAPC, lineAlpha: .45 });
  const show = [['KEYSTONE HILLS', 'KEYSTONE', AMBER, .5, 'left'], ['RANGEVIEW', 'RANGEVIEW', AMBER, .9, 'right'], ['GLACIER RIDGE', 'GLACIER RIDGE', GOLD, 1.9, 'right']];
  show.forEach(([n, lab, col, t0, al]) => { const it = COMM[n]; if (!it) return; const a = M.seg(t, t0, t0 + .4);
    it.polys.forEach(poly => w.area(poly, { fill: col, alpha: .55 * a, stroke: col, strokeAlpha: a, sw: 5, order: 3 }));
    const p = centroid(it);
    M.pin(w, p, '', { p: M.seg(t, t0 + .1, t0 + .6), color: col, scale: 1.4 });
    w.at(p, (ctx, sp) => { const k = M.seg(t, t0 + .3, t0 + .7); if (k <= 0) return; const left = al === 'right';
      M.text(ctx, lab, left ? sp.x - 30 : sp.x + 30, sp.y - 175, { size: 50, weight: 800, align: left ? 'right' : 'left', color: '#ffffff', alpha: k, stroke: 8, strokeColor: '#06101f' }); });
  });
  const u = M.seg(t, 0, sc[5].sceneDur, 'inOutCubic');
  const cam = M.camera({ pos: [1500, -1500 - 2000 * u, M.lerp(140000, 146000, u)], look: [1500, -1000, 0], fov: 50 }, W, H); c.save(); c.translate(0, 0); w.render(c, cam); c.restore();
};

const docCard = (c, x, y, w, h, who, role, quote, p, size, bg = '#f7f4ec') => {
  const a = M.seg(p, 0, .2, 'outCubic'); if (a <= 0) return;
  c.save(); c.globalAlpha = a; M.rr(c, x, y, w, h, 18); c.fillStyle = bg; c.fill();
  M.text(c, who, x + 40, y + 34, { size: 48, weight: 800, color: '#1b2533', shadow: false, maxW: w - 80 });
  if (role) M.text(c, role, x + 40, y + 98, { size: 32, weight: 600, color: '#5b6573', shadow: false, maxW: w - 80 });
  c.font = M.font(size, 800); const words = quote.split(/\s+/); let cx = x + 40, cy = y + (role ? 170 : 130); const lh = size * 1.25;
  words.forEach((wd, i) => { const ww = c.measureText(wd + ' ').width; if (cx + ww > x + w - 40) { cx = x + 40; cy += lh; }
    const on = M.seg(p, .25 + i / words.length * .5, .25 + (i + 1) / words.length * .5, 'linear');
    c.fillStyle = 'rgba(242,182,50,.85)'; c.fillRect(cx - 4, cy - 4, (ww - 8) * on + (on > 0 ? 8 : 0), size * 1.15);
    c.fillStyle = '#111a26'; c.textBaseline = 'top'; c.fillText(wd, cx, cy); cx += ww; });
  c.restore();
};

// S1 clock: hand sweeps 7 turns
const clock = (c, t, x, y, r) => {
  const a = M.seg(t, .1, .5, 'outCubic'); c.save(); c.globalAlpha = a;
  c.fillStyle = '#13294a'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#dfe7f2'; c.lineWidth = 10; c.stroke();
  for (let k = 0; k < 12; k++) { const an = k / 12 * Math.PI * 2; c.beginPath(); c.moveTo(x + Math.cos(an) * r * .82, y + Math.sin(an) * r * .82); c.lineTo(x + Math.cos(an) * r * .92, y + Math.sin(an) * r * .92); c.stroke(); }
  const turns = 7 * M.seg(t, .3, 3.0, 'inOutCubic'), an = -Math.PI / 2 + turns * Math.PI * 2;
  c.strokeStyle = GOLD; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(an) * r * .75, y + Math.sin(an) * r * .75); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.restore();
};

// simple badge/shield icon row (decorative, no count implied)
const shields = (c, t, y) => { for (let i = 0; i < 10; i++) { const a = M.seg(t, .9 + i * .06, 1.2 + i * .06, 'outBack'); if (a <= 0) continue;
  const x = 125 + i * 77; c.save(); c.globalAlpha = Math.min(1, a); c.translate(x, y); c.scale(a, a); c.fillStyle = i % 2 ? '#6f8fd6' : '#4a6fc4';
  c.beginPath(); c.moveTo(0, -34); c.lineTo(28, -24); c.lineTo(24, 12); c.quadraticCurveTo(0, 36, 0, 36); c.quadraticCurveTo(0, 36, -24, 12); c.lineTo(-28, -24); c.closePath(); c.fill(); c.restore(); } };

// counter that lands exactly on its value
const counter = (c, t, val, fmt, x, y, size, col, t0 = .2, t1 = 1.4) => { const v = Math.round(val * M.seg(t, t0, t1, 'outCubic')); M.text(c, fmt(v), x, y, { size, weight: 900, align: 'center', color: col }); };

// vertical stage list: first stage is the current one (lit, marker pulsing); others not yet
const stages = (c, t, names, notes, y0) => {
  const x = 170, step = 200;
  c.save(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + step * (names.length - 1)); c.stroke(); c.restore();
  names.forEach((n, i) => { const cy = y0 + step * i, a = M.seg(t, .2 + i * .3, .5 + i * .3), cur = i === 0;
    c.save(); c.globalAlpha = a; c.fillStyle = cur ? GOLD : '#0e1726'; c.strokeStyle = cur ? GOLD : 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.beginPath(); c.arc(x, cy, 30, 0, 7); c.fill(); c.stroke();
    if (cur) { const q = (t * 1.2) % 1; c.globalAlpha = a * (1 - q); c.beginPath(); c.arc(x, cy, 30 + 40 * q, 0, 7); c.stroke(); } c.restore();
    M.text(c, n, x + 70, cy - 36, { size: 66, weight: 800, color: cur ? GOLD : '#ffffff', maxW: 720, alpha: a });
    if (notes[i]) M.text(c, notes[i], x + 70, cy + 38, { size: 48, weight: 700, color: '#9fb0c8', alpha: M.seg(t, .6 + i * .3, 1 + i * .3) }); });
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: frame 0 the real map is already pushing in; hook words on screen at frame 0
  { dur: sc[0].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      hookMap(c, t, M.seg(t, 0, sc[0].sceneDur, 'outCubic'));
      band(c, 250, 1000, .66);
      M.kinetic(c, 'POLICE & FIRE', t, CX, 300, { t0: -.12, size: 130, every: .08, maxW: 900 });
      M.kinetic(c, 'MAKE THEIR CASE', t, CX, 480, { t0: .12, size: 112, every: .08, maxW: 900, color: GOLD });
      const k = pop(t, .6); if (k > 0) M.chip(c, 'City Hall · Tue Dec 1', CX, 700, { align: 'center', size: 52, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 HOURS OF QUESTIONS: clock sweep + budget folder card
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'HOURS OF QUESTIONS', t, CX, 300, { size: 104, every: .06, maxW: 900, highlight: ['hours'] });
      clock(c, t, 300, 820, 190);
      const k = pop(t, .9); if (k > 0) { const a = Math.min(1, k); c.save(); c.globalAlpha = a; c.translate((1 - a) * 300, 0); M.rr(c, 540, 680, 380, 280, 22); c.fillStyle = GOLD; c.fill(); c.fillRect(540, 650, 160, 50);
        M.text(c, '2027-2030', 730, 730, { size: 60, weight: 900, align: 'center', color: '#0b1f3a', shadow: false });
        M.text(c, 'BUDGET', 730, 810, { size: 60, weight: 900, align: 'center', color: '#0b1f3a', shadow: false });
        M.text(c, 'proposed', 730, 890, { size: 40, weight: 700, align: 'center', color: '#0b1f3a', shadow: false }); c.restore(); }
      const k2 = pop(t, 2.4); if (k2 > 0) M.chip(c, 'More than 7 hours', CX, 1110, { align: 'center', size: 58, bg: '#ffffff', color: '#0b1f3a', alpha: Math.min(1, k2) });
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S2 POLICE: counter to 300+, shields, attributed line
  { dur: sc[2].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.text(c, 'POLICE', CX, 290, { size: 120, weight: 900, align: 'center', color: BLUE });
      counter(c, t, 300, v => v + (v >= 300 ? '+' : ''), CX, 450, 240, '#ffffff');
      M.text(c, 'new officers requested', CX, 720, { size: 64, weight: 800, align: 'center', color: '#ffffff', alpha: M.seg(t, .8, 1.2) });
      shields(c, t, 830);
      M.evidence(c, 'request', CX, 900, { align: 'center', size: 36, alpha: M.seg(t, 1.4, 1.8) });
      const k = M.seg(t, sc[2].sceneDur * .5, sc[2].sceneDur * .5 + .4, 'outCubic');
      if (k > 0) { c.save(); c.globalAlpha = k; M.rr(c, 70, 960, 820, 170, 20); c.fillStyle = '#13294a'; c.fill(); c.restore();
        M.text(c, 'Chief: without them,', 110, 975, { size: 52, weight: 700, color: '#9fb0c8', maxW: 740, alpha: k });
        M.text(c, 'less proactive policing', 110, 1045, { size: 62, weight: 800, color: '#ffffff', maxW: 740, alpha: k }); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 COMMISSION: document card, phrase highlighted as read
  { dur: sc[3].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'WHAT IS IT FOR?', t, CX, 380, { size: 116, every: .07, maxW: 900 });
      const p = M.seg(t, .3, sc[3].sceneDur - .4, 'linear');
      c.save(); c.translate((1 - M.ease.outCubic(M.seg(t, .3, .8))) * 500, 0); docCard(c, 60, 590, 840, 500, 'Calgary Police Commission', null, 'Most of the request: keep current service levels', p, 80); c.restore();
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 FIRE: counter to $25M+, SHORT stamp, quote card
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.text(c, 'FIRE', CX, 280, { size: 120, weight: 900, align: 'center', color: AMBER });
      counter(c, t, 25, v => '$' + v + 'M' + (v >= 25 ? '+' : ''), CX, 390, 190, '#ffffff', .2, 1.2);
      M.text(c, "short of the department's ask", CX, 600, { size: 56, weight: 800, align: 'center', color: '#ffffff', maxW: 900, alpha: M.seg(t, .7, 1.1) });
      const st = M.seg(t, 1.2, 1.45, 'outBack'); if (st > 0) { c.save(); c.translate(800, 300); c.rotate(-.18); c.scale(2 - st, 2 - st); c.globalAlpha = Math.min(1, st);
        c.strokeStyle = RED; c.lineWidth = 8; M.rr(c, -110, -45, 220, 90, 10); c.stroke(); M.text(c, 'SHORT', 0, 0, { size: 56, weight: 900, align: 'center', base: 'middle', color: RED, shadow: false }); c.restore(); }
      const p = M.seg(t, 1.8, sc[4].sceneDur - .2, 'linear');
      c.save(); c.translate((1 - M.ease.outCubic(M.seg(t, 1.8, 2.3))) * -500, 0); docCard(c, 50, 690, 860, 420, 'Steve Dongworth', 'Fire Chief, Calgary Fire Department', "We have an ask right now that's less than we initially requested", p, 58); c.restore();
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 WHERE: whole-city map, pins on real community polygons
  { dur: sc[5].sceneDur, trans: { kind: 'dissolve', dur: .4 }, draw: (c, t) => {
      siteMap(c, t);
      band(c, 200, 480, .75);
      const k1 = pop(t, 1.3); if (k1 > 0) M.chip(c, 'Stations not in the proposed budget', CX, 250, { align: 'center', size: 48, bg: AMBER, color: '#0b1f3a', alpha: Math.min(1, k1) });
      const k2 = pop(t, 2.2); if (k2 > 0) M.chip(c, 'Station staffing in the plan', CX, 345, { align: 'center', size: 48, bg: GOLD, color: '#0b1f3a', alpha: Math.min(1, k2) });
      M.text(c, 'pins mark communities, not sites', CX, 430, { size: 30, align: 'center', weight: 600, color: '#cfd8e3', alpha: .85 });
      M.source(c, MAPSRC, 60, 1440, { size: 20 }); M.source(c, SRC, 60, 1470, { size: 20 });
  } },
  // S6 NEXT: stage list, QUESTIONS is the current stage
  { dur: sc[6].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 300, { size: 120, every: .07, maxW: 900 });
      stages(c, t, ['QUESTIONS', 'AMENDMENTS', 'FINAL VOTE'], ['began Tuesday', '200+', null], 600);
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S7 CLOSER
  { dur: sc[7].sceneDur, draw: (c, t) => { navyCard(c); M.closer(c, 'Fund the full asks? Yes or no?', M.seg(t, 0, sc[7].sceneDur, 'linear'), W, H, { highlight: ['fund'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[3].sceneStart + .3; M.followPill(c, (t - mid) / 2, W, H);
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.4, sfx: 'ping', gain: -12 }, { t: 0.6, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .3, sfx: 'ticks', dur: 2.6, gain: -18 }, { t: sc[1].sceneStart + .9, sfx: 'pop', gain: -12 }, { t: sc[1].sceneStart + 2.4, sfx: 'pop', gain: -12 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .2, sfx: 'ticks', dur: 1.2, gain: -17 }, { t: sc[2].sceneStart + 1.4, sfx: 'stamp', gain: -12 }, { t: sc[2].sceneStart + sc[2].sceneDur * .5, sfx: 'click', gain: -13 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[3].sceneStart + .3, sfx: 'shutter', gain: -14 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + .2, sfx: 'ticks', dur: 1.0, gain: -17 }, { t: sc[4].sceneStart + 1.2, sfx: 'stamp', gain: -11 }, { t: sc[4].sceneStart + 1.8, sfx: 'shutter', gain: -14 },
  { t: sc[5].sceneStart + .6, sfx: 'pop', gain: -12 }, { t: sc[5].sceneStart + 1.0, sfx: 'pop', gain: -12 }, { t: sc[5].sceneStart + 2.0, sfx: 'pop', gain: -11 },
  { t: sc[6].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[6].sceneStart + .2, sfx: 'click', gain: -13 }, { t: sc[6].sceneStart + .5, sfx: 'click', gain: -14 }, { t: sc[6].sceneStart + .8, sfx: 'click', gain: -14 },
  { t: sc[7].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
