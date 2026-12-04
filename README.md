# ZACHDFILMSHOLI

A Claude Code plugin for turning any "what if" question into a fact-checked script and an animated 9:16 explainer short,
plus a finished example.

## Install the plugin
In Claude Code:
```
/plugin marketplace add HMalepe/ZACHDFILMSHOLI
/plugin install zachdfilms@zachdfilms-holi
```
Plugin skills are namespaced, so the command is `/zachdfilms:zachdfilms <your what-if question>`.

## You also need the animation engine
The skill writes and checks the script, then hands the animation to
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT, by Artem Novitckii). Install it once:
```
brew install ffmpeg node
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills && ./install.sh --voice
```
On Windows, run all of this (and Claude Code itself) inside WSL: `wsl --install`, then in Ubuntu use
`sudo apt install -y ffmpeg git python3 python3-venv` plus Node 18+ instead of `brew`. The scripts are bash and expect a
Unix-style Python venv, so they do not run in plain PowerShell. The landing page lists the full Windows and Linux steps.

Read `kit/setup.sh` before running it. `--voice` downloads about 1 GB of local voice models and needs no API key.

## What is here
- `plugins/zachdfilms/` is the plugin and its skill.
- `reels/dinosaurs/` is a finished reel, "What if the dinosaurs never went extinct" (script, shots, props, sound, 720p video).

Not affiliated with Zack D. Films.
