# Trim "A role, a client, an audience." out of n12 (keeps the Short under 60 s); retimes words.
import json, wave, numpy as np
info = json.load(open('aud_info.json')); SR = 44100
w = info['n12']['words']; toks = [x[2] for x in w]
i0 = toks.index('A'); i1 = toks.index('Put')
assert toks[i0:i1] == ['A', 'role,', 'a', 'client,', 'an', 'audience.'], toks[i0:i1]
c0 = w[i0][0] - 0.02; c1 = w[i1][0] - 0.10   # keep a natural pause before "Put"
wv = wave.open('aud/n12.wav'); a = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).copy(); wv.close()
s0, s1 = int(c0 * SR), int(c1 * SR); fd = int(0.015 * SR)
head = a[:s0].astype(float); tail = a[s1:].astype(float)
head[-fd:] *= np.linspace(1, 0, fd); tail[:fd] *= np.linspace(0, 1, fd)
out = np.concatenate([head, tail]).astype(np.int16)
wv = wave.open('aud/n12.wav', 'wb'); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(out.tobytes()); wv.close()
rm = c1 - c0
info['n12']['words'] = [x for k, x in enumerate(w) if k < i0] + [[round(x[0] - rm, 3), x[1], x[2]] for k, x in enumerate(w) if k >= i1]
info['n12']['dur'] = round(len(out) / SR, 3)
info['n12']['cap'] = "Today, pick one thing you got fast. Put one brick under it... a skill, a habit, or someone who trusts you."
json.dump(info, open('aud_info.json', 'w'), indent=0); print('cut', round(rm, 2), 'n12 now', info['n12']['dur'])
