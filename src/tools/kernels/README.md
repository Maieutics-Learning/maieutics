# Kernel sources (durable copies of the filed run history)

Byte-exact copies of the Kaggle kernel scripts that produced the filed
evidence. Originals lived in scratch/ (recycling bin); promoted here per the
durability rule so the repo rebuilds without scratch. Keys were never in these
files (vault -> worker-memory -> private-kernel-env only); the recon template
carries placeholders.

| Wave | Script | Kaggle kernel |
|---|---|---|
| N redesign | kaggle-n-redesign.py | n-router-redesign (67/67 PASS) |
| A2 sampling | kaggle-a2-sample.py | a2-alien-phase-b-sampling-cpu 149632201 (11/11) |
| P0 port | kaggle-p0-v11.py (from kaggle-p0-port.py) | big-monty-p0-port-v1-1-cpu 149633248 (35/35) |
| Stage-2 | kaggle-f2m-stage2.py | f2m-stage-2-discrimination-cpu 149634718 (29/29) |
| N1 surprise | kaggle-n1-surprise-v11.py (from kaggle-n1-surprise.py) | big-monty-n1-surprise-v1-1b-cpu 149671966 (41/42) |
| N2 retention | kaggle-n2-retention-v11.py (from kaggle-n2-forget.py) | big-monty-n2-retention-v1-1-cpu 149672709 (43/43) |
| N3 anytime | kaggle-n3-anytime-v11.py (from kaggle-n3-anytime.py) | big-monty-n3-anytime-v1-1-cpu 149675417 (46/46) |
| F2M Stage-3 | kaggle-f2m-stage3.py | f2m-stage-3-novel-h1-h6-v2-cpu 149677924 (39/39) |
| A2 recon | kaggle-a2-recon-template.py | a2-alien-reconstruction-top3-v5-cpu 149682889 (10/10) |
| Earlier (W11/W12/W13, bridge, stage-1 series, D1, idea2, finegrid) | kaggle-w*.py, kaggle-f2m-stage1*.py, kaggle-f2m-bridge.py, kaggle-d1-decision.py, kaggle-idea2-router.py, kaggle-n-finegrid.py | prior history, see CHATLOG |
