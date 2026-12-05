#!/usr/bin/env bash
# One-time setup for the ZACHDFILMS reel kit. Run from this folder:  bash install.sh
#   - installs the animation engine's tools (three.js, Playwright + Chromium, HyperFrames, GSAP)
#   - downloads the free local voice (Kokoro) and word-timing (Parakeet) models, about 1 GB, once
#   - links the engine skills and the /zachdfilms director skill into ~/.claude/skills (for Claude Code)
# Other agents (Cursor, Codex, Windsurf, Copilot...) just read AGENTS.md; the links do no harm there.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
say() { printf '\033[1m%s\033[0m\n' "$*"; }
case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) echo "Run this inside WSL (wsl --install), not Git Bash or PowerShell."; exit 1;; esac
for c in ffmpeg node npm python3 git curl; do command -v $c >/dev/null || { echo "missing: $c  (mac: brew install ffmpeg node python; ubuntu/WSL: sudo apt install -y ffmpeg nodejs npm python3 python3-venv git curl)"; exit 1; }; done
[ "$(uname -s)" = "Linux" ] && export npm_config_onnxruntime_node_install_cuda=skip   # else HyperFrames fails silently ("render failed")

if [ ! -d "$ROOT/engine" ]; then   # git-clone version of the kit: fetch the pinned engine (the zip already has it)
  say "fetching the animation engine (claude-animation-skills, MIT)"
  git clone -q https://github.com/artemnovitckii/claude-animation-skills.git "$ROOT/engine"
  git -C "$ROOT/engine" checkout -q 86f70106c9aeae1334184467da5776c533ada3bc
fi

say "1/3 engine setup (skills, voice models)"
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"
CLAUDE_SKILLS_DIR="$DEST" bash "$ROOT/engine/install.sh" --voice

say "2/3 fixes"
Z="$ROOT/engine/skills/zach-d-films/engine"
[ -d "$Z" ] && [ ! -e "$Z/node_modules" ] && ln -s ../../../kit/node_modules "$Z/node_modules" && echo "linked 3D engine node_modules"
python3 -c "import PIL" 2>/dev/null || python3 -m pip install --user -q pillow 2>/dev/null || echo "note: pip install pillow (needed by the style picker)"

say "3/3 the /zachdfilms director skill"
mkdir -p "$DEST"
ln -sfn "$ROOT/plugins/zachdfilms/skills/zachdfilms" "$DEST/zachdfilms" && echo "linked /zachdfilms"
if [ "$(uname -s)" = "Linux" ] && ! grep -q onnxruntime_node_install_cuda "$HOME/.bashrc" 2>/dev/null; then
  echo 'export npm_config_onnxruntime_node_install_cuda=skip' >> "$HOME/.bashrc"
fi
say "done. Open this folder in your agent and ask: make a reel about <topic>  (Claude Code: /zachdfilms <topic>)"
