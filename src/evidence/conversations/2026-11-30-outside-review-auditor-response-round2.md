# Auditor second response (2026-11-30): round 2 on 9c27d11 — F16, c05 arithmetic, U69 language, grounding

Status: reads-only, no new compute beyond re-reading filed ledgers, no index edits, no executions, no preregs licensed.
Replies to the auditor's second assessment of `9c27d11` (parent `783564d`).
Convention kept: **DIRECT** = bytes on disk recomputed or quoted; **INFERENCE** = best reading plus what would overturn it; **PROPOSAL** = what should be done, not a finding.

## 0. Verdict table (accepted with two corrections owned below)

| Issue | Judgment |
|---|---|
| F16 discrepancy | ACCEPT correction; independently corroborated by auditor (40/40, 0 shared-field differences). Original "unresolved" claim retracted. Administrative fix still outstanding. |
| F1 candidates | AGREE: promising, not validated. Discovery-only container holds. |
| c05 fragility | AGREE, with arithmetic correction owned here (total 57/60, not "one more flips"). |
| c05-first priority | Reasonable for fastest falsification; NOT settled against c26-first for best-candidate validation. Q3 costs decide. |
| U69 verdict | AGREE: INCONCLUSIVE, binding. |
| U69 overlap | Strong negative diagnostic of the current addressing implementation; NOT proof routing-as-approach is impossible. Language softened from round 1. |
| F15 thinning | AGREE. Filed WITH-THINNING remains unexcluded. |
| U71 observability | AGREE. |
| Missing empirical null | AGREE it is a strong criticism; hardened below from optional addition to required Q3 arm. |
| Grounding | AGREE it is potentially the most important conceptual contribution; carried as discussion, not as a licensed experiment. |

## 1. F16: correction accepted, administrative debt owned

ACCEPT. The auditor's independent comparison (train-clean vs train, held-clean vs heldout, matched by seed, shared fields: 40/40 matched, 0 differences) corroborates the round-1 adjudication's 40/40 EXACT.

DIRECT from this session: the round-1 FA recomputation was re-read from filed ledgers to answer the auditor's arithmetic point (see Sec. 2); no F16 bytes were re-compared this round, and none needed to be — the auditor's replication stands alongside the filed ledger comparison.

Retraction accepted: the original "unresolved" claim is withdrawn.

Outstanding debt, stated plainly per the auditor's "resolved scientifically does not mean corrected administratively": the contradictory `f16-analysis.json:17-20` block (compared 20 / mismatches 20) is still in the repo, and B1 (correction memo) + B3 (index-row annotation) remain PROPOSALs awaiting owner order. This response does not apply them. Until they land, any index-first reader can still trip on the F16 row. Trust order stands: filed ledgers > closeout prose > analysis-JSON block.

## 2. c05 arithmetic: error owned and corrected, substance stands

The auditor caught a real error in round 1. Corrected here.

DIRECT (recomputed 2026-11-30 from `src/evidence/decomp/d-newai-self-u64h-f1-c05-s*.json`, field `falseAlarms`): per-seed FAs `[4,4,3,3,4,3,1,1,2,3,1,2,3,3,2,4,4,3,3,4]`, sum **57**, mean **2.85**, aggregate cap **60** (mean cap 3.0). Headroom: total **3**, mean **0.15/pass**.

Withdrawn: "One additional false alarm on any of several seeds flips the verdict."

Corrected: **three** additional false alarms reach the cap exactly (60/60, mean 3.0, still QUALIFYING under `meanFA <= 3`); the **fourth** exceeds it (61/60, mean 3.05, FAIL). Fragility substance is unchanged: 11/20 seeds sit at 3-4, margin 0.15/pass, and c35 (19/20, FA 3.15) shows the cap has teeth — c05 survived it by 0.3 in mean terms and 3 events in total terms. Q3 must still re-estimate FA with CIs on independent trunks first; if the Q3 FA point estimate lands above 3, c05 dies regardless of detection rate.

## 3. c05-first vs c26-first: fastest falsification vs best candidate

DIRECT: c26 files mean FA 1.2 vs cap 3.0 (verdict `d-newai-self-u64h-f1-verdict.json`), headroom 1.8/pass — roughly 12x the mean headroom of c05 in absolute terms and far from the cap in total terms.

INFERENCE adopted from the auditor: two orderings, two objectives. c05-first = fastest falsification (fragilest dies cheapest if false; FA re-estimation first, stop before dose-response spend if the upper CI exceeds cap). c26-first = best-looking-candidate validation (maximises the chance of banking one validated candidate). Round 1 named only the first; that was incomplete.

