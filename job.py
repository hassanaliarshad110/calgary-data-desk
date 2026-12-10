# Plain fetch job: downloads the public files listed in payload.json and pushes them, zipped, to "<branch>-out".
import json, os, re, sys, subprocess, hashlib, zipfile, urllib.parse, html, math
REPO = os.environ["REPO"]; TOK = os.environ["GH_TOKEN"]; BR = open("trigger.txt").read().split()[0]
URL = f"https://x-access-token:{TOK}@github.com/{REPO}"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
def sh(cmd, **kw): return subprocess.run(cmd, capture_output=True, text=True, **kw)
P = json.load(open("payload.json"))
if sys.argv[1] == "pack":
    os.makedirs("/tmp/o", exist_ok=True); z = "/tmp/assets.zip"; zf = zipfile.ZipFile(z, "w", zipfile.ZIP_STORED)
    for d, _, fs in os.walk("out/assets"):
        for f in sorted(fs): zf.write(os.path.join(d, f), os.path.relpath(os.path.join(d, f), "out/assets"))
    zf.close(); n = 0
    with open(z, "rb") as f:
        while True:
            c = f.read(40 << 20)
            if not c: break
            open(f"/tmp/o/assets.zip.{n:03d}", "wb").write(c); n += 1
    for c in (["init", "-q", "-b", BR + "-out"], ["config", "user.name", "github-actions[bot]"], ["config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"],
              ["add", "-A"], ["commit", "-q", "-m", "Temporary fetch output"], ["push", "-q", "-f", URL, BR + "-out"]):
        r = sh(["git", *c], cwd="/tmp/o"); print("git", c[0], r.returncode, flush=True)
    print("packed", os.path.getsize(z), "parts", n, flush=True); sys.exit(0)

os.makedirs("out/assets", exist_ok=True)
man = []; cnt = dict(ok=0, bad=0)
def fetch(url, dest, maxbytes=1_500_000_000, extra=None, maxtime=180, headers=()):
    os.makedirs(os.path.dirname(dest) or ".", exist_ok=True)
    hs = sum((["-H", h] for h in headers), [])
    r = sh(["curl", "-sS", "-L", "--connect-timeout", "20", "--max-time", str(maxtime), "--retry", "1", "--retry-delay", "2", "-A", UA, *hs, "--max-filesize", str(maxbytes),
            "-o", dest, "-w", "%{http_code} %{content_type}", url])
    code = (r.stdout or "000").split(" ")[0]; ctype = " ".join((r.stdout or "").split(" ")[1:])
    ok = code.startswith("2") and os.path.exists(dest) and os.path.getsize(dest) > 0
    size = os.path.getsize(dest) if os.path.exists(dest) else 0
    if not ok and os.path.exists(dest): os.remove(dest)
    e = dict(name=os.path.relpath(dest, "out/assets"), url=url, http=code, ctype=ctype, bytes=size, ok=ok)
    if extra: e.update(extra)
    man.append(e); cnt["ok" if ok else "bad"] += 1; return ok
def page(url):
    r = sh(["curl", "-sS", "-L", "--connect-timeout", "20", "--max-time", "90", "--retry", "1", "-A", UA, url]); return r.stdout or ""
def step(name, fn):
    try: fn()
    except Exception as ex: man.append(dict(name=name, error=repr(ex)[:300], ok=False)); cnt["bad"] += 1
    json.dump(man, open("out/assets/manifest.json", "w"), indent=0)
    print("step", name, cnt, flush=True)

def do_get():
    for g in P.get("get", []):
        for u in ([g["url"]] if "url" in g else g["urls"]):
            if fetch(u, "out/assets/" + g["name"], maxtime=g.get("maxtime", 180), headers=g.get("headers", ())): break
