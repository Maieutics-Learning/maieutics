# Stage 3C v1 SCAN battery adjudication (2027-01-01) — NO COMPUTE ON FRESH SEEDS

Battery R1 ran on the complete uncompressed 3C v1 scan prereg draft before any fresh seed was scored. Draft post-patch hash `7ec8c98f7c2336ddee2b9896ecd81e0bb2cf2cab808306c5b64aae20b56e59c7` (14794 bytes / 14671 chars); pre-patch battery input hash `bc65e408e24edf1be3b822510f52e03a3a7a92a2e4dabd09977be4663c90a868` (13316 bytes / 13201 chars). Scan driver sha256 `377520acac8fa8de1fee535ba81e1a2b99564bd9c6fdcd154b80614e86ba2cd0` (81020 bytes / 81018 chars) is **unchanged** by the accepted wording patches: every clarified rule already matches the driver verbatim. **No 3C fresh seed >= 131001 has been scored.** Countersign naming the draft + driver hashes and then a separate fire order are still required. All frozen bars, gates, cuts, windows, controls, and prior verdicts are unchanged.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`, temperature 0):** COMPLETE. First attempt (maxTokens 8000, prompt 14589 chars) truncated mid-restatement at 4072 chars (verbatim raw kept in scratch); retry at maxTokens 16000 with explicit no-tables constraint (prompt 14528 chars) completed 8879 chars, `NEEDS-FIXES` (12 findings + detector/pricing/scope assessment). Verbatim final raw filed `stage3-3C-v1-battery-raw-groq.txt`.
- **Gemini ladder (maxTokens 3500, prompt 14589 chars):** COMPLETE on `gemini-3.5-flash` (7858 chars, `NEEDS-FIXES`, 3 minimum fixes plus detector/gaming/pricing/scope assessment). `gemma-4-26b-a4b-it` and `gemini-3.6-flash` returned short high-demand/error strings (95 and 94 chars) before the ladder advanced. Verbatim raw filed `stage3-3C-v1-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- **18 filed Stage 3 ledgers:** 720 rows, 720 unique seeds, min `105001`, max spent **`130040`** (`stage3-3B-v4-conf-ledger.json`); every ledger asserts `identityMatched=120` and `adjHash=068a7f88`. Fresh scan block `131001–131040` has zero overlap with every filed seed and is strictly above every spent seed (including earlier unscored reserved blocks ≤107140 and earlier 3C reservations 105101/106101/107101).
- **Sign-v4 alpha:** `sum_{k=34}^{40} C(40,k) = 4598479`, `4598479/2^40 = 4.182292286714073e-6`; required wins for `n'=28..40` recomputed exactly as `28,28,28,28,29,30,30,31,32,32,33,34,34`.
- **Frozen constants verified in driver:** GM0 adjHash `068a7f88`; `SURPRISE_CUT=1`, `DETECT_STEP=48`, `WINDOW_START=40`, `WINDOW_MOVES=8`, `INTERVENTION_STEP=24`, `N3=64`, `EM_LAM=10`, `EM_R=8`, `K_CHOICES=[3,4,5]`, `multiStarts=4`; 24 post-novel probes/seed = 960/block; 40×8 = 320 exploration-shift moves/block.
- Both rival legs independently confirmed the sign-v4 alpha, fresh-seed cleanliness, and that the disclosed 4/4 spent FAIL on sub-claim (iii) was not tuned away.

## Findings and accepted clarity patches (no rule/bar/seed change)

Accepted (definitional/wording only, verified against the driver before patching the draft):

