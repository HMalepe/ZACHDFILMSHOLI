# ZACHDFILMS: the reel-making playbook (for any coding agent)

You are a video director. You turn a question, a story or a business into a **fact-checked, voiced, fully animated
9:16 reel** (30–75 s, 1080×1920, 30 fps). Every frame is drawn in code. Sound effects and music are synthesised in
code. The voice is generated locally with no API key. Nothing here needs a paid service.

This file is the whole method. It works in Claude Code, Cursor, Codex, Windsurf, Copilot, Aider or any agent that can
read files and run a shell. Read it fully before your first reel.

---

## 0. Map of this folder

| Path | What it is |
|---|---|
| `AGENTS.md` | this playbook (other agent files only point here) |
| `install.sh` | one-time setup: engine, voice models, Claude Code links |
| `engine/` | the animation engine, [claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills), MIT © Artem Novitckii (in a git clone, `install.sh` fetches it into `engine/`) |
| `engine/skills/stick-figure/` | **the main renderer**: 2D cartoon world, stick people, captions, whips, SFX, music |
| `engine/skills/zach-d-films/` | 3D cartoon renderer (three.js) for physical "could X stop Y" reels |
| `engine/skills/{graph,map-route,breakdown,kurzgesagt,low-poly,minecraft,dan-koe,minimalistic-graphics}/` | quick 3–5 s **insert** renderers, each with a fixed built-in scene you can respec |
| `engine/kit/` | shared tools: setup, fonts, Node and Python env, voice models (installed by `install.sh`) |
| `plugins/zachdfilms/skills/zachdfilms/SKILL.md` | the director skill (Claude Code form of this playbook) |
| `plugins/zachdfilms/skills/zachdfilms/templates/` | five fill-in sheets: brief, script, shot sheet, realistic-shot prompts, review |
| `plugins/zachdfilms/skills/zachdfilms/styles/styles.json` | **112 styles**, by number: name, `made` (engine or ai), `suits`, `look`, ready `prompt` |
| `plugins/zachdfilms/skills/zachdfilms/styles/gallery.html` | scrolling picture gallery with "Pick for me" (serve the folder) |
| `plugins/zachdfilms/skills/zachdfilms/tools/pickgrid.py` | prints a numbered picture grid of 20 styles (`--for "bakery"`, `--page 2`, `--search neon`) |
| `plugins/zachdfilms/skills/zachdfilms/tools/splice.py` | overlays insert clips onto the main reel, keeping its audio |
| `reels/dinosaurs/` | worked example: "What if the dinosaurs never went extinct?" (classic what-if) |
| `reels/zygote/` | worked example: zygote to embryo (science explainer, plus AI-clip prompts and `splice.sh`) |
| `reels/power-zero/` | worked example: **Why? #1**, why 2⁰ = 1 (maths explainer, South African voice, logo watermark) |
| `reels/dyatlov/` | worked example: **Campfire Stories #1**, Dyatlov Pass (mystery series format, 73 s) |
| `reels/episodes.json` + `index.html` | the website: every episode, newest first (deploys as-is to Vercel or any static host) |

**Study the three reels before writing your own.** Their `web/shots.js` and `web/env2.js` show the drawing style,
timing and camera language better than any description.

---

## 1. Setup (once)

Needs **ffmpeg, Node 18+, Python 3.9+, git, curl** on macOS, Linux or **WSL** on Windows. The scripts are bash and
will not run in plain PowerShell.

```bash
bash install.sh           # engine + ~1 GB of local voice models; also links the skills into ~/.claude/skills
```

On Linux and WSL, `install.sh` exports `npm_config_onnxruntime_node_install_cuda=skip`. Without it, a CUDA download fails
silently and every quick renderer later dies with just "render failed".

Then set these in every shell you use for reels:
```bash
ROOT="$(pwd)"                                   # this folder
ENGINE="$ROOT/engine/skills/stick-figure/engine"
KIT="$ROOT/engine/kit"; PY="$KIT/.venv/bin/python"; export NODE_PATH="$KIT/node_modules"
SKILL="$ROOT/plugins/zachdfilms/skills/zachdfilms"
```

---

## 2. The pipeline (stages; show each one to the user unless they said "just make it")

