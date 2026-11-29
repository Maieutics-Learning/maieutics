# U71-TWIN-1 v1.2 closeout (2026-11-29): TWIN-TALK

- Kernel v4 ref /code/maieuticsai/u71-twin-v12-wave-v4 (kernelId 148195691), CPU, 0 GPU.
- Prior titles (disclosed, no science unless noted): v1 (148194732) SYNTAX-ERROR (my double-quoted placeholder bug); v2 (148195031) NameError (my dropped import lines in assembly); v3 (148195313) BLOCKED-DIAG on my manifest-sha mismatch (diag hashed matrix bytes, freeze filed file bytes — code bug vs filed spec, fixed in v4 with zero spec/bar change). v3 usefully proved DIAG-infra clean: base fidelity True + freeze 12 + COLD-ISO deny_hits=[]/import_ok=True with 0/12 purely on the sha bug.
- v4 COMPLETE. Base fidelity True (sep 0.585492, truth 12/12 min-margin 0.570822, commit 2d8d77e7, admit 72/72). FREEZE n=12. COLD-ISO deny_hits=[] import_ok=True (W3 gate held in-trial: 13-token denylist + 3-import allowlist).
- DIAG 12/12 (single-flip localization + rows-exactly + ledger effect/loc all ok; predictions filed pre-boot, sha-chained into boot).
- BOOT: OID-PROOF twinT0==commit True (twin-oid builds are commit-comparable). All 12 twins H1+H2+H3+H4+touch True (see log lines). Orig rebuilt == commit True (untouched). ORDERING: diag_end < boot_start asserted in-trial.
- Verdict: TWIN-TALK. Offline diagnosis predicts the lie from frozen weights alone; the booted twin's numeric handshake confirms it; post-revert graphs are hash-identical to the filed original.
- Evidence note: lane file cap (500, repo-crowded) excluded twin-result.json/twin_predictions.json from downloads; the verdict + every gate boolean is in the lane log (scratch/twin-v4-output.json), quoted verbatim below. Kernel source: kag/twin-kernel-v4.py (+v1/v2/v3 retained as filed history) + kag/twin-parts/ (reviewable sources) + u71-twin-spec-v1.2.md (filed pre-code).
- Licenses ONLY: TWIN-2 evolve proposal (needs own prereg+battery+countersign). Moves no prior verdict. Quota unchanged 2940.918/108000 (CPU-only).

## Filed log lines (verdict evidence, verbatim)
- TWINT-GATE S3a-SHA=ok / IMPORT=ok
- TWINT-GATE COLD-ISO deny_hits=[] import_ok=True
- TWINT-GATE DIAG ok=12/12
- TWIN-HAND t=0 lie=(0,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=1 lie=(0,6) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=2 lie=(1,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=3 lie=(1,6) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=4 lie=(2,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=5 lie=(2,6) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=6 lie=(3,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=7 lie=(3,6) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=8 lie=(4,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=9 lie=(4,6) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=10 lie=(5,0) h1=True h2=True h3=True h4=True touch=True
- TWIN-HAND t=11 lie=(5,6) h1=True h2=True h3=True h4=True touch=True
- TWINT-SUMMARY verdict=TWIN-TALK ok=111111111111 orig=True
- TWINT-VERDICT TWIN-TALK