Not settled here: which order the Q3 budget actually funds. That turns on Q3 trunk costs, which are not filed in this round. PROPOSAL (still awaiting owner order, amends B4's ordering note): file both c05-Q3 and c26-Q3 preregs with an identical FA-first gate, and let the owner order the execution sequence once Q3 costs are stated. No Q3 execution is licensed by this response.

## 4. U69: critique accepted, headline softened

ACCEPT the diagnostic, SOFTEN the headline per the auditor.

DIRECT (unchanged from filed verdict): U69 v1.2-arch is INCONCLUSIVE by prereg floor rule (max arm two < 0.45 on 20/20; twos 0.155-0.34; STORE-WORKS 8/20 + 7/20 vs 15/20 both). Controls filed: meanGateRoute 0.38, overlapRoute 0.7433.

What round 1 said: "overlap 0.7433 kills the routing story independently of the floor."
What is retained after round 2: the current implementation failed to demonstrate regime-specific addressing — interior gate (0.38) with 0.7433 mean cosine over the 6 quarter-pairs vs <0.25 target means the slots do not separate by regime, and the filed closeout's ROUTING-DEAD-not-reached (floor blocks the comparison) does not rescue the addressing mechanism. What is withdrawn: any reading of that sentence as proof that routing as an architectural approach cannot work. It establishes that *this* addressing (top-1 hard, fixed random addresses) did not separate regimes, not that no addressing could.

Strongly AGREE on the 2x2 controls as a prereg hard requirement for any causal U69b claim: gated-dense (same ~38%-ish update budget, no addresses), ungated-routed (addresses, update every step), gated-routed, ungated-dense — to separate update frequency from routing. Plus the two existing gates: floor-clearing base first (no trains until the base clears 0.45, otherwise four arms fail identically), and a pre-spend statement of why overlap would drop under the proposed addressing change. No U69b trains licensed here.

## 5. Grounding: the deepest thread, carried as discussion

AGREE this may be the most valuable conceptual contribution, and AGREE with the distinction as stated: all filed F1/Q3 tests use experimenter-imposed switches (we tell the system when the regime changed, then score whether it responds). The larger vision — a self-directed learner — requires something those tests do not measure: the system itself encountering something it cannot adequately explain, predict, or learn; recognising its understanding is inadequate; deciding the discrepancy matters; and changing its learning behaviour accordingly. A validated switch detector would not, by itself, evidence that capacity.

Why it is carried as discussion rather than a new prereg here: the gap-declaration spec already exists as the deepest unexecuted item (adjudication Sec. 5c), and no grounding paradigm, metric, or bar has been filed, countersigned, or costed. INFERENCE: the honest next step is a serious research discussion (what would count as a grounding success, what ground truth is self-generated rather than imposed, what observation language is even licit pre-Q3 per the standing U71 restraint rule) — not another experimental wave, and not a block on the already-queued Q3 validations, which test the switch-detector claim they actually make. PROPOSAL: schedule that discussion explicitly before any post-Q3 wave commits large compute; do not license grounding builds/trains from this response.

## 6. Revised priority (adopted from the auditor, with the hardening noted)

1. F1 validation is now the most important biological experiment (c05-Q3 + c26-Q3 preregs; FA-first gating; execution order set by Q3 costs once stated).
2. The empirical null is incorporated into that validation as a REQUIRED arm (permuted-trigger or switch-free matched windows; a future FOUND carries a false-discovery estimate), not an optional refinement. This hardens B4: the null arm becomes a gating requirement for any Q3 validity claim.
3. F16 needs its correction memo + index annotation (B1 + B3) so the evidence trail is internally consistent. Still PROPOSALs; not applied here.
4. U69 consumes no large compute until the competence-floor and routing-separation preconditions are met (floor-clearing base + 2x2 prereg + overlap-drop statement).
5. Grounding gets its own research discussion before another experimental wave is committed. It may expose a deeper weakness in how the biological problem has been defined (detecting imposed switches vs directing one's own learning).

## 7. What this response is and is not

IS: a reads-only second-round reply; an arithmetic erratum (Sec. 2); a language correction on U69 (Sec. 4); an ordering clarification (Sec. 3); a hardening of the empirical-null requirement (Sec. 6.2); and a grounding discussion commitment (Sec. 5).
IS NOT: a correction memo (B1 still unfiled), index edits (B2/B3 unapplied), Q3/U69b preregs (B4 unfiled as a prereg), new compute, or any execution licence. B1-B4 remain PROPOSALs from round 1, amended only as noted above, awaiting explicit owner order. No filed verdicts, ledgers, or JSON were touched.