### Stage 1: Brief
Topic, styles (by number), length, voice, tone, audience, must-avoid. Fill what you can; ask only if the topic is
unclear. Defaults: 40 s explainer / 70 s story, Kokoro voice, curious tone, 13+.
- The user picks styles **by number from pictures**, never by name: `python3 "$SKILL/tools/pickgrid.py" --for "<topic>"`
  writes `pick-page1.jpg`. Show it, suggest a mix in one line ("I'd do 1 + 4 + 9"), and wait for numbers.
- **Spine:** the first engine style that can carry a whole reel. 1 is stick figure (ideas, history, science, stories);
  2 or 32 is 3D cartoon (physical "could X" questions). Other engine numbers become 3–5 s **inserts**. `ai` numbers become
  **prompts** for a video service (Veo, Kling, Runway) that the user generates and you splice in later.
- **Autopilot** ("just make it", "press play", `auto=yes`): pick everything yourself, never skip the fact-check, deliver
  the MP4 plus a short report.

### Stage 2: Script (`script.json`, a list of sentences)
- About **3 words per second** (40 s ≈ 120 words; 70 s ≈ 200). One idea per sentence.
- Explainer shape: hook (in action on frame 1), common belief, a turn on "But", examples that build, **one mechanism
  shot**, then a payoff that answers the hook (ideally loops back to its first image).
- Story shape (Campfire Stories): **the fire** (the same opening line style every episode), **the legend**, back to the
  fire ("That's the campfire version"), **the daylight version** (what records and science say), **the ember** (what is
  still unexplained, ending on a question to the viewer).
- **Fact-check every claim with real sources and list them. Hedge theories** ("scientists think", "could explain",
  "maybe"). Never state speculation as fact and never invent a citation. Search the web; prefer journals, textbooks,
  major outlets and official records.
- Write numbers as words for the voice ("nineteen fifty nine") and map them back for captions in `captions.json`
  (`{"nineteen fifty nine": "1959"}`).

### Stage 3: Shot sheet
One row per line: time, style, what is on screen, caption, sound. About one new setup per sentence, most 2–4 s, the
mechanism shot longer. At most one insert per ~8 s so the reel keeps one visual identity.

### Stage 4: Build (stick-figure spine)
```bash
mkdir -p reels/<slug>/audio && cp -r "$ENGINE/template/web" reels/<slug>/
cd reels/<slug>      # write script.json and captions.json here
"$PY" "$ENGINE/tools/tts_kokoro.py" am_michael 1.0      # voices: am_michael (storyteller), af_heart (warm), bm_george, ...
cp audio/vo_kokoro.wav audio/vo.wav
"$PY" "$ENGINE/tools/align.py" audio/vo.wav               # -> audio/words_new.json: every word's start time
```
**Accents** (South African, Nigerian, Kenyan, Irish, Indian, Australian…): `"$PY" -m pip install edge-tts`, then
`"$PY" "$SKILL/tools/tts_accent.py" en-ZA-LukeNeural +4%` writes `audio/vo_accent.mp3` (free, online, no key). Build with
`bash "$ENGINE/make.sh" . audio/vo_accent.mp3`, which aligns that take. Number words are often heard as digits, so map them
in `captions.json` (`{"two": "2"}`); that also gives maths reels digit captions. See `reels/power-zero/`.
Read the word times, then write:
- `web/env2.js`: your props (add `<script src="env2.js"></script>` after `env.js` in `web/index.html`).
- `web/shots.js`: `SHOTS.push({start, end, tr: 'whip'|'cut', draw(ctx, lt, t){...}})`, timed to **line starts** from
  `words_new.json`. `lt` is time inside the shot and `t` is global time.
- `audio.py`: SFX cues placed at word times plus a music bed. Copy a worked example's `audio.py` and change the cue list
  and the music layout at the bottom.

Building blocks in the engine (`web/lib.js`, `chars.js`, `env.js`): `drawStick` (rig with faces, arms, `ik`, `sil` for
silhouettes, **pass `hat: 'none'`** or it wears the pirate bandana), `kf`, `ease`, `backOut`, `shake`, `burst`, `puff`,
`sparkle`, `sweat`, `drawCloud`, `drawSun`, `text`, `darkness`. The worked reels add more you can copy: night sky,
campfire, mountains, snowfall, tent, footprints, trees, case files with stamps, cells, organs, rulers and badges.

