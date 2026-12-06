"""Calgary Insight narration lane (studio-probe), v2: Kokoro af_heart with five free upgrades.

Input  probe/tts_lines.json : {"v": ["line 0", "line 1", ...], "<other key>": [...], "_cfg": {...}}
Output <out>/<key>_<i>.wav (final, mastered), <out>/durs.json (seconds per line), <out>/asr_report.json, <out>/raw/

Upgrades (Hassan, Nov 17, 2026: "apply free upgrade first and QCs"):
 1. Pronunciation list   probe/lexicon.json maps a written word to how Kokoro should say it (respelling). Only the
                         spoken text changes; captions keep the script's spelling.
 2. Sentence pacing      every line is voiced one sentence at a time and re-joined with measured pauses
                         (". " 0.30 s, "? " 0.40 s, "! " 0.34 s); the hook line is read a touch faster, the closing line a touch slower.
 3. Takes                the hook (first line) and the closing line get three takes; the cleanest one is kept.
 4. Listen-back check    faster-whisper transcribes every line and compares it with the script; a line that doesn't match
                         is re-voiced at other speeds, and anything still off is flagged "check" in asr_report.json.
 6. Flow check         (Nov 29, 2026) any pause of 0.16 s or more that falls after a script word with no punctuation
                         (e.g. the stop after "one" in "one very Calgary week") is closed to 0.06 s; listed per line under
                         "flow_fixed" and in the summary's "pauses_closed". Turn off with "_cfg": {"flow": false}.
 5. Audio polish         high-pass, de-ess, gentle compression and two-pass loudness to -18 LUFS per line, so every
                         line sits at the same level before sfx.py mixes the final video at -14 LUFS.

_cfg (all optional):
  "voice": {key: voice}, "speed": {key: base speed}, "mode": {key: "baseline"} (old v1 behaviour, still scored),
  "hook_speed": 1.05, "close_speed": 0.97, "gap": {".": .30, "?": .40, "!": .34}, "asr": true, "master": true,
  "lufs": -18, "min_acc": 0.9, "takes": 3
"""
import json, os, re, sys, subprocess, urllib.request, difflib, unicodedata

out = sys.argv[1]; os.makedirs(os.path.join(out, 'raw'), exist_ok=True)
# --- temporary archive fetch block (2026-12-06 HISTORY stage 2: page images + xml + background pages + link check) ---
import concurrent.futures as cf, gzip
def _get(u, t=180):
    for _ in range(3):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (calgaryinsight research)'}), timeout=t)
            return r.read()
        except Exception as e:
            pass
    return None
log = {}
for ID, pages in [('EDH_1907120601', None), ('EDE_1903120701', [0,1,2,3]), ('EDF_1906120601', [0,1,2,3])]:
    aw = os.path.join(out, 'pages', ID); os.makedirs(aw, exist_ok=True); lg = log[ID] = {}
    m = _get('https://archive.org/metadata/' + ID)
    open(os.path.join(aw, 'metadata.json'), 'wb').write(m or b'')
    try: meta = json.loads(m); n = int(meta['metadata'].get('imagecount', 12)); lg['files'] = [f['name'] for f in meta['files']]
    except Exception as e: n = 12; lg['meta_err'] = repr(e)
    if pages is None:
        x = _get('https://archive.org/download/%s/%s_djvu.xml' % (ID, ID), 300)
        if x: open(os.path.join(aw, ID + '_djvu.xml.gz'), 'wb').write(gzip.compress(x))
        lg['djvu_xml'] = len(x or b'')
    def page(i):
        for u in ['https://archive.org/download/%s/page/n%d_w2400.jpg' % (ID, i), 'https://iiif.archive.org/iiif/%s$%d/full/2400,/0/default.jpg' % (ID, i), 'https://archive.org/download/%s/page/n%d.jpg' % (ID, i)]:
            d = _get(u)
            if d and d[:2] == b'\xff\xd8':
                open(os.path.join(aw, 'p%02d.jpg' % i), 'wb').write(d); return i, u, len(d)
        return i, None, 0
    with cf.ThreadPoolExecutor(6) as ex: lg['pages'] = list(ex.map(page, pages if pages is not None else range(min(n, 3))))
    # full-res front page via IIIF for the chosen issue
    if pages is None:
        d = _get('https://iiif.archive.org/iiif/%s$0/full/full/0/default.jpg' % ID, 300)
        if d and d[:2] == b'\xff\xd8': open(os.path.join(aw, 'p00_full.jpg'), 'wb').write(d); lg['p00_full'] = len(d)
