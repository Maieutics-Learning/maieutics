# S-install v2.0 fire request — FIRED g50 (2026-12-08 new user order "continue with the new stuff")

Order: user new order + prereg v2.0 LICENSED-as-patched (pre-review) + sinstall-v2-battery
CONFIRM-as-filed. Covers up-to-3 gate-sibling CPU fires (pool open); g50 reproduce-gates
the wave (VOID rule), g10+g05 fire on REPRODUCED.
Lane: CPU, enableInternet (repo lane), timeout 7200, title-only, fresh slugs
big-monty-sinstall-v2-g50-cpu (v1, _SPARSE_GATE=0.50), then -g10-cpu / -g05-cpu
(1-line const siblings of the same verified file).

## Build (surgery on src/tools/kernels/kaggle-sinstall-v11.py, ADDITIVE only)
- New kernel `src/tools/kernels/kaggle-sinstall-v2.py` (133080B, parens 1849/1849
  balanced): gate global `_SPARSE_GATE` (1 code literal replaced; comment literal kept) +
  appended v2 block (orig-sine reproduce es3370 + no-wrap linear-ramp calibration
  es3380 seed 20261238 + disjoint fail-closed + 2 _ct_run trains + dots/roster/resub +
  gate-conditional verdict + checkpoint), wrapped in dataset guard + exception→check.
  Full v11 pipeline kept (every battery re-gates per fire; price of the fix filed).
- Diagnostics pre-filed: m0-relative gate math (sine threshold ~64 vs steps ≤36;
  rampflat threshold ~8 → noise-driven install expected at ALL gates, filed as
  calibration context, not a verdict input).

## Executor lines
- submit(title big-monty-sinstall-v2-g50-cpu, CPU, enableInternet, timeout 7200)
- poll to COMPLETE → slim results + note → post-review + probe → countersign →
  (on REPRODUCED) fire g10+g05 in parallel → close each the same way → push on order.
- Pool spend: +1 now (total 6 submissions), +2 gated.

## Fired 2026-12-08
- Submitted title-only big-monty-sinstall-v2-g50-cpu (kernelId 150316262, v1, CPU, enableInternet, timeout 7200). Ref /code/maieuticsai/big-monty-sinstall-v2-g50-cpu. Kernel src/tools/kernels/kaggle-sinstall-v2.py (133080B, _SPARSE_GATE=0.50). NEXT: poll to COMPLETE -> slim results + note -> post-review + probe -> countersign -> (on REPRODUCED) fire g10+g05.
- g50 CLOSED 2026-12-08: COMPLETE, 93 checks, 3 known fails (2 P0 cosmetics + sres_B1). V2-REPRODUCED (U 0x24, sine-orig wraps+roster, rampflat installs 123-237 roster TRUE overlap=0, resub [0,12]x3, e0hold+p0core). Post-review DISSENT adjudicated REJECTED-with-reason (CONFIRM; sine_orig SUPPOSED non-zero; overlap=0 is passing guard). Probe 10/10 PASS. Condition met -> fix arms fired.
- Fix arms FIRED 2026-12-08 (REPRODUCED condition met): big-monty-sinstall-v2-g10-cpu (_SPARSE_GATE=0.10, src/tools/kernels/kaggle-sinstall-v2-g10.py 133097B, parens 0) + big-monty-sinstall-v2-g05-cpu (_SPARSE_GATE=0.05, kaggle-sinstall-v2-g05.py 133097B, parens 0). Both title-only CPU enableInternet timeout 7200, both RUNNING on first poll. Pool total: 8 submissions. NEXT: poll both to COMPLETE -> close each (results+note+post-review+probe+countersign) -> push pile on order+PAT.
- INFRA: first g10/g05 pair ran ~115 min then CANCEL_ACKNOWLEDGED (session-timeout-shaped; mid-pipeline at e5 stage per salvaged logs; no results.json). Re-submit to same slugs REJECTED (SaveKernel d.error object — platform refuses new versions onto cancelled runs). Retried under FRESH slugs per standing precedent (v11-ERROR -> v12-fresh-title): big-monty-sinstall-v2-g10b-cpu (150352549, v1) + big-monty-sinstall-v2-g05b-cpu (150352558, v1), same verified sources, same params. Pool total: 10 submissions (incl. one junk probe kernel temp-probe-do-not-run 150352517 created during submit-diagnosis — owned, harmless, do not reuse).
- NEXT: poll g10b+g05b to COMPLETE -> close each -> push pile on order+PAT.
- INFRA 2: b-pair ALSO ran ~2h then CANCEL_ACKNOWLEDGED, dying at the same e5 stage (~544s/594s log-time = ~10 min execution). Pattern: concurrent pairs queue ~110 min (g50 alone ran almost immediately, done in ~55 min); the 7200s session timeout counts from submit and fires mid-run. Fix: SEQUENTIAL singles. g05b re-fire HELD until g10c closes.
- SEQUENTIAL: big-monty-sinstall-v2-g10c-cpu (150368523, v1, same verified gate-0.10 source) fired ALONE 2026-12-08. Pool total: 11 submissions. NEXT: poll g10c to COMPLETE -> close -> fire g05c alone -> close -> push pile on order+PAT.
- INFRA 3: g10c ALSO CANCEL_ACKNOWLEDGED (~130 min, zero execution output — pure queue starvation; 7200s timeout counts from submit). Trivial probe kernel COMPLETED in-queue, so short jobs schedule but heavy ~55-min pipelines cannot fit while queued. Queue too long for heavy jobs right now.
- SEQUENTIAL retry: big-monty-sinstall-v2-g10d-cpu (150387056, v1, same verified gate-0.10 source) fired ALONE 2026-12-08. Pool total: 12 submissions (+1 junk probe). NEXT: poll g10d — needs execution start (logs) within ~15 min or queue still blocked; on COMPLETE close -> fire g05d alone -> close -> push pile on order+PAT.
- INFRA 4 (terminal pattern x4): g10d ALSO CANCEL_ACKNOWLEDGED at ~2h with ZERO execution output (500 files = repo clone only). Confirmed across g10/g05 pair, b-pair, g10c, g10d: heavy ~55-min pipelines cannot get an execution slot right now; 7200s-from-submit timeout kills them queued. Short jobs still schedule (probe COMPLETED). BLOCKED on platform queue, not on science/license. Verified sibling sources stand ready (kaggle-sinstall-v2-g10.py / -g05.py). RESUME: when queue drains, fire ONE single (fresh slug; cancelled slugs reject new versions) with timeout 7200, poll to COMPLETE, close per fire-request, then g05d alone, then push pile on order+PAT. Pool total: 13 submissions.
