# Premise — U71-WISH-D what+where diagnostic (v1.0 DRAFT, NOT licensed)

Status: v1.0 DRAFT, NOT licensed. No compute, no driver edit, no submit.
Next: battery → re-close → confirm → countersign exact version → execute.
Depends on: same closed stack (MOUTH-TRUTH 148184142; SELF-CARRY; SELF-ACT; TWINs; WISH-M v1.1 NONE/NONE; WISH-Q v1.1 Q-FLAG top2 0/12; WISH-C v1.1 E-FAIL pair-means defeated, composite nearest W4). All CPU-only.

## Project (2-3 lines)
Current diagnostics say THAT something is missing (abstain/FLAG 12/12) but not WHAT (novel vs mixture vs sick vs mislocated) nor WHERE (which prototypes/genes/locus). WISH-D builds a filed what+where readout on the same stub and grades it on a filed 4-way battery.

## Terms (v1.0)
- Battery (filed, 4 kinds, all frozen rules): 12 clean (expect clean@right locus) + 12 sick (filed TWINS lies, expect sick@lied row) + 6 novel (7th torus-knot rule v1.1, expect novel@far) + 12 Q-COMP mixture (v1.1 rule, expect mixture-of-{0,1}@near-4, i.e. mislocated mixture — the WISH-C finding).
- Readout per query (machine JSON, filed): dists to 6 prototypes + best singleton/pair candidates (21, WISH-C verbatim) + least-squares weights over best pair (closed-form, no optimizer) + residual + gene means (qvec input-space, first 6 means) + mode {clean, sick, novel, mixture, mislocated} + locus {prototype ids + residual bin}. No gradients, no training, CPU seconds.
- Mode rule (filed, order matters): hash mismatch -> sick; else if min-dist > FAR (filed) -> novel; else if pair-gain (single-best minus pair-best) > GAIN (filed) -> mixture; else if best-singleton != true class (descriptive, test labels only) -> mislocated; else clean. Thresholds FAR/GAIN filed from base distribution BEFORE code (S1), never tuned post-hoc.
- Locus rule (filed): report nearest singleton + nearest pair + residual; correct iff: clean->true class; sick->lied row; novel->none-near (all far); mixture->pair {0,1} in top-2 pairs AND nearest singleton 4 (the mislocation). Partial credit filed.
- Translator (air-gap carried): redacted readout (no rules/thresholds/names); fresh per phase; reporting-only.

## Scope (stub-first)
- Stub SHA a82d8a08 CPU-only. Schema + mode/locus rules + thresholds + spec BEFORE code. Out-of-schema HALTs.
- Locked verdicts: D-MODE-ACC (x/y per kind + pooled) / D-LOCUS (x/y) / D-USEFUL (does it name mixture@4 on Q?) or BLOCKED-{HEALTH,BASE,THRESH,HARM}.
- Firewall: diagnostic numbers never bench priors; English never gated; priors immutable; licenses ONLY one head-repair proposal using the locus (queued); nothing else.

## Verified claims (unchanged)
- WISH-Q FLAG 12/12 abstain L=0 top2 0/12 (148223658); WISH-C E-FAIL (E 0.0 < null 0.25, E_labels all [4], cleanE True, p=1.0, 148225691); base sep/commit/admit.

## Done / Next
Done: v1.0 drafted. Next: battery -> re-close -> confirm -> countersign -> spec -> kernels -> verdicts -> closeout. NO compute until countersign.

## The ask
Hammer premise + proposal v1.0. Verdict (STANDS / NEEDS-PATCH) + single hardest remaining point (do FAR/GAIN smuggle tuning? does mislocated-vs-mixture double-count? is gene-means leakage?).
<=150 words, numbered. No ELI5.
