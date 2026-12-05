#!/usr/bin/env bash
# Build a stick-figure reel with NO voiceover and NO burned-in captions: the picture plus the music and sound effects.
# Use it when you will record the voice yourself in CapCut or another editor.
#
#   novoice.sh <reel-folder> [engine-folder]
#   WIDTH=720 novoice.sh reels/dyatlov        # 720 px wide instead of the full 1080
#
# Writes <reel-folder>/<name>_novoice.mp4. The reel folder only needs the files the repo holds (script.json, captions.json,
# audio.py, web/shots.js and the rest of web/). The engine supplies everything else, as in make.sh.
# The picture runs at the pace the shots were timed to. If your voice is slower or faster, give your recording to the engine
# instead (make.sh <reel> your-voice.wav) and it re-times the shots to your take.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENGINE="${2:-$HOME/claude-animation-skills/skills/stick-figure/engine}"
[ -f "$ENGINE/make.sh" ] || { echo "engine not found at $ENGINE (pass its stick-figure/engine folder as the second argument)"; exit 1; }
ENGINE="$(cd "$ENGINE" && pwd)"
KIT="$(cd "$ENGINE/../../../kit" && pwd)"
REEL="$(cd "${1:?usage: novoice.sh <reel-folder> [engine-folder]}" && pwd)"
NAME="$(basename "$REEL")"
WORKERS="${WORKERS:-4}"
PY="${PY:-$KIT/.venv/bin/python}"
[ -x "$PY" ] || PY="$(command -v python3)"
export NODE_PATH="${NODE_PATH:-$KIT/node_modules}"

B="$REEL/.novoice-build"
rm -rf "$B"; cp -r "$ENGINE/template" "$B"
rm -rf "$B/audio"; mkdir -p "$B/audio" "$B/seg"
for f in script.json captions.json audio.py; do [ -f "$REEL/$f" ] && cp "$REEL/$f" "$B/$f"; done
for f in "$REEL"/web/*; do case "$(basename "$f")" in words.js|warp.js) ;; *) cp -r "$f" "$B/web/";; esac; done
# no voice means no word timings and no warp, so the compositor draws no captions and keeps the shots as authored
echo 'const WORDS=[];' > "$B/web/words.js"
echo 'window.WARP=null;' > "$B/web/warp.js"

cd "$B"
echo "== rendering the picture ($WORKERS workers)"
N=$(grep -c "SHOTS.push" web/shots.js)
pids=()
for ((w = 0; w < WORKERS; w++)); do
  ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node "$ENGINE/tools/render.js" segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
done
for p in "${pids[@]}"; do wait "$p"; done
[ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "a shot failed to render, see $B/seg/log*.txt"; exit 1; }
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4

echo "== music and sound effects"
SECS=$(ffprobe -v error -show_entries format=duration -of csv=p=0 silent.mp4)
NOVOICE=1 NOVOICE_SECONDS="$SECS" "$PY" audio.py

echo "== final mux"
VF=()
[ -n "${WIDTH:-}" ] && VF=(-vf "scale=${WIDTH}:-2" -c:v libx264 -crf 25 -preset medium -pix_fmt yuv420p) || VF=(-c:v copy)
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a "${VF[@]}" \
  -af "alimiter=limit=0.8:attack=2:release=60" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$REEL/$NAME.novoice.part.mp4"
mv "$REEL/$NAME.novoice.part.mp4" "$REEL/${NAME}_novoice.mp4"
rm -rf "$B"
echo "done: $REEL/${NAME}_novoice.mp4"
