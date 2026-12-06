# MASTER EXECUTION PROMPT — PREMIUM EXPLAINER STUDIO

You are working inside my EXISTING GitHub repository. I have already connected my OpenArt account to Claude Code. I want you to build the studio website and a practical AI-assisted production workflow using the existing project wherever possible.

Read `CLAUDE.md` and all relevant files in `docs/` before proceeding.

## CRITICAL EXECUTION MODE
Do not start by rewriting the application. First audit the repository and connected tools. Do not generate images or videos yet. Do not spend OpenArt credits. Do not deploy. Do not make destructive changes.

### PHASE 0 — REPOSITORY AND INTEGRATION AUDIT
Inspect:
- Current framework, app structure, routes, package manager and scripts.
- Existing UI system, styling, fonts, component library and animation dependencies.
- Existing backend, database, authentication, file storage and environment variables (names only; never print secret values).
- Existing GitHub and Vercel configuration.
- Existing tests, linting, type checking and build commands.
- OpenArt MCP tools currently available to this Claude Code session.

For OpenArt, identify from the real connected tool descriptions:
- Image generation tools.
- Text-to-video tools.
- Image-to-video tools.
- Reference image/character consistency support.
- Generation status and result retrieval.
- Asset download/export workflow.
- Credit balance or cost estimation, if available.
- Actual supported models, resolutions, aspect ratios, duration limits and settings.

Do not invent missing capabilities. Record unknowns.

Deliver an audit report and proposed implementation plan. Stop for approval before modifying files.

### PHASE 1 — SAFE PROJECT FOUNDATION
After approval:
- Add or update project documentation.
- Create a structured 12-style content configuration compatible with the current framework.
- Create a production asset manifest/schema.
- Add project status definitions: idea, research, script, storyboard, reference, generation_pending, generated, editing, review, approved, published, rejected.
- Add asset statuses: draft, pending_approval, approved, rejected, published.
- Add an example project for “How the Human Brain Works”.
- Add validation and tests for the configuration.
- Preserve all existing application behaviour.

### PHASE 2 — PREMIUM PUBLIC WEBSITE
Implement within the existing design system:
- Homepage with a distinctive studio proposition and strong visual hero.
- Animation styles index containing all 12 styles.
- Individual detail views/pages for each style.
- Portfolio/showreel page.
- Production process page.
- About/studio page if appropriate.
- Contact/project enquiry page.
- Responsive navigation and footer.

The 12 styles:
01 Cinematic 3D Explainer
02 Premium 2.5D Parallax Illustration
03 Editorial Mixed-Media Animation
04 Isometric World-Building
05 Scientific Visualisation and Molecular Animation
06 Handcrafted Whiteboard and Line-Art
07 Character-Led 2D Storytelling
08 Kinetic Typography and Graphic Storytelling
09 Cinematic Documentary Motion Design
10 Futuristic Data and Infographic Motion
11 Tactile Paper-Craft and Stop-Motion
12 Premium Interface and Product Explainers

Visual direction:
Premium editorial creative studio, sophisticated typography, confident whitespace, deliberate composition, restrained colour, cinematic imagery, high-quality motion and excellent accessibility. Avoid generic SaaS templates and overused glassmorphism. The site should feel like a real creative production studio, not an AI tool directory.

Every style page should include:
- Style name and concise description.
- Best educational applications.
- Sample caption.
- Creative direction.
- Approved demonstration video or clearly labelled placeholder.
- Poster/thumbnail.
- Production enquiry call to action.

Do not fabricate client projects, testimonials, statistics, awards, or completed showreels.

### PHASE 3 — INTERNAL PRODUCTION WORKSPACE
Build only if it fits the existing application architecture and can be secured appropriately. Do not expose internal controls publicly.

Create a production workspace with:
- Project list and project detail.
- Topic, target audience, learning objectives and duration.
- Style selection.
- Script and storyboard fields.
- Reference image and asset library.
- Generation requests and job statuses.
- Review/approval controls.
- Production notes and version history.
- Credit usage/cost records where the connected integration exposes them.

A project must not be marked approved or published automatically.

### PHASE 4 — OPENART WORKFLOW
Use only the connected OpenArt tools discovered in Phase 0. Do not assume a particular MCP tool name or API.

Design the workflow:
1. Prepare creative brief.
2. Draft prompt and visual reference plan.
3. Display selected model and settings.
4. Estimate credits if supported.
5. Ask for explicit approval.
6. Generate only the approved assets.
7. Track generation job/status.
8. Retrieve/download the outputs using the documented method.
9. Save asset metadata and files in the correct location.
10. Present outputs for human review.
11. Mark approved only after the user chooses approval.

If the MCP integration cannot download an output or expose a required feature, provide a manual export/import fallback and document it.

Do not build a fake “Generate” button that does not call a real integration. Do not claim browser-side code can directly invoke Claude Code MCP tools. Keep MCP orchestration in the environment where it actually runs.

### PHASE 5 — FIRST PILOT: WHITEBOARD EXPLAINER
Prepare a pilot called “How the Human Brain Works” using Whiteboard and Line-Art.

The visual direction must show a realistic human hand holding a marker, drawing educational diagrams progressively on a clean whiteboard or paper surface. It should resemble a polished teacher/explainer video, not a static illustration.

Plan a short sequence:
- Establish clean board and hand/marker framing.
- Draw a simple brain outline.
- Add labelled regions and arrows.
- Show a simple signal pathway or conceptual diagram.
- End with a clean summary composition.

Factual content must be checked against reliable educational/scientific sources before final production. Do not invent anatomical details. Keep labels legible and avoid relying on AI-generated text if it is unreliable; add final labels in post-production.

Before any OpenArt generation, present:
- Number of images and clips.
- Exact prompts.
- Model and settings.
- Expected credit cost, if available.
- Any uncertainty or limitations.

Wait for approval.

### PHASE 6 — MEDIA AND DEPLOYMENT
- Use an appropriate storage/CDN strategy for large video assets.
- Keep drafts private and public assets separate.
- Use poster images and lazy loading.
- Do not autoplay audio.
- Respect reduced motion.
- Add metadata, captions/subtitles and accessible controls.
- Verify production build and tests.
- Do not deploy to production until explicitly approved.

### PHASE 7 — ACCEPTANCE TESTS
Verify:
- Existing functionality remains intact.
- All 12 style records render.
- Every style has a detail view.
- Missing videos show intentional placeholders, not broken media.
- Video player controls work.
- Responsive layouts work on mobile/tablet/desktop.
- No secret is exposed in client bundles.
- Only approved assets can be published.
- OpenArt integration claims match actual tested capability.
- Build, lint, type checks and relevant tests pass.

## FIRST RESPONSE REQUIRED
Start with Phase 0 only. Give me:
1. Repository audit.
2. OpenArt MCP capability audit.
3. Risks and missing information.
4. A phased implementation plan.
5. Files you propose to change.

Then stop and wait for my approval. Do not generate assets or spend credits.
