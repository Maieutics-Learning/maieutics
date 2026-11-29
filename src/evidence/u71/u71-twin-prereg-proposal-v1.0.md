# U71-TWIN-1 prereg PROPOSAL v1.0 (offline twin + boot + numeric handshake, NOT licensed — needs battery + re-close + fresh countersign)

Track: offline twin (freeze a non-running copy, diagnose it cold, boot it, handshake in numbers). Base: MOUTH-TRUTH plank (read-only weights/graphs/hashes) + repo at filed SHA (read-only) + NEW filed twin list (no gradients).

## Diagnosis
In-place self-checking (SELF-1) entangles observer and patient: the sens gate proved unsatisfiable partly because the baseline lives inside the same run. TWIN-1 separates them in time: the patient is frozen (a filed weight copy that is never executed while under diagnosis); all verdicts about it are computed cold; only then is it booted, and its first act is a numeric handshake against the original. Claim is infrastructure only (freeze + cold-diagnose + boot + handshake), not learning, not autonomy.

## Change (spec + trial, each gated)
- **W0 sides frozen (HALT):** repo SHA == a82d8a08; MOUTH-TRUTH artifacts (weights/mouth8/W6/hashes/commit/spec v1.1) read-only; 6 patterns + seeds + E/EV/SPARE reused exactly; CPU-only.
- **W1 twin spec filed BEFORE code (HALT):** twin list exact — filed subset of 12 lies (one per mouth row 0..5 x two columns, stated; each from the 72 admitted set so effect is guaranteed); freeze format (weight matrix JSON + SHA filed per twin); cold-diagnosis rule (hash vs commit full + per-row, label effect vs clean_labels — computed WITHOUT building any twin graph, i.e., pure weight/matrix arithmetic + elevator queries); boot procedure (build twin 8-node mouth graph + 12 held touch-graphs via same build_model path, k_n=2, float32 canon); handshake bars (full-hash differs / per-row differs exactly at lied row / held labels differ pre-revert / identical post-revert-from-ledger). Code may not predate the spec (filed hashes).
- **W2 twin trial (one, CPU):** for each of 12 filed twins: freeze → cold-diagnose (predict the lied row from weights alone) → boot → handshake (4 checks) → revert-from-ledger on the twin → re-handshake (labels identical). Require all 12 twins 4/4 pre-revert + revert-identical else BLOCKED-{DIAG,BOOT,HAND} naming the first failure. No original is ever modified (original graphs rebuilt at end, hash == commit, else HALT).
- **W3 gates (HALT):** SHA-identity; spec-before-code; exact identity (float32 canon); CPU-only (grep: no Habitat/MuJoCo/LLM-API) + no-gradients (grep: no optimizer/backward). Fail = HALT.

## Design
12 twins × (freeze + cold-diag + boot + 4-check handshake + revert). No training, no statistics beyond locked bars, no language claims (handshake is hashes + labels). Firewall: twin numbers never enter bench ledgers; frozen bars don't transfer; MOUTH-TRUTH/SELF-1 verdicts immutable; this verdict moves nothing except licensing a TWIN-2 evolve proposal (twin proposes its own fix from cold-diagnosis — parked, needs own prereg).

## Outcomes (FIREWALL)
- TWIN-TALK (12/12 twins cold-diag correct + boot clean + 4/4 handshake + revert-identical) or BLOCKED-{DIAG,BOOT,HAND} with named blocker.
- TWIN-TALK licenses ONLY TWIN-2 evolve; anything else stays closed. Neither moves any prior verdict.

## Provenance
New files: twin spec + twin list + trial code + ledgers + closeout under src/evidence/u71[.twin-battery]/kag/. No repo edits, no prior-ledger edits.

Next (nothing licensed): TWIN-1 battery → countersign (covers twin spec + trial) → execute (CPU, 0 GPU) → closeout. NO compute until countersign.
