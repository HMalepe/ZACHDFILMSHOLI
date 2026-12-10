# Sound design for the brain explainer, synthesised in code (no samples, no licences).
#   python sfx.py  ->  audio/sfx_*.wav (48 kHz mono)
import numpy as np, soundfile as sf, os
SR = 48000
rng = np.random.default_rng(7)
os.makedirs("audio", exist_ok=True)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.2):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.exp(-np.linspace(0, 6, nr)); return e
def lp(x, k):  # one-pole low-pass, k in (0,1]
    y = np.zeros_like(x); acc = 0.0; k = np.broadcast_to(np.asarray(k, float), x.shape)
    for i, v in enumerate(x): acc += k[i] * (v - acc); y[i] = acc
    return y
def norm(x, peak=0.9): return x / (np.abs(x).max() + 1e-9) * peak
def save(name, x): sf.write(f"audio/sfx_{name}.wav", norm(x).astype(np.float32), SR)

# heartbeat: lub-dub, low sine thumps with a pitch drop
def thump(f0, d=0.16):
    t = t_(d); f = f0 * (1 + 1.5 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22)
beat = np.zeros(int(0.86 * SR)); lub, dub = thump(55), thump(68, 0.12) * 0.7
beat[:len(lub)] += lub; o = int(0.24 * SR); beat[o:o + len(dub)] += dub
save("heartbeat", np.tile(beat, 6))

# breath: in and out, band-limited noise with a swell
t = t_(2.6); n = rng.standard_normal(len(t))
b = lp(n, 0.08) - lp(n, 0.01)
sw = np.sin(np.pi * np.clip(t / 1.2, 0, 1)) * (t < 1.2) + 0.8 * np.sin(np.pi * np.clip((t - 1.35) / 1.25, 0, 1)) * (t >= 1.35)
save("breath", b * sw)

# electrical zap: buzzing saw sweep with crackle, travels left to right feel
t = t_(1.4); f = 90 + 900 * (t / 1.4) ** 1.6
saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
crk = (rng.random(len(t)) > 0.995) * rng.standard_normal(len(t)) * 3
save("zap", (lp(saw, 0.25) * 0.6 + lp(crk, 0.5)) * env(len(t), 0.03, 0.35))

# chemical messengers: soft bubbly pops at random pitches
x = np.zeros(int(2.4 * SR))
for k in range(14):
    s = int(rng.uniform(0, 2.1) * SR); d = 0.07; tt = t_(d); f0 = rng.uniform(500, 1100)
    p = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.8 * tt / d)) / SR) * np.exp(-tt * 45)
    x[s:s + len(p)] += p * rng.uniform(0.4, 1)
save("bubbles", x)

# sparkle network: shimmering bells, pentatonic
x = np.zeros(int(3.5 * SR)); notes = [523, 587, 659, 784, 880, 1047, 1175, 1319]
for k in range(22):
    s = int(rng.uniform(0, 2.6) * SR); d = 0.9; tt = t_(d); f0 = rng.choice(notes)
    p = (np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * 2.01 * f0 * tt)) * np.exp(-tt * 5)
    x[s:s + len(p)] += p * rng.uniform(0.2, 0.6)
save("sparkle", x)

# chime for labels / lobes (four pitches)
for i, f0 in enumerate([659, 784, 880, 1047]):
    tt = t_(1.2)
    c = (np.sin(2 * np.pi * f0 * tt) + 0.4 * np.sin(2 * np.pi * 2 * f0 * tt) + 0.15 * np.sin(2 * np.pi * 3.01 * f0 * tt)) * np.exp(-tt * 4.5)
    save(f"chime{i}", c * env(len(tt), 0.004, 0.3))

# tap (marker tap on board) and pop (label in)
tt = t_(0.08); save("tap", lp(rng.standard_normal(len(tt)), 0.35) * np.exp(-tt * 90) + 0.5 * np.sin(2 * np.pi * 180 * tt) * np.exp(-tt * 60))
tt = t_(0.12); save("pop", np.sin(2 * np.pi * np.cumsum(300 + 900 * np.exp(-tt * 40)) / SR) * np.exp(-tt * 35))

# whoosh and riser
t = t_(0.7); n = rng.standard_normal(len(t)); save("whoosh", (lp(n, 0.04 + 0.3 * np.sin(np.pi * t / 0.7))) * np.sin(np.pi * t / 0.7) ** 2)
t = t_(2.0); n = rng.standard_normal(len(t)); k = 0.01 + 0.25 * (t / 2) ** 2
y = np.zeros_like(n); acc = 0.0
for i, v in enumerate(n): acc += k[i] * (v - acc); y[i] = acc
save("riser", y * (t / 2) ** 2)

# marker squeak (fallback if the AI clips are silent): short filtered squeals
x = np.zeros(int(3.0 * SR))
for k in range(9):
    s = int(rng.uniform(0, 2.6) * SR); d = rng.uniform(0.12, 0.3); tt = t_(d); f0 = rng.uniform(1600, 2600)
    p = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.05 * np.sin(2 * np.pi * 9 * tt))) / SR) * np.sin(np.pi * tt / d) ** 2
    x[s:s + len(p)] += p * 0.15 + lp(rng.standard_normal(len(tt)), 0.3) * np.sin(np.pi * tt / d) ** 2 * 0.25
save("squeak", x)

# music bed: warm ambient pad, slow chord changes (Am - F - C - G), 72 s
D = 72.0; t = t_(D); bed = np.zeros_like(t)
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [130.8, 196, 261.6], [196, 246.9, 293.7]]
seg = 6.0
for i in range(int(D / seg)):
    s, e = int(i * seg * SR), int(min(D, (i + 1) * seg + 1.5) * SR); tt = t[: e - s]
    w = np.sin(np.pi * np.clip(tt / (seg + 1.5), 0, 1)) ** 1.5
    for f0 in chords[i % 4]:
        for det in (0.998, 1.002):
            bed[s:e] += np.sin(2 * np.pi * f0 * det * tt) * w * 0.12
bed += lp(rng.standard_normal(len(t)), 0.02) * 0.04
save("bed", bed)
print("sfx written")
