# Stage 3C v1 sub-claim (i) CONF battery adjudication (2027-01-01) — NO CONF SEED SCORED

Battery R1 ran on the complete uncompressed (i) conf prereg draft before any conf seed was scored. Draft post-patch hash `1554e6e00316725b437a47ded5c221bda81e69209c99d69fbada9d842f278bb6` (11004 bytes); pre-patch hash `828988d4…` (pre-patch driver `f8387d48…`, replaced by `d93ca2cd…` after comment-only cleanup, without touching any gate or logic). Conf driver sha256 `d93ca2cdea193990ef395dcd621e4eb5bd0ee3938d85108ec0d335b8c07c74fe` (80543 bytes). **No conf seed >= 133001 has been scored.** Countersign naming both hashes and a separate fire order are still required. All frozen gate bars, controls, cutoffs, windows, and prior verdicts are unchanged; scan `a7fd565e` and calib `a6e4a699` set no bar, and (ii)/(iii) v1 remain STOP.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`, maxTokens 16000, temp 0):** COMPLETE first attempt, 8828 chars, `NEEDS-FIXES`. Verbatim raw filed `stage3-3C-v1-i-conf-battery-raw-groq.txt`.
- **Gemini ladder (`gemini-3.5-flash`, `gemini-3.6-flash`, `gemini-flash-latest`, `gemma-4-26b-a4b-it`, 2 rounds, maxTokens 3500):** COMPLETE on `gemini-flash-latest` (5681 chars, `NEEDS-FIXES`) after 2 high-demand errors (`gemini-3.5-flash`, `gemini-3.6-flash`). Verbatim ladder errors + review filed `stage3-3C-v1-i-conf-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- **20 filed Stage 3 ledgers:** 800 rows, 800 unique seeds, min 105001, max spent **132040** (3C v1 (i) calib `a6e4a699`); every ledger's canonical hash recounted exact by djb2 `(h<<5)+h+c`, identity 120/120 and GM0 `068a7f88` throughout. Fresh conf `133001–133040` has zero overlap and is strictly above every spent seed.
- **Scan `a7fd565e` numbers verified from ledger:** `rateNovel 33/55 = 0.6000`, `rateFamiliar 0`, `flagGap +0.6000`, eligible 20, sign `W15/L0/T5`, `p_binomial 32/2^20 = 3.0518e-5`, `p_permutation 3.0518e-5` (BigInt `32/2^20`), `shamRate 7/235`, `rigGap +0.57021`, auditor keep 6 / retire 33.
- **Calib `a6e4a699` numbers verified from ledger:** `rateNovel 19/32 = 0.59375`, `rateFamiliar 3/32 = 0.09375`, `flagGap +0.5000`, eligible 12, sign `W10/L0/T2`, `p_binomial 1/1024 = 0.0009765625`, `p_permutation 0.0009765625` (BigInt `4/4096`), `shamRate 10/228 = 0.04386`, `rigGap +0.54989`, auditor keep 2 / retire 17.
- **Frozen (i) gate values unchanged from v1 scan and calib:** `SURPRISE_CUT=1`, `DETECT_STEP=48`, direct dynamic binomial `p<=0.01` and `W>=8` (sign-v4 alpha applies only to (ii)/(iii)), permutation `<.01`, `flagGap>=+0.20`, `eligibleSeeds>=10`, `rigGap>=+0.20`, ×2-internal bit-identical.

## Findings and accepted clarity patches (no rule/bar/seed change)

Accepted (wording/section clarity only, matching driver verbatim):

1. **Gemini F1 + Groq F4/F5 (permutation tie handling):** added that the exact `2^n` sign-flip space covers **all eligible seeds including zero-difference ties** (`d_i=0` contributes 0 to the statistic but is counted in the denominator, matching `exactPermP`), and that `n'=W+L` applies only to the binomial test.
2. **Gemini F3 (shamRate definition):** specified the identical seed's plain 48-room GM0 walk with the same `wfB` salt 12, `SURPRISE_CUT=1` detector and step-24 split; `shamRate` pooled over all unique rooms first entered at/after step 25 in that sham walk (no `pickK` matching).
3. **Groq F1/F11 ("frozen bars"/"bar"):** defined a bar as any numeric threshold or rule determining pass/fail, fixed before fresh seeds; "sets no bar" means no gate value changes, identical to scan and calib.
4. **Groq F9 + F2 (binomial vs sign-v4, bar identity):** explicitly repeated that conf gate values are identical to v1 scan and calib and that the dynamic binomial alpha .01 for (i) is not confused with the sign-v4 alpha for (ii)/(iii).
5. **Groq F8 ("×2-internal"):** clarified this names the within-run ×2 replication, not equality between the conf and calib drivers (which differ only in seed block and scope/mode/verdict strings).
6. **Groq F12 + Gemini F2 (scope/status):** clarified the calib PASS confirms calibration only and does not establish the claim; explicitly identified this as the confirmation stage after calibration concluded, scoped to this one frozen GM0+novel-cluster family and 48-step wfB walk.
7. **Groq F10 (p labels):** labelled `p_binomial` and `p_permutation` in the scan and calib result lines.
8. **Groq F14/F15 (seed evidence + countersign procedure):** added Leg 1's 20-ledger/800-seed exact recount and a concise countersign procedure.

## Rejected (wrong premise or would change frozen rules)

- **Groq F3 ("split W subset independent of binomial / two-stage test"):** rejected — changes the frozen gate 3 rule and imposes double-jeopardy on a predeclared sign test.
- **Groq F6/Gemini F2 ("conf vs calib labeling implies calib-grade reporting"):** the draft already declares conf scope, claim-grade requirement and no conf seed scored; no logic change needed beyond the wording clarification above.
- **Groq F7 ("claim grade implies generalization"):** rejected as premise — the draft explicitly scopes the claim to this one frozen family and disclaims (ii)/(iii), 3A/3B and build stages.
- Any bar change, extra gate (e.g. `shamRate>0`), Monte Carlo permutation substitution, or seed move: rejected; no bar, rule, seed, or prior verdict changed.

## Driver state (parse + non-reserved smoke PASS, NOT FIRED on conf seeds)

`src/evidence/stage3/stage3-3C-v1-i-conf-driver.js`, sha256 `d93ca2cdea193990ef395dcd621e4eb5bd0ee3938d85108ec0d335b8c07c74fe` (80543 bytes): derived from countersigned calib driver `223e4280…` with unchanged (i) logic; only seed block `132001–132040` → `133001–133040`, scope/mode/verdict strings (`3C-V1-I-CONF-PASS` / `3C-V1-I-CONF-FAIL`) and header/comment scope labels changed ((ii)/(iii) diagnostics frozen, no verdict/license). Parse PASS as async function body; in-memory smoke on **non-reserved seeds 1–3 only**, ×2 bit-identical, identity 120/120, GM0 `068a7f88`, canonical `ee5cadc2`, (i) gate branch exercised to FAIL; zero reserved seeds scored.

## Chain from here

Countersign naming **draft `1554e6e0…`** + **driver `d93ca2cd…`** → separate fire order → conf ×1 fire with internal ×2 bit-identical assert on `133001–133040`. Only a conf PASS ×2 establishes sub-claim (i) detection at claim grade, scoped; (ii)/(iii) v1 rest STOP.
