# Production workspace

Everything that is not public lives here, one folder per project:

```
production/projects/<project-id>/
  brief.md          topic, audience, objective, style, runtime, guardrails
  sources.md        every claim with its source (before any script is final)
  script.md         narration, versioned in git
  storyboard.md     shot list: time, visual action, on-screen text, sound
  prompts.md        generation prompts under review (approved ones are copied into manifest.json when run)
  manifest.json     every asset: status, model, settings, prompt, OpenArt job id, credits, review, approval
  generated/images  downloaded OpenArt images
  generated/videos  downloaded OpenArt clips
  edit/             assembly files (splice lists, captions, engine overlays)
  exports/          masters for review
```

**Project status:** idea → research → script → storyboard → reference → generation_pending → generated → editing →
review → approved → published (or rejected).

**Asset status:** draft → pending_approval → approved → published (or rejected). `approved` and `published` need
`approval: {"by": "...", "date": "YYYY-MM-DD"}`, written only after the user says so. `tools/validate.mjs` enforces this.

**OpenArt loop (verified 2026-12-06):** price with `openart_model_cost`, get approval, submit, poll
`openart_creation_get` until `COMPLETED`, download `resources[].url` (public CDN link) with curl into `generated/`,
log it in `manifest.json`. A `resource:<id>` handle from a finished job can be passed straight back as a start frame or
reference for the next generation, with no re-upload.

**Draft vs final:** draft passes use the cheapest model that answers the question (Seedream 5.5 at 9 credits per image, Vivix W1
at 25 credits per 5 s clip). Finals use Veo 3.1 or Kling once the draft is approved.
