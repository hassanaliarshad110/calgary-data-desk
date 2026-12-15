"""Squeeze long internal pauses in narration wavs (edge-tts leaves ~1-1.7 s of silence around dialogue segments).
usage: [KEEP=.35] python3 squeeze.py <audio_dir> <lang> [line ids]   (default: every line; KEEP = pause length kept, e.g. .6 for a "…" before a twist)
Every silence longer than MAXP seconds INSIDE a line (not the leading/trailing silence) is shortened to KEEP seconds.
Rewrites <lang>_<i>.wav in place (original kept as <lang>_<i>.orig.wav) and updates sv_info.json durs. Prints the pauses found
(start, end in the NEW timing) so measured beats can be read off them."""
import sys, json, pathlib, numpy as np, soundfile as sf
import os
MAXP, KEEP, THR = .5, float(os.environ.get("KEEP", .35)), 10 ** (-40 / 20)
adir, lang = pathlib.Path(sys.argv[1]), sys.argv[2]
info = json.load(open(adir / 'sv_info.json'))
ids = [int(x) for x in sys.argv[3:]] or range(len(info[lang]['durs']))
for i in ids:
    src = adir / f'{lang}_{i}.orig.wav'
    if not src.exists(): (adir / f'{lang}_{i}.wav').rename(src)
    a, sr = sf.read(src); mono = a if a.ndim == 1 else a.mean(1)
    hop = int(sr * .01); n = len(mono) // hop
    rms = np.sqrt(np.mean(mono[:n * hop].reshape(n, hop) ** 2, 1)); loud = rms > THR
    idx = np.where(loud)[0]
    if not len(idx): continue
    first, last = idx[0], idx[-1]
    keep = np.ones(len(mono), bool); runs = []; k = first
    while k <= last:
        if not loud[k]:
            j = k
            while j <= last and not loud[j]: j += 1
            if (j - k) * .01 > MAXP:
                c0 = k * hop + int(KEEP / 2 * sr); c1 = j * hop - int(KEEP / 2 * sr); keep[c0:c1] = False
            runs.append((k, j)); k = j
        else: k += 1
    out = a[keep]; sf.write(adir / f'{lang}_{i}.wav', out, sr)
    cum = np.cumsum(~keep)
    newt = lambda f: (f * hop - cum[min(f * hop, len(cum) - 1)]) / sr
    old = info[lang]['durs'][i]; info[lang]['durs'][i] = round(len(out) / sr, 3)
    print(f'{lang}_{i}: {old:.2f} -> {len(out) / sr:.2f} s; speech {newt(first):.2f}-{newt(last):.2f}; pauses',
          [(round(newt(s), 2), round(newt(e), 2)) for s, e in runs if (e - s) * .01 >= .12])
json.dump(info, open(adir / 'sv_info.json', 'w'), ensure_ascii=False, indent=1)
