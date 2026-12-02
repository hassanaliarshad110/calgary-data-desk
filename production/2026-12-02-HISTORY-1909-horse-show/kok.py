"""Minimal local Kokoro v1.0 runner (same model and voices as the studio-probe lane; espeak-ng built from source for phonemes).
usage: python3 kok.py lines.json outdir voice speed"""
import sys, json, re, subprocess, wave, numpy as np, onnxruntime as rt
import importlib.util
_sp = importlib.util.spec_from_file_location('kcfg', '/home/claude/tts/kokoro-src/src/kokoro_onnx/config.py'); _m = importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_m)
DEFAULT_VOCAB = _m.DEFAULT_VOCAB
ESPK = '/home/claude/tts/espk/bin/espeak-ng'
sess = rt.InferenceSession('/home/claude/tts/kokoro-v1.0.onnx', providers=['CPUExecutionProvider'])
voices = np.load('/home/claude/tts/voices-v1.0.bin')
names = {i.name: i for i in sess.get_inputs()}
tok_in = 'input_ids' if 'input_ids' in names else 'tokens'
def ipa(chunk):
    out = subprocess.run([ESPK, '-q', '--ipa', '-v', 'en-us', chunk], capture_output=True, text=True).stdout
    return ' '.join(out.split())
def phonemize(text):
    parts = re.split(r'([.,!?;:—])', text)
    ph = ''
    for p in parts:
        if not p.strip(): continue
        if re.fullmatch(r'[.,!?;:—]', p): ph = ph.rstrip() + ('—' if p == '—' else p) + ' '
        else: ph += ipa(p) + ' '
    return ''.join(c for c in ph.strip() if c in DEFAULT_VOCAB)
def say(text, voice, speed):
    ph = phonemize(text); toks = [DEFAULT_VOCAB[c] for c in ph]
    style = voices[voice][min(len(toks), len(voices[voice])) - 1]
    feed = {tok_in: np.array([[0, *toks, 0]], dtype=np.int64), 'style': np.asarray(style, np.float32), 'speed': np.array([speed], np.float32)}
    return np.asarray(sess.run(None, feed)[0]).ravel(), ph
def save(path, a, sr=24000):
    a = np.clip(a, -1, 1); w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((a * 32767).astype('<i2').tobytes()); w.close()
if __name__ == '__main__':
    lines = json.load(open(sys.argv[1]))['v']; out = sys.argv[2]; voice = sys.argv[3]; speed = float(sys.argv[4])
    import os; os.makedirs(out, exist_ok=True); log = []
    for i, t in enumerate(lines):
        # sentence by sentence with measured pauses (lane rule: .30 after '.', .40 after '?')
        sents = [s for s in re.split(r'(?<=[.!?])\s+', t.strip()) if s]
        chunks = []
        for j, s in enumerate(sents):
            a, ph = say(s, voice, speed); chunks.append(a); log.append({'line': i, 'sentence': s, 'phonemes': ph})
            if j < len(sents) - 1: chunks.append(np.zeros(int(24000 * (.40 if s.endswith('?') else .30)), np.float32))
        a = np.concatenate(chunks); save(f'{out}/b_{i}.wav', a)
        print(i, round(len(a) / 24000, 2), flush=True)
    json.dump(log, open(f'{out}/phonemes.json', 'w'), indent=1)
