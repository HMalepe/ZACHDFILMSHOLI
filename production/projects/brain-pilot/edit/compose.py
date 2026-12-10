# Final composite: base cut + code-typeset labels + burned captions + SP watermark + end card + audio mix.
#   python3 compose.py  ->  brain-explainer_master.mp4 ; also writes captions.srt and labels.json
import json, subprocess, os
W, H, T, O = 1920, 1080, 71.0, 1.0
words = json.load(open('audio/words_new.json'))
first = {}
for x in words: first.setdefault(x['w'].strip('.,').lower(), x['s'] + O)
at = lambda w: round(first[w], 2)
END_CARD = T - 3.0

# ---- labels: (id, text, kind, x, y, start, end)   kind: tag (violet pill), ink (outlined), note (yellow sticky)
L = [
 ('brain', 'your brain &middot; about 1.4 kg', 'ink', 420, 92, at('brain'), 7.2),
 ('three', '3 main parts', 'note', 1250, 60, at('three'), 9.0),
 ('cerebrum', 'cerebrum', 'tag', 92, 250, at('cerebrum'), 26.0),
 ('cortex', 'cortex = wrinkled outer layer', 'ink', 830, 120, at('cortex'), 15.2),
 ('frontal', 'frontal', 'tag', 400, 330, at('frontal'), 26.0),
 ('parietal', 'parietal', 'tag', 720, 290, at('parietal'), 26.0),
 ('temporal', 'temporal', 'tag', 560, 615, at('temporal'), 26.0),
 ('occipital', 'occipital', 'tag', 900, 480, at('occipital'), 26.0),
 ('lobesnote', 'simplified lobe map', 'note', 1120, 60, at('lobes'), 26.0),
 ('brainstem', 'brainstem', 'tag', 400, 770, at('brainstem'), 39.4),
 ('spinal', 'spinal cord', 'tag', 400, 890, at('spinal'), 39.4),
 ('cerebellum', 'cerebellum', 'tag', 1050, 700, 33.5, 39.4),
 ('auto', 'breathing &middot; heartbeat', 'note', 990, 870, at('breathing'), 39.4),
 ('neuron', 'neuron', 'tag', 1040, 48, at('neurons'), 68.0),
 ('billion', 'about 86 billion in your brain', 'note', 1050, 700, at('86'), 47.0),
 ('signal', 'electrical signal', 'ink', 1180, 330, at('electrical'), 48.9),
 ('axon', 'axon', 'tag', 1330, 196, at('axon'), 52.7),
 ('synapse', 'synapse (the gap)', 'tag', 1020, 395, at('synapse'), 68.0),
 ('chem', 'chemical messengers', 'ink', 1170, 612, at('chemical'), 57.0),
 ('networks', 'networks', 'tag', 420, 150, at('networks'), 68.0),
 ('simple', 'simplified map: regions work together', 'note', 1060, 850, at('simplification'), 68.0),
]
L += json.load(open('labels_late.json')) if os.path.exists('labels_late.json') else []
json.dump([{'id': a, 'text': b, 'kind': c, 'size': 34 if c == 'tag' else 32} for a, b, c, *_ in L] + [{'id': 'brandname', 'text': 'Solupair Media', 'kind': 'brand', 'size': 58}], open('labels.json', 'w'), indent=1)
subprocess.run(['node', 'labels.js', 'labels.json'], check=True, env={**os.environ, 'NODE_PATH': '/home/user/claude-animation-skills/kit/node_modules'})

# ---- captions: chunks of up to 6 words, broken at punctuation
chunks, cur = [], []
for i, x in enumerate(words):
    cur.append(x)
    if x['w'][-1] in '.,?' or len(cur) >= 6 or i == len(words) - 1 or words[i + 1]['line'] != x['line']:
        chunks.append(cur); cur = []
def ts(t, sep): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h}:{m:02d}:{s:05.2f}" if sep == '.' else f"{h:02d}:{m:02d}:{int(s):02d},{int((s % 1) * 1000):03d}"
ev, srt = [], []
for k, ch in enumerate(chunks):
    a = ch[0]['s'] + O; b = (chunks[k + 1][0]['s'] + O) if k + 1 < len(chunks) else ch[-1]['e'] + O + 0.6
    b = min(b, ch[-1]['e'] + O + 0.6)
    txt = ' '.join(x['w'] for x in ch)
    ev.append(f"Dialogue: 0,{ts(a, '.')},{ts(b, '.')},Cap,,0,0,0,,{txt}")
    srt.append(f"{k + 1}\n{ts(a, ',')} --> {ts(b, ',')}\n{txt}\n")
open('captions.srt', 'w').write('\n'.join(srt))
open('captions.ass', 'w').write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins Medium,46,&H00FFFFFF,&H00FFFFFF,&H3A1C1414,&H3A1C1414,0,0,0,0,100,100,0,0,3,14,0,2,200,200,34,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n')


