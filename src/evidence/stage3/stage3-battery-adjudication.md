# Stage 3 prereg battery adjudication (2026-12-24)

Draft battered: stage3-prereg-v0.1-DRAFT.md (owner battery go 2026-12-24). Legs:
- Leg1 (root reconstruction, this adjudicator): independent check of draft vs Stage 1.5/2 records + gate arithmetic.
- Leg2 Groq (openai/gpt-oss-20b via pool, raw stage3-battery-raw-groq.json): VERDICT REJECT, F1-F4 MAJOR, F5-F10 MINOR affirmations.
- Leg3 Gemini: WAIVED documented — 3 attempts failed (probe timeout>60000ms; battery timeout>60000ms; retry high-demand error). Precedent: Stage 2 aftermath waivers documented identically. Countersign may waive or retry.

## Gate arithmetic (Leg1 recomputation, Groq F5 did not compute)
Sign gate >=34/40 under null p=0.5: one-sided exact p = 4.182e-6, two-sided = 8.365e-6 — well under .01 jointly with paired perm p<.01 on prediction diffs. Gate form attainable and consistent. ACCEPT draft arithmetic.

## Findings and rulings
- F1 MAJOR 3B STRONG attainability (k=3 builder on 4 clusters fails by construction): ACCEPT kernel (Leg1 independently flagged same). Patch: FULL arm = wfB + adaptive-k (frozen eigengap rule), FROZEN-k3 rival kept; claim = FULL > FROZEN-k3 AND FULL > nb. k=3-on-3-cluster GM0 unchanged.
- F2 MAJOR 3C(i) cutoff ungrounded (no prior cutoff; draft implied one existed): ACCEPT. Patch: agreement operationalised from frozen 1.5 restart ensemble, flag <0.75 frozen in v0.2 text before compute; scan reports distributions before calib bars drawn.
- F3 MAJOR adaptive-k rule deferred to driver (implementer discretion): ACCEPT. Patch: exact rule in v0.2 (k in {2,3,4,5}, largest relative eigengap normalised Laplacian, tie-break smallest k), driver implements verbatim.
- F4 MAJOR 3C(iii) measure vs invention definition: ACCEPT as already-flagged weakness. Patch: label downgraded in text — PASS certifies exploration-shift only, never creativity generally; sub-claim remains separable.
- F5 MINOR gate arithmetic: ACCEPT with Leg1 exact numbers above.
- F6 MINOR eligibility determinism: ACCEPT IN PART, strengthened by Leg1: draft probe-set was predeclared but visitation-gated supply remained agent-influenced. Patch: all 12 rewired doors scored every seed regardless of visitation (deterministic by construction).
- F7/F8/F9/F10 MINOR affirmations (picker fences, RESET rival, seed freshness, substrate inheritance): ACCEPT as faithful.
- Leg1 extra kernels: (a) 3A trailing window underspecified -> patched to doors traversed steps 25-48, identical B13 params. (b) steps-to-flip undefined over end-only probes -> demoted REPORT-ONLY diagnostic, not gated. (c) 3B delayed-reward proxy -> explicit non-claim sentence added.

## Disposition
Battery COMPLETE (2 legs + documented Gemini waiver). All MAJOR kernels patched in draft v0.2 (stage3-prereg-v0.2-DRAFT.md); no bars, seed blocks, or claim structure changed beyond the F1 arm definition (FULL gains adaptive-k, FROZEN-k3 rival added — claim strengthened, not weakened). v0.1 preserved in git history. NEXT: driver built from frozen components, parse-checked NOT RUN -> owner countersign naming v0.2 hash -> separate fire orders per sub-claim (3A first).
