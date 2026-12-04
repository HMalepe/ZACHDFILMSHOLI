# What if the dinosaurs never went extinct

A 45.7 s, 9:16 explainer short. `dinosaurs_share.mp4` is the 720p render.

This folder holds only the files written for this reel. It runs on top of the
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) `stick-figure` engine, which supplies
the rest of `web/` (`lib.js`, `chars.js`, `env.js`, `main.js`, fonts), `make.sh` and the tools.

| File | What it is |
|---|---|
| `script.json` | The voiceover, one sentence per entry |
| `captions.json` | Caption text swaps (empty here) |
| `web/shots.js` | The 14-shot list, timed to the aligned voice |
| `web/env2.js` | New props: T. rex, long-neck, raptor-to-bird morph, shrew, asteroid, Earth, ice-age scenery |
| `web/index.html` | Template page with `env2.js` registered |
| `audio.py` | Sound effects and music cues |

## Rebuild
```bash
ENGINE=~/claude-animation-skills/skills/stick-figure/engine
cp -r $ENGINE/template my-reel && cd my-reel
# empty the template's audio/ folder, then overlay this folder's files (script.json, captions.json, audio.py, web/*)
bash $ENGINE/make.sh .          # first run makes the voice and aligns the words
```
If the voice differs from the one the shots were timed to, the engine warps the shots onto the new take.
If the script changes, delete `audio/words_ref.json` and re-time `web/shots.js`.

## Facts, and how they are hedged
- Impact about 66 million years ago, roughly 75% of species lost: standard figures.
- A deeper-ocean hit might have caused a milder climate shock: debated (soot and sulfur hypothesis), so the script says "scientists think".
- No whales, horses or humans: "probably", because it is a counterfactual.
- The ice-age ending is a scenario, not a result.
- Birds are dinosaurs: established.
