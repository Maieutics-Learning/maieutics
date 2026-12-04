# Fresh-eyes N-redesign v1.0 — single MATH (2026-12-04, backend live) → NEEDS-PATCH, adopted as framing → v1.1

## Raw reply (verbatim)
**VERDICT: NEEDS-PATCH**

**Audit:**
1. **Power:** n=28 is catastrophically underpowered. With 1000-shuffle nulls, you are chasing noise. The prior result (0.38-0.61) falling "inside null" confirms the signal-to-noise ratio is abysmal.
2. **CIs:** Wilson difference-CIs at n=28 are too wide to distinguish marginal routing gains. You will fail to reject H0 unless the effect size is gargantuan.
3. **Routing Logic:** Argmax-margin vs. norm/majority is well-posed only if the frozen LMs exhibit consistent logit-scale bias. Otherwise, "length-normalized margin" is an arbitrary heuristic.

**Hardest Test:**
**The Delta Significance Gap.** Prove that R1/R2 can statistically outperform R0 at n=28 without the CIs overlapping zero. (Spoiler: they won't). Increase n by 5x or admit this is a pilot, not a proof.

## Adjudication (owner)
- Power/CIs (n=28 thin): ADOPT as framing — pilot-scale descriptive, CIs quantify not prove, overlap-zero fileable, wins need held-out confirm (gate unchanged). 5x-n REJECTED (scope-breaking).
- R1 logit-scale assumption: ADOPT — margin-vs-dots scatter check from filed tables, mis-specification reported as such.
- Patch: v1.1 framing section. Score: 1 adoption class.
