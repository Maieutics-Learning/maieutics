# S-install root cause — DIAGNOSED 2026-12-08 (code + simulation + filed numbers, no new compute)

## Claim
The U-install failure is a DETECTOR failure, not a band failure. Train AND infer both
use `trial_obs_sparse(t, nullBright=True, nullThresh=True)` (kernel lines ~121-139,
`_ct_run` train loop + `_inferX`): with nullBright+nullThresh the brightness channel is
frozen at 1.0, so a dot is emitted iff consecutive RAW bytes jump `|Δrq| >= 100*B0`
(B0 = first-8-bytes mean/200 ≈ 0.64–0.90 → threshold ≈ 64–90). Smooth sine per-step
deltas (slope ≤16 + noise-diff ≤20, total ≤~36) can NEVER cross it — in ANY band.
Variance is invisible to this gate by construction (it sees consecutive deltas, not
global variance), which is why U_matched (variance 4637 ≈ R/S) still yields 0 dots.

## Three-legged confirmation
1. Code: gate `pt>=8 and (abs(bt-prev_bt)>=0.50 or abs(rn-prev_rn)>=0.50)` with bt
   frozen → raw-only; `_dots` counts exactly this on teach trials; `_ct_run` trains on
   the same sparse stream, and Monty registers no LTM entry for empty STMs (roster
   S=True vs U=False is the ground truth).
2. Filed numbers: U_old 0/12 windows × 0 dots, U_matched 0/12 × 0 dots, W 39/window
   (= 13 slope-23 wraps × 3 sensors — exact), R_ref 210–312 (random-byte texture).
3. Structural simulation (execute_js, this session, seed-independent pattern):
   original full-range sine → 12–20 dots/window with wraps == dots EXACTLY (every dot
   is a %256 noise-wrap at the three sine minima, points ~11/13, ~36/38, ~65/66);
   wrap-free bands → exactly 0 dots, 0 wraps. Sine SHAPE contributes zero crossings.

## Consequence (filed correction, equal prominence)
The baseline S install (rel-v1, sine taught=True) rode on %256 noise-wrap artifacts at
sine minima (`int(127.5+127.5*sin)%256` + ±10 noise wraps values 0..10 → 246..255),
NOT on sine shape. "Taught but not resubstituted" (S 0/12) must be re-read: S's graphs
were built from artifact dots. The wrap-free U bands removed the artifacts — and with
them the only thing the detector could see. The probe question ("variance-matched band
installs?") was therefore the wrong question: no smooth band installs under this gate.

## Fix direction (→ s-install v2.0 prereg)
Repair the detector, not the band: lower the sparse gate (0.50 → ~0.10: raw jump
≥ ~13 at B0 0.64, which sine slopes ≤16+noise cross regularly) and re-gate the whole
pipeline in-kernel (P0/E0 battery must hold — the kernel already runs it; any break
is filed as the cost of the fix). Alternatives rejected: higher-frequency sine
(changes the family to fit the bug); suprathreshold dither (tests noise, not shape).
Success = U_matched roster True 12/12 + dots>0 + P0/E0 hold.
