# P3 margin v3 note — VOID-builder (NameError, no science verdict) 2026-12-12

Kernel: big-monty-margin-v3-cpu (151435657 v1, CPU, 122771B). COMPLETE 82 checks:
78 PASS / 4 FAIL (p0_wilson + p0_newcombe_gap: vacuous fam 0/0, banked-pipeline known;
xf_split + xf_block: builder bugs, no science verdict).

Root cause (builder, mine): the P5 perm block writes `OUT['numbers']['v2_perm']` but never
binds the local `_v2_perm`; the scale rule + verdict then throw NameError. Two uses, zero
assignments (verified in-file). Battery missed it (excerpts didn't expose the missing
bind; structural checks don't execute code). Lesson: battery briefs must include the
verdict-block dataflow (every local the rule reads must show its assignment).

Filed measurements (real, descriptive only — verdict never assigned):
- v3_margin: same n=12 mean 0.0211 sd 0.0319; other n=12 mean 0.0259 sd 0.0116; paired
n=10 mean -0.0173 CI [-0.0276,-0.007]; mde80 0.0147. Paired CI excludes 0 on the NEGATIVE
side (other>margins same) — directionally against scale-up before any gate.
- v2_dotmatched: same 10/10 vs other 12/12, nc d=0.0 CI [-0.2775,+0.2425] → null.
- v2_perm: bins 9/11/4, perm_same_frac 0.5 → no topology-overlap demotion signal, but
moot without a positive margin.
- rel_B1/B2/B3/B4 all TRUE (battery held).
- xf_split FAIL: split table finds ramp_n 0/sine_n 0 (stale es ranges — same builder
family as v2c's xf_split deviation: remap 2020→4020 not carried). Descriptive only.

Verdict: VOID-builder. No SCALE-UP/SCALE-HOLD (never assigned). Fixed as v3b (one-line
`_v2_perm` bind + SCALE-UP text d>0 to match the FE_P3-patched rule), refired under the
same RUN-ALL-THREE order per builder-bug refire precedent (v2a→v2b). Results + note filed
as the measurement record; the estimation verdict belongs to v3b.
