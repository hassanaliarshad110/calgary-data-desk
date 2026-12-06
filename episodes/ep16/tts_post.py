"""Episode 16: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips are copied from earlier episodes (same voice + text): x1 = Latifa's "Arre! Kashti beh rahi hai!" (Ep 15 flash, x2),
qs pf jj n2 qp q4 kn q6 a5 b4 (Ep 15) and Mama's "Abhi?! Chalo, main saath chalti hoon!" (a3, Ep 15)."""
import subprocess, sys, os, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsout'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
SOB = SAK + ',vibrato=f=5:d=0.12'
DADA = 'asetrate=24000*0.92,aresample=24000,atempo=1.087'
F = {'q1': KID, 'q2': KID, 'q3': KID, 'b1': KID, 'b2': KID, 'b3': KID, 'x2': KID, 'k1': SOB, 'k2': SOB, 'd1': DADA}
os.makedirs('aud', exist_ok=True)
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3'): continue
    af = (F[i] + ',' + TRIM) if i in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
for i in ['qs', 'pf', 'jj', 'n2', 'qp', 'q4', 'kn', 'q6', 'a5', 'b4', 'a3']:
    shutil.copy(f'../ep15/aud/{i}.wav', f'aud/{i}.wav')
shutil.copy('../ep15/aud/x2.wav', 'aud/x1.wav')
