# E5 calibration v1.1 prereg — LICENSED + pre-reviewed, FIRED 2026-12-06 (owner license this session; fresh-eyes single: LICENSE with clean-overlap caveat, adopted as in-kernel `e5_clean_disjoint` assertion; kernel `big-monty-e5-calibration-v11-cpu`)

## Why v1.1
v1.0 is BLOCKED-on-material (needs 24 fresh chess windows; 1 remains). New filed raw material resolves it: Chennai GM 2024 (`https://www.pgnmentor.com/events/Chennai2024.pgn`, 28 games, 20,009 B, verified 2026-12-06: proper PGN headers, Aronian/Sarana headliners, dated 2024.11.05). At the frozen 150 B chunking ≈ 133 fresh windows — need 30 (6 learn + 12 fam + 12 late). Wiki remainder {6–9, 28–39} (12 windows) covers the wiki arm; clean is unbounded random. Chennai sha256: `151bc7cdc482ece107c29013af7e0ae7024d57e15b221bccf0532a5663307a62` (verified at build; in-kernel `_PGN_B64` round-trips byte-exact).

## Design (mirrors N3 v1.1 anytime battery, frozen)
- New kernel source from `kaggle-n3-anytime-v11.py` template (`src/tools/kernels/kaggle-nheldout-e5-v11.py`, 79,536 B): `_PGN_B64` swapped to base64(Chennai) + sha256 gate filed above; wiki blob unchanged (allow-list only); `_mk` windowing unchanged; new es bases 600/610 (chess learn+fresh) / 700/730 (wiki learn+fresh) / 800 (novel loader) / 900 (clean) — disjoint by construction from all prior es (100–500 series).
- Window plan (filed, fail-closed in-kernel as `e5_window_plan`): learn 12 (Chennai idx 0–5 + wiki idx 0–5, es 600–605/700–705) + fresh 12 chess-fam (idx 6–17, es 616–627) + 12 chess-late (idx 18–29, es 628–639) + 12 wiki (idx 6–9, 28–39, es 736–739/758–769) + 12 clean (Random(20260606), es 900–911). Overlap vs ALL consumed sets (P0/N1/N2/N3 + learn) → ERROR, not silent proceed.
- Same gates as v1.0: conjunctive clean-abstain ≥ 0.70 AND covered ≥ 12/24 (both 95% CIs) + anti-signal sign filed (abstained-acc − overall-acc). Kill-switch: same P0 artifact hash gate. No store writes, no decider changes.

## Bars / firewall / cost
Frozen bar: PASS = conjunctive gate met; anything else (incl. repeat anti-signal) filed descriptively, no calibration-use claims. Claim ceiling: computational demonstration. Cost: 1 CPU kernel (fresh slug, timeout 7200, private, `enableInternet:true` — lesson of the egress saga). Ledgers + note; post-countersign before any use claims.

## v1.2 amendment (2026-12-06, same license — mechanical bugfix, no new science)
v1.1 run VOID on three builder bugs (wwiki 16 not 12, readout count 60 not 48, kind threshold emptied base-suite late bucket). v1.2 (`kaggle-nheldout-e5-v12.py`, 79,625 B, kernel `big-monty-e5-calibration-v12-cpu`): `_wwiki=[6,7,8,9]+range(28,36)`, readout 48, threshold back to `>=120`. Descriptive v1.1 signal (clean_abst 1.0, chess 4/24) echoes N3; gate decided by v1.2 only.