1. **Groq F1 / Gemini F1 — `W` definition and sign-v4 scope:** defined `W/L/T` as counts of seeds with strictly positive / strictly negative / zero (within `1e-12`) per-seed difference, `n'=W+L`; explicitly scoped the fixed sign-v4 alpha/n' lookup table to (ii)/(iii) and the direct dynamic binomial `p<=0.01, W>=8` test to (i) at `n'>=10` (driver lines 1444–1452 vs 1425–1435).
2. **Groq F2 — matched entered rooms:** specified "trace indices 25..48" and matching by `m=min(novelSupply,familiarSupply)` via `pickK(mulberry32(811000+seed), ..., m)` (driver lines 1349–1355).
3. **Groq F3 — EM/BIC specificity:** anchored to frozen driver identifiers `v3SoftSbmEM` / `v4SelectBIC`, BIC-on-observed-door-LL and ascending-K / start-order tie-break (no parameter change).
4. **Groq F7 / Gemini F2 — pooling and tie-breaking:** 960 = sum of 24 binary probe corrections/seed over 40 seeds; (iii)'s target rule specified as smallest observed-graph BFS distance from the current room to any nominated frontier room, tie-break by frozen `disc` order, fallback to frozen wfB if none reachable (driver lines 1241–1249).
5. **Groq F9 / F10 — DP and spent-K wording:** explicit `exactPermP` one-sided sign-flip DP statistic, `round(diff*1e9)` scaling, all `2^n` sign assignments by DP, BigInt corroboration at closeout; "BIC K=4 on 39/38/38/40" clarified as per 40-seed spent block.
6. **Groq F11 / F12 and Gemini F3 — no-bar-move, scope, auditor telemetry:** "no bar changed after any fire" scoped to this version's chain, with any later version requiring a new countersigned draft and fresh seeds; max spent named explicitly as `130040`; `(iii)` intro wording aligned with the downgraded "unprompted exploration shift" label; auditor keep/retire labeled non-evaluative diagnostic telemetry only (matches driver lines 1295–1313, 1492–1502).

## Rejected (would move a frozen bar/rule or rests on a wrong premise)

- **Groq F5 / §3 (`shamRate > 0` required):** rejected as a new post-hoc gate not present in the frozen driver (gate 1 checks only `rigGap >= +0.20`). Both `shamFlag` and `shamRate` are filed transparently per seed and block; a zero shamRate with a positive novel rate is legitimate evidence and not a hidden loophole. Adding the condition now would move a bar after spent pricing.
- **Groq F6 (remove "redundant" permutation test):** rejected — both exact sign-v4 and exact sign-flip permutation tests are frozen inherited gates; no gate removal post-hoc.
- **Groq F8 / §2 (change the frozen wfB baseline or lower the +48 gate for (iii)):** rejected explicitly as a bar/control move in response to the disclosed 4/4 spent FAIL. The predeclared risk stands; if fresh seeds reproduce the null, 3C v1 (iii) rests STOP with every bar unmoved.
- **Gemini "if eligible seeds n'<10, void as driver execution failure":** rejected — frozen gate 1 already specifies `eligibleSeeds >= 10` as a sub-claim FAIL condition (transparent report, bars unmoved), not an execution crash.
- **Gemini "sort nominated target rooms by disc first":** rejected as not matching the driver; the accepted precision above states the actual frozen rule (BFS min distance from current room to any nominated target, immediate-neighbor `disc` tie-break).
- **Gemini "mandate immutable telemetry block" / Groq "clarify fresh seeds max spent":** no code or rule change needed; max spent was already stated as 130040 and keep/retire is filed inside the bit-identical ledger.

Both rivals independently judged the v0.2→v1 detector substitution honestly disclosed before any fresh seed was scored, and confirmed that spent-block pricing did not move any bar, cutoff, window, or control. No bar, rule, seed, or prior verdict changed.

## Driver state (parse + non-reserved smoke PASS, NOT FIRED on reserved seeds)

`src/evidence/stage3/stage3-3C-v1-scan-driver.js`, sha256 `377520acac8fa8de1fee535ba81e1a2b99564bd9c6fdcd154b80614e86ba2cd0`: frozen 3B v4 conf prefix (identity 120/120, GM0 `068a7f88`) plus 3C v1 additions; parse PASS as async function body; in-memory smoke on **non-reserved diagnostic seeds 1–3 only**, ×2 bit-identical, canonical `dfbe4a76`, zero reserved seeds scored, all gate branches exercised to FAIL.

## Chain from here

Countersign naming **draft `7ec8c98f7c2336ddee2b9896ecd81e0bb2cf2cab808306c5b64aae20b56e59c7`** + **driver `377520ac...`** → separate fire order → scan ×1 report-only on `131001–131040` (sets no bar; each sub-claim verdict stands alone). A scan PASS licenses only a calib draft at the same frozen bars (calib ×2 on `132001–132040`) then conf (×2 on `133001–133040`). Owner intent to generalize 3A and 3B remains queued **after** 3C.
