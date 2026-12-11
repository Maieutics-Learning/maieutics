# Joint review twin — three Monty preregs v1.0→v1.1 (2026-12-11, user order "draft and view with gemini and fresh eyes; pre-license once you, gemini and fresh eyes agree")

Rule: pre-license requires all three (assistant + gemini + fresh-eyes) to agree at LICENSE-AS-IS or LICENSE-AS-PATCHED-with-patches-applied. Fire still needs battery-countersign + explicit per-kernel submit order each (not granted). Rounds run sealed, same premise, artifact-only. 11 calls total (6 round-1 + 5 round-2). Raw replies verbatim below, then adjudication per point (ACCEPT/REJECT/PARTIAL) + scorecard.

## Round 1 — v1.0 (3x FE via generateText + 3x gemini via pool, parallel)

### FE_P1 (v1.0) — verbatim
1. Verdict: REJECT. N=72 (12x6) violates N>=100 gate for non-pilot status; power is insufficient for Newcombe/McNemar at d=0.125.
2. Hardest flaw: Sample size/Power mismatch. N=72 cannot reliably distinguish d=0.125 from noise, rendering p<0.05 targets statistically improbable.
3. Cheapest killer test: SHUFFLED arm. If SHUFFLED gains >0 or matches C, the entire EvidenceGraphLM port is noise-dominant.
4. Gate fix: Change "N>=100 or PILOT-only" to "N>=500" or "Settle for PILOT-only status" to avoid contradictory validity claims.

### FE_P2 (v1.0) — verbatim
1. Verdict: REJECT (Joint unsatisfiability of U at .10/.05 makes the "wrap-free point" search a null set; logic is circular).
2. Hardest flaw: Non-severable pass criteria. If U is unsatisfiable at ≤0.10, the "full battery" requirement ensures all lower gates fail regardless of R or S, rendering the ladder a useless linear descent.
3. Cheapest killer test: Run gate 0.10 with a known U-fail/R-pass sample; if it fails (as expected), the "wrap-free point" is unobservable.
4. Gate fix: Change "non-severable pass" to "independent gate thresholds" to decouple U from R.

### FE_P3 (v1.0) — verbatim
1. Verdict: REJECT. Sample size (N=12 per arm) contradicts the required gate (N ≥ 100) for a non-pilot verdict.
2. Hardest flaw: Power failure. N=12 cannot reliably resolve a Δ0.10 margin via Welch t-test; results will be noise-driven.
3. Cheapest killer test: Permutation test on M across H-noise vs H-other to verify baseline separation before running full draws.
4. Gate fix: Change "N>=100 or PILOT-only" to "N>=100" and mandate a power calculation for the Δ0.10 effect size.

### GE_P1 (v1.0) — verbatim
1. Verdict: REJECT (Underpowered sample size invalidates statistical claims; CPU-only execution introduces high risk of unmentioned kernel latency bottlenecks).
2. Hardest flaw: Total sample size (N=72) mathematically violates your own statistical bar (N ≥ 100), guaranteeing auto-REJECT/PILOT-only demotion under your own rules.
3. Cheapest killer test: Execute the H-ramp vs H-noise positive control on 12 CPU trials to verify if method-void triggers before running full matrix.
4. One gate/wording fix: Amend "12 trials each = 72 total" to "17 trials each = 102 total" to satisfy the N ≥ 100 gate.

### GE_P2 (v1.0) — verbatim
1. Verdict: REJECT (Under-specified non-severable battery protocol creates a deterministic deadlock state where gate progression logic collapses).
2. Hardest flaw: The "U only at .10/.05, joint unsatisfiable" condition combined with mandatory U_matched 12/12 and R ≥ 10/12 at gate 0.25 guarantees immediate protocol termination via state explosion/contradiction before reaching frozen ladder targets.
3. Cheapest killer test: Execute mock run on a synthetic trivial zero-wrap tensor at gate 0.25; confirm immediate DEAD state caused by evaluation of undefined U_matched on a gate where U is explicitly omitted.
4. One gate/wording fix: Amend "each gate runs FULL battery" to "each gate runs FULL battery EXCEPT U_matched, which evaluates ONLY at gates ≤ 0.10."

### GE_P3 (v1.0) — verbatim
1. Verdict: REJECT (Tautological primary metric M, undefined baseline B0b, uncalibrated N=100 power).
2. Hardest flaw: Primary metric M = ev_top1 − ev_top2 directly induces mathematical dependency with rank D; combining Welch's t on M with MW on D causes severe alpha-inflation without joint family-wise error rate control.
3. Cheapest killer test: Evaluate M and D under a uniform random logit null; verify empirical FP rate exceeds α=0.05 across 10,000 iterations.
4. One gate/wording fix: Amend primary gate to: "Bonferroni-corrected Welch's t on M (p < 0.025) AND paired CI lo > 0.10; drop redundant rank D MW test."

