# Claude Code

Follow @AGENTS.md: it is the full reel-making playbook.

After `bash install.sh`, the skills are also available as slash commands: `/zachdfilms`, `/stick-figure`, `/graph`, `/low-poly` and the others in `engine/skills/`.
Or install the plugin: `/plugin marketplace add ./` then `/plugin install zachdfilms@zachdfilms-holi`.

---

# Solupair Media studio (the website and production workspace)

The homepage is now the **Solupair Media** explainer studio. The reel toolkit landing moved to `/zachdfilms/`.
Read `docs/studio/ARCHITECTURE.md` first. Kit source docs: `docs/studio/` (workflow, quality gate, naming, prompts).

## Non-negotiable rules
1. The site is static HTML. Edit `studio/styles.json` or `tools/build-site.mjs`, then run `node tools/build-site.mjs`; never hand-edit the generated pages (`index.html`, `styles/`, `work/`, `process/`, `about/`, `contact/`).
2. Before committing: `node tools/validate.mjs && node tools/build-site.mjs --check && node --test tools/validate.test.mjs`.
3. **OpenArt: never submit a paid generation without showing the user the prompt, model, settings and the price from `openart_model_cost`, and getting an explicit yes.** Batches only after the exact batch is approved. No silent retries of failed jobs.
4. Every generated asset is downloaded into `production/projects/<id>/generated/` (OpenArt returns a CDN URL in `openart_creation_get` once `COMPLETED`) and logged in that project's `manifest.json`: model, mode, settings, prompt, jobId, sourceUrl, credits, date, review notes.
5. Assets start as `pending_approval`. Only the user can approve; record `approval: {by, date}`. Only `approved` assets may appear on the public site.
6. No fabricated clients, testimonials, statistics, awards or showreels. Placeholders are labelled "Demo in production".
7. Explainers are fact-checked with sources (see `AGENTS.md` stage 2). AI footage is never presented as real footage or medical imaging. Exact labels and text are added in post (the code engine), not trusted to AI.
8. Never deploy (merge to `main`), change billing or delete anything without the user's explicit go-ahead. No secrets in the repo.
9. Contact: info@solupair.co.za (mailto links only; there is no form backend).
