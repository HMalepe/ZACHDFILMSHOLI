#!/usr/bin/env bash
# Rebuild one of the reels in reels/ (or a new one you made from a template):  bash rebuild.sh dyatlov
# Copies the engine's base drawing files into the reel (never overwriting yours), then runs the full build.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
R="$ROOT/reels/${1:?usage: rebuild.sh <reel-folder-name>}"
T="$ROOT/engine/skills/stick-figure/engine/template/web"
mkdir -p "$R/web" "$R/audio"
for f in lib.js chars.js env.js main.js; do [ -e "$R/web/$f" ] || cp "$T/$f" "$R/web/"; done
[ -e "$R/web/fonts" ] || cp -r "$T/fonts" "$R/web/"
[ "$(uname -s)" = "Linux" ] && export npm_config_onnxruntime_node_install_cuda=skip
WORKERS="${WORKERS:-4}" bash "$ROOT/engine/skills/stick-figure/engine/make.sh" "$R" "${2:-keep}"
