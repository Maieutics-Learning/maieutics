# T1v14 pre-review twin (2026-12-11, blanket license) — 2x fresh-eyes + 1x gemini

Premise: src/evidence/next-steps/t1-v14-prereg.md v1.0 (SYN-POS / SYN-NULL / FILED-EXCL, twin-exclusion, d>=0.125 p<0.05, zero-spend local).

## FE1 (root.generateText, sealed, angle twin-exclusion + bars) — verbatim
1. **LICENSE-AS-PATCHED**: Patch "FULL Monty" wrap-riding (currently 1/12 clean) to ensure cross-property coverage $\ge$ 80% to prevent signal dilution.

2. **Flaw**: The "VOID twin majority" (0.964) indicates severe data leakage or redundancy, making the $d=0.0$ result in v13 a product of symmetry rather than stability.
**Fix**: Implement a strict hash-based deduplication layer prior to Newcombe/McNemar tests to ensure `(eid, seqno)` uniqueness is physically enforced, not just logically assumed.

3. **VOID condition**: If `SYN-POS` fails to hit $d \ge 0.125$ at $p < 0.05$ while `SYN-NULL` simultaneously shows a signal, the method gates collapse, rendering the entire T1v14 delta statistically indistinguishable from noise.

## FE2 (angle synthetic geometry + controls) — verbatim
1. **LICENSE-AS-PATCHED**: Require `FILED-EXCL` to be evaluated only if `SYN-POS` signals and `SYN-NULL` remains absent. Patch: explicitly define "controls hold" as the `SYN-NULL` result being statistically indistinguishable from zero to prevent false-positive signal leakage.

2. **Flaw**: Potential "wrap-riding" or leakage between `SYN-POS` and `FILED-EXCL` if `eid/seqno` unique constraints aren't strictly enforced across tracks. **Fix**: Implement a hard cryptographic salt or unique seed per track to ensure zero cross-contamination of synthetic sequences.

3. **VOID**: If `SYN-NULL` returns a signal ($d \geq 0.125, p < 0.05$), the entire method is invalidated as the geometry cannot differentiate noise from the effect, rendering all subsequent `FILED-EXCL` results meaningless.

## Gemini secondary (pool gemini-3.6-flash, 7303ms, 428+234 tok, sealed) — structured
1. LICENSE-AS-IS

2. **Hardest Flaw:** In SYN-POS, generating 168 fresh synthetic seqnos with uniform probability ($p \sim U(0.2, 0.8)$) risks failing the power gate ($d \ge 0.125$) if the true effect size at $p \approx 0.5$ is diluted by extreme $p$ bounds.
**Fix:** Fix SYN-POS baseline probability to $p=0.5$ across all synthetic EIDs (matching SYN-NULL variance) while injecting a strict known delta ($\Delta \ge 0.20$) to guarantee deterministic signal detection.

3. **VOID Condition:** Trigger METHOD-VOID if SYN-POS fails signal detection ($d < 0.125$ or $p \ge 0.05$), SYN-NULL exhibits false signal ($d \ge 0.125$ and $p < 0.05$), or FILED-EXCL contains uncollapsed twin-seqno cross-contamination (effective $N < 168$).

## Adjudication (mine)
- FE1-P1 (cross-property >=80%) REJECTED with reason: out-of-scope (T1v14 has no Monty wrap emission; coverage=test property is a FULL-MOnty constraint, not a T1 retrieval bar). No change.
- FE1-P2 (hash dedup) + FE2-P2 (per-track salt) ACCEPTED as pins (already intended, now explicit): global seqno counter unique across all synthetic draws + hash(eid|seqno) dedup assert + seeds SYN-POS 1000 / SYN-NULL 2000 / shuffle 42+h / tie-break hash(eid|h) + filed seqno as filed. Filed as v1.1 §pins.
- FE2-P1 (FILED-EXCL gated on method) ACCEPTED as wording (already in ladder): if METHOD-VOID, FILED-EXCL reported descriptive only, no memory verdict. Filed as v1.1.
- Gemini-P (p=0.5 + Delta>=0.20) DECLINED for v1.0 execution with reason: U(0.2,0.8) gives moderate spread with known power (filed diagnostic in analysis: expected d under latent spread); switching to point-mass + injected delta makes SYN-POS trivially easy and weakens the method validation (tests a stronger signal than filed difficulty). Kept as sensitivity: if SYN-POS fails, run descriptive wider-spread check (not a verdict upgrade) to separate dilution vs method break. Filed.
- Score: 3/3 on-brief. Verdict: LICENSE-AS-PATCHED → v1.1 (pins + gating wording, no bar moves). Pre-countersign CONFIRM-as-patched under blanket order. Execution LICENSED.
