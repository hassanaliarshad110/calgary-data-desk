// ===== "That Rumi Quote Might Not Be Rumi" — Rumi's Voice (Masnavi Book II v. 2929 + 2933, tr. Nicholson 1926)
// Morning Short (moonlit desert → dawn bazaar). New for this episode: pastel "quote meme" cards that swarm a lantern like
// moths; a magnifier that finds no source; a love-poem book stamped NOT HIS WORDS; a money-changer's dawn stall with gold
// coins, a gilded fake that flakes to grey lead on the touchstone, and a pebble nobody bothers to copy; a phone review that
// flickers from 5 stars to fake; a balance that refuses to tip all the way; a lantern-lit shelf of old translations; a
// phone share button that waits until the book is found.
const MN = { teal: '#3FA7A8', teal2: '#7FE0DC', gold: '#F6D27A', gold2: '#C9962E', parch: '#EADBB8' };
function self(x, y, s, o = {}) { person(x, y, s, { col: o.col || '#03050B', rim: o.rim ?? MN.teal2, rimA: o.rimA ?? 0.75, hair: o.hair, f: o.f }); }
const FK = { pink: '#F4A6B8', lav: '#B9A6E8', peach: '#FFC9A0', gold: '#F6D27A', gold2: '#C9962E', lead: '#7A8078', teal: '#3FA7A8', teal2: '#7FE0DC', parch: '#EADBB8', red: '#C0392B', ink: '#1A120B' };

