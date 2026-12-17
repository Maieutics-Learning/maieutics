# Stage 1 v3.0 discovery wave closeout — VERDICT: VOID (literal, twin-via-b2-sign); substance: coverage PASS, discovery perm PASS, discovery sign FAIL 15/20

Ledger: `stage1-wave1-v3.json`; driver `stage1-driver-v3.0.js` (frozen);
countersign+fire: `stage1-v3-countersign.md`; battery:
`stage1-v3-battery-raw.md` + `stage1-v3-battery-adjudication.md`
(Gemini leg still owed, quota).
Two runs bit-identical (canonical hash `9a16bd5c`; walls 3028/3114ms;
filed ledger = run 2). Driver self-asserts passed before the wave:
adjHash `068a7f88`, full-graph spectral ARI 0.936809 (calibration
value), coverage means reproduce v1.2.4 exactly (arm-core parity).

## Gated bars at T* = 48 moves
- b1 coverage perm p = 9.5367431640625e-07 PASS; signs nav>nb 20/20,
  nav>rand 20/20 PASS.
- b2 discovery (ARI_all48) perm p = 0.00036525726318359375 PASS
  (obsMean diff 0.21810215; 383/1048576 flips >= observed).
- b2 sign discNavGtNb = 15/20 FAIL (bar >=16) — one seed short.
  (Sign-alone one-sided tail for 15/20 at n=20 is 21700/1048576 =
  0.0207; the perm bar passes by ~27x margin, the count bar does not.)
- b3 seed-7 rerun bit-identical (trace hashes + gated metrics) PASS.
- Rig: disc nb>rand signs 17/20 — PASS, no rig VOID.
- Twin: every mean/sign/perm bit-identical on G' (metric
  twin-invariant); twin VOID trips ONLY because twin must pass b2
  and its sign count is identically 15/20.
- Report-only (never gated, owner ruling 2026-12-16): disc
  nav-vs-rand perm p = 9.5367431640625e-07, signs 20/20.
- Means: cov nav .820833 / nb .609375 / rand .479167;
  ARI_all48 nav .590221 / nb .372119 / rand .209505;
  subsetARI (report) nav .77984 / nb .744495 / rand .574809.
- Literal verdict: VOID. Substance: discovery effect is real by the
  magnitude-weighted perm test; the conjunctive sign bar misses by
  one seed. Stage 1 is NOT PASS. No bar move, no reclassification.

## Losing seeds (report-only diagnosis; gate already decided above)
discNavGtNb losses at T*=48: seed 7 (diff -0.053394; subsetARI
.516934 vs nb .894569), seed 9 (-0.109705; .339161 vs .66279),
seed 10 (-0.066146; .544463 vs .808117), seed 17 (-0.083582;
.547962 vs .923548), seed 25 (-0.132948; .500886 vs 1).
Pattern: on losing seeds nb's narrower visited patch reconstructs
almost perfectly subset-wise (two-cluster patches are easier),
while nav's broader, scattered visited set partitions worse —
the ARI_all48 singleton penalty keeps nb's losses from being large,
but not from costing the sign count.

## Multi-horizon curve (report-only; gated horizon was frozen T*=48)
| Horizon | discARI nav/nb/rand | disc signs nav>nb | disc perm p |
|---|---|---|---|
| 12 | .059441/.041681/.029386 | 14/20 | 0.0066699981689453125 |
| 24 | .211013/.120353/.074017 | 19/20 | 0.00001811981201171875 |
| 48 (gated) | .590221/.372119/.209505 | 15/20 | 0.00036525726318359375 |
| 96 | .771205/.525258/.42521 | 18/20 | 0.000003814697265625 |
| 192 | .794471/.68954/.633125 | 16/20 | 0.00768280029296875 |
| 768 | .794471/.78566/.77796 | 3/20 | 0.125 |
Reading: discovery perm passes at every horizon 12-192 (report-only),
sign count passes at 24/96/192 but NOT at gated 48 — horizon choice
is load-bearing for the sign bar (unlike coverage in v1.2.4).
768 saturates (expected). Post-hoc horizon picking is prohibited;
any horizon change needs a new prereg with arm-independent
justification (ideally fresh seeds).

## Disposition
- Stage 1 claim: coverage PASS, discovery perm PASS, discovery sign
  FAIL by one seed; literal VOID (twin-via-b2-sign). NOT PASS;
  Stage 2/B1 remain gated. The 15/20 bar does NOT move to 15.
- Owner premise on record: success is believed achievable without
  changing the bar, i.e. a FAIL here indicts design choices.
  Candidate design suspects for a FUTURE named prereg (not licensed
  here, each needs arm-blind calibration first): detector input
  (traversed-edge weighted evidence vs induced-unweighted),
  fragmentation of nav's visited induced subgraph, horizon
  calibration rule. No same-spec retune of v3.
- Gemini battery leg remains owed (quota, 2026-12-17).
