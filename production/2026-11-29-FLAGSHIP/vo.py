import json, sys, wave, numpy as np
sys.path.insert(0, '/home/claude/out'); import times
cut = sys.argv[1]; starts, total = times.sched(cut); VD = times.VD
def rd(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels(); sw = w.getsampwidth(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16 if sw == 2 else np.int32).astype(np.float32)
    if ch > 1: a = a.reshape(-1, ch).mean(1)
    return a / (32768 if sw == 2 else 2 ** 31), sr
_, sr = rd('/home/claude/sp_out/v_0.wav')
out = np.zeros(int((total + .5) * sr), np.float32)
for id, k, st in starts:
    a, _ = rd('/home/claude/sp_out/v_%d.wav' % k); i = int(st * sr); out[i:i + len(a)] += a[:len(out) - i]
out = out[:int(total * sr)]
w = wave.open('/home/claude/out/vo_%s.wav' % cut, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
open('/home/claude/out/edl_%s.txt' % cut, 'w').write('\n'.join('%s %.2f-%.2f' % (id, st, st + VD[k]) for id, k, st in starts) + '\ntotal %.3f\n' % total)
print(cut, 'total', round(total, 3), 'sr', sr)
