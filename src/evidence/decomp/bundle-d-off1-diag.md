# Archival bundle: decomp family d-off1-diag
# Condensed 2026-12-01: per-run eval artifacts merged VERBATIM (byte-exact) with per-file bytes+sha1.
# Original paths preserved below; reconstruct by splitting on @@@BEGIN/END markers. No content altered.
# Manifest:
# - d-off1-diag-s0.json bytes=517 sha1=3b2bc8cf741019a4988616db1bb8dc61b9d35498
# - d-off1-diag-s1.json bytes=540 sha1=cbe004ade0281a00812f7b5f9c8e1836261d4b57
# - d-off1-diag-s2.json bytes=533 sha1=3ad32f92eee20236fd26d656a948ae0d07a5dd6b
# Count: 3

@@@BEGIN FILE d-off1-diag-s0.json bytes=517 sha1=3b2bc8cf741019a4988616db1bb8dc61b9d35498 @@@
{"spec":"off1-v10.1","arm":"off1diag","verdict":"COMPLETE","seed":0,"n":200,"errHist":{"0":185,"-2":0,"-1":9,"+1":6,"+2":0,"other":0},"oboShare":1,"interior":{"nWrong":10,"overshoot":5,"bias":0.5},"edge":{"n":93,"wrong":5,"rate":0.0538},"interiorRate":0.0935,"predMarginal":[52,55,54,39],"trueMarginal":[52,54,53,41],"perK":{"k1":{"acc":0.9688,"obo":1},"k2":{"acc":0.9016,"obo":1},"k3":{"acc":0.9067,"obo":1}},"margins":{"medCorrect":3.8557,"medOBO":1.9751,"medOther":null,"lowMarginShare":0.8667},"marginAUC":0.5955}
@@@END FILE d-off1-diag-s0.json @@@

@@@BEGIN FILE d-off1-diag-s1.json bytes=540 sha1=cbe004ade0281a00812f7b5f9c8e1836261d4b57 @@@
{"spec":"off1-v10.1","arm":"off1diag","verdict":"COMPLETE","seed":1,"n":200,"errHist":{"0":182,"-2":2,"-1":3,"+1":5,"+2":3,"other":5},"oboShare":0.4444,"interior":{"nWrong":6,"overshoot":4,"bias":0.6667},"edge":{"n":108,"wrong":12,"rate":0.1111},"interiorRate":0.0652,"predMarginal":[60,50,47,43],"trueMarginal":[59,53,39,49],"perK":{"k1":{"acc":0.8806,"obo":0.25},"k2":{"acc":0.9014,"obo":0.5714},"k3":{"acc":0.9516,"obo":0.6667}},"margins":{"medCorrect":3.4081,"medOBO":0.6075,"medOther":1.0799,"lowMarginShare":0.875},"marginAUC":0.6861}
@@@END FILE d-off1-diag-s1.json @@@

@@@BEGIN FILE d-off1-diag-s2.json bytes=533 sha1=3ad32f92eee20236fd26d656a948ae0d07a5dd6b @@@
{"spec":"off1-v10.1","arm":"off1diag","verdict":"COMPLETE","seed":2,"n":200,"errHist":{"0":165,"-2":7,"-1":9,"+1":5,"+2":2,"other":12},"oboShare":0.4,"interior":{"nWrong":15,"overshoot":5,"bias":0.3333},"edge":{"n":113,"wrong":20,"rate":0.177},"interiorRate":0.1724,"predMarginal":[69,42,41,48],"trueMarginal":[61,42,45,52],"perK":{"k1":{"acc":0.9153,"obo":0.8},"k2":{"acc":0.8902,"obo":0.1111},"k3":{"acc":0.6441,"obo":0.4286}},"margins":{"medCorrect":2.8737,"medOBO":0.6713,"medOther":0,"lowMarginShare":0.9286},"marginAUC":0.6424}
@@@END FILE d-off1-diag-s2.json @@@
