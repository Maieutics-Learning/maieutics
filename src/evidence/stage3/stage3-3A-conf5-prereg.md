# Stage 3A v5 CONF5 prereg (2026-12-29) — gate values carried unchanged from calib5

Parent: stage3-3A-v5-prereg.md (sha256
4db3b61f45d348fce9b521ba5221d32c3a5e377ef5e89b21217bc60cf02076ce),
calib5 prereg (sha256
9f8b5e3a7ab4cd9719dcc0bceec151191442170a3ad961128549e5a00bbeb278).
Calib5: fired x2 bit-identical PASS all gates, ledger
98f32fa63ed7bb71c8e0f9f8dd5017ff4776de9fb0a66d72185ff4423b9d2ebd
(canonical 16c5e3c6), closeout stage3-3A-calib5-closeout.md. No compute
has run on conf5 seeds.

## Crash fix inherited (disclosed, not a bar change)

The v5 countersigned scan driver (84e25385...) crashed pre-ledger on
seed 116032 (room 40 isolated in adj2 -> continuePolicy next undefined).
Patched driver 907eb46e... added stay-put `next = cur` when the current
room has no doors in adj2; calib5 driver 7fc92472... inherited that fix
and fired calib5 cleanly with no defects. Conf5 driver MUST inherit the
same fixed line and header disclosure. This is a crash remedy for an
unspecified case, not a spec/bar change. Calib5 closeout also disclosed
a 1e9-scale float-rounding precision note in the predeclared DP perm
(stored 3.05e-7 vs exact-rational recompute 3.50e-7; both far below
the .01 bar); the driver is unchanged and the bar is unmoved.

## Identical process

Same pipeline as calib5/scan5/v4/v3/v2/v1: GM0 068a7f88; wfB salt12 +
B13; step-24 rewiring (3 intra-A + 3 inter A/B removed and the same
added); FULL timed evidence full walk; FROZEN steps0-24; RESET
trace[24..]; NONE nb; rig rand arm; probes all 12 rewired doors +
unchanged doors; exact DP perm; identity 120/120 + GM0 asserts; x2
bit-identical. Conf5 driver diffs allowed (enumerated in its header):
seeds/scope/mode, verdict CONF5-PASS/FAIL. Gates themselves are the
calib5 values carried unchanged. Nothing else changes.

## Bars (calib5 values carried, frozen here)

PASS requires ALL:
- Pooled FULL-FROZEN changed gap >= +100 correct probes (of 480)
  (fixed numeric carried from parent v5 prereg via calib5; scan5 +101
  and calib5 +122 set no new bar)
- Sign v4: exact one-sided sign p(W; n') <= alpha =
  4598479/2^40 = 4.182292e-6 AND W >= 28, ties |diff|<=1e-12 excluded
  from n' (required-wins table in v4 prereg:
  28,28,28,28,29,30,30,31,32,32,33,34,34 for n'=28..40)
- Exact DP perm (one-sided) p < .01
- Retention FULL >= FROZEN - 0.05
- Rig: pooled nb+B13 > rand+B13; rig fail VOIDs block, bars unmoved

## Seeds and chain

Conf5 seeds 118001-118040 UNSCORED (verified absent from all eleven
spent ledgers), run x2 bit-identical.
PASS -> 3A5 verdict ESTABLISHED at claim grade (scoped to this frozen
substrate and the disclosed v5 history: v1 FAIL 878ad51a, v2 FAIL
663e63f7, v3 calib PASS 2fbdcea4 / conf FAIL 9a29aeb5, v4 FAIL
f4b6d92d all stand permanently; attempt history disclosed in every
record).
FAIL -> conf5 rests STOP, calib5 PASS stands at calib grade only,
bars unmoved, v5 chain ends there (no silent v6 without owner order +
new draft).
