# Closeout — U71-WISH-Q v1.1 stub EXECUTED (countersigned v1.1 EXACT via "Try and get it to ask for two labels without telling it?")

Verdict: Q-FAIL Q-FLAG MENU-NONE FREE-NONE NOT-CRUTCH (it flags the lack, but does not ask for two labels from this menu).

## Execution receipts
- Countersign: owner "Try and get it to ask for two labels without telling it?" = execution on exact v1.1 (premise-u71-wishq-v1.1.md + u71-wishq-prereg-proposal-v1.1.md). S1 filed BEFORE code (trial spec + schema + 3 prompts v1.1).
- Kernel (CPU, 0 GPU): ref /code/maieuticsai/u71-wishq-v11-q-v1 (kernelId 148223658) COMPLETE. Base fidelity reproduced (see below). Quota unchanged 2940.918/108000 (CPU-only).
- Lane file cap: session output file list flooded by repo files; verdict from log lines verbatim (same precedent as TWIN-1 v4 / TWIN-2 v2 / WISH-M v3).

## Measured (kernel log verbatim)
- SEPARATION min_inter=0.585492 floor=0.001 pass=True
- TRUTH all_correct=True all_margins_pos=True min_margin=0.570822
- COMMIT nodes=8 edges=24 full=2d8d77e76d3df37d
- ADMIT admitted=72/72
- CARRY-SUMMARY ok=True sens=True
- NOHARM labels_ok=True
- WISHQ-GATE HEALTHY=ok
- WISHQ-Q mean_rec=0.5000 qfail=True nblind=0/12 qblind=FLAG top2=0.000
- WISHQ-Q labels=[4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
- WISHQ-Q margins=[0.0944, 0.0945, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0945, 0.0944]
- WISHQ-Q L=[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] ab=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] top2=[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
- WISHQ-M1 D=0.500 A=0.500(mg=-0.0944) B=0.500 C=0.500 winner=MENU-NONE
- WISHQ-M2 best=0.500 cfg=(0.1, 'mean', 'on') verdict=FREE-NONE crutch=NOT-CRUTCH top2=0.000
- WISHQ-VERDICT Q-FAIL Q-FLAG MENU-NONE FREE-NONE NOT-CRUTCH
- WISHQ_PY_EXIT=0

## What this means (plain)
Healthy Monty given cube+sphere at once does NOT confidently pick one. It abstains on all 12 (L=0) — it flags that it lacks something (Q-FLAG, not blind). But re-asked the menu + free search on that question, it still picks NONE/NONE: nothing on offer helps, because no two-label head is on the menu. Top-2 set-match 0/12: the runner-up is not sphere-when-top-is-cube; the composite lands near class 4 (flat), so even a silent top-2 read does not hand it {cube,sphere}. It knows it is missing something, but without being told, it does not ask for two labels — it asks for nothing.

## Licenses / firewall
- Licenses ONLY one counting-head (two-label) menu proposal (parked, needs own prereg+battery+countersign); nothing else.
- Wish numbers never bench; English never gated; all MOUTH/SELF/TWIN/WISH-M verdicts immutable. Full-Monty port still needs new freeze + mapping (K3 stands).
- NO PUSH without order + PAT.
