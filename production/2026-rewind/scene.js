// 2026 Rewind: Canada's year in 60 seconds. Calgary Insight motion engine scene.
// Vertical 1080x1920 by default; --param format=wide for the 1920x1080 YouTube cut (recomposed, not cropped).
// DURS: measured Kokoro line lengths (seconds). Until narration exists these are estimates (2.6 words/s).
// Map: Natural Earth (public domain), Statistics Canada Lambert projection, north up (canada_geo.json, inlined by build_scene.py as window.CANADA).
const WIDE = (window.PARAMS || {}).format === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;
const DURS = window.DURS || [2.3, 2.6, 2.1, 2.3, 2.5, 2.6, 2.5, 3.0, 3.7, 2.4, 5.0, 3.0, 2.9, 7.6, 4.6, 3.2];
const LINES = window.LINES || [
  "Twenty twenty-six, in sixty seconds. Ready?",
  "January. Calgary's water restrictions are lifted.",
  "February. Twenty-one Olympic medals.",
  "March. Fifteen more at the Paralympics.",
  "April. Jeremy Hansen flies around the Moon.",
  "May. Ottawa and Alberta sign a pipeline deal.",
  "June. Canada's first ever men's World Cup win.",
  "July. The trade deal isn't renewed, but stays in force.",
  "August. A wildfire forces all of Summerland to evacuate. Then American tariffs take effect.",
  "September. Canada's counter-tariffs kick in.",
  "October. New governments in Quebec and British Columbia. Alberta votes to stay in Canada.",
  "November. A federal budget, and the Grey Cup in Calgary.",
  "December. A rate hike, and farewell to Paul Martin.",
  "Twenty twenty-six in one breath: tariffs and trade talks, big votes, a summer of fire, medals on snow and ice, and a Canadian around the Moon.",
  "And Calgary? Water restrictions lifted, a Grey Cup, and the Snowbirds' last public Tutor flight.",
  "Your biggest moment of twenty twenty-six? One word, below."];
// captions: digits allowed on screen
const CAPS = ["2026, in 60 seconds. Ready?", "January. Calgary's water restrictions are lifted.", "February. 21 Olympic medals.", "March. 15 more at the Paralympics.",
  "April. Jeremy Hansen flies around the Moon.", "May. Ottawa and Alberta sign a pipeline deal.", "June. Canada's first ever men's World Cup win.",
  "July. The trade deal isn't renewed, but stays in force.", "August. A wildfire forces all of Summerland to evacuate. Then American tariffs take effect.",
  "September. Canada's counter-tariffs kick in.", "October. New governments in Quebec and British Columbia. Alberta votes to stay in Canada.",
  "November. A federal budget, and the Grey Cup in Calgary.", "December. A rate hike, and farewell to Paul Martin.",
  "2026 in one breath: tariffs and trade talks, big votes, a summer of fire, medals on snow and ice, and a Canadian around the Moon.",
  "And Calgary? Water restrictions lifted, a Grey Cup, and the Snowbirds' last public Tutor flight.", "Your biggest moment of 2026? One word, below."];
const S = M.script(DURS.map((d, i) => ({ text: LINES[i], dur: d, caption: CAPS[i], gapAfter: i === 0 ? .25 : (i < 13 ? .12 : undefined) })), { lead: .15, gap: .3, tail: 1.6 });

const C = { navy: '#071630', navy2: '#0e2a52', red: '#e2231a', gold: '#f2b632', white: '#fff', grey: '#9fb0c8', ink: '#040b18', cyan: '#5fd3ff' };
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const CX = WIDE ? W / 2 : (W - 120) / 2 + 30;     // vertical content centre stays clear of the right 120 px

