/* 2026-12-25 FLAGSHIP: "This Calgary park was once an informal dump" (Confederation Park, the North Hill Coulee) · Calgary Insight ORIGINS.
 * Lead identity Storyteller: real 3D relief of the North Hill area (Terrain Tiles / Mapzen, zoom 15, smoothed, heights stretched 6x) drawn with
 * three.js, draped with City of Calgary open data (Street Centreline 4dx8-rtm5, Parks Sites kami-qbfh, Community District Boundaries) and OSM.
 * Borrowed: Data Explainer (kinetic hook, counters, stamps), Civic Analyst (document card, plan stamp, schematic cross-section, source lines).
 * --param cut=short|wide · --param thumb=1 · --param vd=<measured line lengths, 16 values>. --assets assets/ */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 110, hook: 132, stampY: 150, chip: 46, pin: 44 } : { hookY: 300, hook: 140, stampY: 330, chip: 54, pin: 50 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.6, 6.2, 3.6, 6.0, 7.4, 5.0, 3.9, 4.2, 3.9, 4.6, 5.0, 5.0, 5.8, 4.6, 2.4, 2.8];
const LINES = {
 L0: 'This Calgary park was once an informal dump.',
 L1: "Today it's Confederation Park. And this Christmas, the Lions Festival of Lights is glowing at its golf course.",
 L2: 'But before nineteen sixty-seven, this was the North Hill Coulee.',
 L3: 'A rough, steep ravine. People used it as an informal dump, for grazing cattle, and as a water source.',
 L4: 'Around it, new neighbourhoods filled in: Capitol Hill in the late nineteen forties, then Cambrian Heights and Rosemont in the late fifties.',
 L5: 'By nineteen sixty-one, City planners had recommended turning the coulee into a regional park.',
 L6: "And neighbours saw a deadline coming: Canada's hundredth birthday.",
 L7: 'They formed a society to push for the park, and raised money to build it.',
 L8: 'Crews smoothed the jagged coulee walls into gentle, rolling hills.',
 L9: 'Nine hundred and thirty-eight trees were planted, for a hundred years of Confederation.',
 L10: "And the creek was reshaped, with ponds, to work as part of the area's storm water system.",
 L11: 'On August seventh, nineteen sixty-seven, the old coulee opened as Confederation Park.',
 L12: 'A fifty-year time capsule was sealed there that year. It was opened on Canada Day, twenty seventeen.',
 L13: "A ravine where people dumped their junk became Calgary's birthday present to Canada.",
 Q: 'Did you know people once dumped junk here?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 14, C: 15 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = WIDE ? ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12','L13','Q','C'] : ['L0','L1','L2','L3','L4','L5','L6','L8','L9','L11','L13','Q','C'];
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 }), sc = S.scenes;
const GOLD = '#f2b632', ORANGE = '#f7931e', NAVY = '#0b1f3a', INK = '#070d18', GLOW = '#ffcf86', CREEK = '#62aae8', SEP = '#d9b36c';
const lp = (a, b, t) => a + (b - a) * t, ease = (t, a, b, e) => M.seg(t, a, b, e), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ---------- 3D relief ----------
let T3, R, SCN, CAM, U, HGT; const EX = 10, ZB = 1080, Z = h => (h - ZB) / 1000 * EX;
const hAt = (x, y) => { const t = window.TERR, i = cl((x - t.x0) / t.st, 0, t.nx - 1.001), j = cl((y - t.y0) / t.st, 0, t.ny - 1.001), a = i | 0, b = j | 0, fx = i - a, fy = j - b, k = b * t.nx + a;
  return lp(lp(HGT[k], HGT[k + 1], fx), lp(HGT[k + t.nx], HGT[k + t.nx + 1], fx), fy); };
const KPX = .5; // texture pixels per metre
function cv(fn) { const t = window.TERR, c = document.createElement('canvas'); c.width = Math.round((t.x1 - t.x0) * KPX); c.height = Math.round((t.y1 - t.y0) * KPX); const g = c.getContext('2d');
  const X = x => (x - t.x0) * KPX, Y = y => (t.y1 - y) * KPX; fn(g, X, Y, c); return c; }
const ring = (g, X, Y, r) => r.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])));
function baseCanvas() { return cv((g, X, Y, c) => { const t = window.TERR, im = g.createImageData(c.width, c.height);
  for (let py = 0; py < c.height; py++) for (let px = 0; px < c.width; px++) { const x = t.x0 + px / KPX, y = t.y1 - py / KPX, e = 6, d = 10;
    const dx = (hAt(x + d, y) - hAt(x - d, y)) / (2 * d) * e, dy = (hAt(x, y + d) - hAt(x, y - d)) / (2 * d) * e, n = Math.hypot(dx, dy, 1);
    let s = (-dx * -.55 + -dy * .55 + .62) / n / 1.0; s = cl(.25 + .75 * s, 0, 1.15); const k = (py * c.width + px) * 4, v = Math.round(cl(s / 1.15) * 255); im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 255; }
  g.putImageData(im, 0, 0); }); }
function streetCanvas() { return cv((g, X, Y) => { g.lineJoin = g.lineCap = 'round';
  // R: streets by class
  g.strokeStyle = '#ff0000'; window.AREA.streets.forEach(([k, P]) => { g.lineWidth = [0, 2.2, 3.0, 4.4, 5.6][k]; g.beginPath(); ring(g, X, Y, P); g.stroke(); });
  g.globalCompositeOperation = 'lighter';
  // G: park outline
  g.strokeStyle = '#00ff00'; g.lineWidth = 8; window.AREA.parks.conf.forEach(po => po.forEach(r => { g.beginPath(); ring(g, X, Y, r); g.closePath(); g.stroke(); }));
  // B: community outlines
  g.strokeStyle = '#0000ff'; g.lineWidth = 3; window.GEO.communities.items.forEach(it => it.polys.forEach(p => p.forEach(r => { g.beginPath(); ring(g, X, Y, r); g.stroke(); }))); }); }
const COM = n => window.GEO.communities.items.find(i => i.name.toUpperCase() === n);
function maskCanvas() { return cv((g, X, Y) => { g.globalCompositeOperation = 'lighter';
  const F = (polys, col) => { g.fillStyle = col; polys.forEach(p => { g.beginPath(); p.forEach(r => ring(g, X, Y, r)); g.fill('evenodd'); }); };
  F(COM('CAPITOL HILL').polys, '#ff0000'); F(COM('CAMBRIAN HEIGHTS').polys, '#00ff00'); F(COM('ROSEMONT').polys, '#00ff00');
  F(window.AREA.parks.conf, '#0000ff'); }); }
