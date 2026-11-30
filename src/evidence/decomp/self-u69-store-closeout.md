# U69-STORE closeout (2026-11-30) — verdict INCONCLUSIVE (floor), line continues

Track: U69-STORE architectural (second slow store + sparse routing).
Prereg: `self-u69-store-prereg-v1.2.md` v1.2 EXACT (v1.0 + v1.1 retained frozen; battery 6x R1 IMPLEMENTABLE + 6x D KILL adopted as v1.2 count rule + 3x re-close STANDS).
Cover: owner countersign on exact v1.2 (architectural track only; U64-PROCEED waived v1.2 EXACT only). NO PUSH.

## Run record
- Driver: `newai-selfu69-driver.js` (F = inSeq H48 trunk verbatim; S = 16x8 slots + fixed Addrs 16x8, BETA 0.25; dense = same F + 128 pad, read = mean; gate d = s*n per pick, per-step mean, trailing 100, warmup 20, mu+sigma; S Adam 5e-4 gated-only 1/step, trunk Adam 5e-3 every step; diet U64 rule-switch verbatim, armCodes {route:201, dense:202}; transfer base 84000+seed, outcome-two + adapt operators verbatim, pick-max s*n).
- W0 COMPLETE: capacity routed 8400 == dense 8400 (trunk 8272 + 128); twins bit-identical (s0/s1, memgrad + k); tie-break lowest-index PASS; gate dry-run 13/50 = 0.26 interior; transfer policy filed (20 novel rules + opHash); dry-run ~3920ms/train.
- W1 COMPLETE 40/40 trains (20 seeds x 2 arms, 800st, COMPLETE-gated, skip-if-exists resume): loss 2.1-2.2 -> 1.87-2.09 (modest fall, both arms); S-updates routed 261-357/800 (mean gate 0.38 interior), dense 800/800; overlap routed mean 0.7433 (filed, NOT <0.25 expected).
- W1-eval COMPLETE 40/40 (stationary two verbatim with biased carry): two 0.155-0.34 (chance 0.25), scr 0.385-0.52.
- Transfer COMPLETE 40/40 (novel-rule 84000+seed): transferTwo 0.165-0.335 (chance), transferAdapt 0.54-0.98 (both arms high).
- Verdict file `d-newai-self-u69-verdict.json`, `verdict` reads **INCONCLUSIVE**.

## Bars (quorum 15/20; architectural tier only)
- STORE-WORKS needs routed>=dense+0.03 on two AND transfer: two 8/20, transfer 7/20 → FAIL.
- Floor: max arm two <0.45 on 20/20 → INCONCLUSIVE (all twos 0.155-0.34, well below 0.45).
- PIN 20/20, RULE-IDENTITY 20/20, CONTROLS filed (meanGateRoute 0.38 interior, overlap filed 0.7433).
- ROUTING-DEAD not reached (floor blocks the comparison; means dTwo ~0.00, dTr ~-0.01, both within noise, but floor is the binding verdict per prereg).

## Reading
Base outcome-two never lifts off the floor under rule-switch diet for EITHER arm (0.17-0.34, chance 0.25). Pick policy DOES work (transferAdapt 0.54-0.98 both arms — hot-pick rate high on novel rules), but compose (two) does not. Routing shows no separation: cross-quarter read overlap 0.74 vs <0.25 expected (dense 1.0 by construction) — same slots reused across quarters, not routed by regime. Transfer adapt shows no edge (7/20) and two shows no edge (8/20). This is not a routing win, and not a clean routing-death either — the base compose task is too hard to test the interference story at H48/800st. Architectural tier only; no integrated-tier claims from v1.2 data (prereg prohibition).

## Follow-ups named (each needs own prereg + battery + countersign — NOT licensed)
- U69b (if pursued): easier base that lifts two above floor (e.g., shorter diet, longer train, or stationary pre-train) THEN test routing; or direct interference probe (quarter-conditioned read distributions with a base that composes). Needs new premise/proposal/battery/countersign.
- U65-U68, F2/F3, H1 v1.1 (awaiting countersign), F1-validation (c05/c26 Q3) all UNLICENSED / queued per governance.
- Next licensed under existing countersigns: NONE (F1 done, U69 done, H1 v1.1 needs countersign). New compute needs fresh exact-text countersign.
- UNPUSHED (U69: driver + wave0 + 40 trains + 40 evals + 40 transfers + verdict + this closeout). NO PUSH without order + PAT.