# ---- camera (Camera Playbook, "hand-drawn page demonstration": overhead master -> close-up of the completed
# label -> overhead progression -> wider reveal). Keys: (time, zoom, focus x, focus y); eased between keys.
CAM = [(0, 1, 960, 540), (9.6, 1, 700, 470), (11.2, 1.22, 700, 470), (14.3, 1.22, 700, 470), (15.0, 1, 700, 470),
       (23.1, 1, 680, 470), (24.6, 1.1, 680, 470), (25.4, 1.1, 680, 470), (26.0, 1, 680, 470),
       (33.4, 1, 830, 720), (34.8, 1.42, 830, 720), (38.9, 1.42, 830, 720), (39.8, 1, 960, 540),
       (43.6, 1, 1300, 330), (45.2, 1.25, 1300, 330), (52.2, 1.25, 1300, 330), (53.3, 1.4, 1330, 400),
       (54.7, 1.4, 1330, 400), (56.2, 1, 960, 540), (68.0, 1.03, 900, 500), (71.0, 1.03, 900, 500)]
def cam_expr(k):  # piecewise smoothstep in output frame time (t = on/30), nested if()
    e = str(CAM[-1][k])
    for (t0, *v0), (t1, *v1) in reversed(list(zip(CAM, CAM[1:]))):
        a, b = v0[k - 1], v1[k - 1]
        u = f"((on/30-{t0})/{t1 - t0})"
        seg = f"({a}+({b - a})*{u}*{u}*(3-2*{u}))" if a != b else f"{a}"
        e = f"if(lt(on/30,{t1}),{seg},{e})"
    return e
Z, FX, FY = cam_expr(1), cam_expr(2), cam_expr(3)
cam_f = (f"scale={W*2}:{H*2}:flags=lanczos,zoompan=z='{Z}':x='max(0,min(iw-iw/zoom,2*({FX})-iw/zoom/2))'"
         f":y='max(0,min(ih-ih/zoom,2*({FY})-ih/zoom/2))':d=1:s={W}x{H}:fps=30,setsar=1")

# ---- ffmpeg graph
inp = ['-i', 'pieces/base.mp4', '-i', 'audio/mix.wav', '-loop', '1', '-t', str(T), '-i', 'wm.png',
       '-loop', '1', '-t', str(T), '-i', 'logo_big.png', '-f', 'lavfi', '-i', f'color=c=0xECECEE:s={W}x{H}:d={T}:r=30']
fl = [f"[0:v]tpad=stop_mode=clone:stop_duration=5,trim=0:{T},setpts=PTS-STARTPTS,format=yuv420p[v0]"]
cur, n = 'v0', 5
for (lid, _, _, x, y, a, b) in L:
    inp += ['-loop', '1', '-t', str(T), '-i', f'labels/{lid}.png']
    fl.append(f"[{n}:v]format=rgba,fade=in:st={a}:d=0.25:alpha=1,fade=out:st={b - 0.3}:d=0.3:alpha=1[l{n}]")
    fl.append(f"[{cur}][l{n}]overlay={x}:{y}:enable='between(t,{a},{b})'[v{n}]"); cur = f'v{n}'; n += 1
fl.append(f"[{cur}]{cam_f},ass=captions.ass:fontsdir=fonts[vc]")
fl.append("[2:v]format=rgba,colorchannelmixer=aa=0.9[wm]")
fl.append(f"[vc][wm]overlay=W-w-36:30[vw]")
fl.append(f"[4:v]format=rgba,fade=in:st={END_CARD}:d=0.6:alpha=1[card]")
fl.append(f"[vw][card]overlay=0:0:enable='gte(t,{END_CARD})'[ve]")
fl.append(f"[3:v]format=rgba,fade=in:st={END_CARD + 0.4}:d=0.6:alpha=1[lg]")
fl.append(f"[ve][lg]overlay=(W-w)/2:(H-h)/2-70:enable='gte(t,{END_CARD})'[vl]")
inp += ['-loop', '1', '-t', str(T), '-i', 'labels/brandname.png']
fl.append(f"[{n}:v]format=rgba,fade=in:st={END_CARD + 0.7}:d=0.6:alpha=1[bn]")
fl.append(f"[vl][bn]overlay=(W-w)/2:(H/2)+130:enable='gte(t,{END_CARD})',fade=out:st={T - 0.5}:d=0.5[vout]")
open('pieces/graph.txt', 'w').write(';\n'.join(fl))
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex_script', 'pieces/graph.txt', '-map', '[vout]', '-map', '1:a',
                '-t', str(T), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'brain-explainer_master.mp4'], check=True)
print('done brain-explainer_master.mp4')
