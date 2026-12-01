import json, os, sys
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
out, shots = sys.argv[1], sys.argv[2]
os.makedirs(shots, exist_ok=True)
LIVE = 'https://calgaryinsight.ca/'
log = []
def route(r):
    u = urlparse(r.request.url)
    if u.netloc == 'calgaryinsight.ca':
        p = u.path.lstrip('/') or 'index.html'
        if p.endswith('/'): p += 'index.html'
        f = os.path.join(out, p)
        if os.path.isfile(f) and not p.startswith('data/'):
            r.fulfill(path=f); return
    r.continue_()
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for name, vp, mob in (('desktop', {'width': 1440, 'height': 1000}, False), ('phone', {'width': 390, 'height': 844}, True)):
        ctx = b.new_context(viewport=vp, is_mobile=mob, has_touch=mob)
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
        pg.on('console', lambda m: errs.append('console ' + m.type + ': ' + m.text) if m.type == 'error' else None)
        pg.goto(LIVE + '?view=elections', wait_until='networkidle', timeout=120000)
        pg.wait_for_timeout(4000)
        pg.screenshot(path=f'{shots}/{name}_0_elections.png')
        pg.click('[data-elsub="battleground"]'); pg.wait_for_timeout(5000)
        pg.screenshot(path=f'{shots}/{name}_1_battleground.png', full_page=True)
        info = pg.evaluate("""() => ({rows: document.querySelectorAll('.bg-table tbody tr').length,
            youth: [...document.querySelectorAll('.bg-table tbody tr td:last-child')].map(t => t.textContent.trim()).slice(0, 12),
            hero: (document.querySelector('.el-cr') || {}).innerText})""")
        pg.click('[data-bgmap="old"]'); pg.wait_for_timeout(1500)
        info['old_youth'] = pg.evaluate("() => [...document.querySelectorAll('.bg-table tbody tr')].slice(0, 8).map(r => r.innerText.replace(/\\s+/g, ' '))")
        pg.screenshot(path=f'{shots}/{name}_2_old.png', full_page=True)
        pg.click('[data-bgreg="All"]'); pg.wait_for_timeout(1000)
        info['all_rows'] = pg.evaluate("() => document.querySelectorAll('.bg-table tbody tr').length")
        pg.click('[data-elsub="analytics"]'); pg.wait_for_timeout(3000)
        pg.screenshot(path=f'{shots}/{name}_3_analytics.png')
        info['errors'] = errs
        log.append({name: info})
        ctx.close()
    b.close()
import requests
for u in ['battleground.json','video/alberta-electoral-map.mp4','video/alberta-electoral-map.jpg','battleground.js','studies/alberta-electoral-map/','studies/alberta-electoral-map/alberta-electoral-map-data-and-scripts.zip','studies/alberta-electoral-map/alberta-electoral-map-study.pdf','studies/alberta-electoral-map/alberta-electoral-map-short-version.pdf']:
    try:
        r = requests.get(LIVE + u, timeout=60, stream=True)
        log.append({'url': u, 'status': r.status_code, 'bytes': r.headers.get('content-length'), 'type': r.headers.get('content-type')})
    except Exception as e:
        log.append({'url': u, 'error': str(e)})
h = requests.get(LIVE, timeout=60).text
log.append({'home_has_battleground_js': 'battleground.js' in h, 'home_has_video_card': 'vid-electoralmap' in h})
sp = requests.get(LIVE + 'studies/alberta-electoral-map/', timeout=60).text
log.append({'study_page_has_zip_link': 'data-and-scripts.zip' in sp, 'study_page_has_video': 'alberta-electoral-map.mp4' in sp})
json.dump(log, open(f'{shots}/result.json', 'w'), indent=1)
print(json.dumps(log, indent=1)[:3000])
