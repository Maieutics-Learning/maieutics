# Mid-gate 0.25 next-experiments note — PROPOSED (2026-12-10, design only, licenses NOTHING)

Status: PROPOSED. Pre-countersign covers designs, diagnostics, and iterations with reviews up until fire (user order 2026-12-10, verbatim in transcript + CHATLOG). Fire needs battery-countersign + explicit per-kernel fire order + policy waiver (v1.1 firewall; none present). Pool-open noted; zero Kaggle spend without a per-kernel fire order. No push without push order + PAT.

## Results analyzed (inputs, all filed)
- g50 (0.50): R 11/12, S 0/12, U_unwrap 0/12, W 12/12; U_matched roster False, 0 dots x24; sine_orig wrap-laden roster True/resub 0/12; dots pass 121/450 (27%). V2-REPRODUCED / SRES-BATTERY-FAIL (B1 False).
- g10e (0.10): R 7/12, S 0/12, U_unwrap 3/12 (ns), W 12/12; U_matched roster True, dots 51..96/window; sine_orig True/0/12; dots pass 321/450 (71%). V2-FIXED / SRES-BATTERY-FAIL (B2 False, VOID under inherited R>=10).
- g05i (0.05): R 6/12, S 0/12, U_unwrap 0/12, W 12/12; U_matched roster True, dots 171..234/window; sine_orig True/0/12; dots pass 379/450 (84%). V2-FIXED-scoped / SRES-BATTERY-FAIL (B2 False, VOID).
- P0 wrap-filter table (reads-only, filed 2026-12-10): ordering NOT inverted (11>7>6 preserved as-filed; no per-dot recomputation possible from filed counts); joint R>=10 + U-install unsatisfiable across filed points (R-without-U at 0.50, U-without-R at 0.10/0.05); red light confirming REJECT/KILL, not overturning it.
- Reviews: fresh-eyes v2 3x REJECT-as-fire-now; Gemini 02 KILL/REJECT-as-fire-now (9/10, false-monotone risk); v1.1 pre-review LICENSE-AS-PATCHED-then-CONFIRM-as-filed; P0 pre-review CONFIRM-AS-FILED.

## Options thought up (each needs its own prereg + license; none granted here)
- K (kill 0.25): accept the deliberation verdicts; curve stays 3-point (0.50/0.10/0.05); close the mid-gate as NOT-WORTH-IT. Cost zero. Reversible only by fresh prereg.
- F (fire 0.25 as filed in v1.1): blocked — needs battery-countersign + explicit fire order + waiver, none present. P0 red light recommends against; expected value LOW (curve shape already determined) with artifact-propagation risk.
- P (per-dot filtered rerun): re-execute with wrap-flagged dots stripped at the detector (raw traces + kernel execution, new compute). Answers whether R>=10 is achievable without wraps. Needs new prereg version + pre-review + battery + fire order. Only option that could change the joint-gate picture.
- A (arch-pivot to fresh baseline): addresses "dead temporal architecture" (S5/Q3) instead of tuning the gate. Scope change, abandons the curve; needs new prereg, not an amendment.
- R (recalibrated bar): re-tune R>=10 to a lower floor so g10e/g05i count as SUPPORTS. Re-opens closed VOIDs (g05i/g10e adjudicated VOID); denied before without fresh justification; needs new version + bar rationale, not a silent move.

## Recommendation (advisory, not a license)
K or park. F is not recommended on current evidence. P is the only experiment that could reopen the question; A/R are legitimate only as fresh preregs with their own bars. Owner decision required; silence = no fire, no new prereg version.

## Cost
This note: in-worker reads-only, zero Kaggle. Any option above: its own order + license before any spend.
