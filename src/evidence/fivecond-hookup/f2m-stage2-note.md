# Stage-2 note — F2M discrimination RUN PASS descriptive (2026-12-04)

Kernel: maieuticsai/f2m-stage-2-discrimination-cpu (id 149634718, CPU, enableInternet, timeout 7200) — COMPLETE. 29/29 checks PASS, 0 fails, ~18 min wall.

## Surgery vs 1E
scratch/kaggle-f2m-stage1E.py → scratch/kaggle-f2m-stage2.py: substrate/learn/infer/E0 identical; ADDS frozen-config hash-gate (literal baked, sha256 b364af86… asserted pre-contrast, fail-closed), pairwise tables per arm, Fisher arm contrasts with cavernous preregistered margins (M2−M1 ≥ +0.40; M3−M2 ≥ −0.10 non-inferiority; per-pair bar 0.80), clean-abstain/forced descriptive, familiar-collapse HALT (switch recall ≤ 1/3 on both raw arms → halt Stage-3).

## Measured (descriptive, pilot-scale 15/class — quantifies, proves nothing)
- Fam acc: M1 17/45 = 0.3778; M2 21/45 = 0.4667; M3 26/45 = 0.5778.
- Contrasts: M2−M1 d = +0.0889, Fisher p = 0.5223, margin +0.40 NOT met → no M2>M1 discrimination language. M3−M2 d = +0.1111, p = 0.3988, non-inferiority margin −0.10 met (weak; needs Stage-3 novel confirm before any claim).
- Pairs (acc [Wilson CI]): M1 sw-vs-bl 0.30 [.17,.48], sw-vs-st 0.27 [.14,.44], bl-vs-st 0.57 [.39,.73]; M2 0.60 [.42,.75], 0.53 [.36,.70], 0.27 [.14,.44]; M3 0.70 [.52,.83], 0.63 [.46,.78], 0.40 [.25,.58]. Per-pair 0.80 bar met nowhere — no pair-discrimination claim anywhere.
- Switch recall: M1 0.0000 (dense-bright blind to switch — expected channel effect), M2 0.8667, M3 0.9333 → no familiar collapse, halt_stage3 = false. Stage-3 NOT halted by this gate (still needs its own prereg version + order per s11).
- Clean: abstain 0/15 all arms, CI (0, 0.2039); forced dists filed (M1 {stale:5, switch:4, blip:6}; M2 {switch:4, stale:11}; M3 {switch:4, stale:10, blip:1}) — D1-family overconfidence check input.
- Files: f2m-stage2-results.json (24,343 B: checks + S2 tables + contrasts + halt flag).

## Verdict
RUN PASS = E0 green + 3 tables filed with CIs. Zero discrimination claims (margins unmet or novel-confirm pending). Memorization rival stands contained via the Stage-3 novel gate, not resolved here.
