"""Episode 15: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips (x1 qs pf jj n2 qp q4 kn q6) are copied from ../ep14/aud and Mama's "Abhi?! Chalo, main saath chalti hoon!" (a3)
from ../ep13/aud/a2.wav (same voice + text). Baba has a cold in this episode: a light nasal EQ on his lines (still clear)."""
import subprocess, sys, os, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsout'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
SOB = SAK + ',vibrato=f=5:d=0.12'
NASAL = 'equalizer=f=1100:t=q:w=1.2:g=4,lowpass=f=4500,' + TIGHT
F = {'q1': KID, 'q2': KID, 'q3': KID, 'q5': KID, 'b1': KID, 'b2': KID, 'b3': KID, 'b4': KID, 'b5': KID,
     'k1': SOB, 'k3': SOB, 'k4': SOB, 'k5': SOB, 'k2': SAK}
SKIP = {'h1_alt', 'g1_alt', 'g2_alt'}
os.makedirs('aud', exist_ok=True)
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3') or i in SKIP: continue
    af = (F[i] + ',' + TRIM) if i in F else (NASAL if i.startswith('bb') else TIGHT)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
for i in ['x1', 'qs', 'pf', 'jj', 'n2', 'qp', 'q4', 'kn', 'q6']:
    shutil.copy(f'../ep14/aud/{i}.wav', f'aud/{i}.wav')
shutil.copy('../ep13/aud/a2.wav', 'aud/a3.wav')
