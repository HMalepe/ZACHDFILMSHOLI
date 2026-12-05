#!/usr/bin/env bash
# Splice the AI clips (styles 58 and 85) onto the stick-figure reel. Any clip that isn't in inserts/ yet is skipped,
# so the reel works with none, some or all of them. The stick-figure voiceover, captions and music are kept.
set -euo pipefail
cd "$(dirname "$0")"
SPLICE=../../plugins/zachdfilms/skills/zachdfilms/tools/splice.py
args=()
add() { [ -f "inserts/$3" ] && args+=(--insert "$1:$2:inserts/$3") || echo "skip $3 (not made yet)"; }
add 0.00  3.20 hook.58.mp4       # "You were once a single cell..."
add 16.88 20.16 split.85.mp4     # "About a day later, it splits in two. Then four. Then eight."
add 23.28 26.16 implant.85.mp4   # "Around day seven, it burrows into the uterus wall."
add 32.88 35.84 heart.58.mp4     # "Around day twenty two, a tiny heart starts to beat."
add 42.72 45.70 close.58.mp4     # "All of it, from one cell the size of a full stop."
[ ${#args[@]} -gt 0 ] || { echo "no clips in inserts/ yet: zygote.mp4 is already the full reel"; exit 0; }
python3 "$SPLICE" zygote.mp4 zygote_final.mp4 "${args[@]}"
echo "done: $(pwd)/zygote_final.mp4"
