# Generation plan (RUN 2026-12-10: final batch, 480 credits; see manifest.json for what changed)

**Continuity method:** each clip starts from the **last frame of the previous clip**, so the drawing builds up on one board
with the same hand, marker and camera. The last frame is extracted locally and uploaded to OpenArt as the next start
frame (`openart_upload_sign` + PUT; this upload path is still untested).

**Common prompt suffix (every clip):** "Locked-off overhead camera, no camera movement. Same hand, same black marker, same
board, lighting and framing as the first frame. The marker tip stays in contact with the board and every new line appears
progressively behind the tip, never ahead of it. Lines already on the board stay exactly as they are. No text, letters
or numbers. Soft marker sound, no music."

| Clip | Start frame | Action prompt (plus suffix) |
|---|---|---|
| A0 | (image) | **Start frame, 2K, regenerated from the approved reference** (`image2image`): same board, hand resting at the lower right, board blank. |
| C1 | A0 | The hand draws a clean side-view outline of a human brain on the left half of the board: rounded top, lower curve, front and back. Outline only, no inner folds yet. |
| C2 | end of C1 | The hand adds the cerebrum's folds inside the outline with short curving lines, then draws three thin dividing lines that split it into four lobe regions. |
| C3 | end of C2 | The hand draws a small rounded cerebellum under the back of the brain with fine parallel curves, then a short brainstem going down into the top of the spinal cord. |
| C4 | end of C3 | On the right half of the board, the hand draws one neuron: a round cell body with branching dendrites and a long axon ending in small branches. |
| C5 | end of C4 | The hand draws a second neuron just after the first axon's end, leaving a small gap between them, then a few small dots in the gap and a bold arrow along the first axon. |
| C6 | end of C5 | The hand draws thin connecting lines between the brain and several tiny neurons, forming a small network, then lifts the marker and leaves the frame, leaving a clean finished diagram. |

**Accent colour:** one restrained colour (violet) for the lobe divisions and the signal arrow, added in post as an overlay
so the board stays black-on-white.

## Credit estimates (quoted with `openart_model_cost`, 2026-12-06; prices are per job at the stated settings)

| Pass | What | Credits |
|---|---|---|
| Draft | A0 Seedream 5.5 image2image 2K 16:9 (28) + 6 × Vivix W1 image2video 8 s 720p (40) | **268** |
| Final, option 1 | 6 × Vivix W1 image2video 8 s 1080p (80) | **480** |
| Final, option 2 | C1 and C4 on Veo 3.1 lite 8 s 1080p, no audio (240 each) + 4 × Vivix 1080p (80) | **800** |

Balance after the capability test: 3,966 credits. Re-quote before running; prices are final only at generation time.
