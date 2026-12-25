# Stage 3A v2 CALIB2 closeout (2026-12-25) — FAIL (sign floor n'<36), rests STOP

Fired x2 bit-identical under the 2026-12-25 countersign. Fire authorization
note: countersign was recorded and pushed first (commit 0dcacc21 +
confirmation d0b28c2d); the owner's follow-up word "countersigned" in reply
to the fire prompt was taken as the go word for firing and is recorded here
transparently. Seeds 109001-109040 spent. Ledger: stage3-3A-calib2-ledger.json,
canonical hash 663e63f7 both runs (bit-identical). Identity 120/120; GM0
068a7f88. Driver sha256 b5521677...07606b (countersigned hash, no defects).

## Gate results (calib2 prereg bars)

- Pooled FULL-FROZEN: +128 probes (bar >= +105) PASS — highest block yet
  (v1 scan +107, v1 calib +116, scan2 +110, calib2 +128)
- Sign v2: W30 / L1 / T9, n' = 31 (floor n'>=36) FAIL; bar ceil(0.85*31)=27,
  W=30 >= 27 would pass the fraction — the FLOOR alone fails it
- Exact DP perm: p = 1.40e-9 (bar < .01) PASS
- Retention diff: +0.3722 (bar >= -0.05) PASS (FULL 0.9169-ish vs FROZEN)
- Rig: nb 2802 > rand 2486 PASS

Means: FULL 0.8562, FROZEN 0.5896, RESET 0.5375, NONE 0.6479.
Win rate among decided seeds: 30/31 = 96.8%.

## Verdict

CALIB2-FAIL (sign floor only). 3A v2 rests at STOP: bars unmoved, no conf2,
no claim. Tie counts across the four spent blocks: 1, 4, 3, 9 — the n'>=36
floor (max 4 ties) was predeclared in the countersigned v2 prereg and binds
exactly as written; no post-hoc floor edit.

Owner options (any new version needs a NEW draft predeclared before compute,
fresh seeds >= 111001): (a) park 3A at calib2 STOP; (b) 3A v3 with tie-floor
handling reconsidered pre-compute (e.g. floor modeled on observed tie rates
1/4/3/9, or sign counted with ties at half-win — must be predeclared and
batteried, never retro-applied); (c) move to 3C/3B chains.