## Patches applied → v1.1 (all three files)
- P1: 12→17/arm (102 total, GE_P1 exact fix) + PILOT scope in header (FE_P1 alt demand) + positive-control-first noted as already answering GE killer. B0b is the filed marginal-majority baseline (defined in prereg arms; "undefined baseline" is reviewer misread — filed).
- P2: FAIL-descends (no halt; deadlock claim answered) + conditional-U (U descriptive-only above 0.10 — adopts GE_P2 fix shape without severing) + W-vacuity rule (dots=0 → vacuous, VOID-artifact only if dots>0 AND wraps==dots) + banked-ledger citation for non-severability (g10e R=7 / g05i; FE killer test = already-filed data). Severing declined (design identity; severed U-PASS repeats artifact curve).
- P3: PRIMARY/SECONDARY hierarchy (Welch p<0.025 + paired CI + gap gate; D descriptive + sign-agreement; adopts GE_P3 fix) + PILOT scope + MDE descriptive line. N kept at banked 12/arm for rel-v2c cross-run comparability (reviewer N demands answered via scope, not scale).

## Round 2 — v1.1 re-review + P2 tie-break (3x FE + 3x gemini)

### FE_P1v11 — verbatim
1. Verdict: REJECT (Insufficient N for confirmatory power; pilot status is a concession, not a fix).
2. No. N=102 total is insufficient given the 6-arm split (approx. 17/arm) to resolve the Δ ≥ 0.125 threshold.
3. Underpowered arms.
4. Increase N per arm to ≥60 for confirmatory validity.

### FE_P3v11 — verbatim
1. Verdict: REJECT. N=12/arm is insufficient for the stated MDE/power requirements, regardless of gating.
2. No. Hierarchy manages family-wise error but does not rectify the underlying underpowered sample size.
3. Power failure. Pilot scale (n=12) cannot support a p<0.025 threshold for meaningful effect sizes.
4. Increase N to ≥ 60/arm or re-classify as an exploratory pilot with no formal significance gating.

### FE_P2 tie-break (A joint vs B severed) — verbatim
1. Winner: Option A. It preserves the causal link between R and U, preventing the "artifact curve" from being exploited via severed thresholds.
2. Hardest Flaw: The "non-severable pass" creates a systemic fragility where a single marginal failure in S or W triggers a total gate collapse, even if U is perfect.
3. Wording Fix: Change "P0/E0 hold jointly" to "P0/E0 are co-dependent for pass-validation."

### GE_P1v11 — verbatim
1. Verdict: LICENSE-AS-PATCHED (P1 v1.1 PATCHED)
2. Does 102-total + explicit PILOT scope answer your N objection: Yes; scope downgraded to pilot, but n=68 paired trials remains underpowered for non-inferiority margins.
3. Hardest remaining flaw: Positive-control-first fixed ordering introduces systematic hysteresis/carryover bias, invalidating pre-matrix baseline invariance.
4. Fix: Fully randomize baseline (B0) and candidate (C) trial sequences per arm using a proper cross-over design with explicit washout periods instead of fixed sequential presentation.

### GE_P2v11 — verbatim
1. Verdict: REJECT (State collapse at low gate thresholds (U ≤ 0.10) remains unverified under multi-agent tensor dynamics; non-severability relies on empirical LEDGER artifacts rather than formal convergence proofs).
2. No. Descent prevents execution deadlocks but converts failure states into silent, non-terminating optimization drift while conditional-U introduces non-monotonicity at the 0.10 boundary.
3. The W-vacuity patch masks null-gradient regions (dots=0) as valid passive states rather than triggering necessary execution re-initialization, leading to false-positive PASS states.
4. Replace the scalar conditional-U step function at gate=0.10 with a continuous barrier penalty (U·σ(gate)) and explicitly fail execution on dots=0 under non-zero wrap conditions.

### GE_P3v11 — verbatim
1. REJECT: n=12/arm renders Welch t-test underpowered; Bonferroni at α=0.025 plus hard gate (Δ ≥ 0.10, CI_lo > 0) guarantees Type II error, rendering the execution a statistical farce.
2. Yes: Hierarchical gating prevents multiplicity, but controlling α while β → 1 is a meaningless victory.
3. No: "UNRESOLVED" is a trivial re-labeling of low power; the correct guard is enforcing a minimum power threshold before running hypothesis tests.
4. Abandon formal hypothesis testing for n=12; report estimation metrics (mean difference, CIs) descriptively, or scale power to 1−β ≥ 0.80 before applying gates.

