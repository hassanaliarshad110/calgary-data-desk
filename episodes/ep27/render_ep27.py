"""Render Episode 27. preview <scene>:<t> ... | full [scene ids] (frames -> one MP4 per scene, 30 fps). Set PART=i/n to split scenes over parallel workers."""
import sys, os, subprocess, json
from playwright.sync_api import sync_playwright
mode = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
scenes = json.load(open(os.path.join(here, 'timeline.json')))['scenes']
with sync_playwright() as p:
    b = p.chromium.launch(); WIDE = os.environ.get('WIDE') == '1'; FN = 'drawFrameW' if WIDE else 'drawFrame'; PRE = 'ep27w_' if WIDE else 'ep27_'
    pg = b.new_page(viewport={'width': 1920, 'height': 1080} if WIDE else {'width': 1080, 'height': 1920}, device_scale_factor=1); pg.on('pageerror', lambda e: print('PAGEERR', e, flush=True)); pg.on('console', lambda m: m.type == 'error' and print('CONSOLE', m.text, flush=True))
    import threading, functools, http.server, socketserver
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    root = os.path.dirname(os.path.dirname(here))
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=root)); srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/episodes/ep27/ep27.html'); pg.wait_for_function('document.getElementById("sk").contentWindow.SK_READY === true', timeout=60000); pg.wait_for_timeout(500)
    pg.evaluate("Promise.all([document.fonts.load('800 50px Baloo2'), document.fonts.load('50px Bangers')])"); pg.wait_for_timeout(300)
    if mode == 'preview':
        os.makedirs('prev', exist_ok=True)
        for spec in sys.argv[2:]:
            sid, t = spec.split(':'); pg.evaluate(f"{FN}('{sid}', {t})")
            pg.screenshot(path=f'prev/{"w_" if WIDE else ""}{sid}_{t}.jpg', type='jpeg', quality=85)
    elif mode == 'cast':
        pg.evaluate("drawCast()"); pg.screenshot(path='ep27_cast.jpg', type='jpeg', quality=90)
    else:
        # frame-interleaved: worker i of n renders global frames g with g % n == i (skips frames already on disk); 'encode' only builds the MP4s
        only = sys.argv[2:] or [s['id'] for s in scenes]
        part = os.environ.get('PART'); pi, pn = (int(part.split('/')[0]), int(part.split('/')[1])) if part else (0, 1)
        gi = 0
        for s in scenes:
            n = round(s['dur'] * 30); d = f'{"framesw" if WIDE else "frames"}/{s["id"]}'; os.makedirs(d, exist_ok=True)
            if s['id'] in only and mode == 'full':
                for i in range(n):
                    if (gi + i) % pn == pi and not os.path.exists(f'{d}/f_{i:05d}.jpg'):
                        pg.evaluate(f"{FN}('{s['id']}', {i/30})")
                        pg.screenshot(path=f'{d}/f_{i:05d}.tmp.jpg', type='jpeg', quality=92); os.replace(f'{d}/f_{i:05d}.tmp.jpg', f'{d}/f_{i:05d}.jpg')
                print('frames', s['id'], flush=True)
            gi += n
            if mode == 'encode' and s['id'] in only:
                tmp = f'{PRE}{s["id"]}.tmp.mp4'
                r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'{d}/f_%05d.jpg', '-frames:v', str(n), '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', tmp])
                if r.returncode == 0: os.replace(tmp, f'{PRE}{s["id"]}.mp4'); print('ok', s['id'], n, flush=True)
    b.close()
