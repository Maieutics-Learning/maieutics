# Archival bundle: src/evidence/u70/doc-audit-battery
# Condensed 2026-12-01: member files merged VERBATIM (byte-exact) to relieve src file-cap.
# Reconstruction: split on @@@BEGIN/END markers; per-file bytes+sha1 below. No content altered.
# Manifest:
# - r1-missing-file-hunt.md bytes=709 sha1=34b407f1ceb73b7f25833d99c6cac554b3a948ed
# - r3-battery-ledger-conventions.md bytes=792 sha1=e5850b4cf89526f85b55293be474a77e6ee82c8d
# - r4-push-countersign-discipline.md bytes=959 sha1=bfe4a975728114e96a6a220010d2992679cc5cc5
# Count: 3

@@@BEGIN FILE r1-missing-file-hunt.md bytes=709 sha1=34b407f1ceb73b7f25833d99c6cac554b3a948ed @@@
=== R1 [missing-file hunt: which step's artifact pointer is weakest] ===
1. VERDICT: NEEDS-PATCH

2. FAILURE: Step 6 (U70 prereg battery) points to `prereg-battery/` and `fresh-eyes-u70-prereg-v1-results.md` without specifying the file-naming convention for the "barrage" (individual reviewer files). A contextless agent will find the directory but fail to locate the specific verbatims/briefs required to verify the "5 patch groups" mentioned in the verdict, as no regex or naming pattern is provided for the contents of `prereg-battery/`.

3. FIX: Append a naming pattern for battery files in the "Battery / premise / ledger conventions" section (e.g., "Battery files follow `r[1-10]-verdict.md` pattern").
@@@END FILE r1-missing-file-hunt.md @@@

@@@BEGIN FILE r3-battery-ledger-conventions.md bytes=792 sha1=e5850b4cf89526f85b55293be474a77e6ee82c8d @@@
=== R3 [battery/ledger conventions: what would you misfile] ===
1. VERDICT: NEEDS-PATCH

2. FAILURE: The "Verdict Chain" (Step 2) creates a critical ambiguity for a contextless agent. It lists a sequence of closeouts from `Wave 1` through `F10`, where `F4` and `F10` are marked "FIXED" while others "PERSIST." A reader will likely misinterpret "FIXED" as the global state of the U70 project, rather than a specific result for a narrow sub-experiment (F4/F10). This leads to an incorrect verdict on the overall system's stability.

3. FIX: Replace the "Verdict Chain" list with a Summary Table containing three columns: `Experiment`, `Final Verdict`, and `Primary Ledger`. Explicitly label the "FIXED" status as "Symptom Resolved" or "Metric Met" to distinguish it from a global system "FIX."
@@@END FILE r3-battery-ledger-conventions.md @@@

@@@BEGIN FILE r4-push-countersign-discipline.md bytes=959 sha1=bfe4a975728114e96a6a220010d2992679cc5cc5 @@@
=== R4 [push/countersign discipline: what would you wrongly run or push] ===
1. **Verdict:** NEEDS-PATCH.

2. **Hardest Orientation Failure:** The "Verdict Chain" in Section 1.2. A contextless agent will see a linear progression of files (`self-u70-closeout.md` $\rightarrow$ `self-u70-f10-closeout.md`) and likely assume the final file (`f10`) represents the current global state of the system. However, the "Step-by-step" table in Section 2 lists 18 distinct stages of execution. The agent will miss that the "Verdict Chain" only covers a subset of neural experiments (F1-F10) and ignores the critical foundational work (Steps 0-7) and the final "Bio K=4 memo" (Step 16), leading it to misinterpret the project's current architectural standing.

3. **Cheapest Fix:** Move the "Verdict Chain" from a list of files to a "Current State" summary at the top of the document, explicitly marking the current active step (e.g., "Current Status: Step 18 Complete").
@@@END FILE r4-push-countersign-discipline.md @@@
