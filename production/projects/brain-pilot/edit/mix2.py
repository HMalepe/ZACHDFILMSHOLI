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

# 1) marker foley from the picture, plus a cap click before the first stroke
ink = json.load(open('audio/ink.json'))
act = np.array(ink['ink']); fps = ink['fps']
for b in [9.67, 15.0, 23.03, 26.0, 32.2, 33.4, 39.6, 46.43, 54.47]:      # mask cut points (the picture jumps, not ink)
    act[max(0, int((b - .25) * fps)):int((b + .25) * fps)] = 0
mf = marker_foley(np.clip(act, 0, 1), fps); mf = np.pad(mf, (0, max(0, N - len(mf))))[:N]
mf = norm(mf, 1.0) * db(-17)
mot = np.interp(np.arange(N) / SR * fps, np.arange(len(ink['motion'])), ink['motion'])
sleeve = make('sleeve_rustle', d=T)[:N]; sleeve = norm(sleeve, 1.0) * db(-38) * lp(mot, .0005)
put(make('marker_cap_off'), 0.12, -13)

# 2) accents on words (kept sparse)
for w in ['three', 'main', 'parts']: put(make('finger_tap_page'), at(w), -17)
put(make('soft_pop'), at('cerebrum'), -21); put(make('soft_pop'), at('cortex'), -22)
for i, w in enumerate(['frontal', 'parietal', 'temporal', 'occipital']): put(gentle_chime([659, 784, 880, 1047][i]), at(w), -21)
for w in ['brainstem', 'spinal']: put(make('soft_pop'), at(w), -22)
put(make('soft_pop'), 33.5, -22)                                        # cerebellum label
put(make('breath_inhale'), at('breathing') - .45, -15); put(make('breath_exhale'), at('breathing') + .75, -17)
put(heartbeat_soft(6, 68), at('heart') - .12, -7, fade=1.6)
put(make('diagram_node_pop'), at('neurons'), -19); put(highlight_sparkle(1.0), at('86'), -26)
put(make('electronic_pulse', f0=520), at('electrical'), -15); put(make('electrical_hum_soft', d=2.2), at('electrical') - .2, -31)
put(water_bubble(1.6, 12), at('chemical'), -19); put(make('focus_ping'), at('synapse'), -25)

# 3) the code-drawn ending (net.js timings, hold starts at 54.47)
H0 = 54.47
for r in range(6):
    put(make('electronic_pulse', f0=440 + 40 * r), H0 + .05 + r * 1.1, -23)
    for d in range(3): put(make('liquid_drop'), H0 + .95 + r * 1.1 + d * .08, -29)
put(make('atom_shimmer', d=2.2), at('billions'), -25)
for i in range(26): put(make('diagram_node_pop'), H0 + 1.81 + i * .04, -33)
for w in ['thought', 'memory', 'movement']: put(make('soft_tick'), at(w), -20)
for i in range(4): put(make('arrow_swipe'), H0 + 9.41 + i * .45, -24)
put(make('draw_complete'), H0 + 9.41 + 4 * .45 + .9, -19)

# 4) camera moves (compose.py CAM keys) get a barely-there zoom whoosh
for t0 in [9.7, 33.5, 43.7, 52.3, 54.9]: put(make('zoom_whoosh'), t0, -29)

# 5) end: cap on, marker down, audio logo
put(make('marker_cap_on'), 67.35, -15); put(make('marker_place_desk'), 67.75, -17)
put(make('low_impact_soft'), 68.25, -13); put(make('success_tone_soft'), 68.35, -15)

# beds: room tone + minimal piano (ducked)
room = norm(natural_room_tone(T)[:N], 1.0) * db(-50)
piano = norm(minimal_piano_loop(T)[:N], 1.0)
duck = db(-28) * speaking + db(-21) * (1 - speaking)
fade = np.ones(N); fi = int(2 * SR); fade[:fi] = np.linspace(0, 1, fi); fo = int(3 * SR); fade[-fo:] = np.linspace(1, 0, fo)
piano = piano * duck * fade
# soften foley highs under speech (keep narration on top)
foley = fx + mf + sleeve
soft = lp(foley, .25); foley = foley * (1 - .5 * speaking) + soft * (.5 * speaking)
mix = voice + foley + piano + room
mix = np.tanh(mix * 1.15) / np.tanh(1.15); mix = mix / np.abs(mix).max() * db(-1)
sf.write('audio/mix.wav', np.stack([mix, mix], 1).astype(np.float32), SR)
print('mix v2', T, 's')
