# Three-kernel battery-countersign — CONFIRM-as-pinned (2026-12-12, under RUN-ALL-THREE order 2026-12-11)

Authority: owner "Go for it and run all three then" = battery-countersign order + per-kernel
submit order for all three (version-bound) + pool grant (CPU Kaggle explicitly allowed in
prior blanket; this order re-affirms). Standing: nursery parked, push needs separate
order + PAT, PAT never in files/chat. Post-hoc fresh-eyes owed per kernel (g25a precedent).
Post-review + probe + countersign-post owed at each close.

Premises (frozen): P1 prereg v1.1 + P3 prereg v1.2 + P2 prereg v1.1 (all in
src/evidence/next-steps/) + build-truth src/evidence/next-steps/three-kernels-build-truth.md
(D-es, D-teach, D-hold, D-readout, D0, D-withheld) + EXACT kernels (bytes below).

## Battery reviews (6/6 on-brief, sealed, 2026-12-12; FE via generateText, GE via pool gemini-3.6-flash)

### FE_P1 — verbatim
1. Verdict: LICENSE-AS-PATCHED. Patch: Formally bind the D-teach lineage (es4000/4100) to
the prereg text to eliminate the "deviation" ambiguity before execution.
2. Hardest flaw: Sample size fragility. N=17 per arm is dangerously thin for a "pilot"
claiming to validate a method. A single-trial swing in the C-B0b paired test could flip the
Newcombe 95% CI, rendering the "SIGNAL" vs "SIGNAL-ABSENT" distinction statistically noisy.
3. Void condition: SHUFFLED-gain. If the permuted seed gains any accuracy over baseline, the
entire memory-retrieval mechanism is confounded by leakage or seed-dependency, voiding the
verdict immediately.

### FE_P3 — verbatim
1. Verdict: LICENSE-AS-PATCHED. Patch: Replace `_rl_nc_dm.get('d',0) >= 0` in the SCALE-UP
rule with `_rl_nc_dm.get('d',0) > 0`. A zero-margin/zero-rank-diff result is a null, not a
scale-up signal.
2. Hardest Flaw: The "dot-matched" and "perm-same" checks are intended to prevent
margin-inflation by dot-density, but the SCALE-UP rule allows a scale-up if
`_rl_nc_dm['d']` is exactly 0. If the margin is positive but the rank-diff is 0, the
"dot-matched" check is vacuous, potentially licensing a v1.3 scale-up based on
noise-driven margins that didn't actually shift the rank distribution.
3. Void Condition: SHUFFLED must shift. If Hamming(SHUFFLED, C) == 0, the experiment is a
void-artifact (failed to perturb the baseline), triggering an immediate VOID fail-closed.

### FE_P2 — verbatim
1. Verdict: LICENSE-AS-PATCHED. (Patch: Explicitly bind the "read-time descent" logic to a
frozen commit hash of the evaluation script to prevent post-hoc window-shifting of the
"Operating Point").
2. Hardest Flaw: The "Conditional-U rule" creates a blind spot. By designating U-misses as
"expected physics" above 0.10, the design risks ignoring an actual installation that
happens to be "wrap-riding" (VOID-artifact) at 0.18 or 0.25, effectively treating a
failure of the model as a failure of the physics.
3. Void Condition: SHUFFLED-install (Existing). If a shuffled label-set installs, the
"matching" is trivial/random, killing the claim of a specific operating point.

### GE_P1 (pool gemini-3.6-flash, 20.8s) — verbatim
1. Verdict: REJECT (kernel truncation syntax error).
2. Hardest flaw: Truncation bug at line end in kernel snippet
(`_lo=max(min(_same_dots),min(_oth_dots)) if _same_dots and _o`): the `try:` block
terminates abruptly in a syntax error (SyntaxError: invalid syntax), rendering the script
un-executable before reaching completion.
3. Void condition: SYN-equivalent method gate failure (`_p1_pc_ok == False`: failure of
H-ramp vs H-noise separation to hit Newcombe d>=0.125 or Fisher p<0.05). If the baseline
positive control fails to signal, the run emits P1-METHOD-VOID and invalidates all memory
claims.

### GE_P2 (pool gemini-3.6-flash, 7.9s) — verbatim
1. Verdict: LICENSE-AS-PATCHED (Patch: Mandate that `_sine_matched_wins` must be explicitly
asserted non-empty before fallback parsing bytes in the appended block, or ensure the
upstream byte-slicing logic handles non-150-byte record layouts defensively to prevent
silent W-pass vacuity).
2. Hardest flaw: Fallback byte-slicing for wrap counts assumes a hardcoded 150-byte band
window; if the upstream sine array shape changes, `_p2j_wins` yields malformed chunks,
leading to `_p2j_wraps` parse failure, which defaults W to clean, trivially bypassing
wrap-riding checks.
3. Void condition: SHUFFLED-installs at resub scale triggers P2-VOID.

