# Fresh-eyes pre-review on S-install v2.0 — CLOSED 2026-12-08 (LICENSE-AS-PATCHED)

## Ask (single check, artifact-only, stateless)
Ruthless-ML-reviewer prompt verbatim per skill + v2.0 design artifact. Cap 250 words + VERDICT line.

## Raw reply (verbatim)
The design is a desperate attempt to recover a signal buried in quantization noise. You’ve admitted the baseline rode on %256 wrap artifacts—meaning your "signal" is actually an aliasing error.

**Confounds:**
1. **Gate-Specific P0/E0:** By re-gating per gate, you introduce a covariance shift. You cannot distinguish between a "fix" and a different initialization of the P0/E0 state.
2. **U_matched Dependency:** If `U_matched` requires the same seeds/bands as the artifact-ridden original, you are merely replicating the error profile, not solving the underlying sparsity problem.

**Mathematical Failure:**
The $|Drq| \ge 100*B0$ threshold is a crude step function. If sine steps are $\sim 8-36$, they are mathematically invisible unless you rely on the wrap. Changing the gate to $0.10$ or $0.05$ does not change the fundamental physics: $\text{step} < \text{threshold}$. You aren't detecting a signal; you're tuning the noise floor to see if the artifact persists.

**Missing Control:**
A "Zero-Noise" baseline. Run the same logic with a perfectly linear ramp (no wraps). If it still "installs," your detector is hallucinating.

**Cheapest Next Experiment:**
Run the $0.10$ gate with a $B0$ scale shifted by $10\times$. If the "fix" is real, the result should scale linearly; if it's an artifact, it will snap to zero or jump randomly.

VERDICT: REJECT (Signal is an aliasing artifact; re-gating masks the failure).

## Adjudication (owner — ACCEPT/REJECT/PARTIAL per point)
1. Gate-specific P0/E0 covariance shift — REJECT. P0/E0 are deterministic checks on
   fixed data/same seeds; the gate only changes which obs enter, and re-running the
   identical battery per gate is exactly how the fix is priced. The reproduce arm
   (gate 0.50, must match filed numbers) anchors pipeline identity.
2. Same-seeds = replicating error — REJECT (misread). Same seeds/bands is the
   CONTROL (only the gate varies); the diagnosed error IS the gate.
3. Step<threshold math — REJECT (reviewer didn't recompute). At gate 0.10 the
   threshold is ~100·B0·(0.10/0.50) ≈ 13, which sine steps 8–36 cross regularly —
   arithmetic, not noise-tuning. The "fundamental physics" claim is false at the
   proposed gate.
4. Zero-noise linear-ramp control — ACCEPT (patched). Added: no-wrap linear ramp
   (slope 7, 12 windows, gate 0.10 only) as calibration arm; if it installs too, the
   gate is lax (decided by the null-discrimination battery, filed).
5. B0×10 experiment — REJECTED (normalization-breaking; B0 is data-derived, shifting
   it invalidates every threshold downstream).

## Ruling
LICENSE-AS-PATCHED (one addition: linear-ramp calibration arm). Reviewer's REJECT
rests on un-recomputed math + a control demand we adopted. Score: 1 adoption /
1 reviewer, 3 misreads logged, 1 rejected experiment.