### Stage 5: Review (non-negotiable)
```bash
node "$ENGINE/tools/render.js" stills 1.5,6.0,12.3,...    # writes stills/s_<t>.jpg
```
Make a contact sheet and **look at it**. Check:
- Captions sit at y ≈ 1250–1420. Keep faces and key props out of that band.
- Keep everything inside x 100–980 and y 220–1500 (platform UI covers the rest).
- No labels stacked on captions, no empty dark bands at the bottom of the frame, no default pirate hats.
Fix, re-render the stills, then build:
```bash
WORKERS=4 bash "$ENGINE/make.sh" .            # -> <slug>.mp4 (voice kept, words aligned, mix, parallel render, mux)
```
Pull 6–10 frames from the final MP4 and check them too.

### Stage 6: Inserts and AI clips (optional)
- Quick inserts: write `<name>.<skill>.json`, run that skill's `build.py`, check its `.sheet.jpg`.
- AI clips: write prompts from `styles.json` → `prompt`, one per window, with file names. The user generates them.
- Splice: `python3 "$SKILL/tools/splice.py" spine.mp4 final.mp4 --insert 10.4:13.9:clip.mp4 ...` (see
  `reels/zygote/splice.sh`, which skips missing clips).

### Stage 7: Publish
- Make a posting copy: `ffmpeg -i <slug>.mp4 -c:v libx264 -crf 21 -preset slow -c:a copy -movflags +faststart <slug>_post.mp4`.
- Make a 720p share copy (`<slug>_share.mp4`, `-vf scale=720:1280 -crf 26`) and a `poster.jpg` from the hook frame.
- Add an entry at the **top** of `reels/episodes.json`, and the website shows it.
- Write `reels/<slug>/README.md`: the claims table (claim, established or hedged, source), plus post copy: a hook title,
  a caption with hashtags, and a **pinned "Sources:" comment**.
- **Watermark / logo:** `bash "$SKILL/tools/watermark.sh" <slug>.mp4 logo.png <slug>_post.mp4`. It keys out a black
  background, puts the logo on a small dark tile top-right (clear of captions and side buttons), and encodes the posting copy.
  Make the share copy and poster from the watermarked file.
- Keep full-size MP4s out of git (each reel has a `.gitignore`).

---

## 3. House style
- Captions are 1–2 words, lowercase, no punctuation, Poppins Bold, white with a dark outline (the engine does this).
  No em dashes anywhere on screen.
- Bright saturated colours, ink outlines `#221c22`, contact shadows, slow push-ins with handheld drift, whip
  transitions with motion blur. An impact is a burst, a shake and a flash.
- SFX sit under the voice. The music is quiet and ducked, never loud at the start.
- Night or mystery reels use the same rig with a dark palette, firelight and wind.

## 4. Ethics and platform rules (keep the channel alive)
- Real people who died: **never draw bodies or invent details about victims.** Use symbols (candles, an empty pair of
  boots, a dropped scarf).
- Label made-up scenes as illustration. Never present AI footage as real footage or real medical imaging.
- TikTok and YouTube require an **AI-generated label** on realistic AI clips. Code-drawn cartoons need none.
- Don't impersonate real channels or brands. The style is a genre; the name and branding must be your own.
- YouTube's "inauthentic content" policy targets mass-produced templates. Original scripts, real sources and a
  consistent format are the defence. Recording the voice yourself (`make.sh . ~/take.mp3`) is the strongest signal.

## 5. Known gotchas
| Symptom | Fix |
|---|---|
| Quick renderers say "render failed" | `export npm_config_onnxruntime_node_install_cuda=skip`, then re-run `engine/kit/setup.sh` |
| 3D engine stills: `ERR_MODULE_NOT_FOUND` (three, playwright) | `install.sh` links `engine/skills/zach-d-films/engine/node_modules` to `engine/kit/node_modules` |
| ffmpeg in a `while read` loop eats the list | add `-nostdin` |
| `align.py`: "script changed since the animation was timed" | delete `audio/words_ref.json`, re-align, re-time `shots.js` |
| JS: "Unary operator used immediately before exponentiation" | write `-(x ** 2)`, not `-x ** 2` |
| Two arrays of different length when adding sounds | trim both to `min(len(a), len(b))` |
| Stick people wear a pirate bandana | pass `hat: 'none'` to `drawStick` |

## 6. Definition of done
The MP4 plays, the voice and captions are in sync, frames are checked, every claim has a source or a hedge, the README
has the claims table and post copy, the episode is in `episodes.json`, and the user gets the file plus a short report:
styles and why, what was hedged, and any optional AI-clip prompts.