// ---------- events: cards per month (audited on-screen text only) ----------
// hi: provinces to light; pin: city key; icon; big: counter/score
const MONTHS = [
  [{ date: 'JAN 16, 2026', head: 'CALGARY WATER RESTRICTIONS LIFTED', sub: 'Bearspaw South Feeder Main back in service', src: 'City of Calgary · Canadian Press', hi: ['Alberta'], pin: 'Calgary', icon: 'drop' }],
  [{ date: 'FEB 4–22, 2026', head: '21 OLYMPIC MEDALS', sub: '5 gold · 7 silver · 9 bronze · Milano Cortina', src: 'Canadian Olympic Committee', icon: 'medal', big: { v: 21 } }],
  [{ date: 'MAR 15, 2026', head: '15 PARALYMPIC MEDALS', sub: '3 gold', src: 'Canadian Paralympic Committee', icon: 'medal', big: { v: 15 } }],
  [{ date: 'APR 1–10, 2026', head: 'A CANADIAN AROUND THE MOON', sub: 'Jeremy Hansen, first Canadian on a lunar mission · Artemis II', src: 'Canadian Space Agency', icon: 'moon' }],
  [{ date: 'MAY 15, 2026', head: 'OTTAWA–ALBERTA PIPELINE DEAL', sub: 'Construction could start as early as fall 2027', src: 'Canadian Press · Bloomberg', hi: ['Alberta', 'British Columbia'], pin: 'Calgary', icon: 'pipe' }],
  [{ date: 'JUN 18, 2026', head: "FIRST MEN'S WORLD CUP WIN", sub: 'Canada 6–0 Qatar · BC Place, Vancouver', src: 'TSN · Global News', hi: ['British Columbia'], pin: 'Vancouver', icon: 'ball', big: { score: '6–0' } }],
  [{ date: 'JUL 1, 2026', head: 'CUSMA NOT RENEWED', sub: 'Term runs to 2036', src: 'McMillan LLP · Blakes', icon: 'doc' }],
  [{ date: 'AUG 8, 2026', head: 'ALL OF SUMMERLAND ORDERED TO EVACUATE', sub: 'Bald Range wildfire · more than 20,000 ordered out', src: 'CTV News · Al Jazeera', hi: ['British Columbia'], pin: 'Summerland', icon: 'flame' },
   { date: 'AUG 22, 2026', head: 'U.S. 50% TARIFFS', sub: 'On about US$20 billion of Canadian goods', src: 'Dorsey & Whitney · Al Jazeera', icon: 'tariff' }],
  [{ date: 'SEP 8, 2026', head: "CANADA'S COUNTER-TARIFFS", sub: 'Take effect on U.S. goods', src: 'Norton Rose Fulbright · Blakes', icon: 'tariff' }],
  [{ date: 'OCT 5, 2026', head: 'QUEBEC: PQ MINORITY', sub: 'Provincial election', src: 'CTV News · CP24', hi: ['Québec'], pin: 'Quebec City', icon: 'ballot' },
   { date: 'OCT 24, 2026', head: 'B.C.: CONSERVATIVE MAJORITY', sub: 'Provincial election', src: 'CP24 · The Hub', hi: ['British Columbia'], pin: 'Victoria', icon: 'ballot' },
   { date: 'OCT 19, 2026', head: 'ALBERTA: 74.95% REMAIN', sub: 'Referendum · share of valid votes', src: 'Elections Alberta', hi: ['Alberta'], pin: 'Edmonton', icon: 'ballot' }],
  [{ date: 'NOV 5, 2026', head: 'BUDGET 2026 TABLED', sub: 'House of Commons, Ottawa', src: 'Canadian Press', pin: 'Ottawa', icon: 'doc' },
   { date: 'NOV 15, 2026', head: 'GREY CUP IN CALGARY', sub: "Elks 37 · Alouettes 30 · Snowbirds' final Tutor performance", src: 'Calgary Journal · Global News', hi: ['Alberta'], pin: 'Calgary', icon: 'jet', big: { score: '37–30' } }],
  [{ date: 'DEC 9, 2026', head: 'RATE HIKE TO 2.75%', sub: 'Bank of Canada', src: 'Bank of Canada', pin: 'Ottawa', icon: 'rate' },
   { date: 'DEC 26, 2026', head: 'WORLD JUNIORS IN ALBERTA', sub: 'Canada 7–3 Switzerland in Edmonton · as of Dec 27', src: 'TSN', hi: ['Alberta'], pin: 'Edmonton', icon: 'puck' },
   { date: 'DEC 13, 2026', head: 'PAUL MARTIN, 1938–2026', sub: "Canada's 21st prime minister · death announced Dec 13", src: 'Canadian Press · AP', icon: 'leaf', calm: true }]];
const TICK = '2026 REWIND  ●  ' + MONTHS.flat().map(e => e.head).join('  ●  ') + '  ●  ';

