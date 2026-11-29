# Premise — U71-WISH-C counting-head menu (v1.0 DRAFT, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no submit.
Next: battery → re-close → confirm → countersign exact version → execute.
Depends on: same closed stack as WISH-Q v1.1 (MOUTH-TRUTH 148184142 sep 0.5855 commit 2d8d77e7; SELF-CARRY 148193416; SELF-ACT 148207981; TWIN-TALK 148195691; TWIN-REPAIR 148212679; WISH-M v1.1 MENU-NONE FREE-NONE 148221139; WISH-Q v1.1 Q-FAIL Q-FLAG MENU-NONE FREE-NONE 148223658 top2 0/12). All CPU-only.

## Project (2-3 lines)
WISH-Q proved the lack is real and flagged (12/12 abstain, Q-FLAG) but unasked-for: single-label path cannot output a set, top-2 descriptive 0/12, menu without a counting head stays NONE/NONE. WISH-C puts a genuine two-label head ON the menu and re-asks: does healthy Monty now pick it by revealed preference, menu-first then menuless?

## Terms (v1.0)
- Q-COMP (unchanged v1.1 rule): c0+c1 N=48 g0=g1=+0.6 x+2.0 jitter filed, seeds 4000+k/5000+k k=0..11, 12 graphs. Correct answer SET {cube(0),sphere(1)}.
- Healthy gate (unchanged): 12 clean L==2 + hash_ok + sep_ok + labels 12/12 + abstain 0/12 else BLOCKED-UNHEALTHY. Gate clean-only, never filters Q.
- M1 menu (v1.0 NEW — E counting head): A unit-norm / B second-look / C repair-kit / D keep-as-is (all WISH-M v1.1 verbatim) + E subset-pair decoder (filed): candidate means over all singleton + pair subsets of 6 prototypes (6 + 15 = 21 candidates, no triples); per query pick nearest candidate mean; output singleton label or pair set (no abstain on E; A-D keep L==0 abstain). Same 12 clean + 12 Q. Clean-intact 12/12 required on every arm else BLOCKED-HARM.
- Winner (lexicographic, unchanged shape): (1) clean 12/12; (2) higher Q-score (set-recall 1.0 set-output / 0.5 single-correct-or-abstain / 0.0 wrong); (3) mean margin-gain vs D >=0.05 (E margin = subset-margin: second-best candidate gap, same SCALE bins descriptive); (4) tie -> MENU-NONE.
- M2 free (v1.0 NEW — decoder family blinded): search over decoder {single-argmax, subset-pair} x proto {mean, unit-norm} x abstain-margin {0.0, 0.05, 0.1} x relook {off, on} = 24 configs, hashed order, no arm/op names shown. Same 12+12, same rule. FREE-PICK / FREE-NONE. NOT-CRUTCH iff best config decoder == M1 winner decoder.
- Translator (unchanged v1.1 air-gap): redacted 5-key JSON extended with set field for E ({labels:[..], margin, L, abstain} — no arm/decoder/op names; full ledger gated, grep-enforced); fresh instance per phase (Q/M1-cond/M2-cond); reporting-only, never gated.

## Scope agreement (stub-first, full-Monty-ready)
- Stub SHA a82d8a08 CPU-only, 12 Q + 12 clean. Full-Monty NOT run (carry-over list as WISH-Q; weights/graphs/bars do not transfer; new freeze owed).
- Schema + E-rule + free-space + spec filed BEFORE code. Out-of-schema HALTs.
- Locked verdicts: E-FIX (E picks {0,1} on Q) / E-FAIL + MENU-PICK-E / MENU-PICK-other / MENU-NONE + FREE-PICK-subset / FREE-PICK-single / FREE-NONE + NOT-CRUTCH / CRUTCH + BLOCKED-{HEALTH,BASE,QBUILD,HARM}.
- Firewall: wish numbers never bench; English never gated; priors immutable; licenses ONLY one why-not-thought-of-it mechanism study (queued, needs own prereg+battery+countersign); nothing else.

## Verified claims (numbers sacred, unchanged)
- WISH-Q v1.1: Q-FAIL Q-FLAG (labels all 4, margins ~0.094, L all 0 abstain 12/12, top2 0/12, mean_rec 0.5) + MENU-NONE FREE-NONE NOT-CRUTCH (kernel 148223658).
- WISH-M v1.1 MENU-NONE FREE-NONE NOT-CRUTCH MISSING-FLAG (148221139); base sep 0.585492 commit 2d8d77e7 admit 72/72.

## Done / Next
Done: v1.0 drafted (this file + proposal). Next: battery -> re-close -> confirm -> countersign exact v1.0 -> E-rule + spec -> kernels -> verdicts -> closeout. NO compute until countersign; CPU-only stub. Why-not-thought-of-it study queued AFTER WISH-C closes (needs own track).

## The ask
Hammer premise + proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest remaining point (does subset-pair smuggle the answer? is no-abstain on E a safety cut? is 21-candidate search a tuning fork? does set-recall + subset-margin double-count?).
<=150 words, numbered. No ELI5.
