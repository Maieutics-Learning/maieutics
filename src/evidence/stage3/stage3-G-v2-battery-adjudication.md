# Stage 3 G-v2 mechanism-upgraded suite — Battery R1 adjudication (2027-01-02; NO COMPUTE)

Status: **DRAFT ADJUDICATED — UNCOUNTERSIGNED, ZERO RESERVED SEEDS SCORED.** Driver unchanged at sha256 `2d3c67905d3738588f7f3afda3a236e21e167e619ae0220c10c094deb3aab5e9` (101861 bytes). Draft wording-only patches: pre-battery `bf2838fb917b4f86febcd398ee000a3819fcbf0cb89b2dea547fa0bd54b2e555` (15165 chars) → post-battery `85051ea3efddb9ae5329942177c83f5864e1f1d3555a1f567ac6abde1735c8d4` (16430 chars) → final `474976415438c77894512a30c8c0f6c8493ea416da5b08427da99216c9e99aa1` (16430 chars) after a post-battery exact-hash typo correction in the Leg-1 ledger list (`f021bb54` → `f021bb34`, verified 22/22 canonical hashes against the filed ledgers; no bar, gate, seed, verdict, or driver line moved, and no fresh seed scored).

## Leg 1 — exact reconstruction (PASS)
Recounted all 22 filed Stage-3 ledgers under `src/evidence/stage3/`: **960 unique seeds**, min `105001`, max spent `136040`, 24 blocks × 40 seeds, zero duplicate/overlapping seeds. All 22 canonical hashes match the filed/closeout record exactly: `878ad51a`, `663e63f7`, `a49116cb`, `f021bb34`, `16c5e3c6`, `a8a457cf`, `c566d3da`, `4a6118b5`, `c62a2fcf`, `ba35a8e5`, `2f2a1a3e`, `e973d1ab`, `ed098762`, `4817c5c1`, `2ec6f07e`, `2b9ceba4`, `583ff46a`, `d726caa0`, `a6e4a699`, `7fc6608a`, `a7fd565e`, `83f1c194` (22/22).

Draft claims verified against the driver source: G2 `aaced5e0`, masterSeed 20261221, attempts 2, 181 edges, degMean 4.525; `BLOCKS` SCAN `143001/144001/145001`, CALIB `146001/147001/148001`, CONF `149001/150001/151001`, all strictly above max spent `136040` and disjoint from G-v1 reserved `137001–142040`; ×2-internal bit-identical replication; frozen bars identical to 3A v5 / 3B v4 / 3C (i); 3C (ii)/(iii) non-evaluative telemetry only. Driver parse + identity 120/120 + GM0 `068a7f88` + G2 `aaced5e0` + non-reserved smoke seeds 1–3 ×2 bit-identical (`0aa5d175`) verified before the battery and unchanged.

## Leg 2 — Groq adversarial (`openai/gpt-oss-20b`, 8638 chars)
Verbatim: `src/evidence/stage3/stage3-G-v2-battery-raw-groq.txt`. Verdict **ACCEPT AS DRAFT (ready for countersign)** once wording ambiguities 2.1–2.4, 2.7–2.8 are clarified. Restated all three sub-claims, every frozen gate, all fresh seed blocks, and scan/calib/conf licensing correctly; answered protocol checks 3(a)–3(f) YES on all six; no bar-moving, seed-contamination, or future-adjacency-leak defect found.

## Leg 3 — Gemini adversarial (`gemini-3.5-flash`, WAIVED)
8/8 attempts returned `timeout>60000ms` on the 16664-char prompt; verbatim responses filed at `src/evidence/stage3/stage3-G-v2-battery-raw-gemini.txt`. Leg 3 waived with full disclosure; Legs 1–2 complete.

## Rulings (minimal wording-only draft patches; driver untouched)
**ACCEPTED (clarity only):**
1. M1 `adjOf(idx)` clarified as `adjPre` pre-intervention / `adjPost` post-intervention (FROZEN pre-only, RESET post-only), removing "current adjacency" ambiguity (Groq 2.1).
2. `INTERVENTION_STEP` wording separated from policy: no explicit intervention flag is given to the agent; navigation decisions consult only mouse-visible state, while `INTERVENTION_STEP` is used solely by the harness for adjacency switching/trace splicing (Groq 2.2, 2.3, 2.7).
3. Explicit no-future-adjacency clause: policy may access only the adjacency history available at the current step (Groq 2.4).
4. Frozen-statistic glosses inherited verbatim from G-v1, including that "exact sign-flip DP permutation" is exact enumeration over all `2^(W+L)` sign flips, not Monte Carlo, and ×2-internal mismatch rests STOP without moving any bar (Groq 2.6, 2.8).
5. "Mechanistic claim" reworded as a hypothesis under test with empirical validation pending and the spent-seed shortfalls explicitly noted (Groq 2.5), without changing any numerical bar.

**REJECTED (no change):** none of the findings requested a bar, gate, seed, or rule change; all accepted patches are wording-only.

## Standing rules after adjudication
- No compute on reserved seeds `134001–142040` or on G-v2 fresh seeds `143001–151040`. Awaiting owner countersign naming final draft `47497641…` + driver `2d3c6790…`, then a separate fire order.
- Fires in order per challenge: SCAN ×1 (internally ×2 bit-identical, report-only, sets no bar) → CALIB ×1 (×2-internal) → CONF ×1 (×2-internal), each licensed only by that challenge's preceding PASS at the identical frozen bars.
- All prior 3A v1–v4 FAILs, 3B v1–v3 FAILs, 3C (ii)/(iii) v1 FAILs, and G-v1 generalized SCAN FAILs stand permanently STOP with bars unmoved; 3A v5 / 3B v4 / 3C (i) original-scope claim-grade scoped PASSes stand untouched; no build stage B1–B5 or P0–P5 is licensed.
