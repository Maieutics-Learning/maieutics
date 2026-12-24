# Stage 3A CALIB closeout (2026-12-24) — FAIL (sign gate), rests at STOP

Fired x2 bit-identical under the 2026-12-24 countersign + owner go-ahead.
Seeds 106001-106040 spent. Ledger: stage3-3A-calib-ledger.json, canonical
hash 878ad51a both runs (bit-identical PASS). Identity assert 120/120.
GM0 adjHash 068a7f88 asserted. Driver: stage3-3A-calib-driver.js sha256
68c2efb2...db4bc (countersigned hash, no defects encountered this fire).

## Gate results (calib prereg bars)

- Pooled FULL-FROZEN changed gap: +116 probes (bar >= +102) PASS
- Sign FULL > FROZEN: 32 wins / 4 losses / 4 ties (bar >= 34/40) FAIL by 2
- Exact perm (DP, one-sided): p = 1.37e-8 (bar < .01) PASS
- Retention diff FULL-FROZEN: +0.3486 (bar >= -0.05) PASS
  (FULL 0.9150 vs FROZEN 0.5664 mean unchanged-door accuracy)
- Rig: nb pooled 2880 > rand pooled 2611 (of 40 x ~227 pairs) PASS

Means: FULL changed-acc 0.8313, FROZEN 0.5896, RESET 0.5542, NONE 0.6563.
Losing seeds: 106003, 106029, 106034, 106040. FULL-vs-RESET perm p=5.01e-8.

## Verdict

CALIB-FAIL (sign gate only). 3A rests at STOP per prereg chain: bars
unmoved, no conf draft, no claim-level verdict. The pooled magnitude
replicated and exceeded the scan (+116 vs scan +107) with the perm/rig/
retention gates passing; the sign count fell short because 4 seeds tied
(scan had 1 tie) while losses stayed at 4. Ties count against the >=34/40
wins bar as predeclared — no post-hoc redefinition.

Next step is owner choice (house options, fresh seeds >=108001 for any new
version): (a) park 3A at calib STOP; (b) new 3A version with a predeclared
change (e.g. tie handling defined BEFORE compute in a new draft — never
retroactively); (c) proceed to 3C/3B chains, which have their own gates.
