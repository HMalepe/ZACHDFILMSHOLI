---
name: zachdfilms
description: Turn any "what if" question, topic or business into a fact-checked script and an animated 9:16 short in any of 112 styles, picked by number from pictures or chosen automatically for a business (autopilot). Stick figures, 3D cartoon, low-poly, Minecraft voxel, Kurzgesagt space, Dan Koe line art, minimal line art, graphs, map routes, exploded views, or realistic AI-video shots, alone or mixed in one reel. Use when the user types /zachdfilms or asks for a what-if video, an explainer reel, a myth-busting short, a faceless-channel script, or a reel in any of those styles.
---

# /zachdfilms: "what if" explainer shorts in any style

This skill directs the reel. It writes and fact-checks the script, picks a style for every shot, and hands each shot to the
right renderer: the community [claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) engine
(MIT licence, by Artem Novitckii), or an AI video generator for realistic shots. Then it splices everything onto one
voiceover. It is a fan-style tool and is not affiliated with Zack D. Films.

The fill-in prompt sheets are in `templates/` next to this file. Use them in order, and show each one, filled in, to the user
before moving on (in autopilot, fill them yourself and include them in the hand-over):

| Stage | Sheet | The user approves |
|---|---|---|
| 1. Brief | `templates/brief.md` | topic, style, length, tone |
| 2. Script | `templates/script.md` | the voiceover and its sources |
| 3. Shots | `templates/shot-sheet.md` | which style and visual each line gets |
| 4. Realistic shots (only if used) | `templates/realistic-shot.md` | the generator prompts |
| 5. Review | `templates/review.md` | stills, then the final cut |

## 0. Read the request, and show styles as pictures
Arguments can carry the brief directly, e.g. `/zachdfilms style=1+4+8 length=30 what if the moon disappeared?`.
Accepted keys:
- `style=`: numbers, e.g. `1+4+8`
- `for=`: a business or audience, e.g. `for="coffee shop"`
- `auto=yes`: autopilot, see below
- `length=` (seconds), `voice=` and `tone=`
- `voice=none`: no voiceover at all. The user records the voice in CapCut or another editor. See "No voiceover" below
- `voice=own`: the user reads the script in their own voice and the engine builds the reel around it, see "Own voice" below

Anything missing gets a sensible default from the brief sheet. Do not ask for what you can pick yourself; ask only when the
topic itself is unclear.

**The user picks styles by number from pictures, never by name.** There are 112 styles, listed in `styles/styles.json`.
Each entry has a number, a name, `made` (`engine:<skill>` for styles rendered in code, `ai` for styles made in an AI
video service), `suits` (the businesses and topics it fits), `look` (the visual recipe) and `prompt` (a ready generator
prompt for `ai` styles).
- With no style given, run `python3 "$SKILL_DIR/tools/pickgrid.py"`. With a business or topic, add `--for "<business>"`, which puts the best fits first and prints a suggested mix. Send the resulting `pick-page1.jpg` with whatever file or image tool the session has, give your pick in one line ("I'd do 22 + 4 + 52"), and wait for numbers.
- "more" means `--page 2`, then 3, and so on, 20 styles a page. "show me neon ones" means `--search neon`.
- On a website, `styles/gallery.html` does the same with infinite scroll, a search box and a "Pick for me" box (serve the folder, as it reads `styles.json`).
- The quick 12-style grid for engine-only reels is `styles/grid.jpg`.

Reading the answer:
- "1 + 4 + 8" means a stick-figure spine with dark graph and low-poly inserts.
- The first `engine` number becomes the spine. If no spine-capable number (1, 2 or 32) is given, use 1 for ideas and history and 2 for physical "could X" questions, and say which.
- `ai` numbers become generated shots. Fill `templates/realistic-shot.md` from the style's `prompt` and the line it covers.
- "all", "you pick" or "whatever looks best" means choose the mix the script and business earn.

