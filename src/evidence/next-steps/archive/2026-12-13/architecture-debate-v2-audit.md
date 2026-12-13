# Architecture audit on v2 draft — staff audit + red closer (2026-12-13; design only)

## MATH auditor: 4 flags, all REJECTED as misreads, 1 clarity fix ADOPTED
- P1 p<.01/1000 read as p<1e-5: REJECT (spec is p<0.01, n=1000 steps). Fix ADOPTED: write p<0.01, n=1000 explicitly (patched in v2).
- 2611 count as arbitrary constant: REJECT (paper's count; we run ONE per wave, not 26).
- T1 p=.38 as chosen null: REJECT (measured filed null, not threshold).
- T3v2 +0.0014 as resolution: REJECT (measured tie, filed).

## IMPL auditor: PARTIAL, 3 fixes ADOPTED
- Breaker needs scalars: ADOPT (novelty = episodic+lifelong score; reconstruction = error fall; kill = high-novelty AND no-fall). Patched.
- Tiers need calibration: ADOPT-clarified (source-type priors + citations, not probabilities). Patched.
- Diploma metaphor: ADOPT-clarified (Quality+Budget+3 probes with bars, already). Ledger Boolean predicates listed. NON-IMPLEMENTABLE overreaches: Booleans exist. Patched.

## ALT (OOD semantic shift → confidence collapse): PARTIAL
- Rival (stochastic parrot / lookup masking as novelty) is standing substrate verdict, contained by P1/P3. Test ADOPTED as Stage-3 candidate (matches cross-domain transfer). Patched as candidate.

## RED closer: NOT BARREN — L2/L4 suicide-machine ACCEPTED
- Claim: pre-commit/contradiction rigidity kills novelty; high-entropy exploration always trips ledger + entropy-kill. ACCEPT as real tension. FIX (patched in v2): LEDGER commits claims/theories only, never raw novelty spikes; arbiter kills noise before ledger. L2 explores in scores, L4 verifies claims. Separation resolves it.
- Loop NOT closed: re-run closer on patched v2 owed.
