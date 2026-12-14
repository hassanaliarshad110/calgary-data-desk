/* 2026-12-14 CIVIC · "Alberta's new school flag rules" · 1080x1920 vertical.
 * Lead identity: Civic Analyst (real-map dive and pin on City Hall, place chip + VERIFIED, document card with stamp, split quote cards, timeline);
 * borrows a Storyteller drone dive at frame 0 and Data Explainer icon reveals / two-column sort (S2-S3).
 * One motif: the flagpole. Rises from the City Hall pin with an empty "?" flag (S0), returns as the two required flags (S2),
 * as pennants on every list row (S3), and as the outdoor pole on the school outline (S6).
 * Facts: claims C1-C10 of packages/2026-12-14-CIVIC-alberta-school-flag-rules.md (fact audit APPROVED, round 2).
 * Render: python3 ../../motion/engine/render.py scene.js out.mp4 --geo ../../motion/geo/calgary_base.json --param dur=a,b,... --workers 3 */
const W = 1080, H = 1920, CX = (W - 120) / 2 + 30;
const DUR = (window.PARAMS && window.PARAMS.dur ? String(window.PARAMS.dur).split(',').map(Number) : null) || [3.0, 4.4, 3.0, 7.4, 5.6, 7.2, 3.4, 5.0];
const TEXT = [
  "Starting January fourth, Alberta schools can't fly just any flag.",
  'On Friday, a few dozen protesters rallied outside Calgary City Hall against the new rules.',
  'Every school must display the Canadian and Alberta flags.',
  'Municipal and sports team flags are allowed. First Nations, Métis Settlement and foreign national flags, only on set days or occasions.',
  "Flags not on the province's lists need approval, and can't make a political, social or ideological statement.",
  "The province calls it a clear and consistent approach. The teachers' association said it adds another layer of bureaucracy.",
  "When the rules start, existing schools won't need extra flagpoles.",
  'Who should decide school flags: the province, or school boards? Drop your thoughts below.',
];
const TAIL = (window.PARAMS && window.PARAMS.tail) ? Number(window.PARAMS.tail) : 0.7;
const GAP = (window.PARAMS && window.PARAMS.gap) ? Number(window.PARAMS.gap) : 0.4;
const S = M.script(TEXT.map((text, i) => ({ text, dur: DUR[i] })), { lead: .3, gap: GAP, tail: TAIL });
const sc = S.scenes;
window.TOTAL = S.total;
const GOLD = '#f2b632', GREEN = '#3fbf7f', AMBER = '#f0a23a', RED = '#e0545b', GREY = '#8a99ad', PAPER = '#f7f4ec', NAVY = '#0b1f3a';
const MAPSRC = 'Map data © OpenStreetMap contributors · City of Calgary Open Data';
const SRC = 'Sources: Government of Alberta; The Canadian Press; CochraneNow; CTV News Calgary';
const CH = M.geo.lm('Calgary Municipal Building') || M.geo.lm('Calgary City Hall') || [1100, -1000, 0];
const pop = (t, a, b = a + .35) => M.seg(t, a, b, 'outBack');
const navyCard = c => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1f3a'); g.addColorStop(1, '#06101f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .06; c.strokeStyle = '#9cc3ea'; c.lineWidth = 2; for (let x = 0; x <= W; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 90) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.restore(); };
const band = (c, y0, y1, a = .72) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.15, `rgba(7,13,24,${a})`); g.addColorStop(.85, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const MAPC = { land: '#123a66', park: '#1d4a5e', water: '#7cd0ff', road: '#5d86b3', motorway: '#9cc3ea', boundary: '#cfe8ff' };

// waving cloth: draws a flag of size fw x fh whose left edge is at (x,y); paint(c, fw, fh) fills it in local coords
const cloth = (c, t, x, y, fw, fh, paint, k = 1) => {
  if (k <= 0) return; const N = 24, sw = fw * Math.min(1, k) / N;
  for (let i = 0; i < N; i++) { const u = i / N, off = Math.sin(t * 5 - u * 5) * 10 * u;
    c.save(); c.beginPath(); c.rect(x + i * sw, y + off - 2, sw + 1, fh + 4); c.clip(); c.translate(x, y + off); c.scale(Math.min(1, k), 1); paint(c, fw, fh); c.restore(); }
};
const pole = (c, x, yTop, yBot) => { c.save(); c.fillStyle = '#e8edf3'; c.fillRect(x - 7, yTop, 14, yBot - yTop); c.beginPath(); c.arc(x, yTop, 12, 0, 7); c.fillStyle = GOLD; c.fill(); c.restore(); };
const paintQ = (c, fw, fh) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, fw, fh); c.strokeStyle = '#cfd8e3'; c.lineWidth = 4; c.strokeRect(0, 0, fw, fh);
  c.fillStyle = NAVY; c.font = `900 ${fh * .72}px "Fira Sans"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', fw / 2, fh / 2 + 4); };
// stylised Canada: red-white-red bands with a simple red leaf mark
const paintCA = (c, fw, fh) => { c.fillStyle = '#d52b1e'; c.fillRect(0, 0, fw, fh); c.fillStyle = '#ffffff'; c.fillRect(fw / 4, 0, fw / 2, fh);
  c.fillStyle = '#d52b1e'; const cx = fw / 2, cy = fh / 2, r = fh * .32; c.beginPath();
  for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 22, rr = i % 2 ? r * .55 : r * (i % 4 ? .85 : 1); c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .95); } c.closePath(); c.fill(); c.fillRect(cx - 3, cy + r * .6, 6, r * .45); };
// stylised Alberta: blue field with a simple shield mark
const paintAB = (c, fw, fh) => { c.fillStyle = '#1f3c88'; c.fillRect(0, 0, fw, fh); const sx = fw / 2, sy = fh * .2, sw = fh * .42, sh = fh * .56;
  c.beginPath(); c.moveTo(sx - sw / 2, sy); c.lineTo(sx + sw / 2, sy); c.lineTo(sx + sw / 2, sy + sh * .6); c.quadraticCurveTo(sx, sy + sh * 1.1, sx - sw / 2, sy + sh * .6); c.closePath();
  c.fillStyle = '#e8edf3'; c.fill(); c.fillStyle = '#5aa0d8'; c.fillRect(sx - sw / 2, sy + sh * .25, sw, sh * .18); c.fillStyle = '#3c8d3c'; c.fillRect(sx - sw / 2 + 4, sy + sh * .43, sw - 8, sh * .14); };
const check = (c, x, y, s, col = GREEN, k = 1) => { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.arc(0, 0, s, 0, 7); c.fillStyle = col; c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = s * .22; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-s * .45, 0); c.lineTo(-s * .1, s * .35); c.lineTo(s * .5, -s * .35); c.stroke(); c.restore(); };
const pennant = (c, x, y, col) => { c.save(); c.fillStyle = '#e8edf3'; c.fillRect(x, y - 30, 6, 60); c.beginPath(); c.moveTo(x + 6, y - 30); c.lineTo(x + 56, y - 15); c.lineTo(x + 6, y); c.closePath(); c.fillStyle = col; c.fill(); c.restore(); };

const mapScene = (c, t, look, dist, pins) => {
  const w = M.world({ sky: 'blueprint', fog: false });
  M.geo.addBase(w, { buildings: true, windows: '#9cc3ea', boundaryStroke: true, colors: MAPC, lineAlpha: .55 });
  let spOut = null;
  pins.forEach(p => { const ph = (t * 1.3) % 1;
    w.at(p.at, (ctx, sp) => { spOut = sp; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.strokeStyle = p.col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sp.x, sp.y, 20 + 70 * ph, 0, 7); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sp.x, sp.y, 22, 0, 7); ctx.fill(); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(sp.x, sp.y, 12, 0, 7); ctx.fill(); ctx.restore(); }); });
  const cam = M.camera({ pos: [look[0], look[1] - dist * .35, dist], look, fov: 50 }, W, H); w.render(c, cam);
  return spOut;
};

window.BUILD = () => M.film({ W, H, identity: 'civic', scenes: [
  // S0 HOOK: map dive onto City Hall already moving at frame 0; a pole rises from the pin, an empty "?" flag unfurls
  { dur: sc[0].sceneDur, trans: { kind: 'whip', dur: .35 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[0].sceneDur, 'outCubic');
      mapScene(c, t, CH, M.lerp(26000, 3200, u), [{ at: CH, col: GOLD }]);
      band(c, 140, 1200, .8);
      M.kinetic(c, 'NOT JUST ANY FLAG', t, CX, 200, { t0: -.12, size: 140, every: .09, maxW: 920, highlight: ['any', 'flag'] });
      const pr = M.seg(t, .15, .7, 'outCubic'); if (pr > 0) pole(c, CX - 150, M.lerp(1060, 600, pr), 1070);
      cloth(c, t, CX - 143, 610, 330, 210, paintQ, M.seg(t, .55, 1.0, 'outCubic'));
      const k = pop(t, 1.1); if (k > 0) M.chip(c, 'Alberta school flag rules · Jan 4, 2027', CX, 1110, { align: 'center', size: 50, bg: GOLD, color: NAVY, alpha: Math.min(1, k) });
      M.source(c, MAPSRC, 60, 1460, { size: 20 });
  } },
  // S1 THE RALLY: pin on City Hall, place chip, A FEW DOZEN, VERIFIED
  { dur: sc[1].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      const u = M.seg(t, 0, sc[1].sceneDur, 'outCubic');
      mapScene(c, t, CH, M.lerp(3000, 1600, u), [{ at: CH, col: GOLD }]);
      band(c, 170, 1180, .8);
      M.kinetic(c, 'THE RALLY', t, CX, 230, { size: 130, every: .07, maxW: 900 });
      const k = pop(t, .6); if (k > 0) M.chip(c, 'Friday · Calgary City Hall', CX, 420, { align: 'center', size: 60, bg: GOLD, color: NAVY, alpha: Math.min(1, k) });
      const s = M.seg(t, 1.0, 1.4, 'outBack'); if (s > 0) { c.save(); c.translate(CX, 640); const z = M.lerp(1.5, 1, Math.min(1, s)); c.scale(z, z);
        M.text(c, 'A FEW DOZEN', 0, -90, { size: 130, weight: 900, align: 'center', color: '#ffffff', alpha: Math.min(1, s * 2) }); c.restore(); }
      M.text(c, 'protesters, including students', CX, 720, { size: 60, weight: 800, align: 'center', color: '#cfd8e3', alpha: M.seg(t, 1.4, 1.7) });
      M.evidence(c, 'fact', CX, 850, { align: 'center', size: 48, alpha: M.seg(t, 1.8, 2.1) });
      M.source(c, 'Source: CTV News Calgary (Dec 13, 2026) · ' + MAPSRC, 60, 1460, { size: 20 });
  } },
  // S2 REQUIRED: Canada + Alberta flags pop in with checks
  { dur: sc[2].sceneDur, trans: { kind: 'wipe', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, 'REQUIRED AT EVERY SCHOOL', t, CX, 200, { size: 110, every: .06, maxW: 960 });
      const a = M.seg(t, .25, .7, 'outBack'), b = M.seg(t, .7, 1.15, 'outBack');
      if (a > 0) { pole(c, 150, 560, 1110); cloth(c, t, 157, 570, 300, 160, paintCA, Math.min(1, a)); check(c, 300, 820, 46, GREEN, Math.min(1, M.seg(t, .6, .9, 'outBack')));
        M.text(c, 'CANADA', 300, 900, { size: 64, weight: 900, align: 'center', color: '#ffffff', alpha: Math.min(1, a) }); }
      if (b > 0) { pole(c, 560, 560, 1110); cloth(c, t, 567, 570, 300, 160, paintAB, Math.min(1, b)); check(c, 710, 820, 46, GREEN, Math.min(1, M.seg(t, 1.05, 1.35, 'outBack')));
        M.text(c, 'ALBERTA', 710, 900, { size: 64, weight: 900, align: 'center', color: '#ffffff', alpha: Math.min(1, b) }); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S3 ALLOWED vs SET DAYS ONLY: two-column sort
  { dur: sc[3].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      const colA = 50, colB = 540;
      M.chip(c, 'ALLOWED', colA, 280, { size: 58, bg: GREEN, color: NAVY, alpha: M.seg(t, .1, .4) });
      check(c, colA + 330, 318, 34, GREEN, M.seg(t, .2, .5, 'outBack'));
      const tB = Math.max(2.4, sc[3].sceneDur * .42);
      M.chip(c, 'SET DAYS ONLY', colB, 280, { size: 58, bg: AMBER, color: NAVY, alpha: M.seg(t, tB - .4, tB - .1) });
      const row = (x, y, txt, col, at) => { const k = M.seg(t, at, at + .4, 'outCubic'); if (k <= 0) return; c.save(); c.globalAlpha = k; c.translate((1 - k) * -60, 0);
        pennant(c, x, y + 40, col); M.text(c, txt, x + 75, y, { size: 50, weight: 800, color: '#ffffff', maxW: 370, lh: 1.0 }); c.restore(); };
      row(colA, 430, 'Municipal flags', GREEN, .4); row(colA, 610, 'Sports team flags', GREEN, .8); row(colA, 790, 'Franco-Albertan flag', GREEN, 1.2);
      row(colB, 430, 'First Nations flags', AMBER, tB); row(colB, 610, 'Métis Settlement flags', AMBER, tB + .45); row(colB, 790, 'Foreign national flags', AMBER, tB + .9);
      const k2 = M.seg(t, tB + 1.4, tB + 1.8); if (k2 > 0) { // calendar icon + sub-label
        c.save(); c.globalAlpha = k2; M.rr(c, colB, 960, 90, 84, 12); c.fillStyle = '#ffffff'; c.fill(); c.fillStyle = AMBER; c.fillRect(colB, 960, 90, 24);
        for (let i = 0; i < 6; i++) { c.fillStyle = '#9fb0c8'; c.fillRect(colB + 12 + (i % 3) * 25, 996 + Math.floor(i / 3) * 22, 15, 13); } c.restore();
        M.text(c, 'set days or official occasions', colB + 110, 970, { size: 48, weight: 700, color: '#f6d39a', maxW: 360, lh: 1.02, alpha: k2 }); }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S4 EVERYTHING ELSE: document card + APPROVAL NEEDED stamp + crossed condition
  { dur: sc[4].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      const p = M.seg(t, .1, .7, 'outCubic'); c.save(); c.globalAlpha = Math.min(1, p * 1.4); c.translate(0, (1 - p) * 500);
      M.rr(c, 60, 260, 900, 920, 22); c.fillStyle = PAPER; c.fill();
      M.text(c, 'A FLAG NOT ON THE LISTS?', 110, 310, { size: 74, weight: 900, color: NAVY, shadow: false, maxW: 800, lh: 1.02 });
      c.fillStyle = '#d9d3c4'; for (let i = 0; i < 4; i++) c.fillRect(110, 520 + i * 48, 640 - i * 90, 16);
      c.restore();
      const st = M.seg(t, 1.0, 1.3, 'outBack'); if (st > 0) { c.save(); c.translate(CX + 10, 790); c.rotate(-.09); const z = M.lerp(1.8, 1, Math.min(1, st)); c.scale(z, z); c.globalAlpha = Math.min(1, st * 2);
        c.strokeStyle = GOLD; c.lineWidth = 10; M.rr(c, -380, -70, 760, 140, 16); c.stroke(); M.text(c, 'APPROVAL NEEDED', 0, -50, { size: 82, weight: 900, align: 'center', color: '#c98a00', shadow: false }); c.restore(); }
      const tx = Math.max(1.9, sc[4].sceneDur * .45), x1 = M.seg(t, tx, tx + .35);
      if (x1 > 0) { M.text(c, '✕', 110, 930, { size: 80, weight: 900, color: RED, shadow: false, alpha: x1 });
        M.text(c, 'political, social or ideological statement', 210, 940, { size: 56, weight: 800, color: NAVY, shadow: false, maxW: 700, lh: 1.05, alpha: x1 });
        const s = M.seg(t, tx + .4, tx + .8, 'outCubic'); if (s > 0) { c.save(); c.strokeStyle = RED; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(200, 1005); c.lineTo(200 + 700 * s, 995); c.stroke(); c.restore(); } }
      M.source(c, SRC, 60, 1460, { size: 20 });
  } },
  // S5 BOTH SIDES: split quote cards, equal size
  { dur: sc[5].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      const card = (y, p, from, label, lcol, q, who) => { if (p <= 0) return; c.save(); c.globalAlpha = Math.min(1, p * 1.5); c.translate(from * (1 - p) * 700, 0);
        M.rr(c, 50, y, 920, 440, 22); c.fillStyle = PAPER; c.fill();
        M.chip(c, label, 80, y + 26, { size: 48, bg: lcol, color: NAVY });
        M.text(c, q, 80, y + 108, { size: 72, weight: 800, color: NAVY, shadow: false, maxW: 870, lh: 1.03 });
        M.text(c, who, 80, y + 345, { size: 36, weight: 700, color: '#5b6573', shadow: false, maxW: 860, lh: 1.1 }); c.restore(); };
      card(250, M.seg(t, .2, .8, 'outCubic'), -1, 'PROVINCE', GOLD, '“...a clear and consistent approach to flag displays in schools...”', '— Demetrios Nicolaides, Education and Childcare Minister (Oct. 2026)');
      const t2 = Math.max(2.4, sc[5].sceneDur * .45);
      card(720, M.seg(t, t2, t2 + .6, 'outCubic'), 1, "TEACHERS' ASSOCIATION", '#cfd8e3', '“...adding another layer of bureaucracy is the last thing they need.”', '— Jason Schilling, ATA president (Oct. 2026)');
      M.source(c, 'Sources: CochraneNow; The Canadian Press (Oct 23, 2026)', 60, 1460, { size: 20 });
  } },
  // S6 WHAT'S NEXT: timeline + school outline (one pole outside, second flag indoors)
  { dur: sc[6].sceneDur, trans: { kind: 'push', dur: .4 }, draw: (c, t) => {
      navyCard(c);
      M.kinetic(c, "WHAT'S NEXT", t, CX, 250, { size: 124, every: .07, maxW: 940 });
      const ln = M.seg(t, .1, .9, 'outCubic'); c.save(); c.strokeStyle = '#cfd8e3'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 470); c.lineTo(110, 470 + 190 * ln); c.stroke(); c.restore();
      const d1 = pop(t, .3); if (d1 > 0) { c.save(); c.globalAlpha = Math.min(1, d1); c.beginPath(); c.arc(110, 470, 20, 0, 7); c.fillStyle = '#ffffff'; c.fill(); c.restore();
        M.text(c, 'Late Nov · Existing schools: no extra flagpoles needed', 160, 430, { size: 48, weight: 800, color: '#ffffff', maxW: 800, lh: 1.04, alpha: Math.min(1, d1) }); }
      const d2 = pop(t, .9); if (d2 > 0) { c.save(); c.globalAlpha = Math.min(1, d2); c.beginPath(); c.arc(110, 660, 26, 0, 7); c.fillStyle = GOLD; c.fill(); c.restore();
        M.chip(c, 'Jan 4, 2027 · Rules start', 160, 625, { size: 56, bg: GOLD, color: NAVY, alpha: Math.min(1, d2) }); }
      // school outline
      const sk = M.seg(t, .5, 1.1, 'outCubic'); if (sk > 0) { c.save(); c.globalAlpha = sk; c.strokeStyle = '#9cc3ea'; c.lineWidth = 8;
        c.strokeRect(330, 880, 560, 250); c.beginPath(); c.moveTo(310, 890); c.lineTo(610, 770); c.lineTo(910, 890); c.stroke();
        c.strokeRect(570, 1020, 80, 110); c.fillStyle = 'rgba(156,195,234,.15)'; c.fillRect(380, 920, 140, 100); c.fillRect(700, 920, 140, 100); c.strokeRect(380, 920, 140, 100); c.strokeRect(700, 920, 140, 100); c.restore();
        pole(c, 200, 790, 1130); cloth(c, t, 207, 800, 150, 84, paintCA, sk);
        c.save(); c.beginPath(); c.rect(700, 920, 140, 100); c.clip(); cloth(c, 0, 715, 940, 110, 60, paintAB, sk); c.restore();
        M.text(c, 'outside', 200, 1140, { size: 48, weight: 800, align: 'center', color: '#cfd8e3', alpha: sk });
        M.text(c, 'inside', 770, 1140, { size: 48, weight: 800, align: 'center', color: '#cfd8e3', alpha: sk }); }
      M.source(c, 'Sources: Government of Alberta (Nov 2026); Western Standard (Nov 24, 2026)', 60, 1460, { size: 20 });
  } },
  // S7 CLOSER
  { dur: sc[7].sceneDur, draw: (c, t) => { navyCard(c); pole(c, CX - 120, 180, 470); cloth(c, t, CX - 113, 190, 230, 140, paintQ, 1);
      M.closer(c, 'Who should decide school flags: the province, or school boards?', M.seg(t, 0, sc[7].sceneDur, 'linear'), W, H, { highlight: ['province,', 'province', 'boards?', 'boards'] }); } },
], overlay: (c, t, info) => {
  if (t > 3 && info.index < 7) M.header(c, window.LOGO, W, H);
  if (info.index < 7) M.caption(c, S.captionAt(t), W, H);
  const mid = sc[4].sceneStart + .3; c.save(); c.translate(0, 125); M.followPill(c, (t - mid) / 2, W, H); c.restore();
} });

window.CUES = [
  { t: 0.0, sfx: 'whoosh_rev', dur: .5, gain: -10 }, { t: 0.2, sfx: 'riser', dur: .6, gain: -18 }, { t: 0.6, sfx: 'pop', gain: -14 }, { t: 1.1, sfx: 'click', gain: -14 },
  { t: sc[1].sceneStart - .2, sfx: 'whoosh', gain: -14 }, { t: sc[1].sceneStart + .6, sfx: 'pop', gain: -13 }, { t: sc[1].sceneStart + 1.0, sfx: 'stamp', gain: -12 }, { t: sc[1].sceneStart + 1.8, sfx: 'click', gain: -14 },
  { t: sc[2].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[2].sceneStart + .3, sfx: 'pop', gain: -13 }, { t: sc[2].sceneStart + .7, sfx: 'pop', gain: -13 },
  { t: sc[3].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[3].sceneStart + .4, sfx: 'pop', gain: -15 }, { t: sc[3].sceneStart + .8, sfx: 'pop', gain: -15 }, { t: sc[3].sceneStart + 1.2, sfx: 'pop', gain: -15 },
  { t: sc[3].sceneStart + Math.max(2.4, sc[3].sceneDur * .42), sfx: 'click', gain: -14 },
  { t: sc[4].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[4].sceneStart + 1.0, sfx: 'stamp', gain: -11 }, { t: sc[4].sceneStart + Math.max(1.9, sc[4].sceneDur * .45) + .4, sfx: 'click', gain: -14 },
  { t: sc[5].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[5].sceneStart + .2, sfx: 'shutter', gain: -14 }, { t: sc[5].sceneStart + Math.max(2.4, sc[5].sceneDur * .45), sfx: 'shutter', gain: -14 },
  { t: sc[6].sceneStart - .2, sfx: 'whoosh', gain: -13 }, { t: sc[6].sceneStart + .1, sfx: 'ticks', dur: .8, gain: -18 }, { t: sc[6].sceneStart + .9, sfx: 'stamp', gain: -13 },
  { t: sc[7].sceneStart - .1, sfx: 'whoosh', gain: -14 },
];
