#!/usr/bin/env python3
"""Splice style inserts into a finished reel, keeping the reel's voiceover and music.

    python3 splice.py base.mp4 out.mp4 --insert 10.4:13.9:gone.graph.mp4 --insert 33.3:37.4:ice.lowpoly.mp4

Each --insert is START:END:CLIP in seconds of the base video. The clip is scaled to cover the base frame,
then trimmed or held on its last frame to fill the window exactly. The base video's audio is kept as is,
so the clips' own audio is dropped. Use it for graph, map-route, kurzgesagt, breakdown, low-poly, minecraft,
dan-koe or minimalistic-graphics shots inside a stick-figure or zach-d-films reel, or for clips made with
an AI video generator.
"""
import argparse, json, subprocess, sys


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height,r_frame_rate:format=duration', '-of', 'json', path],
                         capture_output=True, text=True, check=True).stdout
    j = json.loads(out)
    s = j['streams'][0]
    num, den = s['r_frame_rate'].split('/')
    return int(s['width']), int(s['height']), float(num) / float(den), float(j['format']['duration'])


def parse_insert(text):
    try:
        a, b, clip = text.split(':', 2)
        a, b = float(a), float(b)
    except ValueError:
        sys.exit(f'bad --insert {text!r}: use START:END:CLIP, e.g. 10.4:13.9:clip.mp4')
    if b <= a:
        sys.exit(f'bad --insert {text!r}: END must be after START')
    return a, b, clip


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('base')
    ap.add_argument('out')
    ap.add_argument('--insert', action='append', required=True, type=parse_insert)
    args = ap.parse_args()

    w, h, fps, total = probe(args.base)
    inserts = sorted(args.insert)
    for (a1, b1, c1), (a2, _, c2) in zip(inserts, inserts[1:]):
        if a2 < b1:
            sys.exit(f'inserts overlap: {c1} ends at {b1}s but {c2} starts at {a2}s')
    for a, b, clip in inserts:
        if b > total + 0.05:
            sys.exit(f'{clip}: window ends at {b}s but the base is only {total:.2f}s long')

    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', args.base]
    for _, _, clip in inserts:
        cmd += ['-i', clip]

    chains, last = [], '0:v'
    for i, (a, b, clip) in enumerate(inserts, start=1):
        d = b - a
        chains.append(
            f'[{i}:v]fps={fps:.6f},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1,'
            f'tpad=stop_mode=clone:stop_duration={d:.3f},trim=duration={d:.3f},'
            f'setpts=PTS-STARTPTS+{a:.3f}/TB[c{i}]')
        chains.append(f"[{last}][c{i}]overlay=0:0:eof_action=pass:enable='between(t,{a:.3f},{b - 0.001:.3f})'[v{i}]")
        last = f'v{i}'

    cmd += ['-filter_complex', ';'.join(chains), '-map', f'[{last}]', '-map', '0:a?',
            '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
            '-c:a', 'copy', '-movflags', '+faststart', args.out]
    subprocess.run(cmd, check=True)
    print(f'done: {args.out} ({len(inserts)} insert(s), {w}x{h}, {total:.2f}s)')


if __name__ == '__main__':
    main()
