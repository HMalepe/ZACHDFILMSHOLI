# 3. Shot sheet

One row per script line. Times come from the aligned voiceover (`words.json`) once the voice is made; until then they are estimates.

| # | Time (s) | Line | Style / renderer | On screen | Camera | Caption | Sound |
|---|---|---|---|---|---|---|---|
| 1 | 0.0–2.4 | What if ...? | spine | | push in | | whoosh |
| 2 | | | spine | | | | |
| 3 | | | insert: /graph `name.graph.json` | number counts to ... | (built in) | (none: the insert has its own text) | |
| 4 | | | insert: realistic `shot04.mp4` | see realistic-shot sheet | | | |

Style budget: no more than one insert per 8 seconds. Inserts last 3 to 5 seconds.

Insert spec stubs (copy into the matching file and fill in):
- `/graph`: `{"label": "", "values": [], "final": 0, "suffix": "", "dark": true}`
- `/map-route`: see `~/.claude/skills/map-route/SKILL.md` (start, end, distance, ETA)
- `/kurzgesagt`, `/low-poly`, `/minecraft`, `/breakdown`, `/dan-koe`, `/minimalistic-graphics`: see each skill's `SKILL.md` Spec section.
