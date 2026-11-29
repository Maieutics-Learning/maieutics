# Fresh-eyes U71-0 v1.0 results (barrage 10: 9 STANDS / 1 NEEDS-PATCH)

## Score
STANDS: r1 dwell, r2 lag, r3 streams, r4 sharedpath, r5 filter, r6 smoke, r7 retention, r8 firewall, r9 gates.
NEEDS-PATCH: r10 e2e (valid ECE/MCE + calTrace undefined).

## Adjudication (owner of verdict: me, all logged)
- r1 T0a checkable (dwell-age + switch times + block counter, single impl): ACCEPT as STANDS. No patch. Falsifier `archived dwell_age` increment/reset + `grep constant-psw` kept as T0a intent.
- r2 T0b lag (switch-trial stale on high-rho, t=0 pinned, 6-step order): STANDS. No patch.
- r3 T0c streams (one switch draw, byte-identical, hash-stable, u70-gen grep ban): STANDS. No patch.
- r4 T0d shared-path (array-equality via hash, manifest identical, all evals read archives): STANDS. No patch.
- r5 T0e filter (augmented (ctx,age) semi-Markov from generator law, constant-hazard forbidden, brute-force strict ===): STANDS. No patch.
- r6 T0f smoke (oracle beats reactive per condition, descriptive, no bars, grace-10 + 5/15): STANDS. No patch. Note: r6 correctly flags no bar smuggled.
- r7 retention/ledger (full-length, NaN, switch==ctx-diffs, per-seed + pooled + hashes, per-condition fields): STANDS. No patch.
- r8 firewall (no training/gradients, gen/oracle/test-only drivers, no neural bars, no post-hoc moves, HALT on U70 carry-overs): STANDS. No patch.
- r9 gates (G0-HALT only, no TRAIN/GENERALIZES, PASS licenses threshold-freeze only, dwell/lag/t0/RNG locked): STANDS. No patch.
- r10 e2e valid ECE/MCE + calTrace: ACCEPT as FUNCTIONAL NEEDS-PATCH. v1.0 §5 lists "valid ECE/MCE + calTrace" with no formula/schema, so the oracle recompute is not auditable and the later threshold/power freeze has no defined input. Patch (no bars moved, no arms added): Sec 5 + T0f/T0g carry the filed F12 v1.1 definition verbatim — 10 equal-width bins on max-prob confidence, empty bins 0, `ECE = sum_b (n_b/N)|acc_b-conf_b|`, MCE = max, plus meanConf + full 10-bin table per seed; each ledger row carries `calBins` (10x[n,acc,meanConf]) + `mce` + `meanConf` + N + `calTrace` per-trial `[conf_t,hit_t]` (conf 4dp, hit 0/1 iff ctx guess correct, length T, masked included); ECE/MCE 6dp, bins 4dp, recompute-from-bins tolerance 1e-4; old fixed-0.95 field forbidden in new ledgers. Descriptive only, no bar set here.

Adoptions: 1 functional group (r10). Rejections: 0 (all STANDS accepted as stands; no reviewer-error deductions needed — falsifiers align with filed T0a-T0d/G0 intent).

## Patch list (v1.1, gloss + checkable definition only, no design/compute change)
1. Valid ECE/MCE + calTrace definition (r10, F12 v1.1 verbatim) wired into §5 report + T0f/T0g + G0 completeness (bins sum T, trace length T).

Verbatims: `src/evidence/u71/u71-0-battery/r1..r10.md`. Next: re-close 4 fresh scouts on exact v1.1 → confirm → battery CLOSED → await countersign. NO compute, NO driver edit.
