/* 2026-12-21 FLAGSHIP: "This part of Calgary used to be the bottom of a lake" (Glacial Lake Calgary) · Calgary Insight ORIGINS.
 * Lead identity Storyteller: real terrain (Terrain Tiles, Mapzen/AWS; heights stretched 6x) drawn with three.js, today's roads, rivers,
 * communities and city limits from motion/geo/calgary_base.json. Borrowed: Civic Analyst (land profile, cutaway), Data Explainer (kinetic hook, chips).
 * Lake = land below one level (1,140 m, just under John Laurie Boulevard) west of a drawn ice edge: labelled simplified on every scene.
 * --param cut=short|wide · --param thumb=1 · --param vd=<measured line lengths>. --assets assets/ */
const PR = window.PARAMS || {}, CUT = PR.cut || (PR.format === 'wide' ? 'wide' : 'short'), THUMB = !!PR.thumb, WIDE = CUT === 'wide';
const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920, CX = WIDE ? W / 2 : (W - 120) / 2 + 30;
const L = WIDE ? { hookY: 120, hook: 124, stampY: 150, chip: 46 } : { hookY: 310, hook: 132, stampY: 330, chip: 54 };
const VD = PR.vd ? PR.vd.split(',').map(Number) : [2.606,5.504,2.517,3.82,4.885,5.996,4.844,9.233,6.06,4.971,5.612,4.524,1.835,2.875];
const LINES = {
 L0: 'This part of Calgary used to be the bottom of a lake.',
 L1: 'If you live in Brentwood, Varsity or Silver Springs, your neighbourhood sits on the old lake bed.',
 L2: "So do the Foothills hospital, and the Children's.",
 L3: 'It was called Glacial Lake Calgary. And it was here because of ice.',
 L4: 'Near the end of the Ice Age, the mountain ice that had filled the Bow Valley began to melt.',
 L5: 'But a giant ice sheet still blocked the valley, in the middle of what is now Calgary. It worked like a dam.',
 L6: "The meltwater couldn't get past it. So it backed up, at least as far west as Cochrane.",
 L7: 'How high did it get? One geologist says it was nearly as high as John Laurie Boulevard is today. The City says Nose Hill stood just above the water.',
 L8: 'Then the ice dam melted, and the lake drained away. But it left its floor behind: fine silt and clay.',
 L9: 'Thousands of years later, the Bow River came back, and cut down through that old lake bed.',
 L10: 'And you can still see it. In Bowmont Park, much of that tall escarpment is ancient lake bottom.',
 L11: "It's still soft, too. The City says those slopes are very prone to erosion.",
 Q: 'Would your home have been under the lake?',
 C: 'Yes or no? Drop your thoughts below.',
};
const IDX = { Q: 12, C: 13 }, DUR = id => VD[IDX[id] ?? +id.slice(1)];
const ORDER = ['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10'].concat(WIDE ? ['L11'] : [], ['Q', 'C']);
const S = M.script(ORDER.map(id => ({ text: LINES[id], dur: DUR(id), gapAfter: id === 'Q' ? .25 : undefined })), { lead: .3, gap: WIDE ? .4 : .24, tail: 1.1 }), sc = S.scenes;
const GOLD = M.house.gold, ORANGE = '#f7931e', NAVY = '#0b1f3a', LAKE = '#2f7fd0', TAN = '#d9b36c', INK = '#070d18';
const lp = M.lerp || ((a, b, t) => a + (b - a) * t), ease = (t, a, b, e) => M.seg(t, a, b, e), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ---------- 3D terrain ----------
let T3, R, SCN, CAM, U, HGT, ICE; const EX = 6, Z = h => (h - 1040) / 1000 * EX, LV = 1140;
const hAt = (x, y) => { const t = window.TERR, i = cl((x - t.x0) / t.st, 0, t.nx - 1.001), j = cl((y - t.y0) / t.st, 0, t.ny - 1.001), a = i | 0, b = j | 0, fx = i - a, fy = j - b, k = b * t.nx + a;
  return lp(lp(HGT[k], HGT[k + 1], fx), lp(HGT[k + t.nx], HGT[k + t.nx + 1], fx), fy); };
const MARG = [[-17, -1.5], [-8, 1.2], [0, 2.0], [4, 1.4], [7, .3], [10, -.6], [13, -2.5], [17, -5.5], [23, -9]];   // ice edge: x(y) in km (drawn, approximate)
const marg = y => { let i = 0; while (i < MARG.length - 2 && y > MARG[i + 1][0]) i++; const [a, b] = [MARG[i], MARG[i + 1]]; const f = cl((y - a[0]) / (b[0] - a[0])); return lp(a[1], b[1], f * f * (3 - 2 * f)) + .28 * Math.sin(y * 2.1) + .13 * Math.sin(y * 5.3 + 1); };
function mapCanvas() { // today's map over the relief, 10 m a pixel
  const t = window.TERR, k = .1, c = document.createElement('canvas'); c.width = (t.x1 - t.x0) * k; c.height = (t.y1 - t.y0) * k; const g = c.getContext('2d');
  g.drawImage(window.SHADE, 0, 0, c.width, c.height); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#9aa59a'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over';
  const X = x => (x - t.x0) * k, Y = y => (t.y1 - y) * k, G = window.GEO;
  const poly = p => { p.forEach(r => r.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])))); };
  g.fillStyle = 'rgba(66,120,96,.30)'; G.parks.forEach(p => { g.beginPath(); p.polys.forEach(poly); g.fill('evenodd'); });
  g.fillStyle = 'rgba(70,140,205,.8)'; G.water.forEach(p => { g.beginPath(); p.polys.forEach(poly); g.fill('evenodd'); });
  const line = (l, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.beginPath(); l.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.stroke(); };
  G.rivers.forEach(r => r.lines.forEach(l => line(l, r.kind === 'river' ? 10 : 2.5, 'rgba(98,170,232,.95)')));
  G.communities.items.forEach(it => it.polys.forEach(p => p.forEach(r => line(r, 1.6, 'rgba(255,214,140,.30)'))));
  G.roads.forEach(r => r.lines.forEach(l => { const m = r.class === 'motorway'; line(l, m ? 17 : 11, 'rgba(255,170,60,.16)'); line(l, m ? 6 : 3.6, m ? 'rgba(255,214,130,.95)' : 'rgba(255,205,120,.75)'); }));
  G.boundary.forEach(p => p.forEach(r => line(r, 7, 'rgba(255,255,255,.55)')));
  return c; }
function maskCanvas() { const t = window.TERR, k = .025, c = document.createElement('canvas'); c.width = (t.x1 - t.x0) * k; c.height = (t.y1 - t.y0) * k; const g = c.getContext('2d'), X = x => (x - t.x0) * k, Y = y => (t.y1 - y) * k;
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'lighter'; const G = window.GEO;
  const F = (polys, col) => { g.fillStyle = col; polys.forEach(p => { g.beginPath(); p.forEach(r => r.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])))); g.fill('evenodd'); }); };
  const com = n => G.communities.items.find(i => i.name.toUpperCase() === n).polys;
  F(com('BRENTWOOD'), '#ff0000'); F(com('VARSITY'), '#00ff00'); F(com('SILVER SPRINGS'), '#0000ff');
  const c2 = document.createElement('canvas'); c2.width = c.width; c2.height = c.height; const g2 = c2.getContext('2d'); g2.fillStyle = '#000'; g2.fillRect(0, 0, c.width, c.height); g2.fillStyle = '#fff';
  G.parks.filter(p => p.name === 'Bowmont Park').forEach(pk => pk.polys.forEach(p => { g2.beginPath(); p.forEach(r => r.forEach((q, i) => i ? g2.lineTo(X(q[0]), Y(q[1])) : g2.moveTo(X(q[0]), Y(q[1])))); g2.fill('evenodd'); }));
  return [c, c2]; }
window.PRELOAD = async () => {
  await Promise.all([400, 500, 600, 700, 800, 900].map(w => document.fonts.load(`${w} 40px "Fira Sans"`, 'Aa·©')));
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'terrain.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  window.SHADE = await M.loadImage('shade.jpg');
  T3 = await import('file:///home/claude/lib/acquired/vendor/three/build/three.module.js');
  const t = window.TERR, bin = atob(t.b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const q = new Uint16Array(u8.buffer); HGT = Float32Array.from(q, v => v / 4 + 900);
  const cv = document.createElement('canvas'); R = new T3.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = T3.LinearSRGBColorSpace;
  SCN = new T3.Scene(); CAM = new T3.PerspectiveCamera(45, W / H, .05, 200); CAM.up.set(0, 0, 1);
  const tex = (c, a = 8) => { const x = new T3.CanvasTexture(c); x.anisotropy = a; x.colorSpace = T3.NoColorSpace; x.generateMipmaps = true; x.minFilter = T3.LinearMipmapLinearFilter; return x; };
  const [m1, m2] = maskCanvas();
  U = { map: { value: tex(mapCanvas()) }, m1: { value: tex(m1, 2) }, m2: { value: tex(m2, 2) }, hi: { value: new T3.Vector3() }, park: { value: 0 }, bed: { value: 0 }, dim: { value: 1 }, water: { value: Z(LV) }, wa: { value: 1 }, time: { value: 0 }, eye: { value: new T3.Vector3() }, fog: { value: new T3.Color('#66759a') }, fogN: { value: 14 }, fogF: { value: 60 },
    iceK: { value: 1 }, iceS: { value: 0 }, term: { value: -60 }, vg: { value: 0 }, mar: { value: MARG.map(p => new T3.Vector2(p[0], p[1])) } };
  const MG = `uniform vec2 mar[${MARG.length}]; float marg(float y){ float r=mar[0].y; for(int i=0;i<${MARG.length - 1};i++){ if(y>=mar[i].x){ float f=clamp((y-mar[i].x)/(mar[i+1].x-mar[i].x),0.,1.); f=f*f*(3.-2.*f); r=mix(mar[i].y,mar[i+1].y,f);} } return r+.28*sin(y*2.1)+.13*sin(y*5.3+1.); }
   float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
   float fb(vec2 p){ return ns(p)*.55+ns(p*2.1)*.28+ns(p*4.3)*.17; } uniform vec3 fog; uniform float fogN,fogF; uniform vec3 eye; vec3 fg(vec3 c, vec3 p){ float d=distance(p,eye); return mix(c,fog,smoothstep(fogN,fogF,d)*.96); }`;
  // terrain
  const geo = new T3.BufferGeometry(), n = t.nx * t.ny, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = new Uint32Array((t.nx - 1) * (t.ny - 1) * 6);
  for (let j = 0, k = 0; j < t.ny; j++) for (let i = 0; i < t.nx; i++, k++) { pos.set([(t.x0 + i * t.st) / 1000, (t.y0 + j * t.st) / 1000, Z(HGT[k])], k * 3); uv.set([i / (t.nx - 1), j / (t.ny - 1)], k * 2); }
  for (let j = 0, k = 0; j < t.ny - 1; j++) for (let i = 0; i < t.nx - 1; i++) { const a = j * t.nx + i; idx.set([a, a + 1, a + t.nx, a + 1, a + t.nx + 1, a + t.nx], k); k += 6; }
  geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setAttribute('uv', new T3.BufferAttribute(uv, 2)); geo.setIndex(new T3.BufferAttribute(idx, 1)); geo.computeVertexNormals();
  const VS = 'varying vec3 p; varying vec2 u; varying vec3 nn; void main(){ p=position; u=uv; nn=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
  SCN.add(new T3.Mesh(geo, new T3.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: `varying vec3 p; varying vec2 u; varying vec3 nn; uniform sampler2D map,m1,m2; uniform vec3 hi; uniform float park,bed,dim,water; ${MG}
    void main(){ vec3 c=texture2D(map,u).rgb; float hgt=p.z; c*=mix(vec3(.92,1.0,.98),vec3(1.10,1.02,.88),smoothstep(0.,1.4,hgt)); c=pow(c,vec3(.86))*1.22*dim;
      vec3 m=texture2D(m1,u).rgb; float k=dot(m,hi); c=mix(c,c*.35+vec3(.95,.68,.18)*.72,clamp(k,0.,1.)*.85);
      float lk=(1.-smoothstep(${Z(LV).toFixed(3)}-.03,${Z(LV).toFixed(3)},hgt))*(1.-smoothstep(marg(p.y)-.1,marg(p.y)+.1,p.x)); if(p.y>10.5&&p.x>-16.) lk=0.;
      c=mix(c,c*.55+vec3(.85,.70,.42)*.52,lk*bed);
      float pk=texture2D(m2,u).r*park; float slope=1.-normalize(nn).z; c=mix(c,c*.35+vec3(1.,.80,.40)*.85,clamp(pk*(.30+1.1*smoothstep(.05,.30,slope)),0.,1.));
      gl_FragColor=vec4(fg(c,p),1.); }` })));
  { const gp = new T3.PlaneGeometry(400, 400); gp.translate(-15, 3, -.35); SCN.add(new T3.Mesh(gp, new T3.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 p; ${MG} void main(){ gl_FragColor=vec4(fg(vec3(.27,.28,.24),p),1.); }` }))); }
  // lake
  const wg = new T3.PlaneGeometry(62, 40, 1, 1); wg.translate(-15, 3, 0);
  const WV = 'varying vec3 p; uniform float water; void main(){ p=position; p.z=water; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }';
  const wm = new T3.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: WV, fragmentShader: `varying vec3 p; uniform float wa,time; ${MG}
    void main(){ if(p.x>marg(p.y)+.25||(p.y>10.5&&p.x>-16.)||wa<.01) discard; vec3 v=normalize(eye-p); vec2 q=p.xy*7.; float a=fb(q+vec2(time*.22,time*.10)), b=fb(q*1.7-vec2(time*.16,-time*.2)); vec3 n=normalize(vec3((a-.5)*.26,(b-.5)*.26,1.));
      float fr=pow(1.-max(dot(n,v),0.),3.); vec3 l=normalize(vec3(-.55,.6,.45)); float sp=pow(max(dot(reflect(-l,n),v),0.),38.); vec3 c=mix(vec3(.10,.40,.78),vec3(.55,.78,1.),fr*.8+(a-.5)*.16)+vec3(1.,.93,.78)*sp*.42;
      gl_FragColor=vec4(fg(c,p),wa*mix(.60,.90,fr)); }` });
  SCN.add(new T3.Mesh(wg, wm));
  // valley ice (mountain ice in the Bow Valley west of the city)
  const vg = new T3.PlaneGeometry(62, 40, 160, 80); vg.translate(-15, 3, 0);
  SCN.add(new T3.Mesh(vg, new T3.ShaderMaterial({ uniforms: U, transparent: true, side: 2, vertexShader: `varying vec3 p; uniform float term; ${MG} void main(){ p=position; float d=max(0.,term-p.x); p.z=${Z(1098).toFixed(3)}+min(.62,.34*sqrt(d))+max(0.,-p.x-18.)*.030+(fb(p.xy*1.3)-.5)*.14; if(p.x>term) p.z-= (p.x-term)*2.; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying vec3 p; uniform float term,vg; ${MG} void main(){ if(vg<.01||p.x>term+.25*sin(p.y*3.)) discard; float a=fb(p.xy*2.6), cw=fract(p.x*1.1+a*.7+p.y*.25), cr=smoothstep(.40,.5,cw)*(1.-smoothstep(.5,.60,cw)); vec3 c=mix(vec3(.62,.79,.94),vec3(.97,.99,1.),smoothstep(.2,.8,a))-cr*.16; gl_FragColor=vec4(fg(c,p),vg); }` })));
  // ice sheet across central Calgary
  const NU = 150, NV = 260, ig = new T3.BufferGeometry(), ip = [], ii = []; ICE = new T3.Group();
  for (let j = 0; j <= NV; j++) { const y = -17 + 40 * j / NV; for (let i = 0; i <= NU; i++) { const u = i / NU, d = Math.pow(u, 1.8) * (16 - marg(y)); ip.push(marg(y) + d, y, d); } }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i; ii.push(a, a + 1, a + NU + 1, a + 1, a + NU + 2, a + NU + 1); }
  ig.setAttribute('position', new T3.BufferAttribute(new Float32Array(ip), 3)); ig.setIndex(ii);
  SCN.add(new T3.Mesh(ig, new T3.ShaderMaterial({ uniforms: U, transparent: true, side: 2, vertexShader: `varying vec3 p; varying float dd; uniform float iceK,iceS; ${MG} void main(){ float d=position.z; dd=d; p=vec3(position.x+iceS,position.y,0.); float n=fb(position.xy*1.15); float top=.72+1.05*sqrt(min(d,9.)/2.2)*(.82+.36*n)+(fb(position.xy*3.4)-.5)*.17; p.z=mix(-.9,top,smoothstep(0.,.10,d))*iceK-(1.-iceK)*1.2; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying vec3 p; varying float dd; uniform float iceK; ${MG} void main(){ if(iceK<.02) discard; vec3 n=normalize(cross(dFdx(p),dFdy(p))); if(n.z<0.) n=-n; float l=max(dot(n,normalize(vec3(-.55,.5,.5))),0.); float a=fb(p.xy*3.+p.z*2.); vec3 c=mix(vec3(.42,.62,.84),vec3(.96,.985,1.),l*.85+.12*a); c=mix(c,vec3(.45,.72,.95),(1.-smoothstep(0.,.22,dd))*.35); gl_FragColor=vec4(fg(c,p),smoothstep(.02,.25,iceK)); }` })));
};
/** camera from a target (km), distance, compass bearing it looks toward, pitch below horizontal */
const view = (x, y, h, dist, brg, pitch, fov) => ({ x, y, z: Z(h), dist, brg, pitch, fov: fov || (WIDE ? 38 : 52) });
const mixv = (a, b, p) => { const o = {}; for (const k in a) o[k] = lp(a[k], b[k], p); return o; };
function shot(c, v, o = {}) {
  const b = v.brg * Math.PI / 180, pt = v.pitch * Math.PI / 180, dx = Math.sin(b), dy = Math.cos(b);
  CAM.position.set(v.x - dx * Math.cos(pt) * v.dist, v.y - dy * Math.cos(pt) * v.dist, v.z + Math.sin(pt) * v.dist); if (v.pitch > 80) CAM.up.set(dx, dy, 0); else CAM.up.set(0, 0, 1);
  CAM.fov = v.fov; CAM.updateProjectionMatrix(); CAM.lookAt(v.x, v.y, v.z); CAM.updateMatrixWorld();
  U.eye.value.copy(CAM.position); U.time.value = o.t || 0; const lv = o.level ?? 0; U.wa.value = lv > 0 ? Math.min(1, lv * 6) : 0; U.water.value = Z(lp(1050, LV, lv)); U.iceK.value = o.ice ?? 0; U.iceS.value = o.iceS || 0; U.vg.value = o.vg || 0; U.term.value = o.term ?? -60;
  U.hi.value.set(...(o.hi || [0, 0, 0])); U.park.value = o.park || 0; U.bed.value = o.bed || 0; U.dim.value = o.dim ?? 1; U.fogN.value = o.fogN ?? 16 + v.dist; U.fogF.value = o.fogF ?? 48 + v.dist * 1.4;
  R.setClearColor(0x000000, 0);  { const hy = H * (.5 - Math.tan(v.pitch * Math.PI / 180) / Math.tan(v.fov * Math.PI / 360) * .5), g = c.createLinearGradient(0, Math.min(0, hy - H * .4), 0, Math.max(hy, 1)); g.addColorStop(0, '#0a1328'); g.addColorStop(.65, '#2b4069'); g.addColorStop(1, '#8794b4'); c.fillStyle = g; c.fillRect(0, 0, W, H); } R.render(SCN, CAM); c.drawImage(R.domElement, 0, 0, W, H);
  if (v.pitch < 30) { const g = c.createLinearGradient(0, 0, 0, H * .45); g.addColorStop(0, 'rgba(7,13,24,.55)'); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } }
const P = (x, y, h) => { const q = new T3.Vector3(x, y, Z(h ?? hAt(x * 1000, y * 1000))).project(CAM); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, ok: q.z < 1 }; };
// ---------- furniture ----------
const chip = (c, s, y, k, o = {}) => { if (k > 0) M.chip(c, s, o.x ?? CX, y, Object.assign({ align: 'center', size: L.chip, alpha: Math.min(1, k) }, o)); };
const band = (c, y0, y1, a) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(7,13,24,0)'); g.addColorStop(.25, `rgba(7,13,24,${a})`); g.addColorStop(.75, `rgba(7,13,24,${a})`); g.addColorStop(1, 'rgba(7,13,24,0)'); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); };
const big = (c, s, t, t0, o = {}) => { const k = ease(t, t0, t0 + .35, 'outBack'); if (k <= 0) return; const size = o.size || (WIDE ? 104 : 116), y = o.y ?? L.stampY, x = o.x ?? CX; c.save(); c.translate(x, y + size / 2); const s0 = lp(1.35, 1, k); c.scale(s0, s0); M.text(c, s, 0, -size / 2, { size, weight: 900, align: 'center', color: o.color || '#fff', alpha: Math.min(1, k * 1.5), stroke: 8, strokeColor: '#06101f', maxW: o.maxW, lh: 1.02 }); c.restore(); };
const note = (c, s, row = 0) => { const size = WIDE ? 24 : 28; M.source(c, s, WIDE ? 48 : 60, WIDE ? H - 44 - row * 40 : 1452 + (1 - row) * 46, { size, maxW: WIDE ? 1500 : 860 }); };
const SIMP = c => note(c, 'Simplified: lake level varied, ice edge approximate', 1);
const MAPC = c => { const s = WIDE ? 'Map data © OpenStreetMap contributors · City of Calgary Open Data · Terrain Tiles (Mapzen)' : 'Map © OpenStreetMap contributors · City of Calgary · Mapzen'; note(c, s, 0); };
const pin = (c, x, y, s, k, o = {}) => { if (k <= 0) return; const p = P(x, y, o.h); if (!p.ok) return; const dy = o.dy ?? (WIDE ? -90 : -110), size = o.size || (WIDE ? 44 : 50), r = Math.min(1, k); c.save(); c.globalAlpha = r; c.strokeStyle = o.color || GOLD; c.lineWidth = 5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + (o.dx || 0), p.y + dy * r); c.stroke(); c.fillStyle = o.color || GOLD; c.beginPath(); c.arc(p.x, p.y, 11, 0, 7); c.fill();
  c.font = M.font(size, 800); const w = c.measureText(s).width + size, h = size * 1.45; let X = cl(p.x + (o.dx || 0) - w / 2, 30, W - (WIDE ? 30 : 130) - w); const Y = p.y + dy * r - (dy < 0 ? h : 0); M.rr(c, X, Y, w, h, 12); c.fillStyle = 'rgba(6,14,28,.86)'; c.fill(); c.strokeStyle = o.color || GOLD; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + h / 2 + 2); c.restore(); };
const north = (c, a = 1) => { const x = WIDE ? W - 90 : 940, y = WIDE ? 150 : 300; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(6,14,28,.7)'; c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - 34); c.lineTo(x + 13, y - 4); c.lineTo(x - 13, y - 4); c.fill(); c.restore(); M.text(c, 'N', x, y - 2, { size: 32, weight: 800, align: 'center', shadow: false, alpha: a }); };

// ---------- views ----------
const V0a = view(-6.6, 5.0, 1100, WIDE ? 8.4 : 9.6, -52, WIDE ? 23 : 30), V0b = view(-7.6, 5.7, 1100, WIDE ? 7.6 : 8.6, -46, WIDE ? 25 : 32);
const PLAN = view(-6.4, WIDE ? 5.3 : 4.7, 1100, WIDE ? 13.5 : 15, 0, 78), PLAN2 = view(-6.3, WIDE ? 4.6 : 4.2, 1100, WIDE ? 10.5 : 12.5, 0, 66);
const HOSP = view(-4.6, WIDE ? 1.7 : 2.0, 1100, WIDE ? 8.2 : 9.5, -8, 52);
const WEST = view(-15.5, 8.4, 1140, WIDE ? 19 : 22, -66, WIDE ? 24 : 32), WEST2 = view(-18.5, 9.4, 1140, WIDE ? 18 : 21, -64, WIDE ? 24 : 32);
const DAM = view(-.6, 3.6, 1120, WIDE ? 12.5 : 14.5, 62, WIDE ? 20 : 27), DAM2 = view(-.2, 3.6, 1120, WIDE ? 11 : 13, 46, WIDE ? 21 : 28);
const WIDEV = view(WIDE ? -13.5 : -13.0, WIDE ? 6.8 : 9.6, 1100, WIDE ? 37 : 57, -4, WIDE ? 54 : 60), WIDEV0 = view(-5.5, 5.0, 1100, WIDE ? 22 : 28, -20, 42);
const OBL = view(-4.6, 4.4, 1100, WIDE ? 17 : 20, -28, 40), OBL2 = view(-5.6, 4.8, 1100, WIDE ? 14.5 : 17, -34, 42);
const BOWA = view(-7.8, 5.0, 1090, WIDE ? 9 : 10.5, -20, 30), BOWB = view(-8.35, 5.75, 1085, WIDE ? 4.9 : 6.2, 8, WIDE ? 23 : 28);
const FH = M.geo.xy(51.0640, -114.1330), CH = M.geo.xy(51.0747, -114.1466), CO = M.geo.xy(51.189, -114.467);

const D = {
  L0: (c, t, d) => { const p = t / d; shot(c, mixv(V0a, V0b, p), { t: t + 2, level: 1 - ease(t, d * .60, d * 1.05, 'inOutCubic') });
    band(c, WIDE ? 60 : 210, WIDE ? 560 : 860, .48); M.kinetic(c, 'This was the bottom of a lake', t, CX, L.hookY, { size: WIDE ? 150 : 152, maxW: WIDE ? 1300 : 880, t0: -.12, every: .13, weight: 900, highlight: ['lake'], accent: '#7fc4ff' });
    pin(c, -6.42, 5.28, 'NORTHWEST CALGARY', ease(t, 1.1, 1.5, 'outBack'), { h: 1112, dy: WIDE ? 130 : 200, size: WIDE ? 40 : 48 }); SIMP(c); MAPC(c); },
  L1: (c, t, d) => { const p = ease(t, 0, .9, 'inOutCubic'), q = ease(t, .9, d); shot(c, mixv(mixv(V0b, PLAN, p), PLAN2, q * .35), { t, dim: .85, hi: [ease(t, d * .16, d * .16 + .35), ease(t, d * .30, d * .30 + .35), ease(t, d * .42, d * .42 + .35)] });
    pin(c, -4.19, 5.8, 'BRENTWOOD', ease(t, d * .16, d * .16 + .35, 'outBack'), { dy: WIDE ? -120 : -230 }); pin(c, -6.42, 5.28, 'VARSITY', ease(t, d * .30, d * .30 + .35, 'outBack'), { dy: WIDE ? 130 : 190 }); pin(c, -8.66, 6.21, 'SILVER SPRINGS', ease(t, d * .42, d * .42 + .35, 'outBack'), { dy: WIDE ? -120 : -120, dx: WIDE ? -60 : 40 });
    chip(c, 'BUILT ON THE OLD LAKE BED', L.stampY, ease(t, d * .7, d * .7 + .35, 'outBack'), { bg: TAN, color: NAVY }); north(c, p); MAPC(c); },
  L2: (c, t, d) => { shot(c, mixv(mixv(PLAN, PLAN2, .35), HOSP, ease(t, 0, d * .8, 'inOutCubic')), { t, dim: .85, hi: [1 - ease(t, 0, .5), 1 - ease(t, 0, .5), 1 - ease(t, 0, .5)], bed: ease(t, 0, 1) * .8 });
    pin(c, FH[0] / 1000, FH[1] / 1000, 'FOOTHILLS HOSPITAL', ease(t, d * .2, d * .2 + .35, 'outBack'), { dy: WIDE ? 120 : 130, dx: WIDE ? 60 : 20 }); pin(c, CH[0] / 1000, CH[1] / 1000, "CHILDREN'S HOSPITAL", ease(t, d * .62, d * .62 + .35, 'outBack'), { dy: WIDE ? -130 : -170, dx: -40 }); north(c, .9); MAPC(c); },
  L3: (c, t, d) => { const p = t / d; shot(c, mixv(view(-8.2, 6, 1130, WIDE ? 8.5 : 10, 118, WIDE ? 17 : 22), view(-6.8, 5.4, 1130, WIDE ? 8.5 : 10, 100, WIDE ? 18 : 23), p), { t: t + 5, level: .35 + .65 * ease(t, 0, d * .3, 'outCubic'), ice: 1, dim: .9, fogN: 14, fogF: 46 });
    band(c, WIDE ? 90 : 240, WIDE ? 470 : 720, .5); big(c, 'GLACIAL LAKE CALGARY', t, d * .16, { size: WIDE ? 140 : 140, maxW: WIDE ? 1700 : 860, y: WIDE ? 160 : 310 }); SIMP(c); MAPC(c); },
  L4: (c, t, d) => { shot(c, mixv(WEST, WEST2, t / d), { t, vg: 1, term: lp(-9.5, -20.5, ease(t, d * .45, d * 1.02, 'inOutCubic')), level: 0, dim: .8, fogN: 22, fogF: 60 });
    chip(c, 'END OF THE ICE AGE', L.stampY, ease(t, .25, .6, 'outBack'), { bg: '#ffffff', color: NAVY }); chip(c, 'MOUNTAIN ICE MELTS', L.stampY + (WIDE ? 92 : 112), ease(t, d * .62, d * .62 + .35, 'outBack'), { bg: '#7fc4ff', color: NAVY });
    SIMP(c); MAPC(c); },
  L5: (c, t, d) => { shot(c, mixv(DAM, DAM2, t / d), { t, ice: ease(t, -.3, d * .22, 'outCubic'), level: .12, dim: .95, fogN: 14, fogF: 40 });
    chip(c, 'ICE SHEET', L.stampY, ease(t, d * .14, d * .14 + .35, 'outBack'), { bg: '#ffffff', color: NAVY, size: L.chip * 1.25 }); chip(c, 'IT WORKED LIKE A DAM', L.stampY + (WIDE ? 104 : 126), ease(t, d * .78, d * .78 + .35, 'outBack'), { bg: '#7fc4ff', color: NAVY }); SIMP(c); MAPC(c); },
  L6: (c, t, d) => { shot(c, mixv(WIDEV0, WIDEV, ease(t, 0, d * .85, 'inOutCubic')), { t, ice: 1, level: .1 + .9 * ease(t, d * .08, d * .82, 'inOutCubic'), dim: .9, fogN: 52, fogF: 104 });
    pin(c, -1.2, .7, 'CALGARY', ease(t, d * .3, d * .3 + .35, 'outBack'), { h: 1140, dy: WIDE ? 110 : -130 }); pin(c, CO[0] / 1000, CO[1] / 1000 - .8, 'COCHRANE', ease(t, d * .72, d * .72 + .35, 'outBack'), { h: 1150, dy: WIDE ? -50 : -110, dx: WIDE ? 60 : 40 }); north(c, ease(t, d * .4, d * .6)); SIMP(c); MAPC(c); },
  L7: (c, t, d) => profile(c, t, d),
  L8: (c, t, d) => { const m = ease(t, d * .04, d * .34, 'inOutCubic'), w = 1 - ease(t, d * .24, d * .56, 'inOutCubic'); shot(c, mixv(OBL, OBL2, t / d), { t, ice: 1 - m, iceS: m * 3, level: w, bed: ease(t, d * .3, d * .6), dim: .92, fogN: 30, fogF: 80 });
    chip(c, 'FINE SILT AND CLAY', L.stampY, ease(t, d * .80, d * .80 + .3, 'outBack'), { bg: TAN, color: NAVY, size: L.chip * 1.2 }); SIMP(c); MAPC(c); },
  L9: (c, t, d) => cut(c, t, d, 0),
  L10: (c, t, d) => { shot(c, mixv(BOWA, BOWB, ease(t, 0, d * .75, 'inOutCubic')), { t, park: ease(t, d * .22, d * .4), dim: .85 });
    big(c, 'BOWMONT PARK', t, d * .28, { size: WIDE ? 120 : 110, y: WIDE ? 130 : 310, x: WIDE ? CX : CX + 10 }); chip(c, 'ANCIENT LAKE BOTTOM', WIDE ? 280 : 460, ease(t, d * .76, d * .76 + .35, 'outBack'), { bg: TAN, color: NAVY }); MAPC(c); note(c, 'Heights stretched · Source: City of Calgary', 1); },
  L11: (c, t, d) => cut(c, t, d, 1),
  Q: (c, t, d) => { shot(c, mixv(V0a, V0b, .15 + .3 * t / d), { t: t + 2, level: 1 }); band(c, WIDE ? 40 : 200, WIDE ? 620 : 900, .5); M.kinetic(c, 'Would your home have been under the lake?', t, CX, L.hookY, { size: WIDE ? 124 : 122, maxW: WIDE ? 1500 : 860, weight: 900, every: .07, highlight: ['home', 'lake'], accent: '#7fc4ff' }); SIMP(c); },
  C: (c, t, d) => { shot(c, mixv(V0a, V0b, .45 + .3 * t / d), { t: t + 2 + sc[sc.length - 2].sceneDur, level: 1 }); c.fillStyle = 'rgba(7,13,24,.5)'; c.fillRect(0, 0, W, H); M.closer(c, 'Under the lake? Yes or no?', M.seg(t, 0, d, 'linear') + .3, W, H, { highlight: ['yes', 'no'] }); SIMP(c); },
};
// real land profile: the Bow River north-east to Nose Hill, water rising to just under John Laurie Boulevard
function profile(c, t, d) {
  const pr = window.PROF, h = pr.h, n = h.length, k = ease(t, 0, d, 'linear'), x0 = -W * .02 - k * W * .03, x1 = W * 1.04, top = WIDE ? 360 : 660, bot = WIDE ? 800 : 1130, hs = v => bot - (v - 1050) / (1240 - 1050) * (bot - top), xs = i => lp(x0, x1, i / (n - 1));
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1428'); g.addColorStop(.6, '#2a3f63'); g.addColorStop(1, '#41587e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const r = M.rng(5); c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 60; i++) c.fillRect(r() * W, r() * top * .75, 2.5, 2.5);
  const lv = lp(1052, LV, ease(t, d * .03, d * .40, 'inOutCubic')), y = hs(lv) ; // water
  const wg = c.createLinearGradient(0, y, 0, bot + 60); wg.addColorStop(0, 'rgba(90,170,240,.95)'); wg.addColorStop(1, 'rgba(24,70,140,.95)'); c.fillStyle = wg; c.beginPath(); c.moveTo(-10, H);
  for (let x = -10; x <= W + 10; x += 12) c.lineTo(x, y + Math.sin(x * .02 + t * 2.4) * 4 + Math.sin(x * .047 - t * 1.7) * 2.5); c.lineTo(W + 10, H); c.fill();
  c.beginPath(); c.moveTo(-60, H + 10); for (let i = 0; i < n; i++) c.lineTo(xs(i), hs(h[i])); c.lineTo(W + 60, H + 10); c.closePath(); const lg = c.createLinearGradient(0, top, 0, H); lg.addColorStop(0, '#6f7f55'); lg.addColorStop(.18, '#7d6a48'); lg.addColorStop(1, '#2d2418'); c.fillStyle = lg; c.fill();
  c.save(); c.clip(); for (let j = 1; j < 22; j++) { c.strokeStyle = `rgba(0,0,0,${j % 2 ? .10 : .16})`; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < n; i += 4) c.lineTo(xs(i), hs(h[i]) + j * 34 + Math.sin(i * .05 + j) * 6); c.stroke(); } c.restore();
  c.strokeStyle = '#b9d28a'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(xs(i), hs(h[i])); c.stroke();
  // dashed level line with label
  const tag = (i, s, dy, a, col, dx = 0) => { if (a <= 0) return; const x = xs(i), yy = hs(h[i]); c.save(); c.globalAlpha = Math.min(1, a); c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(x, yy); c.lineTo(x + dx, yy + dy); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(x, yy, 12, 0, 7); c.fill(); const size = WIDE ? 44 : 50; c.font = M.font(size, 800); const w = c.measureText(s).width + size, hh = size * 1.45, X = cl(x + dx - w / 2, 30, W - (WIDE ? 30 : 120) - w), Y = yy + dy - (dy < 0 ? hh : 0); M.rr(c, X, Y, w, hh, 12); c.fillStyle = 'rgba(6,14,28,.88)'; c.fill(); c.strokeStyle = col; c.lineWidth = 3; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, X + w / 2, Y + hh / 2 + 2); c.restore(); };
  let lo = 0; for (let i = 0; i < n * .6; i++) if (h[i] < h[lo]) lo = i; let hi = 0; for (let i = 0; i < n; i++) if (h[i] > h[hi]) hi = i; hi = Math.min(hi, Math.round(n * .9));
  tag(lo, 'BOW RIVER', WIDE ? -330 : -480, ease(t, .3, .65, 'outBack'), '#7fc4ff', 0); tag(pr.jl, 'JOHN LAURIE BLVD', WIDE ? 150 : 190, ease(t, d * .42, d * .42 + .35, 'outBack'), GOLD, WIDE ? 0 : -60); tag(hi, 'NOSE HILL', WIDE ? -90 : -110, ease(t, d * .70, d * .70 + .35, 'outBack'), '#ffffff', -60);
  chip(c, 'HOW HIGH DID IT GET?', L.stampY, ease(t, 0, .35, 'outBack') * (1 - ease(t, d * .66, d * .7)), { bg: '#ffffff', color: NAVY }); chip(c, 'JUST ABOVE THE WATER', L.stampY, ease(t, d * .82, d * .82 + .35, 'outBack'), { bg: '#7fc4ff', color: NAVY });
  note(c, 'Real land profile, heights stretched · lake level approximate', 1); note(c, 'Sources: D. Leckie; City of Calgary · Terrain Tiles (Mapzen)', 0); }
// schematic: the river cuts down through the lake bed (part 0), then the soft bank sheds grains (part 1)
function cut(c, t, d, part) {
  const k = part ? 1 : ease(t, d * .22, d * .92, 'inOutSine'), zoom = part ? lp(1.25, 1.42, t / d) : lp(1.04, 1.12, t / d), fx = W * (part ? .74 : .5), fy = H * .5;
  const g = c.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, '#0d1a33'); g.addColorStop(1, '#5a7399'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let q = 0; q < 2; q++) { c.fillStyle = q ? '#33476a' : '#48608a'; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, (WIDE ? 330 : 590) + q * 40 - 70 * Math.sin(x * .0022 * (q + 1) + q * 2 + 1) - 25 * Math.sin(x * .009 + q)); c.lineTo(W, H); c.fill(); }
  c.save(); c.translate(fx, fy); c.scale(zoom, zoom); c.translate(-fx, -fy);
  const top = WIDE ? 360 : 640, base = WIDE ? 860 : 1290, deep = lp(top + 14, base, k), hw = lp(W * .05, W * (WIDE ? .13 : .15), k), wall = lp(W * .02, W * (WIDE ? .06 : .09), k), mid = W * (WIDE ? .5 : .57);
  const side = (s, i) => Math.sin(i * 1.9 + s * 2.2) * 9 + Math.sin(i * .7 + s) * 14, edge = s => { const o = []; for (let i = 0; i <= 18; i++) { const u = i / 18, yy = lp(top, deep, u); o.push([mid + s * (hw + wall * (1 - u) + side(s, i) * k * (u > .02 && u < .98 ? 1 : 0)), yy]); } return o; };
  const Lf = edge(-1), Rt = edge(1), ground = new Path2D(); ground.moveTo(-300, H + 300); ground.lineTo(-300, top); Lf.forEach(q => ground.lineTo(...q)); Rt.slice().reverse().forEach(q => ground.lineTo(...q)); ground.lineTo(W + 300, top); ground.lineTo(W + 300, H + 300); ground.closePath();
  { const bw = c.createLinearGradient(0, top, 0, base); bw.addColorStop(0, '#6d5a3c'); bw.addColorStop(1, '#3a3024'); c.fillStyle = bw; c.fillRect(-300, top + lp(2, WIDE ? 26 : 40, k), W + 600, H); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 5; for (let j = 1; j < 16; j++) { c.beginPath(); const yb = top + 40 + j * (base - top) / 15; c.moveTo(-300, yb); c.lineTo(W + 300, yb + 6); c.stroke(); } }
  c.fillStyle = '#5b5148'; c.fill(ground); c.save(); c.clip(ground); const cols = ['#e2c184', '#d3ad69', '#dcb976', '#c79f5b', '#e6c98f']; const r = M.rng(9); let yy = top, i = 0; const bedB = base + (WIDE ? 20 : 30);
  while (yy < bedB) { const hh = 14 + r() * 20; c.fillStyle = cols[i++ % 5]; c.beginPath(); c.moveTo(-300, yy); for (let x = -300; x <= W + 300; x += 60) c.lineTo(x, yy + Math.sin(x * .006 + i) * 3); c.lineTo(W + 300, yy + hh + 4); c.lineTo(-300, yy + hh + 4); c.fill(); yy += hh; }
  c.fillStyle = '#6b6258'; c.fillRect(-300, bedB, W + 600, H); for (let j = 0; j < 160; j++) { c.fillStyle = j % 2 ? '#857a6c' : '#574f46'; c.beginPath(); c.ellipse(r() * (W + 400) - 200, bedB + 20 + r() * (H - bedB), 8 + r() * 20, 6 + r() * 12, r() * 3, 0, 7); c.fill(); } c.restore();
  c.strokeStyle = '#7fa35a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(-300, top); c.lineTo(Lf[0][0], top); c.moveTo(Rt[0][0], top); c.lineTo(W + 300, top); c.stroke();
  // river
  const wl = deep - lp(6, WIDE ? 46 : 60, k), rx = hw + side(1, 17) * 0 + 14; c.save(); c.beginPath(); c.moveTo(mid - rx - 40, wl); for (let x = mid - rx - 40; x <= mid + rx + 40; x += 10) c.lineTo(x, wl + Math.sin(x * .05 + t * 5) * 3); c.lineTo(mid + rx + 40, deep + 4); c.lineTo(mid - rx - 40, deep + 4); c.closePath(); const inside = new Path2D(); Lf.forEach((q, n) => n ? inside.lineTo(...q) : inside.moveTo(...q)); Rt.slice().reverse().forEach(q => inside.lineTo(...q)); inside.closePath(); c.clip(inside); c.beginPath(); c.moveTo(mid - rx - 60, wl); for (let x = mid - rx - 60; x <= mid + rx + 60; x += 10) c.lineTo(x, wl + Math.sin(x * .05 + t * 5) * 3); c.lineTo(mid + rx + 60, deep + 6); c.lineTo(mid - rx - 60, deep + 6); c.fillStyle = '#3f93dc'; c.fill(); c.restore();
  if (part) { const q = M.rng(33); for (let n = 0; n < 90; n++) { const ph = (((t * (.35 + q() * .4) + q()) % 1) + 1) % 1, sx = Rt[0][0] - q() * 6, u = ph; const ii = Math.min(17, Math.floor(u * 18)), ex = Rt[ii][0] - 8 - q() * 26; c.fillStyle = ['#e2c184', '#c79f5b', '#b38a48'][n % 3]; c.beginPath(); c.ellipse(ex, lp(top, deep - 40, u * u * .5 + u * .5), 5 + q() * 9, 4 + q() * 6, ph * 6, 0, 7); c.fill(); } }
  c.restore();
  if (!part) { chip(c, 'OLD LAKE BED', WIDE ? 560 : 860, ease(t, .3, .65, 'outBack'), { x: WIDE ? 420 : 200, bg: '#fff4d8', color: NAVY, size: WIDE ? 46 : 42 }); chip(c, 'BOW RIVER', L.stampY, ease(t, d * .32, d * .32 + .35, 'outBack'), { bg: '#7fc4ff', color: NAVY, size: L.chip * 1.15 }); note(c, 'Source: City of Calgary', 0); }
  else { band(c, 90, 330, .5); chip(c, 'VERY PRONE TO EROSION', L.stampY, ease(t, d * .6, d * .6 + .35, 'outBack'), { bg: TAN, color: NAVY, size: L.chip * 1.2 }); note(c, 'Wording: City of Calgary, 2016', 0); }
  note(c, 'Schematic', 1); }

const TRANS = { L0: { kind: 'cut' }, L1: { kind: 'cut' }, L2: { kind: 'dissolve', dur: .4 }, L3: { kind: 'zoom', dur: .4 }, L4: { kind: 'dissolve', dur: .4 }, L5: { kind: 'dissolve', dur: .4 }, L6: { kind: 'push', dur: .4 }, L7: { kind: 'dissolve', dur: .4 }, L8: { kind: 'dissolve', dur: .4 }, L9: { kind: 'zoom', dur: .4 }, L10: { kind: 'dissolve', dur: .4 }, L11: { kind: 'dissolve', dur: .4 }, Q: { kind: 'cut' } };
function originsHeader(c) { if (!window.LOGO) return; c.save();
  if (!WIDE) { const s = 70; c.font = M.font(40, 700); const a = c.measureText('Calgary Insight ').width; c.font = M.font(40, 800); const b = c.measureText('ORIGINS').width; const x = CX - (s + 18 + a + b) / 2;
    c.drawImage(window.LOGO, x, 140, s, s); M.text(c, 'Calgary Insight', x + s + 18, 140 + s / 2, { size: 40, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 18 + a, 140 + s / 2, { size: 40, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  else { c.drawImage(window.LOGO, 48, 40, 60, 60); c.font = M.font(30, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', 124, 70, { size: 30, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', 124 + a, 70, { size: 30, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
  c.restore(); }
function thumbArt(c) { shot(c, V0a, { t: 2, level: 1 }); band(c, WIDE ? -160 : 180, WIDE ? 760 : 980, .55);
  if (!WIDE) { M.text(c, 'THIS', CX + 20, 320, { size: 190, weight: 900, align: 'center' }); M.text(c, 'WAS A', CX + 20, 500, { size: 190, weight: 900, align: 'center' }); M.text(c, 'LAKE', CX + 20, 680, { size: 250, weight: 900, align: 'center', color: '#8fd0ff' }); }
  else { M.text(c, 'THIS WAS', 90, 70, { size: 230, weight: 900 }); M.text(c, 'A LAKE', 90, 300, { size: 270, weight: 900, color: '#8fd0ff' }); }
  pin(c, -6.42, 5.28, 'NORTHWEST CALGARY', 1, { h: 1112, dy: WIDE ? 150 : 210, size: WIDE ? 58 : 60 });
  const s = WIDE ? 64 : 84, x = 90, y = WIDE ? H - s - 50 : 1480; c.drawImage(window.LOGO, x, y, s, s); const z = WIDE ? 34 : 40; c.font = M.font(z, 700); const a = c.measureText('Calgary Insight ').width; M.text(c, 'Calgary Insight', x + s + 16, y + s / 2, { size: z, base: 'middle', weight: 700, shadow: 8 }); M.text(c, 'ORIGINS', x + s + 16 + a, y + s / 2, { size: z, base: 'middle', weight: 800, color: ORANGE, shadow: 8 }); }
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
const CUESFN = () => { const s = i => sc[i].sceneStart, cues = [{ t: 0, sfx: 'impact', gain: -5 }, { t: .1, sfx: 'whoosh', gain: -12 }, { t: 0, sfx: 'wind', gain: -24, dur: 4 }];
  ORDER.forEach((id, i) => { const d = sc[i].sceneDur, a = (x, sfx, g, o = {}) => cues.push(Object.assign({ t: s(i) + x, sfx, gain: g }, o));
    if (i > 0) { const k = TRANS[ORDER[i - 1]].kind; if (k !== 'cut' || id === 'L1') cues.push({ t: Math.max(0, s(i) - .2), sfx: k === 'dissolve' ? 'whoosh_rev' : 'whoosh', gain: k === 'dissolve' ? -16 : -11 }); }
    if (id === 'L0') { a(d * .6, 'whoosh_rev', -12); a(1.1, 'pop', -13); }
    if (id === 'L1') { a(d * .16, 'pop', -11); a(d * .30, 'pop', -11); a(d * .42, 'pop', -11); a(d * .7, 'stamp', -10); }
    if (id === 'L2') { a(d * .2, 'pop', -11); a(d * .62, 'pop', -11); }
    if (id === 'L3') { a(0, 'swell', -17, { dur: d * .6 }); a(d * .16, 'impact', -9); }
    if (id === 'L4') { a(0, 'wind', -18, { dur: d }); a(.25, 'pop', -13); a(d * .62, 'pop', -12); }
    if (id === 'L5') { a(0, 'boom', -8); a(0, 'wind', -17, { dur: d }); a(d * .14, 'pop', -12); a(d * .78, 'stamp', -8); }
    if (id === 'L6') { a(d * .1, 'riser', -18, { dur: d * .6 }); a(d * .3, 'pop', -13); a(d * .72, 'ping', -11); }
    if (id === 'L7') { a(d * .05, 'swell', -17, { dur: d * .35 }); a(d * .42, 'ping', -10); a(d * .70, 'pop', -11); a(d * .82, 'stamp', -10); }
    if (id === 'L8') { a(d * .05, 'boom', -13); a(d * .26, 'whoosh_rev', -11); a(d * .8, 'stamp', -9); }
    if (id === 'L9') { a(.3, 'pop', -13); a(d * .22, 'riser', -20, { dur: d * .6 }); a(d * .9, 'thud', -8); }
    if (id === 'L10') { a(0, 'whoosh', -13); a(d * .28, 'impact', -11); a(d * .76, 'pop', -11); }
    if (id === 'L11') { a(0, 'rain', -26, { dur: d }); a(d * .6, 'stamp', -9); }
    if (id === 'Q') a(0, 'impact', -10); });
  return cues; };
window.TOTAL = () => S.total;
