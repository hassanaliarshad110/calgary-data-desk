# Read only preview server: serves the locally built interface; any file it does not have is read once from the
# live site (calgaryinsight.ca) and kept for the rest of the run. Nothing is written to the live site.
import http.server, os, sys, urllib.request, urllib.parse
ROOT = os.path.abspath(sys.argv[1]); PORT = int(sys.argv[2]); LIVE = 'https://calgaryinsight.ca'
CACHE = os.path.abspath(sys.argv[3]); os.makedirs(CACHE, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def do_GET(self):
        path = urllib.parse.urlsplit(self.path).path
        local = os.path.join(ROOT, path.lstrip('/'))
        if path.endswith('/') or os.path.exists(local): return super().do_GET()
        c = os.path.join(CACHE, path.lstrip('/'))
        if not os.path.exists(c):
            try:
                b = urllib.request.urlopen(urllib.request.Request(LIVE + path, headers={'User-Agent': 'calgaryinsight-preview'}), timeout=60).read()
                os.makedirs(os.path.dirname(c), exist_ok=True); open(c, 'wb').write(b)
            except Exception:
                self.send_error(404); return
        self.send_response(200); self.send_header('Content-Type', self.guess_type(c)); self.end_headers()
        with open(c, 'rb') as f: self.wfile.write(f.read())
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
