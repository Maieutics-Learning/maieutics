# Stage 2 Tier A v2 — battery adjudication round 1 (2026-12-21)

**Legs:** Leg1 faithful, 0 discrepancies (`stage2v2-battery-raw-leg1.txt`, da47b719). Leg3 REJECT/4 (`stage2v2-battery-raw-leg3.txt`, 6cc67ca7). Groq pool REJECT/4 (`stage2v2-battery-raw-groq.json`, afa13b6f) — Groq key live again this round. Gemini pool UNREACHABLE (lite high-demand ca4eacf; flash-latest timeout>60s e7c97d23; both raws saved).

## Rulings

**Feasibility / void-by-construction (Leg3#1 High, Groq#1 Critical) — ACCEPT as risk, PATCHED.**
The C2 pool size per seed is genuinely unknown pre-fire, and voiding 40 seeds over one empty picker is brittle design. Groq's "<5% per seed" figure is unsupported (no computation offered; v1's looser picker found candidates on all 40 seeds, and zero-tension rooms are the common case — cross-neighbourhood doors are the sparse ones in G). Patches frozen in draft v2.1: (i) search ladder widened — distObs ≤10 (probe = path ≤10 + out-and-back 2 = 12, exactly budget); (ii) no void: a seed with no candidate under the full ladder is scored incorrect for ALL arms (logged per seed) — conservative for FULL totals, neutral for screens; (iii) a report-only feasibility scan on throwaway seeds 35001–35040 (never claim seeds) runs at the driver step before any fire, results filed; if eligibility <35/40 under the ladder, owner decides amend-or-park before countersign takes effect for firing. Scan seeds are spent as scan seeds (35001–35040 thereafter reserved against claim use).

**Bridge-room exclusion / cherry-picking (Leg3#2 High, Groq#4 High) — ACCEPT as scope, claim narrowed in writing.**
Correct that C2 changes the sampled population: v2 tests clean (non-bridge) rooms only. The draft already disclosed this; v2.1 states it as an explicit population restriction in the claim line: no generalisation to bridge rooms is made or implied, and the classification skill for bridge rooms is Tier B's untested claim, not v2's. Owner's frontier objection (2026-12-21) stands logged beside it.

**Tautological leakage (Leg3#3 Medium, Groq#2 High) — PARTIAL.**
Picker use of labels0/true doors is experimenter-side generation, identical in kind to v1's WRONG selection (which also used truth + labels); the mouse-side decide rule receives only observations + T0 and never sees picker internals, challenge type, or candidate counts. Selection-on-labels is therefore not leakage into the decision. Accepted residue: C1/C2 selection on the same labels the decide rule reads does narrow the tested regime to cases where T0's predictions are cleanly structured — disclosed via the population restriction above; scored as scope, not tautology.

**Bar attainability under clean generation (Leg3#4 Low, Groq#3 Critical) — Groq REJECTED as unsupported; Leg3 noted.**
Groq's "<1% joint chance", EF≈30–35, INCORRECT≈5–7 are asserted without computation and conflict with v1 measured values under near-identical logic (EF 27/40 = NOISE+CHANGE perfect, WRONG 0; INCORRECT 31/40). Under C1/C2, EF's expected profile is unchanged (27; its WRONG failure is structural — door in notebook), FULL's expected profile is 40/40 if generation succeeds, INCORRECT's shuffled predictions remain ~chance-structured. Conjunctive bars are therefore attainable iff generation is feasible — which is precisely what the scan measures. No bar moves.

## Score

Adoptions/patches: 4 (ladder ≤10, ineligible-incorrect-all-arms replacing void, population-scope sentence, throwaway-seed feasibility scan gate before fire). Rejections: Groq#3 numbers (unsupported), tautology-as-leakage (downgraded to scope). Round 2 battery on v2.1 only on owner order (house loop: patch-once then repeat — Leg3/Gemini round-2 precedent from v1). Next: owner review of v2.1 → countersign (+election incl. Gemini unreachable this round) → driver + feasibility scan (35001–35040 report-only) → parse-check → separate FIRE order.
