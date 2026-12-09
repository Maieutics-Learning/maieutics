# S-install v2 g10e note (gate 0.10, timeout 14400) — CLOSED 2026-12-08

Kernel: maieuticsai/big-monty-sinstall-v2-g10e-cpu (150412985, v1, fresh slug, CPU,
enableInternet, timeoutSeconds=14400). Source: src/tools/kernels/kaggle-sinstall-v2-g10.py
(133097B, in-page fetch byte-equal, parens balanced, _SPARSE_GATE=0.10).
Status COMPLETE. 95 checks: 89 pass, 6 fail. Probe 10/10 PASS (deterministic
re-derivation from byte-exact results.json).

## Numbers (sacred)

- v2_verdict: V2-FIXED (gate 0.1: U_matched roster True 12/12, dots>0 in 12/12,
  e0+p0core hold; qualifies band+gate for future wrap re-run, new version).
- sinstall_verdict: SINSTALL-VOID (B1=True B2=False B3=True) — inherited battery.
- sres_verdict: SRES-BATTERY-FAIL (B1=True B2=False B3=True; R=7/12 S=0/12 U=3/12
  W=12/12) — no mechanism verdict.
- v2_rampflat_disjoint: overlap=0 (fail-closed). v2_block: complete at gate 0.1.
- s0_sparse_fewer FAIL: dots=321/450 (gate passes 71% of lines).
- p0_wilson + p0_newcombe_gap FAIL: the 2 known P0 cosmetics (same as g50).
- sres_replicate FAIL: R-resub 7/12 (need >=10), S-resub 0/12 (need <=2).
  sres_B1 floor (>=6) holds at 7/12.
- sinstall_matched_wrapfree: matched-sine bytes 22..233 wrapfree=True.
- Infra: session lived ~3h queued+run under the 14400s window (four prior 7200s
  attempts died at ~2h). First heavy pipeline to survive the queue.

## Reading

Fix direction CONFIRMED: at gate 0.10 the smooth sine installs in the matched band
(12/12 roster + dots, was 0x12 at 0.50) while rampflat stays disjoint (overlap=0)
and e0+p0core hold. S-resub stays 0/12 (sine side clean); U recovers partially
(3/12 vs 0/12).

Caveat (owned): 0.10 is over-permissive — 321/450 lines pass the gate, and the ramp
resub asymmetry degrades (R 11-12/12 -> 7/12), so the inherited R>=10 replication bar
(calibrated at gate 0.50) is NOT met. Per the old battery the verdict is VOID; per the
v2 criterion it is FIXED. Net: the mechanism fires, discrimination weakens. The honest
next question is a mid-gate (e.g. 0.25) or a recalibrated bar — new version, not fired
here. g05e (0.05) completes the permissive end of the curve.

## Next

Close g10e (this note + probe PASS + post-review + countersign-post + INDEX) ->
g05e alone at 14400 -> close -> push pile on order+PAT.
