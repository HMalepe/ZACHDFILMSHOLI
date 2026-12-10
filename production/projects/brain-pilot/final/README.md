# How the Human Brain Works: final cut v01 (pending your approval)

| File | What |
|---|---|
| `brain-explainer_master.mp4` | 1920×1080, 30 fps, 71 s, H.264 + AAC, −13.9 LUFS. **Not in git** (39 MB); rebuild with the steps below |
| `brain-explainer_share.mp4` | 1280×720 copy for previews and the website |
| `poster.jpg` | thumbnail from the network ending (66.5 s) |
| `brain-explainer.srt` | captions for YouTube or Facebook (the master also has them burned in) |

## How it was made
- **Picture:** 5 Vivix W1 image-to-video clips, 8 s at 1080p each, chained so every clip starts on the previous clip's last
  frame (one continuous board). All prompts and job IDs are in `../manifest.json`.
- **Voice:** William (`en-AU-WilliamMultilingualNeural`, free via edge-tts), aligned word by word.
- **Labels, captions, violet signal and network animation, watermark, end card:** typeset and drawn in code, never by AI
  (`edit/labels.js`, `edit/net.js`, `edit/compose.py`).
- **Sound v3 (clean; `edit/mix3.py` with the skill's `tools/sfx_lib.py`, all synthesised in code):** only tonal cues. Soft
  pops on "three main parts" and on each label; four rising chimes on the four lobes; **a soft low heartbeat on "heart
  beating"**; an electric pulse on "electrical signal"; bubbles on "chemical messengers"; gentle pulses and a shimmer on
  the code-drawn network; chimes on "thought, memory, movement"; a success tone on the logo. Bed: a minimal ambient piano
  ducked under the voice. -13.7 LUFS. v2 (`mix2.py`) had marker foley, rustle, whooshes, taps and clicks made from
  noise; you heard them as plastic swishing and clapping, so v3 removes every noise-based sound (measured: 23% of
  background frames were noise-like in v2, 0% in v3).
- **Camera (from the Camera Angles & Shots Playbook, explainer sequence B):** a virtual camera moves over the finished frame
  (`CAM` keys in `edit/compose.py`): wide master, push in on the cortex, the brainstem and the cerebellum (with the breath
  and heartbeat), then the neuron and synapse, and a pull-out wide for the network. Labels ride inside the camera;
  captions and watermark stay fixed on top. Zoom stays at or under 1.42x.

## Vertical cut (9:16, TikTok / Reels / Shorts)
`brain-explainer_vertical_share.mp4` (720p; the 1080x1920 master is rebuilt by `edit/compose_vertical.py`). Same clips and
sound v3, no extra credits. Title band "How your brain actually works" on top, the board in the middle with its own
crop camera (it follows the drawing and pushes into the brain for the network ending), and larger captions below the board,
all inside the platform safe zone. The script checks that every label stays fully inside the crop while it is on screen.

## Credits
480 credits for this batch (6 × 80), plus the earlier 34-credit test, so **514 in total** for the project.
Clip 5 came out with a camera zoom and the second neuron in the wrong place, and is not used. On your call ("stay at
480, swap clip 6") the last 80 credits went on a corrected synapse clip, and the network ending is drawn in code.

## Rebuild
```bash
cd production/projects/brain-pilot/edit
python3 assemble.py                   # cuts the clips to the voice
# (mix2.py only) pen activity for the marker foley:
python ../../../../plugins/zachdfilms/skills/zachdfilms/tools/ink_track.py pieces/base.mp4 audio/ink.json --skip 9.67:15.0,23.03:26.0,33.4:39.6,54.47:68.0
python mix3.py                        # kit venv python -> audio/mix.wav (mix2.py = v2 with noise foley, sfx.py/mix.py = v1)
node net.js geom.json net 13.6        # before assemble, if net/ is missing
python3 compose.py                    # labels, captions, watermark, end card, audio -> brain-explainer_master.mp4
python3 compose_vertical.py           # 9:16 cut -> brain-explainer_vertical.mp4 (needs labels/ from compose.py)
```

## Claims (all on screen as said; sources in `../sources.md`)
| Claim | Status |
|---|---|
| Brain about 1.4 kg; three main parts; cortex is the cerebrum's outer layer | established (NINDS) |
| Four lobes and their roles | simplified, said as "involved in"; the on-screen note reads "simplified lobe map" |
| Cerebellum: balance and coordination; brainstem: breathing and heart rate | established (NINDS) |
| About 86 billion neurons | established, Azevedo et al. 2009 |
| Electrical signal down the axon, chemical messengers across the synapse | established (NIGMS, QBI); simplified diagram |
| Regions work together; the map is a simplification | said in the script and on screen |

Known simplifications: the drawn lobe line is a single central division (the frontal and parietal boundary), and the
second neuron sits below the axon rather than exactly at its tip. Both are covered by the "simplified map" captions.

## Post copy
**Title:** How your brain actually works, drawn in 70 seconds
**Caption:** 1.4 kg, about 86 billion neurons, and every thought is a chain of tiny signals. Here's the map, drawn by hand.
#brain #neuroscience #howitworks #science #explainer #whiteboard #learnontiktok #education
**Pinned comment:** Sources: NINDS Brain Basics (ninds.nih.gov); Azevedo et al. 2009, J Comp Neurol (86 billion neurons);
NIGMS and Queensland Brain Institute (synapses). Simplified diagram; drawn with AI-assisted animation, labels added by hand in code.

**Platform note:** the hand-drawing footage is AI-generated. YouTube and TikTok ask for the "altered or synthetic content"
label on realistic AI video, so tick it when you upload.
