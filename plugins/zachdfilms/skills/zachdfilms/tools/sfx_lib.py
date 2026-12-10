#!/usr/bin/env python3
# Code-synthesised explainer sound library: free, no samples, no licences to track.
# Names follow references/sound-design/sound_effect_manifest_120.csv (the Explainer Sound Design Kit), so a cue sheet
# can say "SFX-081 heartbeat_soft" and get a sound now, then be swapped for a licensed recording later if wanted.
#   from sfx_lib import SR, make, marker_foley, piano_bed      (48 kHz mono float32 numpy arrays)
#   python sfx_lib.py OUTDIR        writes every sound as OUTDIR/<name>.wav to audition
# WARNING: the noise-based sounds (marker drag, rustle, whoosh, swipe, taps, ticks, cap clicks) sound synthetic: viewers
# heard them as "plastic swishing" and "clapping". Prefer the tonal ones (pops, chimes, pulses, piano). See SOUND_DESIGN.md.
import numpy as np
SR = 48000
_rng = np.random.default_rng(11)

def t_(d): return np.arange(int(d * SR)) / SR
def norm(x, peak=0.9): return (x / (np.abs(x).max() + 1e-9) * peak).astype(np.float32)
def env(n, a=0.005, r=0.2, curve=6):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.exp(-np.linspace(0, curve, nr)); return e
def lp(x, k):  # one-pole low-pass; k may be a scalar or per-sample array in (0, 1]
    k = np.broadcast_to(np.asarray(k, float), x.shape); y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += k[i] * (x[i] - acc); y[i] = acc
    return y
def hp(x, k): return x - lp(x, k)
def bp(x, lo, hi): return lp(hp(x, lo), hi)
def noise(d): return _rng.standard_normal(int(d * SR))
def sine_sweep(f0, f1, d, curve=1.0):
    t = t_(d); f = f0 + (f1 - f0) * (t / d) ** curve; return np.sin(2 * np.pi * np.cumsum(f) / SR)
def reverb(x, size=0.35, mix=0.25):  # small comb + allpass room
    y = np.copy(x)
    for dly, g in [(1557, .5), (1617, .48), (1491, .47), (1422, .46)]:
        d = int(dly * size * 2); b = np.zeros(len(x) + d); b[:len(x)] = x
        for i in range(d, len(b)): b[i] += g * b[i - d]
        y = y + b[:len(x)] * .25
    return x * (1 - mix) + y * mix

# ---------- 01 drawing & writing
def whiteboard_marker_continuous(d=1.0, speed=1.0):
    """felt tip dragging on a whiteboard: band-limited grain with stroke-speed flutter"""
    n = noise(d); g = bp(n, 0.05, 0.45) * 0.8 + bp(n, 0.2, 0.9) * 0.25
    flutter = 0.7 + 0.3 * np.sin(2 * np.pi * (7 + 5 * speed) * t_(d) + _rng.uniform(0, 6))
    return g * flutter * env(len(g), 0.015, 0.05)
def whiteboard_marker_squeak(d=0.18):
    t = t_(d); f0 = _rng.uniform(1800, 2600)
    s = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.04 * np.sin(2 * np.pi * 11 * t))) / SR)
    return (s * 0.35 + bp(noise(d), .2, .6) * .3) * np.sin(np.pi * t / d) ** 2
def whiteboard_marker_start(): return np.concatenate([marker_tap(), whiteboard_marker_continuous(0.12) * .8])
def marker_tap():
    t = t_(0.05); return bp(noise(0.05), .1, .7) * np.exp(-t * 120) + .4 * np.sin(2 * np.pi * 900 * t) * np.exp(-t * 90)
def marker_cap_off():
    t = t_(0.09); c = bp(noise(0.09), .25, .95) * np.exp(-t * 140)
    pop = np.sin(2 * np.pi * np.cumsum(1400 - 700 * t / .09) / SR) * np.exp(-t * 80) * .5
    return c + pop
def marker_cap_on():
    out = np.zeros(int(0.14 * SR)); a = marker_cap_off() * .7; out[:len(a)] += a
    t = t_(0.05); k = bp(noise(0.05), .3, .95) * np.exp(-t * 200); s = int(0.07 * SR); out[s:s + len(k)] += k; return out
def marker_place_desk():
    t = t_(0.25); return bp(noise(0.25), .02, .3) * np.exp(-t * 30) + .5 * np.sin(2 * np.pi * 140 * t) * np.exp(-t * 40)
def highlighter_swipe(d=0.45): return bp(noise(d), .08, .7) * np.sin(np.pi * t_(d) / d) ** 1.5
def whiteboard_underline(): return whiteboard_marker_continuous(0.35, 1.6)

# ---------- 02 paper & desk / 05 human foley
def paper_rustle_light(d=0.6):
    x = np.zeros(int(d * SR))
    for _ in range(int(14 * d)):
        s = int(_rng.uniform(0, d - .04) * SR); g = bp(noise(.04), .15, .9) * np.exp(-t_(.04) * 60); x[s:s + len(g)] += g * _rng.uniform(.3, 1)
    return x
