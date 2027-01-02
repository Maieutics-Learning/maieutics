# Stage 3 G-v1 generalized suite — Battery R1 adjudication (2027-01-02; NO COMPUTE)

Status: **DRAFT ADJUDICATED — UNCOUNTERSIGNED, ZERO RESERVED SEEDS SCORED.** Driver unchanged at sha256 `84d47efe7a3481197efc8194ab9497c36f4d6b0ec8d6e17402e205010855b323`. Draft patched wording-only: pre-battery `c1ac1e1ac3d634e984fe6212c7844de7d38acad9b7029dcae0d84038f1cc7df3` (7573 chars / 7690 B) → post-battery `65e0fa26acc749e7b04e167e9f4efce6f07ef8060df54d6b9d6178e49bcc7907` (8697 B). No bar, gate, seed, hash, verdict, or driver line moved.

## Leg 1 — exact reconstruction (PASS)
Recounted all 21 filed Stage 3 ledgers under `src/evidence/stage3/`: **840 unique seeds**, min `105001`, max spent `133040`, every ledger 40 seeds, every `adjHash = 068a7f88`, every `identityMatched = 120`. All 21 canon hashes match the filed/closeout record exactly:

`878ad51a`, `663e63f7`, `a49116cb`, `f021bb34`, `16c5e3c6`, `a8a457cf`, `c566d3da`, `4a6118b5`, `c62a2fcf`, `ba35a8e5`, `2f2a1a3e`, `e973d1ab`, `ed098762`, `4817c5c1`, `2ec6f07e`, `2b9ceba4`, `583ff46a`, `d726caa0`, `a6e4a699`, `7fc6608a`, `a7fd565e` (21/21).

Draft claims verified against the driver source: G2 `aaced5e0`, 181 edges, degMean 4.525; `BLOCKS` SCAN `134001/135001/136001`, CALIB `137001/138001/139001`, CONF `140001/141001/142001`, all strictly above `133040` and disjoint; ×2-internal bit-identical replication; frozen bars identical to the established 3A v5 / 3B v4 / 3C (i) gates; 3C (ii)/(iii) diagnostics-only with no gate or verdict. Driver parse + legacy equivalence (`583ff46a` 9-number + K-distribution match) + non-reserved smoke seeds 1–3 ×2 bit-identical were already verified before the battery and remain valid because the driver is unchanged.

## Leg 2 — Groq adversarial (`openai/gpt-oss-20b`, 8986 chars)
Verbatim: `src/evidence/stage3/stage3-G-v1-battery-raw-groq.txt`. Verdict NEEDS-FIXES. Restated all three sub-claims, gates, seed blocks and PASS licensing correctly; answered protocol checks 3(a)–3(e) YES on all five; no bar-moving or seed-contamination defect found.

## Leg 3 — Gemini adversarial (`gemini-3.5-flash`, 7079 chars)
Verbatim: `src/evidence/stage3/stage3-G-v1-battery-raw-gemini.txt`. Verdict NEEDS-FIXES. Restated all three sub-claims, gates, seed blocks and licensing correctly; verified bars identical, scan report-only, 3C (ii)/(iii) not reopened, G2 5 clusters and K∈{3,4,5,6}, and absence of agent-facing ground truth.

## Rulings (minimal wording-only draft patches; driver untouched)
**ACCEPTED (clarity only):**
1. `MASTER_BASE1=20261221` → `MASTER_BASE1=20261220` with first connected attempt 2 ⇒ `masterSeedUsed=20261221` (base-vs-used wording slip found in Leg1/driver cross-check; driver was already correct).
2. Define "12 unchanged doors" as surviving original G2 edges not removed at step 24, verbatim from 3A v5 (Gemini F1).
3. Clarify `C3=5` is the 0-based label of the 6th/novel cluster; base `C1=5` clusters labeled 0–4, post-novel count 6 (Gemini F2).
4. Gloss frozen statistics: `4598479/2^40 = P(Bin(40, 1/2) ≥ 34)` worst-case exact sign-test alpha paired with `W ≥ 28` (W = per-seed FULL wins on decided mazes); "exact sign-flip DP permutation" = exact dynamic-programming enumeration over all 2^(W+L) sign flips; "rig" = control-arm comparison; "×2-internal" = two bit-identical full runs (Groq 2.1–2.4, 2.9).
5. Explicit builder split: G-3A all arms + G-3B FULL use BIC K∈{3,4,5,6}; G-3B FROZEN-k3 / nb+B13 / rand+B13 hold K=3 (B13) verbatim from 3B v4; frozen numerical bars fixed regardless of evidence window or builder generalization (Groq 2.5–2.7; Gemini F3).
6. Tighten CONF PASS scope wording to the instantiated G2 graph `masterSeedUsed=20261221`, `adjHash=aaced5e0`, not all 5×16 graphs or an untested distribution (Groq 4.2; Gemini F4).

**REJECTED (no change):**
- Groq 2.8 / 4.1 ("max spent 133040 is inconsistent with seed ranges up to 142040"): 133040 is max **spent** across 21 filed ledgers; 134001–142040 are **reserved unspent** blocks. Changing the number would falsify the ledger record.
- Groq 2.6 ("bars may shift if evidence window changes"): numerical bars are frozen constants; addressed by accepted patch 5 without adding any new rule.
- Groq 2.10 ("formal privacy guarantee / statistical impossibility of inferring adjacency"): overreach; no ground-truth labels, room IDs or adjacency are given to the agent, and inferring structure from observed doors is the intended task, not a leak.

## Standing rules after adjudication
- No compute on reserved seeds 134001–142040. Awaiting owner countersign naming draft `65e0fa26...` + driver `84d47efe...`, then a separate fire order.
- Fires in order per challenge: SCAN ×1 (internally ×2 bit-identical, report-only, sets no bar) → CALIB ×1 (×2-internal) → CONF ×1 (×2-internal), each licensed only by that challenge's preceding PASS at the identical frozen bars.
- Prior 3A v1–v4 FAILs, 3B v1–v3 FAILs, 3C (ii)/(iii) v1 FAILs stand permanently STOP with bars unmoved; 3A v5 / 3B v4 / 3C (i) original-scope claim-grade scoped PASSes stand untouched; no build stage B1–B5 or P0–P5 is licensed.
