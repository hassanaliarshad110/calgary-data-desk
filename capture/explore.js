const { chromium } = require('playwright');
const part = process.argv[2], SITE = 'https://calgaryinsight.ca';
const V = { 'site-a': ['dashboard','compare','issues','growth','families','infra','safety','livemap','cameras','game','help','budget','budget-intelligence'],
  'site-b': ['fedbudget','invest','capmkt','elections','citynews','visit','ask','scientist','connect','videos','news','methods','sources'] };
const PAGES = ['studies/','studies/alberta-electoral-map/','studies/growth-or-spending/','studies/what-calgarians-pay/','studies/what-calgarians-pay/calculator.html','studies/calgary-police/','studies/calgary-police/calculator.html','studies/calgary-sewers/','studies/who-calgarys-311-hears/','communities/','communities/inglewood/','communities/bowness/','wards/','wards/7/','about/','visit/explore/','visit/downtown/','visit/river/','visit/mountains/','visit/stampede/','tourism-intelligence/'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const T0 = Date.now(), log = (...a) => console.log(((Date.now()-T0)/1000).toFixed(1), ...a);
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, colorScheme: 'dark', deviceScaleFactor: 1 });
  const p = await ctx.newPage(); p.on('pageerror', e => log('ERR', String(e).slice(0,200)));
  const shot = (n, o={}) => p.screenshot({ path: `out/${n}.jpg`, type: 'jpeg', quality: 80, ...o });
  if (part.startsWith('site')) for (const v of V[part]) { try {
      await p.setViewportSize({ width: 1920, height: 1080 });
      await p.goto(`${SITE}/?view=${v}`, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(6000);
      await shot('v-' + v);
      const info = await p.evaluate(() => { const s = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(e).overflowY)).map(e => (e.id||e.className||e.tagName)+':'+e.scrollHeight).slice(0,5);
        const vis = e => e.offsetParent !== null; return { s, tabs: [...document.querySelectorAll('[role=tab],[role=radio],[data-sec]')].filter(vis).map(e => e.textContent.trim().slice(0,40)).slice(0,60), h: [...document.querySelectorAll('h1,h2')].filter(vis).map(e=>e.textContent.trim().slice(0,70)).slice(0,40) }; });
      log(v, JSON.stringify(info));
      const H = Math.min(6000, Math.max(1080, ...info.s.map(x => +x.split(':').pop())));
      if (H > 1100) { await p.setViewportSize({ width: 1920, height: H }); await p.waitForTimeout(1500); await shot('t-' + v, { quality: 60 }); }
      if (v === 'elections') { await p.setViewportSize({ width: 1920, height: 1080 });
        const tabs = await p.$$('[role=tab]'); let i = 0; for (const t of tabs) { if (!(await t.isVisible().catch(()=>false))) continue; const n = (await t.textContent()).trim(); try { await t.click({ timeout: 4000 }); await p.waitForTimeout(3500); await shot('e-' + String(i++).padStart(2,'0')); log('eltab', i-1, n); } catch (e) { log('tabfail', n, String(e).slice(0,100)); } } }
    } catch (e) { log('FAIL', v, String(e).slice(0, 200)); } }
  if (part === 'pages') for (const u of PAGES) { try { const r = await p.goto(`${SITE}/${u}`, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(2500);
      const n = 'p-' + u.replace(/\/$/, '').replace(/[\/.]/g, '_'); const H = await p.evaluate(() => document.documentElement.scrollHeight); log(u, r.status(), H);
      await shot(n); await shot(n + '-full', { quality: 50, clip: { x: 0, y: 0, width: 1920, height: Math.min(H, 7000) }, fullPage: true }); } catch (e) { log('FAIL', u, String(e).slice(0, 200)); } }
  if (part === 'game') {
    await p.goto('https://hassanaliarshad110.github.io/yyc-story/city-stories/', { waitUntil: 'load' });
    await p.waitForTimeout(4000); await shot('g-intro');
    await p.waitForFunction(() => !document.querySelector('#btn-free').disabled, null, { timeout: 240000 }).catch(e => log('noboot')); log('booted');
    await p.click('#btn-start').catch(e => log(String(e).slice(0,100))); await p.waitForTimeout(1500); await shot('g-presents'); await p.waitForTimeout(5000); await shot('g-title');
    await p.click('#btn-tap', { timeout: 8000 }).catch(e => log(String(e).slice(0,100))); await p.waitForTimeout(2500); await shot('g-lang');
    await p.evaluate(() => { const l = document.querySelector('.langs button'); if (l) l.click(); }); await p.waitForTimeout(2500); await shot('g-who');
    await p.evaluate(() => document.querySelector('#btn-free').click()); await p.waitForTimeout(3000);
    const S = [['peace', -1463, 962, 13, [-1560,28,-900],[-1400,8,-1020]], ['bow', -267, 282, 17, [-900,140,300],[-250,90,-100]], ['tower', -352,-112, 20, [-900,120,500],[-352,90,60]], ['sadd', 385,-900, 21.5, [700,60,1300],[330,15,800]], ['cityhall', 104, 16, 10, [40,25,140],[110,14,-10]], ['skyline', -400, 900, 21, [-700,90,-1700],[-250,70,0]], ['princes', -862,1062, 9, [-1100,60,-1400],[-500,60,-200]]];
    for (const [n,x,y,clk,c,t] of S) { await p.evaluate(([x,y,clk,c,t]) => { game.clock = clk; game.teleport(x, y); game.cineCam = { p: c, t, snap: true }; }, [x,y,clk,c,t]);
      await p.waitForTimeout(25000); const a = await p.evaluate(async () => { let n = 0, go = true; const f = () => { n++; if (go) requestAnimationFrame(f); }; f(); const t = performance.now(); await new Promise(r => setTimeout(r, 4000)); go = false; return (n / (performance.now() - t) * 1000).toFixed(2) + ' fps, queue ' + game.tiles.queue.length; }); log(n, a); await shot('g-' + n);
      await p.evaluate(() => { game.cineCam = null; game.camSnap(); }); await p.waitForTimeout(3000); await shot('g-' + n + '-play'); }
  }
  await b.close();
})();
