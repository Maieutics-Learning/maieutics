# Stage 2 Tier D0.4 — genesis-anchored trav-sole feasibility scan prereg DRAFT (2026-12-23, UNCOUNTERSIGNED, NO COMPUTE)

**Status: DRAFT (generation-side fix after D0.3 scan FAIL-close; owner directive: iterate new versions on fresh seeds until working). Nothing countersigned, nothing built, nothing run.** Parent: Tier D0.3 trav-sole scan (`a28f5d3f`, seeds 75001–75040 spent; closeout `stage2-tierD03-travsole-feasibility-scan-closeout.md`): eligible 240/240 PASS, FULL−RESET **+2** (first positive persistence margin in six scans; NOISE rescues 11/losses 0), NOISE 56/80 FAIL by 8. D0.3 measured the two remaining blockers exactly: (1) 12 of 24 sole-t NOISE false revises are rooms with **genesis coalition size 0** — no ruler dissented under genesis labels0/book0/trav0; their decide-time trav dissent is drift-created by evolved trav/L, not genesis evidence. (2) WRONG misses: 33 with empty coalition under evolved L, **none previously presented** — neighbour relabels + trav drift empty the contest (neighbour poisoning), costing −8 vs RESET. D0.4 adds ONE requirement to the D0.3 firing rule — genesis coalition nonempty — everything else verbatim D0.3 (`stage2-tierD03-travsole-prereg-DRAFT.md`, driver lineage `85c0242a`). Majority clause deliberately excluded (single-change isolation; D0.3 flags already price it at WRONG +6 / NOISE +0 episode-local on that block — re-priced here from this block's flags as diagnostics).

**Standing record (unchanged):** Tier A v1 STOP; Tier A v2 PASSes; Tier B calib PASS + conf STOP; **Tier C v2.0 PASS calib+conf** (reigning within-episode champion); D0 FAIL; D0.1 SPLIT; D-full v1/v2/v3 FAILs; D0.2 FAIL; D0.3 FAIL-close (this draft's parent; draft returned unsigned, bars unchanged).

## The D0.4 change (verbatim; the only policy change from D0.3)

**Genesis-anchored trav-sole firing: fire iff t is the sole strict-winner AND genesis coalition C0(u) ≠ ∅.**

Definitions as D0.3: mass_r, q_r, C(u), strict-win under current arm labels L/doors/trav. **Genesis coalition** C0(u) = {r : q_r^0(u) ≠ labels0(u)} computed once at genesis from labels0, book0 doors, genesis trav0, genesis semSim0 (the `coal0Of` computation already in the driver lineage; stored per-room genesis-fixed, exactly like costDist0/semSim0 closure data both arms already read identically).

1. **Firing:** relabel fires iff **strictWinners(u) == {t}** (t strict-wins; c and s do not strict-win) **AND |C0(u)| ≥ 1**. New label = q_t(u) under current L, supersede edit as before. Sole-t without genesis dissent → PRESERVE (drift-created dissent alone never relabels; tensions recorded unresolved). All other strict-win patterns → PRESERVE as D0.3. Foreign-adopt path unchanged.
2. **Picker, arms, RESET:** WRONG ANY picker (which itself requires |C0(u)|≥1 — so every WRONG-presented room passes the anchor by construction; the anchor binds only NOISE/CHANGE-presented and drift-created dissent), distinct-room WRONG, tier ladder, mesostructure state, arms — verbatim D0.3. RESET identical policy, genesis-reset; contrast unchanged in meaning.

**Rationale (stated openly):** a room unanimous at genesis carries no genesis evidence against its label; later trav/L drift is accumulated noise (probe walks, neighbour edits), and D0.3 measured half its NOISE false revises exactly there. Anchoring relabels to genesis dissent makes the resident theory's edits answerable to stored genesis provenance — the alien-graph lineage discipline applied to firing.

**Priced expectations (episode-local pricing on D0.3 recorded flags — frame validated: soleT reproduces D0.3 actuals exactly; knock-ons unpriced and stated):** soleT+genesis filter episode-local on D0.3 block: FULL 171 (NOISE 68 — guard PASS, WRONG 24, CHANGE 79) vs RESET 175 (NOISE 63, WRONG 32) = **−4 before knock-ons**. The knock-on hypothesis this scan tests: 12 (FULL) / 18 (RESET) fewer false NOISE edits → less neighbour poisoning → WRONG coalition-emptying (33 misses on D0.3) reduced in both arms, differentially… stated honestly: differential direction is NOT assumed; the scan measures it. If margin lands ≈−4, the genesis anchor fixes the guard but not persistence, and D0.5 must attack neighbour-poisoning directly (e.g. anchored contest masses — genesis neighbour labels for mass computation — priced from D0.4 diagnostics).

**Priced risks (battery to attack):** (a) Filter fitted to D0.3 slices (12/24 genesis-0 NOISE false) — fresh seeds arbitrate; bars unchanged. (b) Anchor may erase FULL's NOISE rescue advantage (episode-local: NOISE rescues shrink 11→5 because RESET also stops false-firing genesis-0 rooms) — the +2 D0.3 margin was NOISE-driven; guard-pass and margin-pass may remain mutually exclusive under this rule family. (c) Genesis coalition uses plurality dissent (not strict-win) — a room with genesis plurality dissent but no genesis strict-win still anchors; priced in diagnostics (genesis strict flags recorded per decision in D0.4 driver). (d) Neighbour poisoning via *correct* neighbour relabels is untouched by the anchor (correct edits also shift u's masses) — if WRONG coal-emptying persists at ~33, anchor alone cannot fix margin.

## Everything else (unchanged from D0.3, restated for self-containment)

**Run/episodes:** per seed genesis (wfB(salt12) 48 steps on GM0 `068a7f88` → book0 → B13 labels0 → embedding/weights) + 6 episodes, type=(seedIdx+ep)%3 (80/type, 240 total). Arm-independent presentation track from genesis (WRONG ANY profile). Probe asserts ≤24/≤28 as before (tier-2 inert three blocks running; retained for isolation).

**Mesostructure/decide/arms** as D0.3 except firing item 1: state {L[48]; doors; entered; trav; genesis semSim/costDist0 + genesis coalition C0[48] this draft; tensions; superseded; investigations}; decide: 1) foreign → investigate-if-cheap ≤3 → adopt; 2) no foreign, C(u)≠∅ → genesis-anchored trav-sole contest → relabel/preserve; 3) else preserve. Arms FULL-MESO · RESET · TIERD2 · TIERB · TIERA · EF · INCORRECT · NONE · PARTIAL · RIG. Route reported only.