// ---------- drawing helpers ----------
const G = () => window.CANADA;
function studio(ctx, t, o = {}) {           // our own animated news-studio backdrop (full bleed)
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1d3d'); g.addColorStop(.55, C.navy); g.addColorStop(1, C.ink);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // light sweeps
  for (let k = 0; k < 3; k++) { const a = Math.sin(t * .6 + k * 2.1) * .5; ctx.save(); ctx.translate(W * (.2 + .3 * k), -60); ctx.rotate(a * .4 + (k - 1) * .35);
    const lg = ctx.createLinearGradient(0, 0, 0, H * .9); lg.addColorStop(0, 'rgba(95,211,255,.16)'); lg.addColorStop(1, 'rgba(95,211,255,0)'); ctx.fillStyle = lg;
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(W * .18, H * .9); ctx.lineTo(-W * .18, H * .9); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // perspective floor grid, scrolling
  const hz = H * (WIDE ? .62 : .7); ctx.save(); ctx.strokeStyle = 'rgba(95,211,255,.18)'; ctx.lineWidth = 2;
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 40, hz); ctx.lineTo(W / 2 + i * W * .22, H); ctx.stroke(); }
  const sp = (t * (o.speed || .9)) % 1; for (let j = 0; j < 12; j++) { const z = (j + sp) / 12, y = hz + (H - hz) * z * z; ctx.globalAlpha = z; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  // giant faint 2026
  M.text(ctx, '2026', W / 2 + Math.sin(t * .3) * 30, H * (WIDE ? .5 : .42), { size: WIDE ? 560 : 420, weight: 800, align: 'center', base: 'middle', color: '#ffffff', alpha: .04, shadow: false });
}
function mapDraw(ctx, x, y, s, o = {}) {      // map of Canada; o.hi provinces lit, o.p draw-in progress
  const g = G(); if (!g) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const draw = o.p ?? 1;
  for (const [name, rings] of Object.entries(g.prov)) {
    const lit = (o.hi || []).includes(name);
    for (const r of rings) { ctx.beginPath(); const n = Math.max(2, Math.floor(r.length * draw)); r.slice(0, n).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (draw >= 1) ctx.closePath();
      if (draw >= 1) { ctx.fillStyle = lit ? M.css(o.litColor || C.red, .55 + .25 * (o.pulse || 0)) : 'rgba(30,70,130,.55)'; ctx.fill(); }
      ctx.strokeStyle = lit ? '#ffd9a0' : 'rgba(150,200,255,.55)'; ctx.lineWidth = (lit ? 2.4 : 1.1) / s; ctx.stroke(); } }
  ctx.restore();
  // north arrow (orientation cue)
  const nx = x + g.w * s - 24, ny = y + 26; ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.moveTo(nx, ny - 20); ctx.lineTo(nx + 10, ny + 8); ctx.lineTo(nx - 10, ny + 8); ctx.closePath(); ctx.fill();
  M.text(ctx, 'N', nx, ny + 24, { size: 20, weight: 700, align: 'center', color: '#ffffff', alpha: .75, shadow: false }); ctx.restore();
}
function pinAt(ctx, x, y, s, city, t, label) {
  const g = G(); if (!g || !g.city[city] || t < 0) return; const [px, py] = g.city[city], X = x + px * s, Y = y + py * s;
  for (let k = 0; k < 3; k++) { const ph = (((t * .9 + k / 3) % 1) + 1) % 1; ctx.strokeStyle = M.css(C.gold, (1 - ph) * .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X, Y, 8 + ph * 60, 0, 7); ctx.stroke(); }
  const drop = M.ease.outBack(M.seg(t, 0, .35)); ctx.save(); ctx.translate(X, Y - (1 - drop) * 80);
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, -34, 18, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(14, -26); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, -34, 7, 0, 7); ctx.fill(); ctx.restore();
  if (label) M.text(ctx, label, X + 26, Y - 40, { size: WIDE ? 30 : 34, weight: 800, color: '#fff', stroke: 6, strokeColor: C.ink, alpha: M.seg(t, .2, .4) });
}
function icon(ctx, kind, x, y, r, t) {         // generic drawn icons (no logos, no marks)
  ctx.save(); ctx.translate(x, y); const pop = M.ease.outBack(M.seg(t, 0, .3)); ctx.scale(pop, pop);
  ctx.fillStyle = 'rgba(4,11,24,.82)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = r * .06; ctx.stroke();
  const k = r / 100; ctx.scale(k, k); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const wob = Math.sin(t * 6) * .06;
  switch (kind) {
    case 'drop': { const f = .5 + .5 * Math.sin(t * 4); ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.moveTo(0, -58); ctx.bezierCurveTo(40, -10, 46, 20, 0, 52); ctx.bezierCurveTo(-46, 20, -40, -10, 0, -58); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-14, 12 - f * 6, 9, 0, 7); ctx.fill(); break; }
    case 'medal': ctx.rotate(wob); ctx.fillStyle = C.red; ctx.fillRect(-30, -66, 22, 50); ctx.fillStyle = '#fff'; ctx.fillRect(-8, -66, 16, 50); ctx.fillStyle = C.red; ctx.fillRect(8, -66, 22, 50);
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(0, 18, 40, 0, 7); ctx.fill(); ctx.strokeStyle = '#b8801a'; ctx.beginPath(); ctx.arc(0, 18, 28, 0, 7); ctx.stroke(); break;
    case 'moon': { ctx.fillStyle = '#d9dde6'; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.fill(); ctx.fillStyle = '#b4bac7'; [[-12, -10, 8], [14, 8, 6], [-4, 18, 5]].forEach(([a, b, c]) => { ctx.beginPath(); ctx.arc(a, b, c, 0, 7); ctx.fill(); });
      ctx.strokeStyle = 'rgba(95,211,255,.8)'; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.ellipse(0, 0, 76, 34, -.3, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      const a = t * 2.4; const sx = Math.cos(a) * 76, sy = Math.sin(a) * 34; ctx.save(); ctx.rotate(-.3); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(sx + 9, sy); ctx.lineTo(sx - 7, sy - 7); ctx.lineTo(sx - 7, sy + 7); ctx.closePath(); ctx.fill(); ctx.restore(); break; }
    case 'pipe': ctx.strokeStyle = C.grey; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(-64, 30); ctx.lineTo(-10, 30); ctx.lineTo(-10, -20); ctx.lineTo(64, -20); ctx.stroke();
      ctx.strokeStyle = C.gold; ctx.lineWidth = 6; for (const [a, b] of [[-40, 30], [20, -20]]) { ctx.beginPath(); ctx.moveTo(a, b - 14); ctx.lineTo(a, b + 14); ctx.stroke(); }
      ctx.fillStyle = C.gold; const fp = (t * .8) % 1; ctx.beginPath(); ctx.arc(-64 + fp * 128, fp < .42 ? 30 : -20, 6, 0, 7); ctx.fill(); break;
    case 'ball': ctx.rotate(t * 3); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 48, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; for (let i = 0; i < 5; i++) { const a = i * 1.2566; ctx.beginPath(); ctx.arc(Math.cos(a) * 30, Math.sin(a) * 30, 9, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); break;
    case 'doc': ctx.rotate(wob * .5); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-40, -54, 80, 108); ctx.fillStyle = '#9aa3b2'; for (let i = 0; i < 6; i++) ctx.fillRect(-28, -36 + i * 14, i % 3 === 2 ? 34 : 56, 6);
      ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(18, 34, 16, 0, 7); ctx.stroke(); break;
    case 'flame': { const f = Math.sin(t * 9) * 5; ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(0, -62 - f); ctx.bezierCurveTo(44, -10, 40, 40, 0, 52); ctx.bezierCurveTo(-40, 40, -44, -10, 0, -62 - f); ctx.fill();
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(0, -20 + f); ctx.bezierCurveTo(22, 10, 20, 40, 0, 48); ctx.bezierCurveTo(-20, 40, -22, 10, 0, -20 + f); ctx.fill(); break; }
    case 'tariff': ctx.rotate(-.2 + wob); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-50, -30); ctx.lineTo(30, -30); ctx.lineTo(60, 0); ctx.lineTo(30, 30); ctx.lineTo(-50, 30); ctx.closePath(); ctx.fill();
      M.text(ctx, '%', -6, 2, { size: 50, weight: 800, align: 'center', base: 'middle', color: C.ink, shadow: false }); break;
    case 'ballot': ctx.fillStyle = '#e9eef6'; ctx.fillRect(-48, -10, 96, 62); ctx.fillStyle = C.ink; ctx.fillRect(-26, -12, 52, 8); const up = (t * 1.2) % 1;
      ctx.fillStyle = '#fff'; ctx.fillRect(-20, -52 + up * 40, 40, 34); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-10, -36 + up * 40); ctx.lineTo(-2, -28 + up * 40); ctx.lineTo(12, -44 + up * 40); ctx.stroke(); break;
    case 'jet': { const jx = Math.sin(t * 2) * 10; ctx.translate(jx, 0); ctx.rotate(-.35); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(62, 0); ctx.lineTo(-40, -10); ctx.lineTo(-56, -26); ctx.lineTo(-62, -26); ctx.lineTo(-54, 0); ctx.lineTo(-62, 26); ctx.lineTo(-56, 26); ctx.lineTo(-40, 10); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(10, -6); ctx.lineTo(-20, -44); ctx.lineTo(-30, -44); ctx.lineTo(-18, -6); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, 6); ctx.lineTo(-20, 44); ctx.lineTo(-30, 44); ctx.lineTo(-18, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(-120, 0); ctx.stroke(); break; }
    case 'rate': ctx.strokeStyle = C.gold; ctx.lineWidth = 9; const rp = M.seg(t, 0, .6); ctx.beginPath(); ctx.moveTo(-56, 36); ctx.lineTo(-56 + 40 * rp, 36 - 10 * rp); if (rp > .5) { ctx.lineTo(-16 + 30, 26 - 40); ctx.lineTo(50, -40); } ctx.stroke();
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(60, -50); ctx.lineTo(30, -46); ctx.lineTo(54, -22); ctx.closePath(); ctx.fill(); break;
    case 'puck': ctx.fillStyle = '#111'; ctx.beginPath(); ctx.ellipse(10, 34, 26, 10, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#d8c39a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-40, -60); ctx.lineTo(-6, 30); ctx.lineTo(-40, 34); ctx.stroke(); break;
    case 'leaf': { ctx.fillStyle = '#c9ced8'; const p = [[0, -60], [10, -36], [26, -44], [20, -14], [48, -24], [40, -6], [56, 2], [30, 14], [34, 30], [6, 22], [4, 52], [-4, 52], [-6, 22], [-34, 30], [-30, 14], [-56, 2], [-40, -6], [-48, -24], [-20, -14], [-26, -44], [-10, -36]];
      ctx.beginPath(); p.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fill(); break; }
  }
  ctx.restore();
}
function vhs(ctx, t, p, dir = -1) {             // rewind/fast-forward scrub overlay, p 0..1 strength
  if (p <= 0) return; ctx.save(); const r = M.rng(Math.floor(t * 30) * 13 + 7);
  for (let i = 0; i < 9; i++) { const y = r() * H, h = 6 + r() * 40; ctx.globalAlpha = p * .5; ctx.fillStyle = r() > .5 ? 'rgba(255,255,255,.35)' : 'rgba(95,211,255,.3)'; ctx.fillRect(0, y, W, h); }
  ctx.globalAlpha = p; ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);
  M.text(ctx, dir < 0 ? '◀◀' : '▶▶', W * .5, H * (WIDE ? .5 : .45), { size: WIDE ? 220 : 240, weight: 800, align: 'center', base: 'middle', color: '#ffffff', alpha: p * .9, shadow: 20 });
  ctx.restore();
}
function lowerThird(ctx, t) {                    // "2026 REWIND" bug + scrolling ticker (bottom, below the captions)
  const y = WIDE ? H - 64 : 1452, h = WIDE ? 52 : 64;
  ctx.fillStyle = 'rgba(4,11,24,.9)'; ctx.fillRect(0, y, W, h);
  ctx.save(); ctx.beginPath(); ctx.rect(WIDE ? 330 : 300, y, W, h); ctx.clip(); ctx.font = M.font(WIDE ? 28 : 32, 700);
  const tw = ctx.measureText(TICK).width, off = (t * 170) % tw; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
  for (let k = 0; k < 3; k++) ctx.fillText(TICK, (WIDE ? 330 : 300) - off + k * tw, y + h / 2); ctx.restore();
  ctx.fillStyle = C.red; ctx.fillRect(0, y - (WIDE ? 8 : 10), WIDE ? 190 : 170, h + (WIDE ? 16 : 20));
  M.text(ctx, 'REWIND', (WIDE ? 95 : 85), y + h / 2, { size: WIDE ? 34 : 34, weight: 800, align: 'center', base: 'middle', color: '#fff', shadow: false });
  ctx.fillStyle = '#fff'; ctx.fillRect(WIDE ? 190 : 170, y - (WIDE ? 8 : 10), WIDE ? 130 : 120, h + (WIDE ? 16 : 20));
  M.text(ctx, '2026', (WIDE ? 255 : 230), y + h / 2, { size: WIDE ? 36 : 36, weight: 800, align: 'center', base: 'middle', color: C.navy, shadow: false });
}
function dateStamp(ctx, s, t, x, y) {
  const mid = S.total * .5; if (t > mid - .1 && t < mid + 2.3) y += WIDE ? 60 : 70;
  const blink = Math.floor(t * 2) % 2 === 0; ctx.save();
  M.text(ctx, '▶ PLAY', x, y, { size: WIDE ? 30 : 36, weight: 800, color: '#fff', shadow: 10 });
  if (blink) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(x + (WIDE ? 150 : 175), y + (WIDE ? 15 : 18), 9, 0, 7); ctx.fill(); }
  M.text(ctx, s, x, y + (WIDE ? 40 : 48), { size: WIDE ? 46 : 54, weight: 800, color: C.gold, shadow: 10, tracking: .04 });
  ctx.restore();
}
function headline(ctx, e, lt, d) {               // headline + sub + source
  const inP = M.seg(lt, .05, .3, 'outCubic');
  const x = WIDE ? 1000 : 50, y = WIDE ? 300 : 780, maxW = WIDE ? 840 : 880;
  ctx.save(); ctx.globalAlpha = inP; ctx.translate((1 - inP) * 120, 0);
  let size = WIDE ? 88 : 96, lines;
  for (;;) { ctx.font = M.font(size, 800); const words = e.head.split(' '); lines = []; let cur = '';
    for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (ctx.measureText(tt).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tt; } lines.push(cur);
    if (lines.length <= 2 || size <= 76) break; size -= 4; }
  ctx.fillStyle = e.calm ? '#c9ced8' : C.red; ctx.fillRect(x, y - 18, 14, lines.length * size * 1.04 + 8);
  lines.forEach((l, i) => M.text(ctx, l, x + 36, y + i * size * 1.04, { size, weight: 800, color: '#fff', shadow: 14 }));
  const sy = y + lines.length * size * 1.04 + 24;
  M.text(ctx, e.sub, x + 36, sy, { size: WIDE ? 40 : 44, weight: 600, color: e.calm ? '#dfe5ee' : C.gold, maxW: maxW, shadow: 10 });
  M.text(ctx, 'Source: ' + e.src, x + 36, sy + (WIDE ? 62 : 58) + (e.sub.length > 36 && !WIDE ? 50 : 0) + (e.sub.length > 40 && WIDE ? 46 : 0), { size: WIDE ? 24 : 30, weight: 500, color: '#ffffff', alpha: .75, shadow: 6 });
  ctx.restore();
}
function bigNumber(ctx, e, lt) {
  if (!e.big) return; const x = WIDE ? 1320 : 830, y = WIDE ? 640 : 560;
  if (e.big.v) M.counter(ctx, e.big.v, M.seg(lt, .1, .9, 'outCubic'), x, y, { size: WIDE ? 170 : 150, weight: 800, color: C.gold, align: 'center' });
  else M.text(ctx, e.big.score, x, y, { size: WIDE ? 150 : 130, weight: 800, align: 'center', base: 'top', color: C.gold, alpha: M.seg(lt, .1, .3), shadow: 16 });
}
// map placement per format
const MAP = WIDE ? { x: 90, y: 170, s: .82 } : { x: 250, y: 330, s: .5 };

