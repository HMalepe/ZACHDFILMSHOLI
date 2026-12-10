# Sound design v3 (clean): v2 minus every noise-based sound. The user heard v2's marker foley, rustle and
# whooshes as "plastic swishing" and the taps, ticks and cap clicks as "clapping". Only tonal cues remain.
# Former v2 header:
# Sound design v2, built from the Explainer Sound Design Kit rules (references/sound-design in the skill):
#  - marker foley follows the actual strokes (tools/ink_track.py), never a loop under unrelated movement
#  - cap off at the start, cap on and marker set down at the end; quiet room tone under everything
#  - medical-education music direction: minimal ambient piano, ducked under the voice
#  - chimes only on meaningful moments; small pops and ticks for labels; subject sounds where the picture supports them
#  - foley high end is softened while William speaks so the narration stays clear
#   python mix2.py  ->  audio/mix.wav     (kit venv python)
import sys, json, numpy as np, soundfile as sf
sys.path.insert(0, '../../../../plugins/zachdfilms/skills/zachdfilms/tools')
from sfx_lib import SR, make, marker_foley, lp, natural_room_tone, minimal_piano_loop, norm, heartbeat_soft, gentle_chime, water_bubble, highlight_sparkle
O, T = 1.0, 71.0
N = int(T * SR)
W = {}
for x in json.load(open('audio/words_new.json')): W.setdefault(x['w'].strip('.,').lower(), x['s'] + O)
at = lambda w: W[w]
db = lambda d: 10 ** (d / 20)
fx = np.zeros(N, np.float32)
def put(x, t, g, fade=None):
    x = norm(x, 1.0).astype(np.float32)
    if fade: k = int(fade * SR); x[-k:] *= np.linspace(1, 0, k)
    s = int(t * SR); e = min(N, s + len(x))
    if e > s: fx[s:e] += x[: e - s] * db(g)

# voice
vo, sr = sf.read('audio/vo.wav', dtype='float32'); vo = vo.mean(1) if vo.ndim > 1 else vo
assert sr == SR
voice = np.zeros(N, np.float32); s = int(O * SR); voice[s:s + len(vo)] = vo[: N - s]
voice = voice / np.abs(voice).max() * db(-3)
venv = np.convolve(np.abs(voice), np.ones(int(.2 * SR)) / int(.2 * SR), 'same'); speaking = np.clip(venv / .04, 0, 1)

# accents on words: tonal only (sine pops, chimes, pulses), sparse
for w, f in [('three', 0), ('main', 0), ('parts', 0)]: put(make('soft_pop'), at(w), -25)
put(make('soft_pop'), at('cerebrum'), -23); put(make('soft_pop'), at('cortex'), -24)
for i, w in enumerate(['frontal', 'parietal', 'temporal', 'occipital']): put(gentle_chime([659, 784, 880, 1047][i]), at(w), -22)
for w in ['brainstem', 'spinal']: put(make('soft_pop'), at(w), -24)
put(make('soft_pop'), 33.5, -24)                                        # cerebellum label
hb = lp(heartbeat_soft(6, 68), .03)                                     # low-passed: a soft thump, no click
put(hb, at('heart') - .12, -8, fade=1.6)
put(make('diagram_node_pop'), at('neurons'), -21); put(highlight_sparkle(1.0), at('86'), -28)
put(make('electronic_pulse', f0=520), at('electrical'), -17)
put(water_bubble(1.6, 12), at('chemical'), -21); put(make('focus_ping'), at('synapse'), -26)

# the code-drawn ending (net.js timings, hold starts at 54.47): gentle pulses, no bursts
H0 = 54.47
for r in range(6): put(make('electronic_pulse', f0=440 + 40 * r), H0 + .05 + r * 1.1, -25)
put(make('atom_shimmer', d=2.2), at('billions'), -27)
for w, f in zip(['thought', 'memory', 'movement'], [784, 880, 988]): put(gentle_chime(f), at(w), -26)
put(make('draw_complete'), H0 + 9.41 + 4 * .45 + .9, -21)

# end: audio logo
put(make('success_tone_soft'), 68.35, -15)

# bed: minimal piano (ducked)
piano = norm(minimal_piano_loop(T)[:N], 1.0)
duck = db(-28) * speaking + db(-21) * (1 - speaking)
fade = np.ones(N); fi = int(2 * SR); fade[:fi] = np.linspace(0, 1, fi); fo = int(3 * SR); fade[-fo:] = np.linspace(1, 0, fo)
piano = piano * duck * fade
soft = lp(fx, .25); fx = fx * (1 - .5 * speaking) + soft * (.5 * speaking)   # keep narration on top
mix = voice + fx + piano
mix = np.tanh(mix * 1.15) / np.tanh(1.15); mix = mix / np.abs(mix).max() * db(-1)
sf.write('audio/mix.wav', np.stack([mix, mix], 1).astype(np.float32), SR)
print('mix v3', T, 's')