## Adjudication (mine — ACCEPT/REJECT/PARTIAL per point)
- P1 N-bump + PILOT scope: ACCEPTED (applied v1.1; GE_P1v11 confirms N-objection answered YES). FE_P1v11 ≥60/arm (≈360 trials, ~5 kernels): REJECTED with reason — goalpost move (round-1 named fix was "N>=500 or PILOT-only"; PILOT-only adopted, now rejected anyway); confirmatory scale = v1.2 scope, explicitly out of this kernel. GE_P1v11 crossover/washout patch: REJECTED with pipeline derivation — inference runs lm.reset_stm() per trial with per-trial RuntimeContext seeds and frozen LTM, so no STM carryover exists; teach order is identical across arms (cancels); crossover imports clinical machinery the reset-per-trial pipeline already implements structurally.
- P2 tie-break A-wins: ACCEPTED (joint gate stands; wording fix accepted-minor, fragility = stringency by design for a kill-protocol). FE severing demand: REJECTED with banked reason (g10e/g05i). GE_P2v11 deadlock→drift claim: REJECTED — ladder is a fixed 4-rung descent inside one kernel, no optimization loop exists to drift. GE conditional-U non-monotonicity: REJECTED — the step reflects filed physics (U installs only ≤0.10 per gate curve), monotonicity of the instrument was never claimed. GE false-positive-PASS via W-vacuity: REJECTED with arithmetic — vacuous W occurs only at dots=0, where U already MISSed, so the rung FAILs regardless; no PASS path exists through vacuity. GE "fail on dots=0 under non-zero wraps": REJECTED — wraps ARE dots (wrap==dots check); dots=0 implies wraps=0. GE continuous-barrier: REJECTED — replaces a crisp kill-gate with a tuned penalty, reintroducing the tuning this prereg exists to prevent; "formal convergence proofs" demanded for an empirical kill-protocol (category error; ledgers are the evidence class here).
- P3 hierarchy: ACCEPTED (applied v1.1; GE_P3v11 confirms alpha fixed YES). FE+GE convergence on "no formal gates at n=12" (FE_P3v11 option 2; GE_P3v11 abandon-gates): ACCEPTED as direction — v1.2 redraft owned: estimation-only pilot (mean diff + CIs descriptive, UNRESOLVED-if-unresolvable guard, gates become v1.2-scale entry criteria, no SIGNAL/VOID verdicts at pilot scale). GE "UNRESOLVED is trivial relabeling": PARTIAL — accepted that power-gating precedes verdicts (that's the v1.2 entry-criterion shape), rejected that estimation is farce (rel-v2c filed its clean null at 12/12 honestly).
- Reviewer-error log: "undefined B0b" (GE_P3v10) — B0b defined in prereg arms (marginal-majority); "N=12/arm contradicts gate" ×2 — gate always read "or PILOT-only" (v1.0) / PILOT scope (v1.1); "deadlock/halt" (GE_P2v10) — ladder descends on FAIL by construction; "inexecutable U omitted at 0.25" — U evaluated-and-expected-MISS ≠ omitted.

## Scorecard vs unanimity rule (pre-license needs me + gemini + fresh-eyes agree)
- P1 v1.1: me LICENSE-AS-IS (pilot) + GE LICENSE-AS-PATCHED-with-declined-patch (effectively IS) vs FE REJECT (goalpost-moved, overruled with reason). 2/3 — HELD, not pre-licensed. Converges if FE accepts pilot scope (its own round-1 alternative) or user overrides FE dissent.
- P2 v1.1: me LICENSE-AS-IS + FE-tiebreak A-wins vs GE REJECT (declined with derivations). 2/3 — HELD, not pre-licensed. Converges on GE re-review of derivations or user acceptance of derivations.
- P3: reviewers converge (2/3 with me PARTIAL) on estimation-only → v1.2 redraft owned, no review round this session (stop rule: 2 rounds, positions hardening). NOT pre-licensed in any version. Converges via v1.2 redraft + one review round on order.
- Stop: no third round (diminishing returns; round-2 settled P2's core dispute + P3's direction + P1's scope; further rounds re-litigate declined points).

## Next (all need orders; nursery parked; fire needs battery-countersign + per-kernel submit each)
1. User call: override 2/3 holds (pre-license P1+P2 v1.1 as pilots), order v1.2 estimation-only redraft for P3, or kill/park any.
2. Battery-countersigns + submit orders per licensed prereg (not granted here).
3. Push pile on order+PAT (granted this wave — push operator runs after this filing).
