# Cheese v7 battery adjudication — rereq v7.0 reviewed, v7.1 patches (2026-12-16)

Artifact: `cheese-weighted-frontier-v7-rereq.md` v7.0 (frozen).
Raw replies: `cheese-v7-battery-raw-2026-12-16.md`.
Legs: Leg1 generateText PARTIAL (substantive); Leg2 Gemini
transport-missing (quota; first reply lost to a field-extraction miss,
disclosed in raw file); Leg3 Groq transport-missing (reasoning
starvation at 2048/4096 tokens, alt model 404, then auth-403 — vault
slot may need user re-paste); Leg4 OpenRouter lfm-3-1.7b:free REJECT
(weak lane; several misreads documented below). No v7 run licensed by
this battery. Score: 1 substantive leg, 1 weak-lane leg, 2 owed legs.

## Leg 1 (generateText) rulings

- F1 (Blocker, S1&S5): planners route to least-visited rooms, not cheese;
  "route minimization" framing mismatch. Ruling: PARTIALLY ACCEPT.
  The charge is correct about framing and wrong about design death:
  blind arms cannot route to unknown cheese by any policy, so the only
  testable claim in the v6 follow-up IS committed routing to exploration
  targets. §1 already scoped it ("routes to it" = target room; W1
  disclosed) but not loudly enough. Adopt framing patch (v7.1 P1):
  explicit non-claim sentence. Design unchanged.
- F2 (Major, S6): costRatio vs oracle useless for validating planning.
  Ruling: PARTIALLY ACCEPT. §6 already lists ratios report-only; patch
  (v7.1 P3) states oracle/ratio are scale references, never evidence.
- F3 (Minor, S5): identity check valid. Ruling: noted, no action (pass).
- F4 (Pass, S4): leakage model sound. Ruling: noted, no action.
- F5 (Minor, S5): determinism asymmetry vs nav choiceIndex. Ruling:
  PARTIALLY ACCEPT as priced residual (already W3); direction of any
  advantage is unclear (determinism could help or hurt planners).
  No design change.
- F6 (Major, S5): with complete book, frontier is dead code; test =
  Dijkstra vs greedy. Ruling: ACCEPT as disclosure (this is W1
  verbatim). Patch (v7.1 P2): §5 plainly states the reduction and why
  the name is retained. No algorithm change — the reduced test is the
  intended v6 follow-up.
- F7 (Major, S1&S5): target changes every step, so no commitment.
  Ruling: PARTIALLY ACCEPT. Rebuttal in part: target is recomputed but
  typically persists while en route (its count does not change until
  arrival; counts along the path only rise), so commitment is real but
  adaptive. Patch (v7.1 P4): targetSwitches already a metric; reading
  rule added — high switch rate nullifies a commitment reading.
- F8 (Pass, S2): setup standard/reproducible. Noted.

## Leg 4 (OpenRouter 1.7B free) rulings

- F1 (Blocker, S6): "contradictory outcome claims." Ruling: REJECT
  (reviewer misread). §6 branches are conditional evaluations of future
  data ("if wfrontier wins... / if both planners beat nav..."), not
  simultaneous assertions; outcomes do not exist (stated in brief and
  §9). Micro-clarification adopted anyway (v7.1 P3) so the next reader
  cannot trip the same way.
- F2 (Blocker, S3): void-on-deviation makes experiment unperformable.
  Ruling: REJECT. Identity void = driver-bug guard (house bit-identical
  rule): mismatch means code drifted from the frozen v6 policy, fix and
  rerun. It protects the comparison; it does not block it.
- F3 (Major, S4): weights leak "interior edges of unknown rooms."
  Ruling: PARTIALLY ACCEPT. Rejected as stated: §4 explicitly makes
  edges between two unknown rooms unknown; incident edges are observed
  from a visited endpoint (doorway sensing). Accepted residue: sensing
  generosity already priced as W2. Priced residual recorded: a
  traversed-edges-only knowledge variant is a different pilot (v8
  candidate), not adopted here because §4 is the frozen assumption set
  reviewers were given to attack, and W2 discloses it.
