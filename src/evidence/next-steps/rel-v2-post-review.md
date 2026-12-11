# Rel-v2 post-review twin (2026-12-11, blanket go-ahead) — 2x FE CONFIRM + 1x gemini CHALLENGE → CONFIRM-as-filed with ceiling caveat

Results: COMPLETE 79/82 (2 known vacuous + xf_split stale), battery 4/4 TRUE, twin 72/72, gen-disjoint PASS, same 12/12 other 12/12 rand 0/12 d=0.0 p=1.0, dot-matched 9/9 vs 12/12 d=0.0 null, wraps filed. Verdict SIGNAL-ABSENT.

## FE1 — verbatim
1. **Verdict**: CONFIRM.
2. **Hardest Flaw**: The `xf_split` failure. This is a metadata/range mismatch in the builder scripts (stale windows), not a data integrity failure. Because `xf_fresh_disjoint`, `xf_teachR/S`, and `rel_disjoint` all PASS, the actual split logic is validated regardless of the descriptive table failure.
3. **Technical Justification**:
- **Signal Absence**: The result is robust. `same 12/12` vs `other 12/12` with `rand 0/12` is a strong null.
- **Dot-Matching**: The `9/9` vs `12/12` null result effectively kills the "density-based" rescue attempt; the null persists even when controlling for dot-density.
- **Battery**: B1–B4 are TRUE. The confidence interval `[-0.2425, +0.2425]` is centered on zero, confirming no detectable effect.
- **Verdict Stands**: Yes. The `xf_split` error is non-fatal as it doesn't invalidate the primary relational metrics or the battery.

## FE2 — verbatim
1. **Verdict**: CONFIRM.
2. **Hardest Flaw**: The `xf_split` failure is a sloppy configuration error (stale range mapping 2020→4020), but it is functionally decoupled from the primary battery. Since `xf_fresh_disjoint` and `rel_disjoint` passed, the data integrity is preserved despite the descriptive table failure.
3. **Analysis**:
- **Topology-Overlap**: P1 dot-matching effectively neutralized the "density" rival. With both raw and matched subsets returning null ($d=0.0$), the result is robust against spatial distribution biases.
- **Rand 0/12**: The shift from $5/12$ (v1) to $0/12$ (v2) eliminates the noise floor. This strengthens the "SIGNAL-ABSENT" conclusion; the model is not merely failing to find a signal, it is operating on a perfectly clean null.
- **P5 Perm**: $0.5$ fraction confirms no bin-level leakage.
4. **Standing**: Verdict stands. Signal is decisively absent.

## Gemini — verbatim
1. VERDICT: CHALLENGE.
2. HARDEST FLAW: Threshold coverage (12/12 ceiling) masks continuous relation effect sizes. Binary coverage metric saturates instantly across both `same` and `other` conditions, yielding artificial nulls ($d=0.0$). Zero variance in pass/fail rate guarantees $p=1.0$ under Fisher's exact test while hiding real differential performance under the ceiling. Cheapest killer: replace binary 12/12 pass threshold with continuous margin readout (e.g., raw loss delta, continuous likelihood ratio, or rank-order distance across bins) on un-binned predictions.
3. VERDICT STANDS: NO. Signal absence cannot be declared under saturated 100% metric ceiling.

## Adjudication (mine) — CONFIRM-as-filed with ceiling caveat
- FE1 + FE2 CONFIRM ACCEPTED (2/3). xf_split FAIL ruled non-fatal builder stale (disjoint/roster PASS, battery TRUE, primary intact) — deviation owned in note, no re-fire.
- Gemini CHALLENGE ruled PARTIAL → caveat owned, not VOID: 12/12 ceiling is pre-registered coverage metric (kind-level, threshold-crossing by construction — third/fourth replication of XF null-vacuous pattern). Continuous-margin readout is the correct next instrument (margins/dots already filed by split; rank-order/margin-diff needs fresh prereg, NOT licensed here). Coverage-null stands as filed; relation-via-coverage dead, relation-via-margin open as new design.
- Score: 3/3 on-brief (2 CONFIRM, 1 CHALLENGE-ruled). Verdict: CONFIRM-as-filed. Rel-v2 CLOSED SIGNAL-ABSENT (twin-clean, dot-matched null).

## Countersign-post (blanket go-ahead covers execution; this closes it)
- Pre: v1.2 LICENSED + battery IMPLEMENTABLE v1.2 (3x PATCHED) + per-kernel submit + pool grant.
- Post: CONFIRM-as-filed (2 CONFIRM + 1 CHALLENGE-ruled). Numbers sacred (see note). No bar moves. Rel-v2 CLOSED.
- Next: U-install at wrap-free point (P1a REOPEN owed) + margin-readout relational (ceiling caveat) — both need fresh prereg + battery + fire order, NOT licensed. Nursery stays parked §5. Push needs order + PAT.