def sleeve_rustle(d=0.5): return bp(noise(d), .01, .12) * np.sin(np.pi * t_(d) / d) ** 2
def natural_room_tone(d=10.0): return lp(noise(d), .004) * 1.0 + lp(noise(d), .03) * .15
def finger_tap_page():
    t = t_(0.06); return lp(noise(.06), .35) * np.exp(-t * 90) + .5 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 60)

# ---------- 03 animation & transitions
def soft_pop():
    t = t_(0.12); return np.sin(2 * np.pi * np.cumsum(300 + 900 * np.exp(-t * 40)) / SR) * np.exp(-t * 35)
def diagram_node_pop():
    t = t_(0.07); f = _rng.uniform(900, 1500); return np.sin(2 * np.pi * np.cumsum(f * (1 + .6 * np.exp(-t * 60))) / SR) * np.exp(-t * 60)
def tiny_click():
    t = t_(0.02); return bp(noise(.02), .4, .99) * np.exp(-t * 400)
def soft_tick():
    t = t_(0.05); return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 110) + .3 * lp(noise(.05), .3) * np.exp(-t * 150)
def gentle_chime(f0=880):
    t = t_(1.6); c = sum(a * np.sin(2 * np.pi * f0 * m * t) * np.exp(-t * dcy) for m, a, dcy in [(1, 1, 3), (2.01, .35, 5), (3.02, .12, 7), (4.2, .05, 9)])
    return reverb(c * env(len(t), .003, .3), .3, .25)
def highlight_sparkle(d=1.2):
    x = np.zeros(int(d * SR)); notes = [1568, 1760, 2093, 2349, 2637, 3136]
    for _ in range(16):
        s = int(_rng.uniform(0, d - .5) * SR); f = _rng.choice(notes); tt = t_(.5)
        p = np.sin(2 * np.pi * f * tt) * np.exp(-tt * 9); x[s:s + len(p)] += p * _rng.uniform(.2, .6)
    return reverb(x, .25, .3)
def atom_shimmer(d=2.0): return highlight_sparkle(d) * .8
def soft_whoosh_short(d=0.45):
    t = t_(d); k = .02 + .25 * np.sin(np.pi * t / d) ** 2; return lp(noise(d), k) * np.sin(np.pi * t / d) ** 2
def whoosh_medium(): return soft_whoosh_short(0.8)
def zoom_whoosh(d=0.7):
    t = t_(d); k = .01 + .2 * (t / d) ** 1.5; return lp(noise(d), k) * np.sin(np.pi * (t / d) ** .7) ** 2
def whoosh_rise(d=1.2): t = t_(d); return lp(noise(d), .01 + .3 * (t / d) ** 2) * (t / d) ** 2
def riser_short(d=1.6):
    t = t_(d); return (lp(noise(d), .01 + .25 * (t / d) ** 2) * .6 + sine_sweep(220, 660, d, 2) * .15) * (t / d) ** 2.2
def reverse_swell(d=1.0): return gentle_chime(660)[: int(d * SR)][::-1] * np.linspace(0, 1, int(d * SR)) ** 2
def arrow_swipe(d=0.3): t = t_(d); return bp(noise(d), .05, .5) * np.sin(np.pi * t / d) ** 3
def low_impact_soft():
    t = t_(0.6); return np.sin(2 * np.pi * np.cumsum(90 * (1 + 1.2 * np.exp(-t * 25))) / SR) * np.exp(-t * 7) + lp(noise(.6), .05) * np.exp(-t * 20) * .3
def draw_complete(): return gentle_chime(1047) * .6 + gentle_chime(1319)[: int(1.6 * SR)] * .3
def focus_ping(): return gentle_chime(1760) * np.exp(-t_(1.6) * 2)

# ---------- 04 educational & subject
def heartbeat_soft(beats=5, bpm=68):
    per = 60 / bpm; out = np.zeros(int(per * beats * SR))
    def thump(f0, d=.16):
        t = t_(d); f = f0 * (1 + 1.5 * np.exp(-t * 40)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22)
    for b in range(beats):
        s = int(b * per * SR); l = thump(55); out[s:s + len(l)] += l; d2 = thump(68, .12) * .7; o = s + int(.24 * SR); out[o:o + len(d2)] += d2
    return lp(out, .2)
