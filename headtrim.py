"""Cut the silence edge-tts leaves BEFORE the first word of each narration wav: python3 headtrim.py <audio_dir> <lang> [keep=.07]
Run once, after squeeze.py. Updates sv_info.json durs; saves ~.15 s a line (ep76)."""
import sys, json, pathlib, numpy as np, soundfile as sf
d, lang = pathlib.Path(sys.argv[1]), sys.argv[2]; keep = float(sys.argv[3]) if len(sys.argv) > 3 else .07; info = json.load(open(d / 'sv_info.json'))
for i in range(len(info[lang]['durs'])):
    a, sr = sf.read(d / f'{lang}_{i}.wav'); hop = sr // 100; n = len(a) // hop; rms = np.sqrt(np.mean(a[:n * hop].reshape(n, hop) ** 2, 1)); loud = np.where(rms > 10 ** (-40 / 20))[0]
    a = a[max(0, loud[0] * hop - int(keep * sr)):]; sf.write(d / f'{lang}_{i}.wav', a, sr); info[lang]['durs'][i] = round(len(a) / sr, 3)
    rms = np.sqrt(np.mean(a[:len(a) // hop * hop].reshape(-1, hop) ** 2, 1)) > 10 ** (-40 / 20); out = []; s = None
    for k, v in enumerate(rms):
        if not v and s is None: s = k
        if v and s is not None:
            if k - s >= 11: out.append((round(s / 100, 2), round(k / 100, 2)))
            s = None
    print(f'{lang}_{i} {len(a) / sr:.2f}s end {np.where(rms)[0][-1] / 100:.2f} pauses', out)
json.dump(info, open(d / 'sv_info.json', 'w'), ensure_ascii=False, indent=1)
