# 2026-11-30 MOUTH-DETAILED v1.3 execution (transcript)

Pre-countersign: owner "pre-countersigning everything until this is fixed" (blanket, recorded in handoff). Covers exact v1.3 (premise-u71-mouthlive-v1.3.md + u71-mouthlive-prereg-proposal-v1.3.md + u71-mouthlive-spec-v1.3.md) + ONE GPU T4 + closeout. Steering OUT. NO PUSH without order + PAT.

## Order executed
1. Spec S1 v1.3 filed BEFORE code (`u71-mouthlive-spec-v1.3.md`, 5174B; T32h dual-base gates; bars EXPOSED/MISSING/BLOCKED; size guard).
2. Kernel v3 built (16028B; v1.2 run bytes verbatim + DUALBASE-A/B + load_stats on B-first + banned-grep T32d + foundBase logging). Offline checks PASS (0 banned imports, run verbatim, dualBase, load_detailed, no sed, no timeout in src, foundBase, BANNED_GREP_DONE).
3. Quota pre-run 15325.055/108000 (matches filed v1.2 closeout). Lane `window.__pool.jobs.kaggle` OK.
4. Submit title-only (no slug, no timeoutSeconds, enableInternet true, T4): `/code/maieuticsai/u71-mouthdetailed-v13-dualbase` (kernelId 148444114). Receipt `kag/mouthlive-detailed-kernel-v3-submit.json`.
5. Poll 28 x 60s → COMPLETE, failureMessage "". Artifacts: bigdiag-eval.csv (55648B), bigdiag-observer.json, k2b-run.txt (5268781B), mouthdetailed-hook.json, mouthdetailed-sample.json (1877286801B) + YCB data files (noise, not fetched).
6. Artifacts fetched to scratch/v13/ (observer, hook, eval, run, quota; sample with 600s timeout OK). Quota post-run 16862.591/108000 → spend 1537.536s.
7. Analysis (local, read-only): observer foundBase evidence_eval_runs/logs, 100/100/29.0/5.686673 exact; hook detailCandidates 2 (B=2/A=0), liveIdsMissing false, fabOk true; run-hits RUN_EXIT=0 + output_dir + DETAILED compose 191/194; chunked 50MB scan of 1.88GB sample: episode_steps/evidences/possible_locations/possible_rotations/symmetry_evidence x100 each; T32f offline ids-only 50/50 detHash ca3dcbc7 (`kag/mouthdetailed-v13-frag-dryrun.json`).
8. Filed: analysis v13 + closeout v13 (EXPOSED) + 7 kag receipts (observer/hook/eval/quota/hits/frag-dryrun/sample-head-1MB). Full 1.88GB sample stays in scratch/v13/ (exceeds src/ 100MB/file limit; bytes + scan + 1MB head filed as evidence).
9. Indexes: README CURRENT STATE + row 30 + push backlog; RESULTS_INDEX v13 row CONFIRMED; CHATLOG entry (this); CURRENT_TASK appendix.

## Verdict
MOUTH-LIVE-DETAILED-EXPOSED (9th measured replicate, first EXPOSED). T32a/b/c/d/e PASS, T32f ids-only proven. Licenses ONLY v1.4 gate-freeze proposal (new prereg + battery + countersign). No verdicts moved. K3 stands. NO PUSH without order + PAT.

