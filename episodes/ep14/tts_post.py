"""Episode 14: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips (m2 kn qs pf jj n2 qp q4 q6) are copied from ../ep13/aud (same voice + text). Mama's "laal kapda" lines use the
_alt takes (the English "CAPE" was heard as "cap" by ASR); Dharmender h2 + narrator n3 come from the second TTS round."""
import subprocess, sys, os, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsout'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
DADA = 'asetrate=24000*0.92,aresample=24000,atempo=1.087'
F = {'q1': KID, 'q2': KID, 'q3': KID, 'q7': KID, 'x1': KID, 'k1': SAK, 'k3': SAK, 'k4': SAK, 'k2': SAK + ',vibrato=f=5:d=0.12', 'da1': DADA, 'da2': DADA, 'da3': DADA}
MAP = {'a6_alt': 'a6', 'a9_alt': 'a9'}
SKIP = {'a6', 'a9', 'h1_alt', 'h2_alt', 'h3_alt', 'g1_alt'}
os.makedirs('aud', exist_ok=True)
only = sys.argv[2:]
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3') or i in SKIP or (only and i not in only): continue
    o = MAP.get(i, i)
    af = (F[o] + ',' + TRIM) if o in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{o}.wav'], check=True)
for i in ['m2', 'kn', 'qs', 'pf', 'jj', 'n2', 'qp', 'q4', 'q6']:
    shutil.copy(f'../ep13/aud/{i}.wav', f'aud/{i}.wav')
