# Asset naming and folder conventions

Use lowercase kebab-case. Avoid spaces, ambiguous names and overwriting source files.

## Suggested project layout

production/
  projects/
    brain-pilot/
      brief.md
      research/
      scripts/
      storyboards/
      prompts/
      references/
      generated/
        images/
        videos/
      edit/
      exports/
      approvals/

## File naming
{project}-{style}-{scene}-{asset-type}-{version}.{ext}

Examples:
- brain-pilot-whiteboard-scene-01-reference-v01.png
- brain-pilot-whiteboard-scene-01-video-v01.mp4
- brain-pilot-whiteboard-poster-v01.jpg
- brain-pilot-script-v03.md

## Metadata to retain
- Asset ID
- Project ID
- Style ID
- Scene ID
- Asset type
- Prompt version
- Model and settings
- OpenArt job ID, if available
- Estimated/actual credits, if exposed
- Source/reference asset IDs
- Created timestamp
- Review status
- Approval record
- Storage location
