# Final audio mix: William's voice + code-made SFX on word times + ducked music bed.  python mix.py -> audio/mix.wav
import numpy as np, soundfile as sf, json
SR = 48000; O = 1.0; T = 71.0          # voice starts 1 s in; total length
W = {}
for x in json.load(open('audio/words_new.json')): W.setdefault(x['w'].strip('.,').lower(), x['s'])
at = lambda w: W[w] + O                 # first time a word is spoken, on the final timeline
def load(n):
    a, sr = sf.read(f'audio/sfx_{n}.wav' if n != 'vo' else 'audio/vo.wav', dtype='float32')
    if a.ndim > 1: a = a.mean(1)
    assert sr == SR, (n, sr); return a
db = lambda d: 10 ** (d / 20)
out = np.zeros(int(T * SR), np.float32)
def put(n, t, gain_db, fade_out=None, max_len=None):
    a = load(n).copy()
    if max_len: a = a[: int(max_len * SR)]
    if fade_out: k = int(fade_out * SR); a[-k:] *= np.linspace(1, 0, k)
    s = int(t * SR); e = min(len(out), s + len(a)); out[s:e] += a[: e - s] * db(gain_db)

vo = load('vo'); vo_t = np.zeros_like(out); s = int(O * SR); vo_t[s:s + len(vo)] = vo[: len(out) - s]
vo_t = vo_t / (np.abs(vo_t).max() + 1e-9) * db(-3)

# marker squeaks while the hand draws (clip windows on the final timeline)
for a, b in [(0.4, 9.6), (15.2, 22.8), (27.4, 35.0), (39.8, 46.2), (46.8, 54.2), (54.8, 61.5)]:
    t = a
    while t < b - 0.5: put('squeak', t, -27, fade_out=0.3, max_len=min(3.0, b - t)); t += 3.0

put('riser', 0.0, -22)
put('whoosh', at('brain') - 0.2, -18); put('pop', at('brain'), -16)
for i, w in enumerate(['three', 'main', 'parts']): put('tap', at(w), -12)
put('pop', at('cerebrum'), -15); put('pop', at('cortex'), -15)
for i, w in enumerate(['frontal', 'parietal', 'temporal', 'occipital']): put(f'chime{i}', at(w), -17)
put('pop', at('cerebellum'), -15)
put('pop', at('brainstem'), -15); put('pop', at('spinal'), -16)
put('breath', at('breathing') - 0.35, -12)
put('heartbeat', at('heart') - 0.1, -6, fade_out=1.6, max_len=4.4)
put('whoosh', at('neurons') - 0.25, -18); put('pop', at('neurons'), -15); put('pop', at('86'), -15)
put('zap', at('electrical'), -13)
put('bubbles', at('chemical'), -14)
put('pop', at('synapse'), -14)
put('sparkle', at('billions'), -16)
for i, w in enumerate(['thought', 'memory', 'movement']): put(f'chime{i + 1}', at(w), -19)
put('whoosh', at('simplification'), -20)
put('chime0', T - 3.6, -16); put('chime3', T - 3.3, -20)

# music bed: present in the intro and outro, ducked under the voice
bed = load('bed')[: len(out)]; bed = np.pad(bed, (0, len(out) - len(bed)))
envv = np.abs(vo_t); k = int(0.25 * SR); envv = np.convolve(envv, np.ones(k) / k, 'same')
duck = np.clip(envv / 0.05, 0, 1)
level = db(-24) * (1 - duck) + db(-31) * duck
fade = np.ones(len(out)); fi = int(1.5 * SR); fade[:fi] = np.linspace(0, 1, fi); fo = int(2.5 * SR); fade[-fo:] = np.linspace(1, 0, fo)
mix = vo_t + out + bed * level * fade
mix = np.tanh(mix * 1.1) / np.tanh(1.1)            # gentle limiter
mix = mix / np.abs(mix).max() * db(-1)
sf.write('audio/mix.wav', np.stack([mix, mix], 1).astype(np.float32), SR)
print('mix', len(mix) / SR, 's')