IMG = re.compile(r'''(?:src|href|content|data-src|srcset|data-srcset)\s*=\s*["']([^"']+?\.(?:jpe?g|png|gif|webp)(?:\?[^"' ]*)?)''', re.I)
def do_scrape():
    for s in P.get("scrape", []):
        h = page(s["url"]); found = []
        for m in IMG.finditer(h):
            u = html.unescape(m.group(1)).split(" ")[0]; u = urllib.parse.urljoin(s["url"], u)
            if s["pattern"] in u and u not in found: found.append(u)
        for i, u in enumerate(found[: s.get("max", 40)]):
            base = re.sub(r"[^A-Za-z0-9._-]", "_", urllib.parse.urlparse(u).path.split("/")[-1])[-60:]
            fetch(u, f"out/assets/{s['prefix']}/{i:02d}_{base}")
        if s.get("text"):
            t = re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(script|style).*?</\1>", " ", h)); t = re.sub(r"\s+", " ", html.unescape(t))
            os.makedirs("out/assets/" + s["prefix"], exist_ok=True); open(f"out/assets/{s['prefix']}/page.txt", "w").write(t[:300000])
        man.append(dict(name=s["prefix"] + "/", url=s["url"], page_bytes=len(h), found=len(found), ok=bool(found)))
def do_pix():
    for o in P.get("pix", []):
        h = page(o["url"]); os.makedirs("out/assets/pix", exist_ok=True); open(f"out/assets/pix/{o['name']}.html", "w").write(h[:600000])
        ms = re.findall(r'https://cdn\.pixabay\.com/(?:download/)?audio/[^"\'\\ <>]+?\.mp3[^"\'\\ <>]*', h)
        man.append(dict(name="pix/" + o["name"], url=o["url"], page_bytes=len(h), found=len(ms), ok=bool(ms)))
        if ms and o.get("dl", True): fetch(html.unescape(ms[0]), f"out/assets/pix/{o['name']}.mp3", headers=("Referer: https://pixabay.com/",))
def do_og():
    for o in P.get("og", []):
        h = page(o["url"]); m = re.search(r'''<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)''', h) or re.search(r'''content=["']([^"']+)["'][^>]+property=["']og:image''', h)
        if m: fetch(html.unescape(m.group(1)), f"out/assets/{o['prefix']}.jpg")
        else: man.append(dict(name=o["prefix"], url=o["url"], http="no-og", page_bytes=len(h), ok=False))
def do_pdf():
    import fitz
    for p in P.get("pdf", []):
        dest = f"out/assets/{p['name']}.pdf"; got = False
        for u in ([p["url"]] if "url" in p else p["urls"]):
            if fetch(u, dest, maxtime=p.get("maxtime", 240), headers=p.get("headers", ())) and open(dest, "rb").read(5) == b"%PDF-": got = True; break
            if os.path.exists(dest): os.remove(dest)
        if not got: continue
        doc = fitz.open(dest); pages = []
        if p.get("find"):
            hits = {}
            for i in range(len(doc)):
                t = doc[i].get_text()
                if any(w in t for w in p["find"]): pages.append(i + 1); hits[i + 1] = t
            pages = pages[: p.get("maxpages", 6)]
            open(f"out/assets/{p['name']}_hits.txt", "w").write("\n".join(f"=== page {i} ===\n{hits[i]}" for i in pages))
        else: pages = [i for i in p.get("pages", [1]) if i <= len(doc)]
        for i in pages: doc[i - 1].get_pixmap(dpi=p.get("dpi", 200)).save(f"out/assets/{p['name']}_p{i}.png")
        man.append(dict(name=p["name"], pages=pages, npages=len(doc), ok=True))
        if not p.get("keep"): os.remove(dest)
