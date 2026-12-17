# Cheese pilot v9c rereq — battery RAW (2026-12-17)

Sealed legs on frozen `cheese-neorl-v9c-rereq.md` (5843 chars fetched
live), outcomes withheld, no leg saw another. Full results verbatim
BEFORE adjudication (agents-augment §3). OpenRouter not attempted
(repeat capacity failure precedent).

## Leg 1 — generateText fresh-eyes — PARTIAL

**VERDICT: PARTIAL**

### Findings

1. **Ambiguity in "Anti-pacing Penalty" Implementation:** The spec defines the penalty $A$ as `fieldSD`, but the formula $A * \max(0, 1 - \text{age}/50)$ relies on a hard-coded decay constant (50). It is unclear if "age" is measured in total test steps or steps since the specific tile was last occupied. If the former, the penalty vanishes almost immediately; if the latter, the "trap 2" fix relies on an arbitrary constant (50) that is not derived from the field scale, creating a potential "tuning" leak.
2. **Information Leak (TD Diagnostics):** The requirement that TD diagnostics "must reproduce the v9b ledger's tdgvf rows exactly" is a strong integrity check, but the spec doesn't define the *mechanism* of verification. If the implementer checks this *during* the run to ensure the field is correct before harvesting, it is a valid guardrail. If they use it to select a seed or "correct" a run, it becomes post-hoc tuning.
3. **Discriminative Power of Readings:** The readings are well-constructed to distinguish between "the TD content works" vs. "the harvesting architecture works." Specifically, the `tdPureAnti` vs. `tdShuffleAnti` pairing effectively isolates whether the learned GVF values actually contribute to the rescue or if any randomized field + anti-pacing would suffice.
4. **Spec Hole (Tie-breaking):** For `tdGoalAnti`, the spec defines ties as "lowest tile id." However, for `tdPure` and `tdPureAnti`, it specifies `argmax` without a tie-breaking rule. In a grid of 900 rooms, ties in TD values are likely; the resulting path (and thus the cost) will vary based on whether the implementer uses `first-found` or `random` tie-breaking.
5. **Physical Plausibility (The "Anti" Scale):** The fix for Trap 2 sets the penalty amplitude to the `fieldSD`. This is a bold assumption that the "noise" of the field is the correct magnitude to break a 2-cycle. If the field is too smooth, the penalty may be negligible; if too volatile, it may override the TD signal entirely.

### Cheapest Next Fix
**Define the tie-breaking rule for all `argmax` operations** (e.g., "lowest tile ID") and **explicitly define "age"** (e.g., "number of steps since the current tile was last visited") to ensure the anti-pacing penalty is implemented consistently across all arms.

## Leg 2 — Gemini math/implementation — TRANSPORT-MISSING (single attempt, owed)

{ok:false, reason:"You exceeded your current quota, please check your plan and billing details. For more information on this error, head to: https://aistudio.google.com/docs/rate-", wallMs:19556.56, model:"gemini-flash-latest"} — leg OWED, counted neither way, not retried.

## Leg 3 — Groq alternative-explanation (openai/gpt-oss-20b) — ok:true

promptTokens 1771, completionTokens 1635, wallMs 2851.91. Full outputs verbatim:

**Verdict:** The experiment already contains the cheapest killer test for the rival mechanism that the age‑based anti‑penalty alone drives navigation (i.e., navigation is driven by the anti‑penalty rather than the TD‑learned GVF content).

---

### Findings

1. **Rival mechanism identified**
   *The anti‑penalty (age‑based penalty) is the sole driver of navigation.*
   In this view, the weighted visitation priorities (the field F) and the TD‑learned GVF values are irrelevant; the agent simply follows the anti‑penalty schedule, which biases it toward less‑visited rooms.

2. **Cheapest killer test**
   *Set the anti‑penalty to a constant (or zero) and compare performance to the full anti‑penalty arm.*
   If navigation collapses when the penalty is removed, the anti‑penalty is the key driver; if performance remains unchanged, the GVF content must be responsible.

3. **Does the design already contain this test?**
   Yes.
   - **tdPure vs. tdPureAnti** (paired test in section 4) directly compares an arm with no anti‑penalty to one with the full anti‑penalty, holding the weighted visitation field constant.
   - **tdPureAnti vs. tdShuffleAnti** (also in section 4) tests whether shuffling the GVF rows (destroying the learned content) affects performance while keeping the anti‑penalty intact.
   These two comparisons together constitute the minimal set of tests needed to rule out the anti‑penalty‑only hypothesis.

4. **Implication for the main claim**
   Because the design already includes the killer test for the anti‑penalty rival, any observed positive result that survives the paired comparisons cannot be attributed solely to the anti‑penalty. The remaining evidence must then be interpreted in light of the TD‑learned GVF content driving navigation.