// ---------- props
function memeCard(x, y, s, rot, o = {}) { // pastel sunset "quote" card; o.lines, o.a, o.grey 0..1, o.stamp 0..1
  withT(x, y, s, rot, () => alpha(o.a ?? 1, () => {
    const w = 420, h = 520;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, lerpC(FK.lav, '#5A5A62', o.grey || 0)); g.addColorStop(0.55, lerpC(FK.pink, '#6A6A70', o.grey || 0)); g.addColorStop(1, lerpC(FK.peach, '#7A7A80', o.grey || 0));
    P(rr(-w / 2, -h / 2, w, h, 26), g, null); ctx.restore();
    glow(0, 120, 200, '#FFF2D8', 0.35 * (1 - (o.grey || 0)));
    P(circ(0, 150, 60), 'rgba(255,240,220,0.85)', null); // sunset sun
    { const p = new Path2D(); p.moveTo(-w / 2, h / 2 - 20); p.lineTo(-w / 2, 200); p.quadraticCurveTo(-60, 150, 40, 190); p.quadraticCurveTo(140, 160, w / 2, 170); p.lineTo(w / 2, h / 2 - 20); p.closePath(); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.clip(); P(p, 'rgba(90,60,110,0.55)', null); ctx.restore(); }
    (o.lines || ['Raise your words,', 'not voice.']).forEach((l, i, A) => txt(l, 0, -150 + (i - (A.length - 1) / 2) * 58, 46, '#FFFFFF', 'CrimsonText', 700));
    txt(o.attr || '— Rumi', 0, -30 + ((o.lines || [1, 2]).length - 2) * 29, 34, 'rgba(255,255,255,0.9)', 'CrimsonText', 600);
    // like / share icons
    P(new Path2D('M-150 230 c-14 -16 -40 -4 -26 16 l26 24 l26 -24 c14 -20 -12 -32 -26 -16 z'), 'rgba(255,255,255,0.9)', null);
    P(poly([130, 218, 170, 236, 130, 254, 136, 236]), 'rgba(255,255,255,0.9)', null);
    if (o.stamp > 0) withT(0, -60, lerp(1.6, 1, easeOut(o.stamp)), -0.18, () => alpha(o.stamp, () => { ctx.save(); ctx.strokeStyle = o.stampCol || '#D8452E'; ctx.lineWidth = 10; ctx.strokeRect(-170, -50, 340, 100); ctx.restore(); txt(o.stampText || 'SOURCE?', 0, 4, 56, o.stampCol || '#D8452E', 'Oswald', 700); }));
  }));
}
function coinG(x, y, r, o = {}) { // o.fake 0..1 (gilding flakes to grey lead), o.spin, o.glow
  const sx = Math.max(0.08, Math.abs(Math.cos(o.spin || 0)));
  withT(x, y, 1, o.rot || 0, () => { ctx.save(); ctx.scale(sx, 1);
    if ((o.glow ?? 1) > 0) glow(0, 0, r * 2, '#E2B04A', 0.3 * (o.glow ?? 1) * (1 - (o.fake || 0)));
    P(circ(0, 0, r + r * 0.12), '#5A3A10', null);
    P(circ(0, 0, r), grad(-r, r, '#FBE19A', '#B07A20'), null);
    ctx.save(); ctx.strokeStyle = 'rgba(110,70,10,0.8)'; ctx.lineWidth = Math.max(2, r * 0.05); ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, 6.283); ctx.stroke();
    for (let i = 0; i < 16; i++) { const a = i * 6.283 / 16; P(circ(Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88, r * 0.035), 'rgba(110,70,10,0.8)', null); }
    for (let i = 0; i < 6; i++) { const a = i * 6.283 / 6; P(ell(Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32, r * 0.2, r * 0.09, a), 'rgba(140,90,20,0.75)', null); }
    P(circ(0, 0, r * 0.12), 'rgba(140,90,20,0.9)', null); ctx.restore();
    const fk = o.fake || 0; if (fk > 0) { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.clip();
      alpha(fk * 0.9, () => P(circ(0, 0, r), grad(-r, r, '#9AA098', '#4A504A'), null));
      for (let i = 0; i < 7; i++) { const a = rnd(i * 3 + 1) * 6.283, d = rnd(i * 5 + 2) * r * 0.7; alpha(0.9 * (1 - fk * 0.7), () => P(ell(Math.cos(a) * d, Math.sin(a) * d, r * 0.16, r * 0.1, a), '#E8C060', null)); }
      alpha(fk, () => { ctx.strokeStyle = 'rgba(40,44,40,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.2); ctx.lineTo(-r * 0.1, r * 0.05); ctx.lineTo(r * 0.3, -r * 0.1); ctx.stroke(); });
      ctx.restore(); }
    alpha(0.6, () => { ctx.strokeStyle = '#FFF3C8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r - 3, -2.6, -1.2); ctx.stroke(); });
    ctx.restore(); });
}
function pebble(x, y, s, seed = 1) { withT(x, y, s, 0, () => { P(new Path2D('M-60 10 Q-70 -30 -20 -42 Q40 -50 62 -12 Q70 22 20 30 Q-40 36 -60 10 Z'), grad(-50, 30, '#5A5048', '#2A241E'), null); alpha(0.3, () => P(ell(-10, -24, 26, 8, -0.2), '#B8A890', null)); }); }
function phoneF(x, y, s, rot, fn, o = {}) { withT(x, y, s, rot, () => { glow(0, 0, 420, o.glowCol || '#9AB8FF', o.glowA ?? 0.18);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20; P(rr(-230, -440, 460, 880, 56), '#0B0C10', null); ctx.restore();
  P(rr(-210, -415, 420, 830, 40), o.screen || '#141824', null); P(rr(-50, -405, 100, 22, 11), '#05060A', null);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-210, -415, 420, 830, 40); ctx.clip(); fn && fn(); ctx.restore(); }); }
function star5(x, y, r, col) { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr_ = i % 2 ? r * 0.45 : r; i ? p.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_) : p.moveTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } p.closePath(); P(p, col, null); }
function loveBook(x, y, s, rot, o = {}) { withT(x, y, s, rot, () => {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20; P(rr(-260, -360, 520, 720, 12), grad(-360, 360, '#E9B8C4', '#B76E86'), null); ctx.restore();
  P(rr(-260, -360, 40, 720, [12, 0, 0, 12]), 'rgba(90,30,50,0.5)', null);
  alpha(0.8, () => heart(10, -60, 1.3, '#FFF0F2', 0.25));
  txt('LOVE POEMS', 10, 150, 64, '#FFF6F0', 'CrimsonText', 700); txt('of "Rumi"', 10, 225, 52, '#FFF6F0', 'CrimsonText', 600);
  if (o.stamp > 0) withT(10, -10, lerp(1.7, 1, easeOut(o.stamp)), -0.2, () => alpha(o.stamp, () => { ctx.save(); ctx.strokeStyle = '#B81E1E'; ctx.lineWidth = 12; ctx.strokeRect(-235, -70, 470, 140); ctx.restore(); txt("NOT HIS WORDS", 0, 4, 66, '#B81E1E', 'Oswald', 700); }));
}); }
function stallSet(t, d, o = {}) { // dawn bazaar: arches of a caravan market, awnings, a money-changer's table
  const cam = o.cam || camAt(t, d, 1, 1.07, 20);
  layers([
    { z: 0.02, draw: () => dawnSky(t, { sx: o.sx ?? 760, sy: o.sy ?? 900, k: 0.9, sr: 0.8 }) },
    { z: 0.18, haze: 0.08, draw: () => { ctx.fillStyle = '#2A1420'; for (let i = 0; i < 9; i++) { const x = -120 + i * 150, h = 160 + rnd(i + 2) * 200; ctx.fillRect(x, 1000 - h, 130, h + 40); P(poly([x - 10, 1000 - h, x + 65, 1000 - h - 60 - rnd(i) * 40, x + 140, 1000 - h]), '#2A1420', null); } P(rr(-200, 1000, W + 400, 300, 0), '#1E0E16', null); } },
    { z: 0.4, draw: () => { // arcade of pointed arches (secular market hall)
      ctx.fillStyle = '#120810'; ctx.fillRect(-300, 380, W + 600, 140);
      for (let i = -1; i < 5; i++) { const x = i * 300 + 40; const a = new Path2D(); a.rect(x - 40, 380, 80, 900); P(a, '#120810', null);
        const ar = new Path2D(); ar.moveTo(x + 40, 1280); ar.lineTo(x + 40, 640); ar.quadraticCurveTo(x + 150, 560, x + 150, 470); ar.quadraticCurveTo(x + 150, 560, x + 260, 640); ar.lineTo(x + 260, 1280); P(ar, null, 'rgba(255,190,120,0.35)', 3); }
      for (let i = 0; i < 4; i++) lantern(150 + i * 270, 560 + (i % 2) * 40, 0.42, t + i, 150);
      // striped awnings
      for (let i = 0; i < 3; i++) { const x = 60 + i * 360; const aw = new Path2D(); aw.moveTo(x, 900); aw.lineTo(x + 300, 900); aw.lineTo(x + 330, 990); aw.lineTo(x - 30, 990); aw.closePath(); P(aw, i % 2 ? '#6A1A1A' : '#2A3A4A', null); alpha(0.5, () => { for (let k = 0; k < 6; k++) P(poly([x + k * 50, 900, x + k * 50 + 25, 900, x + k * 55 + 10, 990, x + k * 55 - 15, 990]), '#E8D2A0', null); }); }
      o.far && o.far(); } },
    ...(o.mid || []),
    { z: 0.7, draw: () => { // the money-changer's table
      P(poly([-100, 1250, W + 100, 1250, W + 500, H + 100, -500, H + 100]), grad(1250, H, '#3A1E10', '#0A0503'), null);
      P(poly([60, 1260, W - 60, 1260, W + 40, 1340, -40, 1340]), '#5A1A14', null); alpha(0.4, () => line(60, 1262, W - 60, 1262, '#FFC890', 4));
      o.table && o.table(); } },
    { z: 1.1, blur: 6, draw: () => { P(ell(70, H + 40, 260, 160), '#030202', null); P(ell(W - 40, H + 60, 280, 170), '#030202', null); } },
  ], cam);
  dust(t, 50, [0, 300, W, 1100], '255,214,160', o.seed || 6);
}
function touchstone(x, y, s, streak = 0, grey = 0) { withT(x, y, s, 0, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; P(rr(-170, -40, 340, 80, 14), '#0E0E10', null); ctx.restore();
  if (streak > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = grey > 0.5 ? '#8A9088' : '#F2C860'; ctx.shadowColor = grey > 0.5 ? '#6A706A' : '#FFD27A'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(-120, 8); ctx.lineTo(-120 + 220 * streak, -6); ctx.stroke(); ctx.restore(); } }); }