function parksCanvas() { return cv((g, X, Y) => { g.fillStyle = '#fff'; window.AREA.parks.other.concat(window.AREA.parks.west).forEach(p => { g.beginPath(); p.forEach(r => ring(g, X, Y, r)); g.fill('evenodd'); });
  g.fillStyle = '#ff0'; window.AREA.golf.forEach(q => g.fillRect(X(q[0]) - 7, Y(q[1]) - 7, 14, 14)); }); }

window.PRELOAD = async () => {
  await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©')));
  for (const f of ['terrain.js', 'area.js']) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  T3 = await import('file:///home/claude/lib/acquired/vendor/three/build/three.module.js');
  const t = window.TERR, bin = atob(t.b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  HGT = Float32Array.from(new Uint16Array(u8.buffer), v => v / 4 + 900);
  const cvs = document.createElement('canvas'); R = new T3.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = T3.LinearSRGBColorSpace;
  SCN = new T3.Scene(); CAM = new T3.PerspectiveCamera(45, W / H, .02, 60); CAM.up.set(0, 0, 1);
  const tex = (c, a = 8) => { const x = new T3.CanvasTexture(c); x.anisotropy = a; x.colorSpace = T3.NoColorSpace; x.generateMipmaps = true; x.minFilter = T3.LinearMipmapLinearFilter; return x; };
  U = { base: { value: tex(baseCanvas()) }, st: { value: tex(streetCanvas()) }, mk: { value: tex(maskCanvas(), 2) }, pk: { value: tex(parksCanvas(), 2) },
    night: { value: 1 }, sepia: { value: 0 }, sK: { value: 1 }, sC: { value: 1 }, sN: { value: 1 }, sO: { value: 1 }, parkFill: { value: 0 }, outl: { value: 0 }, comm: { value: 0 }, dim: { value: 1 }, wild: { value: 0 },
    eye: { value: new T3.Vector3() }, fog: { value: new T3.Color('#1a2440') }, fogN: { value: 4 }, fogF: { value: 12 } };
  const SD = 2, mx = Math.floor((t.nx - 1) / SD) + 1, my = Math.floor((t.ny - 1) / SD) + 1;
  const geo = new T3.BufferGeometry(), n = mx * my, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = new Uint32Array((mx - 1) * (my - 1) * 6);
  for (let j = 0, k = 0; j < my; j++) for (let i = 0; i < mx; i++, k++) { const gi = i * SD, gj = j * SD; pos.set([(t.x0 + gi * t.st) / 1000, (t.y0 + gj * t.st) / 1000, Z(HGT[gj * t.nx + gi])], k * 3); uv.set([gi / (t.nx - 1), gj / (t.ny - 1)], k * 2); }
  for (let j = 0, k = 0; j < my - 1; j++) for (let i = 0; i < mx - 1; i++) { const a = j * mx + i; idx.set([a, a + 1, a + mx, a + 1, a + mx + 1, a + mx], k); k += 6; }
  geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setAttribute('uv', new T3.BufferAttribute(uv, 2)); geo.setIndex(new T3.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const VS = 'varying vec3 p; varying vec2 u; void main(){ p=position; u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
  SCN.add(new T3.Mesh(geo, new T3.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `varying vec3 p; varying vec2 u; uniform sampler2D base,st,mk,pk; uniform float night,sepia,sK,sC,sN,sO,parkFill,outl,comm,dim,wild; uniform vec3 eye,fog; uniform float fogN,fogF;
    float h1(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
    void main(){ float s=texture2D(base,u).r; vec3 m=texture2D(mk,u).rgb; vec3 sl=texture2D(st,u).rgb; vec2 pkv=texture2D(pk,u).rg;
      vec3 day=vec3(.80,.78,.70)*(.55+.62*s); day=mix(day,vec3(.48,.62,.40)*(.6+.55*s),pkv.r*.7); day=mix(day,vec3(.50,.66,.42)*(.6+.55*s),pkv.g*.8);
      vec3 nt=vec3(.10,.13,.21)*(.45+1.0*s); nt=mix(nt,vec3(.07,.13,.12)*(.5+.9*s),max(pkv.r,pkv.g)*.6);
      vec3 sp=vec3(.66,.52,.34)*(.45+.75*s);
      vec3 c=mix(day,nt,night); c=mix(c,sp,sepia);
      vec3 pf=mix(vec3(.36,.60,.30)*(.6+.6*s),vec3(.06,.16,.10)*(.5+1.0*s),night); c=mix(c,pf,m.b*parkFill);
      c=mix(c,c*.7+vec3(.35,.25,.12)*.4,m.b*wild);
      float cell=h1(floor(u*vec2(70.,60.))); float vis=step(cell,sK);
      float inC=m.r, inN=m.g, ot=clamp(1.-inC-inN,0.,1.); float reveal=max(max(inC*sC,inN*sN),ot*sO); vis*=reveal;
      vec3 scol=mix(mix(vec3(.30,.30,.34),vec3(1.,.78,.46)*1.1,night),vec3(.35,.25,.15),sepia);
      c=mix(c,scol,sl.r*vis*mix(.7,.8,night));
      c=mix(c,c*.45,m.b*night*(1.-parkFill));
      c=mix(c,vec3(1.,.74,.20),sl.g*outl);
      c=mix(c,vec3(1.,.86,.55),sl.b*comm*.8*max(inC,inN));
      c*=dim; float d=distance(p,eye); c=mix(c,fog,smoothstep(fogN,fogF,d)*.9);
      gl_FragColor=vec4(c,1.); }` })));
};
const view = (x, y, dist, brg, pitch, fov) => ({ x, y, dist, brg, pitch, fov: fov || (WIDE ? 40 : 54) });
const mixv = (a, b, p) => { const o = {}; for (const k in a) o[k] = lp(a[k], b[k], p); return o; };
function shot(c, v, o = {}) {
  const b = v.brg * Math.PI / 180, pt = v.pitch * Math.PI / 180, dx = Math.sin(b), dy = Math.cos(b); v = Object.assign({ z: Z(hAt(v.x * 1000, v.y * 1000)) }, v);
  CAM.position.set(v.x - dx * Math.cos(pt) * v.dist, v.y - dy * Math.cos(pt) * v.dist, v.z + Math.sin(pt) * v.dist); if (v.pitch > 80) CAM.up.set(dx, dy, 0); else CAM.up.set(0, 0, 1);
  CAM.fov = v.fov; CAM.updateProjectionMatrix(); CAM.lookAt(v.x, v.y, v.z); CAM.updateMatrixWorld(); U.eye.value.copy(CAM.position);
  const nt = o.night ?? 1, sp = o.sepia || 0; U.night.value = nt; U.sepia.value = sp; U.sK.value = o.sK ?? 1; U.sC.value = o.sC ?? 1; U.sN.value = o.sN ?? 1; U.sO.value = o.sO ?? 1; U.parkFill.value = o.parkFill || 0; U.outl.value = o.outl || 0; U.comm.value = o.comm || 0; U.dim.value = o.dim ?? 1; U.wild.value = o.wild || 0;
  const fogc = new T3.Color(nt > .5 ? '#16203a' : (sp > .5 ? '#c9a77a' : '#c6d2de')); U.fog.value.copy(fogc); U.fogN.value = v.dist * 1.6 + 1; U.fogF.value = v.dist * 3.5 + 4;
  R.setClearColor(0x000000, 0);
  { const g = c.createLinearGradient(0, 0, 0, H * .6); if (nt > .5) { g.addColorStop(0, '#050913'); g.addColorStop(1, '#22325a'); } else if (sp > .5) { g.addColorStop(0, '#6e5a44'); g.addColorStop(1, '#e0c193'); } else { g.addColorStop(0, '#5d8fc4'); g.addColorStop(1, '#dfe8f0'); } c.fillStyle = g; c.fillRect(0, 0, W, H); }
  R.render(SCN, CAM); c.drawImage(R.domElement, 0, 0, W, H);
  if (v.pitch < 35) { const g = c.createLinearGradient(0, 0, 0, H * .42); g.addColorStop(0, 'rgba(7,13,24,.6)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } }
const P = (x, y, lift = 0) => { const q = new T3.Vector3(x, y, Z(hAt(x * 1000, y * 1000)) + lift).project(CAM); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, ok: q.z < 1 && q.z > -1 }; };
const Pm = (q, lift) => P(q[0] / 1000, q[1] / 1000, lift);

// ---------- furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.25, `rgba(7,13,24,${a})`); g.addColorStop(.75, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || (WIDE ? 104 : 116), y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1452 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const MAPC = c => note(c, WIDE ? 'Map: © OpenStreetMap contributors · Contains information licensed under the Open Government Licence – City of Calgary · Terrain Tiles (Mapzen; NRCan elevation)' : 'Map: © OpenStreetMap contributors · City of Calgary Open Data · Terrain Tiles (Mapzen)', 0);
const SRC = (c, s) => note(c, s, 1);
const pin = (c, x, y, s, k, o = {}) => { if (k <= 0) return; const p = P(x, y); if (!p.ok) return; const dy = o.dy ?? (WIDE ? -90 : -110), size = o.size || L.pin, r = Math.min(1, k); c.save(); c.globalAlpha = r; c.strokeStyle = o.color || GOLD; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; const X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w); const Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.86)'; c.fill(); c.strokeStyle = o.color || GOLD; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 150 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };
const label3 = (c, q, s, k, o = {}) => { if (k <= 0) return; const p = Pm(q, .01); if (!p.ok) return; M.text(c, s, p.x + (o.dx || 0), p.y + (o.dy || 0), { size: o.size || (WIDE ? 40 : 46), weight: 800, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k), stroke: 7, strokeColor: '#06101f', maxW: o.maxW }); };

