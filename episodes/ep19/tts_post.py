"""Episode 19: convert the Actions TTS output into aud/<id>.wav (44.1 kHz mono) with the fixed per-voice filters.
Recurring clips are copied from Ep 16 (same voice + text): qs pf jj n2 qp q4 kn q6 a5 b4. The goat's bleat (g1) is Kokoro hf_alpha "मेंऽऽऽ"
pitched up with a fast vibrato; g2-g4 are pitch variants of it."""
import subprocess, sys, os, shutil
SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ttsout'
TIGHT = 'silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
KID = 'asetrate=24000*1.28,aresample=24000,atempo=0.78125,highpass=f=120'
SAK = 'asetrate=24000*1.08,aresample=24000,atempo=0.926'
SOB = SAK + ',vibrato=f=5:d=0.12'
GOAT = 'asetrate=24000*1.22,aresample=24000,atempo=0.82,vibrato=f=11:d=0.75,highpass=f=200'
F = {'q0': KID, 'q1': KID, 'q2': KID, 'q3': KID, 'q5': KID, 'q7': KID, 'q8': KID, 'b1': KID, 'b2': KID, 'k0': SAK, 'k1': SOB, 'g1': GOAT}
os.makedirs('aud', exist_ok=True)
for f in sorted(os.listdir(SRC)):
    i, ext = os.path.splitext(f)
    if ext not in ('.wav', '.mp3'): continue
    af = (F[i] + ',' + TRIM) if i in F else TIGHT
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(SRC, f), '-af', af, '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
for i in ['qs', 'pf', 'jj', 'n2', 'qp', 'q4', 'kn', 'q6', 'a5', 'b4']:
    shutil.copy(f'../ep16/aud/{i}.wav', f'aud/{i}.wav')
for i, r in [('g2', 1.06), ('g3', 1.12), ('g4', .95)]:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'aud/g1.wav', '-af', f'asetrate=44100*{r},aresample=44100,atempo={1/r:.4f}', '-ar', '44100', '-ac', '1', f'aud/{i}.wav'], check=True)
