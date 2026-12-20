# Stage 1.5 BONUS 5 — cheap diversity (builder fusion / subset fusion / book-copy redundancy): closeout note (2026-12-19)

Owner continuation 2026-12-19 ("Continue please") after Bonus 4. Draft `stage1.5-bonus5-cheap-diversity-DRAFT.md` filed before compute. REPORT-ONLY: no gate, no claim, no verdict reopened (Stage 1 PASS `ed548662`, Stage 1.5 PASS `3068a86d` stand). Criterion (owner, Bonus 4): beat the best single mouse at the SAME total steps — here, zero extra exploration steps for every cheap-diversity config.

## Run

Sweep `stage1.5-bonus5-cheap-diversity.js` (45363 chars, parse-checked constructed-only), fresh seeds **9001–9040**, total budgets **B=36 and B=144 steps for every config** (every trace is a slice/subset/copy of a ≤144-step unist mouse run — no config spends more steps than any other), graphs G + twin G′ (summary means identical on G′), two runs **bit-identical**, canonical hash **`f9fdf653`** (walls 23321/24278 ms), ledger `stage1.5-bonus5-cheap-diversity.json`.

## Results (G; B=36 — the scarce regime)

| config | distinct | ARI_all48 | frontier acc |
|---|---|---|---|
| wfB@36 (B13) | 32.63 | 0.4321 | 0.8095 |
| wfA@36 (B13) | 32.4 | 0.4027 | 0.8703 |
| nav@36 (B13) | 32.1 | 0.4183 | 0.8254 |
| nb@36 / rand@36 (refs) | 23.45 / 19.3 | 0.2237 / 0.1437 | 0.7615 / 0.7343 |
| wfB-BVOTE | 32.63 | 0.4321 | 0.8437 |
| wfA-BVOTE | 32.4 | 0.4027 | 0.8850 |
| nav-BVOTE | 32.1 | 0.4183 | 0.8408 |
| wfB-SUBVOTE | 32.63 | 0.4321 | 0.8145 |
| wfB-COPY1-ABL | 16.55 | 0.0683 | 0.6983 |
| wfB-COPY3-REBUILD | 28.95 | 0.3155 | 0.7815 |

Paired frontier contrasts @36 (wins–losses–ties, mean diff):
- **Builder fusion over the own book replicates on fresh seeds, for every explorer.** wfB-BVOTE vs wfB-B13: **29-3-8, md +0.0342** (Bonus 4 on seeds 8001–8040: 30-2-8, +0.0354). wfA-BVOTE vs wfA: 20-6-14, +0.0146. nav-BVOTE vs nav: 23-8-9, +0.0155. Same-book builder diversity gives a consistent small frontier gain over the single builder, whatever mouse collected the book. (ARI is identical to the base single by construction — BVOTE changes labels, not visited sets.)
- **Against the best singles:** wfA-BVOTE has the highest mean frontier of any config here (0.8850) and paired winning records vs every fixed single (vs wfB 30-10-0, +0.0755; vs nav 24-16-0, +0.0596; vs wfA 20-6-14). wfB-BVOTE beats nav paired (21-19-0, +0.0183) but loses to wfA (14-26-0, −0.0267). Against the (descriptive, upward-biased) per-seed best single, every BVOTE still loses: wfA-BVOTE 16-19-5 (md −0.0184) is the closest any config has come; wfB-BVOTE 8-29-3 (−0.0597); nav-BVOTE 10-25-5 (−0.0625). Naming wfA-BVOTE "the winner" post-hoc on this block would be winner's curse — it is a ranking, not a proof.
- **Evidence-subset fusion ≈ nothing.** wfB-SUBVOTE vs wfB: 18-13-9, md +0.0050 — an order of magnitude smaller than builder diversity's +0.0342 on the same book. Varying which evidence the *same* builder sees adds ~no diversity; varying the *builder* does. Vs per-seed best single: 0-37-3.
- **Book-copy redundancy works, but copies are not the original.** Damage alone (COPY1-ABL) is catastrophic: distinct 16.55, ARI 0.0683, frontier 0.6983 (vs intact wfB frontier 7-33). Three independently half-damaged copies union-rebuilt (COPY3-REBUILD): distinct 28.95 (≈7/8 of entered rooms survive in at least one copy), ARI 0.3155, frontier 0.7815 — paired vs COPY1-ABL: ARI **40-0**, md +0.2472; frontier 31-9, +0.0832. So Bonus 3's rebuild mechanism replicates when the copies are copies of one book (memory, not steps). But rebuild does **not** reach the intact book: vs wfB@36 frontier 15-25 (−0.0280), ARI 3-37 (−0.1166), and vs per-seed best single frontier 1-39. The missing ~1/8 of rooms (deleted in all three copies) plus thinner evidence is a real, permanent tax — redundancy insures against damage, it does not create information.

### B=144 (saturation check)

wfB/wfA/nav (and their BVOTEs, SUBVOTE) saturate: distinct 48, ARI 0.936809, frontier empty (0 eligible). COPY1-ABL: distinct 24, ARI 0.0581, frontier 0.7208. COPY3-REBUILD: distinct 42.5, ARI 0.5992, frontier 0.9276 — rebuild recovers most of the damage even at saturation scale, but the intact mouse is still strictly better and no frontier contrast vs it exists (its frontier set is empty). As Bonus 4: extra budget beyond ~100 steps buys nothing on this bench regardless of organisation.

## Reading

1. **The free lunch is builder fusion, and it is small but real and explorer-independent:** +0.015…+0.035 frontier accuracy over the same book's single B13 builder, replicated across two fresh seed blocks (9001–9040 here; 8001–8040 Bonus 4) and three different books. It costs compute, not steps. It does not beat a per-seed oracle best single, and its best instance (wfA-BVOTE) is a post-hoc pick — claim-grade would need its own prereg with the fused config frozen in advance.
2. **Subset diversity is not builder diversity.** Leave-one-third-out sub-books of the same run, same builder: +0.0050. The builders disagree because they *model* differently (B11 normalized d2 / B13 tau-reg d2 / B15 consensus), not because they saw different rooms.
3. **Memory redundancy ≠ exploration redundancy.** Copies of one book + independent damage + union rebuild recovers most of a catastrophic loss (ARI 0.068→0.316 @36; 0.058→0.599 @144) at zero step cost — genuinely useful insurance if damage is the failure mode. But it caps below the intact book, and it buys nothing when nothing is damaged (intact COPY3 ≡ intact single trivially). Bonus 3's ENS-REBUILD beat its ablated comparator for the same reason; neither result makes copies *better than* an undamaged book.
4. **Budget-matched verdict across Bonuses 2–5:** three mice lose to one mouse given their steps (B4); one life switching policies loses to committing (B4); fusing builders on one mouse's book is the only mechanism that adds anything at matched steps, and what it adds is a small labelling improvement, not new knowledge. Diversity you don't pay steps for is diversity of *interpretation*, not of *evidence*.

Bonus status stands: exploratory. A claim-grade version (frozen fused builder on a frozen explorer, or frozen copy/damage/rebuild process) would need its own prereg + battery + countersign with total-step accounting frozen in advance. Stage 2 prereg drafting remains the licensed main-track next step.