// golf lights, trees, creek helpers
const SPR = {}; const LCOL = ['#ff5a4f', '#5dff8a', '#ffd34f', '#ffffff', '#6fb8ff', '#ff9ad6'];
function lights(c, t, k, size = 1) { if (k <= 0) return; const q = M.rng(11), G = window.AREA.golf; c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < G.length * 3; i++) { const r1 = q(), r2 = q(), r3 = q(), gi = G[i % G.length]; if (r1 > k * 1.05) continue; const p = Pm([gi[0] + (r2 - .5) * 24, gi[1] + (r3 - .5) * 24], .004); if (!p.ok) continue;
    const tw = .55 + .45 * Math.sin(t * (2 + r2 * 3) + r3 * 9), col = LCOL[(i * 7 + (r2 * 6 | 0)) % 6], rr = (2.8 + r3 * 3.2) * size * (WIDE ? .9 : 1);
    const spr = SPR[col] || (SPR[col] = (() => { const o = document.createElement('canvas'); o.width = o.height = 64; const x = o.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return o; })()); c.globalAlpha = .55 * tw * Math.min(1, k * 2); c.drawImage(spr, p.x - rr * 5, p.y - rr * 5, rr * 10, rr * 10);
    c.globalAlpha = tw; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, rr * .6, 0, 7); c.fill(); } c.restore(); }
function trees(c, k, night = 0) { if (k <= 0) return; const q = M.rng(21), T = window.AREA.treepts, pts = [];
  for (let i = 0; i < T.length; i++) { const a = q(), b = q(); if (a > .55) continue; const on = cl((k * 1.2 - b * .9) / .25); if (on <= 0) continue; const p = Pm([T[i][0] + (a - .3) * 18, T[i][1] + (b - .5) * 18], 0); if (p.ok) pts.push([p, on, a]); }
  pts.sort((u, v) => u[0].y - v[0].y); const sz = WIDE ? 10 : 13;
  pts.forEach(([p, on, a]) => { const s = sz * (.7 + a * .8) * M.ease.outBack(on); c.fillStyle = night ? '#1c3b2a' : '#3e6b35'; c.fillRect(p.x - s * .12, p.y - s * .9, s * .24, s * .9); c.fillStyle = night ? '#2a5a3c' : (a > .3 ? '#5f9a46' : '#4c8a3d'); c.beginPath(); c.arc(p.x, p.y - s * 1.3, s * .75, 0, 7); c.fill(); }); }
function creekPath(c, k, col = CREEK, w = 6) { const C = window.AREA.creek; if (k <= 0) return; c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.shadowColor = col; c.shadowBlur = 14; c.beginPath(); const n = Math.max(2, Math.round(C.length * k));
  for (let i = 0; i < n; i++) { const p = Pm(C[i], .003); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } c.stroke(); c.restore(); }

// ---------- views (km) ----------
const V0a = view(-1.20, 3.30, WIDE ? 2.2 : 2.7, 48, WIDE ? 30 : 36), V0b = view(-0.95, 3.48, WIDE ? 2.0 : 2.45, 42, WIDE ? 32 : 38);
const GOLFV = view(-1.80, 3.62, WIDE ? 1.7 : 2.1, -30, WIDE ? 34 : 40), GOLFV2 = view(-1.92, 3.70, WIDE ? 1.4 : 1.8, -38, WIDE ? 36 : 42);
const PLAN = view(-1.0, WIDE ? 3.5 : 3.45, WIDE ? 3.2 : 3.9, 0, 82), PLAN2 = view(-0.95, WIDE ? 3.6 : 3.55, WIDE ? 2.8 : 3.5, 0, 76);
const DOWN = view(-0.95, 3.48, WIDE ? .80 : .95, 38, 20), DOWN2 = view(-0.72, 3.64, WIDE ? .76 : .90, 46, 21);
const OBL = view(-0.85, 3.5, WIDE ? 2.2 : 2.8, -20, 40), OBL2 = view(-0.80, 3.55, WIDE ? 1.9 : 2.5, -8, 44);
const WIDEV = view(-1.25, 3.55, WIDE ? 3.0 : 3.9, 28, 34), WIDEV2 = view(-1.1, 3.6, WIDE ? 2.7 : 3.5, 40, 36);
const PARKC = [-0.85, 3.52], GOLFC = [-1.95, 3.72];

