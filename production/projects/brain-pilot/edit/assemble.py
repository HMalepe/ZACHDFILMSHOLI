# Cuts the six AI whiteboard clips to William's voice, adds code-typeset labels, captions, watermark, end card and the mix.
#   python3 assemble.py [--upto SECONDS]   ->  brain-explainer_master.mp4 (1920x1080, 30 fps)
import json, subprocess, os, sys, math
G = '../generated/videos/brain-pilot-whiteboard-'
C = {1: G + 'c1-outline-v01.mp4', 2: G + 'c2-lobes-v01.mp4', 3: G + 'c3-cerebellum-v01.mp4',
     4: G + 'c4-neuron-v01.mp4', 5: G + 'c5-synapse-v02.mp4'}
W, H, FPS, T = 1920, 1080, 30, 71.0
O = 1.0  # voice offset
words = json.load(open('audio/words_new.json'))
first = {}
for x in words: first.setdefault(x['w'].strip('.,').lower(), x['s'] + O)
at = lambda w: first[w]

# (kind, clip, a, b, speed | hold seconds, zoom focus)   play: clip time a..b at speed;  hold: freeze clip at time a for b seconds
P = [('play', 1, 0.0, 8.04, 0.833),
     ('hold', 1, 8.0, None, (760, 470)),          # until 15.0
     ('play', 2, 0.0, 8.04, 1.0),
     ('hold', 2, 8.0, None, (680, 470)),          # until 26.0
     ('play', 3, 0.0, 8.04, 1.3),
     ('play', 4, 0.0, 1.2, 1.0),
     ('hold', 4, 1.2, None, (700, 620)),          # until 39.6
     ('play', 4, 1.2, 8.04, 1.0),
     ('play', 5, 0.0, 8.04, 1.0),
     ('hold', 5, 8.0, None, (900, 470), 'net')]   # until end card, with the code-drawn network overlay
ENDS = {1: 15.0, 3: 26.0, 6: 39.6, 9: T - 3.0}  # hold piece index -> timeline end

def run(cmd): subprocess.run(cmd, check=True)
os.makedirs('pieces', exist_ok=True)
upto = float(sys.argv[sys.argv.index('--upto') + 1]) if '--upto' in sys.argv else T
t = 0.0; files = []; marks = []
for i, p in enumerate(P):
    kind, c = p[0], p[1]
    if t >= upto: break
    if not os.path.exists(C[c]): print('missing clip', c, '- stopping at', round(t, 2)); break
    out = f'pieces/p{i:02d}.mp4'
    if kind == 'play':
        a, b, sp = p[2], p[3], p[4]; d = (b - a) / sp
        run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', C[c], '-an', '-vf',
             f'setpts=(PTS-STARTPTS)/{sp},fps={FPS},scale={W}:{H},setsar=1,format=yuv420p', '-t', f'{d:.3f}',
             '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', out])
    else:
        a, fx, fy = p[2], p[4][0], p[4][1]; d = ENDS[i] - t; n = int(round(d * FPS))
        # gentle push-in and back out on the held frame so it never looks frozen
        z = "1"   # camera moves now happen in compose.py (CAM keys), after the labels
        run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-i', C[c], '-frames:v', '1', '-update', '1', 'pieces/still.png'])
        zp = f"zoompan=z='{z}':x='max(0,min(iw-iw/zoom,{fx*2}-iw/zoom/2))':y='max(0,min(ih-ih/zoom,{fy*2}-ih/zoom/2))':s={W}x{H}:fps={FPS}"
        if len(p) > 5:   # overlay a frame sequence (code animation) on the still before the camera move
            run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-i', 'pieces/still.png', '-framerate', str(FPS), '-i', p[5] + '/f%04d.png',
                 '-filter_complex', f"[0]scale={W}:{H},setsar=1[b];[b][1]overlay=0:0:shortest=1,scale={W*2}:{H*2},{zp}:d=1,setsar=1,format=yuv420p",
                 '-frames:v', str(n), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', out])
        else:
            run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', 'pieces/still.png', '-vf',
                 f"scale={W*2}:{H*2},{zp}:d={n},setsar=1,format=yuv420p",
                 '-frames:v', str(n), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', out])
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]))
    marks.append((i, kind, c, round(t, 2), round(t + dur, 2))); t += dur; files.append(out)
open('pieces/list.txt', 'w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in files))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'pieces/list.txt', '-c', 'copy', 'pieces/base.mp4'])
for m in marks: print(m)
print('base', round(t, 2), 's')
json.dump({'end': t, 'marks': marks}, open('pieces/base.json', 'w'))