## 2026-11-30 v1.3 COMPLETE LOG (file inventory + checksums, for contextless verification)
Pre-countersign consumed: owner "pre-countersigning everything until this is fixed" (blanket, exact v1.3: premise-u71-mouthlive-v1.3.md + u71-mouthlive-prereg-proposal-v1.3.md + u71-mouthlive-spec-v1.3.md). Submit params: title "u71-mouthdetailed-v13-dualbase", machineShape T4 NvidiaTeslaT4, enableInternet true, NO slug, NO timeoutSeconds. Kernel 148444114 COMPLETE, 28 polls x 60s, failureMessage "". Spend 15325.055 -> 16862.591 (+1537.536s) / 108000 GPU, refresh 2026-12-05. Verdict MOUTH-LIVE-DETAILED-EXPOSED (T32a/b/c/d/e PASS; T32f offline ids-only 50/50 ca3dcbc7; 100/100/29.0/5.686673 exact; detailed 1877286801B, 100ep x evidences/possLoc/possRot/symmetry).
Durable files (src/, sha256-16 prefix, bytes):
- src/evidence/u71/u71-mouthlive-spec-v1.3.md | 5188 | ff943685b5a46bb8
- src/evidence/u71/kag/mouthlive-detailed-kernel-v3.py | 16028 | c517a1675b2d469c
- src/evidence/u71/kag/mouthlive-detailed-kernel-v3-submit.json | 363 | 317b2d5b7afa3ce2
- src/evidence/u71/kag/mouthdetailed-v13-bigdiag-observer.json | 2684 | 6adbf77e408ee59e
- src/evidence/u71/kag/mouthdetailed-v13-mouthdetailed-hook.json | 218 | 036c4710dae6de24
- src/evidence/u71/kag/mouthdetailed-v13-bigdiag-eval.csv | 55648 | d94b67dc02cb4ab1
- src/evidence/u71/kag/mouthdetailed-v13-quota.json | 311 | 205077afd24c2fd9
- src/evidence/u71/kag/mouthdetailed-v13-run-hits.txt | 1656 | 5368e8e64a245db4
- src/evidence/u71/kag/mouthdetailed-v13-frag-dryrun.json | 350 | 285b6cc1d0e707b8
- src/evidence/u71/kag/mouthdetailed-v13-sample-head-1MB.json | 1000000 | 4396c3d0ee5a9c7a (truncated head, schema-proof only, NOT valid JSON)
- src/evidence/u71/d-u71-mouthlive-detailed-analysis-v13.md | 2846 | 6c3aacf674f2c223
- src/evidence/u71/self-u71-mouthlive-detailed-closeout-v13.md | 541 | 1a0fe0c5f3d50bf1
- src/evidence/conversations/2026-11-30-mouthdetailed-v13-execution.md | 2564 | d911f3c60043dd15
- src/evidence/u71/premise-u71-mouthlive-v1.3.md | 2990 | 9f230e9489b6544d
- src/evidence/u71/u71-mouthlive-prereg-proposal-v1.3.md | 4329 | c9ca6071e51e134c
- src/evidence/u71/fresh-eyes-u71-mouthdetailed-v13-results.md | 1402 | 58573e3f3120706b
Ephemeral (scratch/v13/, MAY VANISH on reload; re-derivable only by re-running kernel under fresh countersign; signed download URLs already expired):
- scratch/v13/k2b-run.txt | 5268781 | full run.py log (RUN_EXIT=0 line 36132)
- scratch/v13/mouthdetailed-sample.json | 1877286801 | full detailed sample (100ep; scan: episode_steps/evidences/possible_locations/possible_rotations/symmetry_evidence x100 each; ep0 episode_steps 335)
- scratch/v13/{bigdiag-observer.json,mouthdetailed-hook.json,bigdiag-eval.csv,run-hits.txt,frag-dryrun-ids-only.json,quota.json,mouthdetailed-sample-head-1MB.json} | mirrors of durable copies above
Indexes updated: src/evidence/u71/README.md (CURRENT STATE + row 30 + push backlog), src/RESULTS_INDEX.md (v13 row CONFIRMED), src/CHATLOG.md (execution entry), this file (execution + inventory entries). Stale U70-era body above is SUPERSEDED by handoff note + these two entries for all U71-live matters.
Queued (each own prereg+battery+countersign; nothing licensed): v1.4 gate-freeze from Big per-step distributions; inspector-live resubmit when GPU lane frees; all-three-attached summary. NO PUSH owed (no order + PAT since 4a9960a1).