// ---------- scenes ----------
const D = {
  L0: (c, t, d) => { const p = t / d; shot(c, mixv(V0a, V0b, ease(t, 0, d + 3, 'linear')), { night: 1, outl: ease(t, 0, 1.6, 'outCubic'), sO: 1 });
    band(c, WIDE ? 40 : 200, WIDE ? 560 : 900, .5); M.kinetic(c, 'This park was an informal dump', t, CX, L.hookY, { size: WIDE ? 136 : 140, maxW: WIDE ? 1500 : 880, t0: -.12, every: .12, weight: 900, highlight: ['dump'], accent: ORANGE });
    pin(c, PARKC[0], PARKC[1], 'CONFEDERATION PARK', ease(t, 1.1, 1.5, 'outBack'), { dy: WIDE ? 120 : 190 }); MAPC(c); },
  L1: (c, t, d) => { const p = ease(t, 0, d * .5, 'inOutCubic'); shot(c, mixv(mixv(V0b, GOLFV, p), GOLFV2, ease(t, d * .5, d, 'linear')), { night: 1, outl: 1 });
    lights(c, t, ease(t, d * .25, d * .75, 'linear'));
    pin(c, GOLFC[0], GOLFC[1] + .12, 'CONFEDERATION PARK GOLF COURSE', ease(t, d * .45, d * .45 + .35, 'outBack'), { dy: WIDE ? -120 : -170, size: WIDE ? 40 : 44 });
    pin(c, PARKC[0] + .25, PARKC[1] + .1, 'CONFEDERATION PARK', ease(t, .1, .4, 'outBack') * (1 - ease(t, d * .4, d * .55)), { dy: WIDE ? -110 : -150 });
    band(c, WIDE ? 90 : 250, WIDE ? 300 : 500, .45); chip(c, 'LIONS FESTIVAL OF LIGHTS · THIS CHRISTMAS', L.stampY, ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? L.chip : 44 });
    SRC(c, 'Lights: illustration · Source: Tourism Calgary, 2026'); MAPC(c); },
  L2: (c, t, d) => { const r = ease(t, .1, d * .75, 'inOutCubic'); shot(c, mixv(GOLFV2, OBL, ease(t, 0, d, 'inOutCubic')), { night: 1 - r, sepia: r, sK: 1 - r, outl: 1 - r * .6, wild: r });
    lights(c, t, 1 - ease(t, 0, .6)); band(c, WIDE ? 90 : 250, WIDE ? 470 : 760, .45);
    big(c, 'BEFORE 1967', t, d * .25, { size: WIDE ? 120 : 130, color: SEP, y: L.stampY - 10 });
    label3(c, [-850, 3480], 'NORTH HILL COULEE', ease(t, d * .55, d * .55 + .4), { size: WIDE ? 52 : 60, color: '#fff2d2' }); SRC(c, 'Source: City of Calgary'); MAPC(c); },
  L3: (c, t, d) => { shot(c, mixv(DOWN, DOWN2, t / d), { night: 0, sepia: 1, sK: 0, wild: 1 });
    junk(c, t, d); creekPath(c, 1, '#7cb6d8', 5);
    const y0 = L.stampY; chip(c, 'INFORMAL DUMP', y0, ease(t, d * .30, d * .30 + .3, 'outBack'), { bg: ORANGE, color: NAVY }); chip(c, 'CATTLE GRAZING', y0 + (WIDE ? 80 : 96), ease(t, d * .55, d * .55 + .3, 'outBack'), { bg: '#fff2d2', color: NAVY }); chip(c, 'WATER SOURCE', y0 + (WIDE ? 160 : 192), ease(t, d * .78, d * .78 + .3, 'outBack'), { bg: '#9fd0f0', color: NAVY });
    const k = ease(t, d * .03, d * .40, 'linear') * (1 - ease(t, d * .46, d * .54)); if (k > 0) { const w = WIDE ? 620 : 760; M.doc(c, { x: WIDE ? W - w - 70 : CX - w / 2, y: WIDE ? 470 : 820, w, h: WIDE ? 330 : 380, p: k, title: 'The Albertan · Sept. 30, 1965', quote: "“Ravine ‘dump’ to be beautified”", size: WIDE ? 40 : 48, source: "Headline cited in the City of Calgary's Confederation Park Management Plan (2011)", accent: GOLD }); }
    SRC(c, 'Icons: illustration · Source: City of Calgary, Confederation Park Management Plan (2011)'); MAPC(c); },
  L4: (c, t, d) => { const p = ease(t, 0, .9, 'inOutCubic'); shot(c, mixv(mixv(DOWN2, PLAN, p), PLAN2, ease(t, .9, d) * .5), { night: lp(0, .15, p), sepia: lp(1, .55, p), sK: 1, sC: ease(t, d * .15, d * .45), sN: ease(t, d * .55, d * .85), sO: .12, comm: 1, wild: .6, outl: .6 });
    pin(c, -1.10, 2.80, 'CAPITOL HILL · LATE 1940s', ease(t, d * .18, d * .18 + .35, 'outBack'), { dy: WIDE ? -70 : -90, size: WIDE ? 40 : 44 });
    pin(c, -1.25, 4.45, 'CAMBRIAN HEIGHTS · LATE 1950s', ease(t, d * .58, d * .58 + .35, 'outBack'), { dy: WIDE ? -70 : -90, size: WIDE ? 40 : 44 });
    pin(c, -0.55, 3.95, 'ROSEMONT · LATE 1950s', ease(t, d * .70, d * .70 + .35, 'outBack'), { dy: WIDE ? -150 : -230, dx: WIDE ? 140 : 60, size: WIDE ? 40 : 44 });
    north(c, p); SRC(c, 'Source: City of Calgary, Confederation Park Management Plan (2011)'); MAPC(c); },
  L5: (c, t, d) => { shot(c, mixv(PLAN2, PLAN, ease(t, 0, d, 'inOutCubic') * .4), { night: .15, sepia: .55, sK: 1, sO: .5, outl: 0, wild: .6 });
    planOutline(c, ease(t, d * .15, d * .7, 'inOutCubic')); band(c, WIDE ? 90 : 250, WIDE ? 420 : 700, .5);
    big(c, 'BY 1961', t, .1, { size: WIDE ? 110 : 120, color: '#fff', y: L.stampY - 10 }); chip(c, 'CITY PLANNERS: MAKE IT A REGIONAL PARK', L.stampY + (WIDE ? 130 : 150), ease(t, d * .5, d * .5 + .35, 'outBack'), { bg: GOLD, color: NAVY, size: WIDE ? L.chip : 44 });
    north(c, 1); SRC(c, 'Source: City of Calgary, Confederation Park Management Plan (2011)'); MAPC(c); },
  L6: (c, t, d) => { shot(c, mixv(OBL, OBL2, t / d), { night: .2, sepia: .5, sK: 1, outl: .8, wild: .6, dim: .55 });
    c.fillStyle = 'rgba(7,13,24,.45)'; c.fillRect(0, 0, W, H);
    M.timeline(c, { x: WIDE ? 360 : 140, y: WIDE ? 720 : 1150, w: WIDE ? 1200 : 680, from: 1961, to: 1967, p: ease(t, .1, d * .6, 'inOutCubic'), events: [{ year: 1961, label: 'Park recommended' }, { year: 1967, label: "Canada's centennial" }], size: WIDE ? 44 : 48, labelW: WIDE ? 380 : 330 });
    M.counter(c, 100, ease(t, d * .25, d * .85), CX, WIDE ? 240 : 450, { size: WIDE ? 260 : 300, weight: 900, slam: true, color: '#fff', accent: GOLD });
    chip(c, "CANADA'S CENTENNIAL · 1967", WIDE ? 560 : 820, ease(t, d * .75, d * .75 + .3, 'outBack'), { bg: GOLD, color: NAVY }); SRC(c, 'Source: City of Calgary'); },
  L7: (c, t, d) => { shot(c, mixv(PLAN2, PLAN, .4 + .3 * t / d), { night: .15, sepia: .55, sK: 1, sO: .5, outl: .9, wild: .6 });
    const q = M.rng(5), C = window.AREA.creek; for (let i = 0; i < 16; i++) { const a = q(), b = q(), ci = C[Math.floor(a * (C.length - 1))], side = b > .5 ? 1 : -1, k = ease(t, d * (.1 + i * .03), d * (.1 + i * .03) + .3, 'outBack'); if (k <= 0) continue;
      const p = Pm([ci[0] + side * 260 * (.8 + q() * .5), ci[1] - side * 190 * (.8 + q() * .5)], .01); c.save(); c.globalAlpha = Math.min(1, k); c.fillStyle = GOLD; c.beginPath(); c.arc(p.x, p.y - 16 * k, 13, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x, p.y - 16 * k); c.stroke(); c.restore(); }
    band(c, WIDE ? 90 : 250, WIDE ? 380 : 620, .5); chip(c, 'CENTENNIAL RAVINE PARK SOCIETY · 1965', L.stampY + (WIDE ? 60 : 0), ease(t, d * .25, d * .25 + .35, 'outBack'), { bg: '#fff', color: NAVY, size: WIDE ? L.chip : 42 });
    const fk = ease(t, d * .5, d * .95, 'inOutCubic'), bx = WIDE ? 660 : 190, bw = WIDE ? 600 : 640, by = L.stampY + (WIDE ? 160 : 120); if (t > d * .45) { c.fillStyle = 'rgba(6,14,28,.85)'; M.rr(c, bx, by, bw, 60, 30); c.fill(); c.fillStyle = GOLD; M.rr(c, bx + 6, by + 6, (bw - 12) * fk, 48, 24); c.fill(); M.text(c, 'RAISED MONEY', bx + bw / 2, by + 31, { size: 36, weight: 800, align: 'center', base: 'middle', color: fk > .5 ? NAVY : '#fff', shadow: false }); }
    north(c, 1); SRC(c, 'Source: City of Calgary; Confederation Park Management Plan (2011)'); MAPC(c); },
  L8: (c, t, d) => profile(c, t, d),
  L9: (c, t, d) => { shot(c, mixv(OBL, OBL2, t / d), { night: 0, sepia: .2, sK: 1, outl: .5, parkFill: ease(t, 0, d * .5) });
    trees(c, ease(t, d * .1, d * .9, 'linear')); band(c, WIDE ? 60 : 230, WIDE ? 470 : 760, .5);
    M.counter(c, 938, ease(t, d * .1, d * .85), CX, WIDE ? 90 : 270, { size: WIDE ? 190 : 210, weight: 900, slam: true, color: '#fff', accent: GOLD });
    chip(c, 'TREES · 100 YEARS OF CONFEDERATION', WIDE ? 310 : 520, ease(t, d * .3, d * .3 + .35, 'outBack'), { bg: '#7fd08a', color: NAVY, size: WIDE ? L.chip : 44 }); SRC(c, 'Trees: illustration · Source: City of Calgary Parks Annual Report, 1967'); MAPC(c); },
  L10: (c, t, d) => { shot(c, mixv(OBL2, OBL, t / d), { night: 0, sepia: 0, sK: 1, outl: .4, parkFill: 1 });
    storm(c, t, d); creekPath(c, 1, CREEK, 8); band(c, WIDE ? 90 : 250, WIDE ? 330 : 560, .5);
    chip(c, 'CREEK + PONDS: PART OF THE STORM WATER SYSTEM', L.stampY, ease(t, d * .35, d * .35 + .35, 'outBack'), { bg: CREEK, color: NAVY, size: WIDE ? L.chip : 38 }); SRC(c, 'Flow arrows: schematic · Source: City of Calgary, Confederation Park Management Plan (2011)'); MAPC(c); },
  L11: (c, t, d) => { shot(c, mixv(WIDEV, WIDEV2, t / d), { night: 0, sK: 1, outl: 1, parkFill: 1 }); trees(c, 1);
    const k = ease(t, d * .45, d * .45 + .3, 'outBack'); band(c, WIDE ? 60 : 230, WIDE ? 420 : 720, .5 * Math.min(1, k * 2));
    big(c, 'OPENED', t, d * .45, { size: WIDE ? 100 : 110, color: GOLD, y: L.stampY - 20 }); big(c, 'AUG. 7, 1967', t, d * .52, { size: WIDE ? 130 : 140, color: '#fff', y: L.stampY + (WIDE ? 100 : 110) });
    if (t > d * .45 && t < d * .45 + .12) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 0, W, H); }
    pin(c, PARKC[0], PARKC[1], 'CONFEDERATION PARK', ease(t, .2, .55, 'outBack'), { dy: WIDE ? 130 : 200 }); SRC(c, 'Source: City of Calgary, Confederation Park Management Plan (2011)'); MAPC(c); },
  L12: (c, t, d) => { shot(c, mixv(WIDEV2, OBL2, t / d), { night: 0, sK: 1, outl: .6, parkFill: 1, dim: .75 }); trees(c, 1);
    capsule(c, t, d); SRC(c, 'Capsule: illustration · Sources: City of Calgary; Global News, July 1, 2017'); MAPC(c); },
  L13: (c, t, d) => { const k = ease(t, 0, d * .5, 'inOutCubic'); shot(c, mixv(WIDEV2, V0a, ease(t, 0, d, 'inOutCubic') * .45), { night: k, sK: 1, outl: 1, parkFill: 1 }); lights(c, t, k * .6, .85);
    band(c, WIDE ? 60 : 230, WIDE ? 460 : 800, .5); big(c, 'FROM RAVINE DUMP', t, d * .2, { size: WIDE ? 100 : 104, color: SEP, y: L.stampY - 20 }); big(c, 'TO CENTENNIAL PARK', t, d * .45, { size: WIDE ? 100 : 104, color: '#fff', y: L.stampY + (WIDE ? 105 : 120), maxW: WIDE ? 1700 : 900 }); MAPC(c); },
  Q: (c, t, d) => { shot(c, mixv(V0a, V0b, .2 + .2 * t / d), { night: 1, outl: 1, parkFill: 1 }); lights(c, t, .45, .8);
    band(c, WIDE ? 40 : 200, WIDE ? 620 : 900, .5); M.kinetic(c, 'Did you know people once dumped junk here?', t, CX, L.hookY, { size: WIDE ? 120 : 124, maxW: WIDE ? 1500 : 860, weight: 900, every: .07, highlight: ['junk', 'here?'], accent: ORANGE }); MAPC(c); },
  C: (c, t, d) => { shot(c, mixv(V0a, V0b, .4 + .2 * t / d), { night: 1, outl: 1, parkFill: 1 }); lights(c, t, .45, .8); c.fillStyle = 'rgba(7,13,24,.5)'; c.fillRect(0, 0, W, H);
    M.closer(c, 'Junk here? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no?'] }); },
};
function junk(c, t, d) { const C = window.AREA.creek, at = (f, off) => { const i = Math.floor(f * (C.length - 1)); return [C[i][0] + off[0], C[i][1] + off[1]]; }, sz = WIDE ? 1 : 1.2;
  const items = [[.42, [-30, 25], 'heap', .50], [.50, [25, -20], 'tire', .54], [.36, [10, -30], 'barrel', .57], [.47, [-35, -10], 'bed', .60], [.62, [-45, 30], 'cow', .64], [.68, [30, 40], 'cow', .68], [.56, [8, 6], 'pail', .80]];
  items.sort((a, b) => Pm(at(b[0], b[1])).y - Pm(at(a[0], a[1])).y);
  items.forEach(([f, off, kind, t0]) => { const k = ease(t, d * t0, d * t0 + .35, 'outBack'); if (k <= 0) return; const p = Pm(at(f, off), 0); if (!p.ok) return; c.save(); c.translate(p.x, p.y); const s = sz * Math.min(1.15, k) * 2.0; c.scale(s, s);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 2, 34, 9, 0, 0, 7); c.fill();
    if (kind === 'heap') { c.fillStyle = '#7a6a55'; c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(-10, -42, 38, 0); c.fill(); c.fillStyle = '#5a4c3d'; [[-18, -14, 14, 8], [4, -22, 12, 10], [14, -10, 16, 7]].forEach(r => c.fillRect(...r)); c.strokeStyle = '#3c342c'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, -26); c.lineTo(10, -38); c.stroke(); }
    if (kind === 'tire') { c.strokeStyle = '#222'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, -12, 17, 13, 0, 0, 7); c.stroke(); }
    if (kind === 'barrel') { c.fillStyle = '#8b4a2b'; c.fillRect(-12, -36, 24, 36); c.fillStyle = '#5e321d'; c.fillRect(-12, -26, 24, 4); c.fillRect(-12, -12, 24, 4); }
    if (kind === 'bed') { c.strokeStyle = '#9a9a9a'; c.lineWidth = 4; c.strokeRect(-30, -16, 60, 12); c.beginPath(); c.moveTo(-30, -16); c.lineTo(-30, -34); c.moveTo(30, -16); c.lineTo(30, -28); c.stroke(); }
    if (kind === 'cow') { const bob = Math.sin(t * 2 + f * 9) * 1.5; c.fillStyle = '#5a3b26'; c.beginPath(); c.ellipse(0, -22 + bob * .3, 24, 12, 0, 0, 7); c.fill(); c.fillRect(-18, -14, 5, 14); c.fillRect(-6, -14, 5, 14); c.fillRect(8, -14, 5, 14); c.fillRect(16, -14, 5, 14); c.beginPath(); c.ellipse(28, -26 + bob, 9, 7, .3, 0, 7); c.fill(); c.fillStyle = '#efe6d6'; c.beginPath(); c.ellipse(-6, -24, 8, 5, 0, 0, 7); c.fill(); }
    if (kind === 'pail') { c.fillStyle = '#b8c2c8'; c.beginPath(); c.moveTo(-11, -22); c.lineTo(11, -22); c.lineTo(8, 0); c.lineTo(-8, 0); c.fill(); c.strokeStyle = '#8a959c'; c.lineWidth = 2; c.beginPath(); c.arc(0, -22, 11, Math.PI, 0); c.stroke(); }
    c.restore(); }); }
