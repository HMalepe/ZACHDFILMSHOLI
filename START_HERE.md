# START HERE: the ZACHDFILMS reel kit

Turn any question, story or business into a fact-checked, voiced, fully animated 9:16 reel. Every frame is drawn in
code, sound and music are generated in code, and the voice is free and local.

## 1. Requirements
macOS, Linux, or **Windows with WSL** (`wsl --install`, then work inside Ubuntu), plus ffmpeg, Node 18+, Python 3.9+,
git and curl.
- macOS: `brew install ffmpeg node python git`
- Ubuntu or WSL: `sudo apt install -y ffmpeg nodejs npm python3 python3-venv python3-pip git curl` (Node 18+; use nvm if apt's is older)

## 2. Install (once, ~1 GB of voice models)
```bash
unzip zachdfilms-kit.zip && cd zachdfilms-kit       # from the zip, or:
git clone https://github.com/HMalepe/ZACHDFILMSHOLI && cd ZACHDFILMSHOLI
bash install.sh                                       # the clone fetches the engine into engine/ on first run
```

## 3. Check it works: rebuild an example
```bash
bash rebuild.sh dyatlov        # -> reels/dyatlov/dyatlov.mp4 (73 s, Campfire Stories #1)
```

## 4. Open the folder in your agent and ask for a reel
| Agent | What it reads | Try |
|---|---|---|
| Claude Code | `CLAUDE.md` → `AGENTS.md`, plus the `/zachdfilms` skill | `/zachdfilms style=1 what if the moon disappeared?` |
| Cursor | `.cursor/rules/zachdfilms.mdc` → `AGENTS.md` | "Make a Campfire Stories episode about the Mary Celeste" |
| Codex / OpenAI agents | `AGENTS.md` | same |
| Windsurf | `.windsurfrules` → `AGENTS.md` | same |
| GitHub Copilot (agent mode) | `.github/copilot-instructions.md` → `AGENTS.md` | same |
| Gemini CLI | `GEMINI.md` → `AGENTS.md` | same |
| Cline / Roo | `.clinerules` → `AGENTS.md` | same |
| Anything else | point it at `AGENTS.md` | "Read AGENTS.md and make a reel about…" |

Use your agent's strongest model and let it run shell commands. The method relies on it rendering stills and looking
at them before the final build.

## 5. The website
`index.html` and `reels/episodes.json` are a ready landing page listing every episode. Deploy the folder to Vercel,
Netlify or any static host. Each new reel adds itself to `episodes.json`.

## What's inside
- `AGENTS.md`: the whole method (pipeline, house style, ethics, platform rules, gotchas)
- `plugins/zachdfilms/`: the director skill, 112-style catalogue, picker, splicer, fill-in templates
- `engine/`: the animation engine by Artem Novitckii (MIT, see `engine/LICENSE`)
- `reels/`: three worked examples with full source and voice tracks (dinosaurs, zygote, dyatlov)

Credits: animation engine © Artem Novitckii (MIT). ZACHDFILMS director skill, style catalogue and episodes by HMalepe. Fan-style tool, not affiliated with Zack D. Films.
