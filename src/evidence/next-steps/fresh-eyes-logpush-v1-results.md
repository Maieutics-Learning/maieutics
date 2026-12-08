# Fresh-eyes pre-review singles — S-install + T3v2 + T4-redesign v1.0 (2026-12-08 logpush-continue)

Raw replies (verbatim, stateless root.generateText x3, sealed briefs, <=150w asked):

## S-install (i=0)
NEEDS-PATCH

1. **Variance Matching Fallacy**: $\pm 20\%$ tolerance on band $32..224$ is too coarse. If $R$ variance is high, $U\text{-matched}$ is effectively noise; you aren't controlling for the distribution, only the range.
2. **Sample Size Anomaly**: $R \ge 10$ vs $S \le 2$ is a statistical joke. You are comparing a stable baseline to a negligible sample. Power is nonexistent.
3. **Symmetry Failure**: $S$ (Still-Broken) results are $0/12$ or $1/12$. With $n=12$, this is not a "failure" signal; it is the expected null result of a small sample. You cannot distinguish "Install-Fixed" from "S-sample too small to trigger" using this roster.
4. **Confound**: Lack of a "Blank" control (zero-install) makes the $U\text{-old}$ baseline meaningless.

**Hardest Falsifier**: Swap $R$ and $S$ labels on a blinded dataset. If the "Fix" remains statistically significant at $n=12$, your probe is capturing noise/bias, not a mechanism.

## T3v2 (i=1)
1. **Verdict:** NEEDS-PATCH.

**Technical Critique:**
- **Confounds:** "Richer config space" without a controlled ablation is a noise generator. 
- **Invalid Inference:** $v1$ failure on `caged-fixed` (-0.051) and `caged-random` tie indicates the allocator is essentially a random walk. Claiming $v2$ will beat a $0.25$ CI threshold given $v1$ results is baseless extrapolation.
- **Control Failure:** "Tokens estimated" is a fatal flaw. A metered ledger is required for the "choice-vs-gain" split to be meaningful; otherwise, you are measuring hallucinations, not efficiency.
- **Numbers:** $v1$ `shuffled+0.089` is marginal; the delta is too small to justify the $v2$ complexity.

2. **Hardest Falsifier:** Run a "Permuted-History" arm against `caged-v2` using a strict token-capped budget (40K). If $v2$ fails to outperform shuffled-history by $>0.20$ with $p < 0.05$, the allocator is a placebo.

## T4-redesign (i=2)
1. **Verdict:** NEEDS-PATCH.
The "proof" of iterative planning is a failure; config entropy $\ge 2$ is a trivial threshold that doesn't correlate with planning depth or logic. Margin of $\le 0.03$ for C-mimic/Cperm is noise, rendering the demotion policy arbitrary. The $\delta=0.25$ hypothesis is mathematically dead: if the ceiling is $0.137$, the delta is unreachable regardless of the redesign. You are chasing a ghost in a system where the baseline is too easy ($0.876$) to provide a meaningful gradient for the T4 redesign.

2. **Hardest Falsifier:**
Ablate the "iterative-planning" config entropy. Run a fixed-length-token control against Cperm with a $\delta \le 0.05$ threshold. If the performance gap collapses, your "planning" is just stochastic token noise.

## Adjudication (mine, per point — ACCEPT/REJECT/PARTIAL)

### S-install
- REJECT variance-fallacy-as-blocker: band 32..224 linear-rescaled to match R per-window variance ±20% IS a distribution control (variance, not range); tolerance is install-qualification, not the claim. ADOPT as premise-hygiene: fire request must file measured per-window variance + dots + roster-n for all 5 arms (already required; make explicit that ±30% dots tolerance is checked against R, not assumed).
- REJECT power-joke: R>=10 AND S<=2 is the replication gate (asymmetry must replicate or VOID), not a mechanism contrast; power is filed via Newcombe CIs on every contrast (sres constraint carried). Reviewer misreads gate as effect test.
- REJECT symmetry-failure: n=12 CI widths ±0.24 filed openly; S<=2/12 is replication, not zero-proof vs 1/12 anchor (countersign constraint carried explicitly in prereg). No zero-proof claimed.
- REJECT blank-control-missing: WITHHELD arm (0/72 expected) IS the zero-install/readout control (same kernel). Reviewer missed artifact — premise-hygiene patch: name WITHHELD as blank control in Design.
- REJECT label-swap falsifier as specified: swapping R/S labels breaks the construction (ramp vs sine rules); the filed killer is U-matched install gate + future wrap re-run (new version). Falsifier misfires on construction.
Ruling: LICENSE-AS-PATCHED (2 hygiene clarifications, no design change).

### T3v2
- REJECT richer-space-is-noise: space widened to ≥8 configs precisely to break the v1 modal collapse ({1,0.5,T} 4/6); ablation is reported via choice-vs-gain split + per-config frequencies (filed). Noise priced in CIs.
- REJECT baseless-extrapolation: v2 does NOT claim v1 will beat δ; it claims v1 retired and v2 re-earns on a harder bed (fixed<=0.70 headroom>=0.30) with order-matters proof. Reviewer argues from v1 bed to v2 bed (stale).
- CONFIRM metered-ledger-mandatory: already mandatory in prereg (per-call metered, 40/80K, overrun=FAIL). No patch needed — reviewer converges with design. Filed as agreement.
- REJECT shuffled-marginal: shuffled-caged +0.089 CI [+0.067,+0.111] excludes 0 (v1 MEASURED) — not marginal; carried as must-NOT-beat arm in v2. Reviewer underweights filed CI.
- Falsifier (permuted-history token-capped vs caged-v2 >0.20 p<0.05): already an arm (shuffled-history must-not-beat + δ). ADOPT as reporting: fire request must file shuffled-vs-caged contrast with CI + p (already required; made explicit).
Ruling: LICENSE-AS-PATCHED (reporting explicitness only).

### T4-redesign
- REJECT entropy-trivial: threshold (≥2 distinct configs + probe-beats-modal) is a floor separating static-6× retrieval from variation, not a planning-depth measure; depth is priced in C−B/mimic/Cperm δ + transfer + repeats. ADOPT as spec: fire request must define entropy metric + thresholds numerically (owed detail, not design change).
- REJECT margin-arbitrary: demotion margin ≤0.03 is pre-registered triviality bound (v1 C−mimic +0.022 / C−Cperm +0.019 filed as trivial); not noise — noise is priced in CIs. Held.
- REJECT δ-dead: ceiling 0.137 is v1 MEASURED (B 0.863 on too-easy bed); redesign pilots fixed<=0.65 AND random≈base (headroom>=0.30) BEFORE any claim (pilot-gated, bed redesigns not δ). Reviewer argues from stale bed — premise-hygiene error, logged.
- CONFIRM length-control: fixed-length-token control already an arm (filed). Agreement, no patch.
Ruling: LICENSE-AS-PATCHED (fire-request numeric thresholds owed).

Overall: 3x LICENSE-AS-PATCHED (hygiene/reporting only, zero design changes). Patch preregs v1.0 -> v1.1, then battery/sandbox/Phase7, then fires.