function planOutline(c, k) { if (k <= 0) return; c.save(); c.strokeStyle = GOLD; c.lineWidth = 6; c.setLineDash([18, 12]); c.lineDashOffset = -k * 60; c.shadowColor = GOLD; c.shadowBlur = 10;
  window.AREA.parks.conf.forEach(po => { const r = po[0], n = Math.max(2, Math.round(r.length * k)); c.beginPath(); for (let i = 0; i < n; i++) { const p = Pm(r[i], .002); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); } c.stroke(); }); c.restore();
  // planning sheet corner
  const a = Math.min(1, k * 2), x0 = WIDE ? W - 520 : 640, y0 = WIDE ? H - 360 : 1080; c.save(); c.globalAlpha = a * .92; c.translate(x0, y0); c.rotate(-.06); c.fillStyle = '#f3ecd9'; c.fillRect(0, 0, 420, 250); c.strokeStyle = '#9b8c6a'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(30, 70 + i * 28); c.lineTo(380 - (i % 2) * 90, 70 + i * 28); c.stroke(); }
  M.text(c, 'PLANNING', 30, 18, { size: 34, weight: 800, color: '#3a2f1c', shadow: false }); c.restore(); }
function profile(c, t, d) { // schematic cross-section across the coulee (real land profile at x = -0.9 km, today's shape)
  const Pr = window.AREA.profile, n = Pr.length, ys = Pr.map(q => q[1]), mn = Math.min(...ys), mx = Math.max(...ys);
  c.fillStyle = INK; c.fillRect(0, 0, W, H); const g0 = c.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#1c2a46'); g0.addColorStop(1, '#0a1222'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
  const x0 = WIDE ? 160 : 60, x1 = WIDE ? W - 160 : W - 120, top = WIDE ? 470 : 760, bot = WIDE ? 900 : 1260, m = ease(t, d * .3, d * .8, 'inOutCubic'), q = M.rng(4);
  const jag = []; for (let i = 0; i < n; i++) jag.push((q() - .5) * 2);
  const Y = (i) => { const h0 = (ys[i] - mn) / (mx - mn); // today's (smooth) shape
    const wall = Math.abs(ys[Math.min(n - 1, i + 1)] - ys[Math.max(0, i - 1)]) / (mx - mn) * 6; const steep = h0 < .55 ? Math.pow(h0 / .55, .45) * .55 : h0; const before = steep + jag[i] * .05 * cl(wall * 2) ;
    return bot - lp(before, h0, m) * (bot - top); };
  c.beginPath(); c.moveTo(x0, bot + 120); for (let i = 0; i < n; i++) c.lineTo(lp(x0, x1, i / (n - 1)), Y(i)); c.lineTo(x1, bot + 120); c.closePath();
  const g = c.createLinearGradient(0, top, 0, bot + 120); g.addColorStop(0, m > .5 ? '#6f9a52' : '#a98d5f'); g.addColorStop(.12, '#7b6448'); g.addColorStop(1, '#3a2c20'); c.fillStyle = g; c.fill();
  c.strokeStyle = m > .5 ? '#9fd07a' : '#e0c08a'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i < n; i++) { const X = lp(x0, x1, i / (n - 1)); i ? c.lineTo(X, Y(i)) : c.moveTo(X, Y(i)); } c.stroke();
  if (m > .55) { const q2 = M.rng(9); for (let i = 3; i < n - 3; i += 4) { const X = lp(x0, x1, i / (n - 1)), yy = Y(i), s = (WIDE ? 14 : 16) * (.7 + q2() * .5) * ease(m, .55, .9); c.fillStyle = '#3e6b35'; c.fillRect(X - 2, yy - s, 4, s); c.fillStyle = '#5f9a46'; c.beginPath(); c.arc(X, yy - s * 1.4, s * .7, 0, 7); c.fill(); } }
  band(c, WIDE ? 90 : 250, WIDE ? 400 : 680, .3);
  const lb = m < .5 ? 'BEFORE: JAGGED, STEEP WALLS' : 'AFTER: GENTLE, ROLLING HILLS'; chip(c, lb, L.stampY + (WIDE ? 40 : 60), 1, { bg: m < .5 ? SEP : '#9fd07a', color: NAVY, size: WIDE ? L.chip * 1.1 : 46 });
  M.text(c, 'CROSS-SECTION OF THE COULEE', CX, WIDE ? 330 : 520, { size: WIDE ? 40 : 44, weight: 700, align: 'center', color: '#cfe0f5' });
  note(c, 'Schematic · today\'s shape from Terrain Tiles (Mapzen); "before" drawn for illustration', 1); note(c, 'Source: City of Calgary', 0); }