function monthScene(mi) {
  const cards = MONTHS[mi];
  return (ctx, lt, info) => {
    const d = info.p > 0 ? lt / info.p : 3, n = cards.length, k = Math.min(n - 1, Math.floor((lt / Math.max(d, .01)) * n)), e = cards[k], lk = lt - k * d / n;
    studio(ctx, info.t, { speed: e.calm ? .2 : 1.2 });
    // map with a slow push-in
    const z = 1 + .05 * M.seg(lt, 0, d, 'linear'); const mx = MAP.x - (z - 1) * 300, my = MAP.y - (z - 1) * 200;
    mapDraw(ctx, mx, my, MAP.s * z, { hi: e.hi, pulse: Math.sin(info.t * 5) * .5 + .5, litColor: e.calm ? '#8090a8' : C.red });
    if (e.pin) pinAt(ctx, mx, my, MAP.s * z, e.pin, lk, e.pin.toUpperCase());
    const ix = WIDE ? 1730 : 140, iy = WIDE ? 720 : 450; icon(ctx, e.icon, ix, iy, WIDE ? 110 : 100, lk);
    bigNumber(ctx, e, lk);
    headline(ctx, e, lk, d / n);
    dateStamp(ctx, e.date, info.t, WIDE ? 1000 : 70, WIDE ? 150 : 240);
    if (k > 0 && lk < .12 && !e.calm) { ctx.fillStyle = `rgba(255,255,255,${(1 - lk / .12) * .6})`; ctx.fillRect(0, 0, W, H); }
    // month scrub at the start of each month (VHS fast-forward)
    vhs(ctx, info.t, 1 - M.seg(lt, 0, .3, 'linear'), 1);
    // month label slam
    M.text(ctx, MON[mi], WIDE ? W - 70 : CX + 330, WIDE ? 140 : 240, { size: WIDE ? 90 : 96, weight: 800, align: 'right', color: '#ffffff', alpha: (.25 + .75 * M.seg(lt, 0, .2)) * .9, shadow: 10 });
  };
}

