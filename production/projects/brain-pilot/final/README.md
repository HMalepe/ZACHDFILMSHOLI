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
- **Sound v2 (built to the Explainer Sound Design Kit, all synthesised in code, no samples; `edit/mix2.py` using the skill's
  `tools/sfx_lib.py`):** marker foley that follows the real pen strokes (measured from the picture with `tools/ink_track.py`),
  a soft sleeve rustle with hand movement, the cap clicked off at the start and back on with the marker set down at the end;
  taps on "three main parts"; pops on labels; four rising chimes on the four lobes; **a breath in and out on "breathing" and a
  soft lub-dub heartbeat on "heart beating"**; an electric pulse and hum on "electrical signal"; bubbles on "chemical
  messengers"; pulses, drops and node pops synced to the code-drawn network; ticks on "thought, memory, movement"; a closing
  low hit and success tone on the logo. Bed: quiet room tone plus a minimal ambient piano ducked under the voice; foley highs
  soften while William speaks. -13.9 LUFS.
- **Camera (from the Camera Angles & Shots Playbook, explainer sequence B):** a virtual camera moves over the finished frame
  (`CAM` keys in `edit/compose.py`): wide master, push in on the cortex, the brainstem and the cerebellum (with the breath
  and heartbeat), then the neuron and synapse, and a pull-out wide for the network. Labels ride inside the camera;
  captions and watermark stay fixed on top. Zoom stays at or under 1.42x.

## Credits
480 credits for this batch (6 × 80), plus the earlier 34-credit test, so **514 in total** for the project.
Clip 5 came out with a camera zoom and the second neuron in the wrong place, and is not used. On your call ("stay at
480, swap clip 6") the last 80 credits went on a corrected synapse clip, and the network ending is drawn in code.

## Rebuild
```bash
cd production/projects/brain-pilot/edit
python3 assemble.py                   # cuts the clips to the voice
# pen activity for the marker foley (skip the held frames):
python ../../../../plugins/zachdfilms/skills/zachdfilms/tools/ink_track.py pieces/base.mp4 audio/ink.json --skip 9.67:15.0,23.03:26.0,33.4:39.6,54.47:68.0
python mix2.py                        # kit venv python -> audio/mix.wav (sfx.py/mix.py are the older v1 sound)
node net.js geom.json net 13.6        # before assemble, if net/ is missing
python3 compose.py                    # labels, captions, watermark, end card, audio -> brain-explainer_master.mp4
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