function shelfBooks(x, y, s, t, lit = 0) { withT(x, y, s, 0, () => { // a shelf of old cloth-bound translations
  P(rr(-420, 0, 840, 30, 4), '#2A1608', null);
  const cols = ['#5A1A12', '#1E3A44', '#4A3A14', '#3A1A2A', '#24402A', '#5A2A10', '#1A2A4A', '#4A1A1A'];
  for (let i = 0; i < 12; i++) { const bx = -400 + i * 68, bh = 260 + rnd(i + 3) * 80, bw = 58; P(rr(bx, -bh, bw, bh, 4), cols[i % cols.length], null); line(bx + 8, -bh + 30, bx + bw - 8, -bh + 30, 'rgba(230,190,110,0.7)', 3); line(bx + 8, -40, bx + bw - 8, -40, 'rgba(230,190,110,0.7)', 3);
    if (i === 6 && lit > 0) { glow(bx + bw / 2, -bh / 2, 200, FK.gold, 0.5 * lit); P(rr(bx, -bh, bw, bh, 4), null, FK.gold, 4); } }
}); }

// ================= SCENES =================
DRAW.sc1 = (t, d) => { // HOOK — a pastel quote card glows over the moonlit desert; copies multiply like shares; "RUMI... OR NOT?"
  const u = lt('h1'); const kq = kin('h1', 11, 0.1, 0.35);
  desert(t, d, { mx: 820, my: 420, mr: 70, cam: { zoom: lerp(1.05, 1.0, ease(t / d)), px: 0, py: 0, cy: 900 },
    mid: [{ z: 0.5, draw: () => { const n = Math.floor(seg(u, wt('h1', 5), wt('h1', 9) + 0.3) * 10);
      for (let i = 0; i < n; i++) { const a = i * 2.4, r = 330 + i * 26; memeCard(540 + Math.cos(a) * r, 820 + Math.sin(a) * r * 0.75, 0.32, Math.sin(i) * 0.3, { a: 0.75 }); } } }],
    near: () => { const k = easeOut(seg(u, -0.05, 0.4)); memeCard(540, 820 + Math.sin(t * 1.4) * 12, lerp(0.7, 1.15, k), Math.sin(t * 0.8) * 0.03, { a: k, stamp: kq, stampText: 'RUMI?' }); } });
  bigText('RUMI... OR NOT?', W / 2, 300, 104, FK.gold, seg(u, 0.05, 0.3) * (1 - seg(u, 2.6, 2.9)));
  flash(t, '255,240,220', 0.2, 0.4);
};
DRAW.sc2 = (t, d) => { // Rumi in Persian, 13th century: a whirling silhouette and an old manuscript; then a tower of modern books rises
  const u = lt('n2'); const kb = ease(seg(u, wt('n2', 11) - 0.2, wt('n2', 16) + 0.3));
  desert(t, d, { mx: 300, my: 430, mr: 90,
    mid: [{ z: 0.45, draw: () => whirler(780, 1330, 0.46, t, t * 2.4, MN.teal2, 0.8) }],
    near: () => { book(400, 1620, 1.2, t); lantern(180, 1560, 0.7, t, 10);
      if (kb > 0) { for (let i = 0; i < 8; i++) { const k = clamp(kb * 8 - i); if (k <= 0) continue; withT(800, 1700 - i * 62 - (1 - easeOut(k)) * 120, 1, (rnd(i) - 0.5) * 0.08, () => alpha(k, () => { P(rr(-170, -56, 340, 56, 6), ['#E9B8C4', '#F2E2C0', '#B9A6E8', '#FFC9A0'][i % 4], 'rgba(0,0,0,0.4)', 2); line(-150, -28, 150, -28, 'rgba(120,60,60,0.5)', 3); })); }
        glow(800, 1450, 360, FK.gold, 0.35 * kb); } } });
  chipAt('Rumi · 1207–1273 · wrote in Persian', 300, seg(u, 0.05, 0.35) * (1 - kin('n2', 11, 0.1, 0.2)), MN.teal);
  bigText('BEST-SELLING', W / 2, 300, 96, FK.gold, kin('n2', 15, 0.15, 0.3));
};
DRAW.sc3 = (t, d) => { // fame attracts fakes: the lantern of fame; quote cards swarm it like moths; a magnifier finds no source
  const u = lt('n3'); const ks = seg(u, wt('n3', 0), wt('n3', 3) + 0.6); const km = ease(seg(u, wt('n3', 4) - 0.1, wt('n3', 9))); const kn = kin('n3', 10, 0.05, 0.3);
  const cam = { zoom: lerp(1.0, 1.1, ease(t / d)), px: 0, py: 0, cy: 900 };
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 900, my: 300, mr: 60 }) },
    { z: 0.25, draw: () => dunes(1500, 60, '#081630', 2.2, 'rgba(160,200,240,0.3)') },
    { z: 0.5, draw: () => { lantern(540, 860, 1.5, t, 600); dunes(1700, 60, '#040A18', 5.5, 'rgba(230,200,140,0.35)');
      const n = Math.floor(4 + ks * 18); for (let i = 0; i < n; i++) { const a = t * (0.6 + rnd(i) * 0.6) + i * 1.7, r = 230 + rnd(i * 3) * 260; const x = 540 + Math.cos(a) * r, y = 860 + Math.sin(a * 1.3) * r * 0.7;
        memeCard(x, y, 0.2 + rnd(i * 7) * 0.12, Math.sin(a * 2) * 0.5, { a: 0.85, grey: i === 3 ? km : 0 }); } } },
  ], cam);
  if (km > 0) { const mx = lerp(200, 640, km), my = lerp(1300, 860, km); memeCard(mx + 140, my - 120, 0.62, -0.05, { stamp: kn, grey: kn * 0.4 }); magnifier(mx, my, 1.0, 140); }
  dust(t, 40, [100, 500, 880, 900], '246,210,122', 3);
  bigText('FAME ATTRACTS FAKES', W / 2, 300, 80, '#FFFFFF', kin('n3', 1, 0.1, 0.3) * (1 - kin('n3', 4, 0.1, 0.2)));
  bigText("COULDN'T CONFIRM IT", W / 2, 300, 80, FK.gold, kn);
};
DRAW.sc4 = (t, d) => { // a book of "Rumi" love poems; the cover is stamped NOT HIS WORDS
  const u = lt('n4'); const ks = kin('n4', 15, 0.05, 0.3); const kc = ease(seg(u, wt('n4', 6), wt('n4', 14) + 0.3));
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 900 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#0A0812', '#1A0E14')); glow(540, 700, 800, '#C9415A', 0.18); for (let i = 0; i < 18; i++) alpha(0.25, () => heart(rnd(i) * W, 200 + rnd(i * 3) * 1200 - (t * 30 + i * 40) % 300, 0.25 + rnd(i * 5) * 0.2, '#E9B8C4', 0)); } },
    { z: 0.4, draw: () => { P(rr(-200, 1350, W + 400, 800, 0), grad(1350, H, '#2A1410', '#0A0504'), null); candleM(170, 1350, t, 1.1); } },
    { z: 0.7, draw: () => { loveBook(560, 760 + Math.sin(t) * 8, 0.98, -0.04 + 0.02 * Math.sin(t * 0.7), { stamp: ks }); glow(560, 300, 300, '#FFF2D8', 0.3 * kc); } },
  ], cam);
  dust(t, 40, [100, 400, 880, 1000], '255,200,200', 4);
  bigText('EVEN HE ADMITTED IT', W / 2, 300, 84, FK.gold, ks);
};
DRAW.sc5 = (t, d) => { // Rumi saw this coming: the open Masnavi by lantern light; a coin glints on the page at dawn
  const u = lt('n5'); const kc = ease(seg(u, wt('n5', 9) - 0.2, wt('n5', 13) + 0.3));
  desert(t, d, { mx: 860, my: 500, mr: 70, cam: camAt(t, d, 1.02, 1.12, 10),
    mid: [{ z: 0.45, draw: () => whirler(800, 1330, 0.5, t, t * 2.4, MN.teal2, 0.85) }],
    near: () => { book(500, 1640, 1.5, t); lantern(200, 1580, 0.85, t, 10); const kk = Math.max(kc, 0.35); coinG(560, 1060 - kk * 60, 70 + 30 * kc, { spin: t * 2.2, glow: kk }); } });
  bigText('RUMI SAW IT COMING', W / 2, 420, 84, FK.gold, seg(u, 0.05, 0.35));
  chipAt('Rumi · Masnavi, Book II', 300, seg(u, wt('n5', 7) - 0.2, wt('n5', 7) + 0.2), MN.teal);
};
DRAW.sc6 = (t, d) => { // QUOTE CARD 1 — the money-changer's table at dawn: gold coins, one gilded fake among them
  const u = lt('q1'); const kf = ease(seg(u, wt('q1', 16) - 0.1, wt('q1', 18) + 0.6));
  stallSet(t, d, { cam: { zoom: lerp(1.0, 1.06, ease(t / d)), px: 0, py: 0, cy: 1500 },
    table: () => { for (let i = 0; i < 7; i++) coinG(170 + i * 120 + (i % 2) * 30, 1560 + (i % 3) * 40, 52, { glow: 0.8 });
      coinG(540, 1730, 70, { fake: kf, spin: 0.3 * Math.sin(t) }); for (let i = 0; i < 5; i++) coinG(300 + i * 130, 1830, 58, { glow: 0.5 }); } });
  quoteCard2('q1', 0, 'If there were no current (genuine) coin in the world, how would it be possible to issue false coins?', ['— Masnavi, Book II, v. 2929', '(tr. Nicholson)'], ['genuine', 'coin', 'false', 'coins?'], { size: 62, cy: 700, in: -0.2 });
};
DRAW.sc7 = (t, d) => { // the context, then the test: touchstone streak gold vs grey; a pebble nobody fakes
  const u = lt('n6'); const kt = seg(u, wt('n6', 10) - 0.1, wt('n6', 14) + 0.2); const kp = kin('n6', 15, 0.1, 0.4);
  stallSet(t, d, { sx: 300, cam: { zoom: lerp(1.04, 1.12, ease(t / d)), px: 0, py: 0, cy: 1500 },
    mid: [{ z: 0.55, draw: () => { const k = 1 - kin('n6', 10, 0.1, 0.3); if (k > 0) alpha(k, () => { [[280, 0.62], [540, 0.7], [800, 0.62]].forEach(([x, s], i) => { self(x, 1250, s, { rim: [MN.teal2, FK.gold, '#E9B8C4'][i], rimA: 0.8 }); txt('?', x, 1250 - 520 * s, 90, [MN.teal2, FK.gold, '#E9B8C4'][i], 'Montserrat', 900); }); }); } }],
    table: () => { touchstone(540, 1640, 1.3, kt, 0); coinG(380 + kt * 320, 1590, 62, { spin: 0.2 });
      if (kp > 0) alpha(kp, () => { pebble(830, 1800, 1.2); pebble(230, 1820, 1.0); coinG(540, 1820, 64, {}); }); } });
  bigText('EACH CLAIMS THE WAY', W / 2, 300, 76, MN.teal2, seg(u, 0.1, 0.35) * (1 - kin('n6', 10, 0.1, 0.2)));
  bigText('IT FITS QUOTES TOO', W / 2, 300, 80, '#FFFFFF', kin('n6', 10, 0.1, 0.3) * (1 - kin('n6', 15, 0.1, 0.2)));
  bigText('NOBODY FAKES PEBBLES', W / 2, 300, 76, FK.gold, kp);
};
DRAW.sc8 = (t, d) => { // same at work: a phone review flickers from five stars to FAKE; a chart number that wobbles
  const u = lt('n7'); const kr = kin('n7', 4, 0.1, 0.3); const kn = kin('n7', 7, 0.1, 0.3); const kv = kin('n7', 13, 0.1, 0.4);
  office(t, d, { dawn: 0.7, mid: [{ z: 0.45, draw: () => {
    // wall chart with a made-up bar
    withT(780, 760, 1, 0, () => { P(rr(-200, -220, 400, 380, 12), 'rgba(12,14,22,0.92)', 'rgba(150,180,255,0.4)', 3); [90, 140, 120].forEach((h, i) => P(rr(-150 + i * 90, 120 - h, 60, h, 4), '#3F6AA8', null));
      const hb = lerp(160, 320, kn) + (kn > 0 ? Math.sin(t * 20) * 14 * kn : 0); P(rr(120, 120 - hb, 60, hb, 4), kn > 0 ? '#D8452E' : '#3F6AA8', null); if (kn > 0) txt('?', 150, 80 - hb, 64, '#FFD27A', 'Montserrat', 900); });
  } }] });
  phoneF(320, 800, 0.82, -0.06, () => { fullFill('#F4F1EA'); txt('Reviews', 0, -330, 44, '#222', 'Montserrat', 900);
    for (let r = 0; r < 3; r++) { const y = -200 + r * 200; P(circ(-150, y, 36), ['#B9A6E8', '#F4A6B8', '#FFC9A0'][r], null); for (let s = 0; s < 5; s++) star5(-80 + s * 44, y - 16, 18, '#F2B01E'); line(-90, y + 30, 170, y + 30, '#BBB', 6); line(-90, y + 56, 120, y + 56, '#CCC', 6); }
    if (kr > 0) withT(0, -100, lerp(1.6, 1, easeOut(kr)), -0.2, () => alpha(kr, () => { ctx.save(); ctx.strokeStyle = '#D8452E'; ctx.lineWidth = 10; ctx.strokeRect(-150, -55, 300, 110); ctx.restore(); txt('FAKE', 0, 4, 78, '#D8452E', 'Oswald', 700); })); }, { glowA: 0.2 });
  bigText('SAME AT WORK', W / 2, 300, 96, '#FFFFFF', seg(u, 0.05, 0.3) * (1 - kv));
  bigText('THE REAL THING MATTERS', W / 2, 300, 70, FK.gold, kv);
};
DRAW.sc9 = (t, d) => { // TWIST + QUOTE CARD 2 — the balance: the fake pan drops, then Rumi's line keeps the real side from vanishing
  const u8 = lt('n8'), u2 = lt('q2'); const tilt = lerp(0.32, 0.05, ease(seg(u2, 0, 2.4))) + Math.sin(t * 1.4) * 0.015;
  stallSet(t, d, { sx: 540, sy: 1000, cam: { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 1300 },
    mid: [{ z: 0.6, draw: () => scale(540, 1080, 0.95, tilt, t, (x, y) => { for (let i = 0; i < 3; i++) coinG(x - 50 + i * 50, y - 20 - (i % 2) * 20, 34, { fake: 1, glow: 0 }); }, (x, y) => { for (let i = 0; i < 4; i++) coinG(x - 60 + i * 40, y - 22 - (i % 2) * 24, 34, { glow: 0.6 }); }) }] });
  bigText("DON'T SWING", W / 2, 300, 100, '#FFFFFF', seg(u8, 0.05, 0.3) * (1 - seg(u8, wt('n8', 6) - 0.1, wt('n8', 6) + 0.1)));
  bigText('THE OTHER WAY', W / 2, 420, 84, FK.gold, kin('n8', 3, 0.1, 0.3) * (1 - seg(u8, wt('n8', 6) - 0.1, wt('n8', 6) + 0.1)));
  if (LINES.q2 && GT >= LINES.q2.start - 0.6) quoteCard2('q2', 0, 'Do not say, then, that all these utterances are false.', ['— Masnavi, Book II, v. 2933', '(tr. Nicholson)'], ['all', 'false.'], { size: 70, cy: 620, in: -0.4 });
};
DRAW.sc10 = (t, d) => { // the real Rumi is still there: a lantern-lit shelf of old translations; one volume glows
  const u = lt('n9'); const kl = ease(seg(u, wt('n9', 6) - 0.1, wt('n9', 11) + 0.3));
  const cam = { zoom: lerp(1.0, 1.08, ease(t / d)), px: 0, py: 0, cy: 1000 };
  layers([
    { z: 0.02, draw: () => { fullFill(grad(0, H, '#08101C', '#1A120A')); glow(860, 420, 600, '#FFB45A', 0.2); } },
    { z: 0.25, draw: () => { whirler(860, 820, 0.38, t, t * 2.2, MN.teal2, 0.5); lantern(200, 360, 0.75, t, 300); } },
    { z: 0.6, draw: () => { shelfBooks(540, 1180, 1.15, t, kl); shelfBooks(540, 1620, 1.15, t, 0); P(rr(-200, 1660, W + 400, 400, 0), '#0A0604', null); } },
  ], cam);
  dust(t, 50, [100, 300, 880, 1200], '246,210,122', 10);
  bigText('THE REAL RUMI', W / 2, 300, 100, FK.gold, seg(u, 0.05, 0.3));
  chipAt('Whinfield 1887 · Nicholson 1898–1926', 420, kl, MN.teal);
};
DRAW.sc11 = (t, d) => { // ACTION — the share button stays grey until the source is found; NO BOOK? DON'T POST
  const u = lt('n10'); const kf = ease(seg(u, wt('n10', 7) - 0.1, wt('n10', 12) + 0.2)); const kx = kin('n10', 13, 0.1, 0.3);
  const cam = { zoom: lerp(1.0, 1.05, ease(t / d)), px: 0, py: 0, cy: 900 };
  layers([
    { z: 0.02, draw: () => { dawnSky(t, { sx: 540, sy: 1500, k: 0.8, sr: 0.7 }); } },
    { z: 0.6, draw: () => { phoneF(540, 820, 0.9, 0, () => { fullFill('#10131C');
      const real = kf > 0.6 && kx <= 0;
      if (real) { withT(0, -150, 1, 0, () => { P(rr(-160, -200, 320, 400, 14), grad(-200, 200, '#F0E2C2', '#D9C292'), null); ['If there were no', 'current (genuine)', 'coin in the world,', 'how would it be', 'possible to issue', 'false coins?'].forEach((l, i) => txt(l, 0, -150 + i * 46, 32, '#24170C', 'CrimsonText', 600)); txt('— Masnavi, Book II', 0, 160, 24, '#5A3A1A', 'CrimsonText', 600); }); }
      else memeCard(0, -150, 0.72, 0, { a: 1, stamp: kx, stampText: 'NO SOURCE' });
      P(rr(-180, 140, 360, 70, 20), 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0.2)', 2);
      txt(real ? 'Book II, v. 2929 ✓' : (kx > 0 ? 'Source: none' : 'Source: ' + '.'.repeat(1 + Math.floor(t * 3) % 3)), 0, 176, 30, real ? '#7FE0A0' : (kx > 0 ? '#FF6A5A' : '#AAB'), 'Montserrat', 700);
      withT(0, 300, 1, 0, () => { P(rr(-150, -42, 300, 84, 42), real ? '#2FB35E' : '#3A3E48', null); txt(kx > 0 ? "DON'T POST" : 'SHARE', 0, 3, 40, real ? '#fff' : '#888', 'Oswald', 700); });
    }, { glowA: 0.25, glowCol: '#FFD27A' }); } },
  ], cam);
  if (kf > 0 && kf < 1) magnifier(lerp(260, 640, kf), lerp(1100, 700, kf), 0.8, 110);
  bigText('TODAY', W / 2, 300, 120, '#FFFFFF', seg(u, 0, 0.2) * (1 - kin('n10', 7, 0.15, 0.2)));
  bigText('FIND THE BOOK', W / 2, 300, 104, FK.gold, kin('n10', 7, 0.1, 0.25) * (1 - kin('n10', 13, 0.15, 0.2)));
  bigText("NO BOOK? DON'T POST", W / 2, 300, 80, '#FF6A5A', kin('n10', 13, 0.1, 0.25));
};
DRAW.sc12 = (t, d) => { // QUESTION — a row of meme cards under the moon; one turns grey with a "?"
  const u = lt('n11'); const kc = kin('n11', 5, 0.1, 0.35); const hl = Math.floor(seg(u, 0.2, 1.8) * 3.99) % 3;
  desert(t, d, { mx: 300, my: 520, mr: 80,
    near: () => { [[250, 1000, -0.08], [540, 960, 0], [830, 1000, 0.08]].forEach(([x, y, r], i) => { const on = i === hl; if (on) glow(x, y, 300, FK.gold, 0.3); memeCard(x, y, on ? 0.62 : 0.5, r, { a: on ? 1 : 0.7, lines: [['Raise your', 'words…'], ['Quote', 'of the day'], ['Be the', 'light…']][i], attr: ['— Rumi?', '— ???', '— who?'][i], grey: on ? 0 : 0.4 }); if (on) txt('?', x, y - 230, 110, FK.gold, 'Montserrat', 900); }); } });
  bigText('FOOLED YOU?', W / 2, 300, 104, FK.gold, seg(u, 0.1, 0.35));
  if (kc > 0) withT(860, 600, kc, 0, () => { const b = new Path2D(); b.roundRect(-110, -70, 220, 130, 30); b.moveTo(-30, 60); b.lineTo(-60, 104); b.lineTo(12, 60); P(b, '#F6F2E8', '#111', 4); for (let i = -1; i <= 1; i++) P(circ(i * 48, -6, 13), '#222', null); });
};
DRAW.sc13 = (t, d) => { // end card: dawn desert, a gold coin rising like the sun
  dawnSky(t, { sx: 540, sy: 1300, k: 1.2, sr: 1.1 }); dunes(1560, 80, '#12080E', 3, 'rgba(255,190,130,0.5)');
  whirler(540, 1640, 0.36, t, t * 2.4, '#FFE0A0', 0.9);
  ctx.fillStyle = 'rgba(2,4,10,0.45)'; ctx.fillRect(0, 0, W, H);
  const k = easeOut(seg(t, 0, 0.4)); const L = document.getElementById('logo');
  withT(W / 2, 600, lerp(0.8, 1, k), 0, () => alpha(k, () => { glow(0, 0, 320, M.gold, 0.4); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.clip(); if (L && L.complete) ctx.drawImage(L, -135, -135, 270, 270); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 6.283); ctx.strokeStyle = M.gold2; ctx.lineWidth = 7; ctx.stroke(); }));
  bigText('Follow Awazzzz', W / 2, 860, 104, '#FFFFFF', seg(t, 0.1, 0.4));
  bigText('MINDSET', W / 2, 990, 66, M.gold2, seg(t, 0.3, 0.6), 'Oswald', 700);
  alpha(seg(t, 0.5, 0.8), () => txt('for the real words', W / 2, 1080, 56, M.parch, 'CrimsonText', 600));
  const pulse = 1 + 0.04 * Math.sin(t * 6); withT(W / 2, 1200, back(seg(t, 0.6, 0.9)) * pulse, 0, () => { P(rr(-200, -50, 400, 100, 50), '#E62117', '#111', 4); txt('SUBSCRIBE', 0, 4, 52, '#fff', 'Oswald', 700); });
};
function drawFrame(T) {
  GT = T; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.clearRect(0, 0, W, H);
  const i = SCENES.findIndex(s => T >= s.start && T < s.start + s.dur); const s = SCENES[i < 0 ? SCENES.length - 1 : i];
  ctx.save(); DRAW[s.id](T - s.start, s.dur); ctx.restore(); ctx.filter = 'none';
  const u = T - s.start; if (u < 0.18 && s.start > 0) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.18})`; ctx.fillRect(0, 0, W, H); }
  const nxt = SCENES[SCENES.indexOf(s) + 1]; if (nxt && s.start + s.dur - T < 0.1) { ctx.fillStyle = `rgba(0,0,0,${1 - (s.start + s.dur - T) / 0.1})`; ctx.fillRect(0, 0, W, H); }
  vign(0.55); grain(T);
  if (s.id !== 'sc13') { watermark(T); captions(); }
}
function drawCover() {
  GT = 0.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const t = 2;
  layers([
    { z: 0.02, draw: () => nightSky(t, { mx: 860, my: 1000, mr: 70 }) },
    { z: 0.3, draw: () => { dunes(1500, 60, '#081630', 2.2, 'rgba(160,200,240,0.3)'); whirler(250, 1640, 0.6, t, 1.3, MN.teal2, 0.9); } },
    { z: 0.5, draw: () => { dunes(1700, 60, '#040A18', 5.5, 'rgba(230,200,140,0.35)'); memeCard(700, 1260, 0.95, 0.06, { stamp: 1, stampText: 'RUMI?' }); coinG(330, 1110, 70, { fake: 0.6, spin: 0.3 }); } },
  ], { zoom: 1, px: 0, py: 0, cy: 1000 });
  dust(t, 60, [0, 900, W, 700], '246,210,122', 4);
  glow(W / 2, 480, 720, '#000', 0.6);
  withT(W / 2, 200, 1, 0, () => { ctx.font = '700 50px Oswald'; const s = 'RUMI'; const w = ctx.measureText(s).width + 90; P(rr(-w / 2, -40, w, 80, 40), 'rgba(14,70,80,0.92)', M.gold2, 4); txt(s, 0, 3, 50, '#E8FFFF', 'Oswald', 700); });
  bigText('RUMI', W / 2, 400, 190, '#FFFFFF', 1);
  bigText('OR NOT?', W / 2, 590, 170, FK.gold, 1);
  bigText('Check the book before you share', W / 2, 740, 50, M.parch, 1, 'CrimsonText', 700);
  vign(0.5);
}
function grabCover() { drawCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }
