/* Shia Voice · lib3d/sv3d.js — reusable 3D pieces for FORMAT v2 reels (three.js r187, MIT, vendored in lib3d/vendor/three).
   Everything is original procedural modelling (no photo tracing). All animation is a pure function of t, so any frame re-renders identically.
   Load as an ES module from an episode page served over local HTTP (render.py starts the server), with an importmap:
     "three": "../../lib3d/vendor/three/build/three.module.js", "three/addons/": "../../lib3d/vendor/three/jsm/"
   Pieces: makeStage (renderer + bloom + grade), skyDome, stars, envFromSky, terrain, dome, minaret, archWall, arcade, tiledFloor,
           lantern, lightShaft, godRays, holyLight3D, silhouette, bookshelf, library, scroll, particles, cityscape, shrine, camKeys
           (+ later episodes' pieces, listed in README; ep49: graveyard, qubba, cityWall, turbans, lightProcession; ep56: crescent, mudHouses, lightArc).
   Rules: holy personalities appear ONLY as holyLight3D (never a figure); everyone else only as silhouette() (featureless, dark). */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE, mergeGeometries };

// ---------- math ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
export const easeIn = x => Math.pow(clamp(x), 3);
export function rng(seed = 1) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function hash2(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
export function noise2(x, y) { // value noise 0..1
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
export const fbm = (x, y, o = 4) => { let a = 0, f = 1, w = .5; for (let i = 0; i < o; i++) { a += w * noise2(x * f, y * f); f *= 2; w *= .5; } return a; };

// ---------- stage: renderer, camera, bloom, colour grade ----------
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, vig: { value: .32 }, warm: { value: .06 }, grain: { value: .035 }, lift: { value: .0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float time, vig, warm, grain, lift; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec4 c=texture2D(tDiffuse,vUv); vec2 d=vUv-.5; d.x*=.62; float v=1.-vig*smoothstep(.15,.75,length(d));
      c.rgb*=v; c.rgb+=vec3(warm,warm*.45,-warm*.4)*c.rgb; c.rgb+=lift;
      c.rgb+=(h(vUv*vec2(1080.,1920.)+fract(time*7.31))-.5)*grain; gl_FragColor=vec4(c.rgb,1.); }`
};
export function makeStage({ width = 1080, height = 1920, bloom = { strength: .85, radius: .55, threshold: .6 }, exposure = 1.0 } = {}) {
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  R.setPixelRatio(1); R.setSize(width, height, false);
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = exposure; R.outputColorSpace = THREE.SRGBColorSpace;
  const cam = new THREE.PerspectiveCamera(50, width / height, .1, 5000);
  const comp = new EffectComposer(R); comp.setPixelRatio(1); comp.setSize(width, height);
  const rp = new RenderPass(new THREE.Scene(), cam); comp.addPass(rp);
  const bp = new UnrealBloomPass(new THREE.Vector2(width, height), bloom.strength, bloom.radius, bloom.threshold); comp.addPass(bp);
  comp.addPass(new OutputPass());
  const gp = new ShaderPass(GradeShader); comp.addPass(gp);
  return {
    canvas, R, cam, comp, bloom: bp, grade: gp,
    render(scene, t, opt = {}) {
      rp.scene = scene; gp.uniforms.time.value = t;
      bp.strength = opt.bloom ?? bloom.strength; R.toneMappingExposure = opt.exposure ?? exposure;
      gp.uniforms.lift.value = opt.lift ?? 0; gp.uniforms.vig.value = opt.vig ?? .32;
      comp.render();
    }
  };
}

// ---------- camera keyframes: camKeys(cam, t, [{t, p:[x,y,z], l:[x,y,z], fov}], {shake}) ----------
export function camKeys(cam, t, keys, { shake = .0, seed = 1 } = {}) {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1].t) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const u = b.t > a.t ? (b.ease || ease)(clamp((t - a.t) / (b.t - a.t))) : 1;
  const P = a.p.map((v, k) => lerp(v, b.p[k], u)), L = a.l.map((v, k) => lerp(v, b.l[k], u));
  if (shake) { P[0] += Math.sin(t * 1.7 + seed) * shake + Math.sin(t * 4.3 + seed * 2) * shake * .3; P[1] += Math.sin(t * 2.3 + seed * 3) * shake * .6; }
  cam.position.set(...P); cam.lookAt(...L);
  cam.fov = lerp(a.fov || 50, b.fov || a.fov || 50, u); cam.updateProjectionMatrix();
}

// ---------- textures ----------
export function canvasTex(w, h, draw, { repeat = null, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c); if (srgb) tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
  if (repeat) { tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(...repeat); }
  return tx;
}
export const glowTex = (inner = 'rgba(255,240,200,1)', outer = 'rgba(255,200,120,0)') => canvasTex(128, 128, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, inner); gr.addColorStop(.25, inner.replace(/,[\d.]+\)$/, ',.55)')); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
// girih-like star tile (turquoise / lapis / white) for drums and walls
export function tileTex({ base = '#0f5f73', line = '#f1e6c8', accent = '#d9a640', repeat = [6, 2] } = {}) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    g.strokeStyle = line; g.lineWidth = 5;
    const star = (cx, cy, r) => { g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * .55 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.stroke(); };
    star(128, 128, 90); star(0, 0, 90); star(256, 0, 90); star(0, 256, 90); star(256, 256, 90);
    g.fillStyle = accent; g.beginPath(); g.arc(128, 128, 18, 0, 7); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; g.strokeRect(2, 2, w - 4, h - 4);
  }, { repeat });
}
export function brickTex({ base = '#b8946a', mortar = '#8a6a48', repeat = [4, 4] } = {}) {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = mortar; g.fillRect(0, 0, w, h); const r = rng(7);
    for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) {
      const ox = (y % 2) * 16; const l = 70 + r() * 25; g.fillStyle = `hsl(32,${30 + r() * 12}%,${l * .62}%)`;
      g.fillRect(x * 32 + ox + 1, y * 16 + 1, 30, 14);
    }
  }, { repeat });
}

// ---------- sky, stars, environment ----------
export function skyDome({ top = '#1b2a5c', mid = '#e07a3f', bottom = '#f4c27a', sunDir = [0, .08, -1], sunColor = '#ffd59a', sunSize = .035, glow = .5, radius = 2400 } = {}) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, bottom: { value: new THREE.Color(bottom) },
      sunDir: { value: new THREE.Vector3(...sunDir).normalize() }, sunColor: { value: new THREE.Color(sunColor) }, sunSize: { value: sunSize }, glow: { value: glow } },
    vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `uniform vec3 top, mid, bottom, sunColor, sunDir; uniform float sunSize, glow; varying vec3 vD;
      void main(){ float y=vD.y; vec3 c = y>0. ? mix(mid, top, pow(clamp(y*1.6,0.,1.),.7)) : mix(mid, bottom, clamp(-y*5.,0.,1.));
        float d=max(dot(normalize(vD),sunDir),0.); c+=sunColor*(pow(d,8.)*glow*.6+pow(d,64.)*glow); c+=sunColor*smoothstep(1.-sunSize*.02,1.-sunSize*.015,d)*3.;
        gl_FragColor=vec4(c,1.); }`
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), m); s.renderOrder = -10; s.frustumCulled = false; return s;
}
export function stars({ n = 1500, radius = 2200, seed = 3, size = 3.2, minY = .05 } = {}) {
  const r = rng(seed), pos = [], ph = [];
  for (let i = 0; i < n; i++) { const u = r(), v = minY + r() * (1 - minY), th = u * Math.PI * 2, y = v, rr = Math.sqrt(1 - y * y); pos.push(Math.cos(th) * rr * radius, y * radius, Math.sin(th) * rr * radius); ph.push(r() * 6.28, .4 + r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { time: { value: 0 }, size: { value: size } },
    vertexShader: 'attribute vec2 ph; uniform float time,size; varying float vA; void main(){ vA=(.55+.45*sin(time*1.3*ph.y+ph.x))*ph.y; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*ph.y; gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.96,.88)*vA*smoothstep(.5,.0,d),1.); }' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.userData.update = t => m.uniforms.time.value = t; return p;
}
export function envFromSky(R, skyOpts) { // PMREM environment from a sky dome, so gold and tiles reflect the scene's light
  const s = new THREE.Scene(); s.add(skyDome({ ...skyOpts, radius: 100 }));
  const pm = new THREE.PMREMGenerator(R); const rt = pm.fromScene(s, .02); pm.dispose(); return rt.texture;
}

// ---------- ground ----------
export function terrain({ size = 4000, seg = 180, amp = 26, scale = .0026, color = '#c89a62', flatR = 0, seed = 0, rough = .95 } = {}) {
  const g = new THREE.PlaneGeometry(size, size, seg, seg); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); const d = Math.hypot(x, z);
    let h = (fbm(x * scale + seed, z * scale - seed, 4) - .45) * amp * 2 + Math.sin(x * scale * 3.1 + z * scale * 1.3) * amp * .25;
    if (flatR) h *= clamp((d - flatR) / (flatR * 1.2));
    p.setY(i, h);
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 }));
}
export function tiledFloor({ w = 60, d = 60, base = '#d8c7a4', line = '#8a6b45', accent = '#16697a', rep = 12 } = {}) {
  const tx = canvasTex(256, 256, (g, W, H) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H); g.strokeStyle = line; g.lineWidth = 6; g.strokeRect(0, 0, W, H);
    g.fillStyle = accent; g.save(); g.translate(W / 2, H / 2); g.rotate(Math.PI / 4); g.fillRect(-40, -40, 80, 80); g.restore();
    g.fillStyle = base; g.beginPath(); g.arc(W / 2, H / 2, 22, 0, 7); g.fill();
  }, { repeat: [rep, rep * d / w] });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tx, roughness: .45, metalness: .05 }));
  m.rotation.x = -Math.PI / 2; return m;
}

// ---------- architecture ----------
export const MAT = {
  gold: () => new THREE.MeshStandardMaterial({ color: '#e2b04f', metalness: 1, roughness: .26, emissive: '#3a2400', emissiveIntensity: .35 }),
  sand: () => new THREE.MeshStandardMaterial({ color: '#d9bf92', roughness: .9 }),
  brick: () => new THREE.MeshStandardMaterial({ map: brickTex(), roughness: .92 }),
  tile: (o) => new THREE.MeshStandardMaterial({ map: tileTex(o), roughness: .35, metalness: .1 }),
  dark: () => new THREE.MeshStandardMaterial({ color: '#07070a', roughness: 1, metalness: 0 }),
  wood: () => new THREE.MeshStandardMaterial({ color: '#5a3a22', roughness: .7 }),
};
function onionProfile(R, H, onion = 1.12) {
  const pts = [new THREE.Vector2(R * .98, 0), new THREE.Vector2(R * onion, H * .22), new THREE.Vector2(R * 1.02, H * .45), new THREE.Vector2(R * .7, H * .7),
    new THREE.Vector2(R * .32, H * .86), new THREE.Vector2(R * .1, H * .96), new THREE.Vector2(R * .02, H)];
  return new THREE.SplineCurve(pts).getPoints(48);
}
// dome on a tiled drum with ribs and a finial. Origin at drum base. returns Group (userData.height)
export function dome({ r = 10, h = 15, drumH = 7, onion = 1.12, mat = null, drumMat = null, ribs = 16, finial = true, windows = 12 } = {}) {
  const g = new THREE.Group(); const gold = mat || MAT.gold();
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(r * .98, r * .98, drumH, 48, 1, true), drumMat || MAT.tile({ repeat: [8, 1] })); drum.position.y = drumH / 2; g.add(drum);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(r * .99, r * .05, 8, 48), gold); lip.rotation.x = Math.PI / 2; lip.position.y = drumH; g.add(lip);
  if (windows) { const wm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffb347', emissiveIntensity: 1.6 });
    for (let i = 0; i < windows; i++) { const a = i / windows * Math.PI * 2; const w = new THREE.Mesh(new THREE.BoxGeometry(r * .16, drumH * .5, .3), wm); w.position.set(Math.cos(a) * r * .99, drumH * .45, Math.sin(a) * r * .99); w.rotation.y = -a + Math.PI / 2; g.add(w); } }
  const shell = new THREE.Mesh(new THREE.LatheGeometry(onionProfile(r, h, onion), 64), gold); shell.position.y = drumH; g.add(shell);
  if (ribs) { const prof = onionProfile(r * 1.012, h, onion); const rg = [];
    for (let i = 0; i < ribs; i++) { const a = i / ribs * Math.PI * 2; const curve = new THREE.CatmullRomCurve3(prof.map(p => new THREE.Vector3(Math.cos(a) * p.x, p.y + drumH, Math.sin(a) * p.x)));
      rg.push(new THREE.TubeGeometry(curve, 40, r * .018, 5, false)); }
    g.add(new THREE.Mesh(mergeGeometries(rg), gold)); }
  if (finial) { const f = new THREE.Group(); const y0 = drumH + h;
    [[.12, 0], [.08, .1], [.06, .19]].forEach(([s, dy]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r * s, 16, 12), gold); b.position.y = y0 + r * dy + r * s * .5; f.add(b); });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(r * .015, r * .015, r * .5, 6), gold); rod.position.y = y0 + r * .45; f.add(rod);
    const cr = new THREE.Mesh(new THREE.TorusGeometry(r * .09, r * .018, 6, 24, Math.PI * 1.3), gold); cr.position.y = y0 + r * .72; cr.rotation.z = Math.PI * .85; f.add(cr); g.add(f); }
  g.userData.height = drumH + h + r * .8; return g;
}
export function minaret({ h = 60, r = 2.6, mat = null, tile = null, gold = null, balconies = 2, lightCol = '#ffcf7a' } = {}) {
  const g = new THREE.Group(); const gm = gold || MAT.gold(); const tm = tile || MAT.tile({ base: '#145c6e', repeat: [3, 10] }); const bm = mat || MAT.brick();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.35, r * 1.5, h * .12, 8), bm); base.position.y = h * .06; g.add(base);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r * 1.12, h * .78, 24), tm); shaft.position.y = h * .12 + h * .39; g.add(shaft);
  const lm = new THREE.MeshStandardMaterial({ color: '#3a2a10', emissive: lightCol, emissiveIntensity: 2.2 });
  for (let b = 0; b < balconies; b++) { const y = h * (.55 + b * .3);
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.55, r * 1.05, r * .6, 24), gm); bal.position.y = y; g.add(bal);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.5, r * .07, 6, 32), lm); ring.rotation.x = Math.PI / 2; ring.position.y = y + r * .45; g.add(ring); }
  const lan = new THREE.Mesh(new THREE.CylinderGeometry(r * .8, r * .85, h * .08, 12), lm); lan.position.y = h * .94; g.add(lan);
  const cap = new THREE.Mesh(new THREE.LatheGeometry(onionProfile(r * .95, h * .1, 1.08), 24), gm); cap.position.y = h * .98; g.add(cap);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(.05 * r, .05 * r, h * .05, 6), gm); tip.position.y = h * 1.1; g.add(tip);
  g.userData.height = h * 1.13; return g;
}
// wall slab with one pointed (Persian four-centred) arch opening; origin bottom-centre
export function archShape(w, h, aw, ah, spring = .62) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath();
  const hole = new THREE.Path(); const sy = ah * spring, hw = aw / 2;
  hole.moveTo(-hw, 0); hole.lineTo(-hw, sy); hole.quadraticCurveTo(-hw, ah * .93, 0, ah); hole.quadraticCurveTo(hw, ah * .93, hw, sy); hole.lineTo(hw, 0); hole.closePath();
  s.holes.push(hole); return s;
}
export function archWall({ w = 8, h = 10, aw = 5, ah = 8, depth = 1, mat = null, trim = null } = {}) {
  const geo = new THREE.ExtrudeGeometry(archShape(w, h, aw, ah), { depth, bevelEnabled: false, curveSegments: 16 }); geo.translate(0, 0, -depth / 2);
  const m = new THREE.Mesh(geo, mat || MAT.brick()); const g = new THREE.Group(); g.add(m);
  if (trim) { const tr = new THREE.Mesh(new THREE.BoxGeometry(w, h * .06, depth * 1.1), trim); tr.position.y = h - h * .03; g.add(tr); }
  return g;
}
export function arcade({ n = 6, w = 8, h = 10, aw = 5.4, ah = 8, depth = 1.2, mat = null, trim = null } = {}) {
  const g = new THREE.Group(); const m = mat || MAT.brick(); const tm = trim || MAT.tile({ repeat: [n * 2, 1] });
  const geos = []; for (let i = 0; i < n; i++) { const geo = new THREE.ExtrudeGeometry(archShape(w, h, aw, ah), { depth, bevelEnabled: false, curveSegments: 14 }); geo.translate((i - (n - 1) / 2) * w, 0, -depth / 2); geos.push(geo); }
  g.add(new THREE.Mesh(mergeGeometries(geos), m));
  const band = new THREE.Mesh(new THREE.BoxGeometry(n * w, h * .12, depth * 1.08), tm); band.position.y = h - h * .06; g.add(band);
  return g;
}
// a whole shrine: courtyard walls with arcades, a gold dome on a cubic base, two minarets, and an iwan gate
export function shrine({ scale = 1, domeR = 11, minH = 62, court = 90, seed = 1 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold(); const brick = MAT.brick();
  const base = new THREE.Mesh(new THREE.BoxGeometry(domeR * 2.6, domeR * 1.6, domeR * 2.6), MAT.tile({ base: '#1a4f8a', repeat: [4, 2] })); base.position.y = domeR * .8; g.add(base);
  const d = dome({ r: domeR, h: domeR * 1.45, drumH: domeR * .6, mat: gold }); d.position.y = domeR * 1.6; g.add(d);
  [-1, 1].forEach(s => { const m = minaret({ h: minH, r: domeR * .2, gold }); m.position.set(s * domeR * 1.65, 0, domeR * .9); g.add(m); });
  const C = court / 2; const ah = 11, aw = 7.4;
  [[0, -C, 0], [0, C, Math.PI], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry], k) => {
    const a = arcade({ n: Math.round(court / 9), w: 9, h: 13, aw, ah, mat: brick }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a);
  });
  const iwan = archWall({ w: 22, h: 26, aw: 12, ah: 21, depth: 3, mat: MAT.tile({ base: '#145c6e', repeat: [3, 3] }), trim: gold }); iwan.position.set(0, 0, C + .1); g.add(iwan);
  const floor = tiledFloor({ w: court, d: court, rep: 14 }); floor.position.y = .05; g.add(floor);
  g.scale.setScalar(scale); return g;
}

// ---------- light ----------
const shaftMat = (color, opacity) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  uniforms: { color: { value: new THREE.Color(color) }, opacity: { value: opacity }, time: { value: 0 } },
  vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
  fragmentShader: `uniform vec3 color; uniform float opacity, time; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
    void main(){ float edge=pow(abs(dot(vN,vV)),1.6); float along=smoothstep(0.,.25,vUv.y)*smoothstep(1.,.55,vUv.y);
      float flick=.85+.15*sin(vUv.x*40.+time*1.5); gl_FragColor=vec4(color*edge*along*opacity*flick,1.); }`
});
export function lightShaft({ rTop = .5, rBottom = 6, len = 40, color = '#ffd89a', opacity = .5 } = {}) {
  const geo = new THREE.CylinderGeometry(rTop, rBottom, len, 32, 1, true); geo.translate(0, -len / 2, 0);
  const m = new THREE.Mesh(geo, shaftMat(color, opacity)); m.userData.update = t => m.material.uniforms.time.value = t; return m;
}
// volumetric god rays: a fan of soft shafts from a point (e.g. a high window or the sky)
export function godRays({ n = 7, spread = .5, len = 90, color = '#ffd9a0', opacity = .22, seed = 2, rBottom = 7 } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  for (let i = 0; i < n; i++) { const s = lightShaft({ rTop: .4, rBottom: rBottom * (.6 + r() * .8), len: len * (.8 + r() * .4), color, opacity: opacity * (.6 + r() * .6) });
    s.rotation.z = (r() - .5) * spread; s.rotation.x = (r() - .5) * spread * .6; s.userData.ph = r() * 6; g.add(s); }
  g.userData.update = t => g.children.forEach(s => { s.userData.update(t); s.material.uniforms.opacity.value = opacity * (.7 + .3 * Math.sin(t * .7 + s.userData.ph)); });
  return g;
}
export function lantern({ color = '#ffb347', intensity = 30, dist = 30, size = 1, seed = 1 } = {}) {
  const g = new THREE.Group(); const metal = new THREE.MeshStandardMaterial({ color: '#2a1d10', metalness: .8, roughness: .4 });
  const glass = new THREE.MeshStandardMaterial({ color: '#000', emissive: color, emissiveIntensity: 3 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.42 * size, .32 * size, 1.1 * size, 6), glass); g.add(body);
  const top = new THREE.Mesh(new THREE.ConeGeometry(.55 * size, .6 * size, 6), metal); top.position.y = .85 * size; g.add(top);
  const bot = new THREE.Mesh(new THREE.ConeGeometry(.4 * size, .35 * size, 6), metal); bot.rotation.x = Math.PI; bot.position.y = -.72 * size; g.add(bot);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.12 * size, .03 * size, 6, 12), metal); ring.position.y = 1.25 * size; g.add(ring);
  const L = new THREE.PointLight(color, intensity, dist, 2); g.add(L);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,210,140,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .8 })); halo.scale.setScalar(4 * size); g.add(halo);
  const r = rng(seed); const ph = r() * 10;
  g.userData.update = t => { const f = .85 + .1 * Math.sin(t * 9 + ph) + .05 * Math.sin(t * 23 + ph * 2); L.intensity = intensity * f; glass.emissiveIntensity = 3 * f; halo.material.opacity = .75 * f; };
  return g;
}
export function particles({ n = 600, box = [60, 40, 60], center = [0, 20, 0], color = '#ffe2a8', size = 6, speed = .6, seed = 5, opacity = .8, rise = 1 } = {}) {
  const r = rng(seed), pos = [], ph = [];
  for (let i = 0; i < n; i++) { pos.push((r() - .5) * box[0], r() * box[1], (r() - .5) * box[2]); ph.push(r() * 6.28, .5 + r()); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { time: { value: 0 }, size: { value: size }, color: { value: new THREE.Color(color) }, H: { value: box[1] }, speed: { value: speed }, opacity: { value: opacity }, rise: { value: rise } },
    vertexShader: `attribute vec2 ph; uniform float time,size,H,speed,rise; varying float vA;
      void main(){ vec3 p=position; p.y=mod(p.y+time*speed*ph.y*rise, H); p.x+=sin(time*.6*ph.y+ph.x)*1.5; p.z+=cos(time*.5*ph.y+ph.x)*1.5;
        vA=smoothstep(0.,H*.15,p.y)*smoothstep(H,H*.8,p.y)*(.5+.5*sin(time*2.*ph.y+ph.x));
        vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=min(size*ph.y*(300./-mv.z), 28.); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: 'uniform vec3 color; uniform float opacity; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(color*vA*opacity*smoothstep(.5,0.,d),1.); }' });
  const p = new THREE.Points(g, m); p.position.set(center[0], center[1] - box[1] / 2, center[2]); p.frustumCulled = false;
  p.userData.update = t => m.uniforms.time.value = t; return p;
}
// holy personality = light only: a tall soft pillar, a radiant core, rising motes, a warm point light. Never a figure.
export function holyLight3D({ h = 14, color = '#fff1c9', intensity = 60, seed = 9 } = {}) {
  const g = new THREE.Group();
  const pillar = lightShaft({ rTop: h * .1, rBottom: h * .18, len: h, color, opacity: .7 }); pillar.position.y = h; g.add(pillar);
  const outer = lightShaft({ rTop: h * .25, rBottom: h * .45, len: h * 1.3, color: '#ffd27a', opacity: .35 }); outer.position.y = h * 1.15; g.add(outer);
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,250,230,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); core.scale.set(h * .45, h * .95, 1); core.material.opacity = .7; core.position.y = h * .55; g.add(core);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,215,140,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .35 })); halo.scale.setScalar(h * 1.8); halo.position.y = h * .6; g.add(halo);
  const motes = particles({ n: 260, box: [h * .7, h * 1.5, h * .7], center: [0, h * .75, 0], color: '#fff0c0', size: 3, speed: 1.6, seed });
  g.add(motes); const L = new THREE.PointLight(color, intensity, h * 6, 1.5); L.position.y = h * .6; g.add(L);
  g.userData.update = (t, k = 1) => { pillar.userData.update(t); outer.userData.update(t); motes.userData.update(t);
    const p = k * (.92 + .08 * Math.sin(t * 2.1)); core.material.opacity = .8 * p; halo.material.opacity = .35 * p; pillar.material.uniforms.opacity.value = .7 * p; outer.material.uniforms.opacity.value = .3 * p; L.intensity = intensity * p; motes.material.uniforms.opacity.value = .8 * p; };
  return g;
}
// featureless dark figure (robe + head + turban); pose: stand | sit | lie | bow
// ep57: staff:true adds a walking staff in the right hand side; stoop (radians, e.g. .25) bends an old man forward.
export function silhouette({ pose = 'stand', h = 1.75, mat = null, veil = false, staff = false, stoop = 0 } = {}) {
  const g = new THREE.Group(); const m = mat || MAT.dark();
  const robeProf = [[0, 0], [.34, 0], [.3, .35], [.24, .62], [.22, .78], [.12, .84], [0, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const robe = new THREE.Mesh(new THREE.LatheGeometry(robeProf, 24), m); const head = new THREE.Mesh(new THREE.SphereGeometry(h * .075, 16, 12), m); head.position.y = h * .92;
  const turban = new THREE.Mesh(new THREE.SphereGeometry(h * .085, 16, 10, 0, Math.PI * 2, 0, Math.PI * .55), m); turban.position.y = h * .955; turban.scale.y = .9;
  const body = new THREE.Group(); body.add(robe, head);
  if (veil) { const vp = [[0, 1.0], [.1, .99], [.15, .93], [.18, .84], [.3, .7], [.36, .5], [.38, .0]].map(([x, y]) => new THREE.Vector2(x * h, y * h)); body.add(new THREE.Mesh(new THREE.LatheGeometry(vp.reverse(), 24), m)); }
  else body.add(turban); // veil = a woman: a full draped chador from head to ground, still featureless
  if (pose === 'sit') { body.scale.y = .62; body.position.y = 0; }
  if (pose === 'lie') { body.rotation.z = Math.PI / 2; body.position.set(h * .45, h * .2, 0); }
  if (pose === 'bow') { body.rotation.x = .35; }
  if (stoop) { body.rotation.x += stoop; body.position.z += Math.sin(stoop) * h * .1; }
  if (staff) { const st = new THREE.Mesh(new THREE.CylinderGeometry(h * .012, h * .016, h * (pose === 'sit' ? .9 : 1.08), 8), m);
    if (pose === 'sit') { st.position.set(h * .3, h * .42, h * .12); st.rotation.z = -.35; } else { st.position.set(h * .27, h * .54, h * .2); st.rotation.x = .08; } g.add(st); }
  g.add(body); return g;
}

// ---------- books ----------
const SPINES = ['#6b2a1e', '#3d4f2a', '#2a3550', '#7a5a2a', '#4a2a3a', '#5c3a1e', '#8a6a3a', '#2f4a4a'];
export function bookshelf({ w = 6, h = 9, d = 1.2, rows = 7, seed = 1, wood = null } = {}) {
  const g = new THREE.Group(); const wm = wood || MAT.wood(); const r = rng(seed);
  const parts = [new THREE.BoxGeometry(.25, h, d).translate(-w / 2, h / 2, 0), new THREE.BoxGeometry(.25, h, d).translate(w / 2, h / 2, 0), new THREE.BoxGeometry(w, .25, d).translate(0, h, 0), new THREE.BoxGeometry(w, h, .1).translate(0, h / 2, -d / 2)];
  for (let k = 0; k <= rows; k++) parts.push(new THREE.BoxGeometry(w, .14, d).translate(0, k * h / rows + .07, 0));
  g.add(new THREE.Mesh(mergeGeometries(parts), wm));
  const per = Math.floor(w / .16) * rows; const bm = new THREE.MeshStandardMaterial({ roughness: .6, metalness: .05 }); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), bm, per);
  const M = new THREE.Matrix4(), C = new THREE.Color(); let n = 0;
  for (let k = 0; k < rows; k++) { let x = -w / 2 + .2; const y0 = k * h / rows + .14; const sh = h / rows - .25;
    while (x < w / 2 - .25 && n < per) { const bw = .1 + r() * .1, bh = sh * (.7 + r() * .28); const lean = r() < .06 ? .2 : 0;
      M.compose(new THREE.Vector3(x + bw / 2, y0 + bh / 2, .05), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, lean)), new THREE.Vector3(bw, bh, d * .8));
      im.setMatrixAt(n, M); im.setColorAt(n, C.set(SPINES[Math.floor(r() * SPINES.length)]).multiplyScalar(.7 + r() * .6)); n++; x += bw + .01; } }
  im.count = n; g.add(im); return g;
}
// a long hall of shelves along z (aisle on x=0), with arches overhead
export function library({ len = 80, shelvesPerSide = 10, h = 9, seed = 4 } = {}) {
  const g = new THREE.Group(); const wood = MAT.wood();
  for (let i = 0; i < shelvesPerSide; i++) for (const s of [-1, 1]) {
    const b = bookshelf({ w: 6.5, h, d: 1.2, rows: 8, seed: seed + i * 7 + (s > 0 ? 3 : 0), wood }); b.position.set(s * 6, 0, -i * (len / shelvesPerSide)); b.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(b); }
  return g;
}
// parchment letter with a line of calligraphy (font must already be loaded): returns Group with .userData.open(u) 0..1
export function scroll({ w = 6, h = 8, text = '', font = '120px Amiri', sub = '', subFont = '50px Amiri', ink = '#3a2410' } = {}) {
  const tx = canvasTex(768, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#f3e2bb'); gr.addColorStop(1, '#dcc394'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const r = rng(11); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,80,30,${r() * .05})`; g.fillRect(r() * W, r() * H, 2 + r() * 8, 2 + r() * 8); }
    g.strokeStyle = 'rgba(140,90,30,.6)'; g.lineWidth = 6; g.strokeRect(40, 40, W - 80, H - 80); g.lineWidth = 2; g.strokeRect(56, 56, W - 112, H - 112);
    g.fillStyle = ink; g.textAlign = 'center'; g.direction = 'rtl'; g.font = subFont; if (sub) g.fillText(sub, W / 2, 300);
    g.font = font; g.fillStyle = '#7a1f12'; if (text) g.fillText(text, W / 2, 560);
    g.font = subFont; g.fillStyle = ink; for (let k = 0; k < 4; k++) { g.fillRect(140, 700 + k * 60, W - 280 - (k * 37 % 120), 6); }
  });
  const g = new THREE.Group();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 1), new THREE.MeshStandardMaterial({ map: tx, roughness: .85, side: THREE.DoubleSide, emissive: '#3a2a12', emissiveIntensity: .15 })); g.add(sheet);
  const rm = new THREE.MeshStandardMaterial({ color: '#cfb27c', roughness: .7 }); const knob = MAT.gold();
  const rolls = [1, -1].map(s => { const rr = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, w * 1.08, 20), rm); c.rotation.z = Math.PI / 2; rr.add(c);
    [-1, 1].forEach(e => { const k = new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), knob); k.position.x = e * w * .56; rr.add(k); }); g.add(rr); return rr; });
  g.userData.open = u => { const hh = Math.max(.02, u) * h; sheet.scale.y = Math.max(.02, u); rolls[0].position.y = hh / 2; rolls[1].position.y = -hh / 2; };
  g.userData.open(1); return g;
}

// ---------- city: an original old-Baghdad-like riverside city (houses, domes, minarets, river, lit windows) ----------
export function cityscape({ seed = 21, radius = 700, n = 900, river = true, riverW = 90, palms = true, domes = 7, minarets = 9, clear = [] } = {}) { // clear: [[x, z, r], ...] kept free of buildings
  const g = new THREE.Group(); const r = rng(seed);
  const houseM = new THREE.MeshStandardMaterial({ color: '#c9a578', roughness: .95 }); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), houseM, n);
  const win = []; const M = new THREE.Matrix4(), C = new THREE.Color(); let k = 0;
  const okXZ = (x, z) => (!river || Math.abs(x - Math.sin(z * .004) * 60) > riverW * .75) && clear.every(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) > cr);
  for (let i = 0; i < n * 3 && k < n; i++) { const a = r() * Math.PI * 2, d = 40 + Math.sqrt(r()) * radius, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!okXZ(x, z)) continue;
    const w = 8 + r() * 14, dd = 8 + r() * 14, hh = 5 + r() * 9 + (r() < .1 ? 8 : 0);
    M.compose(new THREE.Vector3(x, hh / 2, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r() * .3, 0)), new THREE.Vector3(w, hh, dd)); im.setMatrixAt(k, M);
    im.setColorAt(k, C.set('#c9a578').offsetHSL((r() - .5) * .03, (r() - .5) * .1, (r() - .5) * .12)); k++;
    if (r() < .55) win.push(x + (r() - .5) * w * .6, hh * (.35 + r() * .4), z + (r() < .5 ? -1 : 1) * dd * .51); }
  im.count = k; g.add(im);
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(win, 3));
  const wp = new THREE.Points(wg, new THREE.PointsMaterial({ color: '#ffc46b', size: 3.2, sizeAttenuation: true, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(wp);
  const gold = MAT.gold(), turq = MAT.tile({ base: '#167a8a', repeat: [6, 1] });
  for (let i = 0; i < domes; i++) { const a = r() * Math.PI * 2, d = 120 + r() * radius * .7, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!okXZ(x, z)) { i--; continue; }
    const dm = dome({ r: 7 + r() * 6, h: 10 + r() * 8, drumH: 4 + r() * 3, mat: r() < .4 ? gold : MAT.tile({ base: '#1d7f8f', repeat: [4, 2] }), drumMat: turq, ribs: 0, windows: 8 }); dm.position.set(x, 10, z); g.add(dm);
    const b = new THREE.Mesh(new THREE.BoxGeometry(22, 10, 22), houseM); b.position.set(x, 5, z); g.add(b); }
  for (let i = 0; i < minarets; i++) { const a = r() * Math.PI * 2, d = 90 + r() * radius * .8, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!okXZ(x, z)) { i--; continue; }
    const mn = minaret({ h: 32 + r() * 26, r: 1.6 + r() * .8, gold }); mn.position.set(x, 0, z); g.add(mn); }
  if (river) { const rg = new THREE.PlaneGeometry(riverW * 1.6, radius * 3, 8, 120); rg.rotateX(-Math.PI / 2); const p = rg.attributes.position;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + Math.sin(p.getZ(i) * .004) * 60);
    const water = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: '#4a7a92', roughness: .12, metalness: .6 })); water.position.y = .4; g.add(water); }
  if (palms) { const trunk = new THREE.MeshStandardMaterial({ color: '#4a3420', roughness: 1 }), leaf = new THREE.MeshStandardMaterial({ color: '#2f4a22', roughness: .9, side: THREE.DoubleSide });
    const tg = [], lg = []; for (let i = 0; i < 140; i++) { const z = (r() - .5) * radius * 2.4, side = r() < .5 ? -1 : 1, x = Math.sin(z * .004) * 60 + side * (riverW * .8 + r() * 30); const th = 9 + r() * 6;
      tg.push(new THREE.CylinderGeometry(.35, .5, th, 5).translate(x, th / 2, z));
      for (let f = 0; f < 7; f++) { const a = f / 7 * Math.PI * 2; const lf = new THREE.PlaneGeometry(1.4, 6); lf.translate(0, 3, 0); lf.rotateX(-1.1); lf.rotateY(a); lf.translate(x, th, z); lg.push(lf); } }
    g.add(new THREE.Mesh(mergeGeometries(tg), trunk)); g.add(new THREE.Mesh(mergeGeometries(lg), leaf)); }
  return g;
}
// update every child that has userData.update
export function tick(root, t) { root.traverse(o => { if (o.userData && o.userData.update && o !== root) o.userData.update(t); }); }

// ---------- added ep45 (Goharshad): turquoise mosque, inscription band, coins ----------
// abstract calligraphy band (pseudo-thuluth strokes, NOT real text) on lapis; userData.reveal(u) 0..1 lights it gold from the right (RTL)
export function calligraphyBand({ w = 20, h = 2.4, seed = 3, base = '#0d2f6a', ink = '#f4f0e2', gold = '#ffd36a', glow = 1.25 } = {}) {
  const draw = (col, bg) => (g, W, H) => {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = '#d9a640'; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10); }
    const r = rng(seed); g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
    for (let x = 40; x < W - 40;) { // tall uprights (alif/lam-like), long sweeping baselines, dots
      const k = r(); g.lineWidth = 10 + r() * 6;
      if (k < .45) { g.beginPath(); g.moveTo(x, H * .82); g.lineTo(x + 6, H * (.16 + r() * .1)); g.stroke(); x += 26 + r() * 20; }
      else if (k < .75) { const l = 60 + r() * 110; g.beginPath(); g.moveTo(x, H * .55); g.bezierCurveTo(x + l * .2, H * .95, x + l * .8, H * .95, x + l, H * (.5 + r() * .2)); g.stroke(); x += l * .7; }
      else { g.beginPath(); g.arc(x + 12, H * (.3 + r() * .4), 7 + r() * 4, 0, 7); g.fill(); x += 22; }
    }
  };
  const base_t = canvasTex(2048, 256, draw(ink, base)); const glow_t = canvasTex(2048, 256, draw(gold, null), { srgb: true });
  const g = new THREE.Group();
  const m0 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: base_t, roughness: .4, metalness: .1, emissive: '#ffffff', emissiveMap: base_t, emissiveIntensity: .12 })); g.add(m0);
  const gm = new THREE.MeshBasicMaterial({ map: glow_t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(glow, glow * .8, glow * .45) });
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(-w / 2, 0, 0); const m1 = new THREE.Mesh(geo, gm); m1.position.set(w / 2, 0, .02); g.add(m1);
  g.userData.reveal = u => { u = clamp(u); m1.scale.x = Math.max(.001, u); glow_t.repeat.x = Math.max(.001, u); glow_t.offset.x = 1 - Math.max(.001, u); m1.visible = u > .002; };
  g.userData.reveal(0); return g;
}
// a Timurid-style congregational mosque: a tall iwan portal (pishtaq) with an inscription band, a turquoise onion dome behind,
// two minarets flanking the portal, side arcades. Origin = portal base centre, facing +z. userData: band, dome, minarets
export function blueMosque({ portalW = 28, portalH = 38, domeR = 14, minH = 52, seed = 5 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold();
  const tileL = MAT.tile({ base: '#14307a', line: '#f1e6c8', accent: '#e0b040', repeat: [3, 4] });
  const tileT = MAT.tile({ base: '#1c8fa0', line: '#f6f0dc', accent: '#0d3a7a', repeat: [10, 3] });
  const portal = archWall({ w: portalW, h: portalH, aw: portalW * .56, ah: portalH * .78, depth: 4, mat: tileL }); g.add(portal);
  const niche = new THREE.Mesh(new THREE.PlaneGeometry(portalW * .56, portalH * .78), new THREE.MeshStandardMaterial({ color: '#0a1838', roughness: .6, emissive: '#1a2a5a', emissiveIntensity: .3 })); niche.position.set(0, portalH * .39, -1.8); g.add(niche);
  // muqarnas hint: rows of small gold cells in the niche head
  const cells = []; for (let row = 0; row < 4; row++) for (let i = -6 + row; i <= 6 - row; i++) cells.push(new THREE.BoxGeometry(1.1, .8, .6).translate(i * 1.3, portalH * .62 + row * 1.4, -1.6));
  g.add(new THREE.Mesh(mergeGeometries(cells), MAT.tile({ base: '#e8d8a8', line: '#14307a', accent: '#1c8fa0', repeat: [1, 1] })));
  const band = calligraphyBand({ w: portalW * .92, h: 2.6, seed }); band.position.set(0, portalH * .93, 2.05); g.add(band);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(portalW * .22, portalH * .3), new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffb347', emissiveIntensity: 1.4 })); door.position.set(0, portalH * .15, -1.7); g.add(door);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(portalW * 1.5, portalH * .7, 30), MAT.brick()); hall.position.set(0, portalH * .35, -17); g.add(hall);
  const d = dome({ r: domeR, h: domeR * 1.5, drumH: domeR * .9, mat: tileT, drumMat: MAT.tile({ base: '#14307a', repeat: [10, 1] }), ribs: 0 }); d.position.set(0, portalH * .7, -20); g.add(d);
  const mins = [-1, 1].map(s => { const m = minaret({ h: minH, r: 2.2, tile: MAT.tile({ base: '#1c8fa0', repeat: [3, 10] }), gold, balconies: 1 }); m.position.set(s * (portalW / 2 + 1.5), 0, 0); g.add(m); return m; });
  [-1, 1].forEach(s => { const a = arcade({ n: 4, w: 9, h: 14, aw: 6, ah: 10.5, mat: MAT.brick(), trim: MAT.tile({ base: '#1c8fa0', repeat: [8, 1] }) }); a.position.set(s * (portalW / 2 + 3 + 18), 0, -.5); g.add(a); });
  g.userData = { band, dome: d, minarets: mins }; return g;
}
// instanced gold coins that fall and spin through a box; userData.update(t)
export function coins({ n = 140, box = [16, 18, 8], center = [0, 9, 0], r = .32, seed = 6, speed = 3 } = {}) {
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, r * .18, 20), MAT.gold(), n); const R = rng(seed);
  const P = Array.from({ length: n }, () => [(R() - .5) * box[0], R() * box[1], (R() - .5) * box[2], R() * 6, .6 + R() * .8]);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(1, 1, 1), V = new THREE.Vector3();
  im.userData.update = t => { P.forEach(([x, y, z, ph, sp], i) => { const yy = ((y - t * speed * sp) % box[1] + box[1]) % box[1]; E.set(t * 3 * sp + ph, ph, t * 2 + ph); Q.setFromEuler(E);
    V.set(center[0] + x + Math.sin(t + ph) * .4, center[1] - box[1] / 2 + yy, center[2] + z); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  im.userData.update(0); im.frustumCulled = false; return im;
}

// ---------- added ep46 (Sayyida Ruqayya, Damascus): covered souq, mirror-work room, zarih, ruins, inscribed stone, small shrine ----------
export const stoneMat = (tint = '#bdb3a4', rough = .95) => { const m = new THREE.MeshStandardMaterial({ map: brickTex({ repeat: [3, 3] }), color: tint, roughness: rough }); return m; };
export const whiteStone = () => new THREE.MeshStandardMaterial({ color: '#ece4d4', roughness: .62, metalness: 0 });
// twinkling points spread over a w x h rectangle (local XY plane, facing +z): mirror glints, sparkle bursts
export function sparkles({ n = 400, w = 10, h = 10, seed = 8, size = 5, color = '#ffffff', depth = .05, speed = 2.2 } = {}) {
  const r = rng(seed), pos = [], ph = [];
  for (let i = 0; i < n; i++) { pos.push((r() - .5) * w, (r() - .5) * h, (r() - .5) * depth); ph.push(r() * 6.28, .4 + r() * 1.2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { time: { value: 0 }, size: { value: size }, color: { value: new THREE.Color(color) }, k: { value: 1 }, speed: { value: speed } },
    vertexShader: 'attribute vec2 ph; uniform float time,size,speed; varying float vA; void main(){ float s=sin(time*speed*ph.y+ph.x); vA=pow(max(s,0.),6.); vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*ph.y*(260./-mv.z),30.); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 color; uniform float k; varying float vA; void main(){ vec2 q=gl_PointCoord-.5; float d=length(q); float star=max(0.,1.-abs(q.x)*14.)*max(0.,1.-abs(q.y)*2.2)+max(0.,1.-abs(q.y)*14.)*max(0.,1.-abs(q.x)*2.2); gl_FragColor=vec4(color*vA*k*(smoothstep(.5,0.,d)*.8+star*.9),1.); }' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.userData.update = t => m.uniforms.time.value = t; p.userData.k = v => m.uniforms.k.value = v; return p;
}
// Persian mirror-mosaic (aine-kari) texture: small faceted silver pieces in star/diamond patterns with dark grout
export function mirrorTex({ repeat = [4, 4], seed = 12, tint = 0 } = {}) {
  return canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#1a1c22'; g.fillRect(0, 0, W, H); const r = rng(seed); const s = 32;
    for (let y = 0; y < H / s; y++) for (let x = 0; x < W / s; x++) { const cx = x * s + s / 2, cy = y * s + s / 2; const l = 55 + r() * 45;
      g.fillStyle = `hsl(${tint ? 40 : 210},${tint ? 40 : 8}%,${l}%)`; g.save(); g.translate(cx, cy); g.rotate(((x + y) % 2) * Math.PI / 4);
      g.fillRect(-s * .36, -s * .36, s * .72, s * .72); g.restore();
      if ((x + y) % 3 === 0) { g.fillStyle = `hsl(42,70%,${50 + r() * 25}%)`; g.beginPath(); g.arc(cx + s / 2, cy + s / 2, 4, 0, 7); g.fill(); } }
    g.strokeStyle = 'rgba(230,200,120,.55)'; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.strokeRect(k * 128 + 2, 2, 124, 508); }
  }, { repeat });
}
export const mirrorMat = (o = {}) => new THREE.MeshStandardMaterial({ map: mirrorTex(o), metalness: .95, roughness: .12, color: '#ffffff', emissive: '#ffffff', emissiveMap: mirrorTex(o), emissiveIntensity: .06 });
// a lantern-lit shrine room lined with mirror-work: walls with arched niches, a mirror dome overhead, a marble floor, glints everywhere.
// origin = floor centre; userData.glints (sparkles groups)
export function mirrorRoom({ w = 18, d = 18, h = 11, domeR = 8, seed = 3 } = {}) {
  const g = new THREE.Group(); const mm = mirrorMat({ repeat: [4, 3], seed }); const gold = MAT.gold();
  const fl = tiledFloor({ w, d, base: '#e8e2d6', line: '#9a8a70', accent: '#2a6a5a', rep: 8 }); g.add(fl);
  const glints = [];
  [[0, -d / 2, 0], [0, d / 2, Math.PI], [-w / 2, 0, Math.PI / 2], [w / 2, 0, -Math.PI / 2]].forEach(([x, z, ry], i) => {
    const span = i < 2 ? w : d; const wall = new THREE.Group();
    const n = 3; for (let k = 0; k < n; k++) { const a = archWall({ w: span / n, h, aw: span / n * .62, ah: h * .72, depth: .6, mat: mm }); a.position.x = (k - (n - 1) / 2) * span / n; wall.add(a);
      const niche = new THREE.Mesh(new THREE.PlaneGeometry(span / n * .62, h * .72), mm); niche.position.set(a.position.x, h * .36, -.5); wall.add(niche); }
    const band = new THREE.Mesh(new THREE.BoxGeometry(span, .5, .8), gold); band.position.y = h - .25; wall.add(band);
    const sp = sparkles({ n: 260, w: span, h: h, seed: seed + i, size: 4 }); sp.position.set(0, h / 2, .45); wall.add(sp); glints.push(sp);
    wall.position.set(x, 0, z); wall.rotation.y = ry; g.add(wall); });
  // ceiling slab with an opening, and a mirror dome (inside visible)
  const ring = new THREE.Shape(); ring.moveTo(-w / 2, -d / 2); ring.lineTo(w / 2, -d / 2); ring.lineTo(w / 2, d / 2); ring.lineTo(-w / 2, d / 2); ring.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, domeR, 0, Math.PI * 2, true); ring.holes.push(hole);
  const ceil = new THREE.Mesh(new THREE.ShapeGeometry(ring, 32), mm); ceil.rotation.x = Math.PI / 2; ceil.position.y = h; g.add(ceil);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(domeR, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: mirrorTex({ repeat: [10, 4], seed: seed + 9 }), metalness: .95, roughness: .1, side: THREE.BackSide, emissive: '#ffffff', emissiveMap: mirrorTex({ repeat: [10, 4], seed: seed + 9 }), emissiveIntensity: .07 }));
  dm.position.y = h; g.add(dm);
  const ds = sparkles({ n: 500, w: domeR * 1.8, h: domeR * 1.8, seed: seed + 20, size: 5, depth: domeR * .8 }); ds.rotation.x = Math.PI / 2; ds.position.y = h + domeR * .55; g.add(ds); glints.push(ds);
  // chandelier
  const ch = new THREE.Group(); const glow = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffd890', emissiveIntensity: 3 });
  for (let k = 0; k < 3; k++) { const rr = 1.2 + k * .9; for (let i = 0; i < 6 + k * 4; i++) { const a = i / (6 + k * 4) * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), glow); b.position.set(Math.cos(a) * rr, -k * .6, Math.sin(a) * rr); ch.add(b); } }
  const L = new THREE.PointLight('#ffe2b0', 45, 40, 1.6); ch.add(L); ch.position.y = h + domeR * .3; g.add(ch);
  g.userData.glints = glints; return g;
}
// a zarih: the lattice cage over a grave. Silver lattice sides, gold cornice and corner finials, a green cover inside. Origin floor centre.
export function zarih({ w = 3.4, d = 2.4, h = 2.8, seed = 2 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold();
  const lat = canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.strokeStyle = '#fff'; c.lineWidth = 9;
    const star = (cx, cy, r) => { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * .55 : r; c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath(); c.stroke(); };
    star(128, 128, 80); [[0, 0], [256, 0], [0, 256], [256, 256]].forEach(([x, y]) => star(x, y, 80)); c.strokeRect(4, 4, W - 8, H - 8); }, { repeat: [3, 2], srgb: false });
  const silver = new THREE.MeshStandardMaterial({ color: '#e8eaf0', metalness: 1, roughness: .2, alphaMap: lat, alphaTest: .5, side: THREE.DoubleSide, emissive: '#555a66', emissiveIntensity: .25 });
  const H = h * .7, y0 = h * .14;
  [[0, d / 2, 0, w], [0, -d / 2, 0, w], [w / 2, 0, Math.PI / 2, d], [-w / 2, 0, Math.PI / 2, d]].forEach(([x, z, ry, span]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(span, H), silver); p.position.set(x, y0 + H / 2, z); p.rotation.y = ry; g.add(p); });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + .2, y0, d + .2), new THREE.MeshStandardMaterial({ color: '#f0eadc', roughness: .4 })); base.position.y = y0 / 2; g.add(base);
  const corn = new THREE.Mesh(new THREE.BoxGeometry(w + .3, h * .12, d + .3), gold); corn.position.y = y0 + H + h * .06; g.add(corn);
  const crest = new THREE.Mesh(new THREE.BoxGeometry(w * .9, h * .08, d * .9), gold); crest.position.y = y0 + H + h * .16; g.add(crest);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const f = new THREE.Mesh(new THREE.SphereGeometry(h * .07, 12, 10), gold); f.position.set(sx * w / 2, y0 + H + h * .2, sz * d / 2); g.add(f);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(h * .03, h * .03, H, 8), gold); post.position.set(sx * w / 2, y0 + H / 2, sz * d / 2); g.add(post); });
  const cover = new THREE.Mesh(new THREE.BoxGeometry(w * .62, h * .3, d * .5), new THREE.MeshStandardMaterial({ color: '#0f5a34', roughness: .8, emissive: '#0a3a20', emissiveIntensity: .5 })); cover.position.y = y0 + h * .15; g.add(cover);
  const cl = new THREE.Mesh(new THREE.BoxGeometry(w * .64, h * .03, d * .52), gold); cl.position.y = y0 + h * .3; g.add(cl);
  return g;
}
// roofless ruins: broken stone walls with jagged tops around a rough yard, fallen blocks. Origin yard centre. userData.walls
export function ruins({ w = 26, d = 18, h = 7, seed = 31, mat = null } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const m = mat || stoneMat();
  const segs = [[[-w / 2, -d / 2], [w / 2, -d / 2]], [[w / 2, -d / 2], [w / 2, d / 2]], [[-w / 2, -d / 2], [-w / 2, d / 2]], [[-w / 2, d / 2], [-w * .1, d / 2]]];
  const geos = [];
  segs.forEach(([[x0, z0], [x1, z1]]) => { const L = Math.hypot(x1 - x0, z1 - z0); let pos = 0;
    while (pos < L - 1) { const len = Math.min(L - pos, 3 + r() * 6); if (r() < .18) { pos += len * .6; continue; }
      const s = new THREE.Shape(); s.moveTo(0, 0); const steps = 6; for (let k = 0; k <= steps; k++) { const x = len * k / steps; s.lineTo(x, h * (.35 + r() * .65) * (k === 0 || k === steps ? .8 : 1)); } s.lineTo(len, 0); s.closePath();
      if (r() < .4 && len > 4) { const hole = new THREE.Path(); const aw = 1.6, ah = 2.8, cx = len / 2; hole.moveTo(cx - aw / 2, .6); hole.lineTo(cx - aw / 2, .6 + ah * .6); hole.quadraticCurveTo(cx, .6 + ah * 1.15, cx + aw / 2, .6 + ah * .6); hole.lineTo(cx + aw / 2, .6); hole.closePath(); s.holes.push(hole); }
      const geo = new THREE.ExtrudeGeometry(s, { depth: .9, bevelEnabled: false }); const a = Math.atan2(z1 - z0, x1 - x0); geo.translate(0, 0, -.45); geo.rotateY(-a);
      const t = pos / L; geo.translate(lerp(x0, x1, t), 0, lerp(z0, z1, t)); geos.push(geo); pos += len; } });
  g.add(new THREE.Mesh(mergeGeometries(geos), m));
  const nb = 70; const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, nb); const M = new THREE.Matrix4();
  for (let i = 0; i < nb; i++) { const s = .4 + r() * 1.1; const a = r() * Math.PI * 2, rr = r(); const x = (r() - .5) * w * 1.2, z = (r() - .5) * d * 1.2;
    M.compose(new THREE.Vector3(x, s * .35, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * .5, a, r() * .5)), new THREE.Vector3(s * 1.4, s * .7, s)); im.setMatrixAt(i, M); }
  g.add(im); const fl = new THREE.Mesh(new THREE.PlaneGeometry(w * 3, d * 3), new THREE.MeshStandardMaterial({ color: '#6a5a48', roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .01; g.add(fl);
  return g;
}
// an old stone slab carved with lines of abstract script (NOT real text); userData.reveal(u) fills the carving with gold light, right to left
export function inscribedStone({ w = 3.2, h = 1.7, d = .35, rows = 4, seed = 14 } = {}) {
  const draw = (col, bg) => (c, W, H) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); const r0 = rng(seed + 5); for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(${r0() < .5 ? 40 : 230},${r0() < .5 ? 35 : 220},30,${r0() * .08})`; c.fillRect(r0() * W, r0() * H, 2 + r0() * 10, 2 + r0() * 10); }
      c.strokeStyle = 'rgba(40,30,20,.6)'; c.lineWidth = 10; c.strokeRect(24, 24, W - 48, H - 48); c.beginPath(); c.moveTo(W * .7, 0); c.lineTo(W * .66, H * .3); c.lineTo(W * .72, H * .55); c.lineWidth = 3; c.stroke(); }
    const r = rng(seed); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let row = 0; row < rows; row++) { const y0 = H * (.2 + row * .62 / rows), rh = H * .5 / rows; const xs = row === 0 ? W * .25 : 70;
      for (let x = W - 70; x > xs;) { const k = r(); c.lineWidth = 7 + r() * 4;
        if (k < .45) { c.beginPath(); c.moveTo(x, y0 + rh); c.lineTo(x - 4, y0 + rh * (.05 + r() * .2)); c.stroke(); x -= 18 + r() * 16; }
        else if (k < .78) { const l = 40 + r() * 80; c.beginPath(); c.moveTo(x, y0 + rh * .7); c.bezierCurveTo(x - l * .2, y0 + rh * 1.1, x - l * .8, y0 + rh * 1.1, x - l, y0 + rh * (.55 + r() * .2)); c.stroke(); x -= l * .75; }
        else { c.beginPath(); c.arc(x - 8, y0 + rh * (.2 + r() * .4), 5 + r() * 3, 0, 7); c.fill(); x -= 16; } } }
  };
  const base_t = canvasTex(1024, 544, draw('rgba(30,22,14,.85)', '#9c907c')); const glow_t = canvasTex(1024, 544, draw('#ffd36a', null));
  const g = new THREE.Group();
  const side = new THREE.MeshStandardMaterial({ color: '#8a7e6a', roughness: 1 }); const front = new THREE.MeshStandardMaterial({ map: base_t, roughness: .95 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, front, side]); g.add(slab);
  const gm = new THREE.MeshBasicMaterial({ map: glow_t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(1.05, .8, .42) });
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(-w / 2, 0, 0); const gl = new THREE.Mesh(geo, gm); gl.position.set(w / 2, 0, d / 2 + .01); g.add(gl);
  g.userData.reveal = u => { u = clamp(u); gl.scale.x = Math.max(.001, u); glow_t.repeat.x = Math.max(.001, u); glow_t.offset.x = 1 - Math.max(.001, u); gl.visible = u > .002; };
  g.userData.reveal(0); return g;
}
// a covered market street (souq): barrel-vault iron roof pierced with holes that drop shafts of sunlight, shopfronts both sides.
// Street runs from z=0 to z=-len along x=0. userData.build(u) unused; returns Group
export function souq({ len = 140, w = 11, h = 8, seed = 46 } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const fl = tiledFloor({ w, d: len, base: '#b9ad98', line: '#7a6c58', accent: '#a08a6a', rep: 4 }); fl.position.set(0, 0, -len / 2); g.add(fl);
  const wallM = new THREE.MeshStandardMaterial({ color: '#d8cdb8', roughness: .9 });
  const shopsN = Math.floor(len / 4.6); const glowM = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffc878', emissiveIntensity: 1.4 });
  const gN = shopsN * 2 * 14; const goods = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .7 }), gN); const M = new THREE.Matrix4(), C = new THREE.Color(); let gi = 0;
  const COLS = ['#b8323a', '#e0a030', '#2a7a6a', '#c8642a', '#4a3a8a', '#e8d8b0', '#7a2a5a', '#3a8ac0'];
  const awnM = COLS.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .85, side: THREE.DoubleSide }));
  const parts = [];
  for (const s of [-1, 1]) for (let i = 0; i < shopsN; i++) { const z = -2.3 - i * 4.6, x = s * w / 2;
    parts.push(new THREE.BoxGeometry(.5, h, .5).translate(x, h / 2, z - 2.3)); // pilaster
    parts.push(new THREE.BoxGeometry(.6, h * .38, 4.6).translate(x, h * .81, z)); // wall above shop
    const back = new THREE.Mesh(new THREE.PlaneGeometry(4.2, h * .6), glowM); back.position.set(x + s * 2.2, h * .3, z); back.rotation.y = -s * Math.PI / 2; g.add(back);
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.6), awnM[Math.floor(r() * awnM.length)]); aw.position.set(x - s * .7, h * .6, z); aw.rotation.set(0, -s * Math.PI / 2, 0); aw.rotateX(-.9); g.add(aw);
    for (let k = 0; k < 14 && gi < gN; k++) { const bw = .4 + r() * .7; M.compose(new THREE.Vector3(x + s * (.4 + r() * 1.6), .25 + Math.floor(k / 5) * .7 + r() * .1, z + (r() - .5) * 3.6), new THREE.Quaternion(), new THREE.Vector3(bw, .3 + r() * .6, bw));
      goods.setMatrixAt(gi, M); goods.setColorAt(gi, C.set(COLS[Math.floor(r() * COLS.length)])); gi++; } }
  g.add(new THREE.Mesh(mergeGeometries(parts), wallM)); goods.count = gi; g.add(goods);
  const vg = new THREE.CylinderGeometry(w / 2 + .4, w / 2 + .4, len, 40, 1, true, Math.PI / 2, Math.PI); vg.rotateX(Math.PI / 2); vg.translate(0, h, -len / 2);
  g.add(new THREE.Mesh(vg, new THREE.MeshStandardMaterial({ color: '#3a3430', metalness: .6, roughness: .55, side: THREE.DoubleSide })));
  const ribs = []; for (let z = 0; z > -len; z -= 6) { const t = new THREE.TorusGeometry(w / 2 + .3, .14, 6, 24, Math.PI); t.translate(0, h, z); ribs.push(t); } g.add(new THREE.Mesh(mergeGeometries(ribs), MAT.dark()));
  // holes in the roof: bright dots + slanted shafts down to bright spots on the floor
  const dots = [], shafts = new THREE.Group(); const spotTex = glowTex('rgba(255,240,200,1)');
  for (let i = 0; i < 70; i++) { const a = Math.PI * (.18 + r() * .64), z = -r() * len; const x = Math.cos(a) * (w / 2 + .3), y = h + Math.sin(a) * (w / 2 + .3); dots.push(x, y, z);
    if (i % 2 === 0) { const th = .28, L = y / Math.cos(th); const sh = lightShaft({ rTop: .12, rBottom: .5, len: L, color: '#fff0c8', opacity: .32 }); sh.position.set(x, y, z); sh.rotation.z = th; shafts.add(sh);
      const fx = x + L * Math.sin(th); if (Math.abs(fx) < w / 2 - .3) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: spotTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .6 })); sp.scale.set(1.4, 1.4, 1); sp.position.set(fx, .08, z); g.add(sp); } } }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dots, 3));
  g.add(new THREE.Points(dg, new THREE.PointsMaterial({ color: '#fff4d8', size: .35, sizeAttenuation: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })));
  g.add(shafts); return g;
}
// a small shrine in a dense old city: white-stone cube with mirror-tiled arched facades, a gold-ribbed dome, one minaret, a walled courtyard.
// Origin = shrine building base centre; courtyard extends to +z. userData: body, dome, minaret, court
export function smallShrine({ size = 18, domeR = 7.5, minH = 34, court = 30, seed = 4 } = {}) {
  const g = new THREE.Group(); const ws = whiteStone(); const gold = MAT.gold(); const tl = MAT.tile({ base: '#1d6a6a', line: '#f4ecd8', accent: '#e0b040', repeat: [2, 2] });
  const body = new THREE.Group(); const cube = new THREE.Mesh(new THREE.BoxGeometry(size, size * .62, size), ws); cube.position.y = size * .31; body.add(cube);
  [[0, size / 2 + .05, 0], [size / 2 + .05, 0, Math.PI / 2], [-size / 2 - .05, 0, -Math.PI / 2]].forEach(([x, z, ry]) => {
    const a = archWall({ w: size * .8, h: size * .55, aw: size * .5, ah: size * .44, depth: .5, mat: tl, trim: gold }); a.position.set(x, 0, z); a.rotation.y = ry; body.add(a);
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(size * .5, size * .44), mirrorMat({ repeat: [2, 2], tint: 1 })); nm.position.set(x * .985, size * .22, z * .985); nm.rotation.y = ry; body.add(nm); });
  g.add(body);
  const dm = dome({ r: domeR, h: domeR * 1.35, drumH: domeR * .7, mat: gold, drumMat: MAT.tile({ base: '#1d6a6a', repeat: [8, 1] }) }); dm.position.y = size * .62; g.add(dm);
  const mn = minaret({ h: minH, r: 1.5, tile: MAT.tile({ base: '#e8e0cc', line: '#1d6a6a', repeat: [3, 10] }), gold, balconies: 1 }); mn.position.set(size * .5 + 3, 0, -size * .4); g.add(mn);
  const cg = new THREE.Group(); const C = court; const fl = tiledFloor({ w: C * 1.4, d: C, base: '#f2ede2', line: '#b8aa90', accent: '#1d6a6a', rep: 8 }); fl.position.set(0, .05, size / 2 + C / 2); cg.add(fl);
  [[-C * .7, size / 2 + C / 2, Math.PI / 2, C], [C * .7, size / 2 + C / 2, -Math.PI / 2, C], [0, size / 2 + C, Math.PI, C * 1.4]].forEach(([x, z, ry, span]) => {
    const a = arcade({ n: Math.round(span / 5), w: 5, h: 7, aw: 3.4, ah: 5.4, mat: ws, trim: MAT.tile({ base: '#1d6a6a', repeat: [10, 1] }) }); a.position.set(x, 0, z); a.rotation.y = ry; cg.add(a); });
  g.add(cg); g.userData = { body, dome: dm, minaret: mn, court: cg }; return g;
}

// ---------- ep47 (Shaykh al-Tusi): fire, smoke, kursi (teaching chair), burnable book wall ----------
// fire: additive flame particles rising from a footprint w x d, white-yellow core to red tips, plus a flickering point light.
// userData.k(v) sets strength 0..1 (0 = out); userData.update(t) animates. Origin at the base.
export function fire({ w = 2, d = 1, h = 3.2, n = 700, size = 12, seed = 7, light = 40, dist = 26 } = {}) {
  const r = rng(seed), pos = [], ph = [];
  for (let i = 0; i < n; i++) { const a = r() * 6.283, rr = Math.sqrt(r()); pos.push(Math.cos(a) * rr * w / 2, 0, Math.sin(a) * rr * d / 2); ph.push(r(), .7 + r() * .6, r() * 6.283); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { time: { value: 0 }, H: { value: h }, size: { value: size }, k: { value: 1 } },
    vertexShader: `attribute vec3 ph; uniform float time, H, size, k; varying float vL; varying float vA;
      void main(){ float life = fract(ph.x + time * .9 * ph.y); vec3 p = position; p.xz *= (1. - life * .85);
        p.y = life * H * (.55 + .45 * k); p.x += sin(time * 6. + ph.z + life * 5.) * .18 * life; p.z += cos(time * 5. + ph.z) * .12 * life;
        vL = life; vA = smoothstep(0., .08, life) * (1. - life);
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_PointSize = min(size * (1.15 - life * .8) * (300. / -mv.z), 48.); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float k; varying float vL; varying float vA;
      void main(){ float dd = length(gl_PointCoord - .5); float s = smoothstep(.5, 0., dd);
        vec3 c = mix(vec3(1., .8, .42), vec3(1., .38, .06), smoothstep(.03, .35, vL)); c = mix(c, vec3(.55, .08, .02), smoothstep(.5, .95, vL));
        gl_FragColor = vec4(c * s * s * vA * .3 * k, 1.); }` });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false;
  const grp = new THREE.Group(); grp.add(pts);
  const L = new THREE.PointLight('#ff8a3a', light, dist, 1.6); L.position.y = h * .45; grp.add(L);
  const emb = particles({ n: Math.round(n / 5), box: [w * 1.6, h * 2.6, d * 1.6 + .5], center: [0, h * 1.3, 0], color: '#ffb060', size: 1.6, speed: 2.4, seed: seed + 1 }); grp.add(emb);
  let K = 1; const r2 = rng(seed + 5)(), ph0 = r2 * 10;
  grp.userData.k = v => { K = clamp(v); m.uniforms.k.value = K; emb.material.uniforms.opacity.value = .9 * K; grp.visible = K > .001; };
  grp.userData.update = t => { m.uniforms.time.value = t; emb.userData.update(t); L.intensity = light * K * (.8 + .14 * Math.sin(t * 13 + ph0) + .06 * Math.sin(t * 31 + ph0)); };
  return grp;
}
// smoke: soft dark puffs rising and spreading (normal blending, so it darkens what is behind it). userData.k(v) strength.
export function smoke({ n = 160, w = 6, h = 14, size = 120, seed = 9, color = '#1a1410', opacity = .35 } = {}) {
  const r = rng(seed), pos = [], ph = [];
  for (let i = 0; i < n; i++) { pos.push((r() - .5) * w, 0, (r() - .5) * w * .5); ph.push(r(), .25 + r() * .3, r() * 6.283); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false,
    uniforms: { time: { value: 0 }, H: { value: h }, size: { value: size }, color: { value: new THREE.Color(color) }, opacity: { value: opacity } },
    vertexShader: `attribute vec3 ph; uniform float time, H, size; varying float vA;
      void main(){ float life = fract(ph.x + time * .12 * ph.y); vec3 p = position * (1. + life * 1.6); p.y = life * H; p.x += sin(time * .7 + ph.z) * life * 1.5;
        vA = smoothstep(0., .15, life) * (1. - life); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_PointSize = min(size * (.4 + life) * (30. / -mv.z), 400.); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 color; uniform float opacity; varying float vA; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(color, smoothstep(.5, .05, d) * vA * opacity); }` });
  const p = new THREE.Points(g, m); p.frustumCulled = false;
  p.userData.k = v => { m.uniforms.opacity.value = opacity * clamp(v); p.visible = v > .001; };
  p.userData.update = t => m.uniforms.time.value = t; return p;
}
// kursi: a scholar's raised teaching chair (wood, gold trim, pointed-arch back, three steps). Origin at floor centre, faces +z.
export function kursi({ s = 1, wood = null, gold = null, cloth = '#1d5a3a' } = {}) {
  const g = new THREE.Group(); const wm = wood || new THREE.MeshStandardMaterial({ color: '#6a4224', roughness: .55 }); const gm = gold || MAT.gold();
  for (let i = 0; i < 3; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(2.4 - i * .25, .3, 1.0), wm); st.position.set(0, .15 + i * .3, 1.4 - i * .45); g.add(st);
    const tr = new THREE.Mesh(new THREE.BoxGeometry(2.42 - i * .25, .04, .04), gm); tr.position.set(0, .3 + i * .3, 1.9 - i * .45); g.add(tr); }
  const plat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 1.8), wm); plat.position.set(0, .5, -.2); g.add(plat);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, .16, 1.3), new THREE.MeshStandardMaterial({ color: cloth, roughness: .8 })); seat.position.set(0, 1.08, -.25); g.add(seat);
  const sh = new THREE.Shape(); const bw = .95, bh = 2.6; sh.moveTo(-bw, 0); sh.lineTo(-bw, bh * .62); sh.quadraticCurveTo(-bw, bh * .9, 0, bh); sh.quadraticCurveTo(bw, bh * .9, bw, bh * .62); sh.lineTo(bw, 0); sh.lineTo(-bw, 0);
  const hole = new THREE.Path(); const hw = .62, hh = 2.1; hole.moveTo(-hw, .25); hole.lineTo(-hw, hh * .6); hole.quadraticCurveTo(-hw, hh * .88, 0, hh); hole.quadraticCurveTo(hw, hh * .88, hw, hh * .6); hole.lineTo(hw, .25); hole.lineTo(-hw, .25); sh.holes.push(hole);
  const back = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .16, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1 }), wm); back.position.set(0, 1.0, -.95); g.add(back);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.7), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#0f4a5a', line: '#e8d6a8', accent: '#d9a640', repeat: [2, 3] }), roughness: .4 })); panel.position.set(0, 2.15, -.86); g.add(panel);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.08, .03, 6, 12), gm); rim.position.set(0, 3.66, -.87); g.add(rim);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), gm); fin.position.set(0, 3.8, -.87); g.add(fin);
  [-1, 1].forEach(x => { const arm = new THREE.Mesh(new THREE.BoxGeometry(.14, .5, 1.2), wm); arm.position.set(x * .86, 1.4, -.25); g.add(arm);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), gm); knob.position.set(x * .86, 1.68, .35); g.add(knob); });
  // char: darkens every material of the chair (0 = new, 1 = burnt)
  const mats = []; g.traverse(o => { if (o.isMesh && !mats.includes(o.material)) mats.push(o.material); }); const base = mats.map(m => m.color.clone());
  g.userData.char = u => mats.forEach((m, i) => { m.color.copy(base[i]).lerp(new THREE.Color('#120a06'), clamp(u)); if (m.emissive) m.emissive.setRGB(.35 * u * (1 - u) * 2, .1 * u * (1 - u) * 2, 0); });
  g.scale.setScalar(s); return g;
}

// ---------- ep48 (Ibn Qulawayh, Kamil al-Ziyarat): openBook, rahl, twinShrine, crowd, bier ----------
// an open manuscript: leather boards, two gently curved pages of abstract script (NOT real text).
// userData.reveal(u) lights the script gold right to left; userData.flutter(v) lifts the top leaf. Origin at the spine, pages in the XZ plane facing +Y.
export function openBook({ w = 1.6, h = 2.2, seed = 48, cover = '#5a1e14' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const script = (col, bg) => canvasTex(512, 704, (c, W, H) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); const r0 = rng(seed + 3); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(120,90,40,${r0() * .06})`; c.fillRect(r0() * W, r0() * H, 3 + r0() * 14, 3 + r0() * 14); }
      c.strokeStyle = 'rgba(150,100,30,.8)'; c.lineWidth = 6; c.strokeRect(30, 30, W - 60, H - 60); c.lineWidth = 2; c.strokeRect(42, 42, W - 84, H - 84); }
    const rr = rng(seed + (bg ? 0 : 0)); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round';
    for (let row = 0; row < 11; row++) { const y = 92 + row * 52; for (let x = W - 64; x > 64;) { const k = rr(); c.lineWidth = 4 + rr() * 2;
      if (k < .45) { c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x - 2, y - 10 - rr() * 8); c.stroke(); x -= 11 + rr() * 9; }
      else if (k < .8) { const l = 22 + rr() * 46; c.beginPath(); c.moveTo(x, y + 8); c.bezierCurveTo(x - l * .2, y + 20, x - l * .8, y + 20, x - l, y + 4); c.stroke(); x -= l * .8; }
      else { c.beginPath(); c.arc(x - 5, y - 6, 3.5, 0, 7); c.fill(); x -= 10; } } }
    if (bg) { c.fillStyle = 'rgba(160,30,20,.85)'; c.beginPath(); c.arc(W / 2, 60, 9, 0, 7); c.fill(); }
  });
  const pageT = script('rgba(40,26,12,.9)', '#efe2c0'), glowT = script('#ffd36a', null);
  const pageGeo = (side) => { const geo = new THREE.PlaneGeometry(w, h, 16, 1); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + w / 2; p.setZ(i, Math.sin(x / w * Math.PI) * w * .09 + x * .05); p.setX(i, side * x); }
    geo.computeVertexNormals(); geo.rotateX(-Math.PI / 2); return geo; };
  const bm = new THREE.MeshStandardMaterial({ color: cover, roughness: .7 });
  const boards = new THREE.Mesh(new THREE.BoxGeometry(w * 2 + .12, .06, h + .12), bm); boards.position.y = -.04; g.add(boards);
  const glows = [];
  [-1, 1].forEach(side => { const pm = new THREE.MeshStandardMaterial({ map: pageT, roughness: .85, side: THREE.DoubleSide }); const pg = new THREE.Mesh(pageGeo(side), pm); pg.position.y = .04; g.add(pg);
    for (let k = 1; k < 4; k++) { const st = new THREE.Mesh(pageGeo(side), new THREE.MeshStandardMaterial({ color: '#d8c8a0', roughness: 1 })); st.position.y = .04 - k * .012; st.scale.set(1, 1, 1 - k * .004); g.add(st); }
    const gm = new THREE.MeshBasicMaterial({ map: glowT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(1.1, .82, .4), opacity: 0 });
    const gl = new THREE.Mesh(pageGeo(side), gm); gl.position.y = .05; g.add(gl); glows.push(gm); });
  const leaf = new THREE.Mesh(pageGeo(1), new THREE.MeshStandardMaterial({ map: pageT, roughness: .85, side: THREE.DoubleSide })); leaf.position.y = .05; const lp = new THREE.Group(); lp.add(leaf); g.add(lp);
  g.userData.reveal = u => glows.forEach(m => m.opacity = clamp(u));
  g.userData.flutter = v => { lp.rotation.z = clamp(v) * Math.PI * .92; };
  return g;
}
// a rahl: the folding X-shaped wooden book stand; origin floor centre; userData.top = height of the book rest
export function rahl({ s = 1, wood = null } = {}) {
  const g = new THREE.Group(); const wm = wood || new THREE.MeshStandardMaterial({ color: '#7a4a26', roughness: .55 }); const gm = MAT.gold();
  [-1, 1].forEach(k => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, .08, 1.3), wm); b.position.set(0, .62, k * .32); b.rotation.x = k * .62; g.add(b);
    const tr = new THREE.Mesh(new THREE.BoxGeometry(1.9, .03, .05), gm); tr.position.set(0, .62 + .3, k * .02); g.add(tr); });
  g.scale.setScalar(s); g.userData.top = 1.1 * s; return g;
}
// Kadhimiya-type twin shrine: two gold domes side by side on one tiled hall, four tall minarets, gold iwan, arcaded courtyard.
// Original massing, not traced. Origin courtyard centre; hall at z = 0. userData.domes = [left, right] world x offsets
export function twinShrine({ domeR = 10, gap = 26, minH = 66, court = 120, seed = 6 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold(); const tile = MAT.tile({ base: '#16507a', line: '#f1e6c8', accent: '#d9a640', repeat: [8, 2] });
  const hw = gap + domeR * 2.6, hd = domeR * 3;
  const hall = new THREE.Mesh(new THREE.BoxGeometry(hw, domeR * 1.7, hd), tile); hall.position.y = domeR * .85; g.add(hall);
  const cor = new THREE.Mesh(new THREE.BoxGeometry(hw + .6, domeR * .14, hd + .6), gold); cor.position.y = domeR * 1.7; g.add(cor);
  const xs = [-gap / 2, gap / 2];
  const DM = xs.map(x => { const d = dome({ r: domeR, h: domeR * 1.5, drumH: domeR * .65, mat: gold }); d.position.set(x, domeR * 1.7, 0); g.add(d); return d; }), MN = [];
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const m = minaret({ h: minH, r: domeR * .2, gold, tile: MAT.tile({ base: '#e2b04f', line: '#6a4a10', accent: '#16507a', repeat: [3, 10] }) }); m.position.set(sx * (hw / 2 + 2), 0, sz * (hd / 2 + 2)); g.add(m); MN.push(m); });
  const iwan = archWall({ w: gap * .9, h: domeR * 2.5, aw: gap * .5, ah: domeR * 2.0, depth: 2.5, mat: gold, trim: tile }); iwan.position.set(0, 0, hd / 2 + 1.2); g.add(iwan);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(gap * .5, domeR * 2.0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.2, .6) })); glow.position.set(0, domeR, hd / 2 + .05); g.add(glow);
  const C = court / 2; const brick = MAT.brick();
  const AR = []; [[0, -C, 0], [0, C, Math.PI], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const a = arcade({ n: Math.round(court / 9), w: 9, h: 12, aw: 7, ah: 10, mat: brick, trim: tile }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); AR.push(a); });
  const fl = tiledFloor({ w: court, d: court, base: '#e8dcc4', line: '#9a8a70', accent: '#16507a', rep: 16 }); fl.position.y = .05; g.add(fl);
  // ep74: grow(u) raises floor + arcades, then the hall, then the two domes, then the minarets out of the ground (u 0 -> 1); court:false hides the court
  g.userData.grow = u => { u = clamp(u); const k = (a, b) => easeOut(clamp((u - a) / (b - a))), sy = (o, v) => { o.visible = v > .002; o.scale.y = Math.max(.002, v); };
    fl.visible = u > .01; AR.forEach(o => sy(o, k(0, .4))); [hall, iwan, glow].forEach(o => sy(o, k(.08, .5))); hall.position.y = domeR * .85 * k(.08, .5); glow.position.y = domeR * k(.08, .5); cor.position.y = domeR * 1.7 * k(.08, .5); cor.visible = u > .1;
    DM.forEach(d => { const v = k(.3, .8); d.visible = v > .002; d.scale.setScalar(Math.max(.002, v)); d.position.y = domeR * 1.7 * k(.08, .5); }); MN.forEach(m => sy(m, k(.25, 1))); };
  g.userData.gate = glow.material; g.userData.domes = xs; g.userData.domeTop = domeR * 1.7 + domeR * .65 + domeR * 1.5; return g;
}
// a dense crowd of featureless dark figures as ONE instanced mesh (cheap for thousands). Region w x d centred at origin; clear: [[x,z,r]] kept empty.
// userData.update(t) adds a gentle sway / slow walk (v units/s along -z, wrapped)
export function crowd({ n = 2500, w = 40, d = 120, seed = 48, v = 0, h = 1.72, clear = [], mat = null } = {}) {
  const prof = [[0, 0], [.34, 0], [.3, .35], [.24, .62], [.22, .78], [.12, .84], [0, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const robe = new THREE.LatheGeometry(prof, 10); const head = new THREE.SphereGeometry(h * .085, 8, 6).translate(0, h * .93, 0);
  const geo = mergeGeometries([robe.toNonIndexed(), head.toNonIndexed()]);
  const im = new THREE.InstancedMesh(geo, mat || MAT.dark(), n); const r = rng(seed); const P = [];
  for (let i = 0; i < n; i++) { let x, z, ok = false; for (let k = 0; k < 12 && !ok; k++) { x = (r() - .5) * w; z = (r() - .5) * d; ok = !clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr); }
    P.push({ x, z, s: .9 + r() * .22, ph: r() * 6.3 }); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3();
  const set = t => { P.forEach((p, i) => { let z = p.z - v * t; if (v) z = ((z + d / 2) % d + d) % d - d / 2; V.set(p.x + Math.sin(t * 1.3 + p.ph) * .06, Math.abs(Math.sin(t * (v ? 5 : 1.2) + p.ph)) * (v ? .05 : .015), z);
    S.setScalar(p.s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  set(0); im.frustumCulled = false; im.userData.update = set; return im;
}
// a funeral bier (na'sh) covered with a green cloth and a gold-trimmed edge, on four carrying poles; origin at the cloth centre
export function bier({ l = 2.4, w = .8 } = {}) {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: '#4a2e18', roughness: .6 });
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(w, .45, l), new THREE.MeshStandardMaterial({ color: '#0f5a34', roughness: .85, emissive: '#06301a', emissiveIntensity: .4 })); g.add(cloth);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(w * .5, w * .5, l, 16, 1, false, 0, Math.PI), cloth.material); top.rotation.z = Math.PI / 2; top.rotation.y = Math.PI / 2; top.rotation.x = 0; top.position.y = .22; top.scale.set(1, 1, .5); g.add(top);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + .04, .06, l + .04), MAT.gold()); trim.position.y = -.2; g.add(trim);
  [-1, 1].forEach(s => { const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, l + 1.6, 6), wood); pole.rotation.x = Math.PI / 2; pole.position.set(s * (w / 2 + .05), -.25, 0); g.add(pole); });
  return g;
}

// ---------- ep49 (Bab al-Saghir, Damascus): graveyard, qubba, cityWall, turbans, lightProcession ----------
// an old Muslim cemetery: rows of weathered upright headstones (rounded tops) and low raised cenotaphs, as two InstancedMeshes,
// on a dusty ground; paths are kept free by clear: [[x, z, r], ...] and lanes: [[x, halfWidth], ...] (strips along z). Origin ground centre.
export function graveyard({ w = 80, d = 120, n = 900, seed = 49, clear = [], lanes = [], tint = '#c9bca4' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const stoneM = new THREE.MeshStandardMaterial({ color: tint, roughness: .95 });
  const shp = new THREE.Shape(); shp.moveTo(-.22, 0); shp.lineTo(-.22, .55); shp.quadraticCurveTo(-.22, .8, 0, .82); shp.quadraticCurveTo(.22, .8, .22, .55); shp.lineTo(.22, 0); shp.closePath();
  const head = new THREE.ExtrudeGeometry(shp, { depth: .1, bevelEnabled: false, curveSegments: 6 }); head.translate(0, 0, -.05);
  const box = new THREE.BoxGeometry(.7, .32, 1.8); box.translate(0, .16, 0);
  const cen = new THREE.BoxGeometry(.5, .14, 1.6); cen.translate(0, .39, 0); const tomb = mergeGeometries([box, cen]);
  const hs = new THREE.InstancedMesh(head, stoneM, n), tb = new THREE.InstancedMesh(tomb, stoneM, Math.round(n * .6));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(); let ih = 0, it = 0;
  const free = (x, z) => !clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr) && !lanes.some(([lx, hw]) => Math.abs(x - lx) < hw);
  const rows = Math.round(d / 2.6), cols = Math.round(w / 1.5), keep = Math.min(.9, n / (rows * cols));   // spread n stones over the whole field
  for (let i = 0; i < rows && ih < n; i++) for (let j = 0; j < cols && ih < n; j++) {
    if (r() > keep) continue; const x = -w / 2 + (j + .5) * w / cols + (r() - .5) * .4, z = -d / 2 + (i + .5) * d / rows + (r() - .5) * .5; if (!free(x, z)) continue;
    const s = .8 + r() * .6; E.set((r() - .5) * .12, (r() - .5) * .2, (r() - .5) * .14); Q.setFromEuler(E);
    M.compose(new THREE.Vector3(x, 0, z - .95), Q, new THREE.Vector3(s, s * (.8 + r() * .6), s)); hs.setMatrixAt(ih, M); hs.setColorAt(ih, C.set(tint).offsetHSL(0, (r() - .5) * .05, (r() - .5) * .18)); ih++;
    if (r() < .62 && it < tb.count) { Q.setFromEuler(E.set(0, (r() - .5) * .06, 0)); M.compose(new THREE.Vector3(x, 0, z), Q, new THREE.Vector3(.9 + r() * .2, .7 + r() * .6, .9 + r() * .2)); tb.setMatrixAt(it, M); tb.setColorAt(it, C.set(tint).offsetHSL(0, 0, (r() - .5) * .2)); it++; } }
  hs.count = ih; tb.count = it; g.add(hs, tb);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w * 3, d * 2), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#8a7a60'; c.fillRect(0, 0, W, H); const q = rng(seed + 1);
    for (let i = 0; i < 2600; i++) { const v = q() < .5 ? 0 : 1; c.fillStyle = `rgba(${v ? 196 : 70},${v ? 176 : 58},${v ? 140 : 40},${q() * .18})`; c.fillRect(q() * W, q() * H, 2 + q() * 9, 2 + q() * 9); } }, { repeat: [8, 8] }), roughness: 1 }));
  fl.rotation.x = -Math.PI / 2; g.add(fl); g.userData.counts = [ih, it]; return g;
}
// a small domed tomb (qubba / maqam): white stone cube, arched door with green-lit interior, drum and a plain or green dome. Origin at the base.
export function qubba({ s = 5, domeCol = '#2f7a4e', gold = false, doorGlow = '#9cffb8', seed = 1 } = {}) {
  const g = new THREE.Group(); const ws = whiteStone();
  const cube = new THREE.Mesh(new THREE.BoxGeometry(s, s * .8, s), ws); cube.position.y = s * .4; g.add(cube);
  const door = archWall({ w: s * .7, h: s * .7, aw: s * .34, ah: s * .56, depth: .3, mat: ws, trim: MAT.tile({ base: '#1d6a4a', repeat: [3, 1] }) }); door.position.set(0, 0, s / 2 + .1); g.add(door);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(s * .34, s * .56), new THREE.MeshBasicMaterial({ color: new THREE.Color(doorGlow).multiplyScalar(.75) })); glow.position.set(0, s * .28, s / 2 - .02); g.add(glow);
  const dm = dome({ r: s * .42, h: s * .5, drumH: s * .22, onion: 1.02, ribs: 0, windows: 6, finial: true,
    mat: gold ? MAT.gold() : new THREE.MeshStandardMaterial({ color: domeCol, roughness: .45, metalness: .15 }), drumMat: ws }); dm.position.y = s * .8; g.add(dm);
  g.userData = { door: glow, dome: dm }; return g;
}
// an old city wall with a small arched gate at x=0 flanked by two square towers, crenellations along the top; wall runs along x (face +z). Origin ground at the gate.
export function cityWall({ len = 120, h = 11, gateW = 4.2, gateH = 6.4, towerW = 7, towerH = 15, depth = 3, seed = 2, mat = null } = {}) {
  const g = new THREE.Group(); const m = mat || stoneMat('#cbb894'); const r = rng(seed);
  const gw = archWall({ w: gateW + 6, h, aw: gateW, ah: gateH, depth, mat: m }); g.add(gw);
  const sideL = (len - gateW - 6) / 2;
  [-1, 1].forEach(sx => { const wl = new THREE.Mesh(new THREE.BoxGeometry(sideL, h, depth), m); wl.position.set(sx * (gateW / 2 + 3 + sideL / 2), h / 2, 0); g.add(wl);
    const tw = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH, depth + 3), m); tw.position.set(sx * (gateW / 2 + 3 + towerW / 2), towerH / 2, .8); g.add(tw);
    const tw2 = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH * .85, depth + 3), m); tw2.position.set(sx * (len * .38), towerH * .85 / 2, .8); g.add(tw2); });
  const nm = Math.round(len / 1.6); const mer = new THREE.InstancedMesh(new THREE.BoxGeometry(.9, 1.2, depth * .9), m, nm + 40); const M = new THREE.Matrix4(); let k = 0;
  for (let i = 0; i < nm; i++) { const x = -len / 2 + (i + .5) * len / nm; const nearT = [gateW / 2 + 3 + towerW / 2, len * .38].some(tx => Math.abs(Math.abs(x) - tx) < towerW / 2); const y = (nearT ? towerH * (Math.abs(Math.abs(x) - len * .38) < towerW / 2 ? .85 : 1) : h) + .6;
    M.makeTranslation(x, y, nearT ? .8 : 0); mer.setMatrixAt(k++, M); }
  mer.count = k; g.add(mer);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(gateW + 1.2, .5, depth + .3), MAT.tile({ base: '#1d5a4a', repeat: [3, 1] })); lintel.position.set(0, gateH + .6, 0); g.add(lintel);
  return g;
}
// sixteen (n) small turbans in rows on a green-draped platform (symbols of the martyrs' heads; objects, never people).
// userData.light(u): 0..1 lights them one by one with a soft glow; origin platform centre.
export function turbans({ n = 16, cols = 8, gap = .42, s = .17, seed = 16 } = {}) {
  const g = new THREE.Group(); const rows = Math.ceil(n / cols); // NB: inside a zarih, place the platform just above its green cover (y ≈ .45 h)
  const plat = new THREE.Mesh(new THREE.BoxGeometry(cols * gap + .3, .14, rows * gap + .3), new THREE.MeshStandardMaterial({ color: '#0f5a34', roughness: .85, emissive: '#06301a', emissiveIntensity: .5 })); plat.position.y = .07; g.add(plat);
  const items = []; const r = rng(seed);
  for (let i = 0; i < n; i++) { const c = i % cols, rw = Math.floor(i / cols);
    const t = new THREE.Group(); const white = r() < .5;
    const m = new THREE.MeshStandardMaterial({ color: white ? '#f4f0e6' : '#1e6a3e', roughness: .7, emissive: '#ffd890', emissiveIntensity: 0 });
    for (let k = 0; k < 3; k++) { const tor = new THREE.Mesh(new THREE.TorusGeometry(s * (1 - k * .18), s * .34, 8, 20), m); tor.rotation.x = Math.PI / 2; tor.rotation.z = k * .6; tor.position.y = s * (.3 + k * .42); t.add(tor); }
    const cap = new THREE.Mesh(new THREE.SphereGeometry(s * .62, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), m); cap.position.y = s * 1.05; t.add(cap);
    t.position.set((c - (cols - 1) / 2) * gap, .14, (rw - (rows - 1) / 2) * gap); g.add(t);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,236,190,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.setScalar(s * 3.6); halo.position.copy(t.position); halo.position.y += s * .8; g.add(halo);
    items.push({ m, halo }); }
  g.userData.light = u => items.forEach((o, i) => { const k = clamp(u * n - i); o.m.emissiveIntensity = .45 * k; o.halo.material.opacity = .22 * k; });
  g.userData.light(0); return g;
}
// a procession of soft lights (a holy family shown ONLY as light): n glowing orbs on a line along -z with a gentle sway; userData.update(t) moves them at v units/s.
export function lightProcession({ n = 9, spacing = 3.2, v = 2.2, size = 2.4, color = 'rgba(255,240,205,1)', seed = 61 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const O = [];
  for (let i = 0; i < n; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(color), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .9 }));
    const k = .7 + r() * .5; sp.scale.setScalar(size * k); g.add(sp); O.push({ sp, z: -i * spacing, x: (r() - .5) * .8, ph: r() * 6, k }); }
  const motes = particles({ n: 220, box: [3, 3, n * spacing], center: [0, 1.6, -n * spacing / 2], color: '#fff0c0', size: 2, speed: .8, seed }); g.add(motes);
  const L = new THREE.PointLight('#ffe6b8', 20, 26, 1.6); g.add(L);
  g.userData.update = t => { O.forEach(o => { o.sp.position.set(o.x + Math.sin(t * .9 + o.ph) * .15, 1.4 + Math.sin(t * 2 + o.ph) * .08, o.z - v * t); o.sp.material.opacity = .8 + .15 * Math.sin(t * 3 + o.ph); });
    motes.position.z = -v * t; motes.userData.update(t); L.position.set(0, 2, -v * t - n * spacing / 2); };
  return g;
}

// ---------- ep50 (Sayyid Muhammad, Balad): palmGrove, canal, malwiya, rug, tornCloth ----------
// a date-palm orchard over w x d (merged trunks + fronds, one draw call each); clear: [[x, z, r], ...] kept free. Origin ground centre.
// userData.update(t) sways the fronds gently.
export function palmGrove({ n = 260, w = 200, d = 200, seed = 50, clear = [], hMin = 8, hMax = 15 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const tg = [], lg = [];
  for (let i = 0, k = 0; i < n * 4 && k < n; i++) { const x = (r() - .5) * w, z = (r() - .5) * d; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue; k++;
    const th = hMin + r() * (hMax - hMin), lean = (r() - .5) * .18;
    tg.push(new THREE.CylinderGeometry(.3, .48, th, 6, 4).translate(0, th / 2, 0).rotateZ(lean).translate(x, 0, z));
    const tx = x - Math.sin(lean) * th, ty = Math.cos(lean) * th;
    for (let f = 0; f < 9; f++) { const a = f / 9 * Math.PI * 2 + r() * .4; const lf = new THREE.PlaneGeometry(1.2, 5.6, 1, 4); const p = lf.attributes.position;
      for (let v = 0; v < p.count; v++) { const yy = p.getY(v) + 2.8; p.setY(v, yy); p.setZ(v, -Math.pow(yy / 5.6, 2) * 2.2); p.setX(v, p.getX(v) * (1 - yy / 6.5)); }
      lf.rotateX(-.95 - r() * .3); lf.rotateY(a); lf.translate(tx, ty, z); lg.push(lf); } }
  const trunk = new THREE.MeshStandardMaterial({ color: '#4a3420', roughness: 1 });
  const leaf = new THREE.MeshStandardMaterial({ color: '#3d5a26', roughness: .85, side: THREE.DoubleSide, emissive: '#0e1a06', emissiveIntensity: .3 });
  g.add(new THREE.Mesh(mergeGeometries(tg), trunk)); const L = new THREE.Mesh(mergeGeometries(lg), leaf); g.add(L);
  g.userData.update = t => { L.rotation.y = Math.sin(t * .7) * .004; L.position.x = Math.sin(t * .9) * .05; };
  return g;
}
// a slow canal / river ribbon (e.g. the Dujayl canal) along -z with a gentle S-curve: glossy water with moving glints. Origin at its start.
export function canal({ len = 600, w = 16, amp = 18, freq = .008, color = '#3e6f86', seed = 51 } = {}) {
  const g = new THREE.Group(); const geo = new THREE.PlaneGeometry(w, len, 6, 160); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, -len / 2);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + Math.sin(p.getZ(i) * freq) * amp);
  const water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: .08, metalness: .75 })); water.position.y = .25; g.add(water);
  const bank = new THREE.PlaneGeometry(w + 6, len, 6, 160); bank.rotateX(-Math.PI / 2); bank.translate(0, 0, -len / 2); const q = bank.attributes.position;
  for (let i = 0; i < q.count; i++) q.setX(i, q.getX(i) + Math.sin(q.getZ(i) * freq) * amp);
  const b = new THREE.Mesh(bank, new THREE.MeshStandardMaterial({ color: '#6a5a3e', roughness: 1 })); b.position.y = .12; g.add(b);
  const r = rng(seed), pts = []; for (let i = 0; i < 500; i++) { const z = -r() * len; pts.push(Math.sin(z * freq) * amp + (r() - .5) * w * .8, .35, z); }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const glint = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#fff0c8', size: .9, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(glint);
  g.userData.update = t => { glint.material.opacity = .45 + .3 * Math.sin(t * 3.1); glint.position.z = (t * .8) % 3; };
  return g;
}
// a spiral minaret of the Samarra type (malwiya): a tapering core wrapped by an external ramp that winds up `turns` times, small pavilion on top. Origin at base.
export function malwiya({ h = 52, r0 = 16, r1 = 4, turns = 5, mat = null } = {}) {
  const g = new THREE.Group(); const m = mat || new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c49a6a', mortar: '#9a7450', repeat: [10, 10] }), roughness: .95 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(r0 * 2.3, 3, r0 * 2.3), m); base.position.y = 1.5; g.add(base);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(r1 * .9, r0 * .82, h, 32), m); core.position.y = h / 2 + 3; g.add(core);
  const N = 420, ramp = []; for (let i = 0; i < N; i++) { const u = i / N, a = u * turns * Math.PI * 2, rr = lerp(r0, r1 + 1.5, u), y = 3 + u * h;
    ramp.push(new THREE.BoxGeometry(2.4, h / turns * .55, rr * 2 * Math.PI / N * turns * 1.15).translate(rr - 1.0, y, 0).rotateY(-a)); }
  g.add(new THREE.Mesh(mergeGeometries(ramp), m));
  const top = new THREE.Mesh(new THREE.CylinderGeometry(r1 * .8, r1 * .9, 5, 16), m); top.position.y = h + 5.5; g.add(top);
  return g;
}
// a hand-knotted style carpet (abstract medallion + borders, original pattern) lying on the floor, w x d. Origin centre.
export function rug({ w = 6, d = 4, seed = 52, base = '#7a1e1e', field = '#a83a2a', border = '#1e2a4a', gold = '#d8a848' } = {}) {
  const tex = canvasTex(1024, Math.round(1024 * d / w), (G, W, H) => { const r = rng(seed);
    G.fillStyle = border; G.fillRect(0, 0, W, H); G.fillStyle = base; G.fillRect(W * .06, H * .08, W * .88, H * .84); G.fillStyle = field; G.fillRect(W * .1, H * .14, W * .8, H * .72);
    G.strokeStyle = gold; G.lineWidth = 6; G.strokeRect(W * .06, H * .08, W * .88, H * .84); G.strokeRect(W * .1, H * .14, W * .8, H * .72);
    for (let i = 0; i < 40; i++) { const x = W * (.07 + .86 * i / 39); G.fillStyle = i % 2 ? gold : '#e8dcc0'; G.beginPath(); G.arc(x, H * .04, 7, 0, 7); G.arc(x, H * .96, 7, 0, 7); G.fill(); }
    G.save(); G.translate(W / 2, H / 2); for (let k = 5; k > 0; k--) { G.fillStyle = k % 2 ? gold : border; G.beginPath(); G.ellipse(0, 0, W * .07 * k, H * .065 * k, 0, 0, 7); G.fill(); }
    G.fillStyle = '#e8dcc0'; for (let a = 0; a < 16; a++) { G.rotate(Math.PI / 8); G.beginPath(); G.ellipse(W * .2, 0, 22, 9, 0, 0, 7); G.fill(); } G.restore();
    for (let i = 0; i < 260; i++) { G.fillStyle = ['#e8dcc0', gold, border, '#2a5a3a'][Math.floor(r() * 4)]; G.globalAlpha = .55; const x = W * (.12 + .76 * r()), y = H * (.16 + .68 * r()); if (Math.hypot((x - W / 2) / W, (y - H / 2) / H) < .22) continue; G.fillRect(x, y, 8, 8); } G.globalAlpha = 1; });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: .95 })); m.rotation.x = -Math.PI / 2; m.position.y = .02; return m;
}
// a hanging dark cloth that TEARS along a jagged vertical seam: userData.tear(u) (0 whole → 1 torn: the two halves part and sag apart, a thin light line through the gap).
// Symbolic only (grief): never attached to a figure. Origin at the top centre.
export function tornCloth({ w = 3, h = 4.4, color = '#0b0b0e', trim = '#c99a3a', seed = 53 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const seam = []; const N = 14; for (let i = 0; i <= N; i++) seam.push([(r() - .5) * w * .1, -h * i / N]);
  const half = s => { const sh = new THREE.Shape(); sh.moveTo(s * w / 2, 0); sh.lineTo(seam[0][0], 0); seam.forEach(([x, y]) => sh.lineTo(x, y)); sh.lineTo(s * w / 2, -h); sh.lineTo(s * w / 2, 0);
    const geo = new THREE.ShapeGeometry(sh, 6); const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: .9, side: THREE.DoubleSide, emissive: '#050505' }));
    const tr = new THREE.Mesh(new THREE.BoxGeometry(w / 2, .08, .04), new THREE.MeshStandardMaterial({ color: trim, metalness: .8, roughness: .3 })); tr.position.set(s * w / 4, -.04, .02);
    const p = new THREE.Group(); p.add(mesh, tr); return p; };
  const L = half(-1), R = half(1); g.add(L, R);
  const line = new THREE.Mesh(new THREE.PlaneGeometry(.06, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.0, 1.3), transparent: true, opacity: 0 })); line.position.set(0, -h / 2, -.05); g.add(line);
  g.userData.tear = u => { const k = clamp(u); L.position.x = -k * w * .16; R.position.x = k * w * .16; L.rotation.z = k * .07; R.rotation.z = -k * .07; line.scale.x = 1 + k * 8; line.material.opacity = k * .9; };
  g.userData.tear(0); return g;
}

// ---------- ep51 (Jannat al-Baqi): stoneMounds, greenDomeMosque, fourGraves, thornTrees, lowWall ----------
// a field of plain low graves (al-Baqi today): low earth mounds, each marked by small rough upright stones at head and foot, scattered pebbles.
// Instanced (one draw call per kind). clear: [[x, z, r]], lanes: [[x, halfWidth]] or [[x, hw, 'z']] for lanes along x at z. Origin ground centre.
export function stoneMounds({ w = 120, d = 160, n = 2600, seed = 51, clear = [], lanes = [], tint = '#c8b896', earth = '#b49c76' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const em = new THREE.MeshStandardMaterial({ color: earth, roughness: 1 }), sm = new THREE.MeshStandardMaterial({ color: tint, roughness: .95, flatShading: true });
  const mound = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); mound.scale(.42, .11, .95);
  const stone = new THREE.DodecahedronGeometry(.13, 0); stone.scale(1, 1.9, .7); stone.translate(0, .17, 0);
  const pebble = new THREE.DodecahedronGeometry(.06, 0);
  const mm = new THREE.InstancedMesh(mound, em, n), st = new THREE.InstancedMesh(stone, sm, n * 2), pb = new THREE.InstancedMesh(pebble, sm, n * 3);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(), V = new THREE.Vector3(), S = new THREE.Vector3();
  const free = (x, z) => !clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr) && !lanes.some(([lx, hw, ax]) => ax === 'z' ? Math.abs(z - lx) < hw : Math.abs(x - lx) < hw);
  const rows = Math.round(d / 2.3), cols = Math.round(w / 1.25), keep = Math.min(.92, n / (rows * cols)); let k = 0, ks = 0, kp = 0;
  for (let i = 0; i < rows && k < n; i++) for (let j = 0; j < cols && k < n; j++) {
    if (r() > keep) continue; const x = -w / 2 + (j + .5) * w / cols + (r() - .5) * .35, z = -d / 2 + (i + .5) * d / rows + (r() - .5) * .4; if (!free(x, z)) continue;
    const ry = (r() - .5) * .12, s = .85 + r() * .35; Q.setFromEuler(E.set(0, ry, 0));
    M.compose(V.set(x, 0, z), Q, S.set(s, .8 + r() * .6, s)); mm.setMatrixAt(k, M); mm.setColorAt(k, C.set(earth).offsetHSL(0, (r() - .5) * .04, (r() - .5) * .12)); k++;
    [-1, 1].forEach(e => { if (r() < .15) return; Q.setFromEuler(E.set((r() - .5) * .3, r() * 3, (r() - .5) * .3)); const ss = .7 + r() * .7;
      M.compose(V.set(x + (r() - .5) * .1, 0, z + e * .9 * s), Q, S.set(ss, ss * (.7 + r() * .6), ss)); st.setMatrixAt(ks, M); st.setColorAt(ks, C.set(tint).offsetHSL(0, 0, (r() - .5) * .22)); ks++; });
    for (let p = 0; p < 3; p++) { M.compose(V.set(x + (r() - .5) * .8, .08 + r() * .05, z + (r() - .5) * 1.6), Q, S.set(1, 1, 1)); pb.setMatrixAt(kp, M); pb.setColorAt(kp, C.set(tint).offsetHSL(0, 0, (r() - .5) * .3)); kp++; } }
  mm.count = k; st.count = ks; pb.count = kp; g.add(mm, st, pb);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w * 3, d * 2), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#a08a66'; c.fillRect(0, 0, W, H); const q = rng(seed + 2);
    for (let i = 0; i < 3000; i++) { const v = q() < .55; c.fillStyle = `rgba(${v ? 210 : 96},${v ? 190 : 80},${v ? 150 : 56},${q() * .2})`; c.fillRect(q() * W, q() * H, 2 + q() * 8, 2 + q() * 8); } }, { repeat: [10, 10] }), roughness: 1 }));
  fl.rotation.x = -Math.PI / 2; g.add(fl); g.userData.counts = [k, ks, kp]; return g;
}
// a large white arcaded mosque with a GREEN dome and n slender minarets (an original Madinah-type landmark, not a copy). Faces +z. Origin ground centre.
export function greenDomeMosque({ w = 90, d = 70, h = 14, domeR = 7, minH = 70, seed = 51, lampCol = '#fff0c0' } = {}) { // lampCol: minaret lamp rings (dim it by day)
  const g = new THREE.Group(); const ws = whiteStone(); const r = rng(seed);
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: '#b8ae9a', roughness: .85 })); body.position.y = h / 2; g.add(body);
  [[0, d / 2 + .6, 0, w], [0, -d / 2 - .6, Math.PI, w], [w / 2 + .6, 0, Math.PI / 2, d], [-w / 2 - .6, 0, -Math.PI / 2, d]].forEach(([x, z, ry, span]) => {
    const a = arcade({ n: Math.round(span / 6), w: 6, h: h * .9, aw: 4, ah: h * .62, depth: 1.2, mat: new THREE.MeshStandardMaterial({ color: '#c9bea8', roughness: .85 }), trim: new THREE.MeshStandardMaterial({ color: '#c8b48a', roughness: .6 }) }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); });
  const domeMat = new THREE.MeshStandardMaterial({ color: '#2f8a4e', roughness: .38, metalness: .2, emissive: '#1a6a34', emissiveIntensity: .55 });
  const dm = dome({ r: domeR, h: domeR * 1.15, drumH: domeR * .7, onion: 1.03, ribs: 12, windows: 10, mat: domeMat, drumMat: ws }); dm.position.set(-w * .22, h, d * .18); g.add(dm);
  // small silver-grey domes on the roof
  const sd = new THREE.MeshStandardMaterial({ color: '#cfd2d4', roughness: .35, metalness: .6 });
  for (let i = 0; i < 18; i++) { const sx = (r() - .5) * w * .8, sz = (r() - .5) * d * .8; if (Math.hypot(sx + w * .22, sz - d * .18) < domeR * 2) continue;
    const s = new THREE.Mesh(new THREE.SphereGeometry(2.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), sd); s.position.set(sx, h, sz); g.add(s); }
  const mt = MAT.tile({ base: '#efe6d2', line: '#c8b48a', accent: '#2f8a4e', repeat: [3, 12] });
  [[-w / 2, d / 2], [w / 2, d / 2], [-w / 2, -d / 2], [w / 2, -d / 2], [-w * .22 - domeR * 1.8, d * .18 + domeR * 1.6]].forEach(([x, z], i) => {
    const m = minaret({ h: minH * (i === 4 ? .8 : 1), r: 2.1, tile: mt, gold: new THREE.MeshStandardMaterial({ color: '#d8d0b8', metalness: .5, roughness: .3 }), balconies: 3, lightCol: lampCol }); m.position.set(x, 0, z); g.add(m); });
  g.userData = { dome: dm, domeTop: new THREE.Vector3(-w * .22, h + domeR * 2.4, d * .18) }; return g;
}
// four plain graves side by side inside a low stone kerb (the Imams of al-Baqi). userData.light(i, u) lights grave i (0..3) with a soft gold glow;
// userData.anchors[i] = Object3D above each grave for 2D chips. Graves run along x, gap apart. Origin ground centre.
export function fourGraves({ gap = 1.6, kerbH = .35, seed = 51 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const sm = new THREE.MeshStandardMaterial({ color: '#c4b08a', roughness: .95, flatShading: true });
  const kerb = new THREE.Group(); const W = gap * 4 + .8, D = 3.4; const km = new THREE.MeshStandardMaterial({ color: '#d6c6a4', roughness: .9 });
  [[0, D / 2, W, .25], [0, -D / 2, W, .25], [W / 2, 0, .25, D], [-W / 2, 0, .25, D]].forEach(([x, z, sx, sz]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, kerbH, sz), km); b.position.set(x, kerbH / 2, z); kerb.add(b); });
  g.add(kerb);
  const items = [], anchors = [];
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * gap; const em = new THREE.MeshStandardMaterial({ color: '#8f7a58', roughness: 1, emissive: '#ffcf70', emissiveIntensity: 0 });
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), em); m.scale.set(.5, .2, 1.15); m.position.set(x, 0, 0); g.add(m);
    const stM = new THREE.MeshStandardMaterial({ color: '#d2c09a', roughness: .9, flatShading: true, emissive: '#ffd890', emissiveIntensity: 0 });
    [-1, 1].forEach(e => { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.16, 0), stM); s.scale.set(1, 2, .7); s.position.set(x, .26, e * 1.1); s.rotation.y = r() * 3; g.add(s); });
    for (let p = 0; p < 10; p++) { const pb = new THREE.Mesh(new THREE.DodecahedronGeometry(.07, 0), sm); pb.position.set(x + (r() - .5) * .8, .12 + r() * .06, (r() - .5) * 2); g.add(pb); }
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,232,170,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(2.2, 2.6, 1); halo.position.set(x, .7, 0); g.add(halo);
    const beam = lightShaft({ rTop: .25, rBottom: .7, len: 9, color: '#ffe2a0', opacity: 0 }); beam.position.set(x, 9, 0); g.add(beam);
    const pl = new THREE.PointLight('#ffd890', 0, 6, 1.6); pl.position.set(x, 1, 0); g.add(pl);
    const a = new THREE.Object3D(); a.position.set(x, 2.2, 0); g.add(a); anchors.push(a);
    items.push({ em, stM, halo, beam, pl }); }
  g.userData.light = (i, u) => { const o = items[i], k = clamp(u); o.em.emissiveIntensity = .5 * k; o.stM.emissiveIntensity = .7 * k; o.halo.material.opacity = .32 * k; o.beam.material.uniforms.opacity.value = .2 * k; o.pl.intensity = 3 * k; };
  g.userData.update = t => items.forEach(o => o.beam.userData.update(t));
  g.userData.anchors = anchors; for (let i = 0; i < 4; i++) g.userData.light(i, 0); return g;
}
// scrubby thorn trees (gharqad / boxthorn-like shrubs): twisted short trunk + clumped dark-green crowns, instanced; clear zones. Origin ground centre.
export function thornTrees({ n = 60, w = 80, d = 80, seed = 52, clear = [] } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const tg = [], cg = [];
  for (let i = 0, k = 0; i < n * 4 && k < n; i++) { const x = (r() - .5) * w, z = (r() - .5) * d; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue; k++;
    const h = 1.6 + r() * 1.8, lean = (r() - .5) * .4;
    const tr = new THREE.CylinderGeometry(.06, .14, h, 5); tr.translate(0, h / 2, 0); tr.rotateZ(lean); tr.translate(x, 0, z); tg.push(tr);
    for (let c = 0; c < 4; c++) { const s = .5 + r() * .7; const cr = new THREE.IcosahedronGeometry(s, 0); cr.scale(1.2, .7, 1.1); cr.translate(x + Math.sin(lean) * -h + (r() - .5) * 1.1, h * (.8 + r() * .3), z + (r() - .5) * 1.1); cg.push(cr); } }
  g.add(new THREE.Mesh(mergeGeometries(tg), new THREE.MeshStandardMaterial({ color: '#4a3a28', roughness: 1 })));
  g.add(new THREE.Mesh(mergeGeometries(cg), new THREE.MeshStandardMaterial({ color: '#4e5e34', roughness: 1, flatShading: true })));
  return g;
}
// a low white perimeter wall around a w x d rectangle with a gate gap on the +z side at gateX. Origin ground centre.
export function lowWall({ w = 120, d = 160, h = 3.2, t = .8, gateX = 0, gateW = 8 } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: '#c4b8a0', roughness: .9 });
  const seg = (x, z, sx, sz) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, h, sz), m); b.position.set(x, h / 2, z); g.add(b); const c = new THREE.Mesh(new THREE.BoxGeometry(sx + .2, .25, sz + .2), new THREE.MeshStandardMaterial({ color: '#b8a888', roughness: .7 })); c.position.set(x, h + .12, z); g.add(c); };
  seg(0, -d / 2, w, t); seg(-w / 2, 0, t, d); seg(w / 2, 0, t, d);
  const l1 = gateX - gateW / 2 + w / 2, l2 = w / 2 - (gateX + gateW / 2); seg(-w / 2 + l1 / 2, d / 2, l1, t); seg(w / 2 - l2 / 2, d / 2, l2, t);
  return g;
}

// ---------- ep52 (Ali ibn Ibrahim al-Qummi): mallPassage (modern shopping arcade), tombChamber (small mirror-lit tomb room with a zarih) ----------
// mallPassage: a bright two-storey covered shopping passage along -z (original, generic: glass shopfronts with abstract coloured light boxes, no names or brands),
// polished stone floor, upper gallery with glass railing, glass skylight roof with white strip lights. Origin at the entrance, floor centre.
// door: {side:-1|1, z, w} leaves that ground-floor bay open (an arched doorway in gold/tile) for a tombChamber placed beyond it. userData.door = {x, z}
export function mallPassage({ len = 90, w = 11, h = 12, bay = 5, seed = 52, door = null } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#e6e1d8', line: '#c9c1b2', accent: '#d8d0c2', repeat: [3, len / 4] }), roughness: .18, metalness: .1 }));
  fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -len / 2); g.add(fl);
  const frameM = new THREE.MeshStandardMaterial({ color: '#2a2c30', metalness: .7, roughness: .35 }), wallM = new THREE.MeshStandardMaterial({ color: '#efe9de', roughness: .6 });
  const SIGN = ['#ff8a3a', '#3ac0ff', '#ffd84a', '#ff4a6a', '#6aff9a', '#c07aff', '#ffffff', '#ffb070'];
  const glassM = (COLS, k = 1.1) => COLS.map(c => new THREE.MeshStandardMaterial({ color: '#111', emissive: c, emissiveIntensity: k, roughness: .2 }));
  const shopM = glassM(['#f2dcb8', '#e8c898', '#c8d8e8', '#ecdcc8', '#e0b888'], .5), signM = glassM(SIGN, .9);
  const parts = [], fh = h / 2; const nb = Math.floor(len / bay);
  const goods = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .6 }), nb * 2 * 2 * 8); const M = new THREE.Matrix4(), C = new THREE.Color(); let gi = 0;
  for (const s of [-1, 1]) for (let i = 0; i < nb; i++) { const z = -bay / 2 - i * bay;
    const isDoor = door && door.side === s && Math.abs(z - door.z) < bay / 2;
    for (let fl2 = 0; fl2 < 2; fl2++) { const y0 = fl2 * fh, x = s * (w / 2 + (fl2 ? 2.2 : 0));
      parts.push(new THREE.BoxGeometry(.35, fh, .35).translate(x, y0 + fh / 2, z - bay / 2)); // mullion
      parts.push(new THREE.BoxGeometry(.4, .5, bay).translate(x, y0 + fh - .25, z)); // header
      if (isDoor && fl2 === 0) continue;
      const shop = new THREE.Mesh(new THREE.PlaneGeometry(bay - .4, fh - .9), shopM[Math.floor(r() * shopM.length)]); shop.position.set(x + s * .6, y0 + (fh - .9) / 2, z); shop.rotation.y = -s * Math.PI / 2; g.add(shop);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(bay * (.4 + r() * .35), .32), signM[Math.floor(r() * signM.length)]); sg.position.set(x - s * .22, y0 + fh - .25, z); sg.rotation.y = -s * Math.PI / 2; g.add(sg);
      for (let k = 0; k < 8; k++) { const bw = .3 + r() * .5; M.compose(new THREE.Vector3(x + s * (.25 + r() * .3), y0 + .3 + Math.floor(k / 4) * 1.1 + r() * .2, z + (r() - .5) * (bay - 1.2)), new THREE.Quaternion(), new THREE.Vector3(bw * .5, .4 + r() * .7, bw));
        goods.setMatrixAt(gi, M); goods.setColorAt(gi, C.set(SIGN[Math.floor(r() * SIGN.length)]).multiplyScalar(.55)); gi++; } }
    // gallery slab + glass rail on the upper floor
    parts.push(new THREE.BoxGeometry(2.6, .35, bay).translate(s * (w / 2 + 1.1), fh, z)); }
  goods.count = gi; g.add(goods); g.add(new THREE.Mesh(mergeGeometries(parts), frameM));
  const rail = new THREE.MeshStandardMaterial({ color: '#bfe0ee', transparent: true, opacity: .25, roughness: .05, metalness: .2 });
  [-1, 1].forEach(s => { const gr = new THREE.Mesh(new THREE.PlaneGeometry(len, 1.1), rail); gr.position.set(s * (w / 2 - .2), fh + .9, -len / 2); gr.rotation.y = Math.PI / 2; g.add(gr);
    const top = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, len), new THREE.MeshStandardMaterial({ color: '#d8d8d8', metalness: 1, roughness: .2 })); top.position.set(s * (w / 2 - .2), fh + 1.45, -len / 2); g.add(top);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(.1, .08, len), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveIntensity: 1.4 })); strip.position.set(s * (w / 2 - .1), fh - .2, -len / 2); g.add(strip);
    const upper = new THREE.Mesh(new THREE.PlaneGeometry(len, 2), wallM); upper.position.set(s * (w / 2 + 2.6), h + 1, -len / 2); upper.rotation.y = -s * Math.PI / 2; g.add(upper); });
  // skylight: glass vault with frames and white light strips
  const vg = new THREE.CylinderGeometry(w / 2 + 2.4, w / 2 + 2.4, len, 32, 1, true, Math.PI / 2, Math.PI); vg.rotateX(Math.PI / 2); vg.translate(0, h + 2, -len / 2);
  g.add(new THREE.Mesh(vg, new THREE.MeshStandardMaterial({ color: '#cfe6f4', emissive: '#e8f4ff', emissiveIntensity: .18, side: THREE.DoubleSide, roughness: .3 })));
  const ribs = []; for (let z = 0; z > -len; z -= bay) { const t = new THREE.TorusGeometry(w / 2 + 2.3, .1, 6, 24, Math.PI); t.translate(0, h + 2, z); ribs.push(t); }
  g.add(new THREE.Mesh(mergeGeometries(ribs), frameM));
  const lights = new THREE.Group(); const lm = new THREE.MeshStandardMaterial({ color: '#000', emissive: '#fff6e8', emissiveIntensity: 1.6 });
  for (let z = -bay / 2; z > -len; z -= bay) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .12, 16), lm); d.position.set(0, h - .4, z); lights.add(d);
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 2.4, 4), frameM); ch.position.set(0, h + .8, z); lights.add(ch); }
  g.add(lights);
  if (door) { const x = door.side * w / 2; const tl = MAT.tile({ base: '#1d6a6a', line: '#f4ecd8', accent: '#e0b040', repeat: [2, 2] });
    const a = archWall({ w: bay, h: fh, aw: bay * .62, ah: fh * .82, depth: .5, mat: tl, trim: MAT.gold() }); a.position.set(x, 0, door.z); a.rotation.y = door.side * Math.PI / 2; g.add(a);
    g.userData.door = { x, z: door.z }; }
  return g;
}
// tombChamber: a small domed tomb room (mirror-mosaic walls, green carpet, chandelier glow) around a zarih. Origin floor centre; the open side faces +x.
// userData.glow(u): green-gold glow strength 0..1; userData.zarih
export function tombChamber({ w = 7, d = 7, h = 5.6, seed = 52 } = {}) {
  const g = new THREE.Group(); const mm = mirrorMat({ repeat: [3, 2], seed }); const gold = MAT.gold();
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: '#1f4a34', roughness: .9 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
  [[0, -d / 2, 0, w], [-w / 2, 0, Math.PI / 2, d], [0, d / 2, Math.PI, w]].forEach(([x, z, ry, span]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(span, h), mm); p.position.set(x, h / 2, z); p.rotation.y = ry; g.add(p);
    const b = new THREE.Mesh(new THREE.BoxGeometry(span, .3, .2), gold); b.position.set(x, h - .15, z); b.rotation.y = ry; g.add(b); });
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mm); ceil.rotation.x = Math.PI / 2; ceil.position.y = h; g.add(ceil);
  const sp = sparkles({ n: 220, w: w, h: h, seed: seed + 3, size: 4 }); sp.position.set(0, h / 2, -d / 2 + .1); g.add(sp);
  const z = zarih({ w: 2.6, d: 1.8, h: 2.2, seed }); g.add(z);
  const gl = new THREE.PointLight('#9cffc0', 0, 12, 1.5); gl.position.set(0, 2.2, 0); g.add(gl);
  const warm = new THREE.PointLight('#ffd890', 14, 12, 1.6); warm.position.set(0, h - .6, 0); g.add(warm);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(170,255,200,1)', 'rgba(60,200,120,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(4.5, 3, 1); halo.position.y = 1.4; g.add(halo);
  g.userData.glow = u => { gl.intensity = 18 * u; halo.material.opacity = .45 * u; };
  g.userData.zarih = z; g.userData.glow(.6); return g;
}

// ---------- ep53 (the demolition of al-Baqi): baqiMausoleum (collapsible / rebuildable white domed tomb), woodenCasket ----------
// baqiMausoleum: the historic tomb over the Imams of al-Baqi as an original model: a square white-plastered hall (two arched doors, N and S),
// a cornice, a flat roof, an octagonal drum with small windows, and a tall white dome with a small finial. Every wall panel, drum face and
// dome slice is its own piece, so userData.fall(u) (0 = standing, 1 = fallen) throws them outward and down, raises a rubble mound and a dust
// cloud; run u backwards (1 → 0) to rebuild it. userData.clear(v) sinks the rubble and the fallen pieces away (the bare field after);
// userData.lamp(v) lights the interior (warm glow through the doors). ghost:true builds it as a faint additive gold outline instead
// (a "memory" of the dome; userData.ghostA(a) sets its strength). Origin = hall floor centre; doors on -z and +z.
export function baqiMausoleum({ size = 12, wallH = 7.5, domeR = 5.4, domeH = 8.5, drumH = 2.6, ghost = false, seed = 53, dust = true } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const ws = ghost ? new THREE.MeshBasicMaterial({ color: '#e8a848', transparent: true, opacity: .07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false })
    : new THREE.MeshStandardMaterial({ color: '#e2d7c4', roughness: .78, side: THREE.DoubleSide });
  const trimM = ghost ? ws : new THREE.MeshStandardMaterial({ color: '#d4c6aa', roughness: .8 });
  const winM = ghost ? ws : new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffb347', emissiveIntensity: 0 });
  const parts = [];
  const add = (m, dir, d0 = 0) => { g.add(m); parts.push({ m, p0: m.position.clone(), r0: m.rotation.clone(), dir: dir.normalize(), d: d0 + r() * .25, ry: (r() - .5) * 1.4, rx: (r() - .5) * 1.8, rz: (r() - .5) * 1.4, h: .25 + r() * .5, sp: 2 + r() * 4 }); };
  const S = size / 2, pw = size / 3;
  [[0, -1, 0, true], [0, 1, Math.PI, true], [1, 0, -Math.PI / 2, false], [-1, 0, Math.PI / 2, false]].forEach(([sx, sz, ry, door]) => {
    const tx = Math.cos(ry), tz = -Math.sin(ry);
    for (let k = -1; k <= 1; k++) { let geo;
      if (k === 0 && door) geo = new THREE.ExtrudeGeometry(archShape(pw, wallH, 2.6, 4.8), { depth: .8, bevelEnabled: false, curveSegments: 12 });
      else { const s = new THREE.Shape(); s.moveTo(-pw / 2, 0); s.lineTo(pw / 2, 0); s.lineTo(pw / 2, wallH); s.lineTo(-pw / 2, wallH); s.closePath();
        if (k === 0) { const hole = new THREE.Path(); hole.moveTo(-.5, wallH * .55); hole.lineTo(.5, wallH * .55); hole.lineTo(.5, wallH * .72); hole.quadraticCurveTo(0, wallH * .82, -.5, wallH * .72); hole.closePath(); s.holes.push(hole); }
        geo = new THREE.ExtrudeGeometry(s, { depth: .8, bevelEnabled: false, curveSegments: 8 }); }
      geo.translate(0, 0, -.4); const m = new THREE.Mesh(geo, ws); m.position.set(sx * S + tx * k * pw, 0, sz * S + tz * k * pw); m.rotation.y = ry;
      add(m, new THREE.Vector3(sx + tx * k * .4, 0, sz + tz * k * .4), .1); }
    const c = new THREE.Mesh(new THREE.BoxGeometry(size + 1, .5, 1.2), trimM); c.position.set(sx * S, wallH + .25, sz * S); c.rotation.y = ry; add(c, new THREE.Vector3(sx, 0, sz), .05);
  });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(size, .4, size), ws); roof.position.y = wallH + .3; add(roof, new THREE.Vector3(r() - .5, 0, r() - .5), .12);
  const R = domeR * 1.02, y0 = wallH + .5;
  for (let i = 0; i < 8; i++) { const a0 = i / 8 * Math.PI * 2; const geo = new THREE.CylinderGeometry(R, R, drumH, 1, 1, true, a0, Math.PI / 4);
    const m = new THREE.Mesh(geo, ws); m.position.y = y0 + drumH / 2; const am = a0 + Math.PI / 8; add(m, new THREE.Vector3(Math.sin(am), 0, Math.cos(am)), 0);
    const w = new THREE.Mesh(new THREE.BoxGeometry(.5, drumH * .5, .2), winM); w.position.set(Math.sin(am) * R * .93, y0 + drumH * .5, Math.cos(am) * R * .93); w.rotation.y = am; add(w, new THREE.Vector3(Math.sin(am), 0, Math.cos(am)), 0); }
  const prof = onionProfile(domeR, domeH, 1.03); const nS = 12;
  for (let i = 0; i < nS; i++) { const a0 = i / nS * Math.PI * 2; const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 6, a0, Math.PI * 2 / nS), ws); m.position.y = y0 + drumH;
    const am = a0 + Math.PI / nS; add(m, new THREE.Vector3(Math.sin(am), .3, Math.cos(am)), -.12); }
  const fin = new THREE.Group(); const fm = ghost ? ws : MAT.gold();
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(.35, 12, 8), fm); fin.add(b1); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 6), fm); rod.position.y = .8; fin.add(rod);
  const cr = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 6, 20, Math.PI * 1.3), fm); cr.position.y = 1.7; cr.rotation.z = Math.PI * .85; fin.add(cr);
  fin.position.y = y0 + drumH + domeH; add(fin, new THREE.Vector3(r() - .5, .5, r() - .5), -.15);
  // interior: floor + warm lamp
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(size - .8, size - .8), ghost ? ws : new THREE.MeshStandardMaterial({ color: '#cbb89a', roughness: .9 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .03; if (!ghost) g.add(fl);
  const lamp = new THREE.PointLight('#ffc070', 0, size * 2.2, 1.6); lamp.position.y = wallH * .6; g.add(lamp);
  // rubble mound + dust
  const rub = new THREE.Group(); const nb = 160; const im = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), ghost ? ws : new THREE.MeshStandardMaterial({ color: '#d8cfbe', roughness: .95, flatShading: true }), nb); const M = new THREE.Matrix4();
  for (let i = 0; i < nb; i++) { const a = r() * 6.283, rr = Math.sqrt(r()) * size * .75, s = .25 + r() * .7; const hy = Math.max(0, 1 - rr / (size * .75)) * 2.6;
    M.compose(new THREE.Vector3(Math.cos(a) * rr, hy * r() + s * .3, Math.sin(a) * rr), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 3, r() * 3, r() * 3)), new THREE.Vector3(s * 1.3, s * .8, s)); im.setMatrixAt(i, M); }
  rub.add(im); rub.visible = false; if (!ghost) g.add(rub);
  let dc = null; if (dust && !ghost) { dc = smoke({ n: 220, w: size * 1.8, h: 26, size: 260, seed: seed + 7, color: '#b49c78', opacity: .38 }); dc.userData.k(0); g.add(dc); }
  let FU = 0, CV = 0;
  const apply = () => { parts.forEach(P => { const ui = FU > 0 ? clamp((FU - Math.max(0, P.d)) / .62) : 0, e = easeIn(ui), o = easeOut(ui);
      P.m.position.set(P.p0.x + P.dir.x * P.sp * o, lerp(P.p0.y, P.h, e) + Math.sin(ui * Math.PI) * P.dir.y * 2 - CV * 4, P.p0.z + P.dir.z * P.sp * o);
      P.m.rotation.set(P.r0.x + P.rx * o, P.r0.y + P.ry * o, P.r0.z + P.rz * o); P.m.visible = CV < .98; });
    rub.visible = FU > .02 && CV < .98; fl.visible = CV < .3; rub.scale.set(1, easeOut(clamp((FU - .2) / .6)) * (1 - CV), 1); rub.position.y = -CV * 1.5; };
  g.userData.fall = u => { FU = clamp(u); apply(); if (dc) dc.userData.k(Math.sin(clamp(u) * Math.PI) * 1.1 + (u >= 1 ? 0 : 0)); };
  g.userData.dust = v => { if (dc) dc.userData.k(v); };
  g.userData.clear = v => { CV = clamp(v); apply(); };
  g.userData.lamp = v => { lamp.intensity = 16 * v; if (!ghost) winM.emissiveIntensity = 1.6 * v; };
  g.userData.ghostA = a => { ws.opacity = .07 * clamp(a); g.visible = a > .005; };
  g.userData.height = y0 + drumH + domeH + 2;
  apply(); return g;
}
// woodenCasket: a carved wooden box (sanduq) over a grave: dark wood frame, abstract carved lattice panels, a green cloth on top. Origin floor centre.
export function woodenCasket({ w = 4.2, d = 2.6, h = 1.7, seed = 53, cloth = '#1d5a3a' } = {}) {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: '#5a3820', roughness: .6 });
  const pan = canvasTex(256, 128, (c, W, H) => { c.fillStyle = '#4a2c16'; c.fillRect(0, 0, W, H); c.strokeStyle = '#a8743c'; c.lineWidth = 5;
    for (let x = 0; x < W; x += 32) for (let y = 0; y < H; y += 32) { c.beginPath(); c.moveTo(x + 16, y); c.lineTo(x + 32, y + 16); c.lineTo(x + 16, y + 32); c.lineTo(x, y + 16); c.closePath(); c.stroke(); c.beginPath(); c.arc(x + 16, y + 16, 5, 0, 7); c.stroke(); }
    c.lineWidth = 10; c.strokeRect(5, 5, W - 10, H - 10); }, { repeat: [Math.round(w / 1.4), 1] });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: pan, roughness: .6 })); body.position.y = h / 2; g.add(body);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.18, h + .25, .18), wood); p.position.set(sx * w / 2, (h + .25) / 2, sz * d / 2); g.add(p);
    const k = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), MAT.gold()); k.position.set(sx * w / 2, h + .32, sz * d / 2); g.add(k); });
  const rail = new THREE.Mesh(new THREE.BoxGeometry(w + .2, .14, d + .2), wood); rail.position.y = h + .05; g.add(rail);
  const cl = new THREE.Mesh(new THREE.BoxGeometry(w * .96, .12, d * .9), new THREE.MeshStandardMaterial({ color: cloth, roughness: .85 })); cl.position.y = h + .16; g.add(cl);
  const a = new THREE.Object3D(); a.position.y = h + 1.2; g.add(a); g.userData.anchor = a; return g;
}

// ---------- ep54 (Bibi Fatima Masuma, Qom): camel, howdah, tent ----------
// stylised camel, featureless, built from primitives (body, hump, S-neck, head, four legs). Faces -z. h = shoulder height.
// userData.walk(ph) swings the legs and bobs the neck (call with t * speed); userData.saddleY = top of the hump (seat for a howdah).
export function camel({ h = 2.1, col = '#6a4a2c', mat = null } = {}) {
  const g = new THREE.Group(); const m = mat || new THREE.MeshStandardMaterial({ color: col, roughness: .95 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), m); body.scale.set(h * .25, h * .2, h * .5); body.position.y = h * 1.0; g.add(body);
  const hump = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); hump.scale.set(h * .2, h * .26, h * .26); hump.position.set(0, h * 1.12, h * .02); g.add(hump);
  const neckG = new THREE.Group(); neckG.position.set(0, h * 1.02, -h * .46); g.add(neckG);
  const nc = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -h * .05, -h * .22), new THREE.Vector3(0, h * .18, -h * .38), new THREE.Vector3(0, h * .48, -h * .42)]);
  neckG.add(new THREE.Mesh(new THREE.TubeGeometry(nc, 20, h * .085, 10, false), m));
  const head = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), m); head.scale.set(h * .07, h * .075, h * .15); head.position.set(0, h * .52, -h * .5); neckG.add(head);
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(h * .014, h * .035, 6), m); e.position.set(s * h * .045, h * .585, -h * .45); neckG.add(e); });
  const legs = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => { const lg = new THREE.Group(); lg.position.set(sx * h * .14, h * .92, sz * h * .36);
    const up = new THREE.Mesh(new THREE.CylinderGeometry(h * .075, h * .055, h * .5, 8).translate(0, -h * .25, 0), m); lg.add(up);
    const lo = new THREE.Group(); lo.position.y = -h * .5; lo.add(new THREE.Mesh(new THREE.CylinderGeometry(h * .05, h * .042, h * .42, 8).translate(0, -h * .21, 0), m));
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(h * .055, h * .06, h * .04, 10), m); foot.position.y = -h * .42; lo.add(foot); lg.add(lo); g.add(lg); legs.push({ lg, lo, ph: [0, Math.PI, Math.PI, 0][i] }); });
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(h * .015, h * .01, h * .35, 5).translate(0, -h * .17, 0), m); tail.position.set(0, h * 1.05, h * .5); tail.rotation.x = .25; g.add(tail);
  g.userData.saddleY = h * 1.3;
  g.userData.walk = ph => { legs.forEach(L => { const a = Math.sin(ph + L.ph); L.lg.rotation.x = a * .32; L.lo.rotation.x = Math.max(0, -Math.cos(ph + L.ph)) * .5; });
    neckG.rotation.x = Math.sin(ph * 2) * .05; body.position.y = h * 1.0 + Math.abs(Math.sin(ph)) * h * .02; };
  return g;
}
// covered litter (howdah / kajawa) for a camel's back: wooden base, curtained frame, rounded cloth canopy, gold trim.
// The person inside is NEVER shown: userData.glow(u) lights a soft holy glow from within (curtains translucent at the seams). Origin = base centre.
export function howdah({ w = 1.1, d = 1.4, h = 1.25, cloth = '#1d5a3a', trim = '#d8a848' } = {}) {
  const g = new THREE.Group(); const wood = MAT.wood(); const gold = new THREE.MeshStandardMaterial({ color: trim, metalness: .9, roughness: .3, emissive: '#3a2400', emissiveIntensity: .4 });
  const cm = new THREE.MeshStandardMaterial({ color: cloth, roughness: .85, side: THREE.DoubleSide, emissive: cloth, emissiveIntensity: .05 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, .14, d), wood); base.position.y = .07; g.add(base);
  const walls = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 4, 1, true).rotateY(Math.PI / 4), cm); walls.scale.set(w * .7, h * .62, d * .7); walls.position.y = .14 + h * .31; g.add(walls);
  const roof = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cm); roof.scale.set(w * .56, h * .45, d * .56); roof.position.y = .14 + h * .62; g.add(roof);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, h * .66, 6), gold); p.position.set(sx * w * .48, .14 + h * .33, sz * d * .48); g.add(p); });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, .03, 6, 32), gold); rim.scale.set(w * .56, d * .56, 1); rim.rotation.x = Math.PI / 2; rim.position.y = .14 + h * .62; g.add(rim);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), gold); fin.position.y = .14 + h * 1.08; g.add(fin);
  const seamM = new THREE.MeshBasicMaterial({ color: '#fff2c8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  [[0, d * .5 + .01, 0], [0, -d * .5 - .01, Math.PI], [w * .5 + .01, 0, Math.PI / 2], [-w * .5 - .01, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(.07, h * .58), seamM); s.position.set(x, .14 + h * .31, z); s.rotation.y = ry; g.add(s); });
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,244,214,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glow.scale.set(w * 2.6, h * 2.4, 1); glow.position.y = .14 + h * .5; g.add(glow);
  const L = new THREE.PointLight('#fff0c8', 0, 9, 1.6); L.position.y = h * .6; g.add(L);
  g.userData.glow = (u, t = 0) => { const k = u * (.9 + .1 * Math.sin(t * 2.3)); glow.material.opacity = .55 * k; seamM.opacity = .9 * k; L.intensity = 8 * k; cm.emissiveIntensity = .05 + .35 * k; };
  return g;
}
// desert tent (black goat-hair style): ridge tent on poles with guy ropes; open front (-z) with a warm glow inside. userData.glow(u).
export function tent({ w = 6, d = 4, h = 2.6, col = '#2a2018', seed = 54 } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, roughness: 1, side: THREE.DoubleSide });
  const shape = new THREE.BufferGeometry(); const hw = w / 2, hd = d / 2;
  const v = [-hw, 0, -hd, -hw, h, 0, -hw, 0, hd, hw, 0, -hd, hw, h, 0, hw, 0, hd]; // two gable triangles' corners
  shape.setAttribute('position', new THREE.Float32BufferAttribute([
    -hw, 0, hd, hw, 0, hd, hw, h, 0, -hw, 0, hd, hw, h, 0, -hw, h, 0,   // back slope (+z)
    -hw, 0, -hd * .2, -hw, h, 0, hw, h, 0, -hw, 0, -hd * .2, hw, h, 0, hw, 0, -hd * .2,   // short front awning slope (open front)
    hw, 0, hd, hw, 0, -hd * .2, hw, h, 0, -hw, 0, hd, -hw, h, 0, -hw, 0, -hd * .2], 3)); shape.computeVertexNormals();
  g.add(new THREE.Mesh(shape, m));
  const pm = MAT.wood(); [-hw, 0, hw].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, h, 6), pm); p.position.set(x, h / 2, 0); g.add(p); });
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(w * .8, d * .6), new THREE.MeshStandardMaterial({ color: '#7a1e1e', roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .02, hd * .3); g.add(rug);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,214,150,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glow.scale.set(w * .9, h * 1.2, 1); glow.position.set(0, h * .45, hd * .1); g.add(glow);
  const L = new THREE.PointLight('#ffc47a', 0, 12, 1.6); L.position.set(0, h * .5, 0); g.add(L);
  g.userData.glow = u => { glow.material.opacity = .6 * u; L.intensity = 10 * u; };
  return g;
}

// ---------- ep55 (al-Fadl ibn Shadhan, Nishapur): lightComet, bookPile, khurasanTomb ----------
// a travelling light (comet) with a fading trail of glow sprites; userData.at(x, y, z, t) moves it (trail follows its past positions), userData.k(v) strength.
export function lightComet({ color = 'rgba(255,236,190,1)', size = 6, trail = 26, seed = 55 } = {}) {
  const g = new THREE.Group(); const tex = glowTex(color);
  const head = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .95 })); head.scale.setScalar(size); g.add(head);
  const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,255,250,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 1 })); core.scale.setScalar(size * .35); g.add(core);
  const tail = []; for (let i = 0; i < trail; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); s.scale.setScalar(size * (1 - i / trail) * .8); g.add(s); tail.push(s); }
  const L = new THREE.PointLight('#ffe2a8', 30, size * 12, 1.4); g.add(L); const hist = []; let K = 1;
  g.userData.k = v => { K = v; };
  g.userData.at = (x, y, z) => { hist.unshift([x, y, z]); if (hist.length > trail * 2) hist.pop();
    head.position.set(x, y, z); core.position.set(x, y, z); L.position.set(x, y, z); head.material.opacity = .95 * K; core.material.opacity = K; L.intensity = 30 * K;
    tail.forEach((s, i) => { const p = hist[Math.min(hist.length - 1, i * 2 + 1)] || [x, y, z]; s.position.set(...p); s.material.opacity = K * .5 * (1 - i / tail.length); }); };
  return g;
}
// a pile of books that grows: n books stacked in a few leaning columns; userData.grow(u) 0..1 shows them bottom-up (each drops in). Origin at the base centre.
export function bookPile({ n = 60, cols = 5, seed = 55, bw = .5, bd = .36 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const books = [];
  const geo = new THREE.BoxGeometry(1, 1, 1); const pageM = new THREE.MeshStandardMaterial({ color: '#efe2c0', roughness: .9 });
  for (let i = 0; i < n; i++) { const c = i % cols, row = Math.floor(i / cols); const th = .07 + r() * .05;
    const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(SPINES[Math.floor(r() * SPINES.length)]).multiplyScalar(.8 + r() * .5), roughness: .65 });
    const b = new THREE.Group(); const cov = new THREE.Mesh(geo, m); cov.scale.set(bw * (.85 + r() * .3), th, bd * (.85 + r() * .3)); b.add(cov);
    const pg = new THREE.Mesh(geo, pageM); pg.scale.set(cov.scale.x * .96, th * .8, cov.scale.z * .9); pg.position.x = .02; b.add(pg);
    const ang = (c / cols) * Math.PI * 2; b.userData = { x: Math.cos(ang) * .55 + (r() - .5) * .06, z: Math.sin(ang) * .55 + (r() - .5) * .06, ry: (r() - .5) * .5, th };
    g.add(b); books.push(b); }
  const ys = new Array(cols).fill(0); books.forEach((b, i) => { b.userData.y = ys[i % cols] + b.userData.th / 2; ys[i % cols] += b.userData.th; });
  g.userData.grow = u => { const k = u * n; books.forEach((b, i) => { const v = clamp(k - i); b.visible = v > 0; const d = (1 - easeOut(v)) * 1.6;
    b.position.set(b.userData.x, b.userData.y + d, b.userData.z); b.rotation.set(0, b.userData.ry + d * .8, 0); }); };
  g.userData.grow(1); return g;
}
// a Khurasan-type tomb (original): octagonal brick-and-tile body with a pointed iwan on every face, a tiled drum and a ribbed turquoise dome
// (gold finial), set on a low platform. userData.glow(u) lights the iwans from inside. Origin at the base centre.
export function khurasanTomb({ r = 7, h = 8, domeR = 5.6, domeCol = '#2aa8b0', seed = 55 } = {}) {
  const g = new THREE.Group(); const brick = MAT.brick(); const tile = MAT.tile({ base: '#1c6f8a', line: '#f4ecd8', accent: '#e0b040', repeat: [2, 2] });
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.45, r * 1.5, .6, 8), stoneMat('#cbb894')); plat.position.y = .3; g.add(plat);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 8), brick); body.rotation.y = Math.PI / 8; body.position.y = .6 + h / 2; g.add(body);
  const side = 2 * r * Math.sin(Math.PI / 8), apo = r * Math.cos(Math.PI / 8); const glowM = new THREE.MeshBasicMaterial({ color: '#2a1a08' }); const glows = [];
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const w = archWall({ w: side * .98, h: h * .92, aw: side * .55, ah: h * .62, depth: .35, mat: tile }); w.position.set(Math.sin(a) * (apo + .05), .6, Math.cos(a) * (apo + .05)); w.rotation.y = a; g.add(w);
    const n = new THREE.Mesh(new THREE.PlaneGeometry(side * .55, h * .62), glowM.clone()); n.position.set(Math.sin(a) * (apo - .25), .6 + h * .31, Math.cos(a) * (apo - .25)); n.rotation.y = a; g.add(n); glows.push(n); }
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const b = calligraphyBand({ w: side * .98, h: 1.0, seed: seed + i }); b.position.set(Math.sin(a) * (apo + .3), .6 + h - .75, Math.cos(a) * (apo + .3)); b.rotation.y = a; g.add(b); b.userData.reveal && b.userData.reveal(1); }
  const dmat = new THREE.MeshStandardMaterial({ color: domeCol, roughness: .3, metalness: .2, emissive: '#0a3a40', emissiveIntensity: .25 });
  const dm = dome({ r: domeR, h: domeR * 1.55, drumH: domeR * .55, onion: 1.0, mat: dmat, drumMat: MAT.tile({ base: '#14307a', line: '#f1e6c8', repeat: [10, 1] }), ribs: 16, windows: 8 }); dm.position.y = .6 + h; g.add(dm);
  const L = new THREE.PointLight('#ffc070', 0, r * 3, 1.5); L.position.y = h * .4; g.add(L);
  g.userData = { dome: dm, height: .6 + h + domeR * 2.1, glow: u => { glows.forEach(n => n.material.color.set('#2a1a08').lerp(new THREE.Color('#ffc878'), u)); L.intensity = 20 * u; } };
  return g;
}

// ---------- added ep56 (Imam al-Baqir's grave): new crescent moon, early-Madinah mud houses, lineage arc ----------
// thin new crescent (e.g. the first night of a Hijri month) as a sprite facing the camera, with a soft earthshine disc and halo.
// Place it far away (distance ~800-1500) in the sky; userData.k(v) sets brightness. Origin = moon centre.
export function crescent({ r = 40, phase = .22, tilt = -.5, color = '#fff6dc' } = {}) {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, (c, w, h) => { const R = w * .38, cx = w / 2, cy = h / 2; c.clearRect(0, 0, w, h);
    c.fillStyle = 'rgba(190,200,230,.10)'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();            // earthshine
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip(); c.fillStyle = color; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
    c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(cx + R * 2 * phase, cy - R * .06, R * 1.02, 0, 7); c.fill(); c.restore(); });
  const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, rotation: tilt }); const s = new THREE.Sprite(m); s.scale.setScalar(r * 2.4); g.add(s);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(230,236,255,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .35, fog: false })); halo.scale.setScalar(r * 7); g.add(halo);
  g.userData.k = v => { m.opacity = clamp(v); halo.material.opacity = .35 * clamp(v); };
  return g;
}
// early Madinah: low flat-roofed mud-brick houses with small courtyards, parapets and protruding palm-trunk roof beams, instanced (one draw call per part).
// clear: [[x, z, r]] kept free; userData.door(i) gives no doors — use userData.lots (centres) to place lights/props in a house. Origin ground centre.
export function mudHouses({ n = 160, w = 220, d = 220, seed = 56, clear = [], col = '#b8936a' } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), C = new THREE.Color();
  const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 1 }); const beamM = new THREE.MeshStandardMaterial({ color: '#4a3420', roughness: 1 });
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, n * 4); const beams = new THREE.InstancedMesh(new THREE.CylinderGeometry(.09, .09, 1, 5).rotateZ(Math.PI / 2), beamM, n * 6);
  let kw = 0, kb = 0; const lots = [];
  for (let i = 0; i < n * 4 && lots.length < n; i++) { const x = (r() - .5) * w, z = (r() - .5) * d;
    if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr) || lots.some(l => Math.hypot(x - l[0], z - l[1]) < 9)) continue;
    const sx = 6 + r() * 4, sz = 6 + r() * 4, h = 3 + r() * 1.6, ry = (r() - .5) * .25; Q.setFromEuler(new THREE.Euler(0, ry, 0)); lots.push([x, z, sx, sz, h, ry]);
    const tint = c => C.set(col).offsetHSL((r() - .5) * .02, (r() - .5) * .08, (r() - .5) * .1);
    // an L of two rooms around a small open court
    const parts = [[0, -sz * .25, sx, sz * .5, h], [-sx * .3, sz * .2, sx * .4, sz * .4, h * .85], [sx * .32, sz * .38, sx * .36, .4, h * .55]];
    parts.forEach(([ox, oz, a, b, hh]) => { const v = new THREE.Vector3(ox, hh / 2, oz).applyQuaternion(Q).add(new THREE.Vector3(x, 0, z));
      M.compose(v, Q, new THREE.Vector3(a, hh, b)); walls.setMatrixAt(kw, M); walls.setColorAt(kw, tint()); kw++; });
    for (let b = 0; b < 4; b++) { const v = new THREE.Vector3((b - 1.5) * sx * .24, h - .3, -sz * .5 - .25).applyQuaternion(Q).add(new THREE.Vector3(x, 0, z));
      M.compose(v, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry + Math.PI / 2, 0)), new THREE.Vector3(.7, 1, 1)); beams.setMatrixAt(kb++, M); } }
  walls.count = kw; beams.count = kb; g.add(walls); g.add(beams); g.userData.lots = lots; return g;
}
// a glowing arc of light between two points (a lineage / a bond shown as light), drawn progressively: userData.set(a:[x,y,z], b:[x,y,z], lift), userData.draw(u) 0..1.
export function lightArc({ color = '#ffd98a', width = .18, seg = 64, opacity = .9 } = {}) {
  const g = new THREE.Group(); const pts = new Float32Array((seg + 1) * 3); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(), new THREE.Vector3(0, .01, 0)), 2, width, 6), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(tube);
  const head = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,240,200,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); head.scale.setScalar(width * 18); g.add(head);
  let curve = null, U = 0;
  g.userData.set = (a, b, lift = 3) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), Mid = A.clone().add(B).multiplyScalar(.5); Mid.y += lift; curve = new THREE.QuadraticBezierCurve3(A, Mid, B); g.userData.draw(U); };
  g.userData.draw = u => { U = clamp(u); if (!curve) return; tube.geometry.dispose(); const n = Math.max(2, Math.round(seg * U));
    const sub = new THREE.CatmullRomCurve3(Array.from({ length: n + 1 }, (_, i) => curve.getPoint(Math.max(.001, U) * i / n)));
    tube.geometry = new THREE.TubeGeometry(sub, n, width, 6); tube.visible = U > .01; head.position.copy(curve.getPoint(U)); head.material.opacity = U > .01 && U < .995 ? 1 : (U >= .995 ? .5 : 0); };
  return g;
}


// ---------- added ep57 (Wiladat Imam al-Baqir: Jabir and the Prophet's salam) ----------
// The Prophet's mosque of early Madinah (original model): a low mud-brick enclosure w x d with door gaps, and along the north (-z) side a shaded
// prayer area: rows of palm-trunk pillars carrying beams and a roof of palm-frond thatch with gaps that let sunlight through in shafts.
// userData.roofY, userData.shade = {z0, z1} (z range under the roof), userData.pillars = [[x, z], ...], userData.shafts (lightShaft meshes, k(v) sets their strength).
// Origin = ground centre of the courtyard.
export function earlyMosque({ w = 46, d = 52, wallH = 3.2, roofD = 16, cols = 9, rows = 3, seed = 57, shafts = true } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const mud = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#b48a5e'; c.fillRect(0, 0, W, H); const rr = rng(seed + 1);
    for (let y = 0; y < H; y += 16) for (let x = (y / 16 % 2) * 14; x < W; x += 28) { c.fillStyle = `rgba(${90 + rr() * 40},${60 + rr() * 30},${30 + rr() * 20},.35)`; c.fillRect(x, y, 26, 14); }
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(60,40,20,${rr() * .15})`; c.fillRect(rr() * W, rr() * H, 2, 2); } }, { repeat: [w / 6, 1] }), roughness: 1 });
  const parts = []; const gapW = 3.2;
  const wall = (x, z, a, b) => parts.push(new THREE.BoxGeometry(a, wallH, b).translate(x, wallH / 2, z));
  // south wall with a central door gap, east/west walls with a door gap each, north (qibla side) wall solid
  wall(-(w / 2 + gapW / 2) / 2, d / 2, w / 2 - gapW / 2, .7); wall((w / 2 + gapW / 2) / 2, d / 2, w / 2 - gapW / 2, .7);
  wall(0, -d / 2, w + .7, .7);
  [-1, 1].forEach(sx => { const zg = 4; wall(sx * w / 2, (-d / 2 + zg - gapW / 2) / 2, .7, d / 2 + zg - gapW / 2); wall(sx * w / 2, (d / 2 + zg + gapW / 2) / 2, .7, d / 2 - zg - gapW / 2); });
  g.add(new THREE.Mesh(mergeGeometries(parts), mud));
  // ground: packed earth with pebbles
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (c, W, H) => { c.fillStyle = '#c9a77a'; c.fillRect(0, 0, W, H); const rr = rng(seed + 2);
    for (let i = 0; i < 4000; i++) { const v = 120 + rr() * 80; c.fillStyle = `rgba(${v},${v * .8},${v * .55},.5)`; c.beginPath(); c.arc(rr() * W, rr() * H, .6 + rr() * 2.2, 0, 7); c.fill(); } }, { repeat: [3, 3] }), roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = .02; g.add(ground);
  // palm-trunk pillars (ringed bark) under the roof
  const roofY = wallH + .6, z0 = -d / 2 + .6, z1 = z0 + roofD;
  const bark = new THREE.MeshStandardMaterial({ map: canvasTex(64, 256, (c, W, H) => { c.fillStyle = '#6a4a2c'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 9) { c.fillStyle = 'rgba(30,18,8,.55)'; c.fillRect(0, y, W, 3); c.fillStyle = 'rgba(160,120,80,.25)'; c.fillRect(0, y + 4, W, 2); } }, { repeat: [1, 3] }), roughness: 1 });
  const pil = []; const pg = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = (i - (cols - 1) / 2) * (w - 4) / (cols - 1), z = z0 + 2 + j * (roofD - 3) / Math.max(1, rows - 1);
    const rad = .22 + r() * .05; pg.push(new THREE.CylinderGeometry(rad * .9, rad * 1.05, roofY, 10).translate(x, roofY / 2, z)); pil.push([x, z]); }
  g.add(new THREE.Mesh(mergeGeometries(pg), bark));
  // beams along x and the thatch roof (palm fronds) with alpha gaps
  const bg = []; for (let j = 0; j < rows; j++) { const z = pil[j][1]; bg.push(new THREE.BoxGeometry(w, .25, .3).translate(0, roofY, z)); }
  for (let i = 0; i < cols; i++) bg.push(new THREE.BoxGeometry(.22, .2, roofD).translate(pil[i * rows][0], roofY + .2, (z0 + z1) / 2));
  g.add(new THREE.Mesh(mergeGeometries(bg), bark));
  const thatchTex = canvasTex(1024, 512, (c, W, H) => { c.clearRect(0, 0, W, H); const rr = rng(seed + 3);
    for (let k = 0; k < 900; k++) { const x = rr() * W, y = rr() * H, L = 40 + rr() * 90, a = (rr() - .5) * .5; c.save(); c.translate(x, y); c.rotate(a);
      c.strokeStyle = `rgb(${110 + rr() * 50},${85 + rr() * 35},${45 + rr() * 20})`; c.lineWidth = 2 + rr() * 2; c.beginPath(); c.moveTo(-L / 2, 0); c.lineTo(L / 2, 0); c.stroke();
      for (let q = -L / 2; q < L / 2; q += 5) { c.lineWidth = 1; c.beginPath(); c.moveTo(q, 0); c.lineTo(q + 4, -8); c.moveTo(q, 0); c.lineTo(q + 4, 8); c.stroke(); } c.restore(); }
    c.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 26; k++) { c.beginPath(); c.ellipse(rr() * W, rr() * H, 8 + rr() * 18, 5 + rr() * 10, rr() * 3, 0, 7); c.fill(); } }, { repeat: [Math.max(1, w / 24), 1] });
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(w + 1, roofD + .6), new THREE.MeshStandardMaterial({ map: thatchTex, alphaTest: .4, side: THREE.DoubleSide, roughness: 1 }));
  roof.rotation.x = -Math.PI / 2; roof.position.set(0, roofY + .35, (z0 + z1) / 2); g.add(roof);
  const roof2 = roof.clone(); roof2.position.y += .12; roof2.rotation.z = .02; g.add(roof2);
  // sun shafts through the gaps (decorative volumetric light), and a few mats (date-palm mats) on the ground
  const sh = []; if (shafts) for (let k = 0; k < 9; k++) { const s = lightShaft({ rTop: .35, rBottom: .9, len: roofY + .4, color: '#ffe2a8', opacity: .28 }); s.position.set((r() - .5) * (w - 6), roofY + .4, z0 + 1 + r() * (roofD - 2)); s.rotation.z = .18; g.add(s); sh.push(s); }
  const matM = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#a8865a'; c.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 6) { c.fillStyle = y % 12 ? 'rgba(80,55,30,.35)' : 'rgba(200,170,120,.3)'; c.fillRect(0, y, W, 3); } }), roughness: 1 });
  for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.2), matM); m.rotation.x = -Math.PI / 2; m.rotation.z = (r() - .5) * .2; m.position.set((k - 3) * 4.6 + (r() - .5), .04, z0 + 5 + r() * 6); g.add(m); }
  g.userData = { ...g.userData, roofY, shade: { z0, z1 }, pillars: pil, shafts: sh, k: v => sh.forEach(s => s.material.uniforms.opacity.value = .28 * v) };
  return g;
}

// ---------- added ep58 (Imam al-Baqir's students: Zurara and Muhammad ibn Muslim) ----------
// a stream of many small lights flowing along a path (hadith / knowledge carried from teacher to student — a symbol, never a person).
// userData.set([[x,y,z], ...]) sets the path (CatmullRom), userData.flow(t, {u0 = 0, u1 = 1, spread, speed}) places the motes for time t
// (only the part of the path between u0 and u1 is filled: grow it with u1, drain it with u0), userData.k(v) strength. Additive points, bloom-friendly.
export function hadithStream({ n = 700, size = 5, color = '#ffe0a0', seed = 58, spread = .6, speed = .12 } = {}) {
  const r = rng(seed); const pos = new Float32Array(n * 3), ph = new Float32Array(n * 2), off = [];
  for (let i = 0; i < n; i++) { ph[i * 2] = r(); ph[i * 2 + 1] = .5 + r(); off.push([(r() - .5) * 2, (r() - .5) * 2, (r() - .5) * 2, r() * 6.28]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { size: { value: size }, color: { value: new THREE.Color(color) }, k: { value: 1 }, time: { value: 0 } },
    vertexShader: `attribute vec2 ph; uniform float size,time; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=(.55+.45*sin(time*4.*ph.y+ph.x*30.)); gl_PointSize=min(size*ph.y*(300./-mv.z),22.); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: 'uniform vec3 color; uniform float k; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float c=smoothstep(.5,0.,d); gl_FragColor=vec4(color*vA*k*c + vec3(1.)*k*pow(c,6.)*.6,1.); }' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; let curve = null; const S = { spread, speed };
  p.userData.set = pts => { curve = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))); };
  p.userData.k = v => { m.uniforms.k.value = v; };
  p.userData.flow = (t, { u0 = 0, u1 = 1, spread: sp = S.spread, speed: spd = S.speed } = {}) => { if (!curve) return; m.uniforms.time.value = t; const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const f = (ph[i * 2] + t * spd * ph[i * 2 + 1]) % 1; const o = off[i]; const inside = f >= u0 && f <= u1;
      curve.getPoint(f, v); const w = Math.sin(t * 1.3 + o[3]) * .3; if (!inside) { pos[i * 3] = 0; pos[i * 3 + 1] = -9999; pos[i * 3 + 2] = 0; continue; }
      const taper = Math.min(1, f * 6, (1 - f) * 6); pos[i * 3] = v.x + (o[0] + w) * sp * taper; pos[i * 3 + 1] = v.y + o[1] * sp * .6 * taper; pos[i * 3 + 2] = v.z + o[2] * sp * taper; }
    g.attributes.position.needsUpdate = true; };
  return p;
}
// a protective dome of light (fresnel shell + a ground ring + a rising ripple): "protection" shown as light.
// userData.k(v) 0..1 grows and lights it (scale-in with overshoot), userData.update(t) animates the shimmer. Origin = ground centre.
export function shieldDome({ r = 2.2, color = '#ffd98a' } = {}) {
  const g = new THREE.Group(); const C = new THREE.Color(color);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: C }, k: { value: 0 }, time: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vP; void main(){ vec4 wp=modelMatrix*vec4(position,1.); vP=position; vN=normalize(normalMatrix*normal); vV=normalize(-(viewMatrix*wp).xyz); gl_Position=projectionMatrix*viewMatrix*wp; }',
    fragmentShader: `uniform vec3 color; uniform float k,time; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main(){ float fr=pow(1.-abs(dot(vN,vV)),2.2); float hex=.5+.5*sin(vP.y*9.-time*3.)*sin(atan(vP.z,vP.x)*14.); float rip=smoothstep(.15,0.,abs(fract(vP.y*.35-time*.5)-.5)-.35);
        gl_FragColor=vec4(color*(fr*.9+.025+hex*.06*fr+rip*.12)*k,1.); }` });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), mat); g.add(shell);
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * .96, r * 1.08, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = .03; g.add(ring);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,230,170,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glow.scale.setScalar(r * 3.2); glow.position.y = r * .45; g.add(glow);
  const L = new THREE.PointLight(color, 0, r * 6, 1.5); L.position.y = r * .6; g.add(L); let K = 0;
  g.userData.k = v => { K = clamp(v); const s = K <= 0 ? .001 : (1 + .12 * Math.sin(Math.min(1, K) * Math.PI)) * easeOut(Math.min(1, K * 1.4)); shell.scale.setScalar(Math.max(.001, s)); mat.uniforms.k.value = K; ring.material.opacity = .8 * K; glow.material.opacity = .14 * K; L.intensity = 5 * K; };
  g.userData.update = t => { mat.uniforms.time.value = t; };
  g.userData.k(0); return g;
}

// ---------- ep59 (al-Najashi): paperDrift — loose manuscript leaves blowing through the air (pages / names / words carried on the wind) ----------
// n parchment leaves with abstract script, drifting along +wind and fluttering; spread over box around center. userData.update(t) via tick(); userData.k(v) fades them.
export function paperDrift({ n = 24, box = [40, 20, 80], center = [0, 10, 0], size = 2.2, wind = [1.2, .15, -2.4], seed = 59 } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const tex = canvasTex(256, 340, (c, W, H) => { c.fillStyle = '#efe0bc'; c.fillRect(0, 0, W, H); const q = rng(seed + 1);
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(120,80,30,${q() * .07})`; c.fillRect(q() * W, q() * H, 2 + q() * 8, 2 + q() * 8); }
    c.strokeStyle = 'rgba(150,100,40,.7)'; c.lineWidth = 3; c.strokeRect(14, 14, W - 28, H - 28); c.strokeStyle = 'rgba(40,26,12,.85)'; c.lineCap = 'round';
    for (let row = 0; row < 8; row++) { const y = 46 + row * 36; for (let x = W - 30; x > 30;) { const k = q(); c.lineWidth = 2 + q() * 1.5;
      if (k < .5) { c.beginPath(); c.moveTo(x, y + 8); c.lineTo(x - 1, y - 8); c.stroke(); x -= 7 + q() * 6; } else { const l = 12 + q() * 26; c.beginPath(); c.moveTo(x, y + 5); c.bezierCurveTo(x - l * .2, y + 12, x - l * .8, y + 12, x - l, y + 2); c.stroke(); x -= l * .8; } } } });
  const geo = new THREE.PlaneGeometry(size, size * 1.33, 4, 1); const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: .85, emissive: '#5a4020', emissiveIntensity: .25, transparent: true });
  const L = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, mat); g.add(m);
    L.push({ m, p: [(r() - .5) * box[0], (r() - .5) * box[1], (r() - .5) * box[2]], v: .6 + r() * .8, ph: r() * 6.28, rx: r() * 6, ry: r() * 6 }); }
  g.position.set(...center);
  g.userData.update = t => L.forEach(o => { const w = t * o.v;
    let x = o.p[0] + wind[0] * w + Math.sin(t * .9 + o.ph) * 1.2, y = o.p[1] + wind[1] * w + Math.sin(t * 1.7 + o.ph) * .8, z = o.p[2] + wind[2] * w;
    x = ((x + box[0] / 2) % box[0] + box[0]) % box[0] - box[0] / 2; z = ((z + box[2] / 2) % box[2] + box[2]) % box[2] - box[2] / 2;
    o.m.position.set(x, y, z); o.m.rotation.set(o.rx + t * 1.3 * o.v, o.ry + t * .7, Math.sin(t * 2.4 + o.ph) * .6); });
  g.userData.k = v => { mat.opacity = clamp(v); g.visible = v > .01; };
  return g;
}

// ---------- ep60 (the Askari shrine, Samarra: Imam al-Hadi's house became his grave) ----------
// grilleWindow: a wooden-framed window with an iron grille and a warm light behind it (the visitors' window over a grave).
// userData.glow(u) 0..1; origin at the window's centre, facing +z.
export function grilleWindow({ w = 1.2, h = 1.5, frame = null, seed = 60 } = {}) {
  const g = new THREE.Group(); const fm = frame || MAT.wood(); const bars = new THREE.MeshStandardMaterial({ color: '#1a140e', roughness: .5, metalness: .6 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: '#1a0e04', emissive: '#ffc070', emissiveIntensity: 0 })); g.add(back);
  [[0, h / 2 + .06, w + .3, .14], [0, -h / 2 - .06, w + .3, .14], [w / 2 + .08, 0, .14, h + .26], [-w / 2 - .08, 0, .14, h + .26]].forEach(([x, y, sx, sy]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, .22), fm); b.position.set(x, y, .06); g.add(b); });
  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .12, .45), fm); sill.position.set(0, -h / 2 - .16, .16); g.add(sill);
  const nb = 6; for (let i = 1; i < nb; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, h, 6), bars); v.position.set(-w / 2 + i * w / nb, 0, .1); g.add(v); }
  for (let j = 1; j < 4; j++) { const hz = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, w, 6), bars); hz.rotation.z = Math.PI / 2; hz.position.set(0, -h / 2 + j * h / 4, .1); g.add(hz); }
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,220,150,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(w * 3.2, h * 2.6, 1); halo.position.z = .3; g.add(halo);
  const pl = new THREE.PointLight('#ffcf80', 0, 9, 1.6); pl.position.z = 1.2; g.add(pl);
  g.userData.glow = u => { const k = clamp(u); back.material.emissiveIntensity = 2.2 * k; halo.material.opacity = .45 * k; pl.intensity = 6 * k; };
  g.userData.glow(0); return g;
}
// courtyardHouse: an original model of a modest Abbasid-era Samarra house — mud-brick walls around an open court, an arched street door
// (+z), a roofed room block at the back (-z) with a dark doorway onto the court, roof parapets and beam ends, a lamp niche, and a
// grilleWindow on the back room's street side (+x). userData: anchors {door, room, window, court}, window (the grilleWindow), door leaves.
// Origin ground centre.
export function courtyardHouse({ w = 16, d = 14, h = 4.4, col = '#b8956a', seed = 60, windowSide = 1 } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const wm = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#8a6a48', repeat: [3, 1] }), color: '#ffffff', roughness: .96 });
  const plain = new THREE.MeshStandardMaterial({ color: col, roughness: 1 }); const wood = MAT.wood(); const t = .55;
  const box = (sx, sy, sz, x, y, z, m = wm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); g.add(b); return b; };
  const dw = 1.9, dh = 2.8;   // street door
  box((w - dw) / 2, h, t, -(w + dw) / 4, h / 2, d / 2); box((w - dw) / 2, h, t, (w + dw) / 4, h / 2, d / 2); box(dw, h - dh, t, 0, dh + (h - dh) / 2, d / 2);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(dw / 2, .12, 6, 20, Math.PI), plain); arch.position.set(0, dh - .1, d / 2 + t / 2 + .02); g.add(arch);
  const leaves = [-1, 1].map(s => { const p = new THREE.Group(); const lf = new THREE.Mesh(new THREE.BoxGeometry(dw / 2 - .04, dh - .1, .1), wood); lf.position.x = -s * (dw / 4); p.add(lf);
    for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(dw / 2 - .1, .06, .14), MAT.dark()); st.position.set(-s * dw / 4, .5 + k * .8, 0); p.add(st); }
    p.position.set(s * dw / 2, (dh - .1) / 2, d / 2 - .05); g.add(p); return p; });
  box(t, h, d, -w / 2, h / 2, 0); box(t, h, d, w / 2, h / 2, 0); box(w, h, t, 0, h / 2, -d / 2);
  // back room block (roofed) with a doorway onto the court
  const rd = d * .42, rz = -d / 2 + rd / 2; const rh = h + .6;
  box(w - t, rh - .4, .4, 0, (rh - .4) / 2, rz + rd / 2);   // its court-facing wall
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.5), new THREE.MeshStandardMaterial({ color: '#0d0804', emissive: '#ffb050', emissiveIntensity: 0 })); dark.position.set(0, 1.25, rz + rd / 2 + .21); g.add(dark);
  const roof = box(w + .2, .35, rd + .2, 0, rh - .2, rz, plain);
  box(w + .2, .5, .3, 0, rh + .25, rz + rd / 2, plain); box(w + .2, .5, .3, 0, h + .25, d / 2, plain);
  [-1, 1].forEach(s => box(.3, .5, d, s * w / 2, h + .25, 0, plain));
  for (let k = 0; k < 7; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .6, 5), wood); b.rotation.x = Math.PI / 2; b.position.set(-w / 2 + 1 + k * (w - 2) / 6, rh - .45, rz + rd / 2 + .3); g.add(b); }
  const court = tiledFloor({ w: w - 1, d: d - rd - .6, base: '#cdb48c', line: '#8a6b45', accent: '#7a4a2a', rep: 5 }); court.position.set(0, .03, d / 2 - (d - rd) / 2); g.add(court);
  const win = grilleWindow({ w: 1.1, h: 1.4, seed }); win.position.set(windowSide * (w / 2 + t / 2 + .02), 1.9, rz); win.rotation.y = windowSide * Math.PI / 2; g.add(win);
  const A = n => { const o = new THREE.Object3D(); g.add(o); return o; };
  const anchors = { door: A(), room: A(), window: A(), court: A() };
  anchors.door.position.set(0, dh + .6, d / 2 + .4); anchors.room.position.set(0, 1.4, rz); anchors.window.position.set(windowSide * (w / 2 + .6), 2.7, rz); anchors.court.position.set(0, 1.2, d / 2 - (d - rd) / 2);
  g.userData = { anchors, window: win, leaves, roomDoor: dark, roomZ: rz, roomD: rd, w, d, h, open: u => leaves.forEach((p, i) => { p.rotation.y = (i ? -1 : 1) * 1.6 * clamp(u); }) };
  return g;
}
// plainGrave: a plain raised grave (rounded top) on a low plinth, optional cloth cover; userData.light(u) gives it a soft glow + a
// thin beam (a symbol, never a person); userData.anchor for chips. Origin ground centre, long axis along z.
export function plainGrave({ l = 2.1, w = .85, h = .5, cloth = null, seed = 60 } = {}) {
  const g = new THREE.Group();
  const pm = new THREE.MeshStandardMaterial({ color: '#d8ccb4', roughness: .9 });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .14, l + .3), pm); plinth.position.y = .07; g.add(plinth);
  const em = new THREE.MeshStandardMaterial({ color: cloth || '#b9a888', roughness: .9, emissive: '#ffcf70', emissiveIntensity: 0 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h * .7, l), em); body.position.y = .14 + h * .35; g.add(body);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, l, 20).rotateX(Math.PI / 2), em); top.scale.set(1, .5, 1); top.position.y = .14 + h * .7; g.add(top);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,232,170,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(2.4, 2.4, 1); halo.position.y = .8; g.add(halo);
  const beam = lightShaft({ rTop: .2, rBottom: .6, len: 7, color: '#ffe2a0', opacity: 0 }); beam.position.y = 7; g.add(beam);
  const pl = new THREE.PointLight('#ffd890', 0, 6, 1.6); pl.position.y = 1.1; g.add(pl);
  const a = new THREE.Object3D(); a.position.y = 1.6; g.add(a);
  g.userData.light = u => { const k = clamp(u); em.emissiveIntensity = .1 * k; halo.material.opacity = .26 * k; beam.material.uniforms.opacity.value = .18 * k; pl.intensity = 2.5 * k; };
  g.userData.update = t => beam.userData.update(t); g.userData.anchor = a; g.userData.light(0); return g;
}
// askariShrine: an original model in the manner of the shrine of the two 'Askari Imams in Samarra — a square tiled hall with a gold-framed
// iwan front, one very large gold dome on a tall tiled drum, two tall gold-clad minarets flanking the front, an arcaded court in front.
// userData: dome, domeTop (y), hall, minarets, court. Origin ground centre of the hall; the court opens towards +z.
export function askariShrine({ domeR = 12, minH = 62, court = 90, seed = 60 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold(); const S = domeR * 2.7, Hh = domeR * 1.25;
  const hallTile = MAT.tile({ base: '#1d5f7a', line: '#f2ead6', accent: '#e0b040', repeat: [5, 2] });
  const hall = new THREE.Mesh(new THREE.BoxGeometry(S, Hh, S), hallTile); hall.position.y = Hh / 2; g.add(hall);
  const corn = new THREE.Mesh(new THREE.BoxGeometry(S + .8, 1.2, S + .8), gold); corn.position.y = Hh + .3; g.add(corn);
  const iw = archWall({ w: S * .62, h: Hh * 1.32, aw: S * .32, ah: Hh * 1.0, depth: 2.2, mat: MAT.tile({ base: '#145c6e', line: '#f2ead6', accent: '#d9a640', repeat: [3, 3] }), trim: gold });
  iw.position.set(0, 0, S / 2 + 1.1); g.add(iw);
  const ivBack = new THREE.Mesh(new THREE.PlaneGeometry(S * .32, Hh), mirrorMat({ repeat: [3, 3], tint: 1 })); ivBack.position.set(0, Hh * .5, S / 2 + .05); g.add(ivBack);
  const dm = dome({ r: domeR, h: domeR * 1.5, drumH: domeR * .95, onion: 1.06, mat: gold, drumMat: MAT.tile({ base: '#1d5f7a', line: '#f2ead6', accent: '#e0b040', repeat: [10, 1] }), ribs: 0, windows: 16 });
  dm.position.y = Hh + .9; g.add(dm);
  const mins = [-1, 1].map(s => { const m = minaret({ h: minH, r: 2.2, tile: gold, gold, balconies: 2 }); m.position.set(s * (S * .31 + 4.2), 0, S / 2 + 3); g.add(m); return m; });
  const C = court; const cg = new THREE.Group(); const fl = tiledFloor({ w: C * 1.3, d: C, base: '#efe8da', line: '#b8aa90', accent: '#1d5f7a', rep: 10 }); fl.position.set(0, .04, S / 2 + C / 2); cg.add(fl);
  [[-C * .65, S / 2 + C / 2, Math.PI / 2, C], [C * .65, S / 2 + C / 2, -Math.PI / 2, C], [0, S / 2 + C, Math.PI, C * 1.3]].forEach(([x, z, ry, span]) => {
    const a = arcade({ n: Math.round(span / 6), w: 6, h: 9, aw: 4, ah: 7, mat: MAT.tile({ base: '#e8dcc0', line: '#1d5f7a', accent: '#d9a640', repeat: [8, 1] }), trim: gold }); a.position.set(x, 0, z); a.rotation.y = ry; cg.add(a); });
  g.add(cg);
  g.userData = { dome: dm, domeTop: Hh + .9 + dm.userData.height, hall, minarets: mins, court: cg, S };
  return g;
}

// ---------- ep61 (Shahadat Imam al-Hadi: the night search and the poem at al-Mutawakkil's gathering) ----------
// pebbleFloor: a bare floor of sand scattered with small pebbles (instanced) — "no carpet, only sand and pebbles". Origin centre, in XZ.
export function pebbleFloor({ w = 6, d = 5, n = 900, seed = 61, sand = '#c8ab7e', stone = '#8a7a66' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const tx = canvasTex(512, 512, (c, W, H) => { c.fillStyle = sand; c.fillRect(0, 0, W, H); const r0 = rng(seed + 1);
    for (let i = 0; i < 5000; i++) { const v = r0(); c.fillStyle = v < .5 ? `rgba(90,70,40,${r0() * .12})` : `rgba(255,240,210,${r0() * .12})`; c.fillRect(r0() * W, r0() * H, 1 + r0() * 3, 1 + r0() * 3); }
    for (let i = 0; i < 40; i++) { c.strokeStyle = `rgba(120,95,60,${.08 + r0() * .08})`; c.lineWidth = 2; c.beginPath(); const y = r0() * H; c.moveTo(0, y); c.bezierCurveTo(W * .3, y + 10, W * .6, y - 10, W, y + 4); c.stroke(); } }, { repeat: [w / 3, d / 3] });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tx, roughness: 1 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: stone, roughness: .8 }), n);
  const M = new THREE.Matrix4(), C = new THREE.Color();
  for (let i = 0; i < n; i++) { const s = .012 + Math.pow(r(), 3) * .05; M.compose(new THREE.Vector3((r() - .5) * w * .97, s * .45, (r() - .5) * d * .97), new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 3, r() * 3, r() * 3)), new THREE.Vector3(s * (1 + r() * .6), s * .7, s));
    im.setMatrixAt(i, M); C.set(stone).offsetHSL(0, (r() - .5) * .1, (r() - .5) * .18); im.setColorAt(i, C); }
  g.add(im); return g;
}
// goblet: a metal drinking cup on a stem (gold by default). Origin at the foot. userData.tip(u) tips it over onto its side (u 0→1) with a
// short bounce; userData.spill(u) grows a dark pool where it lands. Symbolic prop only.
export function goblet({ s = 1, mat = null } = {}) {
  const g = new THREE.Group(); const m = mat || MAT.gold();
  const prof = [[0, 0], [.09, 0], [.1, .012], [.02, .03], [.016, .1], [.03, .13], [.075, .16], [.085, .24], [.08, .25], [0, .2]].map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Group(); body.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 24), m));
  const wine = new THREE.Mesh(new THREE.CircleGeometry(.075, 20), new THREE.MeshStandardMaterial({ color: '#3a0610', roughness: .2 })); wine.rotation.x = -Math.PI / 2; wine.position.y = .225; body.add(wine);
  g.add(body);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshStandardMaterial({ color: '#2a0408', roughness: .15, metalness: .1, transparent: true, opacity: .9 })); pool.rotation.x = -Math.PI / 2; pool.position.set(.28, .003, 0); pool.scale.setScalar(.001); g.add(pool);
  g.userData.tip = u => { const k = clamp(u); const b = k < .7 ? easeIn(k / .7) : 1 - Math.sin((k - .7) / .3 * Math.PI) * .08; body.rotation.z = -b * Math.PI / 2 * 1.02; body.position.set(b * .02, b * .085, 0); wine.visible = k < .35; };
  g.userData.spill = u => { const k = easeOut(u); pool.scale.set(.02 + .3 * k, .02 + .18 * k, 1); pool.visible = u > .01; };
  g.userData.tip(0); g.userData.spill(0); g.scale.setScalar(s); return g;
}
// palaceHall: an original Abbasid-style audience hall — long marble-tiled floor, a colonnade of pointed arches on both sides,
// a high stucco band, a raised dais at the back under a gold-trimmed arch with hanging cloth, hanging lamps on chains.
// Open towards +z. userData: dais {y, z}, lamps (lantern groups, call .userData.update), w, d, h.
export function palaceHall({ w = 18, d = 34, h = 11, seed = 61 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const gold = MAT.gold();
  const stucco = new THREE.MeshStandardMaterial({ color: '#d9c7a4', roughness: .85 });
  const fl = tiledFloor({ w, d, base: '#e6dccb', line: '#9a8a70', accent: '#24506a', rep: 8 }); fl.position.y = .01; g.add(fl);
  const runner = rug({ w: 3.2, d: d * .8, seed: seed + 1, base: '#5a1418', field: '#7a2020', border: '#1a2440', gold: '#c99a3a' }); runner.position.set(0, .03, d * .05); g.add(runner);
  const sideMat = new THREE.MeshStandardMaterial({ color: '#cbb894', roughness: .8 });
  [-1, 1].forEach(s => { const a = arcade({ n: Math.round(d / 4.2), w: 4.2, h: h * .72, aw: 3.1, ah: h * .56, depth: .7, mat: sideMat, trim: MAT.tile({ base: '#1d4f6a', line: '#efe2c0', accent: '#d9a640', repeat: [16, 1] }) });
    a.rotation.y = Math.PI / 2; a.position.set(s * w / 2, 0, 0); g.add(a);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(.5, h, d), stucco); wall.position.set(s * (w / 2 + 2.4), h / 2, 0); g.add(wall);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(.6, h * .28, d), stucco); upper.position.set(s * w / 2, h * .86, 0); g.add(upper); });
  const band = calligraphyBand({ w: d, h: 1.1, seed: seed + 2, base: '#1a3f5a' }); 
  [-1, 1].forEach(s => { const b = band.clone(); b.rotation.y = -s * Math.PI / 2; b.position.set(s * (w / 2 - .32), h * .8, 0); g.add(b); });
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 5, h, .6), stucco); back.position.set(0, h / 2, -d / 2); g.add(back);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 5.4, .5, d + .4), new THREE.MeshStandardMaterial({ color: '#3a2a1a', roughness: .9 })); roof.position.y = h + .25; g.add(roof);
  for (let k = 0; k < 9; k++) { const bm = new THREE.Mesh(new THREE.BoxGeometry(w + 5, .35, .35), MAT.wood()); bm.position.set(0, h - .1, -d / 2 + 2 + k * (d - 4) / 8); g.add(bm); }
  // dais
  const dz = -d / 2 + 3.2, dy = 1.1;
  const dais = new THREE.Mesh(new THREE.BoxGeometry(8, dy, 5), new THREE.MeshStandardMaterial({ color: '#4a2a18', roughness: .6 })); dais.position.set(0, dy / 2, dz); g.add(dais);
  [0, 1].forEach(i => { const st = new THREE.Mesh(new THREE.BoxGeometry(4, dy / 3, .7), new THREE.MeshStandardMaterial({ color: '#4a2a18', roughness: .6 })); st.position.set(0, dy / 6 + i * dy / 3, dz + 2.85 - i * .35); g.add(st); });
  const trimD = new THREE.Mesh(new THREE.BoxGeometry(8.1, .08, 5.1), gold); trimD.position.set(0, dy, dz); g.add(trimD);
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(3.6, .35, 1.6), new THREE.MeshStandardMaterial({ color: '#6a1a22', roughness: .7 })); cushion.position.set(0, dy + .18, dz - .9); g.add(cushion);
  const bol = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, 3.4, 14).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#7a2a2a', roughness: .7 })); bol.position.set(0, dy + .5, dz - 1.6); g.add(bol);
  const arch = archWall({ w: 10, h: h * .9, aw: 7, ah: h * .72, depth: .8, mat: MAT.tile({ base: '#16485e', line: '#efe2c0', accent: '#d9a640', repeat: [3, 3] }), trim: gold }); arch.position.set(0, 0, -d / 2 + .7); g.add(arch);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(6.6, h * .68), new THREE.MeshStandardMaterial({ color: '#3a0e14', roughness: .9, side: THREE.DoubleSide })); cloth.position.set(0, h * .36, -d / 2 + .45); g.add(cloth);
  // hanging lamps
  const lamps = [];
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const l = lantern({ intensity: 9, dist: 14, size: .32, seed: seed + 10 + k * 2 + (s > 0) }); const z = -d / 2 + 6 + k * (d - 9) / 4; l.position.set(s * w * .28, h * .62, z); g.add(l); lamps.push(l);
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, h * .36, 4), MAT.dark()); ch.position.set(s * w * .28, h * .62 + h * .19, z); g.add(ch); }
  g.userData = { dais: { y: dy, z: dz }, lamps, w, d, h };
  return g;
}
// mountainFort: a steep rocky peak with an original stone fortress on its summit (curtain walls, round towers, crenellations, a keep),
// torches on the towers. userData.top (y of the summit), torches (fire groups), crumble(u): the fortress breaks into falling blocks and sinks
// into dust (a symbol from the poem — "they spent the night on the mountain tops… the peaks did not help them"). Origin at the foot of the peak.
export function mountainFort({ peakH = 60, peakR = 46, seed = 61, rock = '#5a5048' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const pg = new THREE.ConeGeometry(peakR, peakH, 48, 18, false); pg.translate(0, peakH / 2, 0); const p = pg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x); const k = 1 + (fbm(a * 3 + seed, y * .06, 4) - .5) * .7 + (r() - .5) * .05;
    const top = y > peakH * .86; const kk = top ? 1 : k; p.setX(i, x * kk); p.setZ(i, z * kk); }
  pg.computeVertexNormals();
  const peak = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: rock, roughness: 1, flatShading: true })); g.add(peak);
  const capR = peakR * (1 - .86) + .5; const plateau = new THREE.Mesh(new THREE.CylinderGeometry(capR * 1.6, capR * 1.9, 2.5, 20), new THREE.MeshStandardMaterial({ color: rock, roughness: 1, flatShading: true })); plateau.position.y = peakH * .86 + 1; g.add(plateau);
  const fort = new THREE.Group(); const top = peakH * .86 + 2.2; fort.position.y = top; g.add(fort);
  const sm = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#8a7a64', mortar: '#5a4c3c', repeat: [2, 1] }), roughness: .95 });
  const blocks = []; const R0 = capR * 1.35;
  const addB = (geo, x, y, z, ry = 0) => { const m = new THREE.Mesh(geo, sm); m.position.set(x, y, z); m.rotation.y = ry; fort.add(m); blocks.push({ m, p0: m.position.clone(), r0: m.rotation.clone(), v: new THREE.Vector3((r() - .5) * 8, 4 + r() * 6, (r() - .5) * 8), w: new THREE.Vector3(r() * 4, r() * 4, r() * 4), del: r() * .35 }); return m; };
  const nT = 6;
  for (let i = 0; i < nT; i++) { const a = i / nT * Math.PI * 2, a2 = (i + 1) / nT * Math.PI * 2; const x = Math.cos(a) * R0, z = Math.sin(a) * R0;
    addB(new THREE.CylinderGeometry(1.5, 1.7, 7.5, 10), x, 3.75, z);
    for (let k = 0; k < 6; k++) { const b = k / 6 * Math.PI * 2; addB(new THREE.BoxGeometry(.5, .6, .5), x + Math.cos(b) * 1.4, 7.8, z + Math.sin(b) * 1.4); }
    const mx = (Math.cos(a) + Math.cos(a2)) / 2 * R0, mz = (Math.sin(a) + Math.sin(a2)) / 2 * R0; const len = Math.hypot(Math.cos(a2) - Math.cos(a), Math.sin(a2) - Math.sin(a)) * R0;
    const ry = -Math.atan2(Math.sin(a2) - Math.sin(a), Math.cos(a2) - Math.cos(a));
    for (let k = 0; k < 3; k++) addB(new THREE.BoxGeometry(len / 3 - .05, 5, .9), mx + (k - 1) * (Math.cos(a2) - Math.cos(a)) * R0 / 3, 2.5, mz + (k - 1) * (Math.sin(a2) - Math.sin(a)) * R0 / 3, ry);
    for (let k = 0; k < 5; k++) { const u = (k + .5) / 5; addB(new THREE.BoxGeometry(.6, .7, .9), lerp(Math.cos(a), Math.cos(a2), u) * R0, 5.35, lerp(Math.sin(a), Math.sin(a2), u) * R0, ry); } }
  const keep = addB(new THREE.BoxGeometry(4.6, 10, 4.6), 0, 5, 0); for (let k = 0; k < 8; k++) addB(new THREE.BoxGeometry(.7, .8, .7), Math.cos(k / 8 * 6.283) * 2.2, 10.4, Math.sin(k / 8 * 6.283) * 2.2);
  const torches = []; for (let i = 0; i < nT; i += 2) { const a = i / nT * Math.PI * 2; const f = fire({ w: .3, d: .3, h: 1.1, n: 140, size: 7, seed: seed + 20 + i, light: 14, dist: 22 }); f.position.set(Math.cos(a) * R0, 8.2, Math.sin(a) * R0); fort.add(f); torches.push(f); }
  const dust = smoke({ n: 120, w: R0 * 2.2, h: 22, size: 160, seed: seed + 30, color: '#4a4038', opacity: .5 }); dust.position.y = top - 1; g.add(dust); dust.userData.k(0);
  const guards = []; for (let i = 0; i < 5; i++) { const s = silhouette({ pose: 'stand', h: 1.8, staff: true }); const a = (i + .5) / 5 * Math.PI * 2; s.position.set(Math.cos(a) * (R0 - .2), 5.0, Math.sin(a) * (R0 - .2)); s.rotation.y = -a + Math.PI / 2; fort.add(s); guards.push(s); }
  g.userData = { top, torches, guards, fort, dust,
    crumble: u => { const k = clamp(u); blocks.forEach(b => { const t = clamp((k - b.del) / (1 - b.del)) * 1.4;
        b.m.position.set(b.p0.x + b.v.x * t, b.p0.y + b.v.y * t - 9.8 * t * t * 1.4, b.p0.z + b.v.z * t); b.m.rotation.set(b.r0.x + b.w.x * t, b.r0.y + b.w.y * t, b.r0.z + b.w.z * t); b.m.visible = b.m.position.y > -30; });
      guards.forEach((s, i) => { s.visible = k < .15 + i * .03; }); torches.forEach(f => f.userData.k(1 - clamp(k * 3))); dust.userData.k(Math.sin(clamp(k * 1.2) * Math.PI) * 1.1); } };
  return g;
}

// ---------- ep62 (Imam al-Hadi's and Imam al-Askari's houses: Samarra, the garrison town "al-'Askar") ----------
// ranks: soldiers in formation as ONE InstancedMesh (featureless dark robe + head + turban + upright spear); rows along x, columns along -z.
// userData.update(t, v) marches them along -z at speed v (with a step bob); userData.k(a) fades nothing (kept for API symmetry). Origin = front-centre.
export function ranks({ rows = 6, cols = 10, gap = 1.6, h = 1.78, seed = 62, spear = true, mat = null } = {}) {
  const prof = [[0, 0], [.32, 0], [.28, .35], [.23, .62], [.21, .78], [.12, .84], [0, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const parts = [new THREE.LatheGeometry(prof, 10).toNonIndexed(), new THREE.SphereGeometry(h * .08, 8, 6).translate(0, h * .93, 0).toNonIndexed(),
    new THREE.SphereGeometry(h * .09, 8, 5, 0, Math.PI * 2, 0, Math.PI * .55).scale(1, .9, 1).translate(0, h * .955, 0).toNonIndexed()];
  if (spear) { parts.push(new THREE.CylinderGeometry(h * .012, h * .012, h * 1.45, 5).translate(h * .3, h * .72, h * .05).toNonIndexed());
    parts.push(new THREE.ConeGeometry(h * .03, h * .14, 5).translate(h * .3, h * 1.5, h * .05).toNonIndexed()); }
  const geo = mergeGeometries(parts); const n = rows * cols; const im = new THREE.InstancedMesh(geo, mat || MAT.dark(), n); const r = rng(seed); const P = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) P.push({ x: (j - (cols - 1) / 2) * gap + (r() - .5) * .08, z: -i * gap, s: .95 + r() * .1, ph: (i % 2) * Math.PI });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), S = new THREE.Vector3(), V = new THREE.Vector3();
  im.userData.update = (t, v = 0) => { P.forEach((p, i) => { V.set(p.x, v ? Math.abs(Math.sin(t * 6 + p.ph)) * .05 : 0, p.z - v * t); S.setScalar(p.s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  im.userData.update(0); im.frustumCulled = false; return im;
}
// banner: a pole with a waving cloth flag (vertex-animated plane). userData.update(t).
export function banner({ h = 6, w = 1.6, fh = 1.0, col = '#1a1a1a', seed = 62 } = {}) {
  const g = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, h, 6), MAT.wood()); pole.position.y = h / 2; g.add(pole);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 6), MAT.gold()); tip.position.y = h + .15; g.add(tip);
  const geo = new THREE.PlaneGeometry(w, fh, 16, 4).translate(w / 2, 0, 0); const base = geo.attributes.position.array.slice();
  const fl = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: .9, side: THREE.DoubleSide })); fl.position.y = h - fh / 2 - .1; g.add(fl); const ph = rng(seed)() * 6;
  g.userData.update = t => { const a = geo.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const x = base[i]; a[i + 2] = Math.sin(x * 2.4 - t * 5 + ph) * .18 * (x / w); } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  return g;
}
// armyCamp: a garrison camp — rows of dark tents along streets, banners at the street heads, a few fire pits (warm glow);
// clear zones [[x, z, r]] keep a house or road free. userData.tents, banners, fires (Fire groups need userData.update by the page via K.tick), glow(u).
export function armyCamp({ rows = 5, cols = 8, dx = 9, dz = 10, seed = 62, clear = [], fires = 4, tentCol = '#2a2018' } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const tents = [], banners = [], pits = [];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const x = (j - (cols - 1) / 2) * dx + (r() - .5) * 1.2, z = -i * dz + (r() - .5) * 1.2;
    if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue;
    const t = tent({ w: 5 + r() * 1.4, d: 3.6 + r() * .8, h: 2.3 + r() * .5, col: r() < .3 ? '#3a2c1e' : tentCol, seed: seed + i * 31 + j }); t.position.set(x, 0, z); t.rotation.y = (r() < .5 ? 0 : Math.PI) + (r() - .5) * .1; g.add(t); tents.push(t); }
  for (let i = 0; i < rows; i++) { const b = banner({ h: 5.5 + r() * 1.5, col: r() < .5 ? '#141414' : '#3a1414', seed: seed + 100 + i }); b.position.set(-((cols - 1) / 2) * dx - dx * .7, 0, -i * dz - dz / 2); g.add(b); banners.push(b); }
  const fm = new THREE.MeshStandardMaterial({ color: '#2a2420', roughness: 1 });
  for (let k = 0; k < fires; k++) { const x = (r() - .5) * cols * dx * .8, z = -r() * rows * dz; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.6, .15, 6, 12), fm); ring.rotation.x = Math.PI / 2; ring.position.set(x, .1, z); g.add(ring);
    const f = fire({ w: .6, d: .6, h: 1.1, n: 140, size: 7, seed: seed + 200 + k, light: 14, dist: 16 }); f.position.set(x, .1, z); g.add(f); pits.push(f); }
  g.userData = { tents, banners, fires: pits, update: t => banners.forEach(b => b.userData.update(t)), glow: u => tents.forEach((t, i) => t.userData.glow(u * (.6 + .4 * ((i * 7) % 5) / 4))) };
  return g;
}

// ---------- ep63 (Ibn Shahrashub: the caliph's robe of honour) ----------
// khila: a robe of honour (khil'a) hung flat on a wooden T-stand: an original kaftan outline (sleeves, flared hem, open front) with a damask
// field and gold-embroidered borders (collar, front opening, cuffs, hem). userData.glow(u) lights the gold embroidery; userData.robe is the
// garment (so it can be lowered onto the stand on its own); userData.top = y of the crossbar. Origin floor centre, robe faces +z.
export function khila({ s = 1, base = '#6a1420', gold = '#f2c14e', stand = true, seed = 63 } = {}) {
  const g = new THREE.Group(); const H = 2.0;
  const sh = new THREE.Shape(); const P = [[.16, 2.0], [.44, 1.94], [.98, 1.76], [1.04, 1.34], [.8, 1.3], [.46, 1.5], [.6, .02], [.04, 0], [-.04, 0], [-.6, .02], [-.46, 1.5], [-.8, 1.3], [-1.04, 1.34], [-.98, 1.76], [-.44, 1.94], [-.16, 2.0], [0, 1.82]];
  sh.moveTo(0, 1.82); P.slice(0, -1).forEach(([x, y]) => sh.lineTo(x, y)); sh.lineTo(0, 1.82);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 1, curveSegments: 4 });
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 1.06) / 2.12, p.getY(i) / 2.02);
  // gentle drape: the hem bows out, sleeves droop forward a little
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + Math.sin(Math.abs(x) * 2.6) * .05 * (1 - y / H) + (Math.abs(x) > .7 ? (Math.abs(x) - .7) * .25 : 0)); }
  geo.computeVertexNormals(); geo.translate(0, 0, -.03);
  const X = x => (x + 1.06) / 2.12 * 512, Y = y => (1 - y / 2.02) * 512;
  const border = (c, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round';
    [-1, 1].forEach(k => { c.beginPath(); c.moveTo(X(k * .2), Y(1.98)); c.quadraticCurveTo(X(k * .3), Y(1.5), X(k * .13), Y(1.15)); c.lineTo(X(k * .1), Y(.08)); c.stroke(); }); // lapels down the open front (two bands, never one centre line)
    c.beginPath(); c.moveTo(X(-.44), Y(1.94)); c.lineTo(X(-.16), Y(2.0)); c.lineTo(X(0), Y(1.82)); c.lineTo(X(.16), Y(2.0)); c.lineTo(X(.44), Y(1.94)); c.stroke(); // collar
    c.beginPath(); c.moveTo(X(-.6), Y(.03)); c.lineTo(X(-.12), Y(.03)); c.moveTo(X(.12), Y(.03)); c.lineTo(X(.6), Y(.03)); c.stroke(); // hem edge (broken at the opening)
    [-1, 1].forEach(k => { c.beginPath(); c.moveTo(X(k * .98), Y(1.76)); c.lineTo(X(k * 1.04), Y(1.34)); c.stroke(); // cuffs
      c.beginPath(); c.moveTo(X(k * .9), Y(1.78)); c.lineTo(X(k * .94), Y(1.33)); c.stroke(); }); };
  const motif = (c, col, r0) => { c.fillStyle = col; for (let y = 20; y < 512; y += 46) for (let x = (y / 46 % 2) * 23; x < 512; x += 46) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillRect(-5, -5, 10, 10); c.restore();
      c.beginPath(); c.arc(x, y, 14, 0, 7); c.lineWidth = 2; c.strokeStyle = col; c.stroke(); } };
  const map = canvasTex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); motif(c, 'rgba(0,0,0,.22)'); motif(c, 'rgba(242,193,78,.16)');
    border(c, '#2a1404', 30); border(c, gold, 22); border(c, '#fff0b0', 4); });
  const emi = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); motif(c, 'rgba(255,200,90,.25)'); border(c, '#ffcf6a', 22); });
  const m = new THREE.MeshStandardMaterial({ map, roughness: .55, metalness: .25, emissive: '#ffffff', emissiveMap: emi, emissiveIntensity: .08 });
  const robe = new THREE.Mesh(geo, m); const rg = new THREE.Group(); rg.add(robe); rg.position.y = .42; g.add(rg);
  let top = 2.55;
  if (stand) { const wm = new THREE.MeshStandardMaterial({ color: '#4a2c16', roughness: .5 }); const gm = MAT.gold();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, 2.6, 10), wm); pole.position.set(0, 1.3, -.12); g.add(pole);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 1.3, 8).rotateZ(Math.PI / 2), wm); bar.position.set(0, top - .05, -.1); g.add(bar);
    [-1, 1].forEach(k => { const kn = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), gm); kn.position.set(k * .66, top - .05, -.1); g.add(kn); });
    const ft = new THREE.Mesh(new THREE.CylinderGeometry(.35, .42, .08, 16), wm); ft.position.set(0, .04, -.12); g.add(ft); }
  g.userData = { robe: rg, top, glow: u => { m.emissiveIntensity = .08 + 1.6 * clamp(u); } };
  g.scale.setScalar(s); return g;
}
// minbar: an original stepped wooden pulpit — a straight stair of n steps rising along -z between two triangular lattice side panels, a small
// arched gate at the foot (+z), a seat platform at the top under a little domed canopy on four posts. userData.top = [x, y, z] of the
// speaker's standing spot (put a silhouette there). Origin floor centre of the foot of the stair.
export function minbar({ n = 7, step = .42, rise = .34, w = 1.2, seed = 63 } = {}) {
  const g = new THREE.Group(); const wm = new THREE.MeshStandardMaterial({ color: '#5a341a', roughness: .5 }); const gm = MAT.gold();
  const lat = canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#4a2a14'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c99a3a'; c.lineWidth = 5;
    for (let i = -W; i < W * 2; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); c.beginPath(); c.moveTo(i, H); c.lineTo(i + H, 0); c.stroke(); }
    c.fillStyle = '#e8c060'; for (let x = 16; x < W; x += 32) for (let y = 16; y < H; y += 32) { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); } }, { repeat: [3, 3] });
  const pm = new THREE.MeshStandardMaterial({ map: lat, roughness: .5, side: THREE.DoubleSide });
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, rise * (i + 1), step), wm); b.position.set(0, rise * (i + 1) / 2, -i * step - step / 2); g.add(b);
    const tr = new THREE.Mesh(new THREE.BoxGeometry(w + .02, .03, .04), gm); tr.position.set(0, rise * (i + 1), -i * step - .02); g.add(tr); }
  const L = n * step, Ht = n * rise;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(w, Ht, .9), wm); seat.position.set(0, Ht / 2, -L - .45); g.add(seat);
  [-1, 1].forEach(k => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-(L + .9), 0); sh.lineTo(-(L + .9), Ht + 1.0); sh.lineTo(-L + .1, Ht + 1.0); sh.lineTo(.0, 1.1); sh.lineTo(0, 0);
    const pg = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .06, bevelEnabled: false }), pm); pg.rotation.y = -Math.PI / 2; pg.position.set(k * (w / 2 + .04) - .03, 0, 0); g.add(pg);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, Math.hypot(L - .1, Ht - .1)), gm); rail.position.set(k * (w / 2 + .05), (Ht + 2.1) / 2, -(L - .1) / 2); rail.rotation.x = Math.atan2(Ht - .1, L - .1); g.add(rail); });
  // gate at the foot
  [-1, 1].forEach(k => { const po = new THREE.Mesh(new THREE.BoxGeometry(.14, 2.3, .14), wm); po.position.set(k * (w / 2 + .06), 1.15, .05); g.add(po); });
  const ga = new THREE.Mesh(new THREE.TorusGeometry(w / 2 + .06, .07, 6, 20, Math.PI), gm); ga.position.set(0, 2.3, .05); g.add(ga);
  // canopy
  const cy = Ht + 2.1, cz = -L - .45;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const po = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.1, 8), wm); po.position.set(a * (w / 2 - .05), Ht + 1.05, cz + b * .38); g.add(po); });
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w + .1, .12, 1.0), wm); cap.position.set(0, cy, cz); g.add(cap);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(.5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), gm); dm.scale.set(1, 1.25, 1); dm.position.set(0, cy + .06, cz); g.add(dm);
  const fin = new THREE.Mesh(new THREE.ConeGeometry(.05, .35, 8), gm); fin.position.set(0, cy + .8, cz); g.add(fin);
  g.userData = { top: [0, Ht, cz], height: Ht };
  return g;
}
// forestTrees: green broadleaf forest (Caspian / Mazandaran hills) as two InstancedMeshes (trunks + clustered round crowns), with per-tree
// colour variation; sits on the terrain function y(x, z) if given. clear: [[x, z, r]] kept free.
export function forestTrees({ n = 900, w = 600, d = 600, seed = 63, clear = [], y = null, hMin = 7, hMax = 16, cols = ['#2f5a2a', '#3d6e30', '#24481f', '#4a7a36', '#36602a'] } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const pos = [];
  while (pos.length < n) { const x = (r() - .5) * w, z = (r() - .5) * d; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) { if (r() < .02) pos.push(null); continue; } pos.push([x, z]); }
  const P = pos.filter(Boolean);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(.18, .32, 1, 6).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: '#3a2a1c', roughness: 1 }), P.length);
  const crownGeo = mergeGeometries([0, 1, 2].map(k => new THREE.IcosahedronGeometry(1, 1).translate(Math.cos(k * 2.1) * .55, k * .35, Math.sin(k * 2.1) * .55)));
  const crown = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .9, flatShading: true }), P.length);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), C = new THREE.Color();
  P.forEach(([x, z], i) => { const h = lerp(hMin, hMax, r()), y0 = y ? y(x, z) : 0; Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r() * 6.3);
    M.compose(V.set(x, y0, z), Q, S.set(1, h * .55, 1)); trunk.setMatrixAt(i, M);
    const cw = h * (.28 + r() * .1); M.compose(V.set(x, y0 + h * .55 + cw * .4, z), Q, S.set(cw, cw * (1.05 + r() * .3), cw)); crown.setMatrixAt(i, M);
    C.set(cols[Math.floor(r() * cols.length)]).multiplyScalar(.85 + r() * .3); crown.setColorAt(i, C); });
  g.add(trunk, crown); g.userData.count = P.length; return g;
}
// hill: a rounded rocky hill (lathe profile + noise) for a hilltop shrine, e.g. Jabal al-Jawshan above Aleppo. userData.top = summit y.
export function hill({ r = 90, h = 32, seed = 63, color = '#8a7458', flat = .22 } = {}) {
  const geo = new THREE.CircleGeometry(r * 1.25, 96, 0, Math.PI * 2); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
  // re-mesh as a dense grid instead (CircleGeometry has no inner rings): use a plane grid clipped by radius
  const gg = new THREE.PlaneGeometry(r * 2.6, r * 2.6, 120, 120); gg.rotateX(-Math.PI / 2); const q = gg.attributes.position;
  for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); const d = Math.hypot(x, z) / r;
    let y = d < flat ? 1 : d < 1.15 ? Math.pow(Math.cos(clamp((d - flat) / (1.15 - flat)) * Math.PI / 2), 1.6) : 0; y *= h;
    y += (fbm(x * .03 + seed, z * .03) - .5) * h * .18 * clamp(1.2 - d) + (d < flat ? 0 : (fbm(x * .12, z * .12 + seed) - .5) * 1.6 * clamp(1.15 - d));
    q.setY(i, Math.max(0, y)); }
  gg.computeVertexNormals(); geo.dispose();
  const m = new THREE.Mesh(gg, new THREE.MeshStandardMaterial({ color, roughness: .97, flatShading: true }));
  const g = new THREE.Group(); g.add(m); g.userData.top = h; return g;
}

// ---------- ep64 (al-Tabrisi, Majma' al-Bayan): cairoMinaret, volumeRow ----------
// cairoMinaret: original model in the manner of Cairo's Mamluk minarets: square stone base with a moulded cornice, an octagonal middle storey on a
// balcony, a round upper storey on a second balcony, an open pavilion of eight slim columns round a lamp, and a bulb top with a finial.
// Origin at the base centre; userData.height; userData.lamp (emissive material, set emissiveIntensity to dim it by day).
export function cairoMinaret({ h = 40, r = 2.4, stone = '#dcc9a4', seed = 64, lampCol = '#ffcf7a' } = {}) {
  const g = new THREE.Group(); const sm = new THREE.MeshStandardMaterial({ color: stone, roughness: .86 }); const dk = new THREE.MeshStandardMaterial({ color: new THREE.Color(stone).multiplyScalar(.72), roughness: .9 });
  const lm = new THREE.MeshStandardMaterial({ color: '#3a2a10', emissive: lampCol, emissiveIntensity: 1.4 });
  const add = (geo, m, y) => { const o = new THREE.Mesh(geo, m); o.position.y = y; g.add(o); return o; };
  add(new THREE.BoxGeometry(r * 2.2, h * .38, r * 2.2), sm, h * .19);
  for (const k of [.12, .26]) add(new THREE.BoxGeometry(r * 2.24, h * .012, r * 2.24), dk, h * k);   // string courses
  [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2; const w = add(new THREE.BoxGeometry(r * .5, h * .07, .1), dk, h * .3); w.position.x = Math.sin(a) * r * 1.11; w.position.z = Math.cos(a) * r * 1.11; w.rotation.y = a; });  // window slots
  for (let k = 0; k < 3; k++) add(new THREE.BoxGeometry(r * (2.3 + k * .12), h * .012, r * (2.3 + k * .12)), dk, h * (.382 + k * .012));   // stepped cornice
  add(new THREE.CylinderGeometry(r * 1.42, r * 1.3, h * .02, 8), dk, h * .412);   // balcony 1
  add(new THREE.TorusGeometry(r * 1.4, r * .04, 4, 8), dk, h * .43).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(r * .92, r * 1.0, h * .25, 8), sm, h * .42 + h * .125);
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; const n = add(new THREE.BoxGeometry(r * .32, h * .09, .08), dk, h * .56); n.position.x = Math.sin(a) * r * .95; n.position.z = Math.cos(a) * r * .95; n.rotation.y = a; }
  add(new THREE.CylinderGeometry(r * 1.2, r * .95, h * .03, 16), dk, h * .675);   // balcony 2 (corbelled)
  add(new THREE.TorusGeometry(r * 1.18, r * .035, 4, 24), dk, h * .695).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(r * .68, r * .74, h * .13, 16), sm, h * .69 + h * .065);
  add(new THREE.CylinderGeometry(r * .9, r * .72, h * .015, 16), dk, h * .825);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const c = add(new THREE.CylinderGeometry(r * .05, r * .05, h * .075, 6), sm, h * .87); c.position.x = Math.sin(a) * r * .6; c.position.z = Math.cos(a) * r * .6; }
  add(new THREE.CylinderGeometry(r * .32, r * .32, h * .06, 12), lm, h * .87);
  add(new THREE.CylinderGeometry(r * .78, r * .78, h * .012, 16), dk, h * .91);
  add(new THREE.LatheGeometry(onionProfile(r * .62, h * .085, 1.18), 24), sm, h * .915);
  add(new THREE.CylinderGeometry(r * .03, r * .03, h * .05, 6), dk, h * 1.02);
  add(new THREE.SphereGeometry(r * .07, 10, 8), MAT.gold(), h * 1.045);
  g.userData.height = h * 1.06; g.userData.lamp = lm; return g;
}
// volumeRow: n bound volumes standing upright side by side along x (a multi-volume work on a shelf or table): leather covers, cream page blocks,
// gilt bands and a gilt title panel on each spine (spines face +z). userData.grow(u) slides them in one by one from above (u 0..1, u = 1 all in place);
// userData.glow(v) lights the gilt. Origin at the row's bottom centre.
export function volumeRow({ n = 10, th = .13, bh = .5, bd = .36, cover = '#5a1e14', seed = 64, gap = .006 } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const vols = [];
  const pm = new THREE.MeshStandardMaterial({ color: '#efe2c0', roughness: .9 });
  const gm = new THREE.MeshStandardMaterial({ color: '#e2b04f', metalness: .9, roughness: .3, emissive: '#ffb347', emissiveIntensity: 0 });
  const W = n * (th + gap);
  for (let i = 0; i < n; i++) { const v = new THREE.Group(); const c = new THREE.Color(cover).multiplyScalar(.85 + r() * .3);
    const cm = new THREE.MeshStandardMaterial({ color: c, roughness: .6 });
    const cv = new THREE.Mesh(new THREE.BoxGeometry(th, bh, bd), cm); cv.position.y = bh / 2; v.add(cv);
    const pg = new THREE.Mesh(new THREE.BoxGeometry(th * .86, bh * .94, bd * .98), pm); pg.position.set(0, bh / 2, -.012); v.add(pg);
    [.12, .2, .8, .88].forEach(k => { const b = new THREE.Mesh(new THREE.BoxGeometry(th * 1.02, bh * .018, .01), gm); b.position.set(0, bh * k, bd / 2 + .004); v.add(b); });
    const tp = new THREE.Mesh(new THREE.BoxGeometry(th * .7, bh * .22, .01), gm); tp.position.set(0, bh * .55, bd / 2 + .004); v.add(tp);
    v.userData.x = -W / 2 + (i + .5) * (th + gap); g.add(v); vols.push(v); }
  g.userData.grow = u => { const k = clamp(u) * n; vols.forEach((v, i) => { const q = clamp(k - i); v.visible = q > 0; const d = (1 - easeOut(q)) * bh * 2.2;
    v.position.set(v.userData.x, d, 0); v.rotation.z = (1 - easeOut(q)) * .3; }); };
  g.userData.glow = v => { gm.emissiveIntensity = clamp(v) * 1.6; };
  g.userData.width = W; g.userData.grow(1); return g;
}

// ---------- added ep65 (Samarra: the shrine's builders — Hamdanid first building, the 1905 gold dome, al-Nasir's inscription in the sardab) ----------
// gildDome: a plain (brick/tile) shell laid over a gold dome with the SAME r/h/drumH/onion, clipped by a horizontal plane; userData.gild(u) moves the
// plane from the shell's base (u 0: fully plain) to above its top (u 1: all gold shows) — "the dome is covered in gold from the bottom up".
// Needs the renderer's localClippingEnabled = true (the page sets ST.R.localClippingEnabled). Place it at the gold dome's own position.
// userData.edge is a thin glowing ring that rides the gilding line (k(v) its strength).
export function gildDome({ r = 12, h = 18, drumH = 11.4, onion = 1.06, mat = null } = {}) {
  const g = new THREE.Group(); const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const m = mat || new THREE.MeshStandardMaterial({ map: brickTex({ base: '#b08a5e', mortar: '#7a5a3a', repeat: [14, 6] }), roughness: .95 });
  m.clippingPlanes = [plane]; m.side = THREE.DoubleSide;
  const prof = onionProfile(r * 1.012, h * 1.004, onion);
  const shell = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), m); shell.position.y = drumH; g.add(shell);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 64), new THREE.MeshBasicMaterial({ color: '#ffe6a0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = Math.PI / 2; g.add(ring);
  const radAt = y => { let best = prof[0].x, d = 1e9; prof.forEach(p => { const dd = Math.abs(p.y - y); if (dd < d) { d = dd; best = p.x; } }); return best; };
  g.userData.gild = u => { u = clamp(u); const y = lerp(-.5, h * 1.02, u); g.updateMatrixWorld(); const wy = new THREE.Vector3(0, drumH + y, 0).applyMatrix4(g.matrixWorld).y;
    plane.constant = -wy; shell.visible = u < 1; ring.visible = u > 0 && u < .99; const rr = radAt(y) * 1.01; ring.scale.set(rr, rr, rr * 3); ring.position.y = drumH + y; };
  g.userData.k = v => { ring.material.opacity = clamp(v); };
  g.userData.gild(0); return g;
}
// earlyShrine: an original model of an early (4th-century AH style) brick shrine over a grave: a square brick hall with blind arches on each face and an
// arched door on the front (+z), a plain brick dome on a low octagon-ish drum, a parapet. Origin at the base centre. userData.grow(u) raises it out
// of the ground course by course (u 0..1: walls, then drum, then dome), with a dust ring; userData.door (glow plane), domeTop.
export function earlyShrine({ s = 14, seed = 65, col = '#b8936a' } = {}) {
  const g = new THREE.Group(); const bm = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#8a6a48', repeat: [4, 2] }), roughness: .95 });
  const hh = s * .62; const walls = new THREE.Group(); g.add(walls);
  const body = new THREE.Mesh(new THREE.BoxGeometry(s, hh, s), bm); body.position.y = hh / 2; walls.add(body);
  [0, 1, 2, 3].forEach(k => { const a = archWall({ w: s * .9, h: hh * .9, aw: s * .2, ah: hh * .62, depth: .5, mat: bm }); const ry = k * Math.PI / 2;
    a.position.set(Math.sin(ry) * (s / 2 + .2), 0, Math.cos(ry) * (s / 2 + .2)); a.rotation.y = ry; walls.add(a); });
  const door = new THREE.Mesh(new THREE.PlaneGeometry(s * .2, hh * .55), new THREE.MeshBasicMaterial({ color: '#2a1a0c' })); door.position.set(0, hh * .28, s / 2 + .46); walls.add(door);
  const par = new THREE.Mesh(new THREE.BoxGeometry(s + .6, .7, s + .6), bm); par.position.y = hh + .35; walls.add(par);
  const top = new THREE.Group(); top.position.y = hh + .7; g.add(top);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(s * .36, s * .4, s * .18, 8), bm); drum.position.y = s * .09; top.add(drum);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(s * .36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), bm); dm.position.y = s * .18; dm.scale.y = 1.15; top.add(dm);
  const fin = new THREE.Mesh(new THREE.ConeGeometry(s * .03, s * .14, 8), bm); fin.position.y = s * .18 + s * .36 * 1.15 + s * .06; top.add(fin);
  const dust = particles({ n: 260, box: [s * 1.6, 3, s * 1.6], center: [0, 0, 0], color: '#e8cfa4', size: 7, speed: .5, seed, opacity: .0 }); g.add(dust);
  g.userData.grow = u => { u = clamp(u); const kw = easeOut(clamp(u / .55)), kt = easeOut(clamp((u - .5) / .5));
    walls.scale.y = Math.max(.001, kw); walls.visible = kw > .001; top.scale.setScalar(Math.max(.001, kt)); top.visible = kt > .001;
    dust.material.uniforms && dust.material.uniforms.opacity && (dust.material.uniforms.opacity.value = .6 * Math.sin(Math.PI * clamp(u)) ); };
  g.userData.door = door; g.userData.domeTop = hh + .7 + s * .18 + s * .36 * 1.15; g.userData.grow(1); return g;
}
// sardab: an original vaulted cellar reached by steps — stone floor, barrel-vault ceiling, blind arches along both walls, a broad flight of steps coming
// down from +z, and a back wall (at z = -d/2) with a framed panel for an inscription. Origin at floor centre. userData.back (z of the back wall face),
// lamps (lantern groups on the side walls). Keep the camera inside x ±w/2, y < h.
export function sardab({ w = 6, d = 12, h = 4.2, seed = 65 } = {}) {
  const g = new THREE.Group(); const sm = stoneMat('#a89272'); const r = rng(seed);
  const fl = tiledFloor({ w, d, base: '#8a7458', line: '#5a4632', accent: '#3a2a1a', rep: 4 }); fl.position.y = .01; g.add(fl);
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, d, 32, 1, true, Math.PI / 2, Math.PI), stoneMat('#a89272')); vault.rotation.x = Math.PI / 2;
  vault.position.y = h - w / 2 + .01; vault.material.side = THREE.DoubleSide; g.add(vault);
  const wallH = h - w / 2 + .02;
  [-1, 1].forEach(k => { const a = arcade({ n: Math.max(2, Math.round(d / 3)), w: d / Math.max(2, Math.round(d / 3)), h: wallH + .4, aw: 1.4, ah: Math.min(wallH * .85, 2.2), depth: .4, mat: sm });
    a.rotation.y = k * Math.PI / 2; a.position.set(-k * (w / 2 - .2), 0, 0); g.add(a); });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h + .2), sm); back.position.set(0, (h + .2) / 2, -d / 2); g.add(back);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w * .62, 1.5, .12), new THREE.MeshStandardMaterial({ color: '#6a5236', roughness: .8 })); frame.position.set(0, 1.9, -d / 2 + .06); g.add(frame);
  const steps = new THREE.Group(); for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(w * .7, .22 * (9 - i), .42), sm); st.position.set(0, .11 * (9 - i), d / 2 - .21 - i * .42); steps.add(st); } g.add(steps);
  const lamps = []; [-1, 1].forEach(k => [-.3, .2].forEach(f => { const l = lantern({ intensity: 6, dist: 7, size: .22, seed: 70 + lamps.length }); l.position.set(k * (w / 2 - .6), 2.5, f * d); g.add(l); lamps.push(l); }));
  g.add(particles({ n: 240, box: [w * .9, h * .9, d * .9], center: [0, h * .45, 0], color: '#ffe6b8', size: 1.1, speed: .12, opacity: .5, seed }));
  g.userData = { back: -d / 2, lamps, frameY: 1.9 }; return g;
}

// ---------- ep66 (Hisham ibn al-Hakam: the debate in the mosque of Basra): squareMinaret, seatedRing, ancientScroll ----------
// an early Iraqi square minaret (original): a tapering square brick/stone tower in three stages with string courses, a small arched balcony
// lantern and a short domed cap. userData.lamp (emissive material of the lantern openings: dim by day), userData.top. Origin = ground centre.
export function squareMinaret({ h = 30, w = 4.2, col = '#c8a87c', seed = 66 } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#8a6a48', repeat: [2, 6] }), roughness: .9 });
  const trim = new THREE.MeshStandardMaterial({ color: '#e2cfa8', roughness: .8 }); let y = 0; const st = [[.5, 1], [.32, .82], [.18, .66]];
  st.forEach(([f, k]) => { const sh = h * f, ww = w * k; const b = new THREE.Mesh(new THREE.BoxGeometry(ww, sh, ww), m); b.position.y = y + sh / 2; g.add(b);
    const c = new THREE.Mesh(new THREE.BoxGeometry(ww * 1.12, .35, ww * 1.12), trim); c.position.y = y + sh - .1; g.add(c);
    for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2; const n = new THREE.Mesh(new THREE.PlaneGeometry(ww * .22, sh * .28), new THREE.MeshStandardMaterial({ color: '#2a1c10', roughness: 1 }));
      n.position.set(Math.sin(a) * (ww / 2 + .01), y + sh * .6, Math.cos(a) * (ww / 2 + .01)); n.rotation.y = a; g.add(n); }
    y += sh; });
  const lw = w * .5, lh = h * .09; const lampM = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffcf7a', emissiveIntensity: 1, roughness: .8 });
  const core = new THREE.Mesh(new THREE.BoxGeometry(lw * .8, lh, lw * .8), lampM); core.position.y = y + lh / 2; g.add(core);
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.28, lh, .28), trim); p.position.set(a * lw / 2, y + lh / 2, b * lw / 2); g.add(p); });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(lw * 1.2, .3, lw * 1.2), trim); roof.position.y = y + lh + .15; g.add(roof);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(lw * .45, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m); cap.position.y = y + lh + .3; g.add(cap);
  g.userData.lamp = lampM; g.userData.top = y + lh + .3 + lw * .45; return g;
}
// a teaching circle (halqa): rows of seated featureless figures round a centre, as ONE InstancedMesh, all facing the centre.
// gap = [angle, width] leaves an opening (e.g. towards a kursi or the camera); r0 = first row radius, rows, dr = row spacing.
// userData.update(t) gives a slight sway; userData.count(u) shows a fraction (grow the gathering). Origin = centre on the floor.
export function seatedRing({ n = 60, r0 = 4, rows = 3, dr = 1.1, h = 1.72, seed = 66, gap = null, mat = null } = {}) {
  const prof = [[0, 0], [.36, 0], [.33, .25], [.26, .45], [.22, .52], [.12, .56], [0, .57]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const geo = mergeGeometries([new THREE.LatheGeometry(prof, 10).toNonIndexed(), new THREE.SphereGeometry(h * .085, 8, 6).translate(0, h * .64, 0).toNonIndexed(),
    new THREE.SphereGeometry(h * .095, 8, 6, 0, Math.PI * 2, 0, Math.PI * .55).translate(0, h * .67, 0).toNonIndexed()]);
  const im = new THREE.InstancedMesh(geo, mat || MAT.dark(), n); const r = rng(seed); const P = [];
  const per = Math.ceil(n / rows);
  for (let i = 0; i < n; i++) { const row = Math.floor(i / per), k = i % per; const rr = r0 + row * dr; let a = (k + (row % 2) * .5) / per * Math.PI * 2 + (r() - .5) * .05;
    if (gap) { const [ga, gw] = gap; a = ga + gw / 2 + (k + (row % 2) * .5) / per * (Math.PI * 2 - gw); }
    P.push({ x: Math.sin(a) * rr, z: Math.cos(a) * rr, ry: a + Math.PI, s: .92 + r() * .16, ph: r() * 6.3 }); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), E = new THREE.Euler();
  const set = t => { P.forEach((p, i) => { E.set(Math.sin(t * 1.1 + p.ph) * .03, p.ry, 0); Q.setFromEuler(E); V.set(p.x, 0, p.z); S.setScalar(p.s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  set(0); im.frustumCulled = false; im.userData.update = set; im.userData.count = u => { im.count = Math.max(0, Math.round(n * clamp(u))); }; return im;
}
// an ancient scroll (sahifa): a parchment sheet hanging between two wooden rollers with knobs, abstract script (NOT real text).
// userData.unroll(u) opens it from the top roller down (0 = rolled up), userData.reveal(u) lights the script gold. Origin = top roller centre; the sheet hangs along -y.
export function ancientScroll({ w = 1.2, h = 1.8, seed = 66, parchment = '#ecdcb4' } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const script = (col, bg) => canvasTex(384, 576, (c, W, H) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); const r0 = rng(seed + 5); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(110,80,30,${r0() * .07})`; c.fillRect(r0() * W, r0() * H, 3 + r0() * 12, 3 + r0() * 12); }
      c.strokeStyle = 'rgba(140,90,30,.7)'; c.lineWidth = 4; c.strokeRect(22, 22, W - 44, H - 44); }
    const rr = rng(seed + 9); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round';
    for (let row = 0; row < 12; row++) { const y = 64 + row * 41; for (let x = W - 48; x > 48;) { const k = rr(); c.lineWidth = 3 + rr() * 2;
      if (k < .45) { c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x - 2, y - 9 - rr() * 6); c.stroke(); x -= 9 + rr() * 8; }
      else if (k < .82) { const l = 18 + rr() * 36; c.beginPath(); c.moveTo(x, y + 6); c.bezierCurveTo(x - l * .2, y + 16, x - l * .8, y + 16, x - l, y + 3); c.stroke(); x -= l * .8; }
      else { c.beginPath(); c.arc(x - 4, y - 5, 3, 0, 7); c.fill(); x -= 9; } } } });
  const pageT = script('rgba(48,30,12,.9)', parchment), glowT = script('#ffd36a', null);
  const sheet = new THREE.Group(); g.add(sheet);
  const pm = new THREE.MeshStandardMaterial({ map: pageT, roughness: .9, side: THREE.DoubleSide });
  const geo = new THREE.PlaneGeometry(w, h, 1, 12); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getY(i) / h + .5) * Math.PI * 3) * .03); geo.computeVertexNormals(); geo.translate(0, -h / 2, 0);
  const pg = new THREE.Mesh(geo, pm); sheet.add(pg);
  const gm = new THREE.MeshBasicMaterial({ map: glowT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: new THREE.Color(1.1, .82, .4), opacity: 0 });
  const gl = new THREE.Mesh(geo, gm); gl.position.z = .006; sheet.add(gl);
  const wm = new THREE.MeshStandardMaterial({ color: '#5a3418', roughness: .6 }); const km = MAT.gold();
  const roller = () => { const q = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, w + .24, 12), wm); c.rotation.z = Math.PI / 2; q.add(c);
    [-1, 1].forEach(k => { const kn = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8), km); kn.position.x = k * (w / 2 + .14); q.add(kn); }); return q; };
  const top = roller(); g.add(top); const bot = roller(); bot.scale.setScalar(1.25); g.add(bot);
  g.userData.unroll = u => { u = clamp(u); sheet.scale.y = Math.max(.001, u); bot.position.y = -h * u; };
  g.userData.reveal = u => { gm.opacity = clamp(u); };
  g.userData.unroll(1); return g;
}


// ---------- added ep67 (al-Muhaqqiq al-Hilli: the qibla question) ----------
// kaaba: a plain black cube with a gold band and a gold door — the qibla as a direction marker, seen from far away (no figures).
// Origin = ground centre; s = side length. userData.top (y of the roof).
export function kaaba({ s = 1, h = 1.15 } = {}) {
  const g = new THREE.Group();
  const cloth = new THREE.MeshStandardMaterial({ color: '#0d0c0e', roughness: .55, metalness: .1 });
  const gold = new THREE.MeshStandardMaterial({ color: '#e2b04f', metalness: .9, roughness: .3, emissive: '#ffb347', emissiveIntensity: .35 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(s, h * s, s * .86), cloth); body.position.y = h * s / 2; g.add(body);
  const band = new THREE.Mesh(new THREE.BoxGeometry(s * 1.004, h * s * .07, s * .866), gold); band.position.y = h * s * .74; g.add(band);
  const door = new THREE.Mesh(new THREE.BoxGeometry(s * .18, h * s * .32, .01), gold); door.position.set(s * .2, h * s * .42, s * .432); g.add(door);
  const base = new THREE.Mesh(new THREE.BoxGeometry(s * 1.06, s * .05, s * .92), new THREE.MeshStandardMaterial({ color: '#d8ccb4', roughness: .8 })); base.position.y = s * .025; g.add(base);
  g.userData.top = h * s; return g;
}
// haramZone: the sacred precinct as a wide soft golden region on the ground around a centre point — for "the qibla of one far away is the Haram".
// The region reaches further to the -x side (left of a viewer facing -z) by kL. userData.k(v) fades it in (0..1), userData.ring = outline.
// Origin = the centre (the Ka'ba's position); r = radius on the +x side.
export function haramZone({ r = 200, kL = 1.8, color = '255,214,130', seed = 67 } = {}) {
  const g = new THREE.Group(); const W = r * (1 + kL), D = r * 1.5;
  const tex = canvasTex(512, 256, (c, w, h) => { const fx = w * kL / (1 + kL) - w / 2, rx = w * .48, ry = h * .46; c.save(); c.translate(w / 2, h / 2); c.scale(1, ry / rx);
    const gr = c.createRadialGradient(fx, 0, 4, 0, 0, rx); gr.addColorStop(0, `rgba(${color},1)`); gr.addColorStop(.3, `rgba(${color},.6)`); gr.addColorStop(.75, `rgba(${color},.18)`); gr.addColorStop(1, `rgba(${color},0)`);
    c.fillStyle = gr; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore(); }, { srgb: true });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(-(W / 2 - r), .5, 0); m.renderOrder = 2; g.add(m);
  // dashed outline of the precinct (an ellipse offset to -x)
  const pts = []; const cxo = -(r * kL - r) / 2, rx = (r + r * kL) / 2, rz = D * .38;
  for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(cxo + Math.cos(a) * rx, .8, Math.sin(a) * rz)); }
  const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: '#ffe2a0', dashSize: r * .06, gapSize: r * .04, transparent: true, opacity: 0, depthTest: false }));
  ring.renderOrder = 3;
  ring.computeLineDistances(); g.add(ring);
  const pil = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,236,190,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  pil.scale.set(r * .35, r * .7, 1); pil.position.y = r * .2; g.add(pil);
  g.userData.ring = ring; g.userData.k = v => { v = clamp(v); m.material.opacity = .85 * v; ring.material.opacity = .9 * v; pil.material.opacity = .55 * v; };
  return g;
}

// ---------- ep68 (Allama al-Hilli at the Ilkhan's court) ----------
// mintCoin: one large struck coin (original design, NOT a copy of any real coin): gold disc with a raised rim, beaded border, two rings of
// abstract pseudo-script round a central cartouche of abstract script. Faces ±z (both sides the same). userData.reveal(u) lights the script
// gold (emissive) and a glint; userData.spin(a) sets its rotation about y. Use with coins() raining behind it: "coins struck in the names of...".
export function mintCoin({ r = 1, th = .1, seed = 68 } = {}) {
  const R = rng(seed);
  const face = canvasTex(1024, 1024, (c, W, H) => {
    const cx = W / 2, cy = H / 2; const gr = c.createRadialGradient(cx, cy, 40, cx, cy, W / 2); gr.addColorStop(0, '#f2cc6a'); gr.addColorStop(1, '#b8862e'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(90,60,10,${R() * .12})`; c.fillRect(R() * W, R() * H, 2 + R() * 3, 2 + R() * 3); }
    c.strokeStyle = '#7a5410'; c.lineWidth = 14; c.beginPath(); c.arc(cx, cy, W * .47, 0, 7); c.stroke();
    for (let k = 0; k < 90; k++) { const a = k / 90 * Math.PI * 2; c.fillStyle = '#8a6418'; c.beginPath(); c.arc(cx + Math.cos(a) * W * .44, cy + Math.sin(a) * W * .44, 7, 0, 7); c.fill(); }
    [.4, .29, .2].forEach(f => { c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, W * f, 0, 7); c.stroke(); });
    const glyphRing = (r0, n, sz) => { for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; c.save(); c.translate(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.rotate(a + Math.PI / 2);
      c.strokeStyle = '#6a4608'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); const w = sz * (.6 + R() * .8); c.moveTo(-w / 2, 0); c.quadraticCurveTo(0, sz * (R() - .5) * .8, w / 2, 0);
      if (R() < .5) { c.moveTo(-w * .2, 0); c.lineTo(-w * .2, -sz * (.4 + R() * .5)); } if (R() < .35) { c.moveTo(w * .3, -sz * .1); c.arc(w * .3, -sz * .25, sz * .12, 0, 7); } c.stroke(); c.restore(); } };
    glyphRing(W * .345, 34, 46); glyphRing(W * .245, 22, 40);
    for (let row = -2; row <= 2; row++) { const y = cy + row * 36; const half = Math.sqrt(Math.max(0, (W * .17) ** 2 - (row * 36) ** 2)); let x = cx - half + 10;
      while (x < cx + half - 20) { const w = 18 + R() * 40; c.strokeStyle = '#6a4608'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y + (R() - .5) * 18, x + w, y);
        if (R() < .45) { c.moveTo(x + w * .8, y); c.lineTo(x + w * .8, y - 22 - R() * 14); } c.stroke(); x += w + 10; } }
  });
  const emis = canvasTex(1024, 1024, (c, W, H) => { c.drawImage(face.image, 0, 0); const d = c.getImageData(0, 0, W, H); const p = d.data;
    for (let i = 0; i < p.length; i += 4) { const dark = p[i] < 140 ? 1 : 0; p[i] = 255 * dark; p[i + 1] = 200 * dark; p[i + 2] = 90 * dark; } c.putImageData(d, 0, 0); });
  const fm = new THREE.MeshStandardMaterial({ map: face, metalness: .85, roughness: .32, emissive: '#ffffff', emissiveMap: emis, emissiveIntensity: 0, bumpMap: face, bumpScale: 2 });
  const sm = new THREE.MeshStandardMaterial({ color: '#c99a40', metalness: 1, roughness: .3, emissive: '#3a2400', emissiveIntensity: .3 });
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const edge = new THREE.Mesh(new THREE.CylinderGeometry(r, r, th, 96, 1, true), sm); edge.rotation.x = Math.PI / 2; body.add(edge);
  [1, -1].forEach(s => { const f = new THREE.Mesh(new THREE.CircleGeometry(r, 96), fm); f.position.z = s * th / 2; if (s < 0) f.rotation.y = Math.PI; body.add(f);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r * .985, th * .28, 10, 96), sm); rim.position.z = s * th / 2; body.add(rim); });
  const glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,246,214,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  glint.scale.set(r * .9, r * .9, 1); glint.position.set(r * .45, r * .45, th); g.add(glint);
  g.userData.reveal = u => { u = clamp(u); fm.emissiveIntensity = .9 * u; glint.material.opacity = .8 * u; };
  g.userData.spin = a => { body.rotation.y = a; };
  return g;
}
// tugStandard: a steppe-style standard (original): tall pole, gilt finial with a crescent-and-trident form, a ring of hanging dark horsehair
// tassels below it and a small cloth pennant; userData.update(t) sways the tassels. Courts and camps of the Ilkhans (generic, no symbols).
export function tugStandard({ h = 7, col = '#1a1410', pennant = '#5a1418', seed = 68 } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, h, 8), MAT.wood()); pole.position.y = h / 2; g.add(pole);
  const gold = MAT.gold(); const ball = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 10), gold); ball.position.y = h + .1; g.add(ball);
  const tri = new THREE.Group(); tri.position.y = h + .2; g.add(tri);
  [-1, 0, 1].forEach(k => { const p = new THREE.Mesh(new THREE.ConeGeometry(.06, k ? .45 : .7, 6), gold); p.position.set(k * .18, k ? .22 : .35, 0); tri.add(p); });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(.5, .05, .05), gold); tri.add(bar);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.2, .04, 6, 16), gold); ring.rotation.x = Math.PI / 2; ring.position.y = h - .2; g.add(ring);
  const hm = new THREE.MeshStandardMaterial({ color: col, roughness: 1 }); const tass = [];
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; const len = 1.2 + R() * .5; const t = new THREE.Mesh(new THREE.ConeGeometry(.08, len, 5).translate(0, -len / 2, 0), hm);
    const piv = new THREE.Group(); piv.position.set(Math.cos(a) * .2, h - .2, Math.sin(a) * .2); piv.add(t); g.add(piv); tass.push({ piv, a, ph: R() * 6 }); }
  const pg = new THREE.PlaneGeometry(.9, .45, 8, 2).translate(.45, 0, 0); const base = pg.attributes.position.array.slice();
  const pen = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: pennant, roughness: .9, side: THREE.DoubleSide })); pen.position.y = h - 1.9; g.add(pen);
  g.userData.update = t => { tass.forEach(o => { o.piv.rotation.set(Math.sin(t * 1.7 + o.ph) * .08 + Math.sin(o.a) * .12, 0, Math.cos(o.a) * -.12 + Math.cos(t * 1.3 + o.ph) * .06); });
    const a = pg.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const x = base[i]; a[i + 2] = Math.sin(x * 5 - t * 5) * .08 * x; } pg.attributes.position.needsUpdate = true; };
  return g;
}

// ---------- ep69 (Samarra: the 2006 bombing of the golden dome and its rebuilding) ----------
// shatterDome: a gold onion dome shell (same r/h/onion profile as dome()/askariShrine) cut into nA x nB curved pieces + finial, so it can BREAK:
// userData.fall(u) (u 0..1 over ~3 s of action) throws every piece outward and down with spin and lands it on groundAt(x, z) (local y), with a
// dust cloud (smoke) and a rubble mound; fall(0) = intact. Put it at askariShrine's dome position and hide that dome's shell + finial
// (hideShell(dm) below). Building damage only — never people. userData.dust (smoke), rubble, k(v) dims the gold glints.
export function shatterDome({ r = 12, h = 18, drumH = 11.4, onion = 1.06, nA = 14, nB = 5, seed = 69, groundAt = () => -1, mat = null } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const gold = mat || MAT.gold(); const prof = onionProfile(r, h, onion); const per = Math.floor(prof.length / nB);
  const pieces = [];
  for (let b = 0; b < nB; b++) { const seg = prof.slice(b * per, b === nB - 1 ? prof.length : (b + 1) * per + 1); if (seg.length < 2) continue;
    for (let a = 0; a < nA; a++) { const p0 = a / nA * Math.PI * 2, pl = Math.PI * 2 / nA;
      const geo = new THREE.LatheGeometry(seg, 6, p0, pl); geo.computeBoundingBox(); const c = new THREE.Vector3(); geo.boundingBox.getCenter(c); geo.translate(-c.x, -c.y, -c.z);
      const m = new THREE.Mesh(geo, gold); m.position.set(c.x, c.y + drumH, c.z); g.add(m);
      const dir = new THREE.Vector3(c.x, 0, c.z).normalize(); const hy = (c.y) / h;
      pieces.push({ m, p0: m.position.clone(), dir, vOut: 3 + R() * 7, vUp: 2 + R() * 6 * hy, spin: new THREE.Vector3((R() - .5) * 6, (R() - .5) * 4, (R() - .5) * 6), d: (1 - hy) * .12 + R() * .18 }); } }
  const fin = new THREE.Group(); { const y0 = drumH + h; [[.12, 0], [.08, .1], [.06, .19]].forEach(([s, dy]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r * s, 16, 12), gold); b.position.y = r * dy + r * s * .5; fin.add(b); });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(r * .015, r * .015, r * .5, 6), gold); rod.position.y = r * .45; fin.add(rod); fin.position.y = y0; g.add(fin);
    pieces.push({ m: fin, p0: fin.position.clone(), dir: new THREE.Vector3(.6, 0, .8), vOut: 4, vUp: 7, spin: new THREE.Vector3(2, 1, 3), d: .05 }); }
  // rubble mound (broken brick + gold flecks), grows as pieces land
  const rb = new THREE.Group(); const bm = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#a07a52', mortar: '#6a4a30', repeat: [2, 1] }), roughness: 1 });
  for (let i = 0; i < 90; i++) { const s = .6 + R() * 1.8; const blk = new THREE.Mesh(new THREE.BoxGeometry(s, s * .6, s * .8), i % 6 ? bm : gold); const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * r * 1.05;
    blk.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr); blk.rotation.set(R() * 3, R() * 3, R() * 3); blk.userData.y = groundAt(blk.position.x, blk.position.z) + s * .25 + (1 - rr / (r * 1.05)) * 2.2; rb.add(blk); }
  g.add(rb);
  const dust = smoke({ n: 220, w: r * 2.2, h: h * 2.2, size: 900, seed: seed + 3, color: '#c9ab84', opacity: .55 }); dust.position.y = drumH * .6; g.add(dust);
  const flash = new THREE.PointLight('#ffd8a0', 0, r * 10, 1.4); flash.position.y = drumH + h * .4; g.add(flash);
  g.userData.fall = u => { const T = clamp(u) * 3;
    pieces.forEach(o => { const tt = Math.max(0, T - o.d); const p = o.m.position; const gy = groundAt(o.p0.x + o.dir.x * o.vOut * tt, o.p0.z + o.dir.z * o.vOut * tt);
      p.set(o.p0.x + o.dir.x * o.vOut * tt, o.p0.y + o.vUp * tt - 9.8 * tt * tt, o.p0.z + o.dir.z * o.vOut * tt); if (p.y < gy) p.y = gy;
      o.m.rotation.set(o.spin.x * tt, o.spin.y * tt, o.spin.z * tt); o.m.visible = !(tt > 2.2 && p.y <= gy + .01) || T < 2.8; });
    const kr = easeOut(clamp((T - .4) / 2)); rb.children.forEach(bk => { bk.position.y = lerp(bk.userData.y - 3, bk.userData.y, kr); }); rb.visible = kr > .01;
    dust.userData.k(Math.sin(Math.PI * clamp((T - .05) / 3.4)) * 1.0 + (T >= 3 ? .35 : 0)); flash.intensity = T > 0 && T < .6 ? 40 * (1 - T / .6) : 0; };
  g.userData.dust = dust; g.userData.rubble = rb; g.userData.fall(0); return g;
}
// hideShell(dm): hide a dome()'s onion shell + finial (keep the drum) so shatterDome / gildDome can stand in for it.
export function hideShell(dm) { dm.children.forEach(c => { if ((c.geometry && c.geometry.type === 'LatheGeometry') || (c.isGroup)) c.visible = false; }); }
// domeBand: a ring inscription band round a dome's lower shell (abstract pseudo-script in gold on deep lapis, NOT real text), built from
// 72 curved panels so userData.reveal(u) lights it round the dome panel by panel (RTL, from the front); y = band centre above the drum base.
export function domeBand({ r = 12.6, h = 2.4, seed = 69, base = '#0b2a5c', glow = 1.3 } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const N = 72;
  const tex = canvasTex(2048, 128, (c, W, H) => { c.fillStyle = base; c.fillRect(0, 0, W, H); c.strokeStyle = '#d9a640'; c.lineWidth = 8; c.strokeRect(4, 4, W - 8, H - 8);
    c.strokeStyle = '#ffd36a'; c.fillStyle = '#ffd36a'; c.lineCap = 'round';
    for (let x = 30; x < W - 30;) { const k = R(); c.lineWidth = 6 + R() * 4;
      if (k < .45) { c.beginPath(); c.moveTo(x, H * .82); c.lineTo(x + 4, H * (.16 + R() * .1)); c.stroke(); x += 16 + R() * 14; }
      else if (k < .75) { const l = 40 + R() * 70; c.beginPath(); c.moveTo(x, H * .55); c.bezierCurveTo(x + l * .2, H * .95, x + l * .8, H * .95, x + l, H * (.5 + R() * .2)); c.stroke(); x += l * .7; }
      else { c.beginPath(); c.arc(x + 8, H * (.3 + R() * .4), 5 + R() * 3, 0, 7); c.fill(); x += 16; } } });
  tex.wrapS = THREE.RepeatWrapping;
  const panels = [];
  for (let i = 0; i < N; i++) { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(1 / N, 1); t.offset.set(i / N, 0);
    const m = new THREE.MeshStandardMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0, roughness: .4, metalness: .2, side: THREE.DoubleSide });
    const geo = new THREE.CylinderGeometry(r, r, h, 2, 1, true, Math.PI / 2 - (i + 1) / N * Math.PI * 2, Math.PI * 2 / N); const p = new THREE.Mesh(geo, m); g.add(p); panels.push(p); }
  g.userData.reveal = u => { u = clamp(u); panels.forEach((p, i) => { const k = clamp(u * N - i); p.visible = k > 0; p.material.emissiveIntensity = glow * k * (1 + .6 * Math.exp(-(u * N - i) * .6)); }); };
  g.userData.reveal(0); return g;
}
// starCluster: a small bright cluster of seven stars (an original Pleiades-like pattern — "al-Thurayya") with soft halos; userData.k(v), update(t) twinkles.
export function starCluster({ s = 40, seed = 69, col = 'rgba(220,235,255,1)' } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const P = [[0, 0], [.9, .25], [1.6, -.15], [.55, -.75], [-.6, -.45], [-.25, .8], [1.25, .85]];
  const st = P.map(([x, y], i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(col, 'rgba(160,190,255,0)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    const sc = s * (i === 0 ? .55 : .3 + R() * .2); sp.scale.setScalar(sc); sp.position.set(x * s, y * s, 0); g.add(sp); return { sp, ph: R() * 6, sc }; });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(150,180,255,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.setScalar(s * 4.5); halo.position.set(s * .5, 0, -1); g.add(halo);
  let K = 0; g.userData.k = v => { K = clamp(v); }; g.userData.update = t => { st.forEach(o => { o.sp.material.opacity = K * (.8 + .2 * Math.sin(t * 3 + o.ph)); }); halo.material.opacity = .22 * K; };
  return g;
}
// dustToStars: n motes that start as a low dust cloud round `from` (spread fr) and fly up along curved paths to the star positions round `to`
// (spread tr); userData.set(u) 0..1 moves them (dust colour → star white, small → bright). The image of «أرادوها ثرى فأصبحت ثريا».
export function dustToStars({ n = 500, from = [0, 4, 0], fr = 30, to = [0, 300, -400], tr = 60, seed = 69, size = 9 } = {}) {
  const R = rng(seed); const A = [], B = [], C = [], ph = [];
  for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * fr; A.push([from[0] + Math.cos(a) * rr, from[1] + R() * 6, from[2] + Math.sin(a) * rr]);
    const b = R() * Math.PI * 2, r2 = Math.pow(R(), 1.8) * tr; B.push([to[0] + Math.cos(b) * r2, to[1] + Math.sin(b) * r2 * .7, to[2] + (R() - .5) * 20]);
    C.push([lerp(A[i][0], B[i][0], .4) + (R() - .5) * fr * 2, lerp(A[i][1], B[i][1], .55), lerp(A[i][2], B[i][2], .4) + (R() - .5) * fr * 2]); ph.push(R() * .35); }
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3); const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size, map: glowTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: false, fog: false });
  const p = new THREE.Points(geo, m); p.frustumCulled = false; const c0 = new THREE.Color('#d8b080'), c1 = new THREE.Color('#e8f0ff'), c = new THREE.Color();
  p.userData.set = u => { for (let i = 0; i < n; i++) { const k = ease(clamp((u - ph[i]) / .65)); const q = 1 - k;
      for (let j = 0; j < 3; j++) pos[i * 3 + j] = q * q * A[i][j] + 2 * q * k * C[i][j] + k * k * B[i][j];
      c.copy(c0).lerp(c1, k).multiplyScalar(.45 + .75 * k); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; m.opacity = clamp(u * 6); p.visible = u > .001; };
  p.userData.set(0); return p;
}

// ---------- ep70 (Najaf: the hidden grave, the hunt and the first dome): quadruped (gazelle / hound / horse), horseRider, falcon, clayDome ----------
// quadruped: stylised, featureless animal built from primitives; head towards -z, origin at the ground under the body centre.
// userData.run(ph, amp) animates a bounding gallop (amp 0 = standing), userData.h = shoulder height. Original modelling only.
function quadruped({ h = 1, col = '#b98a52', len = .9, girth = .2, neck = [.18, .42], neckR = .06, head = [.07, .075, .17], horns = false, ears = 'up', tail = 'short', legR = .035, belly = null } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, roughness: .9 });
  const torso = new THREE.Group(); torso.position.y = h * 1.0; g.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); body.scale.set(h * girth * .8, h * girth, h * len * .5); torso.add(body);
  if (belly) { const bm = new THREE.MeshStandardMaterial({ color: belly, roughness: .9 }); const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), bm); b.scale.set(h * girth * .74, h * girth * .7, h * len * .44); b.position.y = -h * girth * .32; torso.add(b); }
  const nk = new THREE.Group(); nk.position.set(0, h * girth * .5, -h * len * .42); torso.add(nk);
  const nc = new THREE.CatmullRomCurve3([new THREE.Vector3(0, -h * .05, h * .04), new THREE.Vector3(0, h * neck[1] * .5, -h * neck[0] * .45), new THREE.Vector3(0, h * neck[1], -h * neck[0])]);
  nk.add(new THREE.Mesh(new THREE.TubeGeometry(nc, 12, h * neckR, 8, false), m));
  const hd = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), m); hd.scale.set(h * head[0], h * head[1], h * head[2]); hd.position.set(0, h * neck[1] + h * .02, -h * neck[0] - h * head[2] * .55); hd.rotation.x = .35; nk.add(hd);
  if (horns) [-1, 1].forEach(s => { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(s * h * .03, 0, 0), new THREE.Vector3(s * h * .045, h * .14, h * .06), new THREE.Vector3(s * h * .03, h * .3, h * .07), new THREE.Vector3(s * h * .05, h * .38, -h * .02)]);
    const hn = new THREE.Mesh(new THREE.TubeGeometry(c, 12, h * .012, 5, false), new THREE.MeshStandardMaterial({ color: '#2a1e14', roughness: .6 })); hn.position.set(0, h * neck[1] + h * .07, -h * neck[0] - h * .05); nk.add(hn); });
  [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(h * .025, h * (ears === 'up' ? .09 : .06), 6), m); e.position.set(s * h * .045, h * neck[1] + h * .08, -h * neck[0] + h * .01);
    e.rotation.z = s * (ears === 'up' ? -.4 : -1.3); nk.add(e); });
  const tl = new THREE.Group(); tl.position.set(0, h * girth * .3, h * len * .48); torso.add(tl);
  if (tail === 'long') { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -h * .12, h * .14), new THREE.Vector3(0, -h * .05, h * .32), new THREE.Vector3(0, h * .08, h * .4)]); tl.add(new THREE.Mesh(new THREE.TubeGeometry(c, 10, h * .015, 5, false), m)); }
  else if (tail === 'horse') { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -h * .15, h * .12), new THREE.Vector3(0, -h * .45, h * .16)]); tl.add(new THREE.Mesh(new THREE.TubeGeometry(c, 10, h * .05, 6, false), new THREE.MeshStandardMaterial({ color: '#140c08', roughness: 1 }))); }
  else { const t2 = new THREE.Mesh(new THREE.ConeGeometry(h * .025, h * .1, 6), m); t2.rotation.x = 2.4; tl.add(t2); }
  const legs = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], i) => { const lg = new THREE.Group(); lg.position.set(sx * h * girth * .55, h * .92, sz * h * len * .36);
    lg.add(new THREE.Mesh(new THREE.CylinderGeometry(h * legR * 1.5, h * legR, h * .48, 7).translate(0, -h * .24, 0), m));
    const lo = new THREE.Group(); lo.position.y = -h * .46; lo.add(new THREE.Mesh(new THREE.CylinderGeometry(h * legR * .9, h * legR * .7, h * .46, 6).translate(0, -h * .23, 0), m)); lg.add(lo); g.add(lg); legs.push({ lg, lo, front: sz < 0, s: sx }); });
  g.userData.h = h;
  g.userData.run = (ph, amp = 1) => { legs.forEach(L => { const p = ph + (L.front ? 0 : Math.PI * .9) + L.s * .25; const a = Math.sin(p);
      L.lg.rotation.x = (L.front ? -a : a) * .75 * amp; L.lo.rotation.x = (L.front ? Math.max(0, Math.cos(p)) * -.9 : Math.max(0, -Math.cos(p)) * .9) * amp; });
    torso.rotation.x = Math.sin(ph) * .12 * amp; torso.position.y = h * 1.0 + Math.abs(Math.sin(ph)) * h * .1 * amp; nk.rotation.x = Math.cos(ph) * .1 * amp; };
  g.userData.run(0, 0); return g;
}
export function gazelle({ h = .9, col = '#c08f55' } = {}) { return quadruped({ h, col, len: .95, girth: .19, neck: [.12, .45], neckR: .05, head: [.06, .065, .15], horns: true, ears: 'up', tail: 'short', legR: .028, belly: '#efe2c8' }); }
export function hound({ h = .72, col = '#3a2e24' } = {}) { return quadruped({ h, col, len: 1.05, girth: .17, neck: [.2, .32], neckR: .055, head: [.055, .06, .2], ears: 'flop', tail: 'long', legR: .03 }); }
// horseRider: a horse (quadruped) with a featureless dark rider seated on it; userData.run(ph, amp); userData.rider.
export function horseRider({ h = 1.5, col = '#3b2618', rider = true } = {}) {
  const g = quadruped({ h, col, len: 1.1, girth: .24, neck: [.3, .55], neckR: .1, head: [.08, .1, .26], ears: 'up', tail: 'horse', legR: .05 });
  const mane = new THREE.Mesh(new THREE.BoxGeometry(h * .04, h * .45, h * .2), new THREE.MeshStandardMaterial({ color: '#140c08', roughness: 1 })); mane.position.set(0, h * 1.35, -h * .62); mane.rotation.x = -.6; g.add(mane);
  if (rider) { const r = silhouette({ pose: 'stand', h: 1.7 }); r.scale.set(1, .62, 1); r.position.set(0, h * 1.12, 0); g.add(r); g.userData.rider = r;
    const cloak = new THREE.Mesh(new THREE.ConeGeometry(.55, 1.1, 12, 1, true), MAT.dark()); cloak.position.set(0, h * 1.12 + .75, .05); g.add(cloak); }
  const run0 = g.userData.run; g.userData.run = (ph, amp = 1) => { run0(ph, amp); if (g.userData.rider) g.userData.rider.position.y = h * 1.12 + Math.abs(Math.sin(ph)) * h * .1 * amp; };
  return g;
}
// falcon: small dark bird with flapping wings; userData.flap(ph, amp); head towards -z.
export function falcon({ span = 1.1, col = '#2a2018' } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, roughness: .8, side: THREE.DoubleSide });
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), m); b.scale.set(span * .07, span * .07, span * .22); g.add(b);
  const hd = new THREE.Mesh(new THREE.SphereGeometry(span * .06, 10, 8), m); hd.position.set(0, span * .02, -span * .22); g.add(hd);
  const tail = new THREE.Mesh(new THREE.CircleGeometry(span * .14, 8, -Math.PI * .7, Math.PI * .4), m); tail.rotation.x = -Math.PI / 2; tail.position.z = span * .14; g.add(tail);
  const ws = new THREE.Shape(); ws.moveTo(0, -span * .1); ws.lineTo(span * .5, -span * .02); ws.lineTo(span * .42, span * .1); ws.lineTo(0, span * .12); ws.closePath();
  const wings = [-1, 1].map(s => { const p = new THREE.Group(); const w = new THREE.Mesh(new THREE.ShapeGeometry(ws), m); w.rotation.x = -Math.PI / 2; w.scale.x = s; p.add(w); g.add(p); return p; });
  g.userData.flap = (ph, amp = 1) => { wings.forEach((p, i) => { p.rotation.z = (i ? 1 : -1) * Math.sin(ph) * .7 * amp; }); };
  return g;
}
// clayDome: the first small domed building over a grave as the narration describes it — a plain mud-brick square room with an arched door,
// a low drum and a dome of RED CLAY, a GREEN glazed JAR set on its top. userData.grow(u) raises it course by course (walls, then dome, then jar),
// glow(u) lights the doorway from within. Origin = ground centre. userData.top = y of the jar's top.
export function clayDome({ r = 3, seed = 70 } = {}) {
  const g = new THREE.Group(); const clay = new THREE.MeshStandardMaterial({ color: '#a8583c', roughness: .95 }), wall = new THREE.MeshStandardMaterial({ color: '#b98c62', roughness: .95 });
  const W = r * 2.3, Hw = r * 1.25;
  const walls = new THREE.Mesh(new THREE.BoxGeometry(W, Hw, W), wall); walls.position.y = Hw / 2;
  const dm = new THREE.MeshStandardMaterial({ color: '#1a0e06', emissive: '#ffc070', emissiveIntensity: 0 });
  const door = new THREE.Group(); const dw = r * .7, dh = r * .9;
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(dw, dh), dm); dr.position.y = dh / 2; door.add(dr);
  const arch = new THREE.Mesh(new THREE.CircleGeometry(dw / 2, 16, 0, Math.PI), dm); arch.position.y = dh; door.add(arch); door.position.z = W / 2 + .02;
  const wallG = new THREE.Group(); wallG.add(walls, door); g.add(wallG);
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(W * 1.04, r * .12, W * 1.04), clay); parapet.position.y = Hw + r * .06; wallG.add(parapet);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(r * .92, r * .95, r * .35, 32), clay); drum.position.y = Hw + r * .3;
  const prof = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI / 2; prof.push(new THREE.Vector2(Math.cos(a) * r * .92, Math.sin(a) * r * 1.05 + Math.pow(i / 24, 6) * r * .18)); }
  const shell = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), clay); shell.position.y = Hw + r * .47;
  const domeG = new THREE.Group(); domeG.add(drum, shell); g.add(domeG);
  const jp = [[0, 0], [.16, 0], [.26, .12], [.3, .3], [.24, .5], [.12, .62], [.1, .72], [.15, .78], [0, .78]].map(([x, y]) => new THREE.Vector2(x * r * .9, y * r * .9));
  const jm = new THREE.MeshStandardMaterial({ color: '#2f8a52', roughness: .25, metalness: .1, emissive: '#0a3a1a', emissiveIntensity: .3 });
  const jar = new THREE.Mesh(new THREE.LatheGeometry(jp, 24), jm); const jy = Hw + r * .47 + r * 1.23 - r * .05; jar.position.y = jy; g.add(jar);
  const L = new THREE.PointLight('#ffc878', 0, r * 6, 1.6); L.position.set(0, dh * .6, W / 2 + r * .6); g.add(L);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,220,150,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.setScalar(r * 2.2); halo.position.set(0, dh * .55, W / 2 + .3); g.add(halo);
  const dust = particles({ n: 160, box: [W * 1.6, r * 3, W * 1.6], center: [0, r * 1.5, 0], color: '#e8c89a', size: 3, speed: .5, seed, opacity: 0 }); g.add(dust);
  g.userData.top = jy + r * .7;
  g.userData.grow = u => { const a = clamp(u / .5), b = clamp((u - .5) / .35), c = clamp((u - .85) / .15);
    wallG.scale.set(1, Math.max(.001, easeOut(a)), 1); wallG.visible = a > 0; domeG.visible = b > 0; domeG.scale.set(1, 1, 1);
    domeG.position.y = -(1 - easeOut(b)) * (r * 1.6); domeG.scale.y = Math.max(.001, easeOut(b)); jar.visible = c > 0; jar.scale.setScalar(Math.max(.001, easeOut(c)));
    dust.material.uniforms.opacity.value = .7 * Math.sin(clamp(u) * Math.PI); };
  g.userData.glow = u => { const k = clamp(u); dm.emissiveIntensity = .9 * k; L.intensity = 6 * k; halo.material.opacity = .3 * k; };
  g.userData.grow(1); g.userData.glow(0); return g;
}

// ---------- added ep71 (Sayyid Ibn Tawus: the day of taklif kept like an Eid) ----------
// lanternGarland: a festive string of small glass lanterns hung on a sagging cord between two points (Eid / celebration decoration).
// userData.set(a, b, sag) hangs it; light(u) lights the lanterns one by one from end a to end b (u 0..1); sway(t) swings them gently.
// No point light per lantern (cheap): pass light:true to add one soft light at the middle of the string.
export function lanternGarland({ n = 14, size = .16, colors = ['#ffb347', '#ffd46a', '#ff8a5a', '#9fe0a0', '#ffe8a0'], seed = 71, light = false } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#3a2a18' })); g.add(line);
  const metal = new THREE.MeshStandardMaterial({ color: '#3a2812', metalness: .7, roughness: .45 });
  const items = Array.from({ length: n }, (_, i) => { const c = colors[Math.floor(R() * colors.length)];
    const gm = new THREE.MeshStandardMaterial({ color: '#000', emissive: c, emissiveIntensity: 0 }); const it = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(size, 10, 8).scale(1, 1.35, 1), gm); it.add(body);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(size * .75, size * .7, 6), metal); cap.position.y = size * 1.55; it.add(cap);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,220,150,1)'), color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.setScalar(size * 5.5); it.add(halo);
    g.add(it); return { it, gm, halo, ph: R() * 6.28 }; });
  const L = light ? new THREE.PointLight('#ffc878', 0, 14, 1.6) : null; if (L) g.add(L);
  let A = new THREE.Vector3(), B = new THREE.Vector3(1, 0, 0), S = 1, U = 1;
  const at = s => { const p = A.clone().lerp(B, s); p.y -= S * 4 * s * (1 - s); return p; };
  g.userData.set = (a, b, sag = 1) => { A.set(...a); B.set(...b); S = sag; const pts = Array.from({ length: 33 }, (_, i) => at(i / 32)); line.geometry.setFromPoints(pts);
    items.forEach((o, i) => { const p = at((i + .5) / n); o.it.position.set(p.x, p.y - size * 2.2, p.z); }); if (L) L.position.copy(at(.5)).add(new THREE.Vector3(0, -.6, 0)); };
  g.userData.light = u => { U = clamp(u); items.forEach((o, i) => { const k = clamp((U * (n + 2) - i) / 2); o.gm.emissiveIntensity = 2.6 * k; o.halo.material.opacity = .55 * k; }); if (L) L.intensity = 8 * U; };
  g.userData.update = t => items.forEach(o => { o.it.rotation.z = Math.sin(t * 1.3 + o.ph) * .08; const f = .9 + .1 * Math.sin(t * 7 + o.ph); o.halo.material.opacity = Math.min(o.halo.material.opacity, .55) * (U > 0 ? f / .95 : 1); });
  g.userData.set([0, 0, 0], [6, 0, 0], 1); g.userData.light(1); return g;
}
// coinStacks: n stacks of `per` gold coins standing in a row (or arc), e.g. 15 x 10 = 150 dinars. userData.grow(u) drops the coins in stack by stack
// (u 0..1, a coin falls from above and settles); userData.count(u) = how many coins have landed (for an on-screen counter). Origin at the row's centre on the ground.
export function coinStacks({ n = 15, per = 10, r = .16, gap = .4, arc = 0, seed = 71 } = {}) {
  const th = r * .2, N = n * per; const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, th, 24), MAT.gold(), N); const R = rng(seed);
  const base = Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * gap; return [x, -arc * x * x]; });   // arc > 0 bends the row towards -z at its ends
  const J = Array.from({ length: N }, () => [(R() - .5) * r * .12, (R() - .5) * r * .12, R() * 6.28]);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S1 = new THREE.Vector3(1, 1, 1), V = new THREE.Vector3();
  let C = 0;
  im.userData.grow = u => { const f = clamp(u) * N; C = Math.min(N, Math.floor(f)); for (let k = 0; k < N; k++) { const s = Math.floor(k / per), j = k % per; const [bx, bz] = base[s];
      const land = clamp(f - k); const y = th / 2 + j * th * 1.02 + (1 - easeOut(clamp(land * 1.6))) * 1.2;
      E.set((1 - land) * 1.2, J[k][2], 0); Q.setFromEuler(E); V.set(bx + J[k][0], y, bz + J[k][1]); M.compose(V, Q, land > 0 ? S1 : new THREE.Vector3(.0001, .0001, .0001)); im.setMatrixAt(k, M); }
    im.instanceMatrix.needsUpdate = true; };
  im.userData.count = u => Math.min(N, Math.floor(clamp(u) * N)); im.userData.n = N; im.frustumCulled = false; im.userData.grow(1); return im;
}
// monthRing: twelve small crescents in a ring (the twelve months of the year: "month by month"); each a sprite with its own phase.
// userData.light(u) lights them one by one round the ring (u 0..1); spin(a) turns the ring. Lay it flat (rotation.x = -PI/2) over a book or stand it up.
export function monthRing({ r = 1.6, size = .32, n = 12, color = '#fff2c8' } = {}) {
  const g = new THREE.Group(); const ring = new THREE.Group(); g.add(ring);
  const mats = Array.from({ length: n }, (_, i) => { const ph = .12 + .5 * Math.sin(i / n * Math.PI);
    const tex = canvasTex(128, 128, (c, w, h) => { const R = w * .36, cx = w / 2, cy = h / 2; c.clearRect(0, 0, w, h); c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
      c.fillStyle = color; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(cx + R * 2 * ph, cy - R * .05, R * 1.02, 0, 7); c.fill(); c.restore(); });
    const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: .12 }); const s = new THREE.Sprite(m); s.scale.setScalar(size);
    const a = i / n * Math.PI * 2; s.position.set(Math.sin(a) * r, 0, Math.cos(a) * r); ring.add(s);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,225,160,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); h.scale.setScalar(size * 2.6); h.position.copy(s.position); ring.add(h);
    return { m, h }; });
  const band = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 6, 96), new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: .25, blending: THREE.AdditiveBlending, depthWrite: false })); band.rotation.x = Math.PI / 2; ring.add(band);
  g.userData.light = u => mats.forEach((o, i) => { const k = clamp(clamp(u) * (n + 1) - i); o.m.opacity = .12 + .88 * k; o.h.material.opacity = .45 * k * (1 - .5 * clamp(clamp(u) * (n + 1) - i - 1)); });
  g.userData.spin = a => { ring.rotation.y = a; }; g.userData.light(0); return g;
}

// ---------- added ep72 (Khwaja Nasir al-Din al-Tusi: the falling basin and the Maragheh observatory) ----------
// copperBasin: a large hammered copper basin (tasht): lathe bowl with a rolled lip, three beaten rings and a dented surface. Origin at the
// centre of its base, opening up (+y). userData.glow(u) lights it gold (a remembered / foreseen basin).
export function copperBasin({ r = .9, h = .5, seed = 72 } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const m = new THREE.MeshStandardMaterial({ color: '#d07a3c', metalness: .92, roughness: .3, side: THREE.DoubleSide, emissive: '#7a3208', emissiveIntensity: .25 });
  const prof = [[0, 0], [.5, 0], [.62, .04], [.78, .3], [.9, .72], [.97, .96], [1.06, 1.0], [1.08, .95], [1.0, .9]].map(([x, y]) => new THREE.Vector2(x * r, y * h));
  const geo = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 56); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x); const k = 1 + (noise2(a * 6 + 20, y * 14 + seed) - .5) * .025; p.setX(i, x * k); p.setZ(i, z * k); }
  geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, m));
  const rm = new THREE.MeshStandardMaterial({ color: '#f0a860', metalness: 1, roughness: .22 });
  [[.84, .5], [.95, .84], [1.06, .99]].forEach(([k, y], i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * k * (i < 2 ? 1.01 : 1), r * (i < 2 ? .012 : .03), 8, 64), rm); t.rotation.x = Math.PI / 2; t.position.y = y * h; g.add(t); });
  [0, Math.PI].forEach(a => { const t = new THREE.Mesh(new THREE.TorusGeometry(r * .16, r * .025, 8, 20, Math.PI), rm); t.position.set(Math.cos(a) * r * 1.02, h * .78, Math.sin(a) * r * 1.02); t.rotation.set(0, -a + Math.PI / 2, 0); g.add(t); });
  g.userData.glow = u => { m.emissive.set(u > .01 ? '#ffb040' : '#7a3208'); m.emissiveIntensity = .25 + .6 * clamp(u); }; return g;
}
// crash: the burst of dust where something heavy lands: a flat expanding ring + a rising puff + grit thrown up. userData.set(u) with u 0..1 over ~2.5 s
// (hold u to freeze time). Origin = the point of impact on the ground.
export function crash({ r = 7, n = 260, color = '#d8b88a', seed = 72 } = {}) {
  const R = rng(seed), P = []; const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = R() * 6.283, ring = i < n * .62; P.push({ a, v: ring ? .72 + R() * .34 : R() * .5, up: ring ? .25 + R() * .5 : 1 + R() * 2.2, ph: R() }); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ map: glowTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), color, size: 2.2, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
  const pts = new THREE.Points(geo, m); pts.frustumCulled = false;
  const gr = new Float32Array(150 * 3), GP = Array.from({ length: 150 }, () => ({ a: R() * 6.283, v: 1 + R() * 4, up: 4 + R() * 5 })); const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(gr, 3));
  const gm = new THREE.PointsMaterial({ color: '#6a4a2a', size: .09, transparent: true, opacity: 0 }); const gp = new THREE.Points(gg, gm); gp.frustumCulled = false;
  const ringM = new THREE.MeshBasicMaterial({ color: '#ffe2b0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); const ring = new THREE.Mesh(new THREE.RingGeometry(.93, 1, 72), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = .06;
  const g = new THREE.Group(); g.add(pts, gp, ring);
  g.userData.set = u => { u = clamp(u); g.visible = u > 0; const e = 1 - Math.pow(1 - u, 2.6), ts = u * 2.5;
    P.forEach((p, i) => { pos[i * 3] = Math.cos(p.a) * r * p.v * e; pos[i * 3 + 1] = .3 + p.up * e * 1.1; pos[i * 3 + 2] = Math.sin(p.a) * r * p.v * e; }); geo.attributes.position.needsUpdate = true;
    m.size = .9 + 2.6 * e; m.opacity = .42 * clamp(u / .04) * Math.pow(1 - u, .8);
    GP.forEach((p, i) => { gr[i * 3] = Math.cos(p.a) * p.v * ts; gr[i * 3 + 1] = Math.max(.02, p.up * ts - 4.9 * ts * ts); gr[i * 3 + 2] = Math.sin(p.a) * p.v * ts; }); gg.attributes.position.needsUpdate = true; gm.opacity = clamp(u / .02) * clamp((1 - u) * 2);
    ring.scale.setScalar(Math.max(.01, r * 1.25 * e)); ringM.opacity = .5 * Math.pow(1 - clamp(u / .45), 1.5) * clamp(u / .01); };
  g.userData.set(0); return g;
}
// scatterCrowd: standing featureless figures round a point (0,0) as ONE InstancedMesh. userData.pose(t, s): s = seconds since the fright
// (s < 0 = calm, gentle sway). On the fright they jump, lean away and hurry outward; every third one cowers where it stands.
export function scatterCrowd({ n = 70, r0 = 2.6, r1 = 13, h = 1.72, seed = 72, clear = [], run = 4.5, pow = .75, mat = null } = {}) {
  const prof = [[0, 0], [.34, 0], [.3, .35], [.24, .62], [.22, .78], [.12, .84], [0, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const geo = mergeGeometries([new THREE.LatheGeometry(prof, 14).toNonIndexed(), new THREE.SphereGeometry(h * .078, 10, 8).translate(0, h * .92, 0).toNonIndexed(),
    new THREE.SphereGeometry(h * .09, 10, 8, 0, Math.PI * 2, 0, Math.PI * .55).translate(0, h * .95, 0).toNonIndexed()]);
  const im = new THREE.InstancedMesh(geo, mat || MAT.dark(), n); const R = rng(seed), P = [];
  for (let i = 0; i < n; i++) { let x = 0, z = 0; for (let k = 0; k < 30; k++) { const a = R() * 6.283, q = r0 + Math.pow(R(), pow) * (r1 - r0); x = Math.sin(a) * q; z = Math.cos(a) * q; if (!clear.some(c => c(x, z)) && !P.some(o => Math.hypot(o.x - x, o.z - z) < .75)) break; }
    const d = Math.hypot(x, z); P.push({ x, z, d, nx: x / d, nz: z / d, s: .9 + R() * .2, ph: R() * 6.3, cow: i % 3 === 0, v: .7 + R() * .6, bad: clear.some(c => c(x, z)) }); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), A = new THREE.Vector3();
  im.userData.pose = (t, s = -1) => { P.forEach((p, i) => { const lt = s - p.d * .018; let dx = Math.sin(t * 1.3 + p.ph) * .04, y = 0, lean = 0, sy = 1;
      if (lt > 0) { const j = clamp(lt / .5); y = Math.sin(j * Math.PI) * .34; lean = .42 * easeOut(lt / .22) * (p.cow ? 1 : Math.exp(-lt * .25)); const go = p.cow ? .5 * easeOut(lt / .6) : run * p.v * (1 - Math.exp(-lt * .75)); dx = go; if (p.cow) sy = 1 - .36 * easeOut((lt - .25) / .5); else y += Math.abs(Math.sin(lt * 9 + p.ph)) * .07 * Math.exp(-lt * .5); }
      else if (s < 0) dx = dx; V.set(p.x + p.nx * dx, y, p.z + p.nz * dx); A.set(p.nz, 0, -p.nx); Q.setFromAxisAngle(A, lean); S.set(p.s, p.s * sy, p.s); if (p.bad) S.setScalar(0); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  im.userData.pose(0, -1); im.frustumCulled = false; return im;
}
// stoneTower: an old round watch tower (rough stone courses, two string courses, slit windows, crenellated top platform). userData.top = platform y.
export function stoneTower({ h = 20, r = 3.4, col = '#c2a27a', seed = 72 } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#7a5f42', repeat: [9, 14] }), roughness: .94 }); const trim = new THREE.MeshStandardMaterial({ color: '#dcc49a', roughness: .85 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.22, h, 40), m); b.position.y = h / 2; g.add(b);
  [.38, .72, 1].forEach(k => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r * lerp(1.24, 1.08, k), r * lerp(1.2, 1.02, k), .45, 40), trim); c.position.y = h * k - .2; g.add(c); });
  const merl = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; merl.push(new THREE.BoxGeometry(r * .24, .85, .34).rotateY(a).translate(Math.sin(a) * r * .96, h + .42, Math.cos(a) * r * .96)); } g.add(new THREE.Mesh(mergeGeometries(merl), m));
  const deck = new THREE.Mesh(new THREE.CircleGeometry(r * .95, 40), new THREE.MeshStandardMaterial({ map: brickTex({ base: '#a98a64', mortar: '#6f5438', repeat: [3, 5] }), roughness: .96 })); deck.rotation.x = -Math.PI / 2; deck.position.y = h + .05; g.add(deck);
  const dk = new THREE.MeshStandardMaterial({ color: '#1c120a', roughness: 1 }); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = h * (.2 + (i % 3) * .26); const rr = lerp(r * 1.22, r, y / h); const s = new THREE.Mesh(new THREE.BoxGeometry(.34, 1.2, .2), dk); s.position.set(Math.sin(a) * rr, y, Math.cos(a) * rr); s.rotation.y = a; g.add(s); }
  g.userData.top = h; return g;
}
// royalPavilion: an open court pavilion for seated rulers: carpeted low platform, four gilt poles, a scalloped canopy, bolsters. Faces +z. userData.seatY.
export function royalPavilion({ w = 5.4, d = 3.6, h = 3.9, cloth = '#7a1a22', seed = 72 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold(); const wood = new THREE.MeshStandardMaterial({ color: '#4a2a18', roughness: .6 });
  const pl = new THREE.Mesh(new THREE.BoxGeometry(w, .6, d), wood); pl.position.y = .3; g.add(pl); const tr = new THREE.Mesh(new THREE.BoxGeometry(w + .08, .07, d + .08), gold); tr.position.y = .6; g.add(tr);
  const rg = rug({ w: w * .96, d: d * .94, seed, base: '#5a1418', field: '#8a2a20', border: '#1e2a4a' }); rg.position.y = .65; g.add(rg);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, h, 10), gold); p.position.set(a * w * .48, .6 + h / 2 - .3, b * d * .46); g.add(p); const bl = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), gold); bl.position.set(a * w * .48, h + .5, b * d * .46); g.add(bl); });
  const cm = new THREE.MeshStandardMaterial({ color: cloth, roughness: .85, side: THREE.DoubleSide }); const cg = new THREE.ConeGeometry(Math.hypot(w, d) * .53, 1.5, 4, 1, true).rotateY(Math.PI / 4); cg.scale(w / Math.hypot(w, d) * 1.42, 1, d / Math.hypot(w, d) * 1.42); const roof = new THREE.Mesh(cg, cm); roof.position.y = h + 1.05; g.add(roof);
  const sc = []; const N = 12; for (let i = 0; i < N; i++) for (const s of [-1, 1]) sc.push(new THREE.CircleGeometry(w / N * .56, 12, Math.PI, Math.PI).translate(-w / 2 + (i + .5) * w / N, h + .34, s * d * .5)); const val = new THREE.Mesh(mergeGeometries(sc), new THREE.MeshStandardMaterial({ color: '#d8a848', roughness: .7, side: THREE.DoubleSide })); g.add(val);
  const fin = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), gold); fin.position.y = h + 1.85; g.add(fin);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w * .96, h * .82), new THREE.MeshStandardMaterial({ color: '#c8742e', roughness: .95, side: THREE.DoubleSide })); back.position.set(0, .6 + h * .41, -d * .46); g.add(back);
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, 1.5, 14).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#1e4a5a', roughness: .8 })); b.position.set(s * 1.15, .86, -d * .32); g.add(b); });
  g.userData.seatY = .66; return g;
}
// armillary: an armillary sphere on a stand: meridian, horizon, equator, tilted ecliptic with graduations, polar axis and a small globe. userData.spin(a).
export function armillary({ r = 1, col = '#d9a24a' } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col, metalness: .95, roughness: .28, emissive: '#3a2000', emissiveIntensity: .4 }); const T = (R, t) => new THREE.TorusGeometry(R, t, 8, 72);
  const hor = new THREE.Mesh(T(r * 1.12, r * .035), m); hor.rotation.x = Math.PI / 2; const mer = new THREE.Mesh(T(r * 1.06, r * .03), m); const base = new THREE.Group(); base.position.y = r * 2.1; base.add(hor, mer); g.add(base);
  const ball = new THREE.Group(); const eq = new THREE.Mesh(T(r, r * .024), m); eq.rotation.x = Math.PI / 2; const ec = new THREE.Mesh(T(r, r * .04), m); ec.rotation.x = Math.PI / 2 + .41; const c1 = new THREE.Mesh(T(r, r * .02), m); const c2 = new THREE.Mesh(T(r, r * .02), m); c2.rotation.y = Math.PI / 2;
  [-.42, .42].forEach(k => { const tp = new THREE.Mesh(T(r * Math.cos(k), r * .016), m); tp.rotation.x = Math.PI / 2; tp.position.y = Math.sin(k) * r; ball.add(tp); });
  const tk = []; for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; tk.push(new THREE.BoxGeometry(r * .012, r * (i % 5 ? .05 : .1), r * .03).translate(0, r * 1.02, 0).rotateZ(a)); } const ticks = new THREE.Mesh(mergeGeometries(tk), m); ec.add(ticks);
  const ax = new THREE.Mesh(new THREE.CylinderGeometry(r * .016, r * .016, r * 2.2, 6), m); const gl = new THREE.Mesh(new THREE.SphereGeometry(r * .16, 20, 14), new THREE.MeshStandardMaterial({ color: '#2a6a8a', roughness: .5, metalness: .3, emissive: '#1a5a7a', emissiveIntensity: .5 }));
  ball.add(eq, ec, c1, c2, ax, gl); const tilt = new THREE.Group(); tilt.rotation.z = -.92; tilt.add(ball); base.add(tilt);
  const ped = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.6, 0], [.58, .08], [.2, .16], [.1, .4], [.16, .62], [.09, .84], [.12, .95], [0, .96]].map(([x, y]) => new THREE.Vector2(x * r, y * r * 1.06)), 24), m); g.add(ped);
  g.userData.spin = a => { ball.rotation.y = a; }; return g;
}
// muralQuadrant: a quarter-circle measuring arc of copper set against a wall of masonry, with degree marks and a sighting arm. The arc stands in the
// x-y plane (facing +z), centre of the arc at (0, r). userData.aim(u) sweeps the arm 0..90 degrees.
export function muralQuadrant({ r = 6, wall = true } = {}) {
  const g = new THREE.Group(); const cu = new THREE.MeshStandardMaterial({ color: '#d98a4a', metalness: .95, roughness: .28, emissive: '#4a2000', emissiveIntensity: .4 }); const st = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c8ac84', mortar: '#8a6c4c', repeat: [3, 2] }), roughness: .92 });
  if (wall) { const w = new THREE.Mesh(new THREE.BoxGeometry(r * 1.25, r * 1.12, .9), st); w.position.set(r * .5, r * .56, -.6); g.add(w); }
  const arc = new THREE.Mesh(new THREE.RingGeometry(r * .9, r, 72, 1, -Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#d98a4a', metalness: .9, roughness: .32, side: THREE.DoubleSide, emissive: '#4a2000', emissiveIntensity: .4 })); arc.position.set(0, r, 0); g.add(arc);
  const tk = []; for (let i = 0; i <= 90; i += 2) { const a = -Math.PI / 2 + i / 90 * Math.PI / 2; const l = i % 10 ? .035 : .075; tk.push(new THREE.BoxGeometry(r * l, r * .006, .06).translate(r * (.9 - l / 2 + .04), 0, .04).rotateZ(a)); } const tm = new THREE.Mesh(mergeGeometries(tk), new THREE.MeshStandardMaterial({ color: '#2a1608', roughness: .7 })); tm.position.y = r; g.add(tm);
  const arm = new THREE.Group(); arm.position.set(0, r, .12); const bar = new THREE.Mesh(new THREE.BoxGeometry(r * 1.02, r * .02, .06).translate(r * .5, 0, 0), cu); arm.add(bar); [.12, .86].forEach(k => { const s = new THREE.Mesh(new THREE.BoxGeometry(.06, r * .07, .16), cu); s.position.x = r * k; arm.add(s); }); g.add(arm);
  g.userData.aim = u => { arm.rotation.z = -Math.PI / 2 + clamp(u) * Math.PI / 2; }; g.userData.aim(.4); return g;
}
// observatory: original model of a hilltop observatory in the spirit of the excavated plan of Maragheh (central round tower, round instrument platforms,
// a library building beside it, an enclosure wall) — NOT a reconstruction of its unknown elevation. The dome has an open slit with the copper arc of the
// great quadrant and a warm light inside. userData: glow(u), turn(a) (armillaries + sighting arms), grow(u) (rises from the ground), tower height H.
export function observatory({ r = 10, h = 15, seed = 72 } = {}) {
  const g = new THREE.Group(); const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c09468', mortar: '#8a6444', repeat: [14, 6] }), roughness: .9 }); const trim = MAT.tile({ base: '#14707e', line: '#f1e6c8', accent: '#d9a640', repeat: [26, 1] });
  const body = new THREE.Group(); g.add(body); const add = (o, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); body.add(o); return o; };
  add(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.18, r * 1.24, .9, 56), brick), 0, .45); add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.03, h, 56), brick), 0, .9 + h / 2);
  const warm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffb85a', emissiveIntensity: 1.2 }); const winM = new THREE.MeshStandardMaterial({ color: '#7a5636', roughness: 1 });
  const ash = archShape(r * .42, h * .42, r * .3, h * .36); const N = 14;
  for (let lv = 0; lv < 2; lv++) for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2; const y = 1.1 + lv * h * .46; const f = new THREE.Mesh(new THREE.ExtrudeGeometry(ash, { depth: .35, bevelEnabled: false }), brick); f.position.set(Math.sin(a) * r * 1.0, y, Math.cos(a) * r * 1.0); f.rotation.y = a; body.add(f);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(r * .3, h * .34), (i + lv) % 3 ? winM : warm); p.position.set(Math.sin(a) * r * 1.012, y + h * .17, Math.cos(a) * r * 1.012); p.rotation.y = a; body.add(p); }
  const bd = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.035, r * 1.035, h * .085, 56, 1, true), trim); add(bd, 0, .9 + h * .955); const cor = new THREE.Mesh(new THREE.TorusGeometry(r * 1.04, .22, 8, 56), MAT.gold()); cor.rotation.x = Math.PI / 2; add(cor, 0, .9 + h);
  const slit = .62; const dm = new THREE.Mesh(new THREE.SphereGeometry(r * .97, 56, 26, slit / 2 + Math.PI / 2, Math.PI * 2 - slit, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1a7f8c', line: '#d8ecdf', accent: '#d9a640', repeat: [20, 7] }), roughness: .4, metalness: .12, side: THREE.DoubleSide })); dm.scale.y = .86; dm.userData.ghostGeo = new THREE.SphereGeometry(r * .97, 22, 6, slit / 2 + Math.PI / 2, Math.PI * 2 - slit, 0, Math.PI / 2); add(dm, 0, .9 + h);
  const q = muralQuadrant({ r: r * .95, wall: false }); q.rotation.y = -Math.PI / 2; add(q, 0, .9 + h - r * .22, -r * .12);
  const inner = new THREE.Mesh(new THREE.SphereGeometry(r * .5, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffc46a', transparent: true, opacity: .55 })); add(inner, 0, .9 + h + r * .1);
  const L = new THREE.PointLight('#ffbf6a', 0, 60, 1.5); L.position.set(0, .9 + h + r * .3, r * .7); g.add(L);
  // round platforms with instruments
  const arms = [], quads = [q]; const pm = new THREE.MeshStandardMaterial({ color: '#c9ae86', roughness: .9 });
  [[-19, 11, 'a'], [19, 12, 'q'], [-21, -9, 'q'], [20, -11, 'a'], [0, 23, 'a']].forEach(([x, z, k], i) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.9, .8, 32), pm); p.position.set(x, .4, z); body.add(p);
    if (k === 'a') { const a = armillary({ r: 1.5 }); a.position.set(x, .8, z); body.add(a); arms.push(a); } else { const u = muralQuadrant({ r: 3.6 }); u.position.set(x - 1.8, .8, z); u.rotation.y = x > 0 ? -.4 : .4; body.add(u); quads.push(u); } });
  // library building: long low hall with three small domes
  const lb = new THREE.Mesh(new THREE.BoxGeometry(20, 5, 9), brick); lb.position.set(-6, 2.5, -24); body.add(lb); [-6, 0, 6].forEach(x => { const d = dome({ r: 2.5, h: 3.2, drumH: 1, mat: MAT.tile({ base: '#1a7f8c', repeat: [8, 4] }), windows: 6, ribs: 0, finial: false }); d.position.set(-6 + x, 5, -24); body.add(d); });
  const lamps = []; [[-12, 20], [12, 20], [26, 0], [-26, 2]].forEach(([x, z], i) => { const l = lantern({ intensity: 14, dist: 18, size: .4, seed: seed + i }); l.position.set(x, 2.6, z); body.add(l); lamps.push(l); });
  g.userData.H = .9 + h + r * .85; g.userData.glow = u => { warm.emissiveIntensity = 1.5 * clamp(u); inner.material.opacity = .55 * clamp(u); L.intensity = 70 * clamp(u); };
  g.userData.turn = a => { arms.forEach((o, i) => o.userData.spin(a * (i % 2 ? -1 : 1))); quads.forEach((o, i) => o.userData.aim(.45 + .3 * Math.sin(a * .7 + i))); };
  g.userData.grow = u => { const e = easeOut(u); body.scale.set(1, Math.max(.002, e), 1); body.visible = u > 0; }; g.userData.glow(1); return g;
}
// wireGhost: a drawing in light of any model (its feature edges as thin additive gold lines) — a plan in someone's mind. Same place/scale as the source
// object (call after positioning it; the source can stay out of the scene). userData.reveal(u) draws it from the ground up (needs
// renderer.localClippingEnabled), k(v) strength. Instanced parts and lights are skipped.
export function wireGhost(src, { color = '#ffd27a', angle = 28, y0 = 0, y1 = 30, opacity = .75 } = {}) {
  src.updateMatrixWorld(true); const g = new THREE.Group(); const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), y0);
  const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, clippingPlanes: [plane] });
  src.traverse(o => { if (!o.isMesh || o.isInstancedMesh) return; const e = new THREE.LineSegments(new THREE.EdgesGeometry(o.userData.ghostGeo || o.geometry, o.userData.ghostGeo ? 1 : angle), m); e.applyMatrix4(o.matrixWorld); g.add(e); });
  g.userData.reveal = u => { plane.constant = lerp(y0, y1, clamp(u)); }; g.userData.k = v => { m.opacity = opacity * clamp(v); g.visible = v > .003; }; g.userData.reveal(0); return g;
}
// starTrails: the night sky turning round the pole: n arcs of light centred on a pole direction. userData.draw(u) lengthens them, k(v) strength.
export function starTrails({ n = 260, radius = 1900, pole = [0, .55, -1], span = .9, seed = 72 } = {}) {
  const R = rng(seed); const P = new THREE.Vector3(...pole).normalize(); const U = new THREE.Vector3(1, 0, 0).cross(P).normalize(), V = P.clone().cross(U); const SEG = 26; const pos = [], uu = [], cc = [];
  for (let i = 0; i < n; i++) { const th = .03 + Math.pow(R(), .7) * 1.15, a0 = R() * 6.283, b = .35 + R() * .65, warm = R(); const at = k => { const a = a0 + k / SEG * span; return P.clone().multiplyScalar(Math.cos(th)).addScaledVector(U, Math.sin(th) * Math.cos(a)).addScaledVector(V, Math.sin(th) * Math.sin(a)).multiplyScalar(radius); };
    for (let k = 0; k < SEG; k++) { const A = at(k), B = at(k + 1); if (Math.min(A.y, B.y) < 20) continue; pos.push(A.x, A.y, A.z, B.x, B.y, B.z); uu.push(k / SEG, (k + 1) / SEG); for (let z = 0; z < 2; z++) cc.push(b * (.8 + .2 * warm), b * .88, b * (1 - .25 * warm)); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('u', new THREE.Float32BufferAttribute(uu, 1)); g.setAttribute('c', new THREE.Float32BufferAttribute(cc, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { d: { value: 0 }, k: { value: 1 } }, vertexShader: 'attribute float u; attribute vec3 c; varying float vU; varying vec3 vC; void main(){ vU=u; vC=c; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float d,k; varying float vU; varying vec3 vC; void main(){ if(vU>d) discard; float h=smoothstep(d-.5,d,vU); gl_FragColor=vec4(vC*(.35+.9*h),k); }' });
  const L = new THREE.LineSegments(g, m); L.frustumCulled = false; L.userData.draw = u => { m.uniforms.d.value = clamp(u); }; L.userData.k = v => { m.uniforms.k.value = clamp(v); }; return L;
}

// ---------- ep73 (Masjid al-Hannana, Najaf) ----------
// leaningPillar: an old free-standing brick pillar ("al-Qa'im al-Ma'il") that can bow: n drums whose tilt grows with height, so it bends like a head bowing.
// Original design (square footing, two tile bands, stepped capital). userData: lean(u) 0 straight → 1 bowed (towards local -x), tears(k, t) beads of light that
// run down its side and drop from the bowed top (grief as light), glow(u) warm light on the brick, tip (Object3D at the top), dust (smoke at the foot: k(v)).
export function leaningPillar({ h = 13, r = .95, n = 30, max = 1.02, seed = 73, col = '#c9a274' } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const dh = h / n;
  const bm = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#8a6848', repeat: [5, .5] }), roughness: .92, emissive: '#ffb050', emissiveIntensity: 0 });
  const tm = MAT.tile({ base: '#166a7a', line: '#f1e6c8', accent: '#d9a640', repeat: [8, 1] });
  const foot = new THREE.Mesh(new THREE.BoxGeometry(r * 3.1, .7, r * 3.1), bm); foot.position.y = .35; g.add(foot);
  const foot2 = new THREE.Mesh(new THREE.BoxGeometry(r * 2.5, .5, r * 2.5), bm); foot2.position.y = .95; g.add(foot2);
  const D = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1); const band = i === Math.round(n * .3) || i === Math.round(n * .72); const k = band ? 1.08 : 1; const rb = r * (1.04 - .2 * u) * k, rt = r * (1.04 - .2 * (u + 1 / n)) * k;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, dh * 1.32, 22), band ? tm : bm); m.rotation.order = 'ZYX'; m.userData.ry = R() * 6; D.push(m); g.add(m); }
  const cap = new THREE.Group(); [[1.15, .34, 0], [1.42, .34, .32], [1.12, .3, .62]].forEach(([k, hh, y]) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(r * k, r * k * .9, hh, 22), bm); b.position.y = y + hh / 2; cap.add(b); });
  const kn = new THREE.Mesh(new THREE.LatheGeometry(onionProfile(r * .72, r * 1.35, 1.08), 24), tm); kn.position.y = .92; cap.add(kn); g.add(cap);
  const tip = new THREE.Object3D(); g.add(tip); const AX = [];                                  // axis points [x, y, θ] for the tears
  const lean = u => { let x = 0, y = 1.2; AX.length = 0; for (let i = 0; i < n; i++) { const th = clamp(u, 0, 1.15) * max * Math.pow((i + .5) / n, 1.45); x -= Math.sin(th) * dh; y += Math.cos(th) * dh; AX.push([x, y, th]);
      const m = D[i]; m.position.set(x + Math.sin(th) * dh / 2, y - Math.cos(th) * dh / 2, 0); m.rotation.set(0, m.userData.ry, th); }
    const L = AX[n - 1]; cap.position.set(L[0], L[1] - .05, 0); cap.rotation.z = L[2]; tip.position.set(L[0] - Math.sin(L[2]) * 1.6, L[1] + Math.cos(L[2]) * 1.6, 0); };
  const NT = 150, P = new Float32Array(NT * 3), S = Array.from({ length: NT }, () => [R(), .35 + R() * .5, (R() - .5) * 2.2, R() < .4]); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const pm = new THREE.PointsMaterial({ size: .34, map: glowTex('rgba(255,244,214,1)'), color: '#ffe9b8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); const pts = new THREE.Points(geo, pm); pts.frustumCulled = false; g.add(pts);
  const dust = smoke({ n: 46, w: 7, h: 3.2, size: 330, seed, color: '#c9ab84', opacity: .3 }); dust.userData.k(0); g.add(dust);
  g.userData = { lean, tip, dust, pillar: true, glow: v => { bm.emissiveIntensity = .22 * clamp(v); },
    tears: (k, t) => { pm.opacity = .95 * clamp(k); pts.visible = k > .003; if (!pts.visible) return; const top = AX[n - 1];
      S.forEach(([p, v, a, drop], i) => { const f = (p + t * v * .42) % 1; let x, y, z;
        if (drop) { x = top[0] - .5 + a * .5; y = (top[1] + .3) * (1 - f * f); z = a * .45; }                                                       // drops falling from the bowed head
        else { const s = (1 - f) * (n - 1), j = Math.floor(s), A = AX[j], rr = r * (1.06 - .2 * j / n); x = A[0] + Math.cos(A[2]) * rr * Math.sin(a); y = A[1] + Math.sin(A[2]) * rr * Math.sin(a); z = rr * Math.cos(a); }   // beads running down its side
        P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; }); geo.attributes.position.needsUpdate = true; } };
  lean(0); return g;
}
// hannanaMosque: an original brick-and-turquoise mosque in the manner of a Najaf neighbourhood mosque: arcaded front with a tall tiled iwan, one ribbed turquoise dome
// on a tiled drum, two tiled minarets, a paved forecourt with low walls. NOT a survey of the real building. Front faces +z; origin at the front centre.
// userData.grow(u) raises floor → walls → dome → minarets, glow(u) lights iwan and arches, domeAnchor.
export function hannanaMosque({ w = 34, d = 20, h = 9, domeR = 7, minH = 34, seed = 73 } = {}) {
  const g = new THREE.Group(); const br = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d8b88a', mortar: '#a88660', repeat: [10, 3] }), roughness: .9 });
  const tl = MAT.tile({ base: '#0f7f93', line: '#f4ecd2', accent: '#e0b040', repeat: [3, 4] }); const tq = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#17a0ae', line: '#e6f4ea', accent: '#e0b040', repeat: [8, 4] }), roughness: .35, metalness: .12 });
  const wm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffbe62', emissiveIntensity: .9 });
  const floor = new THREE.Group(); const fl = tiledFloor({ w: w + 14, d: 26, base: '#e2d6bc', line: '#a8906a', accent: '#0f7f93', rep: 11 }); fl.position.set(0, .06, 13); floor.add(fl); g.add(floor);
  const body = new THREE.Group(); g.add(body); const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), br); hall.position.set(0, h / 2, -d / 2 - .6); body.add(hall);
  [-1, 1].forEach(s => { const n = 3, bw = (w / 2 - 5) / n; const a = arcade({ n, w: bw, h, aw: bw * .68, ah: h * .78, depth: 1, mat: br, trim: tl }); a.position.set(s * (5 + (w / 2 - 5) / 2), 0, 0); body.add(a);
    for (let i = 0; i < n; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(bw * .7, h * .78), wm); p.position.set(s * (5 + bw * (i + .5)), h * .39, -.56); body.add(p); } });
  const iw = archWall({ w: 10.4, h: h * 1.5, aw: 6.2, ah: h * 1.2, depth: 1.6, mat: tl, trim: MAT.gold() }); iw.position.set(0, 0, .3); body.add(iw); const ip = new THREE.Mesh(new THREE.PlaneGeometry(6.4, h * 1.2), wm); ip.position.set(0, h * .6, -.56); body.add(ip);
  const cb = calligraphyBand({ w: w * .96, h: .9, seed }); if (cb) { cb.position.set(0, h + .5, .02); body.add(cb); }
  const dm = dome({ r: domeR, h: domeR * 1.35, drumH: domeR * .62, onion: 1.06, mat: tq, drumMat: tl, ribs: 20 }); dm.position.set(0, h, -d / 2 - .6); g.add(dm);
  const mins = [-1, 1].map(s => { const m = minaret({ h: minH, r: 1.45, tile: MAT.tile({ base: '#0f7f93', line: '#f4ecd2', accent: '#e0b040', repeat: [3, 10] }), gold: tq, mat: br, balconies: 1 }); m.position.set(s * (w / 2 + .4), 0, -1.2); g.add(m); return m; });
  const L = new THREE.PointLight('#ffc87a', 0, 60, 1.5); L.position.set(0, 7, 7); g.add(L); const an = new THREE.Object3D(); an.position.set(0, h + domeR * 2.6, -d / 2); g.add(an);
  g.userData = { domeAnchor: an, dome: dm, mins, body, glow: v => { wm.emissiveIntensity = .9 * clamp(v); L.intensity = 110 * clamp(v); },
    grow: u => { const s = (o, a, b) => { const k = easeOut(clamp((u - a) / (b - a))); o.scale.y = Math.max(.002, k); o.visible = k > .002; }; floor.visible = u > 0; s(body, 0, .55); s(dm, .4, .85); dm.position.y = h * easeOut(clamp(u / .55)); mins.forEach(m => s(m, .25, 1)); g.visible = u > 0; } };
  return g;
}
// lightBier: a green-covered bier carried through the night by light only (for the funeral of a holy personality: the bearers are never figures).
// userData.update(t, k) sways it; move the whole group along -z.
export function lightBier({ y = 1.65, seed = 73 } = {}) {
  const g = new THREE.Group(); const b = bier({ l: 2.5, w: .9 }); b.position.y = y; g.add(b);
  const H = [[-.95, 1.9], [.95, 1.9]].map(([x, z], i) => { const l = holyLight3D({ h: 2.0, intensity: 5, seed: seed + i }); l.position.set(x, 0, z); g.add(l); return l; });
  const F = [[-.8, -1.9], [.8, -1.9]].map(([x, z]) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(225,236,255,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .55 })); s.scale.set(1.2, 2.4, 1); s.position.set(x, 1.1, z); g.add(s); return s; });
  const tr = particles({ n: 240, box: [3, 3, 14], center: [0, 1.6, 7], color: '#ffeec4', size: 1.6, speed: .5, seed }); g.add(tr); const pl = new THREE.PointLight('#ffdca0', 14, 16, 1.5); pl.position.set(0, 3.4, 0); g.add(pl);
  const an = new THREE.Object3D(); an.position.set(0, y + 1.2, 0); g.add(an); g.userData.anchor = an; const keep = H.map(h => h.userData.update); H.forEach(h => { h.userData.update = null; });
  g.userData.update = (t, k = .62) => { b.position.y = y + Math.sin(t * 3.4) * .05; b.rotation.z = Math.sin(t * 1.7) * .015; keep.forEach(f => f(t, k)); F.forEach((s, i) => { s.material.opacity = .42 + .1 * Math.sin(t * 2.4 + i * 2); }); };
  return g;
}


// ---------- added ep74 (Kadhimiya: the grandfather and grandson who never met) ----------
// doves: a flock of n stylised white birds as ONE InstancedMesh pair (left/right wings flap by instance). Each bird flies a looping path round `center` at radius r0..r1,
// height y0..y1; userData.burst(u) scales the flock out of one point (0 = all at the burst point on the ground, 1 = full loop), userData.update(t). size = wing span.
export function doves({ n = 70, center = [0, 0, 0], r0 = 14, r1 = 50, y0 = 8, y1 = 46, size = 1.5, speed = .35, seed = 74, color = '#f6f2e8' } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const mat = new THREE.MeshStandardMaterial({ color, roughness: .8, side: THREE.DoubleSide, emissive: color, emissiveIntensity: .12 });
  const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, -.16, .5, 0, -.04, 0, 0, .16, .5, 0, -.04, .34, 0, .12, 0, 0, .16]), 3)); wing.computeVertexNormals();
  const body = new THREE.ConeGeometry(.07, .62, 6).rotateX(-Math.PI / 2); const tail = new THREE.ConeGeometry(.1, .2, 4).rotateX(Math.PI / 2).scale(1, .2, 1).translate(0, 0, .34); const bg = mergeGeometries([body.toNonIndexed(), tail.toNonIndexed()]);
  const W1 = new THREE.InstancedMesh(wing, mat, n), W2 = new THREE.InstancedMesh(wing, mat, n), B = new THREE.InstancedMesh(bg, mat, n); [W1, W2, B].forEach(m => { m.frustumCulled = false; g.add(m); });
  const P = Array.from({ length: n }, () => ({ a: r() * 6.283, R: lerp(r0, r1, r()), y: lerp(y0, y1, r()), w: (.75 + r() * .5) * speed, ph: r() * 6.283, f: 9 + r() * 5, s: size * (.8 + r() * .4), d: r() * .35 }));
  const O = new THREE.Object3D(), L = new THREE.Object3D(), V = new THREE.Vector3(), N = new THREE.Vector3(); O.add(L); let U = 1;
  g.userData.burst = u => { U = u; };
  const pos = (p, t, out) => { const k = easeOut(clamp((U - p.d) / (1 - p.d))), a = p.a + p.w * t, R = p.R * k; out.set(center[0] + Math.cos(a) * R, center[1] + p.y * k + Math.sin(t * .9 + p.ph) * 1.4 * k + .15, center[2] + Math.sin(a) * R); return out; };
  g.userData.update = t => { P.forEach((p, i) => { pos(p, t, V); pos(p, t + .12, N); O.position.copy(V); O.lookAt(N.x, N.y + .001, N.z); O.rotateY(Math.PI); O.scale.setScalar(p.s); O.updateMatrix(); B.setMatrixAt(i, O.matrix);
      const fl = Math.sin(t * p.f + p.ph) * .75 + .2; L.position.set(0, 0, 0); L.rotation.set(0, 0, fl); L.scale.set(1, 1, 1); O.updateMatrixWorld(true); W1.setMatrixAt(i, L.matrixWorld); L.rotation.set(0, 0, -fl); L.scale.set(-1, 1, 1); O.updateMatrixWorld(true); W2.setMatrixAt(i, L.matrixWorld); });
    [W1, W2, B].forEach(m => { m.instanceMatrix.needsUpdate = true; }); };
  g.userData.update(0); return g;
}
// roundCity: an original model of al-Mansur's round Baghdad as the histories describe it: a circular moat and two ring walls with towers, four domed gates on the diagonals with
// straight vaulted streets, a ring of houses, and a wide empty centre holding the palace with its green dome and the mosque. userData.glow(u) lights gates + windows; R = outer radius.
export function roundCity({ R = 150, n = 900, seed = 74, col = '#c09a6c' } = {}) {
  const g = new THREE.Group(); const r = rng(seed); const bm = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#8a6a48', repeat: [60, 2] }), roughness: .95, side: THREE.DoubleSide }); const flat = new THREE.MeshStandardMaterial({ color: col, roughness: 1 });
  const grd = new THREE.Mesh(new THREE.CircleGeometry(R * 1.02, 72), new THREE.MeshStandardMaterial({ color: '#a58660', roughness: 1 })); grd.rotation.x = -Math.PI / 2; grd.position.y = .12; g.add(grd);
  const moat = new THREE.Mesh(new THREE.RingGeometry(R * 1.04, R * 1.12, 96), new THREE.MeshStandardMaterial({ color: '#2c5a74', roughness: .12, metalness: .55 })); moat.rotation.x = -Math.PI / 2; moat.position.y = .16; g.add(moat);
  const ring = (rr, h, t, towers) => { const prof = [[rr - t, 0], [rr - t, h], [rr + t, h], [rr + t, 0]].map(([x, y]) => new THREE.Vector2(x, y)); g.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 120), bm));
    const tg = []; if (towers) { for (let i = 0; i < towers; i++) { const a = i / towers * 6.2832; tg.push(new THREE.CylinderGeometry(t * 1.5, t * 1.7, h * 1.18, 10).translate(Math.cos(a) * (rr + t * .6), h * .59, Math.sin(a) * (rr + t * .6))); } g.add(new THREE.Mesh(mergeGeometries(tg), flat)); }
    const cg = [], m = Math.round(rr * 6.28 / 3.4); for (let i = 0; i < m; i++) { const a = i / m * 6.2832; cg.push(new THREE.BoxGeometry(1.5, 1.4, 1.5).rotateY(-a).translate(Math.cos(a) * (rr + t), h + .7, Math.sin(a) * (rr + t))); } g.add(new THREE.Mesh(mergeGeometries(cg), flat)); };
  ring(R, 16, 2.6, 56); ring(R * .84, 21, 3.2, 40); ring(R * .5, 9, 1.4, 0);
  const lamp = new THREE.MeshStandardMaterial({ color: '#1a1008', emissive: '#ffb050', emissiveIntensity: 1.6 }); const gold = MAT.gold(), green = new THREE.MeshStandardMaterial({ color: '#2f8a5a', roughness: .35, metalness: .35 });
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, q = new THREE.Group(); q.rotation.y = -a + Math.PI / 2; q.position.set(Math.cos(a) * R * .92, 0, Math.sin(a) * R * .92); g.add(q);
    const b = new THREE.Mesh(new THREE.BoxGeometry(17, 25, R * .24), flat); b.position.y = 12.5; q.add(b); const dm = new THREE.Mesh(new THREE.SphereGeometry(7.6, 28, 14, 0, 6.2832, 0, Math.PI / 2), green); dm.scale.y = 1.15; dm.position.y = 25; q.add(dm); const f = new THREE.Mesh(new THREE.ConeGeometry(.6, 4, 8), gold); f.position.y = 35; q.add(f);
    [-1, 1].forEach(sg => { const d = new THREE.Mesh(new THREE.PlaneGeometry(8, 14), lamp); d.position.set(0, 7, sg * (R * .12 + .15)); if (sg < 0) d.rotation.y = Math.PI; q.add(d); });
    const st = new THREE.Mesh(new THREE.BoxGeometry(12, 7, R * .34), bm); st.position.set(Math.cos(a) * R * .67, 3.5, Math.sin(a) * R * .67); st.rotation.y = -a + Math.PI / 2; g.add(st); }
  const H = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }), n), Wn = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, .2), lamp, Math.round(n * .7)), O = new THREE.Object3D(), C = new THREE.Color(); let iw = 0;
  for (let i = 0; i < n; i++) { let a; do { a = r() * 6.2832; } while (Math.abs(((a - Math.PI / 4) % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2) - 0) * R * .67 < 9 || Math.abs(((a - Math.PI / 4) % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2) - Math.PI / 2) * R * .67 < 9); const rr = lerp(R * .535, R * .8, r()), h = 4 + r() * 6, w = 5 + r() * 5, d = 5 + r() * 5;
    O.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr); O.rotation.set(0, -a + (r() - .5) * .15, 0); O.scale.set(w, h, d); O.updateMatrix(); H.setMatrixAt(i, O.matrix); H.setColorAt(i, C.set(col).offsetHSL((r() - .5) * .02, 0, (r() - .5) * .16));
    if (iw < Wn.count) { const s2 = r() < .5 ? 1 : -1; O.translateZ(s2 * (d / 2 + .08)); O.position.y = h * .6; O.scale.set(.9, 1.4, 1); O.updateMatrix(); Wn.setMatrixAt(iw++, O.matrix); } }
  g.add(H, Wn); const P = new THREE.Group(); g.add(P);
  const pb = new THREE.Mesh(new THREE.BoxGeometry(44, 18, 44), bm); pb.position.y = 9; P.add(pb); [0, 1, 2, 3].forEach(k => { const a = archWall({ w: 22, h: 24, aw: 11, ah: 19, depth: 3, mat: flat }); const ry = k * Math.PI / 2; a.position.set(Math.sin(ry) * 23, 0, Math.cos(ry) * 23); a.rotation.y = ry; P.add(a); const d = new THREE.Mesh(new THREE.PlaneGeometry(10, 17), lamp); d.position.set(Math.sin(ry) * 22.3, 8.5, Math.cos(ry) * 22.3); d.rotation.y = ry; P.add(d); });
  const dr = new THREE.Mesh(new THREE.CylinderGeometry(11, 12, 12, 32), bm); dr.position.y = 24; P.add(dr); const pd = new THREE.Mesh(new THREE.SphereGeometry(12, 40, 20, 0, 6.2832, 0, Math.PI / 2), green); pd.scale.y = 1.3; pd.position.y = 30; P.add(pd); const pf = new THREE.Mesh(new THREE.ConeGeometry(.7, 8, 8), gold); pf.position.y = 49; P.add(pf);
  const mq = new THREE.Mesh(new THREE.BoxGeometry(34, 8, 30), flat); mq.position.set(0, 4, 42); P.add(mq); const mn = squareMinaret({ h: 30, w: 4 }); mn.position.set(19, 0, 52); P.add(mn);
  g.userData.glow = u => { lamp.emissiveIntensity = 1.6 * clamp(u); }; g.userData.top = 54; return g;
}
// prisonCell: a dark vaulted underground cell (original): stone walls, barrel vault, a small high barred window in the back wall letting one slanting shaft of light in, rings and slack
// chains on the side walls. No person, nothing graphic: a holy prisoner is shown only by holyLight3D, set by the page. userData.beam(k), userData.window (y, z), open side +z.
export function prisonCell({ w = 6, d = 9, h = 5.2, seed = 74 } = {}) {
  const g = new THREE.Group(); const sm = () => new THREE.MeshStandardMaterial({ map: brickTex({ base: '#8a7a68', mortar: '#4a3e34', repeat: [2, 2] }), roughness: 1 }); const wallM = sm(), vm = sm(); vm.side = THREE.DoubleSide; const iron = new THREE.MeshStandardMaterial({ color: '#3a3632', metalness: .8, roughness: .5 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: brickTex({ base: '#75685a', mortar: '#3e342c', repeat: [3, 4] }), roughness: 1 })); fl.rotation.x = -Math.PI / 2; g.add(fl); const sh = h - w / 2 * .7;
  [-1, 1].forEach(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(.5, sh, d), wallM); b.position.set(s * (w / 2 + .25), sh / 2, 0); g.add(b);
    for (let k = 0; k < 2; k++) { const z = -d / 2 + 2.4 + k * 2.6; const rg = new THREE.Mesh(new THREE.TorusGeometry(.16, .035, 8, 18), iron); rg.position.set(s * (w / 2 - .06), 2.1, z); rg.rotation.y = Math.PI / 2; g.add(rg);
      for (let j = 0; j < 13; j++) { const u = j / 12, l = new THREE.Mesh(new THREE.TorusGeometry(.07, .018, 6, 12), iron); l.position.set(s * (w / 2 - .12 - .25 * u), 1.95 - 1.85 * Math.pow(u, .8), z + .5 * u * u); l.rotation.set(j % 2 ? Math.PI / 2 : 0, j * .3, .3); g.add(l); } } });
  const va = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 + .2, w / 2 + .2, d, 28, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), vm); va.scale.y = .7; va.position.y = sh; g.add(va);
  const ww = 1.1, wh = 1.0, wy = sh + .35, z = -d / 2; const hole = new THREE.Shape(); hole.moveTo(-w / 2 - .4, 0); hole.lineTo(w / 2 + .4, 0); hole.lineTo(w / 2 + .4, h + .4); hole.lineTo(-w / 2 - .4, h + .4); hole.closePath(); const ho = new THREE.Path(); ho.moveTo(-ww / 2, wy - wh / 2); ho.lineTo(ww / 2, wy - wh / 2); ho.lineTo(ww / 2, wy + wh / 2); ho.lineTo(-ww / 2, wy + wh / 2); ho.closePath(); hole.holes.push(ho);
  const bkM = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#8a7a68', mortar: '#4a3e34', repeat: [.45, .45] }), roughness: 1 }); const bk = new THREE.Mesh(new THREE.ExtrudeGeometry(hole, { depth: .5, bevelEnabled: false }), bkM); bk.position.z = z - .5; g.add(bk);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(ww * 1.6, wh * 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(.62, .74, 1.05) })); sky.position.set(0, wy, z - .7); g.add(sky); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, wh, 8), iron); b.position.set(-ww / 2 + (i + .5) * ww / 4, wy, z - .1); g.add(b); }
  const beam = lightShaft({ rTop: .45, rBottom: 1.5, len: 7.2, color: '#cfe0ff', opacity: .32 }); beam.position.set(0, wy, z); beam.rotation.x = -.95; g.add(beam); const spot = new THREE.Mesh(new THREE.CircleGeometry(1.3, 32), new THREE.MeshBasicMaterial({ map: glowTex('rgba(200,220,255,.8)'), transparent: true, opacity: .5, blending: THREE.AdditiveBlending, depthWrite: false })); spot.rotation.x = -Math.PI / 2; spot.position.set(0, .03, z + 5); spot.scale.set(1.2, 1.8, 1); g.add(spot);
  const L = new THREE.PointLight('#bcd0ff', 7, 12, 1.5); L.position.set(0, wy - .4, z + 1.2); g.add(L);
  g.userData.beam = k => { beam.material.uniforms.opacity.value = .32 * k; spot.material.opacity = .5 * k; L.intensity = 7 * k; }; g.userData.window = { y: wy, z }; g.userData.update = t => beam.userData.update(t); return g;
}
// risingStar: a soul/legacy told as light: one star that travels from a point on the ground up to a fixed point in the sky (or back) with a fine trail; set(a, b), at(u), k(v). A symbol, never a person.
export function risingStar({ size = 6, color = 'rgba(255,240,205,1)', trail = 22 } = {}) {
  const g = new THREE.Group(); const map = glowTex(color), mk = (s, o) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false })); q.scale.setScalar(s); g.add(q); return q; };
  const core = mk(size, 1), ray = mk(size, .8), ray2 = mk(size, .8); ray.scale.set(size * .22, size * 3, 1); ray2.scale.set(size * 2.2, size * .18, 1); const T = Array.from({ length: trail }, (_, i) => mk(size * .55 * (1 - i / trail), .5 * (1 - i / trail)));
  let A = new THREE.Vector3(), B = new THREE.Vector3(), M = new THREE.Vector3(), K1 = 1; const c = new THREE.QuadraticBezierCurve3(A, M, B), V = new THREE.Vector3();
  g.userData.set = (a, b, side = 0) => { A.set(...a); B.set(...b); M.copy(A).add(B).multiplyScalar(.5); M.x += side; }; g.userData.k = v => { K1 = v; g.visible = v > .01; };
  g.userData.at = (u, t = 0, scale = 1) => { u = clamp(u); c.getPoint(u, V); const tw = .85 + .15 * Math.sin(t * 5); core.position.copy(V); ray.position.copy(V); ray2.position.copy(V); core.material.opacity = K1; ray.material.opacity = ray2.material.opacity = .7 * K1 * tw; core.scale.setScalar(size * scale); ray.scale.set(size * .22 * scale, size * 3 * tw * scale, 1); ray2.scale.set(size * 2.2 * tw * scale, size * .18 * scale, 1);
    T.forEach((q, i) => { const uu = u - (i + 1) * .016; q.visible = uu > 0 && u < .999; if (q.visible) c.getPoint(uu, q.position); q.material.opacity = .5 * K1 * (1 - i / trail); q.scale.setScalar(size * .55 * scale * (1 - i / trail)); }); };
  g.userData.pos = V; return g;
}
// domeBeam: "someone holy rests here" over a dome or a grave: a soft widening ray of light into the sky with a faint halo and slow motes (no solid core, so it never reads as a candle).
// userData.update(t, k), userData.anchor. Origin at the foot of the ray.
export function domeBeam({ h = 90, r0 = 1.2, r1 = 7, color = '#ffe9bc', seed = 74 } = {}) {
  const g = new THREE.Group(); const a = lightShaft({ rTop: r1, rBottom: r0, len: h, color, opacity: 0 }), b = lightShaft({ rTop: r1 * .4, rBottom: r0 * .5, len: h, color: '#fff6e0', opacity: 0 }); a.position.y = b.position.y = h; g.add(a, b);
  const hl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,236,190,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); hl.scale.set(r1 * 4.4, r1 * 4.4, 1); hl.position.y = r1 * .3; g.add(hl);
  const m = particles({ n: 120, box: [r1 * 1.2, h * .7, r1 * 1.2], center: [0, h * .35, 0], color: '#fff0c8', size: 3, speed: 2.2, seed }); g.add(m); const L = new THREE.PointLight(color, 0, h * 1.2, 1.5); L.position.y = 4; g.add(L); const an = new THREE.Object3D(); an.position.y = r1 * 1.6; g.add(an); g.userData.anchor = an;
  g.userData.update = (t, k = 1) => { a.userData.update(t); b.userData.update(t); m.userData.update(t); const p = k * (.94 + .06 * Math.sin(t * 1.9)); a.material.uniforms.opacity.value = .5 * p; b.material.uniforms.opacity.value = .6 * p; hl.material.opacity = .5 * p; m.material.uniforms.opacity.value = .7 * p; L.intensity = 60 * p; };
  g.userData.update(0, 1); return g;
}

// ---------- ep75 (Wiladat Imam al-Jawad: one question, eleven sides): cradle, petals, lightTree, muhrim, arrow, haramLine ----------
// cradle: original carved wooden rocking cradle with a cloth lining; a newborn is told ONLY as light inside it, never a figure. userData.rock(t), glow(u, t), anchor. Origin on the ground, long axis x.
export function cradle({ s = 1, cloth = '#1d6a5a', seed = 75 } = {}) {
  const g = new THREE.Group(), B = new THREE.Group(); g.add(B); const wood = new THREE.MeshStandardMaterial({ color: '#6b4024', roughness: .6 }), gold = MAT.gold(), cl = new THREE.MeshStandardMaterial({ color: cloth, roughness: .9 }), lin = new THREE.MeshStandardMaterial({ color: '#f4ead2', roughness: 1, emissive: '#ffdf9a', emissiveIntensity: 0 });
  const box = (x, y, z, px, py, pz, m, rx = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), m); b.position.set(px, py, pz); b.rotation.x = rx; B.add(b); return b; };
  box(1.2, .05, .5, 0, .34, 0, wood); [-1, 1].forEach(k => { box(1.2, .07, .05, 0, .78, k * .36, wood, k * .2); box(1.2, .05, .05, 0, .42, k * .28, wood, k * .2); for (let i = 0; i < 9; i++) box(.035, .36, .03, -.52 + i * .13, .6, k * .32, wood, k * .2); box(1.16, .025, .07, 0, .825, k * .365, gold); });
  [-1, 1].forEach(k => { const sh = new THREE.Shape(); sh.moveTo(-.3, 0); sh.lineTo(-.4, .5); sh.quadraticCurveTo(-.36, k < 0 ? .95 : .7, 0, k < 0 ? 1.05 : .78); sh.quadraticCurveTo(.36, k < 0 ? .95 : .7, .4, .5); sh.lineTo(.3, 0); const e = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .05, bevelEnabled: false }), wood); e.rotation.y = Math.PI / 2; e.position.set(k * .62 - .025, .3, 0); B.add(e);
    const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), gold); b.position.set(k * .62, k < 0 ? 1.39 : 1.12, 0); B.add(b); const rk = new THREE.Mesh(new THREE.TorusGeometry(.75, .04, 8, 24, 1.3), wood); rk.rotation.set(0, Math.PI / 2, 0); rk.rotation.order = 'YXZ'; rk.rotation.z = -Math.PI / 2 - .65; rk.position.set(k * .58, .79, 0); B.add(rk); [-1, 1].forEach(q => box(.05, .26, .06, k * .58, .21, q * .27, wood)); });
  const mat = new THREE.Mesh(new THREE.SphereGeometry(.5, 20, 10), lin); mat.scale.set(1.12, .16, .5); mat.position.y = .44; B.add(mat); [-1, 1].forEach(k => { const d = new THREE.Mesh(new THREE.BoxGeometry(.7, .34, .02), cl); d.position.set(.1, .66, k * .41); d.rotation.x = k * .2; B.add(d); });
  const sp = (w, h, c, y) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); q.scale.set(w, h, 1); q.position.y = y; B.add(q); return q; }; const core = sp(1.0, .7, 'rgba(255,250,230,1)', .72), halo = sp(3.2, 2.6, 'rgba(255,220,150,1)', .9);
  const L = new THREE.PointLight('#ffe6b0', 0, 14, 1.5); L.position.y = 1.1; B.add(L); const an = new THREE.Object3D(); an.position.y = 1.5; g.add(an); g.scale.setScalar(s);
  g.userData = { anchor: an, rock: t => { B.rotation.x = Math.sin(t * 1.7) * .09; }, glow: (u, t = 0) => { const p = u * (.93 + .07 * Math.sin(t * 2.3)); core.material.opacity = .85 * p; halo.material.opacity = .42 * p; L.intensity = 9 * p; lin.emissiveIntensity = .5 * p; } }; return g;
}
// petals: rose petals falling and tumbling through a wrap-around box (ONE InstancedMesh); userData.k(v) strength, update(t).
export function petals({ n = 260, box = [20, 12, 20], center = [0, 6, 0], size = .16, speed = .8, seed = 75, cols = ['#e85a78', '#f48aa0', '#ffd0d8', '#fff2ea', '#d8405e'] } = {}) {
  const geo = new THREE.SphereGeometry(1, 14, 5, 0, Math.PI * 2, 0, .9); geo.scale(1, .55, 1.25); geo.translate(0, -.45, 0); const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .7, side: THREE.DoubleSide, transparent: true }), n); const r = rng(seed), c = new THREE.Color();
  const P = Array.from({ length: n }, (_, i) => { im.setColorAt(i, c.set(cols[Math.floor(r() * cols.length)])); return { x: r(), y: r(), z: r(), v: .6 + r() * .8, p: r() * 6.3, s: size * (.6 + r() * .7), a: .6 + r() * 1.6 }; }); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
  im.frustumCulled = false; im.userData.k = v => { im.material.opacity = v; im.visible = v > .01; }; im.userData.update = t => { P.forEach((p, i) => { const y = (((p.y - t * speed * p.v / box[1]) % 1) + 1) % 1; V.set(center[0] + (p.x - .5) * box[0] + Math.sin(t * p.a + p.p) * .5, center[1] + (y - .5) * box[1], center[2] + (p.z - .5) * box[2] + Math.cos(t * p.a * .8 + p.p) * .5); E.set(t * p.a + p.p, p.p * 2 + t * .4, Math.sin(t * p.a) * .9); Q.setFromEuler(E); S.setScalar(p.s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; }; im.userData.update(0); return im;
}
// lightTree: "one question, n sides": a trunk of light that opens into n branches, each forking into TWO tips (either… or…) with glowing orbs. userData.draw(u) grows trunk then the branches one by one,
// count(u) = branches reached so far, k(v) strength, update(t) shimmer. Origin at the foot; w = half width, h = height. A symbol of knowledge, never a person.
export function lightTree({ n = 11, h = 8, w = 5, trunk = .28, r = .06, depth = 1.6, seed = 75, colA = '#ffe2a0', colB = '#9fe8ea' } = {}) {
  const g = new THREE.Group(), R = rng(seed); let K1 = 1, U = 0; const mk = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const tube = (pts, rad, c, seg = 26) => { const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), seg, rad, 6), m = new THREE.Mesh(geo, mk(c)); m.userData.N = geo.index.count; m.userData.seg = 36; m.userData.d = u => { const q = Math.round(clamp(u) * seg) * 36; geo.setDrawRange(0, q); m.visible = q > 0; }; g.add(m); return m; };
  const orb = (p, s, c) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false })); q.position.set(...p); q.userData.s = s; g.add(q); return q; };
  const ty = h * trunk, T = [-1, 0, 1].map(k => tube([[k * .16, 0, 0], [-k * .12, ty * .35, k * .08], [k * .1, ty * .7, -k * .08], [0, ty, 0]], r * 1.7, '#ffe9b8')); const BR = [];
  for (let i = 0; i < n; i++) { const f = n > 1 ? i / (n - 1) * 2 - 1 : 0, a = f * 1.42, rad = .78 + .22 * Math.cos(a * .9) * (i % 2 ? .82 : 1), z = (R() - .5) * depth; const ex = Math.sin(a) * w * rad * .82, ey = ty + Math.cos(a) * (h - ty) * rad * .8 + .35; const y0 = ty * (1 - .42 * Math.abs(f)), mid = [ex * .34, lerp(y0, ey, .5) + .05 * h * Math.abs(f), z * .4], m2 = [ex * .78, lerp(y0, ey, .86) + .07 * h * Math.abs(f), z * .8];
    const b = tube([[0, y0 * .96, 0], mid, m2, [ex, ey, z]], r * (1.25 - .4 * Math.abs(f)), '#ffd88a'); const dx = Math.cos(a), dy = -Math.sin(a), ox = Math.sin(a), oy = Math.cos(a), L1 = h * .12; const tips = [-1, 1].map(k => [ex + (ox * 1 + dx * k * .62) * L1, ey + (oy * 1 + dy * k * .62) * L1, z + k * .1]);
    const fk = tips.map((p, k) => tube([[ex, ey, z], [(ex + p[0]) / 2 + ox * .05, (ey + p[1]) / 2 + oy * .05, z], p], r * .7, k ? colB : colA, 10)); const ob = tips.map((p, k) => orb(p, h * .09, k ? 'rgba(170,240,245,1)' : 'rgba(255,232,170,1)')); BR.push({ b, fk, ob, ph: R() * 6, tip: [ex, ey, z] }); }
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2) || a - b); const at = new Array(n); order.forEach((id, k) => { at[id] = .16 + k / n * .74; });
  const apply = t => { T.forEach(m => { m.userData.d(U / .16); m.material.opacity = .85 * K1; }); BR.forEach((q, i) => { const u = clamp((U - at[i]) / .1), v = clamp((u - .6) / .4); q.b.userData.d(u / .7); q.b.material.opacity = .85 * K1; q.fk.forEach(m => { m.userData.d(v); m.material.opacity = .85 * K1; }); q.ob.forEach((o, k) => { const e = clamp((U - at[i] - .07) / .04), p = 1 + .9 * e * (1 - clamp((U - at[i] - .1) / .12)); o.material.opacity = e * K1 * (.8 + .2 * Math.sin(t * 2.6 + q.ph + k * 2)); o.scale.setScalar(o.userData.s * p); }); }); };
  g.userData = { draw: u => { U = clamp(u); }, k: v => { K1 = v; g.visible = v > .01; }, count: (u = U) => at.filter(a => u >= a + .07).length, branches: BR.map(b => b.tip), update: apply }; apply(0); return g;
}
// muhrim: a pilgrim in ihram as a featureless dark figure wrapped in two plain white cloths, bareheaded, optionally holding a drawn bow towards -z. userData.drawBow(u). Origin on the ground.
export function muhrim({ h = 1.78, bow = true } = {}) {
  const g = new THREE.Group(), dk = MAT.dark(), wh = new THREE.MeshStandardMaterial({ color: '#bdb5a5', roughness: 1, side: THREE.DoubleSide, envMapIntensity: .5 }); const L = (p, m, y = 0) => { const q = new THREE.Mesh(new THREE.LatheGeometry(p.map(([x, yy]) => new THREE.Vector2(x * h, yy * h)), 22), m); q.position.y = y; g.add(q); return q; };
  L([[.1, 0], [.16, .02], [.17, .2], [.15, .42], [.13, .5]], wh); L([[.13, .48], [.145, .6], [.15, .74], [.1, .82], [.04, .85]], dk); const sh = L([[.15, .5], [.168, .62], [.172, .74], [.12, .825]], wh); sh.scale.set(1.03, 1, 1.03); const hd = new THREE.Mesh(new THREE.SphereGeometry(h * .072, 16, 12), dk); hd.position.y = h * .92; hd.scale.y = 1.15; g.add(hd);
  const limb = (a, b, r = .03) => { const A = new THREE.Vector3(...a).multiplyScalar(h), B = new THREE.Vector3(...b).multiplyScalar(h); const c = new THREE.Mesh(new THREE.CylinderGeometry(h * r * .8, h * r, A.distanceTo(B), 8), dk); c.position.copy(A).add(B).multiplyScalar(.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(c); return c; };
  if (bow) { limb([-.1, .76, 0], [-.06, .78, -.42]); limb([.12, .76, 0], [.2, .74, .16]); limb([.2, .74, .16], [-.02, .78, -.02], .026); const wood = MAT.wood(), bg = new THREE.Group(); bg.position.set(-.05 * h, .78 * h, -.43 * h); g.add(bg); const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, .36 * h, .16 * h), new THREE.Vector3(0, 0, -.14 * h), new THREE.Vector3(0, -.36 * h, .16 * h)); bg.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, .011 * h, 6), wood));
    const sg = new THREE.BufferGeometry(), sa = new Float32Array(9); sg.setAttribute('position', new THREE.BufferAttribute(sa, 3)); bg.add(new THREE.Line(sg, new THREE.LineBasicMaterial({ color: '#e8dcc0' }))); g.userData.drawBow = u => { sa.set([0, .36 * h, .16 * h, 0, 0, lerp(.16, .42, clamp(u)) * h, 0, -.36 * h, .16 * h]); sg.attributes.position.needsUpdate = true; }; g.userData.drawBow(0); }
  return g;
}
// arrow: a simple flying arrow, head towards -z.
export function arrow({ l = .8 } = {}) { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, l, 6).rotateX(Math.PI / 2), MAT.wood()); g.add(s); const t = new THREE.Mesh(new THREE.ConeGeometry(.03, .11, 6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#cfd4da', metalness: .8, roughness: .3 })); t.position.z = -l / 2 - .04; g.add(t); for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.16, .06).rotateY(Math.PI / 2).translate(0, .035, 0), new THREE.MeshStandardMaterial({ color: '#efe8da', side: THREE.DoubleSide })); f.position.z = l / 2 - .1; f.rotation.z = i * 2.09; g.add(f); } return g; }
// haramLine: the edge of the sacred precinct seen up close: white boundary posts along z at x = 0 and a soft gold light on the ground on the -x side. userData.k(v) lights it.
export function haramLine({ len = 60, depth = 40, posts = 5, zs = null } = {}) {
  const g = new THREE.Group(), ws = new THREE.MeshStandardMaterial({ color: '#b3a68c', roughness: 1, envMapIntensity: .5 }); for (const z of zs || Array.from({ length: posts }, (_, i) => (i / (posts - 1) - .5) * len)) { const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .4, .9), ws), p = new THREE.Mesh(new THREE.CylinderGeometry(.26, .34, 2.6, 4), ws), c = new THREE.Mesh(new THREE.ConeGeometry(.36, .5, 4), ws); b.position.set(0, .2, z); p.position.set(0, 1.7, z); c.position.set(0, 3.2, z); p.rotation.y = c.rotation.y = Math.PI / 4; g.add(b, p, c); }
  const tx = canvasTex(256, 16, (c, w, h) => { const q = c.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(255,214,130,0)'); q.addColorStop(.6, 'rgba(255,214,130,.45)'); q.addColorStop(1, 'rgba(255,226,160,1)'); c.fillStyle = q; c.fillRect(0, 0, w, h); }); const pl = new THREE.Mesh(new THREE.PlaneGeometry(depth, len), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); pl.rotation.x = -Math.PI / 2; pl.position.set(-depth / 2, .12, 0); g.add(pl);
  const ln = new THREE.Mesh(new THREE.BoxGeometry(.14, .05, len), new THREE.MeshBasicMaterial({ color: '#ffe2a0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); ln.position.y = .12; g.add(ln); g.userData.k = v => { pl.material.opacity = .26 * v; ln.material.opacity = .8 * v; }; return g;
}

// ---------- ep76 (Wadi al-Salam, Najaf): ripples, cloak, soulCircles, lightVeil, soulStreams, cityOfGraves, vaultDomes ----------
// ripples: thin rings of light running outward on the ground from a point = "words spoken into an empty place". update(t) automatic; userData.k(v) strength.
export function ripples({ n = 5, r0 = .6, r1 = 26, period = 1.1, color = '#ffe2a4', opacity = .5 } = {}) {
  const g = new THREE.Group(); const tx = canvasTex(256, 256, (c, w, h) => { const q = c.createRadialGradient(w / 2, h / 2, w * .34, w / 2, h / 2, w * .5); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.72, 'rgba(255,255,255,.25)'); q.addColorStop(.88, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); });
  const rs = Array.from({ length: n }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: tx, color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; m.position.y = .06 + i * .004; g.add(m); return m; });
  let k = 1; g.userData.k = v => k = v; g.userData.update = t => rs.forEach((m, i) => { const u = ((t / (n * period)) + i / n) % 1; m.scale.setScalar(lerp(r0, r1, u)); m.material.opacity = opacity * k * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - u * .6); }); return g;
}
// cloak: a cloth laid on the ground. spread(u): 0 = a gathered roll at the near edge, 1 = flat; the sheet billows while it opens. Lies from z = 0 to z = -l.
export function cloak({ w = 1.5, l = 2.3, color = '#5a3a22', stripe = '#c79a4a', seed = 76 } = {}) {
  const tx = canvasTex(256, 384, (c, W, H) => { c.fillStyle = color; c.fillRect(0, 0, W, H); c.fillStyle = stripe; [18, 30, W - 34, W - 22].forEach(x => c.fillRect(x, 0, 6, H)); [20, H - 30].forEach(y => c.fillRect(0, y, W, 7)); const r = rng(seed); c.globalAlpha = .12; for (let i = 0; i < 900; i++) { c.fillStyle = r() < .5 ? '#000' : '#fff'; c.fillRect(r() * W, r() * H, 2, 5); } });
  const sx = 18, sz = 34, geo = new THREE.PlaneGeometry(w, l, sx, sz); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: .95, side: THREE.DoubleSide })); const g = new THREE.Group(); g.add(m); m.frustumCulled = false;
  const p = geo.attributes.position, X = [], V = []; for (let i = 0; i < p.count; i++) { X.push(p.getX(i)); V.push((p.getY(i) + l / 2) / l); }
  g.userData.spread = (u, t = 0) => { u = clamp(u); const air = Math.sin(Math.PI * u); for (let i = 0; i < p.count; i++) { const v = V[i], x = X[i], open = Math.min(v, u); const over = Math.max(0, v - u);   // over: the part still rolled at the moving front
      const a = over * 26; const y = .03 + air * .55 * Math.sin(Math.PI * clamp(open / Math.max(u, .01))) * (.7 + .3 * Math.sin(x * 5 + t * 7)) + Math.sin(v * 9 + x * 4 + seed) * .016 * u + (over ? (.09 - Math.cos(a) * .09) : 0);
      p.setXYZ(i, x * (1 + air * .03 * Math.sin(v * 12)), y, -(open + (over ? Math.sin(a) * .04 : 0)) * l); } p.needsUpdate = true; geo.computeVertexNormals(); };
  g.userData.spread(0); return g;
}
// soulCircles: believers' souls told as small flames of light sitting in circles and "talking" (a glow runs round each ring). A symbol: light only, never figures.
// rings: [[x, z, n, r], ...]. userData.reveal(R) lights every ring within R of `from`; flare(v) brightens all; k(v); y(v) lifts them off the ground.
export function soulCircles({ rings = [], from = [0, 0], h = 1.15, seed = 76, colA = '#ffcf7a', colB = '#5aa8ff' } = {}) {
  const g = new THREE.Group(), r = rng(seed), pos = [], at = [];
  rings.forEach(([x, z, n, R], k) => { const ph = r() * 6.28, w = r(); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + ph, q = R * (.94 + r() * .12); pos.push(x + Math.cos(a) * q, h * .55, z + Math.sin(a) * q); at.push(a, ph, w, .8 + r() * .4); } });
  const U = { time: { value: 0 }, R: { value: 0 }, from: { value: new THREE.Vector2(...from) }, k: { value: 1 }, flare: { value: 0 }, y: { value: 0 }, h: { value: h }, A: { value: new THREE.Color(colA) }, B: { value: new THREE.Color(colB) } };
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('at', new THREE.Float32BufferAttribute(at, 4));
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec4 at; uniform float time,R,k,flare,y,h; uniform vec2 from; varying float vA; varying float vM; varying float vP;
      void main(){ vec3 p=position; float d=distance(p.xz,from); float on=smoothstep(R,R-6.,d); p.y+=y+.05*sin(time*2.+at.x*3.); float talk=.5+.5*sin(at.x*1.+at.y*3.-time*2.6);
        vA=on*k*(.3+.42*talk*talk+flare); vM=at.z; vP=at.x*2.+time*3.; vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=clamp(h*at.w*on*(1.+.25*flare)*2100./-mv.z, 2., 420.); vA*=smoothstep(.6,4.,-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 A,B; varying float vA,vM,vP; void main(){ vec2 p=(gl_PointCoord-.5)*2.; p.y=-p.y; p.x+=.06*sin(p.y*4.+vP)*(p.y+1.); float w=.34*sqrt(max(0.,(p.y+.82)*1.2))*smoothstep(.95,-.35,p.y); float s=abs(p.x)/max(w,.001); float body=exp(-s*s*1.6)*smoothstep(.95,.2,p.y)*smoothstep(-.95,-.6,p.y);
        float core=exp(-dot((p-vec2(0.,-.25))*vec2(5.,2.6),(p-vec2(0.,-.25))*vec2(5.,2.6))); float halo=.22*exp(-dot(p,p)*3.4); vec3 c=mix(A,B,vM*.75); gl_FragColor=vec4((c*(body*.75+halo)+mix(A,vec3(1.,.96,.86),.6)*core*.8)*vA,1.); }` })); pts.frustumCulled = false; g.add(pts);
  const disc = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `uniform float R,k,flare; uniform vec2 from; varying vec2 q; varying float a; void main(){ q=position.xz; vec4 w=instanceMatrix*vec4(position,1.); float d=distance(instanceMatrix[3].xz,from); a=smoothstep(R,R-6.,d)*k*(.5+.6*flare); gl_Position=projectionMatrix*modelViewMatrix*w; }`,
    fragmentShader: `uniform vec3 A,B; varying vec2 q; varying float a; void main(){ float d=length(q); float ring=exp(-pow((d-.62)*5.,2.)); gl_FragColor=vec4(mix(A,B,.35)*a*(ring*.34+.12*smoothstep(1.,0.,d)),1.); }` }), rings.length); disc.frustumCulled = false;
  const M = new THREE.Matrix4(); rings.forEach(([x, z, n, R], i) => { const s = R / .62; M.makeScale(s, 1, s); M.setPosition(x, .05, z); disc.setMatrixAt(i, M); }); g.add(disc);
  Object.assign(g.userData, { update: t => U.time.value = t, reveal: v => U.R.value = v, flare: v => U.flare.value = v, k: v => U.k.value = v, y: v => U.y.value = v }); return g;
}
// lightVeil: a sheer hanging curtain of dusk and light in front of the unseen; open(u) burns it away from the middle outward with a bright rim.
export function lightVeil({ w = 60, h = 40, color = '#ffe0a0', dark = '#141a3c' } = {}) {
  const U = { time: { value: 0 }, u: { value: 0 }, C: { value: new THREE.Color(color) }, D: { value: new THREE.Color(dark) }, asp: { value: w / h }, k: { value: 1 } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float time,u,asp,k; uniform vec3 C,D; varying vec2 v; float H(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float N(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y); }
      void main(){ float x=v.x*asp; float fold=.5+.5*sin(x*190.+sin(v.y*4.+time*1.1)*2.2+sin(x*31.+time*.8)*2.6); fold*=fold; float d=length((v-vec2(.5,.36))*vec2(asp,1.)); float n=N(v*vec2(asp,1.)*26.+time*.2)*.6+N(v*vec2(asp,1.)*70.)*.4; float e=u*1.5-(d*.9+n*.34); if(e>0.02) discard;
        float rim=u>0.001?exp(e*62.):0.; float ed=smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x)*smoothstep(1.,.8,v.y); vec3 c=mix(D*1.3,C*.62,fold*.8)+C*rim*1.3; float a=(.74+.2*fold+rim)*ed*k; gl_FragColor=vec4(c,clamp(a)); }`.replace('clamp(a)', 'clamp(a,0.,1.)') }));
  m.position.y = h / 2; const g = new THREE.Group(); g.add(m); Object.assign(g.userData, { update: t => U.time.value = t, open: v => U.u.value = v, k: v => U.k.value = v }); return g;
}
// soulStreams: lights that rise from all over the land and travel in high arcs to one place. n streams from radius r0..r1 to `to`; flow(T) = seconds since they began (each leaves at its own moment, then repeats).
export function soulStreams({ n = 170, trail = 26, r0 = 160, r1 = 1100, to = [0, 2, 0], lift = .34, seed = 76, size = 9, dur = 2.6, spread = 2.6, colA = '#ffd080', colB = '#6ab4ff', angle = [0, 6.2832] } = {}) {
  const r = rng(seed), P = [], A = []; for (let i = 0; i < n; i++) { const a = lerp(angle[0], angle[1], r()), R = lerp(r0, r1, Math.sqrt(r())), x = Math.cos(a) * R, z = Math.sin(a) * R, dl = r(), ph = r(), tx = (r() - .5), tz = (r() - .5); for (let j = 0; j < trail; j++) { P.push(x, 0, z); A.push(dl, j / trail, ph, R); } }
  const U = { T: { value: 0 }, to: { value: new THREE.Vector3(...to) }, size: { value: size }, k: { value: 1 }, lift: { value: lift }, dur: { value: dur }, spr: { value: spread }, A: { value: new THREE.Color(colA) }, B: { value: new THREE.Color(colB) }, sc: { value: 14 } };
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('at', new THREE.Float32BufferAttribute(A, 4));
  const m = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec4 at; uniform float T,size,k,lift,dur,spr,sc; uniform vec3 to; varying float vA,vM; void main(){ float q=T-at.x*spr; float cyc=dur+.1; float u=(q<0.?0.:mod(q,cyc))/dur; u=u-at.y*.13; float live=step(0.,q)*step(0.,u)*step(u,1.); u=clamp(u,0.,1.); float e=u*u*(3.-2.*u);
      vec3 goal=to+vec3(sin(at.z*40.)*sc,0.,cos(at.z*71.)*sc); vec3 p=mix(position,goal,e); p.y=mix(position.y,goal.y,e)+at.w*lift*4.*u*(1.-u)*(.6+.6*at.z); vM=at.z; vA=live*k*pow(1.-at.y,1.7)*smoothstep(0.,.06,u); vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=clamp(size*(1.-at.y*.7)*260./-mv.z,1.5,30.); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: 'uniform vec3 A,B; varying float vA,vM; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(A,B,vM*.7)*vA*(smoothstep(.5,0.,d)+smoothstep(.16,0.,d)),1.); }' })); m.frustumCulled = false;
  Object.assign(m.userData, { flow: T => U.T.value = T, k: v => U.k.value = v }); return m;
}
// cityOfGraves: an immense old cemetery like a city: thousands of packed brick tombs with tall plastered headstones, family vaults with small domes, narrow lanes. Original instanced model.
// clear: [[x, z, r]], lanes: [[x, halfWidth]] along z. userData.grow(R) raises everything within R of the origin (use it to fill a valley).
export function cityOfGraves({ w = 260, d = 420, n = 5200, vaults = 150, seed = 76, clear = [], lanes = [[0, 2.2]], cols = ['#bfa276', '#c9b288', '#a88a5e', '#cdc2a6', '#977a54'], domes = ['#2f8a7a', '#c9a25a', '#2d6f9a', '#d8cdb0', '#3f8f5a'], y = null } = {}) {
  const g = new THREE.Group(), r = rng(seed), bt = brickTex({ repeat: [2, 1] }); const ok = (x, z, q = 0) => !clear.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + q) && !lanes.some(([a, hw]) => Math.abs(x - a - Math.sin(z * .021 + a) * 3) < hw + q);
  const bx = (a, b, c, x = 0, yy = 0, z = 0) => new THREE.BoxGeometry(a, b, c).translate(x, yy + b / 2, z); const strip = q => { q.deleteAttribute('uv'); return q.index ? q.toNonIndexed() : q; };
  const sh = new THREE.Shape(); sh.moveTo(-.36, 0); sh.lineTo(-.36, 1.25); sh.quadraticCurveTo(-.34, 1.72, 0, 1.8); sh.quadraticCurveTo(.34, 1.72, .36, 1.25); sh.lineTo(.36, 0); sh.closePath(); const st = new THREE.ExtrudeGeometry(sh, { depth: .2, bevelEnabled: false, curveSegments: 5 }).translate(0, .3, -1.05);
  const tomb = mergeGeometries([bx(1.05, .62, 2.2), bx(.8, .22, 1.9, 0, .62)].map(strip)), stele = strip(st); stele.computeVertexNormals();
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(), S = new THREE.Vector3(), P = new THREE.Vector3(); const mk = (geo, N, o = {}) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .95, envMapIntensity: .6, ...o }), N); m.frustumCulled = false; g.add(m); return m; };
  const T = mk(tomb, n), H = mk(stele, n), pl = mk(new THREE.BoxGeometry(.5, .62, .04).translate(0, 1.35, -.82), n, { roughness: .4 }); const HY = (x, z) => y ? y(x, z) : 0; let i = 0, tries = 0;
  while (i < n && tries++ < n * 6) { const x = (r() - .5) * w, z = (r() - .5) * d; const gx = Math.round(x / 1.55) * 1.55 + (r() - .5) * .25, gz = Math.round(z / 2.9) * 2.9 + (r() - .5) * .4; if (!ok(gx, gz, .5)) continue; const s = .8 + r() * .5; E.set((r() - .5) * .04, (r() - .5) * .14, (r() - .5) * .05); Q.setFromEuler(E); P.set(gx, HY(gx, gz), gz);
    M.compose(P, Q, S.set(s, s * (.8 + r() * .6), s)); T.setMatrixAt(i, M); C.set(cols[Math.floor(r() * cols.length)]).multiplyScalar(.8 + r() * .3); T.setColorAt(i, C); const hh = r() < .28 ? .02 : s * (.75 + r() * .75); M.compose(P, Q, S.set(s, hh, s)); H.setMatrixAt(i, M); C.set(r() < .35 ? '#d2c7ae' : cols[Math.floor(r() * cols.length)]); H.setColorAt(i, C);
    M.compose(P, Q, S.set(s, r() < .5 && hh > .1 ? hh : .001, s)); pl.setMatrixAt(i, M); C.set(['#1f6a78', '#e9e0c8', '#23507e', '#2c3a34'][Math.floor(r() * 4)]); pl.setColorAt(i, C); i++; } T.count = H.count = pl.count = i;
  const room = mergeGeometries([bx(1, 1, 1), bx(1.1, .08, 1.1, 0, 1)].map(strip)), VB = mk(room, vaults), DR = mk(new THREE.SphereGeometry(.5, 20, 10, 0, 6.2832, 0, 1.5708).scale(.86, 1.05, .86), vaults, { roughness: .45, metalness: .1 }), DO = mk(new THREE.BoxGeometry(.3, .6, .03).translate(0, .3, .51), vaults, { color: '#ffffff', emissive: '#ffb45a', emissiveIntensity: .0 }), CY = mk(new THREE.CylinderGeometry(.44, .46, .2, 16, 1), vaults); i = 0; tries = 0; const V = [];
  while (i < vaults && tries++ < vaults * 20) { const x = (r() - .5) * w, z = (r() - .5) * d, s = 3.2 + r() * 2.6, hh = s * (.8 + r() * .5); if (!ok(x, z, s * .75) || V.some(([a, b, c]) => Math.hypot(a - x, b - z) < c + s)) continue; V.push([x, z, s]); Q.setFromEuler(E.set(0, Math.round(r() * 3) * 1.5708 + (r() - .5) * .1, 0)); const gy = HY(x, z) - .2; M.compose(P.set(x, gy, z), Q, S.set(s, hh, s)); VB.setMatrixAt(i, M); C.set(cols[Math.floor(r() * cols.length)]); VB.setColorAt(i, C);
    M.compose(P, Q, S.set(s, hh * .9, s)); DO.setMatrixAt(i, M); DO.setColorAt(i, C.set('#3a2a1a')); M.compose(P.set(x, gy + hh * 1.08 + s * .09, z), Q, S.set(s, s * .9, s)); CY.setMatrixAt(i, M); CY.setColorAt(i, C.set('#d8c8a4')); M.compose(P.set(x, gy + hh * 1.08 + s * .17, z), Q, S.set(s, s, s)); DR.setMatrixAt(i, M); C.set(domes[Math.floor(r() * domes.length)]); DR.setColorAt(i, C); i++; } [VB, DR, DO, CY].forEach(m => m.count = i);
  g.userData.vaults = V; g.userData.lamp = v => { DO.material.emissiveIntensity = v; }; return g;
}
// rocks: small weathered desert stones scattered as one InstancedMesh.
export function rocks({ n = 400, w = 160, d = 200, seed = 76, clear = [], col = '#a88c66', min = .08, max = .5 } = {}) {
  const r = rng(seed), m = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, flatShading: true }), n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), C = new THREE.Color(); let i = 0, k = 0;
  while (i < n && k++ < n * 8) { const x = (r() - .5) * w, z = (r() - .5) * d; if (clear.some(([a, b, c]) => Math.hypot(x - a, z - b) < c)) continue; const s = lerp(min, max, Math.pow(r(), 3)); M.compose(new THREE.Vector3(x, s * .2 - .05, z), Q.setFromEuler(E.set(r() * 3, r() * 6, r() * 3)), new THREE.Vector3(s * (.8 + r() * .8), s * .6, s)); m.setMatrixAt(i, M); m.setColorAt(i++, C.set(col).multiplyScalar(.75 + r() * .5)); } m.count = i; return m;
}

// ---------- ep77 (Kumayl ibn Ziyad's shrine, Najaf) ----------
// kumaylShrine: original model in the manner of the shrine: a wide ROUND court inside a ring of arches, a raised square hall with a porch and steps, one tall blue-and-yellow tiled dome, one minaret.
// userData: glow(v) night lights, domeAnchor, R (court radius), band (domeBand).
export function kumaylShrine({ R = 30, w = 18, h = 8.5, domeR = 6.6, minH = 36, seed = 77 } = {}) {
  const g = new THREE.Group(); const br = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d9bd92', mortar: '#a88a64', repeat: [3, 3] }), roughness: .9 }); const gold = MAT.gold();
  const tl = MAT.tile({ base: '#12589a', line: '#f6ecd0', accent: '#f0b830', repeat: [3, 2] }), dt = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1a78b8', line: '#f4ecd0', accent: '#f4c03a', repeat: [12, 6] }), roughness: .32, metalness: .12 });
  const wm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffbe62', emissiveIntensity: .25 });
  const fl = new THREE.Mesh(new THREE.CircleGeometry(R, 72).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#d8ccb0', line: '#b8a684', accent: '#2a74a4', repeat: [16, 16] }), roughness: .55 })); fl.position.y = .05; g.add(fl);
  const N = 30, aw = 2 * Math.PI * R / N, geos = [], bands = []; for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2; if (Math.abs(a) < .22 || Math.abs(a - Math.PI * 2) < .22) continue;   // a = 0 is the gate, towards +z
    const q = new THREE.ExtrudeGeometry(archShape(aw + .1, 6.4, aw * .66, 5), { depth: .9, bevelEnabled: false, curveSegments: 12 }); q.rotateY(a + Math.PI).translate(Math.sin(a) * R, 0, Math.cos(a) * R); geos.push(q);
    const b = new THREE.BoxGeometry(aw + .1, .8, 1.1); b.rotateY(a).translate(Math.sin(a) * R, 6.1, Math.cos(a) * R); bands.push(b);
    if (i % 2) { const p = new THREE.Mesh(new THREE.PlaneGeometry(aw * .66, 5), wm); p.position.set(Math.sin(a) * (R + 2.6), 2.5, Math.cos(a) * (R + 2.6)); p.rotation.y = a + Math.PI; g.add(p); } }
  g.add(new THREE.Mesh(mergeGeometries(geos), br), new THREE.Mesh(mergeGeometries(bands), tl)); const ow = new THREE.Mesh(new THREE.CylinderGeometry(R + 3, R + 3, 6.4, 72, 1, true, .24, Math.PI * 2 - .48), new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d9bd92', mortar: '#a88a64', repeat: [40, 3] }), roughness: .9, side: THREE.DoubleSide })); ow.position.y = 3.2; g.add(ow);
  const rf = new THREE.Mesh(new THREE.RingGeometry(R - .4, R + 3.1, 72, 1, .24 - Math.PI / 2, Math.PI * 2 - .48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c8ac82', roughness: 1, side: THREE.DoubleSide })); rf.position.y = 6.45; g.add(rf);
  const zc = -6, py = 1.5; const bs = new THREE.Mesh(new THREE.BoxGeometry(w + 3, py, w + 7), br); bs.position.set(0, py / 2, zc + 2); g.add(bs); for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(8, py * (1 - i / 8), .5), br); s.position.set(0, py * (1 - i / 8) / 2, zc + w / 2 + 5.7 + i * .45); g.add(s); }
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), br); hall.position.set(0, py + h / 2, zc); g.add(hall); const zf = zc + w / 2 + 3.2; const pr = arcade({ n: 5, w: w / 5, h: h * .82, aw: w / 5 * .72, ah: h * .64, depth: .8, mat: br, trim: tl }); pr.position.set(0, py, zf); g.add(pr); const prf = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .4, 4), br); prf.position.set(0, py + h * .84, zf - 1.6); g.add(prf);
  const iw = archWall({ w: 6.4, h: h * 1.12, aw: 3.9, ah: h * .88, depth: 1.3, mat: tl, trim: gold }); iw.position.set(0, py, zf + .2); g.add(iw); const dw = new THREE.Mesh(new THREE.PlaneGeometry(w * .9, h * .62), wm); dw.position.set(0, py + h * .31, zc + w / 2 + .06); g.add(dw);
  const cb = calligraphyBand({ w: w * .98, h: .95, seed }); cb.position.set(0, py + h - .7, zc + w / 2 + .12); g.add(cb); const dm = dome({ r: domeR, h: domeR * 1.55, drumH: domeR * .8, onion: 1.07, mat: dt, drumMat: tl, ribs: 0, windows: 12 }); dm.position.set(0, py + h, zc); g.add(dm); const bd = domeBand({ r: domeR * 1.015, h: 1.25, seed, base: '#0c2f66', glow: .7 }); bd.position.set(0, py + h + domeR * .72, zc); bd.userData.reveal(1); g.add(bd);
  const mn = minaret({ h: minH, r: 1.5, tile: MAT.tile({ base: '#1a6aa8', line: '#f4ecd0', accent: '#f0b830', repeat: [3, 10] }), gold, mat: br, balconies: 1 }); mn.position.set(w / 2 + 3.4, 0, zc + w / 2); g.add(mn);
  const L = new THREE.PointLight('#ffc47a', 0, 70, 1.4); L.position.set(0, 7.5, zf + 7); g.add(L); const an = new THREE.Object3D(); an.position.set(0, py + h + domeR * 2.6, zc); g.add(an); const L2 = new THREE.PointLight('#9fd0ff', 0, 40, 1.4); L2.position.set(-9, py + h + 8, zc + 10); g.add(L2);
  g.userData = { domeAnchor: an, R, band: bd, dome: dm, glow: v => { wm.emissiveIntensity = .2 + .8 * clamp(v); L.intensity = 46 * clamp(v); L2.intensity = 160 * clamp(v); } }; return g;
}
// softTex: gaussian glow without the visible rim that glowTex leaves at large sizes (use it for halos over 1 m on dark backgrounds)
export const softTex = (rgb = '255,226,160') => canvasTex(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); for (let i = 0; i <= 24; i++) { const r = i / 24; q.addColorStop(r, `rgba(${rgb},${Math.max(0, (Math.exp(-5.2 * r * r) - Math.exp(-5.2)) / (1 - Math.exp(-5.2))) * (1 - r)})`); } g.clearRect(0, 0, w, h); g.fillStyle = q; g.fillRect(0, 0, w, h); });
// awning: an open Bedouin lean-to: sagging dark cloth roof on poles, a back cloth, ropes, a rug. Open to +z.
export function awning({ w = 6, d = 3.6, hf = 2.75, hb = 1.7, col = '#2e2018', stripe = '#7a5a3a', seed = 77 } = {}) {
  const g = new THREE.Group(); const tex = canvasTex(256, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = stripe; [40, 52, 120, 128, 136, 204, 216].forEach((x, i) => c.fillRect(x, 0, i === 3 ? 5 : 3, H)); const r = rng(seed); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${r() * .18})`; c.fillRect(r() * W, r() * H, 1 + r() * 8, 1); } });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 1, side: THREE.DoubleSide }); const roof = new THREE.PlaneGeometry(w, d, 24, 12).rotateX(-Math.PI / 2), p = roof.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = p.getZ(i) / d + .5; p.setY(i, lerp(hb, hf, v) - .26 * Math.sin((u * 2 % 1) * Math.PI) * (.4 + .6 * Math.sin(v * Math.PI))); } roof.computeVertexNormals(); g.add(new THREE.Mesh(roof, m));
  const back = new THREE.PlaneGeometry(w, hb, 30, 1), q = back.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 5) * .07); back.computeVertexNormals(); const bk = new THREE.Mesh(back, m); bk.position.set(0, hb / 2, -d / 2); g.add(bk); const wd = MAT.wood(), geo = [];
  const pole = (x0, y0, z0, x1, y1, z1, r) => { const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), l = a.distanceTo(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 6), wd); c.position.copy(a).lerp(b, .5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); };
  [-1, 0, 1].forEach(s => { if (s) pole(s * w / 2, 0, d / 2, s * w / 2, hf + .12, d / 2, .05); pole(s * w / 2, 0, -d / 2, s * w / 2, hb + .1, -d / 2, .05); if (s) pole(s * w / 2, hf, d / 2, s * w / 2 * 1.7, 0, d / 2 + 1.4, .012); });
  const rg = rug({ w: w * .7, d: d * .62, seed, base: '#5a1a1a', field: '#7a2c22', border: '#1e2a4a' }); rg.position.y = .03; g.add(rg); return g;
}
// windowLamps: warm house lights over a town at night. pts = [[x, y, z], ...]; wave(r, mode) with mode 'out' = every lamp nearer than r is dark (a wave of darkness from `from`), 'in' = every lamp nearer than r is lit.
export function windowLamps({ pts = [], from = [0, 0], size = 30, color = '#ffb552', seed = 77, soft = 14, max = 40 } = {}) {
  const r = rng(seed), P = [], D = [], H = []; pts.forEach(([x, y, z]) => { P.push(x, y, z); D.push(Math.hypot(x - from[0], z - from[1]) + (r() - .5) * 16); H.push(r()); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('dist', new THREE.Float32BufferAttribute(D, 1)); g.setAttribute('rnd', new THREE.Float32BufferAttribute(H, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { size: { value: size }, color: { value: new THREE.Color(color) }, rad: { value: 0 }, mode: { value: 0 }, time: { value: 0 }, k: { value: 1 }, soft: { value: soft }, mx: { value: max } },
    vertexShader: 'attribute float dist,rnd; uniform float size,rad,mode,time,soft,mx; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float s=smoothstep(rad-soft,rad+soft,dist); float lit=mode<.5?s:1.-s; float edge=1.-abs(s-.5)*2.; vA=lit*(.78+.22*sin(time*(3.+rnd*5.)+rnd*40.))+(mode>.5?edge*.8:edge*.35*step(.5,rnd)); gl_PointSize=min(size*(.7+.6*rnd)*(300./-mv.z),mx); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform vec3 color; uniform float k; varying float vA; void main(){ float d=length(gl_PointCoord-.5); float c=smoothstep(.5,0.,d); gl_FragColor=vec4(color*vA*k*pow(c,2.2)*.9+vec3(1.,.9,.7)*vA*k*pow(c,9.)*1.2,1.); }' });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.userData.update = t => { m.uniforms.time.value = t; }; p.userData.wave = (rd, mode = 'out') => { m.uniforms.rad.value = rd; m.uniforms.mode.value = mode === 'out' ? 0 : 1; }; p.userData.k = v => { m.uniforms.k.value = v; }; return p;
}
// heartLight: a small light carried in a dark figure's chest ("these hearts are vessels"); k(v) strength. Add it to the figure (h = figure height; z > 0 = in front of the chest).
export function heartLight({ h = 1.72, color = '255,226,160', light = 5 } = {}) {
  const g = new THREE.Group(); const sp = (s, o) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(color), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: o })); q.scale.setScalar(s); g.add(q); return q; }; const a = sp(h * .26, 1), b = sp(h * 1.0, .5); g.position.set(0, h * .66, h * .16);
  const L = new THREE.PointLight('#ffdf9c', 0, 9, 1.5); L.position.z = .5; g.add(L); g.userData.k = v => { a.material.opacity = Math.min(1, v); b.material.opacity = .4 * v; L.intensity = light * v; g.visible = v > .003; }; g.userData.k(0); return g;
}

// ---------- ep78 (Maytham al-Tammar, Kufa): datePalm, pour, clayJar, dateStall, gallowsTrunk, crossLight, maythamShrine ----------
// datePalm: ONE detailed date palm for close shots (palmGrove is for distance): ringed trunk with cut leaf bases, feathered fronds that sway, hanging clusters of dates.
// h = trunk height; userData.glow(v) lights it gold from within, grow(u) scales it from a young palm (u 0) to full size (u 1), crownY, crown (group).
export function datePalm({ h = 6.4, r = .24, n = 34, len = 3.1, clusters = 7, seed = 78 } = {}) {
  const g = new THREE.Group(), rd = rng(seed), body = new THREE.Group(); g.add(body);
  const bark = new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, (c, W, H) => { c.fillStyle = '#7a5a3a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rd() < .5 ? '40,24,12' : '190,150,100'},${rd() * .28})`; c.fillRect(rd() * W, rd() * H, 1 + rd() * 2, 4 + rd() * 14); } }), color: '#c8a888', roughness: 1, emissive: '#ffb84a', emissiveIntensity: 0 });
  const tg = [], N = Math.round(h / .17); for (let i = 0; i < N; i++) { const u = i / N, y = u * h, rr = r * (1.25 - .35 * Math.min(1, u * 3)) * (1 + .1 * (rd() - .5)); tg.push(new THREE.CylinderGeometry(rr * 1.16, rr * .94, h / N * 1.12, 11).rotateY(rd() * 6).translate(Math.sin(u * 2.2) * .12, y + h / N / 2, 0));
    if (u > .1) for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283 + i * 1.1; tg.push(new THREE.BoxGeometry(.11, .15, .07).rotateX(-.55).rotateY(Math.PI / 2 - a).translate(Math.sin(u * 2.2) * .12 + Math.cos(a) * rr * 1.08, y + h / N * .9, Math.sin(a) * rr * 1.08)); } }
  const trunk = new THREE.Mesh(mergeGeometries(tg.map(q => q.index ? q.toNonIndexed() : q)), bark); body.add(trunk); const tx = Math.sin(2.2) * .12; const crown = new THREE.Group(); crown.position.set(tx, h, 0); body.add(crown);
  const lm = new THREE.MeshStandardMaterial({ color: '#5d8436', roughness: .7, side: THREE.DoubleSide, emissive: '#ffc04a', emissiveIntensity: 0, vertexColors: true }); const pos = [], col = [], layers = [[], []];
  for (let f = 0; f < n; f++) { const a = f * 2.39996, up = 1 - f / n, L = len * (.82 + rd() * .3), el = lerp(-.25, 1.25, Math.pow(up, .8)) + (rd() - .5) * .15, P = []; let x = 0, y = 0, e = el; const S = 15; for (let i = 0; i <= S; i++) { P.push([x, y]); x += Math.cos(e) * L / S; y += Math.sin(e) * L / S; e -= (.11 + .055 * (1 - up)); }
    const ca = Math.cos(a), sa = Math.sin(a), W = (x, y, z) => [x * ca - z * sa, y, x * sa + z * ca], sh = .7 + rd() * .5; const tri = (A, B, C, c) => { pos.push(...W(...A), ...W(...B), ...W(...C)); for (let i = 0; i < 3; i++) col.push(c[0], c[1], c[2]); };
    for (let i = 0; i < S; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], w = .03 * (1 - i / S) + .008; tri([x0, y0, -w], [x0, y0, w], [x1, y1, w], [.95, .85, .45]); tri([x0, y0, -w], [x1, y1, w], [x1, y1, -w], [.95, .85, .45]);
      if (i > 1) for (let q = 0; q < 3; q++) { const m = q / 3, bx = lerp(x0, x1, m), by = lerp(y0, y1, m), ll = L * .2 * Math.sin(Math.PI * Math.min(.96, (i + m) / S * .86 + .12)); [-1, 1].forEach(s => tri([bx, by, 0], [bx + .055, by + .01, 0], [bx + ll * .62, by - ll * .22 + .05 * rd(), s * ll * .78], [sh * (.8 + rd() * .3), sh, sh * .75])); } } }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); lg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); lg.computeVertexNormals(); const leaves = new THREE.Mesh(lg, lm); crown.add(leaves);
  const dm = new THREE.MeshStandardMaterial({ color: '#b05a1e', roughness: .38, emissive: '#ff9a2a', emissiveIntensity: .08 }), st = new THREE.MeshStandardMaterial({ color: '#d89a3a', roughness: .7 }), dg = [], sg = []; for (let c = 0; c < clusters; c++) { const a = c / clusters * 6.283 + .4, R = .52, cx = Math.cos(a) * R, cz = Math.sin(a) * R, cy = -.62; sg.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(cx * 1.1, .15, cz * 1.1), new THREE.Vector3(cx, cy + .3, cz)), 8, .018, 5)); for (let i = 0; i < 60; i++) { const v = rd(), q = rd() * 6.283, w = .17 * Math.sin(Math.PI * (.15 + v * .8)); dg.push(new THREE.SphereGeometry(.036, 6, 5).scale(1, 1.5, 1).translate(cx + Math.cos(q) * w, cy + .3 - v * .62, cz + Math.sin(q) * w)); } }
  if (clusters) { crown.add(new THREE.Mesh(mergeGeometries(dg), dm), new THREE.Mesh(mergeGeometries(sg), st)); }
  g.userData = { crown, crownY: h, trunk, leaves, glow: v => { bark.emissiveIntensity = .22 * v; lm.emissiveIntensity = .3 * v; dm.emissiveIntensity = .08 + .8 * v; }, grow: u => body.scale.set(lerp(.72, 1, u), lerp(.42, 1, u), lerp(.72, 1, u)), update: t => { crown.rotation.z = Math.sin(t * .9 + seed) * .022; crown.rotation.x = Math.cos(t * .7 + seed) * .018; } }; return g;
}
// pour: a stream of water from a (the jar's lip) to b (the ground): falling drops on a parabola, a splash ring and a wet patch. userData.set(a, b), k(v) strength; update(t) by tick.
export function pour({ n = 900, seed = 78, color = '#bfe0f6' } = {}) {
  const g = new THREE.Group(), r = rng(seed), P = new Float32Array(n * 3), O = []; for (let i = 0; i < n; i++) O.push([r(), (r() - .5), (r() - .5), r()]); const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); const m = new THREE.PointsMaterial({ color, size: .06, transparent: true, opacity: .5, depthWrite: false, map: glowTex('rgba(255,255,255,1)', 'rgba(190,225,255,0)') }); const p = new THREE.Points(bg, m); p.frustumCulled = false; g.add(p);
  const wet = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#3c2a1a', roughness: .12, metalness: .35, transparent: true, opacity: .75, depthWrite: false })); wet.position.y = .03; g.add(wet); let A = [0, 1, 0], B = [1, 0, 0], K = 1;
  g.userData.set = (a, b) => { A = a; B = b; wet.position.set(b[0], b[1] + .03, b[2]); }; g.userData.k = v => { K = v; p.visible = v > .02; }; g.userData.wet = v => { wet.scale.setScalar(Math.max(.001, v)); }; g.userData.wet(.7);
  g.userData.update = t => { for (let i = 0; i < n; i++) { const o = O[i]; let u = (o[0] + t * 1.9) % 1; const spl = o[3] > .72; let x, y, z; if (!spl) { x = lerp(A[0], B[0], u); z = lerp(A[2], B[2], u); y = lerp(A[1], B[1], u * u * .8 + u * .2) + .05 * Math.sin(u * 3.14); const w = .02 + .05 * u; x += o[1] * w; z += o[2] * w; } else { const a = o[1] * 6.283, d = u * (.15 + .4 * (o[2] + .5)); x = B[0] + Math.cos(a) * d; z = B[2] + Math.sin(a) * d; y = B[1] + .32 * 4 * u * (1 - u) * (.4 + o[2] + .5); } P[i * 3] = x; P[i * 3 + 1] = o[0] > K ? -99 : y; P[i * 3 + 2] = z; } bg.attributes.position.needsUpdate = true; }; return g;
}
// clayJar: an unglazed water jar (mouth at +y, lip at y = h).
export function clayJar({ h = .42, col = '#a8683e' } = {}) { const pr = [[0, 0], [.2, .02], [.36, .28], [.38, .5], [.26, .74], [.15, .86], [.2, 1], [.16, 1], [.11, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h)); const j = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(28), 24), new THREE.MeshStandardMaterial({ color: col, roughness: .85, side: THREE.DoubleSide })); const g = new THREE.Group(); g.add(j); const hd = new THREE.Mesh(new THREE.TorusGeometry(h * .13, h * .025, 6, 14, Math.PI), j.material); hd.position.set(h * .27, h * .74, 0); hd.rotation.z = -Math.PI / 2.4; g.add(hd); return g; }
// dateStall: a date seller's stand: low wooden table with round trays heaped with dates, palm-leaf baskets in front, a striped cloth canopy on poles, a lantern. Faces +z. userData.lamp(v) 0..1, seller = [x, y, z] (stand behind the table).
export function dateStall({ w = 2.6, seed = 78, cloth = ['#8a2a20', '#e8d4a8'], canopy = true } = {}) {
  const g = new THREE.Group(), r = rng(seed), wd = MAT.wood(); const tb = new THREE.Mesh(new THREE.BoxGeometry(w, .08, .95), wd); tb.position.y = .74; g.add(tb); [-1, 1].forEach(s => [-1, 1].forEach(q => { const l = new THREE.Mesh(new THREE.BoxGeometry(.08, .74, .08), wd); l.position.set(s * (w / 2 - .1), .37, q * .38); g.add(l); }));
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(w, .5), new THREE.MeshStandardMaterial({ map: canvasTex(256, 64, (c, W, H) => { for (let i = 0; i < 16; i++) { c.fillStyle = cloth[i % 2]; c.fillRect(i * W / 16, 0, W / 16 + 1, H); } }), roughness: 1, side: THREE.DoubleSide })); cl.position.set(0, .5, .49); g.add(cl);
  const bs = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c89a58', mortar: '#8a6030', repeat: [10, 4] }), roughness: 1 }), hs = []; const heap = (x, y, z, R, H) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.04, R * .86, .09, 24), bs); t.position.set(x, y + .045, z); g.add(t); hs.push([x, y + .07, z, R, H]); };
  heap(-w * .32, .78, .05, .36, .3); heap(0, .78, .05, .38, .36); heap(w * .32, .78, .05, .36, .3); [[-w * .36, .95], [w * .1, 1.05], [w * .42, .92]].forEach(([x, z], i) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.33, .25, .36, 20, 1, true), bs); b.position.set(x, .18, z); g.add(b); hs.push([x, .3, z, .3, .2]); });
  const N = 230, im = new THREE.InstancedMesh(new THREE.SphereGeometry(.036, 7, 5).scale(1, .82, 1.6), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .28, metalness: .05 }), N * hs.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(1, 1, 1), C = new THREE.Color(); let k = 0;
  hs.forEach(([x, y, z, R, H]) => { const base = r() < .5 ? '#5a2410' : '#a85a1c'; const core = new THREE.Mesh(new THREE.ConeGeometry(R * .92, H * .92, 20), new THREE.MeshStandardMaterial({ color: '#3a180a', roughness: 1 })); core.position.set(x, y + H * .46, z); g.add(core); for (let i = 0; i < N; i++) { const u = Math.sqrt(r()), a = r() * 6.283; Q.setFromEuler(new THREE.Euler(r() * .8, r() * 6.283, r() * .8)); S.setScalar(.95 + r() * .4); M.compose(new THREE.Vector3(x + Math.cos(a) * R * .94 * u, y + H * (1 - u) + .015, z + Math.sin(a) * R * .94 * u), Q, S); im.setMatrixAt(k, M); im.setColorAt(k++, C.set(base).offsetHSL((r() - .5) * .02, 0, (r() - .5) * .09)); } }); g.add(im);
  if (canopy) { const cp = new THREE.PlaneGeometry(w + .7, 2.1, 20, 6).rotateX(-Math.PI / 2 + .16), p = cp.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - .12 * Math.sin((p.getX(i) / (w + .7) + .5) * Math.PI * 3) ** 2); cp.computeVertexNormals(); const cm = new THREE.Mesh(cp, new THREE.MeshStandardMaterial({ map: canvasTex(256, 64, (c, W, H) => { for (let i = 0; i < 12; i++) { c.fillStyle = cloth[i % 2]; c.fillRect(i * W / 12, 0, W / 12 + 1, H); } }), roughness: 1, side: THREE.DoubleSide })); cm.position.set(0, 2.42, .05); g.add(cm); [-1, 1].forEach(s => [-1, 1].forEach(q => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.035, .04, 2.4 - q * .1, 6), wd); l.position.set(s * (w / 2 + .15), 1.2, q * .9); g.add(l); })); }
  const ln = lantern({ intensity: 1, dist: 9, size: .2, seed }); ln.position.set(w * .3, 1.75, .55); g.add(ln); let K = 1; g.userData.lamp = v => { K = v; }; g.userData.seller = [0, 0, -.85]; g.userData.lantern = ln; const u0 = ln.userData.update; ln.userData.update = null; g.userData.update = t => { if (u0) u0(t); ln.traverse(o => { if (o.isPointLight) o.intensity = 7 * K; }); ln.visible = K > .02; }; return g;
}
// gibbetLight: strokes of light laid over a trunk: post, ONE-SIDED beam with a brace and a hanging rope end ("the tree he was to be hung on", a sign only). Never a two-armed beam: in light it reads as a Christian cross.
// dir = side of the beam (+1 / -1); draw(u): post climbs, then beam and brace run out; k(v).
export function gibbetLight({ y = 4.2, w = 1.7, th = .09, dir = -1, color = '#ff9a3a', rgb = '255,130,50' } = {}) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }); const seg = () => { const q = new THREE.Mesh(new THREE.BoxGeometry(th, 1, th), m); g.add(q); return q; }, U3 = new THREE.Vector3(0, 1, 0);
  const put = (q, a, b, u) => { u = clamp(u); const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b).lerp(A, 1 - u); q.visible = u > .01; q.position.copy(A).lerp(B, .5); q.scale.y = Math.max(.001, A.distanceTo(B)); if (u > .01) q.quaternion.setFromUnitVectors(U3, B.sub(A).normalize()); }; const S = [seg(), seg(), seg(), seg()]; S[3].scale.set(.5, 1, .5); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(rgb), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .5 })); h.position.set(dir * w * .45, y - .2, 0); g.add(h); let U = 0, K = 1;
  const ap = () => { put(S[0], [0, .1, 0], [0, y + .25, 0], U / .45); put(S[1], [0, y, 0], [dir * w, y, 0], (U - .4) / .35); put(S[2], [0, y - w * .5, 0], [dir * w * .5, y, 0], (U - .55) / .3); put(S[3], [dir * w * .9, y, 0], [dir * w * .9, y - .95, 0], (U - .75) / .25); h.scale.set(w * 2.6 * U + .01, 3.2 * U + .01, 1); m.opacity = K; h.material.opacity = .4 * K * U; g.visible = U > .005 && K > .005; }; g.userData = { draw: u => { U = clamp(u); ap(); }, k: v => { K = v; ap(); } }; ap(); return g;
}
// gallowsTrunk: the cut palm trunk set up as a gibbet: a one-sided wooden beam with a brace, ropes round the trunk. NEVER put a figure on it: the man is only a small light (heartLight-like) at the beam. userData.top [x, y, z], light(v).
export function gallowsTrunk({ h = 5.2, w = 2.7, seed = 78 } = {}) {
  const p = datePalm({ h, n: 0, clusters: 0, seed }); const g = new THREE.Group(); p.userData.leaves.visible = false; p.userData.update = null; g.add(p); const wd = MAT.wood(); const b = new THREE.Mesh(new THREE.BoxGeometry(w * .75, .2, .2), wd); b.position.set(.08 - w * .3, h * .95, 0); g.add(b); const bc = new THREE.Mesh(new THREE.BoxGeometry(.13, 1.35, .13), wd); bc.position.set(-.42, h * .85, 0); bc.rotation.z = .82; g.add(bc); const re = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .8, 6), new THREE.MeshStandardMaterial({ color: '#a88a5a', roughness: 1 })); re.position.set(.08 - w * .62, h * .95 - .4, 0); g.add(re); const rp = new THREE.MeshStandardMaterial({ color: '#a88a5a', roughness: 1 }); for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.33, .025, 6, 20), rp); t.rotation.set(Math.PI / 2 + (i % 2 ? .5 : -.5), 0, 0); t.position.set(.08, h * .86 + (i - 2) * .035, .05); g.add(t); }
  const sp = (s, o, c) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o })); q.scale.setScalar(s); q.position.set(.08, h * .86, .4); g.add(q); return q; }; const a = sp(.8, 1, '255,240,205'), c = sp(3.6, .5, '255,205,120'); const L = new THREE.PointLight('#ffdf9c', 0, 26, 1.4); L.position.set(.08, h * .86, 1); g.add(L); g.userData = { top: [.08, h * .86, .4], light: v => { a.material.opacity = Math.min(1, v); c.material.opacity = .55 * v; L.intensity = 26 * v; } }; g.userData.light(0); return g;
}
// maythamShrine: original model in the manner of the shrine beside the Kufa mosque: arcaded court open to +z, a tiled iwan between two tall minarets, a wide hall and one large turquoise dome with a script band. glow(v) for night, domeAnchor.
export function maythamShrine({ w = 34, d = 20, h = 8, domeR = 7.4, minH = 34, court = 26, seed = 78 } = {}) {
  const g = new THREE.Group(), br = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#e2c79c', mortar: '#b8966a', repeat: [5, 3] }), roughness: .9 }), gold = MAT.gold(), tl = MAT.tile({ base: '#0f6f7c', line: '#f6ecd0', accent: '#e8b84a', repeat: [3, 2] }), dt = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1d9aa4', line: '#e9f2e4', accent: '#f0c050', repeat: [14, 7] }), roughness: .28, metalness: .14 }), wm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffbe62', emissiveIntensity: .2 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w + 8, court + 6).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#b8a888', line: '#94815e', accent: '#2a8a94', repeat: [12, 9] }), roughness: .5 })); fl.position.set(0, .05, court / 2); g.add(fl); const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), br); hall.position.set(0, h / 2, -d / 2); g.add(hall);
  const n = 4, aw = (w / 2 - 4.4) / n; [-1, 1].forEach(s => { const ar = arcade({ n, w: aw, h: h * .9, aw: aw * .72, ah: h * .68, depth: .9, mat: br, trim: tl }); ar.position.set(s * (4.4 + aw * n / 2), 0, 1.6); g.add(ar); const dk = new THREE.Mesh(new THREE.PlaneGeometry(aw * n, h * .7), wm); dk.position.set(s * (4.4 + aw * n / 2), h * .35, .06); g.add(dk); const rf = new THREE.Mesh(new THREE.BoxGeometry(aw * n, .35, 2.4), br); rf.position.set(s * (4.4 + aw * n / 2), h * .9, 1); g.add(rf); const cb = calligraphyBand({ w: aw * n * .98, h: .8, seed: seed + s }); cb.position.set(s * (4.4 + aw * n / 2), h - .5, 2.2); g.add(cb);
    const sa = arcade({ n: 5, w: court / 5, h: h * .72, aw: court / 5 * .7, ah: h * .55, depth: .9, mat: br, trim: tl }); sa.rotation.y = -s * Math.PI / 2; sa.position.set(s * (w / 2 + 2), 0, court / 2 + .5); g.add(sa); const bk = new THREE.Mesh(new THREE.BoxGeometry(.6, h * .72, court), br); bk.position.set(s * (w / 2 + 5), h * .36, court / 2 + .5); g.add(bk); const rt = new THREE.Mesh(new THREE.BoxGeometry(3.6, .35, court), br); rt.position.set(s * (w / 2 + 3.5), h * .72, court / 2 + .5); g.add(rt);
    const mn = minaret({ h: minH, r: 1.45, tile: MAT.tile({ base: '#137a86', line: '#f4ecd0', accent: '#f0b830', repeat: [3, 10] }), gold, mat: br, balconies: 1 }); mn.position.set(s * (w / 2 + 1), 0, .6); g.add(mn); });
  const iw = archWall({ w: 8.8, h: h * 1.42, aw: 5.4, ah: h * 1.08, depth: 2, mat: tl, trim: gold }); iw.position.set(0, 0, 2.2); g.add(iw); const dw = new THREE.Mesh(new THREE.PlaneGeometry(5.6, h * 1.05), wm); dw.position.set(0, h * .52, 1.3); g.add(dw); const ib = calligraphyBand({ w: 8.2, h: 1, seed }); ib.position.set(0, h * 1.3, 3.3); g.add(ib);
  const dm = dome({ r: domeR, h: domeR * 1.42, drumH: domeR * .72, onion: 1.08, mat: dt, drumMat: tl, ribs: 0, windows: 14 }); dm.position.set(0, h, -d / 2); g.add(dm); const bd = domeBand({ r: domeR * 1.02, h: 1.5, seed, base: '#0b3a5c', glow: .7 }); bd.position.set(0, h + domeR * .64, -d / 2); bd.userData.reveal(1); g.add(bd); const L = new THREE.PointLight('#ffc47a', 0, 80, 1.3); L.position.set(0, 7, 12); g.add(L); const L2 = new THREE.PointLight('#a8e4ff', 0, 60, 1.3); L2.position.set(-13, h + 10, 9); g.add(L2); const an = new THREE.Object3D(); an.position.set(0, h + domeR * 2.7, -d / 2); g.add(an);
  g.userData = { domeAnchor: an, dome: dm, band: bd, glow: v => { wm.emissiveIntensity = .12 + .42 * clamp(v); L.intensity = 20 * clamp(v); L2.intensity = 110 * clamp(v); } }; return g;
}

// ---------- ep79 (Shahid Awwal and al-Lum'a: seven days, a closed door): ablaqWall, studyRoom, studyDoor, ironGate, quill, daySuns, brickBurst, damascusMosque, citadel ----------
// ablaqTex: Damascene walls of alternating honey and dark stone courses.
export const ablaqTex = ({ a = '#b0946a', b = '#6e4a36', courses = 8, repeat = [1, 1], seed = 79 } = {}) => canvasTex(512, 512, (c, W, H) => { const r = rng(seed), ch = H / courses; for (let i = 0; i < courses; i++) { c.fillStyle = i % 2 ? b : a; c.fillRect(0, i * ch, W, ch); let x = -(i % 2) * 40; while (x < W) { const w = 84 + r() * 50; c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,240,210'},${r() * .1})`; c.fillRect(x, i * ch, w, ch); c.strokeStyle = 'rgba(40,24,12,.42)'; c.lineWidth = 3; c.strokeRect(x, i * ch, w, ch); x += w; } } for (let i = 0; i < 1600; i++) { c.fillStyle = `rgba(30,16,8,${r() * .08})`; c.fillRect(r() * W, r() * H, 2 + r() * 7, 2 + r() * 4); } }, { repeat });
// studyDoor: a tall double-leaf carved wooden door in a pointed stone frame (original geometric star panels, iron studs, two ring knockers).
// open(u) swings the leaves in (-z), seam(v, col) lights the slit under and between the leaves, feet(list) puts shadows in the slit under the door: [[x -1..1, k 0..1], ...]. Origin = threshold centre, facing +z.
export function studyDoor({ w = 2.5, h = 4, seed = 79 } = {}) {
  const g = new THREE.Group(); const tex = canvasTex(512, 1024, (c, W, H) => { c.fillStyle = '#6b3f20'; c.fillRect(0, 0, W, H); const r = rng(seed); for (let i = 0; i < 260; i++) { c.strokeStyle = `rgba(${r() < .5 ? '30,14,6' : '190,130,70'},${.05 + r() * .12})`; c.lineWidth = 1 + r() * 3; const x = r() * W; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + r() * 14, H * .3, x - r() * 14, H * .7, x, H); c.stroke(); }
    for (let k = 0; k < 4; k++) { const y0 = 40 + k * 240, ph = 214; c.fillStyle = 'rgba(30,14,6,.38)'; c.fillRect(44, y0, W - 88, ph); c.strokeStyle = '#a06a38'; c.lineWidth = 8; c.strokeRect(44, y0, W - 88, ph); c.save(); c.beginPath(); c.rect(48, y0 + 4, W - 96, ph - 8); c.clip(); c.strokeStyle = '#b57c44'; c.lineWidth = 6; const cy = y0 + ph / 2;
      for (const cx of [W * .27, W * .73, W * .5]) for (let q = 0; q < 2; q++) { c.save(); c.translate(cx, cy); c.rotate(q * Math.PI / 4); c.strokeRect(-56, -56, 112, 112); c.restore(); } c.restore(); } });
  const lm = new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 2, roughness: .62 }), iron = new THREE.MeshStandardMaterial({ color: '#2c2620', metalness: .8, roughness: .42 }), brass = new THREE.MeshStandardMaterial({ color: '#b98a3e', metalness: .9, roughness: .35 });
  const lw = w / 2 - .015; const leaves = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * w / 2, 0, 0); const sh = new THREE.Shape(); const H0 = h * .72; sh.moveTo(0, .06); sh.lineTo(-s * lw, .06); sh.lineTo(-s * lw, h * .985); sh.quadraticCurveTo(-s * lw * .12, h * .93, 0, H0); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: .12, bevelEnabled: false, curveSegments: 10 }); const uv = geo.attributes.uv, ps = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, Math.abs(ps.getX(i)) / lw, ps.getY(i) / h); p.add(new THREE.Mesh(geo, lm));
    const st = new THREE.InstancedMesh(new THREE.SphereGeometry(.035, 8, 6), iron, 40), M = new THREE.Matrix4(); let n = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { M.setPosition(-s * lw * (.1 + i * .16), .16 + j * h * .165, .13); st.setMatrixAt(n++, M); } st.count = n; p.add(st);
    const kn = new THREE.Group(); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .04, 16).rotateX(Math.PI / 2), brass); const rg = new THREE.Mesh(new THREE.TorusGeometry(.105, .022, 8, 24), brass); rg.position.set(0, -.1, .05); kn.add(pl, rg); kn.position.set(-s * lw * .82, h * .42, .15); p.add(kn); p.userData.ring = rg; g.add(p); return p; });
  const fr = archWall({ w: w + 1.1, h: h + .8, aw: w, ah: h, depth: .5, mat: new THREE.MeshStandardMaterial({ map: ablaqTex({ courses: 9, seed, repeat: [.3, .3] }), roughness: .9 }) }); fr.position.z = .05; g.add(fr);
  const sm = new THREE.MeshBasicMaterial({ color: '#ffdf9c', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), slit = new THREE.Mesh(new THREE.PlaneGeometry(w, .07), sm); slit.position.set(0, .035, .14); g.add(slit); const mid = new THREE.Mesh(new THREE.PlaneGeometry(.035, h * .95), sm); mid.position.set(0, h * .48, .135); g.add(mid);
  const fm = new THREE.MeshBasicMaterial({ map: glowTex('rgba(255,226,160,.9)'), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), pool = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.5, 2.6), fm); pool.rotation.x = -Math.PI / 2; pool.position.set(0, .035, .55); g.add(pool);
  const feet = Array.from({ length: 4 }, () => { const o = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: '#050302', transparent: true, opacity: 0 }); [-1, 1].forEach(q => { const f = new THREE.Mesh(new THREE.PlaneGeometry(.17, .075), m); f.position.set(q * .13, .036, .15); o.add(f); const sw = new THREE.Mesh(new THREE.PlaneGeometry(.2, 1.15), m); sw.rotation.x = -Math.PI / 2; sw.position.set(q * .13, .04, .72); o.add(sw); }); o.userData.m = m; g.add(o); return o; });
  g.userData = { leaves, open: u => leaves.forEach((p, i) => { p.rotation.y = (i ? -1 : 1) * 1.35 * clamp(u); }), seam: (v, col) => { if (col) { sm.color.set(col); fm.color.set(col); } sm.opacity = clamp(v); fm.opacity = .8 * clamp(v); }, feet: L => feet.forEach((o, i) => { const q = L[i]; o.visible = !!q && q[1] > .01; if (o.visible) { o.position.x = q[0] * w / 2; o.userData.m.opacity = .9 * q[1]; } }), knock: a => leaves[1].userData.ring.rotation.x = -a }; g.userData.feet([]); return g;
}
// studyRoom: a scholar's room in old Damascus: ablaq walls, painted beam ceiling, two bookshelves, wall lamp niches, a lattice window on the -x wall, the studyDoor in the back wall (-z), rug. Open to +z.
// userData: door, day(u, k) = the sun patch and shaft from the window at time of day u 0..1 (k strength), win (sky plane colour), lamps.
export function studyRoom({ w = 7.2, d = 8, h = 5, seed = 79 } = {}) {
  const g = new THREE.Group(); const mk = (rx, ry) => new THREE.MeshStandardMaterial({ map: ablaqTex({ repeat: [rx, ry], seed }), roughness: .92 }); const wm = mk(2, 1);
  const fl = tiledFloor({ w, d, base: '#c8b08a', line: '#6a4a30', accent: '#7a3a24', rep: 5 }); fl.position.y = .01; g.add(fl); const dw = 2.5, dh = 4;
  const bh = new THREE.Shape(); bh.moveTo(-w / 2, 0); bh.lineTo(w / 2, 0); bh.lineTo(w / 2, h); bh.lineTo(-w / 2, h); bh.closePath(); const ho = new THREE.Path(); ho.moveTo(-dw / 2 - .3, 0); ho.lineTo(dw / 2 + .3, 0); ho.lineTo(dw / 2 + .3, dh + .4); ho.lineTo(-dw / 2 - .3, dh + .4); ho.closePath(); bh.holes.push(ho); const bg = new THREE.ShapeGeometry(bh); const uv = bg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / h, uv.getY(i) / h); const back = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ map: ablaqTex({ seed }), roughness: .92 })); back.position.z = -d / 2; g.add(back);
  const door = studyDoor({ w: dw, h: dh, seed }); door.position.z = -d / 2 + .02; g.add(door);
  const R = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wm); R.rotation.y = -Math.PI / 2; R.position.set(w / 2, h / 2, 0); g.add(R); const wy = 2.7, ww = 1.7, wh = 2.1, wz = -.6;
  const lh = new THREE.Shape(); lh.moveTo(-d / 2, 0); lh.lineTo(d / 2, 0); lh.lineTo(d / 2, h); lh.lineTo(-d / 2, h); lh.closePath(); const lo = new THREE.Path(); lo.moveTo(-ww / 2 - wz, wy - wh / 2); lo.lineTo(ww / 2 - wz, wy - wh / 2); lo.lineTo(ww / 2 - wz, wy + wh / 2); lo.lineTo(-ww / 2 - wz, wy + wh / 2); lo.closePath(); lh.holes.push(lo); const lg = new THREE.ShapeGeometry(lh); const u2 = lg.attributes.uv; for (let i = 0; i < u2.count; i++) u2.setXY(i, u2.getX(i) / h, u2.getY(i) / h); const Lw = new THREE.Mesh(lg, back.material); Lw.rotation.y = Math.PI / 2; Lw.position.set(-w / 2, 0, 0); g.add(Lw);
  const sky = new THREE.MeshBasicMaterial({ color: '#bfe0ff', fog: false }), sp = new THREE.Mesh(new THREE.PlaneGeometry(ww * 2, wh * 2), sky); sp.rotation.y = Math.PI / 2; sp.position.set(-w / 2 - .6, wy, wz); g.add(sp); const wood = MAT.wood(), bars = []; for (let i = 0; i <= 8; i++) { bars.push(new THREE.BoxGeometry(.05, wh, .035).translate(0, 0, -ww / 2 + i * ww / 8)); if (i < 8) bars.push(new THREE.BoxGeometry(.05, .035, ww).translate(0, -wh / 2 + i * wh / 7, 0)); } const lat = new THREE.Mesh(mergeGeometries(bars), wood); lat.position.set(-w / 2 + .04, wy, wz); g.add(lat);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .2, d), new THREE.MeshStandardMaterial({ color: '#4a2c18', roughness: .9 })); roof.position.y = h + .1; g.add(roof); for (let k = 0; k < 9; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, .26, .24), wood); b.position.set(0, h - .13, -d / 2 + .5 + k * (d - 1) / 8); g.add(b); }
  const bd = calligraphyBand({ w: w, h: .42, seed, base: '#143a5a' }); bd.position.set(0, h - .5, -d / 2 + .1); g.add(bd);
  [-1, 1].forEach(s => { const b = bookshelf({ w: 1.5, h: 3.4, d: .5, rows: 6, seed: seed + s }); b.position.set(s * (w / 2 - .95), 0, -d / 2 + .35); g.add(b); }); const b2 = bookshelf({ w: 2.8, h: 3.4, d: .5, rows: 6, seed: seed + 5 }); b2.rotation.y = -Math.PI / 2; b2.position.set(w / 2 - .32, 0, -.8); g.add(b2);
  const rg = rug({ w: 4.6, d: 5, seed, base: '#3e1616', field: '#6a2822', border: '#26304c', gold: '#9c7436' }); rg.position.set(0, .03, .4); g.add(rg);
  const lamps = [-1, 1].map(s => { const l = lantern({ intensity: 3.2, dist: 9, size: .24, seed: seed + s }); l.position.set(s * 1.95, 3.55, -d / 2 + 1); g.add(l); const c = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, h - 3.8, 4), MAT.dark()); c.position.set(s * 1.95, (h + 3.8) / 2, -d / 2 + 1); g.add(c); return l; });
  const pt = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, W, H) => { c.clearRect(0, 0, W, H); c.filter = 'blur(3px)'; c.fillStyle = '#ffe6b0'; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) c.fillRect(24 + i * 36, 24 + j * 36, 27, 27); }), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); pt.rotation.x = -Math.PI / 2; g.add(pt);
  const shaft = lightShaft({ rTop: .8, rBottom: 1.5, len: 5, color: '#ffe2a8', opacity: .3 }); g.add(shaft); const V0 = new THREE.Vector3(0, -1, 0), V = new THREE.Vector3(); const sl = new THREE.PointLight('#ffe0a8', 0, 9, 1.4); g.add(sl);
  g.userData = { door, lamps, sky, day: (u, k) => { const z = lerp(-3.4, 3.2, u), x = lerp(.2, -1.9, Math.sin(u * Math.PI)); pt.position.set(x, .05, z); pt.scale.set(lerp(3.2, 1.8, Math.sin(u * Math.PI)), 2.1, 1); pt.material.opacity = .75 * k; shaft.position.set(-w / 2 + .1, wy, wz); V.set(x + w / 2, -wy, z - wz).normalize(); shaft.quaternion.setFromUnitVectors(V0, V); shaft.material.uniforms.opacity.value = .34 * k; sl.position.set(x, .8, z); sl.intensity = 16 * k; } }; g.userData.day(.5, 0); return g;
}
// ironGate: a heavy barred prison gate; drop(u) lets it fall from above (0 up, 1 shut). Origin = floor centre.
export function ironGate({ w = 5.6, h = 5.6, n = 9 } = {}) {
  const g = new THREE.Group(), q = new THREE.Group(); g.add(q); const m = new THREE.MeshStandardMaterial({ color: '#3b3733', metalness: .85, roughness: .45 }); const geo = []; for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; geo.push(new THREE.CylinderGeometry(.06, .06, h, 10).translate(x, h / 2, 0).toNonIndexed(), new THREE.ConeGeometry(.085, .22, 8).rotateX(Math.PI).translate(x, -.05, 0).toNonIndexed()); } for (const y of [.5, h * .36, h * .7, h - .2]) geo.push(new THREE.BoxGeometry(w, .15, .1).translate(0, y, 0).toNonIndexed()); q.add(new THREE.Mesh(mergeGeometries(geo), m));
  g.userData = { drop: u => { q.position.y = (1 - clamp(u)) * (h + .4); }, m }; return g;
}
// quill: a reed pen that writes by itself over a page: write(t, k) moves it along rows right to left; ink pot beside it. Place it at the page centre (page width pw, height ph, tilted by the caller).
export function quill({ pw = .5, ph = .7 } = {}) {
  const g = new THREE.Group(), p = new THREE.Group(); g.add(p); const f = new THREE.Shape(); f.moveTo(0, 0); f.quadraticCurveTo(.09, .3, .02, .62); f.quadraticCurveTo(-.05, .3, 0, 0); const fe = new THREE.Mesh(new THREE.ShapeGeometry(f), new THREE.MeshStandardMaterial({ color: '#f4ead2', side: THREE.DoubleSide, roughness: .8, emissive: '#5a4420', emissiveIntensity: .4 })); fe.position.y = .1; p.add(fe); const s = new THREE.Mesh(new THREE.CylinderGeometry(.007, .004, .3, 6).translate(0, .15, 0), MAT.wood()); p.add(s); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,214,130'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .8 })); gl.scale.setScalar(.22); p.add(gl); p.rotation.set(.5, 0, -.5);
  g.userData = { write: (t, k = 1) => { const row = (t * .55) % 7, u = row % 1; p.position.set(pw * (.46 - .92 * u), .015 + Math.abs(Math.sin(t * 17)) * .012 * k, ph * (-.36 + .72 * Math.floor(row) / 6.5)); p.rotation.z = -.5 + Math.sin(t * 17) * .06 * k; gl.material.opacity = .5 + .3 * k; } }; g.userData.write(0); return g;
}
// daySuns: n small suns on an arc (or ring): one lights for every day that passes. light(u) 0..1 over all of them; count() = lit. arc = [a0, a1] in radians, r radius, in the XY plane.
export function daySuns({ n = 7, r = 2, arc = [Math.PI, 0], size = .34 } = {}) {
  const g = new THREE.Group(), L = []; const disc = canvasTex(128, 128, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = '#fff2c4'; c.beginPath(); c.arc(64, 64, 24, 0, 7); c.fill(); c.strokeStyle = '#ffd77a'; c.lineWidth = 6; c.lineCap = 'round'; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(64 + Math.cos(a) * 34, 64 + Math.sin(a) * 34); c.lineTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); c.stroke(); } }); const soft = softTex('255,196,96'); let lit = 0;
  for (let i = 0; i < n; i++) { const a = lerp(arc[0], arc[1], n > 1 ? i / (n - 1) : .5); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, transparent: true, depthWrite: false, opacity: .12, fog: false })), h = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0, fog: false })); s.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); h.position.copy(s.position); g.add(h, s); L.push([s, h]); }
  g.userData = { light: u => { lit = 0; L.forEach(([s, h], i) => { const k = clamp(u * n - i); if (k > .5) lit++; const p = k > 0 && k < 1 ? Math.sin(k * Math.PI) * .6 : 0; s.scale.setScalar(size * (1 + p)); h.scale.setScalar(size * 3.2 * (1 + p)); s.material.opacity = .16 + .84 * k; h.material.opacity = .7 * k; }); }, count: () => lit, k: v => { g.visible = v > .01; } }; g.userData.light(0); return g;
}
// brickBurst: a wall of stone blocks that flies apart; set(s) = seconds since the burst (0 = whole wall). Origin = foot of the wall, in the XY plane, blocks fly to +z / outward.
export function brickBurst({ w = 7, h = 5.4, nx = 9, ny = 9, d = .4, a = '#8a7a68', seed = 79 } = {}) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(w / nx, h / ny, d), new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1 }), nx * ny), r = rng(seed), P = [], C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + .5 - nx / 2) * w / nx, y = (j + .5) * h / ny; P.push([x, y, x * (1 + r()) * 1.4 + (r() - .5) * 3, 1 + r() * 4 + (y - h / 2) * .7, (r() - .25) * 7, (r() - .5) * 7, (r() - .5) * 7]); im.setColorAt(P.length - 1, C.set(a).offsetHSL(0, (r() - .5) * .05, (r() - .5) * .12)); }
  im.frustumCulled = false; im.userData.set = s => { P.forEach((p, i) => { E.set(p[5] * s, p[6] * s, 0); Q.setFromEuler(E); V.set(p[0] + p[2] * s, p[1] + p[3] * s - 5 * s * s, p[4] * s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; }; im.userData.set(0); return im;
}
// damascusMosque: an original great-mosque massing for the Damascus skyline: long gabled prayer hall, higher crossing with a grey-blue dome, arcaded court, three different stone minarets. Origin = court centre, hall at -z.
export function damascusMosque({ w = 92, d = 60, seed = 79 } = {}) {
  const g = new THREE.Group(); const st = new THREE.MeshStandardMaterial({ map: ablaqTex({ a: '#e6d3ac', b: '#d2b98c', courses: 12, repeat: [8, 1], seed }), roughness: .9 }), lead = new THREE.MeshStandardMaterial({ color: '#7f8f9c', roughness: .5, metalness: .35 }), gold = MAT.gold(); const wall = arcade({ n: 14, w: w / 14, h: 13, aw: 4.4, ah: 9.6, depth: 1.2, mat: st, trim: MAT.tile({ base: '#2b6a4a', line: '#e8c46a', accent: '#e0b04a', repeat: [28, 1] }) }); wall.position.z = -d / 2 + 10; g.add(wall);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, 13, 16), st); hall.position.set(0, 6.5, -d / 2 + 1); g.add(hall); const gab = (W, D, H) => { const s = new THREE.Shape(); s.moveTo(-D / 2, 0); s.lineTo(D / 2, 0); s.lineTo(0, H); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: false }).translate(0, 0, -W / 2); }; const rf = new THREE.Mesh(gab(w + 1, 18, 4.4), lead); rf.rotation.y = Math.PI / 2; rf.position.set(0, 13, -d / 2 + 1); g.add(rf);
  const cr = new THREE.Mesh(new THREE.BoxGeometry(17, 21, 22), st); cr.position.set(0, 10.5, -d / 2 + 1); g.add(cr); const cg = new THREE.Mesh(gab(23, 18.4, 5), lead); cg.position.set(0, 21, -d / 2 + 1); g.add(cg); const fa = archWall({ w: 14, h: 17, aw: 9, ah: 14, depth: 1, mat: MAT.tile({ base: '#2f7a52', line: '#f0cf74', accent: '#d9a640', repeat: [.16, .16] }) }); fa.position.set(0, 0, -d / 2 + 12.6); g.add(fa); const dm = dome({ r: 7.4, h: 9.4, drumH: 5, onion: 1.02, ribs: 16, windows: 14, mat: lead, drumMat: st }); dm.position.set(0, 23, -d / 2 + 1); g.add(dm);
  [-1, 1].forEach(s => { const a = arcade({ n: 7, w: (d - 10) / 7, h: 9, aw: 4.6, ah: 7, depth: 1, mat: st }); a.rotation.y = Math.PI / 2; a.position.set(s * w / 2, 0, 5); g.add(a); }); const n = arcade({ n: 14, w: w / 14, h: 9, aw: 4.4, ah: 7, depth: 1, mat: st }); n.position.z = d / 2; g.add(n);
  [[-w / 2, -d / 2 + 1, 50, 2.8], [w / 2, -d / 2 + 1, 54, 2.6], [0, d / 2, 46, 2.9]].forEach(([x, z, h, r], i) => { const m = i === 1 ? minaret({ h, r, gold, mat: st }) : cairoMinaret({ h, r, seed: seed + i }); m.position.set(x, 0, z); g.add(m); }); const fl = tiledFloor({ w, d: d - 6, base: '#efe6d2', line: '#c9b792', accent: '#a89068', rep: 10 }); fl.position.set(0, .1, 6); g.add(fl); const o = new THREE.Object3D(); o.position.set(0, 40, -d / 2 + 1); g.add(o); g.userData.anchor = o; return g;
}
// citadel: a big low stone fortress (thick curtain walls, square projecting towers with parapets and arrow slits). glow(v) = the one lit tower window. Origin = ground centre.
export function citadel({ w = 110, d = 76, h = 17, seed = 79, col = '#c2a478' } = {}) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ map: brickTex({ base: col, mortar: '#7a5e40', repeat: [6, 3] }), roughness: .95 }), geo = [], bx = (a, b, c, x, y, z) => geo.push(new THREE.BoxGeometry(a, b, c).translate(x, y, z)); const side = (L, axis, off) => { const n = Math.round(L / 22); for (let i = 0; i <= n; i++) { const p = -L / 2 + i * L / n, H = h * (i % 2 ? 1.3 : 1.55), T = 10; axis ? bx(T, H, T, off, H / 2, p) : bx(T, H, T, p, H / 2, off); for (let k = 0; k < 4; k++) for (const q of [-1, 1]) axis ? bx(1.4, 1.6, 1.4, off + q * 4.2, H + .8, p - 4.2 + k * 2.8) : bx(1.4, 1.6, 1.4, p - 4.2 + k * 2.8, H + .8, off + q * 4.2); } axis ? bx(4, h, L, off, h / 2, 0) : bx(L, h, 4, 0, h / 2, off); const c = Math.round(L / 3); for (let i = 0; i < c; i++) { const p = -L / 2 + (i + .5) * L / c; axis ? bx(1, 1.5, 1.5, off, h + .7, p) : bx(1.5, 1.5, 1, p, h + .7, off); } };
  side(w, 0, d / 2); side(w, 0, -d / 2); side(d, 1, w / 2); side(d, 1, -w / 2); bx(w * .5, h * .8, d * .4, -w * .1, h * .4, -4); g.add(new THREE.Mesh(mergeGeometries(geo), m)); const sl = [], dk = new THREE.MeshBasicMaterial({ color: '#140c06' }); for (let i = 0; i < 5; i++) for (const y of [.5, .95]) sl.push(new THREE.PlaneGeometry(.7, 2.4).translate(-w / 2 + i * w / 5 + (i ? 0 : 0), h * y, d / 2 + 5.06)); g.add(new THREE.Mesh(mergeGeometries(sl), dk));
  const wn = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,190,90'), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); wn.scale.setScalar(12); wn.position.set(-w / 2 + w / 5 * 2, h * .95, d / 2 + 5.6); g.add(wn); g.userData = { win: wn, glow: v => { wn.material.opacity = v; } }; return g;
}
// ---------- ep80 (the golden dome of Najaf: Nadir Shah's gilding, 1156 AH, and the 2016 re-gilding of the same old plates) ----------
// plateDome: an onion dome built from ~1,500 separate plates (two InstancedMeshes: glazed tiles and gold), over a dark copper core and a tiled
// drum with windows; origin at the drum base. Every plate is one instance, so the dome can be told plate by plate:
//   tiles() / gold()            the Safavid tiled dome (green, turquoise, blue bands, cream lattice) / the gilded dome
//   flip(u, down=true)          gold -> tiles card-flip, ring by ring (down: from the top; "earlier it was tiled")
//   strip(u)                    the tiles come off from the top down, fall away and vanish (the copper core stays)
//   gild(u)                     gold plates press on bottom-up over the copper (unplaced plates are hidden)
//   lift(u)                     all gold plates drift outward along their normals with a slight tumble (taken down for cleaning; run u back to refit)
//   pose(f)                     raw: f(plate, i) -> { gold, s, out, drop, spin, flip } for anything else.  plate: { frac (0 base .. 1 top), rnd, k, j }
// userData.goldMat (dim emissive for "old" gold, raise it for the "washed" shine), tileMat, core, top (anchor), P (plates), height.
export function plateDome({ r = 11, h = 16, drumH = 6.2, onion = 1.1, pw = 1.2, ph = .82, seed = 80, drumMat = null, windows = 12 } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(r * .98, r * .98, drumH, 48, 1, true), drumMat || MAT.tile({ base: '#16508a', line: '#f2e8cc', accent: '#e8b840', repeat: [10, 1] })); drum.position.y = drumH / 2; g.add(drum);
  const goldMat = MAT.gold(); const lip = new THREE.Mesh(new THREE.TorusGeometry(r * .99, r * .04, 8, 48), goldMat); lip.rotation.x = Math.PI / 2; lip.position.y = drumH; g.add(lip);
  if (windows) { const wm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffb347', emissiveIntensity: 1.2 }); g.userData.winMat = wm;
    for (let i = 0; i < windows; i++) { const a = i / windows * Math.PI * 2; const w = new THREE.Mesh(new THREE.BoxGeometry(r * .15, drumH * .55, .3), wm); w.position.set(Math.cos(a) * r * .99, drumH * .45, Math.sin(a) * r * .99); w.rotation.y = -a + Math.PI / 2; g.add(w); } }
  const core = new THREE.Mesh(new THREE.LatheGeometry(onionProfile(r * .975, h * .99, onion), 64), new THREE.MeshStandardMaterial({ color: '#b8703e', metalness: .7, roughness: .42 })); core.position.y = drumH; g.add(core);
  const prof = onionProfile(r, h, onion); const cum = [0]; for (let i = 1; i < prof.length; i++) cum.push(cum[i - 1] + prof[i].distanceTo(prof[i - 1])); const Ltot = cum[cum.length - 1];
  const at = s => { let i = 1; while (i < cum.length - 1 && cum[i] < s) i++; const u = (s - cum[i - 1]) / (cum[i] - cum[i - 1]); const p = prof[i - 1].clone().lerp(prof[i], u); const d = prof[i].clone().sub(prof[i - 1]).normalize(); return { p, d }; };
  const nR = Math.floor(Ltot / ph);
  const P = [], step = Ltot / nR;
  const pal = { green: new THREE.Color('#1f8a68'), turq: new THREE.Color('#25a3a6'), blue: new THREE.Color('#1c4f9c'), cream: new THREE.Color('#efe2bf'), yel: new THREE.Color('#e3b23c') };
  for (let k = 0; k < nR; k++) { const { p, d } = at((k + .5) * step); if (p.x < .45) continue; const n = Math.max(5, Math.round(2 * Math.PI * p.x / pw));
    for (let j = 0; j < n; j++) { const a = (j + (k % 2) * .5) / n * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      const N = new THREE.Vector3(d.y * ca, -d.x, d.y * sa).normalize(), Y = new THREE.Vector3(d.x * ca, d.y, d.x * sa).normalize(), X = new THREE.Vector3(sa, 0, -ca);
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, N)); const th = .07 * r / 11;
      const pos = new THREE.Vector3(ca * p.x, p.y + drumH, sa * p.x).addScaledVector(N, th * .5);
      const band = k % 7 === 3 || k % 7 === 4, lat = ((j + k) % 5 === 0) || (((j - k) % 5 + 5) % 5 === 0);
      const col = (band ? pal.blue : lat ? (k % 2 ? pal.cream : pal.yel) : (k / nR < .5 ? pal.green : pal.turq)).clone().multiplyScalar(.86 + R() * .22);
      P.push({ pos, q, N, X, Y, sx: 2 * Math.PI * p.x / n * .93, sy: step * .9, sz: th, frac: k / (nR - 1), rnd: R(), k, j, col }); } }
  const box = new THREE.BoxGeometry(1, 1, 1);
  const tileMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .3, metalness: .08 });
  const tIM = new THREE.InstancedMesh(box, tileMat, P.length), gIM = new THREE.InstancedMesh(box, goldMat, P.length);
  P.forEach((o, i) => { tIM.setColorAt(i, o.col); gIM.setColorAt(i, new THREE.Color().setScalar(.82 + o.rnd * .18)); });
  [tIM, gIM].forEach(m => { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; g.add(m); });
  const fin = new THREE.Group(); { const y0 = drumH + h; [[.12, 0], [.08, .1], [.06, .19]].forEach(([s, dy]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r * s, 16, 12), goldMat); b.position.y = y0 + r * dy + r * s * .5; fin.add(b); });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(r * .015, r * .015, r * .5, 6), goldMat); rod.position.y = y0 + r * .45; fin.add(rod); } g.add(fin);
  const top = new THREE.Object3D(); top.position.y = drumH + h + r * .3; g.add(top);
  const M = new THREE.Matrix4(), Z = new THREE.Matrix4().makeScale(0, 0, 0), V = new THREE.Vector3(), Qs = new THREE.Quaternion(), Qf = new THREE.Quaternion(), S = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0), xAx = new THREE.Vector3(1, 0, 0);
  const pose = f => { P.forEach((o, i) => { const st = f(o, i) || {}; const s = st.s === undefined ? 1 : st.s; const isG = !!st.gold;
      if (s <= .001) { tIM.setMatrixAt(i, Z); gIM.setMatrixAt(i, Z); return; }
      V.copy(o.pos).addScaledVector(o.N, st.out || 0); V.y -= st.drop || 0;
      Qs.copy(o.q); if (st.flip) Qs.multiply(Qf.setFromAxisAngle(yAx, st.flip)); if (st.spin) Qs.multiply(Qf.setFromAxisAngle(xAx, st.spin));
      S.set(o.sx * s, o.sy * s, o.sz); M.compose(V, Qs, S); (isG ? gIM : tIM).setMatrixAt(i, M); (isG ? tIM : gIM).setMatrixAt(i, Z); });
    tIM.instanceMatrix.needsUpdate = true; gIM.instanceMatrix.needsUpdate = true; };
  const U = g.userData; Object.assign(U, { P, pose, goldMat, tileMat, core, top, fin, height: drumH + h + r * .8, drumH, h, r });
  U.tiles = () => pose(() => ({ gold: 0 })); U.gold = () => pose(() => ({ gold: 1 }));
  U.flip = (u, down = true) => pose(o => { const th = (down ? 1 - o.frac : o.frac) * .78 + o.rnd * .1; const v = clamp((u - th) / .12); return v < .5 ? { gold: 1, flip: v * Math.PI } : { gold: 0, flip: (v - 1) * Math.PI }; });
  U.strip = u => pose(o => { const th = (1 - o.frac) * .62 + o.rnd * .26; const v = clamp((u - th) / .3); if (v >= 1) return { s: 0 }; return { gold: 0, out: v * 3 + v * v * 5, drop: v * v * 16, spin: v * (2 + o.rnd * 5), s: 1 - v * .35 }; });
  U.gild = u => pose(o => { const th = o.frac * .84 + o.rnd * .08; const v = clamp((u - th) / .09); if (v <= 0) return { s: 0 }; const e = easeOut(v); return { gold: 1, s: .4 + .6 * e, out: (1 - e) * 1.6 }; });
  U.lift = u => pose(o => { const e = ease(clamp(u * 1.25 - o.rnd * .25)); return { gold: 1, out: e * (5 + o.rnd * 4) * r / 11, spin: e * (o.rnd - .5) * 1.2 }; });
  U.gold(); return g;
}
// scaffold: a ring of timber scaffolding round a dome or drum (poles, ledger rings, plank decks); origin at the base centre. levels from y0 to y1.
export function scaffold({ r = 13, y0 = 0, y1 = 14, levels = 4, n = 24, seed = 80 } = {}) {
  const g = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: '#7a5634', roughness: .85 }); const geo = [], dk = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; for (const rr of [r, r + 1.4]) geo.push(new THREE.CylinderGeometry(.07, .07, y1 - y0, 5).translate(Math.cos(a) * rr, (y0 + y1) / 2, Math.sin(a) * rr)); }
  for (let l = 0; l <= levels; l++) { const y = lerp(y0, y1, l / levels); for (const rr of [r, r + 1.4]) geo.push(new THREE.TorusGeometry(rr, .05, 4, 64).rotateX(Math.PI / 2).translate(0, y, 0));
    if (l) dk.push(new THREE.RingGeometry(r - .1, r + 1.5, 64, 1).rotateX(-Math.PI / 2).translate(0, y, 0)); }
  g.add(new THREE.Mesh(mergeGeometries(geo), wood)); const dm = new THREE.MeshStandardMaterial({ color: '#8a6a44', roughness: .9, side: THREE.DoubleSide }); g.add(new THREE.Mesh(mergeGeometries(dk), dm));
  g.userData.deckY = l => lerp(y0, y1, l / levels); return g;
}
// najafShrine: an ORIGINAL model in the manner of the shrine of Imam Ali (a.s.) in Najaf (not traced from any photo): a square tiled sanctuary
// with a plateDome on its roof, a tall golden iwan on the east (+z) face flanked by two minarets, a square court with two-storey arcades on
// all four sides, and a clock-tower gate on the east side. era(k): k < .5 = the Safavid look (tiled iwan and green-tiled minarets; set the dome
// with dome.userData.tiles()), k >= .5 = the gilded iwan and minarets. glow(v) lights the arcades and the iwan recess for night scenes.
export function najafShrine({ domeR = 11, minH = 46, court = 124, seed = 80 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold();
  const tile = MAT.tile({ base: '#14508e', line: '#f2e8cc', accent: '#e8b840', repeat: [5, 3] });
  const tileGreen = MAT.tile({ base: '#18806a', line: '#f2e8cc', accent: '#e8b840', repeat: [3, 10] });
  const stone = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d8c098', mortar: '#a88a60', repeat: [8, 3] }), roughness: .9 });
  const S = domeR * 2.7, HH = domeR * 1.45;
  const hall = new THREE.Mesh(new THREE.BoxGeometry(S, HH, S), tile); hall.position.y = HH / 2; g.add(hall);
  const par = new THREE.Mesh(new THREE.BoxGeometry(S + .6, 1.2, S + .6), gold); par.position.y = HH + .2; g.add(par);
  const cb = calligraphyBand({ w: S * .96, h: 1.6, seed }); cb.position.set(0, HH - 1.6, S / 2 + .06); cb.userData.reveal && cb.userData.reveal(1); g.add(cb);
  const dm = plateDome({ r: domeR, h: domeR * 1.42, drumH: domeR * .55, onion: 1.1, seed }); dm.position.y = HH + .7; g.add(dm);
  const iwW = S * .64, iwH = HH * 1.32, zf = S / 2 + 1.4;
  const iwG = archWall({ w: iwW, h: iwH, aw: iwW * .5, ah: iwH * .8, depth: 2.8, mat: gold }); const iwT = archWall({ w: iwW, h: iwH, aw: iwW * .5, ah: iwH * .8, depth: 2.8, mat: MAT.tile({ base: '#167a74', line: '#f2e8cc', accent: '#e8b840', repeat: [4, 5] }), trim: tile });
  [iwG, iwT].forEach(w => { w.position.set(0, 0, zf); g.add(w); });
  const rec = new THREE.MeshStandardMaterial({ color: '#3a2410', emissive: '#ffb860', emissiveIntensity: .25 }); const rp = new THREE.Mesh(new THREE.PlaneGeometry(iwW * .5, iwH * .8), rec); rp.position.set(0, iwH * .4, S / 2 + .05); g.add(rp);
  const minsG = [], minsT = [];
  [-1, 1].forEach(s => { const mg = minaret({ h: minH, r: domeR * .16, tile: gold, gold, mat: stone, balconies: 1 }); const mt = minaret({ h: minH, r: domeR * .16, tile: tileGreen, gold, mat: stone, balconies: 1 });
    [mg, mt].forEach(m => { m.position.set(s * (iwW / 2 + domeR * .2), 0, zf); g.add(m); }); minsG.push(mg); minsT.push(mt); });
  const C = court / 2, ah = 7.2, geoL = [];
  const arcMat = stone, band = MAT.tile({ base: '#14508e', line: '#f2e8cc', accent: '#e8b840', repeat: [30, 1] });
  [[0, -C, 0], [0, C, Math.PI], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry]) => {
    const n = Math.round(court / 8); const lo = arcade({ n, w: court / n, h: 8, aw: court / n * .62, ah: 6, depth: 1.2, mat: arcMat, trim: band }); const up = arcade({ n, w: court / n, h: 7, aw: court / n * .6, ah: 5.2, depth: 1.2, mat: arcMat, trim: band });
    up.position.y = 8; [lo, up].forEach(a => { a.position.x = x; a.position.z = z; a.rotation.y = ry; g.add(a); });
    const back = new THREE.Mesh(new THREE.BoxGeometry(court + 10, 15.4, 1), stone); back.position.set(x === 0 ? 0 : x + Math.sign(x) * 4.5, 7.7, z === 0 ? 0 : z + Math.sign(z) * 4.5); back.rotation.y = ry; g.add(back);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(court + 10, .6, 5.2), stone); roof.position.set(x === 0 ? 0 : x + Math.sign(x) * 2.3, 15.2, z === 0 ? 0 : z + Math.sign(z) * 2.3); roof.rotation.y = ry; g.add(roof); });
  const gw = 12, gh = 26; const gt = archWall({ w: gw, h: gh, aw: 6, ah: 11, depth: 7, mat: stone, trim: gold }); gt.position.set(0, 0, C + 2.5); g.add(gt);
  const face = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshStandardMaterial({ color: '#f4ecd8', emissive: '#fff0c8', emissiveIntensity: .25 })); face.position.set(0, gh - 6, C + 6.1); g.add(face);
  const rimC = new THREE.Mesh(new THREE.TorusGeometry(2.7, .25, 6, 40), gold); rimC.position.copy(face.position); g.add(rimC);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(4.2, 5, 4).rotateY(Math.PI / 4), gold); cap.position.set(0, gh + 2.5, C + 2.5); g.add(cap);
  const fl = tiledFloor({ w: court, d: court, rep: 16, base: '#e2d6bc', line: '#9a8460', accent: '#1d6a8a' }); fl.position.y = .05; g.add(fl);
  const lamps = []; for (let i = 0; i < 4; i++) { const L = new THREE.PointLight('#ffc070', 0, 80, 1.4); L.position.set([-1, 1, -1, 1][i] * C * .55, 6, [-1, -1, 1, 1][i] * C * .55); g.add(L); lamps.push(L); }
  const flood = new THREE.PointLight('#ffd890', 0, 160, 1.3); flood.position.set(0, HH + 10, S / 2 + 40); g.add(flood);
  const top = new THREE.Object3D(); top.position.set(0, HH + .7 + dm.userData.height, 0); g.add(top);
  const U = g.userData; Object.assign(U, { dome: dm, S, HH, C, zf, iwW, iwH, top, domeY: HH + .7,
    era: k => { const gg = k >= .5; iwG.visible = gg; iwT.visible = !gg; minsG.forEach(m => m.visible = gg); minsT.forEach(m => m.visible = !gg); },
    glow: v => { rec.emissiveIntensity = .25 + 1.4 * clamp(v); lamps.forEach(L => L.intensity = 140 * clamp(v)); flood.intensity = 420 * clamp(v); face.material.emissiveIntensity = .25 + 1.2 * clamp(v); } });
  U.era(1); return g;
}

// ---------- ep81 (Wiladat Imam Ali: born inside the Ka'ba) ----------
// kaabaSplit: an original model of the Ka'ba as it might have stood around 600 CE — a tall cube of dark stone courses under a dark draped cloth
// (subtle folds, an abstract embroidered band), a stone plinth, a raised wooden door on the +z face. Its BACK wall (-z, «عن ظهره») is two
// separate halves along a jagged vertical seam so the wall can split: open(u) parts them (0 = shut, 1 = open about 1.6 m) and pours light out of the
// gap; seam(v) = a line of light along the seam (the trace left after it closes); glow(v) = the light inside; door(a) rattles the door shut
// (it never opens). Origin = ground centre; userData.top, back (anchor at the seam), front (anchor at the door), inner (inside centre).
export function kaabaSplit({ s = 11, h = 1.15, seed = 81, band = true } = {}) {
  const g = new THREE.Group(), W = s, D = s * .86, H = h * s, T = .7, r = rng(seed);
  const clothTex = canvasTex(512, 512, (c, w, hh) => { c.fillStyle = '#121014'; c.fillRect(0, 0, w, hh); for (let i = 0; i < 70; i++) { const x = r() * w, a = .05 + r() * .09; const gr = c.createLinearGradient(x - 14, 0, x + 14, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.5, `rgba(${r() < .5 ? '255,250,240' : '0,0,0'},${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(x - 14, 0, 28, hh); }
    for (let y = 0; y < hh; y += 3) { c.fillStyle = `rgba(255,255,255,${.012 + r() * .012})`; c.fillRect(0, y, w, 1); } });
  const cloth = new THREE.MeshStandardMaterial({ map: clothTex, color: '#ffffff', roughness: .62, metalness: .05 });
  const bandTex = canvasTex(1024, 96, (c, w, hh) => { c.fillStyle = '#16120e'; c.fillRect(0, 0, w, hh); c.strokeStyle = '#b8894a'; c.lineWidth = 3; c.strokeRect(4, 8, w - 8, hh - 16);
    c.strokeStyle = '#d8aa5a'; c.lineCap = 'round'; c.lineWidth = 5; let x = 24; while (x < w - 30) { const k = r(); c.beginPath(); if (k < .4) { c.moveTo(x, 70); c.lineTo(x, 26 + r() * 10); } else if (k < .7) { c.moveTo(x, 66); c.quadraticCurveTo(x + 14, 40, x + 26, 66); } else { c.moveTo(x, 62); c.lineTo(x + 22, 62); c.moveTo(x + 8, 56); c.arc(x + 8, 52, 4, 0, 6.3); } c.stroke(); x += 14 + r() * 22; } });
  const bandMat = new THREE.MeshStandardMaterial({ map: bandTex, roughness: .5, metalness: .4, emissive: '#5a3c12', emissiveIntensity: .25 });
  const stone = new THREE.MeshStandardMaterial({ color: '#cfc2a8', roughness: .85 });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  add(new THREE.BoxGeometry(W + 1.1, .55, D + 1.1), stone, 0, .275, 0);
  add(new THREE.BoxGeometry(W, H, T), cloth, 0, .55 + H / 2, D / 2 - T / 2);            // front
  add(new THREE.BoxGeometry(T, H, D - 2 * T), cloth, -W / 2 + T / 2, .55 + H / 2, 0);  // sides
  add(new THREE.BoxGeometry(T, H, D - 2 * T), cloth, W / 2 - T / 2, .55 + H / 2, 0);
  add(new THREE.BoxGeometry(W, .4, D), cloth, 0, .55 + H - .2, 0);                       // roof
  const inner = new THREE.Mesh(new THREE.BoxGeometry(W - 2 * T - .05, H - .5, D - 2 * T - .05), new THREE.MeshBasicMaterial({ color: '#ffe8b8', side: THREE.BackSide, transparent: true, opacity: 0 })); inner.position.y = .55 + H / 2 - .2; g.add(inner);
  // back wall: two halves along a jagged seam (shape in the XY plane, extruded T, placed at z = -D/2)
  const seamPts = []; const n = 9; for (let i = 0; i <= n; i++) { const y = i / n * H; seamPts.push(new THREE.Vector2((i % 2 ? .55 : -.45) * (i === 0 || i === n ? .3 : 1) + (r() - .5) * .4 + W * .06, y)); }
  const half = side => { const sh = new THREE.Shape(); const ex = side < 0 ? -W / 2 : W / 2; sh.moveTo(ex, 0); seamPts.forEach(p => sh.lineTo(p.x, p.y)); sh.lineTo(ex, H); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: false }); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / W + .5, uv.getY(i) / H); const m = new THREE.Mesh(geo, cloth); const p = new THREE.Group(); p.add(m); m.position.z = -T; p.position.set(0, .55, -D / 2 + T); g.add(p); return p; };
  const L = half(-1), R = half(1);
  // seam of light (a thin tube) just outside the back face, and the light that pours from the gap
  const curve = new THREE.CurvePath(); for (let i = 0; i < seamPts.length - 1; i++) curve.add(new THREE.LineCurve3(new THREE.Vector3(seamPts[i].x, seamPts[i].y + .55, -D / 2 - .04), new THREE.Vector3(seamPts[i + 1].x, seamPts[i + 1].y + .55, -D / 2 - .04)));   // a jagged crack, not a smooth wave
  const seamM = new THREE.MeshBasicMaterial({ color: '#ffe6a8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 160, .06, 6, false), seamM));
  const gapM = new THREE.MeshBasicMaterial({ color: '#fff1cc', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const gap = new THREE.Mesh(new THREE.PlaneGeometry(1, H), gapM); gap.position.set(W * .06, .55 + H / 2, -D / 2 + .2); g.add(gap);
  const spill = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,232,176'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false })); spill.scale.set(H * .9, H * 1.3, 1); spill.position.set(W * .06, .55 + H * .45, -D / 2 - 1.2); g.add(spill);
  const rays = lightShaft({ rTop: .6, rBottom: 5.5, len: 22, color: '#ffe2a0', opacity: 0 }); rays.rotation.x = -Math.PI / 2 - .25; rays.position.set(W * .06, .55 + H * .45, -D / 2 - .3); g.add(rays);
  const PL = new THREE.PointLight('#ffe0a8', 0, 40, 1.4); PL.position.set(W * .06, .55 + H * .4, -D / 2 - 2.2); g.add(PL);
  const inL = new THREE.PointLight('#ffe6b8', 0, 16, 1.2); inL.position.set(0, .55 + H * .45, 0); g.add(inL);
  if (band) { [[0, D / 2 + .01, 0, W], [0, -D / 2 - .01, Math.PI, W], [W / 2 + .01, 0, Math.PI / 2, D], [-W / 2 - .01, 0, -Math.PI / 2, D]].forEach(([x, z, ry, w], i) => { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, H * .075), bandMat); b.position.set(x, .55 + H * .74, z); b.rotation.y = ry; if (i === 1) { b.userData.back = 1; } g.add(b); }); }
  // the back band is split with the wall: hide it while open
  const backBand = g.children.find(o => o.userData.back);
  // door (raised, wooden with metal studs) on the front face
  const doorG = new THREE.Group(); const dw = W * .16, dh = H * .3; const wood = new THREE.MeshStandardMaterial({ color: '#4a2c16', roughness: .6 }), stud = new THREE.MeshStandardMaterial({ color: '#b8904a', metalness: .8, roughness: .35 });
  const dr = new THREE.Mesh(new THREE.BoxGeometry(dw, dh, .2), wood); dr.position.y = dh / 2; doorG.add(dr); const fr = new THREE.Mesh(new THREE.BoxGeometry(dw + .5, dh + .4, .12), stud); fr.position.set(0, dh / 2 + .1, -.06); doorG.add(fr);
  const sg = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) sg.push(new THREE.SphereGeometry(.07, 6, 4).translate(-dw * .36 + i * dw * .24, .3 + j * (dh - .6) / 6, .12)); doorG.add(new THREE.Mesh(mergeGeometries(sg), stud));
  const lock = new THREE.Mesh(new THREE.BoxGeometry(.32, .42, .14), stud); lock.position.set(0, dh * .45, .16); doorG.add(lock);
  doorG.position.set(W * .2, .55 + H * .07, D / 2 + .01); g.add(doorG);
  const an = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  g.userData = { top: .55 + H, H, W, D, back: an(W * .06, .55 + H * .45, -D / 2 - .3), front: an(W * .2, .55 + H * .07 + dh * .5, D / 2 + .3), inner: an(0, .55 + H * .4, 0), doorY: .55 + H * .07,
    open: u => { u = clamp(u); const e = Math.sin(Math.PI / 2 * u); L.position.x = -e * .85; R.position.x = e * .85; L.rotation.y = e * .05; R.rotation.y = -e * .05; gap.scale.x = .1 + e * 1.7; gapM.opacity = Math.min(.85, e * 2);
      spill.material.opacity = .45 * e; rays.material.uniforms.opacity.value = .2 * e; PL.intensity = 60 * e; if (backBand) backBand.visible = e < .02; },
    seam: (v, t = 0) => { seamM.opacity = clamp(v) * (.85 + .15 * Math.sin(t * 3)); },
    glow: v => { inL.intensity = 40 * clamp(v); inner.material.opacity = 0; },
    door: (a, t = 0) => { doorG.position.z = D / 2 + .01 + Math.abs(Math.sin(t * 38)) * .03 * a; doorG.rotation.z = Math.sin(t * 31) * .006 * a; } };
  g.userData.open(0); return g;
}
// tawafRing: pilgrims circling round a centre (ONE InstancedMesh of featureless dark figures in a ring band r0..r1); update(t) turns them
// anticlockwise seen from above at their own speeds; count(u) shows a fraction (a gathering crowd). Origin = the ring's centre.
export function tawafRing({ n = 900, r0 = 10, r1 = 26, h = 1.72, seed = 81, speed = .07, mat = null } = {}) {
  const prof = [[0, 0], [.34, 0], [.3, .35], [.24, .62], [.22, .78], [.12, .84], [0, .86]].map(([x, y]) => new THREE.Vector2(x * h, y * h));
  const geo = mergeGeometries([new THREE.LatheGeometry(prof, 10).toNonIndexed(), new THREE.SphereGeometry(h * .085, 8, 6).translate(0, h * .93, 0).toNonIndexed()]);
  const im = new THREE.InstancedMesh(geo, mat || MAT.dark(), n), r = rng(seed), P = [];
  for (let i = 0; i < n; i++) { const q = Math.sqrt(lerp(r0 * r0, r1 * r1, r())); P.push({ a: r() * Math.PI * 2, q, w: speed * (r1 / q) * (.8 + r() * .4), s: .9 + r() * .22, ph: r() * 6.3 }); }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  im.userData.update = t => { P.forEach((p, i) => { const a = p.a + p.w * t; V.set(Math.cos(a) * p.q, Math.abs(Math.sin(t * 5 + p.ph)) * .04, -Math.sin(a) * p.q); Q.setFromAxisAngle(Y, a); S.setScalar(p.s); M.compose(V, Q, S); im.setMatrixAt(i, M); }); im.instanceMatrix.needsUpdate = true; };
  im.userData.count = u => { im.count = Math.max(0, Math.round(n * clamp(u))); }; im.userData.update(0); im.frustumCulled = false; return im;
}

// ---------- ep82 (The shrine of Muslim ibn Aqil, Kufa): kufaMosque, muslimShrine, daralImara ----------
// kufaMosque: an ORIGINAL model in the manner of the Great Mosque of Kufa: a square enclosure (side S) of tall buff walls with round buttress towers,
// a crenellated parapet, an arched main gate in the +z wall (gold trim unless old), inner arcades round a paved court and one minaret at the +x/+z corner.
// old:true = the 1st-century-AH look (plain mud brick, no minaret, no tiles). Origin = court centre. userData: S, h, gate (anchor), glow(v) = lit arcades at night.
export function kufaMosque({ S = 110, h = 14, seed = 82, old = false } = {}) {
  const g = new THREE.Group(), r = rng(seed), H2 = S / 2;
  const wm = new THREE.MeshStandardMaterial({ color: old ? '#a88a64' : '#c4aa82', roughness: .96 }), geo = [], bx = (a, b, c, x, y, z) => geo.push(new THREE.BoxGeometry(a, b, c).translate(x, y, z)), cy = (rr, hh, x, z) => geo.push(new THREE.CylinderGeometry(rr, rr * 1.08, hh, 16).translate(x, hh / 2, z));
  const gw = 9;   // gate gap in the +z wall
  bx(S, h, 2.6, 0, h / 2, -H2); bx(2.6, h, S, H2, h / 2, 0); bx(2.6, h, S, -H2, h / 2, 0); bx(H2 - gw / 2, h, 2.6, -(H2 + gw / 2) / 2, h / 2, H2); bx(H2 - gw / 2, h, 2.6, (H2 + gw / 2) / 2, h / 2, H2);
  const nT = Math.round(S / 11); for (let i = 0; i <= nT; i++) { const p = -H2 + i * S / nT; for (const [x, z] of [[p, -H2], [p, H2], [-H2, p], [H2, p]]) { if (Math.abs(z - H2) < .1 && Math.abs(x) < gw) continue; cy(2.3, h + 1.2, x, z); } }
  const nM = Math.round(S / 2.2); for (let i = 0; i < nM; i++) { const p = -H2 + (i + .5) * S / nM; for (const [x, z, a] of [[p, -H2 - 1, 0], [p, H2 + 1, 0], [-H2 - 1, p, 1], [H2 + 1, p, 1]]) { if (Math.abs(z - H2 - 1) < .1 && Math.abs(x) < gw / 2 + 1) continue; a ? bx(.7, 1.3, 1.1, x, h + .65, z) : bx(1.1, 1.3, .7, x, h + .65, z); } }
  g.add(new THREE.Mesh(mergeGeometries(geo), wm));
  const gold = MAT.gold(), tl = old ? null : MAT.tile({ base: '#16707c', line: '#f2e8cc', accent: '#e2b448', repeat: [3, 2] });
  const gt = archWall({ w: gw + 6, h: h * 1.45, aw: gw - 1.4, ah: h * 1.05, depth: 3.4, mat: old ? wm : tl, trim: old ? null : gold }); gt.position.set(0, 0, H2 + .2); g.add(gt);
  [-1, 1].forEach(s => { const t = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.1, h * 1.6, 16), wm); t.position.set(s * (gw / 2 + 4.4), h * .8, H2 + .4); g.add(t); });
  const gm = new THREE.MeshStandardMaterial({ color: '#1a1008', emissive: '#ffbe62', emissiveIntensity: .08 }), dg = new THREE.Mesh(new THREE.PlaneGeometry(gw - 1.4, h), gm); dg.position.set(0, h / 2, H2 - 1.4); g.add(dg);
  const am = new THREE.MeshStandardMaterial({ color: old ? '#a88a64' : '#e6d4b0', roughness: .9 }), n = Math.round((S - 12) / 7.5), aw = (S - 12) / n, glowM = new THREE.MeshStandardMaterial({ color: '#20140a', emissive: '#ffbe62', emissiveIntensity: .05 });
  [[0, -H2 + 6, 0], [H2 - 6, 0, -Math.PI / 2], [-H2 + 6, 0, Math.PI / 2], [0, H2 - 6, Math.PI]].forEach(([x, z, ry]) => { const a = arcade({ n, w: aw, h: 8.4, aw: aw * .72, ah: 6.6, depth: .9, mat: am, trim: old ? am : tl }); a.rotation.y = ry; a.position.set(x, 0, z); g.add(a);
    const bk = new THREE.Mesh(new THREE.PlaneGeometry(n * aw, 6.4), glowM); bk.rotation.y = ry; bk.position.set(x * (1 + 1.6 / (H2 - 6)), 3.2, z * (1 + 1.6 / (H2 - 6))); g.add(bk);
    const rf = new THREE.Mesh(new THREE.BoxGeometry(n * aw, .5, 6), am); rf.rotation.y = ry; rf.position.set(x * (1 + 2.6 / (H2 - 6)), 8.4, z * (1 + 2.6 / (H2 - 6))); g.add(rf); });
  const fl = tiledFloor({ w: S - 12, d: S - 12, base: old ? '#c4aa80' : '#e8dcc4', line: old ? '#a08a64' : '#b8a684', accent: old ? '#a08a64' : '#7a9a90', rep: 14 }); fl.position.y = .04; g.add(fl);
  if (!old) { const mn = minaret({ h: 38, r: 1.9, mat: wm, tile: MAT.tile({ base: '#d8c49c', line: '#8a7050', accent: '#1a7a84', repeat: [3, 9] }), gold, balconies: 1 }); mn.position.set(H2 - 3, 0, H2 - 3); g.add(mn); }
  const a0 = new THREE.Object3D(); a0.position.set(0, h, H2 + 2); g.add(a0); const L = new THREE.PointLight('#ffc47a', 0, S * 1.2, 1.4); L.position.set(0, 10, 0); g.add(L);
  g.userData = { S, h, gate: a0, glow: v => { glowM.emissiveIntensity = .05 + .85 * clamp(v); gm.emissiveIntensity = .08 + .7 * clamp(v); L.intensity = 400 * clamp(v); } }; return g;
}
// muslimShrine: an ORIGINAL small shrine in the manner of the shrine of Muslim ibn Aqil beside the Kufa mosque: a square tiled sanctuary, a gold onion dome on a tiled drum
// with an inscription band, a gold-framed iwan on +z and two slender gold-capped minarets. grow(u) raises it from the ground over a grave (body → dome → minarets),
// glow(v) for night. Origin = the grave (floor centre). userData: dome, domeAnchor, glow, grow.
export function muslimShrine({ w = 15, h = 9, domeR = 5.6, minH = 26, seed = 82 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold(), tl = MAT.tile({ base: '#11697a', line: '#f4ecd2', accent: '#e8b84a', repeat: [4, 2] }), tl2 = MAT.tile({ base: '#1a5a8a', line: '#f2ead2', accent: '#e8c050', repeat: [12, 2] });
  const body = new THREE.Group(), top = new THREE.Group(), mins = new THREE.Group(); g.add(body, top, mins);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), tl); hall.position.y = h / 2; body.add(hall); const cb = calligraphyBand({ w: w * .96, h: .9, seed }); cb.position.set(0, h - .7, w / 2 + .06); body.add(cb);
  const iw = archWall({ w: 7.6, h: h * 1.3, aw: 4.6, ah: h * .98, depth: 1.6, mat: tl, trim: gold }); iw.position.set(0, 0, w / 2 + .6); body.add(iw);
  const wm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .15 }), dw = new THREE.Mesh(new THREE.PlaneGeometry(4.4, h * .9), wm); dw.position.set(0, h * .45, w / 2 + .1); body.add(dw);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(8, .3, 1.8), gold); fr.position.set(0, h * 1.3, w / 2 + .6); body.add(fr);
  const dm = dome({ r: domeR, h: domeR * 1.5, drumH: domeR * .8, onion: 1.1, mat: gold, drumMat: tl2, ribs: 0, windows: 12 }); dm.position.y = h; top.add(dm);
  const bd = domeBand({ r: domeR * 1.01, h: 1.1, seed, base: '#0b3a5c', glow: .7 }); bd.position.y = h + domeR * .5; bd.userData.reveal(1); top.add(bd);
  [-1, 1].forEach(s => { const m = minaret({ h: minH, r: .9, mat: tl, tile: tl2, gold, balconies: 1 }); m.position.set(s * (w / 2 - .4), 0, w / 2 - .4); mins.add(m); });
  const an = new THREE.Object3D(); an.position.set(0, h + domeR * 2.6, 0); g.add(an); const L = new THREE.PointLight('#ffc47a', 0, 50, 1.3); L.position.set(0, 6, w); g.add(L);
  g.userData = { dome: dm, domeAnchor: an, glow: v => { wm.emissiveIntensity = .15 + .6 * clamp(v); L.intensity = 40 * clamp(v); },
    grow: u => { const b = easeOut(clamp(u / .5)), d = easeOut(clamp((u - .4) / .45)), m = easeOut(clamp((u - .6) / .4)); body.scale.set(1, Math.max(.001, b), 1); top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, d)); mins.scale.set(1, Math.max(.001, m), 1); g.visible = u > .002; } };
  return g;
}
// daralImara: an ORIGINAL model of an early-Islamic governor's palace (Dar al-Imara): a square fortified enclosure of mud-brick wall segments with round towers,
// a towered gate on +z and an inner hall with an iwan, all as InstancedMeshes so ruin(u) can bring every piece down to jagged low foundations
// (each segment to its own height, a little sunk, darker, with rubble and dust) — u 0 = the palace in use, u 1 = today's ruins. Origin = ground centre.
// userData: ruin(u), gate (anchor), top (anchor over the gate), dust (particles: userData.k), segs.
export function daralImara({ w = 60, d = 60, h = 12, seed = 82, col = '#b89a72' } = {}) {
  const g = new THREE.Group(), r = rng(seed), P = [];   // P: [x, z, sx, sy, sz, ry, cyl, ruinH]
  const wall = (x0, z0, x1, z1, H, gap = 0) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 3.2), a = Math.atan2(z1 - z0, x1 - x0); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = lerp(x0, x1, t), z = lerp(z0, z1, t); if (gap && Math.abs(x) < gap && Math.abs(z - z0) < .1) continue; P.push([x, z, L / n + .02, H * (.96 + r() * .08), 2.2, -a, 0, H * (.06 + r() * .3) * (r() < .2 ? .2 : 1)]); } };
  const W2 = w / 2, D2 = d / 2; wall(-W2, -D2, W2, -D2, h); wall(W2, -D2, W2, D2, h); wall(W2, D2, -W2, D2, h, 4.2); wall(-W2, D2, -W2, -D2, h);
  const nt = 5; for (let i = 0; i <= nt; i++) { const p = i / nt; for (const [x, z] of [[lerp(-W2, W2, p), -D2], [lerp(-W2, W2, p), D2], [-W2, lerp(-D2, D2, p)], [W2, lerp(-D2, D2, p)]]) { if (Math.abs(z - D2) < .1 && Math.abs(x) < 6) continue; P.push([x, z, 2.4, h * 1.12, 2.4, 0, 1, h * (.1 + r() * .32)]); } }
  [-1, 1].forEach(s => P.push([s * 4.6, D2 + .4, 3.2, h * 1.5, 3.2, 0, 1, h * (.15 + r() * .2)]));   // gate towers
  const hw = w * .42, hd = d * .38, hz = -d * .12; wall(-hw / 2, hz - hd / 2, hw / 2, hz - hd / 2, h * .9); wall(hw / 2, hz - hd / 2, hw / 2, hz + hd / 2, h * .9); wall(hw / 2, hz + hd / 2, -hw / 2, hz + hd / 2, h * .9, 2.6); wall(-hw / 2, hz + hd / 2, -hw / 2, hz - hd / 2, h * .9);
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * hw * .8, z = hz + (r() - .5) * hd * .7; P.push([x, z, .9, h * .8, .9, 0, 1, h * (.04 + r() * .12)]); }   // columns of the inner hall
  const box = P.filter(p => !p[6]), cyl = P.filter(p => p[6]); const mat = new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1 });
  const ib = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, box.length), ic = new THREE.InstancedMesh(new THREE.CylinderGeometry(.5, .54, 1, 14), mat, cyl.length); g.add(ib, ic);
  const C0 = new THREE.Color(col), C1 = new THREE.Color('#8a7458'), C = new THREE.Color(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
  const roof = new THREE.Mesh(new THREE.BoxGeometry(hw, .6, hd), mat.clone()); roof.material.color.set('#9c8060'); roof.position.set(0, h * .9 + .3, hz); g.add(roof);
  const rub = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#9a8262', roughness: 1 }), 220), RB = [];
  for (let i = 0; i < 220; i++) { const p = P[Math.floor(r() * P.length)]; RB.push([p[0] + (r() - .5) * 7, p[1] + (r() - .5) * 7, .4 + r() * 1.3, r() * 6.3]); } g.add(rub);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w + 30, d + 30).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#a48a66', roughness: 1 })); fl.position.y = .02; g.add(fl);
  const dust = particles({ n: 600, box: [w * 1.3, h * 1.2, d * 1.3], center: [0, h * .4, 0], color: '#d8c4a0', size: 5, speed: .5, opacity: 0, seed }); g.add(dust); dust.userData.k = v => { dust.material.uniforms ? (dust.material.uniforms.opacity ? dust.material.uniforms.opacity.value = .6 * v : 0) : 0; dust.visible = v > .01; };
  const put = (im, L, u) => { L.forEach((p, i) => { const k = ease(clamp(u * 1.25 - (i % 7) * .035)), H = lerp(p[3], p[7], k), sink = k * .25; S.set(p[2] * (p[6] ? 1 : 1), Math.max(.05, H), p[4]); E.set(0, p[5], 0); Q.setFromEuler(E); V.set(p[0], H / 2 - sink, p[1]); M.compose(V, Q, S); im.setMatrixAt(i, M); im.setColorAt(i, C.copy(C0).lerp(C1, k).offsetHSL(0, 0, ((i * 37) % 11 - 5) * .006)); }); im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; };
  const a0 = new THREE.Object3D(); a0.position.set(0, h * .6, D2 + 2); g.add(a0); const a1 = new THREE.Object3D(); a1.position.set(0, h * 1.6, D2); g.add(a1);
  g.userData = { gate: a0, top: a1, dust, ruin: u => { u = clamp(u); put(ib, box, u); put(ic, cyl, u); roof.visible = u < .25; roof.position.y = h * .9 + .3 - u * 8;
    RB.forEach((b, i) => { const k = clamp(u * 1.6 - .3 - (i % 5) * .05); S.set(b[2] * 1.4 * k + .001, b[2] * .55 * k + .001, b[2] * k + .001); E.set(b[3] * .2, b[3], 0); Q.setFromEuler(E); V.set(b[0], b[2] * .2 * k, b[1]); M.compose(V, Q, S); rub.setMatrixAt(i, M); }); rub.instanceMatrix.needsUpdate = true; } };
  g.userData.ruin(0); return g;
}

// ---------- ep83 (Ibn Fahd al-Hilli, Karbala): fahdShrine ----------
// fahdShrine: an ORIGINAL model of a scholar's house in Karbala that became his shrine and a seminary: a brick courtyard block on a street (+z),
// the ground floor an arcade (mosque and pilgrims' lodging, lamp-lit arches), an upper storey of small arched windows (the seminary), and over the
// back room a small tiled (kashani) dome with a script band and a gold finial above his grave. grow(u): 0 = only the plain one-storey house,
// .3-.7 the upper storey rises, .6-1 the dome rises; glow(v) lights the arches, windows and the dome band at night (keep ≤ .9);
// userData.domeTop / door / grave anchors. Origin ground centre, street side +z.
export function fahdShrine({ w = 22, d = 20, seed = 83 } = {}) {
  const g = new THREE.Group(); const r = rng(seed);
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c09a6c', mortar: '#8c6a46', repeat: [6, 2] }), roughness: .95 });
  const brick2 = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#b88f62', mortar: '#8c6a46', repeat: [6, 2] }), roughness: .95 });
  const trim = MAT.tile({ base: '#1b6d82', line: '#f2e6c6', accent: '#e0b040', repeat: [10, 1] });
  const H1 = 5, H2 = 4.2, t = .6;
  const box = (grp, sx, sy, sz, x, y, z, m = brick) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); grp.add(b); return b; };
  // ground floor: arcade on the street, plain walls round a court
  const ground = new THREE.Group(); g.add(ground);
  const arc = arcade({ n: 5, w: w / 5, h: H1, aw: 2.9, ah: 3.9, depth: .9, mat: brick, trim }); arc.position.set(0, 0, d / 2); ground.add(arc);
  box(ground, t, H1, d, -w / 2, H1 / 2, 0); box(ground, t, H1, d, w / 2, H1 / 2, 0); box(ground, w, H1, t, 0, H1 / 2, -d / 2);
  const slab = box(ground, w + .4, .35, d + .4, 0, H1 + .17, 0, brick2); slab.scale.set(1, 1, 1);
  const lit = []; // emissive panels: the lamp-lit backs of the arches, the windows
  const em = (col, k0 = 0) => { const m = new THREE.MeshStandardMaterial({ color: '#1a1006', emissive: col, emissiveIntensity: k0, roughness: 1 }); lit.push(m); return m; };
  const archBack = em('#ffb45a'); for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.7), archBack); p.position.set(-w / 2 + w / 10 + i * w / 5, 1.85, d / 2 - .8); ground.add(p); }
  const floor = tiledFloor({ w: w - 1, d: d - 1, base: '#cdb48c', line: '#8a6b45', accent: '#1b6d82', rep: 6 }); floor.position.y = .03; ground.add(floor);
  // upper storey (the seminary): a ring of rooms with small arched windows on every side
  const upper = new THREE.Group(); upper.position.y = H1 + .35; g.add(upper);
  box(upper, w, H2, t, 0, H2 / 2, d / 2 - .3, brick2); box(upper, w, H2, t, 0, H2 / 2, -d / 2 + .3, brick2); box(upper, t, H2, d, -w / 2 + .3, H2 / 2, 0, brick2); box(upper, t, H2, d, w / 2 - .3, H2 / 2, 0, brick2);
  const band = box(upper, w + .3, .45, d + .3, 0, H2 + .2, 0, trim); band.scale.set(1, 1, 1);
  const winM = em('#ffc070');
  const winGeo = (() => { const s = new THREE.Shape(); const ww = .5, hh = 1.0; s.moveTo(-ww, 0); s.lineTo(-ww, hh); s.absarc(0, hh, ww, Math.PI, 0, true); s.lineTo(ww, 0); s.lineTo(-ww, 0); return new THREE.ShapeGeometry(s, 8); })();
  const addWins = (n, len, place) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(winGeo, winM); place(m, -len / 2 + len / n * (i + .5)); upper.add(m); } };
  addWins(7, w - 2, (m, x) => { m.position.set(x, 1.3, d / 2 + .02); });
  addWins(6, d - 2, (m, z) => { m.position.set(w / 2 + .02, 1.3, z); m.rotation.y = Math.PI / 2; });
  addWins(6, d - 2, (m, z) => { m.position.set(-w / 2 - .02, 1.3, z); m.rotation.y = -Math.PI / 2; });
  // the tomb room's dome over the back of the court, on a square base and an octagonal drum, tiled turquoise with a yellow pattern, gold finial
  const tomb = new THREE.Group(); tomb.position.set(0, H1 + .35, -d / 4 + .5); g.add(tomb);
  box(tomb, 8, 3.2, 8, 0, 1.6, 0, brick);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.8, 2.2, 8), brick2); drum.position.y = 3.2 + 1.1; tomb.add(drum);
  const bandM = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#0f3f7a', line: '#f2e6c6', accent: '#f0c040', repeat: [8, 1] }), emissive: '#f0c060', emissiveIntensity: 0, roughness: .5 }); lit.push(bandM);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(3.66, 3.66, .7, 32, 1, true), bandM); ring.position.y = 3.2 + 1.6; tomb.add(ring);
  const kashi = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1e8a9a', line: '#f6efd8', accent: '#e8c040', repeat: [10, 3] }), roughness: .45, metalness: .05 });
  const dm = dome({ r: 3.4, h: 4.8, drumH: .01, onion: 1.08, ribs: 12, windows: 0, mat: kashi, finial: true }); dm.position.y = 5.4; tomb.add(dm);
  const glowS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,214,140,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glowS.scale.set(14, 10, 1); glowS.position.y = 6; tomb.add(glowS);
  // the grave inside (seen through the arches): green cloth inside a copper enclosure
  const grave = plainGrave({ l: 2, w: .8, cloth: '#1d5a3a', seed }); grave.position.set(0, 0, -d / 4 + .5); g.add(grave);
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  const anchors = { domeTop: A(0, H1 + .35 + 5.4 + 9, -d / 4 + .5), door: A(0, H1 + 1, d / 2 + 1), grave: A(0, 1.6, -d / 4 + .5) };
  let G = 1, V = 0;
  const apply = () => { const u2 = clamp((G - .3) / .4), u3 = clamp((G - .6) / .4); upper.scale.y = Math.max(.001, u2); upper.visible = u2 > .01; tomb.scale.set(1, Math.max(.001, u3), 1); tomb.visible = u3 > .01;
    lit.forEach(m => m.emissiveIntensity = (m === winM ? 1.4 * u2 : m === bandM ? .5 * u3 : 1.3) * V); glowS.material.opacity = .22 * V * u3; };
  g.userData = { ...anchors, anchors, grave, upper, tomb, dome: dm, grow: u => { G = clamp(u); apply(); }, glow: v => { V = clamp(v); apply(); } };
  apply(); return g;
}

// ---------- ep84 (the shrine of Sayyida Zainab, south of Damascus: the village of Rawiya that became a town in her name) ----------
// zainabShrine: an ORIGINAL model in the manner of the Sayyida Zainab shrine (not traced from any photo): a square sanctuary in the middle of a
// square court ringed by arcades (gate iwan on +z), the sanctuary clad in blue-and-turquoise tile with a gold-framed iwan on +z, a gold onion dome
// on a tall tiled drum with a script band, and two tall tiled minarets with gold balconies at the front corners. Origin = ground centre of the
// sanctuary; KEEP the group at y = 0 (tile() clips in world y).
// userData: grow(u) court → hall → dome → minarets; tile(u) the tiles climb over plain stone from the ground up (Iranian tile work); gild(u) the
// gold climbs the dome over a plain plaster shell (needs ST.R.localClippingEnabled = true); glow(v) lights the arcades and iwans for dusk/night;
// domeTop / iwan / court anchors; C = court half-size.
export function zainabShrine({ w = 20, h = 11, domeR = 6.4, minH = 40, C = 46, seed = 84 } = {}) {
  const g = new THREE.Group(); const gold = MAT.gold();
  const pTile = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), pStone = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const tl = MAT.tile({ base: '#1b5f96', line: '#f4ecd2', accent: '#e8c050', repeat: [5, 3] }), tl2 = MAT.tile({ base: '#14808c', line: '#f6efd8', accent: '#e8b84a', repeat: [3, 12] }), tlD = MAT.tile({ base: '#123f78', line: '#f2ead2', accent: '#f0c040', repeat: [14, 2] });
  const stone = () => new THREE.MeshStandardMaterial({ color: '#cbbd9e', roughness: .9 });
  const sH = stone(), sM = stone(), sD = stone(); [tl, tl2, tlD].forEach(m => m.clippingPlanes = [pTile]); [sH, sM, sD].forEach(m => m.clippingPlanes = [pStone]);
  const ws = new THREE.MeshStandardMaterial({ color: '#d6c9b2', roughness: .75 });
  const court = new THREE.Group(), body = new THREE.Group(), top = new THREE.Group(), mins = new THREE.Group(); g.add(court, body, top, mins);
  // court: tiled floor + arcades on four sides (front split round a gate iwan)
  const fl = tiledFloor({ w: C * 2, d: C * 2, base: '#cfc2a8', line: '#9a8a6c', accent: '#1b5f96', rep: 14 }); fl.position.y = .04; court.add(fl);
  const lit = []; const em = c => { const m = new THREE.MeshStandardMaterial({ color: '#1a1006', emissive: c, emissiveIntensity: 0, roughness: 1 }); lit.push(m); return m; };
  const backM = em('#ffc070'); const atr = MAT.tile({ base: '#1b5f96', repeat: [12, 1] });
  const side = (len, x, z, ry) => { const n = Math.max(2, Math.round(len / 5.2)); const a = arcade({ n, w: len / n, h: 7, aw: (len / n) * .66, ah: 5.2, depth: 1.2, mat: ws, trim: atr }); a.position.set(x, 0, z); a.rotation.y = ry; court.add(a);
    const bk = new THREE.Mesh(new THREE.PlaneGeometry(len, 5), backM); bk.position.set(x - Math.sin(ry) * 1.0, 2.5, z - Math.cos(ry) * 1.0); bk.rotation.y = ry + Math.PI; court.add(bk);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(len, .5, 6), ws); roof.position.set(x - Math.sin(ry) * 3, 7.1, z - Math.cos(ry) * 3); roof.rotation.y = ry; court.add(roof); };
  side(C * 2, 0, -C, 0); side(C * 2, -C, 0, Math.PI / 2); side(C * 2, C, 0, -Math.PI / 2);
  const half = C - 6; side(half, -C + half / 2, C, Math.PI); side(half, C - half / 2, C, Math.PI);
  const gate = archWall({ w: 12, h: 13, aw: 6.4, ah: 10.4, depth: 2, mat: tl, trim: gold }); gate.position.set(0, 0, C); court.add(gate);
  const gateS = archWall({ w: 12, h: 13, aw: 6.4, ah: 10.4, depth: 2, mat: sH }); gateS.position.set(0, 0, C); court.add(gateS);
  // sanctuary: tile shell + stone shell (tile() moves the line between them), script band, gold iwan with a lit recess
  const dual = (geo, mt, ms, x, y, z, grp = body) => { const a = new THREE.Mesh(geo, mt), b = new THREE.Mesh(geo, ms); a.position.set(x, y, z); b.position.set(x, y, z); grp.add(a, b); return [a, b]; };
  dual(new THREE.BoxGeometry(w, h, w), tl, sH, 0, h / 2, 0);
  const cb = calligraphyBand({ w: w * .96, h: 1, seed }); cb.position.set(0, h - .8, w / 2 + .06); body.add(cb);
  const iw = archWall({ w: 9, h: h * 1.32, aw: 5.4, ah: h, depth: 1.8, mat: tl, trim: gold }); iw.position.set(0, 0, w / 2 + .7); body.add(iw);
  const iwS = archWall({ w: 9, h: h * 1.32, aw: 5.4, ah: h, depth: 1.8, mat: sH }); iwS.position.set(0, 0, w / 2 + .7); body.add(iwS);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(9.4, .35, 2.1), gold); fr.position.set(0, h * 1.32, w / 2 + .7); body.add(fr);
  const recess = em('#ffc878'); const rp = new THREE.Mesh(new THREE.PlaneGeometry(5.2, h * .95), recess); rp.position.set(0, h * .47, w / 2 + .05); body.add(rp);
  // dome: tiled drum (dual) + gold onion shell + band; gildDome over it for the gilding
  const drumH = domeR * .85; dual(new THREE.CylinderGeometry(domeR * .98, domeR * .98, drumH, 48, 1, true), tlD, sD, 0, h + drumH / 2, 0, top);
  const dm = dome({ r: domeR, h: domeR * 1.45, drumH, onion: 1.1, mat: gold, drumMat: tlD, ribs: 0, windows: 12 }); dm.position.y = h; dm.children[0].visible = false; top.add(dm);
  const bd = domeBand({ r: domeR * 1.01, h: 1, seed, base: '#0b3a5c', glow: .6 }); bd.position.y = h + drumH + domeR * .3; bd.userData.reveal(1); top.add(bd);
  const gd = gildDome({ r: domeR, h: domeR * 1.45, drumH, onion: 1.1, mat: new THREE.MeshStandardMaterial({ color: '#d8cdb6', roughness: .85 }) }); gd.position.y = h; top.add(gd);
  // minarets: tiled + stone copies (tile() reveals), gold balconies
  [-1, 1].forEach(s => { const a = minaret({ h: minH, r: 1.1, mat: ws, tile: tl2, gold, balconies: 2 }), b = minaret({ h: minH, r: 1.1, mat: ws, tile: sM, gold, balconies: 2 });
    for (const m of [a, b]) { m.position.set(s * (w / 2 + 2.2), 0, w / 2 + 2.2); mins.add(m); } });
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  const domeTop = h + drumH + domeR * 1.45 + domeR * .8; const anchors = { domeTop: A(0, domeTop, 0), iwan: A(0, h * .7, w / 2 + 1.5), court: A(0, 1.5, C * .55) };
  const L = new THREE.PointLight('#ffc47a', 0, 70, 1.3); L.position.set(0, 8, w + 6); g.add(L);
  let GR = 1, V = 0, TU = 1;
  const apply = () => { const c = easeOut(clamp(GR / .35)), b = easeOut(clamp((GR - .25) / .35)), d = easeOut(clamp((GR - .5) / .3)), m = easeOut(clamp((GR - .65) / .35));
    court.scale.set(1, Math.max(.001, c), 1); court.visible = c > .002; body.scale.set(1, Math.max(.001, b), 1); body.visible = b > .002; top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, d)); top.visible = d > .002;
    mins.scale.set(1, Math.max(.001, m), 1); mins.visible = m > .002; lit.forEach(x => x.emissiveIntensity = (x === recess ? 1.1 : 1.0) * V); L.intensity = 50 * V;
    const y = lerp(-.5, minH * 1.15, TU); pTile.constant = y; pStone.constant = -y; };
  g.userData = { ...anchors, anchors, dome: dm, gildDome: gd, C, h, domeR, drumH,
    grow: u => { GR = clamp(u); apply(); }, glow: v => { V = clamp(v); apply(); }, tile: u => { TU = clamp(u); apply(); }, gild: u => { gd.userData.gild(u); } };
  gd.userData.gild(1); apply(); return g;
}
// townGrow: a town of flat-roofed concrete/stone blocks (2–5 storeys, roof boxes and water tanks, a few older one-storey mud houses near the centre)
// as InstancedMeshes that rise out of the ground in a ring running outward from `from` — "houses rose round it". grow(rad): houses closer than rad
// stand (each eases up over `soft` metres of the front); village(k) keeps only the `nVillage` houses nearest the centre visible at full height when
// k = 1 (the old village). lots = [[x, z, sx, sz, h, dist]] for windowLamps (pts at facade heights). clear = [[x, z, r]].
export function townGrow({ n = 900, w = 900, d = 900, from = [0, 0], clear = [], seed = 84, soft = 60, nVillage = 36, col = '#d6c7a8' } = {}) {
  const g = new THREE.Group(), r = rng(seed); const lots = [];
  for (let i = 0; i < n * 5 && lots.length < n; i++) { const x = (r() - .5) * w, z = (r() - .5) * d; if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue;
    const dist = Math.hypot(x - from[0], z - from[1]); if (lots.some(l => Math.abs(x - l[0]) < (l[2] + 9) / 2 + 3 && Math.abs(z - l[1]) < (l[3] + 9) / 2 + 3)) continue;
    const sx = 9 + r() * 9, sz = 9 + r() * 9, fl = 1 + Math.floor(r() * r() * 5 + (dist < 260 ? r() * 2 : 0)); lots.push([x, z, sx, sz, 3.3 * fl + .6, dist]); }
  lots.sort((a, b) => a[5] - b[5]);
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .95 }), roofM = new THREE.MeshStandardMaterial({ color: '#8f8676', roughness: 1 }), tankM = new THREE.MeshStandardMaterial({ color: '#f0efe8', roughness: .5 });
  const blocks = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), mat, lots.length), roofs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), roofM, lots.length), tanks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.6, .6, 1.2, 8).translate(0, .6, 0), tankM, lots.length * 2);
  const C = new THREE.Color(); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3();
  const base = lots.map((l, i) => { const ry = (r() - .5) * .2, old = i < nVillage; const h = old ? 3.2 + r() * .8 : l[4];
    C.set(old ? '#b8936a' : col).offsetHSL((r() - .5) * .03, (r() - .5) * .08, (r() - .5) * .12); blocks.setColorAt(i, C); return { x: l[0], z: l[1], sx: old ? l[2] * .7 : l[2], sz: old ? l[3] * .7 : l[3], h, ry, dist: l[5], old, rx: (r() - .5) * .5, rz: (r() - .5) * .5, tk: r() < .7 && !old }; });
  let RAD = 1e9, VIL = 0;
  const apply = () => { let kt = 0; base.forEach((b, i) => { let k = clamp((RAD - b.dist) / soft); k = k * k * (3 - 2 * k); if (VIL > 0 && i < nVillage) k = Math.max(k, VIL); if (VIL > 0 && i >= nVillage) k *= 1 - VIL;
      const hh = Math.max(.01, b.h * k); Q.setFromEuler(new THREE.Euler(0, b.ry, 0));
      M.compose(V3.set(b.x, k > .001 ? 0 : -50, b.z), Q, S3.set(b.sx, hh, b.sz)); blocks.setMatrixAt(i, M);
      M.compose(V3.set(b.x + b.rx * b.sx * .5, k > .001 ? hh : -50, b.z + b.rz * b.sz * .5), Q, S3.set(b.sx * .3, b.old ? .01 : 2.4 * k, b.sz * .3)); roofs.setMatrixAt(i, M);
      if (b.tk) { for (const o of [-1, 1]) { M.compose(V3.set(b.x + o * b.sx * .3, k > .98 ? hh : -50, b.z - b.sz * .3), Q, S3.set(1, 1, 1)); tanks.setMatrixAt(kt++, M); } } });
    tanks.count = kt; blocks.instanceMatrix.needsUpdate = roofs.instanceMatrix.needsUpdate = tanks.instanceMatrix.needsUpdate = true; };
  g.add(blocks, roofs, tanks);
  g.userData = { lots: base, grow: rad => { RAD = rad; apply(); }, village: k => { VIL = clamp(k); apply(); },
    windowPts: (per = 3, seed2 = 85) => { const q = rng(seed2), P = []; base.forEach(b => { if (b.old) return; for (let j = 0; j < per; j++) { const sd = Math.floor(q() * 4), a = b.ry + sd * Math.PI / 2, hw = (sd % 2 ? b.sx : b.sz) / 2 + .1, along = (q() - .5) * (sd % 2 ? b.sz : b.sx) * .8;
        P.push([b.x + Math.sin(a) * hw + Math.cos(a) * along, 1.6 + q() * Math.max(.5, b.h - 3), b.z + Math.cos(a) * hw - Math.sin(a) * along]); } }); return P; } };
  apply(); return g;
}

// ---------- added ep86 (The shrine of Hani ibn Urwa, Kufa: the host who would not hand over his guest) ----------
// haniShrine: an ORIGINAL small shrine in the manner of the tomb of Hani ibn Urwa in the precinct of Muslim ibn Aqil's shrine at Kufa: a square sanctuary in buff brick with a
// tiled skirt and an inscription band, a three-arch portico on +z, and a ribbed dome of green-and-turquoise kashani tile on a tiled drum with windows (no minarets: it sits
// beside a larger shrine). grow(u) raises it over a grave (hall → portico → dome), glow(v) for dusk/night (≤ .9). Origin = the grave (floor centre).
// userData: domeAnchor, porchAnchor, grow, glow.
export function haniShrine({ w = 11, h = 7.2, domeR = 4.2, seed = 86 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold();
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c9a878', mortar: '#9a7a52', repeat: [4, 2] }), color: '#ffffff', roughness: .9 });
  const skirt = MAT.tile({ base: '#1d6e78', line: '#f2ead2', accent: '#d8b04a', repeat: [5, 1] });
  const kash = MAT.tile({ base: '#2f7f5a', line: '#e8f0dc', accent: '#2a9aa8', repeat: [14, 4] }), drumT = MAT.tile({ base: '#16627a', line: '#f2ead2', accent: '#e0b850', repeat: [10, 1] });
  const body = new THREE.Group(), porch = new THREE.Group(), top = new THREE.Group(); g.add(body, porch, top);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), brick); hall.position.y = h / 2; body.add(hall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .12, 1.4, w + .12), skirt); sk.position.y = .7; body.add(sk);
  const cb = calligraphyBand({ w: w * .94, h: .8, seed }); cb.position.set(0, h - .65, w / 2 + .07); body.add(cb);
  const cor = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .35, w + .5), brick); cor.position.y = h + .17; body.add(cor);
  // portico: three arches on +z, a flat roof, a lit doorway behind
  const pd = 3.4, pa = arcade({ n: 3, w: w / 3, h: h * .72, aw: w / 3 * .7, ah: h * .56, depth: .7, mat: brick, trim: skirt }); pa.position.set(0, 0, w / 2 + pd); porch.add(pa);
  const pr = new THREE.Mesh(new THREE.BoxGeometry(w, .4, pd + .6), brick); pr.position.set(0, h * .72 + .2, w / 2 + pd / 2); porch.add(pr);
  [-1, 1].forEach(s => { const sw = new THREE.Mesh(new THREE.BoxGeometry(.6, h * .72, pd), brick); sw.position.set(s * (w / 2 - .3), h * .36, w / 2 + pd / 2); porch.add(sw); });
  const pf = tiledFloor({ w: w - 1, d: pd, base: '#d8c8a8', line: '#9a8460', accent: '#2a7a7a', rep: 4 }); pf.position.set(0, .03, w / 2 + pd / 2); porch.add(pf);
  const dm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .12 }), dr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, h * .6), dm); dr.position.set(0, h * .3, w / 2 + .06); body.add(dr);
  // dome: tiled drum + ribbed kashani dome + small gold finial
  const d = dome({ r: domeR, h: domeR * 1.25, drumH: domeR * .7, onion: 1.04, mat: kash, drumMat: drumT, ribs: 12, windows: 10 }); d.position.y = h + .35; top.add(d);
  const bd = domeBand({ r: domeR * 1.0, h: .7, seed, base: '#0b3a5c', glow: .6 }); bd.position.y = h + .35 + domeR * .35; bd.userData.reveal(1); top.add(bd);
  const an = new THREE.Object3D(); an.position.set(0, h + domeR * 2.3, 0); g.add(an); const pa2 = new THREE.Object3D(); pa2.position.set(0, h * .8, w / 2 + pd + .5); g.add(pa2);
  const L = new THREE.PointLight('#ffc47a', 0, 34, 1.4); L.position.set(0, 3.5, w / 2 + pd + 2); g.add(L);
  g.userData = { domeAnchor: an, porchAnchor: pa2, dome: d,
    glow: v => { const k = clamp(v); dm.emissiveIntensity = .12 + .7 * k; L.intensity = 30 * k; },
    grow: u => { const b = easeOut(clamp(u / .45)), p = easeOut(clamp((u - .3) / .35)), t = easeOut(clamp((u - .5) / .5)); body.scale.set(1, Math.max(.001, b), 1); porch.scale.set(1, Math.max(.001, p), 1);
      top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, t)); g.visible = u > .002; } };
  return g;
}

// ---------- ep87 (Shahid Thani: teacher of the five schools by day, firewood at night): firewood, axe, woodcutter, donkey, bareTree, templeColumns ----------
// firewood: a bundle of cut sticks bound with two cords, lying along local x (length len). Original modelling.
export function firewood({ len = 1.1, n = 14, r = .2, seed = 87 } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const bark = new THREE.MeshStandardMaterial({ color: '#4a3222', roughness: 1 }), cut = new THREE.MeshStandardMaterial({ color: '#8a6a48', roughness: .95 });
  for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, rr = Math.sqrt(R()) * r, sr = .022 + R() * .03, l = len * (.85 + R() * .3);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(sr, sr * 1.1, l, 6), [bark, cut, cut]); st.rotation.z = Math.PI / 2 + (R() - .5) * .12; st.rotation.y = (R() - .5) * .1;
    st.position.set((R() - .5) * .08, Math.sin(a) * rr, Math.cos(a) * rr); g.add(st); }
  const cord = new THREE.MeshStandardMaterial({ color: '#4a3826', roughness: 1 });
  [-.28, .28].forEach(x => { const c = new THREE.Mesh(new THREE.TorusGeometry(r * .92, .008, 6, 18), cord); c.rotation.y = Math.PI / 2; c.position.x = x * len; g.add(c); });
  return g;
}
// axe: wooden haft with an iron head; origin at the grip end, haft along +y.
export function axe({ l = .85 } = {}) {
  const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.CylinderGeometry(.018, .024, l, 8).translate(0, l / 2, 0), new THREE.MeshStandardMaterial({ color: '#6a4a2a', roughness: .8 })); g.add(h);
  const sh = new THREE.Shape(); sh.moveTo(0, -.05); sh.lineTo(.16, -.09); sh.quadraticCurveTo(.2, 0, .16, .09); sh.lineTo(0, .05); sh.closePath();
  const hd = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: false }).translate(0, 0, -.015), new THREE.MeshStandardMaterial({ color: '#5a5a60', metalness: .8, roughness: .35 })); hd.position.y = l - .06; g.add(hd);
  return g;
}
// woodcutter: a featureless dark figure (silhouette) with one arm holding an axe; userData.chop(ph) swings it overhead and down (ph in radians, one stroke per 2π),
// userData.hit(ph) = 1 at the moment the blade lands. Faces -z (the blade lands in front of him at about z -.75, y .35).
export function woodcutter({ h = 1.78, stoop = .12 } = {}) {
  const g = silhouette({ pose: 'stand', h, stoop }); const m = MAT.dark();
  const sh = new THREE.Group(); sh.position.set(h * .14, h * .76, -h * .02); g.add(sh);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(h * .035, h * .03, h * .36, 8).translate(0, -h * .18, 0), m); sh.add(arm);
  const hand = new THREE.Group(); hand.position.y = -h * .36; sh.add(hand); const ax = axe({ l: h * .48 }); ax.rotation.x = Math.PI; ax.position.y = h * .02; hand.add(ax);
  const sh2 = new THREE.Group(); sh2.position.set(-h * .14, h * .76, -h * .02); g.add(sh2); sh2.add(new THREE.Mesh(new THREE.CylinderGeometry(h * .035, h * .03, h * .36, 8).translate(0, -h * .18, 0), m)); sh2.rotation.x = -.5;
  const pose = ph => { const p = ((ph % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2); // 0..1: raise (0-.6), strike (.6-.75), recover
    const a = p < .6 ? lerp(-.3, 3.0, ease(p / .6)) : p < .75 ? lerp(3.0, -1.35, easeIn((p - .6) / .15)) : lerp(-1.35, -.3, ease((p - .75) / .25)); sh.rotation.x = -a; sh2.rotation.x = -a * .85; sh2.position.x = lerp(-h * .14, -h * .02, clamp(a / 3)); return p; };
  g.userData.chop = ph => pose(ph); g.userData.hit = ph => { const p = ((ph % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / (Math.PI * 2); return Math.max(0, 1 - Math.abs(p - .75) / .04); };
  g.userData.lantern = null; pose(0); return g;
}
// donkey: stylised featureless donkey (quadruped) with long ears, a pack saddle and (load) two bundles of firewood across it; head to -z.
// userData.walk(ph, amp) = an amble (legs in diagonal pairs, gentle nod), userData.load (group) can be hidden.
export function donkey({ h = .95, col = '#6e6258', load = true, seed = 87 } = {}) {
  const g = quadruped({ h, col, len: 1.15, girth: .34, neck: [.24, .36], neckR: .11, head: [.095, .105, .25], ears: 'up', tail: 'long', legR: .062, belly: '#b8ab9a' });
  const m = new THREE.MeshStandardMaterial({ color: col, roughness: .9 }); const torso = g.children[0]; const nk = torso.children.find(c => c.isGroup);
  if (nk) [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.ConeGeometry(h * .035, h * .26, 7), m); e.position.set(s * h * .05, h * .36 + h * .2, -h * .24 + h * .02); e.rotation.z = s * -.28; e.rotation.x = .25; nk.add(e); });
  const mane = new THREE.Mesh(new THREE.BoxGeometry(h * .03, h * .3, h * .07), new THREE.MeshStandardMaterial({ color: '#2a2420', roughness: 1 })); mane.position.set(0, h * .26, -h * .13); mane.rotation.x = -.75; if (nk) nk.add(mane);
  const ld = new THREE.Group(); ld.position.y = h * 1.0 + h * .25 * .9; torso.add(ld); g.userData.load = ld;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(h * .78, h * .05, h * .62), new THREE.MeshStandardMaterial({ color: '#7a2a20', roughness: .9 })); pad.position.y = -h * 1.0 + h * .02; ld.add(pad);
  ld.position.y = h * .25 * .95; // relative to torso centre (torso.position.y = h)
  if (load) { [-1, 1].forEach((s, i) => { const b = firewood({ len: h * 1.05, n: 12, r: h * .14, seed: seed + i }); b.rotation.y = Math.PI / 2; b.position.set(s * h * .4, -h * .06, 0); ld.add(b); });
    const top = firewood({ len: h * 1.1, n: 10, r: h * .12, seed: seed + 5 }); top.rotation.y = Math.PI / 2; top.position.set(0, h * .2, 0); ld.add(top); }
  pad.position.y = -h * .02;
  const legs = []; g.children.forEach(c => { if (c.isGroup && c !== torso) legs.push(c); });
  g.userData.walk = (ph, amp = 1) => { g.userData.run(0, 0); legs.forEach((L, i) => { const diag = (i === 0 || i === 3) ? 0 : Math.PI; const a = Math.sin(ph + diag); L.rotation.x = a * .38 * amp; if (L.children[1]) L.children[1].rotation.x = Math.max(0, -Math.cos(ph + diag)) * .5 * amp; });
    torso.position.y = h * 1.0 + Math.abs(Math.sin(ph)) * h * .025 * amp; if (nk) nk.rotation.x = Math.sin(ph * 2) * .06 * amp; };
  g.userData.walk(0, 0); return g;
}
// bareTree: a leafless, gnarled tree (trunk + forking branches as tubes) for a night wood; userData.trunkTop.
export function bareTree({ h = 6, seed = 87, col = '#2e241c' } = {}) {
  const g = new THREE.Group(); const R = rng(seed); const m = new THREE.MeshStandardMaterial({ color: col, roughness: 1 });
  const grow = (p0, dir, len, r, d) => { const p1 = p0.clone().add(dir.clone().multiplyScalar(len)); const mid = p0.clone().lerp(p1, .5).add(new THREE.Vector3((R() - .5) * len * .2, 0, (R() - .5) * len * .2));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, mid, p1]), 6, r, 6, false), m));
    if (d <= 0 || r < .02) return; const k = 2 + (R() < .4 ? 1 : 0);
    for (let i = 0; i < k; i++) { const nd = dir.clone().add(new THREE.Vector3((R() - .5) * 1.4, .35 + R() * .5, (R() - .5) * 1.4)).normalize(); grow(p1, nd, len * (.62 + R() * .18), r * .62, d - 1); } };
  grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), h * .42, h * .045, 4); g.userData.trunkTop = new THREE.Vector3(0, h * .42, 0); return g;
}
// templeColumns: an ORIGINAL model of a ruined Roman-era temple colonnade on a high podium (in the manner of the great columns of Baalbek): n tall columns
// with an abstract fluting texture, flared capitals, a surviving stretch of entablature with a cornice over them, a stepped stone podium and fallen drums.
export function templeColumns({ n = 6, h = 20, r = 1.1, gap = 4.6, podH = 6, seed = 87, tint = '#d8b88c' } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const flute = canvasTex(256, 64, c => { c.fillStyle = '#e6d2b0'; c.fillRect(0, 0, 256, 64); for (let i = 0; i < 24; i++) { const x = i * 256 / 24; const gr = c.createLinearGradient(x, 0, x + 256 / 24, 0); gr.addColorStop(0, '#b89c74'); gr.addColorStop(.5, '#efe0c4'); gr.addColorStop(1, '#a88c66'); c.fillStyle = gr; c.fillRect(x, 0, 256 / 24, 64); }
    for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(90,70,40,.35)'; c.fillRect(0, k * 64 / 6, 256, 1.2); } });
  flute.wrapS = flute.wrapT = THREE.RepeatWrapping; flute.repeat.set(1, 4);
  const cm = new THREE.MeshStandardMaterial({ map: flute, color: tint, roughness: .85 }); const sm = stoneMat(tint, .9);
  const W = (n - 1) * gap + r * 4;
  const pod = new THREE.Mesh(new THREE.BoxGeometry(W + 4, podH, r * 6), sm); pod.position.y = podH / 2; g.add(pod);
  for (let k = 0; k < 4; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(W + 4 - k * .01, .6, 1.2), sm); st.position.set(0, podH - k * .6 - .3, r * 3 + .6 + k * 1.2); st.scale.y = 1; if (k) { st.position.y = podH - k * 1.5; } }
  for (let i = 0; i < n; i++) { const x = -((n - 1) * gap) / 2 + i * gap; const col = new THREE.Group(); col.position.set(x, podH, 0); g.add(col);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.3, r * 1.4, r * .7, 24), sm); base.position.y = r * .35; col.add(base);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(r * .9, r, h, 24, 1, true), cm); sh.position.y = r * .7 + h / 2; col.add(sh);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.55, r * .92, r * 1.6, 16), sm); cap.position.y = r * .7 + h + r * .8; col.add(cap);
    for (let k = 0; k < 8; k++) { const lf = new THREE.Mesh(new THREE.ConeGeometry(r * .3, r * 1.1, 5), sm); const a = k * Math.PI / 4; lf.position.set(Math.cos(a) * r * 1.15, r * .7 + h + r * .55, Math.sin(a) * r * 1.15); lf.rotation.z = -Math.cos(a) * .5; lf.rotation.x = Math.sin(a) * .5; col.add(lf); }
    const ab = new THREE.Mesh(new THREE.BoxGeometry(r * 3.2, r * .5, r * 3.2), sm); ab.position.y = r * .7 + h + r * 1.85; col.add(ab); }
  const top = podH + r * .7 + h + r * 2.1; const en = new THREE.Group(); en.position.y = top; g.add(en);
  const arch = new THREE.Mesh(new THREE.BoxGeometry(W - r, r * 1.6, r * 3), sm); arch.position.y = r * .8; en.add(arch);
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(W - r, r * 1.5, r * 2.9), stoneMat('#c8a87c', .9)); frieze.position.y = r * 2.35; en.add(frieze);
  const corn = new THREE.Mesh(new THREE.BoxGeometry(W + r * .6, r * .7, r * 3.8), sm); corn.position.y = r * 3.45; en.add(corn);
  for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(r * .3, r * .3, r * .4), sm); d.position.set(-W / 2 + (i + .5) * W / 26, r * 3.0, r * 1.7); en.add(d); }
  for (let i = 0; i < 5; i++) { const dr = new THREE.Mesh(new THREE.CylinderGeometry(r * .95, r * .95, r * (1.4 + R() * 1.4), 20), cm); dr.rotation.z = Math.PI / 2; dr.rotation.y = R() * 3; dr.position.set((R() - .5) * W * 1.2, r * .95, r * 5 + R() * 8); g.add(dr); }
  g.userData.top = top + r * 3.8; g.userData.W = W; return g;
}

// ep88 (Nahj al-Balagha: the blank pages) — a large codex lying open whose leaves are separate pieces turning round the spine (local z axis, x = 0).
// kinds: array of 'text' | 'blank' | 'title' per leaf (leaf 0 lies on top of the right-hand stack). Pages extend over local +x (w) and z (−h/2..h/2), face up.
// userData.turn(p): leaves with index < p lie on the left (angle π), leaf floor(p) is mid-turn, the rest on the right; userData.fan(u, a0, a1): every leaf
// stands at its own angle between a0 and a1 (u blends from the current turn pose to the fan); userData.reveal(v) gold glow over the written leaves;
// userData.blank(v) a warm white glow on the blank leaves only ("left empty for words found later"); userData.fill(v) gold script fades onto the blank leaves;
// userData.angles = current angles; userData.blanks = indices of blank leaves; userData.anchor(i) = Object3D at the middle of leaf i.
export function leafBook({ w = 1.1, h = 1.5, kinds = null, seed = 88, cover = '#4a1a12' } = {}) {
  const g = new THREE.Group(); kinds = kinds || ['title', 'text', 'text', 'text', 'blank', 'blank', 'text', 'text', 'text', 'blank', 'blank', 'text', 'text', 'blank', 'blank'];
  const N = kinds.length;
  const scriptTex = (sd, col, bg, title = false) => canvasTex(384, 512, (c, W, H) => {
    if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); const r0 = rng(sd + 3); for (let i = 0; i < 600; i++) { c.fillStyle = `rgba(120,90,40,${r0() * .06})`; c.fillRect(r0() * W, r0() * H, 2 + r0() * 10, 2 + r0() * 10); }
      c.strokeStyle = 'rgba(150,100,30,.75)'; c.lineWidth = 5; c.strokeRect(22, 22, W - 44, H - 44); c.lineWidth = 2; c.strokeRect(32, 32, W - 64, H - 64); }
    if (col) { const rr = rng(sd); c.strokeStyle = col; c.fillStyle = col; c.lineCap = 'round';
      if (title) { c.lineWidth = 8; c.beginPath(); c.ellipse(W / 2, H * .42, W * .3, H * .16, 0, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); c.ellipse(W / 2, H * .42, W * .34, H * .19, 0, 0, 7); c.stroke();
        for (let x = W * .7; x > W * .3;) { c.lineWidth = 7; const l = 14 + rr() * 30; c.beginPath(); c.moveTo(x, H * .45); c.bezierCurveTo(x - l * .2, H * .45 + 14, x - l * .8, H * .45 + 14, x - l, H * .44); c.stroke(); c.beginPath(); c.moveTo(x - 4, H * .45); c.lineTo(x - 6, H * .36 - rr() * 14); c.stroke(); x -= l * .9; } }
      else for (let row = 0; row < 10; row++) { const y = 74 + row * 40; for (let x = W - 50; x > 50;) { const k = rr(); c.lineWidth = 3 + rr() * 1.6;
        if (k < .45) { c.beginPath(); c.moveTo(x, y + 10); c.lineTo(x - 2, y - 8 - rr() * 6); c.stroke(); x -= 8 + rr() * 7; }
        else if (k < .8) { const l = 16 + rr() * 34; c.beginPath(); c.moveTo(x, y + 6); c.bezierCurveTo(x - l * .2, y + 15, x - l * .8, y + 15, x - l, y + 3); c.stroke(); x -= l * .8; }
        else { c.beginPath(); c.arc(x - 4, y - 4, 2.6, 0, 7); c.fill(); x -= 8; } } } }
  });
  const pageGeo = () => { const geo = new THREE.PlaneGeometry(w, h, 12, 1); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + w / 2; p.setX(i, x); p.setZ(i, Math.sin(x / w * Math.PI) * w * .05); } geo.computeVertexNormals(); geo.rotateX(-Math.PI / 2); return geo; };
  const bm = new THREE.MeshStandardMaterial({ color: cover, roughness: .65 });
  const boards = new THREE.Mesh(new THREE.BoxGeometry(w * 2 + .1, .05, h + .1), bm); boards.position.y = -.03; g.add(boards);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, h + .1, 10), bm); spine.rotation.x = Math.PI / 2; spine.position.y = -.01; g.add(spine);
  const blankT = scriptTex(seed, null, '#f3e8cc'); const glowBlank = canvasTex(64, 64, (c, W, H) => { const gr = c.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, W * .7); gr.addColorStop(0, 'rgba(255,250,232,1)'); gr.addColorStop(1, 'rgba(255,236,190,.35)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); });
  const leaves = [], txtG = [], blkG = [], fillG = [], blanks = [];
  kinds.forEach((kd, i) => { const piv = new THREE.Group(); g.add(piv); const sd = seed + i * 7;
    const pm = new THREE.MeshStandardMaterial({ map: kd === 'blank' ? blankT : scriptTex(sd, 'rgba(40,26,12,.9)', '#efe2c0', kd === 'title'), roughness: .85, side: THREE.DoubleSide });
    const pg = new THREE.Mesh(pageGeo(), pm); piv.add(pg);
    if (kd === 'blank') { blanks.push(i); const bmG = new THREE.MeshBasicMaterial({ map: glowBlank, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, side: THREE.DoubleSide, color: new THREE.Color(1, .92, .74) });
      const bl = new THREE.Mesh(pageGeo(), bmG); bl.position.y = .004; piv.add(bl); blkG.push(bmG);
      const fm = new THREE.MeshBasicMaterial({ map: scriptTex(sd + 1, '#ffd36a', null), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, side: THREE.DoubleSide, color: new THREE.Color(1.1, .82, .4) });
      const fl = new THREE.Mesh(pageGeo(), fm); fl.position.y = .006; piv.add(fl); fillG.push(fm); }
    else { const gm = new THREE.MeshBasicMaterial({ map: scriptTex(sd, '#ffd36a', null, kd === 'title'), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, side: THREE.DoubleSide, color: new THREE.Color(1.1, .82, .4) });
      const gl = new THREE.Mesh(pageGeo(), gm); gl.position.y = .004; piv.add(gl); txtG.push(gm); }
    const an = new THREE.Object3D(); an.position.set(w * .5, .02, 0); piv.add(an); leaves.push({ piv, an }); });
  const angles = new Array(N).fill(0); const lift = i => .004 + (N - i) * .0025;   // the stack's thickness: top leaf highest on the right
  const apply = () => leaves.forEach((l, i) => { const a = angles[i]; l.piv.rotation.z = a; l.piv.position.y = lerp(lift(i), .004 + i * .0025, clamp(a / Math.PI)); });
  const turnPose = p => kinds.map((_, i) => i < Math.floor(p) ? Math.PI - .02 * (Math.floor(p) - i) / N : i > Math.floor(p) ? .02 * (i - Math.floor(p)) / N : (p % 1) * Math.PI);
  g.userData.turn = p => { const tp = turnPose(clamp(p, 0, N)); tp.forEach((a, i) => angles[i] = a); apply(); };
  g.userData.fan = (u, a0 = .25, a1 = Math.PI - .25, base = 0) => { const tp = turnPose(base); for (let i = 0; i < N; i++) { const af = lerp(a1, a0, N > 1 ? i / (N - 1) : .5); angles[i] = lerp(tp[i], af, clamp(u)); } apply(); };
  g.userData.reveal = v => txtG.forEach(m => m.opacity = clamp(v));
  g.userData.blank = v => blkG.forEach(m => m.opacity = clamp(v) * .9);
  g.userData.fill = v => fillG.forEach((m, k) => m.opacity = clamp(v * blkG.length - k));
  g.userData.angles = angles; g.userData.blanks = blanks; g.userData.anchor = i => leaves[i].an; g.userData.N = N;
  g.userData.turn(0); return g;
}

// ---------- ep89 (The shrine of Salman al-Farsi, Mada'in: Kisra's city now carries his name): taqKasra, chaharTaq, salmanShrine, basket, trench ----------
// taqKasra: an ORIGINAL model in the manner of the great Sasanian vaulted hall at Ctesiphon (Taq Kasra / Iwan Kisra): one huge parabolic barrel vault of plain brick
// (span ~26 m, ~37 m high, ~50 m deep, open to +z) set in a tall facade wall faced with tiers of blind arcades between engaged columns. wings: 'both' = the palace
// as it stood (both facade wings), 'one' = as it stands today (one wing, the other side a jagged stub with rubble). Origin = ground centre of the vault mouth.
// userData: top (anchor over the apex), mouth (anchor in the opening), H (apex height), glow(v) warm light inside the vault (night).
export function taqKasra({ wings = 'one', span = 25.6, H = 35, depth = 50, T = 3.2, wingW = 42, wingH = 33, seed = 89 } = {}) {
  const g = new THREE.Group(), r = rng(seed);
  const bt = brickTex({ repeat: [1, 1] }); bt.repeat.set(.55, .55); const bm = new THREE.MeshStandardMaterial({ map: bt, color: '#e8d2b0', roughness: .95 });
  const bt2 = brickTex({ repeat: [1, 1] }); bt2.repeat.set(.55, .55); const dk = new THREE.MeshStandardMaterial({ map: bt2, color: '#8a6e52', roughness: 1 });
  const par = (w, h, n = 40) => { const P = []; for (let i = 0; i <= n; i++) { const u = -1 + 2 * i / n; P.push(new THREE.Vector2(u * w / 2, h * (1 - Math.pow(Math.abs(u), 2.3)))); } return P; };
  const outerW = span + T * 2.6, outerH = H + T; const sh = new THREE.Shape(par(outerW, outerH)); sh.lineTo(outerW / 2, 0); sh.lineTo(-outerW / 2, 0);
  const hole = new THREE.Path(par(span, H).reverse()); sh.holes.push(hole);
  const vg = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 4 }); vg.translate(0, 0, -depth); const vault = new THREE.Mesh(vg, bm); g.add(vault);
  const back = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(par(span, H))), dk); back.position.z = -depth + .4; g.add(back);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 8), new THREE.MeshStandardMaterial({ color: '#2a1a0c', emissive: '#ffb860', emissiveIntensity: 0 })); door.position.set(0, 4, -depth + .5); g.add(door);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(span, depth), new THREE.MeshStandardMaterial({ color: '#a8906c', roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, .05, -depth / 2); g.add(fl);
  // facade wings: a thick wall with four tiers of blind arcades between engaged columns, cornices between the tiers
  const wing = (side, intact) => { const w = new THREE.Group(); g.add(w); const x0 = side * outerW / 2;
    const n = 9, cw = wingW / n, tiers = [[0, wingH * .36, 1], [wingH * .36, wingH * .6, 2], [wingH * .6, wingH * .8, 2], [wingH * .8, wingH, 3]];
    if (intact) { const wall = new THREE.Mesh(new THREE.BoxGeometry(wingW, wingH, 5), bm); wall.position.set(x0 + side * wingW / 2, wingH / 2, -2.5); w.add(wall);
      tiers.forEach(([y0, y1, k], ti) => { const th = y1 - y0; const cor = new THREE.Mesh(new THREE.BoxGeometry(wingW, .5, .8), bm); cor.position.set(x0 + side * wingW / 2, y1 - .25, .4); w.add(cor);
        for (let i = 0; i < n * k; i++) { const ww = cw / k, cx = x0 + side * (ww * (i + .5)); const nm = new THREE.Mesh(new THREE.PlaneGeometry(ww * .6, th * .78), dk); nm.position.set(cx, y0 + th * .44, .02); w.add(nm);
          const col = new THREE.Mesh(new THREE.CylinderGeometry(ww * .08, ww * .1, th * .9, 8), bm); col.position.set(x0 + side * ww * i, y0 + th * .45, .25); w.add(col); } }); }
    else { for (let i = 0; i < 10; i++) { const hh = wingH * (.08 + r() * .3) * (1 - i / 14); const b = new THREE.Mesh(new THREE.BoxGeometry(wingW / 10 + .1, hh, 4 + r()), bm); b.position.set(x0 + side * (wingW / 10 * (i + .5)) * .5, hh / 2, -2.5); b.rotation.y = (r() - .5) * .05; w.add(b); }
      const rb = []; for (let i = 0; i < 70; i++) rb.push(new THREE.DodecahedronGeometry(.6 + r() * 1.6, 0).translate(x0 + side * r() * wingW * .6, r() * .6, (r() - .2) * 10)); const rm = new THREE.Mesh(mergeGeometries(rb), dk); w.add(rm); }
    return w; };
  wing(1, true); wing(-1, wings === 'both');
  const L = new THREE.PointLight('#ffb860', 0, 90, 1.3); L.position.set(0, 14, -14); g.add(L);
  const top = new THREE.Object3D(); top.position.set(0, outerH + 2, 0); g.add(top); const mouth = new THREE.Object3D(); mouth.position.set(0, H * .45, -4); g.add(mouth);
  g.userData = { top, mouth, H: outerH, glow: v => { L.intensity = 900 * clamp(v); door.material.emissiveIntensity = 1.4 * clamp(v); } };
  return g;
}
// chaharTaq: an ORIGINAL small Sasanian-style fire temple (chahar-taq): four corner piers joined by four arches under a low dome, a stepped altar in the middle with a
// fire burning on it (K.fire). s = side length. userData: fire, altarTop, k(v) fire strength.
export function chaharTaq({ s = 7, h = 6.4, seed = 89 } = {}) {
  const g = new THREE.Group(), pm = new THREE.MeshStandardMaterial({ map: brickTex({ repeat: [2, 2] }), color: '#dccbb0', roughness: .95 });
  [[0, s / 2, 0], [0, -s / 2, Math.PI], [s / 2, 0, Math.PI / 2], [-s / 2, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const a = archWall({ w: s + 1.2, h, aw: s * .56, ah: h * .78, depth: 1.2, mat: pm }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); });
  const sq = new THREE.Mesh(new THREE.BoxGeometry(s + 1.2, .8, s + 1.2), pm); sq.position.y = h + .4; g.add(sq);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(s * .52, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), pm); dm.position.y = h + .8; dm.scale.y = .72; g.add(dm);
  const al = new THREE.Group(); g.add(al); [[1.5, .4], [1.1, .5], [.8, .6]].reduce((y, [w, hh]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, w), pm); b.position.y = y + hh / 2; al.add(b); return y + hh; }, 0);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.55, .35, .3, 16), new THREE.MeshStandardMaterial({ color: '#6a4a2a', metalness: .6, roughness: .4 })); bowl.position.y = 1.65; al.add(bowl);
  const f = fire({ w: .6, d: .6, h: 1.5, n: 260, size: 9, seed, light: 26, dist: 22 }); f.position.y = 1.75; g.add(f);
  const altarTop = new THREE.Object3D(); altarTop.position.y = 2.4; g.add(altarTop);
  g.userData = { fire: f, altarTop, k: v => f.userData.k && f.userData.k(v) };
  return g;
}
// salmanShrine: an ORIGINAL shrine in the manner of the shrine-mosque of Salman al-Farsi at Salman Pak: a square brick sanctuary with a tiled skirt and an inscription band,
// a tall tiled iwan portal on +z, one large turquoise-tiled dome on a drum with windows, three small domes behind, two slender tiled minarets flanking the portal, and a
// walled arcaded court (C = court half-size). grow(u) raises it over a grave (hall → portal/dome → minarets → court), glow(v) for dusk/night (≤ .9).
// Origin = the grave (floor centre of the sanctuary). userData: domeAnchor, portalAnchor, grow, glow, C.
export function salmanShrine({ w = 16, h = 10, domeR = 6, minH = 26, C = 34, seed = 89 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold();
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ repeat: [5, 3] }), color: '#f2dcc0', roughness: .9 });
  const skirt = MAT.tile({ base: '#1a6a80', line: '#f2ead2', accent: '#d8b04a', repeat: [6, 1] }), turq = MAT.tile({ base: '#23a0a8', line: '#f2f4e8', accent: '#1a5a8a', repeat: [16, 5] });
  const drumT = MAT.tile({ base: '#15607a', line: '#f2ead2', accent: '#e0b850', repeat: [12, 1] }), iwT = MAT.tile({ base: '#1d5f8e', line: '#f4ecd2', accent: '#e8c050', repeat: [3, 4] });
  const body = new THREE.Group(), top = new THREE.Group(), mins = new THREE.Group(), court = new THREE.Group(); g.add(body, top, mins, court);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), brick); hall.position.y = h / 2; body.add(hall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .14, 1.6, w + .14), skirt); sk.position.y = .8; body.add(sk);
  const cb = calligraphyBand({ w: w * .95, h: 1, seed }); cb.position.set(0, h - .8, w / 2 + .08); body.add(cb);
  const iw = archWall({ w: 8.4, h: h * 1.35, aw: 5, ah: h * 1.0, depth: 1.8, mat: iwT, trim: gold }); iw.position.set(0, 0, w / 2 + .7); body.add(iw);
  const dmat = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .12 }), dw = new THREE.Mesh(new THREE.PlaneGeometry(4.6, h * .92), dmat); dw.position.set(0, h * .46, w / 2 + .1); body.add(dw);
  const d = dome({ r: domeR, h: domeR * 1.35, drumH: domeR * .75, onion: 1.06, mat: turq, drumMat: drumT, ribs: 0, windows: 12 }); d.position.y = h; top.add(d);
  const bd = domeBand({ r: domeR * 1.0, h: .9, seed, base: '#0b3a5c', glow: .6 }); bd.position.y = h + domeR * .3; bd.userData.reveal(1); top.add(bd);
  [[-w * .3, -w * .3], [w * .3, -w * .3], [0, -w * .42]].forEach(([x, z], i) => { const sd = dome({ r: 2.2, h: 2.6, drumH: 1.1, onion: 1.02, mat: turq, drumMat: drumT, ribs: 0, windows: 0, finial: i === 2 }); sd.position.set(x, h, z); top.add(sd); });
  [-1, 1].forEach(s => { const m = minaret({ h: minH, r: .85, mat: brick, tile: skirt, gold, balconies: 1 }); m.position.set(s * (w / 2 + 1.6), 0, w / 2 + 1.2); mins.add(m); });
  const cw = brick; [[0, -C, 0], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const a = arcade({ n: 10, w: C * 2 / 10, h: 6, aw: C * 2 / 10 * .64, ah: 4.6, depth: 1.2, mat: cw, trim: skirt }); a.position.set(x, 0, z); a.rotation.y = ry; court.add(a); });
  [-1, 1].forEach(s => { const a = arcade({ n: 4, w: (C - 6) / 4, h: 6, aw: (C - 6) / 4 * .64, ah: 4.6, depth: 1.2, mat: cw, trim: skirt }); a.position.set(s * (C + 6) / 2, 0, C); a.rotation.y = Math.PI; court.add(a); });
  const gate = archWall({ w: 12, h: 10, aw: 6, ah: 7.6, depth: 2, mat: iwT, trim: gold }); gate.position.set(0, 0, C); court.add(gate);
  const cf = tiledFloor({ w: C * 2, d: C * 2, base: '#d8c8a8', line: '#9a8460', accent: '#2a7a7a', rep: 16 }); cf.position.y = .03; court.add(cf);
  const an = new THREE.Object3D(); an.position.set(0, h + domeR * 2.2, 0); g.add(an); const pa = new THREE.Object3D(); pa.position.set(0, h * .9, w / 2 + 2); g.add(pa);
  const L = new THREE.PointLight('#ffc47a', 0, 60, 1.3); L.position.set(0, 5, w / 2 + 6); g.add(L);
  g.userData = { domeAnchor: an, portalAnchor: pa, C, dome: d,
    glow: v => { const k = clamp(v); dmat.emissiveIntensity = .12 + .7 * k; L.intensity = 60 * k; },
    grow: u => { const b = easeOut(clamp(u / .4)), t = easeOut(clamp((u - .3) / .35)), m = easeOut(clamp((u - .55) / .3)), c = easeOut(clamp((u - .7) / .3));
      body.scale.set(1, Math.max(.001, b), 1); top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, t)); mins.scale.set(1, Math.max(.001, m), 1); court.scale.set(1, Math.max(.001, c), 1); g.visible = u > .002; } };
  return g;
}
// basket: a woven palm-leaf basket (original): a lathe with a woven texture; weave(u) builds it up from the base (0 → 1). r = rim radius.
export function basket({ r = .3, h = .32, seed = 89 } = {}) {
  const g = new THREE.Group(), q = rng(seed);
  const tex = canvasTex(128, 64, (c, W, H) => { c.fillStyle = '#b08a52'; c.fillRect(0, 0, W, H); for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) { c.fillStyle = (x + y) % 2 ? '#c9a468' : '#8a6a3a'; c.fillRect(x * 8 + 1, y * 8 + 1, 6, 6); } }, { repeat: [3, 1] });
  const prof = [new THREE.Vector2(.001, 0), new THREE.Vector2(r * .7, 0), new THREE.Vector2(r * .92, h * .5), new THREE.Vector2(r, h), new THREE.Vector2(r * 1.04, h * 1.02)];
  const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 28), new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side: THREE.DoubleSide })); g.add(m);
  g.userData.weave = u => { m.scale.set(1, Math.max(.01, clamp(u)), 1); g.visible = u > .01; };
  return g;
}
// trench: a long dug trench in the ground along x (len) with mounds of dug earth on both banks (instanced) — the Trench (Khandaq) dug round Madinah. Lay it on flat ground.
export function trench({ len = 120, w = 3, d = 1.6, seed = 89, col = '#9a7a52' } = {}) {
  const g = new THREE.Group(), q = rng(seed), em = new THREE.MeshStandardMaterial({ color: col, roughness: 1 });
  const pit = new THREE.Mesh(new THREE.BoxGeometry(len, .02, w), new THREE.MeshStandardMaterial({ color: '#3a2a1a', roughness: 1 })); pit.position.y = .03; g.add(pit);
  [-1, 1].forEach(s => { const wall = new THREE.Mesh(new THREE.BoxGeometry(len, d, .1), new THREE.MeshStandardMaterial({ color: '#5a4228', roughness: 1 })); wall.position.set(0, -d / 2 + .04, s * w / 2); g.add(wall); });
  const n = Math.round(len * 1.6), im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), em, n), M = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const s = q() < .5 ? -1 : 1, x = (q() - .5) * len, sc = .5 + q() * .9; M.compose(new THREE.Vector3(x, 0, s * (w / 2 + .6 + q() * 1.2)), new THREE.Quaternion(), new THREE.Vector3(sc * 1.3, sc * .5, sc)); im.setMatrixAt(i, M); }
  g.add(im); return g;
}

// ---------- ep90 (the shrine of the two sons of Muslim ibn Aqil, al-Musayyib): tiflanShrine ----------
// tiflanShrine: ORIGINAL model of a twin-domed brothers' shrine by the Euphrates (never copied from a photo): a long brick sanctuary (w along x) with a tiled skirt
// and a script band, TWO ribbed turquoise kashani domes side by side on tiled drums (one over each brother's grave, x = ±w/4), a tiled iwan portal with gold trim on +z,
// four small corner guldasta turrets, an arcaded court with a gate on +z. No minarets. grow(u) hall → domes → turrets → court; glow(v) lit door, windows and court at night.
// userData: domeAnchors [left, right] (over each dome top), portalAnchor, graveAnchors [left, right] (inside, at floor), C (court half-size), domes.
export function tiflanShrine({ w = 24, d = 13, h = 8.5, domeR = 4.3, C = 28, seed = 90 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold();
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c9a57a', mortar: '#8f7050', repeat: [7, 3] }), color: '#f0dcc0', roughness: .9 });
  const skirt = MAT.tile({ base: '#16607e', line: '#f2ead2', accent: '#d8b04a', repeat: [8, 1] }), turq = MAT.tile({ base: '#2aa6ae', line: '#f0f6ea', accent: '#1a5a8a', repeat: [18, 6] });
  const drumT = MAT.tile({ base: '#13597a', line: '#f2ead2', accent: '#e0b850', repeat: [12, 1] }), iwT = MAT.tile({ base: '#1d5f8e', line: '#f4ecd2', accent: '#e8c050', repeat: [3, 4] });
  const body = new THREE.Group(), top = new THREE.Group(), tur = new THREE.Group(), court = new THREE.Group(); g.add(body, top, tur, court);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brick); hall.position.y = h / 2; body.add(hall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .14, 1.5, d + .14), skirt); sk.position.y = .75; body.add(sk);
  const par = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .5, d + .5), skirt); par.position.y = h + .25; body.add(par);
  const cb = calligraphyBand({ w: w * .92, h: .9, seed }); cb.position.set(0, h - .9, d / 2 + .08); body.add(cb);
  // blind arches along the long front, two each side of the iwan
  [-1, 1].forEach(s => [0, 1].forEach(k => { const a = archWall({ w: 3.4, h: h * .72, aw: 2.2, ah: h * .56, depth: .35, mat: brick, trim: skirt }); a.position.set(s * (6.2 + k * 3.6), 1.5, d / 2 + .2); body.add(a); }));
  const iw = archWall({ w: 7.6, h: h * 1.4, aw: 4.4, ah: h * 1.02, depth: 1.8, mat: iwT, trim: gold }); iw.position.set(0, 0, d / 2 + .8); body.add(iw);
  const dmat = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .1 }), dw = new THREE.Mesh(new THREE.PlaneGeometry(4.2, h * .95), dmat); dw.position.set(0, h * .47, d / 2 + .1); body.add(dw);
  const domes = [-1, 1].map((s, i) => { const q = new THREE.Group(); q.position.set(s * w / 4, h + .5, 0); top.add(q);
    const dm = dome({ r: domeR, h: domeR * 1.45, drumH: domeR * .8, onion: 1.08, mat: turq, drumMat: drumT, ribs: 16, windows: 10 }); q.add(dm);
    const bd = domeBand({ r: domeR * 1.0, h: .7, seed: seed + i, base: '#0b3a5c', glow: .6 }); bd.position.y = domeR * .3; bd.userData.reveal(1); q.add(bd); return q; });
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const t = new THREE.Group(); t.position.set(sx * (w / 2 - .3), h, sz * (d / 2 - .3)); tur.add(t);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(.45, .55, 2.4, 12), skirt); c.position.y = 1.2; t.add(c); const cp = new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), turq); cp.position.y = 2.4; t.add(cp);
    const fi = new THREE.Mesh(new THREE.ConeGeometry(.08, .6, 6), gold); fi.position.y = 3.2; t.add(fi); });
  const cw = brick; [[0, -C, 0], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const a = arcade({ n: 9, w: C * 2 / 9, h: 5.6, aw: C * 2 / 9 * .62, ah: 4.2, depth: 1.1, mat: cw, trim: skirt }); a.position.set(x, 0, z); a.rotation.y = ry; court.add(a); });
  [-1, 1].forEach(s => { const a = arcade({ n: 4, w: (C - 5) / 4, h: 5.6, aw: (C - 5) / 4 * .62, ah: 4.2, depth: 1.1, mat: cw, trim: skirt }); a.position.set(s * (C + 5) / 2, 0, C); a.rotation.y = Math.PI; court.add(a); });
  const gate = archWall({ w: 10, h: 9, aw: 5, ah: 6.8, depth: 1.8, mat: iwT, trim: gold }); gate.position.set(0, 0, C); court.add(gate);
  const cf = tiledFloor({ w: C * 2, d: C * 2, base: '#d6c6a6', line: '#9a8460', accent: '#2a7a7a', rep: 14 }); cf.position.y = .03; court.add(cf);
  const domeAnchors = domes.map(q => { const a = new THREE.Object3D(); a.position.set(q.position.x, h + .5 + domeR * 2.5, 0); g.add(a); return a; });
  const graveAnchors = [-1, 1].map(s => { const a = new THREE.Object3D(); a.position.set(s * w / 4, 1, 0); g.add(a); return a; });
  const pa = new THREE.Object3D(); pa.position.set(0, h * .9, d / 2 + 2); g.add(pa);
  const L = new THREE.PointLight('#ffc47a', 0, 60, 1.3); L.position.set(0, 5, d / 2 + 6); g.add(L);
  g.userData = { domeAnchors, graveAnchors, portalAnchor: pa, C, domes,
    glow: v => { const k = clamp(v); dmat.emissiveIntensity = .1 + .7 * k; L.intensity = 55 * k; },
    grow: u => { const b = easeOut(clamp(u / .4)), t = easeOut(clamp((u - .3) / .35)), m = easeOut(clamp((u - .55) / .3)), c = easeOut(clamp((u - .7) / .3));
      body.scale.set(1, Math.max(.001, b), 1); top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, t)); tur.scale.set(1, Math.max(.001, m), 1); tur.position.y = h * (b - 1); court.scale.set(1, Math.max(.001, c), 1); g.visible = u > .002; } };
  return g;
}

// ---------- added ep92 (Masjid al-Kufa: the mosque of the prophets) ----------
// lightRows: worshippers told as small upright flames of light standing in straight prayer rows facing the qibla (-z): "a thousand prophets prayed here" —
// light only, never figures. Grid of cols x rows, row 0 nearest the qibla. userData.reveal(u) lights them in order (row by row from the qibla back; count = u * N),
// split: index from which the colour turns to colB (e.g. prophets gold, then successors blue-white); bow(v) 0 standing → 1 every flame dips low and wide (sujud),
// flare(v), k(v), update(t). Origin = centre of the front row.
export function lightRows({ cols = 40, rows = 25, dx = 2.1, dz = 2.6, h = 1.2, seed = 92, split = 1e9, colA = '#ffcf7a', colB = '#bfe0ff' } = {}) {
  const r = rng(seed), pos = [], at = []; let i = 0;
  for (let j = 0; j < rows; j++) for (let c = 0; c < cols; c++, i++) { pos.push((c - (cols - 1) / 2) * dx + (r() - .5) * .25, h * .55, j * dz + (r() - .5) * .2); at.push(i, r() * 6.28, i >= split ? 1 : 0, .85 + r() * .3); }
  const N = i, U = { time: { value: 0 }, n: { value: N }, k: { value: 1 }, flare: { value: 0 }, bow: { value: 0 }, h: { value: h }, A: { value: new THREE.Color(colA) }, B: { value: new THREE.Color(colB) } };
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('at', new THREE.Float32BufferAttribute(at, 4));
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec4 at; uniform float time,n,k,flare,bow,h; varying float vA; varying float vM; varying float vP; varying float vB;
      void main(){ vec3 p=position; float on=clamp(n-at.x,0.,1.); float b=bow*(.85+.15*sin(at.y)); p.y=mix(h*.55,h*.16,b)+.04*sin(time*2.+at.y*3.);
        vA=on*k*(.55+.25*sin(time*1.7+at.y)+flare); vM=at.z; vP=at.y*2.+time*3.; vB=b; vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(h*at.w*(1.+.3*flare)*2100./-mv.z, 1.5, 300.); vA*=smoothstep(.6,4.,-mv.z); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 A,B; varying float vA,vM,vP,vB; void main(){ vec2 p=(gl_PointCoord-.5)*2.; p.y=-p.y; p.y=mix(p.y,(p.y+.6)*1.9-.6,vB); p.x=p.x/mix(1.,1.7,vB); p.x+=.05*sin(p.y*4.+vP)*(p.y+1.);
        float w=.34*sqrt(max(0.,(p.y+.82)*1.2))*smoothstep(.95,-.35,p.y); float s=abs(p.x)/max(w,.001); float body=exp(-s*s*1.6)*smoothstep(.95,.2,p.y)*smoothstep(-.95,-.6,p.y);
        float core=exp(-dot((p-vec2(0.,-.25))*vec2(5.,2.6),(p-vec2(0.,-.25))*vec2(5.,2.6))); float halo=.2*exp(-dot(p,p)*3.4); vec3 c=mix(A,B,vM);
        gl_FragColor=vec4((c*(body*.75+halo)+mix(c,vec3(1.,.97,.9),.6)*core*.8)*vA,1.); }` })); pts.frustumCulled = false;
  const g = new THREE.Group(); g.add(pts);
  Object.assign(g.userData, { N, update: t => U.time.value = t, reveal: u => U.n.value = clamp(u) * N, count: c => U.n.value = c, k: v => U.k.value = v, flare: v => U.flare.value = v, bow: v => U.bow.value = clamp(v) }); return g;
}
// noahArk: an ORIGINAL stylised wooden ark under construction — a long round-bilged hull on a keel, curved ribs, plank strakes, raised ends and a long gabled deck-house.
// Length along local x, beam along z, keel at y = 0 (it stands on low wooden stocks). build(u): stocks + keel (0-.12) → ribs rise one by one from the middle out (.08-.45)
// → strakes close the hull bottom-up, each growing from the middle to the ends (.4-.85) → deck-house (.8-1). glow(v) warms the ribs and lights a gold rim along the hull
// (a "this is the place" light), k for the rim only. userData: L, B, H, top (anchor over the deck), build, glow.
export function noahArk({ L = 56, B = 13, H = 8.5, nRib = 25, nStrake = 9, seed = 92 } = {}) {
  const g = new THREE.Group(), r = rng(seed); const sheer = x => H + 2.6 * Math.pow(2 * x / L, 2), half = x => B / 2 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * x / L), 3.2)), .5);
  const P = (x, th) => { const s = Math.sin(th), c = Math.cos(th); return new THREE.Vector3(x, 1.2 + (sheer(x) - 1.2 * 0) * (1 - Math.pow(Math.abs(c), .55)) * (1 - .25 * Math.pow(Math.abs(2 * x / L), 3)), half(x) * Math.sign(s) * Math.pow(Math.abs(s), .55)); };
  const plankTex = canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#7a5232'; c.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { c.fillStyle = r() < .5 ? 'rgba(40,22,10,.25)' : 'rgba(200,150,100,.12)'; c.fillRect(r() * w, r() * h, 14 + r() * 40, 1 + r() * 1.5); }
    c.fillStyle = 'rgba(30,16,6,.8)'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3); for (let k = 0; k < 6; k++) { c.fillRect(k * w / 6 + r() * 20, 0, 2, h); } }, { repeat: [5, 1] });
  const pm = new THREE.MeshStandardMaterial({ map: plankTex, roughness: .8, side: THREE.DoubleSide }), rm = new THREE.MeshStandardMaterial({ color: '#4a2e18', roughness: .75, emissive: '#ff9a40', emissiveIntensity: 0 });
  const stocks = new THREE.Group(); g.add(stocks); for (let k = -4; k <= 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, B * .7), rm); b.position.set(k * L / 10, .6, 0); stocks.add(b); }
  const keel = new THREE.Mesh(new THREE.BoxGeometry(L * .98, .7, .7), rm); keel.position.y = 1.45; g.add(keel);
  const ribs = []; for (let i = 0; i < nRib; i++) { const x = (i / (nRib - 1) - .5) * L * .92; const pts = []; for (let a = -1; a <= 1.0001; a += .1) pts.push(P(x, a * Math.PI / 2)); pts.forEach(p => p.y += .3);
    const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .2, 6, false), rm); tb.userData.ord = Math.abs(x) / (L / 2); g.add(tb); ribs.push(tb); }
  const strakes = []; for (let j = 0; j < nStrake; j++) for (const sd of [-1, 1]) { const a0 = j / nStrake * Math.PI / 2, a1 = (j + 1) / nStrake * Math.PI / 2, nx = 48, ny = 3, pos = [], uv = [], idx = [];
    for (let ix = 0; ix <= nx; ix++) for (let iy = 0; iy <= ny; iy++) { const x = (ix / nx - .5) * L * .97, th = sd * lerp(a0, a1, iy / ny), p = P(x, th); pos.push(p.x, p.y + .32, p.z * 1.02); uv.push(ix / nx, iy / ny); }
    for (let ix = 0; ix < nx; ix++) for (let iy = 0; iy < ny; iy++) { const a = ix * (ny + 1) + iy, b = a + ny + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); sg.setIndex(idx); sg.computeVertexNormals();
    const m = new THREE.Mesh(sg, pm); m.userData.j = j; g.add(m); strakes.push(m); }
  const house = new THREE.Group(); g.add(house); const hw = L * .5, hd = B * .62, hh = 3.6; const hm = new THREE.MeshStandardMaterial({ map: plankTex, roughness: .8 });
  const hb = new THREE.Mesh(new THREE.BoxGeometry(hw, hh, hd), hm); hb.position.y = hh / 2; house.add(hb); const roofG = new THREE.CylinderGeometry(hd * .62, hd * .62, hw * 1.04, 3, 1); roofG.rotateZ(Math.PI / 2);
  const roof = new THREE.Mesh(roofG, new THREE.MeshStandardMaterial({ color: '#3e2614', roughness: .85 })); roof.position.y = hh + hd * .3; roof.scale.set(1, .6, 1); house.add(roof);
  for (let k = 0; k < 6; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.1), new THREE.MeshStandardMaterial({ color: '#1a1008', emissive: '#ffbe62', emissiveIntensity: .35 })); w.position.set((k - 2.5) * hw / 6.5, hh * .6, hd / 2 + .02); house.add(w); }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(L * .8, .3, B * .9), hm); deck.position.y = H * .86 + .3; g.add(deck); house.position.y = H * .86 + .45;
  const rimPts = []; for (let k = 0; k <= 80; k++) { const x = (k / 80 - .5) * L * .97; const p = P(x, Math.PI / 2); rimPts.push(new THREE.Vector3(p.x, p.y + .4, p.z * 1.03)); } for (let k = 80; k >= 0; k--) { const x = (k / 80 - .5) * L * .97; const p = P(x, -Math.PI / 2); rimPts.push(new THREE.Vector3(p.x, p.y + .4, p.z * 1.03)); }
  const rimM = new THREE.MeshBasicMaterial({ color: '#ffd27a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); const rim = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts, true), 300, .16, 6, true), rimM); g.add(rim);
  const top = new THREE.Object3D(); top.position.set(0, H + 6, 0); g.add(top); const glowL = new THREE.PointLight('#ffc47a', 0, L * 1.4, 1.4); glowL.position.set(0, H * 1.4, B); g.add(glowL);
  g.userData = { L, B, H, top, build: u => { const s = easeOut(clamp(u / .12)); stocks.scale.set(1, Math.max(.001, s), 1); keel.scale.set(Math.max(.001, s), 1, 1); keel.visible = stocks.visible = u > .002;
      ribs.forEach(m => { const k = easeOut(clamp((u - .08 - m.userData.ord * .3) / .07)); m.scale.set(1, Math.max(.001, k), Math.max(.001, k)); m.visible = k > .002; });
      strakes.forEach(m => { const k = easeOut(clamp((u - .4 - m.userData.j / nStrake * .38) / .08)); m.scale.set(Math.max(.001, k), 1, 1); m.visible = k > .002; });
      const d = easeOut(clamp((u - .78) / .12)); deck.scale.set(Math.max(.001, d), 1, 1); deck.visible = d > .002; const c = easeOut(clamp((u - .85) / .15)); house.scale.set(1, Math.max(.001, c), 1); house.visible = c > .002; },
    glow: v => { const k = clamp(v); rm.emissiveIntensity = .25 * k; rimM.opacity = .85 * k; glowL.intensity = 260 * k; } };
  g.userData.build(1); return g;
}
// tannur: a round clay bread-oven (the oven of the flood, "فار التنور"): a tapering clay drum with a thick lip and a dark mouth. boil(k, t): the mouth lights pale blue, water
// wells up as a spray of drops (parabolic, additive pale blue) and spills; userData.update(t) keeps the spray moving. Origin = ground centre. userData.mouth (anchor).
export function tannur({ r = 1.1, h = 1.2, seed = 92 } = {}) {
  const g = new THREE.Group(), rr = rng(seed); const prof = [new THREE.Vector2(r, 0), new THREE.Vector2(r * .98, h * .5), new THREE.Vector2(r * .82, h), new THREE.Vector2(r * .62, h * 1.04), new THREE.Vector2(r * .5, h * .96), new THREE.Vector2(r * .46, h * .4)];
  const clay = new THREE.MeshStandardMaterial({ map: canvasTex(256, 128, (c, w, hh) => { c.fillStyle = '#9a6a44'; c.fillRect(0, 0, w, hh); for (let k = 0; k < 500; k++) { c.fillStyle = rr() < .5 ? 'rgba(60,34,18,.18)' : 'rgba(220,170,120,.12)'; c.fillRect(rr() * w, rr() * hh, 3 + rr() * 8, 1 + rr() * 2); } }, { repeat: [3, 1] }), roughness: .95, side: THREE.DoubleSide });
  g.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 32), clay)); const mm = new THREE.MeshBasicMaterial({ color: '#0e0a08' }); const mouth = new THREE.Mesh(new THREE.CircleGeometry(r * .47, 24).rotateX(-Math.PI / 2), mm); mouth.position.y = h * .42; g.add(mouth);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('180,215,255'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0, fog: false })); glow.scale.set(r * 4, r * 3, 1); glow.position.y = h * 1.2; g.add(glow);
  const n = 500, P = [], A = []; for (let k = 0; k < n; k++) { P.push(0, h, 0); A.push(rr() * 6.283, rr(), .5 + rr(), rr()); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('at', new THREE.Float32BufferAttribute(A, 4));
  const U = { time: { value: 0 }, k: { value: 0 }, r: { value: r }, h: { value: h } };
  const spray = new THREE.Points(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec4 at; uniform float time,k,r,h; varying float vA; void main(){ float T=.9*at.z; float u=fract(time/T+at.y); float sp=(.4+1.6*at.w)*k; vec3 p=vec3(cos(at.x)*r*.4*(.3+u*sp*1.6),h+ (3.2*k*at.z)*u-4.2*u*u*k*at.z,sin(at.x)*r*.4*(.3+u*sp*1.6));
      p.y=max(p.y,.05); vA=k*(1.-u)*step(.01,k); vec4 mv=modelViewMatrix*vec4(p,1.); gl_PointSize=clamp(5.*(.6+at.w)*160./-mv.z,1.,24.); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: 'varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(.72,.86,1.)*vA*smoothstep(.5,0.,d),1.); }' })); spray.frustumCulled = false; g.add(spray);
  const L = new THREE.PointLight('#a8d0ff', 0, 18, 1.5); L.position.y = h + 1; g.add(L); const an = new THREE.Object3D(); an.position.y = h + .4; g.add(an);
  let K0 = 0; g.userData = { mouth: an, update: t => { U.time.value = t; }, boil: (k, t = 0) => { K0 = clamp(k); U.k.value = K0; mm.color.set(K0 > .05 ? '#7aa8d8' : '#0e0a08'); glow.material.opacity = .42 * K0 * (.9 + .1 * Math.sin(t * 6)); L.intensity = 30 * K0; } };
  return g;
}
// floodWater: water spreading over the ground from a point: a disc of dark reflective water with a bright foam ring at its edge and glints. spread(R) sets the radius
// (0 = none), update(t) moves the glints and foam. Lay it at y ≈ .08 over a floor.
export function floodWater({ seg = 64, color = '#5a8cab', seed = 92 } = {}) {
  const g = new THREE.Group(), rr = rng(seed); const w = new THREE.Mesh(new THREE.CircleGeometry(1, seg).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color, roughness: .22, metalness: .25, emissive: '#1c4a6a', emissiveIntensity: .5, transparent: true, opacity: .85 })); g.add(w);
  const ft = canvasTex(256, 256, (c, W, H) => { const q = c.createRadialGradient(W / 2, H / 2, W * .38, W / 2, H / 2, W * .5); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.8, 'rgba(230,245,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; c.fillRect(0, 0, W, H); });
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ft, transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false, color: '#cfe6ff' })); foam.position.y = .03; g.add(foam);
  const P = []; for (let k = 0; k < 400; k++) { const a = rr() * 6.283, d = Math.sqrt(rr()); P.push(Math.cos(a) * d, .05, Math.sin(a) * d); } const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  const gl = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#eaf4ff', size: .5, transparent: true, opacity: .6, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(gl);
  let R = 0; g.userData = { spread: v => { R = Math.max(0, v); const s = Math.max(.001, R); w.scale.set(s, 1, s); foam.scale.set(s, 1, s); gl.scale.set(s, 1, s); gl.material.size = .25 + R * .012; g.visible = R > .01; },
    update: t => { foam.material.opacity = .55 + .2 * Math.sin(t * 4); gl.material.opacity = .4 + .25 * Math.sin(t * 3.3); gl.rotation.y = t * .03; } };
  g.userData.spread(0); return g;
}

// ---------- ep93 (the shrine of al-Hurr al-Riyahi, near Karbala: the Imam's cloth still on his head): hurrShrine, openGrave, imamCloth ----------
// hurrShrine: ORIGINAL model of a martyr's shrine in the Karbala plain: square brick sanctuary with a tiled skirt and script band, a tall gold-framed tiled iwan on +z,
// a ribbed turquoise dome with gold lip and finial on a tiled drum with windows, two slender tiled minarets beside the iwan, and a CASTLE-LIKE crenellated court wall
// (wikishia: a Qajar patron built "a castle-like courtyard") with round corner towers and a gate on +z. The grave lies at the origin under the dome.
// grow(u) hall -> dome -> minarets -> court wall (for "he built a dome over the grave"), glow(v) lights the iwan, windows and court at night (keep ≤ .9).
// anchors domeTop / iwan / grave; C = court half-size.
export function hurrShrine({ w = 18, h = 11, domeR = 6.8, minH = 34, C = 40, seed = 93 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold();
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d2b384', mortar: '#a4845a', repeat: [5, 3] }), roughness: .9 });
  const skirt = MAT.tile({ base: '#14607a', line: '#f2ead2', accent: '#e0b84a', repeat: [6, 1] }), iwT = MAT.tile({ base: '#0f5070', line: '#f6efd8', accent: '#e8c050', repeat: [3, 5] });
  const domeT = new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1d9aa8', line: '#eef6ea', accent: '#f0c050', repeat: [16, 6] }), roughness: .28, metalness: .12 });
  const drumT = MAT.tile({ base: '#145a78', line: '#f2ead2', accent: '#e0b850', repeat: [12, 1] });
  const wallM = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c8a678', mortar: '#9c7c52', repeat: [16, 1] }), roughness: .92 });
  const body = new THREE.Group(), top = new THREE.Group(), mins = new THREE.Group(), court = new THREE.Group(); g.add(body, top, mins, court);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), brick); hall.position.y = h / 2; body.add(hall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .14, 1.6, w + .14), skirt); sk.position.y = .8; body.add(sk);
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a, i) => { const cb = calligraphyBand({ w: w * .92, h: .9, seed: seed + i }); cb.position.set(Math.sin(a) * (w / 2 + .08), h - .8, Math.cos(a) * (w / 2 + .08)); cb.rotation.y = a; body.add(cb); });
  const cor = new THREE.Mesh(new THREE.BoxGeometry(w + .6, .4, w + .6), brick); cor.position.y = h + .2; body.add(cor);
  // the iwan: a tall tiled portal block with a gold frame and a deep lit arch
  const iw = w * .56, ih = h * 1.45, idp = 2.2; const iwan = archWall({ w: iw, h: ih, aw: iw * .58, ah: ih * .74, depth: idp, mat: iwT, trim: gold }); iwan.position.set(0, 0, w / 2 + idp / 2); body.add(iwan);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(iw + .5, .5, idp + .2), gold); fr.position.set(0, ih + .1, w / 2 + idp / 2); body.add(fr);
  const dm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffc070', emissiveIntensity: .12 }), door = new THREE.Mesh(new THREE.PlaneGeometry(iw * .5, ih * .66), dm); door.position.set(0, ih * .33, w / 2 + .08); body.add(door);
  // dome
  const d = dome({ r: domeR, h: domeR * 1.3, drumH: domeR * .95, onion: 1.08, mat: domeT, drumMat: drumT, ribs: 0, windows: 12 }); d.position.y = h + .4; top.add(d);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(domeR * 1.0, domeR * .045, 8, 48), gold); lip.rotation.x = Math.PI / 2; lip.position.y = h + .4 + domeR * .95; top.add(lip);
  const bd = domeBand({ r: domeR * 1.05, h: .8, seed, base: '#0b3a5c', glow: .7 }); bd.position.y = h + .4 + domeR * 1.15; bd.userData.reveal(1); top.add(bd);
  [-1, 1].forEach(s => { const m = minaret({ h: minH, r: 1.25, mat: brick, tile: MAT.tile({ base: '#14607a', line: '#f2ead2', accent: '#e0b84a', repeat: [3, 10] }), gold, balconies: 2 }); m.position.set(s * (iw / 2 + 1.8), 0, w / 2 + 1.2); mins.add(m); });
  // court: tiled floor + castle-like crenellated wall with round towers and a gate on +z
  const fl = tiledFloor({ w: C * 2, d: C * 2, base: '#cdbb98', line: '#9a8460', accent: '#2a7a84', rep: 16 }); fl.position.y = .03; court.add(fl);
  const wh = 6.2, wt = 1.4, gateW = 7; const segs = [];
  const seg = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); if (L < .5) return; const m = new THREE.Mesh(new THREE.BoxGeometry(L, wh, wt), wallM); m.position.set((x0 + x1) / 2, wh / 2, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); court.add(m); segs.push([x0, z0, x1, z1]); };
  seg(-C, -C, C, -C); seg(-C, -C, -C, C); seg(C, -C, C, C); seg(-C, C, -gateW / 2, C); seg(gateW / 2, C, C, C);
  const mg = new THREE.BoxGeometry(.9, .9, wt + .1); let nm = 0; segs.forEach(([x0, z0, x1, z1]) => { nm += Math.floor(Math.hypot(x1 - x0, z1 - z0) / 1.8); });
  const merl = new THREE.InstancedMesh(mg, wallM, nm); const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(); let k = 0;
  segs.forEach(([x0, z0, x1, z1]) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / 1.8), a = -Math.atan2(z1 - z0, x1 - x0); Q.setFromEuler(new THREE.Euler(0, a, 0));
    for (let i = 0; i < n; i++) { const u = (i + .5) / n; M4.compose(new THREE.Vector3(lerp(x0, x1, u), wh + .45, lerp(z0, z1, u)), Q, new THREE.Vector3(1, 1, 1)); merl.setMatrixAt(k++, M4); } });
  court.add(merl);
  [[-C, -C], [C, -C], [-C, C], [C, C], [-gateW / 2 - 1.6, C], [gateW / 2 + 1.6, C]].forEach(([x, z], i) => { const r = i < 4 ? 2.6 : 2; const tw = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.1, wh + 2.4, 16), wallM); tw.position.set(x, (wh + 2.4) / 2, z); court.add(tw);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, .7, 16), wallM); cap.position.set(x, wh + 2.75, z); court.add(cap); });
  const gm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffc070', emissiveIntensity: .1 }), gate = new THREE.Mesh(new THREE.PlaneGeometry(gateW, wh * .8), gm); gate.position.set(0, wh * .4, C + .05); court.add(gate);
  const gt = new THREE.Mesh(new THREE.BoxGeometry(gateW + 1, 1, wt + .4), skirt); gt.position.set(0, wh * .8 + .5, C); court.add(gt);
  const L = new THREE.PointLight('#ffc47a', 0, 60, 1.3); L.position.set(0, 6, w / 2 + 8); g.add(L); const L2 = new THREE.PointLight('#ffd49a', 0, 90, 1.2); L2.position.set(0, 4, C * .6); g.add(L2);
  const aT = new THREE.Object3D(); aT.position.set(0, h + .4 + domeR * 2.5, 0); g.add(aT); const aI = new THREE.Object3D(); aI.position.set(0, ih * .6, w / 2 + idp + .3); g.add(aI); const aG = new THREE.Object3D(); aG.position.set(0, 1, 0); g.add(aG);
  const winM = d.children.find(c => c.material && c.material.emissiveIntensity === 1.6); 
  g.userData = { C, domeTop: aT, iwan: aI, grave: aG, dome: d, top, body, court, mins,
    glow: v => { const kk = clamp(v); dm.emissiveIntensity = .12 + .8 * kk; gm.emissiveIntensity = .1 + .6 * kk; L.intensity = 60 * kk; L2.intensity = 40 * kk; },
    grow: u => { const b = easeOut(clamp(u / .4)), t = easeOut(clamp((u - .32) / .38)), m = easeOut(clamp((u - .58) / .3)), c = easeOut(clamp((u - .72) / .28));
      body.scale.set(1, Math.max(.001, b), 1); top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, t)); mins.scale.set(1, Math.max(.001, m), 1); court.scale.set(1, Math.max(.001, c), 1);
      body.visible = b > .002; top.visible = t > .002; mins.visible = m > .002; court.visible = c > .002; } };
  g.userData.glow(0); return g;
}
// openGrave: a plain grave of packed earth and stone kerb whose top slab slides off (open(u)); light pours up out of it (light(u)), tint(c) shifts that light
// (gold '#ffd890' ... a warm red '#ff6a50' for "the wound bled again" — a symbol in light only, never a body). Long axis x; head end at -x. anchor = above the head end.
export function openGrave({ l = 2.2, w = .95, seed = 93 } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const earth = new THREE.MeshStandardMaterial({ color: '#8c7354', roughness: 1 }), kerbM = new THREE.MeshStandardMaterial({ color: '#cdbf9f', roughness: .9 }), slabM = new THREE.MeshStandardMaterial({ color: '#bfb193', roughness: .85 });
  const pit = new THREE.Mesh(new THREE.BoxGeometry(l, .05, w), new THREE.MeshStandardMaterial({ color: '#0c0906', roughness: 1, emissive: '#ffd890', emissiveIntensity: 0 })); pit.position.y = .02; g.add(pit);
  [[0, w / 2 + .1, l + .4, .2], [0, -w / 2 - .1, l + .4, .2]].forEach(([x, z, a, b]) => { const k = new THREE.Mesh(new THREE.BoxGeometry(a, .32, b), kerbM); k.position.set(x, .16, z); g.add(k); });
  [-1, 1].forEach(s => { const k = new THREE.Mesh(new THREE.BoxGeometry(.2, .32, w + .4), kerbM); k.position.set(s * (l / 2 + .1), .16, 0); g.add(k); });
  for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.12 + R() * .14, 0), earth); const a = R() * Math.PI * 2, rr = 1.4 + R() * .9; s.position.set(Math.cos(a) * rr * 1.3, .06, Math.sin(a) * rr * .8); s.rotation.set(R() * 3, R() * 3, R() * 3); g.add(s); }
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), earth); mound.scale.set(.9, .35, .6); mound.position.set(l * .95, 0, w * 1.1); g.add(mound);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(l + .1, .22, w + .1), slabM); slab.position.y = .38; g.add(slab);
  const cr = new THREE.Mesh(new THREE.CylinderGeometry(w * .45, w * .5, l * .9, 16, 1, false, 0, Math.PI), slabM); cr.rotation.z = Math.PI / 2; cr.rotation.y = Math.PI / 2; cr.rotation.x = 0; cr.scale.set(1, 1, .4); cr.position.y = .49; slab.add(cr); cr.position.set(0, .1, 0);
  const shaft = lightShaft({ rTop: w * 1.1, rBottom: w * .42, len: 9, color: '#ffe2a4', opacity: 0 }); shaft.position.y = 9; g.add(shaft);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,226,160'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(4.2, 3, 1); halo.position.y = .9; g.add(halo);
  const pl = new THREE.PointLight('#ffd890', 0, 14, 1.5); pl.position.y = 1.2; g.add(pl);
  const an = new THREE.Object3D(); an.position.set(-l * .32, 1.2, 0); g.add(an);
  const col = new THREE.Color('#ffd890'); let K0 = 0;
  const apply = () => { pit.material.emissive.copy(col); pit.material.emissiveIntensity = 1.6 * K0; halo.material.color.copy(col).lerp(new THREE.Color('#ffffff'), .35); halo.material.opacity = .5 * K0; pl.color.copy(col); pl.intensity = 8 * K0;
    const su = shaft.material.uniforms; if (su && su.opacity) su.opacity.value = .35 * K0; if (su && su.color) su.color.value.copy(col); else if (shaft.material.color) { shaft.material.color.copy(col); shaft.material.opacity = .35 * K0; } shaft.visible = K0 > .01; };
  g.userData = { anchor: an, slab,
    open: u => { const k = easeOut(clamp(u)); slab.position.set(0, .38 + Math.sin(Math.PI * k) * .25, k * (w + .9)); slab.rotation.x = k * .35; },
    light: u => { K0 = clamp(u); apply(); }, tint: c => { col.set(c); apply(); } };
  g.userData.open(0); g.userData.light(0); return g;
}
// imamCloth: the piece of cloth the Imam fastened over al-Hurr's head, as a symbol: a soft green headband with two short trailing ends, gold-edged; glow(v) lights it from
// within, flutter(t) moves the ends. Never on a visible face; on a dark silhouette or floating in light. Origin = band centre; band lies in the xz plane (radius r).
export function imamCloth({ r = .13, seed = 93 } = {}) {
  const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: '#2f8a5a', roughness: .7, emissive: '#3fd08a', emissiveIntensity: 0, side: THREE.DoubleSide });
  const band = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.04, r * .55, 28, 1, true), m); g.add(band);
  const edge = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, r * .035, 6, 28), MAT.gold()); edge.rotation.x = Math.PI / 2; edge.position.y = -r * .27; g.add(edge);
  const tails = [-1, 1].map(s => { const geo = new THREE.PlaneGeometry(r * .5, r * 2.6, 1, 8); geo.translate(0, -r * 1.3, 0); const t = new THREE.Mesh(geo, m); t.position.set(s * r * .25, 0, -r * 1.02); g.add(t); t.userData.base = geo.attributes.position.array.slice(); return t; });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('140,255,190'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(r * 9, r * 7, 1); g.add(halo);
  const pl = new THREE.PointLight('#9affc8', 0, 6, 1.6); g.add(pl);
  g.userData = { glow: v => { const k = clamp(v); m.emissiveIntensity = 1.2 * k; halo.material.opacity = .5 * k; pl.intensity = 3 * k; },
    flutter: t => tails.forEach((tl, i) => { const p = tl.geometry.attributes.position, b = tl.userData.base; for (let j = 0; j < p.count; j++) { const y = b[j * 3 + 1]; p.array[j * 3 + 2] = b[j * 3 + 2] + Math.sin(t * 5 + y * 18 + i) * (-y) * .35; } p.needsUpdate = true; }) };
  g.userData.glow(0); return g;
}

// ---------- ep94 (Tal al-Zaynabiyya, Karbala: the hill where Bibi Zainab watched) ----------
// zaynabiHill: ORIGINAL model of the Zaynabi hill beside the Imam Husayn shrine: a low hill (H ~5 m above the shrine ground, base radius R0, top radius R1).
// Two states in one group: natural (sandy mound with soft noise, as on Ashura) and built (today: a tile-clad retaining wall round the hill, an iron railing on the rim,
// a straight stair up the +z side, and on the top a small marble-clad maqam with a tiled skirt, a lit doorway on +z, a script band and a ribbed kashani dome on a tiled drum).
// userData.state(k): 0 = natural, 1 = built (cross-fade by scale/visibility); grow(u): wall + stair → hall → dome (run it after state(1)); glow(v) ≤ .9 lights the door, drum windows
// and a warm point light; anchors top (standing spot on the hilltop), domeTop, door. Never copied from a photo.
export function zaynabiHill({ H = 5, R0 = 13, R1 = 8.5, seed = 94, domeCol = '#2f8a7a' } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  // natural mound
  const nat = new THREE.Group(); g.add(nat);
  const prof = []; for (let i = 0; i <= 16; i++) { const u = i / 16; const r = lerp(R0 + 4, 0, u); const y = u < .55 ? H * ease(u / .55) : H * (1 + .04 * Math.sin(u * 9)); prof.push(new THREE.Vector2(Math.max(.01, r), y)); }
  const mg = new THREE.LatheGeometry(prof, 72); const p = mg.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i); const n = Math.sin(x * .7 + seed) * Math.cos(z * .55) * .35 + Math.sin(x * 1.9 + z * 1.3) * .12; p.setY(i, Math.max(0, y + n * clamp(y / H * 3) * clamp((H - y) / 1 + .2))); }
  mg.computeVertexNormals(); const mound = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ color: '#c9a878', roughness: .96 })); nat.add(mound);
  for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, rr = R() * (R0 + 2); const s = new THREE.Mesh(new THREE.DodecahedronGeometry(.18 + R() * .3, 0), new THREE.MeshStandardMaterial({ color: '#8f7656', roughness: 1 })); const yy = rr < R1 ? H : H * clamp(1 - (rr - R1) / (R0 + 4 - R1)); s.position.set(Math.cos(a) * rr, yy, Math.sin(a) * rr); nat.add(s); }
  // built: retaining wall, railing, stair
  const built = new THREE.Group(); g.add(built); const base = new THREE.Group(), hall = new THREE.Group(), top = new THREE.Group(); built.add(base, hall, top);
  const wallT = MAT.tile({ base: '#c9a46a', line: '#f4ead4', accent: '#1f6f8a', repeat: [22, 2] });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R1 + .3, R1 + .6, H, 40, 1, false), wallT); wall.position.y = H / 2; base.add(wall);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(R1 + .32, .16, 6, 48), new THREE.MeshStandardMaterial({ color: '#e8dcc4', roughness: .6 })); cap.rotation.x = Math.PI / 2; cap.position.y = H; base.add(cap);
  const deck = tiledFloor({ w: R1 * 2, d: R1 * 2, base: '#e2d6bc', line: '#a89272', accent: '#2a7a7a', rep: 6 }); deck.position.y = H + .02; const dk = new THREE.Mesh(new THREE.CircleGeometry(R1 + .3, 40), new THREE.MeshStandardMaterial({ color: '#ddd0b4', roughness: .7 })); dk.rotation.x = -Math.PI / 2; dk.position.y = H + .01; base.add(dk);
  const iron = new THREE.MeshStandardMaterial({ color: '#1c1a18', metalness: .7, roughness: .45 }), rail = [];
  for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; if (Math.abs(Math.atan2(Math.cos(a), Math.sin(a))) < .2) continue; const po = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.1, 5), iron); po.position.set(Math.sin(a) * (R1 + .1), H + .55, Math.cos(a) * (R1 + .1)); rail.push(po.geometry.clone().translate(po.position.x, po.position.y, po.position.z)); }
  [1.05, .55].forEach(y => { const t = new THREE.TorusGeometry(R1 + .1, .03, 4, 64, Math.PI * 2 - .4); t.rotateX(Math.PI / 2); t.rotateY(Math.PI / 2 + .2); t.translate(0, H + y, 0); rail.push(t); });
  base.add(new THREE.Mesh(mergeGeometries(rail.map(x => x.index ? x.toNonIndexed() : x)), iron));
  const stone = new THREE.MeshStandardMaterial({ color: '#e4d8c0', roughness: .55 }), nS = 18, rise = H / nS, run = .32, sw = 3.2;
  for (let i = 0; i < nS; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(sw, rise * (i + 1), run), stone); st.position.set(0, rise * (i + 1) / 2, R1 + .2 + (nS - i) * run - run / 2); base.add(st); }
  [-1, 1].forEach(s => { const cw = new THREE.Mesh(new THREE.BoxGeometry(.3, H * .6, nS * run), wallT); cw.position.set(s * (sw / 2 + .15), H * .3, R1 + .2 + nS * run / 2); base.add(cw); });
  // the maqam on the hilltop
  const w = 7, hh = 4.2; const marble = new THREE.MeshStandardMaterial({ color: '#cbbfa6', roughness: .5, metalness: .05 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, hh, w), marble); box.position.y = H + hh / 2; hall.add(box);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .1, 1.1, w + .1), MAT.tile({ base: '#1d6e78', line: '#f2ead2', accent: '#d8b04a', repeat: [5, 1] })); sk.position.y = H + .55; hall.add(sk);
  const cb = calligraphyBand({ w: w * .92, h: .62, seed }); cb.position.set(0, H + hh - .5, w / 2 + .06); hall.add(cb); if (cb.userData.reveal) cb.userData.reveal(1);
  const cor = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .3, w + .4), marble); cor.position.y = H + hh + .15; hall.add(cor);
  const dm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .12 }); const door = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.6), dm); door.position.set(0, H + 1.3, w / 2 + .06); hall.add(door);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(.95, .12, 6, 20, Math.PI), MAT.gold()); arch.position.set(0, H + 2.55, w / 2 + .08); hall.add(arch);
  const kash = MAT.tile({ base: domeCol, line: '#e8f0dc', accent: '#2a9aa8', repeat: [14, 4] }), drumT = MAT.tile({ base: '#16627a', line: '#f2ead2', accent: '#e0b850', repeat: [10, 1] });
  const d = dome({ r: 2.7, h: 3.4, drumH: 1.6, onion: 1.06, mat: kash, drumMat: drumT, ribs: 12, windows: 8 }); d.position.y = H + hh + .3; top.add(d);
  const L = new THREE.PointLight('#ffc47a', 0, 30, 1.4); L.position.set(0, H + 2.4, w / 2 + 3); g.add(L);
  const aTop = new THREE.Object3D(); aTop.position.set(0, H + 1.6, 0); g.add(aTop); const aDome = new THREE.Object3D(); aDome.position.set(0, H + hh + 5.6, 0); g.add(aDome); const aDoor = new THREE.Object3D(); aDoor.position.set(0, H + 1.4, w / 2 + .3); g.add(aDoor);
  let S = 1;
  g.userData = { top: aTop, domeTop: aDome, door: aDoor, H, R0, R1,
    state: k => { S = k; nat.visible = k < .999; built.visible = k > .001; nat.scale.y = Math.max(.001, 1 - .15 * k); },
    glow: v => { const k = clamp(v); dm.emissiveIntensity = .12 + .8 * k; L.intensity = 26 * k; },
    grow: u => { const b = easeOut(clamp(u / .4)), hl = easeOut(clamp((u - .3) / .35)), t = easeOut(clamp((u - .55) / .45)); base.scale.set(1, Math.max(.001, b), 1);
      hall.scale.set(1, Math.max(.001, hl), 1); hall.position.y = H * (1 - Math.max(.001, hl)); top.scale.setScalar(Math.max(.001, t)); top.position.y = 0; built.visible = S > .001 && u > .002; } };
  g.userData.state(1); return g;
}

// ---------- ep95 (al-Muqaddas al-Ardabili: the stranger who washed a pilgrim's clothes) ----------
// clothBundle: a pilgrim's travel clothes as a small stack of folded garments (striped wool, a sash on top), no person needed to read it.
// userData.clean(v): 0 = road-dusty brown-grey, 1 = washed (pale cream, faint warm glow); userData.lift(u, t) = the top garment rises, unfolds a little
// and flutters (held up after washing); userData.drip(k) = falling water drops under it. Origin = bottom centre, about 0.5 x 0.36 x 0.28 m.
export function clothBundle({ w = .5, d = .36, seed = 95, col = '#b8a888', stripe = '#7a4a2a' } = {}) {
  const g = new THREE.Group(), r = rng(seed);
  const tex = canvasTex(256, 128, (c, W, H) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.fillStyle = stripe; [14, 26, W - 32, W - 20].forEach(x => c.fillRect(x, 0, 5, H)); c.globalAlpha = .1; for (let i = 0; i < 700; i++) { c.fillStyle = r() < .5 ? '#000' : '#fff'; c.fillRect(r() * W, r() * H, 2, 3); } });
  const dirt = new THREE.Color('#6e5e48'), clean = new THREE.Color('#f4ead6'), base = new THREE.Color(col);
  const mats = [], layers = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.MeshStandardMaterial({ map: tex, color: base.clone(), roughness: .95, emissive: '#ffe2a8', emissiveIntensity: 0 }); mats.push(m);
    const hh = .055 + r() * .02, geo = new THREE.BoxGeometry(w * (1 - i * .05), hh, d * (1 - i * .04), 6, 1, 4); const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); p.setY(k, y + Math.sin(x * 9 + i) * .006 + (y > 0 ? .008 * Math.cos(z * 7) : 0)); p.setX(k, x * (1 - .06 * Math.abs(y) / hh)); }
    geo.computeVertexNormals(); const b = new THREE.Mesh(geo, m); const y0 = layers.reduce((a, l) => a + l.hh, 0); b.position.set((r() - .5) * .02, y0 + hh / 2, (r() - .5) * .02); b.rotation.y = (r() - .5) * .12; g.add(b); layers.push({ b, hh, y0 }); }
  const sash = new THREE.Mesh(new THREE.TorusGeometry(d * .42, .012, 6, 24), new THREE.MeshStandardMaterial({ color: '#5a2a1a', roughness: .9 })); sash.rotation.x = Math.PI / 2; sash.scale.set(1.35, 1, 1); sash.position.y = layers.reduce((a, l) => a + l.hh, 0) + .006; g.add(sash);
  const top = layers[layers.length - 1], H = layers.reduce((a, l) => a + l.hh, 0);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,236,196'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(w * 3, w * 2.2, 1); halo.position.y = H * .6; g.add(halo);
  const dp = particles({ n: 60, box: [w * .9, .5, d * .6], center: [0, -.2, 0], color: '#cfe6ff', size: .9, speed: 1.6, seed, opacity: 0, rise: -1 }); g.add(dp);
  const U = g.userData; Object.assign(U, { H, anchor: (() => { const o = new THREE.Object3D(); o.position.y = H + .05; g.add(o); return o; })(),
    clean: v => { v = clamp(v); mats.forEach(m => { m.color.copy(dirt).lerp(clean, v); m.emissiveIntensity = .05 * v; }); halo.material.opacity = .16 * v; },
    lift: (u, t = 0) => { u = clamp(u); const b = top.b; b.position.y = top.y0 + top.hh / 2 + u * .35; b.rotation.x = -u * 1.1 + Math.sin(t * 5) * .06 * u; b.rotation.z = Math.sin(t * 3.3) * .05 * u; b.scale.set(1 + u * .25, 1, 1 + u * .6); },
    drip: k => { dp.material.uniforms ? dp.material.uniforms.opacity.value = .7 * k : (dp.material.opacity = .7 * k); dp.visible = k > .02; } });
  U.clean(0); U.drip(0); return g;
}
// washTub: a wide shallow copper basin on the floor, water inside that ripples (scrub(k, t) stirs it and throws small splashes),
// with a clay jar beside it (jar, spout anchor for K.pour). Origin = floor centre of the basin; userData.water (y of the surface), r.
export function washTub({ r = .55, seed = 95 } = {}) {
  const g = new THREE.Group(), R = rng(seed);
  const prof = [[0, 0], [r * .62, 0], [r * .82, .05], [r * .97, .16], [r, .2], [r * 1.04, .21]].map(([x, y]) => new THREE.Vector2(x, y));
  const cu = new THREE.MeshStandardMaterial({ color: '#b06a3a', roughness: .38, metalness: .75, side: THREE.DoubleSide }); g.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), cu));
  const lip = new THREE.Mesh(new THREE.TorusGeometry(r * 1.03, .014, 6, 48), cu); lip.rotation.x = Math.PI / 2; lip.position.y = .21; g.add(lip);
  const wg = new THREE.CircleGeometry(r * .95, 48, 0, Math.PI * 2).rotateX(-Math.PI / 2); const wp = wg.attributes.position, W0 = Array.from({ length: wp.count }, (_, i) => [wp.getX(i), wp.getZ(i)]);
  const wm = new THREE.MeshStandardMaterial({ color: '#5f8aa0', roughness: .08, metalness: .25, emissive: '#2a4a5a', emissiveIntensity: .25, transparent: true, opacity: .85 });
  const wa = new THREE.Mesh(wg, wm); wa.position.y = .15; g.add(wa);
  const foam = particles({ n: 120, box: [r * 1.4, .08, r * 1.4], center: [0, .17, 0], color: '#eef6ff', size: .7, speed: .3, seed, opacity: .0 }); g.add(foam);
  const spl = pour({ n: 260, seed: seed + 1, color: '#d8ecff' }); g.add(spl); spl.userData.wet(.001);
  const jar = clayJar({ h: .48 }); jar.position.set(-r * 1.3, 0, -r * 1.5); g.add(jar);
  const U = g.userData; let K = 0; Object.assign(U, { water: .15, r, jar, spout: (() => { const o = new THREE.Object3D(); o.position.set(-r * 1.3, .5, -r * 1.5); g.add(o); return o; })(),
    scrub: (k, t = 0) => { K = clamp(k); for (let i = 0; i < wp.count; i++) { const [x, z] = W0[i]; const d = Math.hypot(x, z); wp.setY(i, (Math.sin(d * 22 - t * 7) * .006 + Math.sin(x * 13 + t * 5.3) * .004) * (.3 + K)); } wp.needsUpdate = true; wg.computeVertexNormals();
      const fu = foam.material.uniforms; if (fu && fu.opacity) fu.opacity.value = .55 * K; spl.userData.k(K * .5); spl.userData.set([Math.sin(t * 4) * .1, .2, 0], [Math.sin(t * 4) * .1 + .25, .02, .18]); } });
  U.scrub(0); return g;
}

// ---------- ep96 (Shaykh Baha'i: the candle-bath legend of Isfahan) ----------
// candle: a wax candle in a small brass dish with a living flame (two soft sprites + a flickering point light). Origin = base of the dish.
// userData.k(v) flame strength (0 = out), update(t) flicker, flame (anchor at the flame), light (the PointLight; distance set by `dist`).
export function candle({ h = .3, r = .04, light = 3, dist = 7, seed = 96 } = {}) {
  const g = new THREE.Group(), R = rng(seed);
  const brass = new THREE.MeshStandardMaterial({ color: '#b8893c', metalness: .9, roughness: .3 });
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(r * 2.6, r * 2.1, r * .5, 24), brass); dish.position.y = r * .25; g.add(dish);
  const wax = new THREE.MeshStandardMaterial({ color: '#f2e6cc', roughness: .55, emissive: '#ffb060', emissiveIntensity: .25 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r * .96, r, h, 20), wax); body.position.y = r * .5 + h / 2; g.add(body);
  const drip = new THREE.Mesh(new THREE.TorusGeometry(r * .92, r * .18, 6, 20), wax); drip.rotation.x = Math.PI / 2; drip.position.y = r * .5 + h - r * .1; g.add(drip);
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(r * .07, r * .07, r * .6, 5), MAT.dark()); wick.position.y = r * .5 + h + r * .25; g.add(wick);
  const fy = r * .5 + h + r * 1.2; const fl = new THREE.Object3D(); fl.position.y = fy; g.add(fl);
  const sp = (c, sx, sy, op) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: op })); s.scale.set(sx, sy, 1); s.position.y = fy; s.material.fog = false; g.add(s); return s; };
  const core = sp('255,250,225', r * 1.3, r * 3.6, 1), mid = sp('255,190,90', r * 3, r * 6, .8), halo = sp('255,170,80', r * 22, r * 22, .28);
  const L = new THREE.PointLight('#ffb35c', light, dist, 1.6); L.position.y = fy; g.add(L);
  let K = 1; const ph = R() * 6;
  Object.assign(g.userData, { flame: fl, light: L, core, halo,
    k: v => { K = clamp(v); g.userData.update(g.userData._t || 0); },
    update: t => { g.userData._t = t; const f = .88 + .08 * Math.sin(t * 13 + ph) + .05 * Math.sin(t * 29 + ph * 2);
      core.material.opacity = K * f; mid.material.opacity = .8 * K * f; halo.material.opacity = .28 * K * f; core.scale.set(r * 1.3, r * 3.6 * (.9 + .15 * f), 1); core.position.x = mid.position.x = Math.sin(t * 3.1 + ph) * r * .12;
      L.intensity = light * K * f; core.visible = mid.visible = halo.visible = K > .01; } });
  g.userData.update(0); return g;
}
// hammamHall: the hot hall (garmkhaneh) of a Persian bathhouse, original model: an octagon of eight pointed-arch niches (apothem r) with a tiled dado,
// stone benches in the niches, a plaster dome pierced by rings of small glass skylights (jam-khaneh) that drop shafts of light, a central octagonal pool
// with rippling warm water, and steam. Origin = floor centre. userData: sky(v) skylights + shafts, steam(v), water(k, t), warm(v) a soft central glow,
// anchors {candle (on the back bench, -z), pool, top}; domeY.
export function hammamHall({ r = 8, h = 5.2, seed = 96 } = {}) {
  const g = new THREE.Group(), R = rng(seed), side = 2 * r * Math.tan(Math.PI / 8);
  const plaster = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d8c3a0', mortar: '#c4ab84', repeat: [3, 2] }), roughness: .85 });
  const stone = new THREE.MeshStandardMaterial({ color: '#b9a07c', roughness: .7 }), dark = new THREE.MeshStandardMaterial({ color: '#8a6e4e', roughness: .9 });
  const tile = MAT.tile({ base: '#16707e', line: '#f2e8cc', accent: '#e0a83a', repeat: [2, 1] });
  const fl = new THREE.Mesh(new THREE.CircleGeometry(r / Math.cos(Math.PI / 8), 8, Math.PI / 8).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#c8b28c', line: '#9c8462', accent: '#2a7a88', repeat: [6, 6] }), roughness: .35, metalness: .05 }));
  fl.position.y = .01; g.add(fl);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, q = new THREE.Group(); q.rotation.y = a; g.add(q);
    const wall = archWall({ w: side + .02, h, aw: side * .62, ah: h * .72, depth: .7, mat: plaster }); wall.position.z = -r - .35; q.add(wall);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(side, h), plaster); back.position.set(0, h / 2, -r - 1.5); q.add(back);
    const dado = new THREE.Mesh(new THREE.PlaneGeometry(side * .62, 1.5), tile); dado.position.set(0, .75 + .55, -r - 1.49); q.add(dado);
    const sideL = new THREE.Mesh(new THREE.PlaneGeometry(.8, h), plaster); sideL.position.set(-side * .31, h / 2, -r - 1.1); sideL.rotation.y = Math.PI / 2; q.add(sideL);
    const sideR = sideL.clone(); sideR.position.x = side * .31; sideR.rotation.y = -Math.PI / 2; q.add(sideR);
    const bench = new THREE.Mesh(new THREE.BoxGeometry(side * .62, .55, 1.15), stone); bench.position.set(0, .275, -r - .95); q.add(bench);
    const pier = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.6, .9), tile); pier.position.set(side / 2, .8, -r - .25); q.add(pier); }
  // octagon-to-dome ring + dome
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.09, r * 1.09, .5, 8, 1, true), plaster); ring.material.side = THREE.DoubleSide; ring.rotation.y = Math.PI / 8; ring.position.y = h + .25; g.add(ring);
  const domeM = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#e0cca8', mortar: '#cdb48c', repeat: [10, 4] }), roughness: .9, side: THREE.BackSide });
  const DR = r * 1.09, DH = .82; const dm = new THREE.Mesh(new THREE.SphereGeometry(DR, 48, 20, 0, Math.PI * 2, 0, Math.PI / 2), domeM); dm.scale.y = DH; dm.position.y = h + .5; g.add(dm);
  const skyM = new THREE.MeshStandardMaterial({ color: '#fff6dc', emissive: '#fff2cc', emissiveIntensity: 2, roughness: .2 });
  const holes = []; [[.18, 1], [.42, 8], [.64, 12], [.82, 16]].forEach(([e, n], ri) => { for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2 + ri * .3, ph = e * Math.PI / 2;
      const x = Math.cos(a) * Math.sin(ph) * DR * .985, z = Math.sin(a) * Math.sin(ph) * DR * .985, y = h + .5 + Math.cos(ph) * DR * DH * .985; if (n === 1) { holes.push([0, h + .5 + DR * DH * .985, 0]); continue; } holes.push([x, y, z]); } });
  const hg = holes.map(([x, y, z]) => { const c = new THREE.CircleGeometry(n_r(), 10); const o = new THREE.Object3D(); o.position.set(x, y, z); o.lookAt(0, h * .3, 0); o.updateMatrix(); return c.applyMatrix4(o.matrix); });
  function n_r() { return .16 + R() * .05; }
  g.add(new THREE.Mesh(mergeGeometries(hg), skyM));
  const shafts = new THREE.Group(); g.add(shafts); holes.forEach(([x, y, z], i) => { if (i % 2 && i > 0) return; const s = lightShaft({ rTop: .14, rBottom: .7, len: y, color: '#ffe8bc', opacity: .16 }); s.position.set(x, y, z); s.rotation.z = -x / y * .25; s.rotation.x = z / y * .25; shafts.add(s); });
  // pool
  const pr = r * .42; const rim = new THREE.Mesh(new THREE.CylinderGeometry(pr + .35, pr + .45, .5, 8), stone); rim.rotation.y = Math.PI / 8; rim.position.y = .25; g.add(rim);
  const wg = new THREE.CircleGeometry(pr / Math.cos(Math.PI / 8) * .98, 8, Math.PI / 8).rotateX(-Math.PI / 2); const wpos = wg.attributes.position; const sub = new THREE.CircleGeometry(pr, 48).rotateX(-Math.PI / 2);
  const wm = new THREE.MeshStandardMaterial({ color: '#5e94a0', roughness: .06, metalness: .3, emissive: '#c88a4a', emissiveIntensity: .15, transparent: true, opacity: .9 });
  const wa = new THREE.Mesh(sub, wm); wa.position.y = .52; g.add(wa); const sp = sub.attributes.position, S0 = Array.from({ length: sp.count }, (_, i) => [sp.getX(i), sp.getZ(i)]);
  const fount = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, .7, 8), stone); fount.position.y = .55; g.add(fount);
  const st = smoke({ n: 220, w: r * 1.4, h: h * 1.6, size: 160, seed: seed + 3, color: '#f6efe2', opacity: .16 }); st.position.y = .4; g.add(st);
  const warm = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,200,130'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); warm.scale.set(r * 2.2, r * 1.4, 1); warm.position.y = 1.4; g.add(warm);
  const aC = new THREE.Object3D(); aC.position.set(0, .56, -r - .75); g.add(aC); const aP = new THREE.Object3D(); aP.position.set(0, .6, 0); g.add(aP); const aT = new THREE.Object3D(); aT.position.set(0, h + .5 + DR * DH, 0); g.add(aT);
  Object.assign(g.userData, { anchors: { candle: aC, pool: aP, top: aT }, domeY: h + .5, poolR: pr, shafts,
    sky: v => { skyM.emissiveIntensity = 2.4 * v; shafts.children.forEach(s => s.material.uniforms.opacity.value = .16 * v); shafts.visible = v > .02; },
    steam: v => st.userData.k(v), warm: v => { warm.material.opacity = .3 * v; wm.emissiveIntensity = .12 + .45 * v; },
    water: (k, t) => { for (let i = 0; i < sp.count; i++) { const [x, z] = S0[i]; const d = Math.hypot(x, z); sp.setY(i, (Math.sin(d * 3.2 - t * 2.4) * .025 + Math.sin(x * 2.1 + t * 1.3) * .012) * k); } sp.needsUpdate = true; sub.computeVertexNormals(); } });
  g.userData.sky(1); g.userData.steam(1); g.userData.warm(0); g.userData.water(1, 0); return g;
}
// hammamRoof: a Persian bathhouse seen from outside, original model: a low brick block half sunk in the ground with a flat roof carrying one large low
// plaster dome and four smaller ones, all studded with glass skylight knobs (jam-khaneh) that glow from inside at dusk/night, a tiled entrance portal
// on +z and a furnace chimney (gulkhan) at the back with a thin plume. Origin = ground centre. userData.glow(v), plume(v), anchors {top, door}.
export function hammamRoof({ w = 30, d = 24, h = 3.2, seed = 96 } = {}) {
  const g = new THREE.Group(), R = rng(seed);
  const br = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c9a87a', mortar: '#a2845c', repeat: [8, 1] }), roughness: .92 });
  const pl = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d8c29c', mortar: '#c3a983', repeat: [6, 3] }), roughness: .95 });
  const blk = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), br); blk.position.y = h / 2; g.add(blk);
  const par = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .3, d + .4), pl); par.position.y = h + .15; g.add(par);
  const knobM = new THREE.MeshStandardMaterial({ color: '#d8e8e0', roughness: .15, metalness: .1, emissive: '#ffc070', emissiveIntensity: 0 }); const kg = [];
  const domes = [[0, -1, 7.2, .5], [-9.5, -6, 3.6, .55], [9.5, -6, 3.6, .55], [-9.5, 6, 3.2, .6], [9.5, 6, 3.2, .6]];
  domes.forEach(([x, z, rr, sy]) => { const dm = new THREE.Mesh(new THREE.SphereGeometry(rr, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), pl); dm.scale.y = sy; dm.position.set(x, h + .3, z); g.add(dm);
    const rings = rr > 5 ? [[.0, 1], [.35, 8], [.6, 12], [.82, 16]] : [[.0, 1], [.5, 7]];
    rings.forEach(([e, n], ri) => { for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2 + ri * .4, ph = e * Math.PI / 2; const px = x + Math.cos(a) * Math.sin(ph) * rr, pz = z + Math.sin(a) * Math.sin(ph) * rr, py = h + .3 + Math.cos(ph) * rr * sy;
      const k = new THREE.SphereGeometry(.2 + (rr > 5 ? .06 : 0), 10, 6, 0, Math.PI * 2, 0, Math.PI / 2); k.translate(px, py - .04, pz); kg.push(k); } }); });
  g.add(new THREE.Mesh(mergeGeometries(kg), knobM));
  const portal = new THREE.Group(); portal.position.set(0, 0, d / 2 + .6); g.add(portal);
  const pw = archWall({ w: 7, h: 6.4, aw: 3, ah: 4.6, depth: 1.2, mat: br, trim: MAT.tile({ base: '#145c70', line: '#f0e6c6', accent: '#d9a640', repeat: [6, 1] }) }); portal.add(pw);
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 4.4), new THREE.MeshStandardMaterial({ color: '#2a1a0c', emissive: '#ffb050', emissiveIntensity: 0 })); tp.position.set(0, 2.2, -.4); portal.add(tp);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 1.4), MAT.tile({ base: '#0f4f66', line: '#f4ead0', accent: '#e6b040', repeat: [5, 1] })); pan.position.set(0, 5.55, .62); portal.add(pan);
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(.7, .9, 5, 10), br); ch.position.set(w / 2 - 3, h + 2.5, -d / 2 + 2); g.add(ch);
  const pm = smoke({ n: 90, w: 1.2, h: 16, size: 140, seed: seed + 5, color: '#c8c0b4', opacity: .22 }); pm.position.set(w / 2 - 3, h + 5, -d / 2 + 2); g.add(pm);
  const aT = new THREE.Object3D(); aT.position.set(0, h + .3 + 7.2 * .5, -1); g.add(aT); const aD = new THREE.Object3D(); aD.position.set(0, 2.5, d / 2 + 1.2); g.add(aD);
  Object.assign(g.userData, { anchors: { top: aT, door: aD }, glow: v => { knobM.emissiveIntensity = 2.2 * v; tp.material.emissiveIntensity = .5 * v; }, plume: v => pm.userData.k(v) });
  g.userData.glow(0); g.userData.plume(1); return g;
}
// teachingHall: a scholar's teaching room at a shrine's foot, original model: an open-fronted brick hall (back wall, two side walls, flat roof with a
// small tiled dome), a tiled pointed-arch front frame on +z, a rug, lamps; inside, seatedRing students (students(v) fades them in/out) round a kursi spot,
// and a plainGrave at that spot (grave(v) raises and lights it: "the classroom became his grave"). glow(v) lamps. Origin = floor centre; anchors {front, grave, top}.
export function teachingHall({ w = 11, d = 9, h = 5.6, seed = 96 } = {}) {
  const g = new THREE.Group();
  const br = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d2b48a', mortar: '#a88a62', repeat: [5, 2] }), roughness: .9 });
  const tl = MAT.tile({ base: '#145c78', line: '#f4ead0', accent: '#e6b040', repeat: [4, 1] });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#c8b490', line: '#a08a66', accent: '#2a7a88', repeat: [5, 4] }), roughness: .5 })); fl.position.set(0, .03, 0); g.add(fl);
  const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, .5), br); back.position.set(0, h / 2, -d / 2); g.add(back);
  [-1, 1].forEach(s => { const sw = new THREE.Mesh(new THREE.BoxGeometry(.5, h, d), br); sw.position.set(s * w / 2, h / 2, 0); g.add(sw); });
  const dado = new THREE.Mesh(new THREE.PlaneGeometry(w - .6, 1.3), tl); dado.position.set(0, .65, -d / 2 + .26); g.add(dado);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + .6, .5, d + .6), br); roof.position.y = h + .25; g.add(roof);
  const front = archWall({ w: w + .6, h: h + .5, aw: w * .78, ah: h * .86, depth: .6, mat: br, trim: tl }); front.position.z = d / 2 + .05; g.add(front);
  const fb = new THREE.Mesh(new THREE.PlaneGeometry(w * .86, .9), tl); fb.position.set(0, h - .05, d / 2 + .37); g.add(fb);
  const dm = dome({ r: 2.2, h: 3, drumH: 1.4, onion: 1.02, ribs: 10, windows: 6, mat: new THREE.MeshStandardMaterial({ map: tileTex({ base: '#1d8aa0', line: '#eef4e6', accent: '#f0c050', repeat: [8, 3] }), roughness: .35, metalness: .1 }) }); dm.position.set(0, h + .5, -.5); g.add(dm);
  const rg = rug({ w: w * .7, d: d * .62, seed, base: '#5a1a1a', field: '#8a2e24' }); rg.position.set(0, .05, -.3); g.add(rg);
  const ring = seatedRing({ n: 26, r0: 2.0, rows: 2, dr: .95, seed, gap: [0, 1.4] }); ring.position.set(0, .05, -1.2); g.add(ring);
  const tch = silhouette({ pose: 'sit', h: 1.82 }); tch.position.set(0, .05, -2.0); g.add(tch);
  const gr = plainGrave({ l: 2.0, w: .8, h: .5, cloth: '#1a5a3a', seed }); gr.position.set(0, 0, -2.0); g.add(gr);
  const lamps = []; [[-w / 2 + .9, -d / 2 + .9], [w / 2 - .9, -d / 2 + .9], [-w / 2 + .9, d / 2 - 1], [w / 2 - .9, d / 2 - 1]].forEach(([x, z], i) => { const l = lantern({ intensity: 1.4, dist: 7, size: .14, seed: seed + i }); l.position.set(x, h - 1.4, z); g.add(l); lamps.push(l); });
  const aF = new THREE.Object3D(); aF.position.set(0, 2.5, d / 2 + .5); g.add(aF); const aG = new THREE.Object3D(); aG.position.set(0, .7, -2.0); g.add(aG); const aT = new THREE.Object3D(); aT.position.set(0, h + 5.5, -.5); g.add(aT);
  Object.assign(g.userData, { anchors: { front: aF, grave: aG, top: aT }, ring, teacher: tch, grave: gr,
    students: v => { ring.visible = tch.visible = v > .02; ring.scale.setScalar(.6 + .4 * clamp(v)); tch.scale.setScalar(clamp(v) < 1 ? Math.max(.01, clamp(v)) : 1); },
    graveK: v => { gr.visible = v > .01; gr.scale.set(1, Math.max(.01, clamp(v)), 1); gr.userData.light && gr.userData.light(clamp(v)); },
    glow: v => lamps.forEach(l => { l.visible = v > .05; }) });
  g.userData.students(1); g.userData.graveK(0); return g;
}

// ---------- ep97 (Khaymagah / al-Mukhayyam al-Husayni, Karbala): campCrescent, fireLine, mukhayyam, mukhayyamNave ----------
// round pavilion tent geometry (open wall + conical roof + pole tip), merged; origin base centre.
function pavilionGeo(r = 1, wh = .62, rh = .7, seg = 14) {
  const wall = new THREE.CylinderGeometry(r, r, wh, seg, 1, true); wall.translate(0, wh / 2, 0);
  const roof = new THREE.ConeGeometry(r * 1.14, rh, seg, 1, true); roof.translate(0, wh + rh / 2 - .02, 0);
  const pole = new THREE.CylinderGeometry(r * .035, r * .035, rh * .4, 5); pole.translate(0, wh + rh + rh * .12, 0);
  return mergeGeometries([wall, roof, pole]);
}
// fireLine: one flame-particle system spread over many points (tents, a trench): each point has an order 0..1; userData.set(u) lights every point whose order < u
// (a fire that spreads), k(v) global strength, update(t). Up to `lights` flickering point lights follow the lit part. Origin = the points' own space.
export function fireLine({ pts = [[0, 0, 0]], order = null, spread = 1, h = 3, per = 40, size = 10, seed = 97, lights = 3, light = 30, dist = 30 } = {}) {
  const r = rng(seed), pos = [], ph = [], oo = []; const ord = order || pts.map((_, i) => i / Math.max(1, pts.length - 1));
  pts.forEach((p, i) => { for (let j = 0; j < per; j++) { const a = r() * 6.283, rr = Math.sqrt(r()) * spread; pos.push(p[0] + Math.cos(a) * rr, p[1], p[2] + Math.sin(a) * rr); ph.push(r(), .7 + r() * .6, r() * 6.283); oo.push(ord[i]); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 3)); g.setAttribute('o', new THREE.Float32BufferAttribute(oo, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { time: { value: 0 }, H: { value: h }, size: { value: size }, k: { value: 1 }, u: { value: 0 } },
    vertexShader: `attribute vec3 ph; attribute float o; uniform float time, H, size, k, u; varying float vL; varying float vA;
      void main(){ float on = smoothstep(o, o + .06, u); float life = fract(ph.x + time * .9 * ph.y); vec3 p = position;
        p.y += life * H * (.4 + .6 * on); p.x += sin(time * 6. + ph.z + life * 5.) * .22 * life; p.z += cos(time * 5. + ph.z) * .15 * life;
        vL = life; vA = smoothstep(0., .08, life) * (1. - life) * on;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_PointSize = min(size * (1.15 - life * .8) * (300. / -mv.z), 44.); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float k; varying float vL; varying float vA;
      void main(){ float dd = length(gl_PointCoord - .5); float s = smoothstep(.5, 0., dd);
        vec3 c = mix(vec3(1., .8, .42), vec3(1., .38, .06), smoothstep(.03, .35, vL)); c = mix(c, vec3(.55, .08, .02), smoothstep(.5, .95, vL));
        gl_FragColor = vec4(c * s * s * vA * .3 * k, 1.); }` });
  const P = new THREE.Points(g, m); P.frustumCulled = false; const grp = new THREE.Group(); grp.add(P);
  const sorted = pts.map((p, i) => [ord[i], p]).sort((a, b) => a[0] - b[0]); const Ls = [];
  for (let i = 0; i < lights; i++) { const L = new THREE.PointLight('#ff8a3a', 0, dist, 1.6); grp.add(L); Ls.push(L); }
  let K = 1, U = 0;
  grp.userData.set = u => { U = u; m.uniforms.u.value = u; const lit = sorted.filter(s => s[0] < u); grp.visible = lit.length > 0 && K > .001;
    Ls.forEach((L, i) => { if (!lit.length) { L.visible = false; return; } const s = lit[Math.min(lit.length - 1, Math.floor((i + .5) / Ls.length * lit.length))][1]; L.visible = true; L.position.set(s[0], s[1] + h * .5, s[2]); L.userData.w = Math.min(1, lit.length / Math.max(1, sorted.length / Ls.length)); }); };
  grp.userData.k = v => { K = clamp(v); m.uniforms.k.value = K; grp.visible = K > .001 && U > 0; };
  grp.userData.update = t => { m.uniforms.time.value = t; Ls.forEach((L, i) => { L.intensity = light * K * (L.userData.w || 0) * (.8 + .14 * Math.sin(t * 13 + i * 2.1) + .06 * Math.sin(t * 31 + i)); }); };
  grp.userData.set(0); return grp;
}
// campCrescent: a caravan's camp of n round pavilion tents pitched on a horseshoe arc (radius r, span arc) opening towards +z, the largest tent in the middle of the back (a = 0);
// one InstancedMesh. grow(u) raises the tents from the middle outward, glow(v) warm light inside (night), burn(u) chars them in burnOrder with a fireLine (fire) on them,
// update(t). userData: pts (tent centres), trenchPts (points along a trench ~6 m behind the arc), main (centre of the main tent), anchors.
export function campCrescent({ n = 60, r = 44, arc = Math.PI * 1.3, seed = 97, tr = 1.3, mainR = 2.6 } = {}) {
  const g = new THREE.Group(), q = rng(seed), geo = pavilionGeo(1, .62, .7);
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .95, side: THREE.DoubleSide, emissive: '#ff9a48', emissiveIntensity: 0 });
  const im = new THREE.InstancedMesh(geo, m, n); g.add(im); const T = [], cols = ['#ece0c4', '#e2d2b0', '#d6c49c', '#efe6d0', '#3c2e22'];
  for (let i = 0; i < n; i++) { const a = -arc / 2 + arc * i / (n - 1), main = i === Math.floor(n / 2); const rr = main ? mainR : tr * (.9 + q() * .25);
    const p = [Math.sin(a) * r, 0, -Math.cos(a) * r]; const c = new THREE.Color(main ? '#f4ecd6' : cols[q() < .18 ? 4 : Math.floor(q() * 4)]);
    T.push({ p, a, rr, h: main ? 1.5 : 1, c, grow: Math.abs(a) / (arc / 2), burn: main ? .55 : .04 + q() * .86, main }); }
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), V = new THREE.Vector3(), CH = new THREE.Color('#17100b'), C = new THREE.Color();
  let G = 1, B = 0;
  const apply = () => T.forEach((o, i) => { const gv = easeOut(clamp((G * 1.15 - o.grow) / .15)); const bv = clamp((B - o.burn) / .12);
    S.set(o.rr, Math.max(.001, gv * o.h * o.rr * (1 - .35 * bv)), o.rr); Q.setFromAxisAngle(V.set(0, 1, 0), -o.a); M4.compose(V.set(...o.p), Q, S); im.setMatrixAt(i, M4);
    C.copy(o.c).lerp(CH, bv * .92); im.setColorAt(i, C); });
  g.userData.grow = u => { G = u; apply(); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
  g.userData.glow = v => { m.emissiveIntensity = .3 * clamp(v); };
  const fl = fireLine({ pts: T.map(o => [o.p[0], .3, o.p[2]]), order: T.map(o => o.burn), spread: tr * .8, h: 4.2, per: 120, size: 22, seed: seed + 3, lights: 3, light: 80, dist: 50 }); g.add(fl);
  g.userData.burn = u => { B = u; apply(); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; fl.userData.set(u * 1.05); };
  g.userData.fire = fl;
  const N = 40; g.userData.trenchPts = []; for (let i = 0; i < N; i++) { const a = -arc / 2 * .96 + arc * .96 * i / (N - 1); g.userData.trenchPts.push([Math.sin(a) * (r + 6), 0, -Math.cos(a) * (r + 6)]); }
  g.userData.pts = T.map(o => o.p); g.userData.main = T.find(o => o.main).p; g.userData.n = n; g.userData.r = r; g.userData.arc = arc;
  g.userData.grow(1); g.userData.burn(0); return g;
}
// curved trench along a list of points (dug earth line with spoil mounds on both sides); fireLine-ready (use the same points). Origin = points' space.
export function curvedTrench({ pts = [[0, 0, 0], [10, 0, 0]], w = 2.4, seed = 97 } = {}) {
  const g = new THREE.Group(), q = rng(seed), dark = new THREE.MeshStandardMaterial({ color: '#2e2216', roughness: 1 }), em = new THREE.MeshStandardMaterial({ color: '#9a7a52', roughness: 1 });
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], .04, p[2]))); const N = pts.length * 3, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const u = i / N, P = curve.getPointAt(u), Tg = curve.getTangentAt(u), Nn = new THREE.Vector3(-Tg.z, 0, Tg.x).normalize(); pos.push(P.x + Nn.x * w / 2, .04, P.z + Nn.z * w / 2, P.x - Nn.x * w / 2, .04, P.z - Nn.z * w / 2); if (i) { const b = i * 2; idx.push(b - 2, b - 1, b, b - 1, b + 1, b); } }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sg.setIndex(idx); sg.computeVertexNormals(); g.add(new THREE.Mesh(sg, dark));
  const n = N * 4, im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), em, n), M = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const u = q(), P = curve.getPointAt(u), Tg = curve.getTangentAt(u), Nn = new THREE.Vector3(-Tg.z, 0, Tg.x).normalize(), s = q() < .5 ? -1 : 1, d = w / 2 + .5 + q() * 1.1, sc = .45 + q() * .8;
    M.compose(new THREE.Vector3(P.x + Nn.x * s * d, 0, P.z + Nn.z * s * d), new THREE.Quaternion(), new THREE.Vector3(sc * 1.3, sc * .45, sc)); im.setMatrixAt(i, M); }
  g.add(im); return g;
}
// stone tent canvas: cream stripes with a tile-blue valance; used by mukhayyam's pleated roof
function canvasStripeTex(rep = 16) { return canvasTex(256, 256, (c, W, H) => { c.fillStyle = '#e9dcc0'; c.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#d9c8a4' : '#efe4cc'; c.fillRect(i * W / 8, 0, W / 8, H); }
  c.fillStyle = 'rgba(120,90,50,.18)'; for (let i = 0; i < 8; i++) c.fillRect(i * W / 8 + W / 8 - 3, 0, 3, H); }, { repeat: [rep, 1] }); }
function pleatedCone(r, h, seg = 64, pleats = 16, amp = .035) { const geo = new THREE.ConeGeometry(r, h, seg, 6, true); const p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const a = Math.atan2(v.z, v.x), f = (h / 2 - v.y) / h, rr = Math.hypot(v.x, v.z); if (rr < 1e-4) continue; const k = 1 + amp * Math.cos(a * pleats) * f - .06 * Math.sin(f * Math.PI) ; p.setXYZ(i, v.x * k, v.y, v.z * k); }
  geo.computeVertexNormals(); return geo; }
// mukhayyam: ORIGINAL model of today's campsite building at Karbala as the sources describe it (never copied from a photo): a walled enclosure (half-size C) with arcaded walls and
// a tiled gate iwan on +z, eleven small blue-green domes along the walls, and in the middle a round hall "like a big tent": a brick drum with a tiled skirt under a pleated stone-canvas
// tent roof with a scalloped valance and a gold finial, flanked at the front by two pavilions with large blue-green domes. glow(v) lights the gate, the hall door and the court (dusk/night).
// userData: anchors {top, gate, hall, center}, C.
export function mukhayyam({ C = 23, hallR = 11.3, seed = 97 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold(), brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c9a57a', mortar: '#8f7050', repeat: [6, 2] }), color: '#f0dcc0', roughness: .9 });
  const skirt = MAT.tile({ base: '#16607e', line: '#f2ead2', accent: '#d8b04a', repeat: [10, 1] }), bg = new THREE.MeshStandardMaterial({ color: '#2a9a8e', roughness: .3, metalness: .2, emissive: '#0a3a36', emissiveIntensity: .25 });
  const drumT = MAT.tile({ base: '#13597a', line: '#f2ead2', accent: '#e0b850', repeat: [10, 1] });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(C * 2, C * 2), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#d2c2a0', line: '#a08a66', accent: '#5a8a7a', repeat: [10, 10] }), roughness: .6 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .03; g.add(fl);
  const wallH = 7; [[0, -C, 0], [-C, 0, Math.PI / 2], [C, 0, -Math.PI / 2]].forEach(([x, z, ry]) => { const a = arcade({ n: 5, w: C * 2 / 5, h: wallH, aw: 5, ah: 5, depth: 1.4, mat: brick, trim: skirt }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a); });
  [-1, 1].forEach(s => { const a = arcade({ n: 2, w: (C - 7) / 2, h: wallH, aw: 4, ah: 5, depth: 1.4, mat: brick, trim: skirt }); a.position.set(s * (7 + (C - 7) / 2), 0, C); a.rotation.y = Math.PI; g.add(a); });
  const iw = archWall({ w: 14, h: 13, aw: 7, ah: 9.5, depth: 2.2, mat: MAT.tile({ base: '#1d5f8e', line: '#f4ecd2', accent: '#e8c050', repeat: [3, 4] }), trim: gold }); iw.position.set(0, 0, C); g.add(iw);
  const gateM = new THREE.MeshStandardMaterial({ color: '#1a1208', emissive: '#ffc070', emissiveIntensity: .15 }); const gp = new THREE.Mesh(new THREE.PlaneGeometry(7, 9.5), gateM); gp.position.set(0, 4.75, C - 1.2); g.add(gp);
  const small = []; const sd = () => dome({ r: 1.5, h: 2.3, drumH: 1.1, onion: 1.05, mat: bg, drumMat: drumT, ribs: 0, windows: 0 });
  [[-C, -C], [C, -C], [-C, C], [C, C], [-C * .4, -C], [C * .4, -C], [-C, -C * .2], [C, -C * .2], [-C, C * .5], [C, C * .5]].forEach(([x, z]) => { const d = sd(); d.position.set(x, wallH, z); g.add(d); small.push(d); });
  const dg = sd(); dg.scale.setScalar(1.3); dg.position.set(0, 13, C); g.add(dg); small.push(dg);
  const hall = new THREE.Mesh(new THREE.CylinderGeometry(hallR, hallR, 6.5, 32, 1, true), brick); hall.position.y = 3.25; g.add(hall);
  const sk = new THREE.Mesh(new THREE.CylinderGeometry(hallR + .08, hallR + .08, 1.4, 32, 1, true), skirt); sk.position.y = .7; g.add(sk);
  const roofM = new THREE.MeshStandardMaterial({ map: canvasStripeTex(18), color: '#d6c6a4', roughness: .85, side: THREE.DoubleSide });
  const roof = new THREE.Mesh(pleatedCone(hallR * 1.16, 10.5, 72, 18, .05), roofM); roof.position.y = 6.5 + 5.25 - .2; g.add(roof);
  const val = new THREE.Mesh(new THREE.CylinderGeometry(hallR * 1.13, hallR * 1.13, 1.1, 72, 1, true), MAT.tile({ base: '#1f7a72', line: '#f2e2b0', accent: '#d8b04a', repeat: [36, 1] })); val.position.y = 6.2; g.add(val);
  const fin = new THREE.Group(); [[.5, 0], [.35, .55], [.22, 1]].forEach(([s, dy]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(s, 14, 10), gold); b.position.y = dy; fin.add(b); }); const rod = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2, 6), gold); rod.position.y = 1.8; fin.add(rod); fin.position.y = 6.5 + 10.3; g.add(fin);
  const door = archWall({ w: 6, h: 7.2, aw: 3.4, ah: 5.4, depth: 1.2, mat: MAT.tile({ base: '#1d5f8e', line: '#f4ecd2', accent: '#e8c050', repeat: [2, 3] }), trim: gold }); door.position.set(0, 0, hallR + .2); g.add(door);
  const dM = new THREE.MeshStandardMaterial({ color: '#1a1208', emissive: '#ffc878', emissiveIntensity: .2 }); const dp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.4), dM); dp.position.set(0, 2.7, hallR - .3); g.add(dp);
  const big = []; [-1, 1].forEach(s => { const pv = new THREE.Group(); pv.position.set(s * 15.5, 0, 9); const b = new THREE.Mesh(new THREE.BoxGeometry(7, 7.5, 7), brick); b.position.y = 3.75; pv.add(b);
    const bs = new THREE.Mesh(new THREE.BoxGeometry(7.1, 1.3, 7.1), skirt); bs.position.y = .65; pv.add(bs); const bd = dome({ r: 3.2, h: 4.8, drumH: 2.2, onion: 1.08, mat: bg, drumMat: drumT, ribs: 12, windows: 8 }); bd.position.y = 7.5; pv.add(bd); g.add(pv); big.push(pv); });
  const L = new THREE.PointLight('#ffc070', 0, 60, 1.5); L.position.set(0, 8, C * .55); g.add(L);
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  g.userData = { C, hallR, anchors: { top: A(0, 18.5, 0), gate: A(0, 14, C), hall: A(0, 6, hallR), center: A(0, 2, 0) }, small, big,
    glow: v => { gateM.emissiveIntensity = .15 + 1.1 * v; dM.emissiveIntensity = .2 + 1.3 * v; L.intensity = 60 * v; } };
  return g;
}
// mukhayyamNave: ORIGINAL interior of the tent-like hall: a long nave (along z, entrance at +z, qibla wall with a mihrab niche at -z), each side a row of n brick arches
// "like a palanquin" (pointed arch + a small domed canopy above it, a niche behind), a striped stone-canvas barrel ceiling, marble floor. lit(c) lights c of 2n niches one by one
// (alternating left/right from the qibla end towards the entrance), ghost(u) fills the lit niches with glowing litters (light only, never a person), mihrab(v), update(t).
// userData: anchors {end, mid, door}, niches [{x, z, side}], count.
export function mukhayyamNave({ n = 8, L = 40, Wd = 10, h = 7.6, seed = 97 } = {}) {
  const g = new THREE.Group(), gold = MAT.gold(), brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c09a6c', mortar: '#8a6a48', repeat: [3, 3] }), color: '#f2dcc0', roughness: .9 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(Wd + 4, L), new THREE.MeshStandardMaterial({ map: tileTex({ base: '#c9bea6', line: '#9c8f76', accent: '#3f7a70', repeat: [5, 16] }), roughness: .55, metalness: .05 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const sp = (L - 8) / n, niches = [], NI = [];
  [-1, 1].forEach(side => { for (let i = 0; i < n; i++) { const z = L / 2 - 4 - sp * (i + .5), x = side * Wd / 2;
    const w = archWall({ w: sp, h: h - .3, aw: sp * .66, ah: 5.0, depth: .4, mat: brick }); w.position.set(x, 0, z); w.rotation.y = side * Math.PI / 2; g.add(w);
    const can = new THREE.Mesh(new THREE.SphereGeometry(sp * .3, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.tile({ base: '#1f7a72', line: '#f2e2b0', accent: '#d8b04a', repeat: [4, 1] })); can.scale.set(1, 1.25, .5); can.position.set(x - side * .45, 5.45, z); g.add(can);
    const cf = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), gold); cf.position.set(x - side * .45, 5.45 + sp * .37, z); g.add(cf);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(sp * .8, 5.2), new THREE.MeshStandardMaterial({ color: '#1c140c', emissive: '#ffbe6a', emissiveIntensity: 0, roughness: 1 })); back.position.set(x + side * 1.9, 2.6, z); back.rotation.y = -side * Math.PI / 2; g.add(back);
    const sideA = new THREE.Mesh(new THREE.BoxGeometry(1.9, 5.4, .15), brick); [-1, 1].forEach(e => { const s2 = sideA.clone(); s2.position.set(x + side * .95, 2.7, z + e * sp * .36); g.add(s2); }); const nt = new THREE.Mesh(new THREE.BoxGeometry(1.9, .15, sp * .74), brick); nt.position.set(x + side * .95, 5.3, z); g.add(nt);
    const hg = new THREE.Group(); hg.position.set(x + side * 1.15, .55, z); hg.scale.setScalar(.85); const gm = new THREE.MeshBasicMaterial({ color: '#ffd89a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const pl = new THREE.Mesh(new THREE.BoxGeometry(1.0, .5, 1.3), brick); pl.position.y = -.3; hg.add(pl);
    const wl = new THREE.Mesh(new THREE.BoxGeometry(.8, .9, 1.05), gm); wl.position.y = .45; hg.add(wl); const rf = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), gm); rf.scale.set(.8, .8, 1); rf.position.y = .9; hg.add(rf);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,214,150'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); halo.scale.set(3.4, 3.4, 1); halo.position.y = .9; hg.add(halo); g.add(hg);
    const mouth = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex('255,206,130'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); mouth.scale.set(sp * .9, 5.6, 1); mouth.position.set(x - side * .3, 2.7, z); g.add(mouth);
    niches.push({ x, z, side, i }); NI.push({ back, gm, halo, mouth, side, i }); } });
  const order = []; for (let i = n - 1; i >= 0; i--) { order.push(NI.find(o => o.side === -1 && o.i === i)); order.push(NI.find(o => o.side === 1 && o.i === i)); }
  const ceilM = new THREE.MeshStandardMaterial({ map: canvasStripeTex(10), roughness: .85, side: THREE.DoubleSide }); const rise = 2.2, hw = Wd / 2 + .6, hyp = Math.hypot(hw, rise);
  [-1, 1].forEach(sd => { const pl = new THREE.Mesh(new THREE.PlaneGeometry(hyp, L), ceilM); pl.rotation.x = Math.PI / 2; pl.rotation.y = -sd * Math.atan2(rise, hw); pl.position.set(sd * hw / 2, h + rise / 2 - .3, 0); g.add(pl); });
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, L, 8), gold); ridge.rotation.x = Math.PI / 2; ridge.position.y = h + rise - .3; g.add(ridge);
  for (let i = 0; i < 5; i++) { const lt = lantern({ intensity: 0, dist: 1, size: .2, seed: 97 + i }); lt.children.filter(c => c.isPointLight).forEach(c => lt.remove(c)); lt.position.set(0, h + rise - 1.6, L / 2 - 6 - i * (L - 12) / 4); g.add(lt); }
  const val = new THREE.Mesh(new THREE.BoxGeometry(.3, .9, L), MAT.tile({ base: '#1f7a72', line: '#f2e2b0', accent: '#d8b04a', repeat: [20, 1] })); [-1, 1].forEach(s => { const v = val.clone(); v.position.set(s * (Wd / 2 - .2), h - .6, 0); g.add(v); });
  const endW = archWall({ w: Wd + 3, h: h + 2, aw: 3.6, ah: 5.6, depth: 1, mat: brick, trim: MAT.tile({ base: '#16607e', line: '#f2ead2', accent: '#d8b04a', repeat: [6, 1] }) }); endW.position.set(0, 0, -L / 2); g.add(endW);
  const mM = new THREE.MeshStandardMaterial({ color: '#1a1a10', emissive: '#d8f0c8', emissiveIntensity: .1 }); const mih = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.6), mM); mih.position.set(0, 2.8, -L / 2 - .4); g.add(mih);
  const doorW = archWall({ w: Wd + 3, h: h + 2, aw: 5, ah: 6.6, depth: 1, mat: brick }); doorW.position.set(0, 0, L / 2); g.add(doorW);
  const L1 = new THREE.PointLight('#ffc888', 0, 30, 1.4), L2 = L1.clone(); L1.position.set(0, 5.5, L / 4); L2.position.set(0, 5.5, -L / 4); g.add(L1, L2);
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; }; let C = 0, U = 0, TT = 0;
  const paint = t => order.forEach((o, k) => { const lv = clamp(C - k), gv = clamp(U * order.length - k) * lv; const fl = .92 + .08 * Math.sin(t * 2.2 + k);
    o.back.material.emissiveIntensity = (.1 + 1.1 * lv) * fl; o.gm.opacity = .55 * gv * fl; o.halo.material.opacity = (.18 * lv + .35 * gv) * fl; o.mouth.material.opacity = (.42 * lv + .12 * gv) * fl; });
  g.userData = { anchors: { end: A(0, 2.5, -L / 2), mid: A(0, 2.5, 0), door: A(0, 3, L / 2) }, niches, count: order.length, L, Wd, h,
    lit: c => { C = c; L1.intensity = L2.intensity = 6 + 14 * clamp(c / order.length); paint(TT); }, ghost: u => { U = u; paint(TT); }, mihrab: v => { mM.emissiveIntensity = .1 + .9 * v; }, update: t => { TT = t; paint(t); } };
  g.userData.lit(0); return g;
}

// ---------- ep98 (The shrine of Awn ibn Abdullah near Karbala: whose grave is under the blue dome?) ----------
// awnShrine: ORIGINAL roadside desert shrine (never traced from a photo): a square court enclosed by a ~6 m brick wall that carries a lapis band of abstract Qur'anic-style
// script along its top on every outer face (the shrine page speaks of "a brick wall six metres high inscribed with verses"), a tiled gate block on +z with a lit arched door;
// inside, a square brick sanctuary with a tiled skirt and script band, four small tiled corner turrets (guldasta) and a tall blue ribbed kashani dome on a tiled drum with
// windows and a gold finial; a plain grave inside (anchor). userData: grow(u) grave → hall → dome → court wall (the dome that rose over a grave), glow(v) ≤ .9 for dusk/night
// (door, gate, drum windows, a warm court light), band(u) lights the wall band gold panel by panel; anchors domeTop, gate, grave, court; C = court half-size.
export function awnShrine({ w = 13, h = 8.4, domeR = 5.2, C = 30, wallH = 6, seed = 98, domeCol = '#2f6fc0' } = {}) {
  const g = new THREE.Group(), gold = MAT.gold();
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#cfae7e', mortar: '#a08058', repeat: [4, 3] }), roughness: .9 });
  const wallM = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c4a072', mortar: '#977650', repeat: [18, 2] }), roughness: .92 });
  const skirt = MAT.tile({ base: '#1a4f8a', line: '#f2ead2', accent: '#e0b84a', repeat: [5, 1] });
  const kash = new THREE.MeshStandardMaterial({ map: tileTex({ base: domeCol, line: '#eef4f8', accent: '#9fd8f0', repeat: [16, 6] }), roughness: .3, metalness: .1 });
  const drumT = MAT.tile({ base: '#16427a', line: '#f2ead2', accent: '#e0b850', repeat: [12, 1] });
  const graveG = new THREE.Group(), body = new THREE.Group(), top = new THREE.Group(), court = new THREE.Group(); g.add(graveG, body, top, court);
  const gr = plainGrave({ l: 2.2, w: .9, h: .55, cloth: '#1d5a3a', seed }); graveG.add(gr);
  const hall = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), brick); hall.position.y = h / 2; body.add(hall);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .12, 1.5, w + .12), skirt); sk.position.y = .75; body.add(sk);
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((a, i) => { const cb = calligraphyBand({ w: w * .9, h: .8, seed: seed + i }); cb.position.set(Math.sin(a) * (w / 2 + .07), h - .7, Math.cos(a) * (w / 2 + .07)); cb.rotation.y = a; body.add(cb); });
  const cor = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .35, w + .5), brick); cor.position.y = h + .17; body.add(cor);
  const dm = new THREE.MeshStandardMaterial({ color: '#2a1a0a', emissive: '#ffc070', emissiveIntensity: .1 });
  const da = archWall({ w: 4.4, h: h * .78, aw: 2.6, ah: h * .58, depth: 1.2, mat: skirt, trim: gold }); da.position.set(0, 0, w / 2 + .6); body.add(da);
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, h * .56), dm); dr.position.set(0, h * .28, w / 2 + .05); body.add(dr);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(.55, .65, 2.2, 10), skirt); t.position.set(sx * (w / 2 - .2), h + 1.1, sz * (w / 2 - .2)); top.add(t);
    const c = new THREE.Mesh(new THREE.SphereGeometry(.62, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), kash); c.position.set(sx * (w / 2 - .2), h + 2.2, sz * (w / 2 - .2)); top.add(c); });
  const d = dome({ r: domeR, h: domeR * 1.45, drumH: domeR * .95, onion: 1.08, mat: kash, drumMat: drumT, ribs: 14, windows: 12 }); d.position.y = h + .35; top.add(d);
  const bd = domeBand({ r: domeR * 1.02, h: .7, seed, base: '#0b2a5c', glow: .6 }); bd.position.y = h + .35 + domeR * .45; bd.userData.reveal(1); top.add(bd);
  // court: floor + a 6 m brick wall with a script band along the top of every outer face, gate on +z
  const fl = tiledFloor({ w: C * 2, d: C * 2, base: '#cdbb98', line: '#9a8460', accent: '#1f5a8a', rep: 14 }); fl.position.y = .03; court.add(fl);
  const wt = 1.1, gateW = 6; const bands = [];
  const seg = (x0, z0, x1, z1, out) => { const L = Math.hypot(x1 - x0, z1 - z0); if (L < .5) return; const a = -Math.atan2(z1 - z0, x1 - x0); const m = new THREE.Mesh(new THREE.BoxGeometry(L, wallH, wt), wallM); m.position.set((x0 + x1) / 2, wallH / 2, (z0 + z1) / 2); m.rotation.y = a; court.add(m);
    const cb = calligraphyBand({ w: L * .96, h: 1.05, seed: seed + 10 + bands.length, base: '#123a78' }); const nx = Math.sin(-a) * 0, cx = (x0 + x1) / 2 + out[0] * (wt / 2 + .06), cz = (z0 + z1) / 2 + out[1] * (wt / 2 + .06); cb.position.set(cx, wallH - .85, cz); cb.rotation.y = Math.atan2(out[0], out[1]); court.add(cb); bands.push(cb);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(L, .3, wt + .3), brick); cap.position.set((x0 + x1) / 2, wallH + .15, (z0 + z1) / 2); cap.rotation.y = a; court.add(cap); };
  seg(-C, -C, C, -C, [0, -1]); seg(-C, -C, -C, C, [-1, 0]); seg(C, -C, C, C, [1, 0]); seg(-C, C, -gateW / 2 - 1.6, C, [0, 1]); seg(gateW / 2 + 1.6, C, C, C, [0, 1]);
  [[-C, -C], [C, -C], [-C, C], [C, C]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(2, wallH + 1.2, 2), wallM); p.position.set(x, (wallH + 1.2) / 2, z); court.add(p); const c = new THREE.Mesh(new THREE.SphereGeometry(.7, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), kash); c.position.set(x, wallH + 1.2, z); court.add(c); });
  const gb = archWall({ w: gateW + 3.2, h: wallH + 2.6, aw: gateW * .62, ah: wallH * .9, depth: 2, mat: skirt, trim: gold }); gb.position.set(0, 0, C); court.add(gb);
  const gm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffc070', emissiveIntensity: .1 }), gate = new THREE.Mesh(new THREE.PlaneGeometry(gateW * .6, wallH * .86), gm); gate.position.set(0, wallH * .43, C - .2); court.add(gate);
  const gcb = calligraphyBand({ w: gateW + 2.6, h: .9, seed: seed + 30, base: '#123a78' }); gcb.position.set(0, wallH + 1.85, C + 1.06); court.add(gcb); bands.push(gcb);
  const L = new THREE.PointLight('#ffc47a', 0, 50, 1.3); L.position.set(0, 5, w / 2 + 7); g.add(L); const L2 = new THREE.PointLight('#ffd49a', 0, 60, 1.2); L2.position.set(0, 4, C + 6); g.add(L2);
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  g.userData = { C, w, h, domeR, dome: d, body, top, court, grave: gr, bands, domeTop: A(0, h + .35 + domeR * 2.5, 0), gate: A(0, wallH * .6, C + 1.4), graveA: A(0, 1.1, 0), courtA: A(0, 2, C * .55),
    glow: v => { const k = clamp(v); dm.emissiveIntensity = .1 + .8 * k; gm.emissiveIntensity = .1 + .7 * k; L.intensity = 50 * k; L2.intensity = 35 * k; },
    band: u => bands.forEach(b => b.userData.reveal && b.userData.reveal(clamp(u))),
    grow: u => { const b = easeOut(clamp((u - .12) / .36)), t = easeOut(clamp((u - .4) / .34)), c = easeOut(clamp((u - .7) / .3));
      body.scale.set(1, Math.max(.001, b), 1); top.position.y = h * (b - 1); top.scale.setScalar(Math.max(.001, t)); court.scale.set(1, Math.max(.001, c), 1);
      body.visible = b > .002; top.visible = t > .002; court.visible = c > .002; } };
  g.userData.glow(0); return g;
}
// festiveCourt (ep99, from ep71's page-level homeCourt): an ORIGINAL family courtyard strung for a celebration (a wedding, an Eid, a taklif day): tiled floor, four brick
// arcades with tiled trims and back walls, a rug in the middle, four lantern garlands criss-crossing at ~6 m and four corner lanterns. No figures (add silhouettes in the page).
// userData.light(u) lights the garlands in a wave (0..1), userData.lamps(v) the corner lanterns, userData.update(t) sways them; anchors: centre / rug. Court ±10 m round the origin.
export function festiveCourt({ seed = 99, lamps = 10, floor = '#c8ab84' } = {}) {
  const g = new THREE.Group();
  const fl = tiledFloor({ w: 22, d: 22, base: floor, line: '#8f7656', accent: '#16697a', rep: 9 }); fl.position.y = .02; g.add(fl);
  const ws = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#c6a47c', mortar: '#94744e', repeat: [5, 2] }), roughness: .9 });
  const trim = MAT.tile({ base: '#16697a', line: '#f0e4c8', accent: '#d8a848', repeat: [6, 1] });
  [[0, -10, 0], [-10, 0, Math.PI / 2], [10, 0, -Math.PI / 2], [0, 10, Math.PI]].forEach(([x, z, ry]) => { const a = arcade({ n: 4, w: 5, h: 6.2, aw: 3.4, ah: 4.6, mat: ws, trim }); a.position.set(x, 0, z); a.rotation.y = ry; g.add(a);
    const back = new THREE.Mesh(new THREE.BoxGeometry(20.5, 6.2, .5), ws); back.position.set(x * 1.12, 3.1, z * 1.12); back.rotation.y = ry; g.add(back); });
  const rg = rug({ w: 5.2, d: 4, seed, base: '#5a1a1a', field: '#8a2e24' }); rg.position.set(0, .04, -1.2); g.add(rg);
  const gl = []; [[[-9.6, 6.1, -9.6], [9.6, 6.1, 9.6], 1.6], [[9.6, 6.1, -9.6], [-9.6, 6.1, 9.6], 1.6], [[-9.6, 6.0, 0], [9.6, 6.0, 0], 1.2], [[0, 6.0, -9.6], [0, 6.0, 9.6], 1.2]].forEach(([a, b, sag], i) => {
    const l = lanternGarland({ n: 16, size: .17, seed: seed + i, light: i < 2 }); l.userData.set(a, b, sag); g.add(l); gl.push(l); });
  const lan = []; [[-8.6, -8.6], [8.6, -8.6], [-8.6, 8.6], [8.6, 8.6]].forEach(([x, z], i) => { const l = lantern({ intensity: lamps, dist: 16, size: .38, seed: seed + 20 + i }); l.position.set(x, 4.4, z); g.add(l); lan.push(l); });
  const aC = new THREE.Object3D(); aC.position.set(0, 1.6, 0); g.add(aC); const aR = new THREE.Object3D(); aR.position.set(0, .3, -1.2); g.add(aR);
  g.userData = { gl, lan, anchors: { centre: aC, rug: aR },
    light: u => gl.forEach((l, i) => l.userData.light(clamp(u * 1.15 - i * .05))),
    lamps: v => lan.forEach(l => l.traverse(o => { if (o.isPointLight) o.intensity = lamps * v; })),
    update: t => { gl.forEach(l => l.userData.update(t)); lan.forEach(l => l.userData.update && l.userData.update(t)); } };
  g.userData.light(1); return g;
}
// road (ep100, from ep98's page-level road()): a straight asphalt strip along z with centre dashes and sandy verges. x, z0..z1, width w; origin = world.
// old:true gives an unpaved caravan track instead (packed earth, no dashes, wheel ruts), for roads before modern times.
export function road({ x = 0, z0 = -200, z1 = 900, w = 13, old = false } = {}) {
  const g = new THREE.Group(); const L = z1 - z0;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, L), new THREE.MeshStandardMaterial({ color: old ? '#9c7e58' : '#3a3532', roughness: .95 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .06, (z0 + z1) / 2); g.add(m);
  if (!old) { const dash = new THREE.PlaneGeometry(.25, 4); const n = Math.floor(L / 12); const im = new THREE.InstancedMesh(dash, new THREE.MeshBasicMaterial({ color: '#e8dcc0' }), n); const M4 = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { M4.makeRotationX(-Math.PI / 2); M4.setPosition(x, .08, z0 + i * 12 + 6); im.setMatrixAt(i, M4); } g.add(im); }
  else [-1, 1].forEach(sd => { const rt = new THREE.Mesh(new THREE.PlaneGeometry(.45, L), new THREE.MeshStandardMaterial({ color: '#7a6042', roughness: 1 })); rt.rotation.x = -Math.PI / 2; rt.position.set(x + sd * w * .22, .07, (z0 + z1) / 2); g.add(rt); });
  [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.PlaneGeometry(1.2, L), new THREE.MeshStandardMaterial({ color: '#a8916c', roughness: 1 })); e.rotation.x = -Math.PI / 2; e.position.set(x + sd * (w / 2 + .6), .05, (z0 + z1) / 2); g.add(e); });
  g.userData = { x, z0, z1, w }; return g;
}
// mountainVillage (ep100): an ORIGINAL mountain hamlet (e.g. Kahak near Qom): a broad rocky hill (height y(x, z), peak at the origin, radius r, height h) with a ring of far
// ridges behind, flat-roofed mud-brick houses stepped up its front (+z) slope, small lit windows, and a winding footpath from the plain (z ≈ 1.9 r) up into the houses.
// userData.y(x, z) ground height, pathPt(u) a point on the path (u 0 = plain, 1 = village), lamps(v) lights the windows, anchors {village, top}. Origin = ground under the peak.
export function mountainVillage({ n = 70, r = 80, h = 30, seed = 100, col = '#b08a62', rock = '#8a7458', ridges = true } = {}) {
  const g = new THREE.Group(); const R = rng(seed);
  const y = (x, z) => { const d = Math.hypot(x, z) / r; return h * Math.exp(-d * d * 1.6) + 1.4 * Math.sin(x * .07 + seed) * Math.cos(z * .06) * Math.min(1, d); };
  const S = r * 5, seg = 140, geo = new THREE.PlaneGeometry(S, S, seg, seg).rotateX(-Math.PI / 2); const P = geo.attributes.position; const C = new THREE.Color(), cols = [];
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), yy = y(x, z); P.setY(i, yy); C.set(rock).offsetHSL(0, 0, (yy / h) * .08 - .04 + (R() - .5) * .03); cols.push(C.r, C.g, C.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })));
  if (ridges) for (let i = 0; i < 9; i++) { const a = Math.PI + (i - 4) * .34 + (R() - .5) * .15, d = r * (3.2 + R() * 1.6); const hl = hill({ r: r * (1.3 + R() * .9), h: h * (1.2 + R() * 1.4), seed: seed + 10 + i, color: rock, flat: .05 });
    hl.position.set(Math.sin(a) * d, -1, Math.cos(a) * d); g.add(hl); }
  // houses on the front slope
  const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 1 }); const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, n * 2);
  const winM = new THREE.MeshStandardMaterial({ color: '#2a1a0c', emissive: '#ffb050', emissiveIntensity: 0 }); const wins = new THREE.InstancedMesh(new THREE.PlaneGeometry(.55, .75), winM, n * 2);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), lots = []; let kw = 0, kn = 0;
  for (let i = 0; i < n * 6 && lots.length < n; i++) { const a = (R() - .5) * 1.9, d = r * (.32 + R() * .62), x = Math.sin(a) * d, z = Math.cos(a) * d;
    if (lots.some(l => Math.hypot(x - l[0], z - l[1]) < 7.2)) continue; const sx = 5 + R() * 3, sz = 4.5 + R() * 2.5, hh = 2.8 + R() * 1.2, ry = a + (R() - .5) * .3;
    const y0 = Math.min(y(x - sx / 2, z - sz / 2), y(x + sx / 2, z + sz / 2), y(x, z)) - .4, y1 = Math.max(y(x - sx / 2, z - sz / 2), y(x + sx / 2, z + sz / 2), y(x, z)); lots.push([x, z]);
    Q.setFromEuler(new THREE.Euler(0, ry, 0)); const hb = y1 - y0 + hh; M.compose(new THREE.Vector3(x, y0 + hb / 2, z), Q, new THREE.Vector3(sx, hb, sz)); walls.setMatrixAt(kw, M); walls.setColorAt(kw++, C.set(col).offsetHSL(0, (R() - .5) * .06, (R() - .5) * .08));
    if (R() < .55) { const v = new THREE.Vector3(sx * .3, 0, -sz * .2).applyQuaternion(Q); M.compose(new THREE.Vector3(x + v.x, y1 + hh + .7, z + v.z), Q, new THREE.Vector3(sx * .4, 1.4, sz * .5)); walls.setMatrixAt(kw, M); walls.setColorAt(kw++, C.set(col).offsetHSL(0, 0, -.04)); }
    for (let k = 0; k < 2; k++) { const v = new THREE.Vector3((k - .5) * sx * .45, 0, sz / 2 + .02).applyQuaternion(Q); M.compose(new THREE.Vector3(x + v.x, y1 + hh * .55, z + v.z), Q, new THREE.Vector3(1, 1, 1)); wins.setMatrixAt(kn++, M); } }
  walls.count = kw; wins.count = kn; g.add(walls); g.add(wins);
  // footpath: a winding ribbon from the plain up to the houses
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, z = lerp(r * 1.9, r * .45, u), x = Math.sin(u * 7) * r * .12 * (1 - u * .5); pts.push(new THREE.Vector3(x, y(x, z) + .08, z)); }
  const cv = new THREE.CatmullRomCurve3(pts); const pg = [], up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i <= 160; i++) { const u = i / 160, p = cv.getPoint(u), tg = cv.getTangent(u), sd = new THREE.Vector3().crossVectors(tg, up).normalize().multiplyScalar(.9);
    pg.push(p.x - sd.x, y(p.x - sd.x, p.z - sd.z) + .1, p.z - sd.z, p.x + sd.x, y(p.x + sd.x, p.z + sd.z) + .1, p.z + sd.z); }
  const idx = []; for (let i = 0; i < 160; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const pgeo = new THREE.BufferGeometry(); pgeo.setAttribute('position', new THREE.Float32BufferAttribute(pg, 3)); pgeo.setIndex(idx); pgeo.computeVertexNormals();
  g.add(new THREE.Mesh(pgeo, new THREE.MeshStandardMaterial({ color: '#c9ad82', roughness: 1, side: THREE.DoubleSide })));
  const A = (x, yy, z) => { const o = new THREE.Object3D(); o.position.set(x, yy, z); g.add(o); return o; };
  const vz = r * .55; g.userData = { y, lots, curve: cv, pathPt: u => cv.getPoint(clamp(u)), village: A(0, y(0, vz) + 5, vz), top: A(0, h + 2, 0), anchors: null,
    lamps: v => { winM.emissiveIntensity = 2.2 * clamp(v); } };
  g.userData.anchors = { village: g.userData.village, top: g.userData.top }; g.userData.lamps(0); return g;
}
// shahCheraghShrine (ep102): an ORIGINAL model in the manner of the Shah Cheragh shrine in Shiraz (never traced from a photo): a wide tiled court (C) with two-storey
// brick arcades on three sides and lamp posts; the sanctuary block (w x d, h) with a tiled skirt and script bands; on its +z face a deep portico (talar) of slender
// mirror-clad columns under a flat roof with a tiled frieze, the back wall inlaid with mirror arches; a tall bulbous dome of turquoise kashi tile with a floral accent
// on a tall drum with a lapis script band; two slender tiled minarets flanking the portico; a zarih glow inside the portico door.
// userData.glow(v) lights the portico mirrors, door and court lamps (dusk/night); anchors domeTop / portico / courtA; C, w, d, h, dome.
export function shahCheraghShrine({ w = 26, d = 22, h = 13, domeR = 8.4, C = 60, minH = 44, seed = 102, domeCol = '#2a8fa8' } = {}) {
  const g = new THREE.Group(), gold = MAT.gold(), r = rng(seed);
  const brick = new THREE.MeshStandardMaterial({ map: brickTex({ base: '#d2b48a', mortar: '#a3845c', repeat: [6, 3] }), roughness: .9 });
  const skirt = MAT.tile({ base: '#1b5c8e', line: '#f4ecd6', accent: '#e8c050', repeat: [8, 1] });
  const kash = new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (c, W, H) => { c.fillStyle = domeCol; c.fillRect(0, 0, W, H); const R = rng(seed + 1);
      for (let i = 0; i < 40; i++) { const x = R() * W, y = R() * H, s = 18 + R() * 26; c.strokeStyle = '#f6f0dc'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y + s); c.quadraticCurveTo(x + s, y, x, y - s); c.quadraticCurveTo(x - s, y, x, y + s); c.stroke();
        c.fillStyle = R() < .5 ? '#f2c84e' : '#ffffff'; c.beginPath(); c.arc(x, y, s * .22, 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(12,40,70,.55)'; c.lineWidth = 6; for (let x = 0; x <= W; x += W / 8) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } }, { repeat: [10, 4] }), roughness: .3, metalness: .1 });
  const drumT = MAT.tile({ base: '#15477e', line: '#f2ead2', accent: '#e0b850', repeat: [14, 1] });
  const mm = mirrorMat({ repeat: [1, 6], seed: seed + 2 }); mm.emissiveIntensity = .05;
  const mw = mirrorMat({ repeat: [6, 2], seed: seed + 3 }); mw.emissiveIntensity = .05;
  // court floor + arcades (two storeys) on three sides, open towards +z far side
  const fl = tiledFloor({ w: C * 2, d: C * 2, base: '#d4c4a2', line: '#9c8866', accent: '#1f5a8a', rep: 22 }); fl.position.set(0, .03, C * .4); g.add(fl);
  const zc = C * .4;
  [[0, zc - C, 0, C * 2, 0, -1], [-C, zc, Math.PI / 2, C * 2, -1, 0], [C, zc, -Math.PI / 2, C * 2, 1, 0]].forEach(([x, z, ry, L, ox, oz]) => { const n = Math.round(L / 6.5);
    for (const [yy, hh] of [[0, 7], [7, 6]]) { const a = arcade({ n, w: L / n, h: hh, aw: L / n * .62, ah: hh * .74, mat: brick, trim: skirt }); a.position.set(x, yy, z); a.rotation.y = ry; g.add(a); }
    const back = new THREE.Mesh(new THREE.BoxGeometry(L, 13, .6), brick); back.position.set(x + ox * 2.4, 6.5, z + oz * 2.4); back.rotation.y = ry; g.add(back);
    const rf = new THREE.Mesh(new THREE.BoxGeometry(L, .5, 3.2), brick); rf.position.set(x + ox * 1.2, 13.2, z + oz * 1.2); rf.rotation.y = ry; g.add(rf); });
  // sanctuary block
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brick); body.position.set(0, h / 2, -d / 2); g.add(body);
  const sk = new THREE.Mesh(new THREE.BoxGeometry(w + .14, 1.8, d + .14), skirt); sk.position.set(0, .9, -d / 2); g.add(sk);
  [[0, -d - .08, Math.PI, w], [-w / 2 - .08, -d / 2, -Math.PI / 2, d], [w / 2 + .08, -d / 2, Math.PI / 2, d]].forEach(([x, z, ry, L], i) => { const cb = calligraphyBand({ w: L * .92, h: 1.1, seed: seed + 10 + i }); cb.position.set(x, h - 1, z); cb.rotation.y = ry; g.add(cb); });
  const cor = new THREE.Mesh(new THREE.BoxGeometry(w + .6, .45, d + .6), brick); cor.position.set(0, h + .22, -d / 2); g.add(cor);
  // portico (talar): columns, flat roof, frieze, mirror back wall with arches, glowing door
  const pd = 7.5, ncol = 8, colH = h * .82;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w * .86, .9, pd), brick); roof.position.set(0, colH + .45, pd / 2); g.add(roof);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(w * .86, 1.5, .3), skirt); fr.position.set(0, colH + 1.2, pd + .05); g.add(fr);
  const fcb = calligraphyBand({ w: w * .8, h: 1.0, seed: seed + 20 }); fcb.position.set(0, colH + 1.2, pd + .25); g.add(fcb);
  for (let i = 0; i < ncol; i++) { const x = (i - (ncol - 1) / 2) * (w * .8 / (ncol - 1)); const c = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, colH, 12), mm); c.position.set(x, colH / 2, pd - .6); g.add(c);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.75, .45, .7, 12), gold); cap.position.set(x, colH - .3, pd - .6); g.add(cap); const bs = new THREE.Mesh(new THREE.CylinderGeometry(.65, .75, .6, 12), skirt); bs.position.set(x, .3, pd - .6); g.add(bs); }
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(w * .84, colH), mw); bw.position.set(0, colH / 2, .06); g.add(bw);
  const dm = new THREE.MeshStandardMaterial({ color: '#2a1a08', emissive: '#ffd08a', emissiveIntensity: .15 });
  [-1, 0, 1].forEach(k => { const aw = k ? 3 : 4.2, ah = k ? colH * .55 : colH * .72; const sh = new THREE.Shape(); sh.moveTo(-aw / 2, 0); sh.lineTo(-aw / 2, ah * .62); sh.quadraticCurveTo(-aw / 2, ah * .93, 0, ah); sh.quadraticCurveTo(aw / 2, ah * .93, aw / 2, ah * .62); sh.lineTo(aw / 2, 0); sh.closePath();
    const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 12), k ? mw : dm); m.position.set(k * w * .28, 0, .12); g.add(m);
    const tr = new THREE.Mesh(new THREE.TorusGeometry(aw * .52, .08, 6, 24, Math.PI), gold); tr.position.set(k * w * .28, ah * .7, .14); tr.scale.y = .9; g.add(tr); });
  // dome + drum + band
  const dmG = dome({ r: domeR, h: domeR * 1.9, drumH: domeR * 1.15, onion: 1.2, mat: kash, drumMat: drumT, ribs: 0, windows: 12 }); dmG.position.set(0, h + .45, -d / 2); g.add(dmG);
  const bd = domeBand({ r: domeR * 1.0, h: 1.0, seed, base: '#0b2a5c', glow: .7 }); bd.position.set(0, h + .45 + domeR * .7, -d / 2); bd.userData.reveal(1); g.add(bd);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(domeR * 1.08, domeR * 1.12, 1.2, 40), skirt); neck.position.set(0, h + 1.0, -d / 2); g.add(neck);
  // minarets
  const mt = MAT.tile({ base: '#1d6f8c', line: '#f2ead2', accent: '#e8c050', repeat: [3, 12] });
  [-1, 1].forEach(s => { const m = minaret({ h: minH, r: 1.5, tile: mt, gold, mat: brick, balconies: 1 }); m.position.set(s * (w / 2 + 1.8), 0, pd - 1); g.add(m); });
  // court lamps
  const lm = new THREE.MeshStandardMaterial({ color: '#3a2a10', emissive: '#ffd08a', emissiveIntensity: .2 }); const posts = [];
  for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * 14, z = pd + 10 + Math.floor(i / 5) * 18; const p = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, 4, 8), MAT.dark()); p.position.set(x, 2, z); g.add(p);
    const l = new THREE.Mesh(new THREE.SphereGeometry(.45, 10, 8), lm); l.position.set(x, 4.2, z); g.add(l); posts.push(l); }
  const L1 = new THREE.PointLight('#ffd49a', 0, 40, 1.3); L1.position.set(0, colH * .6, pd * .6); g.add(L1);
  const L2 = new THREE.PointLight('#ffcf8a', 0, 90, 1.2); L2.position.set(0, 6, pd + 22); g.add(L2);
  const A = (x, y, z) => { const o = new THREE.Object3D(); o.position.set(x, y, z); g.add(o); return o; };
  g.userData = { C, w, d, h, domeR, dome: dmG, domeTop: A(0, h + .45 + domeR * 3.2, -d / 2), portico: A(0, colH * .6, pd), courtA: A(0, 2, pd + 20),
    glow: v => { const k = clamp(v); mm.emissiveIntensity = .05 + .55 * k; mw.emissiveIntensity = .05 + .45 * k; dm.emissiveIntensity = .15 + 1.1 * k; lm.emissiveIntensity = .2 + 2.2 * k; L1.intensity = 60 * k; L2.intensity = 50 * k; } };
  g.userData.glow(0); return g;
}
// signetRing (ep102): an ORIGINAL signet ring: a gold band (torus) with a raised bezel holding a flat oval agate stone engraved with abstract pseudo-script (two lines,
// never a real inscription — the words are shown as 2D text in the page). userData.reveal(u) fills the engraving with gold light and adds a glint; origin = ring centre,
// band in the xy plane, stone facing +z... (rotate to taste). r = band radius.
export function signetRing({ r = 1, seed = 102 } = {}) {
  const R = rng(seed), g = new THREE.Group();
  const gm = new THREE.MeshStandardMaterial({ color: '#e0ae52', metalness: 1, roughness: .22, emissive: '#3a2400', emissiveIntensity: .3 });
  const band = new THREE.Mesh(new THREE.TorusGeometry(r, r * .13, 18, 80), gm); g.add(band);
  const bez = new THREE.Mesh(new THREE.CylinderGeometry(r * .62, r * .5, r * .34, 48), gm); bez.rotation.x = Math.PI / 2; bez.scale.set(1.25, 1, 1); bez.position.set(0, r * 1.02, 0); bez.rotation.z = 0; g.add(bez);
  const face = canvasTex(512, 512, (c, W, H) => { const gr = c.createRadialGradient(W * .4, H * .4, 20, W / 2, H / 2, W * .6); gr.addColorStop(0, '#b0402e'); gr.addColorStop(1, '#4a120c'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(255,200,170,${.04 + R() * .06})`; c.lineWidth = 2 + R() * 4; c.beginPath(); c.ellipse(W / 2, H / 2, W * (.1 + R() * .4), H * (.08 + R() * .3), R() * 3, 0, 7); c.stroke(); }
    c.strokeStyle = '#1a0604'; c.lineCap = 'round'; c.lineWidth = 9;
    [H * .4, H * .62].forEach((y, row) => { let x = W * .2; while (x < W * .8) { const w = 24 + R() * 48; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y + (R() - .5) * 26, x + w, y); if (R() < .5) { c.moveTo(x + w * .75, y); c.lineTo(x + w * .75, y - 34 - R() * 20); } if (R() < .3) { c.moveTo(x + w * .3, y + 18); c.arc(x + w * .3, y + 22, 5, 0, 7); } c.stroke(); x += w + 12; } });
    c.lineWidth = 6; c.beginPath(); c.ellipse(W / 2, H / 2, W * .44, H * .4, 0, 0, 7); c.stroke(); });
  const emis = canvasTex(512, 512, (c, W, H) => { c.drawImage(face.image, 0, 0); const dd = c.getImageData(0, 0, W, H), p = dd.data; for (let i = 0; i < p.length; i += 4) { const k = p[i] < 40 ? 1 : 0; p[i] = 255 * k; p[i + 1] = 196 * k; p[i + 2] = 90 * k; } c.putImageData(dd, 0, 0); });
  const sm = new THREE.MeshStandardMaterial({ map: face, roughness: .18, metalness: .1, emissive: '#ffffff', emissiveMap: emis, emissiveIntensity: 0 });
  const st = new THREE.Mesh(new THREE.CircleGeometry(r * .56, 48), sm); st.scale.set(1.25, 1, 1); st.position.set(0, r * 1.02, r * .175); g.add(st);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r * .56, 32, 12, 0, Math.PI * 2, 0, .35), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .05, metalness: 0, transparent: true, opacity: .12 })); dome.rotation.x = Math.PI / 2; dome.scale.set(1.25, 1, .25); dome.position.set(0, r * 1.02, r * .17); g.add(dome);
  const glint = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex('rgba(255,244,210,1)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); glint.scale.set(r * 1.6, r * 1.6, 1); glint.position.set(r * .3, r * 1.2, r * .3); g.add(glint);
  g.userData.reveal = u => { u = clamp(u); sm.emissiveIntensity = 1.3 * u; glint.material.opacity = .85 * u; gm.emissiveIntensity = .3 + .4 * u; };
  g.userData.reveal(0); return g;
}
