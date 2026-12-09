# S-install v2 g05i note (gate 0.05, timeout 21600) — CLOSED 2026-12-09

Kernel: maieuticsai/big-monty-sinstall-v2-g05i-cpu (150738443, v1, fresh slug, CPU,
enableInternet, timeoutSeconds=21600). Source: src/tools/kernels/kaggle-sinstall-v2-g05.py
(133097B, in-page fetch byte-equal, parens balanced, _SPARSE_GATE = 0.05).
Status COMPLETE. 95 checks: 89 pass, 6 fail. Probe 10/10 PASS (deterministic
re-derivation from byte-exact results.json 163407B).

## Numbers (sacred)

- v2_verdict: V2-FIXED (gate 0.05: U_matched roster True 12/12, dots>0 in 12/12
  min=198, e0+p0core hold; qualifies band+gate for future wrap re-run, new version).
- sinstall_verdict: SINSTALL-VOID (B1=True B2=False B3=True) — inherited battery.
- sres_verdict: SRES-BATTERY-FAIL (B1=True B2=False B3=True; R=6/12 S=0/12 U=0/12
  W=12/12) — no mechanism verdict.
- v2_rampflat_disjoint: overlap=0 (fail-closed). ct/xf/rel/sres disjoints all 0.
- s0_sparse_fewer FAIL: dots=379/450 (gate passes 84% of lines, vs 321/450 at 0.10).
- p0_wilson + p0_newcombe_gap FAIL: the 2 known P0 cosmetics (same as g50/g10e).
- sres_replicate FAIL: R-resub 6/12 (need >=10, B1 floor >=6 holds exactly), S-resub 0/12.
- sinstall_matched_wrapfree: matched-sine bytes 22..233 wrapfree=True.
- Infra: queued ~5h with zero execution, started late, COMPLETE inside the 21600s
  window (two prior 14400s attempts: g05e queued-out empty, g05h executed 3.7h then
  killed). 6h window is sufficient for the 0.05 pipeline when the queue drains.

## Reading

Gate curve complete (g50 -> g10e -> g05i): at the permissive end the smooth sine
installs in the matched band (12/12 roster + dots at both 0.10 and 0.05, was 0x12
at 0.50) while rampflat stays disjoint (overlap=0) and e0+p0core hold. S-resub
stays 0/12; U stays 0/12 (no partial recovery at 0.05 vs 3/12 at 0.10).
Discrimination weakens monotonically (R 11-12/12 -> 7/12 -> 6/12; dots pass rate
up), so the inherited R>=10 replication bar (calibrated at gate 0.50) is NOT met
at either fix gate. Per the old battery the verdict is VOID; per the v2 criterion
it is FIXED at both gates. Net: mechanism fires, selectivity fades with
permissiveness. The honest next question is a mid-gate (e.g. 0.25) or a recalibrated
bar — new version, not fired here.

## Next

Push pile on order+PAT. No further fix arms queued (curve complete; mid-gate needs
new version + fresh license).
