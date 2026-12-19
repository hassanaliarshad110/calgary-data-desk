#!/usr/bin/env python3
"""Film renderer worker: python3 frender.py index.html <scene ids...>  -> scene_<id>.mp4 (30 fps, x264 crf 18).
Same output as render/render.py 'full', but frames are read straight from the canvas (toDataURL) and piped into ffmpeg,
which is quicker than a screenshot + JPEG file per frame for a ten-minute film."""
import sys, os, json, subprocess, time, base64, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
page_path = os.path.abspath(sys.argv[1]); ids = sys.argv[2:]
W, H, FPS = int(os.environ.get('W', 1920)), int(os.environ.get('H', 1080)), 30
OUT = os.path.dirname(page_path); Q = int(os.environ.get('JPEG_Q', 90)) / 100
ROOT = page_path
while ROOT != '/' and not os.path.isdir(os.path.join(ROOT, 'engine')): ROOT = os.path.dirname(ROOT)
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); srv.daemon_threads = True
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/' + os.path.relpath(page_path, ROOT)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
    pg.on('pageerror', lambda e: print('[pageerror]', e, flush=True))
    pg.goto(URL); pg.wait_for_function('window.STUDIO_READY === true && window.PAGE_READY === true', timeout=120000); pg.evaluate("document.fonts.ready.then(()=>1)"); pg.wait_for_timeout(200)
    scenes = {s['id']: s for s in pg.evaluate('SCENES')}
    for sid in ids:
        s = scenes[sid]; t0 = time.time(); n = round(s['dur'] * FPS); tmp = os.path.join(OUT, f'scene_{sid}.tmp.mp4')
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
        for i in range(n):
            d = pg.evaluate(f"(()=>{{ drawFrame('{sid}', {i / FPS}); return document.getElementById('stage').toDataURL('image/jpeg', {Q}).slice(23); }})()")
            ff.stdin.write(base64.b64decode(d))
        ff.stdin.close()
        if ff.wait() == 0: os.replace(tmp, os.path.join(OUT, f'scene_{sid}.mp4')); print(f'ok {sid} frames={n} secs={time.time() - t0:.1f} fps={n / (time.time() - t0):.1f}', flush=True)
        else: print('FAILED', sid, flush=True); sys.exit(1)
    b.close()