### GE_P3 (pool gemini-3.6-flash, 24.1s) — verbatim
1. Verdict: LICENSE-AS-IS
2. Hardest flaw: Non-coverage of Welch/Mann-Whitney diagnostics inside the code; while prereg
v1.2 explicitly demoted them to non-gated calibration diagnostics, their complete omission
from OUT['numbers'] leaves point-estimation logging incomplete relative to the reported
instrument specification.
3. Void condition: wraps == dots when dots > 0 (or _pn < 6 floor break), triggering the
explicit pre-registered VOID-artifact battery failure.

## Adjudication (mine) — ACCEPT/REJECT/PARTIAL per point

- FE_P1 patch ACCEPTED as pin (no kernel change, no version change): PIN-D-es — the
authoritative es lineage for P1 is build-truth D-es + in-kernel p1_checkpoint
(H 5400/5450/5475/5500/5550 + HOLD 5850 + P4 5600-5750 + teach 4000/4100, all disjoint
asserted fail-closed); prereg-text es4000-4400 labels are superseded for execution.
FE_P1 thin-n flaw OWNED (PILOT scope already in prereg; N>=100 confirmatory needs v1.2).
FE_P1 void = design's SHUFFLED arm. Battery P1: IMPLEMENTABLE-as-pinned.
- GE_P1 REJECT point REJECTED with reason (reviewer error): the quoted "truncation" is the
brief excerpt cut at 3600 chars, NOT the kernel — the file line is complete and balanced
(`_lo=max(min(_same_dots),min(_oth_dots)) if _same_dots and _oth_dots else None`,
verified in-file; full kernel parens/brackets 0, tabs 0). GE_P1 void = design's
P1-METHOD-VOID gate. No patch owed.
- FE_P2 patch ACCEPTED as already-satisfied + filed read protocol: the joint verdict is
computed IN-KERNEL (frozen identically in all 4 sibling files); read-time descent =
transcribe the 4 filed p2_joint verdicts into a ladder table (no re-fire, no threshold
or window shift; a gate's filed verdict is never recomputed or reinterpreted).
FE_P2 blind-spot point CLARIFIED (not a design hole): the VOID-artifact check precedes the
gate check at EVERY gate, so wrap-riding at 0.18/0.25 emits P2-VOID-artifact, never a
silent expected-physics MISS; FAIL strings carry W bands + vacuous flag regardless.
FE_P2 void = design's SHUFFLED-install VOID. Battery P2: IMPLEMENTABLE-as-filed.
- GE_P2 patch ACCEPTED as already-satisfied (no kernel change): W_ok initializes False and
is set True ONLY inside the len==12 branch via `not any(artifact)` — missing/short wraps
→ W FAIL, never a clean-pass; the asserted failure mode does not exist in the code. Noted
for the record.
- FE_P3 patch ACCEPTED + APPLIED (the one REAL kernel bug in the battery): scale rule now
`_rl_nc_dm.get('d',0)>0` (strict), kernel re-verified 122771B/tabs-0/balanced/scale-verdicts
intact. GE_P3 AS-IS; GE_P3 hardest-flaw point NOTED (Welch/MW omitted by design as demoted
diagnostics; paired CI is the reported calibration readout; no p-value gates either way —
consistent with estimation-only). Battery P3: IMPLEMENTABLE-as-patched.
- Score: 5/6 LICENSE (1 AS-IS + 4 PATCHED, all patches applied-or-pinned) + 1 REJECT
overruled with verified reason. No round-2 (no surviving design dispute per stop rule).

## Fire licenses (version-bound EXACT)

- P1: ONE CPU kernel, fresh slug big-monty-montyport-v1-cpu, enableInternet true, timeout
14400, primary. Source src/tools/kernels/kaggle-montyport-v1-cpu.py (120600B, unchanged by
battery). PIN-D-es carried.
- P3: ONE CPU kernel, fresh slug big-monty-margin-v3-cpu, enableInternet true, timeout
14400, primary. Source src/tools/kernels/kaggle-margin-v3-cpu.py (122771B, FE_P3 patch
applied + re-verified).
- P2: FOUR CPU kernels, fresh slugs big-monty-uinstall-ladder-025/018/010/005-cpu,
enableInternet true, timeout 21600 (g05h-precedent: 14400 killed this pipeline family
in-battery), primary first (alt only on infra-fail per g05f/g precedent), stagger max 2
parallel. Sources kaggle-uinstall-ladder-{025,018,010,005}-cpu.py (142068B each,
identical except _SPARSE_GATE const + slug header).
- Pool: +6 CPU submissions total across the wave. Zero GPU.
- Post-fire owed per kernel: poll to COMPLETE → results + note → post-review (FE + gemini)
+ probe → countersign-post → INDEX/CHATLOG/record/transcript.
