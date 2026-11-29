"""Episode 13: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring catchphrases (qs pf a2 jj n2 qp kt kn q6 q4) + Dadi's x2 (recorded for the Ep 12 flash) are copied from ../ep12/aud."""
import subprocess, sys, os, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsout'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
F = {'q1': KID, 'q3': KID, 'q5': KID, 'k2': SAK + ',vibrato=f=5:d=0.12', 'k3': SAK, 's1': KID, 's2': KID, 'b4': KID, 'v1': 'anull', 'v2': 'anull'}
os.makedirs('aud', exist_ok=True)
only = sys.argv[2:]
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3') or '_alt' in i or (only and i not in only): continue
    af = (F[i] + ',' + TRIM) if i in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
if not only:
    for i in ['qs', 'pf', 'a2', 'jj', 'n2', 'qp', 'kt', 'kn', 'q6', 'q4', 'x2']:
        shutil.copy(f'../ep12/aud/{i}.wav', f'aud/{i}.wav')
