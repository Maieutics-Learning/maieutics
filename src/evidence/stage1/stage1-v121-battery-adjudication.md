# Stage 1 v1.2.1 review — battery adjudication (2026-12-16)

Battery on frozen `stage1-mini-prereg-v1.2.1.md`: sealed artifact-only legs,
outcomes withheld, no leg saw another. No compute licensed or run.

- Leg 1: generateText (fresh-eyes single) → **PASS**.
- Leg 2: gemini-flash-latest (math/implementation audit) → **TRANSPORT-
  MISSING**: provider 503 "high demand" on 4 attempts (flash ×3 incl. one
  61s stall, gemma-4-26b-a4b-it fallback ×1), same superFetch transport
  that succeeded earlier today (71.6s/110.3s on v1.1/v1.2). Leg is OWED —
  one capped retry before countersign is recommended; do not treat the
  battery as 3/3 closed.
- Leg 3: groq openai/gpt-oss-20b (alternative-explanation) → **PARTIAL**.

## Leg 1 (generateText PASS) — endorsements, one note
Endorses SBM parameters, T* calibration, label-free LPA tie, twin symmetry
control, exact permutation, rig check. Note: ARI≡1 degenerate convention
could inflate if nav fails to explore, mitigated by |V_vis| reporting
(item 9). Ruling: AGREED, no patch — the mitigation is already in the spec.
Cheapest next (ER p_in=p_out graph): PARKED v2 stress, unchanged.

## Leg 3 (Groq PARTIAL) — rulings
1. "biased-rand" rival arm (uniform among least-visited) → REJECT:
   identity, not a rival. nav IS uniform selection over the
   least-visited slice (ties → seeded RNG over the slice). Same ruling
   as Groq v1.1-F2 (least-visited-random = redescription). No arm added.
2. Degree-greedy rival → PARTIAL/PARK v2: a degree-only walk carries no
   visited-count memory, so it is outside the claim's control set
   (rand = no memory, nb = 1-step memory); converges with the original
   Leg-3 degree-biased-frontier park. One v2 stress probe may test it.
3. Trace validation that nav steps follow the least-visited rule →
   PARTIAL/ACCEPT-as-checklist: the rule is specified (env + arms); a
   driver self-assertion over the filed trace is an implementation-review
   item for the frozen driver, not a spec-text change. Logged for the
   driver draft at countersign.
4. Require |V_vis| ≥ 10 for b3 → REJECT as a gate (new bar; reporting
   adopted as item 9; the <2 degenerate case is convention-covered).
5. n=50 seeds → REJECT (filed tradeoff, third sighting; n=20 + 16/20 at
   one-sided p≈0.0059 consistent with Stage 0; no tuning-to-reviewers).
6. M ≥ 100 STOP → REJECT (the M<40 STOP guards saturation; raising it
   retunes graph difficulty on reviewer opinion alone).
7. Calibration ceiling 50,000 → REJECT (20,000 is an abort/regenerate
   cap, orders of magnitude above observed cover times ~10^2–10^3).
8. Tie-break contained → AGREED (item 6).
9. RNG output assertion → REJECT as separate mechanism: b4 bit-identical
   rerun already verifies seed determinism end-to-end.
10. Start-node randomization → AGREED contained (per-seed filed starts).

## Score
Adoptions from this round: 0 spec changes (1 driver-checklist item).
Repeat complaints (rival-arm identity, n, calibration) died or were
already adjudicated; new-layer yield is barren on the two completed legs.
Stop rule: the loop closes on the Gemini retry — if that leg also yields
no adoptable finding, v1.2.1 is countersign-ready; if it finds a spec
hole, patch once (v1.2.2) and re-check the diff only.

## Verdict: v1.2.1 countersign-ready PENDING the owed Gemini leg
- Fire still needs: countersign of v1.2.1 + frozen driver + explicit
  fire order (unchanged). This battery licenses nothing.
- Owner choice still open from §item 8: claim-narrowing (as drafted) vs
  added ARI-vs-rand bar (would be v1.2.2). Drafted form stands until
  countersign rules otherwise.

## Addendum 2026-12-16 (later turn) — owner ruling + Gemini retry
- Owner ruling on item 8: "all of them should be measured and 'tested' but the only one that matters is the 'over-baseline' and the passing of the one we are genuinely testing" -> CONFIRMED as drafted (measure/report all; gate = over-baseline nav vs nb only). Written into spec item 8.
- Gemini retry (owner-ordered): 1 immediate + 7-attempt loop (flash/gemma alternating, 20s spacing, ~5 min): all 503 high-demand / 429 / fetch-fail. Same transport succeeded twice earlier today (71593ms v1.1, 110328ms v1.2). Leg remains OWED — battery stands 2/3 legs (PASS + PARTIAL-adjudicated). Recommendation stands: one capped retry when provider recovers, before or alongside countersign; countersigning without it is the owner's call.

## Addendum 2026-12-16 (turn 3) — persistent-queue + spaced retries, both failed
- Owner strategy: hold ONE request in queue ~10 min instead of re-sending. Result: single persistent superFetch request stayed pending at minute-1 and minute-2 polls, then the transport itself failed at 121s ("Failed to fetch") — superFetch caps ~120s, so queues longer than ~2 min cannot be held through it (plain fetch died at the same ~120s wall earlier today).
- Spaced plan then run: attempt, full 600s wait in-worker, attempt. Both returned HTTP 429 "You exceeded your current quota" (~20s each). Earlier today the same key/transport succeeded twice (71593ms, 110328ms) before the 503 run began; the many failed attempts since likely consumed free-tier quota. STOPPED retrying — further attempts risk deepening the quota block.
- Leg remains OWED. Recommended path: single retry after a longer cool-down (quota reset window unknown — minutes to hours), then countersign sequencing per owner call. Battery stands 2/3 closed (PASS + PARTIAL-adjudicated).
