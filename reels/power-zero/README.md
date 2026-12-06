# Why? #1: Why is anything to the power of zero equal to 1?

**62.7 s · 9:16 · style 1 (stick figure) · voice: South African English (en-ZA-LukeNeural) · watermark: SP logo**

**The idea:** a kid walks down a staircase of powers. Every step down divides by 2 (8, 4, 2, …), so the step
for 2⁰ has to hold **1**. Then a "power machine" shows the deeper reason: every power starts at 1 and multiplies, so zero
multiplications leave you at 1. The reel also shows a powers-of-ten ladder, a step below zero (2⁻¹ = ½) and the
honest catch: 0⁰.

## Claims table
| Claim | Status | Source |
|---|---|---|
| x⁰ = 1 for any non-zero x | established | follows from xᵐ ÷ xⁿ = xᵐ⁻ⁿ, so xⁿ ÷ xⁿ = x⁰ = 1. [Exponentiation](https://en.wikipedia.org/wiki/Exponentiation) |
| Going down one power divides by the base (2³ → 2² is ÷2; 10³ → 10² is ÷10) | established | same |
| A product of no factors (the "empty product") equals 1 | established | [Empty product](https://en.wikipedia.org/wiki/Empty_product) |
| 2⁻¹ = ½ (negative powers continue the same pattern) | established | [Exponentiation](https://en.wikipedia.org/wiki/Exponentiation) |
| 0⁰ is disputed: many fields (algebra, combinatorics) define it as 1, while in analysis it is often left undefined | hedged ("mathematicians still argue") | [Zero to the power of zero](https://en.wikipedia.org/wiki/Zero_to_the_power_of_zero); D. E. Knuth, "Two Notes on Notation", *American Mathematical Monthly* 99 (1992), [arXiv:math/9205211](https://arxiv.org/abs/math/9205211) |

## Build
```bash
cd reels/power-zero
"$PY" ../../plugins/zachdfilms/skills/zachdfilms/tools/tts_accent.py en-ZA-LukeNeural +4%   # or keep the committed audio/vo.wav
bash "$ENGINE/make.sh" . audio/vo_accent.mp3                                                 # -> power-zero.mp4
bash ../../plugins/zachdfilms/skills/zachdfilms/tools/watermark.sh power-zero.mp4 brand/logo.png power-zero_post.mp4
```
`bash rebuild.sh power-zero` reuses the committed voice instead (then run the watermark line).

## Post copy
**Title / hook:** Why is 2⁰ = 1? (it's not a rule)

**Caption:** Your teacher said it's a rule. It's actually a pattern you can see 👀 Walk down the stairs with me.
#maths #math #mathstok #learnontiktok #southafrica #mzansi #explainer #exponents #education #stem

**Pinned comment:**
> Sources: exponent rules and the "empty product" (any maths textbook; en.wikipedia.org/wiki/Empty_product).
> 0⁰ really is debated: en.wikipedia.org/wiki/Zero_to_the_power_of_zero and Knuth, "Two Notes on Notation" (1992).
> Animation drawn in code; voice is synthetic.

**Next "why" episodes:** why can't you divide by zero? · why is a negative times a negative positive? · why is
0.999… equal to 1? · why is 0! = 1? · why do we use 360 degrees?
