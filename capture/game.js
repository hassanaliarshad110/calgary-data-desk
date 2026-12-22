// Records the public game in a browser, frame by frame on a virtual clock so the picture is smooth.
const { chromium } = require('playwright'); const fs = require('fs'); const { execFileSync } = require('child_process');
const [,, id, mode] = process.argv;           // mode: stills | clip
const SH = require('./shots.js')[id]; const FPS = 30;
(async () => {
  const T0 = Date.now(), log = (...a) => console.log(id, ((Date.now() - T0) / 1000).toFixed(1), ...a);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    try { localStorage.setItem('yyc-settings', JSON.stringify({ v: 2, q: 'high', radius: 3, shadows: true, glow: true })); localStorage.setItem('yyc-char', 'jean'); localStorage.setItem('yyc-mp-name', 'Neighbour'); localStorage.setItem('yyc-halloween', '0'); } catch (e) { }
    window.WebSocket = class { constructor() { setTimeout(() => this.onclose && this.onclose({}), 50); } send() { } close() { } addEventListener() { } };
    const rAF = window.requestAnimationFrame.bind(window), pn = performance.now.bind(performance);
    let q = [], manual = false, vt = 0;
    performance.now = () => manual ? vt : pn();
    window.requestAnimationFrame = f => { if (manual) { q.push(f); return q.length; } return rAF(() => setTimeout(() => rAF(t => f(performance.now())), 400)); };   // slow pace while loading
    window.__manual = () => { vt = pn(); manual = true; };
    window.__step = (dt) => new Promise(res => rAF(() => { vt += dt * 1000; const l = q; q = []; for (const f of l) try { f(vt); } catch (e) { console.warn(String(e)); } res(l.length); }));
  });
  const p = await ctx.newPage(); p.setDefaultTimeout(180000); p.on('pageerror', e => log('ERR', String(e).slice(0, 160)));
  await p.goto('https://hassanaliarshad110.github.io/yyc-story/city-stories/', { waitUntil: 'load' });
  await p.waitForFunction(() => !document.querySelector('#btn-free').disabled, null, { timeout: 400000, polling: 1000 }); log('booted');
  await p.evaluate(() => window.__manual());
  const step = (n, dt = 1 / FPS) => p.evaluate(async ([n, dt]) => { for (let i = 0; i < n; i++) await window.__step(dt); }, [n, dt]);
  const shot = (f, q = 92) => p.screenshot({ path: f, type: 'jpeg', quality: q });
  await step(3);
  if (!SH.dom) {
    await p.evaluate(mode => document.querySelector(mode === 'story' ? '#btn-story' : '#btn-free').click(), SH.start || 'free'); await step(2);
    await p.evaluate(() => { const s = document.createElement('style'); s.textContent = '#toast{display:none!important}'; document.head.appendChild(s); });
  }
  await p.evaluate(SH.init); await step(4); log('init');
  for (let i = 0; i < (SH.settle || 13); i++) { await step(3, SH.settleDt || 0.02); await p.waitForTimeout(1200); if (i % 6 === 5) log('queue', await p.evaluate(() => window.game && game.tiles ? game.tiles.queue.length : -1)); }
  if (SH.nohud) await p.evaluate(() => { document.querySelector('#hud').style.visibility = 'hidden'; });
  if (SH.ready) { await p.evaluate(SH.ready); await step(2); }
  SH.dur = 1.7; const N = Math.round(SH.dur * FPS), run = `(${SH.frame ? SH.frame.toString() : '() => {}'})`;
  const D = 'frames-' + id; fs.mkdirSync(D, { recursive: true }); const stills = [0, Math.floor(N / 2), N - 1]; let t1 = Date.now();
  if (mode === 'stills') { for (const t of [0, 0.5, 1]) { await p.evaluate(`${run}(${t * SH.dur}, ${t})`); await step(t ? 12 : 3); await shot(`out/gs-${id}-${t * 10}.jpg`, 80); } log('ms per frame', await p.evaluate(async () => { const a = Date.now(); for (let i = 0; i < 5; i++) await window.__step(1 / 30); return (Date.now() - a) / 5; })); }
  else {
    for (let i = 0; i < N; i++) { await p.evaluate(`${run}(${i / FPS}, ${i / Math.max(1, N - 1)})`); await step(1); await shot(`${D}/${String(i).padStart(4, '0')}.jpg`, 95); if (i % 20 === 0) log('frame', i, '/', N); }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${D}/%04d.jpg`, '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', `out/g-${id}.mp4`]);
  }
  log('done'); await b.close();
})().catch(e => { console.log('FATAL', String(e).slice(0, 600)); process.exit(1); });