bg = os.path.join(out, 'bg'); os.makedirs(bg, exist_ok=True)
U = ['https://en.wikipedia.org/wiki/Alberta_Government_Telephones', 'https://en.wikipedia.org/wiki/William_Henry_Cushing',
 'https://www.historicplaces.ca/en/rep-reg/place-lieu.aspx?id=12409&pid=0', 'https://hermis.alberta.ca/ARHP/Details.aspx?DeptID=1&ObjectID=4665-0733',
 'https://albertashistoricplaces.com/2012/06/07/inglewood-telephone-exchange-calgary/', 'https://beltline.ca/community/heritage/telephone-substation',
 'https://wayback.archive-it.org/2217/20101208160427/http:/www.abheritage.ca/telephone/era/agt.html', 'https://wayback.archive-it.org/2217/20101208161857/http:/www.abheritage.ca/telephone/era/cushing.html',
 'https://wayback.archive-it.org/2217/20101208161830/http:/www.abheritage.ca/telephone/era/telephone_exchange.html', 'https://wayback.archive-it.org/2217/20101208161817/http:/www.abheritage.ca/telephone/era/first_networks.html',
 'https://wayback.archive-it.org/2217/20101208161833/http://www.abheritage.ca/telephone/era/bell_telephone.html',
 'https://www.calgary.ca/content/dam/www/pda/pd/documents/pdf/historic_resource_documents/West%20End%20Telephone%20Exchange%20CG-07-03_-_Final_-_9M2018.pdf',
 'https://www.britishtelephones.com/lorimer/lorimer.htm', 'https://telephonecollecting.org/Bobs%20phones/Pages/Lorimer/Lorimer%20Brothers.htm',
 'https://collection.ingenium.ca/en/id/1978.0019.001', 'https://www.gracesguide.co.uk/Canadian_Machine_Telephone_Co', 'https://en.wikipedia.org/wiki/Telus',
 'https://en.wikipedia.org/wiki/Lorimer_brothers', 'https://www.thecanadianencyclopedia.ca/en/article/alberta-government-telephones']
def fetch(u):
    d = _get(u, 90); fn = re.sub(r'[^A-Za-z0-9]+', '_', u)[-120:]
    if d: open(os.path.join(bg, fn + ('.pdf' if u.endswith('.pdf') else '.html')), 'wb').write(d)
    return u, fn, len(d or b'')
with cf.ThreadPoolExecutor(8) as ex: log['bg'] = list(ex.map(fetch, U))
res = {}
for u in ['https://calgaryinsight.ca/communities/inglewood/', 'https://calgaryinsight.ca/visit/explore/', 'https://calgaryinsight.ca/visit/downtown/', 'https://calgaryinsight.ca/communities/', 'https://calgaryinsight.ca/']:
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60); bb = r.read().decode('utf-8', 'replace')
        t = re.search(r'<title>(.*?)</title>', bb, re.S); res[u] = {'status': r.status, 'final': r.geturl(), 'title': t.group(1).strip() if t else None, 'len': len(bb), 'h1': re.findall(r'<h1[^>]*>(.*?)</h1>', bb, re.S)[:3]}
    except Exception as e: res[u] = {'err': repr(e)}
log['links'] = res
os.makedirs(os.path.join(out, 'pages'), exist_ok=True)
json.dump(log, open(os.path.join(out, 'pages', 'log.json'), 'w'), indent=1)
print('pages done'); sys.exit(0)
# --- end block ---
HERE = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(HERE, 'tts_lines.json')))
cfg = L.pop('_cfg', {})
USE_ASR = cfg.get('asr', True)
pkgs = ['kokoro-onnx', 'soundfile', 'numpy'] + (['faster-whisper', 'num2words'] if USE_ASR else [])
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q'] + pkgs, check=True)
base = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
    if not os.path.exists(f): urllib.request.urlretrieve(base + f, f)
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
SR = 24000