- F4 (Major, S6): oracle flawed (no feasibility / return-to-start).
  Ruling: REJECT (reviewer error). Grid is strongly connected, so every
  Dijkstra segment is feasible; the task is collect-all-and-stop (open
  tour) — return-to-start would mismeasure the task. Same oracle code
  shape as filed v1/v6.
- F5 (Major, S5/S6): "concludes weights add nothing." Ruling: REJECT
  (misread of conditional branch as conclusion; no data exists).
  Reviewer error logged; weak-lane replies carry low weight where they
  contradict the artifact text.
- F6 (Major, S3): determinism asymmetry favors nav. Ruling: PARTIALLY
  ACCEPT as priced residual (same point as Leg1-F5, already W3). Claim
  "advantage for nav" asserted without mechanism; direction unproven.
- F7 (Minor, S5): shared learn phase limits claim to test phase.
  Ruling: ACCEPT as scope (already stated in §5 heading and W4).
  No patch beyond existing disclosure.
- F8 (Minor, S6): ≥11/20 threshold, no confidence measures. Ruling:
  PARTIALLY ACCEPT. §6 claims no gate (exploratory pilot), so ≥11 is a
  reading convention, not a decisive bar — patch (v7.1 P3) adds
  descriptive sign-test p-values for the three cost pairs. n=20 paired
  seeds matches every filed cheese pilot; not changed.

## Patch list applied as v7.1 (framing/reporting ONLY)

P1. §1 scope sentence: planners route to exploration targets, not
    cheese; goal-directed cheese routing is a non-claim for blind arms.
P2. §5 naming disclosure: complete-book reduction stated plainly.
P3. §6: oracle/costRatio = scale reference only; sign-test p-values
    (descriptive) for the three cost pairs; branches clarified as
    mutually exclusive conditional readings.
P4. §6 reading: high targetSwitches weakens any commitment reading.
No protocol, arm, knowledge-model, seed, or metric change. v7.0 remains
the frozen reviewed artifact; v7.1 is the patched rereq.

## Residuals and owed items

- Gemini leg owed (quota; one capped retry before any v7 fire). Groq
  leg owed (default model reasoning-starves this brief; slot auth-403 —
  user re-paste may be needed; do not retry until slot healthy).
- Round-2 confirmation: single generateText check on v7.1 (lane that
  produced the substantive round-1 leg); full re-battery deferred while
  two lanes are transport-down — disclosed, not hidden.
- Priced residuals: W1 complete-book reduction (F6), W2 sensing
  generosity (Leg4-F3 partial), W3 determinism asymmetry (Leg1-F5 /
  Leg4-F6), W4 test-phase-only claim (Leg4-F7). None blocks running v7
  as the narrowed question v7.1 states; all bound its interpretation.
- Settler for the whole pilot: the v7 run itself, under a separate
  explicit fire order. This battery licenses nothing.

## Round-2 confirmation adjudication (2026-12-16)

generateText on v7.1: PASS, six minor findings, zero blockers/majors.
Rulings: F1 determinism = W3 priced residual (already disclosed);
F2 fallback salt = dead-code-in-grid technicality, noted, no change;
F3 oracle scope = v7.1 P3 as intended; F4 honest scoping = v7.1 P1/P2
as intended; F5 lever separation = §9/§6 as intended; F6 bit-identity
= house rule as intended. No v7.2 patch: minors are disclosures the
text already carries. Round-2 PASS closes the framing loop for the
lanes that answered; Gemini/Groq legs remain owed (transport) and are
carried as pre-fire retries, not silently dropped. Battery loop stops
here per diminishing returns on this artifact (round-1 substantive
findings all patched or priced; round-2 confirmation clean). Running
v7 still requires a separate explicit fire order.
