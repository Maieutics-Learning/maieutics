# Stage 3A v2 battery adjudication (2026-12-24)

Draft battered: stage3-3A-v2-prereg.md (tie handling predeclared pre-compute;
fresh seeds 108001/109001/110001). Legs:
- Leg1 (root reconstruction): exact binomial recomputation of the sign table
  (36->31 p=6.46e-6; 37->32 p=3.71e-6; 38->33 p=2.13e-6; 39->34 p=1.21e-6;
  40->34 p=4.18e-6 — hand-verified via C(40,6) sum 4598679/2^40); v1 calib
  ledger recount W32/L4/T4, under v2 rule bar 31, p(>=32|36)=9.7e-7; seeds
  108001+ absent from every stage3 ledger. All draft numbers reproduced.
- Leg2 Groq (gpt-oss-20b, raw stage3-3A-v2-battery-raw-groq.json): VERDICT
  REJECT, F1/F3/F5/F6 MAJOR, F2/F4/F7/F8 MINOR.
- Leg3 Gemini pool (raw stage3-3A-v2-battery-raw-gemini.json): VERDICT
  FAITHFUL on gemini-3.6-flash (probe-verified all-model check: gemma
  high-demand this round, 3.6-flash answered). F1 LOW (p asymmetry across
  n' rows), F2/F3 INFORMATIONAL clearances.

## Rulings on Groq kernels

- F1 post-hoc weakening (31/40 possible vs 34/40): ACCEPT arithmetic, REJECT
  defect framing. The required win FRACTION among decided seeds is the same
  0.85 at every row; total wins needed falls only when ties (exact-equal
  probe counts) replace decisions. Strength by exact p: worst row 6.46e-6
  vs v1 bar row 4.18e-6 — same order, predeclared before compute, owner-
  ordered design choice stated in the draft. Gemini F1 independently rates
  this LOW with alpha<1e-5 preserved.
- F2 fresh seeds don't cure: REJECT. Fresh unscored seeds + preserved v1
  FAIL verdict are exactly the legitimate amendment mechanism (Gemini F3
  concurs). Power at bar is comparable (above).
- F3 ties manufacturable: REJECT in this pipeline. Diffs are rational counts
  (multiples of 1/12 changed probes); a tie is exactly equal correct counts,
  not a float-threshold judgement (1e-12 only guards representation). Seeds,
  probes, rewiring all seed-deterministic; no implementer knob exists.
  Gemini F2 concurs; n'>=36 also caps tie count at 4.
- F4 row rates 86.1-87.2% (ceil): ACCEPT as faithful observation — ceil makes
  sub-40 rows slightly STRICTER in fraction, which is the safe direction.
- F5 disclosure-as-absolution: REJECT. Disclosure plus preserved v1 verdict
  plus fresh seeds is the correct handling; hiding the would-pass fact
  would be the defect.
- F6 pooled scan2-5 sinking bar: ACCEPT-IN-PART (standing kernel, ruled same
  at v1 battery). Rule predeclared before scan2 exists; sign (v2 formula)
  and perm gates do not depend on scan2 magnitude and cannot sink. V1
  precedent: calib pooled 116 exceeded scan 107.
- F7 conf gate undefined: ACCEPT as wording kernel. Patch applied pre-compute:
  draft now states conf2 gates = calib2 gate values (pooled numeric carried,
  sign formula as-is). No bar value changed by the patch.
- F8 minus-5 arbitrary: REJECT (same ruling as v1 battery F1: predeclared
  derivation rule in countersigned prereg lineage, house precedent).

## Rulings on Gemini kernels

- F1 LOW p-asymmetry across rows: ACCEPT as observation. Note: Gemini's
  printed p for n'=40 (1.18e-6) disagrees with exact Leg1 arithmetic
  (sum_{k>=34} C(40,k)/2^40 = 4.18e-6, hand-verified); Leg1 table stands.
  Either way all rows <= 6.5e-6 << .01.
- F2/F3 INFORMATIONAL clearances (tie manufacture, sinking bar, disclosure):
  ACCEPT, concurred by Leg1 above.

## Disposition

Battery COMPLETE 3/3 (Leg1 exact; Groq REJECT adjudicated — kernels rejected
except F4 observation, F6 standing partial, F7 wording patch applied; Gemini
FAITHFUL accepted with p-table correction noted). No bar values moved; the
only draft change is the F7 clarifying sentence (pre-compute). NEXT: v2
driver from calib driver (sign-gate formula + seeds/scope diffs only) parse
NOT RUN -> owner countersign naming v2 draft hash (post-patch) + driver hash
-> fire scan2 x1 seeds 108001-108040 report-only.