**Diagnostics (report-only):** per FULL/RESET relabel-path decision: strictWinners set, rulerDetail masses, genesis coalition C0(u) (size + members), genesis strict-winner set under labels0/book0/trav0 (new — prices anchored-contest variants), anchor-blocked sole-t count (sole-t fires the anchor suppressed, by type). Per-seed ANY/majority room counts as before.

## Feasibility scan criteria (predeclared, conjunctive; throwaway seeds 78001–78040; report-only)

1. Eligible ≥216/240. 2. FULL-MESO ≥ RESET+4. 3. NOISE ≥64/80 (absolute count among eligible NOISE). Same bars, unchanged. Any failure → draft returns unsigned; next version fresh seeds; no tuning on 78001–78040.

**Seed blocks (fresh; spent through 75001–75040; reserved unscored stopped-line blocks: 73001–73040 + 74001–74020 (D0.2), 76001–76040 + 77001–77020 (D0.3) — all untouched):** scan **78001–78040**; calibration **79001–79040 reserved unscored**; confirmatory **80001–80020 reserved unscored**.

**Chain:** battery (3 legs, full draft in-prompt, raws verbatim-first) → driver (from D0.3 driver `85c0242a` + genesis anchor + genesis-strict diagnostics only) parse-check NOT run → scan ×1 under owner standing directive → closeout → countersign decision separate → calibration ×2 bit-identical (only on scan PASS + countersign). Claim seeds untouched until then.

**PASS licenses:** drafting countersigned calibration on 79001 block. **FAIL licenses:** D0.5 from recorded flags (genesis-strict pricing) attacking neighbour poisoning directly, fresh seeds 81001+. Bars never move; this block never tunes.
