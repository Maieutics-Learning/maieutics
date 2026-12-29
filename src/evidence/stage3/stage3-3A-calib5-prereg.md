# Stage 3A v5 CALIB5 prereg (2026-12-29) — fixed bars carried from v5 prereg

Parent: stage3-3A-v5-prereg.md (sha256
4db3b61f45d348fce9b521ba5221d32c3a5e377ef5e89b21217bc60cf02076ce,
3944 chars). Scan5: fired x1 report-only seeds 116001-116040 spent,
ledger stage3-3A-v5-scan-ledger.json sha256
e9685ff2f2f9a50a942b875431c6f34b7ddabf704a29a395f2bd38a178c1c3b3
(canonical e973d1ab), closeout stage3-3A-v5-scan-closeout.md. Scan5
pooled +101 sets NO bar (v5 pooled bar is fixed absolute). No compute
has run on calib5 seeds.

## Scan5 driver crash-fix inherited (disclosed, not a bar change)

The v5 countersigned scan driver (sha256 84e25385...) crashed on its
first fire attempt with no ledger or scores produced: seed 116032 left
room 40 isolated in the post-change graph (its only pre-change door to
44 was removed and no door was added), so the walker had no move and
continuePolicy left `next` undefined. Fix: when the current room has no
doors in adj2, the walker stays in place that step (next=cur), keeping
the 48-step walk and step indexing intact. Patched scan driver sha256
907eb46e5599d14c989b013dae0b69855a0e5e9759fd054e7279a6b569574638
(42395 chars) fired scan5 cleanly; seed 116032 scored a tie under the
fix. The calib5 driver MUST inherit this fix (and conf5 later too).
This is a crash remedy for an unspecified case, not a spec/bar change;
recorded here and in the scan5 closeout so any reader can judge it.

## Identical process

Same pipeline as scan5/v4/v3/v2/v1: GM0 068a7f88; wfB salt12 + B13;
step-24 rewiring (3 intra-A + 3 inter A/B removed and the same added);
FULL timed evidence over full walk; FROZEN steps 0-24; RESET
trace[24..]; NONE nb; rig rand arm; probes all 12 rewired doors +
unchanged doors; exact DP perm; identity 120/120 + GM0 asserts; x2
bit-identical. Calib5 driver diffs allowed (enumerated in its header):
seeds/scope/mode, signV4 promoted from diagnostic to GATE, pooled/perm/
retention/rig gates, verdict CALIB5-PASS/FAIL, and the inherited crash
fix. Nothing else changes.

## Bars (FIXED by v5 prereg — carried unchanged, scan5 +101 sets no bar)

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +100 correct probes (of 480)
- Sign v4: exact one-sided sign p(W; n') <= alpha =
  4598479/2^40 = 4.182292e-6 AND W >= 28, ties |diff|<=1e-12 excluded
  from n' (required-wins table in v4 prereg:
  28,28,28,28,29,30,30,31,32,32,33,34,34 for n'=28..40)
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

Basis for the fixed +100 and honest disclosure are in the parent v5
prereg (all nine then-spent blocks passed the v5 bar; v5 was designed
with history visible and is judged only on fresh seeds; prior verdicts
STAND). With scan5 spent, all ten spent blocks pass v5 pooled >=100 and
v4 sign; none of them is used to set or move a bar.

## Seeds and chain

Calib5 seeds 117001-117040 UNSCORED (verified absent from all ten spent
ledgers), run x2 bit-identical.
PASS -> conf5 draft (same values: pooled numeric 100 carried, sign v4
formula unchanged, crash fix inherited) seeds 118001-118040 -> battery
-> driver -> countersign -> fire x2 = 3A5 verdict.
FAIL -> calib5 rests STOP, bars unmoved, no conf5, no silent v6
without new owner order + new draft.
Prior verdicts STAND: v1 calib FAIL (878ad51a), v2 calib2 FAIL floor
(663e63f7), v3 calib3 PASS calib-grade only (2fbdcea4), v3 conf3 FAIL
sign (9a29aeb5), v4 calib4 FAIL pooled (f4b6d92d).