function storm(c, t, d) { const C = window.AREA.creek, q = M.rng(17), k = ease(t, 0, .6);
  const hs = C.map(p => hAt(p[0], p[1])), down = hs[0] > hs[hs.length - 1] ? 1 : -1;
  c.save(); for (let i = 0; i < 70; i++) { const ci = Math.floor(q() * (C.length - 1)), side = q() > .5 ? 1 : -1, off = 200 + q() * 220, ph = (((t * (.35 + q() * .25) + q()) % 1) + 1) % 1;
    const a = [C[ci][0] + side * off * .62, C[ci][1] - side * off * .78], b = C[ci], u = M.ease.inOutCubic(ph), pt = [lp(a[0], b[0], u), lp(a[1], b[1], u)];
    const p = Pm(pt, .004), p2 = Pm([lp(a[0], b[0], Math.max(0, u - .08)), lp(a[1], b[1], Math.max(0, u - .08))], .004); if (!p.ok) continue;
    c.globalAlpha = k * Math.min(1, ph * 5, (1 - ph) * 5); c.strokeStyle = '#8fd0ff'; c.lineWidth = WIDE ? 4 : 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(p2.x, p2.y); c.lineTo(p.x, p.y); c.stroke(); c.fillStyle = '#d6f0ff'; c.beginPath(); c.arc(p.x, p.y, WIDE ? 4 : 5, 0, 7); c.fill(); }
  // flow along the creek, downhill
  for (let i = 0; i < 40; i++) { const ph = (((t * .18 + i / 40) % 1) + 1) % 1, f = down > 0 ? ph : 1 - ph, j = f * (C.length - 1), a0 = Math.floor(j), b0 = Math.min(C.length - 1, a0 + 1), u = j - a0, pt = [lp(C[a0][0], C[b0][0], u), lp(C[a0][1], C[b0][1], u)], p = Pm(pt, .005);
    c.globalAlpha = k; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(p.x, p.y, WIDE ? 3.5 : 4.5, 0, 7); c.fill(); } c.restore(); }
