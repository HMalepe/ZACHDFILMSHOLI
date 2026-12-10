# 9:16 cut (1080x1920) of the brain explainer, from the same base cut, labels and audio mix as the 16:9 master.
# Layout: title band on top, the board in the middle (a virtual camera crops it and follows the drawing), captions below.
#   python3 compose_vertical.py  ->  brain-explainer_vertical.mp4      (run compose.py once first: it makes labels/)
# Safe zones for TikTok / Reels / Shorts: everything important sits inside y 220-1520.
import json, subprocess, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SW, SH = 1920, 1080              # source board
VW, VH = 1080, 1920              # vertical canvas
T, O, FPS = 71.0, 1.0, 30
SLOT_CY = 880                    # board slot centre on the canvas (slot is 1080 wide, up to 1080 tall: y 340-1420)
END_CARD = T - 3.0
words = json.load(open('audio/words_new.json'))
first = {}
for x in words: first.setdefault(x['w'].strip('.,').lower(), x['s'] + O)
at = lambda w: round(first[w], 2)

# ---- labels in SOURCE coordinates, moved so each sits inside the vertical crop while it is on screen
L = [
 ('brain', 'ink', 420, 92, at('brain'), 7.2),
 ('three', 'note', 880, 60, at('three'), 9.0),
 ('cerebrum', 'tag', 330, 140, at('cerebrum'), 26.0),
 ('cortex', 'ink', 500, 760, at('cortex'), 15.2),
 ('frontal', 'tag', 400, 330, at('frontal'), 26.0),
 ('parietal', 'tag', 720, 290, at('parietal'), 26.0),
 ('temporal', 'tag', 560, 615, at('temporal'), 26.0),
 ('occipital', 'tag', 900, 480, at('occipital'), 26.0),
 ('lobesnote', 'note', 650, 40, at('lobes'), 26.0),
 ('brainstem', 'tag', 390, 760, at('brainstem'), 39.4),
 ('spinal', 'tag', 390, 850, at('spinal'), 39.4),
 ('cerebellum', 'tag', 900, 930, 33.5, 39.4),
 ('auto', 'note', 380, 990, at('breathing'), 39.4),
 ('neuron', 'tag', 1040, 48, at('neurons'), 61.3),
 ('billion', 'note', 1060, 700, at('86'), 47.0),
 ('signal', 'ink', 1180, 330, at('electrical'), 48.9),
 ('axon', 'tag', 1330, 196, at('axon'), 52.7),
 ('synapse', 'tag', 1020, 395, at('synapse'), 61.3),
 ('chem', 'ink', 1170, 612, at('chemical'), 57.0),
 ('networks', 'tag', 420, 150, at('networks'), 68.0),
 ('simple', 'note', 380, 980, at('simplification'), 68.0),
]

# ---- vertical camera: (time, centre x, centre y, crop width). Crop height = min(width, 1080); wider crops letterbox
# into the slot. Same playbook sequence as the master: wide, push in on what is named, pull out for the network.
VCAM = [(0, 660, 540, 1080), (9.6, 660, 540, 1080), (11.2, 650, 480, 860), (14.3, 650, 480, 860),
        (15.0, 660, 500, 1000), (26.0, 660, 500, 1000), (27.0, 700, 540, 1080), (33.4, 700, 540, 1080),
        (34.8, 760, 650, 860), (39.0, 760, 650, 860), (40.0, 760, 540, 1080), (41.5, 760, 540, 1080),
        (43.0, 1240, 420, 1000), (52.2, 1240, 420, 1000), (53.3, 1250, 400, 800), (54.7, 1250, 400, 800),
        (56.2, 1030, 520, 1480), (61.0, 1030, 520, 1480), (62.5, 690, 580, 1000), (71.0, 690, 580, 1000)]
def cam(t):
    for (t0, *a), (t1, *b) in zip(VCAM, VCAM[1:]):
        if t < t1:
            u = max(0.0, (t - t0) / (t1 - t0)); u = u * u * (3 - 2 * u)
            return [p + (q - p) * u for p, q in zip(a, b)]
    return VCAM[-1][1:]
def region(t):
    cx, cy, w = cam(t); h = min(w, SH)
    x0 = min(max(cx - w / 2, 0), SW - w); y0 = min(max(cy - h / 2, 0), SH - h)
    return x0, y0, w, h

def check_labels():  # every label fully inside the crop for its whole time on screen
    bad = []
    for lid, _, x, y, a, b in L:
        lw, lh = Image.open(f'labels/{lid}.png').size
        for t in np.arange(a + .3, b - .3, 1 / FPS):
            x0, y0, w, h = region(t)
            if x < x0 or y < y0 or x + lw > x0 + w or y + lh > y0 + h: bad.append((lid, round(float(t), 2))); break
    return bad
bad = check_labels()
print('labels outside the crop:', bad or 'none')
import sys
if 'check' in sys.argv: sys.exit()

# ---- stage: base cut + labels at source size (no camera, no captions)
inp = ['-i', 'pieces/base.mp4']
fl = [f"[0:v]tpad=stop_mode=clone:stop_duration=5,trim=0:{T},setpts=PTS-STARTPTS,format=yuv420p[v0]"]
cur, n = 'v0', 1
for lid, _, x, y, a, b in L:
    inp += ['-loop', '1', '-t', str(T), '-i', f'labels/{lid}.png']
    fl.append(f"[{n}:v]format=rgba,fade=in:st={a}:d=0.25:alpha=1,fade=out:st={b - 0.3}:d=0.3:alpha=1[l{n}]")
    fl.append(f"[{cur}][l{n}]overlay={x}:{y}:enable='between(t,{a},{b})'[v{n}]"); cur = f'v{n}'; n += 1
