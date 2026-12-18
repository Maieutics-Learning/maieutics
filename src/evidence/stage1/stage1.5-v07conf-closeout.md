# Stage 1.5 v0.7-confirmatory — closeout (2026-12-17)

Fire order, verbatim (chat, 2026-12-17, following the parse-checked driver report): "Please go ahead" — the separate explicit fire order required by the countersigned chain.

Driver: `stage1.5-driver-v07conf.js` (29247 chars, parse-checked constructed-only before firing). Ledger: `stage1.5-wave1-v07conf.json`. Two invocations **bit-identical**, canonical hash `96c00fde` (walls 1274/644ms). Seeds 1001–1020, primary graph adjHash `068a7f88` asserted, driver sourceHash `abde4681` (hash of `stage1-driver-v4.0.js`). Historical identity 120/120 rows matched. Twin G′ verified, 0 failures (traversal + E1 predictions mapped identical, all arms). Bars unchanged from the countersigned draft; no bar moved at any point.

## Verdict: H1 VALIDITY FAIL (claim void) — two independent failures, either sufficient

### Failure 1 — donor control outside band (validity)

nb arm donor control **0.5738453107840524** vs frozen band **[0.5640563370346744, 0.5713995628924855]** — outside **above** by +0.0024457485915726. Draft §4 E3: any arm outside ⇒ VALIDITY FAIL. nav 0.5731876593255614 ∈ [0.5719657289961884, 0.5838241537814651] ✓; rand 0.5677928509061013 ∈ [0.5672344599432876, 0.5764989671516594] ✓. All arms defined 20/20 seeds. Support fraction means: nav 0.9304237458024975, nb 0.8274039658401924, rand 0.7180959115225113.

### Failure 2 — H1 gate itself fails (would fail even absent Failure 1)

nav>nb paired diffs: **wins 15/20** (bar ≥16), exact one-sided sign-flip **p = 0.010750770568847656** (bar <.01). Both prongs fail, narrowly. Losing seeds: 1003 (−0.02102638352638353), 1004 (−0.14642857142857135), 1005 (−0.051090564248459036), 1009 (−0.10461309523809514), 1014 (−0.00041998231653406215).

Direction is correct — arm accuracy means ordered nav **0.8995457591592461** > nb **0.8379934566963495** > rand **0.7880167191530042** (ARI means .8378378778955089/.656731025849423/.5186042997477156; 0 degenerate seeds any arm) — but per-seed consistency (75%) is below the frozen bar. Diagnostic only (no gate): nb−rand diffs positive on 15/20 seeds.

### What passed

- **Rig R1 gate PASS at maximum strength:** nb real − permuted mean (99 reps) wins **20/20**, p = **9.5367431640625e-07**. The correspondence rig confirms B11 is genuinely sensitive to evidence correspondence on confirmatory seeds; `rigPass` overall is false only because the donor control failed.
- Twin G′, historical identity 120/120, graph hash assert, bit-identity ×2: all PASS.
- Coverage means (report-only, no assert on fresh seeds): nav 0.804167, nb 0.607292, rand 0.476042.

### H2 — REPORT-ONLY diagnostics (no verdict computed or claimed)

Nav arm, frozen v0.3 E2 rules by reference: eligible (surprise present) **12/20** seeds [1003,1004,1005,1006,1007,1008,1009,1010,1014,1015,1016,1018]; targeted diffs positive on **12/12** eligible (diagnostic perm p = 0.000244140625); unaffected losses: mean **−0.027113695136558712** (negative = improvement), loss signs positive 0 / zero 13 / negative 7; empty-unaffected seeds: none. These are diagnostics only under the countersigned text; no H2 PASS/FAIL exists and none is claimed.

## Interpretation (equal prominence)

The winner's-curse caution filed at selection was realized: B11's calibration 36/40 (90%) on seeds 1201–1240 fell to 15/20 (75%) on fresh confirmatory seeds — consistent with the pooled spectral-builder win rate (~70%) measured across all calibration blocks, not with the selected block's 90%. The formation effect's direction replicated (means ordered nav>nb>rand; rig R1 perfect), but at the frozen bars the claim as countersigned does not pass — and the nb donor band miss voids it on validity grounds regardless. **No Stage 2 license** (the draft's next-stage permission requires H1 PASS + rig PASS; FAIL/VOID licenses nothing). Stage 1 PASS (v4.0, `ed548662`) is untouched. Confirmatory seeds 1001–1020 are now scored and spent; any retry requires a new prereg version, fresh never-scored seeds, fresh battery, and fresh countersign — the bar does not move to 15/20.