function capsule(c, t, d) { const p = Pm([PARKC[0] * 1000 + 80, PARKC[1] * 1000 + 40], 0); c.fillStyle = 'rgba(7,13,24,.4)'; c.fillRect(0, 0, W, H);
  const drop = ease(t, .1, d * .3, 'inCubic'), rise = ease(t, d * .62, d * .82, 'outBack'), depth = (WIDE ? 120 : 150);
  const y = p.y - (1 - drop) * (WIDE ? 380 : 520) + drop * depth * (1 - rise) - rise * (WIDE ? 40 : 60) + (rise > 0 ? 0 : 0); const sc2 = WIDE ? 1 : 1.2;
  // ground cut
  c.save(); c.fillStyle = 'rgba(70,52,34,.9)'; c.beginPath(); c.ellipse(p.x, p.y + 6, 70 * sc2, 18 * sc2, 0, 0, 7); c.fill(); c.restore();
  c.save(); if (drop >= 1 && rise <= 0) { c.beginPath(); c.rect(0, 0, W, p.y + 6); c.clip(); c.globalAlpha = .0; }
  c.translate(p.x, y); c.scale(sc2, sc2); const g = c.createLinearGradient(-30, 0, 30, 0); g.addColorStop(0, '#6d7a86'); g.addColorStop(.5, '#dfe7ee'); g.addColorStop(1, '#6d7a86'); c.fillStyle = g; M.rr(c, -30, -110, 60, 110, 26); c.fill(); c.fillStyle = '#4c5660'; c.fillRect(-30, -78, 60, 6); c.restore();
  M.timeline(c, { x: WIDE ? 360 : 140, y: WIDE ? 860 : 1200, w: WIDE ? 1200 : 680, from: 1967, to: 2017, p: ease(t, d * .3, d * .65, 'inOutCubic'), events: [{ year: 1967, label: 'Sealed' }, { year: 2017, label: 'Opened, Canada Day' }], size: WIDE ? 44 : 48, labelW: WIDE ? 380 : 320 });
  band(c, WIDE ? 90 : 250, WIDE ? 330 : 560, .5); chip(c, '50-YEAR TIME CAPSULE · SEALED 1967', L.stampY, ease(t, .2, .55, 'outBack') * (1 - ease(t, d * .6, d * .66)), { bg: '#dfe7ee', color: NAVY, size: WIDE ? L.chip : 42 });
  chip(c, 'OPENED CANADA DAY 2017', L.stampY, ease(t, d * .66, d * .66 + .3, 'outBack'), { bg: GOLD, color: NAVY }); }