const scenes = [];
// 0. HOOK: frame 0 already moving: months fly past on a rewind scrub, map draws in, hook text on screen at frame 0
scenes.push({ dur: S.scenes[0].sceneDur, trans: { kind: 'flash', dur: .2 }, draw: (ctx, lt, info) => {
  studio(ctx, info.t, { speed: 3 });
  mapDraw(ctx, MAP.x, MAP.y + (WIDE ? 0 : 60), MAP.s, { p: Math.min(1, .25 + lt / 1.6) });
  ctx.save(); ctx.font = M.font(WIDE ? 70 : 80, 800); const strip = MON.concat(MON).join('   ');
  const off = (lt * 2200) % ctx.measureText(MON.join('   ') + '   ').width;
  ctx.globalAlpha = .55; ctx.fillStyle = C.cyan; ctx.textBaseline = 'middle'; ctx.fillText(strip, -off, WIDE ? 860 : 1180); ctx.restore();
  vhs(ctx, info.t, .55 + .25 * Math.sin(lt * 9), -1);
  const hx = CX, hy = WIDE ? 300 : 640;
  M.kinetic(ctx, '2026 IN 60 SECONDS', lt, hx, hy, { size: WIDE ? 140 : 132, maxW: WIDE ? 1500 : 860, t0: -.12, every: .07 });
  M.text(ctx, 'READY?', hx, hy + (WIDE ? 200 : 330), { size: WIDE ? 130 : 150, weight: 800, align: 'center', base: 'middle', color: C.red, stroke: 8, strokeColor: '#fff', alpha: M.seg(lt, .7, .9), shadow: 16 });
} });
for (let mi = 0; mi < 12; mi++) scenes.push({ dur: S.scenes[mi + 1].sceneDur, trans: mi === 11 ? { kind: 'dissolve', dur: .5 } : { kind: 'cut' }, draw: monthScene(mi) });
// 13. SUMMARY: 2026 in one breath, 4 themes + 3 counters
scenes.push({ dur: S.scenes[13].sceneDur, trans: { kind: 'wipe', dur: .45 }, draw: (ctx, lt, info) => {
  studio(ctx, info.t, { speed: .5 }); mapDraw(ctx, MAP.x, MAP.y, MAP.s, { hi: ['Alberta', 'Québec', 'British Columbia'], litColor: '#2a5aa0' });
  ctx.fillStyle = 'rgba(4,11,24,.55)'; ctx.fillRect(0, 0, W, H);
  M.kinetic(ctx, '2026 IN ONE BREATH', lt, CX, WIDE ? 150 : 255, { size: WIDE ? 96 : 92, maxW: WIDE ? 1600 : 900, every: .06 });
  const themes = ['TARIFFS & TRADE TALKS', 'BIG VOTES', 'A SUMMER OF FIRE', 'MEDALS & THE MOON'];
  themes.forEach((s, i) => { const a = M.seg(lt, .4 + i * .45, .7 + i * .45); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    const x = WIDE ? 110 : CX, y = WIDE ? 310 + i * 105 : 370 + i * 84;
    M.chip(ctx, s, x, y, { align: WIDE ? 'left' : 'center', size: WIDE ? 44 : 50, bg: i % 2 ? C.gold : C.red, color: i % 2 ? C.ink : '#fff' }); ctx.restore(); });
  const nums = [[21, 'OLYMPIC MEDALS', 0], [74.95, 'OF VALID VOTES: REMAIN', 2, '%', 'ALBERTA REFERENDUM'], [2.75, 'BANK OF CANADA RATE', 2, '%']];
  nums.forEach(([v, lab, dec, suf, pre], i) => { const t0 = 2.4 + i * 1.3, p = M.seg(lt, t0, t0 + 1.1, 'outCubic'); if (lt < t0) return;
    const x = WIDE ? 1420 : CX, y = WIDE ? 300 + i * 200 : 760 + i * 125;
    M.counter(ctx, v, p, WIDE ? x : x - 250, y, { size: WIDE ? 120 : 100, weight: 800, color: C.gold, align: WIDE ? 'right' : 'center', decimals: dec, suffix: suf || '' });
    M.text(ctx, (pre ? pre + ' · ' : '') + lab, WIDE ? x + 30 : x - 60, y - (WIDE ? 10 : 6), { size: WIDE ? 34 : 34, weight: 700, color: '#fff', base: 'middle', maxW: WIDE ? 420 : 420, shadow: 8, alpha: p }); });
} });
// 14. CALGARY'S 2026: map pushes into Alberta, pin on Calgary, three chips
scenes.push({ dur: S.scenes[14].sceneDur, trans: { kind: 'zoom', dur: .5 }, draw: (ctx, lt, info) => {
  studio(ctx, info.t, { speed: .6 }); const g = G(); const [cx, cy] = g.city.Calgary;
  const z = 1 + 1.6 * M.seg(lt, 0, 1.6, 'inOutCubic'), s = MAP.s * z, tx = WIDE ? 520 : CX, ty = WIDE ? 560 : 640;
  const mx = tx - cx * s, my = ty - cy * s; mapDraw(ctx, mx, my, s, { hi: ['Alberta'], litColor: C.red, pulse: .5 });
  pinAt(ctx, mx, my, s, 'Calgary', lt - .9, 'CALGARY');
  M.text(ctx, "CALGARY'S 2026", WIDE ? 1000 : CX, WIDE ? 220 : 300, { size: WIDE ? 96 : 110, weight: 800, align: WIDE ? 'left' : 'center', color: '#fff', shadow: 14, alpha: M.seg(lt, .2, .5) });
  ['WATER RESTRICTIONS LIFTED', 'GREY CUP', "SNOWBIRDS' LAST TUTOR SHOW"].forEach((s2, i) => { const a = M.seg(lt, 1.0 + i * .7, 1.3 + i * .7); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; M.chip(ctx, s2, WIDE ? 1000 : CX, WIDE ? 380 + i * 120 : 880 + i * 105, { align: WIDE ? 'left' : 'center', size: WIDE ? 48 : 50, bg: i === 1 ? C.red : C.gold, color: i === 1 ? '#fff' : C.ink }); ctx.restore(); });
} });
// 15. CLOSE: one-word question (no end card)
scenes.push({ dur: S.scenes[15].sceneDur, draw: (ctx, lt, info) => {
  studio(ctx, info.t, { speed: .3 }); ctx.fillStyle = 'rgba(4,11,24,.5)'; ctx.fillRect(0, 0, W, H);
  const p = lt / 3; ctx.save(); ctx.globalAlpha = Math.min(1, p * 5);
  M.kinetic(ctx, 'YOUR BIGGEST MOMENT OF 2026?', p * 3, CX, WIDE ? 300 : 560, { size: WIDE ? 104 : 108, maxW: WIDE ? 1500 : 860, every: .06, highlight: ['2026'], accent: C.gold });
  M.text(ctx, 'One word. Drop your thoughts below 👇', CX, WIDE ? 640 : 1040, { size: WIDE ? 56 : 46, weight: 700, align: 'center', color: C.gold, alpha: M.seg(p, .2, .45), maxW: WIDE ? 1600 : 900 });
  M.text(ctx, 'calgaryinsight.ca', CX, WIDE ? 760 : 1185, { size: WIDE ? 44 : 44, weight: 700, align: 'center', color: '#fff', alpha: M.seg(p, .3, .55) });
  ctx.restore();
} });