def breath_inhale(d=1.3): t = t_(d); return (lp(noise(d), .08) - lp(noise(d), .01)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.2 * (t / d) ** .5
def breath_exhale(d=1.5): t = t_(d); return (lp(noise(d), .06) - lp(noise(d), .008)) * np.sin(np.pi * t / d) * (1 - t / d) ** .5
def electronic_pulse(f0=440):
    t = t_(0.35); s = np.sin(2 * np.pi * np.cumsum(f0 * (1 + .5 * np.exp(-t * 30))) / SR) * np.exp(-t * 12)
    return s + .25 * np.sign(np.sin(2 * np.pi * f0 * 2 * t)) * np.exp(-t * 30) * .3
def electrical_hum_soft(d=2.0):
    t = t_(d); return (np.sin(2 * np.pi * 100 * t) + .4 * np.sin(2 * np.pi * 200 * t) + .15 * bp(noise(d), .05, .3)) * env(len(t), .3, .4)
def liquid_drop():
    t = t_(0.18); return np.sin(2 * np.pi * np.cumsum(700 + 1300 * (t / .18) ** .5) / SR) * np.exp(-t * 28)
def water_bubble(d=1.2, n=10):
    x = np.zeros(int(d * SR))
    for _ in range(n):
        s = int(_rng.uniform(0, d - .1) * SR); tt = t_(.07); f0 = _rng.uniform(500, 1100)
        p = np.sin(2 * np.pi * np.cumsum(f0 * (1 + .8 * tt / .07)) / SR) * np.exp(-tt * 45); x[s:s + len(p)] += p * _rng.uniform(.4, 1)
    return x
def heart_monitor_beep(): t = t_(0.16); return np.sin(2 * np.pi * 1000 * t) * env(len(t), .005, .05)
def data_beep_pair():
    a = heart_monitor_beep() * .7; out = np.zeros(int(.35 * SR)); out[:len(a)] += a; o = int(.17 * SR); out[o:o + len(a)] += a * .8; return out
def clock_tick_soft(): return soft_tick() * .8
def success_tone_soft(): x = gentle_chime(784) * .6; y = gentle_chime(1175) * .5; o = int(.12 * SR); x[o:] += y[: len(x) - o]; return x
def magnify_ping(): return focus_ping()

# ---------- 07 music beds (minimal, ducked under the voice by the mixer)
def _piano_note(f, d=3.0, vel=.6):
    t = t_(d); x = sum(a * np.sin(2 * np.pi * f * m * t * (1 + .0004 * m * m)) * np.exp(-t * (1.1 + m * .9)) for m, a in [(1, 1), (2, .45), (3, .22), (4, .1), (5, .05)])
    hammer = lp(noise(.01), .5) * .05; x[:len(hammer)] += hammer
    return x * vel * env(len(t), .004, .4, 4)
def minimal_piano_loop(d=72.0, bpm=66, chords=((57, 60, 64, 69), (53, 57, 60, 65), (48, 55, 60, 64), (55, 59, 62, 67))):
    """medical / reflective education: sparse broken chords, soft room (kit music direction)"""
    beat = 60 / bpm; out = np.zeros(int(d * SR)); mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    i = 0; t = 0.0
    while t < d - 3:
        ch = chords[(i // 8) % len(chords)]; step = i % 8
        notes = [ch[0] - 12] if step == 0 else [ch[[1, 2, 3, 2, 1, 2, 3, 2][step]]]
        for m in notes:
            nt = _piano_note(mtof(m), 3.0, .55 if step == 0 else .32 * _rng.uniform(.8, 1.1)); s = int(t * SR); e = min(len(out), s + len(nt)); out[s:e] += nt[: e - s]
        t += beat; i += 1
    return reverb(out, .45, .35)
def ambient_science_bed(d=72.0):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * t + np.sin(2 * np.pi * .07 * t) * 2) for f in (110, 164.8, 220, 329.6)) * .2
    return x * (0.6 + .4 * np.sin(2 * np.pi * t / 16) ** 2) + lp(noise(d), .01) * .2

# ---------- helpers for timeline-driven foley
def marker_foley(activity, fps, squeak_every=7.0):
    """continuous marker drag that follows a per-frame ink-activity curve (0..1) from ink_track.py, plus rare squeaks"""
    n = int(len(activity) / fps * SR); a = np.interp(np.arange(n) / SR * fps, np.arange(len(activity)), activity)
    a = lp(a, .0015); g = (a > .04).astype(float); a = a * lp(g, .002)
    bed = whiteboard_marker_continuous(n / SR, 1.0)[:n]; bed = np.pad(bed, (0, n - len(bed)))
    out = bed * np.clip(a * 1.6, 0, 1) ** .8
    t, last = 0.0, -9.0
    for i in range(0, len(activity), int(fps / 2)):
        if activity[i] > .5 and i / fps - last > squeak_every * _rng.uniform(.6, 1.4):
            sq = whiteboard_marker_squeak(_rng.uniform(.12, .25)) * .5; s = int(i / fps * SR); out[s:s + len(sq)] += sq[: len(out) - s]; last = i / fps
    return out

LIB = {k: v for k, v in dict(globals()).items() if callable(v) and not k.startswith('_') and k not in
       ('t_', 'norm', 'env', 'lp', 'hp', 'bp', 'noise', 'sine_sweep', 'reverb', 'marker_foley')}
def make(name, **kw): return LIB[name](**kw).astype(np.float32)

if __name__ == '__main__':
    import sys, os, soundfile as sf
    out = sys.argv[1] if len(sys.argv) > 1 else 'sfx_preview'; os.makedirs(out, exist_ok=True)
    for k, f in LIB.items():
        if k in ('minimal_piano_loop', 'ambient_science_bed'): x = f(d=12.0)
        elif k == 'natural_room_tone': x = f(3.0)
        else: x = f()
        sf.write(f'{out}/{k}.wav', norm(x), SR)
    print(len(LIB), 'sounds ->', out)
