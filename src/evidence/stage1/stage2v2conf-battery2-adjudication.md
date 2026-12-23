# Stage 2 Tier A v2 confirmatory — battery ROUND 2 adjudication (2026-12-21)

**Order:** owner "Ok, so lets patch things, another battery and then countersign" — executed as: R1 patches already in (draft v1.1 gate5 p<.05; driver conf block completed) → R2 battery on patched text + driver conf logic → this adjudication → countersign reaffirmation addendum. **Artifact:** draft v1.1 (SHA-256 `b652fdd9…`, unchanged by R2) + driver conf block lines 1047–1077. Raws verbatim first: `stage2v2conf-battery2-raw-leg1.txt` (FAITHFUL), `stage2v2conf-battery2-raw-leg3.txt` (REJECT), `stage2v2conf-battery2-raw-gemini.json` (ok:true wallMs 12132.58, REJECT), `stage2v2conf-battery2-raw-groq.json` (ok:true wallMs 2465.25, ACCEPT).

## Adjudication (all arithmetic recomputed here)

**Sign-flip attainability at p<.05 (Gemini exact; Leg3 & Groq one-sided slips rejected):** two-sided p counts BOTH tails. k=6 all-positive: extremes +6/−6 ⇒ 2/64 = **0.03125 PASS**. k=5 all-positive: 2/32 = **0.0625 FAIL** (Leg3's "1/32 pass" and Groq's "1/32 pass" both dropped the mirror tail). k=6 five-plus/one-minus (obs sum +4): |sum|≥4 in 14/64 = **0.21875 FAIL** (Leg3 correct here; Groq's "2/64" wrong). Conclusion: patched gate 5 passes **iff** the calibration signature replicates exactly (FULL correct and EF wrong on all 6 WRONG seeds, no compensating EF-only-correct seed). Attainable, exacting, no patch needed.

**Null case:** `pairedPermP` returns null when no nonzero diffs (driver line 872); `permPLT05` = `p!==null && p<0.05` ⇒ false ⇒ PASS false. No crash, no bypass. (Leg3's "p=1.0" and Groq's "gate bypassed/PASS unaffected" both misread the code; Gemini's guard description essentially correct.)

**Twin sufficiency (Leg3 + Gemini "insufficient" REJECTED; Groq correct in conclusion):** the objection (degree sequences / strongly regular graphs / missing injectivity proof) applies to *searching* for an isomorphism. Here the permutation π is *given* by `buildTwin`, and the check is ∀a: π(N(a)) = N′(π(a)) as sorted lists. For a bijective π that statement is literally the definition of π being an isomorphism G→G′ — sufficient and necessary, no search involved. Residual requested hardening adopted anyway: driver now explicitly checks π bijective (`sorted(π)==[0..47]`) before the loop (implementation strengthening only; spec gate 7 text unchanged). Re-parse PASS, 56,244 chars, NOT executed.

**Leg3 finding 5 (k=14 confusion) rejected:** k = number of *nonzero* FULL−EF diffs = 6 in the calibration-pattern best case (EF fails the 6 WRONG; ties elsewhere contribute 0 and are filtered by `pairedPermP`).

**Leg1:** FAITHFUL — all 7 gates map 1:1 to driver computations incl. permPLT05, bands, twinIsomorphic; PASS computed after band/twin keys added.

## Disposition

No spec patch (v1.1 stands, hash `b652fdd9`); one driver strengthening (bijection check). Election R2: COMPLETE 4/4 legs. Countersign reaffirmed by addendum in `stage2v2conf-countersign.md`. Seeds 34001–34020 UNSCORED — FIRE still needs separate explicit owner order.
