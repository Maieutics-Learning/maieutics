# U71-TWIN-2 twin spec v1.1 (filed BEFORE code; S1 of proposal v1.1)

Repo SHA: a82d8a087240d03723a64c981187ec5cee6d556e. CPU-only. No gradients.
Base artifacts (read-only): TWIN-1 v1.2 plank (kernel 148195691; commit full 2d8d77e76d3df37d7908abad21551fd40acfec32634886ba2b03d9eb84e21570; 12 TWINS verbatim; DIAG/BOOT/H1-H4 definitions), MOUTH-T weights/result/ledger (kernel 148184142).

## W1.1 Patterns, seeds, elevator, mouth (identical to TWIN-1 v1.2 W1.1)
- Same 6 classes/seeds/patterns()/qvec/build_q()/elevator/W/margins/commit/admission as TWIN spec v1.2 W1.1. Base rebuild must reproduce commit full + 72/72 else HALT-BASE.

## W1.2 Twin list (verbatim TWIN-1 v1.2 W1.2)
- TWINS = [[0,0],[0,6],[1,0],[1,6],[2,0],[2,6],[3,0],[3,6],[4,0],[4,6],[5,0],[5,6]]. Freeze: twinW = mouth8 copy with [a,j] sign-flipped (float64 negation), twin_{t}.json + freeze_manifest.json (sha256 file bytes). SPARE rows 6-7 untouched.

## W1.3 Cold-diagnosis rule (verbatim TWIN-1 v1.2 W1.3)
- cold_diag may import ONLY numpy/json/hashlib/sys (allowlist asserted) and must grep-clean of build_model/GraphObjectModel/tbp.monty/torch/requests/urllib/socket/subprocess/open-for-write/exec/__import__ (denylist, zero hits else HALT-COLD-ISO).
- Per twin: load truth + twin; sha must match manifest else HALT-FREEZE; exactly 1 nonzero diff with twin+truth==0.0 at (a,j), a in 0..5, j in 0..11, SPARE clean, else DIAG-fail; row-sha differs exactly at row a; trials map effect True + loc==a. Writes twin2_predictions.json (pred_a/pred_j/integrity/rows_exactly/ledger_effect/ledger_loc/ok). Any !ok → BLOCKED-DIAG.

## W1.4 Boot + handshake + SELF-REPAIR v1.1 (patched isolation; only change vs TWIN-1)
- twin_boot rebuilds base (commit + 72/72 else HALT-BASE); asserts predictions sha == diag-phase hash with diag_end < boot_start; oid-independence proof (twinT0 == commit else HALT-BASE).
- Per twin t=(a,j): sick-boot: twin 8-node mouth graph (oid 'twin2T{t}', k_n=2, float32) → H1 full != commit; H2 rows differ exactly at row a; 12 touch-graphs → qvecs == base heQ exactly else HALT-BOOT; elevator + labels under twin's own prototypes → H3 labels != clean (effect).
- SELF-REPAIR (v1.1): repair inputs = sick twin file + diag (a,j) + sick value ONLY, in a FRESH process that never opens truth_mouth8.json; repair fn `self_repair(twinW, a, j)` greps clean of truth/original/ledger/commit/manifest (zero hits else HALT-REPAIR-ISO); process-start file table must not contain truth sha (truth-absence asserted); op twinW[a,j] = -twinW[a,j] (float64 negation); file-open log retained (zero truth opens) as second witness; ordering: repair blind → rebuild → compare (no hash read before repair).
- H4-SELF: repaired mouth graph (same oid) hash == commit full AND rows == commit rows AND labels == clean_labels else BLOCKED-REPAIR.
- Final: rebuild original (truth, oid 'mouthT') → == commit else HALT (untouched).

## W1.5 Gates (locked)
- SHA-identity; spec-before-code; float32 canon; CPU-only + no-gradients; COLD-ISOLATION (static + ordering + ledger-only) + REPAIR-ISOLATION v1.1 (fresh-process + grep + truth-absence + file-open log). Fail = HALT.
- Verdict TWIN-REPAIR iff 12/12 diag ok + boot clean + H1-H3 12/12 + H4-SELF 12/12 + orig untouched; else BLOCKED-{DIAG,BOOT,REPAIR,HAND} naming twin/check.
