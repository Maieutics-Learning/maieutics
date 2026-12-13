# Big-Monty P0–N3 port prereg v1.0 (LICENSED by user order 2026-12-04 "All countersigned to go forward")

License: user forward-order 2026-12-04 (Big-Monty P0–N3 port — gameplan-only until now). Adopts src/evidence/bigmonty-port-gameplan-v1.md §§1–8 (v1.1 + R1/R2 patches + firewall §8b) as the FROZEN spec — no re-litigating ported shapes here. User countersign = license. Fresh-eyes pre-countersign OWED (backend dead). No compute fired by this file; EACH kernel (P0, N1, N2, N3) needs its own per-submit order before firing (never version-2 onto an ERRORed kernel; fresh slug each submit).

Build order (small, CPU, logs-only, Monty turns no knobs — diagnostic, no decisions):
1. P0 port kernel: E0 + S2 + shape + touch + streams + TS-jitter + dead-cell-trace + zero-input + determinism-50x + inventory-stability on frozen v23/v24 exams (n=28 + 60 familiar/clean; novel recorded, ungated). No N1–N3 learning; logs only.
2. N1 kernel (gated on P0 PASS): + surprise lines + predictor-vs-baseline table on 4-trial E0 shape first, then full 28.
3. N2 kernel (gated on P0 PASS): + retention store + A→B→retestA on 6+6 subset, then 12.
4. N3 kernel (gated on P0 PASS): + anytime sweep on FRESH calibration exams (new eseeds, frozen generator) — the only step needing new data.
- E0 must pass 100% or no learning claim (gameplan §5). Statistics: 95% Wilson everywhere; arm contrasts Fisher exact + Wilson difference-CI with preregistered margins; pilots never count; fresh seeds for confirmation.
- Port acceptance (NOT discrimination): reproduce P-B→P-I MEASURED shapes within CI (flat streams flat, monopolies documented, null = raw-only, E5 shape). N2 passes on measured curves even if catastrophic (logged with roster); N3 passes on calibrated curve even with low accuracy. Discrimination failure is the priced residual, not a halt. Failures that halt next claims: familiar-class 0.0 with mass confusion; abstain 0.0 at all thresholds; surprise no-beat; silent eviction.
- Logs per exam (inspector-TRACE shape): {exam, capture, top1, top2, margin, dots} + per-module traces (touch/stream/surprise/retention/anytime) + provenance {eid, true source, B0, c/g, dots, fire, sd}.

Verdict: P0 PASS = E0 green + shape reproduction + controls (determinism-50x, inventory-stability, jitter, dead-trace, zero-input) filed. N1/N2/N3 PASS per gameplan §§5–6 bars. Cost: CPU only, one kernel per step, local shape checks (11/11-style) before each submit.

## v1.1 patch (staff trio 2026-12-04: 3x NEEDS-PATCH → adopted)
- Stats correction (MATH adopted): Wilson score intervals per cell; arm CONTRASTS use Newcombe Wilson-difference CIs (not naive Wilson-on-difference); Fisher exact kept as second view. N3 clean-abstain gate filed with CIs + disclosed Type II risk at n>=60 (minimum; larger n if fresh-exam budget permits, stated in kernel header).
- Hard kill-switch (IMPL adopted): N1/N2/N3 drivers assert P0 PASS artifact (hash) at start and refuse to run otherwise — physical block, not log-only. Zero-input = clean/random reference exams through the same pipeline (no fork); dead-trace = raw-trace dump for the 27 dead cells during a flat-stream exam (adapter-side stream reads). TRACE rows carry per-row sequence numbers + capture index; post-run monotonicity check fails closed on gaps/reorder (log-drift guard for v0.58.0 async logging).
- Constant-morphology control (ALT adopted): static non-decaying signal exam through the same adapter; predictor must NOT reproduce the training decay shape. Pairs with TS-jitter (jitter varies sampling, constant-morphology varies signal) to decouple clock from data. Failure = shape reproduction is time-smear artifact (filed as such).
