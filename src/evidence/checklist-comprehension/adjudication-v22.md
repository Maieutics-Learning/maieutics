# Adjudication — Round 3 comprehension battery on index.html v2.1 → patch v2.2 (2026-12-13)

Rule (unchanged): reviewers got ONLY index.html bytes (or a strict subset). No architecture doc, no gameplan, no chat history. Owner adjudicates every point: ACCEPT (patch) / REJECT (reason) / PARTIAL. Checklist boxes, gates, and marks never changed — wording only.

## Round 3 (v2.1) — 18 replies, 4 model families, frozen artifact frozen-index-v21.html

- Leg A (generateText, in-house): 9/9 ok — 3 roles (undergrad / implementer / skeptic) x 3 file parts (31.6k / 26.6k / 8.2k chars, scripts/styles stripped).
- Leg B (vault gemini-flash-latest): 1/1 ok, full stripped doc (~66k chars).
- Leg C (vault gemma-4-26b-a4b-it): 1/1 ok, full stripped doc (no fallback needed).
- Leg D (Pollinations keyless openai-fast): 6/7 ok (P4 lost to a 503 service outage, not content); 7 parts (~4.7–12.8k chars), 50s spacing, one 402→retry-200.
- SENSE: 17/17 successful replies CLEAR or MOSTLY-CLEAR (one CONFUSING: openai P6 on the isolated P3–P5 chunk — the densest gate text without neighboring context; expected, not a finding against the full page).
- EXPLAIN: no inversions. v2.0/v2.1 renames registered everywhere: Growth described as internal repertoire, vault as project keys, ledger as product chain with a project copy.
- Model-family caveat: generateText backend unknown + 2x Google + 1x OpenAI-ish. Correlated-blind-spot risk stands; mitigated by role diversity, not by true provider independence.

## The storage question (owner-asked, answered by the round)

Q: does the product store capabilities in JSON files, or another way — memory/vault/ledger? And was the diagram mixing our bookkeeping with the product's stores?
A (confirmed by 17/17 STORE sections): capabilities live as promoted records in the product's graph store + repertoire index with cost attached; history in the append-only record chain; rollback via frozen snapshots; working state in memory buffers/trip logs. Vault holds only OUR keys (reviewer consults, pushes) — nothing keyed flows at runtime. The src/evidence JSON + CHATLOG copy is the project's copy of the ledger shape, not the product's mind. Two reviewers (gemini, gemma) still flagged residual mixing: vault→loop dashed line (fixed: line removed, vault stands apart) and ledger/project-copy adjacency (kept: the v2.1 honest sentence already separates them; page is inherently both spec and log).

## Opaque convergences → rulings

ACCEPTED (patched in v2.2, wording only):
1. "generator"/PAT/mini-prereg unexplained (openai-P1 + header comment carried mini-prereg): generator decoded in vault section, PAT expanded in header, mini-prereg decoded in header comment.
2. Monty unexplained in Role 6 (R1P1, openai-P3): ELI5 now names it as the open-source Thousand-Brains vision system with link-below pointer.
3. Ledger shorthand (E5-48, XF families, D1 arms, smoke v12, full-parity counts, CoALA kinds, Wave-22 pulls) opaque (4–5 reviewers): one bulk-decode pointer line in ledger intro — filed IDs, definitions in linked inventory/sensor notes.
4. "Three banned moves" refer to verdicts not named (R1P1): pointer appended — past verdicts filed in RESULTS_INDEX.
5. Run-log vs product-ledger mixing (R1P3, R2P3, R3P3, openai-P7): run-log copy sharpened — project history here, product history in the ledger above.
6. Vault→loop line routes project keys into the product (gemini FLAG): left dashed path deleted; legend/ELI5/tech updated (vault stands apart, keys run the project's rig).

REJECTED (reason recorded, residue by design):
7. theta(λ) exact formula, X-wave value, delta value, twin/shuffle recipes, coverage/clustering scoring, Quality/Budget marks, transport/breeding mechanism, ZK-transfer mechanism, ACCC/RSCC/CSCC column jobs, L3/L4 jobs, mesostructure dictionary format, distance cutoff — exact content lives in v2.5 or the per-wave prereg BY DESIGN; checklist points, never invents. (8+ reviewers flags, same as R1/R2.)
8. Stage-3 bundling, p3-silence predicted-break mapping, step-26/P5-bar compression — structural, not wording-fixable. Same residue as R1/R2.
9. "Scope records / reference frames / earned structures / promoted records / receipts need fuller mechanism" (openai-P2): in-page pointers exist (TBT #1000 source, p4-audit, v2.5 promotion rule). No new text owed.
10. R3-skeptic-P3 mislabels vault as "(Runtime store)": reviewer error — v2.1 already marks it project-only. Logged, no patch.

## Patch v2.1 → v2.2 (7 wording edits, verified live: 35 boxes, toggles hold, 0/35, badge v2.2, pixels clean arch-v22.png, zero test/release words in architecture section)

## Stop note

Round 3 was the first round on the v2.x diagram and paid (6 accepts, incl. 1 real conflation fix). Per the version loop, a confirming Round 4 on v2.2 is available on owner order; not auto-run (each round spends real quota/time). No push without explicit order + PAT.
