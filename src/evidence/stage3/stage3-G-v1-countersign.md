# Stage 3 G-v1 generalized suite — COUNTERSIGNED NO COMPUTE (2027-01-02)

Owner word: **"countersign"** — recorded as countersign of the built G-v1 prereg DRAFT + unified generalized driver, **NOT** a fire order (per the 3B v2/v3/v4 and 3C v1 scan/calib/conf precedent). No reserved seed has been scored.

## Hashes recomputed and matched
- Draft: `65e0fa26acc749e7b04e167e9f4efce6f07ef8060df54d6b9d6178e49bcc7907` (8697 B; post-battery wording-only patched from `c1ac1e1ac3d634e984fe6212c7844de7d38acad9b7029dcae0d84038f1cc7df3`)
- Driver: `84d47efe7a3481197efc8194ab9497c36f4d6b0ec8d6e17402e205010855b323` (93142 B, 1777 lines; unchanged from battery adjudication)
- Battery adjudication: `src/evidence/stage3/stage3-G-v1-battery-adjudication.md` (Leg 1 exact + Groq 8986 ch + Gemini-3.5 7079 ch, clarity-only patches; no bar/gate/seed/verdict/driver change)

## Exact ledger recount (all 21 Stage 3 filed ledgers)
840 unique seeds, min `105001`, max spent `133040`, every ledger 40 seeds, every `adjHash = 068a7f88`, every `identityMatched = 120`; canonical hashes 21/21 match the filed record: `878ad51a`, `663e63f7`, `a49116cb`, `f021bb34`, `16c5e3c6`, `a8a457cf`, `c566d3da`, `4a6118b5`, `c62a2fcf`, `ba35a8e5`, `2f2a1a3e`, `e973d1ab`, `ed098762`, `4817c5c1`, `2ec6f07e`, `2b9ceba4`, `583ff46a`, `d726caa0`, `a6e4a699`, `7fc6608a`, `a7fd565e`. Disjoint from every reserved block: SCAN `134/135/136001–134/135/136040`, CALIB `137/138/139001–040`, CONF `140/141/142001–040`.

## Parse + non-reserved diagnostic smoke (constructed-only, zero reserved seeds)
Diagnostic seeds 1–3 ×2-internal bit-identical (`bb275545`), identity 120/120, GM0 `068a7f88`, G2 `aaced5e0`, `g2MasterSeed = 20261221`, `g2Attempts = 2`, 181 edges, degMean 4.525, `kChoices = [3,4,5,6]`, `bitIdentical = true`, `replication = x2-bit-identical`. Smoke 3-seed verdicts: `G-3A-SCAN-FAIL`, `G-3B-SCAN-FAIL`, `G-3C-I-SCAN-FAIL` (expected underpowered diagnostic, sets no bar and no claim verdict). Driver parse PASS; legacy G1 equivalence (9 G-3B summary numbers + K `{3:2,4:38}` vs `583ff46a`) and source canonical hashes (`c566d3da`, `583ff46a`, `7fc6608a`) already verified unchanged.

## What countersign licenses — and what it does not
Countersign approves the draft and driver for firing at the **identical frozen bars**; it is **not** a fire order. Awaiting a separate owner fire order to run SCAN ×1 (internally ×2 bit-identical, report-only, sets no bar) on `134001–134040` (G-3A), `135001–135040` (G-3B), `136001–136040` (G-3C(i)). SCAN PASS licenses only that challenge's CALIB draft at the same bars on `137/138/139001–040` ×1 (×2-internal); CALIB PASS licenses only that challenge's CONF draft at the same bars on `140/141/142001–040` ×1 (×2-internal); CONF PASS establishes the generalized capability at claim grade scoped strictly to the instantiated G2 graph (`masterSeedUsed=20261221`, `adjHash=aaced5e0`) and the frozen protocols. Any FAIL rests that version STOP with bars unmoved.

All prior verdicts stand untouched: 3A v5 PASS (`98f32fa6` + `c5605796`), 3B v4 PASS (`d726caa0` + `2b9ceba4` + `583ff46a`), 3C (i) PASS (`a7fd565e` + `a6e4a699` + `7fc6608a`), and every prior 3A v1–v4 / 3B v1–v3 / 3C (ii)/(iii) FAIL permanently STOP with bars unmoved. G-3C (ii)/(iii) remain telemetry-only with no gate, verdict or license; no build stage B1–B5 or P0–P5 is licensed.
