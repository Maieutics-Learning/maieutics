# Fresh-eyes licensing staff trios (2026-12-04, this session)
Method: 1x page_eval Promise.all, 6x root.generateText stateless (math / implementation / alt-explanation per skill format 11). Artifacts: f2m-prereg-v1.md, d1-prereg-v1.md. Verbatims trimmed to ruling lines; full texts in session record.

## F2M trio
- MATH: VERDICT LICENSE. UNSOUND NUMBERS: NONE. WORST THRESHOLD: parity ±0.02 (volatile but robust as a binary gate on discrete firing). Stage 0 n=176/120,400 deterministic parity, not inferential; Stage 1 n=60 adequate for descriptive tables.
- IMPL: VERDICT LICENSE. UNENFORCEABLE: "familiar-first" gating, "descriptive only", "never scratch-only" (behavioral, not code-checkable). CHEAPEST MISSING GATE: checksum/hash validation of matrix.json + snapshot2.json before Stage 1.
- ALT: VERDICT LICENSE. RIVAL: trial-order artifacts from the frozen snapshot leaking as implicit labels. KILLER: permutation sensitivity (shuffle trial order; accuracy drop = order-overfit). CONTAINED: NOT CONTAINED.

## D1 trio
- MATH: VERDICT NEEDS-PATCH. UNSOUND NUMBERS: NONE. WORST THRESHOLD: "harm below agreed threshold (filed at verdict time)" — post-hoc by construction, functionally tuning-to-data. Fix the MEMORY-HARM number BEFORE the run.
- IMPL: VERDICT NEEDS-PATCH. UNENFORCEABLE: "beats NONE", "uncertainty useful", "cites its evidence" (need judgment, not string checks). CHEAPEST MISSING GATE: boolean asserting STORE-propose emits LOG, never WRITE to the memory blob.
- ALT: VERDICT NEEDS-PATCH. RIVAL: capacity-driven heuristic — benefit from structured-data presence, not memory content. KILLER: S-NOISE arm (structurally identical but semantically random graph; matches/exceeds CUR = structural effect). NOT CONTAINED (RAND preserves topology).

## Adjudication (owner, this session)
- F2M: hash gate ADOPT (SHA-256 filed at promotion, kernel-verified pre-Stage-1). Order-invariance parity ADOPT (two trial orders, identical bitmatrices required — trials are pure functions of eseed, so the rival is cheaply contained). IMPL "unenforceables" PARTIAL: license binds the operator via countersign discipline, not driver code (category note, not a design flaw). → F2M v1.1. Reviewer errors: "familiar-first needs human judgment" (freeze defines classes explicitly — mechanical).
- D1: numeric go/no-go ADOPT — (a) CUR/REF utility strictly > NONE pooled held-out; (b) MEMORY-HARM = 0 familiar held-out; (c) novel ABSTAIN ≥ 1; (d) ORACLE strictly top; failing any = NO-GO, all pre-fixed. LOG firewall ADOPT (zero-WRITE boolean gate). S-NOISE 6th arm ADOPT; "all five" → "all six" fixed. → D1 v1.1.
- Round score: F2M 3/3 LICENSE (+2 adoptions), D1 3/3 NEEDS-PATCH (+3 adoptions). 1 reviewer error logged.
