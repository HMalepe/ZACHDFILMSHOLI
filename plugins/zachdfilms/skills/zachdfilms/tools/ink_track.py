#!/usr/bin/env python3
# Finds when a hand-drawn video is actually laying down ink, frame by frame, so marker foley starts and stops with the
# visible stroke (the sound kit's first rule).  Works on whiteboard / paper footage: dark lines on a light surface.
#   ink_track.py video.mp4 out.json [--skip a:b,c:d]     skip = time ranges with camera moves (zooms shift every pixel)
# out.json: {"fps": 30, "ink": [...per-frame new-ink amount 0..1...], "motion": [...per-frame hand motion 0..1...]}
# How: a pixel counts as ink once it has been dark for the next 8 frames (a moving sleeve or hand is not persistent).
import sys, json, subprocess, numpy as np
src, out = sys.argv[1], sys.argv[2]
skip = []
if '--skip' in sys.argv:
    for r in sys.argv[sys.argv.index('--skip') + 1].split(','):
        a, b = r.split(':'); skip.append((float(a), float(b)))
W, H, FPS, K = 320, 180, 30, 8
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps={FPS},scale={W}:{H},format=gray', '-f', 'rawvideo', '-'],
                     capture_output=True, check=True).stdout
f = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
n = len(f)
dark = f < 90
persist = np.zeros_like(dark)
for i in range(n - K): persist[i] = dark[i:i + K].all(0)
persist[n - K:] = persist[n - K - 1]
new = np.zeros(n); mot = np.zeros(n)
for i in range(1, n):
    new[i] = (persist[i] & ~persist[i - 1]).sum()
    mot[i] = (np.abs(f[i] - f[i - 1]) > 18).mean()
for a, b in skip: new[int(a * FPS):int(b * FPS)] = 0
# smooth and normalise to 0..1 (robust to outliers)
k = np.ones(5) / 5; new = np.convolve(new, k, 'same'); mot = np.convolve(mot, k, 'same')
new = np.clip(new / (np.percentile(new[new > 0], 95) if (new > 0).any() else 1), 0, 1)
mot = np.clip(mot / (np.percentile(mot, 98) or 1), 0, 1)
json.dump({'fps': FPS, 'ink': [round(x, 3) for x in new], 'motion': [round(x, 3) for x in mot]}, open(out, 'w'))
print(f'{n} frames, inking {100 * (new > 0.08).mean():.0f}% of the time')
