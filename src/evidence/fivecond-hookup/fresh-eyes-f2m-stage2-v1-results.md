# Fresh-eyes F2M-Stage2 v1.0 — staff trio (MATH/IMPL/ALT, 2026-12-04, backend live) → MATH NEEDS-PATCH + IMPL LICENSE + ALT NEEDS-PATCH → v1.1

## Raw replies (verbatim, sealed)
### MATH
1. **CIs/Contrasts:** Weak. Wilson CIs at n=15 are wide, and Fisher's exact tests lack power for subtle effects. With 60 tests/arm, you're chasing noise. Meaningful only if effect sizes are massive.
2. **s11 Logic:** Sound. If the model cannot discriminate familiar stimuli (collapse), generalizing to novel sets (Stage-3) is mathematically moot. HALT is the only rigorous move.
3. **Gating:** Airtight. Decoupling versioning and order for Stage-3 prevents leakage and ensures the "fresh" seed requirement isn't bypassed by cached states.

**Verdict: NEEDS-PATCH**
**Hardest Test:** Power analysis for the pairwise tables. You are likely underpowered for the Fisher contrasts at n=15 per class; the "preregistered margins" better be cavernous, or this is a p-hacking exercise in noise.
### IMPL
1. **Verdict: LICENSE.** The design is computationally deterministic. It replaces subjective "significance" with a hard-coded requirement for preregistered margins and a binary E0 gate.

2. **Audit:**
   - **Enforcement:** E0 re-gates and Stage-3 versioning are simple boolean/string checks in the driver.
   - **Logic:** str-key + _clean fallback is a standard dictionary mapping; pairwise tables and Fisher contrasts are pure linear algebra against a frozen header.
   - **S11 Rule:** familiar-collapse=HALT is a hard state-machine transition; if the condition is met, the process terminates. No judgment required.

3. **Hardest Implementation Trap:** The "frozen 1E substrate." If the kernel allows any parameter mutation between the substrate freeze and the Fisher contrast calculation, the entire audit trail is invalidated. The driver must implement a read-only lock on the header to prevent silent drift.
### ALT
1. **Rival Mechanism**: Memorization-via-index. The Stage-2 "discrimination" on familiar sets isn't learning a mathematical property but is simply performing a hash-lookup of the training set's labels, gated by the Stage-3 novelty filter.

2. **Killer Test**: Cross-domain isomorphism. Apply a consistent linear transformation to both "familiar" and "novel" sets. If the model fails the transformed-familiar set while passing the original, it is indexing, not discriminating.

3. **Containment**: Absent. The design specifies "familiar+clean" baselines and "novel gated" logic, but lacks a transformation-invariant validation step.

4. **Verdict**: NEEDS-PATCH.

## Adjudication (owner)
- MATH power (n=15/class): ADOPT as framing — descriptive tier, cavernous preregistered margins, overlap-zero fileable; power analysis filed as expectation.
- IMPL read-only lock: ADOPT — header SHA hash-gate asserted before contrasts.
- ALT memorization-via-index: PARTIAL — containment PRESENT via Stage-3 novel gate (reject "absent"); transform-invariance logged as Stage-3 battery candidate (new-data scope rejected for Stage-2).
- Patch: v1.1 section. Score: 2 adoptions + 1 rival.
