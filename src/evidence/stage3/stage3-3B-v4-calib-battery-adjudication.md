# Stage 3B v4 calib battery adjudication (2026-12-31) — NO COMPUTE ON RESERVED SEEDS

Battery R1 ran on the complete uncompressed v4 calib prereg draft
(`stage3-3B-v4-calib-prereg-DRAFT.md`, post-patch 7191 bytes; sha256
`2725ac6dba605deea0bdb6d48d685d7b524bfbb423701459957bf0d0a5a71e5a`).
**No seed >= 129001 has been scored.** Countersign naming this draft + its calib
driver hash, and then a separate fire order, are still required. Every gate bar
is unchanged from the v4 scan prereg; no bar moved.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`, maxTokens 16000, temp 0):** COMPLETE (12120
  chars, `NEEDS-FIXES` — 9 findings, several misreadings). Verbatim raw filed
  `stage3-3B-v4-calib-battery-raw-groq.txt`.
- **Gemini ladder:** COMPLETE on `gemini-3.5-flash` (6610 chars, `NEEDS-FIXES`);
  `gemma-4-26b-a4b-it` and `gemini-3.6-flash` timed out at 60s. Verbatim raw
  filed `stage3-3B-v4-calib-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- Probes: balanced 24-pair set/seed = 12 positive (3 intra × 4 clusters) +
  12 negative (2 cross × 6 cluster pairs) = 24; 24 × 40 = 960/block. Pooled +40
  of 960 = +1 correct probe/seed average.
- sign-v4 alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, W >= 28; conditional
  `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}` over decided seeds `n'=W+L` against
  that fixed alpha.
- All **16** filed Stage 3 scan/calib/conf ledgers parsed (640 rows, 640 unique
  seeds): min 105001, max spent **128040** (v4 scan `d726caa0`). Fresh calib
  129001–129040 and conf 130001–130040 are absent from every ledger, mutually
  disjoint, strictly above 128040, and above all earlier unscored reserved
  blocks (120001–121040, 123001–124040, 126001–127040).
- GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`; G1 64 rooms 4×16
  p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`.

## Findings and accepted clarity patches (no rule/bar/seed change)

Accepted (wording only, exactly matching the driver):
1. **Gemini F1 / Groq F4 — tie-breaks (accepted):** explicit deterministic
   tie-break order for equal BIC (smaller K in {3,4,5} wins, `bic < best.bic`)
   and equal observed-door LL (earlier start in S1..S4 wins, `ll > best.ll`).
   Already implemented verbatim in the v4 scan driver.
2. **Gemini F2 / Groq F2 — `nObs` and baseline definitions (accepted):**
   `nObs` = number of `v3ObsPairs` rows; `nb+B13` and `rand+B13` definitions
   spelled out in full (near-Bayes / random explorer + unchanged B13 K=3).
3. **Gemini F3 / Groq F4 — conditional sign-v4 (accepted clarity):** restated
   that `p = P(Binomial(n'=W+L, 0.5) >= W)` vs the fixed `4598479/2^40` alpha
   plus W >= 28, so ties do not dilute the gate.
4. **Groq F7 — bit-identical definition (accepted):** full ledger JSON
   including canonicalHash byte-for-byte identical across ×2 fires, with
   row-by-row equality asserted internally by the calib driver.
5. **Gemini overreach F1 / Groq F8 — wording (accepted):** "scan PASS" -> "met
   all frozen gate criteria" (report-only sets no bar); "FULL's final group
   map" -> "FULL's final partition estimate for probe evaluation".

Rejected (wrong premise, no change):
- **Groq F3 ("statistical impossibility of gate 1"):** misreads `W>=28` as the
  decision threshold. The gate uses the exact conditional binomial tail at
  `n'=W+L` against alpha `4.182e-6` plus a separate W>=28 floor; e.g. W35/L2
  (n'=37) gives p 5.12e-9, and the v4 scan met the gate on fresh seeds.
- **Groq F1 ("contradiction: builder told k=3"):** the named assumption under
  trial is the builder's starting k=3 hypothesis; FULL's BIC K selection is
  explicitly allowed to override it from observed data (scan chose K=4 on
  37/40 seeds). Not a contradiction, and no rule changes.
- **Groq F5 / F9 (permutation null and bar-moving):** the sign-flip null
  (random ±1 signs on the 40 paired seed differences) and the frozen-bar
  policy are already specified in the v4 scan prereg and inherited verbatim;
  added one explicit "gate evaluation never alters a bar" sentence for clarity.

No bar, rule, seed, or prior verdict changed. All accepted patches are
definitional/clarity only.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v4-calib-driver.js` derives from the countersigned
v4 scan driver (`77e0c066…`) with frozen GM0 prefix verbatim (identity 120/120,
GM0 `068a7f88`, G1 `16762d35`), unchanged FULL method, arms, probes and bars.
Minimal diffs: seeds 129001–129040, ×2 bit-identical execution with row-by-row
assert, gate verdict evaluation (`3B-V4-CALIB-PASS`/`3B-V4-CALIB-FAIL`),
scope/mode/diagnostics. Parse PASS constructed-only; in-memory smoke on
**non-reserved diagnostic seeds 1–3 only**, no ledger written, zero reserved
seeds scored. sha256 `1c31c5cfdc8f26eba0135d824a64e77119140a88137e92a9d60ce0b349ef1174`
(70935 bytes); smoke (seeds 1–3 only): identity 120/120, GM0 `068a7f88`,
G1 `16762d35`, K `{3:1, 4:2}`, `replication: x2-bit-identical`,
`verdict: 3B-V4-CALIB-FAIL` on the 3 non-reserved diagnostic seeds (gate
branch exercised; zero reserved seeds scored).