def do_ia():
    for a in P.get("ia", []):
        try: files = [f["name"] for f in json.loads(page(f"https://archive.org/metadata/{a['id']}")).get("files", [])]
        except Exception: files = []
        xmls = [f for f in files if f.endswith("_djvu.xml")]; leafs = []; note = ""
        if xmls:
            x = f"/tmp/{a['id']}.xml"; sh(["curl", "-sS", "-L", "--connect-timeout", "20", "--max-time", "400", "-A", UA, "-o", x, f"https://archive.org/download/{a['id']}/{urllib.parse.quote(xmls[0])}"])
            if os.path.exists(x):
                objs = re.split(r"<OBJECT ", open(x, errors="ignore").read())[1:]
                for words in a["words"]:
                    leafs = [i for i, o in enumerate(objs) if all(w in o for w in words)]
                    if leafs: note = " ".join(words); break
        man.append(dict(name="ia/" + a["id"], files=len(files), xml=bool(xmls), leafs=leafs, matched=note, ok=bool(files)))
        for i in ([0] + leafs[:3]):
            fetch(f"https://archive.org/download/{a['id']}/page/n{i}_w2400.jpg", f"out/assets/ia/{a['id']}_n{i}.jpg", maxtime=240)
def do_overpass():
    for o in P.get("overpass", []):
        dest = "out/assets/" + o["name"]; os.makedirs(os.path.dirname(dest), exist_ok=True)
        for ep in ("https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"):
            r = sh(["curl", "-sS", "--connect-timeout", "20", "--max-time", "200", "-A", "archive-fetch/1.0 (research script)", "-o", dest, "-w", "%{http_code}", "--data-urlencode", "data=" + o["q"], ep])
            ok = r.stdout.startswith("2") and os.path.exists(dest) and os.path.getsize(dest) > 2000 and open(dest, "rb").read(1) == b"{"
            man.append(dict(name=o["name"], url=ep, http=r.stdout, bytes=os.path.getsize(dest) if os.path.exists(dest) else 0, ok=ok)); cnt["ok" if ok else "bad"] += 1
            if ok: break
            if os.path.exists(dest): os.remove(dest)
def do_commons():
    import time; t_end = time.time() + P.get("commons_budget", 300); CUA = "archive-fetch/1.0 (research script)"
    for c in P.get("commons", []):
        if time.time() > t_end: man.append(dict(name="commons/" + c["prefix"], error="time budget used up", ok=False)); continue
        q = urllib.parse.urlencode(dict(action="query", format="json", generator="search", gsrnamespace=6, gsrlimit=c.get("max", 5), gsrsearch=c["q"],
                                        prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=c.get("width", 1600)))
        r = sh(["curl", "-sS", "--connect-timeout", "15", "--max-time", "40", "-A", CUA, "https://commons.wikimedia.org/w/api.php?" + q])
        try: pages = json.loads(r.stdout).get("query", {}).get("pages", {})
        except Exception: pages = {}
        for k, pg in sorted(pages.items(), key=lambda kv: kv[1].get("index", 0)):
            ii = (pg.get("imageinfo") or [{}])[0]; mime = ii.get("mime", "")
            if not mime.startswith("image/") or mime in ("image/svg+xml", "image/gif") or time.time() > t_end: continue
            em = {k2: re.sub(r"<[^>]+>", "", str(v.get("value", "")))[:300] for k2, v in (ii.get("extmetadata") or {}).items()
                  if k2 in ("LicenseShortName", "Artist", "Credit", "DateTimeOriginal", "ImageDescription", "UsageTerms", "AttributionRequired")}
            u = ii.get("thumburl") or ii.get("url"); ext = ".png" if u.lower().endswith(".png") else ".jpg"; dest = f"out/assets/commons/{c['prefix']}_{pg.get('index', 0):02d}{ext}"
            os.makedirs("out/assets/commons", exist_ok=True)
            r2 = sh(["curl", "-sS", "-L", "--connect-timeout", "15", "--max-time", "45", "-A", CUA, "-o", dest, "-w", "%{http_code}", u])
            ok = r2.stdout.startswith("2") and os.path.exists(dest) and os.path.getsize(dest) > 1000
            if not ok and os.path.exists(dest): os.remove(dest)
            man.append(dict(name=os.path.relpath(dest, "out/assets"), url=u, http=r2.stdout, ok=ok, title=pg.get("title"), descurl=ii.get("descriptionurl"), meta=em, w=ii.get("width"), h=ii.get("height"))); cnt["ok" if ok else "bad"] += 1
            time.sleep(1.0)
