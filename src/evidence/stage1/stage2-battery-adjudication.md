# Stage 2 Tier A — battery adjudication (2026-12-21, owner-ordered battery, draft v1 → v2 patch)

**Legs run (raws saved verbatim BEFORE extraction):**
- Leg1 (generateText, faithful reproduction): `stage2-battery-raw-leg1.txt` (hash 529b3c70). Restatements of claim/episode/arms/gates faithful; output truncated mid-seeds-section (no discrepancies section returned) — Leg1 counts as faithful-on-returned-text, incomplete coverage noted.
- Leg3 (generateText, ruthless): `stage2-battery-raw-leg3.txt` (hash 223f7dd) — **REJECT**, 5 findings.
- Gemini pool (gemini-flash-latest, thinkingBudget 1024): `stage2-battery-raw-gemini.json` (hash 639fec56) — **REJECT as drafted**, 5 findings incl. fatal math.
- Groq pool: attempt 1 returned ok:true with empty outputs (reasoning consumed 4000 completion tokens; my save sliced it — operator error, owned) then retry **auth-403 needsRePaste** after 38.1s (throttled; known pattern). Raw retry saved `stage2-battery-raw-groq.json` (acef2a90). Groq leg = UNREACHABLE this round; math coverage supplied by Gemini Finding 2 + adjudicator recomputation below.

## Adjudication (per finding)

**Gemini F2 (Blocker) — calibration bar mathematically unreachable. ACCEPT (verified by adjudicator).**
Rotation mod 3 over 40 seeds: NOISE 14, CHANGE 13, WRONG 13. NONE always-revise is correct on CHANGE+WRONG (26/40), wrong only on NOISE. Paired FULL>NONE wins can occur only on NOISE seeds → max 14 < 34. (Same defect vs PARTIAL: max discordant wins = 26 < 34.) Gate as drafted would STOP 100% regardless of system quality. **Fix in v2:** type-aware gates — decision-correct count + per-type subset bars (see draft v2 Gates).

**Gemini F1 / Leg3 F1,F3,F4 (Blocker/Major) — decide rule isolates a persistence filter, theory is a passenger; FULL vs NONE confounded. ACCEPT in large part.**
As drafted, REVISE triggers on probe persistence alone; T0 only labels which door is "contradicting," and routing uses observed edges only — a sensor buffer with the same filter would match FULL. **Fix in v2:** (i) contradiction defined against T0's *predicted* graph (different-cluster ⇒ predicted non-edge even if unobserved), so the representation changes which observations count; (ii) new **EVIDENCE-FILTER arm** (no theory, same persistence rule against book-only predictions) — FULL must beat it by a frozen margin, which isolates the representation's contribution (expected EF failure mode: WRONG seeds, where the contradicting door is already in the book so EF sees no contradiction, while T0's mis-assignment predicts non-edge). Residual honest scope: the system under test remains the frozen (theory + targeted-probe + persistence) machine as a whole; the claim is representation-contribution within that machine, not emergence.

**Leg3 F5 / Gemini F3 (Major/Minor) — persistence operationally undefined (slash OR/AND, "distinct visits" undefined on a walk); probe may never revisit the contradicted room. ACCEPT.**
**Fix in v2:** Investigate redesigned as a *targeted re-observation walk*: BFS on the observed book to the contradicted room (selection constraint: within 9 observed steps of probe start), observe its doors; step out-and-back once, observe again; remaining budget = wfB continuation. Persistence = contradicting door present in **both** targeted observations (AND, no slash). NOISE door is removed by construction between the two observations. Probe-walk randomness no longer gates attainability.

**Gemini F4 (Major) — NOISE target eligibility undefined (target may be unreachable once transient door removed). PARTIAL ACCEPT.**
Eligibility now a generation constraint in v2: contradicted door/room candidates must satisfy dual reachability (target reachable from probe start within 8 true steps with and without the door); driver asserts per seed, ineligible candidates skipped by frozen deterministic candidate order, counts logged. PARTIAL because a predeclared generation constraint (not post-hoc exclusion) resolves it.

**Gemini F5 (Minor) — Tier B vaporware inside gate logic. PARTIAL ACCEPT.**
Tier B was never inside Tier A gates; v2 states explicitly Tier B has no gate role in Tier A, fires only under its own future prereg, and is triggered only by Tier A's decoration/STOP outcome. Provenance hedge kept as labelled uncertainty (owner-confirmed), not as evidence.

**Leg3 F2 (Major) — bar attainability/ NONE-INCORRECT same-data objection. ACCEPT as subsumed** by Gemini F2 fix + EF arm (FULL vs EF is the honest isolation contrast; vs NONE/PARTIAL become per-type subset bars, no longer pretending to be powered sign tests).

**Leg3 F4's "FULL≡NONE when door present" — PARTIAL:** true under v1 rule; under v2 the arms differ by prediction source (T0 vs book), which is exactly the EF contrast now gated.

## v2 gate math (adjudicator recomputation, frozen in draft)

Calibration 40 (NOISE14/CHANGE13/WRONG6→13): NONE correct 26/40 by construction; PARTIAL 14/40; EF expected 27/40 (fails WRONG); perfect FULL 40/40.
- FULL correct ≥37/40.
- NOISE subset: FULL ≥12/14 (vs NONE 0/14 by construction).
- CHANGE+WRONG subset: FULL ≥22/26 (vs PARTIAL 0/26).
- FULL ≥ EF+4 seeds AND FULL ≥ INCORRECT+4 seeds (decision-correct counts).
- Rig: permuted-truth FULL correct reported, must be ≤29/40 to pass (chance ≈ 40×(14/40·P(preserve)+26/40·P(revise)) — reported not gated beyond collapse check).
Confirmatory 20 (NOISE7/CHANGE7/WRONG6): FULL ≥18/20; NOISE ≥6/7; CHANGE+WRONG ≥11/13; FULL ≥ EF+3 and ≥ INCORRECT+3; exact sign-flip permutation on FULL−EF correctness diffs p<.01.

## Score

Adoptions: 5 (gate redesign, EF arm + T0-prediction contradiction, targeted probe + AND-persistence, eligibility generation constraint, Tier-B gate-role disclaimer). Rejections: 0 outright (2 PARTIAL). Battery rounds used: 1. Next per house chain: owner review of v2 → countersign (+pool election; Groq unreachable noted) → driver parse-check NOT run → separate FIRE order. No compute fired.
