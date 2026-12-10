# S-install 0.25 (g25) battery addendum — PROPOSED (2026-12-10, iteration-loop order; pre-review + countersign required before any fire)

Scope: ONE kernel only (src/tools/kernels/kaggle-sinstall-v2-g25.py, surgery on verified g05 133097B: _SPARSE_GATE 0.05->0.25 + wrap-hygiene logging). Carries sinstall-v2-battery + sres replication gate + WITHHELD silence. Version-bound: covers g25a first attempt only; any re-fire or re-tune needs a new version.

## Carried (unchanged, no moves)
- B1 install-report completeness: matched 12 es3340 + wrapfree proof (band 32..224 +-10, bytes 20..236) + dots/roster-n/variance all arms, or VOID.
- B2 replication gate: R_raw >= 10/12 AND S_raw <= 2/12 (asymmetry-replication, not zero-proof vs 1/12 anchor), or VOID. Calibrated at gate 0.50; NOT recalibrated here.
- B3 WITHHELD silence: blank/zero-install control readout check (carried rel_B2).

## B4 wrap-hygiene (NEW — operationalizes v1.1 + Gemini 02 hole + P0 limitation)
Kernel logs, per arm (R/S/U_unwrap/W_wrap/U_matched + install arms sine_orig/rampflat):
- per-window wrap-hit flags (adjacent raw-byte abs diff > 128 on teach-window bytes) and per-window wrapdot counts (emitted dots whose crossing step had raw jump > 128; mirrors trial_obs_sparse nullBright semantics exactly, 3 sensors);
- window-exclusion filtered resub recomputes (drop windows containing >=1 wrap crossing; obs es mapped to window index by base: R 2000 / S 2100 / U_unwrap 3320 / W_wrap 3330 / U_matched 3340).

Gates (frozen, no post-hoc moves):
- Tripwire: raw R >= 10 AND retained n >= 6 AND filtered R < 10 → VOID-false-monotone (pass rode on wrap-corrupted evaluations; the Gemini 02 risk made verdict).
- Construction: matched wrapdots > 0 → VOID-construction (band verified wrap-free in-kernel; any wrapdot is a detector/audit breach).
- Vacuous-filter rule (pre-specified, not post-hoc): retained n < 6 → filtered is INCONCLUSIVE (report wrap-ladenness as the mechanism note — expected for slope-7 ramp R-teach ~4 wraps/window and fully wrap-laden sine_orig; window-exclusion destroys those families by construction). Verdict then rests on raw + the INCONCLUSIVE flag carried in verdict text, never silently.
- Joint verdict: R_raw < 10 → VOID (same rule as g05i; curve stays as-filed). Else if tripwire → VOID-false-monotone. Else if construction → VOID-construction. Else if U-install fails (matched roster False or Mdots_pos < 10/12) → VOID (joint gate not met). Else SUPPORTS-monotone (fills 0.25): requires matched wrapdots == 0 and (filtered confirms OR inconclusive-flagged).
- No claim above tier earned regardless of outcome. Post-review + probe + countersign-post owed at close, same as g10e/g05i.

## Cost / lane
Fresh slug big-monty-sinstall-v2-g25a-cpu, title-only, CPU, enableInternet (repo lane), timeout 21600 (g05h proved sub-4h windows kill heavy pipelines; queue-starvation risk owned: g10d/g05e precedent). Pool: +1 submission on fire. Zero GPU.
