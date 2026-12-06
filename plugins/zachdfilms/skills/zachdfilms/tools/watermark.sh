#!/usr/bin/env bash
# Put a logo watermark on a finished reel.  watermark.sh in.mp4 logo.(png|jpg|webp) out.mp4 [width=150] [opacity=0.9]
# A logo on a black background (neon marks) is keyed out automatically and set on a small dark rounded tile,
# top-right, clear of captions and the platform's side buttons.
set -euo pipefail
IN=$1 LOGO=$2 OUT=$3 WID=${4:-150} OP=${5:-0.9}
TMP=$(mktemp -d)
python3 - "$LOGO" "$TMP/wm.png" "$WID" <<'PY'
import sys, numpy as np
from PIL import Image, ImageDraw
src, out, w = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGBA'); a = np.asarray(im).astype(float)
if a[..., 3].min() > 250:   # no transparency: treat dark pixels as background
    lum = a[..., :3].max(2); ys, xs = np.where(lum > 60); p = 40
    a = a[max(0, ys.min()-p):ys.max()+p, max(0, xs.min()-p):xs.max()+p]
    al = np.clip((a[..., :3].max(2) - 12) / 150, 0, 1)
    rgb = np.clip(a[..., :3] / np.maximum(al[..., None], 1e-3), 0, 255)
    im = Image.fromarray(np.dstack([rgb, al * 255]).astype(np.uint8), 'RGBA')
im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS)
P = 18; tile = Image.new('RGBA', (w + 2 * P, im.height + 2 * P), (0, 0, 0, 0))
ImageDraw.Draw(tile).rounded_rectangle([0, 0, tile.width - 1, tile.height - 1], radius=30, fill=(12, 10, 20, 150))
tile.alpha_composite(im, (P, P)); tile.save(out)
PY
ffmpeg -v error -y -i "$IN" -i "$TMP/wm.png" -filter_complex "[1]format=rgba,colorchannelmixer=aa=$OP[wm];[0][wm]overlay=W-w-44:200" \
  -c:v libx264 -crf 21 -preset slow -c:a copy -movflags +faststart "$OUT"
rm -rf "$TMP"; echo "done: $OUT"
