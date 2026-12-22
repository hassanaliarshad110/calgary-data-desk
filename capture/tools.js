// Read only: pictures of more public screens of the live site, phone and desktop layout, and the menu's own wording. Submits nothing.
const { chromium } = require('playwright'); const part = process.argv[2], SITE = 'https://calgaryinsight.ca';
(async () => {
  const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(1), ...a);
  const b = await chromium.launch(), ph = part === 'p', PW = ph ? 432 : 1440, PH = ph ? 768 : 810;
  const c = await b.newContext(ph ? { viewport: { width: PW, height: PH }, colorScheme: 'dark', deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' } : { viewport: { width: PW, height: PH }, colorScheme: 'dark', deviceScaleFactor: 2.6667 });
  const p = await c.newPage(), shot = n => p.screenshot({ path: `out/${part}-${n}.jpg`, type: 'jpeg', quality: 90 });
  const tall = async (n, H) => { await p.setViewportSize({ width: PW, height: H }); await p.waitForTimeout(2500); await shot(n + '-tall'); await p.setViewportSize({ width: PW, height: PH }); await p.waitForTimeout(400); };
  await p.goto(SITE + '/', { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(6000);
  if (!ph) log('MENU', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('header a, header button, nav a, nav button, [data-view]')].map(e => [e.dataset.view || e.getAttribute('href') || '', e.textContent.replace(/\s+/g, ' ').trim().slice(0, 90)]))));
  for (const v of ['families', 'help', 'invest', 'capmkt', 'issues', 'citynews', 'fedbudget', 'budget', 'compare', 'infra', 'cameras', 'scientist', 'reports']) { try { await p.goto(`${SITE}/?view=${v}`, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(8000); log(v, p.url(), await p.evaluate(() => [...document.querySelectorAll('h1,h2')].filter(e => e.offsetParent).map(e => e.textContent.trim()).slice(0, 6).join(' | '))); await shot(v); await tall(v, ph ? 2600 : 2000); } catch (e) { log('FAIL', v, String(e).slice(0, 200)); } }
  for (const v of ['visit/explore/', 'visit/mountains/', 'visit/']) { try { await p.goto(`${SITE}/${v}`, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(6000); const n = v.replace(/\/$/, '').replace(/\//g, '_'); await shot(n); await tall(n, 2200); log(v); } catch (e) { log('FAIL', v, String(e).slice(0, 200)); } }
  if (!ph) { try { await p.goto(`${SITE}/?view=elections`, { waitUntil: 'load', timeout: 90000 }); await p.waitForTimeout(7000); await p.getByRole('button', { name: 'Civic Accountability' }).or(p.getByText('Civic Accountability', { exact: true })).first().click({ timeout: 8000 }); await p.waitForTimeout(5000); await shot('promises'); await tall('promises', 2400); } catch (e) { log('FAIL', String(e).slice(0, 200)); } }
  await b.close();
})().catch(e => { console.log('FATAL', String(e).slice(0, 500)); });
