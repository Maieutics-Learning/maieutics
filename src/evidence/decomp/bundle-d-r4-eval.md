# Archival bundle: decomp family d-r4-eval
# Condensed 2026-12-01: per-run eval artifacts merged VERBATIM (byte-exact) with per-file bytes+sha1.
# Original paths preserved below; reconstruct by splitting on @@@BEGIN/END markers. No content altered.
# Manifest:
# - d-r4-eval-add4p-s0.json bytes=200 sha1=289c343ab9736d672eab5ab2b4a4d0b3b0535ba7
# - d-r4-eval-add4p-s1.json bytes=223 sha1=99f7faa8d9baa6a6c8e2684aafa3a0dc539b6f5f
# - d-r4-eval-add4p-s2.json bytes=256 sha1=15b9645887d024cc8d0ee4626216764cf912444d
# - d-r4-eval-al8-s0.json bytes=147 sha1=8c75a7584d76649abbcf343b920cb41bbe0ec1d2
# - d-r4-eval-al8-s1.json bytes=145 sha1=2075d1c209f7bf0c611bf29a2b143a5aeb6ce5ac
# - d-r4-eval-al8-s2.json bytes=147 sha1=1539f810a14ac763e07f0b053819411aea59264b
# - d-r4-eval-al8len-s0.json bytes=97 sha1=153813fbfe0f6f9595079614a31dceff9f1b0e12
# - d-r4-eval-al8len-s1.json bytes=98 sha1=2e92c009065667b1b4184d24c0a06e2c6434d0a7
# - d-r4-eval-al8len-s2.json bytes=98 sha1=fbf4bfe9a7a73fb6ff19a454021c7c6acb1cf42f
# - d-r4-eval-t7-s0.json bytes=184 sha1=1dca565787cb8b8a5ecefcf0c7f83b010854e45d
# - d-r4-eval-t7-s1.json bytes=182 sha1=e64d820791329b1f174548b041c8464b5877d641
# - d-r4-eval-t7-s2.json bytes=185 sha1=3e186c1d5c94d98f19563021d51fe056914473fe
# Count: 12

@@@BEGIN FILE d-r4-eval-add4p-s0.json bytes=200 sha1=289c343ab9736d672eab5ab2b4a4d0b3b0535ba7 @@@
{"spec":"r4-v10","arm":"add4p","verdict":"COMPLETE","seed":0,"n":200,"perK":{"k1":0.9688,"k2":0.9016,"k3":0.9067},"offByOneShare":1,"confusion":{"3->2":4,"2->3":2,"2->1":4,"1->2":3,"0->1":1,"1->0":1}}
@@@END FILE d-r4-eval-add4p-s0.json @@@

@@@BEGIN FILE d-r4-eval-add4p-s1.json bytes=223 sha1=99f7faa8d9baa6a6c8e2684aafa3a0dc539b6f5f @@@
{"spec":"r4-v10","arm":"add4p","verdict":"COMPLETE","seed":1,"n":200,"perK":{"k1":0.8806,"k2":0.9014,"k3":0.9516},"offByOneShare":0.4444,"confusion":{"1->0":2,"3->0":4,"0->3":1,"0->2":3,"0->1":1,"1->2":4,"3->1":2,"3->2":1}}
@@@END FILE d-r4-eval-add4p-s1.json @@@

@@@BEGIN FILE d-r4-eval-add4p-s2.json bytes=256 sha1=15b9645887d024cc8d0ee4626216764cf912444d @@@
{"spec":"r4-v10","arm":"add4p","verdict":"COMPLETE","seed":2,"n":200,"perK":{"k1":0.9153,"k2":0.8902,"k3":0.6441},"offByOneShare":0.4,"confusion":{"2->0":5,"0->3":5,"3->1":2,"1->0":3,"0->2":1,"3->2":4,"3->0":7,"0->1":1,"1->3":1,"2->1":2,"1->2":1,"2->3":3}}
@@@END FILE d-r4-eval-add4p-s2.json @@@

@@@BEGIN FILE d-r4-eval-al8-s0.json bytes=147 sha1=8c75a7584d76649abbcf343b920cb41bbe0ec1d2 @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":0,"n":200,"accFwd":0.795,"accScratch":0.49,"accOne":0.355,"accTwo":0.235,"accOracle":0.23}
@@@END FILE d-r4-eval-al8-s0.json @@@

@@@BEGIN FILE d-r4-eval-al8-s1.json bytes=145 sha1=2075d1c209f7bf0c611bf29a2b143a5aeb6ce5ac @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":1,"n":200,"accFwd":0.91,"accScratch":0.55,"accOne":0.49,"accTwo":0.235,"accOracle":0.17}
@@@END FILE d-r4-eval-al8-s1.json @@@

@@@BEGIN FILE d-r4-eval-al8-s2.json bytes=147 sha1=1539f810a14ac763e07f0b053819411aea59264b @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":2,"n":200,"accFwd":0.89,"accScratch":0.395,"accOne":0.355,"accTwo":0.22,"accOracle":0.175}
@@@END FILE d-r4-eval-al8-s2.json @@@

@@@BEGIN FILE d-r4-eval-al8len-s0.json bytes=97 sha1=153813fbfe0f6f9595079614a31dceff9f1b0e12 @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":0,"n":200,"accTwo2":0.21,"accTwo4":0.22}
@@@END FILE d-r4-eval-al8len-s0.json @@@

@@@BEGIN FILE d-r4-eval-al8len-s1.json bytes=98 sha1=2e92c009065667b1b4184d24c0a06e2c6434d0a7 @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":1,"n":200,"accTwo2":0.305,"accTwo4":0.25}
@@@END FILE d-r4-eval-al8len-s1.json @@@

@@@BEGIN FILE d-r4-eval-al8len-s2.json bytes=98 sha1=fbf4bfe9a7a73fb6ff19a454021c7c6acb1cf42f @@@
{"spec":"r4-v10","arm":"al8","verdict":"COMPLETE","seed":2,"n":200,"accTwo2":0.21,"accTwo4":0.245}
@@@END FILE d-r4-eval-al8len-s2.json @@@

@@@BEGIN FILE d-r4-eval-t7-s0.json bytes=184 sha1=1dca565787cb8b8a5ecefcf0c7f83b010854e45d @@@
{"spec":"r4-v10","arm":"t7","verdict":"COMPLETE","seed":0,"n":200,"accRetrieve":0.925,"accComposed":0.85,"accOracle":0.925,"product":0.8556,"byK":{"k1":0.8438,"k2":0.8852,"k3":0.8267}}
@@@END FILE d-r4-eval-t7-s0.json @@@

@@@BEGIN FILE d-r4-eval-t7-s1.json bytes=182 sha1=e64d820791329b1f174548b041c8464b5877d641 @@@
{"spec":"r4-v10","arm":"t7","verdict":"COMPLETE","seed":1,"n":200,"accRetrieve":0.935,"accComposed":0.85,"accOracle":0.91,"product":0.8509,"byK":{"k1":0.791,"k2":0.8451,"k3":0.9194}}
@@@END FILE d-r4-eval-t7-s1.json @@@

@@@BEGIN FILE d-r4-eval-t7-s2.json bytes=185 sha1=3e186c1d5c94d98f19563021d51fe056914473fe @@@
{"spec":"r4-v10","arm":"t7","verdict":"COMPLETE","seed":2,"n":200,"accRetrieve":0.775,"accComposed":0.655,"accOracle":0.825,"product":0.6394,"byK":{"k1":0.7119,"k2":0.7073,"k3":0.5254}}
@@@END FILE d-r4-eval-t7-s2.json @@@
