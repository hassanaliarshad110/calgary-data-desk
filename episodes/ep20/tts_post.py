"""Episode 20: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips copied from Ep 19 (same voice + text): x2 qs pf jj n2 qp kn q6 a5 q4."""
import subprocess, sys, os
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsA'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
SOB = SAK + ',vibrato=f=5:d=0.12'
DADA = 'asetrate=24000*0.92,aresample=24000,atempo=1.087'
F = {k: KID for k in ['q1', 'q2', 'q3', 'q5', 'q7', 'q8', 'bs']}
F.update({'k0': SAK, 'k2': SAK, 'k1': SOB, 'd1': DADA, 'd2': DADA, 'd3': DADA, 'd4': DADA})
os.makedirs('aud', exist_ok=True)
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3'): continue
    af = (F[i] + ',' + TRIM) if i in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
