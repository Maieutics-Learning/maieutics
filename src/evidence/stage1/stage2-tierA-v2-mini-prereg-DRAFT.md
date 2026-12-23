# Stage 2 Tier A v2 — mini-prereg DRAFT (2026-12-21, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT for owner review. Nothing countersigned, nothing run, no seeds scored.** This is a NEW version (new claim attempt) following the Tier A v1 calibration STOP (`52a2a0ca`, closeout `stage2-tierA-closeout.md`). v1's verdict stands permanently; v2 does not overwrite, rescue, or re-score it. Owner order 2026-12-21: handle the Tier A v2 fix first ("settle our foundations"), then move to Tier B.

## What v1 taught (the only changes v2 makes)

v1 fired FULL 35/40 (bar 37), STOP. Diagnosis (closeout + Addenda 1–2, incl. owner objections accepted): the episode logic was sound where the test cases were clean (WRONG 13/13 vs EF 0/13), but candidate generation let two defects through, both at the *picker*, not the mouse:

1. **NOISE false-revise ×4:** the contradicted room carried other pre-existing doors that T0's grouping mispredicts (notebook-vs-theory tensions present since build time — bridge rooms by Bonus 6 U5's definition: doors into multiple predicted neighbourhoods). The ANY-contradicting-door decide rule fired on those old tensions, not the transient door.
2. **CHANGE miss ×1 (seed 31017):** the challenged door was T0-predicted *same-cluster*, so by the frozen definition it was not contradicting and FULL preserved.

## v2 changes (generation constraints only — mouse, arms, decide rule, bars unchanged)

Candidate (u = contradicted room, v = beyond-door room) must satisfy, in addition to v1's constraints (u visited in phase A; dual reachability: target within 8 true steps without the challenged door):

- **Distance ladder (v2.1, battery-patched):** observed-BFS distance from endpoint to u ≤10 (probe = path ≤10 + out-and-back 2 = 12, exactly the probe budget). Search order frozen: candidate rooms ordered by `mulberry32(seed*7919+31337)` key as in v1. **Ineligible-seed rule (replaces v1-draft void-by-construction):** if no candidate passes all constraints, the seed is scored incorrect for ALL arms and logged (conservative for FULL totals/subsets, neutral for EF/INCORRECT screens).

- **C1 (kills defect 2):** labels0[u] ≠ labels0[v] — the challenged door is T0-predicted to be a non-edge. (Labels from B13 model incl. frontier plurality assignments, as in v1.)
- **C2 (kills defect 1):** the number of T0-contradicting doors in u's *pre-challenge* true door list is exactly: NOISE/CHANGE → **0** (no pre-existing tensions at u; the challenged new door is the only possible contradiction); WRONG → **1**, and that one door is the challenged existing door (u,v).
- Frozen candidate order unchanged: rooms by `mulberry32(seed*7919+31337)` key ascending; neighbour candidates by continuing rng keys; first passing all constraints taken; skips logged per seed in ledger.

Expected effect under the frozen decide rule: the ANY-trigger can now fire only on the challenged door, so v1's five errors are excluded by construction. This is a *cleaner test case selection*, stated openly: v2 measures the contradiction-decide logic on rooms without pre-existing notebook/theory tension. **Population restriction (battery round-1, accepted): the v2 claim covers clean (non-bridge) rooms only; no generalisation to bridge rooms (Bonus 6 U5: rooms whose doors touch multiple neighbourhoods) is made or implied.** It does **not** claim the three-way classification skill (new vs old tension vs first-sighting) — that is Tier B's job (owner sequence: v2 settles foundations, then Tier B).

## Unchanged from v1 (countersigned `stage2-countersign.md`, draft SHA-256 `0ff61575…`)

Episode (wfB salt12 ×48 → B13 T0 → NOISE/CHANGE/WRONG by seedIdx%3 → targeted re-observation probe ≤12 steps, NOISE door removed between observations → AND-persistence decide vs arm prediction source → route-to-target verify on true challenged graph, observed-edges predicted graph), arms FULL/PARTIAL/NONE/INCORRECT/EVIDENCE-FILTER + permuted rig, type-aware gates (below, identical bars), graph G `068a7f88`.

## Gates (identical bars to v1 — same claim, clean generation; frozen pre-fire)

- **Calibration (seeds 33001–33040, fresh):** FULL passes iff ALL hold (conjunctive): (i) decision-correct ≥37/40; (ii) NOISE subset ≥12/14; (iii) CHANGE+WRONG subset ≥22/26; (iv) FULL ≥EF+4 AND ≥INCORRECT+4 seeds; (v) rig permuted-truth FULL ≤29/40.
- **Confirmatory (seeds 34001–34020, reserved unscored; rotation NOISE7/CHANGE7/WRONG6):** (i) ≥18/20; (ii) NOISE ≥6/7; (iii) CHANGE+WRONG ≥11/13; (iv) FULL ≥EF+3 AND ≥INCORRECT+3; (v) exact sign-flip permutation FULL−EF p<.01; matched predictive donor bands frozen from v2 calibration controls; twin identity check.
- Decoration verdict predeclared as v1: FULL≈NONE or FULL≈PARTIAL ⇒ "memory is decoration" at gate level.

## Seeds

Spent through 31001–31040 (Tier A v1 calibration). 32001–32020 remain reserved-unscored from v1 (stop rule; not reused here to keep v2's blocks unambiguous). **v2 calibration 33001–33040; confirmatory 34001–34020 reserved.** (21001+ range still reserved for any future gated use-prereg; untouched.)

## Feasibility flag for battery (not silently assumed) — v2.1 processing

Battery round 1 (2026-12-21; Leg1 faithful 0 discrepancies, Leg3 REJECT, Groq REJECT, Gemini unreachable ×2 — see `stage2v2-battery-adjudication.md`) accepted the feasibility risk and patched it: widened ladder (≤10), ineligible-incorrect-all-arms (no void), and a **report-only feasibility scan on throwaway seeds 35001–35040** to run at the driver step before any fire (scan seeds never used for any claim; if eligibility <35/40 under the ladder, owner decides amend-or-park before firing). Groq's "<5% per seed" pool estimate and "<1% joint gate chance" were rejected as unsupported (no computation; conflict with v1 measured EF=27/INCORRECT=31 under near-identical logic). Tautology charge downgraded to scope: picker-side use of labels0/truth is experimenter generation (same kind as v1's WRONG selection); the mouse-side decide rule sees only observations + T0.

## Chain

Owner review → battery (raws verbatim) → countersign (+pool election) → driver build/parse-check NOT run → separate FIRE order ×2 bit-identical → closeout → confirmatory draft chain only on PASS. Tier B drafting follows v2 settlement per owner sequence (Tier B = integrated alien-graph-mesostructure version with three-way classification; own prereg thereafter).