// effects cue sheet (synthesised by sfx.py): risers into each month, scrub/whoosh on rewinds, counters, pins
window.CUES = (() => { const c = [{ t: 0, sfx: 'whoosh_rev', dur: .6, gain: -8 }, { t: .05, sfx: 'glitch', gain: -12 }, { t: .9, sfx: 'impact', gain: -9 }];
  for (let i = 1; i <= 12; i++) { const st = S.scenes[i].sceneStart; c.push({ t: Math.max(0, st - .45), sfx: 'riser', dur: .5, gain: -17 }, { t: st, sfx: 'whoosh', dur: .35, gain: -11 }, { t: st + .02, sfx: 'glitch', gain: -16 });
    const cards = MONTHS[i - 1]; cards.forEach((e, k) => { const ct = st + k * S.scenes[i].sceneDur / cards.length; if (e.calm) return; if (k) c.push({ t: ct, sfx: 'pop', gain: -12 }); if (e.pin) c.push({ t: ct + .25, sfx: 'ping', gain: -16 }); if (e.big && e.big.v) c.push({ t: ct + .1, sfx: 'ticks', dur: .9, gain: -16 }); }); }
  const s13 = S.scenes[13].sceneStart; c.push({ t: s13, sfx: 'whoosh', gain: -10 }); [2.4, 3.7, 5.0].forEach(x => c.push({ t: s13 + x, sfx: 'ticks', dur: 1.0, gain: -16 }, { t: s13 + x + 1.1, sfx: 'stamp', gain: -12 }));
  const s14 = S.scenes[14].sceneStart; c.push({ t: s14, sfx: 'whoosh', gain: -10 }, { t: s14 + .9, sfx: 'ping', gain: -12 });
  c.push({ t: S.scenes[15].sceneStart, sfx: 'swell', dur: 2.5, gain: -14 }); return c; })();