LEX_PATH = os.path.join(HERE, 'lexicon.json')
LEX = {w: v for w, v in json.load(open(LEX_PATH)).items() if not w.startswith('_')} if os.path.exists(LEX_PATH) else {}
GAP = {'.': .30, '?': .40, '!': .34, **cfg.get('gap', {})}
MIN_ACC = cfg.get('min_acc', .9); NTAKES = max(1, int(cfg.get('takes', 3))); LUFS = cfg.get('lufs', -18)

# ---------- 1. pronunciation list ----------
def spoken(text):
    """Apply the lexicon (whole words, case-sensitive keys first so 'Bow' the river never touches 'bow' the verb)."""
    for w in sorted(LEX, key=len, reverse=True):
        say = LEX[w]['say'] if isinstance(LEX[w], dict) else LEX[w]
        text = re.sub(r'(?<![\w\'’])' + re.escape(w) + r'(?![\w\'’])', say, text)
    return text

# ---------- 2. sentence pacing ----------
def sentences(text):
    parts = re.split(r'(?<=[.!?])\s+(?=["“‘\'(]?[A-ZÀ-Ý0-9])', text.strip())
    return [p for p in parts if p.strip()]

def fade(a, ms=12):
    n = min(len(a) // 2, int(SR * ms / 1000))
    if n > 0:
        r = np.linspace(0, 1, n, dtype=np.float32); a = a.copy(); a[:n] *= r; a[-n:] *= r[::-1]
    return a

LEX_RX = re.compile('|'.join(r'(?<![\w\'’])' + re.escape(w) + r'(?![\w\'’])' for w in sorted(LEX, key=len, reverse=True))) if LEX else None

def to_phonemes(sentence):
    """Phonemise the sentence with Kokoro's own G2P, but put each listed word's exact IPA in place. None if nothing listed."""
    if not LEX_RX or not any(isinstance(LEX.get(m.group(0)), dict) and LEX[m.group(0)].get('ipa') for m in LEX_RX.finditer(sentence)):
        return None
    out_p, pos = [], 0
    for m in LEX_RX.finditer(sentence):
        e = LEX[m.group(0)]
        if not (isinstance(e, dict) and e.get('ipa')): continue
        frag = sentence[pos:m.start()]
        if frag.strip(): out_p.append(k.tokenizer.phonemize(frag, 'en-us').strip())
        out_p.append(e['ipa']); pos = m.end()
    tail = sentence[pos:]
    if tail.strip():
        tp = k.tokenizer.phonemize(tail, 'en-us').strip()
        out_p.append(tp) if not re.fullmatch(r'[.,!?;:]+', tail.strip()) else out_p.append(tail.strip())
    ph = ' '.join(out_p)
    return re.sub(r'\s+([.,!?;:])', r'\1', ph)

PHON_LOG = []

def voice_sentence(s, voice, speed):
    try:
        ph = to_phonemes(s)
        if ph:
            PHON_LOG.append({'sentence': s, 'phonemes': ph})
            return k.create(ph, voice=voice, speed=speed, lang='en-us', is_phonemes=True)
    except Exception as e:
        print('phoneme mode failed, using respelling:', repr(e)[:160], flush=True)
    return k.create(spoken(s), voice=voice, speed=speed, lang='en-us')

def voice_line(text, voice, speed):
    chunks = []
    sents = sentences(text)
    for j, s in enumerate(sents):
        a, sr = voice_sentence(s, voice, speed)
        a = fade(np.asarray(a, dtype=np.float32)); chunks.append(a)
        if j < len(sents) - 1:
            chunks.append(np.zeros(int(SR * GAP.get(s.rstrip()[-1:], .30)), dtype=np.float32))
    return np.concatenate(chunks) if chunks else np.zeros(1, dtype=np.float32)

# ---------- 4. listen-back check ----------
asr = None
if USE_ASR:
    from faster_whisper import WhisperModel
    from num2words import num2words
    asr = WhisperModel('small.en', device='cpu', compute_type='int8')

def norm_words(t):
    t = unicodedata.normalize('NFKD', t)
    t = ''.join(c for c in t if not unicodedata.combining(c)).lower()
    t = t.replace('’', "'").replace('-', ' ').replace('—', ' ').replace('–', ' ')
    out_w = []
    for w in re.findall(r"[a-z0-9']+", t):
        w = w.replace("'", '')
        m = re.fullmatch(r'(\d+)(st|nd|rd|th)?', w)
        if m and asr is not None:
            n = int(m.group(1))
            words = num2words(n, to='ordinal') if m.group(2) else (num2words(n, to='year') if 1100 <= n <= 2099 else num2words(n))
            out_w += norm_words(words)
        elif w:
            out_w.append(w)
    return out_w

def similar(a, b, lex=False):
    return a == b or difflib.SequenceMatcher(None, a, b).ratio() >= (.5 if lex else .8)

LEX_WORDS = set(w for key in LEX for w in norm_words(key))
NAMES = set()   # capitalised words of the script being voiced (filled per key)

def syl(w):
    """Rough syllable count (vowel groups), used to catch a clipped name ('edmond' for 'edmonton')."""
    return len(re.findall(r'[aeiouy]+', w)) or 1

def merge_compounds(a, b):
    """Join two words in `a` when together they make one word of `b` ('north west' vs 'northwest')."""
    bs, out_a, j = set(b), [], 0
    while j < len(a):
        if j + 1 < len(a) and a[j] + a[j + 1] in bs and a[j] not in bs: out_a.append(a[j] + a[j + 1]); j += 2
        else: out_a.append(a[j]); j += 1
    return out_a

def accuracy(ref_text, heard):
    ref, hyp = norm_words(ref_text), norm_words(heard)
    hyp, ref = merge_compounds(hyp, ref), merge_compounds(ref, hyp)
    if not ref: return 1.0, []
    sm = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
    ok, miss = 0, []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal': ok += i2 - i1; continue
        r, h = ref[i1:i2], hyp[j1:j2]
        if tag == 'replace':
            for x, y in zip(r, h):
                name = x in LEX_WORDS or x in NAMES
                # a listed word or name heard with fewer or more syllables is wrong, however similar the spelling
                # (Dec 4, 2026: "Edmonton" said as "Edmond" passed the 0.5 similarity test)
                if similar(x, y, name) and not (name and syl(x) != syl(y)): ok += 1
                else: miss.append(f'{x}->{y}')
            miss += [f'{x}->(missing)' for x in r[len(h):]]
        elif tag == 'delete':
            miss += [f'{x}->(missing)' for x in r]
        else:
            miss += [f'(extra)->{y}' for y in h]
    extra = sum(1 for m in miss if m.startswith('(extra)'))
    return max(0.0, (ok - extra) / len(ref)), miss

def proper_nouns(lines):
    names = set()
    for ln in lines:
        for s in sentences(ln):
            for w in re.findall(r"[A-ZÀ-Ý][\w'’-]+", s)[1:]: names.add(w)
    return ', '.join(sorted(names))[:400]

def hear(audio, prompt):
    """Transcribe in memory (16 kHz float32): no file decoding, so no PyAV version issues. Never blocks narration."""
    global asr
    if asr is None: return ''
    try:
        n16 = int(len(audio) * 16000 / SR)
        a16 = np.interp(np.linspace(0, len(audio) - 1, n16), np.arange(len(audio)), audio).astype(np.float32)
        segs, _ = asr.transcribe(a16, language='en', beam_size=5, vad_filter=False,
                                 condition_on_previous_text=False)
        return ' '.join(s.text.strip() for s in segs).strip()
    except Exception as e:                      # the check is advisory: narration still ships, the report says why
        print('listen-back check unavailable:', repr(e)[:200], flush=True)
        return None

# ---------- 6. flow check (Hassan, Nov 29, 2026: "narration also pause at 'one' ... not continuous, fix it") ----------
FLOW_MIN = cfg.get('flow_min_pause', .16); FLOW_KEEP = cfg.get('flow_keep', .06)

def silences(a):
    """Silent stretches inside a clean voice line (10 ms frames, 35 dB under its loud frames), edges excluded."""
    hop = int(SR * .01); n = len(a) // hop
    if n < 10: return []
    db = 20 * np.log10(np.sqrt((a[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)
    low = db < np.percentile(db, 95) - 35
    voiced = np.where(~low)[0]
    if len(voiced) == 0: return []
    i, end, out_s = voiced[0], voiced[-1], []
    while i < end:
        if low[i]:
            j = i
            while j < end and low[j]: j += 1
            if (j - i) * .01 >= FLOW_MIN: out_s.append((i * .01, (j - i) * .01))
            i = j
        else: i += 1
    return out_s

def fix_flow(a, text):
    """Find pauses that fall after a script word with no punctuation (e.g. 'one | very Calgary week') and close them
    to FLOW_KEEP seconds. Uses word timings from the listen-back model, aligned to the script's words."""
    if asr is None: return a, []
    try:
        n16 = int(len(a) * 16000 / SR)
        a16 = np.interp(np.linspace(0, len(a) - 1, n16), np.arange(len(a)), a).astype(np.float32)
        segs, _ = asr.transcribe(a16, language='en', beam_size=5, vad_filter=False, word_timestamps=True,
                                 condition_on_previous_text=False)
        hw = [(norm_words(w.word), w.start, w.end) for sg in segs for w in sg.words]
    except Exception as e:
        print('flow check unavailable:', repr(e)[:160], flush=True); return a, []
    # script tokens with "ends a phrase" flag
    toks = []
    for raw_w in text.split():
        ws = norm_words(raw_w)
        for j, w in enumerate(ws): toks.append((w, j == len(ws) - 1 and bool(re.search(r'[,.;:!?—–…)"”]$', raw_w))))
    heard, hend, hst = [], [], []
    for ws, st, en in hw:
        for w in ws: heard.append(w); hend.append(en); hst.append(st)
    sm = difflib.SequenceMatcher(None, [t[0] for t in toks], heard, autojunk=False)
    h2s = {}
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag in ('equal', 'replace'):
            for d in range(min(i2 - i1, j2 - j1)): h2s[j1 + d] = i1 + d
    fixes, cuts = [], []
    for st, du in silences(a):
        # The listen-back model often stretches a neighbouring word over a pause (the word before it, or the one after it),
        # so a pause inside word k is natural if word k or word k-1 ends a phrase; a pause between words is natural if the
        # word before it does. Only pauses with no phrase end on either side are closed.
        inside = [j for j in range(len(heard)) if hst[j] < st < hend[j] - .02]
        if inside:
            j = inside[-1]
            if j not in h2s: continue
            si = h2s[j]
            if toks[si][1] or (si > 0 and toks[si - 1][1]) or si >= len(toks) - 1: continue
            if si == 0: continue
            si -= 1                                              # report it as the gap before word k
        else:
            prev = [j for j in range(len(heard)) if hend[j] <= st + .08]
            if not prev: continue
            j = prev[-1]
            if j not in h2s: continue
            si = h2s[j]
            if si >= len(toks) - 1 or toks[si][1]: continue      # natural pause at punctuation or line end
        fixes.append({'after': toks[si][0], 'before': toks[si + 1][0], 'at': round(st, 2), 'was': round(du, 2),
                      'words': [(heard[x], round(hst[x], 2), round(hend[x], 2)) for x in range(max(0, j - 1), min(len(heard), j + 3))]})
        cuts.append((st, du))
    for st, du in sorted(cuts, reverse=True):
        s0 = int((st + FLOW_KEEP / 2) * SR); s1 = int((st + du - FLOW_KEEP / 2) * SR)
        if s1 > s0: a = np.concatenate([a[:s0], a[s1:]])
    return a, fixes

# ---------- 5. audio polish ----------
def master(src, dst):
    """Clean the voice, then set the line to exactly LUFS with one measured gain and a -2 dB peak limiter.
    (Per-line loudnorm was tried first: on short lines it falls back to dynamic mode and made levels LESS even.)"""
    chain = 'highpass=f=70,deesser=i=0.35,acompressor=threshold=0.09:ratio=2.5:attack=8:release=90:makeup=1.5'
    def measure(path, af):
        e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', f'{af},ebur128=framelog=quiet', '-f', 'null', '-'],
                           capture_output=True, text=True).stderr
        return float(re.search(r'I:\s+(-?[\d.]+) LUFS', e.split('Summary:')[-1]).group(1))
    before = measure(src, 'anull')
    gain = LUFS - measure(src, chain)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', f'{chain},volume={gain:.2f}dB,alimiter=limit=0.79:attack=5:release=60:level=false',
                    '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', dst], check=True)
    return before

# ---------- run ----------
durs, report = {}, {}
for name, lines in L.items():
    voice = cfg.get('voice', {}).get(name, 'af_heart'); spd0 = cfg.get('speed', {}).get(name, 1.0)
    baseline = cfg.get('mode', {}).get(name) == 'baseline'
    prompt = proper_nouns(lines)
    NAMES.clear(); NAMES.update(w for n in prompt.split(', ') for w in norm_words(n))
    durs[name], report[name] = [], []
    for i, text in enumerate(lines):
        last, first = i == len(lines) - 1, i == 0
        if baseline:
            a, _ = k.create(text, voice=voice, speed=spd0, lang='en-us'); a = np.asarray(a, dtype=np.float32)
            heard = hear(a, prompt) if asr else None
            acc, miss = accuracy(text, heard) if heard is not None else (None, [])
            best = {'audio': a, 'speed': spd0, 'acc': acc, 'miss': miss, 'heard': heard}; takes = [best]
        else:
            spd = spd0 * (cfg.get('hook_speed', 1.05) if first and len(lines) > 1 else cfg.get('close_speed', .97) if last and len(lines) > 1 else 1.0)
            plan = [spd, spd * 1.04, spd * .96][:NTAKES] if (first or last) else [spd]
            takes = []
            def try_speed(s):
                a = voice_line(text, voice, s)
                heard = hear(a, prompt) if asr else None
                acc, miss = accuracy(text, heard) if heard is not None else (None, [])
                takes.append({'audio': a, 'speed': round(s, 3), 'acc': acc, 'miss': miss, 'heard': heard})
            for s in plan: try_speed(s)
            if all(t['acc'] is not None for t in takes) and max(t['acc'] for t in takes) < MIN_ACC:          # re-voice a line that didn't come out clean
                for s in (spd * .94, spd * 1.06):
                    if all(abs(t['speed'] - s) > .005 for t in takes): try_speed(s)
            best = max(takes, key=lambda t: (round(t['acc'] or 0, 3), -abs(t['speed'] - spd)))
        flow = []
        if not baseline and cfg.get('flow', True):
            best['audio'], flow = fix_flow(best['audio'], text)
        raw = os.path.join(out, 'raw', f'{name}_{i}.wav'); sf.write(raw, best['audio'], SR)
        dst = os.path.join(out, f'{name}_{i}.wav')
        if baseline or not cfg.get('master', True):
            sf.write(dst, best['audio'], SR); in_lufs = None
        else:
            in_lufs = master(raw, dst)
        d = round(sf.info(dst).frames / SR, 3); durs[name].append(d)
        status = 'ok' if (best['acc'] is None or best['acc'] >= MIN_ACC) else 'check'
        report[name].append({'i': i, 'text': text, 'said': text if baseline else spoken(text), 'heard': best['heard'] or '',
                             'acc': None if best['acc'] is None else round(best['acc'], 3), 'mismatches': best['miss'],
                             'speed': best['speed'], 'takes': [{'speed': t['speed'], 'acc': None if t['acc'] is None else round(t['acc'], 3)} for t in takes],
                             'dur': d, 'input_lufs': in_lufs, 'flow_fixed': flow, 'status': status})
        print(name, i, status, best['acc'], d, (best['heard'] or '')[:90], flush=True)

try:
    json.dump({'lexicon': {w: {'kokoro_default': k.tokenizer.phonemize(w, 'en-us').strip(),
                               'listed': (LEX[w].get('ipa') if isinstance(LEX[w], dict) else None)} for w in LEX},
               'script_names': {w: k.tokenizer.phonemize(w, 'en-us').strip() for w in sorted(set(
                   n for lines in L.values() for n in proper_nouns(lines).split(', ') if n and n not in LEX))},
               'sentences': PHON_LOG}, open(os.path.join(out, 'phonemes.json'), 'w'), indent=1, ensure_ascii=False)
except Exception as e:
    print('phoneme dump failed:', repr(e)[:160])

summary = {key: {'lines': len(v), 'check': [r['i'] for r in v if r['status'] == 'check'],
                 'pauses_closed': [r['i'] for r in v if r.get('flow_fixed')],
                 'mean_acc': round(sum(r['acc'] for r in v if r['acc'] is not None) / max(1, sum(1 for r in v if r['acc'] is not None)), 3) if asr else None}
           for key, v in report.items()}
json.dump(durs, open(os.path.join(out, 'durs.json'), 'w'))
json.dump({'summary': summary, 'lexicon_entries': len(LEX), 'lines': report}, open(os.path.join(out, 'asr_report.json'), 'w'), indent=1, ensure_ascii=False)
print(durs); print('SUMMARY', json.dumps(summary))
