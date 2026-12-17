# Stage 1 bonus boxes v1–v15 — per-box battery adjudication (2026-12-17)

Raw: `stage1-bonus-boxes-battery-raw.md`. Legs per box: Leg1
generateText fresh-eyes, Leg2 Groq overreach. Gemini quota-blocked
(probed once, v1, still owed). OpenRouter capacity-failed batch1
(no-text/timeout), dropped with cause thereafter.
Reviewer artifact = single box text ONLY (no bonus intro, no ledgers),
so context-dependent findings are adjudicated against the filed notes.

Verdicts recorded: Leg1 — PARTIAL ×11, REJECT ×2 (v12, v13; both
reviewer misreads, see below). Leg2 Groq — PASS ×5 (v1, v5, v7, v8,
v9a), PARTIAL ×8. REFLECTS box-only review; sustained factual errors
in boxes: none. All quoted numbers trace to filed notes/ledgers.

## Sustained reviewer errors (REJECT with reason)
- v6 L1 "7111.5 outlier/typo": false. Median cost over ~1300 weighted
  steps at mean edge weight ~5.5 (uniform 1–10) is ~7100; v7 note
  nav median steps 1283 with same cost scale. Reviewer lacked scale.
- v12 L1 "mathematical incoherence" (16–4 vs 15/20): conflates two
  different filed metrics — paired cost wins vs full book (16–4) and
  soft completions (6/20→15/20). Both stand in v12 note.
- v13 L1 "attraction contradicts identical missingness": searching
  erased (unknown) zones is the least-visited attraction itself; the
  box result states the geographic baseline (phantom-majority first
  entry even untouched). Visiting ≠ distinguishing — the lesson.
- v14 L2 "no told-vs-untold comparison": missed the result line
  "Told-vs-untold paired 20–0 for six arms" present in the box.
- v10 L2 "depth unmeasured": misreads count-depth (visit-count field
  depth; distinct-rooms collapse to 3.5 stated in result) as NN layers.
- v1 L1 "18× imprecise": box already says "about 18×"; Leg2 PASS
  verified 1214.5/67.5≈18.0. Pedantry, no change.

## Adopted fixes (applied to index.html same session, one patch pass)
Global (convergent clarity findings v6/v7/v9a/v11/v12/v13/v14/v15):
bonus intro gains gloss — paired scores = wins–losses over 20 paired
seeds (ties omitted unless noted); cost = total weighted trip length;
arm shorthands nav/wfrontier/log/soft/logsoft/logsoftAnti defined.
- v1: steps now "5 cheeses hidden..." (singular/plural nit).
- v4: "knowledge is exactly its counts, with no redundancy" →
  "the book is only visit counts, so a half-wipe leaves nothing
  redundant to fall back on" (setup fact, intro-consistent).
- v5: "route-level reasoning ... is what deletion destroys" →
  "the planner routes around the damage that traps door-to-door stepping".
- v6: vague tail "weights change the logic, not just the units" removed.
- v7: "median cost" → "median weighted cost".
- v9a: "fixes COMPLETION, not EFFICIENCY" → "fixes COMPLETION and
  pacing, not route-cost EFFICIENCY" (backtracks point); ADDED naming
  note: v9a because v9b (paper-faithful TD(GVF), reserved in the
  2026-12-16 rereq §5) was never fired — answers owner question on-page.
- v10: learned tied to stated metric (control distinct rooms 3.5).
- v11: "most deletion-robust mouse" → "among the most deletion-robust
  mice here" (single pilot scope).
- v12: moat claim qualified "for most mice (anti-pacing walks through)".
- v13: "bigger erased zones win by area" → geography-alone wording
  (10 phantom vs 5 real patches; first-entry baseline in result).
- v15: "destroys ... exposure feedback dominates" → completions-collapse
  wording scoped per arm + inseparability tied to paired p=0.118–1.

## Remaining PARTIAL points (priced, no change)
Mechanism language in v4/v5/v11/v13 "learned" lines is interpretation
from filed notes (book=counts setup, erased-zone attraction, wipe-count
exposure in v15 ledger) — boxes are summaries pointing at notes, not
standalone proofs; scope sentences retained. v8 "Everything combined"
is the filed pilot name with explicit simplified-instantiation scope
in the same box. v9a combined-fix causality: steps state the three
fixes were applied together (no ablation claimed).

Score: 0 factual corrections; 1 global gloss + 11 wording tightenings.
Gemini leg owed (quota). Boxes remain EXPLORATORY/not gated.
