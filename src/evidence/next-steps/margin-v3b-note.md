# P3 margin v3b note — MARGIN SCALE-HOLD (estimation filed, honest null) 2026-12-12

Kernel: big-monty-margin-v3b-cpu (151451044 v1, CPU, 123036B; v3 + `_v2_perm`
bind + SCALE-UP text d>0). COMPLETE 82 checks: 79 PASS / 3 FAIL (p0_wilson +
p0_newcombe_gap: vacuous fam 0/0, banked-pipeline known; xf_split: stale es ranges,
descriptive split table only — same builder family as v2c, owned).

## Numbers (src/evidence/next-steps/margin-v3b-results.json 131340B)

- Battery B1/B2/B3/B4 all TRUE. Twin/dedup/disjoint PASS. v2_dotmatched same 10/10 vs
other 12/12, nc d=0.0 CI [-0.2775,+0.2425] → null. v2_perm bins 9/11/4,
perm_same_frac 0.5 → no topology-overlap demotion.
- v3_margin: same n=12 mean 0.0211 sd 0.0319; other n=12 mean 0.0259 sd 0.0116; paired
n=10 mean -0.0173 CI [-0.0276,-0.007]; mde80 0.0147, bar 0.10.
- Verdict: MARGIN SCALE-HOLD. Scale rule needs paired lo>0 (got -0.0276: negative side,
other margins exceed same) AND MDE<=|mean| AND dot-matched d>0 (got exactly 0.0) AND
perm<=0.75. Two independent fails (direction + rank-diff) → HOLD, stay at pilot / park.
The paired CI excludes 0 — a clean null with teeth (tight around a small negative gap),
filed as estimate per v1.2 (no verdict theater).

## Reading

Continuous-margin readout at banked scale: no same-vs-other margin separation (means
0.021 vs 0.026, paired gap negative), dot-matched null, perm clean. The v1.3
confirmatory (paired CI excludes 0 positive + dot-matched + perm) is NOT licensed by
this run — and the negative-side exclusion actively discourages it at this resolution.
P3 CLOSED as SCALE-HOLD (estimation pilot). No relation verdict at any threshold (none
gated, none claimed). Nursery parked.