open('pieces/graph_v.txt', 'w').write(';\n'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex_script', 'pieces/graph_v.txt', '-map', f'[{cur}]',
                '-t', str(T), '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', 'pieces/stage_v.mp4'], check=True)

# ---- title band (text drawn with Poppins, the house font)
F = lambda w, s: ImageFont.truetype(f'fonts/Poppins-{w}.ttf', s)
title = Image.new('RGBA', (VW, 220), (0, 0, 0, 0)); d = ImageDraw.Draw(title)
logo = Image.open('wm.png').convert('RGBA'); logo = logo.resize((int(logo.width * 84 / logo.height), 84), Image.LANCZOS)
l1, l2 = 'How your brain', 'actually works'
f1 = F('600', 66)
title.alpha_composite(logo, (64, 24))
d.text((64 + logo.width + 26, 6), l1, font=f1, fill=(34, 28, 34, 255))
d.text((64 + logo.width + 26, 84), l2, font=f1, fill=(108, 63, 222, 255))
title.save('pieces/title_v.png')

# ---- frames: crop the stage with the camera, feather the edges into a canvas of the board's own colour
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', 'pieces/stage_v.mp4', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS),
                        '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', 'pieces/board_v.mp4'], stdin=subprocess.PIPE)
FE = 70
def feather(w, h):
    yy = np.minimum(np.arange(h), np.arange(h)[::-1])[:, None]; xx = np.minimum(np.arange(w), np.arange(w)[::-1])[None, :]
    m = np.clip(np.minimum(yy, xx * 9) / FE, 0, 1)        # soft top and bottom, near-hard sides (they meet the screen edge)
    return (m * m * (3 - 2 * m))[..., None]
bg = None; nf = int(T * FPS); i = 0
while i < nf:
    raw = dec.stdout.read(SW * SH * 3)
    if len(raw) < SW * SH * 3: break
    t = i / FPS
    fr = np.frombuffer(raw, np.uint8).reshape(SH, SW, 3)
    x0, y0, w, h = region(t)
    oh = int(round(VW * h / w)); oh += oh % 2
    crop = Image.fromarray(fr).resize((VW, oh), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h))
    c = np.asarray(crop).astype(np.float32)
    edge = np.concatenate([c[:6].reshape(-1, 3), c[-6:].reshape(-1, 3)]).mean(0)
    bg = edge if bg is None else bg * .96 + edge * .04            # smoothed so the canvas never flickers
    canvas = np.empty((VH, VW, 3), np.float32); canvas[:] = bg
    top = SLOT_CY - oh // 2; m = feather(VW, oh)
    canvas[top:top + oh] = c * m + canvas[top:top + oh] * (1 - m)
    enc.stdin.write(np.clip(canvas, 0, 255).astype(np.uint8).tobytes()); i += 1
enc.stdin.close(); enc.wait(); dec.wait()
print('frames', i)

# ---- captions (same chunks as the master), below the board
chunks, cur_ = [], []
for k, x in enumerate(words):
    cur_.append(x)
    if x['w'][-1] in '.,?' or len(cur_) >= 5 or k == len(words) - 1 or words[k + 1]['line'] != x['line']:
        chunks.append(cur_); cur_ = []
def ts(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h}:{m:02d}:{s:05.2f}"
ev = []
for k, ch in enumerate(chunks):
    a = ch[0]['s'] + O; b = (chunks[k + 1][0]['s'] + O) if k + 1 < len(chunks) else ch[-1]['e'] + O + 0.6
    b = min(b, ch[-1]['e'] + O + 0.6)
    ev.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{' '.join(x['w'] for x in ch)}")
open('captions_v.ass', 'w').write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: {VW}
PlayResY: {VH}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins SemiBold,62,&H00FFFFFF,&H00FFFFFF,&H22221C22,&H22221C22,0,0,0,0,100,100,0,0,3,16,0,8,90,90,1460,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n')

# ---- final: board + title + captions + end card + audio
card = Image.new('RGB', (VW, VH), (236, 236, 238)); card.save('pieces/card_v.png')
inp = ['-i', 'pieces/board_v.mp4', '-i', 'audio/mix.wav', '-loop', '1', '-t', str(T), '-i', 'pieces/title_v.png',
       '-loop', '1', '-t', str(T), '-i', 'pieces/card_v.png', '-loop', '1', '-t', str(T), '-i', 'logo_big.png',
       '-loop', '1', '-t', str(T), '-i', 'labels/brandname.png']
fl = ["[0:v][2:v]overlay=0:150[a]",
      "[a]ass=captions_v.ass:fontsdir=fonts[b]",
      f"[3:v]format=rgba,fade=in:st={END_CARD}:d=0.6:alpha=1[card]",
      f"[b][card]overlay=0:0:enable='gte(t,{END_CARD})'[c]",
      f"[4:v]format=rgba,fade=in:st={END_CARD + 0.4}:d=0.6:alpha=1[lg]",
      f"[c][lg]overlay=(W-w)/2:(H-h)/2-90:enable='gte(t,{END_CARD})'[d]",
      f"[5:v]format=rgba,fade=in:st={END_CARD + 0.7}:d=0.6:alpha=1[bn]",
      f"[d][bn]overlay=(W-w)/2:(H/2)+130:enable='gte(t,{END_CARD})',fade=out:st={T - 0.5}:d=0.5[vout]"]
open('pieces/graph_v2.txt', 'w').write(';\n'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex_script', 'pieces/graph_v2.txt', '-map', '[vout]', '-map', '1:a',
                '-t', str(T), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'brain-explainer_vertical.mp4'], check=True)
print('done brain-explainer_vertical.mp4')
