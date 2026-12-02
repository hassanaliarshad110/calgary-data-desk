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
    for name, vp, mob in (('desktop', {'width': 1440, 'height': 1000}, False), ('phone', {'width': 360, 'height': 780}, True)):
        ctx = b.new_context(viewport=vp, is_mobile=mob, has_touch=mob, device_scale_factor=2 if mob else 1)
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
        pg.on('console', lambda m: errs.append('console ' + m.type + ': ' + m.text) if m.type == 'error' else None)
        pg.goto(LIVE + '?view=elections', wait_until='networkidle', timeout=120000)
        pg.wait_for_timeout(4000)
        pg.click('[data-elsub="battleground"]'); pg.wait_for_timeout(6000)
        info = {'battle': bool(pg.query_selector('#bg-battle')), 'paths': pg.evaluate("document.querySelectorAll('#bgb-svg .bgm-d').length")}
        el = pg.query_selector('#bg-battle')
        if el:
            for i, sel in enumerate(['#bg-battle', '.bgb-map', '.bgb-seat', '.bgb-race', '.bgb-swing', '.bgb-front', '.bgb-next']):
                pg.evaluate(f"document.querySelector('{sel}').scrollIntoView({{block:'start'}})"); pg.wait_for_timeout(400)
                pg.screenshot(path=f'{shots}/{name}_v{i}.png')
            info['gov0'] = pg.inner_text('#bgb-gov')
            info['fills'] = pg.evaluate("[...new Set([...document.querySelectorAll('#bgb-svg .bgm-d')].map(p=>p.style.fill))]")
            pg.evaluate("const r=document.querySelector('#bgb-range'); r.value=3.9; r.dispatchEvent(new Event('input'))"); pg.wait_for_timeout(800)
            info['gov39'] = pg.inner_text('#bgb-gov'); info['hatched'] = pg.evaluate("[...document.querySelectorAll('.bgm-h')].filter(h=>h.getAttribute('display')!=='none').length")
            pg.evaluate("document.querySelector('#bgb-map').scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.screenshot(path=f'{shots}/{name}_m1.png'); info['cmp39'] = pg.inner_text('.bgb-cmp tbody')
            el.screenshot(path=f'{shots}/{name}_2_swing.png')
            pg.click('[data-bgzoom="edmonton"]'); pg.wait_for_timeout(1000)
            bb = pg.query_selector('#bgb-map').bounding_box()
            pg.mouse.click(bb['x'] + bb['width'] * 0.5, bb['y'] + bb['height'] * 0.5); pg.wait_for_timeout(600)
            info['picked'] = pg.inner_text('.bgb-seat-h b'); info['strategy'] = pg.inner_text('#bg-strategy h2')
            pg.query_selector('.bgb-grid').screenshot(path=f'{shots}/{name}_3_edmonton.png')
            for k in ('old', 'commission'):
                pg.click(f'[data-bgmap="{k}"]'); pg.wait_for_timeout(1500)
                info['paths_' + k] = pg.evaluate("document.querySelectorAll('#bgb-svg .bgm-d').length")
                info['gov_' + k] = pg.inner_text('#bgb-gov')
                pg.query_selector('#bg-battle').screenshot(path=f'{shots}/{name}_4_{k}.png')
            pg.click('[data-bgzoom="alberta"]'); pg.wait_for_timeout(1000)
            pg.evaluate("document.querySelector('#bgb-map').scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.screenshot(path=f'{shots}/{name}_m2.png')
            pg.click('[data-bgzoom="seats"]'); pg.wait_for_timeout(1000)
            pg.evaluate("document.querySelector('#bgb-map').scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.screenshot(path=f'{shots}/{name}_m3.png')
            info['hexes'] = pg.evaluate("document.querySelectorAll('#bgb-svg .bgm-x').length")
            pg.click('[data-bgzoom="calgary"]'); pg.wait_for_timeout(1000)
            pg.click('[data-bgrun="-1"]'); pg.wait_for_timeout(2500); info['run'] = pg.inner_text('#bgb-out')
            pg.click('[data-bgrun="0"]'); pg.wait_for_timeout(500)
            pg.screenshot(path=f'{shots}/{name}_5_page.png', full_page=True)
        info['overflow'] = pg.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1")
        info['errors'] = errs
        log.append({name: info})
        ctx.close()
    b.close()
json.dump(log, open(f'{shots}/result.json', 'w'), indent=1)
print(json.dumps(log, indent=1)[:4000])
