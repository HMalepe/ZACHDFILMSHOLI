# 4. Realistic shot prompts (only if the brief asks for realistic shots)

The animation engine cannot make photoreal footage. Generate these clips in a video service you have (Veo, Kling, Runway or
similar), save them as `shotNN.mp4`, and splice them in with `tools/splice.py`. Generate 9:16 at 1080x1920 if the service
allows it; if not, splice.py crops to fill the frame.

Copy one block per shot:

```
Shot NN  (window START–END s, LENGTH s)
Subject:      [who or what, with scale and count]
Action:       [one clear action that matches the line]
Setting:      [place, era, time of day, weather]
Camera:       [lens and move, e.g. 24 mm slow push in, low angle]
Light:        [e.g. golden hour backlight, overcast soft]
Style:        photoreal, natural colour, documentary
Aspect:       9:16 vertical
Length:       [LENGTH] s, no cuts
Avoid:        text, logos, watermarks, real people's faces, gore
Line it covers: "[voiceover line]"
```

Rules:
- One action per clip. Generators blur long or multi-step actions.
- Keep the spine's captions off realistic shots, or keep them short, because generated detail behind text reads as noise.
- Label counterfactual scenes as illustrations in the caption or the post. Never present generated footage as real footage of an event.
