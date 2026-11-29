import sys, subprocess, wave, json
d, prefix, starts, total, out = sys.argv[1], sys.argv[2], json.loads(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
SR = 24000; buf = bytearray(b'\x00\x00' * int(round(total * SR)))
for i, st in enumerate(starts):
    raw = subprocess.run(['ffmpeg','-v','error','-i',f'{d}/{prefix}_{i}.wav','-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    a = int(round(st * SR)) * 2
    end = a + len(raw)
    if i + 1 < len(starts): assert end <= int(round(starts[i+1]*SR))*2, f'line {i} overruns next start'
    buf[a:end] = raw
with wave.open(out,'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(bytes(buf))
print(out, len(buf)/2/SR)
