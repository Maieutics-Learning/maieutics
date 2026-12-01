# Archival bundle: decomp family d-r2-eval
# Condensed 2026-12-01: per-run eval artifacts merged VERBATIM (byte-exact) with per-file bytes+sha1.
# Original paths preserved below; reconstruct by splitting on @@@BEGIN/END markers. No content altered.
# Manifest:
# - d-r2-eval-add4-s0.json bytes=100 sha1=e58c666b2bcf4f5a3f278a9bd6f91cfccd91ac53
# - d-r2-eval-add4-s1.json bytes=100 sha1=c2d36b4129bad2902d803f3399f896743bbb4d1d
# - d-r2-eval-add4-s2.json bytes=101 sha1=fdda8f0a85dbb25ef7da4020b48518e3c83feb09
# - d-r2-eval-k3p-s0.json bytes=464 sha1=274607e44993430e4b551a64e8d86fd66804e359
# - d-r2-eval-k3p-s1.json bytes=427 sha1=0c68a57969e2cdf6acad9428bc59421237378fba
# - d-r2-eval-k3p-s2.json bytes=472 sha1=6f39c457c78ca5a5ebae004b0982a33f314781da
# - d-r2-eval-r2h-s0.json bytes=137 sha1=d67222162e409aec045b55f5bde36c26dd798218
# - d-r2-eval-r2h-s1.json bytes=133 sha1=67078d285bbb087f2d75bc1e4648a8e9ef911b7b
# - d-r2-eval-r2h-s2.json bytes=137 sha1=e3ed5c1c3c79bce10a1737938ffa38144f2617ea
# Count: 9

@@@BEGIN FILE d-r2-eval-add4-s0.json bytes=100 sha1=e58c666b2bcf4f5a3f278a9bd6f91cfccd91ac53 @@@
{"spec":"r2-v10","arm":"add4","verdict":"COMPLETE","seed":0,"n":200,"accFwd":0.83,"accOracle":0.925}
@@@END FILE d-r2-eval-add4-s0.json @@@

@@@BEGIN FILE d-r2-eval-add4-s1.json bytes=100 sha1=c2d36b4129bad2902d803f3399f896743bbb4d1d @@@
{"spec":"r2-v10","arm":"add4","verdict":"COMPLETE","seed":1,"n":200,"accFwd":0.895,"accOracle":0.91}
@@@END FILE d-r2-eval-add4-s1.json @@@

@@@BEGIN FILE d-r2-eval-add4-s2.json bytes=101 sha1=fdda8f0a85dbb25ef7da4020b48518e3c83feb09 @@@
{"spec":"r2-v10","arm":"add4","verdict":"COMPLETE","seed":2,"n":200,"accFwd":0.875,"accOracle":0.825}
@@@END FILE d-r2-eval-add4-s2.json @@@

@@@BEGIN FILE d-r2-eval-k3p-s0.json bytes=464 sha1=274607e44993430e4b551a64e8d86fd66804e359 @@@
{"spec":"r2-v10","arm":"k3p","verdict":"COMPLETE","seed":0,"n":200,"t2":{"perK":{"k1":0.75,"k2":0.8197,"k3":0.6933},"offByOneShare":0.44,"confusion":{"1->0":5,"3->1":8,"0->3":13,"1->3":4,"0->1":7,"2->3":1,"3->2":3,"0->2":1,"2->1":4,"1->2":2,"2->0":1,"3->0":1}},"cbOracle":{"perK":{"k1":0.5156,"k2":0.6393,"k3":0.4},"offByOneShare":0.602,"confusion":{"2->1":16,"2->3":9,"1->2":5,"1->0":12,"0->1":11,"2->0":9,"0->2":16,"1->3":6,"3->2":6,"0->3":5,"3->0":1,"3->1":2}}}
@@@END FILE d-r2-eval-k3p-s0.json @@@

@@@BEGIN FILE d-r2-eval-k3p-s1.json bytes=427 sha1=0c68a57969e2cdf6acad9428bc59421237378fba @@@
{"spec":"r2-v10","arm":"k3p","verdict":"COMPLETE","seed":1,"n":200,"t2":{"perK":{"k1":0.7761,"k2":0.9296,"k3":0.871},"offByOneShare":0.6429,"confusion":{"3->2":5,"0->2":4,"1->2":8,"1->0":4,"3->0":2,"0->3":3,"2->3":1,"3->1":1}},"cbOracle":{"perK":{"k1":0.5224,"k2":0.7042,"k3":0.7258},"offByOneShare":0.5,"confusion":{"3->2":8,"0->2":9,"0->3":9,"1->3":3,"3->0":7,"2->3":5,"1->2":6,"2->1":7,"2->0":3,"1->0":2,"0->1":7,"3->1":4}}}
@@@END FILE d-r2-eval-k3p-s1.json @@@

@@@BEGIN FILE d-r2-eval-k3p-s2.json bytes=472 sha1=6f39c457c78ca5a5ebae004b0982a33f314781da @@@
{"spec":"r2-v10","arm":"k3p","verdict":"COMPLETE","seed":2,"n":200,"t2":{"perK":{"k1":0.7797,"k2":0.8049,"k3":0.6102},"offByOneShare":0.5192,"confusion":{"2->0":7,"1->2":7,"0->1":8,"3->1":1,"2->3":6,"0->2":2,"3->0":8,"0->3":6,"1->0":2,"3->2":3,"1->3":1,"2->1":1}},"cbOracle":{"perK":{"k1":0.4746,"k2":0.4756,"k3":0.3559},"offByOneShare":0.5893,"confusion":{"2->0":7,"1->0":9,"3->2":24,"3->0":14,"0->3":5,"2->1":13,"0->2":14,"3->1":4,"1->3":2,"0->1":15,"2->3":3,"1->2":2}}}
@@@END FILE d-r2-eval-k3p-s2.json @@@

@@@BEGIN FILE d-r2-eval-r2h-s0.json bytes=137 sha1=d67222162e409aec045b55f5bde36c26dd798218 @@@
{"spec":"r2-v10","arm":"r2h","verdict":"COMPLETE","seed":0,"n":200,"agreeRate":0.885,"accAgree":0.7514,"accDisagree":0.3043,"gap":0.4471}
@@@END FILE d-r2-eval-r2h-s0.json @@@

@@@BEGIN FILE d-r2-eval-r2h-s1.json bytes=133 sha1=67078d285bbb087f2d75bc1e4648a8e9ef911b7b @@@
{"spec":"r2-v10","arm":"r2h","verdict":"COMPLETE","seed":1,"n":200,"agreeRate":0.88,"accAgree":0.8693,"accDisagree":0.5,"gap":0.3693}
@@@END FILE d-r2-eval-r2h-s1.json @@@

@@@BEGIN FILE d-r2-eval-r2h-s2.json bytes=137 sha1=e3ed5c1c3c79bce10a1737938ffa38144f2617ea @@@
{"spec":"r2-v10","arm":"r2h","verdict":"COMPLETE","seed":2,"n":200,"agreeRate":0.665,"accAgree":0.7143,"accDisagree":0.3284,"gap":0.3859}
@@@END FILE d-r2-eval-r2h-s2.json @@@
