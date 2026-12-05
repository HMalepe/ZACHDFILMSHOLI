# ZACHDFILMSHOLI

A Claude Code plugin for turning any "what if" question into a fact-checked script and an animated 9:16 explainer short
in any style, plus a finished example. Live page: https://zach-d-films-plugin.vercel.app

## Styles
A reel has one **spine** (stick figure or 3D cartoon) and optional **inserts** spliced onto the same voiceover:
graph, map route, exploded view, Kurzgesagt space, low-poly, Minecraft voxel, Dan Koe line art, minimal line art,
and realistic shots made from the skill's AI-video prompts in a video service you choose.
`plugins/zachdfilms/skills/zachdfilms/tools/splice.py` does the splicing, keeping the spine's audio.

You pick from 112 styles by number, from pictures, so you never need the names: Claude shows 20 at a time in chat
(`tools/pickgrid.py`, say "more" for the next 20), and the site has a scrolling gallery at
https://zach-d-films-plugin.vercel.app/styles with a "Pick for me" box for your business. Add `auto=yes`, or just say
"press play", and Claude picks everything and comes back with the finished reel. As the video comes together, the skill fills in five sheets with you (`plugins/zachdfilms/skills/zachdfilms/templates/`):
brief, script, shot sheet, realistic-shot prompts and review.
```
/zachdfilms:zachdfilms style=1+4+8 length=40 what if the moon disappeared?
```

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
Unix-style Python venv, so they do not run in plain PowerShell. On Linux and WSL, run
`export npm_config_onnxruntime_node_install_cuda=skip` before `install.sh`. Otherwise the renderer's install tries to download
CUDA, fails without saying why, and every quick skill then stops at "render failed". The landing page lists the full Windows and Linux steps.

**Voice it in CapCut instead.** Every reel on the site has a "Download without voiceover" button: the picture plus music and sound effects, with no voice and no captions. To make one for your own reel, run `bash plugins/zachdfilms/skills/zachdfilms/tools/novoice.sh reels/<name>` (add `WIDTH=720` for a smaller file). The picture keeps the pace the shots were timed to.

**Narrate it yourself.** Open `/voice` (or `plugins/zachdfilms/skills/zachdfilms/tools/voice-practice.html`). It plays the AI
reading of each script line, beeps, and records you. Retake lines until you like them, then export one `voice.wav`. Use it with
`voice=own`. Your mic works on the deployed site (https) or on localhost.

Read `kit/setup.sh` before running it. `--voice` downloads about 1 GB of local voice models and needs no API key.

## What is here
- `plugins/zachdfilms/` is the plugin and its skill.
- `reels/dinosaurs/` is a finished reel, "What if the dinosaurs never went extinct" (script, shots, props, sound, 720p video).
- `reels/dinosaurs/inserts/` is the same reel with a `/graph` insert spliced in at 10.4 to 13.9 s, plus the graph's spec.

Not affiliated with Zack D. Films.