const TRANS = { L0: { kind: 'cut' }, L1: { kind: 'dissolve', dur: .5 }, L2: { kind: 'dissolve', dur: .5 }, L3: { kind: 'push', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'zoom', dur: .4 }, L6: { kind: 'dissolve', dur: .4 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'dissolve', dur: .5 }, L9: { kind: 'push', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'dissolve', dur: .4 }, L12: { kind: 'dissolve', dur: .5 }, L13: { kind: 'dissolve', dur: .5 }, Q: { kind: 'cut' } };
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { shot(c, mixv(V0a, V0b, .35), { night: 1, outl: 1 }); lights(c, 3, .6, 1.2); band(c, WIDE ? -160 : 180, WIDE ? 760 : 1000, .58);
  if (!WIDE) { M.text(c, 'THIS PARK WAS', CX, 330, { size: 140, weight: 900, align: 'center' }); M.text(c, 'AN INFORMAL', CX, 480, { size: 140, weight: 900, align: 'center' }); M.text(c, 'DUMP', CX, 640, { size: 250, weight: 900, align: 'center', color: ORANGE }); }
  else { M.text(c, 'THIS PARK WAS AN', 80, 70, { size: 150, weight: 900 }); M.text(c, 'INFORMAL DUMP', 80, 240, { size: 190, weight: 900, color: ORANGE }); }
  pin(c, PARKC[0], PARKC[1], 'CONFEDERATION PARK', 1, { dy: WIDE ? 120 : 200, size: WIDE ? 54 : 60 });
  const s = WIDE ? 64 : 84, x = WIDE ? 80 : 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
function chunks(txt) { const ws = txt.split(/\s+/), out = []; let cur = [];
  ws.forEach((w, i) => { cur.push(w); const n = cur.length, punct = /[,.?!:;]$/.test(w), rest = ws.length - i - 1; if ((punct && n >= 3 && (rest === 0 || rest >= 3)) || n >= 8 && rest >= 3) { out.push(cur.join(' ')); cur = []; } });
  if (cur.length) { if (out.length && cur.length < 3) out[out.length - 1] += ' ' + cur.join(' '); else out.push(cur.join(' ')); } return out; }
function capAt(t) { const s = S.lineAt(t); if (!s) return ''; const cs = chunks(s.caption), tot = cs.reduce((a, x) => a + x.split(' ').length, 0); let acc = 0;
  for (const ch of cs) { acc += ch.split(' ').length; if (t < s.start + s.speech * acc / tot) return ch; } return cs[cs.length - 1]; }
window.CAPTIONS = () => S.scenes.map(s => ({ start: s.start, chunks: chunks(s.caption) }));
window.BUILD = () => { window.CUES = CUESFN(); return M.film({ W, H, identity: 'storyteller', look: { vignette: THUMB ? 0 : .14, grain: THUMB ? 0 : .03 }, scenes: ORDER.map((id, i) => ({ dur: sc[i].sceneDur, trans: ORDER[i + 1] ? TRANS[id] : undefined, draw: (c, t) => THUMB ? thumbArt(c) : D[id](c, t, sc[i].sceneDur) })), letterbox: () => 0,
  overlay: (c, t, info) => { if (THUMB) return; const last = info.index === ORDER.length - 1; if (t > 3 && !last) originsHeader(c);
    if (!last && info.index > 0 && ORDER[info.index] !== 'Q') M.caption(c, capAt(t), W, H, WIDE ? { bottom: 130 } : { bottom: 1420 });
    const mid = S.total / 2; M.followPill(c, M.seg(t, mid - 1, mid + 1, 'linear'), W, H); } }); };
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -6 }, { t: .05, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -26, dur: 4 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -17 : -12 }); }
    if (id === 'L0') a(1.1, 'pop', -13);
    if (id === 'L1') { a(d * .25, 'ping', -16); a(d * .45, 'pop', -12); a(d * .62, 'stamp', -11); }
    if (id === 'L2') { a(0, 'swell', -17, { dur: d * .7 }); a(d * .25, 'stamp', -9); a(d * .55, 'pop', -12); }
    if (id === 'L3') { a(d * .05, 'whoosh', -14); a(d * .30, 'pop', -11); a(d * .55, 'pop', -11); a(d * .78, 'pop', -11); }
    if (id === 'L4') { a(d * .18, 'pop', -12); a(d * .58, 'pop', -12); a(d * .70, 'pop', -12); }
    if (id === 'L5') { a(.1, 'stamp', -8); a(d * .5, 'pop', -12); }
    if (id === 'L6') { a(d * .25, 'riser', -19, { dur: d * .6 }); a(d * .85, 'thud', -9); }
    if (id === 'L7') { a(d * .1, 'pop', -14); a(d * .25, 'stamp', -10); a(d * .5, 'riser', -20, { dur: d * .45 }); }
    if (id === 'L8') { a(d * .3, 'swell', -16, { dur: d * .5 }); a(d * .8, 'pop', -12); }
    if (id === 'L9') { a(d * .1, 'riser', -20, { dur: d * .75 }); a(d * .85, 'thud', -9); }
    if (id === 'L10') { a(0, 'rain', -24, { dur: d }); a(d * .35, 'pop', -12); }
    if (id === 'L11') { a(d * .45, 'impact', -8); a(d * .52, 'stamp', -9); }
    if (id === 'L12') { a(d * .28, 'thud', -8); a(d * .3, 'riser', -20, { dur: d * .35 }); a(d * .66, 'ping', -11); }
    if (id === 'L13') { a(d * .2, 'stamp', -11); a(d * .45, 'stamp', -10); }
    if (id === 'Q') a(0, 'impact', -10); });
  return cues; };
window.TOTAL = () => S.total;
