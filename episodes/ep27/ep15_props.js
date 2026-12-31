// ======================= EPISODE 15 — "Rona Mana Hai!": the dhalaan gali at DUSK + the transformer pole =======================
// Set: the 2.5D dhalaan (Ep 4/10/12) with Officer Gill's house in the row (d = 1.3), string lights across the gali (d = 1.15),
// and a big electric pole with a TRANSFORMER + street lamp on the back kerb of the lane (action plane d = 1, x = PX).
Object.assign(SPK, { MAMA: '#1f7a78', BABA: '#3d5a80', BASIM: '#e07a2c', SAKINA: '#17917f', DHARMENDER: '#d98200', 'OFFICER GILL': '#1f2d4a', 'ZAHRA MISS': '#457b9d', LATIFA: '#e76f51' });
const PX = 2150, PGY = G(2150) - 112, ARMY = PGY - 1060;   // pole foot (lane coords), crossarm height
const TRF = { x: PX + 22, y: ARMY + 130, w: 160, h: 200 };  // transformer box
const KITE0 = { x: PX + 70, y: ARMY + 112 };                // where the kite is caught (on the bushings)
const INS = [-140, -55, 55, 140].map(dx => ({ x: PX + dx, y: ARMY - 30 }));   // insulator tips
const XL = PX - 2600, XR2 = PX + 2600;                     // where the wires go (next poles, off-screen)
const BBX = 700;                                           // Baba's charpai (lane x)
const MX5 = 60, QX0 = 240, SKX = 450;                      // Mama, Qasim, Sakina near the blue door
const BX0 = PX - 100, DHX5 = PX + 250, ZX5 = PX + 520, LTX = PX + 700;        // Basim at the pole foot, Dharmender, Zahra Miss, Latifa (crowd)
const GLX = 830;                                           // Officer Gill on the lane in front of his door
const sagY = (x, x0, y0, x1, y1, sag) => { const u = clamp((x - x0) / (x1 - x0)); return lerp(y0, y1, u) + 4 * sag * u * (1 - u); };
function wirePath(x0, y0, x1, y1, sag, w = 6, col = '#202027') { let p = `M${x0.toFixed(1)},${y0.toFixed(1)}`; for (let k = 1; k <= 24; k++) { const x = lerp(x0, x1, k / 24); p += ` L${x.toFixed(1)},${sagY(x, x0, y0, x1, y1, sag).toFixed(1)}`; } return `<path d="${p}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; }
function zSparks(x, y, s, t, k = 1, seed = 0, n = 7) {   // electric sparks: bright jagged zigzags + dots
  if (k <= 0) return '';
  let g = `<circle cx="${x}" cy="${y}" r="${(46 * s * k).toFixed(1)}" fill="url(#bulbG)" opacity="${(.9 * k).toFixed(2)}" style="mix-blend-mode:screen"/>`;
  const fr = Math.floor(t * 24);
  for (let i = 0; i < n; i++) { const a = hs(i * 3 + fr + seed) * 6.28, L = (40 + 70 * hs(i + fr * 7 + seed)) * s * k; const mx = x + Math.cos(a + .5) * L * .5, my = y + Math.sin(a + .5) * L * .5;
    g += `<path d="M${x},${y} L${mx.toFixed(1)},${my.toFixed(1)} L${(x + Math.cos(a) * L).toFixed(1)},${(y + Math.sin(a) * L).toFixed(1)}" stroke="${i % 2 ? '#fff6a0' : '#bfefff'}" stroke-width="${(6 * s).toFixed(1)}" stroke-linecap="round" fill="none"/>`; }
  for (let i = 0; i < 4; i++) { const a = hs(i + fr * 5 + seed + 40) * 6.28, r = (60 + 50 * hs(i + fr + seed)) * s * k; g += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r + 20 * s).toFixed(1)}" r="${(5 * s).toFixed(1)}" fill="#fff27a"/>`; }
  return g;
}
const kite15 = (x, y, s, rot = 0, torn = 0) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})"><path d="M0,-80 L62,0 L0,92 L-62,0Z" fill="#e5463b" stroke="${C.ink}" stroke-width="5"/><path d="M0,-80 V92 M-62,0 H62" stroke="#ffd34a" stroke-width="5"/>${torn ? `<path d="M18,-50 l14,24 l-18,4z" fill="#2a2030"/>` : ''}<path d="M0,92 q22,40 -6,80 q-22,30 8,70" stroke="#ffd34a" stroke-width="5" fill="none"/><path d="M-6,150 l-14,8 l10,10z M2,210 l14,6 l-10,12z" fill="#ffd34a" stroke="${C.ink}" stroke-width="2"/></g>`;
// the pole (lane coords). o: lamp (0..1 light), spark (0..1 at the bushings), kite ('on'|'off'), str [x,y] = manjha to here, snap (0..1 wire broken),
// wEnd = {x, y} loose end of the snapped wire, boom (0..1 flash), basim = svg drawn on the pole (climbing)
function tPole(t, o = {}) {
  let g = '';
  const lampOn = o.lamp ?? 1;
  // wires to the left + right (behind the pole); wire 3 (right, outer) can snap
  g += wirePath(XL, ARMY - 10, INS[0].x, INS[0].y, 150) + wirePath(XL, ARMY + 10, INS[1].x, INS[1].y, 170, 5);
  g += wirePath(INS[2].x, INS[2].y, XR2, ARMY + 10, 170, 5);
  if (!o.snap) g += wirePath(INS[3].x, INS[3].y, XR2, ARMY - 10, 150);
  else { const e = o.wEnd || { x: PX + 380, y: PGY + 40 };   // from the far pole down to the loose end (lies in the lane)
    let p = `M${XR2},${ARMY - 10}`; const n = 30; for (let k = 1; k <= n; k++) { const u = k / n, x = lerp(XR2, e.x, u), y = lerp(ARMY - 10, e.y, u * u * (.6 + .4 * u)) + 60 * Math.sin(u * 9 + t * 7) * u * (o.wig ?? 1) * (1 - u) * 3; p += ` L${x.toFixed(1)},${y.toFixed(1)}`; }
    if (o.endSpark) g += `<path d="${p}" stroke="#fff27a" stroke-width="26" fill="none" stroke-linecap="round" opacity="${(.25 + .2 * Math.sin(t * 23)).toFixed(2)}"/>`;
    g += `<path d="${p}" stroke="#202027" stroke-width="12" fill="none" stroke-linecap="round"/>`; }
  // column + shading + step bolts (start high up: nobody is meant to climb this)
  g += castShadow(PX + 6, PGY + 6, 60, 260, .22) + `<rect x="${PX - 18}" y="${ARMY - 80}" width="36" height="${PGY - ARMY + 80}" fill="#8b8b94" stroke="${C.ink}" stroke-width="5"/><rect x="${PX + 6}" y="${ARMY - 70}" width="9" height="${PGY - ARMY + 70}" fill="#000" opacity=".16"/><rect x="${PX - 28}" y="${PGY - 30}" width="56" height="34" rx="6" fill="#a7a3a0" stroke="${C.ink}" stroke-width="4"/>`;
  for (let y = PGY - 330, k = 0; y > ARMY + 220; y -= 72, k++) g += `<rect x="${k % 2 ? PX + 14 : PX - 40}" y="${y}" width="26" height="9" rx="4" fill="#5d5d66" stroke="${C.ink}" stroke-width="2.5"/>`;
  // crossarm + insulators
  g += `<rect x="${PX - 160}" y="${ARMY - 12}" width="320" height="22" rx="4" fill="#5d5d66" stroke="${C.ink}" stroke-width="4"/>` + INS.map(p => `<path d="M${p.x - 10},${ARMY - 12} h20 l-4,-22 h-12z" fill="#f2efe6" stroke="${C.ink}" stroke-width="3"/>`).join('');
  // transformer + bushings + the leads up to the crossarm
  const { x, y, w, h } = TRF;
  g += `<rect x="${PX + 14}" y="${y + 40}" width="14" height="22" fill="#5d5d66"/><rect x="${PX + 14}" y="${y + 150}" width="14" height="22" fill="#5d5d66"/>`;
  g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#9aa4ad" stroke="${C.ink}" stroke-width="6"/>` + [0, 1, 2, 3, 4, 5].map(k => `<rect x="${x + 14 + k * 23}" y="${y + 22}" width="13" height="${h - 44}" rx="5" fill="#7d8790"/>`).join('');
  [24, 72, 120].forEach((dx, k) => g += `<rect x="${x + dx}" y="${y - 36}" width="18" height="36" fill="#f2efe6" stroke="${C.ink}" stroke-width="3"/><path d="M${x + dx + 9},${y - 36} Q${x + dx + 9 - 30 + k * 30},${ARMY + 40} ${INS[k + 1 > 3 ? 3 : k + 1].x},${ARMY - 30}" stroke="#202027" stroke-width="4" fill="none"/>`);
  g += `<g transform="translate(${x + w / 2},${y + h / 2 + 10})"><path d="M0,-34 L32,22 H-32Z" fill="#ffd23a" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M4,-16 L-8,6 H2 L-4,18 L10,-4 H0 L6,-16Z" fill="${C.ink}"/></g>`;
  // danger board on the column
  g += `<g transform="translate(${PX},${ARMY + 470})"><rect x="-58" y="-40" width="116" height="80" rx="8" fill="#ffd23a" stroke="${C.ink}" stroke-width="5"/>${T(0, -6, 26, 'KHATRA', { fill: '#c8102e', sw: 0 })}${T(0, 24, 22, '11000 V', { fill: C.ink, sw: 0 })}</g>`;
  // street lamp on a bracket (left)
  g += `<path d="M${PX - 18},${ARMY + 300} q-90,-30 -150,10" stroke="#5d5d66" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${PX - 200},${ARMY + 302} h80 l-10,22 h-60z" fill="#44444f" stroke="${C.ink}" stroke-width="4"/><ellipse cx="${PX - 160}" cy="${ARMY + 326}" rx="34" ry="9" fill="${lampOn > .5 ? '#fff4b0' : '#666'}" stroke="${C.ink}" stroke-width="3"/>`;
  if (lampOn > 0) g += `<path d="M${PX - 190},${ARMY + 330} L${PX - 130},${ARMY + 330} L${PX + 160},${PGY + 70} L${PX - 480},${PGY + 70}Z" fill="#ffe9a0" opacity="${(.16 * lampOn).toFixed(2)}" style="mix-blend-mode:screen"/>` + lightPool(PX - 160, ARMY + 330, 90, 50, .9 * lampOn) + lightPool(PX - 160, PGY + 60, 380, 60, .5 * lampOn);
  // the kite on the bushings + its manjha down to Basim's hand
  if (o.kite === 'on') {
    g += kite15(KITE0.x + 4 * Math.sin(t * 6), KITE0.y, .62, 22 + 8 * Math.sin(t * 5), 1);
    if (o.str) g += `<path d="M${KITE0.x - 20},${KITE0.y + 40} Q${(KITE0.x + o.str[0]) / 2 + 40},${(KITE0.y + o.str[1]) / 2 + 80} ${o.str[0]},${o.str[1]}" stroke="${o.strHot ? '#fff27a' : '#f3f1e8'}" stroke-width="${o.strHot ? 5 : 3}" fill="none"/>`;
  }
  if (o.basim) g += o.basim;
  if (o.spark) g += zSparks(KITE0.x - 10, KITE0.y + 10, 1, t, o.spark, 3) + (o.spark > .6 ? zSparks(x + 81, y - 40, .8, t + .3, o.spark * .8, 9, 5) : '');
  if (o.boom) g += `<circle cx="${x + w / 2}" cy="${y + 40}" r="${(320 * o.boom).toFixed(0)}" fill="url(#bulbG)" opacity="${(1 - o.boom * .6).toFixed(2)}" style="mix-blend-mode:screen"/>` + zSparks(INS[3].x, INS[3].y, 1.8, t, 1 - o.boom * .5, 21, 9);
  if (o.snap && o.endSpark) g += zSparks((o.wEnd || {}).x, (o.wEnd || {}).y, 1.1, t, o.endSpark, 33, 8);
  if (o.smoke) for (let i = 0; i < 5; i++) { const p = (t * .5 + i / 5) % 1; g += `<circle cx="${x + w / 2 + 30 * Math.sin(i + t) + 60 * p}" cy="${y - 40 - 300 * p}" r="${30 + 50 * p}" fill="#6b6b74" opacity="${(o.smoke * .45 * (1 - p)).toFixed(2)}"/>`; }
  return g;
}
// Basim climbing the pole (lane coords): hands at height h above the foot. mode 'climb' | 'reach' | 'cling'
function basimOnPole(t, h, mode = 'climb', o = {}) {
  const s = .9, hx = PX - 10, hy = PGY - h, c = Math.sin(t * 7);
  const pose = p2 => {
    if (mode === 'climb') { p2.armL.ab = 2.2 + .5 * c; p2.armR.ab = 2.2 - .5 * c; p2.armL.el = p2.armR.el = .4; p2.legL.sw = .6 + .4 * c; p2.legR.sw = .6 - .4 * c; p2.legL.kn = p2.legR.kn = 1.0; p2.lean = .05; }
    else if (mode === 'reach') { p2.armL.ab = 2.4; p2.armL.el = .3; p2.armR.ab = 2.9 + .12 * Math.sin(t * 5); p2.armR.el = .05; p2.legL.sw = .7; p2.legR.sw = .3; p2.legL.kn = 1.1; p2.legR.kn = .6; p2.lean = .02; }
    else { p2.armL.ab = p2.armR.ab = 2.5; p2.armL.el = p2.armR.el = .5; p2.legL.sw = .9; p2.legR.sw = .7; p2.legL.kn = p2.legR.kn = 1.3; }
  };
  return basim({ x: hx - 4 + (o.dx || 0), y: hy + 400 * s + (o.dy || 0), s, t, move: 'idle', mt: t, yaw: o.yaw ?? .35, expr: o.expr || 'determined', amp: o.amp || 0, pose });
}
// string lights across the gali (d = 1.15): on = 0..1
function galiLights(t, on = 1) {
  let g = '';
  [[-700, 520, 60], [420, 470, 70], [2050, 560, 60], [3000, 600, 60]].forEach(([x0, y0, sag], j) => {
    const x1 = x0 + 900; g += `<path d="M${x0},${y0} Q${(x0 + x1) / 2},${y0 + sag * 2} ${x1},${y0}" stroke="#2a2030" stroke-width="3" fill="none"/>`;
    for (let i = 1; i < 12; i++) { const k = i / 12, x = lerp(x0, x1, k), yy = y0 + 4 * sag * k * (1 - k); const tw = (Math.floor(t * 3 + i + j) % 3) ? 1 : .6; g += bulb(x, yy + 10, MCOL[(i + j) % MCOL.length], on * tw); }
  });
  return g;
}
// warm lit windows in the house row (d = 1.3) — light comes from inside at dusk
function rowWindows(on = 1) {
  if (on <= 0) return '';
  let g = ''; [[-160, 730], [250, 760], [1150, 700], [1600, 760], [2050, 820], [2500, 860]].forEach(([x, y]) => g += `<rect x="${x}" y="${y}" width="96" height="120" fill="#ffd96a" opacity="${(.55 * on).toFixed(2)}" style="mix-blend-mode:screen"/>` + lightPool(x + 48, y + 60, 120, 100, .45 * on));
  return g;
}
// the whole dusk gali. o.lights (0..1), o.gill (gillHouse options), o.pole (tPole options), o.inner (extra lane svg under the cast)
function gali15(t, cam, o = {}) {
  const lights = o.lights ?? 1;
  const S = dhalaan(t, cam, { eve: 1, motes: false, dogZ: true, rowInner: gillHouse(t, Object.assign({ id: 'g15' }, o.gill || {})) + rowWindows(lights), inner: o.inner || '' });
  let back = S.back + `<rect width="1080" height="1920" fill="#5a3a7a" opacity=".24" style="mix-blend-mode:multiply"/>` + `<rect width="1080" height="1920" fill="#ff9a5a" opacity=".07" style="mix-blend-mode:screen"/>`;
  back += layer(1.15, cam, galiLights(t, lights));
  back += layer(1, cam, tPole(t, Object.assign({ lamp: lights }, o.pole || {})));
  const dark = 1 - lights;
  return { back, front: S.front + (dark > 0 ? `<rect width="1080" height="1920" fill="#0c0f2e" opacity="${(.5 * dark).toFixed(2)}" style="mix-blend-mode:multiply"/>` : '') };
}
// Baba on the charpai in front of the house, wrapped in a shawl-razai (he has a cold): seat point at lane x BBX
const charpaiLane = cx => { const y = G(cx) + 46; return `<g transform="rotate(${SLA.toFixed(2)} ${cx} ${y})">${charpaiR(cx, y)}</g>`; };
const babaSeat = () => ({ x: BBX - 20, y: G(BBX) + 46 - 128 });
function babaOn(cam, t, o = {}) {
  const st = babaSeat(), p = proj(1, cam, st.x, st.y);
  const sn = o.sneeze || 0;   // 0..1 sneeze jolt
  let g = babaK(Object.assign({ x: p.x, y: p.y, s: 1.0 * p.s, t, move: 'sit', mt: 5, yaw: .35, expr: 'tired' }, o));
  g += razai(p.x + 6 * p.s, p.y - 20 * p.s - 30 * sn * p.s, .5 * p.s, t, { wob: sn > 0 ? 1 : 0, up: -.15 });
  // a tissue box + a steaming cup on the charpai
  const q = proj(1, cam, BBX + 160, G(BBX) + 46 - 150);
  g += `<g transform="translate(${q.x.toFixed(1)},${q.y.toFixed(1)}) scale(${(q.s * .9).toFixed(3)})"><rect x="-40" y="-50" width="80" height="50" rx="6" fill="#7fc8f0" stroke="${C.ink}" stroke-width="4"/><path d="M-12,-50 q12,-36 24,0" fill="#fff" stroke="${C.ink}" stroke-width="3"/></g>`;
  return g;
}
// "ACHHOO!" spray in front of Baba's face (screen coords)
function sneezeFx(x, y, s, k) {
  if (k <= 0 || k >= 1) return '';
  let g = ''; for (let i = 0; i < 12; i++) { const a = -.5 + hs(i + 3) * 1.0, r = (60 + 420 * k) * (0.5 + .5 * hs(i + 9)) * s; g += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r * .6).toFixed(1)}" r="${(7 * s * (1 - k * .5)).toFixed(1)}" fill="#cfefff" stroke="#2f7fd6" stroke-width="2" opacity="${(1 - k).toFixed(2)}"/>`; }
  return g + `<g transform="translate(${(x + 200 * s).toFixed(1)},${(y - 120 * s).toFixed(1)}) scale(${(s * back(clamp(k * 4))).toFixed(3)})">${burst(0, 0, 150, '#fff', 'AAACHHOO!', 52, -6, 1 - seg(k, .7, 1))}</g>`;
}
const tear1 = (x, y, s, k) => k > 0 && k < 1 ? `<path transform="translate(${x.toFixed(1)},${(y + 160 * s * k * k).toFixed(1)}) scale(${(s * 1.4).toFixed(3)})" d="M0,-16 q10,16 0,26 q-10,-10 0,-26Z" fill="#7fd0ff" stroke="#2f7fd6" stroke-width="2.5"/>` : '';
// a little "power cut" bulb icon + label
const darkStars = (t, op) => { if (op <= 0) return ''; let g = ''; for (let i = 0; i < 26; i++) g += `<circle cx="${(hs(i + 70) * 1080).toFixed(0)}" cy="${(hs(i + 90) * 520 + 20).toFixed(0)}" r="${2 + 2 * hs(i)}" fill="#fff" opacity="${(op * (.5 + .5 * Math.sin(t * 3 + i))).toFixed(2)}"/>`; return g; };
