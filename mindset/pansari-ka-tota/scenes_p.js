// ===== "The Parrot That Judged a Stranger" — Rumi's Voice (Masnavi Book I, the greengrocer and the parrot, tr. Nicholson 1926)
// Morning Short (dawn light). New for this episode: a dawn bazaar shop with shelves of rose-oil bottles and a bench, the
// green parrot (colour, reused rig) that spills the oil and goes bald, the bare-headed dervish in a coarse wool frock,
// a brass mirror-panel hook (the stranger turns into your own reflection), the projector cone (the parrot projects its own
// story onto a stranger's head), an open-plan office at sunrise with a label on a quiet teammate, two identical bottles
// lit from behind (same look, different story), sticky notes on a sunrise window, a crowd whose first-impression tags flip.
const PP = { rose: '#E8768A', rose2: '#F7B0A0', oil: '#F2B347', glass: 'rgba(210,235,240,0.18)', wall: '#2A1814', wall2: '#3E241A', wood: '#3A2214', wood2: '#5A3420', teal: '#3FA7A8', cream: '#F1E2C4', skin: '#E8B8A8', red: '#C0392B' };
function note(x, y, s, col, a = 1) { if (a <= 0) return; alpha(a, () => withT(x, y, s, 0, () => { P(ell(0, 0, 22, 16, -0.4), col, null); line(18, -4, 18, -90, col, 6); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(18, -90); ctx.quadraticCurveTo(52, -70, 44, -36); ctx.quadraticCurveTo(46, -64, 18, -66); ctx.fill(); })); }
function notesRise(t, x, y, n, col, k = 1, seed = 1, spread = 260) { for (let i = 0; i < n; i++) { const u = ((t * 0.35 + rnd(i + seed)) % 1); note(x + (rnd(i * 3 + seed) - 0.5) * spread + Math.sin(t * 2 + i) * 20, y - u * 420, 0.6 + rnd(i) * 0.4, col, k * Math.sin(u * Math.PI)); } }

// ---------- a glass bottle of rose oil; base centre (0,0). o.rot tip angle, o.level 0..1, o.col liquid
function bottle(x, y, s, o = {}) { withT(x, y, s, o.rot || 0, () => {
  const col = o.col || PP.rose, lv = o.level ?? 0.75;
  const b = new Path2D(); b.moveTo(-34, 0); b.quadraticCurveTo(-46, -60, -34, -110); b.quadraticCurveTo(-14, -130, -12, -160); b.lineTo(-12, -190); b.lineTo(12, -190); b.lineTo(12, -160); b.quadraticCurveTo(14, -130, 34, -110); b.quadraticCurveTo(46, -60, 34, 0); b.closePath();
  if (o.lit) glow(0, -70, 120, col, 0.45 * o.lit);
  P(b, PP.glass, 'rgba(255,240,230,0.45)', 3);
  ctx.save(); ctx.clip(b); const lg = ctx.createLinearGradient(0, -150, 0, 0); lg.addColorStop(0, col); lg.addColorStop(1, o.col2 || '#9A3A4A'); ctx.fillStyle = lg; ctx.fillRect(-60, -150 * lv, 120, 160); ctx.restore();
  line(-20, -100, -22, -20, 'rgba(255,255,255,0.55)', 4); P(rr(-15, -206, 30, 20, 4), '#6A3A1A', null);
}); }
// ---------- shelves with bottles inside the shop; o.tip(i) returns tip 0..1 for bottle i
function shelves(t, o = {}) {
  for (let r = 0; r < 3; r++) { const sy = 800 + r * 150; P(rr(170, sy, 740, 16, 3), PP.wood2, null); line(170, sy, 910, sy, 'rgba(255,200,140,0.35)', 2);
    for (let i = 0; i < 9; i++) { const id = r * 9 + i; const tp = o.tip ? o.tip(id) : 0; const cols = [PP.rose, PP.oil, '#C86A9A', PP.rose2];
      bottle(210 + i * 80 + rnd(id) * 10, sy - tp * 40, 0.42 + rnd(id + 3) * 0.12, { rot: tp * 1.4, col: cols[id % 4], level: lerp(0.4 + rnd(id) * 0.5, 0.1, tp), lit: 0.6 + 0.4 * Math.sin(t * 1.3 + id) }); } }
}
// ---------- the dervish: bare head (bald, with a shine), coarse wool frock, staff; feet at (x,y), facing f
function dervish(x, y, s, t, o = {}) {
  const f = o.f || 1, col = o.col || '#0A0706', rim = o.rim || '#FFC890', walk = o.walk ?? null;
  withT(x, y, s, 0, () => { ctx.scale(f, 1);
    const sw = walk != null ? Math.sin(walk) : 0;
    // staff
    line(96, -560, 120 + sw * 6, 0, '#140C08', 12); line(98, -560, 122 + sw * 6, 0, 'rgba(255,200,140,0.25)', 3);
    // frock: wide, to the ankles, with a rope belt
    const fr = new Path2D(); fr.moveTo(-58, -400); fr.bezierCurveTo(-96, -300, -118, -120, -130 + sw * 8, -6); fr.lineTo(126 + sw * 8, -6); fr.bezierCurveTo(112, -130, 92, -300, 58, -400); fr.quadraticCurveTo(0, -424, -58, -400); fr.closePath();
    P(fr, col, null);
    ctx.save(); ctx.clip(fr); alpha(0.35, () => { for (let i = 0; i < 90; i++) { const hx = -130 + rnd(i * 5) * 260, hy = -400 + rnd(i * 9) * 400; line(hx, hy, hx + 6, hy + 14, 'rgba(255,210,160,0.35)', 2); } }); ctx.restore();
    line(-70, -240, 70, -236, '#4A3020', 7);
    // arm to the staff
    ctx.strokeStyle = col; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(40, -370); ctx.quadraticCurveTo(80, -300, 100, -420); ctx.stroke();
    // neck + bare head
    P(rr(-16, -440, 32, 46, 8), col, null);
    P(ell(4, -486, 44, 50), col, null);
    // the shine on the bald head + rim
    glow(16, -516, 40 * (o.shine ?? 1), '#FFE6C8', 0.85 * (o.shine ?? 1)); P(ell(18, -518, 14, 7, -0.5), `rgba(255,245,230,${0.8 * (o.shine ?? 1)})`, null);
    ctx.save(); ctx.globalAlpha = o.rimA ?? 0.85; ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(7, -486, 44, 50, 0, -1.5, 1.3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, -398); ctx.bezierCurveTo(94, -300, 114, -130, 128, -8); ctx.stroke(); ctx.restore();
  });
}
// ---------- owner silhouette with one raised arm (k 0..1)
function owner(x, y, s, k, o = {}) { person(x, y, s, { col: '#090607', rim: o.rim || '#FFB070', rimA: 0.8, f: o.f || 1 });
  if (k > 0) withT(x, y, s, 0, () => { ctx.scale(o.f || 1, 1); ctx.strokeStyle = '#090607'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -330); ctx.quadraticCurveTo(lerp(100, 120, k), lerp(-260, -470, k), lerp(110, 170, k), lerp(-180, -560, k)); ctx.stroke(); P(circ(lerp(110, 170, k), lerp(-180, -560, k), 24), '#090607', null); }); }

// ---------- the bazaar shop at dawn
function shopSet(t, d, o = {}) {
  const cam = o.cam || camAt(t, d, 1.0, 1.07, 20), dawn = o.dawn ?? 1;
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 860, sy: 470, k: 0.8, sr: 0.7 }); } },
    { z: 0.1, haze: 0.04, draw: () => { // far flat roofs, arches, palms
      ctx.fillStyle = '#1A1020'; for (let i = 0; i < 9; i++) { const bx = -80 + i * 140, bh = 120 + rnd(i + 2) * 160; ctx.fillRect(bx, 560 - bh, 130, bh + 40); if (rnd(i) > 0.5) { const a = new Path2D(); a.moveTo(bx + 40, 600); a.lineTo(bx + 40, 540 - bh * 0.3); a.arc(bx + 65, 540 - bh * 0.3, 25, Math.PI, 0); a.lineTo(bx + 90, 600); P(a, 'rgba(255,170,110,0.25)', null); } }
      [[120, 560], [980, 540]].forEach(([px, py], i) => { line(px, py, px + 10, py - 200, '#140C14', 10); for (let k = 0; k < 6; k++) { const a = -2.6 + k * 0.45 + Math.sin(t + k) * 0.03; ctx.strokeStyle = '#140C14'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(px + 10, py - 200); ctx.quadraticCurveTo(px + 10 + Math.cos(a) * 60, py - 200 + Math.sin(a) * 60 - 20, px + 10 + Math.cos(a) * 110, py - 200 + Math.sin(a) * 110 + 20); ctx.stroke(); } });
    } },
    { z: 0.3, draw: () => { // facade, awning, interior, shelves, bench
      P(rr(40, 520, 1000, 1200, 0), grad(520, 1700, lerpC('#1A0E0C', PP.wall2, dawn), '#0C0606'), null);
      P(rr(130, 640, 820, 620, 6), grad(640, 1260, '#1A0C08', '#2A140C'), null);
      glow(540, 900, 520, '#FFB070', 0.35); beam(860, 560, 80, 520, 1250, 500, '255,190,130', 0.12 * dawn);
      shelves(t, { tip: o.tip });
      // awning (teal + cream stripes)
      const aw = new Path2D(); aw.moveTo(90, 650); aw.lineTo(990, 650); aw.lineTo(950, 560); aw.lineTo(130, 560); aw.closePath(); P(aw, PP.teal, null);
      for (let i = 0; i < 11; i++) P(poly([130 + i * 76, 560, 168 + i * 76, 560, 170 + i * 78, 650, 132 + i * 78, 650]), 'rgba(241,226,196,0.85)', null);
      for (let i = 0; i < 12; i++) P(ell(110 + i * 78, 652, 38, 16), i % 2 ? PP.teal : PP.cream, null);
      // the bench (counter) the parrot sits on
      P(rr(110, 1180, 860, 44, 6), PP.wood2, null); line(110, 1182, 970, 1182, 'rgba(255,210,160,0.5)', 3);
      P(rr(140, 1224, 800, 400, 0), grad(1224, 1620, PP.wood, '#120A06'), null);
      for (let i = 0; i < 5; i++) P(rr(170 + i * 156, 1260, 120, 300, 8), null, 'rgba(255,190,130,0.18)', 3);
      o.spill && o.spill();
    } },
    { z: 0.42, draw: () => { ctx.fillStyle = grad(1620, H + 200, '#20120C', '#070404'); ctx.fillRect(-300, 1620, W + 600, 600);
      alpha(0.3, () => { for (let r = 0; r < 6; r++) for (let i = 0; i < 12; i++) P(rr(-60 + i * 100 + (r % 2) * 50, 1640 + r * r * 14, 90, 10 + r * 3, 4), 'rgba(255,190,130,0.18)', null); }); } },
    ...(o.mid || []),
    { z: 1.05, blur: 6, draw: () => { // hanging beads + lamp in the foreground
      for (let i = 0; i < 7; i++) { const bx = -20 + i * 26; for (let k = 0; k < 14; k++) P(circ(bx + Math.sin(t + i + k * 0.3) * 4, 40 + k * 34, 9), k % 3 ? '#5A2A1A' : '#D89A4A', null); }
      lantern(990, 260, 0.9, t, 300); o.fg && o.fg(); } },
  ], cam);
  dust(t, 45, [80, 560, 920, 900], '255,210,160', 3);
}
function parrotOnBench(t, o = {}) { parrot(o.x ?? 640, 1182, o.s ?? 1.25, t, { bald: o.bald, open: o.open, rimA: 0.6, rim: '#FFD8A0', f: o.f || 1, rot: o.rot || 0 }); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK — myth/truth: the stranger in the brass mirror-panel becomes your own reflection
  const u = lt('h1'); const km = kin('h1', 7, 0.2, 0.9);
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 560, k: 0.9, sr: 0.8 }); } },
    { z: 0.2, draw: () => { // wall with the arched brass mirror
      ctx.fillStyle = grad(700, H, '#24140F', '#0A0505'); ctx.fillRect(-300, 700, W + 600, H);
      const mx = 540, my = 1180, mw = 520, mh = 860; const a = new Path2D(); a.moveTo(mx - mw / 2, my + mh / 2); a.lineTo(mx - mw / 2, my - mh / 2 + mw / 2); a.arc(mx, my - mh / 2 + mw / 2, mw / 2, Math.PI, 0); a.lineTo(mx + mw / 2, my + mh / 2); a.closePath();
      ctx.save(); ctx.clip(a); fullFill(grad(my - mh / 2, my + mh / 2, '#3A2A2A', '#120A0A')); glow(mx, my - 100, 420, '#FFB070', 0.35);
      // the "other" person (teal rim, different) fades into your reflection (gold rim, mirrored)
      alpha(1 - km, () => person(mx + 30, my + 400, 1.25, { col: '#0A0A10', rim: PP.teal, rimA: 0.9, hair: true }));
      alpha(km, () => person(mx, my + 400, 1.25, { col: '#0A0707', rim: M.gold2, rimA: 0.95, f: -1 }));
      for (let i = 0; i < 4; i++) { const sx = mx - 300 + ((t * 120 + i * 260) % 700); alpha(0.12 + 0.2 * km, () => P(poly([sx, my - mh / 2, sx + 60, my - mh / 2, sx - 140, my + mh / 2, sx - 200, my + mh / 2]), 'rgba(255,240,220,0.5)', null)); }
      ctx.restore(); P(a, null, '#C9962E', 18); P(a, null, '#F6D27A', 4);
    } },
    { z: 0.7, draw: () => { person(540, 2200, 1.9, { col: '#040203', rim: M.gold2, rimA: 0.8 }); } },
  ], cam);
  dust(t, 40, [100, 500, 880, 900], '255,210,160', 2);
  const k1 = seg(u, 0, 0.15) * (1 - kin('h1', 6, 0.15, 0.2));
  bigText('MYTH:', W / 2, 270, 64, '#FF8A7A', k1, 'Oswald', 700); bigText('YOU READ PEOPLE', W / 2, 360, 84, '#FFFFFF', k1);
  const k2 = kin('h1', 6, 0.05, 0.2);
  bigText('TRUTH:', W / 2, 270, 64, M.gold2, k2, 'Oswald', 700); bigText('YOU READ YOURSELF', W / 2, 360, 82, M.gold2, kin('h1', 9, 0.1, 0.25));
};
DRAW.sc2 = (t, d) => { // the sweet-voiced green parrot that watches over the shop
  const u = lt('n2');
  shopSet(t, d, { cam: { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-20, 10, ease(t / d)), py: 0, cy: 1100 }, mid: [
    { z: 0.5, draw: () => { parrotOnBench(t, { open: 0.5 + 0.5 * Math.sin(t * 9) * seg(u, wt('n2', 7) - 0.1, wt('n2', 9)) }); notesRise(t, 700, 960, 5, M.gold2, seg(u, wt('n2', 6), wt('n2', 9) + 0.4), 4, 200);
      person(250, 1900, 1.0, { col: '#080506', rim: '#FFC890', rimA: 0.6 }); } }] });
  chipAt('Rumi · Masnavi, Book I', 300, seg(u, 0.05, 0.35) * (1 - seg(u, d - 0.6, d - 0.3)), PP.teal);
};
DRAW.sc3 = (t, d) => { // it flaps off, spills the rose oil; the owner's blow; bald and silent
  const u = lt('n3');
  const kf = seg(u, wt('n3', 3) - 0.1, wt('n3', 8)); const kb = seg(u, wt('n3', 8) - 0.2, wt('n3', 12)); const kback = seg(u, wt('n3', 12), wt('n3', 14));
  const ko = seg(u, wt('n3', 14) - 0.3, wt('n3', 16) - 0.1); const ks = kin('n3', 16, 0.05, 0.25); const hitT = wt('n3', 17);
  const bald = u > hitT; const ksil = kin('n3', 25, 0.1, 0.4);
  shopSet(t, d, { cam: { zoom: lerp(1.02, 1.12, ease(t / d)), px: 0, py: 0, cy: 1050 }, tip: i => (i >= 10 && i <= 13 ? clamp(kb * 1.6 - (i - 10) * 0.2) : 0),
    spill: () => { if (kb <= 0) return; for (let i = 0; i < 4; i++) { const sx = 330 + i * 80; const len = clamp(kb * 1.5 - i * 0.15) * (1220 - 950);
        ctx.save(); ctx.shadowColor = PP.oil; ctx.shadowBlur = 20; line(sx + 20, 955, sx + 26 + Math.sin(t * 6 + i) * 3, 955 + len, 'rgba(242,179,71,0.85)', 8); ctx.restore(); }
      alpha(kb, () => { P(ell(470, 1196, 260 * kb, 14), 'rgba(242,179,71,0.7)', null); glow(470, 1196, 240, PP.oil, 0.35 * kb); }); },
    mid: [{ z: 0.5, draw: () => {
      // parrot: perch -> flight up to the shelf -> back to the bench
      if (kf > 0 && kback < 1) { const fx = lerp(640, 470, Math.sin(kf * Math.PI / 2)), fy = lerp(1100, 900, Math.sin(kf * Math.PI / 2)); const bx = lerp(fx, 640, kback), by = lerp(fy, 1182, kback);
        parrot(bx, by, 1.1, t, { pose: 'fly', rimA: 0.6, rim: '#FFD8A0', f: kback > 0 ? 1 : -1 }); }
      else parrotOnBench(t, { bald, rot: ksil * 0.25 });
      if (ko > 0) owner(lerp(-120, 300, ease(ko)), 1900, 1.25, ks * (1 - seg(u, hitT + 0.3, hitT + 0.8)));
      if (bald) for (let i = 0; i < 7; i++) { const fu = clamp((u - hitT) / 2.6); feather(640 + Math.sin(i * 2.3 + t * 2) * 90 + (i - 3) * 30, 1000 + fu * (220 + rnd(i) * 120), 0.9, t * 2 + i, i % 2 ? T_.green : T_.lime); }
    } }] });
  if (u > hitT - 0.05 && u < hitT + 0.25) { ctx.fillStyle = `rgba(255,240,220,${0.45 * (1 - (u - hitT + 0.05) / 0.3)})`; ctx.fillRect(0, 0, W, H); }
  bigText('SPILLED', W / 2, 330, 110, PP.oil, kin('n3', 10, 0.1, 0.25) * (1 - seg(u, wt('n3', 14) - 0.3, wt('n3', 14))));
  bigText('BALD…', W / 2, 300, 110, '#FFFFFF', kin('n3', 23, 0.1, 0.25));
  bigText('…AND SILENT', W / 2, 420, 84, M.gold2, ksil);
};
DRAW.sc4 = (t, d) => { // three days: sun and moon cross the doorway; the owner tries everything
  const u = lt('n4'); const day = Math.min(3, 1 + Math.floor(clamp(u / (wt('n4', 5) + 0.01)) * 3)); const kt = seg(u, wt('n4', 9) - 0.1, wt('n4', 11) + 0.6);
  shopSet(t, d, { cam: { zoom: lerp(1.06, 1.12, ease(t / d)), px: 0, py: 0, cy: 1150 }, mid: [
    { z: 0.5, draw: () => { parrotOnBench(t, { bald: true, rot: 0.25, x: 700 });
      // empty speech bubble: "..."
      withT(830, 900, 1, 0, () => alpha(0.85, () => { const b = new Path2D(); b.roundRect(-90, -56, 180, 104, 40); b.moveTo(-40, 44); b.lineTo(-70, 80); b.lineTo(-10, 44); P(b, 'rgba(20,12,8,0.8)', 'rgba(255,230,200,0.6)', 3); for (let i = -1; i <= 1; i++) P(circ(i * 40, -4, 10), `rgba(255,230,200,${0.3 + 0.5 * (Math.floor(t * 3) % 3 === i + 1)})`, null); }));
      // presents appear on the bench: a hand mirror, a pomegranate, a bell
      const items = [(x) => { P(circ(x, 1140, 34), '#C9962E', null); P(circ(x, 1140, 26), 'rgba(200,230,255,0.7)', null); line(x, 1174, x, 1180, '#C9962E', 10); },
        (x) => { P(circ(x, 1146, 32), '#B8323A', null); P(poly([x - 8, 1114, x + 8, 1114, x + 12, 1100, x - 12, 1100]), '#7A1A20', null); glow(x - 10, 1136, 20, '#FFF', 0.4); },
        (x) => { const b = new Path2D(); b.moveTo(x - 30, 1178); b.quadraticCurveTo(x - 28, 1110, x, 1108); b.quadraticCurveTo(x + 28, 1110, x + 30, 1178); b.closePath(); P(b, '#E2B04A', null); P(circ(x, 1100, 8), '#E2B04A', null); }];
      items.forEach((f, i) => { const k = clamp(kt * 3 - i); if (k > 0) withT(0, (1 - back(k)) * -60, 1, 0, () => alpha(clamp(k * 2), () => f(260 + i * 120))); });
      person(380, 1900, 1.15, { col: '#090607', rim: '#FFB070', rimA: 0.7, sit: false });
    } }],
    fg: () => { const a = u * 2.2; const sx = 540 + Math.cos(Math.PI + a) * 700, sy = 700 + Math.sin(Math.PI + a) * -360; glow(sx, sy, 160, (Math.floor(a / Math.PI) % 2) ? '#9FC4FF' : '#FFD48A', 0.5); } });
  const k0 = seg(u, 0, 0.2) * (1 - seg(u, wt('n4', 5) - 0.1, wt('n4', 5) + 0.2));
  bigText(`DAY ${day}`, W / 2, 330, 120, '#FFFFFF', k0, 'Oswald', 700);
  bigText('NOT A WORD', W / 2, 460, 70, M.gold2, kin('n4', 2, 0.1, 0.2) * (1 - seg(u, wt('n4', 5) - 0.1, wt('n4', 5) + 0.2)));
  bigText('HE REGRETS IT', W / 2, 330, 86, '#FFFFFF', kin('n4', 7, 0.15, 0.25));
};
DRAW.sc5 = (t, d) => { // the street: a bald dervish in a rough wool frock walks past; the parrot screeches
  const u = lt('n5'); const kw = seg(u, 0, wt('n5', 11)); const ksc = kin('n5', 14, 0.15, 0.3); const ksh = kin('n5', 2, 0.1, 0.5);
  const shake = ksc > 0 ? Math.sin(t * 60) * 6 * (1 - seg(u, wt('n5', 14) + 0.6, wt('n5', 14) + 1.2)) : 0;
  shopSet(t, d, { cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: shake, py: 0, cy: 1300 }, mid: [
    { z: 0.5, draw: () => { parrotOnBench(t, { bald: true, x: 760, s: 1.15, f: -1, open: ksc * (0.6 + 0.4 * Math.sin(t * 30)) });
      if (ksc > 0) for (let i = 0; i < 3; i++) { const r = ((t * 1.6 + i / 3) % 1); alpha((1 - r) * ksc, () => { ctx.strokeStyle = PP.oil; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(700, 1000, 60 + r * 220, Math.PI * 0.75, Math.PI * 1.25); ctx.stroke(); }); } } },
    { z: 0.68, draw: () => { dervish(lerp(-160, 360, ease(kw)), 1880, 1.6, t, { walk: t * 4 * (1 - seg(u, wt('n5', 11), wt('n5', 12))), shine: 0.4 + 0.6 * ksh, rim: '#FFC890' }); } }] });
};
DRAW.sc6 = (t, d) => { // QUOTE CARD 1 — the parrot's own words
  const u = lt('q1');
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1300 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#2A140E', '#080404')); glow(W / 2, 1500, 800, '#FF9A4A', 0.35); } },
    { z: 0.3, draw: () => { shelves(t); } },
    { z: 0.6, draw: () => { parrot(330, 1820, 2.3, t, { bald: true, open: 0.6 + 0.4 * Math.sin(t * 22), rimA: 0.7, rim: '#FFD8A0' });
      for (let i = 0; i < 3; i++) { const r = ((t * 1.4 + i / 3) % 1); alpha((1 - r) * 0.8, () => { ctx.strokeStyle = PP.oil; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(480, 1480, 80 + r * 260, -0.5, 0.5); ctx.stroke(); }); }
      dervish(820, 2150, 1.45, t, { f: -1, shine: 1 }); } },
  ], cam);
  quoteCard2('q1', 0, 'How were you mixed up with the bald, O baldpate? Did you, then, spill oil from the bottle?', ['— Masnavi, Book I, v. 261 (tr. Nicholson)'], ['bald', 'baldpate', 'spill', 'oil'], { size: 62, cy: 700, in: -0.2 });
};
DRAW.sc7 = (t, d) => { // the people nearby laugh — at the parrot; the dervish walks on, calm
  const u = lt('n6'); const kl = seg(u, wt('n6', 3) - 0.2, wt('n6', 3) + 0.2); const kw = kin('n6', 8, 0.1, 0.3);
  shopSet(t, d, { cam: { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1200 }, mid: [
    { z: 0.5, draw: () => { parrotOnBench(t, { bald: true, x: 680, open: 0.3 * Math.sin(t * 8) }); glow(680, 1060, 200, M.gold, 0.3 * kl);
      // the dervish, small, walking away to the left with his back to us
      dervish(lerp(240, 60, ease(u / d)), 1720, 0.62, t, { f: -1, walk: t * 4, shine: 0.6, rimA: 0.5 }); } },
    { z: 0.7, draw: () => { // bystanders, pointing at the PARROT, shaking with laughter
      [[170, 1960, 1.05, 1], [420, 2010, 1.15, 1], [930, 1990, 1.1, -1]].forEach(([x, y, s, f], i) => { const sh = Math.sin(t * 18 + i) * 6 * kl; person(x, y + sh, s, { col: '#060405', rim: '#FFB070', rimA: 0.65, f, hair: i === 1 });
        if (kl > 0) withT(x, y + sh, s, 0, () => { ctx.scale(f, 1); ctx.strokeStyle = '#060405'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -330); ctx.lineTo(lerp(70, 190, kl), lerp(-200, -470, kl)); ctx.stroke(); }); });
      [[190, 1060], [420, 960], [900, 1080]].forEach(([x, y], i) => sayBubble(x, y + Math.sin(t * 6 + i) * 8, seg(u, wt('n6', 3) - 0.2 + i * 0.12, wt('n6', 3) + 0.2 + i * 0.12) * (1 - kw), 'ha!', M.gold2, 52)); } }] });
  bigText('WHY?', W / 2, 340, 150, M.gold2, kw);
};
DRAW.sc8 = (t, d) => { // QUOTE CARD 2 — it deemed him to be like itself: a bald head mirrors a bald head
  const u = lt('q2'); const km = seg(u, wordT('q2', 8) - 0.3, wordT('q2', 10));
  const cam = { zoom: lerp(1.0, 1.07, ease(t / d)), px: 0, py: 0, cy: 1300 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#1E1420', '#060406')); glow(540, 1500, 800, '#FFB070', 0.3); } },
    { z: 0.5, draw: () => { dervish(720, 2300, 1.9, t, { f: -1, shine: 0.6 + 0.4 * km });
      // the parrot's reflection on the bald head
      alpha(km, () => withT(720 - 30, 2300 - 1.9 * 520, 0.55, 0, () => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 6.283); ctx.clip(); glow(0, 0, 90, '#FFE6C8', 0.6); parrot(0, 110, 0.6, t, { bald: true, rimA: 0.5 }); ctx.restore(); }));
      parrot(230, 1900, 1.9, t, { bald: true, rimA: 0.7, rim: '#FFD8A0' }); } },
  ], cam);
  quoteCard2('q2', 0, 'it deemed the wearer of the frock to be like itself.', ['— Masnavi, Book I, v. 262 (tr. Nicholson)'], ['like', 'itself'], { size: 72, cy: 700, in: -0.2 });
};
DRAW.sc9 = (t, d) => { // our take: not stupid, hurt — it projects its own story onto a stranger's head
  const u = lt('n7'); const kp = seg(u, wt('n7', 10) - 0.2, wt('n7', 15));
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1100 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#2A1612', '#060304')); glow(300, 900, 600, '#5A2A2A', 0.5); glow(800, 1000, 520, '#FFB070', 0.35); P(rr(-100, 1650, W + 200, 600, 0), '#120A08', null); } },
    { z: 0.4, draw: () => {
      const ex = 330, ey = 912, hx = 795, hy = 1067; // parrot eye -> stranger's head
      if (kp > 0) { const g = ctx.createLinearGradient(ex, ey, hx, hy); g.addColorStop(0, `rgba(255,214,150,${0.55 * kp})`); g.addColorStop(1, `rgba(255,214,150,${0.15 * kp})`); P(poly([ex, ey - 10, hx - 20, hy - 170, hx - 20, hy + 150, ex, ey + 10]), g, null); }
      dervish(800, 1650, 1.2, t, { f: -1, shine: 0.5, rimA: 0.95 });
      // the projected mini-story on the head: a tipping bottle, a raised hand, a falling feather
      if (kp > 0) alpha(kp, () => withT(hx, hy, 1, 0, () => { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 70, 80, 0, 0, 6.283); ctx.clip(); fullFill('rgba(60,30,20,0.4)');
        const ph = (t * 0.8) % 3; if (ph < 1) bottle(0, 50, 0.5, { rot: ph * 1.2, col: PP.rose }); else if (ph < 2) { ctx.strokeStyle = '#FFD8A0'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, 60); ctx.lineTo(10, -30 - (ph - 1) * 20); ctx.stroke(); } else feather(0, -30 + (ph - 2) * 60, 1, t * 3, T_.green); ctx.restore(); }));
      parrot(250, 1180, 1.6, t, { bald: true, rimA: 0.75, rim: '#FFD8A0' }); } },
  ], cam);
  dust(t, 30, [100, 600, 880, 800], '255,210,160', 4);
  bigText('NOT STUPID', W / 2, 330, 104, '#FFFFFF', kin('n7', 5, 0.1, 0.25) * (1 - seg(u, wt('n7', 9) - 0.35, wt('n7', 9) - 0.1)));
  bigText('HURT', W / 2, 330, 140, '#FF7A6A', kin('n7', 9, 0.1, 0.25) * (1 - seg(u, wt('n7', 13) - 0.3, wt('n7', 13))));
  bigText('ITS OWN STORY', W / 2, 330, 96, M.gold2, kin('n7', 13, 0.1, 0.25));
};
DRAW.sc10 = (t, d) => { // today: a quiet teammate gets a label — your own reason, projected
  const u = lt('n8'); const kq = kin('n8', 8, 0.2, 0.5); const kl = kin('n8', 13, 0.1, 0.4); const km = seg(u, wt('n8', 16) - 0.2, wt('n8', 18) + 0.4);
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: lerp(-10, 10, ease(t / d)), py: 0, cy: 1100 };
  layers([
    { z: 0.03, draw: () => { const g = ctx.createLinearGradient(0, 150, 0, 1150); g.addColorStop(0, '#1C1A34'); g.addColorStop(0.7, '#D07848'); g.addColorStop(1, '#F6C27A'); fullFill('#06060A'); ctx.fillStyle = g; ctx.fillRect(-100, 150, W + 200, 1000); glow(820, 1060, 380, '#FFE0A0', 0.7);
      ctx.fillStyle = '#120E18'; for (let i = 0; i < 14; i++) { const x = -40 + i * 82, h = 120 + rnd(i + 11) * 330; ctx.fillRect(x, 1150 - h, 72, h); } } },
    { z: 0.15, draw: () => { ctx.fillStyle = '#08080C'; ctx.fillRect(-100, 150, W + 200, 36); ctx.fillRect(-100, 1150, W + 200, 30); for (let i = 0; i < 4; i++) ctx.fillRect(250 + i * 300, 150, 18, 1020); } },
    { z: 0.35, draw: () => { // her desk on the right, laptop glow, a mug
      P(rr(480, 1330, 560, 30, 4), '#2A2026', null); P(rr(500, 1360, 520, 300, 0), '#141016', null);
      glow(780, 1100, 260, '#FFD8A0', 0.45); person(780, 1336, 1.05, { col: '#0A0810', rim: '#CFE0FF', rimA: 0.95, sit: true, hair: true });
      withT(590, 1330, 1, 0, () => { P(rr(-90, -120, 180, 112, 6), '#1A1E28', null); glow(0, -60, 160, '#9AC0FF', 0.35); P(poly([-110, 0, 110, 0, 100, -10, -100, -10]), '#2A2E36', null); });
      if (kl > 0) withT(800, 1010, back(kl), 0.08, () => { P(rr(-110, -50, 220, 100, 6), '#FFD84A', null); txt('ANGRY?', 0, 4, 50, '#7A1A10', 'Kalam', 700); });
    } },
    { z: 0.7, draw: () => { // you, from behind, bottom left; your thought bubble
      bust(250, 2000, 2.2, { col: '#040306', rim: M.gold2, rimA: 0.8 });
      if (km > 0) withT(300, 780, back(km), 0, () => { const b = new Path2D(); b.ellipse(0, 0, 200, 150, 0, 0, 6.283); P(b, 'rgba(14,10,12,0.9)', M.gold2, 4); [[60, 190, 28], [20, 250, 16]].forEach(([x, y, r]) => P(circ(x, y, r), 'rgba(14,10,12,0.9)', M.gold2, 3));
        ctx.save(); ctx.clip(b); bust(0, 170, 1.2, { col: '#0A0608', rim: '#FF7A6A', rimA: 0.9 }); for (let i = 0; i < 5; i++) { ctx.strokeStyle = '#FF6A5A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(10 + Math.sin(t * 5 + i) * 40, -90 + Math.cos(t * 4 + i) * 14, 24 + i * 6, 0, 4); ctx.stroke(); } ctx.restore();
        txt('YOU, WHEN YOU GO QUIET', 0, -190, 34, M.gold2, 'Oswald', 700); });
    } },
  ], cam);
  dust(t, 30, [100, 500, 880, 800], '255,220,180', 6);
  bigText('QUIET…', W / 2, 330, 110, '#FFFFFF', kq * (1 - kl));
  bigText('ANGRY WITH ME?', W / 2, 330, 90, '#FF7A6A', kl * (1 - km));
};
DRAW.sc11 = (t, d) => { // same look, different story: two identical bottles; the light reveals what's inside
  const u = lt('n9'); const kr = kin('n9', 2, 0.15, 0.7);
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.03, draw: () => { fullFill(grad(0, H, '#140E10', '#040304')); glow(540, 1000, 700, '#FFB070', 0.25 + 0.2 * kr); } },
    { z: 0.4, draw: () => { P(rr(80, 1250, 920, 30, 6), PP.wood2, null); line(80, 1252, 1000, 1252, 'rgba(255,210,160,0.5)', 3);
      [[330, PP.oil, '#B86A1A'], [750, '#7FD6E0', '#2A7A8A']].forEach(([x, c1, c2], i) => {
        glow(x, 1000, 300, c1, 0.4 * kr); withT(x, 1250, 2.5, 0, () => { alpha(1 - kr, () => bottle(0, 0, 1, { col: '#1A1214', col2: '#0A0708', level: 0.75 })); alpha(kr, () => bottle(0, 0, 1, { col: c1, col2: c2, level: 0.75, lit: 1 })); });
        if (kr > 0) for (let k = 0; k < 6; k++) { const yy = 1220 - ((t * 60 + k * 50) % 280); alpha(kr * 0.8, () => P(circ(x - 30 + rnd(k + i * 9) * 60, yy, 5), i ? 'rgba(230,255,255,0.8)' : 'rgba(255,220,180,0.8)', null)); } }); } },
  ], cam);
  bigText('SAME LOOK…', W / 2, 330, 104, '#FFFFFF', seg(u, 0, 0.2));
  bigText('…DIFFERENT STORY', W / 2, 450, 88, M.gold2, kr);
};
DRAW.sc12 = (t, d) => { // action: sticky notes on a sunrise window — the label, then one fact that doesn't fit
  const u = lt('n10'); const k1 = seg(u, wt('n10', 8) - 0.1, wt('n10', 10) + 0.5); const k2 = seg(u, wt('n10', 11) - 0.1, wt('n10', 16) + 0.4); const kx = kin('n10', 15, 0.1, 0.5);
  const cam = { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 1150, k: 1, sr: 1.1 }); ctx.fillStyle = '#120A10'; for (let i = 0; i < 12; i++) { const x = -40 + i * 100, h = 60 + rnd(i + 21) * 200; ctx.fillRect(x, 1250 - h, 90, h + 600); } } },
    { z: 0.12, draw: () => { ctx.fillStyle = '#0A0608'; ctx.fillRect(-100, 140, W + 200, 40); ctx.fillRect(-100, 1500, W + 200, 600); ctx.fillRect(520, 140, 30, 1400); P(rr(-100, 1480, W + 200, 30, 0), '#2A1A12', null); } },
    { z: 0.35, draw: () => {
      const note2 = (x, y, rot, col, k, l1, l2, kw) => { if (k <= 0) return; withT(x, y + (1 - back(clamp(k * 3))) * 40, 1, rot, () => alpha(clamp(k * 3), () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; P(rr(-210, -170, 420, 340, 6), col, null); ctx.restore();
        txt(l1, -180, -100, 44, '#3A2A10', 'Kalam', 700, 'left'); ctx.save(); ctx.beginPath(); ctx.rect(-190, -40, 380 * clamp(kw), 160); ctx.clip(); txt(l2, -180, 20, 54, '#1A2A4A', 'Kalam', 700, 'left'); ctx.restore(); })); };
      note2(300, 780, -0.06, '#FFD84A', k1, 'THE LABEL:', '"lazy"', clamp(k1 * 1.8 - 0.4));
      note2(760, 1090, 0.05, '#9FE0B0', k2, 'ONE FACT:', 'covered my shift', clamp(k2 * 1.6 - 0.3));
      if (kx > 0) withT(300, 780, 1, -0.06, () => alpha(kx, () => { ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-170, 30 + 0); ctx.lineTo(-170 + 300 * kx, 10); ctx.stroke(); txt('?', 170, 20, 80, '#C0392B', 'Kalam', 700); }));
      withT(860, 1420, 1, -0.5, () => { P(rr(-12, -150, 24, 230, 8), '#1A1A22', null); P(poly([-12, 80, 12, 80, 0, 116]), '#C8A060', null); });
    } },
  ], cam);
  dust(t, 30, [100, 400, 880, 900], '255,220,170', 11);
  bigText('THIS MORNING', W / 2, 330, 96, '#FFFFFF', seg(u, 0, 0.2) * (1 - kin('n10', 11, 0.15, 0.2)));
  bigText('ONE FACT THAT DOESN\'T FIT', W / 2, 330, 64, M.gold2, kin('n10', 11, 0.15, 0.25));
};
DRAW.sc13 = (t, d) => { // comment question: first-impression tags over a crowd flip to "?"
  const u = lt('n11'); const kf = kin('n11', 7, 0.2, 0.6); const kc = kin('n11', 8, 0.05, 0.35);
  const cam = { zoom: lerp(1.02, 1.1, ease(t / d)), px: 0, py: 0, cy: 1000 };
  const tags = ['rude', 'cold', 'show-off', 'boring', 'fake'];
  layers([
    { z: 0.02, draw: () => { dawnSky(t + 4, { sx: 540, sy: 900, k: 0.7, sr: 0.8 }); } },
    { z: 0.2, haze: 0.05, draw: () => { ctx.fillStyle = grad(1100, H, '#1A0E0C', '#050304'); ctx.fillRect(-300, 1150, W + 600, H); } },
    { z: 0.5, draw: () => { [[130, 1680, 0.95, 1], [340, 1640, 0.9, 1], [560, 1690, 1.0, -1], [770, 1640, 0.9, -1], [960, 1690, 0.95, -1]].forEach(([x, y, s, f], i) => {
      person(x, y, s, { col: '#060406', rim: i % 2 ? PP.teal : '#FFB070', rimA: 0.6, f, hair: i % 2 === 0 });
      const ty = y - 560 * s - 60 + Math.sin(t * 2 + i) * 6; const k = seg(u, 0.15 + i * 0.18, 0.45 + i * 0.18); if (k <= 0) return;
      withT(x, ty, back(k), Math.sin(i) * 0.08, () => { const fl = Math.cos(Math.PI * clamp(kf * 1.4 - i * 0.08)); ctx.scale(1, Math.abs(fl) < 0.05 ? 0.05 : Math.abs(fl));
        const s2 = fl > 0 ? tags[i] : '?'; ctx.font = '700 40px Kalam'; const w = Math.max(90, ctx.measureText(s2).width + 40); P(rr(-w / 2, -34, w, 68, 10), fl > 0 ? '#F1E2C4' : M.gold2, '#3A2A1A', 3); txt(s2, 0, 2, fl > 0 ? 40 : 52, fl > 0 ? '#5A2A1A' : '#2A1206', 'Kalam', 700); }); }); } },
  ], cam);
  bigText('FIRST IMPRESSION', W / 2, 330, 90, '#FFFFFF', seg(u, 0, 0.2) * (1 - kf));
  bigText('TOTALLY WRONG?', W / 2, 330, 96, M.gold2, kf);
  if (kc > 0) withT(W / 2, 560, kc, 0, () => { const b = new Path2D(); b.roundRect(-120, -76, 240, 140, 32); b.moveTo(-30, 64); b.lineTo(-64, 112); b.lineTo(12, 64); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 52, -6, 14), '#222', null); });
};
DRAW.sc14 = (t, d) => { // end card: the parrot, feathers back, flies across the sunrise
  dawnSky(t, { sx: 540, sy: 1250, k: 1.1, sr: 1.2 });
  parrot(lerp(-150, 1250, t / d), 1500 - Math.sin(t / d * Math.PI) * 200, 0.9, t, { pose: 'fly', rimA: 0.6, rim: '#FFE0A0' });
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 640, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 900, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 1030, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('look twice', W / 2, 1120, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1230, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc14') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 760, sy: 1150, k: 1, sr: 1 }); } },
    { z: 0.3, draw: () => { ctx.fillStyle = grad(1250, H, '#1A0E0C', '#050304'); ctx.fillRect(-300, 1250, W + 600, H); } },
    { z: 0.5, draw: () => { dervish(800, 2050, 1.55, t, { f: -1, shine: 1 }); parrot(300, 1720, 2.0, t, { bald: true, open: 0.8, rimA: 0.7, rim: '#FFD8A0' });
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = PP.oil; ctx.lineWidth = 7; alpha(0.8 - i * 0.2, () => { ctx.beginPath(); ctx.arc(460, 1420, 90 + i * 70, -0.5, 0.5); ctx.stroke(); }); } } },
  ], { zoom: 1, px: 0, py: 0, cy: 1000 });
  glow(W / 2, 520, 720, '#000', 0.55);
  withT(W / 2, 230, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('LOOK', W / 2, 430, 210, '#FFFFFF', 1);
  bigText('TWICE', W / 2, 620, 190, M.gold2, 1);
  bigText('the parrot that judged a stranger', W / 2, 770, 52, M.parch, 1, 'CrimsonText', 700);
  const L = document.getElementById('logo'); ctx.save(); ctx.beginPath(); ctx.arc(W / 2, 930, 64, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, W / 2 - 66, 864, 132, 132); ctx.restore();
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
