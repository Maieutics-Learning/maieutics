# Stage 3C v1 sub-claim (i) CALIB battery adjudication (2027-01-01) — NO CALIB SEED SCORED

Battery R1 ran on the complete uncompressed (i) calib prereg draft before any calib seed was scored. Draft post-patch hash `8647541421150775dc3a2ffd40cb885095d1fabfe2df92695d97eaa75f6fcfcf` (8605 bytes / 8514 chars); pre-patch battery input paused after Groq pending driver-hash insertion. Calib driver sha256 `223e42805dc7251ffb016d936e1f4b112c8eb27998efd1a47abdb27f5be004f5` (80527 bytes / 80525 chars). **No calib seed >= 132001 has been scored.** Countersign naming both hashes and a separate fire order are still required. All frozen gate bars, controls, cutoffs, windows, and prior verdicts are unchanged; scan `a7fd565e` set no bar, and (ii)/(iii) v1 remain STOP.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`, maxTokens 16000, temp 0):** COMPLETE first attempt, 8260 chars, `NEEDS-FIXES`. Verbatim raw filed `stage3-3C-v1-i-calib-battery-raw-groq.txt`.
- **Gemini ladder (`gemini-3.5-flash`, `gemini-3.6-flash`, `gemini-flash-latest`, `gemma-4-26b-a4b-it`, 2 rounds, maxTokens 3500):** **WAIVED** — all 8 attempts returned high-demand, `timeout>60000ms`, or quota errors (no verdict received). Verbatim ladder errors filed `stage3-3C-v1-i-calib-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- **19 filed Stage 3 ledgers:** 760 rows, 760 unique seeds, min 105001, max spent **131040** (3C v1 scan `a7fd565e`); every ledger asserts identity 120/120 and GM0 `068a7f88`. Fresh calib `132001–132040` has zero overlap and is strictly above every spent seed.
- **Scan `a7fd565e` numbers verified from ledger:** `rateNovel 33/55 = 0.6000`, `rateFamiliar 0`, `flagGap +0.6000`, eligible 20, sign `W15/L0/T5`, exact binomial `32/2^20 = 3.0518e-5`, permutation BigInt `32/2^20`, sham `7/235`, rigGap `+0.57021`, auditor keep 6 / retire 33.
- **Frozen (i) gate values unchanged from v1 scan:** `SURPRISE_CUT=1`, `DETECT_STEP=48`, direct dynamic binomial `p<=0.01` and `W>=8` (sign-v4 alpha applies only to (ii)/(iii)), permutation `<.01`, `flagGap>=+0.20`, `eligibleSeeds>=10`, `rigGap>=+0.20`, ×2 bit-identical.

## Findings and accepted clarity patches (no rule/bar/seed change)

Accepted (wording/section clarity only, matching driver verbatim):

1. **Groq F5/F7/F10 ("calib sets no bar" vs conf license):** clarified that "sets no bar" means no gate value changes; a calib PASS licenses a conf draft at the **same frozen gate bars** on **new fresh seeds** `133001–133040` (×2), never a new bar set.
2. **Groq F6 ("scan PASS" vs "NO CALIB SEED SCORED"):** retitled "NO CALIB SEED SCORED" and stated scan seeds `131001–131040` are spent while calib `132001–132040` is unscored.
3. **Groq F3 (permutation description):** added explicit "enumerating all `2^n` sign assignments exactly, not Monte Carlo" to the frozen `exactPermP` DP clause.
4. **Groq F8/F9 and overstatement check:** "same frozen gate bars" and explicit scope (this one frozen GM0+novel-cluster family, 48-step wfB walk); no auto-inheritance into 3C (ii)/(iii), 3A/3B, or build stages B1–B5.

## Rejected (wrong premise or already specified)

- **Groq F2 / §3 ("32/2^20 inconsistent with a binomial on 15 trials"):** rejected — mathematically correct. For `W=15, n'=15`, the exact one-sided binomial tail is `C(15,15)/2^15 = 1/32768 = 32/2^20 = 3.0518e-5`; independently, all 15 eligible per-seed rate diffs are positive, so the exact sign-flip permutation p is also `1/2^15 = 32/2^20`. Numerical coincidence, not an error.
- **Groq F1 ("`m` never formally specified"):** rejected — Mechanism table and gate 1 both define `m = min(novelSupply, familiarSupply)` with `pickK(mulberry32(811000+seed), ..., m)` on entered trace indices 25..48.
- **Groq F3 ("specify number of permutations, e.g. 10000"):** rejected — the frozen `exactPermP` DP is exact over all `2^n` sign flips, not Monte Carlo; no bar/rule change.
- **Groq F4 ("rig-gap gate not mentioned earlier"):** rejected — gate 5 explicitly specifies `rigGap = rateNovel − shamRate >= +0.20`; no hidden gate.
- **Groq F7 ("remove repetitions"):** editorial only, no change needed beyond the single clarified sentence above.

No bar, rule, seed, or prior verdict changed. Groq independently confirmed bar identity, seed cleanliness, and ×2 replication.

## Driver state (parse + non-reserved smoke PASS, NOT FIRED on calib seeds)

`src/evidence/stage3/stage3-3C-v1-i-calib-driver.js`, sha256 `223e42805dc7251ffb016d936e1f4b112c8eb27998efd1a47abdb27f5be004f5`: derived from countersigned scan driver `377520ac…` with unchanged (i) logic; only seed block `132001–132040`, scope/mode/verdict strings (`3C-V1-I-CALIB-PASS` / `FAIL`) and (i)-only gates/verdict changed ((ii)/(iii) diagnostics frozen, no verdict/license). Parse PASS as async function body; in-memory smoke on **non-reserved seeds 1–3 only**, ×2 bit-identical, identity 120/120, GM0 `068a7f88`, canonical `22bd027f`, gate branch exercised to FAIL; zero reserved seeds scored.

## Chain from here

Countersign naming **draft `86475414…`** + **driver `223e4280…`** → separate fire order → calib ×1 (internally ×2 bit-identical) on `132001–132040`. A calib PASS licenses only a conf draft at the same frozen gate bars on `133001–133040` (×2).