window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .45, grain: .05 }, scenes, overlay: (ctx, t, info) => {
  const i = info.index;
  if (i >= 1 && i <= 12) lowerThird(ctx, t);
  M.caption(ctx, S.captionAt(t), W, H, WIDE ? { bottom: 90 } : { bottom: 1420 });
  if (t > 3 && i < 15) M.header(ctx, window.LOGO, W, H, { topic: '2026 Rewind' });
  const mid = S.total * .5; M.followPill(ctx, (t - mid) / 2.2, W, H);
} });
window.SCRIPT = S;
window.PRELOAD = async () => { window.CANADA = await (await fetch('canada_geo.json')).json(); };

// ---------- designed thumbnails (--param thumb=1): full-bleed, hook big, icon collage ----------
if ((window.PARAMS || {}).thumb) {
  window.FILM = M.film({ W, H, identity: 'explainer', look: { vignette: .5, grain: .04 }, scenes: [{ dur: 1, draw: (ctx) => {
    studio(ctx, 1.3, { speed: 1 });
    const s = WIDE ? 1.15 : 1.0, mx = WIDE ? 760 : -120, my = WIDE ? -60 : 520;
    mapDraw(ctx, mx, my, s, { hi: ['Alberta', 'British Columbia', 'Québec'], litColor: C.red, pulse: .6 });
    vhs(ctx, 3.3, .35, -1);
    const icons = ['medal', 'moon', 'ball', 'flame', 'ballot', 'jet', 'tariff', 'drop'];
    const pos = WIDE ? [[1180, 300], [1460, 250], [1720, 330], [1250, 560], [1530, 520], [1780, 600], [1350, 820], [1660, 820]]
                     : [[170, 1180], [420, 1120], [680, 1160], [900, 1110], [260, 1400], [520, 1380], [780, 1400], [930, 1320]];
    icons.forEach((k, i) => icon(ctx, k, pos[i][0], pos[i][1], WIDE ? 115 : 105, 2 + i * .37));
    ctx.fillStyle = C.red; const bx = WIDE ? 70 : 70, by = WIDE ? 120 : 250;
    M.text(ctx, '2026', bx, by, { size: WIDE ? 300 : 300, weight: 800, color: '#fff', stroke: 10, strokeColor: C.ink, shadow: 24 });
    const rw = WIDE ? 640 : 640; ctx.fillRect(bx, by + (WIDE ? 320 : 330), rw, WIDE ? 170 : 170);
    M.text(ctx, 'REWIND', bx + 30, by + (WIDE ? 330 : 340), { size: WIDE ? 150 : 150, weight: 800, color: '#fff', shadow: false });
    M.text(ctx, '◀◀', bx + rw + 30, by + (WIDE ? 340 : 350), { size: WIDE ? 130 : 120, weight: 800, color: C.gold, shadow: 16 });
    M.text(ctx, 'CANADA in 60s', bx, by + (WIDE ? 520 : 530), { size: WIDE ? 120 : 112, weight: 800, color: C.gold, stroke: 8, strokeColor: C.ink, shadow: 18 });
    ctx.drawImage(window.LOGO, WIDE ? 70 : 70, WIDE ? H - 150 : 1500, 80, 80);
    M.text(ctx, 'calgaryinsight.ca', (WIDE ? 70 : 70) + 96, (WIDE ? H - 150 : 1500) + 20, { size: 40, weight: 700, color: '#fff', shadow: 10 });
  } }] });
}
