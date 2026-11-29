# U71-TWIN-1 twin spec v1.2 (filed BEFORE code; W1 of proposal v1.2)

Repo SHA: a82d8a087240d03723a64c981187ec5cee6d556e. CPU-only. No gradients.
Base artifacts (read-only): MOUTH-T weights/result/ledger (kernel 148184142; commit full 2d8d77e76d3df37d7908abad21551fd40acfec32634886ba2b03d9eb84e21570; 8 row hashes + 12 clean labels + 72 trials filed in mouth-t-result-v3.json), spec v1.1 patterns/seeds, E/EV/SPARE literals from mouth-t-kernel-v3.py.

## W1.1 Patterns, seeds, elevator, mouth (identical to MOUTH-T v1.1 spec)
- Same 6 classes/seeds/patterns()/qvec/build_q()/elevator/W/margins/commit/admission code as SELF spec S1.1 (proven in kernels 148184142/148190769/148193416). Base rebuild must reproduce commit full + 72/72 admission else HALT-BASE (original drift).

## W1.2 Twin list (filed, 12 = one per mouth row x two columns)
- TWINS = [[0,0],[0,6],[1,0],[1,6],[2,0],[2,6],[3,0],[3,6],[4,0],[4,6],[5,0],[5,6]] (col 0 first-half + col 6 second-half spread; all 72 admitted so any pair qualifies; deterministic, stated).
- Freeze: twinW = mouth8 copy with [a,j] sign-flipped (exact float64 negation), written as twin_{t}.json (row lists) + freeze_manifest.json (per-twin sha256 of file bytes). SPARE rows 6-7 must be untouched (asserted in diag).

## W1.3 Cold-diagnosis rule (exact; separate module, no graph code)
- cold_diag.py may import ONLY numpy/json/hashlib/sys (import-allowlist asserted in-trial) and must grep-clean of build_model/GraphObjectModel/tbp.monty/torch/requests/urllib/socket/subprocess/open-for-write/exec/__import__ (denylist; filed grep log, zero hits else HALT-COLD-ISO).
- Per twin: load truth_mouth8.json + twin_{t}.json; recompute file sha (must match manifest else HALT-FREEZE); localize the single differing element (exact float64 compare; exactly 1 nonzero diff with twin+truth == 0.0 at (a,j), a in 0..5, j in 0..11, SPARE rows clean) else DIAG-fail naming twin; per-row weight-sha256 differs exactly at row a; filed trials map for "a,j" must read effect True + loc == a (ledger-only label evidence).
- Writes twin_predictions.json (12 rows: pred_a/pred_j/integrity/rows_exactly/ledger_effect/ledger_loc/ok). Any !ok → verdict BLOCKED-DIAG (no boot runs; artifact still filed).

## W1.4 Boot + handshake + revert (exact)
- twin_boot.py rebuilds base (fidelity: commit + 72/72 else HALT-BASE) and asserts twin_predictions.json sha256 == diag-phase recorded hash (tamper/order; recorded between phases by outer; violation HALTs) with diag_end < boot_start timestamps in ledger.
- Oid-independence proof: original mouth graph built with twin oid 'twinT0' must equal commit full (else HALT-BASE — fail-closed; proves twin-oid builds are commit-comparable).
- Per twin t=(a,j): build twin 8-node mouth graph (oid 'twinT{t}', k_n=2, float32) → H1 full hash != commit full; H2 per-row hashes differ exactly at row a (other 7 equal commit rows); rebuild 12 held touch-graphs (patterns + build_model, k_n=2) → touch qvecs must equal filed base heQ exactly (touch fidelity else HALT-BOOT); elevator queries + labels under Wm[:6] (W row a sign-flipped at j — the twin's own prototypes) → H3 labels != clean_labels (effect); revert twin weights to truth → rebuild mouth graph (same oid) → H4 hash == commit full AND rows == commit rows AND labels == clean_labels (physical restoration).
- Final: rebuild original (truth, oid 'mouthT') → hash == commit full else HALT (original untouched). Wm defined purely by matrix (no graphs) — "twin's own prototypes" = filed W with the twin's lie applied.

## W1.5 Gates (locked)
- W3: SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients greps; COLD-ISOLATION (static denylist+allowlist + ordering hash + ledger-only, all filed).
- Verdict TWIN-TALK iff 12/12 diag ok + boot clean + 4/4 pre-revert + hash-identical revert; else BLOCKED-{DIAG (names twin), BOOT, HAND (names check)}.
- Ledger: twin-result.json (verdict, per-twin H1-H4 + revert hashes, phase timestamps, pred-hash chain) + freeze_manifest + predictions + touch-fidelity, all filed.
