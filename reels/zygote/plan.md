# How a human baby is made: zygote to embryo (style 58)

## 1. Brief
| Field | Value | Why |
|---|---|---|
| Topic | How a human baby is made, from zygote to embryo (ends at week 8, where "embryo" becomes "fetus") | the request |
| Styles | **1 (stick figure) spine + 58 (Performance Capture) inserts + 4 (dark graph) insert** | 58 is an AI-only style, and an AI style can't be the spine; with no spine given the skill uses 1 for explainers |
| Length | 48 s | the fact-checked script needs ~140 words; cutting to 40 s would drop the layers beat |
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

## 3. Shot sheet
| Time | Line | Style | On screen | Caption |
|---|---|---|---|---|
| 0.0–3.5 | 1 | **58 insert** | realistic 3D adult looks at their own open hand, slowly, wondering | "one cell" |
| 3.5–9.5 | 2–3 | 1 spine | stick figure with a growing-bigger arrow, crossed out; one dot splits into a crowd of differently coloured dots | "but first" |
| 9.5–15.5 | 4 | **4 graph insert** | count-up 23 + 23 → 46 | "46" |
| 15.5–20 | 5 | 1 spine | a round cell splits 1 → 2 → 4 → 8, whip pan on each split | "two" "four" "eight" |
| 20–26 | 6 | 1 spine | hollow ball rolls down a cartoon tube and sinks into a soft pink wall | "day 5" "day 7" |
| 26–33 | 7 | 1 spine | three stacked layers in three colours, icons pop out of each (skin, bone, lungs) | "3 layers" |
| 33–37 | 8 | **58 insert** | realistic 3D parent's face reacting as a heartbeat sound starts (dramatised, labelled "illustration") | "day 22" |
| 37–44 | 9 | 1 spine | ruler next to a 3 cm curled embryo silhouette, label flips "embryo" → "fetus" | "3 cm" |
| 44–48 | 10 | **58 insert** | same adult from shot 1 closes their hand; cut to black | "one cell" |

Three 58 inserts in 48 s keeps to the "one insert per 8 s" rule.

## 4. Realistic-shot prompts (style 58, Performance Capture)
Make these in Veo, Kling or Runway (9:16, ~4 s each), then drop them in `reels/zygote/inserts/`:
1. **hook.58.mp4**: "Realistic 3D character with captured facial performance. A calm adult in soft window light raises an open hand toward their face and studies it with quiet wonder; subtle eye movement and a slow blink. Vertical 9:16, about 4 seconds, one clear action, no text, no logos."
2. **heart.58.mp4**: "Realistic 3D character with captured facial performance. A parent in a dim clinic room hears something off-camera; their eyes widen and a slow, emotional smile forms. Vertical 9:16, about 4 seconds, one clear action, no text, no logos, no medical screens."
3. **close.58.mp4**: "Realistic 3D character with captured facial performance, same calm adult as before. They close their open hand gently and look straight into the lens. Vertical 9:16, about 4 seconds, one clear action, no text, no logos."

These are dramatised CGI characters. Nothing in them is presented as real footage.
