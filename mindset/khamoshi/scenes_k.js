// ===== "Four Men, One Rule: Silence" — Masnavi Book II (tr. Nicholson) — scene set
// New composition: moonlit stone terrace in the dunes, four kneeling men (front view, back-lit), each with a clay oil
// lamp at his knees = his silence. Speaking puts his lamp out (smoke curl). Group-chat pile-up, count-to-ten ring.
const MX = [240, 440, 640, 840], GY = 1170;           // the four men: x positions, ground line
const KC = '#03050B';

// kneeling man, front view, seated on heels; feet/knees line at y. o.turn -1..1 (head turns left/right, shows profile),
// o.point -1/1 (arm points that way, 0..1 via o.pk), o.hands 0..1 (hands raised in thanks), o.rim colour
function kneeler(x, y, s, t, o = {}) {
  const turn = o.turn || 0, rim = o.rim || R.teal2, rimA = o.rimA ?? 0.75, br = Math.sin(t * 1.6 + x) * 2;
  withT(x, y, s, 0, () => {
    const b = new Path2D(); b.moveTo(-34, -262 + br); b.bezierCurveTo(-78, -258, -92, -236, -96, -200); b.lineTo(-104, -110);
    b.bezierCurveTo(-126, -80, -132, -30, -118, 0); b.lineTo(118, 0); b.bezierCurveTo(132, -30, 126, -80, 104, -110); b.lineTo(96, -200);
    b.bezierCurveTo(92, -236, 78, -258, 34, -262 + br); b.closePath();
    P(b, KC, null);
    // arms resting / pointing / raised
    ctx.strokeStyle = KC; ctx.lineCap = 'round'; ctx.lineWidth = 30;
    const pk = clamp(o.pk || 0), pd = o.point || 0, hk = clamp(o.hands || 0);
    [[rim, 38, rimA * 0.8], [KC, 28, 1]].forEach(([ac, aw, aa]) => [-1, 1].forEach(sd => {
      const moving = (pd === sd && pk > 0) || hk > 0; if (ac !== KC && !moving) return;
      ctx.save(); ctx.globalAlpha *= aa; ctx.strokeStyle = ac; ctx.lineWidth = aw; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sd * 84, -214 + br);
      if (pd === sd && pk > 0) { ctx.quadraticCurveTo(sd * lerp(110, 150, pk), lerp(-120, -210, pk), sd * lerp(70, 230, pk), lerp(-70, -230, pk)); }
      else if (hk > 0) { ctx.quadraticCurveTo(sd * lerp(110, 130, hk), lerp(-120, -260, hk), sd * lerp(70, 96, hk), lerp(-70, -330, hk)); }
      else { ctx.quadraticCurveTo(sd * 112, -120, sd * 66, -66); }
      ctx.stroke(); ctx.restore();
    }));
    // head
    withT(turn * 10, -262 + br, 1, turn * 0.08, () => {
      P(rr(-16, -36, 32, 40, 8), KC, null); P(ell(0, -74, 40, 48), KC, null);
      if (Math.abs(turn) > 0.15) P(poly([turn * 34, -86, turn * 56, -70, turn * 36, -60]), KC, null);
      P(ell(0, -116, 44, 14), KC, null); // cap
      ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -74, 41, 49, 0, -2.6, -0.5); ctx.stroke(); ctx.restore();
    });
    ctx.save(); ctx.globalAlpha = rimA; ctx.strokeStyle = rim; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -261 + br); ctx.bezierCurveTo(-78, -258, -92, -236, -96, -200); ctx.moveTo(34, -261 + br); ctx.bezierCurveTo(78, -258, 92, -236, 96, -200); ctx.stroke(); ctx.restore();
  });
}
// clay oil lamp; lit 0..1 (0 = out); out = seconds since it went out (smoke), -1 = never
function oilLamp(x, y, s, t, lit = 1, out = -1) {
  withT(x, y, s, 0, () => {
    const f = flick(t + x * 0.01);
    if (lit > 0) { glow(0, -40, 230 * f * lit, '#FFB45A', 0.45 * lit); glow(0, -40, 70 * lit, '#FFE6B0', 0.6 * lit); }
    const g = ctx.createLinearGradient(0, -30, 0, 12); g.addColorStop(0, '#B4703A'); g.addColorStop(1, '#4A2612');
    const bw = new Path2D(); bw.moveTo(-46, -14); bw.bezierCurveTo(-46, 12, 30, 14, 40, -2); bw.lineTo(66, -22); bw.lineTo(58, -30); bw.lineTo(30, -20); bw.bezierCurveTo(10, -28, -40, -30, -46, -14); bw.closePath();
    P(bw, g, null); P(ell(-6, -22, 20, 6), '#1A0C04', null); line(-30, -18, 30, -16, 'rgba(255,220,170,0.35)', 3);
    if (lit > 0) { const fl = Math.sin(t * 9 + x) * 3; const fh = 46 * lit;
      const fp = new Path2D(); fp.moveTo(62, -32 - fh + fl); fp.bezierCurveTo(74, -32 - fh * 0.5, 70, -30, 62, -28); fp.bezierCurveTo(54, -30, 50, -32 - fh * 0.5, 62, -32 - fh + fl); P(fp, '#FFC861', null); P(ell(62, -36 - fh * 0.25, 3.5, 7 * lit), '#FFF6D8', null); }
    if (out >= 0 && out < 4) { for (let i = 0; i < 14; i++) { const ph = out * 0.7 - i * 0.09; if (ph < 0 || ph > 2.2) continue; const yy = -44 - ph * 150; const xx = 62 + Math.sin(ph * 3.2 + i * 0.7) * 26 * ph; const r = 10 + ph * 26;
      const a = clamp(0.16 - ph * 0.06) * clamp(1.6 - out * 0.4); if (a <= 0) continue; const g = ctx.createRadialGradient(xx, yy, 0, xx, yy, r); g.addColorStop(0, `rgba(200,210,225,${a})`); g.addColorStop(1, 'rgba(200,210,225,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.283); ctx.fill(); } }
  });
}
// stone terrace in the dunes, moon low behind the men
function terrace(t, d, o = {}) {
  const cam = o.cam || { zoom: lerp(1.0, 1.07, ease(t / d)), px: lerp(-18, 18, ease(t / d)), py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: o.mx ?? 540, my: o.my ?? 560, mr: o.mr ?? 150, seed: 5 }) },
    { z: 0.14, haze: 0.05, draw: () => dunes(900, 55, '#0A1A34', 1.7, 'rgba(160,200,240,0.25)') },
    { z: 0.3, draw: () => { dunes(1010, 70, '#06102A', 3.1, 'rgba(190,220,255,0.3)'); [[95, 380], [985, 430]].forEach(([lx, ly], i) => lantern(lx, ly, 0.5, t + i, 260)); } },
    { z: 0.55, draw: () => {
      const tp = new Path2D(); tp.moveTo(-200, 1080); tp.lineTo(W + 200, 1080); tp.lineTo(W + 400, H + 400); tp.lineTo(-400, H + 400); tp.closePath();
      P(tp, grad(1080, 1700, '#1A1722', '#050408'), null);
      ctx.strokeStyle = 'rgba(160,190,230,0.10)'; ctx.lineWidth = 2; for (let i = 0; i < 7; i++) { const y = 1100 + i * i * 14; ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
      for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * 90, 1080); ctx.lineTo(W / 2 + i * 260, H + 300); ctx.stroke(); }
      line(-200, 1080, W + 200, 1080, 'rgba(226,176,74,0.35)', 3);
      rug(t); o.men && o.men();
    } },
    ...(o.extra || []),
    { z: 1.15, blur: 6, draw: () => { [[70, 1840, 1.9], [1010, 1800, 1.7]].forEach(([x, y, s], i) => oilLamp(x, y, s, t + i * 2, 1, -1)); } },
  ], cam);
  dust(t, 45, [0, 300, W, 900], '190,215,255', o.seed || 4); dust(t, 20, [100, 900, 880, 300], '246,210,122', 9);
}
function rug(t) { // woven rug in perspective under/in front of the men
  const top = GY - 40, bot = H + 300; const q = (y, k) => lerp(-60, -520, (y - top) / (bot - top)) * k;
  const rp = new Path2D(); rp.moveTo(W / 2 + q(top, 1) - 360, top); rp.lineTo(W / 2 - q(top, 1) + 360, top); rp.lineTo(W / 2 - q(bot, 1) + 360, bot); rp.lineTo(W / 2 + q(bot, 1) - 360, bot); rp.closePath();
  P(rp, grad(top, 1900, '#3A0F14', '#14050A'), null);
  ctx.save(); ctx.clip(rp);
  for (let i = 0; i < 9; i++) { const y = top + 40 + i * i * 9; ctx.strokeStyle = i % 2 ? 'rgba(226,176,74,0.35)' : 'rgba(63,167,168,0.3)'; ctx.lineWidth = 3 + i * 0.6; ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  for (let i = 0; i < 7; i++) { const cy = top + 140 + i * 0; const cx = 120 + i * 140; const s = 1; withT(cx, 1560, 1.6, 0, () => { P(poly([0, -60, 46, 0, 0, 60, -46, 0]), null, 'rgba(226,176,74,0.28)', 3); P(poly([0, -26, 20, 0, 0, 26, -20, 0]), 'rgba(63,167,168,0.22)', null); }); }
  glow(W / 2, top + 60, 700, '#FFB45A', 0.12);
  ctx.restore();
  ctx.strokeStyle = 'rgba(226,176,74,0.55)'; ctx.lineWidth = 6; ctx.stroke(rp);
}
// state of the four lamps at global time: lamp i goes out at OUT[i] (global seconds)
function outTimes() { return [lineT('n3') + wt('n3', 12) + 0.1, lineT('q1') + 0.05, lineT('n5') + wt('n5', 2) + 0.1, lineT('n5') + wt('n5', 10) + 0.1]; }
function lampState(i) { const o = outTimes()[i]; const dt = GT - o; return dt < 0 ? [1, -1] : [clamp(1 - dt / 0.35), dt]; }
function menRow(t, o = {}) {
  MX.forEach((x, i) => {
    const st = o.lit ? [o.lit[i], -1] : lampState(i);
    kneeler(x, GY, o.s || 0.9, t, Object.assign({ rim: R.teal2 }, (o.pose && o.pose[i]) || {}));
    oilLamp(x - 20, GY + 58, 0.95, t, st[0], st[1]);
    if (o.num) { const k = clamp(o.num * 4 - i * 0.6); if (k > 0) withT(x, GY - 330, back(k), 0, () => { P(circ(0, 0, 44), 'rgba(10,8,14,0.85)', M.gold2, 4); txt(String(i + 1), 0, 4, 54, M.gold2, 'Oswald', 700); }); }
  });
}
function speakWaves(x, y, t, k, col = '246,210,122') { if (k <= 0) return; alpha(k, () => waves(x, y, t * 2.2, -Math.PI / 2, 4, 160, 0.7, col)); }
function counterChip(n, k, red = false) { if (k <= 0) return; alpha(k, () => { const s = `${n} / 4 SILENT`; ctx.font = '700 46px Oswald'; const w = ctx.measureText(s).width + 70; P(rr(W / 2 - w / 2, 248, w, 84, 42), 'rgba(8,8,14,0.72)', red ? M.red2 : M.gold2, 3); txt(s, W / 2, 292, 46, red ? '#FF8A7A' : M.gold2, 'Oswald', 700); }); }
function silentCount() { let n = 4; MX.forEach((x, i) => { if (GT >= outTimes()[i]) n--; }); return n; }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // hook: four men, four lamps; ONE RULE: SILENCE / HOW MANY KEPT IT?
  terrace(t, d, { cam: { zoom: lerp(1.12, 1.0, ease(t / d)), px: 0, py: lerp(40, 0, ease(t / d)), cy: 1050 }, men: () => menRow(t) });
  const u = lt('h1');
  const k1 = seg(u, 0, 0.25) * (1 - seg(u, wt('h1', 8) - 0.2, wt('h1', 8)));
  bigText('ONE RULE:', W / 2, 330, 110, '#FFFFFF', k1);
  bigText('SILENCE', W / 2, 480, 150, M.gold2, seg(u, 0.25, 0.5) * (1 - seg(u, wt('h1', 8) - 0.2, wt('h1', 8))));
  const k2 = seg(u, wt('h1', 8) - 0.1, wt('h1', 8) + 0.2);
  bigText('HOW MANY', W / 2, 340, 120, '#FFFFFF', k2); bigText('KEPT IT?', W / 2, 490, 130, M.gold2, k2);
};
DRAW.sc2 = (t, d) => { // Rumi, Masnavi: close on the lamps, the line of silence joining them
  const u = lt('n2');
  terrace(t, d, { cam: { zoom: lerp(1.25, 1.38, ease(t / d)), px: lerp(30, -30, ease(t / d)), py: 30, cy: 1150 }, men: () => {
    menRow(t);
    const k = kin('n2', 13, 0.1, 0.6); if (k > 0) { ctx.save(); ctx.strokeStyle = `rgba(246,210,122,${0.6 * k})`; ctx.lineWidth = 4; ctx.setLineDash([10, 14]); ctx.lineDashOffset = -t * 30;
      ctx.beginPath(); ctx.moveTo(MX[0] - 20 + 62 * 0.9, GY + 70 - 60); MX.forEach(x => ctx.lineTo(x - 20 + 62 * 0.9, GY + 70 - 60)); ctx.stroke(); ctx.restore(); }
  } });
  chipAt("RUMI · MASNAVI, BOOK II", 300, seg(u, 0.1, 0.4));
  bigText('NO TALKING', W / 2, 470, 110, '#FFFFFF', kin('n2', 15, 0.15, 0.3));
};
DRAW.sc3 = (t, d) => { // the caller walks in with a lantern; man 1 turns and asks; lamp 1 goes out
  const u = lt('n3'); const kt = kin('n3', 8, 0.2, 0.4);
  terrace(t, d, { cam: { zoom: lerp(1.05, 1.12, ease(t / d)), px: lerp(-40, 0, ease(t / d)), py: 0, cy: 1050 }, men: () => {
    menRow(t, { pose: [{ turn: -kt, rim: M.gold2 }, {}, {}, {}] });
    const cx = lerp(-160, 110, easeOut(seg(u, 0, 2.2)));
    person(cx, GY - 10, 0.82, { col: KC, rim: '#FFB070', rimA: 0.7, f: 1 }); lantern(cx + 70, GY - 230, 0.55, t, 40);
    speakWaves(MX[0] + 20, GY - 330, u, kin('n3', 10, 0.1, 0.3) * (1 - seg(u, wt('n3', 13) + 0.6, wt('n3', 13) + 1)));
  } });
  sayBubble(MX[0] + 40, 640, kin('n3', 10, 0.1, 0.35), 'Is it time?', '#FFFFFF', 46);
  counterChip(silentCount(), 1, silentCount() < 4);
};
DRAW.sc4 = (t, d) => { // man 2 snaps at man 1
  const u = lt('n4'); const k = kin('n4', 3, 0.3, 0.3);
  terrace(t, d, { cam: { zoom: lerp(1.15, 1.3, ease(t / d)), px: lerp(60, 100, ease(t / d)), py: 10, cy: 1100 }, men: () => {
    menRow(t, { pose: [{ turn: -0.4 }, { turn: -k, point: -1, pk: k, rim: '#FF8A6A' }, {}, {}] });
  } });
  counterChip(silentCount(), 1, true);
};
DRAW.sc5 = (t, d) => { // q1 quote card over the dimmed row; lamp 2 out
  terrace(t, d, { cam: { zoom: 1.12, px: 60, py: 0, cy: 1050 }, men: () => { menRow(t, { pose: [{ turn: -0.4 }, { turn: -1, point: -1, pk: 1, rim: '#FF8A6A' }, {}, {}] });
    speakWaves(MX[1] - 10, GY - 330, t, 1 - seg(t, d - 0.8, d), '255,140,110'); } });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q1', 0, '"Hey, you have spoken, and (so) your prayer is null."', ['— Masnavi, Book II (tr. Nicholson)'], ['spoken', 'null'], { cy: 640, size: 62 });
};
DRAW.sc6 = (t, d) => { // man 3 scolds man 2; man 4 thanks God aloud — lamps 3 and 4 out
  const u = lt('n5'); const k3 = kin('n5', 1, 0.2, 0.35); const k4 = kin('n5', 8, 0.2, 0.4);
  terrace(t, d, { cam: { zoom: lerp(1.12, 1.18, ease(t / d)), px: lerp(40, -60, ease(t / d)), py: 0, cy: 1080 }, men: () => {
    menRow(t, { pose: [{ turn: -0.3 }, { turn: 0.5 }, { turn: -k3, point: -1, pk: k3 * (1 - k4 * 0.6), rim: '#FF8A6A' }, { turn: 0, hands: k4, rim: M.gold2 }] });
    speakWaves(MX[2], GY - 330, u, k3 * (1 - seg(u, wt('n5', 4), wt('n5', 5))), '255,140,110');
    speakWaves(MX[3], GY - 330, u, k4, '246,210,122');
  } });
  sayBubble(MX[2] - 60, 560, k3 * (1 - k4), 'Why rail at him?', '#FF9A8A', 40, true);
  sayBubble(MX[3] - 140, 560, k4, 'Not like those three!', M.gold2, 40);
  counterChip(silentCount(), 1, true);
};
DRAW.sc7 = (t, d) => { // all four prayers broken: wide, four smoking lamps, 0 / 4
  terrace(t, d, { cam: { zoom: lerp(1.0, 0.96, ease(t / d)), px: 0, py: 0, cy: 1050 }, men: () => menRow(t, { pose: [{ turn: -0.3 }, { turn: 0.4 }, { turn: -0.4 }, { hands: 0.4 }] }) });
  ctx.fillStyle = `rgba(2,4,10,${0.25 * seg(t, 0, 1)})`; ctx.fillRect(0, 0, W, H);
  bigText('0 / 4', W / 2, 330, 200, '#FF8A7A', kin('n6', 3, 0.15, 0.3));
};
DRAW.sc8 = (t, d) => { // one slip, three pointing fingers; "in essence"
  const u = lt('n7');
  terrace(t, d, { cam: { zoom: lerp(1.05, 1.1, ease(t / d)), px: 0, py: 0, cy: 1050 }, men: () => {
    menRow(t, { pose: [{ rim: '#9FD8FF' }, { turn: -1, point: -1, pk: 1, rim: '#FF8A6A' }, { turn: -1, point: -1, pk: 1, rim: '#FF8A6A' }, { turn: -0.6, point: -1, pk: 0.7, rim: '#FF8A6A' }] });
  } });
  const k1 = kin('n7', 1, 0.15, 0.4);
  if (k1 > 0) withT(MX[0], 700, back(k1), 0, () => { P(rr(-120, -40, 240, 80, 40), 'rgba(16,40,60,0.9)', '#9FD8FF', 3); txt('1 slip', 0, 3, 46, '#DFF3FF', 'Oswald', 700); });
  const k2 = kin('n7', 7, 0.1, 0.6);
  [[MX[1], MX[0]], [MX[2], MX[1]], [MX[3], MX[0]]].forEach(([a, b], i) => { const k = clamp(k2 * 3 - i); if (k <= 0) return; const y = 820 + i * 0; const xa = a - 30, xb = lerp(xa, b + 40, k);
    ctx.save(); ctx.strokeStyle = '#FF6A5A'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.shadowColor = '#FF4A3A'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(xa, y - i * 40); ctx.quadraticCurveTo((xa + xb) / 2, y - 90 - i * 40, xb, y - i * 40); ctx.stroke();
    if (k > 0.9) { P(poly([xb - 4, y - i * 40 - 18, xb - 4, y - i * 40 + 18, xb - 30, y - i * 40]), '#FF6A5A', null); } ctx.restore(); });
  chipAt('in essence', 300, kin('n7', 17, 0.2, 0.3) * (1 - seg(u, LINES.n7.dur - 0.1, LINES.n7.dur + 0.2)));
  bigText('FAULT-FINDERS', W / 2, 460, 104, '#FF8A7A', kin('n7', 22, 0.15, 0.3));
};
DRAW.sc9 = (t, d) => { // q2: lamp 1 relights in a brass mirror; quote card
  terrace(t, d, { cam: { zoom: lerp(1.3, 1.36, ease(t / d)), px: 140, py: 30, cy: 1150 }, men: () => menRow(t, { lit: [seg(t, 0.4, 1.6), 0, 0, 0] }) });
  ctx.fillStyle = 'rgba(2,4,10,0.5)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q2', 0, '"Oh, happy the soul that saw its own fault…"', ['— Masnavi, Book II (tr. Nicholson)'], ['happy', 'own', 'fault'], { cy: 640, size: 70 });
};
// ---- group chat on a phone
function phone(x, y, s, t, msgs, kAll) {
  withT(x, y, s, 0, () => {
    glow(0, 0, 700, '#3FA7A8', 0.18);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 50; P(rr(-300, -560, 600, 1120, 70), '#0B0D14', '#2A3140', 6); ctx.restore();
    P(rr(-270, -520, 540, 1040, 46), grad(-520, 520, '#10202A', '#0A1218'), null);
    P(rr(-270, -520, 540, 110, [46, 46, 0, 0]), '#14303A', null); P(circ(-200, -465, 30), '#2E8C8C', null); txt('Team', -150, -480, 38, '#E8FFFF', 'Montserrat', 800, 'left'); txt('7 members', -150, -440, 26, 'rgba(220,255,255,0.6)', 'Montserrat', 600, 'left');
    let yy = -370;
    msgs.forEach((m, i) => { const k = clamp(kAll[i]); if (k <= 0) return; const left = m.side < 0; ctx.font = '700 36px Montserrat'; const w = Math.min(420, ctx.measureText(m.text).width + 60); const h = 96;
      const x0 = left ? -250 : 250 - w; withT(0, (1 - easeOut(k)) * 40, 1, 0, () => alpha(k, () => {
        P(rr(x0, yy, w, h, 26), left ? '#1F2B36' : '#1E5A50', null);
        txt(m.name, x0 + 26, yy + 26, 24, m.col, 'Montserrat', 800, 'left'); txt(m.text, x0 + 26, yy + 64, 36, '#F4F8FA', 'Montserrat', 700, 'left');
        if (m.typo) { ctx.font = '700 36px Montserrat'; const pre = ctx.measureText(m.text.slice(0, m.typo[0])).width, ww = ctx.measureText(m.text.slice(m.typo[0], m.typo[1])).width; ctx.strokeStyle = '#FF5A4A'; ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q <= ww; q += 6) ctx.lineTo(x0 + 26 + pre + q, yy + 86 + Math.sin(q) * 3); ctx.stroke(); }
      })); yy += h + 26; });
  });
}
DRAW.sc10 = (t, d) => { // one typo, three corrections: four messages nobody needed
  const u = lt('n8');
  fullFill(grad(0, H, '#050A14', '#02040A')); starsT(t, 60, 600, 8); glow(W / 2, 900, 900, '#1E6F78', 0.2);
  const ks = [kin('n8', 4, 0.2, 0.3), kin('n8', 6, 0.1, 0.25), kin('n8', 7, 0.0, 0.25), kin('n8', 8, -0.15, 0.25)];
  const z = lerp(1.0, 1.06, ease(t / d));
  phone(W / 2, 1000, 1.22 * z, t, [
    { side: -1, name: 'Sam', col: '#FFB070', text: 'Meeting at 3pn', typo: [11, 14] },
    { side: 1, name: 'Aya', col: '#9FE0B0', text: '*pm' },
    { side: -1, name: 'Leo', col: '#9FD8FF', text: 'he means 3pm' },
    { side: 1, name: 'Mo', col: '#F6D27A', text: 'pm lol' },
  ], ks);
  const kc = kin('n8', 10, 0.1, 0.3);
  if (kc > 0) withT(W / 2, 1170, back(kc), 0, () => { P(rr(-330, -50, 660, 100, 50), 'rgba(60,10,10,0.92)', '#FF8A7A', 3); txt('4 messages nobody needed', 0, 3, 40, '#FFD6CF', 'Montserrat', 800); });
};
DRAW.sc11 = (t, d) => { // silence isn't weakness: a pile of speech bubbles; one figure sits apart with a calm lamp; moon + ney
  const u = lt('n9'); const kp = kin('n9', 7, 0.3, 0.8); const kr = kin('n9', 11, 0.2, 0.6);
  desert(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: lerp(20, -20, ease(t / d)), py: 0 }, mx: 760, my: 420, mr: 110, mid: [
    { z: 0.45, draw: () => {
      for (let i = 0; i < 9; i++) { const k = clamp(kp * 9 - i); if (k <= 0) continue; const bx = 250 + (i % 3) * 90 - (Math.floor(i / 3) % 2) * 45, by = 1240 - Math.floor(i / 3) * 95;
        withT(bx, by + (1 - k) * -120, 1, Math.sin(i * 2.3) * 0.15, () => alpha(k, () => { P(rr(-80, -42, 160, 84, 30), i % 2 ? '#3A2A34' : '#2A3440', 'rgba(255,255,255,0.25)', 2); for (let q = -1; q <= 1; q++) P(circ(q * 34, 0, 8), 'rgba(255,255,255,0.55)', null); })); }
      kneeler(780, 1330, 0.85, t, { rim: M.gold2, rimA: 0.85 }); oilLamp(760, 1400, 0.95, t, 1, -1);
      if (kr > 0) alpha(kr, () => ney(760, 760, 360, -0.25, 1, kr * (0.7 + 0.3 * Math.sin(t * 2))));
    } } ] });
  bigText("ISN'T WEAKNESS", W / 2, 300, 96, '#FFFFFF', seg(u, 0.1, 0.4) * (1 - kp));
  bigText('NOT JOINING THE PILE', W / 2, 300, 76, M.gold2, kp * (1 - kr));
};
DRAW.sc12 = (t, d) => { // q3: "I am silent." — Divan, Ode I
  desert(t, d, { cam: { zoom: lerp(1.08, 1.14, ease(t / d)), px: 0, py: 0 }, mx: 540, my: 520, mr: 140, near: () => { whirler(540, 1640, 0.7, t, t * 0.6); } });
  ctx.fillStyle = 'rgba(2,4,10,0.35)'; ctx.fillRect(0, 0, W, H);
  quoteCard2('q3', 0, '"I am silent."', ['— Divan of Shams of Tabriz, Ode I', '(tr. Nicholson)'], ['silent'], { cy: 760, size: 104, in: -0.15 });
};
DRAW.sc13 = (t, d) => { // action: count to ten, check your side, then tell them privately
  const u = lt('n10'); const kc = seg(u, wt('n10', 6) - 0.2, wt('n10', 9) + 0.2); const kchk = kin('n10', 10, 0.15, 0.35); const kp = kin('n10', 17, 0.2, 0.5);
  terrace(t, d, { mx: 860, my: 440, mr: 80, cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1050 }, men: () => {
    const sep = lerp(260, 70, kp); kneeler(W / 2 - sep, GY, 0.9, t, { turn: kp, rim: M.gold2 }); kneeler(W / 2 + sep, GY, 0.9, t, { turn: -kp, rim: R.teal2 });
    oilLamp(W / 2 - 30, GY + 60, 1, t, 1, -1);
  } });
  // ring timer 1..10
  const kr = seg(u, wt('n10', 6) - 0.3, wt('n10', 6)) * (1 - kp);
  if (kr > 0) alpha(kr, () => { const n = Math.min(10, 1 + Math.floor(seg(u, wt('n10', 6), wt('n10', 10)) * 10)); const cy = 640;
    ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(W / 2, cy, 170, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = M.gold2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(W / 2, cy, 170, -Math.PI / 2, -Math.PI / 2 + 6.283 * n / 10); ctx.stroke();
    txt(String(n), W / 2, cy + 8, 160, '#FFFFFF', 'Oswald', 700); });
  bigText('COUNT TO TEN', W / 2, 330, 104, '#FFFFFF', kc * (1 - kchk));
  bigText('CHECK YOUR SIDE', W / 2, 330, 96, M.gold2, kchk * (1 - kp));
  bigText('THEN... PRIVATELY', W / 2, 330, 96, '#FFFFFF', kp);
};
DRAW.sc14 = (t, d) => { // comment question: which of the four are you? numbers over the men
  const u = lt('n11');
  terrace(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1050 }, men: () => menRow(t, { lit: [0.6, 0.6, 0.6, 0.6], pose: [{ turn: -0.3 }, { turn: -0.7, point: -1, pk: 0.6 }, { turn: -0.6, point: -1, pk: 0.6 }, { hands: 0.6 }], num: seg(u, 0.4, 1.6) }) });
  bigText('WHICH ONE', W / 2, 330, 120, '#FFFFFF', seg(u, 0.05, 0.3));
  bigText('ARE YOU?', W / 2, 470, 130, M.gold2, seg(u, 0.2, 0.45));
  const kc = kin('n11', 6, 0.1, 0.35);
  if (kc > 0) withT(W / 2, 640, kc, 0, () => { const b = new Path2D(); b.roundRect(-150, -66, 300, 120, 30); b.moveTo(-30, 54); b.lineTo(-64, 100); b.lineTo(12, 54); P(b, '#F6F2E8', '#111', 4); txt('1 2 3 4 ?', 0, -4, 52, '#2A1206', 'Oswald', 700); });
};
DRAW.sc15 = (t, d) => { // end card: four lamps relit, whirler, Follow Awazzzz · MINDSET
  desert(t, d, { cam: { zoom: 1.04, px: 0, py: 0 }, mx: 540, my: 420, mr: 100, near: () => { MX.forEach((x, i) => oilLamp(x - 20, 1720, 1.1, t, seg(t, 0.1 + i * 0.15, 0.4 + i * 0.15), -1)); whirler(880, 1660, 0.55, t, t * 1.2); } });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const Lg = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (Lg && Lg.complete) ctx.drawImage(Lg, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('let silence do the work', W / 2, 1080, 54, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1200, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc15') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  terrace(t, 10, { cam: { zoom: 1.0, px: 0, py: 0, cy: 1050 }, mx: 540, my: 620, mr: 170, men: () => {
    MX.forEach((x, i) => { kneeler(x, GY + 120, 0.92, t, { rim: i === 3 ? M.gold2 : R.teal2, turn: [-0.3, -0.8, -0.7, 0.2][i] }); oilLamp(x - 20, GY + 200, 1, t, i === 0 ? 1 : 0, i === 0 ? -1 : 0.6 + i * 0.3); }); } });
  glow(W / 2, 520, 720, '#000', 0.5);
  withT(W / 2, 230, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('ONE RULE:', W / 2, 420, 150, '#FFFFFF', 1);
  bigText('SILENCE', W / 2, 600, 190, M.gold2, 1);
  bigText('four men, and only one slipped', W / 2, 760, 52, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
