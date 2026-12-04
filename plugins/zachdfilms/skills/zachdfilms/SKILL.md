---
name: zachdfilms
description: Turn any "what if" question or topic into a fact-checked script and an animated 9:16 explainer short in the style of 3D cartoon "what if" channels. Use when the user types /zachdfilms or asks for a what-if video, a myth-busting short, a stickman or 3D cartoon explainer, or a faceless-channel script.
---

# /zachdfilms: "what if" explainer shorts

This skill is a workflow wrapper. It writes and fact-checks the script, then hands the animation to the community
[claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) engine (MIT licence, by Artem Novitckii).
It is a fan-style tool and is not affiliated with Zack D. Films.

## 1. Check the engine is installed
Look for `~/.claude/skills/zach-d-films` and `~/.claude/skills/stick-figure`.

If they are missing, tell the user to install them. Do not run a third-party installer without their say-so, and read
`kit/setup.sh` first (it uses npm, pip, cdnjs and GitHub releases and has no `sudo`):

```
brew install ffmpeg node
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills && ./install.sh --voice     # --voice downloads about 1 GB of local voice models, once
```

Needs ffmpeg, Node 18+, Python 3.9+. No API key is needed for the default free voice.

## 2. Pick the format
- `/stick-figure <topic>` for a stick-figure explainer reel (30 to 45 s). Best for "what if" questions and history or science.
- `/zach-d-films <topic>` for a 3D cartoon "could X stop Y" short with characters and props.

## 3. Script (show it to the user before animating)
- About 110 to 120 words for 38 to 40 seconds. One idea per sentence.
- Structure: "what if" hook, the common belief, a turn on "But", examples that build, one shot that shows the mechanism, a payoff that answers the hook.
- Check every claim against real sources. Hedge theories ("scientists think", "probably"). Never state speculation as fact and never invent citations.
- Captions are lowercase, 1 to 2 words. No em dashes on screen.

## 4. Build and hand over
Follow the engine skill's steps (voice, word alignment, shots, stills, sound, build). Always render still frames of the busiest
moments and look at them before the full render. Deliver the MP4 and list which claims were hedged and why.

## Worked example
`reels/dinosaurs/` in this repository is a finished reel, "What if the dinosaurs never went extinct": the script, the shot list,
the dinosaur props and the sound design, plus a 720p render. It was built on top of the engine's template.
