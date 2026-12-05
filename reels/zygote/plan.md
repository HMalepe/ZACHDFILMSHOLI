# How a human baby is made: zygote to embryo (styles 1 + 58 + 85)

## 1. Brief
| Field | Value | Why |
|---|---|---|
| Topic | How a human baby is made, from zygote to embryo (ends at week 8, where "embryo" becomes "fetus") | the request |
| Styles | **1 (stick figure) spine + 58 (Performance Capture) + 85 (Medical 3D) inserts** | 58 and 85 are AI styles and can't carry the voiceover, so 1 is the spine. The 23 + 23 = 46 beat is drawn in the spine instead of a graph insert: a line graph would mean nothing for chromosomes |
| Length | 45.7 s | the fact-checked script needs ~140 words; cutting to 40 s would drop the layers beat |
| Voice | Kokoro, local | default |
| Tone | curious, calm, one twist | default; it's a pregnancy topic, so wonder rather than jokes |
| Audience | general, 13+ | no graphic imagery; diagrams only |
| Ending | loops back to the hook ("one cell the size of a full stop") | |
| Must avoid | ultrasound or medical footage presented as real; claims about pregnancy outcomes | |

All ages are counted **from fertilization**. Doctors count pregnancy weeks from the last period, which adds about 2 weeks
(day 22 here is "week 5 to 6 of pregnancy" at a clinic). The reel says "after fertilization" once on screen so nobody gets confused.

## 2. Script (~140 words, ~47 s)
| # | Beat | Line | Claim | Source |
|---|---|---|---|---|
| 1 | Hook | You were once a single cell, about the size of a full stop. | established (egg ~0.1 mm) | UNSW Embryology, Week 1 |
| 2 | Belief | Most people think a baby just grows bigger. | framing | |
| 3 | Turn | But first, that one cell has to become hundreds of different kinds. | established | |
| 4 | Example | A sperm meets an egg in the fallopian tube. Each brings 23 chromosomes. Together, 46. That's the zygote. | established | NCBI StatPearls NBK554562 |
| 5 | Example | About a day later, it splits in two. Then four. Then eight. | established (~24 h) | WSU Gross Anatomy, Week 1 |
| 6 | Example | Day five: a hollow ball called a blastocyst. Around day seven, it burrows into the uterus wall. | established, approximate days (blastocyst day 4 to 5, implantation starts day 6 to 7) | UNSW Week 1; Cleveland Clinic, Blastocyst; Merck Manual |
| 7 | Mechanism | In week three, the cells split into three layers: skin and nerves; muscle, bone and blood; gut and lungs. | established (gastrulation) | ASU Embryo Project, Germ Layers |
| 8 | Escalation | Around day twenty-two, a tiny heart starts to beat. | established, hedged "around" (textbooks: day 21 to 23) | OpenStax A&P 19.5; PMC9225347 |
| 9 | Twist | By week eight, almost every body part has started, in a body three centimetres long. From here, it's called a fetus. | established (Carnegie stage 23, ~30 mm, ~90% of structures) | UNSW Week 8 and Carnegie Stages; O'Rahilly & Müller 2010 (PubMed 20185898) |
| 10 | Payoff | All of it, from one cell the size of a full stop. | answers line 1 | |

Hedged: every day number says "about" or "around" on screen, since sources differ by a day or two.

## 3. Shot sheet (as built, voiceover seconds)
| Time | Line | Spine shot (stick figure, built) | AI insert on top (optional) |
|---|---|---|---|
| 0.00–3.20 | 1 | person stares at a glowing dot in their palm; "you." with a yellow full stop | **58** hook.58.mp4 |
| 3.20–5.52 | 2 | small baby grows into a big one, big red X | |
| 5.52–9.12 | 3 | one smiling cell bursts into dozens of different cell types, "100s of kinds" | |
| 9.12–11.92 | 4 | sperm swim up a pink fallopian tube to a glowing egg | |
| 11.92–16.88 | 4 | 23 + 23 chromosomes merge into one cell: 46, ZYGOTE | |
| 16.88–20.16 | 5 | one cell splits 1, 2, 4, 8, with "days after fertilization" on screen | **85** split.85.mp4 |
| 20.16–23.28 | 6 | DAY 5, the hollow blastocyst ring with its inner clump | |
| 23.28–26.16 | 6 | DAY 7, the ball sinks into the uterus wall | **85** implant.85.mp4 |
| 26.16–32.88 | 7 | WEEK 3, three bands light up in turn: skin and nerves; muscle, bone and blood; gut and lungs | |
| 32.88–35.84 | 8 | DAY 22, a cartoon heart starts beating on the heartbeat sound | **58** heart.58.mp4 |
| 35.84–42.72 | 9 | WEEK 8, body parts pop in, a ruler reads 3 cm, "embryo" flips to "fetus" | |
| 42.72–45.70 | 10 | back to the palm, "you.", fade to black | **58** close.58.mp4 |

The spine alone is a finished reel (`zygote.mp4`). Each AI clip only replaces the picture in its window; the voice, captions and music stay.
The day-22 embryo is drawn in the cartoon shape of a later embryo so it reads at a glance; at day 22 the real one is a tiny tube about 2 to 3 mm long.

## 4. AI clip prompts
Make each in Veo, Kling or Runway at 9:16, about 4 seconds, save it in `reels/zygote/inserts/` under the file name given, then run `bash reels/zygote/splice.sh`. It splices in whichever clips exist and writes `zygote_final.mp4`.

**Style 58, Performance Capture (realistic 3D people):**
1. **hook.58.mp4**: "Realistic 3D character with captured facial performance. A calm adult in soft window light raises an open hand and studies a tiny glowing dot resting in their palm, with quiet wonder; subtle eye movement and a slow blink. Vertical 9:16, about 4 seconds, one clear action, no text, no logos."
2. **heart.58.mp4**: "Realistic 3D character with captured facial performance. A parent in a dim, warm room hears a soft heartbeat off-camera; their eyes widen and a slow, emotional smile forms. Vertical 9:16, about 4 seconds, one clear action, no text, no logos, no medical screens."
3. **close.58.mp4**: "Realistic 3D character with captured facial performance, the same calm adult as the first clip. They close their hand gently over the glowing dot and look straight into the lens. Vertical 9:16, about 4 seconds, one clear action, no text, no logos."

**Style 85, Medical / Scientific 3D:**
4. **split.85.mp4**: "Medical 3D visualisation in clean scientific light. A single round human embryo cell inside a clear protective shell divides into two cells, then four, then eight, each division a smooth soft pinch. Translucent pale-gold cells, soft blue background, shallow depth of field. Vertical 9:16, about 3 seconds, no text, no logos."
5. **implant.85.mp4**: "Medical 3D visualisation in clean scientific light. A tiny hollow ball of cells drifts down and gently nestles into a soft pink, velvety uterine lining, which folds around it. Translucent cells, warm rose tones, slow camera push in. Vertical 9:16, about 3 seconds, no text, no logos."

These are dramatised CGI, not real footage or real medical imaging. If the reel is posted with them, keep the spine's "illustration" feel and do not caption them as real scans.
