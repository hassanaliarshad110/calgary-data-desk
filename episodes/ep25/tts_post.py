"""Episode 25: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips copied from Ep 24 (same voice + text): qs pf jj n2 qp a5 kn q6 m6."""
import subprocess, sys, os
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsA_git'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
SOB = SAK + ',vibrato=f=5:d=0.12'
F = {k: KID for k in ['q0', 'q1', 'q2', 'q3', 'bs1', 'bs2', 'bs3', 'bs4', 'bs5']}
F.update({k: SAK for k in ['k0', 'k2', 'ck']}); F['k1'] = SOB; F['k3'] = SOB
os.makedirs('aud', exist_ok=True)
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3'): continue
    af = (F[i] + ',' + TRIM) if i in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
