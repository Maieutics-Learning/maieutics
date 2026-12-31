# Stage 3B v4 conf battery adjudication (2026-12-31) — NO COMPUTE ON RESERVED SEEDS

Battery R1 ran on the complete uncompressed v4 conf prereg draft
(`stage3-3B-v4-conf-prereg-DRAFT.md`, post-patch 8694 bytes; sha256
`5372ff1bd2e238ea559cb8c45f895b2a55146888e146767b2cf7770810cdbc0a`).
**No conf seed >= 130001 has been scored.** Countersign naming this draft + its
conf driver hash, and then a separate fire order, are still required. Every
gate bar is unchanged from the v4 scan/calib preregs; no bar moved.

## Battery legs

- **Leg 1 (this agent, exact reconstruction):** PASS (details below).
- **Groq (`openai/gpt-oss-20b`, maxTokens 16000, temp 0):** COMPLETE (11083
  chars, `NEEDS-FIXES`, 15 findings). Verbatim raw filed
  `stage3-3B-v4-conf-battery-raw-groq.txt`.
- **Gemini ladder:** COMPLETE on `gemini-flash-latest` (7817 chars,
  `NEEDS-FIXES`); `gemma-4-26b-a4b-it` high demand, `gemini-3.6-flash` and
  `gemini-3.5-flash` timed out at 60s. Verbatim raw filed
  `stage3-3B-v4-conf-battery-raw-gemini.txt`.

### Leg 1 exact reconstruction

- Probes: balanced 24-pair set/seed = 12 positive (3 intra × 4 clusters) +
  12 negative (2 cross × 6 cluster pairs) = 24; 24 × 40 = 960/block. Pooled +40
  of 960 = +1 correct probe/seed average.
- sign-v4 alpha numerator `sum_{k>=34} C(40,k) = 4598479`,
  `4598479/2^40 = 4.182292286714073e-6`, W >= 28; conditional
  `p = sum_{k=W}^{n'} C(n',k) 0.5^{n'}` over decided seeds `n'=W+L` against
  that fixed alpha.
- All **17** filed Stage 3 scan/calib/conf ledgers parsed (680 rows, 680 unique
  seeds): min 105001, max spent **129040** (v4 calib `2b9ceba4`). Conf
  130001–130040 is absent from every ledger, strictly above 129040, and above
  all earlier blocks (including v4 scan 128001–128040 spent and v4 calib
  129001–129040 spent).
- GM0 48 rooms 3×16 masterSeed 20261214 adjHash `068a7f88`; G1 64 rooms 4×16
  p_in .22 / p_out .022 masterSeed 20261215 adjHash `16762d35`.

## Findings and accepted clarity patches (no rule/bar/seed change)

Accepted (definitional/wording only, matching the driver verbatim):
1. **Gemini F1 / Groq probe correctness:** explicit scoring function
   `(same predicted group) === (same true cluster)` for each probe pair.
2. **Gemini F3 / Groq permutation metric:** explicit one-sided sign-flip DP
   statistic `sum_i s_i (FULL_i - Baseline_i)` with `s_i in {-1,+1}`.
3. **Gemini F4 BIC penalty:** explicit `p = K*(K+1)/2` parameterizes only the
   symmetric block matrix; mixture priors omitted from the penalty by design.
4. **Gemini F2 / Groq S1–S4:** anchored to frozen code identifiers
   (`smoothLabels`, `buildModelForK`, `v4ObsSpectralInit`, `v3NormalizeLabels`)
   in the countersigned v4 scan driver `77e0c066…`.
5. **Groq LL / nObs / W,L,T:** explicit observed-door log-likelihood formula
   and `v4SbmLL` reference; `v3ObsPairs` definition; W/L/T and fair-coin null
   on decided-seed signs for the sign-v4 gate; deterministic tie-break wording
   ("ascending K / S1..S4, strict `<` / `>` retains earlier on tie").
6. **Groq seed wording / x2 / bar-moving:** "No conf seed (130001–130040) has
   been scored"; same deterministic driver fired twice with no state carryover;
   explicit "CONF never alters a bar; any bar change voids the block".
7. **Gemini / Groq claim scope:** opening phrasing "this fresh graph G1" and
   "(scoped to this one frozen G1 family)" to match the established scope;
   explicit statement that the frozen wfB explorer cannot be altered by the
   agent and probes are walk-independent.

Rejected (wrong premise or would move frozen bars/rules):
- **Groq "statistical error in sign-v4 alpha":** the fair-coin null is over
  decided-seed signs (W vs L), not over individual probe correctness; alpha
  `4598479/2^40` is the fixed 40-trial tail inherited from 3A v4. No change.
- **Groq "unfair comparison" (nb+B13 uses own trace; FULL may pick K=4):** the
  trial is explicitly the joint explorer + builder system; the controls are
  fixed by predesign from v1 and inherited unchanged. Redesigning them now
  would move the bars/arms retroactively. Rejected.
- **Groq "rig margin >0 is too weak":** >0 is the frozen rig bar from v1; no
  bar move. Rejected.
- **Groq "agent could game the walk":** the explorer is deterministic per seed
  (wfB salt 12, stay-put fix) and the 24-pair probe set is fixed before and
  independent of the walk; no agent control over either. Rejected.

No bar, rule, seed, or prior verdict changed. All accepted patches are
definitional/clarity only.

## Driver build (parse + non-reserved smoke test, NOT FIRED)

`src/evidence/stage3/stage3-3B-v4-conf-driver.js` derives from the countersigned
v4 calib driver (`1c31c5cf…`) with frozen GM0 prefix verbatim (identity 120/120,
GM0 `068a7f88`, G1 `16762d35`), unchanged FULL method, arms, probes, ×2
bit-identical execution and bars. Minimal diffs: seeds 130001–130040,
scope/mode/verdict strings (`3B-V4-CONF-PASS`/`3B-V4-CONF-FAIL`). Parse PASS
constructed-only; in-memory smoke on **non-reserved diagnostic seeds 1–3 only**,
no ledger written, zero reserved seeds scored. Hash recorded in the driver
header and countersign record.
