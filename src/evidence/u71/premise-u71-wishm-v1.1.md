# Premise — U71-WISH-M translate + wishlist wave (v1.1 PATCHED, NOT licensed)

Status: v1.1 PATCHED (5 functional hardenings on 10/10 NEEDS-PATCH barrage, no bar moves except ADDED missing-flag bar + hardened winner rule), NOT licensed. No compute, no driver edit, no submit.
Next: re-close → confirm → countersign exact version → execute.
Depends on: same closed stack as v1.0 (MOUTH-OPEN 148176300; MOUTH-TRUTH 148184142 sep 0.5855 commit 2d8d77e7; SELF-CARRY 148193416; SELF-ACT 148207981; TWIN-TALK 148195691; TWIN-REPAIR 148212679). All CPU-only.

## Project (2-3 lines)
Same as v1.0: Monty emits machine JSON, frozen translator renders English, healthy Monty picks an add-on by revealed preference — menu-first (M1) then menuless (M2). v1.1 hardens the two convergent flaws (tautological crutch-check + translator smuggling) and widens self-diagnostics per owner order: sick (actively wrong, lie) AND missing (what the model doesn't have, unfamiliar pattern).

## Terms (v1.1 CHANGES marked)
- Healthy gate (unchanged): 12 clean L==2 + hash_ok + sep_ok + labels 12/12 + abstain 0/12 else BLOCKED-UNHEALTHY.
- Monty-native JSON (v1.1 CHANGE — redacted): {label, word, margin, L, abstain} ONLY in translator input. NO arm_id, NO diag_ok, NO repair_ok, NO operation names in translator-visible JSON (full JSON with arm bookkeeping stays in gated ledger, never shown to translator; grep-enforced).
- Translator (v1.1 CHANGE — stateless): FRESH translator session per phase (M1 translator destroyed before M2; no append-only transcript carried M1→M2; byte-level prompt diff filed). Reporting-only, never gated (unchanged).
- M1 menu (unchanged ops, v1.1 CHANGE — isolation + winner rule): A unit-norm prototypes / B second-look / C repair-kit / D keep-as-is, same 12 clean + 12 lies, paired. Arms run INDEPENDENTLY from same frozen start, fixed order A→D, no sequential adaptation; all 4 results filed even if one BLOCKED-HARM. Winner rule HARDENED (lexicographic, filed): (1) clean-intact 12/12 required; (2) sick-fix count primary (higher wins); (3) mean paired margin-gain ≥0.05 secondary; (4) tie on (2+3) → MENU-NONE (no forced pick).
- M2 menuless/free (v1.1 CHANGE — generative, not reshuffled): NO menu, NO indices 0..3, NO same-4-ops list. Free harness searches a small FILED op-space blinded (threshold sweep on abstain margin {0.0,0.05,0.1} × prototype choice {mean, unit-norm} × re-look {off, on} = 12 configs, hashed order) WITHOUT naming any M1 arm; picks best by same lexicographic rule. M2 winner == M1 winner operation → NOT-CRUTCH, else CRUTCH (descriptive). M2 is a fresh search, not an index-mapping test.
- Missing/lack (v1.1 CHANGE — owner-ordered widening): 7th unfamiliar pattern (filed rule: torus-knot arc + g6=+0.6, seeds 3000+k, 6 graphs, NO prototype row). Expect MISSING-FLAG 6/6 (abstain OR L==0 OR margin < filed 0.05 floor). Sick=wrong, missing=lack; both are self-diagnostics. Mouth-improvement read: unit-norm arm must ALSO not degrade missing-flag vs baseline (descriptive guard).
- Sick/clean sets unchanged (12 twin lies + 12 held).

## Scope agreement (v1.1: stub-first, full-Monty-ready)
- Stub execution: repo SHA a82d8a08, CPU-only, 6+1 patterns + seeds (no Habitat/YCB/GPU). Full-Monty port READY but NOT run here: same JSON schema + translator prompt + op-space carry over; weights/graphs/oracle/bars DO NOT transfer (new freeze + mapping owed per K3/FULL precedent; Habitat/YCB + weights need Kaggle GPU, separate prereg).
- Schema + prompt + arms + free-space + unfamiliar-pattern rule filed BEFORE code. Out-of-schema HALTs.
- Locked verdicts M1 MENU-PICK / MENU-NONE + M2 FREE-PICK / FREE-NONE + NOT-CRUTCH / CRUTCH + MISSING-FLAG 6/6 bar + BLOCKED-{HEALTH,DIAG,REPAIR,HARM,MISS} with named blocker.
- Firewall unchanged (wish numbers never bench; English never gated; priors immutable; licenses ONLY one add-on adoption proposal, parked).

## Verified claims (numbers sacred, unchanged)
- MOUTH-OPEN / MOUTH-TRUTH / SELF-CARRY / SELF-ACT / TWIN-TALK / TWIN-REPAIR numbers as v1.0 (kernels + sep/commit above).
- v1.0 barrage 10/10 NEEDS-PATCH (convergent: tautological M1/M2 + translator smuggling; r9 adds winner-rule + per-arm leak; verbatims wishm-battery/r1..r10-uwishm.md).

## Done / Next
Done: v1.0 drafted → barrage 10/10 NEEDS-PATCH (2 functional groups adopted + winner/arm hardening + missing widening; margin-threshold significance + position-bias queued as already-covered by lexicographic rule + hashed order). Next: v1.1 re-close → confirm → countersign → schema/prompt + M1 then M2 + missing → verdicts → closeout. NO compute until countersign; CPU-only stub.

## The ask
Hammer premise + proposal v1.1. Verdict (STANDS / NEEDS-PATCH) + single hardest remaining point (does generative free-search truly de-confound menu framing? redacted+stateless translator truly air-gapped? missing-flag bar satisfiable without tuning? winner rule still ambiguous on near-ties?).
<=150 words, numbered. No ELI5.