## Autopilot (`auto=yes`, or "just make it", "press play", "surprise me")
The user wants the finished reel without being asked anything. Pick everything, like a waiter who knows the menu, and only
come back with the result:
1. Pick the styles from `pickgrid.py --for` (or the topic's own words), the length (40 s) and the voice yourself.
2. Write the script and check every claim; the fact-check is never skipped. Hedge anything uncertain.
3. Build the spine and the engine inserts, check the stills yourself and fix what is off.
4. For `ai` styles you cannot generate in this session, build the reel with engine-only shots, and hand the generator prompts over at the end as an optional upgrade. Never stall waiting for clips.
5. Deliver the MP4 with a short report: which styles you picked and why, the claims and their sources, what was hedged, and any optional AI-clip prompts.

## 1. Check the engine
Look for `~/.claude/skills/stick-figure`, `~/.claude/skills/zach-d-films` and the quick skills (`graph`, `map-route`,
`breakdown`, `kurzgesagt`, `low-poly`, `minecraft`, `dan-koe`, `minimalistic-graphics`).

If they are missing, tell the user how to install them. Do not run a third-party installer without their say-so, and read
`kit/setup.sh` first:

```
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills && ./install.sh --voice     # --voice downloads about 1 GB of local voice models, once
```

It needs ffmpeg, Node 18+ and Python 3.9+, on macOS, Linux or WSL (not plain Windows: the scripts are bash). On Linux and
WSL, run `export npm_config_onnxruntime_node_install_cuda=skip` first. Without it the HyperFrames renderer's install tries
to download CUDA, fails without saying why, and every quick skill then stops at "render failed".

## 2. Pick the style
Every reel has a **spine** and optional **inserts**.
- The spine carries the voiceover, captions, music and most of the shots.
- An insert is a 3 to 5 second shot in another style, spliced over the spine at the line it illustrates.

| Style asked for | Renderer | Role | Best for | Build time |
|---|---|---|---|---|
| stick figure, stickman, cartoon 2D | `/stick-figure` | spine | what-ifs, history, science, any story with people | a working session |
| 3D cartoon, Zack D. Films style, "could X stop Y" | `/zach-d-films` | spine | physical what-ifs, impacts, people and props | a working session |
| graph, stat, number count-up | `/graph` | insert | any number in the script ("75% of species") | ~10 s |
| map, route, journey, A to B | `/map-route` | insert | travel, distances, migrations | ~1.5 min |
| exploded view, what's inside, teardown | `/breakdown` | insert | how a device is built | ~1.5 min |
| space, planets, Kurzgesagt | `/kurzgesagt` | insert | scale, planets, cosmic what-ifs | ~10 s |
| low-poly, PS1, retro 3D | `/low-poly` | insert, or the whole reel for a short mood piece | emotional beats, quiet endings | ~1.5 min |
| Minecraft, voxel, blocky, build | `/minecraft` | insert | building something step by step | ~1.5 min |
| Dan Koe, line art, tree of choices | `/dan-koe` | insert | choices, compounding, a reflective close | ~10 s |
| minimal, black and white, steps | `/minimalistic-graphics` | insert | progress, habits, a calm close | ~10 s |
| realistic, cinematic, photoreal, live action | AI video generator (stage 4) | insert, or a spine of clips | real places, animals, events at real scale | depends on the service |

Rules:
- One spine per reel. With no style given, use `/stick-figure` for ideas and history, and `/zach-d-films` for physical "could X" questions.
- At most one insert per 8 seconds, so the reel keeps one visual identity. A number, a place or a "what's inside" moment earns an insert; a plain sentence does not.
- A one-style reel in a quick style (all low-poly, say) is a sequence of quick renders cut together on the voiceover. Tell the user that these renderers come with a fixed built-in scene (a dog on a train platform, a cottage, planets). Each one has a spec you can change, so new scenes mean editing its `template.html` with them, which is real work.
- **Realistic 3D is not in the engine.** The engine draws cartoon and stylised looks in code. For photoreal shots, write generator prompts (stage 4); the user makes the clips in a service they have, such as Veo, Kling or Runway, or with any generation skill available in the session. Never pass generated footage off as real footage of an event.

## 3. Script (fill `templates/script.md`)
- About 110 to 120 words for 38 to 40 seconds, or about 3 words per second for other lengths. One idea per sentence.
- Structure: "what if" hook, the common belief, a turn on "But", examples that build, one shot that shows the mechanism, and a payoff that answers the hook.
- Check every claim against real sources and list them. Hedge theories ("scientists think", "probably"). Never state speculation as fact and never invent citations.
- Captions are lowercase, 1 to 2 words. No em dashes on screen.

## No voiceover (`voice=none`)
When the user will record the voice elsewhere (CapCut, say), give them a clean file: picture, music and sound effects, with no
voice and no burned-in captions, so their own captions and voice go on top.
```
bash plugins/zachdfilms/skills/zachdfilms/tools/novoice.sh reels/<name>      # 1080 px wide
WIDTH=720 bash plugins/zachdfilms/skills/zachdfilms/tools/novoice.sh reels/<name>
```
It writes `reels/<name>/<name>_novoice.mp4`. Tell the user two things:
- The picture runs at the pace the shots were timed to. If their voice is slower or faster, the shots will not line up. Then use
  `voice=own` instead, which re-times the shots to their take.
- The music bed is quiet on purpose (about -30 dB average) so a voice sits on top of it.

Every new reel gets one: build it with `novoice.sh` at `WIDTH=720`, keep the file in git (about 7 MB), and set `novoice` in
its `episodes.json` entry. The landing page then shows "Download without voiceover" on that reel's card.

## Own voice (`voice=own`)
When the user wants to narrate the reel themselves and have the shots follow their pace, send them to the practice page
(`/voice` on the site, or `tools/voice-practice.html` opened in a browser). Load `reels/<name>/script.json`; for each line the
page plays an AI guide, beeps, and records the user's take. They can retake any line and export `voice.wav` (one file,
44.1 kHz mono) or a zip with `voice-timing.json` and one WAV per line.
- Then run the engine with their recording: `bash $ENGINE/make.sh reels/<name> path/to/voice.wav`. The engine's `make.sh`
  takes a recording as its second argument, trims the silence, aligns the words and re-times the shots to it. (Read from the
  engine's source, not yet run on a real recording.)
- The guide voice is the browser's built-in one. For a better guide, generate one audio file per line from the script and
  load them in the page's settings.

## 4. Shot sheet (fill `templates/shot-sheet.md`)
Give every line of the script one row: time, style, what is on screen, camera, caption and sound. Mark each insert with its
renderer and spec file name. The user approves the sheet before anything is rendered.

## 5. Build
1. Build the spine with its engine skill's own steps: voice, word alignment, shots, stills, sound, render. The voiceover times from `words.json` are what the inserts line up to.
2. Build each insert with its quick skill. Write `<name>.<skill>.json`, run that skill's `build.py`, look at its `.sheet.jpg`, and fix it before moving on.
3. Splice the inserts onto the spine. The spine's audio is kept, so captions and music stay in sync:
   ```
   python3 "$SKILL_DIR/tools/splice.py" spine.mp4 final.mp4 --insert 10.4:13.9:gone.graph.mp4 --insert 33.3:37.4:ice.lowpoly.mp4
   ```
   `$SKILL_DIR` is this skill's folder. Each window should match a line or a phrase in `words.json`. The clip is scaled to fill the frame, then trimmed or held on its last frame to fit the window.
4. The quick skills put their own text on screen. Where an insert sits under a spine caption, leave that caption out of the spine (`captions.json`), so two lines of text never stack.

## 6. Review and hand over (fill `templates/review.md`)
Always render stills of the busiest moments, and of each cut into and out of an insert, and look at them before the full
render. Deliver the MP4. List every insert with its time, and which claims were hedged and why.

**Publish it to the episode page.** When the reel lives in this repository (`reels/<slug>/`), also:
1. Make a 720p copy, `reels/<slug>/<slug>_share.mp4` (`ffmpeg -i <slug>.mp4 -vf scale=720:1280 -c:v libx264 -crf 26 -c:a aac -b:a 128k -movflags +faststart <slug>_share.mp4`), and a `poster.jpg` from the hook frame.
2. Add an entry at the **top** of `reels/episodes.json`: `slug`, `title`, `series` (e.g. "Campfire Stories #2" or "Explainers"), `hook`, `seconds`, `styles`, `video`, `novoice` (the no-voiceover MP4, see "No voiceover"), `poster` and `notes` (a link to the reel's script and sources).
3. Keep the full-size MP4 out of git (list it in the reel's `.gitignore`). The landing page reads `episodes.json`, so the episode shows up there once it is merged.

## Worked example
`reels/dinosaurs/` in this repository is a finished stick-figure reel, "What if the dinosaurs never went extinct": the
script, the shot list, the dinosaur props and the sound design, plus a 720p render. `reels/dinosaurs/inserts/` shows the same
reel with a `/graph` insert spliced in at "about three quarters of all species".