def do_tiles():
    from PIL import Image
    for t in P.get("tiles", []):
        z = t["z"]; n = 2 ** z
        def xy(lon, lat): return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
        x0, y0 = xy(t["w"], t["n"]); x1, y1 = xy(t["e"], t["s"]); X0, X1, Y0, Y1 = int(x0), int(x1), int(y0), int(y1)
        mos = Image.new("RGB", ((X1 - X0 + 1) * 256, (Y1 - Y0 + 1) * 256)); miss = 0
        for y in range(Y0, Y1 + 1):
            for x in range(X0, X1 + 1):
                f = "/tmp/tile.png"
                r = sh(["curl", "-sS", "-L", "--connect-timeout", "15", "--max-time", "40", "--retry", "2", "-o", f, "-w", "%{http_code}", t.get("url", "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png").format(z=z, x=x % n, y=y)])
                try: mos.paste(Image.open(f).convert("RGB"), ((x - X0) * 256, (y - Y0) * 256))
                except Exception: miss += 1
        os.makedirs("out/assets/tiles", exist_ok=True); out = f"out/assets/tiles/{t['name']}.png"; mos.save(out)
        man.append(dict(name=f"tiles/{t['name']}.png", z=z, x0=X0, x1=X1, y0=Y0, y1=Y1, missing=miss, ok=miss == 0, bytes=os.path.getsize(out))); cnt["ok" if miss == 0 else "bad"] += 1
def do_video():
    import imageio_ffmpeg; FF = imageio_ffmpeg.get_ffmpeg_exe()
    for v in P.get("video", []):
        src = "/tmp/" + os.path.basename(v["name"]); os.makedirs(os.path.dirname("out/assets/" + v["name"]), exist_ok=True)
        r = sh(["curl", "-sS", "-L", "--connect-timeout", "30", "--max-time", "900", "--retry", "1", "-A", UA, "-o", src, "-w", "%{http_code}", v["url"]])
        ok = r.stdout.startswith("2") and os.path.exists(src) and os.path.getsize(src) > 10000
        base = "out/assets/" + v["name"]; e = dict(name=v["name"], url=v["url"], http=r.stdout, bytes=os.path.getsize(src) if os.path.exists(src) else 0, ok=ok)
        man.append(e); cnt["ok" if ok else "bad"] += 1
        if not ok: continue
        info = sh([FF, "-hide_banner", "-i", src]).stderr; e["probe"] = [l.strip() for l in info.splitlines() if "Duration" in l or "Stream" in l][:4]
        if v.get("sheet"):
            sh([FF, "-y", "-loglevel", "error", "-i", src, "-vf", f"fps=1/{v['sheet']},scale=320:-2,tile=8x6", "-q:v", "5", base + "_sheet_%02d.jpg"])
        if v.get("proxy"):
            sh([FF, "-y", "-loglevel", "error", "-i", src, "-an", "-vf", "scale=-2:360", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(v.get("proxy_crf", 31)), base + "_proxy.mp4"])
        for i, (a, d) in enumerate(v.get("cuts", [])):
            sh([FF, "-y", "-loglevel", "error", "-ss", str(a), "-i", src, "-t", str(d), "-an", "-c:v", "libx264", "-preset", "slow", "-crf", str(v.get("crf", 16)), "-pix_fmt", "yuv420p", f"{base}_cut{i:02d}.mp4"])
        if v.get("keep"): os.replace(src, base)
for name, fn in (("pix", do_pix), ("get", do_get), ("scrape", do_scrape), ("og", do_og), ("pdf", do_pdf), ("ia", do_ia), ("tiles", do_tiles), ("video", do_video), ("overpass", do_overpass), ("commons", do_commons)):
    step(name, fn)
print("done", cnt, flush=True)
